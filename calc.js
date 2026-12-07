window.FormulaCalc = (() => {
  const PI = Math.PI;
  const toRad = (val, unit) => (unit === 'deg' ? (val * PI) / 180 : val);
  const pos = (...vals) => vals.every((v) => Number.isFinite(v) && v > 0);
  const nonNeg = (...vals) => vals.every((v) => Number.isFinite(v) && v >= 0);

  function fmt(num) {
    if (!Number.isFinite(num)) return '—';
    const abs = Math.abs(num);
    if (abs !== 0 && (abs >= 1e9 || abs < 1e-4)) {
      return num.toExponential(4).replace(/\.?0+e/, 'e');
    }
    return Number(num.toFixed(4)).toString();
  }

  // Per-slide calculator definitions (extensible via register())
  const SPECS = {
    // ==================== 2D PLANE GEOMETRY ====================
    'triangle-area': {
      inputs: [
        { key: 'b', label: 'b', desc: 'base', sample: 10 },
        { key: 'h', label: 'h', desc: 'height', sample: 6 }
      ],
      compute: ({ b, h }) => pos(b, h)
        ? [{ label: 'Area (A)', value: 0.5 * b * h }]
        : { error: 'Enter positive values for b and h.' }
    },
    'triangle-semiperimeter': {
      inputs: [
        { key: 'a', label: 'a', desc: 'side a', sample: 5 },
        { key: 'b', label: 'b', desc: 'side b', sample: 6 },
        { key: 'c', label: 'c', desc: 'side c', sample: 7 }
      ],
      compute: ({ a, b, c }) => {
        if (!pos(a, b, c)) return { error: 'Enter positive side lengths.' };
        if (a + b <= c || a + c <= b || b + c <= a) return { error: 'Sides violate the triangle inequality.' };
        return [
          { label: 'Semi-perimeter (s)', value: (a + b + c) / 2 },
          { label: 'Perimeter (P)', value: a + b + c }
        ];
      }
    },
    'heron': {
      inputs: [
        { key: 'a', label: 'a', desc: 'side a', sample: 5 },
        { key: 'b', label: 'b', desc: 'side b', sample: 6 },
        { key: 'c', label: 'c', desc: 'side c', sample: 7 }
      ],
      compute: ({ a, b, c }) => {
        if (!pos(a, b, c)) return { error: 'Enter positive side lengths.' };
        if (a + b <= c || a + c <= b || b + c <= a) {
          return { error: 'Sides violate the triangle inequality (a + b > c).' };
        }
        const s = (a + b + c) / 2;
        const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        return [
          { label: 'Area (A)', value: area },
          { label: 'Semi-perimeter (s)', value: s }
        ];
      }
    },
    'triangle-sas': {
      angleUnit: 'deg',
      inputs: [
        { key: 'a', label: 'a', desc: 'side a', sample: 8 },
        { key: 'b', label: 'b', desc: 'side b', sample: 10 },
        { key: 'θ', label: '&theta;', desc: 'angle', sample: 30, isAngle: true }
      ],
      compute: ({ a, b, θ }, unit) => {
        if (!pos(a, b, θ)) return { error: 'Enter positive values.' };
        const rad = toRad(θ, unit);
        if (rad >= PI) return { error: 'Included angle must be less than 180 deg (pi rad).' };
        return [{ label: 'Area (A)', value: 0.5 * a * b * Math.sin(rad) }];
      }
    },
    'equilateral-triangle': {
      inputs: [{ key: 'a', label: 'a', desc: 'side', sample: 6 }],
      compute: ({ a }) => pos(a)
        ? [
            { label: 'Area (A)', value: (Math.sqrt(3) / 4) * a * a },
            { label: 'Height (h)', value: (Math.sqrt(3) / 2) * a }
          ]
        : { error: 'Enter a positive side length.' }
    },
    'pythagorean': {
      inputs: [
        { key: 'a', label: 'a', desc: 'leg a', sample: 3 },
        { key: 'b', label: 'b', desc: 'leg b', sample: 4 }
      ],
      compute: ({ a, b }) => pos(a, b)
        ? [{ label: 'Hypotenuse (c)', value: Math.hypot(a, b) }]
        : { error: 'Enter positive leg lengths.' }
    },
    'rectangle': {
      inputs: [
        { key: 'l', label: 'l', desc: 'length', sample: 12 },
        { key: 'w', label: 'w', desc: 'width', sample: 5 }
      ],
      compute: ({ l, w }) => pos(l, w)
        ? [
            { label: 'Area (A)', value: l * w },
            { label: 'Perimeter (P)', value: 2 * (l + w) },
            { label: 'Diagonal (d)', value: Math.hypot(l, w) }
          ]
        : { error: 'Enter positive length and width.' }
    },
    'square': {
      inputs: [{ key: 's', label: 's', desc: 'side', sample: 7 }],
      compute: ({ s }) => pos(s)
        ? [
            { label: 'Area (A)', value: s * s },
            { label: 'Perimeter (P)', value: 4 * s },
            { label: 'Diagonal (d)', value: s * Math.SQRT2 }
          ]
        : { error: 'Enter a positive side length.' }
    },
    'parallelogram': {
      inputs: [
        { key: 'b', label: 'b', desc: 'base', sample: 10 },
        { key: 'h', label: 'h', desc: 'height', sample: 4.5 }
      ],
      compute: ({ b, h }) => pos(b, h)
        ? [{ label: 'Area (A)', value: b * h }]
        : { error: 'Enter positive base and height.' }
    },
    'trapezoid': {
      inputs: [
        { key: 'a', label: 'a', desc: 'top base', sample: 6 },
        { key: 'b', label: 'b', desc: 'bottom base', sample: 10 },
        { key: 'h', label: 'h', desc: 'height', sample: 5 }
      ],
      compute: ({ a, b, h }) => pos(a, b, h)
        ? [{ label: 'Area (A)', value: 0.5 * (a + b) * h }]
        : { error: 'Enter positive bases and height.' }
    },
    'rhombus': {
      inputs: [
        { key: 'd_1', label: 'd<sub>1</sub>', desc: 'diagonal 1', sample: 8 },
        { key: 'd_2', label: 'd<sub>2</sub>', desc: 'diagonal 2', sample: 6 }
      ],
      compute: ({ d_1, d_2 }) => pos(d_1, d_2)
        ? [{ label: 'Area (A)', value: 0.5 * d_1 * d_2 }]
        : { error: 'Enter positive diagonal lengths.' }
    },
    'regular-polygon': {
      inputs: [
        { key: 'P', label: 'P', desc: 'perimeter', sample: 36 },
        { key: 'a', label: 'a', desc: 'apothem', sample: 5.2 }
      ],
      compute: ({ P, a }) => pos(P, a)
        ? [{ label: 'Area (A)', value: 0.5 * P * a }]
        : { error: 'Enter positive perimeter and apothem.' }
    },
    'circle-area': {
      inputs: [{ key: 'r', label: 'r', desc: 'radius', sample: 5 }],
      compute: ({ r }) => pos(r)
        ? [
            { label: 'Area (A)', value: PI * r * r },
            { label: 'Exact', text: `${fmt(r * r)}π` }
          ]
        : { error: 'Enter a positive radius.' }
    },
    'circle-circumference': {
      inputs: [{ key: 'r', label: 'r', desc: 'radius', sample: 5 }],
      compute: ({ r }) => pos(r)
        ? [
            { label: 'Circumference (C)', value: 2 * PI * r },
            { label: 'Exact', text: `${fmt(2 * r)}π` }
          ]
        : { error: 'Enter a positive radius.' }
    },
    'arc-length': {
      angleUnit: 'rad',
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 8 },
        { key: 'θ', label: '&theta;', desc: 'angle', sample: 1.5, sampleDeg: 60, isAngle: true }
      ],
      compute: ({ r, θ }, unit) => {
        if (!pos(r, θ)) return { error: 'Enter positive radius and angle.' };
        const rad = toRad(θ, unit);
        return [{ label: 'Arc Length (s)', value: r * rad }];
      }
    },
    'circular-sector': {
      angleUnit: 'rad',
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 6 },
        { key: 'θ', label: '&theta;', desc: 'angle', sample: 1.2, sampleDeg: 60, isAngle: true }
      ],
      compute: ({ r, θ }, unit) => {
        if (!pos(r, θ)) return { error: 'Enter positive radius and angle.' };
        const rad = toRad(θ, unit);
        return [
          { label: 'Area (A)', value: 0.5 * r * r * rad },
          { label: 'Arc (s)', value: r * rad }
        ];
      }
    },
    'circular-segment': {
      angleUnit: 'rad',
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 10 },
        { key: 'θ', label: '&theta;', desc: 'angle', sample: 1.5708, sampleDeg: 90, isAngle: true }
      ],
      compute: ({ r, θ }, unit) => {
        if (!pos(r, θ)) return { error: 'Enter positive radius and angle.' };
        const rad = toRad(θ, unit);
        if (rad > 2 * PI) return { error: 'Angle cannot exceed 360 deg (2pi rad).' };
        return [{ label: 'Segment Area (A)', value: 0.5 * r * r * (rad - Math.sin(rad)) }];
      }
    },
    'annulus': {
      inputs: [
        { key: 'R', label: 'R', desc: 'outer radius', sample: 8 },
        { key: 'r', label: 'r', desc: 'inner radius', sample: 5 }
      ],
      compute: ({ R, r }) => {
        if (!pos(R, r)) return { error: 'Enter positive radii.' };
        if (R <= r) return { error: 'Outer radius R must be greater than inner radius r.' };
        return [
          { label: 'Area (A)', value: PI * (R * R - r * r) },
          { label: 'Exact', text: `${fmt(R * R - r * r)}π` }
        ];
      }
    },
    'ellipse': {
      inputs: [
        { key: 'a', label: 'a', desc: 'semi-major', sample: 7 },
        { key: 'b', label: 'b', desc: 'semi-minor', sample: 4 }
      ],
      compute: ({ a, b }) => pos(a, b)
        ? [
            { label: 'Area (A)', value: PI * a * b },
            { label: 'Exact', text: `${fmt(a * b)}π` }
          ]
        : { error: 'Enter positive semi-axes.' }
    },

    // ==================== 3D SOLID MENSURATION ====================
    'cube-vol': {
      inputs: [{ key: 'a', label: 'a', desc: 'edge', sample: 4 }],
      compute: ({ a }) => pos(a)
        ? [
            { label: 'Volume (V)', value: a * a * a },
            { label: 'Space Diagonal (d)', value: a * Math.sqrt(3) }
          ]
        : { error: 'Enter a positive edge length.' }
    },
    'cube-sa': {
      inputs: [{ key: 'a', label: 'a', desc: 'edge', sample: 4 }],
      compute: ({ a }) => pos(a)
        ? [
            { label: 'Total SA', value: 6 * a * a },
            { label: 'Lateral SA', value: 4 * a * a }
          ]
        : { error: 'Enter a positive edge length.' }
    },
    'rect-prism-vol': {
      inputs: [
        { key: 'l', label: 'l', desc: 'length', sample: 6 },
        { key: 'w', label: 'w', desc: 'width', sample: 4 },
        { key: 'h', label: 'h', desc: 'height', sample: 3 }
      ],
      compute: ({ l, w, h }) => pos(l, w, h)
        ? [
            { label: 'Volume (V)', value: l * w * h },
            { label: 'Space Diagonal (d)', value: Math.hypot(l, w, h) }
          ]
        : { error: 'Enter positive dimensions.' }
    },
    'rect-prism-sa': {
      inputs: [
        { key: 'l', label: 'l', desc: 'length', sample: 6 },
        { key: 'w', label: 'w', desc: 'width', sample: 4 },
        { key: 'h', label: 'h', desc: 'height', sample: 3 }
      ],
      compute: ({ l, w, h }) => pos(l, w, h)
        ? [
            { label: 'Total SA', value: 2 * (l * w + l * h + w * h) },
            { label: 'Lateral SA', value: 2 * h * (l + w) }
          ]
        : { error: 'Enter positive dimensions.' }
    },
    'right-prism-vol': {
      inputs: [
        { key: 'B', label: 'B', desc: 'base area', sample: 24 },
        { key: 'h', label: 'h', desc: 'height', sample: 10 }
      ],
      compute: ({ B, h }) => pos(B, h)
        ? [{ label: 'Volume (V)', value: B * h }]
        : { error: 'Enter positive base area and height.' }
    },
    'cylinder-vol': {
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 4 },
        { key: 'h', label: 'h', desc: 'height', sample: 10 }
      ],
      compute: ({ r, h }) => pos(r, h)
        ? [
            { label: 'Volume (V)', value: PI * r * r * h },
            { label: 'Exact', text: `${fmt(r * r * h)}π` }
          ]
        : { error: 'Enter positive radius and height.' }
    },
    'cylinder-sa': {
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 4 },
        { key: 'h', label: 'h', desc: 'height', sample: 10 }
      ],
      compute: ({ r, h }) => pos(r, h)
        ? [
            { label: 'Total SA', value: 2 * PI * r * (r + h) },
            { label: 'Lateral SA', value: 2 * PI * r * h }
          ]
        : { error: 'Enter positive radius and height.' }
    },
    'pyramid-vol': {
      inputs: [
        { key: 'B', label: 'B', desc: 'base area', sample: 36 },
        { key: 'h', label: 'h', desc: 'height', sample: 9 }
      ],
      compute: ({ B, h }) => pos(B, h)
        ? [{ label: 'Volume (V)', value: (B * h) / 3 }]
        : { error: 'Enter positive base area and height.' }
    },
    'cone-vol': {
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 3 },
        { key: 'h', label: 'h', desc: 'height', sample: 8 }
      ],
      compute: ({ r, h }) => pos(r, h)
        ? [
            { label: 'Volume (V)', value: (PI * r * r * h) / 3 },
            { label: 'Exact', text: `${fmt((r * r * h) / 3)}π` }
          ]
        : { error: 'Enter positive radius and height.' }
    },
    'cone-sa': {
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 3 },
        { key: 'l', label: 'l', desc: 'slant height', sample: 5 }
      ],
      compute: ({ r, l }) => {
        if (!pos(r, l)) return { error: 'Enter positive radius and slant height.' };
        if (l <= r) return { error: 'Slant height l must be greater than base radius r.' };
        return [
          { label: 'Total SA', value: PI * r * (r + l) },
          { label: 'Lateral SA', value: PI * r * l }
        ];
      }
    },
    'cone-slant-height': {
      inputs: [
        { key: 'r', label: 'r', desc: 'radius', sample: 3 },
        { key: 'h', label: 'h', desc: 'height', sample: 4 }
      ],
      compute: ({ r, h }) => pos(r, h)
        ? [{ label: 'Slant Height (l)', value: Math.hypot(r, h) }]
        : { error: 'Enter positive radius and height.' }
    },
    'frustum-cone-vol': {
      inputs: [
        { key: 'R', label: 'R', desc: 'lower radius', sample: 6 },
        { key: 'r', label: 'r', desc: 'upper radius', sample: 3 },
        { key: 'h', label: 'h', desc: 'height', sample: 4 }
      ],
      compute: ({ R, r, h }) => {
        if (!pos(R, r, h)) return { error: 'Enter positive values.' };
        const vol = (PI * h * (R * R + R * r + r * r)) / 3;
        const l = Math.hypot(h, R - r);
        return [
          { label: 'Volume (V)', value: vol },
          { label: 'Lateral SA', value: PI * (R + r) * l },
          { label: 'Slant (l)', value: l }
        ];
      }
    },
    'frustum-pyramid-vol': {
      inputs: [
        { key: 'B_1', label: 'B<sub>1</sub>', desc: 'lower base area', sample: 36 },
        { key: 'B_2', label: 'B<sub>2</sub>', desc: 'upper base area', sample: 16 },
        { key: 'h', label: 'h', desc: 'height', sample: 6 }
      ],
      compute: ({ B_1, B_2, h }) => pos(B_1, B_2, h)
        ? [{ label: 'Volume (V)', value: (h / 3) * (B_1 + B_2 + Math.sqrt(B_1 * B_2)) }]
        : { error: 'Enter positive base areas and height.' }
    },
    'sphere-vol': {
      inputs: [{ key: 'r', label: 'r', desc: 'radius', sample: 3 }],
      compute: ({ r }) => pos(r)
        ? [
            { label: 'Volume (V)', value: (4 / 3) * PI * r * r * r },
            { label: 'Exact', text: `${fmt((4 / 3) * r * r * r)}π` }
          ]
        : { error: 'Enter a positive radius.' }
    },
    'sphere-sa': {
      inputs: [{ key: 'r', label: 'r', desc: 'radius', sample: 3 }],
      compute: ({ r }) => pos(r)
        ? [
            { label: 'Surface Area', value: 4 * PI * r * r },
            { label: 'Exact', text: `${fmt(4 * r * r)}π` }
          ]
        : { error: 'Enter a positive radius.' }
    },
    'spherical-cap-vol': {
      inputs: [
        { key: 'R', label: 'R', desc: 'sphere radius', sample: 10 },
        { key: 'h', label: 'h', desc: 'cap height', sample: 3 }
      ],
      compute: ({ R, h }) => {
        if (!pos(R, h)) return { error: 'Enter positive values for R and h.' };
        if (h > 2 * R) return { error: 'Cap height h cannot exceed sphere diameter (2R).' };
        return [
          { label: 'Cap Volume (V)', value: (PI * h * h * (3 * R - h)) / 3 },
          { label: 'Curved Area', value: 2 * PI * R * h }
        ];
      }
    },
    'torus-vol': {
      inputs: [
        { key: 'R', label: 'R', desc: 'major radius', sample: 8 },
        { key: 'r', label: 'r', desc: 'tube radius', sample: 2 }
      ],
      compute: ({ R, r }) => {
        if (!pos(R, r)) return { error: 'Enter positive radii.' };
        if (R < r) return { error: 'Major radius R must be >= tube radius r.' };
        return [
          { label: 'Volume (V)', value: 2 * PI * PI * R * r * r },
          { label: 'Surface Area', value: 4 * PI * PI * R * r }
        ];
      }
    },
    'ellipsoid-vol': {
      inputs: [
        { key: 'a', label: 'a', desc: 'x semi-axis', sample: 5 },
        { key: 'b', label: 'b', desc: 'y semi-axis', sample: 4 },
        { key: 'c', label: 'c', desc: 'z semi-axis', sample: 3 }
      ],
      compute: ({ a, b, c }) => pos(a, b, c)
        ? [
            { label: 'Volume (V)', value: (4 / 3) * PI * a * b * c },
            { label: 'Exact', text: `${fmt((4 / 3) * a * b * c)}π` }
          ]
        : { error: 'Enter positive semi-axes.' }
    },
    'prismoidal': {
      inputs: [
        { key: 'L', label: 'L', desc: 'length / height', sample: 12 },
        { key: 'A_1', label: 'A<sub>1</sub>', desc: 'end area 1', sample: 20 },
        { key: 'A_m', label: 'A<sub>m</sub>', desc: 'midsection area', sample: 14 },
        { key: 'A_2', label: 'A<sub>2</sub>', desc: 'end area 2', sample: 8 }
      ],
      compute: ({ L, A_1, A_m, A_2 }) => {
        if (!pos(L) || !nonNeg(A_1, A_m, A_2)) return { error: 'L must be positive and areas >= 0.' };
        return [{ label: 'Volume (V)', value: (L / 6) * (A_1 + 4 * A_m + A_2) }];
      }
    }
  };

  let inputsEl, resultEl, unitToggleEl, sampleBtn, clearBtn;
  let currentSlideId = null;
  let currentUnit = 'rad';
  let initialized = false;

  function initDom() {
    if (initialized) return;
    inputsEl = document.getElementById('calcInputs');
    resultEl = document.getElementById('calcResult');
    unitToggleEl = document.getElementById('calcUnitToggle');
    sampleBtn = document.getElementById('calcSampleBtn');
    clearBtn = document.getElementById('calcClearBtn');
    if (!inputsEl || !resultEl) return;

    if (sampleBtn) sampleBtn.addEventListener('click', fillSample);
    if (clearBtn) clearBtn.addEventListener('click', clearInputs);
    if (unitToggleEl) {
      unitToggleEl.addEventListener('click', () => {
        currentUnit = currentUnit === 'deg' ? 'rad' : 'deg';
        unitToggleEl.textContent = currentUnit === 'deg' ? 'Deg' : 'Rad';
        syncSliderBounds();
        evaluate();
      });
    }
    initialized = true;
  }

  function register(id, spec) {
    SPECS[id] = spec;
  }

  function hasSpec(id) {
    return !!(id && SPECS[id]);
  }

  function focusFirstInput() {
    initDom();
    if (!inputsEl) return;
    const firstInput = inputsEl.querySelector('input[data-calc-key]');
    if (firstInput) firstInput.focus();
  }

  function getSliderBounds(def) {
    if (currentSlideId === 'polygon-angles' && def.key === 'n') {
      return { min: 3, max: 20, step: 1 };
    }
    if (def.isAngle) {
      const fullCircle = currentSlideId === 'arc-length' || currentSlideId === 'circular-sector' || currentSlideId === 'circular-segment';
      if (currentUnit === 'deg') {
        return { min: 5, max: fullCircle ? 355 : 175, step: 1 };
      }
      return { min: 0.1, max: fullCircle ? 6.2 : 3.05, step: 0.05 };
    }
    const base = Number(def.sample) || 10;
    const max = Math.max(20, Math.ceil(base * 2.5));
    const min = (currentSlideId === 'prismoidal' || currentSlideId === 'spherical-segment-2b') && def.key !== 'L' && def.key !== 'h' ? 0 : 0.5;
    const step = max <= 25 ? 0.5 : 1;
    return { min, max, step };
  }

  function syncSliderBounds() {
    const spec = SPECS[currentSlideId];
    if (!spec || !inputsEl) return;
    inputsEl.querySelectorAll('input[data-calc-slider]').forEach((slider) => {
      const key = slider.dataset.calcSlider;
      const def = spec.inputs.find((i) => i.key === key);
      if (!def) return;
      const b = getSliderBounds(def);
      slider.min = String(b.min);
      slider.max = String(b.max);
      slider.step = String(b.step);
      const numInput = inputsEl.querySelector(`input[data-calc-key="${key}"]`);
      const curVal = numInput && numInput.value.trim() !== '' ? Number(numInput.value) : (def.isAngle && currentUnit === 'deg' && def.sampleDeg !== undefined ? def.sampleDeg : def.sample);
      if (Number.isFinite(curVal)) {
        if (curVal > Number(slider.max)) slider.max = String(Math.ceil(curVal * 1.5));
        slider.value = String(curVal);
      }
    });
  }

  function applyLabelColors() {
    if (!inputsEl || !currentSlideId) return;
    inputsEl.querySelectorAll('[data-calc-sym]').forEach((el) => {
      const key = el.dataset.calcSym;
      const dot = el.querySelector('.var-dot');
      if (window.VarColors && window.VarColors.hasMappedColor(currentSlideId, key)) {
        const col = window.VarColors.getColor(currentSlideId, key);
        el.style.color = col;
        if (dot) {
          dot.style.backgroundColor = col;
          dot.classList.remove('hidden');
        }
      } else {
        el.style.color = '';
        if (dot) dot.classList.add('hidden');
      }
    });
  }

  function evaluate() {
    const spec = SPECS[currentSlideId];
    if (!spec || !resultEl) return;

    const vals = {};
    let hasAny = false;
    let missing = false;

    inputsEl.querySelectorAll('input[data-calc-key]').forEach((inp) => {
      const raw = inp.value.trim();
      if (raw === '') {
        missing = true;
      } else {
        hasAny = true;
        vals[inp.dataset.calcKey] = Number(raw);
      }
    });

    if (!hasAny) {
      resultEl.innerHTML = `<span class="text-xs nb-muted">Slide or type values, or tap <strong>Sample</strong>.</span>`;
      return;
    }
    if (missing) {
      resultEl.innerHTML = `<span class="text-xs nb-muted">Fill in remaining variables.</span>`;
      return;
    }

    const res = spec.compute(vals, currentUnit);
    if (res && res.error) {
      resultEl.innerHTML = `<span class="text-xs font-semibold" style="color: var(--text);">${res.error}</span>`;
      return;
    }

    resultEl.innerHTML = `<div class="flex flex-wrap gap-x-4 gap-y-1.5 items-baseline">
      ${res.map((item, idx) => `
        <div class="flex items-baseline gap-1.5">
          <span class="text-[11px] font-bold uppercase tracking-wide nb-muted">${item.label}:</span>
          <span class="${idx === 0 ? 'text-base sm:text-lg font-bold' : 'text-xs sm:text-sm font-semibold nb-muted'} tabular-nums">${item.text !== undefined ? item.text : fmt(item.value)}</span>
        </div>
      `).join('')}
    </div>`;
  }

  function fillMissingWithSamples(exceptKey = null) {
    const spec = SPECS[currentSlideId];
    if (!spec || !inputsEl) return;
    inputsEl.querySelectorAll('input[data-calc-key]').forEach((inp) => {
      const key = inp.dataset.calcKey;
      if (key === exceptKey || inp.value.trim() !== '') return;
      const def = spec.inputs.find((i) => i.key === key);
      if (!def) return;
      const val = (def.isAngle && currentUnit === 'deg' && def.sampleDeg !== undefined) ? def.sampleDeg : def.sample;
      inp.value = String(val);
      const sl = inputsEl.querySelector(`input[data-calc-slider="${key}"]`);
      if (sl) sl.value = String(val);
    });
  }

  function fillSample() {
    const spec = SPECS[currentSlideId];
    if (!spec) return;
    inputsEl.querySelectorAll('input[data-calc-key]').forEach((inp) => {
      const def = spec.inputs.find((i) => i.key === inp.dataset.calcKey);
      if (!def) return;
      const sampleVal = (def.isAngle && currentUnit === 'deg' && def.sampleDeg !== undefined)
        ? def.sampleDeg
        : def.sample;
      inp.value = String(sampleVal);
      const sl = inputsEl.querySelector(`input[data-calc-slider="${def.key}"]`);
      if (sl) {
        if (sampleVal > Number(sl.max)) sl.max = String(Math.ceil(sampleVal * 1.5));
        sl.value = String(sampleVal);
      }
    });
    evaluate();
  }

  function clearInputs() {
    if (!inputsEl) return;
    inputsEl.querySelectorAll('input[data-calc-key]').forEach((inp) => {
      inp.value = '';
    });
    if (window.AppBridge && window.AppBridge.clearSpotlight) {
      window.AppBridge.clearSpotlight();
    }
    evaluate();
  }

  function render(slide, masked = false) {
    initDom();
    if (!inputsEl || !resultEl) return;

    const spec = slide && SPECS[slide.id];
    if (!spec || masked) {
      return;
    }

    if (currentSlideId === slide.id) {
      applyLabelColors();
      return;
    }

    currentSlideId = slide.id;

    if (unitToggleEl) {
      if (spec.angleUnit) {
        currentUnit = spec.angleUnit;
        unitToggleEl.textContent = currentUnit === 'deg' ? 'Deg' : 'Rad';
        unitToggleEl.classList.remove('hidden');
      } else {
        unitToggleEl.classList.add('hidden');
      }
    }

    inputsEl.innerHTML = spec.inputs.map((inp) => {
      const b = getSliderBounds(inp);
      const initVal = (inp.isAngle && currentUnit === 'deg' && inp.sampleDeg !== undefined) ? inp.sampleDeg : inp.sample;
      return `
        <div class="calc-field flex flex-col gap-1">
          <span data-calc-sym="${inp.key}" class="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
            <span class="var-dot hidden"></span>
            <span class="font-math italic text-sm">${inp.label}</span>
            <span class="nb-muted font-sans font-normal text-[11px] truncate">(${inp.desc})</span>
          </span>
          <input type="number" step="any" inputmode="decimal" data-calc-key="${inp.key}" placeholder="${initVal}" class="nb-input h-8 px-2.5 text-xs sm:text-sm tabular-nums w-full" />
          <input type="range" data-calc-slider="${inp.key}" min="${b.min}" max="${b.max}" step="${b.step}" value="${initVal}" class="calc-slider" aria-label="${inp.desc}" />
        </div>
      `;
    }).join('');

    inputsEl.querySelectorAll('input[data-calc-key]').forEach((inp) => {
      const key = inp.dataset.calcKey;
      inp.addEventListener('focus', () => {
        if (window.AppBridge && window.AppBridge.setSpotlight) window.AppBridge.setSpotlight([key]);
      });
      inp.addEventListener('input', () => {
        const sl = inputsEl.querySelector(`input[data-calc-slider="${key}"]`);
        const num = Number(inp.value);
        if (sl && inp.value.trim() !== '' && Number.isFinite(num)) {
          if (num > Number(sl.max)) sl.max = String(Math.ceil(num * 1.5));
          if (num < Number(sl.min)) sl.min = String(Math.floor(num));
          sl.value = String(num);
        }
        evaluate();
      });
    });

    inputsEl.querySelectorAll('input[data-calc-slider]').forEach((sl) => {
      const key = sl.dataset.calcSlider;
      const syncFromSlider = () => {
        fillMissingWithSamples(key);
        const inp = inputsEl.querySelector(`input[data-calc-key="${key}"]`);
        if (inp) inp.value = sl.value;
        if (window.AppBridge && window.AppBridge.setSpotlight) window.AppBridge.setSpotlight([key]);
        evaluate();
      };
      sl.addEventListener('pointerdown', () => {
        if (window.AppBridge && window.AppBridge.setSpotlight) window.AppBridge.setSpotlight([key]);
      });
      sl.addEventListener('input', syncFromSlider);
    });

    inputsEl.querySelectorAll('[data-calc-sym]').forEach((lbl) => {
      lbl.addEventListener('click', () => {
        const key = lbl.dataset.calcSym;
        if (window.AppBridge && window.AppBridge.toggleSpotlight) window.AppBridge.toggleSpotlight([key]);
      });
    });

    applyLabelColors();
    evaluate();
  }

  function refreshColors() {
    applyLabelColors();
  }

  return {
    register,
    hasSpec,
    render,
    focusFirstInput,
    refreshColors
  };})();