// Visual Step-by-Step Walkthroughs — Batch 5 (rs3-11 to rs3-36)
if (window.ProblemWalkthroughs) {
  window.ProblemWalkthroughs.register({
    // ==================== [1] rs3-11: Polar Equation of Circle ====================
    'rs3-11': {
      bare: (p, h) => {
        const ox = 395, oy = 205, s = 72;
        const r = 1.5 * s;
        return h.wrap(
          h.axes(ox, oy, 85, 515, 45, 360, '0°', '90°') +
          `<circle cx="${ox - r}" cy="${oy}" r="${r}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.dot(ox, oy, p.stroke, 5) +
          h.dot(ox - r, oy, p.accent, 6) +
          h.mono(ox - r, oy + 22, 'Center (3/2, π)', p.accent, 12.5) +
          h.mono(ox + 12, oy + 18, 'Pole', p.muted, 12, 'start') +
          h.pill(205, 56, 'Radius a = 3/2', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Locate the Circle on the Negative x-Axis',
          explain: 'Polar angle $\\pi$ ($180^\\circ$) points straight left along the negative x-axis. Since distance to center equals radius ($3/2$), the circle touches the pole $(0, 0)$!',
          latex: String.raw`C = \left(-\frac{3}{2},\; 0\right),\qquad a = \frac{3}{2}`,
          visual: (p, h) => {
            const ox = 395, oy = 205, s = 72;
            const r = 1.5 * s;
            return h.wrap(
              h.axes(ox, oy, 85, 515, 45, 360, '0°', '90°') +
              `<circle cx="${ox - r}" cy="${oy}" r="${r}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
              `<line x1="${ox - 2 * r}" y1="${oy}" x2="${ox}" y2="${oy}" stroke="${p.accent}" stroke-width="3"/>` +
              h.dot(ox, oy, p.stroke, 5) +
              h.dot(ox - r, oy, p.accent, 5.5) +
              h.pill(ox - r, oy - 24, 'Diameter = 2a = 3 (left of pole)', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
            );
          }
        },
        {
          title: 'Apply Polar Circle Formula Through Pole',
          explain: 'A circle of diameter $D = 2a$ centered on the negative x-axis has polar equation $r = -2a\\cos\\theta$. Move everything to one side.',
          latex: String.raw`r = -2\!\left(\frac{3}{2}\right)\cos\theta = -3\cos\theta \implies r + 3\cos\theta = 0`,
          table: {
            caption: '4 Polar Circles Passing Through the Pole',
            headers: ['Center Direction', 'Polar Equation'],
            rows: [
              ['Right ($\\theta = 0$)', '$r = +2a\\cos\\theta$'],
              ['Left ($\\theta = \\pi$)', '$r = -2a\\cos\\theta \\implies r + 3\\cos\\theta = 0$'],
              ['Up ($\\theta = \\pi/2$)', '$r = +2a\\sin\\theta$'],
              ['Down ($\\theta = 3\\pi/2$)', '$r = -2a\\sin\\theta$']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [2] rs3-12: Airplane Landing Distance ====================
    'rs3-12': {
      bare: (p, h) => {
        const sx = t => 100 + t * 48;
        const sy = v => 330 - v * 1.65;
        return h.wrap(
          h.txt(300, 34, 'Airplane Touchdown Speed: v = 144 − 18t', p.stroke, 14.5) +
          h.axes(100, 330, 80, 535, 55, 355, 't (s)', 'v (ft/s)') +
          `<line x1="${sx(0)}" y1="${sy(144)}" x2="${sx(8)}" y2="${sy(0)}" stroke="${p.accent}" stroke-width="3"/>` +
          h.dot(sx(0), sy(144), p.accent, 5.5) +
          h.mono(88, sy(144) + 4, '144', p.stroke, 12.5, 'end') +
          h.dot(sx(8), sy(0), p.sage, 5.5) +
          h.mono(sx(8), 352, 't_stop = ?', p.sage, 12.5)
        );
      },
      steps: [
        {
          title: 'Find Stopping Time (Set v = 0)',
          explain: 'The airplane stops moving when its speed drops to zero.',
          latex: String.raw`144 - 18t = 0 \implies t = \frac{144}{18} = 8\text{ s}`,
          visual: (p, h) => {
            const sx = t => 100 + t * 48;
            const sy = v => 330 - v * 1.65;
            return h.wrap(
              `<polygon points="${sx(0)},${sy(0)} ${sx(0)},${sy(144)} ${sx(8)},${sy(0)}" fill="url(#${h.hidSage})" stroke="none"/>` +
              h.axes(100, 330, 80, 535, 55, 355, 't (s)', 'v (ft/s)') +
              `<line x1="${sx(0)}" y1="${sy(144)}" x2="${sx(8)}" y2="${sy(0)}" stroke="${p.accent}" stroke-width="3"/>` +
              h.dot(sx(8), sy(0), p.sage, 6) +
              h.mono(sx(8), 352, 't = 8 s', p.sage, 13.5) +
              h.mono(88, sy(144) + 4, '144', p.stroke, 12.5, 'end') +
              h.pill(230, 265, 'Triangle Area = Distance', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Area of the Velocity-Time Triangle = Distance',
          explain: 'Distance equals $\\int_0^8 v\\,dt$, which is simply the right-triangle area $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$.',
          latex: String.raw`s = \frac{1}{2}(8\text{ s})(144\text{ ft/s}) = 576\text{ ft}`,
          table: {
            caption: 'Two Equivalent Ways to Find Landing Distance',
            headers: ['Method', 'Calculation', 'Distance'],
            rows: [
              ['Triangle Area', '$\\frac{1}{2}(8)(144)$', '$576\\text{ ft}$'],
              ['Integral', '$\\left[144t - 9t^2\\right]_0^8 = 1152 - 576$', '$576\\text{ ft}$']
            ],
            highlightRow: 0
          }
        }
      ]
    },

    // ==================== [3] rs3-13: Linear Function y-Intercept ====================
    'rs3-13': {
      bare: (p, h) => {
        const sx = x => 180 + x * 82;
        const sy = y => 335 - y * 24;
        return h.wrap(
          h.axes(180, 335, 85, 515, 45, 360, 'x', 'y') +
          h.curve(x => [x, 3 * x + 4], -0.8, 3.3, 20, sx, sy, p.accent, 2.8) +
          h.dot(sx(2), sy(10), p.sage, 6) +
          h.pill(sx(2) + 60, sy(10) - 6, '(2, 10)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 }) +
          h.dot(sx(0), sy(4), p.accent, 6) +
          h.mono(sx(0) - 12, sy(4) + 4, 'b = ?', p.accent, 13.5, 'end') +
          h.pill(420, 295, 'Slope m = 3', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Walk Backwards 2 Units Along Slope m = 3',
          explain: 'Slope $3$ means every $+1$ step in $x$ adds $+3$ to $y$. Going back $2$ units from $x = 2$ to $x = 0$ subtracts $2 \\times 3 = 6$ from $y = 10$.',
          latex: String.raw`f(x) = 3x + b \implies 10 = 3(2) + b \implies b = 10 - 6 = 4`,
          visual: (p, h) => {
            const sx = x => 180 + x * 82;
            const sy = y => 335 - y * 24;
            return h.wrap(
              h.axes(180, 335, 85, 515, 45, 360, 'x', 'y') +
              h.curve(x => [x, 3 * x + 4], -0.8, 3.3, 20, sx, sy, p.stroke, 2.2) +
              `<polyline points="${sx(0)},${sy(4)} ${sx(2)},${sy(4)} ${sx(2)},${sy(10)}" fill="none" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="5 4"/>` +
              h.dot(sx(2), sy(10), p.stroke, 5.5) +
              h.dot(sx(0), sy(4), p.accent, 6.5) +
              h.mono(sx(1), sy(4) + 18, 'run = 2', p.sage, 12.5) +
              h.mono(sx(2) + 12, sy(7), 'rise = 3(2) = 6', p.sage, 12.5, 'start') +
              h.pill(sx(0) - 54, sy(4) - 20, 'b = 4', { fill: p.surface, border: p.accent, color: p.accent })
            );
          }
        }
      ]
    },

    // ==================== [4] rs3-14: Radius of Curvature of 3y = x³ ====================
    'rs3-14': {
      bare: (p, h) => {
        const sx = x => 210 + x * 110;
        const sy = y => 285 - y * 110;
        return h.wrap(
          h.axes(210, 285, 75, 520, 45, 355, 'x', 'y') +
          h.curve(x => [x, (x ** 3) / 3], -1.1, 1.82, 60, sx, sy, p.accent, 2.8) +
          h.dot(sx(1), sy(1 / 3), p.sage, 6) +
          h.pill(sx(1) + 64, sy(1 / 3) + 12, 'P(1, 1/3)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 }) +
          h.pill(165, 62, '3y = x^3  →  y = x^3/3', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
        );
      },
      steps: [
        {
          title: 'Compute First & Second Derivatives at x = 1',
          explain: 'Rewrite as $y = \\frac{1}{3}x^3$. The first derivative gives slope $y\'$, and the second derivative gives bending rate $y\'\'$.',
          latex: String.raw`y' = x^2 = 1,\qquad y'' = 2x = 2`,
          table: {
            caption: 'Derivatives of $y = \\frac{1}{3}x^3$ at $x = 1$',
            headers: ['Derivative', 'Formula', 'At $x = 1$'],
            rows: [
              ['$y\'$', '$x^2$', '$1$'],
              ['$y\'\'$', '$2x$', '$2$']
            ]
          }
        },
        {
          title: 'Plug Into the Radius of Curvature Formula',
          explain: 'Radius of curvature $\\rho$ is the radius of the tightest circle hugging the curve at $P(1, 1/3)$.',
          latex: String.raw`\rho = \frac{\left[1 + (y')^2\right]^{3/2}}{|y''|} = \frac{(1 + 1^2)^{3/2}}{|2|} = \frac{2\sqrt{2}}{2} = \sqrt{2} \approx 1.414`,
          visual: (p, h) => {
            const sx = x => 260 + x * 90;
            const sy = y => 295 - y * 90;
            // Center of curvature at (1, 1/3) with y'=1, y''=2: xc = 1 - 1*(2)/2 = 0, yc = 1/3 + 2/2 = 4/3
            const cx = sx(0), cy = sy(4 / 3), rPx = Math.SQRT2 * 90;
            return h.wrap(
              h.axes(260, 295, 75, 520, 40, 360, 'x', 'y') +
              `<circle cx="${cx}" cy="${cy.toFixed(1)}" r="${rPx.toFixed(1)}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 4"/>` +
              h.curve(x => [x, (x ** 3) / 3], -1.2, 1.9, 60, sx, sy, p.accent, 2.8) +
              `<line x1="${cx}" y1="${cy.toFixed(1)}" x2="${sx(1)}" y2="${sy(1 / 3).toFixed(1)}" stroke="${p.sage}" stroke-width="2.6"/>` +
              h.dot(cx, cy, p.sage, 5) +
              h.dot(sx(1), sy(1 / 3), p.accent, 6) +
              h.pill(425, 115, 'Osculating Circle | ρ = √2 ≈ 1.414', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [5] rs3-15: Differential Change in Distance ====================
    'rs3-15': {
      bare: (p, h) => {
        const sx = x => 115 + x * 195;
        const sy = y => 330 - y * 110;
        return h.wrap(
          h.axes(115, 330, 80, 520, 45, 355, 'x', 'y') +
          h.curve(x => [x, Math.sqrt(3 * x)], 0, 1.9, 60, sx, sy, p.accent, 2.8) +
          `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(1)}" y2="${sy(Math.sqrt(3))}" stroke="${p.sage}" stroke-width="2.4"/>` +
          h.dot(sx(1), sy(Math.sqrt(3)), p.sage, 6) +
          h.mono(sx(1) - 10, sy(Math.sqrt(3)) - 14, 'x = 1', p.sage, 12.5, 'end') +
          h.dot(sx(1.4), sy(Math.sqrt(4.2)), p.accent, 5) +
          h.mono(sx(1.4) + 12, sy(Math.sqrt(4.2)) - 6, 'x + dx (1 → 1.1)', p.accent, 12, 'start') +
          h.pill(425, 295, 'y^2 = 3x', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Write Distance D in Terms of x Alone',
          explain: 'Substitute $y^2 = 3x$ directly into the origin distance formula $D = \\sqrt{x^2 + y^2}$.',
          latex: String.raw`D(x) = \sqrt{x^2 + y^2} = \sqrt{x^2 + 3x}`,
          table: {
            caption: 'Distance at Start ($x = 1$)',
            headers: ['Quantity', 'Value at $x = 1$'],
            rows: [
              ['$x^2 + 3x$', '$1 + 3 = 4$'],
              ['Initial Distance $D(1)$', '$\\sqrt{4} = 2$'],
              ['Small Step $dx$', '$1.1 - 1 = 0.1$']
            ]
          }
        },
        {
          title: 'Take the Differential dD and Substitute',
          explain: 'Differentiate $\\sqrt{u}$ using $\\frac{du}{2\\sqrt{u}}$, then plug in $x = 1$ and $dx = 0.1$.',
          latex: String.raw`dD = \frac{2x + 3}{2\sqrt{x^2 + 3x}}\,dx = \frac{2(1) + 3}{2\sqrt{4}}(0.1) = \frac{5}{4}(0.1) = 0.125`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Linear Differential Approximation', p.stroke, 15) +
            h.box(75, 140, 175, 82, 'dD / dx = 5/4', { sub: '= 1.25 at x = 1', border: p.accent, color: p.accent }) +
            h.mono(278, 186, '×', p.stroke, 22) +
            h.box(306, 140, 96, 82, 'dx = 0.1') +
            h.mono(424, 186, '=', p.sage, 22) +
            h.box(448, 140, 108, 82, '0.125', { border: p.sage, color: p.sage, fill: p.sageSoft, size: 18 })
          )
        }
      ]
    },

    // ==================== [6] rs3-16: Machine Depreciation Rate ====================
    'rs3-16': {
      bare: (p, h) => {
        const sx = t => 100 + t * 34;
        const sy = v => 335 - (v / 22000) * 245;
        const f = t => 100 * t * t - 2800 * t + 20000;
        return h.wrap(
          h.txt(300, 32, 'Machine Value Over Time: V(t)', p.stroke, 15) +
          h.axes(100, 335, 80, 530, 55, 355, 't (yrs)', 'V (P)') +
          h.curve(t => [t, f(t)], 0, 12, 60, sx, sy, p.accent, 2.8) +
          h.dot(sx(5), sy(f(5)), p.sage, 6) +
          h.mono(sx(5), 354, 't = 5 yr', p.sage, 12.5) +
          h.pill(360, 72, 'V(t) = 100t^2 - 2800t + 20000', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      steps: [
        {
          title: 'Differentiate V(t) & Plug In t = 5',
          explain: '"Rate of depreciation" means the instantaneous slope $\\frac{dV}{dt}$. The negative sign shows the value is falling by P1,800/year at year 5.',
          latex: String.raw`V'(t) = 200t - 2800 \implies V'(5) = 200(5) - 2800 = -1,800\text{ pesos/yr}`,
          visual: (p, h) => {
            const sx = t => 100 + t * 34;
            const sy = v => 335 - (v / 22000) * 245;
            const f = t => 100 * t * t - 2800 * t + 20000;
            const v5 = f(5); // 8500
            return h.wrap(
              h.axes(100, 335, 80, 530, 55, 355, 't (yrs)', 'V (P)') +
              h.curve(t => [t, f(t)], 0, 12, 60, sx, sy, p.grid, 2.2) +
              h.curve(t => [t, v5 - 1800 * (t - 5)], 2, 8.5, 20, sx, sy, p.accent, 3) +
              h.dot(sx(5), sy(v5), p.sage, 6.5) +
              h.pill(385, 160, 'Tangent Slope at t = 5 | −1,800 pesos/yr', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [7] rs3-17: Side c from Triangle Median ====================
    'rs3-17': {
      bare: (p, h) => {
        const A = [110, 315], B = [490, 315], C = [260, 95], M = [300, 315];
        return h.wrap(
          `<polygon points="${A} ${B} ${C}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
          `<line x1="${C[0]}" y1="${C[1]}" x2="${M[0]}" y2="${M[1]}" stroke="${p.sage}" stroke-width="2.8" stroke-dasharray="7 4"/>` +
          h.dot(M[0], M[1], p.sage, 5.5) +
          h.mono(168, 195, 'b = 14', p.stroke, 14, 'end') +
          h.mono(392, 195, 'a = 10', p.stroke, 14, 'start') +
          h.mono(302, 224, 'm_c = 8.185', p.sage, 13, 'start') +
          h.mono(300, 344, 'c = ?', p.accent, 15)
        );
      },
      steps: [
        {
          title: 'Use Apollonius\' Median Formula',
          explain: 'Every triangle median $m_c$ connects to all three sides via $m_c = \\frac{1}{2}\\sqrt{2a^2 + 2b^2 - c^2}$. Square both sides to clear the radical.',
          latex: String.raw`4m_c^2 = 2a^2 + 2b^2 - c^2 \implies c^2 = 2(10^2) + 2(14^2) - 4(8.185)^2`,
          table: {
            caption: 'Plugging Into $c^2 = 2a^2 + 2b^2 - 4m_c^2$',
            headers: ['Term', 'Value'],
            rows: [
              ['$2a^2 = 2(10^2)$', '$200$'],
              ['$2b^2 = 2(14^2)$', '$392$'],
              ['$-4m_c^2 = -4(8.185)^2$', '$-268$'],
              ['$c^2$', '$200 + 392 - 268 = 324$']
            ],
            highlightRow: 3
          }
        },
        {
          title: 'Take the Square Root',
          explain: 'Take $\\sqrt{324}$ to find side $c$.',
          latex: String.raw`c = \sqrt{324} = 18\text{ units}`,
          visual: (p, h) => {
            const A = [110, 315], B = [490, 315], C = [260, 95], M = [300, 315];
            return h.wrap(
              `<polygon points="${A} ${B} ${C}" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2" stroke-linejoin="round"/>` +
              `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${p.sage}" stroke-width="3.6"/>` +
              `<line x1="${C[0]}" y1="${C[1]}" x2="${M[0]}" y2="${M[1]}" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
              h.mono(205, 338, '9', p.sage, 13.5) +
              h.mono(395, 338, '9', p.sage, 13.5) +
              h.pill(300, 368, 'Side c = 9 + 9 = 18 units', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [8] rs3-18: Rate of Change of Sphere Volume ====================
    'rs3-18': {
      bare: (p, h) => h.wrap(
        `<circle cx="300" cy="200" r="122" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<ellipse cx="300" cy="200" rx="122" ry="34" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
        `<line x1="300" y1="200" x2="422" y2="200" stroke="${p.accent}" stroke-width="3"/>` +
        h.dot(300, 200, p.accent, 5) +
        h.mono(362, 188, 'r = 6', p.accent, 15) +
        h.pill(300, 358, 'Find dV / dr when r = 6', { fill: p.surface, border: p.stroke })
      ),
      steps: [
        {
          title: 'Differentiate V = (4/3)πr³ (Equals Surface Area!)',
          explain: 'Adding a paper-thin outer shell to a sphere increases volume by $\\text{Surface Area} \\times dr$, so $\\frac{dV}{dr} = 4\\pi r^2$!',
          latex: String.raw`\frac{dV}{dr} = \frac{d}{dr}\left(\frac{4}{3}\pi r^3\right) = 4\pi r^2 = 4\pi(6^2) = 144\pi`,
          visual: (p, h) => h.wrap(
            `<circle cx="300" cy="195" r="130" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
            `<circle cx="300" cy="195" r="112" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.2"/>` +
            `<line x1="300" y1="195" x2="412" y2="195" stroke="${p.accent}" stroke-width="2.6"/>` +
            h.dot(300, 195, p.accent, 4.5) +
            h.mono(356, 183, 'r = 6', p.accent, 14) +
            h.pill(300, 356, 'Outer shell area = 4π(6²) = 144π', { fill: p.surface, border: p.sage, color: p.sage })
          )
        }
      ]
    },

    // ==================== [9] rs3-19: Ellipse Diameter of Slope 1 ====================
    'rs3-19': {
      bare: (p, h) => {
        const sx = x => 360 + x * 82;
        const sy = y => 260 - y * 82;
        const cx = sx(-1), cy = sy(1);
        const rx = 2 * 82, ry = (2 / Math.sqrt(3)) * 82;
        return h.wrap(
          h.axes(360, 260, 75, 525, 45, 355, 'x', 'y') +
          `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          `<line x1="${sx(-2)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(2)}" stroke="${p.sage}" stroke-width="2.8" stroke-dasharray="6 4"/>` +
          h.pill(300, 40, 'x^2 + 3y^2 + 2x - 6y = 0  (diameter slope m = 1)', { fill: p.surface, border: p.stroke, size: 11.5 })
        );
      },
      steps: [
        {
          title: 'Complete the Square to Find the Center',
          explain: 'Every diameter of an ellipse passes straight through its **center**. Complete the square for $x$ and $y$.',
          latex: String.raw`(x^2 + 2x + 1) + 3(y^2 - 2y + 1) = 1 + 3 \implies (x + 1)^2 + 3(y - 1)^2 = 4`,
          table: {
            caption: 'Shifted Coordinates Around Center $(-1, 1)$',
            headers: ['Property', 'Expression'],
            rows: [
              ['Ellipse Center', '$(-1, 1)$'],
              ['Diameter (slope $1$)', '$y - 1 = 1(x + 1)$'],
              ['Let $u = x + 1$', 'Then $y - 1 = u$ as well!']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Intersect Diameter With Ellipse & Find Length',
          explain: 'Substitute $x + 1 = u$ and $y - 1 = u$ into the ellipse: $4u^2 = 4 \\implies u = \\pm 1$. That puts the two endpoints at $(-2, 0)$ and $(0, 2)$.',
          latex: String.raw`u^2 + 3u^2 = 4 \implies u = \pm 1 \implies L = \sqrt{2^2 + 2^2} = \sqrt{8} \approx 2.83`,
          visual: (p, h) => {
            const sx = x => 360 + x * 82;
            const sy = y => 260 - y * 82;
            const cx = sx(-1), cy = sy(1);
            const rx = 2 * 82, ry = (2 / Math.sqrt(3)) * 82;
            return h.wrap(
              h.axes(360, 260, 75, 525, 45, 355, 'x', 'y') +
              `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${p.well}" stroke="${p.grid}" stroke-width="2"/>` +
              `<line x1="${sx(-2)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(2)}" stroke="${p.sage}" stroke-width="3.4"/>` +
              h.dot(sx(-2), sy(0), p.accent, 6) + h.mono(sx(-2), sy(0) + 20, '(-2, 0)', p.accent, 12) +
              h.dot(sx(0), sy(2), p.accent, 6) + h.mono(sx(0) + 12, sy(2) - 4, '(0, 2)', p.accent, 12, 'start') +
              h.dot(cx, cy, p.stroke, 4.5) +
              h.pill(440, 325, 'Length = √8 = 2.83', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [10] rs3-20: Radius of Curvature of y = sin x ====================
    'rs3-20': {
      bare: (p, h) => {
        const sx = x => 90 + (x / Math.PI) * 420;
        const sy = y => 285 - y * 155;
        return h.wrap(
          h.axes(90, 285, 70, 530, 55, 345, 'x', 'y') +
          h.curve(x => [x, Math.sin(x)], 0, Math.PI, 70, sx, sy, p.accent, 2.8) +
          h.dot(sx(Math.PI / 2), sy(1), p.sage, 6) +
          h.pill(sx(Math.PI / 2), sy(1) - 24, 'Peak (π/2, 1)', { fill: p.surface, border: p.sage, color: p.sage, size: 12 }) +
          h.mono(sx(Math.PI / 2), 308, 'π/2', p.muted, 12.5)
        );
      },
      steps: [
        {
          title: 'Evaluate y\' and y\'\' at the Peak (x = π/2)',
          explain: 'At the top peak of a sine wave, the tangent is completely flat ($y\' = 0$) and the downward bending is $y\'\' = -1$.',
          latex: String.raw`y' = \cos\frac{\pi}{2} = 0,\qquad y'' = -\sin\frac{\pi}{2} = -1`,
          visual: (p, h) => {
            const sx = x => 90 + (x / Math.PI) * 420;
            const sy = y => 285 - y * 155;
            const cx = sx(Math.PI / 2), cy = sy(0);
            return h.wrap(
              h.axes(90, 285, 70, 530, 55, 345, 'x', 'y') +
              `<circle cx="${cx}" cy="${cy}" r="155" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 4"/>` +
              h.curve(x => [x, Math.sin(x)], 0, Math.PI, 70, sx, sy, p.accent, 2.8) +
              `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${sy(1)}" stroke="${p.sage}" stroke-width="3"/>` +
              h.dot(cx, sy(1), p.accent, 6) +
              h.dot(cx, cy, p.sage, 5) +
              h.pill(cx + 84, 210, 'ρ = 1 (Unit Circle!)', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        },
        {
          title: 'Compute Radius of Curvature ρ',
          explain: 'Plug $y\' = 0$ and $y\'\' = -1$ into the curvature formula.',
          latex: String.raw`\rho = \frac{(1 + 0^2)^{3/2}}{|-1|} = \frac{1}{1} = 1`,
          table: {
            caption: 'Curvature Substitution',
            headers: ['$y\'$', '$y\'\'$', 'Radius $\\rho$'],
            rows: [['$0$', '$-1$', '$\\frac{(1 + 0)^{3/2}}{|-1|} = 1$']],
            highlightCol: 2
          }
        }
      ]
    },

    // ==================== [11] rs3-21: nth Term of 5, 0, -5, -10 ====================
    'rs3-21': {
      bare: (p, h) => h.wrap(
        h.txt(300, 52, 'Number Sequence Pattern', p.stroke, 15) +
        h.box(72, 130, 96, 66, '5', { sub: 'n = 1' }) +
        h.box(192, 130, 96, 66, '0', { sub: 'n = 2' }) +
        h.box(312, 130, 96, 66, '−5', { sub: 'n = 3' }) +
        h.box(432, 130, 96, 66, '−10', { sub: 'n = 4' }) +
        h.mono(300, 265, 'Find formula for the n-th term a_n', p.muted, 13)
      ),
      steps: [
        {
          title: 'Spot the Constant Step (d = −5)',
          explain: 'Every step drops by **5**, so this is an arithmetic progression with $a_1 = 5$ and $d = -5$.',
          latex: String.raw`a_n = a_1 + (n - 1)d = 5 + (n - 1)(-5) = 10 - 5n`,
          table: {
            caption: 'Check $a_n = 10 - 5n$ Against Every Term',
            headers: ['$n$', '1', '2', '3', '4'],
            rows: [['$10 - 5n$', '5', '0', '−5', '−10']]
          }
        }
      ]
    },

    // ==================== [12] rs3-22: √(-8) × √(-10) ====================
    'rs3-22': {
      bare: (p, h) => h.wrap(
        h.txt(300, 58, 'Product of Two Imaginary Radicals', p.stroke, 15) +
        h.box(135, 135, 330, 90, '√(−8)  ×  √(−10)', { sub: 'Classic sign-trap question!', border: p.accent, color: p.accent, size: 20 })
      ),
      steps: [
        {
          title: 'Pull Out i = √(−1) BEFORE Multiplying!',
          explain: 'Never combine two negative numbers under one square root! Rewrite each radical using $i$ first, then use $i^2 = -1$.',
          latex: String.raw`\sqrt{-8}\cdot\sqrt{-10} = (i\sqrt{8})(i\sqrt{10}) = i^2\sqrt{80} = -\sqrt{80}`,
          table: {
            caption: 'Right Way vs. Common Trap',
            headers: ['Method', 'Steps', 'Result'],
            rows: [
              ['Correct (factor $i$ first)', '$(i\\sqrt{8})(i\\sqrt{10}) = i^2\\sqrt{80}$', '$-\\sqrt{80}$ ✓'],
              ['Trap (multiply inside)', '$\\sqrt{(-8)(-10)}$', '$+\\sqrt{80}$ ✗']
            ],
            highlightRow: 0
          }
        }
      ]
    },

    // ==================== [13] rs3-23: Particle Average Velocity ====================
    'rs3-23': {
      bare: (p, h) => {
        const sx = t => 100 + t * 100;
        const sy = x => 335 - (x / 230) * 240;
        const f = t => 24 * t * t - 3 * t ** 3 + 10;
        return h.wrap(
          h.txt(300, 32, 'Particle Position Curve: x(t)', p.stroke, 15) +
          h.axes(100, 335, 80, 530, 55, 355, 't (s)', 'x (in)') +
          h.curve(t => [t, f(t)], 0, 4, 60, sx, sy, p.accent, 2.8) +
          h.dot(sx(0), sy(10), p.stroke, 5) +
          h.dot(sx(4), sy(202), p.accent, 6) +
          h.mono(sx(4), 354, 't = 4 s', p.stroke, 12.5) +
          h.pill(275, 72, 'x(t) = 24t^2 - 3t^3 + 10', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
        );
      },
      steps: [
        {
          title: 'Compute Position at t = 0 and t = 4',
          explain: 'Average velocity over $[0, 4]$ uses total displacement $x(4) - x(0)$ divided by $4\\text{ s}$ (no derivative needed!).',
          latex: String.raw`x(0) = 10\text{ in},\qquad x(4) = 24(16) - 3(64) + 10 = 202\text{ in}`,
          table: {
            caption: 'Start & End Positions',
            headers: ['Time', 'Calculation', 'Position $x$'],
            rows: [
              ['$t = 0\\text{ s}$', '$0 - 0 + 10$', '$10\\text{ in}$'],
              ['$t = 4\\text{ s}$', '$384 - 192 + 10$', '$202\\text{ in}$'],
              ['Displacement $\\Delta x$', '$202 - 10$', '$192\\text{ in}$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Divide Displacement by 4 Seconds',
          explain: 'Slope of the straight secant line connecting $t = 0$ to $t = 4$ gives the average velocity.',
          latex: String.raw`v_{\text{avg}} = \frac{202 - 10}{4 - 0} = \frac{192}{4} = 48\text{ in/sec}`,
          visual: (p, h) => {
            const sx = t => 100 + t * 100;
            const sy = x => 335 - (x / 230) * 240;
            const f = t => 24 * t * t - 3 * t ** 3 + 10;
            return h.wrap(
              h.axes(100, 335, 80, 530, 55, 355, 't (s)', 'x (in)') +
              h.curve(t => [t, f(t)], 0, 4, 60, sx, sy, p.grid, 2.2) +
              `<line x1="${sx(0)}" y1="${sy(10)}" x2="${sx(4)}" y2="${sy(202)}" stroke="${p.sage}" stroke-width="3"/>` +
              h.dot(sx(0), sy(10), p.sage, 5.5) +
              h.dot(sx(4), sy(202), p.sage, 5.5) +
              h.pill(275, 165, 'Average Velocity = 192 / 4 = 48 in/s', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [14] rs3-24: (1 + i)¹¹ ====================
    'rs3-24': {
      bare: (p, h) => {
        const ox = 250, oy = 270, s = 90;
        return h.wrap(
          h.txt(300, 36, 'Base Complex Number: 1 + i', p.stroke, 15) +
          h.axes(ox, oy, 110, 490, 65, 340, 'Re', 'Im') +
          h.arrow(ox, oy, ox + s, oy - s, 'a', 3) +
          h.dot(ox + s, oy - s, p.accent, 6) +
          h.mono(ox + s + 12, oy - s - 4, '1 + i (r = √2, 45°)', p.accent, 13, 'start') +
          h.pill(300, 358, 'Raise (1 + i) to the 11th power', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Fast Power Trick: Square (1 + i) First',
          explain: 'Notice $(1 + i)^2 = 1 + 2i + i^2 = 2i$—the real part cancels! Split power $11$ into $[(1+i)^2]^5 \\cdot (1+i)$.',
          latex: String.raw`(1 + i)^2 = 2i \implies (1 + i)^{10} = (2i)^5 = 32\,i^5 = 32i`,
          table: {
            caption: 'Powers of $(1 + i)$ Shortcut',
            headers: ['Power', 'Simplified Value'],
            rows: [
              ['$(1 + i)^2$', '$2i$'],
              ['$(1 + i)^{10} = (2i)^5$', '$32i$ (since $i^4 = 1$)'],
              ['$(1 + i)^{11} = 32i(1 + i)$', '$32i + 32i^2 = -32 + 32i$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Verify on the Complex Plane (11 × 45° = 495° → 135°)',
          explain: 'Every multiplication rotates $45^\\circ$ counterclockwise; $11$ steps land at $135^\\circ$ (Quadrant II: negative real, positive imaginary).',
          latex: String.raw`(1 + i)^{11} = 32i(1 + i) = -32 + 32i`,
          visual: (p, h) => {
            const ox = 300, oy = 245, s = 95;
            return h.wrap(
              h.axes(ox, oy, 110, 490, 55, 345, 'Re', 'Im') +
              h.arrow(ox, oy, ox - s, oy - s, 's', 3.4) +
              h.dot(ox - s, oy - s, p.sage, 6.5) +
              `<path d="M ${ox + 50},${oy} A 50,50 0 0 0 ${(ox - 35.4).toFixed(1)},${(oy - 35.4).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="2.2"/>` +
              h.mono(ox + 10, oy - 58, '135°', p.accent, 13) +
              h.pill(ox - s - 20, oy - s - 24, '−32 + 32i', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [15] rs3-25: Constant of Integration C ====================
    'rs3-25': {
      bare: (p, h) => {
        const sx = x => 260 + x * 48;
        const sy = y => 265 - y * 14;
        return h.wrap(
          h.txt(300, 32, 'Family of Curves: f(x) = x² + 4x + C', p.stroke, 14.5) +
          h.axes(260, 265, 80, 520, 50, 355, 'x', 'y') +
          h.curve(x => [x, x * x + 4 * x + 2], -4.5, 2.2, 50, sx, sy, p.grid, 1.8, true) +
          h.curve(x => [x, x * x + 4 * x - 4], -4.8, 2.4, 50, sx, sy, p.accent, 2.6) +
          h.curve(x => [x, x * x + 4 * x - 10], -4.8, 2.6, 50, sx, sy, p.grid, 1.8, true) +
          h.dot(sx(2), sy(8), p.sage, 6.5) +
          h.pill(sx(2) + 56, sy(8) - 8, 'Must pass (2, 8)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      steps: [
        {
          title: 'Plug In x = 2 and f(2) = 8',
          explain: 'The boundary condition pins down the exact vertical shift $C$ that forces the parabola through $(2, 8)$.',
          latex: String.raw`8 = (2)^2 + 4(2) + C \implies 8 = 12 + C \implies C = -4`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'Vertical Shift C', p.stroke, 15) +
            h.box(75, 140, 175, 80, 'At x = 2', { sub: 'x² + 4x = 12' }) +
            h.arrow(260, 180, 335, 180, 'a', 2.4) +
            h.mono(298, 162, 'Shift to 8', p.accent, 11.5) +
            h.box(345, 140, 185, 80, 'C = −4', { sub: '8 − 12 = −4', border: p.sage, color: p.sage, fill: p.sageSoft, size: 20 })
          )
        }
      ]
    },

    // ==================== [16] rs3-26: Compound Integer Inequality ====================
    'rs3-26': {
      bare: (p, h) => h.wrap(
        h.txt(300, 62, 'Compound Strict Inequality', p.stroke, 15) +
        h.box(140, 135, 320, 88, '3  <  2n − 6  <  14', { sub: 'Find all integers n that fit strictly inside', border: p.accent, color: p.accent, size: 19 })
      ),
      steps: [
        {
          title: 'Isolate n (Add 6, Then Divide by 2)',
          explain: 'Apply the same operation to all three parts of the inequality simultaneously.',
          latex: String.raw`3 + 6 < 2n < 14 + 6 \implies 9 < 2n < 20 \implies 4.5 < n < 10`,
          table: {
            caption: 'Step-by-Step Isolation',
            headers: ['Action', 'Inequality'],
            rows: [
              ['Start', '$3 < 2n - 6 < 14$'],
              ['Add $6$ to all 3 parts', '$9 < 2n < 20$'],
              ['Divide all 3 parts by $2$', '$4.5 < n < 10$']
            ],
            highlightRow: 2
          }
        },
        {
          title: 'Read All Integers Strictly Between 4.5 and 10',
          explain: 'Strict $<$ excludes $10$ (open circle). The integers strictly inside are $5, 6, 7, 8, 9$.',
          latex: String.raw`n \in \{5,\; 6,\; 7,\; 8,\; 9\}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Open Interval (4.5, 10) on Number Line', p.stroke, 15) +
            h.numberLine(
              [
                { frac: 0.08, label: '4' },
                { frac: 0.16, label: '4.5', dot: true, open: true },
                { frac: 0.24, label: '5', dot: true, highlight: true },
                { frac: 0.39, label: '6', dot: true, highlight: true },
                { frac: 0.54, label: '7', dot: true, highlight: true },
                { frac: 0.69, label: '8', dot: true, highlight: true },
                { frac: 0.84, label: '9', dot: true, highlight: true },
                { frac: 0.96, label: '10', dot: true, open: true }
              ],
              { y: 215, spans: [{ from: 0.16, to: 0.96, color: p.sage, label: 'Integers: 5, 6, 7, 8, 9' }] }
            )
          )
        }
      ]
    },

    // ==================== [17] rs3-27: Line from Intercepts ====================
    'rs3-27': {
      bare: (p, h) => {
        const ox = 155, oy = 310, s = 380;
        const ax = ox + 0.4 * s, by = oy - 0.5 * s;
        return h.wrap(
          h.axes(ox, oy, 95, 515, 55, 350, 'x', 'y') +
          `<line x1="${ox - 45}" y1="${by - 56}" x2="${ax + 70}" y2="${oy + 88}" stroke="${p.accent}" stroke-width="2.8"/>` +
          h.dot(ax, oy, p.sage, 6) + h.mono(ax, oy + 24, 'a = 2/5', p.sage, 13.5) +
          h.dot(ox, by, p.sage, 6) + h.mono(ox - 12, by + 4, 'b = 1/2', p.sage, 13.5, 'end')
        );
      },
      steps: [
        {
          title: 'Plug Into the Intercept Form x/a + y/b = 1',
          explain: 'Dividing by a fraction flips and multiplies it: $\\frac{x}{2/5} = \\frac{5}{2}x$ and $\\frac{y}{1/2} = 2y$. Then multiply by $2$ to clear fractions.',
          latex: String.raw`\frac{x}{2/5} + \frac{y}{1/2} = 1 \implies \frac{5}{2}x + 2y = 1 \implies 5x + 4y = 2`,
          table: {
            caption: 'Quick Verification Check',
            headers: ['Check', 'Plug Into $5x + 4y = 2$', 'Matches?'],
            rows: [
              ['x-intercept ($y=0$)', '$5x = 2 \\implies x = 2/5$', 'Yes ✓'],
              ['y-intercept ($x=0$)', '$4y = 2 \\implies y = 1/2$', 'Yes ✓']
            ]
          }
        }
      ]
    },

    // ==================== [18] rs3-28: De Moivre (cos 15° + i sin 15°)² ====================
    'rs3-28': {
      bare: (p, h) => {
        const ox = 180, oy = 305, R = 180;
        const a15 = 15 * Math.PI / 180;
        return h.wrap(
          h.axes(ox, oy, 110, 500, 65, 345, 'Re', 'Im') +
          `<path d="M ${ox + R},${oy} A ${R},${R} 0 0 0 ${ox},${oy - R}" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
          h.arrow(ox, oy, (ox + R * Math.cos(a15)).toFixed(1), (oy - R * Math.sin(a15)).toFixed(1), 'a', 3) +
          h.mono(ox + 115, oy - 12, '15°', p.accent, 13.5) +
          h.pill(360, 105, 'Square (cos 15° + i sin 15°)', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Double the Angle (De Moivre\'s Theorem)',
          explain: 'Squaring a unit complex number simply **doubles its angle** from $15^\\circ$ to $30^\\circ$ while keeping radius $r = 1$.',
          latex: String.raw`(\cos 15^\circ + i\sin 15^\circ)^2 = \cos 30^\circ + i\sin 30^\circ = \frac{\sqrt{3}}{2} + \frac{1}{2}i`,
          visual: (p, h) => {
            const ox = 180, oy = 305, R = 180;
            const a15 = 15 * Math.PI / 180, a30 = 30 * Math.PI / 180;
            const x30 = ox + R * Math.cos(a30), y30 = oy - R * Math.sin(a30);
            return h.wrap(
              h.axes(ox, oy, 110, 500, 65, 345, 'Re', 'Im') +
              `<path d="M ${ox + R},${oy} A ${R},${R} 0 0 0 ${ox},${oy - R}" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
              h.arrow(ox, oy, (ox + R * Math.cos(a15)).toFixed(1), (oy - R * Math.sin(a15)).toFixed(1), 'k', 2, true) +
              h.arrow(ox, oy, x30.toFixed(1), y30.toFixed(1), 's', 3.4) +
              h.dot(x30, y30, p.sage, 6) +
              h.pill(x30 + 78, y30 - 18, '30°: (√3/2) + (1/2)i', { fill: p.surface, border: p.sage, color: p.sage, size: 12 })
            );
          }
        }
      ]
    },

    // ==================== [19] rs3-29: Limit of (-1)ⁿ · 3⁻ⁿ ====================
    'rs3-29': {
      bare: (p, h) => {
        const sx = n => 105 + n * 75;
        const sy = y => 210 - y * 240;
        let pts = '';
        for (let n = 1; n <= 5; n++) {
          const val = ((-1) ** n) / (3 ** n);
          pts += `<line x1="${sx(n)}" y1="${sy(0)}" x2="${sx(n)}" y2="${sy(val).toFixed(1)}" stroke="${p.accent}" stroke-width="2.2"/>` +
            h.dot(sx(n), sy(val), p.accent, 5) +
            h.mono(sx(n), 232, `n=${n}`, p.muted, 11.5);
        }
        return h.wrap(
          h.txt(300, 36, 'Terms of a_n = (−1)ⁿ · 3⁻ⁿ', p.stroke, 15) +
          h.axes(105, 210, 80, 530, 55, 355, 'n', 'a_n') +
          pts
        );
      },
      steps: [
        {
          title: 'Rewrite as a Shrinking Geometric Sequence',
          explain: 'Combine both $n$-th powers into $(-\\frac{1}{3})^n$. Each step divides the size by $3$ while alternating signs, squeezing directly to $0$.',
          latex: String.raw`\lim_{n\to\infty}(-1)^n 3^{-n} = \lim_{n\to\infty}\left(-\frac{1}{3}\right)^n = 0`,
          table: {
            caption: 'First 5 Terms Converging to $0$',
            headers: ['$n$', '1', '2', '3', '4', '$\\infty$'],
            rows: [['$(-1/3)^n$', '$-0.333$', '$+0.111$', '$-0.037$', '$+0.012$', '$0$']],
            highlightCol: 5
          }
        }
      ]
    },

    // ==================== [20] rs3-30: Rational Limit at Infinity ====================
    'rs3-30': {
      bare: (p, h) => {
        const sx = x => 95 + (x / 10) * 425;
        const sy = y => 315 - y * 220;
        return h.wrap(
          h.txt(300, 34, 'End Behavior as x → ∞', p.stroke, 15) +
          h.axes(95, 315, 75, 530, 55, 350, 'x', 'y') +
          h.curve(x => [x, (x ** 3 - 2 * x + 5) / (2 * x ** 3 - 7)], 2.1, 10, 60, sx, sy, p.accent, 2.8) +
          h.pill(355, 86, 'y = (x^3 - 2x + 5) / (2x^3 - 7)', { fill: p.surface, border: p.accent, color: p.accent, size: 12 })
        );
      },
      steps: [
        {
          title: 'Compare the Highest Powers (x³ vs. 2x³)',
          explain: 'Divide top and bottom by $x^3$. As $x \\to \\infty$, every fraction with $x$ in the denominator vanishes to $0$, leaving the ratio of leading coefficients!',
          latex: String.raw`\lim_{x\to\infty}\frac{1 - \frac{2}{x^2} + \frac{5}{x^3}}{2 - \frac{7}{x^3}} = \frac{1 - 0 + 0}{2 - 0} = \frac{1}{2}`,
          visual: (p, h) => {
            const sx = x => 95 + (x / 10) * 425;
            const sy = y => 315 - y * 220;
            return h.wrap(
              h.axes(95, 315, 75, 530, 55, 350, 'x', 'y') +
              `<line x1="95" y1="${sy(0.5)}" x2="520" y2="${sy(0.5)}" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="7 5"/>` +
              h.curve(x => [x, (x ** 3 - 2 * x + 5) / (2 * x ** 3 - 7)], 2.1, 10, 60, sx, sy, p.accent, 2.6) +
              h.pill(360, sy(0.5) - 24, 'Horizontal Asymptote: y = 1/2', { fill: p.surface, border: p.sage, color: p.sage })
            );
          }
        }
      ]
    },

    // ==================== [21] rs3-31: Centroid ȳ Between y = x³ and y = 7x − 6 ====================
    'rs3-31': {
      bare: (p, h) => {
        const sx = x => 115 + x * 165;
        const sy = y => 340 - y * 34;
        return h.wrap(
          h.axes(115, 340, 80, 525, 40, 360, 'x', 'y') +
          h.curve(x => [x, x ** 3], 0, 2.08, 50, sx, sy, p.accent, 2.6) +
          h.curve(x => [x, 7 * x - 6], 0.85, 2.08, 25, sx, sy, p.sage, 2.6) +
          h.mono(255, 195, 'y = 7x − 6', p.sage, 12.5, 'end') +
          h.mono(400, 250, 'y = x^3', p.accent, 12.5, 'start')
        );
      },
      steps: [
        {
          title: 'Find First-Quadrant Intersections',
          explain: 'Set $x^3 = 7x - 6 \\implies (x-1)(x-2)(x+3) = 0$. In Quadrant I, the curves enclose a thin lens from $x = 1$ to $x = 2$, with the line $7x - 6$ on top.',
          latex: String.raw`x = 1\;\text{at }(1, 1),\qquad x = 2\;\text{at }(2, 8)`,
          visual: (p, h) => {
            const sx = x => 115 + x * 165;
            const sy = y => 340 - y * 34;
            return h.wrap(
              h.shadedArea(x => [x, 7 * x - 6], x => [x, x ** 3], 1, 2, 40, sx, sy, `url(#${h.hid})`) +
              h.axes(115, 340, 80, 525, 40, 360, 'x', 'y') +
              h.curve(x => [x, x ** 3], 0.8, 2.08, 45, sx, sy, p.accent, 2.5) +
              h.curve(x => [x, 7 * x - 6], 0.85, 2.08, 25, sx, sy, p.sage, 2.5) +
              h.dot(sx(1), sy(1), p.stroke, 5.5) + h.mono(sx(1) - 10, sy(1) + 4, '(1, 1)', p.stroke, 12, 'end') +
              h.dot(sx(2), sy(8), p.stroke, 5.5) + h.mono(sx(2) + 10, sy(8) + 4, '(2, 8)', p.stroke, 12, 'start')
            );
          }
        },
        {
          title: 'Compute Area A and Moment M_x',
          explain: 'Integrate $(y_{\\text{top}} - y_{\\text{bot}})$ for area $A$ and $\\frac{1}{2}(y_{\\text{top}}^2 - y_{\\text{bot}}^2)$ for $M_x$.',
          latex: String.raw`A = \int_1^2 (7x - 6 - x^3)\,dx = \frac{3}{4},\qquad M_x = \frac{1}{2}\int_1^2 \left[(7x-6)^2 - x^6\right]dx = \frac{65}{21}`,
          table: {
            caption: 'Definite Integrals on $[1, 2]$',
            headers: ['Quantity', 'Exact Fraction', 'Decimal'],
            rows: [
              ['Area ($A$)', '$3/4$', '$0.7500$'],
              ['Moment ($M_x$)', '$65/21$', '$3.0952$'],
              ['Centroid ($\\bar{y} = M_x / A$)', '$260/63$', '$4.127$']
            ],
            highlightRow: 2
          }
        }
      ]
    },

    // ==================== [22] rs3-33: Convert 2 Radians to Degrees ====================
    'rs3-33': {
      bare: (p, h) => {
        const cx = 300, cy = 235, R = 122;
        const ex = cx + R * Math.cos(2), ey = cy - R * Math.sin(2);
        return h.wrap(
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
          `<path d="M ${cx},${cy} L ${cx + R},${cy} A ${R},${R} 0 0 0 ${ex.toFixed(1)},${ey.toFixed(1)} Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.5"/>` +
          h.mono(cx + 22, cy - 42, 'θ = 2 rad', p.accent, 14) +
          h.mono(cx + 62, cy + 20, 'r', p.stroke, 14) +
          h.pill(300, 62, 'Arc length = 2r  →  How many degrees?', { fill: p.surface, border: p.stroke })
        );
      },
      steps: [
        {
          title: 'Multiply Radians by 180° / π',
          explain: 'Since $\\pi\\text{ rad} = 180^\\circ$ ($1\\text{ rad} \\approx 57.296^\\circ$), multiply $2$ by $\\frac{180^\\circ}{\\pi}$.',
          latex: String.raw`2\text{ rad} \times \frac{180^\circ}{\pi\text{ rad}} = \frac{360^\circ}{\pi} = 114.59^\circ`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Radian-to-Degree Conversion', p.stroke, 15) +
            h.box(75, 145, 165, 80, '2 rad') +
            h.arrow(250, 185, 345, 185, 's', 2.4) +
            h.mono(298, 168, '× 180° / π', p.sage, 12) +
            h.box(355, 145, 175, 80, '114.59°', { sub: '≈ 2 × 57.296°', border: p.sage, color: p.sage, fill: p.sageSoft, size: 19 })
          )
        }
      ]
    },

    // ==================== [23] rs3-34: Convert 4600 Mils to Degrees ====================
    'rs3-34': {
      bare: (p, h) => {
        const cx = 300, cy = 205, R = 122;
        const a = (258.75 * Math.PI) / 180;
        const ex = cx + R * Math.cos(a), ey = cy - R * Math.sin(a);
        return h.wrap(
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.grid}" stroke-width="1.8"/>` +
          `<path d="M ${cx},${cy} L ${cx + R},${cy} A ${R},${R} 0 1 0 ${ex.toFixed(1)},${ey.toFixed(1)} Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.5"/>` +
          h.pill(300, 44, '4,600 mils out of 6,400 full-circle mils', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      steps: [
        {
          title: 'Use Full-Circle Conversion: 6400 mils = 360°',
          explain: 'Angular mils divide a full $360^\\circ$ circle into $6,400$ equal parts (so $1600\\text{ mils} = 90^\\circ$).',
          latex: String.raw`4600\text{ mils} \times \frac{360^\circ}{6400\text{ mils}} = 258.75^\circ \approx 259^\circ`,
          table: {
            caption: 'Common Angle Units (1 Full Revolution)',
            headers: ['Unit', 'Full Circle', 'Value Here'],
            rows: [
              ['Mils', '$6,400\\text{ mils}$', '$4,600\\text{ mils}$'],
              ['Degrees', '$360^\\circ$', '$258.75^\\circ \\approx 259^\\circ$']
            ],
            highlightRow: 1
          }
        }
      ]
    },

    // ==================== [24] rs3-35: Gas Specific Weight from Slugs/ft³ ====================
    'rs3-35': {
      bare: (p, h) => h.wrap(
        h.txt(300, 54, 'Fluid Density → Specific Weight (SI)', p.stroke, 15) +
        h.box(70, 145, 195, 82, 'ρ = 0.006', { sub: 'slug / ft³', border: p.accent, color: p.accent }) +
        h.arrow(275, 186, 335, 186, 'k', 2.4) +
        h.box(345, 145, 185, 82, 'γ = ? N/m³', { sub: 'Specific Weight', border: p.sage, color: p.sage })
      ),
      steps: [
        {
          title: 'Multiply Density by Gravity (γ = ρg)',
          explain: 'In English units, $1\\text{ slug}\\cdot\\text{ft/s}^2 = 1\\text{ lbf}$ cleanly, so multiply $\\rho$ directly by $g = 32.2\\text{ ft/s}^2$.',
          latex: String.raw`\gamma = \rho g = (0.006)(32.2) = 0.1932\text{ lbf/ft}^3`,
          table: {
            caption: 'Unit Conversion Chain',
            headers: ['Step', 'Factor', 'Result'],
            rows: [
              ['1. $\\gamma = \\rho g$', '$0.006 \\times 32.2$', '$0.1932\\text{ lbf/ft}^3$'],
              ['2. Convert to SI', '$\\times 157.09\\text{ (N/m}^3)/(\\text{lbf/ft}^3)$', '$30.35 \\approx 30.4\\text{ N/m}^3$']
            ],
            highlightRow: 1
          }
        },
        {
          title: 'Convert lbf/ft³ to N/m³',
          explain: 'Use $1\\text{ lbf} = 4.4482\\text{ N}$ and $1\\text{ ft} = 0.3048\\text{ m}$ ($4.4482 / 0.3048^3 = 157.09$).',
          latex: String.raw`\gamma = 0.1932 \times \frac{4.4482\text{ N}}{(0.3048\text{ m})^3} = 30.35 \approx 30.4\text{ N/m}^3`,
          visual: (p, h) => h.wrap(
            h.txt(300, 52, 'English → SI Specific Weight', p.stroke, 15) +
            h.box(70, 145, 185, 82, '0.1932 lbf/ft³') +
            h.arrow(265, 186, 345, 186, 's', 2.4) +
            h.mono(305, 168, '× 157.09', p.sage, 12) +
            h.box(355, 145, 175, 82, '30.4 N/m³', { border: p.sage, color: p.sage, fill: p.sageSoft, size: 19 })
          )
        }
      ]
    },

    // ==================== [25] rs3-36: Liquid Specific Volume from lbf/ft³ ====================
    'rs3-36': {
      bare: (p, h) => h.wrap(
        h.txt(300, 54, 'Specific Weight → Specific Volume', p.stroke, 15) +
        h.box(70, 145, 195, 82, 'γ = 65 lbf/ft³', { sub: 'Liquid (slightly heavier than water)', border: p.accent, color: p.accent }) +
        h.arrow(275, 186, 335, 186, 'k', 2.4) +
        h.box(345, 145, 185, 82, 'v = ? cm³/g', { sub: 'Specific Volume = 1 / ρ', border: p.sage, color: p.sage })
      ),
      steps: [
        {
          title: 'Convert Density to g/cm³',
          explain: 'At standard gravity, $65\\text{ lbf/ft}^3$ has mass density $\\rho = 65\\text{ lbm/ft}^3$. Convert lbm to grams ($453.5924\\text{ g}$) and $\\text{ft}^3$ to $\\text{cm}^3$ ($30.48^3 = 28,316.85\\text{ cm}^3$).',
          latex: String.raw`\rho = 65 \times \frac{453.5924\text{ g}}{(30.48\text{ cm})^3} = 1.0412\text{ g/cm}^3`,
          table: {
            caption: 'Compare Against Water ($\\rho = 1.0\\text{ g/cm}^3$)',
            headers: ['Fluid', 'Specific Weight', 'Density ($\\rho$)', 'Specific Vol ($1/\\rho$)'],
            rows: [
              ['Water', '$62.43\\text{ lbf/ft}^3$', '$1.0000\\text{ g/cm}^3$', '$1.0000\\text{ cm}^3/\\text{g}$'],
              ['This Liquid', '$65.00\\text{ lbf/ft}^3$', '$1.0412\\text{ g/cm}^3$', '$0.96045\\text{ cm}^3/\\text{g}$']
            ],
            highlightRow: 1
          }
        },
        {
          title: 'Take the Reciprocal (v = 1 / ρ)',
          explain: 'Specific volume is volume per unit mass—the exact reciprocal of density!',
          latex: String.raw`v = \frac{1}{\rho} = \frac{1}{1.0412\text{ g/cm}^3} = 0.96045\text{ cm}^3/\text{g}`,
          visual: (p, h) => h.wrap(
            h.txt(300, 56, 'Specific Volume Result', p.stroke, 15) +
            h.box(155, 145, 290, 92, '0.96045 cm³/g', { sub: 'Shortcut: 62.43 / 65 = 0.96046 cm³/g', border: p.sage, color: p.sage, fill: p.sageSoft, size: 20 })
          )
        }
      ]
    }
  }, 5);
}