(() => {
  if (!window.FormulaRegistry || !window.MeslData) return;

  window.FormulaRegistry.registerSubject({
    id: 'eng-sciences',
    name: 'Engineering Sciences',
    shortName: 'Eng Sciences',
    status: 'active',
    topics: [
      { id: 'sci-statics',     name: 'Statics & Friction',   group: 'Mechanics & Motion' },
      { id: 'sci-dynamics',    name: 'Dynamics & Energy',    group: 'Mechanics & Motion' },
      { id: 'sci-thermo-ee',   name: 'Thermo & Circuits',    group: 'Thermo, Fluids & Shop' },
      { id: 'sci-fluids-shop', name: 'Fluids, Beams & Shop', group: 'Thermo, Fluids & Shop' }
    ]
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerTopicVisuals === 'function') {
    window.MeslDiagrams.registerTopicVisuals({
      'sci-statics': {
        tint: 'tint-indigo',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="30" x2="32" y2="30"/><line x1="8" y1="30" x2="27" y2="11"/><polyline points="21,11 27,11 27,17"/></svg>'
      },
      'sci-dynamics': {
        tint: 'tint-rose',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="5" y1="31" x2="35" y2="31"/><path d="M 8,31 Q 20,6 32,31"/></svg>'
      },
      'sci-thermo-ee': {
        tint: 'tint-amber',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,20 12,20 15,12 19,28 23,12 27,28 30,20 34,20"/></svg>'
      },
      'sci-fluids-shop': {
        tint: 'tint-emerald',
        svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M 6,12 L 16,12 L 20,16 L 24,12 L 34,12 M 6,28 L 16,28 L 20,24 L 24,28 L 34,28"/></svg>'
      }
    });
  }

  const SLIDES = [
    // ==================== STATICS & FRICTION (5 SLIDES) ====================
    {
      id: 'sci-force-x',
      subject: 'eng-sciences', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Horizontal Force Component',
      latex: String.raw`F_x = F\cos\theta`,
      fallbackHtml: 'Fₓ = F cos θ',
      legend: [['F', 'magnitude of the applied force'], ['θ', 'angle measured from the horizontal x-axis']],
      trap: 'If θ is measured from the VERTICAL axis instead of horizontal, swap cos and sin (Fₓ = F sin θ).',
      intuition: 'Projects force F onto the horizontal axis so 2D forces sum as plain scalars.'
    },
    {
      id: 'sci-force-y',
      subject: 'eng-sciences', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Vertical Force Component',
      latex: String.raw`F_y = F\sin\theta`,
      fallbackHtml: 'Fᵧ = F sin θ',
      legend: [['F', 'magnitude of the applied force'], ['θ', 'angle measured from the horizontal x-axis']],
      trap: 'Static equilibrium requires ΣFₓ = 0, ΣFᵧ = 0, and ΣM = 0 simultaneously.',
      intuition: 'Projects force F onto the vertical y-axis.'
    },
    {
      id: 'sci-force-res',
      subject: 'eng-sciences', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Resultant Force Magnitude',
      latex: String.raw`R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}`,
      fallbackHtml: 'R = √[(ΣFₓ)² + (ΣFᵧ)²]',
      legend: [['ΣFₓ, ΣFᵧ', 'algebraic sums of all horizontal and vertical force components'], ['tan θ_R', 'ΣFᵧ / ΣFₓ gives resultant direction']],
      trap: 'For two concurrent forces with included angle α between their tails, Cosine Law uses +2F₁F₂ cos α.',
      intuition: 'Pythagorean combination of the net horizontal and vertical force sums.'
    },
    {
      id: 'sci-friction-block',
      subject: 'eng-sciences', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Dry Block Friction',
      latex: String.raw`F_r = fN`,
      fallbackHtml: 'F_r = f · N',
      legend: [['F_r', 'frictional force opposing impending or actual motion'], ['f (μ)', 'coefficient of static or kinetic friction'], ['N', 'normal reaction force perpendicular to surface']],
      trap: 'Normal force N does NOT always equal weight W—sum perpendicular forces (ΣF_⊥ = 0) on inclines or angled pulls.',
      intuition: 'Friction scales strictly with normal pressing force N, independent of contact area.'
    },
    {
      id: 'sci-belt-friction',
      subject: 'eng-sciences', topics: ['sci-statics'], category: '2d', measure: 'angle',
      title: 'Belt Friction Equation',
      latex: String.raw`\frac{F_1}{F_2} = e^{f\theta}`,
      fallbackHtml: 'F₁ / F₂ = e^(fθ)',
      legend: [['F₁, F₂', 'tight-side tension (F₁ > F₂) and slack-side tension'], ['f', 'belt-to-pulley friction coefficient'], ['θ', 'angle of contact wrap in RADIANS (1 turn = 2π rad)']],
      trap: 'Angle of contact θ MUST be in RADIANS, never degrees! Convert via θ_rad = θ_deg × π/180.',
      intuition: 'Each tiny arc dθ multiplies tension by a constant percentage, compounding exponentially around the pulley.'
    },

    // ==================== DYNAMICS & ENERGY (21 SLIDES) ====================
    {
      id: 'sci-rect-vf',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Velocity–Time',
      latex: String.raw`v_f = v_o \pm at`,
      fallbackHtml: 'v_f = v_o ± at',
      legend: [['v_o, v_f', 'initial and final velocities'], ['a (or g)', 'constant acceleration (g = 9.81 m/s² or 32.2 ft/s²)']],
      trap: 'Use − when decelerating or rising upward against gravity (v_f = 0 at peak height).',
      intuition: 'Constant acceleration adds (or removes) velocity linearly with elapsed time t.'
    },
    {
      id: 'sci-rect-v2',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Velocity–Displacement',
      latex: String.raw`v_f^2 = v_o^2 \pm 2aS`,
      fallbackHtml: 'v_f² = v_o² ± 2aS',
      legend: [['S', 'linear displacement along motion path'], ['a (or g)', 'constant acceleration']],
      trap: 'Time-independent kinematic equation—ideal whenever elapsed time t is neither given nor requested.',
      intuition: 'Directly reflects Work–Energy: multiplying by ½m converts this into ΔKE = F·S.'
    },
    {
      id: 'sci-rect-s',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Displacement–Time',
      latex: String.raw`S = v_o t \pm \frac{1}{2}at^2`,
      fallbackHtml: 'S = v_o t ± (1/2)at²',
      legend: [['S', 'displacement during time interval t'], ['v_o, a', 'initial velocity and constant acceleration']],
      trap: 'Match length and time units strictly (m/s with s, or ft/s with s).',
      intuition: 'Equals the trapezoid area under a linear velocity–time graph.'
    },
    {
      id: 'sci-circ-w',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'angle',
      title: 'Rotational Angular Velocity',
      latex: String.raw`\omega_f = \omega_o \pm \alpha t`,
      fallbackHtml: 'ω_f = ω_o ± αt',
      legend: [['ω_o, ω_f', 'initial and final angular velocities (rad/s or rev/s)'], ['α', 'constant angular acceleration']],
      trap: 'Never mix rpm with seconds—divide rpm by 60 for rev/s, or multiply by 2π/60 for rad/s.',
      intuition: 'Mirrors rectilinear v_f = v_o ± at 1-to-1 in rotational coordinates.'
    },
    {
      id: 'sci-circ-v',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Tangential Rim Velocity',
      latex: String.raw`v = \pi DN`,
      fallbackHtml: 'v = πDN = 2πrN',
      legend: [['D', 'rotating diameter (2r)'], ['N', 'rotational speed in rev/s (divide rpm by 60)']],
      trap: 'Convert rpm to rps (÷ 60) to get m/s or ft/s; keep rpm for m/min or ft/min.',
      intuition: 'One revolution travels circumference πD, so N revolutions per second travel πDN.'
    },
    {
      id: 'sci-circ-an',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Normal (Centripetal) Acceleration',
      latex: String.raw`a_N = \frac{v^2}{r}`,
      fallbackHtml: 'a_N = v² / r',
      legend: [['v', 'tangential speed along circular path'], ['r', 'radius of curvature (directed inward toward center)']],
      trap: 'Total acceleration on a speeding curve combines normal and tangential components: a = √(a_N² + a_T²).',
      intuition: 'Even at constant speed, turning inward continuously changes the velocity vector direction.'
    },
    {
      id: 'sci-proj-time',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Total Flight Time',
      latex: String.raw`T = \frac{2v_o\sin\theta}{g}`,
      fallbackHtml: 'T = 2 v_o sin θ / g',
      legend: [['v_o, θ', 'launch speed and elevation angle'], ['T', 'total time to return to launch elevation']],
      trap: 'Valid ONLY for level ground (equal launch and landing elevations); time to peak is half: T/2.',
      intuition: 'Symmetrical rise and fall times each equal (v_o sin θ)/g.'
    },
    {
      id: 'sci-proj-range',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Horizontal Range',
      latex: String.raw`R = \frac{v_o^2\sin 2\theta}{g}`,
      fallbackHtml: 'R = v_o² sin(2θ) / g',
      legend: [['R', 'maximum level-ground horizontal distance (peaking at θ = 45°)'], ['v_o, θ', 'launch speed and elevation angle']],
      trap: 'Applies ONLY when launch and landing elevations are equal! For elevated launches use the trajectory equation y(x).',
      intuition: 'Product of constant horizontal speed (v_o cos θ) and total flight time T.'
    },
    {
      id: 'sci-proj-height',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Maximum Height',
      latex: String.raw`H = \frac{v_o^2\sin^2\theta}{2g}`,
      fallbackHtml: 'H = v_o² sin²θ / (2g)',
      legend: [['H', 'vertical apex height above launch point (where v_y = 0)'], ['v_o sin θ', 'initial vertical velocity component']],
      trap: 'Square sin θ (NOT sin 2θ as in Range).',
      intuition: 'Follows directly from v_y² = v_oy² − 2gH with v_y = 0 at the peak.'
    },
    {
      id: 'sci-proj-traj',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Trajectory Equation',
      latex: String.raw`y = x\tan\theta - \frac{gx^2}{2v_o^2\cos^2\theta}`,
      fallbackHtml: 'y = x tan θ − g x² / (2 v_o² cos²θ)',
      legend: [['(x, y)', 'horizontal and vertical coordinates relative to launch point'], ['v_o, θ', 'launch speed and angle']],
      trap: 'When landing BELOW the launch height (e.g., cliff), plug in a NEGATIVE y value!',
      intuition: 'Eliminates time t between x = (v_o cos θ)t and y = (v_o sin θ)t − ½gt², revealing a parabola.'
    },
    {
      id: 'sci-ref',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: "Newton's 2nd Law & Reverse Effective Force",
      latex: String.raw`F_R = \frac{W}{g}a`,
      fallbackHtml: 'F_R = m·a = (W / g)·a',
      legend: [['W / g', 'mass m (kg in SI with g = 9.81; slugs in English with g = 32.2)'], ['F_R', 'inertial force opposing acceleration']],
      trap: 'In English units, pounds (lb) is WEIGHT W—always divide W by 32.2 ft/s² to get mass in slugs.',
      intuition: "D'Alembert's principle adds F_R opposing acceleration so dynamic systems solve like plain statics (ΣF = 0)."
    },
    {
      id: 'sci-work',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Mechanical Work',
      latex: String.raw`W = (F\cos\theta)S`,
      fallbackHtml: 'W = (F cos θ) · S',
      legend: [['F cos θ', 'force component parallel to displacement S'], ['W', 'work done in Joules (N·m) or ft·lb']],
      trap: 'Forces perpendicular to motion (θ = 90°, such as normal force N) do ZERO mechanical work.',
      intuition: 'Only the portion of force pushing along the actual travel direction transfers energy.'
    },
    {
      id: 'sci-pe',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Gravitational Potential Energy',
      latex: String.raw`PE = mgh`,
      fallbackHtml: 'PE = m · g · h',
      legend: [['m, g', 'mass and gravitational acceleration (mg = Weight W)'], ['h', 'elevation above chosen reference datum']],
      trap: 'In English units, W·h (lb·ft) already includes g—do not multiply lb by 32.2 again.',
      intuition: 'Stored work required to lift weight mg vertically to height h.'
    },
    {
      id: 'sci-ke',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Translational Kinetic Energy',
      latex: String.raw`KE = \frac{1}{2}mv^2`,
      fallbackHtml: 'KE = (1/2) m v²',
      legend: [['m', 'mass (kg or slugs = W/32.2)'], ['v', 'linear speed (m/s or ft/s)']],
      trap: 'Doubling speed quadruples kinetic energy because velocity is squared.',
      intuition: 'Work required to accelerate mass m from rest up to speed v.'
    },
    {
      id: 'sci-ke-rot',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Rotational Kinetic Energy',
      latex: String.raw`KE_{\text{rot}} = \frac{1}{2}I\omega^2`,
      fallbackHtml: 'KE_rot = (1/2) I ω²',
      legend: [['I', 'mass moment of inertia (kg·m²)'], ['ω', 'angular velocity in RADIANS per second']],
      trap: 'ω MUST be in rad/s (multiply rpm by 2π/60), never rpm.',
      intuition: 'Rotational counterpart of ½mv² replacing mass m with I and speed v with ω.'
    },
    {
      id: 'sci-power-rot',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Rotating Shaft Power',
      latex: String.raw`P = 2\pi TN`,
      fallbackHtml: 'P = 2π T N',
      legend: [['T', 'shaft torque (N·m or lb·ft)'], ['N', 'rotational speed (rev/s for Watts; 1 hp = 0.746 kW = 33,000 ft·lb/min)']],
      trap: 'Divide rpm by 60 so N is in rev/s when computing Watts (N·m/s) from torque in N·m.',
      intuition: 'Linear power P = Fv translated to a rotating shaft (P = Tω = 2πTN).'
    },
    {
      id: 'sci-impulse',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Impulse–Momentum Theorem',
      latex: String.raw`Ft = m(v_f - v_o)`,
      fallbackHtml: 'F · t = m(v_f − v_o)',
      legend: [['Ft', 'linear impulse (average force × impact duration)'], ['m(v_f − v_o)', 'change in linear momentum Δp']],
      trap: 'Velocities are signed vectors—if a ball rebounds backward, v_f has the OPPOSITE sign to v_o!',
      intuition: 'A net force acting over time t produces an equal change in linear momentum.'
    },
    {
      id: 'sci-momentum',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Conservation of Linear Momentum',
      latex: String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`,
      fallbackHtml: 'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′',
      legend: [['v₁, v₂', 'signed velocities before collision'], ['v₁′, v₂′', 'signed velocities after collision']],
      trap: 'Assign + to one direction and − to the opposite before plugging in speeds.',
      intuition: 'Internal collision forces cancel in equal-opposite pairs so total system momentum stays constant.'
    },
    {
      id: 'sci-restitution',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Coefficient of Restitution',
      latex: String.raw`e = \left|\frac{v_1' - v_2'}{v_1 - v_2}\right|`,
      fallbackHtml: 'e = |(v₁′ − v₂′) / (v₁ − v₂)|',
      legend: [['e = 1', 'perfectly elastic impact (kinetic energy conserved)'], ['e = 0', 'perfectly plastic impact (bodies stick together)']],
      trap: 'Relative velocity of separation divided by relative velocity of approach—watch velocity signs.',
      intuition: 'Measures the bounciness of an impact on a 0 to 1 scale.'
    },
    {
      id: 'sci-centrifugal',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Centrifugal Force',
      latex: String.raw`F_c = \frac{mv^2}{r}`,
      fallbackHtml: 'F_c = mv² / r = Wv² / (gr)',
      legend: [['m, v, r', 'mass, tangential speed, and turn radius'], ['Vertical loop', 'T_top = F_c − W (min at v = √gr) · T_bot = F_c + W']],
      trap: 'At the top of a vertical loop, gravity aids inward pull so tension is F_c − W; at the bottom it is F_c + W.',
      intuition: 'Inward centripetal force required to bend mass m continuously along radius r.'
    },
    {
      id: 'sci-banking',
      subject: 'eng-sciences', topics: ['sci-dynamics', 'sci-statics'], category: '2d', measure: 'angle',
      title: 'Banked Highway Curve (With Friction)',
      latex: String.raw`\frac{v^2}{gR} = \frac{\tan\theta + f}{1 - f\tan\theta}`,
      fallbackHtml: 'v² / (gR) = (tan θ + f) / (1 − f tan θ)',
      legend: [['θ', 'road superelevation (banking) angle'], ['f', 'side-thrust friction coefficient (f = 0 for ideal bank: tan θ = v²/gR)'], ['R', 'horizontal curve radius']],
      trap: 'Equivalent to tan(θ + φ) = v²/(gR) where tan φ = f. For an unbanked flat curve (θ = 0), f = v²/(gR).',
      intuition: 'Tilting the road aims part of the normal force inward to supply centripetal force.'
    },

    // ==================== THERMO & CIRCUITS (10 SLIDES) ====================
    {
      id: 'sci-specific-heat',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Sensible Heat Transfer',
      latex: String.raw`Q = mc_p(t_2 - t_1)`,
      fallbackHtml: 'Q = m · c_p · (t₂ − t₁)',
      legend: [['m, c_p', 'mass and specific heat (water: 4.187 kJ/kg·K = 1 Btu/lb·°R)'], ['Calorimetry', 'Q_gain = Q_loss → m₁c_p1(t_e − t₁) = m₂c_p2(t₂ − t_e)']],
      trap: 'Always write Δt as (higher − lower) on both sides of a calorimetry mixture balance.',
      intuition: 'Sensible heat raises temperature without changing phase.'
    },
    {
      id: 'sci-latent-heat',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Latent Heat of Phase Change',
      latex: String.raw`Q_L = mL`,
      fallbackHtml: 'Q_L = m · L',
      legend: [['L_f (water)', 'fusion = 334–335 kJ/kg (144 Btu/lb) at 0°C'], ['L_v (water)', 'vaporization = 2257 kJ/kg (970 Btu/lb) at 100°C']],
      trap: 'Temperature stays CONSTANT during melting and boiling—NEVER multiply latent heat L by Δt!',
      intuition: 'Breaks intermolecular bonds during a phase transition at flat temperature.'
    },
    {
      id: 'sci-thermal-lin',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Linear Thermal Expansion',
      latex: String.raw`\Delta L = k_L L_0(t_2 - t_1)`,
      fallbackHtml: 'ΔL = k_L · L₀ · (t₂ − t₁)',
      legend: [['k_L (steel)', '11.7 × 10⁻⁶ /°C = 6.5 × 10⁻⁶ /°F'], ['L₀', 'original length at temperature t₁']],
      trap: 'Check whether the question asks for the CHANGE ΔL or the FINAL length L_f = L₀ + ΔL.',
      intuition: 'Heating widens atomic spacing uniformly in proportion to original length and Δt.'
    },
    {
      id: 'sci-thermal-vol',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'volume',
      title: 'Volumetric Thermal Expansion',
      latex: String.raw`\Delta V = k_V V_1(t_2 - t_1)`,
      fallbackHtml: 'ΔV = k_V · V₁ · (t₂ − t₁)',
      legend: [['k_V', 'volumetric expansion coefficient (≈ 3 k_L for isotropic solids)'], ['V₁', 'initial volume at t₁']],
      trap: 'For isotropic solids, k_V ≈ 3 k_L (three perpendicular expansion directions).',
      intuition: 'Expanding along x, y, and z simultaneously triples the linear expansion rate.'
    },
    {
      id: 'sci-ohms-law',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: "Ohm's Law",
      latex: String.raw`V = IR`,
      fallbackHtml: 'V = I · R',
      legend: [['V', 'voltage / potential difference (Volts)'], ['I, R', 'electric current (Amperes) and resistance (Ohms)']],
      trap: 'In linear resistors, voltage drop is directly proportional to current through the element.',
      intuition: 'Voltage pushes current through electrical resistance.'
    },
    {
      id: 'sci-elec-power',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Electric Power',
      latex: String.raw`P = VI`,
      fallbackHtml: 'P = V · I = I²R = V²/R',
      legend: [['P', 'electrical power in Watts (1 W = 1 J/s)'], ['Energy E', 'P·t = VIt (Joules)']],
      trap: 'Substituting V = IR gives P = I²R (best for series) and P = V²/R (best for parallel).',
      intuition: 'Rate at which electrical energy is delivered or dissipated per second.'
    },
    {
      id: 'sci-wire-res',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Conductor Wire Resistance',
      latex: String.raw`R = \rho\frac{L}{A}`,
      fallbackHtml: 'R = ρ · L / A',
      legend: [['ρ', 'material resistivity (Ω·m or Ω·CM/ft)'], ['L, A', 'conductor length and cross-sectional area']],
      trap: 'Stretching a wire to k times its length at constant volume shrinks A by k, multiplying R by k²!',
      intuition: 'Longer wires add more obstacle path (R ∝ L); wider areas open more parallel lanes (R ∝ 1/A).'
    },
    {
      id: 'sci-circ-mils',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Circular Mils Wire Area',
      latex: String.raw`A_{\text{CM}} = (1000\,d_{\text{in}})^2`,
      fallbackHtml: 'A_CM = (1000 · d_in)² = d_mils²',
      legend: [['d_in', 'wire diameter in inches (1 mil = 0.001 in)'], ['A_CM', 'cross-sectional area in circular mils']],
      trap: '1 circular mil is already a circular unit—do NOT multiply by π/4!',
      intuition: 'Avoids π in wire gauge tables by defining 1 CM as the area of a 1-mil diameter circle.'
    },
    {
      id: 'sci-res-series',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Series Resistance (and Inductance)',
      latex: String.raw`R_T = R_1 + R_2`,
      fallbackHtml: 'R_T = R₁ + R₂ (same rule for inductors L)',
      legend: [['Series', 'same current I through all elements; voltages add V_T = V₁ + V₂']],
      trap: 'Inductors (L) combine identically to resistors; capacitors (C) follow the opposite rule.',
      intuition: 'Stacking resistors end-to-end forces current through every obstacle sequentially.'
    },
    {
      id: 'sci-res-parallel',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Parallel Resistance (and Inductance)',
      latex: String.raw`\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2}`,
      fallbackHtml: '1/R_T = 1/R₁ + 1/R₂',
      legend: [['Parallel', 'same voltage V across all branches; currents add I_T = I₁ + I₂']],
      trap: 'Total parallel resistance R_T is ALWAYS strictly smaller than the smallest individual branch resistor.',
      intuition: 'Parallel branches open extra bypass lanes, lowering total opposition to current.'
    },

    // ==================== FLUIDS, BEAMS & SHOP (14 SLIDES) ====================
    {
      id: 'sci-press-head',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Hydrostatic Pressure & Head',
      latex: String.raw`P = \gamma h`,
      fallbackHtml: 'P = γ · h',
      legend: [['γ (w)', 'specific weight = SG × γ_water (water: 9.81 kN/m³ = 62.4 lb/ft³)'], ['h', 'vertical depth / pressure head']],
      trap: 'Using γ = 9.81 kN/m³ with h in meters gives pressure P directly in kPa.',
      intuition: 'Static fluid pressure equals the weight of a unit-area fluid column of height h.'
    },
    {
      id: 'sci-vel-head',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Torricelli Jet Velocity',
      latex: String.raw`v = \sqrt{2gh}`,
      fallbackHtml: 'v = √(2gh)',
      legend: [['h', 'free-surface head above the orifice'], ['v', 'ideal jet exit velocity (multiply by C_v for actual)']],
      trap: 'Matches free-fall speed from height h; rearranging gives velocity head h_v = v²/(2g).',
      intuition: 'Converts static pressure head completely into kinetic velocity head.'
    },
    {
      id: 'sci-flow-rate',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Volume Flow Rate (Discharge)',
      latex: String.raw`Q = C_d Av`,
      fallbackHtml: 'Q = C_d · A · v = ṁ / ρ',
      legend: [['A, v', 'cross-sectional area and mean velocity'], ['C_d', 'discharge coefficient (C_d = 1 for ideal pipe flow)']],
      trap: 'Also equals mass flow rate divided by density (Q = ṁ/ρ).',
      intuition: 'Swept fluid volume passing cross-section A every second.'
    },
    {
      id: 'sci-jet-power',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'area',
      title: 'Hydraulic Jet Power',
      latex: String.raw`P_{\text{jet}} = \gamma Qh`,
      fallbackHtml: 'P_jet = γ · Q · h',
      legend: [['γ, Q', 'specific weight (kN/m³) and volume flow rate (m³/s)'], ['h', 'total head (m) → gives P directly in kW']],
      trap: 'Watch kN vs N: γ in kN/m³ × Q in m³/s × h in m yields kW directly!',
      intuition: 'Weight flow rate (γQ) multiplied by energy per unit weight (h).'
    },
    {
      id: 'sci-boyle',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: "Boyle's Law (Isothermal Underwater Gas)",
      latex: String.raw`P_1V_1 = P_2V_2`,
      fallbackHtml: 'P₁ V₁ = P₂ V₂ (T = const)',
      legend: [['P₁, P₂', 'ABSOLUTE pressures (P_abs = γh + P_atm; P_atm = 101.325 kPa = 14.7 psi)'], ['V₁, V₂', 'gas bubble or inverted-cylinder volumes']],
      trap: 'Keyword "slowly" (or no T given) means isothermal. ALWAYS add P_atm to gage pressure γh!',
      intuition: 'At constant temperature, halving absolute pressure doubles gas volume.'
    },
    {
      id: 'sci-combined-gas',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Combined Ideal Gas Law',
      latex: String.raw`\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}`,
      fallbackHtml: 'P₁V₁ / T₁ = P₂V₂ / T₂',
      legend: [['P₁, P₂', 'ABSOLUTE pressures (never gage alone)'], ['T₁, T₂', 'ABSOLUTE temperatures in K (°C + 273) or °R (°F + 460)']],
      trap: 'NEVER plug °C or °F directly into gas laws—always convert to Kelvin or Rankine first.',
      intuition: 'Links pressure, volume, and temperature states for any fixed mass of ideal gas.'
    },
    {
      id: 'sci-darcy',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Pipe Head Loss (Darcy–Weisbach)',
      latex: String.raw`h_L = \frac{fLv^2}{2gD}`,
      fallbackHtml: 'h_L = f L v² / (2gD)',
      legend: [['f', 'Darcy friction factor (≈ 0.02; 4× Fanning/Morse f)'], ['L, D, v', 'pipe length, internal diameter, and mean velocity']],
      trap: 'Pressure drop along the pipe is simply ΔP = γ·h_L.',
      intuition: 'Friction head loss scales with L/D and velocity head v²/(2g).'
    },
    {
      id: 'sci-morse',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Pipe Head Loss (Morse / Fanning)',
      latex: String.raw`h_L = \frac{2fLv^2}{gD}`,
      fallbackHtml: 'h_L = 2 f L v² / (gD)',
      legend: [['f', 'Morse/Fanning friction factor (1/4 of Darcy f; ≈ 0.005)'], ['L, D, v', 'pipe length, diameter, and velocity']],
      trap: 'Check which friction factor convention is given: Morse multiplies by 2/(gD) whereas Darcy divides by 2gD.',
      intuition: 'Identical physics to Darcy–Weisbach using the Fanning shear-stress friction factor.'
    },
    {
      id: 'sci-continuity',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Fluid Continuity Equation',
      latex: String.raw`A_1v_1 = A_2v_2`,
      fallbackHtml: 'A₁ v₁ = A₂ v₂',
      legend: [['A₁, A₂', 'pipe cross-sectional areas (so v₁/v₂ = (D₂/D₁)²)'], ['v₁, v₂', 'mean velocities at sections 1 and 2']],
      trap: 'Velocity ratios scale with the SQUARE of diameter ratios—halving pipe diameter quadruples fluid velocity!',
      intuition: 'Incompressible mass conservation: volume entering per second equals volume leaving per second.'
    },
    {
      id: 'sci-venturi',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Horizontal Venturi Meter',
      latex: String.raw`\frac{P_1 - P_2}{\gamma} = \frac{v_2^2 - v_1^2}{2g}`,
      fallbackHtml: '(P₁ − P₂) / γ = (v₂² − v₁²) / (2g)',
      legend: [['1, 2', 'wide inlet (1) and constricted throat (2)'], ['Venturi', 'measures VOLUME flow rate Q (Pitot tube measures velocity v)']],
      trap: 'For a vertical downward Venturi, subtract elevation drop h on the right-hand side.',
      intuition: 'Accelerating flow through a narrower throat trades static pressure head for velocity head.'
    },
    {
      id: 'sci-buoyancy',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Archimedes Principle (Buoyant Force)',
      latex: String.raw`F_b = \gamma V_d`,
      fallbackHtml: 'F_b = γ · V_d',
      legend: [['γ', 'specific weight of displaced fluid (SG_F × γ_water)'], ['V_d', 'displaced (submerged) volume (Floating: W = F_b; Submerged: W = R + F_b)']],
      trap: 'For a floating body, submerged fraction V_d/V_o equals SG_object / SG_fluid directly.',
      intuition: 'Upward buoyant force always equals the weight of the fluid displaced by the submerged volume.'
    },
    {
      id: 'sci-beam-ss-udl',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'area',
      title: 'Simply Supported Beam Max Moment (UDL)',
      latex: String.raw`M_{\max} = \frac{wL^2}{8}`,
      fallbackHtml: 'M_max = wL² / 8 (Mid-span point load: PL / 4)',
      legend: [['w', 'uniform distributed load per unit length (N/m or lb/ft)'], ['L', 'total beam span length']],
      trap: 'Occurs at mid-span; for a concentrated mid-span point load P instead of UDL, M_max = PL/4.',
      intuition: 'Support reactions wL/2 and distributed load centroid balance to peak bending moment at the center.'
    },
    {
      id: 'sci-beam-cant-udl',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'area',
      title: 'Cantilever Beam Max Moment (UDL)',
      latex: String.raw`M_{\max} = \frac{wL^2}{2}`,
      fallbackHtml: 'M_max = wL² / 2 (End point load: PL)',
      legend: [['w, L', 'uniform distributed load and cantilever span length'], ['End load', 'M_max = PL at fixed wall (mid-span load: PL/2)']],
      trap: 'Notice the 4× ratio: a cantilever under UDL carries wL²/2—four times a simply supported beam (wL²/8)!',
      intuition: 'Total load wL acts at midpoint L/2 from the fixed wall, creating wall moment (wL)(L/2) = wL²/2.'
    },
    {
      id: 'sci-milling-time',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Machine Shop Milling Time',
      latex: String.raw`t_{\text{mill}} = \frac{L}{Z \cdot N \cdot f}`,
      fallbackHtml: 't_mill = L / (Z · N · f)',
      legend: [['L', 'total cut length'], ['Z, N, f', 'cutter teeth Z, spindle speed N (rpm), and feed per tooth f (hacksaw: Z = 1)']],
      trap: 'Keep length units consistent between L and feed f; a hacksaw makes 1 cutting stroke per revolution (t = L/(Nf)).',
      intuition: 'Divides total cut length by the linear table feed rate (Z·N·f).'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'sci-force-x': (p, { wrap, arrow, math, mono }) => wrap(
      `<line x1="116" y1="304" x2="366" y2="304" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="366" y1="304" x2="452" y2="152" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>
       <line x1="202" y1="152" x2="452" y2="152" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
      arrow(116, 304, 360, 304, 'k', 2.8) +
      arrow(116, 304, 200, 156, 's', 2.8) +
      arrow(116, 304, 448, 156, 'a', 3.2) +
      `<path d="M 186,304 A 70,70 0 0 0 151,243" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>` +
      mono(244, 330, 'F₁', p.stroke, 15) +
      mono(138, 218, 'F₂', p.sage, 15, 'end') +
      mono(322, 198, 'Resultant R', p.accent, 14) +
      math(194, 286, '&theta;', p.ochre, 20) +
      mono(300, 380, 'Static Equilibrium: ΣF_h = 0 · ΣF_v = 0 · ΣM = 0', p.muted, 12)
    ),

    'sci-friction-block': (p, { wrap, arrow, mono }) => wrap(
      `<line x1="78" y1="266" x2="522" y2="266" stroke="${p.stroke}" stroke-width="3"/>
       <rect x="210" y="170" width="160" height="96" rx="8" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
      arrow(290, 96, 290, 164, 'k', 2.6) +
      arrow(290, 344, 290, 274, 's', 2.6) +
      arrow(386, 174, 502, 174, 'k', 2.4, true) +
      arrow(502, 250, 378, 250, 'a', 3) +
      mono(290, 82, 'Weight W', p.stroke, 13.5) +
      mono(290, 366, 'Normal Force N', p.sage, 13.5) +
      mono(444, 156, 'Motion →', p.muted, 13) +
      mono(444, 234, 'Friction F_r', p.accent, 13.5)
    ),

    'sci-belt-friction': (p, { wrap, arrow, math, mono }) => wrap(
      `<circle cx="268" cy="206" r="82" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.6"/>
       <circle cx="268" cy="206" r="24" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>
       <path d="M 268,104 A 102,102 0 1 0 268,308" fill="none" stroke="${p.accent}" stroke-width="2.6" stroke-dasharray="6 4"/>` +
      arrow(268, 124, 464, 108, 'a', 3) +
      arrow(268, 288, 464, 304, 's', 2.8) +
      math(144, 212, '&theta;', p.accent, 22) +
      mono(478, 112, 'F₁ (tight)', p.accent, 13.5, 'start') +
      mono(478, 308, 'F₂ (slack)', p.sage, 13.5, 'start') +
      mono(300, 378, 'Contact wrap angle θ must be in radians', p.muted, 12)
    ),

    'sci-rect-vf': (p, { hid, wrap, axes, mono }) => wrap(
      `<polygon points="104,320 104,232 466,112 466,320" fill="url(#${hid})" stroke="none"/>` +
      axes(104, 320, 74, 524, 68, 348, 't', 'v') +
      `<line x1="104" y1="232" x2="466" y2="112" stroke="${p.accent}" stroke-width="3"/>
       <line x1="466" y1="112" x2="466" y2="320" stroke="${p.stroke}" stroke-width="1.8" stroke-dasharray="5 5"/>
       <circle cx="104" cy="232" r="5" fill="${p.stroke}"/>
       <circle cx="466" cy="112" r="5.5" fill="${p.accent}"/>` +
      mono(94, 236, 'v₀', p.stroke, 13.5, 'end') +
      mono(476, 116, 'v_f', p.accent, 13.5, 'start') +
      mono(466, 344, 't', p.stroke, 13.5) +
      mono(264, 152, 'slope = a (or g)', p.accent, 12.5) +
      mono(290, 256, 'Area = Displacement S', p.stroke, 13) +
      mono(300, 382, 'Uniform acceleration (g = 9.81 m/s² or 32.2 ft/s²)', p.muted, 12)
    ),

    'sci-circ-w': (p, { wrap, arrow, math, mono }) => wrap(
      `<circle cx="300" cy="206" r="98" fill="none" stroke="${p.stroke}" stroke-width="2.4" stroke-dasharray="6 5"/>
       <circle cx="300" cy="206" r="5" fill="${p.stroke}"/>
       <line x1="300" y1="206" x2="380" y2="262" stroke="${p.sage}" stroke-width="2.4"/>
       <circle cx="300" cy="108" r="8" fill="${p.accent}"/>` +
      arrow(308, 108, 412, 108, 'a', 2.8) +
      arrow(300, 118, 300, 172, 's', 2.6) +
      `<path d="M 192,180 A 112,112 0 0 0 192,234" fill="none" stroke="${p.ochre}" stroke-width="2.4" marker-end="url(#mArr-sci-circ-w-k)"/>` +
      mono(424, 112, 'v (tangential)', p.accent, 13, 'start') +
      mono(314, 158, 'a_N', p.sage, 13.5, 'start') +
      math(352, 224, 'R', p.sage, 21) +
      mono(174, 210, 'ω, α', p.ochre, 13.5, 'end') +
      mono(300, 376, 'Circular kinematics: θ, ω, α and tangential speed v', p.muted, 12)
    ),

    'sci-proj-range': (p, { wrap, arrow, curve, math, mono }) => {
      const sx = u => 96 + u * 408, sy = v => 316 - v * 194;
      return wrap(
        `<line x1="68" y1="316" x2="532" y2="316" stroke="${p.stroke}" stroke-width="2.6"/>` +
        curve(u => [u, 4 * u * (1 - u)], 0, 1, 60, sx, sy, p.accent, 2.8) +
        `<line x1="300" y1="122" x2="300" y2="316" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
         <circle cx="300" cy="122" r="6" fill="${p.accent}"/>` +
        arrow(96, 316, 174, 206, 'k', 2.6) +
        arrow(96, 352, 500, 352, 's', 2.2) +
        `<path d="M 152,316 A 56,56 0 0 0 130,272" fill="none" stroke="${p.ochre}" stroke-width="2.2"/>` +
        mono(124, 232, 'v₀', p.stroke, 14, 'end') +
        math(162, 302, '&theta;', p.ochre, 20) +
        mono(300, 98, 'Peak (v_y = 0)', p.accent, 13) +
        mono(314, 222, 'Max H', p.sage, 13, 'start') +
        mono(300, 378, 'Horizontal Range R', p.sage, 13)
      );
    },

    'sci-ref': (p, { wrap, arrow, mono }) => wrap(
      `<line x1="78" y1="268" x2="522" y2="268" stroke="${p.stroke}" stroke-width="3"/>
       <rect x="220" y="176" width="160" height="92" rx="8" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
      arrow(238, 136, 366, 136, 's', 2.8, true) +
      arrow(214, 222, 102, 222, 'a', 3.2) +
      mono(300, 118, 'Acceleration a →', p.sage, 13.5) +
      mono(300, 227, 'Mass m', p.stroke, 15) +
      mono(158, 202, 'F_R (opposes a)', p.accent, 13) +
      mono(300, 346, 'Accelerating: F_R opposes motion · Decelerating: F_R aids motion', p.muted, 11.5)
    ),

    'sci-work': (p, { wrap, arrow, math, mono }) => wrap(
      `<line x1="68" y1="276" x2="532" y2="276" stroke="${p.stroke}" stroke-width="2.6"/>
       <rect x="92" y="206" width="82" height="70" rx="7" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
       <rect x="424" y="206" width="82" height="70" rx="7" fill="${p.surface}" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 4"/>` +
      arrow(174, 240, 320, 132, 'a', 3) +
      arrow(174, 240, 320, 240, 's', 2.4) +
      arrow(174, 240, 174, 134, 'k', 2, true) +
      `<path d="M 228,240 A 54,54 0 0 0 218,208" fill="none" stroke="${p.ochre}" stroke-width="2.2"/>` +
      arrow(133, 314, 462, 314, 'k', 2.2) +
      mono(244, 168, 'Force F', p.accent, 13.5) +
      mono(162, 176, 'F_y', p.muted, 13, 'end') +
      mono(278, 260, 'F_x', p.sage, 13.5) +
      math(238, 224, '&theta;', p.ochre, 19) +
      mono(298, 342, 'Displacement S', p.stroke, 13.5)
    ),

    'sci-momentum': (p, { wrap, arrow, mono, pill }) => wrap(
      mono(300, 80, 'Before Impact', p.muted, 13) +
      `<circle cx="176" cy="134" r="24" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>
       <circle cx="424" cy="134" r="24" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
      mono(176, 139, 'm₁', p.accent, 14) + mono(424, 139, 'm₂', p.sage, 14) +
      arrow(206, 134, 276, 134, 'a', 2.6) + arrow(394, 134, 324, 134, 's', 2.6) +
      mono(242, 118, 'v₁', p.accent, 13.5) + mono(358, 118, 'v₂', p.sage, 13.5) +
      `<line x1="88" y1="192" x2="512" y2="192" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 5"/>` +
      mono(300, 220, 'After Impact', p.muted, 13) +
      `<circle cx="212" cy="272" r="24" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>
       <circle cx="388" cy="272" r="24" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
      mono(212, 277, 'm₁', p.accent, 14) + mono(388, 277, 'm₂', p.sage, 14) +
      arrow(182, 272, 112, 272, 'a', 2.6) + arrow(418, 272, 488, 272, 's', 2.6) +
      mono(146, 256, "v₁'", p.accent, 13.5) + mono(454, 256, "v₂'", p.sage, 13.5) +
      pill(300, 362, 'Total momentum conserved · Restitution ratio e', { size: 12, h: 28 })
    ),

    'sci-centrifugal': (p, { wrap, arrow, mono }) => wrap(
      `<circle cx="300" cy="204" r="92" fill="none" stroke="${p.stroke}" stroke-width="2.2" stroke-dasharray="6 5"/>
       <circle cx="300" cy="112" r="9" fill="${p.accent}"/>
       <circle cx="300" cy="296" r="9" fill="${p.sage}"/>` +
      arrow(300, 100, 300, 56, 'a', 2.6) +
      arrow(300, 124, 300, 174, 'k', 2.4) +
      arrow(300, 284, 300, 236, 's', 2.6) +
      arrow(300, 308, 300, 356, 'k', 2.4) +
      mono(316, 72, 'F_c (outward)', p.accent, 12.5, 'start') +
      mono(316, 162, 'W + T_top', p.stroke, 12.5, 'start') +
      mono(316, 252, 'T_bot (max)', p.sage, 12.5, 'start') +
      mono(316, 344, 'W + F_c', p.stroke, 12.5, 'start') +
      mono(178, 208, 'Vertical Loop', p.muted, 13, 'end') +
      mono(300, 392, 'Minimum tension at top · Maximum tension at bottom', p.muted, 11.5)
    ),

    'sci-banking': (p, { hid, wrap, arrow, math, mono }) => wrap(
      `<polygon points="116,314 484,314 484,186" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
       <g transform="translate(308,224) rotate(-19.2)">
         <rect x="-42" y="-22" width="84" height="42" rx="7" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.2"/>
       </g>
       <path d="M 188,314 A 72,72 0 0 0 183,290" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>` +
      arrow(308, 224, 308, 300, 'k', 2.6) +
      arrow(308, 224, 424, 224, 'a', 2.8) +
      arrow(308, 224, 276, 134, 's', 2.8) +
      math(202, 302, '&theta;', p.ochre, 20) +
      mono(294, 294, 'W', p.stroke, 14, 'end') +
      mono(434, 228, 'F_c', p.accent, 14, 'start') +
      mono(264, 138, 'Normal N', p.sage, 13, 'end') +
      mono(300, 372, 'Banking angle θ + side friction angle φ balance centrifugal push', p.muted, 11.5)
    ),

    'sci-specific-heat': (p, { wrap, box, arrow, mono }) => wrap(
      box(48, 122, 178, 86, 'Hot Body', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'm₂ · c_p2 · t₂' }) +
      arrow(236, 165, 364, 165, 'a', 3) +
      mono(300, 148, 'Heat Flow Q', p.accent, 13) +
      box(374, 122, 178, 86, 'Cold Body', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'm₁ · c_p1 · t₁' }) +
      box(164, 274, 272, 66, 'Equilibrium Temp t_e', { sub: 'Heat Gain = Heat Loss' })
    ),

    'sci-latent-heat': (p, { wrap, axes, mono }) => wrap(
      axes(92, 334, 68, 526, 68, 358, 'Heat Q', 'T (°C)') +
      `<polyline points="92,312 152,262 248,262 336,162 444,162 496,94" fill="none" stroke="${p.accent}" stroke-width="3" stroke-linejoin="round"/>
       <line x1="92" y1="262" x2="152" y2="262" stroke="${p.muted}" stroke-dasharray="4 4"/>
       <line x1="92" y1="162" x2="336" y2="162" stroke="${p.muted}" stroke-dasharray="4 4"/>` +
      mono(82, 266, '0°', p.stroke, 12.5, 'end') +
      mono(82, 166, '100°', p.stroke, 12.5, 'end') +
      mono(136, 316, 'Ice', p.muted, 12.5) +
      mono(200, 246, 'Fusion L_f', p.sage, 12.5) +
      mono(314, 224, 'Liquid', p.stroke, 12.5) +
      mono(390, 146, 'Vapor. L_v', p.accent, 12.5) +
      mono(498, 128, 'Steam', p.accent, 12.5)
    ),

    'sci-thermal-lin': (p, { wrap, mono }) => wrap(
      `<rect x="104" y="116" width="270" height="52" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <rect x="104" y="224" width="270" height="52" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <rect x="374" y="224" width="102" height="52" rx="4" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 4"/>
       <line x1="374" y1="168" x2="374" y2="224" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
      mono(239, 147, 'Original L₀ (at t₁)', p.stroke, 13.5) +
      mono(239, 255, 'Heated Length (at t₂)', p.stroke, 13.5) +
      mono(425, 255, '+ ΔL', p.accent, 14) +
      mono(300, 344, 'Expansion proportional to original size & temperature change Δt', p.muted, 12)
    ),

    'sci-ohms-law': (p, { wrap, box, arrow, mono }) => wrap(
      `<rect x="128" y="86" width="344" height="106" rx="10" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>` +
      box(86, 114, 86, 50, '+ V −', { fill: p.sageSoft, border: p.sage, color: p.sage, size: 14 }) +
      box(256, 62, 88, 48, 'R', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 16 }) +
      arrow(248, 212, 352, 212, 'a', 2.4) +
      mono(300, 232, 'Current I', p.accent, 12.5) +
      `<rect x="128" y="274" width="320" height="52" rx="26" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <ellipse cx="448" cy="300" rx="14" ry="26" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
      mono(284, 304, 'Wire Length L · Resistivity ρ', p.stroke, 12.5) +
      mono(474, 304, 'Area A', p.sage, 12.5, 'start') +
      mono(300, 376, 'Circular Mils area = (diameter in mils)²', p.muted, 12)
    ),

    'sci-res-series': (p, { wrap, box, mono }) => wrap(
      mono(156, 92, 'SERIES', p.accent, 14) +
      `<line x1="44" y1="186" x2="268" y2="186" stroke="${p.stroke}" stroke-width="2.4"/>` +
      box(66, 162, 74, 48, 'R₁', { fill: p.accentSoft, border: p.accent, color: p.accent }) +
      box(172, 162, 74, 48, 'R₂', { fill: p.accentSoft, border: p.accent, color: p.accent }) +
      mono(156, 260, 'Same I · V adds', p.muted, 12) +
      `<line x1="300" y1="74" x2="300" y2="338" stroke="${p.grid}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
      mono(444, 92, 'PARALLEL', p.sage, 14) +
      `<polyline points="348,144 348,236" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
       <polyline points="540,144 540,236" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="322" y1="190" x2="348" y2="190" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="540" y1="190" x2="564" y2="190" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="348" y1="144" x2="540" y2="144" stroke="${p.stroke}" stroke-width="2.2"/>
       <line x1="348" y1="236" x2="540" y2="236" stroke="${p.stroke}" stroke-width="2.2"/>` +
      box(400, 120, 88, 48, 'R₁', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
      box(400, 212, 88, 48, 'R₂', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
      mono(444, 294, 'Same V · I adds', p.muted, 12) +
      mono(300, 378, 'Inductors (L) combine using the exact same rules as resistors', p.muted, 12)
    ),

    'sci-press-head': (p, { wrap, arrow, curve, math, mono }) => wrap(
      `<rect x="156" y="134" width="246" height="190" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="156,102 156,324 402,324 402,102" fill="none" stroke="${p.stroke}" stroke-width="2.8"/>
       <line x1="156" y1="134" x2="402" y2="134" stroke="${p.sage}" stroke-width="2.2"/>` +
      arrow(124, 136, 124, 322, 'k', 2.2) +
      curve(u => [u, u * u], 0, 1, 24, u => 402 + u * 116, v => 294 + v * 58, p.accent, 3) +
      math(104, 234, 'h', p.stroke, 22) +
      mono(279, 304, 'Pressure P at base', p.sage, 13) +
      mono(476, 276, 'Jet v, Q', p.accent, 13.5) +
      mono(300, 380, 'Water: 9.81 kN/m³ = 62.4 lb/ft³ = 1000 kg/m³', p.muted, 12)
    ),

    'sci-boyle': (p, { wrap, arrow, math, mono }) => wrap(
      `<rect x="176" y="122" width="248" height="204" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="176,92 176,326 424,326 424,92" fill="none" stroke="${p.stroke}" stroke-width="2.8"/>
       <line x1="176" y1="122" x2="424" y2="122" stroke="${p.sage}" stroke-width="2.2"/>
       <circle cx="300" cy="294" r="11" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>
       <circle cx="300" cy="230" r="19" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>
       <circle cx="300" cy="156" r="28" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.4"/>` +
      arrow(140, 126, 140, 322, 'k', 2.2) +
      math(122, 230, 'h', p.stroke, 22) +
      mono(344, 160, '2: V₂, P_atm', p.accent, 12.5, 'start') +
      mono(344, 298, '1: V₁, P₁', p.accent, 12.5, 'start') +
      mono(300, 378, 'Use absolute pressure (γh + P_atm) & absolute T', p.muted, 12)
    ),

    'sci-darcy': (p, { wrap, arrow, mono }) => wrap(
      `<rect x="88" y="232" width="424" height="58" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>
       <rect x="164" y="102" width="16" height="130" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
       <rect x="424" y="158" width="16" height="74" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
       <line x1="172" y1="102" x2="432" y2="158" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 4"/>
       <line x1="172" y1="102" x2="466" y2="102" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
      arrow(456, 104, 456, 156, 'a', 2.6) +
      mono(472, 134, 'Head Loss h_L', p.accent, 12.5, 'start') +
      mono(300, 266, 'Pipe Length L · Diameter D · Speed v', p.stroke, 12.5) +
      mono(300, 344, 'Darcy (÷ 2gD) vs. Morse (× 2 / gD) friction factor f', p.muted, 12)
    ),

    'sci-venturi': (p, { wrap, arrow, mono }) => wrap(
      `<polygon points="88,144 216,144 282,184 318,184 384,144 512,144 512,268 384,268 318,228 282,228 216,268 88,268" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
      arrow(114, 206, 486, 206, 'a', 2.8, true) +
      mono(152, 124, '1: Inlet (D₁, P₁, v₁)', p.stroke, 12) +
      mono(300, 162, '2: Throat', p.accent, 13) +
      mono(300, 256, 'D₂, P₂, v₂', p.accent, 12.5) +
      mono(300, 348, 'Flow continuity: Q₁ = Q₂ · Pressure drops where speed rises', p.muted, 12)
    ),

    'sci-buoyancy': (p, { wrap, arrow, mono }) => wrap(
      `<rect x="64" y="198" width="196" height="122" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="64,122 64,320 260,320 260,122" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="64" y1="198" x2="260" y2="198" stroke="${p.sage}" stroke-width="2"/>
       <rect x="112" y="166" width="100" height="74" rx="7" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
      arrow(162, 114, 162, 162, 'k', 2.4) +
      arrow(162, 294, 162, 244, 's', 2.4) +
      mono(162, 100, 'W_o', p.stroke, 13) +
      mono(162, 187, 'V_e', p.muted, 12) +
      mono(162, 224, 'V_d', p.accent, 12) +
      mono(162, 310, 'F_b', p.sage, 13) +
      mono(162, 356, 'Floating', p.stroke, 13.5) +
      `<rect x="340" y="156" width="196" height="164" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="340,122 340,320 536,320 536,122" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="340" y1="156" x2="536" y2="156" stroke="${p.sage}" stroke-width="2"/>
       <rect x="388" y="204" width="100" height="62" rx="7" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
      arrow(438, 200, 438, 116, 's', 2.4) +
      arrow(438, 270, 438, 308, 'a', 2.4) +
      mono(438, 102, 'Scale R + F_b ↑', p.sage, 12.5) +
      mono(438, 239, 'V_d = V_o', p.accent, 12.5) +
      mono(486, 298, 'W_o', p.accent, 12.5, 'start') +
      mono(438, 356, 'Submerged', p.stroke, 13.5)
    ),

    'sci-beam-ss-udl': (p, { wrap, arrow, mono }) => wrap(
      mono(300, 74, 'Simply Supported Beam (Span L)', p.stroke, 13.5) +
      `<rect x="108" y="134" width="384" height="16" rx="3" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <polygon points="108,150 94,174 122,174" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2"/>
       <polygon points="492,150 478,174 506,174" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2"/>` +
      arrow(300, 88, 300, 130, 'a', 2.8) +
      mono(314, 114, 'P (or UDL w)', p.accent, 12.5, 'start') +
      mono(300, 232, 'Cantilever Beam (Span L)', p.stroke, 13.5) +
      `<line x1="108" y1="248" x2="108" y2="338" stroke="${p.stroke}" stroke-width="4"/>
       <rect x="108" y="286" width="360" height="16" rx="3" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
      arrow(468, 240, 468, 282, 'a', 2.8) +
      mono(482, 266, 'P, w, M', p.accent, 12.5, 'start') +
      mono(300, 378, 'Max bending moment at mid-span (SS) or fixed wall (Cantilever)', p.muted, 11.5)
    ),

    'sci-milling-time': (p, { wrap, box, pill }) => wrap(
      box(46, 124, 152, 88, 'Milling', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'v = πDN · Teeth' }) +
      box(224, 124, 152, 88, 'Hacksaw', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: '1 cut / rev' }) +
      box(402, 124, 152, 88, 'Welding', { fill: p.ochreSoft, border: p.ochre, color: p.ochre, sub: 'O₂ + C₂H₂ gas' }) +
      pill(300, 304, 'Operation Time = Length ÷ Cutting or Welding Rate', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12, h: 32 })
    )
  });

  if (typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'sci-force-y':      'sci-force-x',
      'sci-force-res':    'sci-force-x',
      'sci-rect-v2':      'sci-rect-vf',
      'sci-rect-s':       'sci-rect-vf',
      'sci-circ-v':       'sci-circ-w',
      'sci-circ-an':      'sci-circ-w',
      'sci-proj-time':    'sci-proj-range',
      'sci-proj-height':  'sci-proj-range',
      'sci-proj-traj':    'sci-proj-range',
      'sci-pe':           'sci-work',
      'sci-ke':           'sci-work',
      'sci-ke-rot':       'sci-work',
      'sci-power-rot':    'sci-work',
      'sci-impulse':      'sci-momentum',
      'sci-restitution':  'sci-momentum',
      'sci-thermal-vol':  'sci-thermal-lin',
      'sci-elec-power':   'sci-ohms-law',
      'sci-wire-res':     'sci-ohms-law',
      'sci-circ-mils':    'sci-ohms-law',
      'sci-res-parallel': 'sci-res-series',
      'sci-vel-head':     'sci-press-head',
      'sci-flow-rate':    'sci-press-head',
      'sci-jet-power':    'sci-press-head',
      'sci-combined-gas': 'sci-boyle',
      'sci-morse':        'sci-darcy',
      'sci-continuity':   'sci-venturi',
      'sci-beam-cant-udl':'sci-beam-ss-udl'
    });
  }
})();