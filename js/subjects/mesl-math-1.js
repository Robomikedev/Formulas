(() => {
  if (!window.MeslData) return;

  const SLIDES = [
    // ==================== ALGEBRA (40 SLIDES) ====================
    {
      id: 'alg-sig-figs',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Scientific Notation & Significant Figures',
      latex: String.raw`N = a \times 10^k`,
      fallbackHtml: 'N = a × 10ᵏ (1 ≤ |a| < 10)',
      legend: [['a', 'mantissa (1 ≤ |a| < 10; every digit shown in a is significant)'], ['10ᵏ', 'order-of-magnitude power (does not affect significant figure count)']],
      trap: 'Leading zeros never count. Trailing zeros count ONLY with a decimal point: 14,000 has 2 sig figs, whereas 14,000.00 has 7.',
      intuition: 'Writing a value in scientific notation strips out placeholder zeros so every remaining digit in the mantissa directly reports measured precision.'
    },
    {
      id: 'alg-diff-squares',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Difference of Two Squares',
      latex: String.raw`x^2 - y^2 = (x + y)(x - y)`,
      fallbackHtml: 'x² − y² = (x + y)(x − y)',
      legend: [['x, y', 'algebraic terms or expressions'], ['(x+y)(x-y)', 'conjugate binomial factors with canceling middle term']],
      trap: 'A SUM of squares (x² + y²) does NOT factor over the real numbers—only the difference of squares splits into conjugates.',
      intuition: 'Cutting a y × y corner out of an x × x square leaves an L-shape that rearranges cleanly into a rectangle of sides (x + y) and (x − y).'
    },
    {
      id: 'alg-perfect-square',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Perfect Square Binomial',
      latex: String.raw`(x \pm y)^2 = x^2 \pm 2xy + y^2`,
      fallbackHtml: '(x ± y)² = x² ± 2xy + y²',
      legend: [['x, y', 'first and second terms of the binomial'], ['±2xy', 'middle cross-term (matches the sign between x and y)'], ['±', '+ for sum (x + y)² → +2xy | − for difference (x − y)² → −2xy']],
      trap: 'Never expand (x + y)² as x² + y²—forgetting the middle ±2xy term is one of the most common algebra exam errors.',
      intuition: 'A square of side (x + y) partitions into an x² square, a y² square, and two identical x × y rectangles.'
    },
    {
      id: 'alg-factoring-cubes',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'volume',
      title: 'Sum & Difference of Cubes',
      latex: String.raw`x^3 \pm y^3 = (x \pm y)\left(x^2 \mp xy + y^2\right)`,
      fallbackHtml: 'x³ ± y³ = (x ± y)(x² ∓ xy + y²)',
      legend: [['x, y', 'cube roots of the two terms'], ['SOAP', 'Same sign, Opposite sign, Always Positive'], ['± / ∓', 'top signs (+, +, −) for sum x³ + y³ | bottom signs (−, −, +) for diff x³ − y³']],
      trap: 'There is NO factor of 2 on xy in the quadratic factor (unlike a perfect square). Use SOAP: Same, Opposite, Always Positive.',
      intuition: 'Expanding (x ± y)(x² ∓ xy + y²) produces opposing x²y and xy² pairs that cancel completely, leaving only x³ ± y³.'
    },
    {
      id: 'alg-binomial-cube',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'volume',
      title: 'Cube of a Binomial',
      latex: String.raw`(x \pm y)^3 = x^3 \pm 3x^2y + 3xy^2 \pm y^3`,
      fallbackHtml: '(x ± y)³ = x³ ± 3x²y + 3xy² ± y³',
      legend: [['x, y', 'terms of the binomial'], ['1, 3, 3, 1', 'Pascal triangle row 3 coefficients'], ['±', '+ keeps all terms positive | − alternates signs (+, −, +, −)']],
      trap: 'For (x − y)³, signs strictly alternate (+, −, +, −) because odd powers of (−y) stay negative while even powers turn positive.',
      intuition: 'A cube of side (x + y) splits into 1 cube x³, 3 slabs x²y, 3 bars xy², and 1 corner cube y³.'
    },
    {
      id: 'alg-trinomial-square',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Square of a Trinomial',
      latex: String.raw`(x + y + z)^2 = x^2 + y^2 + z^2 + 2(xy + yz + xz)`,
      fallbackHtml: '(x + y + z)² = x² + y² + z² + 2(xy + yz + xz)',
      legend: [['x, y, z', 'three algebraic terms'], ['2(xy+yz+xz)', 'twice the sum of all pairwise cross-products']],
      trap: 'Keep any negative sign attached to its term when multiplying pairwise products (e.g., if z is negative, both yz and xz flip negative).',
      intuition: 'A 3×3 expansion grid yields 3 diagonal square terms plus 3 symmetric pairs of off-diagonal rectangles.'
    },
    {
      id: 'alg-exp-product',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Exponent Product Rule',
      latex: String.raw`x^a \cdot x^b = x^{a + b}`,
      fallbackHtml: 'xᵃ · xᵇ = xᵃ⁺ᵇ',
      legend: [['x', 'shared base (x⁰ = 1 for x ≠ 0)'], ['a, b', 'exponents added when multiplying same bases']],
      trap: 'Bases MUST be identical before adding exponents—do not combine xᵃ · yᵇ unless a = b, in which case (xy)ᵃ applies.',
      intuition: 'Multiplying a factors of x by b more factors of x produces (a + b) factors of x in total.'
    },
    {
      id: 'alg-exp-quotient',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Exponent Quotient Rule',
      latex: String.raw`\frac{x^a}{x^b} = x^{a - b}`,
      fallbackHtml: 'xᵃ / xᵇ = xᵃ⁻ᵇ',
      legend: [['x', 'shared non-zero base'], ['a − b', 'numerator exponent minus denominator exponent']],
      trap: 'Watch special limit/division forms: 1/0 = ∞ and 1/∞ = 0, whereas 0/0 and ∞/∞ are INDETERMINATE (never 0 or 1).',
      intuition: 'Canceling b shared factors of x from numerator and denominator subtracts b from exponent a.'
    },
    {
      id: 'alg-exp-power',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Power of a Power Rule',
      latex: String.raw`(x^a)^b = x^{ab}`,
      fallbackHtml: '(xᵃ)ᵇ = xᵃᵇ',
      legend: [['x', 'base expression'], ['a, b', 'inner and outer exponents multiplied together']],
      trap: 'Do not confuse (xᵃ)ᵇ = xᵃᵇ with xᵃ · xᵇ = xᵃ⁺ᵇ, and watch right-associative towers: x^(a^b) ≠ (xᵃ)ᵇ.',
      intuition: 'Raising a block of a factors to power b repeats the block b times, totaling a × b factors.'
    },
    {
      id: 'alg-exp-radical',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Fractional Exponent & Radical Rule',
      latex: String.raw`x^{a/b} = \sqrt[b]{x^a}`,
      fallbackHtml: 'x^(a/b) = ᵇ√(xᵃ)',
      legend: [['a', 'numerator power applied to base x'], ['b', 'denominator root index of the radical']],
      trap: 'The denominator b is ALWAYS the root index (e.g., x^(2/3) is the CUBE root of x², not the square root of x³).',
      intuition: 'Taking the bth root first and then raising to power a (or vice versa) keeps fractional powers consistent with (xᵃ)ᵇ = xᵃᵇ.'
    },
    {
      id: 'alg-exp-negative',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Negative Exponent Rule',
      latex: String.raw`x^{-a} = \frac{1}{x^a}`,
      fallbackHtml: 'x⁻ᵃ = 1 / xᵃ',
      legend: [['x', 'non-zero base'], ['-a', 'negative exponent inverting the base across the fraction bar']],
      trap: 'A negative exponent produces a RECIPROCAL, NEVER a negative number (e.g., 2⁻³ = 1/8, not −8).',
      intuition: 'Moving a factor across the fraction bar flips the sign of its exponent so xᵃ · x⁻ᵃ = x⁰ = 1.'
    },
    {
      id: 'alg-quadratic',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Quadratic Formula',
      latex: String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
      fallbackHtml: 'x = (−b ± √(b² − 4ac)) / (2a)',
      legend: [['a, b, c', 'coefficients of ax² + bx + c = 0 (a ≠ 0)'], ['x', 'roots / solutions of the quadratic equation'], ['±', '+ yields first root x₁ | − yields second root x₂']],
      trap: 'Always rearrange to standard form ax² + bx + c = 0 before reading the signs of a, b, and c.',
      intuition: 'Completing the square centers the parabola at x = −b/(2a) and steps symmetrically ±√(b²−4ac)/(2a) to its x-intercepts.'
    },
    {
      id: 'alg-discriminant',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Quadratic Discriminant',
      latex: String.raw`\Delta = b^2 - 4ac`,
      fallbackHtml: 'Δ = b² − 4ac',
      legend: [['Δ > 0', 'two distinct real roots'], ['Δ = 0', 'one repeated (equal) real root'], ['Δ < 0', 'two complex conjugate (imaginary) roots']],
      trap: 'Verify standard form ax² + bx + c = 0 first; missing x terms mean b = 0, and missing constants mean c = 0.',
      intuition: 'The expression under the square root determines immediately whether the parabola crosses, kisses, or misses the x-axis.'
    },
    {
      id: 'alg-vieta-sum',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Sum of Quadratic Roots',
      latex: String.raw`x_1 + x_2 = -\frac{b}{a}`,
      fallbackHtml: 'x₁ + x₂ = −b / a',
      legend: [['x₁, x₂', 'roots of ax² + bx + c = 0'], ['a, b', 'leading x² and linear x coefficients']],
      trap: 'The sum of roots is NEGATIVE b/a, not +b/a; divide by a whenever the leading coefficient is not 1.',
      intuition: 'Expanding a(x − x₁)(x − x₂) = ax² − a(x₁ + x₂)x + ax₁x₂ matches the x-coefficient directly.'
    },
    {
      id: 'alg-vieta-prod',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Product of Quadratic Roots',
      latex: String.raw`x_1 x_2 = \frac{c}{a}`,
      fallbackHtml: 'x₁ · x₂ = c / a',
      legend: [['x₁, x₂', 'roots of ax² + bx + c = 0'], ['a, c', 'leading x² coefficient and constant term']],
      trap: 'Always move all terms to one side (= 0) before reading c so its sign is correct.',
      intuition: 'In factored form a(x − x₁)(x − x₂), the constant term equals a·x₁x₂, so x₁x₂ = c/a.'
    },
    {
      id: 'alg-matrix-cofactor',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Matrix Cofactor',
      latex: String.raw`C_{ij} = (-1)^{i+j}M_{ij}`,
      fallbackHtml: 'Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ',
      legend: [['Mᵢⱼ', 'minor determinant after deleting row i and column j'], ['(-1)^(i+j)', 'checkerboard sign (+, −, + / −, +, − / +, −, +)']],
      trap: 'Even index sums (i + j) keep +Mᵢⱼ; odd index sums flip to −Mᵢⱼ. Never omit the checkerboard sign.',
      intuition: 'Assigns the exact alternating sign needed for determinant expansion and matrix inversion.'
    },
    {
      id: 'alg-matrix-adjoint',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Classical Adjoint Matrix',
      latex: String.raw`\operatorname{adj}(A) = C^T`,
      fallbackHtml: 'adj(A) = Cᵀ',
      legend: [['C', 'matrix of all cofactors Cᵢⱼ of square matrix A'], ['Cᵀ', 'transpose formed by turning each row i into column i']],
      trap: 'The #1 matrix inversion mistake is forgetting to TRANSPOSE the cofactor matrix C when forming adj(A).',
      intuition: 'Transposing aligns each row of A with its matching cofactors so A·adj(A) collapses to |A|·I.'
    },
    {
      id: 'alg-matrix-inverse',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Matrix Inverse Formula',
      latex: String.raw`A^{-1} = \frac{\operatorname{adj}(A)}{|A|}`,
      fallbackHtml: 'A⁻¹ = adj(A) / |A|',
      legend: [['adj(A)', 'classical adjoint (transpose of cofactor matrix Cᵀ)'], ['|A|', 'determinant of A (must be non-zero for A⁻¹ to exist)']],
      trap: 'If |A| = 0 (e.g., any row/column is all zeros or duplicated), A is singular and has NO inverse.',
      intuition: 'Dividing A·adj(A) = |A|·I by the scalar determinant |A| isolates the exact multiplicative inverse A⁻¹.'
    },
    {
      id: 'alg-complex-polar',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: 'Complex Rectangular, Polar & Euler Form',
      latex: String.raw`Z = a + bi = r(\cos\theta + i\sin\theta) = re^{i\theta}`,
      fallbackHtml: 'Z = a + bi = r(cos θ + i sin θ) = r e^(iθ)',
      legend: [['a, b', 'real and imaginary components (i = √−1)'], ['r, θ', 'polar modulus r and argument angle θ']],
      trap: 'For division (a+bi)/(c+di), multiply numerator and denominator by the complex conjugate (c − di).',
      intuition: 'All three notations name the exact same point in the 2D Argand plane—rectangular (a, b) or polar (r, θ).'
    },
    {
      id: 'alg-complex-modulus',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Complex Number Modulus',
      latex: String.raw`r = \sqrt{a^2 + b^2}`,
      fallbackHtml: 'r = √(a² + b²)',
      legend: [['a, b', 'real and imaginary parts of Z = a + bi'], ['r', 'modulus |Z| (radial distance from origin)']],
      trap: 'Do NOT include i when squaring b—compute √(a² + b²), never √(a² − b²).',
      intuition: 'Simply the Pythagorean distance from the origin to point (a, b) on the complex plane.'
    },
    {
      id: 'alg-complex-arg',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: 'Complex Number Argument',
      latex: String.raw`\theta = \tan^{-1}\!\left(\frac{b}{a}\right)`,
      fallbackHtml: 'θ = tan⁻¹(b / a)',
      legend: [['a, b', 'real and imaginary parts of Z = a + bi'], ['θ', 'argument angle measured counterclockwise from +Re axis']],
      trap: 'Always adjust for the quadrant of (a, b): when a < 0 (Quadrants II or III), add 180° (π rad) to tan⁻¹(b/a).',
      intuition: 'Matches the standard polar direction angle of vector (a, b) in the Argand plane.'
    },
    {
      id: 'alg-demoivre',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: "De Moivre's Power Theorem",
      latex: String.raw`Z^n = r^n[\cos(n\theta) + i\sin(n\theta)]`,
      fallbackHtml: 'Zⁿ = rⁿ[cos(nθ) + i sin(nθ)]',
      legend: [['r, θ', 'polar modulus and argument of complex number Z'], ['n', 'exponent power (scales rⁿ and multiplies angle θ by n)']],
      trap: 'Convert Z = a + bi into polar form (r, θ) first—never apply the power directly to a and b separately.',
      intuition: 'Multiplying complex numbers multiplies their radii and adds their angles, so repeated multiplication raises r to n and rotates to nθ.'
    },
    {
      id: 'alg-demoivre-roots',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: "De Moivre's kth Roots",
      latex: String.raw`Z^{1/k} = r^{1/k}\!\left[\cos\!\left(\frac{\theta + 360^\circ m}{k}\right) + i\sin\!\left(\frac{\theta + 360^\circ m}{k}\right)\right]`,
      fallbackHtml: 'Z^(1/k) = r^(1/k)[cos((θ + 360°m)/k) + i sin((θ + 360°m)/k)]',
      legend: [['k', 'root order producing k distinct roots'], ['m', 'integer index m = 0, 1, ..., k − 1']],
      trap: 'A kth root ALWAYS produces k equally spaced roots separated by 360°/k around a circle of radius r^(1/k)—not just m = 0.',
      intuition: 'Dividing all coterminal angles (θ + 360°m) by k lands k distinct roots symmetrically around the Argand circle.'
    },
    {
      id: 'alg-vector-dot',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: 'Vector Dot Product (Angle Form)',
      latex: String.raw`\mathbf{A}\cdot\mathbf{B} = |\mathbf{A}||\mathbf{B}|\cos\theta`,
      fallbackHtml: 'A·B = |A||B| cos θ',
      legend: [['|A|, |B|', 'vector magnitudes √(aₓ² + aᵧ² + a_z²)'], ['θ', 'angle between vectors A and B (A·B = 0 if perpendicular)']],
      trap: 'The dot product returns a SCALAR, never a vector; to get a unit vector along A, divide each component by |A|.',
      intuition: 'Measures how much one vector projects along the direction of another—maximized when parallel and zero at 90°.'
    },
    {
      id: 'alg-vector-dot-comp',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Vector Dot Product (Component Form)',
      latex: String.raw`\mathbf{A}\cdot\mathbf{B} = a_x b_x + a_y b_y + a_z b_z`,
      fallbackHtml: 'A·B = aₓbₓ + aᵧbᵧ + a_zb_z',
      legend: [['aₓ, aᵧ, a_z', 'i, j, k components of vector A'], ['bₓ, bᵧ, b_z', 'i, j, k components of vector B']],
      trap: 'Multiply matching components (x with x, y with y, z with z) and sum to a single scalar—never leave i, j, k in the result.',
      intuition: 'Orthogonal unit vectors satisfy i·i = j·j = k·k = 1 and all cross-axis dots = 0, collapsing expansion to matching pairs.'
    },
    {
      id: 'alg-vector-cross',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Vector Cross Product (Determinant)',
      latex: String.raw`\mathbf{A}\times\mathbf{B} = \begin{vmatrix}\mathbf{i} & \mathbf{j} & \mathbf{k} \\ a_x & a_y & a_z \\ b_x & b_y & b_z\end{vmatrix}`,
      fallbackHtml: 'A × B = det[i,j,k; aₓ,aᵧ,a_z; bₓ,bᵧ,b_z]',
      legend: [['i, j, k', 'orthogonal unit basis vectors along x, y, z'], ['A × B', 'vector perpendicular to both A and B (right-hand rule)']],
      trap: 'Cross product is anti-commutative: B × A = −(A × B), and the j-component carries a MINUS sign in cofactor expansion.',
      intuition: 'Generates a vector normal to the plane spanned by A and B using the right-hand rule.'
    },
    {
      id: 'alg-vector-cross-mag',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'area',
      title: 'Vector Cross Product Magnitude',
      latex: String.raw`|\mathbf{A}\times\mathbf{B}| = |\mathbf{A}||\mathbf{B}|\sin\theta`,
      fallbackHtml: '|A × B| = |A||B| sin θ',
      legend: [['|A|, |B|', 'magnitudes of vectors A and B'], ['|A × B|', 'area of the parallelogram spanned by A and B']],
      trap: 'Uses sin θ (zero when vectors are parallel), whereas the dot product uses cos θ (zero when perpendicular).',
      intuition: '|B| sin θ is the perpendicular height of the parallelogram formed by A and B, so |A||B| sin θ equals its area.'
    },
    {
      id: 'alg-rate-dist',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Constant-Velocity Distance Formula',
      latex: String.raw`S = vt`,
      fallbackHtml: 'S = v · t',
      legend: [['S', 'distance traveled'], ['v', 'constant speed / velocity'], ['t', 'elapsed travel time']],
      trap: 'Ensure speed and time units match before multiplying (divide km/hr by 3.6 to get m/s).',
      intuition: 'At uniform velocity, distance grows linearly in direct proportion to elapsed time.'
    },
    {
      id: 'alg-rate-avg',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Average Velocity (Multi-Segment)',
      latex: String.raw`v_{\text{ave}} = \frac{S_1 + S_2}{t_1 + t_2}`,
      fallbackHtml: 'v_ave = (S₁ + S₂) / (t₁ + t₂)',
      legend: [['S₁, S₂', 'distances traveled on each segment'], ['t₁, t₂', 'segment times (tᵢ = Sᵢ / vᵢ)']],
      trap: 'Average velocity is NEVER (v₁ + v₂)/2 for equal distances—it is the harmonic mean 2v₁v₂/(v₁ + v₂) because more time is spent at the slower speed.',
      intuition: 'Time weights each segment: always divide total distance by total elapsed time.'
    },
    {
      id: 'alg-work-rate',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Combined Work & Pipe Rates',
      latex: String.raw`\frac{1}{A} + \frac{1}{B} = \frac{1}{T}`,
      fallbackHtml: '1/A + 1/B = 1/T',
      legend: [['1/A, 1/B', 'individual work rates per unit time'], ['T', 'total time to finish 1 complete job together']],
      trap: 'Never add times directly (A + B)—add RATES (1/A + 1/B). Subtract (−1/B) for draining outlet pipes; sequential work simply adds times (t₁ + t₂).',
      intuition: 'Each worker or inlet pipe completes fraction 1/t of the job every hour; rates add linearly.'
    },
    {
      id: 'alg-work-sim',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Simultaneous Multi-Worker Equation',
      latex: String.raw`t\!\left(\frac{A}{t_1} + \frac{B}{t_2}\right) = 1`,
      fallbackHtml: 't(A/t₁ + B/t₂) = 1',
      legend: [['A, B', 'number of workers or active units (A = 1, B = 1 for single workers)'], ['t₁, t₂', 'solo completion time of each worker type'], ['t', 'elapsed simultaneous working time to finish 1 full job']],
      trap: 'If workers swap midway, sum each phase fraction: x(1/A + 1/B) + y(1/A + 1/C) = 1.',
      intuition: 'Total fractional work performed by all active crews over time t sums to 1 complete job.'
    },
    {
      id: 'alg-mixture',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'volume',
      title: 'Mixture Concentration Balance',
      latex: String.raw`m_1(\%x_1) \pm m_2(\%x_2) = (m_1 \pm m_2)(\%x_3)`,
      fallbackHtml: 'm₁(%x₁) ± m₂(%x₂) = (m₁ ± m₂)(%x₃)',
      legend: [['m₁, m₂', 'mass or volume of each stream'], ['%x₁, %x₂, %x₃', 'solute concentration before and after mixing'], ['±', '+ when adding/mixing stream 2 | − when removing/evaporating stream 2']],
      trap: 'When pure water is evaporated from a salt solution, use minus (−) with 100% water removed and 0% salt removed.',
      intuition: 'Conserves pure solute mass: total solute before mixing or evaporation equals total solute afterward.'
    },
    {
      id: 'alg-clock',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'angle',
      title: 'Clock Hand Angular Formula',
      latex: String.raw`t = \frac{2}{11}\left(\angle_{\text{ref}} \pm \theta\right)`,
      fallbackHtml: 't = (2/11)(∠ref ± θ)',
      legend: [['t', 'minutes past hour H'], ['∠ref', 'starting hour-hand angle (30° × H)'], ['θ', 'target angle between hands (0° together, 90° perp., 180° opposite)'], ['±', '+ when minute hand is ahead of hour hand | − when behind hour hand']],
      trap: 'Use + when the minute hand is AHEAD of the hour hand and − when BEHIND. Minute hand moves 12× faster than hour hand.',
      intuition: 'The minute hand gains 5.5° (11/2 degrees) per minute on the hour hand, requiring 2/11 minutes per degree.'
    },
    {
      id: 'alg-var-direct',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Direct Variation',
      latex: String.raw`x = ky`,
      fallbackHtml: 'x = k · y',
      legend: [['x, y', 'directly proportional variables (constant ratio x/y = k)'], ['k', 'constant of proportionality']],
      trap: 'Equate ratios between two states (x₁/y₁ = x₂/y₂) to solve directly without even computing k.',
      intuition: 'Doubling y immediately doubles x because their ratio remains locked at k.'
    },
    {
      id: 'alg-var-inverse',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Inverse Variation',
      latex: String.raw`x = \frac{k}{y}`,
      fallbackHtml: 'x = k / y',
      legend: [['x, y', 'inversely proportional variables (constant product xy = k)'], ['k', 'constant of proportionality']],
      trap: 'Equate products between two states (x₁y₁ = x₂y₂), NOT ratios.',
      intuition: 'As y grows larger, x shrinks proportionally so their product stays fixed at k.'
    },
    {
      id: 'alg-var-joint',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Joint & Combined Variation',
      latex: String.raw`x = k\frac{y}{z^2}`,
      fallbackHtml: 'x = k(y / z²)',
      legend: [['y', 'directly varying numerator factor'], ['z²', 'inversely varying squared denominator factor'], ['k', 'constant of proportionality (xz²/y = k)']],
      trap: 'Always read powers carefully ("inversely as the square of z" puts z² in the denominator, not z).',
      intuition: 'Combines direct and inverse scaling factors into a single proportionality constant k.'
    },
    {
      id: 'alg-binomial-thm',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Binomial Theorem Expansion',
      latex: String.raw`(x + y)^n = \sum_{r=0}^{n} \binom{n}{r} x^{n-r} y^r`,
      fallbackHtml: '(x + y)ⁿ = Σ C(n,r) xⁿ⁻ʳ yʳ',
      legend: [['n', 'positive integer exponent (produces n + 1 terms)'], ['r', '0-based summation index from 0 to n']],
      trap: 'Expansion of (x + y)ⁿ always has (n + 1) terms, and watch alternating signs inside y when expanding (x − y)ⁿ.',
      intuition: 'Each term chooses y from r of the n factors and x from the remaining (n − r) factors.'
    },
    {
      id: 'alg-binomial-term',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'General Term of Binomial Expansion',
      latex: String.raw`T_{r+1} = {}_nC_r\, x^{n-r} y^r`,
      fallbackHtml: 'T_(r+1) = ₙCᵣ · xⁿ⁻ʳ yʳ',
      legend: [['T_(r+1)', 'the (r + 1)th term in the expansion of (x + y)ⁿ'], ['r', 'index equal to (term number − 1)']],
      trap: 'The 5th term uses r = 4 (NOT r = 5) because term indexing starts at r = 0.',
      intuition: 'Jumps directly to any requested term in (x + y)ⁿ without expanding the entire polynomial.'
    },
    {
      id: 'alg-pf-linear',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Partial Fractions (Distinct Linear)',
      latex: String.raw`\frac{P(x)}{(ax+b)(cx+d)} = \frac{A}{ax+b} + \frac{B}{cx+d}`,
      fallbackHtml: 'P(x)/[(ax+b)(cx+d)] = A/(ax+b) + B/(cx+d)',
      legend: [['A, B', 'constant numerators over each distinct linear factor'], ['deg P', 'must be strictly less than denominator degree']],
      trap: 'If deg P(x) ≥ deg Q(x), perform polynomial long division FIRST before decomposing.',
      intuition: 'Splits a rational function into simple 1/u terms that integrate immediately into logarithms.'
    },
    {
      id: 'alg-pf-repeated',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Partial Fractions (Repeated Linear)',
      latex: String.raw`\frac{P(x)}{(ax+b)^k} = \frac{A_1}{ax+b} + \frac{A_2}{(ax+b)^2} + \cdots + \frac{A_k}{(ax+b)^k}`,
      fallbackHtml: 'P(x)/(ax+b)ᵏ = A₁/(ax+b) + A₂/(ax+b)² + ... + Aₖ/(ax+b)ᵏ',
      legend: [['k', 'multiplicity of the repeated linear factor'], ['A₁ ... Aₖ', 'one constant numerator for every power from 1 up to k']],
      trap: 'Never skip intermediate powers—a factor (x − 1)³ requires ALL three terms: (x−1), (x−1)², and (x−1)³.',
      intuition: 'Provides enough independent constants to match every degree of the numerator polynomial.'
    },
    {
      id: 'alg-pf-quadratic',
      subject: 'math', topics: ['algebra'], category: '2d', measure: 'length',
      title: 'Partial Fractions (Irreducible Quadratic)',
      latex: String.raw`\frac{P(x)}{(x - r)(ax^2 + bx + c)} = \frac{A}{x - r} + \frac{Bx + C}{ax^2 + bx + c}`,
      fallbackHtml: 'P(x)/[(x−r)(ax²+bx+c)] = A/(x−r) + (Bx+C)/(ax²+bx+c)',
      legend: [['Bx + C', 'linear numerator required over an irreducible quadratic factor'], ['Repeated quad.', 'include (Dx + E)/(ax²+bx+c)² if squared']],
      trap: 'Always put a full linear numerator (Bx + C)—not just constant B—over any unfactorable quadratic denominator.',
      intuition: 'Numerator degree must allow up to one degree below the quadratic denominator (degree 1).'
    },

    // ==================== PROBABILITY & STATISTICS (14 SLIDES) ====================
    {
      id: 'stat-perm',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Permutations (Order Matters)',
      latex: String.raw`{}_nP_r = \frac{n!}{(n - r)!}`,
      fallbackHtml: 'ₙPᵣ = n! / (n − r)!',
      legend: [['n', 'total distinct objects available (0! = 1)'], ['r', 'number of objects arranged in sequence']],
      trap: 'Use permutations whenever arrangement order changes the outcome (codes, rankings, seating).',
      intuition: 'First slot has n choices, second has n − 1, down to n − r + 1.'
    },
    {
      id: 'stat-perm-alike',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Permutations with Identical Objects',
      latex: String.raw`P = \frac{n!}{s!\,t!\,u!}`,
      fallbackHtml: 'P = n! / (s! t! u!)',
      legend: [['n', 'total objects being arranged'], ['s, t, u', 'counts of each repeating identical group']],
      trap: 'Enclose the entire denominator product (s! · t! · u!) in parentheses on your calculator.',
      intuition: 'Dividing n! by each repeat factorial collapses indistinguishable swaps into one arrangement.'
    },
    {
      id: 'stat-perm-circle',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Circular Permutations',
      latex: String.raw`P = (n - 1)!`,
      fallbackHtml: 'P = (n − 1)!',
      legend: [['n', 'distinct objects arranged around a round table or circle'], ['n − 1', 'remaining objects arranged after fixing 1 reference seat']],
      trap: 'For a 3D flippable bracelet or key ring (clockwise = counterclockwise), divide by 2 again: (n − 1)!/2.',
      intuition: 'Fixing one person as the reference eliminates n identical circular rotations: n!/n = (n − 1)!.'
    },
    {
      id: 'stat-comb',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Combinations (Order Ignored)',
      latex: String.raw`{}_nC_r = \frac{n!}{r!(n - r)!}`,
      fallbackHtml: 'ₙCᵣ = n! / [r!(n − r)!]',
      legend: [['n', 'total distinct objects in pool'], ['r', 'unordered subset size chosen']],
      trap: 'Combinations are always smaller than permutations by factor r! because ABC and CBA count as 1 group.',
      intuition: 'Counts the number of unordered committees or card hands of size r from n items.'
    },
    {
      id: 'stat-prob-total',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'area',
      title: 'Addition Rule of Probability',
      latex: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
      fallbackHtml: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
      legend: [['Mutually exclusive', 'P(A ∩ B) = 0 (cannot happen together)'], ['Independent', 'P(A ∩ B) = P(A) | P(B)']],
      trap: 'Never forget to subtract the overlap P(A ∩ B) whenever A and B can occur simultaneously.',
      intuition: 'Subtracting the shared intersection once prevents double-counting outcomes in both A and B.'
    },
    {
      id: 'stat-prob-comp',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'area',
      title: 'Complementary Probability',
      latex: String.raw`P(E) = 1 - P(\text{not } E)`,
      fallbackHtml: 'P(E) = 1 − P(not E)',
      legend: [['P(E)', 'probability that event E occurs (0 ≤ P ≤ 1)'], ['P(not E)', 'probability that event E fails to occur']],
      trap: 'For "at least one" problems, 1 − P(none) is almost always faster and far less error-prone than summing cases.',
      intuition: 'An event either happens or does not happen, so their probabilities always total 1 (100%).'
    },
    {
      id: 'stat-expectation',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Mathematical Expectation',
      latex: String.raw`E = P \cdot V`,
      fallbackHtml: 'E = P × Value',
      legend: [['P', 'probability of winning or observing the outcome'], ['V', 'monetary prize or numerical payoff value']],
      trap: 'For multi-outcome games, sum Pᵢ·Vᵢ over all outcomes and subtract any entry fee for net expected gain.',
      intuition: 'Represents the long-run average payoff per trial if the game is repeated many times.'
    },
    {
      id: 'stat-binomial-dist',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'area',
      title: 'Binomial Probability Distribution',
      latex: String.raw`P(r) = {}_nC_r\, p^r q^{n-r}`,
      fallbackHtml: 'P(r) = ₙCᵣ · pʳ · qⁿ⁻ʳ',
      legend: [['n, r', 'total independent trials and exact number of successes'], ['p, q', 'success probability p and failure probability q = 1 − p']],
      trap: '"At least r" requires summing P(r) + P(r+1) + ... + P(n), or subtracting the lower tail from 1.',
      intuition: 'Each sequence of r successes and (n−r) failures has probability pʳqⁿ⁻ʳ across C(n, r) possible orderings.'
    },
    {
      id: 'stat-mean',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Arithmetic Mean',
      latex: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`,
      fallbackHtml: 'x̄ = (Σxᵢ) / n',
      legend: [['xᵢ', 'individual observed values'], ['n', 'number of observations']],
      trap: 'Sensitive to extreme outliers—use the Median (middle rank) when a dataset is heavily skewed.',
      intuition: 'The arithmetic balance point where positive and negative deviations from x̄ sum to zero.'
    },
    {
      id: 'stat-rms',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Root Mean Square (RMS)',
      latex: String.raw`\text{RMS} = \sqrt{\frac{1}{n}\sum_{i=1}^{n} x_i^2}`,
      fallbackHtml: 'RMS = √[(Σxᵢ²) / n]',
      legend: [['xᵢ²', 'square of each observation'], ['n', 'number of observations']],
      trap: 'Follow the name in reverse: Square each value FIRST, take the Mean, then take the Root (never square the mean).',
      intuition: 'Measures effective magnitude/energy regardless of sign, weighting larger peaks more heavily.'
    },
    {
      id: 'stat-sd-pop',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Population Standard Deviation',
      latex: String.raw`\sigma = \sqrt{\frac{\sum(\bar{x} - x_i)^2}{n}}`,
      fallbackHtml: 'σ = √[Σ(x̄ − xᵢ)² / n]',
      legend: [['σ (xσₙ)', 'population standard deviation (Apps 5 3 on Canon F-789SGA)'], ['n', 'total population size']],
      trap: 'Use ÷ n ONLY when the dataset represents the entire population; use ÷ (n − 1) for a sample.',
      intuition: 'Root-mean-square distance of every population data point from the mean.'
    },
    {
      id: 'stat-sd-sample',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'length',
      title: 'Sample Standard Deviation',
      latex: String.raw`s = \sqrt{\frac{\sum(\bar{x} - x_i)^2}{n - 1}}`,
      fallbackHtml: 's = √[Σ(x̄ − xᵢ)² / (n − 1)]',
      legend: [['s (xσₙ₋₁)', 'sample standard deviation (Apps 5 4 on Canon F-789SGA)'], ['n − 1', 'degrees of freedom (Bessel correction)']],
      trap: 'Check carefully whether an exam problem asks for sample SD (÷ n − 1) or population SD (÷ n).',
      intuition: 'Dividing by (n − 1) corrects the slight downward bias when estimating spread from a sample.'
    },
    {
      id: 'stat-variance',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'area',
      title: 'Sample Variance',
      latex: String.raw`\text{Var} = s^2`,
      fallbackHtml: 'Var = s²',
      legend: [['s', 'sample standard deviation'], ['s²', 'average squared deviation from the mean (population → σ²)']],
      trap: 'Variance has SQUARED units (e.g., m²); take the square root to return to original data units (SD).',
      intuition: 'Measures dispersion in squared units so independent variances add linearly.'
    },
    {
      id: 'stat-venn3',
      subject: 'math', topics: ['prob-stat'], category: '2d', measure: 'area',
      title: '3-Set Venn Inclusion-Exclusion',
      latex: String.raw`n(A\cup B\cup C) = n(A)+n(B)+n(C) - n(A\cap B) - n(B\cap C) - n(A\cap C) + n(A\cap B\cap C)`,
      fallbackHtml: 'n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C)',
      legend: [['n(A), n(B), n(C)', 'counts in each individual circle'], ['n(A∩B∩C)', 'triple overlap added back once at the end']],
      trap: 'Watch alternating signs (+ singles, − pairs, + triple) and check whether "neither/none" lies outside all circles.',
      intuition: 'Subtracting pairwise overlaps removes the triple center 3 times after adding it 3 times, so +n(A∩B∩C) restores it.'
    },

    // ==================== PROGRESSIONS (10 SLIDES) ====================
    {
      id: 'prog-ap-term',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Arithmetic Progression (nth Term)',
      latex: String.raw`L = a + (n - 1)d`,
      fallbackHtml: 'L = a + (n − 1)d',
      legend: [['a, L', 'first term and nth (last) term'], ['d', 'common difference a₂ − a₁ (+ increasing, − decreasing)'], ['n', 'term index']],
      trap: 'There are (n − 1) steps between the 1st and nth term, NOT n steps.',
      intuition: 'Stepping forward by fixed increment d exactly (n − 1) times reaches the nth term.'
    },
    {
      id: 'prog-ap-sum',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Arithmetic Progression Sum',
      latex: String.raw`S = \frac{n}{2}(a + L)`,
      fallbackHtml: 'S = (n / 2)(a + L)',
      legend: [['n', 'number of terms summed'], ['a, L', 'first and last terms (or substitute L = a + (n−1)d)']],
      trap: 'Verify n is the count of terms (n = (L − a)/d + 1), not just (L − a)/d.',
      intuition: 'Pairing first + last yields n/2 identical pairs each equal to (a + L).'
    },
    {
      id: 'prog-gp-term',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Geometric Progression (nth Term)',
      latex: String.raw`L = ar^{n-1}`,
      fallbackHtml: 'L = a · rⁿ⁻¹',
      legend: [['a, L', 'first term and nth term'], ['r', 'common ratio a₂ / a₁'], ['n', 'term index']],
      trap: 'The exponent is (n − 1), not n—the 5th term multiplies a by r⁴.',
      intuition: 'Multiplying the first term a by ratio r exactly (n − 1) times lands on term n.'
    },
    {
      id: 'prog-gp-sum',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Geometric Progression Finite Sum',
      latex: String.raw`S = \frac{a(1 - r^n)}{1 - r}`,
      fallbackHtml: 'S = a(1 − rⁿ) / (1 − r)',
      legend: [['a', 'first term'], ['r', 'common ratio (r ≠ 1)'], ['n', 'number of terms summed']],
      trap: 'When r > 1, flipping both signs to a(rⁿ − 1)/(r − 1) avoids double negatives.',
      intuition: 'Multiplying S by r shifts every term one slot so S − rS telescopes down to a(1 − rⁿ).'
    },
    {
      id: 'prog-gp-inf',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'area',
      title: 'Infinite Geometric Series Sum',
      latex: String.raw`S_\infty = \frac{a}{1 - r}`,
      fallbackHtml: 'S∞ = a / (1 − r)',
      legend: [['a', 'first term'], ['r', 'common ratio satisfying |r| < 1 for convergence']],
      trap: 'NEVER apply S∞ if |r| ≥ 1 (the series diverges). Classic application: total bouncing-ball distance.',
      intuition: 'As n → ∞ with |r| < 1, rⁿ vanishes to 0 in the finite GP sum, leaving a/(1 − r).'
    },
    {
      id: 'prog-hp-term',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Harmonic Progression (nth Term)',
      latex: String.raw`H_n = \frac{1}{a + (n - 1)d}`,
      fallbackHtml: 'Hₙ = 1 / [a + (n − 1)d]',
      legend: [['a, d', 'first term and common difference of the RECIPROCAL AP'], ['Hₙ', 'nth term of the harmonic sequence']],
      trap: 'There is no simple closed-form sum formula for HP—invert to AP, find the nth AP term, then take its reciprocal.',
      intuition: 'A harmonic progression is simply the term-by-term reciprocal of an arithmetic progression.'
    },
    {
      id: 'prog-am',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Arithmetic Mean (Two Terms)',
      latex: String.raw`\text{AM} = \frac{a + b}{2}`,
      fallbackHtml: 'AM = (a + b) / 2',
      legend: [['a, b', 'two flanking terms of an arithmetic sequence']],
      trap: 'For inserting k arithmetic means between a and b, there are n = k + 2 total terms so d = (b − a)/(k + 1).',
      intuition: 'Sits exactly halfway between a and b on a linear number line.'
    },
    {
      id: 'prog-gm',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Geometric Mean (Two Terms)',
      latex: String.raw`\text{GM} = \sqrt{ab}`,
      fallbackHtml: 'GM = √(ab)',
      legend: [['a, b', 'two positive flanking terms of a geometric sequence']],
      trap: 'Always satisfies HM ≤ GM ≤ AM for positive numbers a and b (equality only when a = b).',
      intuition: 'Multiplicative midpoint: the ratio GM/a equals b/GM.'
    },
    {
      id: 'prog-hm',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'Harmonic Mean (Two Terms)',
      latex: String.raw`\text{HM} = \frac{2ab}{a + b}`,
      fallbackHtml: 'HM = 2ab / (a + b)',
      legend: [['a, b', 'two positive quantities (e.g., speeds over equal distances)']],
      trap: 'Equal-distance round-trip average speed is ALWAYS the harmonic mean 2v₁v₂/(v₁ + v₂), never (v₁ + v₂)/2.',
      intuition: 'Reciprocal of the arithmetic mean of reciprocals 1/a and 1/b.'
    },
    {
      id: 'prog-mean-rel',
      subject: 'math', topics: ['progressions'], category: '2d', measure: 'length',
      title: 'AM–GM–HM Identity',
      latex: String.raw`\text{GM}^2 = \text{AM}\cdot\text{HM}`,
      fallbackHtml: 'GM² = AM × HM',
      legend: [['AM, GM, HM', 'arithmetic, geometric, and harmonic means of two positive numbers a, b']],
      trap: 'Valid strictly for TWO numbers a and b—fast board-exam shortcut whenever any two means are given.',
      intuition: 'Multiplying (a+b)/2 by 2ab/(a+b) cancels (a + b) and 2, leaving ab = GM².'
    },

    // ==================== TRIGONOMETRY & LOGARITHMS (17 SLIDES) ====================
    {
      id: 'trig-angles',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Angle Unit Conversions',
      latex: String.raw`1\text{ rev} = 2\pi\text{ rad} = 360^\circ = 400\text{ grad} = 6400\text{ mils}`,
      fallbackHtml: '1 rev = 2π rad = 360° = 400 grad = 6400 mils',
      legend: [['90° = 100 grad', 'π/2 rad (complementary sum = 90°, supplementary = 180°)'], ['1° = 60′', '1 minute = 60 seconds (DMS)']],
      trap: 'Do not confuse angular mil (1/6400 rev) with linear mil (0.001 in).',
      intuition: 'All angle units partition the exact same full revolution into different convenient tick counts.'
    },
    {
      id: 'trig-sin',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Right Triangle Sine (SOH)',
      latex: String.raw`\sin A = \frac{a}{c}`,
      fallbackHtml: 'sin A = opposite / hypotenuse = a / c',
      legend: [['a', 'side opposite angle A'], ['c', 'hypotenuse opposite the 90° angle'], ['csc A', 'reciprocal 1/sin A = c/a']],
      trap: 'Cofunction rule: sin A = cos(90° − A). Sine can never exceed 1 in a real right triangle.',
      intuition: 'Measures the vertical (opposite) fraction of the hypotenuse swept out by angle A.'
    },
    {
      id: 'trig-cos',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Right Triangle Cosine (CAH)',
      latex: String.raw`\cos A = \frac{b}{c}`,
      fallbackHtml: 'cos A = adjacent / hypotenuse = b / c',
      legend: [['b', 'side adjacent to angle A'], ['c', 'hypotenuse opposite the 90° angle'], ['sec A', 'reciprocal 1/cos A = c/b']],
      trap: 'Cosine is negative in Quadrants II and III (obtuse angles 90° < A < 180°).',
      intuition: 'Measures the horizontal (adjacent) projection of the hypotenuse onto the base leg.'
    },
    {
      id: 'trig-tan',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Right Triangle Tangent (TOA)',
      latex: String.raw`\tan A = \frac{a}{b}`,
      fallbackHtml: 'tan A = opposite / adjacent = a / b',
      legend: [['a, b', 'opposite and adjacent legs of right triangle'], ['cot A', 'reciprocal 1/tan A = b/a = cos A / sin A']],
      trap: 'Elevation is measured UP from horizontal; depression is measured DOWN from horizontal (equal by alternate interior angles).',
      intuition: 'Equals the exact slope (rise/run = sin A / cos A) of the hypotenuse.'
    },
    {
      id: 'trig-log-prod',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'length',
      title: 'Logarithm Product Law',
      latex: String.raw`\log(xy) = \log x + \log y`,
      fallbackHtml: 'log(xy) = log x + log y',
      legend: [['x, y', 'positive arguments (x > 0, y > 0)'], ['log', 'logarithm of any valid positive base b ≠ 1']],
      trap: 'log(x + y) does NOT equal log x + log y—multiplication inside splits into addition outside, never addition inside.',
      intuition: 'Since logs are exponents, multiplying powers adds their exponents.'
    },
    {
      id: 'trig-log-quot',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'length',
      title: 'Logarithm Quotient Law',
      latex: String.raw`\log\!\left(\frac{x}{y}\right) = \log x - \log y`,
      fallbackHtml: 'log(x / y) = log x − log y',
      legend: [['x, y', 'positive numerator and denominator'], ['log_b 1 = 0', 'and log_b b = 1']],
      trap: 'Do NOT confuse log(x/y) = log x − log y with (log x)/(log y).',
      intuition: 'Dividing powers subtracts their exponents.'
    },
    {
      id: 'trig-log-pow',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'length',
      title: 'Logarithm Power Law',
      latex: String.raw`\log(x^n) = n\log x`,
      fallbackHtml: 'log(xⁿ) = n · log x',
      legend: [['x', 'positive base inside the logarithm'], ['n', 'exponent brought down as a front multiplier']],
      trap: 'Applies to log(xⁿ), NOT to (log x)ⁿ. For nth roots, log(ⁿ√x) = (log x)/n.',
      intuition: 'Pulls unknown variables out of exponents so exponential equations solve linearly.'
    },
    {
      id: 'trig-log-base',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'length',
      title: 'Logarithm Change of Base',
      latex: String.raw`\log_b x = \frac{\ln x}{\ln b}`,
      fallbackHtml: 'log_b(x) = ln x / ln b',
      legend: [['b', 'original logarithm base (b > 0, b ≠ 1)'], ['ln', 'natural logarithm (base e; common log₁₀ works identically)']],
      trap: 'The argument x stays on TOP and the base b goes on the BOTTOM ("base on bottom").',
      intuition: 'Converts any custom base b into standard ln or log₁₀ keys available on every calculator.'
    },
    {
      id: 'trig-exp-decay',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'length',
      title: 'Exponential Growth & Decay',
      latex: String.raw`x = x_0 e^{kt}`,
      fallbackHtml: 'x = x₀ e^(kt)',
      legend: [['x₀', 'initial quantity at t = 0'], ['k', 'rate constant (k > 0 growth, k < 0 decay)'], ['t', 'elapsed time']],
      trap: 'On Canon F-789SGA, STAT MODE 3 → 5 (e EXP) solves growth/decay directly from two data points without solving for k.',
      intuition: 'Rate of change is proportional to current amount, producing constant percentage change per equal time interval.'
    },
    {
      id: 'trig-half-life',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'length',
      title: 'Radioactive Half-Life',
      latex: String.raw`t_{1/2} = -\frac{\ln 2}{k}`,
      fallbackHtml: 't₁/₂ = −ln(2) / k',
      legend: [['t₁/₂', 'time required for quantity x to decay to x₀ / 2'], ['k', 'negative decay rate constant (k < 0)']],
      trap: 'Since k is negative for decay, the leading minus sign ensures t₁/₂ is positive (ln 2 ≈ 0.6931).',
      intuition: 'Setting x = x₀/2 in x = x₀e^(kt) yields e^(kt) = 1/2, so t = ln(1/2)/k = −ln(2)/k.'
    },
    {
      id: 'trig-pyth-sin-cos',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Fundamental Pythagorean Identity',
      latex: String.raw`\sin^2\theta + \cos^2\theta = 1`,
      fallbackHtml: 'sin²θ + cos²θ = 1',
      legend: [['θ', 'any real angle (degrees or radians)']],
      trap: 'Rearranges cleanly to sin²θ = 1 − cos²θ and cos²θ = 1 − sin²θ for simplifying trig integrals and identities.',
      intuition: 'Every point (cos θ, sin θ) lies on the unit circle x² + y² = 1.'
    },
    {
      id: 'trig-pyth-tan-sec',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Tangent–Secant Identity',
      latex: String.raw`1 + \tan^2\theta = \sec^2\theta`,
      fallbackHtml: '1 + tan²θ = sec²θ',
      legend: [['tan θ, sec θ', 'sin θ / cos θ and 1 / cos θ']],
      trap: 'Notice sec²θ − tan²θ = 1 (NOT tan²θ − sec²θ = 1).',
      intuition: 'Obtained directly by dividing sin²θ + cos²θ = 1 through by cos²θ.'
    },
    {
      id: 'trig-pyth-cot-csc',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Cotangent–Cosecant Identity',
      latex: String.raw`1 + \cot^2\theta = \csc^2\theta`,
      fallbackHtml: '1 + cot²θ = csc²θ',
      legend: [['cot θ, csc θ', 'cos θ / sin θ and 1 / sin θ']],
      trap: 'Pair the "co-" functions together: cot² pairs with csc², while tan² pairs with sec².',
      intuition: 'Obtained directly by dividing sin²θ + cos²θ = 1 through by sin²θ.'
    },
    {
      id: 'trig-sum-sin',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Sine Sum & Difference Identity',
      latex: String.raw`\sin(x \pm y) = \sin x\cos y \pm \cos x\sin y`,
      fallbackHtml: 'sin(x ± y) = sin x cos y ± cos x sin y',
      legend: [['x, y', 'two angles being added or subtracted'], ['±', '+ for sin(x + y) keeps + | − for sin(x − y) keeps −']],
      trap: 'Sine keeps the SAME sign (+ stays +, − stays −) and mixes sin with cos in each term.',
      intuition: 'Decomposes compound angles into exact values of known angles like 30°, 45°, and 60°.'
    },
    {
      id: 'trig-sum-cos',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Cosine Sum & Difference Identity',
      latex: String.raw`\cos(x \pm y) = \cos x\cos y \mp \sin x\sin y`,
      fallbackHtml: 'cos(x ± y) = cos x cos y ∓ sin x sin y',
      legend: [['x, y', 'two angles being added or subtracted'], ['± / ∓', 'sign flips → + in cos(x + y) uses − | − in cos(x − y) uses +']],
      trap: 'Cosine FLIPS the sign: cos(x + y) has a MINUS between terms, and cos(x − y) has a PLUS.',
      intuition: 'Groups cos·cos together and sin·sin together with opposite sign.'
    },
    {
      id: 'trig-double-sin',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Double-Angle Sine Identity',
      latex: String.raw`\sin 2x = 2\sin x\cos x`,
      fallbackHtml: 'sin 2x = 2 sin x cos x',
      legend: [['x', 'half of the double angle 2x']],
      trap: 'sin(2x) does NOT equal 2 sin x—always include the cos x factor.',
      intuition: 'Setting y = x inside sin(x + y) gives sin x cos x + cos x sin x = 2 sin x cos x.'
    },
    {
      id: 'trig-double-cos',
      subject: 'math', topics: ['trigonometry'], category: '2d', measure: 'angle',
      title: 'Double-Angle Cosine Identity',
      latex: String.raw`\cos 2x = \cos^2 x - \sin^2 x`,
      fallbackHtml: 'cos 2x = cos²x − sin²x',
      legend: [['x', 'angle (equivalent forms → 2cos²x − 1 and 1 − 2sin²x)']],
      trap: 'Watch the minus sign: cos²x + sin²x = 1, whereas cos²x − sin²x = cos(2x).',
      intuition: 'Setting y = x inside cos(x + y) immediately yields cos²x − sin²x.'
    },

    // ==================== DAY 6 GEOMETRY ADDITIONS (3 SLIDES) ====================
    {
      id: 'polygon-diagonals',
      subject: 'math', topics: ['polygons'], category: '2d', measure: 'length',
      title: 'Diagonals of an n-Sided Polygon',
      latex: String.raw`D = \frac{n(n - 3)}{2}`,
      fallbackHtml: 'D = n(n − 3) / 2',
      legend: [['n', 'number of polygon sides/vertices'], ['D', 'total interior diagonals connecting non-adjacent vertices']],
      trap: 'Each vertex connects to (n − 3) others (excluding itself and 2 neighbors); always divide by 2 to avoid double-counting.',
      intuition: 'Counting all vertex-to-vertex chords except perimeter edges gives n(n − 3)/2 unique diagonals.'
    },
    {
      id: 'truncated-tri-prism',
      subject: 'math', topics: ['prisms-cylinders'], category: '2d', measure: 'volume',
      title: 'Volume of a Truncated Triangular Prism',
      latex: String.raw`V = A\left(\frac{h_1 + h_2 + h_3}{3}\right)`,
      fallbackHtml: 'V = A · (h₁ + h₂ + h₃) / 3',
      legend: [['A', 'area of the right cross-sectional base'], ['h₁, h₂, h₃', 'three parallel lateral edge lengths']],
      trap: 'A MUST be the right cross-sectional area perpendicular to edges h₁, h₂, h₃—not the slanted top cut face.',
      intuition: 'General prism rule: Volume equals right cross-section area times the average of the lateral edges.'
    },
    {
      id: 'truncated-cylinder',
      subject: 'math', topics: ['prisms-cylinders'], category: '2d', measure: 'volume',
      title: 'Volume of a Truncated Circular Cylinder',
      latex: String.raw`V = \pi r^2\left(\frac{h_1 + h_2}{2}\right)`,
      fallbackHtml: 'V = πr² · (h₁ + h₂) / 2',
      legend: [['r', 'radius of the circular right cross-section'], ['h₁, h₂', 'shortest and longest generator heights']],
      trap: 'Only valid when the oblique cut is a flat plane; (h₁ + h₂)/2 is the exact centerline height.',
      intuition: 'Stacking two identical truncated cylinders head-to-tail forms a full cylinder of height (h₁ + h₂).'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== 1-TO-1 FORMULA-MATCHED SVG DIAGRAMS (85) ====================
  if (!window.MeslDiagrams) return;

  const flowCard = (left, op, right, foot, colKey = 'accent') => (p, { wrap, box, arrow, mono }) => {
    const c = p[colKey] || p.accent;
    const cs = p[colKey + 'Soft'] || p.accentSoft;
    const ak = colKey === 'sage' ? 's' : 'a';
    return wrap(
      box(56, 152, 184, 84, left[0], { sub: left[1] }) +
      arrow(248, 194, 344, 194, ak, 2.6) +
      mono(296, 178, op, c, 13) +
      box(352, 152, 192, 84, right[0], { fill: cs, border: c, color: c, sub: right[1] }) +
      mono(300, 316, foot, p.muted, 12.5)
    );
  };

  window.MeslDiagrams.register({
    'alg-sig-figs': (p, { wrap, mono, pill }) => wrap(
      pill(300, 96, 'Scientific Notation Precision', { size: 12.5, h: 30 }) +
      `<rect x="114" y="156" width="164" height="66" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>
       <rect x="318" y="156" width="168" height="66" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
      mono(196, 196, 'a', p.sage, 22) +
      mono(298, 196, '×', p.stroke, 20) +
      mono(402, 196, '10ᵏ', p.accent, 22) +
      mono(196, 250, 'Mantissa (1 ≤ |a| < 10)', p.sage, 12) +
      mono(402, 250, 'Order of Magnitude', p.accent, 12) +
      pill(300, 336, 'Every digit in mantissa a is significant', { size: 12, h: 30 })
    ),

    'alg-diff-squares': (p, { hid, wrap, mono }) => wrap(
      `<rect x="160" y="88" width="240" height="240" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4"/>
       <rect x="310" y="88" width="90" height="90" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
      mono(280, 356, 'x', p.stroke, 16) + mono(136, 214, 'x', p.stroke, 16) +
      mono(355, 74, 'y', p.accent, 15) + mono(418, 138, 'y', p.accent, 15) +
      mono(355, 138, 'y²', p.accent, 15) + mono(240, 258, 'x² − y²', p.accent, 16)
    ),

    'alg-perfect-square': (p, { hid, wrap, mono }) => wrap(
      `<rect x="176" y="76" width="156" height="156" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2"/>
       <rect x="332" y="76" width="92" height="156" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>
       <rect x="176" y="232" width="156" height="92" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>
       <rect x="332" y="232" width="92" height="92" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2"/>
       <rect x="176" y="76" width="248" height="248" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>` +
      mono(254, 160, 'x²', p.accent, 18) + mono(378, 284, 'y²', p.ochre, 17) +
      mono(378, 158, 'xy', p.sage, 15) + mono(254, 282, 'xy', p.sage, 15) +
      mono(254, 354, 'x', p.stroke, 15) + mono(378, 354, 'y', p.ochre, 15) +
      mono(154, 158, 'x', p.stroke, 15) + mono(154, 282, 'y', p.ochre, 15) +
      mono(300, 392, '+ → (x + y)² (+2xy)  |  − → (x − y)² (−2xy)', p.muted, 11.5)
    ),

    'alg-factoring-cubes': flowCard(['x³ ± y³', 'Two cubes'], 'factors', ['(Linear)(Quad)', 'SOAP signs'], '+ → (x+y)(x²−xy+y²)  |  − → (x−y)(x²+xy+y²)'),
    'alg-binomial-cube': (p, { wrap, mono, box }) => wrap(
      `<polygon points="180,132 340,132 412,86 252,86" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2"/>
       <polygon points="180,132 340,132 340,292 180,292" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <polygon points="340,132 412,86 412,246 340,292" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2"/>
       <line x1="286" y1="132" x2="286" y2="292" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="5 4"/>
       <line x1="180" y1="238" x2="340" y2="238" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
      mono(232, 318, 'x', p.stroke, 15) + mono(314, 318, 'y', p.accent, 15) +
      mono(158, 190, 'x', p.stroke, 15) + mono(158, 268, 'y', p.accent, 15) +
      box(442, 164, 122, 74, 'Pascal Row 3', { sub: '1, 3, 3, 1', border: p.accent, color: p.accent }) +
      mono(300, 374, '+ → all positive  |  − → alternating (+, −, +, −)', p.muted, 12)
    ),

    'alg-trinomial-square': (p, { hid, wrap, math, mono }) => {
      const xs = [165, 287, 373], ws = [122, 86, 62];
      const ys = [72, 194, 280], hs = [122, 86, 62];
      const lbls = [['x²', 'xy', 'xz'], ['xy', 'y²', 'yz'], ['xz', 'yz', 'z²']];
      let cells = '';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const isDiag = r === c;
          const fill = isDiag
            ? (r === 0 ? `url(#${hid})` : r === 1 ? p.ochreSoft : p.accentSoft)
            : p.sageSoft;
          const border = isDiag
            ? (r === 1 ? p.ochre : p.accent)
            : p.sage;
          const col = isDiag
            ? (r === 1 ? p.ochre : p.accent)
            : p.sage;
          const cx = xs[c] + ws[c] / 2;
          const cy = ys[r] + hs[r] / 2 + 6;
          cells += `<rect x="${xs[c]}" y="${ys[r]}" width="${ws[c]}" height="${hs[r]}" fill="${fill}" stroke="${border}" stroke-width="2"/>`;
          cells += isDiag
            ? math(cx, cy, lbls[r][c], col, r === 0 ? 21 : r === 1 ? 19 : 17)
            : mono(cx, cy - 1, lbls[r][c], col, 14.5);
        }
      }
      return wrap(
        cells +
        `<rect x="165" y="72" width="270" height="270" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>` +
        mono(226, 368, 'x', p.stroke, 15) +
        mono(330, 368, 'y', p.ochre, 15) +
        mono(404, 368, 'z', p.accent, 15) +
        mono(144, 138, 'x', p.stroke, 15) +
        mono(144, 242, 'y', p.ochre, 15) +
        mono(144, 316, 'z', p.accent, 15)
      );
    },

    'alg-exp-product':  flowCard(['xᵃ · xᵇ', 'Same base x'], 'add', ['x^(a + b)', 'Sum powers'], 'Multiplying same bases adds exponents'),
    'alg-exp-quotient': flowCard(['xᵃ / xᵇ', 'Same base x'], 'subtract', ['x^(a − b)', 'Diff powers'], 'Dividing same bases subtracts exponents', 'sage'),
    'alg-exp-power':    flowCard(['(xᵃ)ᵇ', 'Nested power'], 'multiply', ['x^(a · b)', 'Product power'], 'Power of a power multiplies exponents'),
    'alg-exp-radical':  flowCard(['x^(a / b)', 'Fractional exp'], 'root b', ['ᵇ√(xᵃ)', 'Radical form'], 'Denominator b is the root index', 'sage'),
    'alg-exp-negative': flowCard(['x⁻ᵃ', 'Negative exp'], 'invert', ['1 / xᵃ', 'Reciprocal'], 'Negative exponent flips base across fraction bar'),

    'alg-quadratic': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 300 + x * 72, sy = y => 264 - y * 36;
      return wrap(
        axes(300, 264, 82, 518, 66, 344) +
        curve(x => [x, x * x - 2.25], -2.2, 2.2, 50, sx, sy, p.accent, 2.8) +
        `<line x1="300" y1="86" x2="300" y2="344" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="6 5"/>
         <circle cx="${sx(-1.5)}" cy="264" r="6" fill="${p.accent}"/>
         <circle cx="${sx(1.5)}" cy="264" r="6" fill="${p.accent}"/>` +
        mono(sx(-1.5), 290, 'x₁', p.accent, 15) + mono(sx(1.5), 290, 'x₂', p.accent, 15) +
        mono(300, 368, '+ → root x₁  |  − → root x₂  (ax² + bx + c = 0)', p.muted, 12)
      );
    },

    'alg-discriminant': (p, { wrap, box, mono }) => wrap(
      box(48, 126, 152, 92, 'Δ > 0', { fill: p.sageSoft, border: p.sage, color: p.sage, size: 17, sub: '2 Real Roots' }) +
      box(224, 126, 152, 92, 'Δ = 0', { fill: p.ochreSoft, border: p.ochre, color: p.ochre, size: 17, sub: '1 Equal Root' }) +
      box(400, 126, 152, 92, 'Δ < 0', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 17, sub: 'Complex Roots' }) +
      mono(300, 304, 'Sign of Δ = b² − 4ac classifies quadratic roots', p.muted, 12.5)
    ),

    'alg-vieta-sum': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 260 + x * 68, sy = y => 256 - y * 34;
      return wrap(
        axes(260, 256, 82, 518, 72, 340) +
        curve(x => [x, (x + 1) * (x - 2.4)], -1.8, 3.2, 50, sx, sy, p.sage, 2.8) +
        `<circle cx="${sx(-1)}" cy="256" r="6" fill="${p.accent}"/>
         <circle cx="${sx(2.4)}" cy="256" r="6" fill="${p.accent}"/>
         <circle cx="${sx(0.7)}" cy="256" r="5" fill="${p.sage}"/>` +
        mono(sx(-1), 284, 'x₁', p.accent, 15) + mono(sx(2.4), 284, 'x₂', p.accent, 15) +
        mono(300, 370, 'Sum of roots x₁ + x₂ = 2 × vertex x-coordinate', p.muted, 12.5)
      );
    },

    'alg-vieta-prod': flowCard(['x₁ · x₂', 'Root product'], 'equals', ['c / a', 'Ratio of c to a'], 'Constant term divided by leading coefficient a', 'sage'),

    'alg-matrix-cofactor': (p, { wrap, mono }) => wrap(
      `<rect x="196" y="96" width="208" height="208" rx="12" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
      [['+', '−', '+'], ['−', '+', '−'], ['+', '−', '+']].map((row, r) =>
        row.map((s, c) => mono(238 + c * 62, 148 + r * 62, s, s === '+' ? p.sage : p.accent, 24)).join('')
      ).join('') +
      mono(300, 348, 'Checkerboard sign (−1)^(i+j) applied to minor Mᵢⱼ', p.muted, 12.5)
    ),
    'alg-matrix-adjoint': flowCard(['Cofactor C', 'Rows → Cols'], 'transpose', ['adj(A) = Cᵀ', 'Adjoint Matrix'], 'Swap row i with column i to form adj(A)'),
    'alg-matrix-inverse': flowCard(['adj(A)', 'Adjoint Cᵀ'], '÷ |A|', ['A⁻¹', 'Inverse Matrix'], 'Requires non-zero determinant |A| ≠ 0', 'sage'),

    'alg-complex-polar': (p, { wrap, axes, mono, math }) => wrap(
      axes(148, 312, 86, 514, 72, 354, 'Re', 'Im') +
      `<line x1="148" y1="312" x2="412" y2="128" stroke="${p.accent}" stroke-width="3"/>
       <line x1="412" y1="128" x2="412" y2="312" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 5"/>
       <line x1="148" y1="312" x2="412" y2="312" stroke="${p.stroke}" stroke-width="2.6"/>
       <path d="M 222,312 A 74,74 0 0 0 208,270" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>
       <circle cx="412" cy="128" r="6" fill="${p.accent}"/>` +
      math(268, 202, 'r', p.accent, 22) + math(280, 338, 'a', p.stroke, 20) +
      math(432, 226, 'b', p.sage, 20) + math(244, 292, '&theta;', p.ochre, 20) +
      mono(424, 112, 'Z(a, b)', p.accent, 13.5, 'start')
    ),

    'alg-complex-modulus': (p, { wrap, axes, mono, math }) => wrap(
      axes(148, 312, 86, 514, 72, 354, 'Re', 'Im') +
      `<line x1="148" y1="312" x2="412" y2="128" stroke="${p.accent}" stroke-width="3.4"/>
       <line x1="412" y1="128" x2="412" y2="312" stroke="${p.sage}" stroke-width="2.4"/>
       <line x1="148" y1="312" x2="412" y2="312" stroke="${p.stroke}" stroke-width="2.4"/>
       <polyline points="394,312 394,294 412,294" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>
       <circle cx="412" cy="128" r="6" fill="${p.accent}"/>` +
      math(268, 202, 'r', p.accent, 24) + math(280, 338, 'a', p.stroke, 20) + math(432, 226, 'b', p.sage, 20) +
      mono(300, 380, 'Modulus r is the radial distance from origin to (a, b)', p.muted, 12)
    ),

    'alg-complex-arg': (p, { wrap, axes, mono, math }) => wrap(
      axes(148, 312, 86, 514, 72, 354, 'Re', 'Im') +
      `<line x1="148" y1="312" x2="412" y2="128" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="412" y1="128" x2="412" y2="312" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="5 4"/>
       <path d="M 232,312 A 84,84 0 0 0 216,264" fill="none" stroke="${p.accent}" stroke-width="3.2"/>
       <circle cx="412" cy="128" r="5.5" fill="${p.accent}"/>` +
      math(250, 294, '&theta;', p.accent, 23) + math(280, 338, 'a', p.stroke, 20) + math(432, 226, 'b', p.sage, 20) +
      mono(300, 380, 'Argument angle θ measured from +Re axis', p.muted, 12)
    ),

    'alg-demoivre': (p, { wrap, axes, arrow, math, mono }) => wrap(
      axes(196, 304, 96, 504, 72, 348, 'Re', 'Im') +
      arrow(196, 304, 318, 256, 's', 2.6) +
      arrow(196, 304, 286, 102, 'a', 3.2) +
      `<path d="M 262,304 A 66,66 0 0 0 257,280" fill="none" stroke="${p.sage}" stroke-width="2.2"/>
       <path d="M 294,304 A 98,98 0 0 0 238,216" fill="none" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="5 4"/>` +
      math(272, 292, '&theta;', p.sage, 18) + mono(306, 204, 'nθ', p.accent, 14) +
      mono(330, 254, 'Z (r)', p.sage, 13, 'start') + mono(298, 102, 'Zⁿ (rⁿ)', p.accent, 14, 'start')
    ),

    'alg-demoivre-roots': (p, { wrap, axes, mono }) => {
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
        spokes + mono(300, 376, 'k roots spaced equally by 360° / k on radius r^(1/k)', p.muted, 12)
      );
    },

    'alg-vector-dot': (p, { wrap, arrow, math, mono }) => wrap(
      arrow(120, 286, 466, 286, 'k', 3) + arrow(120, 286, 362, 118, 'a', 3) +
      `<line x1="362" y1="118" x2="362" y2="286" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
       <line x1="120" y1="286" x2="362" y2="286" stroke="${p.sage}" stroke-width="4"/>
       <path d="M 196,286 A 76,76 0 0 0 182,243" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>` +
      math(224, 186, 'A', p.accent, 22) + math(450, 314, 'B', p.stroke, 22) +
      math(212, 266, '&theta;', p.ochre, 20) + mono(241, 314, 'projection along B', p.sage, 12.5)
    ),

    'alg-vector-dot-comp': flowCard(['(aₓ, aᵧ, a_z)', 'Vector A'], '·', ['aₓbₓ+aᵧbᵧ+a_zb_z', 'Scalar Sum'], 'Multiply matching axis components and add', 'sage'),

    'alg-vector-cross': (p, { hid, wrap, arrow, math, mono }) => wrap(
      `<polygon points="154,296 364,296 448,214 238,214" fill="url(#${hid})" stroke="${p.muted}" stroke-width="1.6"/>` +
      arrow(154, 296, 360, 296, 'k', 2.8) + arrow(154, 296, 236, 216, 's', 2.8) + arrow(154, 296, 154, 98, 'a', 3.2) +
      `<polyline points="154,278 172,278 172,296" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>` +
      math(264, 322, 'A', p.stroke, 21) + math(182, 244, 'B', p.sage, 21) + mono(170, 114, 'Normal (A × B)', p.accent, 13.5, 'start')
    ),

    'alg-vector-cross-mag': (p, { hid, wrap, arrow, math, mono }) => wrap(
      `<polygon points="124,308 386,308 476,154 214,154" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.2"/>` +
      arrow(124, 308, 382, 308, 'k', 2.8) + arrow(124, 308, 212, 158, 's', 2.8) +
      `<path d="M 192,308 A 68,68 0 0 0 158,249" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>` +
      math(256, 336, '|A|', p.stroke, 20) + math(148, 222, '|B|', p.sage, 20) +
      math(202, 288, '&theta;', p.ochre, 20) + mono(304, 236, 'Area = |A × B|', p.accent, 14)
    ),

    'alg-rate-dist': (p, { wrap, arrow, mono }) => wrap(
      `<line x1="92" y1="210" x2="508" y2="210" stroke="${p.stroke}" stroke-width="2.8"/>
       <circle cx="92" cy="210" r="6" fill="${p.stroke}"/>
       <circle cx="508" cy="210" r="6" fill="${p.accent}"/>` +
      arrow(92, 162, 502, 162, 'a', 2.6) +
      mono(300, 144, 'Constant Velocity v over Time t', p.accent, 13.5) +
      mono(300, 248, 'Distance S', p.stroke, 15)
    ),

    'alg-rate-avg': (p, { wrap, arrow, mono, box }) => wrap(
      `<line x1="68" y1="210" x2="532" y2="210" stroke="${p.stroke}" stroke-width="2.6"/>
       <circle cx="68" cy="210" r="6" fill="${p.stroke}"/><circle cx="288" cy="210" r="6" fill="${p.accent}"/><circle cx="532" cy="210" r="6" fill="${p.sage}"/>` +
      box(106, 118, 146, 58, 'Segment 1', { sub: 'S₁, t₁', border: p.accent, color: p.accent }) +
      box(336, 118, 154, 58, 'Segment 2', { sub: 'S₂, t₂', border: p.sage, color: p.sage }) +
      arrow(68, 252, 526, 252, 'k', 2.2) + mono(300, 282, 'Total Distance (S₁ + S₂) ÷ Total Time (t₁ + t₂)', p.stroke, 12.5)
    ),

    'alg-work-rate': (p, { wrap, arrow, box }) => wrap(
      box(62, 108, 144, 62, 'Worker A', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'rate 1 / A' }) +
      box(62, 232, 144, 62, 'Worker B', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'rate 1 / B' }) +
      arrow(212, 139, 318, 184, 's', 2.4) + arrow(212, 263, 318, 218, 's', 2.4) +
      box(326, 154, 186, 92, '1 Full Job', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Combined Time T' })
    ),

    'alg-work-sim': (p, { wrap, arrow, box, mono }) => wrap(
      box(56, 108, 168, 62, 'Crew A (A units)', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'rate A / t₁' }) +
      box(56, 232, 168, 62, 'Crew B (B units)', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'rate B / t₂' }) +
      arrow(232, 139, 336, 184, 's', 2.4) + arrow(232, 263, 336, 218, 's', 2.4) +
      box(344, 154, 196, 92, '1 Complete Job', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Duration t' }) +
      mono(300, 344, 'Simultaneous work fraction over time t equals 1', p.muted, 12)
    ),

    'alg-mixture': (p, { wrap, arrow, box, mono }) => wrap(
      box(52, 110, 148, 66, 'Stream 1', { sub: 'm₁ · %x₁', border: p.sage, fill: p.sageSoft, color: p.sage }) +
      box(52, 230, 148, 66, 'Stream 2', { sub: 'm₂ · %x₂', border: p.accent, fill: p.accentSoft, color: p.accent }) +
      arrow(208, 143, 304, 188, 's', 2.4) + arrow(208, 263, 304, 218, 'a', 2.4) +
      box(314, 158, 224, 90, 'Final Mixture', { sub: '(m₁ ± m₂) · %x₃', size: 15 }) +
      mono(300, 344, '+ → add / mix stream 2  |  − → remove / evaporate', p.muted, 12)
    ),

    'alg-clock': (p, { wrap, mono, math }) => {
      const cx = 300, cy = 204, R = 126;
      let ticks = '';
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6 - Math.PI / 2;
        ticks += `<line x1="${(cx + (R - 14) * Math.cos(a)).toFixed(1)}" y1="${(cy + (R - 14) * Math.sin(a)).toFixed(1)}" x2="${(cx + (R - 4) * Math.cos(a)).toFixed(1)}" y2="${(cy + (R - 4) * Math.sin(a)).toFixed(1)}" stroke="${p.stroke}" stroke-width="${i % 3 === 0 ? 2.6 : 1.4}"/>`;
      }
      return wrap(
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.4"/>` + ticks +
        mono(cx, cy - R + 28, '12', p.muted, 13) + mono(cx + R - 24, cy + 5, '3', p.muted, 13) +
        `<line x1="${cx}" y1="${cy}" x2="${cx + 68}" y2="${cy + 20}" stroke="${p.stroke}" stroke-width="4.4" stroke-linecap="round"/>
         <line x1="${cx}" y1="${cy}" x2="${cx - 56}" y2="${cy + 86}" stroke="${p.accent}" stroke-width="3" stroke-linecap="round"/>
         <path d="M ${cx + 42},${cy + 12} A 44,44 0 0 1 ${cx - 24},${cy + 36}" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
         <circle cx="${cx}" cy="${cy}" r="5" fill="${p.accent}"/>` +
        math(cx + 12, cy + 58, '&theta;', p.sage, 20) +
        mono(300, 368, '+ → minute hand ahead  |  − → minute hand behind', p.muted, 12)
      );
    },

    'alg-var-direct': (p, { wrap, axes, curve, mono }) => wrap(
      axes(112, 316, 82, 514, 72, 344, 'y', 'x') +
      curve(t => [t, t * 0.9], 0, 4.2, 20, x => 112 + x * 88, y => 316 - y * 54, p.sage, 3) +
      mono(278, 134, 'Linear slope k', p.sage, 14) +
      mono(300, 374, 'Direct Variation → x scales linearly with y', p.muted, 12)
    ),

    'alg-var-inverse': (p, { wrap, axes, curve, mono }) => wrap(
      axes(112, 316, 82, 514, 72, 344, 'y', 'x') +
      curve(t => [t, 2.2 / t], 0.55, 4.3, 50, x => 112 + x * 88, y => 316 - y * 54, p.accent, 3) +
      mono(444, 248, 'Hyperbola (xy = k)', p.accent, 13.5) +
      mono(300, 374, 'Inverse Variation → larger y yields smaller x', p.muted, 12)
    ),

    'alg-var-joint': flowCard(['y / z²', 'Direct y | Inv z²'], '× k', ['x', 'Combined State'], 'Direct factor in numerator | inverse factor in denominator'),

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
      return wrap(out + mono(300, 378, 'Row n expands (x + y)ⁿ into n + 1 terms', p.muted, 12));
    },

    'alg-binomial-term': (p, { wrap, box, mono }) => wrap(
      box(56, 158, 96, 72, 'T₁', { sub: 'r = 0' }) +
      box(168, 158, 96, 72, 'T₂', { sub: 'r = 1' }) +
      mono(292, 198, '···', p.muted, 20) +
      box(322, 158, 126, 72, 'T_(r+1)', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'index r' }) +
      box(464, 158, 86, 72, 'T_(n+1)', { sub: 'r = n' }) +
      mono(300, 312, 'General (r + 1)th term uses index r = term − 1', p.muted, 12.5)
    ),

    'alg-pf-linear':    flowCard(['P(x) / [(ax+b)(cx+d)]', 'Distinct Linear'], 'split', ['A/(ax+b) + B/(cx+d)', 'Constants A, B'], 'One constant numerator per distinct linear factor'),
    'alg-pf-repeated':  flowCard(['P(x) / (ax+b)ᵏ', 'Multiplicity k'], 'split', ['u¹, u², ..., uᵏ', 'All k powers'], 'Include every power from 1 up to multiplicity k', 'sage'),
    'alg-pf-quadratic': flowCard(['P(x) / (ax²+bx+c)', 'Irreducible Quad'], 'split', ['(Bx + C) / quad', 'Linear Numerator'], 'Irreducible quadratic requires linear numerator Bx + C'),

    'stat-perm': (p, { wrap, box, mono }) => wrap(
      box(66, 154, 108, 76, 'Pos 1', { sub: 'n ways', border: p.accent, fill: p.accentSoft, color: p.accent }) +
      box(198, 154, 108, 76, 'Pos 2', { sub: 'n − 1 ways', border: p.sage, fill: p.sageSoft, color: p.sage }) +
      mono(338, 198, '···', p.muted, 22) +
      box(370, 154, 158, 76, 'Pos r', { sub: 'n − r + 1 ways' }) +
      mono(300, 304, 'Ordered sequence → ABC ≠ ACB', p.stroke, 13.5)
    ),

    'stat-perm-alike': (p, { wrap, mono }) => wrap(
      ['B', 'A', 'N', 'A', 'N', 'A'].map((ch, i) => {
        const x = 76 + i * 76;
        const col = ch === 'A' ? p.accent : ch === 'N' ? p.sage : p.stroke;
        return `<rect x="${x}" y="156" width="58" height="58" rx="8" fill="${p.well}" stroke="${col}" stroke-width="2"/>` + mono(x + 29, 192, ch, col, 18);
      }).join('') +
      mono(300, 286, 'Divide n! by each repeating group factorial', p.muted, 12.5)
    ),

    'stat-perm-circle': (p, { wrap, mono }) => wrap(
      `<circle cx="300" cy="196" r="88" fill="none" stroke="${p.stroke}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
      [0, 1, 2, 3, 4].map(i => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / 5;
        return `<circle cx="${(300 + 88 * Math.cos(a)).toFixed(1)}" cy="${(196 + 88 * Math.sin(a)).toFixed(1)}" r="14" fill="${i === 0 ? p.accentSoft : p.well}" stroke="${i === 0 ? p.accent : p.stroke}" stroke-width="2"/>`;
      }).join('') +
      mono(300, 113, '1', p.accent, 13) +
      mono(300, 348, 'Fix 1 anchor seat, permute remaining (n − 1)', p.muted, 12)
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
      txt(182, 204, 'Event A', p.accent, 15) + txt(418, 204, 'Event B', p.sage, 15) + mono(300, 204, 'A ∩ B', p.stroke, 14) +
      mono(300, 356, 'Union = A + B minus shared intersection', p.muted, 12.5)
    ),

    'stat-prob-comp': (p, { wrap, txt, mono }) => wrap(
      `<rect x="86" y="102" width="428" height="200" rx="12" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <circle cx="236" cy="202" r="76" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
      txt(236, 208, 'Event E', p.accent, 16) + txt(416, 208, 'not E', p.stroke, 16) +
      mono(300, 354, 'Sample Space Total Probability = 1.0', p.muted, 12.5)
    ),

    'stat-expectation': flowCard(['Probability P', '0 ≤ P ≤ 1'], '× Value V', ['Expected E', 'Long-run avg'], 'Expected payoff equals probability times outcome value', 'sage'),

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

    'stat-mean': (p, { wrap, mono }) => {
      const vals = [4, 6, 8, 12];
      let bars = `<line x1="84" y1="324" x2="516" y2="324" stroke="${p.stroke}" stroke-width="2.2"/>`;
      vals.forEach((v, i) => {
        const x = 122 + i * 96, bh = v * 15, y = 324 - bh;
        bars += `<rect x="${x}" y="${y}" width="60" height="${bh}" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>`
          + mono(x + 30, 346, `x${i + 1}`, p.muted, 12);
      });
      return wrap(bars + `<line x1="84" y1="211" x2="516" y2="211" stroke="${p.sage}" stroke-width="2.6" stroke-dasharray="6 4"/>` +
        mono(512, 196, 'Arithmetic Mean x̄', p.sage, 13, 'end'));
    },

    'stat-rms': (p, { wrap, mono }) => {
      const vals = [4, 6, 8, 12];
      let bars = `<line x1="84" y1="324" x2="516" y2="324" stroke="${p.stroke}" stroke-width="2.2"/>`;
      vals.forEach((v, i) => {
        const x = 122 + i * 96, bh = v * 15, y = 324 - bh;
        bars += `<rect x="${x}" y="${y}" width="60" height="${bh}" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>`
          + mono(x + 30, 346, `x${i + 1}`, p.muted, 12);
      });
      return wrap(bars + `<line x1="84" y1="196" x2="516" y2="196" stroke="${p.accent}" stroke-width="2.8" stroke-dasharray="6 4"/>` +
        mono(512, 180, 'Root Mean Square (RMS)', p.accent, 13, 'end'));
    },

    'stat-sd-pop': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 300 + x * 62, sy = y => 312 - y * 200;
      return wrap(
        axes(300, 312, 74, 526, 78, 340, 'x', '') +
        curve(x => [x, Math.exp(-0.5 * x * x)], -3.1, 3.1, 70, sx, sy, p.accent, 2.8) +
        `<line x1="${sx(-1)}" y1="190" x2="${sx(-1)}" y2="312" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>
         <line x1="${sx(1)}" y1="190" x2="${sx(1)}" y2="312" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>` +
        mono(300, 336, 'x̄', p.stroke, 15) + mono(sx(-1), 336, '−σ', p.sage, 13) + mono(sx(1), 336, '+σ', p.sage, 13) +
        mono(300, 376, 'Population spread σ (divide by n)', p.muted, 12)
      );
    },

    'stat-sd-sample': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 300 + x * 62, sy = y => 312 - y * 200;
      return wrap(
        axes(300, 312, 74, 526, 78, 340, 'x', '') +
        curve(x => [x, Math.exp(-0.5 * x * x)], -3.1, 3.1, 70, sx, sy, p.sage, 2.8) +
        `<line x1="${sx(-1)}" y1="190" x2="${sx(-1)}" y2="312" stroke="${p.accent}" stroke-width="2" stroke-dasharray="5 4"/>
         <line x1="${sx(1)}" y1="190" x2="${sx(1)}" y2="312" stroke="${p.accent}" stroke-width="2" stroke-dasharray="5 4"/>` +
        mono(300, 336, 'x̄', p.stroke, 15) + mono(sx(-1), 336, '−s', p.accent, 13) + mono(sx(1), 336, '+s', p.accent, 13) +
        mono(300, 376, 'Sample spread s (Bessel denominator n − 1)', p.muted, 12)
      );
    },

    'stat-variance': flowCard(['Std. Dev. (s)', 'Linear units'], 'square', ['Variance (s²)', 'Squared units'], 'Variance measures average squared deviation from mean'),

    'stat-venn3': (p, { wrap, txt, mono }) => wrap(
      `<circle cx="242" cy="176" r="88" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>
       <circle cx="358" cy="176" r="88" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>
       <circle cx="300" cy="264" r="88" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
      txt(206, 154, 'A', p.accent, 18) + txt(394, 154, 'B', p.sage, 18) + txt(300, 316, 'C', p.ochre, 18) +
      mono(300, 212, 'A∩B∩C', p.stroke, 11.5)
    ),

    'prog-ap-term': (p, { wrap, mono }) => {
      let inner = `<line x1="76" y1="322" x2="524" y2="322" stroke="${p.stroke}" stroke-width="2.2"/>`;
      for (let i = 0; i < 5; i++) {
        const x = 110 + i * 86, bh = 54 + i * 42, y = 322 - bh;
        inner += `<rect x="${x}" y="${y}" width="54" height="${bh}" rx="6" fill="${i === 0 || i === 4 ? p.accentSoft : p.well}" stroke="${i === 0 || i === 4 ? p.accent : p.stroke}" stroke-width="1.8"/>`
          + mono(x + 27, 344, i === 0 ? 'a' : i === 4 ? 'L' : `a${i + 1}`, p.stroke, 12.5);
        if (i < 4) inner += mono(x + 70, y - 10, '+d', p.sage, 12);
      }
      return wrap(inner + mono(300, 82, 'nth term L reached after (n − 1) steps of +d', p.muted, 12.5));
    },

    'prog-ap-sum': (p, { wrap, box, mono }) => wrap(
      box(86, 158, 96, 68, 'a', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: '1st' }) +
      box(200, 158, 86, 68, 'a₂') +
      mono(310, 198, '···', p.muted, 20) +
      box(336, 158, 86, 68, 'aₙ₋₁') +
      box(438, 158, 96, 68, 'L', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'last' }) +
      `<path d="M 134,152 Q 310,76 486,152" fill="none" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
      mono(310, 96, 'n/2 equal pairs of (a + L)', p.sage, 13) +
      mono(300, 314, 'Arithmetic series total sum S', p.muted, 12.5)
    ),

    'prog-gp-term': (p, { wrap, mono }) => {
      const hs = [18, 36, 72, 144, 224];
      let inner = `<line x1="76" y1="326" x2="524" y2="326" stroke="${p.stroke}" stroke-width="2.2"/>`;
      hs.forEach((bh, i) => {
        const x = 110 + i * 86, y = 326 - bh;
        inner += `<rect x="${x}" y="${y}" width="54" height="${bh}" rx="6" fill="${i === 4 ? p.accentSoft : p.well}" stroke="${i === 4 ? p.accent : p.stroke}" stroke-width="1.8"/>`
          + mono(x + 27, 348, i === 0 ? 'a' : i === 4 ? 'L' : `ar^${i}`, p.stroke, 11.5);
        if (i < 4) inner += mono(x + 70, y - 8, '×r', p.accent, 12);
      });
      return wrap(inner + mono(300, 80, 'nth term L reached after (n − 1) multiplications by r', p.muted, 12.5));
    },

    'prog-gp-sum': (p, { wrap, mono }) => {
      const hs = [32, 60, 108, 180];
      let inner = `<line x1="96" y1="322" x2="504" y2="322" stroke="${p.stroke}" stroke-width="2.2"/>`;
      hs.forEach((bh, i) => {
        const x = 134 + i * 94, y = 322 - bh;
        inner += `<rect x="${x}" y="${y}" width="64" height="${bh}" rx="6" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>`
          + mono(x + 32, 344, i === 0 ? 'a' : `ar^${i}`, p.stroke, 12);
      });
      return wrap(inner + mono(300, 86, 'Finite Sum S of first n geometric terms', p.sage, 13.5));
    },

    'prog-gp-inf': (p, { wrap, mono }) => {
      const ws = [210, 105, 52, 26, 13];
      let x = 96, out = '';
      ws.forEach((w, i) => {
        out += `<rect x="${x}" y="148" width="${w}" height="106" fill="${i % 2 === 0 ? p.accentSoft : p.sageSoft}" stroke="${p.stroke}" stroke-width="1.8"/>`;
        if (w >= 48) out += mono(x + w / 2, 206, i === 0 ? 'a' : `ar^${i}`, p.stroke, 12.5);
        x += w;
      });
      return wrap(out + mono(300, 114, 'Shrinking geometric segments (|r| < 1)', p.stroke, 13) + mono(300, 304, 'Converges to finite sum S∞', p.accent, 13));
    },

    'prog-hp-term': flowCard(['AP → a + (n−1)d', 'Linear step d'], 'invert', ['HP → Hₙ', '1 / AP term'], 'Invert to AP, find nth term, then invert back', 'sage'),

    'prog-am': (p, { wrap, mono }) => wrap(
      `<line x1="104" y1="210" x2="496" y2="210" stroke="${p.stroke}" stroke-width="2.4"/>
       <circle cx="132" cy="210" r="6" fill="${p.stroke}"/><circle cx="468" cy="210" r="6" fill="${p.stroke}"/>
       <circle cx="300" cy="210" r="8" fill="${p.accent}"/>` +
      mono(132, 240, 'a', p.stroke, 15) + mono(468, 240, 'b', p.stroke, 15) + mono(300, 182, 'AM (Midpoint)', p.accent, 14)
    ),

    'prog-gm': (p, { wrap, mono }) => wrap(
      `<line x1="104" y1="210" x2="496" y2="210" stroke="${p.stroke}" stroke-width="2.4"/>
       <circle cx="132" cy="210" r="6" fill="${p.stroke}"/><circle cx="468" cy="210" r="6" fill="${p.stroke}"/>
       <circle cx="268" cy="210" r="8" fill="${p.sage}"/>` +
      mono(132, 240, 'a', p.stroke, 15) + mono(468, 240, 'b', p.stroke, 15) + mono(268, 182, 'GM = √(ab)', p.sage, 14)
    ),

    'prog-hm': (p, { wrap, mono }) => wrap(
      `<line x1="104" y1="210" x2="496" y2="210" stroke="${p.stroke}" stroke-width="2.4"/>
       <circle cx="132" cy="210" r="6" fill="${p.stroke}"/><circle cx="468" cy="210" r="6" fill="${p.stroke}"/>
       <circle cx="222" cy="210" r="8" fill="${p.ochre}"/>` +
      mono(132, 240, 'a', p.stroke, 15) + mono(468, 240, 'b', p.stroke, 15) + mono(222, 182, 'HM', p.ochre, 14)
    ),

    'prog-mean-rel': (p, { wrap, mono }) => wrap(
      `<line x1="88" y1="210" x2="512" y2="210" stroke="${p.stroke}" stroke-width="2.4"/>
       <circle cx="116" cy="210" r="6" fill="${p.stroke}"/><circle cx="484" cy="210" r="6" fill="${p.stroke}"/>
       <circle cx="222" cy="210" r="7" fill="${p.ochre}"/><circle cx="268" cy="210" r="7" fill="${p.sage}"/><circle cx="300" cy="210" r="7" fill="${p.accent}"/>` +
      mono(116, 240, 'a', p.stroke, 15) + mono(484, 240, 'b', p.stroke, 15) +
      mono(210, 180, 'HM', p.ochre, 13) + mono(268, 246, 'GM', p.sage, 13) + mono(314, 180, 'AM', p.accent, 13) +
      mono(300, 336, 'HM < GM < AM for positive a ≠ b', p.muted, 12.5)
    ),

    'trig-angles': (p, { wrap, mono }) => {
      const cx = 300, cy = 204, R = 114;
      return wrap(
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
         <line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${p.muted}" stroke-dasharray="5 4"/>
         <line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="${p.muted}" stroke-dasharray="5 4"/>
         <path d="M ${cx + R},${cy} A ${R},${R} 0 0 0 ${cx},${cy - R}" fill="none" stroke="${p.accent}" stroke-width="4.5"/>` +
        mono(cx + R + 16, cy + 5, '0°', p.stroke, 13, 'start') +
        mono(cx, cy - R - 14, '90° | 100 grad', p.accent, 12.5) +
        mono(cx - R - 16, cy + 5, '180°', p.stroke, 13, 'end') +
        mono(cx, cy + R + 24, '270°', p.muted, 12.5)
      );
    },

    'trig-sin': (p, { hid, wrap, math }) => wrap(
      `<polygon points="116,326 466,326 466,102" fill="url(#${hid})" stroke="${p.muted}" stroke-width="1.8" stroke-linejoin="round"/>
       <line x1="466" y1="102" x2="466" y2="326" stroke="${p.accent}" stroke-width="3.6"/>
       <line x1="116" y1="326" x2="466" y2="102" stroke="${p.sage}" stroke-width="3.6"/>
       <polyline points="442,326 442,302 466,302" fill="none" stroke="${p.stroke}" stroke-width="2"/>
       <path d="M 188,326 A 72,72 0 0 0 176,287" fill="none" stroke="${p.ochre}" stroke-width="2.6"/>` +
      math(206, 314, 'A', p.ochre, 22) + math(492, 222, 'a', p.accent, 23) + math(268, 198, 'c', p.sage, 23)
    ),

    'trig-cos': (p, { hid, wrap, math }) => wrap(
      `<polygon points="116,326 466,326 466,102" fill="url(#${hid})" stroke="${p.muted}" stroke-width="1.8" stroke-linejoin="round"/>
       <line x1="116" y1="326" x2="466" y2="326" stroke="${p.accent}" stroke-width="3.6"/>
       <line x1="116" y1="326" x2="466" y2="102" stroke="${p.sage}" stroke-width="3.6"/>
       <polyline points="442,326 442,302 466,302" fill="none" stroke="${p.stroke}" stroke-width="2"/>
       <path d="M 188,326 A 72,72 0 0 0 176,287" fill="none" stroke="${p.ochre}" stroke-width="2.6"/>` +
      math(206, 314, 'A', p.ochre, 22) + math(292, 358, 'b', p.accent, 23) + math(268, 198, 'c', p.sage, 23)
    ),

    'trig-tan': (p, { hid, wrap, math }) => wrap(
      `<polygon points="116,326 466,326 466,102" fill="url(#${hid})" stroke="${p.muted}" stroke-width="1.8" stroke-linejoin="round"/>
       <line x1="466" y1="102" x2="466" y2="326" stroke="${p.accent}" stroke-width="3.6"/>
       <line x1="116" y1="326" x2="466" y2="326" stroke="${p.sage}" stroke-width="3.6"/>
       <polyline points="442,326 442,302 466,302" fill="none" stroke="${p.stroke}" stroke-width="2"/>
       <path d="M 188,326 A 72,72 0 0 0 176,287" fill="none" stroke="${p.ochre}" stroke-width="2.6"/>` +
      math(206, 314, 'A', p.ochre, 22) + math(492, 222, 'a', p.accent, 23) + math(292, 358, 'b', p.sage, 23)
    ),

    'trig-log-prod': flowCard(['log(x · y)', 'Product inside'], 'splits', ['log x + log y', 'Sum outside'], 'Logarithm turns multiplication into addition'),
    'trig-log-quot': flowCard(['log(x / y)', 'Quotient inside'], 'splits', ['log x − log y', 'Diff outside'], 'Logarithm turns division into subtraction', 'sage'),
    'trig-log-pow':  flowCard(['log(xⁿ)', 'Power inside'], 'drops n', ['n · log x', 'Front factor'], 'Exponent n moves down as a multiplier'),
    'trig-log-base': flowCard(['log_b(x)', 'Custom base b'], 'convert', ['ln x / ln b', 'Natural log'], 'Argument on top | base b on bottom', 'sage'),

    'trig-exp-decay': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 92, sy = y => 324 - y * 210;
      return wrap(
        axes(104, 324, 74, 524, 72, 350, 't', 'x') +
        curve(t => [t, Math.pow(0.55, t)], 0, 4.1, 60, sx, sy, p.accent, 2.8) +
        mono(94, sy(1) + 4, 'x₀', p.stroke, 13, 'end') +
        mono(360, 148, 'Exponential Curve (rate k)', p.accent, 13)
      );
    },

    'trig-half-life': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 104 + t * 92, sy = y => 324 - y * 210;
      return wrap(
        axes(104, 324, 74, 524, 72, 350, 't', 'x') +
        curve(t => [t, Math.pow(0.5, t)], 0, 4.1, 60, sx, sy, p.accent, 2.8) +
        `<line x1="104" y1="${sy(0.5)}" x2="${sx(1)}" y2="${sy(0.5)}" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>
         <line x1="${sx(1)}" y1="${sy(0.5)}" x2="${sx(1)}" y2="324" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>
         <circle cx="${sx(1)}" cy="${sy(0.5)}" r="6" fill="${p.sage}"/>` +
        mono(94, sy(1) + 4, 'x₀', p.stroke, 13, 'end') + mono(94, sy(0.5) + 4, 'x₀/2', p.sage, 12.5, 'end') +
        mono(sx(1), 348, 't₁/₂', p.sage, 13.5)
      );
    },

    'trig-pyth-sin-cos': (p, { wrap, axes, math, mono }) => {
      const cx = 300, cy = 210, R = 122, a = 0.68;
      const px = cx + R * Math.cos(a), py = cy - R * Math.sin(a);
      return wrap(
        axes(cx, cy, 120, 480, 62, 358) +
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
         <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${p.accent}" stroke-width="2.8"/>
         <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${cy}" stroke="${p.sage}" stroke-width="2.6"/>
         <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${cy}" stroke="${p.ochre}" stroke-width="2.6"/>` +
        math(332, 152, '1', p.accent, 19) + mono(px + 12, (cy + py) / 2, 'sin θ', p.sage, 12.5, 'start') +
        mono((cx + px) / 2, cy + 20, 'cos θ', p.ochre, 12.5)
      );
    },

    'trig-pyth-tan-sec': flowCard(['sin²θ + cos²θ = 1', 'Unit circle'], '÷ cos²θ', ['1 + tan²θ = sec²θ', 'Tan–Sec'], 'Divide Pythagorean identity by cos²θ'),
    'trig-pyth-cot-csc': flowCard(['sin²θ + cos²θ = 1', 'Unit circle'], '÷ sin²θ', ['1 + cot²θ = csc²θ', 'Cot–Csc'], 'Divide Pythagorean identity by sin²θ', 'sage'),

    'trig-sum-sin': (p, { wrap, axes, math, mono }) => {
      const cx = 190, cy = 308, R = 210, a1 = 0.36, a2 = 0.88;
      return wrap(
        axes(cx, cy, 100, 500, 74, 344) +
        `<line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(a1)).toFixed(1)}" y2="${(cy - R * Math.sin(a1)).toFixed(1)}" stroke="${p.sage}" stroke-width="2.6"/>
         <line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(a2)).toFixed(1)}" y2="${(cy - R * Math.sin(a2)).toFixed(1)}" stroke="${p.accent}" stroke-width="2.8"/>
         <path d="M ${cx + 88},${cy} A 88,88 0 0 0 ${(cx + 88 * Math.cos(a1)).toFixed(1)},${(cy - 88 * Math.sin(a1)).toFixed(1)}" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
         <path d="M ${(cx + 124 * Math.cos(a1)).toFixed(1)},${(cy - 124 * Math.sin(a1)).toFixed(1)} A 124,124 0 0 0 ${(cx + 124 * Math.cos(a2)).toFixed(1)},${(cy - 124 * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="2.4"/>` +
        math(cx + 104, cy - 16, 'x', p.sage, 20) + math(cx + 114, cy - 78, 'y', p.accent, 20) +
        mono(365, 118, 'sin(x ± y) | same sign', p.accent, 13) +
        mono(300, 384, '+ → sin(x + y) keeps +  |  − → sin(x − y) keeps −', p.muted, 12)
      );
    },

    'trig-sum-cos': (p, { wrap, axes, math, mono }) => {
      const cx = 190, cy = 308, R = 210, a1 = 0.36, a2 = 0.88;
      return wrap(
        axes(cx, cy, 100, 500, 74, 344) +
        `<line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(a1)).toFixed(1)}" y2="${(cy - R * Math.sin(a1)).toFixed(1)}" stroke="${p.sage}" stroke-width="2.6"/>
         <line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(a2)).toFixed(1)}" y2="${(cy - R * Math.sin(a2)).toFixed(1)}" stroke="${p.accent}" stroke-width="2.8"/>
         <path d="M ${cx + 88},${cy} A 88,88 0 0 0 ${(cx + 88 * Math.cos(a1)).toFixed(1)},${(cy - 88 * Math.sin(a1)).toFixed(1)}" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
         <path d="M ${(cx + 124 * Math.cos(a1)).toFixed(1)},${(cy - 124 * Math.sin(a1)).toFixed(1)} A 124,124 0 0 0 ${(cx + 124 * Math.cos(a2)).toFixed(1)},${(cy - 124 * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="2.4"/>` +
        math(cx + 104, cy - 16, 'x', p.sage, 20) + math(cx + 114, cy - 78, 'y', p.accent, 20) +
        mono(365, 118, 'cos(x ± y) | opposite sign', p.sage, 13) +
        mono(300, 384, '+ → cos(x + y) uses −  |  − → cos(x − y) uses +', p.muted, 12)
      );
    },

    'trig-double-sin': flowCard(['Angle 2x', 'x + x'], 'sin 2x', ['2 sin x cos x', 'Double Sine'], 'Set y = x inside sin(x + y)'),
    'trig-double-cos': flowCard(['Angle 2x', 'x + x'], 'cos 2x', ['cos²x − sin²x', 'Double Cosine'], 'Set y = x inside cos(x + y)', 'sage'),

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
      return wrap(`<polygon points="${pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.5"/>` + diags + mono(300, 366, 'Chords joining non-adjacent vertices of an n-gon', p.muted, 12.5));
    },

    'truncated-tri-prism': (p, { hid, wrap, mono }) => wrap(
      `<polygon points="154,316 446,316 286,258" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2" stroke-dasharray="5 4"/>
       <polygon points="154,174 446,120 286,86" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.4" stroke-linejoin="round"/>
       <line x1="154" y1="316" x2="154" y2="174" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="446" y1="316" x2="446" y2="120" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="286" y1="258" x2="286" y2="86" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 4"/>
       <line x1="154" y1="316" x2="446" y2="316" stroke="${p.stroke}" stroke-width="2.4"/>` +
      mono(134, 248, 'h₁', p.accent, 14, 'end') + mono(464, 222, 'h₂', p.accent, 14, 'start') +
      mono(300, 174, 'h₃', p.muted, 14, 'start') + mono(300, 304, 'Base Area A', p.sage, 13)
    ),

    'truncated-cylinder': (p, { hid, wrap, math, mono }) => wrap(
      `<path d="M 184,186 L 184,306 A 116,32 0 0 0 416,306 L 416,118 Z" fill="${p.sageSoft}" stroke="none"/>
       <ellipse cx="300" cy="306" rx="116" ry="32" fill="none" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <path d="M 184,306 A 116,32 0 0 0 416,306" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="184" y1="186" x2="184" y2="306" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="416" y1="118" x2="416" y2="306" stroke="${p.stroke}" stroke-width="2.4"/>
       <ellipse cx="300" cy="152" rx="121" ry="34" transform="rotate(-16 300 152)" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.4"/>
       <line x1="300" y1="306" x2="416" y2="306" stroke="${p.sage}" stroke-width="2.2"/>` +
      mono(166, 250, 'h₁', p.accent, 14, 'end') + mono(434, 214, 'h₂', p.accent, 14, 'start') + math(358, 296, 'r', p.sage, 20)
    )
  });
})();
