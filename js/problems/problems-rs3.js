// Math Refresher Set 3 — 44 Computational Problems + 49 Unique Elements (7 exact intra-set repeats #86-#92 omitted)
if (window.FormulaRegistry) {
  window.FormulaRegistry.registerProblems([
  {
    "id": "rs3-01",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "vectors",
      "direction-cosine",
      "3d-geometry"
    ],
    "title": "#1",
    "statement": "Using direction cosine, find the value of z in the vector (3, -1, z) if the angle between the vector and z-axis is 38.33 degrees.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 3,
    "answer": "D. 4",
    "given": [
      "v = (3",
      "-1",
      "z)",
      "gamma = 38.33 deg"
    ],
    "steps": [
      "Direction Cosine: Relate z-component to vector magnitude. -> \\cos 38.33^\\circ = \\frac{z}{\\sqrt{3^2 + (-1)^2 + z^2}} = \\frac{z}{\\sqrt{10 + z^2}}",
      "Square & Solve: Square both sides and solve for z. -> 0.6154(10 + z^2) = z^2 \\implies 0.3846z^2 = 6.154 \\implies z = 4"
    ]
  },
  {
    "id": "rs3-02",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Trigonometry"
    ],
    "tags": [
      "tangent",
      "period",
      "trig-graph"
    ],
    "title": "#2",
    "statement": "In the curve y = tan 4x, what is its period",
    "choices": [
      "1",
      "π/4",
      "π/2",
      "undefined"
    ],
    "correctIndex": 1,
    "answer": "B. π/4",
    "given": [
      "y = tan 4x"
    ],
    "steps": [
      "Tangent Period: The base period of tan(bx) is π/|b|. -> T = \\frac{\\pi}{4}"
    ]
  },
  {
    "id": "rs3-03",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "optimization",
      "maxima",
      "derivatives"
    ],
    "title": "#3",
    "statement": "What number will be greater than its square by the maximum amount?",
    "choices": [
      "π/3",
      "1/3",
      "½",
      "undefined"
    ],
    "correctIndex": 2,
    "answer": "C. ½",
    "given": [
      "f(x) = x - x^2"
    ],
    "steps": [
      "Objective Function: Maximize the difference between a number x and its square. -> f(x) = x - x^2",
      "Differentiate: Set the first derivative to zero. -> f'(x) = 1 - 2x = 0 \\implies x = \\frac{1}{2}"
    ]
  },
  {
    "id": "rs3-04",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "parabola",
      "vertex",
      "conics"
    ],
    "title": "#4",
    "statement": "The parabola x² – 4x - 4y + 4 = 0 opens ________ and has a vertex of _____.",
    "choices": [
      "Upward, (2, 0)",
      "Downward, (1, -1)",
      "Left, (3, 3)",
      "Right, (-2, 3)"
    ],
    "correctIndex": 0,
    "answer": "A. Upward, (2, 0)",
    "given": [
      "x^2 - 4x - 4y + 4 = 0"
    ],
    "steps": [
      "Complete the Square: Rewrite in standard vertex form. -> (x - 2)^2 = 4(y - 0)",
      "Identify Opening & Vertex: Positive 4a = 4 with squared x means opening upward. -> \\text{Upward},\\; V(2, 0)"
    ]
  },
  {
    "id": "rs3-05",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "centroid",
      "volume-of-revolution",
      "parabola"
    ],
    "title": "#5",
    "statement": "Find the centroid along the y-axis of the solid formed by revolving about the y-axis the area in the first quadrant bounded by the parabola (y squared) = 4x and the lines y = 0 and x = 1.",
    "choices": [
      "3/5",
      "2/7",
      "3/5",
      "5/6"
    ],
    "correctIndex": 3,
    "answer": "D. 5/6",
    "given": [
      "y^2 = 4x",
      "y = 0",
      "x = 1 (Q1)",
      "revolved about y-axis"
    ],
    "steps": [
      "Volume (Washer Method): Limits are y = 0 to y = 2 (at x = 1); inner radius x = y^2/4. -> V = \\pi\\int_0^2 \\left(1 - \\frac{y^4}{16}\\right)dy = \\pi\\left[y - \\frac{y^5}{80}\\right]_0^2 = \\frac{8\\pi}{5}",
      "First Moment: Integrate y·dV from y = 0 to 2. -> M_{xz} = \\pi\\int_0^2 y\\left(1 - \\frac{y^4}{16}\\right)dy = \\pi\\left[\\frac{y^2}{2} - \\frac{y^6}{96}\\right]_0^2 = \\frac{4\\pi}{3}",
      "Centroid: Divide moment by volume. -> \\bar{y} = \\frac{4\\pi/3}{8\\pi/5} = \\frac{5}{6}"
    ]
  },
  {
    "id": "rs3-06",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "angle-bisector",
      "lines"
    ],
    "title": "#6",
    "statement": "Find the equation of the bisector of the pair of acute angles formed by the lines 4x + 2y = 9 and 2x – y = 8.",
    "choices": [
      "4x – 13 = 0",
      "x = 25/8",
      "7x – 17 = 0",
      "x = 15/4"
    ],
    "correctIndex": 1,
    "answer": "B. x = 25/8",
    "given": [
      "4x + 2y - 9 = 0",
      "2x - y - 8 = 0"
    ],
    "steps": [
      "Normalize Both Lines: Use √20 = 2√5 to simplify. -> \\frac{4x + 2y - 9}{2\\sqrt{5}} = \\pm\\frac{2x - y - 8}{\\sqrt{5}}",
      "Acute Bisector: Slopes m = -2 and m = +2 are symmetric around a vertical line, so the negative sign yields the acute bisector. -> 4x + 2y - 9 = -(4x - 2y - 16) \\implies 8x = 25 \\implies x = \\frac{25}{8}"
    ]
  },
  {
    "id": "rs3-07",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "related-rates",
      "kite",
      "trigonometry"
    ],
    "title": "#7",
    "statement": "A kite is flying 100 feet above the ground, moving in a strictly horizontal direction at a rate of 10 ft/s. How fast is the angle between the string and the horizontal changing when there is 300 ft of string out?",
    "choices": [
      "-0.0111",
      "-0.0222",
      "-0.0333",
      "-0.0444"
    ],
    "correctIndex": 0,
    "answer": "A. -0.0111",
    "given": [
      "h = 100 ft",
      "dx/dt = 10 ft/s",
      "s = 300 ft"
    ],
    "steps": [
      "Differentiate: Relate horizontal speed to angular rate. -> -\\csc^2\\theta\\frac{d\\theta}{dt} = \\frac{1}{100}\\frac{dx}{dt}",
      "Substitute: At s = 300 ft, sin θ = 100/300 = 1/3 so csc²θ = 9. -> \\frac{d\\theta}{dt} = -\\frac{10}{100(9)} = -\\frac{1}{90} \\approx -0.0111\\text{ rad/s}"
    ]
  },
  {
    "id": "rs3-08",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Trigonometry"
    ],
    "tags": [
      "cosine",
      "period",
      "frequency"
    ],
    "title": "#8",
    "statement": "An Aboitiz power plant uses a Synchronous Generator with AC output of y = 4 cosfx. If f is frequency, find f if the period is 10 sec.",
    "choices": [
      "π/2",
      "π/3",
      "π/4",
      "π/5"
    ],
    "correctIndex": 3,
    "answer": "D. π/5",
    "given": [
      "y = 4 cos(fx)",
      "T = 10 s"
    ],
    "steps": [
      "Solve for f: Set period equal to 10 s. -> 10 = \\frac{2\\pi}{f} \\implies f = \\frac{2\\pi}{10} = \\frac{\\pi}{5}"
    ]
  },
  {
    "id": "rs3-09",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "polar-coordinates",
      "rectangular-coordinates"
    ],
    "title": "#9",
    "statement": "Find the rectangular coordinates of [3 (square root of 2), 60 deg]",
    "choices": [
      "(1, 1)",
      "(2.45, 2.98)",
      "(2.12, 3.67)",
      "All of these"
    ],
    "correctIndex": 2,
    "answer": "C. (2.12, 3.67)",
    "given": [
      "r = 3√2",
      "θ = 60 deg"
    ],
    "steps": [
      "Compute x and y: Convert polar (r, θ) to Cartesian (x, y). -> x = 3\\sqrt{2}\\cos 60^\\circ = 2.12,\\quad y = 3\\sqrt{2}\\sin 60^\\circ = 3.67"
    ]
  },
  {
    "id": "rs3-10",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "area-between-curves",
      "parabola",
      "integration"
    ],
    "title": "#10",
    "statement": "Find the area bounded by the parabola y = 5 + 2x – x² and joining the chord joining (-2, -3) and (3, 2).",
    "choices": [
      "125/6",
      "1325/6",
      "145/6",
      "155/6"
    ],
    "correctIndex": 0,
    "answer": "A. 125/6",
    "given": [
      "y = 5 + 2x - x^2",
      "chord (-2",
      "-3) to (3",
      "2)"
    ],
    "steps": [
      "Chord Equation: Slope is (2 - (-3))/(3 - (-2)) = 1, giving y = x - 1. -> y_{\\text{top}} - y_{\\text{bot}} = (5 + 2x - x^2) - (x - 1) = 6 + x - x^2",
      "Integrate: Evaluate definite integral from x = -2 to x = 3. -> A = \\int_{-2}^3 (6 + x - x^2)\\,dx = \\frac{(3 - (-2))^3}{6} = \\frac{125}{6}"
    ]
  },
  {
    "id": "rs3-11",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "polar-equation",
      "circle"
    ],
    "title": "#11",
    "statement": "What is the polar equation of the circle with the given radius a = 3/2 and with center in polar coordinates (3/2, π)?",
    "choices": [
      "r = 5 cosθ",
      "r - 3 sinθ = 0",
      "r = 2 sinθ",
      "r + 3 cosθ = 0"
    ],
    "correctIndex": 3,
    "answer": "D. r + 3 cosθ = 0",
    "given": [
      "a = 3/2",
      "center at (3/2",
      "π)"
    ],
    "steps": [
      "Polar Circle Passing Through Pole: Center lies on the negative polar axis (α = π). -> r = 2\\left(\\frac{3}{2}\\right)\\cos(\\theta - \\pi) = -3\\cos\\theta",
      "Rearrange: Move all terms to the left side. -> r + 3\\cos\\theta = 0"
    ]
  },
  {
    "id": "rs3-12",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Physics & EE"
    ],
    "tags": [
      "kinematics",
      "integration",
      "deceleration"
    ],
    "title": "#12",
    "statement": "Find how far an airplane will move in landing, if in t seconds after touching the ground its speed in feet per second is given by the equation v = 144 – 18t.",
    "choices": [
      "955 ft",
      "576 ft",
      "240 ft",
      "482 ft"
    ],
    "correctIndex": 1,
    "answer": "B. 576 ft",
    "given": [
      "v(t) = 144 - 18t"
    ],
    "steps": [
      "Stopping Time: Set velocity to zero. -> 144 - 18t = 0 \\implies t = 8\\text{ s}",
      "Landing Distance: Integrate velocity from t = 0 to t = 8 s. -> s = \\int_0^8 (144 - 18t)\\,dt = \\left[144t - 9t^2\\right]_0^8 = 576\\text{ ft}"
    ]
  },
  {
    "id": "rs3-13",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Algebra"
    ],
    "tags": [
      "linear-function",
      "slope-intercept"
    ],
    "title": "#13",
    "statement": "A linear function has a slope of 3 and has f(2) = 10. Find the y-intercept of the function.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 3,
    "answer": "D. 4",
    "given": [
      "m = 3",
      "f(2) = 10"
    ],
    "steps": [
      "Solve for b: Substitute x = 2 and f(2) = 10. -> 10 = 3(2) + b \\implies b = 4"
    ]
  },
  {
    "id": "rs3-14",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "radius-of-curvature",
      "derivatives"
    ],
    "title": "#14",
    "statement": "Find the radius of curvature for the curve 3y = x³ at (1, 1/3)",
    "choices": [
      "1.014",
      "1.214",
      "1.414",
      "1.614"
    ],
    "correctIndex": 2,
    "answer": "C. 1.414",
    "given": [
      "y = x^3 / 3 at (1",
      "1/3)"
    ],
    "steps": [
      "Derivatives at x = 1: Compute first and second derivatives. -> y' = x^2 = 1,\\quad y'' = 2x = 2",
      "Radius of Curvature: Substitute into curvature formula. -> \\rho = \\frac{(1 + 1^2)^{3/2}}{|2|} = \\frac{2\\sqrt{2}}{2} = \\sqrt{2} \\approx 1.414"
    ]
  },
  {
    "id": "rs3-15",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "differentials",
      "approximation",
      "parabola"
    ],
    "title": "#15",
    "statement": "A point moves along a parabola y^2 = 3x. Find the approximate change in its distance from the origin as its x coordinate changes from 1 to 1.1.",
    "choices": [
      "0.175",
      "0.325",
      "0.231",
      "0.125"
    ],
    "correctIndex": 3,
    "answer": "D. 0.125",
    "given": [
      "y^2 = 3x",
      "x = 1",
      "dx = 0.1"
    ],
    "steps": [
      "Differential dD: Differentiate D with respect to x. -> dD = \\frac{2x + 3}{2\\sqrt{x^2 + 3x}}\\,dx",
      "Evaluate: Plug in x = 1 and dx = 0.1. -> dD = \\frac{2(1) + 3}{2\\sqrt{1 + 3}}(0.1) = \\frac{5}{4}(0.1) = 0.125"
    ]
  },
  {
    "id": "rs3-16",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "rate-of-change",
      "derivatives",
      "depreciation"
    ],
    "title": "#16",
    "statement": "The value of a machine after t years is V(t) = 100t² – 2800t + 20,000 in pesos. At what rate does the machine depreciate after 5 years?",
    "choices": [
      "-2000",
      "-3000",
      "-1500",
      "-1800"
    ],
    "correctIndex": 3,
    "answer": "D. -1800",
    "given": [
      "V(t) = 100t^2 - 2800t + 20000",
      "t = 5"
    ],
    "steps": [
      "Differentiate: Find rate of change dV/dt at t = 5. -> V'(5) = 200(5) - 2800 = -1800\\text{ pesos/yr}"
    ]
  },
  {
    "id": "rs3-17",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Geometry"
    ],
    "tags": [
      "triangle",
      "median",
      "apollonius-theorem"
    ],
    "title": "#17",
    "statement": "In triangle ABC, a = 10, b = 14 and the length of the median of triangle from side c to opposite vertex is 8.185 units, find side c.",
    "choices": [
      "14",
      "16",
      "18",
      "20"
    ],
    "correctIndex": 2,
    "answer": "C. 18",
    "given": [
      "a = 10",
      "b = 14",
      "m_c = 8.185"
    ],
    "steps": [
      "Apply Median Formula: Square both sides of Apollonius theorem. -> 4(8.185)^2 = 2(10^2) + 2(14^2) - c^2",
      "Solve for c: Isolate c² and take the square root. -> c^2 = 592 - 268 = 324 \\implies c = 18"
    ]
  },
  {
    "id": "rs3-18",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "rate-of-change",
      "sphere",
      "volume"
    ],
    "title": "#18",
    "statement": "Find the rate of change of the volume of the sphere with respect to its radius is 6.",
    "choices": [
      "144π",
      "200 π",
      "150 π",
      "250 π"
    ],
    "correctIndex": 0,
    "answer": "A. 144π",
    "given": [
      "V = (4/3)πr^3",
      "r = 6"
    ],
    "steps": [
      "Differentiate & Evaluate: Substitute r = 6 into dV/dr = 4πr². -> \\frac{dV}{dr}\\Big|_{r=6} = 4\\pi(6^2) = 144\\pi"
    ]
  },
  {
    "id": "rs3-19",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "ellipse",
      "diameter",
      "conics"
    ],
    "title": "#19",
    "statement": "In the ellipse (x squared) + 3(y squared) + 2x – 6y = 0, find the length of the diameter which has a slope of 1.",
    "choices": [
      "2.83",
      "4.83",
      "6.83",
      "8.83"
    ],
    "correctIndex": 0,
    "answer": "A. 2.83",
    "given": [
      "x^2 + 3y^2 + 2x - 6y = 0",
      "m = 1"
    ],
    "steps": [
      "Standard Form & Center: Complete the square to locate center (-1, 1). -> (x + 1)^2 + 3(y - 1)^2 = 4",
      "Intersect Diameter: Diameter with slope 1 through (-1, 1) has y - 1 = x + 1 = u. -> u^2 + 3u^2 = 4 \\implies u = \\pm 1",
      "Diameter Length: Distance between relative endpoints (-1, -1) and (1, 1). -> d = \\sqrt{(1 - (-1))^2 + (1 - (-1))^2} = \\sqrt{8} \\approx 2.83"
    ]
  },
  {
    "id": "rs3-20",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "radius-of-curvature",
      "sine"
    ],
    "title": "#20",
    "statement": "Find the radius of curvature for the curve y = sinx at the point (π/2, 1).",
    "choices": [
      "4",
      "3",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "answer": "D. 1",
    "given": [
      "y = sin x at (π/2",
      "1)"
    ],
    "steps": [
      "Derivatives: Evaluate y' and y'' at x = π/2. -> y' = \\cos\\frac{\\pi}{2} = 0,\\quad y'' = -\\sin\\frac{\\pi}{2} = -1",
      "Radius of Curvature: Substitute into formula. -> \\rho = \\frac{(1 + 0)^{3/2}}{|-1|} = 1"
    ]
  },
  {
    "id": "rs3-21",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Algebra"
    ],
    "tags": [
      "arithmetic-progression",
      "nth-term"
    ],
    "title": "#21",
    "statement": "Which of the following is the nth term of the seat of number 5, 0, -5, -10.",
    "choices": [
      "12 - 4n",
      "10 - 5n",
      "5 - 3n",
      "7 - 5n"
    ],
    "correctIndex": 1,
    "answer": "B. 10 - 5n",
    "given": [
      "a_1 = 5",
      "d = -5"
    ],
    "steps": [
      "Arithmetic Progression: Substitute first term a_1 = 5 and common difference d = -5. -> a_n = 5 + (n - 1)(-5) = 10 - 5n"
    ]
  },
  {
    "id": "rs3-22",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Algebra"
    ],
    "tags": [
      "complex-numbers",
      "radicals"
    ],
    "title": "#22",
    "statement": "What is the value of square root -8 x square root of -10?",
    "choices": [
      "Square root of 80",
      "Imaginary",
      "Negative square root of 80",
      "Square root of 80 times i"
    ],
    "correctIndex": 2,
    "answer": "C. Negative square root of 80",
    "given": [
      "sqrt(-8) * sqrt(-10)"
    ],
    "steps": [
      "Factor Out i First: Convert each radical to imaginary form before multiplying. -> \\sqrt{-8}\\cdot\\sqrt{-10} = (i\\sqrt{8})(i\\sqrt{10}) = i^2\\sqrt{80} = -\\sqrt{80}"
    ]
  },
  {
    "id": "rs3-23",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Physics & EE"
    ],
    "tags": [
      "kinematics",
      "average-velocity"
    ],
    "title": "#23",
    "statement": "A particle position (in inches) along the axis after 1 second of travel is given by the equation x = 24t² – 3t³ + 10. What is the particle’s average velocity, in in/sec during the first 4 seconds.",
    "choices": [
      "43",
      "48",
      "74",
      "47"
    ],
    "correctIndex": 1,
    "answer": "B. 48",
    "given": [
      "x(t) = 24t^2 - 3t^3 + 10",
      "t in [0",
      "4]"
    ],
    "steps": [
      "Positions: Evaluate x at t = 0 and t = 4 s. -> x(0) = 10,\\quad x(4) = 24(16) - 3(64) + 10 = 202",
      "Average Velocity: Divide total displacement by elapsed time. -> v_{\\text{avg}} = \\frac{202 - 10}{4} = 48\\text{ in/s}"
    ]
  },
  {
    "id": "rs3-24",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Algebra"
    ],
    "tags": [
      "complex-numbers",
      "de-moivre"
    ],
    "title": "#24",
    "statement": "What is (1 + i) raised to the power 11?",
    "choices": [
      "-32 + 32i",
      "32 - 52i",
      "i",
      "-32i"
    ],
    "correctIndex": 0,
    "answer": "A. -32 + 32i",
    "given": [
      "(1 + i)^11"
    ],
    "steps": [
      "Polar Form: Express 1 + i as √2 ∠ 45° and apply De Moivre. -> (1+i)^{11} = (\\sqrt{2})^{11}\\angle(11\\cdot 45^\\circ) = 32\\sqrt{2}\\angle 135^\\circ",
      "Rectangular Form: Evaluate cos 135° = -√2/2 and sin 135° = √2/2. -> 32\\sqrt{2}\\left(-\\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2}i\\right) = -32 + 32i"
    ]
  },
  {
    "id": "rs3-25",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "boundary-value",
      "integration-constant"
    ],
    "title": "#25",
    "statement": "If the differential equation f(x) = x² + 4x + C has boundary value of f(2) = 8, what is the constant of integration C?",
    "choices": [
      "-1",
      "7",
      "-5",
      "-4"
    ],
    "correctIndex": 3,
    "answer": "D. -4",
    "given": [
      "f(x) = x^2 + 4x + C",
      "f(2) = 8"
    ],
    "steps": [
      "Apply Boundary Condition: Substitute x = 2 and f(2) = 8. -> 4 + 8 + C = 8 \\implies C = -4"
    ]
  },
  {
    "id": "rs3-26",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Algebra"
    ],
    "tags": [
      "inequalities",
      "integers"
    ],
    "title": "#26",
    "statement": "Find all integers n such that (2n – 6) is greater than 3 but less than 14",
    "choices": [
      "5, 6, 7, 8, 9",
      "3, 4, 5, 6, 7, 8",
      "1, 2, 3, 4, 5",
      "1, 3, 4, 5, 6, 7, 8, 9"
    ],
    "correctIndex": 0,
    "answer": "A. 5, 6, 7, 8, 9",
    "given": [
      "3 < 2n - 6 < 14"
    ],
    "steps": [
      "Solve Compound Inequality: Add 6 to all parts, then divide by 2. -> 9 < 2n < 20 \\implies 4.5 < n < 10",
      "List Integers: Integers strictly between 4.5 and 10. -> n \\in \\{5, 6, 7, 8, 9\\}"
    ]
  },
  {
    "id": "rs3-27",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "intercept-form",
      "line-equation"
    ],
    "title": "#27",
    "statement": "Write the equation of the line with x intercept a = 2/5 and y-intercept b = ½",
    "choices": [
      "5x – 8y = 4",
      "5x + 8y = 4",
      "3x + 8y = 4",
      "5x + 4y = 2"
    ],
    "correctIndex": 3,
    "answer": "D. 5x + 4y = 2",
    "given": [
      "a = 2/5",
      "b = 1/2"
    ],
    "steps": [
      "Intercept Form: Substitute a = 2/5 and b = 1/2. -> \\frac{x}{2/5} + \\frac{y}{1/2} = 1 \\implies \\frac{5}{2}x + 2y = 1",
      "Clear Fractions: Multiply through by 2. -> 5x + 4y = 2"
    ]
  },
  {
    "id": "rs3-28",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Algebra"
    ],
    "tags": [
      "complex-numbers",
      "de-moivre"
    ],
    "title": "#28",
    "statement": "Evaluate the following: [(cos 15 deg + i sin 15) to the 2nd power]",
    "choices": [
      "(1/3 + (sq. rt of 2)",
      "(sq rt of 3)/2 + ½ i",
      "(sq. rt of 2) + (sq. rt of 2) + (sq. rt of 2) i",
      "(sq. rt of 2) + i"
    ],
    "correctIndex": 1,
    "answer": "B. (sq rt of 3)/2 + ½ i",
    "given": [
      "(cos 15 deg + i sin 15 deg)^2"
    ],
    "steps": [
      "Apply De Moivre Theorem: Double the angle to 30°. -> \\cos 30^\\circ + i\\sin 30^\\circ = \\frac{\\sqrt{3}}{2} + \\frac{1}{2}i"
    ]
  },
  {
    "id": "rs3-29",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "limits",
      "sequences"
    ],
    "title": "#29",
    "statement": "Find the limit of [(-1 to the nth power) (3 to the -nth power) as n approaches infinity",
    "choices": [
      "0",
      "1",
      "infinity",
      "undefined"
    ],
    "correctIndex": 0,
    "answer": "A. 0",
    "given": [
      "lim_{n->inf} (-1)^n * 3^{-n}"
    ],
    "steps": [
      "Combine Bases: Rewrite as a geometric sequence with |r| = 1/3 < 1. -> \\lim_{n\\to\\infty}\\left(-\\frac{1}{3}\\right)^n = 0"
    ]
  },
  {
    "id": "rs3-30",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "limits",
      "rational-function"
    ],
    "title": "#30",
    "statement": "Find the limit of {[x cubed) – 2x + 5] / [2(x cubed) – 7]} as approaches infinity",
    "choices": [
      "½",
      "1/3",
      "¼",
      "1/7"
    ],
    "correctIndex": 0,
    "answer": "A. ½",
    "given": [
      "lim_{x->inf} (x^3 - 2x + 5) / (2x^3 - 7)"
    ],
    "steps": [
      "Leading Coefficients: Divide numerator and denominator by x³. -> \\lim_{x\\to\\infty}\\frac{1 - 2/x^2 + 5/x^3}{2 - 7/x^3} = \\frac{1}{2}"
    ]
  },
  {
    "id": "rs3-31",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "centroid",
      "integration",
      "plane-area"
    ],
    "title": "#31",
    "statement": "Using integral calculus application, find the centroid above the x-axis of the area bounded by y = x³ and y = 7x – 6, first quadrant.",
    "choices": [
      "4.127",
      "5.127",
      "6.127",
      "7.127"
    ],
    "correctIndex": 0,
    "answer": "A. 4.127",
    "given": [
      "y = x^3",
      "y = 7x - 6 (Q1)"
    ],
    "steps": [
      "Intersections in Q1: Solve x³ - 7x + 6 = 0 => (x-1)(x-2)(x+3) = 0. -> x = 1,\\; x = 2",
      "Area & Moment: Integrate from x = 1 to 2 with y₂ = 7x - 6 above y₁ = x³. -> A = \\int_1^2 (7x - 6 - x^3)\\,dx = \\frac{3}{4},\\quad M_x = \\frac{1}{2}\\int_1^2 [(7x-6)^2 - x^6]\\,dx = \\frac{65}{21}",
      "Centroid: Divide M_x by A. -> \\bar{y} = \\frac{65/21}{3/4} = \\frac{260}{63} \\approx 4.127"
    ]
  },
  {
    "id": "rs3-33",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Trigonometry"
    ],
    "tags": [
      "radians",
      "degrees",
      "unit-conversion"
    ],
    "title": "#32",
    "statement": "What is the value of 2 radian in degrees?",
    "choices": [
      "89.55 deg",
      "114.59",
      "60.3 deg",
      "45.58 deg"
    ],
    "correctIndex": 1,
    "answer": "B. 114.59",
    "given": [
      "θ = 2 rad"
    ],
    "steps": [
      "Convert to Degrees: Multiply by 180°/π. -> 2\\cdot\\frac{180^\\circ}{\\pi} = 114.59^\\circ"
    ]
  },
  {
    "id": "rs3-34",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Trigonometry"
    ],
    "tags": [
      "mils",
      "degrees",
      "angle-conversion"
    ],
    "title": "#33",
    "statement": "How many degrees are 4600 mills?",
    "choices": [
      "180",
      "315",
      "90",
      "259"
    ],
    "correctIndex": 3,
    "answer": "D. 259",
    "given": [
      "4600 mils (6400 mils = 360 deg)"
    ],
    "steps": [
      "Convert Mils to Degrees: Use 6400 mils = 360°. -> 4600\\cdot\\frac{360^\\circ}{6400} = 258.75^\\circ \\approx 259^\\circ"
    ]
  },
  {
    "id": "rs3-35",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Thermo & Fluids"
    ],
    "tags": [
      "fluid-properties",
      "specific-weight",
      "density"
    ],
    "title": "#34",
    "statement": "If the density of a gas is 0.006 slug/f³, what is the specific weight of the gas?",
    "choices": [
      "30.4 N/m³",
      "9.04 N/m³",
      "98.2 N/m³",
      "76.3 N/m³"
    ],
    "correctIndex": 0,
    "answer": "A. 30.4 N/m³",
    "given": [
      "ρ = 0.006 slug/ft^3"
    ],
    "steps": [
      "Specific Weight in English Units: Multiply density by g = 32.2 ft/s². -> \\gamma = (0.006)(32.2) = 0.1932\\text{ lbf/ft}^3",
      "Convert to N/m³: Multiply by 157.09 (N/m³)/(lbf/ft³). -> \\gamma = 0.1932(157.09) \\approx 30.4\\text{ N/m}^3"
    ]
  },
  {
    "id": "rs3-36",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Thermo & Fluids"
    ],
    "tags": [
      "fluid-properties",
      "specific-volume",
      "specific-weight"
    ],
    "title": "#35",
    "statement": "If the specific weight of a liquid is 65 lbf per cubic foot, what is the specific volume of the liquid?",
    "choices": [
      "1.1861 cm³/g",
      "0.5321 cm³/g",
      "1.5502 cm³/g",
      "0.96045 cm³/g"
    ],
    "correctIndex": 3,
    "answer": "D. 0.96045 cm³/g",
    "given": [
      "γ = 65 lbf/ft^3 (ρ = 65 lbm/ft^3)"
    ],
    "steps": [
      "Convert Density to g/cm³: Use 1 lbm = 453.5924 g and 1 ft = 30.48 cm. -> \\rho = 65\\cdot\\frac{453.5924}{30.48^3} = 1.0412\\text{ g/cm}^3",
      "Specific Volume: Take the reciprocal of density. -> v = \\frac{1}{1.0412} = 0.96045\\text{ cm}^3/\\text{g}"
    ]
  },
  {
    "id": "rs3-37",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Calculus"
    ],
    "tags": [
      "centroid",
      "parabola",
      "integration"
    ],
    "title": "#36",
    "statement": "Using integral calculus application, find the centroid from the x-axis of the area bounded by y² = x and y = x – 6.",
    "choices": [
      "½",
      "1/3",
      "¾",
      "5/4"
    ],
    "correctIndex": 0,
    "answer": "A. ½",
    "given": [
      "x = y^2",
      "x = y + 6"
    ],
    "steps": [
      "Find y-Limits: Solve y² = y + 6 => (y - 3)(y + 2) = 0. -> y = -2,\\; y = 3",
      "Symmetry / Integration: Width (y + 6 - y²) is symmetric about the midpoint of [-2, 3]. -> \\bar{y} = \\frac{-2 + 3}{2} = \\frac{1}{2}"
    ]
  },
  {
    "id": "rs3-38",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Eng Econ"
    ],
    "tags": [
      "simple-interest",
      "principal",
      "loan"
    ],
    "title": "#37",
    "statement": "If the loan was for 15 months at 16.8% interest a year and the payment on a loan was P12,000.00, how much was the principal?",
    "choices": [
      "P8,573.34",
      "P9,500.00",
      "P9917",
      "P10,500.00"
    ],
    "correctIndex": 2,
    "answer": "C. P9917",
    "given": [
      "F = 12",
      "000",
      "n = 15/12 = 1.25 yr",
      "i = 16.8%"
    ],
    "steps": [
      "Simple Interest Formula: Convert 15 months to 1.25 years and solve for P. -> P = \\frac{12000}{1 + (0.168)(1.25)} = \\frac{12000}{1.21} = \\text{P}9,917.36 \\approx \\text{P}9917"
    ]
  },
  {
    "id": "rs3-39",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Eng Econ"
    ],
    "tags": [
      "compound-interest",
      "future-worth"
    ],
    "title": "#38",
    "statement": "Determine the accumulated value of P3,000.00 in 5 years it is invested at 11% compounded quarterly.",
    "choices": [
      "P5161.28",
      "P3,404.00",
      "P3,044.45",
      "P4,304.00"
    ],
    "correctIndex": 0,
    "answer": "A. P5161.28",
    "given": [
      "P = 3",
      "000",
      "t = 5 yr",
      "r = 11%",
      "m = 4"
    ],
    "steps": [
      "Compound Amount: Periodic rate = 11%/4 = 2.75% over 20 quarters. -> F = 3000(1 + 0.0275)^{20} = \\text{P}5,161.28"
    ]
  },
  {
    "id": "rs3-40",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Eng Econ"
    ],
    "tags": [
      "effective-interest",
      "compound-interest"
    ],
    "title": "#39",
    "statement": "The sum of 15,000.00, deposited in an account earning 5% per annum compounded quarterly, will become P18,302.85. Determine the effective rate of interest per year.",
    "choices": [
      "3.09%",
      "4.06%",
      "5.09%",
      "6.06%"
    ],
    "correctIndex": 2,
    "answer": "C. 5.09%",
    "given": [
      "r = 5%",
      "m = 4 (quarterly)"
    ],
    "steps": [
      "Effective Annual Rate: Substitute r = 0.05 and m = 4. -> i_e = \\left(1 + \\frac{0.05}{4}\\right)^4 - 1 = 0.050945 = 5.09\\%"
    ]
  },
  {
    "id": "rs3-41",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Eng Econ"
    ],
    "tags": [
      "present-worth",
      "cash-value",
      "compound-interest"
    ],
    "title": "#40",
    "statement": "If a machine is purchased on installment and the buyer makes an P80,000 down payment and owes a balance of P190,000 in 2 years. Determine the machine cash value if money is worth 14% compounded quarterly.",
    "choices": [
      "P199,312.00",
      "P183,912.00",
      "P224,288.00",
      "P139,912.00"
    ],
    "correctIndex": 2,
    "answer": "C. P224,288.00",
    "given": [
      "DP = 80",
      "000",
      "F = 190",
      "000",
      "t = 2 yr",
      "r = 14%",
      "m = 4"
    ],
    "steps": [
      "Discount Future Balance: Present worth of P190,000 at 3.5%/quarter for 8 quarters. -> P = 190000(1.035)^{-8} = \\text{P}144,288.24",
      "Add Down Payment: Sum down payment and discounted balance. -> CV = 80000 + 144288.24 = \\text{P}224,288"
    ]
  },
  {
    "id": "rs3-42",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Algebra"
    ],
    "tags": [
      "word-problem",
      "motion",
      "rate-time-distance"
    ],
    "title": "#41",
    "statement": "A man makes a business trip from his house to Batangas in 2 hours. One hour later, he returns home in traffic at a rate of 20 kph less that his going rate. If he is gone a total of 6 hours. How fast did he travel going back home?",
    "choices": [
      "20",
      "60",
      "40",
      "80"
    ],
    "correctIndex": 2,
    "answer": "C. 40",
    "given": [
      "t_1 = 2 hr",
      "stop = 1 hr",
      "t_total = 6 hr => t_2 = 3 hr",
      "v_1 = v_2 + 20"
    ],
    "steps": [
      "Return Travel Time: Subtract going time and 1-hour stop from 6 hours. -> t_2 = 6 - 2 - 1 = 3\\text{ hr}",
      "Equate Distances: Solve for return speed v₂. -> 2(v_2 + 20) = 3v_2 \\implies v_2 = 40\\text{ kph}"
    ]
  },
  {
    "id": "rs3-43",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "ellipsoid",
      "tangent-plane",
      "3d-geometry"
    ],
    "title": "#42",
    "statement": "In geometry, an ellipsoid has an equation of 2x² + 5y² + 3z² - 40 = 0. Find the distance between the tangent plane of ellipsoid at point (2, -1, 3) to the origin.",
    "choices": [
      "1.62",
      "3.62",
      "5.62",
      "7.62"
    ],
    "correctIndex": 1,
    "answer": "B. 3.62",
    "given": [
      "2x^2 + 5y^2 + 3z^2 = 40 at P(2",
      "-1",
      "3)"
    ],
    "steps": [
      "Tangent Plane Equation: Apply tangent plane rule 2x₁x + 5y₁y + 3z₁z = 40. -> 4x - 5y + 9z - 40 = 0",
      "Distance to Origin: Use point-to-plane distance formula from (0, 0, 0). -> d = \\frac{|-40|}{\\sqrt{4^2 + (-5)^2 + 9^2}} = \\frac{40}{\\sqrt{122}} = 3.62"
    ]
  },
  {
    "id": "rs3-44",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Geometry"
    ],
    "tags": [
      "trapezoid",
      "ratio",
      "area"
    ],
    "title": "#43",
    "statement": "A trapezoid has its 2 bases in meters in ratio of 4:5 with an altitude of 20 meters if the trapezoid has an area of 390 m² find the two bases.",
    "choices": [
      "15.33 m x 21.67 m",
      "17.33 m x 21.67 m",
      "13.33 m x 21.67 m",
      "19.33 m x 21.67 m"
    ],
    "correctIndex": 1,
    "answer": "B. 17.33 m x 21.67 m",
    "given": [
      "b_1 : b_2 = 4 : 5",
      "h = 20 m",
      "A = 390 m^2"
    ],
    "steps": [
      "Solve Ratio Multiplier: Let b₁ = 4k and b₂ = 5k. -> 390 = \\frac{4k + 5k}{2}(20) = 90k \\implies k = \\frac{13}{3}",
      "Compute Bases: Multiply k by 4 and 5. -> b_1 = 17.33\\text{ m},\\quad b_2 = 21.67\\text{ m}"
    ]
  },
  {
    "id": "rs3-45",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Physics & EE"
    ],
    "tags": [
      "hookes-law",
      "spring",
      "work"
    ],
    "title": "#44",
    "statement": "A spring whose normal length is 10 inches has a modulus of 12 pounds per inch. How much work done is stretching this spring from length of 13 inches to a total length of 17 inches?",
    "choices": [
      "152 in-lb",
      "119 in-lb",
      "126 in-lb",
      "240 in-lb"
    ],
    "correctIndex": 3,
    "answer": "D. 240 in-lb",
    "given": [
      "L_0 = 10 in",
      "k = 12 lb/in",
      "x_1 = 3 in",
      "x_2 = 7 in"
    ],
    "steps": [
      "Extensions: Subtract natural length 10 in from 13 in and 17 in. -> x_1 = 3\\text{ in},\\quad x_2 = 7\\text{ in}",
      "Spring Work: Integrate F = kx from x = 3 to x = 7. -> W = \\frac{1}{2}(12)(7^2 - 3^2) = 6(40) = 240\\text{ in-lb}"
    ]
  },
  {
    "id": "rs3-32",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#45",
    "statement": "Which of the following is the standard acceleration due to gravity in the English unit?",
    "choices": [
      "980.66 fps²",
      "32.2 fps²",
      "9.8066 fps²",
      "32.2 fps²"
    ],
    "correctIndex": 1,
    "answer": "B. 32.2 fps²",
    "steps": [
      "Concept: Standard gravitational acceleration is 32.174 ft/s² (commonly rounded to 32.2 fps²) in English units and 9.8066 m/s² in SI."
    ]
  },
  {
    "id": "rs3-46",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#46",
    "statement": "How do you call an energy required to move 1 Coulomb of charge through an element?",
    "choices": [
      "Current",
      "Voltage",
      "Power",
      "Resonance"
    ],
    "correctIndex": 1,
    "answer": "B. Voltage",
    "steps": [
      "Concept: Voltage (electric potential difference) is work/energy per unit charge: 1 V = 1 J/C."
    ]
  },
  {
    "id": "rs3-47",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#47",
    "statement": "This is a number sequence where the succeeding term is obtained by adding the last pair of preceding terms such as the sequence (1, 1, 2, 3, 5, 8 …). How do you call this number sequence?",
    "choices": [
      "Euler’s number",
      "Fermat number",
      "Fibonacci number",
      "Fourier series"
    ],
    "correctIndex": 2,
    "answer": "C. Fibonacci number",
    "steps": [
      "Concept: The Fibonacci sequence satisfies F(n) = F(n-1) + F(n-2)."
    ]
  },
  {
    "id": "rs3-48",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#48",
    "statement": "If the roots of an equation are zero, then how do you classify the solutions?",
    "choices": [
      "Extraneous solutions",
      "Trivial solutions",
      "Conditional solutions",
      "Ambiguous solutions"
    ],
    "correctIndex": 1,
    "answer": "B. Trivial solutions",
    "steps": [
      "Concept: Zero solutions (x = 0) of homogeneous equations are called trivial solutions."
    ]
  },
  {
    "id": "rs3-49",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#49",
    "statement": "This is the process of expressing a polynomial as the product of another polynomial or monomial of lower degree. What is this mathematical process?",
    "choices": [
      "Decomposition",
      "Rationalization",
      "Factoring",
      "Polynomial damping"
    ],
    "correctIndex": 2,
    "answer": "C. Factoring",
    "steps": [
      "Concept: Factoring rewrites a polynomial as a product of lower-degree factors."
    ]
  },
  {
    "id": "rs3-50",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#50",
    "statement": "This is a point where the concavity of a curve changes or when the slope of the curve is neither increasing nor decreasing. What is this point commonly called?",
    "choices": [
      "Maximum point",
      "Minimum point",
      "Point of tangency",
      "Point of inflection"
    ],
    "correctIndex": 3,
    "answer": "D. Point of inflection",
    "steps": [
      "Concept: A point of inflection occurs where concavity changes sign (f''(x) changes sign)."
    ]
  },
  {
    "id": "rs3-51",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#51",
    "statement": "How do you call the axis of the hyperbola that passes through the center, the foci and vertices?",
    "choices": [
      "Transverse axis",
      "Conjugate Axis",
      "Asymptotic axis",
      "Major Axis"
    ],
    "correctIndex": 0,
    "answer": "A. Transverse axis",
    "steps": [
      "Concept: The transverse axis connects the vertices and passes through the center and foci of a hyperbola."
    ]
  },
  {
    "id": "rs3-52",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#52",
    "statement": "In electricity, how do you call the rate of charge flow?",
    "choices": [
      "Potential difference",
      "Current",
      "Voltage",
      "Power"
    ],
    "correctIndex": 1,
    "answer": "B. Current",
    "steps": [
      "Concept: Electric current is the time rate of flow of electric charge: I = dq/dt."
    ]
  },
  {
    "id": "rs3-53",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#53",
    "statement": "What is a number which could not be expressed as a quotient of two integers?",
    "choices": [
      "Natural",
      "Rational",
      "Irrational",
      "Surd"
    ],
    "correctIndex": 2,
    "answer": "C. Irrational",
    "steps": [
      "Concept: Irrational numbers (such as π and √2) cannot be written as p/q for integers p, q."
    ]
  },
  {
    "id": "rs3-54",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#54",
    "statement": "This law states, “The voltage, v, across a resistor is directly proportional to the current, i, flowing through the resistor.” How do you call this law?",
    "choices": [
      "Kirchhoff’s Law",
      "Ohm’s Law",
      "Ampere’s Law",
      "Gauss’ Law"
    ],
    "correctIndex": 1,
    "answer": "B. Ohm’s Law",
    "steps": [
      "Concept: Ohm’s Law states v = iR for a linear resistor."
    ]
  },
  {
    "id": "rs3-55",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#55",
    "statement": "How do you call an angle that is greater than 180 degrees but less than 360 degrees?",
    "choices": [
      "Complex",
      "Reflex",
      "Obtuse",
      "Exterior"
    ],
    "correctIndex": 1,
    "answer": "B. Reflex",
    "steps": [
      "Concept: A reflex angle measures strictly between 180° and 360°."
    ]
  },
  {
    "id": "rs3-56",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#56",
    "statement": "This law in electrical circuits states, “The algebraic sum of currents entering a node (or a closed boundary) is zero.” How do you call this law?",
    "choices": [
      "Kirchhoff’s current law",
      "Ohm’s current law",
      "Kirchhoff’s voltage law",
      "Ohm’s voltage law"
    ],
    "correctIndex": 0,
    "answer": "A. Kirchhoff’s current law",
    "steps": [
      "Concept: Kirchhoff’s Current Law (KCL) expresses conservation of charge at a node: ΣI = 0."
    ]
  },
  {
    "id": "rs3-57",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#57",
    "statement": "How do you call the opposite of the prefix nano?",
    "choices": [
      "Peta",
      "Tera",
      "Giga",
      "Hexa"
    ],
    "correctIndex": 2,
    "answer": "C. Giga",
    "steps": [
      "Concept: Nano is 10⁻⁹; its reciprocal/opposite SI prefix is Giga (10⁹)."
    ]
  },
  {
    "id": "rs3-58",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#58",
    "statement": "What do you call a triangle having three unequal sides?",
    "choices": [
      "Obtuse",
      "Oblique",
      "Scalene",
      "Isosceles"
    ],
    "correctIndex": 2,
    "answer": "C. Scalene",
    "steps": [
      "Concept: A scalene triangle has all three sides of different lengths."
    ]
  },
  {
    "id": "rs3-59",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#59",
    "statement": "This law in electrical circuits states, “The algebraic sum of all voltages around a closed path (or loop) is zero.” How do you call this law?",
    "choices": [
      "Kirchhoff’s current law",
      "Ohm’s current law",
      "Kirchhoff’s voltage law",
      "Ohm’s voltage law"
    ],
    "correctIndex": 2,
    "answer": "C. Kirchhoff’s voltage law",
    "steps": [
      "Concept: Kirchhoff’s Voltage Law (KVL) expresses conservation of energy around any closed circuit loop: ΣV = 0."
    ]
  },
  {
    "id": "rs3-60",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#60",
    "statement": "How do you call the distance of a point from the y-axis?",
    "choices": [
      "Polar distance",
      "Coordinate",
      "Abscissa",
      "Ordinate"
    ],
    "correctIndex": 2,
    "answer": "C. Abscissa",
    "steps": [
      "Concept: The x-coordinate (signed distance from the y-axis) is the abscissa; distance from the x-axis is the ordinate."
    ]
  },
  {
    "id": "rs3-61",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#61",
    "statement": "In electricity, it is an ability of an element to resist the flow of current. What is this?",
    "choices": [
      "Resonance",
      "Conductance",
      "Inductance",
      "Resistance"
    ],
    "correctIndex": 3,
    "answer": "D. Resistance",
    "steps": [
      "Concept: Resistance (R, measured in ohms) quantifies opposition to electric current."
    ]
  },
  {
    "id": "rs3-62",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#62",
    "statement": "In electrical circuits, how do you call the reciprocal of resistance?",
    "choices": [
      "Resonance",
      "Conductance",
      "Inductance",
      "Resistance"
    ],
    "correctIndex": 1,
    "answer": "B. Conductance",
    "steps": [
      "Concept: Conductance G = 1/R is the reciprocal of electrical resistance."
    ]
  },
  {
    "id": "rs3-63",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#63",
    "statement": "In electrical, what is the SI unit of conductance?",
    "choices": [
      "Ohm",
      "Mho",
      "Siemens",
      "Ampere"
    ],
    "correctIndex": 2,
    "answer": "C. Siemens",
    "steps": [
      "Concept: The SI unit of electrical conductance is the siemens (S = 1/Ω)."
    ]
  },
  {
    "id": "rs3-64",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#64",
    "statement": "Which of the following is the equivalent of 1 Ampere?",
    "choices": [
      "1 Coulomb per second",
      "1 Joule per Coulomb",
      "1 Volt per Ampere",
      "1 Ampere per Coulomb"
    ],
    "correctIndex": 0,
    "answer": "A. 1 Coulomb per second",
    "steps": [
      "Concept: By definition, 1 A = 1 C/s."
    ]
  },
  {
    "id": "rs3-65",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#65",
    "statement": "This is the measure of central tendency defined as the most frequent score. How do you call this measure of central tendency?",
    "choices": [
      "Median",
      "Mode",
      "Mean",
      "Deviation"
    ],
    "correctIndex": 1,
    "answer": "B. Mode",
    "steps": [
      "Concept: The mode is the value appearing most frequently in a data set."
    ]
  },
  {
    "id": "rs3-66",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#66",
    "statement": "What is the logarithm of a negative number?",
    "choices": [
      "Complex number",
      "Real number",
      "Irrational number",
      "Imaginary number"
    ],
    "correctIndex": 0,
    "answer": "A. Complex number",
    "steps": [
      "Concept: For x > 0, ln(-x) = ln(x) + iπ, which is a complex number."
    ]
  },
  {
    "id": "rs3-67",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#67",
    "statement": "Which of the following is the equivalent of 1 mil?",
    "choices": [
      "One-tenth of an inch",
      "One-thousandth of an inch",
      "One millionth of an inch",
      "One-half of an inch"
    ],
    "correctIndex": 1,
    "answer": "B. One-thousandth of an inch",
    "steps": [
      "Concept: 1 mil equals 0.001 inch (one-thousandth of an inch)."
    ]
  },
  {
    "id": "rs3-68",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#68",
    "statement": "This is the case of a solution of a plane triangle where the given data leads to two solutions. How do you call this case?",
    "choices": [
      "Ambiguous case",
      "Quadratic case",
      "Extraneous case",
      "Conditional case"
    ],
    "correctIndex": 0,
    "answer": "A. Ambiguous case",
    "steps": [
      "Concept: The SSA (side-side-angle) configuration in Law of Sines is known as the ambiguous case."
    ]
  },
  {
    "id": "rs3-69",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#69",
    "statement": "It is a type of polygon in which each interior angle must be less than or equal to 180°, and all vertices 'point outwards' away from the interior. How do you call this polygon?",
    "choices": [
      "Concave polygon",
      "Convex polygon",
      "Regular polygon",
      "Irregular polygon"
    ],
    "correctIndex": 1,
    "answer": "B. Convex polygon",
    "steps": [
      "Concept: A convex polygon has all interior angles ≤ 180° and no inward-pointing vertices."
    ]
  },
  {
    "id": "rs3-70",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#70",
    "statement": "How do you call a line segment from the center of a regular polygon to the midpoint of a side? It is also called inradius, the radius of an incircle.",
    "choices": [
      "Radius",
      "Apothem",
      "Circumradius",
      "Inradius"
    ],
    "correctIndex": 1,
    "answer": "B. Apothem",
    "steps": [
      "Concept: The apothem runs perpendicularly from the center of a regular polygon to the midpoint of a side."
    ]
  },
  {
    "id": "rs3-71",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#71",
    "statement": "How do you call a method of describing a set where the elements are separated by commas and enclosed by braces?",
    "choices": [
      "Tabular or roster form",
      "Equal form",
      "Rule form",
      "Equivalent form"
    ],
    "correctIndex": 0,
    "answer": "A. Tabular or roster form",
    "steps": [
      "Concept: Listing elements explicitly inside braces {a, b, c} is roster (tabular) notation."
    ]
  },
  {
    "id": "rs3-72",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#72",
    "statement": "It is a series of equal payments occurring at equal intervals of time where the first payment is made after several periods, after the beginning of the payment. How do you call this payment?",
    "choices": [
      "Deferred annuity",
      "Delayed annuity",
      "Progressive annuity",
      "Simple annuity"
    ],
    "correctIndex": 0,
    "answer": "A. Deferred annuity",
    "steps": [
      "Concept: In a deferred annuity, the first cash flow begins after a deferment period of multiple intervals."
    ]
  },
  {
    "id": "rs3-73",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#73",
    "statement": "This is the amount of a property which a willing buyer will pay to a willing seller for the property when neither one is under the compulsion to buy or sell. What do you call this value?",
    "choices": [
      "Fair value",
      "Goodwill value",
      "Book value",
      "Market value"
    ],
    "correctIndex": 3,
    "answer": "D. Market value",
    "steps": [
      "Concept: Market value is the arm’s-length price agreed upon by a willing buyer and willing seller."
    ]
  },
  {
    "id": "rs3-74",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#74",
    "statement": "What do you think is the negotiation of wage rates, conditions of employment, etc. by representatives of the labor force and management?",
    "choices": [
      "Union trade",
      "Union rally",
      "Cooperative",
      "Collective bargaining"
    ],
    "correctIndex": 3,
    "answer": "D. Collective bargaining",
    "steps": [
      "Concept: Collective bargaining is formal negotiation between union/labor representatives and management."
    ]
  },
  {
    "id": "rs3-75",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#75",
    "statement": "This is a type of bond whose guaranty is in lieu on railroad equipment. What is this type of bond?",
    "choices": [
      "Equipment",
      "Debenture bond",
      "Registered bond",
      "Infrastructure bond"
    ],
    "correctIndex": 3,
    "answer": "D. Infrastructure bond",
    "steps": [
      "Concept: Board review key: Infrastructure bond (railroad equipment trust/infrastructure guaranty)."
    ]
  },
  {
    "id": "rs3-76",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#76",
    "statement": "How do you call a type of bond where the corporation’s owner name is recorded and the interest is paid periodically to the owners with their asking for it?",
    "choices": [
      "Registered bond",
      "Preferred bond",
      "Incorporator’s bond",
      "Bail bond"
    ],
    "correctIndex": 0,
    "answer": "A. Registered bond",
    "steps": [
      "Concept: A registered bond records the holder’s name on the issuer’s books and pays interest automatically."
    ]
  },
  {
    "id": "rs3-77",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#77",
    "statement": "How do you call the integral of any quotient whose numerator is the differential of the denominator?",
    "choices": [
      "Co-logarithm",
      "Logarithm",
      "Product",
      "Derivative"
    ],
    "correctIndex": 1,
    "answer": "B. Logarithm",
    "steps": [
      "Concept: ∫ (du / u) = ln|u| + C, which is the natural logarithm of the denominator."
    ]
  },
  {
    "id": "rs3-78",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#78",
    "statement": "If a = b, then b = a. This illustrates which of the following axioms in algebra?",
    "choices": [
      "Transitive axiom",
      "Reflexive axiom",
      "Replacement axiom",
      "Symmetric axiom"
    ],
    "correctIndex": 3,
    "answer": "D. Symmetric axiom",
    "steps": [
      "Concept: The symmetric property of equality states that if a = b, then b = a."
    ]
  },
  {
    "id": "rs3-79",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#79",
    "statement": "What is a regular polygon that has 27 diagonals?",
    "choices": [
      "Nonagon",
      "Hexagon",
      "Pentagon",
      "Heptagon"
    ],
    "correctIndex": 0,
    "answer": "A. Nonagon",
    "steps": [
      "Concept: Number of diagonals D = n(n - 3)/2 = 27 => n(n - 3) = 54 => n = 9 (nonagon)."
    ]
  },
  {
    "id": "rs3-80",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#80",
    "statement": "How do you call the formula used to compute the value of n factorial, which is in symbolic form (n!), where n is a large number?",
    "choices": [
      "Matheson formula",
      "Diophantine formula",
      "Richardson-Duchman formula",
      "Stirling’s Approximation"
    ],
    "correctIndex": 3,
    "answer": "D. Stirling’s Approximation",
    "steps": [
      "Concept: Stirling’s approximation estimates n! ≈ √(2πn)(n/e)^n for large n."
    ]
  },
  {
    "id": "rs3-81",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#81",
    "statement": "What is the reason why an Ivory soap floats in water?",
    "choices": [
      "All matter has mass",
      "The specific gravity of Ivory soap is greater than that of water",
      "The density of Ivory soap is unity",
      "The specific gravity of Ivory soap is less than that of water"
    ],
    "correctIndex": 3,
    "answer": "D. The specific gravity of Ivory soap is less than that of water",
    "steps": [
      "Concept: An object floats in water when its average specific gravity is less than 1.0 (less dense than water)."
    ]
  },
  {
    "id": "rs3-82",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#82",
    "statement": "If the product of the slopes of any two straight lines is negative 1, one of these lines is said to be:",
    "choices": [
      "Parallel",
      "Perpendicular",
      "Skew",
      "Non-intersecting"
    ],
    "correctIndex": 1,
    "answer": "B. Perpendicular",
    "steps": [
      "Concept: Two non-vertical lines with m₁·m₂ = -1 are perpendicular."
    ]
  },
  {
    "id": "rs3-83",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#83",
    "statement": "When two planes intersect with each other, the amount of divergence between the two planes is expressed by measuring the:",
    "choices": [
      "Reflex angle",
      "Dihedral angle",
      "Polyhedral angle",
      "Plane angle"
    ],
    "correctIndex": 1,
    "answer": "B. Dihedral angle",
    "steps": [
      "Concept: The angle formed between two intersecting planes is called a dihedral angle."
    ]
  },
  {
    "id": "rs3-84",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#84",
    "statement": "These are products or services that are required to support human life and activities, that will be purchased in somewhat the same quantity even though the price varies considerably.",
    "choices": [
      "Utilities",
      "Necessities",
      "Luxuries",
      "Producer goods and services"
    ],
    "correctIndex": 1,
    "answer": "B. Necessities",
    "steps": [
      "Concept: Necessities have inelastic demand and are required to sustain human life and basic activities."
    ]
  },
  {
    "id": "rs3-85",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#85",
    "statement": "The angle which the line of sight to the object makes with the horizontal which is above the eye of the observer is called:",
    "choices": [
      "Angle of elevation",
      "Acute angle",
      "Angle of depression",
      "Bearing"
    ],
    "correctIndex": 0,
    "answer": "A. Angle of elevation",
    "steps": [
      "Concept: Looking upward from the horizontal defines the angle of elevation."
    ]
  },
  {
    "id": "rs3-93",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#86",
    "statement": "This is a sequence of numbers where every term is obtained by adding the squares of all preceding terms such as (1, 5, 14, 30, 55…). How do you call these numbers?",
    "choices": [
      "Triangular numbers",
      "Tetrahedral numbers",
      "Cubic numbers",
      "Pyramidal numbers"
    ],
    "correctIndex": 3,
    "answer": "D. Pyramidal numbers",
    "steps": [
      "Concept: Square pyramidal numbers equal Σk² = n(n + 1)(2n + 1)/6 = 1, 5, 14, 30, 55…"
    ]
  },
  {
    "id": "rs3-94",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#87",
    "statement": "It is a process of reasoning wherein other conclusions or formulas are obtained or derived by mathematical manipulations of previously proven theorems or formulas. How do you call this process?",
    "choices": [
      "Mathematical induction",
      "Mathematical deduction",
      "Mathematical conversion",
      "Mathematical inversion"
    ],
    "correctIndex": 0,
    "answer": "A. Mathematical induction",
    "steps": [
      "Concept: Board review key: Mathematical induction."
    ]
  },
  {
    "id": "rs3-95",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#88",
    "statement": "What is a solid bounded by the spherical zone and the planes of the zone’s base?",
    "choices": [
      "Spherical wedge",
      "Spherical solid",
      "Spherical triangle",
      "Spherical segment"
    ],
    "correctIndex": 3,
    "answer": "D. Spherical segment",
    "steps": [
      "Concept: A spherical segment is the solid cut from a sphere by one or two parallel planes."
    ]
  },
  {
    "id": "rs3-96",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#89",
    "statement": "How do you call the line passing through the focus and perpendicular to the directrix of a parabola?",
    "choices": [
      "Latus rectum",
      "Axis of the parabola",
      "Transverse axis",
      "Major axis"
    ],
    "correctIndex": 1,
    "answer": "B. Axis of the parabola",
    "steps": [
      "Concept: The axis of symmetry of a parabola passes through the focus and vertex perpendicular to the directrix."
    ]
  },
  {
    "id": "rs3-97",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#90",
    "statement": "What is the ratio of the distance between the foci to the distance between the vertices in either hyperbola or ellipse?",
    "choices": [
      "Eccentricity",
      "Latus rectum",
      "Variance",
      "Deviation"
    ],
    "correctIndex": 0,
    "answer": "A. Eccentricity",
    "steps": [
      "Concept: Eccentricity e = c/a = (2c)/(2a) is the ratio of focal distance to vertex distance."
    ]
  },
  {
    "id": "rs3-98",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#91",
    "statement": "It is a statement that one mathematical expression is greater than or less than another. How do you call this?",
    "choices": [
      "Conditional expression",
      "Inequality",
      "Interval",
      "Domain"
    ],
    "correctIndex": 1,
    "answer": "B. Inequality",
    "steps": [
      "Concept: An inequality compares two expressions using <, >, ≤, or ≥."
    ]
  },
  {
    "id": "rs3-99",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#92",
    "statement": "What is the point of concurrency of the altitudes of a triangle?",
    "choices": [
      "Centroid",
      "Incenter",
      "Orthocenter",
      "Circumcenter"
    ],
    "correctIndex": 2,
    "answer": "C. Orthocenter",
    "steps": [
      "Concept: The three altitudes of any triangle intersect at the orthocenter."
    ]
  },
  {
    "id": "rs3-100",
    "subject": "math",
    "set": "Refresher Set 3",
    "sources": [
      "Refresher Set 3"
    ],
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements"
    ],
    "title": "#93",
    "statement": "What is the logarithm of a number to have a base e = 2.718…?",
    "choices": [
      "Briggsian logarithm",
      "Naperian logarithm",
      "Cologarithm",
      "Mantissa"
    ],
    "correctIndex": 1,
    "answer": "B. Naperian logarithm",
    "steps": [
      "Concept: Natural (base-e) logarithms are called Naperian (Napierian) logarithms; base-10 are Briggsian."
    ]
  }
]);
}
