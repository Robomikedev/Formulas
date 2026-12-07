window.VarColors = (() => {
  const PALETTE_LIGHT = {
    c1: '#D45432', // Primary dimension (Terracotta)
    c2: '#2B7A57', // Secondary / height (Sage)
    c3: '#5E5C56', // Tertiary (Warm Graphite)
    c4: '#B87B14'  // Angle / accent (Ochre)
  };

  const PALETTE_DARK = {
    c1: '#E87452', // Primary dimension (Soft Coral)
    c2: '#5AC18E', // Secondary / height (Soft Sage)
    c3: '#A8A8A8', // Tertiary (Neutral Graphite)
    c4: '#E6B14A'  // Angle / accent (Soft Ochre)
  };

  const SLIDE_MAP = {
    'triangle-area':          { b: 'c1', h: 'c2' },
    'heron':                  { a: 'c1', b: 'c2', c: 'c3', s: 'c1' },
    'triangle-semiperimeter': { a: 'c1', b: 'c2', c: 'c3', s: 'c1' },
    'triangle-sas':           { a: 'c1', b: 'c2', 'θ': 'c3' },
    'equilateral-triangle':   { a: 'c1' },
    'pythagorean':            { a: 'c1', b: 'c2', c: 'c3' },
    'rectangle':              { l: 'c1', w: 'c2' },
    'square':                 { s: 'c1' },
    'parallelogram':          { b: 'c1', h: 'c2' },
    'trapezoid':              { a: 'c1', b: 'c1', h: 'c2' },
    'rhombus':                { d_1: 'c1', d_2: 'c2' },
    'regular-polygon':        { P: 'c1', a: 'c2' },
    'circle-area':            { r: 'c1' },
    'circle-circumference':   { C: 'c1', r: 'c2' },
    'arc-length':             { r: 'c1', 'θ': 'c2', s: 'c1' },
    'circular-sector':        { r: 'c1', 'θ': 'c2' },
    'circular-segment':       { r: 'c1', 'θ': 'c2' },
    'annulus':                { R: 'c1', r: 'c2' },
    'ellipse':                { a: 'c1', b: 'c2' },
    'cube-vol':               { a: 'c1' },
    'cube-sa':                { a: 'c1' },
    'rect-prism-vol':         { l: 'c1', w: 'c3', h: 'c2' },
    'rect-prism-sa':          { l: 'c1', w: 'c3', h: 'c2' },
    'right-prism-vol':        { B: 'c1', h: 'c2' },
    'cylinder-vol':           { r: 'c1', h: 'c2' },
    'cylinder-sa':            { r: 'c1', h: 'c2' },
    'pyramid-vol':            { B: 'c1', h: 'c2' },
    'cone-vol':               { r: 'c1', h: 'c2' },
    'cone-sa':                { r: 'c1', l: 'c2' },
    'cone-slant-height':      { r: 'c1', h: 'c2', l: 'c3' },
    'frustum-cone-vol':       { R: 'c1', r: 'c3', h: 'c2' },
    'frustum-pyramid-vol':    { B_1: 'c1', B_2: 'c3', h: 'c2' },
    'sphere-vol':             { r: 'c1' },
    'sphere-sa':              { r: 'c1' },
    'spherical-cap-vol':      { R: 'c1', h: 'c2' },
    'torus-vol':              { R: 'c1', r: 'c2' },
    'ellipsoid-vol':          { a: 'c1', b: 'c2', c: 'c3' },
    'prismoidal':             { L: 'c2', A_1: 'c1', A_m: 'c2', A_2: 'c3' }
  };

  function registerSlideMap(slideId, map) {
    if (slideId && map) SLIDE_MAP[slideId] = map;
  }

  function normKey(k) {
    if (!k) return '';
    return String(k)
      .trim()
      .replace(/&theta;/gi, 'θ')
      .replace(/&phi;/gi, 'φ')
      .replace(/<sub>\s*([^<]+?)\s*<\/sub>/gi, '_$1')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, '');
  }

  function getAccent() {
    const dark = document.documentElement.classList.contains('dark');
    return dark ? '#E87452' : '#D45432';
  }

  function hasMappedColor(slideId, varKey) {
    const m = SLIDE_MAP[slideId];
    return !!(m && m[normKey(varKey)]);
  }

  function getColor(slideId, varKey, fallback = null) {
    const dark = document.documentElement.classList.contains('dark');
    const pal = dark ? PALETTE_DARK : PALETTE_LIGHT;
    const m = SLIDE_MAP[slideId];
    const slot = m ? m[normKey(varKey)] : null;
    if (slot && pal[slot]) return pal[slot];
    return fallback || getAccent();
  }

  function colorizeFormula() {}
  function formatLegendSymbol(sym) { return sym; }

  return {
    load: () => false,
    isEnabled: () => false,
    toggle: () => false,
    registerSlideMap,
    hasMappedColor,
    getColor,
    colorizeFormula,
    formatLegendSymbol
  };
})();