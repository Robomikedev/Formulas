// Math Refresher Set 4 (Alcorcon Engineering Review Center) — 40 Computational Problems + 60 Elements
if (window.FormulaRegistry) {
  window.FormulaRegistry.registerProblems([
  {
    "id": "rs4-01",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "derivatives",
      "rate-of-change",
      "square"
    ],
    "title": "#1",
    "statement": "Find the rate of change of the area of a square with respect to its side when x = 6.",
    "choices": [
      "10",
      "15",
      "23",
      "12"
    ],
    "correctIndex": 3,
    "answer": "D. 12",
    "given": [
      "A = x^2",
      "x = 6"
    ],
    "steps": [
      "Area Function: Express area in terms of side x. -> A = x^2",
      "Differentiate: Differentiate A with respect to x. -> \\frac{dA}{dx} = 2x",
      "Evaluate: Substitute x = 6. -> \\frac{dA}{dx}\\Big|_{x=6} = 2(6) = 12"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-02",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "related-rates",
      "sphere",
      "surface-area"
    ],
    "title": "#2",
    "statement": "A spherical snow ball melting in such a way that its surface area decreases at rate of 1 cm^2/min. How fast is its radius shrinking when it is 3 cm?",
    "choices": [
      "-1/22 pi",
      "-1/48 pi",
      "-1/24 pi",
      "-1/32 pi"
    ],
    "correctIndex": 2,
    "answer": "C. -1/24 pi",
    "given": [
      "dS/dt = -1 cm^2/min",
      "r = 3 cm"
    ],
    "steps": [
      "Differentiate: Differentiate surface area with respect to time t. -> \\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt}",
      "Substitute: Plug in dS/dt = -1 and r = 3. -> -1 = 8\\pi(3)\\frac{dr}{dt}",
      "Solve: Isolate dr/dt. -> \\frac{dr}{dt} = -\\frac{1}{24\\pi}\\text{ cm/min}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-03",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Algebra"
    ],
    "tags": [
      "fibonacci",
      "sequence",
      "progression"
    ],
    "title": "#3",
    "statement": "The lengths of 10 wooden poles is in Fibonacci sequence 4 m, 7m, 11 m, 18 m,........ Find the sum of the lengths of the 6th and 8th poles.",
    "choices": [
      "170 m",
      "180 m",
      "190 m",
      "200 m"
    ],
    "correctIndex": 0,
    "answer": "A. 170 m",
    "given": [
      "a_1 = 4",
      "a_2 = 7",
      "a_3 = 11",
      "a_4 = 18"
    ],
    "steps": [
      "Generate Terms: Each term equals the sum of the previous two terms. -> a_5 = 11+18 = 29,\\; a_6 = 18+29 = 47",
      "Continue to 8th: Compute a_7 and a_8. -> a_7 = 29+47 = 76,\\; a_8 = 47+76 = 123",
      "Sum: Add the 6th and 8th terms. -> a_6 + a_8 = 47 + 123 = 170\\text{ m}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-04",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Geometry"
    ],
    "tags": [
      "arc-length",
      "radians",
      "meridian"
    ],
    "title": "#4",
    "statement": "Two cities 270 km apart lie on the same meridian. Find their difference in altitude if the Earth's radius is 4230 km.",
    "choices": [
      "3/47 rad",
      "3/44 rad",
      "1/12 rad",
      "5/27 rad"
    ],
    "correctIndex": 0,
    "answer": "A. 3/47 rad",
    "given": [
      "s = 270 km",
      "R = 4230 km"
    ],
    "steps": [
      "Arc Length Formula: Relate arc distance s, radius R, and central angle theta. -> \\theta = \\frac{s}{R}",
      "Simplify Fraction: Divide by 90. -> \\theta = \\frac{270}{4230} = \\frac{3}{47}\\text{ rad}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-05",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "optimization",
      "maxima",
      "rectangle"
    ],
    "title": "#5",
    "statement": "Find the maximum area of rectangle circumscribed about a fixed rectangle of length 8 cm and width of 6 cm.",
    "choices": [
      "100",
      "98",
      "48",
      "60"
    ],
    "correctIndex": 1,
    "answer": "B. 98",
    "given": [
      "L = 8 cm",
      "W = 6 cm"
    ],
    "steps": [
      "Area at Angle θ: Circumscribed sides are L cos θ + W sin θ and L sin θ + W cos θ. -> A(\\theta) = LW + \\frac{L^2 + W^2}{2}\\sin 2\\theta",
      "Maximize: Maximum occurs at sin(2θ) = 1 (θ = 45°), giving (L + W)^2 / 2. -> A_{\\max} = \\frac{(8 + 6)^2}{2} = \\frac{196}{2} = 98\\text{ cm}^2"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-06",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Geometry"
    ],
    "tags": [
      "triangle",
      "isosceles-right",
      "area"
    ],
    "title": "#6",
    "statement": "The perimeter of an isosceles right triangle is 13.657. Compute the area of the triangle in square units.",
    "choices": [
      "4",
      "2",
      "8",
      "5"
    ],
    "correctIndex": 2,
    "answer": "C. 8",
    "given": [
      "P = 13.657"
    ],
    "steps": [
      "Solve for Leg x: Perimeter equals x + x + x√2. -> x = \\frac{13.657}{2 + \\sqrt{2}} \\approx \\frac{13.657}{3.4142} = 4",
      "Compute Area: Area of right triangle with equal legs x. -> A = \\frac{1}{2}(4)^2 = 8"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-07",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Algebra"
    ],
    "tags": [
      "ratio",
      "proportion",
      "fourth-proportional"
    ],
    "title": "#7",
    "statement": "Using ratio and proportion method, find the sum of squares of the 2nd and the 4th term if 6 is the fourth proportional to 36 and x, and 12.",
    "choices": [
      "350",
      "360",
      "370",
      "380"
    ],
    "correctIndex": 1,
    "answer": "B. 360",
    "given": [
      "36 : x = 12 : 6"
    ],
    "steps": [
      "Set Up Proportion: 6 is the 4th term corresponding to 36, x, 12. -> \\frac{36}{x} = \\frac{12}{6} \\implies x = 18",
      "Sum of Squares: Add squares of 2nd term (18) and 4th term (6). -> 18^2 + 6^2 = 324 + 36 = 360"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-08",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "work",
      "pumping",
      "tank",
      "centroid"
    ],
    "title": "#8",
    "statement": "A right circular tank of depth 12 feet and radius of 4 feet is half full of oil weighing 60 pounds per cubic foot. Find the work done in pumping the oil to a height 5 feet above the tank.",
    "choices": [
      "252 ft-tons",
      "127 ft-tons",
      "186 ft-tons",
      "139 ft-tons"
    ],
    "correctIndex": 1,
    "answer": "B. 127 ft-tons",
    "given": [
      "H = 12 ft",
      "r = 4 ft",
      "h_oil = 6 ft",
      "γ = 60 lb/ft^3",
      "discharge = 17 ft from bottom"
    ],
    "steps": [
      "Oil Weight: Half-full oil height is 6 ft. -> W_{\\text{oil}} = 60 \\cdot \\pi(4^2)(6) = 5760\\pi \\approx 18095.57\\text{ lb}",
      "Centroid Lift: Oil centroid is at 3 ft from bottom; pump to 12 + 5 = 17 ft. -> \\bar{y} = 17 - 3 = 14\\text{ ft}",
      "Work in ft-tons: Multiply weight by lift and divide by 2000 lb/ton. -> W = \\frac{5760\\pi(14)}{2000} \\approx 126.67 \\approx 127\\text{ ft-tons}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-09",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Physics & EE"
    ],
    "tags": [
      "hookes-law",
      "spring",
      "work"
    ],
    "title": "#9",
    "statement": "Hooke's law states that within the limits of elasticity the displacement produced in a body is proportional to the force applied. That is F = kx, where k is called modulus. Thus, if the modulus of a spring is 20 pounds per inch, the work required to stretch or compress the spring a distance of 8 inches is",
    "choices": [
      "32 in-lb",
      "36.33 in-lb",
      "35 in-lb",
      "640 in-lb"
    ],
    "correctIndex": 3,
    "answer": "D. 640 in-lb",
    "given": [
      "k = 20 lb/in",
      "x = 8 in"
    ],
    "steps": [
      "Spring Work: Integrate F = kx from 0 to 8 in. -> W = \\int_0^8 20x\\,dx = \\frac{1}{2}(20)(8^2)",
      "Evaluate: Compute work in in-lb. -> W = 10(64) = 640\\text{ in-lb}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-10",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "median",
      "triangle",
      "line-equation"
    ],
    "title": "#10",
    "statement": "The points A(1, 0), B(9, 2) and C(3, 6) are vertices of triangle which of the following is an equation of one of medians?",
    "choices": [
      "x + 7y = 25",
      "2x - 3y = 12",
      "4x - 5y = 4",
      "2x - y = 13"
    ],
    "correctIndex": 2,
    "answer": "C. 4x - 5y = 4",
    "given": [
      "A(1",
      "0)",
      "B(9",
      "2)",
      "C(3",
      "6)"
    ],
    "steps": [
      "Midpoint of BC: Average coordinates of B and C. -> M_{BC} = \\left(\\frac{9+3}{2},\\frac{2+6}{2}\\right) = (6, 4)",
      "Slope of Median AM: Compute slope from A(1, 0) to M(6, 4). -> m = \\frac{4 - 0}{6 - 1} = \\frac{4}{5}",
      "Line Equation: Use point-slope form through A(1, 0). -> y = \\frac{4}{5}(x - 1) \\implies 4x - 5y = 4"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-11",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "line",
      "intercepts",
      "triangle-area"
    ],
    "title": "#11",
    "statement": "Find the area of the triangle which the line 4x - 6y + 24 = 0 forms with the coordinate axes.",
    "choices": [
      "12",
      "14",
      "10",
      "23"
    ],
    "correctIndex": 0,
    "answer": "A. 12",
    "given": [
      "4x - 6y + 24 = 0"
    ],
    "steps": [
      "Find Intercepts: Set y = 0 for x-intercept and x = 0 for y-intercept. -> a = -6,\\quad b = 4",
      "Compute Area: Use right-triangle intercept area formula. -> A = \\frac{1}{2}|-6||4| = 12"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-12",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "definite-integral",
      "plane-area"
    ],
    "title": "#12",
    "statement": "Find the area of the region bounded by y = x^3 - 3x^2 + 2x + 1 the axis, and vertical lines x = 0 and x = 3.",
    "choices": [
      "4",
      "16/3",
      "21/4",
      "3"
    ],
    "correctIndex": 2,
    "answer": "C. 21/4",
    "given": [
      "y = x^3 - 3x^2 + 2x + 1",
      "x in [0",
      "3]"
    ],
    "steps": [
      "Integrate: Since y > 0 on [0, 3], integrate directly. -> A = \\left[\\frac{x^4}{4} - x^3 + x^2 + x\\right]_0^3",
      "Evaluate: Substitute upper and lower limits. -> A = \\frac{81}{4} - 27 + 9 + 3 = \\frac{81}{4} - 15 = \\frac{21}{4}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-13",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Trigonometry"
    ],
    "tags": [
      "sine-wave",
      "amplitude",
      "extremes"
    ],
    "title": "#13",
    "statement": "A sine wave graph has an amplitude of 12. If the minimum value is -10, determine the maximum value of the graph.",
    "choices": [
      "12",
      "14",
      "16",
      "18"
    ],
    "correctIndex": 1,
    "answer": "B. 14",
    "given": [
      "Amplitude = 12",
      "Min = -10"
    ],
    "steps": [
      "Apply Amplitude Relation: Total peak-to-peak height equals 2 × Amplitude. -> \\text{Max} - (-10) = 2(12) = 24",
      "Solve for Max: Subtract 10 from 24. -> \\text{Max} = 24 - 10 = 14"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-14",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Geometry"
    ],
    "tags": [
      "rectangle",
      "square",
      "perimeter",
      "area"
    ],
    "title": "#14",
    "statement": "A piece of wire is shaped in enclosed a rectangle with a length of 15 cm and whose area is 180 sq. cm. It is then reshaped to enclose a square. Find the area of the square in cm^2.",
    "choices": [
      "147.45",
      "115.72",
      "182.25",
      "144.25"
    ],
    "correctIndex": 2,
    "answer": "C. 182.25",
    "given": [
      "L = 15 cm",
      "A_rect = 180 cm^2"
    ],
    "steps": [
      "Width & Wire Length: Find W and total perimeter P. -> W = \\frac{180}{15} = 12\\text{ cm},\\; P = 2(15+12) = 54\\text{ cm}",
      "Square Area: Divide perimeter by 4 and square. -> s = \\frac{54}{4} = 13.5\\text{ cm} \\implies A = 13.5^2 = 182.25\\text{ cm}^2"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-15",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "area-between-curves",
      "parabola",
      "integration"
    ],
    "title": "#15",
    "statement": "Find the area of the region bounded by the parabola x = y^2 and the line 2y = x - 3.",
    "choices": [
      "11/2",
      "5/2",
      "7/2",
      "32/3"
    ],
    "correctIndex": 3,
    "answer": "D. 32/3",
    "given": [
      "x = y^2",
      "x = 2y + 3"
    ],
    "steps": [
      "Intersections: Equate x values to get y limits. -> y^2 = 2y + 3 \\implies (y-3)(y+1) = 0 \\implies y = -1, 3",
      "Integrate in y: Integrate right curve minus left curve. -> A = \\int_{-1}^3 (2y + 3 - y^2)\\,dy = \\left[y^2 + 3y - \\frac{y^3}{3}\\right]_{-1}^3 = \\frac{32}{3}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-16",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Prob & Stat"
    ],
    "tags": [
      "probability",
      "combinations"
    ],
    "title": "#16",
    "statement": "Five horses are in a race. A woman picks three of the horses in random, and bets one of them. Find the probability \"p\" that a person picked the winner.",
    "choices": [
      "7/10",
      "2/5",
      "3/10",
      "1/10"
    ],
    "correctIndex": 3,
    "answer": "D. 1/10",
    "given": [
      "n = 5 horses",
      "r = 3 picked"
    ],
    "steps": [
      "Count Combinations: Number of ways to select 3 horses from 5. -> C(5, 3) = \\frac{5!}{3!\\,2!} = 10",
      "Probability: One winning selection out of 10 combinations. -> p = \\frac{1}{10}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-17",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Prob & Stat"
    ],
    "tags": [
      "probability",
      "independent-events"
    ],
    "title": "#17",
    "statement": "The probability that A hits the target is 1/4 and the probability that B hits target is 1/5 they both fire at the target. Find the probability that one of them hits the target.",
    "choices": [
      "7/20",
      "2/25",
      "31/7",
      "9/13"
    ],
    "correctIndex": 0,
    "answer": "A. 7/20",
    "given": [
      "P(A) = 1/4",
      "P(B) = 1/5"
    ],
    "steps": [
      "Exactly One Hits: Either A hits & B misses, or A misses & B hits. -> P = \\left(\\frac{1}{4}\\right)\\left(\\frac{4}{5}\\right) + \\left(\\frac{3}{4}\\right)\\left(\\frac{1}{5}\\right)",
      "Simplify: Combine fractions. -> P = \\frac{4}{20} + \\frac{3}{20} = \\frac{7}{20}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-18",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "hyperbola",
      "asymptotes",
      "conics"
    ],
    "title": "#18",
    "statement": "In analytic geometry under hyperbola, the acute angle formed by the asymptotes of 9x^2 - ky^2 - 18x - 8y - 4 = 0 is 67.38 deg. Find the value of k.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 3,
    "answer": "D. 4",
    "given": [
      "9x^2 - ky^2 - 18x - 8y - 4 = 0",
      "θ = 67.38°"
    ],
    "steps": [
      "Half-Angle Tangent: Compute tan(θ/2) for the acute angle between asymptotes. -> \\tan\\left(\\frac{67.38^\\circ}{2}\\right) = \\tan(33.69^\\circ) = \\frac{2}{3}",
      "Solve for k: Asymptote slope ratio gives √k / 3 = 2/3. -> \\frac{\\sqrt{k}}{3} = \\frac{2}{3} \\implies \\sqrt{k} = 2 \\implies k = 4"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-19",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "optimization",
      "parabola",
      "maxima"
    ],
    "title": "#19",
    "statement": "What is the maximum area of the rectangle whose base is on the x-axis and whose upper two vertices line on the parabola y = 27 - x^2.",
    "choices": [
      "160",
      "108",
      "154",
      "200"
    ],
    "correctIndex": 1,
    "answer": "B. 108",
    "given": [
      "y = 27 - x^2"
    ],
    "steps": [
      "Differentiate Area: Set dA/dx = 0 to find critical x. -> A'(x) = 54 - 6x^2 = 0 \\implies x = 3",
      "Evaluate Max Area: Substitute x = 3 into A(x). -> y = 27 - 9 = 18 \\implies A_{\\max} = 2(3)(18) = 108"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-20",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "perpendicular-line",
      "linear-equation"
    ],
    "title": "#20",
    "statement": "Find the equation of a line through point A(3, 1) perpendicular to the line 2x - 3y + 4 = 0",
    "choices": [
      "5x - 3y = 14",
      "2x + 5y = 13",
      "3x + 2y = 11",
      "2x - 10y = 15"
    ],
    "correctIndex": 2,
    "answer": "C. 3x + 2y = 11",
    "given": [
      "A(3",
      "1)",
      "line 2x - 3y + 4 = 0"
    ],
    "steps": [
      "Perpendicular Form: Swap x, y coefficients and negate one sign. -> 3x + 2y = C",
      "Substitute Point: Plug in A(3, 1) to find C. -> C = 3(3) + 2(1) = 11 \\implies 3x + 2y = 11"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-21",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "volume-of-revolution",
      "disk-method"
    ],
    "title": "#21",
    "statement": "Find the volume of the solid of revolution formed by rotating the region bounded by the parabola y = x^2 and line y = 0 and x = 3 about x-axis.",
    "choices": [
      "16pi/5",
      "243pi/5",
      "32pi/5",
      "317pi/5"
    ],
    "correctIndex": 1,
    "answer": "B. 243pi/5",
    "given": [
      "y = x^2",
      "y = 0",
      "x = 3 about x-axis"
    ],
    "steps": [
      "Disk Method: Set up the volume integral from 0 to 3. -> V = \\pi \\int_0^3 (x^2)^2\\,dx = \\pi\\left[\\frac{x^5}{5}\\right]_0^3",
      "Evaluate: Compute 3^5 = 243. -> V = \\frac{243\\pi}{5}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-22",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "volume-of-revolution",
      "washer-method"
    ],
    "title": "#22",
    "statement": "Find the volume obtained if the region bounded by y = x^2 and y - 3x = 0 is rotated about the x-axis",
    "choices": [
      "164pi/5",
      "162pi/5",
      "134pi/15",
      "4pi/15"
    ],
    "correctIndex": 1,
    "answer": "B. 162pi/5",
    "given": [
      "y = x^2",
      "y = 3x about x-axis"
    ],
    "steps": [
      "Intersections: Solve x^2 = 3x for bounds. -> x = 0,\\; x = 3",
      "Washer Method: Integrate outer radius squared minus inner radius squared. -> V = \\pi\\int_0^3 (9x^2 - x^4)\\,dx = \\pi\\left[3x^3 - \\frac{x^5}{5}\\right]_0^3 = \\frac{162\\pi}{5}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-23",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Geometry"
    ],
    "tags": [
      "sphere",
      "spherical-cone",
      "chord-theorem"
    ],
    "title": "#23",
    "statement": "The zone of a spherical cone has a height of 2 inches and a base diameter of 8 inches. Find the diameter of the sphere.",
    "choices": [
      "4 inches",
      "6 inches",
      "8 inches",
      "10 inches"
    ],
    "correctIndex": 3,
    "answer": "D. 10 inches",
    "given": [
      "h = 2 in",
      "base diameter = 8 in (r = 4 in)"
    ],
    "steps": [
      "Intersecting Chords: Apply the chord theorem on the great circle cross-section. -> 4^2 = 2(D - 2)",
      "Solve for D: Isolate sphere diameter D. -> 16 = 2D - 4 \\implies D = 10\\text{ inches}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-24",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "differential-equations",
      "homogeneous",
      "repeated-roots"
    ],
    "title": "#24",
    "statement": "Which of the following are the solutions to the following y''' - 3y'' + 3y' - y = 0\nI. e^x\nII. x(e^x)\nIII. e^-x",
    "choices": [
      "I only",
      "III only",
      "I and II only",
      "II only"
    ],
    "correctIndex": 2,
    "answer": "C. I and II only",
    "given": [
      "y''' - 3y'' + 3y' - y = 0"
    ],
    "steps": [
      "Auxiliary Equation: Factor the cubic characteristic polynomial. -> r^3 - 3r^2 + 3r - 1 = (r - 1)^3 = 0 \\implies r = 1, 1, 1",
      "General Solution: Repeated root r = 1 gives e^x, xe^x, and x^2 e^x. -> y = C_1 e^x + C_2 x e^x + C_3 x^2 e^x \\implies \\text{I and II only}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-25",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "differential-equations",
      "characteristic-equation"
    ],
    "title": "#25",
    "statement": "Find all the values of m for which; y = e(to power mx) is a solution of 12y\" + y' - y = 0 on (-infinity, + infinity)",
    "choices": [
      "m = -1/2, 2/3",
      "m = -1, 2, 3",
      "m = -3, -1/3",
      "m = -1/3, 1/4"
    ],
    "correctIndex": 3,
    "answer": "D. m = -1/3, 1/4",
    "given": [
      "12y'' + y' - y = 0",
      "y = e^{mx}"
    ],
    "steps": [
      "Characteristic Equation: Substitute y = e^(mx) into the ODE. -> 12m^2 + m - 1 = 0",
      "Factor: Solve for the roots m. -> (3m + 1)(4m - 1) = 0 \\implies m = -\\frac{1}{3},\\; \\frac{1}{4}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-26",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Prob & Stat"
    ],
    "tags": [
      "binomial",
      "biased-coin",
      "probability"
    ],
    "title": "#26",
    "statement": "A coin is raised so that a head is twice as likely to occur as a tail. If the coin is tossed 3 times, what is the probability of getting 1 tail and 2 heads?",
    "choices": [
      "3/7",
      "2/9",
      "2/5",
      "4/9"
    ],
    "correctIndex": 3,
    "answer": "D. 4/9",
    "given": [
      "P(H) = 2/3",
      "P(T) = 1/3",
      "n = 3"
    ],
    "steps": [
      "Single-Toss Probabilities: P(H) = 2P(T) and P(H) + P(T) = 1. -> P(H) = \\frac{2}{3},\\quad P(T) = \\frac{1}{3}",
      "Binomial Formula: Compute P(2 heads, 1 tail) in 3 tosses. -> P = C(3,2)\\left(\\frac{2}{3}\\right)^2\\left(\\frac{1}{3}\\right) = 3\\cdot\\frac{4}{27} = \\frac{4}{9}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-27",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Trigonometry"
    ],
    "tags": [
      "cosine",
      "amplitude",
      "period"
    ],
    "title": "#27",
    "statement": "In the curve y = 4 cos (1/3) x, what is the amplitude and period?",
    "choices": [
      "4, 3pi/2",
      "4, 2pi",
      "3, 4pi",
      "4, 6pi"
    ],
    "correctIndex": 3,
    "answer": "D. 4, 6pi",
    "given": [
      "y = 4 cos((1/3)x)"
    ],
    "steps": [
      "Amplitude: Read leading coefficient. -> A = |4| = 4",
      "Period: Divide 2π by frequency b = 1/3. -> T = \\frac{2\\pi}{1/3} = 6\\pi"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-28",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Geometry"
    ],
    "tags": [
      "spherical-wedge",
      "lune",
      "sphere"
    ],
    "title": "#28",
    "statement": "A spherical wedge of a sphere has a volume of 989 cm^3. It is cut at an angle of 85 deg. Find the surface area of the lune cut from the spherical wedge?",
    "choices": [
      "266.71 cm^2",
      "276.71 cm^2",
      "286.71 cm^2",
      "296.71 cm^2"
    ],
    "correctIndex": 3,
    "answer": "D. 296.71 cm^2",
    "given": [
      "V = 989 cm^3",
      "θ = 85°"
    ],
    "steps": [
      "Find Sphere Radius R: Solve wedge volume formula for R. -> 989 = \\frac{85}{360}\\cdot\\frac{4}{3}\\pi R^3 \\implies R \\approx 10\\text{ cm}",
      "Surface Area of Lune: Use A = (θ/360°)·4πR^2 or A = 3V/R. -> A = \\frac{85}{360}(4\\pi)(10^2) = 296.71\\text{ cm}^2"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-29",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Algebra"
    ],
    "tags": [
      "word-problem",
      "investment",
      "linear-equation"
    ],
    "title": "#29",
    "statement": "A man invested Php 50,000. Part of it he put in an oil stock from which he hoped to received a 20% return per year. The rest he invested in a bank stock which was paying 6% per year. If he received Php 400 more the first year from the bank stock that from the oil stock, how much did he invest in the bank stock?",
    "choices": [
      "10,000",
      "5,000",
      "40,000",
      "30,000"
    ],
    "correctIndex": 2,
    "answer": "C. 40,000",
    "given": [
      "Total = 50",
      "000; Oil = 20%",
      "Bank = 6%",
      "Bank - Oil = 400"
    ],
    "steps": [
      "Form Equation: Let x be the bank stock investment. -> 0.06x - 0.20(50000 - x) = 400",
      "Solve for x: Expand and combine like terms. -> 0.26x = 10400 \\implies x = 40,000"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-30",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Analytic Geom"
    ],
    "tags": [
      "conic-sections",
      "discriminant",
      "hyperbola"
    ],
    "title": "#30",
    "statement": "In the non-generate conic 2x^2 + 6xy + 4y^2 - x + y = 0",
    "choices": [
      "Parabola",
      "Circle",
      "Hyperbola",
      "Ellipse"
    ],
    "correctIndex": 2,
    "answer": "C. Hyperbola",
    "given": [
      "A = 2",
      "B = 6",
      "C = 4"
    ],
    "steps": [
      "Compute Discriminant: Evaluate B^2 - 4AC. -> B^2 - 4AC = 6^2 - 4(2)(4) = 36 - 32 = 4 > 0",
      "Classify Conic: B^2 - 4AC > 0 identifies a hyperbola. -> \\text{Hyperbola}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-31",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "related-rates",
      "baseball-diamond",
      "pythagorean"
    ],
    "title": "#31",
    "statement": "A baseball diamond is a square whose sides are 90 ft long. If a batter hits the ball and runs to first base at the rate of 20 ft/sec, how fast is his distance from the second base changing when he runs 40 ft?",
    "choices": [
      "9.71",
      "11.71",
      "13.71",
      "15.71"
    ],
    "correctIndex": 0,
    "answer": "A. 9.71",
    "given": [
      "side = 90 ft",
      "run = 40 ft (x = 50 ft left)",
      "dx/dt = -20 ft/s"
    ],
    "steps": [
      "Distance to 2nd Base: Remaining distance to 1st base is x = 90 - 40 = 50 ft. -> s = \\sqrt{50^2 + 90^2} = \\sqrt{10600} \\approx 102.96\\text{ ft}",
      "Differentiate: Find magnitude of ds/dt. -> \\left|\\frac{ds}{dt}\\right| = \\frac{x}{s}\\left|\\frac{dx}{dt}\\right| = \\frac{50(20)}{102.96} = 9.71\\text{ ft/s}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-32",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Trigonometry"
    ],
    "tags": [
      "law-of-cosines",
      "triangle-angles"
    ],
    "title": "#32",
    "statement": "From triangle MNP, the lengths of the sides are m, n and square root of (m^2 + n^2 + 0.5mn). Find the sum of the minimum and the intermediate angle of the triangle.",
    "choices": [
      "75.52 deg",
      "80.52 deg",
      "85.52 deg",
      "90.52 deg"
    ],
    "correctIndex": 0,
    "answer": "A. 75.52 deg",
    "given": [
      "p = sqrt(m^2 + n^2 + 0.5mn)"
    ],
    "steps": [
      "Find Largest Angle P: Compare p^2 with Law of Cosines. -> -2mn\\cos P = 0.5mn \\implies \\cos P = -0.25 \\implies P = 104.48^\\circ",
      "Sum of Other Two Angles: Subtract P from 180°. -> M + N = 180^\\circ - 104.48^\\circ = 75.52^\\circ"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-33",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "related-rates",
      "product-rule",
      "rectangle"
    ],
    "title": "#33",
    "statement": "The dimensions of a rectangle are continuously changing. The width increases at the rate of 3 in/s while the length decreases at the rate of 2 in/s. At one instant the rectangle is a 25-in square. How fast is this area changing 3 seconds later?",
    "choices": [
      "11",
      "-32",
      "16",
      "-11"
    ],
    "correctIndex": 3,
    "answer": "D. -11",
    "given": [
      "dw/dt = 3",
      "dl/dt = -2",
      "w_0 = l_0 = 25",
      "t = 3 s"
    ],
    "steps": [
      "Dimensions at t = 3 s: Update width and length after 3 seconds. -> w = 25 + 3(3) = 34\\text{ in},\\quad l = 25 - 2(3) = 19\\text{ in}",
      "Rate of Area Change: Apply the product rule. -> \\frac{dA}{dt} = 19(3) + 34(-2) = 57 - 68 = -11\\text{ in}^2/\\text{s}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-34",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Calculus"
    ],
    "tags": [
      "related-rates",
      "trapezoid-trough",
      "volume"
    ],
    "title": "#34",
    "statement": "A trough filled with water is 2 m long and has a cross section in the shape of an isosceles trapezoid 30 cm wide at the bottom, 60 cm wide at the top, and height of 50 cm. If the trough leaks water at the rate of 2500 cm^3/min, how fast is the water level falling when the water is 20 cm deep?",
    "choices": [
      "-25/84",
      "-5/65",
      "-15/32",
      "-21/3"
    ],
    "correctIndex": 0,
    "answer": "A. -25/84",
    "given": [
      "L = 200 cm",
      "b_1 = 30 cm",
      "b_2 = 60 cm",
      "H = 50 cm",
      "dV/dt = -2500 cm^3/min",
      "h = 20 cm"
    ],
    "steps": [
      "Water Surface Width: Interpolate trapezoid width at h = 20 cm. -> w(20) = 30 + \\frac{60 - 30}{50}(20) = 42\\text{ cm}",
      "Solve for dh/dt: Divide volume rate by surface area L·w. -> \\frac{dh}{dt} = \\frac{-2500}{(200)(42)} = -\\frac{25}{84}\\text{ cm/min}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-35",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Physics & EE"
    ],
    "tags": [
      "kinematics",
      "projectile",
      "time-of-flight"
    ],
    "title": "#35",
    "statement": "The height (in feet) at any time t (in seconds) of a projectile thrown vertically is : h(t) = -32t^2 + 256t. What is the time when it reached the ground?",
    "choices": [
      "16 s",
      "8 s",
      "12 s",
      "10 s"
    ],
    "correctIndex": 1,
    "answer": "B. 8 s",
    "given": [
      "h(t) = -32t^2 + 256t"
    ],
    "steps": [
      "Set Height to Zero: Factor out -32t. -> -32t(t - 8) = 0",
      "Positive Root: t = 0 is launch; t = 8 s is ground impact. -> t = 8\\text{ s}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-36",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Physics & EE"
    ],
    "tags": [
      "kinematics",
      "projectile",
      "velocity"
    ],
    "title": "#36",
    "statement": "The height (in feet) at any time t (in seconds) of a projectile thrown vertically is : h(t) = -16t^2 + 192t. What is the velocity when it reached the ground?",
    "choices": [
      "312",
      "-256",
      "352",
      "-192"
    ],
    "correctIndex": 3,
    "answer": "D. -192",
    "given": [
      "h(t) = -16t^2 + 192t"
    ],
    "steps": [
      "Time to Hit Ground: Solve h(t) = 0. -> -16t(t - 12) = 0 \\implies t = 12\\text{ s}",
      "Impact Velocity: Differentiate h(t) and evaluate at t = 12. -> v(12) = -32(12) + 192 = -192\\text{ ft/s}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-37",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Thermo & Fluids"
    ],
    "tags": [
      "diesel-engine",
      "thermal-efficiency",
      "power-plant"
    ],
    "title": "#37",
    "statement": "A diesel engine with indicated power of 100 HP uses fuel oil with heating value of 19,000 Btu/lb. The air fuel ratio of engine is 15 and the mass of air requirement is 630 lb/hr. Find the indicated thermal efficiency.",
    "choices": [
      "31.89%",
      "33.89%",
      "35.89%",
      "37.89%"
    ],
    "correctIndex": 0,
    "answer": "A. 31.89%",
    "given": [
      "IP = 100 HP",
      "HV = 19",
      "000 Btu/lb",
      "A/F = 15",
      "m_a = 630 lb/hr"
    ],
    "steps": [
      "Fuel Mass Flow: Divide air flow by A/F ratio. -> \\dot{m}_f = \\frac{630}{15} = 42\\text{ lb/hr}",
      "Indicated Efficiency: Convert 100 HP × 2545 Btu/(hr·HP) and divide by fuel heat input. -> e_{ti} = \\frac{100(2545)}{42(19000)} = 0.3189 = 31.89\\%"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-38",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Thermo & Fluids"
    ],
    "tags": [
      "combustion",
      "dulong-formula",
      "coal",
      "hhv"
    ],
    "title": "#38",
    "statement": "Sample of coal has the following ultimate analysis: 72% C, 4% H2, 10% O2. If higher heating value of fuel is 28,502 KJ/kg, find the percent sulfur.",
    "choices": [
      "4%",
      "3%",
      "2%",
      "1%"
    ],
    "correctIndex": 2,
    "answer": "C. 2%",
    "given": [
      "C = 0.72",
      "H = 0.04",
      "O = 0.10",
      "HHV = 28",
      "502 kJ/kg"
    ],
    "steps": [
      "Apply Dulong Formula: Substitute C, H, O mass fractions. -> 28502 = 33820(0.72) + 144212\\left(0.04 - \\frac{0.10}{8}\\right) + 9304S",
      "Solve for Sulfur: Isolate S and convert to percent. -> 9304S = 28502 - 28316.23 = 185.77 \\implies S \\approx 0.02 = 2\\%"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-39",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Thermo & Fluids"
    ],
    "tags": [
      "heat-transfer",
      "combustion",
      "sensible-heat"
    ],
    "title": "#39",
    "statement": "Methane gas with 50,000 KJ/kg is burned at the rate of 5 kg/s to heat up water for industrial plant. At 65% efficiency of gas find the mass of boiled water produced from initial water temperature of 32 deg C.",
    "choices": [
      "510 kg/s",
      "530 kg/s",
      "550 kg/s",
      "570 kg/s"
    ],
    "correctIndex": 3,
    "answer": "D. 570 kg/s",
    "given": [
      "HV = 50",
      "000 kJ/kg",
      "m_f = 5 kg/s",
      "eff = 65%",
      "T_1 = 32°C",
      "T_2 = 100°C"
    ],
    "steps": [
      "Useful Heat Rate: Compute effective heat transferred to water. -> Q = 0.65(5)(50000) = 162,500\\text{ kJ/s}",
      "Water Mass Flow: Divide by sensible heat to reach boiling (100°C). -> \\dot{m}_w = \\frac{162500}{4.187(100 - 32)} \\approx 570.7 \\approx 570\\text{ kg/s}"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-40",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Geometry"
    ],
    "tags": [
      "spherical-zone",
      "spherical-tank",
      "surface-area"
    ],
    "title": "#40",
    "statement": "Brine solution used in a refrigeration system is stored in a spherical tank 40 inches across the top and 15 inches deep. Find the surface area of the zone formed by the brine in the tank.",
    "choices": [
      "1953.46 in^2",
      "1963.46 in^2",
      "1973.46 in^2",
      "1983.46 in^2"
    ],
    "correctIndex": 1,
    "answer": "B. 1963.46 in^2",
    "given": [
      "top width = 40 in (a = 20 in)",
      "depth h = 15 in"
    ],
    "steps": [
      "Find Sphere Radius R: Apply chord theorem a^2 = h(2R - h). -> 20^2 = 15(2R - 15) \\implies R = \\frac{625}{30} = 20.833\\text{ in}",
      "Zone Surface Area: Compute A = 2πRh. -> A = 2\\pi(20.833)(15) = 1963.46\\text{ in}^2"
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-41",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#41",
    "statement": "What is a process of finding maximum or minimum values of a linear function under limiting conditions or constraints?",
    "choices": [
      "Iteration",
      "Differentiation",
      "Integration",
      "Linear programming"
    ],
    "correctIndex": 3,
    "answer": "D. Linear programming",
    "steps": [
      "Concept: Linear programming optimizes a linear objective function subject to linear equality/inequality constraints."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-42",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#42",
    "statement": "Which of the following items classifies a polygon?",
    "choices": [
      "Angles",
      "Diagonals",
      "Sides",
      "Number of nodes"
    ],
    "correctIndex": 2,
    "answer": "C. Sides",
    "steps": [
      "Concept: Polygons are named and classified by their number of sides (triangle, quadrilateral, pentagon, etc.)."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-43",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#43",
    "statement": "When a line y = mx + b slopes downwards from left to right, the slope m is:",
    "choices": [
      "Less than zero",
      "Greater than zero",
      "Equal to zero",
      "Equal to 1"
    ],
    "correctIndex": 0,
    "answer": "A. Less than zero",
    "steps": [
      "Concept: A downward-sloping line decreases in y as x increases, giving a negative slope (m < 0)."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-44",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#44",
    "statement": "It is the additional cost of producing one more unit of a product.",
    "choices": [
      "Sunk cost",
      "Marginal cost",
      "Variable cost",
      "Fixed cost"
    ],
    "correctIndex": 1,
    "answer": "B. Marginal cost",
    "steps": [
      "Concept: Marginal cost is the incremental change in total cost from producing one additional unit."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-45",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#45",
    "statement": "What is the quantity in addition to the economic order quantity used to anticipate sudden changes in demand and delays in the ordered quantity?",
    "choices": [
      "Safety stock",
      "Safety allowance",
      "Tolerance stock",
      "None of these"
    ],
    "correctIndex": 0,
    "answer": "A. Safety stock",
    "steps": [
      "Concept: Safety stock is buffer inventory held above EOQ to protect against demand spikes or lead-time delays."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-46",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#46",
    "statement": "The ratio of two numbers is 4:7, where 4 is referred to as the antecedent. How do you call the number 7 in this ratio?",
    "choices": [
      "Consequent",
      "Minuend",
      "Augend",
      "Dividend"
    ],
    "correctIndex": 0,
    "answer": "A. Consequent",
    "steps": [
      "Concept: In a ratio a:b, the first term (a) is the antecedent and the second term (b) is the consequent."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-47",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#47",
    "statement": "What is a pair of angles whose sum is equal to 360 deg?",
    "choices": [
      "Supplementary angle",
      "Conjugate angle",
      "Complementary angle",
      "Explementary angle"
    ],
    "correctIndex": 1,
    "answer": "B. Conjugate angle",
    "steps": [
      "Concept: Two angles whose sum is 360° are called conjugate (or explementary) angles; Board key uses Conjugate angle."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-48",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#48",
    "statement": "For a given function, it is found that f(t) = f(-t). What type of symmetry does f(t) have?",
    "choices": [
      "Odd symmetry",
      "Even symmetry",
      "Rotational symmetry",
      "Quarter-wave symmetry"
    ],
    "correctIndex": 1,
    "answer": "B. Even symmetry",
    "steps": [
      "Concept: A function satisfying f(-t) = f(t) is symmetric about the vertical axis (even symmetry)."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-49",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#49",
    "statement": "Which is true regarding the signs of the natural trigonometric functions for angles between 90 deg and 180 deg?",
    "choices": [
      "The tangent is positive",
      "The cotangent is positive",
      "The cosine is negative",
      "The sine is negative"
    ],
    "correctIndex": 2,
    "answer": "C. The cosine is negative",
    "steps": [
      "Concept: In Quadrant II (90° to 180°), sine and cosecant are positive while cosine, secant, tangent, and cotangent are negative."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-50",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#50",
    "statement": "What is the reciprocal trigonometric function of the cosecant?",
    "choices": [
      "Secant",
      "Sine",
      "Cosine",
      "Tangent"
    ],
    "correctIndex": 1,
    "answer": "B. Sine",
    "steps": [
      "Concept: csc θ = 1 / sin θ, so sine is the reciprocal of cosecant."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-51",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#51",
    "statement": "What type of curve is generated by a point which moves in uniform circular motion about an axis while traveling with a constant speed, V, parallel to the axis?",
    "choices": [
      "A cycloid",
      "An epicycloid",
      "A hypocycloid",
      "A helix"
    ],
    "correctIndex": 3,
    "answer": "D. A helix",
    "steps": [
      "Concept: Combining uniform circular motion with constant axial translation traces a 3D helix."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-52",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#52",
    "statement": "How do you call the area bounded by two concentric circles?",
    "choices": [
      "Disk",
      "Annulus",
      "Ring",
      "Sector"
    ],
    "correctIndex": 1,
    "answer": "B. Annulus",
    "steps": [
      "Concept: An annulus is the planar region enclosed between two concentric circles of radii R and r."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-53",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#53",
    "statement": "Which of the following statements regarding leasing versus outright purchase of equipment is incorrect?",
    "choices": [
      "Leasing fees require working capital",
      "Leasing reduces maintenance and administrative expenses",
      "Leasing offers certain tax advantages",
      "Leasing offers less flexibility with respect to technical obsolescence"
    ],
    "correctIndex": 3,
    "answer": "D. Leasing offers less flexibility with respect to technical obsolescence",
    "steps": [
      "Concept: Leasing actually provides MORE flexibility against technical obsolescence because equipment can be upgraded at lease end."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-54",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#54",
    "statement": "Under RA 8495, which subsection of Section 3 defines the practice of mechanical engineering?",
    "choices": [
      "Section 3a",
      "Section 3b",
      "Section 3c",
      "Section 3d"
    ],
    "correctIndex": 0,
    "answer": "A. Section 3a",
    "steps": [
      "Concept: Section 3(a) of RA 8495 (Philippine Mechanical Engineering Act of 1998) defines the practice of mechanical engineering."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-55",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#55",
    "statement": "Which subsection of Section 3 of RA 8495 defines mechanical equipment or machinery?",
    "choices": [
      "Section 3a",
      "Section 3b",
      "Section 3c",
      "Section 3d"
    ],
    "correctIndex": 1,
    "answer": "B. Section 3b",
    "steps": [
      "Concept: Section 3(b) of RA 8495 defines mechanical equipment or machinery."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-56",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#56",
    "statement": "Under RA 8495, mechanical processes, works, projects, or plants are defined under which provision?",
    "choices": [
      "Section 3a",
      "Section 3b",
      "Section 3c",
      "Section 3d"
    ],
    "correctIndex": 2,
    "answer": "C. Section 3c",
    "steps": [
      "Concept: Section 3(c) of RA 8495 defines mechanical processes, works, projects, or plants."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-57",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#57",
    "statement": "Which provision of RA 8495 defines the capacity of mechanical works, projects, or plants?",
    "choices": [
      "Section 3a",
      "Section 3b",
      "Section 3c",
      "Section 3d"
    ],
    "correctIndex": 3,
    "answer": "D. Section 3d",
    "steps": [
      "Concept: Section 3(d) of RA 8495 defines the capacity of mechanical works, projects, or plants."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-58",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#58",
    "statement": "Under RA 8495, the teaching of mechanical engineering professional subjects in recognized and accredited engineering schools is included in which definition?",
    "choices": [
      "Mechanical equipment or machinery",
      "Practice of mechanical engineering",
      "Mechanical processes or plants",
      "Capacity of mechanical works"
    ],
    "correctIndex": 1,
    "answer": "B. Practice of mechanical engineering",
    "steps": [
      "Concept: Teaching professional ME subjects in accredited schools falls under Section 3(a): Practice of mechanical engineering."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-59",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#59",
    "statement": "Which of the following is included in the definition of mechanical equipment or machinery under Section 3 of RA 8495?",
    "choices": [
      "Electrical distribution networks",
      "Structural foundations",
      "Steam turbines and compressors",
      "Communication towers"
    ],
    "correctIndex": 2,
    "answer": "C. Steam turbines and compressors",
    "steps": [
      "Concept: Steam turbines, compressors, pumps, boilers, and prime movers are expressly covered under Section 3(b)."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-60",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#60",
    "statement": "Under RA 8495, the rated capacity of a mechanical plant is determined primarily by the:",
    "choices": [
      "Maximum electrical demand of the plant",
      "Total ratings of installed prime movers",
      "Average operating power of the equipment",
      "Total power consumed during operation"
    ],
    "correctIndex": 1,
    "answer": "B. Total ratings of installed prime movers",
    "steps": [
      "Concept: Under Section 3(d), plant capacity is based on the total kW/HP ratings of all installed prime movers and mechanical equipment."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-61",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#61",
    "statement": "Which of the following is classified as a mechanical process, work, project, or plant under RA 8495?",
    "choices": [
      "Geothermal power plant",
      "Telecommunications network",
      "Residential subdivision",
      "Highway drainage system"
    ],
    "correctIndex": 0,
    "answer": "A. Geothermal power plant",
    "steps": [
      "Concept: Geothermal and other thermal/power generation plants are classified as mechanical plants under Section 3(c)."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-62",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#62",
    "statement": "Under RA 8495, piping systems with a working pressure of not less than what value are expressly included in the definition of mechanical equipment or machinery?",
    "choices": [
      "50 kPa",
      "60 kPa",
      "70 kPa",
      "100 kPa"
    ],
    "correctIndex": 2,
    "answer": "C. 70 kPa",
    "steps": [
      "Concept: Section 3(b) specifies piping systems with a working pressure of not less than 70 kPa."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-63",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#63",
    "statement": "A chemical reaction has Kc = 0.0002. Which statement best describes the reaction at equilibrium?",
    "choices": [
      "Products are strongly favored.",
      "Reactants are strongly favored.",
      "The reaction proceeds to completion.",
      "The reaction cannot occur."
    ],
    "correctIndex": 1,
    "answer": "B. Reactants are strongly favored.",
    "steps": [
      "Concept: When Kc << 1, the denominator (reactants) is much larger than the numerator (products), so reactants are strongly favored."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-64",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#64",
    "statement": "At equilibrium, which statement is always true for a reversible chemical reaction?",
    "choices": [
      "The forward reaction has stopped.",
      "The reverse reaction has stopped.",
      "Reactant and product concentrations are equal.",
      "Forward and reverse reaction rates are equal."
    ],
    "correctIndex": 3,
    "answer": "D. Forward and reverse reaction rates are equal.",
    "steps": [
      "Concept: Chemical equilibrium is dynamic: both forward and reverse reactions continue at equal rates."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-65",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#65",
    "statement": "If the equilibrium constant of a reaction increases with temperature, what can be concluded about the forward reaction?",
    "choices": [
      "It is endothermic",
      "It is exothermic",
      "It is irreversible",
      "It is nonspontaneous at all temperatures"
    ],
    "correctIndex": 0,
    "answer": "A. It is endothermic",
    "steps": [
      "Concept: By Le Chatelier / van 't Hoff, adding heat shifts an endothermic reaction forward, increasing K."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-66",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#66",
    "statement": "Which of the following factors changes the equilibrium constant of a given reaction?",
    "choices": [
      "Addition of a catalyst",
      "Change in temperature",
      "Change in initial concentration",
      "Change in reaction vessel volume"
    ],
    "correctIndex": 1,
    "answer": "B. Change in temperature",
    "steps": [
      "Concept: Only temperature changes the numerical value of the equilibrium constant K."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-67",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#67",
    "statement": "What document generally certifies that a proposed project has complied with the requirements of the Philippine Environmental Impact Statement System?",
    "choices": [
      "Environmental Compliance Certificate",
      "Certificate of Mechanical Inspection",
      "Certificate of Registration",
      "Occupational Safety Permit"
    ],
    "correctIndex": 0,
    "answer": "A. Environmental Compliance Certificate",
    "steps": [
      "Concept: The DENR-EMB issues an Environmental Compliance Certificate (ECC) under PD 1586 (PEISS)."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-68",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#68",
    "statement": "Which environmental principle emphasizes preventing pollution before it is generated?",
    "choices": [
      "End-of-pipe treatment",
      "Waste dilution",
      "Pollution transfer",
      "Pollution prevention"
    ],
    "correctIndex": 3,
    "answer": "D. Pollution prevention",
    "steps": [
      "Concept: Pollution prevention (source reduction) eliminates waste at the source rather than treating it afterward."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-69",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#69",
    "statement": "Which of the following is considered an air pollutant associated with incomplete combustion?",
    "choices": [
      "Nitrogen",
      "Carbon monoxide",
      "Oxygen",
      "Argon"
    ],
    "correctIndex": 1,
    "answer": "B. Carbon monoxide",
    "steps": [
      "Concept: Incomplete combustion of carbon-based fuels produces toxic carbon monoxide (CO) instead of CO2."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-70",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#70",
    "statement": "Which waste management practice is generally preferred over disposal in a sanitary landfill?",
    "choices": [
      "Open dumping",
      "Uncontrolled burning",
      "Recycling",
      "Direct discharge"
    ],
    "correctIndex": 2,
    "answer": "C. Recycling",
    "steps": [
      "Concept: In the waste management hierarchy, recycling sits above landfill disposal."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-71",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#71",
    "statement": "How many categories of registration are recognized under RA 8495?",
    "choices": [
      "Two",
      "Three",
      "Four",
      "Five"
    ],
    "correctIndex": 1,
    "answer": "B. Three",
    "steps": [
      "Concept: RA 8495 recognizes three categories: Professional Mechanical Engineer (PME), Mechanical Engineer (ME), and Certified Plant Mechanic (CPM)."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-72",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#72",
    "statement": "Who appoints the members of the Board of Mechanical Engineering?",
    "choices": [
      "Secretary of Labor",
      "Chairman of CHED",
      "President of PSME",
      "President of the Philippines"
    ],
    "correctIndex": 3,
    "answer": "D. President of the Philippines",
    "steps": [
      "Concept: The President of the Philippines appoints the Chairman and members of the Board of Mechanical Engineering from PRC nominees."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-73",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#73",
    "statement": "How many years of active mechanical engineering practice are required for an applicant for Professional Mechanical Engineer under RA 8495?",
    "choices": [
      "Two years",
      "Three years",
      "Four years",
      "Five years"
    ],
    "correctIndex": 2,
    "answer": "C. Four years",
    "steps": [
      "Concept: Section 14 requires at least four (4) years of active mechanical engineering practice as a registered ME for PME licensure."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-74",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#74",
    "statement": "Which section of RA 8495 specifies the field of action authorized for each registration category?",
    "choices": [
      "Section 17",
      "Section 25",
      "Section 33",
      "Section 42"
    ],
    "correctIndex": 2,
    "answer": "C. Section 33",
    "steps": [
      "Concept: Section 33 of RA 8495 defines the Field of Action Authorized for Each Category (PME, ME, CPM)."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-75",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#75",
    "statement": "What is the primary function of a safety valve in a pressurized mechanical system?",
    "choices": [
      "To prevent excessive pressure",
      "To increase operating temperature",
      "To reduce fluid velocity",
      "To improve thermal conductivity"
    ],
    "correctIndex": 0,
    "answer": "A. To prevent excessive pressure",
    "steps": [
      "Concept: A safety valve automatically relieves fluid to prevent overpressurization and vessel failure."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-76",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#76",
    "statement": "Which device is commonly installed to prevent reverse flow in a piping system?",
    "choices": [
      "Gate valve",
      "Globe valve",
      "Relief valve",
      "Check valve"
    ],
    "correctIndex": 3,
    "answer": "D. Check valve",
    "steps": [
      "Concept: A check (non-return) valve allows fluid to flow in only one direction and automatically blocks backflow."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-77",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#77",
    "statement": "What is the principal purpose of a pressure gauge?",
    "choices": [
      "To regulate fluid temperature",
      "To indicate system pressure",
      "To prevent reverse flow",
      "To measure fluid viscosity"
    ],
    "correctIndex": 1,
    "answer": "B. To indicate system pressure",
    "steps": [
      "Concept: A pressure gauge measures and displays the gauge pressure of a fluid inside a system."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-78",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#78",
    "statement": "Which of the following is the primary purpose of thermal insulation on hot piping?",
    "choices": [
      "To increase heat dissipation",
      "To improve fluid mixing",
      "To reduce heat loss",
      "To increase pipe pressure"
    ],
    "correctIndex": 2,
    "answer": "C. To reduce heat loss",
    "steps": [
      "Concept: Thermal insulation lowers heat transfer to the surroundings, conserving energy and protecting personnel."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-79",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#79",
    "statement": "Which device is intended to compensate for thermal expansion in a piping system?",
    "choices": [
      "Strainer",
      "Pressure regulator",
      "Flow meter",
      "Expansion joint"
    ],
    "correctIndex": 3,
    "answer": "D. Expansion joint",
    "steps": [
      "Concept: Expansion joints absorb thermal growth/contraction and prevent excessive thermal stress on piping and anchors."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-80",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#80",
    "statement": "What should an engineer prioritize when selecting materials for a mechanical system?",
    "choices": [
      "The lowest possible cost regardless of performance",
      "The preferred brand of the supplier",
      "Personal relationships with manufacturers",
      "Safety, suitability, and engineering requirements"
    ],
    "correctIndex": 3,
    "answer": "D. Safety, suitability, and engineering requirements",
    "steps": [
      "Concept: Engineering ethics and design standards place public safety, functional suitability, and technical requirements first."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-81",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#81",
    "statement": "Which of the following is NOT one of the sources of obligations under Article 1157?",
    "choices": [
      "Law",
      "Contracts",
      "Personal preference",
      "Quasi-delicts"
    ],
    "correctIndex": 2,
    "answer": "C. Personal preference",
    "steps": [
      "Concept: Civil Code Art. 1157 lists five sources of obligations: law, contracts, quasi-contracts, acts/omissions punished by law (delicts), and quasi-delicts."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-82",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#82",
    "statement": "Which statement best describes a bilateral contract?",
    "choices": [
      "Only one party has contractual obligations",
      "Both parties undertake reciprocal obligations",
      "The contract is necessarily executed verbally",
      "The contract involves only government agencies"
    ],
    "correctIndex": 1,
    "answer": "B. Both parties undertake reciprocal obligations",
    "steps": [
      "Concept: In a bilateral contract, both parties are mutually bound to perform reciprocal obligations."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-83",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#83",
    "statement": "Which subatomic particle determines the identity of a chemical element?",
    "choices": [
      "Neutron",
      "Proton",
      "Electron",
      "Photon"
    ],
    "correctIndex": 1,
    "answer": "B. Proton",
    "steps": [
      "Concept: The number of protons (atomic number Z) uniquely defines a chemical element."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-84",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#84",
    "statement": "The atomic number of an element represents the number of:",
    "choices": [
      "Neutrons in the nucleus",
      "Electrons in the outermost shell only",
      "Protons in the nucleus",
      "Protons and neutrons combined"
    ],
    "correctIndex": 2,
    "answer": "C. Protons in the nucleus",
    "steps": [
      "Concept: Atomic number Z equals the number of protons in an atom's nucleus."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-85",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#85",
    "statement": "Atoms of the same element having different numbers of neutrons are called:",
    "choices": [
      "Isotopes",
      "Isobars",
      "Isotones",
      "Ions"
    ],
    "correctIndex": 0,
    "answer": "A. Isotopes",
    "steps": [
      "Concept: Isotopes have identical proton counts (same element) but different neutron counts and mass numbers."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-86",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#86",
    "statement": "Which atomic model describes electrons as occupying regions of probability rather than definite circular paths?",
    "choices": [
      "Dalton's model",
      "Thomson's model",
      "Rutherford's model",
      "Quantum mechanical model"
    ],
    "correctIndex": 3,
    "answer": "D. Quantum mechanical model",
    "steps": [
      "Concept: The quantum mechanical (Schrodinger) model describes electrons via wavefunctions and probability orbitals."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-87",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#87",
    "statement": "Which subatomic particle has approximately the same mass as a proton but carries no electrical charge?",
    "choices": [
      "Electron",
      "Neutron",
      "Positron",
      "Photon"
    ],
    "correctIndex": 1,
    "answer": "B. Neutron",
    "steps": [
      "Concept: A neutron has ~1 amu mass (similar to a proton) and zero net electrical charge."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-88",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#88",
    "statement": "Which principle states that electrons occupy the lowest available energy orbitals first?",
    "choices": [
      "Hund's rule",
      "Pauli exclusion principle",
      "Aufbau principle",
      "Heisenberg uncertainty principle"
    ],
    "correctIndex": 2,
    "answer": "C. Aufbau principle",
    "steps": [
      "Concept: The Aufbau (building-up) principle states electrons fill orbitals in order of increasing energy."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-89",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#89",
    "statement": "According to the Pauli exclusion principle, an atomic orbital can accommodate a maximum of:",
    "choices": [
      "Two electrons with opposite spins",
      "Two electrons with identical spins",
      "Four electrons with opposite spins",
      "Eight electrons with arbitrary spins"
    ],
    "correctIndex": 0,
    "answer": "A. Two electrons with opposite spins",
    "steps": [
      "Concept: No two electrons in an atom can share all four quantum numbers, limiting each orbital to two opposite-spin electrons."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-90",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#90",
    "statement": "The tendency of an atom to attract electrons in a chemical bond is called:",
    "choices": [
      "Ionization energy",
      "Electron affinity",
      "Electronegativity",
      "Atomic radius"
    ],
    "correctIndex": 2,
    "answer": "C. Electronegativity",
    "steps": [
      "Concept: Electronegativity measures an atom's ability to attract shared bonding electrons toward itself."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-91",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#91",
    "statement": "Which atomic theory first proposed that matter consists of indivisible particles called atoms?",
    "choices": [
      "Bohr's atomic theory",
      "Rutherford's atomic theory",
      "Dalton's atomic theory",
      "Schrodinger's atomic theory"
    ],
    "correctIndex": 2,
    "answer": "C. Dalton's atomic theory",
    "steps": [
      "Concept: John Dalton's atomic theory (1803) proposed that matter is composed of indivisible atoms."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-92",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#92",
    "statement": "For a reaction with an equilibrium constant much greater than unity, which side is favored at equilibrium?",
    "choices": [
      "Products",
      "Reactants",
      "Neither side",
      "The side with fewer molecules in every case"
    ],
    "correctIndex": 0,
    "answer": "A. Products",
    "steps": [
      "Concept: When K >> 1, product concentrations dominate the equilibrium mixture."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-93",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#93",
    "statement": "According to Le Chatelier's principle, increasing the concentration of a reactant generally causes the equilibrium to shift toward:",
    "choices": [
      "The reactants",
      "The side containing more gas molecules",
      "The products",
      "The side with higher temperature"
    ],
    "correctIndex": 2,
    "answer": "C. The products",
    "steps": [
      "Concept: Adding a reactant shifts equilibrium forward (toward products) to consume the added reactant."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-94",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#94",
    "statement": "According to Hess's law, the enthalpy change of a reaction depends on:",
    "choices": [
      "The number of intermediate steps",
      "The reaction pathway selected",
      "The initial and final states",
      "The presence of a catalyst"
    ],
    "correctIndex": 2,
    "answer": "C. The initial and final states",
    "steps": [
      "Concept: Enthalpy is a state function, so ΔH depends solely on the initial and final states, independent of pathway."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-95",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#95",
    "statement": "Which type of chemical bond is formed primarily through the transfer of electrons between atoms?",
    "choices": [
      "Metallic bond",
      "Covalent bond",
      "Ionic bond",
      "Hydrogen bond"
    ],
    "correctIndex": 2,
    "answer": "C. Ionic bond",
    "steps": [
      "Concept: Ionic bonding involves electrostatic attraction between ions created by electron transfer."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-96",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#96",
    "statement": "Which chemical bond involves the sharing of electron pairs between atoms?",
    "choices": [
      "Covalent bond",
      "Ionic bond",
      "Metallic bond",
      "Electrostatic attraction between ions"
    ],
    "correctIndex": 0,
    "answer": "A. Covalent bond",
    "steps": [
      "Concept: Covalent bonds form when atoms share one or more pairs of valence electrons."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-97",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#97",
    "statement": "Which type of bonding is characterized by delocalized electrons moving throughout a metallic structure?",
    "choices": [
      "Ionic bonding",
      "Covalent bonding",
      "Hydrogen bonding",
      "Metallic bonding"
    ],
    "correctIndex": 3,
    "answer": "D. Metallic bonding",
    "steps": [
      "Concept: Metallic bonding consists of metal cations immersed in a mobile sea of delocalized valence electrons."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-98",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#98",
    "statement": "Which intermolecular interaction is particularly important between water molecules?",
    "choices": [
      "Ionic bonding",
      "Hydrogen bonding",
      "Metallic bonding",
      "Network covalent bonding"
    ],
    "correctIndex": 1,
    "answer": "B. Hydrogen bonding",
    "steps": [
      "Concept: Strong hydrogen bonds between H and O atoms give water its high boiling point and cohesive properties."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-99",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#99",
    "statement": "Which type of chemical bond is generally formed between a metal and a nonmetal with a large electronegativity difference?",
    "choices": [
      "Nonpolar covalent bond",
      "Metallic bond",
      "Ionic bond",
      "Coordinate covalent bond"
    ],
    "correctIndex": 2,
    "answer": "C. Ionic bond",
    "steps": [
      "Concept: A large electronegativity difference between a metal and nonmetal leads to electron transfer and an ionic bond."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  },
  {
    "id": "rs4-100",
    "subject": "math",
    "set": "Refresher Set 4",
    "topics": [
      "Elements"
    ],
    "tags": [
      "elements",
      "math-refresher-set-4"
    ],
    "title": "#100",
    "statement": "Which law describes the convective heat transfer rate as proportional to the temperature difference between a surface and the surrounding fluid?",
    "choices": [
      "Fourier's law",
      "Newton's law of cooling",
      "Hooke's law",
      "Boyle's law"
    ],
    "correctIndex": 1,
    "answer": "B. Newton's law of cooling",
    "steps": [
      "Concept: Newton's law of cooling states q = hA(Ts - T∞) for convective heat transfer."
    ],
    "sources": [
      "Refresher Set 4"
    ]
  }
]);
}
