// Visual Step-by-Step Walkthroughs — Batch 7 (rs4-17 to rs4-40 — Final Batch)
if (window.ProblemWalkthroughs) {
  window.ProblemWalkthroughs.register({
    // ==================== [1] rs4-17: Probability Exactly One Hits Target ====================
    'rs4-17': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, 'Two Independent Shooters Firing at Target', p.stroke, 15) +
        h.box(75, 125, 200, 92, 'Shooter A', { sub: 'Hit = 1/4 · Miss = 3/4', border: p.accent, color: p.accent }) +
        h.box(325, 125, 200, 92, 'Shooter B', { sub: 'Hit = 1/5 · Miss = 4/5', border: p.sage, color: p.sage }) +
        h.mono(300, 280, 'Find P(exactly one of them hits the target)', p.muted, 13)
      ),
      steps: [
        {
          title: 'Map All 4 Possible Outcomes',
          explain: '"One of them hits" means **either A hits and B misses, OR A misses and B hits**—never both and never neither.',
          latex: String.raw`P(A\text{ hits},\,B\text{ misses}) = \frac{1}{4}\cdot\frac{4}{5} = \frac{4}{20},\qquad P(A\text{ misses},\,B\text{ hits}) = \frac{3}{4}\cdot\frac{1}{5} = \frac{3}{20}`,
          table: {
            caption: '2 × 2 Independent Outcome Grid',
            headers: ['Outcome', 'Shooter A', 'Shooter B', 'Probability'],
            rows: [
              ['Both hit', '$1/4$', '$1/5$', '$1/20$'],
              ['Only A hits', '$1/4$', '$4/5$', '$4/20$ ✓'],
              ['Only B hits', '$3/4$', '$1/5$', '$3/20$ ✓'],
              ['Both miss', '$3/4$', '$4/5$', '$12/20$']
            ],
            highlightRow: 1
          }
        },
        {
          title: 'Add the Two "Exactly One Hit" Cases',
          explain: 'Combine the two favorable cases ($\\frac{4}{20} + \\frac{3}{20}$).',
          latex: String.raw`P(\text{one hits}) = \frac{4}{20} + \frac{3}{20} = \frac{7}{20}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Four Outcomes Summing to 20/20', p.stroke, 15) +
            h.barChart([
              { label: 'Both Hit', value: 1, display: '1/20' },
              { label: 'Only A', value: 4, display: '4/20', highlight: true },
              { label: 'Only B', value: 3, display: '3/20', highlight: true },
              { label: 'Both Miss', value: 12, display: '12/20' }
            ], { max: 14, y: 315, h: 205 }) +
            h.pill(300, 364, 'Only A + Only B = 4/20 + 3/20 = 7/20', { fill: p.surface, border: p.accent, color: p.accent })
          )
        }
      ]
    },

    // ==================== [2] rs4-18: Hyperbola Asymptote Angle ====================
    'rs4-18': {
      bare: (p, h) => {
        const cx = 300, cy = 205;
        return h.wrap(
          h.axes(cx, cy, 80, 520, 45, 360, 'x', 'y') +
          `<line x1="190" y1="40" x2="410" y2="370" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="7 5"/>` +
          `<line x1="410" y1="40" x2="190" y2="370" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="7 5"/>` +
          h.curve(t => [cx + 55 * Math.cosh(t), cy - 82.5 * Math.sinh(t)], -1.35, 1.35, 45, x => x, y => y, p.stroke, 2.5) +
          h.curve(t => [cx - 55 * Math.cosh(t), cy - 82.5 * Math.sinh(t)], -1.35, 1.35, 45, x => x, y => y, p.stroke, 2.5) +
          h.pill(300, 88, 'Acute angle = 67.38°', { fill: p.surface, border: p.accent, color: p.accent, size: 12 }) +
          h.mono(300, 376, '9x^2 - ky^2 - 18x - 8y - 4 = 0', p.muted, 12)
        );
      },
      steps: [
        {
          title: 'Split the 67.38° Acute Angle in Half',
          explain: 'Linear and constant terms only shift the center—asymptote slopes come strictly from $9x^2 - ky^2 = 0$, giving $y = \\pm\\frac{3}{\\sqrt{k}}x$. Half of the acute angle is $33.69^\\circ$.',
          latex: String.raw`\frac{\theta}{2} = \frac{67.38^\circ}{2} = 33.69^\circ \implies \tan(33.69^\circ) = \frac{2}{3}`,
          visual: (p, h) => {
            const cx = 300, cy = 250;
            return h.wrap(
              h.axes(cx, cy, 90, 510, 45, 345, 'x', 'y') +
              `<line x1="190" y1="85" x2="410" y2="355" stroke="${p.grid}" stroke-width="1.8" stroke-dasharray="5 5"/>` +
              `<polygon points="${cx},${cy} ${cx},${cy - 150} ${cx + 100},${cy - 150}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.rightAngle(cx, cy - 150, 1, 0, 0, 1, 14, p.sage) +
              h.mono(cx + 50, cy - 166, 'a = √k', p.accent, 13.5) +
              h.mono(cx - 14, cy - 75, 'b = 3', p.sage, 13.5, 'end') +
              h.mono(cx + 26, cy - 55, '33.69°', p.sage, 13, 'start')
            );
          }
        },
        {
          title: 'Match Asymptote Ratio & Solve for k',
          explain: 'From the right triangle against the vertical axis, $\\tan(33.69^\\circ) = \\frac{\\sqrt{k}}{3} = \\frac{2}{3}$.',
          latex: String.raw`\frac{\sqrt{k}}{3} = \frac{2}{3} \implies \sqrt{k} = 2 \implies k = 4`,
          table: {
            caption: 'Verification When $k = 4$',
            headers: ['Asymptote Slope', 'Angle to x-Axis', 'Acute Angle Between'],
            rows: [['$\\pm 3/\\sqrt{4} = \\pm 3/2$', '$56.31^\\circ$', '$180^\\circ - 2(56.31^\\circ) = 67.38^\\circ$ ✓']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [3] rs4-19: Max Rectangle Under y = 27 − x² ====================
    'rs4-19': {
      bare: (p, h) => {
        const sx = x => 300 + x * 36;
        const sy = y => 330 - y * 9.5;
        return h.wrap(
          h.axes(300, 330, 80, 520, 45, 355, 'x', 'y') +
          h.curve(x => [x, 27 - x * x], -5.2, 5.2, 70, sx, sy, p.accent, 2.6) +
          `<rect x="${sx(-3)}" y="${sy(18)}" width="${sx(3) - sx(-3)}" height="${sy(0) - sy(18)}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
          h.dot(sx(3), sy(18), p.accent, 5.5) +
          h.mono(sx(3) + 10, sy(18) - 4, '(x, y)', p.accent, 13, 'start') +
          h.pill(300, 52, 'y = 27 - x^2', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Write Area A(x) & Set Derivative to Zero',
          explain: 'Because the parabola is symmetric across the y-axis, the rectangle spans from $-x$ to $+x$ (width $= 2x$) with height $y = 27 - x^2$.',
          latex: String.raw`A(x) = 2x(27 - x^2) = 54x - 2x^3 \implies A'(x) = 54 - 6x^2 = 0 \implies x = 3`,
          visual: (p, h) => {
            const sx = x => 100 + x * 75;
            const sy = a => 335 - (a / 125) * 235;
            return h.wrap(
              h.txt(300, 32, 'Rectangle Area Curve: A(x) = 54x − 2x³', p.stroke, 14.5) +
              h.axes(100, 335, 80, 525, 55, 355, 'half-width x', 'Area') +
              h.curve(x => [x, 54 * x - 2 * x ** 3], 0, Math.sqrt(27), 60, sx, sy, p.accent, 2.8) +
              h.dot(sx(3), sy(108), p.sage, 6.5) +
              `<line x1="${sx(3)}" y1="${sy(108)}" x2="${sx(3)}" y2="335" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
              h.pill(sx(3), sy(108) - 22, 'Max at x = 3 → Area = 108', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Compute Optimal Dimensions & Maximum Area',
          explain: 'Plug $x = 3$ into width $2x$ and height $27 - x^2$ (note: optimal height is always $\\frac{2}{3}$ of the parabola peak $27$!).',
          latex: String.raw`\text{Base} = 2(3) = 6,\quad \text{Height} = 27 - 3^2 = 18 \implies A_{\max} = 6 \times 18 = 108`,
          table: {
            caption: 'Optimal Inscribed Rectangle',
            headers: ['Half-width $x$', 'Full Base ($2x$)', 'Height ($27 - x^2$)', 'Max Area'],
            rows: [['$3$', '$6$', '$18$', '$108$']],
            highlightCol: 3
          }
        }
      ]
    },

    // ==================== [4] rs4-20: Perpendicular Line Through A(3, 1) ====================
    'rs4-20': {
      bare: (p, h) => {
        const sx = x => 210 + x * 48;
        const sy = y => 260 - y * 48;
        return h.wrap(
          h.axes(210, 260, 80, 520, 45, 355, 'x', 'y') +
          h.curve(x => [x, (2 * x + 4) / 3], -2.2, 5.2, 20, sx, sy, p.accent, 2.6) +
          h.dot(sx(3), sy(1), p.sage, 6.5) +
          h.pill(sx(3) + 54, sy(1) + 16, 'A(3, 1)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 }) +
          h.mono(150, 128, '2x − 3y + 4 = 0', p.accent, 12.5)
        );
      },
      steps: [
        {
          title: 'Fast Perpendicular Swap Rule',
          explain: 'For any line $Ax + By = C_1$, a perpendicular line simply **swaps $A$ and $B$ and flips the middle sign**: $Bx - Ay = C_2$.',
          latex: String.raw`2x - 3y + 4 = 0 \xrightarrow{\perp} 3x + 2y = C`,
          table: {
            caption: 'Perpendicular Line Shortcut',
            headers: ['Step', 'Expression'],
            rows: [
              ['Given line', '$2x - 3y + 4 = 0$ (slope $+2/3$)'],
              ['Swap & flip sign', '$3x + 2y = C$ (slope $-3/2$)'],
              ['Plug in $A(3, 1)$', '$C = 3(3) + 2(1) = 11$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Solve for Constant C at A(3, 1)',
          explain: 'Plug $(3, 1)$ directly into $3x + 2y$ to lock in $C = 11$.',
          latex: String.raw`3(3) + 2(1) = 11 \implies 3x + 2y = 11`,
          visual: (p, h) => {
            const sx = x => 210 + x * 48;
            const sy = y => 260 - y * 48;
            return h.wrap(
              h.axes(210, 260, 80, 520, 45, 355, 'x', 'y') +
              h.curve(x => [x, (2 * x + 4) / 3], -2.2, 5.2, 20, sx, sy, p.stroke, 2.2) +
              h.curve(x => [x, (11 - 3 * x) / 2], 0.8, 4.8, 20, sx, sy, p.sage, 3) +
              h.dot(sx(3), sy(1), p.accent, 6) +
              h.pill(425, 110, '3x + 2y = 11 (⊥ at 90°)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [5] rs4-21: Disk Method Volume of y = x² ====================
    'rs4-21': {
      bare: (p, h) => {
        const sx = x => 115 + x * 120;
        const sy = y => 335 - y * 28;
        return h.wrap(
          h.shadedArea(x => [x, x * x], x => [x, 0], 0, 3, 50, sx, sy, `url(#${h.hid})`) +
          h.axes(115, 335, 80, 525, 45, 355, 'x', 'y') +
          h.curve(x => [x, x * x], 0, 3, 50, sx, sy, p.accent, 2.8) +
          `<line x1="${sx(3)}" y1="${sy(9)}" x2="${sx(3)}" y2="${sy(0)}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.mono(sx(3), 354, 'x = 3', p.stroke, 13) +
          h.mono(305, 175, 'y = x^2', p.accent, 14) +
          h.pill(210, 72, 'Revolve about x-axis', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
        );
      },
      steps: [
        {
          title: 'Slice Vertical Disks of Radius R = x²',
          explain: 'Rotating a vertical strip of height $R = y = x^2$ around the x-axis sweeps out a solid circular disk of area $\\pi R^2 = \\pi (x^2)^2 = \\pi x^4$.',
          latex: String.raw`V = \pi \int_0^3 (x^2)^2\,dx = \pi \int_0^3 x^4\,dx`,
          visual: (p, h) => {
            const sx = x => 115 + x * 120;
            const sy = y => 335 - y * 28;
            const xm = 2.1;
            return h.wrap(
              h.shadedArea(x => [x, x * x], x => [x, 0], 0, 3, 50, sx, sy, `url(#${h.hid})`) +
              h.axes(115, 335, 80, 525, 45, 355, 'x', 'y') +
              h.curve(x => [x, x * x], 0, 3, 50, sx, sy, p.accent, 2.5) +
              `<rect x="${(sx(xm) - 6).toFixed(1)}" y="${sy(xm * xm).toFixed(1)}" width="12" height="${(sy(0) - sy(xm * xm)).toFixed(1)}" fill="${p.sage}" fill-opacity="0.65" stroke="${p.sage}" stroke-width="1.8"/>` +
              h.pill(225, 140, 'Disk Radius R = x^2 | dV = π x^4 dx', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        },
        {
          title: 'Integrate from x = 0 to x = 3',
          explain: 'Use power rule $\\int x^4 dx = \\frac{x^5}{5}$ and compute $3^5 = 243$.',
          latex: String.raw`V = \pi\left[\frac{x^5}{5}\right]_0^3 = \pi\left(\frac{3^5}{5}\right) = \frac{243\pi}{5}`,
          table: {
            caption: 'Powers of 3 Check',
            headers: ['$3^1$', '$3^2$', '$3^3$', '$3^4$', '$3^5$'],
            rows: [['3', '9', '27', '81', '243']],
            highlightCol: 4
          }
        }
      ]
    },

    // ==================== [6] rs4-22: Washer Method Volume (y = x² and y = 3x) ====================
    'rs4-22': {
      bare: (p, h) => {
        const sx = x => 115 + x * 120;
        const sy = y => 335 - y * 28;
        return h.wrap(
          h.axes(115, 335, 80, 525, 45, 355, 'x', 'y') +
          h.curve(x => [x, 3 * x], 0, 3.1, 25, sx, sy, p.sage, 2.6) +
          h.curve(x => [x, x * x], 0, 3.1, 50, sx, sy, p.accent, 2.6) +
          h.mono(255, 165, 'y = 3x', p.sage, 13.5) +
          h.mono(385, 250, 'y = x^2', p.accent, 13.5) +
          h.mono(465, 354, 'Rotate about x-axis', p.muted, 12, 'end')
        );
      },
      steps: [
        {
          title: 'Find Intersection Limits (0 to 3)',
          explain: 'Set $x^2 = 3x \\implies x(x - 3) = 0$, so the curves enclose a region from $x = 0$ to $x = 3$ with $y = 3x$ on top (outer radius $R$) and $y = x^2$ on bottom (inner radius $r$).',
          latex: String.raw`R = 3x,\qquad r = x^2,\qquad x \in [0, 3]`,
          visual: (p, h) => {
            const sx = x => 115 + x * 120;
            const sy = y => 335 - y * 28;
            const xm = 1.75;
            return h.wrap(
              h.shadedArea(x => [x, 3 * x], x => [x, x * x], 0, 3, 45, sx, sy, `url(#${h.hid})`) +
              h.axes(115, 335, 80, 525, 45, 355, 'x', 'y') +
              h.curve(x => [x, 3 * x], 0, 3, 25, sx, sy, p.sage, 2.4) +
              h.curve(x => [x, x * x], 0, 3, 45, sx, sy, p.accent, 2.4) +
              `<rect x="${(sx(xm) - 6).toFixed(1)}" y="${sy(3 * xm).toFixed(1)}" width="12" height="${(sy(xm * xm) - sy(3 * xm)).toFixed(1)}" fill="${p.sage}" fill-opacity="0.65" stroke="${p.sage}" stroke-width="1.8"/>` +
              h.dot(sx(3), sy(9), p.stroke, 5.5) + h.mono(sx(3) + 10, sy(9) + 4, '(3, 9)', p.stroke, 12, 'start')
            );
          }
        },
        {
          title: 'Apply Washer Formula π∫(R² − r²)dx',
          explain: 'Integrate $(9x^2 - x^4)$ from $0$ to $3$ and combine fractions over $5$.',
          latex: String.raw`V = \pi\int_0^3 (9x^2 - x^4)\,dx = \pi\left[3x^3 - \frac{x^5}{5}\right]_0^3 = \pi\left(81 - \frac{243}{5}\right) = \frac{162\pi}{5}`,
          table: {
            caption: 'Washer Volume Evaluation at $x = 3$',
            headers: ['Piece', 'Antiderivative', 'Value at $x = 3$'],
            rows: [
              ['Outer ($9x^2$)', '$3x^3$', '$81 = 405/5$'],
              ['Inner ($-x^4$)', '$-x^5/5$', '$-243/5$'],
              ['Net Volume ($\\times\\pi$)', '—', '$162\\pi/5$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [7] rs4-23: Sphere Diameter from Spherical Cone Zone ====================
    'rs4-23': {
      bare: (p, h) => {
        const cx = 300, cy = 205, R = 130;
        const yCut = cy - 78; // h = 2 out of D = 10 -> 2/5 of R = 52 down from top -> y = 75 + 52 = 127
        const halfChord = Math.sqrt(R * R - 78 * 78);
        return h.wrap(
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="2" stroke-dasharray="6 5"/>` +
          `<path d="M ${(cx - halfChord).toFixed(1)},${yCut} A ${R},${R} 0 0 1 ${(cx + halfChord).toFixed(1)},${yCut} Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.5"/>` +
          `<line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="${p.stroke}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
          h.dimLine(cx - halfChord, yCut + 18, cx + halfChord, yCut + 18, 'Base dia = 8 in', { kind: 'a', oy: 18 }) +
          h.mono(cx + 12, cy - R + 28, 'h = 2 in', p.accent, 13, 'start') +
          h.mono(cx - 14, cy + 20, 'D = ?', p.sage, 14, 'end')
        );
      },
      steps: [
        {
          title: 'Use the Intersecting Chords Theorem on the Great Circle',
          explain: 'The vertical diameter $D$ splits into $h = 2\\text{ in}$ above the cap base and $(D - 2)$ below it. The horizontal base chord splits cleanly into $4\\text{ in}$ and $4\\text{ in}$!',
          latex: String.raw`r^2 = h(D - h) \implies 4^2 = 2(D - 2)`,
          visual: (p, h) => {
            const cx = 300, cy = 205, R = 130, yCut = cy - 78;
            const halfChord = Math.sqrt(R * R - 78 * 78);
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
              `<line x1="${(cx - halfChord).toFixed(1)}" y1="${yCut}" x2="${(cx + halfChord).toFixed(1)}" y2="${yCut}" stroke="${p.accent}" stroke-width="3.2"/>` +
              `<line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${yCut}" stroke="${p.sage}" stroke-width="3.2"/>` +
              `<line x1="${cx}" y1="${yCut}" x2="${cx}" y2="${cy + R}" stroke="${p.ochre}" stroke-width="3.2"/>` +
              h.mono(cx - halfChord / 2, yCut - 10, '4', p.accent, 14) +
              h.mono(cx + halfChord / 2, yCut - 10, '4', p.accent, 14) +
              h.mono(cx + 12, cy - R + 28, '2', p.sage, 14, 'start') +
              h.mono(cx + 14, cy + 28, 'D − 2', p.ochre, 14, 'start') +
              h.pill(300, 366, 'Chord Rule: 4 × 4 = 2 × (D − 2)', { fill: p.surface, border: p.stroke })
            );
          }
        },
        {
          title: 'Solve for Sphere Diameter D',
          explain: 'Divide $16$ by $2$ to get $D - 2 = 8$, then add $2$.',
          latex: String.raw`16 = 2(D - 2) \implies D - 2 = 8 \implies D = 10\text{ inches}`,
          table: {
            caption: 'Intersecting Chords Check',
            headers: ['Horizontal Product ($4 \\times 4$)', 'Vertical Product ($2 \\times 8$)', 'Diameter ($2 + 8$)'],
            rows: [['$16$', '$16$ ✓', '$10\\text{ inches}$']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [8] rs4-24: Triple-Root 3rd-Order ODE ====================
    'rs4-24': {
      bare: (p, h) => h.wrap(
        h.txt(300, 52, '3rd-Order Linear Homogeneous ODE', p.stroke, 15) +
        h.box(125, 118, 350, 74, "y''' − 3y'' + 3y' − y = 0", { border: p.accent, color: p.accent, size: 18 }) +
        h.box(85, 230, 125, 62, 'I.  eˣ') +
        h.box(238, 230, 125, 62, 'II.  x·eˣ') +
        h.box(390, 230, 125, 62, 'III.  e⁻ˣ')
      ),
      steps: [
        {
          title: 'Factor the Cubic Auxiliary Polynomial',
          explain: 'Recognize the binomial cube pattern $1, -3, +3, -1$: $(r - 1)^3 = 0$, giving a **triple repeated root** $r = 1, 1, 1$.',
          latex: String.raw`r^3 - 3r^2 + 3r - 1 = (r - 1)^3 = 0 \implies r = 1,\; 1,\; 1`,
          table: {
            caption: 'Testing Each Candidate Solution',
            headers: ['Candidate', 'Requires Root', 'In General Solution?'],
            rows: [
              ['I. $e^x$', '$r = +1$', 'Yes ✓'],
              ['II. $x e^x$', 'Repeated $r = +1$', 'Yes ✓'],
              ['III. $e^{-x}$', '$r = -1$', 'No ✗']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Build Repeated-Root Basis Solutions',
          explain: 'For a root $r = 1$ repeated $3$ times, multiply by powers of $x$: $e^x$, $xe^x$, and $x^2 e^x$. Thus **I and II only** are solutions.',
          latex: String.raw`y = C_1 e^x + C_2 x e^x + C_3 x^2 e^x \implies \text{I and II only}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Valid Solutions for Triple Root r = 1', p.stroke, 15) +
            h.box(85, 150, 125, 76, 'I. eˣ', { sub: 'Valid ✓', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.box(238, 150, 125, 76, 'II. x·eˣ', { sub: 'Valid ✓', border: p.sage, color: p.sage, fill: p.sageSoft }) +
            h.box(390, 150, 125, 76, 'III. e⁻ˣ', { sub: 'Needs r = −1 ✗', border: p.accent, color: p.accent, fill: p.accentSoft })
          )
        }
      ]
    },

    // ==================== [9] rs4-25: Values of m for 12y'' + y' − y = 0 ====================
    'rs4-25': {
      bare: (p, h) => h.wrap(
        h.txt(300, 56, 'Exponential Trial Solution', p.stroke, 15) +
        h.box(145, 125, 310, 74, "12y'' + y' − y = 0", { border: p.accent, color: p.accent, size: 19 }) +
        h.mono(300, 248, 'Substitute y = e^(mx) to find all values of m', p.muted, 13)
      ),
      steps: [
        {
          title: 'Replace Derivatives With Powers of m & Factor',
          explain: 'Since $y\' = me^{mx}$ and $y\'\' = m^2 e^{mx}$, factoring out $e^{mx} \\ne 0$ leaves a simple quadratic equation.',
          latex: String.raw`12m^2 + m - 1 = 0 \implies (3m + 1)(4m - 1) = 0 \implies m = -\frac{1}{3},\; \frac{1}{4}`,
          table: {
            caption: 'Factoring $12m^2 + m - 1 = 0$',
            headers: ['Factor', 'Set Equal to 0', 'Root $m$'],
            rows: [
              ['$3m + 1$', '$3m = -1$', '$m = -1/3$'],
              ['$4m - 1$', '$4m = +1$', '$m = +1/4$']
            ]
          }
        }
      ]
    },

    // ==================== [10] rs4-26: Biased Coin Binomial Probability ====================
    'rs4-26': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, 'Biased Coin: Heads Is Twice as Likely as Tails', p.stroke, 14.5) +
        h.barChart([
          { label: 'Heads (2 parts)', value: 2, display: '2/3', highlight: true },
          { label: 'Tails (1 part)', value: 1, display: '1/3' }
        ], { max: 2.5, y: 315, h: 205 }) +
        h.mono(300, 364, 'Tossed 3 times → Find P(2 Heads and 1 Tail)', p.muted, 12.5)
      ),
      steps: [
        {
          title: 'Find Single-Toss Probabilities',
          explain: 'With $P(H) = 2P(T)$ and $P(H) + P(T) = 1$, split $1$ into $3$ equal parts: Heads gets $\\frac{2}{3}$ and Tails gets $\\frac{1}{3}$.',
          latex: String.raw`P(H) = \frac{2}{3},\qquad P(T) = \frac{1}{3}`,
          table: {
            caption: 'All 3 Ways to Get 2 Heads & 1 Tail',
            headers: ['Sequence', 'Probability'],
            rows: [
              ['H – H – T', '$\\frac{2}{3} \\cdot \\frac{2}{3} \\cdot \\frac{1}{3} = \\frac{4}{27}$'],
              ['H – T – H', '$\\frac{2}{3} \\cdot \\frac{1}{3} \\cdot \\frac{2}{3} = \\frac{4}{27}$'],
              ['T – H – H', '$\\frac{1}{3} \\cdot \\frac{2}{3} \\cdot \\frac{2}{3} = \\frac{4}{27}$'],
              ['Total ($3$ ways)', '$3 \\times \\frac{4}{27} = \\frac{4}{9}$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Apply Binomial Formula',
          explain: 'Multiply the $C(3, 2) = 3$ arrangements by $\\left(\\frac{2}{3}\\right)^2\\left(\\frac{1}{3}\\right)^1$.',
          latex: String.raw`P = C(3, 2)\left(\frac{2}{3}\right)^2\left(\frac{1}{3}\right) = 3\left(\frac{4}{27}\right) = \frac{4}{9}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Final Binomial Result', p.stroke, 15) +
            h.box(165, 145, 270, 92, 'P = 4 / 9', { sub: '3 sequences × (4/27) = 12/27 = 4/9', border: p.sage, color: p.sage, fill: p.sageSoft, size: 22 })
          )
        }
      ]
    },

    // ==================== [11] rs4-27: Amplitude & Period of y = 4 cos((1/3)x) ====================
    'rs4-27': {
      bare: (p, h) => {
        const sx = x => 90 + (x / (6 * Math.PI)) * 425;
        const sy = y => 210 - y * 26;
        return h.wrap(
          h.axes(90, 210, 70, 530, 55, 355, 'x', 'y') +
          h.curve(x => [x, 4 * Math.cos(x / 3)], 0, 6 * Math.PI, 90, sx, sy, p.accent, 2.8) +
          h.pill(300, 42, 'y = 4 cos((1/3)x)', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Read Amplitude A = 4 & Stretch Period by 3',
          explain: 'Because $x$ is multiplied by $\\frac{1}{3}$, the wave moves $3\\times$ slower—so its period stretches to $3 \\times 2\\pi = 6\\pi$.',
          latex: String.raw`A = |4| = 4,\qquad T = \frac{2\pi}{1/3} = 6\pi`,
          visual: (p, h) => {
            const sx = x => 90 + (x / (6 * Math.PI)) * 425;
            const sy = y => 210 - y * 26;
            return h.wrap(
              h.axes(90, 210, 70, 530, 55, 355, 'x', 'y') +
              h.curve(x => [x, 4 * Math.cos(x / 3)], 0, 6 * Math.PI, 90, sx, sy, p.stroke, 2.5) +
              h.dimLine(sx(0), sy(0), sx(0), sy(4), 'A = 4', { kind: 'a', ox: 38, oy: 0 }) +
              h.dimLine(sx(0), 74, sx(6 * Math.PI), 74, 'Period T = 6π', { kind: 's', oy: -16 }) +
              h.mono(sx(6 * Math.PI), 232, '6π', p.sage, 13)
            );
          }
        }
      ]
    },

    // ==================== [12] rs4-28: Spherical Wedge to Lune Surface Area ====================
    'rs4-28': {
      bare: (p, h) => h.wrap(
        `<circle cx="300" cy="200" r="120" fill="none" stroke="${p.grid}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
        `<path d="M 300,80 A 120,120 0 0 1 404,260 L 300,200 Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
        `<path d="M 300,80 A 120,120 0 0 1 404,260" fill="none" stroke="${p.sage}" stroke-width="4"/>` +
        h.mono(328, 174, 'θ = 85°', p.accent, 13.5) +
        h.mono(430, 145, 'Lune Area = ?', p.sage, 13.5, 'start') +
        h.pill(300, 354, 'Wedge Volume V = 989 cm^3', { fill: p.surface, border: p.stroke })
      ),
      steps: [
        {
          title: 'Solve Wedge Volume Formula for Radius R',
          explain: 'An $85^\\circ$ wedge is $\\frac{85}{360}$ of a full sphere. Solve for $R^3$ and take the cube root.',
          latex: String.raw`989 = \frac{85}{360}\left(\frac{4}{3}\pi R^3\right) \implies R^3 = 999.98 \implies R = 10\text{ cm}`,
          table: {
            caption: 'Wedge-to-Lune Relationship',
            headers: ['Property', 'Formula', 'Value'],
            rows: [
              ['Wedge Volume ($V$)', '$\\frac{85}{360}\\cdot\\frac{4}{3}\\pi R^3$', '$989\\text{ cm}^3$'],
              ['Sphere Radius ($R$)', '$\\sqrt[3]{999.98}$', '$10.00\\text{ cm}$'],
              ['Lune Area ($A$)', '$\\frac{85}{360}(4\\pi R^2)$', '$296.71\\text{ cm}^2$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Compute Lune Area (or Use Shortcut A = 3V / R)',
          explain: 'Just like a cone or pyramid, a spherical wedge satisfies $V = \\frac{1}{3} A_{\\text{lune}} R$, so $A = \\frac{3V}{R} = \\frac{3(989)}{10} = 296.7\\text{ cm}^2$!',
          latex: String.raw`A_{\text{lune}} = \frac{85^\circ}{360^\circ}\left(4\pi(10^2)\right) = 296.71\text{ cm}^2`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Surface Area of the 85° Lune', p.stroke, 15) +
            h.box(155, 145, 290, 92, '296.71 cm²', { sub: 'Shortcut: 3V / R = 3(989) / 10 ≈ 296.7 cm²', border: p.sage, color: p.sage, fill: p.sageSoft, size: 20 })
          )
        }
      ]
    },

    // ==================== [13] rs4-29: Oil Stock vs. Bank Stock Investment ====================
    'rs4-29': {
      bare: (p, h) => h.wrap(
        h.txt(300, 44, 'Splitting Php 50,000 Into Two Stocks', p.stroke, 15) +
        h.box(75, 125, 200, 86, 'Bank Stock (x)', { sub: '6% / year', border: p.sage, color: p.sage }) +
        h.box(325, 125, 200, 86, 'Oil Stock (50k − x)', { sub: '20% / year', border: p.accent, color: p.accent }) +
        h.pill(300, 278, 'Bank income − Oil income = +Php 400', { fill: p.surface, border: p.stroke })
      ),
      steps: [
        {
          title: 'Set Up the 1-Year Income Difference Equation',
          explain: 'Let $x$ be the amount in the bank stock, so the remaining $(50,000 - x)$ goes into the oil stock.',
          latex: String.raw`0.06x - 0.20(50,000 - x) = 400`,
          table: {
            caption: 'Two-Stock Breakdown',
            headers: ['Stock', 'Invested', 'Rate', '1st-Year Return'],
            rows: [
              ['Bank Stock', '$x$', '$6\\%$', '$0.06x$'],
              ['Oil Stock', '$50,000 - x$', '$20\\%$', '$0.20(50,000 - x)$'],
              ['Difference', '—', '—', '$+\\text{Php } 400$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Expand & Solve for Bank Stock x',
          explain: 'Careful with the double negative: $-0.20(-x) = +0.20x$, giving $0.26x = 10,400$.',
          latex: String.raw`0.26x - 10,000 = 400 \implies 0.26x = 10,400 \implies x = \text{Php } 40,000`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Verified Investment Split (Total Php 50,000)', p.stroke, 14.5) +
            h.barChart([
              { label: 'Bank (6% → P2,400)', value: 40, display: 'P40,000', highlight: true },
              { label: 'Oil (20% → P2,000)', value: 10, display: 'P10,000' }
            ], { max: 48, y: 315, h: 205 }) +
            h.pill(300, 364, 'Check: P2,400 − P2,000 = +P400 ✓', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [14] rs4-30: Conic Discriminant Classification ====================
    'rs4-30': {
      bare: (p, h) => h.wrap(
        h.txt(300, 56, 'General Second-Degree Conic Equation', p.stroke, 15) +
        h.box(105, 130, 390, 88, '2x² + 6xy + 4y² − x + y = 0', { sub: 'Identify conic from A, B, and C', border: p.accent, color: p.accent, size: 17 })
      ),
      steps: [
        {
          title: 'Compute Conic Discriminant B² − 4AC',
          explain: 'Read $A = 2$, $B = 6$, $C = 4$ (ignore the $-x + y$ linear terms). Because $B^2 - 4AC > 0$, the conic is a **Hyperbola**.',
          latex: String.raw`\Delta = B^2 - 4AC = 6^2 - 4(2)(4) = 36 - 32 = +4 > 0 \implies \text{Hyperbola}`,
          table: {
            caption: 'Discriminant Test ($\\Delta = B^2 - 4AC$)',
            headers: ['Sign of $\\Delta$', 'Conic Type', 'Our Result'],
            rows: [
              ['$\\Delta < 0$', 'Ellipse / Circle', '—'],
              ['$\\Delta = 0$', 'Parabola', '—'],
              ['$\\Delta > 0$', 'Hyperbola', '$+4 > 0$ ✓']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [15] rs4-31: Baseball Diamond Related Rates ====================
    'rs4-31': {
      bare: (p, h) => {
        const H = [190, 315], B1 = [410, 315], B2 = [410, 95], B3 = [190, 95];
        const rx = 190 + (40 / 90) * 220;
        return h.wrap(
          `<polygon points="${H} ${B1} ${B2} ${B3}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
          h.rightAngle(410, 315, -1, 0, 0, -1, 16, p.stroke) +
          `<line x1="${rx.toFixed(1)}" y1="315" x2="410" y2="95" stroke="${p.accent}" stroke-width="2.6" stroke-dasharray="6 4"/>` +
          h.dot(rx, 315, p.accent, 6.5) +
          h.arrow(rx, 336, rx + 58, 336, 'a', 2.4) +
          h.mono(rx + 29, 356, '20 ft/s', p.accent, 12.5) +
          h.mono(182, 338, 'Home', p.muted, 12) +
          h.mono(424, 336, '1st', p.stroke, 12.5, 'start') +
          h.mono(424, 96, '2nd', p.sage, 12.5, 'start') +
          h.mono(426, 208, '90 ft', p.stroke, 13, 'start') +
          h.mono(235, 304, '40 ft run', p.accent, 12)
        );
      },
      steps: [
        {
          title: 'Find Remaining Distance x to 1st Base & Diagonal s',
          explain: 'After running $40\\text{ ft}$ from home, the batter has $x = 90 - 40 = 50\\text{ ft}$ left to 1st base. Use Pythagoras for his distance $s$ to 2nd base.',
          latex: String.raw`x = 90 - 40 = 50\text{ ft},\qquad s = \sqrt{50^2 + 90^2} = \sqrt{10,600} \approx 102.96\text{ ft}`,
          visual: (p, h) => {
            const rx = 288;
            return h.wrap(
              `<polygon points="${rx},315 410,315 410,95" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.rightAngle(410, 315, -1, 0, 0, -1, 15, p.sage) +
              h.mono(349, 340, 'x = 50 ft left', p.accent, 13.5) +
              h.mono(426, 208, '90 ft (const)', p.stroke, 13, 'start') +
              h.pill(250, 180, 's = √(50² + 90²) = 102.96 ft', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        },
        {
          title: 'Differentiate s² = x² + 90² w.r.t. Time',
          explain: 'The $90^2$ constant disappears when differentiated! Cancel the $2$ on both sides and plug in $x = 50$, $s = 102.96$, and $|dx/dt| = 20$.',
          latex: String.raw`s\frac{ds}{dt} = x\frac{dx}{dt} \implies \left|\frac{ds}{dt}\right| = \frac{50(20)}{102.96} = 9.71\text{ ft/sec}`,
          table: {
            caption: 'Rate of Distance Change',
            headers: ['$x$ (remaining)', '$s$ (to 2nd)', 'Speed $|dx/dt|$', 'Rate $|ds/dt|$'],
            rows: [['$50\\text{ ft}$', '$102.96\\text{ ft}$', '$20\\text{ ft/s}$', '$9.71\\text{ ft/s}$']],
            highlightCol: 3
          }
        }
      ]
    },

    // ==================== [16] rs4-32: Triangle Angles from Side Expression ====================
    'rs4-32': {
      bare: (p, h) => {
        const M = [110, 305], N = [490, 305], P = [270, 145];
        return h.wrap(
          `<polygon points="${M} ${N} ${P}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>` +
          h.mono(178, 212, 'n', p.stroke, 16, 'end') +
          h.mono(396, 212, 'm', p.stroke, 16, 'start') +
          h.mono(300, 336, 'p = √(m² + n² + 0.5mn)', p.accent, 14) +
          h.mono(270, 130, 'P (largest)', p.sage, 13) +
          h.mono(98, 322, 'M', p.stroke, 13, 'end') +
          h.mono(502, 322, 'N', p.stroke, 13, 'start')
        );
      },
      steps: [
        {
          title: 'Match p² Directly Against Law of Cosines',
          explain: 'Because $p^2 = m^2 + n^2 + 0.5mn > m^2 + n^2$, $p$ is the **longest side**, so angle $P$ is the **largest** (obtuse) angle! Compare the middle terms side by side.',
          latex: String.raw`-2mn\cos P = +0.5mn \implies \cos P = -\frac{0.5}{2} = -0.25 \implies P = 104.48^\circ`,
          table: {
            caption: 'Pattern Matching Law of Cosines',
            headers: ['Law of Cosines', 'Given Side $p^2$'],
            rows: [
              ['$m^2 + n^2 - 2mn\\cos P$', '$m^2 + n^2 + 0.5mn$'],
              ['$-2\\cos P = +0.5$', '$\\cos P = -0.25 \\implies P = 104.48^\\circ$']
            ],
            highlightRow: 1
          }
        },
        {
          title: 'Subtract Largest Angle P from 180°',
          explain: 'The other two angles ($M$ and $N$) are the minimum and intermediate angles, so their sum is simply $180^\\circ - P$!',
          latex: String.raw`M + N = 180^\circ - 104.48^\circ = 75.52^\circ`,
          visual: (p, h) => h.wrap(
            h.txt(300, 48, 'All 3 Angles Sum to 180°', p.stroke, 15) +
            h.barChart([
              { label: 'Largest Angle P', value: 104.48, display: '104.48°' },
              { label: 'Min + Mid (M + N)', value: 75.52, display: '75.52°', highlight: true }
            ], { max: 125, y: 315, h: 205 }) +
            h.pill(300, 364, '104.48° + 75.52° = 180° ✓', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [17] rs4-33: Changing Rectangle Area Rate ====================
    'rs4-33': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, '25 × 25 Square Deforming Over Time', p.stroke, 15) +
        `<rect x="195" y="100" width="210" height="210" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        h.arrow(405, 205, 475, 205, 's', 2.8) +
        h.mono(482, 209, 'w: +3 in/s', p.sage, 12.5, 'start') +
        h.arrow(300, 100, 300, 150, 'a', 2.8) +
        h.mono(300, 86, 'l: −2 in/s', p.accent, 13) +
        h.mono(300, 342, 'Find dA / dt after t = 3 seconds', p.muted, 13)
      ),
      steps: [
        {
          title: 'Update Width and Length at t = 3 Seconds',
          explain: 'Don\'t use $25$ and $25$—advance both sides by $3\\text{ seconds}$ first!',
          latex: String.raw`w(3) = 25 + 3(3) = 34\text{ in},\qquad l(3) = 25 - 2(3) = 19\text{ in}`,
          table: {
            caption: 'Dimensions at $t = 0$ vs. $t = 3\\text{ s}$',
            headers: ['Side', 'At $t = 0$', 'Rate', 'At $t = 3\\text{ s}$'],
            rows: [
              ['Width ($w$)', '$25\\text{ in}$', '$+3\\text{ in/s}$', '$34\\text{ in}$'],
              ['Length ($l$)', '$25\\text{ in}$', '$-2\\text{ in/s}$', '$19\\text{ in}$']
            ],
            highlightCol: 3
          }
        },
        {
          title: 'Apply the Product Rule to A = l · w',
          explain: 'Growing width adds $+57\\text{ in}^2/\\text{s}$, while shrinking length removes $-68\\text{ in}^2/\\text{s}$, so the net area is shrinking at $-11\\text{ in}^2/\\text{s}$.',
          latex: String.raw`\frac{dA}{dt} = l\frac{dw}{dt} + w\frac{dl}{dt} = 19(3) + 34(-2) = 57 - 68 = -11\text{ in}^2/\text{s}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Competing Area Rates at t = 3 s', p.stroke, 15) +
            h.barChart([
              { label: 'Gain (+l·dw/dt)', value: 57, display: '+57' },
              { label: 'Loss (|w·dl/dt|)', value: 68, display: '−68', highlight: true }
            ], { max: 80, y: 315, h: 205 }) +
            h.pill(300, 364, 'Net dA/dt = +57 − 68 = −11 in²/s', { fill: p.surface, border: p.accent, color: p.accent })
          )
        }
      ]
    },

    // ==================== [18] rs4-34: Leaking Trapezoidal Water Trough ====================
    'rs4-34': {
      bare: (p, h) => h.wrap(
        h.txt(300, 34, 'Trapezoidal Trough Cross-Section (Length L = 200 cm)', p.stroke, 14) +
        `<polygon points="155,85 445,85 372,305 228,305" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>` +
        `<polygon points="199,217 401,217 372,305 228,305" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
        h.dimLine(155, 62, 445, 62, 'Top = 60 cm', { kind: 'k', oy: -14 }) +
        h.dimLine(228, 330, 372, 330, 'Bottom = 30 cm', { kind: 'k', oy: 18 }) +
        h.dimLine(475, 85, 475, 305, 'H = 50 cm', { kind: 'k', ox: 46, oy: 0 }) +
        h.dimLine(125, 217, 125, 305, 'h = 20 cm', { kind: 's', ox: -44, oy: 0 }) +
        h.pill(300, 372, 'Leak rate dV/dt = −2,500 cm^3/min', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
      ),
      steps: [
        {
          title: 'Find Water Surface Width w at Depth h = 20 cm',
          explain: 'Width widens linearly from $30\\text{ cm}$ at the bottom to $60\\text{ cm}$ at $50\\text{ cm}$ high ($+0.6\\text{ cm}$ per cm of depth). At $h = 20\\text{ cm}$, width is $42\\text{ cm}$.',
          latex: String.raw`w(20) = 30 + \frac{60 - 30}{50}(20) = 30 + 12 = 42\text{ cm}`,
          table: {
            caption: 'Water Surface Rectangle at $h = 20\\text{ cm}$',
            headers: ['Dimension', 'Value (in cm)'],
            rows: [
              ['Trough Length ($L$)', '$2\\text{ m} = 200\\text{ cm}$'],
              ['Water Surface Width ($w$)', '$42\\text{ cm}$'],
              ['Water Surface Area ($L \\cdot w$)', '$200 \\times 42 = 8,400\\text{ cm}^2$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Divide Leak Rate by Water Surface Area',
          explain: 'Using the universal tank shortcut $\\frac{dV}{dt} = A_{\\text{surface}} \\frac{dh}{dt}$, divide $-2,500$ by $8,400$ and cancel $100$!',
          latex: String.raw`\frac{dh}{dt} = \frac{dV/dt}{L \cdot w} = \frac{-2500}{(200)(42)} = -\frac{2500}{8400} = -\frac{25}{84}\text{ cm/min}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Top Water Surface Area Shortcut', p.stroke, 15) +
            `<rect x="120" y="135" width="360" height="110" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            h.mono(300, 182, 'L = 200 cm  ×  w = 42 cm', p.sage, 14) +
            h.mono(300, 210, 'Surface Area = 8,400 cm²', p.stroke, 14) +
            h.pill(300, 305, 'dh/dt = −2,500 / 8,400 = −25/84 cm/min', { fill: p.surface, border: p.accent, color: p.accent })
          )
        }
      ]
    },

    // ==================== [19] rs4-35: Projectile Time to Hit Ground ====================
    'rs4-35': {
      bare: (p, h) => {
        const sx = t => 100 + t * 50;
        const sy = y => 335 - (y / 560) * 245;
        return h.wrap(
          h.txt(300, 32, 'Vertical Projectile Height: h(t) = −32t² + 256t', p.stroke, 14.5) +
          h.axes(100, 335, 80, 530, 55, 355, 't (s)', 'h (ft)') +
          h.curve(t => [t, -32 * t * t + 256 * t], 0, 8, 60, sx, sy, p.accent, 2.8) +
          h.dot(sx(0), sy(0), p.stroke, 5) +
          h.dot(sx(8), sy(0), p.sage, 6) +
          h.mono(sx(8), 354, 't = ?', p.sage, 13.5)
        );
      },
      steps: [
        {
          title: 'Set Height h(t) = 0 and Factor',
          explain: 'Ground level means $h = 0$. Factor out $-32t$: $t = 0$ is launch, and the second root is landing time.',
          latex: String.raw`-32t^2 + 256t = 0 \implies -32t(t - 8) = 0 \implies t = 8\text{ s}`,
          visual: (p, h) => {
            const sx = t => 100 + t * 50;
            const sy = y => 335 - (y / 560) * 245;
            return h.wrap(
              h.axes(100, 335, 80, 530, 55, 355, 't (s)', 'h (ft)') +
              h.curve(t => [t, -32 * t * t + 256 * t], 0, 8, 60, sx, sy, p.sage, 2.8) +
              h.dot(sx(4), sy(512), p.accent, 5.5) + h.mono(sx(4), sy(512) - 14, 'Peak (4 s, 512 ft)', p.accent, 12) +
              h.dot(sx(8), sy(0), p.sage, 6.5) + h.pill(sx(8) - 42, sy(0) - 28, 'Lands at t = 8 s', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [20] rs4-36: Projectile Velocity at Ground Impact ====================
    'rs4-36': {
      bare: (p, h) => {
        const sx = t => 95 + t * 34;
        const sy = y => 335 - (y / 640) * 245;
        return h.wrap(
          h.txt(300, 32, 'Vertical Projectile: h(t) = −16t² + 192t', p.stroke, 14.5) +
          h.axes(95, 335, 75, 530, 55, 355, 't (s)', 'h (ft)') +
          h.curve(t => [t, -16 * t * t + 192 * t], 0, 12, 60, sx, sy, p.accent, 2.8) +
          h.arrow(sx(0) + 4, sy(0) - 4, sx(0) + 28, sy(130), 's', 2.4) +
          h.mono(sx(0) + 38, sy(130), 'v₀ = +192', p.sage, 12, 'start') +
          h.dot(sx(12), sy(0), p.accent, 6) +
          h.mono(sx(12), 354, 'v_impact = ?', p.accent, 12.5)
        );
      },
      steps: [
        {
          title: 'Find Impact Time & Differentiate for Velocity',
          explain: 'Set $h(t) = 0$ to find $t = 12\\text{ s}$, then evaluate $v(t) = h\'(t)$ at $t = 12\\text{ s}$. (Physics shortcut: without air drag, landing speed always equals the **negative** of launch speed, $-192\\text{ ft/s}$!)',
          latex: String.raw`-16t(t - 12) = 0 \implies t = 12\text{ s},\qquad v(12) = -32(12) + 192 = -192\text{ ft/s}`,
          table: {
            caption: 'Symmetric Flight Velocity Check',
            headers: ['Event', 'Time $t$', 'Velocity $v(t) = -32t + 192$'],
            rows: [
              ['Launch (upward)', '$0\\text{ s}$', '$+192\\text{ ft/s}$'],
              ['Highest Peak', '$6\\text{ s}$', '$0\\text{ ft/s}$'],
              ['Ground Impact (downward)', '$12\\text{ s}$', '$-192\\text{ ft/s}$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [21] rs4-37: Diesel Indicated Thermal Efficiency ====================
    'rs4-37': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, 'Diesel Engine Energy Flow', p.stroke, 15) +
        h.box(55, 130, 155, 86, 'Fuel + Air In', { sub: 'Air 630 lb/hr · A/F = 15', border: p.accent, color: p.accent }) +
        h.arrow(215, 173, 245, 173, 'a', 2.4) +
        h.box(250, 130, 115, 86, 'Engine', { sub: 'HV = 19k Btu/lb' }) +
        h.arrow(370, 173, 400, 173, 's', 2.4) +
        h.box(405, 130, 140, 86, '100 HP Out', { sub: 'Indicated Power', border: p.sage, color: p.sage }) +
        h.mono(300, 285, 'Find Indicated Thermal Efficiency e_ti = Output / Heat Input', p.muted, 12.5)
      ),
      steps: [
        {
          title: 'Find Fuel Mass Flow & Heat Input (Btu/hr)',
          explain: 'Air-fuel ratio $A/F = 15$ means $15\\text{ lb}$ of air burns $1\\text{ lb}$ of fuel, so divide air flow by $15$.',
          latex: String.raw`\dot{m}_f = \frac{630\text{ lb/hr}}{15} = 42\text{ lb/hr} \implies \dot{Q}_{\text{in}} = 42(19,000) = 798,000\text{ Btu/hr}`,
          table: {
            caption: 'Converting Both Output & Input to Btu/hr',
            headers: ['Stream', 'Calculation', 'Rate (Btu/hr)'],
            rows: [
              ['Indicated Power ($100\\text{ HP}$)', '$100 \\times 2,545\\text{ Btu/(hr}\\cdot\\text{HP)}$', '$254,500$'],
              ['Fuel Heat Input ($\\dot{m}_f \\cdot HV$)', '$42 \\times 19,000$', '$798,000$'],
              ['Efficiency ($e_{ti}$)', '$254,500 / 798,000$', '$31.89\\%$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Divide Indicated Power by Fuel Heat Input',
          explain: 'Remember the English conversion factor: $1\\text{ HP} = 2,545\\text{ Btu/hr}$.',
          latex: String.raw`e_{ti} = \frac{100(2545)}{42(19,000)} = 0.3189 = 31.89\%`,
          visual: (p, h) => h.wrap(
            h.txt(300, 36, 'Where the 798,000 Btu/hr of Fuel Energy Goes', p.stroke, 14) +
            h.barChart([
              { label: 'Indicated Work', value: 31.89, display: '31.89%', highlight: true },
              { label: 'Exhaust & Losses', value: 68.11, display: '68.11%' }
            ], { max: 80, y: 330, h: 215 })
          )
        }
      ]
    },

    // ==================== [22] rs4-38: Coal Percent Sulfur (Dulong Formula) ====================
    'rs4-38': {
      bare: (p, h) => h.wrap(
        h.txt(300, 38, 'Coal Ultimate Analysis (HHV = 28,502 kJ/kg)', p.stroke, 14.5) +
        h.barChart([
          { label: 'Carbon (C)', value: 72, display: '72%' },
          { label: 'Oxygen (O₂)', value: 10, display: '10%' },
          { label: 'Hydrogen (H₂)', value: 4, display: '4%' },
          { label: 'Sulfur (S)', value: 2, display: '?%', highlight: true }
        ], { max: 82, y: 330, h: 220 })
      ),
      steps: [
        {
          title: 'Compute Carbon & Net Hydrogen Heat (Dulong Formula)',
          explain: 'Dulong\'s formula sums heating contributions from Carbon, net Hydrogen ($H - O/8$), and Sulfur.',
          latex: String.raw`HHV = 33,820C + 144,212\left(H - \frac{O}{8}\right) + 9,304S`,
          table: {
            caption: 'Dulong Heat Contributions (kJ/kg)',
            headers: ['Element', 'Formula Term', 'Heat (kJ/kg)'],
            rows: [
              ['Carbon ($0.72$)', '$33,820(0.72)$', '$24,350.40$'],
              ['Net H ($0.04 - 0.10/8$)', '$144,212(0.0275)$', '$3,965.83$'],
              ['C + Net H Subtotal', '—', '$28,316.23$'],
              ['Remaining for Sulfur', '$28,502 - 28,316.23$', '$185.77$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Solve for Mass Fraction of Sulfur S',
          explain: 'Divide the remaining $185.77\\text{ kJ/kg}$ by sulfur\'s heating value ($9,304\\text{ kJ/kg}$).',
          latex: String.raw`S = \frac{185.77}{9,304} = 0.01997 \approx 0.02 = 2\%`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Sulfur Content in Coal Sample', p.stroke, 15) +
            h.box(165, 145, 270, 92, 'S = 2%', { sub: '185.77 ÷ 9,304 = 0.01997 ≈ 2%', border: p.sage, color: p.sage, fill: p.sageSoft, size: 22 })
          )
        }
      ]
    },

    // ==================== [23] rs4-39: Methane Burner Heating Water ====================
    'rs4-39': {
      bare: (p, h) => h.wrap(
        h.txt(300, 42, 'Methane Burner Heating Water to Boiling (100°C)', p.stroke, 14.5) +
        h.box(55, 130, 165, 88, 'Methane In', { sub: '5 kg/s · 50,000 kJ/kg', border: p.accent, color: p.accent }) +
        h.arrow(225, 174, 265, 174, 'a', 2.4) +
        h.mono(245, 156, '65%', p.accent, 12.5) +
        h.box(270, 130, 270, 88, 'Water: 32°C → 100°C', { sub: 'Find mass flow m_w (kg/s)', border: p.sage, color: p.sage })
      ),
      steps: [
        {
          title: 'Compute Useful Heat Transferred to Water',
          explain: 'Multiply fuel flow $\\times$ heating value $\\times$ $65\\%$ burner efficiency.',
          latex: String.raw`\dot{Q}_{\text{useful}} = 0.65(5\text{ kg/s})(50,000\text{ kJ/kg}) = 162,500\text{ kJ/s}`,
          table: {
            caption: 'Energy Balance (Heat Delivered = Water Heat Absorbed)',
            headers: ['Side', 'Formula', 'Value'],
            rows: [
              ['Useful Heat ($\\dot{Q}$)', '$0.65 \\times 5 \\times 50,000$', '$162,500\\text{ kJ/s}$'],
              ['Water $\\Delta T$', '$100^\\circ\\text{C} - 32^\\circ\\text{C}$', '$68^\\circ\\text{C}$'],
              ['Heat per kg Water', '$c_p \\Delta T = 4.187(68)$', '$284.72\\text{ kJ/kg}$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Divide Useful Heat by Sensible Heat per kg',
          explain: 'Use water specific heat $c_p = 4.187\\text{ kJ/(kg}\\cdot^\\circ\\text{C)}$ to solve for $\\dot{m}_w$.',
          latex: String.raw`\dot{m}_w = \frac{162,500}{4.187(100 - 32)} = \frac{162,500}{284.72} = 570.7 \approx 570\text{ kg/s}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Boiled Water Production Rate', p.stroke, 15) +
            h.box(70, 145, 185, 82, '162,500 kJ/s', { sub: '65% useful heat' }) +
            h.arrow(265, 186, 345, 186, 's', 2.4) +
            h.mono(305, 168, '÷ 284.7', p.sage, 12) +
            h.box(355, 145, 180, 82, '570 kg/s', { sub: '570.74 kg/s', border: p.sage, color: p.sage, fill: p.sageSoft, size: 19 })
          )
        }
      ]
    },

    // ==================== [24] rs4-40: Brine Spherical Tank Zone Area ====================
    'rs4-40': {
      bare: (p, h) => {
        const cx = 300, cy = 195, R = 128;
        const ySurf = cy + 36; // h = 15 out of 2R = 41.67 -> ~36% from bottom
        const halfW = Math.sqrt(R * R - 36 * 36);
        return h.wrap(
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="2" stroke-dasharray="6 4"/>` +
          `<path d="M ${(cx - halfW).toFixed(1)},${ySurf} A ${R},${R} 0 0 0 ${(cx + halfW).toFixed(1)},${ySurf} Z" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
          h.dimLine(cx - halfW, ySurf - 18, cx + halfW, ySurf - 18, 'Top width = 40 in', { kind: 'a', oy: -16 }) +
          h.dimLine(cx + halfW + 28, ySurf, cx + halfW + 28, cy + R, 'h = 15 in', { kind: 's', ox: 42, oy: 0 }) +
          h.mono(300, 358, 'Find curved surface area of the brine zone', p.muted, 12.5)
        );
      },
      steps: [
        {
          title: 'Find Sphere Radius R Using Intersecting Chords',
          explain: 'Half the $40\\text{ in}$ top width is $a = 20\\text{ in}$. The intersecting chords rule $a^2 = h(2R - h)$ solves directly for $R$!',
          latex: String.raw`20^2 = 15(2R - 15) \implies 400 = 30R - 225 \implies R = \frac{625}{30} = 20.833\text{ in}`,
          visual: (p, h) => {
            const cx = 300, cy = 195, R = 128, ySurf = cy + 36;
            const halfW = Math.sqrt(R * R - 36 * 36);
            return h.wrap(
              `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
              `<line x1="${(cx - halfW).toFixed(1)}" y1="${ySurf}" x2="${(cx + halfW).toFixed(1)}" y2="${ySurf}" stroke="${p.accent}" stroke-width="3"/>` +
              `<line x1="${cx}" y1="${ySurf}" x2="${cx}" y2="${cy + R}" stroke="${p.sage}" stroke-width="3"/>` +
              `<line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${ySurf}" stroke="${p.ochre}" stroke-width="2.6" stroke-dasharray="6 4"/>` +
              h.mono(cx - 58, ySurf - 10, '20', p.accent, 14) +
              h.mono(cx + 58, ySurf - 10, '20', p.accent, 14) +
              h.mono(cx + 12, cy + 84, 'h = 15', p.sage, 13, 'start') +
              h.mono(cx + 12, cy - 35, '2R − 15', p.ochre, 13, 'start') +
              h.pill(300, 358, '20² = 15(2R − 15) → R = 20.833 in', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Apply Spherical Zone Surface Area A = 2πRh',
          explain: 'Archimedes\' formula gives the exact curved wetted area in one multiplication: $2\\pi R h$.',
          latex: String.raw`A = 2\pi R h = 2\pi(20.833)(15) = 1,963.46\text{ in}^2`,
          table: {
            caption: 'Brine Zone Area Summary',
            headers: ['Sphere Radius ($R$)', 'Brine Depth ($h$)', 'Zone Area ($2\\pi Rh$)'],
            rows: [['$20.833\\text{ in}$', '$15\\text{ in}$', '$1,963.46\\text{ in}^2$']],
            highlightCol: 2
          }
        }
      ]
    }
  }, 7);
}