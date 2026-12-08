(() => {
  if (!window.MeslData) return;

  const SLIDES = [
    // ==================== ANALYTIC GEOMETRY (DAYS 7–8) ====================
    {
      id: 'ag-midpoint-dist-slope',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Midpoint, Distance & Slope (2D)',
      latex: String.raw`M\!\left(\frac{x_1+x_2}{2},\,\frac{y_1+y_2}{2}\right),\quad D=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\quad m=\frac{y_2-y_1}{x_2-x_1}`,
      fallbackHtml: 'M((x₁+x₂)/2, (y₁+y₂)/2) · D = √[(x₂−x₁)²+(y₂−y₁)²] · m = (y₂−y₁)/(x₂−x₁)',
      legend: [['(x₁, y₁), (x₂, y₂)', 'Cartesian coordinates of two endpoints (abscissa x, ordinate y)'], ['D', 'Euclidean distance between P₁ and P₂'], ['m', 'slope (rise over run; undefined for vertical lines)']],
      trap: 'Keep subtraction order consistent in slope: (y₂ − y₁)/(x₂ − x₁). Reversing only numerator or denominator flips the sign of m.',
      intuition: 'Distance is the Pythagorean hypotenuse of Δx and Δy; midpoint averages the coordinates; slope measures vertical rise per unit horizontal run.'
    },
    {
      id: 'ag-coord-area',
      subject: 'math', topics: ['analytic-geom', 'triangles'], category: '2d', measure: 'area',
      title: 'Polygon Area from Coordinates (Determinant)',
      latex: String.raw`A_{\triangle} = \frac{1}{2}\left|\begin{vmatrix}x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1\end{vmatrix}\right|,\qquad A_{\square} = \left|\begin{vmatrix}x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1\end{vmatrix}\right|`,
      fallbackHtml: 'A_triangle = (1/2)|det[xᵢ, yᵢ, 1]| · A_parallelogram = |det| of 3 consecutive vertices',
      legend: [['(xᵢ, yᵢ)', 'ordered vertices in the Cartesian plane'], ['A_□', 'area of square, rectangle, or parallelogram using any 3 consecutive vertices']],
      trap: 'For a general n-gon shoelace determinant, list vertices in strict counterclockwise or clockwise order around the perimeter; take absolute value so area is positive.',
      intuition: 'Half the 2D cross-product determinant measures the exact signed triangle area; doubling it gives the spanned parallelogram.'
    },
    {
      id: 'ag-line-forms',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Standard Equations of a Straight Line',
      latex: String.raw`y-y_1=m(x-x_1),\quad y=mx+b,\quad \frac{x}{a}+\frac{y}{b}=1,\quad Ax+By+C=0`,
      fallbackHtml: 'Point-slope: y−y₁=m(x−x₁) · Slope-int: y=mx+b · Intercept: x/a + y/b = 1',
      legend: [['m', 'slope of the line (= −A/B in general form)'], ['a, b', 'x-intercept (a, 0) and y-intercept (0, b)'], ['(x₁, y₁)', 'known point lying on the line']],
      trap: 'In intercept form x/a + y/b = 1, the right-hand side MUST equal +1 and both x and y coefficients in the numerators must be 1.',
      intuition: 'Every straight line is uniquely fixed by either two points, a point plus slope, or its two axis intercepts.'
    },
    {
      id: 'ag-line-dist-angle',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'angle',
      title: 'Line Distances & Angle Between Two Lines',
      latex: String.raw`d=\frac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}},\quad d_{\parallel}=\frac{|C_2-C_1|}{\sqrt{A^2+B^2}},\quad \tan\theta=\frac{m_2-m_1}{1+m_1m_2}`,
      fallbackHtml: 'd = |Ax₁+By₁+C|/√(A²+B²) · d∥ = |C₂−C₁|/√(A²+B²) · tan θ = (m₂−m₁)/(1+m₁m₂)',
      legend: [['d', 'perpendicular distance from P₁(x₁, y₁) to Ax + By + C = 0'], ['d∥', 'distance between parallel lines with identical A and B'], ['Parallel / Perp.', 'm₂ = m₁ (parallel) · m₂ = −1/m₁ (perpendicular)']],
      trap: 'Before using d∥ = |C₂ − C₁|/√(A² + B²), scale both line equations so their A and B coefficients match identically.',
      intuition: 'Dividing by √(A² + B²) normalizes the normal vector (A, B) to unit length so the linear residual measures exact perpendicular distance.'
    },
    {
      id: 'ag-circle',
      subject: 'math', topics: ['analytic-geom', 'circles'], category: '2d', measure: 'length',
      title: 'Circle Standard Form & General Shortcuts',
      latex: String.raw`(x-h)^2+(y-k)^2=r^2,\qquad h=-\frac{D}{2A},\quad k=-\frac{E}{2A},\quad r^2=\frac{D^2+E^2-4AF}{4A^2}`,
      fallbackHtml: '(x−h)² + (y−k)² = r² · h = −D/2A · k = −E/2A · e = 0',
      legend: [['(h, k)', 'center of the circle from Ax² + Ay² + Dx + Ey + F = 0'], ['r', 'radius of the circle (eccentricity e = 0)']],
      trap: 'General circle form requires A = C (identical non-zero coefficients on x² and y²) and B = 0 (no xy term). Watch the sign of F.',
      intuition: 'A circle is the plane section perpendicular to a cone axis—every point stays at constant distance r from center (h, k).'
    },
    {
      id: 'ag-parabola',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'area',
      title: 'Parabola Forms, Latus Rectum & Area',
      latex: String.raw`(x-h)^2=\pm 4a(y-k),\quad (y-k)^2=\pm 4a(x-h),\quad LR=4a,\quad A_{LR}=\frac{8}{3}a^2`,
      fallbackHtml: '(x−h)² = ±4a(y−k) · (y−k)² = ±4a(x−h) · LR = 4a · A_LR = (8/3)a²',
      legend: [['a', 'focal distance (vertex to focus = vertex to directrix; e = 1)'], ['LR = 4a', 'latus rectum chord through focus (2a on each side)'], ['A_LR', "Alcorcon's formula for area bounded by parabola and latus rectum"]],
      trap: 'Ratio shortcut for parabolas from the vertex: y₁²/y₂² = x₁/x₂ (horizontal axis) or x₁²/x₂² = y₁/y₂ (vertical axis). Only ONE variable is squared.',
      intuition: 'Every point on a parabola is equidistant from the focus and directrix (eccentricity e = 1), making its latus rectum exactly 4a wide.'
    },
    {
      id: 'ag-ellipse',
      subject: 'math', topics: ['analytic-geom', 'circles'], category: '2d', measure: 'length',
      title: 'Ellipse Standard Forms & Properties',
      latex: String.raw`\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1,\qquad a=\sqrt{b^2+c^2},\quad e=\frac{c}{a}<1,\quad LR=\frac{2b^2}{a}`,
      fallbackHtml: '(x−h)²/a² + (y−k)²/b² = 1 · a² = b² + c² · e = c/a < 1 · LR = 2b²/a',
      legend: [['a, b', 'semi-major axis (always a > b) and semi-minor axis'], ['c = ae', 'distance from center to each focus; directrix distance = a/e'], ['h, k', 'from Ax² + Cy² + Dx + Ey + F = 0: h = −D/(2A), k = −E/(2C)']],
      trap: 'In an ellipse, a is ALWAYS the larger denominator (hypotenuse of right triangle b-c-a), and the major axis aligns with whichever variable sits over a².',
      intuition: 'Sum of distances from any point on the ellipse to both foci stays constant at 2a; higher c/a stretches the ellipse flatter.'
    },
    {
      id: 'ag-hyperbola',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'length',
      title: 'Hyperbola Forms, Asymptotes & Properties',
      latex: String.raw`\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1,\quad c=\sqrt{a^2+b^2},\quad e=\frac{c}{a}>1,\quad y-k=\pm\frac{b}{a}(x-h)`,
      fallbackHtml: '(x−h)²/a² − (y−k)²/b² = 1 · c² = a² + b² · e = c/a > 1 · LR = 2b²/a',
      legend: [['2a, 2b', 'transverse axis (2a, under positive term) and conjugate axis (2b)'], ['c = ae', 'center-to-focus distance (c > a, so e > 1); directrix = a/e'], ['Asymptotes', 'y − k = ±(b/a)(x − h) for horizontal; ±(a/b)(x − h) for vertical']],
      trap: 'Unlike an ellipse, a is NOT always greater than b—a² is strictly the denominator of the POSITIVE term, and c is the hypotenuse (c² = a² + b²).',
      intuition: 'Difference of distances to the two foci stays constant at 2a, forcing the two open branches to hug the diagonal asymptotes.'
    },
    {
      id: 'ag-conic-disc',
      subject: 'math', topics: ['analytic-geom'], category: '2d', measure: 'angle',
      title: 'General Conic & Inclined Axis Discriminant',
      latex: String.raw`Ax^2+Bxy+Cy^2+Dx+Ey+F=0,\qquad \Delta=B^2-4AC`,
      fallbackHtml: 'Δ = B² − 4AC: < 0 Ellipse · = 0 Parabola · > 0 Hyperbola',
      legend: [['B² − 4AC < 0', 'Ellipse (Circle if A = C and B = 0)'], ['B² − 4AC = 0', 'Parabola'], ['B² − 4AC > 0', 'Hyperbola (e.g., xy = k has A = C = 0, B ≠ 0)']],
      trap: 'The cross term Bxy rotates the conic axes; the discriminant B² − 4AC is rotation-invariant and classifies the curve immediately without rotating.',
      intuition: 'Matches the quadratic discriminant: negative closes the curve (ellipse), zero opens one branch (parabola), positive splits two branches (hyperbola).'
    },
    {
      id: 'ag-polar',
      subject: 'math', topics: ['analytic-geom', 'trigonometry'], category: '2d', measure: 'length',
      title: 'Polar Coordinates & Polar Distance',
      latex: String.raw`x=r\cos\theta,\quad y=r\sin\theta,\quad r=\sqrt{x^2+y^2},\quad D=\sqrt{r_1^2+r_2^2-2r_1r_2\cos(\theta_2-\theta_1)}`,
      fallbackHtml: 'x = r cos θ · y = r sin θ · D = √[r₁² + r₂² − 2r₁r₂ cos(θ₂ − θ₁)]',
      legend: [['r', 'radial distance from origin (pole) to point P'], ['θ', 'polar angle measured counterclockwise from +x axis'], ['D', 'Law of Cosines distance between P₁(r₁, θ₁) and P₂(r₂, θ₂)']],
      trap: 'Polar distance is simply the Law of Cosines with included angle (θ₂ − θ₁); on Canon F-789SGA, Shift Pol( and Shift Rec( convert instantly.',
      intuition: 'Points in a plane can be addressed by radial reach r and sweep angle θ instead of rectangular grid offsets (x, y).'
    },
    {
      id: 'ag-solid-3d',
      subject: 'math', topics: ['analytic-geom', 'solids-general'], category: '2d', measure: 'length',
      title: '3D Distance, Direction Cosines & Point-to-Plane',
      latex: String.raw`d=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2},\quad \cos\theta_x=\frac{x}{V},\quad D=\frac{|Ax+By+Cz+D_0|}{\sqrt{A^2+B^2+C^2}}`,
      fallbackHtml: 'd = √(Δx²+Δy²+Δz²) · cos θₓ = x/V · D_plane = |Ax+By+Cz+D₀|/√(A²+B²+C²)',
      legend: [['V', '3D vector length / sphere radius √(x² + y² + z²)'], ['cos θₓ, θᵧ, θ_z', 'direction cosines satisfying cos²θₓ + cos²θᵧ + cos²θ_z = 1'], ['D', 'perpendicular distance from point (x, y, z) to plane Ax+By+Cz+D₀=0']],
      trap: 'Angle between two 3D vectors uses the 3D dot product: cos θ = (x₁x₂ + y₁y₂ + z₁z₂) / (|V₁||V₂|).',
      intuition: 'Every 2D analytic geometry formula extends cleanly into 3D space simply by adding the orthogonal z-component.'
    },

    // ==================== DIFFERENTIAL CALCULUS (DAYS 9–10) ====================
    {
      id: 'dc-basic-rules',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Power, Product & Quotient Rules',
      latex: String.raw`d(u^n)=nu^{n-1}du,\qquad d(uv)=u\,dv+v\,du,\qquad d\!\left(\frac{u}{v}\right)=\frac{v\,du-u\,dv}{v^2}`,
      fallbackHtml: 'd(uⁿ) = nuⁿ⁻¹du · d(uv) = udv + vdu · d(u/v) = (vdu − udv)/v²',
      legend: [['d(c) = 0', 'derivative of any constant is zero'], ['u, v', 'differentiable functions of x'], ['du', 'chain-rule inner differential factor']],
      trap: 'In the quotient rule, the numerator starts with v·du MINUS u·dv (low d-high minus high d-low)—reversing the order flips the sign.',
      intuition: 'Expanding (u + du)(v + dv) − uv drops the tiny second-order du·dv term, leaving u·dv + v·du.'
    },
    {
      id: 'dc-log-exp',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Logarithmic & Exponential Derivatives',
      latex: String.raw`d(\ln u)=\frac{du}{u},\quad d(\log_a u)=\frac{\log_a e}{u}\,du,\quad d(e^u)=e^u\,du,\quad d(a^u)=a^u\ln a\,du`,
      fallbackHtml: 'd(ln u) = du/u · d(eᵘ) = eᵘ du · d(aᵘ) = aᵘ ln a du',
      legend: [['eᵘ', 'unique exponential function equal to its own derivative'], ['ln a', 'base-conversion scaling factor for non-e bases (logₐ e = 1/ln a)']],
      trap: 'Do NOT apply the power rule to aˣ (variable in exponent → aˣ ln a) or confuse it with xᵃ (variable in base → a xᵃ⁻¹).',
      intuition: 'e is specifically chosen so the slope of eˣ at every point equals its exact height eˣ.'
    },
    {
      id: 'dc-trig',
      subject: 'math', topics: ['diff-calc', 'trigonometry'], category: '2d', measure: 'angle',
      title: 'Trigonometric Differentiation Rules',
      latex: String.raw`d(\sin u)=\cos u\,du,\quad d(\cos u)=-\sin u\,du,\quad d(\tan u)=\sec^2 u\,du,\quad d(\sec u)=\sec u\tan u\,du`,
      fallbackHtml: 'd(sin u)=cos u du · d(cos u)=−sin u du · d(tan u)=sec²u du · d(cot u)=−csc²u du · d(csc u)=−csc u cot u du',
      legend: [['Co-functions', 'every "co-" derivative (cos, cot, csc) carries a MINUS sign'], ['d(cot u), d(csc u)', '−csc²u du and −csc u cot u du']],
      trap: 'In calculus, ALL trig derivatives assume u is in RADIANS—if differentiated in degrees, an extra π/180 factor appears.',
      intuition: 'As angle u advances around the unit circle, the velocity vector of (cos u, sin u) rotates 90° ahead to (−sin u, cos u).'
    },
    {
      id: 'dc-kinematics',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Particle Velocity & Acceleration (Calculus)',
      latex: String.raw`v = \frac{dS}{dt},\qquad a = \frac{dv}{dt} = \frac{d^2S}{dt^2}`,
      fallbackHtml: 'v = dS/dt · a = dv/dt = d²S/dt²',
      legend: [['S = f(t)', 'position / displacement as a function of time t'], ['v', 'instantaneous velocity (first time derivative)'], ['a', 'instantaneous acceleration (second time derivative)']],
      trap: 'When a particle reverses direction or reaches peak height, v = 0 (not necessarily a = 0). Maximum velocity occurs where a = 0.',
      intuition: 'Velocity is the slope of the S–t curve; acceleration is the slope of the v–t curve (concavity of S–t).'
    },
    {
      id: 'dc-tangent-normal',
      subject: 'math', topics: ['diff-calc', 'analytic-geom'], category: '2d', measure: 'angle',
      title: 'Tangent Line & Normal Line to a Curve',
      latex: String.raw`m=\left.\frac{dy}{dx}\right|_{(h,k)},\qquad y-k=m(x-h),\qquad y-k=-\frac{1}{m}(x-h)`,
      fallbackHtml: 'Tangent: y − k = m(x − h) · Normal: y − k = (−1/m)(x − h)',
      legend: [['(h, k)', 'point of tangency lying on y = f(x)'], ['m', 'instantaneous curve slope evaluated at x = h'], ['−1/m', 'negative reciprocal slope of the perpendicular normal line']],
      trap: 'Evaluate m = dy/dx at x = h FIRST to get a numerical slope before plugging into y − k = m(x − h); never leave an un-evaluated function of x as m.',
      intuition: 'Zooming infinitely close to a smooth curve makes it indistinguishable from its tangent line; the normal runs perpendicular at 90°.'
    },
    {
      id: 'dc-critical-pts',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Maxima, Minima & Points of Inflection',
      latex: String.raw`y'=0\;\text{ (Critical)}:\quad y''<0\;\text{ (Max)},\quad y''>0\;\text{ (Min)},\qquad y''=0\;\text{ (Inflection)}`,
      fallbackHtml: 'y′ = 0: y″ < 0 Max, y″ > 0 Min · y″ = 0 Point of Inflection',
      legend: [['y′ = 0', 'horizontal tangent (stationary critical point)'], ['y″ < 0 / > 0', 'concave down (peak/maximum) vs. concave up (valley/minimum)'], ['y″ = 0', 'concavity switches sign at an inflection point']],
      trap: 'Students frequently flip the second-derivative test: negative y″ means concave DOWN (cap/arch → MAXIMUM), while positive y″ means concave UP (cup → MINIMUM).',
      intuition: 'At peaks and valleys the slope momentarily flattens to zero; curvature direction (y″) tells whether the curve arches over a peak or dips into a valley.'
    },
    {
      id: 'dc-curvature',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Curvature & Radius of Curvature',
      latex: String.raw`R_C = \frac{\left[1+(y')^2\right]^{3/2}}{|y''|},\qquad \kappa = \frac{|y''|}{\left[1+(y')^2\right]^{3/2}} = \frac{1}{R_C}`,
      fallbackHtml: 'R_C = [1 + (y′)²]^(3/2) / |y″| · κ = 1 / R_C',
      legend: [['R_C', 'radius of the osculating circle best fitting the curve at that point'], ['κ', 'curvature (rate of turning per unit arc length)'], ['y′, y″', 'first and second derivatives evaluated at the point']],
      trap: 'Do NOT forget the 3/2 power on [1 + (y′)²]—a straight line or inflection point has y″ = 0, giving κ = 0 and infinite radius R_C.',
      intuition: 'A tighter bend fits a smaller tangent circle (small R_C, large κ); a gentler curve fits a huge circle (large R_C, small κ).'
    },
    {
      id: 'dc-lhopital',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: "Limits & L'Hôpital's Rule",
      latex: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)} \quad \text{for } \frac{0}{0}\text{ or }\frac{\infty}{\infty}`,
      fallbackHtml: 'lim f(x)/g(x) = lim f′(x)/g′(x) when direct substitution gives 0/0 or ∞/∞',
      legend: [['Indeterminate forms', '0/0, ∞/∞, 0·∞, ∞−∞, 0⁰, ∞⁰, 1^∞'], ['Repeated use', 'differentiate numerator & denominator SEPARATELY until determinate']],
      trap: "NEVER use the quotient rule inside L'Hôpital's Rule—differentiate top and bottom independently, and ALWAYS verify 0/0 or ∞/∞ before applying.",
      intuition: 'Near a shared zero, the ratio of two smooth functions approaches the ratio of their instantaneous slopes.'
    },
    {
      id: 'dc-partial-rates',
      subject: 'math', topics: ['diff-calc'], category: '2d', measure: 'length',
      title: 'Partial Differentiation & Related Time Rates',
      latex: String.raw`\frac{\partial M}{\partial x}\;\;(y=\text{const}),\qquad \frac{dQ}{dt}=\frac{\partial Q}{\partial x}\frac{dx}{dt}+\frac{\partial Q}{\partial y}\frac{dy}{dt}`,
      fallbackHtml: '∂M/∂x (hold y constant) · dQ/dt = (∂Q/∂x)(dx/dt) + (∂Q/∂y)(dy/dt)',
      legend: [['∂M/∂x, ∂M/∂y', 'partial rates holding all other independent variables constant'], ['dQ/dt', 'related time rate obtained by implicit differentiation w.r.t. t']],
      trap: 'In related-rate problems, NEVER substitute changing numerical values BEFORE differentiating—only plug in true constants before taking d/dt.',
      intuition: 'Chain rule propagates the speed of each changing dimension into the total rate of change of the coupled geometric quantity.'
    },

    // ==================== INTEGRAL CALCULUS & DIFFERENTIAL EQUATIONS (DAYS 10–11) ====================
    {
      id: 'ic-power-exp',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'area',
      title: 'Power, Log & Exponential Integrals',
      latex: String.raw`\int u^n\,du=\frac{u^{n+1}}{n+1}+C,\quad \int\frac{du}{u}=\ln|u|+C,\quad \int e^u\,du=e^u+C,\quad \int a^u\,du=\frac{a^u}{\ln a}+C`,
      fallbackHtml: '∫uⁿdu = uⁿ⁺¹/(n+1)+C · ∫du/u = ln|u|+C · ∫eᵘdu = eᵘ+C · ∫ln u du = u ln u − u + C',
      legend: [['n ≠ −1', 'power rule fails at n = −1, where ∫ du/u = ln|u| + C takes over'], ['∫ ln u du', 'u ln u − u + C (via integration by parts)'], ['+ C', 'constant of integration for indefinite integrals']],
      trap: 'When integrating aᵘ, DIVIDE by ln a (derivative multiplies by ln a). Always verify du is present before applying any u-form.',
      intuition: 'Integration reverses differentiation—accumulating infinitesimal slices f(x)dx back into total net change.'
    },
    {
      id: 'ic-trig',
      subject: 'math', topics: ['int-calc-de', 'trigonometry'], category: '2d', measure: 'area',
      title: 'Trigonometric Integration Formulas',
      latex: String.raw`\int\sin u\,du=-\cos u+C,\quad \int\cos u\,du=\sin u+C,\quad \int\sec^2 u\,du=\tan u+C,\quad \int\tan u\,du=\ln|\sec u|+C`,
      fallbackHtml: '∫sin u du = −cos u · ∫cos u du = sin u · ∫tan u du = ln|sec u| · ∫sec u du = ln|sec u + tan u|',
      legend: [['∫ csc²u du / ∫ cot u du', '−cot u + C and ln|sin u| + C'], ['∫ sec u du / ∫ csc u du', 'ln|sec u + tan u| + C and ln|csc u − cot u| + C']],
      trap: 'Sign trap: ∫ sin u du is NEGATIVE cos u (opposite of d(sin u) = +cos u), while ∫ cos u du is POSITIVE sin u.',
      intuition: 'Every basic trig integral reverses its paired derivative; tangent and cotangent integrate via ∫ du/u = ln|u|.'
    },
    {
      id: 'ic-plane-area',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'area',
      title: 'Plane Area Between Two Curves',
      latex: String.raw`A=\int_a^b (y_{\text{top}}-y_{\text{bot}})\,dx \qquad\text{or}\qquad A=\int_c^d (x_{\text{right}}-x_{\text{left}})\,dy`,
      fallbackHtml: 'Vertical strip: ∫(y₂−y₁)dx · Horizontal strip: ∫(x₂−x₁)dy',
      legend: [['Vertical strip (dx)', 'integrates height (y_top − y_bot) across x ∈ [a, b]'], ['Horizontal strip (dy)', 'integrates width (x_right − x_left) across y ∈ [c, d]']],
      trap: 'Strip Validity Rule: both ends of the strip must stay on the SAME two curve/line equations across [a, b]. If a boundary switches mid-region, split the integral or swap dx ↔ dy. Always write f(x) for dx and f(y) for dy.',
      intuition: 'Sums infinitely many thin rectangular strips of length (upper − lower) and infinitesimal thickness dx or dy.'
    },
    {
      id: 'ic-vol-rev',
      subject: 'math', topics: ['int-calc-de', 'solids-general'], category: '2d', measure: 'volume',
      title: 'Volume of Revolution (Disk & Ring Method)',
      latex: String.raw`V_{\text{disk}}=\pi\int r^2\,dh,\qquad V_{\text{ring}}=\pi\int\left(r_o^2-r_i^2\right)dh`,
      fallbackHtml: 'Disk: V = ∫πr² dh · Ring/Washer: V = ∫π(r_o² − r_i²) dh',
      legend: [['r', 'perpendicular radius from axis of rotation to curve'], ['r_o, r_i', 'outer radius and inner hole radius of a hollow washer slice'], ['dh', 'slice thickness parallel to the axis of rotation (dx or dy)']],
      trap: 'ALWAYS square r_o and r_i BEFORE subtracting: r_o² − r_i² ≠ (r_o − r_i)². Slice is ALWAYS perpendicular to the axis of revolution.',
      intuition: 'Stacks circular disks (πr² dh) or hollow washers (π(r_o² − r_i²) dh) along the axis of rotation.'
    },
    {
      id: 'de-separable-homog',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: 'Variable Separable & Homogeneous 1st-Order DE',
      latex: String.raw`M(x)\,dx + N(y)\,dy = 0 \implies \int M(x)\,dx + \int N(y)\,dy = C,\qquad \text{Homog: } y=vx,\; dy=v\,dx+x\,dv`,
      fallbackHtml: 'Separable: ∫M(x)dx + ∫N(y)dy = C · Homogeneous: y = vx, dy = vdx + xdv',
      legend: [['Separable', 'all x terms grouped with dx and all y terms grouped with dy'], ['Homogeneous', 'every term has identical total degree (substitute y = vx to separate)']],
      trap: 'After solving a homogeneous DE in v and x, always substitute back v = y/x at the end.',
      intuition: 'Substituting y = vx factors out xⁿ from every same-degree term, reducing homogeneous DEs straight back to variable separable form.'
    },
    {
      id: 'de-exact',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: 'Exact Differential Equations & Test',
      latex: String.raw`M(x,y)\,dx+N(x,y)\,dy=0\;\text{ is Exact }\iff \frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}`,
      fallbackHtml: 'Mdx + Ndy = 0 is Exact iff ∂M/∂y = ∂N/∂x',
      legend: [['∂M/∂y = ∂N/∂x', 'exactness criterion confirming Mdx + Ndy = dF(x, y)'], ['Special forms', 'd(uv) = udv + vdu · d(u/v) = (vdu − udv)/v²']],
      trap: 'Do NOT double-count terms that appear in both ∫M dx and ∫N dy when assembling the potential function F(x, y) = C.',
      intuition: 'Equality of mixed partials guarantees the expression is the exact total differential dF of some scalar curve family F(x, y) = C.'
    },
    {
      id: 'de-2nd-order',
      subject: 'math', topics: ['int-calc-de'], category: '2d', measure: 'length',
      title: '2nd-Order Homogeneous Linear DE (Const. Coeff.)',
      latex: String.raw`y''+Ay'+By=0 \implies m^2+Am+B=0:\quad C_1e^{m_1x}+C_2e^{m_2x}\;|\;(C_1+C_2x)e^{mx}\;|\;e^{ax}(C_1\cos bx+C_2\sin bx)`,
      fallbackHtml: 'm²+Am+B=0: distinct C₁e^(m₁x)+C₂e^(m₂x) · equal (C₁+C₂x)e^(mx) · complex e^(ax)(C₁cos bx+C₂sin bx)',
      legend: [['Real distinct (m₁ ≠ m₂)', 'y = C₁e^(m₁x) + C₂e^(m₂x) (overdamped)'], ['Real equal (m₁ = m₂ = m)', 'y = (C₁ + C₂x)e^(mx) (critically damped)'], ['Complex (a ± bi)', 'y = e^(ax)(C₁cos bx + C₂sin bx) (underdamped oscillation)']],
      trap: 'For repeated roots, multiply the second term by x so the two solutions remain linearly independent; for complex roots a ± bi, a goes in the exponential and b inside cos/sin.',
      intuition: 'Trying y = e^(mx) converts the 2nd-order differential equation into a plain quadratic equation whose roots govern decay and oscillation.'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== SPOILER-FREE NEO-BRUTALIST SVG DIAGRAMS (DAYS 7–11) ====================
  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'ag-midpoint-dist-slope': (p, { wrap, axes, mono }) => wrap(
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

    'ag-line-forms': (p, { wrap, axes, mono }) => wrap(
      axes(148, 302, 76, 524, 68, 358) +
      `<line x1="94" y1="336" x2="486" y2="88" stroke="${p.accent}" stroke-width="3"/>
       <polyline points="266,227 364,227 364,165" fill="none" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="5 4"/>
       <circle cx="148" cy="302" r="4" fill="${p.muted}"/>
       <circle cx="266" cy="227" r="5.5" fill="${p.stroke}"/>
       <circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>
       <circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>` +
      `<circle cx="148" cy="302" r="0"/>` +
      mono(252, 212, 'P₁(x₁, y₁)', p.stroke, 12.5, 'end') +
      mono(322, 246, 'run', p.sage, 12) +
      mono(378, 198, 'rise (m)', p.sage, 12, 'start') +
      mono(424, 102, 'Line', p.accent, 14) +
      mono(300, 382, 'Fixed by (P₁, m), (P₁, P₂), or intercepts (a, b)', p.muted, 12)
    ),

    'ag-line-dist-angle': (p, { wrap, math, mono }) => wrap(
      // Left: parallel lines + point distance d
      `<line x1="68" y1="294" x2="256" y2="112" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="126" y1="322" x2="292" y2="162" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>
       <line x1="158" y1="207" x2="196" y2="254" stroke="${p.accent}" stroke-width="2.8"/>
       <circle cx="158" cy="207" r="5" fill="${p.accent}"/>` +
      mono(138, 196, 'P₁', p.accent, 13, 'end') +
      math(194, 222, 'd', p.accent, 19) +
      mono(176, 356, 'Perpendicular d', p.muted, 12) +
      // Right: intersecting lines with angle θ
      `<line x1="346" y1="286" x2="528" y2="136" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="358" y1="154" x2="524" y2="278" stroke="${p.sage}" stroke-width="2.6"/>
       <path d="M 476,178 A 48,48 0 0 1 482,246" fill="none" stroke="${p.accent}" stroke-width="2.4"/>` +
      mono(520, 124, 'm₂', p.stroke, 13) +
      mono(520, 296, 'm₁', p.sage, 13) +
      math(498, 218, '&theta;', p.accent, 21) +
      mono(438, 356, 'Angle θ (m₁, m₂)', p.muted, 12)
    ),

    'ag-circle': (p, { hid, wrap, axes, math, mono }) => wrap(
      axes(168, 294, 76, 524, 68, 356) +
      `<circle cx="324" cy="198" r="102" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5"/>
       <line x1="324" y1="198" x2="412" y2="146" stroke="${p.accent}" stroke-width="3"/>
       <circle cx="324" cy="198" r="5" fill="${p.accent}"/>
       <circle cx="412" cy="146" r="5" fill="${p.stroke}"/>` +
      mono(324, 224, 'C(h, k)', p.stroke, 13) +
      math(360, 162, 'r', p.accent, 22) +
      mono(426, 138, 'P(x, y)', p.stroke, 12.5, 'start')
    ),

    'ag-parabola': (p, { hid, wrap, axes, curve, mono }) => {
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

    'ag-ellipse': (p, { hid, wrap, axes, math, mono }) => wrap(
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

    'ag-hyperbola': (p, { wrap, axes, curve, math, mono }) => {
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

    'ag-polar': (p, { wrap, axes, math, mono }) => wrap(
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

    'ag-solid-3d': (p, { wrap, arrow, math, mono }) => wrap(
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
      mono(300, 384, '3D Vector Length & Direction Cosines', p.muted, 12)
    ),

    'dc-basic-rules': (p, { wrap, box, arrow, mono }) => wrap(
      box(48, 164, 140, 82, 'u(x), v(x)', { fill: p.well, size: 15, sub: 'Components' }) +
      arrow(196, 205, 254, 124, 'k', 2.2) +
      arrow(196, 205, 254, 205, 's', 2.2) +
      arrow(196, 205, 254, 286, 'a', 2.2) +
      box(264, 96, 276, 56, 'Power Rule', { sub: 'uⁿ → drop exponent n' }) +
      box(264, 178, 276, 56, 'Product Rule', { border: p.sage, fill: p.sageSoft, color: p.sage, sub: 'u·dv + v·du' }) +
      box(264, 260, 276, 56, 'Quotient Rule', { border: p.accent, fill: p.accentSoft, color: p.accent, sub: 'Denominator v²' })
    ),

    'dc-log-exp': (p, { wrap, axes, curve, mono }) => {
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

    'dc-trig': (p, { wrap, axes, curve, mono }) => {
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

    'dc-kinematics': (p, { wrap, box, arrow, mono }) => wrap(
      box(48, 162, 134, 80, 'Position S(t)', { fill: p.well, sub: 'm or ft' }) +
      arrow(190, 202, 232, 202, 'a', 2.4) +
      mono(211, 184, 'd/dt', p.accent, 12) +
      box(238, 162, 134, 80, 'Velocity v(t)', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'm/s' }) +
      arrow(380, 202, 422, 202, 's', 2.4) +
      mono(401, 184, 'd/dt', p.sage, 12) +
      box(428, 162, 134, 80, 'Accel a(t)', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'm/s²' }) +
      mono(300, 314, 'Successive time derivatives link S → v → a', p.muted, 12.5)
    ),

    'dc-tangent-normal': (p, { wrap, axes, curve, mono }) => {
      const sx = x => 112 + x * 92, sy = y => 318 - y * 24;
      return wrap(
        axes(112, 318, 76, 524, 68, 352) +
        curve(x => [x, 0.55 * x * x + 1], 0.2, 3.8, 44, sx, sy, p.stroke, 2.8) +
        // At x = 2.2: y = 3.662, slope = 2.42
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

    'dc-curvature': (p, { wrap, axes, curve, math, mono }) => {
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

    'ic-power-exp': (p, { hid, wrap, axes, curve, mono }) => {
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

    'ic-trig': (p, { hid, wrap, axes, curve, mono }) => {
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

    'ic-plane-area': (p, { hid, wrap, axes, curve, mono }) => {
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

    'ic-vol-rev': (p, { hid, wrap, axes, curve, mono }) => {
      const sx = x => 116 + x * 130, sy = y => 210 - y * 44;
      return wrap(
        axes(116, 210, 74, 524, 66, 356) +
        curve(x => [x, 1.0 + 0.55 * x], 0, 2.6, 24, sx, sy, p.sage, 2.6) +
        curve(x => [x, 0.35 * x * x], 0, 2.6, 36, sx, sy, p.accent, 2.6) +
        `<ellipse cx="${sx(1.5)}" cy="210" rx="16" ry="${(1.825 * 44).toFixed(1)}" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2"/>
         <ellipse cx="${sx(1.5)}" cy="210" rx="9" ry="${(0.7875 * 44).toFixed(1)}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2"/>` +
        mono(sx(1.5) + 28, 128, 'Outer r_o', p.sage, 12.5, 'start') +
        mono(sx(1.5) + 22, 186, 'Inner r_i', p.accent, 12.5, 'start') +
        mono(300, 382, 'Washer slice of thickness dh perpendicular to axis', p.muted, 12)
      );
    },

    'de-separable-homog': (p, { wrap, box, arrow, mono }) => wrap(
      box(56, 108, 210, 72, 'M(x) dx', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'x-only terms' }) +
      box(334, 108, 210, 72, 'N(y) dy', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'y-only terms' }) +
      mono(300, 148, '+', p.stroke, 22) +
      arrow(161, 188, 256, 250, 'a', 2.2) +
      arrow(439, 188, 344, 250, 's', 2.2) +
      box(176, 256, 248, 72, 'Integrate Both Sides', { sub: 'Homogeneous: set y = vx first' })
    ),

    'de-exact': (p, { wrap, box, arrow, mono }) => wrap(
      box(56, 108, 190, 70, 'M(x, y) dx', { sub: 'Take ∂M / ∂y', border: p.accent, color: p.accent }) +
      box(354, 108, 190, 70, 'N(x, y) dy', { sub: 'Take ∂N / ∂x', border: p.sage, color: p.sage }) +
      arrow(151, 184, 246, 248, 'a', 2.2) +
      arrow(449, 184, 354, 248, 's', 2.2) +
      box(170, 256, 260, 74, 'Exactness Check', { fill: p.well, sub: 'Match partials → F(x, y) = C' })
    ),

    'de-2nd-order': (p, { wrap, axes, curve, mono }) => {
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
})();