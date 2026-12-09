window.FormulaBreakdowns = (() => {
  const DATA = {
    // ==================== 2D PLANE GEOMETRY ====================
    'triangle-semiperimeter': {
      latex: String.raw`\frac{1}{2} \times \underbrace{(a + b + c)}_{\text{triangle perimeter } P}`,
      fallback: '1/2 × triangle perimeter (a + b + c)'
    },
    'triangle-area': {
      latex: String.raw`\frac{1}{2} \times \underbrace{bh}_{\text{parallelogram area}}`,
      fallback: '1/2 × (base × height of bounding parallelogram)'
    },
    'triangle-sas': {
      latex: String.raw`\frac{1}{2} \times \underbrace{b}_{\text{base}} \times \underbrace{(a\sin\theta)}_{\text{height } h}`,
      fallback: '1/2 × base b × perpendicular height (a sin θ)'
    },
    'equilateral-triangle': {
      latex: String.raw`\frac{1}{2} \times \underbrace{a}_{\text{base}} \times \underbrace{\left(\frac{\sqrt{3}}{2}a\right)}_{\text{height } h}`,
      fallback: '1/2 × base a × height (√3 / 2)a'
    },
    'trapezoid': {
      latex: String.raw`\underbrace{\left(\frac{a + b}{2}\right)}_{\text{average base}} \times \underbrace{h}_{\text{height}}`,
      fallback: 'average base (a + b)/2 × height h'
    },
    'rhombus': {
      latex: String.raw`\frac{1}{2} \times \underbrace{(d_1 d_2)}_{\text{bounding rectangle}}`,
      fallback: '1/2 × bounding rectangle (d₁ × d₂)'
    },
    'regular-polygon': {
      latex: String.raw`\underbrace{n}_{\text{triangles}} \times \underbrace{\left(\frac{1}{2}sa\right)}_{\text{one triangle}} = \frac{1}{2}\underbrace{(ns)}_{P}a`,
      fallback: 'n triangles × (1/2 × side × apothem) = 1/2 × P × a'
    },
    'circle-area': {
      latex: String.raw`\underbrace{\left(\frac{1}{2} \cdot 2\pi r\right)}_{\text{half circumference}} \times \underbrace{r}_{\text{radius}}`,
      fallback: 'half circumference (πr) × radius (r)'
    },
    'arc-length': {
      latex: String.raw`\underbrace{\left(\frac{\theta}{2\pi}\right)}_{\text{circle fraction}} \times \underbrace{(2\pi r)}_{\text{circumference}}`,
      fallback: 'circle fraction (θ / 2π) × circumference (2πr)',
      alts: {
        'Degrees': {
          latex: String.raw`\underbrace{\left(\frac{\theta^\circ}{360^\circ}\right)}_{\text{circle fraction}} \times \underbrace{(2\pi r)}_{\text{circumference}}`,
          fallback: 'circle fraction (θ° / 360°) × circumference (2πr)'
        }
      }
    },
    'circular-sector': {
      latex: String.raw`\underbrace{\left(\frac{\theta}{2\pi}\right)}_{\text{circle fraction}} \times \underbrace{(\pi r^2)}_{\text{circle area}}`,
      fallback: 'circle fraction (θ / 2π) × circle area (πr²)',
      alts: {
        'Degrees': {
          latex: String.raw`\underbrace{\left(\frac{\theta^\circ}{360^\circ}\right)}_{\text{circle fraction}} \times \underbrace{(\pi r^2)}_{\text{circle area}}`,
          fallback: 'circle fraction (θ° / 360°) × circle area (πr²)'
        },
        'Using Arc (s)': {
          latex: String.raw`\frac{1}{2} \times \underbrace{s}_{\text{curved base}} \times \underbrace{r}_{\text{radius height}}`,
          fallback: '1/2 × curved base (s) × radius (r)'
        }
      }
    },
    'circular-segment': {
      latex: String.raw`\underbrace{\left(\frac{1}{2}r^2\theta\right)}_{\text{sector area}} - \underbrace{\left(\frac{1}{2}r^2\sin\theta\right)}_{\text{triangle area}}`,
      fallback: 'sector area (1/2 r²θ) − triangle area (1/2 r² sin θ)'
    },
    'annulus': {
      latex: String.raw`\underbrace{(\pi R^2)}_{\text{outer circle}} - \underbrace{(\pi r^2)}_{\text{inner cutout}}`,
      fallback: 'outer circle (πR²) − inner circle cutout (πr²)'
    },
    'polygon-angles': {
      latex: String.raw`\underbrace{(n - 2)}_{\text{triangles}} \times \underbrace{180^\circ}_{\text{per triangle}} \div \underbrace{n}_{\text{angles}}`,
      fallback: '(n − 2) triangles × 180° ÷ n equal angles'
    },
    'parabolic-segment': {
      latex: String.raw`\frac{2}{3} \times \underbrace{(bh)}_{\text{bounding rectangle}}`,
      fallback: '2/3 × bounding rectangle (b × h)'
    },
    'triangle-inradius': {
      latex: String.raw`\underbrace{A}_{\text{area}} = \underbrace{\frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr}_{\text{3 inner triangles}} = r\underbrace{s}_{\text{semi-perim}}`,
      fallback: 'Area A = 3 inner triangles of height r = r × semi-perimeter s'
    },

    // ==================== 3D SOLID MENSURATION ====================
    'cube-vol': {
      latex: String.raw`\underbrace{(a^2)}_{\text{square base}} \times \underbrace{a}_{\text{height}}`,
      fallback: 'square base area (a²) × height (a)'
    },
    'cube-sa': {
      latex: String.raw`\underbrace{6}_{\text{faces}} \times \underbrace{(a^2)}_{\text{square area}}`,
      fallback: '6 congruent faces × square area (a²)',
      alts: {
        'Lateral Area': {
          latex: String.raw`\underbrace{4}_{\text{side walls}} \times \underbrace{(a^2)}_{\text{square area}}`,
          fallback: '4 side walls × square area (a²)'
        }
      }
    },
    'rect-prism-vol': {
      latex: String.raw`\underbrace{(lw)}_{\text{base rectangle}} \times \underbrace{h}_{\text{height}}`,
      fallback: 'base rectangle (l × w) × height (h)'
    },
    'rect-prism-sa': {
      latex: String.raw`\underbrace{2(lw)}_{\text{top + bottom}} + \underbrace{2h(l + w)}_{\text{4 side walls}}`,
      fallback: 'top & bottom 2(lw) + perimeter wall 2(l + w) × h',
      alts: {
        'Lateral Area': {
          latex: String.raw`\underbrace{2(l + w)}_{\text{base perimeter}} \times \underbrace{h}_{\text{height}}`,
          fallback: 'base perimeter 2(l + w) × height (h)'
        }
      }
    },
    'right-prism-vol': {
      latex: String.raw`\underbrace{B}_{\text{base area}} \times \underbrace{h}_{\text{extrusion height}}`,
      fallback: 'polygonal base area (B) × extrusion height (h)'
    },
    'cylinder-vol': {
      latex: String.raw`\underbrace{(\pi r^2)}_{\text{circle base}} \times \underbrace{h}_{\text{height}}`,
      fallback: 'circle base area (πr²) × height (h)'
    },
    'cylinder-sa': {
      latex: String.raw`\underbrace{2(\pi r^2)}_{\text{2 circular caps}} + \underbrace{(2\pi r)h}_{\text{unrolled wall}}`,
      fallback: '2 circular caps (2πr²) + unrolled rectangle (2πr × h)',
      alts: {
        'Lateral Area': {
          latex: String.raw`\underbrace{(2\pi r)}_{\text{circumference}} \times \underbrace{h}_{\text{height}}`,
          fallback: 'base circumference (2πr) × height (h)'
        }
      }
    },
    'pyramid-vol': {
      latex: String.raw`\frac{1}{3} \times \underbrace{(Bh)}_{\text{bounding prism}}`,
      fallback: '1/3 × bounding prism volume (B × h)',
      alts: {
        'Lateral Area': {
          latex: String.raw`\frac{1}{2} \times \underbrace{P}_{\text{base perimeter}} \times \underbrace{l}_{\text{slant height}}`,
          fallback: '1/2 × base perimeter (P) × slant height (l)'
        }
      }
    },
    'cone-vol': {
      latex: String.raw`\frac{1}{3} \times \underbrace{(\pi r^2)}_{\text{circle base}} \times \underbrace{h}_{\text{height}}`,
      fallback: '1/3 × bounding cylinder (πr² × h)'
    },
    'cone-slant-height': {
      latex: String.raw`\sqrt{\underbrace{r^2}_{\text{base leg}^2} + \underbrace{h^2}_{\text{height leg}^2}}`,
      fallback: 'Pythagorean hypotenuse of radius r and height h'
    },
    'cone-sa': {
      latex: String.raw`\underbrace{(\pi r^2)}_{\text{circle base}} + \underbrace{\left(\frac{1}{2} \cdot 2\pi r \cdot l\right)}_{\text{lateral wall } \pi rl}`,
      fallback: 'circle base (πr²) + unrolled sector (1/2 × 2πr × l)',
      alts: {
        'Lateral Area': {
          latex: String.raw`\frac{1}{2} \times \underbrace{(2\pi r)}_{\text{base arc}} \times \underbrace{l}_{\text{slant radius}}`,
          fallback: '1/2 × base circumference (2πr) × slant radius (l)'
        }
      }
    },
    'frustum-cone-vol': {
      latex: String.raw`\underbrace{\frac{1}{3}\pi R^2 H}_{\text{full cone}} - \underbrace{\frac{1}{3}\pi r^2(H - h)}_{\text{removed top cone}}`,
      fallback: 'full cone minus sliced-off top cone',
      alts: {
        'Lateral Area': {
          latex: String.raw`\underbrace{\left(\frac{2\pi R + 2\pi r}{2}\right)}_{\text{avg circumference}} \times \underbrace{l}_{\text{slant height}}`,
          fallback: 'average circumference π(R + r) × slant height (l)'
        }
      }
    },
    'frustum-pyramid-vol': {
      latex: String.raw`\frac{h}{3}\!\left(\underbrace{B_1}_{\text{lower}} + \underbrace{\sqrt{B_1 B_2}}_{\text{geom. mean}} + \underbrace{B_2}_{\text{upper}}\right)`,
      fallback: '(h / 3) × (lower base + geometric mean + upper base)',
      alts: {
        'Lateral Area': {
          latex: String.raw`\underbrace{\left(\frac{P_1 + P_2}{2}\right)}_{\text{avg perimeter}} \times \underbrace{l}_{\text{slant height}}`,
          fallback: 'average perimeter (P₁ + P₂)/2 × slant height (l)'
        }
      }
    },
    'sphere-vol': {
      latex: String.raw`\frac{2}{3} \times \underbrace{(\pi r^2 \cdot 2r)}_{\text{bounding cylinder}}`,
      fallback: '2/3 × bounding cylinder (πr² × 2r)'
    },
    'sphere-sa': {
      latex: String.raw`\underbrace{4}_{\text{circles}} \times \underbrace{(\pi r^2)}_{\text{great circle area}}`,
      fallback: '4 × great circle area (πr²)'
    },
    'torus-vol': {
      latex: String.raw`\underbrace{(\pi r^2)}_{\text{tube circle area}} \times \underbrace{(2\pi R)}_{\text{center circumference}}`,
      fallback: 'tube cross-section area (πr²) × center circumference (2πR)',
      alts: {
        'Surface Area': {
          latex: String.raw`\underbrace{(2\pi r)}_{\text{tube circumference}} \times \underbrace{(2\pi R)}_{\text{center circumference}}`,
          fallback: 'tube circumference (2πr) × center circumference (2πR)'
        }
      }
    },
    'ellipsoid-vol': {
      latex: String.raw`\underbrace{\left(\frac{4}{3}\pi\right)}_{\text{unit sphere}} \times \underbrace{(a \cdot b \cdot c)}_{\text{3D axis scaling}}`,
      fallback: 'unit sphere volume (4/3 π) × 3D axis scaling (a × b × c)'
    },
    'prismoidal': {
      latex: String.raw`\underbrace{\left(\frac{A_1 + 4A_m + A_2}{6}\right)}_{\text{weighted average area}} \times \underbrace{L}_{\text{length}}`,
      fallback: 'weighted average cross-section × length (L)'
    },
    'hollow-cylinder-vol': {
      latex: String.raw`\underbrace{\pi(R^2 - r^2)}_{\text{annulus ring area}} \times \underbrace{h}_{\text{pipe length}}`,
      fallback: 'annulus ring area π(R² − r²) × length (h)',
      alts: {
        'Total SA': {
          latex: String.raw`\underbrace{2\pi Rh}_{\text{outer wall}} + \underbrace{2\pi rh}_{\text{inner wall}} + \underbrace{2\pi(R^2 - r^2)}_{\text{2 ring ends}}`,
          fallback: 'outer wall (2πRh) + inner wall (2πrh) + 2 ring ends'
        }
      }
    },
    'hemisphere-vol': {
      latex: String.raw`\frac{1}{2} \times \underbrace{\left(\frac{4}{3}\pi r^3\right)}_{\text{full sphere volume}}`,
      fallback: '1/2 × full sphere volume (4/3 πr³)',
      alts: {
        'Total SA': {
          latex: String.raw`\underbrace{(2\pi r^2)}_{\text{curved dome}} + \underbrace{(\pi r^2)}_{\text{flat circle base}}`,
          fallback: 'curved dome (2πr²) + flat circular base (πr²)'
        },
        'Curved SA': {
          latex: String.raw`\frac{1}{2} \times \underbrace{(4\pi r^2)}_{\text{full sphere SA}}`,
          fallback: '1/2 × full sphere surface area (4πr²)'
        }
      }
    },
    'spherical-zone-sa': {
      latex: String.raw`\underbrace{(2\pi R)}_{\text{equator circumference}} \times \underbrace{h}_{\text{slice height}}`,
      fallback: 'equator circumference (2πR) × slice height (h)'
    },
    'spherical-sector-vol': {
      latex: String.raw`\frac{1}{3} \times \underbrace{(2\pi Rh)}_{\text{curved cap area}} \times \underbrace{R}_{\text{sphere radius}}`,
      fallback: '1/3 × curved cap area (2πRh) × sphere radius (R)'
    },
    'pappus-guldinus': {
      latex: String.raw`\underbrace{A}_{\text{region area}} \times \underbrace{(2\pi\bar{r})}_{\text{centroid circle path}}`,
      fallback: 'generating area (A) × centroid path circumference (2πr̄)',
      alts: {
        'Surface Area': {
          latex: String.raw`\underbrace{L}_{\text{curve length}} \times \underbrace{(2\pi\bar{r})}_{\text{centroid circle path}}`,
          fallback: 'generating curve length (L) × centroid path circumference (2πr̄)'
        }
      }
    }
  };

  function get(slideId, altLabel = null) {
    const entry = DATA[slideId];
    if (!entry) return null;
    if (altLabel && entry.alts && entry.alts[altLabel]) {
      return entry.alts[altLabel];
    }
    if (altLabel) return null;
    return entry;
  }

  function register(map) {
    if (!map || typeof map !== 'object') return;
    Object.entries(map).forEach(([id, entry]) => {
      if (id && entry) DATA[id] = entry;
    });
  }

  return { get, register };
})();