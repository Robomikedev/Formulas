// Power & Industrial Plant Engineering (PIPE) — Batch 5 (Pages 22–27)
// Heat Transfer, Pumps, Compressors & Fans and Blowers
// Strict 1-Formula-Per-Slide Pack (52 formulas)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== HEAT TRANSFER (Pages 22–23, 16 cards) ====================
      {
        id: 'pp-ht-plane',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: '1-D Plane Wall Conduction (Fourier\'s Law)',
        latex: String.raw`Q = \frac{kA\Delta t}{x}`,
        fallbackHtml: 'Q = k A &Delta;t / x',
        legend: [
          ['k, x', 'thermal conductivity (W/m&middot;K) and wall thickness (m)'],
          ['A, &Delta;t', 'heat-transfer area (m²) and surface temperature difference']
        ]
      },
      {
        id: 'pp-ht-res',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Plane Wall Thermal Resistance & Conductance',
        latex: String.raw`R = \frac{x}{k} = \frac{1}{U}`,
        fallbackHtml: 'R = x / k = 1 / U',
        legend: [
          ['Series', 'R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub> + &hellip; (with total resistance R = x/(kA))'],
          ['Parallel', 'R<sub>T</sub> = (R<sub>1</sub><sup>&minus;1</sup> + R<sub>2</sub><sup>&minus;1</sup> + &hellip;)<sup>&minus;1</sup> when A<sub>1</sub> &ne; A<sub>2</sub>']
        ]
      },
      {
        id: 'pp-ht-comp-wall',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Composite Wall Conduction (Fluid-to-Fluid)',
        latex: String.raw`Q = \frac{A(t_i - t_o)}{\frac{1}{h_i} + \frac{x_1}{k_1} + \frac{x_2}{k_2} + \frac{1}{h_o}}`,
        fallbackHtml: 'Q = A(t<sub>i</sub> &minus; t<sub>o</sub>) / (1/h<sub>i</sub> + x<sub>1</sub>/k<sub>1</sub> + x<sub>2</sub>/k<sub>2</sub> + 1/h<sub>o</sub>)',
        legend: [
          ['h<sub>i</sub>, h<sub>o</sub>', 'inside and outside convection film coefficients'],
          ['t<sub>i</sub>, t<sub>o</sub>', 'bulk hot-side and cold-side fluid temperatures']
        ]
      },
      {
        id: 'pp-ht-cyl',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Hollow Cylinder (Pipe Wall) Conduction',
        latex: String.raw`Q = \frac{2\pi kL\Delta t}{\ln(r_2/r_1)}`,
        fallbackHtml: 'Q = 2&pi; k L &Delta;t / ln(r<sub>2</sub>/r<sub>1</sub>)',
        legend: [
          ['r<sub>1</sub>, r<sub>2</sub>, L', 'inner radius, outer radius, and pipe length (surface A = 2&pi;rL)'],
          ['Insulated pipe', 'add 1/(A<sub>1</sub>h<sub>i</sub>), ln(r<sub>3</sub>/r<sub>2</sub>)/(2&pi;k<sub>2</sub>L), and 1/(A<sub>o</sub>h<sub>o</sub>) in denominator']
        ]
      },
      {
        id: 'pp-ht-sph',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Hollow Sphere Radial Conduction',
        latex: String.raw`Q = \frac{4\pi k r_1 r_2 \Delta t}{r_2 - r_1}`,
        fallbackHtml: 'Q = 4&pi; k r<sub>1</sub> r<sub>2</sub> &Delta;t / (r<sub>2</sub> &minus; r<sub>1</sub>)',
        legend: [
          ['r<sub>1</sub>, r<sub>2</sub>', 'inner and outer spherical radii'],
          ['Multi-layer', 'sum resistances (r<sub>2</sub>&minus;r<sub>1</sub>)/(4&pi;r<sub>1</sub>r<sub>2</sub>k<sub>1</sub>) + films 1/(A<sub>1</sub>h<sub>1</sub>), 1/(A<sub>2</sub>h<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-ht-rcr-cyl',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Critical Insulation Radius (Cylinder / Pipe)',
        latex: String.raw`r_{cr} = \frac{k}{h}`,
        fallbackHtml: 'r<sub>cr</sub> = k / h',
        legend: [
          ['k, h', 'insulation thermal conductivity and outside air convection coefficient'],
          ['Behavior', 'if outer radius r<sub>2</sub> < r<sub>cr</sub>, adding insulation INCREASES heat loss']
        ]
      },
      {
        id: 'pp-ht-rcr-sph',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Critical Insulation Radius (Sphere)',
        latex: String.raw`r_{cr} = \frac{2k}{h}`,
        fallbackHtml: 'r<sub>cr</sub> = 2k / h',
        legend: [
          ['k, h', 'insulation conductivity and outer convection film coefficient'],
          ['2&times; factor', 'twice the cylindrical critical radius']
        ]
      },
      {
        id: 'pp-ht-conv',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Surface Convection (Newton\'s Law of Cooling)',
        latex: String.raw`Q_{\text{conv}} = h_c A\Delta t`,
        fallbackHtml: 'Q<sub>conv</sub> = h<sub>c</sub> A &Delta;t',
        legend: [
          ['h<sub>c</sub>', 'convective surface film coefficient (W/m²&middot;K)'],
          ['A, &Delta;t', 'wetted surface area and surface-to-fluid temperature difference']
        ]
      },
      {
        id: 'pp-ht-stream',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Fluid Stream Sensible Heat Transfer',
        latex: String.raw`Q = mC_p\Delta t`,
        fallbackHtml: 'Q = m C<sub>p</sub> &Delta;t',
        legend: [
          ['m, C<sub>p</sub>', 'fluid mass flow rate (kg/s) and constant-pressure specific heat'],
          ['&Delta;t', 'fluid temperature rise or drop across duct or heat exchanger']
        ]
      },
      {
        id: 'pp-ht-rad',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Thermal Radiation (Stefan-Boltzmann Law)',
        latex: String.raw`Q_{\text{rad}} = \epsilon\sigma A(T_1^4 - T_2^4)`,
        fallbackHtml: 'Q<sub>rad</sub> = &epsilon; &sigma; A (T<sub>1</sub>⁴ &minus; T<sub>2</sub>⁴)',
        legend: [
          ['&sigma;', '5.67 &times; 10<sup>&minus;8</sup> W/(m²&middot;K⁴) = 0.1714 &times; 10<sup>&minus;8</sup> Btu/(hr&middot;ft²&middot;&deg;R⁴)'],
          ['T<sub>1</sub>, T<sub>2</sub>', 'surface and surroundings temperatures (MUST be absolute K or &deg;R)']
        ]
      },
      {
        id: 'pp-ht-opt',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Surface Radiation Energy Balance',
        latex: String.raw`a + r + t = 1`,
        fallbackHtml: 'a + r + t = 1',
        legend: [
          ['a, r, t', 'absorptivity, reflectivity, and transmissivity of incident radiation'],
          ['Opaque body', 't = 0 &rarr; a + r = 1; blackbody: a = 1, r = t = 0']
        ]
      },
      {
        id: 'pp-ht-hx-q',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Heat Exchanger Duty',
        latex: String.raw`Q = U_o A_T(LMTD)`,
        fallbackHtml: 'Q = U<sub>o</sub> A<sub>T</sub> (LMTD)',
        legend: [
          ['U<sub>o</sub>', 'overall heat-transfer coefficient U<sub>o</sub> = 1 / R<sub>T</sub>'],
          ['A<sub>T</sub>', 'total tube area &pi;D<sub>o</sub>L(tubes/pass)(passes)']
        ]
      },
      {
        id: 'pp-ht-lmtd',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Log-Mean Temperature Difference (LMTD)',
        latex: String.raw`LMTD = \frac{\Delta t_A - \Delta t_B}{\ln(\Delta t_A/\Delta t_B)}`,
        fallbackHtml: 'LMTD = (&Delta;t<sub>A</sub> &minus; &Delta;t<sub>B</sub>) / ln(&Delta;t<sub>A</sub>/&Delta;t<sub>B</sub>)',
        legend: [
          ['Parallel / Counter', 'parallel: &Delta;t<sub>A</sub>=t<sub>a</sub>&minus;t<sub>1</sub>, &Delta;t<sub>B</sub>=t<sub>b</sub>&minus;t<sub>2</sub> | counter: &Delta;t<sub>A</sub>=t<sub>b</sub>&minus;t<sub>1</sub>, &Delta;t<sub>B</sub>=t<sub>a</sub>&minus;t<sub>2</sub>'],
          ['AMTD', '(&Delta;t<sub>A</sub> + &Delta;t<sub>B</sub>)/2 used only when &Delta;t<sub>A</sub> &approx; &Delta;t<sub>B</sub>']
        ]
      },
      {
        id: 'pp-ht-pr',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Prandtl Number (Pr)',
        latex: String.raw`Pr = \frac{\mu_d C_p}{k}`,
        fallbackHtml: 'Pr = (&mu;<sub>d</sub> C<sub>p</sub>) / k',
        legend: [
          ['Pr', 'ratio of momentum diffusivity (&nu;) to thermal diffusivity (&alpha;)'],
          ['&mu;<sub>d</sub>, C<sub>p</sub>, k', 'fluid dynamic viscosity, specific heat, and thermal conductivity']
        ]
      },
      {
        id: 'pp-ht-gr',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Grashof Number (Natural Convection)',
        latex: String.raw`Gr = \frac{D^3 \rho^2 \beta g \Delta t}{\mu_d^2}`,
        fallbackHtml: 'Gr = D³ &rho;² &beta; g &Delta;t / &mu;<sub>d</sub>²',
        legend: [
          ['Gr', 'ratio of buoyancy force to viscous force in free/natural convection'],
          ['&beta;, D', 'volumetric thermal expansion coefficient (1/T for ideal gas) and length D']
        ]
      },
      {
        id: 'pp-ht-bi',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Biot Number (Transient Conduction)',
        latex: String.raw`Bi = \frac{hD}{k}`,
        fallbackHtml: 'Bi = h D / k',
        legend: [
          ['Bi', 'ratio of internal conduction resistance to external convection resistance'],
          ['k', 'thermal conductivity of the SOLID body (Bi < 0.1 &rarr; lumped capacitance valid)']
        ]
      },

      // ==================== PUMPS (Page 24, 14 cards) ====================
      {
        id: 'pp-pm-tdh',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Total Dynamic Head (TDH)',
        latex: String.raw`H = (z_d - z_s) + \frac{P_d - P_s}{\gamma} + \frac{v_d^2 - v_s^2}{2g} + h_{fd} + h_{fs}`,
        fallbackHtml: 'H = (z<sub>d</sub>&minus;z<sub>s</sub>) + (P<sub>d</sub>&minus;P<sub>s</sub>)/&gamma; + (v<sub>d</sub>²&minus;v<sub>s</sub>²)/2g + h<sub>fd</sub> + h<sub>fs</sub>',
        legend: [
          ['4 Components', 'H = h<sub>static</sub> + h<sub>pressure</sub> + h<sub>velocity</sub> + h<sub>friction</sub>'],
          ['Suction signs', 'P<sub>s</sub> negative for vacuum; z<sub>s</sub> negative for suction lift below pump']
        ]
      },
      {
        id: 'pp-pm-fanning',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Fanning (Morse) Pipe Friction Head',
        latex: String.raw`h_f = 4f_f\frac{L}{D}\frac{v^2}{2g}`,
        fallbackHtml: 'h<sub>f</sub> = 4 f<sub>f</sub> (L/D) (v²/2g)',
        legend: [
          ['f<sub>d</sub> = 4f<sub>f</sub>', 'Darcy friction factor equals 4 times Fanning friction factor'],
          ['L, D, v', 'pipe length, inside diameter, and liquid velocity']
        ]
      },
      {
        id: 'pp-pm-npsha',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Available Net Positive Suction Head (NPSHA)',
        latex: String.raw`NPSHA = \frac{P_{\text{atm}} - P_{va}}{\gamma} + z_s - h_f`,
        fallbackHtml: 'NPSHA = (P<sub>atm</sub> &minus; P<sub>va</sub>)/&gamma; + z<sub>s</sub> &minus; h<sub>f</sub>',
        legend: [
          ['Cavitation', 'no cavitation if NPSHA &ge; NPSHR; pump cavitates if NPSHA < NPSHR'],
          ['P<sub>va</sub>, z<sub>s</sub>', 'liquid vapor pressure and suction static elevation (z<sub>s</sub> < 0 for lift)']
        ]
      },
      {
        id: 'pp-pm-pw',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Water (Liquid) Power',
        latex: String.raw`P_w = \gamma Q H`,
        fallbackHtml: 'P<sub>w</sub> = &gamma; Q H',
        legend: [
          ['P<sub>w</sub>', 'useful hydraulic power imparted to liquid (kW with &gamma; in kN/m³, Q in m³/s, H in m)'],
          ['&gamma;<sub>water</sub>', '9.81 kN/m³ (Q = Av)']
        ]
      },
      {
        id: 'pp-pm-ep',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Efficiency',
        latex: String.raw`e_p = \frac{\gamma Q H}{2\pi T N} = \frac{P_{\text{liquid}}}{P_{\text{brake}}}`,
        fallbackHtml: 'e<sub>p</sub> = (&gamma;QH) / (2&pi;TN) = P<sub>liquid</sub> / P<sub>brake</sub>',
        legend: [
          ['P<sub>brake</sub>', 'shaft input power 2&pi;TN (T in kN&middot;m, N in rev/s for kW)'],
          ['e<sub>p</sub>', 'multiply by 100% for percent efficiency']
        ]
      },
      {
        id: 'pp-pm-eo',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Overall Pump-Motor Efficiency',
        latex: String.raw`e_o = \frac{P_{\text{liquid}}}{P_{\text{input}}} = e_M e_p`,
        fallbackHtml: 'e<sub>o</sub> = P<sub>liquid</sub> / P<sub>input</sub> = e<sub>M</sub> e<sub>p</sub>',
        legend: [
          ['e<sub>M</sub>', 'electric motor efficiency P<sub>brake</sub> / P<sub>input</sub>'],
          ['e<sub>p</sub>', 'pump hydraulic/mechanical efficiency']
        ]
      },
      {
        id: 'pp-pm-ns',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Specific Speed (Ns)',
        latex: String.raw`N_s = \frac{N\sqrt{Q/n}}{H^{0.75}}`,
        fallbackHtml: 'N<sub>s</sub> = N &radic;(Q/n) / H<sup>0.75</sup>',
        legend: [
          ['Units', 'N (rpm), Q (gpm), H (ft), n = number of suctions (2 for double-suction)'],
          ['Impeller type', 'radial < 3000 | Francis 3000&ndash;4500 | mixed 4500&ndash;10000 | propeller > 10000']
        ]
      },
      {
        id: 'pp-pm-nss',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Suction Specific Speed (Nss)',
        latex: String.raw`N_{ss} = \frac{N\sqrt{Q/n}}{NPSHR^{0.75}}`,
        fallbackHtml: 'N<sub>ss</sub> = N &radic;(Q/n) / NPSHR<sup>0.75</sup>',
        legend: [
          ['NPSHR', 'manufacturer required net positive suction head (ft)'],
          ['n', 'number of impeller suction eyes (1 single-suction, 2 double-suction)']
        ]
      },
      {
        id: 'pp-pm-aff-q',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Affinity Law: Flow Rate (Q)',
        latex: String.raw`\frac{Q_2}{Q_1} = \frac{N_2}{N_1}\left(\frac{D_2}{D_1}\right)^3`,
        fallbackHtml: 'Q<sub>2</sub>/Q<sub>1</sub> = (N<sub>2</sub>/N<sub>1</sub>)(D<sub>2</sub>/D<sub>1</sub>)³',
        legend: [
          ['Same impeller', 'D<sub>2</sub> = D<sub>1</sub> &rarr; Q<sub>2</sub>/Q<sub>1</sub> = N<sub>2</sub>/N<sub>1</sub> (linear with speed)'],
          ['Density change', 'at constant N and D, volumetric flow stays unchanged: Q<sub>2</sub> = Q<sub>1</sub>']
        ]
      },
      {
        id: 'pp-pm-aff-h',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Affinity Law: Head (H)',
        latex: String.raw`\frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^2\left(\frac{D_2}{D_1}\right)^2`,
        fallbackHtml: 'H<sub>2</sub>/H<sub>1</sub> = (N<sub>2</sub>/N<sub>1</sub>)² (D<sub>2</sub>/D<sub>1</sub>)²',
        legend: [
          ['Same impeller', 'head scales with speed squared: H<sub>2</sub>/H<sub>1</sub> = (N<sub>2</sub>/N<sub>1</sub>)²'],
          ['Density change', 'pressure rise &Delta;P scales directly with &rho;<sub>2</sub>/&rho;<sub>1</sub> (head in m stays same)']
        ]
      },
      {
        id: 'pp-pm-aff-p',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Affinity Law: Brake Power (P)',
        latex: String.raw`\frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^3\left(\frac{D_2}{D_1}\right)^5\frac{\rho_2}{\rho_1}`,
        fallbackHtml: 'P<sub>2</sub>/P<sub>1</sub> = (N<sub>2</sub>/N<sub>1</sub>)³ (D<sub>2</sub>/D<sub>1</sub>)⁵ (&rho;<sub>2</sub>/&rho;<sub>1</sub>)',
        legend: [
          ['Speed scaling', 'same impeller &amp; fluid: P &prop; N³ (cubic power law)'],
          ['Diameter / &rho;', 'const. speed: P &prop; D⁵; const. N, D: P &prop; &rho;']
        ]
      },
      {
        id: 'pp-pm-recip-vd',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'volume',
        title: 'Reciprocating Pump Piston Displacement',
        latex: String.raw`V_d = \frac{\pi}{4}D^2 L N`,
        fallbackHtml: 'V<sub>d</sub> = (&pi;/4) D² L N',
        legend: [
          ['Double-acting', '&times;2 if rod neglected; with rod d: (&pi;/4)D²LN + (&pi;/4)(D²&minus;d²)LN'],
          ['D, L, N', 'cylinder bore, stroke length, and speed (strokes/s for m³/s)']
        ]
      },
      {
        id: 'pp-pm-recip-q',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Reciprocating Pump Actual Discharge',
        latex: String.raw`Q = e_v V_d = V_d(1 - \text{slip})`,
        fallbackHtml: 'Q = e<sub>v</sub> V<sub>d</sub> = V<sub>d</sub>(1 &minus; slip)',
        legend: [
          ['e<sub>v</sub>', 'volumetric efficiency (Q / V<sub>d</sub>) &times; 100%'],
          ['slip', 'fractional leakage loss (volume slip = V<sub>d</sub> &minus; Q)']
        ]
      },
      {
        id: 'pp-pm-slip',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Reciprocating Pump Percent Slip',
        latex: String.raw`\%\text{slip} = \frac{V_d - Q}{V_d}\times 100`,
        fallbackHtml: '%slip = [(V<sub>d</sub> &minus; Q) / V<sub>d</sub>] &times; 100',
        legend: [
          ['V<sub>d</sub>, Q', 'theoretical piston displacement and actual delivered flow'],
          ['Relation', '%slip = 100% &minus; e<sub>v</sub>(%)']
        ]
      },

      // ==================== COMPRESSORS (Pages 25–26, 13 cards) ====================
      {
        id: 'pp-cm-vd',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'volume',
        title: 'Reciprocating Compressor Displacement',
        latex: String.raw`V_D = \frac{\pi}{4}D^2 L N n_c n_p`,
        fallbackHtml: 'V<sub>D</sub> = (&pi;/4) D² L N n<sub>c</sub> n<sub>p</sub>',
        legend: [
          ['Double-acting', 'n<sub>p</sub> = 2 (rod neglected); with rod d: (&pi;/4)(2D² &minus; d²)LNn<sub>c</sub>'],
          ['Actual intake', "V<sub>1</sub>' = mRT<sub>1</sub> / P<sub>1</sub>; indicated power P<sub>ind</sub> = P<sub>MEP</sub> V<sub>D</sub>"]
        ]
      },
      {
        id: 'pp-cm-c',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Compressor Clearance Ratio',
        latex: String.raw`c = \frac{V_c}{V_D}`,
        fallbackHtml: 'c = V<sub>c</sub> / V<sub>D</sub>',
        legend: [
          ['V<sub>c</sub>', 'clearance volume remaining at TDC (prevents piston-valve collision)'],
          ['V<sub>D</sub>', 'piston swept displacement volume']
        ]
      },
      {
        id: 'pp-cm-fad',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Free-Air Capacity (Standard Conditions)',
        latex: String.raw`V_0 = V\left(\frac{P}{P_0}\right)\left(\frac{T_0}{T}\right)`,
        fallbackHtml: 'V<sub>0</sub> = V (P/P<sub>0</sub>)(T<sub>0</sub>/T)',
        legend: [
          ['Standard state', 'P<sub>0</sub> = 101.325 kPa (14.7 psi), T<sub>0</sub> = 20 &deg;C = 293 K (68 &deg;F)'],
          ['P, T', 'actual intake absolute pressure and absolute temperature']
        ]
      },
      {
        id: 'pp-cm-ev',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Compressor Volumetric Efficiency',
        latex: String.raw`e_v = 1 + c - c\left(\frac{P_2}{P_1}\right)^{1/n}`,
        fallbackHtml: 'e<sub>v</sub> = 1 + c &minus; c (P<sub>2</sub>/P<sub>1</sub>)<sup>1/n</sup>',
        legend: [
          ['n (or k)', 're-expansion exponent (use k for isentropic re-expansion); e<sub>v</sub> = V<sub>1</sub>\'/V<sub>D</sub>'],
          ['Actual e<sub>v</sub>\'', 'multiply by (P<sub>1</sub>/P<sub>atm</sub>)(T<sub>atm</sub>/T<sub>1</sub>) if intake differs from atm']
        ]
      },
      {
        id: 'pp-cm-epoly',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Polytropic Compression Efficiency',
        latex: String.raw`e_{\text{poly}} = \frac{n(k - 1)}{k(n - 1)}`,
        fallbackHtml: 'e<sub>poly</sub> = n(k &minus; 1) / [k(n &minus; 1)]',
        legend: [
          ['k, n', 'isentropic exponent (1.4 air) and actual polytropic exponent'],
          ['Compression eff.', 'e<sub>adia</sub> = W<sub>adia</sub>/W<sub>act</sub> | e<sub>iso</sub> = W<sub>iso</sub>/W<sub>act</sub>']
        ]
      },
      {
        id: 'pp-cm-eo',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Motor-Compressor Overall Efficiency',
        latex: String.raw`e_o = \frac{W_c}{P_{im}} = e_m e_c e_{co}`,
        fallbackHtml: 'e<sub>o</sub> = W<sub>c</sub> / P<sub>im</sub> = e<sub>m</sub> e<sub>c</sub> e<sub>co</sub>',
        legend: [
          ['Drive chain', 'motor e<sub>m</sub> = W<sub>om</sub>/P<sub>im</sub> | coupling e<sub>c</sub> = W<sub>ic</sub>/W<sub>om</sub> | comp. e<sub>co</sub> = W<sub>c</sub>/W<sub>ic</sub>'],
          ['Typical e<sub>c</sub>', 'centrifugal 70&ndash;85% | reciprocating 72&ndash;90% | screw 65&ndash;75%']
        ]
      },
      {
        id: 'pp-cm-w-isen',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Single-Stage Isentropic Compressor Work',
        latex: String.raw`W = \frac{k}{k - 1}P_1 V_1\!\left[\left(\frac{P_2}{P_1}\right)^{\frac{k - 1}{k}} - 1\right]`,
        fallbackHtml: 'W = [k/(k&minus;1)] P<sub>1</sub>V<sub>1</sub> [(P<sub>2</sub>/P<sub>1</sub>)<sup>(k&minus;1)/k</sup> &minus; 1]',
        legend: [
          ['Steady flow', 'adiabatic frictionless compression (k = 1.4 for air; P<sub>1</sub> in kPa, V<sub>1</sub> in m³/s &rarr; kW)'],
          ['T<sub>2</sub>', 'discharge temperature T<sub>2</sub> = T<sub>1</sub>(P<sub>2</sub>/P<sub>1</sub>)<sup>(k&minus;1)/k</sup>']
        ]
      },
      {
        id: 'pp-cm-w-poly',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Single-Stage Polytropic Compressor Work',
        latex: String.raw`W = \frac{n}{n - 1}P_1 V_1\!\left[\left(\frac{P_2}{P_1}\right)^{\frac{n - 1}{n}} - 1\right]`,
        fallbackHtml: 'W = [n/(n&minus;1)] P<sub>1</sub>V<sub>1</sub> [(P<sub>2</sub>/P<sub>1</sub>)<sup>(n&minus;1)/n</sup> &minus; 1]',
        legend: [
          ['n', 'polytropic exponent (typically 1.25&ndash;1.35 for jacket-cooled air compressors)'],
          ['T<sub>2</sub>', 'discharge temperature T<sub>2</sub> = T<sub>1</sub>(P<sub>2</sub>/P<sub>1</sub>)<sup>(n&minus;1)/n</sup>']
        ]
      },
      {
        id: 'pp-cm-w-iso',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Isothermal Compressor Work (Minimum Work)',
        latex: String.raw`W = P_1 V_1'\ln\!\left(\frac{P_2}{P_1}\right)`,
        fallbackHtml: 'W = P<sub>1</sub> V<sub>1</sub>\' ln(P<sub>2</sub> / P<sub>1</sub>)',
        legend: [
          ['Ideal benchmark', 'lowest possible steady-flow compression work (= mRT ln(V<sub>1</sub>/V<sub>2</sub>))'],
          ['P<sub>1</sub>, V<sub>1</sub>\'', 'suction pressure (kPa) and actual intake volume rate (m³/s)']
        ]
      },
      {
        id: 'pp-cm-px',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Optimal Two-Stage Intercooler Pressure',
        latex: String.raw`P_x = \sqrt{P_1 P_d}`,
        fallbackHtml: 'P<sub>x</sub> = &radic;(P<sub>1</sub> P<sub>d</sub>)',
        legend: [
          ['Equal ratios', 'P<sub>x</sub>/P<sub>1</sub> = P<sub>d</sub>/P<sub>x</sub> minimizes total 2-stage work'],
          ['General s stages', 'between stage r and r+1: P<sub>i</sub> = (P<sub>s</sub><sup>s&minus;r</sup> P<sub>d</sub><sup>r</sup>)<sup>1/s</sup>']
        ]
      },
      {
        id: 'pp-cm-w-multi',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Multi-Stage Compressor Work (Ideal Intercooling)',
        latex: String.raw`W = \frac{s k P_1 V_1}{k - 1}\!\left[\left(\frac{P_x}{P_1}\right)^{\frac{k - 1}{k}} - 1\right]`,
        fallbackHtml: 'W = [sk/(k&minus;1)] P<sub>1</sub>V<sub>1</sub> [(P<sub>x</sub>/P<sub>1</sub>)<sup>(k&minus;1)/k</sup> &minus; 1]',
        legend: [
          ['s, P<sub>x</sub>', 'number of stages and first-stage intercooler pressure (replace k with n if polytropic)'],
          ['Work saved', 'W<sub>saved</sub> = W<sub>1-stage</sub> &minus; W<sub>2-stage</sub>; %saved = (W<sub>1</sub>&minus;W<sub>2</sub>)/W<sub>1</sub> &times; 100']
        ]
      },
      {
        id: 'pp-cm-qr',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Intercooler Heat Rejected (s Stages)',
        latex: String.raw`Q_R = (s - 1)mC_p(T_x - T_1)`,
        fallbackHtml: 'Q<sub>R</sub> = (s &minus; 1) m C<sub>p</sub>(T<sub>x</sub> &minus; T<sub>1</sub>)',
        legend: [
          ['s &minus; 1', 'number of intercoolers (gas cooled back to inlet T<sub>1</sub> after each stage)'],
          ['Cooling water', 'Q<sub>cw</sub> = m<sub>cw</sub> C<sub>pw</sub>(T<sub>2</sub> &minus; T<sub>1</sub>) = Q<sub>R</sub>; T<sub>x</sub> = T<sub>1</sub>(P<sub>x</sub>/P<sub>1</sub>)<sup>(n&minus;1)/n</sup>']
        ]
      },
      {
        id: 'pp-cm-dyn-w',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Dynamic (Centrifugal / Axial) Compressor Work',
        latex: String.raw`W = m(h_2 - h_1)`,
        fallbackHtml: 'W = m(h<sub>2</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['Adiabatic', 'neglecting &Delta;KE, &Delta;PE (general: Q &minus; W = &Delta;H + &Delta;KE + &Delta;PE)'],
          ['Affinity laws', 'centrifugal compressors follow Q &prop; ND³, H &prop; N²D², P &prop; N³D⁵&rho;']
        ]
      },

      // ==================== FANS AND BLOWERS (Page 27, 9 cards) ====================
      {
        id: 'pp-fn-ha',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Static Air Head (from Water Gage)',
        latex: String.raw`h_a = \frac{\gamma_w(h_{wd} - h_{ws})}{\gamma_a}`,
        fallbackHtml: 'h<sub>a</sub> = &gamma;<sub>w</sub>(h<sub>wd</sub> &minus; h<sub>ws</sub>) / &gamma;<sub>a</sub>',
        legend: [
          ['h<sub>wd</sub>, h<sub>ws</sub>', 'discharge and suction water-gage manometer readings (m H<sub>2</sub>O)'],
          ['&gamma;<sub>w</sub>, &gamma;<sub>a</sub>', 'specific weights of water and flowing air/gas']
        ]
      },
      {
        id: 'pp-fn-h',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Total Head',
        latex: String.raw`H = h_a + \frac{v^2}{2g}`,
        fallbackHtml: 'H = h<sub>a</sub> + v² / (2g)',
        legend: [
          ['h<sub>a</sub>, h<sub>v</sub>', 'static air head plus discharge velocity head h<sub>v</sub> = v²/(2g)'],
          ['Bernoulli form', 'H = (P<sub>d</sub> &minus; P<sub>s</sub>)/&gamma;<sub>a</sub> + (v<sub>d</sub>² &minus; v<sub>s</sub>²)/(2g)']
        ]
      },
      {
        id: 'pp-fn-pair',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Total Air Power Output',
        latex: String.raw`P_{\text{air}} = \gamma_a Q H`,
        fallbackHtml: 'P<sub>air</sub> = &gamma;<sub>a</sub> Q H',
        legend: [
          ['Q', 'fan capacity Q = A v (m³/s)'],
          ['&gamma;<sub>a</sub>, H', 'air specific weight (kN/m³ for kW) and total head in meters of air']
        ]
      },
      {
        id: 'pp-fn-ps',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Static Air Power',
        latex: String.raw`P_s = \gamma_a Q h_a`,
        fallbackHtml: 'P<sub>s</sub> = &gamma;<sub>a</sub> Q h<sub>a</sub>',
        legend: [
          ['P<sub>s</sub>', 'useful static-pressure air power (excludes kinetic velocity head)'],
          ['h<sub>a</sub>', 'static head in meters of air']
        ]
      },
      {
        id: 'pp-fn-em',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Total (Mechanical) Efficiency',
        latex: String.raw`e_m = \frac{P_{\text{air}}}{P_{\text{brake}}}`,
        fallbackHtml: 'e<sub>m</sub> = P<sub>air</sub> / P<sub>brake</sub>',
        legend: [
          ['P<sub>air</sub>', 'total air power output &gamma;<sub>a</sub> Q H'],
          ['P<sub>brake</sub>', 'shaft brake power driving the fan wheel']
        ]
      },
      {
        id: 'pp-fn-es',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Static Efficiency',
        latex: String.raw`e_s = e_m\left(\frac{h_a}{H}\right)`,
        fallbackHtml: 'e<sub>s</sub> = e<sub>m</sub> (h<sub>a</sub> / H)',
        legend: [
          ['e<sub>s</sub>', 'always less than total efficiency e<sub>m</sub> (= P<sub>s</sub> / P<sub>brake</sub>)'],
          ['ASME classes', 'Fan &le; 1.11 (&le; 1136 mm WG) | Blower 1.11&ndash;1.20 | Comp > 1.20']
        ]
      },
      {
        id: 'pp-fn-aff-q',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Affinity Law: Volume Flow (Q)',
        latex: String.raw`\frac{Q_2}{Q_1} = \frac{N_2}{N_1}\left(\frac{D_2}{D_1}\right)^3`,
        fallbackHtml: 'Q<sub>2</sub>/Q<sub>1</sub> = (N<sub>2</sub>/N<sub>1</sub>)(D<sub>2</sub>/D<sub>1</sub>)³',
        legend: [
          ['Speed change', 'same fan size: Q<sub>2</sub>/Q<sub>1</sub> = N<sub>2</sub>/N<sub>1</sub> (independent of gas density)'],
          ['Size change', 'same speed: Q<sub>2</sub>/Q<sub>1</sub> = (D<sub>2</sub>/D<sub>1</sub>)³']
        ]
      },
      {
        id: 'pp-fn-aff-h',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Affinity Law: Pressure / Head (H)',
        latex: String.raw`\frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^2\left(\frac{D_2}{D_1}\right)^2\frac{\rho_2}{\rho_1}`,
        fallbackHtml: 'H<sub>2</sub>/H<sub>1</sub> = (N<sub>2</sub>/N<sub>1</sub>)² (D<sub>2</sub>/D<sub>1</sub>)² (&rho;<sub>2</sub>/&rho;<sub>1</sub>)',
        legend: [
          ['Same size &amp; &rho;', 'static/total pressure scales with N²'],
          ['Density change', 'same size &amp; speed: pressure rise scales linearly with &rho;<sub>2</sub>/&rho;<sub>1</sub>']
        ]
      },
      {
        id: 'pp-fn-aff-p',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Affinity Law: Power (P)',
        latex: String.raw`\frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^3\left(\frac{D_2}{D_1}\right)^5\frac{\rho_2}{\rho_1}`,
        fallbackHtml: 'P<sub>2</sub>/P<sub>1</sub> = (N<sub>2</sub>/N<sub>1</sub>)³ (D<sub>2</sub>/D<sub>1</sub>)⁵ (&rho;<sub>2</sub>/&rho;<sub>1</sub>)',
        legend: [
          ['VFD savings', 'same size &amp; &rho;: power scales with N³ (20% speed cut saves 49% power)'],
          ['Size / density', 'const. N, &rho;: P &prop; D⁵; const. N, D: P &prop; &rho;']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-ht-plane': { Q: 'c1', k: 'c2', x: 'c4' },
      'pp-ht-res': { R: 'c1', x: 'c2', k: 'c4' },
      'pp-ht-comp-wall': { Q: 'c1', h_i: 'c2', h_o: 'c4' },
      'pp-ht-cyl': { Q: 'c1', r_2: 'c2', r_1: 'c4' },
      'pp-ht-sph': { Q: 'c1', r_1: 'c2', r_2: 'c4' },
      'pp-ht-rcr-cyl': { r_cr: 'c1', k: 'c2', h: 'c4' },
      'pp-ht-rcr-sph': { r_cr: 'c1', k: 'c2', h: 'c4' },
      'pp-ht-conv': { Q_conv: 'c1', h_c: 'c2', A: 'c4' },
      'pp-ht-stream': { Q: 'c1', m: 'c2', C_p: 'c4' },
      'pp-ht-rad': { Q_rad: 'c1', T_1: 'c2', T_2: 'c4' },
      'pp-ht-opt': { a: 'c1', r: 'c2', t: 'c4' },
      'pp-ht-hx-q': { Q: 'c1', U_o: 'c2', A_T: 'c4' },
      'pp-ht-lmtd': { LMTD: 'c1' },
      'pp-ht-pr': { Pr: 'c1', C_p: 'c2', k: 'c4' },
      'pp-ht-gr': { Gr: 'c1', D: 'c2' },
      'pp-ht-bi': { Bi: 'c1', h: 'c2', k: 'c4' },
      'pp-pm-tdh': { H: 'c1', P_d: 'c2', z_d: 'c4' },
      'pp-pm-fanning': { h_f: 'c1', f_f: 'c2', L: 'c4' },
      'pp-pm-npsha': { NPSHA: 'c1', z_s: 'c2', h_f: 'c4' },
      'pp-pm-pw': { P_w: 'c1', Q: 'c2', H: 'c4' },
      'pp-pm-ep': { e_p: 'c1', Q: 'c2', T: 'c4' },
      'pp-pm-eo': { e_o: 'c1', e_M: 'c2', e_p: 'c4' },
      'pp-pm-ns': { N_s: 'c1', Q: 'c2', H: 'c4' },
      'pp-pm-nss': { N_ss: 'c1', Q: 'c2' },
      'pp-pm-aff-q': { Q_2: 'c1', N_2: 'c2', D_2: 'c4' },
      'pp-pm-aff-h': { H_2: 'c1', N_2: 'c2', D_2: 'c4' },
      'pp-pm-aff-p': { P_2: 'c1', N_2: 'c2', D_2: 'c4' },
      'pp-pm-recip-vd': { V_d: 'c1', D: 'c2', L: 'c4' },
      'pp-pm-recip-q': { Q: 'c1', e_v: 'c2', V_d: 'c4' },
      'pp-pm-slip': { V_d: 'c1', Q: 'c2' },
      'pp-cm-vd': { V_D: 'c1', D: 'c2', L: 'c4' },
      'pp-cm-c': { c: 'c1', V_c: 'c2', V_D: 'c4' },
      'pp-cm-fad': { V_0: 'c1', P: 'c2', T: 'c4' },
      'pp-cm-ev': { e_v: 'c1', c: 'c2', n: 'c4' },
      'pp-cm-epoly': { e_poly: 'c1', n: 'c2', k: 'c4' },
      'pp-cm-eo': { e_o: 'c1', W_c: 'c2', P_im: 'c4' },
      'pp-cm-w-isen': { W: 'c1', k: 'c2', P_2: 'c4' },
      'pp-cm-w-poly': { W: 'c1', n: 'c2', P_2: 'c4' },
      'pp-cm-w-iso': { W: 'c1', P_2: 'c2', P_1: 'c4' },
      'pp-cm-px': { P_x: 'c1', P_1: 'c2', P_d: 'c4' },
      'pp-cm-w-multi': { W: 'c1', s: 'c2', P_x: 'c4' },
      'pp-cm-qr': { Q_R: 'c1', s: 'c2', T_x: 'c4' },
      'pp-cm-dyn-w': { W: 'c1', m: 'c2', h_2: 'c4' },
      'pp-fn-ha': { h_a: 'c1', h_wd: 'c2', h_ws: 'c4' },
      'pp-fn-h': { H: 'c1', h_a: 'c2', v: 'c4' },
      'pp-fn-pair': { P_air: 'c1', Q: 'c2', H: 'c4' },
      'pp-fn-ps': { P_s: 'c1', Q: 'c2', h_a: 'c4' },
      'pp-fn-em': { e_m: 'c1', P_air: 'c2', P_brake: 'c4' },
      'pp-fn-es': { e_s: 'c1', e_m: 'c2', h_a: 'c4' },
      'pp-fn-aff-q': { Q_2: 'c1', N_2: 'c2', D_2: 'c4' },
      'pp-fn-aff-h': { H_2: 'c1', N_2: 'c2', D_2: 'c4' },
      'pp-fn-aff-p': { P_2: 'c1', N_2: 'c2', D_2: 'c4' }
    },
    breakdowns: {
      'pp-ht-plane': { latex: String.raw`Q = \frac{\Delta t}{x/(kA)} = \frac{kA\Delta t}{x}`, fallback: 'Heat rate equals temperature drop divided by wall resistance x/(kA)' },
      'pp-ht-res': { latex: String.raw`R = \frac{x}{k}\;\;(\text{per unit area}),\qquad U = \frac{1}{R}`, fallback: 'Thermal resistance opposes heat flow; conductance U is its reciprocal' },
      'pp-ht-comp-wall': { latex: String.raw`R_T = \underbrace{\frac{1}{h_i}}_{\text{inner film}} + \underbrace{\frac{x_1}{k_1} + \frac{x_2}{k_2}}_{\text{wall layers}} + \underbrace{\frac{1}{h_o}}_{\text{outer film}}`, fallback: 'Add convective film and conductive layer resistances in series' },
      'pp-ht-cyl': { latex: String.raw`R_{\text{cyl}} = \frac{\ln(r_2/r_1)}{2\pi k L}`, fallback: 'Expanding radial area of a pipe yields logarithmic thermal resistance' },
      'pp-ht-sph': { latex: String.raw`R_{\text{sph}} = \frac{r_2 - r_1}{4\pi k r_1 r_2}`, fallback: 'Spherical shell area grows as r², giving 1/r thermal resistance' },
      'pp-ht-rcr-cyl': { latex: String.raw`\frac{dR_{\text{total}}}{dr_2} = 0 \implies r_{cr,\text{cyl}} = \frac{k}{h}`, fallback: 'Peak heat loss occurs when outer insulation radius equals k/h' },
      'pp-ht-rcr-sph': { latex: String.raw`\frac{dR_{\text{total}}}{dr_2} = 0 \implies r_{cr,\text{sph}} = \frac{2k}{h}`, fallback: 'Spherical geometry doubles critical insulation radius to 2k/h' },
      'pp-ht-conv': { latex: String.raw`Q_{\text{conv}} = \frac{\Delta t}{1/(h_c A)} = h_c A\Delta t`, fallback: 'Linear convective heat transfer across a fluid boundary layer' },
      'pp-ht-stream': { latex: String.raw`Q = \dot{m}C_p(t_{\text{out}} - t_{\text{in}})`, fallback: 'Sensible enthalpy gained or lost by a flowing fluid stream' },
      'pp-ht-rad': { latex: String.raw`Q_{\text{rad}} = \epsilon\sigma A(T_1^4 - T_2^4)\quad(T\text{ in K or }{}^\circ\text{R})`, fallback: 'Radiative exchange scales with the difference of 4th powers in Kelvin' },
      'pp-ht-opt': { latex: String.raw`a\text{ (absorbed)} + r\text{ (reflected)} + t\text{ (transmitted)} = 1`, fallback: 'Conservation of incident radiant energy striking a surface' },
      'pp-ht-hx-q': { latex: String.raw`Q = U_o A_T(LMTD) = \dot{m}_h C_{ph}\Delta t_h = \dot{m}_c C_{pc}\Delta t_c`, fallback: 'Matches overall heat-exchanger sizing to hot and cold stream balances' },
      'pp-ht-lmtd': { latex: String.raw`LMTD = \frac{\Delta t_A - \Delta t_B}{\ln(\Delta t_A/\Delta t_B)}\quad(\text{counter-flow} > \text{parallel})`, fallback: 'True logarithmic average of end-to-end temperature differences' },
      'pp-ht-pr': { latex: String.raw`Pr = \frac{\nu}{\alpha} = \frac{\mu_d C_p}{k}`, fallback: 'Compares hydrodynamic vs. thermal boundary-layer thickness' },
      'pp-ht-gr': { latex: String.raw`Gr = \frac{\text{buoyancy force}}{\text{viscous force}} = \frac{D^3 \rho^2 \beta g \Delta t}{\mu_d^2}`, fallback: 'Plays the same role for natural convection that Re plays for forced flow' },
      'pp-ht-bi': { latex: String.raw`Bi = \frac{R_{\text{cond,internal}}}{R_{\text{conv,external}}} = \frac{hD}{k}`, fallback: 'Small Biot (< 0.1) means uniform internal solid temperature' },
      'pp-pm-tdh': { latex: String.raw`H = \Delta z + \frac{\Delta P}{\gamma} + \frac{\Delta(v^2)}{2g} + h_f`, fallback: 'Sum of static lift, pressure jump, velocity head change, and friction' },
      'pp-pm-fanning': { latex: String.raw`f_d = 4f_f \implies h_f = 4f_f\frac{L}{D}\frac{v^2}{2g}`, fallback: 'Morse/Fanning form carries a leading factor of 4 relative to Darcy' },
      'pp-pm-npsha': { latex: String.raw`NPSHA = \frac{P_{\text{atm}} - P_{va}}{\gamma} + z_s - h_f \ge NPSHR`, fallback: 'Suction head margin above liquid vapor pressure prevents cavitation' },
      'pp-pm-pw': { latex: String.raw`P_w\text{ (kW)} = \gamma\text{ (kN/m}^3) \cdot Q\text{ (m}^3/\text{s)} \cdot H\text{ (m)}`, fallback: 'Weight flow rate of liquid multiplied by total dynamic head' },
      'pp-pm-ep': { latex: String.raw`e_p = \frac{\text{hydraulic output } \gamma QH}{\text{shaft brake input } 2\pi TN}`, fallback: 'Ratio of liquid power delivered to shaft power absorbed' },
      'pp-pm-eo': { latex: String.raw`e_o = \frac{P_{\text{liquid}}}{P_{\text{brake}}}\cdot\frac{P_{\text{brake}}}{P_{\text{input}}} = e_p e_M`, fallback: 'Combined wire-to-water efficiency of motor and pump' },
      'pp-pm-ns': { latex: String.raw`N_s = \frac{N\sqrt{Q/n}}{H^{0.75}}\quad(\text{rpm, gpm, ft})`, fallback: 'Classifies impeller shape from radial (< 3000) to propeller (> 10000)' },
      'pp-pm-nss': { latex: String.raw`N_{ss} = \frac{N\sqrt{Q/n}}{NPSHR^{0.75}}`, fallback: 'Evaluates suction/cavitation capability of an impeller eye' },
      'pp-pm-aff-q': { latex: String.raw`Q \propto N D^3`, fallback: 'Flow scales linearly with speed N and cubically with diameter D' },
      'pp-pm-aff-h': { latex: String.raw`H \propto N^2 D^2`, fallback: 'Head scales with the square of speed N and impeller diameter D' },
      'pp-pm-aff-p': { latex: String.raw`P \propto N^3 D^5 \rho`, fallback: 'Power scales with N³, D⁵, and fluid density ρ' },
      'pp-pm-recip-vd': { latex: String.raw`V_d = \left(\frac{\pi}{4}D^2\right)L N`, fallback: 'Single-acting positive-displacement volume swept per unit time' },
      'pp-pm-recip-q': { latex: String.raw`Q = V_d - \text{slip} = V_d(1 - \text{slip})`, fallback: 'Actual flow equals theoretical displacement minus internal leakage' },
      'pp-pm-slip': { latex: String.raw`\%\text{slip} = \frac{V_d - Q}{V_d}\times 100 = 100\% - e_v(\%)`, fallback: 'Percentage shortfall between swept displacement and delivered flow' },
      'pp-cm-vd': { latex: String.raw`V_D = \left(\frac{\pi}{4}D^2 L\right) N n_c n_p`, fallback: 'Total piston swept volume rate across all cylinders and active faces' },
      'pp-cm-c': { latex: String.raw`c = \frac{\text{clearance volume } V_c}{\text{displacement volume } V_D}`, fallback: 'Fractional dead space left at TDC (typically 3%–8%)' },
      'pp-cm-fad': { latex: String.raw`\frac{P_0 V_0}{T_0} = \frac{PV}{T} \implies V_0 = V\left(\frac{P}{P_0}\right)\left(\frac{T_0}{T}\right)`, fallback: 'Converts compressed/ambient gas volume back to standard free air' },
      'pp-cm-ev': { latex: String.raw`e_v = 1 + c - c\left(\frac{P_2}{P_1}\right)^{1/n}`, fallback: 'Drops as clearance c or pressure ratio P2/P1 increases' },
      'pp-cm-epoly': { latex: String.raw`e_{\text{poly}} = \frac{(k-1)/k}{(n-1)/n} = \frac{n(k - 1)}{k(n - 1)}`, fallback: 'Compares ideal isentropic exponent slope against actual polytropic slope' },
      'pp-cm-eo': { latex: String.raw`P_{im} \xrightarrow{e_m} W_{om} \xrightarrow{e_c} W_{ic} \xrightarrow{e_{co}} W_c`, fallback: 'Overall electrical-to-air efficiency across motor, coupling, and compressor' },
      'pp-cm-w-isen': { latex: String.raw`W = \frac{k}{k - 1}P_1 V_1\left[\left(\frac{P_2}{P_1}\right)^{\frac{k-1}{k}} - 1\right]`, fallback: 'Reversible adiabatic steady-flow compression power' },
      'pp-cm-w-poly': { latex: String.raw`W = \frac{n}{n - 1}P_1 V_1\left[\left(\frac{P_2}{P_1}\right)^{\frac{n-1}{n}} - 1\right]`, fallback: 'Cooled/uncooled polytropic steady-flow compression power' },
      'pp-cm-w-iso': { latex: String.raw`W_{\text{iso}} = P_1 V_1'\ln\!\left(\frac{P_2}{P_1}\right) < W_{\text{poly}} < W_{\text{isen}}`, fallback: 'Minimum theoretical work when gas stays at constant T1' },
      'pp-cm-px': { latex: String.raw`\frac{P_x}{P_1} = \frac{P_d}{P_x} \implies P_x = \sqrt{P_1 P_d}`, fallback: 'Geometric mean equalizes pressure ratio across both stages' },
      'pp-cm-w-multi': { latex: String.raw`W_{\text{total}} = s \times W_{\text{one stage}}`, fallback: 'Identical work per stage under optimal pressure ratio and ideal intercooling' },
      'pp-cm-qr': { latex: String.raw`Q_R = \underbrace{(s - 1)}_{\text{intercoolers}} \cdot mC_p(T_x - T_1)`, fallback: 'Total heat removed cooling gas back to T1 between stages' },
      'pp-cm-dyn-w': { latex: String.raw`W = m(h_2 - h_1) = mC_p(T_2 - T_1)\quad(\text{ideal gas})`, fallback: 'Adiabatic steady-flow shaft power for centrifugal/axial compressors' },
      'pp-fn-ha': { latex: String.raw`\Delta P_s = \gamma_w(h_{wd} - h_{ws}) = \gamma_a h_a \implies h_a = \frac{\gamma_w}{\gamma_a}\Delta h_w`, fallback: 'Converts water-gage pressure rise into equivalent meters of air column' },
      'pp-fn-h': { latex: String.raw`H = h_{\text{static}} + h_{\text{velocity}} = h_a + \frac{v^2}{2g}`, fallback: 'Total energy head added per Newton of air by the fan' },
      'pp-fn-pair': { latex: String.raw`P_{\text{air}} = \gamma_a Q H = Q\,\Delta P_{\text{total}}`, fallback: 'Total mechanical power imparted to the moving air stream' },
      'pp-fn-ps': { latex: String.raw`P_s = \gamma_a Q h_a = Q\,\Delta P_{\text{static}}`, fallback: 'Useful static-pressure portion of fan air power' },
      'pp-fn-em': { latex: String.raw`e_m = \frac{\gamma_a Q H}{P_{\text{brake}}}`, fallback: 'Total fan efficiency comparing total air power against shaft power' },
      'pp-fn-es': { latex: String.raw`e_s = \frac{P_s}{P_{\text{brake}}} = \frac{P_{\text{air}}}{P_{\text{brake}}}\cdot\frac{h_a}{H} = e_m\left(\frac{h_a}{H}\right)`, fallback: 'Static efficiency penalizes exit velocity head lost at duct discharge' },
      'pp-fn-aff-q': { latex: String.raw`Q \propto N D^3`, fallback: 'Volumetric airflow scales linearly with fan speed N' },
      'pp-fn-aff-h': { latex: String.raw`H \propto N^2 D^2 \rho`, fallback: 'Fan pressure rise scales with N², D², and gas density ρ' },
      'pp-fn-aff-p': { latex: String.raw`P \propto N^3 D^5 \rho`, fallback: 'Fan brake power scales with the cube of speed and linearly with density' }
    },
    notes: {
      'pp-ht-plane': { intuition: 'Steady heat flows from hot to cold proportional to conductivity k and area A, and inversely to thickness x.', trap: 'Ensure thickness x is in meters when k is in W/(m·K).' },
      'pp-ht-res': { intuition: 'Thermal resistance lets you analyze walls just like series/parallel electrical resistors.', trap: 'Include area A (R = x/(kA)) whenever parallel wall sections have different areas A1 ≠ A2.' },
      'pp-ht-comp-wall': { intuition: 'Combines inside convection film, multiple solid wall layers, and outside air film in one denominator.', trap: 'Do not forget the two convection film terms 1/hi and 1/ho when fluid temperatures (not wall surface temps) are given.' },
      'pp-ht-cyl': { intuition: 'Heat spreads outward through larger circumference as radius increases, producing ln(r2/r1) instead of (r2 − r1).', trap: 'r2 and r1 can be in mm or inches inside ln(r2/r1) since units cancel, as long as both match.' },
      'pp-ht-sph': { intuition: 'Applies to spherical tanks and pressure vessels with radial 1-D conduction.', trap: 'Both r1·r2 (numerator) and (r2 − r1) (denominator) must be in meters to match k in W/(m·K).' },
      'pp-ht-rcr-cyl': { intuition: 'On thin wires or small pipes where r2 < k/h, adding insulation increases outer surface convection faster than conduction resistance—raising heat loss!', trap: 'Pipe radius r_cr = k/h (no factor of 2); sphere is 2k/h.' },
      'pp-ht-rcr-sph': { intuition: 'For spherical shells, heat loss peaks when outer insulation radius reaches 2k/h.', trap: 'Compare r_cr against outer RADIUS (not diameter).' },
      'pp-ht-conv': { intuition: 'Forced convection (fans/pumps) yields much higher hc than free natural convection.', trap: 'Δt is the difference between wall surface temperature and bulk fluid temperature.' },
      'pp-ht-stream': { intuition: 'Equate fluid stream heat Q = m·Cp·Δt with surface convection hc·A·Δt or exchanger duty Uo·AT·LMTD.', trap: 'Keep m in kg/s and Cp in kJ/(kg·K) for kW (or J/(kg·K) for Watts).' },
      'pp-ht-rad': { intuition: 'Radiation requires no medium and dominates at high furnace/boiler temperatures because of T⁴.', trap: 'Use absolute Kelvin (or °R) raised to the 4th power individually: T1⁴ − T2⁴, NEVER (T1 − T2)⁴.' },
      'pp-ht-opt': { intuition: 'Every watt of incident thermal radiation is either absorbed (a), reflected (r), or transmitted (t).', trap: 'Opaque metals have t = 0, so a + r = 1.' },
      'pp-ht-hx-q': { intuition: 'Fundamental sizing equation for double-pipe and shell-and-tube heat exchangers.', trap: 'Use outside tube diameter Do in AT = π·Do·L·(tubes/pass)·(passes) when Uo is based on outside area.' },
      'pp-ht-lmtd': { intuition: 'Counter-flow always produces a larger LMTD than parallel-flow for the same terminal temperatures.', trap: 'If ΔtA = ΔtB exactly, LMTD is 0/0 indeterminate and equals ΔtA directly.' },
      'pp-ht-pr': { intuition: 'Low-Pr liquid metals conduct heat rapidly; high-Pr heavy oils have thick velocity boundary layers.', trap: 'Ensure μ_d (Pa·s), Cp (J/kg·K), and k (W/m·K) use consistent J/W units.' },
      'pp-ht-gr': { intuition: 'Governs buoyancy-driven natural convection flows (warm air rising off hot pipes/walls).', trap: 'For an ideal gas, expansion coefficient β = 1/T (using absolute Kelvin).' },
      'pp-ht-bi': { intuition: 'Tests whether temperature gradients inside a solid can be ignored during heating or quenching.', trap: 'Uses thermal conductivity k of the SOLID (unlike Nusselt number, which uses k of the fluid).' },
      'pp-pm-tdh': { intuition: 'Total energy head per Newton of liquid the pump must supply between suction and discharge.', trap: 'Suction lift makes zs negative and vacuum makes Ps negative—subtracting a negative ADDS to TDH.' },
      'pp-pm-fanning': { intuition: 'Alternative pipe friction equation using Fanning friction factor ff = fd / 4.', trap: 'Always check whether the problem gives Darcy fd (no 4) or Fanning ff (multiply by 4).' },
      'pp-pm-npsha': { intuition: 'Must stay above manufacturer NPSHR or liquid boils inside the impeller eye and destroys blades.', trap: 'Hot liquids have high vapor pressure P_va, sharply reducing NPSHA.' },
      'pp-pm-pw': { intuition: 'Useful hydraulic power delivered to the pumped liquid.', trap: 'Use liquid\'s own specific weight γ = SG × 9.81 kN/m³ for oil, brine, or chemicals.' },
      'pp-pm-ep': { intuition: 'Ratio of hydraulic water power to shaft brake power.', trap: 'Ensure N is in rev/s (rpm / 60) in P_brake = 2πTN.' },
      'pp-pm-eo': { intuition: 'Overall wire-to-water efficiency relating useful hydraulic power to electrical power drawn from the line.', trap: 'Divide Pw by (eM · ep) to find required electrical input power.' },
      'pp-pm-ns': { intuition: 'High-head/low-flow pumps use radial impellers (Ns < 3000); low-head/high-flow use axial propellers (Ns > 10000).', trap: 'Use n = 2 for a double-suction impeller (halving Q per eye) and keep Q in gpm, H in ft.' },
      'pp-pm-nss': { intuition: 'Higher Nss indicates stronger cavitation resistance at the pump inlet.', trap: 'Replaces total dynamic head H with NPSHR in the denominator.' },
      'pp-pm-aff-q': { intuition: 'Predicts new pump flow rate cleanly after changing motor rpm or trimming impeller diameter.', trap: 'Valid only for geometrically similar operating points on the pump curve.' },
      'pp-pm-aff-h': { intuition: 'Doubling pump speed quadruples discharge head.', trap: 'At constant N and D, head in meters of fluid stays constant while discharge pressure ΔP = γH scales with ρ.' },
      'pp-pm-aff-p': { intuition: 'Because power scales with N³ and D⁵, small speed or diameter increases can quickly overload a pump motor.', trap: 'Pumping a denser fluid (higher SG) increases brake power proportionally by ρ2/ρ1.' },
      'pp-pm-recip-vd': { intuition: 'Positive-displacement pump sweeps a fixed volume per stroke regardless of discharge pressure.', trap: 'For double-acting pistons with rod diameter d, crank-end area is (π/4)(D² − d²).' },
      'pp-pm-recip-q': { intuition: 'Actual delivery falls slightly below displacement due to valve closure delay and packing leakage.', trap: 'Enter slip as a decimal fraction (e.g. 5% slip -> 1 − 0.05 = 0.95).' },
      'pp-pm-slip': { intuition: 'Typically 2%–5% for well-maintained reciprocating pumps; negative slip can occur in long suction lines due to water inertia.', trap: 'Always divide by theoretical displacement Vd, not actual flow Q.' },
      'pp-cm-vd': { intuition: 'Theoretical air volume swept by compressor pistons per unit time.', trap: 'Keep N in rev/s (rpm / 60) for m³/s, or rpm for m³/min.' },
      'pp-cm-c': { intuition: 'Minimizing clearance c maximizes volumetric efficiency and free-air delivery.', trap: 'Express c as a decimal (e.g. 4% clearance -> c = 0.04).' },
      'pp-cm-fad': { intuition: 'Standardizes compressor capacity to sea-level free air (101.325 kPa, 20 °C).', trap: 'Both P and T MUST be absolute (kPa abs, Kelvin or °R).' },
      'pp-cm-ev': { intuition: 'High-pressure gas trapped in clearance Vc re-expands on the suction stroke, delaying intake valve opening.', trap: 'At very high P2/P1, ev can drop to zero—requiring multi-stage compression.' },
      'pp-cm-epoly': { intuition: 'Relates actual polytropic exponent n to ideal isentropic exponent k for uncooled dynamic compressors.', trap: 'Notice n is in numerator while (n − 1) is in denominator.' },
      'pp-cm-eo': { intuition: 'Chains electrical motor, coupling/belt, and compressor efficiencies from wall power to compressed air.', trap: 'Distinguish compressor mechanical efficiency eco = Wc/Wic from overall eo = Wc/Pim.' },
      'pp-cm-w-isen': { intuition: 'Steady-flow adiabatic work for uncooled single-stage air compression (k = 1.4).', trap: 'Use P1 in kPa and actual intake V1 in m³/s for kW.' },
      'pp-cm-w-poly': { intuition: 'Water-jacketing lowers exponent n below k (typically 1.25–1.35), reducing required compressor work.', trap: 'Do not use n = 1 here (0/0)—use isothermal P1V1\' ln(P2/P1) when n = 1.' },
      'pp-cm-w-iso': { intuition: 'Absolute minimum theoretical work to compress an ideal gas between P1 and P2.', trap: 'Equals mRT1 ln(P2/P1) = mRT1 ln(V1/V2).' },
      'pp-cm-px': { intuition: 'Choosing geometric-mean intercooler pressure splits work equally between low- and high-pressure cylinders.', trap: 'Requires absolute suction P1 and absolute discharge Pd.' },
      'pp-cm-w-multi': { intuition: 'Total s-stage work is simply s times single-stage work using equal stage pressure ratio Px/P1.', trap: 'Replace k with n when compression is polytropic instead of isentropic.' },
      'pp-cm-qr': { intuition: 'Intercoolers remove compression heat between stages so gas re-enters the next cylinder cool at T1.', trap: 'There are (s − 1) intercoolers for s stages (1 intercooler for 2 stages, 2 for 3 stages).' },
      'pp-cm-dyn-w': { intuition: 'Centrifugal and axial compressors handle continuous high-volume flows smoothly.', trap: 'For an ideal gas, Δh = Cp(T2 − T1); if heat loss Q is present, include it in Q − W = ΔH.' },
      'pp-fn-ha': { intuition: 'Converts tiny water-column gage readings (mm WG) into equivalent meters of air column.', trap: 'Keep hwd and hws in meters (divide mm WG by 1000) and match γw/γa units.' },
      'pp-fn-h': { intuition: 'Total fan head sums static pressure rise ha and discharge velocity head v²/(2g).', trap: 'Use air discharge velocity v at the fan outlet.' },
      'pp-fn-pair': { intuition: 'Total mechanical power transferred from fan impeller blades to the airstream.', trap: 'Use γa in kN/m³ (≈ 0.0118 kN/m³) for kW, or N/m³ (≈ 11.8 N/m³) for Watts.' },
      'pp-fn-ps': { intuition: 'Portion of air power that overcomes duct static pressure resistance.', trap: 'Always smaller than total air power Pair = γa Q H.' },
      'pp-fn-em': { intuition: 'Compares total air power output against shaft brake power input.', trap: 'Divide Pair by em to find required brake horsepower/kW.' },
      'pp-fn-es': { intuition: 'Common industrial fan rating when discharge kinetic energy dumps into a large plenum.', trap: 'Always smaller than total efficiency em by the ratio ha/H.' },
      'pp-fn-aff-q': { intuition: 'Fan volumetric airflow scales directly with speed N regardless of air density.', trap: 'Mass flow ṁ = ρQ DOES change with density even though volumetric flow Q stays constant.' },
      'pp-fn-aff-h': { intuition: 'Cold dense winter air increases fan static pressure rise proportionally to ρ2/ρ1.', trap: 'Check whether H represents pressure rise (∝ ρ) or head in meters of flowing gas (independent of ρ).' },
      'pp-fn-aff-p': { intuition: 'Cubic speed-power law makes Variable Frequency Drives (VFDs) one of the fastest-payback HVAC upgrades.', trap: 'Dense cold air raises required fan motor power proportionally by ρ2/ρ1—check cold-start motor overload!' }
    },
    examples: {
      'pp-ht-plane': { prompt: 'Brick wall (k = 0.7 W/m·K, A = 10 m², x = 0.2 m) has Δt = 20 °C. Find Q.', given: [['k', '0.7'], ['A', '10 m²'], ['Δt', '20 K'], ['x', '0.2 m']], steps: [String.raw`Q = \frac{0.7(10)(20)}{0.2} = 700\text{ W}`], results: [{ label: 'Heat Q', text: '700 W' }] },
      'pp-ht-res': { prompt: 'Wall is 0.25 m thick with k = 0.5 W/m·K. Find unit-area resistance R and conductance U.', given: [['x', '0.25 m'], ['k', '0.5 W/m·K']], steps: [String.raw`R = \frac{0.25}{0.5} = 0.5\text{ m}^2\cdot\text{K/W},\qquad U = \frac{1}{0.5} = 2.0\text{ W/m}^2\cdot\text{K}`], results: [{ label: 'R / U', text: '0.5 / 2.0' }] },
      'pp-ht-comp-wall': { prompt: '1 m² wall (x1/k1 = 0.2, x2/k2 = 0.3) has hi = 10, ho = 20 W/m²·K across Δt = 40 °C. Find Q.', given: [['RT', '0.1 + 0.2 + 0.3 + 0.05 = 0.65']], steps: [String.raw`Q = \frac{1(40)}{0.1 + 0.2 + 0.3 + 0.05} = 61.54\text{ W}`], results: [{ label: 'Heat Q', text: '61.5 W' }] },
      'pp-ht-cyl': { prompt: 'Pipe (L = 10 m, k = 40 W/m·K, r1 = 25 mm, r2 = 30 mm) has Δt = 5 °C. Find Q.', given: [['2πkL Δt', '12,566'], ['ln(30/25)', '0.1823']], steps: [String.raw`Q = \frac{2\pi(40)(10)(5)}{\ln(30/25)} = 68,925\text{ W} = 68.9\text{ kW}`], results: [{ label: 'Heat Q', text: '68.9 kW' }] },
      'pp-ht-sph': { prompt: 'Hollow sphere (r1 = 0.2 m, r2 = 0.3 m, k = 1.0 W/m·K) has Δt = 50 °C. Find Q.', given: [['r1 r2', '0.06'], ['r2 − r1', '0.1']], steps: [String.raw`Q = \frac{4\pi(1.0)(0.2)(0.3)(50)}{0.3 - 0.2} = 377.0\text{ W}`], results: [{ label: 'Heat Q', text: '377 W' }] },
      'pp-ht-rcr-cyl': { prompt: 'Pipe insulation has k = 0.05 W/m·K with outer air film h = 10 W/m²·K. Find r_cr.', given: [['k', '0.05'], ['h', '10']], steps: [String.raw`r_{cr} = \frac{0.05}{10} = 0.005\text{ m} = 5\text{ mm}`], results: [{ label: 'r_cr (cyl)', text: '5 mm' }] },
      'pp-ht-rcr-sph': { prompt: 'Spherical tank insulation has k = 0.05 W/m·K and outer air film h = 10 W/m²·K. Find r_cr.', given: [['k', '0.05'], ['h', '10']], steps: [String.raw`r_{cr} = \frac{2(0.05)}{10} = 0.010\text{ m} = 10\text{ mm}`], results: [{ label: 'r_cr (sph)', text: '10 mm' }] },
      'pp-ht-conv': { prompt: 'Hot plate (A = 2 m², 80 °C) cools in 20 °C air with hc = 15 W/m²·K. Find Q_conv.', given: [['hc', '15'], ['A', '2 m²'], ['Δt', '60 K']], steps: [String.raw`Q_{\text{conv}} = 15(2)(80 - 20) = 1,800\text{ W}`], results: [{ label: 'Q_conv', text: '1.8 kW' }] },
      'pp-ht-stream': { prompt: 'Water (2 kg/s, Cp = 4.187 kJ/kg·K) warms from 20 °C to 60 °C. Find heat rate Q.', given: [['m', '2 kg/s'], ['Cp', '4.187'], ['Δt', '40 K']], steps: [String.raw`Q = 2(4.187)(60 - 20) = 335.0\text{ kW}`], results: [{ label: 'Heat Q', text: '335 kW' }] },
      'pp-ht-rad': { prompt: 'A 1 m² blackbody (ε = 1) at 500 K radiates to 300 K surroundings. Find Q_rad.', given: [['ε', '1'], ['σ', '5.67×10⁻⁸'], ['T1, T2', '500, 300 K']], steps: [String.raw`Q_{\text{rad}} = (5.67\times 10^{-8})(1)(500^4 - 300^4) = 3,085\text{ W}`], results: [{ label: 'Q_rad', text: '3,085 W' }] },
      'pp-ht-opt': { prompt: 'Glass pane absorbs a = 0.12 and reflects r = 0.08 of solar radiation. Find transmissivity t.', given: [['a', '0.12'], ['r', '0.08']], steps: [String.raw`t = 1 - 0.12 - 0.08 = 0.80 = 80\%`], results: [{ label: 't', text: '0.80 (80%)' }] },
      'pp-ht-hx-q': { prompt: 'Heat exchanger has Uo = 500 W/m²·K, AT = 12 m², LMTD = 25 °C. Find heat duty Q.', given: [['Uo', '500'], ['AT', '12 m²'], ['LMTD', '25 K']], steps: [String.raw`Q = 500(12)(25) = 150,000\text{ W} = 150\text{ kW}`], results: [{ label: 'Duty Q', text: '150 kW' }] },
      'pp-ht-lmtd': { prompt: 'Counter-flow exchanger cools hot fluid 120→60 °C while heating cold fluid 20→100 °C (ΔtA = 40, ΔtB = 20 °C). Find LMTD.', given: [['ΔtA', '40 °C'], ['ΔtB', '20 °C']], steps: [String.raw`LMTD = \frac{40 - 20}{\ln(40/20)} = \frac{20}{0.6931} = 28.85^\circ\text{C}`], results: [{ label: 'LMTD', text: '28.85 °C' }] },
      'pp-ht-pr': { prompt: 'Air has μ_d = 1.85 × 10⁻⁵ Pa·s, Cp = 1005 J/kg·K, k = 0.026 W/m·K. Find Pr.', given: [['μ_d Cp', '0.01859'], ['k', '0.026']], steps: [String.raw`Pr = \frac{(1.85\times 10^{-5})(1005)}{0.026} = 0.715`], results: [{ label: 'Pr', text: '0.715' }] },
      'pp-ht-gr': { prompt: 'Fluid has D = 0.1 m, ρ = 1.1, β = 0.0033 /K, Δt = 30 K, μ_d = 1.9 × 10⁻⁵ Pa·s. Find Gr.', given: [['Num', '1.174×10⁻³'], ['μ_d²', '3.61×10⁻¹⁰']], steps: [String.raw`Gr = \frac{(0.1^3)(1.1^2)(0.0033)(9.81)(30)}{(1.9\times 10^{-5})^2} = 3.25 \times 10^6`], results: [{ label: 'Gr', text: '3.25 × 10⁶' }] },
      'pp-ht-bi': { prompt: 'Steel rod (D = 0.04 m, k = 50 W/m·K) cools in air with h = 25 W/m²·K. Find Biot number.', given: [['h', '25'], ['D', '0.04 m'], ['k', '50']], steps: [String.raw`Bi = \frac{25(0.04)}{50} = 0.02 < 0.1\text{ (lumped valid)}`], results: [{ label: 'Biot Bi', text: '0.02' }] },
      'pp-pm-tdh': { prompt: 'Pump lifts water from zs = −3 m to zd = 17 m with friction hf = 4 m (open tanks, Δv ≈ 0). Find H.', given: [['zd − zs', '20 m'], ['hf', '4 m']], steps: [String.raw`H = \big(17 - (-3)\big) + 0 + 0 + 4 = 24\text{ m}`], results: [{ label: 'TDH (H)', text: '24 m' }] },
      'pp-pm-fanning': { prompt: 'Water flows at 2 m/s through 100 m of 0.1 m pipe with Fanning ff = 0.005. Find hf.', given: [['4 ff', '0.02'], ['L/D', '1000'], ['v', '2']], steps: [String.raw`h_f = 4(0.005)(1000)\frac{2^2}{2(9.81)} = 4.08\text{ m}`], results: [{ label: 'Friction hf', text: '4.08 m' }] },
      'pp-pm-npsha': { prompt: 'Open tank sits 3 m below pump (zs = −3 m), P_atm = 101.3 kPa, P_va = 3.2 kPa, hf = 1.0 m. Find NPSHA.', given: [['(Patm−Pva)/γ', '10.0 m'], ['zs, hf', '−3, 1 m']], steps: [String.raw`NPSHA = \frac{101.3 - 3.2}{9.81} - 3 - 1 = 6.0\text{ m}`], results: [{ label: 'NPSHA', text: '6.0 m' }] },
      'pp-pm-pw': { prompt: 'Water pump delivers Q = 0.05 m³/s against TDH H = 40 m. Find liquid power Pw.', given: [['γ', '9.81 kN/m³'], ['Q', '0.05'], ['H', '40 m']], steps: [String.raw`P_w = 9.81(0.05)(40) = 19.62\text{ kW}`], results: [{ label: 'Pw', text: '19.62 kW' }] },
      'pp-pm-ep': { prompt: 'Pump delivers Pw = 19.62 kW liquid power with brake shaft input P_brake = 24.53 kW. Find ep.', given: [['Pw', '19.62 kW'], ['P_brake', '24.53 kW']], steps: [String.raw`e_p = \frac{19.62}{24.53}\times 100\% = 80.0\%`], results: [{ label: 'Pump eff. ep', text: '80.0%' }] },
      'pp-pm-eo': { prompt: 'Pump has ep = 80% driven by a motor with eM = 90%. Find overall efficiency eo.', given: [['eM', '0.90'], ['ep', '0.80']], steps: [String.raw`e_o = 0.90(0.80) = 72.0\%`], results: [{ label: 'Overall eo', text: '72.0%' }] },
      'pp-pm-ns': { prompt: 'Single-suction pump runs at 1800 rpm delivering 400 gpm at H = 81 ft. Find Ns.', given: [['N', '1800'], ['√Q', '20'], ['81^0.75', '27']], steps: [String.raw`N_s = \frac{1800\sqrt{400}}{81^{0.75}} = \frac{36,000}{27} = 1,333\text{ (radial)}`], results: [{ label: 'Ns', text: '1,333 (Radial)' }] },
      'pp-pm-nss': { prompt: 'Single-suction pump at 1800 rpm delivers 400 gpm with NPSHR = 16 ft. Find Nss.', given: [['N √Q', '36,000'], ['16^0.75', '8']], steps: [String.raw`N_{ss} = \frac{1800\sqrt{400}}{16^{0.75}} = \frac{36,000}{8} = 4,500`], results: [{ label: 'Nss', text: '4,500' }] },
      'pp-pm-aff-q': { prompt: 'Pump delivers 400 gpm at 1200 rpm. Speed rises to 1800 rpm (same impeller). Find Q2.', given: [['Q1', '400 gpm'], ['N2/N1', '1.5']], steps: [String.raw`Q_2 = 400\left(\frac{1800}{1200}\right) = 600\text{ gpm}`], results: [{ label: 'Flow Q2', text: '600 gpm' }] },
      'pp-pm-aff-h': { prompt: 'Same pump develops 60 ft head at 1200 rpm. Find head H2 at 1800 rpm.', given: [['H1', '60 ft'], ['N2/N1', '1.5']], steps: [String.raw`H_2 = 60(1.5)^2 = 135\text{ ft}`], results: [{ label: 'Head H2', text: '135 ft' }] },
      'pp-pm-aff-p': { prompt: 'Same pump requires 10 HP at 1200 rpm. Find power P2 at 1800 rpm.', given: [['P1', '10 HP'], ['N2/N1', '1.5']], steps: [String.raw`P_2 = 10(1.5)^3 = 33.75\text{ HP}`], results: [{ label: 'Power P2', text: '33.75 HP' }] },
      'pp-pm-recip-vd': { prompt: 'Single-acting piston pump has D = 0.1 m, L = 0.2 m at 2 strokes/s. Find Vd.', given: [['D', '0.1 m'], ['L', '0.2 m'], ['N', '2 /s']], steps: [String.raw`V_d = \frac{\pi}{4}(0.1^2)(0.2)(2) = 0.00314\text{ m}^3/\text{s} = 3.14\text{ L/s}`], results: [{ label: 'Vd', text: '3.14 L/s' }] },
      'pp-pm-recip-q': { prompt: 'Reciprocating pump has displacement Vd = 20 L/s with 6% slip. Find actual flow Q.', given: [['Vd', '20 L/s'], ['slip', '0.06']], steps: [String.raw`Q = 20(1 - 0.06) = 18.8\text{ L/s}`], results: [{ label: 'Flow Q', text: '18.8 L/s' }] },
      'pp-pm-slip': { prompt: 'Pump has Vd = 20 L/s and actual delivery Q = 18.8 L/s. Find %slip.', given: [['Vd', '20 L/s'], ['Q', '18.8 L/s']], steps: [String.raw`\%\text{slip} = \frac{20 - 18.8}{20}\times 100 = 6.0\%`], results: [{ label: '%slip', text: '6.0%' }] },
      'pp-cm-vd': { prompt: 'Double-acting 1-cyl compressor (rod neglected) has D = 0.2 m, L = 0.25 m at 5 rev/s. Find V_D.', given: [['D, L', '0.2, 0.25 m'], ['N, np', '5, 2']], steps: [String.raw`V_D = \frac{\pi}{4}(0.2^2)(0.25)(5)(1)(2) = 0.0785\text{ m}^3/\text{s}`], results: [{ label: 'V_D', text: '0.0785 m³/s' }] },
      'pp-cm-c': { prompt: 'Compressor has V_D = 0.010 m³ and clearance volume V_c = 0.0005 m³. Find clearance ratio c.', given: [['Vc', '0.0005'], ['VD', '0.010']], steps: [String.raw`c = \frac{0.0005}{0.010} = 0.05 = 5\%`], results: [{ label: 'Clearance c', text: '5%' }] },
      'pp-cm-fad': { prompt: 'Air at 200 kPa, 350 K flows at 0.5 m³/s. Find free-air capacity V0 (101.325 kPa, 293 K).', given: [['P/P0', '1.974'], ['T0/T', '0.837']], steps: [String.raw`V_0 = 0.5\left(\frac{200}{101.325}\right)\left(\frac{293}{350}\right) = 0.826\text{ m}^3/\text{s}`], results: [{ label: 'Free Air V0', text: '0.826 m³/s' }] },
      'pp-cm-ev': { prompt: 'Compressor has 5% clearance (c = 0.05), P2/P1 = 6, n = 1.3. Find ev.', given: [['c', '0.05'], ['P2/P1', '6'], ['n', '1.3']], steps: [String.raw`e_v = 1 + 0.05 - 0.05(6)^{1/1.3} = 85.2\%`], results: [{ label: 'Vol. eff. ev', text: '85.2%' }] },
      'pp-cm-epoly': { prompt: 'Dynamic air compressor (k = 1.4) compresses along n = 1.5. Find polytropic efficiency.', given: [['k', '1.4'], ['n', '1.5']], steps: [String.raw`e_{\text{poly}} = \frac{1.5(1.4 - 1)}{1.4(1.5 - 1)} = \frac{0.60}{0.70} = 85.7\%`], results: [{ label: 'e_poly', text: '85.7%' }] },
      'pp-cm-eo': { prompt: 'Drive chain has em = 92%, coupling ec = 98%, compressor eco = 80%. Find overall eo.', given: [['em, ec, eco', '0.92, 0.98, 0.80']], steps: [String.raw`e_o = 0.92(0.98)(0.80) = 72.1\%`], results: [{ label: 'Overall eo', text: '72.1%' }] },
      'pp-cm-w-isen': { prompt: 'Compress 0.2 m³/s air (k = 1.4) isentropically from 100 to 500 kPa. Find power W.', given: [['P1 V1', '20 kW'], ['5^(0.2857)', '1.584']], steps: [String.raw`W = \frac{1.4}{0.4}(20)\big(5^{0.4/1.4} - 1\big) = 70(0.5838) = 40.9\text{ kW}`], results: [{ label: 'Isentropic W', text: '40.9 kW' }] },
      'pp-cm-w-poly': { prompt: 'Compress 0.2 m³/s air polytropically (n = 1.3) from 100 to 500 kPa. Find power W.', given: [['P1 V1', '20 kW'], ['5^(0.2308)', '1.450']], steps: [String.raw`W = \frac{1.3}{0.3}(20)\big(5^{0.3/1.3} - 1\big) = 86.67(0.450) = 39.0\text{ kW}`], results: [{ label: 'Polytropic W', text: '39.0 kW' }] },
      'pp-cm-w-iso': { prompt: 'Compress 0.2 m³/s air isothermally from 100 to 500 kPa. Find minimum power W.', given: [['P1 V1\'', '20 kW'], ['P2/P1', '5']], steps: [String.raw`W = 100(0.2)\ln(5) = 32.19\text{ kW}`], results: [{ label: 'Isothermal W', text: '32.19 kW' }] },
      'pp-cm-px': { prompt: 'Two-stage compressor runs from 100 kPa to 1600 kPa. Find optimal intercooler pressure Px.', given: [['P1', '100 kPa'], ['Pd', '1600 kPa']], steps: [String.raw`P_x = \sqrt{100 \times 1600} = 400\text{ kPa}`], results: [{ label: 'Px', text: '400 kPa' }] },
      'pp-cm-w-multi': { prompt: 'Two-stage ideal air compressor (s = 2, k = 1.4, P1V1 = 20 kW) has stage ratio Px/P1 = 4. Find W.', given: [['s', '2'], ['Px/P1', '4']], steps: [String.raw`W = \frac{2(1.4)}{0.4}(20)\big(4^{0.4/1.4} - 1\big) = 140(0.486) = 68.0\text{ kW}`], results: [{ label: '2-Stage W', text: '68.0 kW' }] },
      'pp-cm-qr': { prompt: 'Two-stage compressor (s = 2, m = 0.5 kg/s, Cp = 1.005) cools air from Tx = 440 K back to 300 K. Find QR.', given: [['s − 1', '1'], ['ΔT', '140 K']], steps: [String.raw`Q_R = (2 - 1)(0.5)(1.005)(440 - 300) = 70.35\text{ kW}`], results: [{ label: 'Intercooler QR', text: '70.4 kW' }] },
      'pp-cm-dyn-w': { prompt: 'Adiabatic centrifugal compressor handles 3 kg/s air with Δh = 120 kJ/kg. Find W.', given: [['m', '3 kg/s'], ['h2 − h1', '120 kJ/kg']], steps: [String.raw`W = 3(120) = 360\text{ kW}`], results: [{ label: 'Power W', text: '360 kW' }] },
      'pp-fn-ha': { prompt: 'Fan creates 50 mm WG (0.05 m) rise with γw = 9810, γa = 11.8 N/m³. Find static air head ha.', given: [['Δhw', '0.05 m'], ['γw/γa', '831.4']], steps: [String.raw`h_a = \frac{9810(0.05)}{11.8} = 41.57\text{ m air}`], results: [{ label: 'Static ha', text: '41.6 m air' }] },
      'pp-fn-h': { prompt: 'Fan has static head ha = 41.6 m air and discharge velocity v = 12.5 m/s. Find total head H.', given: [['ha', '41.6 m'], ['v²/2g', '7.96 m']], steps: [String.raw`H = 41.6 + \frac{12.5^2}{2(9.81)} = 49.56\text{ m air}`], results: [{ label: 'Total H', text: '49.6 m air' }] },
      'pp-fn-pair': { prompt: 'Fan moves Q = 10 m³/s of air (γa = 0.0118 kN/m³) at total head H = 50 m air. Find P_air.', given: [['γa', '0.0118'], ['Q', '10'], ['H', '50 m']], steps: [String.raw`P_{\text{air}} = 0.0118(10)(50) = 5.90\text{ kW}`], results: [{ label: 'P_air', text: '5.90 kW' }] },
      'pp-fn-ps': { prompt: 'Same fan (Q = 10 m³/s, γa = 0.0118 kN/m³) has static head ha = 41.6 m air. Find P_s.', given: [['γa Q', '0.118'], ['ha', '41.6 m']], steps: [String.raw`P_s = 0.0118(10)(41.6) = 4.91\text{ kW}`], results: [{ label: 'Static Ps', text: '4.91 kW' }] },
      'pp-fn-em': { prompt: 'Fan delivers P_air = 5.90 kW with shaft brake input 8.0 kW. Find total efficiency em.', given: [['P_air', '5.90 kW'], ['P_brake', '8.0 kW']], steps: [String.raw`e_m = \frac{5.90}{8.0} = 73.75\%`], results: [{ label: 'Total eff. em', text: '73.8%' }] },
      'pp-fn-es': { prompt: 'Fan has total eff. em = 73.8%, static head ha = 41.6 m, total head H = 49.6 m. Find es.', given: [['em', '73.8%'], ['ha/H', '0.8387']], steps: [String.raw`e_s = 73.8\%\left(\frac{41.6}{49.6}\right) = 61.9\%`], results: [{ label: 'Static eff. es', text: '61.9%' }] },
      'pp-fn-aff-q': { prompt: 'Fan delivers 10 m³/s at 1000 rpm. Speed drops to 800 rpm (same fan). Find Q2.', given: [['Q1', '10 m³/s'], ['N2/N1', '0.80']], steps: [String.raw`Q_2 = 10(0.80) = 8.0\text{ m}^3/\text{s}`], results: [{ label: 'Flow Q2', text: '8.0 m³/s' }] },
      'pp-fn-aff-h': { prompt: 'Fan produces 50 mm WG at 1000 rpm. Find pressure H2 at 800 rpm (same density).', given: [['H1', '50 mm WG'], ['N2/N1', '0.80']], steps: [String.raw`H_2 = 50(0.80)^2 = 32\text{ mm WG}`], results: [{ label: 'Head H2', text: '32 mm WG' }] },
      'pp-fn-aff-p': { prompt: 'A 10 kW fan slows from 1000 rpm to 800 rpm (same duct and density). Find P2.', given: [['P1', '10 kW'], ['N2/N1', '0.80']], steps: [String.raw`P_2 = 10(0.80)^3 = 5.12\text{ kW}`], results: [{ label: 'Power P2', text: '5.12 kW' }] }
    },
    drills: {
      'pp-ht-plane': { prompt: String.raw`Q = \frac{kA\Delta t}{\boxed{?}}`, answer: String.raw`x`, distractors: [String.raw`h`, String.raw`R`, String.raw`x^2`] },
      'pp-ht-res': { prompt: String.raw`R = \boxed{?}`, answer: String.raw`\frac{x}{k}`, distractors: [String.raw`\frac{k}{x}`, String.raw`kx`, String.raw`\frac{1}{kx}`] },
      'pp-ht-comp-wall': { prompt: String.raw`\text{Convection film resistance per unit area} = \boxed{?}`, answer: String.raw`\frac{1}{h}`, distractors: [String.raw`h`, String.raw`\frac{x}{h}`, String.raw`\frac{h}{k}`] },
      'pp-ht-cyl': { prompt: String.raw`Q_{\text{cyl}} = \frac{2\pi kL\Delta t}{\boxed{?}}`, answer: String.raw`\ln(r_2/r_1)`, distractors: [String.raw`r_2 - r_1`, String.raw`r_2 / r_1`, String.raw`\ln(r_1/r_2)`] },
      'pp-ht-sph': { prompt: String.raw`Q_{\text{sph}} = \frac{\boxed{?}\,k r_1 r_2 \Delta t}{r_2 - r_1}`, answer: String.raw`4\pi`, distractors: [String.raw`2\pi`, String.raw`\pi`, String.raw`\frac{4}{3}\pi`] },
      'pp-ht-rcr-cyl': { prompt: String.raw`\text{Cylinder critical insulation radius:}\quad r_{cr} = \boxed{?}`, answer: String.raw`\frac{k}{h}`, distractors: [String.raw`\frac{2k}{h}`, String.raw`\frac{h}{k}`, String.raw`\frac{k}{2h}`] },
      'pp-ht-rcr-sph': { prompt: String.raw`\text{Sphere critical insulation radius:}\quad r_{cr} = \boxed{?}`, answer: String.raw`\frac{2k}{h}`, distractors: [String.raw`\frac{k}{h}`, String.raw`\frac{h}{2k}`, String.raw`\frac{k}{2h}`] },
      'pp-ht-conv': { prompt: String.raw`Q_{\text{conv}} = \boxed{?}\,A\Delta t`, answer: String.raw`h_c`, distractors: [String.raw`k`, String.raw`\sigma`, String.raw`C_p`] },
      'pp-ht-stream': { prompt: String.raw`\text{Fluid stream heat:}\quad Q = \boxed{?}\,\Delta t`, answer: String.raw`mC_p`, distractors: [String.raw`h_c A`, String.raw`kA/x`, String.raw`U_o A_T`] },
      'pp-ht-rad': { prompt: String.raw`Q_{\text{rad}} = \epsilon\sigma A(\boxed{?})`, answer: String.raw`T_1^4 - T_2^4`, distractors: [String.raw`(T_1 - T_2)^4`, String.raw`T_1 - T_2`, String.raw`T_1^2 - T_2^2`] },
      'pp-ht-opt': { prompt: String.raw`a + r + t = \boxed{?}`, answer: String.raw`1`, distractors: [String.raw`0`, String.raw`\epsilon`, String.raw`\sigma`] },
      'pp-ht-hx-q': { prompt: String.raw`Q = U_o A_T(\boxed{?})`, answer: String.raw`LMTD`, distractors: [String.raw`\Delta t_A`, String.raw`\Delta t_B`, String.raw`Pr`] },
      'pp-ht-lmtd': { prompt: String.raw`LMTD = \frac{\Delta t_A - \Delta t_B}{\boxed{?}}`, answer: String.raw`\ln(\Delta t_A/\Delta t_B)`, distractors: [String.raw`2`, String.raw`\Delta t_A + \Delta t_B`, String.raw`\Delta t_A / \Delta t_B`] },
      'pp-ht-pr': { prompt: String.raw`Pr = \frac{\mu_d C_p}{\boxed{?}}`, answer: String.raw`k`, distractors: [String.raw`h`, String.raw`\rho`, String.raw`D`] },
      'pp-ht-gr': { prompt: String.raw`Gr = \frac{D^3 \rho^2 \beta g \Delta t}{\boxed{?}}`, answer: String.raw`\mu_d^2`, distractors: [String.raw`\mu_d`, String.raw`k^2`, String.raw`C_p`] },
      'pp-ht-bi': { prompt: String.raw`Bi = \frac{hD}{\boxed{?}}`, answer: String.raw`k`, distractors: [String.raw`\mu_d`, String.raw`C_p`, String.raw`\rho`] },
      'pp-pm-tdh': { prompt: String.raw`\text{Pressure head difference in TDH} = \frac{P_d - P_s}{\boxed{?}}`, answer: String.raw`\gamma`, distractors: [String.raw`2g`, String.raw`\rho`, String.raw`g`] },
      'pp-pm-fanning': { prompt: String.raw`\text{Fanning friction head:}\quad h_f = \boxed{?}\,f_f\frac{L}{D}\frac{v^2}{2g}`, answer: String.raw`4`, distractors: [String.raw`1`, String.raw`2`, String.raw`1/4`] },
      'pp-pm-npsha': { prompt: String.raw`\text{No cavitation condition:}\quad NPSHA \;\boxed{?}\; NPSHR`, answer: String.raw`\ge`, distractors: [String.raw`<`, String.raw`= 0 \text{ or } <`, String.raw`\ll`] },
      'pp-pm-pw': { prompt: String.raw`P_w = \boxed{?}`, answer: String.raw`\gamma Q H`, distractors: [String.raw`\rho Q H`, String.raw`2\pi TN`, String.raw`\gamma Q / H`] },
      'pp-pm-ep': { prompt: String.raw`e_p = \frac{\gamma Q H}{\boxed{?}}`, answer: String.raw`2\pi T N`, distractors: [String.raw`P_{\text{input}}`, String.raw`e_M`, String.raw`Q H`] },
      'pp-pm-eo': { prompt: String.raw`e_o = \boxed{?}`, answer: String.raw`e_M e_p`, distractors: [String.raw`e_M + e_p`, String.raw`e_p / e_M`, String.raw`e_M / e_p`] },
      'pp-pm-ns': { prompt: String.raw`N_s = \frac{N\sqrt{Q/n}}{H^{\boxed{?}}}`, answer: String.raw`0.75`, distractors: [String.raw`1.25`, String.raw`0.50`, String.raw`1.50`] },
      'pp-pm-nss': { prompt: String.raw`N_{ss} = \frac{N\sqrt{Q/n}}{\boxed{?}^{0.75}}`, answer: String.raw`NPSHR`, distractors: [String.raw`H`, String.raw`h_f`, String.raw`P_w`] },
      'pp-pm-aff-q': { prompt: String.raw`\frac{Q_2}{Q_1} = \frac{N_2}{N_1}\left(\frac{D_2}{D_1}\right)^{\boxed{?}}`, answer: String.raw`3`, distractors: [String.raw`2`, String.raw`5`, String.raw`1`] },
      'pp-pm-aff-h': { prompt: String.raw`\frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^{\boxed{?}}\left(\frac{D_2}{D_1}\right)^2`, answer: String.raw`2`, distractors: [String.raw`1`, String.raw`3`, String.raw`5`] },
      'pp-pm-aff-p': { prompt: String.raw`\frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^3\left(\frac{D_2}{D_1}\right)^{\boxed{?}}\frac{\rho_2}{\rho_1}`, answer: String.raw`5`, distractors: [String.raw`3`, String.raw`2`, String.raw`4`] },
      'pp-pm-recip-vd': { prompt: String.raw`V_d = \frac{\pi}{\boxed{?}}D^2 L N`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`3`, String.raw`6`] },
      'pp-pm-recip-q': { prompt: String.raw`Q = V_d(\boxed{?})`, answer: String.raw`1 - \text{slip}`, distractors: [String.raw`1 + \text{slip}`, String.raw`\text{slip}`, String.raw`1 / \text{slip}`] },
      'pp-pm-slip': { prompt: String.raw`\%\text{slip} = \frac{\boxed{?}}{V_d}\times 100`, answer: String.raw`V_d - Q`, distractors: [String.raw`Q - V_d`, String.raw`Q`, String.raw`V_d + Q`] },
      'pp-cm-vd': { prompt: String.raw`\text{Double-acting compressor } n_p = \boxed{?}`, answer: String.raw`2`, distractors: [String.raw`1`, String.raw`4`, String.raw`1/2`] },
      'pp-cm-c': { prompt: String.raw`c = \frac{\boxed{?}}{V_D}`, answer: String.raw`V_c`, distractors: [String.raw`V_1'`, String.raw`V_0`, String.raw`V_D - V_c`] },
      'pp-cm-fad': { prompt: String.raw`\text{Standard free-air temp. } T_0 = \boxed{?}`, answer: String.raw`20^\circ\text{C}`, distractors: [String.raw`0^\circ\text{C}`, String.raw`100^\circ\text{C}`, String.raw`37^\circ\text{C}`] },
      'pp-cm-ev': { prompt: String.raw`e_v = 1 + c - c\left(\frac{P_2}{P_1}\right)^{\boxed{?}}`, answer: String.raw`1/n`, distractors: [String.raw`n`, String.raw`(n-1)/n`, String.raw`n - 1`] },
      'pp-cm-epoly': { prompt: String.raw`e_{\text{poly}} = \frac{n(k - 1)}{\boxed{?}}`, answer: String.raw`k(n - 1)`, distractors: [String.raw`n(k + 1)`, String.raw`k(n + 1)`, String.raw`k - n`] },
      'pp-cm-eo': { prompt: String.raw`e_o = \frac{W_c}{\boxed{?}}`, answer: String.raw`P_{im}`, distractors: [String.raw`W_{om}`, String.raw`W_{ic}`, String.raw`P_{\text{ind}}`] },
      'pp-cm-w-isen': { prompt: String.raw`W = \frac{k}{\boxed{?}}P_1 V_1\!\left[\left(\frac{P_2}{P_1}\right)^{\frac{k-1}{k}} - 1\right]`, answer: String.raw`k - 1`, distractors: [String.raw`1 - k`, String.raw`k + 1`, String.raw`2k`] },
      'pp-cm-w-poly': { prompt: String.raw`W = \frac{n}{n - 1}P_1 V_1\!\left[\left(\frac{P_2}{P_1}\right)^{\boxed{?}} - 1\right]`, answer: String.raw`\frac{n - 1}{n}`, distractors: [String.raw`n - 1`, String.raw`\frac{n}{n - 1}`, String.raw`1/n`] },
      'pp-cm-w-iso': { prompt: String.raw`W = P_1 V_1'\,\boxed{?}`, answer: String.raw`\ln\!\left(\frac{P_2}{P_1}\right)`, distractors: [String.raw`\left(\frac{P_2}{P_1}\right)^k`, String.raw`\frac{P_2 - P_1}{P_1}`, String.raw`\ln\!\left(\frac{V_2}{V_1}\right)`] },
      'pp-cm-px': { prompt: String.raw`\text{Optimal 2-stage intercooler pressure:}\quad P_x = \boxed{?}`, answer: String.raw`\sqrt{P_1 P_d}`, distractors: [String.raw`\frac{P_1 + P_d}{2}`, String.raw`2P_1`, String.raw`P_d / 2`] },
      'pp-cm-w-multi': { prompt: String.raw`\text{Multi-stage } (s\text{ stages}):\quad W = \frac{\boxed{?}\,k P_1 V_1}{k - 1}\!\left[\left(\frac{P_x}{P_1}\right)^{\frac{k-1}{k}} - 1\right]`, answer: String.raw`s`, distractors: [String.raw`s - 1`, String.raw`1/s`, String.raw`s^2`] },
      'pp-cm-qr': { prompt: String.raw`Q_R = (\boxed{?})mC_p(T_x - T_1)`, answer: String.raw`s - 1`, distractors: [String.raw`s`, String.raw`s + 1`, String.raw`2s`] },
      'pp-cm-dyn-w': { prompt: String.raw`\text{Adiabatic dynamic compressor:}\quad W = m(\boxed{?})`, answer: String.raw`h_2 - h_1`, distractors: [String.raw`h_1 - h_2`, String.raw`P_2 - P_1`, String.raw`u_2 - u_1`] },
      'pp-fn-ha': { prompt: String.raw`h_a = \frac{\gamma_w(h_{wd} - h_{ws})}{\boxed{?}}`, answer: String.raw`\gamma_a`, distractors: [String.raw`2g`, String.raw`\rho_w`, String.raw`Q`] },
      'pp-fn-h': { prompt: String.raw`H = h_a + \boxed{?}`, answer: String.raw`\frac{v^2}{2g}`, distractors: [String.raw`h_f`, String.raw`\frac{P}{\gamma}`, String.raw`2gv`] },
      'pp-fn-pair': { prompt: String.raw`P_{\text{air}} = \gamma_a Q\,\boxed{?}`, answer: String.raw`H`, distractors: [String.raw`h_a`, String.raw`h_v`, String.raw`e_m`] },
      'pp-fn-ps': { prompt: String.raw`P_s = \gamma_a Q\,\boxed{?}`, answer: String.raw`h_a`, distractors: [String.raw`H`, String.raw`h_v`, String.raw`e_s`] },
      'pp-fn-em': { prompt: String.raw`e_m = \frac{\boxed{?}}{P_{\text{brake}}}`, answer: String.raw`P_{\text{air}}`, distractors: [String.raw`P_s`, String.raw`H`, String.raw`Q`] },
      'pp-fn-es': { prompt: String.raw`e_s = e_m\!\left(\frac{\boxed{?}}{H}\right)`, answer: String.raw`h_a`, distractors: [String.raw`h_v`, String.raw`H - h_a`, String.raw`Q`] },
      'pp-fn-aff-q': { prompt: String.raw`\frac{Q_2}{Q_1} = \frac{N_2}{N_1}\left(\frac{D_2}{D_1}\right)^{\boxed{?}}`, answer: String.raw`3`, distractors: [String.raw`2`, String.raw`5`, String.raw`1`] },
      'pp-fn-aff-h': { prompt: String.raw`\frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^2\left(\frac{D_2}{D_1}\right)^2\,\boxed{?}`, answer: String.raw`\frac{\rho_2}{\rho_1}`, distractors: [String.raw`\frac{\rho_1}{\rho_2}`, String.raw`1`, String.raw`\left(\frac{\rho_2}{\rho_1}\right)^2`] },
      'pp-fn-aff-p': { prompt: String.raw`\text{ASME pressure ratio upper limit for a fan:}\quad r_p \le \boxed{?}`, answer: String.raw`1.11`, distractors: [String.raw`1.20`, String.raw`1.50`, String.raw`2.00`] }
    },
    diagrams: {
      'pp-ht-comp-wall': (p, h) => h.wrap(
        h.txt(300, 38, 'Composite Plane Wall Thermal Resistance Network', p.stroke, 14.5) +
        `<rect x="145" y="95" width="145" height="170" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<rect x="290" y="95" width="145" height="170" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
        h.arrow(68, 180, 140, 180, 'a', 2.8) + h.arrow(440, 180, 520, 180, 'a', 2.8) +
        h.mono(102, 132, 'Hot h_i, t_i', p.accent, 12) + h.mono(482, 132, 'Cold h_o, t_o', p.sage, 12) +
        h.mono(218, 184, 'k₁, x₁', p.stroke, 14) + h.mono(362, 184, 'k₂, x₂', p.ochre, 14) +
        h.pill(300, 318, 'R_total = 1/h_i + x₁/k₁ + x₂/k₂ + 1/h_o  (Series)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-ht-cyl': (p, h) => {
        const sx = r => 305 + (r - 0.4) * 95, sy = q => 318 - (q - 0.65) * 195;
        return h.wrap(
          h.txt(300, 34, 'Insulated Pipe Cross-Section & Critical Radius r_cr', p.stroke, 14) +
          `<circle cx="155" cy="195" r="92" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
          `<circle cx="155" cy="195" r="64" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
          `<circle cx="155" cy="195" r="36" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
          h.mono(155, 199, 'r₁', p.sage, 12) + h.mono(155, 148, 'r₂', p.stroke, 12) + h.mono(155, 118, 'r₃', p.ochre, 12) +
          h.mono(155, 316, 'Pipe + Insulation', p.stroke, 12) +
          h.axes(305, 318, 290, 545, 76, 340, 'r₂', 'Q') +
          h.curve(r => [r, 1 / (0.35 + 0.42 / r + 0.35 * Math.log(r / 0.4))], 0.42, 2.5, 50, sx, sy, p.accent, 2.6) +
          `<line x1="${sx(1.2)}" y1="84" x2="${sx(1.2)}" y2="318" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
          h.mono(sx(1.2), 336, 'r_cr', p.sage, 12.5) +
          h.mono(455, 112, 'Peak Q at r_cr', p.accent, 11.5)
        );
      },
      'pp-ht-rad': (p, h) => h.wrap(
        h.txt(300, 44, 'Three Modes of Heat Transfer & Surface Balance', p.stroke, 15) +
        h.box(46, 110, 156, 94, 'Conduction', { sub: 'Q = kAΔt / x', border: p.stroke }) +
        h.box(222, 110, 156, 94, 'Convection', { sub: 'Q = h_c AΔt = mCpΔt', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(398, 110, 156, 94, 'Radiation', { sub: 'εσA(T₁⁴ − T₂⁴)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 276, 'Surface Radiation Balance:  a + r + t = 1', { fill: p.surface, border: p.stroke }) +
        h.mono(300, 322, 'σ = 5.67 × 10⁻⁸ W/(m²·K⁴)  ·  Use absolute T (K or °R)', p.muted, 11.5)
      ),
      'pp-ht-lmtd': (p, h) => {
        const sx = u => 315 + u * 205, sy = t => 300 - t * 180;
        const sx1 = u => 70 + u * 205;
        return h.wrap(
          h.txt(300, 36, 'Parallel-Flow vs. Counter-Flow Temperature Profiles', p.stroke, 14.5) +
          h.axes(70, 300, 58, 285, 76, 318, 'L', 't') +
          h.curve(u => [u, 0.92 - 0.42 * (1 - Math.exp(-2.2 * u))], 0, 1, 35, sx1, sy, p.accent, 2.6) +
          h.curve(u => [u, 0.14 + 0.30 * (1 - Math.exp(-2.2 * u))], 0, 1, 35, sx1, sy, p.sage, 2.6) +
          h.mono(172, 336, 'Parallel Flow', p.stroke, 12.5) +
          h.axes(315, 300, 303, 535, 76, 318, 'L', 't') +
          h.curve(u => [u, 0.52 + 0.42 * u], 0, 1, 25, sx, sy, p.accent, 2.6) +
          h.curve(u => [u, 0.16 + 0.56 * u], 0, 1, 25, sx, sy, p.sage, 2.6) +
          h.mono(420, 336, 'Counter Flow (Higher LMTD)', p.sage, 12.5)
        );
      },
      'pp-pm-tdh': (p, h) => h.wrap(
        h.txt(300, 38, 'Pump Total Dynamic Head (Suction Lift vs. Discharge)', p.stroke, 14.5) +
        `<rect x="55" y="255" width="115" height="75" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<rect x="430" y="85" width="115" height="75" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<circle cx="285" cy="215" r="28" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
        h.mono(285, 219, 'Pump', p.accent, 12) +
        `<polyline points="125,295 125,215 257,215" fill="none" stroke="${p.stroke}" stroke-width="2.6"/>` +
        `<polyline points="313,215 390,215 390,115 430,115" fill="none" stroke="${p.accent}" stroke-width="2.6"/>` +
        h.mono(112, 244, 'z_s < 0 (lift)', p.sage, 11.5) +
        h.mono(488, 74, 'Discharge z_d', p.sage, 11.5) +
        h.pill(325, 334, 'H = (z_d − z_s) + (P_d − P_s)/γ + (v_d² − v_s²)/2g + h_f', { fill: p.surface, border: p.stroke, size: 11 })
      ),
      'pp-pm-npsha': (p, h) => h.wrap(
        h.txt(300, 44, 'Cavitation Guard (NPSHA vs. NPSHR) & Power Chain', p.stroke, 14.5) +
        h.box(55, 96, 225, 92, 'Safe Operation', { sub: 'NPSHA ≥ NPSHR (no vapor)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(320, 96, 225, 92, 'Cavitation!', { sub: 'NPSHA < NPSHR (boils)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(55, 228, 138, 72, 'Input P_in', { border: p.stroke }) +
        h.arrow(197, 264, 225, 264, 'k', 2) + h.mono(211, 250, 'e_M', p.stroke, 11.5) +
        h.box(229, 228, 140, 72, 'Brake P_b', { sub: '2πTN', border: p.ochre, color: p.ochre }) +
        h.arrow(373, 264, 401, 264, 's', 2) + h.mono(387, 250, 'e_p', p.sage, 11.5) +
        h.box(405, 228, 140, 72, 'Liquid P_w', { sub: 'γQH', border: p.sage, color: p.sage, fill: p.sageSoft })
      ),
      'pp-pm-ns': (p, h) => h.wrap(
        h.txt(300, 44, 'Centrifugal Impeller Selection by Specific Speed N_s (rpm)', p.stroke, 14) +
        h.box(44, 108, 120, 84, 'Radial', { sub: '< 3,000', border: p.accent, color: p.accent }) +
        h.box(174, 108, 120, 84, 'Francis', { sub: '3,000–4,500', border: p.ochre, color: p.ochre }) +
        h.box(304, 108, 122, 84, 'Mixed Flow', { sub: '4,500–10,000', border: p.sage, color: p.sage }) +
        h.box(436, 108, 120, 84, 'Propeller', { sub: '> 10,000', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 266, 'Speed Affinity: Q ∝ N  ·  H ∝ N²  ·  P ∝ N³', { fill: p.surface, border: p.accent, color: p.accent }) +
        h.mono(300, 314, 'Diameter Affinity: Q ∝ D³  ·  H ∝ D²  ·  P ∝ D⁵', p.muted, 12)
      ),
      'pp-pm-recip-vd': (p, h) => h.wrap(
        h.txt(300, 44, 'Reciprocating Positive-Displacement Pump', p.stroke, 15) +
        `<rect x="115" y="118" width="230" height="122" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<rect x="195" y="118" width="32" height="122" fill="${p.ochreSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        `<line x1="227" y1="179" x2="435" y2="179" stroke="${p.stroke}" stroke-width="5"/>` +
        h.mono(211, 104, 'Piston D', p.accent, 12.5) + h.mono(435, 162, 'Rod d', p.stroke, 12.5) +
        h.mono(211, 264, 'Stroke L  ·  Speed N', p.stroke, 12.5) +
        h.pill(300, 326, 'Actual Q = V_d − slip = e_v V_d', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-cm-vd': (p, h) => {
        const sx = v => 110 + v * 95, sy = pr => 325 - pr * 56;
        return h.wrap(
          h.axes(110, 325, 80, 520, 48, 355, 'V', 'P') +
          `<line x1="${sx(0.6)}" y1="${sy(4.0)}" x2="${sx(1.6)}" y2="${sy(4.0)}" stroke="${p.accent}" stroke-width="2.8"/>` +
          `<line x1="${sx(1.1)}" y1="${sy(1.0)}" x2="${sx(3.8)}" y2="${sy(1.0)}" stroke="${p.sage}" stroke-width="2.8"/>` +
          h.curve(v => [v, 4.0 * Math.pow(1.6 / v, 1.3)], 1.6, 3.8, 40, sx, sy, p.stroke, 2.6) +
          h.curve(v => [v, 4.0 * Math.pow(0.6 / v, 1.3)], 0.6, 1.1, 25, sx, sy, p.ochre, 2.4) +
          h.mono(sx(0.35), 344, 'Vc', p.ochre, 12) + h.mono(sx(2.45), 344, "Intake V₁' (< V_D)", p.sage, 12.5) +
          h.pill(375, 106, 'Single-Stage Reciprocating P-V Cycle', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-cm-eo': (p, h) => h.wrap(
        h.txt(300, 44, 'Motor-Compressor Electrical-to-Air Drive Chain', p.stroke, 15) +
        h.box(40, 126, 114, 82, 'Motor', { sub: 'P_im → W_om', border: p.stroke }) +
        h.arrow(158, 167, 184, 167, 'k', 2) + h.mono(171, 152, 'e_m', p.stroke, 11.5) +
        h.box(188, 126, 124, 82, 'Coupling', { sub: 'W_om → W_ic', border: p.ochre, color: p.ochre }) +
        h.arrow(316, 167, 342, 167, 'k', 2) + h.mono(329, 152, 'e_c', p.ochre, 11.5) +
        h.box(346, 126, 126, 82, 'Compressor', { sub: 'W_ic → W_c', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(476, 167, 502, 167, 's', 2) + h.mono(489, 152, 'e_co', p.sage, 11) +
        h.box(506, 126, 56, 82, 'Air', { border: p.sage, color: p.sage }) +
        h.pill(300, 276, 'Overall: e_o = W_c / P_im = e_m · e_c · e_co', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-cm-w-isen': (p, h) => {
        const sx = v => 115 + v * 95, sy = pr => 325 - pr * 56;
        return h.wrap(
          h.axes(115, 325, 80, 520, 48, 355, 'V', 'P') +
          h.curve(v => [v, 3.8 / v], 1.0, 3.8, 45, sx, sy, p.sage, 2.8) +
          h.curve(v => [v, Math.pow(3.8 / v, 1.25)], 1.32, 3.8, 45, sx, sy, p.ochre, 2.6) +
          h.curve(v => [v, Math.pow(3.8 / v, 1.4)], 1.48, 3.8, 45, sx, sy, p.accent, 2.8) +
          `<line x1="${sx(1)}" y1="${sy(3.8)}" x2="${sx(1.48)}" y2="${sy(3.8)}" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
          h.pill(360, 108, 'Min Work: Isothermal (n=1) < Poly < Isentropic (k)', { fill: p.surface, border: p.sage, color: p.sage, size: 11 })
        );
      },
      'pp-cm-px': (p, h) => {
        const sx = v => 115 + v * 95, sy = pr => 325 - pr * 54;
        return h.wrap(
          h.axes(115, 325, 80, 520, 48, 355, 'V', 'P') +
          h.curve(v => [v, 1.0 * Math.pow(3.8 / v, 1.35)], 1.38, 3.8, 45, sx, sy, p.grid, 2) +
          h.curve(v => [v, 1.0 * Math.pow(3.8 / v, 1.35)], 2.28, 3.8, 30, sx, sy, p.accent, 2.8) +
          `<line x1="${sx(2.28)}" y1="${sy(2.0)}" x2="${sx(1.90)}" y2="${sy(2.0)}" stroke="${p.sage}" stroke-width="3"/>` +
          h.curve(v => [v, 2.0 * Math.pow(1.90 / v, 1.35)], 1.14, 1.90, 30, sx, sy, p.accent, 2.8) +
          h.mono(102, sy(2.0) + 4, 'P_x', p.sage, 13, 'end') +
          h.pill(365, 110, '2-Stage Intercooling Saves Area (W₁ − W₂)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      'pp-cm-dyn-w': (p, h) => h.wrap(
        h.txt(300, 48, 'Typical Compressor Efficiencies (e_c)', p.stroke, 15) +
        h.box(46, 118, 156, 92, 'Reciprocating', { sub: '72% – 90%', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(222, 118, 156, 92, 'Centrifugal', { sub: '70% – 85%', border: p.ochre, color: p.ochre }) +
        h.box(398, 118, 156, 92, 'Rotary Screw', { sub: '65% – 75%', border: p.accent, color: p.accent }) +
        h.pill(300, 282, 'Dynamic Adiabatic Work: W = m(h₂ − h₁)', { fill: p.surface, border: p.stroke })
      ),
      'pp-fn-ha': (p, h) => {
        const sx = q => 110 + q * 82, sy = v => 325 - v * 56;
        return h.wrap(
          h.txt(300, 34, 'Fan Characteristic Curves (Head, Power & Efficiency)', p.stroke, 14) +
          h.axes(110, 325, 80, 520, 54, 355, 'Volume Flow Q', 'H / P / e') +
          h.curve(q => [q, 3.6 - 0.14 * q * q], 0, 4.6, 45, sx, sy, p.accent, 2.8) +
          h.curve(q => [q, 0.8 + 0.55 * q], 0, 4.6, 30, sx, sy, p.stroke, 2.2) +
          h.curve(q => [q, 3.3 * (q / 2.6) * Math.exp(1 - q / 2.6)], 0.1, 4.6, 50, sx, sy, p.sage, 2.6) +
          h.mono(190, 110, 'Head H', p.accent, 12) +
          h.mono(325, 118, 'Efficiency e', p.sage, 12) +
          h.mono(465, 134, 'Power', p.stroke, 12)
        );
      },
      'pp-fn-aff-p': (p, h) => h.wrap(
        h.txt(300, 44, 'ASME Classification by Pressure Ratio & Water Gage', p.stroke, 14.5) +
        h.box(46, 112, 156, 96, 'Fans', { sub: '≤ 1.11 (≤ 1136 mm WG)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(222, 112, 156, 96, 'Blowers', { sub: '1.11–1.20 (1136–2066)', border: p.ochre, color: p.ochre }) +
        h.box(398, 112, 156, 96, 'Compressors', { sub: '> 1.20 (> 2066 mm WG)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 278, 'Fan Laws: Q ∝ N·D³  ·  H ∝ N²·D²·ρ  ·  P ∝ N³·D⁵·ρ', { fill: p.surface, border: p.stroke, size: 11.5 })
      )
    }
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'pp-ht-plane': 'pp-ht-comp-wall',
      'pp-ht-res': 'pp-ht-comp-wall',
      'pp-ht-sph': 'pp-ht-cyl',
      'pp-ht-rcr-cyl': 'pp-ht-cyl',
      'pp-ht-rcr-sph': 'pp-ht-cyl',
      'pp-ht-conv': 'pp-ht-rad',
      'pp-ht-stream': 'pp-ht-rad',
      'pp-ht-opt': 'pp-ht-rad',
      'pp-ht-hx-q': 'pp-ht-lmtd',
      'pp-ht-pr': 'pp-ht-lmtd',
      'pp-ht-gr': 'pp-ht-lmtd',
      'pp-ht-bi': 'pp-ht-lmtd',
      'pp-pm-fanning': 'pp-pm-tdh',
      'pp-pm-pw': 'pp-pm-npsha',
      'pp-pm-ep': 'pp-pm-npsha',
      'pp-pm-eo': 'pp-pm-npsha',
      'pp-pm-nss': 'pp-pm-ns',
      'pp-pm-aff-q': 'pp-pm-ns',
      'pp-pm-aff-h': 'pp-pm-ns',
      'pp-pm-aff-p': 'pp-pm-ns',
      'pp-pm-recip-q': 'pp-pm-recip-vd',
      'pp-pm-slip': 'pp-pm-recip-vd',
      'pp-cm-c': 'pp-cm-vd',
      'pp-cm-fad': 'pp-cm-vd',
      'pp-cm-ev': 'pp-cm-eo',
      'pp-cm-epoly': 'pp-cm-eo',
      'pp-cm-w-poly': 'pp-cm-w-isen',
      'pp-cm-w-iso': 'pp-cm-w-isen',
      'pp-cm-w-multi': 'pp-cm-px',
      'pp-cm-qr': 'pp-cm-px',
      'pp-fn-h': 'pp-fn-ha',
      'pp-fn-pair': 'pp-fn-ha',
      'pp-fn-ps': 'pp-fn-ha',
      'pp-fn-em': 'pp-fn-ha',
      'pp-fn-es': 'pp-fn-ha',
      'pp-fn-aff-q': 'pp-fn-aff-p',
      'pp-fn-aff-h': 'pp-fn-aff-p'
    });
  }
})();