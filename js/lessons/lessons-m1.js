// Lesson Plans — Module 1: Unit 1 (Algebra & Foundations) + Unit 2 (Geometry & Mensuration)
if (window.LessonPlans) {
  window.LessonPlans.registerLessons([
    // ==================== LESSON 1: EQUATIONS, QUADRATICS & VIETA ====================
    {
      id: 'l-alg-linear-quad',
      unitId: 'u1-algebra',
      subject: 'math',
      order: 1,
      title: 'Equations, Quadratics & Vieta',
      subtitle: 'Undo operations cleanly, read roots, and skip factoring with Vieta shortcuts.',
      estMin: 4,
      formulaTopics: ['algebra'],
      problemTopics: ['Algebra'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Undo Operations in Reverse Order',
          body: String.raw`Think of an equation like wrapping a gift: to solve for $x$, **unwrap from the outside in** using opposite operations ($\div \leftrightarrow \times$, $- \leftrightarrow +$).`,
          formula: String.raw`\frac{2x - 6}{2} = 20 \;\Longrightarrow\; 2x - 6 = 40 \;\Longrightarrow\; x = 23`,
          visual: (p, h) => h.wrap(
            h.txt(300, 46, 'Reverse-Operation Unwrapping', p.stroke, 15) +
            h.box(46, 120, 82, 52, 'x = 23', { border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.arrow(132, 146, 166, 146, 'k', 2) +
            h.box(170, 120, 74, 52, '× 2') +
            h.arrow(248, 146, 282, 146, 'k', 2) +
            h.box(286, 120, 74, 52, '− 6') +
            h.arrow(364, 146, 398, 146, 'k', 2) +
            h.box(402, 120, 74, 52, '÷ 2') +
            h.arrow(480, 146, 510, 146, 'k', 2) +
            h.box(514, 120, 56, 52, '20', { border: p.accent, color: p.accent }) +
            h.arrow(512, 232, 132, 232, 'a', 2.4) +
            h.pill(322, 268, 'Undo backward: ×2 (40) → +6 (46) → ÷2 (23)', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
          ),
          takeaway: String.raw`Whatever you do to one side, do to the **entire** other side—especially when multiplying or dividing fractions.`
        },
        {
          tag: 'Formula',
          title: 'Quadratic Formula & Discriminant',
          body: String.raw`Every parabola $ax^2 + bx + c = 0$ crosses the $x$-axis at its **roots**. The discriminant $\Delta = b^2 - 4ac$ inside the square root tells you immediately how many real crossings exist.`,
          formula: String.raw`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a},\qquad \Delta = b^2 - 4ac`,
          visual: (p, h) => {
            const sx = x => 300 + x * 62, sy = y => 260 - y * 36;
            return h.wrap(
              h.axes(300, 260, 80, 520, 45, 355, 'x', 'y') +
              h.curve(x => [x, x * x - 2.2], -2.5, 2.5, 50, sx, sy, p.sage, 2.8) +
              h.curve(x => [x, x * x], -2.3, 2.3, 50, sx, sy, p.ochre, 2.4, true) +
              h.curve(x => [x, x * x + 1.8], -2.0, 2.0, 50, sx, sy, p.accent, 2.4, true) +
              h.pill(160, 85, 'Δ > 0: 2 real roots', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
              h.pill(440, 85, 'Δ < 0: complex roots', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
              h.pill(300, 342, 'Δ = 0: 1 repeated root (touches axis)', { fill: p.surface, border: p.ochre, color: p.ochre, size: 11.5 })
            );
          },
          table: {
            headers: ['Discriminant $\\Delta$', 'Root Type', 'Graph Behavior'],
            rows: [
              ['$\\Delta > 0$', '2 distinct real roots', 'Crosses $x$-axis twice'],
              ['$\\Delta = 0$', '1 repeated real root', 'Vertex touches $x$-axis'],
              ['$\\Delta < 0$', '2 complex conjugates', 'Never touches $x$-axis']
            ]
          }
        },
        {
          tag: 'Shortcut',
          title: 'Vieta’s Sum & Product of Roots',
          body: String.raw`When a question asks for the **sum** or **product** of roots, never waste time factoring. Read $a$, $b$, and $c$ directly from $ax^2 + bx + c = 0$.`,
          formula: String.raw`r_1 + r_2 = -\frac{b}{a},\qquad r_1 \cdot r_2 = \frac{c}{a}`,
          example: {
            prompt: String.raw`Find the sum and product of the roots of $2x^2 - 11x + 15 = 0$.`,
            given: 'a = 2, b = −11, c = 15',
            work: String.raw`r_1 + r_2 = -\frac{-11}{2} = 5.5,\qquad r_1 r_2 = \frac{15}{2} = 7.5`,
            answer: 'Sum = 5.5, Product = 7.5'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 50, 'Read Directly From Standard Form', p.stroke, 15) +
            h.box(95, 115, 115, 72, 'a = 2', { sub: 'x² coeff' }) +
            h.box(242, 115, 115, 72, 'b = −11', { sub: 'x coeff', border: p.accent, color: p.accent }) +
            h.box(390, 115, 115, 72, 'c = 15', { sub: 'constant', border: p.sage, color: p.sage }) +
            h.pill(195, 270, 'Sum = −b/a = 5.5', { fill: p.surface, border: p.accent, color: p.accent }) +
            h.pill(405, 270, 'Product = c/a = 7.5', { fill: p.surface, border: p.sage, color: p.sage })
          ),
          takeaway: String.raw`Always move all terms to one side ($= 0$) before reading $a$, $b$, and $c$, and watch the **minus sign** in $-b/a$.`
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
      subtitle: 'Turn messy word problems into clean tables, timelines, and one-line equations.',
      estMin: 5,
      formulaTopics: ['algebra'],
      problemTopics: ['Algebra'],
      cards: [
        {
          tag: 'Blueprint 1',
          title: 'Age Problems: Anchor Everything to Today',
          body: String.raw`Always define variables ($F$, $S$) as **present ages**. Moving $k$ years into the past or future shifts **every person** by the exact same $\pm k$.`,
          formula: String.raw`\text{Past }(-k):\; F - k,\; S - k \qquad|\qquad \text{Future }(+k):\; F + k,\; S + k`,
          example: {
            prompt: String.raw`5 yrs ago $F = 3S$; in 10 yrs $F = 2S$. Find $S$ today.`,
            given: 'F − 5 = 3(S − 5) and F + 10 = 2(S + 10)',
            work: String.raw`3S - 10 = 2S + 10 \implies S = 20\text{ yrs old}`,
            answer: 'S = 20 today (F = 50)'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Same Shift Applies to Everyone', p.stroke, 15) +
            h.numberLine(
              [
                { frac: 0.12, label: '−5 yrs', dot: true, above: 'F−5, S−5' },
                { frac: 0.45, label: 'Today', dot: true, highlight: true, above: 'F, S' },
                { frac: 0.84, label: '+10 yrs', dot: true, above: 'F+10, S+10' }
              ],
              { y: 215, spans: [{ from: 0.12, to: 0.84, color: p.sage, label: '15-year total span' }] }
            )
          ),
          takeaway: String.raw`Re-read the last sentence—exams love asking for age **in 15 years**, not today.`
        },
        {
          tag: 'Blueprint 2',
          title: 'Motion & Overtaking: Relative Speed',
          body: String.raw`For catching up on the same road, subtract speeds ($v_{\text{rel}} = v_{\text{fast}} - v_{\text{slow}}$). For two objects heading toward each other, **add** speeds.`,
          formula: String.raw`t_{\text{catch-up}} = \frac{\text{Head Start}}{v_{\text{fast}} - v_{\text{slow}}},\qquad d = v \cdot t`,
          example: {
            prompt: String.raw`Car 2 ($70\text{ kph}$) chases Car 1 ($60\text{ kph}$) starting $60\text{ km}$ behind.`,
            given: 'Gap = 60 km, v_rel = 70 − 60 = 10 kph',
            work: String.raw`t = \frac{60}{10} = 6\text{ hr} \implies d_2 = 70(6) = 420\text{ km}`,
            answer: '420 km'
          },
          visual: (p, h) => {
            const sx = t => 100 + t * 64, sy = d => 330 - (d / 460) * 235;
            return h.wrap(
              h.txt(300, 34, 'Overtaking Intersection on d-t Graph', p.stroke, 14.5) +
              h.axes(100, 330, 80, 525, 55, 355, 't (hr)', 'd (km)') +
              `<line x1="${sx(0)}" y1="${sy(60)}" x2="${sx(6)}" y2="${sy(420)}" stroke="${p.sage}" stroke-width="2.6"/>` +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(6)}" y2="${sy(420)}" stroke="${p.accent}" stroke-width="2.8"/>` +
              h.dot(sx(6), sy(420), p.stroke, 6) +
              h.pill(sx(6) - 85, sy(420) - 6, 'Meet: t = 6 hr, 420 km', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
            );
          }
        },
        {
          tag: 'Blueprint 3',
          title: 'Clock Hands: The 11/12 Minute-Mark Rule',
          body: String.raw`Measure around the clock in **60 minute-marks**. Every minute, the minute hand moves $1$ mark while the hour hand moves $\frac{1}{12}$ mark—so the minute hand gains $\frac{11}{12}$ mark per minute.`,
          formula: String.raw`\frac{11}{12}x = \text{Initial Hour Marks} + \text{Target Separation}`,
          example: {
            prompt: String.raw`When between 3:00 and 4:00 are the hands opposite ($180^\circ = 30$ marks)?`,
            given: 'At 3:00 hour hand is at 15 marks; opposite = +30 marks',
            work: String.raw`\frac{11}{12}x = 15 + 30 = 45 \implies x = \frac{540}{11} = 49.09\text{ min}`,
            answer: '3:49.09'
          },
          table: {
            caption: 'Target Separations in Minute-Marks',
            headers: ['Clock Condition', 'Angle', 'Marks'],
            rows: [
              ['Together / Coincide', '$0^\\circ$', '0 marks'],
              ['Perpendicular (Right Angle)', '$90^\\circ$', '$\\pm 15$ marks'],
              ['Opposite (Straight Line)', '$180^\\circ$', '$\\pm 30$ marks']
            ],
            highlightRow: 2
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
      subtitle: 'Spot adding vs. multiplying sequences and compute any term or sum in seconds.',
      estMin: 4,
      formulaTopics: ['progressions'],
      problemTopics: ['Algebra'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Adding (AP) vs. Multiplying (GP)',
          body: String.raw`Check consecutive terms: if the **difference** $d = a_2 - a_1$ is constant, it is an **Arithmetic Progression (AP)**. If the **ratio** $r = a_2 / a_1$ is constant, it is a **Geometric Progression (GP)**.`,
          formula: String.raw`\text{AP: } a_n = a_1 + (n-1)d \qquad|\qquad \text{GP: } a_n = a_1 r^{n-1}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Linear Growth (AP: +3) vs. Exponential Growth (GP: ×2)', p.stroke, 14) +
            h.barChart([
              { label: 'AP n=1', value: 2, display: '2' },
              { label: 'AP n=2', value: 5, display: '5' },
              { label: 'AP n=3', value: 8, display: '8' },
              { label: 'GP n=1', value: 2, display: '2', highlight: true },
              { label: 'GP n=2', value: 4, display: '4', highlight: true },
              { label: 'GP n=3', value: 8, display: '8', highlight: true },
              { label: 'GP n=4', value: 16, display: '16', highlight: true }
            ], { max: 19, y: 330, h: 225 })
          ),
          takeaway: String.raw`Both formulas use $(n - 1)$ steps because term $1$ is already your starting point.`
        },
        {
          tag: 'Formula',
          title: 'Sum Formulas & Infinite GP',
          body: String.raw`An AP sum is simply **count × average of first and last terms**. A GP with $|r| < 1$ shrinks forever toward a finite total $S_\infty = \frac{a_1}{1 - r}$.`,
          formula: String.raw`S_{\text{AP}} = \frac{n}{2}(a_1 + a_n),\qquad S_{\infty} = \frac{a_1}{1 - r}\;\;(|r| < 1)`,
          example: {
            prompt: String.raw`Find the $n$-th term of $5, 0, -5, -10, \dots$`,
            given: 'a₁ = 5, constant step d = −5',
            work: String.raw`a_n = 5 + (n - 1)(-5) = 10 - 5n`,
            answer: '10 − 5n'
          },
          table: {
            headers: ['Sequence', '$n$-th Term', 'Sum of $n$ Terms'],
            rows: [
              ['AP (constant $+d$)', '$a_1 + (n-1)d$', '$\\frac{n}{2}(a_1 + a_n)$'],
              ['GP (constant $\\times r$)', '$a_1 r^{n-1}$', '$a_1\\frac{1 - r^n}{1 - r}$'],
              ['Infinite GP ($|r|<1$)', 'Shrinks to $0$', '$\\frac{a_1}{1 - r}$']
            ]
          }
        },
        {
          tag: 'Application',
          title: 'Percent Steps Are Always Geometric (GP)',
          body: String.raw`Whenever salaries, prices, or populations grow by a fixed percentage $p\%$ per level, each step multiplies by $r = (1 + p)$. Going $k$ levels apart multiplies by $(1 + p)^k$.`,
          formula: String.raw`S_{\text{high}} = S_{\text{low}}(1 + p)^k \;\Longleftrightarrow\; S_{\text{low}} = S_{\text{high}}(1 + p)^{-k}`,
          example: {
            prompt: String.raw`Each job level is $5\%$ higher. Moving from Level 5 down to Level 2 cuts salary by P3,000. Find Level 5 salary.`,
            given: 'k = 5 − 2 = 3 steps, r = 1.05',
            work: String.raw`S_5(1 - 1.05^{-3}) = 3000 \implies S_5 = \frac{3000}{0.13616} = \text{P}22,032.50`,
            answer: 'P22,032.50 / mo'
          },
          visual: (p, h) => h.wrap(
            h.txt(300, 36, '3 Geometric Steps (+5% Each): 1.05³ = 1.1576', p.stroke, 14) +
            h.barChart([
              { label: 'Lvl 2', value: 100, display: '1.000', highlight: true },
              { label: 'Lvl 3', value: 105, display: '1.050' },
              { label: 'Lvl 4', value: 110.25, display: '1.103' },
              { label: 'Lvl 5', value: 115.76, display: '1.158', highlight: true }
            ], { max: 132, y: 330, h: 220 })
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
      subtitle: 'Pick the right triangle formula immediately based on what sides or angles you know.',
      estMin: 5,
      formulaTopics: ['triangles'],
      problemTopics: ['Geometry', 'Trigonometry'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Right Triangles & Equilateral Shortcuts',
          body: String.raw`Any right triangle obeys $c^2 = a^2 + b^2$ with area $\frac{1}{2}ab$. Memorize the two special triangles: **45°-45°-90°** ($x, x, x\sqrt{2}$) and **equilateral** ($A = \frac{\sqrt{3}}{4}s^2$).`,
          formula: String.raw`c = \sqrt{a^2 + b^2},\qquad A_{\text{equil}} = \frac{\sqrt{3}}{4}s^2`,
          example: {
            prompt: String.raw`Find the hypotenuse of a right triangle with legs $7\text{ m}$ and $14\text{ m}$.`,
            given: 'a = 7 m, b = 14 m',
            work: String.raw`c = \sqrt{7^2 + 14^2} = \sqrt{245} = 15.652\text{ m}`,
            answer: '15.652 m'
          },
          visual: (p, h) => h.wrap(
            `<polygon points="105,310 315,310 105,155" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
            h.rightAngle(105, 310, 1, 0, 0, -1, 14, p.stroke) +
            h.mono(90, 235, 'a', p.accent, 15, 'end') + h.mono(210, 336, 'b', p.accent, 15) + h.mono(222, 222, 'c', p.sage, 15, 'start') +
            `<polygon points="365,310 515,310 440,180" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4" stroke-linejoin="round"/>` +
            h.mono(440, 336, 's', p.sage, 15) + h.mono(440, 265, '60°', p.sage, 13) +
            h.pill(210, 74, 'Right: c² = a² + b²', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
            h.pill(440, 74, 'Equil: A = (√3/4)s²', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
          )
        },
        {
          tag: 'Formula',
          title: 'Heron’s Area, Inradius & Exradius',
          body: String.raw`Know all 3 sides ($a, b, c$) with no angles? Start with semi-perimeter $s = \frac{a+b+c}{2}$. Once you have area $A$, you instantly get both the **inscribed** circle ($r$) and **escribed** circle ($r_b$).`,
          formula: String.raw`A = \sqrt{s(s-a)(s-b)(s-c)},\qquad r = \frac{A}{s},\qquad r_b = \frac{A}{s - b}`,
          example: {
            prompt: String.raw`Sides $a = 30$, $b = 35$, $c = 40$. Find exradius $r_b$ tangent to side $b = 35$.`,
            given: 's = 52.5, A = 508.33',
            work: String.raw`r_b = \frac{508.33}{52.5 - 35} = \frac{508.33}{17.5} = 29.05\text{ cm}`,
            answer: '29.05 cm (C = 182.51 cm)'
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
          tag: 'Decision Guide',
          title: 'Law of Sines vs. Law of Cosines',
          body: String.raw`Look for an **opposite pair** (a known side and the angle directly across from it). Have one? Use **Law of Sines**. No opposite pair (SAS or SSS)? Start with **Law of Cosines**.`,
          formula: String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = 2R \qquad|\qquad c^2 = a^2 + b^2 - 2ab\cos C`,
          table: {
            caption: 'Which Oblique Triangle Law to Pick First?',
            headers: ['Given Info', 'First Law to Use', 'Why'],
            rows: [
              ['AAS / ASA / SSA', 'Law of Sines', 'You already have an opposite side-angle pair'],
              ['SAS (2 sides + included $\\angle$)', 'Law of Cosines', 'Solves the missing opposite side directly'],
              ['SSS (all 3 sides)', 'Law of Cosines', 'Finds the largest angle safely (handles $>90^\\circ$)']
            ],
            highlightRow: 2
          },
          takeaway: String.raw`Never use Law of Sines to find the **largest angle** first—$\sin^{-1}$ can never output an obtuse angle ($> 90^\circ$).`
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
      subtitle: 'Master radian arcs, tangent-chord right triangles, and polygon angle splits.',
      estMin: 4,
      formulaTopics: ['circles', 'polygons'],
      problemTopics: ['Geometry'],
      cards: [
        {
          tag: 'Core Idea',
          title: 'Arcs & Sectors: Always Convert θ to Radians',
          body: String.raw`One radian is the angle where arc length equals radius $r$. That makes arc length $s = r\theta$ and sector area $A = \frac{1}{2}r^2\theta$ effortless—as long as $\theta$ is in **radians**.`,
          formula: String.raw`s = r\theta,\qquad A_{\text{sector}} = \frac{1}{2}r^2\theta,\qquad \theta_{\text{rad}} = \theta^\circ \cdot \frac{\pi}{180^\circ}`,
          example: {
            prompt: String.raw`Two cities $270\text{ km}$ apart lie on a meridian ($R = 4,230\text{ km}$). Find central angle $\theta$.`,
            given: 's = 270 km, R = 4,230 km',
            work: String.raw`\theta = \frac{s}{R} = \frac{270}{4230} = \frac{3}{47}\text{ rad}`,
            answer: '3/47 rad'
          },
          visual: (p, h) => {
            const cx = 290, cy = 245, R = 135;
            const a = 62 * Math.PI / 180;
            const x2 = cx + R * Math.cos(a), y2 = cy - R * Math.sin(a);
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
              `<path d="M ${cx},${cy} L ${cx + R},${cy} A ${R},${R} 0 0 0 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              `<path d="M ${cx + R},${cy} A ${R},${R} 0 0 0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="3.6"/>` +
              h.mono(cx + 64, cy + 20, 'r', p.stroke, 14) +
              h.mono(cx + 38, cy - 18, 'θ (rad)', p.sage, 13) +
              h.mono(cx + 128, cy - 82, 's = rθ', p.accent, 14, 'start')
            );
          }
        },
        {
          tag: 'Pattern',
          title: 'Two Killer Circle-Chord Tricks',
          body: String.raw`1) A chord tangent to an inner concentric circle forms a **right triangle** with legs $r$ and $L/2$ and hypotenuse $R$. 2) Any two intersecting chords split so the products of their segments are equal: $a \cdot b = c \cdot d$.`,
          formula: String.raw`R^2 = r^2 + \left(\frac{L}{2}\right)^2 \qquad|\qquad a \cdot b = c \cdot d`,
          example: {
            prompt: String.raw`A $25\text{ cm}$ chord is tangent to an inner circle of radius $10\text{ cm}$. Find outer radius $R$.`,
            given: 'r = 10 cm, half-chord = 12.5 cm',
            work: String.raw`R = \sqrt{10^2 + 12.5^2} = \sqrt{256.25} \approx 16\text{ cm}`,
            answer: '16 cm'
          },
          visual: (p, h) => {
            const cx = 300, cy = 205, R = 132, r = 80;
            const half = Math.sqrt(R * R - r * r);
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="2"/>` +
              `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.grid}" stroke-width="1.8"/>` +
              `<line x1="${(cx - half).toFixed(1)}" y1="${cy - r}" x2="${(cx + half).toFixed(1)}" y2="${cy - r}" stroke="${p.accent}" stroke-width="2.6"/>` +
              `<polygon points="${cx},${cy} ${cx},${cy - r} ${(cx + half).toFixed(1)},${cy - r}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.rightAngle(cx, cy - r, 1, 0, 0, 1, 13, p.sage) +
              h.mono(cx - 12, cy - r / 2, 'r', p.stroke, 14, 'end') +
              h.mono(cx + half / 2, cy - r - 12, 'L/2', p.accent, 13.5) +
              h.mono(cx + half / 2 + 18, cy - r / 2 + 12, 'R', p.sage, 14, 'start')
            );
          },
          takeaway: String.raw`The intersecting-chords rule $a^2 = h(D - h)$ also solves spherical cap & brine tank problems in one line!`
        },
        {
          tag: 'Formula',
          title: 'Polygon Interior Angles = (n − 2) Triangles',
          body: String.raw`Drawing diagonals from one vertex splits any $n$-sided polygon into $(n - 2)$ triangles of $180^\circ$ each. For a **regular** polygon, divide equally by $n$.`,
          formula: String.raw`\text{Sum} = (n - 2)\cdot 180^\circ,\qquad \theta_{\text{each}} = \frac{(n - 2)\cdot 180^\circ}{n}`,
          example: {
            prompt: String.raw`Find each interior angle of a regular pentagon ($n = 5$).`,
            given: 'n = 5 → 3 triangles',
            work: String.raw`\theta = \frac{(5 - 2)\cdot 180^\circ}{5} = \frac{540^\circ}{5} = 108^\circ`,
            answer: '108°'
          },
          visual: (p, h) => {
            const cx = 300, cy = 205, R = 122;
            const pts = Array.from({ length: 5 }, (_, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
              return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
            });
            return h.wrap(
              `<polygon points="${pts.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
              `<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${pts[2][0].toFixed(1)}" y2="${pts[2][1].toFixed(1)}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>` +
              `<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${pts[3][0].toFixed(1)}" y2="${pts[3][1].toFixed(1)}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>` +
              h.mono(300, 240, '180°', p.sage, 14) + h.mono(232, 198, '180°', p.sage, 13) + h.mono(368, 198, '180°', p.sage, 13) +
              h.pill(300, 360, '5 sides → 3 triangles → 540° ÷ 5 = 108°', { fill: p.surface, border: p.sage, color: p.sage })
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
      subtitle: 'Group every 3D volume formula into 3 easy families so you stop memorizing blind.',
      estMin: 5,
      formulaTopics: ['prisms-cylinders', 'pyramids-cones', 'spheres', 'solids-general'],
      problemTopics: ['Geometry'],
      cards: [
        {
          tag: 'Family 1',
          title: 'Uniform Extrusions vs. Pointed Solids (1 vs. 1/3)',
          body: String.raw`Every straight-walled solid (prism, cylinder, box) has volume **Base × Height** ($Bh$). Tapering that exact same base to a point (pyramid, cone) always cuts the volume to **$\frac{1}{3}Bh$**.`,
          formula: String.raw`V_{\text{prism/cyl}} = Bh \qquad|\qquad V_{\text{pyramid/cone}} = \frac{1}{3}Bh`,
          visual: (p, h) => h.wrap(
            h.txt(175, 48, 'Uniform Walls: V = Bh', p.sage, 14) +
            `<ellipse cx="175" cy="115" rx="68" ry="20" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            `<path d="M 107,115 V 280 A 68,20 0 0 0 243,280 V 115" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            h.mono(175, 325, 'Full Cylinder = πr²h', p.stroke, 12.5) +
            h.txt(425, 48, 'Tapered to Apex: V = (1/3)Bh', p.accent, 14) +
            `<path d="M 425,115 L 357,280 A 68,20 0 0 0 493,280 Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
            `<ellipse cx="425" cy="280" rx="68" ry="20" fill="none" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
            h.mono(425, 325, 'Cone = (1/3)πr²h', p.stroke, 12.5)
          ),
          takeaway: String.raw`When a solid is melted and recast (e.g., gold wedge → rectangular bar), **volume stays 100% conserved**: $V_{\text{before}} = V_{\text{after}}$.`
        },
        {
          tag: 'Family 2',
          title: 'Spheres, Wedges, Lunes & Zones',
          body: String.raw`A wedge or lune of angle $\theta$ is just the fraction $\frac{\theta}{360^\circ}$ of a full sphere. And any spherical zone/cap of thickness $h$ has curved area $A = 2\pi Rh$ (Archimedes’ hat-box rule).`,
          formula: String.raw`V_{\text{wedge}} = \frac{\theta^\circ}{360^\circ}\!\left(\frac{4}{3}\pi R^3\right),\qquad A_{\text{zone}} = 2\pi Rh`,
          example: {
            prompt: String.raw`Find the curved area of a brine zone $h = 15\text{ in}$ deep inside a sphere of radius $R = 20.833\text{ in}$.`,
            given: 'R = 20.833 in, h = 15 in',
            work: String.raw`A = 2\pi(20.833)(15) = 1,963.46\text{ in}^2`,
            answer: '1,963.46 in²'
          },
          table: {
            caption: 'Sphere Family Quick Reference',
            headers: ['Solid / Surface', 'Formula'],
            rows: [
              ['Full Sphere Volume / SA', '$\\frac{4}{3}\\pi R^3$ / $4\\pi R^2$'],
              ['Wedge ($\\theta^\\circ$) / Lune', 'Multiply full sphere by $\\theta / 360^\\circ$'],
              ['Spherical Zone Curved Area', '$2\\pi R h$ (depends only on $R$ and $h$!)']
            ],
            highlightRow: 2
          }
        },
        {
          tag: 'Family 3',
          title: 'Pappus-Guldinus Theorem (Revolved Shapes)',
          body: String.raw`To revolve any flat polygon or composite area $A$ around an external axis, skip multi-part integrals: multiply **area $A$** by the circular distance **$2\pi\bar{r}$** traveled by its centroid.`,
          formula: String.raw`V = 2\pi\bar{r}A = 2\pi\sum(A_i \bar{r}_i)`,
          example: {
            prompt: String.raw`A composite pentagon splits into a trapezoid ($A_1 = 6$, $\bar{y}_1 = 10/9$) and triangle ($A_2 = 4$, $\bar{y}_2 = 8/3$) revolved about the $x$-axis.`,
            given: 'Σ(Aᵢȳᵢ) = 6(10/9) + 4(8/3) = 52/3',
            work: String.raw`V = 2\pi\left(\frac{52}{3}\right) = \frac{104\pi}{3} \approx 109`,
            answer: '109 cubic units'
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
          takeaway: String.raw`The axis of revolution must **never cross through the interior** of the generating area $A$.`
        }
      ]
    }
  ]);
}