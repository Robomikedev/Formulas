// Calculator techniques (Canon F-789SGA): a button on the diagram card swaps the drawing for the keys to press.
// Data: js/formulas/calc-tech.js, made by scripts/calc/build.py
window.CalcView = (() => {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Where each second function sits on the keypad: label printed above -> face of the key
  const SHIFT = { 'd/dx': '∫', Solve: 'CALC', ',': ')', 'x!': 'x⁻¹', 'x³': 'x²', nPr: '×', nCr: '÷', 'Pol(': '+', 'Rec(': '−', 'π': 'EXP', 'e^': 'ln', '10^': 'log', 'ⁿ√': 'x⁺', STO: 'RCL', 'SET-UP': 'MODE', 'sin⁻¹': 'sin', 'cos⁻¹': 'cos', 'tan⁻¹': 'tan', 'DRG▶': 'Ans' };
  const ALPHA = { X: ')', Y: 'F↔D', A: '(−)', B: '° ′ ″', C: 'hyp', '=': 'CALC', 'log▯': 'log' };
  // Boxes to fill in, drawn as on the keys: ⁺ raised, ₊ lowered, ▯ on the line
  const NICE = { 'e^': 'e⁺', 'log▯': 'log₊▯', '10^': '10⁺', 'ⁿ√': '⁺√▯' };
  const face = (t) => esc(t).replace(/⁺/g, '<u class="bx up"></u>').replace(/₊/g, '<u class="bx dn"></u>').replace(/▯/g, '<u class="bx"></u>');
  const cap = (key, label = '', cls = '') => `<span class="ck ${cls}"><i>${face(label)}</i><b><span>${face(key)}</span></b></span>`;
  function keys(str) {
    const K = str.split(' ').filter(Boolean); let store = false;
    return K.map((k) => {
      if (store) { store = false; return cap(ALPHA[k] || k, k, 'is-alpha'); }
      if (k.startsWith('S:')) { const f = k.slice(2); store = f === 'STO'; return `<span class="ck-pair">${cap('Shift', '', 'is-dark is-shift')}${cap(SHIFT[f] || f, NICE[f] || f, 'is-shift')}</span>`; }
      if (k.startsWith('A:')) { const f = k.slice(2); return `<span class="ck-pair">${cap('Alpha', '', 'is-dark is-alpha')}${cap(ALPHA[f] || f, NICE[f] || f, 'is-alpha')}</span>`; }
      if (k === 'Apps') return cap('Apps', '', 'is-apps');
      if (k === 'i') return cap('ENG', 'i', 'is-white');
      if (k === '∠') return cap('∫', '∠', 'is-white');
      if (/^[▲▼▶◀]$/.test(k)) return cap(k, '', 'is-round');
      if (k === '^') return cap('x⁺');
      if (k === 'F') return `<span class="ck"><i></i><b><span class="fx"><u class="bx full"></u><u class="bx"></u></span></b></span>`;
      if (k === '√') return cap('√▯');
      if (k === 'MODE') return cap(k, '', 'is-dark');
      return cap(k, '', /^[\d.]+$/.test(k) || k === '=' ? 'is-num' : '');
    }).join('');
  }
  // [1 2; 3 4] is drawn as a matrix
  // and {a|b} as a fraction
  const pretty = (s) => esc(s).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>').replace(/\[([^\]]+)\]/g, (_, body) => {
    const rows = body.split(';').map((r) => r.trim().split(/\s+/));
    return `<span class="cmx" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows.flat().map((x) => `<span>${x}</span>`).join('')}</span>`;
  });

  let btn; let panel; let id = null; let open = false;
  const get = (i) => { const D = window.CALC_TECH; return D && D.i[i] !== undefined ? D.t[D.i[i]] : null; };
  function html([title, ex, steps, ans, tip]) {
    let n = 0;
    return `<div class="cv-head"><h3>${esc(title)}</h3></div>
      <p class="cv-ex"><span>Example</span><b>${pretty(ex)}</b></p>
      <ol class="cv-steps">${steps.map(([what, k, scr]) => `<li class="${k ? '' : 'is-note'}"><span class="cv-n">${++n}</span><div class="cv-main"><span class="cv-what">${pretty(what)}</span>${k ? `<div class="cv-keys${/S:|A:|∠|(^| )i( |$)/.test(k) ? '' : ' no-top'}">${keys(k)}</div>` : ''}</div>${scr ? `<span class="cv-lcd">${pretty(scr)}</span>` : ''}</li>`).join('')}</ol>
      <p class="cv-ans"><span>Answer</span><b>${pretty(ans)}</b></p>
      ${tip ? `<p class="cv-tip">${pretty(tip)}</p>` : ''}`;
  }
  function set(on) {
    open = !!(on && id);
    if (open) { panel.innerHTML = html(get(id)); panel.scrollTop = 0; }
    panel.classList.toggle('hidden', !open);
    panel.parentElement.classList.toggle('is-calc', open);
    btn.classList.toggle('is-active', open);
    btn.setAttribute('aria-pressed', String(open));
    btn.querySelector('span').textContent = open ? 'Diagram' : 'Calculator';
  }
  function sync(slideId, hidden) {
    if (!btn) return;
    id = !hidden && get(slideId) ? slideId : null;
    btn.classList.toggle('hidden', !id);
    set(false);
  }
  function init() {
    btn = document.getElementById('calcBtn'); panel = document.getElementById('calcPanel');
    if (!btn || !panel) return;
    btn.addEventListener('click', (e) => { e.stopPropagation(); set(!open); });
    panel.addEventListener('click', (e) => e.stopPropagation());
    panel.addEventListener('pointerover', (e) => e.stopPropagation());
  }
  return { init, sync, toggle: () => { if (id) set(!open); return !!id; }, get, html, isOpen: () => open };
})();
