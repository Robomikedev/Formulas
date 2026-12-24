// Runs inside the page (see tag.py). tagDiagram(slide, svgText) -> { svg, stats }
window.tagDiagram = (slide, raw, fix = {}) => {
  const S = window.Spotlight._;
  const clean = raw.replace(/<g data-sp-dots[\s\S]*?<\/g>/g, '').replace(/ data-v="[^"]*"/g, '').replace(/ data-chip-text="1"/g, '').replace(/<tspan>((?:[^<]|<(?!\/tspan))*?)<\/tspan>/g, '$1');
  const host = window.__tagHost || (window.__tagHost = Object.assign(document.body.appendChild(document.createElement('div')), { style: 'position:fixed;left:0;top:0;width:1120px;height:840px;z-index:99' }));
  host.innerHTML = clean.replace(/<\?xml[\s\S]*?\?>/, '').replace(/<svg\b/, '<svg width="1120" height="840"');
  const svg = host.querySelector('svg');
  const L = S.info(slide);
  const fkeys = [...new Set(L.tokens.filter((t) => t.t === 'sym' || S.rowFor(L, t.k)).map((t) => t.k))];
  const lkeys = L.rows.flatMap((r) => r.keys);
  const keys = [...new Set([...fkeys, ...lkeys])];
  const inv = svg.getScreenCTM().inverse();
  const toSvg = (el, x, y) => { const m = inv.multiply(el.getScreenCTM()); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; };
  const all = [...svg.querySelectorAll('path,rect,circle,ellipse,line,polygon,polyline,text')].filter((e) => !e.closest('defs'));
  const chip = svg.querySelector('[data-chip]');
  const cls = (c) => { c = (c || 'none').toLowerCase(); if (c === 'none') return ''; if (/^url/.test(c)) return 'R'; if (/d45432|bd4424|212,\s*84,\s*50|fbeae4|f4c7a8/.test(c)) return 'R'; if (/2b7a57|43,\s*122,\s*87|e3f1ea|dcebe3/.test(c)) return 'G'; if (/b87b14|184,\s*123,\s*20|fbf1d6|f6dfa0|f6e6c4/.test(c)) return 'O'; if (/4c8fb0|76,\s*143,\s*176|e3eef2/.test(c)) return 'B'; if (/7d7a72|5e5c56|8a867c|ada89e|cfcac0|d8d5ca|e2ded5|d4cfc5/.test(c)) return 'M'; return 'K'; };
  const E = all.map((el, i) => {
    const tag = el.tagName; const bb = el.getBBox();
    const cs = [toSvg(el, bb.x, bb.y), toSvg(el, bb.x + bb.width, bb.y), toSvg(el, bb.x, bb.y + bb.height), toSvg(el, bb.x + bb.width, bb.y + bb.height)];
    const X = cs.map((p) => p[0]); const Y = cs.map((p) => p[1]);
    const e = { el, i, tag, x0: Math.min(...X), x1: Math.max(...X), y0: Math.min(...Y), y1: Math.max(...Y), keys: new Set(), sw: parseFloat(el.getAttribute('stroke-width') || '0') };
    e.w = e.x1 - e.x0; e.h = e.y1 - e.y0; e.cx = (e.x0 + e.x1) / 2; e.cy = (e.y0 + e.y1) / 2;
    const st = cls(el.getAttribute('stroke')); const fl = cls(el.getAttribute('fill') || (tag === 'text' ? '#181818' : 'black'));
    e.stroke = st; e.fill = fl; e.dash = !!el.getAttribute('stroke-dasharray');
    if (tag === 'text') { e.c = fl; return e; }
    e.ms = !!el.getAttribute('marker-start'); e.me = !!el.getAttribute('marker-end');
    const soft = fl && !/^(#181818|#000)/i.test(el.getAttribute('fill') || '');
    e.c = 'RGOB'.includes(st) && st ? st : (soft && 'RGOB'.includes(fl) && fl ? fl : st || fl);
    e.c2 = soft && fl ? fl : '';
    e.filled = !!fl && !(el.getAttribute('fill') || '').match(/^(#ffffff|white|#fffdf8)$/i);
    e.dot = tag === 'circle' && parseFloat(el.getAttribute('r')) <= 7;
    e.chip = el === chip || el.hasAttribute('data-rad') && !el.closest('.body');
    // sample points
    e.pts = [];
    try {
      const len = el.getTotalLength(); e.len = len; const n = Math.min(80, Math.max(4, Math.ceil(len / 6)));
      for (let k = 0; k <= n; k++) { const p = el.getPointAtLength((len * k) / n); e.pts.push(toSvg(el, p.x, p.y)); }
    } catch (x) { e.pts = cs; e.len = 0; }
    e.a = e.pts[0]; e.b = e.pts[e.pts.length - 1];
    const d = el.getAttribute('d') || ''; e.closed = /z\s*$/i.test(d) || tag !== 'path' && tag !== 'line' && tag !== 'polyline';
    e.multi = (d.match(/m/gi) || []).length > 1;
    e.straight = !e.closed && !e.multi && Math.abs(Math.hypot(e.a[0] - e.b[0], e.a[1] - e.b[1]) - e.len) < 1.5;
    e.dim = (e.ms && e.me); e.arrow = e.me !== e.ms;
    e.body = e.closed && !e.dot && e.filled && !'RGOB'.includes(st || 'x') && e.w * e.h > 250;
    e.big = e.w * e.h > 0.5 * 560 * 420;
    e.axis = e.straight && e.arrow && e.len > 150 && (e.w < 2 || e.h < 2) && 'KM'.includes(e.c);
    e.white = /^(#ffffff|white|#fffdf8)$/i.test(el.getAttribute('fill') || '') && !st;
    return e;
  });
  const chipTexts = E.filter((e) => e.tag === 'text' && chip && !e.el.closest('.body') && e.y0 < (chip.getBBox().y + chip.getBBox().height) && e.cy > chip.getBBox().y);
  chipTexts.forEach((e) => { e.chip = true; });
  const texts = E.filter((e) => e.tag === 'text' && !e.chip); const shapes = E.filter((e) => e.tag !== 'text' && !e.chip && !e.white);
  const inside = (T, s) => T.cx > s.x0 && T.cx < s.x1 && T.cy > s.y0 && T.cy < s.y1;
  const rectDist = (T, x, y) => Math.hypot(Math.max(T.x0 - x, 0, x - T.x1), Math.max(T.y0 + T.h * 0.12 - y, 0, y - (T.y1 - T.h * 0.18)));
  const pt = document.createElement('div') && svg.createSVGPoint();
  const contains = (s, x, y) => { try { const m = s.el.getScreenCTM().inverse().multiply(svg.getScreenCTM()); pt.x = m.a * x + m.c * y + m.e; pt.y = m.b * x + m.d * y + m.f; return s.el.isPointInFill(pt); } catch (e) { return false; } };
  const dist = (T, s) => { let m = 1e9; for (const p of s.pts) { const v = rectDist(T, p[0], p[1]); if (v < m) m = v; } return m; };
  const mid = (s) => (s.straight || s.dim ? [(s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2] : s.pts[s.pts.length >> 1]);

  // ---- labels
  const singles = L.singles; const bars = E.filter((e) => e.el.hasAttribute('data-rad') && e.pts.length && e.h < 1 && e.w < 14);
  const tokensOf = (T, mode) => {
    const units = S.fromSvgText(T.el);
    if (bars.length) { // a short line above one letter is a bar
      units.forEach((u) => { if (u.l === 'sub' || !/[A-Za-zα-ω]/.test(u.ch)) return; try { const r = T.el.getExtentOfChar(u.at); const p = toSvg(T.el, r.x + r.width / 2, r.y); if (bars.some((b) => Math.abs(b.cx - p[0]) < 3.5 && b.w < r.width * 1.5 && b.cy > p[1] - 4 && b.cy < p[1] + r.height)) u.ch = (u.ch + '\u0304').normalize('NFC'); } catch (x) {} });
    }
    return S.symbols(units, L.vocab, singles, mode);
  };
  chipTexts.forEach((T) => { T.tk = tokensOf(T, 'chip'); });
  texts.forEach((T) => {
    T.str = T.el.textContent.trim(); T.tk = tokensOf(T, 'label'); T.sy = T.tk.filter((t) => t.t === 'sym');
    const rest = T.str.replace(/\s+/g, '');
    const cut = T.str.search(/[=≈]/); const at0 = T.sy.length ? T.sy[0].u[0].at - (T.el.textContent.length - T.el.textContent.trimStart().length) : 0;
    const eq = T.sy.length > 0 && cut > 0 && at0 < cut && !/[<>]/.test(rest);
    const fn = T.tk.some((t) => S.FN.has(t.k));
    const one = T.sy.map((t) => t.k.replace(/[_']/g, ''));
    const list = T.sy.length > 1 && !/[=≈≥≤+−×·√π²³()]/.test(rest) && T.str.split(/[\s,;&:→/]+/).filter(Boolean).every((w) => one.includes(w.replace(/['.]/g, '')));
    const words = T.tk.some((t) => t.t === 'word');
    T.own = fn && !eq ? [] : T.sy.length === 1 && !(cut >= 0 && at0 > cut) && !(words && T.str.length > 14 && rest.length > 3 * T.sy[0].k.length && !/^[^ ]{1,8} /.test(T.str)) ? [T.sy[0].k] : eq ? [T.sy[0].k] : list ? T.sy.map((t) => t.k) : [];
    if (T.sy.length === 1 && T.own.length && /^\d*[²³]?$/.test('')) T.pure = !/[²³0-9π√×/]/.test(rest.replace(/[₀-₉]/g, '').replace(T.sy[0].k.replace(/_.*/, ''), '')) || T.sy[0].k.replace('_', '') === rest;
    T.expr = T.sy.length && !T.own.length ? T.sy.map((t) => t.k) : [];
  });

  // ---- which label stands for each formula symbol (exact, then the nearest spelling)
  const labelKeys = new Set(texts.flatMap((T) => T.sy.map((t) => t.k)));
  const ownKeys = new Set(texts.flatMap((T) => T.own));
  const P = S.plain; const B = S.base; const alias = {}; // label key -> formula keys
  const add = (lk, k) => { (alias[lk] = alias[lk] || new Set()).add(k); };
  const how = {};
  keys.forEach((k) => {
    if (labelKeys.has(k)) { how[k] = 'exact'; return; }
    const free = [...labelKeys].filter((x) => !keys.includes(x));
    const strip = (x) => P(x).replace(/'/g, '');
    let c = free.filter((x) => P(x) === P(k)); if (!c.length) c = [...labelKeys].filter((x) => P(x) === P(k) && x !== k);
    if (!c.length) c = free.filter((x) => strip(x) === strip(k));
    if (!c.length) c = free.filter((x) => strip(x).toLowerCase().replace(/[_']/g, '') === strip(k).toLowerCase().replace(/[_']/g, '') && B(x) === B(k));
    if (!c.length && !k.includes('_')) c = free.filter((x) => P(B(x)) === P(k)); // t  <-  t_1, t_2
    if (!c.length && k.includes('_')) { const sib = fkeys.filter((x) => B(x) === B(k)); c = sib.length <= 1 ? free.filter((x) => P(B(x)) === P(B(k))) : []; }
    if (!c.length && k[0] === 'Δ') c = free.filter((x) => P(B(x)) === P(B(k.slice(1))));
    if (!c.length && /[(]/.test(k)) c = free.filter((x) => x === k.split('(')[0]);
    if (c.length) { how[k] = 'alias'; c.forEach((x) => add(x, k)); }
  });
  // words: a legend meaning that is written in the drawing
  const STOP = new Set('with from that this each into over under after before value number total point first second given when same time rate factor coefficient constant ratio term terms unit units'.split(' '));
  const stem = (w) => w.toLowerCase().replace(/(ies|es|s|ing|ed)$/, '');
  keys.forEach((k) => {
    if (how[k]) return;
    const row = S.rowFor(L, k); if (!row || row.keys.length > 1 && !row.keys.includes(k)) return;
    const ws = String(row.desc).replace(/<[^>]+>/g, '').split(/[^A-Za-z]+/).filter((w) => w.length > 3 && !STOP.has(w.toLowerCase())).map(stem);
    if (!ws.length) return;
    let best = null;
    texts.forEach((T) => { if (T.sy.length || !/[a-z]{4}/i.test(T.str)) return; const tw = T.str.split(/[^A-Za-z]+/).filter((w) => w.length > 3).map(stem); const n = tw.filter((w) => ws.includes(w)).length; if (n && n >= tw.length / 2) { const sc = n / tw.length + n / 10; if (!best || sc > best.sc) best = { T, sc }; } });
    if (best) { best.T.own = (best.T.own || []).concat(k); best.T.word = true; how[k] = 'word'; }
  });
  const expand = (ks) => ks.flatMap((k) => [k, ...(alias[k] || [])]);

  // ---- link labels and shapes
  const labels = texts.filter((T) => T.own.length);
  const near = (T, s) => {
    let d = dist(T, s); const same = s.c === T.c || s.c2 === T.c; const colored = 'RGOB'.includes(T.c);
    if (s.closed && s.filled && contains(s, T.cx, T.cy)) d = Math.min(d, 6);
    let p = 0;
    if (!same) p += colored ? ('RGOB'.includes(s.c) && s.c ? 70 : 24) : 'RGOB'.includes(s.c) && s.c ? 14 : 0;
    if (s.dim) { const m = mid(s); p -= rectDist(T, m[0], m[1]) < 22 ? 12 : 2; }
    if (s.axis) p += 30; if (s.dash && s.straight) p -= 16;
    if (s.big) p += 14; if (s.c === 'M') p += 4;
    return { d, s: d + p };
  };
  const colorOwners = {}; labels.forEach((T) => { if ('RGO'.includes(T.c)) (colorOwners[T.c] = colorOwners[T.c] || new Set()).add(expand(T.own).join()); });
  const otherColored = (c) => texts.some((T) => T.c === c && !T.own.length && T.expr.length);
  const take = (s, ks) => ks.forEach((k) => s.keys.add(k));
  const claim = (T, s) => { take(s, T.own); (s.by = s.by || new Set()).add(T); (T.got = T.got || new Set()).add(s); };

  Object.entries(colorOwners).forEach(([c, own]) => {
    const mine = shapes.filter((s) => (s.c === c || s.c2 === c) && !s.big && !s.body);
    const Ls = labels.filter((T) => T.c === c);
    if (own.size === 1 && !otherColored(c)) {
      const ang = (s) => Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]); const heads = mine.filter((s) => s.arrow);
      const isCurve = (s) => !s.closed && !s.straight && !s.arrow && !s.dim && !s.multi && s.len > 120;
      mine.slice().sort((a, b) => isCurve(a) - isCurve(b)).forEach((s) => {
        const T = Ls.reduce((a, b) => (dist(a, s) <= dist(b, s) ? a : b)); const d = dist(T, s);
        const nearArrow = heads.slice().sort((a, b) => dist(T, a) - dist(T, b))[0];
        const twin = s.arrow && (heads.length >= 5 || nearArrow && Math.abs(Math.sin(ang(s) - ang(nearArrow))) < 0.1);
        const curve = isCurve(s); if (curve && shapes.some((q) => q.dash && q.straight && dist(T, q) < 10)) return;
        if (d < (curve || s.dot ? 26 : 50) || twin || s.straight && !s.arrow && mine.length < 9 && d < 120 || s.closed && !s.dot && d < 140) claim(T, s);
      });
      return;
    }
    const Xs = Ls.concat(texts.filter((T) => T.c === c && !T.own.length && T.expr.length));
    mine.forEach((s) => {
      const r = Xs.map((T) => ({ T, d: near(T, s).s })).sort((a, b) => a.d - b.d);
      const lim = s.arrow || s.dim ? 60 : 46;
      r.filter((x, i) => x.d < lim && (i === 0 || x.d <= r[0].d + 5 && !s.dot && !s.dim && !s.arrow)).forEach((x) => { if (x.T.own.length) claim(x.T, s); });
    });
  });
  // one edge of a triangle or block: light that edge, not the whole outline
  const dots = [];
  const SIDE = /\b(side|leg|base|height|length|width|hypotenuse|lead|edge|radius|radii|slant|run|rise|depth|altitude|top|bottom|diameter|face|arm|span)\b/i;
  const descOf = (k) => String((S.rowFor(L, k) || {}).desc || '');
  labels.forEach((T) => {
    if (T.got && [...T.got].some((s) => dist(T, s) < 30) || T.word || T.own.length > 1) return;
    let best = null;
    shapes.forEach((s) => {
      if (!s.closed || s.dot || s.w * s.h < 900 || s.tag === 'circle' || s.tag === 'ellipse') return;
      let v = null; const d = s.el.getAttribute('d') || '';
      if (s.tag === 'rect') { if (parseFloat(s.el.getAttribute('rx') || '0') >= 4) return; if (!SIDE.test(descOf(T.own[0]))) return; v = [[s.x0, s.y0], [s.x1, s.y0], [s.x1, s.y1], [s.x0, s.y1]]; }
      else if (/^[MLHVZ\d\s.,-]+$/.test(d) && !s.multi) { v = [...d.matchAll(/[ML]\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/g)].map((m) => toSvg(s.el, +m[1], +m[2])); if (/[HV]/.test(d) || v.length < 3 || v.length > 6) return; }
      if (!v) return;
      const inIt = contains(s, T.cx, T.cy); if (inIt && !SIDE.test(descOf(T.own[0]))) return;
      v.forEach((a, n) => {
        const b = v[(n + 1) % v.length]; const len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 24) return;
        const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let D = 1e9;
        for (let q = 0.2; q <= 0.801; q += 0.05) D = Math.min(D, rectDist(T, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q));
        const sc = D + Math.hypot(T.cx - m[0], T.cy - m[1]) / 20;
        if (D < 34 && (!best || sc < best.sc)) best = { sc, a, b };
      });
    });
    const other = shapes.some((s) => !s.closed && !s.axis && (s.straight || s.dim || s.arrow) && dist(T, s) < (best ? best.sc - 2 : 0));
    if (best && !other) { dots.push({ T, line: [best.a, best.b], c: T.el.getAttribute('fill') }); T.edge = true; }
  });
  // a name written under its own bar or block
  const under = (T, s) => T.own.length === 1 && s.tag === 'rect' && s.w < 110 && Math.abs(T.cx - s.cx) < 12 && T.y0 >= s.y1 - 2 && T.y0 - s.y1 < 16;
  // every label gets its best shape
  labels.forEach((T) => {
    if (T.edge) return;
    const has = T.got && [...T.got].some((s) => dist(T, s) < 40 || s.arrow);
    if (has) return;
    const r = shapes.map((e) => ({ e, ...near(T, e) })).filter((x) => x.d < 34 && x.s < 40 && !(x.e.closed && !x.e.dot && x.d > 9 && !contains(x.e, T.cx, T.cy) && !under(T, x.e)) && !(T.own.length > 1 && x.d > 16 && !x.e.arrow && !x.e.dim)).sort((a, b) => a.s - b.s);
    if (!r.length) return;
    let best = r[0].e;
    if (T.word && (r[0].d > 12 || best.body && !contains(best, T.cx, T.cy))) return;
    if (best.closed && !best.dot && contains(best, T.cx, T.cy)) { // a shape that holds several labels is the frame, not one of the values
      const others = new Set(labels.filter((q) => q !== T && contains(best, q.cx, q.cy)).flatMap((q) => q.own)); T.own.forEach((k) => others.delete(k));
      if (others.size) { const alt = r.find((x) => !(x.e.closed && !x.e.dot) && !x.e.axis && x.s < 26); if (!alt) return; best = alt.e; }
    }
    // a small part or a dot next to the label beats a long outline that passes by
    const tight = r.find((x) => (x.e.dot || x.e.dim || x.e.arrow) && x.s <= r[0].s + (r[0].e.body || !r[0].e.closed && r[0].e.len > 120 && !r[0].e.dash ? 20 : 9)); if (tight) best = tight.e;
    claim(T, best);
  });
  // a line that joins two labelled values: each value is a point at its end, not the whole line
  shapes.forEach((s) => {
    if (!s.by || s.by.size < 1 || s.closed || s.dot || s.dim || s.dash || s.multi || s.len < 60) return;
    const at = labels.filter((T) => T.own.some((k) => keys.includes(k) || alias[k])).map((T) => ({ T, a: rectDist(T, s.a[0], s.a[1]), b: rectDist(T, s.b[0], s.b[1]) })).filter((x) => Math.min(x.a, x.b) < 26);
    const A1 = at.filter((x) => x.a < x.b); const B1 = at.filter((x) => x.b <= x.a);
    if (s.arrow || !A1.length || !B1.length || A1.some((x) => B1.some((y) => y.T.own.join() === x.T.own.join()))) return;
    [...A1, ...B1].forEach((x) => { if (!s.by.has(x.T)) return; const p = x.a < x.b ? s.a : s.b; s.by.delete(x.T); x.T.got.delete(s); if (!shapes.some((q) => q.dot && Math.hypot(q.cx - p[0], q.cy - p[1]) < 5 && (claim(x.T, q), true))) dots.push({ T: x.T, p, c: x.T.el.getAttribute('fill') }); });
    s.keys = new Set([...s.by].flatMap((T) => T.own));
  });
  // dimension marks, extension lines, leader targets
  const touch = (p, s, lim) => s.pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < lim);
  labels.forEach((T) => {
    [...(T.got || [])].forEach((s) => {
      if (!s.a || s.closed || s.dot) return;
      if (s.dim || s.arrow || s.straight) shapes.forEach((q) => {
        if (q === s || q.keys.size || q.big || q.closed && !q.dot && !(q.w < 14 && q.h < 14) || !(q.straight || q.multi || q.dot || q.closed)) return;
        const thin = q.sw <= Math.max(1.4, s.sw) || q.dash;
        if (q.dot ? touch(q.pts.length ? [q.cx, q.cy] : s.a, s, 5) && (q.c === T.c || q.c === 'K') && s.straight : s.dim && thin && (touch(s.a, q, 3.5) || touch(s.b, q, 3.5)) && (q.c === T.c || q.c === 'M' || q.dash || q.len < 40)) claim(T, q);
      });
      if (s.arrow) {
        const tip = s.me ? s.b : s.a; const tail = s.me ? s.a : s.b;
        if (rectDist(T, tail[0], tail[1]) > 26) return; // a leader starts at its label
        const X = texts.filter((q) => q !== T && rectDist(q, tip[0], tip[1]) < 18 && q.c === T.c && !q.own.length)[0];
        if (X) { X.plus = (X.plus || []).concat(T.own); return; }
        const q = shapes.filter((x) => x !== s && !x.big && !x.keys.size && !x.arrow && !x.dim && (touch(tip, x, 7) || x.closed && x.w * x.h < 9000 && contains(x, tip[0], tip[1]))).sort((a, b) => a.w * a.h - b.w * b.h)[0];
        if (q && s.len < 90 && (s.sw <= 1.35 || !q.closed)) claim(T, q);
      }
    });
  });
  // plain captions under or beside a label
  texts.forEach((Q) => {
    if (Q.sy.length || Q.own.length || Q.plus) return;
    const c = labels.filter((T) => (T.c === Q.c || Q.c === 'M' || Q.c === 'K') && (Math.abs(T.cy - Q.cy) < 7 && Math.min(Math.abs(Q.x0 - T.x1), Math.abs(T.x0 - Q.x1)) < 12 || Math.min(T.x1, Q.x1) - Math.max(T.x0, Q.x0) > 0.5 * Math.min(T.w, Q.w) && Q.y0 - T.y1 < 6 && Q.y0 > T.cy))
      .sort((a, b) => Math.abs(a.cy - Q.cy) + Math.abs(a.cx - Q.cx) / 4 - Math.abs(b.cy - Q.cy) - Math.abs(b.cx - Q.cx) / 4)[0];
    if (c) Q.plus = c.own.slice();
  });
  texts.forEach((Q) => { if (/^[=≈]/.test(Q.str)) { const T = labels.filter((x) => Math.abs(x.cy - Q.cy) < 9 && Q.x0 - x.x1 > -3 && Q.x0 - x.x1 < 24 || Math.abs(x.cx - Q.cx) < 60 && Q.y0 - x.y1 < 8 && Q.y0 > x.cy)[0]; if (T) Q.plus = T.own.slice(); } });

  // ---- an expression such as ½bh inside an area stands for the area
  const area = keys.filter((k) => !how[k] && /\b(area|volume)\b/i.test((S.rowFor(L, k) || {}).desc || ''));
  if (area.length === 1) {
    const f = shapes.filter((s) => s.filled && s.c2 && 'RGOB'.includes(s.c2) && !s.dot && s.w * s.h > 700).sort((a, b) => b.w * b.h - a.w * a.h);
    if (f.length) { const c = f[0].c2; f.filter((s) => s.c2 === c).forEach((s) => s.keys.add(area[0])); how[area[0]] = 'area'; }
  }
  // hand corrections: { key: [element numbers] }  or  { key: 'label text' }
  Object.entries(fix).forEach(([k, v]) => {
    E.forEach((e) => { e.keys.delete(k); if (e.plus) e.plus = e.plus.filter((x) => x !== k); });
    [].concat(v).forEach((x) => { const e = typeof x === 'number' ? E[x] : null; if (e) { e.tag === 'text' ? (e.plus = (e.plus || []).concat(k)) : e.keys.add(k); } });
    how[k] = 'hand';
  });

  // ---- write
  const ok = (k) => k && !/["<>&\s]/.test(k);
  const val = (ks) => [...new Set(expand(ks))].filter(ok).join(' ');
  const attrs = E.map((e) => (e.tag === 'text' ? '' : val([...e.keys])));
  const inner = E.map((e) => {
    if (e.tag !== 'text') return null;
    const whole = [...(e.own || []), ...(e.plus || [])];
    const v = val(whole); if (v) attrs[e.i] = v;
    const toks = (e.tk || []).filter((t) => t.t === 'sym' || keys.includes(t.k)).filter((t) => ok(t.k));
    if (toks.length > 1 || toks.length && (e.chip || !whole.length)) wrap(e.el, toks);
    if (toks.length > 1 && (e.own || []).length > 1 && !(e.plus || []).length) attrs[e.i] = '';
    return e.el.innerHTML.replace(/ xmlns="[^"]*"/g, '');
  });
  function wrap(el, toks) {
    const map = []; let pos = 0;
    (function w(n) { if (n.nodeType === 3) { map.push({ n, from: pos, to: pos + n.data.length }); pos += n.data.length; } else n.childNodes.forEach(w); })(el);
    const segs = [];
    toks.forEach((t) => t.u.forEach((u) => { const v = val([t.k]); const m = map.find((x) => u.at >= x.from && u.to <= x.to); if (m && v) segs.push({ m, a: u.at - m.from, b: u.to - m.from, v }); }));
    map.forEach((m) => {
      const mine = segs.filter((s) => s.m === m).sort((a, b) => a.a - b.a); if (!mine.length) return;
      const join = []; mine.forEach((s) => { const p = join[join.length - 1]; if (p && p.v === s.v && p.b === s.a) p.b = s.b; else join.push({ ...s }); });
      if (join.length === 1 && join[0].a === 0 && join[0].b === m.n.data.length && m.n.parentNode !== el) { m.n.parentNode.setAttribute('data-v', join[0].v); return; }
      const f = document.createDocumentFragment(); let at = 0; const d = m.n.data;
      join.forEach((s) => { if (s.a > at) f.append(d.slice(at, s.a)); const x = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); x.setAttribute('data-v', s.v); x.textContent = d.slice(s.a, s.b); f.append(x); at = s.b; });
      if (at < d.length) f.append(d.slice(at));
      m.n.replaceWith(f);
    });
  }
  let n = -1; const chipSet = new Set(chipTexts.map((e) => e.i));
  const out = clean.replace(/<defs>[\s\S]*?<\/defs>|<(path|rect|circle|ellipse|line|polygon|polyline)\b([^>]*?)(\/?)>|<text\b([^>]*[^>\/])(?:\/>|>[\s\S]*?<\/text>)/g, (m, tag, a, self, ta) => {
    if (/^<defs/.test(m)) return m;
    n++; if (/^<text[^>]*\/>$/.test(m)) return m; const v = attrs[n]; const at = (chipSet.has(n) ? ' data-chip-text="1"' : '') + (v ? ` data-v="${v}"` : '');
    if (tag) return `<${tag}${at}${a}${self}>`;
    return `<text${at}${ta}>${inner[n]}</text>`;
  });
  const ghost = dots.map((d) => { const v = val(d.T.own); return !v ? '' : d.line ? `<path class="sp-dot" data-v="${v}" d="M${d.line.map((q) => q.map((z) => z.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${d.c}" stroke-width="3.5" stroke-linecap="round" />` : `<circle class="sp-dot" data-v="${v}" cx="${d.p[0].toFixed(1)}" cy="${d.p[1].toFixed(1)}" r="6" fill="${d.c}" />`; }).join('');
  const lit = new Set(); E.forEach((e) => { if (!e.chip) { (attrs[e.i] || '').split(' ').forEach((k) => lit.add(k)); e.el.querySelectorAll && e.el.querySelectorAll('[data-v]').forEach((x) => x.getAttribute('data-v').split(' ').forEach((k) => lit.add(k))); } });
  const geo = new Set(E.filter((e) => e.tag !== 'text').flatMap((e) => attrs[e.i].split(' ')));
  const inChip = new Set(chipTexts.flatMap((T) => [...T.el.querySelectorAll('[data-v]')].flatMap((x) => x.getAttribute('data-v').split(' '))));
  return { svg: ghost ? out.replace(/<\/svg>\s*$/, (m) => `<g data-sp-dots="1">${ghost}</g>${m}`) : out, dots: dots.length, count: n + 1 === E.length, f: fkeys, no: fkeys.filter((k) => !lit.has(k)), nogeo: fkeys.filter((k) => lit.has(k) && !geo.has(k) && !dots.some((d) => d.T.own.includes(k))), nochip: fkeys.filter((k) => !inChip.has(k)), how };
};
