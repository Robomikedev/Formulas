// Visual Step-by-Step Walkthroughs — Batch 3 (rs2-006 to rs2-030)
if (window.ProblemWalkthroughs) {
  window.ProblemWalkthroughs.register({
    // ==================== [1] rs2-006: ODE from General Solution ====================
    'rs2-006': {
      bare: (p, h) => h.wrap(
        h.txt(300, 56, 'Given General Solution', p.stroke, 15) +
        h.box(125, 130, 350, 84, 'y = C₁e⁻²ˣ + C₂e³ˣ', { sub: 'Find the 2nd-order differential equation', border: p.accent, color: p.accent, size: 18 }) +
        h.mono(300, 265, 'Two arbitrary constants (C₁, C₂) → 2nd-order ODE', p.muted, 12.5)
      ),
      steps: [
        {
          title: 'Read the Characteristic Roots from the Exponents',
          explain: 'Each $e^{rx}$ term directly tells you one root $r$ of the auxiliary (characteristic) equation.',
          latex: String.raw`r_1 = -2,\qquad r_2 = 3`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Extract Roots from Exponents', p.stroke, 15) +
            h.box(95, 125, 175, 76, 'C₁e⁻²ˣ', { sub: 'Root r₁ = −2', border: p.accent, color: p.accent, fill: p.accentSoft }) +
            h.box(330, 125, 175, 76, 'C₂e³ˣ', { sub: 'Root r₂ = +3', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.pill(300, 275, 'Factors: (r + 2)(r − 3) = 0', { fill: p.surface, border: p.stroke })
          )
        },
        {
          title: 'Expand & Convert Back to Derivatives',
          explain: 'Multiply $(r + 2)(r - 3) = 0$ and replace $r^2 \\to y\'\'$, $r \\to y\'$, and $1 \\to y$.',
          latex: String.raw`(r + 2)(r - 3) = r^2 - r - 6 = 0 \implies y'' - y' - 6y = 0`,
          table: {
            caption: 'Auxiliary Polynomial → Differential Equation',
            headers: ['Algebraic Term', 'Derivative Term'],
            rows: [
              ['$r^2$', '$y\'\'$'],
              ['$-r$', '$-y\'$'],
              ['$-6$', '$-6y$'],
              ['Equation', '$y\'\' - y\' - 6y = 0$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [2] rs2-007: Missile Hit Probability ====================
    'rs2-007': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, 'Single Missile Outcome', p.stroke, 15) +
        h.barChart([
          { label: 'Hit (p)', value: 30, display: '30% (0.3)' },
          { label: 'Miss (q)', value: 70, display: '70% (0.7)', highlight: true }
        ], { max: 100, y: 315, h: 205 }) +
        h.pill(300, 366, 'Goal: P(at least 1 hit) ≥ 80%', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      steps: [
        {
          title: 'Use the Complement Rule (All Miss)',
          explain: '"At least 1 hit" is the exact opposite of **every single missile missing** ($0.7^n$).',
          latex: String.raw`P(\text{at least 1 hit}) = 1 - (0.7)^n \ge 0.80 \implies (0.7)^n \le 0.20`,
          visual: (p, h) => {
            const targetY = (325 - 0.8 * 215).toFixed(1);
            return h.wrap(
              h.txt(300, 34, 'Probability of At Least 1 Hit vs. Missiles Fired', p.stroke, 14) +
              h.barChart([
                { label: 'n = 1', value: 30, display: '30%' },
                { label: 'n = 2', value: 51, display: '51%' },
                { label: 'n = 3', value: 65.7, display: '65.7%' },
                { label: 'n = 4', value: 76.0, display: '76.0%' },
                { label: 'n = 5', value: 83.2, display: '83.2%', highlight: true }
              ], { max: 100, y: 325, h: 215 }) +
              `<line x1="70" y1="${targetY}" x2="530" y2="${targetY}" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="6 5"/>` +
              h.pill(165, Number(targetY) - 18, '80% Target', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          }
        },
        {
          title: 'Solve for n & Round Up',
          explain: 'Take natural logs (remember $\\ln 0.7$ is negative, so dividing flips $\\le$ to $\\ge$) and round up to the next whole missile.',
          latex: String.raw`n \ge \frac{\ln(0.20)}{\ln(0.70)} = 4.512 \implies n = 5\text{ missiles}`,
          table: {
            caption: 'Checking Whole Numbers of Missiles',
            headers: ['Missiles ($n$)', '$P(\\text{all miss}) = 0.7^n$', '$P(\\ge 1\\text{ hit})$', 'Meets 80%?'],
            rows: [
              ['4', '0.2401', '75.99%', 'No'],
              ['5', '0.1681', '83.19%', 'Yes!']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [3] rs2-008: Centroid Between Two Parabolas ====================
    'rs2-008': {
      bare: (p, h) => {
        const sx = x => 115 + x * 90;
        const sy = y => 335 - y * 65;
        return h.wrap(
          h.axes(115, 335, 80, 525, 45, 360, 'x', 'y') +
          h.curve(x => [x, 2 * Math.sqrt(x)], 0, 4.15, 50, sx, sy, p.sage, 2.5) +
          h.curve(x => [x, (x * x) / 4], 0, 4.15, 50, sx, sy, p.accent, 2.5) +
          h.mono(230, 150, 'y² = 4x', p.sage, 13.5) +
          h.mono(385, 255, 'x² = 4y', p.accent, 13.5)
        );
      },
      steps: [
        {
          title: 'Find Intersection Points & Symmetry',
          explain: 'Both parabolas meet at $(0, 0)$ and $(4, 4)$. Because swapping $x$ and $y$ gives the exact same region, $\\bar{x} = \\bar{y}$!',
          latex: String.raw`\left(\frac{x^2}{4}\right)^2 = 4x \implies x(x^3 - 64) = 0 \implies x = 0,\; 4`,
          visual: (p, h) => {
            const sx = x => 115 + x * 90;
            const sy = y => 335 - y * 65;
            return h.wrap(
              h.shadedArea(x => [x, 2 * Math.sqrt(x)], x => [x, (x * x) / 4], 0, 4, 45, sx, sy, `url(#${h.hid})`) +
              h.axes(115, 335, 80, 525, 45, 360, 'x', 'y') +
              h.curve(x => [x, 2 * Math.sqrt(x)], 0, 4, 45, sx, sy, p.sage, 2.4) +
              h.curve(x => [x, (x * x) / 4], 0, 4, 45, sx, sy, p.accent, 2.4) +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(4.2)}" y2="${sy(4.2)}" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
              h.dot(sx(0), sy(0), p.stroke, 5) + h.dot(sx(4), sy(4), p.stroke, 5) +
              h.mono(sx(4) + 10, sy(4) - 6, '(4, 4)', p.stroke, 12.5, 'start')
            );
          }
        },
        {
          title: 'Compute Area A and Moment M_y',
          explain: 'Integrate $(y_{\\text{top}} - y_{\\text{bot}})$ for area, and $x(y_{\\text{top}} - y_{\\text{bot}})$ for the first moment.',
          latex: String.raw`A = \int_0^4 \left(2x^{1/2} - \frac{x^2}{4}\right)dx = \frac{16}{3},\qquad M_y = \int_0^4 x\left(2x^{1/2} - \frac{x^2}{4}\right)dx = \frac{48}{5}`,
          table: {
            caption: 'Definite Integrals from $x = 0$ to $x = 4$',
            headers: ['Quantity', 'Antiderivative', 'Value at $x=4$'],
            rows: [
              ['Area ($A$)', '$\\frac{4}{3}x^{3/2} - \\frac{x^3}{12}$', '$\\frac{32}{3} - \\frac{16}{3} = \\frac{16}{3}$'],
              ['Moment ($M_y$)', '$\\frac{4}{5}x^{5/2} - \\frac{x^4}{16}$', '$\\frac{128}{5} - 16 = \\frac{48}{5}$']
            ]
          }
        },
        {
          title: 'Divide M_y by A',
          explain: 'Divide $\\frac{48}{5}$ by $\\frac{16}{3}$ to get $\\bar{x} = 1.8$, and by symmetry $\\bar{y} = 1.8$.',
          latex: String.raw`\bar{x} = \frac{M_y}{A} = \frac{48/5}{16/3} = \frac{9}{5} = 1.8 \implies (\bar{x}, \bar{y}) = (1.8, 1.8)`,
          visual: (p, h) => {
            const sx = x => 115 + x * 90;
            const sy = y => 335 - y * 65;
            return h.wrap(
              h.shadedArea(x => [x, 2 * Math.sqrt(x)], x => [x, (x * x) / 4], 0, 4, 45, sx, sy, `url(#${h.hidSage})`) +
              h.axes(115, 335, 80, 525, 45, 360, 'x', 'y') +
              h.curve(x => [x, 2 * Math.sqrt(x)], 0, 4, 45, sx, sy, p.stroke, 2.2) +
              h.curve(x => [x, (x * x) / 4], 0, 4, 45, sx, sy, p.stroke, 2.2) +
              h.dot(sx(1.8), sy(1.8), p.accent, 6.5) +
              h.pill(sx(1.8) + 82, sy(1.8) + 26, 'Centroid (1.8, 1.8)', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        }
      ]
    },

    // ==================== [4] rs2-009: Cylindrical Tank in Pints ====================
    'rs2-009': {
      bare: (p, h) => h.wrap(
        `<ellipse cx="300" cy="105" rx="88" ry="26" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<path d="M 212,105 V 285 A 88,26 0 0 0 388,285 V 105" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<ellipse cx="300" cy="285" rx="88" ry="26" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
        h.dimLine(212, 66, 388, 66, 'D = 30 cm', { kind: 'a', oy: -16 }) +
        h.dimLine(420, 105, 420, 285, 'h = 40 cm', { kind: 'k', ox: 46, oy: 0 }) +
        h.mono(300, 355, 'Convert full volume to US pints', p.muted, 12.5)
      ),
      steps: [
        {
          title: 'Compute Cylinder Volume in cm³',
          explain: 'With diameter $30\\text{ cm}$, the radius is $r = 15\\text{ cm}$. Use $V = \\pi r^2 h$.',
          latex: String.raw`V = \pi(15)^2(40) = 9000\pi \approx 28,274.33\text{ cm}^3`,
          table: {
            caption: 'Cylinder Dimensions',
            headers: ['Property', 'Value'],
            rows: [
              ['Diameter ($D$)', '$30\\text{ cm}$'],
              ['Radius ($r = D/2$)', '$15\\text{ cm}$'],
              ['Height ($h$)', '$40\\text{ cm}$'],
              ['Volume ($V$)', '$28,274.33\\text{ cm}^3$ ($28.274\\text{ L}$)']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Convert cm³ to US Pints',
          explain: 'One US liquid pint equals $473.176\\text{ cm}^3$ (or $1\\text{ L} \\approx 2.1134\\text{ pints}$).',
          latex: String.raw`\text{Pints} = \frac{28,274.33\text{ cm}^3}{473.176\text{ cm}^3/\text{pint}} \approx 59.75 \implies 59\text{ pints}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Unit Conversion to Pints', p.stroke, 15) +
            h.box(65, 145, 180, 82, '28,274 cm³', { sub: '28.274 Liters' }) +
            h.arrow(255, 186, 340, 186, 's', 2.4) +
            h.mono(298, 168, '÷ 473.2', p.sage, 12) +
            h.box(350, 145, 185, 82, '59 pints', { sub: 'Nearest choice: 59', border: p.sage, color: p.sage, fill: p.sageSoft, size: 18 })
          )
        }
      ]
    },

    // ==================== [5] rs2-010: Orthogonal Trajectories of y = cx³ ====================
    'rs2-010': {
      bare: (p, h) => {
        const sx = x => 300 + x * 65;
        const sy = y => 205 - y * 48;
        return h.wrap(
          h.axes(300, 205, 85, 515, 40, 365, 'x', 'y') +
          h.curve(x => [x, 0.5 * x ** 3], -1.8, 1.8, 50, sx, sy, p.accent, 2.2) +
          h.curve(x => [x, -0.5 * x ** 3], -1.8, 1.8, 50, sx, sy, p.accent, 2.2) +
          h.pill(425, 68, 'Family: y = cx^3', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Find the Slope Formula of y = cx³',
          explain: 'Differentiate $y = cx^3$ and eliminate $c = y/x^3$ so the slope depends only on $x$ and $y$.',
          latex: String.raw`y' = 3cx^2 = 3\left(\frac{y}{x^3}\right)x^2 = \frac{3y}{x}`,
          table: {
            caption: '3-Step Orthogonal Trajectory Recipe',
            headers: ['Step', 'Action', 'Result'],
            rows: [
              ['1. Original ODE', 'Eliminate $c$', '$y\' = \\frac{3y}{x}$'],
              ['2. Perpendicular', 'Negative reciprocal', '$y\' = -\\frac{x}{3y}$'],
              ['3. Integrate', 'Separate $x$ and $y$', '$x^2 + 3y^2 = k^2$']
            ],
            highlightRow: 0
          }
        },
        {
          title: 'Take Negative Reciprocal & Integrate',
          explain: 'Perpendicular curves have slope $-1/y\' = -\\frac{x}{3y}$. Separate variables and integrate—the result is a family of concentric ellipses!',
          latex: String.raw`3y\,dy = -x\,dx \implies \frac{3}{2}y^2 = -\frac{1}{2}x^2 + C \implies x^2 + 3y^2 = k^2`,
          visual: (p, h) => {
            const sx = x => 300 + x * 65;
            const sy = y => 205 - y * 48;
            return h.wrap(
              h.axes(300, 205, 85, 515, 40, 365, 'x', 'y') +
              h.curve(x => [x, 0.5 * x ** 3], -1.8, 1.8, 50, sx, sy, p.grid, 2) +
              h.curve(x => [x, -0.5 * x ** 3], -1.8, 1.8, 50, sx, sy, p.grid, 2) +
              `<ellipse cx="300" cy="205" rx="145" ry="62" fill="none" stroke="${p.sage}" stroke-width="2.6"/>` +
              `<ellipse cx="300" cy="205" rx="95" ry="40" fill="none" stroke="${p.sage}" stroke-width="2.2"/>` +
              h.pill(425, 68, 'x^2 + 3y^2 = k^2 (Ellipses)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [6] rs2-011: Years to Compound P2,500 -> P6,000 ====================
    'rs2-011': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Compound Growth Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, 'Year 0'], [1, 't = ? yrs']],
          arrows: [
            { frac: 0, dir: 'down', len: 70, label: 'P2,500', color: 'k' },
            { frac: 1, dir: 'up', len: 102, label: 'P6,000', color: 's' }
          ],
          note: '12% compounded quarterly (m = 4)'
        })
      ),
      steps: [
        {
          title: 'Set Up Quarterly Compounding Equation',
          explain: 'Quarterly means $m = 4$ periods/year, so $i = 12\\%/4 = 3\\%$ per quarter and total quarters $n = 4t$.',
          latex: String.raw`6000 = 2500(1.03)^{4t} \implies (1.03)^{4t} = \frac{6000}{2500} = 2.4`,
          table: {
            caption: 'Growth Factor Setup',
            headers: ['Parameter', 'Value'],
            rows: [
              ['Growth Ratio ($F/P$)', '$6000 / 2500 = 2.4$'],
              ['Quarterly Rate ($i$)', '$12\\% / 4 = 3\\% = 0.03$'],
              ['Total Quarters ($n$)', '$4t$']
            ]
          }
        },
        {
          title: 'Use Natural Logs to Solve for Years t',
          explain: 'Take $\\ln$ of both sides to bring $4t$ down, then divide by $4\\ln(1.03)$.',
          latex: String.raw`4t = \frac{\ln(2.4)}{\ln(1.03)} = 29.61\text{ quarters} \implies t = \frac{29.61}{4} = 7.40\text{ years}`,
          visual: (p, h) => {
            const sx = t => 95 + t * 52;
            const sy = v => 335 - (v / 6800) * 240;
            return h.wrap(
              h.axes(95, 335, 75, 530, 55, 355, 't (yrs)', 'Value') +
              h.curve(t => [t, 2500 * Math.pow(1.03, 4 * t)], 0, 8, 60, sx, sy, p.accent, 2.8) +
              h.dot(sx(7.4), sy(6000), p.sage, 6) +
              `<line x1="${sx(7.4)}" y1="${sy(6000)}" x2="${sx(7.4)}" y2="335" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.pill(sx(7.4) - 80, sy(6000) - 6, 't = 7.40 yrs → P6,000', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [7] rs2-012: Effective Rate of 13% Quarterly ====================
    'rs2-012': {
      bare: (p, h) => h.wrap(
        h.txt(300, 48, '13% Nominal Compounded Quarterly', p.stroke, 15) +
        h.box(70, 145, 100, 68, 'Q1', { sub: '+3.25%' }) +
        h.box(190, 145, 100, 68, 'Q2', { sub: '+3.25%' }) +
        h.box(310, 145, 100, 68, 'Q3', { sub: '+3.25%' }) +
        h.box(430, 145, 100, 68, 'Q4', { sub: '+3.25%' }) +
        h.mono(300, 275, 'What is the true 1-year effective rate?', p.muted, 13)
      ),
      steps: [
        {
          title: 'Apply Effective Annual Rate Formula',
          explain: 'Each quarter multiplies your money by $1 + \\frac{0.13}{4} = 1.0325$. Compounding 4 times gives $(1.0325)^4 - 1$.',
          latex: String.raw`i_e = \left(1 + \frac{0.13}{4}\right)^4 - 1 = (1.0325)^4 - 1 = 0.13647 \approx 13.64\%`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Nominal vs. Effective Annual Rate', p.stroke, 15) +
            h.barChart([
              { label: 'Nominal (r)', value: 13.0, display: '13.00%' },
              { label: 'Effective (i_e)', value: 13.64, display: '13.64%', highlight: true }
            ], { max: 16, y: 330, h: 215 })
          )
        }
      ]
    },

    // ==================== [8] rs2-013: Hollow Shaft Tangent Chord ====================
    'rs2-013': {
      bare: (p, h) => {
        const cx = 300, cy = 205, R = 135, r = 84;
        const half = Math.sqrt(R * R - r * r);
        return h.wrap(
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.2"/>` +
          `<line x1="${(cx - half).toFixed(1)}" y1="${cy - r}" x2="${(cx + half).toFixed(1)}" y2="${cy - r}" stroke="${p.accent}" stroke-width="3"/>` +
          h.dot(cx, cy, p.stroke, 4.5) +
          h.mono(cx, cy - r - 14, 'Chord = 25 cm (tangent)', p.accent, 13) +
          h.mono(cx, cy + 28, 'Inner r = 10 cm', p.stroke, 12.5)
        );
      },
      steps: [
        {
          title: 'Form a Right Triangle at the Tangent Point',
          explain: 'The inner radius ($r = 10\\text{ cm}$) meets the tangent chord at $90^\\circ$ and splits the $25\\text{ cm}$ chord cleanly in half ($12.5\\text{ cm}$).',
          latex: String.raw`\text{Half-chord} = \frac{25}{2} = 12.5\text{ cm},\qquad r = 10\text{ cm}`,
          visual: (p, h) => {
            const cx = 300, cy = 205, R = 135, r = 84;
            const half = Math.sqrt(R * R - r * r);
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="2"/>` +
              `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.grid}" stroke-width="1.8"/>` +
              `<polygon points="${cx},${cy} ${cx},${cy - r} ${(cx + half).toFixed(1)},${cy - r}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.8"/>` +
              h.rightAngle(cx, cy - r, 1, 0, 0, 1, 14, p.sage) +
              h.mono(cx - 12, cy - r / 2, 'r = 10', p.stroke, 13, 'end') +
              h.mono(cx + half / 2, cy - r - 12, '12.5 cm', p.accent, 13) +
              h.mono(cx + half / 2 + 20, cy - r / 2 + 12, 'R = ?', p.sage, 14, 'start')
            );
          }
        },
        {
          title: 'Solve for Outer Radius R (Pythagoras)',
          explain: 'The outer radius $R$ is the hypotenuse of the $10$–$12.5$ right triangle.',
          latex: String.raw`R = \sqrt{10^2 + 12.5^2} = \sqrt{256.25} \approx 16\text{ cm}`,
          table: {
            caption: 'Right Triangle Sides',
            headers: ['Leg 1 ($r$)', 'Leg 2 ($L/2$)', 'Hypotenuse ($R$)'],
            rows: [['$10\\text{ cm}$', '$12.5\\text{ cm}$', '$\\sqrt{100 + 156.25} = 16.01 \\approx 16\\text{ cm}$']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [9] rs2-014: Equivalent Quarterly Rate ====================
    'rs2-014': {
      bare: (p, h) => h.wrap(
        h.txt(300, 48, 'Equivalent Nominal Interest Rates', p.stroke, 15) +
        h.box(70, 135, 200, 88, 'r = ?%', { sub: 'Compounded Quarterly (m = 4)', border: p.accent, color: p.accent }) +
        h.mono(300, 184, '=', p.stroke, 24) +
        h.box(330, 135, 200, 88, '15%', { sub: 'Compounded Semi-Annually (m = 2)', border: p.sage, color: p.sage })
      ),
      steps: [
        {
          title: 'Equate Both 1-Year Growth Factors',
          explain: 'Two rates are equivalent when they grow $1$ peso to the exact same amount after $1$ year.',
          latex: String.raw`\left(1 + \frac{r}{4}\right)^4 = \left(1 + \frac{0.15}{2}\right)^2 = (1.075)^2`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Take Square Root of Both Sides (4 → 2, 2 → 1)', p.stroke, 14.5) +
            h.box(115, 135, 370, 86, '(1 + r/4)² = 1.075', { sub: 'Then take square root once more: 1 + r/4 = √1.075', border: p.accent, color: p.accent, fill: p.accentSoft })
          )
        },
        {
          title: 'Solve for Nominal Quarterly Rate r',
          explain: 'Subtract $1$ from $\\sqrt{1.075}$ to get the quarterly rate, then multiply by $4$.',
          latex: String.raw`1 + \frac{r}{4} = \sqrt{1.075} = 1.036822 \implies r = 4(0.036822) = 14.73\%`,
          table: {
            caption: 'Equivalent Rates Check',
            headers: ['Compounding', 'Nominal Rate', 'Effective Annual Rate'],
            rows: [
              ['Semi-Annual ($m=2$)', '15.00%', '$15.5625\\%$'],
              ['Quarterly ($m=4$)', '14.73%', '$15.5625\\%$']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [10] rs2-015: Quarterly Sinking Fund ====================
    'rs2-015': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'Quarterly Sinking Fund Timeline', p.stroke, 15) +
        h.cashFlow({
          ticks: [[0, '0'], [0.25, '1'], [0.5, '2'], [0.75, '...'], [1, '32 (8 yr)']],
          arrows: [
            { frac: 0.25, dir: 'down', len: 60, label: 'A?', color: 'a' },
            { frac: 0.5, dir: 'down', len: 60, color: 'a' },
            { frac: 1, dir: 'up', len: 100, label: 'F = P27,000', color: 's' }
          ],
          note: '12% compounded quarterly · deposits every 3 months for 8 years'
        })
      ),
      steps: [
        {
          title: 'Convert to Quarterly Rate & Total Deposits',
          explain: 'Every 3 months means $4$ deposits per year: $i = 12\\%/4 = 3\\%$ and $n = 8 \\times 4 = 32$ deposits.',
          latex: String.raw`i = 0.03,\qquad n = 32,\qquad F = \text{P}27,000`,
          table: {
            caption: 'Sinking Fund Parameters',
            headers: ['Variable', 'Value'],
            rows: [
              ['Target Future Fund ($F$)', 'P27,000'],
              ['Quarterly Rate ($i$)', '$3\\% = 0.03$'],
              ['Total Deposits ($n$)', '32 quarters']
            ]
          }
        },
        {
          title: 'Solve Future-Worth Annuity for Deposit A',
          explain: 'Use the sinking fund factor $A = F \\cdot \\frac{i}{(1+i)^n - 1}$.',
          latex: String.raw`A = 27000 \cdot \frac{0.03}{(1.03)^{32} - 1} = 27000 \cdot \frac{0.03}{1.57508} = \text{P}514.25`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Deposits vs. Interest Earned', p.stroke, 15) +
            h.barChart([
              { label: '32 Deposits', value: 16456, display: 'P16,456' },
              { label: 'Interest', value: 10544, display: 'P10,544' },
              { label: 'Final Fund (F)', value: 27000, display: 'P27,000', highlight: true }
            ], { max: 31000, y: 330, h: 215 })
          )
        }
      ]
    },

    // ==================== [11] rs2-016: Work Done by Angled Force ====================
    'rs2-016': {
      bare: (p, h) => h.wrap(
        `<line x1="70" y1="285" x2="530" y2="285" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<rect x="165" y="210" width="110" height="75" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        h.arrow(275, 245, 425, 165, 'a', 3.2) +
        `<line x1="275" y1="245" x2="430" y2="245" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
        `<path d="M 335,245 A 60,60 0 0 0 328,217" fill="none" stroke="${p.accent}" stroke-width="2.2"/>` +
        h.mono(355, 232, '28°', p.accent, 13.5) +
        h.mono(358, 178, 'F = 250 lb', p.accent, 14) +
        h.dimLine(165, 325, 365, 325, 'd = 2 ft', { kind: 's', oy: 18 })
      ),
      steps: [
        {
          title: 'Use Only the Horizontal Force Component',
          explain: 'Only the part of the force pushing along the direction of motion ($F\\cos 28^\\circ$) does work.',
          latex: String.raw`W = (F\cos 28^\circ)\,d = 250\cos 28^\circ \cdot 2 = 441.47\text{ ft-lb}`,
          visual: (p, h) => h.wrap(
            `<line x1="70" y1="285" x2="530" y2="285" stroke="${p.stroke}" stroke-width="2.2"/>` +
            `<rect x="165" y="210" width="110" height="75" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            h.arrow(275, 245, 425, 165, 'k', 2, true) +
            h.arrow(275, 245, 425, 245, 's', 3.6) +
            h.pill(375, 272, 'F_x = 250 cos 28° = 220.7 lb', { fill: p.surface, border: p.sage, color: p.sage, size: 12 }) +
            h.pill(300, 110, 'Work = 220.7 lb × 2 ft = 441.47 ft-lb', { fill: p.surface, border: p.accent, color: p.accent })
          )
        },
        {
          title: 'Convert ft-lb to Joules (J)',
          explain: 'The choices are in Joules! Multiply by $1\\text{ ft-lb} = 1.3558\\text{ J}$.',
          latex: String.raw`W = 441.47\text{ ft-lb} \times 1.3558\frac{\text{J}}{\text{ft-lb}} = 598.5 \approx 598\text{ J}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Convert English Work to SI Joules', p.stroke, 15) +
            h.box(70, 145, 175, 82, '441.47 ft-lb') +
            h.arrow(255, 186, 340, 186, 's', 2.4) +
            h.mono(298, 168, '× 1.3558', p.sage, 12) +
            h.box(350, 145, 180, 82, '598 J', { border: p.sage, color: p.sage, fill: p.sageSoft, size: 20 })
          )
        }
      ]
    },

    // ==================== [12] rs2-017: Truck Speed After 5 Seconds ====================
    'rs2-017': {
      bare: (p, h) => {
        const sx = t => 100 + t * 80;
        const sy = v => 330 - v * 7.5;
        return h.wrap(
          h.txt(300, 34, 'Constant Acceleration: a = 6 m/s²', p.stroke, 15) +
          h.axes(100, 330, 80, 530, 55, 355, 't (s)', 'v (m/s)') +
          `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(5)}" y2="${sy(30)}" stroke="${p.accent}" stroke-width="3"/>` +
          h.dot(sx(0), sy(0), p.stroke, 5) +
          h.dot(sx(5), sy(30), p.accent, 6) +
          h.mono(sx(5), 352, 't = 5 s', p.stroke, 12.5) +
          h.mono(sx(5) - 14, sy(30) - 12, 'v = ?', p.accent, 14, 'end')
        );
      },
      steps: [
        {
          title: 'Add 6 m/s Every Second',
          explain: 'Starting from rest ($v_0 = 0$) with $a = 6\\text{ m/s}^2$, the truck gains $6\\text{ m/s}$ each second.',
          latex: String.raw`v = v_0 + at = 0 + (6)(5) = 30\text{ m/s}`,
          table: {
            caption: 'Speed Growing by $+6\\text{ m/s}$ Each Second',
            headers: ['Time $t$ (s)', '0', '1', '2', '3', '4', '5'],
            rows: [['Speed $v$ (m/s)', '0', '6', '12', '18', '24', '30']],
            highlightCol: 6
          }
        }
      ]
    },

    // ==================== [13] rs2-018: Car Average Velocity ====================
    'rs2-018': {
      bare: (p, h) => {
        const sx = t => 100 + t * 40;
        const sy = v => 330 - v * 5.6;
        return h.wrap(
          h.txt(300, 34, 'Constant Acceleration: a = 4 ft/s²', p.stroke, 15) +
          h.axes(100, 330, 80, 530, 55, 355, 't (s)', 'v (fps)') +
          `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(10)}" y2="${sy(40)}" stroke="${p.accent}" stroke-width="3"/>` +
          h.dot(sx(0), sy(0), p.stroke, 5) +
          h.dot(sx(10), sy(40), p.accent, 5.5) +
          h.mono(sx(10), 352, 't = 10 s', p.stroke, 12.5)
        );
      },
      steps: [
        {
          title: 'Find Final Speed at t = 10 s',
          explain: 'Starting from rest ($v_0 = 0$), multiply acceleration by time.',
          latex: String.raw`v_f = v_0 + at = 0 + (4)(10) = 40\text{ fps}`,
          visual: (p, h) => {
            const sx = t => 100 + t * 40;
            const sy = v => 330 - v * 5.6;
            return h.wrap(
              h.axes(100, 330, 80, 530, 55, 355, 't (s)', 'v (fps)') +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(10)}" y2="${sy(40)}" stroke="${p.accent}" stroke-width="3"/>` +
              `<line x1="100" y1="${sy(20)}" x2="${sx(10)}" y2="${sy(20)}" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 5"/>` +
              h.dot(sx(10), sy(40), p.accent, 5.5) +
              h.mono(88, sy(40) + 4, '40', p.accent, 12, 'end') +
              h.pill(250, sy(20) - 18, 'v_avg = (0 + 40)/2 = 20 fps', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Average Initial & Final Velocity',
          explain: 'For constant acceleration, the average velocity is simply the midpoint between $v_0$ and $v_f$.',
          latex: String.raw`v_{\text{avg}} = \frac{v_0 + v_f}{2} = \frac{0 + 40}{2} = 20\text{ fps}`,
          table: {
            caption: 'Uniform Acceleration Velocity Summary',
            headers: ['Start ($v_0$)', 'End ($v_f$)', 'Average ($v_{\\text{avg}}$)'],
            rows: [['0 fps', '40 fps', '20 fps']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [14] rs2-019: Free Fall from 80 m ====================
    'rs2-019': {
      bare: (p, h) => h.wrap(
        `<line x1="150" y1="335" x2="450" y2="335" stroke="${p.stroke}" stroke-width="2.6"/>` +
        `<circle cx="300" cy="85" r="14" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.arrow(300, 108, 300, 315, 'a', 2.4, true) +
        h.dimLine(215, 85, 215, 335, 'h = 80 m', { kind: 'k', ox: -48, oy: 0 }) +
        h.mono(330, 90, 'Dropped (v₀ = 0)', p.stroke, 12.5, 'start') +
        h.mono(330, 210, 'g = 9.81 m/s²', p.muted, 12.5, 'start')
      ),
      steps: [
        {
          title: 'Use Free-Fall Formula h = ½gt²',
          explain: 'Because the ball is **dropped** ($v_0 = 0$), the distance formula simplifies to $h = \\frac{1}{2}gt^2$.',
          latex: String.raw`80 = \frac{1}{2}(9.81)t^2 \implies t^2 = \frac{160}{9.81} = 16.31`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Distance Fallen Each Second', p.stroke, 15) +
            h.barChart([
              { label: '1 s', value: 4.9, display: '4.9 m' },
              { label: '2 s', value: 19.6, display: '19.6 m' },
              { label: '3 s', value: 44.1, display: '44.1 m' },
              { label: '4 s', value: 78.5, display: '78.5 m', highlight: true }
            ], { max: 90, y: 330, h: 215 })
          )
        },
        {
          title: 'Take the Square Root',
          explain: 'Take $\\sqrt{16.31}$ to find the time to hit the ground.',
          latex: String.raw`t = \sqrt{16.31} = 4.04 \approx 4.0\text{ seconds}`,
          table: {
            caption: 'Free-Fall Result',
            headers: ['Formula', 'Substitution', 'Time $t$'],
            rows: [['$t = \\sqrt{2h/g}$', '$\\sqrt{160/9.81}$', '$4.04 \\approx 4.0\\text{ s}$']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [15] rs2-020: Multiplicity of Zero ====================
    'rs2-020': {
      bare: (p, h) => h.wrap(
        h.txt(300, 62, 'Polynomial in Factored Power Form', p.stroke, 15) +
        h.box(160, 140, 280, 92, 'P(x) = [ (x − 3)² ]³', { sub: 'How many times is x = 3 a root?', border: p.accent, color: p.accent, size: 19 })
      ),
      steps: [
        {
          title: 'Apply Power-of-a-Power Rule',
          explain: 'When raising a power to another power, **multiply** the exponents: $(a^m)^n = a^{m \\cdot n}$.',
          latex: String.raw`P(x) = \left[(x - 3)^2\right]^3 = (x - 3)^{2 \times 3} = (x - 3)^6`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Multiply the Nested Exponents', p.stroke, 15) +
            h.box(80, 135, 165, 78, '(x − 3)²', { sub: 'Inner power = 2' }) +
            h.mono(276, 178, '× 3 →', p.accent, 18) +
            h.box(325, 135, 195, 78, '(x − 3)⁶', { sub: 'Multiplicity = 6', border: p.sage, color: p.sage, fill: p.sageSoft, size: 18 })
          )
        }
      ]
    },

    // ==================== [16] rs2-021: Stone Dropped from Ascending Balloon ====================
    'rs2-021': {
      bare: (p, h) => h.wrap(
        `<line x1="90" y1="335" x2="510" y2="335" stroke="${p.stroke}" stroke-width="2.6"/>` +
        `<circle cx="240" cy="145" r="34" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
        `<rect x="228" y="185" width="24" height="18" rx="3" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>` +
        h.arrow(240, 105, 240, 52, 's', 2.6) +
        h.mono(258, 72, 'v₀ = +7.5 m/s (up)', p.sage, 12.5, 'start') +
        h.dimLine(155, 194, 155, 335, 'h = ?', { kind: 'a', ox: -36, oy: 0 }) +
        h.mono(410, 260, 'Hits ground in t = 8 s', p.accent, 12.5)
      ),
      steps: [
        {
          title: 'Notice the Upward Initial Velocity',
          explain: 'When released from an ascending balloon, the stone inherits the balloon\'s upward speed ($v_0 = +7.5\\text{ m/s}$)—it rises briefly before falling down!',
          latex: String.raw`v_0 = +7.5\text{ m/s},\qquad a = -9.81\text{ m/s}^2,\qquad t = 8\text{ s}`,
          visual: (p, h) => h.wrap(
            `<line x1="90" y1="335" x2="510" y2="335" stroke="${p.stroke}" stroke-width="2.4"/>` +
            `<path d="M 190,195 Q 245,105 300,195 T 410,335" fill="none" stroke="${p.accent}" stroke-width="2.8" stroke-dasharray="7 4"/>` +
            h.dot(190, 195, p.sage, 5.5) + h.mono(175, 195, 'Release (y = 0)', p.sage, 12, 'end') +
            h.dot(410, 335, p.accent, 5.5) + h.mono(425, 326, 'Ground (y = −h)', p.accent, 12, 'start') +
            h.pill(320, 95, 'Rises slightly first, then falls!', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
          )
        },
        {
          title: 'Compute Vertical Displacement y',
          explain: 'Use $y = v_0 t - \\frac{1}{2}gt^2$ (taking upward as positive). The negative sign simply means the ground is below the release point.',
          latex: String.raw`y = (7.5)(8) - \frac{1}{2}(9.81)(8^2) = 60 - 313.92 = -253.92\text{ m}`,
          table: {
            caption: 'Displacement Terms ($t = 8\\text{ s}$)',
            headers: ['Term', 'Calculation', 'Value'],
            rows: [
              ['Upward boost ($v_0 t$)', '$7.5 \\times 8$', '$+60.00\\text{ m}$'],
              ['Gravity drop ($-\\frac{1}{2}gt^2$)', '$-4.905 \\times 64$', '$-313.92\\text{ m}$'],
              ['Height $h = |y|$', '$313.92 - 60$', '$253.91\\text{ m}$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [17] rs2-022: Regular Pentagon Interior Angle ====================
    'rs2-022': {
      bare: (p, h) => {
        const cx = 300, cy = 205, R = 128;
        const pts = [];
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
        }
        return h.wrap(
          `<polygon points="${pts.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>` +
          h.txt(300, 215, 'Regular Pentagon (n = 5)', p.stroke, 14) +
          h.mono(pts[2][0] - 28, pts[2][1] - 22, 'θ = ?', p.accent, 15)
        );
      },
      steps: [
        {
          title: 'Split Into (n − 2) = 3 Triangles',
          explain: 'Draw diagonals from one corner: any pentagon splits into $5 - 2 = 3$ triangles, so all interior angles sum to $3 \\times 180^\\circ = 540^\\circ$.',
          latex: String.raw`S = (5 - 2) \times 180^\circ = 540^\circ \implies \theta = \frac{540^\circ}{5} = 108^\circ`,
          visual: (p, h) => {
            const cx = 300, cy = 205, R = 128;
            const pts = [];
            for (let i = 0; i < 5; i++) {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
              pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
            }
            return h.wrap(
              `<polygon points="${pts.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
              `<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${pts[2][0].toFixed(1)}" y2="${pts[2][1].toFixed(1)}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>` +
              `<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${pts[3][0].toFixed(1)}" y2="${pts[3][1].toFixed(1)}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>` +
              h.mono(300, 245, '180°', p.sage, 14) +
              h.mono(230, 200, '180°', p.sage, 13) +
              h.mono(370, 200, '180°', p.sage, 13) +
              h.pill(300, 362, '540° ÷ 5 equal corners = 108°', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [18] rs2-023: 2x2 Matrix Determinant ====================
    'rs2-023': {
      bare: (p, h) => h.wrap(
        h.txt(300, 56, '2 × 2 Determinant', p.stroke, 15) +
        `<line x1="215" y1="125" x2="215" y2="275" stroke="${p.stroke}" stroke-width="2.8"/>` +
        `<line x1="385" y1="125" x2="385" y2="275" stroke="${p.stroke}" stroke-width="2.8"/>` +
        h.mono(260, 172, '7', p.stroke, 28) + h.mono(340, 172, '6', p.stroke, 28) +
        h.mono(260, 242, '5', p.stroke, 28) + h.mono(340, 242, '9', p.stroke, 28)
      ),
      steps: [
        {
          title: 'Multiply Diagonals & Subtract (ad − bc)',
          explain: 'Multiply the **main diagonal** (down-right: $7 \\times 9 = 63$) and subtract the **other diagonal** (up-right: $5 \\times 6 = 30$).',
          latex: String.raw`\det = (7)(9) - (6)(5) = 63 - 30 = 33`,
          visual: (p, h) => h.wrap(
            `<line x1="215" y1="110" x2="215" y2="260" stroke="${p.stroke}" stroke-width="2.6"/>` +
            `<line x1="385" y1="110" x2="385" y2="260" stroke="${p.stroke}" stroke-width="2.6"/>` +
            `<line x1="245" y1="140" x2="355" y2="238" stroke="${p.sage}" stroke-width="18" stroke-linecap="round" opacity="0.28"/>` +
            `<line x1="245" y1="238" x2="355" y2="140" stroke="${p.accent}" stroke-width="18" stroke-linecap="round" opacity="0.28"/>` +
            h.mono(260, 160, '7', p.sage, 26) + h.mono(340, 160, '6', p.accent, 26) +
            h.mono(260, 230, '5', p.accent, 26) + h.mono(340, 230, '9', p.sage, 26) +
            h.pill(180, 320, '+ (7 × 9) = +63', { fill: p.surface, border: p.sage, color: p.sage }) +
            h.pill(420, 320, '− (5 × 6) = −30', { fill: p.surface, border: p.accent, color: p.accent })
          )
        }
      ]
    },

    // ==================== [19] rs2-024: Identify Odd Function ====================
    'rs2-024': {
      bare: (p, h) => {
        const sx1 = x => 165 + x * 48, sy1 = y => 260 - y * 28;
        const sx2 = x => 435 + x * 48, sy2 = y => 210 - y * 16;
        return h.wrap(
          h.txt(165, 42, 'Even Symmetry: f(−x) = f(x)', p.stroke, 13.5) +
          h.axes(165, 260, 60, 270, 75, 315, 'x', 'y') +
          h.curve(x => [x, x * x], -2, 2, 40, sx1, sy1, p.muted, 2.4) +
          h.txt(435, 42, 'Odd Symmetry: f(−x) = −f(x)', p.stroke, 13.5) +
          h.axes(435, 210, 330, 540, 75, 345, 'x', 'y') +
          h.curve(x => [x, x ** 3], -1.9, 1.9, 50, sx2, sy2, p.accent, 2.6)
        );
      },
      steps: [
        {
          title: 'Test f(−x) on Each Power Function',
          explain: 'Plug in $-x$: an **even** exponent eats the minus sign (even function), while an **odd** exponent keeps the minus sign (odd function).',
          latex: String.raw`f(-x) = (-x)^3 = -x^3 = -f(x) \implies \text{Odd Function}`,
          table: {
            caption: 'Parity Test for All 4 Choices',
            headers: ['Choice', 'Function', '$f(-x)$', 'Type'],
            rows: [
              ['A', '$x^2$', '$+x^2 = f(x)$', 'Even'],
              ['B', '$x^3$', '$-x^3 = -f(x)$', 'Odd!'],
              ['C', '$x^4$', '$+x^4 = f(x)$', 'Even'],
              ['D', '$x^6$', '$+x^6 = f(x)$', 'Even']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [20] rs2-025: 3x3 Matrix Determinant ====================
    'rs2-025': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, '3 × 3 Determinant', p.stroke, 15) +
        `<line x1="185" y1="95" x2="185" y2="305" stroke="${p.stroke}" stroke-width="2.8"/>` +
        `<line x1="415" y1="95" x2="415" y2="305" stroke="${p.stroke}" stroke-width="2.8"/>` +
        h.mono(235, 145, '1', p.stroke, 22) + h.mono(300, 145, '2', p.stroke, 22) + h.mono(365, 145, '-1', p.stroke, 22) +
        h.mono(235, 205, '2', p.stroke, 22) + h.mono(300, 205, '-1', p.stroke, 22) + h.mono(365, 205, '1', p.stroke, 22) +
        h.mono(235, 265, '1', p.stroke, 22) + h.mono(300, 265, '1', p.stroke, 22) + h.mono(365, 265, '1', p.stroke, 22)
      ),
      steps: [
        {
          title: 'Expand Along the First Row (+ − +)',
          explain: 'Cover the row and column of each top-row entry to form three $2 \\times 2$ minors, remembering the alternating signs $+, -, +$.',
          latex: String.raw`\det = 1\begin{vmatrix}-1&1\\1&1\end{vmatrix} - 2\begin{vmatrix}2&1\\1&1\end{vmatrix} + (-1)\begin{vmatrix}2&-1\\1&1\end{vmatrix}`,
          table: {
            caption: 'Cofactor Expansion Along Row 1',
            headers: ['Sign × Entry', '2×2 Minor', 'Contribution'],
            rows: [
              ['$+1$', '$(-1)(1) - (1)(1) = -2$', '$+1(-2) = -2$'],
              ['$-2$', '$(2)(1) - (1)(1) = +1$', '$-2(+1) = -2$'],
              ['$+(-1)$', '$(2)(1) - (-1)(1) = +3$', '$-1(+3) = -3$'],
              ['Sum', '—', '$-2 - 2 - 3 = -7$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [21] rs2-026: Inverse of 2x2 Rotation Matrix ====================
    'rs2-026': {
      bare: (p, h) => h.wrap(
        h.txt(300, 48, '2 × 2 Rotation Matrix A', p.stroke, 15) +
        `<line x1="170" y1="115" x2="170" y2="270" stroke="${p.stroke}" stroke-width="2.8"/>` +
        `<line x1="430" y1="115" x2="430" y2="270" stroke="${p.stroke}" stroke-width="2.8"/>` +
        h.mono(238, 168, 'cos θ', p.stroke, 20) + h.mono(362, 168, '−sin θ', p.accent, 20) +
        h.mono(238, 236, 'sin θ', p.accent, 20) + h.mono(362, 236, 'cos θ', p.stroke, 20)
      ),
      steps: [
        {
          title: 'Find the Determinant (det A)',
          explain: 'Use $ad - bc$ and the Pythagorean identity $\\cos^2\\theta + \\sin^2\\theta = 1$.',
          latex: String.raw`\det A = \cos^2\theta - (-\sin^2\theta) = \cos^2\theta + \sin^2\theta = 1`,
          table: {
            caption: '2 × 2 Inverse Rule',
            headers: ['Step', 'Rule', 'Result'],
            rows: [
              ['1. Determinant', '$ad - bc$', '$1$'],
              ['2. Main diagonal', 'Swap $a$ and $d$', '$\\cos\\theta, \\cos\\theta$'],
              ['3. Off-diagonal', 'Flip signs of $b, c$', '$+\\sin\\theta, -\\sin\\theta$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Swap Diagonal & Flip Off-Diagonal Signs',
          explain: 'Since $\\det A = 1$, dividing by $1$ changes nothing—the inverse is simply rotating backwards by $-\\theta$ (the transpose!).',
          latex: String.raw`A^{-1} = \begin{bmatrix}\cos\theta & \sin\theta \\ -\sin\theta & \cos\theta\end{bmatrix}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Inverse Matrix A⁻¹ (Transpose of A)', p.stroke, 15) +
            `<line x1="170" y1="115" x2="170" y2="270" stroke="${p.sage}" stroke-width="3"/>` +
            `<line x1="430" y1="115" x2="430" y2="270" stroke="${p.sage}" stroke-width="3"/>` +
            h.mono(238, 168, 'cos θ', p.stroke, 20) + h.mono(362, 168, '+sin θ', p.sage, 20) +
            h.mono(238, 236, '−sin θ', p.sage, 20) + h.mono(362, 236, 'cos θ', p.stroke, 20)
          )
        }
      ]
    },

    // ==================== [22] rs2-027: Resultant of 3D Vectors ====================
    'rs2-027': {
      bare: (p, h) => h.wrap(
        h.txt(300, 46, 'Three 3D Force Vectors', p.stroke, 15) +
        h.box(125, 95, 350, 52, 'F₁ =  4i  +  7j  +  6k') +
        h.box(125, 170, 350, 52, 'F₂ =  9i  +  2j  + 11k') +
        h.box(125, 245, 350, 52, 'F₃ =  5i  −  3j  −  8k') +
        h.mono(300, 342, 'Find magnitude |R| = |F₁ + F₂ + F₃|', p.accent, 13)
      ),
      steps: [
        {
          title: 'Add Matching Components (i, j, k)',
          explain: 'Add the $i$-components together, the $j$-components together, and the $k$-components together.',
          latex: String.raw`\vec{R} = (4+9+5)\mathbf{i} + (7+2-3)\mathbf{j} + (6+11-8)\mathbf{k} = 18\mathbf{i} + 6\mathbf{j} + 9\mathbf{k}`,
          table: {
            caption: 'Component-by-Component Sum',
            headers: ['Vector', '$i$ (x)', '$j$ (y)', '$k$ (z)'],
            rows: [
              ['$F_1$', '$+4$', '$+7$', '$+6$'],
              ['$F_2$', '$+9$', '$+2$', '$+11$'],
              ['$F_3$', '$+5$', '$-3$', '$-8$'],
              ['Resultant $R$', '$18$', '$6$', '$9$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Compute 3D Magnitude',
          explain: 'Use the 3D Pythagorean formula $|\\vec{R}| = \\sqrt{R_x^2 + R_y^2 + R_z^2}$.',
          latex: String.raw`|\vec{R}| = \sqrt{18^2 + 6^2 + 9^2} = \sqrt{324 + 36 + 81} = \sqrt{441} = 21`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Resultant Components & Magnitude', p.stroke, 15) +
            h.barChart([
              { label: 'R_x', value: 18, display: '18' },
              { label: 'R_y', value: 6, display: '6' },
              { label: 'R_z', value: 9, display: '9' },
              { label: '|R|', value: 21, display: '21', highlight: true }
            ], { max: 25, y: 330, h: 215 })
          )
        }
      ]
    },

    // ==================== [23] rs2-028: Scalar Triple Product (A × B) · C ====================
    'rs2-028': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, 'Scalar Triple Product: (A × B) · C', p.stroke, 15) +
        h.box(135, 95, 330, 50, 'A = 3i + 2j + 0k') +
        h.box(135, 168, 330, 50, 'B = 2i + 3j + 1k') +
        h.box(135, 241, 330, 50, 'C = 5i + 0j + 2k') +
        h.mono(300, 338, 'Result is a single scalar number', p.muted, 12.5)
      ),
      steps: [
        {
          title: 'Stack All Three Vectors Into One 3×3 Determinant',
          explain: 'Shortcut: $(A \\times B) \\cdot C$ equals the $3 \\times 3$ determinant formed by writing the components of $A$, $B$, and $C$ as rows!',
          latex: String.raw`(\vec{A}\times\vec{B})\cdot\vec{C} = \begin{vmatrix}3 & 2 & 0\\ 2 & 3 & 1\\ 5 & 0 & 2\end{vmatrix}`,
          table: {
            caption: 'Expand Along Row 1 (Zero Makes It Fast!)',
            headers: ['Row 1 Entry', '2×2 Minor', 'Value'],
            rows: [
              ['$+3$', '$(3)(2) - (1)(0) = 6$', '$+3(6) = 18$'],
              ['$-2$', '$(2)(2) - (1)(5) = -1$', '$-2(-1) = +2$'],
              ['$+0$', 'Skipped (× 0)', '$0$'],
              ['Total', '—', '$18 + 2 = 20$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [24] rs2-029: Rationalize Complex Fraction ====================
    'rs2-029': {
      bare: (p, h) => h.wrap(
        h.txt(300, 56, 'Divide Two Complex Numbers', p.stroke, 15) +
        h.box(170, 135, 260, 92, '(8 + 3i) ÷ (3 + 4i)', { sub: 'Eliminate i from the denominator', border: p.accent, color: p.accent, size: 18 })
      ),
      steps: [
        {
          title: 'Multiply Top & Bottom by the Conjugate (3 − 4i)',
          explain: 'Flip the sign on the denominator\'s imaginary part ($3 + 4i \\to 3 - 4i$) so $(3+4i)(3-4i)$ becomes a pure real number: $3^2 + 4^2 = 25$.',
          latex: String.raw`\frac{8 + 3i}{3 + 4i} \cdot \frac{3 - 4i}{3 - 4i} = \frac{24 - 32i + 9i - 12i^2}{3^2 + 4^2}`,
          table: {
            caption: 'FOIL Expansion (Remember $i^2 = -1$)',
            headers: ['Part', 'Calculation', 'Simplified'],
            rows: [
              ['Real numerator', '$24 - 12(-1) = 24 + 12$', '$36$'],
              ['Imag. numerator', '$-32i + 9i$', '$-23i$'],
              ['Denominator', '$3^2 + 4^2 = 9 + 16$', '$25$']
            ]
          }
        },
        {
          title: 'Divide Both Parts by 25',
          explain: 'Split into real and imaginary decimals.',
          latex: String.raw`\frac{36 - 23i}{25} = \frac{36}{25} - \frac{23}{25}i = 1.44 - 0.92i`,
          visual: (p, h) => {
            const ox = 220, oy = 185, s = 115;
            return h.wrap(
              h.axes(ox, oy, 110, 490, 65, 345, 'Re', 'Im') +
              h.arrow(ox, oy, ox + 1.44 * s, oy + 0.92 * s, 's', 3) +
              h.dot(ox + 1.44 * s, oy + 0.92 * s, p.sage, 6) +
              h.pill(ox + 1.44 * s, oy + 0.92 * s + 28, '1.44 − 0.92i', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [25] rs2-030: Sum of Roots (Vieta) ====================
    'rs2-030': {
      bare: (p, h) => {
        const sx = x => 110 + x * 90;
        const sy = y => 260 - y * 28;
        return h.wrap(
          h.axes(110, 260, 75, 525, 45, 345, 'x', 'y') +
          h.curve(x => [x, 2 * x * x - 11 * x + 15], 1.4, 4.1, 60, sx, sy, p.accent, 2.8) +
          h.dot(sx(2.5), sy(0), p.sage, 5.5) +
          h.dot(sx(3), sy(0), p.sage, 5.5) +
          h.pill(320, 62, '2x^2 - 11x + 15 = 0', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Use Vieta\'s Sum-of-Roots Formula (−b / a)',
          explain: 'No need to factor or use the quadratic formula! For any quadratic $ax^2 + bx + c = 0$, the sum of roots is always $-\\frac{b}{a}$.',
          latex: String.raw`a = 2,\; b = -11 \implies x_1 + x_2 = -\frac{b}{a} = -\frac{-11}{2} = 5.5`,
          table: {
            caption: 'Vieta\'s Shortcut vs. Direct Roots',
            headers: ['Method', 'Calculation', 'Sum'],
            rows: [
              ['Vieta ($-b/a$)', '$-(-11)/2$', '5.5'],
              ['Direct roots check', '$x_1 = 2.5,\\; x_2 = 3.0$', '$2.5 + 3.0 = 5.5$']
            ],
            highlightRow: 0
          }
        }
      ]
    }
  }, 3);
}