(() => {
  if (!window.MeslData) return;

  const SLIDES = [
    // ==================== ALGEBRA (DAYS 1–3) ====================
    {
      id: 'alg-sig-figs',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Significant Figures Rules',
      latex: String.raw`\text{Non-zero \& Sandwiched } 0 \;\checkmark \quad|\quad \text{Leading } 0 \;\times \quad|\quad \text{Trailing } 0 \text{ (after decimal)} \;\checkmark`,
      fallbackHtml: 'Non-zero &amp; sandwiched 0s count · Leading 0s never count · Trailing 0s count after decimal',
      legend: [['Leading 0', 'placeholder zeros before first non-zero digit (never significant)'], ['Trailing 0', 'zeros at the end (significant only if a decimal point is present)'], ['Sci. Notation', 'all digits in the mantissa a of a × 10ⁿ are significant']],
      trap: '14,000 has 2 significant figures (no decimal), whereas 14,000.00 has 7 significant figures because adding a decimal makes ALL trailing zeros significant.',
      intuition: 'Significant figures communicate instrument precision—leading zeros only set magnitude, while trailing zeros after a decimal verify measured digits.'
    },
    {
      id: 'alg-factoring-squares',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Difference of Squares & Perfect Square',
      latex: String.raw`x^2 - y^2 = (x + y)(x - y),\qquad (x \pm y)^2 = x^2 \pm 2xy + y^2`,
      fallbackHtml: 'x² − y² = (x + y)(x − y)',
      legend: [['x, y', 'algebraic terms or binomial expressions'], ['(x+y)(x-y)', 'conjugate binomial factors with canceling middle term']],
      trap: 'Never expand (x + y)² as x² + y²—the cross term ±2xy is mandatory, and x² + y² does NOT factor over the real numbers.',
      intuition: 'Removing a y × y corner from an x × x square leaves an L-shape that rearranges into a rectangle of sides (x + y) and (x − y).'
    },
    {
      id: 'alg-factoring-cubes',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'volume',
      title: 'Sum & Difference of Cubes',
      latex: String.raw`x^3 \pm y^3 = (x \pm y)\left(x^2 \mp xy + y^2\right)`,
      fallbackHtml: 'x³ ± y³ = (x ± y)(x² ∓ xy + y²)',
      legend: [['SOAP', 'Same sign, Opposite sign, Always Positive'], ['x² ∓ xy + y²', 'irreducible quadratic factor (no factor of 2 on xy)']],
      trap: 'There is NO 2 in front of xy in the quadratic factor (unlike a perfect square). Use SOAP: Same, Opposite, Always Positive.',
      intuition: 'Expanding (x ± y)(x² ∓ xy + y²) creates opposing x²y and xy² pairs that cancel cleanly, leaving only x³ ± y³.'
    },
    {
      id: 'alg-binomial-cube',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'volume',
      title: 'Cube of a Binomial & Trinomial Square',
      latex: String.raw`(x \pm y)^3 = x^3 \pm 3x^2y + 3xy^2 \pm y^3,\qquad (x+y+z)^2 = x^2+y^2+z^2+2(xy+yz+xz)`,
      fallbackHtml: '(x ± y)³ = x³ ± 3x²y + 3xy² ± y³',
      legend: [['1, 3, 3, 1', 'Pascal triangle row 3 coefficients'], ['2(xy+yz+xz)', 'pairwise cross-products of a squared trinomial']],
      trap: 'For (x − y)³, signs strictly alternate (+, −, +, −) because odd powers of (−y) stay negative while even powers turn positive.',
      intuition: 'A cube of side (x + y) partitions into 1 cube x³, 3 slabs x²y, 3 bars xy², and 1 corner cube y³.'
    },
    {
      id: 'alg-exponents',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Laws of Exponents',
      latex: String.raw`x^a x^b = x^{a+b},\quad \frac{x^a}{x^b} = x^{a-b},\quad (x^a)^b = x^{ab},\quad x^{a/b} = \sqrt[b]{x^a},\quad x^{-a} = \frac{1}{x^a}`,
      fallbackHtml: 'xᵃ·xᵇ = xᵃ⁺ᵇ · (xᵃ)ᵇ = xᵃᵇ · xᵃ/ᵇ = ᵇ√(xᵃ)',
      legend: [['x', 'base (x⁰ = 1 for x ≠ 0)'], ['a, b', 'exponents; fractional exponent b is the root index']],
      trap: 'Do not confuse (xᵃ)ᵇ = xᵃᵇ with xᵃ·xᵇ = xᵃ⁺ᵇ. Watch special forms: 1/0 = ∞ and 1/∞ = 0, whereas 0/0 and ∞/∞ are INDETERMINATE (never 0 or 1).',
      intuition: 'Exponents convert multiplication into addition, division into subtraction, and nested powers into multiplication.'
    },
    {
      id: 'alg-quadratic',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Quadratic Formula & Discriminant',
      latex: String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a},\qquad \Delta = b^2 - 4ac`,
      fallbackHtml: 'x = (−b ± √(b² − 4ac)) / 2a',
      legend: [['a, b, c', 'coefficients of ax² + bx + c = 0 (a ≠ 0)'], ['Δ > 0', 'two distinct real roots'], ['Δ = 0 / < 0', 'equal real roots (0) or complex conjugate roots (< 0)']],
      trap: 'Always rearrange to standard form ax² + bx + c = 0 before reading the signs of a, b, and c.',
      intuition: 'Completing the square shifts the parabola vertex to x = −b/(2a) and steps symmetrically ±√Δ/(2a) to its x-intercepts.'
    },
    {
      id: 'alg-vieta',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Sum & Product of Quadratic Roots',
      latex: String.raw`x_1 + x_2 = -\frac{b}{a},\qquad x_1 x_2 = \frac{c}{a}`,
      fallbackHtml: 'x₁ + x₂ = −b/a · x₁x₂ = c/a',
      legend: [['x₁, x₂', 'roots of ax² + bx + c = 0'], ['-b/a', 'sum of roots (remember the minus sign)'], ['c/a', 'product of roots']],
      trap: 'The sum of roots is NEGATIVE b/a, not +b/a; divide through by a first if the leading coefficient is not 1.',
      intuition: 'Expanding a(x − x₁)(x − x₂) = ax² − a(x₁ + x₂)x + a(x₁x₂) matches coefficients directly.'
    },
    {
      id: 'alg-matrix-inverse',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Matrix Cofactor, Adjoint & Inverse',
      latex: String.raw`C_{ij} = (-1)^{i+j}M_{ij},\qquad \operatorname{adj}(A) = C^T,\qquad A^{-1} = \frac{\operatorname{adj}(A)}{|A|}`,
      fallbackHtml: 'Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ · adj(A) = Cᵀ · A⁻¹ = adj(A)/|A|',
      legend: [['Mᵢⱼ', 'minor determinant after deleting row i and column j'], ['Cᵀ', 'transpose of the cofactor matrix (classical adjoint)'], ['|A|', 'determinant of A (must be non-zero for A⁻¹ to exist)']],
      trap: 'Do NOT forget to transpose the cofactor matrix C when forming adj(A), and remember |A| = 0 whenever a row/column is all zeros or duplicated.',
      intuition: 'Multiplying A by its transposed cofactor matrix sums each row against its own cofactors to yield |A| along the diagonal and 0 off-diagonal.'
    },
    {
      id: 'alg-complex-polar',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: 'Complex Rectangular, Polar & Euler Form',
      latex: String.raw`Z = a + bi = r(\cos\theta + i\sin\theta) = re^{i\theta},\qquad r = \sqrt{a^2+b^2},\quad \theta = \tan^{-1}\!\left(\frac{b}{a}\right)`,
      fallbackHtml: 'Z = a + bi = r∠θ = r(cos θ + i sin θ) = r e^(iθ)',
      legend: [['a, b', 'real and imaginary components (i = √−1)'], ['r', 'modulus (distance from origin)'], ['θ', 'argument angle (adjusted for quadrant of (a, b))']],
      trap: 'Check the quadrant of (a, b) when using tan⁻¹(b/a)—add 180° when a < 0. For division, multiply top and bottom by conjugate (c − di).',
      intuition: 'Complex numbers map directly onto the 2D Argand plane, where rectangular (a, b) and polar (r, θ) describe the exact same point.'
    },
    {
      id: 'alg-demoivre',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: "De Moivre's Power & kth Roots",
      latex: String.raw`Z^n = r^n[\cos(n\theta) + i\sin(n\theta)],\qquad Z^{1/k} = r^{1/k}\!\left[\cos\!\left(\frac{\theta + 360^\circ m}{k}\right) + i\sin\!\left(\frac{\theta + 360^\circ m}{k}\right)\right]`,
      fallbackHtml: 'Zⁿ = rⁿ[cos(nθ) + i sin(nθ)]',
      legend: [['n', 'exponent power (multiplies angle θ)'], ['k', 'root order producing k equally spaced roots'], ['m', 'root index 0, 1, ..., k − 1']],
      trap: 'A kth root ALWAYS has k distinct complex roots spaced 360°/k apart around a circle of radius r^(1/k), not just the m = 0 principal root.',
      intuition: 'Multiplying complex numbers multiplies their radii and adds their angles, so raising to power n simply scales rⁿ and rotates nθ.'
    },
    {
      id: 'alg-vector-dot',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: 'Vector Magnitude & Dot Product',
      latex: String.raw`\mathbf{A}\cdot\mathbf{B} = a_x b_x + a_y b_y + a_z b_z = |\mathbf{A}||\mathbf{B}|\cos\theta`,
      fallbackHtml: 'A·B = aₓbₓ + aᵧbᵧ + a_zb_z = |A||B| cos θ',
      legend: [['|A|', 'magnitude √(aₓ² + aᵧ² + a_z²)'], ['A·B', 'scalar dot product (0 when vectors are perpendicular)'], ['θ', 'angle between vectors A and B']],
      trap: 'The dot product returns a SCALAR, never a vector; to get a unit vector along A, divide each component by |A|.',
      intuition: 'Dot product measures how much one vector projects along the direction of another—maximized when parallel and zero at 90°.'
    },
    {
      id: 'alg-vector-cross',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Vector Cross Product',
      latex: String.raw`\mathbf{A}\times\mathbf{B} = \begin{vmatrix}\mathbf{i} & \mathbf{j} & \mathbf{k} \\ a_x & a_y & a_z \\ b_x & b_y & b_z\end{vmatrix},\qquad |\mathbf{A}\times\mathbf{B}| = |\mathbf{A}||\mathbf{B}|\sin\theta`,
      fallbackHtml: 'A × B = det[i,j,k; aₓ,aᵧ,a_z; bₓ,bᵧ,b_z]',
      legend: [['A × B', 'vector perpendicular to both A and B (right-hand rule)'], ['|A × B|', 'area of the parallelogram spanned by A and B']],
      trap: 'Cross product is anti-commutative: B × A = −(A × B), and the j-component carries a minus sign in cofactor expansion.',
      intuition: 'Produces a normal vector perpendicular to the plane of A and B whose magnitude equals the spanned parallelogram area.'
    },
    {
      id: 'alg-rate-avg',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Distance-Rate & Average Velocity',
      latex: String.raw`S = vt,\qquad v_{\text{ave}} = \frac{S_1 + S_2}{t_1 + t_2} = \frac{S_1 + S_2}{\frac{S_1}{v_1} + \frac{S_2}{v_2}}`,
      fallbackHtml: 'v_ave = (S₁ + S₂) / (t₁ + t₂)',
      legend: [['S₁, S₂', 'segment distances traveled'], ['v₁, v₂', 'constant speeds on each segment'], ['v_ave', 'total distance divided by total elapsed time']],
      trap: 'Average velocity is NEVER (v₁ + v₂)/2 for equal distances—it is the harmonic mean 2v₁v₂/(v₁ + v₂) because more time is spent at the slower speed.',
      intuition: 'Time weights each segment: divide total distance by the sum of individual segment times.'
    },
    {
      id: 'alg-work-rate',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Combined Work & Reservoir Pipe Rates',
      latex: String.raw`t\!\left(\frac{A}{t_1} + \frac{B}{t_2}\right) = 1,\qquad \frac{1}{A} + \frac{1}{B} = \frac{1}{T},\qquad t_{\text{seq}} = t_1 + t_2`,
      fallbackHtml: '1/A + 1/B = 1/T',
      legend: [['1/A, 1/B', 'individual work rate per unit time'], ['T', 'total time to finish 1 complete job together'], ['Outlet pipe', 'subtract (−1/B) for draining/opposing rates']],
      trap: 'Never add times directly (A + B)—add RATES (1/A + 1/B). For draining outlet pipes, use a minus sign.',
      intuition: 'Each worker or inlet pipe contributes a fraction 1/t of the job every hour; rates add linearly until total work equals 1.'
    },
    {
      id: 'alg-mixture',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'volume',
      title: 'Mixture Concentration Balance',
      latex: String.raw`m_1(\%x_1) \pm m_2(\%x_2) = (m_1 \pm m_2)(\%x_3)`,
      fallbackHtml: 'm₁(%x₁) ± m₂(%x₂) = (m₁ ± m₂)(%x₃)',
      legend: [['m₁, m₂', 'mass or volume of each component'], ['%x₁, %x₂', 'concentration of tracked substance in each stream'], ['%x₃', 'resulting mixture concentration']],
      trap: 'When pure water is evaporated from a salt (NaCl) solution, use minus (−) with 100% water removed and 0% salt removed.',
      intuition: 'Mass conservation of the solute: total pure solute before mixing/evaporation must equal pure solute afterward.'
    },
    {
      id: 'alg-clock',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: 'Clock Hand Angular Formula',
      latex: String.raw`t = \frac{2}{11}\left(\angle_{\text{ref}} \pm \theta\right),\qquad \angle_{\text{ref}} = 30^\circ H`,
      fallbackHtml: 't = (2/11)(∠ref ± θ)',
      legend: [['t', 'minutes past hour H'], ['∠ref', 'hour-hand starting angle (30° per hour mark)'], ['θ', 'target angle between hands (0° together, 90° perp., 180° opposite)']],
      trap: 'Use + when the minute hand is AHEAD of the hour hand and − when BEHIND. Minute hand moves 12× faster than hour hand (6°/min vs 0.5°/min).',
      intuition: 'The minute hand gains 5.5° (11/2 degrees) per minute on the hour hand, so closing angle Δ takes 2/11 minutes per degree.'
    },
    {
      id: 'alg-variation',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Direct, Inverse & Joint Variation',
      latex: String.raw`x = ky \;\text{ (Direct)},\qquad x = \frac{k}{y} \;\text{ (Inverse)},\qquad x = k\frac{y}{z^2} \;\text{ (Joint)}`,
      fallbackHtml: 'Direct: x = ky · Inverse: x = k/y · Joint: x = k(y/z²)',
      legend: [['k', 'constant of proportionality solved from initial state'], ['Direct', 'constant ratio x/y = k'], ['Inverse', 'constant product xy = k']],
      trap: 'Always equate k between State 1 and State 2 (e.g., x₁z₁²/y₁ = x₂z₂²/y₂) so units cancel cleanly.',
      intuition: 'Direct variables scale together in ratio; inverse variables trade off with constant product.'
    },
    {
      id: 'alg-binomial-thm',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Binomial Theorem & rth Term',
      latex: String.raw`(x + y)^n = \sum_{r=0}^{n} \binom{n}{r} x^{n-r} y^r,\qquad T_{r+1} = {}_nC_r\, x^{n-r} y^r`,
      fallbackHtml: '(x + y)ⁿ = Σ C(n,r) xⁿ⁻ʳ yʳ',
      legend: [['n', 'positive integer exponent (produces n + 1 terms)'], ['r', '0-based index (the kth term uses r = k − 1)'], ['C(n,r)', 'binomial coefficient n! / [r!(n−r)!]']],
      trap: 'The 5th term uses r = 4 (not r = 5) because indexing starts at r = 0. Watch negative signs inside y when expanding (x − y)ⁿ.',
      intuition: 'Each term picks y from r of the n factors and x from the remaining n − r factors in C(n, r) distinct ways.'
    },
    {
      id: 'alg-partial-fractions',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Partial Fraction Decomposition (4 Cases)',
      latex: String.raw`\frac{A}{ax+b}\;\text{ (Linear)},\quad \frac{A}{u}+\frac{B}{u^2}\;\text{ (Repeated)},\quad \frac{Bx+C}{ax^2+bx+c}\;\text{ (Quadratic)}`,
      fallbackHtml: 'Linear: A/(ax+b) · Repeated: A/u + B/u² · Quadratic: (Bx+C)/(ax²+bx+c)',
      legend: [['Case 1 & 2', 'distinct linear factors vs. repeated linear powers u, u², ..., uᵏ'], ['Case 3 & 4', 'irreducible quadratic numerator Bx + C (and repeated powers)']],
      trap: 'Numerator degree MUST be strictly less than denominator degree first—if not, perform polynomial long division before decomposing.',
      intuition: 'Splits complex rational fractions into elementary terms whose integrals reduce immediately to logarithms and arctangents.'
    },

    // ==================== PROBABILITY & STATISTICS (DAYS 3–4) ====================
    {
      id: 'stat-perm',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Permutations (Order Matters)',
      latex: String.raw`{}_nP_r = \frac{n!}{(n - r)!}`,
      fallbackHtml: 'ₙPᵣ = n! / (n − r)!',
      legend: [['n', 'total distinct objects available (0! = 1)'], ['r', 'number of objects arranged in sequence']],
      trap: 'Use permutations whenever arrangement/order changes the outcome (codes, rankings, seating).',
      intuition: 'First slot has n choices, second has n − 1, down to n − r + 1—multiplying r consecutive descending integers.'
    },
    {
      id: 'stat-perm-alike',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Identical-Object & Circular Permutations',
      latex: String.raw`P_{\text{alike}} = \frac{n!}{s!\,t!\,u!},\qquad P_{\text{circle}} = (n - 1)!`,
      fallbackHtml: 'P_alike = n!/(s!t!u!) · P_circle = (n − 1)!',
      legend: [['s, t, u', 'counts of each repeating identical group'], ['(n−1)!', 'distinct arrangements around a round table (fixing 1 reference seat)']],
      trap: 'Circular permutations divide n! by n rotations → (n − 1)!; for a flippable key ring/bracelet, divide by 2 again: (n − 1)!/2.',
      intuition: 'Dividing by repeat factorials or rotational symmetry counts collapses indistinguishable arrangements into one.'
    },
    {
      id: 'stat-comb',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Combinations (Order Ignored)',
      latex: String.raw`{}_nC_r = \frac{n!}{r!(n - r)!}`,
      fallbackHtml: 'ₙCᵣ = n! / [r!(n − r)!]',
      legend: [['n', 'total distinct objects in pool'], ['r', 'subset size chosen without regard to order']],
      trap: 'Combinations are always smaller than permutations by factor r! because ABC, BCA, CAB count as 1 single group.',
      intuition: 'Counts the number of unordered committees or hands of size r from n items.'
    },
    {
      id: 'stat-prob-total',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'area',
      title: 'Laws of Probability & Expectation',
      latex: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B),\qquad P(E) = 1 - P(\text{not } E),\qquad E = P \cdot \text{Value}`,
      fallbackHtml: 'P(A∪B) = P(A) + P(B) − P(A∩B)',
      legend: [['Mutually exclusive', 'P(A ∩ B) = 0, so probabilities simply add'], ['Independent', 'P(A ∩ B) = P(A)·P(B)'], ['Expectation', 'expected payoff = probability × prize/value']],
      trap: 'For "at least one" problems, computing 1 − P(none) is almost always faster and less error-prone than summing cases.',
      intuition: 'Subtracting the overlap P(A ∩ B) prevents double-counting outcomes shared by both A and B.'
    },
    {
      id: 'stat-binomial-dist',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'area',
      title: 'Binomial Probability Distribution',
      latex: String.raw`P(r) = {}_nC_r\, p^r q^{n-r},\qquad q = 1 - p`,
      fallbackHtml: 'P(r) = ₙCᵣ · pʳ · qⁿ⁻ʳ',
      legend: [['n', 'total independent Bernoulli trials'], ['r', 'exact number of successes'], ['p, q', 'single-trial probability of success (p) and failure (q = 1 − p)']],
      trap: '"At least r" requires summing P(r) + P(r+1) + ... + P(n) (or subtracting the lower tail from 1).',
      intuition: 'Each specific sequence of r successes and n−r failures has probability pʳqⁿ⁻ʳ, and there are C(n, r) such sequences.'
    },
    {
      id: 'stat-mean-rms',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Arithmetic Mean & Root Mean Square',
      latex: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,\qquad \text{RMS} = \sqrt{\frac{1}{n}\sum_{i=1}^{n} x_i^2}`,
      fallbackHtml: 'x̄ = (Σxᵢ)/n · RMS = √[(Σxᵢ²)/n]',
      legend: [['x̄', 'arithmetic mean (center of mass of data)'], ['RMS', 'quadratic mean (Square → Mean → Root)'], ['n', 'number of observations']],
      trap: 'Do NOT square the mean—square each observation FIRST, take the mean of squares, then take the square root.',
      intuition: 'Mean balances signed deviations to zero; RMS measures effective energy/magnitude regardless of sign.'
    },
    {
      id: 'stat-sd-var',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Standard Deviation & Variance',
      latex: String.raw`\sigma = \sqrt{\frac{\sum(\bar{x}-x_i)^2}{n}},\qquad s = \sqrt{\frac{\sum(\bar{x}-x_i)^2}{n - 1}},\qquad \text{Var} = s^2`,
      fallbackHtml: 'σ = √[Σ(x̄−xᵢ)² / n] · s = √[Σ(x̄−xᵢ)² / (n−1)]',
      legend: [['σ (xσₙ)', 'population standard deviation (divide by n)'], ['s (xσₙ₋₁)', 'sample standard deviation (divide by n − 1)'], ['Variance', 'square of standard deviation (s² or σ²)']],
      trap: 'Check carefully whether the problem asks for population SD (÷ n) or sample SD (÷ n − 1); on Canon F-789SGA, Apps 5 3 is xσₙ and Apps 5 4 is xσₙ₋₁.',
      intuition: 'Measures the typical spread of data points around the mean x̄.'
    },
    {
      id: 'stat-venn3',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'area',
      title: '3-Set Venn Inclusion-Exclusion',
      latex: String.raw`n(A\cup B\cup C) = n(A)+n(B)+n(C) - n(A\cap B) - n(B\cap C) - n(A\cap C) + n(A\cap B\cap C)`,
      fallbackHtml: 'n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C)',
      legend: [['n(A), n(B), n(C)', 'counts in each individual circle'], ['n(A∩B∩C)', 'triple overlap added back once at the end']],
      trap: 'Notice the alternating signs (+ singles, − pairs, + triple). Remember to check whether "neither/none" exists outside the union.',
      intuition: 'Subtracting pairwise overlaps removes the center triple region 3 times after adding it 3 times, so +n(A∩B∩C) restores it once.'
    },

    // ==================== PROGRESSIONS (DAY 5) ====================
    {
      id: 'prog-ap',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Arithmetic Progression (AP)',
      latex: String.raw`L = a + (n - 1)d,\qquad S = \frac{n}{2}\left[2a + (n - 1)d\right] = \frac{n}{2}(a + L)`,
      fallbackHtml: 'L = a + (n−1)d · S = (n/2)(a + L)',
      legend: [['a, L', 'first term and nth (last) term'], ['d', 'common difference a₂ − a₁ (+ increasing, − decreasing)'], ['S', 'sum of the first n terms']],
      trap: 'There are (n − 1) gaps between the 1st and nth term, not n gaps.',
      intuition: 'Pairing first + last, second + second-to-last yields n/2 identical pairs each summing to (a + L).'
    },
    {
      id: 'prog-gp',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Geometric Progression (GP)',
      latex: String.raw`L = ar^{n-1},\qquad S = \frac{a(1 - r^n)}{1 - r} = \frac{a - rL}{1 - r}`,
      fallbackHtml: 'L = arⁿ⁻¹ · S = a(1 − rⁿ)/(1 − r)',
      legend: [['a, L', 'first term and nth term'], ['r', 'common ratio a₂ / a₁'], ['S', 'finite sum of n terms (r ≠ 1)']],
      trap: 'When r > 1, flipping both signs to a(rⁿ − 1)/(r − 1) avoids double negatives.',
      intuition: 'Multiplying S by r shifts every term by one slot so S − rS telescopes down to a − arⁿ.'
    },
    {
      id: 'prog-gp-inf',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'area',
      title: 'Infinite Geometric Series & Harmonic Progression',
      latex: String.raw`S_\infty = \frac{a}{1 - r}\;\;(|r| < 1),\qquad \text{HP: } \frac{1}{a},\,\frac{1}{a+d},\,\frac{1}{a+2d},\dots`,
      fallbackHtml: 'S∞ = a / (1 − r) for |r| < 1',
      legend: [['|r| < 1', 'convergence requirement so rⁿ → 0 as n → ∞'], ['HP', 'sequence whose reciprocals form an Arithmetic Progression']],
      trap: 'Never use S∞ if |r| ≥ 1 (series diverges). For Harmonic Progression, invert to AP, solve for the nth AP term, then invert back.',
      intuition: 'Each subsequent step shrinks geometrically, approaching a finite limit a/(1 − r) (classic bouncing-ball total distance).'
    },
    {
      id: 'prog-means',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Arithmetic, Geometric & Harmonic Means',
      latex: String.raw`\text{AM} = \frac{a + b}{2},\qquad \text{GM} = \sqrt{ab},\qquad \text{HM} = \frac{2ab}{a + b},\qquad \text{GM}^2 = \text{AM}\cdot\text{HM}`,
      fallbackHtml: 'AM = (a+b)/2 · GM = √(ab) · HM = 2ab/(a+b)',
      legend: [['AM, GM, HM', 'middle term between a and b in AP, GP, and HP'], ['AM ≥ GM ≥ HM', 'always holds for positive a, b']],
      trap: 'GM² = AM × HM is a fast board-exam shortcut whenever two of the three means are given.',
      intuition: 'AM averages additively, GM averages multiplicatively, and HM averages reciprocals (rates/speeds).'
    },

    // ==================== TRIGONOMETRY & LOGARITHMS (DAY 5) ====================
    {
      id: 'trig-angles',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Angle Units & Classification',
      latex: String.raw`1\text{ rev} = 2\pi\text{ rad} = 360^\circ = 400\text{ grad} = 6400\text{ mils}`,
      fallbackHtml: '1 rev = 2π rad = 360° = 400 grad = 6400 mils',
      legend: [['90° = 100 grad', 'π/2 radians (right angle)'], ['Complementary', 'two angles summing to 90°'], ['Supplementary', 'two angles summing to 180°']],
      trap: '1° = 60′ (minutes) and 1′ = 60″ (seconds); do not confuse angular mil (1/6400 rev) with linear mil (0.001 in).',
      intuition: 'All angle systems partition the exact same full revolution into different convenient tick counts.'
    },
    {
      id: 'trig-right',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Right Triangle Trig Functions',
      latex: String.raw`\sin A = \frac{a}{c},\quad \cos A = \frac{b}{c},\quad \tan A = \frac{a}{b},\qquad \csc A = \frac{c}{a},\quad \sec A = \frac{c}{b},\quad \cot A = \frac{b}{a}`,
      fallbackHtml: 'sin A = a/c · cos A = b/c · tan A = a/b',
      legend: [['a', 'side opposite angle A'], ['b', 'side adjacent to angle A'], ['c', 'hypotenuse opposite the 90° angle']],
      trap: 'Elevation is measured UP from horizontal; Depression is measured DOWN from horizontal (both equal by alternate interior angles).',
      intuition: 'SOH-CAH-TOA locks every angle of a right triangle to fixed ratios of its three side lengths.'
    },
    {
      id: 'trig-log-laws',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'length',
      title: 'Logarithm Properties & Change of Base',
      latex: String.raw`\log(xy) = \log x + \log y,\quad \log\!\left(\frac{x}{y}\right) = \log x - \log y,\quad \log x^n = n\log x,\quad \log_b x = \frac{\ln x}{\ln b}`,
      fallbackHtml: 'log(xy) = log x + log y · log_b(x) = ln x / ln b',
      legend: [['log_a x = y', 'equivalent exponential form x = aʸ'], ['log_b b = 1', 'log_b 1 = 0 · antilog(x) = 10ˣ']],
      trap: 'log(x + y) does NOT equal log x + log y; products split into sums, not sums into sums.',
      intuition: 'A logarithm is simply the inverse of exponentiation—asking "to what power must base b be raised to obtain x?"'
    },
    {
      id: 'trig-exp-decay',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'length',
      title: 'Exponential Growth, Decay & Half-Life',
      latex: String.raw`x = x_0 e^{kt},\qquad t_{1/2} = \frac{\ln(1/2)}{k} = -\frac{\ln 2}{k}`,
      fallbackHtml: 'x = x₀ e^(kt) · half-life: x = x₀/2',
      legend: [['x₀', 'initial amount at t = 0'], ['k', 'growth (k > 0) or decay (k < 0) rate constant'], ['t₁/₂', 'half-life time when x = x₀ / 2']],
      trap: 'Growth gives positive k; radioactive decay gives negative k. On Canon F-789SGA, STAT MODE 3 → 5 (e EXP) solves this without finding k.',
      intuition: 'Quantity changes at a rate proportional to its current amount, producing constant percentage change per equal time interval.'
    },
    {
      id: 'trig-sine-law',
      subject: 'math', topics: ['trigonometry', 'triangles'], category: '2d', measure: 'length',
      title: 'Law of Sines (Oblique Triangle)',
      latex: String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R,\qquad A + B + C = 180^\circ`,
      fallbackHtml: 'a / sin A = b / sin B = c / sin C',
      legend: [['a, b, c', 'side lengths opposite angles A, B, C'], ['R', 'circumradius of the triangle']],
      trap: 'Never use Law of Sines to find the largest angle first (sin⁻¹ cannot return obtuse angles > 90°); use Law of Cosines for SSS or SAS.',
      intuition: 'Every side of a triangle scales in exact proportion to the sine of its opposite angle.'
    },
    {
      id: 'trig-cosine-law',
      subject: 'math', topics: ['trigonometry', 'triangles'], category: '2d', measure: 'length',
      title: 'Law of Cosines (Oblique Triangle)',
      latex: String.raw`c^2 = a^2 + b^2 - 2ab\cos C`,
      fallbackHtml: 'c² = a² + b² − 2ab cos C',
      legend: [['a, b', 'two known sides enclosing angle C'], ['c', 'side opposite angle C']],
      trap: 'The maximum angle is always opposite the longest side and minimum angle opposite the shortest side; cos C is negative for obtuse C (> 90°).',
      intuition: 'Generalizes the Pythagorean theorem to any oblique triangle by subtracting the cosine correction term 2ab cos C.'
    },
    {
      id: 'trig-pyth-ident',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Pythagorean & Cofunction Identities',
      latex: String.raw`\sin^2\theta + \cos^2\theta = 1,\qquad 1 + \tan^2\theta = \sec^2\theta,\qquad 1 + \cot^2\theta = \csc^2\theta`,
      fallbackHtml: 'sin²θ + cos²θ = 1 · 1 + tan²θ = sec²θ · 1 + cot²θ = csc²θ',
      legend: [['Cofunctions', 'sin θ = cos(90°−θ), tan θ = cot(90°−θ)'], ['Reciprocals', 'csc = 1/sin, sec = 1/cos, cot = 1/tan']],
      trap: 'Dividing sin²θ + cos²θ = 1 by cos²θ gives 1 + tan²θ = sec²θ; dividing by sin²θ gives 1 + cot²θ = csc²θ.',
      intuition: 'Every point (cos θ, sin θ) lies on the unit circle x² + y² = 1, directly yielding all three Pythagorean identities.'
    },
    {
      id: 'trig-sum-double',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Sum/Difference & Double-Angle Identities',
      latex: String.raw`\sin(x\pm y)=\sin x\cos y\pm\cos x\sin y,\quad \cos(x\pm y)=\cos x\cos y\mp\sin x\sin y,\quad \sin 2x=2\sin x\cos x`,
      fallbackHtml: 'sin(x±y) = sin x cos y ± cos x sin y · cos 2x = cos²x − sin²x',
      legend: [['cos(2x)', 'cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x'], ['tan(2x)', '2 tan x / (1 − tan²x)']],
      trap: 'Cosine flips the sign inside: cos(x + y) has a MINUS between terms, while sine keeps the same sign.',
      intuition: 'Setting y = x inside the addition formulas immediately derives all double-angle identities.'
    },

    // ==================== DAY 6 GEOMETRY ADDITIONS ====================
    {
      id: 'polygon-diagonals',
      subject: 'math', topics: ['polygons'], category: '2d', measure: 'length',
      title: 'Diagonals of an n-Sided Polygon',
      latex: String.raw`D = \frac{n(n - 3)}{2}`,
      fallbackHtml: 'D = n(n − 3) / 2',
      legend: [['n', 'number of polygon sides/vertices'], ['D', 'total interior diagonals connecting non-adjacent vertices']],
      trap: 'Each vertex connects to (n − 3) others (excluding itself and 2 neighbors); do not forget to divide by 2 to avoid double-counting.',
      intuition: 'Counting all vertex-to-vertex chords except perimeter edges gives n(n − 3)/2 unique diagonals.'
    },
    {
      id: 'truncated-tri-prism',
      subject: 'math', topics: ['prisms-cylinders'], category: '2d', measure: 'volume',
      title: 'Volume of a Truncated Triangular Prism',
      latex: String.raw`V = A\left(\frac{h_1 + h_2 + h_3}{3}\right)`,
      fallbackHtml: 'V = A · (h₁ + h₂ + h₃) / 3',
      legend: [['A', 'area of the right cross-sectional base'], ['h₁, h₂, h₃', 'three parallel lateral edge lengths']],
      trap: 'A MUST be the right cross-sectional area perpendicular to the edges h₁, h₂, h₃—not the slanted top cut face.',
      intuition: 'General prism rule: Volume equals right cross-section area multiplied by the arithmetic mean of the lateral edges.'
    },
    {
      id: 'truncated-cylinder',
      subject: 'math', topics: ['prisms-cylinders'], category: '2d', measure: 'volume',
      title: 'Volume of a Truncated Circular Cylinder',
      latex: String.raw`V = \pi r^2\left(\frac{h_1 + h_2}{2}\right)`,
      fallbackHtml: 'V = πr² · (h₁ + h₂) / 2',
      legend: [['r', 'radius of the circular right cross-section'], ['h₁, h₂', 'shortest and longest generator heights']],
      trap: 'Only valid when the oblique cut is a flat plane; the average height (h₁ + h₂)/2 is the exact centerline height.',
      intuition: 'Stacking two identical truncated cylinders head-to-tail forms a full right cylinder of height h₁ + h₂, so one holds half that volume.'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== SPOILER-FREE NEO-BRUTALIST SVG DIAGRAMS ====================
  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'alg-sig-figs': (p, { wrap, mono, pill }) => wrap(
      pill(300, 96, 'Precision Digit Classification', { size: 12.5, h: 30 }) +
      `<rect x="64" y="156" width="84" height="66" rx="8" fill="${p.well}" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <rect x="164" y="156" width="196" height="66" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>
       <rect x="376" y="156" width="160" height="66" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
      mono(106, 196, '0.00', p.muted, 19) +
      mono(262, 196, '1 0 3', p.sage, 20) +
      mono(456, 196, '0 0', p.accent, 20) +
      mono(106, 248, 'Leading', p.muted, 12) +
      mono(262, 248, 'Non-zero & Sandwiched', p.sage, 12) +
      mono(456, 248, 'Trailing (decimal)', p.accent, 12) +
      pill(300, 336, 'Example value: 0.0010300 (count significant digits)', { size: 12, h: 30 })
    ),

    'alg-factoring-squares': (p, { hid, wrap, mono, math }) => wrap(
      `<rect x="150" y="76" width="240" height="240" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4"/>
       <rect x="300" y="76" width="90" height="90" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
      math(270, 344, 'x', p.stroke, 22) +
      math(130, 200, 'x', p.stroke, 22) +
      math(345, 126, 'y', p.accent, 20) +
      mono(225, 250, 'Remaining Area', p.accent, 13) +
      mono(475, 196, 'Cut y × y corner', p.muted, 12.5)
    ),

    'alg-factoring-cubes': (p, { wrap, mono, box, arrow }) => wrap(
      box(56, 166, 152, 76, 'x³  ±  y³', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 18, sub: 'Two cubes' }) +
      arrow(218, 204, 272, 204, 'k', 2.4) +
      box(282, 166, 108, 76, 'Linear', { border: p.sage, fill: p.sageSoft, color: p.sage, sub: '2 terms' }) +
      mono(408, 210, '×', p.stroke, 22) +
      box(426, 166, 122, 76, 'Quadratic', { sub: '3 terms' }) +
      mono(300, 326, 'Sign pattern mnemonic: S · O · A · P', p.muted, 13)
    ),

    'alg-binomial-cube': (p, { wrap, mono, box }) => wrap(
      `<polygon points="180,132 340,132 412,86 252,86" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2"/>
       <polygon points="180,132 340,132 340,292 180,292" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <polygon points="340,132 412,86 412,246 340,292" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2"/>
       <line x1="286" y1="132" x2="286" y2="292" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="5 4"/>
       <line x1="180" y1="238" x2="340" y2="238" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
      mono(232, 318, 'x', p.stroke, 15) + mono(314, 318, 'y', p.accent, 15) +
      mono(158, 190, 'x', p.stroke, 15) + mono(158, 268, 'y', p.accent, 15) +
      box(442, 164, 122, 74, 'Pascal Row 3', { sub: '1 · 3 · 3 · 1', border: p.accent, color: p.accent })
    ),

    'alg-exponents': (p, { wrap, mono, box, arrow }) => wrap(
      box(64, 108, 146, 68, 'Base  x', { fill: p.well, size: 16 }) +
      arrow(218, 142, 268, 142, 'a', 2.2) +
      box(276, 108, 260, 68, 'Exponent Rules', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Product · Quotient · Power · Root' }) +
      box(64, 240, 146, 66, 'a, b', { sub: 'Powers' }) +
      box(228, 240, 146, 66, 'a / b', { sub: 'Root index b' }) +
      box(392, 240, 146, 66, '−a', { sub: 'Reciprocal' }) +
      mono(300, 362, 'Same base x required to combine exponents', p.muted, 12.5)
    ),

    'alg-quadratic': (p, { wrap, axes, curve, mono, pill }) => {
      const sx = x => 300 + x * 72, sy = y => 264 - y * 36;
      return wrap(
        axes(300, 264, 82, 518, 66, 344) +
        curve(x => [x, x * x - 2.25], -2.2, 2.2, 50, sx, sy, p.accent, 2.8) +
        `<line x1="300" y1="86" x2="300" y2="344" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="6 5"/>
         <circle cx="${sx(-1.5)}" cy="264" r="6" fill="${p.accent}"/>
         <circle cx="${sx(1.5)}" cy="264" r="6" fill="${p.accent}"/>` +
        mono(sx(-1.5), 290, 'x₁', p.accent, 15) +
        mono(sx(1.5), 290, 'x₂', p.accent, 15) +
        mono(300, 368, 'Axis of symmetry · Discriminant Δ sets root type', p.muted, 12) +
        pill(448, 92, 'ax² + bx + c = 0', { fill: p.surface, border: p.grid, color: p.stroke, size: 12, h: 28 })
      );
    },

    'alg-vieta': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 260 + x * 68, sy = y => 256 - y * 34;
      return wrap(
        axes(260, 256, 82, 518, 72, 340) +
        curve(x => [x, (x + 1) * (x - 2.4)], -1.8, 3.2, 50, sx, sy, p.sage, 2.8) +
        `<circle cx="${sx(-1)}" cy="256" r="6" fill="${p.accent}"/>
         <circle cx="${sx(2.4)}" cy="256" r="6" fill="${p.accent}"/>
         <circle cx="${sx(0.7)}" cy="256" r="5" fill="${p.sage}"/>` +
        mono(sx(-1), 284, 'x₁', p.accent, 15) +
        mono(sx(2.4), 284, 'x₂', p.accent, 15) +
        mono(sx(0.7), 236, 'midpoint', p.sage, 12) +
        mono(300, 370, 'Roots x₁, x₂ linked directly to coefficients a, b, c', p.muted, 12.5)
      );
    },

    'alg-matrix-inverse': (p, { wrap, mono, box, arrow }) => wrap(
      `<rect x="64" y="106" width="168" height="168" rx="10" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
      [['+', '−', '+'], ['−', '+', '−'], ['+', '−', '+']].map((row, r) =>
        row.map((s, c) => mono(100 + c * 48, 150 + r * 48, s, s === '+' ? p.sage : p.accent, 20)).join('')
      ).join('') +
      mono(148, 304, 'Cofactor Sign Grid', p.muted, 12) +
      arrow(248, 190, 302, 190, 'k', 2.4) +
      box(316, 114, 212, 66, 'Cofactor Matrix C', { border: p.sage, fill: p.sageSoft, color: p.sage, sub: 'Signed 2×2 minors' }) +
      arrow(422, 186, 422, 224, 'a', 2.2) +
      box(316, 232, 212, 66, 'Transpose → Adjoint', { border: p.accent, fill: p.accentSoft, color: p.accent, sub: 'Scale by 1 / |A|' })
    ),

    'alg-complex-polar': (p, { wrap, axes, mono, math }) => wrap(
      axes(148, 312, 86, 514, 72, 354, 'Re', 'Im') +
      `<line x1="148" y1="312" x2="412" y2="128" stroke="${p.accent}" stroke-width="3"/>
       <line x1="412" y1="128" x2="412" y2="312" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 5"/>
       <line x1="148" y1="312" x2="412" y2="312" stroke="${p.stroke}" stroke-width="2.6"/>
       <path d="M 222,312 A 74,74 0 0 0 208,270" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>
       <circle cx="412" cy="128" r="6" fill="${p.accent}"/>` +
      math(268, 202, 'r', p.accent, 22) +
      math(280, 338, 'a', p.stroke, 20) +
      math(432, 226, 'b', p.sage, 20) +
      math(236, 294, '&theta;', p.ochre, 20) +
      mono(432, 118, 'Z(a, b)', p.accent, 13.5, 'start')
    ),

    'alg-demoivre': (p, { wrap, axes, mono }) => {
      const cx = 300, cy = 208, R = 114;
      let spokes = '';
      for (let m = 0; m < 4; m++) {
        const a = (25 + m * 90) * Math.PI / 180;
        const x = cx + R * Math.cos(a), y = cy - R * Math.sin(a);
        spokes += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${m === 0 ? p.accent : p.sage}" stroke-width="${m === 0 ? 2.8 : 2}"/>
                   <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${m === 0 ? p.accent : p.sage}"/>`;
      }
      return wrap(
        axes(cx, cy, 110, 490, 68, 348, 'Re', 'Im') +
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
        spokes +
        mono(300, 376, 'k equally spaced roots around circle of radius r^(1/k)', p.muted, 12)
      );
    },

    'alg-vector-dot': (p, { wrap, arrow, math, mono }) => wrap(
      `<line x1="120" y1="286" x2="480" y2="286" stroke="${p.stroke}" stroke-width="3"/>` +
      arrow(120, 286, 466, 286, 'k', 3) +
      arrow(120, 286, 362, 118, 'a', 3) +
      `<line x1="362" y1="118" x2="362" y2="286" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
       <line x1="120" y1="286" x2="362" y2="286" stroke="${p.sage}" stroke-width="4"/>
       <path d="M 196,286 A 76,76 0 0 0 182,243" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>` +
      math(224, 186, 'A', p.accent, 22) +
      math(450, 314, 'B', p.stroke, 22) +
      math(212, 266, '&theta;', p.ochre, 20) +
      mono(241, 314, 'projection along B', p.sage, 12.5)
    ),

    'alg-vector-cross': (p, { hid, wrap, arrow, math, mono }) => wrap(
      `<polygon points="154,296 364,296 448,214 238,214" fill="url(#${hid})" stroke="${p.muted}" stroke-width="1.6"/>` +
      arrow(154, 296, 360, 296, 'k', 2.8) +
      arrow(154, 296, 236, 216, 's', 2.8) +
      arrow(154, 296, 154, 98, 'a', 3.2) +
      `<polyline points="154,278 172,278 172,296" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>` +
      math(264, 322, 'A', p.stroke, 21) +
      math(182, 244, 'B', p.sage, 21) +
      mono(170, 114, 'Normal (A × B)', p.accent, 13.5, 'start') +
      mono(302, 262, 'Spanned Area', p.accent, 12.5)
    ),

    'alg-rate-avg': (p, { wrap, arrow, mono, box }) => wrap(
      `<line x1="68" y1="210" x2="532" y2="210" stroke="${p.stroke}" stroke-width="2.6"/>
       <circle cx="68" cy="210" r="6" fill="${p.stroke}"/>
       <circle cx="288" cy="210" r="6" fill="${p.accent}"/>
       <circle cx="532" cy="210" r="6" fill="${p.sage}"/>` +
      box(106, 118, 146, 58, 'Segment 1', { sub: 'S₁ · v₁ · t₁', border: p.accent, color: p.accent }) +
      box(336, 118, 154, 58, 'Segment 2', { sub: 'S₂ · v₂ · t₂', border: p.sage, color: p.sage }) +
      arrow(68, 252, 526, 252, 'k', 2.2) +
      mono(300, 282, 'Total Distance S_T  over  Total Time t_T', p.stroke, 13)
    ),

    'alg-work-rate': (p, { wrap, arrow, box, mono }) => wrap(
      box(62, 108, 144, 62, 'Inlet A', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'rate 1 / A' }) +
      box(62, 232, 144, 62, 'Inlet B', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'rate 1 / B' }) +
      arrow(212, 139, 276, 184, 's', 2.4) +
      arrow(212, 263, 276, 218, 's', 2.4) +
      box(282, 154, 154, 92, '1 Full Job', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Time T' }) +
      arrow(440, 200, 528, 200, 'a', 2.4, true) +
      mono(486, 184, 'Outlet (−)', p.accent, 12)
    ),

    'alg-mixture': (p, { wrap, arrow, box, mono }) => wrap(
      box(52, 110, 148, 66, 'Stream 1', { sub: 'm₁ · %x₁', border: p.sage, fill: p.sageSoft, color: p.sage }) +
      box(52, 230, 148, 66, 'Stream 2', { sub: 'm₂ · %x₂', border: p.accent, fill: p.accentSoft, color: p.accent }) +
      arrow(208, 143, 304, 188, 's', 2.4) +
      arrow(208, 263, 304, 218, 'a', 2.4) +
      box(314, 158, 224, 90, 'Final Mixture', { sub: '(m₁ ± m₂) · %x₃', size: 15 }) +
      mono(300, 344, 'Solute mass conserved across mixing or evaporation', p.muted, 12)
    ),

    'alg-clock': (p, { wrap, mono, math }) => {
      const cx = 300, cy = 204, R = 126;
      let ticks = '';
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6 - Math.PI / 2;
        ticks += `<line x1="${(cx + (R - 14) * Math.cos(a)).toFixed(1)}" y1="${(cy + (R - 14) * Math.sin(a)).toFixed(1)}" x2="${(cx + (R - 4) * Math.cos(a)).toFixed(1)}" y2="${(cy + (R - 4) * Math.sin(a)).toFixed(1)}" stroke="${p.stroke}" stroke-width="${i % 3 === 0 ? 2.6 : 1.4}"/>`;
      }
      return wrap(
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        ticks +
        mono(cx, cy - R + 28, '12', p.muted, 13) + mono(cx + R - 24, cy + 5, '3', p.muted, 13) +
        `<line x1="${cx}" y1="${cy}" x2="${cx + 68}" y2="${cy + 20}" stroke="${p.stroke}" stroke-width="4.4" stroke-linecap="round"/>
         <line x1="${cx}" y1="${cy}" x2="${cx - 56}" y2="${cy + 86}" stroke="${p.accent}" stroke-width="3" stroke-linecap="round"/>
         <path d="M ${cx + 42},${cy + 12} A 44,44 0 0 1 ${cx - 24},${cy + 36}" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
         <circle cx="${cx}" cy="${cy}" r="5" fill="${p.accent}"/>` +
        math(cx + 12, cy + 58, '&theta;', p.sage, 20) +
        mono(300, 368, 'Minute hand speed = 12 × Hour hand speed (30° per hour)', p.muted, 12)
      );
    },

    'alg-variation': (p, { wrap, axes, curve, mono }) => wrap(
      axes(112, 316, 82, 514, 72, 344, 'y', 'x') +
      curve(t => [t, t * 0.9], 0, 4.2, 20, x => 112 + x * 88, y => 316 - y * 54, p.sage, 2.8) +
      curve(t => [t, 2.2 / t], 0.55, 4.3, 50, x => 112 + x * 88, y => 316 - y * 54, p.accent, 2.8) +
      mono(460, 118, 'Direct', p.sage, 14) +
      mono(460, 272, 'Inverse', p.accent, 14) +
      mono(300, 374, 'Constant proportionality factor k links states', p.muted, 12)
    ),

    'alg-binomial-thm': (p, { wrap, mono, pill }) => {
      const rows = [['1'], ['1', '1'], ['1', '2', '1'], ['1', '3', '3', '1'], ['1', '4', '6', '4', '1']];
      let out = pill(300, 82, "Pascal's Triangle Coefficients", { size: 12.5, h: 28 });
      rows.forEach((r, ri) => {
        const y = 144 + ri * 46;
        const startX = 300 - ((r.length - 1) * 58) / 2;
        r.forEach((v, ci) => {
          const x = startX + ci * 58;
          out += `<circle cx="${x}" cy="${y}" r="18" fill="${ri === 4 ? p.accentSoft : p.well}" stroke="${ri === 4 ? p.accent : p.stroke}" stroke-width="1.6"/>`
            + mono(x, y + 5, v, ri === 4 ? p.accent : p.stroke, 14);
        });
      });
      return wrap(out + mono(300, 378, 'Row n yields n + 1 terms indexed r = 0 ... n', p.muted, 12));
    },

    'alg-partial-fractions': (p, { wrap, box, arrow }) => wrap(
      box(48, 170, 152, 76, 'P(x) / Q(x)', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'deg P < deg Q' }) +
      arrow(208, 208, 258, 126, 'k', 2) +
      arrow(208, 208, 258, 208, 'k', 2) +
      arrow(208, 208, 258, 290, 'k', 2) +
      box(268, 96, 276, 56, 'Case 1: Distinct Linear', { sub: 'Constant A over (ax+b)' }) +
      box(268, 180, 276, 56, 'Case 2: Repeated Linear', { sub: 'Powers u¹, u², ..., uᵏ' }) +
      box(268, 264, 276, 56, 'Cases 3–4: Quadratic', { sub: 'Linear numerator Bx + C', border: p.sage, color: p.sage })
    ),

    'stat-perm': (p, { wrap, box, mono }) => wrap(
      box(66, 154, 108, 76, 'Pos 1', { sub: 'n ways', border: p.accent, fill: p.accentSoft, color: p.accent }) +
      box(198, 154, 108, 76, 'Pos 2', { sub: 'n − 1 ways', border: p.sage, fill: p.sageSoft, color: p.sage }) +
      mono(338, 198, '···', p.muted, 22) +
      box(370, 154, 158, 76, 'Pos r', { sub: 'n − r + 1 ways' }) +
      mono(300, 304, 'Ordered sequence: ABC ≠ ACB ≠ BAC', p.stroke, 13.5)
    ),

    'stat-perm-alike': (p, { wrap, mono }) => wrap(
      ['B', 'A', 'N', 'A', 'N', 'A'].map((ch, i) => {
        const x = 76 + i * 76;
        const col = ch === 'A' ? p.accent : ch === 'N' ? p.sage : p.stroke;
        return `<rect x="${x}" y="106" width="58" height="58" rx="8" fill="${p.well}" stroke="${col}" stroke-width="2"/>` + mono(x + 29, 142, ch, col, 18);
      }).join('') +
      `<circle cx="300" cy="276" r="56" fill="none" stroke="${p.stroke}" stroke-width="2" stroke-dasharray="5 4"/>` +
      [0, 1, 2, 3, 4].map(i => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / 5;
        return `<circle cx="${(300 + 56 * Math.cos(a)).toFixed(1)}" cy="${(276 + 56 * Math.sin(a)).toFixed(1)}" r="9" fill="${i === 0 ? p.accent : p.well}" stroke="${p.stroke}" stroke-width="1.8"/>`;
      }).join('') +
      mono(300, 366, 'Repeating tiles (top) · Fixed anchor on circle (bottom)', p.muted, 12)
    ),

    'stat-comb': (p, { wrap, box, mono, arrow }) => wrap(
      box(66, 158, 174, 84, 'Pool of n items', { sub: '{A, B, C, ...}' }) +
      arrow(250, 200, 336, 200, 's', 2.4) +
      box(346, 158, 190, 84, 'Unordered Group', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'size r (ABC = CBA)' }) +
      mono(300, 316, 'Order does NOT create a new combination', p.muted, 13)
    ),

    'stat-prob-total': (p, { wrap, txt, mono }) => wrap(
      `<circle cx="232" cy="198" r="102" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>
       <circle cx="368" cy="198" r="102" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
      txt(182, 204, 'Event A', p.accent, 15) +
      txt(418, 204, 'Event B', p.sage, 15) +
      mono(300, 204, 'A ∩ B', p.stroke, 14) +
      mono(300, 356, 'Union = A + B minus shared intersection', p.muted, 12.5)
    ),

    'stat-binomial-dist': (p, { wrap, mono }) => {
      const probs = [0.06, 0.21, 0.35, 0.26, 0.10, 0.02];
      let bars = `<line x1="74" y1="322" x2="526" y2="322" stroke="${p.stroke}" stroke-width="2.2"/>`;
      probs.forEach((v, i) => {
        const x = 104 + i * 68, bh = v * 520, y = 322 - bh;
        bars += `<rect x="${x}" y="${y.toFixed(1)}" width="48" height="${bh.toFixed(1)}" rx="6" fill="${i === 2 ? p.accentSoft : p.well}" stroke="${i === 2 ? p.accent : p.stroke}" stroke-width="1.8"/>`;
        bars += mono(x + 24, 344, `r=${i}`, p.muted, 12);
      });
      return wrap(bars + mono(300, 86, 'n independent Success (p) / Failure (q) trials', p.stroke, 13));
    },

    'stat-mean-rms': (p, { wrap, mono }) => {
      const vals = [4, 6, 8, 12];
      let bars = `<line x1="84" y1="324" x2="516" y2="324" stroke="${p.stroke}" stroke-width="2.2"/>`;
      vals.forEach((v, i) => {
        const x = 122 + i * 96, bh = v * 15, y = 324 - bh;
        bars += `<rect x="${x}" y="${y}" width="60" height="${bh}" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>`;
        bars += mono(x + 30, 346, `x${i + 1}`, p.muted, 12);
      });
      bars += `<line x1="84" y1="211" x2="516" y2="211" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 5"/>
               <line x1="84" y1="196" x2="516" y2="196" stroke="${p.accent}" stroke-width="2.4"/>`
        + mono(512, 184, 'RMS (higher weight on peaks)', p.accent, 11.5, 'end')
        + mono(512, 232, 'Arithmetic Mean x̄', p.sage, 11.5, 'end');
      return wrap(bars);
    },

    'stat-sd-var': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 300 + x * 62, sy = y => 312 - y * 200;
      return wrap(
        axes(300, 312, 74, 526, 78, 340, 'x', '') +
        curve(x => [x, Math.exp(-0.5 * x * x)], -3.1, 3.1, 70, sx, sy, p.accent, 2.8) +
        `<line x1="${sx(-1)}" y1="190" x2="${sx(-1)}" y2="312" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>
         <line x1="${sx(1)}" y1="190" x2="${sx(1)}" y2="312" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>` +
        mono(300, 336, 'x̄', p.stroke, 15) +
        mono(sx(-1), 336, '−σ', p.sage, 13) + mono(sx(1), 336, '+σ', p.sage, 13) +
        mono(300, 376, 'Dispersion (spread) around mean x̄', p.muted, 12.5)
      );
    },

    'stat-venn3': (p, { wrap, txt, mono }) => wrap(
      `<circle cx="242" cy="176" r="88" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>
       <circle cx="358" cy="176" r="88" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>
       <circle cx="300" cy="264" r="88" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
      txt(206, 154, 'A', p.accent, 18) + txt(394, 154, 'B', p.sage, 18) + txt(300, 316, 'C', p.ochre, 18) +
      mono(300, 212, 'A∩B∩C', p.stroke, 11.5)
    ),

    'prog-ap': (p, { wrap, mono }) => {
      let inner = `<line x1="76" y1="322" x2="524" y2="322" stroke="${p.stroke}" stroke-width="2.2"/>`;
      for (let i = 0; i < 5; i++) {
        const x = 110 + i * 86, bh = 54 + i * 42, y = 322 - bh;
        inner += `<rect x="${x}" y="${y}" width="54" height="${bh}" rx="6" fill="${i === 0 || i === 4 ? p.accentSoft : p.well}" stroke="${i === 0 || i === 4 ? p.accent : p.stroke}" stroke-width="1.8"/>`;
        inner += mono(x + 27, 344, i === 0 ? 'a' : i === 4 ? 'L' : `a${i + 1}`, p.stroke, 12.5);
        if (i < 4) inner += mono(x + 70, y - 10, '+d', p.sage, 12);
      }
      return wrap(inner + mono(300, 82, 'Constant additive step +d between adjacent terms', p.muted, 12.5));
    },

    'prog-gp': (p, { wrap, mono }) => {
      const hs = [18, 36, 72, 144, 224];
      let inner = `<line x1="76" y1="326" x2="524" y2="326" stroke="${p.stroke}" stroke-width="2.2"/>`;
      hs.forEach((bh, i) => {
        const x = 110 + i * 86, y = 326 - bh;
        inner += `<rect x="${x}" y="${y}" width="54" height="${bh}" rx="6" fill="${i === 4 ? p.accentSoft : p.well}" stroke="${i === 4 ? p.accent : p.stroke}" stroke-width="1.8"/>`;
        inner += mono(x + 27, 348, i === 0 ? 'a' : i === 4 ? 'L' : `a·r^${i}`, p.stroke, 11.5);
        if (i < 4) inner += mono(x + 70, y - 8, '×r', p.accent, 12);
      });
      return wrap(inner + mono(300, 80, 'Constant multiplicative ratio ×r per term', p.muted, 12.5));
    },

    'prog-gp-inf': (p, { wrap, mono }) => {
      const ws = [210, 105, 52, 26, 13];
      let x = 96, out = '';
      ws.forEach((w, i) => {
        out += `<rect x="${x}" y="148" width="${w}" height="106" fill="${i % 2 === 0 ? p.accentSoft : p.sageSoft}" stroke="${p.stroke}" stroke-width="1.8"/>`;
        if (w >= 48) out += mono(x + w / 2, 206, i === 0 ? 'a' : `ar^${i}`, p.stroke, 12.5);
        x += w;
      });
      return wrap(out + mono(300, 114, 'Shrinking geometric segments (|r| < 1)', p.stroke, 13) + mono(300, 304, 'Converges to a finite total sum S∞', p.accent, 13));
    },

    'prog-means': (p, { wrap, mono }) => wrap(
      `<line x1="88" y1="210" x2="512" y2="210" stroke="${p.stroke}" stroke-width="2.4"/>
       <circle cx="116" cy="210" r="6" fill="${p.stroke}"/>
       <circle cx="484" cy="210" r="6" fill="${p.stroke}"/>
       <circle cx="222" cy="210" r="7" fill="${p.ochre}"/>
       <circle cx="268" cy="210" r="7" fill="${p.sage}"/>
       <circle cx="300" cy="210" r="7" fill="${p.accent}"/>` +
      mono(116, 240, 'a', p.stroke, 15) + mono(484, 240, 'b', p.stroke, 15) +
      mono(210, 180, 'HM', p.ochre, 13) + mono(268, 246, 'GM', p.sage, 13) + mono(314, 180, 'AM', p.accent, 13) +
      mono(300, 336, 'For positive a ≠ b:  a < HM < GM < AM < b', p.muted, 12.5)
    ),

    'trig-angles': (p, { wrap, mono }) => {
      const cx = 300, cy = 204, R = 114;
      return wrap(
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
         <line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${p.muted}" stroke-dasharray="5 4"/>
         <line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="${p.muted}" stroke-dasharray="5 4"/>
         <path d="M ${cx + R},${cy} A ${R},${R} 0 0 0 ${cx},${cy - R}" fill="none" stroke="${p.accent}" stroke-width="4.5"/>` +
        mono(cx + 58, cy - 52, 'Quadrant I', p.accent, 12.5) +
        mono(cx + R + 16, cy + 5, '0°', p.stroke, 13, 'start') +
        mono(cx, cy - R - 14, '90° · 100 grad', p.accent, 12.5) +
        mono(cx - R - 16, cy + 5, '180°', p.stroke, 13, 'end') +
        mono(cx, cy + R + 24, '270°', p.muted, 12.5)
      );
    },

    'trig-right': (p, { hid, wrap, math, mono }) => wrap(
      `<polygon points="116,326 466,326 466,102" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
       <polyline points="442,326 442,302 466,302" fill="none" stroke="${p.stroke}" stroke-width="2"/>
       <path d="M 188,326 A 72,72 0 0 0 176,287" fill="none" stroke="${p.accent}" stroke-width="2.4"/>` +
      math(206, 314, 'A', p.accent, 21) +
      math(492, 222, 'a', p.accent, 22) +
      math(292, 354, 'b', p.sage, 22) +
      math(268, 198, 'c', p.stroke, 22) +
      mono(508, 242, '(opp)', p.muted, 11) + mono(292, 376, '(adj)', p.muted, 11)
    ),

    'trig-log-laws': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 190 + x * 64, sy = y => 240 - y * 58;
      return wrap(
        axes(190, 240, 82, 518, 68, 354) +
        curve(x => [x, Math.exp(x * 0.65)], -1.4, 2.2, 40, sx, sy, p.sage, 2.5) +
        curve(x => [x, Math.log(x) / 0.65], 0.28, 4.8, 50, sx, sy, p.accent, 2.8) +
        `<line x1="${sx(-1.3)}" y1="${sy(-1.3)}" x2="${sx(3.0)}" y2="${sy(3.0)}" stroke="${p.muted}" stroke-width="1.5" stroke-dasharray="5 5"/>` +
        mono(346, 98, 'y = aˣ', p.sage, 13.5) +
        mono(476, 178, 'y = logₐ x', p.accent, 13.5) +
        mono(300, 380, 'Logarithm and Exponential reflect across y = x', p.muted, 12)
      );
    },

    'trig-exp-decay': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 92, sy = y => 324 - y * 210;
      return wrap(
        axes(104, 324, 74, 524, 72, 350, 't', 'x') +
        curve(t => [t, Math.pow(0.5, t)], 0, 4.1, 60, sx, sy, p.accent, 2.8) +
        `<line x1="104" y1="${sy(0.5)}" x2="${sx(1)}" y2="${sy(0.5)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>
         <line x1="${sx(1)}" y1="${sy(0.5)}" x2="${sx(1)}" y2="324" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>
         <circle cx="${sx(1)}" cy="${sy(0.5)}" r="5.5" fill="${p.sage}"/>` +
        mono(94, sy(1) + 4, 'x₀', p.stroke, 13, 'end') +
        mono(94, sy(0.5) + 4, 'x₀/2', p.sage, 12.5, 'end') +
        mono(sx(1), 348, 't₁/₂', p.sage, 13) +
        mono(360, 148, 'Exponential Decay (k < 0)', p.accent, 13)
      );
    },

    'trig-sine-law': (p, { hid, wrap, math }) => wrap(
      `<polygon points="104,324 494,324 238,94" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>` +
      math(86, 336, 'A', p.accent, 22) + math(512, 336, 'B', p.sage, 22) + math(238, 78, 'C', p.ochre, 22) +
      math(386, 198, 'a', p.accent, 22) + math(150, 202, 'b', p.sage, 22) + math(300, 354, 'c', p.ochre, 22)
    ),

    'trig-cosine-law': (p, { hid, wrap, math }) => wrap(
      `<polygon points="116,324 484,324 220,104" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
       <line x1="220" y1="104" x2="484" y2="324" stroke="${p.accent}" stroke-width="3.4"/>
       <path d="M 176,324 A 60,60 0 0 0 144,276" fill="none" stroke="${p.sage}" stroke-width="2.6"/>` +
      math(188, 306, 'C', p.sage, 20) +
      math(148, 206, 'a', p.stroke, 22) +
      math(300, 354, 'b', p.stroke, 22) +
      math(376, 198, 'c', p.accent, 23)
    ),

    'trig-pyth-ident': (p, { wrap, axes, math, mono }) => {
      const cx = 300, cy = 210, R = 122, a = 0.68;
      const px = cx + R * Math.cos(a), py = cy - R * Math.sin(a);
      return wrap(
        axes(cx, cy, 120, 480, 62, 358) +
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
         <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${p.accent}" stroke-width="2.8"/>
         <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${cy}" stroke="${p.sage}" stroke-width="2.6"/>
         <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${cy}" stroke="${p.ochre}" stroke-width="2.6"/>` +
        math(336, 166, '1', p.accent, 19) +
        mono(px + 12, (cy + py) / 2, 'sin θ', p.sage, 12.5, 'start') +
        mono((cx + px) / 2, cy + 20, 'cos θ', p.ochre, 12.5) +
        mono(300, 382, 'Unit Circle (r = 1)', p.muted, 12)
      );
    },

    'trig-sum-double': (p, { wrap, axes, math, mono }) => {
      const cx = 190, cy = 308, R = 210;
      const a1 = 0.36, a2 = 0.88;
      return wrap(
        axes(cx, cy, 100, 500, 74, 344) +
        `<line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(a1)).toFixed(1)}" y2="${(cy - R * Math.sin(a1)).toFixed(1)}" stroke="${p.sage}" stroke-width="2.6"/>
         <line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(a2)).toFixed(1)}" y2="${(cy - R * Math.sin(a2)).toFixed(1)}" stroke="${p.accent}" stroke-width="2.8"/>
         <path d="M ${cx + 88},${cy} A 88,88 0 0 0 ${(cx + 88 * Math.cos(a1)).toFixed(1)},${(cy - 88 * Math.sin(a1)).toFixed(1)}" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
         <path d="M ${(cx + 124 * Math.cos(a1)).toFixed(1)},${(cy - 124 * Math.sin(a1)).toFixed(1)} A 124,124 0 0 0 ${(cx + 124 * Math.cos(a2)).toFixed(1)},${(cy - 124 * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="2.4"/>` +
        math(cx + 104, cy - 16, 'x', p.sage, 20) +
        math(cx + 114, cy - 78, 'y', p.accent, 20) +
        mono(365, 118, 'Compound angle (x + y)', p.accent, 13)
      );
    },

    'polygon-diagonals': (p, { wrap, mono }) => {
      const n = 6, cx = 300, cy = 198, R = 122;
      const pts = Array.from({ length: n }, (_, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
        return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
      });
      let diags = '';
      for (let i = 0; i < n; i++) {
        for (let j = i + 2; j < n; j++) {
          if (i === 0 && j === n - 1) continue;
          diags += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="${p.accent}" stroke-opacity="0.55" stroke-width="1.8"/>`;
        }
      }
      return wrap(
        `<polygon points="${pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.5"/>` +
        diags +
        mono(300, 366, 'Chords joining non-adjacent vertices of an n-gon', p.muted, 12.5)
      );
    },

    'truncated-tri-prism': (p, { hid, wrap, mono }) => wrap(
      `<polygon points="154,316 446,316 286,258" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2" stroke-dasharray="5 4"/>
       <polygon points="154,174 446,120 286,86" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.4" stroke-linejoin="round"/>
       <line x1="154" y1="316" x2="154" y2="174" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="446" y1="316" x2="446" y2="120" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="286" y1="258" x2="286" y2="86" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 4"/>
       <line x1="154" y1="316" x2="446" y2="316" stroke="${p.stroke}" stroke-width="2.4"/>` +
      mono(134, 248, 'h₁', p.accent, 14, 'end') +
      mono(464, 222, 'h₂', p.accent, 14, 'start') +
      mono(300, 174, 'h₃', p.muted, 14, 'start') +
      mono(300, 304, 'Base Area A', p.sage, 13)
    ),

    'truncated-cylinder': (p, { hid, wrap, math, mono }) => wrap(
      `<path d="M 184,186 L 184,306 A 116,32 0 0 0 416,306 L 416,118 Z" fill="${p.sageSoft}" stroke="none"/>
       <ellipse cx="300" cy="306" rx="116" ry="32" fill="none" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <path d="M 184,306 A 116,32 0 0 0 416,306" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="184" y1="186" x2="184" y2="306" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="416" y1="118" x2="416" y2="306" stroke="${p.stroke}" stroke-width="2.4"/>
       <ellipse cx="300" cy="152" rx="121" ry="34" transform="rotate(-16 300 152)" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.4"/>
       <line x1="300" y1="306" x2="416" y2="306" stroke="${p.sage}" stroke-width="2.2"/>` +
      mono(166, 250, 'h₁', p.accent, 14, 'end') +
      mono(434, 214, 'h₂', p.accent, 14, 'start') +
      math(358, 296, 'r', p.sage, 20)
    )
  });
})();