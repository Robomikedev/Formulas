/* Formula search: finds words in any order, common short names (sd, hp, MOI), related words and small typos.
   run(items, query) returns [{ item, tab }] with the best match first. tab is the matching tab of a calculator slide. */
window.FormulaSearch = (() => {
  const GREEK = { α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', η: 'eta', θ: 'theta', λ: 'lambda', μ: 'mu', µ: 'mu', ν: 'nu', π: 'pi', ρ: 'rho', σ: 'sigma', τ: 'tau', φ: 'phi', ψ: 'psi', ω: 'omega', σₙ: 'sigma' };
  const STOP = new Set('a an and are as at by do find for from get how i in is it my of on or the to use using what when with formula formulas equation all that'.split(' '));
  // Each line: words that mean the same thing, for searching
  const SAME = `
sd | stdev | stddev | std dev | std deviation | standard dev | standard deviation
average | mean
cv | coefficient of variation
mad | mean deviation | average deviation | mean absolute deviation
rms | root mean square
calc | caltech | calculator | calculator technique | calcu
hp | horsepower | power
moi | moment of inertia
fs | sf | safety factor | factor of safety
ke | kinetic energy
pe | potential energy
rpm | speed
velocity | speed
ap | arithmetic progression | arithmetic sequence
gp | geometric progression | geometric sequence
progression | sequence
bhn | brinell hardness
gcf | gcd | greatest common factor
lcm | least common multiple
det | determinant
differentiation | derivative
integration | integral
quadratic | second degree
deflection | elongation | deformation
crushing | bearing stress
hoop | tangential stress | circumferential stress
tension | tensile
ncr | combination
npr | permutation
pdf | normal curve | normal distribution
lmtd | log mean temperature difference
hhv | higher heating value
cop | coefficient of performance
mep | mean effective pressure
interest | money
bv | book value
grouped | frequency | freq | frequency table | class interval
spread | dispersion | variability`.trim().split('\n').map((l) => l.split(' | '));
  // Topic words that a formula belongs to but does not say itself
  const disp = 'measures of dispersion spread variability statistics data'; const center = 'measures of center central tendency average statistics data';
  const TAGS = { 'stat-sd-pop': disp, 'stat-sd-sample': disp, 'stat-variance': disp, 'stat-var-short': disp, 'stat-cv': disp, 'stat-median': `${disp} ${center}`, 'stat-mean': center, 'stat-rms': center, 'stat-grouped': `${center} frequency table`, 'stat-empirical': center,
    'calc-meansd': disp, 'calc-dispersion': disp, 'calc-center': center, 'calc-grouped': `${disp} ${center} frequency table` };

  const clean = (s) => { const d = document.createElement('textarea'); d.innerHTML = String(s || '').replace(/<sub>|<\/?[a-z][^>]*>/gi, ''); return d.value; };
  const norm = (s) => (/[<&]/.test(s) ? clean(s) : String(s || '')).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[α-ωµ]/g, (c) => (GREEK[c] ? ` ${GREEK[c]}` : c)).replace(/['’]s\b/g, '').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  // deviations -> deviation, frequencies -> frequency
  const stem = (w) => (w.length > 4 && w.endsWith('ies') ? `${w.slice(0, -3)}y` : w.length > 3 && w.endsWith('s') && !/(ss|us|is)$/.test(w) ? w.slice(0, -1) : w);
  const words = (s) => norm(s).split(' ').filter(Boolean).map(stem);

  // At most `max` letters added, missing, changed or swapped
  function near(a, b, max) {
    if (Math.abs(a.length - b.length) > max || a[0] !== b[0]) return false;
    let p2 = []; let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i]; let low = i;
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
        low = Math.min(low, c[j]);
      }
      if (low > max) return false;
      p2 = p; p = c;
    }
    return p[b.length] <= max;
  }

  const cache = new WeakMap();
  const field = (w, text) => { const list = [...new Set(words(text))]; return { w, list, set: new Set(list) }; };
  function index(item) {
    let x = cache.get(item); if (x) return x;
    const R = window.FormulaRegistry; const D = window.CALC_TECH;
    const sub = R ? R.getSubject(item.subject || 'math') : null;
    const topics = (item.topics || []).map((t) => (R ? R.getTopicLabel(t) : t)).join(' ');
    const note = (window.SLIDE_NOTES && window.SLIDE_NOTES[item.id]) || {};
    const F = [field(10, item.title), field(7, TAGS[item.id] || ''), field(4, topics)];
    x = { title: words(item.title).join(' '), tabs: [] };
    if (item.calc && D) {
      x.tabs = item.tabs.map(([name, k]) => field(8, `${name} ${D.t[k][0]} ${D.t[k][5] || ''}`));
      F.push(field(5, 'calculator technique canon'), field(3, `${item.when} ${item.how}`), ...x.tabs);
    } else {
      F.push(field(6, (item.legend || []).map((l) => l[0]).join(' ')), field(5, (item.legend || []).map((l) => l[1]).join(' ')),
        field(2, `${item.intuition || ''} ${item.trap || ''} ${note.intuition || ''} ${note.trap || ''}`), field(1.5, item.category === '3d' ? '3d solid mensuration volume' : ''));
    }
    F.push(field(1.5, sub ? `${sub.name} ${sub.shortName}` : ''));
    x.F = F; cache.set(item, x); return x;
  }
  // How well one word fits one field: whole word, start of a word, then a typo
  function hit(w, f, fuzzy) {
    if (f.set.has(w)) return f.w;
    if (w.length > 1 && f.list.some((t) => t.startsWith(w))) return f.w * (w.length < 3 ? 0.3 : 0.75);
    if (w.length > 4 && f.list.some((t) => t.length > 3 && w.startsWith(t) && w.length - t.length < 4)) return f.w * 0.6;
    if (fuzzy && w.length > 3) { const m = w.length > 7 ? 2 : 1; if (f.list.some((t) => t.length > 3 && near(w, t, m))) return f.w * 0.45; }
    return 0;
  }
  const best = (w, F, fuzzy) => F.reduce((a, f) => Math.max(a, hit(w, f, fuzzy)), 0);
  const group = (ws, F, fuzzy) => { let s = 0; for (const w of ws) { const h = best(w, F, fuzzy); if (!h) return 0; s += h; } return s / ws.length; };

  const PHRASES = SAME.flatMap((g) => g.map((p) => ({ p: words(p), alt: g.filter((q) => q !== p).map((q) => words(q).filter((w) => !STOP.has(w))) }))).sort((a, b) => b.p.length - a.p.length);
  // The query as parts. Each part is one word or one known phrase, with its other names
  function parse(q) {
    const all = words(q); const out = [];
    for (let i = 0; i < all.length;) {
      const m = PHRASES.find((x) => x.p.every((w, k) => all[i + k] === w));
      if (m) { out.push({ ws: m.p.filter((w) => !STOP.has(w)), alt: m.alt }); i += m.p.length; } else { if (!STOP.has(all[i])) out.push({ ws: [all[i]], alt: [] }); i++; }
    }
    return out.length ? out : all.map((w) => ({ ws: [w], alt: [] }));
  }
  function score(x, parts, fuzzy) {
    let s = 0; let n = 0;
    for (const { ws, alt } of parts) {
      const h = Math.max(group(ws, x.F, fuzzy), ...alt.map((a) => group(a, x.F, false) * 0.9));
      if (h > 0) { s += h; n++; }
    }
    return { s, n };
  }
  function run(items, query) {
    const parts = parse(query); if (!parts.length) return [];
    const flat = parts.flatMap((p) => p.ws); const q = flat.join(' ');
    const pass = (fuzzy, need) => {
      const out = [];
      items.forEach((item, i) => {
        const x = index(item); let { s, n } = score(x, parts, fuzzy); if (n < need) return;
        if (x.title === q) s += 12; else if (q.includes(' ') && x.title.includes(q)) s += 6; 
        const tw = x.title.split(' '); s += (4 * tw.filter((t) => flat.includes(t)).length) / tw.length; // a short title says more
        let tab = 0; let top = 0;
        x.tabs.forEach((t, k) => { const g = score({ F: [t] }, parts, fuzzy); const v = g.n * 100 + g.s; if (v > top + 0.01) { top = v; tab = k; } });
        out.push({ item, tab, s: s + n * 20, i });
      });
      return out.sort((a, b) => b.s - a.s || a.i - b.i);
    };
    let r = pass(false, parts.length); if (r.length) return r;
    r = pass(true, parts.length); if (r.length) return r;
    for (let need = parts.length - 1; need > 0; need--) { r = pass(true, need); if (r.length) return r; } // not every word was found
    return [];
  }
  return { run };
})();
