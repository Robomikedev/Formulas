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
        ${inner}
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

    const looksLikeMath = (raw) => {
      const s = String(raw ?? '').trim();
      if (!s) return false;
      if (/[\^_√∫∂ΣΔπθωαφ]|d\/dx|d\/dt|sin|cos|tan|sec|cot|csc|ln|log/.test(s)) return true;
      if (/^[a-zA-Z0-9\s+\-−×·/=<>≤≥|()ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖʳˢᵗᵘᵛʷˣʸᶻ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉ₙₘᵢⱼₓᵧ]+$/.test(s) && s.length <= 22 && !/^[A-Z][a-z]{3,}/.test(s)) {
        return true;
      }
      return false;
    };

    const halo = `paint-order="stroke" stroke="${p.surface}" stroke-width="4" stroke-linejoin="round"`;

    const txt = (x, y, text, color = p.stroke, size = 15, anchor = 'middle', weight = 700) => {
      const formatted = formatSvgMath(text);
      const isMath = looksLikeMath(text);
      const family = isMath ? '"STIX Two Text", "Cambria Math", Georgia, serif' : 'Space Grotesk, sans-serif';
      const fSize = isMath ? Math.round(size * 1.14) : size;
      return `<text x="${x}" y="${y}" fill="${color}" font-size="${fSize}" font-weight="${weight}" text-anchor="${anchor}" font-family='${family}' ${halo}>${formatted}</text>`;
    };

    const mono = (x, y, text, color = p.muted, size = 12.5, anchor = 'middle', weight = 700) => {
      const formatted = formatSvgMath(text);
      return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace" ${halo}>${formatted}</text>`;
    };

    const math = (x, y, text, color = p.stroke, size = 21, anchor = 'middle') =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" class="svg-label" ${halo}>${formatSvgMath(text)}</text>`;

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
      const w = Math.max(opts.minW || 0, Math.ceil(visibleLen(text) * sz * 0.64) + 28);
      const h = opts.h || 30;
      return `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="8" fill="${opts.fill || p.well}" stroke="${opts.border || p.grid}" stroke-width="1.5"/>`
        + mono(cx, cy + 4.5, text, opts.color || p.stroke, sz);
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