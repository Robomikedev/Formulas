// Lesson Plans — Module 2 Overhaul (Units 3 & 4: Conceptual Diagrams, Concise Rules, Non-Spoiler Toy Examples)
if (window.LessonPlans) {
  window.LessonPlans.registerLessons([
    // ==================== LESSON 7: TRIG WAVES, PERIODS & IDENTITIES ====================
    {
      id: 'l-trig-waves',
      unitId: 'u3-trig-ag',
      subject: 'math',
      order: 1,
      title: 'Trig Waves, Periods & Identities',
      formulaTopics: ['trigonometry'],
      problemTopics: ['Trigonometry'],
      cards: [
        {
          tag: 'Waves',
          title: 'Amplitude, Midline & Period',
          points: [
            String.raw`In $y = A\sin(Bx) + D$, $|A|$ is the **amplitude** and $D$ is the midline.`,
            String.raw`Sine and cosine repeat every $\frac{2\pi}{|B|}$; **tangent** repeats every $\frac{\pi}{|B|}$.`,
            String.raw`Peak-to-trough height is $2|A|$, so $\text{Max} = \text{Min} + 2|A|$.`
          ],
          formula: [
            String.raw`T_{\sin,\cos} = \frac{2\pi}{|B|},\qquad T_{\tan} = \frac{\pi}{|B|}`,
            String.raw`\text{Max} = \text{Min} + 2|A|`
          ],
          example: {
            prompt: String.raw`Find the amplitude and period of $y = 3\sin(2x)$.`,
            work: [String.raw`A = 3,\qquad T = \frac{2\pi}{2} = \pi`],
            answer: 'A = 3, T = π'
          },
          visual: (p, h) => {
            const sx = x => 90 + (x / (2 * Math.PI)) * 420;
            const sy = y => 220 - y * 54;
            return h.wrap(
              h.axes(90, sy(0), 70, 530, 48, 360, 'x', 'y') +
              `<line x1="90" y1="${sy(0.5)}" x2="510" y2="${sy(0.5)}" stroke="${p.ochre}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
              h.curve(x => [x, 0.5 + 1.5 * Math.sin(x)], 0, 2 * Math.PI, 80, sx, sy, p.accent, 2.8) +
              h.dimLine(sx(Math.PI / 2), sy(0.5), sx(Math.PI / 2), sy(2.0), 'A', { kind: 'a', ox: 22, oy: 0 }) +
              h.dimLine(sx(1.5 * Math.PI), sy(-1.0), sx(1.5 * Math.PI), sy(0.5), 'A', { kind: 'a', ox: 22, oy: 0 }) +
              h.dimLine(sx(0), 66, sx(2 * Math.PI), 66, 'Period T', { kind: 's', oy: -14 }) +
              h.mono(78, sy(0.5) + 4, 'D', p.ochre, 13, 'end') +
              h.pill(425, 344, 'Peak − Trough = 2A', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          },
          takeaway: String.raw`Tangent repeats every $\pi/|B|$, **never** $2\pi/|B|$.`
        },
        {
          tag: 'Identities',
          title: 'Double-Angle Cosine & Reciprocal Secant',
          points: [
            String.raw`Three double-angle forms equal $\cos(2x)$, plus $\cos^4 x - \sin^4 x$.`,
            String.raw`Compute $\sec^2\theta$ on a calculator as $1 / (\cos\theta)^2$.`,
            String.raw`Plug in a simple angle ($0^\circ, 90^\circ, 180^\circ$) to spot a non-matching identity.`
          ],
          formula: [
            String.raw`\cos 2x = 2\cos^2 x - 1 = 1 - 2\sin^2 x`,
            String.raw`\sec^2\theta = \frac{1}{\cos^2\theta} = 1 + \tan^2\theta`
          ],
          example: {
            prompt: String.raw`Evaluate $\sec^2(60^\circ)$ using $\cos 60^\circ = 0.5$.`,
            work: [String.raw`\sec^2 60^\circ = \frac{1}{(0.5)^2} = \frac{1}{0.25} = 4`],
            answer: '4'
          },
          table: {
            caption: 'Core Trig Identities',
            headers: ['Identity', 'Equivalent Form', 'Key Note'],
            rows: [
              ['$\\cos(2x)$', '$2\\cos^2 x - 1 = 1 - 2\\sin^2 x$', 'Also equals $\\cos^4 x - \\sin^4 x$'],
              ['$\\sec^2\\theta$', '$1 / \\cos^2\\theta = 1 + \\tan^2\\theta$', 'Always $\\ge 1$'],
              ['$\\sin^2\\theta + \\cos^2\\theta$', '$1$', 'Base Pythagorean identity']
            ]
          },
          takeaway: String.raw`On calculators, $\cos^{-1}$ is inverse cosine ($\arccos$), **not** $1/\cos$.`
        },
        {
          tag: 'Angle Units',
          title: 'Degrees, Radians & Angular Mils',
          points: [
            String.raw`One full revolution equals $360^\circ = 2\pi\text{ rad} = 6,400\text{ mils}$.`,
            String.raw`Multiply by $(\text{target full turn}) / (\text{given full turn})$ to convert.`,
            String.raw`Always switch calculators to **RAD** mode for calculus trig.`
          ],
          formula: [String.raw`\frac{\theta^\circ}{360^\circ} = \frac{\theta_{\text{rad}}}{2\pi} = \frac{\theta_{\text{mils}}}{6400}`],
          example: {
            prompt: String.raw`Convert $1,600\text{ mils}$ to degrees and radians.`,
            work: [String.raw`1600 \cdot \frac{360^\circ}{6400} = 90^\circ = \frac{\pi}{2}\text{ rad}`],
            answer: '90° (π/2 rad)'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 46, 'One Full Turn Across 3 Angle Systems', p.stroke, 15) +
            h.box(55, 118, 145, 86, '360°', { sub: '90° = quarter', border: p.accent, color: p.accent }) +
            h.mono(218, 166, '=', p.stroke, 22) +
            h.box(238, 118, 132, 86, '2π rad', { sub: 'π/2 = quarter', border: p.sage, color: p.sage }) +
            h.mono(388, 166, '=', p.stroke, 22) +
            h.box(408, 118, 142, 86, '6,400 mils', { sub: '1,600 = quarter', border: p.ochre, color: p.ochre }) +
            h.pill(300, 276, '1 radian = 180° / π ≈ 57.296°', { fill: p.surface, border: p.sage, color: p.sage })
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
      formulaTopics: ['analytic-geom'],
      problemTopics: ['Analytic Geom'],
      cards: [
        {
          tag: 'Lines',
          title: 'Slope, Intercepts & Perpendicular Swap',
          points: [
            String.raw`Use $y - y_0 = m(x - x_0)$ from a point, or $\frac{x}{a} + \frac{y}{b} = 1$ from intercepts.`,
            String.raw`Perpendicular lines obey $m_1 \cdot m_{\text{orthogonal}} = -1$.`,
            String.raw`Swap rule: $Ax + By = C_1$ is perpendicular to $Bx - Ay = C_2$.`
          ],
          formula: [
            String.raw`m_{\text{orthogonal}} = -\frac{1}{m_1}`,
            String.raw`y - y_0 = m(x - x_0) \qquad|\qquad \frac{x}{a} + \frac{y}{b} = 1`
          ],
          example: {
            prompt: String.raw`Line through $(2, 1)$ perpendicular to $x + 2y = 5$.`,
            work: [
              String.raw`2x - y = C \implies C = 2(2) - 1 = 3`,
              String.raw`2x - y = 3`
            ],
            answer: '2x − y = 3'
          },
          visual: (p, h) => {
            const cx = 300, cy = 210;
            return h.wrap(
              h.axes(cx, cy, 80, 520, 45, 360, 'x', 'y') +
              `<line x1="145" y1="313" x2="455" y2="107" stroke="${p.accent}" stroke-width="2.8"/>` +
              `<line x1="205" y1="68" x2="395" y2="352" stroke="${p.sage}" stroke-width="2.8"/>` +
              h.rightAngle(cx, cy, 3, -2, 2, 3, 18, p.stroke) +
              h.dot(cx, cy, p.stroke, 5) +
              h.pill(440, 86, 'Slope m₁', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
              h.pill(430, 326, 'm_orthogonal = −1/m₁', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        },
        {
          tag: 'Standard Forms',
          title: 'Circles, Parabolas & Ellipses',
          points: [
            String.raw`Complete the square by adding $(\text{half coeff})^2$ to both sides.`,
            String.raw`To make the right side $1$, divide the **entire** ellipse equation.`,
            String.raw`Every ellipse diameter passes through center $(h, k)$ and is $\ge 2b$.`
          ],
          formula: [
            String.raw`(x - h)^2 + (y - k)^2 = r^2`,
            String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`
          ],
          example: {
            prompt: String.raw`Read center and radius from $(x - 1)^2 + (y + 3)^2 = 16$.`,
            work: [String.raw`(h, k) = (1, -3),\qquad r = \sqrt{16} = 4`],
            answer: '(1, −3), r = 4'
          },
          visual: (p, h) => {
            const cx = 300, cy = 205, a = 172, b = 104, c = 136;
            return h.wrap(
              h.axes(cx, cy, 75, 525, 50, 355, 'x', 'y') +
              `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
              `<line x1="${cx - 118}" y1="${cy + 75}" x2="${cx + 118}" y2="${cy - 75}" stroke="${p.sage}" stroke-width="2.6" stroke-dasharray="6 4"/>` +
              h.dot(cx, cy, p.sage, 5.5) +
              h.dot(cx - c, cy, p.accent, 5) + h.dot(cx + c, cy, p.accent, 5) +
              h.mono(cx - c, cy - 14, 'F₁', p.accent, 12.5) + h.mono(cx + c, cy - 14, 'F₂', p.accent, 12.5) +
              h.mono(cx + 84, cy + 18, 'a', p.stroke, 13.5) + h.mono(cx - 14, cy - 52, 'b', p.stroke, 13.5, 'end') +
              h.pill(300, 354, 'Diameter passes through (h, k) · 2b ≤ d ≤ 2a', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          },
          takeaway: String.raw`Check whether the question asks for **diameter** ($2r$) or radius ($r$).`
        },
        {
          tag: 'Conic Classifier',
          title: 'Discriminant & Focus Distance',
          points: [
            String.raw`From $Ax^2 + Bxy + Cy^2 + \cdots = 0$, test $\Delta = B^2 - 4AC$.`,
            String.raw`Ellipse foci sit inside ($c^2 = a^2 - b^2$); hyperbola foci sit outside ($c^2 = a^2 + b^2$).`,
            String.raw`In an ellipse, focus-to-focus distance equals $2c = (2a)e$.`
          ],
          formula: [
            String.raw`\Delta = B^2 - 4AC`,
            String.raw`c_{\text{ellipse}} = \sqrt{a^2 - b^2},\qquad c_{\text{hyperbola}} = \sqrt{a^2 + b^2}`
          ],
          example: {
            prompt: String.raw`Classify $x^2 + 4xy + y^2 = 1$ ($A = 1, B = 4, C = 1$).`,
            work: [String.raw`\Delta = 4^2 - 4(1)(1) = 12 > 0 \implies \text{Hyperbola}`],
            answer: 'Hyperbola'
          },
          table: {
            caption: 'General Conic Discriminant Test',
            headers: ['Value of $\\Delta$', 'Conic Type', 'Focus Rule'],
            rows: [
              ['$\\Delta < 0$', 'Ellipse (Circle if $A=C, B=0$)', '$c^2 = a^2 - b^2$'],
              ['$\\Delta = 0$', 'Parabola', 'Single focus at $a$'],
              ['$\\Delta > 0$', 'Hyperbola', '$c^2 = a^2 + b^2$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== LESSON 9: POLAR COORDINATES, POLAR CIRCLES & VECTORS ====================
    {
      id: 'l-ag-polar',
      unitId: 'u3-trig-ag',
      subject: 'math',
      order: 3,
      title: 'Polar Coordinates, Polar Circles & Vectors',
      formulaTopics: ['analytic-geom'],
      problemTopics: ['Analytic Geom', 'Algebra'],
      cards: [
        {
          tag: 'Conversions',
          title: 'Polar ↔ Rectangular Coordinates',
          points: [
            String.raw`$r$ is distance from the **pole**; $\theta$ is angle from the positive $x$-axis.`,
            String.raw`Swap $x^2 + y^2 \to r^2$, $x \to r\cos\theta$, $y \to r\sin\theta$, then divide by $r$.`,
            String.raw`Convert a polar center $(r, \theta)$ to $(h, k)$ using the same formulas.`
          ],
          formula: [
            String.raw`x = r\cos\theta,\qquad y = r\sin\theta`,
            String.raw`x^2 + y^2 = r^2,\qquad \tan\theta = \frac{y}{x}`
          ],
          example: {
            prompt: String.raw`Convert polar $(4, 30^\circ)$ to rectangular $(x, y)$.`,
            work: [String.raw`x = 4\cos 30^\circ = 2\sqrt{3} \approx 3.46,\qquad y = 4\sin 30^\circ = 2`],
            answer: '(3.46, 2)'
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
          tag: 'Polar Circles',
          title: 'All 5 Polar Circle Forms',
          points: [
            String.raw`A circle of radius $a$ touches the pole when center-to-pole distance equals $a$.`,
            String.raw`Coefficient is always **diameter** $2a$; $\cos$ = horizontal axis, $\sin$ = vertical axis.`,
            String.raw`A **minus** sign places the center on the negative axis.`
          ],
          formula: [
            String.raw`r = a \quad(\text{centered at pole})`,
            String.raw`r = \pm 2a\cos\theta \qquad|\qquad r = \pm 2a\sin\theta`
          ],
          visual: (p, h) => h.wrap(
            h.axes(300, 205, 80, 520, 76, 334, '0°', '90°') +
            `<circle cx="356" cy="205" r="56" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            `<circle cx="244" cy="205" r="56" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
            `<circle cx="300" cy="149" r="56" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
            `<circle cx="300" cy="261" r="56" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
            h.dot(300, 205, p.stroke, 5) +
            h.pill(104, 205, '−2a cos θ', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
            h.pill(496, 205, '+2a cos θ', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
            h.pill(300, 48, '+2a sin θ', { fill: p.surface, border: p.ochre, color: p.ochre, size: 11.5 }) +
            h.pill(300, 360, '−2a sin θ', { fill: p.surface, border: p.stroke, size: 11.5 })
          ),
          table: {
            caption: 'Circle of Radius $a$ in Polar Form',
            headers: ['Position', 'Equation', 'Center'],
            rows: [
              ['Centered at pole', '$r = a$', '$(0, 0)$'],
              ['Touches pole, right / left', '$r = \\pm 2a\\cos\\theta$', '$(a, 0)$ / $(a, \\pi)$'],
              ['Touches pole, up / down', '$r = \\pm 2a\\sin\\theta$', '$(a, \\pi/2)$ / $(a, 3\\pi/2)$']
            ]
          },
          takeaway: String.raw`$r$ is distance from the **pole**, not radius—at the center’s angle, $r = 2a$ (far edge).`
        },
        {
          tag: '3D Vectors',
          title: 'Vector Magnitude & Direction Cosines',
          points: [
            String.raw`Add or subtract vectors component-by-component ($i, j, k$ separately).`,
            String.raw`3D magnitude extends Pythagoras: $|\vec{v}| = \sqrt{v_x^2 + v_y^2 + v_z^2}$.`,
            String.raw`Direction cosine to an axis equals that component divided by $|\vec{v}|$.`
          ],
          formula: [
            String.raw`|\vec{v}| = \sqrt{v_x^2 + v_y^2 + v_z^2}`,
            String.raw`\cos\gamma = \frac{v_z}{|\vec{v}|}`
          ],
          example: {
            prompt: String.raw`Find $|\vec{v}|$ and $\cos\gamma$ for $\vec{v} = 2\mathbf{i} + \mathbf{j} + 2\mathbf{k}$.`,
            work: [String.raw`|\vec{v}| = \sqrt{2^2 + 1^2 + 2^2} = 3,\qquad \cos\gamma = \frac{2}{3}`],
            answer: '|v| = 3, cos γ = 2/3'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 38, 'Direction Cosine Along z-Axis', p.stroke, 15) +
            h.arrow(265, 295, 265, 72, 'k', 2.2) + h.mono(253, 72, 'z', p.stroke, 14, 'end') +
            h.arrow(265, 295, 465, 295, 'k', 2) + h.mono(478, 298, 'y', p.muted, 13, 'start') +
            h.arrow(265, 295, 168, 355, 'k', 2) + h.mono(154, 362, 'x', p.muted, 13, 'end') +
            h.arrow(265, 295, 395, 128, 'a', 3.2) +
            `<path d="M 265,222 A 73,73 0 0 1 310,236" fill="none" stroke="${p.sage}" stroke-width="2.4"/>` +
            h.mono(305, 210, 'γ', p.sage, 15, 'start') +
            h.pill(430, 108, 'v = (v_x, v_y, v_z)', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
          )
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
      formulaTopics: ['diff-calc'],
      problemTopics: ['Calculus'],
      cards: [
        {
          tag: 'Rate vs. Value',
          title: 'Value, Instantaneous Rate & Average Rate',
          points: [
            String.raw`Substitute $t$ into $f(t)$ for **value**; differentiate first ($f'(t)$) for **rate**.`,
            String.raw`Clue words: *rate, how fast, slope, speed, at that instant* (negative = decreasing).`,
            String.raw`**Average** rate on $[a, b]$ uses secant slope $\frac{f(b) - f(a)}{b - a}$—no derivative.`
          ],
          formula: [
            String.raw`\frac{dy}{dx} = m = f'(x)`,
            String.raw`\text{Avg Rate} = \frac{f(b) - f(a)}{b - a}`
          ],
          example: {
            prompt: String.raw`For $f(t) = t^2 + 2t$, find instantaneous rate at $t = 3$ and average rate on $[0, 3]$.`,
            work: [
              String.raw`f'(3) = 2(3) + 2 = 8`,
              String.raw`\text{Avg} = \frac{f(3) - f(0)}{3 - 0} = \frac{15 - 0}{3} = 5`
            ],
            answer: 'Inst = 8, Avg = 5'
          },
          visual: (p, h) => {
            const sx = x => 105 + x * 115, sy = y => 330 - y * 24;
            return h.wrap(
              h.axes(105, 330, 80, 525, 45, 355, 't', 'f(t)') +
              h.curve(x => [x, x * x], 0, 3.2, 55, sx, sy, p.stroke, 2.5) +
              `<line x1="${sx(0.5)}" y1="${sy(0.25)}" x2="${sx(3)}" y2="${sy(9)}" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="7 5"/>` +
              `<line x1="${sx(1.0)}" y1="${sy(0)}" x2="${sx(3.0)}" y2="${sy(8)}" stroke="${p.accent}" stroke-width="2.8"/>` +
              h.dot(sx(2), sy(4), p.accent, 6) +
              h.pill(215, 112, 'Secant = Average (Δf / Δt)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
              h.pill(405, 272, "Tangent = Instant (f'(t))", { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
            );
          },
          table: {
            headers: ['Asked For', 'Clue Words', 'Action'],
            rows: [
              ['Value', 'value, height, position', 'Plug into $f(t)$'],
              ['Instant Rate', 'rate, how fast, slope, instant', 'Differentiate $f\'(t)$, then plug in'],
              ['Average Rate', 'average speed / current', 'Secant $\\frac{f(b)-f(a)}{b-a}$']
            ],
            highlightRow: 1
          }
        },
        {
          tag: 'Optimization',
          title: 'Finding Maximum & Minimum Values',
          points: [
            String.raw`Write the target in **one variable**, set $\frac{df}{dx} = 0$, and solve.`,
            String.raw`For closest point, minimize **squared distance** $d^2$—same minimum, no square root.`,
            String.raw`Verify your peak or valley by testing nearby values.`
          ],
          formula: [
            String.raw`\frac{df}{dx} = 0`,
            String.raw`\text{Gutter: } x = \frac{w}{4} \qquad|\qquad \text{Square Box: } x = \frac{S}{6}`
          ],
          example: {
            prompt: String.raw`Maximize gutter area $A(x) = x(8 - 2x)$ for an $8$-in strip.`,
            work: [String.raw`A'(x) = 8 - 4x = 0 \implies x = \frac{8}{4} = 2\text{ in}`],
            answer: 'x = 2 in'
          },
          visual: (p, h) => {
            const sx = x => 110 + x * 95, sy = y => 325 - y * 48;
            return h.wrap(
              h.axes(110, 325, 80, 520, 48, 355, 'x', 'f(x)') +
              h.curve(x => [x, 4.2 - (x - 2) * (x - 2)], 0.25, 3.75, 55, sx, sy, p.accent, 2.8) +
              `<line x1="${sx(1.0)}" y1="${sy(4.2)}" x2="${sx(3.0)}" y2="${sy(4.2)}" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
              h.dot(sx(2), sy(4.2), p.sage, 6) +
              h.mono(sx(0.95), sy(3.0), "f' > 0", p.muted, 13, 'end') +
              h.mono(sx(3.05), sy(3.0), "f' < 0", p.muted, 13, 'start') +
              h.pill(sx(2), sy(4.2) - 26, "Critical Peak: f'(x) = 0", { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          tag: 'Related Rates',
          title: 'Chain Rule in Time & Tank Shortcut',
          points: [
            String.raw`Pick a geometric link (e.g., $\tan\theta = h/a$) and differentiate w.r.t. $t$.`,
            String.raw`Chain rule: $\frac{d}{dt}\tan\theta = \sec^2\theta\,\frac{d\theta}{dt}$ (squared, not $\sec$).`,
            String.raw`For **any** filling or leaking tank, $\frac{dV}{dt} = A_{\text{surface}}\frac{dh}{dt}$.`
          ],
          formula: [
            String.raw`\frac{d}{dt}(\tan\theta) = \sec^2\theta\,\frac{d\theta}{dt}`,
            String.raw`\frac{dh}{dt} = \frac{dV/dt}{A_{\text{surface}}}`
          ],
          example: {
            prompt: String.raw`Water enters a vertical tank ($A_{\text{surface}} = 10\text{ m}^2$) at $30\text{ m}^3/\text{min}$. Find $dh/dt$.`,
            work: [String.raw`\frac{dh}{dt} = \frac{30}{10} = 3\text{ m/min}`],
            answer: '3 m/min'
          },
          visual: (p, h) => h.wrap(
            `<polygon points="65,300 250,300 250,145" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2" stroke-linejoin="round"/>` +
            h.rightAngle(250, 300, -1, 0, 0, -1, 12, p.stroke) +
            h.mono(122, 288, 'θ(t)', p.accent, 13) + h.mono(158, 322, 'a', p.stroke, 13) + h.mono(262, 224, 'h(t)', p.accent, 13, 'start') +
            h.pill(160, 86, 'tan θ = h / a', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
            `<polygon points="340,125 535,125 485,305 390,305" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2" stroke-linejoin="round"/>` +
            `<polygon points="364,210 511,210 485,305 390,305" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            `<line x1="364" y1="210" x2="511" y2="210" stroke="${p.sage}" stroke-width="3.2"/>` +
            h.mono(438, 196, 'A_surface', p.sage, 13) +
            h.pill(438, 86, 'dV/dt = A_surface · dh/dt', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
          ),
          takeaway: String.raw`Keep angular rates in **rad/s**; negative rates mean shrinking or falling.`
        }
      ]
    },

    // ==================== LESSON 11: CURVATURE, CALCULATOR y'' & LIMITS ====================
    {
      id: 'l-calc-curvature-limits',
      unitId: 'u4-calculus',
      subject: 'math',
      order: 2,
      title: 'Curvature, Calculator y\'\' & Limits',
      formulaTopics: ['diff-calc'],
      problemTopics: ['Calculus'],
      cards: [
        {
          tag: 'Curvature',
          title: 'Radius of Curvature R',
          points: [
            String.raw`$R$ is the radius of the **best-fit circle** hugging the curve at a point.`,
            String.raw`Tighter bends have smaller $R$; straight lines have $R = \infty$.`,
            String.raw`Always use **absolute value** $|y''|$—sign only shows bend direction.`
          ],
          formula: [String.raw`R = \frac{\left[1 + (y')^2\right]^{3/2}}{|y''|}`],
          example: {
            prompt: String.raw`Find $R$ for $y = x^2$ at its vertex $(0, 0)$.`,
            work: [
              String.raw`y' = 2x = 0,\qquad y'' = 2`,
              String.raw`R = \frac{(1 + 0^2)^{3/2}}{|2|} = \frac{1}{2}`
            ],
            answer: 'R = 0.5'
          },
          visual: (p, h) => {
            const sx = x => 300 + x * 75, sy = y => 320 - y * 75;
            return h.wrap(
              h.axes(300, 320, 80, 520, 48, 355, 'x', 'y') +
              `<circle cx="300" cy="245" r="75" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
              h.curve(x => [x, 0.5 * x * x], -2.25, 2.25, 60, sx, sy, p.accent, 2.8) +
              `<line x1="300" y1="245" x2="353" y2="192" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.dot(300, 245, p.sage, 4.5) +
              h.dot(300, 320, p.accent, 6) +
              h.mono(336, 232, 'R', p.sage, 15) +
              h.pill(300, 74, 'Best-Fit (Osculating) Circle of Radius R', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          tag: 'Calculator Trick',
          title: 'Numerical y\'\' on Any Calculator',
          points: [
            String.raw`With derivative key: store $A = y'(x)$, $B = y'(x + 0.00001)$, then $C = \frac{B - A}{0.00001}$.`,
            String.raw`Compute curvature directly as $R = (1 + A^2)^{3/2} / |C|$.`,
            String.raw`No derivative key? Use the 3-point **second-difference** formula with $h \approx 0.01$.`
          ],
          formula: [
            String.raw`y'' \approx \frac{B - A}{0.00001}`,
            String.raw`f''(x) \approx \frac{f(x + h) - 2f(x) + f(x - h)}{h^2}`
          ],
          visual: (p, h) => h.wrap(
            h.txt(300, 46, "4-Step Calculator Routine for y'' and R", p.stroke, 15) +
            h.box(65, 100, 200, 64, "1. Store A = y'(x)", { border: p.accent, color: p.accent }) +
            h.arrow(275, 132, 325, 132, 'k', 2) +
            h.box(335, 100, 205, 64, "2. Store B = y'(x+1e-5)", { border: p.sage, color: p.sage }) +
            h.box(65, 212, 200, 64, '3. C = (B − A) / 1e-5', { sub: 'SUBTRACT!', border: p.ochre, color: p.ochre }) +
            h.arrow(275, 244, 325, 244, 's', 2.2) +
            h.box(335, 212, 205, 64, '4. R = (1+A²)^(3/2)/|C|', { border: p.sage, color: p.sage, fill: p.sageSoft })
          ),
          takeaway: String.raw`If $y''$ comes out huge, you probably **added** $(B + A)$ instead of **subtracting** $(B - A)$.`
        },
        {
          tag: 'Limits & Implicit',
          title: 'Limits at Infinity & Implicit Derivatives',
          points: [
            String.raw`For rational limits as $x \to \infty$, compare only the **highest-power** terms.`,
            String.raw`Any ratio with $|r| < 1$ shrinks to $0$: $\lim_{n\to\infty} r^n = 0$.`,
            String.raw`In implicit differentiation, multiply every $y$-derivative by $y'$ (chain rule).`
          ],
          formula: [
            String.raw`\lim_{x\to\infty}\frac{ax^n + \cdots}{bx^n + \cdots} = \frac{a}{b}`,
            String.raw`\frac{d}{dx}(y^n) = ny^{n-1}y'`
          ],
          example: {
            prompt: String.raw`Find $\lim_{x\to\infty}\frac{6x^2 + 1}{3x^2 - 5}$ and $y'$ for $x^2 + y^2 = 9$.`,
            work: [
              String.raw`\lim = \frac{6}{3} = 2`,
              String.raw`2x + 2yy' = 0 \implies y' = -\frac{x}{y}`
            ],
            answer: 'Limit = 2; y\' = −x/y'
          },
          visual: (p, h) => {
            const sx = x => 95 + (x / 10) * 425, sy = y => 315 - y * 155;
            return h.wrap(
              h.axes(95, 315, 75, 530, 55, 350, 'x', 'y') +
              `<line x1="95" y1="${sy(0.8)}" x2="520" y2="${sy(0.8)}" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="7 5"/>` +
              h.curve(x => [x, 0.8 + 1.2 / (x + 0.6)], 0.5, 10, 60, sx, sy, p.accent, 2.8) +
              h.mono(84, sy(0.8) + 4, 'a/b', p.sage, 13, 'end') +
              h.pill(360, sy(0.8) - 28, 'Flattens to leading ratio a/b as x → ∞', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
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
      formulaTopics: ['int-calc-de'],
      problemTopics: ['Calculus'],
      cards: [
        {
          tag: 'Areas',
          title: 'Area Between Curves & Chord Shortcut',
          points: [
            String.raw`Slice vertical strips (**top − bottom**) in $dx$, or horizontal (**right − left**) in $dy$.`,
            String.raw`Set the curves equal to find limits (or use given chord $x$-values).`,
            String.raw`Parabola cut by a chord: skip the line equation with $\frac{|a|(x_2 - x_1)^3}{6}$.`
          ],
          formula: [
            String.raw`A = \int_a^b (y_{\text{top}} - y_{\text{bot}})\,dx`,
            String.raw`A_{\text{chord}} = \frac{|a|(x_2 - x_1)^3}{6}`
          ],
          example: {
            prompt: String.raw`Area between $y = 4 - x^2$ ($|a| = 1$) and the $x$-axis ($x_1 = -2, x_2 = 2$).`,
            work: [String.raw`A = \frac{1 \cdot (2 - (-2))^3}{6} = \frac{64}{6} = \frac{32}{3}`],
            answer: '32/3'
          },
          visual: (p, h) => {
            const sx = x => 120 + x * 135, sy = y => 325 - y * 62;
            const xm = 1.4;
            return h.wrap(
              h.shadedArea(x => [x, 0.7 + 2.2 * Math.sin(x * 0.9)], x => [x, 0.35 + 0.3 * x * x], 0.35, 2.45, 45, sx, sy, `url(#${h.hid})`) +
              h.axes(120, 325, 80, 520, 48, 355, 'x', 'y') +
              h.curve(x => [x, 0.7 + 2.2 * Math.sin(x * 0.9)], 0.1, 2.75, 50, sx, sy, p.sage, 2.6) +
              h.curve(x => [x, 0.35 + 0.3 * x * x], 0.1, 2.75, 50, sx, sy, p.accent, 2.6) +
              `<rect x="${(sx(xm) - 7).toFixed(1)}" y="${sy(0.7 + 2.2 * Math.sin(xm * 0.9)).toFixed(1)}" width="14" height="${(sy(0.35 + 0.3 * xm * xm) - sy(0.7 + 2.2 * Math.sin(xm * 0.9))).toFixed(1)}" fill="${p.sage}" fill-opacity="0.55" stroke="${p.sage}" stroke-width="1.8"/>` +
              h.mono(sx(0.35), 346, 'a', p.stroke, 13) + h.mono(sx(2.45), 346, 'b', p.stroke, 13) +
              h.mono(sx(xm), 92, 'y_top − y_bot', p.sage, 13) + h.mono(sx(xm), 346, 'dx', p.accent, 13)
            );
          },
          takeaway: String.raw`Watch signs when moving terms across $=$ to solve intersection limits.`
        },
        {
          tag: 'Volumes',
          title: 'Disk & Washer Volumes of Revolution',
          points: [
            String.raw`Flush with axis → **Disk** ($\pi\int R^2 dx$); gap to axis → **Washer** ($\pi\int(R^2 - r^2)dx$).`,
            String.raw`Revolving about the $y$-axis? Integrate in $dy$ with $x$ as the **radius**.`,
            String.raw`Use symmetry (half $\times 2$) and split whenever a boundary formula changes.`
          ],
          formula: [
            String.raw`V_{\text{disk}} = \pi\int_a^b R^2\,dx`,
            String.raw`V_{\text{washer}} = \pi\int_a^b (R^2 - r^2)\,dx`
          ],
          example: {
            prompt: String.raw`Rotate $y = x$ from $x = 0$ to $x = 3$ about the $x$-axis.`,
            work: [String.raw`V = \pi\int_0^3 x^2\,dx = \pi\left[\frac{x^3}{3}\right]_0^3 = 9\pi`],
            answer: '9π'
          },
          visual: (p, h) => h.wrap(
            h.txt(165, 56, 'Solid Disk Slice', p.sage, 14) +
            `<circle cx="165" cy="195" r="88" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
            `<line x1="165" y1="195" x2="253" y2="195" stroke="${p.stroke}" stroke-width="2.4"/>` +
            h.dot(165, 195, p.stroke, 4.5) + h.mono(210, 183, 'R', p.stroke, 14) +
            h.pill(165, 330, 'Area = πR²', { fill: p.surface, border: p.sage, color: p.sage }) +
            h.txt(435, 56, 'Hollow Washer Slice', p.accent, 14) +
            `<circle cx="435" cy="195" r="88" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
            `<circle cx="435" cy="195" r="46" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
            `<line x1="435" y1="195" x2="523" y2="195" stroke="${p.stroke}" stroke-width="2.2"/>` +
            `<line x1="435" y1="195" x2="435" y2="149" stroke="${p.accent}" stroke-width="2.2"/>` +
            h.dot(435, 195, p.stroke, 4.5) + h.mono(496, 183, 'R', p.stroke, 14) + h.mono(424, 172, 'r', p.accent, 14, 'end') +
            h.pill(435, 330, 'Area = π(R² − r²)', { fill: p.surface, border: p.accent, color: p.accent })
          ),
          takeaway: String.raw`Square each radius separately ($R^2 - r^2$), **never** $(R - r)^2$.`
        },
        {
          tag: 'Diff. Equations',
          title: 'Orthogonal Trajectories & Slope Rules',
          points: [
            String.raw`Differentiating takes a curve to its slope rule $\frac{dy}{dx} = m$; integrating returns a **family** ($+C$).`,
            String.raw`Eliminate $c$ **before** flipping so $m_{\text{given}}$ covers every curve in the family.`,
            String.raw`Flip the **entire** fraction for $m_{\text{orthogonal}} = -\frac{1}{m_{\text{given}}}$, separate, and integrate.`
          ],
          formula: [
            String.raw`\frac{dy}{dx} = m`,
            String.raw`m_{\text{orthogonal}} = -\frac{1}{m_{\text{given}}}`
          ],
          example: {
            prompt: String.raw`Find orthogonal trajectories of $y = cx^2$ ($m_{\text{given}} = \frac{2y}{x}$).`,
            work: [
              String.raw`\frac{dy}{dx} = m_{\text{orthogonal}} = -\frac{x}{2y}`,
              String.raw`2y\,dy = -x\,dx \implies x^2 + 2y^2 = k^2`
            ],
            answer: 'x² + 2y² = k²'
          },
          visual: (p, h) => {
            const sx = x => 300 + x * 65, sy = y => 205 - y * 65;
            const ix = sx(1.5), iy = sy(1.125);
            return h.wrap(
              h.axes(300, 205, 85, 515, 42, 365, 'x', 'y') +
              h.curve(x => [x, 0.5 * x * x], -2.1, 2.1, 55, sx, sy, p.accent, 2.4) +
              h.curve(x => [x, -0.5 * x * x], -2.1, 2.1, 55, sx, sy, p.accent, 2.0, true) +
              `<ellipse cx="300" cy="205" rx="142.1" ry="100.5" fill="none" stroke="${p.sage}" stroke-width="2.6"/>` +
              `<ellipse cx="300" cy="205" rx="92" ry="65" fill="none" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.rightAngle(ix, iy, 1, -1.5, 1.5, 1, 13, p.stroke) +
              h.dot(ix, iy, p.stroke, 5) +
              h.pill(160, 66, 'Given: m_given', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
              h.pill(440, 66, 'm_orthogonal = −1/m_given', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          },
          takeaway: String.raw`Quick check at any intersection: $m_{\text{given}} \cdot m_{\text{orthogonal}} = -1$.`
        }
      ]
    }
  ]);
}