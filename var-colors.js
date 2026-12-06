window.VarColors = (() => {
  const PALETTES = {
    light: {
      c1: '#2563EB', // Royal Blue
      c2: '#059669', // Emerald
      c3: '#D97706', // Amber
      c4: '#7C3AED'  // Violet
    },
    dark: {
      c1: '#60A5FA', // Soft Sky Blue
      c2: '#34D399', // Soft Mint
      c3: '#FBBF24', // Soft Amber
      c4: '#C084FC'  // Soft Lavender
    }
  };

  // Explicit 1-to-1 variable-to-color-slot mapping per slide
  const SLIDE_MAPS = {
    // 2D Geometry
    'triangle-area':        { b: 'c1', h: 'c2' },
        'heron':                { a: 'c1', b: 'c2', c: 'c3', s: 'c4' },
    'triangle-semiperimeter':{ a: 'c1', b: 'c2', c: 'c3', s: 'c4' },
    'triangle-sas':         { a: 'c1', b: 'c2', 'θ': 'c3' },
    'equilateral-triangle': { a: 'c1', h: 'c2' },
    'pythagorean':          { a: 'c1', b: 'c2', c: 'c3' },
    'rectangle':            { l: 'c1', w: 'c2', d: 'c3' },
    'square':               { s: 'c1', d: 'c2' },
    'parallelogram':        { b: 'c1', h: 'c2' },
    'trapezoid':            { a: 'c1', b: 'c2', h: 'c3' },
    'rhombus':              { d_1: 'c1', d_2: 'c2' },
    'regular-polygon':      { P: 'c1', a: 'c2', n: 'c3', s: 'c4' },
    'circle-area':          { r: 'c1', d: 'c1' },
    'circle-circumference': { C: 'c2', r: 'c1', d: 'c1' },
    'arc-length':           { s: 'c3', r: 'c1', 'θ': 'c2' },
    'circular-sector':      { r: 'c1', 'θ': 'c2', s: 'c3' },
    'circular-segment':     { r: 'c1', 'θ': 'c2' },
    'annulus':              { R: 'c1', r: 'c2', D: 'c1', d: 'c2' },
    'ellipse':              { a: 'c1', b: 'c2' },

    // 3D Solid Mensuration
    'cube-vol':             { a: 'c1', d: 'c2' },
    'cube-sa':              { a: 'c1' },
    'rect-prism-vol':       { l: 'c1', w: 'c2', h: 'c3', d: 'c4' },
    'rect-prism-sa':        { l: 'c1', w: 'c2', h: 'c3' },
    'right-prism-vol':      { B: 'c1', h: 'c2' },
    'cylinder-vol':         { r: 'c1', h: 'c2', d: 'c1' },
    'cylinder-sa':          { r: 'c1', h: 'c2' },
    'pyramid-vol':          { B: 'c1', h: 'c2', P: 'c3', l: 'c4' },
    'cone-vol':             { r: 'c1', h: 'c2', d: 'c1' },
        'cone-sa':              { r: 'c1', l: 'c3' },
    'cone-slant-height':    { r: 'c1', h: 'c2', l: 'c3' },
    'frustum-cone-vol':     { R: 'c1', r: 'c2', h: 'c3', l: 'c4' },
    'frustum-pyramid-vol':  { B_1: 'c1', B_2: 'c2', h: 'c3', P_1: 'c1', P_2: 'c2', l: 'c4' },
    'sphere-vol':           { r: 'c1', d: 'c1' },
    'sphere-sa':            { r: 'c1', d: 'c1' },
    'spherical-cap-vol':    { R: 'c1', h: 'c2', a: 'c3' },
    'torus-vol':            { R: 'c1', r: 'c2' },
    'ellipsoid-vol':        { a: 'c1', b: 'c2', c: 'c3' },
    'prismoidal':           { A_1: 'c1', A_m: 'c2', A_2: 'c3', L: 'c4' }
  };

  let enabled = true;

  function load() {
    try {
      const saved = localStorage.getItem('formulas-color-match');
      if (saved === 'off') enabled = false;
    } catch (e) {}
  }

  function save() {
    try {
      localStorage.setItem('formulas-color-match', enabled ? 'on' : 'off');
    } catch (e) {}
  }

  function isEnabled() {
    return enabled;
  }

  function toggle() {
    enabled = !enabled;
    save();
    return enabled;
  }

  function registerSlideMap(slideId, map) {
    SLIDE_MAPS[slideId] = map;
  }

  function normalizeKey(raw) {
    return String(raw || '')
      .replace(/&theta;/g, 'θ')
      .replace(/&deg;/g, '')
      .replace(/°/g, '')
      .replace(/<sub>(.*?)<\/sub>/gi, '_$1')
      .replace(/<[^>]+>/g, '')
      .trim();
  }

  function getColor(slideId, varKey, fallbackColor = null) {
    const dark = document.documentElement.classList.contains('dark');
    const neutral = fallbackColor || (dark ? '#D4D4D4' : '#3730A3');
    if (!enabled) return neutral;
    const map = SLIDE_MAPS[slideId];
    if (!map) return neutral;
    const slot = map[normalizeKey(varKey)];
    if (!slot) return neutral;
    return (dark ? PALETTES.dark : PALETTES.light)[slot] || neutral;
  }

  function hasMappedColor(slideId, varKey) {
    if (!enabled) return false;
    const map = SLIDE_MAPS[slideId];
    return !!(map && map[normalizeKey(varKey)]);
  }

  function colorizeKaTeX(containerEl, slideId) {
    const katexHtml = containerEl.querySelector('.katex-html');
    if (!katexHtml) return false;

    const map = SLIDE_MAPS[slideId];
    if (!enabled || !map) return true;

    const coloredNodes = new WeakSet();

    // 1. Pass 1: Match subscripted variables (e.g., d_1, B_1, A_m)
    katexHtml.querySelectorAll('.mord').forEach((mord) => {
      if (mord.children.length !== 2) return;
      const first = mord.children[0];
      const second = mord.children[1];
      if (!first.classList.contains('mathnormal') || !second.classList.contains('msupsub')) return;

      const base = first.textContent.trim();
      const sub = second.textContent.trim();
      const key = `${base}_${sub}`;
      if (map[key]) {
        const col = getColor(slideId, key);
        mord.style.color = col;
        coloredNodes.add(first);
        mord.querySelectorAll('.mathnormal').forEach((n) => coloredNodes.add(n));
      }
    });

    // 2. Pass 2: Match single variables (e.g., b, h, r, R, θ)
    katexHtml.querySelectorAll('.mathnormal').forEach((node) => {
      if (coloredNodes.has(node)) return;
      const key = node.textContent.trim();
      if (map[key]) {
        node.style.color = getColor(slideId, key);
      }
    });

    return true;
  }

  function colorizeFallback(containerEl, slideId) {
    const fallback = containerEl.querySelector('.math-fallback');
    if (!fallback) return;
    const map = SLIDE_MAPS[slideId];
    if (!enabled || !map) return;

    fallback.querySelectorAll('.math-var').forEach((span) => {
      const next = span.nextElementSibling;
      const text = span.textContent.trim();

      if (next && next.classList.contains('math-sub')) {
        const key = `${text}_${next.textContent.trim()}`;
        if (map[key]) {
          const col = getColor(slideId, key);
          span.style.color = col;
          next.style.color = col;
          return;
        }
      }

      if (text.length === 1 && map[text]) {
        span.style.color = getColor(slideId, text);
      } else if (text.length > 1) {
        const chars = Array.from(text);
        if (chars.some((ch) => map[ch])) {
          span.innerHTML = chars
            .map((ch) => map[ch]
              ? `<span style="color:${getColor(slideId, ch)}">${ch}</span>`
              : ch)
            .join('');
        }
      }
    });
  }

  function colorizeFormula(containerEl, slideId) {
    if (!containerEl || !slideId) return;
    if (!colorizeKaTeX(containerEl, slideId)) {
      colorizeFallback(containerEl, slideId);
    }
  }

  function formatLegendSymbol(symHtml, slideId) {
    const parts = symHtml.split(',').map((p) => p.trim());
    return parts.map((part) => {
      const key = normalizeKey(part);
      if (hasMappedColor(slideId, key)) {
        const col = getColor(slideId, key);
        return `<span class="inline-flex items-center gap-1" style="color:${col}"><span class="var-dot" style="background-color:${col}"></span><span>${part}</span></span>`;
      }
      return `<span>${part}</span>`;
    }).join('<span class="nb-muted mr-1">,</span>');
  }

  return {
    load,
    isEnabled,
    toggle,
    registerSlideMap,
    getColor,
    hasMappedColor,
    colorizeFormula,
    formatLegendSymbol
  };
})();