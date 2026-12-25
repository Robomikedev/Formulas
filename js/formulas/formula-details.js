// Details window: aligned variables, guide sections and worked examples with editable numbers.
// The data (js/subjects/details-*.js) is written by scripts/details/pack.py from each formula's own LaTeX.
window.FormulaDetails = (() => {
  const DATA = {};
  const add = (set) => { Object.assign(DATA, set); };
  const get = (id) => DATA[id] || null;

  // ---------- numbers ----------
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function parts(x) {
    if (!Number.isFinite(x)) return null;
    if (x === 0) return ['0'];
    const a = Math.abs(x);
    let k = Math.floor(Math.log10(a) + 1e-9);
    if (a >= 1e6 || a < 1e-3) {
      let m = (x / 10 ** k).toFixed(3).replace(/\.?0+$/, '');
      if (Math.abs(Number(m)) === 10) { m = m.replace('10', '1'); k++; }
      return [m, k];
    }
    const s = x.toFixed(Math.max(0, 3 - k));
    return [s.includes('.') ? s.replace(/\.?0+$/, '') : s];
  }
  function tex(x) {
    const p = parts(x);
    if (!p) return '\\text{undefined}';
    if (p.length === 1) {
      const [w, d] = p[0].split('.');
      return (w.replace('-', '').length > 4 ? w.replace(/\B(?=(\d{3})+$)/g, '{,}') : w) + (d ? `.${d}` : '');
    }
    return `${p[0] === '1' ? '' : `${p[0]}\\times`}10^{${p[1]}}`;
  }
  function text(x) {
    const p = parts(x);
    if (!p) return '—';
    if (p.length === 2) return `${p[0] === '1' ? '' : `${p[0]} × `}10${String(p[1]).replace(/./g, (c) => SUP[c])}`.replace(/^-/, '−');
    const [w, d] = p[0].split('.');
    return ((w.replace('-', '').length > 4 ? Number(w).toLocaleString('en-US') : w) + (d ? `.${d}` : '')).replace('-', '−');
  }
  const unitTex = (u) => (!u ? '' : u === 'deg' ? '^\\circ' : u === '%' ? '\\%' : `\\,\\text{${u}}`);
  const unitText = (u) => (!u ? '' : u === 'deg' ? '°' : u === '%' ? '%' : ` ${u}`);

  // money goes in front of the number: ₱14,000
  const withUnitTex = (x, u) => (u && u[0] === '₱' ? `\\text{₱}${tex(x).replace(/^(\d)(\d{3})(?=\.|$)/, '$1{,}$2')}${u.length > 1 ? `\\,\\text{${u.slice(1).replace('/', 'per ')}}` : ''}` : tex(x) + unitTex(u));
  const withUnit = (x, u) => (u && u[0] === '₱' && parts(x) ? `₱${text(x).replace(/^(\d)(\d{3})(?=\.|$)/, '$1,$2')}${u.slice(1)}` : text(x) + unitText(u));

  // ---------- small expression reader: + - * / ^, functions, [symbol] ----------
  const FN = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp,
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
    cot: (x) => 1 / Math.tan(x), sec: (x) => 1 / Math.cos(x), csc: (x) => 1 / Math.sin(x)
  };
  function evaluate(src, V) {
    const T = src.match(/\[[^\]]*\]|\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+|[a-z]+|[-+*/^()]/g) || [];
    let i = 0;
    const sum = () => { let a = mul(); while (T[i] === '+' || T[i] === '-') { const o = T[i++], b = mul(); a = o === '+' ? a + b : a - b; } return a; };
    const mul = () => { let a = un(); while (T[i] === '*' || T[i] === '/') { const o = T[i++], b = un(); a = o === '*' ? a * b : a / b; } return a; };
    const un = () => { if (T[i] === '-') { i++; return -un(); } return pow(); };
    const pow = () => { const a = atom(); if (T[i] === '^') { i++; return a ** un(); } return a; };
    const atom = () => {
      const t = T[i++];
      if (t === '(') { const v = sum(); i++; return v; }
      if (t[0] === '[') return V[t.slice(1, -1)];
      if (FN[t]) { i++; const v = sum(); i++; return FN[t](v); }
      return Number(t);
    };
    return sum();
  }

  // ---------- worked example ----------
  // values: the numbers in the Given table (in the units shown there)
  function solve(d, values) {
    const shown = {}, units = {}, steps = [], results = [];
    d.g.forEach(([, k, , u]) => { shown[k] = values[k]; units[k] = u; });
    for (const c of d.c) {
      const V = {};
      Object.keys(c.f).forEach((k) => { V[k] = shown[k] * c.f[k]; });
      const y = evaluate(c.e, V);
      const put = (k) => (units[k] === 'deg' ? `${tex(shown[k])}^\\circ` : tex(c.s || units[k] === '%' ? V[k] : shown[k]));
      const sub = c.t.replace(/(.?)\x01([^\x02]*)\x02/g, (_, before, k) => {
        const v = put(k);
        return before + (v[0] === '-' && before && !'([{'.includes(before) ? `(${v})` : v);
      });
      if (c.p) steps.push(c.p);
      steps.push(`${c.n} = ${sub} ${c.o.map(([u, f]) => `= ${withUnitTex(y / f, u)}`).join(' ')}`);
      const [u, f] = c.o[c.o.length - 1];
      shown[c.x] = y / f; units[c.x] = u;
      results.push({ sym: c.h, desc: c.d, text: withUnit(y / f, u), ok: Number.isFinite(y) });
    }
    return { steps, results };
  }

  const esc = (s) => String(s).replace(/&(?!\w+;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // plain "F_x" / "x^2" text -> html
  const nice = (s) => esc(s).replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>').replace(/(\S)=(?=\S)/g, '$1 = ');

  // · ² ³ ⁴ do not work inside \\text{}: move them out
  const RAISE = { '²': 2, '³': 3, '⁴': 4, '⁻': '-' };
  const clean = (src) => src.replace(/\\text\{([^{}]*)\}/g, (m, t) => (/[·²³⁴⁻µ]/.test(t)
    ? `\\text{${t.replace(/·/g, '}\\!\\cdot\\!\\text{').replace(/⁻?[²³⁴]/g, (c) => `}^{${[...c].map((x) => RAISE[x]).join('')}}\\text{`).replace(/µ/g, '}\\mu\\text{')}}` : m)).replace(/\\text\{\}/g, '');

  function math(el, src, display = true) {
    src = clean(src);
    if (window.katex && typeof window.katex.render === 'function') {
      try { window.katex.render(src, el, { displayMode: display, throwOnError: false, strict: false }); return; } catch (e) {}
    }
    el.textContent = src;
  }
  function stepsHtml(n) {
    return Array.from({ length: n }, (_, i) => `<div data-ex-box class="ex-step"><span class="ex-step-no">${i + 1}</span><div class="ex-step-math" data-ex-math="${i}"></div></div>`).join('');
  }
  function drawSteps(host, steps) {
    host.innerHTML = stepsHtml(steps.length);
    host.querySelectorAll('[data-ex-math]').forEach((el, i) => math(el, steps[i]));
    fit(host);
  }
  function fit(root) {
    if (!root) return;
    requestAnimationFrame(() => root.querySelectorAll('[data-ex-box]').forEach((box) => {
      const el = box.querySelector('[data-ex-math]');
      const k = el && el.querySelector('.katex');
      if (!k || !el.clientWidth) return;
      k.style.fontSize = '';
      const w = el.scrollWidth, base = parseFloat(getComputedStyle(k).fontSize);
      if (w > el.clientWidth + 1) k.style.fontSize = `${Math.max(10, (base * el.clientWidth) / w * 0.97).toFixed(1)}px`;
    }));
  }
  // "(x1, y1)" is typed as two numbers, so each keeps only its own half: drop the bracket left alone
  const bare = (s) => (/\(/.test(s) !== /\)/.test(s) ? s.replace(/[()]/g, '') : s);
  const label = (t, extra = '') => `<div class="dt-label"><span>${t}</span>${extra}</div>`;

  const show = (v) => (Math.abs(v) >= 1e4 && Math.abs(v) < 1e12 ? v.toLocaleString('en-US') : String(v));
  function hasExample(id) { const d = get(id); return !!(d && (d.h || d.c)); }

  function renderExample(host, slide) {
    const d = get(slide.id);
    if (!d || !(d.h || d.c)) return false;
    if (d.h) {
      const [given, steps, answer] = d.h;
      host.innerHTML = `${label('Given')}<p class="ex-given-text">${nice(given)}</p>${label('Solution')}<div class="ex-steps"></div>
        <div class="ex-answer"><span class="ex-answer-label">Answer</span><span class="ex-answer-value">${esc(answer)}</span></div>`;
      drawSteps(host.querySelector('.ex-steps'), steps);
      return true;
    }
    const start = Object.fromEntries(d.g.map(([, k, v]) => [k, v]));
    const values = { ...start };
    host.innerHTML = `${label('Given', '<button type="button" class="ex-reset" hidden>Reset</button>')}
      <div class="ex-given">${d.g.map(([sym, k, v, u, desc], i) => `
        <label class="ex-row" for="exIn${i}"><span class="dt-sym">${bare(sym)}</span>
          <span class="ex-field">${u === '₱' ? '<span class="ex-unit">₱</span>' : ''}<input id="exIn${i}" data-k="${esc(k)}" type="text" inputmode="decimal" autocomplete="off" value="${show(v)}" />${u && u !== '₱' ? `<span class="ex-unit">${unitText(u).trim()}</span>` : ''}</span>
          <span class="dt-desc">${desc}</span></label>`).join('')}</div>
      ${label('Solution')}<div class="ex-steps"></div><div class="ex-answers"></div>
      <p class="ex-tip">Change any number to try your own problem.</p>`;
    const steps = host.querySelector('.ex-steps'), answers = host.querySelector('.ex-answers'), reset = host.querySelector('.ex-reset');
    const update = () => {
      const r = solve(d, values);
      drawSteps(steps, r.steps);
      answers.innerHTML = r.results.map((x) => `<div class="ex-answer${x.ok ? '' : ' is-bad'}"><span class="ex-answer-label dt-sym">${x.sym}</span><span class="ex-answer-value">${x.ok ? x.text : 'no real answer for these numbers'}</span>${x.desc ? `<span class="dt-desc">${x.desc}</span>` : ''}</div>`).join('');
      reset.hidden = d.g.every(([, k, v]) => values[k] === v);
    };
    host.querySelectorAll('input').forEach((el) => {
      el.addEventListener('input', () => {
        const v = Number(el.value.replace(/[,\s]/g, '').replace('−', '-'));
        const ok = el.value.trim() !== '' && Number.isFinite(v);
        el.classList.toggle('is-bad', !ok);
        if (ok) { values[el.dataset.k] = v; update(); }
      });
      el.addEventListener('focus', () => el.select());
      ['keydown', 'keyup'].forEach((t) => el.addEventListener(t, (ev) => ev.stopPropagation()));
    });
    reset.addEventListener('click', () => {
      Object.assign(values, start);
      host.querySelectorAll('input').forEach((el) => { el.value = show(start[el.dataset.k]); el.classList.remove('is-bad'); });
      update();
    });
    update();
    return true;
  }

  // One row per variable when a shared row pairs up: "R, i, n" = "deposit amount, periodic rate, and number of deposits"
  function legendRows(legend) {
    return legend.flatMap(([sym, desc, ...rest]) => {
      let text = String(desc);
      if (/^(9\.81?|32\.\d+) /.test(text)) text = `Gravity, ${text}`;
      if (/^5\.67/.test(text)) text = `Stefan–Boltzmann constant, ${text}`;
      const S = String(sym).split(/,\s*(?![^<]*<\/sub>)/).map((x) => x.trim());
      if (S.length > 1 && !/[(;]/.test(text)) {
        const D = text.split(/,\s*and\s+|,\s*|\s+and\s+/).map((x) => x.trim());
        if (D.length === S.length && D.every((x) => x.includes(' '))) return S.map((x, i) => [x, D[i], ...rest]);
      }
      return [[sym, text, ...rest]];
    });
  }

  // ---------- guide extras ----------
  const POW = { 1: '2×', 2: '4×', 3: '8×', 4: '16×', 5: '32×', '-1': '½', '-2': '¼', '-3': '⅛', '-4': '1/16', '-5': '1/32' };
  function renderGuideExtras(host, slide) {
    const d = get(slide.id) || {};
    const out = [];
    if (d.d) out.push(`<section class="dt-sec">${label('In the diagram')}<p>${esc(d.d)}</p></section>`);
    if (d.k) {
      const [x, list] = d.k;
      out.push(`<section class="dt-sec">${label('If one value doubles')}<div class="dt-chips">${list.map(([s, p]) => {
        const f = POW[p] || `${text(2 ** p)}×`;
        return `<span class="dt-chip"><span class="dt-sym">${s}</span> × 2 <span class="dt-arrow">→</span> <span class="dt-sym">${x}</span> <b>× ${f.replace('×', '')}</b></span>`;
      }).join('')}</div></section>`);
    }
    if (d.q) out.push(`<section class="dt-sec">${label('Solve for another variable')}<div class="dt-solve">${d.q.map((_, i) => `<div data-ex-box class="dt-solve-row"><div class="ex-step-math" data-ex-math="${i}"></div></div>`).join('')}</div></section>`);
    host.innerHTML = out.join('');
    if (d.q) host.querySelectorAll('[data-ex-math]').forEach((el, i) => math(el, d.q[i][1]));
    fit(host);
    return out.length > 0;
  }
  const extraTrap = (id) => (get(id) || {}).w || '';

  return { add, get, legendRows, evaluate, solve, hasExample, renderExample, renderGuideExtras, extraTrap, fit, text, tex, clean };
})();
