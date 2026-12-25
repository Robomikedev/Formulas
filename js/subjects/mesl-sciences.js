(() => {
  if (!window.FormulaRegistry || !window.MeslData) return;

  window.FormulaRegistry.addTopics('math', [
      { id: 'sci-statics',     name: 'Statics & Friction',   group: 'Engineering Sciences' },
      { id: 'sci-dynamics',    name: 'Dynamics & Energy',    group: 'Engineering Sciences' },
      { id: 'sci-thermo-ee',   name: 'Heat, Electricity & Physics',   group: 'Engineering Sciences' },
      { id: 'sci-fluids-shop', name: 'Fluid Mechanics', group: 'Engineering Sciences' }
    ].map(t => Object.assign({}, t, { group: 'Engineering Sciences' })));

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
      subject: 'math', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Horizontal Force Component',
      latex: String.raw`F_x = F\cos\theta`,
      fallbackHtml: 'Fₓ = F cos θ',
      legend: [['F', 'magnitude of the applied force'], ['θ', 'angle measured from the horizontal x-axis']],
      trap: 'If θ is measured from the VERTICAL axis instead of horizontal, swap cos and sin (Fₓ = F sin θ).',
      intuition: 'Projects force F onto the horizontal axis so 2D forces sum as plain scalars.'
    },
    {
      id: 'sci-force-y',
      subject: 'math', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Vertical Force Component',
      latex: String.raw`F_y = F\sin\theta`,
      fallbackHtml: 'Fᵧ = F sin θ',
      legend: [['F', 'magnitude of the applied force'], ['θ', 'angle measured from the horizontal x-axis']],
      trap: 'Static equilibrium requires ΣFₓ = 0, ΣFᵧ = 0, and ΣM = 0 simultaneously.',
      intuition: 'Projects force F onto the vertical y-axis.'
    },
    {
      id: 'sci-force-res',
      subject: 'math', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Resultant Force Magnitude',
      latex: String.raw`R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}`,
      fallbackHtml: 'R = √[(ΣFₓ)² + (ΣFᵧ)²]',
      legend: [['ΣFₓ, ΣFᵧ', 'algebraic sums of all horizontal and vertical force components'], ['tan θ_R', 'ΣFᵧ / ΣFₓ gives resultant direction']],
      trap: 'For two concurrent forces with included angle α between their tails, Cosine Law uses +2F₁F₂ cos α.',
      intuition: 'Pythagorean combination of the net horizontal and vertical force sums.'
    },
    {
      id: 'sci-friction-block',
      subject: 'math', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Dry Block Friction',
      latex: String.raw`F_f = fN`,
      fallbackHtml: 'F_f = f · N',
      legend: [['F<sub>f</sub>', 'frictional force opposing impending or actual motion'], ['f (μ)', 'coefficient of static or kinetic friction'], ['N', 'normal reaction force perpendicular to surface']],
      trap: 'Normal force N does NOT always equal weight W—sum perpendicular forces (ΣF_⊥ = 0) on inclines or angled pulls.',
      intuition: 'Friction scales strictly with normal pressing force N, independent of contact area.'
    },
    {
      id: 'sci-belt-friction',
      subject: 'math', topics: ['sci-statics'], category: '2d', measure: 'angle',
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
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Velocity–Time',
      latex: String.raw`v_f = v_o \pm at`,
      fallbackHtml: 'v_f = v_o ± at',
      legend: [['v_o, v_f', 'initial and final velocities'], ['a (or g)', 'constant acceleration (g = 9.81 m/s² or 32.2 ft/s²)'], ['±', '+ accelerating (speeding up / falling) | − decelerating (braking / rising)']],
      trap: 'Use − when decelerating or rising upward against gravity (v_f = 0 at peak height).',
      intuition: 'Constant acceleration adds (or removes) velocity linearly with elapsed time t.'
    },
    {
      id: 'sci-rect-v2',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Velocity–Displacement',
      latex: String.raw`v_f^2 = v_o^2 \pm 2aS`,
      fallbackHtml: 'v_f² = v_o² ± 2aS',
      legend: [['S', 'linear displacement along motion path'], ['a (or g)', 'constant acceleration'], ['±', '+ accelerating (aids motion) | − decelerating (opposes motion)']],
      trap: 'Time-independent kinematic equation—ideal whenever elapsed time t is neither given nor requested.',
      intuition: 'Directly reflects Work–Energy: multiplying by ½m converts this into ΔKE = F·S.'
    },
    {
      id: 'sci-rect-s',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Displacement–Time',
      latex: String.raw`S = v_o t \pm \frac{1}{2}at^2`,
      fallbackHtml: 'S = v_o t ± (1/2)at²',
      legend: [['S', 'displacement during time interval t'], ['v_o, a', 'initial velocity and constant acceleration'], ['±', '+ accelerating along v₀ | − decelerating against v₀']],
      trap: 'Match length and time units strictly (m/s with s, or ft/s with s).',
      intuition: 'Equals the trapezoid area under a linear velocity–time graph.'
    },
    {
      id: 'sci-circ-w',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'angle',
      title: 'Rotational Angular Velocity',
      latex: String.raw`\omega_f = \omega_o \pm \alpha t`,
      fallbackHtml: 'ω_f = ω_o ± αt',
      legend: [['ω_o, ω_f', 'initial and final angular velocities (rad/s or rev/s)'], ['α', 'constant angular acceleration'], ['±', '+ angular acceleration (spinning up) | − angular deceleration (slowing down)']],
      trap: 'Never mix rpm with seconds—divide rpm by 60 for rev/s, or multiply by 2π/60 for rad/s.',
      intuition: 'Mirrors rectilinear v_f = v_o ± at 1-to-1 in rotational coordinates.'
    },
    {
      id: 'sci-circ-v',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Tangential Rim Velocity',
      latex: String.raw`v = \pi DN`,
      fallbackHtml: 'v = πDN = 2πrN',
      legend: [['D', 'rotating diameter (2r)'], ['N', 'rotational speed in rev/s (divide rpm by 60)']],
      trap: 'Convert rpm to rps (÷ 60) to get m/s or ft/s; keep rpm for m/min or ft/min.',
      intuition: 'One revolution travels circumference πD, so N revolutions per second travel πDN.'
    },
    {
      id: 'sci-circ-an',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Normal (Centripetal) Acceleration',
      latex: String.raw`a_N = \frac{v^2}{r}`,
      fallbackHtml: 'a_N = v² / r',
      legend: [['v', 'tangential speed along circular path'], ['r', 'radius of curvature (directed inward toward center)']],
      trap: 'Total acceleration on a speeding curve combines normal and tangential components: a = √(a_N² + a_T²).',
      intuition: 'Even at constant speed, turning inward continuously changes the velocity vector direction.'
    },
    {
      id: 'sci-proj-time',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Total Flight Time',
      latex: String.raw`T = \frac{2v_o\sin\theta}{g}`,
      fallbackHtml: 'T = 2 v_o sin θ / g',
      legend: [['v_o, θ', 'launch speed and elevation angle'], ['T', 'total time to return to launch elevation']],
      trap: 'Valid ONLY for level ground (equal launch and landing elevations); time to peak is half: T/2.',
      intuition: 'Symmetrical rise and fall times each equal (v_o sin θ)/g.'
    },
    {
      id: 'sci-proj-range',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Horizontal Range',
      latex: String.raw`R = \frac{v_o^2\sin 2\theta}{g}`,
      fallbackHtml: 'R = v_o² sin(2θ) / g',
      legend: [['R', 'maximum level-ground horizontal distance (peaking at θ = 45°)'], ['v_o, θ', 'launch speed and elevation angle']],
      trap: 'Applies ONLY when launch and landing elevations are equal! For elevated launches use the trajectory equation y(x).',
      intuition: 'Product of constant horizontal speed (v_o cos θ) and total flight time T.'
    },
    {
      id: 'sci-proj-height',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Maximum Height',
      latex: String.raw`H = \frac{v_o^2\sin^2\theta}{2g}`,
      fallbackHtml: 'H = v_o² sin²θ / (2g)',
      legend: [['H', 'vertical apex height above launch point (where v_y = 0)'], ['v_o sin θ', 'initial vertical velocity component']],
      trap: 'Square sin θ (NOT sin 2θ as in Range).',
      intuition: 'Follows directly from v_y² = v_oy² − 2gH with v_y = 0 at the peak.'
    },
    {
      id: 'sci-proj-traj',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Trajectory Equation',
      latex: String.raw`y = x\tan\theta - \frac{gx^2}{2v_o^2\cos^2\theta}`,
      fallbackHtml: 'y = x tan θ − g x² / (2 v_o² cos²θ)',
      legend: [['(x, y)', 'horizontal and vertical coordinates relative to launch point'], ['v_o, θ', 'launch speed and angle']],
      trap: 'When landing BELOW the launch height (e.g., cliff), plug in a NEGATIVE y value!',
      intuition: 'Eliminates time t between x = (v_o cos θ)t and y = (v_o sin θ)t − ½gt², revealing a parabola.'
    },
    {
      id: 'sci-ref',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: "Newton's 2nd Law & Reverse Effective Force",
      latex: String.raw`F_R = \frac{W}{g}a`,
      fallbackHtml: 'F_R = m·a = (W / g)·a',
      legend: [['W / g', 'mass m (kg in SI with g = 9.81; slugs in English with g = 32.2)'], ['F_R', 'inertial force opposing acceleration']],
      trap: 'In English units, pounds (lb) is WEIGHT W—always divide W by 32.2 ft/s² to get mass in slugs.',
      intuition: "D'Alembert's principle adds F_R opposing acceleration so dynamic systems solve like plain statics (ΣF = 0)."
    },
    {
      id: 'sci-work',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Mechanical Work',
      latex: String.raw`W = (F\cos\theta)S`,
      fallbackHtml: 'W = (F cos θ) · S',
      legend: [['F cos θ', 'force component parallel to displacement S'], ['W', 'work done in Joules (N·m) or ft·lb']],
      trap: 'Forces perpendicular to motion (θ = 90°, such as normal force N) do ZERO mechanical work.',
      intuition: 'Only the portion of force pushing along the actual travel direction transfers energy.'
    },
    {
      id: 'sci-pe',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Gravitational Potential Energy',
      latex: String.raw`PE = mgh`,
      fallbackHtml: 'PE = m · g · h',
      legend: [['m, g', 'mass and gravitational acceleration (mg = Weight W)'], ['h', 'elevation above chosen reference datum']],
      trap: 'In English units, W·h (lb·ft) already includes g—do not multiply lb by 32.2 again.',
      intuition: 'Stored work required to lift weight mg vertically to height h.'
    },
    {
      id: 'sci-ke',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Translational Kinetic Energy',
      latex: String.raw`KE = \frac{1}{2}mv^2`,
      fallbackHtml: 'KE = (1/2) m v²',
      legend: [['m', 'mass (kg or slugs = W/32.2)'], ['v', 'linear speed (m/s or ft/s)']],
      trap: 'Doubling speed quadruples kinetic energy because velocity is squared.',
      intuition: 'Work required to accelerate mass m from rest up to speed v.'
    },
    {
      id: 'sci-ke-rot',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Rotational Kinetic Energy',
      latex: String.raw`KE_{\text{rot}} = \frac{1}{2}I_m\omega^2`,
      fallbackHtml: 'KE_rot = (1/2) Im ω²',
      legend: [['I<sub>m</sub>', 'mass moment of inertia (kg·m²)'], ['ω', 'angular velocity in RADIANS per second']],
      trap: 'ω MUST be in rad/s (multiply rpm by 2π/60), never rpm.',
      intuition: 'Rotational counterpart of ½mv² replacing mass m with Im and speed v with ω.'
    },
    {
      id: 'sci-power-rot',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Rotating Shaft Power',
      latex: String.raw`P = 2\pi TN`,
      fallbackHtml: 'P = 2π T N',
      legend: [['T', 'shaft torque (N·m or lb·ft)'], ['N', 'rotational speed (rev/s for Watts; 1 hp = 0.746 kW = 33,000 ft·lb/min)']],
      trap: 'Divide rpm by 60 so N is in rev/s when computing Watts (N·m/s) from torque in N·m.',
      intuition: 'Linear power P = Fv translated to a rotating shaft (P = Tω = 2πTN).'
    },
    {
      id: 'sci-impulse',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Impulse–Momentum Theorem',
      latex: String.raw`Ft = m(v_f - v_o)`,
      fallbackHtml: 'F · t = m(v_f − v_o)',
      legend: [['Ft', 'linear impulse (average force × impact duration)'], ['m(v_f − v_o)', 'change in linear momentum Δp']],
      trap: 'Velocities are signed vectors—if a ball rebounds backward, v_f has the OPPOSITE sign to v_o!',
      intuition: 'A net force acting over time t produces an equal change in linear momentum.'
    },
    {
      id: 'sci-momentum',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Conservation of Linear Momentum',
      latex: String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`,
      fallbackHtml: 'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′',
      legend: [['v₁, v₂', 'signed velocities before collision'], ['v₁′, v₂′', 'signed velocities after collision']],
      trap: 'Assign + to one direction and − to the opposite before plugging in speeds.',
      intuition: 'Internal collision forces cancel in equal-opposite pairs so total system momentum stays constant.'
    },
    {
      id: 'sci-restitution',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Coefficient of Restitution',
      latex: String.raw`e = \left|\frac{v_1' - v_2'}{v_1 - v_2}\right|`,
      fallbackHtml: 'e = |(v₁′ − v₂′) / (v₁ − v₂)|',
      legend: [['e = 1', 'perfectly elastic impact (kinetic energy conserved)'], ['e = 0', 'perfectly plastic impact (bodies stick together)']],
      trap: 'Relative velocity of separation divided by relative velocity of approach—watch velocity signs.',
      intuition: 'Measures the bounciness of an impact on a 0 to 1 scale.'
    },
    {
      id: 'sci-centrifugal',
      subject: 'math', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Centrifugal Force',
      latex: String.raw`F_c = \frac{mv^2}{r}`,
      fallbackHtml: 'F_c = mv² / r = Wv² / (gr)',
      legend: [['m, v, r', 'mass, tangential speed, and turn radius'], ['Vertical loop', 'T_top = F_c − W (min at v = √gr) | T_bot = F_c + W']],
      trap: 'At the top of a vertical loop, gravity aids inward pull so tension is F_c − W; at the bottom it is F_c + W.',
      intuition: 'Inward centripetal force required to bend mass m continuously along radius r.'
    },
    {
      id: 'sci-banking',
      subject: 'math', topics: ['sci-dynamics', 'sci-statics'], category: '2d', measure: 'angle',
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
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Sensible Heat Transfer',
      latex: String.raw`Q = mc_p(t_2 - t_1)`,
      fallbackHtml: 'Q = m · c_p · (t₂ − t₁)',
      legend: [['m, c_p', 'mass and specific heat (water → 4.187 kJ/kg·K = 1 Btu/lb·°R)'], ['Calorimetry', 'Q_gain = Q_loss → m₁c_p1(t_e − t₁) = m₂c_p2(t₂ − t_e)']],
      trap: 'Always write Δt as (higher − lower) on both sides of a calorimetry mixture balance.',
      intuition: 'Sensible heat raises temperature without changing phase.'
    },
    {
      id: 'sci-latent-heat',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Latent Heat of Phase Change',
      latex: String.raw`Q_L = mL`,
      fallbackHtml: 'Q_L = m · L',
      legend: [['L_f (water)', 'fusion = 334–335 kJ/kg (144 Btu/lb) at 0°C'], ['L_v (water)', 'vaporization = 2257 kJ/kg (970 Btu/lb) at 100°C']],
      trap: 'Temperature stays CONSTANT during melting and boiling—NEVER multiply latent heat L by Δt!',
      intuition: 'Breaks intermolecular bonds during a phase transition at flat temperature.'
    },
    {
      id: 'sci-thermal-lin',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Linear Thermal Expansion',
      latex: String.raw`\Delta L = \alpha_T L_0(t_2 - t_1)`,
      fallbackHtml: 'ΔL = α_T · L₀ · (t₂ − t₁)',
      legend: [['α<sub>T</sub> (steel)', '11.7 × 10⁻⁶ /°C = 6.5 × 10⁻⁶ /°F'], ['L₀', 'original length at temperature t₁']],
      trap: 'Check whether the question asks for the CHANGE ΔL or the FINAL length L_f = L₀ + ΔL.',
      intuition: 'Heating widens atomic spacing uniformly in proportion to original length and Δt.'
    },
    {
      id: 'sci-thermal-vol',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'volume',
      title: 'Volumetric Thermal Expansion',
      latex: String.raw`\Delta V = \beta V_1(t_2 - t_1)`,
      fallbackHtml: 'ΔV = β · V₁ · (t₂ − t₁)',
      legend: [['β', 'volumetric expansion coefficient (≈ 3 α_T for isotropic solids)'], ['V₁', 'initial volume at t₁']],
      trap: 'For isotropic solids, β ≈ 3 α_T (three perpendicular expansion directions).',
      intuition: 'Expanding along x, y, and z simultaneously triples the linear expansion rate.'
    },
    {
      id: 'sci-ohms-law',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: "Ohm's Law",
      latex: String.raw`V = IR`,
      fallbackHtml: 'V = I · R',
      legend: [['V', 'voltage / potential difference (Volts)'], ['I, R', 'electric current (Amperes) and resistance (Ohms)']],
      trap: 'In linear resistors, voltage drop is directly proportional to current through the element.',
      intuition: 'Voltage pushes current through electrical resistance.'
    },
    {
      id: 'sci-elec-power',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Electric Power',
      latex: String.raw`P = VI`,
      fallbackHtml: 'P = V · I = I²R = V²/R',
      legend: [['P', 'electrical power in Watts (1 W = 1 J/s)'], ['Energy E', 'P·t = VIt (Joules)']],
      trap: 'Substituting V = IR gives P = I²R (best for series) and P = V²/R (best for parallel).',
      intuition: 'Rate at which electrical energy is delivered or dissipated per second.'
    },
    {
      id: 'sci-wire-res',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Conductor Wire Resistance',
      latex: String.raw`R = \rho\frac{L}{A}`,
      fallbackHtml: 'R = ρ · L / A',
      legend: [['ρ', 'material resistivity (Ω·m or Ω·CM/ft)'], ['L, A', 'conductor length and cross-sectional area']],
      trap: 'Stretching a wire to k times its length at constant volume shrinks A by k, multiplying R by k²!',
      intuition: 'Longer wires add more obstacle path (R ∝ L); wider areas open more parallel lanes (R ∝ 1/A).'
    },
    {
      id: 'sci-circ-mils',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Circular Mils Wire Area',
      latex: String.raw`A_{\text{CM}} = (1000\,d_{\text{in}})^2`,
      fallbackHtml: 'A_CM = (1000 · d_in)² = d_mils²',
      legend: [['d_in', 'wire diameter in inches (1 mil = 0.001 in)'], ['A_CM', 'cross-sectional area in circular mils']],
      trap: '1 circular mil is already a circular unit—do NOT multiply by π/4!',
      intuition: 'Avoids π in wire gauge tables by defining 1 CM as the area of a 1-mil diameter circle.'
    },
    {
      id: 'sci-res-series',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Series Resistance (and Inductance)',
      latex: String.raw`R_T = R_1 + R_2`,
      fallbackHtml: 'R_T = R₁ + R₂ (same rule for inductors L)',
      legend: [['Series', 'same current I through all elements; voltages add V_T = V₁ + V₂']],
      trap: 'Inductors (L) combine identically to resistors; capacitors (C) follow the opposite rule.',
      intuition: 'Stacking resistors end-to-end forces current through every obstacle sequentially.'
    },
    {
      id: 'sci-res-parallel',
      subject: 'math', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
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
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Hydrostatic Pressure & Head',
      latex: String.raw`P = \gamma h`,
      fallbackHtml: 'P = γ · h',
      legend: [['γ (w)', 'specific weight = SG × γ_water (water → 9.81 kN/m³ = 62.4 lb/ft³)'], ['h', 'vertical depth / pressure head']],
      trap: 'Using γ = 9.81 kN/m³ with h in meters gives pressure P directly in kPa.',
      intuition: 'Static fluid pressure equals the weight of a unit-area fluid column of height h.'
    },
    {
      id: 'sci-vel-head',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Torricelli Jet Velocity',
      latex: String.raw`v = \sqrt{2gh}`,
      fallbackHtml: 'v = √(2gh)',
      legend: [['h', 'free-surface head above the orifice'], ['v', 'ideal jet exit velocity (multiply by C_v for actual)']],
      trap: 'Matches free-fall speed from height h; rearranging gives velocity head h_v = v²/(2g).',
      intuition: 'Converts static pressure head completely into kinetic velocity head.'
    },
    {
      id: 'sci-flow-rate',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Volume Flow Rate (Discharge)',
      latex: String.raw`Q = C_d Av`,
      fallbackHtml: 'Q = C_d · A · v = ṁ / ρ',
      legend: [['A, v', 'cross-sectional area and mean velocity'], ['C_d', 'discharge coefficient (C_d = 1 for ideal pipe flow)']],
      trap: 'Also equals mass flow rate divided by density (Q = ṁ/ρ).',
      intuition: 'Swept fluid volume passing cross-section A every second.'
    },
    {
      id: 'sci-jet-power',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'area',
      title: 'Hydraulic Jet Power',
      latex: String.raw`P_{\text{jet}} = \gamma Qh`,
      fallbackHtml: 'P_jet = γ · Q · h',
      legend: [['γ, Q', 'specific weight (kN/m³) and volume flow rate (m³/s)'], ['h', 'total head (m) → gives P directly in kW']],
      trap: 'Watch kN vs N: γ in kN/m³ × Q in m³/s × h in m yields kW directly!',
      intuition: 'Weight flow rate (γQ) multiplied by energy per unit weight (h).'
    },
    {
      id: 'sci-boyle',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: "Boyle's Law (Isothermal Underwater Gas)",
      latex: String.raw`P_1V_1 = P_2V_2`,
      fallbackHtml: 'P₁ V₁ = P₂ V₂ (T = const)',
      legend: [['P₁, P₂', 'ABSOLUTE pressures (P_abs = γh + P_atm; P_atm = 101.325 kPa = 14.7 psi)'], ['V₁, V₂', 'gas bubble or inverted-cylinder volumes']],
      trap: 'Keyword "slowly" (or no T given) means isothermal. ALWAYS add P_atm to gage pressure γh!',
      intuition: 'At constant temperature, halving absolute pressure doubles gas volume.'
    },
    {
      id: 'sci-combined-gas',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Combined Ideal Gas Law',
      latex: String.raw`\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}`,
      fallbackHtml: 'P₁V₁ / T₁ = P₂V₂ / T₂',
      legend: [['P₁, P₂', 'ABSOLUTE pressures (never gage alone)'], ['T₁, T₂', 'ABSOLUTE temperatures in K (°C + 273) or °R (°F + 460)']],
      trap: 'NEVER plug °C or °F directly into gas laws—always convert to Kelvin or Rankine first.',
      intuition: 'Links pressure, volume, and temperature states for any fixed mass of ideal gas.'
    },
    {
      id: 'sci-darcy',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Pipe Head Loss (Darcy–Weisbach)',
      latex: String.raw`h_f = \frac{fLv^2}{2gD}`,
      fallbackHtml: 'h_f = f L v² / (2gD)',
      legend: [['f', 'Darcy friction factor (≈ 0.02; 4× Fanning/Morse f)'], ['L, D, v', 'pipe length, internal diameter, and mean velocity']],
      trap: 'Pressure drop along the pipe is simply ΔP = γ·h_f.',
      intuition: 'Friction head loss scales with L/D and velocity head v²/(2g).'
    },
    {
      id: 'sci-morse',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Pipe Head Loss (Morse / Fanning)',
      latex: String.raw`h_f = \frac{2f_fLv^2}{gD}`,
      fallbackHtml: 'h_f = 2 ff L v² / (gD)',
      legend: [['f<sub>f</sub>', 'Morse/Fanning friction factor (1/4 of Darcy f; ≈ 0.005)'], ['L, D, v', 'pipe length, diameter, and velocity']],
      trap: 'Check which friction factor convention is given: Morse multiplies by 2/(gD) whereas Darcy divides by 2gD.',
      intuition: 'Identical physics to Darcy–Weisbach using the Fanning shear-stress friction factor.'
    },
    {
      id: 'sci-continuity',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Fluid Continuity Equation',
      latex: String.raw`A_1v_1 = A_2v_2`,
      fallbackHtml: 'A₁ v₁ = A₂ v₂',
      legend: [['A₁, A₂', 'pipe cross-sectional areas (so v₁/v₂ = (D₂/D₁)²)'], ['v₁, v₂', 'mean velocities at sections 1 and 2']],
      trap: 'Velocity ratios scale with the SQUARE of diameter ratios—halving pipe diameter quadruples fluid velocity!',
      intuition: 'Incompressible mass conservation: volume entering per second equals volume leaving per second.'
    },
    {
      id: 'sci-venturi',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Horizontal Venturi Meter',
      latex: String.raw`\frac{P_1 - P_2}{\gamma} = \frac{v_2^2 - v_1^2}{2g}`,
      fallbackHtml: '(P₁ − P₂) / γ = (v₂² − v₁²) / (2g)',
      legend: [['1, 2', 'wide inlet (1) and constricted throat (2)'], ['Venturi', 'measures VOLUME flow rate Q (Pitot tube measures velocity v)']],
      trap: 'For a vertical downward Venturi, subtract elevation drop h on the right-hand side.',
      intuition: 'Accelerating flow through a narrower throat trades static pressure head for velocity head.'
    },
    {
      id: 'sci-buoyancy',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Archimedes Principle (Buoyant Force)',
      latex: String.raw`F_b = \gamma V_d`,
      fallbackHtml: 'F_b = γ · V_d',
      legend: [['γ', 'specific weight of displaced fluid (SG_F × γ_water)'], ['V_d', 'displaced (submerged) volume (Floating → W = F_b; Submerged → W = R + F_b)']],
      trap: 'For a floating body, submerged fraction V_d/V_o equals SG_object / SG_fluid directly.',
      intuition: 'Upward buoyant force always equals the weight of the fluid displaced by the submerged volume.'
    },
    {
      id: 'sci-beam-ss-udl',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'area',
      title: 'Simply Supported Beam Max Moment (UDL)',
      latex: String.raw`M_{\max} = \frac{wL^2}{8}`,
      fallbackHtml: 'M_max = wL² / 8 (Mid-span point load: PL / 4)',
      legend: [['w', 'uniform distributed load per unit length (N/m or lb/ft)'], ['L', 'total beam span length']],
      trap: 'Occurs at mid-span; for a concentrated mid-span point load P instead of UDL, M_max = PL/4.',
      intuition: 'Support reactions wL/2 and distributed load centroid balance to peak bending moment at the center.'
    },
    {
      id: 'sci-beam-cant-udl',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'area',
      title: 'Cantilever Beam Max Moment (UDL)',
      latex: String.raw`M_{\max} = \frac{wL^2}{2}`,
      fallbackHtml: 'M_max = wL² / 2 (End point load: PL)',
      legend: [['w, L', 'uniform distributed load and cantilever span length'], ['End load', 'M_max = PL at fixed wall (mid-span load → PL/2)']],
      trap: 'Notice the 4× ratio: a cantilever under UDL carries wL²/2—four times a simply supported beam (wL²/8)!',
      intuition: 'Total load wL acts at midpoint L/2 from the fixed wall, creating wall moment (wL)(L/2) = wL²/2.'
    },
    {
      id: 'sci-milling-time',
      subject: 'math', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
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

})();
