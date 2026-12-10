// Visual Step-by-Step Walkthroughs — Batch 2 (rs1-026 to rs1-045, rs2-001 to rs2-005)
if (window.ProblemWalkthroughs) {
  window.ProblemWalkthroughs.register({
    // ==================== [1] rs1-026: Rotating Police Beacon ====================
    'rs1-026': {
      bare: (p, h) => h.wrap(
        `<line x1="90" y1="95" x2="510" y2="95" stroke="${p.stroke}" stroke-width="3.2"/>` +
        h.txt(300, 74, 'Long Straight Wall', p.stroke, 14) +
        `<line x1="250" y1="95" x2="250" y2="305" stroke="${p.grid}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
        h.rightAngle(250, 95, 1, 0, 0, 1, 14, p.muted) +
        h.arrow(250, 305, 415, 98, 'a', 2.6) +
        h.dot(250, 305, p.accent, 6) +
        h.dot(415, 95, p.accent, 5) +
        h.mono(234, 210, '20 ft', p.stroke, 13.5, 'end') +
        h.txt(250, 336, 'Police Car Beacon (1 rev/s)', p.stroke, 13.5) +
        h.mono(435, 122, 'Light Spot', p.accent, 12.5, 'start')
      ),
      steps: [
        {
          title: 'Convert Rotation Speed to Radians/sec',
          explain: 'Calculus trig formulas always require angular speed in **radians per second**. One full revolution equals $2\\pi$ radians.',
          latex: String.raw`\frac{d\theta}{dt} = 1\frac{\text{rev}}{\text{s}} \times 2\pi\frac{\text{rad}}{\text{rev}} = 2\pi\text{ rad/s}`,
          visual: (p, h) => h.wrap(
            `<line x1="90" y1="95" x2="510" y2="95" stroke="${p.stroke}" stroke-width="3"/>` +
            `<line x1="250" y1="95" x2="250" y2="305" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 5"/>` +
            `<line x1="250" y1="95" x2="415" y2="95" stroke="${p.sage}" stroke-width="3.2"/>` +
            h.arrow(250, 305, 415, 98, 'a', 2.6) +
            `<path d="M 250,250 A 55,55 0 0 1 284,262" fill="none" stroke="${p.accent}" stroke-width="2.4"/>` +
            h.mono(272, 240, 'θ', p.accent, 15) +
            h.mono(234, 210, '20 ft', p.stroke, 13, 'end') +
            h.mono(332, 78, 'x = 20 tan θ', p.sage, 13.5) +
            h.pill(440, 295, 'dθ/dt = 2π rad/s', { fill: p.surface, border: p.accent, color: p.accent })
          )
        },
        {
          title: 'Differentiate Position x with Respect to Time',
          explain: 'From the right triangle, $x = 20\\tan\\theta$. Differentiate both sides with respect to time $t$.',
          latex: String.raw`x = 20\tan\theta \implies \frac{dx}{dt} = 20\sec^2\theta\,\frac{d\theta}{dt}`,
          table: {
            caption: 'Related-Rates Pieces',
            headers: ['Quantity', 'Expression', 'At Closest Point ($\\theta = 0$)'],
            rows: [
              ['Wall Distance', '$d = 20\\text{ ft}$', '$20\\text{ ft}$'],
              ['Trig Factor', '$\\sec^2\\theta$', '$\\sec^2(0) = 1$'],
              ['Angular Speed', '$d\\theta/dt$', '$2\\pi\\text{ rad/s}$']
            ],
            highlightRow: 1
          }
        },
        {
          title: 'Evaluate at the Closest Point (θ = 0)',
          explain: 'The beam is closest to the car when it points straight at the wall ($\\theta = 0$, so $\\sec 0 = 1$).',
          latex: String.raw`\frac{dx}{dt} = 20(1)^2(2\pi) = 40\pi\text{ ft/s}`,
          visual: (p, h) => h.wrap(
            `<line x1="90" y1="105" x2="510" y2="105" stroke="${p.stroke}" stroke-width="3"/>` +
            h.arrow(290, 305, 290, 112, 'a', 2.8) +
            h.arrow(290, 105, 420, 105, 's', 3.4) +
            h.dot(290, 305, p.accent, 6) +
            h.dot(290, 105, p.sage, 6) +
            h.mono(272, 210, '20 ft', p.stroke, 13.5, 'end') +
            h.mono(310, 210, 'θ = 0°', p.accent, 13, 'start') +
            h.pill(385, 72, 'dx/dt = 40π ft/s', { fill: p.surface, border: p.sage, color: p.sage, size: 13.5 })
          )
        }
      ]
    },

    // ==================== [2] rs1-027: Max Rectangle in Ellipse ====================
    'rs1-027': {
      bare: (p, h) => {
        const cx = 300, cy = 205, rx = 185, ry = 131;
        const rw = 131, rh = 93;
        return h.wrap(
          h.axes(cx, cy, 75, 525, 40, 365, 'x', 'y') +
          `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          `<rect x="${cx - rw}" y="${cy - rh}" width="${rw * 2}" height="${rh * 2}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
          h.pill(300, 36, 'x^2/200 + y^2/100 = 1', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Read Semi-Axes a and b',
          explain: 'Compare $\\frac{x^2}{200} + \\frac{y^2}{100} = 1$ with $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ to get $a$ and $b$.',
          latex: String.raw`a = \sqrt{200} = 10\sqrt{2} \approx 14.142,\qquad b = \sqrt{100} = 10`,
          visual: (p, h) => {
            const cx = 300, cy = 205, rx = 185, ry = 131;
            return h.wrap(
              h.axes(cx, cy, 75, 525, 40, 365, 'x', 'y') +
              `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              `<line x1="${cx}" y1="${cy}" x2="${cx + rx}" y2="${cy}" stroke="${p.accent}" stroke-width="3.2"/>` +
              `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - ry}" stroke="${p.sage}" stroke-width="3.2"/>` +
              h.pill(cx + 95, cy + 24, 'a = √200 = 10√2', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
              h.pill(cx - 64, cy - 66, 'b = 10', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        },
        {
          title: 'Find Optimal Corner (x, y)',
          explain: 'The rectangle has width $2x$, height $2y$, and area $A = 4xy$. By calculus, maximum area always occurs at $x = \\frac{a}{\\sqrt{2}}$ and $y = \\frac{b}{\\sqrt{2}}$, which simplifies to $A_{\\max} = 2ab$.',
          latex: String.raw`x = \frac{10\sqrt{2}}{\sqrt{2}} = 10,\qquad y = \frac{10}{\sqrt{2}} = 5\sqrt{2}`,
          visual: (p, h) => {
            const cx = 300, cy = 205, rx = 185, ry = 131;
            const rw = 131, rh = 93;
            return h.wrap(
              h.axes(cx, cy, 75, 525, 40, 365, 'x', 'y') +
              `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${p.grid}" stroke-width="2"/>` +
              `<rect x="${cx - rw}" y="${cy - rh}" width="${rw * 2}" height="${rh * 2}" fill="url(#${h.hidSage})" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.dot(cx + rw, cy - rh, p.accent, 5.5) +
              h.pill(cx + rw + 48, cy - rh - 18, '(10, 5√2)', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
              h.mono(cx, cy + rh + 22, 'Width = 2x = 20', p.sage, 12.5) +
              h.mono(cx - rw - 54, cy, '2y = 10√2', p.sage, 12.5)
            );
          }
        },
        {
          title: 'Compute Maximum Area',
          explain: 'Multiply $2ab$ (or $20 \\times 10\\sqrt{2}$) and round to the nearest whole number.',
          latex: String.raw`A_{\max} = 2ab = 2(10\sqrt{2})(10) = 200\sqrt{2} \approx 282.84 \approx 283`,
          table: {
            caption: 'Inscribed Rectangle Dimensions',
            headers: ['Property', 'Formula', 'Value'],
            rows: [
              ['Base ($2x$)', '$\\sqrt{2}\\,a$', '$20$'],
              ['Height ($2y$)', '$\\sqrt{2}\\,b$', '$10\\sqrt{2} \\approx 14.14$'],
              ['Max Area', '$2ab$', '$282.84 \\approx 283$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [3] rs1-028: Gold Spherical Wedge to Bar ====================
    'rs1-028': {
      bare: (p, h) => h.wrap(
        h.txt(175, 48, 'Gold Spherical Wedge', p.stroke, 14) +
        `<circle cx="175" cy="195" r="95" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
        `<path d="M 175,100 A 95,95 0 0 1 258,242 L 175,195 Z" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.5"/>` +
        h.mono(175, 318, 'D = 30 cm · θ = 100°', p.stroke, 12.5) +
        h.arrow(285, 195, 345, 195, 'a', 2.6) +
        h.mono(315, 178, 'Melt', p.accent, 12) +
        h.txt(455, 48, 'Rectangular Bar', p.stroke, 14) +
        `<rect x="365" y="150" width="175" height="90" rx="6" fill="${p.ochreSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<rect x="365" y="150" width="42" height="90" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2"/>` +
        h.mono(386, 265, 'A = 100 cm²', p.accent, 12) +
        h.mono(475, 265, 'L = ?', p.stroke, 13.5)
      ),
      steps: [
        {
          title: 'Find Sphere Radius & Wedge Volume',
          explain: 'A wedge of angle $\\theta = 100^\\circ$ is simply $\\frac{100^\\circ}{360^\\circ}$ of a full sphere. Half of diameter $30\\text{ cm}$ gives $R = 15\\text{ cm}$.',
          latex: String.raw`V_{\text{wedge}} = \frac{100^\circ}{360^\circ}\left(\frac{4}{3}\pi (15)^3\right) = 1250\pi \approx 3,926.99\text{ cm}^3`,
          table: {
            caption: 'Spherical Wedge Volume Calculation',
            headers: ['Quantity', 'Formula / Value'],
            rows: [
              ['Sphere Radius ($R$)', '$30 / 2 = 15\\text{ cm}$'],
              ['Full Sphere Volume', '$\\frac{4}{3}\\pi(15)^3 = 4,500\\pi\\text{ cm}^3$'],
              ['Wedge Fraction', '$100^\\circ / 360^\\circ = 5/18$'],
              ['Wedge Volume ($V$)', '$1,250\\pi = 3,926.99\\text{ cm}^3$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Equate Volumes & Solve for Bar Length',
          explain: 'Melting preserves volume: $V_{\\text{bar}} = A \\cdot L = V_{\\text{wedge}}$. Divide by the $100\\text{ cm}^2$ cross-section.',
          latex: String.raw`L = \frac{V}{A} = \frac{3,926.99}{100} = 39.27\text{ cm}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Volume Conserved: V_wedge = V_bar', p.stroke, 15) +
            `<rect x="110" y="140" width="380" height="105" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            `<rect x="110" y="140" width="76" height="105" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2"/>` +
            h.mono(148, 198, '100 cm²', p.accent, 12.5) +
            h.mono(340, 198, 'V = 3,926.99 cm³', p.stroke, 14) +
            h.dimLine(110, 280, 490, 280, 'L = 39.27 cm', { kind: 's', oy: 18 })
          )
        }
      ]
    },

    // ==================== [4] rs1-029: Open Box Max Volume ====================
    'rs1-029': {
      bare: (p, h) => {
        const x0 = 180, y0 = 70, S = 240, c = 44;
        return h.wrap(
          `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          `<rect x="${x0}" y="${y0}" width="${c}" height="${c}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="4 3"/>` +
          `<rect x="${x0 + S - c}" y="${y0}" width="${c}" height="${c}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="4 3"/>` +
          `<rect x="${x0}" y="${y0 + S - c}" width="${c}" height="${c}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="4 3"/>` +
          `<rect x="${x0 + S - c}" y="${y0 + S - c}" width="${c}" height="${c}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="4 3"/>` +
          `<rect x="${x0 + c}" y="${y0 + c}" width="${S - 2 * c}" height="${S - 2 * c}" fill="none" stroke="${p.muted}" stroke-width="1.4" stroke-dasharray="5 5"/>` +
          h.mono(x0 + c / 2, y0 + c / 2 + 4, 'x', p.accent, 14) +
          h.dimLine(x0, y0 + S + 32, x0 + S, y0 + S + 32, '12 in', { kind: 'k', oy: 18 }) +
          h.mono(x0 - 26, y0 + S / 2, '12 in', p.stroke, 13, 'end')
        );
      },
      steps: [
        {
          title: 'Write Volume in Terms of Cut Size x',
          explain: 'Cutting $x$ from **both ends** of each side leaves a square base of $(12 - 2x)$ and a folded wall height of $x$.',
          latex: String.raw`V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x`,
          visual: (p, h) => {
            const x0 = 180, y0 = 70, S = 240, c = 44;
            return h.wrap(
              `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
              `<rect x="${x0 + c}" y="${y0 + c}" width="${S - 2 * c}" height="${S - 2 * c}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
              `<rect x="${x0}" y="${y0}" width="${c}" height="${c}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2"/>` +
              `<rect x="${x0 + S - c}" y="${y0}" width="${c}" height="${c}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2"/>` +
              `<rect x="${x0}" y="${y0 + S - c}" width="${c}" height="${c}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2"/>` +
              `<rect x="${x0 + S - c}" y="${y0 + S - c}" width="${c}" height="${c}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2"/>` +
              h.txt(300, 185, 'Box Base', p.sage, 14) +
              h.mono(300, 208, '(12 − 2x) × (12 − 2x)', p.sage, 12.5) +
              h.mono(x0 + c / 2, y0 + c / 2 + 4, 'x', p.accent, 14) +
              h.pill(300, 354, 'Height when folded = x', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Differentiate & Set V\'(x) = 0',
          explain: 'Set the derivative to zero to locate the peak of the volume curve. Reject $x = 6$ because cutting $6\\text{ in}$ from both sides leaves zero base.',
          latex: String.raw`V'(x) = 12x^2 - 96x + 144 = 12(x - 2)(x - 6) = 0 \implies x = 2\text{ in}`,
          visual: (p, h) => {
            const sx = x => 95 + x * 70;
            const sy = v => 335 - v * 1.85;
            return h.wrap(
              h.txt(300, 34, 'Box Volume Curve V(x) = x(12 − 2x)²', p.stroke, 14.5) +
              h.axes(95, 335, 75, 535, 55, 355, 'cut x (in)', 'V (in³)') +
              h.curve(x => [x, x * (12 - 2 * x) ** 2], 0, 6, 70, sx, sy, p.accent, 2.8) +
              h.dot(sx(2), sy(128), p.sage, 6) +
              `<line x1="${sx(2)}" y1="${sy(128)}" x2="${sx(2)}" y2="335" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.pill(sx(2) + 85, sy(128) - 10, 'Peak at x = 2 in (V = 128 in³)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
              h.mono(sx(2), 354, '2', p.sage, 13) +
              h.mono(sx(6), 354, '6', p.muted, 12)
            );
          }
        },
        {
          title: 'Remember the Shortcut for Square Sheets',
          explain: 'For any square sheet of side $S$, the optimal corner cutout is always $x = \\frac{S}{6} = \\frac{12}{6} = 2\\text{ in}$.',
          latex: String.raw`x_{\text{opt}} = \frac{S}{6} = \frac{12}{6} = 2\text{ in}`,
          table: {
            caption: 'Compare Cutout Choices',
            headers: ['Cutout $x$', 'Base ($12 - 2x$)', 'Volume $x(12-2x)^2$'],
            rows: [
              ['1 in', '10 in', '$100\\text{ in}^3$'],
              ['2 in', '8 in', '$128\\text{ in}^3$ (Max!)'],
              ['3 in', '6 in', '$108\\text{ in}^3$'],
              ['4 in', '4 in', '$64\\text{ in}^3$']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [5] rs1-030: Motor Installment Payment ====================
    'rs1-030': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Installment Payment Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, '0'], [0.25, '1'], [0.5, '2'], [0.75, '...'], [1, '10 (5 yr)']],
          arrows: [
            { frac: 0, dir: 'up', len: 95, label: 'Cash P9,000', sub: 'Down P2,000', color: 's' },
            { frac: 0.25, dir: 'down', len: 62, label: 'A?', color: 'a' },
            { frac: 0.5, dir: 'down', len: 62, color: 'a' },
            { frac: 1, dir: 'down', len: 62, label: 'A?', color: 'a' }
          ],
          note: '8% compounded semi-annually · payments every 6 months'
        })
      ),
      steps: [
        {
          title: 'Subtract the Down Payment First',
          explain: 'You only finance what you still owe after paying the down payment today.',
          latex: String.raw`P = 9000 - 2000 = \text{P}7,000`,
          visual: (p, h) => h.wrap(
            h.txt(300, 38, 'Cash Price Breakdown', p.stroke, 15) +
            h.barChart([
              { label: 'Cash Price', value: 9000, display: 'P9,000' },
              { label: 'Down Payment', value: 2000, display: 'P2,000' },
              { label: 'Financed (P)', value: 7000, display: 'P7,000', highlight: true }
            ], { max: 10500, y: 330, h: 220 })
          )
        },
        {
          title: 'Convert Rate & Years to 6-Month Periods',
          explain: 'Semi-annually means $m = 2$ periods per year: divide $8\\%$ by $2$ and multiply $5\\text{ years}$ by $2$.',
          latex: String.raw`i = \frac{8\%}{2} = 4\% = 0.04,\qquad n = 5 \times 2 = 10\text{ periods}`,
          table: {
            caption: 'Semi-Annual Annuity Inputs',
            headers: ['Parameter', 'Value'],
            rows: [
              ['Financed Balance ($P$)', 'P7,000'],
              ['Rate per 6 mo ($i$)', '$4\\% = 0.04$'],
              ['Total Payments ($n$)', '$10$ payments']
            ]
          }
        },
        {
          title: 'Solve Ordinary Annuity for Payment A',
          explain: 'Plug $P = 7,000$, $i = 0.04$, and $n = 10$ into the capital recovery formula.',
          latex: String.raw`A = 7000 \cdot \frac{0.04}{1 - (1.04)^{-10}} = \text{P}863.04 \approx \text{P}863`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Equal Semi-Annual Payment', p.stroke, 15) +
            h.box(165, 145, 270, 92, 'P863 / 6 mo', { sub: 'Exact: P863.04 for 10 periods', border: p.sage, color: p.sage, fill: p.sageSoft, size: 20 })
          )
        }
      ]
    },

    // ==================== [6] rs1-031: Ski Lift Payback Period ====================
    'rs1-031': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, 'Project Investment vs. Annual Cash Flows', p.stroke, 15) +
        h.box(65, 125, 200, 95, 'Initial Cost', { sub: 'P2,250,000', border: p.accent, color: p.accent }) +
        h.box(330, 100, 210, 62, '+P500,000 / yr', { sub: 'Gross Revenue', border: p.sage, color: p.sage }) +
        h.box(330, 195, 210, 62, '−P50,000 / yr', { sub: 'O&M Expense', border: p.ochre, color: p.ochre })
      ),
      steps: [
        {
          title: 'Compute Net Annual Cash Inflow',
          explain: 'Subtract annual operating & maintenance costs from gross revenue to see how much profit actually pays back the lifts each year.',
          latex: String.raw`\text{Net Annual Profit} = 500,000 - 50,000 = \text{P}450,000/\text{yr}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Annual Cash Flow Breakdown', p.stroke, 15) +
            h.barChart([
              { label: 'Revenue', value: 500, display: 'P500k' },
              { label: 'Expense', value: 50, display: '−P50k', highlight: true },
              { label: 'Net Profit', value: 450, display: 'P450k / yr' }
            ], { max: 580, y: 330, h: 220 })
          )
        },
        {
          title: 'Divide Initial Cost by Net Annual Profit',
          explain: 'Count how many years of $\\text{P}450,000/\\text{yr}$ it takes to recover $\\text{P}2,250,000$.',
          latex: String.raw`\text{Payback Period} = \frac{2,250,000}{450,000} = 5\text{ years}`,
          visual: (p, h) => {
            const targetY = (330 - (2250 / 2500) * 220).toFixed(1);
            return h.wrap(
              h.txt(300, 36, 'Cumulative Recovery by Year', p.stroke, 15) +
              h.barChart([
                { label: 'Yr 1', value: 450, display: '0.45M' },
                { label: 'Yr 2', value: 900, display: '0.90M' },
                { label: 'Yr 3', value: 1350, display: '1.35M' },
                { label: 'Yr 4', value: 1800, display: '1.80M' },
                { label: 'Yr 5', value: 2250, display: '2.25M', highlight: true }
              ], { max: 2500, y: 330, h: 220 }) +
              `<line x1="70" y1="${targetY}" x2="530" y2="${targetY}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 5"/>` +
              h.pill(180, Number(targetY) - 18, 'Cost Recovered: P2.25M', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
            );
          }
        }
      ]
    },

    // ==================== [7] rs1-032: Spade OR Face Card ====================
    'rs1-032': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, 'Standard 52-Card Deck', p.stroke, 15) +
        `<circle cx="235" cy="205" r="100" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
        `<circle cx="365" cy="205" r="100" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
        h.txt(195, 198, 'Spades', p.accent, 15) +
        h.mono(195, 220, '13 cards', p.muted, 12) +
        h.txt(405, 198, 'Face Cards', p.sage, 15) +
        h.mono(405, 220, 'J, Q, K (12)', p.muted, 12) +
        h.mono(300, 208, '?', p.stroke, 18)
      ),
      steps: [
        {
          title: 'Spot the Overlap (Spade Face Cards)',
          explain: 'Three cards—**Jack, Queen, and King of Spades**—belong to BOTH circles. If you just add $13 + 12$, you count those $3$ cards twice!',
          latex: String.raw`n(S \cap F) = 3 \quad (\text{J}\spadesuit,\;\text{Q}\spadesuit,\;\text{K}\spadesuit)`,
          visual: (p, h) => h.wrap(
            h.txt(300, 38, 'Venn Diagram: Subtract the Double-Counted Overlap', p.stroke, 14.5) +
            `<circle cx="235" cy="205" r="102" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
            `<circle cx="365" cy="205" r="102" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            h.txt(186, 196, 'Other Spades', p.accent, 13) +
            h.mono(186, 218, '10', p.accent, 18) +
            h.txt(414, 196, 'Other Faces', p.sage, 13) +
            h.mono(414, 218, '9', p.sage, 18) +
            h.pill(300, 205, '3 | J♠ Q♠ K♠', { fill: p.surface, border: p.stroke, size: 11.5 })
          )
        },
        {
          title: 'Apply Addition Rule & Convert to %',
          explain: 'Count the union $13 + 12 - 3 = 22$ favorable cards, then divide by $52$.',
          latex: String.raw`P(S \cup F) = \frac{13 + 12 - 3}{52} = \frac{22}{52} = 0.4231 = 42.31\%`,
          table: {
            caption: 'Union Probability Breakdown',
            headers: ['Group', 'Cards', 'Probability'],
            rows: [
              ['All Spades', '13', '$13/52$'],
              ['All Face Cards', '12', '$12/52$'],
              ['Minus Overlap', '$-3$', '$-3/52$'],
              ['Spade OR Face', '22', '$22/52 = 42.31\\%$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [8] rs1-033: Polytropic Expansion Index ====================
    'rs1-033': {
      bare: (p, h) => {
        const sx = v => 95 + (v / 0.25) * 420;
        const sy = T => 335 - ((T - 250) / 200) * 240;
        return h.wrap(
          h.txt(300, 34, 'Polytropic Gas Expansion (State 1 → State 2)', p.stroke, 14.5) +
          h.axes(95, 335, 75, 535, 55, 355, 'V (m³)', 'T') +
          h.curve(v => [v, 420 * (0.06 / v) ** 0.285], 0.06, 0.21, 50, sx, sy, p.accent, 2.8) +
          h.dot(sx(0.06), sy(420), p.accent, 5.5) +
          h.mono(sx(0.06) + 12, sy(420) - 8, '1: (0.06 m³, 147°C)', p.stroke, 12, 'start') +
          h.dot(sx(0.21), sy(294), p.sage, 5.5) +
          h.mono(sx(0.21) - 10, sy(294) - 12, '2: (0.21 m³, 21°C)', p.stroke, 12, 'end')
        );
      },
      steps: [
        {
          title: 'Convert Temperatures to Absolute Kelvin (K)',
          explain: 'Gas laws **never** work in Celsius—always add $273$ first!',
          latex: String.raw`T_1 = 147 + 273 = 420\text{ K},\qquad T_2 = 21 + 273 = 294\text{ K}`,
          table: {
            caption: 'Absolute State Table',
            headers: ['State', 'Volume ($V$)', 'Temp (°C)', 'Absolute Temp (K)'],
            rows: [
              ['State 1', '$0.06\\text{ m}^3$', '$147^\\circ\\text{C}$', '$420\\text{ K}$'],
              ['State 2', '$0.21\\text{ m}^3$', '$21^\\circ\\text{C}$', '$294\\text{ K}$'],
              ['Ratio', '$V_2/V_1 = 3.5$', '—', '$T_1/T_2 = 1.4286$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Use Polytropic T-V Relation',
          explain: 'For any polytropic process of an ideal gas, $T V^{n-1} = \\text{constant}$. Take natural logs to bring the exponent $(n-1)$ down.',
          latex: String.raw`\frac{T_1}{T_2} = \left(\frac{V_2}{V_1}\right)^{n-1} \implies n - 1 = \frac{\ln(T_1/T_2)}{\ln(V_2/V_1)}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Solving for Exponent (n − 1)', p.stroke, 15) +
            h.box(85, 130, 185, 78, 'ln(420 / 294)', { sub: '= 0.35667', border: p.accent, color: p.accent }) +
            h.mono(300, 174, '÷', p.stroke, 24) +
            h.box(330, 130, 185, 78, 'ln(0.21 / 0.06)', { sub: '= 1.25276', border: p.sage, color: p.sage }) +
            h.pill(300, 275, 'n − 1 = 0.2847', { fill: p.surface, border: p.stroke })
          )
        },
        {
          title: 'Add 1 to Get Index n',
          explain: 'Don\'t forget the final $+1$ step: $n = (n - 1) + 1$.',
          latex: String.raw`n = 1 + 0.2847 = 1.285`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Polytropic Index n', p.stroke, 16) +
            h.box(170, 145, 260, 90, 'n = 1.285', { sub: 'Between isothermal (1.0) & adiabatic (1.4)', border: p.sage, color: p.sage, fill: p.sageSoft, size: 22 })
          )
        }
      ]
    },

    // ==================== [9] rs1-034: Equation of Value (Focal Date Yr 6) ====================
    'rs1-034': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Debt Consolidation Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, 'Yr 0'], [0.375, 'Yr 3'], [0.75, 'Yr 6'], [1, 'Yr 8']],
          arrows: [
            { frac: 0.375, dir: 'down', len: 70, label: 'P500', color: 'a' },
            { frac: 0.75, dir: 'up', len: 92, label: 'X = ?', color: 's', dashed: true },
            { frac: 1, dir: 'down', len: 86, label: 'P800', color: 'a' }
          ],
          note: '14% compounded semi-annually · single payment at Year 6'
        })
      ),
      steps: [
        {
          title: 'Find Semi-Annual Rate & Shift Counts',
          explain: 'Money compounds twice a year ($i = 7\\%$ per 6 months). Move **both** debts to the focal date at Year 6.',
          latex: String.raw`i = \frac{14\%}{2} = 7\%,\quad \text{Yr 3}\to\text{6: } +6\text{ periods},\quad \text{Yr 8}\to\text{6: } -4\text{ periods}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 34, 'Moving Both Debts to Focal Date (Year 6)', p.stroke, 14.5) +
            h.cashFlow({
              ticks: [[0, 'Yr 0'], [0.375, 'Yr 3'], [0.75, 'Yr 6'], [1, 'Yr 8']],
              arrows: [
                { frac: 0.375, dir: 'down', len: 64, label: 'P500', color: 'a' },
                { frac: 0.75, dir: 'up', len: 94, label: 'X', color: 's' },
                { frac: 1, dir: 'down', len: 80, label: 'P800', color: 'a' }
              ],
              note: 'Forward = multiply by (1.07)^(+6) · Backward = multiply by (1.07)^(-4)'
            }) +
            h.arrow(255, 290, 395, 290, 'a', 2.2) +
            h.mono(325, 310, '+6 periods', p.accent, 11.5) +
            h.arrow(512, 290, 422, 290, 's', 2.2) +
            h.mono(470, 310, '−4 periods', p.sage, 11.5)
          )
        },
        {
          title: 'Evaluate Both Shifted Amounts & Sum',
          explain: 'Compound P500 forward 6 periods, discount P800 back 4 periods, and add them at Year 6.',
          latex: String.raw`X = 500(1.07)^6 + 800(1.07)^{-4} = 750.37 + 610.32 = \text{P}1,360.68`,
          table: {
            caption: 'Value of Each Obligation at Year 6',
            headers: ['Debt', 'Shift to Yr 6', 'Formula', 'Value at Yr 6'],
            rows: [
              ['P500 (Yr 3)', 'Forward 3 yr (+6)', '$500(1.07)^6$', 'P750.37'],
              ['P800 (Yr 8)', 'Back 2 yr (−4)', '$800(1.07)^{-4}$', 'P610.32'],
              ['Single Payment', '—', 'Sum at Yr 6', 'P1,360.68']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [10] rs1-035: Identify Conic 3xy = 7 ====================
    'rs1-035': {
      bare: (p, h) => {
        const sx = x => 300 + x * 42;
        const sy = y => 205 - y * 42;
        return h.wrap(
          h.axes(300, 205, 80, 520, 35, 370, 'x', 'y') +
          h.curve(x => [x, 7 / (3 * x)], 0.65, 4.8, 50, sx, sy, p.accent, 2.8) +
          h.curve(x => [x, 7 / (3 * x)], -4.8, -0.65, 50, sx, sy, p.accent, 2.8) +
          h.pill(165, 62, '3xy = 7  →  y = 7/(3x)', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Match General Conic Coefficients',
          explain: 'Compare $3xy - 7 = 0$ with $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$. Notice $x^2$ and $y^2$ are missing ($A = 0$, $C = 0$), while $B = 3$.',
          latex: String.raw`A = 0,\qquad B = 3,\qquad C = 0`,
          table: {
            caption: 'Conic Classification Rule ($\\Delta = B^2 - 4AC$)',
            headers: ['Discriminant $\\Delta$', 'Conic Type'],
            rows: [
              ['$\\Delta < 0$', 'Ellipse (or Circle)'],
              ['$\\Delta = 0$', 'Parabola'],
              ['$\\Delta > 0$', 'Hyperbola']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Compute Discriminant B² − 4AC',
          explain: 'Since $B^2 - 4AC = 9 > 0$, $3xy = 7$ is a **hyperbola** (specifically a rectangular hyperbola whose asymptotes are the $x$- and $y$-axes).',
          latex: String.raw`B^2 - 4AC = 3^2 - 4(0)(0) = 9 > 0 \implies \text{Hyperbola}`,
          visual: (p, h) => {
            const sx = x => 300 + x * 42;
            const sy = y => 205 - y * 42;
            return h.wrap(
              h.axes(300, 205, 80, 520, 35, 370, 'x', 'y') +
              h.curve(x => [x, 7 / (3 * x)], 0.65, 4.8, 50, sx, sy, p.sage, 3) +
              h.curve(x => [x, 7 / (3 * x)], -4.8, -0.65, 50, sx, sy, p.sage, 3) +
              h.pill(425, 110, 'Two open branches', { fill: p.surface, border: p.sage, color: p.sage, size: 12 }) +
              h.pill(170, 305, 'Δ = 9 > 0 → Hyperbola', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        }
      ]
    },

    // ==================== [11] rs1-036: Rate of Discount ====================
    'rs1-036': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Discounted Bank Loan (1 Year)', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, 'Today (t = 0)'], [1, 'End of Year 1']],
          arrows: [
            { frac: 0, dir: 'up', len: 84, label: 'Cash P1,850', color: 's' },
            { frac: 1, dir: 'down', len: 98, label: 'Repay P2,000', color: 'a' }
          ],
          note: 'Bank deducts interest upfront (discounted loan)'
        })
      ),
      steps: [
        {
          title: 'Find the Discount Amount (D)',
          explain: 'The bank took its interest out upfront—the gap between what you sign for ($\\text{P}2,000$) and what you walk away with ($\\text{P}1,850$).',
          latex: String.raw`D = F - P = 2000 - 1850 = \text{P}150`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Upfront Bank Discount', p.stroke, 15) +
            h.barChart([
              { label: 'Face Value (F)', value: 2000, display: 'P2,000' },
              { label: 'Cash Received (P)', value: 1850, display: 'P1,850' },
              { label: 'Discount (D)', value: 150, display: 'P150', highlight: true }
            ], { max: 2300, y: 330, h: 220 })
          )
        },
        {
          title: 'Divide Discount by Future Face Value',
          explain: 'Key distinction: **rate of discount** $d$ divides by the *final* face value ($\\text{P}2,000$), whereas interest rate $i$ divides by the *cash received* ($\\text{P}1,850$).',
          latex: String.raw`d = \frac{D}{F} = \frac{150}{2000} = 0.075 = 7.50\%`,
          table: {
            caption: 'Discount Rate vs. Interest Rate Trap',
            headers: ['Rate Type', 'Formula', 'Value'],
            rows: [
              ['Rate of Discount ($d$)', '$D / F = 150 / 2000$', '7.50%  (Asked!)'],
              ['Rate of Interest ($i$)', '$D / P = 150 / 1850$', '8.11%']
            ],
            highlightRow: 0
          }
        }
      ]
    },

    // ==================== [12] rs1-037: Machine Cash Price ====================
    'rs1-037': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Machine Payment Schedule', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, '0'], [0.25, '1'], [0.5, '2'], [0.75, '...'], [1, '60 mo']],
          arrows: [
            { frac: 0, dir: 'down', len: 88, label: 'Down P40,000', color: 's' },
            { frac: 0.25, dir: 'down', len: 56, label: 'P5k', color: 'a' },
            { frac: 0.5, dir: 'down', len: 56, color: 'a' },
            { frac: 1, dir: 'down', len: 56, label: 'P5k', color: 'a' }
          ],
          note: '12% compounded monthly · 5 years (60 monthly payments)'
        })
      ),
      steps: [
        {
          title: 'Convert to Monthly Rate & Months',
          explain: 'Divide $12\\%$ by $12$ months to get $1\\%$ per month, and multiply $5\\text{ years}$ by $12$ to get $60$ payments.',
          latex: String.raw`i = \frac{12\%}{12} = 1\% = 0.01,\qquad n = 5 \times 12 = 60\text{ months}`,
          table: {
            caption: 'Monthly Annuity Inputs',
            headers: ['Item', 'Value'],
            rows: [
              ['Down Payment ($DP$)', 'P40,000'],
              ['Monthly Payment ($A$)', 'P5,000'],
              ['Monthly Rate ($i$)', '$1\\% = 0.01$'],
              ['Payments ($n$)', '60 months']
            ]
          }
        },
        {
          title: 'Find Present Worth of the 60 Monthly Payments',
          explain: 'Discount all $60$ payments of $\\text{P}5,000$ back to today using the ordinary annuity formula.',
          latex: String.raw`P_{\text{ann}} = 5000 \cdot \frac{1 - (1.01)^{-60}}{0.01} = 5000(44.95504) = \text{P}224,775.19`,
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Present Value of 60 Monthly Payments', p.stroke, 15) +
            h.box(75, 140, 185, 84, '60 × P5,000', { sub: 'P300,000 nominal', border: p.stroke }) +
            h.arrow(270, 182, 335, 182, 'a', 2.4) +
            h.mono(302, 165, 'Discount', p.accent, 11.5) +
            h.box(345, 140, 195, 84, 'P224,775.19', { sub: 'Worth Today', border: p.accent, color: p.accent, fill: p.accentSoft })
          )
        },
        {
          title: 'Add the Down Payment',
          explain: 'Cash price equals the down payment paid today **plus** the present worth of all monthly installments.',
          latex: String.raw`\text{Cash Price} = 40,000 + 224,775.19 = \text{P}264,775.19`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Total Cash Price Composition', p.stroke, 15) +
            h.barChart([
              { label: 'Down Payment', value: 40000, display: 'P40,000' },
              { label: 'PW of Installments', value: 224775.19, display: 'P224,775' },
              { label: 'Cash Price', value: 264775.19, display: 'P264,775.19', highlight: true }
            ], { max: 300000, y: 330, h: 220 })
          )
        }
      ]
    },

    // ==================== [13] rs1-038: Escribed Circle Perimeter ====================
    'rs1-038': {
      bare: (p, h) => {
        const A = [100, 295], B = [245, 295], C = [175, 150];
        return h.wrap(
          `<line x1="175" y1="150" x2="430" y2="55" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
          `<line x1="100" y1="295" x2="475" y2="295" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
          `<polygon points="${A} ${B} ${C}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
          `<circle cx="322" cy="198" r="97" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
          h.mono(172, 316, 'c = 40', p.stroke, 12.5) +
          h.mono(122, 215, 'a = 30', p.stroke, 12.5, 'end') +
          h.mono(222, 224, 'b = 35', p.accent, 12.5, 'start') +
          h.txt(348, 198, 'Escribed Circle', p.accent, 13) +
          h.mono(348, 218, 'tangent to b = 35', p.muted, 11.5)
        );
      },
      steps: [
        {
          title: 'Find Semi-Perimeter & Triangle Area (Heron)',
          explain: 'First compute $s = \\frac{a+b+c}{2}$ and the triangle area $A$ using Heron\'s formula.',
          latex: String.raw`s = \frac{30 + 35 + 40}{2} = 52.5,\qquad A = \sqrt{52.5(22.5)(17.5)(12.5)} = 508.33\text{ cm}^2`,
          table: {
            caption: 'Heron\'s Formula Pieces',
            headers: ['Term', 'Calculation', 'Value'],
            rows: [
              ['$s$', '$(30+35+40)/2$', '52.5'],
              ['$s - a$', '$52.5 - 30$', '22.5'],
              ['$s - b$', '$52.5 - 35$', '17.5'],
              ['$s - c$', '$52.5 - 40$', '12.5'],
              ['Area ($A$)', '$\\sqrt{258,398.44}$', '$508.33\\text{ cm}^2$']
            ],
            highlightRow: 4
          }
        },
        {
          title: 'Compute Exradius Tangent to Side b = 35',
          explain: 'An escribed circle tangent to side $b$ has radius $r_b = \\frac{A}{s - b}$ (notice how similar it is to inradius $r = \\frac{A}{s}$!).',
          latex: String.raw`r_b = \frac{A}{s - b} = \frac{508.329}{52.5 - 35} = \frac{508.329}{17.5} = 29.047\text{ cm}`,
          visual: (p, h) => {
            const A = [100, 295], B = [245, 295], C = [175, 150];
            return h.wrap(
              `<polygon points="${A} ${B} ${C}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2" stroke-linejoin="round"/>` +
              `<circle cx="322" cy="198" r="97" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
              `<line x1="322" y1="198" x2="322" y2="295" stroke="${p.accent}" stroke-width="3"/>` +
              h.dot(322, 198, p.accent, 5) +
              h.pill(388, 248, 'r_b = 29.05 cm', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
              h.mono(172, 245, 'A = 508.33', p.stroke, 12)
            );
          }
        },
        {
          title: 'Calculate the Circle\'s Perimeter (Circumference)',
          explain: 'Multiply $r_b$ by $2\\pi$ to get the perimeter of the escribed circle.',
          latex: String.raw`C = 2\pi r_b = 2\pi(29.0474) = 182.51\text{ cm}`,
          visual: (p, h) => h.wrap(
            `<circle cx="300" cy="200" r="115" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="3.4"/>` +
            `<line x1="300" y1="200" x2="415" y2="200" stroke="${p.stroke}" stroke-width="2.2"/>` +
            h.dot(300, 200, p.stroke, 5) +
            h.mono(356, 188, 'r = 29.05 cm', p.stroke, 12.5) +
            h.pill(300, 350, 'Perimeter = 2πr = 182.51 cm', { fill: p.surface, border: p.sage, color: p.sage, size: 13.5 })
          )
        }
      ]
    },

    // ==================== [14] rs1-039: Extension Ladder ====================
    'rs1-039': {
      bare: (p, h) => h.wrap(
        `<line x1="185" y1="55" x2="185" y2="330" stroke="${p.stroke}" stroke-width="3.2"/>` +
        `<line x1="150" y1="330" x2="475" y2="330" stroke="${p.stroke}" stroke-width="2.4"/>` +
        h.rightAngle(185, 330, 1, 0, 0, -1, 16, p.stroke) +
        `<line x1="185" y1="166" x2="308" y2="330" stroke="${p.accent}" stroke-width="3.2"/>` +
        `<line x1="185" y1="84" x2="308" y2="330" stroke="${p.sage}" stroke-width="2.6" stroke-dasharray="7 5"/>` +
        h.mono(246, 354, '3 m (fixed)', p.stroke, 13) +
        h.mono(268, 256, '5 m', p.accent, 13.5, 'start') +
        h.dimLine(152, 84, 152, 166, '+2 m', { kind: 's', ox: -36, oy: 0 }) +
        h.mono(288, 172, 'New L = ?', p.sage, 13, 'start')
      ),
      steps: [
        {
          title: 'Find Initial Wall Height (3-4-5 Triangle)',
          explain: 'With base $3\\text{ m}$ and ladder $5\\text{ m}$, Pythagoras gives an initial height of $4\\text{ m}$.',
          latex: String.raw`h_1 = \sqrt{5^2 - 3^2} = \sqrt{16} = 4\text{ m}`,
          visual: (p, h) => h.wrap(
            `<line x1="185" y1="65" x2="185" y2="330" stroke="${p.stroke}" stroke-width="3"/>` +
            `<line x1="150" y1="330" x2="450" y2="330" stroke="${p.stroke}" stroke-width="2.2"/>` +
            `<polygon points="185,330 308,330 185,166" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.8"/>` +
            h.rightAngle(185, 330, 1, 0, 0, -1, 15, p.stroke) +
            h.mono(168, 250, 'h₁ = 4 m', p.accent, 13.5, 'end') +
            h.mono(246, 352, '3 m', p.stroke, 13) +
            h.mono(262, 238, '5 m', p.accent, 13.5, 'start')
          )
        },
        {
          title: 'Add 2 Meters & Find New Ladder Length',
          explain: 'The new top sits at $h_2 = 4 + 2 = 6\\text{ m}$, while the base stays at $3\\text{ m}$. Apply Pythagoras again.',
          latex: String.raw`h_2 = 4 + 2 = 6\text{ m} \implies L_2 = \sqrt{3^2 + 6^2} = \sqrt{45} \approx 6.71\text{ m}`,
          visual: (p, h) => h.wrap(
            `<line x1="185" y1="55" x2="185" y2="330" stroke="${p.stroke}" stroke-width="3"/>` +
            `<line x1="150" y1="330" x2="450" y2="330" stroke="${p.stroke}" stroke-width="2.2"/>` +
            `<polygon points="185,330 308,330 185,84" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.8"/>` +
            h.rightAngle(185, 330, 1, 0, 0, -1, 15, p.stroke) +
            h.mono(168, 208, 'h₂ = 6 m', p.sage, 13.5, 'end') +
            h.mono(246, 352, '3 m', p.stroke, 13) +
            h.pill(355, 182, 'L₂ = √45 = 6.71 m', { fill: p.surface, border: p.sage, color: p.sage })
          )
        },
        {
          title: 'Subtract Original 5 m to Get Extension',
          explain: 'The question asks **how much it should be extended**—subtract the original $5\\text{ m}$ length.',
          latex: String.raw`\Delta L = 6.71 - 5 = 1.71\text{ m}`,
          table: {
            caption: 'Ladder Comparison',
            headers: ['Position', 'Base', 'Height', 'Ladder Length'],
            rows: [
              ['Before', '3 m', '4 m', '5.00 m'],
              ['After (+2 m)', '3 m', '6 m', '6.71 m'],
              ['Extension ($\\Delta L$)', '—', '+2 m', '+1.71 m']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [15] rs1-040: 5-Level Salary Reduction ====================
    'rs1-040': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, '5 Salary Levels (+5% Per Step)', p.stroke, 15) +
        h.barChart([
          { label: 'Lvl 1', value: 100, display: 'L1' },
          { label: 'Lvl 2', value: 105, display: 'L2', highlight: true },
          { label: 'Lvl 3', value: 110.25, display: 'L3' },
          { label: 'Lvl 4', value: 115.76, display: 'L4' },
          { label: 'Lvl 5', value: 121.55, display: 'L5 (Now)', highlight: true }
        ], { max: 138, y: 320, h: 210 }) +
        h.pill(300, 366, 'Drop from Level 5 → Level 2 = P3,000 / mo', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
      ),
      steps: [
        {
          title: 'Relate Level 5 to Level 2 (3 Steps)',
          explain: 'Going up from Level 2 to Level 5 is **3 steps** of $+5\\%$, so $S_5 = S_2(1.05)^3$. Going backwards, $S_2 = S_5(1.05)^{-3}$.',
          latex: String.raw`S_2 = \frac{S_5}{(1.05)^3} \approx 0.863838\,S_5`,
          table: {
            caption: 'Geometric Progression Multiplier',
            headers: ['Level', 'Steps Below Lvl 5', 'Fraction of Present Salary $S_5$'],
            rows: [
              ['Level 5 (Present)', '0', '$1.0000\\,S_5$'],
              ['Level 4', '1', '$(1.05)^{-1}S_5 = 0.9524\\,S_5$'],
              ['Level 3', '2', '$(1.05)^{-2}S_5 = 0.9070\\,S_5$'],
              ['Level 2 (Reduced)', '3', '$(1.05)^{-3}S_5 = 0.8638\\,S_5$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Set the Drop Equal to P3,000 & Solve',
          explain: 'The cut is $1 - 0.863838 = 13.6162\\%$ of the employee\'s present salary, which equals $\\text{P}3,000$.',
          latex: String.raw`S_5\left(1 - 1.05^{-3}\right) = 3000 \implies S_5 = \frac{3000}{0.1361624} = \text{P}22,032.50`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Salary Drop Verification', p.stroke, 15) +
            h.barChart([
              { label: 'Level 2 (New)', value: 19032.5, display: 'P19,032.50' },
              { label: 'Cut (−13.6%)', value: 3000, display: 'P3,000' },
              { label: 'Level 5 (Now)', value: 22032.5, display: 'P22,032.50', highlight: true }
            ], { max: 25500, y: 330, h: 220 })
          )
        }
      ]
    },

    // ==================== [16] rs1-041: Water Around 8 Marbles in Cube ====================
    'rs1-041': {
      bare: (p, h) => {
        const x0 = 190, y0 = 78, S = 220, r = 55;
        return h.wrap(
          h.txt(300, 42, 'Front View of 2 × 2 × 2 Packed Marbles', p.stroke, 14.5) +
          `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.6"/>` +
          `<circle cx="${x0 + r}" cy="${y0 + r}" r="${r}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
          `<circle cx="${x0 + 3 * r}" cy="${y0 + r}" r="${r}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
          `<circle cx="${x0 + r}" cy="${y0 + 3 * r}" r="${r}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
          `<circle cx="${x0 + 3 * r}" cy="${y0 + 3 * r}" r="${r}" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
          h.dimLine(x0, y0 + S + 30, x0 + S, y0 + S + 30, '60 mm (2 marbles wide)', { kind: 'k', oy: 18 }) +
          h.mono(300, 376, '8 identical marbles total (2 front + 2 back per layer)', p.muted, 11.5)
        );
      },
      steps: [
        {
          title: 'Find One Marble\'s Radius',
          explain: 'Eight equal spheres pack in a $2 \\times 2 \\times 2$ grid. Two marble diameters span the $60\\text{ mm}$ side, so each marble has diameter $30\\text{ mm}$ and radius $15\\text{ mm}$.',
          latex: String.raw`2d = 60\text{ mm} \implies d = 30\text{ mm} \implies r = 15\text{ mm}`,
          visual: (p, h) => {
            const x0 = 190, y0 = 80, S = 220, r = 55;
            return h.wrap(
              `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              `<circle cx="${x0 + r}" cy="${y0 + r}" r="${r}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
              `<circle cx="${x0 + 3 * r}" cy="${y0 + r}" r="${r}" fill="${p.surface}" stroke="${p.grid}" stroke-width="1.8"/>` +
              `<circle cx="${x0 + r}" cy="${y0 + 3 * r}" r="${r}" fill="${p.surface}" stroke="${p.grid}" stroke-width="1.8"/>` +
              `<circle cx="${x0 + 3 * r}" cy="${y0 + 3 * r}" r="${r}" fill="${p.surface}" stroke="${p.grid}" stroke-width="1.8"/>` +
              `<line x1="${x0 + r}" y1="${y0 + r}" x2="${x0 + 2 * r}" y2="${y0 + r}" stroke="${p.accent}" stroke-width="3"/>` +
              h.dot(x0 + r, y0 + r, p.accent, 4.5) +
              h.pill(x0 + r, y0 - 18, 'd = 30 mm → r = 15 mm', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
            );
          }
        },
        {
          title: 'Compute Cube Volume & Total Marble Volume',
          explain: 'Find the volume of the whole $60\\text{ mm}$ cube and the volume taken up by all $8$ spheres.',
          latex: String.raw`V_{\text{cube}} = 60^3 = 216,000\text{ mm}^3,\qquad V_{\text{8 marbles}} = 8\left(\frac{4}{3}\pi \cdot 15^3\right) = 113,097.34\text{ mm}^3`,
          table: {
            caption: 'Volume Accounting',
            headers: ['Region', 'Formula', 'Volume ($\\text{mm}^3$)'],
            rows: [
              ['Cube Container', '$60^3$', '216,000.00'],
              ['8 Marbles', '$8 \\times \\frac{4}{3}\\pi(15)^3$', '113,097.34'],
              ['Water (Gaps)', '$V_{\\text{cube}} - V_{\\text{marbles}}$', '102,902.66']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Subtract to Get Water Volume',
          explain: 'Water fills every empty gap left around the $8$ marbles (about $47.6\\%$ of the cube!).',
          latex: String.raw`V_{\text{water}} = 216,000 - 113,097.34 = 102,902.66\text{ mm}^3`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Space Inside the 60 mm Cube', p.stroke, 15) +
            h.barChart([
              { label: 'Cube Total', value: 216, display: '216,000' },
              { label: '8 Marbles (52.4%)', value: 113.1, display: '113,097' },
              { label: 'Water (47.6%)', value: 102.9, display: '102,903', highlight: true }
            ], { max: 245, y: 330, h: 220 })
          )
        }
      ]
    },

    // ==================== [17] rs1-042: Distance by Integrating Velocity ====================
    'rs1-042': {
      bare: (p, h) => {
        const sx = t => 95 + (t / 0.6) * 430;
        const sy = v => 335 - (v / 28) * 255;
        const f = t => 12 * t ** 4 + 7 / t;
        return h.wrap(
          h.axes(95, 335, 75, 535, 45, 355, 't (s)', 'v (cm/s)') +
          h.curve(t => [t, f(t)], 0.27, 0.54, 60, sx, sy, p.accent, 2.8) +
          `<line x1="${sx(0.3)}" y1="75" x2="${sx(0.3)}" y2="335" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
          `<line x1="${sx(0.5)}" y1="75" x2="${sx(0.5)}" y2="335" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
          h.mono(sx(0.3), 354, '0.3 s', p.stroke, 12) +
          h.mono(sx(0.5), 354, '0.5 s', p.stroke, 12) +
          h.pill(375, 72, 'v(t) = 12t^4 + 7/t', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Integrate Velocity to Get Distance',
          explain: 'Distance traveled is the area under the velocity curve: $s = \\int v(t)\\,dt$. Recall $\\int \\frac{1}{t}\\,dt = \\ln t$.',
          latex: String.raw`s = \int_{0.3}^{0.5}\left(12t^4 + \frac{7}{t}\right)dt = \left[\frac{12}{5}t^5 + 7\ln t\right]_{0.3}^{0.5}`,
          table: {
            caption: 'Antiderivative of Each Term',
            headers: ['Velocity Term', 'Integral'],
            rows: [
              ['$12t^4$', '$\\frac{12}{5}t^5 = 2.4\\,t^5$'],
              ['$\\frac{7}{t}$', '$7\\ln t$']
            ]
          }
        },
        {
          title: 'Plug In Upper & Lower Time Limits',
          explain: 'Evaluate each piece from $t = 0.3$ to $t = 0.5$ and add them together.',
          latex: String.raw`s = 2.4(0.5^5 - 0.3^5) + 7\ln\!\left(\frac{0.5}{0.3}\right) = 0.0692 + 3.5758 = 3.64\text{ cm}`,
          visual: (p, h) => {
            const sx = t => 95 + (t / 0.6) * 430;
            const sy = v => 335 - (v / 28) * 255;
            const f = t => 12 * t ** 4 + 7 / t;
            return h.wrap(
              h.shadedArea(t => [t, f(t)], t => [t, 0], 0.3, 0.5, 40, sx, sy, `url(#${h.hidSage})`) +
              h.axes(95, 335, 75, 535, 45, 355, 't (s)', 'v (cm/s)') +
              h.curve(t => [t, f(t)], 0.27, 0.54, 60, sx, sy, p.accent, 2.8) +
              h.mono(sx(0.3), 354, '0.3', p.sage, 12.5) +
              h.mono(sx(0.5), 354, '0.5', p.sage, 12.5) +
              h.pill(sx(0.4), 245, 'Area = 3.64 cm', { fill: p.surface, border: p.sage, color: p.sage, size: 13 })
            );
          }
        }
      ]
    },

    // ==================== [18] rs1-043: Father & Son Ages ====================
    'rs1-043': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, 'Age Problem Timeline', p.stroke, 15) +
        h.numberLine(
          [
            { frac: 0.12, label: '−5 yrs', dot: true, above: 'F = 3 × S' },
            { frac: 0.36, label: 'Today', dot: true, above: 'F, S' },
            { frac: 0.66, label: '+10 yrs', dot: true, above: 'F = 2 × S' },
            { frac: 0.90, label: '+15 yrs', dot: true, highlight: true, above: 'S + 15 = ?' }
          ],
          { y: 215 }
        )
      ),
      steps: [
        {
          title: 'Build an Age Table Around Present Ages',
          explain: 'Let $F$ and $S$ be their ages **today**. Shift both ages by the exact same number of years for past and future snapshots.',
          latex: String.raw`F - 5 = 3(S - 5),\qquad F + 10 = 2(S + 10)`,
          table: {
            caption: 'Past, Present, and Future Ages',
            headers: ['Time', 'Father', 'Son', 'Given Relation'],
            rows: [
              ['5 years ago', '$F - 5$', '$S - 5$', '$F - 5 = 3(S - 5)$'],
              ['Today', '$F$', '$S$', '—'],
              ['10 years later', '$F + 10$', '$S + 10$', '$F + 10 = 2(S + 10)$'],
              ['15 years later', '$F + 15$', '$S + 15$', 'Find $S + 15$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Solve Both Equations for Present Son Age S',
          explain: 'Express $F$ from each equation and set them equal to each other.',
          latex: String.raw`3S - 10 = 2S + 10 \implies S = 20\text{ yrs old (today)}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 44, 'Equate Both Expressions for Father\'s Age F', p.stroke, 14.5) +
            h.box(75, 130, 185, 76, 'F = 3S − 10', { sub: 'from 5 yrs ago', border: p.accent, color: p.accent }) +
            h.mono(300, 174, '=', p.stroke, 24) +
            h.box(340, 130, 185, 76, 'F = 2S + 10', { sub: 'from +10 yrs', border: p.sage, color: p.sage }) +
            h.pill(300, 275, 'Present Ages: Son = 20 · Father = 50', { fill: p.surface, border: p.stroke })
          )
        },
        {
          title: 'Add 15 Years for the Final Question',
          explain: 'Careful! Don\'t pick 20—the problem asks for the son\'s age **15 years from now**.',
          latex: String.raw`\text{Son in 15 years} = 20 + 15 = 35\text{ years old}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Son\'s Age Progression', p.stroke, 15) +
            h.barChart([
              { label: '5 Yrs Ago', value: 15, display: '15' },
              { label: 'Today', value: 20, display: '20' },
              { label: '+10 Yrs', value: 30, display: '30' },
              { label: '+15 Yrs', value: 35, display: '35 yrs', highlight: true }
            ], { max: 42, y: 330, h: 215 })
          )
        }
      ]
    },

    // ==================== [19] rs1-044: Two Towers Elevation Angles ====================
    'rs1-044': {
      bare: (p, h) => h.wrap(
        `<line x1="70" y1="330" x2="530" y2="330" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<rect x="135" y="242" width="24" height="88" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<rect x="435" y="70" width="28" height="260" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<line x1="159" y1="242" x2="435" y2="242" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
        `<line x1="159" y1="242" x2="435" y2="70" stroke="${p.accent}" stroke-width="2.2"/>` +
        `<line x1="435" y1="330" x2="159" y2="242" stroke="${p.sage}" stroke-width="2.2"/>` +
        h.mono(122, 290, 'h = ?', p.accent, 14, 'end') +
        h.mono(478, 200, '140 m', p.sage, 14, 'start') +
        h.mono(218, 230, '46°', p.accent, 13) +
        h.mono(384, 320, '28°', p.sage, 13) +
        h.txt(147, 354, 'Tower A', p.stroke, 12.5) +
        h.txt(449, 354, 'Tower B', p.stroke, 12.5)
      ),
      steps: [
        {
          title: 'Write Horizontal Distance d from Lower Triangle',
          explain: 'Both right triangles share the **same horizontal distance $d$** between the towers. Start with the $28^\\circ$ triangle at the ground.',
          latex: String.raw`\tan 28^\circ = \frac{h}{d} \implies d = \frac{h}{\tan 28^\circ}`,
          visual: (p, h) => h.wrap(
            `<line x1="70" y1="330" x2="530" y2="330" stroke="${p.stroke}" stroke-width="2.2"/>` +
            `<polygon points="159,330 435,330 159,242" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
            h.rightAngle(159, 330, 1, 0, 0, -1, 14, p.sage) +
            h.mono(144, 288, 'h', p.accent, 15, 'end') +
            h.mono(297, 352, 'd = h / tan 28°', p.sage, 13.5) +
            h.mono(378, 320, '28°', p.sage, 13.5)
          )
        },
        {
          title: 'Use Upper 46° Triangle to Eliminate d',
          explain: 'The upper vertical leg is $(140 - h)$ and its base is the same $d$. Substitute $d = \\frac{h}{\\tan 28^\\circ}$.',
          latex: String.raw`140 - h = d\tan 46^\circ = h\left(\frac{\tan 46^\circ}{\tan 28^\circ}\right) = 1.9476\,h`,
          visual: (p, h) => h.wrap(
            `<line x1="70" y1="330" x2="530" y2="330" stroke="${p.grid}" stroke-width="1.8"/>` +
            `<polygon points="159,242 435,242 435,70" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
            h.rightAngle(435, 242, -1, 0, 0, -1, 14, p.accent) +
            h.mono(452, 160, '140 − h', p.accent, 13.5, 'start') +
            h.mono(297, 264, 'Same d', p.stroke, 13) +
            h.mono(216, 228, '46°', p.accent, 13.5)
          )
        },
        {
          title: 'Solve for Tower A Height h',
          explain: 'Move $h$ to the right side and divide $140$ by $(1 + 1.9476)$.',
          latex: String.raw`2.9476\,h = 140 \implies h = \frac{140}{2.9476} = 47.5\text{ m}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Tower Heights Comparison', p.stroke, 15) +
            h.barChart([
              { label: 'Tower A', value: 47.5, display: '47.5 m', highlight: true },
              { label: 'Height Diff', value: 92.5, display: '92.5 m' },
              { label: 'Tower B', value: 140, display: '140 m' }
            ], { max: 160, y: 330, h: 220 })
          )
        }
      ]
    },

    // ==================== [20] rs1-045: Tangent Line to Hyperbola ====================
    'rs1-045': {
      bare: (p, h) => {
        const sx = x => 260 + x * 46;
        const sy = y => 285 - y * 36;
        return h.wrap(
          h.axes(260, 285, 70, 530, 35, 360, 'x', 'y') +
          h.curve(x => [x, Math.sqrt((3 * x * x + 4 * x + 25) / 2)], -3.4, 3.8, 70, sx, sy, p.accent, 2.6) +
          h.dot(sx(1), sy(4), p.sage, 6) +
          h.pill(sx(1) + 56, sy(4) - 22, 'P(1, 4)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 }) +
          h.pill(175, 58, '3x^2 - 2y^2 + 4x + 25 = 0', { fill: p.surface, border: p.stroke, size: 11.5 })
        );
      },
      steps: [
        {
          title: 'Find Slope Using Implicit Differentiation',
          explain: 'Differentiate every term with respect to $x$ (multiply $y$-derivatives by $y\'$), then plug in $(x, y) = (1, 4)$.',
          latex: String.raw`6x - 4yy' + 4 = 0 \implies y' = \frac{6(1) + 4}{4(4)} = \frac{10}{16} = \frac{5}{8}`,
          table: {
            caption: 'Derivative at $P(1, 4)$',
            headers: ['Term', 'Derivative', 'At $(1, 4)$'],
            rows: [
              ['$3x^2$', '$6x$', '$6$'],
              ['$-2y^2$', '$-4y y\'$', '$-16 y\'$'],
              ['$+4x$', '$+4$', '$+4$'],
              ['Slope $m$', '$y\' = (6+4)/16$', '$5/8$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Write Point-Slope Tangent Equation',
          explain: 'Plug $m = \\frac{5}{8}$ and $(1, 4)$ into $y - y_1 = m(x - x_1)$, then clear the fraction.',
          latex: String.raw`y - 4 = \frac{5}{8}(x - 1) \implies 8y - 32 = 5x - 5 \implies 5x - 8y + 27 = 0`,
          visual: (p, h) => {
            const sx = x => 260 + x * 46;
            const sy = y => 285 - y * 36;
            return h.wrap(
              h.axes(260, 285, 70, 530, 35, 360, 'x', 'y') +
              h.curve(x => [x, Math.sqrt((3 * x * x + 4 * x + 25) / 2)], -3.4, 3.8, 70, sx, sy, p.stroke, 2.2) +
              h.curve(x => [x, (5 * x + 27) / 8], -3.6, 4.4, 20, sx, sy, p.sage, 3) +
              h.dot(sx(1), sy(4), p.accent, 6) +
              h.pill(405, 86, '5x − 8y + 27 = 0 (m = 5/8)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [21] rs2-001: Hyperbola Distance Between Foci ====================
    'rs2-001': {
      bare: (p, h) => {
        const cx = 300, cy = 205, a = 92, b = 74;
        return h.wrap(
          h.axes(cx, cy, 70, 530, 45, 360, 'x', 'y') +
          `<rect x="${cx - a}" y="${cy - b}" width="${2 * a}" height="${2 * b}" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
          h.curve(t => [cx + a * Math.cosh(t), cy - b * Math.sinh(t)], -1.15, 1.15, 40, x => x, y => y, p.accent, 2.6) +
          h.curve(t => [cx - a * Math.cosh(t), cy - b * Math.sinh(t)], -1.15, 1.15, 40, x => x, y => y, p.accent, 2.6) +
          h.dimLine(cx - a, cy + b + 24, cx + a, cy + b + 24, '2a = 10 m', { kind: 'a', oy: 18 }) +
          h.mono(cx - a - 14, cy - b / 2, '2b = 8 m', p.sage, 12.5, 'end')
        );
      },
      steps: [
        {
          title: 'Halve Both Axis Lengths for a and b',
          explain: 'The full transverse axis is $2a = 10\\text{ m}$ and the full conjugate axis is $2b = 8\\text{ m}$. Always divide by $2$ first!',
          latex: String.raw`a = \frac{10}{2} = 5\text{ m},\qquad b = \frac{8}{2} = 4\text{ m}`,
          table: {
            caption: 'Hyperbola Semi-Axes',
            headers: ['Axis', 'Full Length', 'Semi-Length'],
            rows: [
              ['Transverse', '$2a = 10\\text{ m}$', '$a = 5\\text{ m}$'],
              ['Conjugate', '$2b = 8\\text{ m}$', '$b = 4\\text{ m}$']
            ]
          }
        },
        {
          title: 'Find Focal Distance c (Plus Sign for Hyperbola!)',
          explain: 'In a hyperbola, the foci sit *outside* the vertices, so $c$ is the hypotenuse: $c^2 = a^2 + b^2$.',
          latex: String.raw`c = \sqrt{5^2 + 4^2} = \sqrt{41} \approx 6.403\text{ m}`,
          visual: (p, h) => {
            const cx = 300, cy = 205, a = 92, b = 74, c = 118;
            return h.wrap(
              h.axes(cx, cy, 70, 530, 45, 360, 'x', 'y') +
              `<polygon points="${cx},${cy} ${cx + a},${cy} ${cx + a},${cy - b}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
              `<circle cx="${cx}" cy="${cy}" r="${c}" fill="none" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 5"/>` +
              h.dot(cx + c, cy, p.sage, 6) + h.dot(cx - c, cy, p.sage, 6) +
              h.mono(cx + a / 2, cy + 18, 'a = 5', p.accent, 12.5) +
              h.mono(cx + a + 12, cy - b / 2, 'b = 4', p.accent, 12.5, 'start') +
              h.mono(cx + a / 2 - 12, cy - b / 2 - 10, 'c = √41', p.sage, 12.5) +
              h.mono(cx + c, cy + 20, 'F₂', p.sage, 13) +
              h.mono(cx - c, cy + 20, 'F₁', p.sage, 13)
            );
          }
        },
        {
          title: 'Double c for Distance Between Both Foci',
          explain: 'One focus is at $+c$ and the other at $-c$, so the total distance between them is $2c$.',
          latex: String.raw`\text{Distance } F_1 F_2 = 2c = 2(6.403) = 12.8\text{ m}`,
          visual: (p, h) => {
            const cx = 300, cy = 205, c = 135;
            return h.wrap(
              h.axes(cx, cy, 70, 530, 55, 350, 'x', 'y') +
              h.dot(cx - c, cy, p.sage, 6.5) +
              h.dot(cx + c, cy, p.sage, 6.5) +
              h.mono(cx - c, cy - 18, 'F₁ (−6.40)', p.sage, 12.5) +
              h.mono(cx + c, cy - 18, 'F₂ (+6.40)', p.sage, 12.5) +
              h.dimLine(cx - c, cy + 45, cx + c, cy + 45, '2c = 12.8 m', { kind: 's', oy: 20 })
            );
          }
        }
      ]
    },

    // ==================== [22] rs2-002: Difference of Two Vectors ====================
    'rs2-002': {
      bare: (p, h) => {
        const ox = 160, oy = 305, s = 12;
        const ax = ox + 15 * s, ay = oy;
        const bx = ox + 20 * s * 0.5, by = oy - 20 * s * Math.sin(Math.PI / 3);
        return h.wrap(
          h.arrow(ox, oy, ax, ay, 'a', 3) +
          h.arrow(ox, oy, bx, by, 's', 3) +
          `<path d="M ${ox + 52},${oy} A 52,52 0 0 0 ${ox + 26},${(oy - 45).toFixed(1)}" fill="none" stroke="${p.stroke}" stroke-width="2"/>` +
          h.dot(ox, oy, p.stroke, 5) +
          h.mono(ox + 68, oy - 22, '60°', p.stroke, 13.5) +
          h.mono((ox + ax) / 2, oy + 26, 'A = 15', p.accent, 14) +
          h.mono((ox + bx) / 2 - 22, (oy + by) / 2, 'B = 20', p.sage, 14, 'end')
        );
      },
      steps: [
        {
          title: 'Connect the Tips for Vector Difference A − B',
          explain: 'When $\\vec{A}$ and $\\vec{B}$ start at the same tail, their **difference** $\\vec{A} - \\vec{B}$ is the third side closing the triangle between their two tips!',
          latex: String.raw`|\vec{A} - \vec{B}|^2 = A^2 + B^2 - 2AB\cos 60^\circ`,
          visual: (p, h) => {
            const ox = 160, oy = 305, s = 12;
            const ax = ox + 15 * s, ay = oy;
            const bx = ox + 20 * s * 0.5, by = oy - 20 * s * Math.sin(Math.PI / 3);
            return h.wrap(
              `<polygon points="${ox},${oy} ${ax},${ay} ${bx.toFixed(1)},${by.toFixed(1)}" fill="${p.accentSoft}" stroke="none"/>` +
              h.arrow(ox, oy, ax, ay, 'k', 2.4) +
              h.arrow(ox, oy, bx, by, 'k', 2.4) +
              h.arrow(bx.toFixed(1), by.toFixed(1), ax, ay, 'a', 3.4) +
              h.mono(ox + 64, oy - 20, '60°', p.stroke, 13) +
              h.mono((ox + ax) / 2, oy + 24, 'A = 15', p.stroke, 13) +
              h.mono((ox + bx) / 2 - 18, (oy + by) / 2, 'B = 20', p.stroke, 13, 'end') +
              h.pill(385, 190, 'A − B = ?', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Evaluate Using Law of Cosines',
          explain: 'Substitute $A = 15$, $B = 20$, and $\\cos 60^\\circ = 0.5$. (Notice: difference uses **minus**, resultant sum uses **plus**.)',
          latex: String.raw`|\vec{A} - \vec{B}| = \sqrt{15^2 + 20^2 - 2(15)(20)(0.5)} = \sqrt{325} = 18.03\text{ units}`,
          table: {
            caption: 'Law of Cosines Evaluation',
            headers: ['Term', 'Value'],
            rows: [
              ['$A^2$', '$15^2 = 225$'],
              ['$B^2$', '$20^2 = 400$'],
              ['$-2AB\\cos 60^\\circ$', '$-2(15)(20)(0.5) = -300$'],
              ['$|\\vec{A} - \\vec{B}|$', '$\\sqrt{325} = 18.03$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [23] rs2-003: Polar Triangle Perimeter ====================
    'rs2-003': {
      bare: (p, h) => {
        const ox = 150, oy = 325, s = 17;
        const ax = ox + 10 * s * Math.cos(15 * Math.PI / 180);
        const ay = oy - 10 * s * Math.sin(15 * Math.PI / 180);
        const bx = ox + 15 * s * Math.cos(75 * Math.PI / 180);
        const by = oy - 15 * s * Math.sin(75 * Math.PI / 180);
        return h.wrap(
          h.axes(ox, oy, 95, 515, 45, 355, '0°', '90°') +
          `<polygon points="${ox},${oy} ${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
          h.dot(ox, oy, p.stroke, 5) +
          h.dot(ax, ay, p.accent, 5.5) +
          h.dot(bx, by, p.sage, 5.5) +
          h.mono(ox - 10, oy + 20, '(0, 0°)', p.muted, 12, 'end') +
          h.pill(ax + 54, ay, '(10, 15°)', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 }) +
          h.pill(bx + 54, by - 8, '(15, 75°)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      steps: [
        {
          title: 'Find the Included Angle at the Origin',
          explain: 'Two sides already start at the origin with lengths $r_1 = 10$ and $r_2 = 15$. The angle between them is simply the difference of their polar angles!',
          latex: String.raw`\theta = 75^\circ - 15^\circ = 60^\circ`,
          visual: (p, h) => {
            const ox = 150, oy = 325, s = 17;
            const ax = ox + 10 * s * Math.cos(15 * Math.PI / 180);
            const ay = oy - 10 * s * Math.sin(15 * Math.PI / 180);
            const bx = ox + 15 * s * Math.cos(75 * Math.PI / 180);
            const by = oy - 15 * s * Math.sin(75 * Math.PI / 180);
            return h.wrap(
              `<polygon points="${ox},${oy} ${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
              `<path d="M ${(ox + 60 * Math.cos(15 * Math.PI / 180)).toFixed(1)},${(oy - 60 * Math.sin(15 * Math.PI / 180)).toFixed(1)} A 60,60 0 0 0 ${(ox + 60 * Math.cos(75 * Math.PI / 180)).toFixed(1)},${(oy - 60 * Math.sin(75 * Math.PI / 180)).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="2.8"/>` +
              h.mono(ox + 68, oy - 48, '60°', p.accent, 15) +
              h.mono(258, 316, '10', p.stroke, 14) +
              h.mono(164, 195, '15', p.stroke, 14, 'end') +
              h.mono(305, 178, 'c = ?', p.accent, 15, 'start')
            );
          }
        },
        {
          title: 'Find the Third Side Using Law of Cosines',
          explain: 'Use $c = \\sqrt{a^2 + b^2 - 2ab\\cos 60^\\circ}$—no need to convert polar coordinates to rectangular!',
          latex: String.raw`c = \sqrt{10^2 + 15^2 - 2(10)(15)\cos 60^\circ} = \sqrt{175} \approx 13.23`,
          table: {
            caption: 'Triangle Side Lengths',
            headers: ['Side', 'How Found', 'Length'],
            rows: [
              ['$OA$', 'Polar radius $r_1$', '10.00'],
              ['$OB$', 'Polar radius $r_2$', '15.00'],
              ['$AB$', 'Law of Cosines ($\\theta = 60^\\circ$)', '13.23'],
              ['Perimeter', '$10 + 15 + 13.23$', '38.23 units']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [24] rs2-004: Hollow Steel Tube Outside Diameter ====================
    'rs2-004': {
      bare: (p, h) => h.wrap(
        h.txt(300, 38, 'Hollow Steel Tube Cross-Section', p.stroke, 15) +
        `<circle cx="245" cy="208" r="112" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        `<circle cx="245" cy="208" r="89.6" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        h.dimLine(133, 344, 357, 344, 'D_o = ?', { kind: 'a', oy: 18 }) +
        h.mono(376, 170, 'Wall t = 0.1 D_o', p.accent, 13, 'start') +
        h.mono(376, 206, 'Load P = 500 kN', p.stroke, 13, 'start') +
        h.mono(376, 240, 'Stress σ = 140 MPa', p.sage, 13, 'start')
      ),
      steps: [
        {
          title: 'Find Required Metal Area from σ = P / A',
          explain: 'Use consistent millimeter units: $1\\text{ MPa} = 1\\text{ N/mm}^2$ and $500\\text{ kN} = 500,000\\text{ N}$.',
          latex: String.raw`A = \frac{P}{\sigma} = \frac{500,000\text{ N}}{140\text{ N/mm}^2} = 3,571.43\text{ mm}^2`,
          table: {
            caption: 'Consistent N-mm Units ($1\\text{ MPa} = 1\\text{ N/mm}^2$)',
            headers: ['Quantity', 'Given', 'N-mm Unit'],
            rows: [
              ['Tensile Load ($P$)', '$500\\text{ kN}$', '$500,000\\text{ N}$'],
              ['Allowable Stress ($\\sigma$)', '$140\\text{ MPa}$', '$140\\text{ N/mm}^2$'],
              ['Required Area ($A$)', '$P / \\sigma$', '$3,571.43\\text{ mm}^2$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Express Ring Area in Terms of D_o',
          explain: 'Watch out for the wall on **both sides**! The inside diameter loses $2t$: $D_i = D_o - 2(0.1 D_o) = 0.8 D_o$.',
          latex: String.raw`A = \frac{\pi}{4}\left(D_o^2 - (0.8 D_o)^2\right) = \frac{\pi}{4}(0.36\,D_o^2) = 0.09\pi D_o^2`,
          visual: (p, h) => h.wrap(
            `<circle cx="300" cy="198" r="115" fill="url(#${h.hid})" stroke="${p.stroke}" stroke-width="2.4"/>` +
            `<circle cx="300" cy="198" r="92" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
            h.dimLine(208, 198, 392, 198, 'D_i = 0.8 D_o', { kind: 'a', oy: -18 }) +
            h.mono(196, 178, 't', p.stroke, 13) +
            h.mono(404, 178, 't', p.stroke, 13) +
            h.pill(300, 354, 'Ring Area = (π/4)(1 − 0.64) D_o² = 0.09π D_o²', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
          )
        },
        {
          title: 'Solve for Outside Diameter D_o',
          explain: 'Set $0.09\\pi D_o^2 = 3,571.43$ and take the square root. Round up slightly for safety to match the standard size.',
          latex: String.raw`D_o = \sqrt{\frac{3,571.43}{0.09\pi}} = \sqrt{12,631.3} = 112.4\text{ mm} \approx 113\text{ mm}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Required Tube Size', p.stroke, 15) +
            h.box(165, 145, 270, 92, 'D_o = 113 mm', { sub: 'Exact: 112.39 mm (t = 11.3 mm)', border: p.sage, color: p.sage, fill: p.sageSoft, size: 20 })
          )
        }
      ]
    },

    // ==================== [25] rs2-005: Family of Lines Through (h, k) ====================
    'rs2-005': {
      bare: (p, h) => {
        const px = 315, py = 185;
        let lines = '';
        [-2.2, -0.9, -0.3, 0.35, 1.0, 2.4].forEach(m => {
          const dx = 185 / Math.sqrt(1 + m * m);
          const dy = m * dx;
          lines += `<line x1="${(px - dx).toFixed(1)}" y1="${(py + dy).toFixed(1)}" x2="${(px + dx).toFixed(1)}" y2="${(py - dy).toFixed(1)}" stroke="${p.accent}" stroke-width="1.8" opacity="0.72"/>`;
        });
        return h.wrap(
          h.axes(145, 315, 75, 530, 40, 355, 'x', 'y') +
          lines +
          h.dot(px, py, p.sage, 6.5) +
          h.pill(px + 54, py - 24, '(h, k)', { fill: p.surface, border: p.sage, color: p.sage, size: 13 }) +
          h.txt(300, 36, 'All Straight Lines Passing Through Fixed Point (h, k)', p.stroke, 14)
        );
      },
      steps: [
        {
          title: 'Write the Point-Slope Equation',
          explain: 'Every non-vertical line through $(h, k)$ obeys $y - k = m(x - h)$, where the slope $m$ is the single arbitrary constant that changes from line to line.',
          latex: String.raw`y - k = m(x - h)`,
          visual: (p, h) => {
            const px = 260, py = 230, qx = 420, qy = 125;
            return h.wrap(
              h.axes(130, 325, 75, 530, 45, 355, 'x', 'y') +
              `<line x1="150" y1="302" x2="480" y2="85" stroke="${p.accent}" stroke-width="2.8"/>` +
              `<polyline points="${px},${py} ${qx},${py} ${qx},${qy}" fill="none" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>` +
              h.dot(px, py, p.stroke, 5.5) + h.mono(px - 10, py - 12, '(h, k)', p.stroke, 12.5, 'end') +
              h.dot(qx, qy, p.accent, 5.5) + h.mono(qx + 10, qy - 8, '(x, y)', p.accent, 12.5, 'start') +
              h.mono((px + qx) / 2, py + 20, 'x − h', p.sage, 13) +
              h.mono(qx + 12, (py + qy) / 2, 'y − k', p.sage, 13, 'start')
            );
          }
        },
        {
          title: 'Differentiate & Eliminate Slope m',
          explain: 'Differentiating with respect to $x$ gives $y\' = m$. Replace $m$ with $y\'$ in the line equation and solve for $y\'$ so no arbitrary constant remains!',
          latex: String.raw`y' = m \implies y - k = y'(x - h) \implies y' = \frac{y - k}{x - h}`,
          table: {
            caption: 'Eliminating the Arbitrary Constant $m$',
            headers: ['Step', 'Equation'],
            rows: [
              ['1. Family equation', '$y - k = m(x - h)$'],
              ['2. Differentiate', '$y\' = m$'],
              ['3. Eliminate $m$', '$y\' = \\frac{y - k}{x - h}$']
            ],
            highlightRow: 2
          }
        }
      ]
    }
  }, 2);
}