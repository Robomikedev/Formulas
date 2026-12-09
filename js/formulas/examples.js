window.FormulaExamples = (() => {
  const EXAMPLES = {
    // ==================== 2D PLANE GEOMETRY (WORKED EXAMPLES) ====================
    'triangle-area': {
      given: [['b', '10'], ['h', '6']],
      steps: [String.raw`A = \frac{1}{2}(10)(6) = 30`],
      results: [{ label: 'Area (A)', text: '30' }]
    },
    'heron': {
      given: [['a', '5'], ['b', '6'], ['c', '7']],
      steps: [
        String.raw`s = \frac{5 + 6 + 7}{2} = 9`,
        String.raw`A = \sqrt{9(9-5)(9-6)(9-7)} = \sqrt{216}`
      ],
      results: [{ label: 'Area (A)', text: '14.6969' }, { label: 'Exact', text: '6√6' }]
    },
    'triangle-semiperimeter': {
      given: [['a', '5'], ['b', '6'], ['c', '7']],
      steps: [String.raw`s = \frac{5 + 6 + 7}{2} = 9`],
      results: [{ label: 'Semi-perimeter (s)', text: '9' }, { label: 'Perimeter (P)', text: '18' }]
    },
    'triangle-sas': {
      given: [['a', '8'], ['b', '10'], ['&theta;', '30°']],
      steps: [String.raw`A = \frac{1}{2}(8)(10)\sin 30^\circ = 40(0.5) = 20`],
      results: [{ label: 'Area (A)', text: '20' }]
    },
    'equilateral-triangle': {
      given: [['a', '6']],
      steps: [String.raw`A = \frac{\sqrt{3}}{4}(6^2) = 9\sqrt{3}`],
      results: [{ label: 'Area (A)', text: '15.5885' }, { label: 'Exact', text: '9√3' }]
    },
    'pythagorean': {
      given: [['a', '3'], ['b', '4']],
      steps: [String.raw`c = \sqrt{3^2 + 4^2} = \sqrt{25} = 5`],
      results: [{ label: 'Hypotenuse (c)', text: '5' }]
    },
    'rectangle': {
      given: [['l', '12'], ['w', '5']],
      steps: [String.raw`A = (12)(5) = 60`],
      results: [{ label: 'Area (A)', text: '60' }, { label: 'Diagonal (d)', text: '13' }]
    },
    'square': {
      given: [['s', '7']],
      steps: [String.raw`A = 7^2 = 49`],
      results: [{ label: 'Area (A)', text: '49' }, { label: 'Perimeter (P)', text: '28' }]
    },
    'parallelogram': {
      given: [['b', '10'], ['h', '4.5']],
      steps: [String.raw`A = (10)(4.5) = 45`],
      results: [{ label: 'Area (A)', text: '45' }]
    },
    'trapezoid': {
      given: [['a', '6'], ['b', '10'], ['h', '5']],
      steps: [String.raw`A = \frac{6 + 10}{2}(5) = 8(5) = 40`],
      results: [{ label: 'Area (A)', text: '40' }]
    },
    'rhombus': {
      given: [['d<sub>1</sub>', '8'], ['d<sub>2</sub>', '6']],
      steps: [String.raw`A = \frac{1}{2}(8)(6) = 24`],
      results: [{ label: 'Area (A)', text: '24' }]
    },
    'regular-polygon': {
      given: [['P', '36'], ['a', '5.2']],
      steps: [String.raw`A = \frac{1}{2}(36)(5.2) = 93.6`],
      results: [{ label: 'Area (A)', text: '93.6' }]
    },
    'circle-area': {
      given: [['r', '5']],
      steps: [String.raw`A = \pi(5^2) = 25\pi`],
      results: [{ label: 'Area (A)', text: '78.5398' }, { label: 'Exact', text: '25π' }]
    },
    'circle-circumference': {
      given: [['r', '5']],
      steps: [String.raw`C = 2\pi(5) = 10\pi`],
      results: [{ label: 'Circumference (C)', text: '31.4159' }, { label: 'Exact', text: '10π' }]
    },
    'arc-length': {
      given: [['r', '8'], ['&theta;', '1.5 rad']],
      steps: [String.raw`s = (8)(1.5) = 12`],
      results: [{ label: 'Arc Length (s)', text: '12' }]
    },
    'circular-sector': {
      given: [['r', '6'], ['&theta;', '1.2 rad']],
      steps: [String.raw`A = \frac{1}{2}(6^2)(1.2) = 21.6`],
      results: [{ label: 'Area (A)', text: '21.6' }, { label: 'Arc (s)', text: '7.2' }]
    },
    'circular-segment': {
      given: [['r', '10'], ['&theta;', 'π/2 rad (90°)']],
      steps: [String.raw`A = \frac{1}{2}(10^2)\left(\frac{\pi}{2} - \sin\frac{\pi}{2}\right) = 50(0.5708)`],
      results: [{ label: 'Segment Area (A)', text: '28.5398' }]
    },
    'annulus': {
      given: [['R', '8'], ['r', '5']],
      steps: [String.raw`A = \pi(8^2 - 5^2) = 39\pi`],
      results: [{ label: 'Area (A)', text: '122.5221' }, { label: 'Exact', text: '39π' }]
    },
    'ellipse': {
      given: [['a', '7'], ['b', '4']],
      steps: [String.raw`A = \pi(7)(4) = 28\pi`],
      results: [{ label: 'Area (A)', text: '87.9646' }, { label: 'Exact', text: '28π' }]
    },

    // ==================== 3D SOLID MENSURATION (WORKED EXAMPLES) ====================
    'cube-vol': {
      given: [['a', '4']],
      steps: [String.raw`V = 4^3 = 64`],
      results: [{ label: 'Volume (V)', text: '64' }]
    },
    'cube-sa': {
      given: [['a', '4']],
      steps: [String.raw`SA = 6(4^2) = 96`],
      results: [{ label: 'Total SA', text: '96' }, { label: 'Lateral SA', text: '64' }]
    },
    'rect-prism-vol': {
      given: [['l', '6'], ['w', '4'], ['h', '3']],
      steps: [String.raw`V = (6)(4)(3) = 72`],
      results: [{ label: 'Volume (V)', text: '72' }]
    },
    'rect-prism-sa': {
      given: [['l', '6'], ['w', '4'], ['h', '3']],
      steps: [String.raw`SA = 2(6\cdot 4 + 6\cdot 3 + 4\cdot 3) = 2(54) = 108`],
      results: [{ label: 'Total SA', text: '108' }, { label: 'Lateral SA', text: '60' }]
    },
    'right-prism-vol': {
      given: [['B', '24'], ['h', '10']],
      steps: [String.raw`V = (24)(10) = 240`],
      results: [{ label: 'Volume (V)', text: '240' }]
    },
    'cylinder-vol': {
      given: [['r', '4'], ['h', '10']],
      steps: [String.raw`V = \pi(4^2)(10) = 160\pi`],
      results: [{ label: 'Volume (V)', text: '502.6548' }, { label: 'Exact', text: '160π' }]
    },
    'cylinder-sa': {
      given: [['r', '4'], ['h', '10']],
      steps: [String.raw`SA = 2\pi(4)(4 + 10) = 112\pi`],
      results: [{ label: 'Total SA', text: '351.8584' }, { label: 'Exact', text: '112π' }]
    },
    'pyramid-vol': {
      given: [['B', '36'], ['h', '9']],
      steps: [String.raw`V = \frac{1}{3}(36)(9) = 108`],
      results: [{ label: 'Volume (V)', text: '108' }]
    },
    'cone-vol': {
      given: [['r', '3'], ['h', '8']],
      steps: [String.raw`V = \frac{1}{3}\pi(3^2)(8) = 24\pi`],
      results: [{ label: 'Volume (V)', text: '75.3982' }, { label: 'Exact', text: '24π' }]
    },
    'cone-sa': {
      given: [['r', '3'], ['l', '5']],
      steps: [String.raw`SA = \pi(3)(3 + 5) = 24\pi`],
      results: [{ label: 'Total SA', text: '75.3982' }, { label: 'Lateral SA', text: '15π' }]
    },
    'cone-slant-height': {
      given: [['r', '3'], ['h', '4']],
      steps: [String.raw`l = \sqrt{3^2 + 4^2} = \sqrt{25} = 5`],
      results: [{ label: 'Slant Height (l)', text: '5' }]
    },
    'frustum-cone-vol': {
      given: [['R', '6'], ['r', '3'], ['h', '4']],
      steps: [String.raw`V = \frac{1}{3}\pi(4)(6^2 + 6\cdot 3 + 3^2) = 84\pi`],
      results: [{ label: 'Volume (V)', text: '263.8938' }, { label: 'Exact', text: '84π' }]
    },
    'frustum-pyramid-vol': {
      given: [['B<sub>1</sub>', '36'], ['B<sub>2</sub>', '16'], ['h', '6']],
      steps: [String.raw`V = \frac{6}{3}(36 + 16 + \sqrt{36 \cdot 16}) = 2(76) = 152`],
      results: [{ label: 'Volume (V)', text: '152' }]
    },
    'sphere-vol': {
      given: [['r', '3']],
      steps: [String.raw`V = \frac{4}{3}\pi(3^3) = 36\pi`],
      results: [{ label: 'Volume (V)', text: '113.0973' }, { label: 'Exact', text: '36π' }]
    },
    'sphere-sa': {
      given: [['r', '3']],
      steps: [String.raw`SA = 4\pi(3^2) = 36\pi`],
      results: [{ label: 'Surface Area', text: '113.0973' }, { label: 'Exact', text: '36π' }]
    },
    'spherical-cap-vol': {
      given: [['R', '10'], ['h', '3']],
      steps: [String.raw`V = \frac{1}{3}\pi(3^2)(3(10) - 3) = 81\pi`],
      results: [{ label: 'Cap Volume (V)', text: '254.469' }, { label: 'Exact', text: '81π' }]
    },
    'torus-vol': {
      given: [['R', '8'], ['r', '2']],
      steps: [String.raw`V = 2\pi^2(8)(2^2) = 64\pi^2`],
      results: [{ label: 'Volume (V)', text: '631.6547' }, { label: 'Exact', text: '64π²' }]
    },
    'ellipsoid-vol': {
      given: [['a', '5'], ['b', '4'], ['c', '3']],
      steps: [String.raw`V = \frac{4}{3}\pi(5)(4)(3) = 80\pi`],
      results: [{ label: 'Volume (V)', text: '251.3274' }, { label: 'Exact', text: '80π' }]
    },
    'prismoidal': {
      given: [['L', '12'], ['A<sub>1</sub>', '20'], ['A<sub>m</sub>', '14'], ['A<sub>2</sub>', '8']],
      steps: [String.raw`V = \frac{12}{6}(20 + 4(14) + 8) = 2(84) = 168`],
      results: [{ label: 'Volume (V)', text: '168' }]
    }
  };

  const SPEC_ADAPTERS = {};
  let containerEl = null;

  function fmt(num) {
    if (!Number.isFinite(num)) return '—';
    const abs = Math.abs(num);
    if (abs !== 0 && (abs >= 1e9 || abs < 1e-4)) {
      return num.toExponential(4).replace(/\.?0+e/, 'e');
    }
    return Number(num.toFixed(4)).toString();
  }

  function register(id, ex) {
    if (id && ex) EXAMPLES[id] = ex;
  }

  function registerMap(map) {
    if (!map || typeof map !== 'object') return;
    Object.entries(map).forEach(([id, ex]) => {
      if (id && ex) EXAMPLES[id] = ex;
    });
  }

  function registerFromSpec(id, spec) {
    if (id && spec && Array.isArray(spec.inputs) && typeof spec.compute === 'function') {
      SPEC_ADAPTERS[id] = spec;
    }
  }

  function buildFromSpec(id, slide) {
    const spec = SPEC_ADAPTERS[id];
    if (!spec) return null;
    const unit = spec.angleUnit || 'rad';
    const vals = {};
    const given = [];
    for (const inp of spec.inputs) {
      const rawVal = (inp.isAngle && unit === 'deg' && inp.sampleDeg !== undefined) ? inp.sampleDeg : inp.sample;
      vals[inp.key] = Number(rawVal);
      const uSuffix = inp.isAngle ? (unit === 'deg' ? '°' : ' rad') : '';
      given.push([inp.label, `${rawVal}${uSuffix}`, inp.desc || '']);
    }
    let res;
    try {
      res = spec.compute(vals, unit);
    } catch (e) {
      return null;
    }
    if (!Array.isArray(res) || res.length === 0) return null;
    const results = res.map(item => ({
      label: item.label,
      text: item.text !== undefined ? String(item.text) : fmt(item.value)
    }));
    const steps = (slide && slide.latex) ? [slide.latex] : [];
    const built = { given, steps, results };
    EXAMPLES[id] = built;
    return built;
  }

  function resolveExample(slide) {
    if (!slide) return null;
    if (slide.example) return slide.example;
    if (EXAMPLES[slide.id]) return EXAMPLES[slide.id];
    if (SPEC_ADAPTERS[slide.id]) return buildFromSpec(slide.id, slide);
    return null;
  }

  function hasExample(slideOrId) {
    if (!slideOrId) return false;
    if (typeof slideOrId === 'string') {
      return !!(EXAMPLES[slideOrId] || SPEC_ADAPTERS[slideOrId]);
    }
    return !!(slideOrId.example || EXAMPLES[slideOrId.id] || SPEC_ADAPTERS[slideOrId.id]);
  }

  function fitMath() {
    if (!containerEl || !window.AppBridge || typeof window.AppBridge.fitMathToBox !== 'function') return;
    requestAnimationFrame(() => {
      containerEl.querySelectorAll('[data-ex-box]').forEach(box => {
        const inner = box.querySelector('[data-ex-math]');
        if (inner) window.AppBridge.fitMathToBox(box, inner);
      });
    });
  }

  function render(slide, masked = false) {
    if (!containerEl) containerEl = document.getElementById('exampleContent');
    if (!containerEl) return;

    if (!slide || masked) {
      containerEl.innerHTML = '';
      return;
    }

    const ex = resolveExample(slide);
    if (!ex) {
      containerEl.innerHTML = '<p class="text-xs nb-muted">No example available yet.</p>';
      return;
    }

    const parts = [];

    if (ex.prompt) {
      parts.push(`<p class="text-xs sm:text-sm font-medium leading-snug">${ex.prompt}</p>`);
    }

    if (Array.isArray(ex.given) && ex.given.length > 0) {
      const chips = ex.given.map(([sym, val, desc]) => {
        const titleAttr = desc ? ` title="${String(desc).replace(/"/g, '&quot;')}"` : '';
        return `<span class="example-given-chip"${titleAttr}><span class="font-math italic font-semibold nb-accent">${sym}</span><span class="nb-muted">=</span><span class="font-mono font-bold tabular-nums">${val}</span></span>`;
      }).join('');
      parts.push(`
        <div class="space-y-1">
          <span class="block text-[10px] font-bold uppercase tracking-wider nb-muted">Given</span>
          <div class="flex flex-wrap gap-1.5">${chips}</div>
        </div>
      `);
    }

    const steps = Array.isArray(ex.steps) ? ex.steps : (ex.latex ? [ex.latex] : []);
    if (steps.length > 0) {
      parts.push(`
        <div class="space-y-1.5">
          ${steps.map((_, i) => `
            <div data-ex-box class="example-step-box">
              <div data-ex-math="${i}" class="breakdown-display"></div>
            </div>
          `).join('')}
        </div>
      `);
    }

    const results = Array.isArray(ex.results)
      ? ex.results
      : (ex.answer ? [{ label: 'Answer', text: ex.answer }] : []);
    if (results.length > 0) {
      parts.push(`
        <div class="example-answer-box">
          <div class="flex flex-wrap gap-x-4 gap-y-1 items-baseline">
            ${results.map((item, idx) => `
              <div class="flex items-baseline gap-1.5">
                <span class="text-[11px] font-bold uppercase tracking-wide nb-muted">${item.label}:</span>
                <span class="${idx === 0 ? 'text-sm sm:text-base font-bold nb-accent' : 'text-xs sm:text-sm font-semibold nb-muted'} tabular-nums">${item.text}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `);
    }

    containerEl.innerHTML = parts.join('');

    if (steps.length > 0) {
      containerEl.querySelectorAll('[data-ex-math]').forEach((el, i) => {
        const tex = steps[i];
        if (window.katex && typeof window.katex.render === 'function') {
          try {
            window.katex.render(tex, el, { displayMode: true, throwOnError: false });
            return;
          } catch (e) {}
        }
        el.textContent = tex;
      });
      fitMath();
    }
  }

  return {
    register,
    registerMap,
    registerFromSpec,
    hasExample,
    render,
    fitMath
  };
})();
