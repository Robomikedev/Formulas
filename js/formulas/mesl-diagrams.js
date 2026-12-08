window.MeslData = (() => {
  const slides = [];
  const slideMap = new Map();

  function addSlides(list) {
    if (!Array.isArray(list)) return;
    list.forEach((s) => {
      if (!s || !s.id) return;
      if (!slideMap.has(s.id)) {
        slides.push(s);
      } else {
        const idx = slides.findIndex(x => x.id === s.id);
        if (idx >= 0) slides[idx] = s;
      }
      slideMap.set(s.id, s);
    });
    if (window.FormulaRegistry) {
      window.FormulaRegistry.registerFormulas(list);
    }
  }

  return {
    addSlides,
    getSlides: () => slides.slice(),
    getById: (id) => slideMap.get(id) || null
  };
})();

window.MeslDiagrams = (() => {
  const renderers = new Map();
  const aliases = new Map();

  const TOPIC_VISUALS = {
    'algebra': {
      tint: 'tint-rose',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full"><text x="20" y="27" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="18" fill="currentColor">x²</text></svg>'
    },
    'prob-stat': {
      tint: 'tint-emerald',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="7" y="22" width="6" height="11" rx="1"/><rect x="17" y="10" width="6" height="23" rx="1"/><rect x="27" y="16" width="6" height="17" rx="1"/></svg>'
    },
    'progressions': {
      tint: 'tint-amber',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,30 15,24 24,18 34,9"/><circle cx="15" cy="24" r="2" fill="currentColor"/><circle cx="24" cy="18" r="2" fill="currentColor"/><circle cx="34" cy="9" r="2" fill="currentColor"/></svg>'
    },
    'trigonometry': {
      tint: 'tint-indigo',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><polygon points="8,31 33,31 33,10"/><path d="M 16,31 A 8,8 0 0 0 14,26"/></svg>'
    },
    'analytic-geom': {
      tint: 'tint-emerald',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="20" x2="34" y2="20"/><line x1="20" y1="6" x2="20" y2="34"/><ellipse cx="20" cy="20" rx="12" ry="7"/></svg>'
    },
    'diff-calc': {
      tint: 'tint-rose',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M 7,30 Q 20,26 33,8"/><line x1="16" y1="28" x2="33" y2="15" stroke-dasharray="3 3"/></svg>'
    },
    'int-calc-de': {
      tint: 'tint-amber',
      svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M 24,8 C 19,8 20,32 15,32"/><line x1="16" y1="20" x2="24" y2="20"/></svg>'
    }
  };

  function register(map) {
    if (!map) return;
    Object.entries(map).forEach(([id, fn]) => renderers.set(id, fn));
  }

  function registerAliases(map) {
    if (!map) return;
    Object.entries(map).forEach(([fromId, toId]) => {
      if (fromId && toId) aliases.set(fromId, toId);
    });
  }

  function makePalette(dark) {
    return {
      dark,
      stroke: dark ? '#EDEDED' : '#181818',
      accent: dark ? '#E87452' : '#D45432',
      accentSoft: dark ? 'rgba(232,116,82,0.16)' : 'rgba(212,84,50,0.12)',
      sage: dark ? '#5AC18E' : '#2B7A57',
      sageSoft: dark ? 'rgba(90,193,142,0.16)' : 'rgba(43,122,87,0.12)',
      ochre: dark ? '#E6B14A' : '#B87B14',
      ochreSoft: dark ? 'rgba(230,177,74,0.18)' : 'rgba(184,123,20,0.13)',
      muted: dark ? '#9A9A9A' : '#5E5C56',
      grid: dark ? '#343434' : '#D4CFC5',
      surface: dark ? '#1F1F1F' : '#FFFFFF',
      well: dark ? '#272727' : '#EDEAE2'
    };
  }

  function resolveSvgCollisions(inner, p) {
    const attr = (tag, name) => {
      const m = tag.match(new RegExp(`\\b${name}="([^"]+)"`));
      return m ? m[1] : null;
    };
    const segHitsBox = (x1, y1, x2, y2, bx1, by1, bx2, by2) => {
      if (Math.max(x1, x2) < bx1 || Math.min(x1, x2) > bx2 || Math.max(y1, y2) < by1 || Math.min(y1, y2) > by2) return false;
      const dx = x2 - x1, dy = y2 - y1;
      let t0 = 0, t1 = 1;
      for (const [pp, qq] of [[-dx, x1 - bx1], [dx, bx2 - x1], [-dy, y1 - by1], [dy, by2 - y1]]) {
        if (pp === 0) { if (qq < 0) return false; }
        else {
          const r = qq / pp;
          if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
          else { if (r < t0) return false; if (r < t1) t1 = r; }
        }
      }
      return t0 <= t1;
    };

    // Collect compact box/pill rects & small node circles (labels inside them are intentionally anchored)
    const shields = [];
    for (const m of inner.matchAll(/<rect\b([^>]*)\/?>/g)) {
      const a = m[1], fill = attr(a, 'fill') || '';
      if (fill === 'none' || fill.startsWith('url(')) continue;
      const x = parseFloat(attr(a, 'x') || '0'), y = parseFloat(attr(a, 'y') || '0');
      const w = parseFloat(attr(a, 'width') || '0'), h = parseFloat(attr(a, 'height') || '0');
      if (w > 20 && h > 16 && w <= 310 && h <= 115) shields.push({ kind: 'r', x1: x, y1: y, x2: x + w, y2: y + h });
    }
    for (const m of inner.matchAll(/<circle\b([^>]*)\/?>/g)) {
      const a = m[1], r = parseFloat(attr(a, 'r') || '0');
      if (r >= 10 && r <= 34) {
        shields.push({ kind: 'c', cx: parseFloat(attr(a, 'cx') || '0'), cy: parseFloat(attr(a, 'cy') || '0'), r });
      }
    }

    // Collect stroked line, polyline, and path curve/arc segments
    const segs = [];
    for (const m of inner.matchAll(/<line\b([^>]*)\/?>/g)) {
      const a = m[1];
      segs.push({
        x1: parseFloat(attr(a, 'x1') || '0'), y1: parseFloat(attr(a, 'y1') || '0'),
        x2: parseFloat(attr(a, 'x2') || '0'), y2: parseFloat(attr(a, 'y2') || '0'),
        isArrow: a.includes('marker-end=')
      });
    }
    for (const m of inner.matchAll(/<polyline\b([^>]*)\/?>/g)) {
      const pts = (attr(m[1], 'points') || '').trim().split(/\s+/).map(q => q.split(',').map(Number));
      for (let i = 1; i < pts.length; i++) {
        if (pts[i].length === 2 && pts[i - 1].length === 2) {
          segs.push({ x1: pts[i - 1][0], y1: pts[i - 1][1], x2: pts[i][0], y2: pts[i][1], isArrow: false });
        }
      }
    }
    for (const m of inner.matchAll(/<path\b([^>]*)\/?>/g)) {
      const a = m[1], d = attr(a, 'd') || '', stroke = attr(a, 'stroke') || 'none';
      if (stroke === 'none') continue;
      // Linear M/L segments
      const lin = [...d.matchAll(/[ML]\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/g)].map(q => [parseFloat(q[1]), parseFloat(q[2])]);
      for (let i = 1; i < lin.length; i++) {
        segs.push({ x1: lin[i - 1][0], y1: lin[i - 1][1], x2: lin[i][0], y2: lin[i][1], isArrow: false });
      }
      // Quadratic Bezier Q arcs (e.g. cashFlow arcs)
      const qm = d.match(/M\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)\s*Q\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/);
      if (qm) {
        const [, x0, y0, cx, cy, x2, y2] = qm.map(Number);
        let px = x0, py = y0;
        for (let k = 1; k <= 14; k++) {
          const t = k / 14, u = 1 - t;
          const nx = u * u * x0 + 2 * u * t * cx + t * t * x2;
          const ny = u * u * y0 + 2 * u * t * cy + t * t * y2;
          segs.push({ x1: px, y1: py, x2: nx, y2: ny, isArrow: k === 14 && a.includes('marker-end=') });
          px = nx; py = ny;
        }
      }
    }

    // Parse all <text> tokens
    const items = [];
    for (const m of inner.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1];
      const plain = m[2].replace(/&theta;/g, 'θ').replace(/&deg;/g, '°').replace(/<[^>]+>/g, '').trim();
      const x = parseFloat(attr(attrs, 'x') || '0'), y = parseFloat(attr(attrs, 'y') || '0');
      const fsPx = parseFloat(attr(attrs, 'font-size') || '14'), anc = attr(attrs, 'text-anchor') || 'start';
      const lineCount = Math.max(1, parseInt(attr(attrs, 'data-lines') || '1', 10));
      const lineTexts = lineCount > 1
        ? [...m[2].matchAll(/<tspan\b[^>]*>([\s\S]*?)<\/tspan>/g)].map(t => t[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean)
        : [plain];
      const maxLineLen = Math.max(1, ...lineTexts.map(s => s.length));
      const w = Math.max(fsPx * 0.6, maxLineLen * fsPx * 0.56);
      const lh = Math.round(fsPx * 1.32);
      const h = lineCount > 1 ? (lineCount - 1) * lh + fsPx * 0.94 : fsPx * 0.94;
      const boxOf = (cx, cy) => {
        let x1 = cx, x2 = cx + w;
        if (anc === 'middle') { x1 = cx - w / 2; x2 = cx + w / 2; }
        else if (anc === 'end') { x1 = cx - w; x2 = cx; }
        return { x1, y1: cy - fsPx * 0.85, x2, y2: cy - fsPx * 0.85 + h };
      };
      const b = boxOf(x, y);
      const midX = (b.x1 + b.x2) / 2, midY = (b.y1 + b.y2) / 2;
      const shielded = shields.some(s => s.kind === 'r'
        ? (midX >= s.x1 && midX <= s.x2 && midY >= s.y1 && midY <= s.y2)
        : (Math.hypot(midX - s.cx, midY - s.cy) <= s.r));
      items.push({ index: m.index, raw: m[0], attrs, body: m[2], plain, x, y, nx: x, ny: y, anc, w, h, b, boxOf, shielded, needsChip: false });
    }

    const hitsAt = (it, candBox, selfIdx) => {
      if (candBox.x1 < 6 || candBox.x2 > 594 || candBox.y1 < 10 || candBox.y2 > 412) return 999;
      if (candBox.x1 < 188 && candBox.y1 < 44) return 999;
      let count = 0;
      const pad = 3.5;
      for (const s of segs) {
        if (segHitsBox(s.x1, s.y1, s.x2, s.y2, candBox.x1 - pad, candBox.y1 - pad, candBox.x2 + pad, candBox.y2 + pad)) count++;
        if (s.isArrow && s.x2 >= candBox.x1 - 7 && s.x2 <= candBox.x2 + 7 && s.y2 >= candBox.y1 - 7 && s.y2 <= candBox.y2 + 7) count += 2;
      }
      for (let j = 0; j < items.length; j++) {
        if (j === selfIdx) continue;
        const o = items[j].b;
        if (Math.min(candBox.x2, o.x2) - Math.max(candBox.x1, o.x1) > -2 && Math.min(candBox.y2, o.y2) - Math.max(candBox.y1, o.y1) > -2) count += 3;
      }
      return count;
    };

    const DIRS = [
      [0, -1], [0, 1], [-1, 0], [1, 0],
      [0.707, -0.707], [-0.707, -0.707], [0.707, 0.707], [-0.707, 0.707],
      [0.38, -0.92], [-0.38, -0.92], [0.92, -0.38], [-0.92, -0.38],
      [0.38, 0.92], [-0.38, 0.92], [0.92, 0.38], [-0.92, 0.38]
    ];
    const RADII = [8, 14, 20, 26, 34, 44, 54];

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (!it.plain || it.shielded) continue;
      if (hitsAt(it, it.b, i) === 0) continue;

      let solved = false;
      for (const r of RADII) {
        for (const [dx, dy] of DIRS) {
          const cx = Math.round(it.x + dx * r), cy = Math.round(it.y + dy * r);
          const cb = it.boxOf(cx, cy);
          if (hitsAt(it, cb, i) === 0) {
            it.nx = cx; it.ny = cy; it.b = cb; solved = true;
            break;
          }
        }
        if (solved) break;
      }
      if (!solved) it.needsChip = true;
    }

    // Rebuild inner string from end to start preserving exact order
    let out = inner;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (it.nx === it.x && it.ny === it.y && !it.needsChip) continue;
      const updAttrs = it.attrs
        .replace(/\bx="[^"]+"/, `x="${it.nx}"`)
        .replace(/\by="[^"]+"/, `y="${it.ny}"`);
      const updBody = it.nx !== it.x ? it.body.replace(/<tspan\s+x="[^"]+"/g, `<tspan x="${it.nx}"`) : it.body;
      let rep = `<text${updAttrs}>${updBody}</text>`;
      if (it.needsChip) {
        const px = (it.b.x1 - 5).toFixed(1), py = (it.b.y1 - 3).toFixed(1);
        const pw = (it.b.x2 - it.b.x1 + 10).toFixed(1), ph = (it.b.y2 - it.b.y1 + 6).toFixed(1);
        rep = `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="5" fill="${p.surface}" stroke="${p.grid}" stroke-width="1.2"/>` + rep;
      }
      out = out.slice(0, it.index) + rep + out.slice(it.index + it.raw.length);
    }
    return out;
  }

  function makeHelpers(id, p) {
    const hid = `mHatch-${id}`;
    const wrap = (inner) => `
      <svg viewBox="0 0 600 420" class="w-full h-full max-w-full max-h-full" role="img" aria-label="${id} diagram">
        <defs>
          <pattern id="${hid}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="10" fill="${p.accentSoft}"/>
            <line x1="0" y1="0" x2="0" y2="10" stroke="${p.accent}" stroke-opacity="0.28" stroke-width="1.5"/>
          </pattern>
          <marker id="mArr-${id}-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.accent}"/>
          </marker>
          <marker id="mArr-${id}-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.sage}"/>
          </marker>
          <marker id="mArr-${id}-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.stroke}"/>
          </marker>
        </defs>
        ${resolveSvgCollisions(inner, p)}
      </svg>`;

    const SUP_MAP = {
      'ᵃ':'a','ᵇ':'b','ᶜ':'c','ᵈ':'d','ᵉ':'e','ᶠ':'f','ᵍ':'g','ʰ':'h','ⁱ':'i','ʲ':'j','ᵏ':'k','ˡ':'l','ᵐ':'m',
      'ⁿ':'n','ᵒ':'o','ᵖ':'p','ʳ':'r','ˢ':'s','ᵗ':'t','ᵘ':'u','ᵛ':'v','ʷ':'w','ˣ':'x','ʸ':'y','ᶻ':'z',
      '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9',
      '⁺':'+','⁻':'−','⁼':'=','⁽':'(','⁾':')'
    };
    const SUB_MAP = {
      '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9',
      '₊':'+','₋':'−','₌':'=','₍':'(','₎':')',
      'ₐ':'a','ₑ':'e','ₒ':'o','ₓ':'x','ᵢ':'i','ⱼ':'j','ₘ':'m','ₙ':'n','ᵣ':'r','ᵤ':'u','ᵥ':'v'
    };
    const supSpan = (s) => `<tspan baseline-shift="super" font-size="72%">${s}</tspan>`;
    const subSpan = (s) => `<tspan baseline-shift="sub" font-size="72%">${s}</tspan>`;

    const formatSvgMath = (raw) => {
      let s = String(raw ?? '');
      // 1. Explicit caret superscripts: x^{a+b}, x^(a + b), x^2, x^-a
      s = s.replace(/\^\{([^}]+)\}/g, (_, g) => supSpan(g));
      s = s.replace(/\^\(([^)]+)\)/g, (_, g) => supSpan(g));
      s = s.replace(/\^([A-Za-z0-9+\-−*\/]+)/g, (_, g) => supSpan(g));
      // 2. Unicode superscript runs -> clean <tspan> superscripts
      s = s.replace(/[ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖʳˢᵗᵘᵛʷˣʸᶻ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾]+/g, (run) =>
        supSpan([...run].map(ch => SUP_MAP[ch] || ch).join(''))
      );
      // 3. Explicit underscore subscripts: B_{1}, T_(r+1), F_c, y_top
      s = s.replace(/_\{([^}]+)\}/g, (_, g) => subSpan(g));
      s = s.replace(/_\(([^)]+)\)/g, (_, g) => subSpan(g));
      s = s.replace(/(?<=[A-Za-z0-9)\u0370-\u03FF])_([A-Za-z0-9]+)/g, (_, g) => subSpan(g));
      // 4. Unicode subscript runs -> clean <tspan> subscripts
      s = s.replace(/[₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓᵢⱼₘₙᵣᵤᵥ]+/g, (run) =>
        subSpan([...run].map(ch => SUB_MAP[ch] || ch).join(''))
      );
      return s;
    };

    const visibleLen = (raw) => String(raw ?? '')
      .replace(/<[^>]+>/g, '')
      .replace(/[\^_{}()]/g, '')
      .length;

    const renderLines = (x, y, raw, size, attrs) => {
      const parts = String(raw ?? '').split(/\s+\|\s+/);
      if (parts.length <= 1) {
        return `<text x="${x}" y="${y}" ${attrs}>${formatSvgMath(raw)}</text>`;
      }
      const lh = Math.round(size * 1.32);
      const totalH = (parts.length - 1) * lh;
      let startY = y - totalH / 2;
      if (startY + totalH > 406) startY = 406 - totalH;
      if (startY < 20) startY = 20;
      const body = parts.map((part, idx) =>
        `<tspan x="${x}" dy="${idx === 0 ? 0 : lh}">${formatSvgMath(part)}</tspan>`
      ).join('');
      return `<text x="${x}" y="${startY.toFixed(1)}" data-lines="${parts.length}" ${attrs}>${body}</text>`;
    };

    const txt = (x, y, text, color = p.stroke, size = 14.5, anchor = 'middle', weight = 700) =>
      renderLines(x, y, text, size, `fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="Space Grotesk, sans-serif"`);

    const mono = (x, y, text, color = p.muted, size = 12.5, anchor = 'middle', weight = 700) =>
      renderLines(x, y, text, size, `fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace"`);

    const math = (x, y, text, color = p.stroke, size = 18, anchor = 'middle') =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${Math.round(size * 0.88)}" font-weight="700" text-anchor="${anchor}" font-family="JetBrains Mono, monospace">${formatSvgMath(text)}</text>`;

    const box = (x, y, w, h, label, opts = {}) => {
      const sz = opts.size || 14;
      const minW = Math.max(w, Math.ceil(visibleLen(label) * sz * 0.62) + 32, opts.sub ? Math.ceil(visibleLen(opts.sub) * 11 * 0.65) + 28 : 0);
      const minH = Math.max(h, opts.sub ? 62 : 46);
      const rx = x - (minW - w) / 2, ry = y - (minH - h) / 2;
      const cx = rx + minW / 2;
      const ty = opts.sub ? ry + minH / 2 - 4 : ry + minH / 2 + 5;
      const sub = opts.sub ? mono(cx, ry + minH / 2 + 16, opts.sub, p.muted, 11) : '';
      return `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${minW.toFixed(1)}" height="${minH.toFixed(1)}" rx="9" fill="${opts.fill || p.well}" stroke="${opts.border || p.stroke}" stroke-width="1.8"/>`
        + txt(cx, ty, label, opts.color || p.stroke, sz) + sub;
    };

    const pill = (cx, cy, text, opts = {}) => {
      const sz = opts.size || 12.5;
      const parts = String(text ?? '').split(/\s+\|\s+/);
      const maxLen = Math.max(...parts.map(visibleLen));
      const lh = Math.round(sz * 1.32);
      const w = Math.max(opts.minW || 0, Math.ceil(maxLen * sz * 0.64) + 28);
      const h = Math.max(opts.h || 30, parts.length > 1 ? parts.length * lh + 14 : 30);
      const safeCy = (cy + h / 2 > 414) ? (414 - h / 2) : cy;
      return `<rect x="${(cx - w / 2).toFixed(1)}" y="${(safeCy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="8" fill="${opts.fill || p.well}" stroke="${opts.border || p.grid}" stroke-width="1.5"/>`
        + mono(cx, safeCy + 4.5, text, opts.color || p.stroke, sz);
    };

    const arrow = (x1, y1, x2, y2, kind = 'k', width = 2.2, dashed = false) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${kind === 'a' ? p.accent : kind === 's' ? p.sage : p.stroke}" stroke-width="${width}" ${dashed ? 'stroke-dasharray="6 5"' : ''} marker-end="url(#mArr-${id}-${kind})"/>`;

    const axes = (ox, oy, x1, x2, y1, y2, lx = 'x', ly = 'y') =>
      `<line x1="${x1}" y1="${oy}" x2="${x2}" y2="${oy}" stroke="${p.muted}" stroke-width="1.6"/>
       <line x1="${ox}" y1="${y1}" x2="${ox}" y2="${y2}" stroke="${p.muted}" stroke-width="1.6"/>`
      + math(x2 - 6, oy - 10, lx, p.muted, 15, 'end')
      + math(ox + 12, y1 + 14, ly, p.muted, 15, 'start');

    const curve = (fn, t0, t1, steps, sx, sy, col = p.accent, w = 2.6, dashed = false) => {
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const t = t0 + (t1 - t0) * (i / steps);
        const [x, y] = fn(t);
        d += (i === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(y).toFixed(1) + ' ';
      }
      return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${dashed ? 'stroke-dasharray="6 5"' : ''}/>`;
    };

    const cashFlow = (cfg) => {
      const y0 = 212, xL = 78, xR = 522;
      let inner = `<line x1="${xL}" y1="${y0}" x2="${xR}" y2="${y0}" stroke="${p.stroke}" stroke-width="2.4"/>`;

      (cfg.arcs || []).forEach(({ from, to, side = 'top', label, color = 'a' }) => {
        const xa = xL + from * (xR - xL);
        const xb = xL + to * (xR - xL);
        const xm = (xa + xb) / 2;
        const yc = side === 'top' ? y0 - 134 : y0 + 134;
        const ys = side === 'top' ? y0 - 14 : y0 + 14;
        const col = color === 's' ? p.sage : p.accent;
        inner += `<path d="M ${xa.toFixed(1)},${ys} Q ${xm.toFixed(1)},${yc} ${xb.toFixed(1)},${ys}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#mArr-${id}-${color})"/>`;
        if (label) {
          inner += pill(xm, side === 'top' ? yc + 18 : yc - 18, label, { fill: p.surface, border: col, color: col, size: 11.5, h: 26 });
        }
      });

      (cfg.ticks || []).forEach(([frac, lbl, pos = 'below', ox = 0]) => {
        const x = xL + frac * (xR - xL);
        inner += `<line x1="${x.toFixed(1)}" y1="${y0 - 5}" x2="${x.toFixed(1)}" y2="${y0 + 5}" stroke="${p.stroke}" stroke-width="1.6"/>`;
        if (lbl) {
          const ly = pos === 'above' ? y0 - 14 : y0 + 21;
          inner += mono(x + ox, ly, lbl, p.muted, 11.5);
        }
      });

      (cfg.arrows || []).forEach(({ frac, dir, len, label, color = 'k', sub, dashed = false, anchor = 'middle', ox = 0 }) => {
        const x = xL + frac * (xR - xL);
        const y2 = dir === 'up' ? y0 - len : y0 + len;
        const k = color === 's' ? 's' : color === 'a' ? 'a' : 'k';
        const col = k === 'a' ? p.accent : k === 's' ? p.sage : p.stroke;
        inner += arrow(x, y0, x, y2, k, 2.5, dashed);
        const lx = x + ox;
        if (label) inner += txt(lx, dir === 'up' ? y2 - 12 : y2 + 20, label, col, 13.5, anchor);
        if (sub) inner += mono(lx, dir === 'up' ? y2 - 29 : y2 + 37, sub, p.muted, 11, anchor);
      });

      if (cfg.note) {
        inner += pill(300, 382, cfg.note, { fill: p.well, border: p.grid, color: p.stroke, size: 11.5, h: 28 });
      }
      return wrap(inner);
    };

    return { hid, wrap, txt, mono, math, box, pill, arrow, axes, curve, cashFlow };
  }

  function get2DSVG(id, ctx) {
    const fn = renderers.get(id) || renderers.get(aliases.get(id));
    if (!fn) return null;
    const p = makePalette(!!(ctx && ctx.dark));
    return fn(p, makeHelpers(id, p));
  }

  function getTopicVisual(topicId) {
    return TOPIC_VISUALS[topicId] || null;
  }

  function registerTopicVisuals(map) {
    if (!map) return;
    Object.assign(TOPIC_VISUALS, map);
  }

  return { register, registerAliases, get2DSVG, getTopicVisual, registerTopicVisuals, has: (id) => renderers.has(id) || renderers.has(aliases.get(id)) };
})();