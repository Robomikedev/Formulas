#!/usr/bin/env node
const http = require('http');
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const { spawn, spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT) || 4173;
const AUTO_OPEN = process.argv.includes('--open');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.cjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

function resolveSafe(relPath) {
  const clean = String(relPath || '').replace(/^\/+/, '').replace(/\\/g, '/');
  const full = path.resolve(ROOT, clean);
  if (!full.startsWith(ROOT + path.sep) && full !== ROOT) return null;
  return full;
}

// Hosts this server answers to. Anything else (e.g. a DNS-rebinding domain) is refused.
const ALLOWED_HOSTS = new Set([`127.0.0.1:${PORT}`, `localhost:${PORT}`]);
const ALLOWED_ORIGINS = new Set([...ALLOWED_HOSTS].map(h => `http://${h}`));

// Guards the /__local/* endpoints against requests from other websites:
// - Host must be this server, which blocks DNS-rebinding attacks.
// - Origin, when the browser sends one (it always does for cross-site and POST requests),
//   must be this server, which blocks pages on other sites.
// - POSTs must be application/json. A cross-site page cannot send that type without a
//   CORS preflight, and this server never approves preflights.
function isTrustedLocalRequest(req) {
  const host = String(req.headers.host || '').toLowerCase();
  if (!ALLOWED_HOSTS.has(host)) return false;

  const origin = req.headers.origin;
  if (origin !== undefined && !ALLOWED_ORIGINS.has(String(origin).toLowerCase())) return false;

  if (req.method === 'POST') {
    if (origin === undefined) return false;
    const type = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    if (type !== 'application/json') return false;
  }

  const site = req.headers['sec-fetch-site'];
  if (site !== undefined && site !== 'same-origin' && site !== 'none') return false;

  return true;
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 5 * 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch (e) { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function revealInExplorer(fullPath) {
  if (process.platform === 'win32') {
    spawn('explorer.exe', [`/select,"${fullPath.replace(/\//g, '\\')}"`], { detached: true, stdio: 'ignore', windowsVerbatimArguments: true }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', ['-R', fullPath], { detached: true, stdio: 'ignore' }).unref();
  } else {
    spawn('xdg-open', [path.dirname(fullPath)], { detached: true, stdio: 'ignore' }).unref();
  }
}

function openWithDefaultApp(fullPath) {
  if (process.platform === 'win32') {
    spawn('cmd.exe', ['/c', 'start', '', fullPath], { detached: true, stdio: 'ignore' }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', [fullPath], { detached: true, stdio: 'ignore' }).unref();
  } else {
    spawn('xdg-open', [fullPath], { detached: true, stdio: 'ignore' }).unref();
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  // Local Studio API (strictly bound to 127.0.0.1)
  // Binding to 127.0.0.1 alone does not stop other websites open in your browser from
  // sending requests here, so every /__local/ call must also pass isTrustedLocalRequest().
  if (pathname.startsWith('/__local/') && !isTrustedLocalRequest(req)) {
    return sendJson(res, 403, { ok: false, error: 'Forbidden: request did not come from the local studio page' });
  }

  if (pathname === '/__local/ping' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, dev: true });
  }

  if (pathname === '/__local/reveal' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const full = resolveSafe(body.path);
      if (!full) return sendJson(res, 400, { ok: false, error: 'Invalid path' });
      const target = fs.existsSync(full) ? full : path.dirname(full);
      if (!fs.existsSync(target)) fs.mkdirSync(target, { recursive: true });
      revealInExplorer(full);
      return sendJson(res, 200, { ok: true, path: full });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: e.message });
    }
  }

  if (pathname === '/__local/open' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const full = resolveSafe(body.path);
      if (!full || !fs.existsSync(full)) return sendJson(res, 404, { ok: false, error: 'SVG file not found on disk' });
      openWithDefaultApp(full);
      return sendJson(res, 200, { ok: true, path: full });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: e.message });
    }
  }

  if (pathname === '/__local/save' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const rel = String(body.path || '').replace(/^\/+/, '').replace(/\\/g, '/');
      if (!rel.startsWith('diagrams/formulas/') || !rel.toLowerCase().endsWith('.svg')) {
        return sendJson(res, 400, { ok: false, error: 'Writes allowed only under diagrams/formulas/*.svg' });
      }
      const full = resolveSafe(rel);
      if (!full) return sendJson(res, 400, { ok: false, error: 'Invalid path' });
      const content = String(body.content || '').trim();
      if (!content.includes('<svg')) {
        return sendJson(res, 400, { ok: false, error: 'Invalid SVG markup' });
      }
      fs.mkdirSync(path.dirname(full), { recursive: true });
      fs.writeFileSync(full, content + '\n', 'utf8');
      spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'sync-diagrams.cjs')], { cwd: ROOT, stdio: 'pipe' });
      return sendJson(res, 200, { ok: true, path: rel });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: e.message });
    }
  }

  if (pathname === '/__local/save-formula' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const id = String(body.id || '').trim();
      if (!/^[A-Za-z0-9_-]{2,80}$/.test(id)) {
        return sendJson(res, 400, { ok: false, error: 'Invalid formula id' });
      }
      const ovFull = resolveSafe('js/formulas/formula-overrides.js');
      let currentMap = {};
      if (fs.existsSync(ovFull)) {
        const box = { window: {} };
        box.globalThis = box;
        vm.runInNewContext(fs.readFileSync(ovFull, 'utf8'), box, { filename: 'formula-overrides.js' });
        if (box.window.FormulaOverrides && typeof box.window.FormulaOverrides === 'object') {
          currentMap = Object.assign({}, box.window.FormulaOverrides);
        }
      }

      if (body.override === null) {
        delete currentMap[id];
      } else if (body.override && typeof body.override === 'object') {
        currentMap[id] = body.override;
      } else {
        return sendJson(res, 400, { ok: false, error: 'Invalid override payload' });
      }

      const sorted = {};
      Object.keys(currentMap).sort().forEach(k => { sorted[k] = currentMap[k]; });
      const outJs =
        '// Local Formula & Symbol Overrides (managed by Local Formula Studio via start-dev.bat)\n' +
        '// Persisted edits here automatically override built-in formulas on both localhost and GitHub Pages.\n' +
        'window.FormulaOverrides = ' + JSON.stringify(sorted, null, 2) + ';\n';

      new vm.Script(outJs, { filename: 'formula-overrides.js' });
      fs.writeFileSync(ovFull, outJs, 'utf8');
      return sendJson(res, 200, { ok: true, id, count: Object.keys(sorted).length });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: e.message });
    }
  }

  if (pathname === '/__local/save-scene-3d' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const id = String(body.id || '').trim();
      if (!/^[A-Za-z0-9_-]{2,80}$/.test(id)) {
        return sendJson(res, 400, { ok: false, error: 'Invalid formula id' });
      }
      const ovFull = resolveSafe('js/formulas/scene-3d-overrides.js');
      let currentMap = {};
      if (fs.existsSync(ovFull)) {
        const box = { window: {} };
        box.globalThis = box;
        vm.runInNewContext(fs.readFileSync(ovFull, 'utf8'), box, { filename: 'scene-3d-overrides.js' });
        if (box.window.Scene3DOverrides && typeof box.window.Scene3DOverrides === 'object') {
          currentMap = Object.assign({}, box.window.Scene3DOverrides);
        }
      }

      if (body.scene === null) {
        delete currentMap[id];
      } else if (body.scene && typeof body.scene === 'object' && Array.isArray(body.scene.objects)) {
        currentMap[id] = body.scene;
      } else {
        return sendJson(res, 400, { ok: false, error: 'Invalid 3D scene payload' });
      }

      const sorted = {};
      Object.keys(currentMap).sort().forEach(k => { sorted[k] = currentMap[k]; });
      const outJs =
        '// Local 3D Scene Overrides (managed by In-App 3D Scene Studio via start-dev.bat)\n' +
        '// Persisted scenes here render automatically on both localhost and GitHub Pages.\n' +
        'window.Scene3DOverrides = ' + JSON.stringify(sorted, null, 2) + ';\n';

      new vm.Script(outJs, { filename: 'scene-3d-overrides.js' });
      fs.writeFileSync(ovFull, outJs, 'utf8');
      return sendJson(res, 200, { ok: true, id, count: Object.keys(sorted).length });
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: e.message });
    }
  }

  // Static File Serving (no-store for instant live edits)
  const relFile = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const fullFile = resolveSafe(relFile);
  if (!fullFile || !fs.existsSync(fullFile) || fs.statSync(fullFile).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }

  const ext = path.extname(fullFile).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store'
  });
  fs.createReadStream(fullFile).pipe(res);
});

server.listen(PORT, HOST, () => {
  const url = `http://${HOST}:${PORT}/`;
  console.log(`\nFormulas Local Studio running at ${url}`);
  console.log('Pen icon enabled on 2D formula slides (Explorer reveal, Open File & direct Save).');
  console.log('Press Ctrl+C to stop.\n');
  if (AUTO_OPEN) openWithDefaultApp(url);
});