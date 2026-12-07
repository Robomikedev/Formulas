/**
 * =========================================================================
 * HARDCODED PRACTICE PROBLEMS (User-Submitted)
 * Neutral titles; set & concept labels stored in hidden metadata (set, tags)
 * =========================================================================
 */
const HARDCODED_PROBLEMS = [
  {
    "id": "rs1-001",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "#1",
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
        "text": "Write the root mean square (RMS) formula:",
        "latex": "\\text{RMS} = \\sqrt{\\frac{\\sum x_i^2}{n}}"
      },
      {
        "text": "Square each value and sum:",
        "latex": "9^2 + 11^2 + 23^2 + 35^2 = 81 + 121 + 529 + 1225 = 1956"
      },
      {
        "text": "Divide by n = 4 and take the square root:",
        "latex": "\\text{RMS} = \\sqrt{\\frac{1956}{4}} = \\sqrt{489} \\approx 22.11"
      }
    ],
    "given": [
      "x = {9, 11, 23, 35}",
      "n = 4"
    ],
    "num": 1,
    "set": "refresher-1",
    "tags": [
      "RMS"
    ]
  },
  {
    "id": "rs1-002",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "#2",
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
        "text": "Integrate term-by-term:",
        "latex": "\\int (x^3 + x^5 + \\sin x)\\,dx = \\frac{x^4}{4} + \\frac{x^6}{6} - \\cos x"
      },
      {
        "text": "Evaluate at the upper limit x = 2 (in radians):",
        "latex": "F(2) = \\frac{16}{4} + \\frac{64}{6} - \\cos(2) = 4 + 10.6667 - (-0.4161) = 15.0828"
      },
      {
        "text": "Evaluate at the lower limit x = -1:",
        "latex": "F(-1) = \\frac{1}{4} + \\frac{1}{6} - \\cos(-1) = 0.25 + 0.1667 - 0.5403 = -0.1236"
      },
      {
        "text": "Subtract F(-1) from F(2):",
        "latex": "F(2) - F(-1) = 15.0828 - (-0.1236) = 15.2064 \\approx 15.21"
      }
    ],
    "given": [
      "f(x) = x³ + x⁵ + sin x",
      "limits: [-1, 2] (radians)"
    ],
    "num": 2,
    "set": "refresher-1",
    "tags": [
      "Definite Integral"
    ]
  },
  {
    "id": "rs1-003",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "#3",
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
        "text": "Translate the verbal statement into an equation:",
        "latex": "\\frac{2x - 6}{2} = 20"
      },
      {
        "text": "Simplify the left side by dividing each term by 2:",
        "latex": "x - 3 = 20"
      },
      {
        "text": "Solve for x:",
        "latex": "x = 20 + 3 = 23"
      }
    ],
    "given": [
      "Operations: (2x - 6) / 2 = 20"
    ],
    "num": 3,
    "set": "refresher-1",
    "tags": [
      "Number Problem"
    ]
  },
  {
    "id": "rs1-004",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#4",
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
        "text": "Convert 6% compounded annually to an equivalent monthly rate:",
        "latex": "i_m = (1 + 0.06)^{1/12} - 1 = 0.00486755"
      },
      {
        "text": "Write the capital recovery (amortization) formula:",
        "latex": "A = P \\frac{i_m(1 + i_m)^n}{(1 + i_m)^n - 1}"
      },
      {
        "text": "Substitute P = 50,000 and n = 120:",
        "latex": "A = 50000 \\cdot \\frac{0.00486755(1.06)^{10}}{(1.06)^{10} - 1} = 551.12 \\approx \\text{P}551.10"
      }
    ],
    "given": [
      "P = P50,000",
      "r = 6% effective annual",
      "n = 10 × 12 = 120 months"
    ],
    "num": 4,
    "set": "refresher-1",
    "tags": [
      "Loan Amortization"
    ]
  },
  {
    "id": "rs1-005",
    "subject": "math",
    "topics": [
      "Trigonometry"
    ],
    "title": "#5",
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
        "text": "Compare against the standard sinusoidal form y = A sin(Bx):",
        "latex": "A = 5,\\quad B = 4"
      },
      {
        "text": "Add amplitude A and frequency coefficient B (board exam convention):",
        "latex": "A + B = 5 + 4 = 9"
      }
    ],
    "given": [
      "y = 5 sin(4x)"
    ],
    "num": 5,
    "set": "refresher-1",
    "tags": [
      "Sine Wave"
    ]
  },
  {
    "id": "rs1-006",
    "subject": "math",
    "topics": [
      "circles",
      "Analytic Geom"
    ],
    "title": "#6",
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
        "text": "Group x and y terms and move the constant:",
        "latex": "(x^2 - 6x) + (y^2 + 4y) = 23"
      },
      {
        "text": "Complete the square for both variables:",
        "latex": "(x - 3)^2 + (y + 2)^2 = 23 + 9 + 4 = 36"
      },
      {
        "text": "Extract radius r and double it for diameter d:",
        "latex": "r = \\sqrt{36} = 6 \\implies d = 2r = 12\\text{ units}"
      }
    ],
    "given": [
      "x² + y² - 6x + 4y - 23 = 0"
    ],
    "num": 6,
    "set": "refresher-1",
    "tags": [
      "Circle Diameter"
    ]
  },
  {
    "id": "rs1-007",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#7",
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
        "text": "Determine periodic rate i and total periods n:",
        "latex": "i = \\frac{12\\%}{2} = 6\\% = 0.06,\\quad n = 8 \\times 2 = 16"
      },
      {
        "text": "Apply the single-payment present worth formula:",
        "latex": "P = \\frac{F}{(1 + i)^n}"
      },
      {
        "text": "Substitute and evaluate:",
        "latex": "P = \\frac{6000}{(1.06)^{16}} = \\frac{6000}{2.54035} = \\text{P}2,361.88"
      }
    ],
    "given": [
      "F = P6,000",
      "t = 8 years",
      "j = 12% semi-annual"
    ],
    "num": 7,
    "set": "refresher-1",
    "tags": [
      "Present Value"
    ]
  },
  {
    "id": "rs1-008",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "#8",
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
        "text": "Use permutations of indistinguishable objects:",
        "latex": "P = \\frac{n!}{n_1!\\,n_2!\\,\\cdots\\,n_k!}"
      },
      {
        "text": "Substitute letter counts (11 total; E:3, N:3, G:2, I:2):",
        "latex": "P = \\frac{11!}{3!\\,3!\\,2!\\,2!} = \\frac{39,916,800}{6 \\times 6 \\times 2 \\times 2}"
      },
      {
        "text": "Simplify:",
        "latex": "P = \\frac{39,916,800}{144} = 277,200"
      }
    ],
    "given": [
      "Word: ENGINEERING (n = 11)",
      "Repeats: E=3, N=3, G=2, I=2, R=1"
    ],
    "num": 8,
    "set": "refresher-1",
    "tags": [
      "Permutations"
    ]
  },
  {
    "id": "rs1-009",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "#9",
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
        "text": "Combine like x² terms or factor as a difference of squares:",
        "latex": "9(x + y)^2 - 16x^2 = 0 \\implies [3(x+y) - 4x][3(x+y) + 4x] = 0"
      },
      {
        "text": "Solve the linear branches for y:",
        "latex": "3y - x = 0 \\implies y = \\frac{1}{3}x \\quad\\text{or}\\quad 3y + 7x = 0 \\implies y = -\\frac{7}{3}x"
      },
      {
        "text": "Differentiate implicitly to confirm the positive-slope branch:",
        "latex": "18(x+y)(1+y') - 32x = 0 \\implies y' = \\frac{1}{3}"
      }
    ],
    "given": [
      "9x² + 18xy + 9y² - 16x² = 0"
    ],
    "num": 9,
    "set": "refresher-1",
    "tags": [
      "Implicit Differentiation"
    ]
  },
  {
    "id": "rs1-010",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#10",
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
        "text": "Write the simple interest future-to-present formula:",
        "latex": "P = \\frac{F}{1 + rt}"
      },
      {
        "text": "Convert 7 months to years and substitute:",
        "latex": "P = \\frac{70000}{1 + 0.12\\left(\\frac{7}{12}\\right)} = \\frac{70000}{1 + 0.07}"
      },
      {
        "text": "Divide to get present worth:",
        "latex": "P = \\frac{70000}{1.07} = \\text{P}65,420.56"
      }
    ],
    "given": [
      "F = P70,000",
      "r = 12% simple",
      "t = 7/12 year"
    ],
    "num": 10,
    "set": "refresher-1",
    "tags": [
      "Simple Interest PW"
    ]
  },
  {
    "id": "rs1-011",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "#11",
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
        "text": "Prime-factorize both denominators:",
        "latex": "12 = 2^2 \\times 3,\\quad 16 = 2^4"
      },
      {
        "text": "Take the highest power of every prime factor:",
        "latex": "\\text{LCD} = \\text{LCM}(12, 16) = 2^4 \\times 3 = 48"
      }
    ],
    "given": [
      "Fractions: 1/12 and 1/16"
    ],
    "num": 11,
    "set": "refresher-1",
    "tags": [
      "LCD"
    ]
  },
  {
    "id": "rs1-012",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "#12",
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
        "text": "Probability that the first ball is white:",
        "latex": "P(W_1) = \\frac{4}{9}"
      },
      {
        "text": "Conditional probability that the second ball is also white:",
        "latex": "P(W_2 \\mid W_1) = \\frac{3}{8}"
      },
      {
        "text": "Multiply for joint probability:",
        "latex": "P(W_1 \\cap W_2) = \\frac{4}{9} \\times \\frac{3}{8} = \\frac{12}{72} = \\frac{1}{6} \\approx 0.16667"
      }
    ],
    "given": [
      "White = 4",
      "Red = 5",
      "Total = 9",
      "Draw = 2 without replacement"
    ],
    "num": 12,
    "set": "refresher-1",
    "tags": [
      "Probability"
    ]
  },
  {
    "id": "rs1-013",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "#13",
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
        "text": "At 3:00, the hour hand is 15 minute-marks ahead of 12. Let x = minutes past 3:00:",
        "latex": "x - \\left(15 + \\frac{x}{12}\\right) = 30"
      },
      {
        "text": "Combine x terms:",
        "latex": "\\frac{11}{12}x = 45 \\implies x = \\frac{540}{11}"
      },
      {
        "text": "Convert to decimal minutes:",
        "latex": "x = 49.09\\text{ min} \\implies 3\\text{:}49.09"
      }
    ],
    "given": [
      "Hour interval: 3:00 to 4:00",
      "Condition: Opposite (180° = 30 min apart)"
    ],
    "num": 13,
    "set": "refresher-1",
    "tags": [
      "Clock Problem"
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
    "title": "#14",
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
        "text": "Compare rope reach against the triangular boundary:",
        "latex": "r = 15\\text{ m} = a \\implies \\text{rope reaches every point inside the grass plot}"
      },
      {
        "text": "Apply the equilateral triangle area formula:",
        "latex": "A = \\frac{\\sqrt{3}}{4}a^2"
      },
      {
        "text": "Substitute a = 15 m:",
        "latex": "A = \\frac{\\sqrt{3}}{4}(15)^2 = \\frac{225\\sqrt{3}}{4} = 97.43\\text{ m}^2"
      }
    ],
    "given": [
      "Equilateral triangle side a = 15 m",
      "Rope length r = 15 m at one corner"
    ],
    "num": 14,
    "set": "refresher-1",
    "tags": [
      "Equilateral Grass Area"
    ]
  },
  {
    "id": "rs1-015",
    "subject": "math",
    "topics": [
      "Thermo & Fluids"
    ],
    "title": "#15",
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
        "text": "Convert radius to pipe diameter in meters:",
        "latex": "D = 2(0.254\\text{ m}) = 0.508\\text{ m}"
      },
      {
        "text": "Compute the Reynolds number:",
        "latex": "Re = \\frac{\\rho v D}{\\mu} = \\frac{1000(10)(0.508)}{1.131 \\times 10^{-2}} \\approx 449,160"
      },
      {
        "text": "Classify using internal pipe-flow thresholds (Re < 2100 laminar, Re > 4000 turbulent):",
        "latex": "Re \\approx 449,160 \\gg 4000 \\implies \\text{Turbulent}"
      }
    ],
    "given": [
      "r = 25.4 cm (D = 0.508 m)",
      "v = 10 m/s",
      "μ = 1.131×10⁻² Pa·s",
      "ρ = 1000 kg/m³"
    ],
    "num": 15,
    "set": "refresher-1",
    "tags": [
      "Reynolds Number"
    ]
  },
  {
    "id": "rs1-016",
    "subject": "math",
    "topics": [
      "Trigonometry"
    ],
    "title": "#16",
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
        "text": "Recall the three double-angle identities for cos(2x):",
        "latex": "\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x"
      },
      {
        "text": "Factor choice B as a difference of squares:",
        "latex": "\\cos^4 x - \\sin^4 x = (\\cos^2 x - \\sin^2 x)\\underbrace{(\\cos^2 x + \\sin^2 x)}_{1} = \\cos 2x"
      },
      {
        "text": "Identify the odd one out:",
        "latex": "\\cos^3 x - \\sin^3 x \\neq \\cos 2x \\implies \\text{Choice C}"
      }
    ],
    "given": [
      "A: 2cos²x - 1",
      "B: cos⁴x - sin⁴x",
      "C: cos³x - sin³x",
      "D: 1 - 2sin²x"
    ],
    "num": 16,
    "set": "refresher-1",
    "tags": [
      "Trig Identities"
    ]
  },
  {
    "id": "rs1-017",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "#17",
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
        "text": "Since n = 8 is even, the median is the mean of the n/2 and (n/2 + 1) terms:",
        "latex": "\\text{Positions: } 4\\text{th } (30) \\text{ and } 5\\text{th } (36)"
      },
      {
        "text": "Average the two middle values:",
        "latex": "\\text{Median} = \\frac{30 + 36}{2} = 33"
      }
    ],
    "given": [
      "Sorted data: 18, 24, 27, 30, 36, 42, 50, 60",
      "n = 8"
    ],
    "num": 17,
    "set": "refresher-1",
    "tags": [
      "Median"
    ]
  },
  {
    "id": "rs1-018",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "#18",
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
        "text": "Use the permutation formula (order matters):",
        "latex": "_nP_r = \\frac{n!}{(n - r)!}"
      },
      {
        "text": "Substitute n = 3 and r = 2:",
        "latex": "_3P_2 = \\frac{3!}{(3 - 2)!} = \\frac{6}{1} = 6"
      }
    ],
    "given": [
      "Set = {x, y, z} (n = 3)",
      "Taken r = 2 at a time"
    ],
    "num": 18,
    "set": "refresher-1",
    "tags": [
      "Permutations 3P2"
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
    "title": "#19",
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
        "text": "Apply the Pythagorean theorem:",
        "latex": "c = \\sqrt{a^2 + b^2}"
      },
      {
        "text": "Substitute a = 7 and b = 14:",
        "latex": "c = \\sqrt{7^2 + 14^2} = \\sqrt{49 + 196} = \\sqrt{245}"
      },
      {
        "text": "Evaluate the square root:",
        "latex": "c \\approx 15.652\\text{ m}"
      }
    ],
    "given": [
      "Leg a = 7 m",
      "Leg b = 14 m"
    ],
    "num": 19,
    "set": "refresher-1",
    "tags": [
      "Hypotenuse"
    ]
  },
  {
    "id": "rs1-020",
    "subject": "math",
    "topics": [
      "Physics & EE"
    ],
    "title": "#20",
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
        "text": "Convert initial and final velocities to m/s (divide by 3.6):",
        "latex": "v_1 = \\frac{40}{3.6} = 11.111\\text{ m/s},\\quad v_2 = \\frac{90}{3.6} = 25\\text{ m/s}"
      },
      {
        "text": "Compute distance under uniform acceleration:",
        "latex": "s = \\left(\\frac{v_1 + v_2}{2}\\right)t = \\left(\\frac{11.111 + 25}{2}\\right)(8) = 144.444\\text{ m}"
      },
      {
        "text": "Convert meters to feet to match the printed choices (1 m = 3.28084 ft):",
        "latex": "s = 144.444 \\times 3.28084 = 473.9\\text{ ft} \\approx 474\\text{ ft}"
      }
    ],
    "given": [
      "v₁ = 40 km/hr",
      "v₂ = 90 km/hr",
      "t = 8 s"
    ],
    "num": 20,
    "set": "refresher-1",
    "tags": [
      "Uniform Acceleration"
    ]
  },
  {
    "id": "rs1-021",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#21",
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
        "text": "Find the total simple interest earned:",
        "latex": "I = F - P = 45,937.50 - 37,500 = \\text{P}8,437.50"
      },
      {
        "text": "Rearrange I = P r t to solve for rate r:",
        "latex": "r = \\frac{I}{Pt}"
      },
      {
        "text": "Substitute values with t = 16/12 years:",
        "latex": "r = \\frac{8437.50}{37500 \\times (16/12)} = \\frac{8437.50}{50000} = 0.16875 \\approx 0.17"
      }
    ],
    "given": [
      "P = P37,500",
      "F = P45,937.50",
      "t = 16/12 = 4/3 yr"
    ],
    "num": 21,
    "set": "refresher-1",
    "tags": [
      "Simple Interest Rate"
    ]
  },
  {
    "id": "rs1-022",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#22",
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
        "text": "Write the continuous compounding formula:",
        "latex": "F = Pe^{rt} \\implies P = Fe^{-rt}"
      },
      {
        "text": "Substitute F = 20,000, r = 0.08, and t = 5:",
        "latex": "P = 20000\\,e^{-(0.08)(5)} = 20000\\,e^{-0.4}"
      },
      {
        "text": "Evaluate:",
        "latex": "P = 20000(0.67032) = \\text{P}13,406.40"
      }
    ],
    "given": [
      "F = P20,000",
      "r = 8% continuous",
      "t = 5 years"
    ],
    "num": 22,
    "set": "refresher-1",
    "tags": [
      "Continuous Compounding"
    ]
  },
  {
    "id": "rs1-023",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "#23",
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
        "text": "Determine working days and total deductions:",
        "latex": "\\text{Work days} = 20 - 3 = 17,\\quad \\text{Deductions} = 20 \\times 350 = \\text{P}7,000"
      },
      {
        "text": "Set up net pay equation for daily wage w:",
        "latex": "17w - 7000 = 10000"
      },
      {
        "text": "Solve for w:",
        "latex": "17w = 17000 \\implies w = \\text{P}1,000"
      }
    ],
    "given": [
      "Total period = 20 days",
      "Idle = 3 days (Worked = 17 days)",
      "Daily charge = P350",
      "Net pay = P10,000"
    ],
    "num": 23,
    "set": "refresher-1",
    "tags": [
      "Daily Wage"
    ]
  },
  {
    "id": "rs1-024",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "#24",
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
        "text": "Write Newton's Law of Cooling:",
        "latex": "T(t) - T_m = (T_0 - T_m)e^{-kt}"
      },
      {
        "text": "Use T(3) = 40°F to find the 3-minute decay factor:",
        "latex": "40 - 20 = (70 - 20)e^{-3k} \\implies e^{-3k} = \\frac{20}{50} = 0.4"
      },
      {
        "text": "Evaluate at t = 6 min (two 3-minute intervals):",
        "latex": "T(6) = 20 + 50(e^{-3k})^2 = 20 + 50(0.4)^2 = 20 + 8 = 28^\\circ\\text{F}"
      }
    ],
    "given": [
      "T₀ = 70°F",
      "Tₘ = 20°F",
      "T(3) = 40°F",
      "Find T(6)"
    ],
    "num": 24,
    "set": "refresher-1",
    "tags": [
      "Newton's Law of Cooling"
    ]
  },
  {
    "id": "rs1-025",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "#25",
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
        "text": "Find intersection limits by setting x² = 2x:",
        "latex": "x^2 - 2x = 0 \\implies x = 0 \\text{ and } x = 2"
      },
      {
        "text": "Set up the washer method integral (outer R = 2x, inner r = x²):",
        "latex": "V = \\pi \\int_0^2 \\left[(2x)^2 - (x^2)^2\\right]dx = \\pi \\int_0^2 (4x^2 - x^4)\\,dx"
      },
      {
        "text": "Integrate and evaluate from 0 to 2:",
        "latex": "V = \\pi\\left[\\frac{4}{3}x^3 - \\frac{1}{5}x^5\\right]_0^2 = \\pi\\left(\\frac{32}{3} - \\frac{32}{5}\\right) = \\frac{64\\pi}{15}"
      }
    ],
    "given": [
      "Curves: y = x² and y = 2x",
      "Axis: x-axis"
    ],
    "num": 25,
    "set": "refresher-1",
    "tags": [
      "Volume of Revolution"
    ]
  },
  {
    "id": "rs1-026",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "#26",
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
        "text": "Relate beam position x along the wall to angle θ:",
        "latex": "x = 20\\tan\\theta"
      },
      {
        "text": "Differentiate both sides with respect to time t:",
        "latex": "\\frac{dx}{dt} = 20\\sec^2\\theta\\,\\frac{d\\theta}{dt}"
      },
      {
        "text": "Evaluate at θ = 0 (sec 0 = 1) with dθ/dt = 2π rad/s:",
        "latex": "\\frac{dx}{dt} = 20(1)^2(2\\pi) = 40\\pi\\text{ ft/s}"
      }
    ],
    "given": [
      "Wall distance d = 20 ft",
      "ω = 1 rev/s = 2π rad/s",
      "Closest point: θ = 0"
    ],
    "num": 26,
    "set": "refresher-1",
    "tags": [
      "Related Rates · Beacon"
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
    "title": "#27",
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
        "text": "Extract semi-axes a and b from the standard ellipse equation:",
        "latex": "a = \\sqrt{200} = 10\\sqrt{2},\\quad b = \\sqrt{100} = 10"
      },
      {
        "text": "Express inscribed rectangle area A = 4xy and maximize via x = a/√2, y = b/√2:",
        "latex": "A_{\\max} = 4\\left(\\frac{a}{\\sqrt{2}}\\right)\\left(\\frac{b}{\\sqrt{2}}\\right) = 2ab"
      },
      {
        "text": "Substitute a and b:",
        "latex": "A_{\\max} = 2(10\\sqrt{2})(10) = 200\\sqrt{2} \\approx 282.84 \\approx 283"
      }
    ],
    "given": [
      "Ellipse: x²/200 + y²/100 = 1"
    ],
    "num": 27,
    "set": "refresher-1",
    "tags": [
      "Max Rectangle in Ellipse"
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
    "title": "#28",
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
        "text": "Compute the spherical wedge volume (fraction θ/360° of full sphere):",
        "latex": "V_{\\text{wedge}} = \\frac{\\theta}{360^\\circ}\\left(\\frac{4}{3}\\pi R^3\\right) = \\frac{100}{360}\\cdot\\frac{4}{3}\\pi(15)^3 = 1250\\pi \\approx 3926.99\\text{ cm}^3"
      },
      {
        "text": "Conservation of volume gives V_bar = A × L:",
        "latex": "L = \\frac{V_{\\text{wedge}}}{A} = \\frac{3926.99}{100}"
      },
      {
        "text": "Solve for length L:",
        "latex": "L = 39.27\\text{ cm}"
      }
    ],
    "given": [
      "Wedge angle θ = 100°",
      "D = 30 cm (R = 15 cm)",
      "Bar area A = 100 cm²"
    ],
    "num": 28,
    "set": "refresher-1",
    "tags": [
      "Spherical Wedge to Bar"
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
    "title": "#29",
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
        "text": "Express box volume as a function of cut-out size x:",
        "latex": "V(x) = x(12 - 2x)^2 = 144x - 48x^2 + 4x^3"
      },
      {
        "text": "Take the first derivative and set equal to zero:",
        "latex": "V'(x) = 144 - 96x + 12x^2 = 12(x^2 - 8x + 12) = 0"
      },
      {
        "text": "Factor and reject the degenerate root x = 6 (V = 0):",
        "latex": "12(x - 2)(x - 6) = 0 \\implies x = 2\\text{ in}"
      }
    ],
    "given": [
      "Cardboard: 12 in × 12 in",
      "Corner cut-out: x × x"
    ],
    "num": 29,
    "set": "refresher-1",
    "tags": [
      "Max Open Box Volume"
    ]
  },
  {
    "id": "rs1-030",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#30",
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
        "text": "Find the financed balance, periodic rate, and number of payments:",
        "latex": "P = 9000 - 2000 = 7000,\\quad i = \\frac{8\\%}{2} = 0.04,\\quad n = 5 \\times 2 = 10"
      },
      {
        "text": "Apply the ordinary annuity capital-recovery formula:",
        "latex": "A = P\\frac{i(1+i)^n}{(1+i)^n - 1}"
      },
      {
        "text": "Substitute and compute:",
        "latex": "A = 7000 \\cdot \\frac{0.04(1.04)^{10}}{(1.04)^{10} - 1} = 863.04 \\approx \\text{P}863"
      }
    ],
    "given": [
      "Cash price = P9,000",
      "Down payment = P2,000",
      "j = 8% semi-annual",
      "t = 5 years"
    ],
    "num": 30,
    "set": "refresher-1",
    "tags": [
      "Installment Payment"
    ]
  },
  {
    "id": "rs1-031",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#31",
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
        "text": "Calculate net annual cash inflow:",
        "latex": "\\text{Net Annual Return} = 500,000 - 50,000 = \\text{P}450,000/\\text{yr}"
      },
      {
        "text": "Divide initial investment by net annual return:",
        "latex": "\\text{Payback Period} = \\frac{2,250,000}{450,000} = 5\\text{ years}"
      }
    ],
    "given": [
      "First cost = P2,250,000",
      "Gross revenue = P500,000/yr",
      "O&M expense = P50,000/yr"
    ],
    "num": 31,
    "set": "refresher-1",
    "tags": [
      "Payback Period"
    ]
  },
  {
    "id": "rs1-032",
    "subject": "math",
    "topics": [
      "Prob & Stat"
    ],
    "title": "#32",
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
        "text": "Apply the addition rule for non-mutually exclusive events:",
        "latex": "P(S \\cup F) = P(S) + P(F) - P(S \\cap F)"
      },
      {
        "text": "Substitute card counts:",
        "latex": "P = \\frac{13}{52} + \\frac{12}{52} - \\frac{3}{52} = \\frac{22}{52}"
      },
      {
        "text": "Convert to percentage:",
        "latex": "P = 0.42308 = 42.31\\%"
      }
    ],
    "given": [
      "Deck = 52 cards",
      "Spades = 13",
      "Face cards (J,Q,K) = 12",
      "Overlap (Spade face cards) = 3"
    ],
    "num": 32,
    "set": "refresher-1",
    "tags": [
      "Deck of Cards"
    ]
  },
  {
    "id": "rs1-033",
    "subject": "math",
    "topics": [
      "Thermo & Fluids"
    ],
    "title": "#33",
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
        "text": "Convert temperatures to absolute Kelvin:",
        "latex": "T_1 = 147 + 273 = 420\\text{ K},\\quad T_2 = 21 + 273 = 294\\text{ K}"
      },
      {
        "text": "Use the ideal-gas polytropic T–V relation:",
        "latex": "\\frac{T_2}{T_1} = \\left(\\frac{V_1}{V_2}\\right)^{n-1}"
      },
      {
        "text": "Take natural logs on both sides and solve for n:",
        "latex": "n - 1 = \\frac{\\ln(294/420)}{\\ln(0.06/0.21)} = \\frac{-0.3567}{-1.2528} = 0.285 \\implies n = 1.285"
      }
    ],
    "given": [
      "V₁ = 0.06 m³, T₁ = 147°C",
      "V₂ = 0.21 m³, T₂ = 21°C"
    ],
    "num": 33,
    "set": "refresher-1",
    "tags": [
      "Polytropic Index"
    ]
  },
  {
    "id": "rs1-034",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#34",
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
        "text": "Shift both debts to the focal date (year 6) using semi-annual periods (i = 0.07):",
        "latex": "\\text{Yr } 3 \\to 6:\\; n_1 = +6\\text{ periods},\\quad \\text{Yr } 8 \\to 6:\\; n_2 = -4\\text{ periods}"
      },
      {
        "text": "Write the equation of value:",
        "latex": "X = 500(1.07)^6 + 800(1.07)^{-4}"
      },
      {
        "text": "Evaluate and sum:",
        "latex": "X = 750.37 + 610.32 = \\text{P}1,360.68"
      }
    ],
    "given": [
      "P500 due yr 3",
      "P800 due yr 8",
      "Focal date = yr 6",
      "j = 14% semi-annual (i = 7%)"
    ],
    "num": 34,
    "set": "refresher-1",
    "tags": [
      "Equation of Value"
    ]
  },
  {
    "id": "rs1-035",
    "subject": "math",
    "topics": [
      "Analytic Geom"
    ],
    "title": "#35",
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
        "text": "Match with the general second-degree conic Ax² + Bxy + Cy² + Dx + Ey + F = 0:",
        "latex": "A = 0,\\quad B = 3,\\quad C = 0"
      },
      {
        "text": "Evaluate the conic discriminant B² - 4AC:",
        "latex": "B^2 - 4AC = 3^2 - 4(0)(0) = 9 > 0"
      },
      {
        "text": "Classify (discriminant > 0 implies a hyperbola):",
        "latex": "B^2 - 4AC > 0 \\implies \\text{Hyperbola (equilateral/rectangular)}"
      }
    ],
    "given": [
      "Equation: 3xy - 7 = 0"
    ],
    "num": 35,
    "set": "refresher-1",
    "tags": [
      "Conic Classification"
    ]
  },
  {
    "id": "rs1-036",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#36",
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
        "text": "Find the bank discount amount D:",
        "latex": "D = F - P = 2000 - 1850 = \\text{P}150"
      },
      {
        "text": "Divide discount by the face value F:",
        "latex": "d = \\frac{D}{F} = \\frac{150}{2000} = 0.075 = 7.50\\%"
      }
    ],
    "given": [
      "Face value F = P2,000",
      "Proceeds P = P1,850",
      "t = 1 year"
    ],
    "num": 36,
    "set": "refresher-1",
    "tags": [
      "Rate of Discount"
    ]
  },
  {
    "id": "rs1-037",
    "subject": "math",
    "topics": [
      "Eng Econ"
    ],
    "title": "#37",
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
        "text": "Find the present worth of the 60 monthly payments at i = 1%:",
        "latex": "P_A = 5000 \\cdot \\frac{1 - (1.01)^{-60}}{0.01} = \\text{P}224,775.19"
      },
      {
        "text": "Add the down payment to obtain cash price:",
        "latex": "\\text{Cash Price} = 40,000 + 224,775.19 = \\text{P}264,775.19"
      }
    ],
    "given": [
      "Down payment = P40,000",
      "A = P5,000/mo",
      "n = 60 months",
      "j = 12% monthly (i = 1%)"
    ],
    "num": 37,
    "set": "refresher-1",
    "tags": [
      "Cash Price"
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
    "title": "#38",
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
        "text": "Compute semi-perimeter s and triangle area via Heron's formula:",
        "latex": "s = \\frac{30+35+40}{2} = 52.5,\\quad A = \\sqrt{52.5(22.5)(17.5)(12.5)} = 508.33\\text{ cm}^2"
      },
      {
        "text": "Compute the exradius tangent to side b = 35 cm:",
        "latex": "r_b = \\frac{A}{s - b} = \\frac{508.33}{52.5 - 35} = 29.047\\text{ cm}"
      },
      {
        "text": "Compute the circumference (perimeter) of the escribed circle:",
        "latex": "C = 2\\pi r_b = 2\\pi(29.047) = 182.51\\text{ cm}"
      }
    ],
    "given": [
      "a = 30 cm",
      "b = 35 cm",
      "c = 40 cm",
      "Excircle tangent to side b = 35"
    ],
    "num": 38,
    "set": "refresher-1",
    "tags": [
      "Escribed Circle"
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
    "title": "#39",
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
        "text": "Find the initial vertical height on the wall:",
        "latex": "h_1 = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4\\text{ m}"
      },
      {
        "text": "Add 2 m to find the new height and new required ladder length:",
        "latex": "h_2 = 4 + 2 = 6\\text{ m} \\implies L_2 = \\sqrt{3^2 + 6^2} = \\sqrt{45} = 6.708\\text{ m}"
      },
      {
        "text": "Subtract the original length to find the extension:",
        "latex": "\\Delta L = 6.708 - 5 = 1.71\\text{ m}"
      }
    ],
    "given": [
      "L₁ = 5 m",
      "Base x = 3 m",
      "Height increase Δh = +2 m"
    ],
    "num": 39,
    "set": "refresher-1",
    "tags": [
      "Extension Ladder"
    ]
  },
  {
    "id": "rs1-040",
    "subject": "math",
    "topics": [
      "Algebra",
      "Eng Econ"
    ],
    "title": "#40",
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
        "text": "Relate Level 5 salary S₅ to Level 2 salary S₂ (3 compounding steps):",
        "latex": "S_5 = S_2(1.05)^3 \\implies S_2 = S_5(1.05)^{-3}"
      },
      {
        "text": "Set the salary reduction equal to P3,000:",
        "latex": "S_5 - S_5(1.05)^{-3} = 3000 \\implies S_5(0.1361624) = 3000"
      },
      {
        "text": "Solve for present (Level 5) salary S₅:",
        "latex": "S_5 = \\frac{3000}{0.1361624} = \\text{P}22,032.50"
      }
    ],
    "given": [
      "5 salary levels (+5% each step)",
      "Reduction from Level 5 to Level 2 = P3,000"
    ],
    "num": 40,
    "set": "refresher-1",
    "tags": [
      "Salary Levels"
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
    "title": "#41",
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
        "text": "Find cube volume and each marble radius (2 diameters = 60 mm):",
        "latex": "V_{\\text{cube}} = 60^3 = 216,000\\text{ mm}^3,\\quad d = 30\\text{ mm} \\implies r = 15\\text{ mm}"
      },
      {
        "text": "Compute total volume of the 8 spheres:",
        "latex": "V_{\\text{marbles}} = 8 \\times \\frac{4}{3}\\pi(15)^3 = 36,000\\pi = 113,097.34\\text{ mm}^3"
      },
      {
        "text": "Subtract marble volume from cube volume for water volume:",
        "latex": "V_{\\text{water}} = 216,000 - 113,097.34 = 102,902.66\\text{ mm}^3"
      }
    ],
    "given": [
      "Cube edge a = 60 mm",
      "8 identical marbles (2×2×2 packing)"
    ],
    "num": 41,
    "set": "refresher-1",
    "tags": [
      "Cube & Eight Marbles"
    ]
  },
  {
    "id": "rs1-042",
    "subject": "math",
    "topics": [
      "Calculus"
    ],
    "title": "#42",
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
        "text": "Set up the definite integral of velocity for distance:",
        "latex": "s = \\int_{0.3}^{0.5}\\left(12t^4 + \\frac{7}{t}\\right)dt"
      },
      {
        "text": "Find the antiderivative:",
        "latex": "s = \\left[\\frac{12}{5}t^5 + 7\\ln t\\right]_{0.3}^{0.5}"
      },
      {
        "text": "Evaluate between limits:",
        "latex": "s = 2.4(0.5^5 - 0.3^5) + 7\\ln\\!\\left(\\frac{0.5}{0.3}\\right) = 0.0692 + 3.5758 = 3.64\\text{ cm}"
      }
    ],
    "given": [
      "v(t) = 12t⁴ + 7/t (cm/s)",
      "t ∈ [0.3, 0.5] s"
    ],
    "num": 42,
    "set": "refresher-1",
    "tags": [
      "Particle Distance"
    ]
  },
  {
    "id": "rs1-043",
    "subject": "math",
    "topics": [
      "Algebra"
    ],
    "title": "#43",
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
        "text": "Express father age F from both conditions:",
        "latex": "F = 3S - 10 \\quad\\text{and}\\quad F = 2S + 10"
      },
      {
        "text": "Equate and solve for son present age S:",
        "latex": "3S - 10 = 2S + 10 \\implies S = 20\\text{ years old}"
      },
      {
        "text": "Add 15 years as asked by the problem:",
        "latex": "S + 15 = 20 + 15 = 35\\text{ years old}"
      }
    ],
    "given": [
      "5 yrs ago: F - 5 = 3(S - 5)",
      "10 yrs from now: F + 10 = 2(S + 10)"
    ],
    "num": 43,
    "set": "refresher-1",
    "tags": [
      "Age Problem"
    ]
  },
  {
    "id": "rs1-044",
    "subject": "math",
    "topics": [
      "triangles",
      "Trigonometry"
    ],
    "title": "#44",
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
        "text": "Let h = height of tower A and d = horizontal distance between towers:",
        "latex": "\\tan 28^\\circ = \\frac{h}{d} \\implies d = \\frac{h}{\\tan 28^\\circ}"
      },
      {
        "text": "Write the tangent relation from top of A to top of B:",
        "latex": "\\tan 46^\\circ = \\frac{140 - h}{d} = \\frac{(140 - h)\\tan 28^\\circ}{h}"
      },
      {
        "text": "Solve for h:",
        "latex": "h = \\frac{140}{1 + \\frac{\\tan 46^\\circ}{\\tan 28^\\circ}} = \\frac{140}{2.947} = 47.5\\text{ m}"
      }
    ],
    "given": [
      "Tower B = 140 m",
      "Elevation A→B = 46°",
      "Elevation foot B→top A = 28°"
    ],
    "num": 44,
    "set": "refresher-1",
    "tags": [
      "Two Towers"
    ]
  },
  {
    "id": "rs1-045",
    "subject": "math",
    "topics": [
      "Calculus",
      "Analytic Geom"
    ],
    "title": "#45",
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
        "text": "Differentiate implicitly to find slope y′:",
        "latex": "6x - 4yy' + 4 = 0 \\implies y' = \\frac{6x + 4}{4y}"
      },
      {
        "text": "Evaluate slope m at P(1, 4):",
        "latex": "m = \\frac{6(1) + 4}{4(4)} = \\frac{10}{16} = \\frac{5}{8}"
      },
      {
        "text": "Use point-slope form and convert to standard form:",
        "latex": "y - 4 = \\frac{5}{8}(x - 1) \\implies 8y - 32 = 5x - 5 \\implies 5x - 8y + 27 = 0"
      }
    ],
    "given": [
      "Hyperbola: 3x² - 2y² + 4x + 25 = 0",
      "Point P(1, 4)"
    ],
    "num": 45,
    "set": "refresher-1",
    "tags": [
      "Tangent to Hyperbola"
    ]
  },
  {
    "id": "rs1-046",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#46",
    "statement": "What is the acid test ratio?",
    "choices": [
      "A. The ratio of owner's equity to total current liabilities",
      "B. The ratio of all assets to actual current liabilities",
      "C. The ratio of current assets (exclusive of inventory) to the total current liabilities",
      "D. The ratio of gross margin to operating, sales, and administrative expenses"
    ],
    "correctIndex": 2,
    "answer": "C. The ratio of current assets (exclusive of inventory) to the total current liabilities",
    "solutionSteps": [
      {
        "text": "Definition (Quick Ratio / Acid-Test Ratio): measures immediate short-term liquidity by excluding slower-moving inventory:",
        "latex": "\\text{Acid-Test Ratio} = \\frac{\\text{Current Assets} - \\text{Inventory}}{\\text{Total Current Liabilities}}"
      },
      {
        "text": "Distinction: Current Ratio includes inventory; Acid-Test Ratio strictly excludes inventory."
      }
    ],
    "num": 46,
    "set": "refresher-1",
    "tags": [
      "Acid Test Ratio"
    ]
  },
  {
    "id": "rs1-047",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#47",
    "statement": "How do you call the energy required to move 1 Coulomb of charge through an element?",
    "choices": [
      "A. Current",
      "B. Voltage",
      "C. Power",
      "D. Resonance"
    ],
    "correctIndex": 1,
    "answer": "B. Voltage",
    "solutionSteps": [
      {
        "text": "Voltage (potential difference) is work/energy per unit charge:",
        "latex": "V = \\frac{dW}{dQ} \\quad \\left(1\\text{ V} = 1\\text{ J/C}\\right)"
      },
      {
        "text": "Distinction: Current is charge per second (C/s); Power is energy per second (J/s)."
      }
    ],
    "num": 47,
    "set": "refresher-1",
    "tags": [
      "Voltage"
    ]
  },
  {
    "id": "rs1-048",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "#48",
    "statement": "This is a number sequence where the succeeding term is obtained by adding the last pair of preceding terms, such as the sequence (1, 1, 2, 3, 5, 8, ...). How do you call this number sequence?",
    "choices": [
      "A. Euler's number",
      "B. Fermat number",
      "C. Fibonacci number",
      "D. Fourier series"
    ],
    "correctIndex": 2,
    "answer": "C. Fibonacci number",
    "solutionSteps": [
      {
        "text": "Recurrence definition of the Fibonacci sequence:",
        "latex": "F_n = F_{n-1} + F_{n-2},\\quad (1, 1, 2, 3, 5, 8, 13, \\dots)"
      },
      {
        "text": "Exam note: The ratio Fₙ₊₁ / Fₙ converges to the golden ratio φ ≈ 1.618."
      }
    ],
    "num": 48,
    "set": "refresher-1",
    "tags": [
      "Fibonacci"
    ]
  },
  {
    "id": "rs1-049",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "#49",
    "statement": "If the roots of an equation are zero, then how do you classify the solutions?",
    "choices": [
      "A. Extraneous solutions",
      "B. Trivial solutions",
      "C. Conditional solutions",
      "D. Ambiguous solutions"
    ],
    "correctIndex": 1,
    "answer": "B. Trivial solutions",
    "solutionSteps": [
      {
        "text": "A homogeneous equation (e.g., Ax = 0) always admits x = 0, called the trivial solution.",
        "latex": "Ax = 0 \\implies x = 0\\text{ (Trivial)}"
      },
      {
        "text": "Distinction: Extraneous roots fail verification in the original equation; non-zero roots are non-trivial."
      }
    ],
    "num": 49,
    "set": "refresher-1",
    "tags": [
      "Trivial Solutions"
    ]
  },
  {
    "id": "rs1-050",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#50",
    "statement": "In electricity, how do you call the rate of charge flow?",
    "choices": [
      "A. Potential difference",
      "B. Current",
      "C. Voltage",
      "D. Power"
    ],
    "correctIndex": 1,
    "answer": "B. Current",
    "solutionSteps": [
      {
        "text": "Electric current is the time rate of flow of electric charge:",
        "latex": "I = \\frac{dQ}{dt}"
      },
      {
        "text": "SI unit: Ampere (1 A = 1 C/s)."
      }
    ],
    "num": 50,
    "set": "refresher-1",
    "tags": [
      "Current"
    ]
  },
  {
    "id": "rs1-051",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#51",
    "statement": "This law in electrical circuits states, \"The algebraic sum of currents entering a node (or a closed boundary) is zero.\" How do you call this law?",
    "choices": [
      "A. Kirchhoff's current law",
      "B. Ohm's current law",
      "C. Kirchhoff's voltage law",
      "D. Ohm's voltage law"
    ],
    "correctIndex": 0,
    "answer": "A. Kirchhoff's current law",
    "solutionSteps": [
      {
        "text": "Kirchhoff's Current Law (KCL) expresses conservation of electric charge at a node:",
        "latex": "\\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\iff \\sum I_{\\text{node}} = 0"
      },
      {
        "text": "Memory cue: Current → Node (KCL); Voltage → Loop (KVL)."
      }
    ],
    "num": 51,
    "set": "refresher-1",
    "tags": [
      "KCL"
    ]
  },
  {
    "id": "rs1-052",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#52",
    "statement": "This law in electrical circuits states, \"The algebraic sum of all voltages around a closed path (or loop) is zero.\" How do you call this law?",
    "choices": [
      "A. Kirchhoff's current law",
      "B. Ohm's current law",
      "C. Kirchhoff's voltage law",
      "D. Ohm's voltage law"
    ],
    "correctIndex": 2,
    "answer": "C. Kirchhoff's voltage law",
    "solutionSteps": [
      {
        "text": "Kirchhoff's Voltage Law (KVL) expresses conservation of energy around any closed loop:",
        "latex": "\\sum V_{\\text{loop}} = 0"
      },
      {
        "text": "Memory cue: Closed loop/path → KVL; Node/junction → KCL."
      }
    ],
    "num": 52,
    "set": "refresher-1",
    "tags": [
      "KVL"
    ]
  },
  {
    "id": "rs1-053",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#53",
    "statement": "In electrical, what is the SI unit of conductance?",
    "choices": [
      "A. Ohm",
      "B. Mho",
      "C. Siemens",
      "D. Ampere"
    ],
    "correctIndex": 2,
    "answer": "C. Siemens",
    "solutionSteps": [
      {
        "text": "Conductance G is the reciprocal of electrical resistance R:",
        "latex": "G = \\frac{1}{R} \\quad [\\text{Siemens, S} = \\Omega^{-1}]"
      },
      {
        "text": "Exam note: \"Mho\" (℧) is the legacy non-SI name; the official SI unit is Siemens (S)."
      }
    ],
    "num": 53,
    "set": "refresher-1",
    "tags": [
      "Conductance"
    ]
  },
  {
    "id": "rs1-054",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#54",
    "statement": "Which of the following is the equivalent of 1 Ampere?",
    "choices": [
      "A. 1 Coulomb per second",
      "B. 1 Joule per Coulomb",
      "C. 1 Volt per Ampere",
      "D. 1 Ampere per Coulomb"
    ],
    "correctIndex": 0,
    "answer": "A. 1 Coulomb per second",
    "solutionSteps": [
      {
        "text": "From current I = Q / t, one Ampere equals one Coulomb passing per second:",
        "latex": "1\\text{ A} = 1\\text{ C/s}"
      },
      {
        "text": "Distractor check: 1 J/C is 1 Volt, not 1 Ampere."
      }
    ],
    "num": 54,
    "set": "refresher-1",
    "tags": [
      "1 Ampere"
    ]
  },
  {
    "id": "rs1-055",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "#55",
    "statement": "This is the process of expressing a polynomial as the product of another polynomial or monomial of lower degree. What is this mathematical process?",
    "choices": [
      "A. Decomposition",
      "B. Rationalization",
      "C. Factoring",
      "D. Polynomial damping"
    ],
    "correctIndex": 2,
    "answer": "C. Factoring",
    "solutionSteps": [
      {
        "text": "Factoring rewrites a polynomial sum as a product of lower-degree factors:",
        "latex": "x^2 - 5x + 6 = (x - 2)(x - 3)"
      },
      {
        "text": "Distinction: Rationalization removes radicals from a denominator."
      }
    ],
    "num": 55,
    "set": "refresher-1",
    "tags": [
      "Factoring"
    ]
  },
  {
    "id": "rs1-056",
    "subject": "math",
    "topics": [
      "Calculus",
      "Elements"
    ],
    "title": "#56",
    "statement": "This is a point where the concavity of a curve changes or when the slope of the curve is neither increasing nor decreasing. What is this point commonly called?",
    "choices": [
      "A. Maximum point",
      "B. Minimum point",
      "C. Point of tangency",
      "D. Point of inflection"
    ],
    "correctIndex": 3,
    "answer": "D. Point of inflection",
    "solutionSteps": [
      {
        "text": "At a point of inflection, concavity switches sign (up ↔ down) and the second derivative crosses zero:",
        "latex": "f''(x) = 0 \\text{ (or undefined) with sign change}"
      },
      {
        "text": "Distinction: Max/Min points are where f′(x) changes sign, not concavity."
      }
    ],
    "num": 56,
    "set": "refresher-1",
    "tags": [
      "Inflection Point"
    ]
  },
  {
    "id": "rs1-057",
    "subject": "math",
    "topics": [
      "Analytic Geom",
      "Elements"
    ],
    "title": "#57",
    "statement": "How do you call the axis of the hyperbola that passes through the center, the foci and vertices?",
    "choices": [
      "A. Transverse axis",
      "B. Conjugate axis",
      "C. Asymptotic axis",
      "D. Major axis"
    ],
    "correctIndex": 0,
    "answer": "A. Transverse axis",
    "solutionSteps": [
      {
        "text": "In a hyperbola, the line through the center, both vertices, and both foci is the transverse axis (length 2a)."
      },
      {
        "text": "Distinction: The perpendicular axis through the center is the conjugate axis (length 2b); \"major axis\" belongs to ellipses."
      }
    ],
    "num": 57,
    "set": "refresher-1",
    "tags": [
      "Transverse Axis"
    ]
  },
  {
    "id": "rs1-058",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "#58",
    "statement": "What is a number which could not be expressed as a quotient of two integers?",
    "choices": [
      "A. Natural",
      "B. Rational",
      "C. Irrational",
      "D. Surd"
    ],
    "correctIndex": 2,
    "answer": "C. Irrational",
    "solutionSteps": [
      {
        "text": "Irrational numbers cannot be written as p/q with integers p, q (q ≠ 0):",
        "latex": "\\mathbb{R} \\setminus \\mathbb{Q} \\ni \\{\\sqrt{2},\\; \\pi,\\; e\\}"
      },
      {
        "text": "Distinction: Surds are specifically irrational roots (like √2), a subset of irrationals."
      }
    ],
    "num": 58,
    "set": "refresher-1",
    "tags": [
      "Irrational"
    ]
  },
  {
    "id": "rs1-059",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#59",
    "statement": "How do you call the opposite of the prefix nano?",
    "choices": [
      "A. Peta",
      "B. Tera",
      "C. Giga",
      "D. Hexa"
    ],
    "correctIndex": 2,
    "answer": "C. Giga",
    "solutionSteps": [
      {
        "text": "Compare symmetrical SI powers of 10:",
        "latex": "\\text{nano (n)} = 10^{-9} \\iff \\text{Giga (G)} = 10^{+9}"
      },
      {
        "text": "Other pairs: micro (10⁻⁶) ↔ Mega (10⁶), pico (10⁻¹²) ↔ Tera (10¹²)."
      }
    ],
    "num": 59,
    "set": "refresher-1",
    "tags": [
      "SI Prefixes"
    ]
  },
  {
    "id": "rs1-060",
    "subject": "math",
    "topics": [
      "triangles",
      "Elements"
    ],
    "title": "#60",
    "statement": "What do you call a triangle having three unequal sides?",
    "choices": [
      "A. Obtuse",
      "B. Oblique",
      "C. Scalene",
      "D. Isosceles"
    ],
    "correctIndex": 2,
    "answer": "C. Scalene",
    "solutionSteps": [
      {
        "text": "Triangle classification by side lengths: Equilateral (3 equal), Isosceles (2 equal), Scalene (0 equal)."
      },
      {
        "text": "Angle classes (Acute, Right, Obtuse, Oblique) describe angles, not side equality."
      }
    ],
    "num": 60,
    "set": "refresher-1",
    "tags": [
      "Scalene Triangle"
    ]
  },
  {
    "id": "rs1-061",
    "subject": "math",
    "topics": [
      "Analytic Geom",
      "Elements"
    ],
    "title": "#61",
    "statement": "How do you call the distance of a point from the y-axis?",
    "choices": [
      "A. Polar distance",
      "B. Coordinate",
      "C. Abscissa",
      "D. Ordinate"
    ],
    "correctIndex": 2,
    "answer": "C. Abscissa",
    "solutionSteps": [
      {
        "text": "The horizontal distance of point (x, y) from the y-axis is its x-coordinate, called the abscissa."
      },
      {
        "text": "Memory cue: Abscissa = x (distance from y-axis); Ordinate = y (distance from x-axis)."
      }
    ],
    "num": 61,
    "set": "refresher-1",
    "tags": [
      "Abscissa"
    ]
  },
  {
    "id": "rs1-062",
    "subject": "math",
    "topics": [
      "Prob & Stat",
      "Elements"
    ],
    "title": "#62",
    "statement": "This is the measure of central tendency defined as the most frequent score. How do you call this measure of central tendency?",
    "choices": [
      "A. Median",
      "B. Mode",
      "C. Mean",
      "D. Deviation"
    ],
    "correctIndex": 1,
    "answer": "B. Mode",
    "solutionSteps": [
      {
        "text": "Mode is the value appearing with the highest frequency in a dataset."
      },
      {
        "text": "Distinction: Mean = arithmetic average; Median = middle value when sorted."
      }
    ],
    "num": 62,
    "set": "refresher-1",
    "tags": [
      "Mode"
    ]
  },
  {
    "id": "rs1-063",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#63",
    "statement": "Which of the following is the equivalent of 1 mil?",
    "choices": [
      "A. One-tenth of an inch",
      "B. One-thousandth of an inch",
      "C. One millionth of an inch",
      "D. One-half of an inch"
    ],
    "correctIndex": 1,
    "answer": "B. One-thousandth of an inch",
    "solutionSteps": [
      {
        "text": "1 mil (milli-inch) is one-thousandth of an inch (widely used for wire diameter & sheet thickness):",
        "latex": "1\\text{ mil} = 0.001\\text{ in} = 10^{-3}\\text{ in}"
      },
      {
        "text": "Trap: Do not confuse \"mil\" (0.001 in) with millimeter (mm)."
      }
    ],
    "num": 63,
    "set": "refresher-1",
    "tags": [
      "1 Mil"
    ]
  },
  {
    "id": "rs1-064",
    "subject": "math",
    "topics": [
      "polygons",
      "Elements"
    ],
    "title": "#64",
    "statement": "A polygon with ten sides is said to be:",
    "choices": [
      "A. Dodecagon",
      "B. Decagon",
      "C. Decahedron",
      "D. Dodecahedron"
    ],
    "correctIndex": 1,
    "answer": "B. Decagon",
    "solutionSteps": [
      {
        "text": "2D polygon naming: Decagon = 10 sides; Dodecagon = 12 sides."
      },
      {
        "text": "3D polyhedron naming uses \"-hedron\": Decahedron (10 faces), Dodecahedron (12 faces)."
      }
    ],
    "num": 64,
    "set": "refresher-1",
    "tags": [
      "Decagon"
    ]
  },
  {
    "id": "rs1-065",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "#65",
    "statement": "Any number expressed in place-value notation with base 12 is known as:",
    "choices": [
      "A. Duodecimal",
      "B. Deontic",
      "C. Decile",
      "D. Dedekind"
    ],
    "correctIndex": 0,
    "answer": "A. Duodecimal",
    "solutionSteps": [
      {
        "text": "Base-12 positional notation is called duodecimal (duo = 2, deci = 10 → 12)."
      },
      {
        "text": "Reference bases: Binary (2), Octal (8), Decimal (10), Duodecimal (12), Hexadecimal (16)."
      }
    ],
    "num": 65,
    "set": "refresher-1",
    "tags": [
      "Base 12"
    ]
  },
  {
    "id": "rs1-066",
    "subject": "math",
    "topics": [
      "Calculus",
      "Elements"
    ],
    "title": "#66",
    "statement": "Another name for derivative is said to be:",
    "choices": [
      "A. Differential manifold",
      "B. Partial derivative",
      "C. Differential form",
      "D. Differential coefficient"
    ],
    "correctIndex": 3,
    "answer": "D. Differential coefficient",
    "solutionSteps": [
      {
        "text": "In classic calculus notation, dy/dx is called the derivative or differential coefficient (ratio of differentials dy and dx):",
        "latex": "\\frac{dy}{dx} = \\text{differential coefficient of } y \\text{ w.r.t. } x"
      },
      {
        "text": "Remember this phrasing—it recurs verbatim on engineering board exams."
      }
    ],
    "num": 66,
    "set": "refresher-1",
    "tags": [
      "Derivative Term"
    ]
  },
  {
    "id": "rs1-067",
    "subject": "math",
    "topics": [
      "quadrilaterals",
      "Elements"
    ],
    "title": "#67",
    "statement": "Another term for rhombus is said to be:",
    "choices": [
      "A. Dichotomy",
      "B. Diamond",
      "C. Cyclic quadrilateral",
      "D. Bi-rectangular"
    ],
    "correctIndex": 1,
    "answer": "B. Diamond",
    "solutionSteps": [
      {
        "text": "A rhombus (equilateral quadrilateral with 4 equal sides) is commonly called a diamond."
      },
      {
        "text": "Key property: Its diagonals bisect each other perpendicularly at 90°."
      }
    ],
    "num": 67,
    "set": "refresher-1",
    "tags": [
      "Rhombus"
    ]
  },
  {
    "id": "rs1-068",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#68",
    "statement": "A prefix denoting a multiple of ten times any of the physical units of the International System.",
    "choices": [
      "A. Deka",
      "B. Nano",
      "C. Hecto",
      "D. Exa"
    ],
    "correctIndex": 0,
    "answer": "A. Deka",
    "solutionSteps": [
      {
        "text": "SI small-positive prefixes:",
        "latex": "\\text{Deka (da)} = 10^1,\\quad \\text{Hecto (h)} = 10^2,\\quad \\text{Kilo (k)} = 10^3"
      },
      {
        "text": "Distractor check: Nano = 10⁻⁹, Exa = 10¹⁸."
      }
    ],
    "num": 68,
    "set": "refresher-1",
    "tags": [
      "Prefix 10×"
    ]
  },
  {
    "id": "rs1-069",
    "subject": "math",
    "topics": [
      "Elements"
    ],
    "title": "#69",
    "statement": "The father of plane geometry.",
    "choices": [
      "A. Euclid",
      "B. Pythagoras",
      "C. Aristotle",
      "D. Galileo"
    ],
    "correctIndex": 0,
    "answer": "A. Euclid",
    "solutionSteps": [
      {
        "text": "Euclid of Alexandria authored \"Elements\" (~300 BC), establishing axiomatic plane geometry."
      },
      {
        "text": "Distinction: Pythagoras is famed for right-triangle relations; Euclid systematized geometry."
      }
    ],
    "num": 69,
    "set": "refresher-1",
    "tags": [
      "Plane Geometry"
    ]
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
    "title": "#70",
    "statement": "This is the case of a solution of a plane triangle where the given data leads to two solutions. How do you call this case?",
    "choices": [
      "A. Ambiguous case",
      "B. Quadratic case",
      "C. Extraneous case",
      "D. Conditional case"
    ],
    "correctIndex": 0,
    "answer": "A. Ambiguous case",
    "solutionSteps": [
      {
        "text": "In the SSA triangle case (two sides and a non-included angle), sin(180° - θ) = sin(θ) can produce two valid triangles:",
        "latex": "\\sin B_2 = \\sin(180^\\circ - B_1) \\implies \\text{Ambiguous Case}"
      },
      {
        "text": "Check condition: Two solutions exist when h < a < b (with acute angle A)."
      }
    ],
    "num": 70,
    "set": "refresher-1",
    "tags": [
      "Ambiguous Case"
    ]
  },
  {
    "id": "rs1-071",
    "subject": "math",
    "topics": [
      "polygons",
      "Elements"
    ],
    "title": "#71",
    "statement": "It is a type of polygon in which each interior angle must be less than or equal to 180°, and all vertices point outwards away from the interior. How do you call this polygon?",
    "choices": [
      "A. Concave polygon",
      "B. Convex polygon",
      "C. Regular polygon",
      "D. Irregular polygon"
    ],
    "correctIndex": 1,
    "answer": "B. Convex polygon",
    "solutionSteps": [
      {
        "text": "A convex polygon has every interior angle ≤ 180° and all diagonals lying inside the polygon."
      },
      {
        "text": "Distinction: A concave polygon has at least one reflex interior angle (> 180°)."
      }
    ],
    "num": 71,
    "set": "refresher-1",
    "tags": [
      "Convex Polygon"
    ]
  },
  {
    "id": "rs1-072",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#72",
    "statement": "It is a series of equal payments occurring at equal intervals of time where the first payment is made after several periods. How do you call this payment?",
    "choices": [
      "A. Deferred annuity",
      "B. Delayed annuity",
      "C. Progressive annuity",
      "D. Simple annuity"
    ],
    "correctIndex": 0,
    "answer": "A. Deferred annuity",
    "solutionSteps": [
      {
        "text": "A deferred annuity delays the first periodic payment until after a grace/deferral period of k intervals."
      },
      {
        "text": "Distinction: Ordinary annuity starts at end of period 1; Annuity due starts at t = 0."
      }
    ],
    "num": 72,
    "set": "refresher-1",
    "tags": [
      "Deferred Annuity"
    ]
  },
  {
    "id": "rs1-073",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#73",
    "statement": "What do you think is the negotiation of wage rates, conditions of employment, etc. by representatives of the labor force and management?",
    "choices": [
      "A. Union trade",
      "B. Union rally",
      "C. Collective bargaining",
      "D. Cooperative"
    ],
    "correctIndex": 2,
    "answer": "C. Collective bargaining",
    "solutionSteps": [
      {
        "text": "Collective bargaining is formal negotiation between union/labor representatives and management over wages, hours, and working conditions."
      },
      {
        "text": "Standard Engineering Economy / Industrial Management terminology."
      }
    ],
    "num": 73,
    "set": "refresher-1",
    "tags": [
      "Collective Bargaining"
    ]
  },
  {
    "id": "rs1-074",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#74",
    "statement": "How do you call a type of bond where the corporation's owner name is recorded and the interest is paid periodically to the owners without their asking for it?",
    "choices": [
      "A. Registered bond",
      "B. Preferred bond",
      "C. Incorporator's bond",
      "D. Bail bond"
    ],
    "correctIndex": 0,
    "answer": "A. Registered bond",
    "solutionSteps": [
      {
        "text": "In a registered bond, the issuer records the bondholder name and automatically remits periodic interest."
      },
      {
        "text": "Contrast: A coupon/bearer bond requires the holder to clip and present coupons to collect interest."
      }
    ],
    "num": 74,
    "set": "refresher-1",
    "tags": [
      "Registered Bond"
    ]
  },
  {
    "id": "rs1-075",
    "subject": "math",
    "topics": [
      "Calculus",
      "Elements"
    ],
    "title": "#75",
    "statement": "How do you call the integral of any quotient whose numerator is the differential of the denominator?",
    "choices": [
      "A. Co-logarithm",
      "B. Logarithm",
      "C. Product",
      "D. Derivative"
    ],
    "correctIndex": 1,
    "answer": "B. Logarithm",
    "solutionSteps": [
      {
        "text": "When the numerator is the exact differential du of denominator u, the integral is a natural logarithm:",
        "latex": "\\int \\frac{du}{u} = \\ln|u| + C"
      },
      {
        "text": "This is the fundamental logarithmic integration form."
      }
    ],
    "num": 75,
    "set": "refresher-1",
    "tags": [
      "Logarithmic Integral"
    ]
  },
  {
    "id": "rs1-076",
    "subject": "math",
    "topics": [
      "polygons"
    ],
    "title": "#76",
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
        "text": "Write the polygon diagonal formula:",
        "latex": "D = \\frac{n(n - 3)}{2}"
      },
      {
        "text": "Set D = 27 and form a quadratic in n:",
        "latex": "n(n - 3) = 54 \\implies n^2 - 3n - 54 = 0"
      },
      {
        "text": "Factor and take the positive root:",
        "latex": "(n - 9)(n + 6) = 0 \\implies n = 9 \\text{ (Nonagon)}"
      }
    ],
    "given": [
      "Diagonals D = 27"
    ],
    "num": 76,
    "set": "refresher-1",
    "tags": [
      "Polygon Diagonals"
    ]
  },
  {
    "id": "rs1-077",
    "subject": "math",
    "topics": [
      "Algebra",
      "Elements"
    ],
    "title": "#77",
    "statement": "How do you call the formula used to compute the value of n factorial, which is in symbolic form (n!), where n is a large number?",
    "choices": [
      "A. Matheson formula",
      "B. Diophantine formula",
      "C. Richardson-Duchman formula",
      "D. Stirling's Approximation"
    ],
    "correctIndex": 3,
    "answer": "D. Stirling's Approximation",
    "solutionSteps": [
      {
        "text": "Stirling's Approximation estimates large factorials accurately:",
        "latex": "n! \\approx \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n"
      },
      {
        "text": "Essential in statistical mechanics, probability, and combinatorics for large n."
      }
    ],
    "num": 77,
    "set": "refresher-1",
    "tags": [
      "Stirling's Approximation"
    ]
  },
  {
    "id": "rs1-078",
    "subject": "math",
    "topics": [
      "Thermo & Fluids",
      "Elements"
    ],
    "title": "#78",
    "statement": "What is the reason why an Ivory soap floats in water?",
    "choices": [
      "A. All matter has mass",
      "B. The specific gravity of Ivory soap is greater than that of water",
      "C. The density of Ivory soap is unity",
      "D. The specific gravity of Ivory soap is less than that of water"
    ],
    "correctIndex": 3,
    "answer": "D. The specific gravity of Ivory soap is less than that of water",
    "solutionSteps": [
      {
        "text": "By Archimedes' principle, an object floats if its average density (specific gravity) is less than that of water:",
        "latex": "SG_{\\text{soap}} < SG_{\\text{water}} = 1.0"
      },
      {
        "text": "Ivory soap contains whipped air pockets that lower its SG below 1.0."
      }
    ],
    "num": 78,
    "set": "refresher-1",
    "tags": [
      "Buoyancy"
    ]
  },
  {
    "id": "rs1-079",
    "subject": "math",
    "topics": [
      "solids-general",
      "Elements"
    ],
    "title": "#79",
    "statement": "When two planes intersect with each other, the amount of divergence between the two planes is expressed by measuring the:",
    "choices": [
      "A. Reflex angle",
      "B. Dihedral angle",
      "C. Polyhedral angle",
      "D. Plane angle"
    ],
    "correctIndex": 1,
    "answer": "B. Dihedral angle",
    "solutionSteps": [
      {
        "text": "The angle of opening (divergence) between two intersecting planes is a dihedral angle, measured between normals or perpendicular lines in each plane."
      },
      {
        "text": "Distinction: A polyhedral angle is formed by 3 or more planes meeting at a common vertex."
      }
    ],
    "num": 79,
    "set": "refresher-1",
    "tags": [
      "Dihedral Angle"
    ]
  },
  {
    "id": "rs1-080",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#80",
    "statement": "What do you think is the output or sales at which income is insufficient to equal operating cost?",
    "choices": [
      "A. Break-even point",
      "B. Depreciation",
      "C. Investment",
      "D. Cash flow"
    ],
    "correctIndex": 0,
    "answer": "A. Break-even point",
    "solutionSteps": [
      {
        "text": "The break-even point is the sales/output level where total revenue equals total operating cost (zero profit/loss):",
        "latex": "\\text{Total Revenue} = \\text{Fixed Cost} + \\text{Variable Cost}"
      },
      {
        "text": "Below break-even, income is insufficient to cover operating cost."
      }
    ],
    "num": 80,
    "set": "refresher-1",
    "tags": [
      "Break-even Point"
    ]
  },
  {
    "id": "rs1-081",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#81",
    "statement": "What is an estimate of an asset's net market value at the end of its estimated life?",
    "choices": [
      "A. Book value",
      "B. Depreciation",
      "C. Salvage value",
      "D. Cash flow"
    ],
    "correctIndex": 2,
    "answer": "C. Salvage value",
    "solutionSteps": [
      {
        "text": "Salvage value (residual/scrap value) is the estimated net market value of an asset at the end of its useful life."
      },
      {
        "text": "Distinction: Book value is original cost minus accumulated depreciation at any point in time."
      }
    ],
    "num": 81,
    "set": "refresher-1",
    "tags": [
      "Salvage Value"
    ]
  },
  {
    "id": "rs1-082",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#82",
    "statement": "What do you think is the lessening of the value of an asset due to a decrease in the quantity available, as in coal, oil, and timber in forests?",
    "choices": [
      "A. Depletion",
      "B. Amortization",
      "C. Depreciation",
      "D. Investment"
    ],
    "correctIndex": 0,
    "answer": "A. Depletion",
    "solutionSteps": [
      {
        "text": "Depletion accounts for the physical exhaustion of finite natural resources (mines, oil wells, timber)."
      },
      {
        "text": "Distinction: Depreciation applies to physical equipment; Amortization applies to intangible assets/loans."
      }
    ],
    "num": 82,
    "set": "refresher-1",
    "tags": [
      "Depletion"
    ]
  },
  {
    "id": "rs1-083",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#83",
    "statement": "What can you say about the present worth of all depreciation over the economic life of the item?",
    "choices": [
      "A. Maintenance",
      "B. Capital recovery",
      "C. Annuity",
      "D. Depreciation recovery"
    ],
    "correctIndex": 3,
    "answer": "D. Depreciation recovery",
    "solutionSteps": [
      {
        "text": "The present worth of all depreciation charges over an asset economic life is termed depreciation recovery."
      },
      {
        "text": "Standard board-exam definition in Engineering Economics."
      }
    ],
    "num": 83,
    "set": "refresher-1",
    "tags": [
      "Depreciation Recovery"
    ]
  },
  {
    "id": "rs1-084",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#84",
    "statement": "What do you think is the provision in the contract that indicates the possible adjustment of material cost and labor cost?",
    "choices": [
      "A. Secondary clause",
      "B. Specification",
      "C. Escalatory clause",
      "D. General provision"
    ],
    "correctIndex": 2,
    "answer": "C. Escalatory clause",
    "solutionSteps": [
      {
        "text": "An escalatory (escalation) clause allows contract prices to be adjusted if material or labor costs fluctuate significantly."
      },
      {
        "text": "Common in multi-year construction and mechanical installation contracts."
      }
    ],
    "num": 84,
    "set": "refresher-1",
    "tags": [
      "Escalatory Clause"
    ]
  },
  {
    "id": "rs1-085",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#85",
    "statement": "This is the process of determining the value of certain property for specific reasons. Guess, what is this?",
    "choices": [
      "A. Amortization",
      "B. Investment",
      "C. Appraisal",
      "D. Depreciation"
    ],
    "correctIndex": 2,
    "answer": "C. Appraisal",
    "solutionSteps": [
      {
        "text": "Appraisal (valuation) is the systematic process of estimating the fair monetary value of property for sale, tax, or insurance purposes."
      },
      {
        "text": "Distinction: Depreciation tracks cost allocation over time rather than market valuation."
      }
    ],
    "num": 85,
    "set": "refresher-1",
    "tags": [
      "Appraisal"
    ]
  },
  {
    "id": "rs1-086",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#86",
    "statement": "How do you call those products or services that are directly used by people to satisfy their wants?",
    "choices": [
      "A. Consumer goods and services",
      "B. Producer goods and services",
      "C. Necessity products and services",
      "D. Luxury products and services"
    ],
    "correctIndex": 0,
    "answer": "A. Consumer goods and services",
    "solutionSteps": [
      {
        "text": "Consumer goods and services directly satisfy human wants and needs (e.g., food, clothing, appliances)."
      },
      {
        "text": "Contrast: Producer goods are used to manufacture other goods."
      }
    ],
    "num": 86,
    "set": "refresher-1",
    "tags": [
      "Consumer Goods"
    ]
  },
  {
    "id": "rs1-087",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#87",
    "statement": "These are used to produce consumer goods and services. Guess, what are these?",
    "choices": [
      "A. Consumer goods and services",
      "B. Producer goods and services",
      "C. Necessity products and services",
      "D. Luxury products and services"
    ],
    "correctIndex": 1,
    "answer": "B. Producer goods and services",
    "solutionSteps": [
      {
        "text": "Producer (capital) goods and services—such as lathes, generators, and factory buildings—are used to produce consumer goods."
      },
      {
        "text": "Direct pair with Question #86."
      }
    ],
    "num": 87,
    "set": "refresher-1",
    "tags": [
      "Producer Goods"
    ]
  },
  {
    "id": "rs1-088",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#88",
    "statement": "What do you think are those products or services that are required to support human life and activities that will be purchased in somewhat the same quantity even though the price varies considerably?",
    "choices": [
      "A. Consumer goods and services",
      "B. Producer goods and services",
      "C. Necessity products and services",
      "D. Luxury products and services"
    ],
    "correctIndex": 2,
    "answer": "C. Necessity products and services",
    "solutionSteps": [
      {
        "text": "Necessity products and services have inelastic demand: people buy roughly the same quantity even when prices rise (e.g., staple food, water, basic utilities)."
      },
      {
        "text": "Contrast: Luxury goods show elastic demand and drop sharply when prices increase."
      }
    ],
    "num": 88,
    "set": "refresher-1",
    "tags": [
      "Necessity Products"
    ]
  },
  {
    "id": "rs1-089",
    "subject": "math",
    "topics": [
      "prisms-cylinders",
      "Elements"
    ],
    "title": "#89",
    "statement": "How do you call a cylinder with elliptical cross section?",
    "choices": [
      "A. Ellipsoid",
      "B. Cylindroid",
      "C. Hyperboloid",
      "D. Paraboloid"
    ],
    "correctIndex": 1,
    "answer": "B. Cylindroid",
    "solutionSteps": [
      {
        "text": "A cylinder whose right cross-section is an ellipse is called a cylindroid (elliptic cylinder):",
        "latex": "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\quad z \\in \\mathbb{R}"
      },
      {
        "text": "Distinction: An ellipsoid is closed along all three axes."
      }
    ],
    "num": 89,
    "set": "refresher-1",
    "tags": [
      "Cylindroid"
    ]
  },
  {
    "id": "rs1-090",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#90",
    "statement": "How do you call a market whereby there is only one buyer of an item for which there are no goods substitutes?",
    "choices": [
      "A. Monopoly",
      "B. Monopsony",
      "C. Oligopoly",
      "D. Oligopsony"
    ],
    "correctIndex": 1,
    "answer": "B. Monopsony",
    "solutionSteps": [
      {
        "text": "Market structure suffixes: \"-poly\" = sellers, \"-psony\" = buyers; \"mono-\" = one, \"oligo-\" = few."
      },
      {
        "text": "One buyer with no close substitutes → Monopsony (contrast: Monopoly = one seller)."
      }
    ],
    "num": 90,
    "set": "refresher-1",
    "tags": [
      "Monopsony"
    ]
  },
  {
    "id": "rs1-091",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#91",
    "statement": "Which statement about a charge placed on a dielectric material is true?",
    "choices": [
      "A. The charge increases the conductivity of the material",
      "B. The charge is confined to the region in which the charge was placed",
      "C. The charge is immediately lost to the atmosphere",
      "D. The charge is instantly carried to the material's surface"
    ],
    "correctIndex": 1,
    "answer": "B. The charge is confined to the region in which the charge was placed",
    "solutionSteps": [
      {
        "text": "A dielectric is an electrical insulator lacking free mobile charge carriers."
      },
      {
        "text": "Therefore, any charge placed on a dielectric stays localized/confined where it was deposited (unlike conductors, where charge spreads to the outer surface)."
      }
    ],
    "num": 91,
    "set": "refresher-1",
    "tags": [
      "Dielectric Charge"
    ]
  },
  {
    "id": "rs1-092",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#92",
    "statement": "Which of the following is not a property of magnetic field lines?",
    "choices": [
      "A. Magnetic field lines have no beginnings and no ends",
      "B. The lines cross themselves only at right angles",
      "C. The lines intersect surfaces of equal intensity at right angles",
      "D. The field is stronger where the lines are closer together"
    ],
    "correctIndex": 1,
    "answer": "B. The lines cross themselves only at right angles",
    "solutionSteps": [
      {
        "text": "Magnetic field lines form closed loops, are denser where B is stronger, and NEVER intersect each other (intersection would imply two field directions at one point)."
      },
      {
        "text": "Hence statement B (\"cross themselves at right angles\") is false."
      }
    ],
    "num": 92,
    "set": "refresher-1",
    "tags": [
      "Magnetic Field Lines"
    ]
  },
  {
    "id": "rs1-093",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#93",
    "statement": "Tesla is a unit of which of the following?",
    "choices": [
      "A. Magnetic induction",
      "B. Inductance",
      "C. Capacitance",
      "D. Magnetic flux"
    ],
    "correctIndex": 0,
    "answer": "A. Magnetic induction",
    "solutionSteps": [
      {
        "text": "Tesla (T) is the SI unit of magnetic flux density / magnetic induction B:",
        "latex": "1\\text{ T} = 1\\text{ Wb/m}^2 = 1\\text{ N/(A}\\cdot\\text{m)}"
      },
      {
        "text": "Distractor units: Magnetic flux = Weber (Wb), Inductance = Henry (H), Capacitance = Farad (F)."
      }
    ],
    "num": 93,
    "set": "refresher-1",
    "tags": [
      "Tesla"
    ]
  },
  {
    "id": "rs1-094",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#94",
    "statement": "What is a pole pitch?",
    "choices": [
      "A. The angle at which the pole windings are wound",
      "B. The space on the stator allocated to two poles",
      "C. The space on the stator allocated to one pole",
      "D. The mica used to insulate the poles from each other"
    ],
    "correctIndex": 2,
    "answer": "C. The space on the stator allocated to one pole",
    "solutionSteps": [
      {
        "text": "In rotating electrical machines, pole pitch is the peripheral distance (or number of stator slots) allocated to one magnetic pole:",
        "latex": "\\text{Pole Pitch} = \\frac{\\text{Stator Slots}}{\\text{Number of Poles}} \\;\\; (180^\\circ\\text{ electrical})"
      },
      {
        "text": "Used to specify full-pitch vs. fractional-pitch armature windings."
      }
    ],
    "num": 94,
    "set": "refresher-1",
    "tags": [
      "Pole Pitch"
    ]
  },
  {
    "id": "rs1-095",
    "subject": "math",
    "topics": [
      "polygons",
      "Elements"
    ],
    "title": "#95",
    "statement": "How do you call a polygon with 10,000 sides?",
    "choices": [
      "A. Hectogon",
      "B. Chiliagon",
      "C. Myriagon",
      "D. Octacontagon"
    ],
    "correctIndex": 2,
    "answer": "C. Myriagon",
    "solutionSteps": [
      {
        "text": "Greek large-polygon roots: Hectogon = 100, Chiliagon = 1,000, Myriagon = 10,000, Octacontagon = 80."
      },
      {
        "text": "Memory cue: \"Myriad\" historically means 10,000 → Myriagon."
      }
    ],
    "num": 95,
    "set": "refresher-1",
    "tags": [
      "10,000-gon"
    ]
  },
  {
    "id": "rs1-096",
    "subject": "math",
    "topics": [
      "triangles",
      "Elements"
    ],
    "title": "#96",
    "statement": "Any line segment joining a vertex of a triangle to a point on the opposite side is called as:",
    "choices": [
      "A. Newton line",
      "B. Secant",
      "C. Cevian",
      "D. Euclidian line"
    ],
    "correctIndex": 2,
    "answer": "C. Cevian",
    "solutionSteps": [
      {
        "text": "A cevian (named after Giovanni Ceva) is any line segment from a triangle vertex to a point on the opposite side (or its extension)."
      },
      {
        "text": "Special cevians include medians, altitudes, and angle bisectors."
      }
    ],
    "num": 96,
    "set": "refresher-1",
    "tags": [
      "Cevian"
    ]
  },
  {
    "id": "rs1-097",
    "subject": "math",
    "topics": [
      "Physics & EE",
      "Elements"
    ],
    "title": "#97",
    "statement": "It is any influence capable of producing a change in the motion of an object.",
    "choices": [
      "A. Force",
      "B. Acceleration",
      "C. Friction",
      "D. Velocity"
    ],
    "correctIndex": 0,
    "answer": "A. Force",
    "solutionSteps": [
      {
        "text": "By Newton's First and Second Laws, force is any interaction that changes an object's state of motion:",
        "latex": "\\vec{F} = m\\vec{a} = \\frac{d\\vec{p}}{dt}"
      },
      {
        "text": "Acceleration is the resulting kinematic effect; force is the causal influence."
      }
    ],
    "num": 97,
    "set": "refresher-1",
    "tags": [
      "Force"
    ]
  },
  {
    "id": "rs1-098",
    "subject": "math",
    "topics": [
      "Eng Econ",
      "Elements"
    ],
    "title": "#98",
    "statement": "How do you call the amount needed at the beginning of operations that permits the enterprise to begin functioning before it receives any income from the sales of its product or service?",
    "choices": [
      "A. Initial working capital",
      "B. Regular working capital",
      "C. Equity",
      "D. Annuity"
    ],
    "correctIndex": 0,
    "answer": "A. Initial working capital",
    "solutionSteps": [
      {
        "text": "Initial working capital is the startup fund needed to cover operating expenses before sales revenues begin flowing in."
      },
      {
        "text": "Distinction: Regular working capital sustains ongoing day-to-day operations afterward."
      }
    ],
    "num": 98,
    "set": "refresher-1",
    "tags": [
      "Initial Working Capital"
    ]
  },
  {
    "id": "rs1-099",
    "subject": "math",
    "topics": [
      "Analytic Geom",
      "Elements"
    ],
    "title": "#99",
    "statement": "In the problem of writing the equation of a certain curve with respect to another set of axes in which the new axes are parallel to the original axes and similarly directed, this is known as:",
    "choices": [
      "A. Translation of axes",
      "B. Reversal of axes",
      "C. Notation of axes",
      "D. Relocation of axes"
    ],
    "correctIndex": 0,
    "answer": "A. Translation of axes",
    "solutionSteps": [
      {
        "text": "Shifting the coordinate origin to (h, k) while keeping the new axes parallel and identically oriented is called translation of axes:",
        "latex": "x = x' + h,\\quad y = y' + k"
      },
      {
        "text": "Contrast: Changing axis angles while keeping the origin fixed is rotation of axes."
      }
    ],
    "num": 99,
    "set": "refresher-1",
    "tags": [
      "Translation of Axes"
    ]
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
    "title": "#100",
    "statement": "How do you call a ring-shaped surface or solid obtained by rotating a circle about a coplanar line that does not intersect it?",
    "choices": [
      "A. Torus",
      "B. Annulus",
      "C. Circoloid",
      "D. Annular"
    ],
    "correctIndex": 0,
    "answer": "A. Torus",
    "solutionSteps": [
      {
        "text": "Revolving a circle of radius r about a coplanar non-intersecting axis at distance R > r generates a torus (donut shape):",
        "latex": "V = 2\\pi^2 R r^2,\\quad SA = 4\\pi^2 R r"
      },
      {
        "text": "Distinction: An annulus is a flat 2D ring between two concentric circles."
      }
    ],
    "num": 100,
    "set": "refresher-1",
    "tags": [
      "Torus"
    ]
  }
];

if (window.FormulaRegistry) {
  window.FormulaRegistry.registerProblems(HARDCODED_PROBLEMS);
}
