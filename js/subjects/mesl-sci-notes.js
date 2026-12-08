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
      legend: [['γ', 'fluid specific weight'], ['h̄', 'vertical depth from free surface to area centroid (inclined → d̄ sin θ)'], ['A', 'submerged gate surface area']],
      trap: 'Always use VERTICAL depth h̄ to the centroid—for inclined gates, h̄ = d̄ sin θ.',
      intuition: 'Total hydrostatic force equals the fluid pressure at the centroid multiplied by total area.'
    },
    {
      id: 'sci-hydro-cp',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Center of Pressure Depth',
      latex: String.raw`h_p = \bar{h} + \frac{I_g}{A\bar{h}}`,
      fallbackHtml: 'h_p = h̄ + I_g / (A h̄)',
      legend: [['h_p', 'depth to center of pressure (inclined → d_p = d̄ + I_g / (A d̄))'], ['I_g', 'centroidal geometric moment of inertia of the submerged area']],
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
      legend: [['D', 'circle diameter (2r)'], ['Semi / Quarter', '0.11 r⁴ and 0.055 r⁴ (ȳ = 4r/(3π)); Ellipse → πab³/4']],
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

  // ==================== 1-TO-1 FORMULA-MATCHED SVG DIAGRAMS ====================
  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'sci-charge': (p, { wrap, arrow, mono }) => wrap(
      `<rect x="114" y="148" width="372" height="106" rx="53" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
       <ellipse cx="300" cy="201" rx="18" ry="53" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
      [182, 240, 300, 360, 418].map(x => `<circle cx="${x}" cy="201" r="11" fill="${p.accent}"/><text x="${x}" y="206" fill="${p.surface}" font-size="13" font-weight="700" text-anchor="middle">+</text>`).join('') +
      arrow(188, 108, 412, 108, 'a', 2.8) +
      mono(300, 92, 'Current I over Time t', p.accent, 13.5) +
      mono(300, 316, 'Total Charge Q (Coulombs) crossing section', p.stroke, 13)
    ),

    'sci-capacitance': (p, { wrap, mono }) => wrap(
      `<line x1="92" y1="204" x2="262" y2="204" stroke="${p.stroke}" stroke-width="2.8"/>
       <line x1="262" y1="116" x2="262" y2="292" stroke="${p.accent}" stroke-width="4.5"/>
       <line x1="338" y1="116" x2="338" y2="292" stroke="${p.sage}" stroke-width="4.5"/>
       <line x1="338" y1="204" x2="508" y2="204" stroke="${p.stroke}" stroke-width="2.8"/>` +
      mono(240, 152, '+Q', p.accent, 15, 'end') +
      mono(360, 152, '−Q', p.sage, 15, 'start') +
      mono(300, 332, 'Voltage V across plates', p.stroke, 13.5) +
      mono(300, 88, 'Capacitance C (Farads)', p.muted, 13)
    ),

    'sci-cap-series': (p, { wrap, mono }) => wrap(
      `<line x1="78" y1="204" x2="202" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="202" y1="154" x2="202" y2="254" stroke="${p.accent}" stroke-width="3.6"/>
       <line x1="224" y1="154" x2="224" y2="254" stroke="${p.accent}" stroke-width="3.6"/>
       <line x1="224" y1="204" x2="376" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="376" y1="154" x2="376" y2="254" stroke="${p.accent}" stroke-width="3.6"/>
       <line x1="398" y1="154" x2="398" y2="254" stroke="${p.accent}" stroke-width="3.6"/>
       <line x1="398" y1="204" x2="522" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>` +
      mono(213, 286, 'C₁', p.accent, 15) +
      mono(387, 286, 'C₂', p.accent, 15) +
      mono(300, 114, 'SERIES CAPACITANCE', p.stroke, 14) +
      mono(300, 344, 'Same Charge Q | Voltages add (V_T = V₁ + V₂)', p.muted, 12.5)
    ),

    'sci-cap-parallel': (p, { wrap, mono }) => wrap(
      `<line x1="92" y1="204" x2="174" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="174" y1="138" x2="174" y2="270" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="426" y1="138" x2="426" y2="270" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="426" y1="204" x2="508" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="174" y1="138" x2="288" y2="138" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="288" y1="108" x2="288" y2="168" stroke="${p.sage}" stroke-width="3.6"/>
       <line x1="312" y1="108" x2="312" y2="168" stroke="${p.sage}" stroke-width="3.6"/>
       <line x1="312" y1="138" x2="426" y2="138" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="174" y1="270" x2="288" y2="270" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="288" y1="240" x2="288" y2="300" stroke="${p.sage}" stroke-width="3.6"/>
       <line x1="312" y1="240" x2="312" y2="300" stroke="${p.sage}" stroke-width="3.6"/>
       <line x1="312" y1="270" x2="426" y2="270" stroke="${p.stroke}" stroke-width="2.4"/>` +
      mono(300, 90, 'C₁', p.sage, 15) +
      mono(300, 326, 'C₂', p.sage, 15) +
      mono(300, 368, 'PARALLEL CAPACITANCE | Same Voltage V | Charges add', p.muted, 12.5)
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

    'sci-ac-power': (p, { hid, wrap, mono }) => wrap(
      `<polygon points="124,316 456,316 456,102" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
       <polyline points="432,316 432,292 456,292" fill="none" stroke="${p.stroke}" stroke-width="2"/>
       <line x1="124" y1="316" x2="456" y2="102" stroke="${p.accent}" stroke-width="3.4"/>` +
      mono(264, 192, 'Apparent S (kVA)', p.accent, 14, 'end') +
      mono(472, 214, 'Q (kVAR)', p.sage, 14, 'start') +
      mono(290, 346, 'Real Power P (kW)', p.stroke, 14)
    ),

    'sci-ac-pf': (p, { hid, wrap, math, mono }) => wrap(
      `<polygon points="124,316 456,316 456,102" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
       <polyline points="432,316 432,292 456,292" fill="none" stroke="${p.stroke}" stroke-width="2"/>
       <path d="M 196,316 A 72,72 0 0 0 184,277" fill="none" stroke="${p.ochre}" stroke-width="3"/>
       <line x1="124" y1="316" x2="456" y2="316" stroke="${p.sage}" stroke-width="3.4"/>
       <line x1="124" y1="316" x2="456" y2="102" stroke="${p.accent}" stroke-width="3.4"/>` +
      math(216, 304, '&theta;', p.ochre, 22) +
      mono(264, 192, 'S (kVA)', p.accent, 14, 'end') +
      mono(290, 346, 'P (kW)', p.sage, 14) +
      mono(300, 382, 'Phase angle θ links Real Power P to Apparent Power S', p.muted, 12)
    ),

    'sci-ac-impedance': (p, { wrap, mono }) => wrap(
      `<polygon points="124,316 456,316 456,102" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
       <polyline points="432,316 432,292 456,292" fill="none" stroke="${p.stroke}" stroke-width="2"/>
       <line x1="124" y1="316" x2="456" y2="102" stroke="${p.sage}" stroke-width="3.4"/>` +
      mono(264, 192, 'Impedance Z (Ω)', p.sage, 14, 'end') +
      mono(472, 214, 'Reactance X', p.accent, 14, 'start') +
      mono(290, 346, 'Resistance R (Ω)', p.stroke, 14)
    ),

    'sci-gravitation': (p, { wrap, arrow, math, mono }) => wrap(
      `<circle cx="206" cy="204" r="82" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.5"/>
       <circle cx="206" cy="204" r="4" fill="${p.stroke}"/>
       <line x1="206" y1="204" x2="466" y2="204" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 4"/>
       <circle cx="466" cy="204" r="14" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
      arrow(446, 174, 344, 174, 'a', 2.8) +
      mono(206, 232, 'Mass M', p.stroke, 14) +
      mono(396, 158, 'Gravity g', p.accent, 13.5) +
      math(356, 228, 'R', p.stroke, 21) +
      mono(300, 366, 'Center-to-center distance R = R_planet + altitude h', p.muted, 12)
    ),

    'sci-hydro-force': (p, { hid, wrap, arrow, mono }) => wrap(
      `<line x1="112" y1="96" x2="488" y2="96" stroke="${p.sage}" stroke-width="2.6"/>
       <rect x="112" y="96" width="376" height="236" fill="${p.sageSoft}" stroke="none"/>
       <rect x="348" y="168" width="20" height="132" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="244" y1="96" x2="244" y2="234" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>
       <circle cx="358" cy="234" r="5.5" fill="${p.sage}"/>` +
      arrow(256, 234, 340, 234, 'a', 3.2) +
      mono(232, 168, 'h̄', p.sage, 16, 'end') +
      mono(298, 218, 'Force F', p.accent, 14) +
      mono(384, 239, 'Centroid (Area A)', p.stroke, 13, 'start') +
      mono(300, 372, 'Hydrostatic Force F acts on submerged plane area A', p.muted, 12)
    ),

    'sci-hydro-cp': (p, { hid, wrap, arrow, mono }) => wrap(
      `<line x1="112" y1="96" x2="488" y2="96" stroke="${p.sage}" stroke-width="2.6"/>
       <rect x="112" y="96" width="376" height="236" fill="${p.sageSoft}" stroke="none"/>
       <rect x="348" y="168" width="20" height="132" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="256" y1="96" x2="256" y2="234" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="5 4"/>
       <line x1="184" y1="96" x2="184" y2="264" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="5 4"/>
       <circle cx="358" cy="234" r="5" fill="${p.sage}"/>
       <circle cx="358" cy="264" r="5.5" fill="${p.accent}"/>` +
      arrow(264, 264, 340, 264, 'a', 3) +
      mono(246, 168, 'h̄ (c.g.)', p.sage, 13, 'end') +
      mono(174, 196, 'h_p (c.p.)', p.accent, 13, 'end') +
      mono(384, 238, 'c.g.', p.sage, 13, 'start') +
      mono(384, 268, 'c.p. (below c.g.)', p.accent, 13, 'start') +
      mono(300, 372, 'Center of pressure depth h_p always exceeds centroid depth h̄', p.muted, 12)
    ),

    'sci-hydro-curved-v': (p, { hid, wrap, arrow, mono }) => wrap(
      `<line x1="126" y1="102" x2="474" y2="102" stroke="${p.sage}" stroke-width="2.6"/>
       <path d="M 214,102 L 352,102 L 352,196 A 138,138 0 0 1 214,334 Z" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2" stroke-dasharray="6 4"/>
       <path d="M 352,196 A 138,138 0 0 1 214,334 L 392,334 L 392,196 Z" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6"/>` +
      arrow(284, 142, 284, 246, 's', 3.2) +
      mono(284, 128, 'Fluid Volume V', p.ochre, 13.5) +
      mono(304, 200, 'F_cy', p.sage, 15, 'start') +
      mono(300, 376, 'Vertical hydrostatic force equals weight of fluid column V', p.muted, 12)
    ),

    'sci-hydro-curved-r': (p, { hid, wrap, arrow, mono }) => wrap(
      `<path d="M 366,136 A 144,144 0 0 1 222,280 L 408,280 L 408,136 Z" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6"/>` +
      arrow(156, 224, 268, 224, 'k', 2.8) +
      arrow(268, 112, 268, 218, 's', 2.8) +
      arrow(176, 132, 264, 220, 'a', 3.4) +
      mono(194, 246, 'F_cx', p.stroke, 14) +
      mono(284, 152, 'F_cy', p.sage, 14, 'start') +
      mono(188, 174, 'Resultant F_c', p.accent, 14, 'end') +
      mono(300, 356, 'Orthogonal combination of horizontal F_cx & vertical F_cy', p.muted, 12)
    ),

    'sci-ig-rect': (p, { hid, wrap, math, mono }) => wrap(
      `<rect x="190" y="102" width="220" height="196" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="142" y1="200" x2="458" y2="200" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="7 5"/>
       <circle cx="300" cy="200" r="4.5" fill="${p.accent}"/>` +
      math(300, 328, 'b', p.stroke, 22) +
      math(432, 162, 'h', p.accent, 22) +
      mono(300, 374, 'Centroidal Moment of Inertia I_g about neutral axis', p.muted, 12)
    ),

    'sci-ig-tri': (p, { hid, wrap, math, mono }) => wrap(
      `<polygon points="156,312 444,312 300,92" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
       <line x1="126" y1="239" x2="474" y2="239" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="7 5"/>
       <circle cx="300" cy="239" r="5" fill="${p.accent}"/>` +
      math(300, 342, 'b', p.stroke, 22) +
      math(462, 198, 'h', p.stroke, 22) +
      mono(462, 280, 'ȳ = h/3', p.accent, 13, 'start') +
      mono(300, 380, 'Centroidal Moment of Inertia I_g of a Triangle', p.muted, 12)
    ),

    'sci-ig-circle': (p, { hid, wrap, math, mono }) => wrap(
      `<circle cx="300" cy="204" r="118" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="148" y1="204" x2="452" y2="204" stroke="${p.accent}" stroke-width="2.6" stroke-dasharray="7 5"/>
       <circle cx="300" cy="204" r="4.5" fill="${p.accent}"/>` +
      math(300, 188, 'D', p.accent, 22) +
      mono(300, 368, 'Centroidal Moment of Inertia I_g of a Circle', p.muted, 12)
    ),

    'sci-bernoulli': (p, { wrap, arrow, mono }) => wrap(
      `<path d="M 88,214 L 220,214 L 380,126 L 512,126 L 512,174 L 380,174 L 220,276 L 88,276 Z" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
       <line x1="68" y1="322" x2="532" y2="322" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>` +
      arrow(108, 245, 198, 245, 'a', 2.6) +
      arrow(404, 150, 492, 150, 'a', 2.6) +
      mono(154, 198, '1 → P₁, v₁, z₁', p.stroke, 13) +
      mono(446, 112, '2 → P₂, v₂, z₂', p.stroke, 13) +
      mono(346, 268, '+ Head Loss H_L', p.accent, 13) +
      mono(520, 308, 'Datum (z = 0)', p.muted, 12, 'end') +
      mono(300, 376, 'Total Energy Head conserved from section 1 to section 2', p.muted, 12)
    ),

    'sci-pitot': (p, { wrap, arrow, math, mono }) => wrap(
      `<line x1="88" y1="274" x2="512" y2="274" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 4"/>
       <polyline points="204,274 336,274 336,112" fill="none" stroke="${p.stroke}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
       <polyline points="204,274 336,274 336,112" fill="none" stroke="${p.surface}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
       <line x1="336" y1="146" x2="336" y2="274" stroke="${p.accent}" stroke-width="6"/>` +
      arrow(98, 274, 184, 274, 's', 3) +
      arrow(378, 272, 378, 148, 'a', 2.4) +
      mono(142, 254, 'Stream v', p.sage, 14) +
      math(398, 214, 'h', p.accent, 22) +
      mono(300, 356, 'Stagnation rise h measures local stream velocity v', p.muted, 12.5)
    )
  });
})();
