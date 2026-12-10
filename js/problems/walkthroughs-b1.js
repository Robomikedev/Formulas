// Visual Step-by-Step Walkthroughs — Batch 1 (rs1-001 to rs1-025)
if (window.ProblemWalkthroughs) {
  window.ProblemWalkthroughs.register({
    // ==================== [1] rs1-001: RMS ====================
    'rs1-001': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Four Given Values', p.stroke, 15) +
        h.barChart([
          { label: 'x₁', value: 9, display: '9' },
          { label: 'x₂', value: 11, display: '11' },
          { label: 'x₃', value: 23, display: '23' },
          { label: 'x₄', value: 35, display: '35' }
        ], { max: 40, y: 335, h: 235 })
      ),
      steps: [
        {
          title: 'Square Each Number',
          explain: 'RMS works backwards from its name: first square every number, then average, then take the square root.',
          latex: String.raw`9^2=81,\quad 11^2=121,\quad 23^2=529,\quad 35^2=1225`,
          table: {
            caption: 'Step 1 — Squares of the 4 Values',
            headers: ['Item', 'Value ($x$)', 'Squared ($x^2$)'],
            rows: [
              ['1st', '9', '81'],
              ['2nd', '11', '121'],
              ['3rd', '23', '529'],
              ['4th', '35', '1,225'],
              ['Sum', '—', '1,956']
            ],
            highlightRow: 4
          }
        },
        {
          title: 'Find the Mean of the Squares',
          explain: 'Divide the sum of squares ($1,956$) by how many numbers there are ($n = 4$).',
          latex: String.raw`\text{Mean of Squares} = \frac{1956}{4} = 489`,
          visual: (p, h) => {
            const meanY = (335 - (489 / 1350) * 235).toFixed(1);
            return h.wrap(
              h.txt(300, 36, 'Squared Values & Their Mean', p.stroke, 15) +
              h.barChart([
                { label: '9²', value: 81, display: '81' },
                { label: '11²', value: 121, display: '121' },
                { label: '23²', value: 529, display: '529' },
                { label: '35²', value: 1225, display: '1,225', highlight: true }
              ], { max: 1350, y: 335, h: 235 }) +
              `<line x1="70" y1="${meanY}" x2="530" y2="${meanY}" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="7 5"/>` +
              h.pill(175, Number(meanY) - 18, 'Mean = 489', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Take the Square Root',
          explain: 'Take the square root of $489$ to bring the result back to the original units.',
          latex: String.raw`\text{RMS} = \sqrt{489} \approx 22.11`,
          visual: (p, h) => {
            const rmsY = (335 - (22.11 / 40) * 235).toFixed(1);
            return h.wrap(
              h.txt(300, 36, 'RMS Level vs. Original Data', p.stroke, 15) +
              h.barChart([
                { label: 'x₁', value: 9, display: '9' },
                { label: 'x₂', value: 11, display: '11' },
                { label: 'x₃', value: 23, display: '23' },
                { label: 'x₄', value: 35, display: '35' }
              ], { max: 40, y: 335, h: 235 }) +
              `<line x1="70" y1="${rmsY}" x2="530" y2="${rmsY}" stroke="${p.accent}" stroke-width="2.5" stroke-dasharray="7 5"/>` +
              h.pill(165, Number(rmsY) - 18, 'RMS = 22.11', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        }
      ]
    },

    // ==================== [2] rs1-002: Definite Integral ====================
    'rs1-002': {
      bare: (p, h) => {
        const sx = x => 210 + x * 135;
        const sy = y => 315 - y * 6.0;
        const f = x => x ** 3 + x ** 5 + Math.sin(x);
        return h.wrap(
          h.axes(210, 315, 55, 535, 35, 365, 'x', 'y') +
          `<line x1="${sx(-1)}" y1="55" x2="${sx(-1)}" y2="345" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
          `<line x1="${sx(2)}" y1="55" x2="${sx(2)}" y2="345" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
          h.curve(x => [x, f(x)], -1, 2, 70, sx, sy, p.accent, 2.8) +
          h.mono(sx(-1), 358, 'x = -1', p.muted, 12) +
          h.mono(sx(2), 358, 'x = 2', p.muted, 12) +
          h.pill(350, 56, 'y = x^3 + x^5 + sin(x)', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Integrate Term by Term',
          explain: 'Use the power rule $\\int x^n dx = \\frac{x^{n+1}}{n+1}$ and $\\int \\sin x\\,dx = -\\cos x$.',
          latex: String.raw`F(x) = \frac{x^4}{4} + \frac{x^6}{6} - \cos x`,
          table: {
            caption: 'Antiderivative of Each Term',
            headers: ['Original Term', 'Rule Used', 'Antiderivative'],
            rows: [
              ['$x^3$', 'Power rule ($n=3$)', '$\\frac{x^4}{4}$'],
              ['$x^5$', 'Power rule ($n=5$)', '$\\frac{x^6}{6}$'],
              ['$\\sin x$', 'Trig integral', '$-\\cos x$']
            ]
          }
        },
        {
          title: 'Evaluate Upper & Lower Limits',
          explain: 'Always keep your calculator in **Radian** mode for calculus trig functions.',
          latex: String.raw`F(2) = 4 + \frac{32}{3} - \cos(2) \approx 15.0828,\quad F(-1) = \frac{1}{4} + \frac{1}{6} - \cos(-1) \approx -0.1236`,
          table: {
            caption: 'Evaluating at Bounds (Radians)',
            headers: ['Bound', '$x^4/4$', '$x^6/6$', '$-\\cos x$', 'Total $F(x)$'],
            rows: [
              ['Upper ($x=2$)', '4.0000', '10.6667', '+0.4161', '15.0828'],
              ['Lower ($x=-1$)', '0.2500', '0.1667', '−0.5403', '−0.1236']
            ],
            highlightCol: 4
          }
        },
        {
          title: 'Subtract Lower from Upper',
          explain: 'Subtracting a negative adds the signed pieces together to give the net area.',
          latex: String.raw`\int_{-1}^{2} (x^3+x^5+\sin x)\,dx = 15.0828 - (-0.1236) \approx 15.21`,
          visual: (p, h) => {
            const sx = x => 210 + x * 135;
            const sy = y => 315 - y * 6.0;
            const f = x => x ** 3 + x ** 5 + Math.sin(x);
            return h.wrap(
              h.shadedArea(x => [x, f(x)], x => [x, 0], 0, 2, 50, sx, sy, `url(#${h.hid})`) +
              h.shadedArea(x => [x, 0], x => [x, f(x)], -1, 0, 25, sx, sy, `url(#${h.hidSage})`) +
              h.axes(210, 315, 55, 535, 35, 365, 'x', 'y') +
              h.curve(x => [x, f(x)], -1, 2, 70, sx, sy, p.accent, 2.8) +
              h.mono(sx(-1), 358, '-1', p.muted, 12) +
              h.mono(sx(2), 358, '2', p.muted, 12) +
              h.pill(360, 145, 'Net Area = 15.21', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [3] rs1-003: Think of a Number ====================
    'rs1-003': {
      bare: (p, h) => h.wrap(
        h.txt(300, 48, 'Forward Operations Flowchart', p.stroke, 15) +
        h.box(38, 150, 74, 52, 'x = ?', { border: p.accent, color: p.accent }) +
        h.arrow(114, 176, 152, 176, 'k', 2) +
        h.box(156, 150, 78, 52, 'Double', { sub: '× 2' }) +
        h.arrow(236, 176, 274, 176, 'k', 2) +
        h.box(278, 150, 82, 52, 'Subtract', { sub: '− 6' }) +
        h.arrow(362, 176, 400, 176, 'k', 2) +
        h.box(404, 150, 74, 52, 'Divide', { sub: '÷ 2' }) +
        h.arrow(480, 176, 514, 176, 'k', 2) +
        h.box(518, 150, 56, 52, '20', { border: p.sage, color: p.sage })
      ),
      steps: [
        {
          title: 'Undo "Divide by 2"',
          explain: 'Work backwards from $20$. The opposite of dividing by $2$ is multiplying by $2$.',
          latex: String.raw`\frac{2x - 6}{2} = 20 \implies 2x - 6 = 20 \times 2 = 40`,
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Undo Last Step: ÷ 2 becomes × 2', p.stroke, 15) +
            h.box(38, 120, 74, 52, 'x = ?') +
            h.arrow(114, 146, 152, 146, 'k', 2) +
            h.box(156, 120, 78, 52, '× 2') +
            h.arrow(236, 146, 274, 146, 'k', 2) +
            h.box(278, 120, 82, 52, '− 6') +
            h.arrow(362, 146, 400, 146, 'k', 2) +
            h.box(404, 120, 74, 52, '÷ 2', { border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.arrow(480, 146, 514, 146, 'k', 2) +
            h.box(518, 120, 56, 52, '20', { border: p.sage, color: p.sage }) +
            h.arrow(540, 235, 385, 235, 'a', 2.4) +
            h.pill(462, 265, '20 × 2 = 40', { fill: p.surface, border: p.accent, color: p.accent })
          )
        },
        {
          title: 'Undo "Subtract 6"',
          explain: 'The opposite of subtracting $6$ is adding $6$ to $40$.',
          latex: String.raw`2x - 6 = 40 \implies 2x = 40 + 6 = 46`,
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Undo Middle Step: − 6 becomes + 6', p.stroke, 15) +
            h.box(38, 120, 74, 52, 'x = ?') +
            h.arrow(114, 146, 152, 146, 'k', 2) +
            h.box(156, 120, 78, 52, '× 2') +
            h.arrow(236, 146, 274, 146, 'k', 2) +
            h.box(278, 120, 82, 52, '− 6', { border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.arrow(362, 146, 400, 146, 'k', 2) +
            h.box(404, 120, 74, 52, '40', { border: p.sage, color: p.sage }) +
            h.arrow(410, 235, 255, 235, 'a', 2.4) +
            h.pill(332, 265, '40 + 6 = 46', { fill: p.surface, border: p.accent, color: p.accent })
          )
        },
        {
          title: 'Undo "Double"',
          explain: 'Finally, divide $46$ by $2$ to recover the original number.',
          latex: String.raw`2x = 46 \implies x = \frac{46}{2} = 23`,
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Undo First Step: × 2 becomes ÷ 2', p.stroke, 15) +
            h.box(38, 120, 74, 52, 'x = 23', { border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.arrow(114, 146, 152, 146, 's', 2) +
            h.box(156, 120, 78, 52, '× 2', { border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.arrow(236, 146, 274, 146, 'k', 2) +
            h.box(278, 120, 82, 52, '46') +
            h.arrow(285, 235, 105, 235, 's', 2.4) +
            h.pill(195, 265, '46 ÷ 2 = 23', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [4] rs1-004: Monthly Loan Amortization ====================
    'rs1-004': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Loan Repayment Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, '0'], [0.2, '1'], [0.4, '2'], [0.6, '...'], [0.8, '119'], [1, '120 mo']],
          arrows: [
            { frac: 0, dir: 'up', len: 95, label: 'P50,000', color: 's' },
            { frac: 0.2, dir: 'down', len: 62, label: 'A?', color: 'a' },
            { frac: 0.4, dir: 'down', len: 62, color: 'a' },
            { frac: 0.8, dir: 'down', len: 62, color: 'a' },
            { frac: 1, dir: 'down', len: 62, label: 'A?', color: 'a' }
          ],
          note: '6% compounded annually · 10 years (monthly payments)'
        })
      ),
      steps: [
        {
          title: 'Match Interest Rate to Monthly Payments',
          explain: 'Interest is compounded **annually**, but payments are **monthly**. Convert $6\\%$ per year to the equivalent monthly rate $i_m$.',
          latex: String.raw`(1 + i_m)^{12} = 1.06 \implies i_m = (1.06)^{1/12} - 1 \approx 0.00486755`,
          table: {
            caption: 'Matching Time Units to Months',
            headers: ['Parameter', 'Given (Annual)', 'Converted (Monthly)'],
            rows: [
              ['Loan ($P$)', 'P50,000', 'P50,000'],
              ['Periods ($n$)', '10 years', '$10 \\times 12 = 120$ months'],
              ['Interest ($i$)', '6% / year', '$i_m = 0.4868\\%$ / month']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Set Up the Ordinary Annuity Formula',
          explain: 'Use the present-worth annuity formula solved for the equal monthly payment $A$.',
          latex: String.raw`A = P \cdot \frac{i_m}{1 - (1 + i_m)^{-n}} = 50000 \cdot \frac{0.00486755}{1 - (1.06)^{-10}}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, '120 Equal Monthly Payments at i_m = 0.4868%', p.stroke, 15) +
            h.cashFlow({
              ticks: [[0, '0'], [0.25, '1'], [0.5, '60'], [0.75, '119'], [1, '120']],
              arrows: [
                { frac: 0, dir: 'up', len: 95, label: 'P50,000', color: 's' },
                { frac: 0.25, dir: 'down', len: 64, label: 'A', color: 'a' },
                { frac: 0.5, dir: 'down', len: 64, label: 'A', color: 'a' },
                { frac: 0.75, dir: 'down', len: 64, label: 'A', color: 'a' },
                { frac: 1, dir: 'down', len: 64, label: 'A', color: 'a' }
              ],
              note: 'Note: (1 + i_m)^(-120) simplifies cleanly to (1.06)^(-10)'
            })
          )
        },
        {
          title: 'Compute Monthly Payment',
          explain: 'Evaluate the fraction to get the required monthly amortization.',
          latex: String.raw`A = 50000 \cdot \frac{0.00486755}{0.441605} \approx \text{P}551.10`,
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Monthly Amortization Result', p.stroke, 15) +
            h.box(75, 130, 175, 86, 'Loan Amount', { sub: 'P50,000.00', border: p.stroke }) +
            h.arrow(265, 173, 335, 173, 'a', 2.4) +
            h.box(345, 130, 185, 86, 'P551.10 / mo', { sub: 'for 120 months', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.pill(300, 290, 'Total Paid = 120 × P551.10 = P66,132', { fill: p.well, border: p.grid })
          )
        }
      ]
    },

    // ==================== [5] rs1-005: Sine Wave Amplitude + Frequency ====================
    'rs1-005': {
      bare: (p, h) => {
        const sx = x => 75 + (x / (2 * Math.PI)) * 455;
        const sy = y => 210 - y * 23;
        return h.wrap(
          h.axes(75, 210, 55, 545, 55, 365, 'x', 'y') +
          h.curve(x => [x, 5 * Math.sin(4 * x)], 0, 2 * Math.PI, 160, sx, sy, p.accent, 2.5) +
          h.mono(sx(Math.PI), 232, 'π', p.muted, 12) +
          h.mono(sx(2 * Math.PI), 232, '2π', p.muted, 12) +
          h.pill(300, 40, 'y = 5 sin(4x)', { fill: p.surface, border: p.stroke, color: p.stroke })
        );
      },
      steps: [
        {
          title: 'Read the Amplitude (A)',
          explain: 'In $y = A\\sin(Bx)$, the number in front ($A = 5$) is the wave height from center to peak.',
          latex: String.raw`y = \underbrace{5}_{A}\sin(4x) \implies A = 5`,
          visual: (p, h) => {
            const sx = x => 75 + (x / (2 * Math.PI)) * 455;
            const sy = y => 210 - y * 23;
            const xPeak = sx(Math.PI / 8);
            return h.wrap(
              h.axes(75, 210, 55, 545, 55, 365, 'x', 'y') +
              `<line x1="75" y1="${sy(5)}" x2="530" y2="${sy(5)}" stroke="${p.accent}" stroke-width="1.4" stroke-dasharray="5 5"/>` +
              h.curve(x => [x, 5 * Math.sin(4 * x)], 0, 2 * Math.PI, 160, sx, sy, p.stroke, 2.2) +
              h.dimLine(xPeak, sy(0), xPeak, sy(5), 'A = 5', { kind: 'a', ox: 46, oy: 0 }) +
              h.mono(62, sy(5) + 4, '5', p.accent, 12, 'end')
            );
          }
        },
        {
          title: 'Read the Frequency Factor (B)',
          explain: 'The coefficient inside the sine ($B = 4$) tells you how many complete waves fit in $2\\pi$.',
          latex: String.raw`y = 5\sin(\underbrace{4}_{B}x) \implies B = 4`,
          visual: (p, h) => {
            const sx = x => 75 + (x / (2 * Math.PI)) * 455;
            const sy = y => 210 - y * 23;
            let ticks = '';
            for (let k = 1; k <= 4; k++) {
              const xk = sx((k * Math.PI) / 2);
              const xm = sx(((k - 0.5) * Math.PI) / 2);
              ticks += `<line x1="${xk.toFixed(1)}" y1="75" x2="${xk.toFixed(1)}" y2="345" stroke="${p.grid}" stroke-width="1.4" stroke-dasharray="5 5"/>`;
              ticks += h.pill(xm, 355, `Wave ${k}`, { fill: p.surface, border: p.sage, color: p.sage, size: 11, h: 24 });
            }
            return h.wrap(
              ticks +
              h.axes(75, 210, 55, 545, 55, 365, 'x', 'y') +
              h.curve(x => [x, 5 * Math.sin(4 * x)], 0, 2 * Math.PI, 160, sx, sy, p.sage, 2.6) +
              h.pill(300, 42, '4 full cycles in 2π → B = 4', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Add Amplitude and Frequency',
          explain: 'Sum the two values directly: $5 + 4 = 9$.',
          latex: String.raw`\text{Sum} = A + B = 5 + 4 = 9`,
          table: {
            caption: 'Wave Parameter Summary',
            headers: ['Property', 'Symbol', 'Value'],
            rows: [
              ['Amplitude', '$A$', '5'],
              ['Frequency Factor', '$B$', '4'],
              ['Sum', '$A + B$', '9']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [6] rs1-006: Circle Diameter ====================
    'rs1-006': {
      bare: (p, h) => {
        const ox = 256, oy = 164, s = 18;
        const cx = ox + 3 * s, cy = oy + 2 * s, r = 6 * s;
        return h.wrap(
          h.axes(ox, oy, 85, 515, 35, 365, 'x', 'y') +
          `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.pill(300, 42, 'x^2 + y^2 - 6x + 4y - 23 = 0', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Complete the Square',
          explain: 'Group the $x$-terms and $y$-terms, take half of each linear coefficient, square it, and add to both sides.',
          latex: String.raw`(x^2 - 6x + 9) + (y^2 + 4y + 4) = 23 + 9 + 4 = 36`,
          table: {
            caption: 'Completing the Square',
            headers: ['Group', 'Half Coeff.', 'Square Added', 'Factored Form'],
            rows: [
              ['$x^2 - 6x$', '$-3$', '$+9$', '$(x - 3)^2$'],
              ['$y^2 + 4y$', '$+2$', '$+4$', '$(y + 2)^2$'],
              ['Right side', '—', '$23 + 9 + 4$', '$36 = 6^2$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Find Center and Radius',
          explain: 'Compare $(x-3)^2 + (y+2)^2 = 36$ with $(x-h)^2 + (y-k)^2 = r^2$ to read $r = \\sqrt{36} = 6$.',
          latex: String.raw`r^2 = 36 \implies r = 6\text{ units}`,
          visual: (p, h) => {
            const ox = 256, oy = 164, s = 18;
            const cx = ox + 3 * s, cy = oy + 2 * s, r = 6 * s;
            return h.wrap(
              h.axes(ox, oy, 85, 515, 35, 365, 'x', 'y') +
              `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${p.accent}" stroke-width="3"/>` +
              h.dot(cx, cy, p.accent, 5) +
              h.mono(cx + r / 2, cy - 12, 'r = 6', p.accent, 14) +
              h.mono(cx, cy + 20, '(3, -2)', p.stroke, 12.5)
            );
          }
        },
        {
          title: 'Double Radius to Get Diameter',
          explain: 'Watch out: the question asks for the **diameter**, not the radius!',
          latex: String.raw`d = 2r = 2(6) = 12\text{ units}`,
          visual: (p, h) => {
            const ox = 256, oy = 164, s = 18;
            const cx = ox + 3 * s, cy = oy + 2 * s, r = 6 * s;
            return h.wrap(
              h.axes(ox, oy, 85, 515, 35, 365, 'x', 'y') +
              `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              h.dimLine(cx - r, cy, cx + r, cy, 'd = 12', { kind: 's', oy: -16 }) +
              h.dot(cx, cy, p.sage, 4.5)
            );
          }
        }
      ]
    },

    // ==================== [7] rs1-007: Present Value Semi-Annual ====================
    'rs1-007': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Single Lump-Sum Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, 'Year 0'], [0.5, 'Year 4'], [1, 'Year 8']],
          arrows: [
            { frac: 0, dir: 'down', len: 70, label: 'P = ?', color: 'a', dashed: true },
            { frac: 1, dir: 'up', len: 100, label: 'P6,000', color: 's' }
          ],
          note: '12% compounded semi-annually for 8 years'
        })
      ),
      steps: [
        {
          title: 'Convert to Semi-Annual Periods',
          explain: 'Semi-annually means $m = 2$ periods per year: halve the interest rate and double the number of years.',
          latex: String.raw`i = \frac{12\%}{2} = 6\%,\qquad n = 8 \times 2 = 16\text{ periods}`,
          table: {
            caption: 'Semi-Annual Conversion ($m = 2$)',
            headers: ['Quantity', 'Annual Value', 'Semi-Annual Value'],
            rows: [
              ['Future Worth ($F$)', 'P6,000', 'P6,000'],
              ['Interest Rate ($i$)', '12% / yr', '$12\\% \\div 2 = 6\\%$'],
              ['Periods ($n$)', '8 years', '$8 \\times 2 = 16$']
            ],
            highlightCol: 2
          }
        },
        {
          title: 'Discount Back 16 Periods',
          explain: 'Pull $F = \\text{P}6,000$ backwards to today using $P = F(1+i)^{-n}$.',
          latex: String.raw`P = 6000(1 + 0.06)^{-16} = \frac{6000}{(1.06)^{16}}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Discounting 16 Semi-Annual Periods at 6%', p.stroke, 15) +
            h.cashFlow({
              ticks: [[0, 'n = 0'], [0.5, 'n = 8'], [1, 'n = 16']],
              arrows: [
                { frac: 0, dir: 'down', len: 65, label: 'P', color: 'a' },
                { frac: 1, dir: 'up', len: 100, label: 'P6,000', color: 's' }
              ],
              note: 'Discount factor: (1.06)^(-16) = 0.39365'
            }) +
            `<path d="M 510,160 Q 300,70 92,160" fill="none" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 5" marker-end="url(#wtArr-rs1-007-s2-a)"/>`
          )
        },
        {
          title: 'Final Present Value',
          explain: 'Multiply $\\text{P}6,000$ by the discount factor $0.39365$.',
          latex: String.raw`P = 6000(0.393646) = \text{P}2,361.88`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Present Value Result', p.stroke, 15) +
            h.barChart([
              { label: 'Today (P)', value: 2361.88, display: 'P2,361.88', highlight: true },
              { label: 'In 8 Yrs (F)', value: 6000, display: 'P6,000.00' }
            ], { max: 6800, y: 330, h: 220 })
          )
        }
      ]
    },

    // ==================== [8] rs1-008: ENGINEERING Permutations ====================
    'rs1-008': {
      bare: (p, h) => {
        const word = 'ENGINEERING'.split('');
        let tiles = '';
        word.forEach((ch, i) => {
          const x = 62 + i * 44;
          tiles += `<rect x="${x}" y="165" width="38" height="52" rx="7" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>` +
            h.mono(x + 19, 198, ch, p.stroke, 20);
        });
        return h.wrap(
          h.txt(300, 95, 'Arrange All 11 Letters', p.stroke, 16) +
          tiles +
          h.mono(300, 265, 'Total letters: n = 11', p.muted, 13)
        );
      },
      steps: [
        {
          title: 'Count Repeated Letters',
          explain: 'Swapping identical letters (like two E\'s) does not create a new word, so tally how many times each letter repeats.',
          latex: String.raw`n = 11:\quad \text{E}=3,\;\text{N}=3,\;\text{G}=2,\;\text{I}=2,\;\text{R}=1`,
          table: {
            caption: 'Letter Frequency in ENGINEERING',
            headers: ['Letter', 'Count', 'Divisor Factorial'],
            rows: [
              ['E', '3', '$3! = 6$'],
              ['N', '3', '$3! = 6$'],
              ['G', '2', '$2! = 2$'],
              ['I', '2', '$2! = 2$'],
              ['R', '1', '$1! = 1$']
            ]
          }
        },
        {
          title: 'Divide Out Duplicate Arrangements',
          explain: 'Divide $11!$ (all arrangements if distinct) by the product of the repeated factorials.',
          latex: String.raw`P = \frac{11!}{3!\,3!\,2!\,2!\,1!}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Letter Repeats to Divide Out', p.stroke, 15) +
            h.barChart([
              { label: 'E', value: 3, display: '3!', highlight: true },
              { label: 'N', value: 3, display: '3!', highlight: true },
              { label: 'G', value: 2, display: '2!' },
              { label: 'I', value: 2, display: '2!' },
              { label: 'R', value: 1, display: '1!' }
            ], { max: 4, y: 315, h: 195 }) +
            h.pill(300, 365, 'Denominator = 6 × 6 × 2 × 2 × 1 = 144', { fill: p.surface, border: p.accent, color: p.accent })
          )
        },
        {
          title: 'Compute Final Count',
          explain: 'Divide $11! = 39,916,800$ by $144$.',
          latex: String.raw`P = \frac{39,916,800}{144} = 277,200`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Distinct Permutations', p.stroke, 16) +
            h.box(60, 145, 160, 74, '11!', { sub: '39,916,800' }) +
            h.mono(252, 188, '÷', p.accent, 24) +
            h.box(282, 145, 96, 74, '144', { sub: 'repeats', border: p.accent, color: p.accent }) +
            h.mono(408, 188, '=', p.sage, 24) +
            h.box(436, 145, 126, 74, '277,200', { border: p.sage, color: p.sage, fill: p.sageSoft })
          )
        }
      ]
    },

    // ==================== [9] rs1-009: Implicit Differentiation ====================
    'rs1-009': {
      bare: (p, h) => {
        const sx = x => 300 + x * 45;
        const sy = y => 210 - y * 45;
        return h.wrap(
          h.axes(300, 210, 70, 530, 35, 365, 'x', 'y') +
          h.curve(x => [x, x / 3], -4.5, 4.5, 20, sx, sy, p.stroke, 2.2) +
          h.curve(x => [x, -7 * x / 3], -1.4, 1.4, 20, sx, sy, p.stroke, 2.2) +
          h.pill(300, 42, '9x^2 + 18xy + 9y^2 - 16x^2 = 0', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Combine Like Terms & Differentiate',
          explain: 'Combine $9x^2 - 16x^2 = -7x^2$, then differentiate every term with respect to $x$ using the product and chain rules.',
          latex: String.raw`-14x + 18y + 18xy' + 18yy' = 0 \implies y' = \frac{7x - 9y}{9(x + y)}`,
          table: {
            caption: 'Implicit Differentiation Term by Term',
            headers: ['Term', 'Derivative w.r.t. $x$'],
            rows: [
              ['$-7x^2$', '$-14x$'],
              ['$+18xy$', '$18y + 18x y\'$ (product rule)'],
              ['$+9y^2$', '$18y y\'$ (chain rule)']
            ]
          }
        },
        {
          title: 'Factor to Relate y and x',
          explain: 'Notice the original equation is a difference of two squares: $9(x+y)^2 = 16x^2$. Taking the positive root gives the line $y = \\frac{1}{3}x$.',
          latex: String.raw`9(x+y)^2 = 16x^2 \implies 3(x+y) = 4x \implies y = \frac{1}{3}x`,
          visual: (p, h) => {
            const sx = x => 300 + x * 45;
            const sy = y => 210 - y * 45;
            return h.wrap(
              h.axes(300, 210, 70, 530, 35, 365, 'x', 'y') +
              h.curve(x => [x, -7 * x / 3], -1.4, 1.4, 20, sx, sy, p.grid, 1.8, true) +
              h.curve(x => [x, x / 3], -4.5, 4.5, 20, sx, sy, p.accent, 3.0) +
              `<polyline points="${sx(0)},${sy(0)} ${sx(3)},${sy(0)} ${sx(3)},${sy(1)}" fill="none" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
              h.mono(sx(1.5), sy(0) + 18, 'run = 3', p.sage, 12.5) +
              h.mono(sx(3) + 34, sy(0.5), 'rise = 1', p.sage, 12.5) +
              h.pill(440, 110, 'y = (1/3)x', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Substitute Into y\'',
          explain: 'Plugging $y = \\frac{1}{3}x$ into $y\' = \\frac{7x - 9y}{9(x+y)}$ confirms the constant slope $\\frac{1}{3}$.',
          latex: String.raw`y' = \frac{7x - 9(\frac{1}{3}x)}{9(x + \frac{1}{3}x)} = \frac{4x}{12x} = \frac{1}{3}`,
          table: {
            caption: 'Verification Check',
            headers: ['Numerator ($7x - 9y$)', 'Denominator ($9x + 9y$)', 'Slope ($y\'$)'],
            rows: [['$7x - 3x = 4x$', '$9x + 3x = 12x$', '$\\frac{4x}{12x} = \\frac{1}{3}$']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [10] rs1-010: Simple Interest PW ====================
    'rs1-010': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Simple Interest Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, '0 mo'], [0.5, '3.5 mo'], [1, '7 mo']],
          arrows: [
            { frac: 0, dir: 'down', len: 70, label: 'P = ?', color: 'a', dashed: true },
            { frac: 1, dir: 'up', len: 100, label: 'P70,000', color: 's' }
          ],
          note: '12% simple annual interest · 7 months'
        })
      ),
      steps: [
        {
          title: 'Convert Months to Years',
          explain: 'Simple interest rates are per year, so write $7$ months as $n = \\frac{7}{12}$ year.',
          latex: String.raw`i \cdot n = (0.12)\left(\frac{7}{12}\right) = 0.07`,
          table: {
            caption: 'Simple Interest Factor',
            headers: ['Variable', 'Value'],
            rows: [
              ['Future Amount ($F$)', 'P70,000'],
              ['Annual Rate ($i$)', '$12\\% = 0.12$'],
              ['Time ($n$)', '$\\frac{7}{12}$ year'],
              ['Total Interest Factor ($i \\cdot n$)', '$0.07$ ($7\\%$)']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Divide by (1 + in)',
          explain: 'Since $F = P(1 + in)$, divide $\\text{P}70,000$ by $1 + 0.07 = 1.07$.',
          latex: String.raw`P = \frac{F}{1 + in} = \frac{70000}{1.07} = \text{P}65,420.56`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Present Worth vs. Future Amount', p.stroke, 15) +
            h.barChart([
              { label: 'Present Worth (P)', value: 65420.56, display: 'P65,420.56', highlight: true },
              { label: 'Interest (7%)', value: 4579.44, display: 'P4,579.44' },
              { label: 'Due in 7 mo (F)', value: 70000, display: 'P70,000' }
            ], { max: 78000, y: 330, h: 220 })
          )
        }
      ]
    },

    // ==================== [11] rs1-011: LCD of 1/12 and 1/16 ====================
    'rs1-011': {
      bare: (p, h) => {
        let g12 = '', g16 = '';
        for (let i = 0; i < 12; i++) {
          const x = 80 + i * 36;
          g12 += `<rect x="${x}" y="125" width="36" height="44" fill="${i === 0 ? p.accentSoft : p.well}" stroke="${p.stroke}" stroke-width="1.4"/>`;
        }
        for (let i = 0; i < 16; i++) {
          const x = 80 + i * 27;
          g16 += `<rect x="${x}" y="235" width="27" height="44" fill="${i === 0 ? p.sageSoft : p.well}" stroke="${p.stroke}" stroke-width="1.4"/>`;
        }
        return h.wrap(
          h.txt(300, 46, 'Two Different Denominators', p.stroke, 15) +
          h.mono(80, 112, '1/12  (12 equal parts)', p.accent, 13, 'start') + g12 +
          h.mono(80, 222, '1/16  (16 equal parts)', p.sage, 13, 'start') + g16
        );
      },
      steps: [
        {
          title: 'Factor Both Denominators into Primes',
          explain: 'Break $12$ and $16$ into prime numbers and keep the **highest power** of every prime that appears.',
          latex: String.raw`12 = 2^2 \times 3,\qquad 16 = 2^4 \implies \text{LCD} = 2^4 \times 3`,
          table: {
            caption: 'Prime Factorization Method',
            headers: ['Number', 'Prime Factors', 'Powers of 2', 'Powers of 3'],
            rows: [
              ['12', '$2 \\times 2 \\times 3$', '$2^2$', '$3^1$'],
              ['16', '$2 \\times 2 \\times 2 \\times 2$', '$2^4$', '—'],
              ['Keep Highest', '$2^4 \\times 3$', '$2^4 = 16$', '$3^1 = 3$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Verify with Multiples List',
          explain: 'Listing multiples of $12$ and $16$ confirms $48$ is the very first number both divide into evenly.',
          latex: String.raw`\text{LCD}(12, 16) = 16 \times 3 = 48`,
          table: {
            caption: 'First Common Multiple Check',
            headers: ['Denominator', '1×', '2×', '3×', '4×'],
            rows: [
              ['12', '12', '24', '36', '48'],
              ['16', '16', '32', '48', '64']
            ]
          }
        }
      ]
    },

    // ==================== [12] rs1-012: Probability Two White Balls ====================
    'rs1-012': {
      bare: (p, h) => {
        const wPos = [[175, 165], [245, 165], [315, 165], [385, 165]];
        const rPos = [[155, 250], [225, 250], [295, 250], [365, 250], [435, 250]];
        let balls = '';
        wPos.forEach(([x, y]) => {
          balls += `<circle cx="${x}" cy="${y}" r="22" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.2"/>` +
            h.mono(x, y + 5, 'W', p.stroke, 14);
        });
        rPos.forEach(([x, y]) => {
          balls += `<circle cx="${x}" cy="${y}" r="22" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
            h.mono(x, y + 5, 'R', p.accent, 14);
        });
        return h.wrap(
          h.txt(300, 44, 'Bag Contents: 4 White, 5 Red (9 Total)', p.stroke, 15) +
          `<rect x="95" y="95" width="410" height="225" rx="22" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
          balls +
          h.mono(300, 355, 'Draw 2 balls at random (without replacement)', p.muted, 12.5)
        );
      },
      steps: [
        {
          title: 'First Draw: White Ball',
          explain: 'There are $4$ white balls out of $9$ total balls in the bag.',
          latex: String.raw`P(\text{1st White}) = \frac{4}{9}`,
          visual: (p, h) => {
            const wPos = [[175, 170], [245, 170], [315, 170]];
            const rPos = [[155, 255], [225, 255], [295, 255], [365, 255], [435, 255]];
            let balls = '';
            wPos.forEach(([x, y]) => { balls += `<circle cx="${x}" cy="${y}" r="20" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>` + h.mono(x, y + 5, 'W', p.stroke, 13); });
            rPos.forEach(([x, y]) => { balls += `<circle cx="${x}" cy="${y}" r="20" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2"/>` + h.mono(x, y + 5, 'R', p.accent, 13); });
            return h.wrap(
              `<rect x="95" y="110" width="385" height="205" rx="20" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>` +
              balls +
              h.arrow(385, 170, 505, 100, 's', 2.4) +
              `<circle cx="528" cy="86" r="22" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
              h.mono(528, 91, 'W₁', p.sage, 13) +
              h.pill(290, 56, '1st Draw: 4 white out of 9 → 4/9', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Second Draw: Without Replacement',
          explain: 'With $1$ white ball already out, only $3$ white balls remain out of $8$ balls left in the bag.',
          latex: String.raw`P(\text{2nd White} \mid \text{1st White}) = \frac{3}{8}`,
          visual: (p, h) => {
            const wPos = [[175, 170], [245, 170]];
            const rPos = [[155, 255], [225, 255], [295, 255], [365, 255], [435, 255]];
            let balls = '';
            wPos.forEach(([x, y]) => { balls += `<circle cx="${x}" cy="${y}" r="20" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>` + h.mono(x, y + 5, 'W', p.stroke, 13); });
            rPos.forEach(([x, y]) => { balls += `<circle cx="${x}" cy="${y}" r="20" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2"/>` + h.mono(x, y + 5, 'R', p.accent, 13); });
            return h.wrap(
              `<rect x="95" y="110" width="385" height="205" rx="20" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>` +
              balls +
              h.arrow(315, 170, 505, 160, 'a', 2.4) +
              `<circle cx="528" cy="86" r="20" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
              h.mono(528, 91, 'W₁', p.sage, 12) +
              `<circle cx="528" cy="158" r="20" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
              h.mono(528, 163, 'W₂', p.accent, 12) +
              h.pill(290, 56, '2nd Draw: 3 white left out of 8 → 3/8', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Multiply Both Probabilities',
          explain: 'Both events must happen together, so multiply the two fractions.',
          latex: String.raw`P(\text{both white}) = \frac{4}{9} \times \frac{3}{8} = \frac{12}{72} = \frac{1}{6} \approx 0.16667`,
          table: {
            caption: 'Multiplication Rule Summary',
            headers: ['Draw', 'White Left', 'Total Left', 'Probability'],
            rows: [
              ['1st Draw', '4', '9', '$4/9$'],
              ['2nd Draw', '3', '8', '$3/8$'],
              ['Both White', '—', '—', '$\\frac{4}{9} \\times \\frac{3}{8} = 0.16667$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [13] rs1-013: Clock Hands Opposite (3–4) ====================
    'rs1-013': {
      bare: (p, h) => {
        const cx = 300, cy = 205, R = 132;
        let ticks = '';
        for (let k = 1; k <= 12; k++) {
          const ang = (k * 30 - 90) * Math.PI / 180;
          const x1 = cx + (R - 10) * Math.cos(ang), y1 = cy + (R - 10) * Math.sin(ang);
          const x2 = cx + R * Math.cos(ang), y2 = cy + R * Math.sin(ang);
          const tx = cx + (R - 26) * Math.cos(ang), ty = cy + (R - 26) * Math.sin(ang) + 4;
          ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${p.stroke}" stroke-width="1.8"/>`;
          if (k % 3 === 0) ticks += h.mono(tx.toFixed(1), ty.toFixed(1), String(k), p.muted, 13);
        }
        return h.wrap(
          h.txt(300, 36, 'Starting Position: 3:00', p.stroke, 15) +
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          ticks +
          h.arrow(cx, cy, cx, cy - 88, 'a', 3) +
          h.arrow(cx, cy, cx + 66, cy, 'k', 4) +
          h.dot(cx, cy, p.stroke, 5) +
          h.mono(300, 372, 'When will the two hands point in opposite directions?', p.muted, 12.5)
        );
      },
      steps: [
        {
          title: 'Track Both Hands in Minute-Marks',
          explain: 'Measure positions using the $60$ minute-marks around the clock. After $x$ minutes, the minute hand is at $x$ and the hour hand is at $15 + \\frac{x}{12}$.',
          latex: String.raw`\text{Minute hand} = x,\qquad \text{Hour hand} = 15 + \frac{x}{12}`,
          table: {
            caption: 'Clock Hand Positions After $x$ Minutes Past 3:00',
            headers: ['Hand', 'Start at 3:00', 'Speed', 'Position at $x$ min'],
            rows: [
              ['Minute hand', '0 marks', '1 mark / min', '$x$'],
              ['Hour hand', '15 marks', '$\\frac{1}{12}$ mark / min', '$15 + \\frac{x}{12}$']
            ]
          }
        },
        {
          title: 'Set Separation Equal to 30 Marks (180°)',
          explain: 'Opposite hands form a straight line ($180^\\circ$), which is exactly **30 minute-marks** apart.',
          latex: String.raw`x - \left(15 + \frac{x}{12}\right) = 30 \implies \frac{11}{12}x = 45`,
          visual: (p, h) => {
            const cx = 300, cy = 205, R = 132;
            const mAng = (49.09 * 6 - 90) * Math.PI / 180;
            const hAng = (19.09 * 6 - 90) * Math.PI / 180;
            let ticks = '';
            for (let k = 1; k <= 12; k++) {
              const ang = (k * 30 - 90) * Math.PI / 180;
              ticks += `<line x1="${(cx + (R - 9) * Math.cos(ang)).toFixed(1)}" y1="${(cy + (R - 9) * Math.sin(ang)).toFixed(1)}" x2="${(cx + R * Math.cos(ang)).toFixed(1)}" y2="${(cy + R * Math.sin(ang)).toFixed(1)}" stroke="${p.grid}" stroke-width="1.6"/>`;
              if (k % 3 === 0) ticks += h.mono((cx + (R - 25) * Math.cos(ang)).toFixed(1), (cy + (R - 25) * Math.sin(ang) + 4).toFixed(1), String(k), p.muted, 12);
            }
            return h.wrap(
              h.txt(300, 36, 'Opposite = Straight 180° Line (30 Marks Apart)', p.stroke, 15) +
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              ticks +
              h.arrow(cx, cy, (cx + 96 * Math.cos(mAng)).toFixed(1), (cy + 96 * Math.sin(mAng)).toFixed(1), 'a', 3.2) +
              h.arrow(cx, cy, (cx + 68 * Math.cos(hAng)).toFixed(1), (cy + 68 * Math.sin(hAng)).toFixed(1), 's', 4.2) +
              h.dot(cx, cy, p.stroke, 5) +
              h.pill(465, 115, '180° = 30 marks', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Solve for Minutes x',
          explain: 'Multiply $45$ by $\\frac{12}{11}$ to get the exact minute past 3 o\'clock.',
          latex: String.raw`x = \frac{45 \times 12}{11} = \frac{540}{11} = 49.09\text{ min} \implies 3{:}49.09`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Exact Opposite Time', p.stroke, 16) +
            h.box(165, 145, 270, 95, '3 : 49.09', { sub: '540 / 11 = 49.0909 min', border: p.sage, color: p.sage, fill: p.sageSoft, size: 22 })
          )
        }
      ]
    },

    // ==================== [14] rs1-014: Cow in Equilateral Triangle ====================
    'rs1-014': {
      bare: (p, h) => {
        const A = [165, 325], B = [405, 325], C = [285, 117.2];
        return h.wrap(
          `<polygon points="${A} ${B} ${C}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
          h.dot(A[0], A[1], p.accent, 6) +
          h.mono(285, 352, '15 m', p.stroke, 13.5) +
          h.mono(196, 214, '15 m', p.stroke, 13.5) +
          h.mono(374, 214, '15 m', p.stroke, 13.5) +
          h.pill(165, 366, 'Rope = 15 m (tied here)', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      steps: [
        {
          title: 'Check Where the 15 m Rope Reaches',
          explain: 'Draw the circular arc of radius $15\\text{ m}$ from the stake. It hits both far corners and **curves outside** the far edge!',
          latex: String.raw`r_{\text{rope}} = 15\text{ m} = s_{\text{side}}`,
          visual: (p, h) => {
            const A = [165, 325], B = [405, 325], C = [285, 117.2];
            return h.wrap(
              `<path d="M ${A[0]},${A[1]} L ${B[0]},${B[1]} A 240,240 0 0 0 ${C[0]},${C[1]} Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="7 5"/>` +
              `<polygon points="${A} ${B} ${C}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>` +
              h.dot(A[0], A[1], p.accent, 6) +
              h.pill(452, 165, 'Arc extends OUTSIDE | the grass fence!', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
            );
          }
        },
        {
          title: 'Cow Covers 100% of the Grass',
          explain: 'Because the rope reaches past the opposite fence, the grass area eaten is simply the **entire equilateral triangle**—not the $60^\\circ$ sector ($117.81\\text{ m}^2$).',
          latex: String.raw`A_{\text{grass}} = A_{\text{equilateral }\triangle} = \frac{\sqrt{3}}{4}s^2`,
          visual: (p, h) => {
            const A = [165, 325], B = [405, 325], C = [285, 117.2];
            return h.wrap(
              `<polygon points="${A} ${B} ${C}" fill="url(#${h.hidSage})" stroke="${p.sage}" stroke-width="2.8" stroke-linejoin="round"/>` +
              h.mono(285, 352, 's = 15 m', p.sage, 14) +
              h.pill(285, 245, '100% Reachable', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Compute Equilateral Triangle Area',
          explain: 'Substitute side length $s = 15\\text{ m}$ into $\\frac{\\sqrt{3}}{4}s^2$.',
          latex: String.raw`A = \frac{\sqrt{3}}{4}(15^2) = \frac{225\sqrt{3}}{4} = 97.43\text{ m}^2`,
          visual: (p, h) => {
            const A = [165, 325], B = [405, 325], C = [285, 117.2];
            return h.wrap(
              `<polygon points="${A} ${B} ${C}" fill="url(#${h.hidSage})" stroke="${p.sage}" stroke-width="2.6" stroke-linejoin="round"/>` +
              h.pill(285, 240, 'Area = 97.43 m^2', { fill: p.surface, border: p.sage, color: p.sage, size: 14 })
            );
          }
        }
      ]
    },

    // ==================== [15] rs1-015: Pipe Flow Regime (Reynolds) ====================
    'rs1-015': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, 'Fluid Flowing Inside Circular Pipe', p.stroke, 15) +
        `<rect x="105" y="130" width="390" height="150" rx="10" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<line x1="105" y1="205" x2="495" y2="205" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="7 5"/>` +
        h.dimLine(170, 205, 170, 130, 'r = 25.4 cm', { kind: 'a', ox: 62, oy: 0 }) +
        h.arrow(265, 240, 425, 240, 's', 2.8) +
        h.mono(345, 264, 'v = 10 m/s', p.sage, 13.5) +
        h.mono(300, 325, 'μ = 1.131 × 10^(-2) Pa·s', p.muted, 13)
      ),
      steps: [
        {
          title: 'Convert Radius to SI Diameter',
          explain: 'Reynolds number uses pipe **diameter** $D = 2r$ in meters. When fluid is unspecified, standard water ($\\rho = 1000\\text{ kg/m}^3$) is assumed.',
          latex: String.raw`D = 2(0.254\text{ m}) = 0.508\text{ m}`,
          table: {
            caption: 'Consistent SI Parameters',
            headers: ['Property', 'Symbol', 'SI Value'],
            rows: [
              ['Density (water)', '$\\rho$', '$1,000\\text{ kg/m}^3$'],
              ['Velocity', '$v$', '$10\\text{ m/s}$'],
              ['Diameter ($2r$)', '$D$', '$0.508\\text{ m}$'],
              ['Dynamic Viscosity', '$\\mu$', '$0.01131\\text{ Pa}\\cdot\\text{s}$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Calculate Reynolds Number (Re)',
          explain: 'Plug the SI values into $Re = \\frac{\\rho v D}{\\mu}$.',
          latex: String.raw`Re = \frac{(1000)(10)(0.508)}{1.131 \times 10^{-2}} \approx 449,160`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Computed Reynolds Number', p.stroke, 15) +
            h.box(145, 145, 310, 90, 'Re ≈ 449,160', { sub: 'Dimensionless ratio (Inertia / Viscous)', border: p.accent, color: p.accent, fill: p.accentSoft, size: 20 })
          )
        },
        {
          title: 'Classify the Flow Regime',
          explain: 'For internal pipe flow, any $Re > 4,000$ is **Turbulent**. Here $449,160 \\gg 4,000$.',
          latex: String.raw`Re = 449,160 > 4,000 \implies \text{Turbulent Flow}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 58, 'Pipe Flow Regime Scale', p.stroke, 15) +
            h.numberLine(
              [
                { frac: 0, label: '0' },
                { frac: 0.30, label: '2,000', dot: true },
                { frac: 0.52, label: '4,000', dot: true },
                { frac: 0.88, label: '449,160', dot: true, highlight: true, above: 'Our Pipe' }
              ],
              {
                y: 225,
                spans: [
                  { from: 0, to: 0.30, color: p.sage, label: 'Laminar' },
                  { from: 0.30, to: 0.52, color: p.ochre, label: 'Transition' },
                  { from: 0.52, to: 1, color: p.accent, label: 'Turbulent' }
                ]
              }
            )
          )
        }
      ]
    },

    // ==================== [16] rs1-016: Odd Trig Identity Out ====================
    'rs1-016': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, 'Compare the Four Trigonometric Expressions', p.stroke, 15) +
        h.box(75, 100, 200, 86, 'A.  2cos²x − 1') +
        h.box(325, 100, 200, 86, 'B.  cos⁴x − sin⁴x') +
        h.box(75, 230, 200, 86, 'C.  cos³x − sin³x') +
        h.box(325, 230, 200, 86, 'D.  1 − 2sin²x')
      ),
      steps: [
        {
          title: 'Simplify Each to Double-Angle Form',
          explain: 'Options A, B, and D are all algebraically equal to $\\cos(2x)$. For B, factor as a difference of squares!',
          latex: String.raw`\cos^4 x - \sin^4 x = (\cos^2 x - \sin^2 x)\underbrace{(\cos^2 x + \sin^2 x)}_{1} = \cos 2x`,
          table: {
            caption: 'Identity Comparison',
            headers: ['Choice', 'Expression', 'Equals $\\cos(2x)$?'],
            rows: [
              ['A', '$2\\cos^2 x - 1$', 'Yes'],
              ['B', '$\\cos^4 x - \\sin^4 x$', 'Yes'],
              ['C', '$\\cos^3 x - \\sin^3 x$', 'No'],
              ['D', '$1 - 2\\sin^2 x$', 'Yes']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Fast Exam Check: Plug In x = 180°',
          explain: 'Even without memorizing identities, testing $x = 180^\\circ$ ($\\cos 180^\\circ = -1$, $\\sin 180^\\circ = 0$) spots the odd one out instantly.',
          latex: String.raw`\text{At } x = 180^\circ:\quad A = 1,\; B = 1,\; D = 1,\;\text{ but } C = (-1)^3 - 0 = -1`,
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Quick Plug-In Test at x = 180°', p.stroke, 15) +
            h.box(75, 100, 200, 86, 'A = +1', { sub: '2(-1)² − 1', border: p.sage, color: p.sage }) +
            h.box(325, 100, 200, 86, 'B = +1', { sub: '(-1)⁴ − 0', border: p.sage, color: p.sage }) +
            h.box(75, 230, 200, 86, 'C = −1  (Different!)', { sub: '(-1)³ − 0', border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.box(325, 230, 200, 86, 'D = +1', { sub: '1 − 2(0)²', border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [17] rs1-017: Median of 8 Numbers ====================
    'rs1-017': {
      bare: (p, h) => {
        const vals = [18, 24, 27, 30, 36, 42, 50, 60];
        let tiles = '';
        vals.forEach((v, i) => {
          const x = 44 + i * 65;
          tiles += `<rect x="${x}" y="165" width="56" height="56" rx="8" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>` +
            h.mono(x + 28, 198, String(v), p.stroke, 16);
        });
        return h.wrap(
          h.txt(300, 90, '8 Sorted Data Values (n = 8)', p.stroke, 15) +
          tiles
        );
      },
      steps: [
        {
          title: 'Locate the Two Middle Values',
          explain: 'Since $n = 8$ is **even**, cross off pairs from both ends until the two middle numbers ($4\\text{th}$ and $5\\text{th}$) remain.',
          latex: String.raw`\text{Middle pair: } x_4 = 30,\quad x_5 = 36`,
          visual: (p, h) => {
            const vals = [18, 24, 27, 30, 36, 42, 50, 60];
            let tiles = '';
            vals.forEach((v, i) => {
              const x = 44 + i * 65;
              const mid = i === 3 || i === 4;
              tiles += `<rect x="${x}" y="160" width="56" height="56" rx="8" fill="${mid ? p.accentSoft : p.well}" stroke="${mid ? p.accent : p.grid}" stroke-width="${mid ? 2.4 : 1.4}"/>` +
                h.mono(x + 28, 193, String(v), mid ? p.accent : p.muted, 16) +
                h.mono(x + 28, 236, `#${i + 1}`, mid ? p.accent : p.muted, 11);
            });
            return h.wrap(
              h.txt(300, 88, 'Even Count (n = 8) → Two Middle Numbers', p.stroke, 15) +
              tiles
            );
          }
        },
        {
          title: 'Average the Two Middle Values',
          explain: 'The median sits halfway between $30$ and $36$.',
          latex: String.raw`\text{Median} = \frac{30 + 36}{2} = 33`,
          visual: (p, h) => h.wrap(
            h.txt(300, 62, 'Midpoint Between 30 and 36', p.stroke, 15) +
            h.numberLine(
              [
                { frac: 0.15, label: '30', dot: true },
                { frac: 0.50, label: '33', dot: true, highlight: true, above: 'Median' },
                { frac: 0.85, label: '36', dot: true }
              ],
              { y: 220, spans: [{ from: 0.15, to: 0.85, color: p.sage, label: 'Average = 33' }] }
            )
          )
        }
      ]
    },

    // ==================== [18] rs1-018: Permutations of x, y, z Taken 2 ====================
    'rs1-018': {
      bare: (p, h) => h.wrap(
        h.txt(300, 48, 'Available Letters (n = 3)', p.stroke, 15) +
        h.box(170, 85, 64, 54, 'x') +
        h.box(268, 85, 64, 54, 'y') +
        h.box(366, 85, 64, 54, 'z') +
        h.txt(300, 200, 'Fill 2 Ordered Positions (r = 2)', p.muted, 13.5) +
        h.box(185, 230, 95, 64, 'Slot 1', { border: p.accent, color: p.accent }) +
        h.box(320, 230, 95, 64, 'Slot 2', { border: p.sage, color: p.sage })
      ),
      steps: [
        {
          title: 'Count Choices for Each Slot',
          explain: 'You have $3$ choices for Slot 1. Once a letter is used, $2$ letters remain for Slot 2.',
          latex: String.raw`_3P_2 = \frac{3!}{(3-2)!} = 3 \times 2 = 6`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Fundamental Counting Principle', p.stroke, 15) +
            h.box(115, 145, 130, 76, '3 choices', { sub: 'Slot 1 (x, y, or z)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.mono(278, 190, '×', p.stroke, 24) +
            h.box(310, 145, 130, 76, '2 choices', { sub: 'Slot 2 (remaining)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.pill(300, 290, '3 × 2 = 6 ordered arrangements', { fill: p.surface, border: p.sage, color: p.sage })
          )
        },
        {
          title: 'List All 6 Ordered Pairs',
          explain: 'In permutations, **order matters**—so $xy$ and $yx$ count as two distinct outcomes.',
          latex: String.raw`\{xy,\; xz,\; yx,\; yz,\; zx,\; zy\} \implies 6\text{ permutations}`,
          table: {
            caption: 'All 6 Permutations of {x, y, z} Taken 2 at a Time',
            headers: ['1st Letter', 'Option 1', 'Option 2'],
            rows: [
              ['Starts with x', 'xy', 'xz'],
              ['Starts with y', 'yx', 'yz'],
              ['Starts with z', 'zx', 'zy']
            ]
          }
        }
      ]
    },

    // ==================== [19] rs1-019: Right Triangle Hypotenuse ====================
    'rs1-019': {
      bare: (p, h) => {
        const A = [165, 315], B = [445, 315], C = [165, 175];
        return h.wrap(
          `<polygon points="${A} ${B} ${C}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
          h.rightAngle(165, 315, 1, 0, 0, -1, 16, p.stroke) +
          h.mono(130, 248, 'a = 7 m', p.stroke, 14, 'end') +
          h.mono(305, 348, 'b = 14 m', p.stroke, 14) +
          h.mono(322, 226, 'c = ?', p.accent, 15, 'start')
        );
      },
      steps: [
        {
          title: 'Square Both Legs and Add',
          explain: 'By the Pythagorean Theorem, the square of the hypotenuse equals the sum of the squares of the two legs.',
          latex: String.raw`c^2 = 7^2 + 14^2 = 49 + 196 = 245`,
          visual: (p, h) => {
            const A = [165, 315], B = [445, 315], C = [165, 175];
            return h.wrap(
              `<polygon points="${A} ${B} ${C}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2" stroke-linejoin="round"/>` +
              `<line x1="165" y1="175" x2="165" y2="315" stroke="${p.accent}" stroke-width="3.2"/>` +
              `<line x1="165" y1="315" x2="445" y2="315" stroke="${p.sage}" stroke-width="3.2"/>` +
              h.rightAngle(165, 315, 1, 0, 0, -1, 16, p.stroke) +
              h.pill(105, 245, '7² = 49', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
              h.pill(305, 354, '14² = 196', { fill: p.surface, border: p.sage, color: p.sage, size: 12 }) +
              h.pill(355, 185, 'c² = 49 + 196 = 245', { fill: p.surface, border: p.stroke })
            );
          }
        },
        {
          title: 'Take the Square Root',
          explain: 'Take $\\sqrt{245}$ to find the hypotenuse length.',
          latex: String.raw`c = \sqrt{245} \approx 15.652\text{ m}`,
          visual: (p, h) => {
            const A = [165, 315], B = [445, 315], C = [165, 175];
            return h.wrap(
              `<polygon points="${A} ${B} ${C}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2" stroke-linejoin="round"/>` +
              `<line x1="165" y1="175" x2="445" y2="315" stroke="${p.sage}" stroke-width="3.6"/>` +
              h.rightAngle(165, 315, 1, 0, 0, -1, 16, p.stroke) +
              h.mono(130, 248, '7 m', p.muted, 13, 'end') +
              h.mono(305, 345, '14 m', p.muted, 13) +
              h.pill(360, 215, 'c = 15.652 m', { fill: p.surface, border: p.sage, color: p.sage, size: 13.5 })
            );
          }
        }
      ]
    },

    // ==================== [20] rs1-020: Uniform Car Acceleration ====================
    'rs1-020': {
      bare: (p, h) => {
        const sx = t => 105 + t * 48;
        const sy = v => 330 - v * 2.6;
        return h.wrap(
          h.txt(300, 34, 'Velocity vs. Time Graph', p.stroke, 15) +
          h.axes(105, 330, 85, 535, 55, 350, 't (s)', 'v (km/hr)') +
          `<line x1="${sx(0)}" y1="${sy(40)}" x2="${sx(8)}" y2="${sy(90)}" stroke="${p.accent}" stroke-width="3"/>` +
          h.dot(sx(0), sy(40), p.accent, 5) +
          h.dot(sx(8), sy(90), p.accent, 5) +
          h.mono(92, sy(40) + 4, '40', p.stroke, 12, 'end') +
          h.mono(92, sy(90) + 4, '90', p.stroke, 12, 'end') +
          h.mono(sx(8), 352, 't = 8 s', p.stroke, 12.5)
        );
      },
      steps: [
        {
          title: 'Convert Speeds from km/hr to m/s',
          explain: 'Time is in **seconds**, so divide km/hr by $3.6$ to convert speeds into m/s.',
          latex: String.raw`v_1 = \frac{40}{3.6} = 11.11\text{ m/s},\qquad v_2 = \frac{90}{3.6} = 25.00\text{ m/s}`,
          table: {
            caption: 'Unit Conversion to m/s (Divide by 3.6)',
            headers: ['Speed', 'Given (km/hr)', 'In m/s'],
            rows: [
              ['Initial ($v_1$)', '40 km/hr', '11.111 m/s'],
              ['Final ($v_2$)', '90 km/hr', '25.000 m/s'],
              ['Average ($v_{\\text{avg}}$)', '65 km/hr', '18.056 m/s']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Area Under the v-t Graph = Distance',
          explain: 'For uniform acceleration, distance is the trapezoid area under the velocity line: $s = v_{\\text{avg}} \\cdot t$.',
          latex: String.raw`s = \frac{11.111 + 25.000}{2}(8) = 144.44\text{ m}`,
          visual: (p, h) => {
            const sx = t => 105 + t * 48;
            const sy = v => 330 - v * 2.6;
            return h.wrap(
              `<polygon points="${sx(0)},${sy(0)} ${sx(0)},${sy(40)} ${sx(8)},${sy(90)} ${sx(8)},${sy(0)}" fill="url(#${h.hid})" stroke="none"/>` +
              h.axes(105, 330, 85, 535, 55, 350, 't (s)', 'v') +
              `<line x1="${sx(0)}" y1="${sy(40)}" x2="${sx(8)}" y2="${sy(90)}" stroke="${p.accent}" stroke-width="3"/>` +
              `<line x1="${sx(8)}" y1="${sy(90)}" x2="${sx(8)}" y2="${sy(0)}" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.pill(300, 250, 'Area = 144.44 m', { fill: p.surface, border: p.accent, color: p.accent }) +
              h.mono(sx(8), 352, '8 s', p.stroke, 12.5)
            );
          }
        },
        {
          title: 'Convert Meters to Feet',
          explain: 'The answer choices are in **feet** ($1\\text{ m} = 3.28084\\text{ ft}$).',
          latex: String.raw`s = 144.444\text{ m} \times 3.28084\frac{\text{ft}}{\text{m}} = 473.9 \approx 474\text{ ft}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Convert Distance to Feet', p.stroke, 15) +
            h.box(70, 145, 175, 78, '144.44 m', { sub: 'Distance in SI' }) +
            h.arrow(255, 184, 340, 184, 's', 2.4) +
            h.mono(298, 168, '× 3.28084', p.sage, 12) +
            h.box(350, 145, 180, 78, '474 ft', { sub: '473.90 ft', border: p.sage, color: p.sage, fill: p.sageSoft, size: 18 })
          )
        }
      ]
    },

    // ==================== [21] rs1-021: Simple Interest Rate ====================
    'rs1-021': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Simple Interest Accumulation', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, '0 mo'], [0.5, '8 mo'], [1, '16 mo']],
          arrows: [
            { frac: 0, dir: 'down', len: 80, label: 'P37,500', color: 'k' },
            { frac: 1, dir: 'up', len: 102, label: 'P45,937.50', color: 's' }
          ],
          note: 'Find annual simple interest rate r'
        })
      ),
      steps: [
        {
          title: 'Find Interest Earned & Time in Years',
          explain: 'Subtract principal from the accumulated amount to get interest $I$, and convert $16$ months to years.',
          latex: String.raw`I = 45937.50 - 37500 = \text{P}8,437.50,\qquad n = \frac{16}{12} = \frac{4}{3}\text{ yr}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Principal + Interest = Accumulated Value', p.stroke, 15) +
            h.barChart([
              { label: 'Principal (P)', value: 37500, display: 'P37,500' },
              { label: 'Interest (I)', value: 8437.5, display: 'P8,437.50', highlight: true },
              { label: 'Final (F)', value: 45937.5, display: 'P45,937.50' }
            ], { max: 52000, y: 330, h: 220 })
          )
        },
        {
          title: 'Solve I = Prn for Rate r',
          explain: 'Isolate $r$ by dividing interest earned by $(P \\cdot n)$.',
          latex: String.raw`r = \frac{I}{P \cdot n} = \frac{8437.50}{37500 \times \frac{4}{3}} = \frac{8437.50}{50000}`,
          table: {
            caption: 'Plugging Into $r = I / (Pn)$',
            headers: ['Numerator ($I$)', 'Denominator ($P \\cdot n$)', 'Exact $r$', 'Rounded'],
            rows: [['P8,437.50', 'P50,000', '0.16875', '0.17 (17%)']],
            highlightCol: 3
          }
        }
      ]
    },

    // ==================== [22] rs1-022: Continuous Compounding PW ====================
    'rs1-022': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Continuous Compounding Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, 'Year 0'], [0.5, 'Year 2.5'], [1, 'Year 5']],
          arrows: [
            { frac: 0, dir: 'down', len: 70, label: 'P = ?', color: 'a', dashed: true },
            { frac: 1, dir: 'up', len: 100, label: 'P20,000', color: 's' }
          ],
          note: '8% annual interest compounded continuously'
        })
      ),
      steps: [
        {
          title: 'Compute the Continuous Exponent rt',
          explain: 'Continuous compounding uses $F = P e^{rt}$. First compute the product $r \\cdot t$.',
          latex: String.raw`r \cdot t = (0.08)(5) = 0.40`,
          visual: (p, h) => {
            const sx = t => 100 + t * 80;
            const sy = v => 330 - (v / 22000) * 230;
            return h.wrap(
              h.txt(300, 34, 'Continuous Growth Curve: F = P·e^(rt)', p.stroke, 15) +
              h.axes(100, 330, 80, 535, 65, 350, 't (yr)', 'Value') +
              h.curve(t => [t, 13406.4 * Math.exp(0.08 * t)], 0, 5, 60, sx, sy, p.accent, 2.8) +
              h.dot(sx(5), sy(20000), p.sage, 5) +
              h.pill(420, 90, 'Target: P20,000 at t = 5', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
              h.pill(275, 250, 'rt = 0.08 × 5 = 0.40', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Solve for Present Investment P',
          explain: 'Divide $F$ by $e^{0.40}$ (equivalently multiply by $e^{-0.40} \\approx 0.67032$).',
          latex: String.raw`P = F e^{-rt} = 20000\,e^{-0.40} = \text{P}13,406.40`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Required Initial Deposit', p.stroke, 15) +
            h.barChart([
              { label: 'Invest Today (P)', value: 13406.4, display: 'P13,406.40', highlight: true },
              { label: 'Target in 5 Yrs (F)', value: 20000, display: 'P20,000' }
            ], { max: 23000, y: 330, h: 220 })
          )
        }
      ]
    },

    // ==================== [23] rs1-023: Carpenter Daily Wage ====================
    'rs1-023': {
      bare: (p, h) => {
        let cells = '';
        for (let d = 0; d < 20; d++) {
          const col = d % 10, row = Math.floor(d / 10);
          const x = 65 + col * 48, y = 110 + row * 56;
          const idle = d >= 17;
          cells += `<rect x="${x}" y="${y}" width="42" height="44" rx="6" fill="${idle ? p.ochreSoft : p.well}" stroke="${idle ? p.ochre : p.stroke}" stroke-width="1.6"/>` +
            h.mono(x + 21, y + 26, idle ? 'Idle' : `D${d + 1}`, idle ? p.ochre : p.stroke, 11);
        }
        return h.wrap(
          h.txt(300, 48, '20-Day Period (3 Idle Days)', p.stroke, 15) +
          cells +
          h.pill(180, 290, 'Food & Lodging: P350 / every day', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
          h.pill(440, 290, 'Net Pay = P10,000', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      steps: [
        {
          title: 'Separate Work Days vs. Charged Days',
          explain: 'He earns wages only on the $20 - 3 = 17$ work days, but pays food & lodging on **all 20 days**.',
          latex: String.raw`\text{Work days} = 17,\qquad \text{Total charges} = 20 \times 350 = \text{P}7,000`,
          table: {
            caption: '20-Day Pay Breakdown',
            headers: ['Item', 'Days', 'Rate / Day', 'Total'],
            rows: [
              ['Wages Earned', '17 work days', '$w$', '$17w$'],
              ['Food & Lodging', 'All 20 days', '−P350', '−P7,000'],
              ['Net Take-Home', '—', '—', 'P10,000']
            ],
            highlightRow: 1
          }
        },
        {
          title: 'Find Total Gross Wages',
          explain: 'Gross wages must cover both his net pay ($\\text{P}10,000$) and the charges deducted ($\\text{P}7,000$).',
          latex: String.raw`17w - 7000 = 10000 \implies 17w = \text{P}17,000`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Gross Earnings = Net Pay + Charges', p.stroke, 15) +
            h.barChart([
              { label: 'Net Pay', value: 10000, display: 'P10,000' },
              { label: 'Charges', value: 7000, display: 'P7,000', highlight: true },
              { label: 'Gross (17w)', value: 17000, display: 'P17,000' }
            ], { max: 20000, y: 330, h: 220 })
          )
        },
        {
          title: 'Divide by 17 Work Days',
          explain: 'Divide gross wages ($\\text{P}17,000$) by the $17$ days actually worked.',
          latex: String.raw`w = \frac{17000}{17} = \text{P}1,000\text{ / day}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Daily Wage', p.stroke, 16) +
            h.box(165, 145, 270, 90, 'P1,000 / day', { sub: 'P17,000 ÷ 17 work days', border: p.sage, color: p.sage, fill: p.sageSoft, size: 20 })
          )
        }
      ]
    },

    // ==================== [24] rs1-024: Newton's Law of Cooling ====================
    'rs1-024': {
      bare: (p, h) => {
        const sx = t => 95 + t * 65;
        const sy = T => 340 - T * 3.5;
        return h.wrap(
          h.txt(300, 32, 'Object Cooling in 20°F Medium', p.stroke, 15) +
          h.axes(95, 340, 75, 535, 55, 355, 't (min)', 'T (°F)') +
          `<line x1="95" y1="${sy(20)}" x2="520" y2="${sy(20)}" stroke="${p.sage}" stroke-width="2" stroke-dasharray="7 5"/>` +
          h.mono(515, sy(20) - 8, 'Medium = 20°F', p.sage, 12, 'end') +
          h.dot(sx(0), sy(70), p.accent, 5.5) + h.mono(sx(0) + 12, sy(70) - 10, '(0, 70°F)', p.stroke, 12, 'start') +
          h.dot(sx(3), sy(40), p.accent, 5.5) + h.mono(sx(3) + 10, sy(40) - 12, '(3, 40°F)', p.stroke, 12, 'start') +
          `<line x1="${sx(6)}" y1="65" x2="${sx(6)}" y2="340" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
          h.mono(sx(6), 356, 't = 6 min', p.accent, 12)
        );
      },
      steps: [
        {
          title: 'Track Excess Temperature Above the Medium',
          explain: 'Newton\'s Law of Cooling shrinks the **gap above the room temperature** ($\\Delta T = T - 20^\\circ$) by the same percentage over every equal time step.',
          latex: String.raw`\Delta T_0 = 70 - 20 = 50^\circ\text{F},\qquad \Delta T_3 = 40 - 20 = 20^\circ\text{F}`,
          table: {
            caption: 'Excess Temperature Above $20^\\circ\\text{F}$',
            headers: ['Time $t$', 'Temp $T$', 'Gap $\\Delta T = T - 20$', '3-Min Ratio'],
            rows: [
              ['0 min', '70°F', '50°F', '—'],
              ['3 min', '40°F', '20°F', '$20 / 50 = 0.40$']
            ],
            highlightCol: 3
          }
        },
        {
          title: 'Apply the Same 3-Min Factor Again (3 → 6 min)',
          explain: 'From $3$ to $6$ minutes is another equal $3$-minute jump, so the excess temperature shrinks by $0.40$ one more time.',
          latex: String.raw`\Delta T_6 = 20 \times 0.40 = 8^\circ\text{F}`,
          visual: (p, h) => {
            const sx = t => 95 + t * 65;
            const sy = T => 340 - T * 3.5;
            const k = -Math.log(0.4) / 3;
            return h.wrap(
              h.axes(95, 340, 75, 535, 55, 355, 't (min)', 'T (°F)') +
              `<line x1="95" y1="${sy(20)}" x2="520" y2="${sy(20)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
              h.curve(t => [t, 20 + 50 * Math.exp(-k * t)], 0, 6.5, 60, sx, sy, p.accent, 2.6) +
              h.dimLine(sx(0) + 12, sy(70), sx(0) + 12, sy(20), '50°', { kind: 'a', ox: 26, oy: 0 }) +
              h.dimLine(sx(3), sy(40), sx(3), sy(20), '20°', { kind: 'a', ox: 28, oy: 0 }) +
              h.dimLine(sx(6), sy(28), sx(6), sy(20), '8°', { kind: 's', ox: 26, oy: 0 }) +
              h.pill(320, 62, 'Each 3 min: gap × 0.40', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Add Medium Temperature Back',
          explain: 'Add the $20^\\circ\\text{F}$ medium temperature back to the remaining $8^\\circ\\text{F}$ gap.',
          latex: String.raw`T(6) = 20 + 8 = 28^\circ\text{F}`,
          visual: (p, h) => {
            const sx = t => 95 + t * 65;
            const sy = T => 340 - T * 3.5;
            const k = -Math.log(0.4) / 3;
            return h.wrap(
              h.axes(95, 340, 75, 535, 55, 355, 't (min)', 'T (°F)') +
              `<line x1="95" y1="${sy(20)}" x2="520" y2="${sy(20)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
              h.curve(t => [t, 20 + 50 * Math.exp(-k * t)], 0, 6.5, 60, sx, sy, p.stroke, 2.2) +
              h.dot(sx(0), sy(70), p.muted, 4.5) +
              h.dot(sx(3), sy(40), p.muted, 4.5) +
              h.dot(sx(6), sy(28), p.sage, 6.5) +
              h.pill(460, 185, 'T(6) = 28°F', { fill: p.surface, border: p.sage, color: p.sage, size: 14 })
            );
          }
        }
      ]
    },

    // ==================== [25] rs1-025: Volume of Revolution (Washer) ====================
    'rs1-025': {
      bare: (p, h) => {
        const sx = x => 130 + x * 165;
        const sy = y => 325 - y * 60;
        return h.wrap(
          h.axes(130, 325, 85, 530, 45, 355, 'x', 'y') +
          h.curve(x => [x, 2 * x], 0, 2.25, 25, sx, sy, p.stroke, 2.4) +
          h.curve(x => [x, x * x], 0, 2.2, 50, sx, sy, p.accent, 2.4) +
          h.mono(250, 180, 'y = 2x', p.stroke, 13.5) +
          h.mono(380, 255, 'y = x^2', p.accent, 13.5) +
          h.mono(465, 348, 'Rotate about x-axis', p.muted, 12, 'end')
        );
      },
      steps: [
        {
          title: 'Find Intersection Bounds',
          explain: 'Set $x^2 = 2x$ to find where the two curves meet: $x = 0$ and $x = 2$. Between them, the line $y = 2x$ is on top.',
          latex: String.raw`x^2 = 2x \implies x(x - 2) = 0 \implies x = 0,\; x = 2`,
          visual: (p, h) => {
            const sx = x => 130 + x * 165;
            const sy = y => 325 - y * 60;
            return h.wrap(
              h.shadedArea(x => [x, 2 * x], x => [x, x * x], 0, 2, 40, sx, sy, `url(#${h.hid})`) +
              h.axes(130, 325, 85, 530, 45, 355, 'x', 'y') +
              h.curve(x => [x, 2 * x], 0, 2.15, 25, sx, sy, p.stroke, 2.4) +
              h.curve(x => [x, x * x], 0, 2.15, 50, sx, sy, p.accent, 2.4) +
              h.dot(sx(0), sy(0), p.sage, 5.5) + h.mono(sx(0) - 10, sy(0) + 18, '(0, 0)', p.sage, 12, 'end') +
              h.dot(sx(2), sy(4), p.sage, 5.5) + h.mono(sx(2) + 10, sy(4) - 6, '(2, 4)', p.sage, 12, 'start')
            );
          }
        },
        {
          title: 'Set Up the Washer Integral',
          explain: 'Rotating a vertical strip around the x-axis forms a hollow washer with outer radius $R = 2x$ and inner radius $r = x^2$.',
          latex: String.raw`V = \pi \int_0^2 \left[(2x)^2 - (x^2)^2\right]dx = \pi \int_0^2 (4x^2 - x^4)\,dx`,
          visual: (p, h) => {
            const sx = x => 130 + x * 165;
            const sy = y => 325 - y * 60;
            const xm = 1.25;
            return h.wrap(
              h.shadedArea(x => [x, 2 * x], x => [x, x * x], 0, 2, 40, sx, sy, `url(#${h.hid})`) +
              h.axes(130, 325, 85, 530, 45, 355, 'x', 'y') +
              h.curve(x => [x, 2 * x], 0, 2.1, 25, sx, sy, p.stroke, 2.2) +
              h.curve(x => [x, x * x], 0, 2.1, 50, sx, sy, p.accent, 2.2) +
              `<rect x="${(sx(xm) - 6).toFixed(1)}" y="${sy(2 * xm).toFixed(1)}" width="12" height="${(sy(xm * xm) - sy(2 * xm)).toFixed(1)}" fill="${p.sage}" fill-opacity="0.65" stroke="${p.sage}" stroke-width="1.8"/>` +
              `<line x1="${sx(xm)}" y1="${sy(xm * xm)}" x2="${sx(xm)}" y2="${sy(0)}" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="4 4"/>` +
              h.pill(210, 120, 'Outer R = 2x', { fill: p.surface, border: p.stroke, size: 11.5 }) +
              h.pill(440, 245, 'Inner r = x^2', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
            );
          }
        },
        {
          title: 'Integrate and Evaluate',
          explain: 'Evaluate the antiderivative at $x = 2$ and combine the fractions with common denominator $15$.',
          latex: String.raw`V = \pi\left[\frac{4x^3}{3} - \frac{x^5}{5}\right]_0^2 = \pi\left(\frac{32}{3} - \frac{32}{5}\right) = \frac{64\pi}{15}`,
          table: {
            caption: 'Final Volume Evaluation at $x = 2$',
            headers: ['Term', 'Antiderivative', 'Value at $x=2$'],
            rows: [
              ['Outer ($4x^2$)', '$\\frac{4}{3}x^3$', '$\\frac{32}{3} = \\frac{160}{15}$'],
              ['Inner ($-x^4$)', '$-\\frac{1}{5}x^5$', '$-\\frac{32}{5} = -\\frac{96}{15}$'],
              ['Net Volume ($\\times\\pi$)', '—', '$\\frac{64\\pi}{15}$']
            ],
            highlightRow: 2
          }
        }
      ]
    }
  }, 1);
}