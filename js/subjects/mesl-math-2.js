(() => {
  if (!window.MeslData) return;

  const SLIDES = [
    // ==================== ANALYTIC GEOMETRY (29 SLIDES) ====================
    {
      id: 'ag-midpoint',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Midpoint Formula (2D)',
      latex: String.raw`M = \left(\frac{x_1+x_2}{2},\,\frac{y_1+y_2}{2}\right)`,
      fallbackHtml: 'M = ((x₁ + x₂)/2, (y₁ + y₂)/2)',
      legend: [['(x₁, y₁), (x₂, y₂)', 'Cartesian coordinates of the two endpoints'], ['M', 'exact midpoint bisecting segment P₁P₂']],
      trap: 'Add coordinates (never subtract) before dividing by 2—subtracting gives half the displacement instead of the midpoint.',
      intuition: 'Averages the x-coordinates and y-coordinates independently to locate the geometric center of the segment.'
    },
    {
      id: 'ag-dist-2d',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Distance Between Two Points (2D)',
      latex: String.raw`D = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}`,
      fallbackHtml: 'D = √[(x₂ − x₁)² + (y₂ − y₁)²]',
      legend: [['(x₁, y₁), (x₂, y₂)', 'Cartesian coordinates of the two points'], ['D', 'Euclidean straight-line distance between P₁ and P₂']],
      trap: 'Watch double negatives when subtracting negative coordinates (e.g., 3 − (−2) = 5).',
      intuition: 'Direct application of the Pythagorean theorem with horizontal leg Δx and vertical leg Δy.'
    },
    {
      id: 'ag-slope',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'angle',
      title: 'Slope of a Straight Line',
      latex: String.raw`m = \frac{y_2 - y_1}{x_2 - x_1}`,
      fallbackHtml: 'm = (y₂ − y₁) / (x₂ − x₁)',
      legend: [['m', 'slope (rise over run; undefined for vertical lines)'], ['Parallel / Perp.', 'm₂ = m₁ (parallel) · m₂ = −1/m₁ (perpendicular)']],
      trap: 'Keep point order consistent in numerator and denominator—reversing only one flips the sign of m.',
      intuition: 'Measures vertical rise per unit horizontal run, equal to tan θ where θ is the inclination angle.'
    },
    {
      id: 'ag-coord-area',
      subject: 'math', topics: ['analytic-geom', 'triangles'], category: '2d', measure: 'area',
      title: 'Triangle Area from Coordinates',
      latex: String.raw`A_{\triangle} = \frac{1}{2}\left|\begin{vmatrix}x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1\end{vmatrix}\right|`,
      fallbackHtml: 'A = (1/2) |det[xᵢ, yᵢ, 1]|',
      legend: [['(xᵢ, yᵢ)', 'three vertex coordinates in the Cartesian plane'], ['Parallelogram', 'drop the 1/2 factor using any 3 consecutive vertices']],
      trap: 'For general n-gon shoelace area, list vertices in strict counterclockwise or clockwise perimeter order and take absolute value.',
      intuition: 'Half the 2D cross-product determinant measures the exact signed area of the triangle.'
    },
    {
      id: 'ag-line-pt-slope',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Straight Line (Point-Slope Form)',
      latex: String.raw`y - y_1 = m(x - x_1)`,
      fallbackHtml: 'y − y₁ = m(x − x₁)',
      legend: [['(x₁, y₁)', 'known point lying on the line'], ['m', 'slope of the line']],
      trap: 'Watch signs when (x₁, y₁) has negative coordinates: x − (−2) becomes (x + 2).',
      intuition: 'Directly rearranges the slope definition m = (y − y₁)/(x − x₁) for any point (x, y) on the line.'
    },
    {
      id: 'ag-line-slope-int',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Straight Line (Slope-Intercept Form)',
      latex: String.raw`y = mx + b`,
      fallbackHtml: 'y = mx + b',
      legend: [['m', 'slope of the line'], ['b', 'y-intercept where the line crosses (0, b)']],
      trap: 'Isolate y with coefficient +1 before reading m and b directly.',
      intuition: 'Starts at height b on the y-axis and rises by m for every unit moved right along x.'
    },
    {
      id: 'ag-line-intercept',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Straight Line (Intercept Form)',
      latex: String.raw`\frac{x}{a} + \frac{y}{b} = 1`,
      fallbackHtml: 'x / a + y / b = 1',
      legend: [['a', 'x-intercept (a, 0)'], ['b', 'y-intercept (0, b)']],
      trap: 'The right-hand side MUST equal +1 and both x and y numerators must have coefficient 1.',
      intuition: 'Setting y = 0 immediately returns x = a, and setting x = 0 immediately returns y = b.'
    },
    {
      id: 'ag-line-general',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Straight Line (General Form)',
      latex: String.raw`Ax + By + C = 0`,
      fallbackHtml: 'Ax + By + C = 0',
      legend: [['A, B, C', 'real constants (A and B not both zero)'], ['Slope', 'm = −A / B (for B ≠ 0)']],
      trap: 'Move all terms to one side (= 0) before reading A, B, C for distance formulas.',
      intuition: 'Unified linear equation representing every straight line in the plane, including vertical lines (B = 0).'
    },
    {
      id: 'ag-pt-to-line',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Distance from a Point to a Line',
      latex: String.raw`d = \frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}`,
      fallbackHtml: 'd = |Ax₁ + By₁ + C| / √(A² + B²)',
      legend: [['Ax + By + C = 0', 'line equation in general form'], ['(x₁, y₁)', 'external point coordinates']],
      trap: 'Always convert the line to general form Ax + By + C = 0 first; take absolute value so distance d ≥ 0.',
      intuition: 'Dividing by √(A² + B²) normalizes the normal vector (A, B) to unit length so the residual equals perpendicular distance.'
    },
    {
      id: 'ag-parallel-lines',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Distance Between Two Parallel Lines',
      latex: String.raw`d_{\parallel} = \frac{|C_2 - C_1|}{\sqrt{A^2 + B^2}}`,
      fallbackHtml: 'd∥ = |C₂ − C₁| / √(A² + B²)',
      legend: [['C₁, C₂', 'constant terms of Ax + By + C₁ = 0 and Ax + By + C₂ = 0'], ['A, B', 'identical matched x and y coefficients']],
      trap: 'Before subtracting C₂ − C₁, scale both equations so their A and B coefficients match identically!',
      intuition: 'Measures the perpendicular gap between two parallel lines sharing the same normal vector (A, B).'
    },
    {
      id: 'ag-angle-lines',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'angle',
      title: 'Angle Between Two Lines',
      latex: String.raw`\tan\theta = \frac{m_2 - m_1}{1 + m_1 m_2}`,
      fallbackHtml: 'tan θ = (m₂ − m₁) / (1 + m₁m₂)',
      legend: [['m₁, m₂', 'slopes of the initial and terminal lines'], ['θ', 'counterclockwise angle from line 1 to line 2']],
      trap: 'Take absolute value |(m₂ − m₁)/(1 + m₁m₂)| when asked specifically for the ACUTE angle between two lines.',
      intuition: 'Direct application of tan(α₂ − α₁) with m₁ = tan α₁ and m₂ = tan α₂.'
    },
    {
      id: 'ag-circle-std',
      subject: 'math', topics: ['analytic-geom', 'circles'], category: '2d', measure: 'length',
      title: 'Circle Standard Equation',
      latex: String.raw`(x - h)^2 + (y - k)^2 = r^2`,
      fallbackHtml: '(x − h)² + (y − k)² = r²',
      legend: [['(h, k)', 'center of the circle (h = −D/2A, k = −E/2A)'], ['r', 'radius of the circle (eccentricity e = 0)']],
      trap: 'Watch signs: (x + 3)² means h = −3, and the right-hand side is r², NOT r.',
      intuition: 'Locus of every point (x, y) staying at constant Euclidean distance r from center (h, k).'
    },
    {
      id: 'ag-circle-radius',
      subject: 'math', topics: ['analytic-geom', 'circles'], category: '2d', measure: 'length',
      title: 'Circle Radius from General Form',
      latex: String.raw`r^2 = \frac{D^2 + E^2 - 4AF}{4A^2}`,
      fallbackHtml: 'r² = (D² + E² − 4AF) / (4A²)',
      legend: [['A, D, E, F', 'coefficients of Ax² + Ay² + Dx + Ey + F = 0'], ['r', 'radius (real circle requires D² + E² − 4AF > 0)']],
      trap: 'General circle form requires A = C (equal x² and y² coefficients) and B = 0 (no xy term).',
      intuition: 'Shortcut obtained by completing the square on both x and y simultaneously.'
    },
    {
      id: 'ag-parabola-vert',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Parabola (Vertical Axis)',
      latex: String.raw`(x - h)^2 = \pm 4a(y - k)`,
      fallbackHtml: '(x − h)² = ±4a(y − k)',
      legend: [['(h, k)', 'vertex of the parabola (e = 1)'], ['a', 'focal distance (vertex to focus = vertex to directrix)'], ['4a', 'length of latus rectum chord']],
      trap: 'Only ONE variable is squared: x² opens UP (+4a) or DOWN (−4a). Ratio shortcut from vertex: x₁²/x₂² = y₁/y₂.',
      intuition: 'Every point on the parabola is equidistant from the focus and the horizontal directrix.'
    },
    {
      id: 'ag-parabola-horiz',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Parabola (Horizontal Axis)',
      latex: String.raw`(y - k)^2 = \pm 4a(x - h)`,
      fallbackHtml: '(y − k)² = ±4a(x − h)',
      legend: [['(h, k)', 'vertex of the parabola (e = 1)'], ['a', 'focal distance (LR = 4a)']],
      trap: 'y² opens RIGHT (+4a) or LEFT (−4a). Ratio shortcut from vertex: y₁²/y₂² = x₁/x₂.',
      intuition: 'Symmetrical across the horizontal axis y = k with focus at (h ± a, k).'
    },
    {
      id: 'ag-parabola-area',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'area',
      title: "Parabola Latus Rectum Area (Alcorcon's)",
      latex: String.raw`A_{LR} = \frac{8}{3}a^2`,
      fallbackHtml: 'A_LR = (8/3) a²',
      legend: [['a', 'focal distance from vertex to focus'], ['A_LR', 'area bounded by the parabola and its latus rectum chord (LR = 4a)']],
      trap: 'Applies specifically to the region cut off at the focus (depth a, width 4a)—for general parabolic segments use (2/3)bh.',
      intuition: 'Plugging b = 4a and h = a into Archimedes parabolic segment area (2/3)bh yields (2/3)(4a)(a) = (8/3)a².'
    },
    {
      id: 'ag-ellipse-std',
      subject: 'math', topics: ['analytic-geom', 'circles'], category: '2d', measure: 'length',
      title: 'Ellipse Standard Equation',
      latex: String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`,
      fallbackHtml: '(x − h)²/a² + (y − k)²/b² = 1',
      legend: [['(h, k)', 'center of the ellipse'], ['a, b', 'semi-major axis (always a > b) and semi-minor axis']],
      trap: 'In an ellipse, a is ALWAYS the larger denominator; if the larger denominator sits under (y − k)², the major axis is vertical.',
      intuition: 'Sum of distances from any point on the ellipse to both foci stays constant at 2a.'
    },
    {
      id: 'ag-ellipse-focus',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Ellipse Focal Distance & Eccentricity',
      latex: String.raw`a = \sqrt{b^2 + c^2}`,
      fallbackHtml: 'a = √(b² + c²)',
      legend: [['c', 'center-to-focus distance (c = ae, with e = c/a < 1)'], ['a, b', 'semi-major (hypotenuse) and semi-minor axes']],
      trap: 'Do not confuse with hyperbola: in an ellipse a is the largest side (a² = b² + c²), so c = √(a² − b²).',
      intuition: 'At the top co-vertex (0, b), the distance to each focus equals a, forming a right triangle with legs b and c.'
    },
    {
      id: 'ag-ellipse-lr',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Latus Rectum of Ellipse & Hyperbola',
      latex: String.raw`LR = \frac{2b^2}{a}`,
      fallbackHtml: 'LR = 2b² / a',
      legend: [['a', 'semi-major (ellipse) or semi-transverse (hyperbola) axis'], ['b', 'semi-minor (ellipse) or semi-conjugate (hyperbola) axis']],
      trap: 'Same formula 2b²/a works for BOTH ellipses and hyperbolas—just ensure a is the principal axis.',
      intuition: 'Chord passing through a focus perpendicular to the principal axis.'
    },
    {
      id: 'ag-hyperbola-std',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Hyperbola Standard Equation',
      latex: String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`,
      fallbackHtml: '(x − h)²/a² − (y − k)²/b² = 1',
      legend: [['a', 'semi-transverse axis (ALWAYS under the POSITIVE squared term)'], ['b', 'semi-conjugate axis (under the negative term)']],
      trap: 'Unlike an ellipse, a does NOT have to be larger than b—a² is strictly the denominator of the positive term.',
      intuition: 'Difference of distances from any point on either branch to the two foci stays constant at 2a.'
    },
    {
      id: 'ag-hyperbola-focus',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Hyperbola Focal Distance',
      latex: String.raw`c = \sqrt{a^2 + b^2}`,
      fallbackHtml: 'c = √(a² + b²)',
      legend: [['c', 'center-to-focus distance (c > a, so e = c/a > 1)'], ['a, b', 'semi-transverse and semi-conjugate axes']],
      trap: 'In a hyperbola, c is the hypotenuse (c² = a² + b²), opposite to an ellipse where a is the hypotenuse.',
      intuition: 'Distance c matches the half-diagonal of the central 2a × 2b asymptote box.'
    },
    {
      id: 'ag-hyperbola-asymp',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'angle',
      title: 'Hyperbola Asymptotes',
      latex: String.raw`y - k = \pm\frac{b}{a}(x - h)`,
      fallbackHtml: 'y − k = ±(b / a)(x − h)',
      legend: [['(h, k)', 'center where both asymptote lines intersect'], ['±b/a', 'asymptote slopes (use ±a/b for vertical transverse axis)']],
      trap: 'Replace the right-hand "= 1" in standard form with "= 0" and solve for y − k to get the exact asymptotes regardless of orientation.',
      intuition: 'Diagonal boundary lines through the center that the two open branches approach infinitely closely.'
    },
    {
      id: 'ag-conic-disc',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'angle',
      title: 'General Conic Discriminant',
      latex: String.raw`\Delta = B^2 - 4AC`,
      fallbackHtml: 'Δ = B² − 4AC',
      legend: [['Δ < 0', 'Ellipse (Circle if A = C and B = 0)'], ['Δ = 0 / > 0', 'Parabola (= 0) or Hyperbola (> 0)']],
      trap: 'Rotation-invariant test for Ax² + Bxy + Cy² + Dx + Ey + F = 0; pure xy = k has A = C = 0, B ≠ 0 → Hyperbola.',
      intuition: 'Classifies any tilted or axis-aligned conic section immediately without rotating the axes.'
    },
    {
      id: 'ag-polar-x',
      subject: 'math', topics: ['analytic-geom', 'trigonometry'], category: '2d', measure: 'length',
      title: 'Polar to Rectangular (x-Coordinate)',
      latex: String.raw`x = r\cos\theta`,
      fallbackHtml: 'x = r cos θ',
      legend: [['r', 'radial distance from origin (pole)'], ['θ', 'polar angle counterclockwise from +x axis']],
      trap: 'On Canon F-789SGA, Shift Rec(r, θ) computes both x and y simultaneously into memory X and Y.',
      intuition: 'Horizontal projection of radial vector r onto the polar x-axis.'
    },
    {
      id: 'ag-polar-y',
      subject: 'math', topics: ['analytic-geom', 'trigonometry'], category: '2d', measure: 'length',
      title: 'Polar to Rectangular (y-Coordinate)',
      latex: String.raw`y = r\sin\theta`,
      fallbackHtml: 'y = r sin θ',
      legend: [['r', 'radial distance from origin (pole)'], ['θ', 'polar angle counterclockwise from +x axis']],
      trap: 'Check calculator angle mode (Deg vs. Rad) before evaluating sin θ.',
      intuition: 'Vertical projection of radial vector r onto the y-axis.'
    },
    {
      id: 'ag-polar-dist',
      subject: 'math', topics: ['analytic-geom', 'trigonometry'], category: '2d', measure: 'length',
      title: 'Distance Between Two Polar Points',
      latex: String.raw`D = \sqrt{r_1^2 + r_2^2 - 2r_1 r_2\cos(\theta_2 - \theta_1)}`,
      fallbackHtml: 'D = √[r₁² + r₂² − 2r₁r₂ cos(θ₂ − θ₁)]',
      legend: [['(r₁, θ₁), (r₂, θ₂)', 'polar coordinates of the two points'], ['θ₂ − θ₁', 'included central angle between the two radial vectors']],
      trap: 'Ensure both θ₁ and θ₂ are in the same angle unit (degrees or radians) before subtracting.',
      intuition: 'Simply the Law of Cosines applied to the triangle formed by the origin and the two polar points.'
    },
    {
      id: 'ag-dist-3d',
      subject: 'math', topics: ['analytic-geom', 'solids-general'], category: '2d', measure: 'length',
      title: 'Distance Between Two Points (3D)',
      latex: String.raw`d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}`,
      fallbackHtml: 'd = √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²]',
      legend: [['(xᵢ, yᵢ, zᵢ)', '3D Cartesian coordinates of the two points'], ['Sphere radius', 'from origin: r = √(x² + y² + z²)']],
      trap: 'Extends 2D distance directly by adding Δz² inside the radical.',
      intuition: 'Space diagonal of the rectangular box spanned by Δx, Δy, and Δz.'
    },
    {
      id: 'ag-dir-cosine',
      subject: 'math', topics: ['analytic-geom', 'solids-general'], category: '2d', measure: 'angle',
      title: '3D Direction Cosines',
      latex: String.raw`\cos\theta_x = \frac{x}{\sqrt{x^2 + y^2 + z^2}}`,
      fallbackHtml: 'cos θₓ = x / √(x² + y² + z²)',
      legend: [['θₓ, θᵧ, θ_z', 'angles between 3D vector V and the +x, +y, +z axes'], ['Identity', 'cos²θₓ + cos²θᵧ + cos²θ_z = 1']],
      trap: 'Analogous formulas apply to y and z: cos θᵧ = y/|V| and cos θ_z = z/|V|.',
      intuition: 'Components of the unit vector along V give the cosines of its angles with the three coordinate axes.'
    },
    {
      id: 'ag-pt-to-plane',
      subject: 'math', topics: ['analytic-geom', 'solids-general'], category: '2d', measure: 'length',
      title: 'Distance from a Point to a Plane (3D)',
      latex: String.raw`D = \frac{|Ax + By + Cz + D_0|}{\sqrt{A^2 + B^2 + C^2}}`,
      fallbackHtml: 'D = |Ax + By + Cz + D₀| / √(A² + B² + C²)',
      legend: [['Ax + By + Cz + D₀ = 0', 'plane equation in general form'], ['(x, y, z)', 'external 3D point coordinates']],
      trap: 'Move the constant term to the left side (= 0) before evaluating D₀.',
      intuition: '3D generalization of point-to-line distance using the plane normal vector (A, B, C).'
    },

    // ==================== DIFFERENTIAL CALCULUS (20 SLIDES) ====================
    {
      id: 'dc-power-rule',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Power Rule of Differentiation',
      latex: String.raw`d(u^n) = nu^{n-1}\,du`,
      fallbackHtml: 'd(uⁿ) = n uⁿ⁻¹ du',
      legend: [['u', 'differentiable base function'], ['n', 'constant real exponent'], ['du', 'chain-rule inner differential']],
      trap: 'Applies ONLY when exponent n is a constant—never apply the power rule to aˣ where the variable is in the exponent.',
      intuition: 'Brings the exponent down as a multiplier and reduces the power by 1.'
    },
    {
      id: 'dc-product-rule',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Product Rule of Differentiation',
      latex: String.raw`d(uv) = u\,dv + v\,du`,
      fallbackHtml: 'd(uv) = u dv + v du',
      legend: [['u, v', 'two differentiable functions multiplied together']],
      trap: 'The derivative of a product is NEVER du · dv—always differentiate one factor at a time and sum.',
      intuition: 'Expanding (u + du)(v + dv) − uv drops the tiny du·dv corner, leaving u·dv + v·du.'
    },
    {
      id: 'dc-quotient-rule',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Quotient Rule of Differentiation',
      latex: String.raw`d\!\left(\frac{u}{v}\right) = \frac{v\,du - u\,dv}{v^2}`,
      fallbackHtml: 'd(u / v) = (v du − u dv) / v²',
      legend: [['u, v', 'numerator and non-zero denominator functions']],
      trap: 'Order matters: ALWAYS start with v·du MINUS u·dv ("low d-high minus high d-low") over v².',
      intuition: 'Derived by applying the product rule to u · v⁻¹.'
    },
    {
      id: 'dc-ln',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Derivative of Natural Logarithm',
      latex: String.raw`d(\ln u) = \frac{du}{u}`,
      fallbackHtml: 'd(ln u) = du / u',
      legend: [['u', 'positive differentiable argument'], ['logₐ u', 'multiply by logₐ(e) = 1/ln(a) for non-e bases']],
      trap: 'Never forget the chain-rule numerator du (e.g., d(ln(3x²)) = 6x/(3x²) dx = 2/x dx).',
      intuition: 'Inverse of eᵘ: since slope of y = eˣ equals y, the slope of its inverse x = ln y equals 1/y.'
    },
    {
      id: 'dc-exp-e',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Derivative of Natural Exponential',
      latex: String.raw`d(e^u) = e^u\,du`,
      fallbackHtml: 'd(eᵘ) = eᵘ du',
      legend: [['e', "Euler's constant ≈ 2.71828"], ['du', 'derivative of the exponent u']],
      trap: 'Always multiply by the exponent derivative du (e.g., d(e^(3x)) = 3e^(3x) dx).',
      intuition: 'Base e is uniquely defined so the slope of eˣ at every point equals its own height eˣ.'
    },
    {
      id: 'dc-exp-a',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Derivative of General Exponential',
      latex: String.raw`d(a^u) = a^u\ln a\,du`,
      fallbackHtml: 'd(aᵘ) = aᵘ (ln a) du',
      legend: [['a', 'positive constant base (a > 0)'], ['ln a', 'natural log scaling factor']],
      trap: 'Differentiation MULTIPLIES by ln a, whereas integration DIVIDES by ln a.',
      intuition: 'Rewriting aᵘ as e^(u ln a) immediately brings down the constant factor ln a via the chain rule.'
    },
    {
      id: 'dc-sin',
      subject: 'math', topics: ['diff-calc', 'trigonometry'], category: '2d', measure: 'angle',
      title: 'Derivative of Sine',
      latex: String.raw`d(\sin u) = \cos u\,du`,
      fallbackHtml: 'd(sin u) = cos u du',
      legend: [['u', 'angle in RADIANS']],
      trap: 'All trigonometric calculus rules strictly require u in RADIANS, never degrees.',
      intuition: 'At u = 0, sin u climbs at slope +1 = cos 0; at u = π/2, it peaks at slope 0 = cos(π/2).'
    },
    {
      id: 'dc-cos',
      subject: 'math', topics: ['diff-calc', 'trigonometry'], category: '2d', measure: 'angle',
      title: 'Derivative of Cosine',
      latex: String.raw`d(\cos u) = -\sin u\,du`,
      fallbackHtml: 'd(cos u) = −sin u du',
      legend: [['u', 'angle in RADIANS']],
      trap: 'Every "co-" trig derivative (cos, cot, csc) carries a MINUS sign!',
      intuition: 'Starting at its peak cos(0) = 1, cosine immediately slopes downward (−sin u) as u increases.'
    },
    {
      id: 'dc-tan',
      subject: 'math', topics: ['diff-calc', 'trigonometry'], category: '2d', measure: 'angle',
      title: 'Derivative of Tangent',
      latex: String.raw`d(\tan u) = \sec^2 u\,du`,
      fallbackHtml: 'd(tan u) = sec²u du',
      legend: [['u', 'angle in RADIANS'], ['cot u', 'd(cot u) = −csc²u du']],
      trap: 'Paired cofunction: d(cot u) = −csc²u du.',
      intuition: 'Applying the quotient rule to sin u / cos u yields (cos²u + sin²u)/cos²u = sec²u.'
    },
    {
      id: 'dc-sec',
      subject: 'math', topics: ['diff-calc', 'trigonometry'], category: '2d', measure: 'angle',
      title: 'Derivative of Secant',
      latex: String.raw`d(\sec u) = \sec u\tan u\,du`,
      fallbackHtml: 'd(sec u) = sec u tan u du',
      legend: [['u', 'angle in RADIANS'], ['csc u', 'd(csc u) = −csc u cot u du']],
      trap: 'Paired cofunction: d(csc u) = −csc u cot u du (with minus sign).',
      intuition: 'Differentiating (cos u)⁻¹ gives (sin u)/(cos²u) = sec u tan u.'
    },
    {
      id: 'dc-vel',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Instantaneous Velocity (Calculus)',
      latex: String.raw`v = \frac{dS}{dt}`,
      fallbackHtml: 'v = dS / dt',
      legend: [['S(t)', 'position / displacement function of time t'], ['v', 'instantaneous velocity (first time derivative)']],
      trap: 'When a particle reverses direction or reaches peak height, v = 0.',
      intuition: 'Velocity is the instantaneous slope of the position-time curve S(t).'
    },
    {
      id: 'dc-accel',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Instantaneous Acceleration (Calculus)',
      latex: String.raw`a = \frac{dv}{dt} = \frac{d^2S}{dt^2}`,
      fallbackHtml: 'a = dv/dt = d²S/dt²',
      legend: [['v(t)', 'velocity function of time'], ['a', 'instantaneous acceleration (second derivative of position)']],
      trap: 'Maximum or minimum velocity occurs where acceleration a = 0.',
      intuition: 'Measures how rapidly velocity changes per unit time (concavity of S–t).'
    },
    {
      id: 'dc-tangent-line',
      subject: 'math', topics: ['diff-calc', 'analytic-geom'], category: '2d', measure: 'angle',
      title: 'Tangent Line to a Curve',
      latex: String.raw`y - k = \left.\frac{dy}{dx}\right|_{(h,k)}(x - h)`,
      fallbackHtml: 'y − k = m(x − h), where m = dy/dx at (h, k)',
      legend: [['(h, k)', 'point of tangency lying on y = f(x)'], ['dy/dx', 'numerical slope m evaluated at x = h']],
      trap: 'Evaluate dy/dx at (h, k) to a NUMBER first—never leave an un-evaluated expression in x as the slope.',
      intuition: 'Best linear approximation kissing the curve at point (h, k) with identical slope.'
    },
    {
      id: 'dc-normal-line',
      subject: 'math', topics: ['diff-calc', 'analytic-geom'], category: '2d', measure: 'angle',
      title: 'Normal Line to a Curve',
      latex: String.raw`y - k = -\frac{1}{m}(x - h)`,
      fallbackHtml: 'y − k = (−1 / m)(x − h)',
      legend: [['(h, k)', 'point of tangency on the curve'], ['−1/m', 'negative reciprocal slope perpendicular to tangent slope m']],
      trap: 'If tangent slope m = 0 (horizontal tangent), the normal line is vertical: x = h.',
      intuition: 'Runs strictly perpendicular (90°) to the tangent line at the point of contact.'
    },
    {
      id: 'dc-critical-pts',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Stationary Critical Points (Max / Min)',
      latex: String.raw`\frac{dy}{dx} = 0`,
      fallbackHtml: 'dy / dx = 0',
      legend: [['y″ < 0', 'concave down → Local Maximum (peak)'], ['y″ > 0', 'concave up → Local Minimum (valley)']],
      trap: 'Second-derivative sign trap: NEGATIVE y″ means concave DOWN (arch/cap → MAXIMUM), while positive y″ means MINIMUM.',
      intuition: 'At smooth peaks and valleys, the curve tangent momentarily flattens to zero slope.'
    },
    {
      id: 'dc-inflection',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Point of Inflection Condition',
      latex: String.raw`\frac{d^2y}{dx^2} = 0`,
      fallbackHtml: 'd²y / dx² = 0',
      legend: [['y″ = 0', 'candidate point where concavity reverses (up ↔ down)']],
      trap: 'Always confirm y″ actually changes sign across the point (e.g., y = x⁴ has y″(0) = 0 with no sign change).',
      intuition: 'Marks the transition where a curve stops bending one way and begins bending the opposite way.'
    },
    {
      id: 'dc-radius-curv',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Radius of Curvature',
      latex: String.raw`R_C = \frac{\left[1 + (y')^2\right]^{3/2}}{|y''|}`,
      fallbackHtml: 'R_C = [1 + (y′)²]^(3/2) / |y″|',
      legend: [['R_C', 'radius of the osculating circle best fitting the curve'], ['y′, y″', 'first and second derivatives evaluated at the point']],
      trap: 'Do NOT forget the 3/2 exponent on [1 + (y′)²]; at an inflection point (y″ = 0), R_C is infinite.',
      intuition: 'Sharp bends fit a small tangent circle (small R_C); flat curves fit a huge circle (large R_C).'
    },
    {
      id: 'dc-curvature',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Curvature of a Plane Curve',
      latex: String.raw`\kappa = \frac{|y''|}{\left[1 + (y')^2\right]^{3/2}}`,
      fallbackHtml: 'κ = |y″| / [1 + (y′)²]^(3/2)',
      legend: [['κ', 'curvature = 1 / R_C (rate of turning per unit arc length)'], ['y′, y″', 'first and second derivatives at the point']],
      trap: 'Straight lines have y″ = 0, so curvature κ = 0 everywhere.',
      intuition: 'Reciprocal of the radius of curvature—larger κ means a tighter bend.'
    },
    {
      id: 'dc-lhopital',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: "L'Hôpital's Rule (Indeterminate Limits)",
      latex: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`,
      fallbackHtml: 'lim f(x)/g(x) = lim f′(x)/g′(x) (for 0/0 or ∞/∞)',
      legend: [['Condition', 'direct substitution MUST yield 0/0 or ∞/∞ first'], ['Repeated use', 'differentiate top & bottom separately until determinate']],
      trap: "NEVER apply the quotient rule inside L'Hôpital's Rule—differentiate numerator and denominator independently.",
      intuition: 'Near a shared zero, the ratio of two smooth functions approaches the ratio of their instantaneous slopes.'
    },
    {
      id: 'dc-partial-rates',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Related Time Rates (Chain Rule)',
      latex: String.raw`\frac{dQ}{dt} = \frac{\partial Q}{\partial x}\frac{dx}{dt} + \frac{\partial Q}{\partial y}\frac{dy}{dt}`,
      fallbackHtml: 'dQ/dt = (∂Q/∂x)(dx/dt) + (∂Q/∂y)(dy/dt)',
      legend: [['∂Q/∂x, ∂Q/∂y', 'partial derivatives holding other variables constant'], ['dx/dt, dy/dt', 'given time rates of change']],
      trap: 'NEVER substitute changing numerical values BEFORE differentiating—only plug in true constants before taking d/dt.',
      intuition: 'Propagates the speed of each changing dimension into the total rate of change of the coupled quantity.'
    },

    // ==================== INTEGRAL CALCULUS & DE (18 SLIDES) ====================
    {
      id: 'ic-power',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'area',
      title: 'Power Rule of Integration',
      latex: String.raw`\int u^n\,du = \frac{u^{n+1}}{n+1} + C`,
      fallbackHtml: '∫ uⁿ du = uⁿ⁺¹ / (n + 1) + C',
      legend: [['n ≠ −1', 'any real exponent except −1 (which integrates to ln|u|)'], ['+ C', 'constant of integration for indefinite integrals']],
      trap: 'Always verify the exact differential du is present before applying the power rule.',
      intuition: 'Reverses the power rule of differentiation by raising the exponent by 1 and dividing by the new power.'
    },
    {
      id: 'ic-ln',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'area',
      title: 'Logarithmic Integration Form',
      latex: String.raw`\int \frac{du}{u} = \ln|u| + C`,
      fallbackHtml: '∫ du / u = ln|u| + C',
      legend: [['u', 'non-zero denominator whose exact differential du sits in the numerator']],
      trap: 'Handles the n = −1 exception where the integration power rule divides by zero.',
      intuition: 'Exact reverse of d(ln u) = du/u.'
    },
    {
      id: 'ic-exp-e',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'area',
      title: 'Integral of Natural Exponential',
      latex: String.raw`\int e^u\,du = e^u + C`,
      fallbackHtml: '∫ eᵘ du = eᵘ + C',
      legend: [['eᵘ', 'natural exponential function'], ['du', 'exact differential of exponent u']],
      trap: 'Balance missing constant factors in du (e.g., ∫ e^(3x) dx = (1/3)e^(3x) + C).',
      intuition: 'Since eᵘ is its own derivative, it is also its own antiderivative.'
    },
    {
      id: 'ic-exp-a',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'area',
      title: 'Integral of General Exponential',
      latex: String.raw`\int a^u\,du = \frac{a^u}{\ln a} + C`,
      fallbackHtml: '∫ aᵘ du = aᵘ / ln(a) + C',
      legend: [['a', 'positive constant base (a > 0, a ≠ 1)'], ['ln a', 'natural log divisor']],
      trap: 'Integration DIVIDES by ln a (opposite of differentiation, which multiplies by ln a).',
      intuition: 'Dividing by ln a cancels the extra ln a factor produced when differentiating aᵘ.'
    },
    {
      id: 'ic-sin',
      subject: 'math', topics: ['int-calc-de', 'trigonometry'], category: '2d', measure: 'area',
      title: 'Integral of Sine',
      latex: String.raw`\int \sin u\,du = -\cos u + C`,
      fallbackHtml: '∫ sin u du = −cos u + C',
      legend: [['u', 'angle in RADIANS']],
      trap: 'Sign trap: ∫ sin u du is NEGATIVE cos u (opposite of d(sin u) = +cos u).',
      intuition: 'Since d(−cos u) = +sin u du, the antiderivative of sin u carries a minus sign.'
    },
    {
      id: 'ic-cos',
      subject: 'math', topics: ['int-calc-de', 'trigonometry'], category: '2d', measure: 'area',
      title: 'Integral of Cosine',
      latex: String.raw`\int \cos u\,du = \sin u + C`,
      fallbackHtml: '∫ cos u du = sin u + C',
      legend: [['u', 'angle in RADIANS']],
      trap: 'Positive sin u (unlike d(cos u) = −sin u).',
      intuition: 'Directly reverses d(sin u) = cos u du.'
    },
    {
      id: 'ic-sec2',
      subject: 'math', topics: ['int-calc-de', 'trigonometry'], category: '2d', measure: 'area',
      title: 'Integral of Secant Squared',
      latex: String.raw`\int \sec^2 u\,du = \tan u + C`,
      fallbackHtml: '∫ sec²u du = tan u + C',
      legend: [['u', 'angle in RADIANS'], ['csc²u', '∫ csc²u du = −cot u + C']],
      trap: 'Paired cofunction: ∫ csc²u du = −cot u + C.',
      intuition: 'Directly reverses d(tan u) = sec²u du.'
    },
    {
      id: 'ic-tan',
      subject: 'math', topics: ['int-calc-de', 'trigonometry'], category: '2d', measure: 'area',
      title: 'Integral of Tangent',
      latex: String.raw`\int \tan u\,du = \ln|\sec u| + C`,
      fallbackHtml: '∫ tan u du = ln|sec u| + C',
      legend: [['Equivalent', '−ln|cos u| + C'], ['cot u', '∫ cot u du = ln|sin u| + C']],
      trap: 'Remember ∫ sec u du = ln|sec u + tan u| + C and ∫ csc u du = ln|csc u − cot u| + C.',
      intuition: 'Writing tan u = sin u / cos u integrates via ∫ du/u = −ln|cos u| = ln|sec u|.'
    },
    {
      id: 'ic-area-vert',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'area',
      title: 'Plane Area (Vertical Strip)',
      latex: String.raw`A = \int_a^b (y_{\text{top}} - y_{\text{bot}})\,dx`,
      fallbackHtml: 'A = ∫ (y_top − y_bot) dx',
      legend: [['y_top, y_bot', 'upper and lower boundary curves written as f(x)'], ['a, b', 'left and right x-limits of the region']],
      trap: 'Strip Validity Rule: both ends of the vertical strip must stay on the SAME two curves across [a, b]; otherwise split the integral or switch to horizontal dy.',
      intuition: 'Sums infinitely many thin vertical rectangles of height (y_top − y_bot) and width dx.'
    },
    {
      id: 'ic-area-horiz',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'area',
      title: 'Plane Area (Horizontal Strip)',
      latex: String.raw`A = \int_c^d (x_{\text{right}} - x_{\text{left}})\,dy`,
      fallbackHtml: 'A = ∫ (x_right − x_left) dy',
      legend: [['x_right, x_left', 'right and left boundary curves written as f(y)'], ['c, d', 'lower and upper y-limits of the region']],
      trap: 'Always rewrite equations in terms of y (x = f(y)) before integrating with respect to dy.',
      intuition: 'Sums infinitely many horizontal strips of length (x_right − x_left) and height dy.'
    },
    {
      id: 'ic-vol-disk',
      subject: 'math', topics: ['int-calc-de', 'solids-general'], category: '2d', measure: 'volume',
      title: 'Volume of Revolution (Disk Method)',
      latex: String.raw`V = \pi\int r^2\,dh`,
      fallbackHtml: 'V = π ∫ r² dh',
      legend: [['r', 'perpendicular radius from rotation axis to curve (strip touches axis)'], ['dh', 'slice thickness parallel to axis of rotation (dx or dy)']],
      trap: 'Use Disk ONLY when the strip is PERPENDICULAR (⊥) to the axis AND flush against it with no hollow gap.',
      intuition: 'Stacks thin solid circular coins of volume πr² dh along the axis of revolution.'
    },
    {
      id: 'ic-vol-ring',
      subject: 'math', topics: ['int-calc-de', 'solids-general'], category: '2d', measure: 'volume',
      title: 'Volume of Revolution (Washer / Ring)',
      latex: String.raw`V = \pi\int\left(r_o^2 - r_i^2\right)dh`,
      fallbackHtml: 'V = π ∫ (r_o² − r_i²) dh',
      legend: [['r_o, r_i', 'outer radius and inner hole radius from rotation axis'], ['dh', 'slice thickness perpendicular to the strip (dx or dy)']],
      trap: 'ALWAYS square r_o and r_i BEFORE subtracting: r_o² − r_i² ≠ (r_o − r_i)².',
      intuition: 'Stacks hollow circular washers of area π(r_o² − r_i²) and thickness dh.'
    },
    {
      id: 'de-separable',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: 'Variable Separable Differential Equation',
      latex: String.raw`\int M(x)\,dx + \int N(y)\,dy = C`,
      fallbackHtml: '∫ M(x) dx + ∫ N(y) dy = C',
      legend: [['M(x), N(y)', 'pure functions of x alone and y alone'], ['C', 'arbitrary constant of integration']],
      trap: 'Group ALL x factors with dx and ALL y factors with dy before integrating—never integrate mixed xy terms directly.',
      intuition: 'Separating variables reduces a 1st-order differential equation to two plain single-variable integrals.'
    },
    {
      id: 'de-homog',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: 'Homogeneous 1st-Order DE Substitution',
      latex: String.raw`y = vx`,
      fallbackHtml: 'y = vx (so dy = v dx + x dv)',
      legend: [['y = vx', 'substitution used when every term has identical total degree'], ['dy', 'expands via product rule to v dx + x dv']],
      trap: 'After separating and integrating in v and x, ALWAYS substitute back v = y/x at the end.',
      intuition: 'Factors out xⁿ from every same-degree term so the equation collapses into variable separable form.'
    },
    {
      id: 'de-exact',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: 'Exact Differential Equation Test',
      latex: String.raw`\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}`,
      fallbackHtml: '∂M / ∂y = ∂N / ∂x',
      legend: [['M(x, y) dx + N(x, y) dy = 0', 'exact iff mixed partials match']],
      trap: 'Do NOT double-count shared terms that appear in both ∫M dx and ∫N dy when assembling F(x, y) = C.',
      intuition: 'Guarantees M dx + N dy is the exact total differential dF of a scalar curve family F(x, y) = C.'
    },
    {
      id: 'de-2nd-distinct',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: '2nd-Order Linear DE (Distinct Real Roots)',
      latex: String.raw`y = C_1 e^{m_1 x} + C_2 e^{m_2 x}`,
      fallbackHtml: 'y = C₁ e^(m₁x) + C₂ e^(m₂x)',
      legend: [['m₁, m₂', 'two distinct real roots of auxiliary equation m² + Am + B = 0'], ['C₁, C₂', 'arbitrary constants fixed by initial conditions']],
      trap: 'Convert y″ + Ay′ + By = 0 into quadratic m² + Am + B = 0 first and check discriminant A² − 4B > 0.',
      intuition: 'Overdamped linear combination of two independent exponential modes.'
    },
    {
      id: 'de-2nd-equal',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: '2nd-Order Linear DE (Repeated Real Roots)',
      latex: String.raw`y = (C_1 + C_2 x)e^{mx}`,
      fallbackHtml: 'y = (C₁ + C₂ x) e^(mx)',
      legend: [['m', 'repeated root (m₁ = m₂ = m) when A² − 4B = 0'], ['x', 'multiplier keeping the second solution linearly independent']],
      trap: 'Never write C₁e^(mx) + C₂e^(mx)—without the x factor they merge into one constant and lose a degree of freedom.',
      intuition: 'Corresponds to critical damping in mechanical vibration systems.'
    },
    {
      id: 'de-2nd-complex',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: '2nd-Order Linear DE (Complex Roots)',
      latex: String.raw`y = e^{ax}(C_1\cos bx + C_2\sin bx)`,
      fallbackHtml: 'y = e^(ax)(C₁ cos bx + C₂ sin bx)',
      legend: [['a ± bi', 'complex conjugate roots of m² + Am + B = 0 (A² − 4B < 0)'], ['a, b', 'real decay/growth rate a and oscillation frequency b']],
      trap: 'Real part a goes in the exponential e^(ax); imaginary magnitude b goes inside cos(bx) and sin(bx) with NO i.',
      intuition: 'Euler formula converts complex exponentials into damped sinusoidal oscillations (underdamped response).'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== SPOILER-FREE NEO-BRUTALIST SVG DIAGRAMS ====================
  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'ag-midpoint': (p, { wrap, axes, mono }) => wrap(
      axes(96, 336, 70, 526, 68, 360) +
      `<line x1="176" y1="276" x2="432" y2="124" stroke="${p.accent}" stroke-width="3"/>
       <line x1="176" y1="276" x2="432" y2="276" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
       <line x1="432" y1="276" x2="432" y2="124" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
       <circle cx="176" cy="276" r="5.5" fill="${p.stroke}"/>
       <circle cx="432" cy="124" r="5.5" fill="${p.stroke}"/>
       <circle cx="304" cy="200" r="6" fill="${p.accent}"/>` +
      mono(176, 304, 'P₁(x₁, y₁)', p.stroke, 12.5) +
      mono(432, 106, 'P₂(x₂, y₂)', p.stroke, 12.5) +
      mono(320, 214, 'M(x, y)', p.accent, 13, 'start') +
      mono(276, 178, 'D', p.accent, 15, 'end') +
      mono(304, 296, 'Δx', p.sage, 13) +
      mono(448, 204, 'Δy', p.sage, 13, 'start')
    ),

    'ag-coord-area': (p, { hid, wrap, axes, mono }) => wrap(
      axes(104, 332, 74, 524, 68, 358) +
      `<polygon points="178,284 442,256 296,104" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.6" stroke-linejoin="round"/>
       <circle cx="178" cy="284" r="5.5" fill="${p.stroke}"/>
       <circle cx="442" cy="256" r="5.5" fill="${p.stroke}"/>
       <circle cx="296" cy="104" r="5.5" fill="${p.stroke}"/>` +
      mono(178, 310, 'P₁(x₁, y₁)', p.stroke, 12) +
      mono(452, 278, 'P₂(x₂, y₂)', p.stroke, 12) +
      mono(296, 86, 'P₃(x₃, y₃)', p.stroke, 12) +
      mono(306, 224, 'Area A', p.accent, 14)
    ),

    'ag-line-pt-slope': (p, { wrap, axes, mono }) => wrap(
      axes(148, 302, 76, 524, 68, 358) +
      `<line x1="94" y1="336" x2="486" y2="88" stroke="${p.accent}" stroke-width="3"/>
       <polyline points="266,227 364,227 364,165" fill="none" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="5 4"/>
       <circle cx="266" cy="227" r="5.5" fill="${p.stroke}"/>` +
      mono(252, 212, 'P₁(x₁, y₁)', p.stroke, 12.5, 'end') +
      mono(322, 246, 'run', p.sage, 12) +
      mono(378, 198, 'rise (m)', p.sage, 12, 'start') +
      mono(424, 102, 'Line', p.accent, 14) +
      mono(300, 382, 'Fixed by (P₁, m), (P₁, P₂), or intercepts (a, b)', p.muted, 12)
    ),

    'ag-pt-to-line': (p, { wrap, math, mono }) => wrap(
      `<line x1="68" y1="294" x2="256" y2="112" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="126" y1="322" x2="292" y2="162" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>
       <line x1="158" y1="207" x2="196" y2="254" stroke="${p.accent}" stroke-width="2.8"/>
       <circle cx="158" cy="207" r="5" fill="${p.accent}"/>` +
      mono(138, 196, 'P₁', p.accent, 13, 'end') +
      math(194, 222, 'd', p.accent, 19) +
      mono(176, 356, 'Perpendicular d', p.muted, 12) +
      `<line x1="346" y1="286" x2="528" y2="136" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="358" y1="154" x2="524" y2="278" stroke="${p.sage}" stroke-width="2.6"/>
       <path d="M 476,178 A 48,48 0 0 1 482,246" fill="none" stroke="${p.accent}" stroke-width="2.4"/>` +
      mono(520, 124, 'm₂', p.stroke, 13) +
      mono(520, 296, 'm₁', p.sage, 13) +
      math(498, 218, '&theta;', p.accent, 21) +
      mono(438, 356, 'Angle θ (m₁, m₂)', p.muted, 12)
    ),

    'ag-circle-std': (p, { hid, wrap, axes, math, mono }) => wrap(
      axes(168, 294, 76, 524, 68, 356) +
      `<circle cx="324" cy="198" r="102" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5"/>
       <line x1="324" y1="198" x2="412" y2="146" stroke="${p.accent}" stroke-width="3"/>
       <circle cx="324" cy="198" r="5" fill="${p.accent}"/>
       <circle cx="412" cy="146" r="5" fill="${p.stroke}"/>` +
      mono(324, 224, 'C(h, k)', p.stroke, 13) +
      math(360, 162, 'r', p.accent, 22) +
      mono(426, 138, 'P(x, y)', p.stroke, 12.5, 'start')
    ),

    'ag-parabola-vert': (p, { hid, wrap, axes, curve, mono }) => {
      const sx = x => 210 + x * 48, sy = y => 204 - y * 30;
      let lrArea = `M ${sx(0)},${sy(0)} `;
      for (let i = 0; i <= 24; i++) {
        const y = -3.4 + 6.8 * (i / 24);
        lrArea += `L ${sx((y * y) / 6).toFixed(1)},${sy(y).toFixed(1)} `;
      }
      lrArea += 'Z';
      return wrap(
        `<path d="${lrArea}" fill="url(#${hid})" stroke="none"/>` +
        axes(210, 204, 86, 524, 66, 352) +
        `<line x1="${sx(-1.5)}" y1="74" x2="${sx(-1.5)}" y2="340" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 5"/>` +
        curve(y => [(y * y) / 6, y], -4.2, 4.2, 60, sx, sy, p.stroke, 2.7) +
        `<line x1="${sx(1.5)}" y1="${sy(3)}" x2="${sx(1.5)}" y2="${sy(-3)}" stroke="${p.accent}" stroke-width="2.8"/>
         <circle cx="${sx(0)}" cy="204" r="5" fill="${p.stroke}"/>
         <circle cx="${sx(1.5)}" cy="204" r="5.5" fill="${p.accent}"/>` +
        mono(sx(-1.5), 362, 'Directrix', p.sage, 12) +
        mono(sx(0) - 10, 190, 'V(h,k)', p.stroke, 11.5, 'end') +
        mono(sx(1.5) + 12, 192, 'F', p.accent, 13, 'start') +
        mono(sx(1.5) + 14, 132, 'LR = 4a', p.accent, 12.5, 'start') +
        mono(sx(0.75), 224, 'a', p.accent, 13)
      );
    },

    'ag-ellipse-std': (p, { hid, wrap, axes, math, mono }) => wrap(
      axes(300, 204, 72, 528, 66, 350) +
      `<ellipse cx="300" cy="204" rx="164" ry="102" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5"/>
       <line x1="300" y1="204" x2="464" y2="204" stroke="${p.accent}" stroke-width="2.8"/>
       <line x1="300" y1="204" x2="300" y2="102" stroke="${p.sage}" stroke-width="2.8"/>
       <line x1="300" y1="102" x2="428" y2="204" stroke="${p.ochre}" stroke-width="2.2" stroke-dasharray="5 4"/>
       <circle cx="172" cy="204" r="5.5" fill="${p.accent}"/>
       <circle cx="428" cy="204" r="5.5" fill="${p.accent}"/>` +
      mono(172, 226, 'F₁', p.accent, 12.5) +
      mono(428, 226, 'F₂', p.accent, 12.5) +
      math(284, 154, 'b', p.sage, 21) +
      math(372, 144, 'a', p.ochre, 21) +
      math(362, 226, 'c', p.accent, 19) +
      mono(300, 376, 'Major axis = 2a · Minor axis = 2b · e < 1', p.muted, 12)
    ),

    'ag-hyperbola-std': (p, { wrap, axes, curve, mono }) => {
      const ox = 300, oy = 204, a = 66, b = 52;
      return wrap(
        axes(ox, oy, 76, 524, 66, 348) +
        `<line x1="112" y1="352" x2="488" y2="56" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
         <line x1="112" y1="56" x2="488" y2="352" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
        curve(t => [a * Math.cosh(t), b * Math.sinh(t)], -1.45, 1.45, 44, x => ox + x, y => oy - y, p.accent, 2.8) +
        curve(t => [-a * Math.cosh(t), b * Math.sinh(t)], -1.45, 1.45, 44, x => ox + x, y => oy - y, p.accent, 2.8) +
        `<circle cx="${ox - a}" cy="${oy}" r="4.5" fill="${p.sage}"/>
         <circle cx="${ox + a}" cy="${oy}" r="4.5" fill="${p.sage}"/>
         <circle cx="${ox - 106}" cy="${oy}" r="5" fill="${p.accent}"/>
         <circle cx="${ox + 106}" cy="${oy}" r="5" fill="${p.accent}"/>` +
        mono(ox + a, oy + 24, 'V', p.sage, 12.5) +
        mono(ox + 106, oy - 14, 'F', p.accent, 12.5) +
        mono(446, 114, 'Asymptote', p.muted, 12) +
        mono(300, 376, 'Transverse = 2a · Conjugate = 2b · e > 1', p.muted, 12)
      );
    },

    'ag-conic-disc': (p, { wrap, box, mono }) => wrap(
      box(48, 126, 152, 92, 'Δ < 0', { fill: p.sageSoft, border: p.sage, color: p.sage, size: 17, sub: 'Ellipse / Circle' }) +
      box(224, 126, 152, 92, 'Δ = 0', { fill: p.ochreSoft, border: p.ochre, color: p.ochre, size: 17, sub: 'Parabola' }) +
      box(400, 126, 152, 92, 'Δ > 0', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 17, sub: 'Hyperbola' }) +
      mono(300, 292, 'Ax² + Bxy + Cy² + Dx + Ey + F = 0', p.stroke, 14) +
      mono(300, 326, 'Rotation-invariant conic classifier', p.muted, 12.5)
    ),

    'ag-polar-dist': (p, { wrap, axes, math, mono }) => wrap(
      axes(126, 316, 76, 524, 72, 356, '0°', '90°') +
      `<line x1="126" y1="316" x2="432" y2="232" stroke="${p.sage}" stroke-width="2.6"/>
       <line x1="126" y1="316" x2="344" y2="114" stroke="${p.accent}" stroke-width="2.6"/>
       <line x1="432" y1="232" x2="344" y2="114" stroke="${p.stroke}" stroke-width="2.6" stroke-dasharray="6 4"/>
       <path d="M 218,290 A 96,96 0 0 0 198,250" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>
       <circle cx="432" cy="232" r="5" fill="${p.sage}"/>
       <circle cx="344" cy="114" r="5" fill="${p.accent}"/>` +
      mono(444, 236, 'P₁(r₁, θ₁)', p.sage, 12, 'start') +
      mono(356, 110, 'P₂(r₂, θ₂)', p.accent, 12, 'start') +
      math(296, 294, 'r₁', p.sage, 18) +
      math(220, 200, 'r₂', p.accent, 18) +
      math(408, 166, 'D', p.stroke, 20) +
      mono(244, 260, 'θ₂−θ₁', p.ochre, 11.5)
    ),

    'ag-dist-3d': (p, { wrap, arrow, math, mono }) => wrap(
      arrow(240, 248, 492, 248, 'k', 2) +
      arrow(240, 248, 240, 74, 'k', 2) +
      arrow(240, 248, 108, 350, 'k', 2) +
      `<line x1="240" y1="248" x2="410" y2="128" stroke="${p.accent}" stroke-width="3"/>
       <line x1="410" y1="128" x2="410" y2="286" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <line x1="240" y1="248" x2="410" y2="286" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <circle cx="410" cy="128" r="6" fill="${p.accent}"/>` +
      mono(504, 252, 'y', p.muted, 14, 'start') +
      mono(240, 62, 'z', p.muted, 14) +
      mono(96, 364, 'x', p.muted, 14, 'end') +
      mono(426, 124, 'P(x, y, z)', p.accent, 13, 'start') +
      math(318, 174, 'V', p.accent, 21) +
      mono(300, 384, '3D Euclidean Space & Direction Cosines', p.muted, 12)
    ),

    'dc-power-rule': (p, { wrap, box, arrow }) => wrap(
      box(48, 164, 140, 82, 'u(x), v(x)', { fill: p.well, size: 15, sub: 'Components' }) +
      arrow(196, 205, 254, 124, 'k', 2.2) +
      arrow(196, 205, 254, 205, 's', 2.2) +
      arrow(196, 205, 254, 286, 'a', 2.2) +
      box(264, 96, 276, 56, 'Power Rule', { sub: 'uⁿ → drop exponent n' }) +
      box(264, 178, 276, 56, 'Product Rule', { border: p.sage, fill: p.sageSoft, color: p.sage, sub: 'u·dv + v·du' }) +
      box(264, 260, 276, 56, 'Quotient Rule', { border: p.accent, fill: p.accentSoft, color: p.accent, sub: 'Denominator v²' })
    ),

    'dc-ln': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 210 + x * 64, sy = y => 264 - y * 46;
      return wrap(
        axes(210, 264, 82, 518, 68, 356) +
        curve(x => [x, Math.exp(x * 0.65)], -1.8, 2.3, 44, sx, sy, p.accent, 2.8) +
        curve(x => [x, Math.log(x)], 0.25, 4.5, 44, sx, sy, p.sage, 2.6) +
        `<circle cx="${sx(0)}" cy="${sy(1)}" r="5" fill="${p.accent}"/>
         <circle cx="${sx(1)}" cy="${sy(0)}" r="5" fill="${p.sage}"/>` +
        mono(386, 102, 'y = eᵘ (slope = height)', p.accent, 12.5) +
        mono(444, 184, 'y = ln u (slope = 1/u)', p.sage, 12.5)
      );
    },

    'dc-sin': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 86 + x * 68, sy = y => 206 - y * 92;
      return wrap(
        axes(86, 206, 68, 526, 76, 336, 'u (rad)', '') +
        curve(u => [u, Math.sin(u)], 0, 2 * Math.PI, 80, sx, sy, p.accent, 2.8) +
        curve(u => [u, Math.cos(u)], 0, 2 * Math.PI, 80, sx, sy, p.sage, 2.4, true) +
        mono(224, 96, 'sin u', p.accent, 13.5) +
        mono(472, 96, 'cos u (slope of sin)', p.sage, 12.5, 'end') +
        mono(300, 374, 'All trig differentiation requires radian angle measure', p.muted, 12)
      );
    },

    'dc-vel': (p, { wrap, box, arrow, mono }) => wrap(
      box(48, 162, 134, 80, 'Position S(t)', { fill: p.well, sub: 'm or ft' }) +
      arrow(190, 202, 232, 202, 'a', 2.4) +
      mono(211, 184, 'd/dt', p.accent, 12) +
      box(238, 162, 134, 80, 'Velocity v(t)', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'm/s' }) +
      arrow(380, 202, 422, 202, 's', 2.4) +
      mono(401, 184, 'd/dt', p.sage, 12) +
      box(428, 162, 134, 80, 'Accel a(t)', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'm/s²' }) +
      mono(300, 314, 'Successive time derivatives link S → v → a', p.muted, 12.5)
    ),

    'dc-tangent-line': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 112 + x * 92, sy = y => 318 - y * 24;
      return wrap(
        axes(112, 318, 76, 524, 68, 352) +
        curve(x => [x, 0.55 * x * x + 1], 0.2, 3.8, 44, sx, sy, p.stroke, 2.8) +
        `<line x1="176" y1="312" x2="438" y2="122" stroke="${p.accent}" stroke-width="2.6"/>
         <line x1="230" y1="112" x2="394" y2="338" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>
         <circle cx="${sx(2.2).toFixed(1)}" cy="${sy(3.662).toFixed(1)}" r="6" fill="${p.accent}"/>` +
        mono(444, 114, 'Tangent (m)', p.accent, 12.5, 'start') +
        mono(402, 344, 'Normal (−1/m)', p.sage, 12.5, 'start') +
        mono(276, 224, '(h, k)', p.stroke, 12.5, 'end')
      );
    },

    'dc-critical-pts': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 300 + x * 78, sy = y => 206 - y * 56;
      const f = x => (x ** 3) / 3 - x;
      return wrap(
        axes(300, 206, 76, 524, 68, 350) +
        curve(x => [x, f(x)], -2.15, 2.15, 70, sx, sy, p.stroke, 2.7) +
        `<line x1="${sx(-1.6)}" y1="${sy(0.667)}" x2="${sx(-0.4)}" y2="${sy(0.667)}" stroke="${p.accent}" stroke-width="2.2"/>
         <line x1="${sx(0.4)}" y1="${sy(-0.667)}" x2="${sx(1.6)}" y2="${sy(-0.667)}" stroke="${p.sage}" stroke-width="2.2"/>
         <circle cx="${sx(-1)}" cy="${sy(0.667)}" r="6" fill="${p.accent}"/>
         <circle cx="300" cy="206" r="6" fill="${p.ochre}"/>
         <circle cx="${sx(1)}" cy="${sy(-0.667)}" r="6" fill="${p.sage}"/>` +
        mono(sx(-1), sy(0.667) - 18, 'Max (m=0)', p.accent, 12.5) +
        mono(348, 194, 'Inflection', p.ochre, 12, 'start') +
        mono(sx(1), sy(-0.667) + 26, 'Min (m=0)', p.sage, 12.5)
      );
    },

    'dc-radius-curv': (p, { wrap, axes, curve, math, mono }) => {
      const sx = x => 300 + x * 64, sy = y => 286 - y * 44;
      return wrap(
        axes(300, 286, 82, 518, 66, 352) +
        curve(x => [x, 0.36 * x * x], -2.6, 2.6, 56, sx, sy, p.stroke, 2.8) +
        `<circle cx="300" cy="196" r="90" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 4"/>
         <line x1="300" y1="196" x2="300" y2="286" stroke="${p.accent}" stroke-width="2.8"/>
         <circle cx="300" cy="196" r="4.5" fill="${p.accent}"/>` +
        math(324, 244, 'R_C', p.accent, 19) +
        mono(444, 128, 'Osculating Circle', p.accent, 12.5) +
        mono(300, 378, 'Tighter bend → smaller R_C, larger curvature κ', p.muted, 12)
      );
    },

    'dc-lhopital': (p, { wrap, box, arrow, mono }) => wrap(
      box(48, 162, 152, 82, 'Direct Sub.', { sub: '0 / 0  or  ∞ / ∞', border: p.ochre, fill: p.ochreSoft, color: p.ochre }) +
      arrow(208, 203, 260, 203, 'a', 2.4) +
      box(268, 162, 134, 82, "f'(x) / g'(x)", { border: p.accent, fill: p.accentSoft, color: p.accent, sub: 'Diff. separately' }) +
      arrow(410, 203, 452, 203, 's', 2.4) +
      box(460, 162, 98, 82, 'Limit A', { border: p.sage, fill: p.sageSoft, color: p.sage, sub: 'Re-evaluate' }) +
      mono(300, 320, 'Repeat separately if the ratio remains indeterminate', p.muted, 12.5)
    ),

    'dc-partial-rates': (p, { wrap, box, arrow, mono }) => wrap(
      box(56, 108, 144, 64, 'dx / dt', { border: p.accent, fill: p.accentSoft, color: p.accent, sub: 'Rate of x' }) +
      box(56, 234, 144, 64, 'dy / dt', { border: p.sage, fill: p.sageSoft, color: p.sage, sub: 'Rate of y' }) +
      arrow(208, 140, 294, 186, 'a', 2.4) +
      arrow(208, 266, 294, 218, 's', 2.4) +
      box(304, 158, 232, 88, 'Coupled Rate dQ / dt', { sub: 'Chain Rule via ∂Q/∂x, ∂Q/∂y' }) +
      mono(300, 344, 'Differentiate implicitly w.r.t. time t BEFORE plugging changing values', p.muted, 12)
    ),

    'ic-power': (p, { hid, wrap, axes, curve, mono }) => {
      const sx = x => 116 + x * 92, sy = y => 316 - y * 46;
      let area = `M ${sx(0.8)},316 `;
      for (let i = 0; i <= 30; i++) {
        const x = 0.8 + 2.6 * (i / 30);
        area += `L ${sx(x).toFixed(1)},${sy(0.35 * x * x + 0.8).toFixed(1)} `;
      }
      area += `L ${sx(3.4)},316 Z`;
      return wrap(
        `<path d="${area}" fill="url(#${hid})"/>` +
        axes(116, 316, 76, 524, 68, 348) +
        curve(x => [x, 0.35 * x * x + 0.8], 0.2, 3.8, 44, sx, sy, p.accent, 2.8) +
        mono(sx(0.8), 340, 'a', p.stroke, 13) +
        mono(sx(3.4), 340, 'b', p.stroke, 13) +
        mono(310, 246, 'Accumulated Area', p.accent, 13.5) +
        mono(300, 380, 'Antiderivative reverses differentiation (+ C)', p.muted, 12)
      );
    },

    'ic-sin': (p, { hid, wrap, axes, curve, mono }) => {
      const sx = x => 104 + x * 118, sy = y => 224 - y * 110;
      let posA = `M ${sx(0)},224 `;
      for (let i = 0; i <= 30; i++) { const u = Math.PI * (i / 30); posA += `L ${sx(u).toFixed(1)},${sy(Math.sin(u)).toFixed(1)} `; }
      posA += `L ${sx(Math.PI)},224 Z`;
      return wrap(
        `<path d="${posA}" fill="url(#${hid})"/>` +
        axes(104, 224, 74, 524, 78, 346, 'u', '') +
        curve(u => [u, Math.sin(u)], 0, 3.4, 60, sx, sy, p.accent, 2.8) +
        mono(sx(Math.PI / 2), 182, '∫ sin u du', p.accent, 13.5) +
        mono(sx(Math.PI), 248, 'π', p.stroke, 14) +
        mono(300, 380, 'Signed area under trigonometric waves', p.muted, 12)
      );
    },

    'ic-area-vert': (p, { hid, wrap, axes, curve, mono }) => {
      const sx = x => 104 + x * 112, sy = y => 316 - y * 56;
      const top = x => 3.4 - 0.35 * (x - 2) * (x - 2);
      const bot = x => 0.6 + 0.28 * (x - 2) * (x - 2);
      const xs = 2.15;
      return wrap(
        axes(104, 316, 74, 524, 68, 350) +
        curve(x => [x, top(x)], 0.5, 3.5, 44, sx, sy, p.sage, 2.7) +
        curve(x => [x, bot(x)], 0.5, 3.5, 44, sx, sy, p.accent, 2.7) +
        `<rect x="${sx(xs).toFixed(1)}" y="${sy(top(xs)).toFixed(1)}" width="22" height="${(sy(bot(xs)) - sy(top(xs))).toFixed(1)}" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2"/>` +
        mono(sx(3.1), sy(top(3.1)) - 14, 'y_top', p.sage, 13) +
        mono(sx(3.1), sy(bot(3.1)) + 22, 'y_bot', p.accent, 13) +
        mono(sx(xs) + 11, 340, 'dx', p.stroke, 13)
      );
    },

    'ic-vol-ring': (p, { hid, wrap, axes, curve, mono }) => {
      const sx = x => 116 + x * 130, sy = y => 210 - y * 44;
      return wrap(
        axes(116, 210, 74, 524, 66, 356) +
        curve(x => [x, 1.0 + 0.55 * x], 0, 2.6, 24, sx, sy, p.sage, 2.6) +
        curve(x => [x, 0.35 * x * x], 0, 2.6, 36, sx, sy, p.accent, 2.6) +
        `<ellipse cx="${sx(1.5)}" cy="210" rx="16" ry="${(1.825 * 44).toFixed(1)}" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2"/>
         <ellipse cx="${sx(1.5)}" cy="210" rx="9" ry="${(0.7875 * 44).toFixed(1)}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2"/>` +
        mono(sx(1.5) + 28, 128, 'Outer r_o', p.sage, 12.5, 'start') +
        mono(sx(1.5) + 22, 186, 'Inner r_i', p.accent, 12.5, 'start') +
        mono(300, 382, 'Slice of thickness dh perpendicular to axis', p.muted, 12)
      );
    },

    'de-separable': (p, { wrap, box, arrow, mono }) => wrap(
      box(56, 108, 210, 72, 'M(x) dx', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'x-only terms' }) +
      box(334, 108, 210, 72, 'N(y) dy', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'y-only terms' }) +
      mono(300, 148, '+', p.stroke, 22) +
      arrow(161, 188, 256, 250, 'a', 2.2) +
      arrow(439, 188, 344, 250, 's', 2.2) +
      box(176, 256, 248, 72, 'Integrate Both Sides', { sub: 'Homogeneous: set y = vx first' })
    ),

    'de-exact': (p, { wrap, box, arrow }) => wrap(
      box(56, 108, 190, 70, 'M(x, y) dx', { sub: 'Take ∂M / ∂y', border: p.accent, color: p.accent }) +
      box(354, 108, 190, 70, 'N(x, y) dy', { sub: 'Take ∂N / ∂x', border: p.sage, color: p.sage }) +
      arrow(151, 184, 246, 248, 'a', 2.2) +
      arrow(449, 184, 354, 248, 's', 2.2) +
      box(170, 256, 260, 74, 'Exactness Check', { fill: p.well, sub: 'Match partials → F(x, y) = C' })
    ),

    'de-2nd-distinct': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 92 + t * 72, sy = y => 210 - y * 92;
      return wrap(
        axes(92, 210, 68, 526, 76, 344, 'x', 'y') +
        curve(t => [t, Math.exp(-0.55 * t)], 0, 5.6, 50, sx, sy, p.sage, 2.5, true) +
        curve(t => [t, Math.exp(-0.35 * t) * Math.cos(3.2 * t)], 0, 5.6, 90, sx, sy, p.accent, 2.8) +
        mono(482, 114, 'Real roots (decay)', p.sage, 12, 'end') +
        mono(482, 306, 'Complex a ± bi (damped wave)', p.accent, 12, 'end')
      );
    }
  });

  if (typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'ag-dist-2d':        'ag-midpoint',
      'ag-slope':          'ag-midpoint',
      'ag-line-slope-int': 'ag-line-pt-slope',
      'ag-line-intercept': 'ag-line-pt-slope',
      'ag-line-general':   'ag-line-pt-slope',
      'ag-parallel-lines': 'ag-pt-to-line',
      'ag-angle-lines':    'ag-pt-to-line',
      'ag-circle-radius':  'ag-circle-std',
      'ag-parabola-horiz': 'ag-parabola-vert',
      'ag-parabola-area':  'ag-parabola-vert',
      'ag-ellipse-focus':  'ag-ellipse-std',
      'ag-ellipse-lr':     'ag-ellipse-std',
      'ag-hyperbola-focus':'ag-hyperbola-std',
      'ag-hyperbola-asymp':'ag-hyperbola-std',
      'ag-polar-x':        'ag-polar-dist',
      'ag-polar-y':        'ag-polar-dist',
      'ag-dir-cosine':     'ag-dist-3d',
      'ag-pt-to-plane':    'ag-dist-3d',
      'dc-product-rule':   'dc-power-rule',
      'dc-quotient-rule':  'dc-power-rule',
      'dc-exp-e':          'dc-ln',
      'dc-exp-a':          'dc-ln',
      'dc-cos':            'dc-sin',
      'dc-tan':            'dc-sin',
      'dc-sec':            'dc-sin',
      'dc-accel':          'dc-vel',
      'dc-normal-line':    'dc-tangent-line',
      'dc-inflection':     'dc-critical-pts',
      'dc-curvature':      'dc-radius-curv',
      'ic-ln':             'ic-power',
      'ic-exp-e':          'ic-power',
      'ic-exp-a':          'ic-power',
      'ic-cos':            'ic-sin',
      'ic-sec2':           'ic-sin',
      'ic-tan':            'ic-sin',
      'ic-area-horiz':     'ic-area-vert',
      'ic-vol-disk':       'ic-vol-ring',
      'de-homog':          'de-separable',
      'de-2nd-equal':      'de-2nd-distinct',
      'de-2nd-complex':    'de-2nd-distinct'
    });
  }
})();