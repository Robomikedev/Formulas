/**
 * =========================================================================
 * HARDCODED PRACTICE PROBLEMS (User-Submitted)
 * Refresher Set 1: Mathematics and Engineering Economics (100 Items)
 * =========================================================================
 */
const HARDCODED_PROBLEMS = [
  {
    "id": "rs1-001",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "Refresher Set 1 · #1 (RMS)",
    "statement": "Find the root mean square of 9, 11, 23, and 35.",
    "choices": [
      "A. 22.11",
      "B. 27.62",
      "C. 26.34",
      "D. 24.34"
    ],
    "correctIndex": 0,
    "answer": "A. 22.11",
    "solutionSteps": [
      {
        "text": "Compute RMS:",
        "latex": "\\text{RMS} = \\sqrt{\\frac{9^2 + 11^2 + 23^2 + 35^2}{4}} = \\sqrt{\\frac{1956}{4}} = \\sqrt{489} \\approx 22.11"
      }
    ]
  },
  {
    "id": "rs1-002",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "Refresher Set 1 · #2 (Definite Integral)",
    "statement": "Determine the value of ∫ from -1 to 2 of (x³ + x⁵ + sin x) dx.",
    "choices": [
      "A. 0",
      "B. 1.75",
      "C. 3.1416",
      "D. 15.21"
    ],
    "correctIndex": 3,
    "answer": "D. 15.21",
    "solutionSteps": [
      {
        "text": "Evaluate antiderivative (radians):",
        "latex": "\\left[\\frac{x^4}{4} + \\frac{x^6}{6} - \\cos x\\right]_{-1}^{2} \\approx 15.0828 - (-0.1236) = 15.21"
      }
    ]
  },
  {
    "id": "rs1-003",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "Refresher Set 1 · #3 (Number Problem)",
    "statement": "Think of a number. Double the number. Subtract 6 from the result and divide the answer by 2. The quotient will be 20. What is the number you think?",
    "choices": [
      "A. 12",
      "B. 20",
      "C. 23",
      "D. 32"
    ],
    "correctIndex": 2,
    "answer": "C. 23",
    "solutionSteps": [
      {
        "text": "Solve for x:",
        "latex": "\\frac{2x - 6}{2} = 20 \\implies x - 3 = 20 \\implies x = 23"
      }
    ]
  },
  {
    "id": "rs1-004",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #4 (Loan Amortization)",
    "statement": "An Electrical Engineer obtained a loan of P50,000.00 at the rate of 6% compounded annually to repair his mistress' house. How much must the Electrical Engineer pay monthly to amortize the loan within a period of ten years?",
    "choices": [
      "A. P605.20",
      "B. P551.10",
      "C. P505.90",
      "D. P508.90"
    ],
    "correctIndex": 1,
    "answer": "B. P551.10",
    "solutionSteps": [
      {
        "text": "Equivalent monthly rate:",
        "latex": "i_m = (1.06)^{1/12} - 1 \\approx 0.00486755"
      },
      {
        "text": "Monthly amortization (n = 120):",
        "latex": "A = 50000 \\frac{i_m(1+i_m)^{120}}{(1+i_m)^{120}-1} \\approx \\text{P}551.12 \\approx \\text{P}551.10"
      }
    ]
  },
  {
    "id": "rs1-005",
    "subject": "math",
    "topics": [
      "Trigonometry"
    ],
    "title": "Refresher Set 1 · #5 (Sine Wave)",
    "statement": "A certain generator has an electrical output in the form of a sine wave whose equation is y = 5 sin 4x. Compute the sum of the amplitude and frequency.",
    "choices": [
      "A. 7",
      "B. 8",
      "C. 9",
      "D. 10"
    ],
    "correctIndex": 2,
    "answer": "C. 9",
    "solutionSteps": [
      {
        "text": "Amplitude A = 5 and angular frequency coefficient B = 4:",
        "latex": "5 + 4 = 9"
      }
    ]
  },
  {
    "id": "rs1-006",
    "subject": "math",
    "topics": [
      "circles",
      "Analytic Geom"
    ],
    "title": "Refresher Set 1 · #6 (Circle Diameter)",
    "statement": "Determine the diameter of a circle, x² + y² - 6x + 4y - 23 = 0.",
    "choices": [
      "A. 9 units",
      "B. 11 units",
      "C. 12 units",
      "D. 10 units"
    ],
    "correctIndex": 2,
    "answer": "C. 12 units",
    "solutionSteps": [
      {
        "text": "Complete the square:",
        "latex": "(x - 3)^2 + (y + 2)^2 = 23 + 9 + 4 = 36 \\implies r = 6,\\; d = 12"
      }
    ]
  },
  {
    "id": "rs1-007",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #7 (Present Value)",
    "statement": "What is the present value of P6,000.00 due in 8 years if money is worth 12% compounded semi-annually?",
    "choices": [
      "A. P1,896.23",
      "B. P1,869.23",
      "C. P2,361.88",
      "D. P1,968.23"
    ],
    "correctIndex": 2,
    "answer": "C. P2,361.88",
    "solutionSteps": [
      {
        "text": "Discount over n = 16 semi-annual periods at i = 6%:",
        "latex": "P = \\frac{6000}{(1.06)^{16}} = \\text{P}2,361.88"
      }
    ]
  },
  {
    "id": "rs1-008",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "Refresher Set 1 · #8 (Permutations)",
    "statement": "How many permutations can be made from the letters of the word ENGINEERING?",
    "choices": [
      "A. 277 200",
      "B. 272 700",
      "C. 200 277",
      "D. 227 700"
    ],
    "correctIndex": 0,
    "answer": "A. 277 200",
    "solutionSteps": [
      {
        "text": "11 letters with repeats E(3), N(3), G(2), I(2):",
        "latex": "P = \\frac{11!}{3!\\,3!\\,2!\\,2!} = 277,200"
      }
    ]
  },
  {
    "id": "rs1-009",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "Refresher Set 1 · #9 (Implicit Differentiation)",
    "statement": "If the slope y = 4x + 1 is 4, using implicit differentiation, find the first derivative of 9x² + 18xy + 9y² - 16x² = 0.",
    "choices": [
      "A. 1/2",
      "B. 1/3",
      "C. 1/4",
      "D. 1/8"
    ],
    "correctIndex": 1,
    "answer": "B. 1/3",
    "solutionSteps": [
      {
        "text": "Factor the equation:",
        "latex": "9(x+y)^2 = 16x^2 \\implies 3(x+y) = \\pm 4x \\implies y = \\frac{1}{3}x \\text{ or } -\\frac{7}{3}x"
      },
      {
        "text": "Matching positive derivative:",
        "latex": "\\frac{dy}{dx} = \\frac{1}{3}"
      }
    ]
  },
  {
    "id": "rs1-010",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #10 (Simple Interest PW)",
    "statement": "If a mechanical engineer borrowed money from his girlfriend with simple interest of 12%, determine the present worth of P70,000.00 which is due at the end of 7 months.",
    "choices": [
      "A. P72,200",
      "B. P70,200.20",
      "C. P65,420.56",
      "D. P70,093.20"
    ],
    "correctIndex": 2,
    "answer": "C. P65,420.56",
    "solutionSteps": [
      {
        "text": "Simple interest present worth:",
        "latex": "P = \\frac{70000}{1 + 0.12\\left(\\frac{7}{12}\\right)} = \\frac{70000}{1.07} = \\text{P}65,420.56"
      }
    ]
  },
  {
    "id": "rs1-011",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "Refresher Set 1 · #11 (LCD)",
    "statement": "What is the least common denominator or simply LCD of 1/12 and 1/16?",
    "choices": [
      "A. 30",
      "B. 48",
      "C. 72",
      "D. 54"
    ],
    "correctIndex": 1,
    "answer": "B. 48",
    "solutionSteps": [
      {
        "text": "LCM of 12 and 16:",
        "latex": "\\text{LCM}(2^2 \\cdot 3,\\; 2^4) = 2^4 \\cdot 3 = 48"
      }
    ]
  },
  {
    "id": "rs1-012",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "Refresher Set 1 · #12 (Probability)",
    "statement": "A bag contains 4 white and 5 red balls. If two balls are drawn at random, find the probability that both are white.",
    "choices": [
      "A. 0.375",
      "B. 0.10714",
      "C. 0.16667",
      "D. 0.28571"
    ],
    "correctIndex": 2,
    "answer": "C. 0.16667",
    "solutionSteps": [
      {
        "text": "Without replacement:",
        "latex": "P = \\frac{4}{9} \\times \\frac{3}{8} = \\frac{12}{72} = \\frac{1}{6} \\approx 0.16667"
      }
    ]
  },
  {
    "id": "rs1-013",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "Refresher Set 1 · #13 (Clock Problem)",
    "statement": "What time between 3 and 4 o'clock will the hands of the clock be opposite one another?",
    "choices": [
      "A. 3:47.09",
      "B. 3:48.09",
      "C. 3:49.09",
      "D. 3:50.09"
    ],
    "correctIndex": 2,
    "answer": "C. 3:49.09",
    "solutionSteps": [
      {
        "text": "Minutes past 3:00 for 180° (30-min) separation:",
        "latex": "x = \\frac{12}{11}(15 + 30) = \\frac{540}{11} = 49.09 \\implies 3\\text{:}49.09"
      }
    ]
  },
  {
    "id": "rs1-014",
    "subject": "math",
    "topics": [
      "triangles"
    ],
    "formulaIds": [
      "equilateral-triangle"
    ],
    "title": "Refresher Set 1 · #14 (Equilateral Grass Area)",
    "statement": "An equilateral triangular grass has sides of 15 m. A cow is tied to one of the corners with rope length of 15 m. Find the area covered by the cow on the grass.",
    "choices": [
      "A. 67.43 m²",
      "B. 77.43 m²",
      "C. 87.43 m²",
      "D. 97.43 m²"
    ],
    "correctIndex": 3,
    "answer": "D. 97.43 m²",
    "solutionSteps": [
      {
        "text": "With rope length equal to side length, the cow reaches the entire equilateral triangle:",
        "latex": "A = \\frac{\\sqrt{3}}{4}(15)^2 = 97.43\\text{ m}^2"
      }
    ]
  },
  {
    "id": "rs1-015",
    "subject": "math",
    "topics": [
      "Thermo & Fluids"
    ],
    "title": "Refresher Set 1 · #15 (Reynolds Number)",
    "statement": "Determine the type of flow of fluid flowing inside 25.4 cm radius pipe at a velocity of 10 m/s and a viscosity of 1.131 × 10⁻² Pa-s.",
    "choices": [
      "A. Laminar",
      "B. Turbulent",
      "C. Critical flow",
      "D. Transition flow"
    ],
    "correctIndex": 1,
    "answer": "B. Turbulent",
    "solutionSteps": [
      {
        "text": "Compute Reynolds number (D = 0.508 m, water ρ = 1000 kg/m³):",
        "latex": "Re = \\frac{1000(10)(0.508)}{1.131 \\times 10^{-2}} \\approx 449,160 > 4000 \\implies \\text{Turbulent}"
      }
    ]
  },
  {
    "id": "rs1-016",
    "subject": "math",
    "topics": [
      "Trigonometry"
    ],
    "title": "Refresher Set 1 · #16 (Trig Identities)",
    "statement": "In the following identities, which one is different from the others?",
    "choices": [
      "A. 2cos²x - 1",
      "B. cos⁴x - sin⁴x",
      "C. cos³x - sin³x",
      "D. 1 - 2sin²x"
    ],
    "correctIndex": 2,
    "answer": "C. cos³x - sin³x",
    "solutionSteps": [
      {
        "text": "A, B, and D all simplify to cos(2x); C does not.",
        "latex": "2\\cos^2 x - 1 = \\cos^4 x - \\sin^4 x = 1 - 2\\sin^2 x = \\cos 2x"
      }
    ]
  },
  {
    "id": "rs1-017",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "Refresher Set 1 · #17 (Median)",
    "statement": "Estimate the median of the following set of numbers: 18, 24, 27, 30, 36, 42, 50, 60.",
    "choices": [
      "A. 31.82",
      "B. 32.29",
      "C. 33",
      "D. 29.96"
    ],
    "correctIndex": 2,
    "answer": "C. 33",
    "solutionSteps": [
      {
        "text": "Average of the 4th and 5th sorted values:",
        "latex": "\\text{Median} = \\frac{30 + 36}{2} = 33"
      }
    ]
  },
  {
    "id": "rs1-018",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "Refresher Set 1 · #18 (Permutations 3P2)",
    "statement": "How many permutations can be made from the letters x, y and z taken two at a time?",
    "choices": [
      "A. 6",
      "B. 8",
      "C. 18",
      "D. 64"
    ],
    "correctIndex": 0,
    "answer": "A. 6",
    "solutionSteps": [
      {
        "text": "3 objects taken 2 at a time:",
        "latex": "_3P_2 = \\frac{3!}{(3-2)!} = 6"
      }
    ]
  },
  {
    "id": "rs1-019",
    "subject": "math",
    "topics": [
      "triangles"
    ],
    "formulaIds": [
      "pythagorean"
    ],
    "title": "Refresher Set 1 · #19 (Hypotenuse)",
    "statement": "Solve for the length of the hypotenuse of a right triangle if length of the two legs are 7 m and 14 m, respectively.",
    "choices": [
      "A. 10.363 m",
      "B. 12.567 m",
      "C. 15.652 m",
      "D. 17.464 m"
    ],
    "correctIndex": 2,
    "answer": "C. 15.652 m",
    "solutionSteps": [
      {
        "text": "Pythagorean theorem:",
        "latex": "c = \\sqrt{7^2 + 14^2} = \\sqrt{245} \\approx 15.652\\text{ m}"
      }
    ]
  },
  {
    "id": "rs1-020",
    "subject": "math",
    "topics": [
      "Physics & EE"
    ],
    "title": "Refresher Set 1 · #20 (Uniform Acceleration)",
    "statement": "A car in overtaking a trailer, uniformly accelerated its speed from 40 km/hr to 90 km/hr in 8 seconds. Calculate the distance travelled during the period of acceleration (choices in ft).",
    "choices": [
      "A. 464 ft",
      "B. 474 ft",
      "C. 484 ft",
      "D. 494 ft"
    ],
    "correctIndex": 1,
    "answer": "B. 474 ft",
    "solutionSteps": [
      {
        "text": "Distance in meters, then convert to feet:",
        "latex": "s = \\frac{40 + 90}{2(3.6)}(8) = 144.44\\text{ m} \\times 3.28084 = 473.9 \\approx 474\\text{ ft}"
      }
    ]
  },
  {
    "id": "rs1-021",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #21 (Simple Interest Rate)",
    "statement": "What is the simple interest rate if an investment of P37,500.00 accumulates to P45,937.5 in 16 months?",
    "choices": [
      "A. 0.15",
      "B. 0.20",
      "C. 0.21",
      "D. 0.17"
    ],
    "correctIndex": 3,
    "answer": "D. 0.17",
    "solutionSteps": [
      {
        "text": "Solve F = P(1 + rt) with t = 16/12 yr:",
        "latex": "r = \\frac{45937.5 - 37500}{37500 \\times (16/12)} = 0.16875 \\approx 0.17"
      }
    ]
  },
  {
    "id": "rs1-022",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #22 (Continuous Compounding)",
    "statement": "How much money should a man invest in a bank account paying 8 percent annual interest compounded continuously if he wants to use the money to buy 20,000 equipment in 5 years?",
    "choices": [
      "A. P11,237.45",
      "B. P15,346.76",
      "C. P12,457.45",
      "D. P13,406.40"
    ],
    "correctIndex": 3,
    "answer": "D. P13,406.40",
    "solutionSteps": [
      {
        "text": "Continuous discounting:",
        "latex": "P = 20000\\,e^{-0.08(5)} = 20000\\,e^{-0.4} = \\text{P}13,406.40"
      }
    ]
  },
  {
    "id": "rs1-023",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "Refresher Set 1 · #23 (Daily Wage)",
    "statement": "A Carpenter was charged P350 for food and lodging everyday even in 3 idle days. Find his daily wage if his net pay after 20 days period is P10,000.00.",
    "choices": [
      "A. P1000",
      "B. P1100",
      "C. P1200",
      "D. P1300"
    ],
    "correctIndex": 0,
    "answer": "A. P1000",
    "solutionSteps": [
      {
        "text": "17 working days, 20 days charged:",
        "latex": "17w - 20(350) = 10000 \\implies 17w = 17000 \\implies w = \\text{P}1000"
      }
    ]
  },
  {
    "id": "rs1-024",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "Refresher Set 1 · #24 (Newton's Law of Cooling)",
    "statement": "According to Newton's law of cooling the temperature of an object changes at a rate proportional to the difference in temperature between the object and the outside medium. If an object whose temperature is 70° is placed in a medium whose temperature is 20°F and 40°F after 3 minutes, what will its temperature be after 6 minutes?",
    "choices": [
      "A. 26°F",
      "B. 38°F",
      "C. 28°F",
      "D. 20°F"
    ],
    "correctIndex": 2,
    "answer": "C. 28°F",
    "solutionSteps": [
      {
        "text": "Decay factor per 3 min is (40 - 20)/(70 - 20) = 0.4:",
        "latex": "T(6) = 20 + 50(0.4)^2 = 20 + 8 = 28^\\circ\\text{F}"
      }
    ]
  },
  {
    "id": "rs1-025",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "Refresher Set 1 · #25 (Volume of Revolution)",
    "statement": "Find the volume obtained if the region bounded by y = x² and y = 2x is rotated about x-axis.",
    "choices": [
      "A. 64π/15",
      "B. 32π/15",
      "C. 16π/15",
      "D. 12π/15"
    ],
    "correctIndex": 0,
    "answer": "A. 64π/15",
    "solutionSteps": [
      {
        "text": "Washer method from x = 0 to x = 2:",
        "latex": "V = \\pi\\int_0^2 \\left[(2x)^2 - (x^2)^2\\right]dx = \\pi\\left[\\frac{4}{3}x^3 - \\frac{1}{5}x^5\\right]_0^2 = \\frac{64\\pi}{15}"
      }
    ]
  },
  {
    "id": "rs1-026",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "Refresher Set 1 · #26 (Related Rates · Beacon)",
    "statement": "A police car is 20 ft away from a long straight wall, its beacon, rotating 1 revolution per second, shines a beam of light on the wall. How fast is the beam moving when it is closest to the police car?",
    "choices": [
      "A. 15π ft/s",
      "B. 20π ft/s",
      "C. 30π ft/s",
      "D. 40π ft/s"
    ],
    "correctIndex": 3,
    "answer": "D. 40π ft/s",
    "solutionSteps": [
      {
        "text": "At θ = 0 and dθ/dt = 2π rad/s:",
        "latex": "x = 20\\tan\\theta \\implies \\frac{dx}{dt} = 20\\sec^2(0)(2\\pi) = 40\\pi\\text{ ft/s}"
      }
    ]
  },
  {
    "id": "rs1-027",
    "subject": "math",
    "topics": [
      "circles",
      "quadrilaterals",
      "Calculus"
    ],
    "title": "Refresher Set 1 · #27 (Max Rectangle in Ellipse)",
    "statement": "A rectangle is to be inscribed in the ellipse x²/200 + y²/100 = 1. (Find the maximum area.)",
    "choices": [
      "A. 263",
      "B. 273",
      "C. 283",
      "D. 293"
    ],
    "correctIndex": 2,
    "answer": "C. 283",
    "solutionSteps": [
      {
        "text": "Maximum inscribed rectangle area is 2ab:",
        "latex": "A_{\\max} = 2\\sqrt{200}\\sqrt{100} = 200\\sqrt{2} \\approx 283"
      }
    ]
  },
  {
    "id": "rs1-028",
    "subject": "math",
    "topics": [
      "spheres",
      "prisms-cylinders"
    ],
    "formulaIds": [
      "sphere-vol",
      "right-prism-vol"
    ],
    "title": "Refresher Set 1 · #28 (Spherical Wedge to Bar)",
    "statement": "A spherical wedge made of gold with 100 degrees angle is cut from a sphere with 30 cm diameter. The wedge is melted down to form a rectangular gold bar with cross-sectional area of 100 cm². Find the length of the bar.",
    "choices": [
      "A. 33.27 cm",
      "B. 35.27 cm",
      "C. 37.27 cm",
      "D. 39.27 cm"
    ],
    "correctIndex": 3,
    "answer": "D. 39.27 cm",
    "solutionSteps": [
      {
        "text": "Equate wedge volume (R = 15 cm) to bar volume:",
        "latex": "V = \\frac{100}{360}\\left(\\frac{4}{3}\\pi \\cdot 15^3\\right) = 1250\\pi \\approx 3926.99\\text{ cm}^3 \\implies L = \\frac{3926.99}{100} = 39.27\\text{ cm}"
      }
    ]
  },
  {
    "id": "rs1-029",
    "subject": "math",
    "topics": [
      "prisms-cylinders",
      "Calculus"
    ],
    "formulaIds": [
      "rect-prism-vol"
    ],
    "title": "Refresher Set 1 · #29 (Max Open Box Volume)",
    "statement": "An open box is to be constructed from a 12 × 12 inches piece of cardboard by cutting away squares of equal size from the four corners and folding up the sides. Determine the size of the cut out that maximizes the volume of the box.",
    "choices": [
      "A. 2 in",
      "B. 3 in",
      "C. 4 in",
      "D. 1 in"
    ],
    "correctIndex": 0,
    "answer": "A. 2 in",
    "solutionSteps": [
      {
        "text": "Maximize V = x(12 - 2x)²:",
        "latex": "\\frac{dV}{dx} = (12 - 2x)(12 - 6x) = 0 \\implies x = 2\\text{ in}"
      }
    ]
  },
  {
    "id": "rs1-030",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #30 (Installment Payment)",
    "statement": "An electric motor has a cash price of P9,000. It can also be bought on installment basis with down payment of P2000 and with periodic equal payments at the end of every 6 months for 5 years if interest is fixed at 8% compounded semi-annually, how much is each periodic payment?",
    "choices": [
      "A. P122.56",
      "B. P439.56",
      "C. P863",
      "D. P874.32"
    ],
    "correctIndex": 2,
    "answer": "C. P863",
    "solutionSteps": [
      {
        "text": "Balance P = 7000, i = 4%, n = 10:",
        "latex": "A = 7000\\frac{0.04(1.04)^{10}}{(1.04)^{10} - 1} \\approx \\text{P}863"
      }
    ]
  },
  {
    "id": "rs1-031",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #31 (Payback Period)",
    "statement": "A ski resort installs two new ski lift at a cost of P2,250,000. The resort expects annual gross revenue to increase P500,000 while it incurs an annual expense of P50,000 for lift operations and maintenance. What is the payback period?",
    "choices": [
      "A. 4 years",
      "B. 3 years",
      "C. 2 years",
      "D. 5 years"
    ],
    "correctIndex": 3,
    "answer": "D. 5 years",
    "solutionSteps": [
      {
        "text": "Divide investment by net annual savings:",
        "latex": "\\text{Payback} = \\frac{2,250,000}{500,000 - 50,000} = 5\\text{ years}"
      }
    ]
  },
  {
    "id": "rs1-032",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "Refresher Set 1 · #32 (Deck of Cards)",
    "statement": "From a deck of ordinary cards, what is the probability of drawing a spade or face card?",
    "choices": [
      "A. 48.08%",
      "B. 42.31%",
      "C. 5.77%",
      "D. 33.33%"
    ],
    "correctIndex": 1,
    "answer": "B. 42.31%",
    "solutionSteps": [
      {
        "text": "Inclusion-exclusion:",
        "latex": "P = \\frac{13 + 12 - 3}{52} = \\frac{22}{52} \\approx 42.31\\%"
      }
    ]
  },
  {
    "id": "rs1-033",
    "subject": "math",
    "topics": [
      "Thermo & Fluids"
    ],
    "title": "Refresher Set 1 · #33 (Polytropic Index)",
    "statement": "A perfect gas is expanded polytropically with an initial volume and temperature of 0.06 m³ and 147°C respectively. If the final volume and temperature are 0.21 m³ and 21°C respectively, what is the index of the expansion?",
    "choices": [
      "A. 1.285",
      "B. 1.212",
      "C. 1.333",
      "D. 1.400"
    ],
    "correctIndex": 0,
    "answer": "A. 1.285",
    "solutionSteps": [
      {
        "text": "Convert to Kelvin (420 K, 294 K) and solve:",
        "latex": "n - 1 = \\frac{\\ln(294/420)}{\\ln(0.06/0.21)} \\approx 0.285 \\implies n = 1.285"
      }
    ]
  },
  {
    "id": "rs1-034",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #34 (Equation of Value)",
    "statement": "Celestino owes P500 due in 3 years and P800 due in 8 years. He is allowed to settle these obligations by a single payment on the 6th year. Find how much he must pay on the 6th year if money is worth 14% compounded semi-annually.",
    "choices": [
      "A. P1,360.68",
      "B. P1,559.12",
      "C. P1,339.68",
      "D. P1,669.12"
    ],
    "correctIndex": 0,
    "answer": "A. P1,360.68",
    "solutionSteps": [
      {
        "text": "Focal date at year 6 (i = 7% semi-annual):",
        "latex": "X = 500(1.07)^6 + 800(1.07)^{-4} = 750.37 + 610.32 = \\text{P}1,360.68"
      }
    ]
  },
  {
    "id": "rs1-035",
    "subject": "math",
    "topics": [
      "Analytic Geom"
    ],
    "title": "Refresher Set 1 · #35 (Conic Classification)",
    "statement": "If x² + y² - 6x = 0 is a circle, then the equation 3xy = 7 is an equation of:",
    "choices": [
      "A. Parabola",
      "B. Hyperbola",
      "C. Circle",
      "D. Ellipse"
    ],
    "correctIndex": 1,
    "answer": "B. Hyperbola",
    "solutionSteps": [
      {
        "text": "Discriminant B² - 4AC:",
        "latex": "B^2 - 4AC = 3^2 - 4(0)(0) = 9 > 0 \\implies \\text{Hyperbola}"
      }
    ]
  },
  {
    "id": "rs1-036",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #36 (Rate of Discount)",
    "statement": "Cleofas borrowed P2,000.00 from a bank and agreed to pay the loan at the end of one year. The bank discounted the loan and gave him P1850 in cash. Determine the rate of discount.",
    "choices": [
      "A. 3.75%",
      "B. 3.12%",
      "C. 7.50%",
      "D. 1.20%"
    ],
    "correctIndex": 2,
    "answer": "C. 7.50%",
    "solutionSteps": [
      {
        "text": "Discount divided by face value:",
        "latex": "d = \\frac{2000 - 1850}{2000} = 0.075 = 7.50\\%"
      }
    ]
  },
  {
    "id": "rs1-037",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #37 (Cash Price)",
    "statement": "A machine was purchased under these terms: P40,000 down and P5,000 each month for 5 years. If money is worth 12% compounded monthly, what is the cash price of the machine?",
    "choices": [
      "A. P144,775.19",
      "B. P245,775.19",
      "C. P542,775.91",
      "D. P264,775.19"
    ],
    "correctIndex": 3,
    "answer": "D. P264,775.19",
    "solutionSteps": [
      {
        "text": "Down payment + PW of 60 monthly payments at i = 1%:",
        "latex": "CP = 40000 + 5000\\frac{1 - (1.01)^{-60}}{0.01} = \\text{P}264,775.19"
      }
    ]
  },
  {
    "id": "rs1-038",
    "subject": "math",
    "topics": [
      "triangles",
      "circles"
    ],
    "formulaIds": [
      "heron",
      "circle-circumference"
    ],
    "title": "Refresher Set 1 · #38 (Escribed Circle)",
    "statement": "In triangle ABC, side a = 30, b = 35 and c = 40. Find the perimeter of an escribed circle tangent to 35 cm side.",
    "choices": [
      "A. 162.51 cm",
      "B. 172.51 cm",
      "C. 182.51 cm",
      "D. 192.51 cm"
    ],
    "correctIndex": 2,
    "answer": "C. 182.51 cm",
    "solutionSteps": [
      {
        "text": "Semi-perimeter s = 52.5, Heron area A ≈ 508.33:",
        "latex": "r_b = \\frac{A}{s - b} = \\frac{508.33}{52.5 - 35} = 29.047\\text{ cm}"
      },
      {
        "text": "Circumference:",
        "latex": "C = 2\\pi r_b = 182.51\\text{ cm}"
      }
    ]
  },
  {
    "id": "rs1-039",
    "subject": "math",
    "topics": [
      "triangles"
    ],
    "formulaIds": [
      "pythagorean"
    ],
    "title": "Refresher Set 1 · #39 (Extension Ladder)",
    "statement": "A 5-meter extension ladder leans against the wall; the bottom is 3 m from the wall. If the bottom stays at the same place, how much should the ladder be extended so that the top would lean against the wall 2 meter higher?",
    "choices": [
      "A. 1.21 m",
      "B. 1.71 m",
      "C. 0.50 m",
      "D. 0.83095 m"
    ],
    "correctIndex": 1,
    "answer": "B. 1.71 m",
    "solutionSteps": [
      {
        "text": "Initial height h₁ = √(5² - 3²) = 4 m; new height h₂ = 6 m:",
        "latex": "\\Delta L = \\sqrt{3^2 + 6^2} - 5 = \\sqrt{45} - 5 = 1.71\\text{ m}"
      }
    ]
  },
  {
    "id": "rs1-040",
    "subject": "math",
    "topics": [
      "Algebra",
      "Eng Econ"
    ],
    "title": "Refresher Set 1 · #40 (Salary Levels)",
    "statement": "The salary of an employee's job has five levels, each one 5% greater than the one below it. Due to circumstances, the salary of the employee must be reduced from the top (fifth) level to the second level, which means a reduction of P3,000.00 per month. What is the employee's present salary per month?",
    "choices": [
      "A. P22,032.50",
      "B. P23,022.50",
      "C. P22,320.50",
      "D. P22,302.50"
    ],
    "correctIndex": 0,
    "answer": "A. P22,032.50",
    "solutionSteps": [
      {
        "text": "Level 5 vs Level 2 (3 steps of 5%):",
        "latex": "S_5\\left(1 - 1.05^{-3}\\right) = 3000 \\implies S_5 = \\text{P}22,032.50"
      }
    ]
  },
  {
    "id": "rs1-041",
    "subject": "math",
    "topics": [
      "prisms-cylinders",
      "spheres"
    ],
    "formulaIds": [
      "cube-vol",
      "sphere-vol"
    ],
    "title": "Refresher Set 1 · #41 (Cube & Eight Marbles)",
    "statement": "A cubical container that measures 60 mm on a side is tightly packed with eight marbles and is filled with water. All eight marbles are in contact with the walls of the container and the adjacent marbles. All the marbles are the same size. What is the volume of water in the container?",
    "choices": [
      "A. 131,096.51 mm³",
      "B. 102,902.66 mm³",
      "C. 68,641.97 mm³",
      "D. 131,960.51 mm³"
    ],
    "correctIndex": 1,
    "answer": "B. 102,902.66 mm³",
    "solutionSteps": [
      {
        "text": "2×2×2 packing gives marble radius r = 15 mm:",
        "latex": "V_{\\text{water}} = 60^3 - 8\\left(\\frac{4}{3}\\pi \\cdot 15^3\\right) = 216000 - 36000\\pi = 102,902.66\\text{ mm}^3"
      }
    ]
  },
  {
    "id": "rs1-042",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "Refresher Set 1 · #42 (Particle Distance)",
    "statement": "Determine the distance traveled by a particle between a time interval of 0.3 second to 0.5 second if its velocity is v = 12t⁴ + 7/t, where v is in cm/s and t is in seconds.",
    "choices": [
      "A. 3.75 cm",
      "B. 2.84 cm",
      "C. 2.75 cm",
      "D. 3.64 cm"
    ],
    "correctIndex": 3,
    "answer": "D. 3.64 cm",
    "solutionSteps": [
      {
        "text": "Integrate velocity from 0.3 to 0.5 s:",
        "latex": "s = \\int_{0.3}^{0.5}\\left(12t^4 + \\frac{7}{t}\\right)dt = \\left[\\frac{12}{5}t^5 + 7\\ln t\\right]_{0.3}^{0.5} \\approx 3.64\\text{ cm}"
      }
    ]
  },
  {
    "id": "rs1-043",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "Refresher Set 1 · #43 (Age Problem)",
    "statement": "Five years ago, the father is three times as old as his son. Ten years from now, the father will be twice as old as his son. How old is the son 15 years from now?",
    "choices": [
      "A. 35 years old",
      "B. 20 years old",
      "C. 50 years old",
      "D. 38 years old"
    ],
    "correctIndex": 0,
    "answer": "A. 35 years old",
    "solutionSteps": [
      {
        "text": "Solve F - 5 = 3(S - 5) and F + 10 = 2(S + 10):",
        "latex": "3S - 10 = 2S + 10 \\implies S = 20,\\; S + 15 = 35\\text{ years old}"
      }
    ]
  },
  {
    "id": "rs1-044",
    "subject": "math",
    "topics": [
      "triangles",
      "Trigonometry"
    ],
    "title": "Refresher Set 1 · #44 (Two Towers)",
    "statement": "From the top of tower A, the angle of elevation of the top of the tower B is 46°. From the foot of tower B, the angle of elevation of the top of tower A is 28°. Both towers are on a level ground. If the height of tower B is 140 m, how high is tower A?",
    "choices": [
      "A. 47.5 m",
      "B. 44.1 m",
      "C. 42.3 m",
      "D. 38.6 m"
    ],
    "correctIndex": 0,
    "answer": "A. 47.5 m",
    "solutionSteps": [
      {
        "text": "Eliminate horizontal distance d = h / tan 28°:",
        "latex": "h = \\frac{140}{1 + \\frac{\\tan 46^\\circ}{\\tan 28^\\circ}} \\approx 47.5\\text{ m}"
      }
    ]
  },
  {
    "id": "rs1-045",
    "subject": "math",
    "topics": [
      "Calculus",
      "Analytic Geom"
    ],
    "title": "Refresher Set 1 · #45 (Tangent to Hyperbola)",
    "statement": "Find the equation of line tangent to the hyperbola 3x² - 2y² + 4x + 25 = 0 at P(1, 4).",
    "choices": [
      "A. 2x - 8y + 21 = 0",
      "B. 3x - 8y + 23 = 0",
      "C. 4x - 8y + 25 = 0",
      "D. 5x - 8y + 27 = 0"
    ],
    "correctIndex": 3,
    "answer": "D. 5x - 8y + 27 = 0",
    "solutionSteps": [
      {
        "text": "Slope at (1, 4):",
        "latex": "6x - 4yy' + 4 = 0 \\implies y' = \\frac{10}{16} = \\frac{5}{8}"
      },
      {
        "text": "Point-slope form:",
        "latex": "y - 4 = \\frac{5}{8}(x - 1) \\implies 5x - 8y + 27 = 0"
      }
    ]
  },
  {
    "id": "rs1-046",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #46 (Acid Test Ratio)",
    "statement": "What is the acid test ratio?",
    "choices": [
      "A. The ratio of owner's equity to total current liabilities",
      "B. The ratio of all assets to actual current liabilities",
      "C. The ratio of current assets (exclusive of inventory) to the total current liabilities",
      "D. The ratio of gross margin to operating, sales, and administrative expenses"
    ],
    "correctIndex": 2,
    "answer": "C. The ratio of current assets (exclusive of inventory) to the total current liabilities"
  },
  {
    "id": "rs1-047",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #47 (Voltage)",
    "statement": "How do you call the energy required to move 1 Coulomb of charge through an element?",
    "choices": [
      "A. Current",
      "B. Voltage",
      "C. Power",
      "D. Resonance"
    ],
    "correctIndex": 1,
    "answer": "B. Voltage"
  },
  {
    "id": "rs1-048",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "Refresher Set 1 · #48 (Fibonacci)",
    "statement": "This is a number sequence where the succeeding term is obtained by adding the last pair of preceding terms, such as the sequence (1, 1, 2, 3, 5, 8, ...). How do you call this number sequence?",
    "choices": [
      "A. Euler's number",
      "B. Fermat number",
      "C. Fibonacci number",
      "D. Fourier series"
    ],
    "correctIndex": 2,
    "answer": "C. Fibonacci number"
  },
  {
    "id": "rs1-049",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "Refresher Set 1 · #49 (Trivial Solutions)",
    "statement": "If the roots of an equation are zero, then how do you classify the solutions?",
    "choices": [
      "A. Extraneous solutions",
      "B. Trivial solutions",
      "C. Conditional solutions",
      "D. Ambiguous solutions"
    ],
    "correctIndex": 1,
    "answer": "B. Trivial solutions"
  },
  {
    "id": "rs1-050",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #50 (Current)",
    "statement": "In electricity, how do you call the rate of charge flow?",
    "choices": [
      "A. Potential difference",
      "B. Current",
      "C. Voltage",
      "D. Power"
    ],
    "correctIndex": 1,
    "answer": "B. Current"
  },
  {
    "id": "rs1-051",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #51 (KCL)",
    "statement": "This law in electrical circuits states, \"The algebraic sum of currents entering a node (or a closed boundary) is zero.\" How do you call this law?",
    "choices": [
      "A. Kirchhoff's current law",
      "B. Ohm's current law",
      "C. Kirchhoff's voltage law",
      "D. Ohm's voltage law"
    ],
    "correctIndex": 0,
    "answer": "A. Kirchhoff's current law"
  },
  {
    "id": "rs1-052",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #52 (KVL)",
    "statement": "This law in electrical circuits states, \"The algebraic sum of all voltages around a closed path (or loop) is zero.\" How do you call this law?",
    "choices": [
      "A. Kirchhoff's current law",
      "B. Ohm's current law",
      "C. Kirchhoff's voltage law",
      "D. Ohm's voltage law"
    ],
    "correctIndex": 2,
    "answer": "C. Kirchhoff's voltage law"
  },
  {
    "id": "rs1-053",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #53 (Conductance)",
    "statement": "In electrical, what is the SI unit of conductance?",
    "choices": [
      "A. Ohm",
      "B. Mho",
      "C. Siemens",
      "D. Ampere"
    ],
    "correctIndex": 2,
    "answer": "C. Siemens"
  },
  {
    "id": "rs1-054",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #54 (1 Ampere)",
    "statement": "Which of the following is the equivalent of 1 Ampere?",
    "choices": [
      "A. 1 Coulomb per second",
      "B. 1 Joule per Coulomb",
      "C. 1 Volt per Ampere",
      "D. 1 Ampere per Coulomb"
    ],
    "correctIndex": 0,
    "answer": "A. 1 Coulomb per second"
  },
  {
    "id": "rs1-055",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "Refresher Set 1 · #55 (Factoring)",
    "statement": "This is the process of expressing a polynomial as the product of another polynomial or monomial of lower degree. What is this mathematical process?",
    "choices": [
      "A. Decomposition",
      "B. Rationalization",
      "C. Factoring",
      "D. Polynomial damping"
    ],
    "correctIndex": 2,
    "answer": "C. Factoring"
  },
  {
    "id": "rs1-056",
    "subject": "math",
    "topics": [
      "Calculus",
      "Elements"
    ],
    "title": "Refresher Set 1 · #56 (Inflection Point)",
    "statement": "This is a point where the concavity of a curve changes or when the slope of the curve is neither increasing nor decreasing. What is this point commonly called?",
    "choices": [
      "A. Maximum point",
      "B. Minimum point",
      "C. Point of tangency",
      "D. Point of inflection"
    ],
    "correctIndex": 3,
    "answer": "D. Point of inflection"
  },
  {
    "id": "rs1-057",
    "subject": "math",
    "topics": [
      "Analytic Geom",
      "Elements"
    ],
    "title": "Refresher Set 1 · #57 (Transverse Axis)",
    "statement": "How do you call the axis of the hyperbola that passes through the center, the foci and vertices?",
    "choices": [
      "A. Transverse axis",
      "B. Conjugate axis",
      "C. Asymptotic axis",
      "D. Major axis"
    ],
    "correctIndex": 0,
    "answer": "A. Transverse axis"
  },
  {
    "id": "rs1-058",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "Refresher Set 1 · #58 (Irrational)",
    "statement": "What is a number which could not be expressed as a quotient of two integers?",
    "choices": [
      "A. Natural",
      "B. Rational",
      "C. Irrational",
      "D. Surd"
    ],
    "correctIndex": 2,
    "answer": "C. Irrational"
  },
  {
    "id": "rs1-059",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #59 (SI Prefixes)",
    "statement": "How do you call the opposite of the prefix nano?",
    "choices": [
      "A. Peta",
      "B. Tera",
      "C. Giga",
      "D. Hexa"
    ],
    "correctIndex": 2,
    "answer": "C. Giga"
  },
  {
    "id": "rs1-060",
    "subject": "math",
    "topics": [
      "triangles",
      "Elements"
    ],
    "title": "Refresher Set 1 · #60 (Scalene Triangle)",
    "statement": "What do you call a triangle having three unequal sides?",
    "choices": [
      "A. Obtuse",
      "B. Oblique",
      "C. Scalene",
      "D. Isosceles"
    ],
    "correctIndex": 2,
    "answer": "C. Scalene"
  },
  {
    "id": "rs1-061",
    "subject": "math",
    "topics": [
      "Analytic Geom",
      "Elements"
    ],
    "title": "Refresher Set 1 · #61 (Abscissa)",
    "statement": "How do you call the distance of a point from the y-axis?",
    "choices": [
      "A. Polar distance",
      "B. Coordinate",
      "C. Abscissa",
      "D. Ordinate"
    ],
    "correctIndex": 2,
    "answer": "C. Abscissa"
  },
  {
    "id": "rs1-062",
    "subject": "math",
    "topics": [
      "Prob & Stat",
      "Elements"
    ],
    "title": "Refresher Set 1 · #62 (Mode)",
    "statement": "This is the measure of central tendency defined as the most frequent score. How do you call this measure of central tendency?",
    "choices": [
      "A. Median",
      "B. Mode",
      "C. Mean",
      "D. Deviation"
    ],
    "correctIndex": 1,
    "answer": "B. Mode"
  },
  {
    "id": "rs1-063",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #63 (1 Mil)",
    "statement": "Which of the following is the equivalent of 1 mil?",
    "choices": [
      "A. One-tenth of an inch",
      "B. One-thousandth of an inch",
      "C. One millionth of an inch",
      "D. One-half of an inch"
    ],
    "correctIndex": 1,
    "answer": "B. One-thousandth of an inch"
  },
  {
    "id": "rs1-064",
    "subject": "math",
    "topics": [
      "polygons",
      "Elements"
    ],
    "title": "Refresher Set 1 · #64 (Decagon)",
    "statement": "A polygon with ten sides is said to be:",
    "choices": [
      "A. Dodecagon",
      "B. Decagon",
      "C. Decahedron",
      "D. Dodecahedron"
    ],
    "correctIndex": 1,
    "answer": "B. Decagon"
  },
  {
    "id": "rs1-065",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "Refresher Set 1 · #65 (Base 12)",
    "statement": "Any number expressed in place-value notation with base 12 is known as:",
    "choices": [
      "A. Duodecimal",
      "B. Deontic",
      "C. Decile",
      "D. Dedekind"
    ],
    "correctIndex": 0,
    "answer": "A. Duodecimal"
  },
  {
    "id": "rs1-066",
    "subject": "math",
    "topics": [
      "Calculus",
      "Elements"
    ],
    "title": "Refresher Set 1 · #66 (Derivative Term)",
    "statement": "Another name for derivative is said to be:",
    "choices": [
      "A. Differential manifold",
      "B. Partial derivative",
      "C. Differential form",
      "D. Differential coefficient"
    ],
    "correctIndex": 3,
    "answer": "D. Differential coefficient"
  },
  {
    "id": "rs1-067",
    "subject": "math",
    "topics": [
      "quadrilaterals",
      "Elements"
    ],
    "title": "Refresher Set 1 · #67 (Rhombus)",
    "statement": "Another term for rhombus is said to be:",
    "choices": [
      "A. Dichotomy",
      "B. Diamond",
      "C. Cyclic quadrilateral",
      "D. Bi-rectangular"
    ],
    "correctIndex": 1,
    "answer": "B. Diamond"
  },
  {
    "id": "rs1-068",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #68 (Prefix 10×)",
    "statement": "A prefix denoting a multiple of ten times any of the physical units of the International System.",
    "choices": [
      "A. Deka",
      "B. Nano",
      "C. Hecto",
      "D. Exa"
    ],
    "correctIndex": 0,
    "answer": "A. Deka"
  },
  {
    "id": "rs1-069",
    "subject": "math",
    "topics": [
      "Elements"
    ],
    "title": "Refresher Set 1 · #69 (Plane Geometry)",
    "statement": "The father of plane geometry.",
    "choices": [
      "A. Euclid",
      "B. Pythagoras",
      "C. Aristotle",
      "D. Galileo"
    ],
    "correctIndex": 0,
    "answer": "A. Euclid"
  },
  {
    "id": "rs1-070",
    "subject": "math",
    "topics": [
      "triangles",
      "Elements"
    ],
    "formulaIds": [
      "law-of-sines"
    ],
    "title": "Refresher Set 1 · #70 (Ambiguous Case)",
    "statement": "This is the case of a solution of a plane triangle where the given data leads to two solutions. How do you call this case?",
    "choices": [
      "A. Ambiguous case",
      "B. Quadratic case",
      "C. Extraneous case",
      "D. Conditional case"
    ],
    "correctIndex": 0,
    "answer": "A. Ambiguous case"
  },
  {
    "id": "rs1-071",
    "subject": "math",
    "topics": [
      "polygons",
      "Elements"
    ],
    "title": "Refresher Set 1 · #71 (Convex Polygon)",
    "statement": "It is a type of polygon in which each interior angle must be less than or equal to 180°, and all vertices point outwards away from the interior. How do you call this polygon?",
    "choices": [
      "A. Concave polygon",
      "B. Convex polygon",
      "C. Regular polygon",
      "D. Irregular polygon"
    ],
    "correctIndex": 1,
    "answer": "B. Convex polygon"
  },
  {
    "id": "rs1-072",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #72 (Deferred Annuity)",
    "statement": "It is a series of equal payments occurring at equal intervals of time where the first payment is made after several periods. How do you call this payment?",
    "choices": [
      "A. Deferred annuity",
      "B. Delayed annuity",
      "C. Progressive annuity",
      "D. Simple annuity"
    ],
    "correctIndex": 0,
    "answer": "A. Deferred annuity"
  },
  {
    "id": "rs1-073",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #73 (Collective Bargaining)",
    "statement": "What do you think is the negotiation of wage rates, conditions of employment, etc. by representatives of the labor force and management?",
    "choices": [
      "A. Union trade",
      "B. Union rally",
      "C. Collective bargaining",
      "D. Cooperative"
    ],
    "correctIndex": 2,
    "answer": "C. Collective bargaining"
  },
  {
    "id": "rs1-074",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #74 (Registered Bond)",
    "statement": "How do you call a type of bond where the corporation's owner name is recorded and the interest is paid periodically to the owners without their asking for it?",
    "choices": [
      "A. Registered bond",
      "B. Preferred bond",
      "C. Incorporator's bond",
      "D. Bail bond"
    ],
    "correctIndex": 0,
    "answer": "A. Registered bond"
  },
  {
    "id": "rs1-075",
    "subject": "math",
    "topics": [
      "Calculus",
      "Elements"
    ],
    "title": "Refresher Set 1 · #75 (Logarithmic Integral)",
    "statement": "How do you call the integral of any quotient whose numerator is the differential of the denominator?",
    "choices": [
      "A. Co-logarithm",
      "B. Logarithm",
      "C. Product",
      "D. Derivative"
    ],
    "correctIndex": 1,
    "answer": "B. Logarithm"
  },
  {
    "id": "rs1-076",
    "subject": "math",
    "topics": [
      "polygons"
    ],
    "title": "Refresher Set 1 · #76 (Polygon Diagonals)",
    "statement": "What is a regular polygon that has 27 diagonals?",
    "choices": [
      "A. Nonagon",
      "B. Hexagon",
      "C. Pentagon",
      "D. Heptagon"
    ],
    "correctIndex": 0,
    "answer": "A. Nonagon",
    "solutionSteps": [
      {
        "text": "Number of diagonals D = n(n - 3)/2:",
        "latex": "\\frac{n(n - 3)}{2} = 27 \\implies n(n - 3) = 54 \\implies n = 9 \\text{ (Nonagon)}"
      }
    ]
  },
  {
    "id": "rs1-077",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "Refresher Set 1 · #77 (Stirling's Approximation)",
    "statement": "How do you call the formula used to compute the value of n factorial, which is in symbolic form (n!), where n is a large number?",
    "choices": [
      "A. Matheson formula",
      "B. Diophantine formula",
      "C. Richardson-Duchman formula",
      "D. Stirling's Approximation"
    ],
    "correctIndex": 3,
    "answer": "D. Stirling's Approximation"
  },
  {
    "id": "rs1-078",
    "subject": "math",
    "topics": [
      "Thermo & Fluids",
      "Elements"
    ],
    "title": "Refresher Set 1 · #78 (Buoyancy)",
    "statement": "What is the reason why an Ivory soap floats in water?",
    "choices": [
      "A. All matter has mass",
      "B. The specific gravity of Ivory soap is greater than that of water",
      "C. The density of Ivory soap is unity",
      "D. The specific gravity of Ivory soap is less than that of water"
    ],
    "correctIndex": 3,
    "answer": "D. The specific gravity of Ivory soap is less than that of water"
  },
  {
    "id": "rs1-079",
    "subject": "math",
    "topics": [
      "solids-general",
      "Elements"
    ],
    "title": "Refresher Set 1 · #79 (Dihedral Angle)",
    "statement": "When two planes intersect with each other, the amount of divergence between the two planes is expressed by measuring the:",
    "choices": [
      "A. Reflex angle",
      "B. Dihedral angle",
      "C. Polyhedral angle",
      "D. Plane angle"
    ],
    "correctIndex": 1,
    "answer": "B. Dihedral angle"
  },
  {
    "id": "rs1-080",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #80 (Break-even Point)",
    "statement": "What do you think is the output or sales at which income is insufficient to equal operating cost?",
    "choices": [
      "A. Break-even point",
      "B. Depreciation",
      "C. Investment",
      "D. Cash flow"
    ],
    "correctIndex": 0,
    "answer": "A. Break-even point"
  },
  {
    "id": "rs1-081",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #81 (Salvage Value)",
    "statement": "What is an estimate of an asset's net market value at the end of its estimated life?",
    "choices": [
      "A. Book value",
      "B. Depreciation",
      "C. Salvage value",
      "D. Cash flow"
    ],
    "correctIndex": 2,
    "answer": "C. Salvage value"
  },
  {
    "id": "rs1-082",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #82 (Depletion)",
    "statement": "What do you think is the lessening of the value of an asset due to a decrease in the quantity available, as in coal, oil, and timber in forests?",
    "choices": [
      "A. Depletion",
      "B. Amortization",
      "C. Depreciation",
      "D. Investment"
    ],
    "correctIndex": 0,
    "answer": "A. Depletion"
  },
  {
    "id": "rs1-083",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #83 (Depreciation Recovery)",
    "statement": "What can you say about the present worth of all depreciation over the economic life of the item?",
    "choices": [
      "A. Maintenance",
      "B. Capital recovery",
      "C. Annuity",
      "D. Depreciation recovery"
    ],
    "correctIndex": 3,
    "answer": "D. Depreciation recovery"
  },
  {
    "id": "rs1-084",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #84 (Escalatory Clause)",
    "statement": "What do you think is the provision in the contract that indicates the possible adjustment of material cost and labor cost?",
    "choices": [
      "A. Secondary clause",
      "B. Specification",
      "C. Escalatory clause",
      "D. General provision"
    ],
    "correctIndex": 2,
    "answer": "C. Escalatory clause"
  },
  {
    "id": "rs1-085",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #85 (Appraisal)",
    "statement": "This is the process of determining the value of certain property for specific reasons. Guess, what is this?",
    "choices": [
      "A. Amortization",
      "B. Investment",
      "C. Appraisal",
      "D. Depreciation"
    ],
    "correctIndex": 2,
    "answer": "C. Appraisal"
  },
  {
    "id": "rs1-086",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #86 (Consumer Goods)",
    "statement": "How do you call those products or services that are directly used by people to satisfy their wants?",
    "choices": [
      "A. Consumer goods and services",
      "B. Producer goods and services",
      "C. Necessity products and services",
      "D. Luxury products and services"
    ],
    "correctIndex": 0,
    "answer": "A. Consumer goods and services"
  },
  {
    "id": "rs1-087",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #87 (Producer Goods)",
    "statement": "These are used to produce consumer goods and services. Guess, what are these?",
    "choices": [
      "A. Consumer goods and services",
      "B. Producer goods and services",
      "C. Necessity products and services",
      "D. Luxury products and services"
    ],
    "correctIndex": 1,
    "answer": "B. Producer goods and services"
  },
  {
    "id": "rs1-088",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #88 (Necessity Products)",
    "statement": "What do you think are those products or services that are required to support human life and activities that will be purchased in somewhat the same quantity even though the price varies considerably?",
    "choices": [
      "A. Consumer goods and services",
      "B. Producer goods and services",
      "C. Necessity products and services",
      "D. Luxury products and services"
    ],
    "correctIndex": 2,
    "answer": "C. Necessity products and services"
  },
  {
    "id": "rs1-089",
    "subject": "math",
    "topics": [
      "prisms-cylinders",
      "Elements"
    ],
    "title": "Refresher Set 1 · #89 (Cylindroid)",
    "statement": "How do you call a cylinder with elliptical cross section?",
    "choices": [
      "A. Ellipsoid",
      "B. Cylindroid",
      "C. Hyperboloid",
      "D. Paraboloid"
    ],
    "correctIndex": 1,
    "answer": "B. Cylindroid"
  },
  {
    "id": "rs1-090",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #90 (Monopsony)",
    "statement": "How do you call a market whereby there is only one buyer of an item for which there are no goods substitutes?",
    "choices": [
      "A. Monopoly",
      "B. Monopsony",
      "C. Oligopoly",
      "D. Oligopsony"
    ],
    "correctIndex": 1,
    "answer": "B. Monopsony"
  },
  {
    "id": "rs1-091",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #91 (Dielectric Charge)",
    "statement": "Which statement about a charge placed on a dielectric material is true?",
    "choices": [
      "A. The charge increases the conductivity of the material",
      "B. The charge is confined to the region in which the charge was placed",
      "C. The charge is immediately lost to the atmosphere",
      "D. The charge is instantly carried to the material's surface"
    ],
    "correctIndex": 1,
    "answer": "B. The charge is confined to the region in which the charge was placed"
  },
  {
    "id": "rs1-092",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #92 (Magnetic Field Lines)",
    "statement": "Which of the following is not a property of magnetic field lines?",
    "choices": [
      "A. Magnetic field lines have no beginnings and no ends",
      "B. The lines cross themselves only at right angles",
      "C. The lines intersect surfaces of equal intensity at right angles",
      "D. The field is stronger where the lines are closer together"
    ],
    "correctIndex": 1,
    "answer": "B. The lines cross themselves only at right angles"
  },
  {
    "id": "rs1-093",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #93 (Tesla)",
    "statement": "Tesla is a unit of which of the following?",
    "choices": [
      "A. Magnetic induction",
      "B. Inductance",
      "C. Capacitance",
      "D. Magnetic flux"
    ],
    "correctIndex": 0,
    "answer": "A. Magnetic induction"
  },
  {
    "id": "rs1-094",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #94 (Pole Pitch)",
    "statement": "What is a pole pitch?",
    "choices": [
      "A. The angle at which the pole windings are wound",
      "B. The space on the stator allocated to two poles",
      "C. The space on the stator allocated to one pole",
      "D. The mica used to insulate the poles from each other"
    ],
    "correctIndex": 2,
    "answer": "C. The space on the stator allocated to one pole"
  },
  {
    "id": "rs1-095",
    "subject": "math",
    "topics": [
      "polygons",
      "Elements"
    ],
    "title": "Refresher Set 1 · #95 (10,000-gon)",
    "statement": "How do you call a polygon with 10,000 sides?",
    "choices": [
      "A. Hectogon",
      "B. Chiliagon",
      "C. Myriagon",
      "D. Octacontagon"
    ],
    "correctIndex": 2,
    "answer": "C. Myriagon"
  },
  {
    "id": "rs1-096",
    "subject": "math",
    "topics": [
      "triangles",
      "Elements"
    ],
    "title": "Refresher Set 1 · #96 (Cevian)",
    "statement": "Any line segment joining a vertex of a triangle to a point on the opposite side is called as:",
    "choices": [
      "A. Newton line",
      "B. Secant",
      "C. Cevian",
      "D. Euclidian line"
    ],
    "correctIndex": 2,
    "answer": "C. Cevian"
  },
  {
    "id": "rs1-097",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "Refresher Set 1 · #97 (Force)",
    "statement": "It is any influence capable of producing a change in the motion of an object.",
    "choices": [
      "A. Force",
      "B. Acceleration",
      "C. Friction",
      "D. Velocity"
    ],
    "correctIndex": 0,
    "answer": "A. Force"
  },
  {
    "id": "rs1-098",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "Refresher Set 1 · #98 (Initial Working Capital)",
    "statement": "How do you call the amount needed at the beginning of operations that permits the enterprise to begin functioning before it receives any income from the sales of its product or service?",
    "choices": [
      "A. Initial working capital",
      "B. Regular working capital",
      "C. Equity",
      "D. Annuity"
    ],
    "correctIndex": 0,
    "answer": "A. Initial working capital"
  },
  {
    "id": "rs1-099",
    "subject": "math",
    "topics": [
      "Analytic Geom",
      "Elements"
    ],
    "title": "Refresher Set 1 · #99 (Translation of Axes)",
    "statement": "In the problem of writing the equation of a certain curve with respect to another set of axes in which the new axes are parallel to the original axes and similarly directed, this is known as:",
    "choices": [
      "A. Translation of axes",
      "B. Reversal of axes",
      "C. Notation of axes",
      "D. Relocation of axes"
    ],
    "correctIndex": 0,
    "answer": "A. Translation of axes"
  },
  {
    "id": "rs1-100",
    "subject": "math",
    "topics": [
      "solids-general",
      "Elements"
    ],
    "formulaIds": [
      "torus-vol"
    ],
    "title": "Refresher Set 1 · #100 (Torus)",
    "statement": "How do you call a ring-shaped surface or solid obtained by rotating a circle about a coplanar line that does not intersect it?",
    "choices": [
      "A. Torus",
      "B. Annulus",
      "C. Circoloid",
      "D. Annular"
    ],
    "correctIndex": 0,
    "answer": "A. Torus"
  }
];

if (window.FormulaRegistry) {
  window.FormulaRegistry.registerProblems(HARDCODED_PROBLEMS);
}
