// Links the symbols of a formula to the parts of its diagram.
// Diagram parts carry data-v="key key2" (written by scripts/spotlight/tag.py); keys look like  a  v_o  ΔT_1  FS  v'_2
window.Spotlight = (() => {
  const SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '−', 'ₐ': 'a', 'ₑ': 'e', 'ₕ': 'h', 'ᵢ': 'i', 'ⱼ': 'j', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₒ': 'o', 'ₚ': 'p', 'ᵣ': 'r', 'ₛ': 's', 'ₜ': 't', 'ᵤ': 'u', 'ᵥ': 'v', 'ₓ': 'x', 'ᵧ': 'y' };
  const SUPS = { 'ᵏ': 'k', 'ⁿ': 'n', 'ᵘ': 'u', 'ᵀ': 'T', 'ᶜ': 'c', 'ˣ': 'x', 'ᵐ': 'm' };
  const SAME = { 'ϕ': 'φ', 'ϵ': 'ε', 'ϑ': 'θ', 'ϱ': 'ρ', 'ς': 'σ', '∆': 'Δ', 'µ': 'μ', 'Ω': 'Ω', 'ℓ': 'l', 'ı': 'i', 'ȷ': 'j', '-': '−', '’': "'", '′': "'" };
  const ACC = { '˙': '\u0307', '¨': '\u0308', 'ˉ': '\u0304', '¯': '\u0304', '^': '\u0302', 'ˆ': '\u0302' };
  const FN = new Set('sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh ln log lim exp det max min and or for if not of to in at on is by as no per the adj tr Re Im rad deg'.split(' '));
  const LET = /^[A-Za-z\u0391-\u03A9\u03B1-\u03C9ḟ]$/u;
  const isLetter = (c) => LET.test(c.normalize('NFD')[0]) && c !== 'π';

  // ---------- reading: every source becomes a list of { ch, l: 'b' | 'sub' | 'sup' | 'gap', ref, w } ----------
  function fromText(str, l = 'b', ref = null) {
    const out = [];
    for (const c0 of String(str).normalize('NFC')) {
      if (c0 === '\u200b') continue;
      if (/[\u0300-\u036f]/.test(c0)) { if (out.length) out[out.length - 1].ch += c0; continue; }
      if (SUBS[c0]) out.push({ ch: SUBS[c0], l: 'sub', ref });
      else if (SUPS[c0]) out.push({ ch: SUPS[c0], l: 'sup', ref });
      else out.push({ ch: SAME[c0] || c0, l, ref });
    }
    return out;
  }
  const ent = (s) => {
    if (!/&/.test(s) || typeof document === 'undefined') return s;
    const t = document.createElement('textarea'); t.innerHTML = s; return t.value;
  };
  function fromLegend(html) {
    let s = ent(String(html)).replace(/<sup>.*?<\/sup>/g, '').replace(/<span[^>]*overline[^>]*>(.)<\/span>/g, '$1\u0304');
    s = s.replace(/<sub>(.*?)<\/sub>/g, '\u0001$1\u0002').replace(/_\{([^}]*)\}|_\(([^)]*)\)|_([A-Za-z0-9⊥Α-ω]+)/g, (m, a, b, c) => `\u0001${a || b || c}\u0002`).replace(/<[^>]+>/g, '');
    const out = [];
    s.split('\u0001').forEach((part, i) => {
      if (!i) { out.push(...fromText(part)); return; }
      const [sub, rest] = part.split('\u0002');
      out.push(...fromText(sub, 'sub'), ...fromText(rest || ''));
    });
    return out;
  }
  function fromKatex(root) {
    const out = [];
    const gap = () => out.push({ ch: ' ', l: 'gap' });
    const lvl = (now, next) => (now === 'sub' ? 'sub' : next);
    const cells = (vt) => [...(vt.querySelector(':scope > .vlist-r > .vlist')?.children || [])];
    function walk(n, l, w) {
      if (n.nodeType === 3) { fromText(n.data, l, n.parentElement).forEach((u) => out.push(Object.assign(u, { w }))); return; }
      if (n.nodeType !== 1) return;
      const c = n.classList;
      if (c.contains('strut') || c.contains('pstrut') || c.contains('vlist-s') || c.contains('frac-line') || c.contains('overline-line') || n.tagName === 'svg') return;
      if (c.contains('mspace')) { gap(); return; }
      if (c.contains('msupsub')) {
        const vt = n.querySelector('.vlist-t'); const cs = cells(vt);
        if (cs.length > 1) { walk(cs[0], 'sub', w); cs.slice(1).forEach((x) => walk(x, lvl(l, 'sup'), w)); }
        else cs.forEach((x) => walk(x, vt.classList.contains('vlist-t2') ? 'sub' : lvl(l, 'sup'), w));
        return;
      }
      if (c.contains('accent') || c.contains('overline')) {
        const from = out.length; const cs = cells(n.querySelector('.vlist-t'));
        const mark = c.contains('overline') ? '\u0304' : ACC[(n.querySelector('.accent-body')?.textContent || '').trim()] || '';
        cs.filter((x) => !x.querySelector(':scope > .accent-body, :scope > .overline-line')).forEach((x) => walk(x, l, w));
        const own = out.slice(from).filter((u) => u.l === l);
        if (mark && own.length === 1) own[0].ch = (own[0].ch + mark).normalize('NFC');
        return;
      }
      if (c.contains('vlist-t')) { cells(n).forEach((x) => { if (l !== 'sub') gap(); walk(x, l, w); }); if (l !== 'sub') gap(); return; }
      if (c.contains('text') || c.contains('mathrm') || c.contains('mop')) w = true;
      n.childNodes.forEach((x) => walk(x, l, w));
    }
    root.querySelectorAll('.katex-html').forEach((h) => walk(h, 'b', false));
    return out;
  }
  function fromSvgText(el) {
    const out = [];
    let pos = 0;
    (function walk(n, l) {
      if (n.nodeType === 3) {
        for (const c of n.data) {
          const u = fromText(c, l, el);
          if (!u.length && out.length && /[\u0300-\u036f]/.test(c)) { const p = out[out.length - 1]; p.ch = (p.ch + c).normalize('NFC'); p.to = pos + c.length; }
          u.forEach((x) => out.push(Object.assign(x, { at: pos, to: pos + c.length, node: n })));
          pos += c.length;
        }
        return;
      }
      if (n.nodeType !== 1) return;
      const b = n.getAttribute('baseline-shift') || '';
      const dy = parseFloat(n.getAttribute('dy') || '0');
      const k = b === 'sub' ? 'sub' : b === 'super' ? 'sup' : n.tagName === 'tspan' && n.getAttribute('font-size') && dy ? (dy > 0 ? 'sub' : 'sup') : l;
      n.childNodes.forEach((x) => walk(x, l === 'sub' ? 'sub' : k));
    })(el, 'b');
    return out;
  }

  // ---------- symbols ----------
  const key = (b, p, s) => b.normalize('NFC') + (p ? "'" : '') + (s ? `_${s}` : '');
  function atoms(units) {
    const out = [];
    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      if (u.l === 'gap' || u.ch === ' ' || u.ch === '\u00a0') { out.push({ t: 'gap', u: [u] }); continue; }
      const letter = isLetter(u.ch) || u.ch === 'Σ';
      const a = { t: letter ? 'sym' : /\d/.test(u.ch) ? 'num' : 'op', b: u.ch, s: '', p: false, u: [u], l: u.l, w: u.w };
      if (letter || /[)\]|]/.test(u.ch)) {
        const grab = () => { while (units[i + 1] && units[i + 1].l === 'sub') { a.u.push(units[++i]); const c = units[i].ch; if (c === "'") a.p = true; else if (!/[\s,{}()]/.test(c)) a.s += c; } };
        const prime = () => { while (units[i + 1] && units[i + 1].ch === "'" && units[i + 1].l !== 'sub') { a.u.push(units[++i]); a.p = true; } };
        prime(); if (u.l !== 'sub') grab(); prime();
      }
      a.k = key(a.b, a.p, a.s);
      out.push(a);
    }
    return out;
  }
  const plain = (k) => k.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  const base = (k) => k.replace(/_.*$/, '').replace(/'/g, '');

  // vocab: multi-letter names from the legend (FS, COP, P(E)); singles: letters that are symbols here
  function symbols(units, vocab, singles, mode) {
    const A = atoms(units); const out = [];
    const same = (seq, i) => seq.every((k, j) => A[i + j] && (A[i + j].k === k || (j === seq.length - 1 && !k.includes('_') && A[i + j].k && A[i + j].k.replace(/_.*/, '') === k && A[i + j].s)));
    const merge = (n, i) => { const g = A.slice(i, i + n); return { k: g.map((a) => a.k || '').join(''), u: g.flatMap((a) => a.u), t: 'sym', l: g[0].l }; };
    const words = mode === 'katex' ? 0 : A.map((a) => (a.t === 'sym' ? a.b : a.t === 'gap' ? ' ' : '.')).join('').split(/[ .]+/).filter((x) => x.length > 2 && !FN.has(x) && ![...x].every((c) => singles.has(c))).length;
    for (let i = 0; i < A.length;) {
      if (A[i].t === 'gap') { i++; continue; }
      let n = 1; while (A[i].t === 'sym' && A[i + n] && A[i + n].t === 'sym' && A[i + n].l === A[i].l && !A[i + n - 1].s && !!A[i + n].w === !!A[i].w) n++;
      const atStart = !(i > 0 && A[i - 1].t === 'sym' && !A[i - 1].s) || mode !== 'label';
      const v = atStart && vocab.find((seq) => same(seq, i) && (mode !== 'label' || seq.length >= n || !/^[A-Za-z]+$/.test(A[i + seq.length - 1].b) || !A[i + seq.length] || A[i + seq.length].t !== 'sym'));
      if (v) { out.push(merge(v.length, i)); i += v.length; continue; }
      if (A[i].t !== 'sym') { i++; continue; }
      if (A[i].k === 'Δ' && A[i + 1] && A[i + 1].t === 'sym') { out.push(merge(2, i)); i += 2; continue; }
      if (A[i].k === 'd' && !singles.has('d') && A[i + 1] && A[i + 1].t === 'sym' && !A[i].w && (mode === 'katex' || A[i + 2] === undefined || A[i + 2].t !== 'sym')) { out.push(Object.assign(merge(2, i), { d: 1 })); i += 2; continue; }
      const run = A.slice(i, i + n).map((a) => a.b).join('');
      const last = A[i + n - 1];
      if (mode === 'katex') {
        if (A[i].w && n > 1) { out.push({ k: run + (last.s ? `_${last.s}` : ''), u: A.slice(i, i + n).flatMap((a) => a.u), t: FN.has(run) ? 'fn' : 'word', l: A[i].l }); i += n; continue; }
      } else if (n > 1) {
        const letters = [...run].every((c) => singles.has(c));
        const isWord = FN.has(run) || !letters || (words > 1 && n > 2 && run === run.toLowerCase());
        if (isWord && !(mode === 'chip' && !FN.has(run) && n < 6 && !/^[a-z]{4,}$/i.test(run))) { out.push({ k: run + (last.s ? `_${last.s}` : ''), u: A.slice(i, i + n).flatMap((a) => a.u), t: 'word', l: A[i].l }); i += n; continue; }
        if (isWord && mode === 'label') { i += n; continue; }
      } else if (words > 0 && /^[aAI]$/.test(run) && !last.s && mode === 'label' && words > 1) { i++; continue; }
      out.push({ k: A[i].k, u: A[i].u, t: 'sym', l: A[i].l }); i++;
    }
    return out;
  }

  function legendInfo(legend) {
    const rows = []; const vocab = []; const singles = new Set();
    (legend || []).forEach(([sym, desc], n) => {
      const parts = String(sym).split(/,\s*(?![^<(]*(?:<\/sub>|\)))|\s+\/\s+|\s*(?:…|\.\.\.)\s*/);
      const keys = [];
      parts.forEach((p) => {
        const A = atoms(fromLegend(p)).filter((a) => a.t !== 'gap');
        if (!A.length) return;
        const str = A.map((a) => a.k).join('');
        const syms = A.filter((a) => a.t === 'sym');
        const run = A.length > 1 && A.every((a) => a.t === 'sym') && !A.slice(0, -1).some((a) => a.s);
        const call = A.length > 3 && A.length < 12 && A[0].t === 'sym' && A[1].b === '(' && A[A.length - 1].b === ')' && !A.some((a) => /[+−=,]/.test(a.b));
        const bars = A.length === 3 && A[0].b === '|' && A[2].b === '|';
        if (/\s\S+\s/.test(p) && !call) return;
        if (A.length === 1 && A[0].t === 'sym') { keys.push(A[0].k); singles.add(A[0].b); }
        else if (run || call || bars) { keys.push(str); vocab.push(A.map((a) => a.k)); }
        else if (syms.length === 1) { keys.push(syms[0].k); singles.add(syms[0].b); }
      });
      rows.push({ sym, desc, keys, n });
    });
    vocab.sort((a, b) => b.length - a.length);
    return { rows, vocab, singles };
  }
  // Legend of the formula plus the symbols it left out (js/formulas/symbol-notes.js)
  const rowsOf = (slide) => {
    const own = (slide.legend || []).concat((window.SYMBOL_NOTES || {})[slide.id] || []);
    return window.FormulaDetails ? window.FormulaDetails.legendRows(own) : own;
  };
  function info(slide, host) {
    const L = legendInfo(rowsOf(slide));
    let el = host;
    if (!el) { el = document.createElement('div'); try { window.katex.render(slide.latex, el, { throwOnError: false }); } catch (e) { return L; } }
    L.tokens = symbols(fromKatex(el), L.vocab, L.singles, 'katex').filter((t) => t.t !== 'fn');
    if (!L.singles.has('d')) L.tokens = L.tokens.filter((t) => t.k !== 'd');
    L.tokens.forEach((t) => { if (t.t === 'sym') { const b = base(t.k); if ([...b].length === 1) L.singles.add(b); } });
    return L;
  }
  // What a computed value is made from:  X = ...  gives the symbols after the equals sign
  function madeFrom(host, L, k) {
    const U = fromKatex(host).filter((u) => u.l !== 'gap' && u.ch.trim());
    const at = new Map(); U.forEach((u, i) => { if (u.ref) at.set(u.ref, [Math.min(i, (at.get(u.ref) || [i])[0]), i]); });
    const T = L.tokens.filter((t) => t.t !== 'fn').map((t) => { const r = t.u.map((u) => at.get(u.ref)).filter(Boolean); return { k: t.k, a: Math.min(...r.map((x) => x[0])), b: Math.max(...r.map((x) => x[1])) }; });
    const isEq = (i) => U[i] && /[=≈]/.test(U[i].ch);
    const me = T.find((t) => t.k === k && isEq(t.b + 1)); if (!me) return [];
    const next = T.find((t) => t.a > me.b + 1 && isEq(t.b + 1) && t.b - t.a < 6 && !isEq(t.a - 1) && U.slice(me.b + 2, t.a).length);
    return [...new Set(T.filter((t) => t.a > me.b && (!next || t.a < next.a) && t.k !== k).map((t) => t.k))];
  }
  // The legend row that explains a symbol
  function rowFor(L, k) {
    const all = L.rows; const has = (f) => all.find((r) => r.keys.some(f));
    const b = base(k);
    return has((x) => x === k) || has((x) => plain(x) === plain(k)) || has((x) => /_(i|n|k|j)$/.test(x) && base(x) === b) || has((x) => x === b) || has((x) => plain(x) === plain(b))
      || (k[0] === 'Δ' ? rowFor(L, k.slice(1)) : null) || (k.includes('(') ? has((x) => x === k.split('(')[0]) : null) || (/^d./.test(k) && k.length === 2 ? has((x) => x === k.slice(1)) : null) || null;
  }

  // ---------- on screen ----------
  let ctx = null; // { slide, L, formula, diagram }
  let pinned = null; let shown = null; let note = null;
  const hits = (el, set) => (el.getAttribute('data-v') || '').split(' ').some((k) => set.has(k));
  const inBody = (el) => !el.closest('[data-chip-text]');

  // KaTeX prints neighbours such as bh as one piece; give every letter its own
  function splitLetters(root) {
    root.querySelectorAll('.katex-html .mord').forEach((m) => {
      if (m.childNodes.length !== 1 || m.firstChild.nodeType !== 3 || m.closest('.text') || !m.classList.contains('mathnormal')) return;
      const chars = [...m.textContent]; if (chars.length < 2) return;
      m.textContent = '';
      chars.forEach((c) => { const x = document.createElement('span'); x.textContent = c; m.append(x); });
    });
  }
  function bind(slide, formula, diagram) {
    splitLetters(formula);
    ctx = { slide, formula, diagram, L: info(slide, formula) };
    pinned = null; shown = null;
    formula.querySelectorAll('[data-sp]').forEach((e) => { delete e.dataset.sp; });
    ctx.L.tokens.forEach((t) => {
      if (t.t === 'word' && !rowFor(ctx.L, t.k)) return;
      t.u.forEach((u) => { if (u.ref) u.ref.dataset.sp = t.k; });
    });
    paint(null);
  }
  // Symbols that one row of the Variables list stands for
  function keysOfSym(sym) {
    const own = legendInfo([[sym, '']]).rows[0].keys; const ks = new Set(own);
    ctx.L.tokens.forEach((t) => { const r = rowFor(ctx.L, t.k); if (r && !r.keys.includes(t.k) && r.keys.some((k) => own.includes(k))) ks.add(t.k); });
    return [...ks];
  }
  function parts(set) {
    const svg = ctx && ctx.diagram && ctx.diagram.querySelector('svg');
    return svg ? [...svg.querySelectorAll('[data-v]')].filter((e) => hits(e, set)) : [];
  }
  const tone = (c) => (/sage/.test(c) ? 'sage' : /ochre/.test(c) ? 'ochre' : /accent/.test(c) ? 'accent' : '');

  function paint(keys) {
    if (!ctx) return;
    const { formula, diagram, L } = ctx;
    const on = !!(keys && keys.length); const set = new Set(keys || []);
    shown = on ? keys : null;
    const svg = ctx.slide.category === '2d' && diagram ? diagram.querySelector('svg.diagram-svg') : null;
    let color = ''; let from = []; let drawn = false;
    if (svg) {
      svg.querySelectorAll('.sp-lit, .sp-has').forEach((e) => { e.classList.remove('sp-lit', 'sp-has'); e.style.strokeWidth = ''; });
      let lit = on ? parts(set) : [];
      drawn = lit.some(inBody);
      if (on && !drawn) { // not a part of the drawing: show what it is worked out from
        from = madeFrom(formula, L, keys[0]).filter((k) => parts(new Set([k])).some(inBody));
        if (from.length) lit = lit.concat(parts(new Set(from)).filter(inBody));
      }
      const main = lit.filter((e) => inBody(e) && (drawn || !from.length));
      const col = (e) => tone(`${(e.closest('text') || e).getAttribute('fill')} ${e.getAttribute('stroke')}`);
      const lead = main.find((e) => e.closest('text') && col(e)) || main.find(col);
      if (lead) color = col(lead);
      svg.classList.toggle('sp-on', on);
      svg.classList.toggle('sp-body', lit.some(inBody));
      lit.forEach((e) => {
        e.classList.add('sp-lit');
        if (e.tagName === 'tspan') { e.closest('text').classList.add('sp-has'); return; }
        const w = parseFloat(e.getAttribute('stroke-width') || '0');
        if (w && e.tagName !== 'text' && (e.getAttribute('stroke') || 'none') !== 'none' && !e.getAttribute('marker-end') && !e.getAttribute('marker-start')) e.style.strokeWidth = `${(w * 1.3).toFixed(2)}px`;
      });
    }
    formula.classList.toggle('sp-on', on);
    formula.dataset.tone = color || 'accent';
    const also = new Set(from);
    formula.querySelectorAll('[data-sp]').forEach((e) => { e.classList.toggle('sp-hit', set.has(e.dataset.sp)); e.classList.toggle('sp-also', also.has(e.dataset.sp)); });
    if (note) {
      const row = on ? L.rows.find((r) => r.keys.some((k) => set.has(k))) || rowFor(L, keys[0]) : null;
      note.classList.toggle('is-on', on);
      if (on) {
        note.dataset.tone = color || 'accent';
        const extra = !svg || drawn ? '' : from.length ? `from ${from.map(label).join(', ')}` : 'not a part of the drawing';
        note.innerHTML = `<b class="dt-sym">${label(keys[0])}</b><span>${row ? row.desc : ''}${extra ? `${row ? ' · ' : ''}<i>${extra}</i>` : ''}</span>`;
      }
    }
    if (typeof api.onChange === 'function') api.onChange(shown);
  }
  const label = (k) => k.replace(/</g, '&lt;').replace(/_([^,\s()]+)/g, '<sub>$1</sub>');

  function pick(keys) {
    const same = pinned && keys && pinned.join() === keys.join();
    pinned = same || !keys || !keys.length ? null : keys;
    paint(pinned);
  }
  const preview = (keys) => paint(keys && keys.length ? keys : pinned);

  // Thin lines are hard to hit: look a few pixels around the pointer
  function keysNear(x, y) {
    for (const r of [0, 2, 4, 6, 8, 10]) for (const [a, b] of r ? [[r, 0], [-r, 0], [0, r], [0, -r]] : [[0, 0]]) {
      const k = keysAt(document.elementFromPoint(x + a, y + b)); if (k) return k;
    }
    return null;
  }
  // What a click or hover on an element means
  function keysAt(target) {
    if (!ctx || !target || !target.closest) return null;
    const f = target.closest('[data-sp]');
    if (f && ctx.formula.contains(f)) return [f.dataset.sp];
    const known = (k) => ctx.L.tokens.some((t) => t.k === k) || !!rowFor(ctx.L, k);
    for (let d = target.closest('[data-v]'); d && ctx.diagram.contains(d); d = d.parentElement && d.parentElement.closest('[data-v]')) {
      const ks = d.getAttribute('data-v').split(' ').filter(known);
      if (ks.length) { const inF = ks.filter((k) => ctx.L.tokens.some((t) => t.k === k)); return [(inF[0] || ks[0])]; }
    }
    return null;
  }

  const api = {
    bind, rowsOf, pick, preview, keysAt, keysNear, keysOfSym, repaint: () => paint(shown), clear: () => { pinned = null; paint(null); },
    shown: () => shown, pinned: () => pinned, setNote: (el) => { note = el; }, onChange: null,
    _: { info, madeFrom, rowFor, symbols, fromSvgText, fromKatex, fromLegend, atoms, plain, base, FN }
  };
  return api;
})();
