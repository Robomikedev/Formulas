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

})();
