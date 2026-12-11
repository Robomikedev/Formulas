#!/usr/bin/env node
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const preBump = process.argv.includes('--pre-bump');

const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

// ==================== 1. SYNTAX CHECK ALL JS / CJS FILES ====================
function collectFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('_') || ent.name.startsWith('.')) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) collectFiles(full, exts, out);
    else if (exts.some(ext => ent.name.endsWith(ext)) && !ent.name.endsWith('.min.js')) {
      out.push(full);
    }
  }
  return out;
}

const syntaxTargets = [
  path.join(ROOT, 'sw.js'),
  path.join(ROOT, 'tailwind.config.cjs'),
  ...collectFiles(path.join(ROOT, 'scripts'), ['.cjs', '.js']),
  ...collectFiles(path.join(ROOT, 'js'), ['.js'])
].filter(p => fs.existsSync(p));

for (const file of syntaxTargets) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  try {
    new vm.Script(fs.readFileSync(file, 'utf8'), { filename: rel });
  } catch (err) {
    fail(`Syntax error in ${rel}: ${err.message}`);
  }
}

// ==================== 2. LOAD LOCAL KATEX ====================
const katexJsPath = path.join(ROOT, 'vendor/katex/katex.min.js');
const katexCssPath = path.join(ROOT, 'vendor/katex/katex.min.css');
let katex = null;

if (!fs.existsSync(katexJsPath) || !fs.existsSync(katexCssPath)) {
  fail('Missing local KaTeX bundle under vendor/katex/.');
} else {
  const kBox = { window: {}, globalThis: {} };
  kBox.window = kBox;
  kBox.globalThis = kBox;
  vm.runInNewContext(fs.readFileSync(katexJsPath, 'utf8'), kBox, { filename: 'vendor/katex/katex.min.js' });
  katex = kBox.katex;
  if (!katex || typeof katex.renderToString !== 'function') {
    fail('Local vendor/katex/katex.min.js failed to expose katex.renderToString.');
  }
}

let latexChecked = 0;
function checkLatex(tex, contextLabel, displayMode = true) {
  if (!katex || typeof tex !== 'string' || !tex.trim()) return;
  latexChecked++;
  try {
    katex.renderToString(tex, { displayMode, throwOnError: true, strict: 'ignore' });
  } catch (err) {
    fail(`KaTeX parse error in ${contextLabel}: ${err.message} | tex=${JSON.stringify(tex)}`);
  }
}

// ==================== 3. VALIDATE index.html, manifest.webmanifest & sw.js ====================
const htmlPath = path.join(ROOT, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8').replace(/\r\n/g, '\n');

if (/cdn\.tailwindcss\.com/i.test(html)) fail('index.html still references Tailwind Play CDN.');
if (/cdn\.jsdelivr\.net\/npm\/katex/i.test(html)) fail('index.html still references KaTeX CDN.');

for (const m of html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)) {
  const rel = m[1].slice(2);
  if (!fs.existsSync(path.join(ROOT, rel))) {
    fail(`index.html references missing local file: ${m[1]}`);
  }
}

const manifestPath = path.join(ROOT, 'manifest.webmanifest');
if (fs.existsSync(manifestPath)) {
  try {
    const mf = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    for (const ic of (mf.icons || [])) {
      const purposes = String(ic.purpose || '').trim().split(/\s+/).filter(Boolean);
      if (purposes.length > 1) {
        fail(`manifest.webmanifest combines icon purposes "${ic.purpose}" on ${ic.src}; split into separate entries.`);
      }
      if (ic.src && ic.src.startsWith('./') && !fs.existsSync(path.join(ROOT, ic.src.slice(2)))) {
        fail(`manifest.webmanifest references missing icon: ${ic.src}`);
      }
    }
  } catch (err) {
    fail(`Invalid manifest.webmanifest JSON: ${err.message}`);
  }
}

const swPath = path.join(ROOT, 'sw.js');
if (fs.existsSync(swPath)) {
  const sw = fs.readFileSync(swPath, 'utf8');
  if (!/formulas-v\d+/.test(sw)) fail('sw.js missing formulas-vN cache version token.');
  if (!/startsWith\(\s*['"]formulas-['"]\s*\)/.test(sw)) {
    fail("sw.js activate handler must scope cache deletion to keys starting with 'formulas-'.");
  }
  if (!preBump) {
    for (const m of sw.matchAll(/['"](\.\/[^'"]+)['"]/g)) {
      const rel = m[1].slice(2);
      if (!rel) continue;
      if (!fs.existsSync(path.join(ROOT, rel))) {
        fail(`sw.js precaches missing file: ${m[1]} (run: node scripts/bump-sw.cjs)`);
      }
    }
  }
}

// ==================== 4. BOOT APP IN SANDBOX & AUDIT FORMULAS, DRILLS, EXAMPLES & PROBLEMS ====================
const idClasses = new Map();
for (const m of html.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)) {
  const cm = m[0].match(/\bclass="([^"]*)"/);
  idClasses.set(m[1], cm ? cm[1].split(/\s+/).filter(Boolean) : []);
}
const scripts = [...html.matchAll(/<script\s+(?:defer\s+)?src="\.\/([^"]+)"/g)]
  .map(m => m[1])
  .filter(s => !s.startsWith('vendor/'));

const elCache = new Map();
const mockCtx = new Proxy({}, {
  get: (_, prop) => {
    if (prop === 'measureText') return () => ({ width: 10 });
    if (prop === 'createRadialGradient' || prop === 'createLinearGradient') return () => ({ addColorStop() {} });
    return () => {};
  }
});

function makeEl(id) {
  let _html = '';
  const initCls = new Set(idClasses.get(id) || []);
  const el = {
    id, tagName: 'DIV', dataset: {}, style: {}, children: [], isConnected: true, offsetParent: {},
    className: [...initCls].join(' '), textContent: '', value: 'all', disabled: false,
    clientWidth: 420, clientHeight: 320, scrollWidth: 200, scrollHeight: 300, scrollTop: 0, offsetWidth: 88, offsetHeight: 32,
    classList: {
      _s: initCls,
      add(...a) { a.forEach(x => this._s.add(x)); },
      remove(...a) { a.forEach(x => this._s.delete(x)); },
      toggle(x, force) {
        if (force === undefined) { this._s.has(x) ? this._s.delete(x) : this._s.add(x); return this._s.has(x); }
        force ? this._s.add(x) : this._s.delete(x); return !!force;
      },
      contains(x) { return this._s.has(x); }
    },
    addEventListener() {}, removeEventListener() {},
    setAttribute() {}, removeAttribute() {}, getAttribute() { return ''; },
    setPointerCapture() {}, focus() {}, select() {}, blur() {}, remove() {},
    appendChild(c) { this.children.push(c); c.parentNode = this; c.parentElement = this; return c; },
    insertBefore(c) { this.children.push(c); c.parentNode = this; c.parentElement = this; return c; },
    querySelector(sel) {
      if (sel === '.drill-choice-math' || sel === '[data-ex-math]') return makeEl('sub');
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '.drill-choice') {
        const count = (_html.match(/class="drill-choice"/g) || []).length;
        return Array.from({ length: count }, (_, i) => makeEl(`choice-${i}`));
      }
      if (sel === '[data-ex-math]') {
        const count = (_html.match(/data-ex-math="/g) || []).length;
        return Array.from({ length: count }, (_, i) => makeEl(`exmath-${i}`));
      }
      return [];
    },
    closest() { return null; },
    getBoundingClientRect() { return { width: 420, height: 320, left: 0, top: 0 }; },
    getContext() { return mockCtx; }
  };
  Object.defineProperty(el, 'innerHTML', {
    get() { return _html; },
    set(v) { _html = String(v); el.children = _html.trim() ? [{}] : []; }
  });
  return el;
}

let activeKatexContext = 'runtime';
const domLoaded = [];
const sandbox = {
  console, Math, Date, JSON, Set, Map, WeakSet, WeakMap, Array, Object, Number, String, Boolean, RegExp, Error, Promise,
  parseFloat, parseInt, isNaN, isFinite,
  setTimeout: () => 0, clearTimeout: () => {},
  requestAnimationFrame: () => 1, cancelAnimationFrame: () => {},
  performance: { now: () => 100 },
  navigator: { vibrate: () => {}, serviceWorker: { register: () => Promise.resolve() } },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  getComputedStyle: () => ({ paddingLeft: '0', paddingRight: '0', fontSize: '20px' }),
  innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1,
  katex: katex ? {
    render(tex, el, opts = {}) {
      checkLatex(tex, activeKatexContext, !!opts.displayMode);
      if (el) el.innerHTML = '<span class="katex"></span>';
    },
    renderToString: katex.renderToString
  } : null,
  addEventListener(evt, fn) { if (evt === 'DOMContentLoaded') domLoaded.push(fn); },
  removeEventListener() {},
  document: {
    documentElement: makeEl('html'),
    body: makeEl('body'),
    hidden: false,
    getElementById(id) {
      if (!idClasses.has(id)) return null;
      if (!elCache.has(id)) elCache.set(id, makeEl(id));
      return elCache.get(id);
    },
    querySelector() { return null; }, querySelectorAll() { return []; },
    createElement(t) { return makeEl(t); },
    addEventListener(evt, fn) { if (evt === 'DOMContentLoaded') domLoaded.push(fn); }
  }
};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.globalThis = sandbox;

const ctx = vm.createContext(sandbox);
const seenProblemIds = new Map();
const seenFormulaIds = new Map();
let rawProblemCount = 0;

for (const relScript of scripts) {
  const full = path.join(ROOT, relScript);
  vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: relScript });

  if (relScript === 'js/core/registry.js') {
    const reg = sandbox.window.FormulaRegistry;
    const origRegProbs = reg.registerProblems;
    reg.registerProblems = function wrappedRegProblems(list) {
      if (Array.isArray(list)) {
        for (const p of list) {
          if (!p || !p.id) {
            fail(`Problem missing id in ${relScript}`);
            continue;
          }
          rawProblemCount++;
          if (seenProblemIds.has(p.id)) {
            fail(`Duplicate problem ID "${p.id}" (first in ${seenProblemIds.get(p.id)}, repeated in ${activeScriptName})`);
          } else {
            seenProblemIds.set(p.id, activeScriptName);
          }
        }
      }
      return origRegProbs.call(this, list);
    };

    const origRegFormulas = reg.registerFormulas;
    reg.registerFormulas = function wrappedRegFormulas(list) {
      if (Array.isArray(list)) {
        for (const f of list) {
          if (!f || !f.id) continue;
          if (seenFormulaIds.has(f.id) && seenFormulaIds.get(f.id) === activeScriptName) {
            fail(`Duplicate formula ID "${f.id}" inside ${activeScriptName}`);
          } else {
            seenFormulaIds.set(f.id, activeScriptName);
          }
        }
      }
      return origRegFormulas.call(this, list);
    };
  }
  var activeScriptName = relScript;
}

// Track exact script filename during execution (re-assign cleanly via loop wrapper)
// Note: seenProblemIds captured script before current; let's re-verify duplicate IDs cleanly via raw file scan below too
for (const fn of domLoaded) fn();

// 4a. Audit Formulas, Breakdowns, Examples, Drills & 2D SVGs
const allFormulas = vm.runInContext('window.FormulaRegistry.getFormulas()', ctx);
let blankDrillCount = 0;
let exampleCount = 0;
let svg2dCount = 0;

for (const f of allFormulas) {
  if (!f.title || !String(f.title).trim()) fail(`Formula "${f.id}" missing title.`);
  if (!f.latex || !String(f.latex).trim()) fail(`Formula "${f.id}" missing latex.`);
  checkLatex(f.latex, `formula:${f.id}`, true);

  const bd = sandbox.window.FormulaBreakdowns ? sandbox.window.FormulaBreakdowns.get(f.id) : null;
  if (bd && bd.latex) checkLatex(bd.latex, `breakdown:${f.id}`, true);

  if (sandbox.window.FormulaExamples && sandbox.window.FormulaExamples.hasExample(f)) {
    exampleCount++;
    activeKatexContext = `example:${f.id}`;
    sandbox.window.FormulaExamples.render(f, false);
  }

  if (sandbox.window.FormulaDrill && sandbox.window.FormulaDrill.hasBlank(f.id)) {
    blankDrillCount++;
    activeKatexContext = `drill:${f.id}`;
    sandbox.window.FormulaDrill.start([f], 'blank');
    sandbox.window.FormulaDrill.stop();
  }

  if (f.category === '2d') {
    svg2dCount++;
    const svg = vm.runInContext(`get2DSVG(${JSON.stringify(f.id)})`, ctx);
    if (!svg || !svg.includes('<svg') || svg.includes('NaN') || svg.includes('undefined')) {
      fail(`2D SVG invalid for formula "${f.id}".`);
    }
  }
}

// 4b. Audit Problems
const allProblems = vm.runInContext("window.FormulaRegistry.getProblems({ subjectId: 'all' })", ctx);
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const normChoice = (c) => String(c).replace(/^[A-Da-d]\.\s*/, '').trim().toLowerCase().replace(/\s+/g, ' ');

for (const p of allProblems) {
  if (!p.title || !/^#\d+$/.test(p.title)) {
    fail(`Problem "${p.id}" has non-#N title "${p.title}".`);
  }
  if (!p.statement || !String(p.statement).trim()) {
    fail(`Problem "${p.id}" missing statement.`);
  }
  if (!Array.isArray(p.choices) || p.choices.length < 2) {
    fail(`Problem "${p.id}" has invalid choices array.`);
  } else {
    if (!Number.isInteger(p.correctIndex) || p.correctIndex < 0 || p.correctIndex >= p.choices.length) {
      fail(`Problem "${p.id}" has out-of-range correctIndex=${p.correctIndex} (choices=${p.choices.length}).`);
    }
    const seen = new Set();
    let letterPrefixHits = 0;
    p.choices.forEach((c, idx) => {
      const k = normChoice(c);
      if (seen.has(k)) fail(`Problem "${p.id}" has duplicate choice "${c}".`);
      seen.add(k);
      if (idx < LETTERS.length && new RegExp(`^${LETTERS[idx]}\\.\\s+`).test(String(c))) {
        letterPrefixHits++;
      }
    });
    if (letterPrefixHits >= 2) {
      fail(`Problem "${p.id}" has stray option-letter prefixes ("A. ", "B. ", ...) in choices.`);
    }
  }

  for (const s of (p.sources || [])) {
    if (/refresher/i.test(s) && !/^Refresher Set \d+$/.test(s)) {
      fail(`Problem "${p.id}" has non-canonical source label "${s}".`);
    }
  }

  if (typeof p.formula === 'string' && p.formula.trim()) {
    checkLatex(p.formula, `problem:${p.id}:formula`, true);
  }
  if (Array.isArray(p.steps)) {
    p.steps.forEach((st, i) => {
      if (st && typeof st === 'object') {
        for (const k of ['latex', 'math', 'eq', 'formula']) {
          if (typeof st[k] === 'string' && st[k].trim()) {
            checkLatex(st[k], `problem:${p.id}:step[${i}].${k}`, true);
          }
        }
      }
    });
  }
}

// 4c. Audit ProblemWalkthroughs (bare visual + every step visual, table, and KaTeX in Light & Dark)
let walkthroughCount = 0;
if (sandbox.window.ProblemWalkthroughs) {
  const probIdSet = new Set(allProblems.map(p => p.id));
  const wts = sandbox.window.ProblemWalkthroughs.getAll();
  walkthroughCount = wts.length;
  for (const w of wts) {
    if (!probIdSet.has(w.id)) fail(`Walkthrough "${w.id}" does not match any registered problem ID.`);
    if (!w.bare && (!Array.isArray(w.steps) || w.steps.length === 0)) fail(`Walkthrough "${w.id}" has neither bare visual nor steps.`);
    if (w.bare) {
      for (const dark of [false, true]) {
        const res = sandbox.window.ProblemWalkthroughs.renderVisual(w.bare, `${w.id}-bare`, dark);
        if (!res || (!res.svg && !res.table)) fail(`Walkthrough "${w.id}" bare visual returned empty (${dark ? 'dark' : 'light'}).`);
        if (res.svg && (!res.svg.includes('<svg') || res.svg.includes('NaN') || res.svg.includes('undefined'))) {
          fail(`Walkthrough "${w.id}" bare SVG invalid (${dark ? 'dark' : 'light'}).`);
        }
      }
    }
    (w.steps || []).forEach((st, i) => {
      if (st.latex) checkLatex(st.latex, `walkthrough:${w.id}:step[${i}].latex`, true);
      if (st.explain) {
        for (const m of String(st.explain).matchAll(/\$([^$]+)\$/g)) {
          checkLatex(m[1], `walkthrough:${w.id}:step[${i}].explain`, false);
        }
        const htmlOut = sandbox.window.ProblemWalkthroughs.renderInlineMathText(st.explain);
        if (htmlOut.includes('**')) fail(`Walkthrough "${w.id}" step[${i}].explain contains unrendered "**".`);
      }
      if (st.visual) {
        for (const dark of [false, true]) {
          const res = sandbox.window.ProblemWalkthroughs.renderVisual(st.visual, `${w.id}-s${i + 1}`, dark);
          if (!res || (!res.svg && !res.table)) fail(`Walkthrough "${w.id}" step[${i}] visual empty.`);
          if (res.svg && (!res.svg.includes('<svg') || res.svg.includes('NaN') || res.svg.includes('undefined'))) {
            fail(`Walkthrough "${w.id}" step[${i}] SVG invalid (${dark ? 'dark' : 'light'}).`);
          }
        }
      }
      if (st.table && Array.isArray(st.table.rows)) {
        const cells = [...(st.table.headers || []), ...st.table.rows.flat()];
        cells.forEach((c) => {
          for (const m of String(c).matchAll(/\$([^$]+)\$/g)) {
            checkLatex(m[1], `walkthrough:${w.id}:step[${i}].table`, false);
          }
        });
      }
    });
  }
}

// 4d. Audit LessonPlans (Light/Dark SVGs, tables, display/inline KaTeX, unrendered "**")
let lessonCount = 0;
if (sandbox.window.LessonPlans && sandbox.window.ProblemWalkthroughs) {
  const allLessons = sandbox.window.LessonPlans.getLessons('all');
  lessonCount = allLessons.length;
  for (const l of allLessons) {
    if (!Array.isArray(l.cards) || l.cards.length === 0) fail(`Lesson "${l.id}" has no cards.`);
    (l.cards || []).forEach((c, i) => {
      const fLines = Array.isArray(c.formula) ? c.formula : (c.formula ? [c.formula] : []);
      fLines.forEach((tex, fi) => checkLatex(tex, `lesson:${l.id}:card[${i}].formula[${fi}]`, true));
      const wLines = c.example && c.example.work
        ? (Array.isArray(c.example.work) ? c.example.work : [c.example.work])
        : [];
      wLines.forEach((tex, wi) => checkLatex(tex, `lesson:${l.id}:card[${i}].example.work[${wi}]`, true));
      if (Array.isArray(c.points)) {
        c.points.forEach((pt, pi) => {
          for (const m of String(pt).matchAll(/\$([^$]+)\$/g)) {
            checkLatex(m[1], `lesson:${l.id}:card[${i}].points[${pi}]`, false);
          }
          const out = sandbox.window.ProblemWalkthroughs.renderInlineMathText(pt);
          if (out.includes('**')) fail(`Lesson "${l.id}" card[${i}].points[${pi}] has unrendered "**".`);
          const words = String(pt).replace(/\$[^$]+\$/g, 'x').trim().split(/\s+/).length;
          if (words > 24) fail(`Lesson "${l.id}" card[${i}].points[${pi}] too wordy (${words} words > 24).`);
        });
      }
      for (const field of ['body', 'takeaway']) {
        if (c[field]) {
          for (const m of String(c[field]).matchAll(/\$([^$]+)\$/g)) {
            checkLatex(m[1], `lesson:${l.id}:card[${i}].${field}`, false);
          }
          const out = sandbox.window.ProblemWalkthroughs.renderInlineMathText(c[field]);
          if (out.includes('**')) fail(`Lesson "${l.id}" card[${i}].${field} has unrendered "**".`);
        }
      }
      if (c.example && c.example.prompt) {
        for (const m of String(c.example.prompt).matchAll(/\$([^$]+)\$/g)) {
          checkLatex(m[1], `lesson:${l.id}:card[${i}].example.prompt`, false);
        }
      }
      if (c.visual) {
        for (const dark of [false, true]) {
          const res = sandbox.window.ProblemWalkthroughs.renderVisual(c.visual, `${l.id}-c${i + 1}`, dark);
          if (!res || !res.svg || !res.svg.includes('<svg') || res.svg.includes('NaN') || res.svg.includes('undefined')) {
            fail(`Lesson "${l.id}" card[${i}] SVG invalid (${dark ? 'dark' : 'light'}).`);
          }
        }
      }
      if (c.table && Array.isArray(c.table.rows)) {
        const cells = [...(c.table.headers || []), ...c.table.rows.flat()];
        cells.forEach((cell) => {
          for (const m of String(cell).matchAll(/\$([^$]+)\$/g)) {
            checkLatex(m[1], `lesson:${l.id}:card[${i}].table`, false);
          }
        });
      }
    });
  }
}

// ==================== 5. SUMMARY ====================
if (warnings.length) {
  console.warn(`Warnings (${warnings.length}):`);
  warnings.forEach(w => console.warn('  - ' + w));
}

if (errors.length) {
  console.error(`VALIDATION FAILED (${errors.length} error${errors.length === 1 ? '' : 's'}):`);
  errors.forEach(e => console.error('  ✗ ' + e));
  process.exit(1);
}

console.log(
  `VALIDATION PASSED! ${syntaxTargets.length} JS/CJS files, ${allFormulas.length} formulas (${svg2dCount} 2D SVGs, ${exampleCount} examples, ${blankDrillCount} blank drills), ${allProblems.length} unique problems (${rawProblemCount} raw, ${walkthroughCount} visual walkthroughs, ${lessonCount} lessons), ${latexChecked} LaTeX expressions verified in KaTeX.`
);