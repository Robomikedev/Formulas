// Lesson Plans — Module 1 Overhaul (Units 1 & 2: Conceptual Diagrams, Concise Rules, Non-Spoiler Toy Examples)
if (window.LessonPlans) {
  window.LessonPlans.registerLessons([
    // ==================== LESSON 1: LINEAR & QUADRATIC EQUATIONS ====================
    {
      id: 'l-alg-linear-quad',
      unitId: 'u1-algebra',
      subject: 'math',
      order: 1,
      title: 'Equations, Quadratics & Vieta',
      formulaTopics: ['algebra'],
      problemTopics: ['Algebra'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Isolating a Variable',
          points: [
            String.raw`Undo outer operations first: $+$ / $-$ before $\times$ / $\div$.`,
            String.raw`Apply every step to the **entire** opposite side.`,
            String.raw`Multiply all terms by the LCD to clear fractions early.`
          ],
          formula: [String.raw`ax + b = c \implies x = \frac{c - b}{a}`],
          example: {
            prompt: String.raw`Solve $3x - 5 = 16$.`,
            work: [
              String.raw`3x = 16 + 5 = 21`,
              String.raw`x = \frac{21}{3} = 7`
            ],
            answer: 'x = 7'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Inverse Operation Pairs', p.stroke, 15) +
            h.box(75, 96, 175, 56, 'Add  (+b)', { border: p.stroke }) +
            h.arrow(260, 124, 340, 124, 'a', 2.2) +
            h.box(350, 96, 175, 56, 'Subtract  (−b)', { border: p.accent, color: p.accent }) +
            h.box(75, 176, 175, 56, 'Multiply  (×a)', { border: p.stroke }) +
            h.arrow(260, 204, 340, 204, 's', 2.2) +
            h.box(350, 176, 175, 56, 'Divide  (÷a)', { border: p.sage, color: p.sage }) +
            h.box(75, 256, 175, 56, 'Square  (x²)', { border: p.stroke }) +
            h.arrow(260, 284, 340, 284, 'o', 2.2) +
            h.box(350, 256, 175, 56, 'Root  (±√)', { border: p.ochre, color: p.ochre }) +
            h.pill(300, 354, 'Undo from outside in to isolate x', { fill: p.surface, border: p.grid })
          )
        },
        {
          tag: 'Formula',
          title: 'Quadratic Formula & Discriminant',
          points: [
            String.raw`Move all terms to one side ($ax^2 + bx + c = 0$) first.`,
            String.raw`The discriminant $\Delta = b^2 - 4ac$ counts real $x$-intercepts.`
          ],
          formula: [
            String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
            String.raw`\Delta = b^2 - 4ac`
          ],
          visual: (p, h) => {
            const sx = x => 300 + x * 62, sy = y => 260 - y * 36;
            return h.wrap(
              h.axes(300, 260, 80, 520, 45, 355, 'x', 'y') +
              h.curve(x => [x, x * x - 2.25], -2.5, 2.5, 50, sx, sy, p.sage, 2.8) +
              h.curve(x => [x, x * x], -2.3, 2.3, 50, sx, sy, p.ochre, 2.2, true) +
              h.curve(x => [x, x * x + 1.8], -2.0, 2.0, 50, sx, sy, p.accent, 2.2, true) +
              h.dot(sx(-1.5), sy(0), p.sage, 5) + h.dot(sx(1.5), sy(0), p.sage, 5) +
              h.dot(sx(0), sy(0), p.ochre, 5) +
              h.pill(150, 84, 'Δ > 0: 2 real roots', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
              h.pill(450, 84, 'Δ < 0: complex', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
              h.pill(300, 342, 'Δ = 0: 1 repeated root', { fill: p.surface, border: p.ochre, color: p.ochre, size: 11.5 })
            );
          },
          table: {
            headers: ['Discriminant $\\Delta$', 'Roots', 'Graph'],
            rows: [
              ['$\\Delta > 0$', '2 distinct real', 'Crosses $x$-axis twice'],
              ['$\\Delta = 0$', '1 repeated real', 'Touches $x$-axis once'],
              ['$\\Delta < 0$', '2 complex', 'No $x$-axis crossing']
            ]
          }
        },
        {
          tag: 'Shortcut',
          title: 'Vieta’s Sum & Product of Roots',
          points: [
            String.raw`Read root sums and products straight from $a, b, c$—skip factoring.`,
            String.raw`Axis of symmetry sits halfway between roots at $x = -\frac{b}{2a}$.`
          ],
          formula: [
            String.raw`r_1 + r_2 = -\frac{b}{a}`,
            String.raw`r_1 \cdot r_2 = \frac{c}{a}`
          ],
          example: {
            prompt: String.raw`Find the sum and product of roots of $x^2 - 7x + 10 = 0$.`,
            work: [
              String.raw`r_1 + r_2 = -\frac{-7}{1} = 7,\qquad r_1 r_2 = \frac{10}{1} = 10`
            ],
            answer: 'Sum = 7, Prod = 10'
          },
          visual: (p, h) => {
            const sx = x => 170 + x * 70, sy = y => 255 - y * 36;
            return h.wrap(
              h.axes(170, 255, 80, 520, 45, 355, 'x', 'y') +
              h.curve(x => [x, (x - 1) * (x - 3)], 0.1, 3.9, 50, sx, sy, p.accent, 2.6) +
              `<line x1="${sx(2)}" y1="68" x2="${sx(2)}" y2="330" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
              h.dot(sx(1), sy(0), p.accent, 5.5) + h.mono(sx(1) - 10, sy(0) + 20, 'r₁', p.accent, 14) +
              h.dot(sx(3), sy(0), p.accent, 5.5) + h.mono(sx(3) + 10, sy(0) + 20, 'r₂', p.accent, 14) +
              h.pill(sx(2), 68, 'Midpoint = (r₁ + r₂)/2 = −b/(2a)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          },
          takeaway: String.raw`Keep the leading minus sign in $-b/a$ and verify the equation equals $0$ first.`
        }
      ]
    },

    // ==================== LESSON 2: WORD PROBLEM BLUEPRINTS ====================
    {
      id: 'l-alg-word-problems',
      unitId: 'u1-algebra',
      subject: 'math',
      order: 2,
      title: 'Word Problems: Age, Rate & Clock',
      formulaTopics: ['algebra'],
      problemTopics: ['Algebra'],
      cards: [
        {
          tag: 'Age',
          title: 'Anchor All Ages to Today',
          points: [
            String.raw`Let variables ($A, B$) represent **present** ages.`,
            String.raw`Shifting $k$ years moves **every** person by the same $\pm k$.`,
            String.raw`Re-read the final question for any extra future offset.`
          ],
          formula: [String.raw`\text{Age at } \pm k\text{ yrs} = \text{Present} \pm k`],
          example: {
            prompt: String.raw`Ana is twice Ben’s age ($A = 2B$). In 4 yrs their sum is 38. Find $B$.`,
            work: [
              String.raw`(2B + 4) + (B + 4) = 38`,
              String.raw`3B = 30 \implies B = 10`
            ],
            answer: 'B = 10 yrs'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 46, 'Parallel Age Shift Timeline', p.stroke, 15) +
            h.numberLine(
              [
                { frac: 0.14, label: '−k yrs', dot: true, above: 'A−k, B−k' },
                { frac: 0.50, label: 'Today', dot: true, highlight: true, above: 'A, B' },
                { frac: 0.86, label: '+m yrs', dot: true, above: 'A+m, B+m' }
              ],
              { y: 215, spans: [{ from: 0.14, to: 0.86, color: p.sage, label: 'Same shift for everyone' }] }
            )
          )
        },
        {
          tag: 'Motion',
          title: 'Relative Speed: Chase vs. Head-On',
          points: [
            String.raw`Same direction (overtaking): **subtract** speeds ($v_1 - v_2$).`,
            String.raw`Opposite directions (meeting): **add** speeds ($v_1 + v_2$).`
          ],
          formula: [
            String.raw`d = v \cdot t`,
            String.raw`t_{\text{meet}} = \frac{d_0}{v_1 \pm v_2}`
          ],
          example: {
            prompt: String.raw`Two runners $100\text{ m}$ apart run toward each other at $6$ and $4\text{ m/s}$. Find $t$.`,
            work: [String.raw`t = \frac{100}{6 + 4} = \frac{100}{10} = 10\text{ s}`],
            answer: '10 s'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 42, 'Two Relative-Motion Cases', p.stroke, 15) +
            h.box(65, 86, 470, 108, '', { fill: p.well }) +
            h.mono(90, 112, 'Same Direction (Chase): v_rel = v₁ − v₂', p.accent, 12.5, 'start') +
            h.arrow(95, 154, 230, 154, 'a', 3) + h.mono(162, 142, 'v₁ (faster)', p.accent, 12) +
            h.arrow(315, 154, 415, 154, 'k', 2.4) + h.mono(365, 142, 'v₂', p.stroke, 12) +
            h.box(65, 224, 470, 108, '', { fill: p.well }) +
            h.mono(90, 250, 'Opposite Directions (Meet): v_rel = v₁ + v₂', p.sage, 12.5, 'start') +
            h.arrow(95, 292, 235, 292, 's', 3) + h.mono(165, 280, 'v₁', p.sage, 12) +
            h.arrow(490, 292, 355, 292, 's', 3) + h.mono(422, 280, 'v₂', p.sage, 12)
          )
        },
        {
          tag: 'Clocks',
          title: 'The 11/12 Minute-Mark Rule',
          points: [
            String.raw`Measure the dial in **60 minute-marks** ($1\text{ hr} = 5\text{ marks}$).`,
            String.raw`Minute hand moves $1$ mark/min; hour hand moves $\frac{1}{12}$ mark/min.`,
            String.raw`Net catch-up speed is always $\frac{11}{12}$ mark/min.`
          ],
          formula: [String.raw`x = \frac{12}{11}\left(M_0 \pm \Delta M\right)`],
          example: {
            prompt: String.raw`When after 1:00 ($M_0 = 5$ marks) do the hands coincide ($\Delta M = 0$)?`,
            work: [String.raw`x = \frac{12}{11}(5) = \frac{60}{11} = 5.45\text{ min}`],
            answer: '1:05.45'
          },
          visual: (p, h) => {
            const cx = 300, cy = 200, R = 118;
            let ticks = '';
            for (let k = 1; k <= 12; k++) {
              const a = (k * 30 - 90) * Math.PI / 180;
              ticks += `<line x1="${(cx + (R - 9) * Math.cos(a)).toFixed(1)}" y1="${(cy + (R - 9) * Math.sin(a)).toFixed(1)}" x2="${(cx + R * Math.cos(a)).toFixed(1)}" y2="${(cy + R * Math.sin(a)).toFixed(1)}" stroke="${p.grid}" stroke-width="1.8"/>`;
              if (k % 3 === 0) ticks += h.mono((cx + (R - 24) * Math.cos(a)).toFixed(1), (cy + (R - 24) * Math.sin(a) + 4).toFixed(1), String(k), p.muted, 12);
            }
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              ticks +
              h.arrow(cx, cy, cx, cy - 84, 'a', 2.8) +
              h.arrow(cx, cy, cx + 52, cy - 30, 's', 3.8) +
              h.dot(cx, cy, p.stroke, 5) +
              h.pill(160, 88, 'Min: 1 mark/min', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
              h.pill(445, 88, 'Hr: 1/12 mark/min', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
              h.pill(300, 354, 'Together: ΔM=0 · 90°: ΔM=15 · 180°: ΔM=30', { fill: p.surface, border: p.stroke, size: 11.5 })
            );
          }
        }
      ]
    },

    // ==================== LESSON 3: PROGRESSIONS ====================
    {
      id: 'l-alg-progressions',
      unitId: 'u1-algebra',
      subject: 'math',
      order: 3,
      title: 'Arithmetic & Geometric Progressions',
      formulaTopics: ['progressions'],
      problemTopics: ['Algebra'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Constant Step (+d) vs. Constant Ratio (×r)',
          points: [
            String.raw`**AP:** subtract neighbors to find constant step $d = a_2 - a_1$.`,
            String.raw`**GP:** divide neighbors to find constant ratio $r = a_2 / a_1$.`,
            String.raw`Both take $(n - 1)$ steps from term $a_1$.`
          ],
          formula: [
            String.raw`\text{AP: } a_n = a_1 + (n - 1)d`,
            String.raw`\text{GP: } a_n = a_1 r^{n - 1}`
          ],
          example: {
            prompt: String.raw`Find the 10th term of $3, 7, 11, \dots$ ($d = 4$).`,
            work: [String.raw`a_{10} = 3 + (10 - 1)(4) = 3 + 36 = 39`],
            answer: '39'
          },
          visual: (p, h) => {
            const sx = n => 105 + (n - 1) * 95, sy = y => 325 - y * 24;
            return h.wrap(
              h.txt(300, 34, 'Linear Jumps (AP) vs. Multiplying Jumps (GP)', p.stroke, 14) +
              h.axes(105, 325, 80, 520, 55, 350, 'n', 'a_n') +
              h.curve(n => [n, 1 + (n - 1) * 2], 1, 4.5, 20, sx, sy, p.sage, 2.6) +
              h.curve(n => [n, Math.pow(1.75, n - 1)], 1, 4.5, 40, sx, sy, p.accent, 2.8) +
              h.mono(435, 195, 'AP (+d)', p.sage, 13.5, 'start') +
              h.mono(385, 88, 'GP (×r)', p.accent, 13.5, 'end')
            );
          }
        },
        {
          tag: 'Series',
          title: 'Finite & Infinite Sums',
          points: [
            String.raw`AP sum = count $\times$ average of first and last terms.`,
            String.raw`Infinite GP converges **only** when $|r| < 1$.`
          ],
          formula: [
            String.raw`S_{\text{AP}} = \frac{n}{2}(a_1 + a_n)`,
            String.raw`S_{\text{GP}} = a_1\frac{1 - r^n}{1 - r},\qquad S_\infty = \frac{a_1}{1 - r}`
          ],
          example: {
            prompt: String.raw`Sum the infinite GP $8 + 4 + 2 + 1 + \cdots$ ($r = 0.5$).`,
            work: [String.raw`S_\infty = \frac{8}{1 - 0.5} = 16`],
            answer: '16'
          },
          table: {
            headers: ['Type', '$n$-th Term', 'Sum'],
            rows: [
              ['AP ($+d$)', '$a_1 + (n-1)d$', '$\\frac{n}{2}(a_1 + a_n)$'],
              ['GP ($\\times r$)', '$a_1 r^{n-1}$', '$a_1\\frac{1-r^n}{1-r}$'],
              ['Infinite GP ($|r|<1$)', '$\\to 0$', '$\\frac{a_1}{1-r}$']
            ],
            highlightRow: 2
          }
        },
        {
          tag: 'Pattern',
          title: 'Percent Steps & Fibonacci Rules',
          points: [
            String.raw`Fixed $+p\%$ per level is a GP with $r = 1 + p$.`,
            String.raw`Moving $k$ levels multiplies by $(1 + p)^k$ (or $(1+p)^{-k}$ going down).`,
            String.raw`Fibonacci adds the previous two terms: $a_n = a_{n-1} + a_{n-2}$.`
          ],
          formula: [String.raw`a_{m+k} = a_m(1 + p)^k`],
          example: {
            prompt: String.raw`A P1,000 value grows $10\%$ per step for $2$ steps.`,
            work: [String.raw`1000(1.10)^2 = 1000(1.21) = \text{P}1,210`],
            answer: 'P1,210'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Compounding k Percent Steps = (1 + p)ᵏ', p.stroke, 15) +
            h.box(55, 140, 100, 66, 'a_m', { border: p.stroke }) +
            h.arrow(160, 173, 212, 173, 'a', 2.2) + h.mono(186, 156, '×(1+p)', p.accent, 11.5) +
            h.box(218, 140, 100, 66, 'a_{m+1}', { border: p.accent, color: p.accent }) +
            h.arrow(323, 173, 375, 173, 'a', 2.2) + h.mono(349, 156, '×(1+p)', p.accent, 11.5) +
            h.box(381, 140, 158, 66, 'a_{m+k}', { sub: '= a_m (1+p)ᵏ', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.pill(300, 280, 'Going backward k steps divides by (1 + p)ᵏ', { fill: p.surface, border: p.grid, size: 12 })
          )
        }
      ]
    },

    // ==================== LESSON 4: TRIANGLES ====================
    {
      id: 'l-geom-triangles',
      unitId: 'u2-geometry',
      subject: 'math',
      order: 1,
      title: 'Triangles: Right, Heron & Laws',
      formulaTopics: ['triangles'],
      problemTopics: ['Geometry', 'Trigonometry'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Right & Special Triangles',
          points: [
            String.raw`Right triangle: $c^2 = a^2 + b^2$ and $A = \frac{1}{2}ab$.`,
            String.raw`$45^\circ$-$45^\circ$-$90^\circ$ sides scale as $x : x : x\sqrt{2}$.`,
            String.raw`Equilateral triangle has all $60^\circ$ angles and $A = \frac{\sqrt{3}}{4}s^2$.`
          ],
          formula: [
            String.raw`c = \sqrt{a^2 + b^2}`,
            String.raw`A_{\text{equil}} = \frac{\sqrt{3}}{4}s^2`
          ],
          example: {
            prompt: String.raw`Right triangle with legs $a = 3$ and $b = 4$. Find $c$ and area $A$.`,
            work: [String.raw`c = \sqrt{3^2 + 4^2} = 5,\qquad A = \frac{1}{2}(3)(4) = 6`],
            answer: 'c = 5, A = 6'
          },
          visual: (p, h) => h.wrap(
            `<polygon points="75,300 225,300 75,180" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2" stroke-linejoin="round"/>` +
            h.rightAngle(75, 300, 1, 0, 0, -1, 12, p.stroke) +
            h.mono(62, 240, 'a', p.accent, 14, 'end') + h.mono(150, 322, 'b', p.accent, 14) + h.mono(164, 224, 'c', p.stroke, 14, 'start') +
            `<polygon points="260,300 380,300 260,180" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2" stroke-linejoin="round"/>` +
            h.rightAngle(260, 300, 1, 0, 0, -1, 12, p.ochre) +
            h.mono(320, 322, 'x', p.ochre, 13.5) + h.mono(336, 228, 'x√2', p.ochre, 13, 'start') +
            `<polygon points="415,300 545,300 480,187" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2" stroke-linejoin="round"/>` +
            h.mono(480, 322, 's', p.sage, 14) + h.mono(480, 265, '60°', p.sage, 12.5) +
            h.pill(150, 96, 'Right', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
            h.pill(320, 96, '45°-45°-90°', { fill: p.surface, border: p.ochre, color: p.ochre, size: 11.5 }) +
            h.pill(480, 96, 'Equilateral', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
          )
        },
        {
          tag: 'Circles in Triangles',
          title: 'Heron’s Area, Inradius & Exradius',
          points: [
            String.raw`Given 3 sides ($a, b, c$), compute semi-perimeter $s = \frac{a+b+c}{2}$ first.`,
            String.raw`Divide area $A$ by $s$ for the incircle, or by $(s - b)$ for the excircle on side $b$.`
          ],
          formula: [
            String.raw`A = \sqrt{s(s - a)(s - b)(s - c)}`,
            String.raw`r = \frac{A}{s},\qquad r_b = \frac{A}{s - b}`
          ],
          example: {
            prompt: String.raw`For a $3$-$4$-$5$ triangle ($s = 6$, $A = 6$), find $r$ and $r_4$.`,
            work: [String.raw`r = \frac{6}{6} = 1,\qquad r_4 = \frac{6}{6 - 4} = 3`],
            answer: 'r = 1, r₄ = 3'
          },
          visual: (p, h) => h.wrap(
            `<polygon points="105,300 250,300 180,155" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
            `<circle cx="180" cy="256" r="44" fill="${p.surface}" stroke="${p.sage}" stroke-width="2.2"/>` +
            `<circle cx="328" cy="202" r="98" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
            h.mono(180, 260, 'r = A/s', p.sage, 12) +
            h.mono(340, 206, 'r_b = A/(s−b)', p.accent, 13) +
            h.mono(230, 224, 'b', p.stroke, 13.5, 'start')
          )
        },
        {
          tag: 'Oblique Laws',
          title: 'Law of Sines vs. Law of Cosines',
          points: [
            String.raw`Know an **opposite side-angle pair**? Start with Law of Sines.`,
            String.raw`Given **SAS** or **SSS**? Start with Law of Cosines.`
          ],
          formula: [
            String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}`,
            String.raw`c^2 = a^2 + b^2 - 2ab\cos C`
          ],
          example: {
            prompt: String.raw`SAS triangle with $a = 4$, $b = 6$, $C = 60^\circ$. Find side $c$.`,
            work: [String.raw`c = \sqrt{4^2 + 6^2 - 2(4)(6)\cos 60^\circ} = \sqrt{28} \approx 5.29`],
            answer: 'c ≈ 5.29'
          },
          table: {
            headers: ['Given', 'Start With', 'Reason'],
            rows: [
              ['AAS / ASA / SSA', 'Law of Sines', 'Opposite pair is known'],
              ['SAS', 'Law of Cosines', 'Solves missing opposite side'],
              ['SSS', 'Law of Cosines', 'Finds obtuse angles safely']
            ],
            highlightRow: 2
          },
          takeaway: String.raw`Never find the **largest angle** with $\sin^{-1}$—it cannot return angles $> 90^\circ$.`
        }
      ]
    },

    // ==================== LESSON 5: CIRCLES, CHORDS & POLYGONS ====================
    {
      id: 'l-geom-circles-poly',
      unitId: 'u2-geometry',
      subject: 'math',
      order: 2,
      title: 'Circles, Chords & Polygons',
      formulaTopics: ['circles', 'polygons'],
      problemTopics: ['Geometry'],
      cards: [
        {
          tag: 'Arcs & Sectors',
          title: 'Always Use Radians for Arcs & Sectors',
          points: [
            String.raw`Central angle $\theta$ **must** be in radians ($\theta^\circ \cdot \frac{\pi}{180^\circ}$).`,
            String.raw`Arc length is $r\theta$; sector area is $\frac{1}{2}r^2\theta = \frac{1}{2}rs$.`
          ],
          formula: [
            String.raw`s = r\theta`,
            String.raw`A_{\text{sector}} = \frac{1}{2}r^2\theta`
          ],
          example: {
            prompt: String.raw`Circle with $r = 6$ and $\theta = \frac{\pi}{3}$ ($60^\circ$). Find $s$ and $A$.`,
            work: [String.raw`s = 6\left(\frac{\pi}{3}\right) = 2\pi,\qquad A = \frac{1}{2}(6^2)\left(\frac{\pi}{3}\right) = 6\pi`],
            answer: 's = 2π, A = 6π'
          },
          visual: (p, h) => {
            const cx = 290, cy = 245, R = 132;
            const a = 60 * Math.PI / 180;
            const x2 = cx + R * Math.cos(a), y2 = cy - R * Math.sin(a);
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
              `<path d="M ${cx},${cy} L ${cx + R},${cy} A ${R},${R} 0 0 0 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              `<path d="M ${cx + R},${cy} A ${R},${R} 0 0 0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="3.6"/>` +
              h.mono(cx + 64, cy + 20, 'r', p.stroke, 14) +
              h.mono(cx + 38, cy - 18, 'θ (rad)', p.sage, 13) +
              h.mono(cx + 125, cy - 82, 's = rθ', p.accent, 14, 'start')
            );
          }
        },
        {
          tag: 'Chords',
          title: 'Tangent Chords & Intersecting Chords',
          points: [
            String.raw`Radius to a tangent point meets at **$90^\circ$** and halves the outer chord.`,
            String.raw`Crossing chords split into equal products: $a \cdot b = c \cdot d$.`
          ],
          formula: [
            String.raw`R^2 = r^2 + \left(\frac{L}{2}\right)^2`,
            String.raw`a \cdot b = c \cdot d`
          ],
          example: {
            prompt: String.raw`Inner radius $r = 3$, tangent chord $L = 8$ ($L/2 = 4$). Find outer radius $R$.`,
            work: [String.raw`R = \sqrt{3^2 + 4^2} = 5`],
            answer: 'R = 5'
          },
          visual: (p, h) => {
            const c1x = 165, cy = 205, R1 = 96, r1 = 58, half = Math.sqrt(R1 * R1 - r1 * r1);
            const c2x = 435, R2 = 96;
            return h.wrap(
              `<circle cx="${c1x}" cy="${cy}" r="${R1}" fill="none" stroke="${p.grid}" stroke-width="1.8"/>` +
              `<circle cx="${c1x}" cy="${cy}" r="${r1}" fill="none" stroke="${p.grid}" stroke-width="1.6"/>` +
              `<line x1="${(c1x - half).toFixed(1)}" y1="${cy - r1}" x2="${(c1x + half).toFixed(1)}" y2="${cy - r1}" stroke="${p.accent}" stroke-width="2.4"/>` +
              `<polygon points="${c1x},${cy} ${c1x},${cy - r1} ${(c1x + half).toFixed(1)},${cy - r1}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
              h.rightAngle(c1x, cy - r1, 1, 0, 0, 1, 11, p.sage) +
              h.mono(c1x - 10, cy - r1 / 2, 'r', p.stroke, 12.5, 'end') +
              h.mono(c1x + half / 2, cy - r1 - 10, 'L/2', p.accent, 12) +
              h.mono(c1x + half / 2 + 12, cy - r1 / 2 + 12, 'R', p.sage, 12.5, 'start') +
              h.pill(c1x, 344, 'Tangent Chord', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
              `<circle cx="${c2x}" cy="${cy}" r="${R2}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
              `<line x1="${c2x - 84}" y1="${cy - 45}" x2="${c2x + 76}" y2="${cy + 58}" stroke="${p.accent}" stroke-width="2.6"/>` +
              `<line x1="${c2x - 62}" y1="${cy + 72}" x2="${c2x + 74}" y2="${cy - 60}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.mono(c2x - 42, cy - 28, 'a', p.accent, 13.5) + h.mono(c2x + 42, cy + 44, 'b', p.accent, 13.5) +
              h.mono(c2x - 32, cy + 52, 'c', p.sage, 13.5) + h.mono(c2x + 42, cy - 36, 'd', p.sage, 13.5) +
              h.pill(c2x, 344, 'a·b = c·d', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
            );
          },
          takeaway: String.raw`For a spherical cap of half-width $a$ and depth $h$, $a^2 = h(D - h)$ uses the exact same chord rule.`
        },
        {
          tag: 'Polygons',
          title: 'Interior & Exterior Polygon Angles',
          points: [
            String.raw`Diagonals from one corner split an $n$-gon into $(n - 2)$ triangles.`,
            String.raw`Exterior angles of any convex polygon always sum to $360^\circ$.`
          ],
          formula: [
            String.raw`\theta_{\text{int}} = \frac{(n - 2)\cdot 180^\circ}{n}`,
            String.raw`\theta_{\text{ext}} = \frac{360^\circ}{n}`
          ],
          example: {
            prompt: String.raw`Find the exterior and interior angle of a regular hexagon ($n = 6$).`,
            work: [String.raw`\theta_{\text{ext}} = \frac{360^\circ}{6} = 60^\circ,\qquad \theta_{\text{int}} = 180^\circ - 60^\circ = 120^\circ`],
            answer: '60° ext, 120° int'
          },
          visual: (p, h) => {
            const cx = 300, cy = 200, R = 112;
            const pts = Array.from({ length: 6 }, (_, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
              return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
            });
            return h.wrap(
              `<polygon points="${pts.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
              [2, 3, 4].map(i => `<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${pts[i][0].toFixed(1)}" y2="${pts[i][1].toFixed(1)}" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="6 4"/>`).join('') +
              h.pill(300, 354, 'n sides → (n − 2) triangles of 180°', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== LESSON 6: 3D SOLIDS & PAPPUS ====================
    {
      id: 'l-geom-3d-solids',
      unitId: 'u2-geometry',
      subject: 'math',
      order: 3,
      title: '3D Solids: Prisms, Cones, Spheres & Pappus',
      formulaTopics: ['prisms-cylinders', 'pyramids-cones', 'spheres', 'solids-general'],
      problemTopics: ['Geometry'],
      cards: [
        {
          tag: 'Family 1',
          title: 'Extruded Walls vs. Pointed Apex (1 vs. 1/3)',
          points: [
            String.raw`Uniform cross-section (prism, cylinder): $V = Bh$.`,
            String.raw`Tapered to a point (pyramid, cone): $V = \frac{1}{3}Bh$.`,
            String.raw`Melting or recasting conserves total volume ($V_1 = V_2$).`
          ],
          formula: [
            String.raw`V_{\text{prism/cyl}} = Bh`,
            String.raw`V_{\text{pyr/cone}} = \frac{1}{3}Bh`
          ],
          example: {
            prompt: String.raw`Cylinder with $r = 3$, $h = 5$. Compare its volume with a cone of the same base and height.`,
            work: [String.raw`V_{\text{cyl}} = \pi(3^2)(5) = 45\pi,\qquad V_{\text{cone}} = \frac{1}{3}(45\pi) = 15\pi`],
            answer: '45π vs. 15π'
          },
          visual: (p, h) => h.wrap(
            h.txt(175, 48, 'Uniform Walls: V = Bh', p.sage, 14) +
            `<ellipse cx="175" cy="115" rx="68" ry="20" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            `<path d="M 107,115 V 275 A 68,20 0 0 0 243,275 V 115" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            h.mono(175, 322, 'Base B × Height h', p.stroke, 12.5) +
            h.txt(425, 48, 'Pointed Apex: V = (1/3)Bh', p.accent, 14) +
            `<path d="M 425,115 L 357,275 A 68,20 0 0 0 493,275 Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
            `<ellipse cx="425" cy="275" rx="68" ry="20" fill="none" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
            h.mono(425, 322, 'One-Third of Prism', p.stroke, 12.5)
          )
        },
        {
          tag: 'Family 2',
          title: 'Spheres, Wedges & Spherical Zones',
          points: [
            String.raw`A wedge or lune of angle $\theta$ is simply $\frac{\theta^\circ}{360^\circ}$ of a full sphere.`,
            String.raw`Curved zone area depends **only** on sphere radius $R$ and slice height $h$.`
          ],
          formula: [
            String.raw`V = \frac{4}{3}\pi R^3,\qquad SA = 4\pi R^2`,
            String.raw`A_{\text{zone}} = 2\pi Rh`
          ],
          example: {
            prompt: String.raw`Sphere of radius $R = 3$. Find full volume and a $90^\circ$ wedge volume.`,
            work: [String.raw`V = \frac{4}{3}\pi(3^3) = 36\pi,\qquad V_{90^\circ} = \frac{90}{360}(36\pi) = 9\pi`],
            answer: '36π full, 9π wedge'
          },
          visual: (p, h) => h.wrap(
            `<circle cx="170" cy="200" r="95" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
            `<path d="M 170,105 A 95,95 0 0 1 265,200 L 170,200 Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
            h.mono(202, 178, 'θ', p.accent, 14) +
            h.pill(170, 338, 'Wedge = (θ/360°) × Full', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
            `<circle cx="430" cy="200" r="95" fill="none" stroke="${p.grid}" stroke-width="1.8"/>` +
            `<rect x="342" y="160" width="176" height="65" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            h.dimLine(534, 160, 534, 225, 'h', { kind: 's', ox: 18, oy: 0 }) +
            h.pill(430, 338, 'Zone Area = 2πRh', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
          )
        },
        {
          tag: 'Family 3',
          title: 'Pappus-Guldinus Theorem',
          points: [
            String.raw`Revolve any flat area $A$ around an external axis without integrating.`,
            String.raw`Multiply area $A$ by its centroid’s circular path $2\pi\bar{r}$.`
          ],
          formula: [String.raw`V = 2\pi\bar{r}A = 2\pi\sum(A_i \bar{r}_i)`],
          example: {
            prompt: String.raw`Revolve a $2 \times 2$ square ($A = 4$) whose center is $\bar{r} = 5$ from the axis.`,
            work: [String.raw`V = 2\pi(5)(4) = 40\pi`],
            answer: '40π'
          },
          visual: (p, h) => h.wrap(
            `<line x1="75" y1="315" x2="525" y2="315" stroke="${p.stroke}" stroke-width="2.4"/>` +
            h.mono(515, 336, 'Axis of Revolution', p.muted, 12, 'end') +
            `<polygon points="210,125 390,125 430,225 170,225" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.5"/>` +
            h.dot(300, 178, p.sage, 6.5) +
            h.dimLine(300, 178, 300, 315, 'r̄ (centroid distance)', { kind: 's', ox: 82, oy: 0 }) +
            h.mono(300, 160, 'Area A', p.accent, 14) +
            h.pill(300, 62, 'V = Area A × Centroid Path (2πr̄)', { fill: p.surface, border: p.sage, color: p.sage })
          ),
          takeaway: String.raw`The axis of revolution must **never cut through** the interior of area $A$.`
        }
      ]
    }
  ]);
}