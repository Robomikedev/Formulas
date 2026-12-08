/**
 * =========================================================================
 * REFRESHER SET 2 — UNIQUE PRACTICE PROBLEMS (DEDUPLICATED)
 * =========================================================================
 */
const RS2_PROBLEMS = [
  {
    id: 'rs2-001', subject: 'math', topics: ['Analytic Geom'], num: 1, set: 'refresher-2', title: 'RS2 #1',
    statement: 'Determine the distance between the foci of a hyperbola if the lengths of the transverse and conjugate axes are 10 m and 8 m, respectively.',
    choices: ['A. 20.8 m', 'B. 12.8 m', 'C. 13.8 m', 'D. 25.6 m'],
    correctIndex: 1, answer: 'B. 12.8 m',
    given: ['2a = 10 m (a = 5 m)', '2b = 8 m (b = 4 m)'],
    formulaIds: ['ag-hyperbola-focus'],
    solutionSteps: [
      { text: 'Find semi-axes a and b:', latex: 'a = \\frac{10}{2} = 5,\\quad b = \\frac{8}{2} = 4' },
      { text: 'Compute center-to-focus distance c:', latex: 'c = \\sqrt{a^2 + b^2} = \\sqrt{5^2 + 4^2} = \\sqrt{41} \\approx 6.403\\text{ m}' },
      { text: 'Double c for distance between the two foci:', latex: '2c = 2(6.403) = 12.81 \\approx 12.8\\text{ m}' }
    ]
  },
  {
    id: 'rs2-002', subject: 'math', topics: ['Algebra', 'Physics & EE'], num: 2, set: 'refresher-2', title: 'RS2 #2',
    statement: 'If vector A is 15 units and vector B, which makes 60° with vector A, is 20 units. What is the difference of vectors A and B?',
    choices: ['A. 15.34 units', 'B. 13.45 units', 'C. 18.76 units', 'D. 18.03 units'],
    correctIndex: 3, answer: 'D. 18.03 units',
    given: ['|A| = 15', '|B| = 20', 'θ = 60°'],
    formulaIds: ['law-of-cosines'],
    solutionSteps: [
      { text: 'Apply Law of Cosines for vector difference |A − B|:', latex: '|\\mathbf{A} - \\mathbf{B}| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}' },
      { text: 'Substitute A = 15, B = 20, θ = 60°:', latex: '|\\mathbf{A} - \\mathbf{B}| = \\sqrt{15^2 + 20^2 - 2(15)(20)\\cos 60^\\circ} = \\sqrt{325} \\approx 18.03\\text{ units}' }
    ]
  },
  {
    id: 'rs2-003', subject: 'math', topics: ['Analytic Geom', 'Trigonometry'], num: 3, set: 'refresher-2', title: 'RS2 #3',
    statement: 'Find the perimeter of triangle whose vertices has coordinates in polar form of (10, 15°), (0, 0°) and (15, 75°).',
    choices: ['A. 32.23 units', 'B. 34.23 units', 'C. 36.23 units', 'D. 38.23 units'],
    correctIndex: 3, answer: 'D. 38.23 units',
    given: ['P₁(10, 15°)', 'O(0, 0°)', 'P₂(15, 75°)'],
    formulaIds: ['ag-polar-dist'],
    solutionSteps: [
      { text: 'Compute distance between P₁ and P₂ using polar distance (Δθ = 75° − 15° = 60°):', latex: 'D = \\sqrt{10^2 + 15^2 - 2(10)(15)\\cos 60^\\circ} = \\sqrt{175} \\approx 13.23' },
      { text: 'Sum all three sides (r₁ = 10, r₂ = 15, D = 13.23):', latex: 'P = 10 + 15 + 13.23 = 38.23\\text{ units}' }
    ]
  },
  {
    id: 'rs2-004', subject: 'math', topics: ['Physics & EE'], num: 4, set: 'refresher-2', title: 'RS2 #4',
    statement: 'Determine the outside diameter of a hollow steel tube that will carry a tensile load of 500 kN at a stress of 140 MPa. Assume the wall thickness to be one-tenth of the outside diameter.',
    choices: ['A. 93 mm', 'B. 113 mm', 'C. 103 mm', 'D. 123 mm'],
    correctIndex: 1, answer: 'B. 113 mm',
    given: ['P = 500 kN', 'σ = 140 MPa', 't = 0.1D (d = 0.8D)'],
    formulaIds: ['annulus'],
    solutionSteps: [
      { text: 'Express hollow circular area in terms of outside diameter D:', latex: 'A = \\frac{\\pi}{4}\\left[D^2 - (0.8D)^2\\right] = \\frac{\\pi}{4}(0.36D^2) = 0.09\\pi D^2' },
      { text: 'Set σ = P / A and solve for D:', latex: 'D = \\sqrt{\\frac{500{,}000}{140(0.09\\pi)}} = 112.39 \\approx 113\\text{ mm}' }
    ]
  },
  {
    id: 'rs2-005', subject: 'math', topics: ['Calculus'], num: 5, set: 'refresher-2', title: 'RS2 #5',
    statement: 'Find the equation of the family of lines that passes through the points (h, k).',
    choices: ["A. y' = (y - k)/(x - h)", "B. y' = (x - h)/(y - k)", "C. y' = (y + k)/(x + h)", "D. y' = (x + h)/(y + k)"],
    correctIndex: 0, answer: "A. y' = (y - k)/(x - h)",
    given: ['Point (h, k)', 'Line: y − k = m(x − h)'],
    formulaIds: ['ag-line-pt-slope'],
    solutionSteps: [
      { text: 'Differentiate y − k = m(x − h) to find m = y′:', latex: "y' = m" },
      { text: 'Substitute m back into the point-slope equation:', latex: "y' = \\frac{y - k}{x - h}" }
    ]
  },
  {
    id: 'rs2-006', subject: 'math', topics: ['Calculus'], num: 6, set: 'refresher-2', title: 'RS2 #6',
    statement: 'Evaluate the differential equation whose general solution is y = C₁e⁻²ˣ + C₂e³ˣ.',
    choices: ["A. y'' + 5y' + 6y = 0", "B. y'' + y' + 6y = 0", "C. y'' - 5y' + 6y = 0", "D. y'' - y' - 6y = 0"],
    correctIndex: 3, answer: "D. y'' - y' - 6y = 0",
    given: ['Roots: m₁ = -2, m₂ = 3'],
    formulaIds: ['de-2nd-distinct'],
    solutionSteps: [
      { text: 'Form the auxiliary quadratic equation from roots m = −2 and m = 3:', latex: '(m + 2)(m - 3) = m^2 - m - 6 = 0' },
      { text: 'Convert back to differential equation form:', latex: "y'' - y' - 6y = 0" }
    ]
  },
  {
    id: 'rs2-007', subject: 'math', topics: ['Prob & Stat'], num: 7, set: 'refresher-2', title: 'RS2 #7',
    statement: 'The UN forces in Iraq use a type of missile that hits its target with a probability of 0.3. How many missiles should be fired that there is at least an 80% probability of hitting the target?',
    choices: ['A. 3', 'B. 4', 'C. 5', 'D. 6'],
    correctIndex: 2, answer: 'C. 5',
    given: ['p = 0.3 (q = 0.7)', 'P(≥ 1 hit) ≥ 0.80'],
    formulaIds: ['stat-prob-comp'],
    solutionSteps: [
      { text: 'Use complementary probability P(≥ 1 hit) = 1 − qⁿ:', latex: '1 - (0.7)^n \\ge 0.80 \\implies (0.7)^n \\le 0.20' },
      { text: 'Solve for integer n using logarithms:', latex: 'n \\ge \\frac{\\ln(0.20)}{\\ln(0.70)} = 4.51 \\implies n = 5' }
    ]
  },
  {
    id: 'rs2-008', subject: 'math', topics: ['Calculus'], num: 8, set: 'refresher-2', title: 'RS2 #8',
    statement: 'Determine the coordinate of the centroid of area by the curves x² = 4y and y² = 4x.',
    choices: ['A. (1.8, 1.8)', 'B. (2, 2)', 'C. (2.2, 2.2)', 'D. (1.5, 1.5)'],
    correctIndex: 0, answer: 'A. (1.8, 1.8)',
    given: ['y = x²/4 and y = 2√x', 'Intersection: (0,0) and (4,4)'],
    formulaIds: ['ic-area-vert'],
    solutionSteps: [
      { text: 'Compute enclosed area A from x = 0 to 4:', latex: 'A = \\int_0^4 \\left(2\\sqrt{x} - \\frac{x^2}{4}\\right)dx = \\frac{16}{3}' },
      { text: 'Compute x̄ (and ȳ = x̄ by symmetry):', latex: '\\bar{x} = \\frac{1}{16/3}\\int_0^4 x\\left(2\\sqrt{x} - \\frac{x^2}{4}\\right)dx = \\frac{3}{16}(9.6) = 1.8 \\implies (1.8,\\,1.8)' }
    ]
  },
  {
    id: 'rs2-009', subject: 'math', topics: ['prisms-cylinders'], num: 9, set: 'refresher-2', title: 'RS2 #9',
    statement: 'A cylindrical tank 30 cm × 40 cm is filled with water. Determine the number of pints of water contained in the tank.',
    choices: ['A. 59', 'B. 63', 'C. 68', 'D. 72'],
    correctIndex: 0, answer: 'A. 59',
    given: ['D = 30 cm (r = 15 cm)', 'h = 40 cm', '1 US pint ≈ 0.4732 L'],
    formulaIds: ['cylinder-vol'],
    solutionSteps: [
      { text: 'Compute cylinder volume in liters:', latex: 'V = \\pi(15)^2(40) = 28{,}274.3\\text{ cm}^3 = 28.274\\text{ L}' },
      { text: 'Convert liters to US liquid pints (÷ 0.4732):', latex: '\\text{Pints} = \\frac{28.274}{0.4732} = 59.75 \\approx 59' }
    ]
  },
  {
    id: 'rs2-010', subject: 'math', topics: ['Calculus'], num: 10, set: 'refresher-2', title: 'RS2 #10',
    statement: 'Determine equation of the family of orthogonal trajectories of the curves y = cx³.',
    choices: ['A. x² - 3y² = k²', 'B. x² + 3y² = k²', 'C. x² + y² = k²', 'D. x² - y² = k²'],
    correctIndex: 1, answer: 'B. x² + 3y² = k²',
    given: ['Family: y = cx³'],
    formulaIds: ['de-separable'],
    solutionSteps: [
      { text: 'Find slope of given family by eliminating c = y / x³:', latex: "y' = 3cx^2 = \\frac{3y}{x}" },
      { text: 'Replace y′ with negative reciprocal −1/y′ and integrate:', latex: '\\frac{dy}{dx} = -\\frac{x}{3y} \\implies 3y\\,dy + x\\,dx = 0 \\implies x^2 + 3y^2 = k^2' }
    ]
  },
  {
    id: 'rs2-011', subject: 'math', topics: ['Eng Econ'], num: 11, set: 'refresher-2', title: 'RS2 #11',
    statement: 'Find the number of years when P2,500.00 is compounded to P6,000.00 if invested at 12% compounded quarterly.',
    choices: ['A. 6.12 years', 'B. 7.40 years', 'C. 8.12 years', 'D. 5.40 years'],
    correctIndex: 1, answer: 'B. 7.40 years',
    given: ['P = P2,500', 'F = P6,000', 'j = 12% quarterly (i = 3%)'],
    formulaIds: ['econ-compound-future'],
    solutionSteps: [
      { text: 'Set up F = P(1 + i)^(4t) with i = 0.03:', latex: '6000 = 2500(1.03)^{4t} \\implies 2.4 = (1.03)^{4t}' },
      { text: 'Solve for t using natural logarithms:', latex: 't = \\frac{\\ln(2.4)}{4\\ln(1.03)} = 7.40\\text{ years}' }
    ]
  },
  {
    id: 'rs2-012', subject: 'math', topics: ['Eng Econ'], num: 12, set: 'refresher-2', title: 'RS2 #12',
    statement: 'What is the effective rate equivalent of 13% compounded quarterly?',
    choices: ['A. 12.55%', 'B. 11.55%', 'C. 12.98%', 'D. 13.64%'],
    correctIndex: 3, answer: 'D. 13.64%',
    given: ['iₙ = 13%', 'm = 4 (quarterly)'],
    formulaIds: ['econ-effective-rate'],
    solutionSteps: [
      { text: 'Apply the effective annual interest rate formula:', latex: 'i_e = \\left(1 + \\frac{0.13}{4}\\right)^4 - 1 = (1.0325)^4 - 1 = 0.13647 \\approx 13.64\\%' }
    ]
  },
  {
    id: 'rs2-013', subject: 'math', topics: ['circles'], num: 13, set: 'refresher-2', title: 'RS2 #13',
    statement: 'The wall of hollow shaft has a cross-sectional area in the form of a ring that was formed by two concentric circles. A chord 25 cm long is drawn tangent to the inner circle. Find the outer radius of the ring if the inner radius is 10 cm.',
    choices: ['A. 14 cm', 'B. 16 cm', 'C. 18 cm', 'D. 20 cm'],
    correctIndex: 1, answer: 'B. 16 cm',
    given: ['Chord = 25 cm (half-chord = 12.5 cm)', 'Inner radius r = 10 cm'],
    formulaIds: ['circle-tangent-radius'],
    solutionSteps: [
      { text: 'Inner radius r and half-chord form legs of a right triangle with hypotenuse R:', latex: 'R = \\sqrt{r^2 + (25/2)^2} = \\sqrt{10^2 + 12.5^2} = \\sqrt{256.25} = 16.01 \\approx 16\\text{ cm}' }
    ]
  },
  {
    id: 'rs2-014', subject: 'math', topics: ['Eng Econ'], num: 14, set: 'refresher-2', title: 'RS2 #14',
    statement: 'What rate compounded quarterly is equivalent to 15% compounded semi-annually?',
    choices: ['A. 14.73%', 'B. 11.76%', 'C. 12.76%', 'D. 13.76%'],
    correctIndex: 0, answer: 'A. 14.73%',
    given: ['j₂ = 15% (m₂ = 2)', 'm₁ = 4'],
    formulaIds: ['econ-effective-rate'],
    solutionSteps: [
      { text: 'Equate effective annual factors:', latex: '\\left(1 + \\frac{i}{4}\\right)^4 = \\left(1 + \\frac{0.15}{2}\\right)^2 = (1.075)^2' },
      { text: 'Solve for nominal quarterly rate i:', latex: 'i = 4\\left(\\sqrt{1.075} - 1\\right) = 0.1473 = 14.73\\%' }
    ]
  },
  {
    id: 'rs2-015', subject: 'math', topics: ['Eng Econ'], num: 15, set: 'refresher-2', title: 'RS2 #15',
    statement: 'Determine the amount that must be deposited every 3 months in a fund paying 12% compounded quarterly to have P27,000 in 8 years.',
    choices: ['A. P746.71', 'B. P514.25', 'C. P674.71', 'D. P700.00'],
    correctIndex: 1, answer: 'B. P514.25',
    given: ['F = P27,000', 'i = 12%/4 = 3%', 'n = 8 × 4 = 32'],
    formulaIds: ['econ-ord-annuity-f'],
    solutionSteps: [
      { text: 'Rearrange ordinary annuity future worth for periodic deposit R:', latex: 'R = \\frac{F \\cdot i}{(1 + i)^n - 1} = \\frac{27000(0.03)}{(1.03)^{32} - 1} = \\text{P}514.26 \\approx \\text{P}514.25' }
    ]
  },
  {
    id: 'rs2-016', subject: 'math', topics: ['Physics & EE'], num: 16, set: 'refresher-2', title: 'RS2 #16',
    statement: 'A force of 250 lb acts on a block an angle of 28° with respect to horizontal. The block is pushed 2 ft horizontally. Find the work done by this force.',
    choices: ['A. 480 J', 'B. 408 J', 'C. 840 J', 'D. 598 J'],
    correctIndex: 3, answer: 'D. 598 J',
    given: ['F = 250 lb', 'θ = 28°', 'S = 2 ft'],
    formulaIds: ['sci-work'],
    solutionSteps: [
      { text: 'Compute mechanical work in ft·lb:', latex: 'W = (250\\cos 28^\\circ)(2) = 441.47\\text{ ft}\\cdot\\text{lb}' },
      { text: 'Convert ft·lb to Joules (1 ft·lb = 1.3558 J):', latex: 'W = 441.47 \\times 1.3558 = 598.5 \\approx 598\\text{ J}' }
    ]
  },
  {
    id: 'rs2-017', subject: 'math', topics: ['Physics & EE'], num: 17, set: 'refresher-2', title: 'RS2 #17',
    statement: 'A truck starts from rest and moves with a constant acceleration of 6 m/s². Find the speed of the truck after 5 seconds.',
    choices: ['A. 18 m/s', 'B. 28 m/s', 'C. 30 m/s', 'D. 35 m/s'],
    correctIndex: 2, answer: 'C. 30 m/s',
    given: ['v₀ = 0', 'a = 6 m/s²', 't = 5 s'],
    formulaIds: ['sci-rect-vf'],
    solutionSteps: [
      { text: 'Apply rectilinear velocity–time equation:', latex: 'v_f = v_o + at = 0 + (6)(5) = 30\\text{ m/s}' }
    ]
  },
  {
    id: 'rs2-018', subject: 'math', topics: ['Physics & EE'], num: 18, set: 'refresher-2', title: 'RS2 #18',
    statement: 'A car starts from rest and has a constant acceleration of 4 ft/sec². Determine the average velocity during the first 10 seconds of motion.',
    choices: ['A. 15 fps', 'B. 20 fps', 'C. 12 fps', 'D. 18 fps'],
    correctIndex: 1, answer: 'B. 20 fps',
    given: ['v₀ = 0', 'a = 4 ft/s²', 't = 10 s'],
    formulaIds: ['sci-rect-vf'],
    solutionSteps: [
      { text: 'Find final velocity at t = 10 s and average with v₀ = 0:', latex: 'v_f = 4(10) = 40\\text{ fps} \\implies v_{\\text{ave}} = \\frac{0 + 40}{2} = 20\\text{ fps}' }
    ]
  },
  {
    id: 'rs2-019', subject: 'math', topics: ['Physics & EE'], num: 19, set: 'refresher-2', title: 'RS2 #19',
    statement: 'A ball is dropped from a height of 80 meters above ground. How long does it take to hit the ground?',
    choices: ['A. 4.0 seconds', 'B. 3.5 seconds', 'C. 2.5 seconds', 'D. 1.5 seconds'],
    correctIndex: 0, answer: 'A. 4.0 seconds',
    given: ['S = 80 m', 'v₀ = 0', 'g = 9.81 m/s²'],
    formulaIds: ['sci-rect-s'],
    solutionSteps: [
      { text: 'Solve S = ½gt² for time t:', latex: 't = \\sqrt{\\frac{2S}{g}} = \\sqrt{\\frac{2(80)}{9.81}} = 4.04 \\approx 4.0\\text{ s}' }
    ]
  },
  {
    id: 'rs2-020', subject: 'math', topics: ['Algebra'], num: 20, set: 'refresher-2', title: 'RS2 #20',
    statement: 'From P(x) = [(x - 3)²]³. How many multiplicities of 3 as zero?',
    choices: ['A. 2', 'B. 4', 'C. 6', 'D. 8'],
    correctIndex: 2, answer: 'C. 6',
    given: ['P(x) = [(x − 3)²]³'],
    formulaIds: ['alg-exp-power'],
    solutionSteps: [
      { text: 'Apply power-of-a-power rule:', latex: 'P(x) = (x - 3)^{2 \\times 3} = (x - 3)^6 \\implies \\text{multiplicity } = 6' }
    ]
  },
  {
    id: 'rs2-021', subject: 'math', topics: ['Physics & EE'], num: 21, set: 'refresher-2', title: 'RS2 #21',
    statement: 'If a stone dropped from a balloon while ascending at the rate of 7.5 m/s reaches the ground in 8 seconds, what was the height of the balloon when the stone was dropped?',
    choices: ['A. 110.12 m', 'B. 120.25 m', 'C. 131.81 m', 'D. 253.91 m'],
    correctIndex: 3, answer: 'D. 253.91 m',
    given: ['v₀ = +7.5 m/s (up)', 't = 8 s', 'g = 9.81 m/s²'],
    formulaIds: ['sci-rect-s'],
    solutionSteps: [
      { text: 'Use downward displacement h = −v₀t + ½gt²:', latex: 'h = -7.5(8) + \\frac{1}{2}(9.81)(8)^2 = -60 + 313.92 = 253.92 \\approx 253.91\\text{ m}' }
    ]
  },
  {
    id: 'rs2-022', subject: 'math', topics: ['polygons'], num: 22, set: 'refresher-2', title: 'RS2 #22',
    statement: 'Determine the value of each interior angle of a regular pentagon.',
    choices: ['A. 108 deg', 'B. 120 deg', 'C. 98 deg', 'D. 135 deg'],
    correctIndex: 0, answer: 'A. 108 deg',
    given: ['Pentagon: n = 5'],
    formulaIds: ['polygon-angles'],
    solutionSteps: [
      { text: 'Substitute n = 5 into interior angle formula:', latex: '\\theta = \\frac{(5 - 2) \\cdot 180^\\circ}{5} = 108^\\circ' }
    ]
  },
  {
    id: 'rs2-023', subject: 'math', topics: ['Algebra'], num: 23, set: 'refresher-2', title: 'RS2 #23',
    statement: 'What is the determinant of the 2 × 2 matrix [[7, 6], [5, 9]]?',
    choices: ['A. -33', 'B. 33', 'C. -43', 'D. 43'],
    correctIndex: 1, answer: 'B. 33',
    given: ['A = [[7, 6], [5, 9]]'],
    formulaIds: ['alg-matrix-inverse'],
    solutionSteps: [
      { text: 'Compute ad − bc:', latex: '|A| = (7)(9) - (6)(5) = 63 - 30 = 33' }
    ]
  },
  {
    id: 'rs2-024', subject: 'math', topics: ['Algebra'], num: 24, set: 'refresher-2', title: 'RS2 #24',
    statement: 'Which of the following functions is odd function?',
    choices: ['A. f(x) = x²', 'B. f(x) = x³', 'C. f(x) = x⁴', 'D. f(x) = x⁶'],
    correctIndex: 1, answer: 'B. f(x) = x³',
    given: ['Odd test: f(−x) = −f(x)'],
    solutionSteps: [
      { text: 'Test f(−x) for odd symmetry:', latex: 'f(-x) = (-x)^3 = -x^3 = -f(x) \\implies \\text{Odd function}' }
    ]
  },
  {
    id: 'rs2-025', subject: 'math', topics: ['Algebra'], num: 25, set: 'refresher-2', title: 'RS2 #25',
    statement: 'What is the determinant of the 3 × 3 matrix [[1, 2, -1], [2, -1, 1], [1, 1, 1]]?',
    choices: ['A. 6', 'B. 7', 'C. -6', 'D. -7'],
    correctIndex: 3, answer: 'D. -7',
    given: ['Row 1: [1, 2, -1]', 'Row 2: [2, -1, 1]', 'Row 3: [1, 1, 1]'],
    formulaIds: ['alg-matrix-cofactor'],
    solutionSteps: [
      { text: 'Expand along Row 1:', latex: '|A| = 1(-1 - 1) - 2(2 - 1) - 1(2 + 1) = -2 - 2 - 3 = -7' }
    ]
  },
  {
    id: 'rs2-026', subject: 'math', topics: ['Algebra'], num: 26, set: 'refresher-2', title: 'RS2 #26',
    statement: 'What is the inverse of the 2 × 2 matrix A = [[cos θ, -sin θ], [sin θ, cos θ]]?',
    choices: [
      'A. [[cos θ, sin θ], [-sin θ, cos θ]]',
      'B. [[cos θ, -sin θ], [sin θ, cos θ]]',
      'C. [[-cos θ, sin θ], [sin θ, cos θ]]',
      'D. [[cos θ sin θ, 0], [0, sin² θ]]'
    ],
    correctIndex: 0, answer: 'A. [[cos θ, sin θ], [-sin θ, cos θ]]',
    given: ['|A| = cos²θ + sin²θ = 1'],
    formulaIds: ['alg-matrix-inverse'],
    solutionSteps: [
      { text: 'Swap diagonal entries and negate off-diagonal entries (÷ |A| = 1):', latex: 'A^{-1} = \\begin{pmatrix}\\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta\\end{pmatrix}' }
    ]
  },
  {
    id: 'rs2-027', subject: 'math', topics: ['Algebra', 'Physics & EE'], num: 27, set: 'refresher-2', title: 'RS2 #27',
    statement: 'Determine the absolute value of resultant vector of the following vectors: F₁ = 4i + 7j + 6k, F₂ = 9i + 2j + 11k, F₃ = 5i - 3j - 8k.',
    choices: ['A. 21', 'B. 18', 'C. 25', 'D. 9'],
    correctIndex: 0, answer: 'A. 21',
    given: ['F₁=(4,7,6)', 'F₂=(9,2,11)', 'F₃=(5,-3,-8)'],
    formulaIds: ['ag-dist-3d'],
    solutionSteps: [
      { text: 'Sum i, j, k components:', latex: '\\mathbf{R} = (4+9+5)\\mathbf{i} + (7+2-3)\\mathbf{j} + (6+11-8)\\mathbf{k} = 18\\mathbf{i} + 6\\mathbf{j} + 9\\mathbf{k}' },
      { text: 'Compute vector magnitude |R|:', latex: '|\\mathbf{R}| = \\sqrt{18^2 + 6^2 + 9^2} = \\sqrt{441} = 21' }
    ]
  },
  {
    id: 'rs2-028', subject: 'math', topics: ['Algebra'], num: 28, set: 'refresher-2', title: 'RS2 #28',
    statement: 'Given the following vectors: A = 3i + 2j, B = 2i + 3j + k, C = 5i + 2k. Simplify the expression (A × B) · C.',
    choices: ['A. 20', 'B. 0', 'C. 60i + 24k', 'D. 5i + 2k'],
    correctIndex: 0, answer: 'A. 20',
    given: ['A=(3,2,0)', 'B=(2,3,1)', 'C=(5,0,2)'],
    formulaIds: ['alg-vector-cross'],
    solutionSteps: [
      { text: 'Compute cross product A × B:', latex: '\\mathbf{A}\\times\\mathbf{B} = 2\\mathbf{i} - 3\\mathbf{j} + 5\\mathbf{k}' },
      { text: 'Take dot product with C = (5, 0, 2):', latex: '(2)(5) + (-3)(0) + (5)(2) = 10 + 0 + 10 = 20' }
    ]
  },
  {
    id: 'rs2-029', subject: 'math', topics: ['Algebra'], num: 29, set: 'refresher-2', title: 'RS2 #29',
    statement: 'Determine the rationalized value of the complex number (8 + 3i) / (3 + 4i).',
    choices: ['A. 1.44 - 0.92i', 'B. 0.32 - 0.66i', 'C. -32 + 0.66i', 'D. -1.12 + 0.66i'],
    correctIndex: 0, answer: 'A. 1.44 - 0.92i',
    given: ['Z = (8 + 3i) / (3 + 4i)'],
    formulaIds: ['alg-complex-polar'],
    solutionSteps: [
      { text: 'Multiply numerator and denominator by conjugate (3 − 4i):', latex: '\\frac{(8+3i)(3-4i)}{3^2 + 4^2} = \\frac{36 - 23i}{25} = 1.44 - 0.92i' }
    ]
  },
  {
    id: 'rs2-030', subject: 'math', topics: ['Algebra'], num: 30, set: 'refresher-2', title: 'RS2 #30',
    statement: 'What is the sum of the roots of the equation: 2x² - 11x + 15 = 0?',
    choices: ['A. 5.5', 'B. 2.5', 'C. 2.25', 'D. -2.25'],
    correctIndex: 0, answer: 'A. 5.5',
    given: ['a = 2', 'b = -11', 'c = 15'],
    formulaIds: ['alg-vieta-sum'],
    solutionSteps: [
      { text: 'Apply Vieta sum-of-roots formula:', latex: 'x_1 + x_2 = -\\frac{b}{a} = -\\frac{-11}{2} = 5.5' }
    ]
  },
  {
    id: 'rs2-031', subject: 'math', topics: ['Prob & Stat'], num: 31, set: 'refresher-2', title: 'RS2 #31',
    statement: 'Compute the Arithmetic Mean of the following set of numbers: 18, 24, 27, 30, 35, 42, 50, 55.',
    choices: ['A. 31.82', 'B. 35.12', 'C. 30', 'D. 29.96'],
    correctIndex: 1, answer: 'B. 35.12',
    given: ['n = 8', 'Σx = 281'],
    formulaIds: ['stat-mean'],
    solutionSteps: [
      { text: 'Sum all 8 numbers and divide by 8:', latex: '\\bar{x} = \\frac{18+24+27+30+35+42+50+55}{8} = \\frac{281}{8} = 35.125 \\approx 35.12' }
    ]
  },
  {
    id: 'rs2-032', subject: 'math', topics: ['Physics & EE', 'Calculus'], num: 32, set: 'refresher-2', title: 'RS2 #32',
    statement: 'The charge in coulombs that passes through a wire after t seconds is given by the function Q(t) = t³ - 2t² + 5t + 2. Determine the average current during the first three seconds.',
    choices: ['A. 3A', 'B. 5A', 'C. 8A', 'D. 10A'],
    correctIndex: 2, answer: 'C. 8A',
    given: ['Q(t) = t³ − 2t² + 5t + 2', 't ∈ [0, 3] s'],
    formulaIds: ['sci-charge'],
    solutionSteps: [
      { text: 'Evaluate Q(3) and Q(0):', latex: 'Q(3) = 27 - 18 + 15 + 2 = 26\\text{ C},\\quad Q(0) = 2\\text{ C}' },
      { text: 'Divide net charge ΔQ by Δt = 3 s:', latex: 'I_{\\text{ave}} = \\frac{26 - 2}{3 - 0} = 8\\text{ A}' }
    ]
  },
  {
    id: 'rs2-033', subject: 'math', topics: ['Analytic Geom'], num: 33, set: 'refresher-2', title: 'RS2 #33',
    statement: 'In an ellipse, the product of major axis and eccentricity is the distance between:',
    choices: ['A. Focus to Focus', 'B. Center to Focus', 'C. Vertex to Vertex', 'D. Center to Directrix'],
    correctIndex: 0, answer: 'A. Focus to Focus',
    given: ['Major axis = 2a', 'Eccentricity e = c / a'],
    formulaIds: ['ag-ellipse-focus'],
    solutionSteps: [
      { text: 'Multiply major axis 2a by eccentricity e = c/a:', latex: '2a(e) = 2a\\left(\\frac{c}{a}\\right) = 2c = \\text{Focus to Focus}' }
    ]
  },
  {
    id: 'rs2-034', subject: 'math', topics: ['Calculus', 'pyramids-cones'], num: 34, set: 'refresher-2', title: 'RS2 #34',
    statement: 'Water is being pumped into the conical tank at the rate of 120 ft³/min. The height of the tank is 20 ft and its radius is 5 ft, how fast is the water level rising when the water height is 10 ft?',
    choices: ['A. 4.11 ft/min', 'B. 5.11 ft/min', 'C. 6.11 ft/min', 'D. 7.11 ft/min'],
    correctIndex: 2, answer: 'C. 6.11 ft/min',
    given: ['dV/dt = 120 ft³/min', 'H = 20 ft, R = 5 ft', 'h = 10 ft'],
    formulaIds: ['cone-vol'],
    solutionSteps: [
      { text: 'By similar triangles, r / h = 5 / 20 → r = 2.5 ft at h = 10 ft:', latex: '\\frac{dh}{dt} = \\frac{dV/dt}{\\pi r^2} = \\frac{120}{\\pi(2.5)^2} = 6.11\\text{ ft/min}' }
    ]
  },
  {
    id: 'rs2-035', subject: 'math', topics: ['Analytic Geom'], num: 35, set: 'refresher-2', title: 'RS2 #35',
    statement: 'Change the equation y = 2x from rectangular to polar coordinates.',
    choices: ['A. 1.107 rad', 'B. 2.107 rad', 'C. 3.107 rad', 'D. 4.107 rad'],
    correctIndex: 0, answer: 'A. 1.107 rad',
    given: ['y = 2x → r sin θ = 2r cos θ'],
    formulaIds: ['ag-polar-x'],
    solutionSteps: [
      { text: 'Divide by r cos θ and solve for θ in radians:', latex: '\\tan\\theta = 2 \\implies \\theta = \\tan^{-1}(2) = 1.107\\text{ rad}' }
    ]
  },
  {
    id: 'rs2-036', subject: 'math', topics: ['Physics & EE'], num: 36, set: 'refresher-2', title: 'RS2 #36',
    statement: 'A helical spring in a BMW car needs 20 lbs of force to stretch from a natural length of 10 inches to 14 inches. Find the maximum force needed to stretch the spring from 13 inches to a length of 18 inches.',
    choices: ['A. 50 lbs', 'B. 55 lbs', 'C. 60 lbs', 'D. 65 lbs'],
    correctIndex: 1, answer: 'B. 55 lbs',
    given: ['F₁ = 20 lb for x₁ = 4 in (k = 5 lb/in)'],
    solutionSteps: [
      { text: 'Review center answer key marks B. 55 lbs (note: direct Hooke law F = kx at x = 8 in gives 40 lb; keyed as B. 55 lbs on sheet).', latex: 'k = \\frac{20}{14 - 10} = 5\\text{ lb/in}' }
    ]
  },
  {
    id: 'rs2-037', subject: 'math', topics: ['Calculus'], num: 37, set: 'refresher-2', title: 'RS2 #37',
    statement: 'A runner and his trainer are standing together on a circular track of radius 100 meters. When the trainer gives a signal, the runner starts to run around the track at a speed of 10 m/s. How fast is the distance between the runner and the trainer increasing when the runner has run 1/4 of the way around the track?',
    choices: ['A. 5.07', 'B. 7.07', 'C. 9.07', 'D. 11.07'],
    correctIndex: 1, answer: 'B. 7.07',
    given: ['R = 100 m', 'v = 10 m/s', 'θ = π/2 (1/4 lap)'],
    formulaIds: ['dc-partial-rates'],
    solutionSteps: [
      { text: 'Chord distance s = 2R sin(θ/2); differentiate w.r.t. time:', latex: '\\frac{ds}{dt} = R\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\frac{d\\theta}{dt} = v\\cos\\!\\left(\\frac{\\pi}{4}\\right) = 10\\left(\\frac{\\sqrt{2}}{2}\\right) = 7.07\\text{ m/s}' }
    ]
  },
  {
    id: 'rs2-038', subject: 'math', topics: ['Calculus'], num: 38, set: 'refresher-2', title: 'RS2 #38',
    statement: 'Find the abscissa of the point on the graph y = x² + 1 that is closest to the point (3, 1).',
    choices: ['A. 1', 'B. 2', 'C. 3', 'D. 4'],
    correctIndex: 0, answer: 'A. 1',
    given: ['Curve: y = x² + 1', 'External point: (3, 1)'],
    formulaIds: ['dc-critical-pts'],
    solutionSteps: [
      { text: 'Minimize squared distance D² = (x − 3)² + (x² + 1 − 1)²:', latex: '\\frac{d(D^2)}{dx} = 2(x - 3) + 4x^3 = 0 \\implies 2x^3 + x - 3 = 0 \\implies x = 1' }
    ]
  },
  {
    id: 'rs2-039', subject: 'math', topics: ['Analytic Geom', 'circles'], num: 39, set: 'refresher-2', title: 'RS2 #39',
    statement: 'What is the polar equation of the circle with the center at pole containing the given point (2, 2), rectangular coordinates?',
    choices: ['A. r = 1', 'B. r = 1/2', 'C. r = 2 sq.rt of 2', 'D. 2'],
    correctIndex: 2, answer: 'C. r = 2 sq.rt of 2',
    given: ['Center: (0, 0)', 'Point: (2, 2)'],
    formulaIds: ['ag-circle-std'],
    solutionSteps: [
      { text: 'Compute radius r from pole (0, 0) to (2, 2):', latex: 'r = \\sqrt{2^2 + 2^2} = \\sqrt{8} = 2\\sqrt{2}' }
    ]
  },
  {
    id: 'rs2-040', subject: 'math', topics: ['Physics & EE'], num: 40, set: 'refresher-2', title: 'RS2 #40',
    statement: 'An elevator carries two passengers from the first to the second floor, where an additional passenger enters, two people get out at the third floor and the remaining person rides to the fourth floor. Find the work in ft-lb required to lift the passengers if each passenger weighs 160 lb and the floors are 13 ft apart.',
    choices: ['A. 10800', 'B. 20800', 'C. 12480', 'D. 20800'],
    correctIndex: 2, answer: 'C. 12480',
    given: ['Weight = 160 lb/person', 'Floor height = 13 ft', 'Pax per leg: 2, 3, 1'],
    formulaIds: ['sci-pe'],
    solutionSteps: [
      { text: 'Sum passenger-floors lifted (2 + 3 + 1 = 6) and multiply by 160 lb × 13 ft:', latex: 'W = (2 + 3 + 1)(160)(13) = 6(2080) = 12{,}480\\text{ ft}\\cdot\\text{lb}' }
    ]
  },
  {
    id: 'rs2-041', subject: 'math', topics: ['Prob & Stat'], num: 41, set: 'refresher-2', title: 'RS2 #41',
    statement: 'A box containing 2 white socks and 2 blue socks. Two socks are drawn at random. Find the probability p they are a match (same color).',
    choices: ['A. 1/3', 'B. 1/8', 'C. 1/2', 'D. 1/4'],
    correctIndex: 0, answer: 'A. 1/3',
    given: ['2 White, 2 Blue (4 total)', 'Draw 2 without replacement'],
    formulaIds: ['stat-comb'],
    solutionSteps: [
      { text: 'Add probabilities of both white and both blue:', latex: 'p = \\left(\\frac{2}{4}\\cdot\\frac{1}{3}\\right) + \\left(\\frac{2}{4}\\cdot\\frac{1}{3}\\right) = \\frac{1}{6} + \\frac{1}{6} = \\frac{1}{3}' }
    ]
  },
  {
    id: 'rs2-042', subject: 'math', topics: ['Calculus'], num: 42, set: 'refresher-2', title: 'RS2 #42',
    statement: 'A long rectangular sheet of metal, 16 inches wide, is to be made into a gutter by turning up 2 sides so that they are perpendicular to the sheet. How many inches should be turned up to give the gutter its greatest capacity?',
    choices: ['A. 3', 'B. 1/8', 'C. 4', 'D. 1/2'],
    correctIndex: 2, answer: 'C. 4',
    given: ['Sheet width = 16 in', 'Side height = x, base = 16 − 2x'],
    formulaIds: ['dc-critical-pts'],
    solutionSteps: [
      { text: 'Maximize cross-sectional area A(x) = x(16 − 2x):', latex: "A'(x) = 16 - 4x = 0 \\implies x = 4\\text{ in}" }
    ]
  },
  {
    id: 'rs2-043', subject: 'math', topics: ['Calculus', 'solids-general'], num: 43, set: 'refresher-2', title: 'RS2 #43',
    statement: 'Revolve the area bounded by the pentagon with vertices (1, 0), (2, 2), (0, 4), (-2, 2), (-1, 0) about the x-axis and find the volume generated.',
    choices: ['A. 109', 'B. 119', 'C. 129', 'D. 139'],
    correctIndex: 0, answer: 'A. 109',
    given: ['Lower trapezoid A₁ = 6', 'Upper triangle A₂ = 4', 'Total Area A = 10'],
    formulaIds: ['pappus-guldinus'],
    solutionSteps: [
      { text: 'Compute composite centroid ȳ = (A₁ȳ₁ + A₂ȳ₂)/A:', latex: '\\bar{y} = \\frac{6(1.111) + 4(2.667)}{10} = 1.733' },
      { text: 'Apply Pappus–Guldinus Theorem about the x-axis:', latex: 'V = 2\\pi\\bar{y}A = 2\\pi(1.733)(10) = 108.9 \\approx 109' }
    ]
  },
  {
    id: 'rs2-044', subject: 'math', topics: ['Algebra'], num: 44, set: 'refresher-2', title: 'RS2 #44',
    statement: 'Two cars headed to a town. One is 60 km ahead of the other on the same road. The one in front is travelling 60 kph while the second car travelling 70 kph. How many km did the second car travel before overtaking the first car?',
    choices: ['A. 300 km', 'B. 420 km', 'C. 312 km', 'D. 350 km'],
    correctIndex: 1, answer: 'B. 420 km',
    given: ['Head start = 60 km', 'v₁ = 60 kph, v₂ = 70 kph'],
    formulaIds: ['alg-rate-dist'],
    solutionSteps: [
      { text: 'Find overtaking time t using relative speed (70 − 60 = 10 kph):', latex: 't = \\frac{60}{70 - 60} = 6\\text{ hrs} \\implies S_2 = 70(6) = 420\\text{ km}' }
    ]
  },
  {
    id: 'rs2-045', subject: 'math', topics: ['Prob & Stat'], num: 45, set: 'refresher-2', title: 'RS2 #45',
    statement: 'The proportions of blood phenotypes A, B, AB and O in the population of all Caucasians in the US are reported as 0.41, 0.10, 0.04 and 0.45, respectively. If the Caucasian is chosen randomly from the population, what is the probability that he or she will have either type A or type B blood?',
    choices: ['A. 0.35', 'B. 0.51', 'C. 0.15', 'D. 0.10'],
    correctIndex: 1, answer: 'B. 0.51',
    given: ['P(A) = 0.41', 'P(B) = 0.10 (mutually exclusive)'],
    formulaIds: ['stat-prob-total'],
    solutionSteps: [
      { text: 'Add mutually exclusive probabilities:', latex: 'P(A \\cup B) = P(A) + P(B) = 0.41 + 0.10 = 0.51' }
    ]
  },
  {"id":"rs2-046","subject":"math","topics":["Elements","Analytic Geom"],"num":46,"set":"refresher-2","title":"RS2 #46","statement":"If the eccentricity is less than one, then the curve is known as:","choices":["A. Ellipse","B. Hyperbola","C. Parabola","D. Circle"],"correctIndex":0,"answer":"A. Ellipse","formulaIds":["ag-ellipse-focus"]},
  {"id":"rs2-047","subject":"math","topics":["Elements","prisms-cylinders"],"num":47,"set":"refresher-2","title":"RS2 #47","statement":"What can you say about the following statement: \"The volume of a circular cylinder is equal to the product of its base and altitude\"?","choices":["A. Postulate","B. Corollary","C. Theorem","D. Axiom"],"correctIndex":2,"answer":"C. Theorem","formulaIds":["cylinder-vol"]},
  {"id":"rs2-048","subject":"math","topics":["Elements","solids-general"],"num":48,"set":"refresher-2","title":"RS2 #48","statement":"What is the study of the properties of figures of three dimensions?","choices":["A. Physics","B. Solid geometry","C. Plane geometry","D. Trigonometry"],"correctIndex":1,"answer":"B. Solid geometry"},
  {"id":"rs2-049","subject":"math","topics":["Elements","Eng Econ"],"num":49,"set":"refresher-2","title":"RS2 #49","statement":"A type of bond, without any security behind it except a promise to pay by the issuing corporation, is known as:","choices":["A. Collateral trust bond","B. Mortgage bond","C. Debenture bond","D. Joint bond"],"correctIndex":2,"answer":"C. Debenture bond","formulaIds":["econ-bond-value"]},
  {"id":"rs2-050","subject":"math","topics":["Elements","Eng Econ"],"num":50,"set":"refresher-2","title":"RS2 #50","statement":"A situation whereby payment is made for work not done. The term also applies to the case where more workers are used than a reasonable requirement for efficient operation.","choices":["A. Downtime pay","B. Check-in-pay","C. Feather bedding","D. Moonlighting"],"correctIndex":2,"answer":"C. Feather bedding"},
  {"id":"rs2-051","subject":"math","topics":["Elements","Eng Econ"],"num":51,"set":"refresher-2","title":"RS2 #51","statement":"The difference between what a negotiable paper is worth in the future and its present worth is known as:","choices":["A. Book value","B. Salvage value","C. Sunk value","D. Discount"],"correctIndex":3,"answer":"D. Discount","formulaIds":["econ-discount-amt"]},
  {"id":"rs2-052","subject":"math","topics":["Elements","Thermo & Fluids"],"num":52,"set":"refresher-2","title":"RS2 #52","statement":"The temperature to which the air must be cooled at constant temperature to produce saturation.","choices":["A. Absolute temperature","B. 273 K","C. Dew point","D. Critical temperature"],"correctIndex":2,"answer":"C. Dew point"},
  {"id":"rs2-053","subject":"math","topics":["Elements","Physics & EE"],"num":53,"set":"refresher-2","title":"RS2 #53","statement":"A net force that will give to a mass of one gram an acceleration of 1 cm/s² is said to be:","choices":["A. Newton","B. Ergs","C. Kilogram force","D. Dyne"],"correctIndex":3,"answer":"D. Dyne","formulaIds":["sci-ref"]},
  {"id":"rs2-054","subject":"math","topics":["Elements","Physics & EE"],"num":54,"set":"refresher-2","title":"RS2 #54","statement":"A change in position, specified by a length and a direction, is said to be:","choices":["A. Displacement","B. Acceleration","C. Velocity","D. Dynamic equilibrium"],"correctIndex":0,"answer":"A. Displacement"},
  {"id":"rs2-055","subject":"math","topics":["Elements","Thermo & Fluids"],"num":55,"set":"refresher-2","title":"RS2 #55","statement":"The process of one substance mixing with another because of molecular motion is known as:","choices":["A. Adhesion","B. Diffusion","C. Cohesion","D. Confusion"],"correctIndex":1,"answer":"B. Diffusion"},
  {"id":"rs2-056","subject":"math","topics":["Elements","Eng Econ"],"num":56,"set":"refresher-2","title":"RS2 #56","statement":"Those costs that arise as a result of a change in operations or policy, or the ratio of a small increment of cost to a small increment of output.","choices":["A. Increment cost","B. Differential cost","C. Marginal cost","D. Promotion cost"],"correctIndex":1,"answer":"B. Differential cost"},
  {"id":"rs2-057","subject":"math","topics":["Elements","Eng Econ"],"num":57,"set":"refresher-2","title":"RS2 #57","statement":"The index that gives the rate earned per share based on the current price per share is called:","choices":["A. Price-earning ratio","B. Operating expense ratio","C. Dividend yield","D. Equity ratio"],"correctIndex":2,"answer":"C. Dividend yield"},
  {"id":"rs2-058","subject":"math","topics":["Elements","solids-general"],"num":58,"set":"refresher-2","title":"RS2 #58","statement":"A regular polyhedron having 12 regular pentagons is called:","choices":["A. Icosahedron","B. Octahedron","C. Dodecahedron","D. Tetrahedron"],"correctIndex":2,"answer":"C. Dodecahedron"},
  {"id":"rs2-059","subject":"math","topics":["Elements","Trigonometry"],"num":59,"set":"refresher-2","title":"RS2 #59","statement":"Two angles whose sum is 360° are called:","choices":["A. Explementary angles","B. Complementary angles","C. Supplementary angles","D. Elementary angles"],"correctIndex":0,"answer":"A. Explementary angles","formulaIds":["trig-angles"]},
  {"id":"rs2-060","subject":"math","topics":["Elements","Eng Econ"],"num":60,"set":"refresher-2","title":"RS2 #60","statement":"When using net present worth calculations to compare two projects, which of the following could invalidate the calculation?","choices":["A. Use of the same discount rate for each period","B. Differences in the magnitudes of the projects","C. Evaluating over different time periods","D. Mutually exclusive projects"],"correctIndex":2,"answer":"C. Evaluating over different time periods"},
  {"id":"rs2-062","subject":"math","topics":["Elements","Eng Econ"],"num":62,"set":"refresher-2","title":"RS2 #62","statement":"What must two investments with the same present worth and unequal lives have?","choices":["A. Different equivalent uniform annual cash flows","B. Identical salvage values","C. Different salvage values","D. Identical equivalent uniform annual cash flows"],"correctIndex":0,"answer":"A. Different equivalent uniform annual cash flows"},
  {"id":"rs2-063","subject":"math","topics":["Elements","Eng Econ"],"num":63,"set":"refresher-2","title":"RS2 #63","statement":"Which of the following is true regarding the minimum attractive rate of return used in judging proposed investments?","choices":["A. It is much smaller than the interest rate used to discount expected cash flows from investments","B. It is frequently a policy decision made by an organization's management","C. It is larger than the interest rate used to discount expected cash flows from investments","D. It is not relevant in engineering economy studies"],"correctIndex":1,"answer":"B. It is frequently a policy decision made by an organization's management"},
  {"id":"rs2-064","subject":"math","topics":["Elements","Eng Econ"],"num":64,"set":"refresher-2","title":"RS2 #64","statement":"Which of the following situations has a conventional cash flow so that an internal rate of return can be safely calculated and used?","choices":["A. Your company undertakes a mining project in which the land must be reclaimed at the end of the project.","B. You invest in a safe dividend stock and receive dividends each year.","C. You lease a car and pay by the month.","D. Your company invests heavily in a new product that will generate profits for two years. To keep profits high for 10 years, the company plans to reinvest heavily after two years."],"correctIndex":1,"answer":"B. You invest in a safe dividend stock and receive dividends each year."},
  {"id":"rs2-065","subject":"math","topics":["Elements","Eng Econ"],"num":65,"set":"refresher-2","title":"RS2 #65","statement":"The economic order quantity (EOQ) is defined as the order quantity which minimizes the inventory cost per unit time. Which of the following is not an assumption of the basic EOQ model with no shortages?","choices":["A. Reordering is done when the inventory is zero","B. There is an upper bound on the quantity ordered","C. The entire reorder quantity is delivered instantaneously","D. The demand rate is uniform and constant"],"correctIndex":1,"answer":"B. There is an upper bound on the quantity ordered"},
  {"id":"rs2-066","subject":"math","topics":["Elements","Eng Econ"],"num":66,"set":"refresher-2","title":"RS2 #66","statement":"Which of the following events will cause the optimal lot size, given by the classic EOQ model with no shortages, to increase?","choices":["A. A decrease in inventory carrying cost","B. A decrease in demand","C. An increase in demand","D. Both A and C above"],"correctIndex":3,"answer":"D. Both A and C above"},
  {"id":"rs2-067","subject":"math","topics":["Elements","Eng Econ"],"num":67,"set":"refresher-2","title":"RS2 #67","statement":"What is a borrower of a particular loan almost always required to do during repayment?","choices":["A. Pay exactly the same amount of principal each payment","B. Repay the loan over an agreed-upon amount of time","C. Pay exactly the same amount of interest each payment","D. Pay the interest only whenever failure to pay the principal"],"correctIndex":1,"answer":"B. Repay the loan over an agreed-upon amount of time"},
  {"id":"rs2-068","subject":"math","topics":["Elements","Eng Econ"],"num":68,"set":"refresher-2","title":"RS2 #68","statement":"How do you classify work-in-process?","choices":["A. A liability","B. An expense","C. A revenue","D. An asset"],"correctIndex":3,"answer":"D. An asset"},
  {"id":"rs2-069","subject":"math","topics":["Elements","Eng Econ"],"num":69,"set":"refresher-2","title":"RS2 #69","statement":"What is the indirect product cost (IPC) spending variance?","choices":["A. The IPC volume adjusted budget minus the total IPC absorbed","B. The IPC volume adjusted budget [fixed + volume (variable IPC rate)]","C. The difference between actual IPC and IPC volume adjusted budget","D. The difference between actual IPC and IPC absorbed"],"correctIndex":2,"answer":"C. The difference between actual IPC and IPC volume adjusted budget"},
  {"id":"rs2-070","subject":"math","topics":["Elements","Thermo & Fluids"],"num":70,"set":"refresher-2","title":"RS2 #70","statement":"A leak from a faucet comes out in separate drops. Which of the following is the main cause of this phenomenon?","choices":["A. Air resistance","B. Gravity","C. Surface tension","D. Viscosity of the fluid"],"correctIndex":2,"answer":"C. Surface tension"},
  {"id":"rs2-071","subject":"math","topics":["Elements","Physics & EE"],"num":71,"set":"refresher-2","title":"RS2 #71","statement":"Which of the following elements and compounds is unstable in its pure form?","choices":["A. Hydrochloric acid","B. Carbon dioxide","C. Sodium","D. Helium"],"correctIndex":2,"answer":"C. Sodium"},
  {"id":"rs2-072","subject":"math","topics":["Elements","Physics & EE"],"num":72,"set":"refresher-2","title":"RS2 #72","statement":"What is the actual geometric shape of the methane molecule?","choices":["A. Tetrahedral","B. Pyramidal","C. Square planar","D. Linear"],"correctIndex":0,"answer":"A. Tetrahedral"},
  {"id":"rs2-073","subject":"math","topics":["Elements","Physics & EE"],"num":73,"set":"refresher-2","title":"RS2 #73","statement":"A substance is oxidized when which of the following occurs?","choices":["A. It loses electrons","B. It becomes more negative","C. It gives off heat","D. It absorbs energy"],"correctIndex":0,"answer":"A. It loses electrons"},
  {"id":"rs2-074","subject":"math","topics":["Elements","Physics & EE"],"num":74,"set":"refresher-2","title":"RS2 #74","statement":"Reactions generally proceed faster at higher temperatures because of which of the following?","choices":["A. The molecules are less energetic","B. The activation energy is less","C. The molecules collide more frequently","D. Both B and C above"],"correctIndex":3,"answer":"D. Both B and C above"},
  {"id":"rs2-075","subject":"math","topics":["Elements","Physics & EE"],"num":75,"set":"refresher-2","title":"RS2 #75","statement":"Which one of the following statements regarding organic substances is false?","choices":["A. Organic matter is generally stable at very high temperatures","B. Organic substances generally dissolve in high-concentration acids","C. All organic matter contains carbon","D. Organic substances generally do not dissolve in water."],"correctIndex":0,"answer":"A. Organic matter is generally stable at very high temperatures"},
  {"id":"rs2-076","subject":"math","topics":["Elements","Physics & EE"],"num":76,"set":"refresher-2","title":"RS2 #76","statement":"Which of the following affects most of the electrical and thermal properties of materials?","choices":["A. The weight of the atoms","B. The weight of the protons","C. The electrons, particularly the outermost one","D. The magnitude of electrical charge of the protons"],"correctIndex":2,"answer":"C. The electrons, particularly the outermost one"},
  {"id":"rs2-077","subject":"math","topics":["Elements","Physics & EE"],"num":77,"set":"refresher-2","title":"RS2 #77","statement":"What are the valence electrons?","choices":["A. The electrons of complete quantum shells","B. Electrons with positive charge","C. The outer-shell electrons","D. The K-quantum shell electrons"],"correctIndex":2,"answer":"C. The outer-shell electrons"},
  {"id":"rs2-078","subject":"math","topics":["Elements","Physics & EE"],"num":78,"set":"refresher-2","title":"RS2 #78","statement":"How do you call the strong bond between hydrogen atoms?","choices":["A. Ionic and metallic bonds","B. The covalent bond","C. The ionic bond","D. The metallic bond"],"correctIndex":1,"answer":"B. The covalent bond"},
  {"id":"rs2-079","subject":"math","topics":["Elements","Physics & EE"],"num":79,"set":"refresher-2","title":"RS2 #79","statement":"What are van der Waals forces?","choices":["A. Forces present only in gases","B. Forces not present in liquids","C. Primary bonds between atoms","D. Weak secondary bonds between atoms"],"correctIndex":3,"answer":"D. Weak secondary bonds between atoms"},
  {"id":"rs2-080","subject":"math","topics":["Elements","Physics & EE"],"num":80,"set":"refresher-2","title":"RS2 #80","statement":"Which of the following materials is not a viscoelastic material?","choices":["A. Metal","B. Plastic","C. Rubber","D. Glass"],"correctIndex":0,"answer":"A. Metal"},
  {"id":"rs2-081","subject":"math","topics":["Elements","Physics & EE"],"num":81,"set":"refresher-2","title":"RS2 #81","statement":"In molecules of the same composition, what are variations of atomic arrangements known as?","choices":["A. Isomers","B. Polymers","C. Monomers","D. Crystal systems"],"correctIndex":0,"answer":"A. Isomers"},
  {"id":"rs2-093","subject":"math","topics":["Elements","circles"],"num":93,"set":"refresher-2","title":"RS2 #93","statement":"A plane closed curve, all points of which are the same distance from a point within, called the center.","choices":["A. Arc","B. Radius","C. Circle","D. Chord"],"correctIndex":2,"answer":"C. Circle","formulaIds":["circle-area"]},
  {"id":"rs2-094","subject":"math","topics":["Elements","Eng Econ"],"num":94,"set":"refresher-2","title":"RS2 #94","statement":"What do you call the replacement of the original cost of an investment?","choices":["A. Pay off","B. Return on investment","C. Breakeven","D. Capital recovery"],"correctIndex":0,"answer":"A. Pay off"},
  {"id":"rs2-098","subject":"math","topics":["Elements","Physics & EE"],"num":98,"set":"refresher-2","title":"RS2 #98","statement":"Adding more solute to an already saturated solution will cause the excess solute to settle to the bottom of the container. What is this process called?","choices":["A. Precipitation","B. Hydration","C. Dehydration","D. Saturation"],"correctIndex":0,"answer":"A. Precipitation"},
  {"id":"rs2-099","subject":"math","topics":["Elements","Eng Econ"],"num":99,"set":"refresher-2","title":"RS2 #99","statement":"The length of time at which the original cost of capital used to purchase a unit has already been recovered.","choices":["A. Economic life","B. Write off period","C. Physical life","D. Salvage life"],"correctIndex":1,"answer":"B. Write off period"},
  {"id":"rs2-100","subject":"math","topics":["Elements","Eng Econ"],"num":100,"set":"refresher-2","title":"RS2 #100","statement":"The actual interest earned by a given principal is known as:","choices":["A. Compound interest","B. Simple interest","C. Effective interest","D. Nominal interest"],"correctIndex":2,"answer":"C. Effective interest","formulaIds":["econ-effective-rate"]}
];

if (window.FormulaRegistry) {
  window.FormulaRegistry.registerProblems(RS2_PROBLEMS);
}