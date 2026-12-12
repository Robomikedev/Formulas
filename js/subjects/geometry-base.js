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


  return {
    slides: BASE_SLIDES
  };
})();
