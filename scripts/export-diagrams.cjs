#!/usr/bin/env node
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');

const HTML_ENTITIES = {
  theta: 'θ', Theta: 'Θ', phi: 'φ', Phi: 'Φ', pi: 'π', Pi: 'Π',
  alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ',
  epsilon: 'ε', eta: 'η', lambda: 'λ', mu: 'μ', nu: 'ν', rho: 'ρ',
  sigma: 'σ', Sigma: 'Σ', tau: 'τ', omega: 'ω', Omega: 'Ω',
  deg: '°', minus: '−', plusmn: '±', times: '×', middot: '·', divide: '÷',
  sup1: '¹', sup2: '²', sup3: '³', frac12: '½', frac14: '¼', frac34: '¾',
  le: '≤', ge: '≥', ne: '≠', approx: '≈', equiv: '≡', prop: '∝',
  rarr: '→', larr: '←', harr: '↔', uarr: '↑', darr: '↓',
  infin: '∞', radic: '√', int: '∫', sum: '∑', prod: '∏', part: '∂',
  hellip: '…', ndash: '–', mdash: '—', thinsp: ' ', nbsp: ' ', prime: '′', Prime: '″'
};

function decodeHtmlEntitiesToXml(svg) {
  return svg.replace(/&([A-Za-z][A-Za-z0-9]*);/g, (full, name) => {
    if (name === 'amp' || name === 'lt' || name === 'gt' || name === 'quot' || name === 'apos') {
      return full;
    }
    if (Object.prototype.hasOwnProperty.call(HTML_ENTITIES, name)) {
      return HTML_ENTITIES[name];
    }
    throw new Error(`Unsupported HTML entity in SVG: ${full}`);
  });
}

function finalizeStandaloneSvg(rawSvg, id) {
  let out = String(rawSvg || '').trim();
  if (!out.includes('<svg')) throw new Error(`Empty/invalid SVG generated for "${id}"`);

  // Decode HTML entities so standalone XML SVG opens cleanly in Inkscape/Figma/Krita
  out = decodeHtmlEntitiesToXml(out);

  // Escape any bare '&' not part of a valid XML/numeric entity
  out = out.replace(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;');

  // Escape bare '<' and '>' inside <text>...</text> text nodes while keeping <tspan>/<title> tags intact
  const sanitizeXmlTextNodes = (svgStr) => svgStr.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi, (m, attrs, body) => {
    const cleanBody = body
      .split(/(<\/?(?:tspan|title)\b[^>]*>)/gi)
      .map((part, idx) => (idx % 2 === 1 ? part : part.replace(/</g, '&lt;').replace(/>/g, '&gt;')))
      .join('');
    return `<text${attrs}>${cleanBody}</text>`;
  });
  out = sanitizeXmlTextNodes(out);

  // Strip Tailwind utility classes and ensure xmlns="http://www.w3.org/2000/svg"
  out = out.replace(/<svg\b([^>]*)>/i, (full, attrs) => {
    let a = attrs.replace(/\s+class="[^"]*"/gi, '');
    if (!/\bxmlns="/i.test(a)) {
      a = ' xmlns="http://www.w3.org/2000/svg"' + a;
    }
    return `<svg${a}>`;
  });

  // Embed math typography rules when svg-label classes are used so standalone editors match app rendering
  const needsLabelStyle = /\bclass="[^"]*\bsvg-label\b/.test(out);
  if (needsLabelStyle && !out.includes('.svg-label')) {
    const styleBlock =
      `\n  <style>\n` +
      `    .svg-label { font-family: "STIX Two Text", "Cambria Math", Georgia, serif; font-style: italic; font-weight: 600; }\n` +
      `    .svg-label-upright { font-family: "STIX Two Text", "Cambria Math", Georgia, serif; font-style: normal; font-weight: 600; }\n` +
      `  </style>`;
    if (/<defs>/i.test(out)) {
      out = out.replace(/<defs>/i, `<defs>${styleBlock}`);
    } else {
      out = out.replace(/<svg\b([^>]*)>/i, `<svg$1>\n  <defs>${styleBlock}\n  </defs>`);
    }
  }

  // Normalize blank lines and leading whitespace
  const lines = out
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(l => l.replace(/[ \t]+$/g, ''))
    .filter((l, i, arr) => l.length > 0 || (i > 0 && arr[i - 1].length > 0));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n${lines.join('\n')}\n`;

  // Strict XML sanity checks
  if (xml.includes('NaN') || xml.includes('undefined')) {
    throw new Error(`SVG for "${id}" contains NaN/undefined`);
  }
  const badEntity = xml.match(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/);
  if (badEntity) {
    throw new Error(`Unescaped ampersand in SVG for "${id}" near: ${xml.slice(Math.max(0, badEntity.index - 20), badEntity.index + 30)}`);
  }
  return xml;
}

function bootLightSandbox() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
  const scripts = [...html.matchAll(/<script\s+(?:defer\s+)?src="\.\/([^"]+)"/g)]
    .map(m => m[1])
    .filter(s => !s.startsWith('vendor/'));

  const mockCtx = new Proxy({}, {
    get: (_, prop) => {
      if (prop === 'measureText') return () => ({ width: 10 });
      if (prop === 'createRadialGradient' || prop === 'createLinearGradient') return () => ({ addColorStop() {} });
      return () => {};
    }
  });

  function makeEl(id) {
    const cls = new Set();
    return {
      id, tagName: 'DIV', dataset: {}, style: {}, children: [], innerHTML: '', textContent: '', value: '',
      classList: {
        add(...a) { a.forEach(x => cls.add(x)); },
        remove(...a) { a.forEach(x => cls.delete(x)); },
        toggle(x, f) { if (f === undefined) { cls.has(x) ? cls.delete(x) : cls.add(x); } else { f ? cls.add(x) : cls.delete(x); } },
        contains(x) { return cls.has(x); }
      },
      addEventListener() {}, removeEventListener() {}, setAttribute() {}, removeAttribute() {}, getAttribute() { return ''; },
      querySelector() { return null; }, querySelectorAll() { return []; }, closest() { return null; },
      appendChild(c) { return c; }, insertBefore(c) { return c; }, getContext() { return mockCtx; },
      getBoundingClientRect() { return { width: 420, height: 320, left: 0, top: 0 }; }
    };
  }

  const elCache = new Map();
  const domLoaded = [];
  const sb = {
    console, Math, Date, JSON, Set, Map, WeakSet, WeakMap, Array, Object, Number, String, Boolean, RegExp, Error, Promise,
    parseFloat, parseInt, isNaN, isFinite,
    setTimeout: () => 0, clearTimeout: () => {},
    requestAnimationFrame: () => 1, cancelAnimationFrame: () => {},
    performance: { now: () => 100 },
    navigator: { vibrate: () => {} },
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    getComputedStyle: () => ({ paddingLeft: '0', paddingRight: '0', fontSize: '20px' }),
    innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1,
    addEventListener(evt, fn) { if (evt === 'DOMContentLoaded') domLoaded.push(fn); },
    removeEventListener() {},
    document: {
      documentElement: makeEl('html'),
      body: makeEl('body'),
      hidden: false,
      getElementById(id) {
        if (!elCache.has(id)) elCache.set(id, makeEl(id));
        return elCache.get(id);
      },
      querySelector() { return null; }, querySelectorAll() { return []; },
      createElement(t) { return makeEl(t); },
      addEventListener(evt, fn) { if (evt === 'DOMContentLoaded') domLoaded.push(fn); }
    }
  };
  sb.window = sb; sb.self = sb; sb.globalThis = sb;
  const ctx = vm.createContext(sb);

  const idToFile = new Map();
  const queue = scripts.slice();
  const seen = new Set();
  for (let i = 0; i < queue.length; i++) {
    const rel = queue[i];
    if (seen.has(rel)) continue;
    seen.add(rel);
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) continue;
    const before = sb.window.FormulaRegistry
      ? new Set(sb.window.FormulaRegistry.getFormulas().map(f => f.id))
      : new Set();
    vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: rel });
    if (rel === 'js/core/pack-loader.js' && sb.window.PackLoader) {
      const appIdx = queue.indexOf('js/core/app.js');
      const lazy = sb.window.PackLoader.getAllScripts();
      if (appIdx >= 0) queue.splice(appIdx, 0, ...lazy);
      else queue.push(...lazy);
    }
    if (sb.window.FormulaRegistry) {
      for (const f of sb.window.FormulaRegistry.getFormulas()) {
        if (!before.has(f.id)) idToFile.set(f.id, rel);
      }
    }
  }
  for (const fn of domLoaded) fn();
  return { sb, ctx, idToFile };
}

function getArgVal(flag) {
  const idx = process.argv.indexOf(flag);
  return (idx >= 0 && process.argv[idx + 1]) ? process.argv[idx + 1] : null;
}

const filesArg = getArgVal('--files');
const idsArg = getArgVal('--ids');
const subjectArg = getArgVal('--subject');
const topicsArg = getArgVal('--topics');
const keepExisting = process.argv.includes('--keep-existing');

const { sb, ctx, idToFile } = bootLightSandbox();
const all2D = sb.window.FormulaRegistry.getFormulas().filter(f => f.category === '2d');

let targets = all2D;
if (filesArg) {
  const fileSet = new Set(filesArg.split(',').map(s => s.trim()).filter(Boolean));
  targets = targets.filter(f => {
    const src = idToFile.get(f.id) || '';
    return fileSet.has(src) || fileSet.has(path.basename(src));
  });
}
if (idsArg) {
  const idSet = new Set(idsArg.split(',').map(s => s.trim()).filter(Boolean));
  targets = targets.filter(f => idSet.has(f.id));
}
if (subjectArg) {
  targets = targets.filter(f => (f.subject || 'math') === subjectArg);
}
if (topicsArg) {
  const tSet = new Set(topicsArg.split(',').map(s => s.trim()).filter(Boolean));
  targets = targets.filter(f => Array.isArray(f.topics) && f.topics.some(t => tSet.has(t)));
}

let written = 0;
let skipped = 0;
for (const f of targets) {
  const sub = f.subject || 'math';
  const topic = (Array.isArray(f.topics) && f.topics[0]) ? f.topics[0] : 'general';
  const outRel = `diagrams/formulas/${sub}/${topic}/${f.id}.svg`;
  const outFull = path.join(ROOT, outRel);

  if (keepExisting && fs.existsSync(outFull)) {
    skipped++;
    continue;
  }

  const rawSvg = vm.runInContext(`get2DSVG(${JSON.stringify(f.id)})`, ctx);
  const xml = finalizeStandaloneSvg(rawSvg, f.id);
  fs.mkdirSync(path.dirname(outFull), { recursive: true });
  fs.writeFileSync(outFull, xml, 'utf8');
  written++;
}

console.log(`Exported ${written} standalone SVG files (${skipped} preserved, ${targets.length} matched).`);

const syncRes = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'sync-diagrams.cjs')], { cwd: ROOT, stdio: 'inherit' });
if (syncRes.status !== 0) process.exit(syncRes.status || 1);