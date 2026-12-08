window.ProblemConcepts = (() => {
  const DATA = {
  "rs1-001": {
    "title": "Root Mean Square (RMS)",
    "formula": "\\text{RMS} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n} x_i^2}",
    "summary": "The quadratic mean of a set of values: square each number, take the arithmetic mean of the squares, then take the square root. Widely used in AC circuits, signal power, and error analysis because squaring weights larger magnitudes more heavily and eliminates sign cancellation.",
    "notes": [
      "Always satisfies Arithmetic Mean ≤ RMS for non-negative numbers.",
      "Follow the name in reverse order: Square → Mean → Root."
    ]
  },
  "rs1-002": {
    "title": "Fundamental Theorem of Calculus (Definite Integral)",
    "formula": "\\int_a^b f(x)\\,dx = F(b) - F(a),\\quad F'(x) = f(x)",
    "summary": "Evaluates the net signed area under a curve f(x) between lower limit a and upper limit b by subtracting the antiderivative evaluated at a from its value at b.",
    "notes": [
      "Trigonometric terms in calculus (sin x, cos x) MUST be evaluated in radians, never degrees.",
      "Even/odd symmetry only cancels on symmetric intervals [-a, a], not [-1, 2]."
    ]
  },
  "rs1-003": {
    "title": "Linear Word Problems & Inverse Operations",
    "formula": "ax + b = c \\implies x = \\frac{c - b}{a}",
    "summary": "Translates sequential verbal operations into an algebraic equation in one unknown x, then isolates x by applying inverse operations in reverse order.",
    "notes": [
      "Read phrasing carefully: \"divide the result by 2\" applies to the entire prior expression (2x − 6).",
      "Verify by plugging the final x back into the original sentences."
    ]
  },
  "rs1-004": {
    "title": "Loan Amortization & Effective Rate Conversion",
    "formula": "A = P\\left[\\frac{i(1+i)^n}{(1+i)^n - 1}\\right],\\quad (1+i_m)^{12} = (1+i_{\\text{eff}})",
    "summary": "Amortization repays a present loan P with n equal periodic installments A covering both interest and principal. When compounding frequency differs from payment frequency, convert to an equivalent rate matching the payment period first.",
    "notes": [
      "Do NOT simply divide an effective annual rate by 12; use (1 + i_eff)^(1/12) − 1.",
      "n must match the payment frequency (10 years × 12 = 120 monthly payments)."
    ]
  },
  "rs1-005": {
    "title": "Sinusoidal Waveform Parameters",
    "formula": "y = A\\sin(Bx + C) + D",
    "summary": "Describes periodic harmonic oscillations where A is the peak amplitude (vertical stretch), B is the angular frequency coefficient (cycles per 2π), and T = 2π/B is the period.",
    "notes": [
      "Amplitude is always |A| (distance from midline to peak).",
      "In Philippine engineering board problems, \"frequency\" of y = A sin(Bx) refers directly to the coefficient B."
    ]
  },
  "rs1-006": {
    "title": "General & Standard Form of a Circle",
    "formula": "(x - h)^2 + (y - k)^2 = r^2,\\quad d = 2r",
    "summary": "Any equation x² + y² + Dx + Ey + F = 0 represents a circle. Completing the square on x and y isolates center (h, k) = (−D/2, −E/2) and radius r = √(h² + k² − F).",
    "notes": [
      "Check whether the question asks for radius r or diameter d = 2r.",
      "Ensure the coefficients of x² and y² are both 1 before reading D, E, F."
    ]
  },
  "rs1-007": {
    "title": "Single-Payment Present Worth (Compound Interest)",
    "formula": "P = F(1 + i)^{-n},\\quad i = \\frac{j}{m},\\quad n = m \\cdot t",
    "summary": "Discounts a future lump sum F back to today (t = 0) at periodic compound interest rate i over n compounding periods.",
    "notes": [
      "Semi-annual compounding means m = 2 periods per year.",
      "Present worth P is always strictly less than future worth F for i > 0."
    ]
  },
  "rs1-008": {
    "title": "Permutations with Repeated Elements",
    "formula": "P = \\frac{n!}{n_1!\\,n_2!\\,\\cdots\\,n_k!}",
    "summary": "Counts the number of distinct linear arrangements of n objects when identical items repeat n₁, n₂, ..., n_k times. Dividing by each repeat factorial removes indistinguishable swaps.",
    "notes": [
      "Double-check the total letter count n by tallying every letter frequency.",
      "Single-occurrence letters contribute 1! = 1 to the denominator."
    ]
  },
  "rs1-009": {
    "title": "Implicit Differentiation",
    "formula": "\\frac{d}{dx}[f(x, y)] = 0 \\implies \\frac{\\partial f}{\\partial x} + \\frac{\\partial f}{\\partial y}\\frac{dy}{dx} = 0",
    "summary": "Finds the derivative dy/dx when y is not explicitly isolated by differentiating every term with respect to x and applying the chain rule (multiplying by y′) to every y term.",
    "notes": [
      "For product terms like xy, always apply the product rule: d(xy)/dx = y + xy′.",
      "Factoring algebraic curves before differentiating can reveal straight-line branches immediately."
    ]
  },
  "rs1-010": {
    "title": "Simple Interest Present Worth",
    "formula": "F = P(1 + rt) \\implies P = \\frac{F}{1 + rt}",
    "summary": "Under simple interest, interest accrues strictly on the original principal P in linear proportion to time t (in years) at annual rate r.",
    "notes": [
      "Convert months to years using t = months / 12.",
      "Unlike compound interest, simple interest does not earn interest on prior interest."
    ]
  },
  "rs1-011": {
    "title": "Least Common Denominator (LCD / LCM)",
    "formula": "\\text{LCM}(a, b) = \\frac{|a \\cdot b|}{\\text{GCD}(a, b)}",
    "summary": "The smallest positive integer divisible by all given denominators. Found by taking the highest exponent of every prime factor appearing in any denominator.",
    "notes": [
      "Required when adding or subtracting fractions with unlike denominators.",
      "Quick check: the LCD must be divisible by both denominators with zero remainder."
    ]
  },
  "rs1-012": {
    "title": "Dependent Probability (Without Replacement)",
    "formula": "P(A \\cap B) = P(A) \\cdot P(B \\mid A)",
    "summary": "When items are drawn without returning them to the pool, both the numerator (remaining matching items) and denominator (total remaining items) decrease by 1 on each draw.",
    "notes": [
      "Equivalently computed using combinations: C(4, 2) / C(9, 2).",
      "Contrast with independent draws (with replacement), where probabilities remain constant."
    ]
  },
  "rs1-013": {
    "title": "Clock Hand Relative Motion",
    "formula": "x = \\frac{12}{11}\\left(5H \\pm \\Delta m\\right)",
    "summary": "The minute hand moves 60 minute-marks per hour while the hour hand moves 5, so the minute hand gains 55/60 = 11/12 of a minute-mark per minute on the hour hand.",
    "notes": [
      "Opposite hands (180°) correspond to Δm = 30 minute-marks apart.",
      "Coincident hands = 0 marks; perpendicular (90°) = 15 marks."
    ]
  },
  "rs1-014": {
    "title": "Equilateral Triangle Area & Geometric Reach",
    "formula": "A = \\frac{\\sqrt{3}}{4}a^2",
    "summary": "An equilateral triangle has three equal sides a and 60° interior angles. When a grazing tether anchored at a vertex has length r ≥ a, the circular sector of radius r encloses the entire triangle.",
    "notes": [
      "Always compare tether radius r against side length a before assuming a partial circular sector.",
      "For r < a, grazing area would be a 60° circular sector: (1/6)πr²."
    ]
  },
  "rs1-015": {
    "title": "Reynolds Number & Pipe Flow Regimes",
    "formula": "Re = \\frac{\\rho v D}{\\mu} = \\frac{v D}{\\nu}",
    "summary": "Dimensionless ratio of inertial forces to viscous forces in fluid flow. Predicts whether internal pipe flow is smooth (laminar) or chaotic with eddies (turbulent).",
    "notes": [
      "Circular pipe thresholds: Re < 2100 Laminar, 2100 ≤ Re ≤ 4000 Transition, Re > 4000 Turbulent.",
      "Always use pipe DIAMETER D = 2r in meters, not radius r."
    ]
  },
  "rs1-016": {
    "title": "Double-Angle Cosine Identities",
    "formula": "\\cos(2x) = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x",
    "summary": "Derived from cos(x + x) and the Pythagorean identity sin²x + cos²x = 1. Higher even powers like cos⁴x − sin⁴x factor via difference of squares directly back into cos(2x).",
    "notes": [
      "Test unfamiliar identities rapidly by substituting a quick angle such as x = 0° or x = 30°.",
      "Odd powers (cos³x − sin³x) do not reduce to cos(2x)."
    ]
  },
  "rs1-017": {
    "title": "Median of an Even-Sized Dataset",
    "formula": "\\text{Median} = \\frac{x_{n/2} + x_{(n/2)+1}}{2} \\quad (\\text{even } n)",
    "summary": "The 50th percentile separating the lower half from the upper half of sorted data. Resistant to extreme outliers compared to the arithmetic mean.",
    "notes": [
      "Always verify the list is sorted in ascending order first.",
      "For odd n, the median is simply the single value at position (n + 1)/2."
    ]
  },
  "rs1-018": {
    "title": "Permutations (Order Matters)",
    "formula": "_nP_r = \\frac{n!}{(n - r)!}",
    "summary": "Counts ordered arrangements of r distinct items chosen from n distinct items. Swapping two selected items produces a different permutation.",
    "notes": [
      "Contrast with combinations _nC_r = n! / [r!(n − r)!], where order does not matter.",
      "Shortcut: multiply r consecutive descending integers starting at n."
    ]
  },
  "rs1-019": {
    "title": "Pythagorean Theorem",
    "formula": "c = \\sqrt{a^2 + b^2}",
    "summary": "In any right triangle, the square of the hypotenuse c (side opposite the 90° angle) equals the sum of the squares of the two perpendicular legs a and b.",
    "notes": [
      "The hypotenuse is always strictly longer than either individual leg.",
      "Check units are consistent before squaring."
    ]
  },
  "rs1-020": {
    "title": "Uniformly Accelerated Rectilinear Motion",
    "formula": "s = \\left(\\frac{v_1 + v_2}{2}\\right)t,\\quad v_2 = v_1 + at",
    "summary": "When acceleration is constant, velocity changes linearly with time, so total displacement equals the average velocity multiplied by elapsed time (the trapezoid area under a v–t graph).",
    "notes": [
      "Divide km/hr by 3.6 to convert cleanly to m/s.",
      "Unit check: 1 m = 3.28084 ft."
    ]
  },
  "rs1-021": {
    "title": "Simple Interest Rate",
    "formula": "I = Prt \\implies r = \\frac{F - P}{Pt}",
    "summary": "Determines the annual simple interest rate r required for principal P to accumulate to future amount F over time t (in years).",
    "notes": [
      "Time t MUST be expressed in years (16 months = 16/12 = 4/3 yr).",
      "Interest earned is simply I = F − P."
    ]
  },
  "rs1-022": {
    "title": "Continuous Compounding",
    "formula": "F = Pe^{rt} \\iff P = Fe^{-rt}",
    "summary": "The limiting case of compound interest as compounding periods per year m → ∞, derived from lim (1 + r/m)^(mt) = e^(rt).",
    "notes": [
      "r is the nominal annual rate in decimal form; t is time in years.",
      "Discounting to present worth flips the exponent sign to −rt."
    ]
  },
  "rs1-023": {
    "title": "Linear Net Earnings Balance",
    "formula": "\\text{Net Pay} = (\\text{Days Worked}) \\cdot w - (\\text{Total Days}) \\cdot c",
    "summary": "Models net income by subtracting fixed daily living charges incurred across all calendar days from gross wages earned only on active working days.",
    "notes": [
      "Read carefully whether expenses apply to idle days as well as working days.",
      "Working days = Total days − Idle days."
    ]
  },
  "rs1-024": {
    "title": "Newton's Law of Cooling",
    "formula": "\\frac{dT}{dt} = -k(T - T_m) \\implies T(t) = T_m + (T_0 - T_m)e^{-kt}",
    "summary": "States that the rate of temperature change of a body is proportional to the temperature difference between the body and its surrounding ambient medium T_m. Excess temperature (T − T_m) decays exponentially.",
    "notes": [
      "Equal time intervals multiply the excess temperature (T − T_m) by the same constant ratio.",
      "Shortcut: if excess drops by factor r in 3 min, it drops by r² in 6 min."
    ]
  },
  "rs1-025": {
    "title": "Volume of Revolution (Washer Method)",
    "formula": "V = \\pi \\int_a^b \\left([R(x)]^2 - [r(x)]^2\\right)dx",
    "summary": "Revolving a region bounded between an upper curve R(x) and lower curve r(x) around the x-axis slices the solid into hollow circular washers of area π(R² − r²).",
    "notes": [
      "Always square R(x) and r(x) BEFORE subtracting: R² − r² ≠ (R − r)².",
      "Find integration bounds a and b by setting the two curves equal."
    ]
  },
  "rs1-026": {
    "title": "Related Rates (Angular-to-Linear Sweep)",
    "formula": "x = d\\tan\\theta \\implies \\frac{dx}{dt} = d\\sec^2\\theta\\,\\frac{d\\theta}{dt}",
    "summary": "Links the angular velocity dθ/dt of a rotating light beam to the linear speed dx/dt of its illuminated spot sweeping across a flat wall at perpendicular distance d.",
    "notes": [
      "Convert revolutions per second into radians per second: 1 rev/s = 2π rad/s.",
      "At the closest point to the source, θ = 0 so sec(0) = 1."
    ]
  },
  "rs1-027": {
    "title": "Maximum Area Inscribed in an Ellipse",
    "formula": "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\implies A_{\\max} = 2ab",
    "summary": "For a symmetric rectangle with corners (±x, ±y) on an ellipse, maximizing A = 4xy subject to the ellipse constraint occurs at x = a/√2 and y = b/√2, yielding A_max = 2ab.",
    "notes": [
      "a and b are the SQUARE ROOTS of the denominators (not 200 and 100 directly).",
      "Notice A_max = 2ab is always 2/π ≈ 63.7% of the full ellipse area πab."
    ]
  },
  "rs1-028": {
    "title": "Spherical Wedge & Volume Conservation",
    "formula": "V_{\\text{wedge}} = \\frac{\\theta}{360^\\circ}\\left(\\frac{4}{3}\\pi R^3\\right) = A_{\\text{bar}} \\cdot L",
    "summary": "A spherical wedge is an orange-slice solid bounded by two semi-circular planes meeting at dihedral angle θ along a diameter. Melting and recasting a solid preserves its total volume.",
    "notes": [
      "Given diameter D = 30 cm, halve it first to get radius R = 15 cm.",
      "Equate conserved volumes in matching units (cm³ ÷ cm² = cm)."
    ]
  },
  "rs1-029": {
    "title": "Calculus Optimization (Open-Top Box)",
    "formula": "V(x) = x(L - 2x)(W - 2x),\\quad \\frac{dV}{dx} = 0",
    "summary": "Cutting equal x × x squares from all four corners of a flat sheet reduces both base dimensions by 2x and creates wall height x. Setting V′(x) = 0 locates the stationary maximum.",
    "notes": [
      "Always check physical bounds: 0 < x < min(L, W)/2.",
      "For any square sheet of side S, the optimal cut-out is always x = S / 6."
    ]
  },
  "rs1-030": {
    "title": "Installment Financing (Ordinary Annuity)",
    "formula": "P = \\text{Cash Price} - \\text{Down Payment},\\quad A = P\\left[\\frac{i(1+i)^n}{(1+i)^n - 1}\\right]",
    "summary": "When an item is bought with a down payment, only the remaining unpaid balance P is financed over n equal periodic payments at periodic rate i.",
    "notes": [
      "Subtract the down payment BEFORE applying the annuity formula.",
      "Semi-annual for 5 years → n = 10 periods and i = j / 2."
    ]
  },
  "rs1-031": {
    "title": "Simple Payback Period",
    "formula": "\\text{Payback Period} = \\frac{\\text{Initial Investment}}{\\text{Net Annual Cash Inflow}}",
    "summary": "Measures how many years it takes for cumulative net operating cash inflows (gross revenue minus annual operating & maintenance expenses) to recover the initial capital cost.",
    "notes": [
      "Always use NET annual cash flow (Revenue − Annual Expenses), not gross revenue.",
      "Simple payback ignores time value of money unless discounted payback is specified."
    ]
  },
  "rs1-032": {
    "title": "Union Probability (Inclusion-Exclusion)",
    "formula": "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
    "summary": "Computes the probability that at least one of two overlapping events occurs. Subtracting the intersection P(A ∩ B) prevents double-counting shared outcomes.",
    "notes": [
      "Standard 52-card deck: 4 suits × 13 ranks; 3 face cards (J, Q, K) per suit = 12 total.",
      "The 3 spade face cards (J♠, Q♠, K♠) belong to both sets and must be subtracted once."
    ]
  },
  "rs1-033": {
    "title": "Polytropic Process of an Ideal Gas",
    "formula": "PV^n = C \\implies \\frac{T_2}{T_1} = \\left(\\frac{V_1}{V_2}\\right)^{n-1}",
    "summary": "Generalizes reversible thermodynamic processes (n = 0 isobaric, n = 1 isothermal, n = k isentropic, n = ∞ isochoric). Taking logarithms isolates the polytropic index n.",
    "notes": [
      "Temperatures MUST be converted to absolute Kelvin (K = °C + 273) before dividing.",
      "Keep ratio orientation consistent: T₂/T₁ pairs with V₁/V₂ (inverse)."
    ]
  },
  "rs1-034": {
    "title": "Equation of Value (Focal Date Method)",
    "formula": "\\sum \\text{Obligations at Focal Date} = \\sum \\text{Payments at Focal Date}",
    "summary": "Cash flows at different dates cannot be added directly. Move every payment forward using (1 + i)^(+n) or backward using (1 + i)^(−n) to a single chosen focal date before summing.",
    "notes": [
      "Moving money FORWARD in time compounds it (+n); moving BACKWARD discounts it (−n).",
      "Count n in compounding periods (semi-annual → 2 periods per year)."
    ]
  },
  "rs1-035": {
    "title": "General Second-Degree Conic Discriminant",
    "formula": "Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0,\\quad \\Delta = B^2 - 4AC",
    "summary": "Classifies any non-degenerate conic section (even rotated ones containing an xy term) purely from the sign of B² − 4AC.",
    "notes": [
      "B² − 4AC < 0: Ellipse (or Circle if A = C, B = 0); = 0: Parabola; > 0: Hyperbola.",
      "Any pure xy = k (k ≠ 0) equation is a rectangular hyperbola rotated 45°."
    ]
  },
  "rs1-036": {
    "title": "Bank Discount vs. Interest Rate",
    "formula": "D = F - P,\\quad d = \\frac{D}{F} = \\frac{i}{1 + i}",
    "summary": "In bank discounting, interest (discount D) is deducted upfront from the maturity face value F, leaving the borrower with cash proceeds P = F − D.",
    "notes": [
      "Rate of discount d divides by FUTURE face value F, whereas interest rate i divides by proceeds P.",
      "Consequently, the effective interest rate i = d/(1 − d) is always slightly higher than d."
    ]
  },
  "rs1-037": {
    "title": "Cash Price Equivalent (Down Payment + Annuity PW)",
    "formula": "\\text{Cash Price} = \\text{DP} + A\\left[\\frac{1 - (1 + i)^{-n}}{i}\\right]",
    "summary": "Calculates the true lump-sum cash value today of an installment purchase by adding the immediate down payment to the present worth of all future periodic payments.",
    "notes": [
      "Monthly payments for 5 years at 12% nominal → i = 1% per month and n = 60.",
      "Down payment is already at t = 0 and is NOT discounted."
    ]
  },
  "rs1-038": {
    "title": "Escribed Circle (Excircle) of a Triangle",
    "formula": "r_b = \\frac{A}{s - b},\\quad s = \\frac{a+b+c}{2},\\quad A = \\sqrt{s(s-a)(s-b)(s-c)}",
    "summary": "An escribed circle lies outside a triangle, tangent to one side (here side b) and to the extensions of the other two sides. Its radius r_b divides triangle area A by (s − b).",
    "notes": [
      "Contrast with the incircle radius r = A / s, which uses s instead of (s − side).",
      "Read carefully: the question asks for the PERIMETER (circumference 2πr_b), not just r_b."
    ]
  },
  "rs1-039": {
    "title": "Right Triangle Geometry (Two States)",
    "formula": "h_1 = \\sqrt{L_1^2 - x^2},\\quad L_2 = \\sqrt{(h_1 + \\Delta h)^2 + x^2}",
    "summary": "Applies the Pythagorean theorem twice—first to determine the initial vertical reach against the wall, then to compute the new hypotenuse after increasing the vertical leg.",
    "notes": [
      "Do NOT add Δh directly to ladder length; the slant increases by less than Δh.",
      "Extension required is ΔL = L₂ − L₁."
    ]
  },
  "rs1-040": {
    "title": "Geometric Progression (Percentage Tiers)",
    "formula": "a_n = a_1 r^{n-1} \\implies S_5 - S_2 = S_5\\left(1 - r^{-3}\\right)",
    "summary": "When each salary level is a fixed percentage higher than the previous level, the levels form a geometric sequence with common ratio r = 1 + g.",
    "notes": [
      "Count steps carefully: from Level 2 to Level 5 is 5 − 2 = 3 steps (not 4).",
      "Going downward by 3 steps divides by (1.05)³, i.e., multiplies by (1.05)^(−3)."
    ]
  },
  "rs1-041": {
    "title": "Void Volume in Regular Sphere Packing",
    "formula": "V_{\\text{void}} = V_{\\text{cube}} - N \\cdot \\left(\\frac{4}{3}\\pi r^3\\right)",
    "summary": "When 8 identical spheres pack tightly in a 2×2×2 grid inside a cube of edge a, two sphere diameters span each edge (2d = a → r = a/4). The liquid fills the remaining interstitial void.",
    "notes": [
      "Packing fraction of a simple cubic lattice is always π/6 ≈ 52.36%, leaving 47.64% void regardless of size.",
      "Check: 47.64% of 60³ = 102,902.66 mm³!"
    ]
  },
  "rs1-042": {
    "title": "Displacement from Velocity Integration",
    "formula": "s = \\int_{t_1}^{t_2} v(t)\\,dt",
    "summary": "Since velocity is the time derivative of position (v = ds/dt), integrating v(t) over [t₁, t₂] yields total distance traveled whenever v(t) ≥ 0 on the interval.",
    "notes": [
      "Recall ∫ (1/t) dt = ln|t| and ln(b) − ln(a) = ln(b/a).",
      "Because 12t⁴ + 7/t > 0 for all t > 0, net displacement equals total distance."
    ]
  },
  "rs1-043": {
    "title": "Simultaneous Linear Age Equations",
    "formula": "\\begin{cases} F - 5 = 3(S - 5) \\\\ F + 10 = 2(S + 10) \\end{cases}",
    "summary": "Defines present ages as variables (F, S) and shifts BOTH people by the same time offset (−5 for past, +10 for future) before forming ratios.",
    "notes": [
      "Always re-read the final question: it asks for the son age 15 YEARS FROM NOW (S + 15), not present age S.",
      "Never forget to shift both people in every time-offset equation."
    ]
  },
  "rs1-044": {
    "title": "Right-Triangle Trigonometry (Angles of Elevation)",
    "formula": "\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}",
    "summary": "Two right triangles sharing the same horizontal base distance d between buildings allow d to be eliminated by expressing d in terms of the unknown height h.",
    "notes": [
      "Angles of elevation are always measured upward from a horizontal line of sight.",
      "Ensure your calculator is in DEGREE mode for 46° and 28°."
    ]
  },
  "rs1-045": {
    "title": "Tangent Line to an Implicit Conic",
    "formula": "y - y_1 = m(x - x_1),\\quad m = \\left.\\frac{dy}{dx}\\right|_{(x_1, y_1)}",
    "summary": "Differentiate the conic implicitly to obtain slope m at the point of tangency P(x₁, y₁), then substitute into point-slope form.",
    "notes": [
      "Fast board-exam shortcut for conics: replace x² → x·x₁, y² → y·y₁, and x → (x + x₁)/2.",
      "Verify P(1, 4) lies on the curve: 3(1) − 2(16) + 4(1) + 25 = 0."
    ]
  },
  "rs1-046": {
    "spoilerTerm": true,
    "title": "Acid-Test (Quick) Ratio",
    "formula": "\\text{Quick Ratio} = \\frac{\\text{Current Assets} - \\text{Inventory}}{\\text{Current Liabilities}}",
    "summary": "A strict liquidity metric measuring whether a company can pay immediate short-term obligations using only cash, marketable securities, and receivables—excluding inventory.",
    "notes": [
      "A value ≥ 1.0 generally signals healthy short-term solvency.",
      "Current Ratio includes inventory; Acid-Test excludes it."
    ]
  },
  "rs1-047": {
    "spoilerTerm": true,
    "title": "Electric Voltage (Potential Difference)",
    "formula": "V = \\frac{dW}{dQ} \\quad (1\\text{ V} = 1\\text{ J/C})",
    "summary": "The electrical work or energy required to move a unit positive charge (1 Coulomb) between two points in an electric field or circuit element.",
    "notes": [
      "Voltage is always measured ACROSS two points (in parallel).",
      "Current is measured THROUGH a point (in series)."
    ]
  },
  "rs1-048": {
    "spoilerTerm": true,
    "title": "Fibonacci Sequence",
    "formula": "F_n = F_{n-1} + F_{n-2},\\quad F_1 = 1,\\; F_2 = 1",
    "summary": "A recursive integer sequence where every term equals the sum of the two immediately preceding terms: 1, 1, 2, 3, 5, 8, 13, 21...",
    "notes": [
      "Consecutive ratios approach the golden ratio φ = (1 + √5)/2 ≈ 1.618.",
      "Appears in algorithm analysis, optimization search, and natural phyllotaxis."
    ]
  },
  "rs1-049": {
    "spoilerTerm": true,
    "title": "Trivial vs. Non-Trivial Solutions",
    "formula": "A\\vec{x} = \\vec{0} \\implies \\vec{x} = \\vec{0}\\text{ (trivial)}",
    "summary": "In homogeneous algebraic and differential equations, the all-zero solution is called the trivial solution because it satisfies the equation automatically without revealing structure.",
    "notes": [
      "Non-trivial solutions exist for Ax = 0 if and only if det(A) = 0.",
      "Extraneous solutions are false roots introduced by squaring or clearing denominators."
    ]
  },
  "rs1-050": {
    "spoilerTerm": true,
    "title": "Electric Current",
    "formula": "I = \\frac{dQ}{dt} \\quad (1\\text{ A} = 1\\text{ C/s})",
    "summary": "The net rate at which electric charge passes through a cross-section of a conductor per unit time.",
    "notes": [
      "Conventional current flows from positive to negative potential (opposite electron drift).",
      "SI base unit: Ampere (A)."
    ]
  },
  "rs1-051": {
    "spoilerTerm": true,
    "title": "Kirchhoff's Current Law (KCL)",
    "formula": "\\sum I_{\\text{entering}} = \\sum I_{\\text{leaving}} \\iff \\sum I_{\\text{node}} = 0",
    "summary": "A direct consequence of conservation of electric charge: charge cannot accumulate indefinitely at a circuit junction (node), so algebraic current sum is zero.",
    "notes": [
      "Basis for Nodal Analysis in circuit theory.",
      "Applies to any single node or any closed Gaussian surface enclosing a sub-circuit."
    ]
  },
  "rs1-052": {
    "spoilerTerm": true,
    "title": "Kirchhoff's Voltage Law (KVL)",
    "formula": "\\sum V_{\\text{loop}} = 0",
    "summary": "A direct consequence of conservation of energy in conservative electric fields: the net potential rise equals the net potential drop around any closed circuit path.",
    "notes": [
      "Basis for Mesh Analysis in circuit theory.",
      "Maintain a consistent sign convention (clockwise or counterclockwise) around the loop."
    ]
  },
  "rs1-053": {
    "spoilerTerm": true,
    "title": "Electrical Conductance (Siemens)",
    "formula": "G = \\frac{1}{R} \\quad [\\text{S} = \\Omega^{-1}]",
    "summary": "Measures how easily electric current flows through a component—the reciprocal of resistance. Its official SI unit is the Siemens (S).",
    "notes": [
      "Parallel conductances add directly: G_eq = G₁ + G₂ + ...",
      "\"Mho\" (Ohm spelled backwards) is an older non-SI unit name."
    ]
  },
  "rs1-054": {
    "spoilerTerm": true,
    "title": "Definition of the Ampere",
    "formula": "1\\text{ Ampere} = 1\\text{ Coulomb / second}",
    "summary": "One Ampere equals a steady flow of one Coulomb of charge (≈ 6.242 × 10¹⁸ elementary charges) passing a cross-section every second.",
    "notes": [
      "1 Joule/Coulomb = 1 Volt (potential difference).",
      "1 Volt/Ampere = 1 Ohm (resistance)."
    ]
  },
  "rs1-055": {
    "spoilerTerm": true,
    "title": "Polynomial Factoring",
    "formula": "P(x) = Q_1(x) \\cdot Q_2(x)",
    "summary": "Decomposes a polynomial into a product of simpler polynomials or monomials of lower degree, exposing its roots directly.",
    "notes": [
      "Reverse operation of algebraic expansion (FOIL / distributive law).",
      "Key tool for simplifying rational expressions and solving higher-order equations."
    ]
  },
  "rs1-056": {
    "spoilerTerm": true,
    "title": "Point of Inflection",
    "formula": "f''(c) = 0 \\text{ (or DNE) with sign change in } f''(x)",
    "summary": "A point on a continuous curve where curvature reverses between concave upward and concave downward—the tangent line crosses through the curve there.",
    "notes": [
      "f″(c) = 0 alone is not enough (e.g., y = x⁴ has f″(0) = 0 with no sign change).",
      "Corresponds to a local extremum of the first derivative (slope)."
    ]
  },
  "rs1-057": {
    "spoilerTerm": true,
    "title": "Transverse Axis of a Hyperbola",
    "formula": "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\implies \\text{Transverse length} = 2a",
    "summary": "The principal symmetry line of a hyperbola passing through the center, both vertices, and both foci.",
    "notes": [
      "The perpendicular axis of length 2b through the center is the conjugate axis.",
      "For ellipses, the analogous axis through vertices and foci is the major axis."
    ]
  },
  "rs1-058": {
    "spoilerTerm": true,
    "title": "Irrational Numbers",
    "formula": "x \\in \\mathbb{R} \\setminus \\mathbb{Q},\\quad x \\neq \\frac{p}{q}\\;(p,q \\in \\mathbb{Z})",
    "summary": "Real numbers whose decimal expansions are non-terminating and non-repeating, making them impossible to write as a ratio of two integers.",
    "notes": [
      "Includes algebraic irrationals (√2, ∛5) and transcendental numbers (π, e).",
      "Surds refer only to unresolved radical expressions like √2."
    ]
  },
  "rs1-059": {
    "spoilerTerm": true,
    "title": "Symmetric SI Metric Prefixes",
    "formula": "\\text{nano (n)} = 10^{-9} \\;\\longleftrightarrow\\; \\text{Giga (G)} = 10^{+9}",
    "summary": "SI prefixes scale base units in symmetric positive and negative powers of 10³, pairing milli/kilo (10^±3), micro/Mega (10^±6), nano/Giga (10^±9), and pico/Tera (10^±12).",
    "notes": [
      "Case matters: m = milli (10⁻³), M = Mega (10⁶); G = Giga (10⁹).",
      "Memorizing the 10^±3 pairs prevents order-of-magnitude conversion errors."
    ]
  },
  "rs1-060": {
    "spoilerTerm": true,
    "title": "Scalene Triangle",
    "formula": "a \\neq b,\\quad b \\neq c,\\quad c \\neq a",
    "summary": "A triangle with three unequal side lengths—and consequently three unequal interior angles.",
    "notes": [
      "Side-based classes: Equilateral (3 equal), Isosceles (2 equal), Scalene (0 equal).",
      "Angle-based classes (acute, right, obtuse, oblique) are independent of side class."
    ]
  },
  "rs1-061": {
    "spoilerTerm": true,
    "title": "Abscissa and Ordinate",
    "formula": "P(\\underbrace{x}_{\\text{abscissa}},\\;\\underbrace{y}_{\\text{ordinate}})",
    "summary": "In Cartesian coordinates, the abscissa is the signed horizontal distance from the y-axis (the x-coordinate), while the ordinate is the signed vertical distance from the x-axis (y).",
    "notes": [
      "Alphabetical memory trick: (A, O) matches (x, y) → Abscissa = x, Ordinate = y.",
      "Distance from the y-axis moves horizontally along x."
    ]
  },
  "rs1-062": {
    "spoilerTerm": true,
    "title": "Measures of Central Tendency (Mode)",
    "formula": "\\text{Mode} = \\arg\\max_x \\text{freq}(x)",
    "summary": "The value occurring most frequently in a dataset. Unlike mean and median, mode can be used on nominal/categorical data and a dataset may be bimodal or multimodal.",
    "notes": [
      "Mean = arithmetic average; Median = middle rank; Mode = highest frequency.",
      "For symmetric unimodal distributions, Mean = Median = Mode."
    ]
  },
  "rs1-063": {
    "spoilerTerm": true,
    "title": "The Mil (Thousandth of an Inch)",
    "formula": "1\\text{ mil} = 0.001\\text{ in} = 25.4\\;\\mu\\text{m}",
    "summary": "An imperial micro-length unit equal to one-thousandth of an inch, standard in electrical wire sizing (circular mils), PCB trace widths, and coating thickness.",
    "notes": [
      "Never confuse 1 mil (0.001 in) with 1 mm (0.03937 in).",
      "1 circular mil = area of a circle of diameter 1 mil."
    ]
  },
  "rs1-064": {
    "spoilerTerm": true,
    "title": "Polygon Naming (Decagon)",
    "formula": "\\text{Decagon: } n = 10,\\quad \\theta_{\\text{int}} = \\frac{(10-2)180^\\circ}{10} = 144^\\circ",
    "summary": "Greek prefixes denote the number of sides in 2D polygons (\"-gon\") vs. faces in 3D polyhedra (\"-hedron\"): deca = 10, dodeca = 12.",
    "notes": [
      "Decagon = 10-sided 2D polygon; Decahedron = 10-faced 3D solid.",
      "Dodecagon = 12 sides; Dodecahedron = 12 faces."
    ]
  },
  "rs1-065": {
    "spoilerTerm": true,
    "title": "Duodecimal (Base-12) System",
    "formula": "(d_k \\cdots d_1 d_0)_{12} = \\sum_{j=0}^{k} d_j \\cdot 12^j",
    "summary": "A positional numeral system using base 12 (digits 0–9 plus two symbols for 10 and 11). Historically favored in dozens, inches/feet, and clock faces because 12 divides evenly by 2, 3, 4, and 6.",
    "notes": [
      "Binary = 2, Octal = 8, Decimal = 10, Duodecimal = 12, Hexadecimal = 16.",
      "Root: duo (2) + deci (10) = 12."
    ]
  },
  "rs1-066": {
    "spoilerTerm": true,
    "title": "Differential Coefficient (Derivative)",
    "formula": "dy = \\left(\\frac{dy}{dx}\\right)dx",
    "summary": "Traditional British and engineering-calculus synonym for the derivative dy/dx, because it acts as the coefficient multiplying differential dx to produce differential dy.",
    "notes": [
      "Appears frequently in older engineering math textbooks and board exam questions.",
      "Geometrically represents the instantaneous slope of the tangent line."
    ]
  },
  "rs1-067": {
    "spoilerTerm": true,
    "title": "Rhombus (Diamond)",
    "formula": "A = \\frac{1}{2}d_1 d_2,\\quad s_1 = s_2 = s_3 = s_4",
    "summary": "An equilateral parallelogram whose four sides have equal length and whose diagonals bisect each other at 90°. Commonly referred to as a diamond.",
    "notes": [
      "Every square is a special rhombus with 90° interior angles.",
      "Opposite angles are equal and adjacent angles are supplementary."
    ]
  },
  "rs1-068": {
    "spoilerTerm": true,
    "title": "Small-Positive SI Prefixes (Deka)",
    "formula": "\\text{deka (da)} = 10^1,\\quad \\text{hecto (h)} = 10^2,\\quad \\text{kilo (k)} = 10^3",
    "summary": "Deka (symbol da) multiplies an SI unit by 10¹ = 10. Its reciprocal counterpart is deci (d) = 10⁻¹.",
    "notes": [
      "Deka (10¹) vs. Deci (10⁻¹): \"ka\" is larger, \"ci\" is fractional.",
      "Hecto = 100 (e.g., hectare = 100 ares)."
    ]
  },
  "rs1-069": {
    "spoilerTerm": true,
    "title": "Euclid — Father of Plane Geometry",
    "formula": "\\text{Euclidean Axioms} \\implies \\text{Deductive Plane Geometry}",
    "summary": "Euclid of Alexandria (c. 300 BC) compiled \"Elements\", organizing plane geometry, solid geometry, and number theory from five foundational postulates.",
    "notes": [
      "Pythagoras preceded Euclid and focused on right triangles and number ratios.",
      "Non-Euclidean geometries arise by modifying Euclid fifth (parallel) postulate."
    ]
  },
  "rs1-070": {
    "spoilerTerm": true,
    "title": "Ambiguous Case of the Law of Sines (SSA)",
    "formula": "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} \\implies \\sin B = \\frac{b\\sin A}{a}",
    "summary": "When two sides and a non-included angle (SSA) are given with acute angle A and b sin A < a < b, two distinct triangles (one acute B₁, one obtuse B₂ = 180° − B₁) satisfy the same data.",
    "notes": [
      "Always check whether A + (180° − B₁) < 180° to see if a second triangle exists.",
      "If a ≥ b, only one unique triangle is possible."
    ]
  },
  "rs1-071": {
    "spoilerTerm": true,
    "title": "Convex vs. Concave Polygons",
    "formula": "\\forall i,\\; \\theta_i \\le 180^\\circ \\iff \\text{Convex}",
    "summary": "In a convex polygon, no interior angle exceeds 180°, every vertex points outward, and any line segment joining two interior points stays completely inside.",
    "notes": [
      "A concave polygon has at least one reflex interior angle (> 180°) creating an inward \"cave\".",
      "Regular polygons are always convex."
    ]
  },
  "rs1-072": {
    "spoilerTerm": true,
    "title": "Deferred Annuity",
    "formula": "P = A\\left[\\frac{1 - (1+i)^{-n}}{i}\\right](1 + i)^{-k}",
    "summary": "An annuity whose first equal periodic payment is postponed by k deferral periods after t = 0. Evaluated by finding the ordinary annuity value at t = k, then discounting k periods to t = 0.",
    "notes": [
      "Ordinary annuity starts at t = 1; Annuity due starts at t = 0; Deferred starts after t = k + 1.",
      "Total deferral discount exponent k is one period before the first payment."
    ]
  },
  "rs1-073": {
    "spoilerTerm": true,
    "title": "Collective Bargaining",
    "formula": "\\text{Labor Union} \\;\\longleftrightarrow\\; \\text{Management} \\implies \\text{CBA}",
    "summary": "Structured negotiation between representatives of organized employees and company management to agree on wages, hours, benefits, and workplace safety (resulting in a Collective Bargaining Agreement).",
    "notes": [
      "Standard Engineering Management / Industrial Relations terminology.",
      "Contrast with individual employment contracts."
    ]
  },
  "rs1-074": {
    "spoilerTerm": true,
    "title": "Registered vs. Coupon Bonds",
    "formula": "I_{\\text{periodic}} = F \\cdot r_b",
    "summary": "A registered bond records the owner name on the issuing corporation books so periodic interest payments are sent automatically without submitting coupons.",
    "notes": [
      "Coupon (bearer) bonds require clipping and presenting physical coupons to collect interest.",
      "Bond face value F is repaid at maturity."
    ]
  },
  "rs1-075": {
    "spoilerTerm": true,
    "title": "Logarithmic Integration Form",
    "formula": "\\int \\frac{du}{u} = \\ln|u| + C",
    "summary": "Whenever the numerator of a fraction is the exact differential du of its denominator u, the antiderivative is the natural logarithm of |u|.",
    "notes": [
      "Handles the n = −1 exception to the power rule ∫ uⁿ du = u^(n+1)/(n+1).",
      "Check constant factors carefully when applying u-substitution."
    ]
  },
  "rs1-076": {
    "title": "Number of Diagonals in an n-Gon",
    "formula": "D = \\frac{n(n - 3)}{2}",
    "summary": "Each of the n vertices connects to (n − 3) non-adjacent vertices (excluding itself and its 2 neighbors). Dividing by 2 corrects for counting each diagonal from both endpoints.",
    "notes": [
      "Triangle (n = 3) has 0 diagonals; Quadrilateral (4) has 2; Pentagon (5) has 5; Nonagon (9) has 27.",
      "Setting D = 27 yields a clean factorable quadratic n² − 3n − 54 = 0."
    ]
  },
  "rs1-077": {
    "spoilerTerm": true,
    "title": "Stirling's Approximation",
    "formula": "n! \\approx \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n",
    "summary": "Asymptotic formula providing a highly accurate estimate of n! for large n without computing huge products directly.",
    "notes": [
      "Relative error is already under 1% by n = 10 and shrinks as 1/(12n).",
      "Crucial in statistical thermodynamics (Boltzmann entropy) and probability."
    ]
  },
  "rs1-078": {
    "spoilerTerm": true,
    "title": "Archimedes Principle & Specific Gravity",
    "formula": "SG = \\frac{\\rho_{\\text{object}}}{\\rho_{\\text{water}}},\\quad SG < 1 \\implies \\text{Floats}",
    "summary": "An object floats in water when the buoyant force (weight of displaced water) can balance its weight before full submersion—which occurs whenever its average specific gravity is less than 1.0.",
    "notes": [
      "Ivory soap is whipped with microscopic air bubbles during manufacture, dropping its SG below 1.",
      "Submerged fraction of a floating body equals its specific gravity SG."
    ]
  },
  "rs1-079": {
    "spoilerTerm": true,
    "title": "Dihedral Angle",
    "formula": "\\cos\\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{\\|\\vec{n}_1\\|\\,\\|\\vec{n}_2\\|}",
    "summary": "The angle of opening between two intersecting planes, measured in a plane perpendicular to their line of intersection (equivalently the angle between their surface normals).",
    "notes": [
      "Dihedral = 2 planes meeting along a line; Polyhedral = 3+ planes meeting at a vertex.",
      "Used in 3D solid geometry, crystallography, and aircraft wing design."
    ]
  },
  "rs1-080": {
    "spoilerTerm": true,
    "title": "Break-Even Analysis",
    "formula": "\\text{Revenue} = \\text{Fixed Cost} + \\text{Variable Cost} \\implies Q_{\\text{BE}} = \\frac{FC}{p - v}",
    "summary": "The operating level where total revenue exactly equals total cost (zero net profit). Below this output threshold, revenue is insufficient to cover operating costs.",
    "notes": [
      "Unit contribution margin = selling price p minus variable cost v.",
      "Output above Q_BE generates profit; below Q_BE incurs a loss."
    ]
  },
  "rs1-081": {
    "spoilerTerm": true,
    "title": "Salvage Value (Residual Value)",
    "formula": "\\text{Depreciable Cost} = P - S",
    "summary": "The estimated net trade-in or scrap market value remaining when an asset reaches the end of its useful economic life.",
    "notes": [
      "Book value = First cost − Accumulated depreciation at any intermediate year.",
      "Salvage value is subtracted from first cost P when computing total depreciable basis."
    ]
  },
  "rs1-082": {
    "spoilerTerm": true,
    "title": "Depletion vs. Depreciation vs. Amortization",
    "formula": "\\text{Unit Depletion} = \\frac{\\text{Resource Cost}}{\\text{Total Recoverable Units}}",
    "summary": "Depletion measures the gradual reduction in value of exhaustible natural resources (mines, oil wells, timber stands) as physical units are extracted and cannot be replaced.",
    "notes": [
      "Depreciation = physical equipment wear/obsolescence; Amortization = intangible assets/loans.",
      "Depletion applies strictly to wasting natural resources."
    ]
  },
  "rs1-083": {
    "spoilerTerm": true,
    "title": "Depreciation Recovery",
    "formula": "\\text{PW}_{\\text{dep}} = \\sum_{k=1}^{N} D_k (1 + i)^{-k}",
    "summary": "The present worth of all periodic depreciation charges accumulated over the economic life of an asset.",
    "notes": [
      "Accelerated methods (SOYD, Declining Balance) yield higher early deductions and higher present worth than Straight Line.",
      "Contrast with Capital Recovery, which combines depreciation + return on invested capital."
    ]
  },
  "rs1-084": {
    "spoilerTerm": true,
    "title": "Escalatory Clause",
    "formula": "C_{\\text{adjusted}} = C_{\\text{base}} + \\Delta C_{\\text{material}} + \\Delta C_{\\text{labor}}",
    "summary": "A contractual provision allowing agreed contract prices to adjust upward or downward when market material prices or labor wages shift beyond defined thresholds.",
    "notes": [
      "Protects contractors on long-duration engineering projects against inflation shocks.",
      "Also called a price-escalation clause."
    ]
  },
  "rs1-085": {
    "spoilerTerm": true,
    "title": "Property Appraisal (Valuation)",
    "formula": "\\text{Appraised Value} \\approx \\text{Fair Market Worth}",
    "summary": "The systematic engineering/economic process of estimating the fair monetary value of real property, plant, or equipment for sale, financing, insurance, or taxation.",
    "notes": [
      "Uses market comparison, replacement cost, or capitalized income methods.",
      "Unlike accounting book value, appraisal reflects real market worth."
    ]
  },
  "rs1-086": {
    "spoilerTerm": true,
    "title": "Consumer Goods and Services",
    "formula": "\\text{Producer Goods} \\longrightarrow \\text{Consumer Goods} \\longrightarrow \\text{Direct Use}",
    "summary": "Final products and services consumed directly by individuals to satisfy personal wants and needs (e.g., food, clothing, residential electricity).",
    "notes": [
      "Contrast directly with Producer Goods (tools/machinery used to make other goods).",
      "End point of the economic production chain."
    ]
  },
  "rs1-087": {
    "spoilerTerm": true,
    "title": "Producer (Capital) Goods and Services",
    "formula": "\\text{Producer Goods (Inputs)} \\longrightarrow \\text{Production} \\longrightarrow \\text{Consumer Goods}",
    "summary": "Equipment, tools, industrial facilities, and raw inputs used by enterprises to manufacture consumer goods or deliver other services.",
    "notes": [
      "Examples: CNC lathes, power turbines, delivery trucks, factory plants.",
      "Direct complement to Consumer Goods (#86)."
    ]
  },
  "rs1-088": {
    "spoilerTerm": true,
    "title": "Necessity Products (Price-Inelastic Demand)",
    "formula": "|E_d| = \\left|\\frac{\\%\\Delta Q}{\\%\\Delta P}\\right| < 1",
    "summary": "Essential goods required to sustain human life and basic daily activity. Demand remains nearly constant even under substantial price swings (steep, inelastic demand curve).",
    "notes": [
      "Examples: drinking water, staple food, essential medicine.",
      "Luxury goods have elastic demand (|E_d| > 1) and drop sharply when prices rise."
    ]
  },
  "rs1-089": {
    "spoilerTerm": true,
    "title": "Cylindroid (Elliptic Cylinder)",
    "formula": "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\quad a \\neq b",
    "summary": "A cylindrical surface generated by translating a line parallel to a fixed axis along an elliptical directrix—producing an elliptical right cross-section.",
    "notes": [
      "When a = b, it reduces to a standard right circular cylinder.",
      "Do not confuse with an ellipsoid, which is bounded/closed in all three directions."
    ]
  },
  "rs1-090": {
    "spoilerTerm": true,
    "title": "Market Structures (Monopsony)",
    "formula": "\\text{Monopoly (1 seller)} \\;\\text{ vs. }\\; \\text{Monopsony (1 buyer)}",
    "summary": "A market dominated by a single buyer facing many sellers with no close alternative outlets, giving the lone buyer strong price-setting power.",
    "notes": [
      "Suffix guide: \"-poly\" = sellers, \"-psony\" = buyers.",
      "Prefix guide: \"mono-\" = one, \"du-\" = two, \"oligo-\" = a few."
    ]
  },
  "rs1-091": {
    "spoilerTerm": true,
    "title": "Electrostatics in Dielectric Materials",
    "formula": "\\sigma_{\\text{dielectric}} \\approx 0 \\implies \\text{No free charge drift}",
    "summary": "Dielectrics (insulators like glass, rubber, plastics) lack free conduction electrons. Any excess charge placed on a dielectric stays localized in the exact region where it was deposited.",
    "notes": [
      "In contrast, charge placed on a conductor spreads rapidly over its outer surface.",
      "Inside an electric field, dielectrics polarize locally rather than conducting current."
    ]
  },
  "rs1-092": {
    "spoilerTerm": true,
    "title": "Properties of Magnetic Field Lines",
    "formula": "\\nabla \\cdot \\vec{B} = 0 \\implies \\text{Closed loops, zero intersections}",
    "summary": "Magnetic field lines form continuous closed loops (no magnetic monopoles), crowd closer where field strength B is greater, and NEVER cross each other because the field vector at any point is unique.",
    "notes": [
      "Outside a magnet, lines run N → S; inside the magnet, they close S → N.",
      "Crossing lines would imply two conflicting B directions at the same point—impossible."
    ]
  },
  "rs1-093": {
    "spoilerTerm": true,
    "title": "Magnetic Flux Density — Tesla (T)",
    "formula": "B = \\frac{\\Phi}{A} \\implies 1\\text{ T} = 1\\text{ Wb/m}^2 = 1\\text{ N/(A}\\cdot\\text{m)}",
    "summary": "The Tesla is the SI unit of magnetic flux density (also called magnetic induction B), measuring magnetic flux Φ per unit perpendicular area A.",
    "notes": [
      "Magnetic Flux Φ = Weber (Wb); Inductance L = Henry (H); Capacitance C = Farad (F).",
      "1 Tesla = 10,000 Gauss (CGS unit)."
    ]
  },
  "rs1-094": {
    "spoilerTerm": true,
    "title": "Pole Pitch in Electrical Machines",
    "formula": "Y_p = \\frac{\\text{Total Stator Slots}}{\\text{Number of Poles}} \\equiv 180^\\circ\\text{ electrical}",
    "summary": "The peripheral arc distance (or slot span) along a stator or armature circumference allocated to one magnetic pole—always spanning 180 electrical degrees.",
    "notes": [
      "Full-pitch coil span = pole pitch; short-pitch (fractional) coil span < pole pitch.",
      "Short-pitching reduces harmonics and saves end-turn copper."
    ]
  },
  "rs1-095": {
    "spoilerTerm": true,
    "title": "Large Polygon Nomenclature (Myriagon)",
    "formula": "n = 10{,}000 \\implies \\text{Myriagon},\\quad \\theta_{\\text{int}} = 179.964^\\circ",
    "summary": "Greek numerical roots name high-order polygons: hecto (100), chili (1,000), and myria (10,000). A regular myriagon is visually indistinguishable from a circle at normal scale.",
    "notes": [
      "Hectogon = 100 sides; Chiliagon = 1,000 sides; Myriagon = 10,000 sides.",
      "Octacontagon = 80 sides."
    ]
  },
  "rs1-096": {
    "spoilerTerm": true,
    "title": "Cevian of a Triangle",
    "formula": "\\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = 1 \\quad (\\text{Ceva's Theorem})",
    "summary": "Any line segment joining a vertex of a triangle to a point on the opposite side (or its extension). Medians, altitudes, and angle bisectors are all special cases of cevians.",
    "notes": [
      "Named after 17th-century Italian mathematician Giovanni Ceva.",
      "Three cevians are concurrent iff Ceva ratio product equals 1."
    ]
  },
  "rs1-097": {
    "spoilerTerm": true,
    "title": "Newtonian Force",
    "formula": "\\vec{F} = \\frac{d\\vec{p}}{dt} = m\\vec{a}",
    "summary": "A vector physical interaction capable of changing the velocity (magnitude or direction) of an object with mass—producing acceleration unless balanced by opposing forces.",
    "notes": [
      "SI unit: Newton (1 N = 1 kg·m/s²).",
      "Force is the CAUSE; acceleration is the resulting kinematic EFFECT."
    ]
  },
  "rs1-098": {
    "spoilerTerm": true,
    "title": "Initial vs. Regular Working Capital",
    "formula": "\\text{Total Capital} = \\text{Fixed Capital} + \\text{Working Capital}",
    "summary": "Initial working capital is the cash reserve required at startup to fund materials, payroll, and overhead BEFORE sales revenues begin arriving.",
    "notes": [
      "Regular working capital funds ongoing operations after steady revenue begins.",
      "Fixed capital covers long-term assets like land, buildings, and machinery."
    ]
  },
  "rs1-099": {
    "spoilerTerm": true,
    "title": "Translation of Coordinate Axes",
    "formula": "x = x' + h,\\quad y = y' + k",
    "summary": "Shifts the coordinate origin to a new point (h, k) while keeping the new x′ and y′ axes strictly parallel and identically directed to the original axes—commonly used to eliminate linear terms in conics.",
    "notes": [
      "Translation shifts origin with zero tilt; Rotation tilts axis angles about a fixed origin.",
      "Preserves distances, slopes, and curve orientation."
    ]
  },
  "rs1-100": {
    "spoilerTerm": true,
    "title": "Torus (Solid of Revolution)",
    "formula": "V = 2\\pi^2 R r^2,\\quad SA = 4\\pi^2 R r",
    "summary": "A ring-shaped 3D surface or solid generated by revolving a circle of minor radius r about a coplanar axis at distance R > r that does not intersect the circle.",
    "notes": [
      "Derived instantly via Pappus-Guldinus: (πr²)(2πR) = 2π²Rr².",
      "Distinction: an annulus is a flat 2D ring; a torus is a 3D donut solid."
    ]
  }
};

  function get(probId) {
    return (probId && DATA[probId]) ? DATA[probId] : null;
  }

  return { get };
})();
