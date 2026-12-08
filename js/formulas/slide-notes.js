window.SLIDE_NOTES = {
  // ==================== 2D PLANE GEOMETRY ====================
  'triangle-area': {
    intuition: 'Any triangle is exactly half of a parallelogram with the same base b and perpendicular height h.',
    trap: 'Use the perpendicular altitude h, not a slanted side length.'
  },
  'triangle-semiperimeter': {
    intuition: 'Adding all three sides gives the full perimeter P = a + b + c; dividing by 2 yields the semi-perimeter s used in Heron and inradius formulas.',
    trap: 'Do not forget to divide by 2 before plugging s into Heron\'s Formula.'
  },
  'heron': {
    intuition: 'Eliminates the height by expressing altitude purely in terms of the three side lengths via the Law of Cosines.',
    trap: 'Remember s is the semi-perimeter (half the perimeter), not the full perimeter.'
  },
  'triangle-sas': {
    intuition: 'In A = (1/2)bh, the height to base b is h = a sin(theta), giving (1/2)ab sin(theta).',
    trap: 'Theta must be the included angle directly between sides a and b.'
  },
  'equilateral-triangle': {
    intuition: 'Splitting the triangle in half forms a 30-60-90 triangle with height h = (sqrt(3)/2)a, so A = (1/2)a * h.',
    alts: [
      {
        label: 'Height (h)',
        latex: String.raw`h = \frac{\sqrt{3}}{2}a`,
        fallbackHtml: `<span class="math-var">h</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body">3</span></span></span><span class="den">2</span></span><span class="math-var">a</span>`
      },
      {
        label: 'Area from h',
        latex: String.raw`A = \frac{h^2}{\sqrt{3}}`,
        fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">h</span><sup class="math-sup">2</sup></span><span class="den"><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body">3</span></span></span></span>`,
        extraLegend: [['h', 'altitude (height) of the equilateral triangle']]
      }
    ]
  },
  'pythagorean': {
    intuition: 'The area of a square built on the hypotenuse equals the sum of the areas of the squares built on the two legs.',
    trap: 'Only applies to right triangles, and c must always be the longest side opposite the 90-degree angle.'
  },
  'rectangle': {
    intuition: 'A rectangle covers a grid of l columns by w rows of unit squares.',
    alts: [
      {
        label: 'Perimeter',
        latex: String.raw`P = 2(l + w)`,
        fallbackHtml: `<span class="math-var">P</span><span class="math-op">=</span>2(<span class="math-var">l</span>+<span class="math-var">w</span>)`
      },
      {
        label: 'Diagonal',
        latex: String.raw`d = \sqrt{l^2 + w^2}`,
        fallbackHtml: `<span class="math-var">d</span><span class="math-op">=</span><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body"><span class="math-var">l</span><sup class="math-sup">2</sup>+<span class="math-var">w</span><sup class="math-sup">2</sup></span></span>`,
        extraLegend: [['d', 'length of the diagonal']]
      }
    ]
  },
  'square': {
    intuition: 'A special rectangle where length and width are both equal to s.',
    alts: [
      {
        label: 'Diagonal (d)',
        latex: String.raw`A = \frac{1}{2}d^2,\quad d = s\sqrt{2}`,
        fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">d</span><sup class="math-sup">2</sup><span class="math-op">,</span>&nbsp;<span class="math-var">d</span><span class="math-op">=</span><span class="math-var">s</span><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body">2</span></span>`,
        extraLegend: [['d', 'length of the diagonal']]
      },
      {
        label: 'Perimeter',
        latex: String.raw`P = 4s`,
        fallbackHtml: `<span class="math-var">P</span><span class="math-op">=</span>4<span class="math-var">s</span>`
      }
    ]
  },
  'parallelogram': {
    intuition: 'Slicing the slanted right triangle off one end and moving it to the other turns it into a b-by-h rectangle.',
    trap: 'Never multiply the base by the slanted side; always use the perpendicular height h.'
  },
  'trapezoid': {
    intuition: 'Its area equals the average width of the two parallel bases, (a + b)/2, multiplied by the height h.',
    trap: 'Make sure a and b are the two parallel sides, not the slanted legs.'
  },
  'rhombus': {
    intuition: 'The diagonals bisect each other at 90 degrees, dividing the rhombus into four right triangles that form half of a d1-by-d2 rectangle.',
    trap: 'Use the full lengths of both diagonals, not half-diagonals.'
  },
  'regular-polygon': {
    intuition: 'Connecting the center to every vertex splits an n-gon into n congruent triangles of base s and height a; summing them gives (1/2)(ns)a = (1/2)Pa.',
    trap: 'Do not confuse the apothem a (center to side midpoint) with the circumradius R (center to vertex).',
    alts: [
      {
        label: 'By Sides (n, s)',
        latex: String.raw`A = \frac{ns^2}{4\tan(\pi/n)}`,
        fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">ns</span><sup class="math-sup">2</sup></span><span class="den">4&thinsp;tan(&pi;/<span class="math-var">n</span>)</span></span>`,
        extraLegend: [['n', 'number of sides'], ['s', 'length of one side']]
      }
    ]
  },
  'circle-area': {
    intuition: 'Slicing a circle into thin wedges and interleaving them forms a rectangle of height r and base pi*r.',
    trap: 'If given diameter d, halve it first or use (pi/4)d^2.',
    alts: [
      {
        label: 'Diameter (d)',
        latex: String.raw`A = \frac{\pi}{4}d^2`,
        fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">&pi;</span><span class="den">4</span></span><span class="math-var">d</span><sup class="math-sup">2</sup>`,
        extraLegend: [['d', 'diameter of the circle (2r)']]
      }
    ]
  },
  'circle-circumference': {
    intuition: 'Pi is defined as the ratio of a circle\'s circumference to its diameter (C / d = pi).',
    alts: [
      {
        label: 'Diameter (d)',
        latex: String.raw`C = \pi d`,
        fallbackHtml: `<span class="math-var">C</span><span class="math-op">=</span>&pi;<span class="math-var">d</span>`,
        extraLegend: [['d', 'diameter of the circle (2r)']]
      }
    ]
  },
  'arc-length': {
    intuition: 'By definition, 1 radian is the angle that subtends an arc equal in length to 1 radius.',
    trap: 'Theta MUST be in radians for s = r*theta. Convert degrees by multiplying by pi/180.',
    alts: [
      {
        label: 'Degrees',
        latex: String.raw`s = \frac{\pi r \theta^\circ}{180^\circ}`,
        fallbackHtml: `<span class="math-var">s</span><span class="math-op">=</span><span class="math-frac"><span class="num">&pi;<span class="math-var">r&theta;</span>&deg;</span><span class="den">180&deg;</span></span>`,
        extraLegend: [['&theta;&deg;', 'central angle in degrees']]
      }
    ]
  },
  'circular-sector': {
    intuition: 'A sector is the fraction theta / (2*pi) of the full circle area pi*r^2, which simplifies to (1/2)r^2*theta.',
    trap: 'Theta MUST be in radians in the standard form.',
    alts: [
      {
        label: 'Degrees',
        latex: String.raw`A = \frac{\theta^\circ}{360^\circ}\pi r^2`,
        fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num"><span class="math-var">&theta;</span>&deg;</span><span class="den">360&deg;</span></span>&pi;<span class="math-var">r</span><sup class="math-sup">2</sup>`,
        extraLegend: [['&theta;&deg;', 'central angle in degrees']]
      },
      {
        label: 'Using Arc (s)',
        latex: String.raw`A = \frac{1}{2}rs`,
        fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">rs</span>`,
        extraLegend: [['s', 'length of the bounding arc']]
      }
    ]
  },
  'circular-segment': {
    intuition: 'Area of the sector (1/2)r^2*theta minus the isosceles triangle (1/2)r^2*sin(theta).',
    trap: 'Set your calculator to RAD mode—both theta and sin(theta) must match units.',
    alts: [
      {
        label: 'Degrees',
        latex: String.raw`A = \frac{1}{2}r^2\left(\frac{\pi\theta^\circ}{180^\circ} - \sin\theta^\circ\right)`,
        fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">r</span><sup class="math-sup">2</sup>(<span class="math-frac"><span class="num">&pi;<span class="math-var">&theta;</span>&deg;</span><span class="den">180&deg;</span></span>&minus;sin&thinsp;<span class="math-var">&theta;</span>&deg;)`,
        extraLegend: [['&theta;&deg;', 'central angle in degrees']]
      }
    ]
  },
  'annulus': {
    intuition: 'Area of the outer circle pi*R^2 minus the area of the inner cutout circle pi*r^2.',
    trap: 'R^2 - r^2 is NOT equal to (R - r)^2.',
    alts: [
      {
        label: 'Diameters (D, d)',
        latex: String.raw`A = \frac{\pi}{4}(D^2 - d^2)`,
        fallbackHtml: `<span class="math-var">A</span><span class="math-op">=</span><span class="math-frac"><span class="num">&pi;</span><span class="den">4</span></span>(<span class="math-var">D</span><sup class="math-sup">2</sup>&minus;<span class="math-var">d</span><sup class="math-sup">2</sup>)`,
        extraLegend: [['D, d', 'outer and inner diameters']]
      }
    ]
  },
  'ellipse': {
    intuition: 'Stretching a unit circle (area pi) by factor a horizontally and b vertically scales its area to pi*a*b.',
    trap: 'a and b are the semi-axes (half the full major and minor axes), not the full widths.'
  },

  // ==================== 3D SOLID MENSURATION ====================
  'cube-vol': {
    intuition: 'Stacking a^2 unit cubes per layer for a layers high produces a^3.',
    alts: [
      {
        label: 'Space Diagonal',
        latex: String.raw`d = a\sqrt{3}`,
        fallbackHtml: `<span class="math-var">d</span><span class="math-op">=</span><span class="math-var">a</span><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body">3</span></span>`,
        extraLegend: [['d', 'corner-to-opposite-corner 3D diagonal']]
      }
    ]
  },
  'cube-sa': {
    intuition: 'A cube has 6 congruent square faces, each with area a^2.',
    alts: [
      {
        label: 'Lateral Area',
        latex: String.raw`LSA = 4a^2`,
        fallbackHtml: `<span class="math-var">LSA</span><span class="math-op">=</span>4<span class="math-var">a</span><sup class="math-sup">2</sup>`
      }
    ]
  },
  'rect-prism-vol': {
    intuition: 'Base area (l * w) extruded straight up through height h.',
    alts: [
      {
        label: 'Space Diagonal',
        latex: String.raw`d = \sqrt{l^2 + w^2 + h^2}`,
        fallbackHtml: `<span class="math-var">d</span><span class="math-op">=</span><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body"><span class="math-var">l</span><sup class="math-sup">2</sup>+<span class="math-var">w</span><sup class="math-sup">2</sup>+<span class="math-var">h</span><sup class="math-sup">2</sup></span></span>`,
        extraLegend: [['d', '3D space diagonal']]
      }
    ]
  },
  'rect-prism-sa': {
    intuition: 'Three pairs of matching opposite faces: top/bottom (lw), front/back (lh), and left/right (wh).',
    trap: 'If the box is open-top, subtract one lw face.',
    alts: [
      {
        label: 'Lateral Area',
        latex: String.raw`LSA = 2h(l + w)`,
        fallbackHtml: `<span class="math-var">LSA</span><span class="math-op">=</span>2<span class="math-var">h</span>(<span class="math-var">l</span>+<span class="math-var">w</span>)`
      }
    ]
  },
  'right-prism-vol': {
    intuition: 'Every horizontal cross-section has identical area B, so volume is simply base area times height.',
    trap: 'B is the base AREA (square units), not a single side length.'
  },
  'cylinder-vol': {
    intuition: 'Same V = Bh principle as a prism, where the circular base area is B = pi*r^2.',
    alts: [
      {
        label: 'Diameter (d)',
        latex: String.raw`V = \frac{\pi}{4}d^2 h`,
        fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">&pi;</span><span class="den">4</span></span><span class="math-var">d</span><sup class="math-sup">2</sup><span class="math-var">h</span>`,
        extraLegend: [['d', 'base diameter (2r)']]
      }
    ]
  },
  'cylinder-sa': {
    intuition: 'Unrolling the curved wall creates a rectangle of width 2*pi*r and height h, plus two circular end caps (2*pi*r^2).',
    trap: 'Check whether the problem asks for Lateral (curved wall only), Open-Top (1 cap), or Total (2 caps).',
    alts: [
      {
        label: 'Lateral Area',
        latex: String.raw`LSA = 2\pi rh`,
        fallbackHtml: `<span class="math-var">LSA</span><span class="math-op">=</span>2&pi;<span class="math-var">rh</span>`
      }
    ]
  },
  'pyramid-vol': {
    intuition: 'Any pyramid holds exactly 1/3 the volume of a prism with the same base area B and altitude h.',
    trap: 'Use vertical altitude h to the apex, not the slant height along a triangular face.',
    alts: [
      {
        label: 'Lateral Area',
        latex: String.raw`LSA = \frac{1}{2}Pl`,
        fallbackHtml: `<span class="math-var">LSA</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span><span class="math-var">Pl</span>`,
        extraLegend: [['P', 'perimeter of regular base'], ['l', 'slant height of lateral face']]
      }
    ]
  },
  'cone-vol': {
    intuition: 'A cone is a circular pyramid, holding exactly 1/3 the volume of its bounding cylinder pi*r^2*h.',
    trap: 'Use perpendicular height h, not slant height l.',
    alts: [
      {
        label: 'Diameter (d)',
        latex: String.raw`V = \frac{\pi}{12}d^2 h`,
        fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">&pi;</span><span class="den">12</span></span><span class="math-var">d</span><sup class="math-sup">2</sup><span class="math-var">h</span>`,
        extraLegend: [['d', 'base diameter (2r)']]
      }
    ]
  },
  'cone-slant-height': {
    intuition: 'The base radius r and perpendicular height h form a right triangle whose hypotenuse is the cone\'s slant height l.',
    trap: 'Use slant height l for lateral surface area and vertical height h for cone volume.'
  },
  'cone-sa': {
    intuition: 'Unrolling the cone forms a circular sector of radius l and arc length 2*pi*r, giving lateral area (1/2)(2*pi*r)l = pi*r*l, plus base pi*r^2.',
    trap: 'Do not plug altitude h directly into pi*r*l; solve l = sqrt(r^2 + h^2) first.',
    alts: [
      {
        label: 'Lateral Area',
        latex: String.raw`LSA = \pi rl`,
        fallbackHtml: `<span class="math-var">LSA</span><span class="math-op">=</span>&pi;<span class="math-var">rl</span>`
      }
    ]
  },
  'frustum-cone-vol': {
    intuition: 'Volume of the full cone minus the smaller cone sliced off the top; similar triangles simplify it to the (R^2 + Rr + r^2) pattern.',
    trap: 'For Lateral Surface Area, slant height is l = sqrt(h^2 + (R - r)^2), using the difference of radii.',
    alts: [
      {
        label: 'Lateral Area',
        latex: String.raw`LSA = \pi(R + r)l,\quad l = \sqrt{h^2 + (R - r)^2}`,
        fallbackHtml: `<span class="math-var">LSA</span><span class="math-op">=</span>&pi;(<span class="math-var">R</span>+<span class="math-var">r</span>)<span class="math-var">l</span><span class="math-op">,</span>&nbsp;<span class="math-var">l</span><span class="math-op">=</span><span class="math-sqrt"><span class="math-sqrt-sign">&radic;</span><span class="math-sqrt-body"><span class="math-var">h</span><sup class="math-sup">2</sup>+(<span class="math-var">R</span>&minus;<span class="math-var">r</span>)<sup class="math-sup">2</sup></span></span>`,
        extraLegend: [['l', 'slant height of the frustum']]
      }
    ]
  },
  'frustum-pyramid-vol': {
    intuition: 'Same 1/3 * h structure as a cone frustum, using the geometric mean sqrt(B1 * B2) between the two parallel base areas.',
    trap: 'B1 and B2 are base AREAS, not side lengths.',
    alts: [
      {
        label: 'Lateral Area',
        latex: String.raw`LSA = \frac{1}{2}(P_1 + P_2)l`,
        fallbackHtml: `<span class="math-var">LSA</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">2</span></span>(<span class="math-var">P</span><sub class="math-sub">1</sub>+<span class="math-var">P</span><sub class="math-sub">2</sub>)<span class="math-var">l</span>`,
        extraLegend: [['P<sub>1</sub>, P<sub>2</sub>', 'perimeters of lower and upper bases'], ['l', 'slant height']]
      }
    ]
  },
  'sphere-vol': {
    intuition: 'A sphere occupies exactly 2/3 the volume of its tightly fitting cylinder (radius r, height 2r).',
    trap: 'Volume uses r^3 (4/3 pi r^3), while Surface Area uses r^2 (4 pi r^2).',
    alts: [
      {
        label: 'Diameter (d)',
        latex: String.raw`V = \frac{1}{6}\pi d^3`,
        fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">6</span></span>&pi;<span class="math-var">d</span><sup class="math-sup">3</sup>`,
        extraLegend: [['d', 'diameter of the sphere (2r)']]
      }
    ]
  },
  'sphere-sa': {
    intuition: 'The surface area of a sphere equals the area of 4 of its great circles (4 * pi*r^2), and also equals the lateral area of its bounding cylinder.',
    alts: [
      {
        label: 'Diameter (d)',
        latex: String.raw`SA = \pi d^2`,
        fallbackHtml: `<span class="math-var">SA</span><span class="math-op">=</span>&pi;<span class="math-var">d</span><sup class="math-sup">2</sup>`,
        extraLegend: [['d', 'diameter of the sphere (2r)']]
      }
    ]
  },
  'spherical-cap-vol': {
    intuition: 'Integrating circular slices of radius sqrt(R^2 - y^2) from y = R - h to R yields (1/3)pi*h^2(3R - h).',
    trap: 'R is the radius of the FULL sphere, not the flat circular base of the cap (use the Base Radius form if given a).',
    alts: [
      {
        label: 'Base Radius (a)',
        latex: String.raw`V = \frac{1}{6}\pi h(3a^2 + h^2)`,
        fallbackHtml: `<span class="math-var">V</span><span class="math-op">=</span><span class="math-frac"><span class="num">1</span><span class="den">6</span></span>&pi;<span class="math-var">h</span>(3<span class="math-var">a</span><sup class="math-sup">2</sup>+<span class="math-var">h</span><sup class="math-sup">2</sup>)`,
        extraLegend: [['a', 'radius of the flat circular base of the cap']]
      },
      {
        label: 'Curved Area',
        latex: String.raw`A_{\text{zone}} = 2\pi Rh`,
        fallbackHtml: `<span class="math-var">A</span><sub class="math-sub">zone</sub><span class="math-op">=</span>2&pi;<span class="math-var">Rh</span>`
      }
    ]
  },
  'torus-vol': {
    intuition: 'By Pappus\'s theorem: cross-section area (pi*r^2) multiplied by the circular path length of its centroid (2*pi*R).',
    trap: 'R is measured from the center to the MIDDLE of the tube, not to the outer edge.',
    alts: [
      {
        label: 'Surface Area',
        latex: String.raw`SA = 4\pi^2 Rr`,
        fallbackHtml: `<span class="math-var">SA</span><span class="math-op">=</span>4&pi;<sup class="math-sup">2</sup><span class="math-var">Rr</span>`
      }
    ]
  },
  'ellipsoid-vol': {
    intuition: 'Scaling a unit sphere (volume 4/3 pi) by factors a, b, and c along the three axes multiplies its volume by abc.',
    trap: 'a, b, and c are semi-axes (half the total lengths along x, y, and z).'
  },
  'prismoidal': {
    intuition: 'Essentially Simpson\'s 1/3 rule in 3D—it gives exact volumes for prisms, pyramids, cones, spheres, frustums, and wedges.',
    trap: 'A_m is the area at the exact midpoint (L/2), NOT the simple average (A1 + A2)/2.'
  }
};