// Power & Industrial Plant Engineering (PIPE) — Batch 5 (Pages 22–27)
// Heat Transfer, Pumps, Compressors & Fans and Blowers
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== HEAT TRANSFER (Pages 22–23) ====================
      {
        id: 'pp-ht-plane-wall',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: '1-D Plane Wall Conduction & Thermal Resistance',
        latex: String.raw`Q = \frac{kA\Delta t}{x},\qquad Q = \frac{A(t_i - t_o)}{\frac{1}{h_i} + \frac{x_1}{k_1} + \frac{x_2}{k_2} + \frac{1}{h_o}},\qquad R_T = \sum R_i`,
        fallbackHtml: 'Q = kA&Delta;t/x, Q = A(t<sub>i</sub>&minus;t<sub>o</sub>)/(1/h<sub>i</sub> + x<sub>1</sub>/k<sub>1</sub> + x<sub>2</sub>/k<sub>2</sub> + 1/h<sub>o</sub>)',
        legend: [
          ['R, U', 'per-unit-area resistance R = x/k, conductance U = 1/R; total resistance R = x/(kA)'],
          ['Series / Parallel', 'series: R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub> + &hellip;; parallel (A<sub>1</sub> &ne; A<sub>2</sub>): R<sub>T</sub> = (R<sub>1</sub><sup>&minus;1</sup> + R<sub>2</sub><sup>&minus;1</sup> + &hellip;)<sup>&minus;1</sup>'],
          ['h<sub>i</sub>, h<sub>o</sub>', 'inside and outside convection surface film coefficients']
        ]
      },
      {
        id: 'pp-ht-cyl-sphere',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Pipe & Sphere Conduction and Critical Insulation Radius',
        latex: String.raw`Q_{\text{cyl}} = \frac{2\pi kL\Delta t}{\ln(r_2/r_1)},\qquad Q_{\text{sph}} = \frac{4\pi k r_1 r_2\Delta t}{r_2 - r_1},\qquad r_{cr,\text{cyl}} = \frac{k}{h},\qquad r_{cr,\text{sph}} = \frac{2k}{h}`,
        fallbackHtml: 'Q<sub>cyl</sub> = 2&pi;kL&Delta;t / ln(r<sub>2</sub>/r<sub>1</sub>), Q<sub>sph</sub> = 4&pi;kr<sub>1</sub>r<sub>2</sub>&Delta;t/(r<sub>2</sub>&minus;r<sub>1</sub>), r<sub>cr</sub> = k/h (cyl) or 2k/h (sph)',
        legend: [
          ['Insulated pipe', 'Q = (t<sub>i</sub>&minus;t<sub>o</sub>) / [1/(A<sub>1</sub>h<sub>i</sub>) + ln(r<sub>2</sub>/r<sub>1</sub>)/(2&pi;k<sub>1</sub>L) + ln(r<sub>3</sub>/r<sub>2</sub>)/(2&pi;k<sub>2</sub>L) + 1/(A<sub>o</sub>h<sub>o</sub>)]'],
          ['Multi-layer sphere', 'replace radial layer term with (r<sub>2</sub>&minus;r<sub>1</sub>)/(4&pi;r<sub>1</sub>r<sub>2</sub>k<sub>1</sub>) + &hellip;; pipe area A = 2&pi;rL'],
          ['r<sub>cr</sub>', 'adding insulation below r<sub>cr</sub> increases heat loss; above r<sub>cr</sub> reduces loss']
        ]
      },
      {
        id: 'pp-ht-conv-rad',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Convection, Radiation & Surface Optical Balance',
        latex: String.raw`Q_{\text{conv}} = h_c A\Delta t = mC_p\Delta t,\qquad Q_{\text{rad}} = \epsilon\sigma A(T_1^4 - T_2^4),\qquad a + r + t = 1`,
        fallbackHtml: 'Q<sub>conv</sub> = h<sub>c</sub>A&Delta;t = mC<sub>p</sub>&Delta;t, Q<sub>rad</sub> = &epsilon;&sigma;A(T<sub>1</sub><sup>4</sup>&minus;T<sub>2</sub><sup>4</sup>), a + r + t = 1',
        legend: [
          ['&sigma;', 'Stefan-Boltzmann constant 5.67 &times; 10<sup>&minus;8</sup> W/(m²&middot;K⁴) = 0.1714 &times; 10<sup>&minus;8</sup> Btu/(hr&middot;ft²&middot;&deg;R⁴)'],
          ['T<sub>1</sub>, T<sub>2</sub>', 'must be absolute temperatures (K or &deg;R); &epsilon; = surface emissivity'],
          ['a, r, t', 'absorptivity + reflectivity + transmissivity = 1']
        ]
      },
      {
        id: 'pp-ht-hx',
        subject: 'power-plant',
        topics: ['pp-heat-transfer'],
        category: '2d',
        measure: 'other',
        title: 'Heat Exchangers (LMTD) & Dimensionless Numbers',
        latex: String.raw`Q = U_o A_T(LMTD),\qquad LMTD = \frac{\Delta t_A - \Delta t_B}{\ln(\Delta t_A/\Delta t_B)},\qquad Pr = \frac{\mu_d C_p}{k},\qquad Bi = \frac{hD}{k}`,
        fallbackHtml: 'Q = U<sub>o</sub>A<sub>T</sub>(LMTD), LMTD = (&Delta;t<sub>A</sub>&minus;&Delta;t<sub>B</sub>)/ln(&Delta;t<sub>A</sub>/&Delta;t<sub>B</sub>), Pr = &mu;<sub>d</sub>C<sub>p</sub>/k, Bi = hD/k',
        legend: [
          ['U<sub>o</sub>, A<sub>T</sub>', 'U<sub>o</sub> = 1/R<sub>T</sub>; shell-and-tube area A<sub>T</sub> = &pi;D<sub>o</sub>L(tubes/pass)(passes)'],
          ['Parallel / Counter', 'parallel: &Delta;t<sub>A</sub> = t<sub>a</sub>&minus;t<sub>1</sub>, &Delta;t<sub>B</sub> = t<sub>b</sub>&minus;t<sub>2</sub>; counter: &Delta;t<sub>A</sub> = t<sub>b</sub>&minus;t<sub>1</sub>, &Delta;t<sub>B</sub> = t<sub>a</sub>&minus;t<sub>2</sub>'],
          ['AMTD, Gr, Re', 'AMTD = (&Delta;t<sub>A</sub>+&Delta;t<sub>B</sub>)/2 (if &Delta;t<sub>A</sub> &approx; &Delta;t<sub>B</sub>); Gr = D³&rho;²&beta;g&Delta;t/&mu;<sub>d</sub>²; Re = &rho;vD/&mu;<sub>d</sub>']
        ]
      },

      // ==================== PUMPS (Page 24) ====================
      {
        id: 'pp-pm-heads',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Total Dynamic Head (TDH) & Pipe Friction',
        latex: String.raw`H = (z_d - z_s) + \frac{P_d - P_s}{\gamma} + \frac{v_d^2 - v_s^2}{2g} + h_{fd} + h_{fs},\qquad h_f = f_d\frac{L}{D}\frac{v^2}{2g} = 4f_f\frac{L}{D}\frac{v^2}{2g}`,
        fallbackHtml: 'H = (z<sub>d</sub>&minus;z<sub>s</sub>) + (P<sub>d</sub>&minus;P<sub>s</sub>)/&gamma; + (v<sub>d</sub>&sup2;&minus;v<sub>s</sub>&sup2;)/2g + h<sub>fd</sub> + h<sub>fs</sub>',
        legend: [
          ['4 Head terms', 'H = h<sub>static</sub> + h<sub>pressure</sub> + h<sub>velocity</sub> + h<sub>friction</sub> (h<sub>p</sub> = P/&gamma;, h<sub>v</sub> = v&sup2;/2g)'],
          ['Signs', 'P<sub>s</sub> is negative for vacuum; z<sub>s</sub> is negative when suction source lies below pump centerline'],
          ['f<sub>d</sub> = 4f<sub>f</sub>', 'Darcy friction factor vs. Fanning (Morse) friction factor']
        ]
      },
      {
        id: 'pp-pm-npsh',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump NPSH, Cavitation & Power Efficiencies',
        latex: String.raw`NPSHA = \frac{P_{\text{atm}} - P_{va}}{\gamma} + z_s - h_f,\qquad P_w = \gamma Q H,\qquad e_p = \frac{\gamma QH}{2\pi TN},\qquad e_o = e_M e_p`,
        fallbackHtml: 'NPSHA = (P<sub>atm</sub>&minus;P<sub>va</sub>)/&gamma; + z<sub>s</sub> &minus; h<sub>f</sub>, P<sub>w</sub> = &gamma;QH, e<sub>p</sub> = P<sub>liquid</sub>/P<sub>brake</sub>, e<sub>o</sub> = e<sub>M</sub>e<sub>p</sub>',
        legend: [
          ['Cavitation check', 'no cavitation if NPSHA &ge; NPSHR; pump cavitates if NPSHA < NPSHR (z<sub>s</sub> < 0 for suction lift)'],
          ['P<sub>w</sub>, e<sub>M</sub>', 'liquid power &gamma;QH (kW with &gamma; in kN/m³, Q in m³/s, H in m); motor eff. e<sub>M</sub> = P<sub>brake</sub>/P<sub>input</sub>']
        ]
      },
      {
        id: 'pp-pm-speed-aff',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'other',
        title: 'Pump Specific Speed & Centrifugal Affinity Laws',
        latex: String.raw`N_s = \frac{N\sqrt{Q/n}}{H^{0.75}},\qquad \frac{Q_2}{Q_1} = \frac{N_2}{N_1}\left(\frac{D_2}{D_1}\right)^3,\qquad \frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^2\left(\frac{D_2}{D_1}\right)^2,\qquad \frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^3\left(\frac{D_2}{D_1}\right)^5\frac{\rho_2}{\rho_1}`,
        fallbackHtml: 'N<sub>s</sub> = N&radic;(Q/n)/H<sup>0.75</sup>; Affinity: Q &prop; ND³, H &prop; N²D², P &prop; N³D⁵&rho;',
        legend: [
          ['N<sub>s</sub>, N<sub>ss</sub>', 'N (rpm), Q (gpm), H (ft), n = number of suctions; N<sub>ss</sub> replaces H with NPSHR'],
          ['Impeller N<sub>s</sub>', 'radial < 3000 &middot; Francis 3000&ndash;4500 &middot; mixed flow 4500&ndash;10000 &middot; propeller > 10000'],
          ['Density change', 'at constant N, D: Q<sub>2</sub> = Q<sub>1</sub>, H<sub>2</sub>/H<sub>1</sub> (pressure rise) = P<sub>2</sub>/P<sub>1</sub> = &rho;<sub>2</sub>/&rho;<sub>1</sub>']
        ]
      },
      {
        id: 'pp-pm-recip',
        subject: 'power-plant',
        topics: ['pp-pumps'],
        category: '2d',
        measure: 'volume',
        title: 'Reciprocating Pump Displacement, Slip & Volumetric Eff.',
        latex: String.raw`V_d = \frac{\pi}{4}D^2 LN,\qquad Q = e_v V_d = V_d(1 - \text{slip}),\qquad \%\text{slip} = \frac{V_d - Q}{V_d}\times 100`,
        fallbackHtml: 'V<sub>d</sub> = (&pi;/4)D&sup2;LN, Q = e<sub>v</sub>V<sub>d</sub> = V<sub>d</sub>(1&minus;slip), %slip = (V<sub>d</sub>&minus;Q)/V<sub>d</sub> &times; 100',
        legend: [
          ['Double-acting', 'multiply V<sub>d</sub> by 2 (rod neglected), or V<sub>d</sub> = (&pi;/4)D&sup2;LN + (&pi;/4)(D&sup2;&minus;d&sup2;)LN (rod considered)'],
          ['e<sub>v</sub>, slip', 'volumetric efficiency e<sub>v</sub> = (Q/V<sub>d</sub>)&times;100%; slip = V<sub>d</sub> &minus; Q']
        ]
      },

      // ==================== COMPRESSORS (Pages 25–26) ====================
      {
        id: 'pp-cm-geom',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'volume',
        title: 'Reciprocating Compressor Displacement & Free-Air Capacity',
        latex: String.raw`V_D = \frac{\pi}{4}D^2 LN n_c n_p,\qquad c = \frac{V_c}{V_D},\qquad V_1' = \frac{mRT_1}{P_1},\qquad V_0 = V\frac{P}{P_0}\frac{T_0}{T}`,
        fallbackHtml: 'V<sub>D</sub> = (&pi;/4)D&sup2;LNn<sub>c</sub>n<sub>p</sub>, c = V<sub>c</sub>/V<sub>D</sub>, V<sub>0</sub> = V(P/P<sub>0</sub>)(T<sub>0</sub>/T)',
        legend: [
          ['Double-acting w/ rod', 'V<sub>D</sub> = (&pi;/4)(2D&sup2; &minus; d&sup2;)LNn<sub>c</sub>; n<sub>p</sub> = 2 if double-acting (rod neglected)'],
          ['Free air (P<sub>0</sub>, T<sub>0</sub>)', 'standard intake conditions: P<sub>0</sub> = 101.325 kPa (14.7 psi), T<sub>0</sub> = 20 &deg;C (68 &deg;F)']
        ]
      },
      {
        id: 'pp-cm-vol-eff',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Compressor Volumetric, Polytropic & Drive-Chain Efficiencies',
        latex: String.raw`e_v = 1 + c - c\left(\frac{P_2}{P_1}\right)^{1/n},\qquad e_{\text{poly}} = \frac{n(k - 1)}{k(n - 1)},\qquad e_o = \frac{W_c}{P_{im}} = e_m e_c e_{co}`,
        fallbackHtml: 'e<sub>v</sub> = 1 + c &minus; c(P<sub>2</sub>/P<sub>1</sub>)<sup>1/n</sup>, e<sub>poly</sub> = n(k&minus;1)/[k(n&minus;1)], e<sub>o</sub> = W<sub>c</sub>/P<sub>im</sub>',
        legend: [
          ['Actual e<sub>v</sub>\'', 'e<sub>v</sub>\' = e<sub>v</sub>(P<sub>1</sub>/P<sub>atm</sub>)(T<sub>atm</sub>/T<sub>1</sub>) when intake differs from atmosphere; use k if isentropic'],
          ['Compression eff.', 'e<sub>adia</sub> = W<sub>adia</sub>/W<sub>act</sub>, e<sub>iso</sub> = W<sub>iso</sub>/W<sub>act</sub>; drive chain: e<sub>m</sub> = W<sub>om</sub>/P<sub>im</sub>, e<sub>c</sub> = W<sub>ic</sub>/W<sub>om</sub>, e<sub>co</sub> = W<sub>c</sub>/W<sub>ic</sub>']
        ]
      },
      {
        id: 'pp-cm-work',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Single-Stage Steady-Flow Compression Work',
        latex: String.raw`W_{\text{isen}} = \frac{k}{k - 1}P_1 V_1\!\left[\left(\frac{P_2}{P_1}\right)^{\frac{k-1}{k}} - 1\right],\qquad W_{\text{poly}} = \frac{n}{n - 1}P_1 V_1\!\left[\left(\frac{P_2}{P_1}\right)^{\frac{n-1}{n}} - 1\right],\qquad W_{\text{iso}} = P_1 V_1'\ln\!\left(\frac{P_2}{P_1}\right)`,
        fallbackHtml: 'W<sub>isen</sub> = [k/(k&minus;1)]P<sub>1</sub>V<sub>1</sub>[(P<sub>2</sub>/P<sub>1</sub>)<sup>(k&minus;1)/k</sup>&minus;1]; W<sub>iso</sub> = P<sub>1</sub>V<sub>1</sub>\' ln(P<sub>2</sub>/P<sub>1</sub>)',
        legend: [
          ['T-P-V relation', 'T<sub>2</sub>/T<sub>1</sub> = (P<sub>2</sub>/P<sub>1</sub>)<sup>(k&minus;1)/k</sup> = (V<sub>1</sub>/V<sub>2</sub>)<sup>k&minus;1</sup> (replace k with n for polytropic)'],
          ['P<sub>ind</sub>', 'indicated compressor power P<sub>MEP</sub> V<sub>D</sub>; isothermal also equals mRT ln(V<sub>1</sub>/V<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-cm-multi',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Multi-Stage Compressor with Ideal Intercooling',
        latex: String.raw`P_x = \sqrt{P_1 P_d},\qquad W = \frac{s k P_1 V_1}{k - 1}\!\left[\left(\frac{P_x}{P_1}\right)^{\frac{k-1}{k}} - 1\right],\qquad Q_R = (s - 1)mC_p(T_x - T_1)`,
        fallbackHtml: 'P<sub>x</sub> = &radic;(P<sub>1</sub>P<sub>d</sub>), W = [sk/(k&minus;1)]P<sub>1</sub>V<sub>1</sub>[(P<sub>x</sub>/P<sub>1</sub>)<sup>(k&minus;1)/k</sup>&minus;1], Q<sub>R</sub> = (s&minus;1)mC<sub>p</sub>(T<sub>x</sub>&minus;T<sub>1</sub>)',
        legend: [
          ['General s stages', 'equal ratio per stage: P<sub>i</sub> = (P<sub>s</sub><sup>s&minus;r</sup> P<sub>d</sub><sup>r</sup>)<sup>1/s</sup> between stage r and r + 1'],
          ['T<sub>x</sub> &amp; Savings', 'stage exit T<sub>x</sub> = T<sub>1</sub>(P<sub>x</sub>/P<sub>1</sub>)<sup>(n&minus;1)/n</sup>; cooling water Q<sub>cw</sub> = m<sub>cw</sub>C<sub>pw</sub>&Delta;T = Q<sub>R</sub>; %saved = (W<sub>1</sub>&minus;W<sub>2</sub>)/W<sub>1</sub> &times; 100']
        ]
      },
      {
        id: 'pp-cm-dynamic',
        subject: 'power-plant',
        topics: ['pp-compressors'],
        category: '2d',
        measure: 'other',
        title: 'Dynamic (Centrifugal/Axial) Compressor Work & Affinity',
        latex: String.raw`W = m(h_2 - h_1),\qquad Q - W = \Delta H + \Delta KE + \Delta PE,\qquad \frac{Q_2}{Q_1} = \frac{N_2}{N_1}\left(\frac{D_2}{D_1}\right)^3`,
        fallbackHtml: 'W = m(h<sub>2</sub>&minus;h<sub>1</sub>), Q &minus; W = &Delta;H + &Delta;KE + &Delta;PE; Centrifugal: Q &prop; ND³, H &prop; N²D², P &prop; N³D⁵&rho;',
        legend: [
          ['Typical e<sub>c</sub>', 'centrifugal 70&ndash;85%, reciprocating 72&ndash;90%, rotary screw 65&ndash;75%'],
          ['Density change', 'centrifugal machines at constant N, D: Q<sub>2</sub> = Q<sub>1</sub>, H<sub>2</sub>/H<sub>1</sub> = P<sub>2</sub>/P<sub>1</sub> = &rho;<sub>2</sub>/&rho;<sub>1</sub>']
        ]
      },

      // ==================== FANS AND BLOWERS (Page 27) ====================
      {
        id: 'pp-fn-heads',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Heads, Air Power & Total vs. Static Efficiency',
        latex: String.raw`h_a = \frac{\gamma_w(h_{wd} - h_{ws})}{\gamma_a},\qquad H = h_a + \frac{v^2}{2g},\qquad P_{\text{air}} = \gamma_a Q H,\qquad e_s = e_m\left(\frac{h_a}{H}\right)`,
        fallbackHtml: 'h<sub>a</sub> = &gamma;<sub>w</sub>(h<sub>wd</sub>&minus;h<sub>ws</sub>)/&gamma;<sub>a</sub>, H = h<sub>a</sub> + v&sup2;/2g, P<sub>air</sub> = &gamma;<sub>a</sub>QH, e<sub>s</sub> = e<sub>m</sub>(h<sub>a</sub>/H)',
        legend: [
          ['Bernoulli H', 'H = (P<sub>d</sub>&minus;P<sub>s</sub>)/&gamma;<sub>a</sub> + (v<sub>d</sub>&sup2;&minus;v<sub>s</sub>&sup2;)/2g; Q = Av'],
          ['P<sub>s</sub>, e<sub>m</sub>, e<sub>s</sub>', 'static air power P<sub>s</sub> = &gamma;<sub>a</sub>Qh<sub>a</sub>; fan (total) eff. e<sub>m</sub> = P<sub>air</sub>/P<sub>brake</sub>; static eff. e<sub>s</sub> = P<sub>s</sub>/P<sub>brake</sub>']
        ]
      },
      {
        id: 'pp-fn-affinity',
        subject: 'power-plant',
        topics: ['pp-fans'],
        category: '2d',
        measure: 'other',
        title: 'Fan Affinity Laws & ASME Pressure Classification',
        latex: String.raw`\frac{Q_2}{Q_1} = \frac{N_2}{N_1}\left(\frac{D_2}{D_1}\right)^3,\qquad \frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^2\left(\frac{D_2}{D_1}\right)^2\frac{\rho_2}{\rho_1},\qquad \frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^3\left(\frac{D_2}{D_1}\right)^5\frac{\rho_2}{\rho_1}`,
        fallbackHtml: 'Q &prop; ND³, H &prop; N²D²&rho;, P &prop; N³D⁵&rho; (ASME: Fan &le;1.11, Blower 1.11&ndash;1.20, Comp >1.20)',
        legend: [
          ['Same size &amp; &rho;', 'speed change: Q &prop; N, H &prop; N², P &prop; N³; diameter change at const. N: Q &prop; D³, H &prop; D², P &prop; D⁵'],
          ['ASME classes', 'Fans: ratio &le; 1.11 (&le; 1136 mm WG) &middot; Blowers: 1.11&ndash;1.20 (1136&ndash;2066 mm WG) &middot; Compressors: > 1.20']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-ht-plane-wall': { Q: 'c1', k: 'c2', x: 'c4' },
      'pp-ht-cyl-sphere': { r_1: 'c1', r_2: 'c2', r_cr: 'c4' },
      'pp-ht-conv-rad': { Q: 'c1', h_c: 'c2', T_1: 'c4' },
      'pp-ht-hx': { U_o: 'c1', A_T: 'c2', LMTD: 'c4' },
      'pp-pm-heads': { H: 'c1', P_d: 'c2', h_f: 'c4' },
      'pp-pm-npsh': { NPSHA: 'c1', P_w: 'c2', e_o: 'c4' },
      'pp-pm-speed-aff': { N_s: 'c1', Q: 'c2', P: 'c4' },
      'pp-pm-recip': { V_d: 'c1', Q: 'c2', e_v: 'c4' },
      'pp-cm-geom': { V_D: 'c1', c: 'c2', V_0: 'c4' },
      'pp-cm-vol-eff': { e_v: 'c1', e_poly: 'c2', e_o: 'c4' },
      'pp-cm-work': { k: 'c1', n: 'c2', P_2: 'c4' },
      'pp-cm-multi': { P_x: 'c1', s: 'c2', Q_R: 'c4' },
      'pp-cm-dynamic': { W: 'c1', Q: 'c2', N: 'c4' },
      'pp-fn-heads': { h_a: 'c1', H: 'c2', e_s: 'c4' },
      'pp-fn-affinity': { N: 'c1', D: 'c2', P: 'c4' }
    },
    breakdowns: {
      'pp-ht-plane-wall': {
        latex: String.raw`Q = \frac{\Delta t_{\text{overall}}}{R_{\text{total}}},\qquad R_{\text{cond}} = \frac{x}{kA},\qquad R_{\text{conv}} = \frac{1}{hA}`,
        fallback: 'Thermal Ohm\'s law: heat flow Q = overall Δt divided by total thermal resistance'
      },
      'pp-ht-cyl-sphere': {
        latex: String.raw`R_{\text{cyl}} = \frac{\ln(r_2/r_1)}{2\pi k L},\qquad R_{\text{sph}} = \frac{r_2 - r_1}{4\pi k r_1 r_2}`,
        fallback: 'Curved walls expand surface area outward, giving logarithmic (pipe) or 1/r (sphere) resistance'
      },
      'pp-ht-conv-rad': {
        latex: String.raw`Q_{\text{conv}} = h_c A\Delta t \quad(\text{linear in } \Delta t) \qquad|\qquad Q_{\text{rad}} = \epsilon\sigma A(T_1^4 - T_2^4) \quad(4\text{th power in } K)`,
        fallback: 'Convection scales linearly with Δt; radiation scales with the difference of 4th powers in Kelvin'
      },
      'pp-ht-hx': {
        latex: String.raw`\text{Counter-flow } (\Delta t_A = t_b - t_1,\; \Delta t_B = t_a - t_2) \text{ always yields higher } LMTD \text{ than parallel-flow}`,
        fallback: 'Counter-flow keeps a uniform driving temperature gap and even allows cold outlet > hot outlet'
      },
      'pp-pm-heads': {
        latex: String.raw`H = \underbrace{(z_d - z_s)}_{\text{elevation}} + \underbrace{\frac{P_d - P_s}{\gamma}}_{\text{pressure}} + \underbrace{\frac{v_d^2 - v_s^2}{2g}}_{\text{velocity}} + \underbrace{(h_{fd} + h_{fs})}_{\text{friction}}`,
        fallback: 'Total dynamic head sums all four energy-per-unit-weight jumps supplied by the pump'
      },
      'pp-pm-npsh': {
        latex: String.raw`NPSHA = \frac{P_{\text{atm}} - P_{va}}{\gamma} + z_s - h_f \ge NPSHR \quad\text{(prevents vapor bubbles)}`,
        fallback: 'Suction head above vapor pressure must stay at or above manufacturer NPSHR to avoid cavitation'
      },
      'pp-pm-speed-aff': {
        latex: String.raw`\text{Same impeller } (D_1=D_2):\quad \frac{Q_2}{Q_1} = \frac{N_2}{N_1},\quad \frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^2,\quad \frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^3`,
        fallback: 'Doubling pump speed gives 2× flow, 4× head, and 8× brake power'
      },
      'pp-pm-recip': {
        latex: String.raw`Q = V_d - \text{slip} = V_d\left(1 - \frac{\%\text{slip}}{100}\right) = e_v V_d`,
        fallback: 'Slip is the volumetric leakage loss between ideal piston displacement and actual delivery'
      },
      'pp-cm-geom': {
        latex: String.raw`V_0 = V\left(\frac{P}{P_0}\right)\left(\frac{T_0}{T}\right) \quad\text{with } P_0 = 101.325\text{ kPa},\; T_0 = 293\text{ K}`,
        fallback: 'Free-air capacity converts compressed or hot intake volume back to standard sea-level air'
      },
      'pp-cm-vol-eff': {
        latex: String.raw`\text{Higher clearance } c \text{ or pressure ratio } \frac{P_2}{P_1} \implies \text{lower volumetric efficiency } e_v`,
        fallback: 'Trapped high-pressure clearance gas expands during intake, reducing fresh air drawn in'
      },
      'pp-cm-work': {
        latex: String.raw`W_{\text{isothermal}} < W_{\text{polytropic }(1<n<k)} < W_{\text{isentropic }(k)}`,
        fallback: 'Cooling gas during compression lowers exponent n toward 1 and minimizes shaft work'
      },
      'pp-cm-multi': {
        latex: String.raw`\text{Equal stage ratios: } \frac{P_x}{P_1} = \frac{P_y}{P_x} = \cdots = \left(\frac{P_d}{P_1}\right)^{1/s}`,
        fallback: 'Equal pressure ratios plus cooling back to T1 between stages minimizes total multi-stage work'
      },
      'pp-cm-dynamic': {
        latex: String.raw`\text{Adiabatic dynamic compressor } (\Delta KE,\Delta PE \approx 0):\quad W = m(h_2 - h_1) = mC_p(T_2 - T_1)`,
        fallback: 'Steady-flow enthalpy rise directly gives adiabatic shaft work for centrifugal/axial machines'
      },
      'pp-fn-heads': {
        latex: String.raw`h_a = \frac{\gamma_w}{\gamma_a}(h_{wd} - h_{ws}),\qquad H = h_a + \frac{v^2}{2g},\qquad e_s = e_m\frac{h_a}{H}`,
        fallback: 'Convert water-gage manometer readings to meters of air via γw/γa, then add velocity head'
      },
      'pp-fn-affinity': {
        latex: String.raw`\text{Speed change: } Q \propto N,\; H \propto N^2,\; P \propto N^3 \quad|\quad \text{Density change: } H \propto \rho,\; P \propto \rho`,
        fallback: 'Identical cubic power scaling to pumps; denser gas raises both pressure head and power linearly'
      }
    },
    notes: {
      'pp-ht-plane-wall': {
        intuition: 'Treat heat flow like an electrical circuit: Δt is voltage, Q is current, and x/(kA) or 1/(hA) are resistances in series or parallel.',
        trap: 'Use R = x/k (per unit area) only when every layer shares the exact same area A; for parallel paths with A1 ≠ A2, always include area in R = x/(kA).'
      },
      'pp-ht-cyl-sphere': {
        intuition: 'On thin wires or small pipes where outer radius r2 < r_cr = k/h, adding insulation increases outer convection area faster than conduction resistance—actually INCREASING heat loss!',
        trap: 'Keep pipe radii r1, r2, r3 in the same units inside ln(r2/r1), and remember r_cr = k/h for a cylinder vs. 2k/h for a sphere.'
      },
      'pp-ht-conv-rad': {
        intuition: 'Match convective surface transfer hc·A·Δt with fluid stream energy pickup m·Cp·Δt when solving duct or heat-exchanger balances.',
        trap: 'Radiation ALWAYS requires absolute temperatures (K or °R) raised to the 4th power individually: T1⁴ − T2⁴, NEVER (T1 − T2)⁴.'
      },
      'pp-ht-hx': {
        intuition: 'Counter-flow heat exchangers always outperform parallel-flow because the cold fluid exits next to the hottest incoming fluid.',
        trap: 'Never use AMTD unless ΔtA ≈ ΔtB (within ~40%); if ΔtA = ΔtB exactly, LMTD is 0/0 indeterminate and equals ΔtA.'
      },
      'pp-pm-heads': {
        intuition: 'Total dynamic head H is the exact energy per Newton of fluid the pump must add to lift liquid, overcome discharge pressure, accelerate flow, and beat pipe friction.',
        trap: 'Watch signs at suction: suction lift (source below pump centerline) makes zs negative, and suction vacuum makes Ps negative—so subtracting a negative adds to TDH.'
      },
      'pp-pm-npsh': {
        intuition: 'If suction pressure drops below the liquid\'s vapor pressure P_va, liquid boils inside the impeller eye and collapsing bubbles pit the metal (cavitation).',
        trap: 'Hot water has much higher vapor pressure P_va, drastically cutting NPSHA—often requiring flooded suction (zs > 0).'
      },
      'pp-pm-speed-aff': {
        intuition: 'Affinity laws scale flow (∝ N), head (∝ N²), and power (∝ N³) cleanly for geometrically similar centrifugal pumps without re-testing.',
        trap: 'In English pump specific speed Ns = N√(Q/n)/H^0.75, use n = 2 for a double-suction impeller (halving Q per eye) and keep Q in gpm, H in ft.'
      },
      'pp-pm-recip': {
        intuition: 'Reciprocating pumps deliver positive displacement nearly independent of discharge head; slip measures internal leakage past valves and packing.',
        trap: 'For a double-acting piston pump with rod diameter d specified, the crank-end swept area is (π/4)(D² − d²), not (π/4)D².'
      },
      'pp-cm-geom': {
        intuition: 'Compressor ratings are quoted in Free Air Delivery (FAD)—equivalent volume at standard atmospheric intake (101.325 kPa, 20 °C).',
        trap: 'Always use absolute pressure P and absolute temperature T (K or °R) in V0 = V(P/P0)(T0/T).'
      },
      'pp-cm-vol-eff': {
        intuition: 'Clearance gas left at TDC must re-expand to P1 before suction valves can open; as pressure ratio P2/P1 climbs, volumetric efficiency drops toward zero (why multi-staging is needed).',
        trap: 'Use the re-expansion exponent n (or k if isentropic) in (P2/P1)^(1/n), and distinguish overall drive efficiency eo = Wc/Pim from motor/coupling/compressor efficiencies.'
      },
      'pp-cm-work': {
        intuition: 'Isothermal compression (n = 1) requires the minimum possible work; water-jacketed cylinders yield polytropic n ≈ 1.25–1.35 between isothermal and isentropic (k = 1.4).',
        trap: 'Use P1 in kPa and V1 in m³/s (actual intake volume) so compression work comes out directly in kW.'
      },
      'pp-cm-multi': {
        intuition: 'Intercooling cools compressed gas back to inlet T1 between stages, bringing the compression path closer to the isothermal curve and saving significant shaft work.',
        trap: 'In Q_R = (s − 1) m Cp (Tx − T1), there are (s − 1) intercoolers for s stages (1 intercooler for 2 stages, 2 for 3 stages).'
      },
      'pp-cm-dynamic': {
        intuition: 'Centrifugal and axial compressors handle huge steady flows continuously; unlike reciprocating machines, they obey the centrifugal affinity laws.',
        trap: 'Changing gas density at fixed speed and impeller size keeps volumetric flow Q constant, while pressure head H and power P scale directly with ρ2/ρ1.'
      },
      'pp-fn-heads': {
        intuition: 'Fan pressures are tiny (measured in mm of water gage), so dividing by air specific weight γ_a converts water-column readings into meters of air column.',
        trap: 'Static efficiency es = em(ha/H) is always smaller than total fan efficiency em because total head H = ha + hv includes discharge velocity head.'
      },
      'pp-fn-affinity': {
        intuition: 'Cutting fan speed by just 20% (N2/N1 = 0.8) slashes power draw by nearly 49% (0.8³ = 0.512)—the foundation of VFD energy savings in HVAC plants.',
        trap: 'ASME boundaries by pressure ratio: Fans ≤ 1.11 (≤ 1136 mm WG), Blowers 1.11–1.20 (1136–2066 mm WG), Compressors > 1.20.'
      }
    },
    examples: {
      'pp-ht-plane-wall': {
        prompt: 'A 0.2 m brick wall (k = 0.7 W/m·K, A = 10 m²) has 30 °C inside and 10 °C outside surface temps. Find Q.',
        given: [['k', '0.7 W/m·K'], ['A', '10 m²'], ['Δt', '20 K'], ['x', '0.2 m']],
        steps: [String.raw`Q = \frac{0.7(10)(20)}{0.2} = 700\text{ W}`],
        results: [{ label: 'Heat rate Q', text: '700 W' }]
      },
      'pp-ht-cyl-sphere': {
        prompt: 'Insulation (k = 0.05 W/m·K) covers a pipe with outer air film h = 10 W/m²·K. Find critical radius r_cr.',
        given: [['k', '0.05 W/m·K'], ['h', '10 W/m²·K']],
        steps: [String.raw`r_{cr,\text{cyl}} = \frac{0.05}{10} = 0.005\text{ m} = 5\text{ mm}`],
        results: [{ label: 'r_cr (cyl)', text: '5 mm' }]
      },
      'pp-ht-conv-rad': {
        prompt: 'A 1 m² blackbody (ε = 1) at 500 K radiates to surroundings at 300 K. Find Q_rad.',
        given: [['ε', '1'], ['σ', '5.67×10⁻⁸'], ['T1, T2', '500 K, 300 K']],
        steps: [String.raw`Q_{\text{rad}} = (5.67 \times 10^{-8})(1)(500^4 - 300^4) = 3,084.5\text{ W}`],
        results: [{ label: 'Q_rad', text: '3,085 W' }]
      },
      'pp-ht-hx': {
        prompt: 'Counter-flow exchanger has hot 120→60 °C and cold 20→80 °C? Wait: test ΔtA = 40 °C, ΔtB = 20 °C. Find LMTD.',
        given: [['ΔtA', '40 °C'], ['ΔtB', '20 °C']],
        steps: [String.raw`LMTD = \frac{40 - 20}{\ln(40/20)} = \frac{20}{0.6931} = 28.85^\circ\text{C}`],
        results: [{ label: 'LMTD', text: '28.85 °C' }]
      },
      'pp-pm-heads': {
        prompt: 'Pump lifts water from zs = −3 m to zd = 17 m with friction hf = 4 m (open tanks, ΔP = 0, Δv ≈ 0). Find TDH.',
        given: [['zd − zs', '17 − (−3) = 20 m'], ['hf', '4 m']],
        steps: [String.raw`H = 20 + 0 + 0 + 4 = 24\text{ m}`],
        results: [{ label: 'TDH (H)', text: '24 m' }]
      },
      'pp-pm-npsh': {
        prompt: 'Water pump delivers 0.05 m³/s at H = 40 m with ep = 80%, eM = 90%. Find liquid power Pw and motor input.',
        given: [['γ', '9.81 kN/m³'], ['Q', '0.05 m³/s'], ['H', '40 m']],
        steps: [String.raw`P_w = 9.81(0.05)(40) = 19.62\text{ kW},\qquad P_{\text{in}} = \frac{19.62}{0.80(0.90)} = 27.25\text{ kW}`],
        results: [{ label: 'Pw / P_in', text: '19.62 kW / 27.25 kW' }]
      },
      'pp-pm-speed-aff': {
        prompt: 'A pump at 1200 rpm delivers 400 gpm, 60 ft head, using 10 HP. Speed rises to 1800 rpm. Find new Q, H, P.',
        given: [['N2/N1', '1800/1200 = 1.5']],
        steps: [String.raw`Q_2 = 400(1.5) = 600\text{ gpm},\quad H_2 = 60(1.5^2) = 135\text{ ft},\quad P_2 = 10(1.5^3) = 33.75\text{ HP}`],
        results: [{ label: 'Q2 / H2 / P2', text: '600 gpm / 135 ft / 33.75 HP' }]
      },
      'pp-pm-recip': {
        prompt: 'Reciprocating pump has displacement Vd = 20 L/s and delivers Q = 18.8 L/s. Find %slip and ev.',
        given: [['Vd', '20 L/s'], ['Q', '18.8 L/s']],
        steps: [String.raw`\%\text{slip} = \frac{20 - 18.8}{20}\times 100 = 6\%,\qquad e_v = \frac{18.8}{20}\times 100 = 94\%`],
        results: [{ label: '%slip / ev', text: '6% / 94%' }]
      },
      'pp-cm-geom': {
        prompt: 'Air at 200 kPa, 350 K has volume 0.5 m³/s. Find free-air capacity V0 at 101.325 kPa, 293 K.',
        given: [['P/P0', '200/101.325'], ['T0/T', '293/350']],
        steps: [String.raw`V_0 = 0.5\left(\frac{200}{101.325}\right)\left(\frac{293}{350}\right) = 0.826\text{ m}^3/\text{s}`],
        results: [{ label: 'Free Air V0', text: '0.826 m³/s' }]
      },
      'pp-cm-vol-eff': {
        prompt: 'Compressor has 5% clearance (c = 0.05), P2/P1 = 6, n = 1.3. Find volumetric efficiency ev.',
        given: [['c', '0.05'], ['P2/P1', '6'], ['n', '1.3']],
        steps: [String.raw`e_v = 1 + 0.05 - 0.05(6)^{1/1.3} = 1.05 - 0.198 = 85.2\%`],
        results: [{ label: 'Vol. eff. ev', text: '85.2%' }]
      },
      'pp-cm-work': {
        prompt: 'Compress 0.2 m³/s of air at 100 kPa isothermally to 500 kPa. Find minimum (isothermal) power.',
        given: [['P1V1\'', '20 kW'], ['P2/P1', '5']],
        steps: [String.raw`W_{\text{iso}} = 100(0.2)\ln(5) = 20(1.6094) = 32.19\text{ kW}`],
        results: [{ label: 'W_iso', text: '32.19 kW' }]
      },
      'pp-cm-multi': {
        prompt: 'Two-stage compressor takes air from 100 kPa to 1600 kPa with ideal intercooling. Find intercooler pressure Px.',
        given: [['P1', '100 kPa'], ['Pd', '1600 kPa']],
        steps: [String.raw`P_x = \sqrt{100 \times 1600} = 400\text{ kPa}\;\;(\text{stage ratio } 4\text{ each})`],
        results: [{ label: 'Px', text: '400 kPa' }]
      },
      'pp-cm-dynamic': {
        prompt: 'Adiabatic centrifugal compressor handles 3 kg/s air with enthalpy rise Δh = 120 kJ/kg. Find shaft power W.',
        given: [['m', '3 kg/s'], ['h2 − h1', '120 kJ/kg']],
        steps: [String.raw`W = 3(120) = 360\text{ kW}`],
        results: [{ label: 'Power W', text: '360 kW' }]
      },
      'pp-fn-heads': {
        prompt: 'Fan creates 50 mm WG static rise (γw = 9810, γa = 11.8 N/m³) with velocity head hv = 8 m of air. Find ha and H.',
        given: [['h_wd − h_ws', '0.05 m'], ['γw/γa', '831.4']],
        steps: [String.raw`h_a = \frac{9810(0.05)}{11.8} = 41.57\text{ m air},\qquad H = 41.57 + 8 = 49.57\text{ m air}`],
        results: [{ label: 'ha / Total H', text: '41.6 m / 49.6 m air' }]
      },
      'pp-fn-affinity': {
        prompt: 'A 10 kW fan slows from 1000 rpm to 800 rpm (same duct and air density). Find new power P2.',
        given: [['P1', '10 kW'], ['N2/N1', '0.80']],
        steps: [String.raw`P_2 = 10(0.80)^3 = 10(0.512) = 5.12\text{ kW}`],
        results: [{ label: 'New Power P2', text: '5.12 kW' }]
      }
    },
    drills: {
      'pp-ht-plane-wall': { prompt: String.raw`\text{Unit-area conduction thermal resistance:}\quad R = \boxed{?}`, answer: String.raw`\frac{x}{k}`, distractors: [String.raw`\frac{k}{x}`, String.raw`kx`, String.raw`\frac{1}{kx}`] },
      'pp-ht-cyl-sphere': { prompt: String.raw`\text{Critical insulation radius of a sphere:}\quad r_{cr} = \boxed{?}`, answer: String.raw`\frac{2k}{h}`, distractors: [String.raw`\frac{k}{h}`, String.raw`\frac{h}{2k}`, String.raw`\frac{k}{2h}`] },
      'pp-ht-conv-rad': { prompt: String.raw`\text{Stefan-Boltzmann radiation law:}\quad Q_{\text{rad}} = \epsilon\sigma A(\boxed{?})`, answer: String.raw`T_1^4 - T_2^4`, distractors: [String.raw`(T_1 - T_2)^4`, String.raw`T_1 - T_2`, String.raw`T_1^2 - T_2^2`] },
      'pp-ht-hx': { prompt: String.raw`\text{Prandtl number:}\quad Pr = \frac{\mu_d C_p}{\boxed{?}}`, answer: String.raw`k`, distractors: [String.raw`h`, String.raw`\rho`, String.raw`D`] },
      'pp-pm-heads': { prompt: String.raw`\text{Fanning friction head (where } f_d = 4f_f\text{):}\quad h_f = \boxed{?}\,f_f\frac{L}{D}\frac{v^2}{2g}`, answer: String.raw`4`, distractors: [String.raw`1`, String.raw`2`, String.raw`1/4`] },
      'pp-pm-npsh': { prompt: String.raw`\text{Condition to avoid pump cavitation:}\quad NPSHA \;\boxed{?}\; NPSHR`, answer: String.raw`\ge`, distractors: [String.raw`<`, String.raw`= 0 \text{ or } <`, String.raw`\ll`] },
      'pp-pm-speed-aff': { prompt: String.raw`\text{Centrifugal affinity power vs. impeller diameter:}\quad \frac{P_2}{P_1} = \left(\frac{D_2}{D_1}\right)^{\boxed{?}}`, answer: String.raw`5`, distractors: [String.raw`3`, String.raw`2`, String.raw`4`] },
      'pp-pm-recip': { prompt: String.raw`\text{Actual reciprocating pump delivery:}\quad Q = V_d(\boxed{?})`, answer: String.raw`1 - \text{slip}`, distractors: [String.raw`1 + \text{slip}`, String.raw`\text{slip}`, String.raw`1 / \text{slip}`] },
      'pp-cm-geom': { prompt: String.raw`\text{Standard free-air reference temperature } T_0 = \boxed{?}`, answer: String.raw`20^\circ\text{C}`, distractors: [String.raw`0^\circ\text{C}`, String.raw`100^\circ\text{C}`, String.raw`37^\circ\text{C}`] },
      'pp-cm-vol-eff': { prompt: String.raw`\text{Polytropic efficiency:}\quad e_{\text{poly}} = \frac{n(k - 1)}{\boxed{?}}`, answer: String.raw`k(n - 1)`, distractors: [String.raw`n(k + 1)`, String.raw`k(n + 1)`, String.raw`k - n`] },
      'pp-cm-work': { prompt: String.raw`\text{Isothermal steady-flow compressor work:}\quad W = P_1 V_1'\,\boxed{?}`, answer: String.raw`\ln\!\left(\frac{P_2}{P_1}\right)`, distractors: [String.raw`\left(\frac{P_2}{P_1}\right)^k`, String.raw`\frac{P_2 - P_1}{P_1}`, String.raw`\ln\!\left(\frac{V_2}{V_1}\right)`] },
      'pp-cm-multi': { prompt: String.raw`\text{Heat rejected in intercoolers for } s \text{ stages:}\quad Q_R = (\boxed{?})mC_p(T_x - T_1)`, answer: String.raw`s - 1`, distractors: [String.raw`s`, String.raw`s + 1`, String.raw`2s`] },
      'pp-cm-dynamic': { prompt: String.raw`\text{Centrifugal compressor density change (const. } N, D\text{):}\quad \frac{P_2}{P_1} = \boxed{?}`, answer: String.raw`\frac{\rho_2}{\rho_1}`, distractors: [String.raw`\left(\frac{\rho_2}{\rho_1}\right)^2`, String.raw`\frac{\rho_1}{\rho_2}`, String.raw`1`] },
      'pp-fn-heads': { prompt: String.raw`\text{Fan static efficiency:}\quad e_s = e_m\!\left(\frac{\boxed{?}}{H}\right)`, answer: String.raw`h_a`, distractors: [String.raw`h_v`, String.raw`H - h_a`, String.raw`Q`] },
      'pp-fn-affinity': { prompt: String.raw`\text{ASME pressure ratio upper limit for a fan:}\quad r_p \le \boxed{?}`, answer: String.raw`1.11`, distractors: [String.raw`1.20`, String.raw`1.50`, String.raw`2.00`] }
    },
    diagrams: {
      'pp-ht-plane-wall': (p, h) => h.wrap(
        h.txt(300, 38, 'Composite Plane Wall Thermal Resistance Network', p.stroke, 14.5) +
        `<rect x="145" y="95" width="145" height="170" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<rect x="290" y="95" width="145" height="170" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
        h.arrow(68, 180, 140, 180, 'a', 2.8) + h.arrow(440, 180, 520, 180, 'a', 2.8) +
        h.mono(102, 132, 'Hot h_i, t_i', p.accent, 12) + h.mono(482, 132, 'Cold h_o, t_o', p.sage, 12) +
        h.mono(218, 184, 'k₁, x₁', p.stroke, 14) + h.mono(362, 184, 'k₂, x₂', p.ochre, 14) +
        h.pill(300, 318, 'R_total = 1/h_i + x₁/k₁ + x₂/k₂ + 1/h_o  (Series)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-ht-cyl-sphere': (p, h) => {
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
      'pp-ht-conv-rad': (p, h) => h.wrap(
        h.txt(300, 44, 'Three Modes of Heat Transfer & Surface Balance', p.stroke, 15) +
        h.box(46, 110, 156, 94, 'Conduction', { sub: 'Q = kAΔt / x', border: p.stroke }) +
        h.box(222, 110, 156, 94, 'Convection', { sub: 'Q = h_c AΔt = mCpΔt', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(398, 110, 156, 94, 'Radiation', { sub: 'εσA(T₁⁴ − T₂⁴)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 276, 'Surface Radiation Balance:  a + r + t = 1', { fill: p.surface, border: p.stroke }) +
        h.mono(300, 322, 'σ = 5.67 × 10⁻⁸ W/(m²·K⁴)  ·  Use absolute T (K or °R)', p.muted, 11.5)
      ),
      'pp-ht-hx': (p, h) => {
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
      'pp-pm-heads': (p, h) => h.wrap(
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
      'pp-pm-npsh': (p, h) => h.wrap(
        h.txt(300, 44, 'Cavitation Guard (NPSHA vs. NPSHR) & Power Chain', p.stroke, 14.5) +
        h.box(55, 96, 225, 92, 'Safe Operation', { sub: 'NPSHA ≥ NPSHR (no vapor)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(320, 96, 225, 92, 'Cavitation!', { sub: 'NPSHA < NPSHR (boils)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(55, 228, 138, 72, 'Input P_in', { border: p.stroke }) +
        h.arrow(197, 264, 225, 264, 'k', 2) + h.mono(211, 250, 'e_M', p.stroke, 11.5) +
        h.box(229, 228, 140, 72, 'Brake P_b', { sub: '2πTN', border: p.ochre, color: p.ochre }) +
        h.arrow(373, 264, 401, 264, 's', 2) + h.mono(387, 250, 'e_p', p.sage, 11.5) +
        h.box(405, 228, 140, 72, 'Liquid P_w', { sub: 'γQH', border: p.sage, color: p.sage, fill: p.sageSoft })
      ),
      'pp-pm-speed-aff': (p, h) => h.wrap(
        h.txt(300, 44, 'Centrifugal Impeller Selection by Specific Speed N_s (rpm)', p.stroke, 14) +
        h.box(44, 108, 120, 84, 'Radial', { sub: '< 3,000', border: p.accent, color: p.accent }) +
        h.box(174, 108, 120, 84, 'Francis', { sub: '3,000–4,500', border: p.ochre, color: p.ochre }) +
        h.box(304, 108, 122, 84, 'Mixed Flow', { sub: '4,500–10,000', border: p.sage, color: p.sage }) +
        h.box(436, 108, 120, 84, 'Propeller', { sub: '> 10,000', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 266, 'Speed Affinity: Q ∝ N  ·  H ∝ N²  ·  P ∝ N³', { fill: p.surface, border: p.accent, color: p.accent }) +
        h.mono(300, 314, 'Diameter Affinity: Q ∝ D³  ·  H ∝ D²  ·  P ∝ D⁵', p.muted, 12)
      ),
      'pp-pm-recip': (p, h) => h.wrap(
        h.txt(300, 44, 'Reciprocating Positive-Displacement Pump', p.stroke, 15) +
        `<rect x="115" y="118" width="230" height="122" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<rect x="195" y="118" width="32" height="122" fill="${p.ochreSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        `<line x1="227" y1="179" x2="435" y2="179" stroke="${p.stroke}" stroke-width="5"/>` +
        h.mono(211, 104, 'Piston D', p.accent, 12.5) + h.mono(435, 162, 'Rod d', p.stroke, 12.5) +
        h.mono(211, 264, 'Stroke L  ·  Speed N', p.stroke, 12.5) +
        h.pill(300, 326, 'Actual Q = V_d − slip = e_v V_d', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-cm-geom': (p, h) => {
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
      'pp-cm-vol-eff': (p, h) => h.wrap(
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
      'pp-cm-work': (p, h) => {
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
      'pp-cm-multi': (p, h) => {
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
      'pp-cm-dynamic': (p, h) => h.wrap(
        h.txt(300, 48, 'Typical Compressor Efficiencies (e_c)', p.stroke, 15) +
        h.box(46, 118, 156, 92, 'Reciprocating', { sub: '72% – 90%', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(222, 118, 156, 92, 'Centrifugal', { sub: '70% – 85%', border: p.ochre, color: p.ochre }) +
        h.box(398, 118, 156, 92, 'Rotary Screw', { sub: '65% – 75%', border: p.accent, color: p.accent }) +
        h.pill(300, 282, 'Dynamic Adiabatic Work: W = m(h₂ − h₁)', { fill: p.surface, border: p.stroke })
      ),
      'pp-fn-heads': (p, h) => {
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
      'pp-fn-affinity': (p, h) => h.wrap(
        h.txt(300, 44, 'ASME Classification by Pressure Ratio & Water Gage', p.stroke, 14.5) +
        h.box(46, 112, 156, 96, 'Fans', { sub: '≤ 1.11 (≤ 1136 mm WG)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(222, 112, 156, 96, 'Blowers', { sub: '1.11–1.20 (1136–2066)', border: p.ochre, color: p.ochre }) +
        h.box(398, 112, 156, 96, 'Compressors', { sub: '> 1.20 (> 2066 mm WG)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 278, 'Fan Laws: Q ∝ N·D³  ·  H ∝ N²·D²·ρ  ·  P ∝ N³·D⁵·ρ', { fill: p.surface, border: p.stroke, size: 11.5 })
      )
    }
  });
})();