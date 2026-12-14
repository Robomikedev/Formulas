const fs = require('fs');
const vm = require('vm');
const path = require('path');
const crypto = require('crypto');

const ROOT = process.cwd();

// ==================== 1. LOAD FULL REGISTRY + OVERRIDES ====================
function loadAppState() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script\s+(?:defer\s+)?src="\.\/([^"]+)"/g)].map(m => m[1]);
  const makeEl = () => ({
    style: {}, dataset: {}, value: '', checked: false, disabled: false, textContent: '', innerHTML: '',
    classList: { add(){}, remove(){}, toggle(){ return false; }, contains(){ return false; } },
    addEventListener(){}, removeEventListener(){}, setAttribute(){}, getAttribute: () => null,
    querySelector: () => null, querySelectorAll: () => [], appendChild(){}, insertBefore(){}, removeChild(){}
  });
  const sandbox = {
    console: { log(){}, warn(){}, error(){} },
    Math, Date, JSON, Set, Map, Array, Object, Number, String, Boolean, RegExp, Error, Promise,
    setTimeout: () => 0, clearTimeout(){}, setInterval: () => 0, clearInterval(){},
    requestAnimationFrame: () => 0, cancelAnimationFrame(){},
    location: { protocol: 'file:', hostname: '', href: 'file:///index.html' },
    navigator: { serviceWorker: null },
    localStorage: { getItem: () => null, setItem(){}, removeItem(){} },
    matchMedia: () => ({ matches: false, addEventListener(){} }),
    document: {
      documentElement: makeEl(), body: makeEl(), head: makeEl(),
      getElementById: () => null, createElement: () => makeEl(),
      querySelector: () => null, querySelectorAll: () => [],
      addEventListener(){}, removeEventListener(){}
    },
    addEventListener(){}, removeEventListener(){}
  };
  sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);

  const queue = scripts.filter(s => !s.startsWith('vendor/') && s !== 'js/core/app.js').slice();
  const executed = new Set();
  for (let i = 0; i < queue.length; i++) {
    const rel = queue[i];
    if (executed.has(rel)) continue;
    executed.add(rel);
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) continue;
    vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: rel });
    if (rel === 'js/core/pack-loader.js' && sandbox.window.PackLoader) {
      queue.splice(i + 1, 0, ...sandbox.window.PackLoader.getAllScripts());
    }
  }
  sandbox.window.FormulaRegistry?.flushPacks?.();
  sandbox.window.FormulaEditor?.applySavedOverrides?.();

  return {
    formulas: sandbox.window.FormulaRegistry.getFormulas(),
    manifest: (sandbox.window.DiagramManifest && sandbox.window.DiagramManifest.files) || {},
    scene3d: sandbox.window.Scene3D || null
  };
}

// ==================== 2. SYMBOL & TEXT HELPERS ====================
const SUB_MAP = { '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₙ':'n','ᵢ':'i','ₒ':'o','ₓ':'x' };
const SUP_MAP = { '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','ⁿ':'n' };
const GREEK_ALIASES = {
  'θ':'theta','φ':'phi','ϕ':'phi','ψ':'psi','α':'alpha','β':'beta','γ':'gamma','δ':'delta',
  'Δ':'Delta','λ':'lambda','μ':'mu','ν':'nu','ω':'omega','Ω':'Omega','ρ':'rho','σ':'sigma',
  'Σ':'Sigma','τ':'tau','η':'eta','ε':'epsilon','ϵ':'epsilon','π':'pi','κ':'kappa'
};

function escXml(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function stripHtml(s) {
  return String(s ?? '')
    .replace(/<sub[^>]*>(.*?)<\/sub>/gi, '_$1')
    .replace(/<sup[^>]*>(.*?)<\/sup>/gi, '^$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

function normSym(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/[₀₁₂₃₄₅₆₇₈₉ₙᵢₒₓ]/g, c => SUB_MAP[c] || c)
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]/g, c => SUP_MAP[c] || c)
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[_^{}\s'′’‘°%()[\]]+/g, '')
    .replace(/[−–—]/g, '-').trim();
}

function extractLegendEntries(legend) {
  if (!Array.isArray(legend)) return [];
  const entries = [];
  for (const row of legend) {
    if (!Array.isArray(row) || !row[0]) continue;
    const symRaw = stripHtml(row[0]);
    const descRaw = stripHtml(row[1] || '');
    const rawPlain = String(row[0]).replace(/<[^>]+>/g, '');
    const parts = rawPlain.split(/\s*(?:,|\/|…|\.\.\.|−|-|\+|·|\bor\b)\s*/i);
    const subSyms = [];
    const seen = new Set();
    for (const p of parts) {
      const cleaned = p.replace(/\([^)]*\)/g, '').trim();
      const n = normSym(cleaned);
      if (!n || n.length > 10 || /^\d+(\.\d+)?$/.test(n)) continue;
      if (!seen.has(n.toLowerCase())) {
        seen.add(n.toLowerCase());
        subSyms.push({ raw: cleaned, norm: n });
      }
    }
    if (subSyms.length) entries.push({ symDisplay: symRaw, desc: descRaw, subSyms });
  }
  return entries;
}

function textHasSymbol(allPlainTexts, symObj) {
  const target = symObj.norm;
  const targetLower = target.toLowerCase();
  const greekName = GREEK_ALIASES[target] || GREEK_ALIASES[target[0]];
  for (const rawTxt of allPlainTexts) {
    const normTxt = rawTxt
      .replace(/[₀₁₂₃₄₅₆₇₈₉ₙᵢₒₓ]/g, c => SUB_MAP[c] || c)
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]/g, c => SUP_MAP[c] || c)
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/_/g, '');
    const toks = normTxt.match(/[A-Za-zα-ωΑ-ΩΔστωθφψγλμνρδϵεηκπ][A-Za-z0-9α-ωΑ-Ω]*/g) || [];
    for (const tk of toks) {
      if (tk === target || tk.toLowerCase() === targetLower) return true;
      if (target.length >= 2 && tk.startsWith(target)) return true;
      if (target.length === 1 && /^[A-Za-zα-ωΑ-Ω]$/.test(target) && tk.length <= 5 && tk.includes(target)) return true;
      if (greekName && tk.toLowerCase() === greekName.toLowerCase()) return true;
    }
    if (target.length === 1 && /[^\x00-\x7F]/.test(target) && normTxt.includes(target)) return true;
    if (target.length >= 3 && normTxt.toLowerCase().includes(targetLower)) return true;
  }
  return false;
}

function formatTspan(raw, parentSz) {
  const scriptSz = Math.max(8, Math.round(parentSz * 0.72));
  const escaped = escXml(raw);
  return escaped
    .replace(/([A-Za-z0-9α-ωΑ-Ω°)])\^([A-Za-z0-9+\-−]+)/g, (_, b, e) =>
      `${b}<tspan baseline-shift="super" font-size="${scriptSz}" class="svg-label-upright">${e}</tspan>`
    )
    .replace(/(?<![A-Za-z_])([A-Za-zα-ωΑ-ΩΔστωθφψγλμνρδϵεηκπ][\u0300-\u036f]?[A-Za-z]?)_([A-Za-z0-9]+(?:,[A-Za-z0-9]+)?)/g, (_, b, sub) =>
      `${b}<tspan baseline-shift="sub" font-size="${scriptSz}" class="svg-label-upright">${sub}</tspan>`
    );
}

function shortenDesc(desc, maxLen = 19) {
  let d = String(desc || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\s*[:;].*$/, '')
    .replace(/\s+/g, ' ').trim();
  if (!d) return '';
  if (d.length <= maxLen) return d;
  const words = d.split(' ');
  let out = '';
  for (const w of words) {
    if ((out ? out.length + 1 : 0) + w.length > maxLen) break;
    out = out ? `${out} ${w}` : w;
  }
  return out || d.slice(0, maxLen - 1) + '…';
}

function parseViewBox(svg) {
  const m = svg.match(/viewBox\s*=\s*"([^"]+)"/i);
  if (m) {
    const p = m[1].trim().split(/[\s,]+/).map(Number);
    if (p.length === 4 && p.every(Number.isFinite)) return p;
  }
  return [0, 0, 560, 420];
}

function getAllSvgTexts(svg) {
  const out = [];
  const re = /<text\b([^>]*)>([\s\S]*?)<\/text>/gi;
  let m;
  while ((m = re.exec(svg)) !== null) {
    const attrs = m[1], inner = m[2];
    const plain = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
    const x = parseFloat((attrs.match(/\bx="([^"]+)"/i) || [])[1] || '0');
    const y = parseFloat((attrs.match(/\by="([^"]+)"/i) || [])[1] || '0');
    const size = parseFloat((attrs.match(/\bfont-size="([^"]+)"/i) || [])[1] || '16');
    const anchor = ((attrs.match(/\btext-anchor="([^"]+)"/i) || [])[1] || 'start').toLowerCase();
    const isMono = /mono/i.test(attrs);
    const estW = plain.length * size * (isMono ? 0.60 : 0.54);
    const left = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x;
    out.push({ full: m[0], index: m.index, attrs, inner, plain, x, y, size, anchor, left, right: left + estW, top: y - size * 0.85, bottom: y + size * 0.25 });
  }
  return out;
}

// Compute lowest visual Y of existing shapes & text (ignoring <defs> contents)
function getMaxVisualY(svg) {
  const body = svg.replace(/<defs\b[\s\S]*?<\/defs>/gi, '');
  let maxY = 260;
  for (const m of body.matchAll(/<rect\b([^>]*)\/?>/gi)) {
    const y = parseFloat((m[1].match(/\by="([^"]+)"/i) || [])[1]);
    const h = parseFloat((m[1].match(/\bheight="([^"]+)"/i) || [])[1]);
    if (Number.isFinite(y) && Number.isFinite(h)) maxY = Math.max(maxY, y + h);
  }
  for (const m of body.matchAll(/<circle\b([^>]*)\/?>/gi)) {
    const cy = parseFloat((m[1].match(/\bcy="([^"]+)"/i) || [])[1]);
    const r = parseFloat((m[1].match(/\br="([^"]+)"/i) || [])[1]);
    if (Number.isFinite(cy) && Number.isFinite(r)) maxY = Math.max(maxY, cy + r);
  }
  for (const m of body.matchAll(/<ellipse\b([^>]*)\/?>/gi)) {
    const cy = parseFloat((m[1].match(/\bcy="([^"]+)"/i) || [])[1]);
    const ry = parseFloat((m[1].match(/\bry="([^"]+)"/i) || [])[1]);
    if (Number.isFinite(cy) && Number.isFinite(ry)) maxY = Math.max(maxY, cy + ry);
  }
  for (const m of body.matchAll(/<line\b([^>]*)\/?>/gi)) {
    const y1 = parseFloat((m[1].match(/\by1="([^"]+)"/i) || [])[1]);
    const y2 = parseFloat((m[1].match(/\by2="([^"]+)"/i) || [])[1]);
    if (Number.isFinite(y1)) maxY = Math.max(maxY, y1);
    if (Number.isFinite(y2)) maxY = Math.max(maxY, y2);
  }
  for (const m of body.matchAll(/<(?:polygon|polyline)\b([^>]*)\/?>/gi)) {
    const pts = (m[1].match(/\bpoints="([^"]+)"/i) || [])[1] || '';
    const nums = (pts.match(/-?\d*\.?\d+/g) || []).map(Number);
    for (let i = 1; i < nums.length; i += 2) maxY = Math.max(maxY, nums[i]);
  }
  for (const m of body.matchAll(/<path\b([^>]*)\/?>/gi)) {
    const d = (m[1].match(/\bd="([^"]+)"/i) || [])[1] || '';
    const pairs = [...d.matchAll(/(-?\d*\.?\d+)[,\s]+(-?\d*\.?\d+)/g)];
    for (const p of pairs) {
      const py = parseFloat(p[2]);
      if (Number.isFinite(py) && py >= 0 && py <= 600) maxY = Math.max(maxY, py);
    }
  }
  for (const t of getAllSvgTexts(body)) {
    if (t.plain) maxY = Math.max(maxY, t.bottom);
  }
  return Math.ceil(maxY);
}

// ==================== 3. BESPOKE SCHEMATICS FOR MISMATCHED VISCOSITY SLIDES ====================
function makeCustomSvg(id, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n` +
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420" role="img" aria-label="${escXml(id)} diagram">
  <defs>
    <style>
      .svg-label { font-family: "STIX Two Text", "Cambria Math", Georgia, serif; font-style: italic; font-weight: 600; }
      .svg-label-upright { font-family: "STIX Two Text", "Cambria Math", Georgia, serif; font-style: normal; font-weight: 600; }
      .svg-mono { font-family: "JetBrains Mono", ui-monospace, monospace; font-weight: 700; }
    </style>
    <marker id="arrA-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#D45432"/></marker>
    <marker id="arrS-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2B7A57"/></marker>
  </defs>
${body}
</svg>\n`;
}

const CUSTOM_OVERRIDES = {
  'md-brg-ssu': makeCustomSvg('md-brg-ssu', [
    `  <rect x="225" y="75" width="110" height="125" rx="6" fill="#EDEAE2" stroke="#181818" stroke-width="2.4"/>`,
    `  <rect x="233" y="102" width="94" height="90" fill="rgba(184, 123, 20, 0.16)" stroke="none"/>`,
    `  <rect x="272" y="200" width="16" height="28" fill="#EDEAE2" stroke="#181818" stroke-width="2"/>`,
    `  <line x1="280" y1="228" x2="280" y2="275" stroke="#D45432" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#arrA-md-brg-ssu)"/>`,
    `  <path d="M 242,282 L 318,282 L 304,330 L 256,330 Z" fill="rgba(43, 122, 87, 0.13)" stroke="#2B7A57" stroke-width="2.2"/>`,
    `  <text x="280" y="313" fill="#2B7A57" font-size="14" text-anchor="middle" class="svg-mono">60 mL Flask</text>`,
    `  <text x="280" y="152" fill="#B87B14" font-size="14" text-anchor="middle" class="svg-mono">Oil Sample</text>`,
    `  <text x="352" y="248" fill="#D45432" font-size="15" text-anchor="start" class="svg-mono">Efflux Time: SSU (s)</text>`,
    `  <text x="205" y="148" fill="#181818" font-size="15" text-anchor="end" class="svg-label">ν<tspan baseline-shift="sub" font-size="10" class="svg-label-upright">cSt</tspan> (mm<tspan baseline-shift="super" font-size="10" class="svg-label-upright">2</tspan>/s)</text>`,
    `  <rect x="115" y="360" width="330" height="30" rx="7" fill="#EDEAE2" stroke="#D4CFC5" stroke-width="1.4"/>`,
    `  <text x="280" y="380" fill="#181818" font-size="13" text-anchor="middle" class="svg-mono">Saybolt Viscometer: SSU → ν<tspan baseline-shift="sub" font-size="9" class="svg-label-upright">cSt</tspan></text>`
  ].join('\n')),

  'md-brg-reyn': makeCustomSvg('md-brg-reyn', [
    `  <rect x="65" y="145" width="175" height="96" rx="10" fill="rgba(43, 122, 87, 0.12)" stroke="#2B7A57" stroke-width="2.4"/>`,
    `  <rect x="320" y="145" width="175" height="96" rx="10" fill="rgba(212, 84, 50, 0.12)" stroke="#D45432" stroke-width="2.4"/>`,
    `  <line x1="246" y1="193" x2="312" y2="193" stroke="#181818" stroke-width="2.8" marker-end="url(#arrA-md-brg-reyn)"/>`,
    `  <text x="152" y="185" fill="#2B7A57" font-size="22" text-anchor="middle" class="svg-label">μ<tspan baseline-shift="sub" font-size="14" class="svg-label-upright">cP</tspan></text>`,
    `  <text x="152" y="216" fill="#5E5C56" font-size="13" text-anchor="middle" class="svg-mono">centipoise (mPa·s)</text>`,
    `  <text x="407" y="185" fill="#D45432" font-size="22" text-anchor="middle" class="svg-label">μ<tspan baseline-shift="sub" font-size="14" class="svg-label-upright">reyn</tspan></text>`,
    `  <text x="407" y="216" fill="#5E5C56" font-size="13" text-anchor="middle" class="svg-mono">lb·s / in<tspan baseline-shift="super" font-size="9" class="svg-label-upright">2</tspan></text>`,
    `  <text x="280" y="176" fill="#181818" font-size="12" text-anchor="middle" class="svg-mono">÷ 6.89×10<tspan baseline-shift="super" font-size="8" class="svg-label-upright">6</tspan></text>`,
    `  <rect x="125" y="305" width="310" height="30" rx="7" fill="#EDEAE2" stroke="#D4CFC5" stroke-width="1.4"/>`,
    `  <text x="280" y="325" fill="#181818" font-size="13" text-anchor="middle" class="svg-mono">1 microreyn (10<tspan baseline-shift="super" font-size="9" class="svg-label-upright">-6</tspan> reyn) ≈ 6.895 cP</text>`
  ].join('\n')),

  'md-brg-mu-nu': makeCustomSvg('md-brg-mu-nu', [
    `  <rect x="55" y="148" width="135" height="90" rx="10" fill="#EDEAE2" stroke="#181818" stroke-width="2.2"/>`,
    `  <rect x="215" y="148" width="130" height="90" rx="10" fill="rgba(43, 122, 87, 0.12)" stroke="#2B7A57" stroke-width="2.2"/>`,
    `  <rect x="375" y="148" width="135" height="90" rx="10" fill="rgba(212, 84, 50, 0.12)" stroke="#D45432" stroke-width="2.4"/>`,
    `  <text x="122" y="186" fill="#181818" font-size="24" text-anchor="middle" class="svg-label">ρ</text>`,
    `  <text x="122" y="216" fill="#5E5C56" font-size="12" text-anchor="middle" class="svg-mono">density</text>`,
    `  <text x="202" y="198" fill="#181818" font-size="22" text-anchor="middle" class="svg-mono">×</text>`,
    `  <text x="280" y="186" fill="#2B7A57" font-size="24" text-anchor="middle" class="svg-label">ν</text>`,
    `  <text x="280" y="216" fill="#5E5C56" font-size="12" text-anchor="middle" class="svg-mono">kinematic visc.</text>`,
    `  <text x="360" y="198" fill="#181818" font-size="22" text-anchor="middle" class="svg-mono">=</text>`,
    `  <text x="442" y="186" fill="#D45432" font-size="24" text-anchor="middle" class="svg-label">μ</text>`,
    `  <text x="442" y="216" fill="#5E5C56" font-size="12" text-anchor="middle" class="svg-mono">dynamic visc.</text>`,
    `  <rect x="135" y="305" width="290" height="30" rx="7" fill="#EDEAE2" stroke="#D4CFC5" stroke-width="1.4"/>`,
    `  <text x="280" y="325" fill="#181818" font-size="13" text-anchor="middle" class="svg-mono">Dynamic = Density × Kinematic</text>`
  ].join('\n'))
};

// ==================== 4. UPGRADE 3D SCENES IN js/core/scene-3d.js ====================
function upgrade3DScenes(formulas, scene3d) {
  if (!scene3d) return 0;
  const extraLabelsById = {};
  const labelSlots = [
    [1.38, 0, 0.35], [0, 1.38, 0.35], [-1.32, 0, 0.45], [0, -1.32, 0.45],
    [0.95, 0.95, 0.85], [-0.95, 0.95, 0.85], [0.95, -0.95, -0.55], [0, 0, 1.48]
  ];
  const semanticCoords = {
    'R': [1.05, 0, 0.25], 'r': [1.32, 0.42, 0.32], 'h': [1.28, 0, 0.05], 'H': [1.32, 0, 0.05],
    'a': [1.30, 0, 0.0], 'b': [0, 1.25, 0.0], 'c': [0, 0, 1.28], 'd': [0, 1.25, -0.15],
    'l': [1.20, 0, -0.35], 's': [0.95, 0.95, 0.1], 'e': [0.95, 0.95, 0.1],
    'A1': [0, 0, 1.18], 'A2': [0, 0, -1.12], 'Am': [1.25, 0, 0.05], 'B': [0, 0, -1.08],
    'B1': [0, 0, 1.15], 'B2': [0, 0, -1.12], 'P': [1.22, 0.4, -0.85], 'p': [1.22, 0.4, -0.85],
    'V': [-1.22, 0, 1.18], 'S': [-1.22, 0, 1.18], 'L': [1.18, 0.35, 0.35], 'n': [-1.18, 0.45, -0.85]
  };
  const colors = ['accent', 'sage', 'ochre', 'stroke'];

  let addedTotal = 0;
  for (const f of formulas) {
    if (f.category !== '3d') continue;
    const sc = scene3d.getStarterScene(f.id);
    if (!sc || !Array.isArray(sc.objects)) continue;
    const existingLabels = sc.objects.filter(o => o.type === 'label').map(o => String(o.text || ''));
    const usedCoords = sc.objects.filter(o => o.type === 'label').map(o => [Number(o.x) || 0, Number(o.y) || 0, Number(o.z) || 0]);

    const entries = extractLegendEntries(f.legend);
    const missing = [];
    for (const ent of entries) {
      for (const s of ent.subSyms) {
        if (!textHasSymbol(existingLabels, s)) missing.push(s);
      }
    }
    if (!missing.length) continue;

    const extras = [];
    let slotIdx = 0;
    for (let i = 0; i < missing.length; i++) {
      const sym = missing[i];
      // Skip pure result symbols (V, SA, LSA, A, S) if already 3+ geometric labels exist
      let pos = semanticCoords[sym.norm] ? semanticCoords[sym.norm].slice() : null;
      const isCrowded = (p) => usedCoords.some(u => Math.hypot(u[0] - p[0], u[1] - p[1], u[2] - p[2]) < 0.55);
      if (!pos || isCrowded(pos)) {
        while (slotIdx < labelSlots.length && isCrowded(labelSlots[slotIdx])) slotIdx++;
        pos = labelSlots[slotIdx % labelSlots.length].slice();
        slotIdx++;
      }
      usedCoords.push(pos);
      extras.push({
        id: `auto-lbl-${i + 1}`,
        type: 'label',
        x: Math.round(pos[0] * 100) / 100,
        y: Math.round(pos[1] * 100) / 100,
        z: Math.round(pos[2] * 100) / 100,
        text: sym.raw,
        color: colors[i % colors.length],
        size: 19
      });
      addedTotal++;
    }
    if (extras.length) extraLabelsById[f.id] = extras;
  }

  const sc3dPath = path.join(ROOT, 'js/core/scene-3d.js');
  let sc3d = fs.readFileSync(sc3dPath, 'utf8').replace(/\r\n/g, '\n');

  const markerStart = '  // __AUTO_3D_SYMBOL_LABELS_START__';
  const markerEnd = '  // __AUTO_3D_SYMBOL_LABELS_END__';
  const helperBlock = `${markerStart}\n  const EXTRA_3D_LABELS = ${JSON.stringify(extraLabelsById)};\n  function enrichStarterScene(id, sc) {\n    const extras = EXTRA_3D_LABELS[id];\n    if (!sc || !Array.isArray(sc.objects) || !extras) return sc;\n    const copy = JSON.parse(JSON.stringify(sc));\n    for (const ex of extras) {\n      if (!copy.objects.some(o => o.type === 'label' && o.text === ex.text)) copy.objects.push(ex);\n    }\n    return copy;\n  }\n${markerEnd}\n`;

  if (sc3d.includes(markerStart) && sc3d.includes(markerEnd)) {
    const s = sc3d.indexOf(markerStart);
    const e = sc3d.indexOf(markerEnd) + markerEnd.length;
    sc3d = sc3d.slice(0, s) + helperBlock.trimEnd() + sc3d.slice(e);
  } else {
    const retRe = /\n  return \{\s*\n    getOverride,/;
    const m = retRe.exec(sc3d);
    if (!m) throw new Error('Could not locate return block in js/core/scene-3d.js');
    sc3d = sc3d.slice(0, m.index) + '\n' + helperBlock + sc3d.slice(m.index);
    sc3d = sc3d.replace(
      '    getStarterScene,',
      '    getStarterScene: (id) => enrichStarterScene(id, getStarterScene(id)),'
    );
  }

  new vm.Script(sc3d, { filename: 'scene-3d.js' });
  fs.writeFileSync(sc3dPath, sc3d, 'utf8');
  return addedTotal;
}

// ==================== 5. MAIN 2D UPGRADE ENGINE ====================
const { formulas, manifest, scene3d } = loadAppState();

// 5a. Upgrade 3D scenes first
const added3dLabels = upgrade3DScenes(formulas, scene3d);
console.log(`Upgraded 3D scenes in js/core/scene-3d.js (+${added3dLabels} missing symbol labels across 3D solids).`);

// 5b. Write custom viscosity SVGs
for (const [id, customSvg] of Object.entries(CUSTOM_OVERRIDES)) {
  const rel = manifest[id];
  if (rel) {
    fs.writeFileSync(path.join(ROOT, rel), customSvg, 'utf8');
    console.log(`Replaced mismatched diagram with custom schematic: ${id}`);
  }
}

// 5c. Hash all current 2D SVGs to detect shared-template clusters
const hashGroups = new Map();
const rawById = new Map();
for (const f of formulas) {
  if (f.category !== '2d') continue;
  const rel = manifest[f.id];
  if (!rel) continue;
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  const raw = fs.readFileSync(full, 'utf8');
  rawById.set(f.id, { rel, full, raw });
  const norm = raw
    .replace(/aria-label="[^"]*"/gi, '')
    .replace(/\bid="[^"]*"/gi, '')
    .replace(/url\(#[^)]*\)/gi, 'url(#X)')
    .replace(/\s+/g, ' ').trim();
  const h = crypto.createHash('md5').update(norm).digest('hex');
  if (!hashGroups.has(h)) hashGroups.set(h, []);
  hashGroups.get(h).push(f.id);
}

const sharedIds = new Set();
for (const ids of hashGroups.values()) {
  if (ids.length > 1) ids.forEach(id => sharedIds.add(id));
}

// 5d. Fix any text-text overlaps + strip misleading generic bottom pills + add crisp formula-specific Symbol Key strips
let fixedOverlapCount = 0;
let upgraded2dCount = 0;
let strippedPillsCount = 0;

function stripGenericBottomPill(svg, vb) {
  const [vbX, vbY, vbW, vbH] = vb;
  let stripped = false;
  const out = svg.replace(
    /[ \t]*<rect\b([^>]*)\/>\r?\n[ \t]*<text\b([^>]*)>[\s\S]*?<\/text>\r?\n?/gi,
    (full, rAttrs, tAttrs) => {
      const rx = parseFloat((rAttrs.match(/\bx="([^"]+)"/i) || [])[1]);
      const ry = parseFloat((rAttrs.match(/\by="([^"]+)"/i) || [])[1]);
      const rw = parseFloat((rAttrs.match(/\bwidth="([^"]+)"/i) || [])[1]);
      const rh = parseFloat((rAttrs.match(/\bheight="([^"]+)"/i) || [])[1]);
      const rrx = parseFloat((rAttrs.match(/\brx="([^"]+)"/i) || [])[1] || '0');
      const tx = parseFloat((tAttrs.match(/\bx="([^"]+)"/i) || [])[1]);
      const ty = parseFloat((tAttrs.match(/\by="([^"]+)"/i) || [])[1]);
      const anc = ((tAttrs.match(/\btext-anchor="([^"]+)"/i) || [])[1] || '').toLowerCase();
      if (
        Number.isFinite(ry) && ry >= vbY + vbH - 96 &&
        rh >= 22 && rh <= 38 && rrx >= 4 && rrx <= 12 && rw >= 140 &&
        anc === 'middle' && Math.abs((rx + rw / 2) - tx) <= 10 &&
        ty >= ry && ty <= ry + rh + 4
      ) {
        stripped = true;
        return '';
      }
      return full;
    }
  );
  return { svg: out, stripped };
}

function resolveTextOverlaps(svg, vb) {
  const [vbX, vbY, vbW, vbH] = vb;
  const texts = getAllSvgTexts(svg);
  let out = svg;
  let changed = false;
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      if (!a.plain || !b.plain) continue;
      const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
      const oy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      const minArea = Math.min(Math.max(1, (a.right - a.left) * (a.bottom - a.top)), Math.max(1, (b.right - b.left) * (b.bottom - b.top)));
      if ((ox * oy) / minArea > 0.35) {
        const shift = Math.ceil(Math.max(a.size, b.size) * 1.15);
        const newBy = Math.min(vbY + vbH - 10, Math.max(vbY + b.size + 6, b.y >= a.y ? a.y + shift : a.y - shift));
        if (Math.abs(newBy - b.y) >= 1) {
          const updatedB = b.full.replace(/\by="[^"]+"/i, `y="${Math.round(newBy * 10) / 10}"`);
          out = out.replace(b.full, updatedB);
          b.y = newBy;
          b.top = newBy - b.size * 0.85;
          b.bottom = newBy + b.size * 0.25;
          b.full = updatedB;
          changed = true;
        }
      }
    }
  }
  return { svg: out, changed };
}

function buildSymbolKeyStrip(formula, missingEntries, vb, startY) {
  const [vbX, vbY, vbW] = vb;
  const padX = 14;
  const maxRowW = vbW - padX * 2;
  const chipH = 24;
  const gapX = 7;
  const gapY = 6;
  const fontSz = 11;

  // Build chip items: target title chip if shared & no missing syms, or missing symbol-meaning chips
  const rawChips = [];
  if (missingEntries.length > 0) {
    for (let i = 0; i < missingEntries.length; i++) {
      const ent = missingEntries[i];
      const shortD = shortenDesc(ent.desc, 18);
      const text = shortD ? `${ent.symDisplay} · ${shortD}` : ent.symDisplay;
      const tone = i === 0 ? 'accent' : (i % 3 === 1 ? 'sage' : i % 3 === 2 ? 'ochre' : 'stroke');
      rawChips.push({ text, tone });
    }
  } else {
    // Formula already labels all symbols on schematic, but shares geometry with sibling slides:
    // add a concise formula-specific badge so this slide is visually distinct & self-identifying
    const cleanTitle = String(formula.title || formula.id).slice(0, 44);
    rawChips.push({ text: cleanTitle, tone: 'accent' });
  }

  // Pack chips into balanced centered rows (strictly respecting maxRowW)
  const rows = [];
  let curRow = [];
  let curW = 0;

  for (const ch of rawChips) {
    let txt = ch.text;
    let estTextW = txt.length * fontSz * 0.56;
    if (estTextW + 20 > maxRowW) {
      const maxChars = Math.max(10, Math.floor((maxRowW - 20) / (fontSz * 0.56)));
      txt = txt.slice(0, maxChars - 1) + '…';
      estTextW = txt.length * fontSz * 0.56;
    }
    const w = Math.min(maxRowW, Math.ceil(estTextW + 18));
    if (curRow.length > 0 && curW + gapX + w > maxRowW) {
      rows.push({ chips: curRow, totalW: curW });
      curRow = [];
      curW = 0;
    }
    curRow.push({ text: txt, tone: ch.tone, w });
    curW += (curRow.length > 1 ? gapX : 0) + w;
  }
  if (curRow.length) rows.push({ chips: curRow, totalW: curW });

  const STROKE_PAL = { accent: '#D45432', sage: '#2B7A57', ochre: '#B87B14', stroke: '#D4CFC5' };
  const FILL_PAL   = { accent: 'rgba(212, 84, 50, 0.08)', sage: 'rgba(43, 122, 87, 0.08)', ochre: 'rgba(184, 123, 20, 0.09)', stroke: '#EDEAE2' };
  const TEXT_PAL   = { accent: '#D45432', sage: '#2B7A57', ochre: '#B87B14', stroke: '#181818' };

  const markup = [];
  const divY = Math.round(startY - 7);
  markup.push(`  <line x1="${vbX + 20}" y1="${divY}" x2="${vbX + vbW - 20}" y2="${divY}" stroke="#D4CFC5" stroke-width="1" stroke-dasharray="4 4"/>`);

  let y = startY;
  for (const row of rows) {
    let x = Math.round((vbX + (vbW - row.totalW) / 2) * 10) / 10;
    for (const c of row.chips) {
      const cx = Math.round((x + c.w / 2) * 10) / 10;
      const ty = Math.round((y + chipH * 0.67) * 10) / 10;
      markup.push(
        `  <rect x="${x}" y="${y}" width="${c.w}" height="${chipH}" rx="6" fill="${FILL_PAL[c.tone]}" stroke="${STROKE_PAL[c.tone]}" stroke-width="1.2"/>`,
        `  <text x="${cx}" y="${ty}" fill="${TEXT_PAL[c.tone]}" font-size="${fontSz}" text-anchor="middle" class="svg-label-upright">${formatTspan(c.text, fontSz)}</text>`
      );
      x = Math.round((x + c.w + gapX) * 10) / 10;
    }
    y += chipH + gapY;
  }

  return { markup: markup.join('\n'), bottomY: y - gapY + 12 };
}

for (const f of formulas) {
  if (f.category !== '2d') continue;
  const rec = rawById.get(f.id);
  if (!rec) continue;
  let svg = rec.raw;
  let dirty = false;
  let vb = parseViewBox(svg);

  // Step 1: Resolve any existing text-text overlaps (fixes Math's overlap!)
  const ov = resolveTextOverlaps(svg, vb);
  if (ov.changed) {
    svg = ov.svg;
    dirty = true;
    fixedOverlapCount++;
  }

  const isShared = sharedIds.has(f.id);
  const entries = extractLegendEntries(f.legend);

  // Step 2: If this slide is part of a shared template cluster, strip any generic/mismatched bottom pill first
  if (isShared) {
    const sp = stripGenericBottomPill(svg, vb);
    if (sp.stripped) {
      svg = sp.svg;
      strippedPillsCount++;
      dirty = true;
    }
  }

  // Step 3: Check which legend entries are missing from the current SVG diagram
  const plainTexts = getAllSvgTexts(svg).map(t => t.plain);
  const missingEntries = [];
  for (const ent of entries) {
    const missingInRow = ent.subSyms.filter(s => !textHasSymbol(plainTexts, s));
    if (missingInRow.length > 0) {
      missingEntries.push(ent);
    }
  }

  // Step 4: Add concise, formula-specific Symbol Key strip whenever symbols are missing OR slide was a shared duplicate
  if (missingEntries.length > 0 || isShared) {
    const maxY = getMaxVisualY(svg);
    const startY = Math.max(maxY + 16, 336);
    const { markup, bottomY } = buildSymbolKeyStrip(f, missingEntries, vb, startY);

    const newVbH = Math.max(vb[3], Math.ceil(bottomY - vb[1]));
    if (newVbH > vb[3]) {
      svg = svg.replace(/viewBox\s*=\s*"[^"]+"/i, `viewBox="${vb[0]} ${vb[1]} ${vb[2]} ${newVbH}"`);
      vb[3] = newVbH;
    }
    svg = svg.replace(/<\/svg>\s*$/i, `\n${markup}\n</svg>\n`);
    dirty = true;
    upgraded2dCount++;
  }

  if (dirty) {
    fs.writeFileSync(rec.full, svg, 'utf8');
  }
}

console.log(`2D UPGRADE COMPLETE: upgraded ${upgraded2dCount} SVGs · stripped ${strippedPillsCount} generic shared pills · fixed ${fixedOverlapCount} text overlap(s).`);