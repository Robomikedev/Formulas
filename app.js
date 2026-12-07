/**
 * =========================================================================
 * 1. COMPLETE FORMULA DECK DATA (36 BASE + 12 EXTRA = 48 SLIDES)
 * =========================================================================
 */
const ALL_SLIDES = [
  // ==================== 2D PLANE GEOMETRY ====================
  {
    id: 'triangle-area',
    category: '2d',
    title: 'Area of a Triangle',
    latex: String.raw`A = \frac{1}{2}bh`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">bh</span>`,
    legend: [['b', 'base of the triangle'], ['h', 'perpendicular height (altitude)']]
  },
  {
    id: 'heron',
    category: '2d',
    title: "Heron's Formula (Triangle)",
    latex: String.raw`A = \sqrt{s(s-a)(s-b)(s-c)}`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body"><span class="math-var">s</span>(<span class="math-var">s</span>&minus;<span class="math-var">a</span>)(<span class="math-var">s</span>&minus;<span class="math-var">b</span>)(<span class="math-var">s</span>&minus;<span class="math-var">c</span>)</span></span>`,
    legend: [['a, b, c', 'lengths of the three sides'], ['s', 'semi-perimeter of the triangle']]
  },
  {
    id: 'triangle-semiperimeter',
    category: '2d',
    title: 'Semi-Perimeter of a Triangle',
    latex: String.raw`s = \frac{a + b + c}{2}`,
    fallbackHtml: `<span class="math-var">s</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">a</span>+<span class="math-var">b</span>+<span class="math-var">c</span></span><span class="den">2</span></span>`,
    legend: [['a, b, c', 'lengths of the three sides'], ['s', 'semi-perimeter (half the perimeter)']]
  },
  {
    id: 'triangle-sas',
    category: '2d',
    title: 'Triangle Area (SAS)',
    latex: String.raw`A = \frac{1}{2}ab\sin\theta`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">ab</span>&thinsp;sin&thinsp;<span class="math-var">&theta;</span>`,
    legend: [['a, b', 'lengths of two adjacent sides'], ['&theta;', 'included angle between sides a and b']]
  },
  {
    id: 'equilateral-triangle',
    category: '2d',
    title: 'Area of an Equilateral Triangle',
    latex: String.raw`A = \frac{\sqrt{3}}{4}a^2`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body">3</span></span></span><span class="den">4</span></span><span class="math-var">a</span><sup class="math-sup">2</sup>`,
    legend: [['a', 'length of each equal side']]
  },
  {
    id: 'pythagorean',
    category: '2d',
    title: 'Pythagorean Theorem',
    latex: String.raw`c^2 = a^2 + b^2`,
    fallbackHtml: `<span class="math-var">c</span><sup class="math-sup">2</sup><span class="math-op">=</span><span class="math-var">a</span><sup class="math-sup">2</sup><span class="math-op">+</span><span class="math-var">b</span><sup class="math-sup">2</sup>`,
    legend: [['a, b', 'lengths of the two legs'], ['c', 'length of the hypotenuse']]
  },
  {
    id: 'rectangle',
    category: '2d',
    title: 'Area of a Rectangle',
    latex: String.raw`A = lw`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-var">lw</span>`,
    legend: [['l', 'length of the rectangle'], ['w', 'width of the rectangle']]
  },
  {
    id: 'square',
    category: '2d',
    title: 'Area of a Square',
    latex: String.raw`A = s^2`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-var">s</span><sup class="math-sup">2</sup>`,
    legend: [['s', 'length of each equal side']]
  },
  {
    id: 'parallelogram',
    category: '2d',
    title: 'Area of a Parallelogram',
    latex: String.raw`A = bh`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-var">bh</span>`,
    legend: [['b', 'length of the base'], ['h', 'perpendicular height between bases']]
  },
  {
    id: 'trapezoid',
    category: '2d',
    title: 'Area of a Trapezoid',
    latex: String.raw`A = \frac{a + b}{2}h`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">a</span>+<span class="math-var">b</span></span><span class="den">2</span></span><span class="math-var">h</span>`,
    legend: [['a, b', 'lengths of the two parallel bases'], ['h', 'perpendicular height']]
  },
  {
    id: 'rhombus',
    category: '2d',
    title: 'Area of a Rhombus',
    latex: String.raw`A = \frac{1}{2}d_1 d_2`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">d</span><sub class="math-sub">1</sub><span class="math-var">d</span><sub class="math-sub">2</sub>`,
    legend: [['d<sub>1</sub>', 'length of the first diagonal'], ['d<sub>2</sub>', 'length of the second diagonal']]
  },
  {
    id: 'regular-polygon',
    category: '2d',
    title: 'Area of a Regular Polygon',
    latex: String.raw`A = \frac{1}{2}Pa`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">Pa</span>`,
    legend: [['P', 'total perimeter of the polygon'], ['a', 'apothem (center to midpoint of a side)']]
  },
  {
    id: 'circle-area',
    category: '2d',
    title: 'Area of a Circle',
    latex: String.raw`A = \pi r^2`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span>&pi;<span class="math-var">r</span><sup class="math-sup">2</sup>`,
    legend: [['r', 'radius of the circle'], ['&pi;', 'mathematical constant (&approx; 3.14159)']]
  },
  {
    id: 'circle-circumference',
    category: '2d',
    title: 'Circumference of a Circle',
    latex: String.raw`C = 2\pi r`,
    fallbackHtml: `<span class="math-var">C</span><span class="math-op">=</span>2&pi;<span class="math-var">r</span>`,
    legend: [['C', 'circumference (perimeter) of the circle'], ['r', 'radius of the circle']]
  },
  {
    id: 'arc-length',
    category: '2d',
    title: 'Arc Length of a Circle',
    latex: String.raw`s = r\theta`,
    fallbackHtml: `<span class="math-var">s</span><span class="math-op">=</span><span class="math-var">r&theta;</span>`,
    legend: [['s', 'length of the circular arc'], ['r', 'radius of the circle'], ['&theta;', 'central angle in radians']]
  },
  {
    id: 'circular-sector',
    category: '2d',
    title: 'Area of a Circular Sector',
    latex: String.raw`A = \frac{1}{2}r^2\theta`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">r</span><sup class="math-sup">2</sup><span class="math-var">&theta;</span>`,
    legend: [['r', 'radius of the circle'], ['&theta;', 'central angle in radians']]
  },
  {
    id: 'circular-segment',
    category: '2d',
    title: 'Area of a Circular Segment',
    latex: String.raw`A = \frac{1}{2}r^2(\theta - \sin\theta)`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">r</span><sup class="math-sup">2</sup>(<span class="math-var">&theta;</span>&minus;sin&thinsp;<span class="math-var">&theta;</span>)`,
    legend: [['r', 'radius of the circle'], ['&theta;', 'central angle in radians']]
  },
  {
    id: 'annulus',
    category: '2d',
    title: 'Area of an Annulus',
    latex: String.raw`A = \pi(R^2 - r^2)`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span>&pi;(<span class="math-var">R</span><sup class="math-sup">2</sup>&minus;<span class="math-var">r</span><sup class="math-sup">2</sup>)`,
    legend: [['R', 'outer circle radius'], ['r', 'inner circle radius']]
  },
  {
    id: 'ellipse',
    category: '2d',
    title: 'Area of an Ellipse',
    latex: String.raw`A = \pi ab`,
    fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span>&pi;<span class="math-var">ab</span>`,
    legend: [['a', 'semi-major axis length'], ['b', 'semi-minor axis length']]
  },

  // ==================== 3D SOLID MENSURATION ====================
  {
    id: 'cube-vol',
    category: '3d',
    title: 'Volume of a Cube',
    latex: String.raw`V = a^3`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-var">a</span><sup class="math-sup">3</sup>`,
    legend: [['a', 'length of each edge of the cube']]
  },
  {
    id: 'cube-sa',
    category: '3d',
    title: 'Total Surface Area of a Cube',
    latex: String.raw`SA = 6a^2`,
    fallbackHtml: `<span class="math-var">SA</span><span class="math-op">=</span>6<span class="math-var">a</span><sup class="math-sup">2</sup>`,
    legend: [['a', 'length of each edge of the cube']]
  },
  {
    id: 'rect-prism-vol',
    category: '3d',
    title: 'Volume of a Rectangular Prism',
    latex: String.raw`V = lwh`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-var">lwh</span>`,
    legend: [['l', 'length'], ['w', 'width'], ['h', 'height']]
  },
  {
    id: 'rect-prism-sa',
    category: '3d',
    title: 'Surface Area of a Rectangular Prism',
    latex: String.raw`SA = 2(lw + lh + wh)`,
    fallbackHtml: `<span class="math-var">SA</span><span class="math-op">=</span>2(<span class="math-var">lw</span>+<span class="math-var">lh</span>+<span class="math-var">wh</span>)`,
    legend: [['l', 'length'], ['w', 'width'], ['h', 'height']]
  },
  {
    id: 'right-prism-vol',
    category: '3d',
    title: 'Volume of a Right Prism',
    latex: String.raw`V = Bh`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-var">Bh</span>`,
    legend: [['B', 'area of the polygonal base'], ['h', 'perpendicular height (altitude)']]
  },
  {
    id: 'cylinder-vol',
    category: '3d',
    title: 'Volume of a Right Circular Cylinder',
    latex: String.raw`V = \pi r^2 h`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span>&pi;<span class="math-var">r</span><sup class="math-sup">2</sup><span class="math-var">h</span>`,
    legend: [['r', 'radius of the circular base'], ['h', 'height of the cylinder']]
  },
  {
    id: 'cylinder-sa',
    category: '3d',
    title: 'Total Surface Area of a Cylinder',
    latex: String.raw`SA = 2\pi r(r + h)`,
    fallbackHtml: `<span class="math-var">SA</span><span class="math-op">=</span>2&pi;<span class="math-var">r</span>(<span class="math-var">r</span>+<span class="math-var">h</span>)`,
    legend: [['r', 'radius of the circular base'], ['h', 'height of the cylinder']]
  },
  {
    id: 'pyramid-vol',
    category: '3d',
    title: 'Volume of a Pyramid',
    latex: String.raw`V = \frac{1}{3}Bh`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">3</span></span><span class="math-var">Bh</span>`,
    legend: [['B', 'area of the base'], ['h', 'perpendicular height to the apex']]
  },
  {
    id: 'cone-vol',
    category: '3d',
    title: 'Volume of a Right Circular Cone',
    latex: String.raw`V = \frac{1}{3}\pi r^2 h`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">3</span></span>&pi;<span class="math-var">r</span><sup class="math-sup">2</sup><span class="math-var">h</span>`,
    legend: [['r', 'radius of the circular base'], ['h', 'perpendicular height']]
  },
  {
    id: 'cone-sa',
    category: '3d',
    title: 'Surface Area of a Right Circular Cone',
    latex: String.raw`SA = \pi r(r + l)`,
    fallbackHtml: `<span class="math-var">SA</span><span class="math-op">=</span>&pi;<span class="math-var">r</span>(<span class="math-var">r</span>+<span class="math-var">l</span>)`,
    legend: [['r', 'base radius'], ['l', 'slant height along the cone wall']]
  },
  {
    id: 'cone-slant-height',
    category: '3d',
    title: 'Slant Height of a Cone',
    latex: String.raw`l = \sqrt{r^2 + h^2}`,
    fallbackHtml: `<span class="math-var">l</span><span class="math-op">=</span><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body"><span class="math-var">r</span><sup class="math-sup">2</sup>+<span class="math-var">h</span><sup class="math-sup">2</sup></span></span>`,
    legend: [['l', 'slant height'], ['r', 'base radius'], ['h', 'perpendicular height']]
  },
  {
    id: 'frustum-cone-vol',
    category: '3d',
    title: 'Volume of a Frustum of a Cone',
    latex: String.raw`V = \frac{1}{3}\pi h(R^2 + Rr + r^2)`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">3</span></span>&pi;<span class="math-var">h</span>(<span class="math-var">R</span><sup class="math-sup">2</sup>+<span class="math-var">Rr</span>+<span class="math-var">r</span><sup class="math-sup">2</sup>)`,
    legend: [['R', 'lower (larger) base radius'], ['r', 'upper (smaller) base radius'], ['h', 'perpendicular height']]
  },
  {
    id: 'frustum-pyramid-vol',
    category: '3d',
    title: 'Volume of a Frustum of a Pyramid',
    latex: String.raw`V = \frac{1}{3}h\left(B_1 + B_2 + \sqrt{B_1 B_2}\right)`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">3</span></span><span class="math-var">h</span>(<span class="math-var">B</span><sub class="math-sub">1</sub>+<span class="math-var">B</span><sub class="math-sub">2</sub>+<span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body"><span class="math-var">B</span><sub class="math-sub">1</sub><span class="math-var">B</span><sub class="math-sub">2</sub></span></span>)`,
    legend: [['B<sub>1</sub>', 'area of the lower base'], ['B<sub>2</sub>', 'area of the upper base'], ['h', 'perpendicular height']]
  },
  {
    id: 'sphere-vol',
    category: '3d',
    title: 'Volume of a Sphere',
    latex: String.raw`V = \frac{4}{3}\pi r^3`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">4</span><span class="den">3</span></span>&pi;<span class="math-var">r</span><sup class="math-sup">3</sup>`,
    legend: [['r', 'radius of the sphere']]
  },
  {
    id: 'sphere-sa',
    category: '3d',
    title: 'Surface Area of a Sphere',
    latex: String.raw`SA = 4\pi r^2`,
    fallbackHtml: `<span class="math-var">SA</span><span class="math-op">=</span>4&pi;<span class="math-var">r</span><sup class="math-sup">2</sup>`,
    legend: [['r', 'radius of the sphere']]
  },
  {
    id: 'spherical-cap-vol',
    category: '3d',
    title: 'Volume of a Spherical Cap',
    latex: String.raw`V = \frac{1}{3}\pi h^2(3R - h)`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">3</span></span>&pi;<span class="math-var">h</span><sup class="math-sup">2</sup>(3<span class="math-var">R</span>&minus;<span class="math-var">h</span>)`,
    legend: [['R', 'radius of the full sphere'], ['h', 'height of the spherical cap']]
  },
  {
    id: 'torus-vol',
    category: '3d',
    title: 'Volume of a Torus',
    latex: String.raw`V = 2\pi^2 R r^2`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span>2&pi;<sup class="math-sup">2</sup><span class="math-var">Rr</span><sup class="math-sup">2</sup>`,
    legend: [['R', 'major radius (center to tube center)'], ['r', 'minor radius (radius of the tube)']]
  },
  {
    id: 'ellipsoid-vol',
    category: '3d',
    title: 'Volume of an Ellipsoid',
    latex: String.raw`V = \frac{4}{3}\pi abc`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">4</span><span class="den">3</span></span>&pi;<span class="math-var">abc</span>`,
    legend: [['a', 'semi-axis along x'], ['b', 'semi-axis along y'], ['c', 'semi-axis along z']]
  },
  {
    id: 'prismoidal',
    category: '3d',
    title: 'Prismoidal Formula',
    latex: String.raw`V = \frac{L}{6}(A_1 + 4A_m + A_2)`,
    fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">L</span></span><span class="den">6</span></span>(<span class="math-var">A</span><sub class="math-sub">1</sub>+4<span class="math-var">A</span><sub class="math-sub">m</sub>+<span class="math-var">A</span><sub class="math-sub">2</sub>)`,
    legend: [['L', 'perpendicular length / height'], ['A<sub>1</sub>, A<sub>2</sub>', 'areas of the two parallel end bases'], ['A<sub>m</sub>', 'area of the midsection']]
  }
];

if (window.ExtraSlides) {
  const first3dIdx = ALL_SLIDES.findIndex(s => s.category === '3d');
  if (first3dIdx >= 0 && Array.isArray(window.ExtraSlides.slides2D)) {
    ALL_SLIDES.splice(first3dIdx, 0, ...window.ExtraSlides.slides2D);
  }
  if (Array.isArray(window.ExtraSlides.slides3D)) {
    ALL_SLIDES.push(...window.ExtraSlides.slides3D);
  }
}

if (window.FormulaRegistry) {
  window.FormulaRegistry.registerFormulas(ALL_SLIDES);
  const enriched = window.FormulaRegistry.getFormulas();
  ALL_SLIDES.length = 0;
  ALL_SLIDES.push(...enriched);
}

/**
 * =========================================================================
 * 2. 2D VECTOR SVG DIAGRAM GENERATOR
 * =========================================================================
 */
let spotlightVars = new Set();

function normalizeVarKey(k) {
  if (!k) return '';
  return String(k)
    .trim()
    .replace(/&theta;/gi, 'θ')
    .replace(/&phi;/gi, 'φ')
    .replace(/&pi;/gi, 'π')
    .replace(/<sub>\s*([^<]+?)\s*<\/sub>/gi, '_$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, '');
}

function parseLegendKeys(rawSym) {
  return normalizeVarKey(rawSym)
    .split(',')
    .map(s => s.trim())
    .filter(s => s && s !== 'π');
}

function isVarSpotlighted(v) {
  return spotlightVars.size > 0 && spotlightVars.has(normalizeVarKey(v));
}

function getSpotlightColor(slideId, v, dark) {
  return dark ? '#E87452' : '#D45432';
}

function get2DSVG(id) {
  const dark = document.documentElement.classList.contains('dark');
  const meta = window.FormulaRegistry ? window.FormulaRegistry.getFormulaById(id) : null;
  const measure = (meta && meta.measure) ? meta.measure : 'area';

  const stroke = dark ? '#EDEDED' : '#181818';
  const accent = dark ? '#E87452' : '#D45432';
  const aux = dark ? '#757575' : '#7D7A72';
  const bgHole = dark ? '#1F1F1F' : '#FFFFFF';
  const labelColor = dark ? '#F0F0F0' : '#141414';

  const hatchId = `areaHatch-${id}`;
  const hatchStrongId = `areaHatchStrong-${id}`;
  const hatchBg = dark ? 'rgba(232, 116, 82, 0.10)' : 'rgba(212, 84, 50, 0.08)';
  const hatchLine = dark ? 'rgba(232, 116, 82, 0.24)' : 'rgba(212, 84, 50, 0.22)';
  const hatchStrongBg = dark ? 'rgba(232, 116, 82, 0.17)' : 'rgba(212, 84, 50, 0.14)';
  const hatchStrongLine = dark ? 'rgba(232, 116, 82, 0.34)' : 'rgba(212, 84, 50, 0.32)';

  const fill = measure === 'area'
    ? `url(#${hatchId})`
    : measure === 'perimeter'
      ? 'none'
      : (dark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(28, 28, 28, 0.025)');

  const fillHighlight = measure === 'area'
    ? `url(#${hatchStrongId})`
    : (dark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(67, 56, 202, 0.14)');

  const hasSpot = (typeof currentScreen === 'undefined' || currentScreen === 'slides') && spotlightVars.size > 0;
  const vc = (v, fb = accent) => {
    const baseCol = window.VarColors ? window.VarColors.getColor(id, v, fb) : fb;
    if (!hasSpot) return baseCol;
    if (isVarSpotlighted(v)) return getSpotlightColor(id, v, dark);
    return dark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(28, 28, 28, 0.16)';
  };

  const wrap = (inner) => `
    <svg viewBox="0 0 560 420" class="w-full h-full max-w-full max-h-full" role="img" aria-label="${id} diagram">
      <defs>
        <pattern id="${hatchId}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="${hatchBg}"/>
          <line x1="0" y1="0" x2="0" y2="10" stroke="${hatchLine}" stroke-width="1.6"/>
        </pattern>
        <pattern id="${hatchStrongId}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="${hatchStrongBg}"/>
          <line x1="0" y1="0" x2="0" y2="9" stroke="${hatchStrongLine}" stroke-width="2"/>
        </pattern>
      </defs>
      ${inner}
    </svg>`;

  const txt = (x, y, content, color = labelColor, size = 26, anchor = 'middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" class="svg-label">${content}</text>`;

  const subTxt = (x, y, base, sub, color = labelColor, size = 26) =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" class="svg-label">${base}<tspan dy="6" font-size="${Math.round(size * 0.62)}" class="svg-label-upright">${sub}</tspan></text>`;

  switch (id) {
    case 'triangle-area': {
      const cb = vc('b'), ch = vc('h');
      return wrap(`
        <polygon points="85,340 475,340 245,75" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="85" y1="340" x2="475" y2="340" stroke="${cb}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="245" y1="75" x2="245" y2="340" stroke="${ch}" stroke-width="2.6" stroke-dasharray="7 6"/>
        <polyline points="245,322 263,322 263,340" fill="none" stroke="${ch}" stroke-width="2"/>
        ${txt(266, 222, 'h', ch, 28, 'start')}
        ${txt(280, 378, 'b', cb, 28)}
      `);
    }

    case 'heron':
    case 'triangle-semiperimeter': {
      const ca = vc('a'), cb = vc('b'), cc = vc('c');
      return wrap(`
        <polygon points="90,340 470,340 215,80" fill="${fill}" stroke="none"/>
        <line x1="90" y1="340" x2="215" y2="80" stroke="${ca}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="215" y1="80" x2="470" y2="340" stroke="${cb}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="90" y1="340" x2="470" y2="340" stroke="${cc}" stroke-width="3.2" stroke-linecap="round"/>
        ${txt(132, 200, 'a', ca, 28)}
        ${txt(362, 195, 'b', cb, 28)}
        ${txt(280, 378, 'c', cc, 28)}
      `);
    }

    case 'triangle-sas': {
      const ca = vc('a'), cb = vc('b'), ct = vc('θ');
      return wrap(`
        <polygon points="95,340 465,340 265,85" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 95,340 L 152,340 A 57,57 0 0 0 130,295 Z" fill="${ct}" opacity="0.18"/>
        <path d="M 152,340 A 57,57 0 0 0 130,295" fill="none" stroke="${ct}" stroke-width="2.8"/>
        <line x1="95" y1="340" x2="265" y2="85" stroke="${ca}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="95" y1="340" x2="465" y2="340" stroke="${cb}" stroke-width="3.2" stroke-linecap="round"/>
        ${txt(165, 205, 'a', ca, 28)}
        ${txt(280, 378, 'b', cb, 28)}
        ${txt(168, 322, '&theta;', ct, 26)}
      `);
    }

    case 'equilateral-triangle': {
      const ca = vc('a');
      return wrap(`
        <polygon points="110,350 450,350 280,55.5" fill="${fill}" stroke="${ca}" stroke-width="2.8" stroke-linejoin="round"/>
        <line x1="186" y1="198" x2="202" y2="207" stroke="${ca}" stroke-width="2.4"/>
        <line x1="374" y1="198" x2="358" y2="207" stroke="${ca}" stroke-width="2.4"/>
        <line x1="280" y1="341" x2="280" y2="359" stroke="${ca}" stroke-width="2.4"/>
        ${txt(168, 200, 'a', ca, 28)}
        ${txt(392, 200, 'a', ca, 28)}
        ${txt(280, 388, 'a', ca, 28)}
      `);
    }

    case 'pythagorean': {
      const ca = vc('a'), cb = vc('b'), cc = vc('c');
      return wrap(`
        <polygon points="120,340 440,340 120,90" fill="${fill}" stroke="none"/>
        <polyline points="120,316 144,316 144,340" fill="none" stroke="${stroke}" stroke-width="2"/>
        <line x1="120" y1="90" x2="120" y2="340" stroke="${ca}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="120" y1="340" x2="440" y2="340" stroke="${cb}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="120" y1="90" x2="440" y2="340" stroke="${cc}" stroke-width="3.2" stroke-linecap="round"/>
        ${txt(92, 222, 'a', ca, 28)}
        ${txt(280, 376, 'b', cb, 28)}
        ${txt(302, 198, 'c', cc, 28)}
      `);
    }

    case 'rectangle': {
      const cl = vc('l'), cw = vc('w');
      return wrap(`
        <rect x="95" y="105" width="370" height="210" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <polyline points="95,295 115,295 115,315" fill="none" stroke="${aux}" stroke-width="1.8"/>
        <polyline points="445,315 445,295 465,295" fill="none" stroke="${aux}" stroke-width="1.8"/>
        <line x1="95" y1="315" x2="465" y2="315" stroke="${cl}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="465" y1="105" x2="465" y2="315" stroke="${cw}" stroke-width="3.4" stroke-linecap="round"/>
        ${txt(280, 355, 'l', cl, 28)}
        ${txt(492, 218, 'w', cw, 28)}
      `);
    }

    case 'square': {
      const cs = vc('s');
      return wrap(`
        <rect x="155" y="85" width="250" height="250" fill="${fill}" stroke="${cs}" stroke-width="2.8" stroke-linejoin="round"/>
        <polyline points="155,315 175,315 175,335" fill="none" stroke="${aux}" stroke-width="1.8"/>
        <line x1="280" y1="77" x2="280" y2="93" stroke="${cs}" stroke-width="2.2"/>
        <line x1="280" y1="327" x2="280" y2="343" stroke="${cs}" stroke-width="2.2"/>
        <line x1="147" y1="210" x2="163" y2="210" stroke="${cs}" stroke-width="2.2"/>
        <line x1="397" y1="210" x2="413" y2="210" stroke="${cs}" stroke-width="2.2"/>
        ${txt(280, 374, 's', cs, 28)}
        ${txt(432, 218, 's', cs, 28)}
      `);
    }

    case 'parallelogram': {
      const cb = vc('b'), ch = vc('h');
      return wrap(`
        <polygon points="85,325 395,325 475,105 165,105" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="85" y1="325" x2="395" y2="325" stroke="${cb}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="165" y1="105" x2="165" y2="325" stroke="${ch}" stroke-width="2.6" stroke-dasharray="7 6"/>
        <polyline points="165,307 183,307 183,325" fill="none" stroke="${ch}" stroke-width="2"/>
        ${txt(185, 224, 'h', ch, 28, 'start')}
        ${txt(240, 362, 'b', cb, 28)}
      `);
    }

    case 'trapezoid': {
      const ca = vc('a'), cb = vc('b'), ch = vc('h');
      return wrap(`
        <polygon points="90,330 470,330 390,105 180,105" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="180" y1="105" x2="390" y2="105" stroke="${ca}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="90" y1="330" x2="470" y2="330" stroke="${cb}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="180" y1="105" x2="180" y2="330" stroke="${ch}" stroke-width="2.6" stroke-dasharray="7 6"/>
        <polyline points="180,312 198,312 198,330" fill="none" stroke="${ch}" stroke-width="2"/>
        ${txt(285, 86, 'a', ca, 28)}
        ${txt(280, 368, 'b', cb, 28)}
        ${txt(200, 228, 'h', ch, 28, 'start')}
      `);
    }

    case 'rhombus': {
      const cd1 = vc('d_1'), cd2 = vc('d_2');
      return wrap(`
        <polygon points="280,55 465,210 280,365 95,210" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="95" y1="210" x2="465" y2="210" stroke="${cd1}" stroke-width="2.6" stroke-dasharray="7 6"/>
        <line x1="280" y1="55" x2="280" y2="365" stroke="${cd2}" stroke-width="2.6" stroke-dasharray="7 6"/>
        <polyline points="280,192 298,192 298,210" fill="none" stroke="${aux}" stroke-width="1.8"/>
        ${subTxt(372, 198, 'd', '1', cd1, 26)}
        ${subTxt(254, 140, 'd', '2', cd2, 26)}
      `);
    }

    case 'regular-polygon': {
      const cP = vc('P'), ca = vc('a');
      const cx = 280, cy = 210, R = 145;
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 3) * i - Math.PI / 6;
        pts.push(`${(cx + R * Math.cos(ang)).toFixed(1)},${(cy + R * Math.sin(ang)).toFixed(1)}`);
      }
      const a1 = Math.PI / 6, a2 = Math.PI / 2;
      const mx = cx + R * (Math.cos(a1) + Math.cos(a2)) / 2;
      const my = cy + R * (Math.sin(a1) + Math.sin(a2)) / 2;
      return wrap(`
        <polygon points="${pts.join(' ')}" fill="${fill}" stroke="${cP}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="${cx}" cy="${cy}" r="4" fill="${ca}"/>
        <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="${ca}" stroke-width="2.6" stroke-dasharray="6 5"/>
        ${txt(328, 256, 'a', ca, 26)}
        ${txt(444, 145, 'P', cP, 26)}
        <text x="444" y="166" fill="${aux}" font-size="13" text-anchor="middle" font-family="Inter, sans-serif">(perimeter)</text>
      `);
    }

    case 'circle-area': {
      const cr = vc('r');
      return wrap(`
        <circle cx="280" cy="210" r="145" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
        <circle cx="280" cy="210" r="4.2" fill="${cr}"/>
        <line x1="280" y1="210" x2="425" y2="210" stroke="${cr}" stroke-width="3" stroke-linecap="round"/>
        ${txt(352, 196, 'r', cr, 28)}
      `);
    }

    case 'circle-circumference': {
      const cC = vc('C'), cr = vc('r');
      return wrap(`
        <circle cx="280" cy="210" r="140" fill="${fill}" stroke="${cC}" stroke-width="4"/>
        <circle cx="280" cy="210" r="4.2" fill="${cr}"/>
        <line x1="280" y1="210" x2="420" y2="210" stroke="${cr}" stroke-width="2.6" stroke-dasharray="6 5"/>
        ${txt(350, 196, 'r', cr, 26)}
        ${txt(280, 52, 'C', cC, 28)}
      `);
    }

    case 'arc-length': {
      const cr = vc('r'), ct = vc('θ'), cs = vc('s');
      return wrap(`
        <circle cx="280" cy="215" r="142" fill="none" stroke="${aux}" stroke-width="1.8" stroke-dasharray="6 6" opacity="0.6"/>
        <line x1="280" y1="215" x2="422" y2="215" stroke="${cr}" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="280" y1="215" x2="365" y2="101" stroke="${cr}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M 422,215 A 142,142 0 0 0 365,101" fill="none" stroke="${cs}" stroke-width="4.8" stroke-linecap="round"/>
        <path d="M 326,215 A 46,46 0 0 0 307,178" fill="none" stroke="${ct}" stroke-width="2.6"/>
        <circle cx="280" cy="215" r="4" fill="${stroke}"/>
        ${txt(348, 240, 'r', cr, 26)}
        ${txt(334, 196, '&theta;', ct, 24)}
        ${txt(425, 138, 's', cs, 30)}
      `);
    }

    case 'circular-sector': {
      const cr = vc('r'), ct = vc('θ');
      return wrap(`
        <circle cx="280" cy="215" r="142" fill="none" stroke="${aux}" stroke-width="1.8" stroke-dasharray="6 6" opacity="0.55"/>
        <path d="M 280,215 L 422,215 A 142,142 0 0 0 351,92 Z" fill="${fillHighlight}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="280" y1="215" x2="422" y2="215" stroke="${cr}" stroke-width="3" stroke-linecap="round"/>
        <line x1="280" y1="215" x2="351" y2="92" stroke="${cr}" stroke-width="3" stroke-linecap="round"/>
        <path d="M 326,215 A 46,46 0 0 0 303,175" fill="none" stroke="${ct}" stroke-width="2.6"/>
        <circle cx="280" cy="215" r="4" fill="${stroke}"/>
        ${txt(352, 242, 'r', cr, 26)}
        ${txt(336, 196, '&theta;', ct, 25)}
      `);
    }

    case 'circular-segment': {
      const cr = vc('r'), ct = vc('θ');
      return wrap(`
        <circle cx="280" cy="215" r="142" fill="none" stroke="${aux}" stroke-width="1.8" stroke-dasharray="6 6" opacity="0.55"/>
        <path d="M 392,129 A 142,142 0 0 0 168,129 Z" fill="${fillHighlight}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
        <line x1="280" y1="215" x2="168" y2="129" stroke="${cr}" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="280" y1="215" x2="392" y2="129" stroke="${cr}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M 244,187 A 45,45 0 0 1 316,187" fill="none" stroke="${ct}" stroke-width="2.6"/>
        <circle cx="280" cy="215" r="4" fill="${stroke}"/>
        ${txt(214, 192, 'r', cr, 26)}
        ${txt(348, 192, 'r', cr, 26)}
        ${txt(280, 168, '&theta;', ct, 24)}
      `);
    }

    case 'annulus': {
      const cR = vc('R'), cr = vc('r');
      return wrap(`
        <circle cx="280" cy="210" r="150" fill="${fillHighlight}" stroke="${stroke}" stroke-width="2.2"/>
        <circle cx="280" cy="210" r="82" fill="${bgHole}" stroke="${stroke}" stroke-width="2.2"/>
        <circle cx="280" cy="210" r="4" fill="${stroke}"/>
        <line x1="280" y1="210" x2="362" y2="210" stroke="${cr}" stroke-width="3" stroke-linecap="round"/>
        <line x1="280" y1="210" x2="174" y2="104" stroke="${cR}" stroke-width="3" stroke-linecap="round"/>
        ${txt(321, 198, 'r', cr, 26)}
        ${txt(214, 166, 'R', cR, 28)}
      `);
    }

    case 'ellipse': {
      const ca = vc('a'), cb = vc('b');
      return wrap(`
        <ellipse cx="280" cy="210" rx="185" ry="112" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
        <line x1="95" y1="210" x2="465" y2="210" stroke="${aux}" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.6"/>
        <line x1="280" y1="98" x2="280" y2="322" stroke="${aux}" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.6"/>
        <line x1="280" y1="210" x2="465" y2="210" stroke="${ca}" stroke-width="3" stroke-linecap="round"/>
        <line x1="280" y1="210" x2="280" y2="98" stroke="${cb}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="280" cy="210" r="4" fill="${stroke}"/>
        ${txt(372, 196, 'a', ca, 28)}
        ${txt(262, 156, 'b', cb, 28)}
      `);
    }

    default:
      if (window.ExtraSlides && typeof window.ExtraSlides.get2DSVG === 'function') {
        const extraSvg = window.ExtraSlides.get2DSVG(id, {
          dark, stroke, fill, fillHighlight, accent, aux, bgHole, labelColor, vc, wrap, txt, subTxt
        });
        if (extraSvg) return extraSvg;
      }
      return wrap('');
  }
}

/**
 * =========================================================================
 * 3. CUSTOM INTERACTIVE 3D CANVAS ENGINE
 * =========================================================================
 */
const Engine3D = (() => {
  const mainCanvas = document.getElementById('canvas3d');
  let canvas = mainCanvas;
  let ctx = mainCanvas.getContext('2d');
  let currentId = null;
  let yaw = -0.58;
  let pitch = 0.36;
  let autoRotate = true;
  let isDragging = false;
  let lastX = 0, lastY = 0;
  let rafId = null;
  let lastTime = 0;
  let dirty = true;
  let inThumbnail = false;
  let activeSpotColors = new Set();
  let spotPulse = 0;

  const FOV = 5.2;
  const DEPTH_K = 0.42;
  const ROT_SPEED = 0.36; // rad/s (frame-rate independent)

  function rot(p) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = p[0] * cy - p[2] * sy;
    const z1 = p[0] * sy + p[2] * cy;
    const y2 = p[1] * cp - z1 * sp;
    const z2 = p[1] * sp + z1 * cp;
    return [x1, y2, z2];
  }

  function proj(p, cx, cy, scale) {
    const r = rot(p);
    const d = FOV / (FOV - r[2] * DEPTH_K);
    return {
      x: cx + r[0] * scale * d,
      y: cy - r[1] * scale * d,
      z: r[2]
    };
  }

  // Yaw-invariant camera-aligned circle projection (zero vertex hopping)
  function projCamCircle(phi, y, rad, cx, cy, scale) {
    const x1 = rad * Math.cos(phi);
    const z1 = rad * Math.sin(phi);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const d = FOV / (FOV - z2 * DEPTH_K);
    return {
      x: cx + x1 * scale * d,
      y: cy - y2 * scale * d,
      z: z2
    };
  }

  // Analytical perspective tangent angles (dx/dphi = 0)
  function getCircleSilhouette(y, rad, cx, cy, scale) {
    const A = FOV - y * Math.sin(pitch) * DEPTH_K;
    const B = rad * Math.cos(pitch) * DEPTH_K;
    const sinPhi = Math.max(-0.98, Math.min(0.98, B / A));
    const phiRight = Math.asin(sinPhi);
    const phiLeft = Math.PI - phiRight;
    return {
      phiRight,
      phiLeft,
      right: projCamCircle(phiRight, y, rad, cx, cy, scale),
      left: projCamCircle(phiLeft, y, rad, cx, cy, scale)
    };
  }

  function getPalette(measure = 'volume') {
    const dark = document.documentElement.classList.contains('dark');
    const isSurface = measure === 'surface-area' || measure === 'lateral-area';
    return {
      stroke: dark ? '#EDEDED' : '#181818',
      hidden: dark ? 'rgba(160, 160, 160, 0.30)' : 'rgba(94, 92, 86, 0.34)',
      accent: dark ? (isSurface ? '#5AC18E' : '#E87452') : (isSurface ? '#2B7A57' : '#D45432'),
      faceBase: dark
        ? (isSurface ? [90, 193, 142] : [232, 116, 82])
        : (isSurface ? [43, 122, 87] : [212, 84, 50]),
      label: dark ? '#F0F0F0' : '#141414',
      accentLabel: dark ? '#E87452' : '#D45432',
      isSurface,
      dark
    };
  }

  function drawLabel(text, p3, cx, cy, scale, color, ox = 0, oy = 0, sub = '') {
    const p = proj(p3, cx, cy, scale);
    const isSpot = activeSpotColors.has(color);
    const baseSize = Math.max(16, Math.min(22, Math.round(scale * 0.24)));
    const fontSize = isSpot ? Math.round(baseSize * (1.2 + spotPulse * 0.12)) : baseSize;
    ctx.save();
    if (isSpot) {
      const dark = document.documentElement.classList.contains('dark');
      ctx.beginPath();
      ctx.arc(p.x + ox, p.y + oy, fontSize * 0.72, 0, Math.PI * 2);
      ctx.fillStyle = dark ? 'rgba(232,116,82,0.20)' : 'rgba(212,84,50,0.15)';
      ctx.fill();
    }
    ctx.font = `italic 600 ${fontSize}px "STIX Two Text", Georgia, serif`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, p.x + ox, p.y + oy);
    if (sub) {
      const w = ctx.measureText(text).width;
      ctx.font = `600 ${Math.round(fontSize * 0.6)}px "STIX Two Text", Georgia, serif`;
      ctx.fillText(sub, p.x + ox + w * 0.55 + 2, p.y + oy + 5);
    }
    ctx.restore();
  }

  function drawLine3D(a, b, cx, cy, scale, color, width = 2, dashed = false) {
    const pa = proj(a, cx, cy, scale);
    const pb = proj(b, cx, cy, scale);
    const isSpot = activeSpotColors.has(color);
    ctx.save();
    if (isSpot) {
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.22 + spotPulse * 0.22;
      ctx.lineWidth = width + 6 + spotPulse * 3.5;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.beginPath();
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = isSpot ? width + 1.5 : width;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  function drawDot3D(p3, cx, cy, scale, color, r = 3.2) {
    const p = proj(p3, cx, cy, scale);
    const isSpot = activeSpotColors.has(color);
    ctx.save();
    if (isSpot) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 4 + spotPulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.24;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, isSpot ? r + 1.4 : r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawPolyhedron(verts, faces, cx, cy, scale, pal, highlightFaceIdx = -1) {
    const rVerts = verts.map(rot);
    const pVerts = verts.map(v => proj(v, cx, cy, scale));

    const faceInfos = faces.map((f, idx) => {
      const v0 = rVerts[f[0]], v1 = rVerts[f[1]], v2 = rVerts[f[2]];
      const ux = v1[0] - v0[0], uy = v1[1] - v0[1], uz = v1[2] - v0[2];
      const vx = v2[0] - v0[0], vy = v2[1] - v0[1], vz = v2[2] - v0[2];
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      const avgZ = f.reduce((s, i) => s + rVerts[i][2], 0) / f.length;

      // Exact perspective-space backface culling via 2D projected winding
      const p0 = pVerts[f[0]], p1 = pVerts[f[1]], p2 = pVerts[f[2]];
      const cross2D = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
      return { f, idx, ny: ny / len, avgZ, front: cross2D < 0 };
    });

    faceInfos.sort((a, b) => a.avgZ - b.avgZ);

    const [r, g, b] = pal.faceBase;
    for (const info of faceInfos) {
      ctx.beginPath();
      info.f.forEach((vi, i) => {
        const p = pVerts[vi];
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      const isHL = info.idx === highlightFaceIdx;
      const boost = pal.isSurface ? 0.08 : 0.02;
      const shade = pal.dark
        ? Math.max(0.04, Math.min(0.24, 0.07 + boost + info.ny * 0.04 + (info.front ? 0.04 : -0.01)))
        : Math.max(0.07, Math.min(0.32, 0.12 + boost + info.ny * 0.07 + (info.front ? 0.05 : -0.02)));
      ctx.fillStyle = isHL
        ? `rgba(${r},${g},${b},${pal.dark ? 0.22 : 0.24})`
        : `rgba(${r},${g},${b},${shade})`;
      ctx.fill();
    }

    const edgeMap = new Map();
    for (const info of faceInfos) {
      const f = info.f;
      for (let i = 0; i < f.length; i++) {
        const a = f[i], b = f[(i + 1) % f.length];
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!edgeMap.has(key)) edgeMap.set(key, { a, b, front: false });
        if (info.front) edgeMap.get(key).front = true;
      }
    }

    for (const e of edgeMap.values()) {
      if (!e.front) drawLine3D(verts[e.a], verts[e.b], cx, cy, scale, pal.hidden, 1.4, true);
    }
    for (const e of edgeMap.values()) {
      if (e.front) drawLine3D(verts[e.a], verts[e.b], cx, cy, scale, pal.stroke, 2.0, false);
    }
  }

  function traceCamArc(y, rad, startPhi, endPhi, steps, cx, cy, scale, moveToStart = true) {
    for (let i = 0; i <= steps; i++) {
      const phi = startPhi + (endPhi - startPhi) * (i / steps);
      const p = projCamCircle(phi, y, rad, cx, cy, scale);
      if (i === 0 && moveToStart) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
  }

  function drawCircleXZ(y, rad, cx, cy, scale, pal, fillAlpha = 0.12, dashedBack = true) {
    const sil = getCircleSilhouette(y, rad, cx, cy, scale);
    const [r, g, b] = pal.faceBase;

    ctx.beginPath();
    traceCamArc(y, rad, 0, Math.PI * 2, 72, cx, cy, scale, true);
    ctx.closePath();
    ctx.fillStyle = `rgba(${r},${g},${b},${fillAlpha})`;
    ctx.fill();

    if (!dashedBack) {
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      return sil;
    }

    ctx.save();
    ctx.beginPath();
    traceCamArc(y, rad, sil.phiLeft, sil.phiRight + Math.PI * 2, 44, cx, cy, scale, true);
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = pal.hidden;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    traceCamArc(y, rad, sil.phiRight, sil.phiLeft, 44, cx, cy, scale, true);
    ctx.strokeStyle = pal.stroke;
    ctx.lineWidth = 2.0;
    ctx.stroke();
    return sil;
  }

  function drawLatheSolid(yBot, rBot, yTop, rTop, cx, cy, scale, pal) {
    const silBot = getCircleSilhouette(yBot, rBot, cx, cy, scale);
    const [r, g, b] = pal.faceBase;
    const isCone = rTop <= 0.01;
    const silTop = isCone ? null : getCircleSilhouette(yTop, rTop, cx, cy, scale);
    const apex = isCone ? proj([0, yTop, 0], cx, cy, scale) : null;

    ctx.beginPath();
    traceCamArc(yBot, rBot, silBot.phiRight, silBot.phiLeft, 44, cx, cy, scale, true);
    if (isCone) {
      ctx.lineTo(apex.x, apex.y);
    } else {
      ctx.lineTo(silTop.left.x, silTop.left.y);
      traceCamArc(yTop, rTop, silTop.phiLeft, silTop.phiRight, 44, cx, cy, scale, false);
    }
    ctx.closePath();
    ctx.fillStyle = `rgba(${r},${g},${b},${pal.dark ? 0.10 : 0.11})`;
    ctx.fill();

    drawCircleXZ(yBot, rBot, cx, cy, scale, pal, pal.dark ? 0.12 : 0.14, true);

    ctx.beginPath();
    if (isCone) {
      ctx.moveTo(silBot.left.x, silBot.left.y);
      ctx.lineTo(apex.x, apex.y);
      ctx.moveTo(silBot.right.x, silBot.right.y);
      ctx.lineTo(apex.x, apex.y);
    } else {
      ctx.moveTo(silBot.left.x, silBot.left.y);
      ctx.lineTo(silTop.left.x, silTop.left.y);
      ctx.moveTo(silBot.right.x, silBot.right.y);
      ctx.lineTo(silTop.right.x, silTop.right.y);
    }
    ctx.strokeStyle = pal.stroke;
    ctx.lineWidth = 2.05;
    ctx.lineCap = 'round';
    ctx.stroke();

    if (!isCone) {
      drawCircleXZ(yTop, rTop, cx, cy, scale, pal, pal.dark ? 0.15 : 0.18, false);
    }
  }

  function boxGeometry(hx, hy, hz) {
    const verts = [
      [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
      [-hx, -hy,  hz], [hx, -hy,  hz], [hx, hy,  hz], [-hx, hy,  hz]
    ];
    const faces = [
      [0, 3, 2, 1], [4, 5, 6, 7],
      [0, 1, 5, 4], [3, 7, 6, 2],
      [0, 4, 7, 3], [1, 2, 6, 5]
    ];
    return { verts, faces };
  }

  function renderScene() {
    if (!currentId) return;
    const rect = canvas.getBoundingClientRect();
    const W = rect.width || canvas.clientWidth || 150;
    const H = rect.height || canvas.clientHeight || 110;
    if (W === 0 || H === 0) return;
    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.round(W * dpr);
    const targetH = Math.round(H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2, cy = H / 2 - 4;
    const scale = Math.min(W, H) * 0.28;
    const meta3d = window.FormulaRegistry ? window.FormulaRegistry.getFormulaById(currentId) : null;
    const pal = getPalette(meta3d ? meta3d.measure : 'volume');
    activeSpotColors.clear();
    const hasSpot = !inThumbnail && (typeof currentScreen === 'undefined' || currentScreen === 'slides') && spotlightVars.size > 0;
    spotPulse = hasSpot ? (0.5 + 0.5 * Math.sin(performance.now() * 0.0085)) : 0;
    const vc = (v, fb = pal.accentLabel) => {
      const baseCol = window.VarColors ? window.VarColors.getColor(currentId, v, fb) : fb;
      if (!hasSpot) return baseCol;
      if (isVarSpotlighted(v)) {
        const col = getSpotlightColor(currentId, v, pal.dark);
        activeSpotColors.add(col);
        return col;
      }
      return pal.dark ? 'rgba(255, 255, 255, 0.20)' : 'rgba(28, 28, 28, 0.18)';
    };

    const drawLoop3D = (pts3, color, width = 2.4, dashed = false) => {
      for (let i = 0; i < pts3.length; i++) {
        drawLine3D(pts3[i], pts3[(i + 1) % pts3.length], cx, cy, scale, color, width, dashed);
      }
    };

    switch (currentId) {
      case 'cube-vol':
      case 'cube-sa': {
        const ca = vc('a');
        const { verts, faces } = boxGeometry(0.92, 0.92, 0.92);
        drawPolyhedron(verts, faces, cx, cy, scale, pal, currentId === 'cube-sa' ? 1 : -1);
        drawLine3D([-0.92, -0.92, 0.92], [0.92, -0.92, 0.92], cx, cy, scale, ca, 2.8);
        drawLine3D([0.92, -0.92, 0.92], [0.92, 0.92, 0.92], cx, cy, scale, ca, 2.8);
        drawLine3D([0.92, -0.92, 0.92], [0.92, -0.92, -0.92], cx, cy, scale, ca, 2.8);
        drawLabel('a', [0, -0.92, 0.92], cx, cy, scale, ca, 0, 16);
        drawLabel('a', [0.92, 0, 0.92], cx, cy, scale, ca, 14, 0);
        drawLabel('a', [0.92, -0.92, 0], cx, cy, scale, ca, 14, 12);
        break;
      }

      case 'rect-prism-vol':
      case 'rect-prism-sa': {
        const cl = vc('l'), cw = vc('w'), ch = vc('h');
        const { verts, faces } = boxGeometry(1.25, 0.78, 0.68);
        drawPolyhedron(verts, faces, cx, cy, scale, pal, currentId === 'rect-prism-sa' ? 1 : -1);
        drawLine3D([-1.25, -0.78, 0.68], [1.25, -0.78, 0.68], cx, cy, scale, cl, 2.8);
        drawLine3D([1.25, -0.78, 0.68], [1.25, -0.78, -0.68], cx, cy, scale, cw, 2.8);
        drawLine3D([1.25, -0.78, 0.68], [1.25, 0.78, 0.68], cx, cy, scale, ch, 2.8);
        drawLabel('l', [0, -0.78, 0.68], cx, cy, scale, cl, 0, 16);
        drawLabel('w', [1.25, -0.78, 0], cx, cy, scale, cw, 14, 12);
        drawLabel('h', [1.25, 0, 0.68], cx, cy, scale, ch, 14, 0);
        break;
      }

      case 'right-prism-vol': {
        const cB = vc('B'), ch = vc('h');
        const h = 0.95;
        const bPts = [[-1.0, -h, 0.65], [1.0, -h, 0.65], [0, -h, -0.95]];
        const tPts = [[-1.0,  h, 0.65], [1.0,  h, 0.65], [0,  h, -0.95]];
        const verts = [...bPts, ...tPts];
        const faces = [
          [0, 2, 1], [3, 4, 5],
          [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]
        ];
        drawPolyhedron(verts, faces, cx, cy, scale, pal, 0);
        drawLoop3D(bPts, cB, 2.5);
        drawLine3D([1.0, -h, 0.65], [1.0, h, 0.65], cx, cy, scale, ch, 2.8);
        drawLabel('B', [0, -h, 0.1], cx, cy, scale, cB, 0, 4);
        drawLabel('h', [1.0, 0, 0.65], cx, cy, scale, ch, 16, 0);
        break;
      }

      case 'cylinder-vol':
      case 'cylinder-sa': {
        const cr = vc('r'), ch = vc('h');
        drawLatheSolid(-1.0, 0.88, 1.0, 0.88, cx, cy, scale, pal);
        drawLine3D([0, -1.0, 0], [0, 1.0, 0], cx, cy, scale, ch, 2.2, true);
        drawLine3D([0, 1.0, 0], [0.88, 1.0, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, 1.0, 0], cx, cy, scale, cr, 3.4);
        drawLabel('r', [0.44, 1.0, 0], cx, cy, scale, cr, 0, -13);
        drawLabel('h', [0, 0, 0], cx, cy, scale, ch, -14, 0);
        break;
      }

      case 'pyramid-vol': {
        const cB = vc('B'), ch = vc('h');
        const s = 1.0, h = 1.15;
        const basePts = [[-s, -0.85, -s], [s, -0.85, -s], [s, -0.85, s], [-s, -0.85, s]];
        const verts = [...basePts, [0, h, 0]];
        const faces = [
          [0, 1, 2, 3], [3, 2, 4], [2, 1, 4], [1, 0, 4], [0, 3, 4]
        ];
        drawPolyhedron(verts, faces, cx, cy, scale, pal, 0);
        drawLoop3D(basePts, cB, 2.3);
        drawLine3D([0, -0.85, 0], [0, h, 0], cx, cy, scale, ch, 2.3, true);
        drawDot3D([0, -0.85, 0], cx, cy, scale, ch, 3.3);
        drawLabel('h', [0, 0.15, 0], cx, cy, scale, ch, 14, 0);
        drawLabel('B', [0, -0.85, 0.45], cx, cy, scale, cB, 0, 12);
        break;
      }

      case 'cone-vol':
      case 'cone-sa':
      case 'cone-slant-height': {
        const cr = vc('r'), ch = vc('h'), cl = vc('l');
        drawLatheSolid(-0.95, 0.98, 1.15, 0, cx, cy, scale, pal);
        drawLine3D([0, -0.95, 0], [0.98, -0.95, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, -0.95, 0], cx, cy, scale, cr, 3.3);
        drawLabel('r', [0.49, -0.95, 0], cx, cy, scale, cr, 0, 14);
        if (currentId !== 'cone-sa') {
          drawLine3D([0, -0.95, 0], [0, 1.15, 0], cx, cy, scale, ch, 2.3, true);
          drawLabel('h', [0, 0.1, 0], cx, cy, scale, ch, -14, 0);
        }
        if (currentId === 'cone-sa' || currentId === 'cone-slant-height') {
          drawLine3D([0.98, -0.95, 0], [0, 1.15, 0], cx, cy, scale, cl, 2.8);
          drawLabel('l', [0.55, 0.15, 0], cx, cy, scale, cl, 14, -6);
        }
        break;
      }

      case 'frustum-cone-vol': {
        const cR = vc('R'), cr = vc('r'), ch = vc('h');
        drawLatheSolid(-0.9, 1.05, 0.85, 0.56, cx, cy, scale, pal);
        drawLine3D([0, -0.9, 0], [0, 0.85, 0], cx, cy, scale, ch, 2.2, true);
        drawLine3D([0, -0.9, 0], [1.05, -0.9, 0], cx, cy, scale, cR, 2.6);
        drawLine3D([0, 0.85, 0], [0.56, 0.85, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, -0.9, 0], cx, cy, scale, cR, 3.3);
        drawDot3D([0, 0.85, 0], cx, cy, scale, cr, 3.3);
        drawLabel('R', [0.52, -0.9, 0], cx, cy, scale, cR, 0, 14);
        drawLabel('r', [0.28, 0.85, 0], cx, cy, scale, cr, 0, -13);
        drawLabel('h', [0, 0, 0], cx, cy, scale, ch, -14, 0);
        break;
      }

      case 'frustum-pyramid-vol': {
        const cB1 = vc('B_1'), cB2 = vc('B_2'), ch = vc('h');
        const s1 = 1.05, s2 = 0.55, y1 = -0.85, y2 = 0.85;
        const b1Pts = [[-s1, y1, -s1], [s1, y1, -s1], [s1, y1, s1], [-s1, y1, s1]];
        const b2Pts = [[-s2, y2, -s2], [s2, y2, -s2], [s2, y2, s2], [-s2, y2, s2]];
        const verts = [...b1Pts, ...b2Pts];
        const faces = [
          [0, 1, 2, 3], [4, 7, 6, 5],
          [3, 2, 6, 7], [2, 1, 5, 6], [1, 0, 4, 5], [0, 3, 7, 4]
        ];
        drawPolyhedron(verts, faces, cx, cy, scale, pal, 1);
        drawLoop3D(b1Pts, cB1, 2.3);
        drawLoop3D(b2Pts, cB2, 2.5);
        drawLine3D([0, y1, 0], [0, y2, 0], cx, cy, scale, ch, 2.2, true);
        drawLabel('B', [0, y1, 0.35], cx, cy, scale, cB1, 0, 10, '1');
        drawLabel('B', [0, y2, 0], cx, cy, scale, cB2, 0, -4, '2');
        drawLabel('h', [0, 0, 0], cx, cy, scale, ch, -14, 0);
        break;
      }

      case 'sphere-vol':
      case 'sphere-sa': {
        const cr = vc('r');
        const R = 1.15;
        const radPx = R * scale;
        const [r, g, b] = pal.faceBase;
        const grad = ctx.createRadialGradient(cx - radPx * 0.3, cy - radPx * 0.3, radPx * 0.1, cx, cy, radPx);
        grad.addColorStop(0, `rgba(${r},${g},${b},${pal.dark ? 0.22 : 0.20})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},${pal.dark ? 0.04 : 0.04})`);
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        drawCircleXZ(0, R, cx, cy, scale, pal, 0.04, true);
        drawLine3D([0, 0, 0], [R, 0, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, 0, 0], cx, cy, scale, cr, 3.6);
        drawLabel('r', [R * 0.52, 0, 0], cx, cy, scale, cr, 0, -13);
        break;
      }

      case 'spherical-cap-vol': {
        const cR = vc('R'), ch = vc('h');
        const R = 1.15;
        const radPx = R * scale;
        const capY = 0.48;
        const capR = Math.sqrt(R * R - capY * capY);

        ctx.save();
        ctx.beginPath();
        ctx.setLineDash([5, 5]);
        ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
        ctx.strokeStyle = pal.hidden;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();

        const [r, g, b] = pal.faceBase;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, Math.PI * 1.14, Math.PI * 1.86);
        ctx.fillStyle = `rgba(${r},${g},${b},${pal.dark ? 0.18 : 0.22})`;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();

        drawCircleXZ(capY, capR, cx, cy, scale, pal, pal.dark ? 0.14 : 0.18, true);
        drawLine3D([0, capY, 0], [0, R, 0], cx, cy, scale, ch, 2.6);
        drawLine3D([0, 0, 0], [R * 0.72, -R * 0.69, 0], cx, cy, scale, cR, 2.2, true);
        drawDot3D([0, 0, 0], cx, cy, scale, cR, 3.4);
        drawDot3D([0, capY, 0], cx, cy, scale, ch, 3.4);
        drawLabel('h', [0, (capY + R) / 2, 0], cx, cy, scale, ch, 14, 0);
        drawLabel('R', [R * 0.36, -R * 0.35, 0], cx, cy, scale, cR, 14, -6);
        break;
      }

      case 'torus-vol': {
        const cR = vc('R'), cr = vc('r');
        const R = 0.88, tr = 0.36;
        const uSteps = 44, vSteps = 20;
        const [crBase, cgBase, cbBase] = pal.faceBase;
        for (let j = 0; j < vSteps; j += 2) {
          const v = (j / vSteps) * Math.PI * 2;
          ctx.beginPath();
          for (let i = 0; i <= uSteps; i++) {
            const u = (i / uSteps) * Math.PI * 2;
            const x = (R + tr * Math.cos(v)) * Math.cos(u);
            const y = tr * Math.sin(v);
            const z = (R + tr * Math.cos(v)) * Math.sin(u);
            const p = proj([x, y, z], cx, cy, scale);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = `rgba(${crBase},${cgBase},${cbBase},${pal.dark ? 0.34 : 0.36})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        for (let i = 0; i < uSteps; i += 2) {
          const u = (i / uSteps) * Math.PI * 2;
          ctx.beginPath();
          for (let j = 0; j <= vSteps; j++) {
            const v = (j / vSteps) * Math.PI * 2;
            const x = (R + tr * Math.cos(v)) * Math.cos(u);
            const y = tr * Math.sin(v);
            const z = (R + tr * Math.cos(v)) * Math.sin(u);
            const p = proj([x, y, z], cx, cy, scale);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = pal.stroke;
          ctx.globalAlpha = 0.36;
          ctx.lineWidth = 1.15;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        drawLine3D([0, 0, 0], [R, 0, 0], cx, cy, scale, cR, 2.6);
        drawLine3D([R, 0, 0], [R, tr, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, 0, 0], cx, cy, scale, cR, 3.4);
        drawDot3D([R, 0, 0], cx, cy, scale, cr, 3.4);
        drawLabel('R', [R * 0.5, 0, 0], cx, cy, scale, cR, 0, 14);
        drawLabel('r', [R, tr * 0.55, 0], cx, cy, scale, cr, 13, 0);
        break;
      }

      case 'ellipsoid-vol': {
        const ca = vc('a'), cb = vc('b'), cc = vc('c');
        const a = 1.32, b = 0.82, c = 0.96;
        const [crBase, cgBase, cbBase] = pal.faceBase;
        const drawEllipseCurve = (fn, strokeCol, width) => {
          const N = 72;
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i <= N; i++) {
            const t = (i / N) * Math.PI * 2;
            const p = proj(fn(t), cx, cy, scale);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = strokeCol;
          ctx.lineWidth = width;
          ctx.stroke();
          ctx.restore();
        };
        drawEllipseCurve(t => [a * Math.cos(t), 0, c * Math.sin(t)], pal.stroke, 1.9);
        drawEllipseCurve(t => [a * Math.cos(t), b * Math.sin(t), 0], pal.stroke, 2.0);
        drawEllipseCurve(t => [0, b * Math.sin(t), c * Math.cos(t)], `rgba(${crBase},${cgBase},${cbBase},${pal.dark ? 0.35 : 0.45})`, 1.6);

        drawLine3D([0, 0, 0], [a, 0, 0], cx, cy, scale, ca, 2.6);
        drawLine3D([0, 0, 0], [0, b, 0], cx, cy, scale, cb, 2.6);
        drawLine3D([0, 0, 0], [0, 0, c], cx, cy, scale, cc, 2.6);
        drawDot3D([0, 0, 0], cx, cy, scale, pal.stroke, 3.5);
        drawLabel('a', [a * 0.65, 0, 0], cx, cy, scale, ca, 0, 14);
        drawLabel('b', [0, b * 0.65, 0], cx, cy, scale, cb, -13, 0);
        drawLabel('c', [0, 0, c * 0.65], cx, cy, scale, cc, 13, 8);
        break;
      }

      case 'prismoidal': {
        const cA1 = vc('A_1'), cAm = vc('A_m'), cA2 = vc('A_2'), cL = vc('L');
        const s1 = 1.05, s2 = 0.65, sm = (s1 + s2) / 2;
        const y1 = -0.92, y2 = 0.92, ym = 0;
        const b1Pts = [[-s1, y1, -s1 * 0.7], [s1, y1, -s1 * 0.7], [s1, y1, s1 * 0.7], [-s1, y1, s1 * 0.7]];
        const b2Pts = [[-s2, y2, -s2 * 0.7], [s2, y2, -s2 * 0.7], [s2, y2, s2 * 0.7], [-s2, y2, s2 * 0.7]];
        const verts = [...b1Pts, ...b2Pts];
        const faces = [
          [0, 1, 2, 3], [4, 7, 6, 5],
          [3, 2, 6, 7], [2, 1, 5, 6], [1, 0, 4, 5], [0, 3, 7, 4]
        ];
        drawPolyhedron(verts, faces, cx, cy, scale, pal, -1);
        drawLoop3D(b1Pts, cA1, 2.3);
        drawLoop3D(b2Pts, cA2, 2.5);

        const mVerts = [
          [-sm, ym, -sm * 0.7], [sm, ym, -sm * 0.7], [sm, ym, sm * 0.7], [-sm, ym, sm * 0.7]
        ].map(v => proj(v, cx, cy, scale));
        const [r, g, b] = pal.faceBase;
        ctx.beginPath();
        mVerts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.fillStyle = `rgba(${r},${g},${b},${pal.dark ? 0.16 : 0.18})`;
        ctx.fill();
        ctx.strokeStyle = cAm;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        drawLine3D([1.28, y1, 0], [1.28, y2, 0], cx, cy, scale, cL, 2.2, true);
        drawLabel('L', [1.28, 0, 0], cx, cy, scale, cL, 13, 0);
        drawLabel('A', [0, y1, 0], cx, cy, scale, cA1, 0, 12, '1');
        drawLabel('A', [0, ym, 0], cx, cy, scale, cAm, 0, 0, 'm');
        drawLabel('A', [0, y2, 0], cx, cy, scale, cA2, 0, -10, '2');
        break;
      }

      default: {
        if (window.ExtraSlides && typeof window.ExtraSlides.render3D === 'function') {
          window.ExtraSlides.render3D(currentId, {
            ctx, cx, cy, scale, pal, vc,
            proj, rot, drawLabel, drawLine3D, drawDot3D,
            drawPolyhedron, drawCircleXZ, drawLatheSolid, drawLoop3D,
            getCircleSilhouette
          });
        }
        break;
      }
    }
  }

  function needsContinuousLoop() {
    if (!currentId) return false;
    const hasPulse = (typeof currentScreen === 'undefined' || currentScreen === 'slides') && spotlightVars.size > 0;
    return autoRotate || isDragging || hasPulse;
  }

  function loop(now) {
    rafId = null;
    if (!currentId) {
      lastTime = 0;
      return;
    }
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
    lastTime = now;

    if (autoRotate && !isDragging) {
      yaw += ROT_SPEED * dt;
      dirty = true;
    }
    if ((typeof currentScreen === 'undefined' || currentScreen === 'slides') && spotlightVars.size > 0) {
      dirty = true;
    }

    if (dirty) {
      renderScene();
      dirty = false;
    }

    if (needsContinuousLoop()) {
      rafId = requestAnimationFrame(loop);
    } else {
      lastTime = 0;
    }
  }

  function wake() {
    dirty = true;
    if (!currentId) return;
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  const boundCanvases = new WeakSet();
  const endDrag = () => { isDragging = false; };
  function bindCanvas(el) {
    if (!el || boundCanvases.has(el)) return;
    boundCanvases.add(el);
    el.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
      wake();
    });
    el.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      yaw += dx * 0.01;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.01));
      lastX = e.clientX;
      lastY = e.clientY;
      wake();
    });
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => {
        if (currentId && canvas === el) wake();
      }).observe(el);
    }
  }
  bindCanvas(mainCanvas);

  return {
    start(id, targetCanvas = null) {
      const nextCanvas = targetCanvas || mainCanvas;
      if (nextCanvas) {
        bindCanvas(nextCanvas);
        canvas = nextCanvas;
        ctx = nextCanvas.getContext('2d');
      }
      currentId = id;
      wake();
    },
    stop() {
      currentId = null;
      lastTime = 0;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    reset() {
      yaw = -0.58;
      pitch = 0.36;
      wake();
    },
    toggleAutoRotate() {
      autoRotate = !autoRotate;
      wake();
      return autoRotate;
    },
    requestRender() {
      wake();
    },
    renderThumbnail(id, targetCanvas) {
      if (!targetCanvas) return;
      const targetCtx = targetCanvas.getContext('2d');
      if (!targetCtx) return;
      const prevCanvas = canvas;
      const prevCtx = ctx;
      const prevId = currentId;
      const prevYaw = yaw;
      const prevPitch = pitch;
      try {
        inThumbnail = true;
        canvas = targetCanvas;
        ctx = targetCtx;
        currentId = id;
        yaw = -0.58;
        pitch = 0.36;
        renderScene();
      } finally {
        inThumbnail = false;
        canvas = prevCanvas;
        ctx = prevCtx;
        currentId = prevId;
        yaw = prevYaw;
        pitch = prevPitch;
      }
    }
  };
})();
/**
 * =========================================================================
 * 4. SLIDE DECK CONTROLLER, MULTI-TOPIC PICKER, STUDY MODE & PWA
 * =========================================================================
 */
let currentScreen = 'home'; // 'home' | 'slides'
let homeMode = 'view';      // 'view' | 'recall' | 'drill'
let homeDrillKind = 'mix';  // 'mix' | 'match' | 'blank'
let homeSelectedTopics = [];
let homeShuffle = false;
let lastSavedSession = null;

let activeSubject = 'math';
let selectedTopics = []; // empty = all topics in activeSubject
let flaggedOnly = false;
let filteredSlides = [...ALL_SLIDES];
let currentIndex = 0;

let studyMode = false;
let isFormulaRevealed = true;
let sessionMastered = new Set();
let reviewQueue = new Set();
let masteredIds = new Set();
let inReviewQueueRound = false;
let baseDeckCount = ALL_SLIDES.length;
let shuffleMode = false;
let flaggedIds = new Set();
let toastTimer = null;
let activeDetailTab = 'vars';

// Draft state inside Topic Picker Modal
let draftTopics = [];
let draftFlaggedOnly = false;
let draftShuffle = false;

// DOM Elements
const svgContainer = document.getElementById('svgContainer');
const canvas3dWrapper = document.getElementById('canvas3dWrapper');
const categoryBadge = document.getElementById('categoryBadge');
const measurePill = document.getElementById('measurePill');
const measureSwatch = document.getElementById('measureSwatch');
const measureLabel = document.getElementById('measureLabel');

function updateMeasurePill(slide) {
  if (!measurePill || !measureLabel || !measureSwatch || !slide) return;
  const dark = document.documentElement.classList.contains('dark');
  const m = slide.measure || (slide.category === '3d' ? 'volume' : 'area');
  const labels = {
    'area': 'Area',
    'perimeter': 'Perimeter',
    'length': 'Length',
    'angle': 'Angle',
    'volume': 'Volume',
    'surface-area': 'Surface Area',
    'lateral-area': 'Lateral Area'
  };
  const colors = {
    'area': dark ? '#E87452' : '#D45432',
    'perimeter': dark ? '#EDEDED' : '#181818',
    'length': dark ? '#E87452' : '#D45432',
    'angle': dark ? '#E6B14A' : '#B87B14',
    'volume': dark ? '#E87452' : '#D45432',
    'surface-area': dark ? '#5AC18E' : '#2B7A57',
    'lateral-area': dark ? '#5AC18E' : '#2B7A57'
  };
  measureLabel.textContent = labels[m] || 'Shaded Region';
  measureSwatch.style.backgroundColor = colors[m] || (dark ? '#A3A3A3' : '#4338CA');
}
const slideTitle = document.getElementById('slideTitle');
const formulaBox = document.getElementById('formulaBox');
const formulaOutput = document.getElementById('formulaOutput');
const breakdownStrip = document.getElementById('breakdownStrip');
const breakdownOutput = document.getElementById('breakdownOutput');
const spotBar = document.getElementById('spotBar');
const spotChips = document.getElementById('spotChips');
const spotReadout = document.getElementById('spotReadout');
const variableLegend = document.getElementById('variableLegend');
const slideCounter = document.getElementById('slideCounter');
const progressBarFill = document.getElementById('progressBarFill');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const nextBtnLabel = document.getElementById('nextBtnLabel');
const viewDoneModal = document.getElementById('viewDoneModal');
const viewDoneSub = document.getElementById('viewDoneSub');
const closeViewDoneBtn = document.getElementById('closeViewDoneBtn');
const viewDoneRecallBtn = document.getElementById('viewDoneRecallBtn');
const viewDoneDrillBtn = document.getElementById('viewDoneDrillBtn');
const viewDoneSolveBtn = document.getElementById('viewDoneSolveBtn');
const viewDoneRestartBtn = document.getElementById('viewDoneRestartBtn');
const viewDoneHomeBtn = document.getElementById('viewDoneHomeBtn');
const slideContainer = document.getElementById('slideContainer');
const themeColorMeta = document.getElementById('themeColorMeta');

const homeView = document.getElementById('homeView');
const slideStageEl = document.getElementById('slideStage');
const slideFooter = document.getElementById('slideFooter');
const homeBackBtn = document.getElementById('homeBackBtn');
const homeBrandBtn = document.getElementById('homeBrandBtn');
const homeBrandTitle = document.getElementById('homeBrandTitle');
const homeSubjectChips = document.getElementById('homeSubjectChips');
const homeMasteryPill = document.getElementById('homeMasteryPill');
const homeQuickRow = document.getElementById('homeQuickRow');
const homeSelectedBar = document.getElementById('homeSelectedBar');
const homeSelectedLabel = document.getElementById('homeSelectedLabel');
const homeTopicGroups = document.getElementById('homeTopicGroups');
const homeClearTopicsBtn = document.getElementById('homeClearTopicsBtn');
const homeShuffleBtn = document.getElementById('homeShuffleBtn');
const homeModeViewBtn = document.getElementById('homeModeViewBtn');
const homeModeRecallBtn = document.getElementById('homeModeRecallBtn');
const homeModeDrillBtn = document.getElementById('homeModeDrillBtn');
const homeDrillKindBar = document.getElementById('homeDrillKindBar');
const overviewBtnEl = document.getElementById('overviewBtn');
const drillStageEl = document.getElementById('drillStage');
const homeStartBtn = document.getElementById('homeStartBtn');
const homeSolveBtn = document.getElementById('homeSolveBtn');
const homeSolveLabel = document.getElementById('homeSolveLabel');

const topicTriggerBtn = document.getElementById('topicTriggerBtn');
const topicTriggerLabel = document.getElementById('topicTriggerLabel');
const topicModal = document.getElementById('topicModal');
const closeTopicModalBtn = document.getElementById('closeTopicModalBtn');
const subjectChips = document.getElementById('subjectChips');
const topicPickerBody = document.getElementById('topicPickerBody');
const topicSelectAllBtn = document.getElementById('topicSelectAllBtn');
const topicShuffleBtn = document.getElementById('topicShuffleBtn');
const topicApplyBtn = document.getElementById('topicApplyBtn');
const problemsBtn = document.getElementById('problemsBtn');
const problemsBadgeCount = document.getElementById('problemsBadgeCount');
const problemsModal = document.getElementById('problemsModal');
const closeProblemsBtn = document.getElementById('closeProblemsBtn');
const problemsSubLabel = document.getElementById('problemsSubLabel');
const problemsCountText = document.getElementById('problemsCountText');
const problemsBody = document.getElementById('problemsBody');

let problemScope = 'selected';

function getMatchingProblems(scope = problemScope) {
  if (!window.FormulaRegistry) return [];
  const topicFilter = (scope === 'selected' && selectedTopics.length > 0) ? selectedTopics : null;
  return window.FormulaRegistry.getProblems({
    subjectId: activeSubject,
    topics: topicFilter
  });
}

function updateProblemsBadge() {
  if (!problemsBadgeCount) return;
  const scoped = getMatchingProblems('selected');
  const allSub = getMatchingProblems('all');
  const count = (selectedTopics.length > 0 && problemScope === 'selected') ? scoped.length : allSub.length;
  problemsBadgeCount.textContent = String(count);
}

function renderProblemsModal() {
  if (!problemsBody) return;
  document.querySelectorAll('.prob-scope-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.probScope === problemScope);
  });

  if (problemsSubLabel) {
    if (problemScope === 'selected' && selectedTopics.length > 0) {
      const names = selectedTopics.map(t => window.FormulaRegistry ? window.FormulaRegistry.getTopicLabel(t) : t).join(' + ');
      problemsSubLabel.textContent = `Tagged with: ${names}`;
    } else {
      problemsSubLabel.textContent = 'Showing all problems in current subject';
    }
  }

  const list = getMatchingProblems(problemScope);
  if (problemsCountText) {
    problemsCountText.textContent = `${list.length} problem${list.length === 1 ? '' : 's'}`;
  }

  if (list.length === 0) {
    problemsBody.innerHTML = `
      <div class="nb-well p-6 text-center space-y-2">
        <p class="text-sm font-bold">No hardcoded problems added yet</p>
        <p class="text-xs nb-muted leading-relaxed">
          Your problems list is intentionally empty until you submit problems to add into <code class="font-mono">problems.js</code>.
        </p>
      </div>
    `;
    return;
  }

  problemsBody.innerHTML = list.map((prob, idx) => {
    const tags = (prob.topics || []).map(t => {
      const lbl = window.FormulaRegistry ? window.FormulaRegistry.getTopicLabel(t) : t;
      return `<span class="prob-tag">${lbl}</span>`;
    }).join('');
    const givenHtml = Array.isArray(prob.given) && prob.given.length
      ? `<p class="text-xs nb-muted"><span class="font-bold uppercase tracking-wider text-[10px] mr-1">Given:</span>${prob.given.join(' · ')}</p>`
      : '';
    const stepsHtml = Array.isArray(prob.solutionSteps) && prob.solutionSteps.length
      ? `<div class="space-y-2 pt-2 border-t" style="border-color: var(--border-muted);">
          ${prob.solutionSteps.map((st, sIdx) => `
            <div class="text-xs sm:text-sm space-y-1">
              <p class="font-semibold">Step ${sIdx + 1}: ${st.text || ''}</p>
              ${st.latex ? `<div data-prob-latex="${st.latex.replace(/"/g, '&quot;')}" class="prob-step-latex overflow-x-auto"></div>` : ''}
            </div>
          `).join('')}
        </div>`
      : '';

    return `
      <article class="prob-card space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider nb-muted">Problem ${idx + 1}</p>
            <h4 class="text-sm sm:text-base font-bold">${prob.title || 'Untitled Problem'}</h4>
          </div>
          <div class="flex items-center gap-1 flex-wrap justify-end">${tags}</div>
        </div>
        <p class="text-xs sm:text-sm leading-relaxed">${prob.statement || ''}</p>
        ${givenHtml}
        <div class="pt-1 flex items-center gap-2">
          <button type="button" data-toggle-sol="${prob.id}" class="nb-btn h-8 px-3 text-xs font-semibold">
            Show Solution
          </button>
        </div>
        <div id="probSol-${prob.id}" class="hidden prob-answer-box space-y-2">
          <p class="text-xs sm:text-sm font-bold">Answer: ${prob.answer || '—'}</p>
          ${stepsHtml}
        </div>
      </article>
    `;
  }).join('');

  problemsBody.querySelectorAll('[data-prob-latex]').forEach(el => {
    const tex = el.getAttribute('data-prob-latex');
    if (tex && window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(tex, el, { displayMode: false, throwOnError: false });
      } catch (e) {
        el.textContent = tex;
      }
    } else if (tex) {
      el.textContent = tex;
    }
  });

  problemsBody.querySelectorAll('[data-toggle-sol]').forEach(btn => {
    btn.addEventListener('click', () => {
      const solEl = document.getElementById(`probSol-${btn.dataset.toggleSol}`);
      if (!solEl) return;
      const nowHidden = solEl.classList.toggle('hidden');
      btn.textContent = nowHidden ? 'Show Solution' : 'Hide Solution';
    });
  });
}

function openProblemsModal() {
  if (!problemsModal) return;
  if (currentScreen === 'home' || currentScreen === 'drill') {
    selectedTopics = [...homeSelectedTopics];
  }
  problemScope = selectedTopics.length > 0 ? 'selected' : 'all';
  renderProblemsModal();
  problemsModal.classList.remove('hidden');
  problemsModal.classList.add('flex');
}

function closeProblemsModal() {
  if (!problemsModal) return;
  problemsModal.classList.add('hidden');
  problemsModal.classList.remove('flex');
}

const studyModeBtn = document.getElementById('studyModeBtn');
const studyActions = document.getElementById('studyActions');
const studyProgressText = document.getElementById('studyProgressText');
const studyAgainBtn = document.getElementById('studyAgainBtn');
const studyGotItBtn = document.getElementById('studyGotItBtn');
const reviewQueuePill = document.getElementById('reviewQueuePill');
const recallSummaryModal = document.getElementById('recallSummaryModal');
const closeRecallSummaryBtn = document.getElementById('closeRecallSummaryBtn');
const summaryGotItCount = document.getElementById('summaryGotItCount');
const summaryReviewCount = document.getElementById('summaryReviewCount');
const summaryMessage = document.getElementById('summaryMessage');
const summaryReviewMissedBtn = document.getElementById('summaryReviewMissedBtn');
const summaryRestartBtn = document.getElementById('summaryRestartBtn');
const summaryExitBtn = document.getElementById('summaryExitBtn');
const summarySolveBtn = document.getElementById('summarySolveBtn');

const flagBtn = document.getElementById('flagBtn');
const flagBtnLabel = document.getElementById('flagBtnLabel');
const appToast = document.getElementById('appToast');

const detailTabVars = document.getElementById('detailTabVars');
const detailTabGuide = document.getElementById('detailTabGuide');
const detailTabCalc = document.getElementById('detailTabCalc');
const detailCard = document.getElementById('detailCard');
const detailSheetBackdrop = document.getElementById('detailSheetBackdrop');
const detailSheetHead = document.getElementById('detailSheetHead');
const detailSheetCloseBtn = document.getElementById('detailSheetCloseBtn');
const mobileDetailsBtn = document.getElementById('mobileDetailsBtn');
const mobileDetailsDot = document.getElementById('mobileDetailsDot');

function isDetailSheetOpen() {
  return !!(detailCard && detailCard.classList.contains('is-sheet-open'));
}

function openDetailSheet(tab = null) {
  if (!detailCard) return;
  if (tab) setDetailTab(tab);
  if (window.innerWidth >= 1024) return;
  detailCard.classList.add('is-sheet-open');
  if (detailSheetBackdrop) detailSheetBackdrop.classList.remove('hidden');
  if (mobileDetailsBtn) mobileDetailsBtn.setAttribute('aria-expanded', 'true');
  setTimeout(fitAllMath, 30);
}

function closeDetailSheet() {
  if (!detailCard) return;
  detailCard.classList.remove('is-sheet-open');
  if (detailSheetBackdrop) detailSheetBackdrop.classList.add('hidden');
  if (mobileDetailsBtn) mobileDetailsBtn.setAttribute('aria-expanded', 'false');
}
const guideTrapDot = document.getElementById('guideTrapDot');
const panelVars = document.getElementById('panelVars');
const panelGuide = document.getElementById('panelGuide');
const panelCalc = document.getElementById('panelCalc');

const trapBox = document.getElementById('trapBox');
const trapText = document.getElementById('trapText');
const intuitionBox = document.getElementById('intuitionBox');
const intuitionBody = document.getElementById('intuitionBody');
const guideEmptyMsg = document.getElementById('guideEmptyMsg');
const colorMatchBtn = document.getElementById('colorMatchBtn');

// ==================== UTILITY & PERSISTENCE ====================
function haptic(pattern = 10) {
  try {
    if (navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch (e) {}
}

function showToast() {}
function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function queryDeckSlides({ subject = activeSubject, topics = selectedTopics, onlyFlagged = flaggedOnly, doShuffle = shuffleMode } = {}) {
  let list = window.FormulaRegistry
    ? window.FormulaRegistry.getFormulas({ subjectId: subject, topics })
    : [...ALL_SLIDES];
  if (onlyFlagged) {
    list = list.filter(s => flaggedIds.has(s.id));
  }
  return doShuffle ? shuffleArray(list) : list;
}

function getValidSlideIdSet() {
  return new Set(ALL_SLIDES.map(s => s.id));
}

function getSubjectReviewIds(subject = activeSubject) {
  const valid = window.FormulaRegistry
    ? window.FormulaRegistry.getFormulas({ subjectId: subject })
    : ALL_SLIDES;
  return valid.filter(s => reviewQueue.has(s.id)).map(s => s.id);
}

function getSubjectFlaggedIds(subject = activeSubject) {
  const valid = window.FormulaRegistry
    ? window.FormulaRegistry.getFormulas({ subjectId: subject })
    : ALL_SLIDES;
  return valid.filter(s => flaggedIds.has(s.id)).map(s => s.id);
}

function loadFlaggedState() {
  try {
    const raw = localStorage.getItem('formulas-flagged');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const validIds = getValidSlideIdSet();
        const cleaned = parsed.filter(id => validIds.has(id));
        flaggedIds = new Set(cleaned);
        if (cleaned.length !== parsed.length) saveFlaggedState();
      }
    }
  } catch (e) {}
}

function saveFlaggedState() {
  try {
    localStorage.setItem('formulas-flagged', JSON.stringify([...flaggedIds]));
  } catch (e) {}
}

function loadReviewQueue() {
  try {
    const raw = localStorage.getItem('formulas-review-queue');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const validIds = getValidSlideIdSet();
        const cleaned = parsed.filter(id => validIds.has(id));
        reviewQueue = new Set(cleaned);
        if (cleaned.length !== parsed.length) saveReviewQueue();
      }
    }
  } catch (e) {}
}

function saveReviewQueue() {
  try {
    localStorage.setItem('formulas-review-queue', JSON.stringify([...reviewQueue]));
  } catch (e) {}
}

function clearReviewQueue(subject = activeSubject) {
  const ids = getSubjectReviewIds(subject);
  if (!ids.length) return;
  ids.forEach(id => reviewQueue.delete(id));
  saveReviewQueue();
  if (currentScreen === 'home') renderHomeView();
}

function loadMasteredIds() {
  try {
    const raw = localStorage.getItem('formulas-mastered');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const validIds = getValidSlideIdSet();
        const cleaned = parsed.filter(id => validIds.has(id));
        masteredIds = new Set(cleaned);
        if (cleaned.length !== parsed.length) saveMasteredIds();
      }
    }
  } catch (e) {}
}

function saveMasteredIds() {
  try {
    localStorage.setItem('formulas-mastered', JSON.stringify([...masteredIds]));
  } catch (e) {}
}

function saveSessionState() {
  if (currentScreen !== 'slides') return;
  try {
    const slideId = filteredSlides[currentIndex]?.id || null;
    const payload = {
      subject: activeSubject,
      topics: selectedTopics,
      flaggedOnly,
      slideId,
      shuffle: shuffleMode,
      studyMode
    };
    lastSavedSession = payload;
    localStorage.setItem('formulas-session', JSON.stringify(payload));
  } catch (e) {}
}
function updateTopicTriggerUI() {
  if (!topicTriggerLabel) return;
  const count = baseDeckCount;
  if (inReviewQueueRound) {
    topicTriggerLabel.textContent = `Review Set (${count})`;
    return;
  }
  if (flaggedOnly) {
    topicTriggerLabel.textContent = `Flagged (${count})`;
    return;
  }
  if (!selectedTopics.length) {
    topicTriggerLabel.textContent = `All Formulas (${count})`;
    return;
  }
  const names = selectedTopics.map(t => window.FormulaRegistry ? window.FormulaRegistry.getTopicLabel(t) : t);
  if (names.length === 1) {
    topicTriggerLabel.textContent = `${names[0]} (${count})`;
  } else if (names.length === 2) {
    topicTriggerLabel.textContent = `${names[0]} + ${names[1]} (${count})`;
  } else {
    topicTriggerLabel.textContent = `${names[0]} + ${names.length - 1} more (${count})`;
  }
}

function updateFlagUI() {
  const slide = filteredSlides[currentIndex];
  const isFlagged = !!(slide && flaggedIds.has(slide.id));
  if (flagBtn) {
    flagBtn.classList.toggle('is-flagged', isFlagged);
    flagBtn.setAttribute('aria-pressed', String(isFlagged));
  }
  if (flagBtnLabel) flagBtnLabel.textContent = isFlagged ? 'Flagged' : 'Flag';
}

function updateColorMatchUI() {
  if (!colorMatchBtn || !window.VarColors) return;
  const on = window.VarColors.isEnabled();
  colorMatchBtn.textContent = `Color Match: ${on ? 'On' : 'Off'}`;
  colorMatchBtn.classList.toggle('is-on', on);
  colorMatchBtn.setAttribute('aria-pressed', String(on));
}

function toggleFlagCurrent() {
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  if (flaggedIds.has(slide.id)) {
    flaggedIds.delete(slide.id);
    showToast('Removed from Flagged');
  } else {
    flaggedIds.add(slide.id);
    showToast('Flagged for review');
  }
  saveFlaggedState();
  updateFlagUI();
}

function toggleColorMatch() {
  if (!window.VarColors) return;
  const on = window.VarColors.toggle();
  updateColorMatchUI();
  refreshCurrentSlideColors();
  showToast(on ? 'Variable colors on' : 'Variable colors off');
}

// ==================== HOME LAUNCHER SCREEN ====================
const TOPIC_VISUALS = {
  'triangles': {
    tint: 'tint-indigo',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="14,4 4,23 24,23"/><line x1="14" y1="4" x2="14" y2="23" stroke-dasharray="2.5 2.5"/></svg>`
  },
  'quadrilaterals': {
    tint: 'tint-amber',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="7,7 24,7 21,21 4,21"/></svg>`
  },
  'polygons': {
    tint: 'tint-violet',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="14,3 23,8.5 23,19.5 14,25 5,19.5 5,8.5"/></svg>`
  },
  'circles': {
    tint: 'tint-mint',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="9.5"/><line x1="14" y1="14" x2="23.5" y2="14"/><circle cx="14" cy="14" r="1.5" fill="currentColor"/></svg>`
  },
  'prisms-cylinders': {
    tint: 'tint-sky',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><ellipse cx="14" cy="7.5" rx="8" ry="3.2"/><path d="M6,7.5 V20.5 C6,22.3 9.6,23.7 14,23.7 C18.4,23.7 22,22.3 22,20.5 V7.5"/></svg>`
  },
  'pyramids-cones': {
    tint: 'tint-rose',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M14,4 L5,21 C5,22.8 9,24 14,24 C19,24 23,22.8 23,21 Z"/><ellipse cx="14" cy="21" rx="9" ry="2.8" stroke-dasharray="2.5 2.5"/></svg>`
  },
  'spheres': {
    tint: 'tint-mint',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="9.5"/><ellipse cx="14" cy="14" rx="9.5" ry="3.6"/></svg>`
  },
  'solids-general': {
    tint: 'tint-indigo',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="14" cy="14" rx="10" ry="6"/><ellipse cx="14" cy="14" rx="4.2" ry="2.2"/></svg>`
  }
};

function syncHeaderForScreen() {
  document.body.dataset.screen = currentScreen;
  const onHome = currentScreen === 'home';
  const onSlides = currentScreen === 'slides';
  const onDrill = currentScreen === 'drill';

  if (homeView) homeView.classList.toggle('hidden', !onHome);
  if (slideStageEl) slideStageEl.classList.toggle('hidden', !onSlides);
  if (slideFooter) slideFooter.classList.toggle('hidden', !onSlides);
  if (drillStageEl) drillStageEl.classList.toggle('hidden', !onDrill);

  if (homeBackBtn) {
    homeBackBtn.classList.toggle('hidden', onHome);
    homeBackBtn.classList.toggle('flex', !onHome);
  }
  if (homeBrandBtn) {
    homeBrandBtn.classList.toggle('hidden', !onHome);
    homeBrandBtn.classList.toggle('flex', onHome);
  }

  if (topicTriggerBtn) {
    topicTriggerBtn.classList.toggle('hidden', !onSlides);
    topicTriggerBtn.classList.toggle('inline-flex', onSlides);
  }
  if (studyModeBtn) {
    studyModeBtn.classList.toggle('hidden', !onSlides);
    studyModeBtn.classList.toggle('flex', onSlides);
  }
  if (problemsBtn) {
    problemsBtn.classList.toggle('hidden', !onSlides);
    problemsBtn.classList.toggle('flex', onSlides);
  }
  if (overviewBtnEl) {
    overviewBtnEl.classList.toggle('hidden', onDrill);
    overviewBtnEl.classList.toggle('flex', !onDrill);
  }
}
let builtHomeSubject = null;

function buildHomeGrid() {
  if (!homeView || !window.FormulaRegistry) return;
  builtHomeSubject = activeSubject;

  const subjects = window.FormulaRegistry.getSubjects();
  homeSubjectChips.innerHTML = subjects.map(sub => {
    const isPlanned = sub.status === 'planned';
    const isActive = sub.id === activeSubject;
    return `
      <button type="button" data-home-sub="${sub.id}" class="subject-chip ${isActive ? 'is-active' : ''}" ${isPlanned ? 'disabled' : ''}>
        ${sub.shortName}
      </button>
    `;
  }).join('');

  const topics = window.FormulaRegistry.getTopics(activeSubject);
  const grouped = new Map();
  topics.forEach(t => {
    const g = t.group === '2D Plane Geometry' ? '2D' : t.group === '3D Solid Mensuration' ? '3D' : (t.group || 'Topics');
    if (!grouped.has(g)) grouped.set(g, []);
    grouped.get(g).push(t);
  });

  let topicsHtml = '';
  grouped.forEach((items, groupName) => {
    topicsHtml += `
      <div class="space-y-2">
        <p class="text-[11px] font-bold uppercase tracking-wider nb-muted">${groupName}</p>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          ${items.map(t => {
            const cnt = window.FormulaRegistry.getTopicCount(t.id, activeSubject);
            const vis = TOPIC_VISUALS[t.id] || { tint: 'tint-indigo', svg: '' };
            return `
              <button type="button" data-home-topic="${t.id}" class="bento-card">
                <div class="flex items-start justify-between gap-2 w-full">
                  <div class="bento-art ${vis.tint}">${vis.svg}</div>
                  <div class="bento-badge-row">
                    <span class="bento-count tabular-nums">${cnt}</span>
                    <span class="bento-check" aria-hidden="true">
                      <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </span>
                  </div>
                </div>
                <div class="w-full space-y-1.5">
                  <p class="text-xs sm:text-sm font-bold leading-tight truncate">${t.name}</p>
                  <div class="bento-bar-track">
                    <div class="bento-bar-fill" style="width:0%"></div>
                  </div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  });
  homeTopicGroups.innerHTML = topicsHtml;

  homeTopicGroups.querySelectorAll('[data-home-topic]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.homeTopic;
      if (homeSelectedTopics.includes(id)) {
        homeSelectedTopics = homeSelectedTopics.filter(x => x !== id);
      } else {
        homeSelectedTopics = [...homeSelectedTopics, id];
      }
      renderHomeView();
    });
  });
}

function renderHomeView() {
  if (!homeView || !window.FormulaRegistry) return;

  if (builtHomeSubject !== activeSubject || !homeTopicGroups.children.length) {
    buildHomeGrid();
  }

  // Overall mastery counter
  const subjectFormulas = window.FormulaRegistry.getFormulas({ subjectId: activeSubject });
  const masteredCount = subjectFormulas.filter(f => masteredIds.has(f.id)).length;
  if (homeMasteryPill) {
    homeMasteryPill.textContent = `${masteredCount}/${subjectFormulas.length} mastered`;
  }

  // Subject-scoped Quick Row (Resume / Missed with Clear / Flagged)
  const quickPills = [];
  const resumeSlide = (lastSavedSession && lastSavedSession.slideId)
    ? window.FormulaRegistry.getFormulaById(lastSavedSession.slideId)
    : null;
  if (resumeSlide) {
    quickPills.push(`<button type="button" id="homeQuickResumeBtn" class="quick-pill">&#9654; Resume</button>`);
  }

  const subReviewIds = getSubjectReviewIds(activeSubject);
  if (subReviewIds.length > 0) {
    quickPills.push(`
      <div class="quick-pill-group">
        <button type="button" id="homeQuickReviewBtn" class="quick-pill-main">&#8634; Missed (${subReviewIds.length})</button>
        <button type="button" id="homeClearMissedBtn" class="quick-pill-clear" title="Clear Missed" aria-label="Clear Missed">
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    `);
  }

  const subFlaggedIds = getSubjectFlaggedIds(activeSubject);
  if (subFlaggedIds.length > 0) {
    quickPills.push(`<button type="button" id="homeQuickFlaggedBtn" class="quick-pill">&#9733; Flagged (${subFlaggedIds.length})</button>`);
  }

  if (homeQuickRow) {
    if (quickPills.length > 0) {
      homeQuickRow.innerHTML = quickPills.join('');
      homeQuickRow.classList.remove('hidden');

      const resBtn = document.getElementById('homeQuickResumeBtn');
      if (resBtn) {
        resBtn.addEventListener('click', () => {
          if (!lastSavedSession) return;
          studyMode = !!lastSavedSession.studyMode;
          homeMode = studyMode ? 'recall' : 'view';
          showSlideView();
          applyDeckSelection({
            topics: Array.isArray(lastSavedSession.topics) ? lastSavedSession.topics : [],
            onlyFlagged: !!(lastSavedSession.flaggedOnly && getSubjectFlaggedIds(activeSubject).length > 0),
            doShuffle: !!lastSavedSession.shuffle,
            targetSlideId: lastSavedSession.slideId || null
          });
        });
      }

      const revBtn = document.getElementById('homeQuickReviewBtn');
      if (revBtn) revBtn.addEventListener('click', () => startReviewQueueSession());

      const clearMissedBtn = document.getElementById('homeClearMissedBtn');
      if (clearMissedBtn) clearMissedBtn.addEventListener('click', () => clearReviewQueue(activeSubject));

      const flgBtn = document.getElementById('homeQuickFlaggedBtn');
      if (flgBtn) {
        flgBtn.addEventListener('click', () => {
          studyMode = (homeMode === 'recall');
          showSlideView();
          applyDeckSelection({ topics: [], onlyFlagged: true, doShuffle: homeShuffle });
        });
      }
    } else {
      homeQuickRow.classList.add('hidden');
      homeQuickRow.innerHTML = '';
    }
  }

  // Patch Bento cards in-place (zero DOM teardown or layout jank)
  const selectedSet = new Set(homeSelectedTopics);
  homeTopicGroups.querySelectorAll('[data-home-topic]').forEach(btn => {
    const id = btn.dataset.homeTopic;
    btn.classList.toggle('is-selected', selectedSet.has(id));
    const list = window.FormulaRegistry.getFormulas({ subjectId: activeSubject, topics: [id] });
    const cnt = list.length;
    const done = list.filter(f => masteredIds.has(f.id)).length;
    const pct = cnt > 0 ? Math.round((done / cnt) * 100) : 0;
    const fill = btn.querySelector('.bento-bar-fill');
    if (fill) fill.style.width = `${pct}%`;
  });

  if (homeSelectedLabel) {
    if (homeSelectedTopics.length > 0) {
      const names = homeSelectedTopics.map(t => window.FormulaRegistry.getTopicLabel(t)).join(' + ');
      homeSelectedLabel.textContent = names;
      homeSelectedLabel.classList.remove('nb-muted');
      homeSelectedLabel.classList.add('nb-accent');
      if (homeClearTopicsBtn) homeClearTopicsBtn.classList.remove('opacity-0', 'pointer-events-none');
    } else {
      homeSelectedLabel.textContent = 'All topics';
      homeSelectedLabel.classList.add('nb-muted');
      homeSelectedLabel.classList.remove('nb-accent');
      if (homeClearTopicsBtn) homeClearTopicsBtn.classList.add('opacity-0', 'pointer-events-none');
    }
  }

  // Dock state
  if (homeModeViewBtn) homeModeViewBtn.classList.toggle('is-active', homeMode === 'view');
  if (homeModeRecallBtn) homeModeRecallBtn.classList.toggle('is-active', homeMode === 'recall');
  if (homeModeDrillBtn) homeModeDrillBtn.classList.toggle('is-active', homeMode === 'drill');
  if (homeDrillKindBar) {
    homeDrillKindBar.classList.toggle('hidden', homeMode !== 'drill');
    homeDrillKindBar.querySelectorAll('[data-home-drill-kind]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.homeDrillKind === homeDrillKind);
    });
  }
  if (homeShuffleBtn) {
    homeShuffleBtn.classList.toggle('is-active', homeShuffle);
    homeShuffleBtn.setAttribute('aria-pressed', String(homeShuffle));
  }

  const matchCount = queryDeckSlides({
    subject: activeSubject,
    topics: homeSelectedTopics,
    onlyFlagged: false,
    doShuffle: false
  }).length;

  const verb = homeMode === 'drill' ? 'Drill' : homeMode === 'recall' ? 'Recall' : 'Start';
  homeStartBtn.textContent = `${verb} (${matchCount})`;
  homeStartBtn.disabled = matchCount === 0;

  const probCount = window.FormulaRegistry.getProblems({
    subjectId: activeSubject,
    topics: homeSelectedTopics.length > 0 ? homeSelectedTopics : null
  }).length;
  if (homeSolveLabel) {
    homeSolveLabel.textContent = String(probCount);
  }
}
function showHomeView() {
  clearSpotlight(true);
  currentScreen = 'home';
  if (window.FormulaDrill) window.FormulaDrill.stop();
  Engine3D.stop();
  closeDetailSheet();
  closeRecallSummary();
  closeViewDoneModal();
  closeTopicModal();
  try {
    const rawSession = localStorage.getItem('formulas-session');
    if (rawSession) lastSavedSession = JSON.parse(rawSession);
  } catch (e) {}
  syncHeaderForScreen();
  renderHomeView();
  const scroller = homeView ? homeView.querySelector('.home-scroll') : null;
  if (scroller) scroller.scrollTop = 0;
}

function showSlideView() {
  if (window.FormulaDrill) window.FormulaDrill.stop();
  currentScreen = 'slides';
  syncHeaderForScreen();
}

function showDrillView(slidesList) {
  clearSpotlight(true);
  closeDetailSheet();
  closeRecallSummary();
  closeTopicModal();
  currentScreen = 'drill';
  syncHeaderForScreen();
  if (window.FormulaDrill) window.FormulaDrill.start(slidesList, homeDrillKind);
}
// ==================== MULTI-SELECT TOPIC PICKER MODAL ====================
function renderTopicPicker() {
  if (!window.FormulaRegistry) return;

  // Subjects row
  const subjects = window.FormulaRegistry.getSubjects();
  subjectChips.innerHTML = subjects.map(sub => {
    const isPlanned = sub.status === 'planned';
    const isActive = sub.id === activeSubject;
    return `
      <button type="button" data-sub-id="${sub.id}" class="subject-chip ${isActive ? 'is-active' : ''}" ${isPlanned ? 'disabled' : ''}>
        ${sub.shortName}${isPlanned ? ' · Soon' : ''}
      </button>
    `;
  }).join('');

  // Group topics by their group header
  const topics = window.FormulaRegistry.getTopics(activeSubject);
  const grouped = new Map();
  topics.forEach(t => {
    const g = t.group || 'Topics';
    if (!grouped.has(g)) grouped.set(g, []);
    grouped.get(g).push(t);
  });

  const flaggedCount = getSubjectFlaggedIds(activeSubject).length;
  const reviewCount = getSubjectReviewIds(activeSubject).length;
  let html = `
    <div>
      <p class="text-[11px] font-bold uppercase tracking-wider nb-muted mb-2">Quick Set</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" id="pickFlaggedChip" class="topic-chip ${draftFlaggedOnly ? 'is-selected' : ''}" ${flaggedCount === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
          <span>&#9733; Flagged Only</span>
          <span class="topic-chip-count">${flaggedCount}</span>
        </button>
        <button type="button" id="pickReviewSetChip" class="topic-chip" ${reviewCount === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
          <span>&#8634; Review Set</span>
          <span class="topic-chip-count">${reviewCount}</span>
        </button>
      </div>
    </div>
  `;

  grouped.forEach((items, groupName) => {
    html += `
      <div>
        <p class="text-[11px] font-bold uppercase tracking-wider nb-muted mb-2">${groupName}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${items.map(t => {
            const cnt = window.FormulaRegistry.getTopicCount(t.id, activeSubject);
            const selected = !draftFlaggedOnly && draftTopics.includes(t.id);
            return `
              <button type="button" data-pick-topic="${t.id}" class="topic-chip ${selected ? 'is-selected' : ''}">
                <span class="truncate">${t.name}</span>
                <span class="topic-chip-count">${cnt}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  });

  topicPickerBody.innerHTML = html;

  // Bind chip events
  const flaggedChip = document.getElementById('pickFlaggedChip');
  if (flaggedChip && flaggedCount > 0) {
    flaggedChip.addEventListener('click', () => {
      draftFlaggedOnly = !draftFlaggedOnly;
      if (draftFlaggedOnly) draftTopics = [];
      renderTopicPicker();
    });
  }

  const reviewSetChip = document.getElementById('pickReviewSetChip');
  if (reviewSetChip && reviewCount > 0) {
    reviewSetChip.addEventListener('click', () => {
      closeTopicModal();
      startReviewQueueSession();
    });
  }

  topicPickerBody.querySelectorAll('[data-pick-topic]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.pickTopic;
      draftFlaggedOnly = false;
      if (draftTopics.includes(id)) {
        draftTopics = draftTopics.filter(x => x !== id);
      } else {
        draftTopics = [...draftTopics, id];
      }
      renderTopicPicker();
    });
  });

  // Update footer controls & live count
  const previewCount = queryDeckSlides({
    subject: activeSubject,
    topics: draftTopics,
    onlyFlagged: draftFlaggedOnly,
    doShuffle: false
  }).length;

  topicShuffleBtn.classList.toggle('is-active', draftShuffle);
  topicShuffleBtn.setAttribute('aria-pressed', String(draftShuffle));
  topicSelectAllBtn.classList.toggle('is-active', !draftFlaggedOnly && draftTopics.length === 0);
  topicApplyBtn.textContent = `Review ${previewCount} Formula${previewCount === 1 ? '' : 's'}`;
  topicApplyBtn.disabled = previewCount === 0;
}

function openTopicModal() {
  draftTopics = [...selectedTopics];
  draftFlaggedOnly = flaggedOnly;
  draftShuffle = shuffleMode;
  renderTopicPicker();
  topicModal.classList.remove('hidden');
  topicModal.classList.add('flex');
}

function closeTopicModal() {
  topicModal.classList.add('hidden');
  topicModal.classList.remove('flex');
}

function applyDeckSelection({ topics = [], onlyFlagged = false, doShuffle = shuffleMode, targetSlideId = null } = {}) {
  inReviewQueueRound = false;
  selectedTopics = [...topics];
  flaggedOnly = onlyFlagged && flaggedIds.size > 0;
  shuffleMode = doShuffle;
  if (!flaggedOnly) {
    homeSelectedTopics = [...selectedTopics];
    homeShuffle = shuffleMode;
  }
  sessionMastered.clear();

  filteredSlides = queryDeckSlides({
    subject: activeSubject,
    topics: selectedTopics,
    onlyFlagged: flaggedOnly,
    doShuffle: shuffleMode
  });
  baseDeckCount = filteredSlides.length;

  if (targetSlideId) {
    const found = filteredSlides.findIndex(s => s.id === targetSlideId);
    currentIndex = found >= 0 ? found : 0;
  } else {
    currentIndex = 0;
  }

  updateTopicTriggerUI();
  updateProblemsBadge();
  renderSlide('fade');
}

// ==================== MATH, BREAKDOWNS & INSPECTOR (STRICT 1 FORMULA) ====================
function getSlideMeta(slide) {
  return (window.SLIDE_NOTES && slide && window.SLIDE_NOTES[slide.id]) ? window.SLIDE_NOTES[slide.id] : null;
}

function fitMathToBox(boxEl, innerEl) {
  if (!boxEl || !innerEl || boxEl.classList.contains('hidden')) return;
  const target = innerEl.querySelector('.katex') || innerEl.querySelector('.math-fallback') || innerEl;
  target.style.fontSize = '';
  innerEl.style.transform = '';

  const style = getComputedStyle(boxEl);
  const padX = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
  const availW = boxEl.clientWidth - padX - 4;
  if (availW <= 40) return;

  const contentW = innerEl.scrollWidth;
  if (contentW > availW) {
    const ratio = (availW / contentW) * 0.96;
    const basePx = parseFloat(getComputedStyle(target).fontSize) || 24;
    const nextPx = Math.max(12, basePx * ratio);
    target.style.fontSize = `${nextPx.toFixed(2)}px`;

    const afterW = innerEl.scrollWidth;
    if (afterW > availW) {
      const scale = Math.max(0.55, (availW / afterW) * 0.97);
      innerEl.style.transform = `scale(${scale.toFixed(3)})`;
    }
  }
}

function fitAllMath() {
  requestAnimationFrame(() => {
    fitMathToBox(formulaBox, formulaOutput);
    fitMathToBox(breakdownStrip, breakdownOutput);
  });
}

function renderMath(slide) {
  if (!slide) return;
  if (window.katex && typeof window.katex.render === 'function') {
    try {
      window.katex.render(slide.latex, formulaOutput, {
        displayMode: true,
        throwOnError: false
      });
      if (window.VarColors) window.VarColors.colorizeFormula(formulaOutput, slide.id);
      applyFormulaSpotlight(formulaOutput, slide);
      fitAllMath();
      return;
    } catch (err) {}
  }
  formulaOutput.innerHTML = `<div class="math-fallback">${slide.fallbackHtml}</div>`;
  if (window.VarColors) window.VarColors.colorizeFormula(formulaOutput, slide.id);
  fitAllMath();
}

function renderBreakdown(slide) {
  if (!breakdownStrip || !breakdownOutput || !window.FormulaBreakdowns) return;
  const masked = studyMode && !isFormulaRevealed;
  if (!slide || masked) {
    breakdownStrip.classList.add('hidden');
    breakdownOutput.innerHTML = '';
    return;
  }

  const bd = window.FormulaBreakdowns.get(slide.id, null);
  if (!bd) {
    breakdownStrip.classList.add('hidden');
    breakdownOutput.innerHTML = '';
    return;
  }

  breakdownStrip.classList.remove('hidden');
  if (window.katex && typeof window.katex.render === 'function') {
    try {
      window.katex.render(bd.latex, breakdownOutput, {
        displayMode: true,
        throwOnError: false
      });
      if (window.VarColors) window.VarColors.colorizeFormula(breakdownOutput, slide.id);
      fitAllMath();
      return;
    } catch (e) {}
  }
  breakdownOutput.innerHTML = `<span class="breakdown-fallback">${bd.fallback}</span>`;
  fitAllMath();
}

function applySvgSpotlight(container, slideId) {
  if (!container || spotlightVars.size === 0) return;
  const svg = container.querySelector('svg');
  if (!svg) return;
  const dark = document.documentElement.classList.contains('dark');
  const activeCols = new Set([...spotlightVars].map(v => getSpotlightColor(slideId, v, dark).toLowerCase()));
  svg.querySelectorAll('line, path, circle, ellipse, polygon, rect, polyline, text').forEach((el) => {
    const st = (el.getAttribute('stroke') || '').toLowerCase();
    const fl = (el.getAttribute('fill') || '').toLowerCase();
    if (activeCols.has(st) || activeCols.has(fl)) {
      el.classList.add('svg-spot-pulse');
      if (el.tagName.toLowerCase() !== 'text') {
        const w = parseFloat(el.getAttribute('stroke-width') || '0');
        if (w > 0) el.setAttribute('stroke-width', String((w + 1.5).toFixed(1)));
      }
    } else if (el.tagName.toLowerCase() === 'text') {
      el.classList.add('svg-spot-dim');
    }
  });
}

function getFormulaVarKeys(slide) {
  const set = new Set();
  if (!slide || !Array.isArray(slide.legend)) return set;
  slide.legend.forEach(([sym]) => {
    parseLegendKeys(sym).forEach(k => set.add(k));
  });
  return set;
}

function applyFormulaSpotlight(container, slide) {
  if (!container || !slide) return;
  const validKeys = getFormulaVarKeys(slide);
  const hasSpot = spotlightVars.size > 0;
  const compactSpot = new Set([...spotlightVars].map(k => k.replace('_', '')));

  container.querySelectorAll('.katex-spot-hit, .katex-spot-dim').forEach((el) => {
    el.classList.remove('katex-spot-hit', 'katex-spot-dim');
  });

  const nodes = container.querySelectorAll('.mord.mathnormal, .mord.mathdefault, .math-var');
  nodes.forEach((node) => {
    const raw = (node.textContent || '').trim();
    if (!raw || raw.length > 3) return;
    const parentMord = node.closest('.mord');
    const fullText = parentMord ? (parentMord.textContent || '').replace(/\s+/g, '') : raw;
    let key = validKeys.has(raw) ? raw : null;
    if (!key) {
      for (const vk of validKeys) {
        if (vk.replace('_', '') === fullText) { key = vk; break; }
      }
    }
    if (!key) return;

    node.dataset.spotVar = key;
    if (hasSpot) {
      const hit = spotlightVars.has(key) || compactSpot.has(fullText);
      node.classList.toggle('katex-spot-hit', hit);
      node.classList.toggle('katex-spot-dim', !hit);
    }
  });
}

function renderSpotlightChips(slide) {
  if (!spotBar || !spotChips) return;
  const masked = studyMode && !isFormulaRevealed;
  if (!slide || masked) {
    spotBar.classList.add('hidden');
    return;
  }

  const entries = slide.legend
    .map(([sym, desc]) => ({ sym, desc, keys: parseLegendKeys(sym) }))
    .filter(e => e.keys.length > 0);

  if (!entries.length) {
    spotBar.classList.add('hidden');
    return;
  }

  const dark = document.documentElement.classList.contains('dark');
  spotBar.classList.remove('hidden');

  spotChips.innerHTML = entries.map((e) => {
    const isActive = e.keys.length > 0 && e.keys.every(k => spotlightVars.has(k));
    return `
      <button type="button" data-spot-keys="${e.keys.join(',')}" class="spot-chip ${isActive ? 'is-active' : ''}" aria-pressed="${isActive}">
        <span class="font-math italic">${e.sym}</span>
      </button>
    `;
  }).join('');

  spotChips.querySelectorAll('[data-spot-keys]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const keys = btn.dataset.spotKeys.split(',').filter(Boolean);
      toggleSpotlight(keys);
    });
  });

  if (spotReadout) {
    if (spotlightVars.size > 0) {
      const activeEntry = entries.find(e => e.keys.some(k => spotlightVars.has(k)));
      if (activeEntry) {
        spotReadout.textContent = `= ${activeEntry.desc}`;
        spotReadout.classList.remove('hidden');
      } else {
        spotReadout.classList.add('hidden');
      }
    } else {
      spotReadout.classList.add('hidden');
    }
  }
}

function setSpotlight(keys) {
  const next = new Set((keys || []).map(normalizeVarKey).filter(Boolean));
  spotlightVars = next;
  haptic(6);
  refreshSpotlightUI();
}

function toggleSpotlight(keys) {
  const norm = (keys || []).map(normalizeVarKey).filter(Boolean);
  const same = norm.length > 0 && norm.length === spotlightVars.size && norm.every(k => spotlightVars.has(k));
  spotlightVars = same ? new Set() : new Set(norm);
  haptic(6);
  refreshSpotlightUI();
}

function clearSpotlight(silent = false) {
  if (spotlightVars.size === 0) return;
  spotlightVars.clear();
  if (!silent) refreshSpotlightUI();
}

function refreshSpotlightUI() {
  if (currentScreen !== 'slides') return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  renderSpotlightChips(slide);
  renderLegend(slide);
  applyFormulaSpotlight(formulaOutput, slide);
  if (slide.category === '2d') {
    svgContainer.innerHTML = get2DSVG(slide.id);
    applySvgSpotlight(svgContainer, slide.id);
  } else {
    Engine3D.requestRender();
  }
}
function renderLegend(slide) {
  const hasSpot = spotlightVars.size > 0;
  variableLegend.innerHTML = slide.legend
    .map(([sym, desc]) => {
      const keys = parseLegendKeys(sym);
      const isActive = hasSpot && keys.length > 0 && keys.some(k => spotlightVars.has(k));
      const isDim = hasSpot && keys.length > 0 && !isActive;
      const formatted = window.VarColors ? window.VarColors.formatLegendSymbol(sym, slide.id) : sym;
      return `
        <div data-legend-keys="${keys.join(',')}" class="legend-row flex items-baseline gap-2 ${isActive ? 'is-spot-active' : ''} ${isDim ? 'is-spot-dim' : ''}">
          <span class="font-math italic font-semibold text-base nb-accent shrink-0 min-w-[2.4rem]">${formatted}</span>
          <span class="nb-muted leading-snug">= ${desc}</span>
        </div>
      `;
    })
    .join('');

  variableLegend.querySelectorAll('[data-legend-keys]').forEach((row) => {
    const raw = row.dataset.legendKeys;
    if (!raw) return;
    row.addEventListener('click', () => {
      toggleSpotlight(raw.split(',').filter(Boolean));
    });
  });
}

function setDetailTab(tab) {
  const masked = studyMode && !isFormulaRevealed;
  const target = (masked && tab !== 'vars') ? 'vars' : tab;
  activeDetailTab = target;

  const tabs = [
    [detailTabVars, panelVars, 'vars'],
    [detailTabGuide, panelGuide, 'guide'],
    [detailTabCalc, panelCalc, 'calc']
  ];
  tabs.forEach(([btn, panel, key]) => {
    const active = key === target;
    if (btn) {
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    }
    if (panel) panel.classList.toggle('hidden', !active);
  });

  if (target === 'calc' && window.FormulaCalc) {
    window.FormulaCalc.refreshColors();
  }
}

function renderSlideNotes(slide) {
  const meta = getSlideMeta(slide);
  const masked = studyMode && !isFormulaRevealed;

  if (detailTabGuide) detailTabGuide.disabled = masked;
  if (detailTabCalc) detailTabCalc.disabled = masked || !(window.FormulaCalc && window.FormulaCalc.hasSpec(slide.id));

  const hasTrap = !!(meta && meta.trap);
  const hasIntuition = !!(meta && meta.intuition);

  if (guideTrapDot) guideTrapDot.classList.toggle('hidden', !hasTrap || masked);
  if (mobileDetailsDot) mobileDetailsDot.classList.toggle('hidden', !hasTrap || masked);

  if (hasTrap && !masked) {
    trapText.textContent = meta.trap;
    trapBox.classList.remove('hidden');
  } else {
    trapBox.classList.add('hidden');
  }

  if (hasIntuition && !masked) {
    intuitionBody.textContent = meta.intuition;
    intuitionBox.classList.remove('hidden');
  } else {
    intuitionBox.classList.add('hidden');
  }

  if (guideEmptyMsg) {
    guideEmptyMsg.classList.toggle('hidden', hasTrap || hasIntuition);
  }

  renderSpotlightChips(slide);
  renderBreakdown(slide);

  if (window.FormulaCalc) {
    window.FormulaCalc.render(slide, masked);
  }

  if (masked && activeDetailTab !== 'vars') {
    setDetailTab('vars');
  } else {
    setDetailTab(activeDetailTab);
  }
}

function refreshCurrentSlideColors() {
  if (currentScreen !== 'slides') return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  renderMath(slide);
  renderBreakdown(slide);
  renderLegend(slide);
  if (slide.category === '2d') {
    svgContainer.innerHTML = get2DSVG(slide.id);
    applySvgSpotlight(svgContainer, slide.id);
  } else {
    Engine3D.requestRender();
  }
  updateMeasurePill(slide);
  if (window.FormulaCalc) window.FormulaCalc.refreshColors();
}
// ==================== RECALL MODE & REVIEW QUEUE ====================
function updateStudyUI(statusMsg = '', syncNotes = true) {
  studyModeBtn.classList.toggle('is-active', studyMode);
  studyModeBtn.setAttribute('aria-pressed', String(studyMode));

  if (!studyMode) {
    formulaBox.classList.remove('is-masked');
    studyActions.classList.add('hidden');
    return;
  }

  formulaBox.classList.toggle('is-masked', !isFormulaRevealed);
  studyActions.classList.toggle('hidden', !isFormulaRevealed);

  const baseText = `Got it: ${sessionMastered.size} / ${baseDeckCount}`;
  studyProgressText.textContent = statusMsg ? `${baseText} · ${statusMsg}` : baseText;

  if (reviewQueuePill) {
    const qSize = getSubjectReviewIds(activeSubject).length;
    reviewQueuePill.textContent = `Missed (${qSize})`;
    reviewQueuePill.classList.toggle('hidden', qSize === 0 || inReviewQueueRound);
  }

  if (syncNotes) {
    const curSlide = filteredSlides[currentIndex];
    if (curSlide) renderSlideNotes(curSlide);
  }
}

function revealFormula() {
  if (!studyMode || isFormulaRevealed) return;
  isFormulaRevealed = true;
  haptic(8);
  updateStudyUI('', true);
}

function openRecallSummary() {
  if (!recallSummaryModal) return;
  const reviewCount = getSubjectReviewIds(activeSubject).length;
  summaryGotItCount.textContent = String(sessionMastered.size);
  summaryReviewCount.textContent = String(reviewCount);

  if (reviewCount > 0) {
    summaryReviewMissedBtn.textContent = `Review Missed (${reviewCount})`;
    summaryReviewMissedBtn.classList.remove('hidden');
  } else {
    summaryReviewMissedBtn.classList.add('hidden');
  }

  if (summarySolveBtn) {
    const probCount = getMatchingProblems('selected').length;
    summarySolveBtn.textContent = probCount > 0
      ? `Solve Problems (${probCount})`
      : 'Solve Problems';
  }

  recallSummaryModal.classList.remove('hidden');
  recallSummaryModal.classList.add('flex');
}

function closeRecallSummary() {
  if (!recallSummaryModal) return;
  recallSummaryModal.classList.add('hidden');
  recallSummaryModal.classList.remove('flex');
}

function openViewDoneModal() {
  if (!viewDoneModal) return;
  const label = topicTriggerLabel ? topicTriggerLabel.textContent : `${filteredSlides.length} formulas`;
  if (viewDoneSub) viewDoneSub.textContent = label;
  if (viewDoneSolveBtn) {
    const pCnt = getMatchingProblems('selected').length;
    viewDoneSolveBtn.textContent = pCnt > 0 ? `Solve Problems (${pCnt})` : 'Solve Problems';
  }
  viewDoneModal.classList.remove('hidden');
  viewDoneModal.classList.add('flex');
}

function closeViewDoneModal() {
  if (!viewDoneModal) return;
  viewDoneModal.classList.add('hidden');
  viewDoneModal.classList.remove('flex');
}

function startReviewQueueSession() {
  const ids = getSubjectReviewIds(activeSubject);
  if (ids.length === 0) return;
  closeRecallSummary();
  showSlideView();
  studyMode = true;
  inReviewQueueRound = true;
  sessionMastered.clear();
  filteredSlides = window.FormulaRegistry
    ? window.FormulaRegistry.getFormulas({ subjectId: activeSubject, ids })
    : ALL_SLIDES.filter(s => ids.includes(s.id));
  if (shuffleMode) filteredSlides = shuffleArray(filteredSlides);
  baseDeckCount = filteredSlides.length;
  currentIndex = 0;
  isFormulaRevealed = false;
  updateTopicTriggerUI();
  renderSlide('up');
}

function toggleStudyMode() {
  closeRecallSummary();
  studyMode = !studyMode;
  inReviewQueueRound = false;
  sessionMastered.clear();
  const currentId = filteredSlides[currentIndex]?.id;
  filteredSlides = queryDeckSlides();
  baseDeckCount = filteredSlides.length;
  const restoredIdx = filteredSlides.findIndex(s => s.id === currentId);
  currentIndex = restoredIdx >= 0 ? restoredIdx : 0;
  isFormulaRevealed = !studyMode;
  renderSlide('fade');
}

function markReviewAgain() {
  if (!studyMode) return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  sessionMastered.delete(slide.id);
  if (masteredIds.has(slide.id)) {
    masteredIds.delete(slide.id);
    saveMasteredIds();
  }
  reviewQueue.add(slide.id);
  saveReviewQueue();

  if (currentIndex < filteredSlides.length - 1) {
    currentIndex++;
    renderSlide('next');
  } else {
    openRecallSummary();
  }
}

function markGotIt() {
  if (!studyMode) return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  sessionMastered.add(slide.id);
  masteredIds.add(slide.id);
  saveMasteredIds();
  if (reviewQueue.has(slide.id)) {
    reviewQueue.delete(slide.id);
    saveReviewQueue();
  }

  if (currentIndex < filteredSlides.length - 1) {
    currentIndex++;
    renderSlide('up');
  } else {
    openRecallSummary();
  }
}
// ==================== CORE SLIDE RENDERING ====================
function renderSlide(direction = 'fade') {
  clearSpotlight(true);
  closeDetailSheet();
  const slide = filteredSlides[currentIndex];
  if (!slide) return;

  slideContainer.style.transition = '';
  slideContainer.style.transform = '';
  slideContainer.style.opacity = '';
  const stampEl = document.getElementById('swipeStamp');
  if (stampEl) {
    stampEl.style.opacity = '0';
    stampEl.className = 'swipe-stamp';
  }
  slideContainer.classList.remove('anim-next', 'anim-prev', 'anim-fade', 'anim-up', 'anim-down');
  void slideContainer.offsetWidth;
  const animClass = direction === 'next' ? 'anim-next'
    : direction === 'prev' ? 'anim-prev'
    : direction === 'up' ? 'anim-up'
    : direction === 'down' ? 'anim-down'
    : 'anim-fade';
  slideContainer.classList.add(animClass);

  const primaryTopic = (slide.topics && slide.topics[0] && window.FormulaRegistry)
    ? window.FormulaRegistry.getTopicLabel(slide.topics[0]).toUpperCase()
    : (slide.category === '2d' ? '2D PLANE GEOMETRY' : '3D SOLID MENSURATION');

  if (slide.category === '2d') {
    categoryBadge.textContent = `2D · ${primaryTopic}`;
    categoryBadge.className = 'inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase nb-badge-2d';
  } else {
    categoryBadge.textContent = `3D · ${primaryTopic}`;
    categoryBadge.className = 'inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase nb-badge-3d';
  }

  slideTitle.textContent = slide.title;
  renderMath(slide);
  isFormulaRevealed = !studyMode;
  updateStudyUI('', false);
  updateFlagUI();
  saveSessionState();

  updateMeasurePill(slide);
  renderLegend(slide);
  renderSlideNotes(slide);

  if (slide.category === '2d') {
    Engine3D.stop();
    canvas3dWrapper.classList.add('hidden');
    svgContainer.classList.remove('hidden');
    svgContainer.innerHTML = get2DSVG(slide.id);
  applySvgSpotlight(svgContainer, slide.id);
  } else {
    svgContainer.classList.add('hidden');
    canvas3dWrapper.classList.remove('hidden');
    Engine3D.start(slide.id);
  }

  const total = filteredSlides.length;
  const isLast = currentIndex === total - 1;
  slideCounter.textContent = `${currentIndex + 1} / ${total}`;
  progressBarFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = false;
  if (nextBtnLabel) {
    nextBtnLabel.textContent = isLast ? (studyMode ? 'Finish' : 'Done') : 'Next';
  }
}

function goNext() {
  if (currentIndex < filteredSlides.length - 1) {
    currentIndex++;
    renderSlide('next');
  } else if (!studyMode) {
    openViewDoneModal();
  } else {
    openRecallSummary();
  }
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex--;
    renderSlide('prev');
  }
}

// ==================== OVERVIEW & QUICK SHEET MODAL ====================
const overviewModal = document.getElementById('overviewModal');
const overviewContent = document.getElementById('overviewContent');
const overviewModalTitle = document.getElementById('overviewModalTitle');
const overviewModalSub = document.getElementById('overviewModalSub');
const overviewSearchInput = document.getElementById('overviewSearchInput');
const overviewResultCount = document.getElementById('overviewResultCount');
const printSheetBtn = document.getElementById('printSheetBtn');

let overviewMode = 'index';
let overviewFilter = 'all';
let overviewQuery = '';
let qsObserver = null;

function slideMatchesQuery(item, q) {
  if (!q) return true;
  const topicNames = (item.topics || []).map(t => window.FormulaRegistry ? window.FormulaRegistry.getTopicLabel(t) : t).join(' ');
  const hay = [
    item.title,
    topicNames,
    item.category === '2d' ? '2d plane geometry' : '3d solid mensuration volume',
    item.legend.map(([s, d]) => `${s} ${d}`).join(' ')
  ];
  const meta = window.SLIDE_NOTES && window.SLIDE_NOTES[item.id];
  if (meta) {
    if (meta.intuition) hay.push(meta.intuition);
    if (meta.trap) hay.push(meta.trap);
  }
  return hay.join(' ').toLowerCase().includes(q);
}

function getOverviewMatches() {
  const q = overviewQuery.trim().toLowerCase();
  return ALL_SLIDES.filter((item) => {
    if (overviewFilter === '2d' && item.category !== '2d') return false;
    if (overviewFilter === '3d' && item.category !== '3d') return false;
    if (overviewFilter === 'flagged' && !flaggedIds.has(item.id)) return false;
    return slideMatchesQuery(item, q);
  });
}

function jumpToSlideById(targetId) {
  showSlideView();
  let idx = filteredSlides.findIndex(s => s.id === targetId);
  if (idx === -1) {
    applyDeckSelection({ topics: [], onlyFlagged: false, doShuffle: false, targetSlideId: targetId });
    closeOverview();
    return;
  }
  currentIndex = Math.max(0, idx);
  closeOverview();
  renderSlide('fade');
}

function updateOverviewToolbarUI() {
  if (overviewModalTitle) {
    overviewModalTitle.textContent = overviewMode === 'sheet' ? 'Quick Sheet' : 'Index';
  }
  if (overviewModalSub) {
    overviewModalSub.textContent = overviewMode === 'sheet'
      ? 'All diagrams and formulas on one page'
      : 'Search or jump directly to any slide';
  }

  document.querySelectorAll('.ov-mode-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.ovMode === overviewMode);
  });
  document.querySelectorAll('.ov-filter-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.ovFilter === overviewFilter);
  });

  if (printSheetBtn) {
    const showPrint = overviewMode === 'sheet';
    printSheetBtn.classList.toggle('hidden', !showPrint);
    printSheetBtn.classList.toggle('flex', showPrint);
  }
}

function hydrateQuickSheetCard(card) {
  if (!card || card.dataset.qsReady === '1') return;
  card.dataset.qsReady = '1';
  const id = card.dataset.jump;
  const item = window.FormulaRegistry ? window.FormulaRegistry.getFormulaById(id) : ALL_SLIDES.find(s => s.id === id);
  if (!item) return;

  const formulaEl = card.querySelector('[data-qs-formula]');
  if (formulaEl) {
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(item.latex, formulaEl, { displayMode: true, throwOnError: false });
      } catch (e) {
        formulaEl.innerHTML = `<div class="math-fallback">${item.fallbackHtml}</div>`;
      }
    } else {
      formulaEl.innerHTML = `<div class="math-fallback">${item.fallbackHtml}</div>`;
    }
  }

  const thumbBox = card.querySelector('[data-qs-thumb]');
  if (thumbBox) {
    if (item.category === '2d') {
      thumbBox.innerHTML = get2DSVG(item.id);
    } else {
      const cv = document.createElement('canvas');
      cv.className = 'w-full h-full block';
      thumbBox.innerHTML = '';
      thumbBox.appendChild(cv);
      Engine3D.renderThumbnail(item.id, cv);
    }
  }
}

function hydrateAllQuickSheetCards() {
  if (!overviewContent || overviewMode !== 'sheet') return;
  overviewContent.querySelectorAll('.qs-card').forEach(hydrateQuickSheetCard);
}

window.addEventListener('beforeprint', hydrateAllQuickSheetCards);

function renderOverviewContent() {
  if (qsObserver) {
    qsObserver.disconnect();
    qsObserver = null;
  }

  updateOverviewToolbarUI();
  const matches = getOverviewMatches();
  const currentSlideId = filteredSlides[currentIndex]?.id;

  if (overviewResultCount) {
    overviewResultCount.textContent = String(matches.length);
  }

  if (matches.length === 0) {
    overviewContent.innerHTML = `
      <div class="py-12 text-center">
        <p class="text-sm font-bold mb-1">No matches</p>
      </div>
    `;
    return;
  }

  const groups = [
    { label: '2D', items: matches.filter(s => s.category === '2d') },
    { label: '3D', items: matches.filter(s => s.category === '3d') }
  ].filter(g => g.items.length > 0);

  if (overviewMode === 'index') {
    overviewContent.innerHTML = groups.map(group => `
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider nb-muted mb-2.5">${group.label} (${group.items.length})</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          ${group.items.map(item => {
            const globalNum = ALL_SLIDES.indexOf(item) + 1;
            const isActive = item.id === currentSlideId;
            const isFlagged = flaggedIds.has(item.id);
            return `
              <button data-jump="${item.id}" class="jump-btn nb-jump ${isActive ? 'is-active' : ''} text-left p-2.5 flex items-center gap-2.5">
                <span class="nb-jump-num w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0">${globalNum}</span>
                <span class="text-xs sm:text-sm font-semibold truncate flex-1">${item.title}</span>
                ${isFlagged ? '<span class="text-xs shrink-0" title="Flagged">&#9733;</span>' : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    overviewContent.querySelectorAll('.jump-btn').forEach(btn => {
      btn.addEventListener('click', () => jumpToSlideById(btn.dataset.jump));
    });
    return;
  }

  // Lazy Quick Sheet: build lightweight DOM shells, hydrate visible cards via IntersectionObserver
  overviewContent.innerHTML = groups.map(group => `
    <div>
      <h4 class="text-xs font-bold uppercase tracking-wider nb-muted mb-3">${group.label} (${group.items.length})</h4>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${group.items.map(item => {
          const globalNum = ALL_SLIDES.indexOf(item) + 1;
          const isFlagged = flaggedIds.has(item.id);
          const badgeClass = item.category === '2d' ? 'nb-badge-2d' : 'nb-badge-3d';
          const legendHtml = item.legend.map(([sym, desc]) =>
            `<span class="inline-flex items-baseline gap-1 mr-2.5"><span class="font-math italic font-semibold">${sym}</span><span class="nb-muted">= ${desc}</span></span>`
          ).join('');

          return `
            <div data-jump="${item.id}" class="qs-card p-3 flex flex-col gap-2.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="nb-jump-num w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0">${globalNum}</span>
                  <span class="${badgeClass} px-1.5 py-0.5 rounded text-[10px] font-bold uppercase shrink-0">${item.category}</span>
                  <h5 class="text-xs sm:text-sm font-bold truncate">${item.title}</h5>
                </div>
                <button type="button" data-flag-id="${item.id}" title="Flag" class="qs-flag-btn no-print shrink-0 ${isFlagged ? 'is-flagged' : ''}" aria-pressed="${isFlagged}">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                </button>
              </div>
              <div class="flex items-center gap-3">
                <div data-qs-thumb class="qs-thumb w-28 sm:w-32 h-24 shrink-0 p-1.5 flex items-center justify-center overflow-hidden"></div>
                <div class="flex-1 min-w-0 flex flex-col gap-1.5">
                  <div data-qs-formula="${item.id}" class="qs-formula overflow-x-auto py-0.5 min-h-[2rem]"></div>
                  <div class="text-[11px] leading-snug">${legendHtml}</div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');

  const cards = [...overviewContent.querySelectorAll('.qs-card')];
  if (typeof IntersectionObserver !== 'undefined') {
    qsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          hydrateQuickSheetCard(entry.target);
          qsObserver.unobserve(entry.target);
        }
      });
    }, { root: overviewContent, rootMargin: '180px 0px' });
    cards.forEach(card => qsObserver.observe(card));
  } else {
    cards.forEach(hydrateQuickSheetCard);
  }

  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.qs-flag-btn')) return;
      jumpToSlideById(card.dataset.jump);
    });
  });

  overviewContent.querySelectorAll('.qs-flag-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.flagId;
      if (flaggedIds.has(id)) flaggedIds.delete(id);
      else flaggedIds.add(id);
      saveFlaggedState();
      updateFlagUI();
      if (overviewFilter === 'flagged') {
        renderOverviewContent();
      } else {
        const nowFlagged = flaggedIds.has(id);
        btn.classList.toggle('is-flagged', nowFlagged);
        btn.setAttribute('aria-pressed', String(nowFlagged));
      }
    });
  });
}

function openOverview(mode = null, focusSearch = false) {
  if (mode === 'index' || mode === 'sheet') {
    overviewMode = mode;
  }
  overviewModal.classList.remove('hidden');
  overviewModal.classList.add('flex');
  renderOverviewContent();
  if (focusSearch && overviewSearchInput) {
    setTimeout(() => {
      overviewSearchInput.focus();
      overviewSearchInput.select();
    }, 20);
  }
}

function closeOverview() {
  if (qsObserver) {
    qsObserver.disconnect();
    qsObserver = null;
  }
  overviewModal.classList.add('hidden');
  overviewModal.classList.remove('flex');
}
// ==================== THEME ====================
function applyTheme(mode) {
  const html = document.documentElement;
  const isDark = mode === 'dark';
  html.classList.toggle('dark', isDark);
  html.classList.toggle('light', !isDark);
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#161616' : '#F6F4EF');
  }
  try { localStorage.setItem('formulas-theme', mode); } catch (e) {}
  refreshCurrentSlideColors();
  if (currentScreen === 'drill' && window.FormulaDrill) {
    window.FormulaDrill.refreshTheme();
  }
}

// ==================== EVENT LISTENERS ====================
prevBtn.addEventListener('click', goPrev);
nextBtn.addEventListener('click', goNext);

if (homeBackBtn) homeBackBtn.addEventListener('click', showHomeView);
if (homeBrandBtn) {
  homeBrandBtn.addEventListener('click', () => {
    if (currentScreen !== 'home') showHomeView();
  });
}
if (homeClearTopicsBtn) {
  homeClearTopicsBtn.addEventListener('click', () => {
    homeSelectedTopics = [];
    renderHomeView();
  });
}
if (homeShuffleBtn) {
  homeShuffleBtn.addEventListener('click', () => {
    homeShuffle = !homeShuffle;
    renderHomeView();
  });
}
document.querySelectorAll('[data-home-drill-kind]').forEach(btn => {
  btn.addEventListener('click', () => {
    homeDrillKind = btn.dataset.homeDrillKind;
    renderHomeView();
  });
});

[homeModeViewBtn, homeModeRecallBtn, homeModeDrillBtn].forEach(btn => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    homeMode = btn.dataset.homeMode;
    renderHomeView();
  });
});
if (homeStartBtn) {
  homeStartBtn.addEventListener('click', () => {
    if (homeMode === 'drill') {
      const drillSlides = queryDeckSlides({
        subject: activeSubject,
        topics: homeSelectedTopics,
        onlyFlagged: false,
        doShuffle: true
      });
      showDrillView(drillSlides);
      return;
    }
    studyMode = (homeMode === 'recall');
    showSlideView();
    applyDeckSelection({
      topics: homeSelectedTopics,
      onlyFlagged: false,
      doShuffle: homeShuffle
    });
  });
}
if (homeSolveBtn) homeSolveBtn.addEventListener('click', openProblemsModal);
topicTriggerBtn.addEventListener('click', openTopicModal);
closeTopicModalBtn.addEventListener('click', closeTopicModal);
topicModal.addEventListener('click', (e) => {
  if (e.target === topicModal) closeTopicModal();
});
topicSelectAllBtn.addEventListener('click', () => {
  draftFlaggedOnly = false;
  draftTopics = [];
  renderTopicPicker();
});
topicShuffleBtn.addEventListener('click', () => {
  draftShuffle = !draftShuffle;
  renderTopicPicker();
});
if (problemsBtn) problemsBtn.addEventListener('click', openProblemsModal);
if (closeProblemsBtn) closeProblemsBtn.addEventListener('click', closeProblemsModal);
if (problemsModal) {
  problemsModal.addEventListener('click', (e) => {
    if (e.target === problemsModal) closeProblemsModal();
  });
}
document.querySelectorAll('.prob-scope-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    problemScope = btn.dataset.probScope;
    renderProblemsModal();
  });
});

topicApplyBtn.addEventListener('click', () => {
  closeTopicModal();
  applyDeckSelection({
    topics: draftTopics,
    onlyFlagged: draftFlaggedOnly,
    doShuffle: draftShuffle
  });
});

studyModeBtn.addEventListener('click', toggleStudyMode);
formulaBox.addEventListener('click', (e) => {
  if (studyMode && !isFormulaRevealed) {
    revealFormula();
    return;
  }
  const hit = e.target.closest('[data-spot-var]');
  if (hit && hit.dataset.spotVar) {
    toggleSpotlight([hit.dataset.spotVar]);
  }
});

const diagramCardEl = document.getElementById('diagramCard');
if (diagramCardEl) {
  diagramCardEl.addEventListener('click', (e) => {
    if (spotlightVars.size > 0 && !e.target.closest('button')) {
      clearSpotlight();
    }
  });
}
studyAgainBtn.addEventListener('click', markReviewAgain);
studyGotItBtn.addEventListener('click', markGotIt);
if (reviewQueuePill) reviewQueuePill.addEventListener('click', startReviewQueueSession);
if (closeRecallSummaryBtn) closeRecallSummaryBtn.addEventListener('click', closeRecallSummary);
if (recallSummaryModal) {
  recallSummaryModal.addEventListener('click', (e) => {
    if (e.target === recallSummaryModal) closeRecallSummary();
  });
}
if (summaryReviewMissedBtn) summaryReviewMissedBtn.addEventListener('click', startReviewQueueSession);
if (summaryRestartBtn) {
  summaryRestartBtn.addEventListener('click', () => {
    closeRecallSummary();
    inReviewQueueRound = false;
    sessionMastered.clear();
    filteredSlides = queryDeckSlides();
    baseDeckCount = filteredSlides.length;
    currentIndex = 0;
    isFormulaRevealed = false;
    renderSlide('fade');
  });
}
if (summaryExitBtn) {
  summaryExitBtn.addEventListener('click', () => {
    closeRecallSummary();
    if (studyMode) toggleStudyMode();
  });
}
if (closeViewDoneBtn) closeViewDoneBtn.addEventListener('click', closeViewDoneModal);
if (viewDoneModal) {
  viewDoneModal.addEventListener('click', (e) => {
    if (e.target === viewDoneModal) closeViewDoneModal();
  });
}
if (viewDoneRecallBtn) {
  viewDoneRecallBtn.addEventListener('click', () => {
    closeViewDoneModal();
    homeMode = 'recall';
    studyMode = true;
    sessionMastered.clear();
    currentIndex = 0;
    isFormulaRevealed = false;
    renderSlide('fade');
  });
}
if (viewDoneDrillBtn) {
  viewDoneDrillBtn.addEventListener('click', () => {
    closeViewDoneModal();
    homeMode = 'drill';
    showDrillView([...filteredSlides]);
  });
}
if (viewDoneSolveBtn) {
  viewDoneSolveBtn.addEventListener('click', () => {
    closeViewDoneModal();
    openProblemsModal();
  });
}
if (viewDoneRestartBtn) {
  viewDoneRestartBtn.addEventListener('click', () => {
    closeViewDoneModal();
    currentIndex = 0;
    renderSlide('fade');
  });
}
if (viewDoneHomeBtn) {
  viewDoneHomeBtn.addEventListener('click', () => {
    closeViewDoneModal();
    showHomeView();
  });
}

if (summarySolveBtn) {
  summarySolveBtn.addEventListener('click', () => {
    closeRecallSummary();
    openProblemsModal();
  });
}

flagBtn.addEventListener('click', toggleFlagCurrent);
if (colorMatchBtn) colorMatchBtn.addEventListener('click', toggleColorMatch);

if (mobileDetailsBtn) {
  mobileDetailsBtn.addEventListener('click', () => {
    if (isDetailSheetOpen()) closeDetailSheet();
    else openDetailSheet();
  });
}
if (detailSheetCloseBtn) detailSheetCloseBtn.addEventListener('click', closeDetailSheet);
if (detailSheetBackdrop) detailSheetBackdrop.addEventListener('click', closeDetailSheet);

if (detailSheetHead) {
  let sheetDragY = 0;
  detailSheetHead.addEventListener('touchstart', (e) => {
    sheetDragY = e.changedTouches[0].clientY;
  }, { passive: true });
  detailSheetHead.addEventListener('touchend', (e) => {
    if (e.changedTouches[0].clientY - sheetDragY > 40) {
      closeDetailSheet();
    }
  }, { passive: true });
}

document.querySelectorAll('[data-detail-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setDetailTab(btn.dataset.detailTab);
    if (btn.dataset.detailTab === 'guide') setTimeout(fitAllMath, 20);
  });
});

document.getElementById('overviewBtn').addEventListener('click', () => openOverview('index', false));
if (printSheetBtn) printSheetBtn.addEventListener('click', () => {
  hydrateAllQuickSheetCards();
  window.print();
});
document.getElementById('closeOverviewBtn').addEventListener('click', closeOverview);
overviewModal.addEventListener('click', (e) => {
  if (e.target === overviewModal) closeOverview();
});

document.querySelectorAll('.ov-mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    overviewMode = btn.dataset.ovMode;
    renderOverviewContent();
  });
});

document.querySelectorAll('.ov-filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    overviewFilter = btn.dataset.ovFilter;
    renderOverviewContent();
  });
});

if (overviewSearchInput) {
  let searchDebounce = null;
  overviewSearchInput.addEventListener('input', (e) => {
    overviewQuery = e.target.value;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(renderOverviewContent, overviewMode === 'sheet' ? 160 : 40);
  });
}

document.getElementById('progressBarTrack').addEventListener('click', (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const idx = Math.min(filteredSlides.length - 1, Math.floor(ratio * filteredSlides.length));
  if (idx !== currentIndex) {
    const dir = idx > currentIndex ? 'next' : 'prev';
    currentIndex = idx;
    renderSlide(dir);
  }
});

document.getElementById('autoRotateBtn').addEventListener('click', (e) => {
  const on = Engine3D.toggleAutoRotate();
  e.currentTarget.textContent = `Rotate: ${on ? 'On' : 'Off'}`;
});
document.getElementById('resetViewBtn').addEventListener('click', () => Engine3D.reset());

document.getElementById('themeToggle').addEventListener('click', () => {
  const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
});

window.addEventListener('keydown', (e) => {
  const overviewOpen = !overviewModal.classList.contains('hidden');
  const topicOpen = !topicModal.classList.contains('hidden');
  const isTyping = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';

  const problemsOpen = problemsModal && !problemsModal.classList.contains('hidden');
  const viewDoneOpen = viewDoneModal && !viewDoneModal.classList.contains('hidden');
  const recallDoneOpen = recallSummaryModal && !recallSummaryModal.classList.contains('hidden');
  if (e.key === 'Escape') {
    if (isDetailSheetOpen()) { closeDetailSheet(); return; }
    if (viewDoneOpen) { closeViewDoneModal(); return; }
    if (recallDoneOpen) { closeRecallSummary(); return; }
    if (problemsOpen) { closeProblemsModal(); return; }
    if (topicOpen) { closeTopicModal(); return; }
    if (overviewOpen) { closeOverview(); return; }
  }
  if (isTyping || topicOpen || problemsOpen || viewDoneOpen || recallDoneOpen) return;

  if (currentScreen !== 'drill') {
    if (e.key === '/') {
      e.preventDefault();
      openOverview(overviewOpen ? overviewMode : 'index', true);
      return;
    }
    if (e.key === 'g' || e.key === 'G') {
      if (overviewOpen && overviewMode === 'index') closeOverview();
      else openOverview('index', false);
      return;
    }
    if (e.key === 'q' || e.key === 'Q') {
      if (overviewOpen && overviewMode === 'sheet') closeOverview();
      else openOverview('sheet', false);
      return;
    }
  }
  if (overviewOpen) return;
  if (currentScreen === 'drill') {
    if (e.key === 'Escape') { showHomeView(); return; }
    if (window.FormulaDrill && window.FormulaDrill.handleKey(e.key)) {
      e.preventDefault();
    }
    return;
  }
  if (currentScreen !== 'slides') return;

  if (e.key === 's' || e.key === 'S') {
    e.preventDefault();
    toggleStudyMode();
  } else if (e.key === 'f' || e.key === 'F') {
    e.preventDefault();
    toggleFlagCurrent();
  } else if (e.key === 't' || e.key === 'T') {
    e.preventDefault();
    openTopicModal();
  } else if (e.key === 'k' || e.key === 'K') {
    e.preventDefault();
    if (!(studyMode && !isFormulaRevealed)) {
      if (window.innerWidth < 1024) {
        if (isDetailSheetOpen() && activeDetailTab === 'calc') closeDetailSheet();
        else {
          openDetailSheet('calc');
          if (window.FormulaCalc) window.FormulaCalc.focusFirstInput();
        }
      } else {
        const nextTab = activeDetailTab === 'calc' ? 'vars' : 'calc';
        setDetailTab(nextTab);
        if (nextTab === 'calc' && window.FormulaCalc) window.FormulaCalc.focusFirstInput();
      }
    }
  } else if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    toggleColorMatch();
  } else if (e.key === ' ') {
    e.preventDefault();
    if (studyMode && !isFormulaRevealed) revealFormula();
    else goNext();
  } else if (e.key === '1' && studyMode && isFormulaRevealed) {
    e.preventDefault();
    markReviewAgain();
  } else if (e.key === '2' && studyMode && isFormulaRevealed) {
    e.preventDefault();
    markGotIt();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    goNext();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goPrev();
  } else if (e.key === 'Home') {
    e.preventDefault();
    currentIndex = 0;
    renderSlide('prev');
  } else if (e.key === 'End') {
    e.preventDefault();
    currentIndex = filteredSlides.length - 1;
    renderSlide('next');
  }
});

// Live Finger-Tracking Swipe Physics, Directional Stamps & Haptics
(() => {
  const stage = document.getElementById('slideStage');
  const stamp = document.getElementById('swipeStamp');
  if (!stage || !slideContainer) return;

  const THRESHOLD = 78;
  const FLICK_MIN_DIST = 34;
  const FLICK_VELOCITY = 0.52;

  let active = false;
  let busy = false;
  let axis = null; // 'x' | 'y'
  let startX = 0, startY = 0, startTime = 0, startScrollTop = 0;
  let curDx = 0, curDy = 0;
  let armedAction = null;

  function canStartSwipe(e) {
    if (busy || currentScreen !== 'slides' || isDetailSheetOpen()) return false;
    if (e.touches && e.touches.length > 1) return false;
    const t = e.target;
    if (!t) return false;
    if (t.id === 'canvas3d' || t.closest('#detailCard') || t.closest('button') || t.closest('input')) {
      return false;
    }
    return true;
  }

  function hideStamp() {
    if (!stamp) return;
    stamp.style.opacity = '0';
    stamp.style.transform = 'translate(-50%, -50%) scale(0.86)';
    stamp.className = 'swipe-stamp';
  }

  function showStamp(label, kindClass, progress, isArmed) {
    if (!stamp) return;
    const clamped = Math.max(0, Math.min(1, progress));
    const scale = 0.86 + clamped * 0.18;
    stamp.textContent = label;
    stamp.className = `swipe-stamp ${kindClass}${isArmed ? ' is-armed' : ''}`;
    stamp.style.opacity = String(clamped.toFixed(2));
    stamp.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
  }

  function resolveAction(dx, dy, lockedAxis) {
    if (studyMode) {
      if (lockedAxis === 'x' && dx < 0) return 'again';
      if (lockedAxis === 'y' && dy < 0) return 'gotit';
      if (lockedAxis === 'y' && dy > 0 && currentIndex > 0) return 'prev-down';
      return null;
    }
    if (lockedAxis === 'x') {
      if (dx < 0) return currentIndex < filteredSlides.length - 1 ? 'next' : 'finish-view';
      if (dx > 0 && currentIndex > 0) return 'prev';
    }
    return null;
  }

  function springBack() {
    hideStamp();
    slideContainer.style.transition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';
    slideContainer.style.transform = 'translate3d(0, 0, 0)';
    slideContainer.style.opacity = '1';
    setTimeout(() => {
      if (!active && !busy) {
        slideContainer.style.transition = '';
        slideContainer.style.transform = '';
        slideContainer.style.opacity = '';
      }
    }, 230);
  }

  function commitSwipe(action) {
    busy = true;
    hideStamp();

    let tx = 0, ty = 0, rot = 0;
    if (action === 'again' || action === 'next' || action === 'finish-view') {
      tx = -Math.min(window.innerWidth * 0.72, 340);
      rot = -5;
    } else if (action === 'prev') {
      tx = Math.min(window.innerWidth * 0.72, 340);
      rot = 5;
    } else if (action === 'gotit') {
      ty = -Math.min(window.innerHeight * 0.45, 280);
    } else if (action === 'prev-down') {
      ty = Math.min(window.innerHeight * 0.38, 220);
    }

    haptic(action === 'again' ? [14, 24, 14] : 14);
    slideContainer.style.transition = 'transform 0.16s cubic-bezier(0.32, 0, 0.67, 0), opacity 0.16s ease';
    slideContainer.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
    slideContainer.style.opacity = '0.15';

    setTimeout(() => {
      slideContainer.style.transition = '';
      slideContainer.style.transform = '';
      slideContainer.style.opacity = '';
      busy = false;

      if (action === 'again') markReviewAgain();
      else if (action === 'gotit') markGotIt();
      else if (action === 'next') goNext();
      else if (action === 'finish-view') openViewDoneModal();
      else if (action === 'prev') goPrev();
      else if (action === 'prev-down' && currentIndex > 0) {
        currentIndex--;
        renderSlide('down');
      }
    }, 160);
  }

  stage.addEventListener('touchstart', (e) => {
    if (!canStartSwipe(e)) return;
    active = true;
    axis = null;
    armedAction = null;
    curDx = 0;
    curDy = 0;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startTime = Date.now();
    startScrollTop = stage.scrollTop;
    slideContainer.style.transition = 'none';
  }, { passive: true });

  stage.addEventListener('touchmove', (e) => {
    if (!active || busy) return;
    if (e.touches.length > 1) {
      active = false;
      springBack();
      return;
    }

    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (!axis) {
      if (absX < 10 && absY < 10) return;
      axis = absX >= absY ? 'x' : 'y';

      // In View Mode, let vertical scrolling work naturally without hijacking
      if (!studyMode && axis === 'y') {
        active = false;
        slideContainer.style.transition = '';
        return;
      }

      // In Recall Mode on scrollable containers, only capture vertical swipes at scroll edges
      if (studyMode && axis === 'y') {
        const scrollable = stage.scrollHeight > stage.clientHeight + 8;
        const atBottom = stage.scrollTop + stage.clientHeight >= stage.scrollHeight - 8;
        const atTop = startScrollTop <= 4 && stage.scrollTop <= 4;
        if (scrollable && ((dy < 0 && !atBottom) || (dy > 0 && !atTop))) {
          active = false;
          slideContainer.style.transition = '';
          return;
        }
      }
    }

    curDx = dx;
    curDy = dy;
    e.preventDefault();

    const candidate = resolveAction(dx, dy, axis);
    const dist = axis === 'x' ? absX : absY;
    const progress = dist / THRESHOLD;
    const isArmed = !!(candidate && dist >= THRESHOLD);

    if (isArmed && armedAction !== candidate) {
      armedAction = candidate;
      haptic(8);
    } else if (!isArmed) {
      armedAction = null;
    }

    if (axis === 'x') {
      const resist = candidate ? 0.85 : 0.22;
      const moveX = dx * resist;
      const rot = candidate ? Math.max(-7, Math.min(7, dx * 0.032)) : 0;
      slideContainer.style.transform = `translate3d(${moveX.toFixed(1)}px, 0, 0) rotate(${rot.toFixed(2)}deg)`;
      slideContainer.style.opacity = candidate ? String(Math.max(0.58, 1 - progress * 0.25).toFixed(2)) : '1';
    } else {
      const resist = candidate ? 0.78 : 0.22;
      const moveY = dy * resist;
      slideContainer.style.transform = `translate3d(0, ${moveY.toFixed(1)}px, 0)`;
      slideContainer.style.opacity = candidate ? String(Math.max(0.62, 1 - progress * 0.22).toFixed(2)) : '1';
    }

    if (candidate === 'again') showStamp('Again', 'is-again', progress, isArmed);
    else if (candidate === 'gotit') showStamp('Got It', 'is-gotit', progress, isArmed);
    else if (candidate === 'next') showStamp('Next', 'is-nav', progress, isArmed);
    else if (candidate === 'finish-view') showStamp('Done', 'is-gotit', progress, isArmed);
    else if (candidate === 'prev' || candidate === 'prev-down') showStamp('Prev', 'is-nav', progress, isArmed);
    else hideStamp();
  }, { passive: false });

  function finishTouch() {
    if (!active) return;
    active = false;

    if (!axis) {
      slideContainer.style.transition = '';
      hideStamp();
      return;
    }

    const elapsed = Math.max(1, Date.now() - startTime);
    const dist = axis === 'x' ? Math.abs(curDx) : Math.abs(curDy);
    const velocity = dist / elapsed;
    const candidate = resolveAction(curDx, curDy, axis);

    if (candidate && (dist >= THRESHOLD || (dist >= FLICK_MIN_DIST && velocity >= FLICK_VELOCITY))) {
      commitSwipe(candidate);
    } else {
      springBack();
    }
  }

  stage.addEventListener('touchend', finishTouch, { passive: true });
  stage.addEventListener('touchcancel', () => {
    if (!active) return;
    active = false;
    springBack();
  }, { passive: true });
})();
// ==================== PWA INSTALL & SERVICE WORKER ====================
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove('hidden');
  installBtn.classList.add('flex');
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add('hidden');
  installBtn.classList.remove('flex');
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  installBtn.classList.add('hidden');
  installBtn.classList.remove('flex');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    Engine3D.stop();
  } else if (currentScreen === 'slides') {
    const slide = filteredSlides[currentIndex];
    if (slide && slide.category === '3d') Engine3D.start(slide.id);
  } else if (currentScreen === 'drill' && window.FormulaDrill) {
    window.FormulaDrill.refreshTheme();
  }
});

// ==================== INIT ====================
window.addEventListener('DOMContentLoaded', () => {
  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem('formulas-theme') || 'light';
    const rawSession = localStorage.getItem('formulas-session');
    if (rawSession) lastSavedSession = JSON.parse(rawSession);
  } catch (e) {}

  loadFlaggedState();
  loadReviewQueue();
  loadMasteredIds();

  if (window.VarColors) {
    window.VarColors.load();
    updateColorMatchUI();
  }

  if (lastSavedSession) {
    homeSelectedTopics = Array.isArray(lastSavedSession.topics) ? [...lastSavedSession.topics] : [];
    homeShuffle = !!lastSavedSession.shuffle;
    homeMode = lastSavedSession.studyMode ? 'recall' : 'view';
  }

  applyTheme(savedTheme);
  showHomeView();
});

if (typeof ResizeObserver !== 'undefined') {
  const mathRO = new ResizeObserver(() => fitAllMath());
  if (formulaBox) mathRO.observe(formulaBox);
  if (breakdownStrip) mathRO.observe(breakdownStrip);
}

window.addEventListener('resize', () => {
  fitAllMath();
  if (currentScreen === 'drill' && window.FormulaDrill) {
    window.FormulaDrill.fitAllDrillMath();
  }
});

window.AppBridge = {
  getAllSlides: () => ALL_SLIDES,
  get2DSVG,
  Engine3D,
  haptic,
  fitMathToBox,
  showHomeView,
  setSpotlight,
  toggleSpotlight,
  clearSpotlight,
  openProblemsModal,
  getMatchingProblemsCount: () => getMatchingProblems('selected').length,
  recordDrillResult(slideId, isCorrect) {
    if (isCorrect) {
      masteredIds.add(slideId);
      saveMasteredIds();
      if (reviewQueue.has(slideId)) {
        reviewQueue.delete(slideId);
        saveReviewQueue();
      }
    } else {
      if (masteredIds.has(slideId)) {
        masteredIds.delete(slideId);
        saveMasteredIds();
      }
      reviewQueue.add(slideId);
      saveReviewQueue();
    }
  }
};

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(fitAllMath);
}

window.addEventListener('load', () => {
  if (currentScreen !== 'slides') return;
  const slide = filteredSlides[currentIndex];
  if (slide) {
    renderMath(slide);
    renderSpotlightChips(slide);
  renderBreakdown(slide);
    fitAllMath();
  }
});