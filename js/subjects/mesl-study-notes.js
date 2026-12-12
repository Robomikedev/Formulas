// Study Notes Pack — Calculus (Rates, Optimization, Curvature, Areas, Volumes), Analytic Geometry & Polar Circles
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'math',
    formulas: [
    {
        "id": "dc-opt-gutter",
        "subject": "math",
        "topics": [
            "diff-calc"
        ],
        "category": "2d",
        "measure": "area",
        "title": "Maximum Capacity Rectangular Gutter",
        "latex": "A = x(w - 2x) \\implies x_{\\max} = \\frac{w}{4}",
        "fallbackHtml": "<span class=\"math-var\">A</span><span class=\"math-op\">=</span><span class=\"math-var\">x</span>(<span class=\"math-var\">w</span>&minus;2<span class=\"math-var\">x</span>) &rArr; <span class=\"math-var\">x</span><sub class=\"math-sub\">max</sub><span class=\"math-op\">=</span><span class=\"math-frac\"><span class=\"num\"><span class=\"math-var\">w</span></span><span class=\"den\">4</span></span>",
        "legend": [
            [
                "w",
                "total width of the flat metal strip"
            ],
            [
                "x",
                "height of each turned-up vertical side"
            ],
            [
                "A",
                "cross-sectional area of the open gutter"
            ]
        ]
    },
    {
        "id": "dc-related-tan",
        "subject": "math",
        "topics": [
            "diff-calc"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Related Rates: Tangent of an Angle",
        "latex": "\\frac{d}{dt}(\\tan\\theta) = \\sec^2\\theta\\,\\frac{d\\theta}{dt}",
        "fallbackHtml": "<span class=\"math-frac\"><span class=\"num\"><span class=\"math-var\">d</span></span><span class=\"den\"><span class=\"math-var\">dt</span></span></span>(tan&thinsp;&theta;)<span class=\"math-op\">=</span>sec<sup class=\"math-sup\">2</sup>&thinsp;&theta;&middot;<span class=\"math-frac\"><span class=\"num\"><span class=\"math-var\">d</span>&theta;</span><span class=\"den\"><span class=\"math-var\">dt</span></span></span>",
        "legend": [
            [
                "&theta;",
                "angle changing with time t (in radians)"
            ],
            [
                "d&theta;/dt",
                "angular rate of change (rad/s)"
            ],
            [
                "sec<sup>2</sup>&theta;",
                "1 / cos²θ"
            ]
        ]
    },
    {
        "id": "dc-calc-y2",
        "subject": "math",
        "topics": [
            "diff-calc"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Calculator Method for y'' (Forward Difference)",
        "latex": "y'' \\approx \\frac{B - A}{h},\\quad A = y'(x),\\; B = y'(x + h)",
        "fallbackHtml": "<span class=\"math-var\">y</span>&Prime; &approx; <span class=\"math-frac\"><span class=\"num\"><span class=\"math-var\">B</span>&minus;<span class=\"math-var\">A</span></span><span class=\"den\"><span class=\"math-var\">h</span></span></span>",
        "legend": [
            [
                "A",
                "y'(x) from calculator derivative key"
            ],
            [
                "B",
                "y'(x + 0.00001) stored in memory B"
            ],
            [
                "h",
                "tiny step size (0.00001)"
            ]
        ]
    },
    {
        "id": "dc-second-diff",
        "subject": "math",
        "topics": [
            "diff-calc"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Second-Difference Formula (No Derivative Key)",
        "latex": "f''(x) \\approx \\frac{f(x + h) - 2f(x) + f(x - h)}{h^2}",
        "fallbackHtml": "<span class=\"math-var\">f</span>&Prime;(<span class=\"math-var\">x</span>) &approx; <span class=\"math-frac\"><span class=\"num\"><span class=\"math-var\">f</span>(<span class=\"math-var\">x</span>+<span class=\"math-var\">h</span>)&minus;2<span class=\"math-var\">f</span>(<span class=\"math-var\">x</span>)+<span class=\"math-var\">f</span>(<span class=\"math-var\">x</span>&minus;<span class=\"math-var\">h</span>)</span><span class=\"den\"><span class=\"math-var\">h</span><sup class=\"math-sup\">2</sup></span></span>",
        "legend": [
            [
                "f(x)",
                "function value at the target point"
            ],
            [
                "h",
                "small step size (use h ≈ 0.01)"
            ]
        ]
    },
    {
        "id": "ic-parabola-chord",
        "subject": "math",
        "topics": [
            "int-calc-de"
        ],
        "category": "2d",
        "measure": "area",
        "title": "Area of Parabola Cut by a Chord",
        "latex": "A = \\frac{|a|(x_2 - x_1)^3}{6}",
        "fallbackHtml": "<span class=\"math-var\">A</span><span class=\"math-op\">=</span><span class=\"math-frac\"><span class=\"num\">|<span class=\"math-var\">a</span>|(<span class=\"math-var\">x</span><sub class=\"math-sub\">2</sub>&minus;<span class=\"math-var\">x</span><sub class=\"math-sub\">1</sub>)<sup class=\"math-sup\">3</sup></span><span class=\"den\">6</span></span>",
        "legend": [
            [
                "a",
                "leading x² coefficient of the parabola y = ax² + bx + c"
            ],
            [
                "x<sub>1</sub>, x<sub>2</sub>",
                "x-coordinates where the chord intersects the parabola"
            ]
        ]
    },
    {
        "id": "ag-polar-circle-pole",
        "subject": "math",
        "topics": [
            "analytic-geom"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Polar Circle Centered at the Pole",
        "latex": "r = a",
        "fallbackHtml": "<span class=\"math-var\">r</span><span class=\"math-op\">=</span><span class=\"math-var\">a</span>",
        "legend": [
            [
                "r",
                "distance from the pole to any point on the circle"
            ],
            [
                "a",
                "constant radius of the circle"
            ]
        ]
    },
    {
        "id": "ag-polar-circle-cos",
        "subject": "math",
        "topics": [
            "analytic-geom"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Polar Circle Touching Pole (Horizontal Axis)",
        "latex": "r = \\pm 2a\\cos\\theta",
        "fallbackHtml": "<span class=\"math-var\">r</span><span class=\"math-op\">=</span>&plusmn;2<span class=\"math-var\">a</span>&thinsp;cos&thinsp;&theta;",
        "legend": [
            [
                "2a",
                "diameter of the circle (radius = a)"
            ],
            [
                "+2a cos &theta;",
                "center right of pole at (a, 0)"
            ],
            [
                "−2a cos &theta;",
                "center left of pole at (a, π)"
            ]
        ]
    },
    {
        "id": "ag-polar-circle-sin",
        "subject": "math",
        "topics": [
            "analytic-geom"
        ],
        "category": "2d",
        "measure": "other",
        "title": "Polar Circle Touching Pole (Vertical Axis)",
        "latex": "r = \\pm 2a\\sin\\theta",
        "fallbackHtml": "<span class=\"math-var\">r</span><span class=\"math-op\">=</span>&plusmn;2<span class=\"math-var\">a</span>&thinsp;sin&thinsp;&theta;",
        "legend": [
            [
                "2a",
                "diameter of the circle (radius = a)"
            ],
            [
                "+2a sin &theta;",
                "center above pole at (a, π/2)"
            ],
            [
                "−2a sin &theta;",
                "center below pole at (a, 3π/2)"
            ]
        ]
    }
],
    problems: [
    {
        "id": "sn-elem-01",
        "subject": "math",
        "set": "Calculus & Analytic Geometry Notes",
        "sources": [
            "Calculus & Analytic Geometry Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "calculus",
            "analytic-geometry",
            "polar"
        ],
        "statement": "When a calculus word problem asks for \"how fast,\" \"speed,\" or \"at that instant,\" what should you do to the function f(t)?",
        "choices": [
            "Differentiate first to get f'(t), then substitute the value of t",
            "Substitute t directly into f(t) without differentiating",
            "Integrate f(t) and divide by t",
            "Set f(t) equal to zero"
        ],
        "correctIndex": 0,
        "answer": "A. Differentiate first to get f'(t), then substitute the value of t",
        "explanation": "Substituting into f(t) gives the value; differentiating first and substituting into f'(t) gives the instantaneous rate. A negative rate means the quantity is decreasing.",
        "steps": [
            {
                "label": "Concept",
                "text": "Substituting into f(t) gives the value; differentiating first and substituting into f'(t) gives the instantaneous rate. A negative rate means the quantity is decreasing.",
                "latex": ""
            }
        ]
    },
    {
        "id": "sn-elem-02",
        "subject": "math",
        "set": "Calculus & Analytic Geometry Notes",
        "sources": [
            "Calculus & Analytic Geometry Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "calculus",
            "analytic-geometry",
            "polar"
        ],
        "statement": "In closest-point optimization problems, why is it standard to minimize d² instead of the distance d?",
        "choices": [
            "It eliminates the square root while keeping the exact same minimum point",
            "Because d² is always equal to zero at the minimum",
            "Because the distance formula is only valid when squared",
            "It doubles the answer so no division is needed"
        ],
        "correctIndex": 0,
        "answer": "A. It eliminates the square root while keeping the exact same minimum point",
        "explanation": "Since d ≥ 0, d² reaches its minimum at the exact same x-value as d, letting you differentiate a clean polynomial without a radical.",
        "steps": [
            {
                "label": "Concept",
                "text": "Since d ≥ 0, d² reaches its minimum at the exact same x-value as d, letting you differentiate a clean polynomial without a radical.",
                "latex": ""
            }
        ]
    },
    {
        "id": "sn-elem-03",
        "subject": "math",
        "set": "Calculus & Analytic Geometry Notes",
        "sources": [
            "Calculus & Analytic Geometry Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "calculus",
            "analytic-geometry",
            "polar"
        ],
        "statement": "In the radius of curvature formula R = [1 + (y')²]^(3/2) / |y''|, what does the sign of y'' tell you?",
        "choices": [
            "Which way the curve bends (concavity), while |y''| keeps the radius positive",
            "Whether the circle lies to the left or right of the y-axis",
            "Whether the radius of curvature is positive or negative",
            "The slope of the tangent line at that point"
        ],
        "correctIndex": 0,
        "answer": "A. Which way the curve bends (concavity), while |y''| keeps the radius positive",
        "explanation": "A geometric radius cannot be negative, so the formula uses |y''|. The sign of y'' only indicates upward (+) or downward (−) bending.",
        "steps": [
            {
                "label": "Concept",
                "text": "A geometric radius cannot be negative, so the formula uses |y''|. The sign of y'' only indicates upward (+) or downward (−) bending.",
                "latex": ""
            }
        ]
    },
    {
        "id": "sn-elem-04",
        "subject": "math",
        "set": "Calculus & Analytic Geometry Notes",
        "sources": [
            "Calculus & Analytic Geometry Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "calculus",
            "analytic-geometry",
            "polar"
        ],
        "statement": "What is always true about any diameter of an ellipse?",
        "choices": [
            "It passes through the center and cannot be shorter than the minor axis",
            "It passes through both foci and is always shorter than the minor axis",
            "It is always tangent to the ellipse at the major vertex",
            "It is always parallel to the directrix"
        ],
        "correctIndex": 0,
        "answer": "A. It passes through the center and cannot be shorter than the minor axis",
        "explanation": "Every diameter of an ellipse passes through center (h, k). Its length lies between the minor axis (2b) and the major axis (2a), so it can never be shorter than the minor axis.",
        "steps": [
            {
                "label": "Concept",
                "text": "Every diameter of an ellipse passes through center (h, k). Its length lies between the minor axis (2b) and the major axis (2a), so it can never be shorter than the minor axis.",
                "latex": ""
            }
        ]
    },
    {
        "id": "sn-elem-05",
        "subject": "math",
        "set": "Calculus & Analytic Geometry Notes",
        "sources": [
            "Calculus & Analytic Geometry Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "calculus",
            "analytic-geometry",
            "polar"
        ],
        "statement": "In a polar circle equation touching the pole such as r = 2a cos θ, what does r represent?",
        "choices": [
            "The distance from the pole to a point on the circle (not the circle's radius)",
            "The constant radius of the circle measured from its center",
            "The distance from the center to the x-axis",
            "The arc length from θ = 0 to θ"
        ],
        "correctIndex": 0,
        "answer": "A. The distance from the pole to a point on the circle (not the circle's radius)",
        "explanation": "r is always the distance from the pole to the circle. Plugging in the center's own angle (θ = 0) gives the full diameter 2a, not the radius a, because the center itself is not on the circle.",
        "steps": [
            {
                "label": "Concept",
                "text": "r is always the distance from the pole to the circle. Plugging in the center's own angle (θ = 0) gives the full diameter 2a, not the radius a, because the center itself is not on the circle.",
                "latex": ""
            }
        ]
    },
    {
        "id": "sn-elem-06",
        "subject": "math",
        "set": "Calculus & Analytic Geometry Notes",
        "sources": [
            "Calculus & Analytic Geometry Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "calculus",
            "analytic-geometry",
            "polar"
        ],
        "statement": "For a polar circle of radius a touching the pole, when does the circle touch the pole, and what do cos vs. sin indicate?",
        "choices": [
            "Touches pole when center-to-pole distance equals a; cos = horizontal axis, sin = vertical axis",
            "Touches pole when center-to-pole distance equals 2a; cos = vertical axis, sin = horizontal axis",
            "Touches pole only at θ = 45°; cos and sin give the quadrant",
            "Touches pole when a = 0; cos and sin give the eccentricity"
        ],
        "correctIndex": 0,
        "answer": "A. Touches pole when center-to-pole distance equals a; cos = horizontal axis, sin = vertical axis",
        "explanation": "A circle touches the pole when its center is distance a from the pole. cos puts the center on the horizontal axis, sin on the vertical axis, and a minus sign puts it on the negative side.",
        "steps": [
            {
                "label": "Concept",
                "text": "A circle touches the pole when its center is distance a from the pole. cos puts the center on the horizontal axis, sin on the vertical axis, and a minus sign puts it on the negative side.",
                "latex": ""
            }
        ]
    },
    {
        "id": "sn-elem-07",
        "subject": "math",
        "set": "Calculus & Analytic Geometry Notes",
        "sources": [
            "Calculus & Analytic Geometry Notes"
        ],
        "topics": [
            "Elements"
        ],
        "tags": [
            "elements",
            "calculus",
            "analytic-geometry",
            "polar"
        ],
        "statement": "When finding a volume of revolution about the y-axis using disks or washers, how should you set up the integral?",
        "choices": [
            "Integrate with respect to y using x as the radius",
            "Integrate with respect to x using y as the radius",
            "Always double the x-axis integral without changing variables",
            "Replace π with 2π and keep R = y"
        ],
        "correctIndex": 0,
        "answer": "A. Integrate with respect to y using x as the radius",
        "explanation": "Revolving about the y-axis with disks/washers slices horizontally, so you integrate in dy with horizontal radius x (and split the integral wherever the boundary formula changes).",
        "steps": [
            {
                "label": "Concept",
                "text": "Revolving about the y-axis with disks/washers slices horizontally, so you integrate in dy with horizontal radius x (and split the integral wherever the boundary formula changes).",
                "latex": ""
            }
        ]
    }
],
    varColors: {
    "dc-opt-gutter": {
        "x": "c1",
        "w": "c2",
        "A": "c4"
    },
    "dc-related-tan": {
        "θ": "c1",
        "t": "c2"
    },
    "dc-calc-y2": {
        "A": "c1",
        "B": "c2",
        "h": "c4"
    },
    "dc-second-diff": {
        "f": "c1",
        "h": "c2",
        "x": "c3"
    },
    "ic-parabola-chord": {
        "a": "c1",
        "x_1": "c2",
        "x_2": "c2"
    },
    "ag-polar-circle-pole": {
        "r": "c1",
        "a": "c2"
    },
    "ag-polar-circle-cos": {
        "a": "c1",
        "θ": "c4",
        "r": "c2"
    },
    "ag-polar-circle-sin": {
        "a": "c1",
        "θ": "c4",
        "r": "c2"
    }
},
    breakdowns: {
    "dc-opt-gutter": {
        "latex": "A'(x) = \\underbrace{w - 4x}_{= 0} \\implies \\underbrace{x = \\frac{w}{4}}_{\\text{side}},\\quad \\underbrace{w - 2x = \\frac{w}{2}}_{\\text{base}}",
        "fallback": "Setting dA/dx = w - 4x = 0 gives side x = w/4 and base = w/2"
    },
    "dc-related-tan": {
        "latex": "\\underbrace{\\sec^2\\theta}_{1/\\cos^2\\theta} \\times \\underbrace{\\frac{d\\theta}{dt}}_{\\text{chain rule factor}}",
        "fallback": "(1 / cos²θ) × (dθ/dt) via chain rule"
    },
    "dc-calc-y2": {
        "latex": "C = \\frac{\\overbrace{B}^{y'(x+0.00001)} - \\overbrace{A}^{y'(x)}}{0.00001} \\implies R = \\frac{(1 + A^2)^{3/2}}{|C|}",
        "fallback": "Store A = y'(x), B = y'(x+0.00001), subtract C = (B - A)/0.00001"
    },
    "dc-second-diff": {
        "latex": "\\frac{\\overbrace{[f(x+h)-f(x)]}^{\\text{right step}} - \\overbrace{[f(x)-f(x-h)]}^{\\text{left step}}}{h^2}",
        "fallback": "Change between right slope and left slope divided by h"
    },
    "ic-parabola-chord": {
        "latex": "\\frac{|a|}{6}\\underbrace{(x_2 - x_1)^3}_{(\\Delta x)^3}",
        "fallback": "(|a| / 6) × (x₂ − x₁)³ — skips finding the chord equation completely"
    },
    "ag-polar-circle-pole": {
        "latex": "x^2 + y^2 = a^2 \\iff r^2 = a^2 \\iff r = a",
        "fallback": "Every angle θ has the exact same distance r = a from the pole"
    },
    "ag-polar-circle-cos": {
        "latex": "r = \\underbrace{\\pm}_{\\text{right }(+)\\;/\\;\\text{left }(-)} \\underbrace{2a}_{\\text{diameter}} \\underbrace{\\cos\\theta}_{\\text{horizontal axis}}",
        "fallback": "Sign gives right/left, 2a is diameter, cos means horizontal axis"
    },
    "ag-polar-circle-sin": {
        "latex": "r = \\underbrace{\\pm}_{\\text{up }(+)\\;/\\;\\text{down }(-)} \\underbrace{2a}_{\\text{diameter}} \\underbrace{\\sin\\theta}_{\\text{vertical axis}}",
        "fallback": "Sign gives up/down, 2a is diameter, sin means vertical axis"
    }
},
    notes: {
    "dc-opt-gutter": {
        "intuition": "Turning up both edges by x leaves a base of (w − 2x). Maximum area always puts half the metal in the base (w/2) and one quarter in each wall (w/4).",
        "trap": "Subtract 2x from the strip width (one x for each wall), not just a single x."
    },
    "dc-related-tan": {
        "intuition": "Pick a right-triangle relation such as tan θ = h/a and differentiate both sides with respect to t. Use sec²θ = 1/cos²θ to evaluate quickly; the sign tells whether the quantity grows or shrinks.",
        "trap": "The derivative of tan θ is sec²θ (squared!), not sec θ—and always keep dθ/dt in radians per unit time."
    },
    "dc-calc-y2": {
        "intuition": "Compute y' at x (store in A) and again at x + 0.00001 (store in B), then C = (B − A)/0.00001 gives y'' directly for radius of curvature R = (1 + A²)^(3/2) / |C|.",
        "trap": "Always SUBTRACT (B − A). If y'' comes out absurdly huge, you probably pressed + instead of −."
    },
    "dc-second-diff": {
        "intuition": "When your calculator has no derivative key, evaluate f at x − h, x, and x + h using h ≈ 0.01 to approximate f''(x) accurately.",
        "trap": "Use h ≈ 0.01 (not 0.00001) because dividing by h² amplifies floating-point rounding error when h is too tiny."
    },
    "ic-parabola-chord": {
        "intuition": "Whenever a straight line cuts a parabola y = ax² + bx + c between x₁ and x₂, the enclosed area depends only on |a| and the horizontal span (x₂ − x₁). Works for x = ay² + by + c too using (y₂ − y₁)³!",
        "trap": "Use the absolute value |a| so area stays positive, and remember to cube the span (x₂ − x₁), not square it."
    },
    "ag-polar-circle-pole": {
        "intuition": "Because every point on a circle centered at the pole is distance a away regardless of angle θ, the equation needs no trig function at all.",
        "trap": "Only circles centered AT the pole have equation r = a; shifted circles touching the pole use 2a cos θ or 2a sin θ."
    },
    "ag-polar-circle-cos": {
        "intuition": "A circle touches the pole whenever the distance from the pole to its center equals its radius a. The coefficient is always the diameter 2a.",
        "trap": "r is distance from the pole—NOT the circle's radius! Plugging the center's angle (0 or π) gives diameter 2a, not a, because the center is not on the circle."
    },
    "ag-polar-circle-sin": {
        "intuition": "sin places the circle's center on the vertical axis (π/2 for + and 3π/2 for −), with diameter 2a spanning straight out from the pole.",
        "trap": "At θ = π/2, r = 2a gives the top edge of the circle, not the center (the center is at distance a, inside the circle)."
    }
},
    examples: {
    "dc-opt-gutter": {
        "prompt": "A 16-in metal strip is folded into a rectangular gutter. Find the optimal wall height x.",
        "given": [
            [
                "w",
                "16 in"
            ]
        ],
        "steps": [
            "x_{\\max} = \\frac{16}{4} = 4\\text{ in},\\qquad A_{\\max} = 4(16 - 8) = 32\\text{ in}^2"
        ],
        "results": [
            {
                "label": "Wall height (x)",
                "text": "4 in"
            },
            {
                "label": "Max Area",
                "text": "32 in²"
            }
        ]
    },
    "dc-related-tan": {
        "prompt": "A light 20 ft from a wall rotates at 2π rad/s. Find dx/dt when θ = 0.",
        "given": [
            [
                "x",
                "20 tan θ"
            ],
            [
                "dθ/dt",
                "2π rad/s"
            ],
            [
                "θ",
                "0"
            ]
        ],
        "steps": [
            "\\frac{dx}{dt} = 20\\sec^2(0)\\,(2\\pi) = 20(1)(2\\pi) = 40\\pi\\text{ ft/s}"
        ],
        "results": [
            {
                "label": "dx/dt",
                "text": "40π ft/s"
            }
        ]
    },
    "dc-calc-y2": {
        "prompt": "Find y'' of y = x³ at x = 1 using h = 0.00001.",
        "given": [
            [
                "A = y'(1)",
                "3"
            ],
            [
                "B = y'(1.00001)",
                "3.00006"
            ]
        ],
        "steps": [
            "y'' \\approx \\frac{3.00006 - 3}{0.00001} = 6"
        ],
        "results": [
            {
                "label": "y''(1)",
                "text": "6"
            }
        ]
    },
    "dc-second-diff": {
        "prompt": "Approximate f''(2) for f(x) = x² using h = 0.01.",
        "given": [
            [
                "f(2.01)",
                "4.0401"
            ],
            [
                "f(2)",
                "4"
            ],
            [
                "f(1.99)",
                "3.9601"
            ]
        ],
        "steps": [
            "f''(2) \\approx \\frac{4.0401 - 2(4) + 3.9601}{(0.01)^2} = \\frac{0.0002}{0.0001} = 2"
        ],
        "results": [
            {
                "label": "f''(2)",
                "text": "2"
            }
        ]
    },
    "ic-parabola-chord": {
        "prompt": "Find area between y = 5 + 2x − x² and the chord from (−2, −3) to (3, 2).",
        "given": [
            [
                "|a|",
                "|-1| = 1"
            ],
            [
                "x₁",
                "−2"
            ],
            [
                "x₂",
                "3"
            ]
        ],
        "steps": [
            "A = \\frac{1 \\cdot (3 - (-2))^3}{6} = \\frac{5^3}{6} = \\frac{125}{6}"
        ],
        "results": [
            {
                "label": "Area (A)",
                "text": "125/6"
            }
        ]
    },
    "ag-polar-circle-pole": {
        "prompt": "Find the polar equation of the circle centered at the pole passing through (2, 2).",
        "given": [
            [
                "Point",
                "(2, 2)"
            ]
        ],
        "steps": [
            "r = a = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}"
        ],
        "results": [
            {
                "label": "Polar Equation",
                "text": "r = 2√2"
            }
        ]
    },
    "ag-polar-circle-cos": {
        "prompt": "Polar circle with radius a = 3/2 and center at (3/2, π).",
        "given": [
            [
                "a",
                "3/2"
            ],
            [
                "Center",
                "(3/2, π) — left of pole"
            ]
        ],
        "steps": [
            "r = -2\\!\\left(\\frac{3}{2}\\right)\\cos\\theta = -3\\cos\\theta \\implies r + 3\\cos\\theta = 0"
        ],
        "results": [
            {
                "label": "Equation",
                "text": "r + 3 cos θ = 0"
            }
        ]
    },
    "ag-polar-circle-sin": {
        "prompt": "Find the polar equation of a circle of radius 4 touching the pole with center below the pole.",
        "given": [
            [
                "a",
                "4"
            ],
            [
                "Center",
                "(4, 3π/2) — below pole"
            ]
        ],
        "steps": [
            "r = -2(4)\\sin\\theta = -8\\sin\\theta"
        ],
        "results": [
            {
                "label": "Equation",
                "text": "r = −8 sin θ"
            }
        ]
    }
},
    drills: {
    "dc-opt-gutter": {
        "prompt": "A = x(w - 2x) \\text{ is largest at } x = \\boxed{?}",
        "answer": "\\frac{w}{4}",
        "distractors": [
            "\\frac{w}{2}",
            "\\frac{w}{6}",
            "\\frac{w}{3}"
        ]
    },
    "dc-related-tan": {
        "prompt": "\\frac{d}{dt}(\\tan\\theta) = \\boxed{?}\\,\\frac{d\\theta}{dt}",
        "answer": "\\sec^2\\theta",
        "distractors": [
            "\\sec\\theta",
            "\\csc^2\\theta",
            "\\sec\\theta\\tan\\theta"
        ]
    },
    "dc-calc-y2": {
        "prompt": "y'' \\approx \\frac{\\boxed{?}}{0.00001}\\quad (A = y'(x),\\; B = y'(x+0.00001))",
        "answer": "B - A",
        "distractors": [
            "B + A",
            "A + B",
            "B \\cdot A"
        ]
    },
    "dc-second-diff": {
        "prompt": "f''(x) \\approx \\frac{f(x+h) - \\boxed{?}\\,f(x) + f(x-h)}{h^2}",
        "answer": "2",
        "distractors": [
            "1",
            "4",
            "h"
        ]
    },
    "ic-parabola-chord": {
        "prompt": "\\text{Parabola cut by chord: } A = \\frac{|a|(x_2 - x_1)^3}{\\boxed{?}}",
        "answer": "6",
        "distractors": [
            "3",
            "2",
            "4"
        ]
    },
    "ag-polar-circle-pole": {
        "prompt": "\\text{Circle of radius } a \\text{ centered at the pole: } r = \\boxed{?}",
        "answer": "a",
        "distractors": [
            "2a",
            "2a\\cos\\theta",
            "a\\sin\\theta"
        ]
    },
    "ag-polar-circle-cos": {
        "prompt": "\\text{Touches pole, center left (radius } a\\text{): } r = \\boxed{?}",
        "answer": "-2a\\cos\\theta",
        "distractors": [
            "2a\\cos\\theta",
            "-2a\\sin\\theta",
            "-a\\cos\\theta"
        ]
    },
    "ag-polar-circle-sin": {
        "prompt": "\\text{Touches pole, center up (radius } a\\text{): } r = \\boxed{?}",
        "answer": "2a\\sin\\theta",
        "distractors": [
            "2a\\cos\\theta",
            "-2a\\sin\\theta",
            "a\\sin\\theta"
        ]
    }
}
  });
})();
