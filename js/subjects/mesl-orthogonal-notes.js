// Orthogonal Trajectories Recap — Key Terms, Core Formulas & Procedure (dy/dx = m, m_orthogonal)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'math',
    formulas: [
    {
        "id": "dc-slope-rule",
        "subject": "math",
        "topics": [
            "diff-calc"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Slope of a Curve (Slope Rule)",
        "latex": "\\frac{dy}{dx} = m",
        "fallbackHtml": "<span class=\"math-frac\"><span class=\"num\"><span class=\"math-var\">dy</span></span><span class=\"den\"><span class=\"math-var\">dx</span></span></span><span class=\"math-op\">=</span><span class=\"math-var\">m</span>",
        "legend": [
            [
                "dy/dx",
                "first derivative (slope rule of the curve)"
            ],
            [
                "m",
                "slope of the tangent line at point (x, y)"
            ]
        ]
    },
    {
        "id": "ag-perp-slopes",
        "subject": "math",
        "topics": [
            "analytic-geom"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Perpendicular Slopes",
        "latex": "m_1 \\cdot m_{\\text{orthogonal}} = -1 \\iff m_{\\text{orthogonal}} = -\\frac{1}{m_1}",
        "fallbackHtml": "<span class=\"math-var\">m</span><sub class=\"math-sub\">1</sub>&middot;<span class=\"math-var\">m</span><sub class=\"math-sub\">orthogonal</sub><span class=\"math-op\">=</span>&minus;1 &hArr; <span class=\"math-var\">m</span><sub class=\"math-sub\">orthogonal</sub><span class=\"math-op\">=</span>&minus;<span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\"><span class=\"math-var\">m</span><sub class=\"math-sub\">1</sub></span></span>",
        "legend": [
            [
                "m<sub>1</sub>",
                "slope of the first line or curve"
            ],
            [
                "m<sub>orthogonal</sub>",
                "slope of the perpendicular (90°) line or curve"
            ]
        ]
    },
    {
        "id": "de-orthogonal-traj",
        "subject": "math",
        "topics": [
            "int-calc-de"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Orthogonal Trajectory Slope",
        "latex": "m_{\\text{orthogonal}} = -\\frac{1}{m_{\\text{given}}}",
        "fallbackHtml": "<span class=\"math-var\">m</span><sub class=\"math-sub\">orthogonal</sub><span class=\"math-op\">=</span>&minus;<span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\"><span class=\"math-var\">m</span><sub class=\"math-sub\">given</sub></span></span>",
        "legend": [
            [
                "m<sub>orthogonal</sub>",
                "slope rule (dy/dx) of the orthogonal trajectory family"
            ],
            [
                "m<sub>given</sub>",
                "slope rule of the given family after eliminating constant c"
            ]
        ]
    },
    {
        "id": "dc-constant",
        "subject": "math",
        "topics": [
            "diff-calc"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Derivative of a Constant",
        "latex": "\\frac{d}{dx}(C) = 0",
        "fallbackHtml": "<span class=\"math-frac\"><span class=\"num\"><span class=\"math-var\">d</span></span><span class=\"den\"><span class=\"math-var\">dx</span></span></span>(<span class=\"math-var\">C</span>)<span class=\"math-op\">=</span>0",
        "legend": [
            [
                "C",
                "any constant number (horizontal line y = C)"
            ],
            [
                "d/dx",
                "derivative with respect to x (rate of change = 0)"
            ]
        ]
    }
],
    problems: [
    {
        "id": "ot-elem-01",
        "subject": "math",
        "set": "Orthogonal Trajectories Notes",
        "sources": [
            "Orthogonal Trajectories Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "orthogonal-trajectories",
            "differential-equations"
        ],
        "statement": "What do you call a group of curves with the same equation form that differ only by an arbitrary constant (parameter), such as y = cx³?",
        "choices": [
            "Family of curves",
            "Orthogonal trajectory",
            "Envelope of curves",
            "Asymptotic family"
        ],
        "correctIndex": 0,
        "answer": "A. Family of curves",
        "explanation": "A family of curves shares the same equation form and generates a different curve for each value of its constant parameter c (e.g., y = cx³).",
        "steps": [
            {
                "label": "Concept",
                "text": "A family of curves shares the same equation form and generates a different curve for each value of its constant parameter c (e.g., y = cx³).",
                "latex": ""
            }
        ]
    },
    {
        "id": "ot-elem-02",
        "subject": "math",
        "set": "Orthogonal Trajectories Notes",
        "sources": [
            "Orthogonal Trajectories Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "orthogonal-trajectories",
            "differential-equations"
        ],
        "statement": "In geometry and differential equations, what term describes two curves or lines that meet at a right angle (90°)?",
        "choices": [
            "Collinear",
            "Orthogonal",
            "Coplanar",
            "Parallel"
        ],
        "correctIndex": 1,
        "answer": "B. Orthogonal",
        "explanation": "Orthogonal means intersecting at a 90° right angle, where the product of the two slopes equals −1.",
        "steps": [
            {
                "label": "Concept",
                "text": "Orthogonal means intersecting at a 90° right angle, where the product of the two slopes equals −1.",
                "latex": ""
            }
        ]
    },
    {
        "id": "ot-elem-03",
        "subject": "math",
        "set": "Orthogonal Trajectories Notes",
        "sources": [
            "Orthogonal Trajectories Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "orthogonal-trajectories",
            "differential-equations"
        ],
        "statement": "How do you call a curve that follows or passes through a set of other curves in a specified way?",
        "choices": [
            "Directrix",
            "Trajectory",
            "Evolute",
            "Secant"
        ],
        "correctIndex": 1,
        "answer": "B. Trajectory",
        "explanation": "A trajectory is a curve that cuts or passes through every member of a given family of curves according to a specified condition.",
        "steps": [
            {
                "label": "Concept",
                "text": "A trajectory is a curve that cuts or passes through every member of a given family of curves according to a specified condition.",
                "latex": ""
            }
        ]
    },
    {
        "id": "ot-elem-04",
        "subject": "math",
        "set": "Orthogonal Trajectories Notes",
        "sources": [
            "Orthogonal Trajectories Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "orthogonal-trajectories",
            "differential-equations"
        ],
        "statement": "What do you call a curve that crosses every curve of a given family at a right angle (90°)?",
        "choices": [
            "Isogonal trajectory",
            "Orthogonal trajectory",
            "Conjugate hyperbola",
            "Tangent line"
        ],
        "correctIndex": 1,
        "answer": "B. Orthogonal trajectory",
        "explanation": "An orthogonal trajectory intersects every curve in a given family at 90°, obeying dy/dx = m_orthogonal = −1 / m_given.",
        "steps": [
            {
                "label": "Concept",
                "text": "An orthogonal trajectory intersects every curve in a given family at 90°, obeying dy/dx = m_orthogonal = −1 / m_given.",
                "latex": ""
            }
        ]
    },
    {
        "id": "ot-elem-05",
        "subject": "math",
        "set": "Orthogonal Trajectories Notes",
        "sources": [
            "Orthogonal Trajectories Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "orthogonal-trajectories",
            "differential-equations"
        ],
        "statement": "How do you call the set of points in a plane that satisfy a given equation, which can bend unlike a straight line?",
        "choices": [
            "Curve",
            "Vector",
            "Ray",
            "Interval"
        ],
        "correctIndex": 0,
        "answer": "A. Curve",
        "explanation": "A curve is the locus (set of points) satisfying an equation; unlike a straight line with constant slope, a curve can bend so its slope depends on x and y.",
        "steps": [
            {
                "label": "Concept",
                "text": "A curve is the locus (set of points) satisfying an equation; unlike a straight line with constant slope, a curve can bend so its slope depends on x and y.",
                "latex": ""
            }
        ]
    },
    {
        "id": "ot-elem-06",
        "subject": "math",
        "set": "Orthogonal Trajectories Notes",
        "sources": [
            "Orthogonal Trajectories Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "orthogonal-trajectories",
            "differential-equations"
        ],
        "statement": "When finding orthogonal trajectories of a family F(x, y, c) = 0, why must the arbitrary constant c be eliminated before taking the negative reciprocal?",
        "choices": [
            "To avoid division by zero",
            "So the slope rule applies to every curve in the family at once",
            "Because constants cannot be differentiated",
            "To convert the equation into polar coordinates"
        ],
        "correctIndex": 1,
        "answer": "B. So the slope rule applies to every curve in the family at once",
        "explanation": "Keeping c ties dy/dx = m to one specific curve. Replacing c with its expression in x and y produces a general slope rule m_given valid for every curve in the family.",
        "steps": [
            {
                "label": "Concept",
                "text": "Keeping c ties dy/dx = m to one specific curve. Replacing c with its expression in x and y produces a general slope rule m_given valid for every curve in the family.",
                "latex": ""
            }
        ]
    },
    {
        "id": "ot-elem-07",
        "subject": "math",
        "set": "Orthogonal Trajectories Notes",
        "sources": [
            "Orthogonal Trajectories Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "orthogonal-trajectories",
            "differential-equations"
        ],
        "statement": "In differential equations, differentiating takes a curve to a slope rule (dy/dx = m), whereas integrating takes a:",
        "choices": [
            "Slope rule back to a family of curves",
            "Slope rule to a single fixed point",
            "Constant to infinity",
            "Tangent line to a secant line"
        ],
        "correctIndex": 0,
        "answer": "A. Slope rule back to a family of curves",
        "explanation": "Differentiation maps a curve to its slope rule dy/dx = m, and integration reverses the direction from the slope rule back to a family of curves (+C).",
        "steps": [
            {
                "label": "Concept",
                "text": "Differentiation maps a curve to its slope rule dy/dx = m, and integration reverses the direction from the slope rule back to a family of curves (+C).",
                "latex": ""
            }
        ]
    },
    {
        "id": "ot-elem-08",
        "subject": "math",
        "set": "Orthogonal Trajectories Notes",
        "sources": [
            "Orthogonal Trajectories Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "orthogonal-trajectories",
            "differential-equations"
        ],
        "statement": "Why does the constant of integration +C appear when integrating a slope rule, and why does it produce a family of curves?",
        "choices": [
            "Because different constants all differentiate to zero, so C stands for any value",
            "Because every integral must equal zero at the origin",
            "Because negative reciprocals always double the constant",
            "Because slopes of curves are always constant"
        ],
        "correctIndex": 0,
        "answer": "A. Because different constants all differentiate to zero, so C stands for any value",
        "explanation": "Since d/dx(C) = 0 for every constant, many curves share the exact same slope rule; +C stands for any constant value, generating an entire family of curves.",
        "steps": [
            {
                "label": "Concept",
                "text": "Since d/dx(C) = 0 for every constant, many curves share the exact same slope rule; +C stands for any constant value, generating an entire family of curves.",
                "latex": ""
            }
        ]
    }
],
    varColors: {
    "dc-slope-rule": {
        "m": "c1",
        "y": "c2",
        "x": "c3"
    },
    "ag-perp-slopes": {
        "m_1": "c1",
        "m_orthogonal": "c2"
    },
    "de-orthogonal-traj": {
        "m_orthogonal": "c2",
        "m_given": "c1"
    },
    "dc-constant": {
        "C": "c1"
    }
},
    breakdowns: {
    "dc-slope-rule": {
        "latex": "\\underbrace{\\frac{dy}{dx}}_{\\text{derivative (slope rule)}} = \\underbrace{m}_{\\text{tangent tilt at }(x,y)}",
        "fallback": "derivative dy/dx = tangent slope m at (x, y)"
    },
    "ag-perp-slopes": {
        "latex": "\\underbrace{m_{\\text{orthogonal}}}_{\\text{90}^\\circ\\text{ slope}} = -\\frac{1}{\\underbrace{m_1}_{\\text{original slope}}}",
        "fallback": "m_orthogonal = negative reciprocal (-1 / m_1) of original slope"
    },
    "de-orthogonal-traj": {
        "latex": "\\underbrace{m_{\\text{orthogonal}}}_{\\text{new slope rule } dy/dx} = -\\frac{1}{\\underbrace{m_{\\text{given}}}_{\\text{family slope without } c}}",
        "fallback": "m_orthogonal = -1 / m_given (after eliminating c from F(x,y,c)=0)"
    },
    "dc-constant": {
        "latex": "\\frac{d}{dx}\\!\\left(\\underbrace{C}_{\\text{flat horizontal line}}\\right) = \\underbrace{0}_{\\text{zero slope}}",
        "fallback": "Derivative of any constant C equals 0 (flat horizontal line)"
    }
},
    notes: {
    "dc-slope-rule": {
        "intuition": "Differentiating takes a curve to its slope rule dy/dx = m, telling you how the curve tilts at every point (x, y). Integrating reverses the process back to a family of curves.",
        "trap": "Unlike a straight line where m is constant, a curve has a slope rule m(x, y) that varies from point to point."
    },
    "ag-perp-slopes": {
        "intuition": "Orthogonal means meeting at a 90° right angle. Flip the entire slope fraction and reverse its sign to get m_orthogonal.",
        "trap": "Flip the whole fraction, not just one term—for example, m_1 = 3y/x flips to m_orthogonal = -x/(3y)."
    },
    "de-orthogonal-traj": {
        "intuition": "Procedure: (1) Differentiate F(x,y,c)=0 to get dy/dx = m. (2) Eliminate c using the original equation so m_given is in x and y only. (3) Set dy/dx = m_orthogonal = -1/m_given. (4) Separate variables and integrate (+C).",
        "trap": "Eliminate the parameter c BEFORE taking the negative reciprocal—keeping c ties the slope to one single curve instead of the whole family."
    },
    "dc-constant": {
        "intuition": "A constant y = C never rises or falls as x changes, so its slope dy/dx is 0 everywhere. Because different constants all differentiate to 0, integrating a slope rule must include +C.",
        "trap": "Do not confuse d/dx(C) = 0 with d/dx(Cx) = C."
    }
},
    examples: {
    "dc-slope-rule": {
        "prompt": "Find the slope m of the curve y = x³ at the point (2, 8).",
        "given": [
            [
                "y",
                "x³"
            ],
            [
                "(x, y)",
                "(2, 8)"
            ]
        ],
        "steps": [
            "m = \\frac{dy}{dx} = 3x^2 \\Big|_{x=2} = 3(2)^2 = 12"
        ],
        "results": [
            {
                "label": "Slope (m)",
                "text": "12"
            }
        ]
    },
    "ag-perp-slopes": {
        "prompt": "A curve has slope m₁ = 3/4 at a point. Find m_orthogonal.",
        "given": [
            [
                "m₁",
                "3/4"
            ]
        ],
        "steps": [
            "m_{\\text{orthogonal}} = -\\frac{1}{3/4} = -\\frac{4}{3}"
        ],
        "results": [
            {
                "label": "m_orthogonal",
                "text": "-4/3"
            }
        ]
    },
    "de-orthogonal-traj": {
        "prompt": "Find the orthogonal trajectories of the family y = cx³.",
        "given": [
            [
                "Family",
                "y = cx³"
            ],
            [
                "m_given",
                "3y / x"
            ]
        ],
        "steps": [
            "m_{\\text{given}} = 3cx^2 = 3\\left(\\frac{y}{x^3}\\right)x^2 = \\frac{3y}{x}",
            "\\frac{dy}{dx} = m_{\\text{orthogonal}} = -\\frac{x}{3y} \\implies 3y\\,dy = -x\\,dx \\implies x^2 + 3y^2 = k^2"
        ],
        "results": [
            {
                "label": "Orthogonal Family",
                "text": "x² + 3y² = k²"
            }
        ]
    },
    "dc-constant": {
        "prompt": "Differentiate y = 15 with respect to x.",
        "given": [
            [
                "y",
                "15 (constant)"
            ]
        ],
        "steps": [
            "\\frac{dy}{dx} = \\frac{d}{dx}(15) = 0"
        ],
        "results": [
            {
                "label": "Derivative",
                "text": "0"
            }
        ]
    }
},
    drills: {
    "dc-slope-rule": {
        "prompt": "\\frac{dy}{dx} = \\boxed{?}",
        "answer": "m",
        "distractors": [
            "-\\frac{1}{m}",
            "0",
            "C"
        ]
    },
    "ag-perp-slopes": {
        "prompt": "m_1 \\cdot m_{\\text{orthogonal}} = \\boxed{?}",
        "answer": "-1",
        "distractors": [
            "1",
            "0",
            "-\\frac{1}{m_1}"
        ]
    },
    "de-orthogonal-traj": {
        "prompt": "m_{\\text{orthogonal}} = -\\frac{1}{\\boxed{?}}",
        "answer": "m_{\\text{given}}",
        "distractors": [
            "-m_{\\text{given}}",
            "c",
            "m_{\\text{orthogonal}}"
        ]
    },
    "dc-constant": {
        "prompt": "\\frac{d}{dx}(C) = \\boxed{?}",
        "answer": "0",
        "distractors": [
            "1",
            "C",
            "Cx"
        ]
    }
},
    diagrams: {
      'dc-slope-rule': (p, h) => {
    const sx = x => 115 + x * 130;
    const sy = y => 335 - y * 28;
    return h.wrap(
      h.axes(115, 335, 80, 525, 45, 360, 'x', 'y') +
      h.curve(x => [x, x * x], 0, 2.95, 55, sx, sy, p.accent, 2.8) +
      `<line x1="${sx(0.55)}" y1="${sy(0.1)}" x2="${sx(2.55)}" y2="${sy(8.1)}" stroke="${p.sage}" stroke-width="2.4"/>` +
      `<polyline points="${sx(1.5)},${sy(2.25)} ${sx(2.2)},${sy(2.25)} ${sx(2.2)},${sy(4.35)}" fill="none" stroke="${p.ochre}" stroke-width="2" stroke-dasharray="5 4"/>` +
      `<circle cx="${sx(1.5)}" cy="${sy(2.25)}" r="6" fill="${p.sage}" stroke="${p.surface}" stroke-width="1.5"/>` +
      h.mono(sx(1.85), sy(2.25) + 18, 'dx', p.ochre, 13) +
      h.mono(sx(2.2) + 10, sy(3.3), 'dy', p.ochre, 13, 'start') +
      h.pill(230, 88, 'dy/dx = m (slope rule)', { fill: p.surface, border: p.sage, color: p.sage })
    );
  },
      'ag-perp-slopes': (p, h) => {
    const cx = 300, cy = 215;
    return h.wrap(
      h.axes(cx, cy, 80, 520, 45, 360, 'x', 'y') +
      `<line x1="145" y1="318" x2="455" y2="112" stroke="${p.accent}" stroke-width="2.8"/>` +
      `<line x1="205" y1="72" x2="395" y2="358" stroke="${p.sage}" stroke-width="2.8"/>` +
      `<polyline points="315,205 325,220 310,230" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>` +
      h.pill(442, 92, 'm₁', { fill: p.surface, border: p.accent, color: p.accent }) +
      h.pill(435, 326, 'm_orthogonal = -1/m₁', { fill: p.surface, border: p.sage, color: p.sage })
    );
  },
      'de-orthogonal-traj': (p, h) => {
    const sx = x => 300 + x * 65;
    const sy = y => 205 - y * 48;
    return h.wrap(
      h.axes(300, 205, 85, 515, 40, 365, 'x', 'y') +
      h.curve(x => [x, 0.5 * x ** 3], -1.8, 1.8, 50, sx, sy, p.accent, 2.2) +
      h.curve(x => [x, -0.5 * x ** 3], -1.8, 1.8, 50, sx, sy, p.accent, 2.2) +
      `<ellipse cx="300" cy="205" rx="145" ry="62" fill="none" stroke="${p.sage}" stroke-width="2.6"/>` +
      `<ellipse cx="300" cy="205" rx="95" ry="40" fill="none" stroke="${p.sage}" stroke-width="2.2"/>` +
      h.pill(165, 68, 'Given: m_given', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
      h.pill(435, 68, 'm_orthogonal = -1/m_given', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
    );
  },
      'dc-constant': (p, h) => {
    const sx = x => 120 + x * 80;
    const sy = y => 315 - y * 45;
    return h.wrap(
      h.axes(120, 315, 80, 520, 55, 355, 'x', 'y') +
      `<line x1="${sx(0)}" y1="${sy(3)}" x2="${sx(4.6)}" y2="${sy(3)}" stroke="${p.accent}" stroke-width="3"/>` +
      h.mono(106, sy(3) + 4, 'C', p.accent, 14, 'end') +
      h.pill(330, sy(3) - 36, 'y = C  →  dy/dx = 0 (zero tilt)', { fill: p.surface, border: p.sage, color: p.sage })
    );
  }
    }
  });
})();
