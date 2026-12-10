// Visual Step-by-Step Walkthroughs — Batch 6 (rs3-37 to rs3-45, rs4-01 to rs4-16)
if (window.ProblemWalkthroughs) {
  window.ProblemWalkthroughs.register({
    // ==================== [1] rs3-37: Centroid ȳ Between y² = x and y = x − 6 ====================
    'rs3-37': {
      bare: (p, h) => {
        const sx = x => 115 + x * 39;
        const sy = y => 225 - y * 48;
        return h.wrap(
          h.axes(115, 225, 80, 525, 45, 360, 'x', 'y') +
          h.curve(y => [y * y, y], -2.3, 3.25, 60, sx, sy, p.accent, 2.6) +
          h.curve(y => [y + 6, y], -2.4, 3.25, 20, sx, sy, p.sage, 2.6) +
          h.mono(235, 118, 'y² = x', p.accent, 13.5) +
          h.mono(435, 275, 'y = x − 6', p.sage, 13.5)
        );
      },
      steps: [
        {
          title: 'Find Intersection y-Limits',
          explain: 'Rewrite the line as $x = y + 6$ and equate it to $x = y^2$. Horizontal strips run cleanly from $y = -2$ to $y = 3$.',
          latex: String.raw`y^2 = y + 6 \implies (y - 3)(y + 2) = 0 \implies y = -2,\; y = 3`,
          visual: (p, h) => {
            const sx = x => 115 + x * 39;
            const sy = y => 225 - y * 48;
            return h.wrap(
              h.shadedArea(y => [y + 6, y], y => [y * y, y], -2, 3, 50, sx, sy, `url(#${h.hid})`) +
              h.axes(115, 225, 80, 525, 45, 360, 'x', 'y') +
              h.curve(y => [y * y, y], -2.1, 3.15, 55, sx, sy, p.accent, 2.5) +
              h.curve(y => [y + 6, y], -2.2, 3.15, 20, sx, sy, p.sage, 2.5) +
              h.dot(sx(4), sy(-2), p.stroke, 5.5) + h.mono(sx(4) + 12, sy(-2) + 14, '(4, −2)', p.stroke, 12, 'start') +
              h.dot(sx(9), sy(3), p.stroke, 5.5) + h.mono(sx(9) - 10, sy(3) - 14, '(9, 3)', p.stroke, 12, 'end')
            );
          }
        },
        {
          title: 'Spot the Vertical Symmetry About y = 1/2',
          explain: 'Strip width $w(y) = y + 6 - y^2$ is a symmetric arch between its roots $y = -2$ and $y = 3$, so its balance height $\\bar{y}$ sits right at the midpoint!',
          latex: String.raw`\bar{y} = \frac{-2 + 3}{2} = \frac{1}{2}`,
          visual: (p, h) => {
            const sx = x => 115 + x * 39;
            const sy = y => 225 - y * 48;
            return h.wrap(
              h.shadedArea(y => [y + 6, y], y => [y * y, y], -2, 3, 50, sx, sy, `url(#${h.hidSage})`) +
              h.axes(115, 225, 80, 525, 45, 360, 'x', 'y') +
              h.curve(y => [y * y, y], -2.1, 3.15, 55, sx, sy, p.stroke, 2.2) +
              h.curve(y => [y + 6, y], -2.2, 3.15, 20, sx, sy, p.stroke, 2.2) +
              `<line x1="${sx(0.25)}" y1="${sy(0.5)}" x2="${sx(6.5)}" y2="${sy(0.5)}" stroke="${p.accent}" stroke-width="2.6" stroke-dasharray="6 4"/>` +
              h.pill(425, sy(0.5) - 24, 'Balance line: ȳ = 1/2', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Confirm With Direct Integration',
          explain: 'Integrating $A$ and $M_x$ from $-2$ to $3$ confirms $\\bar{y} = \\frac{M_x}{A} = \\frac{1}{2}$.',
          latex: String.raw`A = \frac{125}{6},\qquad M_x = \int_{-2}^{3} y(y + 6 - y^2)\,dy = \frac{125}{12} \implies \bar{y} = \frac{125/12}{125/6} = \frac{1}{2}`,
          table: {
            caption: 'Direct Integral Verification',
            headers: ['Quantity', 'Integral on $[-2, 3]$', 'Exact Value'],
            rows: [
              ['Area ($A$)', '$\\int (y + 6 - y^2)\\,dy$', '$125/6$'],
              ['Moment ($M_x$)', '$\\int y(y + 6 - y^2)\\,dy$', '$125/12$'],
              ['Centroid ($\\bar{y}$)', '$M_x / A$', '$1/2$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [2] rs3-38: Simple Interest Loan Principal ====================
    'rs3-38': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Simple Interest Loan Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, '0 mo'], [0.5, '7.5 mo'], [1, '15 mo']],
          arrows: [
            { frac: 0, dir: 'up', len: 76, label: 'P = ?', color: 'a', dashed: true },
            { frac: 1, dir: 'down', len: 100, label: 'P12,000', color: 's' }
          ],
          note: '16.8% annual simple interest · 15-month loan'
        })
      ),
      steps: [
        {
          title: 'Convert 15 Months to Years & Find Total Interest %',
          explain: 'Convert $15$ months to $n = \\frac{15}{12} = 1.25\\text{ years}$, then multiply by the $16.8\\%$ annual rate.',
          latex: String.raw`n = \frac{15}{12} = 1.25\text{ yr} \implies i \cdot n = (0.168)(1.25) = 0.21\;(21\%)`,
          table: {
            caption: 'Simple Interest Accumulation Factor',
            headers: ['Parameter', 'Value'],
            rows: [
              ['Payment ($F$)', 'P12,000'],
              ['Time ($n$)', '$15/12 = 1.25\\text{ yr}$'],
              ['Interest Factor ($in$)', '$0.168 \\times 1.25 = 0.21$'],
              ['Total Factor ($1 + in$)', '$1.21$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Divide Repayment by 1.21',
          explain: 'Since $F = P(1 + in)$, divide $\\text{P}12,000$ by $1.21$ to recover the original principal.',
          latex: String.raw`P = \frac{12,000}{1.21} = \text{P}9,917.36 \approx \text{P}9,917`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Principal vs. Simple Interest (21%)', p.stroke, 15) +
            h.barChart([
              { label: 'Principal (P)', value: 9917, display: 'P9,917', highlight: true },
              { label: 'Interest (21%)', value: 2083, display: 'P2,083' },
              { label: 'Payment (F)', value: 12000, display: 'P12,000' }
            ], { max: 13800, y: 330, h: 220 })
          )
        }
      ]
    },

    // ==================== [3] rs3-39: Quarterly Compound Accumulation ====================
    'rs3-39': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Quarterly Compounding Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, 'Year 0'], [0.5, 'Year 2.5'], [1, 'Year 5']],
          arrows: [
            { frac: 0, dir: 'down', len: 74, label: 'P3,000', color: 'k' },
            { frac: 1, dir: 'up', len: 104, label: 'F = ?', color: 'a', dashed: true }
          ],
          note: '11% nominal rate compounded quarterly (m = 4)'
        })
      ),
      steps: [
        {
          title: 'Convert Rate & Years to Quarters',
          explain: 'Quarterly means $m = 4$: divide the $11\\%$ rate by $4$ and multiply $5\\text{ years}$ by $4$.',
          latex: String.raw`i = \frac{11\%}{4} = 2.75\% = 0.0275,\qquad n = 5 \times 4 = 20\text{ quarters}`,
          table: {
            caption: 'Quarterly Parameters ($m = 4$)',
            headers: ['Quantity', 'Annual', 'Quarterly'],
            rows: [
              ['Principal ($P$)', 'P3,000', 'P3,000'],
              ['Rate ($i$)', '11% / yr', '$2.75\\% = 0.0275$'],
              ['Periods ($n$)', '5 years', '$20$ quarters']
            ],
            highlightCol: 2
          }
        },
        {
          title: 'Compound Forward 20 Quarters',
          explain: 'Multiply $\\text{P}3,000$ by $(1.0275)^{20} \\approx 1.72043$.',
          latex: String.raw`F = 3000(1.0275)^{20} = \text{P}5,161.28`,
          visual: (p, h) => {
            const sx = y => 100 + y * 80;
            const sy = v => 335 - (v / 5800) * 240;
            return h.wrap(
              h.txt(300, 32, 'Growth Over 5 Years (20 Quarters)', p.stroke, 15) +
              h.axes(100, 335, 80, 530, 55, 355, 'Years', 'Value (P)') +
              h.curve(y => [y, 3000 * Math.pow(1.0275, 4 * y)], 0, 5, 50, sx, sy, p.sage, 2.8) +
              h.dot(sx(0), sy(3000), p.stroke, 5) +
              h.dot(sx(5), sy(5161.28), p.sage, 6) +
              h.pill(405, 86, 'F = P5,161.28', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [4] rs3-40: Effective Interest Rate (5% Quarterly) ====================
    'rs3-40': {
      bare: (p, h) => h.wrap(
        h.txt(300, 48, '5% Nominal Compounded Quarterly', p.stroke, 15) +
        h.box(70, 140, 100, 68, 'Q1', { sub: '+1.25%' }) +
        h.box(190, 140, 100, 68, 'Q2', { sub: '+1.25%' }) +
        h.box(310, 140, 100, 68, 'Q3', { sub: '+1.25%' }) +
        h.box(430, 140, 100, 68, 'Q4', { sub: '+1.25%' }) +
        h.mono(300, 272, 'Find effective annual interest rate i_e', p.muted, 13)
      ),
      steps: [
        {
          title: 'Ignore Extra Dollar Amounts — Use Only r and m!',
          explain: 'The P15,000 and P18,302.85 are extra details—effective annual rate depends **only** on nominal rate $r = 5\\%$ and compounding frequency $m = 4$.',
          latex: String.raw`i_e = \left(1 + \frac{0.05}{4}\right)^4 - 1 = (1.0125)^4 - 1 = 0.050945 = 5.09\%`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Nominal vs. Effective Annual Rate', p.stroke, 15) +
            h.barChart([
              { label: 'Nominal (r)', value: 5.0, display: '5.00%' },
              { label: 'Effective (i_e)', value: 5.09, display: '5.09%', highlight: true }
            ], { max: 6.2, y: 330, h: 215 })
          )
        }
      ]
    },

    // ==================== [5] rs3-41: Machine Cash Value ====================
    'rs3-41': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Machine Purchase Terms', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, 'Today (Yr 0)'], [0.5, 'Year 1'], [1, 'Year 2']],
          arrows: [
            { frac: 0, dir: 'down', len: 74, label: 'Down P80,000', color: 's' },
            { frac: 1, dir: 'down', len: 102, label: 'Balance P190,000', color: 'a' }
          ],
          note: '14% compounded quarterly · find equivalent cash value today'
        })
      ),
      steps: [
        {
          title: 'Discount the P190,000 Balance Back 8 Quarters',
          explain: 'Quarterly compounding gives $i = 14\\%/4 = 3.5\\%$ per quarter for $n = 2 \\times 4 = 8$ quarters.',
          latex: String.raw`P_{\text{bal}} = 190,000(1.035)^{-8} = \text{P}144,288.24`,
          table: {
            caption: 'Present Value of Each Payment',
            headers: ['Payment', 'Timing', 'Worth Today (t = 0)'],
            rows: [
              ['Down Payment', 'Today ($n = 0$)', 'P80,000.00'],
              ['P190,000 Balance', '2 yrs ($n = 8$ qtrs)', 'P144,288.24'],
              ['Cash Value', 'Sum at $t = 0$', 'P224,288.24 ≈ P224,288']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Add Down Payment + Discounted Balance',
          explain: 'Combine the cash paid today with today\'s equivalent value of the future balance.',
          latex: String.raw`\text{Cash Value} = 80,000 + 144,288.24 = \text{P}224,288`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Total Cash Value Today', p.stroke, 15) +
            h.barChart([
              { label: 'Down Payment', value: 80, display: 'P80k' },
              { label: 'PW of P190k', value: 144.3, display: 'P144.3k' },
              { label: 'Cash Value', value: 224.3, display: 'P224,288', highlight: true }
            ], { max: 260, y: 330, h: 215 })
          )
        }
      ]
    },

    // ==================== [6] rs3-42: Round-Trip to Batangas ====================
    'rs3-42': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, '6-Hour Business Trip Timeline', p.stroke, 15) +
        h.box(62, 130, 145, 74, 'To Batangas', { sub: '2 hrs · (v + 20) kph', border: p.sage, color: p.sage }) +
        h.arrow(212, 167, 240, 167, 'k', 2) +
        h.box(245, 130, 96, 74, 'Stop', { sub: '1 hr', border: p.ochre, color: p.ochre }) +
        h.arrow(346, 167, 374, 167, 'k', 2) +
        h.box(380, 130, 158, 74, 'Return Home', { sub: 't₂ = ? · v kph', border: p.accent, color: p.accent }) +
        h.pill(300, 275, 'Total time away from house = 6 hours', { fill: p.surface, border: p.stroke })
      ),
      steps: [
        {
          title: 'Find Return Driving Time',
          explain: 'Subtract the $2\\text{ hr}$ outbound drive and the $1\\text{ hr}$ stop from the $6\\text{ hr}$ total trip.',
          latex: String.raw`t_{\text{return}} = 6 - 2 - 1 = 3\text{ hours}`,
          table: {
            caption: 'Round-Trip Rate × Time Table',
            headers: ['Leg', 'Speed (kph)', 'Time (hr)', 'Distance ($v \\cdot t$)'],
            rows: [
              ['Going to Batangas', '$v + 20$', '$2$', '$2(v + 20)$'],
              ['Business Stop', '$0$', '$1$', '$0$'],
              ['Returning Home', '$v$', '$3$', '$3v$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Equate Outbound & Return Distances',
          explain: 'The distance from house to Batangas equals the distance back home, so $2(v + 20) = 3v$.',
          latex: String.raw`2(v + 20) = 3v \implies 2v + 40 = 3v \implies v = 40\text{ kph}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Outbound vs. Return Speed (120 km Each Way)', p.stroke, 14.5) +
            h.barChart([
              { label: 'Going (2 hr)', value: 60, display: '60 kph' },
              { label: 'Return (3 hr)', value: 40, display: '40 kph', highlight: true }
            ], { max: 75, y: 315, h: 205 }) +
            h.pill(300, 364, 'Check: 60×2 = 120 km and 40×3 = 120 km ✓', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
          )
        }
      ]
    },

    // ==================== [7] rs3-43: Ellipsoid Tangent Plane to Origin ====================
    'rs3-43': {
      bare: (p, h) => h.wrap(
        h.txt(300, 38, 'Tangent Plane to Ellipsoid at P(2, −1, 3)', p.stroke, 14.5) +
        `<ellipse cx="265" cy="215" rx="135" ry="86" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<ellipse cx="265" cy="215" rx="135" ry="28" fill="none" stroke="${p.grid}" stroke-width="1.5" stroke-dasharray="5 5"/>` +
        `<line x1="275" y1="82" x2="475" y2="275" stroke="${p.sage}" stroke-width="2.8"/>` +
        h.dot(265, 215, p.stroke, 5) + h.mono(252, 232, 'Origin (0,0,0)', p.stroke, 11.5, 'end') +
        h.dot(358, 162, p.accent, 6) + h.mono(372, 152, 'P(2, −1, 3)', p.accent, 12.5, 'start') +
        h.dimLine(265, 215, 344, 148, 'd = ?', { kind: 'a', ox: -22, oy: -20 })
      ),
      steps: [
        {
          title: 'Write Tangent Plane Using the Split-Square Rule',
          explain: 'For any centered quadric $Ax^2 + By^2 + Cz^2 = D$, replace $x^2 \\to x_0 x$, $y^2 \\to y_0 y$, $z^2 \\to z_0 z$ at the tangent point $(2, -1, 3)$!',
          latex: String.raw`2(2)x + 5(-1)y + 3(3)z = 40 \implies 4x - 5y + 9z - 40 = 0`,
          table: {
            caption: 'Tangent Plane Coefficients at $(2, -1, 3)$',
            headers: ['Surface Term', 'Split-Square Rule', 'Plane Term'],
            rows: [
              ['$2x^2$', '$2(2)x$', '$4x$'],
              ['$5y^2$', '$5(-1)y$', '$-5y$'],
              ['$3z^2$', '$3(3)z$', '$+9z$'],
              ['Constant', '$-40$', '$-40$']
            ]
          }
        },
        {
          title: 'Apply Point-to-Plane Distance From Origin (0, 0, 0)',
          explain: 'Plugging $(0, 0, 0)$ into $Ax + By + Cz + D$ leaves only $|D| = 40$ on top, divided by the normal vector length $\\sqrt{A^2 + B^2 + C^2}$.',
          latex: String.raw`d = \frac{|-40|}{\sqrt{4^2 + (-5)^2 + 9^2}} = \frac{40}{\sqrt{16 + 25 + 81}} = \frac{40}{\sqrt{122}} = 3.62`,
          visual: (p, h) => h.wrap(
            h.txt(300, 54, 'Origin-to-Plane Distance', p.stroke, 15) +
            h.box(85, 140, 160, 82, '|D| = 40', { sub: 'Numerator' }) +
            h.mono(278, 186, '÷', p.stroke, 24) +
            h.box(308, 140, 125, 82, '√122', { sub: '≈ 11.045', border: p.accent, color: p.accent }) +
            h.mono(452, 186, '=', p.sage, 24) +
            h.box(476, 140, 86, 82, '3.62', { border: p.sage, color: p.sage, fill: p.sageSoft, size: 19 })
          )
        }
      ]
    },

    // ==================== [8] rs3-44: Trapezoid Bases in 4:5 Ratio ====================
    'rs3-44': {
      bare: (p, h) => h.wrap(
        `<polygon points="150,310 450,310 405,115 195,115" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<line x1="195" y1="115" x2="195" y2="310" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 4"/>` +
        h.rightAngle(195, 310, 1, 0, 0, -1, 14, p.sage) +
        h.mono(300, 98, 'b₁ = 4k', p.accent, 14) +
        h.mono(300, 338, 'b₂ = 5k', p.accent, 14) +
        h.mono(180, 215, 'h = 20 m', p.sage, 13.5, 'end') +
        h.pill(320, 215, 'Area = 390 m^2', { fill: p.surface, border: p.stroke })
      ),
      steps: [
        {
          title: 'Solve for Ratio Multiplier k',
          explain: 'Represent the $4:5$ bases as $4k$ and $5k$, then plug into the trapezoid area formula $A = \\frac{b_1 + b_2}{2}h$.',
          latex: String.raw`390 = \frac{4k + 5k}{2}(20) = 90k \implies k = \frac{390}{90} = \frac{13}{3} \approx 4.333`,
          table: {
            caption: 'Finding Both Bases from $k = 13/3$',
            headers: ['Base', 'Ratio Form', 'Calculation', 'Length'],
            rows: [
              ['Top ($b_1$)', '$4k$', '$4 \\times 13/3 = 52/3$', '$17.33\\text{ m}$'],
              ['Bottom ($b_2$)', '$5k$', '$5 \\times 13/3 = 65/3$', '$21.67\\text{ m}$']
            ]
          }
        },
        {
          title: 'Check the Final Dimensions',
          explain: 'Average base $= \\frac{17.33 + 21.67}{2} = 19.5\\text{ m}$, and $19.5 \\times 20 = 390\\text{ m}^2$ exactly.',
          latex: String.raw`b_1 = 17.33\text{ m},\qquad b_2 = 21.67\text{ m}`,
          visual: (p, h) => h.wrap(
            `<polygon points="145,305 455,305 405,115 195,115" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6" stroke-linejoin="round"/>` +
            h.pill(300, 92, 'b₁ = 17.33 m', { fill: p.surface, border: p.sage, color: p.sage }) +
            h.pill(300, 336, 'b₂ = 21.67 m', { fill: p.surface, border: p.sage, color: p.sage }) +
            h.mono(300, 215, 'Area = 19.5 × 20 = 390 m² ✓', p.stroke, 13.5)
          )
        }
      ]
    },

    // ==================== [9] rs3-45: Spring Work From 13 in to 17 in ====================
    'rs3-45': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, 'Spring Stretched Past Natural Length (10 in)', p.stroke, 14.5) +
        h.numberLine(
          [
            { frac: 0.08, label: '10 in', dot: true, above: 'Natural (x=0)' },
            { frac: 0.42, label: '13 in', dot: true, highlight: true, above: 'Start' },
            { frac: 0.88, label: '17 in', dot: true, highlight: true, above: 'End' }
          ],
          { y: 215, spans: [{ from: 0.42, to: 0.88, color: p.accent, label: 'Work = ? (k = 12 lb/in)' }] }
        )
      ),
      steps: [
        {
          title: 'Convert Lengths to Stretches (Subtract 10 in!)',
          explain: 'Hooke\'s Law uses **extension** $x = L - L_0$ measured from the $10\\text{ in}$ natural length—never plug in $13$ and $17$ directly!',
          latex: String.raw`x_1 = 13 - 10 = 3\text{ in},\qquad x_2 = 17 - 10 = 7\text{ in}`,
          visual: (p, h) => {
            const sx = x => 105 + x * 52;
            const sy = f => 330 - f * 2.6;
            return h.wrap(
              h.txt(300, 32, 'Force vs. Stretch Graph: Work = Shaded Trapezoid', p.stroke, 14) +
              `<polygon points="${sx(3)},${sy(0)} ${sx(3)},${sy(36)} ${sx(7)},${sy(84)} ${sx(7)},${sy(0)}" fill="url(#${h.hidSage})" stroke="none"/>` +
              h.axes(105, 330, 80, 525, 55, 355, 'stretch x (in)', 'F (lb)') +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(7.5)}" y2="${sy(90)}" stroke="${p.accent}" stroke-width="2.8"/>` +
              `<line x1="${sx(3)}" y1="${sy(36)}" x2="${sx(3)}" y2="${sy(0)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              `<line x1="${sx(7)}" y1="${sy(84)}" x2="${sx(7)}" y2="${sy(0)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.mono(sx(3), 352, 'x₁=3', p.sage, 12.5) +
              h.mono(sx(7), 352, 'x₂=7', p.sage, 12.5) +
              h.pill(sx(5), 260, 'Area = 240 in-lb', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Compute Spring Work W = ½k(x₂² − x₁²)',
          explain: 'Integrate $12x$ from $x = 3$ to $x = 7$ (same as the trapezoid area $\\frac{36 + 84}{2} \\times 4 = 240$).',
          latex: String.raw`W = \frac{1}{2}(12)(7^2 - 3^2) = 6(49 - 9) = 6(40) = 240\text{ in-lb}`,
          table: {
            caption: 'Two Equivalent Ways to Compute Work',
            headers: ['Method', 'Calculation', 'Work'],
            rows: [
              ['Formula $\\frac{1}{2}k(x_2^2 - x_1^2)$', '$6(49 - 9)$', '$240\\text{ in-lb}$'],
              ['Average Force $\\times \\Delta x$', '$\\frac{36 + 84}{2} \\times 4$', '$240\\text{ in-lb}$']
            ],
            highlightRow: 0
          }
        }
      ]
    },

    // ==================== [10] rs4-01: Rate of Change of Square Area ====================
    'rs4-01': {
      bare: (p, h) => h.wrap(
        `<rect x="195" y="95" width="210" height="210" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.5"/>` +
        h.mono(300, 336, 'x = 6', p.accent, 15) +
        h.mono(178, 204, 'x = 6', p.accent, 15, 'end') +
        h.txt(300, 206, 'Area A = x²', p.stroke, 16)
      ),
      steps: [
        {
          title: 'Differentiate A = x² (Two Growing Edges!)',
          explain: 'Nudging side $x$ outward by $dx$ adds two thin strips—one on the top ($x\\,dx$) and one on the right ($x\\,dx$)—so $\\frac{dA}{dx} = 2x$.',
          latex: String.raw`A = x^2 \implies \frac{dA}{dx} = 2x \Big|_{x=6} = 2(6) = 12`,
          visual: (p, h) => h.wrap(
            `<rect x="195" y="105" width="190" height="190" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
            `<rect x="195" y="83" width="190" height="22" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
            `<rect x="385" y="105" width="22" height="190" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
            h.mono(290, 99, 'strip 1 (length 6)', p.sage, 11.5) +
            h.mono(424, 204, 'strip 2 | length 6', p.sage, 11.5, 'start') +
            h.pill(300, 345, 'dA / dx = 6 + 6 = 12', { fill: p.surface, border: p.sage, color: p.sage, size: 13.5 })
          )
        }
      ]
    },

    // ==================== [11] rs4-02: Melting Spherical Snowball ====================
    'rs4-02': {
      bare: (p, h) => h.wrap(
        `<circle cx="300" cy="195" r="115" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<ellipse cx="300" cy="195" rx="115" ry="30" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
        `<line x1="300" y1="195" x2="415" y2="195" stroke="${p.accent}" stroke-width="2.8"/>` +
        h.dot(300, 195, p.accent, 5) +
        h.mono(358, 182, 'r = 3 cm', p.accent, 14) +
        h.pill(300, 352, 'dS/dt = −1 cm^2/min  (shrinking)', { fill: p.surface, border: p.accent, color: p.accent })
      ),
      steps: [
        {
          title: 'Differentiate Surface Area S = 4πr² w.r.t. Time',
          explain: 'Use the chain rule to connect the shrinking surface area ($dS/dt = -1$) to the shrinking radius ($dr/dt$).',
          latex: String.raw`S = 4\pi r^2 \implies \frac{dS}{dt} = 8\pi r\,\frac{dr}{dt}`,
          table: {
            caption: 'Related Rates Substitution',
            headers: ['Variable', 'Given Value'],
            rows: [
              ['Surface area rate ($dS/dt$)', '$-1\\text{ cm}^2/\\text{min}$ (decreasing)'],
              ['Current radius ($r$)', '$3\\text{ cm}$'],
              ['Coefficient ($8\\pi r$)', '$8\\pi(3) = 24\\pi$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Solve for dr/dt',
          explain: 'Divide $-1$ by $24\\pi$ to get the exact rate at which the radius is shrinking.',
          latex: String.raw`-1 = 24\pi\,\frac{dr}{dt} \implies \frac{dr}{dt} = -\frac{1}{24\pi}\text{ cm/min}`,
          visual: (p, h) => h.wrap(
            `<circle cx="300" cy="190" r="122" fill="none" stroke="${p.grid}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
            `<circle cx="300" cy="190" r="96" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
            h.arrow(416, 190, 398, 190, 'a', 2.8) +
            h.arrow(184, 190, 202, 190, 'a', 2.8) +
            h.pill(300, 350, 'dr/dt = −1 / (24π) cm/min', { fill: p.surface, border: p.sage, color: p.sage, size: 13.5 })
          )
        }
      ]
    },

    // ==================== [12] rs4-03: Fibonacci Wooden Poles ====================
    'rs4-03': {
      bare: (p, h) => h.wrap(
        h.txt(300, 38, 'First 4 Poles in Fibonacci Sequence', p.stroke, 15) +
        h.barChart([
          { label: '1st', value: 4, display: '4 m' },
          { label: '2nd', value: 7, display: '7 m' },
          { label: '3rd', value: 11, display: '11 m' },
          { label: '4th', value: 18, display: '18 m' }
        ], { max: 24, y: 315, h: 205 }) +
        h.mono(300, 364, 'Find sum of the 6th and 8th poles', p.muted, 13)
      ),
      steps: [
        {
          title: 'Add Previous Two Terms Up to the 8th Pole',
          explain: 'In any Fibonacci-style sequence, every new pole equals the sum of the two poles right before it.',
          latex: String.raw`a_5 = 11+18 = 29,\quad a_6 = 18+29 = 47,\quad a_7 = 29+47 = 76,\quad a_8 = 47+76 = 123`,
          table: {
            caption: 'Fibonacci Sequence Through Pole #8',
            headers: ['Pole #', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'],
            rows: [['Length (m)', '4', '7', '11', '18', '29', '47', '76', '123']],
            highlightCol: 6
          }
        },
        {
          title: 'Add the 6th and 8th Poles',
          explain: 'Sum $a_6 = 47\\text{ m}$ and $a_8 = 123\\text{ m}$.',
          latex: String.raw`a_6 + a_8 = 47 + 123 = 170\text{ m}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Poles #5 to #8 (Highlighting 6th & 8th)', p.stroke, 14.5) +
            h.barChart([
              { label: '5th', value: 29, display: '29 m' },
              { label: '6th', value: 47, display: '47 m', highlight: true },
              { label: '7th', value: 76, display: '76 m' },
              { label: '8th', value: 123, display: '123 m', highlight: true }
            ], { max: 145, y: 315, h: 205 }) +
            h.pill(300, 364, '47 + 123 = 170 m', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [13] rs4-04: Two Cities on Same Meridian ====================
    'rs4-04': {
      bare: (p, h) => {
        const cx = 300, cy = 225, R = 132;
        const a1 = 25 * Math.PI / 180, a2 = 75 * Math.PI / 180;
        const x1 = cx + R * Math.cos(a1), y1 = cy - R * Math.sin(a1);
        const x2 = cx + R * Math.cos(a2), y2 = cy - R * Math.sin(a2);
        return h.wrap(
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
          `<path d="M ${cx},${cy} L ${x1.toFixed(1)},${y1.toFixed(1)} A ${R},${R} 0 0 0 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
          `<path d="M ${x1.toFixed(1)},${y1.toFixed(1)} A ${R},${R} 0 0 0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="3.6"/>` +
          h.dot(x1, y1, p.accent, 5) + h.dot(x2, y2, p.accent, 5) +
          h.mono(386, 102, 'Arc s = 270 km', p.accent, 13.5, 'start') +
          h.mono(355, 224, 'R = 4,230 km', p.stroke, 13, 'start') +
          h.mono(332, 186, 'θ = ?', p.sage, 14)
        );
      },
      steps: [
        {
          title: 'Divide Arc Length by Radius (θ = s / R)',
          explain: 'In radians, central angle is simply arc length divided by radius. Divide both top and bottom by $90$ to reduce the fraction.',
          latex: String.raw`\theta = \frac{s}{R} = \frac{270}{4230} = \frac{270 \div 90}{4230 \div 90} = \frac{3}{47}\text{ rad}`,
          table: {
            caption: 'Fraction Simplification',
            headers: ['Step', 'Fraction'],
            rows: [
              ['Original $s / R$', '$270 / 4230$'],
              ['Cancel trailing $0$ ($\\div 10$)', '$27 / 423$'],
              ['Divide top & bottom by $9$', '$3 / 47\\text{ rad}$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [14] rs4-05: Max Circumscribed Rectangle Around 8 × 6 ====================
    'rs4-05': {
      bare: (p, h) => h.wrap(
        `<rect x="130" y="75" width="340" height="250" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<polygon points="215,75 470,195 385,325 130,205" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.5" stroke-linejoin="round"/>` +
        h.mono(300, 195, 'Fixed 8 cm × 6 cm', p.accent, 14) +
        h.mono(300, 354, 'Tilt outer rectangle to maximize its area', p.muted, 12.5)
      ),
      steps: [
        {
          title: 'See Why 45° Creates the Biggest Outer Box',
          explain: 'The four corner triangles around the $8 \\times 6$ rectangle have hypotenuse $8$ or $6$. A right triangle with fixed hypotenuse has maximum area when it is **45°-45°-90°** (isosceles)!',
          latex: String.raw`A(\theta) = LW + \frac{L^2 + W^2}{2}\sin(2\theta) \implies \max\text{ at }\sin(2\theta) = 1\;(\theta = 45^\circ)`,
          visual: (p, h) => h.wrap(
            `<rect x="175" y="70" width="250" height="250" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
            `<polygon points="282,70 425,213 318,320 175,177" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
            h.mono(300, 196, '8 × 6 = 48', p.accent, 14) +
            h.mono(372, 126, '45°', p.sage, 13) +
            h.pill(300, 356, 'At 45°, outer box becomes a square of side (8+6)/√2', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
          )
        },
        {
          title: 'Apply the Clean Formula A_max = (L + W)² / 2',
          explain: 'At $\\theta = 45^\\circ$, both outer sides equal $\\frac{L + W}{\\sqrt{2}}$, so squaring gives $\\frac{(L+W)^2}{2}$.',
          latex: String.raw`A_{\max} = \frac{(L + W)^2}{2} = \frac{(8 + 6)^2}{2} = \frac{196}{2} = 98\text{ cm}^2`,
          table: {
            caption: 'Area Breakdown at $\\theta = 45^\\circ$',
            headers: ['Piece', 'Area ($\\text{cm}^2$)'],
            rows: [
              ['Inner fixed rectangle ($8 \\times 6$)', '48'],
              ['Two $45^\\circ$ triangles on length 8 ($2 \\times 16$)', '32'],
              ['Two $45^\\circ$ triangles on width 6 ($2 \\times 9$)', '18'],
              ['Maximum Outer Area', '$48 + 32 + 18 = 98$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [15] rs4-06: Isosceles Right Triangle Area from Perimeter ====================
    'rs4-06': {
      bare: (p, h) => {
        const A = [175, 315], B = [395, 315], C = [175, 95];
        return h.wrap(
          `<polygon points="${A} ${B} ${C}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>` +
          h.rightAngle(175, 315, 1, 0, 0, -1, 16, p.stroke) +
          h.mono(156, 208, 'x', p.accent, 16, 'end') +
          h.mono(285, 344, 'x', p.accent, 16) +
          h.mono(305, 192, 'x√2', p.sage, 15, 'start') +
          h.pill(375, 108, 'Perimeter = 13.657', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Solve Perimeter Equation for Leg Length x',
          explain: 'An isosceles right triangle has sides $x$, $x$, and $x\\sqrt{2}$, so its perimeter is $(2 + \\sqrt{2})x \\approx 3.4142\\,x$.',
          latex: String.raw`(2 + \sqrt{2})x = 13.657 \implies x = \frac{13.657}{3.4142} = 4`,
          table: {
            caption: 'Triangle Sides',
            headers: ['Side', 'Formula', 'Length'],
            rows: [
              ['Leg 1', '$x$', '$4$'],
              ['Leg 2', '$x$', '$4$'],
              ['Hypotenuse', '$x\\sqrt{2}$', '$5.657$'],
              ['Perimeter', '$4 + 4 + 5.657$', '$13.657$ ✓']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Compute Area A = ½ x²',
          explain: 'Use the two equal perpendicular legs ($4$ and $4$) as base and height.',
          latex: String.raw`A = \frac{1}{2}(4)(4) = 8\text{ sq. units}`,
          visual: (p, h) => {
            const A = [175, 315], B = [395, 315], C = [175, 95];
            return h.wrap(
              `<polygon points="${A} ${B} ${C}" fill="url(#${h.hidSage})" stroke="${p.sage}" stroke-width="2.6" stroke-linejoin="round"/>` +
              h.rightAngle(175, 315, 1, 0, 0, -1, 16, p.sage) +
              h.mono(156, 208, '4', p.sage, 16, 'end') +
              h.mono(285, 344, '4', p.sage, 16) +
              h.pill(250, 245, 'Area = 8', { fill: p.surface, border: p.sage, color: p.sage, size: 15 })
            );
          }
        }
      ]
    },

    // ==================== [16] rs4-07: Fourth Proportional ====================
    'rs4-07': {
      bare: (p, h) => h.wrap(
        h.txt(300, 48, 'Four-Term Proportion', p.stroke, 15) +
        h.box(58, 135, 96, 72, '36', { sub: '1st term' }) +
        h.mono(174, 176, ':', p.stroke, 22) +
        h.box(196, 135, 96, 72, 'x', { sub: '2nd term', border: p.accent, color: p.accent }) +
        h.mono(312, 176, '=', p.stroke, 22) +
        h.box(334, 135, 96, 72, '12', { sub: '3rd term' }) +
        h.mono(450, 176, ':', p.stroke, 22) +
        h.box(470, 135, 86, 72, '6', { sub: '4th term', border: p.sage, color: p.sage }) +
        h.mono(300, 275, 'Find (2nd term)² + (4th term)²', p.muted, 13)
      ),
      steps: [
        {
          title: 'Solve the Proportion for the 2nd Term x',
          explain: 'Set product of means equal to product of extremes: $12x = 36(6)$.',
          latex: String.raw`\frac{36}{x} = \frac{12}{6} = 2 \implies x = \frac{36}{2} = 18`,
          table: {
            caption: 'Sum of Squares of 2nd and 4th Terms',
            headers: ['Position', 'Value', 'Square'],
            rows: [
              ['2nd term ($x$)', '18', '$18^2 = 324$'],
              ['4th term', '6', '$6^2 = 36$'],
              ['Sum of Squares', '—', '$324 + 36 = 360$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [17] rs4-08: Pumping Half-Full Cylindrical Oil Tank ====================
    'rs4-08': {
      bare: (p, h) => h.wrap(
        `<rect x="195" y="135" width="160" height="205" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<rect x="195" y="237.5" width="160" height="102.5" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
        `<line x1="275" y1="237.5" x2="275" y2="55" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.arrow(275, 55, 360, 55, 'a', 2.6) +
        h.dimLine(160, 135, 160, 340, '12 ft', { kind: 'k', ox: -34, oy: 0 }) +
        h.dimLine(385, 237.5, 385, 340, 'Oil: 6 ft', { kind: 'o', ox: 44, oy: 0 }) +
        h.dimLine(385, 55, 385, 135, '+5 ft', { kind: 'a', ox: 34, oy: 0 }) +
        h.mono(275, 362, 'r = 4 ft · γ = 60 lb/ft³', p.stroke, 12.5)
      ),
      steps: [
        {
          title: 'Find Total Weight of Oil in the Tank',
          explain: 'Half-full means the oil cylinder is $6\\text{ ft}$ deep with radius $4\\text{ ft}$. Multiply volume by $60\\text{ lb/ft}^3$.',
          latex: String.raw`F_{\text{oil}} = \gamma(\pi r^2 h) = 60\pi(4^2)(6) = 5760\pi \approx 18,095.57\text{ lb}`,
          table: {
            caption: 'Centroid Shortcut ($W = \\text{Weight} \\times \\text{Centroid Lift}$)',
            headers: ['Property', 'Calculation', 'Value'],
            rows: [
              ['Oil Weight ($F$)', '$60 \\cdot \\pi(4^2)(6)$', '$18,095.57\\text{ lb}$'],
              ['Oil Centroid Height', 'Half of $6\\text{ ft}$', '$3\\text{ ft}$ from bottom'],
              ['Discharge Height', '$12\\text{ ft} + 5\\text{ ft}$', '$17\\text{ ft}$ from bottom'],
              ['Centroid Lift ($\\bar{y}$)', '$17 - 3$', '$14\\text{ ft}$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Multiply Weight × Centroid Lift & Convert to ft-tons',
          explain: 'Instead of integrating slices, lifting a uniform block of liquid equals lifting its entire weight from its **centroid** ($3\\text{ ft}$ up) to the outlet ($17\\text{ ft}$ up)—a $14\\text{ ft}$ lift! Divide by $2,000\\text{ lb/ton}$.',
          latex: String.raw`W = \frac{(18,095.57\text{ lb})(14\text{ ft})}{2000\text{ lb/ton}} = 126.67 \approx 127\text{ ft-tons}`,
          visual: (p, h) => h.wrap(
            `<rect x="195" y="135" width="160" height="205" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            `<rect x="195" y="237.5" width="160" height="102.5" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2"/>` +
            h.dot(275, 288.75, p.accent, 6.5) +
            h.mono(275, 312, 'Centroid (3 ft)', p.accent, 11.5) +
            `<line x1="160" y1="55" x2="385" y2="55" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 4"/>` +
            h.dimLine(275, 288.75, 275, 55, 'Lift ȳ = 14 ft', { kind: 's', ox: 64, oy: 0 }) +
            h.pill(450, 295, 'Work = 127 ft-tons', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [18] rs4-09: Hooke's Law Spring Work ====================
    'rs4-09': {
      bare: (p, h) => {
        const sx = x => 105 + x * 48;
        const sy = f => 330 - f * 1.45;
        return h.wrap(
          h.txt(300, 32, 'Hooke\'s Law Force Graph: F = 20x', p.stroke, 15) +
          h.axes(105, 330, 80, 525, 55, 355, 'stretch x (in)', 'F (lb)') +
          `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(8)}" y2="${sy(160)}" stroke="${p.accent}" stroke-width="3"/>` +
          h.dot(sx(8), sy(160), p.accent, 5.5) +
          h.mono(sx(8), 352, 'x = 8 in', p.stroke, 12.5) +
          h.mono(88, sy(160) + 4, '160', p.accent, 12, 'end')
        );
      },
      steps: [
        {
          title: 'Area of the Force-Stretch Triangle = Work',
          explain: 'Force grows linearly from $0$ to $20(8) = 160\\text{ lb}$. Work is the triangle area $\\frac{1}{2}Fx = \\frac{1}{2}kx^2$.',
          latex: String.raw`W = \frac{1}{2}kx^2 = \frac{1}{2}(20)(8^2) = 10(64) = 640\text{ in-lb}`,
          visual: (p, h) => {
            const sx = x => 105 + x * 48;
            const sy = f => 330 - f * 1.45;
            return h.wrap(
              `<polygon points="${sx(0)},${sy(0)} ${sx(8)},${sy(160)} ${sx(8)},${sy(0)}" fill="url(#${h.hidSage})" stroke="none"/>` +
              h.axes(105, 330, 80, 525, 55, 355, 'stretch x (in)', 'F (lb)') +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(8)}" y2="${sy(160)}" stroke="${p.accent}" stroke-width="3"/>` +
              `<line x1="${sx(8)}" y1="${sy(160)}" x2="${sx(8)}" y2="${sy(0)}" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>` +
              h.mono(sx(8), 352, '8 in', p.sage, 13) +
              h.mono(sx(8) + 12, sy(80), '160 lb', p.sage, 13, 'start') +
              h.pill(sx(5.3), 260, 'Area = ½(8)(160) = 640 in-lb', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [19] rs4-10: Triangle Median Equation ====================
    'rs4-10': {
      bare: (p, h) => {
        const sx = x => 90 + x * 45;
        const sy = y => 330 - y * 42;
        return h.wrap(
          h.axes(90, 330, 70, 530, 45, 355, 'x', 'y') +
          `<polygon points="${sx(1)},${sy(0)} ${sx(9)},${sy(2)} ${sx(3)},${sy(6)}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
          h.dot(sx(1), sy(0), p.accent, 5.5) + h.mono(sx(1), sy(0) + 20, 'A(1, 0)', p.accent, 12) +
          h.dot(sx(9), sy(2), p.stroke, 5.5) + h.mono(sx(9), sy(2) + 20, 'B(9, 2)', p.stroke, 12) +
          h.dot(sx(3), sy(6), p.stroke, 5.5) + h.mono(sx(3), sy(6) - 12, 'C(3, 6)', p.stroke, 12)
        );
      },
      steps: [
        {
          title: 'Find Midpoint of Opposite Side BC',
          explain: 'A median connects a vertex to the **midpoint** of the opposite side. Average the coordinates of $B(9, 2)$ and $C(3, 6)$.',
          latex: String.raw`M_{BC} = \left(\frac{9 + 3}{2},\;\frac{2 + 6}{2}\right) = (6, 4)`,
          visual: (p, h) => {
            const sx = x => 90 + x * 45;
            const sy = y => 330 - y * 42;
            return h.wrap(
              h.axes(90, 330, 70, 530, 45, 355, 'x', 'y') +
              `<polygon points="${sx(1)},${sy(0)} ${sx(9)},${sy(2)} ${sx(3)},${sy(6)}" fill="${p.well}" stroke="${p.grid}" stroke-width="2" stroke-linejoin="round"/>` +
              `<line x1="${sx(1)}" y1="${sy(0)}" x2="${sx(6)}" y2="${sy(4)}" stroke="${p.sage}" stroke-width="3.2"/>` +
              h.dot(sx(1), sy(0), p.accent, 6) + h.mono(sx(1), sy(0) + 20, 'A(1, 0)', p.accent, 12) +
              h.dot(sx(6), sy(4), p.sage, 6.5) + h.pill(sx(6) + 54, sy(4) - 18, 'M(6, 4)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        },
        {
          title: 'Write Equation of Line Through A(1, 0) & M(6, 4)',
          explain: 'Find slope $m = \\frac{4 - 0}{6 - 1} = \\frac{4}{5}$, then plug into point-slope form.',
          latex: String.raw`y - 0 = \frac{4}{5}(x - 1) \implies 5y = 4x - 4 \implies 4x - 5y = 4`,
          table: {
            caption: 'Quick Check on Median $4x - 5y = 4$',
            headers: ['Point', 'Plug Into $4x - 5y$', 'Equals 4?'],
            rows: [
              ['$A(1, 0)$', '$4(1) - 5(0) = 4$', 'Yes ✓'],
              ['$M(6, 4)$', '$4(6) - 5(4) = 24 - 20 = 4$', 'Yes ✓']
            ]
          }
        }
      ]
    },

    // ==================== [20] rs4-11: Triangle Area Formed by Line & Axes ====================
    'rs4-11': {
      bare: (p, h) => {
        const sx = x => 410 + x * 42;
        const sy = y => 285 - y * 46;
        return h.wrap(
          h.axes(410, 285, 85, 515, 45, 355, 'x', 'y') +
          `<line x1="${sx(-7.2)}" y1="${sy(-0.8)}" x2="${sx(1.5)}" y2="${sy(5)}" stroke="${p.accent}" stroke-width="2.8"/>` +
          h.pill(210, 82, '4x − 6y + 24 = 0', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Find Both Axis Intercepts',
          explain: 'Set $y = 0$ for the x-intercept ($a = -6$) and set $x = 0$ for the y-intercept ($b = 4$).',
          latex: String.raw`y = 0 \implies x = -6,\qquad x = 0 \implies y = 4`,
          visual: (p, h) => {
            const sx = x => 410 + x * 42;
            const sy = y => 285 - y * 46;
            return h.wrap(
              `<polygon points="${sx(0)},${sy(0)} ${sx(-6)},${sy(0)} ${sx(0)},${sy(4)}" fill="url(#${h.hidSage})" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.axes(410, 285, 85, 515, 45, 355, 'x', 'y') +
              h.rightAngle(sx(0), sy(0), -1, 0, 0, -1, 14, p.sage) +
              h.dot(sx(-6), sy(0), p.accent, 6) + h.mono(sx(-6), sy(0) + 22, '(-6, 0)', p.accent, 12.5) +
              h.dot(sx(0), sy(4), p.accent, 6) + h.mono(sx(0) + 12, sy(4) + 4, '(0, 4)', p.accent, 12.5, 'start') +
              h.mono(sx(-3), sy(0) + 22, 'base = 6', p.sage, 13) +
              h.mono(sx(0) + 12, sy(2), 'h = 4', p.sage, 13, 'start')
            );
          }
        },
        {
          title: 'Compute Right-Triangle Area',
          explain: 'Use positive lengths $|a| = 6$ and $|b| = 4$ in $A = \\frac{1}{2}|a||b|$.',
          latex: String.raw`A = \frac{1}{2}|{-6}||4| = 12\text{ sq. units}`,
          table: {
            caption: 'Right Triangle Summary',
            headers: ['Base $|a|$', 'Height $|b|$', 'Area $\\frac{1}{2}bh$'],
            rows: [['$6$', '$4$', '$12$']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [21] rs4-12: Area Under Cubic on [0, 3] ====================
    'rs4-12': {
      bare: (p, h) => {
        const sx = x => 115 + x * 125;
        const sy = y => 335 - y * 36;
        const f = x => x ** 3 - 3 * x * x + 2 * x + 1;
        return h.wrap(
          h.axes(115, 335, 80, 525, 45, 355, 'x', 'y') +
          h.curve(x => [x, f(x)], 0, 3, 60, sx, sy, p.accent, 2.8) +
          `<line x1="${sx(3)}" y1="${sy(7)}" x2="${sx(3)}" y2="${sy(0)}" stroke="${p.grid}" stroke-width="1.8" stroke-dasharray="5 5"/>` +
          h.mono(sx(3), 354, 'x = 3', p.stroke, 12.5) +
          h.pill(285, 64, 'y = x^3 - 3x^2 + 2x + 1', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
        );
      },
      steps: [
        {
          title: 'Verify Curve Stays Above x-Axis & Integrate',
          explain: 'Since the lowest dip on $[0, 3]$ stays above $y = 0.6 > 0$, the area is a single direct integral with no sign splits!',
          latex: String.raw`A = \int_0^3 (x^3 - 3x^2 + 2x + 1)\,dx = \left[\frac{x^4}{4} - x^3 + x^2 + x\right]_0^3`,
          visual: (p, h) => {
            const sx = x => 115 + x * 125;
            const sy = y => 335 - y * 36;
            const f = x => x ** 3 - 3 * x * x + 2 * x + 1;
            return h.wrap(
              h.shadedArea(x => [x, f(x)], x => [x, 0], 0, 3, 60, sx, sy, `url(#${h.hidSage})`) +
              h.axes(115, 335, 80, 525, 45, 355, 'x', 'y') +
              h.curve(x => [x, f(x)], 0, 3, 60, sx, sy, p.accent, 2.8) +
              h.mono(sx(3), 354, '3', p.sage, 13) +
              h.pill(310, 250, 'All above x-axis → Area = 21/4', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Evaluate at x = 3',
          explain: 'Plug $x = 3$ into each term (at $x = 0$, every term is $0$).',
          latex: String.raw`A = \frac{81}{4} - 27 + 9 + 3 = \frac{81}{4} - 15 = \frac{81 - 60}{4} = \frac{21}{4}`,
          table: {
            caption: 'Term-by-Term Evaluation at $x = 3$',
            headers: ['Term', '$x^4/4$', '$-x^3$', '$+x^2$', '$+x$', 'Total'],
            rows: [['At $x = 3$', '$81/4$', '$-27$', '$+9$', '$+3$', '$21/4$']],
            highlightCol: 5
          }
        }
      ]
    },

    // ==================== [22] rs4-13: Sine Wave Max from Amplitude & Min ====================
    'rs4-13': {
      bare: (p, h) => {
        const sx = x => 90 + (x / (2 * Math.PI)) * 425;
        const sy = y => 235 - y * 8.2;
        return h.wrap(
          h.axes(90, sy(0), 70, 530, 50, 355, 'x', 'y') +
          h.curve(x => [x, 2 + 12 * Math.sin(x)], 0, 2 * Math.PI, 90, sx, sy, p.accent, 2.8) +
          `<line x1="90" y1="${sy(-10)}" x2="515" y2="${sy(-10)}" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
          h.mono(80, sy(-10) + 4, '−10', p.accent, 12.5, 'end') +
          h.pill(300, 44, 'Amplitude = 12 · Min = −10 · Max = ?', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Jump Up Twice the Amplitude (Min → Midline → Max)',
          explain: 'Going from the bottom trough to the midline adds $1$ amplitude ($-10 + 12 = +2$). Going from the midline to the top peak adds a $2\\text{nd}$ amplitude ($2 + 12 = 14$)!',
          latex: String.raw`\text{Max} = \text{Min} + 2A = -10 + 2(12) = 14`,
          visual: (p, h) => {
            const sx = x => 90 + (x / (2 * Math.PI)) * 425;
            const sy = y => 235 - y * 8.2;
            return h.wrap(
              h.axes(90, sy(0), 70, 530, 50, 355, 'x', 'y') +
              `<line x1="90" y1="${sy(2)}" x2="515" y2="${sy(2)}" stroke="${p.ochre}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
              `<line x1="90" y1="${sy(14)}" x2="515" y2="${sy(14)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
              h.curve(x => [x, 2 + 12 * Math.sin(x)], 0, 2 * Math.PI, 90, sx, sy, p.stroke, 2.4) +
              h.dimLine(sx(Math.PI / 2), sy(2), sx(Math.PI / 2), sy(14), '+12', { kind: 's', ox: 36, oy: 0 }) +
              h.dimLine(sx(1.5 * Math.PI), sy(-10), sx(1.5 * Math.PI), sy(2), '+12', { kind: 'a', ox: 36, oy: 0 }) +
              h.mono(80, sy(14) + 4, '14', p.sage, 13, 'end') +
              h.mono(80, sy(2) + 4, '2', p.ochre, 12.5, 'end') +
              h.mono(80, sy(-10) + 4, '−10', p.accent, 12.5, 'end')
            );
          }
        }
      ]
    },

    // ==================== [23] rs4-14: Wire Reshaped Rectangle → Square ====================
    'rs4-14': {
      bare: (p, h) => h.wrap(
        h.txt(170, 58, 'Original Rectangle', p.stroke, 14) +
        `<rect x="75" y="120" width="190" height="150" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        h.mono(170, 296, 'L = 15 cm', p.stroke, 13) +
        h.mono(170, 198, 'Area = 180 cm²', p.accent, 13.5) +
        h.arrow(280, 195, 340, 195, 'a', 2.6) +
        h.mono(310, 178, 'Reshape', p.accent, 11.5) +
        h.txt(445, 58, 'New Square', p.stroke, 14) +
        `<rect x="360" y="110" width="170" height="170" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(445, 200, 'Area = ?', p.sage, 15)
      ),
      steps: [
        {
          title: 'Find Width & Total Wire Length (Perimeter)',
          explain: 'Reshaping a wire keeps its **perimeter** constant! First find width $W = 180 / 15 = 12\\text{ cm}$, then total wire length.',
          latex: String.raw`W = \frac{180}{15} = 12\text{ cm} \implies P = 2(15 + 12) = 54\text{ cm}`,
          table: {
            caption: 'Constant Wire Length = $54\\text{ cm}$',
            headers: ['Shape', 'Dimensions', 'Perimeter (Wire)', 'Area'],
            rows: [
              ['Rectangle', '$15\\text{ cm} \\times 12\\text{ cm}$', '$54\\text{ cm}$', '$180.00\\text{ cm}^2$'],
              ['Square', '$13.5\\text{ cm} \\times 13.5\\text{ cm}$', '$54\\text{ cm}$', '$182.25\\text{ cm}^2$']
            ],
            highlightRow: 1
          }
        },
        {
          title: 'Divide Wire by 4 & Square It',
          explain: 'Notice a classic geometry fact: for the same perimeter, a square always encloses slightly more area than a rectangle!',
          latex: String.raw`s = \frac{54}{4} = 13.5\text{ cm} \implies A_{\text{sq}} = (13.5)^2 = 182.25\text{ cm}^2`,
          visual: (p, h) => h.wrap(
            `<rect x="195" y="95" width="210" height="210" fill="url(#${h.hidSage})" stroke="${p.sage}" stroke-width="2.6"/>` +
            h.mono(300, 336, 's = 54 ÷ 4 = 13.5 cm', p.sage, 14) +
            h.pill(300, 200, 'Area = 182.25 cm^2', { fill: p.surface, border: p.sage, color: p.sage, size: 14 })
          )
        }
      ]
    },

    // ==================== [24] rs4-15: Area Between x = y² and 2y = x − 3 ====================
    'rs4-15': {
      bare: (p, h) => {
        const sx = x => 115 + x * 39;
        const sy = y => 245 - y * 54;
        return h.wrap(
          h.axes(115, 245, 80, 525, 45, 355, 'x', 'y') +
          h.curve(y => [y * y, y], -1.5, 3.2, 60, sx, sy, p.accent, 2.6) +
          h.curve(y => [2 * y + 3, y], -1.6, 3.2, 20, sx, sy, p.sage, 2.6) +
          h.mono(215, 135, 'x = y^2', p.accent, 13.5) +
          h.mono(430, 280, 'x = 2y + 3', p.sage, 13.5)
        );
      },
      steps: [
        {
          title: 'Find Intersection y-Limits',
          explain: 'Rewrite $2y = x - 3$ as $x = 2y + 3$ and equate to $x = y^2$. Horizontal strips run cleanly from $y = -1$ to $y = 3$.',
          latex: String.raw`y^2 = 2y + 3 \implies (y - 3)(y + 1) = 0 \implies y = -1,\; y = 3`,
          visual: (p, h) => {
            const sx = x => 115 + x * 39;
            const sy = y => 245 - y * 54;
            return h.wrap(
              h.shadedArea(y => [2 * y + 3, y], y => [y * y, y], -1, 3, 50, sx, sy, `url(#${h.hid})`) +
              h.axes(115, 245, 80, 525, 45, 355, 'x', 'y') +
              h.curve(y => [y * y, y], -1.3, 3.15, 55, sx, sy, p.accent, 2.5) +
              h.curve(y => [2 * y + 3, y], -1.4, 3.15, 20, sx, sy, p.sage, 2.5) +
              h.dot(sx(1), sy(-1), p.stroke, 5.5) + h.mono(sx(1) + 12, sy(-1) + 14, '(1, −1)', p.stroke, 12, 'start') +
              h.dot(sx(9), sy(3), p.stroke, 5.5) + h.mono(sx(9) - 10, sy(3) - 12, '(9, 3)', p.stroke, 12, 'end')
            );
          }
        },
        {
          title: 'Integrate Right Minus Left (or 1/6 Shortcut!)',
          explain: 'Integrate $(2y + 3 - y^2)\\,dy$ from $-1$ to $3$—or use the parabolic chord shortcut $\\frac{|a|}{6}(\\Delta y)^3 = \\frac{1}{6}(4)^3 = \\frac{32}{3}$!',
          latex: String.raw`A = \int_{-1}^{3}(2y + 3 - y^2)\,dy = \frac{1}{6}\left(3 - (-1)\right)^3 = \frac{64}{6} = \frac{32}{3}`,
          table: {
            caption: 'Direct Integral vs. Chord Shortcut',
            headers: ['Method', 'Calculation', 'Area'],
            rows: [
              ['Direct Integral', '$\\left[y^2 + 3y - \\frac{y^3}{3}\\right]_{-1}^{3} = 9 - (-\\frac{5}{3})$', '$32/3$'],
              ['Chord Shortcut', '$\\frac{1}{6}(3 - (-1))^3 = \\frac{64}{6}$', '$32/3$']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [25] rs4-16: Five Horses Race Combinations ====================
    'rs4-16': {
      bare: (p, h) => {
        let stalls = '';
        for (let i = 1; i <= 5; i++) {
          const x = 68 + (i - 1) * 96;
          stalls += `<rect x="${x}" y="140" width="80" height="72" rx="9" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            h.mono(x + 40, 182, `H${i}`, p.stroke, 18);
        }
        return h.wrap(
          h.txt(300, 62, '5 Horses in a Race (Pick 3 at Random)', p.stroke, 15) +
          stalls +
          h.mono(300, 275, 'How many 3-horse combinations can be chosen?', p.muted, 13)
        );
      },
      steps: [
        {
          title: 'Count All Possible 3-Horse Selections',
          explain: 'First count how many distinct 3-horse combinations exist out of $5$ horses using $C(5, 3)$.',
          latex: String.raw`C(5, 3) = \frac{5!}{3!\,2!} = \frac{5 \times 4}{2} = 10\text{ combinations}`,
          table: {
            caption: 'All 10 Possible 3-Horse Combinations',
            headers: ['Group', 'Trios'],
            rows: [
              ['Contains H1 (6)', '{1,2,3}, {1,2,4}, {1,2,5}, {1,3,4}, {1,3,5}, {1,4,5}'],
              ['Without H1 (4)', '{2,3,4}, {2,3,5}, {2,4,5}, {3,4,5}'],
              ['Total', '10 equally likely combinations']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Board Key Probability: 1 Winning Selection Out of 10',
          explain: 'Under the board review interpretation (1 specific winning selection out of the $10$ combinations), the probability is $p = \\frac{1}{C(5, 3)} = \\frac{1}{10}$.',
          latex: String.raw`p = \frac{1}{C(5, 3)} = \frac{1}{10}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Winning Combination Probability', p.stroke, 15) +
            h.box(165, 145, 270, 92, 'p = 1 / 10', { sub: '1 winning combo out of C(5,3) = 10', border: p.sage, color: p.sage, fill: p.sageSoft, size: 22 })
          )
        }
      ]
    }
  }, 6);
}