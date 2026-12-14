const fs = require('fs');
const vm = require('vm');
const path = require('path');
const crypto = require('crypto');

const ROOT = process.cwd();
const DO_FIX = process.argv.includes('--fix');

// ==================== 1. BOOT FULL FORMULA REGISTRY (EAGER + LAZY PACKS + OVERRIDES) ====================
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
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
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
      const lazy = sandbox.window.PackLoader.getAllScripts();
      queue.splice(i + 1, 0, ...lazy);
    }
  }
  sandbox.window.FormulaRegistry?.flushPacks?.();
  sandbox.window.FormulaEditor?.applySavedOverrides?.();

  return {
    subjects: sandbox.window.FormulaRegistry.getSubjects(),
    formulas: sandbox.window.FormulaRegistry.getFormulas(),
    manifest: (sandbox.window.DiagramManifest && sandbox.window.DiagramManifest.files) || {},
    scene3d: sandbox.window.Scene3D || null
  };
}

// ==================== 2. SYMBOL NORMALIZATION & PARSING ====================
const SUB_MAP = { '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₙ':'n','ᵢ':'i','ₒ':'o','ₓ':'x' };
const SUP_MAP = { '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','ⁿ':'n' };
const GREEK_ALIASES = {
  'θ':'theta', 'φ':'phi', 'ϕ':'phi', 'ψ':'psi', 'α':'alpha', 'β':'beta', 'γ':'gamma', 'δ':'delta',
  'Δ':'Delta', 'λ':'lambda', 'μ':'mu', 'ν':'nu', 'ω':'omega', 'Ω':'Omega', 'ρ':'rho', 'σ':'sigma',
  'Σ':'Sigma', 'τ':'tau', 'η':'eta', 'ε':'epsilon', 'ϵ':'epsilon', 'π':'pi', 'κ':'kappa'
};

function normSym(raw) {
  let s = String(raw || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/[₀₁₂₃₄₅₆₇₈₉ₙᵢₒₓ]/g, c => SUB_MAP[c] || c)
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]/g, c => SUP_MAP[c] || c)
    .replace(/[\u0300-\u036f]/g, '') // combining macrons/dots (R̄, Ṙ)
    .replace(/[_^{}\s'′’‘’°%()[\]]+/g, '')
    .replace(/[−–—]/g, '-');
  return s.trim();
}

function extractLegendSymbols(legend) {
  if (!Array.isArray(legend)) return [];
  const syms = [];
  const seen = new Set();
  for (const row of legend) {
    if (!Array.isArray(row) || !row[0]) continue;
    const rawLeft = String(row[0]).replace(/<[^>]+>/g, '');
    // Split multi-symbol cells like "a, b, c" or "D_o, D_i" or "P_1...P_5" or "F_1 - F_2"
    const parts = rawLeft.split(/\s*(?:,|\/|…|\.\.\.|−|-|\+|·|\bor\b)\s*/i);
    for (const p of parts) {
      const cleaned = p.replace(/\([^)]*\)/g, '').trim();
      const n = normSym(cleaned);
      if (!n || n.length > 10 || /^\d+(\.\d+)?$/.test(n)) continue;
      const key = n.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        syms.push({ raw: cleaned, norm: n });
      }
    }
  }
  return syms;
}

function extractSvgTextData(svg) {
  const vbM = svg.match(/viewBox\s*=\s*"([^"]+)"/i);
  let vb = [0, 0, 560, 420];
  if (vbM) {
    const p = vbM[1].trim().split(/[\s,]+/).map(Number);
    if (p.length === 4 && p.every(Number.isFinite)) vb = p;
  }

  const texts = [];
  const re = /<text\b([^>]*)>([\s\S]*?)<\/text>/gi;
  let m;
  while ((m = re.exec(svg)) !== null) {
    const attrs = m[1];
    const inner = m[2];
    const hasTspan = /<tspan\b/i.test(inner);
    const plain = inner
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ').trim();
    const xM = attrs.match(/\bx\s*=\s*"([^"]+)"/i);
    const yM = attrs.match(/\by\s*=\s*"([^"]+)"/i);
    const szM = attrs.match(/\bfont-size\s*=\s*"([^"]+)"/i);
    const ancM = attrs.match(/\btext-anchor\s*=\s*"([^"]+)"/i);
    const clsM = attrs.match(/\bclass\s*=\s*"([^"]+)"/i);
    const x = xM ? parseFloat(xM[1]) : 0;
    const y = yM ? parseFloat(yM[1]) : 0;
    const size = szM ? parseFloat(szM[1]) : 16;
    const anchor = ancM ? ancM[1].toLowerCase() : 'start';
    const isMono = /mono/i.test((clsM ? clsM[1] : '') + attrs);
    const estW = plain.length * size * (isMono ? 0.60 : 0.54);
    const left = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x;
    const right = left + estW;
    const top = y - size * 0.85;
    const bottom = y + size * 0.25;
    texts.push({ full: m[0], index: m.index, attrs, inner, plain, hasTspan, x, y, size, anchor, isMono, estW, left, right, top, bottom });
  }
  return { vb, texts };
}

function textHasSymbol(allPlainTexts, symObj) {
  const target = symObj.norm;
  const targetLower = target.toLowerCase();
  const greekName = GREEK_ALIASES[target] || GREEK_ALIASES[target[0]];

  for (const rawTxt of allPlainTexts) {
    // Normalize text while preserving token boundaries
    const normTxt = rawTxt
      .replace(/[₀₁₂₃₄₅₆₇₈₉ₙᵢₒₓ]/g, c => SUB_MAP[c] || c)
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]/g, c => SUP_MAP[c] || c)
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/_/g, '');

    // Tokenize identifiers/numbers/greek in diagram text
    const toks = normTxt.match(/[A-Za-zα-ωΑ-ΩΔστωθφψγλμνρδϵεηκπ][A-Za-z0-9α-ωΑ-Ω]*/g) || [];
    for (const tk of toks) {
      if (tk === target || tk.toLowerCase() === targetLower) return true;
      // Handle subscripted Greek like θp, θ1, σ1, ωc
      if (target.length >= 2 && tk.startsWith(target)) return true;
      // Handle compact products like "FL", "bh", "2πTN", "πdt" for single-letter symbols
      if (target.length === 1 && /^[A-Za-zα-ωΑ-Ω]$/.test(target)) {
        if (tk.length <= 5 && tk.includes(target)) return true;
      }
      if (greekName && tk.toLowerCase() === greekName.toLowerCase()) return true;
    }
    // Direct Greek char check (e.g. "2θ", "πd²/4")
    if (target.length === 1 && /[^\x00-\x7F]/.test(target) && normTxt.includes(target)) return true;
    // Exact normalized match for compound expressions like f(x), sin θ, dy/dx, ΣF, P1/P2
    const compactTxt = normTxt.replace(/[\s'′’‘°%()[\]\/·]+/g, '');
    if (target.length >= 2 && compactTxt.toLowerCase().includes(targetLower)) return true;
    // Multi-char symbol appearing as exact case-insensitive substring when >= 3 chars
    if (target.length >= 3 && normTxt.toLowerCase().includes(targetLower)) return true;
  }
  return false;
}

// ==================== 3. AUTO-FIX ENGINE (SUBSCRIPTS, SUPERSCRIPTS, CLIPPING, PILL WIDTHS) ====================
function hasRawMathMarkup(plain, hasTspan) {
  if (hasTspan) return false;
  if (/(?<![A-Za-z_])([A-Za-zα-ωΑ-ΩΔστωθφψγλμνρδϵεηκπ][\u0300-\u036f]?[A-Za-z]?)_([A-Za-z0-9]+(?:,[A-Za-z0-9]+)?)/.test(plain)) return true;
  if (/e\^\(([^)]+)\)/.test(plain)) return true;
  if (/([A-Za-z0-9α-ωΑ-Ω°)])\^([A-Za-z0-9+\-−]+)/.test(plain)) return true;
  return false;
}

function fixSvgMarkup(rawSvg) {
  let svg = rawSvg;
  let fixedSubSup = 0;
  let fixedClip = 0;
  let fixedPill = 0;

  const vbM = svg.match(/viewBox\s*=\s*"([^"]+)"/i);
  let [vbX, vbY, vbW, vbH] = [0, 0, 560, 420];
  if (vbM) {
    const p = vbM[1].trim().split(/[\s,]+/).map(Number);
    if (p.length === 4 && p.every(Number.isFinite)) [vbX, vbY, vbW, vbH] = p;
  }

  // Fix 1: Convert raw ASCII subscripts/superscripts inside <text> without existing <tspan> into crisp <tspan> elements
  svg = svg.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi, (full, attrs, inner) => {
    if (/<tspan\b/i.test(inner)) return full;
    const szM = attrs.match(/\bfont-size\s*=\s*"([^"]+)"/i);
    const parentSz = szM ? parseFloat(szM[1]) : 16;
    const scriptSz = Math.max(8, Math.round(parentSz * 0.70));

    let next = inner;
    // e^(...) first
    next = next.replace(/e\^\(([^)]+)\)/g, (_, exp) =>
      `e<tspan baseline-shift="super" font-size="${scriptSz}" class="svg-label-upright">${exp}</tspan>`
    );
    // x^2, T^n, 10^k
    next = next.replace(/([A-Za-z0-9α-ωΑ-Ω°)])\^([A-Za-z0-9+\-−]+)/g, (_, base, exp) =>
      `${base}<tspan baseline-shift="super" font-size="${scriptSz}" class="svg-label-upright">${exp}</tspan>`
    );
    // S_y, D_bc, P_max, δ_max, σ_1,2, t_rim (protect snake_case >= 3 letters before _)
    next = next.replace(/(?<![A-Za-z_])([A-Za-zα-ωΑ-ΩΔστωθφψγλμνρδϵεηκπ][\u0300-\u036f]?[A-Za-z]?)_([A-Za-z0-9]+(?:,[A-Za-z0-9]+)?)/g, (_, base, sub) =>
      `${base}<tspan baseline-shift="sub" font-size="${scriptSz}" class="svg-label-upright">${sub}</tspan>`
    );

    if (next !== inner) {
      fixedSubSup++;
      return `<text${attrs}>${next}</text>`;
    }
    return full;
  });

  // Fix 2: Auto-widen undersized pill <rect> + <text> pairs and keep them cleanly inside viewBox
  svg = svg.replace(
    /(<rect\b[^>]*\/>)([ \t]*\r?\n[ \t]*)(<text\b[^>]*>[\s\S]*?<\/text>)/gi,
    (full, rectTag, ws, textTag) => {
      const rxM = rectTag.match(/\bx="([^"]+)"/i);
      const ryM = rectTag.match(/\by="([^"]+)"/i);
      const rwM = rectTag.match(/\bwidth="([^"]+)"/i);
      const rhM = rectTag.match(/\bheight="([^"]+)"/i);
      const txM = textTag.match(/\bx="([^"]+)"/i);
      const tyM = textTag.match(/\by="([^"]+)"/i);
      const szM = textTag.match(/\bfont-size="([^"]+)"/i);
      if (!rxM || !ryM || !rwM || !rhM || !txM || !tyM) return full;

      const rx = parseFloat(rxM[1]), ry = parseFloat(ryM[1]), rw = parseFloat(rwM[1]), rh = parseFloat(rhM[1]);
      const tx = parseFloat(txM[1]), ty = parseFloat(tyM[1]);
      let sz = szM ? parseFloat(szM[1]) : 13;
      if (rh < 20 || rh > 44 || Math.abs((rx + rw / 2) - tx) > 8 || Math.abs((ry + rh / 2) - (ty - 5)) > 12) {
        return full;
      }

      const plain = textTag.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
      const isMono = /mono/i.test(textTag);
      const charW = isMono ? 0.61 : 0.55;
      let estW = plain.length * sz * charW;
      let newRect = rectTag;
      let newText = textTag;
      let changed = false;

      const maxPillW = vbW - 20;
      if (estW + 24 > maxPillW && plain.length > 0) {
        const nextSz = Math.max(10, Math.floor(((maxPillW - 24) / (plain.length * charW)) * 10) / 10);
        if (nextSz < sz) {
          sz = nextSz;
          estW = plain.length * sz * charW;
          newText = newText.replace(/\bfont-size="[^"]+"/i, `font-size="${sz}"`);
          changed = true;
        }
      }

      const needW = Math.min(maxPillW, Math.max(rw, Math.ceil(estW + 24)));
      let newRx = rx;
      let newRw = rw;
      if (needW > rw + 1 || rx < vbX + 8 || rx + rw > vbX + vbW - 8) {
        newRw = Math.min(maxPillW, needW);
        newRx = Math.max(vbX + 10, Math.min(vbX + vbW - 10 - newRw, tx - newRw / 2));
        const newTx = Math.round((newRx + newRw / 2) * 10) / 10;
        newRect = newRect
          .replace(/\bx="[^"]+"/i, `x="${Math.round(newRx * 10) / 10}"`)
          .replace(/\bwidth="[^"]+"/i, `width="${Math.round(newRw * 10) / 10}"`);
        newText = newText.replace(/\bx="[^"]+"/i, `x="${newTx}"`);
        changed = true;
      }

      if (changed) {
        fixedPill++;
        return `${newRect}${ws}${newText}`;
      }
      return full;
    }
  );

  // Fix 3: Clamp any remaining out-of-viewBox <text> cleanly inside [vbX + 8, vbX + vbW - 8]
  svg = svg.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi, (full, attrs, inner) => {
    const xM = attrs.match(/\bx="([^"]+)"/i);
    const szM = attrs.match(/\bfont-size="([^"]+)"/i);
    const ancM = attrs.match(/\btext-anchor="([^"]+)"/i);
    if (!xM) return full;

    const x = parseFloat(xM[1]);
    let sz = szM ? parseFloat(szM[1]) : 16;
    const anchor = ancM ? ancM[1].toLowerCase() : 'start';
    const isMono = /mono/i.test(attrs);
    const plain = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
    if (!plain) return full;

    const charW = isMono ? 0.60 : 0.54;
    let estW = plain.length * sz * charW;
    let left = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x;
    let right = left + estW;

    const minX = vbX + 8;
    const maxX = vbX + vbW - 8;
    if (left >= minX && right <= maxX) return full;

    let newAttrs = attrs;
    if (estW > maxX - minX) {
      sz = Math.max(9.5, Math.floor(((maxX - minX) / (plain.length * charW)) * 10) / 10);
      estW = plain.length * sz * charW;
      newAttrs = szM ? newAttrs.replace(/\bfont-size="[^"]+"/i, `font-size="${sz}"`) : `${newAttrs} font-size="${sz}"`;
    }

    let nx = x;
    if (anchor === 'start' && x + estW > maxX) nx = Math.max(minX, maxX - estW);
    else if (anchor === 'end' && x - estW < minX) nx = Math.min(maxX, minX + estW);
    else if (anchor === 'middle') {
      if (x - estW / 2 < minX) nx = minX + estW / 2;
      else if (x + estW / 2 > maxX) nx = maxX - estW / 2;
    }

    nx = Math.round(nx * 10) / 10;
    if (nx !== x || newAttrs !== attrs) {
      newAttrs = newAttrs.replace(/\bx="[^"]+"/i, `x="${nx}"`);
      fixedClip++;
      return `<text${newAttrs}>${inner}</text>`;
    }
    return full;
  });

  return { svg, fixedSubSup, fixedClip, fixedPill };
}

// ==================== 4. RUN 6-PASS AUDIT ACROSS ALL SUBJECTS & TOPICS ====================
const { subjects, formulas, manifest, scene3d } = loadAppState();
const topicLookup = new Map();
for (const sub of subjects) {
  for (const t of (sub.topics || [])) {
    topicLookup.set(t.id, { subjectId: sub.id, subjectName: sub.name, topicName: t.name, group: t.group || '' });
  }
}

let totalFixedFiles = 0, totalFixedSubSup = 0, totalFixedClip = 0, totalFixedPill = 0;

if (DO_FIX) {
  const seenFiles = new Set();
  for (const f of formulas) {
    if (f.category !== '2d') continue;
    const rel = manifest[f.id];
    if (!rel || seenFiles.has(rel)) continue;
    seenFiles.add(rel);
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) continue;
    const raw = fs.readFileSync(full, 'utf8');
    const res = fixSvgMarkup(raw);
    if (res.svg !== raw) {
      fs.writeFileSync(full, res.svg, 'utf8');
      totalFixedFiles++;
      totalFixedSubSup += res.fixedSubSup;
      totalFixedClip += res.fixedClip;
      totalFixedPill += res.fixedPill;
    }
  }
  console.log(`AUTO-FIX COMPLETE: updated ${totalFixedFiles} SVGs (${totalFixedSubSup} sub/superscripts formatted, ${totalFixedPill} pills resized, ${totalFixedClip} clipped labels clamped).`);
}

// Pass 1-6 Inspection
const results = [];
const visualHashMap = new Map(); // hash -> [formulaId]

for (const f of formulas) {
  const topicId = (f.topics && f.topics[0]) || 'uncategorized';
  const meta = topicLookup.get(topicId) || { subjectId: f.subject || 'unknown', subjectName: f.subject || 'Unknown', topicName: topicId };
  const legendSyms = extractLegendSymbols(f.legend);
  const issues = [];
  let matchedSyms = [];
  let missingSyms = [];
  let svgHash = null;

  if (f.category === '3d') {
    const sc = scene3d ? (scene3d.getOverride(f.id) || scene3d.getStarterScene(f.id)) : null;
    if (!sc || !Array.isArray(sc.objects) || sc.objects.length === 0) {
      issues.push('missing-3d-scene');
    } else {
      const labelTexts = sc.objects.filter(o => o.type === 'label').map(o => String(o.text || ''));
      for (const s of legendSyms) {
        if (textHasSymbol(labelTexts, s)) matchedSyms.push(s.raw);
        else missingSyms.push(s.raw);
      }
    }
  } else {
    const rel = manifest[f.id];
    const full = rel ? path.join(ROOT, rel) : null;
    if (!full || !fs.existsSync(full)) {
      issues.push('missing-svg');
    } else {
      const raw = fs.readFileSync(full, 'utf8');
      if (!raw.includes('<svg') || raw.includes('NaN') || raw.includes('undefined')) issues.push('invalid-svg');
      if (/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/.test(raw)) issues.push('unescaped-amp');

      // Normalize hash ignoring id/aria-label/pattern-id differences
      const normForHash = raw
        .replace(/aria-label="[^"]*"/gi, '')
        .replace(/\bid="[^"]*"/gi, '')
        .replace(/url\(#[^)]*\)/gi, 'url(#X)')
        .replace(/\s+/g, ' ').trim();
      svgHash = crypto.createHash('md5').update(normForHash).digest('hex');
      if (!visualHashMap.has(svgHash)) visualHashMap.set(svgHash, []);
      visualHashMap.get(svgHash).push(f.id);

      const { vb, texts } = extractSvgTextData(raw);
      const [vbX, vbY, vbW, vbH] = vb;
      const allPlain = texts.map(t => t.plain);

      // Pass 2: Raw math markup check
      const rawMathCount = texts.filter(t => hasRawMathMarkup(t.plain, t.hasTspan)).length;
      if (rawMathCount > 0) issues.push(`raw-math(${rawMathCount})`);

      // Pass 3: Legend symbol coverage check
      for (const s of legendSyms) {
        if (textHasSymbol(allPlain, s)) matchedSyms.push(s.raw);
        else missingSyms.push(s.raw);
      }

      // Pass 4: Clipping & text-text overlap check
      let clipped = 0;
      for (const t of texts) {
        if (!t.plain) continue;
        if (t.left < vbX + 2 || t.right > vbX + vbW - 2 || t.top < vbY + 1 || t.bottom > vbY + vbH + 2) {
          clipped++;
        }
      }
      if (clipped > 0) issues.push(`clipped-text(${clipped})`);

      let overlaps = 0;
      for (let i = 0; i < texts.length; i++) {
        for (let j = i + 1; j < texts.length; j++) {
          const a = texts[i], b = texts[j];
          if (!a.plain || !b.plain) continue;
          const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
          const oy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
          const inter = ox * oy;
          const minArea = Math.min(Math.max(1, (a.right - a.left) * (a.bottom - a.top)), Math.max(1, (b.right - b.left) * (b.bottom - b.top)));
          if (inter / minArea > 0.38) overlaps++;
        }
      }
      if (overlaps > 0) issues.push(`text-overlap(${overlaps})`);
    }
  }

  const totalSyms = legendSyms.length;
  const cov = totalSyms === 0 ? 100 : Math.round((matchedSyms.length / totalSyms) * 100);
  const tier = issues.some(i => i.startsWith('missing-') || i.startsWith('invalid-') || i.startsWith('unescaped'))
    ? 'DEFECT'
    : cov >= 75 ? 'PASS' : cov >= 40 ? 'PARTIAL' : 'LOW';

  results.push({
    id: f.id,
    title: f.title,
    category: f.category,
    subjectId: meta.subjectId,
    subjectName: meta.subjectName,
    topicId,
    topicName: meta.topicName,
    totalSyms,
    matchedCount: matchedSyms.length,
    missingSyms,
    cov,
    tier,
    issues,
    svgHash
  });
}

// Pass 5: Tag identical SVG template collisions
let duplicateClusterCount = 0;
let duplicateFormulaCount = 0;
for (const [h, ids] of visualHashMap.entries()) {
  if (ids.length > 1) {
    duplicateClusterCount++;
    duplicateFormulaCount += ids.length;
    for (const id of ids) {
      const r = results.find(x => x.id === id);
      if (r) r.duplicatePeers = ids.length;
    }
  }
}

// ==================== 5. PRINT SUMMARY & WRITE DETAILED MARKDOWN REPORT ====================
const bySubject = new Map();
const byTopic = new Map();

for (const r of results) {
  if (!bySubject.has(r.subjectId)) {
    bySubject.set(r.subjectId, { name: r.subjectName, total: 0, pass: 0, partial: 0, low: 0, defect: 0, clip: 0, overlap: 0, rawMath: 0, dup: 0, sumCov: 0 });
  }
  const s = bySubject.get(r.subjectId);
  s.total++; s.sumCov += r.cov;
  if (r.tier === 'PASS') s.pass++; else if (r.tier === 'PARTIAL') s.partial++; else if (r.tier === 'LOW') s.low++; else s.defect++;
  if (r.issues.some(i => i.startsWith('clipped'))) s.clip++;
  if (r.issues.some(i => i.startsWith('text-overlap'))) s.overlap++;
  if (r.issues.some(i => i.startsWith('raw-math'))) s.rawMath++;
  if (r.duplicatePeers > 1) s.dup++;

  const tk = `${r.subjectId}::${r.topicId}`;
  if (!byTopic.has(tk)) {
    byTopic.set(tk, { subject: r.subjectName, topicId: r.topicId, topicName: r.topicName, total: 0, pass: 0, partial: 0, low: 0, clip: 0, overlap: 0, dup: 0, sumCov: 0 });
  }
  const t = byTopic.get(tk);
  t.total++; t.sumCov += r.cov;
  if (r.tier === 'PASS') t.pass++; else if (r.tier === 'PARTIAL') t.partial++; else if (r.tier === 'LOW') t.low++;
  if (r.issues.some(i => i.startsWith('clipped'))) t.clip++;
  if (r.issues.some(i => i.startsWith('text-overlap'))) t.overlap++;
  if (r.duplicatePeers > 1) t.dup++;
}

console.log('\n==================== MULTI-PASS DIAGRAM AUDIT SUMMARY ====================');
console.log('Subject             | Total | AvgSym% | PASS | PARTIAL | LOW  | Clip | Overlap | RawMath | SharedSVG');
console.log('--------------------+-------+---------+------+---------+------+------+---------+---------+----------');
for (const s of bySubject.values()) {
  const avg = Math.round(s.sumCov / Math.max(1, s.total));
  console.log(
    `${s.name.padEnd(19)} | ${String(s.total).padStart(5)} | ${String(avg + '%').padStart(7)} | ${String(s.pass).padStart(4)} | ${String(s.partial).padStart(7)} | ${String(s.low).padStart(4)} | ${String(s.clip).padStart(4)} | ${String(s.overlap).padStart(7)} | ${String(s.rawMath).padStart(7)} | ${String(s.dup).padStart(9)}`
  );
}

const worstTopics = [...byTopic.values()].sort((a, b) => (a.sumCov / a.total) - (b.sumCov / b.total));
console.log('\n--- LOWEST SYMBOL-COVERAGE TOPICS (TOP 20 TO UPGRADE NEXT) ---');
for (const t of worstTopics.slice(0, 20)) {
  const avg = Math.round(t.sumCov / Math.max(1, t.total));
  console.log(`  [${t.subject}] ${t.topicName} (${t.topicId}): ${avg}% avg sym · ${t.low} LOW · ${t.partial} PARTIAL · ${t.dup} shared · ${t.clip} clip · ${t.overlap} overlap (${t.total} slides)`);
}

// Write detailed report
const lines = [
  '# Diagram Multi-Pass Audit Report',
  '',
  `- **Total Formulas Audited:** ${results.length}`,
  `- **Duplicate / Shared SVG Clusters:** ${duplicateClusterCount} clusters (${duplicateFormulaCount} formulas)`,
  '',
  '## By Subject',
  '| Subject | Total | Avg Symbol Coverage | Pass (>=75%) | Partial (40-74%) | Low (<40%) | Clipped | Overlap | Raw Math | Shared SVG |',
  '| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |'
];
for (const s of bySubject.values()) {
  const avg = Math.round(s.sumCov / Math.max(1, s.total));
  lines.push(`| ${s.name} | ${s.total} | ${avg}% | ${s.pass} | ${s.partial} | ${s.low} | ${s.clip} | ${s.overlap} | ${s.rawMath} | ${s.dup} |`);
}

lines.push('', '## By Topic (Sorted by Lowest Symbol Coverage)',
  '| Subject | Topic | Slides | Avg Sym% | Low (<40%) | Partial | Shared SVG | Clip | Overlap |',
  '| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |');
for (const t of worstTopics) {
  const avg = Math.round(t.sumCov / Math.max(1, t.total));
  lines.push(`| ${t.subject} | ${t.topicName} (\`${t.topicId}\`) | ${t.total} | ${avg}% | ${t.low} | ${t.partial} | ${t.dup} | ${t.clip} | ${t.overlap} |`);
}

const flagged = results.filter(r => r.tier === 'LOW' || r.tier === 'DEFECT' || r.issues.length > 0);
lines.push('', `## Flagged Formulas Requiring Visual/Symbol Upgrades (${flagged.length})`,
  '| Subject | Topic | Formula ID | Sym% | Missing Symbols | Issues |',
  '| :--- | :--- | :--- | :---: | :--- | :--- |');
for (const r of flagged.sort((a, b) => a.cov - b.cov)) {
  const miss = r.missingSyms.slice(0, 8).join(', ') + (r.missingSyms.length > 8 ? '…' : '');
  const iss = [...r.issues, r.duplicatePeers > 1 ? `shared(${r.duplicatePeers})` : ''].filter(Boolean).join(', ');
  lines.push(`| ${r.subjectName} | ${r.topicName} | \`${r.id}\` | ${r.cov}% | ${miss || '—'} | ${iss || '—'} |`);
}

fs.writeFileSync(path.join(ROOT, 'scripts/diagram-audit-report.md'), lines.join('\n') + '\n', 'utf8');
console.log(`\nDetailed report written to scripts/diagram-audit-report.md (${flagged.length} flagged slides).`);