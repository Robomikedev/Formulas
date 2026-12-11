// Lesson Plans — Module 2: Unit 3 (Trigonometry & Analytic Geom) + Unit 4 (Calculus & Diff. Equations)
if (window.LessonPlans) {
  window.LessonPlans.registerLessons([
    // ==================== LESSON 7: TRIG WAVES, PERIODS & IDENTITIES ====================
    {
      id: 'l-trig-waves',
      unitId: 'u3-trig-ag',
      subject: 'math',
      order: 1,
      title: 'Trig Waves, Periods & Identities',
      subtitle: 'Read wave height and period on sight, convert angle units, and spot equivalent identities.',
      estMin: 5,
      formulaTopics: ['trigonometry'],
      problemTopics: ['Trigonometry'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Amplitude, Midline & Period of a Wave',
          body: String.raw`In $y = A\sin(Bx) + D$ or $y = A\cos(Bx) + D$, $|A|$ is the **amplitude** (half the peak-to-trough height), so $\text{Max} = \text{Min} + 2|A|$. Use $2\pi/|B|$ for sine/cosine periods, and $\pi/|B|$ for **tangent**.`,
          formula: String.raw`T_{\sin,\cos} = \frac{2\pi}{|B|},\qquad T_{\tan} = \frac{\pi}{|B|},\qquad \text{Max} = \text{Min} + 2|A|`,
          example: {
            prompt: String.raw`Find the amplitude and period of $y = 4\cos\!\left(\frac{1}{3}x\right)$.`,
            given: 'A = 4, B = 1/3 (cosine wave)',
            work: String.raw`A = 4,\qquad T = \frac{2\pi}{1/3} = 6\pi`,
            answer: 'Amplitude = 4, Period = 6π'
          },
          visual: (p, h) => {
            const sx = x => 90 + (x / (6 * Math.PI)) * 425;
            const sy = y => 210 - y * 25;
            return h.wrap(
              h.axes(90, 210, 70, 530, 50, 355, 'x', 'y') +
              h.curve(x => [x, 4 * Math.cos(x / 3)], 0, 6 * Math.PI, 90, sx, sy, p.accent, 2.8) +
              h.dimLine(sx(0), sy(0), sx(0), sy(4), 'A = 4', { kind: 'a', ox: 40, oy: 0 }) +
              h.dimLine(sx(0), 72, sx(6 * Math.PI), 72, 'One Full Period T = 6π', { kind: 's', oy: -16 }) +
              h.mono(sx(6 * Math.PI), 232, '6π', p.sage, 12.5)
            );
          },
          takeaway: String.raw`Never use $2\pi/|B|$ for $\tan(Bx)$—tangent repeats every $\pi$ radians, so $\tan(4x)$ has period $\pi/4$.`
        },
        {
          tag: 'Identities',
          title: 'Double-Angle Cosine & Reciprocal Secant',
          body: String.raw`Three classic forms all equal $\cos(2x)$, and $\sec^2\theta = 1/\cos^2\theta$ evaluates instantly on any calculator. When asked which identity is **different**, plug in a test angle like $x = 180^\circ$.`,
          formula: String.raw`\cos 2x = 2\cos^2 x - 1 = 1 - 2\sin^2 x = \cos^4 x - \sin^4 x,\qquad \sec^2\theta = \frac{1}{\cos^2\theta}`,
          example: {
            prompt: String.raw`Test $x = 180^\circ$ ($\cos 180^\circ = -1$, $\sin 180^\circ = 0$) to spot the odd one out: $2\cos^2 x - 1$ vs. $\cos^3 x - \sin^3 x$.`,
            given: 'cos(180°) = −1, sin(180°) = 0',
            work: String.raw`2(-1)^2 - 1 = +1,\qquad (-1)^3 - 0^3 = -1 \;\;(\text{Different!})`,
            answer: 'cos³x − sin³x is different'
          },
          table: {
            caption: 'Fast Identity Reference',
            headers: ['Identity', 'Equivalent Form', 'Key Note'],
            rows: [
              ['$\\cos(2x)$', '$2\\cos^2 x - 1 = 1 - 2\\sin^2 x$', 'Also equals $\\cos^4 x - \\sin^4 x$'],
              ['$\\sec^2\\theta$', '$1 / \\cos^2\\theta = 1 + \\tan^2\\theta$', 'Never press $\\cos^{-1}$ for $1/\\cos$'],
              ['$\\sin^2\\theta + \\cos^2\\theta$', '$1$', 'Pythagorean base identity']
            ]
          }
        },
        {
          tag: 'Units',
          title: 'Degrees, Radians & Angular Mils',
          body: String.raw`Every angle unit is just a different way to slice one full revolution. Set up a ratio using one full circle: **$360^\circ = 2\pi\text{ rad} = 6,400\text{ mils}$**.`,
          formula: String.raw`\frac{\theta^\circ}{360^\circ} = \frac{\theta_{\text{rad}}}{2\pi} = \frac{\theta_{\text{mils}}}{6400}`,
          example: {
            prompt: String.raw`Convert $4,600\text{ mils}$ to degrees and $2\text{ rad}$ to degrees.`,
            given: 'Full circle = 360° = 2π rad = 6,400 mils',
            work: String.raw`4600 \cdot \frac{360^\circ}{6400} = 258.75^\circ \approx 259^\circ,\qquad 2 \cdot \frac{180^\circ}{\pi} = 114.59^\circ`,
            answer: '259° and 114.59°'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'One Full Revolution Across 3 Systems', p.stroke, 15) +
            h.box(55, 130, 145, 86, '360°', { sub: 'Degrees', border: p.accent, color: p.accent }) +
            h.mono(218, 178, '=', p.stroke, 22) +
            h.box(238, 130, 132, 86, '2π rad', { sub: '≈ 6.283 rad', border: p.sage, color: p.sage }) +
            h.mono(388, 178, '=', p.stroke, 22) +
            h.box(408, 130, 142, 86, '6,400 mils', { sub: '90° = 1600 mils', border: p.ochre, color: p.ochre }) +
            h.pill(300, 290, '1 radian ≈ 57.296°', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== LESSON 8: LINES, CIRCLES & CONICS ====================
    {
      id: 'l-ag-lines-conics',
      unitId: 'u3-trig-ag',
      subject: 'math',
      order: 2,
      title: 'Lines, Circles & Conics',
      subtitle: 'Write perpendicular lines in one move, complete the square, and classify any conic.',
      estMin: 5,
      formulaTopics: ['analytic-geom'],
      problemTopics: ['Analytic Geom'],
      cards: [
        {
          tag: 'Lines',
          title: 'Slope, Intercepts & Perpendicular Swap Rule',
          body: String.raw`Two lines meet at $90^\circ$ when $m_1 \cdot m_{\text{orthogonal}} = -1$. Shortcut: for any line $Ax + By = C_1$, a perpendicular line simply **swaps $A$ and $B$ and flips the middle sign** to $Bx - Ay = C_2$.`,
          formula: String.raw`m_{\text{orthogonal}} = -\frac{1}{m_1},\qquad \frac{x}{a} + \frac{y}{b} = 1,\qquad Ax + By = C_1 \;\perp\; Bx - Ay = C_2`,
          example: {
            prompt: String.raw`Find the line through $A(3, 1)$ perpendicular to $2x - 3y + 4 = 0$.`,
            given: 'Swap 2 and 3, flip − to + → 3x + 2y = C',
            work: String.raw`C = 3(3) + 2(1) = 11 \implies 3x + 2y = 11`,
            answer: '3x + 2y = 11'
          },
          visual: (p, h) => {
            const sx = x => 210 + x * 46, sy = y => 260 - y * 46;
            return h.wrap(
              h.axes(210, 260, 80, 520, 45, 355, 'x', 'y') +
              h.curve(x => [x, (2 * x + 4) / 3], -2.0, 5.0, 20, sx, sy, p.accent, 2.6) +
              h.curve(x => [x, (11 - 3 * x) / 2], 0.8, 4.6, 20, sx, sy, p.sage, 2.8) +
              h.dot(sx(3), sy(1), p.stroke, 5.5) +
              h.pill(165, 92, 'm₁ = +2/3', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
              h.pill(425, 108, 'm_orthogonal = −3/2', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        },
        {
          tag: 'Conic Forms',
          title: 'Completing the Square: Circles, Parabolas & Ellipses',
          body: String.raw`Group $x$-terms and $y$-terms, add $(\text{half coeff})^2$ to both sides, and divide the **whole equation** to make the right side $1$ for an ellipse. Every diameter of an ellipse passes through its **center $(h, k)$**.`,
          formula: String.raw`(x - h)^2 + (y - k)^2 = r^2 \qquad|\qquad \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`,
          example: {
            prompt: String.raw`Find the diameter of $x^2 + y^2 - 6x + 4y - 23 = 0$.`,
            given: 'Add (−3)² = 9 and (+2)² = 4 to both sides',
            work: String.raw`(x - 3)^2 + (y + 2)^2 = 23 + 9 + 4 = 36 \implies r = 6 \implies d = 12`,
            answer: '12 units'
          },
          visual: (p, h) => {
            const cx = 300, cy = 205, a = 175, b = 108, c = 138;
            return h.wrap(
              h.axes(cx, cy, 75, 525, 50, 355, 'x', 'y') +
              `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
              `<line x1="${cx - 122}" y1="${cy + 78}" x2="${cx + 122}" y2="${cy - 78}" stroke="${p.sage}" stroke-width="2.6" stroke-dasharray="6 4"/>` +
              h.dot(cx, cy, p.sage, 5.5) +
              h.dot(cx - c, cy, p.accent, 5) + h.dot(cx + c, cy, p.accent, 5) +
              h.mono(cx - c, cy - 14, 'F₁', p.accent, 12.5) + h.mono(cx + c, cy - 14, 'F₂', p.accent, 12.5) +
              h.pill(300, 354, 'Any ellipse diameter passes through (h, k) and is ≥ 2b', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          },
          takeaway: String.raw`Sanity check: an ellipse diameter can **never** be shorter than the minor axis $2b$, and focus-to-focus distance is $2c = (2a)e$.`
        },
        {
          tag: 'Classifier',
          title: 'Conic Discriminant & Hyperbola Focus Rule',
          body: String.raw`For any general conic $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$, ignore the linear terms and check $\Delta = B^2 - 4AC$. In a hyperbola, foci sit **outside** the vertices, so $c^2 = a^2 + b^2$ (plus sign!).`,
          formula: String.raw`\Delta = B^2 - 4AC,\qquad c_{\text{ellipse}} = \sqrt{a^2 - b^2},\qquad c_{\text{hyperbola}} = \sqrt{a^2 + b^2}`,
          example: {
            prompt: String.raw`Classify $2x^2 + 6xy + 4y^2 - x + y = 0$ and $3xy = 7$.`,
            given: 'Case 1: A=2, B=6, C=4 | Case 2: A=0, B=3, C=0',
            work: String.raw`\Delta_1 = 6^2 - 4(2)(4) = +4 > 0,\qquad \Delta_2 = 3^2 - 0 = +9 > 0`,
            answer: 'Both are Hyperbolas'
          },
          table: {
            caption: 'Discriminant Test ($\\Delta = B^2 - 4AC$)',
            headers: ['Value of $\\Delta$', 'Conic Type', 'Focus Rule'],
            rows: [
              ['$\\Delta < 0$', 'Ellipse (or Circle if $A=C, B=0$)', '$c^2 = a^2 - b^2$'],
              ['$\\Delta = 0$', 'Parabola', '$4a$ sets focus distance'],
              ['$\\Delta > 0$', 'Hyperbola', '$c^2 = a^2 + b^2$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== LESSON 9: POLAR COORDINATES & 3D VECTORS ====================
    {
      id: 'l-ag-polar',
      unitId: 'u3-trig-ag',
      subject: 'math',
      order: 3,
      title: 'Polar Coordinates, Polar Circles & Vectors',
      subtitle: 'Convert polar points and equations cleanly, recognize all 5 polar circles, and project 3D vectors.',
      estMin: 5,
      formulaTopics: ['analytic-geom'],
      problemTopics: ['Analytic Geom', 'Algebra'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Polar ↔ Rectangular Conversions',
          body: String.raw`A polar point $(r, \theta)$ uses distance $r$ from the **pole** (origin) and angle $\theta$ from the positive $x$-axis. To convert an equation, swap $x^2+y^2 \to r^2$, $x \to r\cos\theta$, $y \to r\sin\theta$, then divide by $r$.`,
          formula: String.raw`x = r\cos\theta,\qquad y = r\sin\theta,\qquad x^2 + y^2 = r^2,\qquad \tan\theta = \frac{y}{x}`,
          example: {
            prompt: String.raw`Convert rectangular line $y = 2x$ to polar form (in radians).`,
            given: 'Swap y = r sin θ and x = r cos θ',
            work: String.raw`r\sin\theta = 2r\cos\theta \implies \tan\theta = 2 \implies \theta = \arctan(2) = 1.107\text{ rad}`,
            answer: 'θ = 1.107 rad'
          },
          visual: (p, h) => h.wrap(
            h.axes(155, 320, 95, 515, 45, 355, '0° (x)', '90° (y)') +
            `<polygon points="155,320 395,320 395,125" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            h.rightAngle(395, 320, -1, 0, 0, -1, 14, p.sage) +
            h.arrow(155, 320, 395, 125, 'a', 3) +
            h.mono(225, 305, 'θ', p.accent, 15) +
            h.mono(275, 344, 'x = r cos θ', p.sage, 13.5) +
            h.mono(410, 224, 'y = r sin θ', p.sage, 13.5, 'start') +
            h.mono(264, 206, 'r', p.accent, 16)
          )
        },
        {
          tag: 'Pattern',
          title: 'All 5 Polar Circle Equations',
          body: String.raw`A circle of radius $a$ touches the pole whenever its center is distance $a$ from the pole. The coefficient is always the **diameter $2a$**: **cos** puts the center on the horizontal axis, **sin** on the vertical axis, and **minus** on the negative side.`,
          formula: String.raw`r = a \quad|\quad r = \pm 2a\cos\theta \quad|\quad r = \pm 2a\sin\theta`,
          table: {
            caption: 'Circle of Radius $a$ in Polar Form',
            headers: ['Circle Position', 'Polar Equation', 'Center'],
            rows: [
              ['Centered at pole', '$r = a$', '$(0, 0)$'],
              ['Touches pole, center right', '$r = +2a\\cos\\theta$', '$(a, 0)$'],
              ['Touches pole, center left', '$r = -2a\\cos\\theta$', '$(a, \\pi)$'],
              ['Touches pole, center up', '$r = +2a\\sin\\theta$', '$(a, \\pi/2)$'],
              ['Touches pole, center down', '$r = -2a\\sin\\theta$', '$(a, 3\\pi/2)$']
            ]
          },
          visual: (p, h) => h.wrap(
            h.axes(300, 205, 80, 520, 40, 365, '0°', '90°') +
            `<circle cx="382" cy="205" r="82" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            `<circle cx="218" cy="205" r="82" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
            h.dot(300, 205, p.stroke, 5) +
            h.pill(205, 86, 'Left: r = −2a cos θ', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
            h.pill(395, 86, 'Right: r = +2a cos θ', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
          ),
          takeaway: String.raw`Common confusion: $r$ is distance from the **pole**, NOT the circle’s radius! Plugging the center’s angle gives $2a$ (the far edge), because the center itself is not on the circle.`
        },
        {
          tag: '3D & Polar',
          title: 'Polar Triangles & Vector Direction Cosines',
          body: String.raw`For a triangle with one vertex at the pole $(0, 0^\circ)$, the included angle is just $\theta_2 - \theta_1$—use Law of Cosines directly! For a 3D vector $(x, y, z)$, the cosine of its angle to any axis is that component divided by $|v|$.`,
          formula: String.raw`c = \sqrt{r_1^2 + r_2^2 - 2r_1 r_2\cos(\theta_2 - \theta_1)},\qquad \cos\gamma = \frac{z}{\sqrt{x^2 + y^2 + z^2}}`,
          example: {
            prompt: String.raw`Vector $(3, -1, z)$ makes $38.33^\circ$ with the $z$-axis. Find $z$.`,
            given: 'x² + y² = 9 + 1 = 10, cos²(38.33°) = 0.6154',
            work: String.raw`0.6154(10 + z^2) = z^2 \implies 0.3846\,z^2 = 6.154 \implies z = 4`,
            answer: 'z = 4'
          }
        }
      ]
    },

    // ==================== LESSON 10: RATES, RELATED RATES & OPTIMIZATION ====================
    {
      id: 'l-calc-rates-opt',
      unitId: 'u4-calculus',
      subject: 'math',
      order: 1,
      title: 'Derivatives: Rates, Related Rates & Optimization',
      subtitle: 'Tell value vs. rate apart instantly, solve max/min problems cleanly, and master related rates.',
      estMin: 5,
      formulaTopics: ['diff-calc'],
      problemTopics: ['Calculus'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Value vs. Instantaneous Rate vs. Average Rate',
          body: String.raw`Substitute directly into $f(t)$ for the **value**. Differentiate first ($f'(t)$ or $\frac{dy}{dx} = m$) for clue words like *rate, how fast, slope, speed, at that instant*—a negative rate means **decreasing**. For **average** rate on $[a, b]$, just use $\frac{f(b) - f(a)}{b - a}$ (no derivative!).`,
          formula: String.raw`\frac{dy}{dx} = m = f'(x) \qquad|\qquad \text{Avg Rate} = \frac{f(b) - f(a)}{b - a}`,
          example: {
            prompt: String.raw`Machine value is $V(t) = 100t^2 - 2800t + 20000$. Find depreciation rate at $t = 5$ yrs.`,
            given: 'Clue word "rate" → differentiate first, then plug in t = 5',
            work: String.raw`V'(t) = 200t - 2800 \implies V'(5) = 1000 - 2800 = -1,800\text{ pesos/yr}`,
            answer: '−1,800 pesos/yr'
          },
          table: {
            caption: 'Which Operation Matches the Question?',
            headers: ['Question Asks For', 'Clue Words', 'Action'],
            rows: [
              ['Value', 'value, height, position at $t$', 'Plug $t$ into $f(t)$'],
              ['Instantaneous Rate', 'how fast, slope, speed, at that instant', 'Differentiate $f\'(t)$, then plug in $t$'],
              ['Average Rate', 'average speed / current over $[a, b]$', 'Secant slope $\\frac{f(b) - f(a)}{b - a}$']
            ],
            highlightRow: 1
          }
        },
        {
          tag: 'Optimization',
          title: 'Max/Min: Set Derivative to Zero & Use Shortcuts',
          body: String.raw`Write the target quantity in **one variable**, set $\frac{df}{dx} = 0$, and solve. For closest-point problems, minimize **$d^2$** instead of $d$—same minimum, no square root! Check nearby choices to confirm.`,
          formula: String.raw`\frac{df}{dx} = 0 \qquad|\qquad \text{Gutter: } x = \frac{w}{4} \qquad|\qquad \text{Square Box: } x = \frac{S}{6}`,
          example: {
            prompt: String.raw`Find the maximum area of a rectangle with base on the $x$-axis under $y = 27 - x^2$.`,
            given: 'Width = 2x, Height = 27 − x²',
            work: String.raw`A(x) = 54x - 2x^3 \implies A'(x) = 54 - 6x^2 = 0 \implies x = 3,\; A = 108`,
            answer: '108 sq. units'
          },
          visual: (p, h) => {
            const sx = x => 100 + x * 75, sy = a => 335 - (a / 125) * 235;
            return h.wrap(
              h.txt(300, 34, 'Peak Occurs Where Tangent Is Flat (dA/dx = 0)', p.stroke, 14) +
              h.axes(100, 335, 80, 525, 55, 355, 'x', 'Area') +
              h.curve(x => [x, 54 * x - 2 * x ** 3], 0, Math.sqrt(27), 60, sx, sy, p.accent, 2.8) +
              `<line x1="${sx(1.6)}" y1="${sy(108)}" x2="${sx(4.4)}" y2="${sy(108)}" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
              h.dot(sx(3), sy(108), p.sage, 6.5) +
              h.pill(sx(3), sy(108) - 24, 'Peak: x = 3, A = 108', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          tag: 'Related Rates',
          title: 'Chain Rule in Time & Universal Tank Shortcut',
          body: String.raw`Write a geometry link (like $\tan\theta = h/a$) and differentiate both sides w.r.t. $t$—remember $\frac{d}{dt}\tan\theta = \sec^2\theta\frac{d\theta}{dt}$ (squared, not $\sec$!). For **any** leaking or filling tank, $\frac{dV}{dt} = A_{\text{surface}}\frac{dh}{dt}$ skips all algebra.`,
          formula: String.raw`\frac{d}{dt}(\tan\theta) = \sec^2\theta\,\frac{d\theta}{dt} \qquad|\qquad \frac{dh}{dt} = \frac{dV/dt}{A_{\text{surface}}}`,
          example: {
            prompt: String.raw`Water enters a conical tank ($R = 5$, $H = 20$) at $120\text{ ft}^3/\text{min}$. Find $dh/dt$ at $h = 10\text{ ft}$.`,
            given: 'By similar triangles, r = 2.5 ft at h = 10 ft',
            work: String.raw`\frac{dh}{dt} = \frac{120}{\pi(2.5)^2} = \frac{120}{6.25\pi} = 6.11\text{ ft/min}`,
            answer: '6.11 ft/min'
          },
          visual: (p, h) => h.wrap(
            `<polygon points="185,75 415,75 300,335" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
            `<polygon points="242.5,205 357.5,205 300,335" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            `<line x1="242.5" y1="205" x2="357.5" y2="205" stroke="${p.accent}" stroke-width="3.2"/>` +
            h.mono(300, 192, 'A_surface = πr²', p.accent, 13.5) +
            h.pill(300, 366, 'dh/dt = (dV/dt) ÷ A_surface (works for cones & troughs!)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
          )
        }
      ]
    },

    // ==================== LESSON 11: CURVATURE, NUMERICAL y'' & LIMITS ====================
    {
      id: 'l-calc-curvature-limits',
      unitId: 'u4-calculus',
      subject: 'math',
      order: 2,
      title: 'Curvature, Calculator y\'\' & Limits',
      subtitle: 'Measure curve tightness with radius of curvature, get y\'\' on any calculator, and solve limits fast.',
      estMin: 5,
      formulaTopics: ['diff-calc'],
      problemTopics: ['Calculus'],
      cards: [
        {
          tag: 'Formula',
          title: 'Radius of Curvature R',
          body: String.raw`The radius of curvature $R$ is the radius of the **best-fit circle** hugging a curve at a point. Always put **absolute value** on $|y''|$ because a radius cannot be negative—the sign of $y''$ only shows whether the curve bends up or down.`,
          formula: String.raw`R = \frac{\left[1 + (y')^2\right]^{3/2}}{|y''|}`,
          example: {
            prompt: String.raw`Find $R$ for $3y = x^3$ at $(1, 1/3)$.`,
            given: 'y = x³/3 → y\' = x² = 1, y\'\' = 2x = 2',
            work: String.raw`R = \frac{(1 + 1^2)^{3/2}}{|2|} = \frac{2\sqrt{2}}{2} = \sqrt{2} \approx 1.414`,
            answer: '1.414'
          },
          visual: (p, h) => {
            const sx = x => 260 + x * 82, sy = y => 295 - y * 82;
            const cx = sx(0), cy = sy(4 / 3), r = Math.SQRT2 * 82;
            return h.wrap(
              h.axes(260, 295, 80, 520, 40, 360, 'x', 'y') +
              `<circle cx="${cx}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 4"/>` +
              h.curve(x => [x, (x ** 3) / 3], -1.2, 1.88, 55, sx, sy, p.accent, 2.8) +
              `<line x1="${cx}" y1="${cy.toFixed(1)}" x2="${sx(1)}" y2="${sy(1 / 3).toFixed(1)}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.dot(sx(1), sy(1 / 3), p.accent, 6) +
              h.pill(425, 110, 'Tighter bend → smaller R', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        },
        {
          tag: 'Calculator Trick',
          title: 'Finding y\'\' Without Differentiating Twice',
          body: String.raw`With a derivative key: store $A = y'(x)$, then $B = y'(x + 0.00001)$, and **subtract** $C = (B - A)/0.00001$. No derivative key? Use the 3-point **second-difference formula** with $h \approx 0.01$.`,
          formula: String.raw`y'' \approx \frac{B - A}{0.00001} \qquad|\qquad f''(x) \approx \frac{f(x+h) - 2f(x) + f(x-h)}{h^2}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 44, '4-Step Calculator Routine for R', p.stroke, 15) +
            h.box(65, 95, 200, 62, '1. Store A = y\'(x)', { border: p.accent, color: p.accent }) +
            h.arrow(275, 126, 325, 126, 'k', 2) +
            h.box(335, 95, 205, 62, '2. Store B = y\'(x+1e-5)', { border: p.sage, color: p.sage }) +
            h.box(65, 205, 200, 62, '3. C = (B − A) / 1e-5', { sub: 'SUBTRACT!', border: p.ochre, color: p.ochre }) +
            h.arrow(275, 236, 325, 236, 's', 2.2) +
            h.box(335, 205, 205, 62, '4. R = (1+A²)^(3/2)/|C|', { border: p.sage, color: p.sage, fill: p.sageSoft })
          ),
          takeaway: String.raw`If $y''$ comes out astronomically huge on your calculator, you probably **added** $(B + A)$ instead of **subtracting** $(B - A)$.`
        },
        {
          tag: 'Limits & Implicit',
          title: 'Limits at Infinity & Implicit Differentiation',
          body: String.raw`For a rational limit as $x \to \infty$, ignore smaller powers and compare only the **leading terms**. For implicit curves (where $x$ and $y$ are mixed), differentiate every $y$-term normally and tack on $y'$ (chain rule).`,
          formula: String.raw`\lim_{x\to\infty}\frac{ax^n + \cdots}{bx^n + \cdots} = \frac{a}{b},\qquad \frac{d}{dx}(y^n) = ny^{n-1}y'`,
          example: {
            prompt: String.raw`Evaluate $\lim_{x\to\infty}\frac{x^3 - 2x + 5}{2x^3 - 7}$.`,
            given: 'Both top and bottom have highest power x³',
            work: String.raw`\lim_{x\to\infty}\frac{x^3 - 2x + 5}{2x^3 - 7} = \frac{1}{2}`,
            answer: '1/2'
          },
          visual: (p, h) => {
            const sx = x => 95 + (x / 10) * 425, sy = y => 315 - y * 215;
            return h.wrap(
              h.axes(95, 315, 75, 530, 55, 350, 'x', 'y') +
              `<line x1="95" y1="${sy(0.5)}" x2="520" y2="${sy(0.5)}" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="7 5"/>` +
              h.curve(x => [x, (x ** 3 - 2 * x + 5) / (2 * x ** 3 - 7)], 2.1, 10, 60, sx, sy, p.accent, 2.6) +
              h.pill(355, sy(0.5) - 26, 'Leading ratio = 1 / 2', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== LESSON 12: AREAS, VOLUMES & ORTHOGONAL TRAJECTORIES ====================
    {
      id: 'l-calc-int-ode',
      unitId: 'u4-calculus',
      subject: 'math',
      order: 3,
      title: 'Areas, Volumes & Orthogonal Trajectories',
      subtitle: 'Integrate regions and solids cleanly, solve 2nd-order ODEs, and build orthogonal families.',
      estMin: 6,
      formulaTopics: ['int-calc-de'],
      problemTopics: ['Calculus'],
      cards: [
        {
          tag: 'Areas',
          title: 'Area Between Curves & Parabola-Chord Shortcut',
          body: String.raw`Slice vertical strips **(top − bottom)** from $a$ to $b$ (or horizontal **right − left** in $dy$). Whenever a straight chord cuts a parabola $y = ax^2 + bx + c$ between $x_1$ and $x_2$, skip the chord equation completely with $\frac{|a|(x_2 - x_1)^3}{6}$!`,
          formula: String.raw`A = \int_a^b (y_{\text{top}} - y_{\text{bot}})\,dx \qquad|\qquad A_{\text{chord}} = \frac{|a|(x_2 - x_1)^3}{6}`,
          example: {
            prompt: String.raw`Area between $y = 5 + 2x - x^2$ and chord from $(-2, -3)$ to $(3, 2)$.`,
            given: '|a| = |−1| = 1, x₁ = −2, x₂ = 3',
            work: String.raw`A = \frac{1 \cdot (3 - (-2))^3}{6} = \frac{5^3}{6} = \frac{125}{6}`,
            answer: '125/6'
          },
          visual: (p, h) => {
            const sx = x => 260 + x * 60, sy = y => 255 - y * 28;
            return h.wrap(
              h.shadedArea(x => [x, 5 + 2 * x - x * x], x => [x, x - 1], -2, 3, 45, sx, sy, `url(#${h.hid})`) +
              h.axes(260, 255, 80, 520, 45, 360, 'x', 'y') +
              h.curve(x => [x, 5 + 2 * x - x * x], -2.2, 3.2, 55, sx, sy, p.accent, 2.6) +
              `<line x1="${sx(-2)}" y1="${sy(-3)}" x2="${sx(3)}" y2="${sy(2)}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.pill(425, 295, 'A = |a|(Δx)³ / 6', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          tag: 'Volumes',
          title: 'Disk & Washer Volumes of Revolution',
          body: String.raw`Solid slice touching the axis? **Disk** ($\pi\int R^2 dx$). Gap between the region and axis? **Washer** ($\pi\int(R^2 - r^2)dx$). Revolving about the $y$-axis? Integrate in **$dy$** with $x$ as the radius.`,
          formula: String.raw`V_{\text{disk}} = \pi\int_a^b R^2\,dx,\qquad V_{\text{washer}} = \pi\int_a^b (R^2 - r^2)\,dx`,
          example: {
            prompt: String.raw`Revolve the region between $y = 2x$ and $y = x^2$ ($x \in [0, 2]$) about the $x$-axis.`,
            given: 'Outer R = 2x, Inner r = x²',
            work: String.raw`V = \pi\int_0^2 (4x^2 - x^4)\,dx = \pi\left(\frac{32}{3} - \frac{32}{5}\right) = \frac{64\pi}{15}`,
            answer: '64π/15'
          },
          visual: (p, h) => {
            const sx = x => 125 + x * 165, sy = y => 325 - y * 60;
            const xm = 1.25;
            return h.wrap(
              h.shadedArea(x => [x, 2 * x], x => [x, x * x], 0, 2, 40, sx, sy, `url(#${h.hid})`) +
              h.axes(125, 325, 80, 525, 45, 355, 'x', 'y') +
              h.curve(x => [x, 2 * x], 0, 2.1, 25, sx, sy, p.sage, 2.4) +
              h.curve(x => [x, x * x], 0, 2.1, 45, sx, sy, p.accent, 2.4) +
              `<rect x="${(sx(xm) - 6).toFixed(1)}" y="${sy(2 * xm).toFixed(1)}" width="12" height="${(sy(xm * xm) - sy(2 * xm)).toFixed(1)}" fill="${p.sage}" fill-opacity="0.65" stroke="${p.sage}" stroke-width="1.8"/>` +
              h.pill(215, 108, 'Washer: π(R² − r²)dx', { fill: p.surface, border: p.sage, color: p.sage })
            );
          },
          takeaway: String.raw`Square each radius **separately** ($R^2 - r^2$), never $(R - r)^2$! Split the integral wherever the boundary curve changes.`
        },
        {
          tag: 'Diff. Equations',
          title: 'Orthogonal Trajectories & Constant-Coeff ODEs',
          body: String.raw`Differentiating maps a curve to its slope rule $\frac{dy}{dx} = m$; integrating maps a slope rule back to a **family of curves** ($+C$). For orthogonal trajectories: eliminate $c$ to get $m_{\text{given}}$, flip the **entire** fraction for $m_{\text{orthogonal}} = -\frac{1}{m_{\text{given}}}$, separate variables, and integrate.`,
          formula: String.raw`\frac{dy}{dx} = m,\qquad m_{\text{orthogonal}} = -\frac{1}{m_{\text{given}}}`,
          example: {
            prompt: String.raw`Find the orthogonal trajectories of the cubic family $y = cx^3$.`,
            given: 'Eliminate c = y/x³ → m_given = 3y/x',
            work: String.raw`\frac{dy}{dx} = m_{\text{orthogonal}} = -\frac{x}{3y} \implies 3y\,dy = -x\,dx \implies x^2 + 3y^2 = k^2`,
            answer: 'x² + 3y² = k² (Ellipses)'
          },
          visual: (p, h) => {
            const sx = x => 300 + x * 65, sy = y => 205 - y * 48;
            return h.wrap(
              h.axes(300, 205, 85, 515, 40, 365, 'x', 'y') +
              h.curve(x => [x, 0.5 * x ** 3], -1.8, 1.8, 50, sx, sy, p.accent, 2.2) +
              h.curve(x => [x, -0.5 * x ** 3], -1.8, 1.8, 50, sx, sy, p.accent, 2.2) +
              `<ellipse cx="300" cy="205" rx="145" ry="62" fill="none" stroke="${p.sage}" stroke-width="2.6"/>` +
              `<ellipse cx="300" cy="205" rx="95" ry="40" fill="none" stroke="${p.sage}" stroke-width="2.2"/>` +
              h.pill(165, 68, 'Given: y = cx^3', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
              h.pill(435, 68, 'Orthogonal: x^2 + 3y^2 = k^2', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          },
          takeaway: String.raw`Always eliminate $c$ **before** flipping—keeping $c$ locks the slope to one curve instead of the whole family.`
        }
      ]
    }
  ]);
}