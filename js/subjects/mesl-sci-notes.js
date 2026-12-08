(() => {
  if (!window.MeslData) return;

  const SLIDES = [
    // ==================== ELECTRICAL & AC CIRCUITS (9 SLIDES) ====================
    {
      id: 'sci-charge',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Electric Charge',
      latex: String.raw`Q = It`,
      fallbackHtml: 'Q = I · t',
      legend: [['Q', 'electric charge in Coulombs (1 C = 1 A·s)'], ['I, t', 'steady current (Amperes) and elapsed time (seconds)']],
      trap: 'Convert minutes or hours to SECONDS before multiplying by Amperes to obtain Coulombs.',
      intuition: 'Total charge transferred equals the flow rate of charge (current) times duration.'
    },
    {
      id: 'sci-capacitance',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Capacitance Definition',
      latex: String.raw`C = \frac{Q}{V}`,
      fallbackHtml: 'C = Q / V',
      legend: [['C', 'capacitance in Farads (1 F = 1 C/V)'], ['Q, V', 'stored charge (Coulombs) and voltage across plates (Volts)']],
      trap: 'Capacitance depends on physical plate geometry and dielectric—doubling V doubles Q while C stays constant.',
      intuition: 'Measures how many Coulombs of charge a capacitor stores per Volt of potential difference.'
    },
    {
      id: 'sci-cap-series',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Series Capacitance',
      latex: String.raw`\frac{1}{C_T} = \frac{1}{C_1} + \frac{1}{C_2}`,
      fallbackHtml: '1/C_T = 1/C₁ + 1/C₂',
      legend: [['Series', 'same charge Q on every capacitor; voltages add V_T = V₁ + V₂']],
      trap: 'Capacitors REVERSE the resistor rule: series capacitance is ALWAYS smaller than the smallest individual capacitor.',
      intuition: 'Placing capacitors in series widens the effective dielectric separation gap, reducing capacitance.'
    },
    {
      id: 'sci-cap-parallel',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Parallel Capacitance',
      latex: String.raw`C_T = C_1 + C_2`,
      fallbackHtml: 'C_T = C₁ + C₂',
      legend: [['Parallel', 'same voltage V across all capacitors; stored charges add Q_T = Q₁ + Q₂']],
      trap: 'Parallel capacitances add directly (opposite to parallel resistors).',
      intuition: 'Placing capacitors in parallel combines their plate areas, storing more charge per volt.'
    },
    {
      id: 'sci-transformer-impedance',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Transformer Reflected Impedance',
      latex: String.raw`Z_{\text{in}} = \left(\frac{N_p}{N_s}\right)^2 Z_L`,
      fallbackHtml: 'Z_in = (N_p / N_s)² · Z_L',
      legend: [['Z_in, Z_L', 'primary input impedance and secondary load impedance'], ['N_p / N_s', 'primary-to-secondary turns ratio']],
      trap: 'Never forget to SQUARE the turns ratio (N_p/N_s)²!',
      intuition: 'Voltage scales by N_p/N_s while current scales by N_s/N_p, so Z = V/I scales by the ratio squared.'
    },
    {
      id: 'sci-ac-rms',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'AC Sinusoidal RMS Current',
      latex: String.raw`I_{\text{rms}} = \frac{I_{\max}}{\sqrt{2}}`,
      fallbackHtml: 'I_rms = I_max / √2',
      legend: [['I_max', 'peak amplitude of sinusoidal waveform I(t) = I_max sin(ωt)'], ['I_rms', 'effective DC heating value (≈ 0.7071 I_max; same rule for V_rms)']],
      trap: 'Never plug peak I_max or V_max directly into P = VI or P = I²R—divide by √2 first!',
      intuition: 'Converts an oscillating sine wave into the steady DC value producing identical resistive heating.'
    },
    {
      id: 'sci-ac-power',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'AC Power Triangle (Apparent Power)',
      latex: String.raw`S = \sqrt{P^2 + Q^2}`,
      fallbackHtml: 'S = √(P² + Q²)',
      legend: [['S', 'Apparent Power (kVA)'], ['P, Q', 'Real Power (kW, constant in PF correction) and Reactive Power (kVAR)']],
      trap: 'During power-factor correction, Real Power P (kW) stays CONSTANT while Reactive Power Q drops.',
      intuition: 'Pythagorean hypotenuse combining real working power P and orthogonal reactive power Q.'
    },
    {
      id: 'sci-ac-pf',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'angle',
      title: 'AC Power Factor',
      latex: String.raw`\text{PF} = \cos\theta = \frac{P}{S}`,
      fallbackHtml: 'PF = cos θ = P / S = R / Z',
      legend: [['θ', 'phase angle between voltage and current'], ['P / S', 'ratio of real power (kW) to apparent power (kVA)']],
      trap: 'Also equals R/Z from the similar impedance triangle; inductive loads have lagging PF, capacitive loads have leading PF.',
      intuition: 'Fraction of apparent power actually converted into useful real work.'
    },
    {
      id: 'sci-ac-impedance',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'AC Impedance Triangle',
      latex: String.raw`Z = \sqrt{R^2 + X^2}`,
      fallbackHtml: 'Z = √(R² + X²)',
      legend: [['Z', 'total AC impedance (Ω)'], ['R, X', 'resistance (Ω) and net reactance X = |X_L − X_C| (Ω)']],
      trap: 'Never add R and X algebraically—they are 90° out of phase and combine via Pythagoras.',
      intuition: 'Hypotenuse of the right triangle formed by resistance R and net reactance X.'
    },

    // ==================== GRAVITATION (1 SLIDE) ====================
    {
      id: 'sci-gravitation',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: "Newton's Law of Universal Gravitation",
      latex: String.raw`g = G\frac{M}{R^2}`,
      fallbackHtml: 'g = G · M / R²',
      legend: [['G', 'universal gravitational constant 6.674 × 10⁻¹¹ N·m²/kg²'], ['M, R', 'planet mass and center-to-center distance (R_planet + altitude h)']],
      trap: 'R is measured from the CENTER of the planet, NOT from the surface! Use R = R_earth + h.',
      intuition: 'Inverse-square law: doubling center-to-center distance cuts gravitational acceleration g to one-fourth.'
    },

    // ==================== HYDROSTATICS & BERNOULLI (9 SLIDES) ====================
    {
      id: 'sci-hydro-force',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Hydrostatic Force on Submerged Plane',
      latex: String.raw`F = \gamma\bar{h}A`,
      fallbackHtml: 'F = γ · h̄ · A',
      legend: [['γ', 'fluid specific weight'], ['h̄', 'vertical depth from free surface to area centroid (inclined: d̄ sin θ)'], ['A', 'submerged gate surface area']],
      trap: 'Always use VERTICAL depth h̄ to the centroid—for inclined gates, h̄ = d̄ sin θ.',
      intuition: 'Total hydrostatic force equals the fluid pressure at the centroid multiplied by total area.'
    },
    {
      id: 'sci-hydro-cp',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Center of Pressure Depth',
      latex: String.raw`h_p = \bar{h} + \frac{I_g}{A\bar{h}}`,
      fallbackHtml: 'h_p = h̄ + I_g / (A h̄)',
      legend: [['h_p', 'depth to center of pressure (inclined: d_p = d̄ + I_g / (A d̄))'], ['I_g', 'centroidal geometric moment of inertia of the submerged area']],
      trap: 'The center of pressure (c.p.) is ALWAYS strictly BELOW the centroid (c.g.) because pressure increases with depth.',
      intuition: 'Heavier pressure on the deeper lower half shifts the resultant force downward by I_g/(A h̄).'
    },
    {
      id: 'sci-hydro-curved-v',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Curved Surface Vertical Hydrostatic Force',
      latex: String.raw`F_{cy} = \gamma V`,
      fallbackHtml: 'F_cy = γ · V (real or imaginary volume)',
      legend: [['V', 'real fluid volume above curve (F_cy down) or imaginary volume to free surface (F_cy up)']],
      trap: 'When water lies UNDERNEATH a curved gate, F_cy pushes UPWARD using the IMAGINARY volume above the curve.',
      intuition: 'Vertical hydrostatic load equals the weight of the liquid column directly above the curved surface.'
    },
    {
      id: 'sci-hydro-curved-r',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Curved Surface Resultant Force',
      latex: String.raw`F_c = \sqrt{F_{cx}^2 + F_{cy}^2}`,
      fallbackHtml: 'F_c = √(F_cx² + F_cy²)',
      legend: [['F_cx', 'horizontal hydrostatic force on the vertical projected area (γ h̄ A_proj)'], ['F_cy', 'vertical weight-column force (γV)']],
      trap: 'Compute F_cx on the flat vertical projection first, then combine orthogonally with F_cy.',
      intuition: 'Avoids 3D surface integration by combining horizontal and vertical force components.'
    },
    {
      id: 'sci-ig-rect',
      subject: 'eng-sciences', topics: ['sci-fluids-shop', 'sci-statics'], category: '2d', measure: 'area',
      title: 'Moment of Inertia (Rectangle)',
      latex: String.raw`I_g = \frac{bh^3}{12}`,
      fallbackHtml: 'I_g = b h³ / 12',
      legend: [['b', 'base width parallel to the centroidal axis'], ['h', 'height PERPENDICULAR to the centroidal axis (cubed)']],
      trap: 'ALWAYS cube the dimension perpendicular to the axis (h, never b).',
      intuition: 'Second moment of area measuring resistance to bending or hydrostatic pressure shift.'
    },
    {
      id: 'sci-ig-tri',
      subject: 'eng-sciences', topics: ['sci-fluids-shop', 'sci-statics'], category: '2d', measure: 'area',
      title: 'Moment of Inertia (Triangle)',
      latex: String.raw`I_g = \frac{bh^3}{36}`,
      fallbackHtml: 'I_g = b h³ / 36 (centroid ȳ = h / 3 from base)',
      legend: [['b, h', 'base width and perpendicular altitude'], ['ȳ', 'centroid sits at h/3 from base (2h/3 from apex)']],
      trap: 'I_g = bh³/36 is about the CENTROID; about the base it is bh³/12.',
      intuition: 'Narrower top taper concentrates area nearer the centroid, cutting I_g to 1/3 of a rectangle.'
    },
    {
      id: 'sci-ig-circle',
      subject: 'eng-sciences', topics: ['sci-fluids-shop', 'sci-statics'], category: '2d', measure: 'area',
      title: 'Moment of Inertia (Circle)',
      latex: String.raw`I_g = \frac{\pi D^4}{64}`,
      fallbackHtml: 'I_g = π D⁴ / 64 = π r⁴ / 4',
      legend: [['D', 'circle diameter (2r)'], ['Semi / Quarter', '0.11 r⁴ and 0.055 r⁴ (ȳ = 4r/(3π)); Ellipse: πab³/4']],
      trap: 'In terms of radius r, πD⁴/64 = πr⁴/4—do not mix D and r.',
      intuition: 'Symmetric about every diameter through the center.'
    },
    {
      id: 'sci-bernoulli',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Bernoulli Energy Equation',
      latex: String.raw`\frac{P_1}{\gamma} + \frac{v_1^2}{2g} + z_1 = \frac{P_2}{\gamma} + \frac{v_2^2}{2g} + z_2 + H_L`,
      fallbackHtml: 'P₁/γ + v₁²/(2g) + z₁ = P₂/γ + v₂²/(2g) + z₂ + H_L',
      legend: [['P/γ, v²/2g, z', 'pressure head, velocity head, and elevation head'], ['H_L', 'head loss added on the downstream side (point 2)']],
      trap: 'Always track flow direction 1 → 2 so head loss H_L is placed on the downstream side (2).',
      intuition: 'Conservation of mechanical energy per unit weight of flowing fluid.'
    },
    {
      id: 'sci-pitot',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Pitot Tube Velocity Head',
      latex: String.raw`h = \frac{v^2}{2g}`,
      fallbackHtml: 'h = v² / (2g)',
      legend: [['h', 'stagnation liquid rise in open Pitot tube (subtract P/γ if pressurized above)'], ['v', 'local stream velocity √(2gh)']],
      trap: 'A Pitot tube measures local VELOCITY v, whereas a Venturi meter measures VOLUME flow rate Q.',
      intuition: 'Bringing moving fluid to rest at the Pitot tip converts kinetic head v²/(2g) directly into static rise h.'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'sci-capacitance': (p, { wrap, mono }) => wrap(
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
      box(54, 174, 108, 64, 'Input Z_in', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 13.5 }) +
      `<polyline points="166,184 244,184 244,136" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
       <polyline points="166,228 244,228 244,276" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>
       <path d="M 244,136 C 272,136 272,171 244,171 C 272,171 272,206 244,206 C 272,206 272,241 244,241 C 272,241 272,276 244,276" fill="none" stroke="${p.accent}" stroke-width="2.8"/>` +
      `<line x1="292" y1="126" x2="292" y2="286" stroke="${p.stroke}" stroke-width="2.8"/>
       <line x1="308" y1="126" x2="308" y2="286" stroke="${p.stroke}" stroke-width="2.8"/>` +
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

    'sci-ac-power': (p, { hid, wrap, math, mono }) => wrap(
      mono(156, 86, 'POWER TRIANGLE', p.accent, 13.5) +
      `<polygon points="62,286 244,286 244,142" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
       <polyline points="226,286 226,268 244,268" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>
       <path d="M 112,286 A 50,50 0 0 0 101,255" fill="none" stroke="${p.ochre}" stroke-width="2.2"/>` +
      mono(138, 198, 'S (kVA)', p.accent, 12.5, 'end') +
      mono(256, 222, 'Q', p.sage, 14, 'start') +
      mono(153, 312, 'P (kW)', p.stroke, 13) +
      math(124, 276, '&theta;', p.ochre, 18) +
      `<line x1="300" y1="74" x2="300" y2="332" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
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

    'sci-hydro-force': (p, { hid, wrap, arrow, math, mono }) => wrap(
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
      `<line x1="300" y1="68" x2="300" y2="334" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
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

    'sci-hydro-curved-v': (p, { hid, wrap, arrow, mono }) => wrap(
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

    'sci-ig-rect': (p, { wrap, mono }) => wrap(
      `<rect x="74" y="88" width="84" height="68" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <line x1="62" y1="122" x2="170" y2="122" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
      mono(116, 178, 'Rect (b, h)', p.stroke, 12) +
      `<polygon points="256,156 344,156 300,88" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <circle cx="300" cy="134" r="3.5" fill="${p.accent}"/>` +
      mono(300, 178, 'Triangle (b, h)', p.stroke, 12) +
      `<path d="M 454,156 L 520,156 A 66,66 0 0 0 454,90 Z" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <circle cx="482" cy="128" r="3.5" fill="${p.accent}"/>` +
      mono(486, 178, 'Quarter (r)', p.stroke, 12) +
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

    'sci-bernoulli': (p, { wrap, arrow, mono }) => wrap(
      `<path d="M 88,204 L 220,204 L 380,126 L 512,126 L 512,168 L 380,168 L 220,256 L 88,256 Z" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2" stroke-linejoin="round"/>
       <line x1="68" y1="286" x2="532" y2="286" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
      arrow(108, 230, 198, 230, 'a', 2.4) +
      arrow(404, 147, 492, 147, 'a', 2.4) +
      mono(154, 192, '1: P₁, v₁, z₁', p.stroke, 12) +
      mono(446, 114, '2: P₂, v₂, z₂', p.stroke, 12) +
      mono(300, 224, '+ Head Loss H_L', p.accent, 12) +
      mono(520, 274, 'Datum', p.muted, 11.5, 'end') +
      `<polyline points="236,348 312,348 312,302" fill="none" stroke="${p.stroke}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
       <polyline points="236,348 312,348 312,302" fill="none" stroke="${p.surface}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
      arrow(144, 348, 218, 348, 's', 2.6) +
      mono(182, 334, 'Stream v', p.sage, 12.5) +
      mono(334, 326, 'Pitot rise h', p.accent, 12.5, 'start') +
      mono(300, 386, 'Total Head H_p + H_v + H_z conserved (minus H_L)', p.muted, 12)
    )
  });

  if (typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'sci-charge':         'sci-capacitance',
      'sci-cap-series':     'sci-capacitance',
      'sci-cap-parallel':   'sci-capacitance',
      'sci-ac-pf':          'sci-ac-power',
      'sci-ac-impedance':   'sci-ac-power',
      'sci-hydro-cp':       'sci-hydro-force',
      'sci-hydro-curved-r': 'sci-hydro-curved-v',
      'sci-ig-tri':         'sci-ig-rect',
      'sci-ig-circle':      'sci-ig-rect',
      'sci-pitot':          'sci-bernoulli'
    });
  }
})();