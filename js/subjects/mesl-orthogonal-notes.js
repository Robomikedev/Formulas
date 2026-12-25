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
}
  });
})();
