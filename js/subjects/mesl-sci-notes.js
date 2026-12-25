(() => {
  if (!window.MeslData) return;

  const SLIDES = [
    // ==================== ELECTRICAL & AC CIRCUITS (9 SLIDES) ====================
    {
      id: 'sci-charge',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Electric Charge',
      latex: String.raw`Q = It`,
      fallbackHtml: 'Q = I · t',
      legend: [['Q', 'electric charge in Coulombs (1 C = 1 A·s)'], ['I, t', 'steady current (Amperes) and elapsed time (seconds)']],
      trap: 'Convert minutes or hours to SECONDS before multiplying by Amperes to obtain Coulombs.',
      intuition: 'Total charge transferred equals the flow rate of charge (current) times duration.'
    },
    {
      id: 'sci-capacitance',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Capacitance Definition',
      latex: String.raw`C = \frac{Q}{V}`,
      fallbackHtml: 'C = Q / V',
      legend: [['C', 'capacitance in Farads (1 F = 1 C/V)'], ['Q, V', 'stored charge (Coulombs) and voltage across plates (Volts)']],
      trap: 'Capacitance depends on physical plate geometry and dielectric—doubling V doubles Q while C stays constant.',
      intuition: 'Measures how many Coulombs of charge a capacitor stores per Volt of potential difference.'
    },
    {
      id: 'sci-cap-series',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Series Capacitance',
      latex: String.raw`\frac{1}{C_T} = \frac{1}{C_1} + \frac{1}{C_2}`,
      fallbackHtml: '1/C_T = 1/C₁ + 1/C₂',
      legend: [['Series', 'same charge Q on every capacitor; voltages add V_T = V₁ + V₂']],
      trap: 'Capacitors REVERSE the resistor rule: series capacitance is ALWAYS smaller than the smallest individual capacitor.',
      intuition: 'Placing capacitors in series widens the effective dielectric separation gap, reducing capacitance.'
    },
    {
      id: 'sci-cap-parallel',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Parallel Capacitance',
      latex: String.raw`C_T = C_1 + C_2`,
      fallbackHtml: 'C_T = C₁ + C₂',
      legend: [['Parallel', 'same voltage V across all capacitors; stored charges add Q_T = Q₁ + Q₂']],
      trap: 'Parallel capacitances add directly (opposite to parallel resistors).',
      intuition: 'Placing capacitors in parallel combines their plate areas, storing more charge per volt.'
    },
    {
      id: 'sci-transformer-impedance',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Transformer Reflected Impedance',
      latex: String.raw`Z_{\text{in}} = \left(\frac{N_p}{N_s}\right)^2 Z_L`,
      fallbackHtml: 'Z_in = (N_p / N_s)² · Z_L',
      legend: [['Z_in, Z_L', 'primary input impedance and secondary load impedance'], ['N_p / N_s', 'primary-to-secondary turns ratio']],
      trap: 'Never forget to SQUARE the turns ratio (N_p/N_s)²!',
      intuition: 'Voltage scales by N_p/N_s while current scales by N_s/N_p, so Z = V/I scales by the ratio squared.'
    },
    {
      id: 'sci-ac-rms',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'AC Sinusoidal RMS Current',
      latex: String.raw`I_{\text{rms}} = \frac{I_{\max}}{\sqrt{2}}`,
      fallbackHtml: 'I_rms = I_max / √2',
      legend: [['I_max', 'peak amplitude of sinusoidal waveform I(t) = I_max sin(ωt)'], ['I_rms', 'effective DC heating value (≈ 0.7071 I_max; same rule for V_rms)']],
      trap: 'Never plug peak I_max or V_max directly into P = VI or P = I²R—divide by √2 first!',
      intuition: 'Converts an oscillating sine wave into the steady DC value producing identical resistive heating.'
    },
    {
      id: 'sci-ac-power',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'AC Power Triangle (Apparent Power)',
      latex: String.raw`S = \sqrt{P^2 + Q^2}`,
      fallbackHtml: 'S = √(P² + Q²)',
      legend: [['S', 'Apparent Power (kVA)'], ['P, Q', 'Real Power (kW, constant in PF correction) and Reactive Power (kVAR)']],
      trap: 'During power-factor correction, Real Power P (kW) stays CONSTANT while Reactive Power Q drops.',
      intuition: 'Pythagorean hypotenuse combining real working power P and orthogonal reactive power Q.'
    },
    {
      id: 'sci-ac-pf',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'angle',
      title: 'AC Power Factor',
      latex: String.raw`\text{PF} = \cos\theta = \frac{P}{S}`,
      fallbackHtml: 'PF = cos θ = P / S = R / Z',
      legend: [['θ', 'phase angle between voltage and current'], ['P / S', 'ratio of real power (kW) to apparent power (kVA)']],
      trap: 'Also equals R/Z from the similar impedance triangle; inductive loads have lagging PF, capacitive loads have leading PF.',
      intuition: 'Fraction of apparent power actually converted into useful real work.'
    },
    {
      id: 'sci-ac-impedance',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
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
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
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
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Hydrostatic Force on Submerged Plane',
      latex: String.raw`F = \gamma\bar{h}A`,
      fallbackHtml: 'F = γ · h̄ · A',
      legend: [['γ', 'fluid specific weight'], ['h̄', 'vertical depth from free surface to area centroid (inclined → d̄ sin θ)'], ['A', 'submerged gate surface area']],
      trap: 'Always use VERTICAL depth h̄ to the centroid—for inclined gates, h̄ = d̄ sin θ.',
      intuition: 'Total hydrostatic force equals the fluid pressure at the centroid multiplied by total area.'
    },
    {
      id: 'sci-hydro-cp',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Center of Pressure Depth',
      latex: String.raw`h_p = \bar{h} + \frac{I_g}{A\bar{h}}`,
      fallbackHtml: 'h_p = h̄ + I_g / (A h̄)',
      legend: [['h_p', 'depth to center of pressure (inclined → d_p = d̄ + I_g / (A d̄))'], ['I_g', 'centroidal geometric moment of inertia of the submerged area']],
      trap: 'The center of pressure (c.p.) is ALWAYS strictly BELOW the centroid (c.g.) because pressure increases with depth.',
      intuition: 'Heavier pressure on the deeper lower half shifts the resultant force downward by I_g/(A h̄).'
    },
    {
      id: 'sci-hydro-curved-v',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Curved Surface Vertical Hydrostatic Force',
      latex: String.raw`F_{cy} = \gamma V`,
      fallbackHtml: 'F_cy = γ · V (real or imaginary volume)',
      legend: [['V', 'real fluid volume above curve (F_cy down) or imaginary volume to free surface (F_cy up)']],
      trap: 'When water lies UNDERNEATH a curved gate, F_cy pushes UPWARD using the IMAGINARY volume above the curve.',
      intuition: 'Vertical hydrostatic load equals the weight of the liquid column directly above the curved surface.'
    },
    {
      id: 'sci-hydro-curved-r',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Curved Surface Resultant Force',
      latex: String.raw`F_c = \sqrt{F_{cx}^2 + F_{cy}^2}`,
      fallbackHtml: 'F_c = √(F_cx² + F_cy²)',
      legend: [['F_cx', 'horizontal hydrostatic force on the vertical projected area (γ h̄ A_proj)'], ['F_cy', 'vertical weight-column force (γV)']],
      trap: 'Compute F_cx on the flat vertical projection first, then combine orthogonally with F_cy.',
      intuition: 'Avoids 3D surface integration by combining horizontal and vertical force components.'
    },
    {
      id: 'sci-ig-rect',
      subject: 'math', topics: ['sci-fluids-shop', 'sci-statics'], category: '2d', measure: 'area',
      title: 'Moment of Inertia (Rectangle)',
      latex: String.raw`I_g = \frac{bh^3}{12}`,
      fallbackHtml: 'I_g = b h³ / 12',
      legend: [['b', 'base width parallel to the centroidal axis'], ['h', 'height PERPENDICULAR to the centroidal axis (cubed)']],
      trap: 'ALWAYS cube the dimension perpendicular to the axis (h, never b).',
      intuition: 'Second moment of area measuring resistance to bending or hydrostatic pressure shift.'
    },
    {
      id: 'sci-ig-tri',
      subject: 'math', topics: ['sci-fluids-shop', 'sci-statics'], category: '2d', measure: 'area',
      title: 'Moment of Inertia (Triangle)',
      latex: String.raw`I_g = \frac{bh^3}{36}`,
      fallbackHtml: 'I_g = b h³ / 36 (centroid ȳ = h / 3 from base)',
      legend: [['b, h', 'base width and perpendicular altitude'], ['ȳ', 'centroid sits at h/3 from base (2h/3 from apex)']],
      trap: 'I_g = bh³/36 is about the CENTROID; about the base it is bh³/12.',
      intuition: 'Narrower top taper concentrates area nearer the centroid, cutting I_g to 1/3 of a rectangle.'
    },
    {
      id: 'sci-ig-circle',
      subject: 'math', topics: ['sci-fluids-shop', 'sci-statics'], category: '2d', measure: 'area',
      title: 'Moment of Inertia (Circle)',
      latex: String.raw`I_g = \frac{\pi D^4}{64}`,
      fallbackHtml: 'I_g = π D⁴ / 64 = π r⁴ / 4',
      legend: [['D', 'circle diameter (2r)'], ['Semi / Quarter', '0.11 r⁴ and 0.055 r⁴ (ȳ = 4r/(3π)); Ellipse → πab³/4']],
      trap: 'In terms of radius r, πD⁴/64 = πr⁴/4—do not mix D and r.',
      intuition: 'Symmetric about every diameter through the center.'
    },
    {
      id: 'sci-bernoulli',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Bernoulli Energy Equation',
      latex: String.raw`\frac{P_1}{\gamma} + \frac{v_1^2}{2g} + z_1 = \frac{P_2}{\gamma} + \frac{v_2^2}{2g} + z_2 + h_L`,
      fallbackHtml: 'P₁/γ + v₁²/(2g) + z₁ = P₂/γ + v₂²/(2g) + z₂ + h_L',
      legend: [['P/γ, v²/2g, z', 'pressure head, velocity head, and elevation head'], ['h<sub>L</sub>', 'head loss added on the downstream side (point 2)']],
      trap: 'Always track flow direction 1 → 2 so head loss h_L is placed on the downstream side (2).',
      intuition: 'Conservation of mechanical energy per unit weight of flowing fluid.'
    },
    {
      id: 'sci-pitot',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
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

})();
