window.ProblemCaltech = (() => {
  const DATA = {
  "rs1-001": {
    "mode": "MODE 3 → 1 (SD)",
    "title": "1-Var STAT Sum of Squares",
    "steps": [
      {
        "text": "Enter 1-variable statistics mode:",
        "keys": [
          "MODE",
          "3",
          "1"
        ]
      },
      {
        "text": "Input the 4 data values, then switch to calc screen:",
        "keys": [
          "9",
          "=",
          "11",
          "=",
          "23",
          "=",
          "35",
          "=",
          "CA"
        ]
      },
      {
        "text": "Evaluate √(Σx² / n) directly from STAT menus:",
        "keys": [
          "√(",
          "Apps",
          "4",
          "1",
          "÷",
          "Apps",
          "5",
          "1",
          ")",
          "="
        ]
      }
    ],
    "display": "22.11334439",
    "tip": "Works for any dataset size up to 80 entries (FREQ OFF) without manually squaring each term."
  },
  "rs1-002": {
    "mode": "MODE 1 (COMP · Rad)",
    "title": "Direct Definite Integral",
    "setup": "Switch angle unit to Radians first: Shift → SET-UP → 4 (Rad).",
    "steps": [
      {
        "text": "Set Radian mode and enter COMP:",
        "keys": [
          "Shift",
          "SET-UP",
          "4",
          "MODE",
          "1"
        ]
      },
      {
        "text": "Enter the definite integral with limits -1 to 2:",
        "keys": [
          "∫(",
          "Alpha",
          "X",
          "x³",
          "+",
          "Alpha",
          "X",
          "^",
          "5",
          "+",
          "sin(",
          "Alpha",
          "X",
          ")",
          ",",
          "-1",
          ",",
          "2",
          ")",
          "="
        ]
      }
    ],
    "display": "15.20642073",
    "tip": "Switch back to Degrees (Shift → SET-UP → 3) immediately afterward so later trig problems are unaffected."
  },
  "rs1-003": {
    "mode": "MODE 1 (COMP)",
    "title": "Direct SHIFT SOLVE",
    "steps": [
      {
        "text": "Type the equation verbatim using Alpha X and Alpha =:",
        "keys": [
          "(",
          "2",
          "Alpha",
          "X",
          "-",
          "6",
          ")",
          "÷",
          "2",
          "Alpha",
          "=",
          "20"
        ]
      },
      {
        "text": "Run Newton solver with any initial guess (e.g., 10):",
        "keys": [
          "Shift",
          "SOLVE",
          "10",
          "="
        ]
      }
    ],
    "display": "X = 23",
    "tip": "Zero algebra rearrangement needed—let SOLVE isolate X directly."
  },
  "rs1-004": {
    "mode": "MODE 1 (COMP)",
    "title": "Effective Rate Store + SHIFT SOLVE",
    "steps": [
      {
        "text": "Convert 6% effective annual to monthly rate and store in A:",
        "keys": [
          "(",
          "1.06",
          ")",
          "^",
          "(",
          "1",
          "÷",
          "12",
          ")",
          "-",
          "1",
          "Shift",
          "STO",
          "A"
        ]
      },
      {
        "text": "Enter the loan amortization equation for monthly payment X:",
        "keys": [
          "50000",
          "Alpha",
          "=",
          "Alpha",
          "X",
          "×",
          "(",
          "1",
          "-",
          "(",
          "1",
          "+",
          "Alpha",
          "A",
          ")",
          "^",
          "-120",
          ")",
          "÷",
          "Alpha",
          "A"
        ]
      },
      {
        "text": "Solve for X using a nearby guess (e.g., 500):",
        "keys": [
          "Shift",
          "SOLVE",
          "500",
          "="
        ]
      }
    ],
    "display": "X = 551.12",
    "tip": "Storing the full-precision monthly rate in memory A avoids intermediate rounding drift."
  },
  "rs1-006": {
    "mode": "MODE 1 (COMP)",
    "title": "One-Line Circle Diameter Shortcut",
    "steps": [
      {
        "text": "From x² + y² + Dx + Ey + F = 0, use d = 2√((D/2)² + (E/2)² - F):",
        "keys": [
          "2",
          "√(",
          "(",
          "-6",
          "÷",
          "2",
          ")",
          "x²",
          "+",
          "(",
          "4",
          "÷",
          "2",
          ")",
          "x²",
          "-",
          "(",
          "-23",
          ")",
          ")",
          "="
        ]
      }
    ],
    "display": "12",
    "tip": "Always watch the sign on F: subtracting (-23) adds +23 inside the radical."
  },
  "rs1-007": {
    "mode": "MODE 1 (COMP)",
    "title": "Direct Compound Discounting",
    "steps": [
      {
        "text": "Semi-annual 12% for 8 yrs → i = 0.06, n = 16:",
        "keys": [
          "6000",
          "×",
          "(",
          "1.06",
          ")",
          "^",
          "-16",
          "="
        ]
      }
    ],
    "display": "2361.8777",
    "tip": "Using a negative exponent (-16) is faster than typing a fraction bar."
  },
  "rs1-008": {
    "mode": "MODE 1 (COMP)",
    "title": "Factorial Fraction for Repeats",
    "steps": [
      {
        "text": "Tally ENGINEERING (11 letters; E:3, N:3, G:2, I:2) and compute:",
        "keys": [
          "11",
          "Shift",
          "x!",
          "÷",
          "(",
          "3",
          "Shift",
          "x!",
          "×",
          "3",
          "Shift",
          "x!",
          "×",
          "2",
          "Shift",
          "x!",
          "×",
          "2",
          "Shift",
          "x!",
          ")",
          "="
        ]
      }
    ],
    "display": "277200",
    "tip": "Enclose the entire denominator in parentheses so all repeat factorials divide 11!."
  },
  "rs1-009": {
    "mode": "MODE 1 (COMP)",
    "title": "Numeric Implicit Derivative Check",
    "steps": [
      {
        "text": "Substitute X = 3 into 9(X + Y)² - 16X² = 0 and solve for Y:",
        "keys": [
          "9",
          "(",
          "3",
          "+",
          "Alpha",
          "X",
          ")",
          "x²",
          "-",
          "16",
          "×",
          "3",
          "x²",
          "Shift",
          "SOLVE",
          "1",
          "="
        ]
      },
      {
        "text": "Divide resulting Y (= 1) by X (= 3) to get slope dy/dx:",
        "keys": [
          "Ans",
          "÷",
          "3",
          "=",
          "F↔D"
        ]
      }
    ],
    "display": "1/3",
    "tip": "For homogeneous conic lines through the origin, slope dy/dx equals Y / X directly."
  },
  "rs1-010": {
    "mode": "MODE 1 (COMP)",
    "title": "Simple Interest Present Worth",
    "steps": [
      {
        "text": "Compute F / (1 + r·t) with t = 7/12 year:",
        "keys": [
          "70000",
          "÷",
          "(",
          "1",
          "+",
          "0.12",
          "×",
          "(",
          "7",
          "÷",
          "12",
          ")",
          ")",
          "="
        ]
      }
    ],
    "display": "65420.56075",
    "tip": "Keep 7÷12 inside the expression instead of rounding 0.5833 manually."
  },
  "rs1-011": {
    "mode": "MODE 1 (COMP)",
    "title": "Built-in LCM App (Zero Factoring)",
    "steps": [
      {
        "text": "Open COMP Apps menu and choose 7: LCM:",
        "keys": [
          "MODE",
          "1",
          "Apps",
          "7"
        ]
      },
      {
        "text": "Input both denominators separated by comma (Shift ,):",
        "keys": [
          "12",
          "Shift",
          ",",
          "16",
          ")",
          "="
        ]
      }
    ],
    "display": "48",
    "tip": "F-789SGA LCM( accepts up to 3 positive integers; Apps → 8 gives GCD the same way."
  },
  "rs1-012": {
    "mode": "MODE 1 (COMP)",
    "title": "Combinations Ratio (nCr)",
    "steps": [
      {
        "text": "Compute C(4, 2) / C(9, 2) using Shift nCr:",
        "keys": [
          "(",
          "4",
          "Shift",
          "nCr",
          "2",
          ")",
          "÷",
          "(",
          "9",
          "Shift",
          "nCr",
          "2",
          ")",
          "="
        ]
      },
      {
        "text": "Toggle fraction 1/6 to decimal:",
        "keys": [
          "F↔D"
        ]
      }
    ],
    "display": "0.1666666667",
    "tip": "nCr works instantly for any batch draw size without chaining conditional fractions."
  },
  "rs1-013": {
    "mode": "MODE 1 (COMP)",
    "title": "Clock Equation via SHIFT SOLVE",
    "steps": [
      {
        "text": "At 3:00 hour hand is at 15 min; set opposite separation = 30:",
        "keys": [
          "Alpha",
          "X",
          "-",
          "(",
          "15",
          "+",
          "Alpha",
          "X",
          "÷",
          "12",
          ")",
          "Alpha",
          "=",
          "30"
        ]
      },
      {
        "text": "Solve for minutes past 3:00:",
        "keys": [
          "Shift",
          "SOLVE",
          "45",
          "="
        ]
      }
    ],
    "display": "X = 49.0909",
    "tip": "Change 30 to 0 for coincident hands or 15 for perpendicular (90°) hands."
  },
  "rs1-014": {
    "mode": "MODE 1 (COMP)",
    "title": "Equilateral Area + Exact/Decimal Toggle",
    "steps": [
      {
        "text": "Evaluate (√3 / 4) × 15²:",
        "keys": [
          "√(",
          "3",
          ")",
          "÷",
          "4",
          "×",
          "15",
          "x²",
          "="
        ]
      },
      {
        "text": "Convert exact radical form to decimal:",
        "keys": [
          "F↔D"
        ]
      }
    ],
    "display": "97.42785793",
    "tip": "F↔D flips cleanly between 225√3/4 and 97.43 m² in Maths display mode."
  },
  "rs1-015": {
    "mode": "MODE 1 (COMP)",
    "title": "Reynolds Number + ENG Notation",
    "steps": [
      {
        "text": "Compute Re = ρ·v·(2r) / μ in SI units (m, m/s, Pa·s):",
        "keys": [
          "1000",
          "×",
          "10",
          "×",
          "2",
          "×",
          "0.254",
          "÷",
          "1.131",
          "×10ˣ",
          "-2",
          "="
        ]
      }
    ],
    "display": "449160.0354",
    "tip": "Any Re > 4000 in a circular pipe immediately confirms Turbulent flow."
  },
  "rs1-016": {
    "mode": "MODE 1 (COMP)",
    "title": "Arbitrary Angle Substitution (STO X)",
    "steps": [
      {
        "text": "Store a non-special test angle (e.g., 23°) in variable X:",
        "keys": [
          "23",
          "Shift",
          "STO",
          "X"
        ]
      },
      {
        "text": "Evaluate Choice A (2cos²X - 1):",
        "keys": [
          "2",
          "cos(",
          "Alpha",
          "X",
          ")",
          "x²",
          "-",
          "1",
          "="
        ]
      },
      {
        "text": "Evaluate Choice C (cos³X - sin³X) and compare:",
        "keys": [
          "cos(",
          "Alpha",
          "X",
          ")",
          "x³",
          "-",
          "sin(",
          "Alpha",
          "X",
          ")",
          "x³",
          "="
        ]
      }
    ],
    "display": "A, B, D = 0.6947 · C = 0.7205",
    "tip": "Never pick 0°, 45°, or 90° as test angles—non-special primes like 23° expose false identities instantly."
  },
  "rs1-017": {
    "mode": "MODE 3 → 1 (SD)",
    "title": "Direct Median via S-PTS (No Sorting)",
    "steps": [
      {
        "text": "Enter 1-variable statistics mode:",
        "keys": [
          "MODE",
          "3",
          "1"
        ]
      },
      {
        "text": "Enter all 8 values in any order, then press CA:",
        "keys": [
          "18",
          "=",
          "24",
          "=",
          "27",
          "=",
          "30",
          "=",
          "36",
          "=",
          "42",
          "=",
          "50",
          "=",
          "60",
          "=",
          "CA"
        ]
      },
      {
        "text": "Read Median directly from S-PTS menu (6 → 3):",
        "keys": [
          "Apps",
          "6",
          "3",
          "="
        ]
      }
    ],
    "display": "33",
    "tip": "Apps → 6 also gives minX (1), maxX (2), mode (4), Q1 (5), Q3 (6), and Range (7) in one screen."
  },
  "rs1-018": {
    "mode": "MODE 1 (COMP)",
    "title": "Direct nPr Key",
    "steps": [
      {
        "text": "Compute permutations of 3 objects taken 2 at a time:",
        "keys": [
          "3",
          "Shift",
          "nPr",
          "2",
          "="
        ]
      }
    ],
    "display": "6",
    "tip": "Use nPr when order matters (xy ≠ yx) and nCr when order does not matter."
  },
  "rs1-019": {
    "mode": "MODE 1 (COMP)",
    "title": "Instant Hypotenuse via Pol(x, y)",
    "steps": [
      {
        "text": "Convert legs (7, 14) directly to polar radius r:",
        "keys": [
          "Shift",
          "Pol(",
          "7",
          "Shift",
          ",",
          "14",
          ")",
          "="
        ]
      }
    ],
    "display": "r = 15.65247584",
    "tip": "Pol(x, y) computes √(x² + y²) AND angle θ simultaneously, auto-storing r in X and θ in Y."
  },
  "rs1-020": {
    "mode": "MODE 1 (COMP)",
    "title": "Kinematics + Built-in CONVT (m → ft)",
    "steps": [
      {
        "text": "Compute distance in meters: ((v₁ + v₂)/2 ÷ 3.6) × t:",
        "keys": [
          "(",
          "40",
          "+",
          "90",
          ")",
          "÷",
          "2",
          "÷",
          "3.6",
          "×",
          "8",
          "="
        ]
      },
      {
        "text": "Press CONVT, stay on Distance page, select m → ft:",
        "keys": [
          "CONVT",
          "▶",
          "m→ft",
          "="
        ]
      }
    ],
    "display": "473.899 ft (≈ 474 ft)",
    "tip": "F-789SGA has 172 built-in unit conversions under CONVT (use ▲/▼ for categories, ◀/▶ for units)."
  },
  "rs1-021": {
    "mode": "MODE 1 (COMP)",
    "title": "Simple Interest Rate via SHIFT SOLVE",
    "steps": [
      {
        "text": "Enter F = P(1 + r·t) with X as the unknown rate:",
        "keys": [
          "45937.5",
          "Alpha",
          "=",
          "37500",
          "(",
          "1",
          "+",
          "Alpha",
          "X",
          "×",
          "16",
          "÷",
          "12",
          ")"
        ]
      },
      {
        "text": "Solve for rate X:",
        "keys": [
          "Shift",
          "SOLVE",
          "0.1",
          "="
        ]
      }
    ],
    "display": "X = 0.16875 (≈ 0.17)",
    "tip": "Works equally well if t or P is the unknown—just put Alpha X in that slot."
  },
  "rs1-022": {
    "mode": "MODE 1 (COMP)",
    "title": "Direct Exponential Discounting (eˣ)",
    "steps": [
      {
        "text": "Evaluate P = F·e^(-rt) using Shift eˣ:",
        "keys": [
          "20000",
          "×",
          "Shift",
          "eˣ",
          "(",
          "-0.08",
          "×",
          "5",
          ")",
          "="
        ]
      }
    ],
    "display": "13406.40092",
    "tip": "For continuous compounding, negative exponent discounts F → P; positive compounds P → F."
  },
  "rs1-023": {
    "mode": "MODE 1 (COMP)",
    "title": "Net Wage via SHIFT SOLVE",
    "steps": [
      {
        "text": "Enter (20 - 3)X - 20(350) = 10000:",
        "keys": [
          "(",
          "20",
          "-",
          "3",
          ")",
          "Alpha",
          "X",
          "-",
          "20",
          "×",
          "350",
          "Alpha",
          "=",
          "10000"
        ]
      },
      {
        "text": "Solve for daily wage X:",
        "keys": [
          "Shift",
          "SOLVE",
          "500",
          "="
        ]
      }
    ],
    "display": "X = 1000",
    "tip": "Typing (20 - 3) directly avoids mental subtraction mistakes under exam pressure."
  },
  "rs1-024": {
    "mode": "MODE 3 → 5 (e EXP)",
    "title": "Exponential Regression (Newton's Cooling)",
    "steps": [
      {
        "text": "Enter STAT e-Exponential regression (y = Ae^(Bx)):",
        "keys": [
          "MODE",
          "3",
          "5"
        ]
      },
      {
        "text": "Input x = time (0, 3) and y = T - Tₘ (70-20=50, 40-20=20):",
        "keys": [
          "0",
          "=",
          "3",
          "=",
          "▶",
          "▲",
          "50",
          "=",
          "20",
          "=",
          "CA"
        ]
      },
      {
        "text": "Predict excess temperature at t = 6 via ŷ, then add ambient 20:",
        "keys": [
          "6",
          "Apps",
          "8",
          "5",
          "+",
          "20",
          "="
        ]
      }
    ],
    "display": "28",
    "tip": "Zero k-constant solving! To find the TIME for a target temperature T instead, enter (T - Tₘ) then Apps → 8 → 4 (x̂)."
  },
  "rs1-025": {
    "mode": "MODE 1 (COMP)",
    "title": "Washer Integral → Exact π Fraction",
    "steps": [
      {
        "text": "Integrate [R(x)² - r(x)²] from 0 to 2 (omit π so F↔D gives exact fraction):",
        "keys": [
          "∫(",
          "(",
          "2",
          "Alpha",
          "X",
          ")",
          "x²",
          "-",
          "(",
          "Alpha",
          "X",
          "x²",
          ")",
          "x²",
          ",",
          "0",
          ",",
          "2",
          ")",
          "="
        ]
      },
      {
        "text": "Convert 4.26667 to exact fraction and re-attach π:",
        "keys": [
          "F↔D"
        ]
      }
    ],
    "display": "64/15  →  64π / 15",
    "tip": "Omitting π during numerical integration lets F↔D snap cleanly to exact board-exam fractions."
  },
  "rs1-026": {
    "mode": "MODE 1 (COMP · Rad)",
    "title": "Related Rates via Numerical d/dx",
    "setup": "Switch angle unit to Radians first: Shift → SET-UP → 4 (Rad).",
    "steps": [
      {
        "text": "Set Radian mode and differentiate x(t) = 20·tan(2πt) at t = 0:",
        "keys": [
          "Shift",
          "SET-UP",
          "4",
          "Shift",
          "d/dx(",
          "20",
          "tan(",
          "2",
          "Shift",
          "π",
          "Alpha",
          "X",
          ")",
          ",",
          "0",
          ")",
          "="
        ]
      },
      {
        "text": "Divide numerical output (125.6637) by π to match choices:",
        "keys": [
          "÷",
          "Shift",
          "π",
          "="
        ]
      }
    ],
    "display": "40  →  40π ft/s",
    "tip": "Dividing any decimal result by π immediately checks whether the answer is a clean multiple of π. Reset to Deg afterward!"
  },
  "rs1-027": {
    "mode": "MODE 1 (COMP)",
    "title": "Direct Ellipse Max Area (2ab)",
    "steps": [
      {
        "text": "Evaluate 2√(a²)√(b²) = 2√200·√100:",
        "keys": [
          "2",
          "√(",
          "200",
          ")",
          "×",
          "√(",
          "100",
          ")",
          "=",
          "F↔D"
        ]
      }
    ],
    "display": "282.8427 (≈ 283)",
    "tip": "No calculus needed: any maximum rectangle inscribed in x²/a² + y²/b² = 1 has area 2ab."
  },
  "rs1-028": {
    "mode": "MODE 1 (COMP)",
    "title": "Single-Line Volume Conservation",
    "steps": [
      {
        "text": "Compute [(100/360) × (4/3)π(15)³] ÷ 100 directly:",
        "keys": [
          "(",
          "100",
          "÷",
          "360",
          ")",
          "×",
          "(",
          "4",
          "÷",
          "3",
          ")",
          "Shift",
          "π",
          "×",
          "15",
          "x³",
          "÷",
          "100",
          "=",
          "F↔D"
        ]
      }
    ],
    "display": "39.2699 (≈ 39.27 cm)",
    "tip": "Halve diameter 30 → 15 first; chaining everything in one line prevents intermediate rounding."
  },
  "rs1-029": {
    "mode": "MODE 6 (TABLE)",
    "title": "Optimization Peak Scan (Zero Derivative)",
    "steps": [
      {
        "text": "Enter TABLE mode and type V(X) = X(12 - 2X)²:",
        "keys": [
          "MODE",
          "6",
          "Alpha",
          "X",
          "(",
          "12",
          "-",
          "2",
          "Alpha",
          "X",
          ")",
          "x²",
          "="
        ]
      },
      {
        "text": "Scan integer cut-outs from 1 to 5 (Step 1):",
        "keys": [
          "1",
          "=",
          "5",
          "=",
          "1",
          "="
        ]
      }
    ],
    "display": "X=1:100 · X=2:128 (MAX) · X=3:108",
    "tip": "TABLE mode instantly tests every multiple-choice value (1, 2, 3, 4) side by side."
  },
  "rs1-030": {
    "mode": "MODE 1 (COMP)",
    "title": "Annuity Payment via SHIFT SOLVE",
    "steps": [
      {
        "text": "Set financed balance (9000 - 2000) equal to PW of 10 payments at 4%:",
        "keys": [
          "9000",
          "-",
          "2000",
          "Alpha",
          "=",
          "Alpha",
          "X",
          "×",
          "(",
          "1",
          "-",
          "1.04",
          "^",
          "-10",
          ")",
          "÷",
          "0.04"
        ]
      },
      {
        "text": "Solve for periodic payment X:",
        "keys": [
          "Shift",
          "SOLVE",
          "800",
          "="
        ]
      }
    ],
    "display": "X = 863.036 (≈ P863)",
    "tip": "Using SHIFT SOLVE lets you memorize ONE annuity formula (P = A·[...]) and solve for either P or A."
  },
  "rs1-031": {
    "mode": "MODE 1 (COMP)",
    "title": "One-Line Payback Ratio",
    "steps": [
      {
        "text": "Divide first cost by net annual cash inflow (Revenue - Expense):",
        "keys": [
          "2250000",
          "÷",
          "(",
          "500000",
          "-",
          "50000",
          ")",
          "="
        ]
      }
    ],
    "display": "5",
    "tip": "Always parenthesize (Gross Revenue − Annual O&M) in the denominator."
  },
  "rs1-032": {
    "mode": "MODE 1 (COMP)",
    "title": "Inclusion-Exclusion Percentage",
    "steps": [
      {
        "text": "Compute (Spades + Face - Overlap) / 52 × 100:",
        "keys": [
          "(",
          "13",
          "+",
          "12",
          "-",
          "3",
          ")",
          "÷",
          "52",
          "×",
          "100",
          "=",
          "F↔D"
        ]
      }
    ],
    "display": "42.3077%",
    "tip": "Press F↔D to convert the exact fraction 1100/26 immediately to percentage decimal."
  },
  "rs1-033": {
    "mode": "MODE 3 → 7 (Pwr)",
    "title": "Power Regression (Zero Logarithms)",
    "steps": [
      {
        "text": "Enter STAT Power regression (y = Ax^B) since T = C·V^(1-n):",
        "keys": [
          "MODE",
          "3",
          "7"
        ]
      },
      {
        "text": "Input x = V (0.06, 0.21) and y = T in Kelvin (147+273, 21+273):",
        "keys": [
          "0.06",
          "=",
          "0.21",
          "=",
          "▶",
          "▲",
          "147",
          "+",
          "273",
          "=",
          "21",
          "+",
          "273",
          "=",
          "CA"
        ]
      },
      {
        "text": "Since B = 1 - n, compute n = 1 - B using Apps → 8 → 2:",
        "keys": [
          "1",
          "-",
          "Apps",
          "8",
          "2",
          "="
        ]
      }
    ],
    "display": "1.28469 (≈ 1.285)",
    "tip": "You can type 147+273 directly inside STAT cells! Works for P–V polytropic processes too (n = -B)."
  },
  "rs1-034": {
    "mode": "MODE 1 (COMP)",
    "title": "Single-Line Focal Date Shift",
    "steps": [
      {
        "text": "Shift P500 forward 6 periods and P800 backward 4 periods at 7%:",
        "keys": [
          "500",
          "×",
          "1.07",
          "^",
          "6",
          "+",
          "800",
          "×",
          "1.07",
          "^",
          "-4",
          "="
        ]
      }
    ],
    "display": "1360.6844",
    "tip": "Positive exponent moves money right (future); negative exponent moves money left (past)."
  },
  "rs1-036": {
    "mode": "MODE 1 (COMP)",
    "title": "Bank Discount Rate",
    "steps": [
      {
        "text": "Compute (F - P) / F × 100:",
        "keys": [
          "(",
          "2000",
          "-",
          "1850",
          ")",
          "÷",
          "2000",
          "×",
          "100",
          "=",
          "F↔D"
        ]
      }
    ],
    "display": "7.5%",
    "tip": "Divide by Face Value (2000) for discount rate d; divide by Proceeds (1850) only if asked for effective interest rate i."
  },
  "rs1-037": {
    "mode": "MODE 1 (COMP)",
    "title": "Down Payment + Annuity PW",
    "steps": [
      {
        "text": "Compute 40000 + 5000·(1 - 1.01^(-60)) / 0.01:",
        "keys": [
          "40000",
          "+",
          "5000",
          "×",
          "(",
          "1",
          "-",
          "1.01",
          "^",
          "-60",
          ")",
          "÷",
          "0.01",
          "="
        ]
      }
    ],
    "display": "264775.1934",
    "tip": "Monthly compounding at 12% nominal simplifies cleanly to i = 0.01 and n = 60."
  },
  "rs1-038": {
    "mode": "MODE 1 (COMP)",
    "title": "Memory-Chained Heron & Excircle",
    "steps": [
      {
        "text": "Compute semi-perimeter s and store in memory A:",
        "keys": [
          "(",
          "30",
          "+",
          "35",
          "+",
          "40",
          ")",
          "÷",
          "2",
          "Shift",
          "STO",
          "A"
        ]
      },
      {
        "text": "Compute Heron area using A and store in memory B:",
        "keys": [
          "√(",
          "Alpha",
          "A",
          "(",
          "Alpha",
          "A",
          "-",
          "30",
          ")",
          "(",
          "Alpha",
          "A",
          "-",
          "35",
          ")",
          "(",
          "Alpha",
          "A",
          "-",
          "40",
          ")",
          ")",
          "Shift",
          "STO",
          "B"
        ]
      },
      {
        "text": "Compute excircle perimeter 2π·r_b = 2π·B / (A - 35):",
        "keys": [
          "2",
          "Shift",
          "π",
          "×",
          "Alpha",
          "B",
          "÷",
          "(",
          "Alpha",
          "A",
          "-",
          "35",
          ")",
          "="
        ]
      }
    ],
    "display": "182.5105 cm",
    "tip": "Chaining via STO A and STO B keeps full 18-digit precision with zero retyping."
  },
  "rs1-039": {
    "mode": "MODE 1 (COMP)",
    "title": "Pol(x, y) Ladder Extension",
    "steps": [
      {
        "text": "Find new length using Pol(base, initial_h + 2), then subtract 5:",
        "keys": [
          "Shift",
          "Pol(",
          "3",
          "Shift",
          ",",
          "√(",
          "5",
          "x²",
          "-",
          "3",
          "x²",
          ")",
          "+",
          "2",
          ")",
          "="
        ]
      },
      {
        "text": "Recall new length from X and subtract original 5 m:",
        "keys": [
          "RCL",
          "X",
          "-",
          "5",
          "="
        ]
      }
    ],
    "display": "1.7082 (≈ 1.71 m)",
    "tip": "Pol( automatically writes the hypotenuse into memory X for immediate follow-up arithmetic."
  },
  "rs1-040": {
    "mode": "MODE 1 (COMP)",
    "title": "Percentage Tier via SHIFT SOLVE",
    "steps": [
      {
        "text": "Level 5 minus Level 2 (3 steps down at 5%) equals P3,000:",
        "keys": [
          "Alpha",
          "X",
          "-",
          "Alpha",
          "X",
          "×",
          "1.05",
          "^",
          "-3",
          "Alpha",
          "=",
          "3000"
        ]
      },
      {
        "text": "Solve for present salary X:",
        "keys": [
          "Shift",
          "SOLVE",
          "20000",
          "="
        ]
      }
    ],
    "display": "X = 22032.50",
    "tip": "Using a negative exponent (-3) directly steps down 3 salary tiers without algebra."
  },
  "rs1-041": {
    "mode": "MODE 1 (COMP)",
    "title": "Cube Minus 8 Spheres (One Line)",
    "steps": [
      {
        "text": "With 2 diameters = 60 mm → r = 15 mm; subtract 8 spheres:",
        "keys": [
          "60",
          "x³",
          "-",
          "8",
          "×",
          "(",
          "4",
          "÷",
          "3",
          ")",
          "Shift",
          "π",
          "×",
          "15",
          "x³",
          "="
        ]
      }
    ],
    "display": "102902.6645 mm³",
    "tip": "Speed sanity check: simple cubic packing ALWAYS leaves (1 - π/6) ≈ 47.64% void → 0.4764 × 60³."
  },
  "rs1-042": {
    "mode": "MODE 1 (COMP)",
    "title": "Direct Velocity Integration",
    "steps": [
      {
        "text": "Integrate v(t) = 12t⁴ + 7/t from 0.3 to 0.5:",
        "keys": [
          "∫(",
          "12",
          "Alpha",
          "X",
          "^",
          "4",
          "+",
          "7",
          "÷",
          "Alpha",
          "X",
          ",",
          "0.3",
          ",",
          "0.5",
          ")",
          "="
        ]
      }
    ],
    "display": "3.64499 (≈ 3.64 cm)",
    "tip": "Avoids manually taking natural logs and fifth powers."
  },
  "rs1-043": {
    "mode": "MODE 5 → 1 (2-Var EQN)",
    "title": "2-Unknown Linear Solver",
    "steps": [
      {
        "text": "Enter 2-unknown system mode (a₁x + b₁y = c₁):",
        "keys": [
          "MODE",
          "5",
          "1"
        ]
      },
      {
        "text": "Input F - 3S = -10 and F - 2S = 10:",
        "keys": [
          "1",
          "=",
          "-3",
          "=",
          "-10",
          "=",
          "1",
          "=",
          "-2",
          "=",
          "10",
          "="
        ]
      },
      {
        "text": "Press = twice to read X = 50 (Father) and Y = 20 (Son), then add 15:",
        "keys": [
          "=",
          "="
        ]
      }
    ],
    "display": "Y = 20  →  20 + 15 = 35 yrs",
    "tip": "Always rewrite both equations in standard aX + bY = c form before keying into MODE 5."
  },
  "rs1-044": {
    "mode": "MODE 1 (COMP · Deg)",
    "title": "Shared-Distance SHIFT SOLVE",
    "setup": "Ensure Degree mode is active: Shift → SET-UP → 3 (Deg).",
    "steps": [
      {
        "text": "Equate horizontal distance d from both towers (X = height of A):",
        "keys": [
          "Alpha",
          "X",
          "÷",
          "tan(",
          "28",
          ")",
          "Alpha",
          "=",
          "(",
          "140",
          "-",
          "Alpha",
          "X",
          ")",
          "÷",
          "tan(",
          "46",
          ")"
        ]
      },
      {
        "text": "Solve for Tower A height X:",
        "keys": [
          "Shift",
          "SOLVE",
          "50",
          "="
        ]
      }
    ],
    "display": "X = 47.497 (≈ 47.5 m)",
    "tip": "No need to compute intermediate distance d—SOLVE eliminates it automatically."
  },
  "rs1-045": {
    "mode": "MODE 1 (COMP)",
    "title": "CALC Point Check + d/dx Slope",
    "steps": [
      {
        "text": "Test Choice D (5X - 8Y + 27) at P(1, 4) via CALC:",
        "keys": [
          "5",
          "Alpha",
          "X",
          "-",
          "8",
          "Alpha",
          "Y",
          "+",
          "27",
          "CALC",
          "1",
          "=",
          "4",
          "="
        ]
      },
      {
        "text": "Confirm curve slope at X = 1 using d/dx on y = √((3X²+4X+25)/2):",
        "keys": [
          "Shift",
          "d/dx(",
          "√(",
          "(",
          "3",
          "Alpha",
          "X",
          "x²",
          "+",
          "4",
          "Alpha",
          "X",
          "+",
          "25",
          ")",
          "÷",
          "2",
          ")",
          ",",
          "1",
          ")",
          "=",
          "F↔D"
        ]
      }
    ],
    "display": "CALC = 0 · Slope = 5/8",
    "tip": "Testing P(1, 4) in Choices A–D eliminates A, B, and C in under 10 seconds."
  },
  "rs1-076": {
    "mode": "MODE 5 → ▼ → 1 (Quad EQN)",
    "title": "Quadratic Solver (or SHIFT SOLVE)",
    "steps": [
      {
        "text": "From n(n - 3)/2 = 27 → n² - 3n - 54 = 0, enter Quad EQN:",
        "keys": [
          "MODE",
          "5",
          "▼",
          "1"
        ]
      },
      {
        "text": "Input a = 1, b = -3, c = -54:",
        "keys": [
          "1",
          "=",
          "-3",
          "=",
          "-54",
          "=",
          "="
        ]
      }
    ],
    "display": "X1 = 9 (Nonagon) · X2 = -6",
    "tip": "Alternative in MODE 1: type Alpha X (Alpha X - 3) ÷ 2 Alpha = 27 → Shift SOLVE → 8 = → 9."
  }
};

  function has(probId) {
    return !!(probId && DATA[probId]);
  }

  function get(probId) {
    return (probId && DATA[probId]) ? DATA[probId] : null;
  }

  return { has, get };
})();
