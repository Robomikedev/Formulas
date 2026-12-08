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

  window.MeslDiagrams.register({
    'tri-angle-bisector': (p, { hid, wrap, math, mono }) => wrap(
      `<polygon points="116,316 486,316 254,84" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
       <line x1="254" y1="84" x2="296" y2="316" stroke="${p.accent}" stroke-width="3"/>
       <path d="M 226,132 A 54,54 0 0 0 264,137" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
       <path d="M 264,137 A 54,54 0 0 0 294,121" fill="none" stroke="${p.sage}" stroke-width="2.4"/>` +
      math(254, 68, 'A', p.stroke, 21) + math(98, 326, 'B', p.stroke, 21) + math(504, 326, 'C', p.stroke, 21) +
      math(164, 194, 'c', p.stroke, 21) + math(392, 192, 'b', p.stroke, 21) +
      math(244, 232, 'h_A', p.accent, 20) +
      math(300, 348, 'a', p.stroke, 21) +
      mono(300, 384, 'Interior angle bisector h_A from vertex A', p.muted, 12)
    ),

    'tri-median': (p, { hid, wrap, math, mono }) => wrap(
      `<polygon points="116,316 484,316 216,84" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
       <line x1="216" y1="84" x2="300" y2="316" stroke="${p.accent}" stroke-width="3"/>
       <circle cx="300" cy="316" r="5" fill="${p.accent}"/>
       <line x1="208" y1="308" x2="208" y2="324" stroke="${p.sage}" stroke-width="2.8"/>
       <line x1="392" y1="308" x2="392" y2="324" stroke="${p.sage}" stroke-width="2.8"/>` +
      math(216, 68, 'A', p.stroke, 21) + math(98, 326, 'B', p.stroke, 21) + math(502, 326, 'C', p.stroke, 21) +
      math(148, 198, 'c', p.stroke, 21) + math(372, 186, 'b', p.stroke, 21) +
      math(244, 224, 'm_a', p.accent, 20) +
      mono(208, 344, 'a/2', p.sage, 13) + mono(392, 344, 'a/2', p.sage, 13) +
      mono(300, 384, 'Median m_a joins vertex A to midpoint of side a', p.muted, 12)
    ),

    'tri-vec-area': (p, { hid, wrap, axes, arrow, mono }) => wrap(
      axes(126, 316, 78, 522, 68, 356) +
      `<polygon points="126,316 266,112 454,224" fill="url(#${hid})" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
      arrow(126, 316, 263, 116, 'a', 3) +
      arrow(126, 316, 449, 226, 's', 3) +
      `<circle cx="126" cy="316" r="5.5" fill="${p.stroke}"/>
       <circle cx="266" cy="112" r="5.5" fill="${p.accent}"/>
       <circle cx="454" cy="224" r="5.5" fill="${p.sage}"/>` +
      mono(116, 340, 'A(0, 0)', p.stroke, 12.5, 'end') +
      mono(266, 94, 'B', p.accent, 15) +
      mono(468, 228, 'C', p.sage, 15, 'start') +
      mono(176, 198, 'Vec B', p.accent, 13, 'end') +
      mono(318, 294, 'Vec C', p.sage, 13) +
      mono(284, 220, 'Area A', p.stroke, 14)
    ),

    'circle-arc-deg': (p, { wrap, math, mono }) => wrap(
      `<circle cx="300" cy="212" r="126" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
       <line x1="174" y1="212" x2="426" y2="212" stroke="${p.stroke}" stroke-width="2" stroke-dasharray="5 4"/>
       <line x1="300" y1="212" x2="237" y2="103" stroke="${p.stroke}" stroke-width="2.2"/>
       <line x1="300" y1="212" x2="363" y2="103" stroke="${p.stroke}" stroke-width="2.2"/>
       <path d="M 237,103 A 126,126 0 0 1 363,103" fill="none" stroke="${p.accent}" stroke-width="5" stroke-linecap="round"/>
       <path d="M 276,170 A 48,48 0 0 1 324,170" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
       <circle cx="300" cy="212" r="4.5" fill="${p.stroke}"/>` +
      mono(300, 76, 'Arc Length S', p.accent, 14) +
      math(300, 158, '&theta;&deg;', p.sage, 19) +
      mono(300, 236, 'Diameter D', p.stroke, 13)
    ),

    'circle-sector-deg': (p, { hid, wrap, math, mono }) => wrap(
      `<circle cx="300" cy="212" r="126" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
       <path d="M 300,212 L 237,103 A 126,126 0 0 1 363,103 Z" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.6" stroke-linejoin="round"/>
       <path d="M 276,170 A 48,48 0 0 1 324,170" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
       <circle cx="300" cy="212" r="4.5" fill="${p.stroke}"/>` +
      mono(300, 136, 'Sector A', p.accent, 14) +
      math(300, 192, '&theta;&deg;', p.sage, 18) +
      math(344, 164, 'r', p.stroke, 21)
    ),

    'circle-tangent-radius': (p, { wrap, math, mono }) => wrap(
      `<circle cx="192" cy="212" r="104" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.5"/>
       <line x1="192" y1="212" x2="229" y2="115" stroke="${p.sage}" stroke-width="2.8"/>
       <line x1="229" y1="115" x2="484" y2="212" stroke="${p.accent}" stroke-width="3"/>
       <line x1="192" y1="212" x2="484" y2="212" stroke="${p.stroke}" stroke-width="2.4" stroke-dasharray="6 4"/>
       <polyline points="223,130 238,136 244,121" fill="none" stroke="${p.stroke}" stroke-width="2"/>
       <circle cx="192" cy="212" r="4.5" fill="${p.stroke}"/>
       <circle cx="229" cy="115" r="5" fill="${p.accent}"/>
       <circle cx="484" cy="212" r="5" fill="${p.stroke}"/>` +
      math(194, 162, 'r', p.sage, 21) +
      mono(374, 146, 'Tangent t', p.accent, 14) +
      mono(346, 238, 'Distance d', p.stroke, 13) +
      mono(258, 102, '90°', p.stroke, 13)
    ),

    'opt-polygon-perim-area': (p, { hid, wrap, math, mono }) => wrap(
      `<rect x="210" y="96" width="180" height="180" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.8"/>
       <line x1="300" y1="88" x2="300" y2="104" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="300" y1="268" x2="300" y2="284" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="202" y1="186" x2="218" y2="186" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="382" y1="186" x2="398" y2="186" stroke="${p.stroke}" stroke-width="2.4"/>` +
      math(300, 312, 's', p.accent, 22) +
      mono(300, 356, 'All n equal sides (s = P / n) optimize Area & Perimeter', p.muted, 12)
    ),

    'opt-cyl-closed': (p, { hid, wrap, math, mono }) => wrap(
      `<rect x="216" y="122" width="168" height="168" fill="${p.accentSoft}" stroke="none"/>
       <line x1="216" y1="122" x2="216" y2="290" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="384" y1="122" x2="384" y2="290" stroke="${p.stroke}" stroke-width="2.6"/>
       <ellipse cx="300" cy="122" rx="84" ry="24" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.6"/>
       <path d="M 216,290 A 84,24 0 0 0 384,290" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.6"/>
       <path d="M 216,290 A 84,24 0 0 1 384,290" fill="none" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <line x1="300" y1="122" x2="384" y2="122" stroke="${p.sage}" stroke-width="2.6"/>` +
      math(342, 112, 'r', p.sage, 20) +
      math(408, 212, 'h', p.accent, 22) +
      mono(300, 356, 'Closed Cylinder (2 Lids) · Min Surface Area', p.muted, 12.5)
    ),

    'opt-cyl-open': (p, { wrap, math, mono }) => wrap(
      `<rect x="216" y="186" width="168" height="104" fill="${p.sageSoft}" stroke="none"/>
       <line x1="216" y1="186" x2="216" y2="290" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="384" y1="186" x2="384" y2="290" stroke="${p.stroke}" stroke-width="2.6"/>
       <ellipse cx="300" cy="186" rx="84" ry="24" fill="none" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>
       <path d="M 216,290 A 84,24 0 0 0 384,290" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.6"/>
       <path d="M 216,290 A 84,24 0 0 1 384,290" fill="none" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <line x1="300" y1="290" x2="384" y2="290" stroke="${p.accent}" stroke-width="2.6"/>` +
      math(342, 278, 'r', p.accent, 20) +
      math(408, 244, 'h', p.sage, 22) +
      mono(300, 356, 'Open-Top Cylinder (No Top Lid) · Min Surface Area', p.muted, 12.5)
    ),

    'ic-shell-method': (p, { hid, wrap, axes, arrow, mono }) => wrap(
      axes(110, 312, 74, 294, 78, 344, 'x', 'y') +
      `<path d="M 92,98 A 18,9 0 1 0 128,98" fill="none" stroke="${p.accent}" stroke-width="2" marker-end="url(#mArr-ic-shell-method-a)"/>
       <rect x="196" y="146" width="28" height="166" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.4"/>
       <circle cx="210" cy="229" r="4" fill="${p.accent}"/>` +
      arrow(112, 229, 204, 229, 's', 2.2) +
      mono(158, 216, 'x̄', p.sage, 14) +
      mono(210, 132, 'dx', p.accent, 13) +
      mono(240, 234, 'y', p.stroke, 14, 'start') +
      `<ellipse cx="446" cy="146" rx="92" ry="26" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
       <ellipse cx="446" cy="146" rx="76" ry="20" fill="none" stroke="${p.accent}" stroke-width="1.8"/>
       <line x1="354" y1="146" x2="354" y2="296" stroke="${p.stroke}" stroke-width="2.2"/>
       <line x1="538" y1="146" x2="538" y2="296" stroke="${p.stroke}" stroke-width="2.2"/>
       <rect x="522" y="146" width="16" height="150" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.6"/>
       <path d="M 354,296 A 92,26 0 0 0 538,296" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
       <path d="M 354,296 A 92,26 0 0 1 538,296" fill="none" stroke="${p.muted}" stroke-width="1.5" stroke-dasharray="5 4"/>` +
      mono(446, 226, 'Hollow Shell', p.accent, 13) +
      mono(300, 380, 'Vertical strip PARALLEL (∥) to rotation axis sweeps a cylindrical shell', p.muted, 11.5)
    )
  });
})();
