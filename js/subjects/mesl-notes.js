(() => {
  if (!window.MeslData) return;

  const SLIDES = [
    {
      id: 'tri-angle-bisector',
      subject: 'math', topics: ['triangles'], category: '2d', measure: 'length',
      title: 'Triangle Angle Bisector Length',
      latex: String.raw`h_A = \frac{2}{b + c}\sqrt{bc\,s(s - a)}`,
      fallbackHtml: 'h_A = [2 / (b + c)] · √[bc · s(s − a)]',
      legend: [['h_A', 'length of interior angle bisector from vertex A to opposite side a'], ['b, c', 'two sides flanking the bisected angle A'], ['s', 'semi-perimeter (a + b + c) / 2']],
      trap: 'An angle bisector halves ∠A, NOT the opposite side a (unless b = c). Instead, it splits side a proportionally: x / y = c / b.',
      intuition: 'Equating total area ½bc sin A to the sum of the two sub-triangles of angle A/2 solves h_A directly in terms of s.'
    },
    {
      id: 'tri-median',
      subject: 'math', topics: ['triangles'], category: '2d', measure: 'length',
      title: 'Triangle Median Length (Apollonius)',
      latex: String.raw`m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}`,
      fallbackHtml: 'm_a = (1/2)√(2b² + 2c² − a²)',
      legend: [['m_a', 'length of median from vertex A to the midpoint of side a'], ['a', 'side bisected into two equal halves (a/2 and a/2)'], ['b, c', 'two adjacent sides meeting at vertex A']],
      trap: 'A median halves the opposite side a, NOT the vertex angle ∠A (unless b = c). The negative term (−a²) is ALWAYS the side being bisected.',
      intuition: 'Follows directly from Apollonius theorem via Law of Cosines on the two sub-triangles at the midpoint.'
    },
    {
      id: 'tri-vec-area',
      subject: 'math', topics: ['triangles', 'analytic-geom'], category: '2d', measure: 'area',
      title: 'Triangle Area via Vector Cross Product',
      latex: String.raw`A = \frac{1}{2}\left|\vec{B} \times \vec{C}\right|`,
      fallbackHtml: 'A = (1/2) |Vec B × Vec C|',
      legend: [['Vec B, Vec C', 'position vectors from origin vertex A to vertices B and C'], ['|Vec B × Vec C|', 'area of the parallelogram spanned by both edge vectors']],
      trap: 'If vertex A is NOT at (0, 0), shift first by subtracting A from B and C. Works fast in Canon F-789SGA MODE 8 (VCTR).',
      intuition: 'Any triangle is exactly half of the parallelogram formed by two edge vectors starting from a shared vertex.'
    },
    {
      id: 'circle-arc-deg',
      subject: 'math', topics: ['circles'], category: '2d', measure: 'length',
      title: 'Arc Length (Degree Form)',
      latex: String.raw`S = \pi D\left(\frac{\theta}{360^\circ}\right)`,
      fallbackHtml: 'S = πD (θ / 360°)',
      legend: [['D', 'diameter of the circle (2r)'], ['θ', 'central angle in DEGREES']],
      trap: 'Use θ/360° when θ is in DEGREES; use s = rθ ONLY when θ is in RADIANS.',
      intuition: 'A circular arc is simply the fraction θ/360° of the full circumference πD.'
    },
    {
      id: 'circle-sector-deg',
      subject: 'math', topics: ['circles'], category: '2d', measure: 'area',
      title: 'Sector Area (Degree Form)',
      latex: String.raw`A = \pi r^2\left(\frac{\theta}{360^\circ}\right)`,
      fallbackHtml: 'A = πr² (θ / 360°)',
      legend: [['r', 'radius of the circle'], ['θ', 'central angle in DEGREES']],
      trap: 'Use θ/360° when θ is in DEGREES; use A = ½r²θ ONLY when θ is in RADIANS.',
      intuition: 'A pie-slice sector covers the exact fraction θ/360° of the total disk area πr².'
    },
    {
      id: 'circle-tangent-radius',
      subject: 'math', topics: ['circles'], category: '2d', measure: 'length',
      title: 'Circle Tangent Segment Length',
      latex: String.raw`t = \sqrt{d^2 - r^2}`,
      fallbackHtml: 't = √(d² − r²)',
      legend: [['r', 'circle radius perpendicular to the tangent at contact (t ⊥ r)'], ['d', 'distance from circle center O to external point P (hypotenuse)']],
      trap: 'Center-to-point distance d is ALWAYS the hypotenuse opposite the 90° tangency angle, never tangent segment t.',
      intuition: 'A tangent meets the radius at 90°, forming a right triangle with center distance d as hypotenuse.'
    },
    {
      id: 'opt-polygon-perim-area',
      subject: 'math', topics: ['diff-calc', 'polygons'], category: '2d', measure: 'area',
      title: 'Optimal Regular Polygon Side (Max Area / Min Perim)',
      latex: String.raw`s = \frac{P}{n}`,
      fallbackHtml: 's = P / n (equal sides optimize Area & Perimeter)',
      legend: [['P', 'fixed perimeter (gives max area when all n sides are equal)'], ['n', 'number of polygon sides (e.g., 4w = P square, 3a = P equilateral)']],
      trap: 'One-way bound: for fixed perimeter there is NO minimum area, and for fixed area there is NO maximum perimeter.',
      intuition: 'Symmetry maximizes enclosed area per unit boundary—spreading perimeter evenly across equal sides.'
    },
    {
      id: 'opt-cyl-closed',
      subject: 'math', topics: ['diff-calc', 'prisms-cylinders'], category: '2d', measure: 'surface-area',
      title: 'Min Surface Area (Closed Cylinder)',
      latex: String.raw`h = 2r`,
      fallbackHtml: 'h = 2r = D (V = 2πr³)',
      legend: [['h, r', 'optimal height and radius for fixed volume V with 2 lids'], ['V', '2πr³ at minimum surface area (no maximum area)']],
      trap: 'Applies to a CLOSED cylinder (top + bottom lids). For an open-top cylinder with no lid, h = r instead!',
      intuition: 'Setting dA/dr = 0 on A = 2πr² + 2V/r forces lateral area to equal twice the combined end-cap area → h = 2r.'
    },
    {
      id: 'opt-cyl-open',
      subject: 'math', topics: ['diff-calc', 'prisms-cylinders'], category: '2d', measure: 'surface-area',
      title: 'Min Surface Area (Open-Top Cylinder)',
      latex: String.raw`h = r`,
      fallbackHtml: 'h = r (V = πr³)',
      legend: [['h, r', 'optimal height and radius for fixed volume V with no top lid'], ['V', 'πr³ at minimum surface area']],
      trap: 'Removing the top lid cuts the optimal height in half compared to a closed cylinder (h = r instead of h = 2r).',
      intuition: 'Setting dA/dr = 0 on A = πr² + 2V/r yields V = πr³ → h = r.'
    },
    {
      id: 'ic-shell-method',
      subject: 'math', topics: ['int-calc-de', 'solids-general'], category: '2d', measure: 'volume',
      title: 'Cylindrical Shell Method (Parallel Strip)',
      latex: String.raw`V = \int_{x_1}^{x_2} 2\pi\bar{x}\,y\,dx`,
      fallbackHtml: 'V = ∫ 2π x̄ (y dx)',
      legend: [['2πx̄', 'circumference swept by strip centroid at radius x̄ from rotation axis'], ['y dx', 'differential area of vertical strip PARALLEL (∥) to axis']],
      trap: 'Radius x̄ is ALWAYS the perpendicular distance from the strip to the ACTUAL axis of rotation (e.g., |x − a| around x = a).',
      intuition: 'Revolving a thin strip parallel to the axis unrolls into a cylindrical label of circumference 2πx̄, height y, and thickness dx.'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== 1-TO-1 FORMULA-MATCHED SVG DIAGRAMS ====================
  if (!window.MeslDiagrams) return;

})();
