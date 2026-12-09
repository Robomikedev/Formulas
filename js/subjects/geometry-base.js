window.GeometryBase = (() => {
/**
 * =========================================================================
 * 1. COMPLETE FORMULA DECK DATA (38 BASE + 12 EXTRA = 50 SLIDES)
 * =========================================================================
 */
  const BASE_SLIDES = [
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
  const first3dIdx = BASE_SLIDES.findIndex(s => s.category === '3d');
  if (first3dIdx >= 0 && Array.isArray(window.ExtraSlides.slides2D)) {
    BASE_SLIDES.splice(first3dIdx, 0, ...window.ExtraSlides.slides2D);
  }
  if (Array.isArray(window.ExtraSlides.slides3D)) {
    BASE_SLIDES.push(...window.ExtraSlides.slides3D);
  }
}

if (window.FormulaRegistry) {
  window.FormulaRegistry.registerFormulas(BASE_SLIDES);
  if (typeof window.FormulaRegistry.flushPacks === 'function') window.FormulaRegistry.flushPacks();
  const enriched = window.FormulaRegistry.getFormulas();
  BASE_SLIDES.length = 0;
  BASE_SLIDES.push(...enriched);
}

  function get2DSVG(id, ctx) {
    const { stroke, fill, fillHighlight, aux, bgHole, vc, wrap, txt, subTxt } = ctx;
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
        <text x="444" y="166" fill="${aux}" font-size="13" text-anchor="middle" font-family="Space Grotesk, sans-serif">(perimeter)</text>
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
        ${txt(218, 114, 'R', cR, 28)}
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
        return null;
    }
  }

  return {
    slides: BASE_SLIDES,
    get2DSVG
  };
})();
