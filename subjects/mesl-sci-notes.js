(() => {
  if (!window.MeslData) return;

  const SLIDES = [
    // ==================== ELECTRICAL & AC CIRCUITS ====================
    {
      id: 'sci-capacitance',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Charge, Capacitance & Series/Parallel Capacitors',
      latex: String.raw`Q=It,\qquad C=\frac{Q}{V},\qquad C_{\text{series}}=\frac{1}{\frac{1}{C_1}+\frac{1}{C_2}},\qquad C_{\text{parallel}}=C_1+C_2`,
      fallbackHtml: 'Q = It (Coulombs) · C = Q/V · Series: 1/C_T = 1/C₁ + 1/C₂ · Parallel: C_T = C₁ + C₂',
      legend: [['Q', 'electric charge in Coulombs (1 C = 1 A·s)'], ['C', 'capacitance in Farads (1 F = 1 C/V)'], ['Series vs. Parallel', 'capacitors combine OPPOSITE to resistors (parallel adds, series reciprocals)']],
      trap: 'Capacitors reverse the resistor rule: series capacitance is ALWAYS smaller than the smallest capacitor, while parallel capacitances add directly.',
      intuition: 'Placing capacitors in parallel widens the effective plate area (more charge stored per volt); placing them in series widens the effective dielectric gap (less capacitance).'
    },
    {
      id: 'sci-transformer-impedance',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Transformer Reflected Impedance',
      latex: String.raw`Z_{\text{in}} = \left(\frac{N_p}{N_s}\right)^2 Z_L`,
      fallbackHtml: 'Z_in = (N_p / N_s)² · Z_L',
      legend: [['Z_in', 'equivalent impedance seen at the primary input terminals'], ['Z_L', 'load impedance connected across the secondary winding'], ['N_p / N_s', 'primary-to-secondary turns ratio (a)']],
      trap: 'Do NOT forget to SQUARE the turns ratio (N_p/N_s)²! Voltage scales linearly by (N_p/N_s) and current scales inversely by (N_s/N_p), so Z = V/I scales by the ratio squared.',
      intuition: 'Impedance matching uses an ideal transformer turns ratio to make a secondary load Z_L appear as the optimal input impedance Z_in to the source.'
    },
    {
      id: 'sci-ac-rms',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'AC Sinusoidal RMS & Heating Power',
      latex: String.raw`I(t) = I_{\max}\sin(\omega t),\qquad I_{\text{rms}} = \frac{I_{\max}}{\sqrt{2}},\qquad P = I_{\text{rms}}\,V_{\text{rms}} = I_{\text{rms}}^2 R`,
      fallbackHtml: 'I(t) = I_max sin(ωt) · I_rms = I_max / √2 · P = I_rms · V_rms',
      legend: [['I_max', 'peak amplitude of sinusoidal AC current (same rule for V_rms = V_max/√2)'], ['I_rms', 'effective DC-equivalent current producing identical resistive heating (≈ 0.707 I_max)'], ['ω', 'angular frequency 2πf (rad/s)']],
      trap: 'Never plug peak values I_max or V_max directly into P = IV or P = I²R—divide sinusoidal peak values by √2 first (or multiply by 0.7071). For reactive AC loads, multiply by cos θ.',
      intuition: 'RMS converts an oscillating sine wave into the steady DC level that dissipates the exact same average Joule heating power in a resistor.'
    },
    {
      id: 'sci-ac-triangles',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'angle',
      title: 'AC Power Triangle & Impedance Triangle',
      latex: String.raw`S=\sqrt{P^2+Q^2},\quad \text{PF}=\cos\theta=\frac{P}{S}=\frac{R}{Z},\quad Z=\sqrt{R^2+X^2}`,
      fallbackHtml: 'S² = P² + Q² · PF = cos θ = P/S = R/Z · Z² = R² + X²',
      legend: [['S, P, Q', 'Apparent Power (kVA), Real Power (kW, constant in PF correction), Reactive Power (kVAR)'], ['Z, R, X', 'Impedance (Ω), Resistance (Ω), Net Reactance X = |X_L − X_C| (Ω)'], ['cos θ', 'Power Factor (PF) linking real to apparent power']],
      trap: 'During power-factor correction (adding parallel capacitors), Real Power P (kW) stays CONSTANT while Reactive Power Q drops—reducing apparent kVA and angle θ.',
      intuition: 'Both triangles are geometrically similar right triangles sharing the exact same phase angle θ, with real/resistive work along the horizontal leg and reactive storage along the vertical leg.'
    },

    // ==================== GRAVITATION ====================
    {
      id: 'sci-gravitation',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: "Newton's Law of Universal Gravitation",
      latex: String.raw`g = G\frac{M}{R^2},\qquad F = G\frac{m_1 m_2}{R^2},\qquad \frac{g_2}{g_1} = \left(\frac{R_1}{R_2}\right)^2`,
      fallbackHtml: 'g = G·M / R² · F = G·m₁m₂ / R²',
      legend: [['G', 'universal gravitational constant 6.674 × 10⁻¹¹ N·m²/kg²'], ['M', 'mass of the attracting planet or body'], ['R', 'center-to-center distance (R_planet + altitude h)']],
      trap: 'R is measured from the CENTER of the planet, NOT from the surface! At altitude h above the surface, use R = R_earth + h.',
      intuition: 'Gravity obeys an inverse-square law—doubling the center-to-center distance cuts gravitational field strength g to one-fourth.'
    },

    // ==================== HYDROSTATICS & FLUID ENERGY ====================
    {
      id: 'sci-hydrostatic-plane',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Hydrostatic Force on Submerged Plane Surfaces',
      latex: String.raw`F = \gamma\bar{h}A = \gamma(\bar{d}\sin\theta)A,\qquad h_p = \bar{h} + \frac{I_g}{A\bar{h}},\qquad d_p = \bar{d} + \frac{I_g}{A\bar{d}}`,
      fallbackHtml: 'F = γ h̄ A · Vertical: h_p = h̄ + I_g/(A h̄) · Inclined: d_p = d̄ + I_g/(A d̄)',
      legend: [['h̄, d̄', 'vertical depth and slanted distance from free surface to centroid (c.g.)'], ['h_p, d_p', 'location of center of pressure (c.p.) where resultant F acts'], ['I_g', 'centroidal geometric moment of inertia of the submerged area A']],
      trap: 'The center of pressure (c.p.) is ALWAYS strictly BELOW the centroid (c.g.) because hydrostatic pressure increases with depth. For inclined gates, use slanted d̄ in d_p = d̄ + I_g/(A d̄) and vertical h̄ = d̄ sin θ in F.',
      intuition: 'Total force equals pressure at the centroid times area, while the deeper lower half carries heavier pressure—shifting the resultant point of action downward by I_g/(A d̄).'
    },
    {
      id: 'sci-hydrostatic-curved',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Hydrostatic Force on Curved Surfaces',
      latex: String.raw`F_{cx} = \gamma\bar{h}A_{\text{proj}},\qquad F_{cy} = \gamma V_{\text{real/imag}},\qquad F_c = \sqrt{F_{cx}^2 + F_{cy}^2}`,
      fallbackHtml: 'F_cx = γ h̄ A_proj · F_cy = γ V (real or imaginary) · F_c = √(F_cx² + F_cy²)',
      legend: [['F_cx', 'horizontal force computed on the vertical projected rectangle A_proj'], ['F_cy', 'vertical force equal to weight of liquid column above curve (downward if real liquid above; upward if imaginary volume above)'], ['F_c', 'resultant hydrostatic force acting normal to the curved surface']],
      trap: 'When water lies UNDERNEATH a curved gate, F_cy pushes UPWARD and equals γ times the IMAGINARY volume of fluid extending vertically from the curve up to the free surface.',
      intuition: 'Decomposing into a flat vertical projection (F_cx) and a vertical weight column (F_cy) avoids surface integration over curved geometry.'
    },
    {
      id: 'sci-moment-inertia',
      subject: 'eng-sciences', topics: ['sci-fluids-shop', 'sci-statics'], category: '2d', measure: 'area',
      title: 'Geometric Moment of Inertia (I_g) & Centroids',
      latex: String.raw`\text{Rect: }\frac{bh^3}{12},\quad \text{Tri: }\frac{bh^3}{36}\;\left(\bar{y}=\frac{h}{3}\right),\quad \text{Circ: }\frac{\pi D^4}{64},\quad \text{Semi/Qtr: }0.11r^4\,/\,0.055r^4\;\left(\bar{y}=\frac{4r}{3\pi}\right)`,
      fallbackHtml: 'Rect: bh³/12 · Tri: bh³/36 (ȳ=h/3) · Circle: πD⁴/64 · Semi: 0.11r⁴ · Quarter: 0.055r⁴ (ȳ=4r/3π) · Ellipse: πab³/4',
      legend: [['h (cubed)', 'dimension PERPENDICULAR to the centroidal bending/hydrostatic axis'], ['Ellipse', 'I_gx = π a b³ / 4 (about x-axis) · I_gy = π b a³ / 4 (about y-axis)'], ['Semicircle / Quarter', 'exact 0.1098 r⁴ ≈ 0.11 r⁴ and 0.0549 r⁴ ≈ 0.055 r⁴ about flat-parallel centroid']],
      trap: 'ALWAYS cube the dimension perpendicular to the axis (h in bh³/12, NOT b). For a circle in terms of radius r, πD⁴/64 = πr⁴/4.',
      intuition: 'Area further from the centroidal axis resists bending and shifts center of pressure cubically—which is why height h enters as h³.'
    },
    {
      id: 'sci-bernoulli-pitot',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Bernoulli Energy Equation & Pitot Tube',
      latex: String.raw`\frac{P_1}{\gamma}+\frac{v_1^2}{2g}+z_1=\frac{P_2}{\gamma}+\frac{v_2^2}{2g}+z_2+H_L,\qquad \text{Pitot: } h=\frac{v^2}{2g}\;\left(-\frac{P_{\text{top}}}{\gamma}\right)`,
      fallbackHtml: 'H_p1 + H_v1 + H_z1 = H_p2 + H_v2 + H_z2 + H_L · Pitot: h = v²/(2g) (or v²/2g − P/γ if pressurized above)',
      legend: [['H_p, H_v, H_z', 'pressure head P/γ, velocity head v²/(2g), elevation head z'], ['H_L', 'head loss along flow from point 1 to point 2'], ['Pitot Tube', 'measures local flow velocity v via stagnation rise h (subtract P/γ if pressure P acts downward on the column top)']],
      trap: 'Sign check in difference form: (P₂ − P₁)/γ + (v₂² − v₁²)/(2g) + (z₂ − z₁) + H_L = 0. Always track flow direction 1 → 2 so H_L is added on the downstream side (2).',
      intuition: 'Conservation of mechanical energy per unit weight of fluid: pressure, kinetic, and elevation heads trade off while friction drains H_L.'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== SPOILER-FREE SVG DIAGRAMS ====================
  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'sci-capacitance': (p, { wrap, mono }) => wrap(
      // Left: Series Capacitance
      mono(156, 86, 'SERIES', p.accent, 14) +
      `<line x1="48" y1="186" x2="112" y2="186" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="112" y1="154" x2="112" y2="218" stroke="${p.accent}" stroke-width="3.2"/>
       <line x1="128" y1="154" x2="128" y2="218" stroke="${p.accent}" stroke-width="3.2"/>
       <line x1="128" y1="186" x2="184" y2="186" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="184" y1="154" x2="184" y2="218" stroke="${p.accent}" stroke-width="3.2"/>
       <line x1="200" y1="154" x2="200" y2="218" stroke="${p.accent}" stroke-width="3.2"/>
       <line x1="200" y1="186" x2="264" y2="186" stroke="${p.stroke}" stroke-width="2.4"/>` +
      mono(120, 246, 'C₁', p.accent, 14) + mono(192, 246, 'C₂', p.accent, 14) +
      mono(156, 282, 'Same Charge Q', p.muted, 12) +
      `<line x1="300" y1="72" x2="300" y2="318" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
      // Right: Parallel Capacitance
      mono(444, 86, 'PARALLEL', p.sage, 14) +
      `<line x1="324" y1="186" x2="360" y2="186" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="360" y1="138" x2="360" y2="234" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="528" y1="138" x2="528" y2="234" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="528" y1="186" x2="564" y2="186" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="360" y1="138" x2="436" y2="138" stroke="${p.stroke}" stroke-width="2.2"/>
       <line x1="436" y1="114" x2="436" y2="162" stroke="${p.sage}" stroke-width="3.2"/>
       <line x1="452" y1="114" x2="452" y2="162" stroke="${p.sage}" stroke-width="3.2"/>
       <line x1="452" y1="138" x2="528" y2="138" stroke="${p.stroke}" stroke-width="2.2"/>
       <line x1="360" y1="234" x2="436" y2="234" stroke="${p.stroke}" stroke-width="2.2"/>
       <line x1="436" y1="210" x2="436" y2="258" stroke="${p.sage}" stroke-width="3.2"/>
       <line x1="452" y1="210" x2="452" y2="258" stroke="${p.sage}" stroke-width="3.2"/>
       <line x1="452" y1="234" x2="528" y2="234" stroke="${p.stroke}" stroke-width="2.2"/>` +
      mono(444, 184, 'C₁', p.sage, 13.5) + mono(444, 282, 'C₂', p.sage, 13.5) +
      mono(300, 368, 'Charge Q (Coulombs) stored per Volt V · Opposite of resistor rules', p.muted, 12)
    ),

    'sci-transformer-impedance': (p, { wrap, box, mono }) => wrap(
      // Primary side
      box(54, 174, 108, 64, 'Input Z_in', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 13.5 }) +
      `<polyline points="166,184 244,184 244,136" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
       <polyline points="166,228 244,228 244,276" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
       <path d="M 244,136 C 272,136 272,171 244,171 C 272,171 272,206 244,206 C 272,206 272,241 244,241 C 272,241 272,276 244,276" fill="none" stroke="${p.accent}" stroke-width="2.8"/>` +
      // Magnetic core
      `<line x1="292" y1="126" x2="292" y2="286" stroke="${p.stroke}" stroke-width="2.8"/>
       <line x1="308" y1="126" x2="308" y2="286" stroke="${p.stroke}" stroke-width="2.8"/>` +
      // Secondary side
      `<path d="M 356,136 C 328,136 328,171 356,171 C 328,171 328,206 356,206 C 328,206 328,241 356,241 C 328,241 328,276 356,276" fill="none" stroke="${p.sage}" stroke-width="2.8"/>
       <polyline points="356,136 356,184 434,184" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
       <polyline points="356,276 356,228 434,228" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>` +
      box(438, 174, 108, 64, 'Load Z_L', { fill: p.sageSoft, border: p.sage, color: p.sage, size: 13.5 }) +
      mono(244, 114, 'N_p turns', p.accent, 13) +
      mono(356, 114, 'N_s turns', p.sage, 13) +
      mono(300, 362, 'Secondary load reflected across turns ratio N_p : N_s', p.muted, 12)
    ),

    'sci-ac-rms': (p, { wrap, axes, curve, mono }) => {
      const sx = t => 88 + t * 68, sy = v => 216 - v * 102;
      return wrap(
        axes(88, 216, 66, 528, 72, 344, 'ωt', 'I(t)') +
        curve(t => [t, Math.sin(t)], 0, 2 * Math.PI, 90, sx, sy, p.accent, 2.8) +
        `<line x1="88" y1="${sy(1)}" x2="514" y2="${sy(1)}" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>
         <line x1="88" y1="${sy(0.7071).toFixed(1)}" x2="514" y2="${sy(0.7071).toFixed(1)}" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="7 4"/>` +
        mono(196, sy(1) - 10, 'Peak I_max', p.accent, 12.5) +
        mono(512, sy(0.7071) - 10, 'Effective DC Heating (I_rms)', p.sage, 12, 'end') +
        mono(300, 378, 'Sinusoidal AC waveform vs. equivalent RMS heating level', p.muted, 12)
      );
    },

    'sci-ac-triangles': (p, { hid, wrap, math, mono }) => wrap(
      // Left: Power Triangle
      mono(156, 86, 'POWER TRIANGLE', p.accent, 13.5) +
      `<polygon points="62,286 244,286 244,142" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
       <polyline points="226,286 226,268 244,268" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>
       <path d="M 112,286 A 50,50 0 0 0 101,255" fill="none" stroke="${p.ochre}" stroke-width="2.2"/>` +
      mono(138, 198, 'S (kVA)', p.accent, 12.5, 'end') +
      mono(256, 222, 'Q', p.sage, 14, 'start') +
      mono(153, 312, 'P (kW)', p.stroke, 13) +
      math(124, 276, '&theta;', p.ochre, 18) +
      // Divider
      `<line x1="300" y1="74" x2="300" y2="332" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
      // Right: Impedance Triangle
      mono(444, 86, 'IMPEDANCE TRIANGLE', p.sage, 13.5) +
      `<polygon points="348,286 530,286 530,142" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
       <polyline points="512,286 512,268 530,268" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>
       <path d="M 398,286 A 50,50 0 0 0 387,255" fill="none" stroke="${p.ochre}" stroke-width="2.2"/>` +
      mono(424, 198, 'Z (Ω)', p.sage, 12.5, 'end') +
      mono(542, 222, 'X', p.accent, 14, 'start') +
      mono(439, 312, 'R (Ω)', p.stroke, 13) +
      math(410, 276, '&theta;', p.ochre, 18) +
      mono(300, 376, 'Similar right triangles sharing phase angle θ (Power Factor = cos θ)', p.muted, 12)
    ),

    'sci-gravitation': (p, { wrap, arrow, math, mono }) => wrap(
      `<circle cx="206" cy="204" r="82" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.5"/>
       <circle cx="206" cy="204" r="4" fill="${p.stroke}"/>
       <line x1="206" y1="204" x2="466" y2="204" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 4"/>
       <circle cx="466" cy="204" r="14" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
      arrow(446, 174, 344, 174, 'a', 2.8) +
      mono(206, 232, 'Mass M', p.stroke, 14) +
      mono(466, 240, 'm', p.accent, 15) +
      mono(396, 158, 'Gravity g, F', p.accent, 13) +
      math(356, 228, 'R', p.stroke, 21) +
      mono(300, 366, 'Center-to-center distance R = R_planet + altitude h', p.muted, 12)
    ),

    'sci-hydrostatic-plane': (p, { hid, wrap, arrow, math, mono }) => wrap(
      // Left: Vertical Gate
      mono(156, 74, 'VERTICAL GATE', p.stroke, 13) +
      `<line x1="48" y1="104" x2="268" y2="104" stroke="${p.sage}" stroke-width="2.4"/>
       <rect x="48" y="104" width="220" height="218" fill="${p.sageSoft}" stroke="none"/>
       <rect x="202" y="176" width="16" height="114" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.2"/>
       <line x1="126" y1="104" x2="126" y2="233" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>
       <line x1="80" y1="104" x2="80" y2="256" stroke="${p.accent}" stroke-width="2" stroke-dasharray="5 4"/>
       <circle cx="210" cy="233" r="4" fill="${p.sage}"/>
       <circle cx="210" cy="256" r="4.5" fill="${p.accent}"/>` +
      arrow(132, 256, 198, 256, 'a', 2.8) +
      mono(138, 168, 'h̄', p.sage, 14, 'start') +
      mono(70, 186, 'h_p', p.accent, 13, 'end') +
      mono(228, 234, 'c.g.', p.sage, 11.5, 'start') +
      mono(228, 260, 'c.p.', p.accent, 11.5, 'start') +
      mono(164, 246, 'F', p.accent, 14) +
      // Divider
      `<line x1="300" y1="68" x2="300" y2="334" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
      // Right: Inclined Gate
      mono(448, 74, 'INCLINED GATE', p.stroke, 13) +
      `<line x1="332" y1="104" x2="554" y2="104" stroke="${p.sage}" stroke-width="2.4"/>
       <rect x="332" y="104" width="222" height="218" fill="${p.sageSoft}" stroke="none"/>
       <line x1="518" y1="104" x2="386" y2="288" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <line x1="464" y1="180" x2="404" y2="264" stroke="${p.stroke}" stroke-width="7" stroke-linecap="round"/>
       <line x1="362" y1="104" x2="362" y2="222" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>
       <path d="M 476,104 A 42,42 0 0 0 492,138" fill="none" stroke="${p.ochre}" stroke-width="2.2"/>
       <circle cx="434" cy="222" r="4.5" fill="${p.sage}"/>
       <circle cx="422" cy="239" r="4.5" fill="${p.accent}"/>` +
      arrow(374, 206, 415, 234, 'a', 2.8) +
      mono(352, 168, 'h̄', p.sage, 13.5, 'end') +
      math(462, 128, '&theta;', p.ochre, 18) +
      mono(496, 174, 'd̄, d_p', p.accent, 12, 'start') +
      mono(452, 234, 'c.g. / c.p.', p.stroke, 11.5, 'start') +
      mono(300, 376, 'Center of pressure (c.p.) always sits below centroid (c.g.)', p.muted, 12)
    ),

    'sci-hydrostatic-curved': (p, { hid, wrap, arrow, mono }) => wrap(
      // Left: Real Volume Above Curve
      mono(154, 74, 'REAL VOLUME ABOVE', p.sage, 13) +
      `<line x1="56" y1="110" x2="266" y2="110" stroke="${p.sage}" stroke-width="2.4"/>
       <path d="M 134,110 L 222,110 L 222,196 A 88,88 0 0 1 134,284 Z" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <path d="M 222,196 A 88,88 0 0 1 134,284 L 246,284 L 246,196 Z" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4"/>` +
      arrow(76, 240, 152, 240, 'a', 2.6) +
      arrow(176, 150, 176, 226, 's', 2.6) +
      mono(176, 136, 'Real V', p.ochre, 12.5) +
      mono(96, 228, 'F_cx', p.accent, 13) +
      mono(192, 188, 'F_cy ↓', p.sage, 12.5, 'start') +
      `<line x1="300" y1="68" x2="300" y2="334" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
      // Right: Imaginary Volume Above Curve
      mono(446, 74, 'IMAGINARY VOLUME', p.accent, 13) +
      `<line x1="336" y1="110" x2="546" y2="110" stroke="${p.sage}" stroke-width="2.4"/>
       <path d="M 384,110 L 472,110 L 472,198 A 88,88 0 0 0 384,110 Z" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="1.6" stroke-dasharray="5 4"/>
       <path d="M 384,198 L 472,198 A 88,88 0 0 0 384,110 Z" fill="${p.sageSoft}" stroke="none"/>
       <path d="M 472,198 A 88,88 0 0 0 384,110 L 510,110 L 510,198 Z" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4"/>` +
      arrow(344, 158, 412, 158, 'a', 2.6) +
      arrow(426, 266, 426, 194, 's', 2.6) +
      mono(444, 136, 'V_imag', p.ochre, 12) +
      mono(364, 146, 'F_cx', p.accent, 13) +
      mono(426, 286, 'F_cy ↑', p.sage, 13) +
      mono(300, 376, 'Decompose curved gate force into horizontal F_cx & vertical F_cy', p.muted, 12)
    ),

    'sci-moment-inertia': (p, { wrap, mono }) => wrap(
      // Row 1: Rectangle, Triangle, Quarter Circle
      `<rect x="74" y="88" width="84" height="68" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <line x1="62" y1="122" x2="170" y2="122" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
      mono(116, 178, 'Rect (b, h)', p.stroke, 12) +

      `<polygon points="256,156 344,156 300,88" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <circle cx="300" cy="134" r="3.5" fill="${p.accent}"/>` +
      mono(300, 178, 'Triangle (b, h)', p.stroke, 12) +

      `<path d="M 454,156 L 520,156 A 66,66 0 0 0 454,90 Z" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <circle cx="482" cy="128" r="3.5" fill="${p.accent}"/>` +
      mono(486, 178, 'Quarter (r)', p.stroke, 12) +

      // Row 2: Circle, Semicircle, Ellipse
      `<circle cx="116" cy="264" r="38" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <line x1="78" y1="264" x2="154" y2="264" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
      mono(116, 326, 'Circle (D)', p.stroke, 12) +

      `<path d="M 256,288 A 44,44 0 0 1 344,288 Z" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <circle cx="300" cy="270" r="3.5" fill="${p.accent}"/>` +
      mono(300, 326, 'Semicircle (r)', p.stroke, 12) +

      `<ellipse cx="486" cy="264" rx="52" ry="30" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <line x1="434" y1="264" x2="538" y2="264" stroke="${p.accent}" stroke-width="1.5" stroke-dasharray="4 3"/>
       <line x1="486" y1="234" x2="486" y2="294" stroke="${p.sage}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
      mono(486, 326, 'Ellipse (a, b)', p.stroke, 12) +

      mono(300, 378, 'Centroidal Moment of Inertia I_g & centroid offset ȳ', p.muted, 12)
    ),

    'sci-bernoulli-pitot': (p, { wrap, arrow, mono }) => wrap(
      // Top: Rising tapered pipe (Bernoulli 1 -> 2)
      `<path d="M 88,204 L 220,204 L 380,126 L 512,126 L 512,168 L 380,168 L 220,256 L 88,256 Z" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2" stroke-linejoin="round"/>
       <line x1="68" y1="286" x2="532" y2="286" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
      arrow(108, 230, 198, 230, 'a', 2.4) +
      arrow(404, 147, 492, 147, 'a', 2.4) +
      mono(154, 192, '1: P₁, v₁, z₁', p.stroke, 12) +
      mono(446, 114, '2: P₂, v₂, z₂', p.stroke, 12) +
      mono(300, 224, '+ Head Loss H_L', p.accent, 12) +
      mono(520, 274, 'Datum', p.muted, 11.5, 'end') +
      // Bottom: Pitot tube velocity rise
      `<polyline points="236,348 312,348 312,302" fill="none" stroke="${p.stroke}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
       <polyline points="236,348 312,348 312,302" fill="none" stroke="${p.surface}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
      arrow(144, 348, 218, 348, 's', 2.6) +
      mono(182, 334, 'Stream v', p.sage, 12.5) +
      mono(334, 326, 'Pitot rise h', p.accent, 12.5, 'start') +
      mono(300, 386, 'Total Head H_p + H_v + H_z conserved (minus H_L)', p.muted, 12)
    )
  });
})();