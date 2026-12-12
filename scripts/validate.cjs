const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = process.cwd();
let failures = 0;
const fail = (msg) => { console.error('  [FAIL]', msg); failures++; };

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\s+(?:defer\s+)?src="\.\/([^"]+)"/g)].map(m => m[1]);
const links = [...html.matchAll(/<link\b[^>]*href="\.\/([^"]+)"/g)].map(m => m[1]);

for (const rel of [...scripts, ...links]) {
  if (!fs.existsSync(path.join(ROOT, rel))) fail(`Missing index.html asset: ${rel}`);
}
if (/js\/problems\/|exam-sets\.js/i.test(html)) fail('index.html still references removed Problems/ExamSets scripts.');
if (/id="(?:diagramEditBtn|formulaEditBtn)"/.test(html)) fail('index.html still contains hardcoded edit icon buttons.');

const katexPath = path.join(ROOT, 'vendor/katex/katex.min.js');
let katex = null;
if (fs.existsSync(katexPath)) {
  const kb = { window: {}, self: {}, globalThis: {}, console };
  kb.window = kb; kb.self = kb; kb.globalThis = kb;
  vm.runInNewContext(fs.readFileSync(katexPath, 'utf8'), kb, { filename: 'katex.min.js' });
  katex = kb.katex || kb.window.katex;
}

const htmlIds = new Set([...html.matchAll(/\bid\s*=\s*"([^"]+)"/g)].map(m => m[1]));
const domListeners = [], mockStorage = new Map(), elCache = new Map();

function makeEl(id) {
  const cls = new Set();
  return {
    id, tagName: 'DIV', style: {}, dataset: {}, value: '', checked: false, disabled: false,
    textContent: '', innerHTML: '', children: [], parentElement: null, parentNode: null, isConnected: true,
    classList: {
      add: (...c) => c.forEach(x => cls.add(x)),
      remove: (...c) => c.forEach(x => cls.delete(x)),
      toggle: (c, f) => (f === undefined ? (cls.has(c) ? (cls.delete(c), false) : (cls.add(c), true)) : (f ? cls.add(c) : cls.delete(c), !!f)),
      contains: (c) => cls.has(c)
    },
    addEventListener(){}, removeEventListener(){}, setAttribute(){}, getAttribute: () => null, removeAttribute(){},
    querySelector: () => null, querySelectorAll: () => [], closest: () => null, focus(){}, select(){}, blur(){},
    appendChild(ch){ this.children.push(ch); ch.parentNode = this; ch.parentElement = this; return ch; },
    insertBefore(ch){ this.children.unshift(ch); ch.parentNode = this; ch.parentElement = this; return ch; },
    removeChild(ch){ return ch; },
    getBoundingClientRect: () => ({ width: 560, height: 420, left: 0, top: 0 }),
    getContext: () => ({
      save(){}, restore(){}, setTransform(){}, clearRect(){}, fillRect(){}, beginPath(){}, moveTo(){}, lineTo(){},
      closePath(){}, stroke(){}, fill(){}, arc(){}, setLineDash(){}, measureText: () => ({ width: 10 }), fillText(){},
      createRadialGradient: () => ({ addColorStop(){} })
    })
  };
}

const sandbox = {
  console, Math, Date, JSON, Set, Map, Array, Object, Number, String, Boolean, RegExp, Error, Promise,
  URL, Blob, TextEncoder, TextDecoder,
  setTimeout: () => 0, clearTimeout(){}, setInterval: () => 0, clearInterval(){},
  requestAnimationFrame: () => 0, cancelAnimationFrame(){}, performance: { now: () => 0 },
  location: { protocol: 'file:', hostname: '', href: 'file:///index.html' },
  navigator: { serviceWorker: null, clipboard: { writeText: async () => {} } },
  localStorage: {
    getItem: (k) => (mockStorage.has(k) ? mockStorage.get(k) : null),
    setItem: (k, v) => mockStorage.set(k, String(v)),
    removeItem: (k) => mockStorage.delete(k)
  },
  matchMedia: () => ({ matches: false, addEventListener(){} }),
  document: {
    documentElement: makeEl('html'), body: makeEl('body'), head: makeEl('head'),
    getElementById: (id) => {
      if (!htmlIds.has(id)) return null;
      if (!elCache.has(id)) elCache.set(id, makeEl(id));
      return elCache.get(id);
    },
    createElement: (tag) => Object.assign(makeEl(''), { tagName: String(tag).toUpperCase() }),
    querySelector: () => null, querySelectorAll: () => [],
    addEventListener: (ev, fn) => { if (ev === 'DOMContentLoaded') domListeners.push(fn); },
    removeEventListener(){}
  },
  addEventListener(){}, removeEventListener(){}
};
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
if (katex) sandbox.katex = katex;
const ctx = vm.createContext(sandbox);

const queue = scripts.filter(s => !s.startsWith('vendor/')).slice(), executed = new Set();
for (let i = 0; i < queue.length; i++) {
  const rel = queue[i];
  if (executed.has(rel)) continue;
  executed.add(rel);
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  if (rel === 'js/core/pack-loader.js' && sandbox.window.PackLoader) {
    const lazy = sandbox.window.PackLoader.getAllScripts();
    const appIdx = queue.indexOf('js/core/app.js');
    if (appIdx >= 0) queue.splice(appIdx, 0, ...lazy); else queue.push(...lazy);
    Object.keys(sandbox.window.PackLoader.GROUPS || {}).forEach(g => sandbox.window.PackLoader.markLoaded(g));
  }
}

for (const fn of domListeners) {
  try { fn(); } catch (err) { fail(`DOMContentLoaded runtime error: ${err.stack || err.message}`); }
}

const reg = sandbox.window.FormulaRegistry;
if (!reg) fail('FormulaRegistry missing.');
else {
  const formulas = reg.getFormulas(), subjects = reg.getSubjects(), seen = new Set();
  const manifest = (sandbox.window.DiagramManifest && sandbox.window.DiagramManifest.files) || {};
  let c2d = 0, c3d = 0;
  for (const f of formulas) {
    if (!f.id || seen.has(f.id)) fail(`Duplicate/missing id: ${f.id}`);
    seen.add(f.id);
    if (!f.title) fail(`Missing title: ${f.id}`);
    if (!f.latex) fail(`Missing latex: ${f.id}`);
    if (katex && f.latex) {
      try { katex.renderToString(f.latex, { displayMode: true, throwOnError: true, strict: 'ignore' }); }
      catch (e) { fail(`KaTeX error on "${f.id}": ${e.message}`); }
    }
    if (f.category === '2d') {
      c2d++;
      const svgRel = manifest[f.id];
      if (!svgRel) fail(`Missing SVG manifest entry: ${f.id}`);
      else if (!fs.existsSync(path.join(ROOT, svgRel))) fail(`Missing SVG file: ${svgRel}`);
      else {
        const raw = fs.readFileSync(path.join(ROOT, svgRel), 'utf8');
        if (!raw.includes('<svg') || raw.includes('NaN') || raw.includes('undefined')) fail(`Invalid SVG: ${svgRel}`);
        if (/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/.test(raw)) fail(`Unescaped & in ${svgRel}`);
      }
    } else if (f.category === '3d') c3d++;
  }
  const swPath = path.join(ROOT, 'sw.js');
  if (fs.existsSync(swPath)) {
    for (const m of fs.readFileSync(swPath, 'utf8').matchAll(/['"](\.\/[^'"]+)['"]/g)) {
      if (m[1] !== './' && !fs.existsSync(path.join(ROOT, m[1].slice(2)))) fail(`Broken sw.js entry: ${m[1]}`);
    }
  }
  console.log(`Validated ${subjects.length} subjects · ${formulas.length} formulas (${c2d} 2D SVGs, ${c3d} 3D solids) · 0 Problems/Elements · DOM boot OK.`);
}

if (failures > 0) { console.error(`Validation failed with ${failures} error(s).`); process.exit(1); }
console.log('ALL CHECKS PASSED!');
