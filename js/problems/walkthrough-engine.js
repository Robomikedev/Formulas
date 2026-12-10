window.ProblemWalkthroughs = (() => {
  const entries = new Map();
  const batches = new Map();

  function register(map, batchNum = null) {
    if (!map || typeof map !== 'object') return;
    Object.entries(map).forEach(([id, spec]) => {
      if (!id || !spec) return;
      const b = spec.batch !== undefined ? spec.batch : batchNum;
      const item = Object.assign({ id, analyzed: true, batch: b }, spec);
      entries.set(id, item);
      if (b !== null && b !== undefined) {
        const key = String(b);
        if (!batches.has(key)) batches.set(key, []);
        if (!batches.get(key).includes(id)) batches.get(key).push(id);
      }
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

  function escapeHtml(raw) {
    return String(raw ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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

    const shields = [];
    for (const m of inner.matchAll(/<rect\b([^>]*)\/?>/g)) {
      const a = m[1], fill = attr(a, 'fill') || '';
      if (fill === 'none' || fill.startsWith('url(')) continue;
      const x = parseFloat(attr(a, 'x') || '0'), y = parseFloat(attr(a, 'y') || '0');
      const w = parseFloat(attr(a, 'width') || '0'), h = parseFloat(attr(a, 'height') || '0');
      if (w > 20 && h > 16 && w <= 340 && h <= 120) shields.push({ kind: 'r', x1: x, y1: y, x2: x + w, y2: y + h });
    }
    for (const m of inner.matchAll(/<circle\b([^>]*)\/?>/g)) {
      const a = m[1], r = parseFloat(attr(a, 'r') || '0');
      if (r >= 10 && r <= 34) {
        shields.push({ kind: 'c', cx: parseFloat(attr(a, 'cx') || '0'), cy: parseFloat(attr(a, 'cy') || '0'), r });
      }
    }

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
    for (const m of inner.matchAll(/<polygon\b([^>]*)\/?>/g)) {
      const pts = (attr(m[1], 'points') || '').trim().split(/\s+/).map(q => q.split(',').map(Number));
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        if (a.length === 2 && b.length === 2) {
          segs.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], isArrow: false });
        }
      }
    }
    for (const m of inner.matchAll(/<path\b([^>]*)\/?>/g)) {
      const a = m[1], d = attr(a, 'd') || '', stroke = attr(a, 'stroke') || 'none';
      if (stroke === 'none') continue;
      const lin = [...d.matchAll(/[ML]\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/g)].map(q => [parseFloat(q[1]), parseFloat(q[2])]);
      for (let i = 1; i < lin.length; i++) {
        segs.push({ x1: lin[i - 1][0], y1: lin[i - 1][1], x2: lin[i][0], y2: lin[i][1], isArrow: false });
      }
    }

    const items = [];
    for (const m of inner.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1];
      const plain = m[2].replace(/&theta;/g, 'θ').replace(/&deg;/g, '°').replace(/&pi;/g, 'π').replace(/<[^>]+>/g, '').trim();
      const x = parseFloat(attr(attrs, 'x') || '0'), y = parseFloat(attr(attrs, 'y') || '0');
      const fsPx = parseFloat(attr(attrs, 'font-size') || '14'), anc = attr(attrs, 'text-anchor') || 'start';
      const lineCount = Math.max(1, parseInt(attr(attrs, 'data-lines') || '1', 10));
      const lineTexts = lineCount > 1
        ? [...m[2].matchAll(/<tspan\b[^>]*>([\s\S]*?)<\/tspan>/g)].map(t => t[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean)
        : [plain];
      const maxLineLen = Math.max(1, ...lineTexts.map(s => s.length));
      const w = Math.max(fsPx * 0.62, maxLineLen * fsPx * 0.56);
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
      if (candBox.x1 < 8 || candBox.x2 > 592 || candBox.y1 < 12 || candBox.y2 > 392) return 999;
      let count = 0;
      const pad = 3.5;
      for (const s of segs) {
        if (segHitsBox(s.x1, s.y1, s.x2, s.y2, candBox.x1 - pad, candBox.y1 - pad, candBox.x2 + pad, candBox.y2 + pad)) count++;
        if (s.isArrow && s.x2 >= candBox.x1 - 7 && s.x2 <= candBox.x2 + 7 && s.y2 >= candBox.y1 - 7 && s.y2 <= candBox.y2 + 7) count += 2;
      }
      for (let j = 0; j < items.length; j++) {
        if (j === selfIdx) continue;
        const o = items[j].b;
        if (Math.min(candBox.x2, o.x2) - Math.max(candBox.x1, o.x1) > -3 && Math.min(candBox.y2, o.y2) - Math.max(candBox.y1, o.y1) > -3) count += 3;
      }
      return count;
    };

    const DIRS = [
      [0, -1], [0, 1], [-1, 0], [1, 0],
      [0.707, -0.707], [-0.707, -0.707], [0.707, 0.707], [-0.707, 0.707],
      [0.38, -0.92], [-0.38, -0.92], [0.92, -0.38], [-0.92, -0.38],
      [0.38, 0.92], [-0.38, 0.92], [0.92, 0.38], [-0.92, 0.38]
    ];
    const RADII = [8, 14, 20, 28, 36, 46];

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

  function makeHelpers(uid, p) {
    const hid = `wtHatch-${uid}`;
    const hidSage = `wtHatchS-${uid}`;
    const wrap = (inner, vb = '0 0 600 400') => `
      <svg viewBox="${vb}" class="w-full h-full max-w-full max-h-full" role="img" aria-label="${uid} visual">
        <defs>
          <pattern id="${hid}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="10" fill="${p.accentSoft}"/>
            <line x1="0" y1="0" x2="0" y2="10" stroke="${p.accent}" stroke-opacity="0.28" stroke-width="1.5"/>
          </pattern>
          <pattern id="${hidSage}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <rect width="10" height="10" fill="${p.sageSoft}"/>
            <line x1="0" y1="0" x2="0" y2="10" stroke="${p.sage}" stroke-opacity="0.30" stroke-width="1.5"/>
          </pattern>
          <marker id="wtArr-${uid}-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.accent}"/>
          </marker>
          <marker id="wtArr-${uid}-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.sage}"/>
          </marker>
          <marker id="wtArr-${uid}-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.ochre}"/>
          </marker>
          <marker id="wtArr-${uid}-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.stroke}"/>
          </marker>
        </defs>
        ${resolveSvgCollisions(inner, p)}
      </svg>`;

    const SUP_MAP = {
      '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−','ⁿ':'n'
    };
    const SUB_MAP = {
      '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₐ':'a','ₓ':'x','ᵢ':'i','ₙ':'n'
    };
    const supSpan = (s) => `<tspan baseline-shift="super" font-size="72%">${s}</tspan>`;
    const subSpan = (s) => `<tspan baseline-shift="sub" font-size="72%">${s}</tspan>`;

    const fmtMath = (raw) => {
      let s = String(raw ?? '');
      s = s.replace(/\^\{([^}]+)\}/g, (_, g) => supSpan(g));
      s = s.replace(/\^([A-Za-z0-9+\-−]+)/g, (_, g) => supSpan(g));
      s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+/g, (r) => supSpan([...r].map(c => SUP_MAP[c] || c).join('')));
      s = s.replace(/_\{([^}]+)\}/g, (_, g) => subSpan(g));
      s = s.replace(/(?<=[A-Za-z0-9)\u0370-\u03FF])_([A-Za-z0-9]+)/g, (_, g) => subSpan(g));
      s = s.replace(/[₀₁₂₃₄₅₆₇₈₉ₐₓᵢₙ]+/g, (r) => subSpan([...r].map(c => SUB_MAP[c] || c).join('')));
      return s;
    };

    const visibleLen = (raw) => String(raw ?? '').replace(/<[^>]+>/g, '').replace(/[\^_{}]/g, '').length;

    const renderLines = (x, y, raw, size, attrs) => {
      const parts = String(raw ?? '').split(/\s+\|\s+/);
      if (parts.length <= 1) return `<text x="${x}" y="${y}" ${attrs}>${fmtMath(raw)}</text>`;
      const lh = Math.round(size * 1.32);
      const totalH = (parts.length - 1) * lh;
      const startY = Math.max(18, Math.min(388 - totalH, y - totalH / 2));
      const body = parts.map((pt, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : lh}">${fmtMath(pt)}</tspan>`).join('');
      return `<text x="${x}" y="${startY.toFixed(1)}" data-lines="${parts.length}" ${attrs}>${body}</text>`;
    };

    const txt = (x, y, text, color = p.stroke, size = 14.5, anchor = 'middle', weight = 700) =>
      renderLines(x, y, text, size, `fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="Space Grotesk, sans-serif"`);

    const mono = (x, y, text, color = p.muted, size = 12.5, anchor = 'middle', weight = 700) =>
      renderLines(x, y, text, size, `fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace"`);

    const math = (x, y, text, color = p.stroke, size = 16, anchor = 'middle') =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="700" text-anchor="${anchor}" font-family="JetBrains Mono, monospace">${fmtMath(text)}</text>`;

    const dot = (x, y, color = p.accent, r = 4.5) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${p.surface}" stroke-width="1.5"/>`;

    const box = (x, y, w, h, label, opts = {}) => {
      const sz = opts.size || 13.5;
      const minW = Math.max(w, Math.ceil(visibleLen(label) * sz * 0.62) + 28, opts.sub ? Math.ceil(visibleLen(opts.sub) * 11 * 0.65) + 24 : 0);
      const minH = Math.max(h, opts.sub ? 58 : 42);
      const rx = x - (minW - w) / 2, ry = y - (minH - h) / 2;
      const cx = rx + minW / 2;
      const ty = opts.sub ? ry + minH / 2 - 4 : ry + minH / 2 + 5;
      const sub = opts.sub ? mono(cx, ry + minH / 2 + 15, opts.sub, p.muted, 11) : '';
      return `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${minW.toFixed(1)}" height="${minH.toFixed(1)}" rx="9" fill="${opts.fill || p.well}" stroke="${opts.border || p.stroke}" stroke-width="1.7"/>`
        + txt(cx, ty, label, opts.color || p.stroke, sz) + sub;
    };

    const pill = (cx, cy, text, opts = {}) => {
      const sz = opts.size || 12.5;
      const parts = String(text ?? '').split(/\s+\|\s+/);
      const maxLen = Math.max(...parts.map(visibleLen));
      const lh = Math.round(sz * 1.32);
      const w = Math.max(opts.minW || 0, Math.ceil(maxLen * sz * 0.64) + 24);
      const h = Math.max(opts.h || 28, parts.length > 1 ? parts.length * lh + 12 : 28);
      const safeCy = Math.max(h / 2 + 8, Math.min(392 - h / 2, cy));
      return `<rect x="${(cx - w / 2).toFixed(1)}" y="${(safeCy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="7" fill="${opts.fill || p.well}" stroke="${opts.border || p.grid}" stroke-width="1.5"/>`
        + mono(cx, safeCy + 4.5, text, opts.color || p.stroke, sz);
    };

    const arrow = (x1, y1, x2, y2, kind = 'k', width = 2.2, dashed = false) => {
      const col = kind === 'a' ? p.accent : kind === 's' ? p.sage : kind === 'o' ? p.ochre : p.stroke;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${width}" ${dashed ? 'stroke-dasharray="6 5"' : ''} marker-end="url(#wtArr-${uid}-${kind})"/>`;
    };

    const dimLine = (x1, y1, x2, y2, label, opts = {}) => {
      const kind = opts.kind || 'a';
      const col = kind === 'a' ? p.accent : kind === 's' ? p.sage : kind === 'o' ? p.ochre : p.stroke;
      const mx = (x1 + x2) / 2 + (opts.ox || 0);
      const my = (y1 + y2) / 2 + (opts.oy || -10);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="1.7" ${opts.dashed ? 'stroke-dasharray="5 4"' : ''} marker-start="url(#wtArr-${uid}-${kind})" marker-end="url(#wtArr-${uid}-${kind})"/>`
        + (label ? pill(mx, my, label, { fill: p.surface, border: col, color: col, size: 11.5, h: 24 }) : '');
    };

    const axes = (ox, oy, x1, x2, y1, y2, lx = 'x', ly = 'y') =>
      `<line x1="${x1}" y1="${oy}" x2="${x2}" y2="${oy}" stroke="${p.muted}" stroke-width="1.6"/>
       <line x1="${ox}" y1="${y1}" x2="${ox}" y2="${y2}" stroke="${p.muted}" stroke-width="1.6"/>`
      + math(x2 - 4, oy - 10, lx, p.muted, 13.5, 'end')
      + math(ox + 12, y1 + 12, ly, p.muted, 13.5, 'start');

    const curve = (fn, t0, t1, steps, sx, sy, col = p.accent, w = 2.6, dashed = false) => {
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const t = t0 + (t1 - t0) * (i / steps);
        const [x, y] = fn(t);
        d += (i === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(y).toFixed(1) + ' ';
      }
      return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${dashed ? 'stroke-dasharray="6 5"' : ''}/>`;
    };

    const shadedArea = (fnTop, fnBot, t0, t1, steps, sx, sy, fillUrl = `url(#${hid})`) => {
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const t = t0 + (t1 - t0) * (i / steps);
        const [x, y] = fnTop(t);
        d += (i === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(y).toFixed(1) + ' ';
      }
      for (let i = steps; i >= 0; i--) {
        const t = t0 + (t1 - t0) * (i / steps);
        const [x, y] = fnBot(t);
        d += 'L' + sx(x).toFixed(1) + ',' + sy(y).toFixed(1) + ' ';
      }
      return `<path d="${d} Z" fill="${fillUrl}" stroke="none"/>`;
    };

    const barChart = (items, opts = {}) => {
      const x0 = opts.x || 70, y0 = opts.y || 315, W = opts.w || 460, H = opts.h || 210;
      const maxVal = opts.max || Math.max(1, ...items.map(it => Number(it.value) || 0));
      const gap = 18;
      const bw = Math.min(72, (W - gap * (items.length + 1)) / Math.max(1, items.length));
      const totalW = items.length * bw + (items.length - 1) * gap;
      const startX = x0 + (W - totalW) / 2;
      let out = `<line x1="${x0}" y1="${y0}" x2="${x0 + W}" y2="${y0}" stroke="${p.stroke}" stroke-width="1.8"/>`;
      items.forEach((it, i) => {
        const bh = Math.max(4, ((Number(it.value) || 0) / maxVal) * H);
        const bx = startX + i * (bw + gap);
        const by = y0 - bh;
        const col = it.highlight ? p.accent : (it.color || p.sage);
        const fill = it.highlight ? p.accentSoft : p.sageSoft;
        out += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="6" fill="${fill}" stroke="${col}" stroke-width="2"/>`;
        if (it.display !== undefined || it.value !== undefined) {
          out += mono(bx + bw / 2, by - 10, String(it.display !== undefined ? it.display : it.value), col, 12);
        }
        out += txt(bx + bw / 2, y0 + 20, it.label || '', p.stroke, 12);
      });
      return out;
    };

    const numberLine = (ticks, opts = {}) => {
      const y = opts.y || 210, xL = opts.xL || 70, xR = opts.xR || 530;
      let out = `<line x1="${xL}" y1="${y}" x2="${xR}" y2="${y}" stroke="${p.stroke}" stroke-width="2.2"/>`;
      (opts.spans || []).forEach(sp => {
        const xa = xL + sp.from * (xR - xL), xb = xL + sp.to * (xR - xL);
        const col = sp.color || p.accent;
        out += `<line x1="${xa.toFixed(1)}" y1="${y}" x2="${xb.toFixed(1)}" y2="${y}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`;
        if (sp.label) out += pill((xa + xb) / 2, y - 34, sp.label, { fill: p.surface, border: col, color: col, size: 11.5, h: 24 });
      });
      (ticks || []).forEach(tk => {
        const x = xL + tk.frac * (xR - xL);
        const col = tk.highlight ? p.accent : p.stroke;
        out += `<line x1="${x.toFixed(1)}" y1="${y - 8}" x2="${x.toFixed(1)}" y2="${y + 8}" stroke="${col}" stroke-width="2"/>`;
        if (tk.dot) out += `<circle cx="${x.toFixed(1)}" cy="${y}" r="5.5" fill="${tk.open ? p.surface : col}" stroke="${col}" stroke-width="2.2"/>`;
        if (tk.label) out += mono(x, y + 26, tk.label, col, 12);
        if (tk.above) out += txt(x, y - 22, tk.above, col, 12);
      });
      return out;
    };

    const cashFlow = (cfg) => {
      const y0 = 205, xL = 78, xR = 522;
      let inner = `<line x1="${xL}" y1="${y0}" x2="${xR}" y2="${y0}" stroke="${p.stroke}" stroke-width="2.2"/>`;
      (cfg.ticks || []).forEach(([frac, lbl, pos = 'below']) => {
        const x = xL + frac * (xR - xL);
        inner += `<line x1="${x.toFixed(1)}" y1="${y0 - 5}" x2="${x.toFixed(1)}" y2="${y0 + 5}" stroke="${p.stroke}" stroke-width="1.6"/>`;
        if (lbl) inner += mono(x, pos === 'above' ? y0 - 14 : y0 + 20, lbl, p.muted, 11.5);
      });
      (cfg.arrows || []).forEach(({ frac, dir, len, label, color = 'k', sub, dashed = false }) => {
        const x = xL + frac * (xR - xL);
        const y2 = dir === 'up' ? y0 - len : y0 + len;
        const k = color === 's' ? 's' : color === 'a' ? 'a' : color === 'o' ? 'o' : 'k';
        const col = k === 'a' ? p.accent : k === 's' ? p.sage : k === 'o' ? p.ochre : p.stroke;
        inner += arrow(x, y0, x, y2, k, 2.4, dashed);
        if (label) inner += txt(x, dir === 'up' ? y2 - 12 : y2 + 19, label, col, 13);
        if (sub) inner += mono(x, dir === 'up' ? y2 - 28 : y2 + 35, sub, p.muted, 11);
      });
      if (cfg.note) inner += pill(300, 360, cfg.note, { fill: p.well, border: p.grid, color: p.stroke, size: 11.5, h: 26 });
      return inner;
    };

    const rightAngle = (vx, vy, dx1, dy1, dx2, dy2, size = 14, col = p.stroke) => {
      const l1 = Math.hypot(dx1, dy1) || 1, l2 = Math.hypot(dx2, dy2) || 1;
      const ux = (dx1 / l1) * size, uy = (dy1 / l1) * size;
      const wx = (dx2 / l2) * size, wy = (dy2 / l2) * size;
      return `<polyline points="${(vx + ux).toFixed(1)},${(vy + uy).toFixed(1)} ${(vx + ux + wx).toFixed(1)},${(vy + uy + wy).toFixed(1)} ${(vx + wx).toFixed(1)},${(vy + wy).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.6"/>`;
    };

    return {
      hid, hidSage, wrap, txt, mono, math, dot, box, pill,
      arrow, dimLine, axes, curve, shadedArea, barChart, numberLine, cashFlow, rightAngle
    };
  }

  function renderVisual(specOrFn, uid, dark = false) {
    if (!specOrFn) return null;
    const p = makePalette(dark);
    const h = makeHelpers(uid, p);
    const res = typeof specOrFn === 'function' ? specOrFn(p, h) : specOrFn;
    if (!res) return null;
    if (typeof res === 'string') return { svg: res, table: null };
    return {
      svg: typeof res.svg === 'string' ? res.svg : null,
      table: res.table || null
    };
  }

  function formatInlineMarkdown(escaped) {
    return escaped
      .replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(?<![A-Za-z0-9*])\*([^\s*](?:[^*]*?[^\s*])?)\*(?![A-Za-z0-9*])/g, '<em>$1</em>')
      .replace(/`([^`]+?)`/g, '<code class="font-mono text-[0.92em]">$1</code>');
  }

  function renderInlineMathText(raw) {
    const str = String(raw ?? '');
    const mathSlots = [];
    const tokenized = str.replace(/\$([^$]+)\$/g, (_, tex) => {
      let rendered;
      if (window.katex && typeof window.katex.renderToString === 'function') {
        try {
          rendered = window.katex.renderToString(tex, { displayMode: false, throwOnError: false });
        } catch (e) {
          rendered = escapeHtml(tex);
        }
      } else {
        rendered = `<span class="font-mono">${escapeHtml(tex)}</span>`;
      }
      const idx = mathSlots.length;
      mathSlots.push(rendered);
      return `\u0000MATH${idx}\u0000`;
    });

    const formatted = formatInlineMarkdown(escapeHtml(tokenized));
    if (!mathSlots.length) return formatted;
    return formatted.replace(/\u0000MATH(\d+)\u0000/g, (_, i) => mathSlots[Number(i)] || '');
  }

  function renderTableHtml(table) {
    if (!table || !Array.isArray(table.rows)) return '';
    const headers = Array.isArray(table.headers) ? table.headers : [];
    const hlRow = Number.isInteger(table.highlightRow) ? table.highlightRow : -1;
    const hlCol = Number.isInteger(table.highlightCol) ? table.highlightCol : -1;

    const headHtml = headers.length
      ? `<thead><tr>${headers.map((h, ci) => `<th class="${ci === hlCol ? 'is-hl-col' : ''}">${renderInlineMathText(h)}</th>`).join('')}</tr></thead>`
      : '';
    const bodyHtml = `<tbody>${table.rows.map((row, ri) => {
      const cells = Array.isArray(row) ? row : [row];
      return `<tr class="${ri === hlRow ? 'is-hl-row' : ''}">${cells.map((cell, ci) => `<td class="${ci === hlCol ? 'is-hl-col' : ''}">${renderInlineMathText(cell)}</td>`).join('')}</tr>`;
    }).join('')}</tbody>`;
    const capHtml = table.caption ? `<p class="wt-table-caption">${renderInlineMathText(table.caption)}</p>` : '';

    return `<div class="wt-table-wrap">${capHtml}<table class="wt-table">${headHtml}${bodyHtml}</table></div>`;
  }

  return {
    register,
    get: (id) => entries.get(id) || null,
    has: (id) => entries.has(id),
    getAll: () => [...entries.values()],
    getAnalyzedIds: () => [...entries.keys()].sort(),
    getBatches: () => Object.fromEntries([...batches.entries()]),
    renderVisual,
    renderTableHtml,
    renderInlineMathText,
    escapeHtml
  };
})();