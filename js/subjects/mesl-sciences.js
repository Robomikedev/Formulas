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
      legend: [['v_o, v_f', 'initial and final velocities'], ['a (or g)', 'constant acceleration (g = 9.81 m/s² or 32.2 ft/s²)'], ['±', '+ accelerating (speeding up / falling) | − decelerating (braking / rising)']],
      trap: 'Use − when decelerating or rising upward against gravity (v_f = 0 at peak height).',
      intuition: 'Constant acceleration adds (or removes) velocity linearly with elapsed time t.'
    },
    {
      id: 'sci-rect-v2',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Velocity–Displacement',
      latex: String.raw`v_f^2 = v_o^2 \pm 2aS`,
      fallbackHtml: 'v_f² = v_o² ± 2aS',
      legend: [['S', 'linear displacement along motion path'], ['a (or g)', 'constant acceleration'], ['±', '+ accelerating (aids motion) | − decelerating (opposes motion)']],
      trap: 'Time-independent kinematic equation—ideal whenever elapsed time t is neither given nor requested.',
      intuition: 'Directly reflects Work–Energy: multiplying by ½m converts this into ΔKE = F·S.'
    },
    {
      id: 'sci-rect-s',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Displacement–Time',
      latex: String.raw`S = v_o t \pm \frac{1}{2}at^2`,
      fallbackHtml: 'S = v_o t ± (1/2)at²',
      legend: [['S', 'displacement during time interval t'], ['v_o, a', 'initial velocity and constant acceleration'], ['±', '+ accelerating along v₀ | − decelerating against v₀']],
      trap: 'Match length and time units strictly (m/s with s, or ft/s with s).',
      intuition: 'Equals the trapezoid area under a linear velocity–time graph.'
    },
    {
      id: 'sci-circ-w',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'angle',
      title: 'Rotational Angular Velocity',
      latex: String.raw`\omega_f = \omega_o \pm \alpha t`,
      fallbackHtml: 'ω_f = ω_o ± αt',
      legend: [['ω_o, ω_f', 'initial and final angular velocities (rad/s or rev/s)'], ['α', 'constant angular acceleration'], ['±', '+ angular acceleration (spinning up) | − angular deceleration (slowing down)']],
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
      legend: [['m, v, r', 'mass, tangential speed, and turn radius'], ['Vertical loop', 'T_top = F_c − W (min at v = √gr) | T_bot = F_c + W']],
      trap: 'At the top of a vertical loop, gravity aids inward pull so tension is F_c − W; at the bottom it is F_c + W.',
      intuition: 'Inward centripetal force required to bend mass m continuously along radius r.'
    },
    {
      id: 'sci-banking',
      subject: 'eng-sciences', topics: ['sci-dynamics', 'sci-statics'], category: '2d', measure: 'angle',
      title: 'Banked Highway Curve (With Friction)',
      latex: String.raw`\frac{v^2}{gR} = \frac{\tan\theta + f}{1 - f\tan\theta}`,
      fallbackHtml: 'v² / (gR) = (tan θ + f) / (1 − f tan θ)',
      legend: [['θ', 'road superelevation (banking) angle'], ['f', 'side-thrust friction coefficient (f = 0 for ideal bank → tan θ = v²/gR)'], ['R', 'horizontal curve radius']],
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
      legend: [['m, c_p', 'mass and specific heat (water → 4.187 kJ/kg·K = 1 Btu/lb·°R)'], ['Calorimetry', 'Q_gain = Q_loss → m₁c_p1(t_e − t₁) = m₂c_p2(t₂ − t_e)']],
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
      legend: [['γ (w)', 'specific weight = SG × γ_water (water → 9.81 kN/m³ = 62.4 lb/ft³)'], ['h', 'vertical depth / pressure head']],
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
      legend: [['γ', 'specific weight of displaced fluid (SG_F × γ_water)'], ['V_d', 'displaced (submerged) volume (Floating → W = F_b; Submerged → W = R + F_b)']],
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
      legend: [['w, L', 'uniform distributed load and cantilever span length'], ['End load', 'M_max = PL at fixed wall (mid-span load → PL/2)']],
      trap: 'Notice the 4× ratio: a cantilever under UDL carries wL²/2—four times a simply supported beam (wL²/8)!',
      intuition: 'Total load wL acts at midpoint L/2 from the fixed wall, creating wall moment (wL)(L/2) = wL²/2.'
    },
    {
      id: 'sci-milling-time',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Machine Shop Milling Time',
      latex: String.raw`t_{\text{mill}} = \frac{L}{Z \cdot N \cdot f}`,
      fallbackHtml: 't_mill = L / (Z · N · f)',
      legend: [['L', 'total cut length'], ['Z, N, f', 'cutter teeth Z, spindle speed N (rpm), and feed per tooth f (hacksaw → Z = 1)']],
      trap: 'Keep length units consistent between L and feed f; a hacksaw makes 1 cutting stroke per revolution (t = L/(Nf)).',
      intuition: 'Divides total cut length by the linear table feed rate (Z·N·f).'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== 1-TO-1 FORMULA-MATCHED SVG DIAGRAMS (50) ====================
  if (!window.MeslDiagrams) return;

  const flowCard = (left, op, right, foot, colKey = 'accent') => (p, { wrap, box, arrow, mono }) => {
    const c = p[colKey] || p.accent;
    const cs = p[colKey + 'Soft'] || p.accentSoft;
    const ak = colKey === 'sage' ? 's' : 'a';
    return wrap(
      box(56, 152, 184, 84, left[0], { sub: left[1] }) +
      arrow(248, 194, 344, 194, ak, 2.6) +
      mono(296, 178, op, c, 13) +
      box(352, 152, 192, 84, right[0], { fill: cs, border: c, color: c, sub: right[1] }) +
      mono(300, 316, foot, p.muted, 12.5)
    );
  };

  window.MeslDiagrams.register({
    'sci-force-x': (p, { wrap, arrow, math, mono }) => wrap(
      arrow(136, 304, 412, 136, 'k', 2.8) + arrow(136, 304, 412, 304, 'a', 3.6) +
      `<line x1="412" y1="136" x2="412" y2="304" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 4"/>
       <path d="M 212,304 A 76,76 0 0 0 198,264" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>` +
      mono(254, 196, 'Force F', p.stroke, 14, 'end') + mono(274, 338, 'F_x (horizontal)', p.accent, 14) + math(236, 284, '&theta;', p.ochre, 20)
    ),

    'sci-force-y': (p, { wrap, arrow, math, mono }) => wrap(
      arrow(136, 304, 412, 136, 'k', 2.8) + arrow(136, 304, 136, 136, 'a', 3.6) +
      `<line x1="136" y1="136" x2="412" y2="136" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 4"/>
       <line x1="136" y1="304" x2="412" y2="304" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 4"/>
       <path d="M 212,304 A 76,76 0 0 0 198,264" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>` +
      mono(298, 202, 'Force F', p.stroke, 14) + mono(122, 224, 'F_y', p.accent, 15, 'end') + math(226, 288, '&theta;', p.ochre, 20)
    ),

    'sci-force-res': (p, { wrap, arrow, mono }) => wrap(
      arrow(136, 304, 432, 304, 'k', 2.8) + arrow(136, 304, 136, 126, 's', 2.8) + arrow(136, 304, 432, 126, 'a', 3.4) +
      `<line x1="432" y1="304" x2="432" y2="126" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>
       <line x1="136" y1="126" x2="432" y2="126" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 5"/>` +
      mono(284, 332, 'ΣF_x', p.stroke, 14) + mono(122, 218, 'ΣF_y', p.sage, 14, 'end') + mono(244, 178, 'Resultant R', p.accent, 14.5)
    ),

    'sci-friction-block': (p, { wrap, arrow, mono }) => wrap(
      `<line x1="78" y1="266" x2="522" y2="266" stroke="${p.stroke}" stroke-width="3"/>
       <rect x="210" y="170" width="160" height="96" rx="8" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
      arrow(290, 344, 290, 274, 's', 2.8) + arrow(502, 250, 378, 250, 'a', 3.2) +
      mono(290, 366, 'Normal Force N', p.sage, 13.5) + mono(444, 232, 'Friction F_r', p.accent, 13.5)
    ),

    'sci-belt-friction': (p, { wrap, arrow, math, mono }) => wrap(
      `<circle cx="268" cy="206" r="82" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.6"/>
       <circle cx="268" cy="206" r="24" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>
       <path d="M 268,104 A 102,102 0 1 0 268,308" fill="none" stroke="${p.accent}" stroke-width="2.6" stroke-dasharray="6 4"/>` +
      arrow(268, 124, 464, 108, 'a', 3) + arrow(268, 288, 464, 304, 's', 2.8) +
      math(144, 212, '&theta;', p.accent, 22) + mono(478, 112, 'F₁ (tight)', p.accent, 13.5, 'start') +
      mono(478, 308, 'F₂ (slack)', p.sage, 13.5, 'start') + mono(300, 378, 'Contact wrap angle θ in radians', p.muted, 12)
    ),

    'sci-rect-vf': (p, { wrap, axes, mono }) => wrap(
      axes(104, 320, 74, 524, 68, 348, 't', 'v') +
      `<line x1="104" y1="236" x2="466" y2="112" stroke="${p.accent}" stroke-width="3.2"/>
       <circle cx="104" cy="236" r="5" fill="${p.stroke}"/><circle cx="466" cy="112" r="5.5" fill="${p.accent}"/>` +
      mono(94, 240, 'v₀', p.stroke, 13.5, 'end') + mono(476, 116, 'v_f', p.accent, 13.5, 'start') + mono(284, 152, 'slope = a', p.accent, 13) +
      mono(300, 386, '+ → accelerating  |  − → decelerating', p.muted, 12)
    ),

    'sci-rect-v2': (p, { wrap, arrow, mono }) => wrap(
      `<line x1="88" y1="236" x2="512" y2="236" stroke="${p.stroke}" stroke-width="2.6"/>
       <rect x="96" y="182" width="68" height="54" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
       <rect x="436" y="182" width="68" height="54" rx="6" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
      arrow(176, 209, 424, 209, 'a', 2.8) +
      mono(130, 166, 'v₀', p.stroke, 14) + mono(470, 166, 'v_f', p.accent, 14) + mono(300, 194, 'Accel a over S', p.accent, 13) +
      mono(300, 336, '+ → accelerating (aids v₀)  |  − → decelerating (opposes v₀)', p.muted, 12)
    ),

    'sci-rect-s': (p, { hid, wrap, axes, mono }) => wrap(
      `<polygon points="104,320 104,232 466,112 466,320" fill="url(#${hid})" stroke="none"/>` +
      axes(104, 320, 74, 524, 68, 348, 't', 'v') +
      `<line x1="104" y1="232" x2="466" y2="112" stroke="${p.accent}" stroke-width="2.8"/>` +
      mono(290, 256, 'Area = Displacement S', p.accent, 14) + mono(466, 344, 't', p.stroke, 13.5) +
      mono(300, 386, '+ → accelerating along v₀  |  − → decelerating against v₀', p.muted, 12)
    ),

    'sci-circ-w': (p, { wrap, mono }) => wrap(
      `<circle cx="300" cy="204" r="98" fill="none" stroke="${p.stroke}" stroke-width="2.4" stroke-dasharray="6 5"/>
       <path d="M 300,88 A 116,116 0 0 1 416,204" fill="none" stroke="${p.accent}" stroke-width="3.2" marker-end="url(#mArr-sci-circ-w-a)"/>` +
      mono(300, 208, 'ω₀ → ω_f', p.accent, 16) + mono(422, 122, 'α (rad/s²)', p.sage, 13.5, 'start') +
      mono(300, 368, '+ → speeding up (+α)  |  − → slowing down (−α)', p.muted, 12)
    ),

    'sci-circ-v': (p, { wrap, arrow, mono }) => wrap(
      `<circle cx="280" cy="214" r="96" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="184" y1="214" x2="376" y2="214" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>
       <circle cx="280" cy="118" r="7" fill="${p.accent}"/>` +
      arrow(288, 118, 434, 118, 'a', 3.2) +
      mono(444, 122, 'Tangential v', p.accent, 13.5, 'start') + mono(280, 238, 'Diameter D | Speed N', p.sage, 12.5)
    ),

    'sci-circ-an': (p, { wrap, arrow, math, mono }) => wrap(
      `<circle cx="300" cy="206" r="98" fill="none" stroke="${p.stroke}" stroke-width="2.4" stroke-dasharray="6 5"/>
       <circle cx="300" cy="206" r="5" fill="${p.stroke}"/><circle cx="300" cy="108" r="8" fill="${p.accent}"/>` +
      arrow(300, 118, 300, 184, 'a', 3.2) +
      mono(318, 156, 'a_N (inward)', p.accent, 14, 'start') + math(368, 224, 'r', p.sage, 21)
    ),

    'sci-proj-time': (p, { wrap, curve, mono }) => {
      const sx = u => 96 + u * 408, sy = v => 316 - v * 184;
      return wrap(
        `<line x1="68" y1="316" x2="532" y2="316" stroke="${p.stroke}" stroke-width="2.6"/>` +
        curve(u => [u, 4 * u * (1 - u)], 0, 1, 60, sx, sy, p.accent, 3) +
        `<circle cx="96" cy="316" r="5" fill="${p.stroke}"/><circle cx="504" cy="316" r="5" fill="${p.accent}"/>` +
        mono(96, 344, 't = 0', p.stroke, 13) + mono(504, 344, 't = T', p.accent, 13.5) + mono(300, 110, 't = T/2 (apex)', p.sage, 13)
      );
    },

    'sci-proj-range': (p, { wrap, arrow, curve, mono }) => {
      const sx = u => 96 + u * 408, sy = v => 316 - v * 184;
      return wrap(
        `<line x1="68" y1="316" x2="532" y2="316" stroke="${p.stroke}" stroke-width="2.6"/>` +
        curve(u => [u, 4 * u * (1 - u)], 0, 1, 60, sx, sy, p.stroke, 2.4) +
        arrow(96, 352, 500, 352, 'a', 2.8) + mono(300, 380, 'Horizontal Range R', p.accent, 14)
      );
    },

    'sci-proj-height': (p, { wrap, arrow, curve, mono }) => {
      const sx = u => 96 + u * 408, sy = v => 316 - v * 184;
      return wrap(
        `<line x1="68" y1="316" x2="532" y2="316" stroke="${p.stroke}" stroke-width="2.6"/>` +
        curve(u => [u, 4 * u * (1 - u)], 0, 1, 60, sx, sy, p.stroke, 2.4) +
        arrow(300, 314, 300, 138, 'a', 3) + `<circle cx="300" cy="132" r="6" fill="${p.accent}"/>` +
        mono(318, 226, 'Max Height H', p.accent, 14, 'start')
      );
    },

    'sci-proj-traj': (p, { wrap, axes, curve, mono }) => {
      const sx = u => 104 + u * 390, sy = v => 316 - v * 184;
      return wrap(
        axes(104, 316, 74, 524, 72, 348, 'x', 'y') +
        curve(u => [u, 4 * u * (1 - u)], 0, 1, 60, sx, sy, p.accent, 2.8) +
        `<circle cx="${sx(0.72)}" cy="${sy(0.8064).toFixed(1)}" r="6" fill="${p.sage}"/>` +
        mono(sx(0.72) + 14, sy(0.8064) - 8, 'P(x, y)', p.sage, 13.5, 'start')
      );
    },

    'sci-ref': (p, { wrap, arrow, mono }) => wrap(
      `<line x1="78" y1="268" x2="522" y2="268" stroke="${p.stroke}" stroke-width="3"/>
       <rect x="220" y="176" width="160" height="92" rx="8" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
      arrow(238, 136, 366, 136, 's', 2.8, true) + arrow(214, 222, 102, 222, 'a', 3.2) +
      mono(300, 118, 'Acceleration a →', p.sage, 13.5) + mono(300, 227, 'Weight W', p.stroke, 15) + mono(158, 202, 'F_R (opposes a)', p.accent, 13)
    ),

    'sci-work': (p, { wrap, arrow, math, mono }) => wrap(
      `<line x1="68" y1="276" x2="532" y2="276" stroke="${p.stroke}" stroke-width="2.6"/>
       <rect x="92" y="206" width="82" height="70" rx="7" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
       <rect x="424" y="206" width="82" height="70" rx="7" fill="${p.surface}" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 4"/>` +
      arrow(174, 240, 320, 132, 'a', 3) + arrow(174, 240, 320, 240, 's', 2.6) +
      `<path d="M 228,240 A 54,54 0 0 0 218,208" fill="none" stroke="${p.ochre}" stroke-width="2.2"/>` +
      arrow(133, 314, 462, 314, 'k', 2.2) +
      mono(244, 168, 'Force F', p.accent, 13.5) + mono(278, 260, 'F cos θ', p.sage, 13.5) + math(238, 224, '&theta;', p.ochre, 19) + mono(298, 342, 'Displacement S', p.stroke, 13.5)
    ),

    'sci-pe': (p, { wrap, arrow, math, mono }) => wrap(
      `<line x1="112" y1="316" x2="488" y2="316" stroke="${p.stroke}" stroke-width="2.6"/>
       <rect x="256" y="106" width="88" height="62" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
      arrow(300, 314, 300, 174, 's', 2.6) +
      mono(300, 142, 'Mass m', p.accent, 14) + math(322, 246, 'h', p.sage, 22) + mono(300, 344, 'Datum (h = 0)', p.muted, 12.5)
    ),

    'sci-ke': (p, { wrap, arrow, mono }) => wrap(
      `<line x1="88" y1="268" x2="512" y2="268" stroke="${p.stroke}" stroke-width="2.6"/>
       <rect x="176" y="182" width="124" height="86" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
      arrow(308, 225, 456, 225, 'a', 3.2) + mono(238, 230, 'Mass m', p.accent, 15) + mono(384, 206, 'Velocity v', p.accent, 14)
    ),

    'sci-ke-rot': (p, { wrap, mono }) => wrap(
      `<circle cx="300" cy="204" r="96" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>
       <circle cx="300" cy="204" r="14" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>
       <path d="M 300,86 A 118,118 0 0 1 418,204" fill="none" stroke="${p.accent}" stroke-width="3.2" marker-end="url(#mArr-sci-ke-rot-a)"/>` +
      mono(300, 260, 'Inertia I', p.sage, 14) + mono(424, 126, 'ω (rad/s)', p.accent, 14, 'start')
    ),

    'sci-power-rot': (p, { wrap, mono }) => wrap(
      `<rect x="136" y="176" width="328" height="56" rx="28" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
       <path d="M 300,144 A 60,60 0 0 1 300,264" fill="none" stroke="${p.accent}" stroke-width="3.2" marker-end="url(#mArr-sci-power-rot-a)"/>` +
      mono(300, 122, 'Torque T | Speed N', p.accent, 14) + mono(300, 316, 'Transmitted Shaft Power P', p.stroke, 13.5)
    ),

    'sci-impulse': flowCard(['Force F × Time t', 'Impulse'], '=', ['m(v_f − v_o)', 'Change in p'], 'Impulse equals change in linear momentum'),

    'sci-momentum': (p, { wrap, arrow, mono }) => wrap(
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
      mono(146, 256, "v₁'", p.accent, 13.5) + mono(454, 256, "v₂'", p.sage, 13.5)
    ),

    'sci-restitution': flowCard(['Approach Speed', '|v₁ − v₂|'], 'ratio e', ['Separation Speed', "|v₁' − v₂'|"], 'e = 1 (Elastic) | e = 0 (Plastic / coupled)', 'sage'),

    'sci-centrifugal': (p, { wrap, arrow, mono }) => wrap(
      `<circle cx="300" cy="204" r="92" fill="none" stroke="${p.stroke}" stroke-width="2.2" stroke-dasharray="6 5"/>
       <circle cx="300" cy="112" r="9" fill="${p.accent}"/>` +
      arrow(300, 100, 300, 56, 'a', 3) + arrow(310, 112, 396, 112, 's', 2.6) +
      mono(316, 72, 'F_c (outward)', p.accent, 13, 'start') + mono(406, 116, 'v', p.sage, 14, 'start') +
      mono(300, 208, 'Radius r', p.muted, 13)
    ),

    'sci-banking': (p, { hid, wrap, arrow, math, mono }) => wrap(
      `<polygon points="116,314 484,314 484,186" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
       <g transform="translate(308,224) rotate(-19.2)">
         <rect x="-42" y="-22" width="84" height="42" rx="7" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.2"/>
       </g>
       <path d="M 188,314 A 72,72 0 0 0 183,290" fill="none" stroke="${p.ochre}" stroke-width="2.4"/>` +
      arrow(308, 224, 308, 300, 'k', 2.6) + arrow(308, 224, 424, 224, 'a', 2.8) + arrow(308, 224, 276, 134, 's', 2.8) +
      math(206, 302, '&theta;', p.ochre, 20) + mono(292, 294, 'W', p.stroke, 14, 'end') + mono(436, 228, 'F_c', p.accent, 14, 'start') + mono(260, 134, 'Normal N', p.sage, 13, 'end')
    ),

    'sci-specific-heat': (p, { wrap, axes, mono }) => wrap(
      axes(112, 322, 82, 514, 72, 348, 'Heat Q', 'Temp T') +
      `<line x1="156" y1="274" x2="456" y2="114" stroke="${p.accent}" stroke-width="3.2"/>
       <circle cx="156" cy="274" r="5" fill="${p.stroke}"/><circle cx="456" cy="114" r="5.5" fill="${p.accent}"/>` +
      mono(144, 278, 't₁', p.stroke, 14, 'end') + mono(468, 118, 't₂', p.accent, 14, 'start') +
      mono(374, 256, 'Sensible Heat (m · c_p · Δt)', p.accent, 13)
    ),

    'sci-latent-heat': (p, { wrap, axes, mono }) => wrap(
      axes(112, 322, 82, 514, 72, 348, 'Heat Q_L', 'Temp T') +
      `<line x1="156" y1="204" x2="456" y2="204" stroke="${p.sage}" stroke-width="3.6"/>
       <circle cx="156" cy="204" r="5.5" fill="${p.sage}"/><circle cx="456" cy="204" r="5.5" fill="${p.sage}"/>` +
      mono(300, 184, 'Phase Change at Constant T (Q_L = mL)', p.sage, 13.5)
    ),

    'sci-thermal-lin': (p, { wrap, mono }) => wrap(
      `<rect x="104" y="116" width="270" height="52" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <rect x="104" y="224" width="270" height="52" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <rect x="374" y="224" width="102" height="52" rx="4" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
      mono(239, 147, 'Original L₀ (t₁)', p.stroke, 13.5) + mono(239, 255, 'Heated (t₂)', p.stroke, 13.5) + mono(425, 255, '+ ΔL', p.accent, 14)
    ),

    'sci-thermal-vol': (p, { wrap, mono }) => wrap(
      `<rect x="210" y="128" width="180" height="164" rx="10" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 4"/>
       <rect x="236" y="152" width="128" height="116" rx="8" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
      mono(300, 214, 'Initial V₁', p.stroke, 14) + mono(300, 326, 'Volumetric Expansion +ΔV (k_V ≈ 3k_L)', p.accent, 13)
    ),

    'sci-ohms-law': (p, { wrap, box, arrow, mono }) => wrap(
      `<rect x="148" y="106" width="304" height="176" rx="10" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>` +
      box(106, 168, 86, 52, '+ V −', { fill: p.sageSoft, border: p.sage, color: p.sage, size: 14 }) +
      box(256, 82, 88, 48, 'R', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 16 }) +
      arrow(248, 304, 352, 304, 'a', 2.6) + mono(300, 326, 'Current I', p.accent, 13.5)
    ),

    'sci-elec-power': flowCard(['Voltage V × Current I', 'V · I'], '=', ['Power P (Watts)', 'J / s'], 'Rate of electrical energy transfer', 'sage'),

    'sci-wire-res': (p, { wrap, mono }) => wrap(
      `<rect x="116" y="164" width="340" height="80" rx="40" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
       <ellipse cx="456" cy="204" rx="18" ry="40" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
      mono(280, 209, 'Length L | Resistivity ρ', p.stroke, 13.5) + mono(486, 209, 'Area A', p.sage, 13.5, 'start')
    ),

    'sci-circ-mils': (p, { hid, wrap, mono }) => wrap(
      `<circle cx="300" cy="200" r="108" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.6"/>
       <line x1="192" y1="200" x2="408" y2="200" stroke="${p.stroke}" stroke-width="2.4"/>` +
      mono(300, 186, 'd (in mils = 1000 d_in)', p.stroke, 13) + mono(300, 352, 'Area A_CM = d_mils² (no π/4)', p.accent, 13)
    ),

    'sci-res-series': (p, { wrap, box, mono }) => wrap(
      `<line x1="88" y1="200" x2="512" y2="200" stroke="${p.stroke}" stroke-width="2.6"/>` +
      box(156, 174, 108, 52, 'R₁', { fill: p.accentSoft, border: p.accent, color: p.accent }) +
      box(336, 174, 108, 52, 'R₂', { fill: p.accentSoft, border: p.accent, color: p.accent }) +
      mono(300, 114, 'SERIES RESISTANCE', p.stroke, 14) + mono(300, 296, 'Same Current I | Voltages add', p.muted, 13)
    ),

    'sci-res-parallel': (p, { wrap, box, mono }) => wrap(
      `<line x1="92" y1="204" x2="174" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="174" y1="142" x2="174" y2="266" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="426" y1="142" x2="426" y2="266" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="426" y1="204" x2="508" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="174" y1="142" x2="426" y2="142" stroke="${p.stroke}" stroke-width="2.2"/>
       <line x1="174" y1="266" x2="426" y2="266" stroke="${p.stroke}" stroke-width="2.2"/>` +
      box(246, 118, 108, 48, 'R₁', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
      box(246, 242, 108, 48, 'R₂', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
      mono(300, 344, 'PARALLEL RESISTANCE | Same Voltage V | Currents add', p.muted, 12.5)
    ),

    'sci-press-head': (p, { wrap, arrow, math, mono }) => wrap(
      `<rect x="176" y="128" width="248" height="196" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="176,98 176,324 424,324 424,98" fill="none" stroke="${p.stroke}" stroke-width="2.8"/>
       <line x1="176" y1="128" x2="424" y2="128" stroke="${p.sage}" stroke-width="2.4"/>` +
      arrow(140, 130, 140, 322, 'k', 2.4) + math(122, 232, 'h', p.stroke, 22) + mono(300, 300, 'Pressure P at depth h', p.sage, 13.5)
    ),

    'sci-vel-head': (p, { wrap, arrow, curve, math, mono }) => wrap(
      `<rect x="156" y="134" width="210" height="190" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="156,102 156,324 366,324 366,102" fill="none" stroke="${p.stroke}" stroke-width="2.8"/>
       <line x1="156" y1="134" x2="366" y2="134" stroke="${p.sage}" stroke-width="2.2"/>` +
      arrow(124, 136, 124, 294, 'k', 2.2) +
      curve(u => [u, u * u], 0, 1, 24, u => 366 + u * 136, v => 294 + v * 58, p.accent, 3.2) +
      math(104, 220, 'h', p.stroke, 22) + mono(456, 276, 'Jet Speed v', p.accent, 14)
    ),

    'sci-flow-rate': flowCard(['Area A × Speed v', '× C_d'], '=', ['Flow Rate Q', 'm³/s or ft³/s'], 'Volume of fluid passing cross-section A per second', 'sage'),
    'sci-jet-power': flowCard(['Weight Flow γQ', 'kN/s'], '× Head h', ['Jet Power P', 'kW'], 'Hydraulic power delivered by fluid jet'),

    'sci-boyle': (p, { wrap, arrow, math, mono }) => wrap(
      `<rect x="176" y="122" width="248" height="204" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="176,92 176,326 424,326 424,92" fill="none" stroke="${p.stroke}" stroke-width="2.8"/>
       <line x1="176" y1="122" x2="424" y2="122" stroke="${p.sage}" stroke-width="2.2"/>
       <circle cx="300" cy="294" r="11" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>
       <circle cx="300" cy="156" r="28" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.4"/>` +
      arrow(140, 126, 140, 322, 'k', 2.2) + math(122, 230, 'h', p.stroke, 22) +
      mono(344, 160, '2 → P₂, V₂', p.accent, 13, 'start') + mono(344, 298, '1 → P₁, V₁', p.accent, 13, 'start') +
      mono(300, 378, 'Isothermal (T = const) | Use absolute pressure', p.muted, 12)
    ),

    'sci-combined-gas': flowCard(['State 1', 'P₁, V₁, T₁ (abs)'], 'fixed mass', ['State 2', 'P₂, V₂, T₂ (abs)'], 'Always use absolute pressure and absolute temperature (K or °R)', 'sage'),

    'sci-darcy': (p, { wrap, arrow, mono }) => wrap(
      `<rect x="88" y="232" width="424" height="58" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>
       <rect x="164" y="102" width="16" height="130" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
       <rect x="424" y="158" width="16" height="74" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
       <line x1="172" y1="102" x2="432" y2="158" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
      arrow(456, 104, 456, 156, 'a', 2.6) + mono(472, 134, 'Darcy h_L', p.accent, 13, 'start') +
      mono(300, 266, 'Length L | Diameter D | Speed v', p.stroke, 12.5)
    ),

    'sci-morse': (p, { wrap, arrow, mono }) => wrap(
      `<rect x="88" y="232" width="424" height="58" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.4"/>
       <rect x="164" y="102" width="16" height="130" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
       <rect x="424" y="158" width="16" height="74" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
       <line x1="172" y1="102" x2="432" y2="158" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
      arrow(456, 104, 456, 156, 's', 2.6) + mono(472, 134, 'Morse h_L', p.sage, 13, 'start') +
      mono(300, 266, 'Fanning/Morse friction factor f_M = f_D / 4', p.stroke, 12.5)
    ),

    'sci-continuity': (p, { wrap, arrow, mono }) => wrap(
      `<polygon points="88,144 260,144 340,180 512,180 512,236 340,236 260,272 88,272" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
      arrow(114, 208, 224, 208, 'k', 2.6) + arrow(366, 208, 492, 208, 'a', 3) +
      mono(174, 128, '1 → A₁, v₁', p.stroke, 13.5) + mono(426, 164, '2 → A₂, v₂ (faster)', p.accent, 13.5)
    ),

    'sci-venturi': (p, { wrap, arrow, mono }) => wrap(
      `<polygon points="88,144 216,144 282,184 318,184 384,144 512,144 512,268 384,268 318,228 282,228 216,268 88,268" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
      arrow(114, 206, 486, 206, 'a', 2.8, true) +
      mono(152, 124, '1 → P₁, v₁', p.stroke, 13) + mono(300, 162, '2 → Throat (P₂, v₂)', p.accent, 13)
    ),

    'sci-buoyancy': (p, { wrap, arrow, mono }) => wrap(
      `<rect x="148" y="182" width="304" height="148" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="148,116 148,330 452,330 452,116" fill="none" stroke="${p.stroke}" stroke-width="2.6"/>
       <line x1="148" y1="182" x2="452" y2="182" stroke="${p.sage}" stroke-width="2.2"/>
       <rect x="236" y="148" width="128" height="86" rx="8" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.4"/>` +
      arrow(300, 304, 300, 240, 's', 3.2) +
      mono(300, 210, 'Submerged V_d', p.accent, 12.5) + mono(300, 320, 'Buoyant Force F_b ↑', p.sage, 13.5)
    ),

    'sci-beam-ss-udl': (p, { wrap, arrow, mono }) => wrap(
      `<rect x="108" y="194" width="384" height="20" rx="3" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>
       <polygon points="108,214 94,242 122,242" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2"/>
       <polygon points="492,214 478,242 506,242" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
      [148, 224, 300, 376, 452].map(x => arrow(x, 126, x, 188, 'a', 2.4)).join('') +
      mono(300, 108, 'Uniform Load w (over Span L)', p.accent, 13.5) +
      mono(300, 286, 'Max Moment at Mid-Span (L / 2)', p.stroke, 13)
    ),

    'sci-beam-cant-udl': (p, { wrap, arrow, mono }) => wrap(
      `<line x1="108" y1="136" x2="108" y2="274" stroke="${p.stroke}" stroke-width="5"/>
       <rect x="108" y="194" width="368" height="20" rx="3" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
      [156, 232, 308, 384, 460].map(x => arrow(x, 126, x, 188, 'a', 2.4)).join('') +
      mono(300, 108, 'Uniform Load w (over Span L)', p.accent, 13.5) +
      mono(300, 286, 'Max Moment at Fixed Wall Support', p.stroke, 13)
    ),

    'sci-milling-time': flowCard(['Cut Length L', 'mm or in'], '÷ (Z·N·f)', ['Milling Time t', 'minutes'], 'Teeth Z × Spindle Speed N × Feed per tooth f', 'sage')
  });
})();
