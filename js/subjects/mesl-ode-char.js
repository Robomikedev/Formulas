// Homogeneous Linear ODEs with Constant Coefficients — Characteristic (Auxiliary) Equation Method
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'math',
    formulas: [
    {
        "id": "de-aux-method",
        "subject": "math",
        "topics": [
            "int-calc-de"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Characteristic (Auxiliary) Equation Method",
        "latex": "y^{(n)} \\to m^n \\implies a_n m^n + \\cdots + a_1 m + a_0 = 0",
        "fallbackHtml": "<span class=\"math-var\">y</span><sup class=\"math-sup\">(n)</sup> &rarr; <span class=\"math-var\">m</span><sup class=\"math-sup\">n</sup> &rArr; <span class=\"math-var\">a</span><sub class=\"math-sub\">n</sub><span class=\"math-var\">m</span><sup class=\"math-sup\">n</sup> + &hellip; + <span class=\"math-var\">a</span><sub class=\"math-sub\">0</sub> = 0",
        "legend": [
            [
                "y<sup>(n)</sup>",
                "n-th derivative of y with respect to x (with y itself as y⁽⁰⁾ → 1)"
            ],
            [
                "m",
                "root of the auxiliary polynomial (from trial solution y = eᵐˣ)"
            ],
            [
                "C<sub>1</sub>, C<sub>2</sub>, &hellip;",
                "arbitrary constants in the general solution (count = ODE order n)"
            ]
        ]
    },
    {
        "id": "de-homog-repeated-k",
        "subject": "math",
        "topics": [
            "int-calc-de"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Homogeneous ODE: Real Root Repeated k Times",
        "latex": "y = e^{mx}\\left(C_1 + C_2 x + \\cdots + C_k x^{k-1}\\right)",
        "fallbackHtml": "<span class=\"math-var\">y</span> = e<sup class=\"math-sup\">mx</sup>(<span class=\"math-var\">C</span><sub class=\"math-sub\">1</sub> + <span class=\"math-var\">C</span><sub class=\"math-sub\">2</sub><span class=\"math-var\">x</span> + &hellip; + <span class=\"math-var\">C</span><sub class=\"math-sub\">k</sub><span class=\"math-var\">x</span><sup class=\"math-sup\">k&minus;1</sup>)",
        "legend": [
            [
                "m",
                "real root of multiplicity k"
            ],
            [
                "k",
                "number of times root m repeats (polynomial ends at degree k − 1)"
            ],
            [
                "C<sub>1</sub>, &hellip;, C<sub>k</sub>",
                "k arbitrary constants"
            ]
        ]
    }
],
    problems: [],
    varColors: {
    "de-aux-method": {
        "m": "c1",
        "n": "c2",
        "y": "c3"
    },
    "de-homog-repeated-k": {
        "m": "c1",
        "k": "c2",
        "x": "c3"
    }
},
    breakdowns: {
    "de-aux-method": {
        "latex": "\\underbrace{y^{(n)} \\to m^n}_{\\text{1. form auxiliary eq.}} \\;\\longrightarrow\\; \\underbrace{\\text{solve for } m}_{\\text{2. find roots}} \\;\\longrightarrow\\; \\underbrace{\\sum C_i y_i(x)}_{\\text{3. build general sol.}}",
        "fallback": "1. Replace y^(n) with m^n -> 2. Solve for roots m -> 3. Build general solution with C_1, C_2, ..."
    },
    "de-homog-repeated-k": {
        "latex": "y = \\underbrace{e^{mx}}_{\\text{common factor}} \\cdot \\underbrace{\\left(C_1 + C_2 x + \\cdots + C_k x^{k-1}\\right)}_{k\\text{ terms: powers } x^0 \\text{ up to } x^{k-1}}",
        "fallback": "e^(mx) multiplied by a polynomial of degree k - 1 (k total terms)"
    }
},
    notes: {
    "de-aux-method": {
        "intuition": "For homogeneous linear ODEs with constant coefficients, substituting y = e^(mx) turns derivatives into powers of m. Solve the resulting polynomial for m, then assemble the general solution with arbitrary constants C₁, C₂, ..., Cₙ.",
        "trap": "Replace y (the 0th derivative) with m⁰ = 1, NOT with m—for example, y''' − 3y'' + 3y' − y = 0 becomes m³ − 3m² + 3m − 1 = 0."
    },
    "de-homog-repeated-k": {
        "intuition": "Each extra repetition of root m multiplies by one more power of x: 1, x, x², ..., x^(k−1). For a triple root (k = 3), you get 3 terms ending at x².",
        "trap": "The highest power of x is k − 1, NOT k—for k = 3, stop at C₃x² (not x³)."
    }
},
    examples: {
    "de-aux-method": {
        "prompt": "Write the auxiliary equation and roots of y''' − 3y'' + 3y' − y = 0.",
        "given": [
            [
                "ODE",
                "y''' − 3y'' + 3y' − y = 0"
            ]
        ],
        "steps": [
            "m^3 - 3m^2 + 3m - 1 = 0",
            "(m - 1)^3 = 0 \\implies m = 1,\\; 1,\\; 1"
        ],
        "results": [
            {
                "label": "Roots (m)",
                "text": "1 (repeated 3 times)"
            }
        ]
    },
    "de-homog-repeated-k": {
        "prompt": "Solve y''' − 3y'' + 3y' − y = 0.",
        "given": [
            [
                "Auxiliary eq.",
                "(m − 1)³ = 0"
            ],
            [
                "Roots",
                "m = 1 (k = 3 times)"
            ]
        ],
        "steps": [
            "(m - 1)^3 = 0 \\implies m = 1\\;\\;(k = 3)",
            "y = e^{x}\\left(C_1 + C_2 x + C_3 x^2\\right)"
        ],
        "results": [
            {
                "label": "General Solution",
                "text": "y = eˣ(C₁ + C₂x + C₃x²)"
            }
        ]
    }
},
    drills: {
    "de-aux-method": {
        "prompt": "\\text{Auxiliary substitution: } y^{(n)} \\longrightarrow \\boxed{?}",
        "answer": "m^n",
        "distractors": [
            "nm",
            "e^{nx}",
            "m^{n-1}"
        ]
    },
    "de-homog-repeated-k": {
        "prompt": "\\text{Root } m \\text{ repeated } k \\text{ times:}\\quad y = e^{mx}\\left(C_1 + C_2 x + \\cdots + C_k x^{\\boxed{?}}\\right)",
        "answer": "k - 1",
        "distractors": [
            "k",
            "k + 1",
            "2k"
        ]
    }
},
    diagrams: {
      'de-aux-method': (p, h) => h.wrap(
      h.txt(300, 44, 'Characteristic (Auxiliary) Equation Workflow', p.stroke, 15) +
      h.box(46, 118, 154, 78, '1. Replace y⁽ⁿ⁾', { sub: 'Swap y⁽ⁿ⁾ → mⁿ', border: p.accent, color: p.accent }) +
      h.arrow(206, 157, 232, 157, 'k', 2.2) +
      h.box(238, 118, 126, 78, '2. Solve m', { sub: 'Find all roots', border: p.ochre, color: p.ochre }) +
      h.arrow(370, 157, 396, 157, 's', 2.2) +
      h.box(402, 118, 154, 78, '3. Build y(x)', { sub: 'Add C₁, C₂, ...', border: p.sage, color: p.sage, fill: p.sageSoft }) +
      h.pill(300, 268, 'Example: y‴ − 3y″ + 3y′ − y = 0  →  m³ − 3m² + 3m − 1 = 0', { fill: p.surface, border: p.stroke, size: 11.5 })
    ),
      'de-homog-repeated-k': (p, h) => h.wrap(
      h.txt(300, 48, 'Multiplicity k Builds Powers x⁰ Through xᵏ⁻¹', p.stroke, 15) +
      h.box(48, 128, 108, 72, 'k = 1', { sub: 'C₁ eᵐˣ', border: p.stroke }) +
      h.mono(170, 168, '+', p.stroke, 20) +
      h.box(186, 128, 114, 72, 'k = 2', { sub: 'C₂ x eᵐˣ', border: p.accent, color: p.accent }) +
      h.mono(314, 168, '+', p.stroke, 20) +
      h.box(330, 128, 120, 72, 'k = 3', { sub: 'C₃ x² eᵐˣ', border: p.ochre, color: p.ochre }) +
      h.mono(464, 168, '+', p.stroke, 20) +
      h.box(478, 128, 80, 72, '···', { sub: 'xᵏ⁻¹', border: p.sage, color: p.sage, fill: p.sageSoft }) +
      h.pill(300, 276, 'Count of terms = k  ·  Highest power = x^(k − 1)', { fill: p.surface, border: p.sage, color: p.sage })
    )
    }
  });
})();
