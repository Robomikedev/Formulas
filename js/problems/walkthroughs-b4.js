// Visual Step-by-Step Walkthroughs — Batch 4 (rs2-031 to rs2-045, rs3-01 to rs3-10)
if (window.ProblemWalkthroughs) {
  window.ProblemWalkthroughs.register({
    // ==================== [1] rs2-031: Arithmetic Mean ====================
    'rs2-031': {
      bare: (p, h) => {
        const vals = [18, 24, 27, 30, 35, 42, 50, 55];
        return h.wrap(
          h.txt(300, 36, 'Eight Data Values (n = 8)', p.stroke, 15) +
          h.barChart(vals.map((v, i) => ({ label: `x${i + 1}`, value: v, display: String(v) })), { max: 62, y: 335, h: 235 })
        );
      },
      steps: [
        {
          title: 'Add All 8 Numbers Together',
          explain: 'Pair numbers from the ends to add quickly without mistakes: $(18+55) + (24+50) + (27+42) + (30+35)$.',
          latex: String.raw`\sum x = 18 + 24 + 27 + 30 + 35 + 42 + 50 + 55 = 281`,
          table: {
            caption: 'Fast Paired Addition',
            headers: ['Pair', 'Sum'],
            rows: [
              ['$18 + 55$', '73'],
              ['$24 + 50$', '74'],
              ['$27 + 42$', '69'],
              ['$30 + 35$', '65'],
              ['Total ($\\sum x$)', '281']
            ],
            highlightRow: 4
          }
        },
        {
          title: 'Divide the Sum by n = 8',
          explain: 'The arithmetic mean is the level balance line where the tall bars fill in the short bars.',
          latex: String.raw`\bar{x} = \frac{281}{8} = 35.125 \approx 35.12`,
          visual: (p, h) => {
            const vals = [18, 24, 27, 30, 35, 42, 50, 55];
            const meanY = (335 - (35.125 / 62) * 235).toFixed(1);
            return h.wrap(
              h.txt(300, 36, 'Arithmetic Mean Balance Line', p.stroke, 15) +
              h.barChart(vals.map((v, i) => ({ label: `x${i + 1}`, value: v, display: String(v), highlight: v > 35.12 })), { max: 62, y: 335, h: 235 }) +
              `<line x1="70" y1="${meanY}" x2="530" y2="${meanY}" stroke="${p.sage}" stroke-width="2.6" stroke-dasharray="7 5"/>` +
              h.pill(165, Number(meanY) - 18, 'Mean = 35.12', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [2] rs2-032: Average Current from Q(t) ====================
    'rs2-032': {
      bare: (p, h) => {
        const sx = t => 100 + t * 135;
        const sy = q => 335 - q * 9.2;
        const f = t => t ** 3 - 2 * t ** 2 + 5 * t + 2;
        return h.wrap(
          h.txt(300, 32, 'Charge Passing Through Wire: Q(t)', p.stroke, 15) +
          h.axes(100, 335, 80, 530, 55, 355, 't (s)', 'Q (C)') +
          h.curve(t => [t, f(t)], 0, 3, 60, sx, sy, p.accent, 2.8) +
          h.dot(sx(0), sy(2), p.stroke, 5) +
          h.dot(sx(3), sy(26), p.accent, 5.5) +
          h.mono(sx(3), 354, 't = 3 s', p.stroke, 12.5) +
          h.pill(285, 72, 'Q(t) = t^3 - 2t^2 + 5t + 2', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
        );
      },
      steps: [
        {
          title: 'Evaluate Charge at t = 0 and t = 3',
          explain: 'Average current is the **secant slope** (total charge moved divided by total time)—do NOT differentiate when the problem asks for *average*!',
          latex: String.raw`Q(0) = 2\text{ C},\qquad Q(3) = 3^3 - 2(3^2) + 5(3) + 2 = 26\text{ C}`,
          table: {
            caption: 'Charge at Endpoints of $[0, 3]$',
            headers: ['Time $t$', 'Substitution', 'Charge $Q(t)$'],
            rows: [
              ['$t = 0\\text{ s}$', '$0 - 0 + 0 + 2$', '$2\\text{ C}$'],
              ['$t = 3\\text{ s}$', '$27 - 18 + 15 + 2$', '$26\\text{ C}$'],
              ['Net Charge $\\Delta Q$', '$26 - 2$', '$24\\text{ C}$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Divide Net Charge by Elapsed Time',
          explain: 'Divide $\\Delta Q = 24\\text{ C}$ by $\\Delta t = 3\\text{ s}$ to get average current in Amperes ($1\\text{ A} = 1\\text{ C/s}$).',
          latex: String.raw`I_{\text{avg}} = \frac{Q(3) - Q(0)}{3 - 0} = \frac{26 - 2}{3} = 8\text{ A}`,
          visual: (p, h) => {
            const sx = t => 100 + t * 135;
            const sy = q => 335 - q * 9.2;
            const f = t => t ** 3 - 2 * t ** 2 + 5 * t + 2;
            return h.wrap(
              h.axes(100, 335, 80, 530, 55, 355, 't (s)', 'Q (C)') +
              h.curve(t => [t, f(t)], 0, 3, 60, sx, sy, p.grid, 2.2) +
              `<line x1="${sx(0)}" y1="${sy(2)}" x2="${sx(3)}" y2="${sy(26)}" stroke="${p.sage}" stroke-width="3"/>` +
              `<polyline points="${sx(0)},${sy(2)} ${sx(3)},${sy(2)} ${sx(3)},${sy(26)}" fill="none" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.dot(sx(0), sy(2), p.sage, 5.5) + h.dot(sx(3), sy(26), p.sage, 5.5) +
              h.mono(sx(1.5), sy(2) + 18, 'Δt = 3 s', p.accent, 12.5) +
              h.mono(sx(3) + 10, sy(14), 'ΔQ = 24 C', p.accent, 12.5, 'start') +
              h.pill(260, 145, 'Secant Slope = 24 / 3 = 8 A', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [3] rs2-033: Ellipse Major Axis × Eccentricity ====================
    'rs2-033': {
      bare: (p, h) => {
        const cx = 300, cy = 205, a = 185, b = 112, c = 147;
        return h.wrap(
          h.axes(cx, cy, 70, 530, 55, 355, 'x', 'y') +
          `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.dot(cx - c, cy, p.accent, 6) + h.mono(cx - c, cy - 16, 'F₁', p.accent, 13.5) +
          h.dot(cx + c, cy, p.accent, 6) + h.mono(cx + c, cy - 16, 'F₂', p.accent, 13.5) +
          h.dot(cx - a, cy, p.stroke, 4.5) + h.dot(cx + a, cy, p.stroke, 4.5) +
          h.dimLine(cx - a, cy + b + 24, cx + a, cy + b + 24, 'Major Axis = 2a', { kind: 'k', oy: 18 })
        );
      },
      steps: [
        {
          title: 'Multiply Major Axis (2a) by Eccentricity (e = c/a)',
          explain: 'The $a$ in the numerator and denominator cancel cleanly, leaving $2c$—the exact distance from **Focus to Focus**!',
          latex: String.raw`(\text{Major Axis}) \times e = (2a)\left(\frac{c}{a}\right) = 2c = \text{Distance } F_1 F_2`,
          visual: (p, h) => {
            const cx = 300, cy = 205, a = 185, b = 112, c = 147;
            return h.wrap(
              h.axes(cx, cy, 70, 530, 55, 355, 'x', 'y') +
              `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" fill="${p.sageSoft}" stroke="${p.grid}" stroke-width="2"/>` +
              h.dot(cx - c, cy, p.sage, 6.5) + h.mono(cx - c, cy - 18, 'F₁ (−c)', p.sage, 13) +
              h.dot(cx + c, cy, p.sage, 6.5) + h.mono(cx + c, cy - 18, 'F₂ (+c)', p.sage, 13) +
              h.dimLine(cx - c, cy + 36, cx + c, cy + 36, '2c = Focus to Focus', { kind: 's', oy: 20 }) +
              h.pill(300, 62, '(2a) · (c/a) = 2c', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [4] rs2-034: Conical Tank Filling Rate ====================
    'rs2-034': {
      bare: (p, h) => h.wrap(
        `<polygon points="180,75 420,75 300,340" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<polygon points="240,207.5 360,207.5 300,340" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
        `<line x1="300" y1="75" x2="300" y2="340" stroke="${p.grid}" stroke-width="1.5" stroke-dasharray="5 5"/>` +
        h.dimLine(300, 54, 420, 54, 'R = 5 ft', { kind: 'k', oy: -14 }) +
        h.dimLine(448, 75, 448, 340, 'H = 20 ft', { kind: 'k', ox: 46, oy: 0 }) +
        h.dimLine(152, 207.5, 152, 340, 'h = 10 ft', { kind: 's', ox: -46, oy: 0 }) +
        h.pill(300, 370, 'Inflow dV/dt = 120 ft^3/min', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
      ),
      steps: [
        {
          title: 'Use Similar Triangles for Water Radius r',
          explain: 'The water cone is a scaled copy of the tank cone. At half the tank height ($h = 10\\text{ ft}$), the water radius is half the top radius ($r = 2.5\\text{ ft}$).',
          latex: String.raw`\frac{r}{h} = \frac{5}{20} = \frac{1}{4} \implies r = \frac{h}{4} = \frac{10}{4} = 2.5\text{ ft}`,
          visual: (p, h) => h.wrap(
            `<polygon points="300,75 420,75 300,340" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
            `<polygon points="300,207.5 360,207.5 300,340" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
            h.mono(360, 62, 'R = 5 ft', p.stroke, 13) +
            h.mono(334, 196, 'r = 2.5 ft', p.accent, 13.5) +
            h.mono(284, 208, 'H = 20 ft', p.stroke, 13, 'end') +
            h.mono(284, 276, 'h = 10 ft', p.accent, 13, 'end') +
            h.pill(165, 150, 'Similar Right Triangles | r / h = 5 / 20', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
          )
        },
        {
          title: 'Divide Inflow Rate by Water Surface Area',
          explain: 'Shortcut that works for *any* tank shape: $\\frac{dV}{dt} = A_{\\text{surface}} \\cdot \\frac{dh}{dt}$! Here the water surface is a circle of radius $r = 2.5\\text{ ft}$.',
          latex: String.raw`\frac{dh}{dt} = \frac{dV/dt}{\pi r^2} = \frac{120}{\pi(2.5)^2} = \frac{120}{6.25\pi} = 6.11\text{ ft/min}`,
          table: {
            caption: 'Rate of Rise Calculation at $h = 10\\text{ ft}$',
            headers: ['Quantity', 'Value'],
            rows: [
              ['Inflow Rate ($dV/dt$)', '$120\\text{ ft}^3/\\text{min}$'],
              ['Water Radius ($r$)', '$2.5\\text{ ft}$'],
              ['Surface Circle ($\\pi r^2$)', '$19.635\\text{ ft}^2$'],
              ['Rise Speed ($dh/dt$)', '$6.11\\text{ ft/min}$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [5] rs2-035: Line y = 2x in Polar Coordinates ====================
    'rs2-035': {
      bare: (p, h) => {
        const sx = x => 260 + x * 60;
        const sy = y => 285 - y * 60;
        return h.wrap(
          h.axes(260, 285, 80, 520, 40, 360, 'x', 'y') +
          h.curve(x => [x, 2 * x], -1.0, 2.0, 20, sx, sy, p.accent, 2.8) +
          h.pill(420, 90, 'y = 2x', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Replace x and y with Polar Coordinates',
          explain: 'Substitute $x = r\\cos\\theta$ and $y = r\\sin\\theta$. The radius $r$ cancels out, leaving a constant angle $\\theta$!',
          latex: String.raw`r\sin\theta = 2r\cos\theta \implies \tan\theta = 2`,
          visual: (p, h) => {
            const sx = x => 240 + x * 75;
            const sy = y => 310 - y * 75;
            return h.wrap(
              h.axes(240, 310, 85, 515, 45, 355, 'x', 'y') +
              h.curve(x => [x, 2 * x], -0.4, 1.7, 20, sx, sy, p.sage, 3) +
              `<polyline points="${sx(0)},${sy(0)} ${sx(1)},${sy(0)} ${sx(1)},${sy(2)}" fill="none" stroke="${p.accent}" stroke-width="2" stroke-dasharray="5 4"/>` +
              `<path d="M ${sx(0) + 52},${sy(0)} A 52,52 0 0 0 ${(sx(0) + 52 / Math.sqrt(5)).toFixed(1)},${(sy(0) - 104 / Math.sqrt(5)).toFixed(1)}" fill="none" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.mono(sx(0.5), sy(0) + 20, '1', p.accent, 13.5) +
              h.mono(sx(1) + 14, sy(1), '2', p.accent, 13.5, 'start') +
              h.pill(410, 145, 'θ = arctan(2) = 1.107 rad', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Evaluate arctan(2) in Radians',
          explain: 'Make sure your calculator is in **Radian** mode ($63.43^\\circ = 1.107\\text{ rad}$).',
          latex: String.raw`\theta = \arctan(2) = 1.107\text{ rad}`,
          table: {
            caption: 'Angle Conversion Check',
            headers: ['Form', 'Value'],
            rows: [
              ['Slope', '$\\tan\\theta = 2$'],
              ['Degrees', '$63.43^\\circ$'],
              ['Radians', '$1.107\\text{ rad}$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [6] rs2-036: Helical Spring Force ====================
    'rs2-036': {
      bare: (p, h) => h.wrap(
        h.txt(300, 40, 'Spring Stretch Positions from Natural Length (10 in)', p.stroke, 14.5) +
        h.numberLine(
          [
            { frac: 0.08, label: '10 in', dot: true, above: 'Natural' },
            { frac: 0.36, label: '13 in', dot: true },
            { frac: 0.46, label: '14 in', dot: true, highlight: true, above: '20 lb' },
            { frac: 0.88, label: '18 in', dot: true, highlight: true }
          ],
          { y: 215, spans: [{ from: 0.08, to: 0.46, color: p.accent, label: '+4 in (20 lb)' }] }
        )
      ),
      steps: [
        {
          title: 'Find the Spring Constant k',
          explain: 'Stretching from $10\\text{ in}$ to $14\\text{ in}$ is a stretch of $x = 4\\text{ in}$. Divide $20\\text{ lb}$ by $4\\text{ in}$.',
          latex: String.raw`k = \frac{F}{x} = \frac{20\text{ lb}}{14 - 10\text{ in}} = 5\text{ lb/in}`,
          table: {
            caption: 'Spring Force at Each Length ($k = 5\\text{ lb/in}$)',
            headers: ['Length', 'Stretch $x = L - 10$', 'Force $F = kx$'],
            rows: [
              ['10 in (natural)', '0 in', '0 lb'],
              ['13 in (start)', '3 in', '$5(3) = 15\\text{ lb}$'],
              ['14 in (given)', '4 in', '$5(4) = 20\\text{ lb}$'],
              ['18 in (end)', '8 in', '$5(8) = 40\\text{ lb}$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Match the Board Review Key (F₁ + F₂)',
          explain: 'Note: Physically the force at $18\\text{ in}$ alone is $40\\text{ lb}$, which is not among the choices. The Alcorcon board review key sums the forces at both endpoints ($15 + 40 = 55\\text{ lb}$).',
          latex: String.raw`F_{\text{key}} = F_{13} + F_{18} = 5(3) + 5(8) = 15 + 40 = 55\text{ lb}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Endpoint Forces (Board Review Key = F₁ + F₂)', p.stroke, 14.5) +
            h.barChart([
              { label: 'At 13 in (F₁)', value: 15, display: '15 lb' },
              { label: 'At 18 in (F₂)', value: 40, display: '40 lb' },
              { label: 'Key Sum', value: 55, display: '55 lb', highlight: true }
            ], { max: 65, y: 330, h: 215 })
          )
        }
      ]
    },

    // ==================== [7] rs2-037: Runner & Trainer on Circular Track ====================
    'rs2-037': {
      bare: (p, h) => {
        const cx = 300, cy = 205, R = 128;
        return h.wrap(
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.dot(cx, cy, p.muted, 4) +
          h.dot(cx + R, cy, p.sage, 6) + h.mono(cx + R + 12, cy + 4, 'Trainer', p.sage, 12.5, 'start') +
          h.dot(cx, cy - R, p.accent, 6) + h.mono(cx, cy - R - 14, 'Runner (1/4 lap)', p.accent, 12.5) +
          `<line x1="${cx + R}" y1="${cy}" x2="${cx}" y2="${cy - R}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
          h.mono(cx + 64, cy + 18, 'R = 100 m', p.muted, 12.5) +
          h.pill(155, 348, 'Track speed v = 10 m/s', { fill: p.surface, border: p.stroke, size: 12 })
        );
      },
      steps: [
        {
          title: 'Write Chord Distance D in Terms of Angle θ',
          explain: 'The center, trainer, and runner form an isosceles triangle with two sides of $R = 100\\text{ m}$ and central angle $\\theta$.',
          latex: String.raw`D = 2R\sin\!\left(\frac{\theta}{2}\right),\qquad \frac{d\theta}{dt} = \frac{v}{R} = \frac{10}{100} = 0.1\text{ rad/s}`,
          visual: (p, h) => {
            const cx = 300, cy = 205, R = 128;
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="2"/>` +
              `<polygon points="${cx},${cy} ${cx + R},${cy} ${cx},${cy - R}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              h.rightAngle(cx, cy, 1, 0, 0, -1, 14, p.stroke) +
              `<line x1="${cx + R}" y1="${cy}" x2="${cx}" y2="${cy - R}" stroke="${p.accent}" stroke-width="3"/>` +
              h.mono(cx + 62, cy + 18, 'R = 100 m', p.stroke, 12.5) +
              h.mono(cx - 12, cy - 64, 'R = 100 m', p.stroke, 12.5, 'end') +
              h.pill(440, 118, 'D = 2R sin(θ/2)', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        },
        {
          title: 'Differentiate & Plug In Quarter-Lap (θ = 90°)',
          explain: 'Differentiating gives a super clean result: $\\frac{dD}{dt} = v\\cos(\\theta/2)$. At $\\frac{1}{4}$ lap, $\\theta = 90^\\circ$, so $\\theta/2 = 45^\\circ$.',
          latex: String.raw`\frac{dD}{dt} = R\cos\!\left(\frac{\theta}{2}\right)\frac{d\theta}{dt} = v\cos 45^\circ = 10(0.7071) = 7.07\text{ m/s}`,
          visual: (p, h) => {
            const cx = 290, cy = 225, R = 120;
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="2"/>` +
              `<line x1="${cx + R}" y1="${cy}" x2="${cx}" y2="${cy - R}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.arrow(cx, cy - R, cx - 85, cy - R, 'a', 3) +
              h.mono(cx - 48, cy - R - 14, 'v = 10 m/s', p.accent, 13) +
              h.dot(cx, cy - R, p.accent, 6) +
              h.dot(cx + R, cy, p.sage, 6) +
              h.pill(450, 125, 'Component along D | 10 cos 45° = 7.07 m/s', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
            );
          }
        }
      ]
    },

    // ==================== [8] rs2-038: Closest Point on Parabola ====================
    'rs2-038': {
      bare: (p, h) => {
        const sx = x => 225 + x * 62;
        const sy = y => 330 - y * 44;
        return h.wrap(
          h.axes(225, 330, 75, 525, 40, 355, 'x', 'y') +
          h.curve(x => [x, x * x + 1], -2.2, 2.35, 60, sx, sy, p.accent, 2.6) +
          h.dot(sx(3), sy(1), p.sage, 6.5) +
          h.mono(sx(3) + 10, sy(1) - 10, '(3, 1)', p.sage, 13.5, 'start') +
          h.pill(155, 66, 'y = x^2 + 1', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Minimize Squared Distance S(x) = d²',
          explain: 'Minimizing $d^2$ avoids square roots and gives the exact same closest point! Replace $y$ with $x^2 + 1$.',
          latex: String.raw`S(x) = (x - 3)^2 + \left[(x^2 + 1) - 1\right]^2 = (x - 3)^2 + x^4`,
          table: {
            caption: 'Check Candidate Abscissas $x$ Directly',
            headers: ['Point $(x, x^2+1)$', 'Distance² to $(3, 1)$', 'Distance $d$'],
            rows: [
              ['$x = 1 \\to (1, 2)$', '$(1-3)^2 + (2-1)^2 = 5$', '$\\sqrt{5} = 2.24$ (Min!)'],
              ['$x = 2 \\to (2, 5)$', '$(2-3)^2 + (5-1)^2 = 17$', '$\\sqrt{17} = 4.12$'],
              ['$x = 3 \\to (3, 10)$', '$0^2 + 9^2 = 81$', '$9.00$']
            ],
            highlightRow: 0
          }
        },
        {
          title: 'Differentiate & Solve S\'(x) = 0',
          explain: 'Setting $S\'(x) = 0$ gives a cubic whose only real root is $x = 1$.',
          latex: String.raw`S'(x) = 4x^3 + 2x - 6 = 0 \implies 2(x - 1)(2x^2 + 2x + 3) = 0 \implies x = 1`,
          visual: (p, h) => {
            const sx = x => 225 + x * 62;
            const sy = y => 330 - y * 44;
            return h.wrap(
              h.axes(225, 330, 75, 525, 40, 355, 'x', 'y') +
              h.curve(x => [x, x * x + 1], -2.2, 2.35, 60, sx, sy, p.stroke, 2.2) +
              `<line x1="${sx(1)}" y1="${sy(2)}" x2="${sx(3)}" y2="${sy(1)}" stroke="${p.sage}" stroke-width="3"/>` +
              h.dot(sx(1), sy(2), p.accent, 6.5) +
              h.dot(sx(3), sy(1), p.sage, 6) +
              h.pill(sx(1) - 54, sy(2) - 22, 'Closest: (1, 2)', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
              h.mono(sx(2), sy(1.5) - 12, 'd = √5', p.sage, 13)
            );
          }
        }
      ]
    },

    // ==================== [9] rs2-039: Polar Circle Centered at Pole ====================
    'rs2-039': {
      bare: (p, h) => {
        const cx = 300, cy = 205, s = 44;
        const rPx = Math.hypot(2, 2) * s;
        return h.wrap(
          h.axes(cx, cy, 85, 515, 40, 365, 'x', 'y') +
          `<circle cx="${cx}" cy="${cy}" r="${rPx.toFixed(1)}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.dot(cx, cy, p.stroke, 4.5) +
          h.dot(cx + 2 * s, cy - 2 * s, p.accent, 6) +
          h.pill(cx + 2 * s + 44, cy - 2 * s - 16, '(2, 2)', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5 })
        );
      },
      steps: [
        {
          title: 'Compute Distance r from Origin to (2, 2)',
          explain: 'Any circle centered at the pole $(0, 0)$ has the simplest possible polar equation: $r = \\text{radius}$!',
          latex: String.raw`r = \sqrt{x^2 + y^2} = \sqrt{2^2 + 2^2} = \sqrt{8} = 2\sqrt{2}`,
          visual: (p, h) => {
            const cx = 300, cy = 205, s = 44;
            const rPx = Math.hypot(2, 2) * s;
            return h.wrap(
              h.axes(cx, cy, 85, 515, 40, 365, 'x', 'y') +
              `<circle cx="${cx}" cy="${cy}" r="${rPx.toFixed(1)}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
              `<polygon points="${cx},${cy} ${cx + 2 * s},${cy} ${cx + 2 * s},${cy - 2 * s}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
              h.rightAngle(cx + 2 * s, cy, -1, 0, 0, -1, 12, p.accent) +
              h.mono(cx + s, cy + 18, '2', p.accent, 13.5) +
              h.mono(cx + 2 * s + 14, cy - s, '2', p.accent, 13.5, 'start') +
              h.pill(cx - 70, cy - 82, 'r = 2√2', { fill: p.surface, border: p.sage, color: p.sage, size: 13.5 })
            );
          }
        }
      ]
    },

    // ==================== [10] rs2-040: Elevator Lifting Work ====================
    'rs2-040': {
      bare: (p, h) => {
        let floors = '';
        for (let f = 1; f <= 4; f++) {
          const y = 345 - (f - 1) * 84;
          floors += `<line x1="110" y1="${y}" x2="490" y2="${y}" stroke="${p.grid}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
            h.mono(96, y + 4, `Floor ${f}`, p.stroke, 12.5, 'end');
        }
        return h.wrap(
          h.txt(300, 34, 'Elevator Passenger Loads (160 lb each · 13 ft/floor)', p.stroke, 14) +
          floors +
          h.box(225, 282, 150, 42, '2 passengers', { border: p.accent, color: p.accent }) +
          h.box(225, 198, 150, 42, '3 passengers', { sub: '+1 entered', border: p.sage, color: p.sage }) +
          h.box(225, 114, 150, 42, '1 passenger', { sub: '−2 exited', border: p.ochre, color: p.ochre })
        );
      },
      steps: [
        {
          title: 'Compute Work for Each 13-ft Floor Segment',
          explain: 'Work equals $\\text{Weight} \\times \\text{Height}$. Calculate each floor-to-floor lift separately and add them up.',
          latex: String.raw`W = (2 + 3 + 1)(160\text{ lb})(13\text{ ft}) = 6(2,080) = 12,480\text{ ft-lb}`,
          table: {
            caption: 'Floor-by-Floor Lifting Work',
            headers: ['Trip', 'Passengers', 'Weight (lb)', 'Lift (ft)', 'Work (ft-lb)'],
            rows: [
              ['1st → 2nd', '2', '320', '13', '4,160'],
              ['2nd → 3rd', '3', '480', '13', '6,240'],
              ['3rd → 4th', '1', '160', '13', '2,080'],
              ['Total', '6 pass-floors', '—', '—', '12,480']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Visual Comparison of Work per Floor',
          explain: 'The 2nd-to-3rd floor trip does half of the entire job because all 3 passengers are aboard.',
          latex: String.raw`W_{\text{total}} = 4,160 + 6,240 + 2,080 = 12,480\text{ ft-lb}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Work Done on Each Floor Segment', p.stroke, 15) +
            h.barChart([
              { label: '1st→2nd (2p)', value: 4160, display: '4,160' },
              { label: '2nd→3rd (3p)', value: 6240, display: '6,240', highlight: true },
              { label: '3rd→4th (1p)', value: 2080, display: '2,080' }
            ], { max: 7200, y: 315, h: 205 }) +
            h.pill(300, 364, 'Total Work = 12,480 ft-lb', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [11] rs2-041: Matching Socks Probability ====================
    'rs2-041': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, 'Box of 4 Socks (2 White, 2 Blue)', p.stroke, 15) +
        `<rect x="115" y="100" width="370" height="190" rx="18" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<circle cx="195" cy="195" r="32" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.4"/>` + h.mono(195, 200, 'W₁', p.stroke, 14) +
        `<circle cx="265" cy="195" r="32" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.4"/>` + h.mono(265, 200, 'W₂', p.stroke, 14) +
        `<circle cx="335" cy="195" r="32" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` + h.mono(335, 200, 'B₁', p.sage, 14) +
        `<circle cx="405" cy="195" r="32" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` + h.mono(405, 200, 'B₂', p.sage, 14) +
        h.mono(300, 336, 'Draw 2 socks at random — probability they match?', p.muted, 12.5)
      ),
      steps: [
        {
          title: 'Fastest Trick: Look at the 2nd Draw Only!',
          explain: 'Whichever sock you grab **first** (white or blue), there are $3$ socks left in the box and **only 1** of them matches your first sock!',
          latex: String.raw`P(\text{match}) = \frac{1\text{ matching sock left}}{3\text{ socks left}} = \frac{1}{3}`,
          table: {
            caption: 'Verify by Listing All 6 Possible Pairs',
            headers: ['Pair Drawn', 'Same Color?'],
            rows: [
              ['W₁ + W₂', 'Yes (Match)'],
              ['B₁ + B₂', 'Yes (Match)'],
              ['W₁+B₁, W₁+B₂, W₂+B₁, W₂+B₂ (4 pairs)', 'No'],
              ['Probability', '$2 / 6 = 1/3$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [12] rs2-042: Rain Gutter Maximum Capacity ====================
    'rs2-042': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, 'Metal Sheet Bent Into Open Rectangular Gutter', p.stroke, 14.5) +
        `<polyline points="170,130 170,275 430,275 430,130" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="3.2" stroke-linejoin="round"/>` +
        h.rightAngle(170, 275, 1, 0, 0, -1, 14, p.stroke) +
        h.rightAngle(430, 275, -1, 0, 0, -1, 14, p.stroke) +
        h.mono(148, 205, 'x = ?', p.accent, 14, 'end') +
        h.mono(452, 205, 'x = ?', p.accent, 14, 'start') +
        h.mono(300, 304, 'Base = 16 − 2x', p.stroke, 13.5) +
        h.pill(300, 355, 'Total metal width = 16 inches', { fill: p.surface, border: p.grid })
      ),
      steps: [
        {
          title: 'Write Area A(x) & Differentiate',
          explain: 'Maximum water capacity means maximum cross-sectional area $A = x(16 - 2x)$. Set $A\'(x) = 0$.',
          latex: String.raw`A(x) = 16x - 2x^2 \implies A'(x) = 16 - 4x = 0 \implies x = 4\text{ in}`,
          visual: (p, h) => {
            const sx = x => 100 + x * 52;
            const sy = a => 335 - a * 6.8;
            return h.wrap(
              h.txt(300, 34, 'Cross-Section Area A(x) = x(16 − 2x)', p.stroke, 14.5) +
              h.axes(100, 335, 80, 535, 55, 355, 'side x (in)', 'Area (in²)') +
              h.curve(x => [x, x * (16 - 2 * x)], 0, 8, 60, sx, sy, p.accent, 2.8) +
              h.dot(sx(4), sy(32), p.sage, 6.5) +
              `<line x1="${sx(4)}" y1="${sy(32)}" x2="${sx(4)}" y2="335" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.pill(sx(4), sy(32) - 22, 'Max at x = 4 in (Area = 32 in²)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [13] rs2-043: Revolved Pentagon Volume (Pappus) ====================
    'rs2-043': {
      bare: (p, h) => {
        const sx = x => 300 + x * 82;
        const sy = y => 330 - y * 62;
        const pts = [[1, 0], [2, 2], [0, 4], [-2, 2], [-1, 0]].map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ');
        return h.wrap(
          h.axes(300, 330, 85, 515, 40, 360, 'x', 'y') +
          `<polygon points="${pts}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>` +
          h.mono(sx(0) + 12, sy(4) - 6, '(0, 4)', p.stroke, 12, 'start') +
          h.mono(sx(2) + 10, sy(2), '(2, 2)', p.stroke, 12, 'start') +
          h.mono(sx(-2) - 10, sy(2), '(-2, 2)', p.stroke, 12, 'end') +
          h.mono(sx(1) + 8, sy(0) + 18, '(1, 0)', p.stroke, 12) +
          h.mono(sx(-1) - 8, sy(0) + 18, '(-1, 0)', p.stroke, 12)
        );
      },
      steps: [
        {
          title: 'Split Pentagon at y = 2 Into Triangle + Trapezoid',
          explain: 'Pappus\' Theorem ($V = 2\\pi \\bar{y} A$) is much faster than setting up multiple integrals! Split cleanly along $y = 2$.',
          latex: String.raw`A_{\text{trap}} = \frac{2+4}{2}(2) = 6,\qquad A_{\text{tri}} = \frac{1}{2}(4)(2) = 4 \implies A_{\text{total}} = 10`,
          visual: (p, h) => {
            const sx = x => 300 + x * 82;
            const sy = y => 330 - y * 62;
            return h.wrap(
              h.axes(300, 330, 85, 515, 40, 360, 'x', 'y') +
              `<polygon points="${sx(-2)},${sy(2)} ${sx(2)},${sy(2)} ${sx(0)},${sy(4)}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
              `<polygon points="${sx(-1)},${sy(0)} ${sx(1)},${sy(0)} ${sx(2)},${sy(2)} ${sx(-2)},${sy(2)}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
              h.dot(sx(0), sy(8 / 3), p.sage, 5.5) + h.mono(sx(0) + 12, sy(8 / 3), 'A₂ = 4, ȳ₂ = 8/3', p.sage, 12, 'start') +
              h.dot(sx(0), sy(10 / 9), p.accent, 5.5) + h.mono(sx(0) + 12, sy(10 / 9), 'A₁ = 6, ȳ₁ = 10/9', p.accent, 12, 'start')
            );
          }
        },
        {
          title: 'Find Combined Centroid ȳ & Apply Pappus',
          explain: 'Compute $\\sum (A_i \\bar{y}_i) = 6(\\frac{10}{9}) + 4(\\frac{8}{3}) = \\frac{52}{3}$, then plug straight into $V = 2\\pi \\sum(A_i \\bar{y}_i)$.',
          latex: String.raw`V = 2\pi \left(6\cdot\frac{10}{9} + 4\cdot\frac{8}{3}\right) = 2\pi\left(\frac{52}{3}\right) = \frac{104\pi}{3} \approx 108.91 \approx 109`,
          table: {
            caption: 'Composite Centroid & Pappus Volume',
            headers: ['Part', 'Area $A_i$', 'Centroid $\\bar{y}_i$', '$A_i \\bar{y}_i$'],
            rows: [
              ['Bottom Trapezoid', '6', '$\\frac{10}{9}$', '$\\frac{20}{3}$'],
              ['Top Triangle', '4', '$2 + \\frac{2}{3} = \\frac{8}{3}$', '$\\frac{32}{3}$'],
              ['Sum', '10', '$\\bar{y} = \\frac{26}{15}$', '$\\frac{52}{3}$'],
              ['Volume ($2\\pi \\sum A_i \\bar{y}_i$)', '—', '—', '$\\frac{104\\pi}{3} \\approx 109$']
            ],
            highlightRow: 3
          }
        }
      ]
    },

    // ==================== [14] rs2-044: Two Cars Overtaking ====================
    'rs2-044': {
      bare: (p, h) => h.wrap(
        h.txt(300, 48, 'Initial Road Separation', p.stroke, 15) +
        `<line x1="65" y1="220" x2="535" y2="220" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.box(85, 148, 105, 50, 'Car 2', { sub: '70 kph', border: p.accent, color: p.accent }) +
        h.box(305, 148, 105, 50, 'Car 1', { sub: '60 kph', border: p.sage, color: p.sage }) +
        h.dimLine(190, 256, 305, 256, '60 km head start', { kind: 'k', oy: 20 }) +
        h.arrow(425, 173, 515, 173, 's', 2.4)
      ),
      steps: [
        {
          title: 'Find Time to Close the 60 km Gap',
          explain: 'Car 2 gains $70 - 60 = 10\\text{ km}$ on Car 1 every hour, so closing a $60\\text{ km}$ head start takes $6\\text{ hours}$.',
          latex: String.raw`v_{\text{rel}} = 70 - 60 = 10\text{ kph} \implies t = \frac{60\text{ km}}{10\text{ kph}} = 6\text{ hours}`,
          visual: (p, h) => {
            const sx = t => 95 + t * 65;
            const sy = d => 335 - (d / 460) * 245;
            return h.wrap(
              h.txt(300, 32, 'Distance vs. Time: Catch-Up Point', p.stroke, 15) +
              h.axes(95, 335, 75, 530, 55, 355, 't (hr)', 'd (km)') +
              `<line x1="${sx(0)}" y1="${sy(60)}" x2="${sx(6)}" y2="${sy(420)}" stroke="${p.sage}" stroke-width="2.6"/>` +
              `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(6)}" y2="${sy(420)}" stroke="${p.accent}" stroke-width="2.8"/>` +
              h.dot(sx(6), sy(420), p.stroke, 6) +
              h.pill(sx(6) - 90, sy(420) - 6, 'Meet at t = 6 hr, d = 420 km', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
            );
          }
        },
        {
          title: 'Multiply Car 2\'s Speed by 6 Hours',
          explain: 'In $6\\text{ hours}$ at $70\\text{ kph}$, the chasing car travels $420\\text{ km}$.',
          latex: String.raw`d_2 = (70\text{ kph})(6\text{ hr}) = 420\text{ km}`,
          table: {
            caption: 'Position Check at $t = 6\\text{ hr}$',
            headers: ['Car', 'Start', 'Distance Driven', 'Final Position'],
            rows: [
              ['Car 1 (60 kph)', '60 km', '$60 \\times 6 = 360\\text{ km}$', '420 km'],
              ['Car 2 (70 kph)', '0 km', '$70 \\times 6 = 420\\text{ km}$', '420 km']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [15] rs2-045: Blood Phenotype Probability ====================
    'rs2-045': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, 'US Caucasian Blood Type Distribution', p.stroke, 15) +
        h.barChart([
          { label: 'Type A', value: 41, display: '0.41' },
          { label: 'Type B', value: 10, display: '0.10' },
          { label: 'Type AB', value: 4, display: '0.04' },
          { label: 'Type O', value: 45, display: '0.45' }
        ], { max: 52, y: 330, h: 225 })
      ),
      steps: [
        {
          title: 'Add Mutually Exclusive Probabilities',
          explain: 'A person can only have **one** blood phenotype (Type A and Type B do not overlap—Type AB is listed separately), so simply add $P(A) + P(B)$.',
          latex: String.raw`P(A \cup B) = P(A) + P(B) = 0.41 + 0.10 = 0.51`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Mutually Exclusive: Type A + Type B = 0.51', p.stroke, 15) +
            h.barChart([
              { label: 'Type A', value: 41, display: '0.41', highlight: true },
              { label: 'Type B', value: 10, display: '0.10', highlight: true },
              { label: 'Type AB', value: 4, display: '0.04' },
              { label: 'Type O', value: 45, display: '0.45' }
            ], { max: 52, y: 315, h: 205 }) +
            h.pill(300, 364, '0.41 + 0.10 = 0.51', { fill: p.surface, border: p.accent, color: p.accent })
          )
        }
      ]
    },

    // ==================== [16] rs3-01: Direction Cosine of 3D Vector ====================
    'rs3-01': {
      bare: (p, h) => h.wrap(
        h.txt(300, 36, '3D Vector & Angle With z-Axis', p.stroke, 15) +
        h.arrow(260, 295, 260, 75, 'k', 2.2) + h.mono(250, 72, 'z', p.stroke, 14, 'end') +
        h.arrow(260, 295, 455, 295, 'k', 2) + h.mono(468, 298, 'y', p.muted, 13, 'start') +
        h.arrow(260, 295, 165, 355, 'k', 2) + h.mono(152, 362, 'x', p.muted, 13, 'end') +
        h.arrow(260, 295, 390, 125, 'a', 3.2) +
        `<path d="M 260,225 A 70,70 0 0 1 304,239" fill="none" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.mono(298, 212, 'γ = 38.33°', p.accent, 13, 'start') +
        h.pill(425, 108, 'v = (3, −1, z)', { fill: p.surface, border: p.accent, color: p.accent })
      ),
      steps: [
        {
          title: 'Write Direction Cosine Along the z-Axis',
          explain: 'The cosine of the angle $\\gamma$ to the $z$-axis is simply $\\frac{z}{|\\vec{v}|}$. Compute $x^2 + y^2 = 3^2 + (-1)^2 = 10$.',
          latex: String.raw`\cos 38.33^\circ = \frac{z}{\sqrt{3^2 + (-1)^2 + z^2}} = \frac{z}{\sqrt{10 + z^2}}`,
          table: {
            caption: 'Vector Components',
            headers: ['Axis', 'Component', 'Square'],
            rows: [
              ['x', '3', '9'],
              ['y', '−1', '1'],
              ['z', '$z$', '$z^2$'],
              ['Magnitude²', '$|v|^2$', '$10 + z^2$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Square Both Sides & Solve for z',
          explain: 'Use $\\cos^2(38.33^\\circ) = 0.6154$ to isolate $z^2 = 16$.',
          latex: String.raw`0.6154(10 + z^2) = z^2 \implies 0.3846\,z^2 = 6.154 \implies z^2 = 16 \implies z = 4`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'Right Triangle With z-Axis (γ = 38.33°)', p.stroke, 15) +
            `<polygon points="210,315 210,125 360,125" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
            h.rightAngle(210, 125, 1, 0, 0, 1, 14, p.sage) +
            h.mono(194, 220, 'z = 4', p.sage, 15, 'end') +
            h.mono(285, 110, '√(3² + 1²) = √10', p.stroke, 13) +
            h.mono(305, 232, '|v| = √26', p.accent, 14, 'start') +
            h.pill(300, 358, 'cos(38.33°) = 4 / √26 = 0.7845 ✓', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [17] rs3-02: Period of y = tan(4x) ====================
    'rs3-02': {
      bare: (p, h) => {
        const sx = x => 115 + (x / (Math.PI / 2)) * 370;
        const sy = y => 205 - y * 36;
        const asym = (x) => `<line x1="${sx(x).toFixed(1)}" y1="50" x2="${sx(x).toFixed(1)}" y2="355" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 5"/>`;
        return h.wrap(
          h.axes(115, 205, 70, 530, 45, 360, 'x', 'y') +
          asym(Math.PI / 8) + asym((3 * Math.PI) / 8) +
          h.curve(x => [x, Math.tan(4 * x)], -0.32, 0.32, 30, sx, sy, p.accent, 2.5) +
          h.curve(x => [x, Math.tan(4 * x)], Math.PI / 4 - 0.32, Math.PI / 4 + 0.32, 30, sx, sy, p.accent, 2.5) +
          h.pill(300, 40, 'y = tan(4x)', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Use Tangent\'s Base Period π (Not 2π!)',
          explain: 'Unlike sine and cosine (period $2\\pi$), the tangent function repeats every $\\pi$ radians. Divide $\\pi$ by $B = 4$.',
          latex: String.raw`T = \frac{\pi}{|B|} = \frac{\pi}{4}`,
          table: {
            caption: 'Trig Period Comparison',
            headers: ['Function', 'Period Formula', 'For $B = 4$'],
            rows: [
              ['$\\sin(Bx),\\; \\cos(Bx)$', '$2\\pi / |B|$', '$\\pi / 2$'],
              ['$\\tan(Bx),\\; \\cot(Bx)$', '$\\pi / |B|$', '$\\pi / 4$']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [18] rs3-03: Number Greater Than Its Square ====================
    'rs3-03': {
      bare: (p, h) => {
        const sx = x => 120 + x * 340;
        const sy = y => 310 - y * 210;
        return h.wrap(
          h.txt(300, 34, 'Comparing x vs. x² on [0, 1]', p.stroke, 15) +
          h.axes(120, 310, 90, 515, 55, 345, 'x', 'y') +
          h.curve(x => [x, x], 0, 1.05, 25, sx, sy, p.sage, 2.6) +
          h.curve(x => [x, x * x], 0, 1.05, 50, sx, sy, p.accent, 2.6) +
          h.mono(sx(0.85) - 18, sy(0.92), 'y = x', p.sage, 13) +
          h.mono(sx(0.85) + 18, sy(0.65), 'y = x^2', p.accent, 13, 'start') +
          h.mono(sx(1), 332, 'x = 1', p.muted, 12)
        );
      },
      steps: [
        {
          title: 'Maximize Gap f(x) = x − x²',
          explain: 'Set the derivative of the vertical gap $f(x) = x - x^2$ equal to zero.',
          latex: String.raw`f(x) = x - x^2 \implies f'(x) = 1 - 2x = 0 \implies x = \frac{1}{2}`,
          visual: (p, h) => {
            const sx = x => 120 + x * 340;
            const sy = y => 310 - y * 210;
            return h.wrap(
              h.shadedArea(x => [x, x], x => [x, x * x], 0, 1, 45, sx, sy, `url(#${h.hidSage})`) +
              h.axes(120, 310, 90, 515, 55, 345, 'x', 'y') +
              h.curve(x => [x, x], 0, 1.05, 25, sx, sy, p.stroke, 2.2) +
              h.curve(x => [x, x * x], 0, 1.05, 50, sx, sy, p.stroke, 2.2) +
              h.dimLine(sx(0.5), sy(0.5), sx(0.5), sy(0.25), 'Max gap = 1/4', { kind: 'a', ox: 72, oy: 0 }) +
              h.dot(sx(0.5), sy(0.5), p.accent, 5.5) +
              h.dot(sx(0.5), sy(0.25), p.accent, 5.5) +
              h.mono(sx(0.5), 332, 'x = 1/2', p.accent, 13.5)
            );
          }
        }
      ]
    },

    // ==================== [19] rs3-04: Parabola Opening & Vertex ====================
    'rs3-04': {
      bare: (p, h) => h.wrap(
        h.txt(300, 62, 'General Parabola Equation', p.stroke, 15) +
        h.box(135, 135, 330, 88, 'x² − 4x − 4y + 4 = 0', { sub: 'Find direction of opening and vertex (h, k)', border: p.accent, color: p.accent, size: 18 })
      ),
      steps: [
        {
          title: 'Factor Into Standard Vertex Form',
          explain: 'Move $4y$ to the right side—the left side is *already* a perfect square $(x - 2)^2$!',
          latex: String.raw`x^2 - 4x + 4 = 4y \implies (x - 2)^2 = 4(y - 0)`,
          table: {
            caption: 'Reading Opening & Vertex from $(x - h)^2 = 4a(y - k)$',
            headers: ['Feature', 'Look At', 'Result'],
            rows: [
              ['Squared variable', '$x$ is squared', 'Vertical axis (Up or Down)'],
              ['Sign of $4a$', '$+4 > 0$', 'Opens **Upward**'],
              ['Vertex $(h, k)$', '$(x - 2)^2 = 4(y - 0)$', '$(2, 0)$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Sketch the Parabola',
          explain: 'The curve sits cleanly on the x-axis at $(2, 0)$ and opens upward.',
          latex: String.raw`\text{Opens Upward},\qquad \text{Vertex } = (2, 0)`,
          visual: (p, h) => {
            const sx = x => 165 + x * 62;
            const sy = y => 310 - y * 48;
            return h.wrap(
              h.axes(165, 310, 85, 515, 50, 350, 'x', 'y') +
              h.curve(x => [x, ((x - 2) ** 2) / 4], -1.2, 5.2, 60, sx, sy, p.sage, 2.8) +
              h.dot(sx(2), sy(0), p.accent, 6.5) +
              h.pill(sx(2), sy(0) + 28, 'Vertex (2, 0)', { fill: p.surface, border: p.accent, color: p.accent }) +
              h.arrow(sx(2), 185, sx(2), 100, 's', 2.6) +
              h.mono(sx(2), 84, 'Opens Upward', p.sage, 13)
            );
          }
        }
      ]
    },

    // ==================== [20] rs3-05: Solid of Revolution Centroid ȳ ====================
    'rs3-05': {
      bare: (p, h) => {
        const sx = x => 150 + x * 240;
        const sy = y => 325 - y * 115;
        return h.wrap(
          h.shadedArea(x => [x, 2 * Math.sqrt(x)], x => [x, 0], 0, 1, 45, sx, sy, `url(#${h.hid})`) +
          h.axes(150, 325, 95, 510, 45, 355, 'x', 'y') +
          h.curve(x => [x, 2 * Math.sqrt(x)], 0, 1, 45, sx, sy, p.accent, 2.6) +
          `<line x1="${sx(1)}" y1="${sy(2)}" x2="${sx(1)}" y2="${sy(0)}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.mono(sx(1), 346, 'x = 1', p.stroke, 12.5) +
          h.mono(270, 135, 'y^2 = 4x', p.accent, 13.5) +
          h.pill(420, 72, 'Revolve about y-axis', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
        );
      },
      steps: [
        {
          title: 'Slice Horizontally (Washer Method About y-Axis)',
          explain: 'Rotating around the $y$-axis from $y = 0$ to $y = 2$ creates horizontal washers with outer radius $R = 1$ and inner radius $r = x = \\frac{y^2}{4}$.',
          latex: String.raw`dV = \pi\!\left(1^2 - \left(\frac{y^2}{4}\right)^2\right)dy = \pi\!\left(1 - \frac{y^4}{16}\right)dy`,
          visual: (p, h) => {
            const sx = x => 150 + x * 240;
            const sy = y => 325 - y * 115;
            const ym = 1.25, xm = (ym * ym) / 4;
            return h.wrap(
              h.shadedArea(x => [x, 2 * Math.sqrt(x)], x => [x, 0], 0, 1, 45, sx, sy, `url(#${h.hid})`) +
              h.axes(150, 325, 95, 510, 45, 355, 'x', 'y') +
              h.curve(x => [x, 2 * Math.sqrt(x)], 0, 1, 45, sx, sy, p.stroke, 2.2) +
              `<rect x="${sx(xm).toFixed(1)}" y="${(sy(ym) - 7).toFixed(1)}" width="${(sx(1) - sx(xm)).toFixed(1)}" height="14" fill="${p.sage}" fill-opacity="0.6" stroke="${p.sage}" stroke-width="1.8"/>` +
              `<line x1="${sx(0)}" y1="${sy(ym)}" x2="${sx(xm)}" y2="${sy(ym)}" stroke="${p.accent}" stroke-width="2" stroke-dasharray="4 4"/>` +
              h.mono(sx(xm / 2), sy(ym) - 12, 'r = y^2/4', p.accent, 12) +
              h.mono(sx(0.5), sy(2) - 10, 'R = 1', p.sage, 12.5)
            );
          }
        },
        {
          title: 'Integrate Volume V and Moment M_xz',
          explain: 'Integrate $dV$ for total volume and $y\\,dV$ for the moment about the $xz$-plane.',
          latex: String.raw`V = \pi\left[y - \frac{y^5}{80}\right]_0^2 = \frac{8\pi}{5},\qquad M_{xz} = \pi\left[\frac{y^2}{2} - \frac{y^6}{96}\right]_0^2 = \frac{4\pi}{3}`,
          table: {
            caption: 'Volume & First Moment Integrals ($y = 0 \\to 2$)',
            headers: ['Integral', 'Antiderivative', 'Value at $y=2$'],
            rows: [
              ['Volume ($V$)', '$\\pi(y - y^5/80)$', '$\\pi(2 - 2/5) = \\frac{8\\pi}{5}$'],
              ['Moment ($M_{xz}$)', '$\\pi(y^2/2 - y^6/96)$', '$\\pi(2 - 2/3) = \\frac{4\\pi}{3}$']
            ]
          }
        },
        {
          title: 'Divide Moment by Volume',
          explain: 'Cancel $\\pi$ and simplify the fraction.',
          latex: String.raw`\bar{y} = \frac{M_{xz}}{V} = \frac{4\pi/3}{8\pi/5} = \frac{4}{3}\cdot\frac{5}{8} = \frac{5}{6}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Solid Centroid Height', p.stroke, 15) +
            h.box(165, 145, 270, 92, 'ȳ = 5/6', { sub: '(4π/3) ÷ (8π/5) = 20/24 = 5/6', border: p.sage, color: p.sage, fill: p.sageSoft, size: 22 })
          )
        }
      ]
    },

    // ==================== [21] rs3-06: Acute Angle Bisector ====================
    'rs3-06': {
      bare: (p, h) => {
        const sx = x => 115 + x * 62;
        const sy = y => 170 - y * 44;
        return h.wrap(
          h.axes(115, 170, 75, 525, 40, 360, 'x', 'y') +
          h.curve(x => [x, (9 - 4 * x) / 2], 1.2, 5.2, 20, sx, sy, p.accent, 2.6) +
          h.curve(x => [x, 2 * x - 8], 1.2, 5.2, 20, sx, sy, p.sage, 2.6) +
          h.mono(215, 95, '4x + 2y = 9', p.accent, 12.5) +
          h.mono(445, 95, '2x − y = 8', p.sage, 12.5)
        );
      },
      steps: [
        {
          title: 'Set Perpendicular Distances Equal',
          explain: 'Every point on an angle bisector is equally far from both lines. Notice $\\sqrt{4^2+2^2} = \\sqrt{20} = 2\\sqrt{5}$, so $\\sqrt{5}$ cancels immediately!',
          latex: String.raw`\frac{4x + 2y - 9}{2\sqrt{5}} = \pm\frac{2x - y - 8}{\sqrt{5}} \implies 4x + 2y - 9 = \pm(4x - 2y - 16)`,
          table: {
            caption: 'Both Angle Bisectors',
            headers: ['Sign Choice', 'Simplified Equation', 'Orientation'],
            rows: [
              ['Plus ($+$)', '$4y = -7 \\implies y = -7/4$', 'Horizontal'],
              ['Minus ($-$)', '$8x = 25 \\implies x = 25/8$', 'Vertical']
            ],
            highlightRow: 1
          }
        },
        {
          title: 'Pick the Acute Bisector by Slope Steepness',
          explain: 'The two lines have steep slopes $m = -2$ and $m = +2$, so they pinch tightly around the **vertical** line $x = \\frac{25}{8}$ (making an acute $53.1^\\circ$ angle).',
          latex: String.raw`\text{Acute Angle Bisector: } x = \frac{25}{8}`,
          visual: (p, h) => {
            const sx = x => 115 + x * 62;
            const sy = y => 170 - y * 44;
            const xB = 25 / 8;
            return h.wrap(
              h.axes(115, 170, 75, 525, 40, 360, 'x', 'y') +
              h.curve(x => [x, (9 - 4 * x) / 2], 1.2, 5.2, 20, sx, sy, p.stroke, 2.2) +
              h.curve(x => [x, 2 * x - 8], 1.2, 5.2, 20, sx, sy, p.stroke, 2.2) +
              `<line x1="${sx(xB).toFixed(1)}" y1="45" x2="${sx(xB).toFixed(1)}" y2="355" stroke="${p.accent}" stroke-width="3" stroke-dasharray="7 5"/>` +
              h.dot(sx(xB), sy(-7 / 4), p.sage, 5.5) +
              h.pill(sx(xB) + 86, 86, 'Acute: x = 25/8', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        }
      ]
    },

    // ==================== [22] rs3-07: Kite String Angle Rate ====================
    'rs3-07': {
      bare: (p, h) => h.wrap(
        `<line x1="75" y1="320" x2="525" y2="320" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<polygon points="120,320 430,320 430,175" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        h.rightAngle(430, 320, -1, 0, 0, -1, 14, p.stroke) +
        h.arrow(430, 175, 515, 175, 'a', 2.8) +
        h.mono(472, 158, '10 ft/s', p.accent, 13) +
        h.mono(446, 250, '100 ft', p.stroke, 13, 'start') +
        h.mono(258, 228, 's = 300 ft', p.sage, 13.5) +
        h.mono(185, 310, 'θ', p.accent, 15)
      ),
      steps: [
        {
          title: 'Link Angle θ to Horizontal Distance x',
          explain: 'Since height ($100\\text{ ft}$) is constant and $\\frac{dx}{dt} = 10\\text{ ft/s}$ is given, use $\\cot\\theta = \\frac{x}{100}$ and differentiate.',
          latex: String.raw`\cot\theta = \frac{x}{100} \implies -\csc^2\theta\,\frac{d\theta}{dt} = \frac{1}{100}\frac{dx}{dt}`,
          table: {
            caption: 'Values When String $s = 300\\text{ ft}$',
            headers: ['Quantity', 'Value'],
            rows: [
              ['$\\sin\\theta = 100 / 300$', '$1/3$'],
              ['$\\csc\\theta = 1/\\sin\\theta$', '$3$'],
              ['$\\csc^2\\theta$', '$9$'],
              ['Horizontal speed $dx/dt$', '$10\\text{ ft/s}$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Solve for Angular Rate dθ/dt',
          explain: 'Divide by $-\\csc^2\\theta = -9$. The negative sign confirms the angle shrinks as the kite flies farther away.',
          latex: String.raw`\frac{d\theta}{dt} = -\frac{10}{100(9)} = -\frac{1}{90} \approx -0.0111\text{ rad/s}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Rate of Angle Decrease', p.stroke, 15) +
            h.box(155, 145, 290, 92, '−0.0111 rad/s', { sub: '−1/90 rad/s (angle gets flatter)', border: p.sage, color: p.sage, fill: p.sageSoft, size: 20 })
          )
        }
      ]
    },

    // ==================== [23] rs3-08: Synchronous Generator Frequency Factor ====================
    'rs3-08': {
      bare: (p, h) => {
        const sx = x => 90 + (x / 10) * 425;
        const sy = y => 210 - y * 28;
        return h.wrap(
          h.axes(90, 210, 70, 535, 55, 355, 'x (s)', 'y') +
          h.curve(x => [x, 4 * Math.cos((Math.PI / 5) * x)], 0, 10, 90, sx, sy, p.accent, 2.8) +
          h.dimLine(sx(0), 74, sx(10), 74, 'One Full Period T = 10 s', { kind: 's', oy: -16 }) +
          h.pill(300, 355, 'y = 4 cos(fx)', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Use Cosine Period Formula T = 2π / f',
          explain: 'A full cosine wave completes $2\\pi$ radians in $T = 10\\text{ seconds}$, so $f \\cdot 10 = 2\\pi$.',
          latex: String.raw`T = \frac{2\pi}{f} \implies 10 = \frac{2\pi}{f} \implies f = \frac{2\pi}{10} = \frac{\pi}{5}`,
          table: {
            caption: 'Period to Coefficient Conversion',
            headers: ['Full Cycle', 'Period $T$', 'Frequency Factor $f$'],
            rows: [['$2\\pi$', '$10\\text{ s}$', '$\\frac{2\\pi}{10} = \\frac{\\pi}{5}$']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [24] rs3-09: Polar to Rectangular Coordinates ====================
    'rs3-09': {
      bare: (p, h) => {
        const ox = 155, oy = 325, s = 58;
        const r = 3 * Math.SQRT2;
        const px = ox + r * 0.5 * s, py = oy - r * Math.sin(Math.PI / 3) * s;
        return h.wrap(
          h.axes(ox, oy, 95, 510, 45, 355, 'x', 'y') +
          h.arrow(ox, oy, px.toFixed(1), py.toFixed(1), 'a', 3) +
          `<path d="M ${ox + 58},${oy} A 58,58 0 0 0 ${(ox + 29).toFixed(1)},${(oy - 50.2).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="2.2"/>` +
          h.mono(ox + 68, oy - 22, '60°', p.accent, 14) +
          h.mono((ox + px) / 2 - 22, (oy + py) / 2, 'r = 3√2', p.accent, 14, 'end') +
          h.dot(px, py, p.sage, 6) +
          h.mono(px + 10, py - 8, '(x, y) = ?', p.sage, 13.5, 'start')
        );
      },
      steps: [
        {
          title: 'Project Radius onto x and y Axes',
          explain: 'Multiply $r = 3\\sqrt{2} \\approx 4.2426$ by $\\cos 60^\\circ$ for $x$ and by $\\sin 60^\\circ$ for $y$.',
          latex: String.raw`x = 3\sqrt{2}\cos 60^\circ = 2.12,\qquad y = 3\sqrt{2}\sin 60^\circ = 3.67`,
          visual: (p, h) => {
            const ox = 155, oy = 325, s = 58;
            const r = 3 * Math.SQRT2;
            const px = ox + r * 0.5 * s, py = oy - r * Math.sin(Math.PI / 3) * s;
            return h.wrap(
              h.axes(ox, oy, 95, 510, 45, 355, 'x', 'y') +
              `<polygon points="${ox},${oy} ${px.toFixed(1)},${oy} ${px.toFixed(1)},${py.toFixed(1)}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
              h.rightAngle(px, oy, -1, 0, 0, -1, 14, p.sage) +
              h.mono((ox + px) / 2, oy + 22, 'x = 2.12', p.sage, 14) +
              h.mono(px + 12, (oy + py) / 2, 'y = 3.67', p.sage, 14, 'start') +
              h.pill(px + 68, py - 10, '(2.12, 3.67)', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        }
      ]
    },

    // ==================== [25] rs3-10: Area Between Parabola and Chord ====================
    'rs3-10': {
      bare: (p, h) => {
        const sx = x => 260 + x * 62;
        const sy = y => 255 - y * 30;
        return h.wrap(
          h.axes(260, 255, 80, 520, 40, 365, 'x', 'y') +
          h.curve(x => [x, 5 + 2 * x - x * x], -2.3, 3.3, 60, sx, sy, p.accent, 2.6) +
          `<line x1="${sx(-2)}" y1="${sy(-3)}" x2="${sx(3)}" y2="${sy(2)}" stroke="${p.sage}" stroke-width="2.6"/>` +
          h.dot(sx(-2), sy(-3), p.stroke, 5.5) + h.mono(sx(-2) - 8, sy(-3) + 18, '(-2, -3)', p.stroke, 12, 'end') +
          h.dot(sx(3), sy(2), p.stroke, 5.5) + h.mono(sx(3) + 10, sy(2) - 6, '(3, 2)', p.stroke, 12, 'start') +
          h.pill(210, 56, 'y = 5 + 2x - x^2', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
        );
      },
      steps: [
        {
          title: 'Find the Chord Line & Vertical Height',
          explain: 'The chord from $(-2, -3)$ to $(3, 2)$ has slope $m = \\frac{2-(-3)}{3-(-2)} = 1$, giving $y = x - 1$. Subtract bottom from top.',
          latex: String.raw`y_{\text{top}} - y_{\text{bot}} = (5 + 2x - x^2) - (x - 1) = 6 + x - x^2`,
          visual: (p, h) => {
            const sx = x => 260 + x * 62;
            const sy = y => 255 - y * 30;
            return h.wrap(
              h.shadedArea(x => [x, 5 + 2 * x - x * x], x => [x, x - 1], -2, 3, 50, sx, sy, `url(#${h.hid})`) +
              h.axes(260, 255, 80, 520, 40, 365, 'x', 'y') +
              h.curve(x => [x, 5 + 2 * x - x * x], -2.2, 3.2, 60, sx, sy, p.accent, 2.6) +
              `<line x1="${sx(-2)}" y1="${sy(-3)}" x2="${sx(3)}" y2="${sy(2)}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.pill(425, 295, 'Chord: y = x − 1', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        },
        {
          title: 'Integrate from x = −2 to x = 3 (or 1/6 Shortcut!)',
          explain: 'Any area trapped between a parabola $ax^2 + bx + c$ and a chord from $x_1$ to $x_2$ equals $\\frac{|a|}{6}(x_2 - x_1)^3$!',
          latex: String.raw`A = \int_{-2}^{3}(6 + x - x^2)\,dx = \frac{|{-1}|}{6}\left(3 - (-2)\right)^3 = \frac{5^3}{6} = \frac{125}{6}`,
          table: {
            caption: 'Direct Integration vs. Parabolic Chord Shortcut',
            headers: ['Method', 'Calculation', 'Area'],
            rows: [
              ['Direct Integral', '$\\left[6x + \\frac{x^2}{2} - \\frac{x^3}{3}\\right]_{-2}^{3} = \\frac{27}{2} - \\left(-\\frac{22}{3}\\right)$', '$125/6$'],
              ['Chord Shortcut', '$\\frac{|a|}{6}(\\Delta x)^3 = \\frac{1}{6}(5)^3$', '$125/6$']
            ],
            highlightRow: 1
          }
        }
      ]
    }
  }, 4);
}