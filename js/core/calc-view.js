// Calculator techniques (Canon F-789SGA II): a button on the diagram card swaps the drawing for the calculator screens to match.
// Data: js/formulas/calc-tech.js, made by scripts/calc/build.py
window.CalcView = (() => {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Where each second function sits on the keypad: label printed above -> face of the key
  const SHIFT = { 'd/dx': '∫', Solve: 'Calc', ',': ')', 'x!': 'x⁻¹', 'x³': 'x²', nPr: '×', nCr: '÷', 'Pol(': '+', 'Rec(': '−', 'π': 'EXP', 'e^': 'ln', '10^': 'log', 'ⁿ√': 'x⁺', STO: 'RCL', 'SET-UP': 'Mode', 'sin⁻¹': 'sin', 'cos⁻¹': 'cos', 'tan⁻¹': 'tan', 'DRG▶': 'Ans' };
  const ALPHA = { X: ')', Y: 'F↔D', A: '(−)', B: '° ′ ″', C: 'hyp', '=': 'Calc', 'log▯': 'log' };
  // Boxes to fill in, drawn as on the keys: ⁺ raised, ₊ lowered, ▯ on the line
  const NICE = { 'e^': 'e⁺', 'log▯': 'log₊▯', '10^': '10⁺', 'ⁿ√': '⁺√▯' };
  const DARK = /^(×|÷|\+|−|EXP|Ans)$/; // black keys
  const face = (t) => esc(t).replace(/⁺/g, '<u class="bx up"></u>').replace(/₊/g, '<u class="bx dn"></u>').replace(/▯/g, '<u class="bx"></u>');
  const cap = (key, label = '', cls = '') => `<span class="ck ${cls}"><i>${face(label)}</i><b><span>${face(key)}</span></b></span>`;
  function keys(str) {
    const K = str.split(' ').filter(Boolean); let store = false;
    return K.map((k) => {
      if (store) { store = false; return cap(ALPHA[k] || k, k, 'is-alpha'); }
      if (k.startsWith('S:')) { const f = k.slice(2); store = f === 'STO'; return `<span class="ck-pair">${cap('Shift', '', 'is-dark is-round is-shift')}${cap(SHIFT[f] || f, NICE[f] || f, `is-shift${DARK.test(SHIFT[f] || f) ? ' is-num' : ''}${SHIFT[f] === 'Mode' ? ' is-dark is-round' : ''}`)}</span>`; }
      if (k.startsWith('A:')) { const f = k.slice(2); return `<span class="ck-pair">${cap('Alpha', '', 'is-dark is-round is-alpha')}${cap(ALPHA[f] || f, NICE[f] || f, 'is-alpha')}</span>`; }
      if (k === 'Apps') return cap('Apps', '', 'is-apps');
      if (k === 'i') return cap('Eng', 'i', 'is-white');
      if (k === '∠') return cap('∫', '∠', 'is-white');
      if (/^[▲▼▶◀]$/.test(k)) return cap(k, '', 'is-round');
      if (k === '^') return cap('x⁺');
      if (k === 'F') return `<span class="ck"><i></i><b><span class="fx"><u class="bx full"></u><u class="bx"></u></span></b></span>`;
      if (k === '√') return cap('√▯');
      if (k === 'MODE') return cap('Mode', '', 'is-dark is-round');
      if (k === 'CALC') return cap('Calc');
      return cap(k, '', /^[\d.]+$/.test(k) || /^(=|\+|−|×|÷|EXP|Ans)$/.test(k) ? 'is-num' : '');
    }).join('');
  }
  // 'Shift, Mode, 4' -> three small keys in a row. Each key keeps the name printed on it
  const chips = (list) => `<span class="kc">${list.split(/, |[ ]/).filter(Boolean).map((k) => `<kbd>${esc(k)}</kbd>`).join('')}</span>`;
  // Key steps inside a sentence: Apps 8 4   Mode 5 ▼ 3   Shift, Setup, ▼, 4, 2
  const inKeys = (h) => h.replace(/(?:(?:Shift|Alpha),? )?(?:Apps|Mode|Setup)(?:,? (?:▼|\d)(?!\d))+/g, (m) => chips(m.replace('Setup', 'Mode').replace(/,/g, '')));
  // [1 2; 3 4] is drawn as a matrix
  // and {a|b} as a fraction
  const pretty = (s) => inKeys(esc(s)).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>').replace(/\[([^\]]+)\]/g, (_, body) => {
    const rows = body.split(';').map((r) => r.trim().split(/\s+/));
    return `<span class="cmx" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows.flat().map((x) => `<span>${x}</span>`).join('')}</span>`;
  });

  // ---------- screens: the same keys, drawn as what the display shows ----------
  const X_HAT = '\ue001'; const X_BAR = '\ue002';
  const FN = { 'S:sin⁻¹': 'sin<sup>-1</sup>(', 'S:cos⁻¹': 'cos<sup>-1</sup>(', 'S:tan⁻¹': 'tan<sup>-1</sup>(', sin: 'sin(', cos: 'cos(', tan: 'tan(', log: 'log(', ln: 'ln(', 'S:Pol(': 'Pol(', 'S:Rec(': 'Rec(' };
  const APPS = {
    COMP: { 6: 'Mod(', 7: 'LCM(', 8: 'GCD(' }, CPLX: { 1: '▶r∠θ', 2: '▶a+bi', 3: 'Arg(', 4: 'Conjg(', 5: 'Real(', 6: 'Imag(' },
    MATX: { 3: 'MatA', 4: 'MatB', 5: 'MatC', 6: 'MatD', 7: 'MatAns', '▼1': 'Det(', '▼2': 'Trn(', '▼3': 'Ide(', '▼4': 'Adj(', '▼5': 'Inv(' },
    VCTR: { 3: 'VctA', 4: 'VctB', 5: 'VctC', 6: 'VctD', 7: 'VctAns', 8: '•' }
  };
  const STAT = { 41: 'Σx<sup>2</sup>', 42: 'Σx', 51: 'n', 52: X_BAR, 53: 'xσn', 54: 'xσn-1', 61: 'minX', 62: 'maxX', 71: 'P(', 74: '▶t' };
  const REG = { 2: { 1: 'A', 2: 'B', 3: 'r', 4: X_HAT, 5: 'ŷ' }, 3: { 1: 'A', 2: 'B', 3: 'C', 4: `${X_HAT}1`, 5: `${X_HAT}2`, 6: 'ŷ' } };
  const MODES = { 1: 'COMP', 2: 'CPLX', 3: 'STAT', 5: 'EQN', 7: 'MATX', 8: 'VCTR' };
  const KIND = { 1: 'SD', 2: 'Lin', 3: 'Quad', 5: 'e EXP', 6: 'ab EXP', 7: 'Pwr' };
  const SLOTS = { frac: 2, sup: 1, sqrt: 1, root: 2, logb: 2, abs: 1, sum: 3, int: 3, ddx: 2 };
  // The root and integral signs stretch with what is next to them
  const ROOT = '<svg class="lrs" viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12H2.5L5 19L9.6 .6" vector-effect="non-scaling-stroke"/></svg>';
  const INT = '<svg class="lis" viewBox="0 0 10 26" aria-hidden="true"><path d="M9 4V2.5L8 1.5H6.5L5.5 2.5V23.5L4.5 24.5H3L2 23.5V22"/></svg>';
  const DRAW = {
    frac: ([a, b]) => `<span class="lf"><span>${a}</span><span>${b}</span></span>`,
    sup: ([a]) => `<sup>${a}</sup>`,
    sqrt: ([a]) => `<span class="lr">${ROOT}<span>${a}</span></span>`,
    root: ([n, a]) => `<sup class="ln">${n}</sup><span class="lr">${ROOT}<span>${a}</span></span>`,
    logb: ([b, a]) => `log<sub>${b}</sub>(${a})`,
    abs: ([a]) => `<span class="la">${a}</span>`,
    sum: ([f, a, b]) => `<span class="ls"><small>${b}</small><b>Σ</b><small>X=${a}</small></span>(${f})`,
    int: ([f, a, b]) => `<span class="li"><small>${b}</small>${INT}<small>${a}</small></span>(${f})dX`,
    ddx: ([f, a]) => `<span class="lf"><span>d</span><span>dX</span></span>(${f})<span class="lat">X=${a}</span>`
  };
  const EMPTY = '<u class="lb"></u>';
  const num = (s) => esc(s).replace(/−/g, '-');
  // One line of input. Works like the display: ▶ moves to the next box, then out of it
  function line(mode, kind) {
    let row = []; let stack = [];
    const put = (h, v = true) => row.push({ h, v });
    const text = (r) => r.map((x) => x.h).join('');
    const open = (t, first) => { stack.push({ t, back: row, done: first !== undefined ? [first] : [] }); row = []; };
    const next = () => {
      const T = stack[stack.length - 1]; if (!T) return;
      T.done.push(text(row) || EMPTY); row = [];
      if (T.done.length === SLOTS[T.t]) { stack.pop(); row = T.back; put(DRAW[T.t](T.done)); }
    };
    return {
      put,
      press(K) {
        for (let i = 0; i < K.length; i++) {
          const k = K[i];
          if (k === '▶') next();
          else if (k === 'F') { const a = row[row.length - 1]; if (a && a.v) { row.pop(); open('frac', a.h); } else open('frac'); }
          else if (k === '^') open('sup');
          else if (k === 'S:e^') { put('<em>e</em>'); open('sup'); } else if (k === 'S:10^') { put('10'); open('sup'); }
          else if (k === '√') { if (mode === 'STAT') put('√(', false); else open('sqrt'); }
          else if (k === 'S:ⁿ√') open('root');
          else if (k === 'A:log▯') open('logb');
          else if (k === 'Abs') { if (mode === 'COMP' || mode === 'CPLX') open('abs'); else put('Abs(', false); }
          else if (k === '∫') open('int');
          else if (k === 'S:d/dx') open('ddx');
          else if (k === 'Apps') {
            let n = K[++i]; if (n === '▼') n += K[++i];
            if (mode === 'COMP' && n === '2') open('sum');
            else if (mode === 'STAT') { const m = K[++i]; put(n === '8' ? (REG[kind === '3' ? 3 : 2][m]) : STAT[n + m]); }
            else put(APPS[mode][n], !/\($/.test(APPS[mode][n]));
          } else if (k === 'S:DRG▶') { i++; put('°'); }
          else if (k === 'hyp') put({ 1: 'sinh(', 2: 'cosh(', 3: 'tanh(' }[K[++i]], false);
          else if (FN[k]) put(FN[k], false);
          else if (k === 'x²') put('<sup>2</sup>'); else if (k === 'S:x³') put('<sup>3</sup>'); else if (k === 'x⁻¹') put('<sup>-1</sup>');
          else if (k === 'S:x!') put('!'); else if (k === 'S:nCr') put('<b class="lc">C</b>', false); else if (k === 'S:nPr') put('<b class="lc">P</b>', false);
          else if (k === '(−)' || k === '−') put('-', false);
          else if (/^[+×÷∠(]$/.test(k)) put(esc(k), false);
          else if (k === 'S:,') put(',', false); else if (k === 'A:=') put('=', false);
          else if (k === 'i') put('<em>i</em>');
          else put(esc(k.replace(/^[SA]:/, '')));
        }
      },
      html() { while (stack.length) next(); return text(row); },
      get open() { return row.length > 0 || stack.length > 0; }
    };
  }
  const cells = (rows) => `<span class="lm" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows.flat().map((x) => `<span>${num(x)}</span>`).join('')}</span>`;
  const result = (s) => {
    if (/\di$|^i$| i$/.test(s)) s = s.replace(/ ([+−]) /, '$1');
    const m = /^\[(.+)\]$/.exec(s);
    if (m) return cells(m[1].split(';').map((r) => r.trim().split(/\s+/)));
    return s.split(/, /).map((p) => { const q = /^([A-Zrθ][₁₂₃₄]?) = (.+)$/.exec(p); return q ? `<span class="lv"><span>${q[1].replace(/[₁₂₃₄]/, (d) => `<sub>${'₁₂₃₄'.indexOf(d) + 1}</sub>`)}=</span><span>${num(q[2]).replace(/i$/, '<em>i</em>')}</span></span>` : num(p).replace(/i$/, '<em>i</em>'); }).join('');
  };
  // Only menu items are explained (Apps ...). Readers already know how to type X, =, π and the like
  function find(K, mode, kind) {
    const out = new Map();
    for (let i = 0; i < K.length; i++) {
      if (K[i] !== 'Apps') continue;
      let n = K[i + 1]; const via = ['Apps'];
      if (n === '▼') { via.push('▼', K[i + 2]); n += K[i + 2]; } else via.push(n);
      let name = (mode === 'COMP' && n === '2') || mode === 'STAT' ? null : (APPS[mode] || {})[n];
      if (mode === 'STAT') { via.push(K[i + 2]); name = n === '8' ? REG[kind === '3' ? 3 : 2][K[i + 2]] : STAT[n + K[i + 2]]; }
      if (name) out.set(name.replace(/<[^>]+>/g, (t) => (/2|sup/.test(t) ? '' : t)).replace('Σx2', 'Σx²').replace(/\($/, ''), via.join(' '));
    }
    return [...out];
  }
  // Turns the key steps into cards: { what, how, screens, then, find, keys }
  function cards(steps) {
    const out = []; let mode = 'COMP'; let kind = ''; let rad = false; let L = null; let card = null; let expr = ''; let fill = null; let meta = ''; let freq = false;
    const tags = () => `${mode === 'COMP' ? '' : mode}|${rad ? 'R' : 'D'}|${/MATX|VCTR|STAT/.test(mode) ? 'LINE' : ''}`;
    const start = (what) => { card = { what: [what], how: '', screens: [], then: '', find: [], keys: [] }; out.push(card); return card; };
    const vals = (K) => { const v = []; let s = ''; K.forEach((k) => { if (k === '=') { v.push(s); s = ''; } else s += k === '(−)' ? '−' : k; }); return v; };
    const said = new Set(); const note = (c, t) => { if (!c.what.some((w) => / \/\/ /.test(w))) c.what[c.what.length - 1] += ` // ${t}`; };
    const once = (id, c, t) => { if (!said.has(id)) { said.add(id); note(c, t); } };
    steps.forEach(([what, k, scr], si) => {
      if (!k) { out.push({ note: what, scr }); card = null; return; }
      let K = k.split(' ');
      if (K[0] === 'MODE') {
        mode = MODES[K[1]]; L = null; expr = ''; fill = null;
        if (mode === 'COMP' || mode === 'CPLX') { meta = `Press ${chips(`Mode ${K[1]}`)} ${mode === 'COMP' ? 'for normal mode' : 'for complex numbers'}`; out.meta = (out.meta ? `${out.meta}, then ` : '') + meta; card = null; return; }
      }
      if (K[0] === 'S:SET-UP' && K[1] === '▼') { freq = K[3] === '1'; out.meta = `Press ${chips('Shift Mode ▼ 4 1')} to turn on the FREQ column`; card = null; return; }
      if (K[0] === 'S:SET-UP') { rad = K[1] === '4'; out.meta += `, then ${chips(`Shift Mode ${K[1]}`)} for radians`; card = null; return; }
      const dim = K[0] === 'CA' && K[1] === 'Apps' && K[2] === '1' && /MATX|VCTR/.test(mode);
      if (K[0] === 'MODE' || dim) {
        const at = dim ? 3 : 2; const c = start(what); c.keys.push(k); const lead = dim ? 'Apps 1' : `Mode ${K[1]}`;
        if (mode === 'MATX' || mode === 'VCTR') { const nm = `${mode === 'MATX' ? 'Mat' : 'Vct'}${'ABCD'[K[at] - 1]}`; c.how = `${dim ? 'CA ' : ''}${lead} ${K.slice(at).join(' ')}`; fill = { t: 'grid', nm, w: mode === 'MATX' ? +scr.split('×')[1] : 9, size: scr.split(':')[1] }; c.what = [`Fill in ${nm} // Press = after each number.`]; c.menu = `Open ${nm}`; }
        if (mode === 'EQN') { const down = K[2] === '▼'; const n = +K[K.length - 1]; const w = down ? n + 2 : n + 2; c.how = `Mode ${K.slice(1).join(' ')}`; fill = { t: 'eqn', w, h: down ? 1 : n + 1, v: [] }; c.what = [K[2] === '▼' ? 'Fill in the numbers, highest power first // Press = after each number. Missing power = 0.' : 'Fill in the numbers, one equation per row // Press = after each number.']; c.menu = 'Open the table'; }
        if (mode === 'STAT') { kind = K[2]; c.how = `Mode 3 ${kind}`; c.menu = `Open ${KIND[kind]}`; fill = { t: 'stat', x: [], y: [] }; c.what = ['Fill in the data // Press = after each number.']; }
        return;
      }
      if (fill) {
        const c = card;
        if (fill.t === 'grid') { const v = vals(K); const w = fill.w === 9 ? v.length : fill.w; const rows = []; for (let i = 0; i < v.length; i += w) rows.push(v.slice(i, i + w)); c.screens.push({ tag: tags(), top: `${fill.nm}:${fill.size}`, mid: cells(rows) }); c.keys.push(k); fill = null; return; }
        if (fill.t === 'eqn') {
          if (k !== '=') { fill.v.push(...vals(K)); c.keys.push(k); if (fill.v.length < fill.w * fill.h) return; const rows = []; for (let i = 0; i < fill.v.length; i += fill.w) rows.push(fill.v.slice(i, i + fill.w)); c.screens.push({ tag: tags(), mid: `<span class="lt" style="grid-template-columns:repeat(${fill.w},auto)">${'abcde'.slice(0, fill.w).split('').map((x) => `<b>${x}</b>`).join('')}${rows.flat().map((x) => `<span>${num(x)}</span>`).join('')}</span>` }); return; }
          if (!fill.res) { fill.res = start('Press = for each answer'); }
          fill.res.screens.push({ tag: tags(), top: '', res: result(scr), small: true }); fill.res.keys.push(k); return;
        }
        if (fill.t === 'stat' && K[0] !== 'CA') {
          const y = K[0] === '▼'; fill[y ? 'y' : 'x'] = vals(y ? K.slice(2) : K); c.keys.push(k);
          if ((kind === '1' && !freq) || y) { const rows = fill.x.map((x, i) => (y ? [x, fill.y[i]] : [x])); c.screens.push({ tag: tags(), mid: `<span class="lt is-stat" style="grid-template-columns:auto repeat(${y ? 2 : 1},minmax(3.5em,auto))"><i></i><b>X</b>${y ? `<b>${freq ? 'FREQ' : 'Y'}</b>` : ''}${rows.map((r, i) => `<i>${i + 1}</i>${r.map((q) => `<span>${num(q)}</span>`).join('')}`).join('')}</span>` }); if (y) c.then = [`Go to ${freq ? 'FREQ' : 'Y'}`, '▼ ▶']; }
          return;
        }
        if (fill.t === 'stat' && !fill.x.length) { out.pop(); out.meta = `Press ${chips(`Mode 3 ${kind}`)} for ${KIND[kind]}, then ${chips('CA')}`; }
        fill = null;
      }
      // ---- typing
      if (K[0] === 'S:STO') { if (card) { card.then = [`Save as ${K[1]}`, `Shift RCL ${ALPHA[K[1]].replace(/ /g, '\u00a0')}`]; card.keys.push(k); } L = null; return; }
      const run = K[0] === 'CALC' || K[0] === 'S:Solve';
      if (run) {
        if (L) expr = L.html();
        const vs = vals(K.slice(1)); const v = vs[vs.length - 1];
        const solve = K[0] !== 'CALC';
        if (L && card) card.screens = [{ tag: tags(), top: expr }];
        const u = (/,([A-Z])$/.exec(expr) || [0, 'X'])[1]; const eqn = expr.replace(/,[A-Z]$/, ''); // ", Y" means solve for Y
        L = null; start(what); card.how = solve ? 'Shift Calc' : 'Calc'; card.menu = solve ? 'Open Solve' : 'Press';
        if (solve && !/ \/\/ /.test(what)) card.what[0] = `Solve for ${u} // Initial guess: any number near the answer. Not sure? Use 1.`;
        card.screens = [
          ...vs.slice(0, -1).map((x) => ({ tag: tags(), top: 'X?', res: num(x), half: true, cap: `Type ${x}, press =` })),
          { tag: tags(), top: solve ? `Solve for ${u}` : 'X?', res: num(v), half: true, cap: solve ? `Initial guess: ${v}, press =` : `Type ${v}, press =` },
          { tag: tags(), top: eqn, res: solve ? `${result(scr)}<span class="lv"><span>L-R=</span><span>0</span></span>` : result(scr), half: true, cap: 'Answer' }
        ];
        card.keys.push(k); return;
      }
      if (K[0] === 'CA') { L = null; K = K.slice(1); }
      const fresh = !L; if (fresh) { L = line(mode, kind); start(what); if (/^(x²|S:x³|x⁻¹|\+|÷|×|−|\^)$/.test(K[0])) L.put('Ans'); } else card.what.push(what);
      card.keys.push(k); card.find.push(...find(K, mode, kind));
      const eq = K[K.length - 1] === '=';
      const at = K.lastIndexOf('8'); const f = mode === 'STAT' && at > 0 && K[at - 1] === 'Apps' ? (REG[kind === '3' ? 3 : 2][K[at + 1]] || '') : ''; const given = K.slice(0, at - 1).join('').replace('(−)', '−');
      if (given && f) note(card, f === 'ŷ' ? `ŷ finds Y when X = ${given}.` : `x̂ finds X when Y = ${given}.`);
      if (/^(x²|S:x³|x⁻¹|\+|÷|×|−|\^)$/.test(K[0]) || K.includes('Ans')) once('ans', card, 'Ans = the last answer.');
      if (mode === 'COMP' && K.some((k, q) => k === 'Apps' && K[q + 1] === '2')) once('sum', card, 'Bottom = first X. Top = last X.'); L.press(eq ? K.slice(0, -1) : K);
      if (eq) { card.screens = [{ tag: tags(), top: L.html(), res: result(scr) }]; L = null; }
    });
    return out;
  }
  const lcd = (s) => { const [m, a, l] = s.tag.split('|'); const box = `<div class="lcd${s.small ? ' is-small' : ''}"><div class="lcd-tags"><span>${m}</span><span class="is-box">${a}</span><span>${l}</span></div>${s.top ? `<div class="lcd-in"><span>${s.top}</span></div>` : ''}${s.mid ? `<div class="lcd-mid"><span>${s.mid}</span></div>` : ''}${s.res ? `<div class="lcd-out"><span>${s.res}</span></div>` : ''}</div>`; return s.half ? `<figure class="lcd-half">${box}<figcaption>${esc(s.cap)}</figcaption></figure>` : box; };

  let btn; let panel; let id = null; let open = false; let withKeys = false;
  try { withKeys = localStorage.getItem('formulas-calc-keys') === '1'; } catch (e) { /* private mode */ }
  const get = (i) => { const D = window.CALC_TECH; return D && D.i[i] !== undefined ? D.t[D.i[i]] : null; };
  // The problem first, then what to find, then each choice on its own line
  function example(ex) {
    const [q, ...choices] = ex.split(/ {3}(?=[A-D]\. )/);
    const parts = q.split(/(?<=[.…])\s+(?=(?:Find|When|Which|How)\b)/);
    return parts.map((x) => `<span>${pretty(x)}</span>`).join('') + (choices.length ? `<span class="cv-choices">${choices.map((c) => `<i>${c[0]}</i><span>${pretty(c.slice(3))}</span>`).join('')}</span>` : '');
  }
  function html([title, ex, steps, ans, tip, goal]) {
    const C = cards(steps); let n = 0;
    const fd = (s) => esc(s).replace(X_HAT, 'x̂').replace(X_BAR, 'mean');
    const shown = new Set();
    const rows = (list) => (list.length ? `<div class="cv-rows">${list.map(([a, b, save]) => `<span${save ? ' class="is-save"' : ''}>${a}</span>${chips(b)}`).join('')}</div>` : '');
    const words = (list) => { const W = list.map((w) => w.split(' // ')); const why = W.map((w) => w[1]).filter(Boolean).join(' '); return `<span class="cv-what">${W.map((w) => pretty(w[0])).join('. ')}</span>${why ? `<span class="cv-why">${pretty(why)}</span>` : ''}`; };
    const body = C.map((c) => {
      if (c.note) return `<li class="is-note"><span class="cv-n">${++n}</span><div class="cv-main">${words([c.note + (c.scr ? `: ${c.scr}` : '')])}</div></li>`;
      const F = [...new Map(c.find)].filter(([a, b]) => !shown.has(a + b) && shown.add(a + b)); // each key is explained once
      return `<li><span class="cv-n">${++n}</span><div class="cv-main">${words(c.what)}
        ${c.how ? rows([[c.menu, c.how]]) : ''}
        <div class="cv-screens">${c.screens.map(lcd).join('')}</div>
        ${rows([...F.map(([a, b]) => [`For ${fd(a)}`, b]), ...(c.then ? [[c.then[0], c.then[1], /^Save/.test(c.then[0])]] : [])])}
        <div class="cv-keys">${c.keys.map(keys).join('')}</div></div></li>`;
    }).join('');
    const dec = steps.some((s) => /\.\d/.test(s[2] || '')) && !/MODE [3-8]/.test(steps.map((s) => s[1]).join(' '));
    return `<div class="cv-head"><h3>${esc(title)}</h3></div>
      ${goal ? `<p class="cv-ex"><span>Goal</span><b>${pretty(goal)}</b></p>` : ''}
      <p class="cv-ex"><span>Example</span><b class="cv-prob">${example(ex)}</b></p>
      ${C.meta ? `<p class="cv-ex"><span>Start</span><b class="cv-start">${C.meta}</b></p>` : ''}
      <ol class="cv-steps">${body}</ol>
      <p class="cv-ans"><span>Answer</span><b>${pretty(ans)}</b></p>
      ${tip ? `<p class="cv-tip">${pretty(tip)}</p>` : ''}
      ${dec ? '<p class="cv-tip">If your screen shows a fraction or a root first, press F↔D to get this decimal.</p>' : ''}
      <button type="button" class="cv-toggle" aria-pressed="${withKeys}">${withKeys ? 'Hide' : 'Show'} the buttons to press</button>`;
  }
  // Long lines get a smaller font so that the whole input fits
  function fit(root) {
    root.querySelectorAll('.lcd-in, .lcd-mid, .lcd-out').forEach((box) => {
      box.style.fontSize = ''; const el = box.firstElementChild; const base = parseFloat(getComputedStyle(box).fontSize);
      for (let s = base; el.offsetWidth > box.clientWidth && s > 8; ) { s -= 1; box.style.fontSize = `${s}px`; }
    });
  }
  function draw() { panel.innerHTML = html(get(id)); panel.classList.toggle('with-keys', withKeys); fit(panel); if (document.fonts && document.fonts.load) document.fonts.load("16px 'LCD 5x7'").then(() => { if (open) fit(panel); }).catch(() => {}); }
  // ---------- the Calculator Techniques section: the screens are the slide itself, with a tab for each case ----------
  let slide = null; let tab = 0; let hide = false;
  function drawSlide() {
    const D = window.CALC_TECH; const t = D.t[slide.tabs[tab][1]];
    panel.innerHTML = `${slide.tabs.length > 1 ? `<div class="cv-tabs" role="tablist">${slide.tabs.map(([name], i) => `<button type="button" role="tab" data-cv-tab="${i}" aria-selected="${i === tab}" class="cv-tab${i === tab ? ' is-active' : ''}">${esc(name)}</button>`).join('')}</div>` : ''}${html(t)}`;
    panel.classList.toggle('with-keys', withKeys);
    panel.classList.toggle('is-hidden-steps', hide);
    fit(panel);
    if (document.fonts && document.fonts.load) document.fonts.load("16px 'LCD 5x7'").then(() => { if (open) fit(panel); }).catch(() => {});
  }
  function renderInfo(box, s, jump) {
    const R = window.FormulaRegistry; const rel = (s.rel || []).filter((i) => R.getFormulaById(i));
    box.style.transform = '';
    box.innerHTML = `<div class="cv-info"><p><span>Use it when</span>${esc(s.when)}</p><p><span>How</span>${inKeys(esc(s.how))}</p>${rel.length ? `<div class="cv-rel"><span>Formulas</span><div>${rel.map((i) => `<button type="button" data-cv-go="${i}">${esc(R.getFormulaById(i).title)}</button>`).join('')}</div></div>` : ''}</div>`;
    box.querySelectorAll('[data-cv-go]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); jump(b.dataset.cvGo); }));
  }
  function set(on) {
    open = !!(on && id);
    panel.classList.toggle('hidden', !open);
    if (open) { draw(); panel.scrollTop = 0; }
    panel.parentElement.classList.toggle('is-calc', open);
    btn.classList.toggle('is-active', open);
    btn.setAttribute('aria-pressed', String(open));
    btn.querySelector('span').textContent = open ? 'Diagram' : 'Calculator';
  }
  function sync(slideId, hidden) {
    if (!btn) return;
    const s = window.FormulaRegistry && window.FormulaRegistry.getFormulaById(slideId);
    if (s && s.calc) {
      if (!slide || slide.id !== s.id) { tab = 0; panel.scrollTop = 0; }
      slide = s; hide = !!hidden; id = null; open = true;
      btn.classList.add('hidden'); panel.classList.remove('hidden'); panel.parentElement.classList.add('is-calc');
      drawSlide(); return;
    }
    slide = null; panel.classList.remove('is-hidden-steps');
    id = !hidden && get(slideId) ? slideId : null;
    btn.classList.toggle('hidden', !id);
    set(false);
  }
  function init() {
    btn = document.getElementById('calcBtn'); panel = document.getElementById('calcPanel');
    if (!btn || !panel) return;
    btn.addEventListener('click', (e) => { e.stopPropagation(); set(!open); });
    panel.addEventListener('click', (e) => {
      e.stopPropagation();
      const pick = e.target.closest('[data-cv-tab]');
      if (pick) { tab = +pick.dataset.cvTab; panel.scrollTop = 0; drawSlide(); return; }
      if (!e.target.closest('.cv-toggle')) return;
      withKeys = !withKeys;
      try { localStorage.setItem('formulas-calc-keys', withKeys ? '1' : '0'); } catch (err) { /* private mode */ }
      const y = panel.scrollHeight - panel.scrollTop; if (slide) drawSlide(); else draw(); panel.scrollTop = panel.scrollHeight - y;
    });
    window.addEventListener('resize', () => { if (open) fit(panel); });
    panel.addEventListener('pointerover', (e) => e.stopPropagation());
  }
  // Register the section. Its slides are left out of the normal formula decks (registry.js)
  const D0 = window.CALC_TECH;
  if (D0 && D0.slides && window.FormulaRegistry) {
    const art = (inner) => `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
    const ART = {
      'calc-exam': ['tint-indigo', '<polyline points="5,15 11,21 23,8"/>'], 'calc-seq': ['tint-amber', '<path d="M5 23v-4M11 23v-8M17 23V11M23 23V5"/>'], 'calc-stat': ['tint-rose', '<path d="M5 5v18h18"/><path d="M8 8c3 9 7 11 14 11"/>'],
      'calc-solve': ['tint-mint', '<path d="M5 9l7 10M12 9L5 19M17 12h7M17 17h7"/>'], 'calc-calculus': ['tint-violet', '<path d="M18 5c-5-2-3 9-4 13s-2 6-5 4"/>'], 'calc-geom': ['tint-sky', '<polygon points="5,22 23,22 23,7"/><path d="M19 22v-4h4"/>'],
      'calc-matrix': ['tint-indigo', '<path d="M9 5H5v18h4M19 5h4v18h-4"/><path d="M11 11h.01M17 11h.01M11 17h.01M17 17h.01"/>'], 'calc-complex': ['tint-amber', '<path d="M5 23L21 7M14 7h7v7M5 23h18"/>'], 'calc-data': ['tint-mint', '<path d="M4 22c6 0 6-15 10-15s4 15 10 15"/>'], 'calc-money': ['tint-rose', '<circle cx="14" cy="14" r="9"/><path d="M12 19V9h3a3 3 0 010 6h-3"/>'], 'calc-machine': ['tint-sky', '<circle cx="14" cy="14" r="6"/><circle cx="14" cy="14" r="1.5"/><path d="M14 8V4M14 24v-4M8 14H4M24 14h-4M9.8 9.8L7 7M21 21l-2.8-2.8M18.2 9.8L21 7M7 21l2.8-2.8"/>']
    };
    // Machine Design tricks sit in the Machine Design tab, everything else in Math
    ['math', 'machine-design'].forEach((subject) => { const T0 = D0.topics.filter(([i]) => (i === 'calc-machine') === (subject === 'machine-design')); window.FormulaRegistry.registerPack({
      subject,
      topics: T0.map(([i, name]) => ({ id: i, name, group: 'Calculator Techniques' })),
      topicVisuals: Object.fromEntries(T0.map(([i]) => [i, { tint: ART[i][0], svg: art(ART[i][1]) }])),
      formulas: D0.slides.filter((s) => T0.some(([i]) => i === s.topic)).map((s) => Object.assign({ calc: true, category: 'calc', latex: '', fallbackHtml: '', legend: [], intuition: `calculator ${s.when} ${s.how} ${s.tabs.map(([name, k]) => `${name} ${D0.t[k][0]} ${D0.t[k][5]}`).join(' ')}` }, s, { topics: [s.topic] }))
    }); });
  }
  // Opens a calculator slide at one of its cases (from the search)
  const openTab = (slideId, k) => { if (slide && slide.id === slideId && slide.tabs[k]) { tab = k; panel.scrollTop = 0; drawSlide(); } };
  // Where the reader is, so a refresh can come back to it
  const getPlace = () => ({ tab: slide ? tab : 0, open: !slide && open, y: panel ? panel.scrollTop : 0 });
  const setPlace = (p) => { if (!p || !panel) return; if (slide) openTab(slide.id, p.tab); else if (p.open && id) set(true); panel.scrollTop = p.y || 0; };
  return { getPlace, setPlace, init, sync, openTab, renderInfo, toggle: () => { if (id) set(!open); return !!id; }, get, html, cards, fit, isOpen: () => open };
})();
