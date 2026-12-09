window.ExtraSlides = (() => {
  const PI = Math.PI;
  const toRad = (val, unit) => (unit === 'deg' ? (val * PI) / 180 : val);
  const pos = (...vals) => vals.every((v) => Number.isFinite(v) && v > 0);
  const fmt = (num) => {
    if (!Number.isFinite(num)) return '—';
    const abs = Math.abs(num);
    if (abs !== 0 && (abs >= 1e9 || abs < 1e-4)) {
      return num.toExponential(4).replace(/\.?0+e/, 'e');
    }
    return Number(num.toFixed(4)).toString();
  };

  // ==================== 6 NEW 2D PLANE GEOMETRY SLIDES ====================
  const slides2D = [
    {
      id: 'polygon-angles',
      category: '2d',
      title: 'Regular Polygon Interior Angle',
      latex: String.raw`\theta = \frac{(n - 2) \cdot 180^\circ}{n}`,
      fallbackHtml: `<span class="math-var">&theta;</span><span class="math-op">=</span><span class="math-frac"><span class="num">(<span class="math-var">n</span>&minus;2)&middot;180&deg;</span><span class="den"><span class="math-var">n</span></span></span>`,
      legend: [['n', 'number of sides of the polygon'], ['&theta;', 'measure of each interior angle']]
    },
    {
      id: 'parabolic-segment',
      category: '2d',
      title: 'Area of a Parabolic Segment',
      latex: String.raw`A = \frac{2}{3}bh`,
      fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">2</span><span class="den">3</span></span><span class="math-var">bh</span>`,
      legend: [['b', 'base chord width'], ['h', 'perpendicular height to vertex']]
    },
    {
      id: 'triangle-inradius',
      category: '2d',
      title: 'Inradius of a Triangle',
      latex: String.raw`r = \frac{A}{s}`,
      fallbackHtml: `<span class="math-var">r</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">A</span></span><span class="den"><span class="math-var">s</span></span></span>`,
      legend: [['r', 'radius of the inscribed circle'], ['A', 'area of the triangle'], ['s', 'semi-perimeter']]
    },
    {
      id: 'triangle-circumradius',
      category: '2d',
      title: 'Circumradius of a Triangle',
      latex: String.raw`R = \frac{abc}{4A}`,
      fallbackHtml: `<span class="math-var">R</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">abc</span></span><span class="den">4<span class="math-var">A</span></span></span>`,
      legend: [['R', 'radius of the circumscribed circle'], ['a, b, c', 'side lengths of the triangle'], ['A', 'area of the triangle']]
    },
    {
      id: 'law-of-sines',
      category: '2d',
      title: 'Law of Sines',
      latex: String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
      fallbackHtml: `<span class="math-frac"><span class="num"><span class="math-var">a</span></span><span class="den">sin&thinsp;<span class="math-var">A</span></span></span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">b</span></span><span class="den">sin&thinsp;<span class="math-var">B</span></span></span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">c</span></span><span class="den">sin&thinsp;<span class="math-var">C</span></span></span><span class="math-op">=</span>2<span class="math-var">R</span>`,
      legend: [['a, b, c', 'side lengths opposite A, B, C'], ['A, B, C', 'interior angles'], ['R', 'circumradius']]
    },
    {
      id: 'law-of-cosines',
      category: '2d',
      title: 'Law of Cosines',
      latex: String.raw`c^2 = a^2 + b^2 - 2ab\cos C`,
      fallbackHtml: `<span class="math-var">c</span><sup class="math-sup">2</sup><span class="math-op">=</span><span class="math-var">a</span><sup class="math-sup">2</sup><span class="math-op">+</span><span class="math-var">b</span><sup class="math-sup">2</sup><span class="math-op">&minus;</span>2<span class="math-var">ab</span>&thinsp;cos&thinsp;<span class="math-var">C</span>`,
      legend: [['a, b', 'lengths of two known sides'], ['C', 'included angle opposite side c'], ['c', 'side length opposite angle C']]
    }
  ];

  // ==================== 6 NEW 3D SOLID MENSURATION SLIDES ====================
  const slides3D = [
    {
      id: 'hollow-cylinder-vol',
      category: '3d',
      title: 'Volume of a Hollow Cylinder (Pipe)',
      latex: String.raw`V = \pi(R^2 - r^2)h`,
      fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span>&pi;(<span class="math-var">R</span><sup class="math-sup">2</sup>&minus;<span class="math-var">r</span><sup class="math-sup">2</sup>)<span class="math-var">h</span>`,
      legend: [['R', 'outer radius'], ['r', 'inner (bore) radius'], ['h', 'length / height of the pipe']]
    },
    {
      id: 'hemisphere-vol',
      category: '3d',
      title: 'Volume of a Hemisphere',
      latex: String.raw`V = \frac{2}{3}\pi r^3`,
      fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">2</span><span class="den">3</span></span>&pi;<span class="math-var">r</span><sup class="math-sup">3</sup>`,
      legend: [['r', 'radius of the hemisphere']]
    },
    {
      id: 'spherical-zone-sa',
      category: '3d',
      title: 'Surface Area of a Spherical Zone',
      latex: String.raw`A = 2\pi Rh`,
      fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span>2&pi;<span class="math-var">Rh</span>`,
      legend: [['R', 'radius of the sphere'], ['h', 'perpendicular height of the zone']]
    },
    {
      id: 'spherical-sector-vol',
      category: '3d',
      title: 'Volume of a Spherical Sector',
      latex: String.raw`V = \frac{2}{3}\pi R^2 h`,
      fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">2</span><span class="den">3</span></span>&pi;<span class="math-var">R</span><sup class="math-sup">2</sup><span class="math-var">h</span>`,
      legend: [['R', 'radius of the sphere'], ['h', 'height of the spherical cap']]
    },
    {
      id: 'spherical-segment-2b',
      category: '3d',
      title: 'Spherical Segment (Two Bases)',
      latex: String.raw`V = \frac{1}{6}\pi h(3a^2 + 3b^2 + h^2)`,
      fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">6</span></span>&pi;<span class="math-var">h</span>(3<span class="math-var">a</span><sup class="math-sup">2</sup>+3<span class="math-var">b</span><sup class="math-sup">2</sup>+<span class="math-var">h</span><sup class="math-sup">2</sup>)`,
      legend: [['a', 'radius of the lower circular base'], ['b', 'radius of the upper circular base'], ['h', 'thickness between parallel bases']]
    },
    {
      id: 'pappus-guldinus',
      category: '3d',
      title: 'Pappus-Guldinus Theorem (Volume)',
      latex: String.raw`V = 2\pi \bar{r} A`,
      fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span>2&pi;<span class="math-var" style="text-decoration:overline">r</span><span class="math-var">A</span>`,
      legend: [['A', 'area of the revolved plane region'], ['<span style="text-decoration:overline">r</span>', 'distance from centroid to axis']]
    }
  ];

  // ==================== REGISTER VARIABLE COLOR MAPS ====================
  if (window.VarColors) {
    const maps = {
      'polygon-angles':        { n: 'c1', 'θ': 'c2', 'φ': 'c3', S: 'c2' },
      'parabolic-segment':     { b: 'c1', h: 'c2' },
      'triangle-inradius':     { r: 'c1', A: 'c2', s: 'c3' },
      'triangle-circumradius': { R: 'c1', a: 'c2', b: 'c3', c: 'c4' },
      'law-of-sines':          { a: 'c1', A: 'c1', b: 'c2', B: 'c2', c: 'c3', C: 'c3', R: 'c4' },
      'law-of-cosines':        { a: 'c1', b: 'c2', c: 'c3', C: 'c4' },
      'hollow-cylinder-vol':   { R: 'c1', r: 'c2', h: 'c3', D: 'c1', d: 'c2' },
      'hemisphere-vol':        { r: 'c1' },
      'spherical-zone-sa':     { R: 'c1', h: 'c2' },
      'spherical-sector-vol':  { R: 'c1', h: 'c2', a: 'c3' },
      'spherical-segment-2b':  { a: 'c1', b: 'c2', h: 'c3' },
      'pappus-guldinus':       { A: 'c1', r: 'c2', L: 'c3' }
    };
    Object.entries(maps).forEach(([id, map]) => window.VarColors.registerSlideMap(id, map));
  }

  // ==================== REGISTER ALT FORMS, INTUITION & TRAPS ====================
  if (window.SLIDE_NOTES) {
    Object.assign(window.SLIDE_NOTES, {
      'polygon-angles': {
        intuition: 'Any n-sided polygon splits into (n - 2) non-overlapping triangles of 180 degrees each; dividing by n gives one interior angle.',
        trap: 'Exterior angles of ANY convex polygon always sum to 360 degrees, regardless of n.'
      },
      'parabolic-segment': {
        intuition: 'Archimedes proved a parabolic segment fills exactly 2/3 of its bounding b-by-h rectangle, leaving 1/3 outside (the spandrel).',
        trap: 'Valid when the base chord b is symmetric across the parabola axis (or h is measured parallel to the axis).'
      },
      'triangle-inradius': {
        intuition: 'Connecting the incenter to all three vertices forms three triangles of altitude r and bases a, b, c: A = (1/2)r(a + b + c) = r*s.',
        trap: 'Do not confuse the incircle (tangent to all 3 sides inside) with the circumcircle (passing through all 3 vertices).'
      },
      'triangle-circumradius': {
        intuition: 'Eliminates the angle by combining the Law of Sines (a / sin A = 2R) with the SAS area formula (A = (1/2)bc sin A).',
        trap: 'For any right triangle, the circumcenter is the hypotenuse midpoint, so R = c / 2.'
      },
      'law-of-sines': {
        intuition: 'Every side divided by the sine of its opposite angle equals the diameter 2R of the triangle\'s circumcircle.',
        trap: 'Never use Law of Sines to find the largest angle first (sin⁻¹ cannot return obtuse angles > 90°). In the SSA case, always test the supplement (180° − θ).'
      },
      'law-of-cosines': {
        intuition: 'A generalized Pythagorean theorem: when C = 90 degrees, cos(90) = 0 and the -2ab cos C term vanishes.',
        trap: 'Use Law of Cosines first for SSS/SAS (the largest angle is always opposite the longest side). When C > 90°, cos C is negative so c² > a² + b².'
      },
      'hollow-cylinder-vol': {
        intuition: 'Extrudes an annulus cross-section pi(R^2 - r^2) through length h—outer cylinder minus inner hollow bore.',
        trap: 'For Total Surface Area, include BOTH the outer wall (2piRh) AND the inner bore wall (2pirh), plus both ring ends.'
      },
      'hemisphere-vol': {
        intuition: 'Exactly half of a full sphere\'s volume: (1/2) * (4/3)pi*r^3 = (2/3)pi*r^3.',
        trap: 'Curved Surface Area is 2*pi*r^2, while Total Surface Area adds the flat circular base to give 3*pi*r^2.'
      },
      'spherical-zone-sa': {
        intuition: 'Archimedes\' Hat-Box Theorem: any slice of thickness h on a sphere has the exact same curved area as a bounding cylinder of height h (2*pi*R*h).',
        trap: 'The curved area depends ONLY on sphere radius R and slice height h—not on where the band sits vertically.'
      },
      'spherical-sector-vol': {
        intuition: 'Like a pyramid or cone, its volume is (1/3) * (curved cap area 2*pi*R*h) * R = (2/3)pi*R^2*h.',
        trap: 'h is the height of the top CAP only, not the full distance from the sphere center to the pole.'
      },
      'spherical-segment-2b': {
        intuition: 'Obtained by subtracting a smaller spherical cap from a larger one; setting b = 0 recovers the single-base spherical cap formula.',
        trap: 'a and b are the radii of the flat cut circles, NOT the radius of the parent sphere.'
      },
      'pappus-guldinus': {
        intuition: 'Volume of revolution equals the generating area A times the circular path length 2*pi*r-bar traced by its centroid.',
        trap: 'The axis of revolution must NOT cross through the interior of the generating area A.'
      }
    });
  }

  // ==================== REGISTER WORKED EXAMPLES ====================
  if (window.FormulaExamples) {
    window.FormulaExamples.registerMap({
      'polygon-angles': {
        given: [['n', '6 (hexagon)']],
        steps: [String.raw`\theta = \frac{(6 - 2)\cdot 180^\circ}{6} = 120^\circ`],
        results: [{ label: 'Interior (θ)', text: '120°' }, { label: 'Exterior (φ)', text: '60°' }]
      },
      'parabolic-segment': {
        given: [['b', '12'], ['h', '6']],
        steps: [String.raw`A = \frac{2}{3}(12)(6) = 48`],
        results: [{ label: 'Segment Area (A)', text: '48' }, { label: 'Spandrel', text: '24' }]
      },
      'triangle-inradius': {
        given: [['a', '5'], ['b', '6'], ['c', '7']],
        steps: [
          String.raw`s = 9,\quad A = \sqrt{9(4)(3)(2)} = 6\sqrt{6} \approx 14.6969`,
          String.raw`r = \frac{A}{s} = \frac{6\sqrt{6}}{9} = \frac{2\sqrt{6}}{3}`
        ],
        results: [{ label: 'Inradius (r)', text: '1.633' }]
      },
      'triangle-circumradius': {
        given: [['a', '5'], ['b', '6'], ['c', '7']],
        steps: [
          String.raw`A = 6\sqrt{6} \approx 14.6969`,
          String.raw`R = \frac{(5)(6)(7)}{4(14.6969)} \approx 3.5722`
        ],
        results: [{ label: 'Circumradius (R)', text: '3.5722' }]
      },
      'law-of-sines': {
        given: [['a', '10'], ['A', '45°'], ['B', '60°']],
        steps: [String.raw`b = \frac{10\sin 60^\circ}{\sin 45^\circ} = 5\sqrt{6} \approx 12.2474`],
        results: [{ label: 'Side b', text: '12.2474' }, { label: 'Circumradius (R)', text: '7.0711' }]
      },
      'law-of-cosines': {
        given: [['a', '7'], ['b', '9'], ['C', '60°']],
        steps: [String.raw`c = \sqrt{7^2 + 9^2 - 2(7)(9)\cos 60^\circ} = \sqrt{67}`],
        results: [{ label: 'Side c', text: '8.1854' }]
      },
      'hollow-cylinder-vol': {
        given: [['R', '6'], ['r', '4'], ['h', '10']],
        steps: [String.raw`V = \pi(6^2 - 4^2)(10) = 200\pi`],
        results: [{ label: 'Volume (V)', text: '628.3185' }, { label: 'Exact', text: '200π' }]
      },
      'hemisphere-vol': {
        given: [['r', '5']],
        steps: [String.raw`V = \frac{2}{3}\pi(5^3) = \frac{250}{3}\pi`],
        results: [{ label: 'Volume (V)', text: '261.7994' }, { label: 'Total SA', text: '75π' }]
      },
      'spherical-zone-sa': {
        given: [['R', '10'], ['h', '4']],
        steps: [String.raw`A = 2\pi(10)(4) = 80\pi`],
        results: [{ label: 'Zone Area (A)', text: '251.3274' }, { label: 'Exact', text: '80π' }]
      },
      'spherical-sector-vol': {
        given: [['R', '10'], ['h', '3']],
        steps: [String.raw`V = \frac{2}{3}\pi(10^2)(3) = 200\pi`],
        results: [{ label: 'Volume (V)', text: '628.3185' }, { label: 'Exact', text: '200π' }]
      },
      'spherical-segment-2b': {
        given: [['a', '8'], ['b', '5'], ['h', '4']],
        steps: [String.raw`V = \frac{1}{6}\pi(4)\left(3(8^2) + 3(5^2) + 4^2\right) = \frac{566}{3}\pi`],
        results: [{ label: 'Volume (V)', text: '592.7138' }]
      },
      'pappus-guldinus': {
        given: [['<span style="text-decoration:overline">r</span>', '5'], ['A', '12']],
        steps: [String.raw`V = 2\pi(5)(12) = 120\pi`],
        results: [{ label: 'Volume (V)', text: '376.9911' }, { label: 'Exact', text: '120π' }]
      }
    });
  }

  // ==================== 6 NEW 2D VECTOR SVG DIAGRAMS ====================
  function get2DSVG(id, ctx) {
    const { stroke, fill, aux, vc, wrap, txt } = ctx;

    switch (id) {
      case 'polygon-angles': {
        const cn = vc('n'), ct = vc('θ');
        const cx = 280, cy = 216, R = 142;
        const pts = [];
        for (let i = 0; i < 5; i++) {
          const ang = -PI / 2 + (2 * PI * i) / 5;
          pts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
        }
        const pStr = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
        const v = pts[2];
        return wrap(`
          <polygon points="${pStr}" fill="${fill}" stroke="${cn}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M ${(v[0] - 44).toFixed(1)},${v[1].toFixed(1)} A 44,44 0 0 1 ${(v[0] + 13.6).toFixed(1)},${(v[1] - 41.8).toFixed(1)}" fill="none" stroke="${ct}" stroke-width="2.8"/>
          <path d="M ${v[0].toFixed(1)},${v[1].toFixed(1)} L ${(v[0] - 44).toFixed(1)},${v[1].toFixed(1)} A 44,44 0 0 1 ${(v[0] + 13.6).toFixed(1)},${(v[1] - 41.8).toFixed(1)} Z" fill="${ct}" opacity="0.16"/>
          ${txt(v[0] - 28, v[1] - 32, '&theta;', ct, 26)}
          ${txt(cx, cy + 8, 'n sides', cn, 22)}
        `);
      }

      case 'parabolic-segment': {
        const cb = vc('b'), ch = vc('h');
        return wrap(`
          <!-- Faint bounding rectangle for 2/3 visual intuition -->
          <rect x="95" y="100" width="370" height="230" fill="none" stroke="${aux}" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.55"/>
          <!-- Parabolic curve (Q control y = 2*100 - 330 = -130 puts vertex exactly at y=100) -->
          <path d="M 95,330 Q 280,-130 465,330 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
          <line x1="95" y1="330" x2="465" y2="330" stroke="${cb}" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="280" y1="100" x2="280" y2="330" stroke="${ch}" stroke-width="2.6" stroke-dasharray="7 6"/>
          <polyline points="280,312 298,312 298,330" fill="none" stroke="${ch}" stroke-width="2"/>
          <circle cx="280" cy="100" r="4" fill="${ch}"/>
          ${txt(302, 224, 'h', ch, 28, 'start')}
          ${txt(280, 368, 'b', cb, 28)}
        `);
      }

      case 'triangle-inradius': {
        const cr = vc('r'), cA = vc('A');
        const p1 = [95, 345], p2 = [465, 345], p3 = [255, 72];
        const a = Math.hypot(p2[0] - p3[0], p2[1] - p3[1]);
        const b = Math.hypot(p3[0] - p1[0], p3[1] - p1[1]);
        const c = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
        const per = a + b + c;
        const ix = (a * p1[0] + b * p2[0] + c * p3[0]) / per;
        const iy = (a * p1[1] + b * p2[1] + c * p3[1]) / per;
        const s = per / 2;
        const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        const r = area / s;
        return wrap(`
          <polygon points="${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}" fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="${r.toFixed(1)}" fill="${cr}" fill-opacity="0.10" stroke="${cr}" stroke-width="2.6"/>
          <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="4" fill="${cr}"/>
          <line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${ix.toFixed(1)}" y2="345" stroke="${cr}" stroke-width="2.8" stroke-linecap="round"/>
          <polyline points="${ix.toFixed(1)},329 ${(ix + 16).toFixed(1)},329 ${(ix + 16).toFixed(1)},345" fill="none" stroke="${cr}" stroke-width="1.9"/>
          ${txt(ix + 16, (iy + 345) / 2 + 4, 'r', cr, 28, 'start')}
          ${txt(ix - 36, iy - 12, 'A', cA, 24)}
        `);
      }

      case 'triangle-circumradius': {
        const cR = vc('R'), ca = vc('a'), cb = vc('b'), cc = vc('c');
        const cx = 280, cy = 212, R = 152;
        const pt = (deg) => [cx + R * Math.cos((deg * PI) / 180), cy + R * Math.sin((deg * PI) / 180)];
        const p1 = pt(-104), p2 = pt(26), p3 = pt(158);
        return wrap(`
          <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${cR}" stroke-width="2.3" stroke-dasharray="7 5"/>
          <polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${p3[0].toFixed(1)},${p3[1].toFixed(1)}" fill="${fill}" stroke="none"/>
          <line x1="${p2[0].toFixed(1)}" y1="${p2[1].toFixed(1)}" x2="${p3[0].toFixed(1)}" y2="${p3[1].toFixed(1)}" stroke="${ca}" stroke-width="3" stroke-linecap="round"/>
          <line x1="${p3[0].toFixed(1)}" y1="${p3[1].toFixed(1)}" x2="${p1[0].toFixed(1)}" y2="${p1[1].toFixed(1)}" stroke="${cb}" stroke-width="3" stroke-linecap="round"/>
          <line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${cc}" stroke-width="3" stroke-linecap="round"/>
          <line x1="${cx}" y1="${cy}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${cR}" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="${cx}" cy="${cy}" r="4.2" fill="${cR}"/>
          ${txt((cx + p2[0]) / 2 - 12, (cy + p2[1]) / 2 - 22, 'R', cR, 26)}
          ${txt((p2[0] + p3[0]) / 2, (p2[1] + p3[1]) / 2 + 30, 'a', ca, 26)}
          ${txt((p3[0] + p1[0]) / 2 - 24, (p3[1] + p1[1]) / 2 - 8, 'b', cb, 26)}
          ${txt((p1[0] + p2[0]) / 2 + 24, (p1[1] + p2[1]) / 2 - 8, 'c', cc, 26)}
        `);
      }

      case 'law-of-sines': {
        const ca = vc('a'), cb = vc('b'), cc = vc('c');
        const A = [95, 340], B = [465, 340], C = [225, 82];
        return wrap(`
          <polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="${fill}" stroke="none"/>
          <line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" stroke="${ca}" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="${C[0]}" y1="${C[1]}" x2="${A[0]}" y2="${A[1]}" stroke="${cb}" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${cc}" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Opposite angle arcs color-matched to opposite sides -->
          <path d="M 145,340 A 50,50 0 0 0 118,295" fill="none" stroke="${ca}" stroke-width="2.6"/>
          <path d="M 432,304 A 48,48 0 0 0 417,340" fill="none" stroke="${cb}" stroke-width="2.6"/>
          <path d="M 203,125 A 48,48 0 0 0 258,117" fill="none" stroke="${cc}" stroke-width="2.6"/>
          ${txt(154, 322, 'A', ca, 24)}
          ${txt(364, 198, 'a', ca, 28)}
          ${txt(406, 322, 'B', cb, 24)}
          ${txt(138, 200, 'b', cb, 28)}
          ${txt(232, 152, 'C', cc, 24)}
          ${txt(280, 376, 'c', cc, 28)}
        `);
      }

      case 'law-of-cosines': {
        const ca = vc('a'), cb = vc('b'), cc = vc('c'), cC = vc('C');
        const P = [95, 340], Q = [465, 340], R = [235, 84];
        return wrap(`
          <polygon points="${P[0]},${P[1]} ${Q[0]},${Q[1]} ${R[0]},${R[1]}" fill="${fill}" stroke="none"/>
          <path d="M 95,340 L 152,340 A 57,57 0 0 0 123,290 Z" fill="${cC}" opacity="0.18"/>
          <path d="M 152,340 A 57,57 0 0 0 123,290" fill="none" stroke="${cC}" stroke-width="2.8"/>
          <line x1="${P[0]}" y1="${P[1]}" x2="${R[0]}" y2="${R[1]}" stroke="${ca}" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="${P[0]}" y1="${P[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="${cb}" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="${R[0]}" y1="${R[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="${cc}" stroke-width="3.2" stroke-linecap="round"/>
          ${txt(144, 202, 'a', ca, 28)}
          ${txt(280, 376, 'b', cb, 28)}
          ${txt(372, 198, 'c', cc, 28)}
          ${txt(164, 322, 'C', cC, 26)}
        `);
      }

      default:
        return null;
    }
  }

  // ==================== 6 NEW 3D SOLID MENSURATION DIAGRAMS ====================
  function render3D(id, h3) {
    const {
      ctx, cx, cy, scale, pal, vc,
      proj, drawLabel, drawLine3D, drawDot3D,
      drawCircleXZ, drawLatheSolid
    } = h3;
    const [fr, fg, fb] = pal.faceBase;

    switch (id) {
      case 'hollow-cylinder-vol': {
        const cR = vc('R'), cr = vc('r'), ch = vc('h');
        const yBot = -0.95, yTop = 0.95, R = 1.0, r = 0.54;
        drawLatheSolid(yBot, R, yTop, R, cx, cy, scale, pal);

        // Inner bore circles & dashed vertical bore walls
        drawCircleXZ(yBot, r, cx, cy, scale, pal, 0.04, true);
        drawCircleXZ(yTop, r, cx, cy, scale, pal, pal.dark ? 0.03 : 0.05, false);

        const silBotIn = h3.getCircleSilhouette(yBot, r, cx, cy, scale);
        const silTopIn = h3.getCircleSilhouette(yTop, r, cx, cy, scale);
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = pal.hidden;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(silBotIn.left.x, silBotIn.left.y); ctx.lineTo(silTopIn.left.x, silTopIn.left.y);
        ctx.moveTo(silBotIn.right.x, silBotIn.right.y); ctx.lineTo(silTopIn.right.x, silTopIn.right.y);
        ctx.stroke();
        ctx.restore();

        // Labeled outer radius R, inner radius r, and height h
        drawLine3D([0, yTop, 0], [R, yTop, 0], cx, cy, scale, cR, 2.6);
        drawLine3D([0, yTop, 0], [-r, yTop, 0], cx, cy, scale, cr, 2.6);
        drawLine3D([1.22, yBot, 0], [1.22, yTop, 0], cx, cy, scale, ch, 2.2, true);
        drawDot3D([0, yTop, 0], cx, cy, scale, pal.stroke, 3.3);
        drawLabel('R', [R * 0.56, yTop, 0], cx, cy, scale, cR, 0, -14);
        drawLabel('r', [-r * 0.52, yTop, 0], cx, cy, scale, cr, 0, -14);
        drawLabel('h', [1.22, 0, 0], cx, cy, scale, ch, 14, 0);
        break;
      }

      case 'hemisphere-vol': {
        const cr = vc('r');
        const R = 1.12, y0 = -0.32;
        const radPx = R * scale;
        const baseCenter = proj([0, y0, 0], cx, cy, scale);

        // Soft shaded upper dome silhouette
        ctx.save();
        ctx.beginPath();
        ctx.arc(baseCenter.x, baseCenter.y, radPx, PI, 0, false);
        ctx.closePath();
        ctx.fillStyle = `rgba(${fr},${fg},${fb},${pal.dark ? 0.16 : 0.15})`;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.3;
        ctx.stroke();
        ctx.restore();

        // 3D dome meridian ribs for clear depth when rotating
        for (let m = 0; m < 4; m++) {
          const phi = (m * PI) / 4;
          ctx.beginPath();
          for (let i = 0; i <= 32; i++) {
            const theta = (i / 32) * PI;
            const x = R * Math.cos(theta) * Math.cos(phi);
            const y = y0 + R * Math.sin(theta);
            const z = R * Math.cos(theta) * Math.sin(phi);
            const p = proj([x, y, z], cx, cy, scale);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = `rgba(${fr},${fg},${fb},${pal.dark ? 0.25 : 0.24})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Flat circular base
        drawCircleXZ(y0, R, cx, cy, scale, pal, pal.dark ? 0.14 : 0.16, true);
        drawLine3D([0, y0, 0], [R, y0, 0], cx, cy, scale, cr, 2.7);
        drawDot3D([0, y0, 0], cx, cy, scale, cr, 3.6);
        drawLabel('r', [R * 0.52, y0, 0], cx, cy, scale, cr, 0, 16);
        break;
      }

      case 'spherical-zone-sa': {
        const cR = vc('R'), ch = vc('h');
        const R = 1.15, radPx = R * scale;
        const y1 = -0.22, y2 = 0.56;
        const r1 = Math.sqrt(R * R - y1 * y1);
        const r2 = Math.sqrt(R * R - y2 * y2);

        // Ghost full sphere
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, 0, PI * 2);
        ctx.strokeStyle = pal.hidden;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();

        // Highlighted curved band between y1 and y2
        const aTop = Math.asin(y2 / R);
        const aBot = Math.asin(y1 / R);
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, -aTop, -aBot, false);
        ctx.arc(cx, cy, radPx, PI + aBot, PI + aTop, false);
        ctx.closePath();
        ctx.fillStyle = `rgba(${fr},${fg},${fb},${pal.dark ? 0.20 : 0.20})`;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();

        drawCircleXZ(y1, r1, cx, cy, scale, pal, 0.08, true);
        drawCircleXZ(y2, r2, cx, cy, scale, pal, 0.12, true);

        drawLine3D([0, y1, 0], [0, y2, 0], cx, cy, scale, ch, 2.6);
        drawLine3D([0, 0, 0], [R * 0.72, -R * 0.69, 0], cx, cy, scale, cR, 2.2, true);
        drawDot3D([0, 0, 0], cx, cy, scale, cR, 3.4);
        drawDot3D([0, y1, 0], cx, cy, scale, ch, 3.2);
        drawDot3D([0, y2, 0], cx, cy, scale, ch, 3.2);
        drawLabel('h', [0, (y1 + y2) / 2, 0], cx, cy, scale, ch, 15, 0);
        drawLabel('R', [R * 0.36, -R * 0.35, 0], cx, cy, scale, cR, 15, -6);
        break;
      }

      case 'spherical-sector-vol': {
        const cR = vc('R'), ch = vc('h');
        const R = 1.15, radPx = R * scale;
        const capY = 0.50;
        const capR = Math.sqrt(R * R - capY * capY);

        // Ghost full sphere
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, 0, PI * 2);
        ctx.strokeStyle = pal.hidden;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();

        // Cap dome + cone fill down to sphere center
        const aCap = Math.asin(capY / R);
        const centerP = proj([0, 0, 0], cx, cy, scale);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(centerP.x, centerP.y);
        ctx.arc(cx, cy, radPx, PI + aCap, -aCap, false);
        ctx.closePath();
        ctx.fillStyle = `rgba(${fr},${fg},${fb},${pal.dark ? 0.19 : 0.18})`;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();

        drawCircleXZ(capY, capR, cx, cy, scale, pal, 0.14, true);

        // Highlighted R (center to cap rim) and h (cap height)
        drawLine3D([0, capY, 0], [0, R, 0], cx, cy, scale, ch, 2.6);
        drawLine3D([0, 0, 0], [capR, capY, 0], cx, cy, scale, cR, 2.7);
        drawDot3D([0, 0, 0], cx, cy, scale, cR, 3.6);
        drawDot3D([0, capY, 0], cx, cy, scale, ch, 3.2);
        drawLabel('h', [0, (capY + R) / 2, 0], cx, cy, scale, ch, 15, 0);
        drawLabel('R', [capR * 0.55, capY * 0.48, 0], cx, cy, scale, cR, 15, 6);
        break;
      }

      case 'spherical-segment-2b': {
        const ca = vc('a'), cb = vc('b'), ch = vc('h');
        const R = 1.15, radPx = R * scale;
        const y1 = -0.36, y2 = 0.56;
        const r1 = Math.sqrt(R * R - y1 * y1);
        const r2 = Math.sqrt(R * R - y2 * y2);

        // Ghost full sphere
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, 0, PI * 2);
        ctx.strokeStyle = pal.hidden;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();

        // Highlighted segment walls
        const aTop = Math.asin(y2 / R);
        const aBot = Math.asin(y1 / R);
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, -aTop, -aBot, false);
        ctx.arc(cx, cy, radPx, PI + aBot, PI + aTop, false);
        ctx.closePath();
        ctx.fillStyle = `rgba(${fr},${fg},${fb},${pal.dark ? 0.20 : 0.19})`;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();

        drawCircleXZ(y1, r1, cx, cy, scale, pal, 0.14, true);
        drawCircleXZ(y2, r2, cx, cy, scale, pal, 0.18, true);

        drawLine3D([0, y1, 0], [r1, y1, 0], cx, cy, scale, ca, 2.6);
        drawLine3D([0, y2, 0], [r2, y2, 0], cx, cy, scale, cb, 2.6);
        drawLine3D([0, y1, 0], [0, y2, 0], cx, cy, scale, ch, 2.4, true);
        drawDot3D([0, y1, 0], cx, cy, scale, ca, 3.3);
        drawDot3D([0, y2, 0], cx, cy, scale, cb, 3.3);
        drawLabel('a', [r1 * 0.52, y1, 0], cx, cy, scale, ca, 0, 15);
        drawLabel('b', [r2 * 0.52, y2, 0], cx, cy, scale, cb, 0, -14);
        drawLabel('h', [0, (y1 + y2) / 2, 0], cx, cy, scale, ch, -15, 0);
        break;
      }

      case 'pappus-guldinus': {
        const cA = vc('A'), cr = vc('r');
        const R = 0.86, tr = 0.30;

        // Vertical axis of revolution
        drawLine3D([0, -1.22, 0], [0, 1.22, 0], cx, cy, scale, pal.stroke, 1.8, true);

        // Revolved swept solid (soft wireframe)
        const uSteps = 44, vSteps = 20;
        for (let j = 0; j < vSteps; j += 2) {
          const v = (j / vSteps) * PI * 2;
          ctx.beginPath();
          for (let i = 0; i <= uSteps; i++) {
            const u = (i / uSteps) * PI * 2;
            const p = proj([
              (R + tr * Math.cos(v)) * Math.cos(u),
              tr * Math.sin(v),
              (R + tr * Math.cos(v)) * Math.sin(u)
            ], cx, cy, scale);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = `rgba(${fr},${fg},${fb},${pal.dark ? 0.22 : 0.24})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // Centroid sweep circle (2*pi*r-bar)
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const t = (i / 60) * PI * 2;
          const p = proj([R * Math.cos(t), 0, R * Math.sin(t)], cx, cy, scale);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = cr;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.restore();

        // Highlighted generating region A on the +X plane
        ctx.save();
        ctx.beginPath();
        for (let j = 0; j <= 36; j++) {
          const v = (j / 36) * PI * 2;
          const p = proj([R + tr * Math.cos(v), tr * Math.sin(v), 0], cx, cy, scale);
          if (j === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.fillStyle = cA;
        ctx.globalAlpha = 0.24;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = cA;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.restore();

        // Centroid radius r-bar
        drawLine3D([0, 0, 0], [R, 0, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, 0, 0], cx, cy, scale, pal.stroke, 3.2);
        drawDot3D([R, 0, 0], cx, cy, scale, cr, 3.8);
        drawLabel('r̄', [R * 0.48, 0, 0], cx, cy, scale, cr, 0, -14);
        drawLabel('A', [R + tr * 0.25, tr * 0.95, 0], cx, cy, scale, cA, 14, -10);
        break;
      }
    }
  }

  return {
    slides2D,
    slides3D,
    get2DSVG,
    render3D
  };
})();