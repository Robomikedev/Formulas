(() => {
  if (!window.FormulaRegistry || !window.MeslData) return;

  // Activate Engineering Sciences Subject Tab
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
    // ==================== STATICS & FRICTION (DAY 15) ====================
    {
      id: 'sci-statics-forces',
      subject: 'eng-sciences', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Force Components, Resultants & Equilibrium',
      latex: String.raw`F_x=F\cos\theta,\quad F_y=F\sin\theta,\quad R=\sqrt{(\Sigma F_x)^2+(\Sigma F_y)^2},\quad \Sigma F_h=\Sigma F_v=\Sigma M=0`,
      fallbackHtml: 'Fₓ = F cos θ · Fᵧ = F sin θ · R = √[(ΣFₓ)²+(ΣFᵧ)²] · ΣF_h = ΣF_v = ΣM = 0',
      legend: [['R (2 forces)', '√(F₁² + F₂² − 2F₁F₂ cos θ) where θ = 180° − included angle α'], ['tan θ_R', 'ΣFᵧ / ΣFₓ gives resultant direction angle'], ['Equilibrium', 'all horizontal forces, vertical forces, and moments sum to zero']],
      trap: 'When applying the Cosine Law to two concurrent forces with included angle α between their tails, the formula uses +2F₁F₂ cos α (equivalently −2F₁F₂ cos(180° − α)).',
      intuition: 'Resolving every force into perpendicular x and y components reduces 2D vector addition into plain scalar sums.'
    },
    {
      id: 'sci-friction-block',
      subject: 'eng-sciences', topics: ['sci-statics'], category: '2d', measure: 'length',
      title: 'Dry Block Friction',
      latex: String.raw`F_r = fN`,
      fallbackHtml: 'F_r = f · N',
      legend: [['F_r', 'frictional force opposing impending or actual relative motion'], ['f (μ)', 'coefficient of static (at rest) or kinetic (moving) friction'], ['N', 'normal reaction force perpendicular to the contact surface']],
      trap: 'Normal force N does NOT always equal weight W—if a pulling force is angled or the block rests on an incline, sum perpendicular forces (ΣF_⊥ = 0) to find N first.',
      intuition: 'Friction scales strictly with how hard the two surfaces press together (N), not with contact surface area.'
    },
    {
      id: 'sci-belt-friction',
      subject: 'eng-sciences', topics: ['sci-statics'], category: '2d', measure: 'angle',
      title: 'Belt Friction Equation',
      latex: String.raw`\frac{F_1}{F_2} = e^{f\theta}`,
      fallbackHtml: 'F₁ / F₂ = e^(fθ)',
      legend: [['F₁, F₂', 'tight-side tension (F₁ > F₂) and slack-side tension'], ['f', 'coefficient of friction between belt and pulley'], ['θ', 'angle of contact wrap in RADIANS (1 turn = 2π rad)']],
      trap: 'Angle of contact θ MUST be in RADIANS, never degrees! Convert degrees via θ_rad = θ_deg × π/180 (180° = π rad).',
      intuition: 'Each tiny arc dθ multiplies belt tension by a constant percentage, compounding exponentially around the wrap angle.'
    },

    // ==================== DYNAMICS, WORK, ENERGY & MOMENTUM (DAYS 15–16) ====================
    {
      id: 'sci-rectilinear',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Rectilinear Motion & Free-Falling Bodies',
      latex: String.raw`v_f = v_o \pm at,\qquad v_f^2 = v_o^2 \pm 2aS,\qquad S = v_o t \pm \frac{1}{2}at^2`,
      fallbackHtml: 'v_f = v_o ± at · v_f² = v_o² ± 2aS · S = v_o t ± (1/2)at²',
      legend: [['v_o, v_f', 'initial and final velocities (uniform speed: S = vt)'], ['a (or g)', 'constant acceleration (+ speeding up / falling down, − slowing / rising up)'], ['g', '9.81 m/s² (SI) or 32.2 ft/s² (English)']],
      trap: 'Keep sign conventions strict: for a body thrown straight upward, v_f = 0 at peak height and g is negative (−) on the way up.',
      intuition: 'Under constant acceleration, velocity changes linearly with time so displacement equals the trapezoid area under the v–t line.'
    },
    {
      id: 'sci-circular',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'angle',
      title: 'Circular & Rotational Kinematics',
      latex: String.raw`\omega_f=\omega_o\pm\alpha t,\quad \omega_f^2=\omega_o^2\pm 2\alpha\theta,\quad \theta=\omega_o t\pm\frac{1}{2}\alpha t^2,\quad v=\pi DN,\quad a_N=\frac{v^2}{r}`,
      fallbackHtml: 'ω_f = ω_o ± αt · v = 2πrN = πDN · a_N = v²/r',
      legend: [['ω, α, θ', 'angular velocity (rad/s or rev/s), angular acceleration, angular displacement'], ['v = 2πrN', 'tangential speed for radius r and rotational speed N (rev/s)'], ['a_N = v²/r', 'normal (centripetal) acceleration directed toward center']],
      trap: 'Never mix rev/min (rpm) with seconds—divide rpm by 60 to get rev/s, or multiply by 2π/60 to get rad/s.',
      intuition: 'Every rotational kinematic equation mirrors rectilinear motion 1-to-1 by replacing (S, v, a) with (θ, ω, α).'
    },
    {
      id: 'sci-projectile',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Projectile Motion (Range & Max Height)',
      latex: String.raw`T=\frac{2v_o\sin\theta}{g},\quad R=\frac{v_o^2\sin 2\theta}{g},\quad H=\frac{v_o^2\sin^2\theta}{2g},\quad y=x\tan\theta-\frac{gx^2}{2v_o^2\cos^2\theta}`,
      fallbackHtml: 'x = (v_o cos θ)t · y = (v_o sin θ)t − (1/2)gt² · R = v_o² sin(2θ)/g · H = v_o² sin²θ/(2g)',
      legend: [['v_ox = v_o cos θ', 'constant horizontal velocity component (v_fx = v_ox)'], ['R, H', 'level-ground maximum horizontal range (max at θ = 45°) and peak height'], ['v_f', 'resultant speed √(v_fx² + v_fy²) at any point along trajectory']],
      trap: 'R = v_o² sin(2θ)/g applies ONLY when launch and landing elevations are equal! If landing below launch elevation, plug NEGATIVE y into y = (v_o sin θ)t − ½gt².',
      intuition: 'Horizontal motion coasts at constant speed while vertical motion obeys standard free fall—connected solely by shared time t.'
    },
    {
      id: 'sci-ref',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: "Newton's 2nd Law & Reverse Effective Force",
      latex: String.raw`F_R = ma = \frac{W}{g}a`,
      fallbackHtml: 'F_R = m·a = (W / g)·a',
      legend: [['SI Units', 'm (kg), a (m/s²), W (N), g = 9.81 m/s²'], ['English Units', 'm = W/g (slugs), a (ft/s²), W (lb), g = 32.2 ft/s²'], ['Direction', 'opposite to motion when accelerating; same direction when decelerating']],
      trap: 'In English units, pounds (lb) is WEIGHT W, not mass—always divide W by g = 32.2 ft/s² to obtain mass in slugs.',
      intuition: "D'Alembert's principle adds inertial force F_R opposing acceleration so dynamic problems solve like plain statics (ΣF = 0)."
    },
    {
      id: 'sci-work-energy',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'area',
      title: 'Work, Power & Mechanical Energy',
      latex: String.raw`W=(F\cos\theta)S,\quad PE=mgh,\quad KE=\frac{1}{2}mv^2,\quad KE_{\text{rot}}=\frac{1}{2}I\omega^2,\quad P=Fv=2\pi TN`,
      fallbackHtml: 'Work = F cos θ · S · PE = mgh · KE = ½mv² · KE_rot = ½Iω² · Power = Fv = 2πTN',
      legend: [['I, ω', 'mass moment of inertia (kg·m²) and angular speed (rad/s)'], ['Efficiency e', 'P_out/P_in = W_out/W_in = E_out/E_in'], ['1 hp', '0.746 kW = 33,000 ft·lb/min = 2545 Btu/hr = 42.42 Btu/min']],
      trap: 'In rotating shaft power P = 2πTN, N must be in rev/s (rps) for Watts (N·m/s) when torque T is in N·m—divide rpm by 60.',
      intuition: 'Work transfers energy into height (PE) or motion (KE); power measures how rapidly that energy transfer happens per second.'
    },
    {
      id: 'sci-impulse-momentum',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Impulse, Momentum & Coefficient of Restitution',
      latex: String.raw`Ft=\Delta(mv),\quad m_1v_1+m_2v_2=m_1v_1'+m_2v_2',\quad e=\left|\frac{v_1'-v_2'}{v_1-v_2}\right|,\quad h=\frac{v^2}{2g}`,
      fallbackHtml: 'Impulse = Ft · Momentum = mv · m₁v₁+m₂v₂ = m₁v₁′+m₂v₂′ · e = |(v₁′−v₂′)/(v₁−v₂)|',
      legend: [['v₁, v₂ / v₁′, v₂′', 'velocities before and after impact (signed along line of impact)'], ['e', 'restitution ratio (1 = perfectly elastic, 0 = coupled/plastic impact)'], ['h = v²/(2g)', 'vertical swing rise of a hanging ballistic pendulum after impact']],
      trap: 'Momentum is a VECTOR—assign positive (+) to one direction and negative (−) to the opposite direction before writing conservation or restitution equations.',
      intuition: 'In isolated collisions, internal impact forces cancel in equal-opposite pairs so total system momentum stays strictly unchanged.'
    },
    {
      id: 'sci-centrifugal',
      subject: 'eng-sciences', topics: ['sci-dynamics'], category: '2d', measure: 'length',
      title: 'Centrifugal Force & Vertical Circle Tension',
      latex: String.raw`F_c=\frac{mv^2}{r}=\frac{Wv^2}{gr},\quad a=\sqrt{a_N^2+a_T^2},\quad T_{\text{top}}=F_c-W,\quad T_{\text{bot}}=F_c+W`,
      fallbackHtml: 'F_c = mv²/r = Wv²/(gr) · Top: T = F_c − W · Bottom: T = F_c + W',
      legend: [['a_N, a_T', 'normal acceleration v²/r and tangential acceleration dv/dt'], ['T_top, T_bot', 'cable tension at top (minimum) and bottom (maximum) of vertical loop']],
      trap: 'Minimum speed to clear the top of a vertical loop without slack occurs at T_top = 0, giving F_c = W → v_min = √(gr).',
      intuition: 'At the top, gravity helps pull inward so cable tension is reduced (F_c − W); at the bottom, the cable must support weight AND turn the mass (F_c + W).'
    },
    {
      id: 'sci-banking',
      subject: 'eng-sciences', topics: ['sci-dynamics', 'sci-statics'], category: '2d', measure: 'angle',
      title: 'Banked & Unbanked Highway Curves',
      latex: String.raw`\frac{v^2}{gR} = \tan(\theta + \phi) = \frac{\tan\theta + f}{1 - f\tan\theta},\qquad \text{Unbanked: } f = \frac{v^2}{gR}`,
      fallbackHtml: 'Banked: tan(θ + φ) = v²/(gR) · Unbanked: f = v²/(gR)',
      legend: [['θ', 'road superelevation (banking) angle'], ['φ (x)', 'side-thrust friction angle (tan φ = f; φ = 0 for ideal frictionless bank)'], ['R', 'horizontal radius of curvature of the turn']],
      trap: 'For ideal (zero-friction) banking where tires experience no side slip, set φ = 0 → tan θ = v²/(gR). Match units of v and R (m/s & m, or ft/s & ft).',
      intuition: 'Tilting the road aims part of the normal force inward to supply centripetal force, raising the safe turning speed.'
    },

    // ==================== THERMO & BASIC CIRCUITS (DAY 16) ====================
    {
      id: 'sci-specific-heat',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Sensible Heat & Calorimetry Balance',
      latex: String.raw`Q = mc_p(t_2 - t_1),\qquad [m_1 c_{p1}(t_e - t_1)]_{\text{gain}} = [m_2 c_{p2}(t_2 - t_e)]_{\text{loss}}`,
      fallbackHtml: 'Q = m c_p (t₂ − t₁) · Q_gain = Q_loss',
      legend: [['m, c_p', 'mass and specific heat capacity of substance'], ['t_e', 'final thermal equilibrium temperature between t₁ and t₂']],
      trap: 'Always write Δt as (higher − lower) on both sides of Q_gain = Q_loss: (t_e − t_cold) on the gaining side and (t_hot − t_e) on the losing side.',
      intuition: 'In an insulated mixture, thermal energy leaving the hotter body flows completely into the cooler body until temperatures equalize.'
    },
    {
      id: 'sci-water-phases',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'area',
      title: 'Phases of Water (Sensible & Latent Heat)',
      latex: String.raw`Q_T = mc_{ps}(0-t_1) + mL_f + mc_{pL}(100-0) + mL_v + mc_{pv}(t_2-100)`,
      fallbackHtml: 'Q_T = m·c_ps·Δt₁ + m·L_f + m·c_pL·100 + m·L_v + m·c_pv·Δt₂',
      legend: [['Water c_p', 'Liquid: 4.187 kJ/kg·K (1 Btu/lb·°R) · Ice: 2.09 (0.5) · Vapor: 2.0–2.01 (0.49)'], ['Latent Heats', 'Fusion L_f = 334–335 kJ/kg (144 Btu/lb) · Vaporization L_v = 2257 kJ/kg (970 Btu/lb)']],
      trap: 'Temperature stays CONSTANT during melting (0°C / 32°F) and boiling (100°C / 212°F)—never multiply latent heat L_f or L_v by Δt.',
      intuition: 'Sensible heat speeds up molecules (raises T); latent heat breaks intermolecular bonds (changes phase at flat T).'
    },
    {
      id: 'sci-thermal-exp',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Linear & Volumetric Thermal Expansion',
      latex: String.raw`\Delta L = k_L L_0(t_2 - t_1),\qquad \Delta V = k_V V_1(t_2 - t_1),\qquad k_V \approx 3k_L`,
      fallbackHtml: 'ΔL = k_L L₀(t₂ − t₁) · ΔV = k_V V₁(t₂ − t₁)',
      legend: [['k_L (steel)', '11.7 × 10⁻⁶ m/(m·°C) = 6.5 × 10⁻⁶ in/(in·°F)'], ['ΔL = L_f − L₀', 'change in length (positive when heated, negative when cooled)'], ['k_V', 'volumetric expansion coefficient (≈ 3k_L for isotropic solids)']],
      trap: 'Check whether the question asks for the CHANGE ΔL or the FINAL length L_f = L₀ + ΔL, and match °C vs °F units on k_L.',
      intuition: 'Heating widens atomic vibration spacing uniformly in all directions—scaling length linearly and volume at 3× that rate.'
    },
    {
      id: 'sci-ohms-wire',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: "Ohm's Law, Power & Wire Resistance",
      latex: String.raw`V=IR,\quad P=VI=I^2R=\frac{V^2}{R},\quad E=VIt,\quad R=\rho\frac{L}{A},\quad A_{\text{CM}}=(1000\,d_{\text{in}})^2`,
      fallbackHtml: 'V = IR · P = VI = I²R = V²/R · Q = It · R = ρL/A · CM = (1000 d_in)²',
      legend: [['Q = It', 'electric charge in Coulombs (t in seconds); Energy E = VQ = VIt (Joules)'], ['ρ, L, A', 'wire resistivity, conductor length, and cross-sectional area'], ['CM', 'circular mils area = (diameter in mils)² = (d_in × 1000)²']],
      trap: '1 circular mil is the area of a 1-mil diameter circle (NOT a square), so A_CM = d_mils² with NO factor of π/4.',
      intuition: 'Longer wires add more obstacle path (R ∝ L), while wider cross-sections open more parallel lanes for electrons (R ∝ 1/A).'
    },
    {
      id: 'sci-series-parallel',
      subject: 'eng-sciences', topics: ['sci-thermo-ee'], category: '2d', measure: 'length',
      title: 'Series & Parallel Resistance and Inductance',
      latex: String.raw`\text{Series: } R_T=R_1+R_2\;\;(I\text{ same}),\qquad \text{Parallel: } \frac{1}{R_T}=\frac{1}{R_1}+\frac{1}{R_2}\;\;(V\text{ same})`,
      fallbackHtml: 'Series: R_T = R₁+R₂ (L_T = L₁+L₂) · Parallel: 1/R_T = 1/R₁ + 1/R₂ (1/L_T = 1/L₁ + 1/L₂)',
      legend: [['Series', 'I = V/R_T constant, V_n = I R_n, R_T = R₁ + R₂ (same rule for inductors L)'], ['Parallel', 'V = I R_T constant, I_n = V/R_n, 1/R_T = 1/R₁ + 1/R₂']],
      trap: 'In parallel circuits, R_T is ALWAYS strictly smaller than the smallest individual branch resistor. Inductors follow resistor rules; capacitors flip them.',
      intuition: 'Series stacks obstacles end-to-end (raising resistance); parallel opens alternative bypass lanes (lowering total resistance).'
    },

    // ==================== FLUID MECHANICS, BEAMS & MACHINE SHOP (DAY 17) ====================
    {
      id: 'sci-fluid-heads',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Pressure Head, Velocity Head, Flow & Jet Power',
      latex: String.raw`P=\gamma h,\qquad v=\sqrt{2gh},\qquad Q=C_d Av=\frac{\dot{m}}{\rho},\qquad P_{\text{jet}}=\gamma Qh`,
      fallbackHtml: 'P = wh · h = v²/(2g) · Q = C_d Av · Power = wQh',
      legend: [['w (γ)', 'specific weight = SG × w_water (water: 9.81 kN/m³ = 62.4 lb/ft³)'], ['h', 'pressure head P/w or velocity head v²/(2g)'], ['Q, C_d', 'volume flow rate and orifice discharge coefficient (C_d = 1 if ideal)']],
      trap: 'Watch kN vs N: using w = 9.81 kN/m³ yields pressure P in kPa and jet power P_jet = wQh directly in kW!',
      intuition: 'Fluid energy converts seamlessly between column height h, static pressure wh, and jet kinetic velocity √(2gh).'
    },
    {
      id: 'sci-bubbles',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Rising Gas Bubbles (Hydrostatic + Ideal Gas)',
      latex: String.raw`P_1V_1 = P_2V_2 \;\;(T=\text{const}),\qquad \frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2},\qquad P_1 = wh + P_{\text{atm}}`,
      fallbackHtml: 'Isothermal: P₁V₁ = P₂V₂ · Combined: P₁V₁/T₁ = P₂V₂/T₂ · P₁ = wh + P_atm',
      legend: [['P₁, P₂', 'ABSOLUTE pressures at depth h (wh + P_atm) and surface (101.325 kPa or 14.7 psi)'], ['T₁, T₂', 'ABSOLUTE temperatures in Kelvin (°C + 273) or Rankine (°F + 460)']],
      trap: 'Keyword "slowly" (or no temperature given) implies Isothermal (P₁V₁ = P₂V₂). Applies to both rising bubbles AND Inverted Open Cylinders submerged underwater—always use ABSOLUTE pressure (γh + P_atm) and absolute T.',
      intuition: 'As a bubble rises, external water pressure drops, letting the trapped gas expand in inverse proportion to absolute pressure.'
    },
    {
      id: 'sci-head-loss',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Pipe Friction Head Loss (Darcy & Morse)',
      latex: String.raw`\text{Darcy: } h_L = \frac{fLv^2}{2gD},\qquad \text{Morse: } h_L = \frac{2fLv^2}{gD},\qquad P_d = wh_L`,
      fallbackHtml: 'Darcy: h_L = fLv²/(2gD) · Morse: h_L = 2fLv²/(gD) · Pressure drop P_d = w·h_L',
      legend: [['f', 'friction factor (Darcy f_D = 4 × Fanning/Morse f_M)'], ['L, D, v', 'pipe length, internal diameter, and mean fluid velocity'], ['P_d', 'pressure drop along pipe (= specific weight w × head loss h_L)']],
      trap: 'Check which friction factor convention is given: Darcy-Weisbach divides by 2gD (f_D ≈ 0.02), whereas Morse/Fanning multiplies by 2/(gD) (f_M = f_D / 4 ≈ 0.005).',
      intuition: 'Friction loss scales with length L and velocity squared v², and drops rapidly as pipe diameter D widens.'
    },
    {
      id: 'sci-venturi',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Venturi Meter & Continuity Equation',
      latex: String.raw`Q=A_1v_1=A_2v_2,\quad \frac{v_1}{v_2}=\left(\frac{D_2}{D_1}\right)^2,\quad \frac{P_1-P_2}{w}=\frac{v_2^2-v_1^2}{2g}\;\;(-h\text{ vertical})`,
      fallbackHtml: 'A₁v₁ = A₂v₂ · Horizontal: (P₁−P₂)/w = (v₂²−v₁²)/(2g) · Vertical: subtract h',
      legend: [['1, 2', 'wide inlet (1) and constricted narrow throat (2)'], ['Venturi vs. Pitot', 'Venturi meter measures VOLUME flow rate Q; Pitot tube measures VELOCITY v']],
      trap: 'Velocity ratios scale with the SQUARE of diameter ratios: halving pipe diameter quadruples fluid velocity! Subtract h only for a vertical downward Venturi.',
      intuition: 'Squeezing constant flow Q through a narrower throat accelerates the fluid, trading static pressure for velocity head (Bernoulli).'
    },
    {
      id: 'sci-buoyancy',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'volume',
      title: 'Archimedes Principle & Buoyancy',
      latex: String.raw`F_b = \gamma V_d,\qquad \text{Floating: } W = mg = F_b,\qquad \text{Submerged: } W = R + F_b`,
      fallbackHtml: 'BF = w_F V_d · Floating: w_o V_o = w_F V_d · Submerged: R + BF = W_o',
      legend: [['V_d, V_e', 'displaced (submerged) volume and exposed volume (V_o = V_d + V_e)'], ['W_o, R', 'true weight of object in air and apparent submerged weight in fluid'], ['w_F', 'specific weight of displaced fluid = SG_F × w_water']],
      trap: 'For a floating body, the submerged fraction V_d / V_o equals SG_object / SG_fluid directly. For a fully submerged body, V_d = V_o.',
      intuition: 'Upward buoyant force always equals the weight of the fluid pushed aside by the submerged portion of the body.'
    },
    {
      id: 'sci-beams',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'area',
      title: 'Maximum Bending Moment of Beams',
      latex: String.raw`\text{Simply Supp: } M=\frac{PL}{4}\;\text{ (mid)},\;\frac{wL^2}{8}\;\text{ (UDL)}\qquad \text{Cantilever: } M=PL,\;\frac{PL}{2},\;\frac{wL^2}{2}`,
      fallbackHtml: 'Simply Supported: PL/4 (mid-span), wL²/8 (UDL) · Cantilever: M (couple), PL (end), PL/2 (mid), wL²/2 (UDL)',
      legend: [['P, w', 'concentrated point load (N or lb) and uniform distributed load per length (N/m)'], ['L', 'total beam span length'], ['Cantilever couple', 'pure moment M applied anywhere yields max moment = M']],
      trap: 'Notice the clean 4× ratio: a cantilever under UDL carries wL²/2—four times the max bending moment of a simply supported beam (wL²/8) of equal span!',
      intuition: 'Support reactions and lever arms peak at mid-span for simply supported beams and at the fixed wall support for cantilevers.'
    },
    {
      id: 'sci-machine-shop',
      subject: 'eng-sciences', topics: ['sci-fluids-shop'], category: '2d', measure: 'length',
      title: 'Machine Shop (Milling, Hacksaw & Welding)',
      latex: String.raw`v=\pi DN,\quad t_{\text{mill}}=\frac{L}{Z\cdot N\cdot f},\quad t_{\text{saw}}=\frac{L}{N\cdot f},\quad V_{\text{gas}}=(V_o+V_a)L`,
      fallbackHtml: 'Cutting speed v = πDN · Milling t = L / (teeth·N·feed) · Welding gas V = (V_o + V_a)L',
      legend: [['D, N', 'cutter or workpiece diameter and spindle speed (rpm)'], ['Z, f', 'number of cutter teeth and feed rate per tooth (hacksaw: 1 cut stroke/rev)'], ['V_o, V_a', 'oxygen and acetylene volume consumed per unit weld seam length L']],
      trap: 'Keep length units consistent between D, L, and feed f (all mm or all inches), and remember a hacksaw makes only ONE cutting stroke per revolution.',
      intuition: 'Every shop operation time reduces to Length to be Cut (or Welded) divided by the linear feed/travel rate.'
    }
  ];

  window.MeslData.addSlides(SLIDES);

  // ==================== SPOILER-FREE ENG SCIENCES SVG DIAGRAMS (DAYS 15–17) ====================
  if (!window.MeslDiagrams) return;

  window.MeslDiagrams.register({
    'sci-statics-forces': (p, { wrap, arrow, math, mono }) => wrap(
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

    'sci-rectilinear': (p, { hid, wrap, axes, mono }) => wrap(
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

    'sci-circular': (p, { wrap, arrow, math, mono }) => wrap(
      `<circle cx="300" cy="206" r="98" fill="none" stroke="${p.stroke}" stroke-width="2.4" stroke-dasharray="6 5"/>
       <circle cx="300" cy="206" r="5" fill="${p.stroke}"/>
       <line x1="300" y1="206" x2="380" y2="262" stroke="${p.sage}" stroke-width="2.4"/>
       <circle cx="300" cy="108" r="8" fill="${p.accent}"/>` +
      arrow(308, 108, 412, 108, 'a', 2.8) +
      arrow(300, 118, 300, 172, 's', 2.6) +
      `<path d="M 192,180 A 112,112 0 0 0 192,234" fill="none" stroke="${p.ochre}" stroke-width="2.4" marker-end="url(#mArr-sci-circular-k)"/>` +
      mono(424, 112, 'v (tangential)', p.accent, 13, 'start') +
      mono(314, 158, 'a_N', p.sage, 13.5, 'start') +
      math(352, 224, 'R', p.sage, 21) +
      mono(174, 210, 'ω, α', p.ochre, 13.5, 'end') +
      mono(300, 376, 'Circular kinematics: θ, ω, α and tangential speed v', p.muted, 12)
    ),

    'sci-projectile': (p, { wrap, arrow, curve, math, mono }) => {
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

    'sci-work-energy': (p, { wrap, arrow, math, mono }) => wrap(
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

    'sci-impulse-momentum': (p, { wrap, arrow, mono, pill }) => wrap(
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

    'sci-water-phases': (p, { wrap, axes, mono }) => wrap(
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

    'sci-thermal-exp': (p, { wrap, mono }) => wrap(
      `<rect x="104" y="116" width="270" height="52" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <rect x="104" y="224" width="270" height="52" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <rect x="374" y="224" width="102" height="52" rx="4" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 4"/>
       <line x1="374" y1="168" x2="374" y2="224" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
      mono(239, 147, 'Original L₀ (at t₁)', p.stroke, 13.5) +
      mono(239, 255, 'Heated Length (at t₂)', p.stroke, 13.5) +
      mono(425, 255, '+ ΔL', p.accent, 14) +
      mono(300, 344, 'Expansion proportional to original size & temperature change Δt', p.muted, 12)
    ),

    'sci-ohms-wire': (p, { wrap, box, arrow, mono }) => wrap(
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

    'sci-series-parallel': (p, { wrap, box, mono }) => wrap(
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

    'sci-fluid-heads': (p, { wrap, arrow, curve, math, mono }) => wrap(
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

    'sci-bubbles': (p, { wrap, arrow, math, mono }) => wrap(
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
      mono(300, 378, 'Use absolute pressure (wh + P_atm) & absolute T', p.muted, 12)
    ),

    'sci-head-loss': (p, { wrap, arrow, mono }) => wrap(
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
      // Left: Floating
      `<rect x="64" y="198" width="196" height="122" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="64,122 64,320 260,320 260,122" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="64" y1="198" x2="260" y2="198" stroke="${p.sage}" stroke-width="2"/>
       <rect x="112" y="166" width="100" height="74" rx="7" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
      arrow(162, 114, 162, 162, 'k', 2.4) +
      arrow(162, 294, 162, 244, 's', 2.4) +
      mono(162, 100, 'W_o', p.stroke, 13) +
      mono(162, 187, 'V_e', p.muted, 12) +
      mono(162, 224, 'V_d', p.accent, 12) +
      mono(162, 310, 'BF', p.sage, 13) +
      mono(162, 356, 'Floating', p.stroke, 13.5) +
      // Right: Submerged
      `<rect x="340" y="156" width="196" height="164" fill="${p.sageSoft}" stroke="none"/>
       <polyline points="340,122 340,320 536,320 536,122" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
       <line x1="340" y1="156" x2="536" y2="156" stroke="${p.sage}" stroke-width="2"/>
       <rect x="388" y="204" width="100" height="62" rx="7" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.2"/>` +
      arrow(438, 200, 438, 116, 's', 2.4) +
      arrow(438, 270, 438, 308, 'a', 2.4) +
      mono(438, 102, 'Scale R + BF ↑', p.sage, 12.5) +
      mono(438, 239, 'V_d = V_o', p.accent, 12.5) +
      mono(486, 298, 'W_o', p.accent, 12.5, 'start') +
      mono(438, 356, 'Submerged', p.stroke, 13.5)
    ),

    'sci-beams': (p, { wrap, arrow, mono }) => wrap(
      // Top: Simply Supported
      mono(300, 74, 'Simply Supported Beam (Span L)', p.stroke, 13.5) +
      `<rect x="108" y="134" width="384" height="16" rx="3" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
       <polygon points="108,150 94,174 122,174" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2"/>
       <polygon points="492,150 478,174 506,174" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2"/>` +
      arrow(300, 88, 300, 130, 'a', 2.8) +
      mono(314, 114, 'P (or UDL w)', p.accent, 12.5, 'start') +
      // Bottom: Cantilever
      mono(300, 232, 'Cantilever Beam (Span L)', p.stroke, 13.5) +
      `<line x1="108" y1="248" x2="108" y2="338" stroke="${p.stroke}" stroke-width="4"/>
       <rect x="108" y="286" width="360" height="16" rx="3" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
      arrow(468, 240, 468, 282, 'a', 2.8) +
      mono(482, 266, 'P, w, M', p.accent, 12.5, 'start') +
      mono(300, 378, 'Max bending moment at mid-span (SS) or fixed wall (Cantilever)', p.muted, 11.5)
    ),

    'sci-machine-shop': (p, { wrap, box, pill }) => wrap(
      box(46, 124, 152, 88, 'Milling', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'v = πDN · Teeth' }) +
      box(224, 124, 152, 88, 'Hacksaw', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: '1 cut / rev' }) +
      box(402, 124, 152, 88, 'Welding', { fill: p.ochreSoft, border: p.ochre, color: p.ochre, sub: 'O₂ + C₂H₂ gas' }) +
      pill(300, 304, 'Operation Time = Length ÷ Cutting or Welding Rate', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12, h: 32 })
    )
  });
})();