// Power & Industrial Plant Engineering (PIPE) — Batch 4 (Pages 16–21)
// Hydroelectric, Solar, Wind, Machine Foundation, Chimney & Variable Load
// Strict 1-Formula-Per-Slide Pack (45 formulas)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== HYDROELECTRIC POWER PLANT (Page 16, 10 cards) ====================
      {
        id: 'pp-hy-hg',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Hydroelectric Gross Head',
        latex: String.raw`h_g = h_{hw} - h_{tw}`,
        fallbackHtml: 'h<sub>g</sub> = h<sub>hw</sub> &minus; h<sub>tw</sub>',
        legend: [
          ['h<sub>hw</sub>, h<sub>tw</sub>', 'headwater (reservoir) and tailwater (tailrace) elevations (m)'],
          ['h<sub>g</sub>', 'total static elevation drop before penstock friction']
        ]
      },
      {
        id: 'pp-hy-hnet',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Hydroelectric Net (Effective) Head',
        latex: String.raw`h_{\text{net}} = h_g - h_f`,
        fallbackHtml: 'h<sub>net</sub> = h<sub>g</sub> &minus; h<sub>f</sub>',
        legend: [
          ['h<sub>f</sub>', 'penstock friction loss f<sub>d</sub>Lv&sup2;/(2gD) = 2f<sub>f</sub>Lv&sup2;/(gD) (f<sub>d</sub> = 4f<sub>f</sub>)'],
          ['e<sub>p</sub>', 'penstock efficiency e<sub>p</sub> = h<sub>net</sub> / h<sub>g</sub>']
        ]
      },
      {
        id: 'pp-hy-pw',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Hydraulic (Water) Power',
        latex: String.raw`P_w = Q\gamma h_{\text{net}}`,
        fallbackHtml: 'P<sub>w</sub> = Q &gamma; h<sub>net</sub>',
        legend: [
          ['Q, &gamma;', 'penstock volume flow (m³/s; Q = Av) and water specific weight (9.81 kN/m³)'],
          ['P<sub>w</sub>', 'hydraulic power entering turbine in kW']
        ]
      },
      {
        id: 'pp-hy-pgen',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Hydroelectric Generator Electrical Output',
        latex: String.raw`P_{\text{gen}} = Q\gamma h_{\text{net}}(e_t e_{\text{gen}})`,
        fallbackHtml: 'P<sub>gen</sub> = Q &gamma; h<sub>net</sub> (e<sub>t</sub> e<sub>gen</sub>)',
        legend: [
          ['e<sub>t</sub>, e<sub>gen</sub>', 'turbine efficiency (P<sub>t</sub>/P<sub>w</sub>) and generator efficiency (P<sub>gen</sub>/P<sub>t</sub>)'],
          ['e<sub>o</sub>', 'overall plant efficiency = product of all efficiencies in the chain']
        ]
      },
      {
        id: 'pp-hy-ns-eng',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Hydro Turbine Specific Speed (English)',
        latex: String.raw`N_s = \frac{N\sqrt{HP}}{h_{\text{net}}^{5/4}}`,
        fallbackHtml: 'N<sub>s</sub> = N &radic;HP / h<sub>net</sub><sup>5/4</sup>',
        legend: [
          ['N, HP', 'runner speed (rpm) and turbine horsepower'],
          ['h<sub>net</sub>', 'net head in feet (low N<sub>s</sub>: Pelton | mid: Francis | high: Kaplan)']
        ]
      },
      {
        id: 'pp-hy-ns-si',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Hydro Turbine Specific Speed (SI)',
        latex: String.raw`N_s = \frac{0.2623\,N\sqrt{\text{kW}}}{h_{\text{net}}^{5/4}}`,
        fallbackHtml: 'N<sub>s</sub> = 0.2623 N &radic;kW / h<sub>net</sub><sup>5/4</sup>',
        legend: [
          ['N, kW, h<sub>net</sub>', 'speed (rpm), turbine power (kW), and net head (m)'],
          ['Dimensionless', 'N<sub>rad/s</sub> &radic;kW / (gh<sub>net</sub>)<sup>5/4</sup>']
        ]
      },
      {
        id: 'pp-hy-sync',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Synchronous Generator Speed',
        latex: String.raw`N = \frac{120f}{P_o}`,
        fallbackHtml: 'N = 120 f / P<sub>o</sub>',
        legend: [
          ['N, f', 'synchronous speed (rpm) and grid frequency (Hz: 60 Hz in PH)'],
          ['P<sub>o</sub>', 'number of magnetic poles (must always be an even integer)']
        ]
      },
      {
        id: 'pp-hy-heff',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Pelton Nozzle Effective Head',
        latex: String.raw`h_{\text{eff}} = \frac{P}{\gamma} + \frac{v^2}{2g}`,
        fallbackHtml: 'h<sub>eff</sub> = P / &gamma; + v&sup2; / (2g)',
        legend: [
          ['P', 'gage pressure right at the nozzle inlet'],
          ['v', 'approach water velocity entering the nozzle']
        ]
      },
      {
        id: 'pp-hy-phi',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Pelton Turbine Peripheral Coefficient (Φ)',
        latex: String.raw`\Phi = \frac{v_p}{v_j} = \frac{\pi DN}{\sqrt{2g h_{\text{net}}}}`,
        fallbackHtml: '&Phi; = v<sub>p</sub>/v<sub>j</sub> = &pi;DN / &radic;(2gh<sub>net</sub>)',
        legend: [
          ['v<sub>p</sub>, v<sub>j</sub>', 'bucket rim speed (&pi;DN with N in rev/s) and ideal jet velocity'],
          ['D', 'pitch diameter of Pelton runner wheel (m)']
        ]
      },
      {
        id: 'pp-hy-eh',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Impulse Turbine Hydraulic Efficiency',
        latex: String.raw`e_h = \frac{h_w}{h_{\text{net}}}`,
        fallbackHtml: 'e<sub>h</sub> = h<sub>w</sub> / h<sub>net</sub>',
        legend: [
          ['h<sub>w</sub>', 'head actually utilized by the turbine runner'],
          ['h<sub>net</sub>', 'net head available at turbine inlet']
        ]
      },

      // ==================== SOLAR POWER PLANT (Page 17, 5 cards) ====================
      {
        id: 'pp-so-ea',
        subject: 'power-plant',
        topics: ['pp-solar'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Solar Absorber Efficiency (Radiation Limit)',
        latex: String.raw`e_a = 1 - \left(\frac{T_h}{T_s}\right)^4`,
        fallbackHtml: 'e<sub>a</sub> = 1 &minus; (T<sub>h</sub> / T<sub>s</sub>)<sup>4</sup>',
        legend: [
          ['Energy balance', 'general form e<sub>a</sub> = (Q<sub>abs</sub> &minus; Q<sub>lost</sub>) / Q<sub>solar</sub>'],
          ['T<sub>h</sub>, T<sub>s</sub>', 'steam-generator and receiver temperatures (absolute K or &deg;R)']
        ]
      },
      {
        id: 'pp-so-ee',
        subject: 'power-plant',
        topics: ['pp-solar'],
        category: '2d',
        measure: 'other',
        title: 'Solar Heat-Engine Efficiency (Carnot Limit)',
        latex: String.raw`e_e = 1 - \frac{T_c}{T_h}`,
        fallbackHtml: 'e<sub>e</sub> = 1 &minus; T<sub>c</sub> / T<sub>h</sub>',
        legend: [
          ['T<sub>c</sub>, T<sub>h</sub>', 'condenser and steam-generator temperatures (absolute K or &deg;R)'],
          ['e<sub>e</sub>', 'ideal Carnot heat-engine efficiency']
        ]
      },
      {
        id: 'pp-so-eo',
        subject: 'power-plant',
        topics: ['pp-solar'],
        category: '2d',
        measure: 'other',
        title: 'Overall Ideal Concentrated Solar Efficiency',
        latex: String.raw`e_o = e_a \times e_e`,
        fallbackHtml: 'e<sub>o</sub> = e<sub>a</sub> &times; e<sub>e</sub>',
        legend: [
          ['e<sub>a</sub>, e<sub>e</sub>', 'solar receiver efficiency and Carnot heat-engine efficiency'],
          ['&sigma;', 'Stefan-Boltzmann constant 5.67 &times; 10<sup>&minus;8</sup> W/(m²&middot;K⁴)']
        ]
      },
      {
        id: 'pp-so-pv-p',
        subject: 'power-plant',
        topics: ['pp-solar'],
        category: '2d',
        measure: 'other',
        title: 'Photovoltaic Electrical Power Output',
        latex: String.raw`P = VI`,
        fallbackHtml: 'P = V I',
        legend: [
          ['P', 'DC electrical output of a PV cell or panel (Watts)'],
          ['V, I', 'operating DC voltage (V) and current (A) before inverter']
        ]
      },
      {
        id: 'pp-so-pv-eff',
        subject: 'power-plant',
        topics: ['pp-solar'],
        category: '2d',
        measure: 'other',
        title: 'Photovoltaic Panel Efficiency',
        latex: String.raw`\eta_{pv} = \frac{P_{\max}}{GA}`,
        fallbackHtml: '&eta;<sub>pv</sub> = P<sub>max</sub> / (G A)',
        legend: [
          ['P<sub>max</sub>', 'maximum electrical power output (W)'],
          ['G, A', 'incident solar irradiance (W/m²) and panel surface area (m²)']
        ]
      },

      // ==================== WIND POWER PLANT (Page 18, 6 cards) ====================
      {
        id: 'pp-wi-area',
        subject: 'power-plant',
        topics: ['pp-wind'],
        category: '2d',
        measure: 'area',
        title: 'Wind Turbine Rotor Swept Area',
        latex: String.raw`A = \frac{\pi}{4}D^2`,
        fallbackHtml: 'A = (&pi;/4) D&sup2;',
        legend: [
          ['A', 'circular area swept by rotating turbine blades (m²)'],
          ['D', 'rotor diameter (2 &times; blade length)']
        ]
      },
      {
        id: 'pp-wi-mdot',
        subject: 'power-plant',
        topics: ['pp-wind'],
        category: '2d',
        measure: 'other',
        title: 'Air Mass Flow Through Wind Rotor',
        latex: String.raw`\dot{m} = \rho_a A v_a`,
        fallbackHtml: 'm&#775; = &rho;<sub>a</sub> A v<sub>a</sub>',
        legend: [
          ['&rho;<sub>a</sub>, A, v<sub>a</sub>', 'air density (~1.2 kg/m³), swept area (m²), and wind velocity (m/s)'],
          ['KE', 'moving air kinetic energy = &frac12;m<sub>a</sub>v<sub>a</sub>&sup2;']
        ]
      },
      {
        id: 'pp-wi-pw',
        subject: 'power-plant',
        topics: ['pp-wind'],
        category: '2d',
        measure: 'other',
        title: 'Theoretical Wind Power Available',
        latex: String.raw`P_w = \frac{1}{2}\rho_a A v_a^3`,
        fallbackHtml: 'P<sub>w</sub> = &frac12; &rho;<sub>a</sub> A v<sub>a</sub>³',
        legend: [
          ['P<sub>w</sub>', 'total kinetic power in the wind stream (Watts with SI units)'],
          ['v<sub>a</sub>³', 'available wind power scales with the CUBE of wind speed']
        ]
      },
      {
        id: 'pp-wi-betz',
        subject: 'power-plant',
        topics: ['pp-wind'],
        category: '2d',
        measure: 'other',
        title: 'Maximum Extractable Wind Power (Betz Limit)',
        latex: String.raw`P_{w,\max} = \frac{1}{2}C_{p\max}\rho_a A v_a^3`,
        fallbackHtml: 'P<sub>w,max</sub> = &frac12; C<sub>p,max</sub> &rho;<sub>a</sub> A v<sub>a</sub>³',
        legend: [
          ['C<sub>p,max</sub>', 'Betz theoretical limit = 16/27 &approx; 0.593 (59.3%)'],
          ['P<sub>w,max</sub>', 'absolute maximum mechanical power any rotor can capture']
        ]
      },
      {
        id: 'pp-wi-rho',
        subject: 'power-plant',
        topics: ['pp-wind'],
        category: '2d',
        measure: 'other',
        title: 'Ambient Air Density (Ideal Gas Law)',
        latex: String.raw`\rho_a = \frac{P}{RT}`,
        fallbackHtml: '&rho;<sub>a</sub> = P / (RT)',
        legend: [
          ['P, T', 'absolute barometric pressure (kPa) and absolute temperature (K)'],
          ['R', 'R<sub>air</sub> = 0.287 kJ/(kg&middot;K) (sea level, 20 &deg;C: &rho; &approx; 1.2 kg/m³)']
        ]
      },
      {
        id: 'pp-wi-pout',
        subject: 'power-plant',
        topics: ['pp-wind'],
        category: '2d',
        measure: 'other',
        title: 'Wind Turbine Electrical Power Output',
        latex: String.raw`P_{\text{out}} = C_p\left(\frac{1}{2}\rho_a A v_a^3\right)\eta_m \eta_g`,
        fallbackHtml: 'P<sub>out</sub> = C<sub>p</sub>(&frac12;&rho;<sub>a</sub>Av<sub>a</sub>³) &eta;<sub>m</sub> &eta;<sub>g</sub>',
        legend: [
          ['C<sub>p</sub>', 'actual rotor power coefficient (always &le; 0.593)'],
          ['&eta;<sub>m</sub>, &eta;<sub>g</sub>', 'drivetrain/gearbox mechanical efficiency and generator efficiency']
        ]
      },

      // ==================== MACHINE FOUNDATION (Page 19, 7 cards) ====================
      {
        id: 'pp-mf-len',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'other',
        title: 'Foundation Length & Upper Width',
        latex: String.raw`L = L_b + 2c`,
        fallbackHtml: 'L = L<sub>b</sub> + 2c',
        legend: [
          ['L<sub>b</sub>, c', 'machine bedplate length and edge clearance on each side'],
          ['Upper width', 'same rule applies: a = w<sub>b</sub> + 2c']
        ]
      },
      {
        id: 'pp-mf-htrap',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'volume',
        title: 'Trapezoidal Foundation Depth',
        latex: String.raw`h = \frac{2V_f}{(a + b)L}`,
        fallbackHtml: 'h = 2V<sub>f</sub> / [(a + b)L]',
        legend: [
          ['a, b, L', 'upper width, lower width, and foundation length (section A = &frac12;(a+b)h)'],
          ['V<sub>f</sub>', 'total concrete volume of foundation (m³)']
        ]
      },
      {
        id: 'pp-mf-hblock',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'volume',
        title: 'Straight-Sided Block Foundation Depth',
        latex: String.raw`h = \frac{V_f}{aL}`,
        fallbackHtml: 'h = V<sub>f</sub> / (aL)',
        legend: [
          ['a = b', 'uniform rectangular foundation block of width a and length L'],
          ['V<sub>f</sub>', 'total foundation volume (m³)']
        ]
      },
      {
        id: 'pp-mf-vf',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'volume',
        title: 'Foundation Concrete Volume',
        latex: String.raw`V_f = \frac{W_f}{\rho}`,
        fallbackHtml: 'V<sub>f</sub> = W<sub>f</sub> / &rho;',
        legend: [
          ['&rho;', 'concrete density 2406 kg/m³ (Class A 1:2:4 per m³: 7.8 sacks, 0.44 sand, 0.88 stone)'],
          ['Rebar', 'steel reinforcement weight W<sub>sb</sub> = (0.5% to 1%) W<sub>f</sub>']
        ]
      },
      {
        id: 'pp-mf-wf',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'other',
        title: 'Empirical Machine Foundation Weight',
        latex: String.raw`W_f = e W_e\sqrt{N}`,
        fallbackHtml: 'W<sub>f</sub> = e W<sub>e</sub> &radic;N',
        legend: [
          ['e, W<sub>e</sub>, N', 'empirical type coefficient, engine weight, and engine speed (rpm)'],
          ['Rule of thumb', 'W<sub>f</sub> = 3 to 5 W<sub>m</sub> when empirical table is not used']
        ]
      },
      {
        id: 'pp-mf-sb',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'other',
        title: 'Required Soil Bearing Capacity',
        latex: String.raw`S_b = FS\left(\frac{W_m + W_f}{bL}\right)`,
        fallbackHtml: 'S<sub>b</sub> = FS (W<sub>m</sub> + W<sub>f</sub>) / (bL)',
        legend: [
          ['FS', 'factor of safety (typical FS = 5)'],
          ['bL', 'lower soil-contact footprint area (lower width b &times; length L)']
        ]
      },
      {
        id: 'pp-mf-bolt',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'other',
        title: 'Minimum Anchor-Bolt Embedment Depth',
        latex: String.raw`h_d \ge 30d`,
        fallbackHtml: 'h<sub>d</sub> &ge; 30 d',
        legend: [
          ['h<sub>d</sub>', 'minimum anchor-bolt depth embedded in concrete foundation'],
          ['d', 'nominal anchor-bolt diameter']
        ]
      },

      // ==================== CHIMNEY (Page 20, 9 cards) ====================
      {
        id: 'pp-ch-rho',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Chimney Air / Flue-Gas Density',
        latex: String.raw`\rho_g = \frac{P}{R_g T_g}`,
        fallbackHtml: '&rho;<sub>g</sub> = P / (R<sub>g</sub> T<sub>g</sub>)',
        legend: [
          ['R<sub>g</sub>, R<sub>a</sub>', 'use 0.287 kJ/(kg&middot;K) for air (and flue gas if R<sub>g</sub> not given)'],
          ['Air density', 'same ideal-gas form: &rho;<sub>a</sub> = P / (R<sub>a</sub> T<sub>a</sub>)']
        ]
      },
      {
        id: 'pp-ch-q',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Flue-Gas Volumetric Flow in Stack',
        latex: String.raw`Q = \frac{m_g R_g T_g}{P} = \frac{\pi}{4}D^2 v`,
        fallbackHtml: 'Q = m<sub>g</sub> R<sub>g</sub> T<sub>g</sub> / P = (&pi;/4) D&sup2; v',
        legend: [
          ['m<sub>g</sub>', 'total flue-gas mass flow m<sub>a</sub> + m<sub>f</sub> (with m<sub>a</sub> = (A/F)m<sub>f</sub>)'],
          ['D, v', 'chimney inside diameter and actual flue-gas velocity']
        ]
      },
      {
        id: 'pp-ch-tga',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Average Chimney Flue-Gas Temperature',
        latex: String.raw`T_{ga} = \frac{T_1 + T_2}{2}`,
        fallbackHtml: 'T<sub>ga</sub> = (T<sub>1</sub> + T<sub>2</sub>) / 2',
        legend: [
          ['T<sub>1</sub>, T<sub>2</sub>', 'flue-gas absolute temperatures at chimney base and top'],
          ['T<sub>ga</sub>', 'mean stack temperature used to compute &rho;<sub>g</sub>']
        ]
      },
      {
        id: 'pp-ch-hw',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Theoretical Chimney Draft (mm H₂O)',
        latex: String.raw`h_w = (\rho_a - \rho_g)H`,
        fallbackHtml: 'h<sub>w</sub> = (&rho;<sub>a</sub> &minus; &rho;<sub>g</sub>) H',
        legend: [
          ['h<sub>w</sub>', 'theoretical draft in mm H<sub>2</sub>O (&rho; in kg/m³, H in m)'],
          ['Height H', 'rearranges to H = h<sub>w</sub> / (&rho;<sub>a</sub> &minus; &rho;<sub>g</sub>)']
        ]
      },
      {
        id: 'pp-ch-hse',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Chimney Stack-Effect Head',
        latex: String.raw`h_{SE} = \frac{h_w}{\gamma_{ga}}`,
        fallbackHtml: 'h<sub>SE</sub> = h<sub>w</sub> / &gamma;<sub>ga</sub>',
        legend: [
          ['h<sub>SE</sub>', 'draft expressed as height of an equivalent column of flue gas (m)'],
          ['&gamma;<sub>ga</sub>', 'average specific weight of flue gas in stack']
        ]
      },
      {
        id: 'pp-ch-ha',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Available Chimney Draft',
        latex: String.raw`h_a = h_w - h_f`,
        fallbackHtml: 'h<sub>a</sub> = h<sub>w</sub> &minus; h<sub>f</sub>',
        legend: [
          ['h<sub>w</sub>, h<sub>f</sub>', 'theoretical static draft and stack friction loss'],
          ['h<sub>a</sub>', 'net available draft pulling air through grate and boiler passes']
        ]
      },
      {
        id: 'pp-ch-vt',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Theoretical Flue-Gas Velocity',
        latex: String.raw`v_t = \sqrt{2g h_{SE}}`,
        fallbackHtml: 'v<sub>t</sub> = &radic;(2g h<sub>SE</sub>)',
        legend: [
          ['v<sub>t</sub>', 'frictionless Torricelli velocity of rising flue gas (m/s)'],
          ['h<sub>SE</sub>', 'stack-effect head in meters of flue gas']
        ]
      },
      {
        id: 'pp-ch-va',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Actual Flue-Gas Velocity',
        latex: String.raw`v_a = C_v v_t`,
        fallbackHtml: 'v<sub>a</sub> = C<sub>v</sub> v<sub>t</sub>',
        legend: [
          ['C<sub>v</sub>', 'velocity coefficient 0.30&ndash;0.50 (use average v<sub>a</sub> = 0.40 v<sub>t</sub> if not given)'],
          ['v<sub>a</sub>', 'actual stack gas velocity used to size chimney diameter D']
        ]
      },
      {
        id: 'pp-ch-hf',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Chimney Stack Friction Loss',
        latex: String.raw`h_f = \frac{Kv^2}{2g}`,
        fallbackHtml: 'h<sub>f</sub> = K v&sup2; / (2g)',
        legend: [
          ['K', 'stack friction coefficient supplied by manufacturer'],
          ['Empirical', 'circular stack approx.: h<sub>f</sub> (kPa) = 0.119 L &rho; Q&sup2; / d<sup>5</sup> (L m, &rho; kg/m³, Q lps, d cm)']
        ]
      },

      // ==================== VARIABLE LOAD (Page 21, 8 cards) ====================
      {
        id: 'pp-vl-al',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Average Load (from Load Curve)',
        latex: String.raw`AL = \frac{\text{kWh}}{\text{hrs}}`,
        fallbackHtml: 'AL = Area under load curve / hrs = kWh / hrs',
        legend: [
          ['kWh', 'total energy = area under load curve or load-duration curve'],
          ['1 year', '8,760 hours (Annual kWh = CF &times; PC &times; 8760)']
        ]
      },
      {
        id: 'pp-vl-lf',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Load Factor (LF)',
        latex: String.raw`LF = \frac{AL}{PL}`,
        fallbackHtml: 'LF = AL / PL',
        legend: [
          ['AL, PL', 'average load and peak (maximum) load over the period'],
          ['Bound', 'always LF &le; 1 (higher LF means steadier, cheaper generation)']
        ]
      },
      {
        id: 'pp-vl-cf',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Plant Capacity Factor (CF)',
        latex: String.raw`CF = \frac{AL}{PC}`,
        fallbackHtml: 'CF = AL / PC',
        legend: [
          ['PC', 'installed rated plant capacity (kW or MW)'],
          ['Annual CF', 'ACF = Annual kWh / (PC &times; 8760); also CF = LF &times; UF']
        ]
      },
      {
        id: 'pp-vl-uf',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Plant Use Factor (UF)',
        latex: String.raw`UF = \frac{\text{Annual kWh}}{PC \cdot n_o}`,
        fallbackHtml: 'UF = Annual kWh / (PC &middot; n<sub>o</sub>)',
        legend: [
          ['n<sub>o</sub>', 'actual hours in operation per year: n<sub>o</sub> = 8760(CF / UF)'],
          ['OF', 'operation factor = actual service duration / total period duration']
        ]
      },
      {
        id: 'pp-vl-rop',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Reserve Over Peak (ROP)',
        latex: String.raw`ROP = PC - PL`,
        fallbackHtml: 'ROP = PC &minus; PL',
        legend: [
          ['PC, PL', 'installed plant capacity and maximum peak load'],
          ['ROP', 'spinning/standby margin available above peak demand']
        ]
      },
      {
        id: 'pp-vl-df',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Demand Factor (DF)',
        latex: String.raw`DF = \frac{kW_{\max}}{kW_{\text{connected}}}`,
        fallbackHtml: 'DF = kW<sub>max</sub> / kW<sub>connected</sub>',
        legend: [
          ['kW<sub>max</sub>', 'maximum simultaneous demand of the installation'],
          ['kW<sub>connected</sub>', 'sum of nameplate ratings of all connected loads (DF &le; 1)']
        ]
      },
      {
        id: 'pp-vl-dif',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Diversity Factor (DiF)',
        latex: String.raw`DiF = \frac{\sum kW_{\max,i}}{kW_{\max,\text{sim}}}`,
        fallbackHtml: 'DiF = &Sigma;kW<sub>max,i</sub> / kW<sub>max,sim</sub>',
        legend: [
          ['Numerator', 'sum of individual consumer maximum demands'],
          ['Bound', 'always DiF &ge; 1 because individual peaks occur at different times']
        ]
      },
      {
        id: 'pp-vl-utf',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Utilization Factor (UTF)',
        latex: String.raw`UTF = \frac{PL}{PC}`,
        fallbackHtml: 'UTF = PL / PC',
        legend: [
          ['PL, PC', 'maximum demand of the system and rated capacity of the system'],
          ['Plant Factor', 'PF = AL / (equipment rating supplying the load)']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-hy-hg': { h_g: 'c1', h_hw: 'c2', h_tw: 'c4' },
      'pp-hy-hnet': { h_net: 'c1', h_g: 'c2', h_f: 'c4' },
      'pp-hy-pw': { P_w: 'c1', Q: 'c2', h_net: 'c4' },
      'pp-hy-pgen': { P_gen: 'c1', e_t: 'c2', e_gen: 'c4' },
      'pp-hy-ns-eng': { N_s: 'c1', N: 'c2', h_net: 'c4' },
      'pp-hy-ns-si': { N_s: 'c1', N: 'c2', h_net: 'c4' },
      'pp-hy-sync': { N: 'c1', f: 'c2', P_o: 'c4' },
      'pp-hy-heff': { h_eff: 'c1', P: 'c2', v: 'c4' },
      'pp-hy-phi': { 'Φ': 'c1', D: 'c2', h_net: 'c4' },
      'pp-hy-eh': { e_h: 'c1', h_w: 'c2', h_net: 'c4' },
      'pp-so-ea': { e_a: 'c1', T_h: 'c2', T_s: 'c4' },
      'pp-so-ee': { e_e: 'c1', T_c: 'c2', T_h: 'c4' },
      'pp-so-eo': { e_o: 'c1', e_a: 'c2', e_e: 'c4' },
      'pp-so-pv-p': { P: 'c1', V: 'c2', I: 'c4' },
      'pp-so-pv-eff': { P_max: 'c1', G: 'c2', A: 'c4' },
      'pp-wi-area': { A: 'c1', D: 'c2' },
      'pp-wi-mdot': { A: 'c1', v_a: 'c2' },
      'pp-wi-pw': { P_w: 'c1', A: 'c2', v_a: 'c4' },
      'pp-wi-betz': { C_pmax: 'c1', v_a: 'c2' },
      'pp-wi-rho': { P: 'c1', R: 'c2', T: 'c4' },
      'pp-wi-pout': { P_out: 'c1', C_p: 'c2', v_a: 'c4' },
      'pp-mf-len': { L: 'c1', L_b: 'c2', c: 'c4' },
      'pp-mf-htrap': { h: 'c1', V_f: 'c2', L: 'c4' },
      'pp-mf-hblock': { h: 'c1', V_f: 'c2', a: 'c4' },
      'pp-mf-vf': { V_f: 'c1', W_f: 'c2' },
      'pp-mf-wf': { W_f: 'c1', W_e: 'c2', N: 'c4' },
      'pp-mf-sb': { S_b: 'c1', FS: 'c2', b: 'c4' },
      'pp-mf-bolt': { h_d: 'c1', d: 'c2' },
      'pp-ch-rho': { P: 'c1', R_g: 'c2', T_g: 'c4' },
      'pp-ch-q': { Q: 'c1', D: 'c2', v: 'c4' },
      'pp-ch-tga': { T_ga: 'c1', T_1: 'c2', T_2: 'c4' },
      'pp-ch-hw': { h_w: 'c1', H: 'c2' },
      'pp-ch-hse': { h_SE: 'c1', h_w: 'c2' },
      'pp-ch-ha': { h_a: 'c1', h_w: 'c2', h_f: 'c4' },
      'pp-ch-vt': { v_t: 'c1', h_SE: 'c2' },
      'pp-ch-va': { v_a: 'c1', C_v: 'c2', v_t: 'c4' },
      'pp-ch-hf': { h_f: 'c1', K: 'c2', v: 'c4' },
      'pp-vl-al': { AL: 'c1' },
      'pp-vl-lf': { LF: 'c1', AL: 'c2', PL: 'c4' },
      'pp-vl-cf': { CF: 'c1', AL: 'c2', PC: 'c4' },
      'pp-vl-uf': { UF: 'c1', PC: 'c2', n_o: 'c4' },
      'pp-vl-rop': { ROP: 'c1', PC: 'c2', PL: 'c4' },
      'pp-vl-df': { DF: 'c1' },
      'pp-vl-dif': { DiF: 'c1' },
      'pp-vl-utf': { UTF: 'c1', PL: 'c2', PC: 'c4' }
    },
    breakdowns: {
      'pp-hy-hg': { latex: String.raw`h_g = h_{\text{headwater}} - h_{\text{tailwater}}`, fallback: 'Total static water elevation difference between intake and tailrace' },
      'pp-hy-hnet': { latex: String.raw`h_{\text{net}} = h_g - h_f = e_p h_g`, fallback: 'Effective head remaining at turbine inlet after penstock friction' },
      'pp-hy-pw': { latex: String.raw`P_w\text{ (kW)} = Q\text{ (m}^3/\text{s)} \cdot \gamma\text{ (kN/m}^3) \cdot h_{\text{net}}\text{ (m)}`, fallback: 'Weight flow rate (Qγ) multiplied by net elevation drop' },
      'pp-hy-pgen': { latex: String.raw`P_{\text{gen}} = P_w \cdot e_t \cdot e_{\text{gen}}`, fallback: 'Hydraulic power chained through turbine and generator efficiencies' },
      'pp-hy-ns-eng': { latex: String.raw`N_s = \frac{N\sqrt{HP}}{h_{\text{net}}^{5/4}}\quad(\text{rpm, HP, ft})`, fallback: 'English specific speed classifies Pelton, Francis, and Kaplan runners' },
      'pp-hy-ns-si': { latex: String.raw`N_s = \frac{0.2623 N\sqrt{\text{kW}}}{h_{\text{net}}^{5/4}}\quad(\text{rpm, kW, m})`, fallback: 'SI input converted directly onto the standard English N_s scale' },
      'pp-hy-sync': { latex: String.raw`N = \frac{120f}{P_o}\quad(f = 60\text{ Hz} \implies N = 7200 / P_o)`, fallback: 'Locks AC generator rpm to grid frequency and pole count' },
      'pp-hy-heff': { latex: String.raw`h_{\text{eff}} = \underbrace{\frac{P}{\gamma}}_{\text{pressure head}} + \underbrace{\frac{v^2}{2g}}_{\text{approach velocity head}}`, fallback: 'Total mechanical head available immediately upstream of Pelton nozzle' },
      'pp-hy-phi': { latex: String.raw`\Phi = \frac{\text{runner rim speed } \pi DN}{\text{spouting jet speed } \sqrt{2g h_{\text{net}}}}`, fallback: 'Optimal Pelton wheel runs at Φ ≈ 0.45–0.48' },
      'pp-hy-eh': { latex: String.raw`e_h = \frac{\text{utilized head } h_w}{\text{net head } h_{\text{net}}}`, fallback: 'Fraction of available net head converted by the impulse runner' },
      'pp-so-ea': { latex: String.raw`e_a = 1 - \left(\frac{T_h}{T_s}\right)^4 \quad(\text{higher } T_h \implies \text{more } T^4\text{ radiation loss})`, fallback: 'Ideal concentrated solar receiver efficiency with radiation loss only' },
      'pp-so-ee': { latex: String.raw`e_e = 1 - \frac{T_c}{T_h} \quad(\text{higher } T_h \implies \text{higher Carnot } e_e)`, fallback: 'Ideal heat-engine efficiency between steam temp Th and condenser Tc' },
      'pp-so-eo': { latex: String.raw`e_o = \left[1 - \left(\frac{T_h}{T_s}\right)^4\right]\left(1 - \frac{T_c}{T_h}\right)`, fallback: 'Product of receiver efficiency and Carnot engine efficiency' },
      'pp-so-pv-p': { latex: String.raw`P\text{ (W)} = V\text{ (V)} \times I\text{ (A)}`, fallback: 'DC electrical power delivered by a solar cell or array' },
      'pp-so-pv-eff': { latex: String.raw`\eta_{pv} = \frac{P_{\max}}{\text{incident solar power } (G \cdot A)}`, fallback: 'Ratio of peak electrical watts to incident sunlight watts' },
      'pp-wi-area': { latex: String.raw`A = \pi R^2 = \frac{\pi}{4}D^2`, fallback: 'Circular cross-section intercepted by the wind turbine blades' },
      'pp-wi-mdot': { latex: String.raw`\dot{m} = \rho_a Q = \rho_a A v_a`, fallback: 'Air mass passing through the rotor plane every second' },
      'pp-wi-pw': { latex: String.raw`P_w = \frac{1}{2}\dot{m}v_a^2 = \frac{1}{2}\rho_a A v_a^3`, fallback: 'Doubling wind speed multiplies available wind power by 8×' },
      'pp-wi-betz': { latex: String.raw`C_{p\max} = \frac{16}{27} \approx 0.593 \implies \text{max 59.3\% capture}`, fallback: 'Betz ceiling: stopping air completely would block flow through the rotor' },
      'pp-wi-rho': { latex: String.raw`\rho_a = \frac{P}{RT}\quad(R = 0.287\text{ kJ/kg}\cdot\text{K})`, fallback: 'Colder, denser air carries more wind power at the same speed' },
      'pp-wi-pout': { latex: String.raw`P_{\text{out}} = C_p P_w \eta_m \eta_g`, fallback: 'Chains rotor Cp, gearbox efficiency, and generator efficiency' },
      'pp-mf-len': { latex: String.raw`L = L_b + 2c,\qquad a = w_b + 2c`, fallback: 'Adds edge clearance c on both sides of the machine bedplate' },
      'pp-mf-htrap': { latex: String.raw`V_f = \frac{1}{2}(a + b)h L \implies h = \frac{2V_f}{(a + b)L}`, fallback: 'Solves depth h from trapezoidal cross-section volume' },
      'pp-mf-hblock': { latex: String.raw`V_f = a L h \implies h = \frac{V_f}{aL}`, fallback: 'Special case of straight vertical foundation walls (a = b)' },
      'pp-mf-vf': { latex: String.raw`V_f = \frac{W_f}{2406\text{ kg/m}^3}`, fallback: 'Converts required foundation weight into concrete volume' },
      'pp-mf-wf': { latex: String.raw`W_f = e W_e \sqrt{N}\quad(N\text{ in rpm})`, fallback: 'Empirical dynamic-vibration mass formula for reciprocating engines' },
      'pp-mf-sb': { latex: String.raw`\frac{W_m + W_f}{bL} \le \frac{S_b}{FS}`, fallback: 'Total load over bottom footprint bL must stay within safe soil bearing' },
      'pp-mf-bolt': { latex: String.raw`h_d \ge 30 d\quad(\text{pull-out resistance in concrete})`, fallback: 'Minimum concrete embedment depth equals 30 anchor-bolt diameters' },
      'pp-ch-rho': { latex: String.raw`\rho_g = \frac{P}{R_g T_g} < \rho_a = \frac{P}{R_a T_a}`, fallback: 'Hot stack flue gas is lighter than cool ambient air, creating buoyancy' },
      'pp-ch-q': { latex: String.raw`Q = \frac{m_g}{\rho_g} = \frac{m_g R_g T_g}{P} = Av`, fallback: 'Sizes stack cross-section area A = Q/v at average stack conditions' },
      'pp-ch-tga': { latex: String.raw`T_{ga} = \frac{T_{\text{base}} + T_{\text{top}}}{2}`, fallback: 'Arithmetic mean of base and top flue-gas temperatures' },
      'pp-ch-hw': { latex: String.raw`h_w\text{ (mm H}_2\text{O)} = (\rho_a - \rho_g)H`, fallback: 'Density difference (kg/m³) times height (m) equals mm H2O directly' },
      'pp-ch-hse': { latex: String.raw`h_{SE} = \frac{h_w}{\gamma_{ga}}\quad(\text{meters of hot flue gas})`, fallback: 'Converts water-gage draft into equivalent flue-gas column height' },
      'pp-ch-ha': { latex: String.raw`h_a = h_w - h_f`, fallback: 'Net draft left after overcoming internal chimney wall friction' },
      'pp-ch-vt': { latex: String.raw`v_t = \sqrt{2g h_{SE}}`, fallback: 'Ideal frictionless buoyancy velocity of rising stack gas' },
      'pp-ch-va': { latex: String.raw`v_a = C_v v_t \approx 0.40\sqrt{2g h_{SE}}`, fallback: 'Actual velocity is 30%–50% of ideal due to stack resistance' },
      'pp-ch-hf': { latex: String.raw`h_f = K\frac{v^2}{2g}`, fallback: 'Friction head loss proportional to stack velocity head' },
      'pp-vl-al': { latex: String.raw`AL = \frac{\text{Total Energy (kWh)}}{\text{Period Hours}}`, fallback: 'Mean power output over the entire time period' },
      'pp-vl-lf': { latex: String.raw`LF = \frac{\text{Average Load } AL}{\text{Peak Load } PL} \le 1`, fallback: 'Measures how flat vs. spiky the demand curve is' },
      'pp-vl-cf': { latex: String.raw`CF = \frac{\text{Average Load } AL}{\text{Plant Capacity } PC} = LF \times UTF`, fallback: 'Fraction of full rated capacity actually generated over the period' },
      'pp-vl-uf': { latex: String.raw`UF = \frac{\text{Annual kWh}}{PC \cdot n_o} \ge CF`, fallback: 'Capacity utilization during the actual hours n_o the plant ran' },
      'pp-vl-rop': { latex: String.raw`ROP = PC - PL`, fallback: 'Unused installed capacity above maximum demand' },
      'pp-vl-df': { latex: String.raw`DF = \frac{kW_{\max}}{kW_{\text{connected}}} \le 1`, fallback: 'Fraction of total connected appliances running simultaneously at peak' },
      'pp-vl-dif': { latex: String.raw`DiF = \frac{\sum kW_{\max,i}}{kW_{\max,\text{sim}}} \ge 1`, fallback: 'Ratio of non-coincident peak sum to coincident system peak' },
      'pp-vl-utf': { latex: String.raw`UTF = \frac{\text{Peak Load } PL}{\text{Plant Capacity } PC} \le 1`, fallback: 'Fraction of installed plant capacity reached at peak load' }
    },
    notes: {
      'pp-hy-hg': { intuition: 'Gross head is the pure elevation drop between headwater and tailrace surfaces.', trap: 'Always subtract tailwater elevation from headwater elevation.' },
      'pp-hy-hnet': { intuition: 'Subtracts penstock pipe friction loss hf from gross head to find effective head at the turbine.', trap: 'Watch Darcy vs. Fanning friction factors: fd = 4 ff.' },
      'pp-hy-pw': { intuition: 'Theoretical water power entering the turbine runner.', trap: 'Use Q in m³/s, γ = 9.81 kN/m³, and h_net in m so Pw comes out directly in kW.' },
      'pp-hy-pgen': { intuition: 'Multiplies hydraulic power Pw by turbine and generator efficiencies to get grid kW.', trap: 'If mechanical or volumetric efficiencies are also given, chain them all in e_o.' },
      'pp-hy-ns-eng': { intuition: 'Classifies hydro turbines: Pelton (low Ns, high head), Francis (mid), Kaplan/propeller (high Ns, low head).', trap: 'Requires English units: HP and h_net in feet.' },
      'pp-hy-ns-si': { intuition: 'Converts SI inputs (kW, m) directly onto the English specific-speed scale via 0.2623.', trap: 'Keep h_net in meters and power in kW.' },
      'pp-hy-sync': { intuition: 'Directly links generator rotational speed to electrical grid frequency (60 Hz in PH).', trap: 'Number of poles Po MUST always be an even integer (2, 4, 6, ...).' },
      'pp-hy-heff': { intuition: 'Total head immediately upstream of the Pelton nozzle before jet expansion.', trap: 'P is gage pressure at the nozzle inlet.' },
      'pp-hy-phi': { intuition: 'Ratio of bucket peripheral velocity to ideal jet velocity (peaks near Φ ≈ 0.45–0.48).', trap: 'Convert speed N from rpm to rev/s (÷ 60) so πDN is in m/s.' },
      'pp-hy-eh': { intuition: 'Measures how much of the net head is actually extracted by the impulse wheel.', trap: 'Distinguish hydraulic efficiency eh from overall turbine efficiency et = eh·em·ev.' },
      'pp-so-ea': { intuition: 'Ideal receiver efficiency when radiation is the only heat loss mechanism.', trap: 'Both Th and Ts MUST be absolute temperatures (K or °R) raised to the 4th power.' },
      'pp-so-ee': { intuition: 'Carnot upper limit for the thermal power cycle driven by the solar receiver.', trap: 'Both Tc and Th MUST be absolute temperatures (K or °R).' },
      'pp-so-eo': { intuition: 'Raising Th boosts Carnot ee but hurts T^4 absorber ea, creating an optimal receiver temperature.', trap: 'Multiply decimal efficiencies ea and ee, then × 100% for percent.' },
      'pp-so-pv-p': { intuition: 'Direct DC electrical output of a solar panel before DC-to-AC inversion.', trap: 'Panel rated power P_max is measured at peak-power point (V_mp × I_mp).' },
      'pp-so-pv-eff': { intuition: 'Typical commercial silicon PV panels achieve 18%–23% efficiency under standard 1000 W/m² irradiance.', trap: 'Keep G in W/m² and A in m² so G·A is in Watts.' },
      'pp-wi-area': { intuition: 'Doubling blade diameter quadruples swept area and quadruples captured wind power.', trap: 'D is rotor diameter (twice blade length R).' },
      'pp-wi-mdot': { intuition: 'Mass of air streaming through the rotor disk per second.', trap: 'Use consistent SI units (kg/m³, m², m/s) for kg/s.' },
      'pp-wi-pw': { intuition: 'Total kinetic energy flux in the undisturbed wind; scales with velocity CUBED.', trap: 'Returns Watts in SI (divide by 1000 for kW).' },
      'pp-wi-betz': { intuition: 'Albert Betz proved no wind turbine can capture more than 16/27 (59.3%) of wind kinetic power.', trap: 'Real turbines achieve Cp ≈ 0.35–0.48, always below 0.593.' },
      'pp-wi-rho': { intuition: 'High-altitude or hot-climate sites have lower air density and proportionally lower wind output.', trap: 'Use P in kPa with R = 0.287 kJ/(kg·K) and T in K for kg/m³.' },
      'pp-wi-pout': { intuition: 'Actual electrical power delivered to the grid after aerodynamic, gearbox, and generator losses.', trap: 'Do not double-apply Betz Cp_max if actual rotor Cp is already given.' },
      'pp-mf-len': { intuition: 'Adds clearance c on both ends of the bedplate (L = Lb + 2c, a = wb + 2c).', trap: 'Remember to multiply clearance c by 2 (both sides).' },
      'pp-mf-htrap': { intuition: 'Sloping foundation sides outward widens bottom width b to spread load over weak soil.', trap: 'Do not forget the factor of 2 in the numerator (from trapezoidal area ½(a+b)h).' },
      'pp-mf-hblock': { intuition: 'Simplifies depth calculation when foundation walls are vertical (a = b).', trap: 'Keep Vf in m³ and a, L in m.' },
      'pp-mf-vf': { intuition: 'Concrete density is 2406 kg/m³; Class A (1:2:4) needs 7.8 sacks cement, 0.44 m³ sand, 0.88 m³ stone per m³.', trap: 'Steel reinforcement rebar weight is 0.5%–1% of foundation weight Wf.' },
      'pp-mf-wf': { intuition: 'Heavier foundations absorb reciprocating engine unbalanced inertia forces.', trap: 'Enter speed N in rpm and use the table coefficient e for the cylinder arrangement.' },
      'pp-mf-sb': { intuition: 'Ensures combined machine + concrete weight does not exceed safe soil bearing capacity.', trap: 'Always use the LOWER width b (bottom footprint bL), not upper width a; typical FS = 5.' },
      'pp-mf-bolt': { intuition: 'Ensures anchor bolts develop full tensile strength without pulling out of concrete.', trap: 'Keep hd and bolt diameter d in identical length units.' },
      'pp-ch-rho': { intuition: 'Hot stack gas has much lower density than outside air, driving natural buoyancy draft.', trap: 'Use absolute temperature Tg (K) and barometric pressure P (kPa) with Rg = 0.287.' },
      'pp-ch-q': { intuition: 'Converts flue-gas mass flow mg = ma + mf into volumetric flow at average stack conditions.', trap: 'Use average stack temperature Tga for Tg when sizing chimney diameter D.' },
      'pp-ch-tga': { intuition: 'Flue gas cools slightly as it rises from chimney base T1 to exit T2.', trap: 'Convert T1 and T2 to Kelvin before plugging into density/volume formulas.' },
      'pp-ch-hw': { intuition: 'Taller stacks and hotter flue gas increase natural draft pressure.', trap: 'With ρ in kg/m³ and H in m, result is numerically mm H2O (× 9.81 for Pa).' },
      'pp-ch-hse': { intuition: 'Expresses draft as an equivalent vertical head of hot flue gas for velocity calculation.', trap: 'Match units: if hw is in Pa (N/m²) and γ_ga in N/m³, h_SE comes out in meters.' },
      'pp-ch-ha': { intuition: 'Net draft available to pull combustion air through the furnace after stack friction.', trap: 'Both hw and hf must be in identical pressure/head units.' },
      'pp-ch-vt': { intuition: 'Frictionless buoyancy velocity from stack-effect head h_SE.', trap: 'Use h_SE in meters of flue gas, NOT hw in mm H2O!' },
      'pp-ch-va': { intuition: 'Wall friction and bends cut actual flue-gas velocity to 30%–50% of theoretical.', trap: 'Use default Cv = 0.40 whenever Cv is not specified.' },
      'pp-ch-hf': { intuition: 'Head loss inside the chimney shaft; use empirical 0.119 L ρ Q² / d⁵ when K is not given.', trap: 'Empirical formula units are strict: L (m), ρ (kg/m³), Q (lps), d (cm) -> hf (kPa).' },
      'pp-vl-al': { intuition: 'Area under chronological load curve equals area under sorted load-duration curve (total kWh).', trap: 'Use 8760 hours for a full year (720 h for a 30-day month, 24 h for a day).' },
      'pp-vl-lf': { intuition: 'High load factor spreads fixed capital costs over more kWh, lowering cost per kWh.', trap: 'Always LF ≤ 1 (average load can never exceed peak load).' },
      'pp-vl-cf': { intuition: 'Measures how heavily the installed plant capacity is utilized over the full period.', trap: 'Capacity factor is always ≤ load factor because PC ≥ PL.' },
      'pp-vl-uf': { intuition: 'Divides generated energy only by actual running hours n_o rather than all 8760 hours.', trap: 'Use n_o = 8760(CF / UF) to find operating hours per year.' },
      'pp-vl-rop': { intuition: 'Spare generating capacity available to handle sudden load spikes or unit outages.', trap: 'ROP = PC − PL (plant capacity minus peak load, NOT minus average load).' },
      'pp-vl-df': { intuition: 'Almost never 100% because all connected lights, motors, and outlets rarely run at once.', trap: 'Always DF ≤ 1.' },
      'pp-vl-dif': { intuition: 'Higher diversity factor allows utilities to install less total capacity than the sum of individual peaks.', trap: 'Always DiF ≥ 1—never invert it below 1.' },
      'pp-vl-utf': { intuition: 'Shows how close peak system demand comes to installed plant capacity.', trap: 'Notice CF = LF × UTF.' }
    },
    examples: {
      'pp-hy-hg': { prompt: 'Headwater is at 145 m and tailrace is at 25 m elevation. Find gross head hg.', given: [['h_hw', '145 m'], ['h_tw', '25 m']], steps: [String.raw`h_g = 145 - 25 = 120\text{ m}`], results: [{ label: 'Gross head hg', text: '120 m' }] },
      'pp-hy-hnet': { prompt: 'Gross head is 120 m and penstock friction loss is 8 m. Find net head and penstock eff.', given: [['hg', '120 m'], ['hf', '8 m']], steps: [String.raw`h_{\text{net}} = 120 - 8 = 112\text{ m},\qquad e_p = \frac{112}{120} = 93.3\%`], results: [{ label: 'h_net / ep', text: '112 m / 93.3%' }] },
      'pp-hy-pw': { prompt: 'Hydro penstock delivers Q = 10 m³/s at h_net = 100 m. Find hydraulic power Pw.', given: [['Q', '10 m³/s'], ['γ', '9.81 kN/m³'], ['h_net', '100 m']], steps: [String.raw`P_w = 10(9.81)(100) = 9,810\text{ kW}`], results: [{ label: 'Pw', text: '9.81 MW' }] },
      'pp-hy-pgen': { prompt: 'Same hydro plant (Pw = 9810 kW) has et = 88% and egen = 95%. Find P_gen.', given: [['Pw', '9810 kW'], ['et, egen', '0.88, 0.95']], steps: [String.raw`P_{\text{gen}} = 9810(0.88)(0.95) = 8,201\text{ kW}`], results: [{ label: 'P_gen', text: '8.20 MW' }] },
      'pp-hy-ns-eng': { prompt: 'Turbine develops 10,000 HP at 300 rpm under h_net = 100 ft. Find English N_s.', given: [['N', '300 rpm'], ['√HP', '100'], ['100^1.25', '316.2']], steps: [String.raw`N_s = \frac{300\sqrt{10,000}}{100^{5/4}} = \frac{30,000}{316.2} = 94.9\text{ (Francis)}`], results: [{ label: 'N_s (Eng)', text: '94.9' }] },
      'pp-hy-ns-si': { prompt: 'Turbine develops 4000 kW at 400 rpm under h_net = 81 m. Find SI N_s.', given: [['N', '400'], ['√kW', '63.25'], ['81^1.25', '243']], steps: [String.raw`N_s = \frac{0.2623(400)(63.25)}{243} = 27.3\text{ (Francis)}`], results: [{ label: 'N_s (SI)', text: '27.3' }] },
      'pp-hy-sync': { prompt: 'A 60 Hz hydro generator has 24 poles. Find its synchronous speed N.', given: [['f', '60 Hz'], ['Po', '24 poles']], steps: [String.raw`N = \frac{120(60)}{24} = 300\text{ rpm}`], results: [{ label: 'Speed N', text: '300 rpm' }] },
      'pp-hy-heff': { prompt: 'Nozzle inlet reads P = 981 kPa gage with approach velocity v = 4 m/s. Find h_eff.', given: [['P/γ', '100 m'], ['v²/2g', '0.82 m']], steps: [String.raw`h_{\text{eff}} = \frac{981}{9.81} + \frac{4^2}{2(9.81)} = 100.82\text{ m}`], results: [{ label: 'h_eff', text: '100.8 m' }] },
      'pp-hy-phi': { prompt: 'Pelton wheel (D = 1.5 m) runs at 6 rev/s under h_net = 100 m. Find Φ.', given: [['πDN', '28.27 m/s'], ['√(2gh)', '44.29 m/s']], steps: [String.raw`\Phi = \frac{\pi(1.5)(6)}{\sqrt{2(9.81)(100)}} = 0.638`], results: [{ label: 'Φ', text: '0.638' }] },
      'pp-hy-eh': { prompt: 'Impulse turbine utilizes hw = 88 m out of h_net = 100 m. Find hydraulic eff. e_h.', given: [['hw', '88 m'], ['h_net', '100 m']], steps: [String.raw`e_h = \frac{88}{100} = 88\%`], results: [{ label: 'e_h', text: '88%' }] },
      'pp-so-ea': { prompt: 'Ideal CSP receiver has Ts = 2000 K and Th = 1000 K. Find absorber efficiency e_a.', given: [['Th/Ts', '0.5']], steps: [String.raw`e_a = 1 - (0.5)^4 = 1 - 0.0625 = 93.75\%`], results: [{ label: 'e_a', text: '93.75%' }] },
      'pp-so-ee': { prompt: 'Solar heat engine operates between Th = 1000 K and Tc = 300 K. Find Carnot e_e.', given: [['Tc/Th', '0.30']], steps: [String.raw`e_e = 1 - \frac{300}{1000} = 70.0\%`], results: [{ label: 'e_e', text: '70.0%' }] },
      'pp-so-eo': { prompt: 'Solar plant has receiver e_a = 93.75% and engine e_e = 70%. Find overall e_o.', given: [['ea', '0.9375'], ['ee', '0.70']], steps: [String.raw`e_o = 0.9375 \times 0.70 = 65.63\%`], results: [{ label: 'e_o', text: '65.63%' }] },
      'pp-so-pv-p': { prompt: 'PV module operates at V = 40 V and I = 10 A. Find DC power output P.', given: [['V', '40 V'], ['I', '10 A']], steps: [String.raw`P = 40(10) = 400\text{ W}`], results: [{ label: 'Power P', text: '400 W' }] },
      'pp-so-pv-eff': { prompt: 'A 2 m² PV panel delivers 400 W under G = 1000 W/m². Find panel efficiency η_pv.', given: [['P_max', '400 W'], ['G·A', '2000 W']], steps: [String.raw`\eta_{pv} = \frac{400}{1000(2)} = 20.0\%`], results: [{ label: 'η_pv', text: '20.0%' }] },
      'pp-wi-area': { prompt: 'Wind turbine has rotor diameter D = 40 m. Find swept area A.', given: [['D', '40 m']], steps: [String.raw`A = \frac{\pi}{4}(40^2) = 1,256.6\text{ m}^2`], results: [{ label: 'Area A', text: '1,257 m²' }] },
      'pp-wi-mdot': { prompt: 'Air (ρ = 1.2 kg/m³) flows at 10 m/s through A = 1256.6 m². Find mass flow ṁ.', given: [['ρa', '1.2'], ['A', '1256.6'], ['va', '10']], steps: [String.raw`\dot{m} = 1.2(1256.6)(10) = 15,080\text{ kg/s}`], results: [{ label: 'Mass flow ṁ', text: '15,080 kg/s' }] },
      'pp-wi-pw': { prompt: 'Wind at 10 m/s (ρ = 1.2) hits A = 1256.6 m². Find theoretical wind power Pw.', given: [['ρa A', '1508'], ['va³', '1000']], steps: [String.raw`P_w = \frac{1}{2}(1.2)(1256.6)(10^3) = 754\text{ kW}`], results: [{ label: 'Pw', text: '754 kW' }] },
      'pp-wi-betz': { prompt: 'Find Betz maximum extractable power for Pw = 754 kW.', given: [['Pw', '754 kW'], ['Cp,max', '0.593']], steps: [String.raw`P_{w,\max} = 0.593(754) = 447.1\text{ kW}`], results: [{ label: 'Betz Max', text: '447.1 kW' }] },
      'pp-wi-rho': { prompt: 'Find ambient air density at P = 100 kPa and T = 293 K (20 °C).', given: [['P', '100 kPa'], ['R', '0.287'], ['T', '293 K']], steps: [String.raw`\rho_a = \frac{100}{0.287(293)} = 1.189\text{ kg/m}^3`], results: [{ label: 'ρa', text: '1.189 kg/m³' }] },
      'pp-wi-pout': { prompt: 'Wind turbine (Pw = 500 kW) has Cp = 0.40, ηm = 0.90, ηg = 0.92. Find P_out.', given: [['Cp Pw', '200 kW'], ['ηm, ηg', '0.90, 0.92']], steps: [String.raw`P_{\text{out}} = 0.40(500)(0.90)(0.92) = 165.6\text{ kW}`], results: [{ label: 'P_out', text: '165.6 kW' }] },
      'pp-mf-len': { prompt: 'Engine bedplate is Lb = 4.2 m long with c = 0.4 m clearance per side. Find L.', given: [['Lb', '4.2 m'], ['c', '0.4 m']], steps: [String.raw`L = 4.2 + 2(0.4) = 5.0\text{ m}`], results: [{ label: 'Length L', text: '5.0 m' }] },
      'pp-mf-htrap': { prompt: 'Foundation has Vf = 24 m³, L = 6 m, a = 2 m, b = 3 m. Find depth h.', given: [['2 Vf', '48'], ['(a+b)L', '30']], steps: [String.raw`h = \frac{2(24)}{(2 + 3)(6)} = 1.6\text{ m}`], results: [{ label: 'Depth h', text: '1.6 m' }] },
      'pp-mf-hblock': { prompt: 'Straight block foundation has Vf = 24 m³, a = 2 m, L = 6 m. Find depth h.', given: [['Vf', '24 m³'], ['aL', '12 m²']], steps: [String.raw`h = \frac{24}{2(6)} = 2.0\text{ m}`], results: [{ label: 'Depth h', text: '2.0 m' }] },
      'pp-mf-vf': { prompt: 'Foundation weight is Wf = 24,060 kg (concrete ρ = 2406 kg/m³). Find volume Vf.', given: [['Wf', '24,060 kg'], ['ρ', '2406']], steps: [String.raw`V_f = \frac{24,060}{2406} = 10.0\text{ m}^3`], results: [{ label: 'Volume Vf', text: '10.0 m³' }] },
      'pp-mf-wf': { prompt: 'Vertical 4-cyl engine (e = 0.11, We = 8000 kg) runs at N = 900 rpm. Find Wf.', given: [['e', '0.11'], ['We', '8000 kg'], ['√N', '30']], steps: [String.raw`W_f = 0.11(8000)\sqrt{900} = 26,400\text{ kg}`], results: [{ label: 'Weight Wf', text: '26,400 kg' }] },
      'pp-mf-sb': { prompt: 'Machine (5000 kg) on 20,000 kg foundation (b = 2.5 m, L = 5 m, FS = 5). Find Sb.', given: [['Wm + Wf', '25,000 kg'], ['bL', '12.5 m²'], ['FS', '5']], steps: [String.raw`S_b = 5\left(\frac{25,000}{12.5}\right) = 10,000\text{ kg/m}^2`], results: [{ label: 'Required Sb', text: '10,000 kg/m²' }] },
      'pp-mf-bolt': { prompt: 'Anchor bolts have nominal diameter d = 25 mm. Find minimum embedment depth hd.', given: [['d', '25 mm']], steps: [String.raw`h_d \ge 30(25) = 750\text{ mm} = 0.75\text{ m}`], results: [{ label: 'Min hd', text: '750 mm' }] },
      'pp-ch-rho': { prompt: 'Flue gas at P = 101.3 kPa and Tg = 550 K (Rg = 0.287). Find density ρg.', given: [['P', '101.3 kPa'], ['Rg Tg', '157.85']], steps: [String.raw`\rho_g = \frac{101.3}{0.287(550)} = 0.642\text{ kg/m}^3`], results: [{ label: 'ρg', text: '0.642 kg/m³' }] },
      'pp-ch-q': { prompt: 'Flue gas (mg = 10 kg/s) has density ρg = 0.642 kg/m³ in stack. Find Q.', given: [['mg', '10 kg/s'], ['ρg', '0.642']], steps: [String.raw`Q = \frac{10}{0.642} = 15.58\text{ m}^3/\text{s}`], results: [{ label: 'Flow Q', text: '15.58 m³/s' }] },
      'pp-ch-tga': { prompt: 'Flue gas enters chimney base at 600 K and exits top at 500 K. Find Tga.', given: [['T1', '600 K'], ['T2', '500 K']], steps: [String.raw`T_{ga} = \frac{600 + 500}{2} = 550\text{ K}`], results: [{ label: 'Tga', text: '550 K' }] },
      'pp-ch-hw': { prompt: 'Outside air is ρa = 1.18, flue gas is ρg = 0.68 kg/m³ in a 40 m stack. Find hw.', given: [['ρa − ρg', '0.50'], ['H', '40 m']], steps: [String.raw`h_w = (1.18 - 0.68)(40) = 20\text{ mm H}_2\text{O}`], results: [{ label: 'Draft hw', text: '20 mm H₂O' }] },
      'pp-ch-hse': { prompt: 'Draft is hw = 20 mm H2O (196.2 Pa) with flue-gas γ_ga = 6.54 N/m³. Find h_SE.', given: [['hw', '196.2 Pa'], ['γ_ga', '6.54 N/m³']], steps: [String.raw`h_{SE} = \frac{196.2}{6.54} = 30.0\text{ m of flue gas}`], results: [{ label: 'h_SE', text: '30.0 m gas' }] },
      'pp-ch-ha': { prompt: 'Chimney produces theoretical draft hw = 20 mm H2O with stack friction hf = 4 mm H2O. Find ha.', given: [['hw', '20'], ['hf', '4']], steps: [String.raw`h_a = 20 - 4 = 16\text{ mm H}_2\text{O}`], results: [{ label: 'Available ha', text: '16 mm H₂O' }] },
      'pp-ch-vt': { prompt: 'Chimney stack-effect head is h_SE = 30 m. Find theoretical flue-gas velocity vt.', given: [['h_SE', '30 m']], steps: [String.raw`v_t = \sqrt{2(9.81)(30)} = 24.26\text{ m/s}`], results: [{ label: 'v_t', text: '24.26 m/s' }] },
      'pp-ch-va': { prompt: 'Theoretical velocity is vt = 24.26 m/s (Cv not given → use 0.40). Find actual va.', given: [['vt', '24.26 m/s'], ['Cv', '0.40']], steps: [String.raw`v_a = 0.40(24.26) = 9.70\text{ m/s}`], results: [{ label: 'Actual va', text: '9.70 m/s' }] },
      'pp-ch-hf': { prompt: 'Stack has friction coeff. K = 2.5 with gas velocity v = 10 m/s. Find head loss hf.', given: [['K', '2.5'], ['v', '10 m/s']], steps: [String.raw`h_f = \frac{2.5(10^2)}{2(9.81)} = 12.74\text{ m gas}`], results: [{ label: 'hf', text: '12.74 m gas' }] },
      'pp-vl-al': { prompt: 'Power plant generates 1,440,000 kWh over 24 hours. Find average load AL.', given: [['kWh', '1,440,000'], ['hrs', '24']], steps: [String.raw`AL = \frac{1,440,000}{24} = 60,000\text{ kW} = 60\text{ MW}`], results: [{ label: 'AL', text: '60 MW' }] },
      'pp-vl-lf': { prompt: 'Plant has average load 60 MW and peak load 80 MW. Find Load Factor LF.', given: [['AL', '60 MW'], ['PL', '80 MW']], steps: [String.raw`LF = \frac{60}{80} = 75\%`], results: [{ label: 'LF', text: '75%' }] },
      'pp-vl-cf': { prompt: 'A 100 MW plant averages 60 MW output. Find Capacity Factor CF.', given: [['AL', '60 MW'], ['PC', '100 MW']], steps: [String.raw`CF = \frac{60}{100} = 60\%`], results: [{ label: 'CF', text: '60%' }] },
      'pp-vl-uf': { prompt: 'A 100 MW plant generates 525,600 MWh while running n_o = 7300 h/yr. Find UF.', given: [['MWh', '525,600'], ['PC · no', '730,000']], steps: [String.raw`UF = \frac{525,600}{100(7300)} = 72\%`], results: [{ label: 'UF', text: '72%' }] },
      'pp-vl-rop': { prompt: 'A 100 MW plant experiences a peak load of 80 MW. Find Reserve Over Peak.', given: [['PC', '100 MW'], ['PL', '80 MW']], steps: [String.raw`ROP = 100 - 80 = 20\text{ MW}`], results: [{ label: 'ROP', text: '20 MW' }] },
      'pp-vl-df': { prompt: 'Building has 200 kW connected load and 140 kW max demand. Find Demand Factor.', given: [['kW_max', '140'], ['kW_conn', '200']], steps: [String.raw`DF = \frac{140}{200} = 70\%`], results: [{ label: 'DF', text: '70%' }] },
      'pp-vl-dif': { prompt: 'Three feeders peak at 40, 35, and 25 kW; simultaneous peak is 80 kW. Find DiF.', given: [['Sum', '100 kW'], ['Sim. peak', '80 kW']], steps: [String.raw`DiF = \frac{40 + 35 + 25}{80} = 1.25`], results: [{ label: 'DiF', text: '1.25' }] },
      'pp-vl-utf': { prompt: 'A 100 MW plant reaches a peak demand of 80 MW. Find Utilization Factor.', given: [['PL', '80 MW'], ['PC', '100 MW']], steps: [String.raw`UTF = \frac{80}{100} = 80\%`], results: [{ label: 'UTF', text: '80%' }] }
    },
    drills: {
      'pp-hy-hg': { prompt: String.raw`h_g = h_{hw} - \boxed{?}`, answer: String.raw`h_{tw}`, distractors: [String.raw`h_f`, String.raw`h_{\text{net}}`, String.raw`h_w`] },
      'pp-hy-hnet': { prompt: String.raw`h_{\text{net}} = h_g - \boxed{?}`, answer: String.raw`h_f`, distractors: [String.raw`h_{tw}`, String.raw`h_{hw}`, String.raw`h_w`] },
      'pp-hy-pw': { prompt: String.raw`P_w = Q\gamma\,\boxed{?}`, answer: String.raw`h_{\text{net}}`, distractors: [String.raw`h_g`, String.raw`h_f`, String.raw`v^2/2g`] },
      'pp-hy-pgen': { prompt: String.raw`P_{\text{gen}} = Q\gamma h_{\text{net}}(\boxed{?})`, answer: String.raw`e_t e_{\text{gen}}`, distractors: [String.raw`e_p`, String.raw`e_t / e_{\text{gen}}`, String.raw`1`] },
      'pp-hy-ns-eng': { prompt: String.raw`N_s = \frac{N\sqrt{HP}}{h_{\text{net}}^{\boxed{?}}}`, answer: String.raw`5/4`, distractors: [String.raw`3/4`, String.raw`1/2`, String.raw`3/2`] },
      'pp-hy-ns-si': { prompt: String.raw`N_s = \frac{\boxed{?}\,N\sqrt{\text{kW}}}{h_{\text{net}}^{5/4}}`, answer: String.raw`0.2623`, distractors: [String.raw`1.341`, String.raw`9.81`, String.raw`0.746`] },
      'pp-hy-sync': { prompt: String.raw`N = \frac{\boxed{?}\,f}{P_o}`, answer: String.raw`120`, distractors: [String.raw`60`, String.raw`3600`, String.raw`240`] },
      'pp-hy-heff': { prompt: String.raw`h_{\text{eff}} = \frac{P}{\gamma} + \boxed{?}`, answer: String.raw`\frac{v^2}{2g}`, distractors: [String.raw`h_f`, String.raw`z`, String.raw`\frac{v^2}{g}`] },
      'pp-hy-phi': { prompt: String.raw`\Phi = \frac{\pi DN}{\boxed{?}}`, answer: String.raw`\sqrt{2g h_{\text{net}}}`, distractors: [String.raw`2g h_{\text{net}}`, String.raw`\sqrt{g h_{\text{net}}}`, String.raw`Q/A`] },
      'pp-hy-eh': { prompt: String.raw`e_h = \frac{\boxed{?}}{h_{\text{net}}}`, answer: String.raw`h_w`, distractors: [String.raw`h_g`, String.raw`h_f`, String.raw`h_{tw}`] },
      'pp-so-ea': { prompt: String.raw`e_a = 1 - \left(\frac{T_h}{T_s}\right)^{\boxed{?}}`, answer: String.raw`4`, distractors: [String.raw`1`, String.raw`2`, String.raw`3`] },
      'pp-so-ee': { prompt: String.raw`e_e = 1 - \frac{\boxed{?}}{T_h}`, answer: String.raw`T_c`, distractors: [String.raw`T_s`, String.raw`T_h`, String.raw`1`] },
      'pp-so-eo': { prompt: String.raw`e_o = \boxed{?}`, answer: String.raw`e_a \times e_e`, distractors: [String.raw`e_a + e_e`, String.raw`e_a / e_e`, String.raw`1 - e_a e_e`] },
      'pp-so-pv-p': { prompt: String.raw`P = \boxed{?}`, answer: String.raw`VI`, distractors: [String.raw`V/I`, String.raw`GA`, String.raw`I/V`] },
      'pp-so-pv-eff': { prompt: String.raw`\eta_{pv} = \frac{P_{\max}}{\boxed{?}}`, answer: String.raw`GA`, distractors: [String.raw`VI`, String.raw`G/A`, String.raw`\sigma T^4 A`] },
      'pp-wi-area': { prompt: String.raw`A = \frac{\pi}{\boxed{?}}D^2`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`1`, String.raw`8`] },
      'pp-wi-mdot': { prompt: String.raw`\dot{m} = \rho_a A\,\boxed{?}`, answer: String.raw`v_a`, distractors: [String.raw`v_a^2`, String.raw`v_a^3`, String.raw`C_p`] },
      'pp-wi-pw': { prompt: String.raw`P_w = \frac{1}{2}\rho_a A\,\boxed{?}`, answer: String.raw`v_a^3`, distractors: [String.raw`v_a^2`, String.raw`v_a`, String.raw`v_a^4`] },
      'pp-wi-betz': { prompt: String.raw`\text{Betz limit } C_{p\max} = \boxed{?}`, answer: String.raw`0.593`, distractors: [String.raw`0.500`, String.raw`0.750`, String.raw`0.382`] },
      'pp-wi-rho': { prompt: String.raw`\rho_a = \frac{P}{\boxed{?}}`, answer: String.raw`RT`, distractors: [String.raw`gT`, String.raw`C_p T`, String.raw`kT`] },
      'pp-wi-pout': { prompt: String.raw`P_{\text{out}} = C_p\left(\frac{1}{2}\rho_a A v_a^3\right)\boxed{?}`, answer: String.raw`\eta_m \eta_g`, distractors: [String.raw`\eta_m / \eta_g`, String.raw`C_{p\max}`, String.raw`1`] },
      'pp-mf-len': { prompt: String.raw`L = L_b + \boxed{?}`, answer: String.raw`2c`, distractors: [String.raw`c`, String.raw`4c`, String.raw`c/2`] },
      'pp-mf-htrap': { prompt: String.raw`h = \frac{\boxed{?}}{(a + b)L}`, answer: String.raw`2V_f`, distractors: [String.raw`V_f`, String.raw`V_f / 2`, String.raw`W_f`] },
      'pp-mf-hblock': { prompt: String.raw`h = \frac{V_f}{\boxed{?}}`, answer: String.raw`aL`, distractors: [String.raw`2aL`, String.raw`a + L`, String.raw`\rho`] },
      'pp-mf-vf': { prompt: String.raw`\text{Standard concrete density } \rho = \boxed{?}\text{ kg/m}^3`, answer: String.raw`2406`, distractors: [String.raw`1000`, String.raw`7850`, String.raw`1600`] },
      'pp-mf-wf': { prompt: String.raw`W_f = e W_e\,\boxed{?}`, answer: String.raw`\sqrt{N}`, distractors: [String.raw`N`, String.raw`N^2`, String.raw`1/N`] },
      'pp-mf-sb': { prompt: String.raw`S_b = FS\left(\frac{W_m + W_f}{\boxed{?}}\right)`, answer: String.raw`bL`, distractors: [String.raw`aL`, String.raw`V_f`, String.raw`(a+b)L`] },
      'pp-mf-bolt': { prompt: String.raw`h_d \ge \boxed{?}`, answer: String.raw`30d`, distractors: [String.raw`10d`, String.raw`15d`, String.raw`50d`] },
      'pp-ch-rho': { prompt: String.raw`\rho_g = \frac{P}{\boxed{?}}`, answer: String.raw`R_g T_g`, distractors: [String.raw`R_a T_a`, String.raw`g H`, String.raw`Q`] },
      'pp-ch-q': { prompt: String.raw`Q = \frac{m_g R_g T_g}{\boxed{?}}`, answer: String.raw`P`, distractors: [String.raw`H`, String.raw`h_w`, String.raw`v`] },
      'pp-ch-tga': { prompt: String.raw`T_{ga} = \frac{\boxed{?}}{2}`, answer: String.raw`T_1 + T_2`, distractors: [String.raw`T_1 - T_2`, String.raw`T_a + T_g`, String.raw`2T_1`] },
      'pp-ch-hw': { prompt: String.raw`h_w = (\boxed{?})H`, answer: String.raw`\rho_a - \rho_g`, distractors: [String.raw`\rho_g - \rho_a`, String.raw`\rho_a + \rho_g`, String.raw`\rho_a / \rho_g`] },
      'pp-ch-hse': { prompt: String.raw`h_{SE} = \frac{h_w}{\boxed{?}}`, answer: String.raw`\gamma_{ga}`, distractors: [String.raw`\gamma_w`, String.raw`H`, String.raw`2g`] },
      'pp-ch-ha': { prompt: String.raw`h_a = h_w - \boxed{?}`, answer: String.raw`h_f`, distractors: [String.raw`h_{SE}`, String.raw`H`, String.raw`0`] },
      'pp-ch-vt': { prompt: String.raw`v_t = \sqrt{\boxed{?}}`, answer: String.raw`2g h_{SE}`, distractors: [String.raw`2g h_w`, String.raw`g h_{SE}`, String.raw`2g H`] },
      'pp-ch-va': { prompt: String.raw`\text{Default chimney } C_v \text{ when not given:}\quad v_a = \boxed{?}\,v_t`, answer: String.raw`0.40`, distractors: [String.raw`0.80`, String.raw`0.65`, String.raw`0.15`] },
      'pp-ch-hf': { prompt: String.raw`h_f = K\,\boxed{?}`, answer: String.raw`\frac{v^2}{2g}`, distractors: [String.raw`\frac{v}{2g}`, String.raw`2gh`, String.raw`\frac{v^2}{g}`] },
      'pp-vl-al': { prompt: String.raw`\text{Hours in 1 standard year} = \boxed{?}`, answer: String.raw`8760`, distractors: [String.raw`3600`, String.raw`720`, String.raw`8640`] },
      'pp-vl-lf': { prompt: String.raw`LF = \frac{AL}{\boxed{?}}`, answer: String.raw`PL`, distractors: [String.raw`PC`, String.raw`ROP`, String.raw`DF`] },
      'pp-vl-cf': { prompt: String.raw`CF = \frac{AL}{\boxed{?}}`, answer: String.raw`PC`, distractors: [String.raw`PL`, String.raw`ROP`, String.raw`n_o`] },
      'pp-vl-uf': { prompt: String.raw`UF = \frac{\text{Annual kWh}}{PC \cdot \boxed{?}}`, answer: String.raw`n_o`, distractors: [String.raw`8760`, String.raw`LF`, String.raw`PL`] },
      'pp-vl-rop': { prompt: String.raw`ROP = \boxed{?}`, answer: String.raw`PC - PL`, distractors: [String.raw`PL - AL`, String.raw`PC - AL`, String.raw`AL / PC`] },
      'pp-vl-df': { prompt: String.raw`DF = \frac{kW_{\max}}{\boxed{?}}`, answer: String.raw`kW_{\text{connected}}`, distractors: [String.raw`PC`, String.raw`AL`, String.raw`kW_{\max,\text{sim}}`] },
      'pp-vl-dif': { prompt: String.raw`\text{Diversity factor is always:}\quad DiF \;\boxed{?}\; 1`, answer: String.raw`\ge`, distractors: [String.raw`\le`, String.raw`<`, String.raw`= 0 \text{ to }`] },
      'pp-vl-utf': { prompt: String.raw`UTF = \frac{\boxed{?}}{PC}`, answer: String.raw`PL`, distractors: [String.raw`AL`, String.raw`ROP`, String.raw`DF`] }
    },
    diagrams: {
      'pp-hy-hg': (p, h) => h.wrap(
        h.txt(300, 38, 'Hydroelectric Plant Layout & Heads', p.stroke, 15) +
        `<rect x="55" y="95" width="135" height="165" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<polygon points="190,80 232,80 250,260 190,260" fill="${p.ochreSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<line x1="228" y1="210" x2="395" y2="275" stroke="${p.accent}" stroke-width="5"/>` +
        `<rect x="395" y="255" width="66" height="58" rx="6" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
        `<rect x="461" y="268" width="90" height="45" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<line x1="190" y1="95" x2="460" y2="95" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
        `<line x1="340" y1="268" x2="461" y2="268" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
        h.mono(122, 138, 'Headwater h_hw', p.sage, 12) +
        h.mono(315, 224, 'Penstock', p.accent, 12) +
        h.mono(428, 288, 'Turb.', p.accent, 12) +
        h.mono(506, 294, 'Tail h_tw', p.sage, 11.5) +
        h.pill(345, 145, 'h_g = h_hw − h_tw  ·  h_net = h_g − h_f', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-hy-ns-eng': (p, h) => h.wrap(
        h.txt(300, 48, 'Hydro Turbine Selection by Specific Speed N_s', p.stroke, 15) +
        h.box(46, 114, 156, 86, 'Pelton (Impulse)', { sub: 'High head · Low N_s', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(222, 114, 156, 86, 'Francis (Reaction)', { sub: 'Medium head & N_s', border: p.ochre, color: p.ochre }) +
        h.box(398, 114, 156, 86, 'Kaplan / Prop.', { sub: 'Low head · High N_s', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 276, 'Synchronous Speed: N = 120 f / P_o  (P_o = even poles)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-hy-phi': (p, h) => h.wrap(
        h.txt(300, 40, 'Impulse (Pelton) Wheel & Nozzle Jet', p.stroke, 15) +
        `<circle cx="345" cy="185" r="95" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
        `<circle cx="345" cy="185" r="24" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>` +
        `<polygon points="75,260 185,268 185,292 75,300" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        h.arrow(190, 280, 325, 280, 'a', 3.4) +
        h.mono(130, 284, 'Nozzle', p.stroke, 12) +
        h.mono(258, 266, 'Jet v_j = √(2gh_net)', p.accent, 12) +
        h.mono(345, 138, 'Runner D', p.sage, 13) +
        h.pill(300, 344, 'Φ = v_p / v_j = πDN / √(2g h_net)', { fill: p.surface, border: p.accent, color: p.accent })
      ),
      'pp-so-ea': (p, h) => h.wrap(
        h.txt(300, 44, 'Concentrated Solar Power (CSP) Energy Chain', p.stroke, 15) +
        h.box(42, 126, 110, 80, 'Sun +', { sub: 'Heliostats', border: p.ochre, color: p.ochre, fill: p.ochreSoft }) +
        h.arrow(156, 166, 184, 166, 'a', 2.4) +
        h.box(188, 126, 132, 80, 'Receiver', { sub: 'e_a = 1−(Th/Ts)⁴', border: p.accent, color: p.accent }) +
        h.arrow(324, 166, 352, 166, 's', 2.4) +
        h.box(356, 126, 128, 80, 'Heat Engine', { sub: 'e_e = 1 − Tc/Th', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(488, 166, 514, 166, 's', 2.4) +
        h.box(518, 126, 52, 80, 'Grid', { border: p.stroke }) +
        h.pill(300, 280, 'Overall Ideal CSP Efficiency: e_o = e_a × e_e', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-so-pv-p': (p, h) => h.wrap(
        h.txt(300, 46, 'Photovoltaic (PV) Grid-Tied System', p.stroke, 15) +
        h.box(46, 132, 126, 80, 'Solar Panels', { sub: 'P = V·I (DC)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.arrow(176, 172, 208, 172, 'a', 2.4) +
        h.box(212, 132, 122, 80, 'Inverter', { sub: 'DC → AC', border: p.ochre, color: p.ochre }) +
        h.arrow(338, 172, 370, 172, 's', 2.4) +
        h.box(374, 132, 108, 80, 'Transformer', { sub: 'Step-Up', border: p.sage, color: p.sage }) +
        h.arrow(486, 172, 512, 172, 's', 2.4) +
        h.box(516, 132, 52, 80, 'Grid', { border: p.stroke, fill: p.sageSoft }) +
        h.pill(300, 282, 'Panel Efficiency: η_pv = P_max / (G · A)', { fill: p.surface, border: p.stroke })
      ),
      'pp-wi-pw': (p, h) => {
        const sx = v => 105 + v * 90, sy = pw => 330 - pw * 60;
        return h.wrap(
          h.txt(300, 34, 'Cubic Wind Power Growth (P_w ∝ v³) & Betz Ceiling', p.stroke, 14) +
          h.axes(105, 330, 80, 520, 54, 355, 'Wind Speed v_a', 'Power') +
          h.curve(v => [v, 0.048 * v * v * v], 0, 4.4, 55, sx, sy, p.stroke, 2.4) +
          h.curve(v => [v, 0.593 * 0.048 * v * v * v], 0, 4.4, 55, sx, sy, p.accent, 2.8) +
          h.mono(385, 84, 'Theoretical P_w', p.stroke, 12.5, 'end') +
          h.mono(435, 198, 'Betz Limit (59.3%)', p.accent, 12.5, 'end')
        );
      },
      'pp-wi-pout': (p, h) => h.wrap(
        h.txt(300, 44, 'Wind Turbine Swept Area & Drivetrain Chain', p.stroke, 15) +
        `<circle cx="145" cy="185" r="76" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
        `<line x1="145" y1="109" x2="145" y2="261" stroke="${p.stroke}" stroke-width="2.6"/>` +
        `<circle cx="145" cy="185" r="10" fill="${p.accent}"/>` +
        h.mono(145, 286, 'A = (π/4)D²', p.sage, 12.5) +
        h.arrow(226, 185, 260, 185, 'a', 2.4) +
        h.box(264, 138, 122, 92, 'Rotor × C_p', { sub: 'C_p ≤ 0.593', border: p.accent, color: p.accent }) +
        h.arrow(390, 185, 422, 185, 's', 2.4) +
        h.box(426, 138, 132, 92, 'Gear + Gen', { sub: '× η_m · η_g', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 336, 'ρ_a = P/(RT) ≈ 1.2 kg/m³ at sea level, 20 °C', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-mf-htrap': (p, h) => h.wrap(
        h.txt(300, 38, 'Machine Foundation Cross-Section (Trapezoidal Block)', p.stroke, 14.5) +
        `<rect x="215" y="90" width="170" height="58" rx="4" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        h.mono(300, 124, 'Machine (w_b × L_b)', p.stroke, 12.5) +
        `<polygon points="185,148 415,148 470,295 130,295" fill="${p.ochreSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
        `<line x1="238" y1="148" x2="238" y2="255" stroke="${p.stroke}" stroke-width="2.4" stroke-dasharray="5 3"/>` +
        `<line x1="362" y1="148" x2="362" y2="255" stroke="${p.stroke}" stroke-width="2.4" stroke-dasharray="5 3"/>` +
        h.mono(300, 172, 'Upper width a = w_b + 2c', p.accent, 12) +
        h.mono(300, 224, 'h_d ≥ 30d (anchor bolts)', p.stroke, 12) +
        h.mono(300, 320, 'Lower width b  ·  Depth h = 2V_f / [(a+b)L]', p.sage, 12.5)
      ),
      'pp-mf-sb': (p, h) => h.wrap(
        h.txt(300, 44, 'Foundation Soil Bearing & Class A Concrete (1:2:4)', p.stroke, 14.5) +
        h.box(55, 102, 235, 118, 'Soil Bearing Check', { sub: 'S_b = FS (W_m + W_f) / (bL)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(310, 102, 235, 118, 'Class A Mix (per m³)', { sub: '7.8 sacks · 0.44 sand · 0.88 stone', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 276, 'ρ_concrete = 2,406 kg/m³  ·  Rebar W_sb = 0.5%–1% W_f', { fill: p.surface, border: p.stroke, size: 11.5 }) +
        h.mono(300, 320, 'Rule of thumb: W_f = 3 to 5 W_m  ·  Typical FS = 5', p.muted, 12)
      ),
      'pp-ch-rho': (p, h) => h.wrap(
        h.txt(300, 38, 'Chimney Stack Geometry & Gas Temperature', p.stroke, 15) +
        `<polygon points="274,80 326,80 356,315 244,315" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.arrow(300, 290, 300, 102, 'a', 2.8) +
        h.mono(300, 70, 'Top D, T₂', p.accent, 12.5) +
        h.mono(374, 198, 'Avg T_ga = (T₁+T₂)/2', p.accent, 12.5, 'start') +
        h.mono(228, 198, 'Height H', p.sage, 13, 'end') +
        h.mono(374, 300, 'Base T₁, m_g = m_a + m_f', p.stroke, 12, 'start') +
        h.pill(145, 120, 'Outside Air ρ_a', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-ch-hw': (p, h) => h.wrap(
        h.txt(300, 48, 'Three Types of Boiler Draft Systems', p.stroke, 15) +
        h.box(46, 118, 154, 92, 'Natural Draft', { sub: 'Stack effect (ρ_a − ρ_g)H', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(223, 118, 154, 92, 'Forced Draft', { sub: 'Fan before furnace', border: p.ochre, color: p.ochre }) +
        h.box(400, 118, 154, 92, 'Induced Draft', { sub: 'Fan in stack / breech', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 282, 'Available Draft: h_a = h_w − h_f   ·   h_SE = h_w / γ_ga', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-ch-va': (p, h) => h.wrap(
        h.txt(300, 48, 'Chimney Flue-Gas Velocity & Friction Loss', p.stroke, 15) +
        h.box(46, 124, 156, 84, 'Stack Head h_SE', { sub: 'h_w / γ_ga', border: p.sage, color: p.sage }) +
        h.arrow(206, 166, 232, 166, 'k', 2.2) +
        h.box(236, 124, 132, 84, 'Ideal v_t', { sub: '√(2g h_SE)', border: p.ochre, color: p.ochre }) +
        h.arrow(372, 166, 398, 166, 'a', 2.2) +
        h.box(402, 124, 152, 84, 'Actual v_a', { sub: 'C_v v_t (≈ 0.40 v_t)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 280, 'Friction: h_f = Kv²/(2g)  or  0.119 L ρ Q² / d⁵ (kPa)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-vl-al': (p, h) => h.wrap(
        h.txt(300, 38, 'Chronological Load Curve vs. Load-Duration Curve', p.stroke, 14.5) +
        h.axes(60, 285, 50, 275, 85, 300, 't (h)', 'kW') +
        `<polygon points="60,285 60,210 115,210 115,135 180,135 180,175 245,175 245,285" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
        h.mono(165, 326, 'Load Curve (Energy = Area)', p.accent, 11.5) +
        h.axes(330, 285, 320, 545, 85, 300, 'hrs', 'kW') +
        `<polygon points="330,285 330,135 395,135 395,175 460,175 460,210 515,210 515,285" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
        `<line x1="330" y1="115" x2="525" y2="115" stroke="${p.stroke}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
        h.mono(430, 106, 'PC (ROP = PC − PL)', p.stroke, 11.5) +
        h.mono(435, 326, 'Load-Duration (Sorted ↓)', p.sage, 11.5)
      ),
      'pp-vl-dif': (p, h) => h.wrap(
        h.txt(300, 44, 'Variable Load Ratio Bounds', p.stroke, 15) +
        h.box(55, 102, 225, 88, 'Always ≤ 1.0', { sub: 'LF, CF, DF, OF, UTF', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(320, 102, 225, 88, 'Always ≥ 1.0', { sub: 'Diversity Factor (DiF)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 260, 'Annual kWh = CF × PC × 8,760  (1 yr = 8,760 h)', { fill: p.surface, border: p.stroke }) +
        h.mono(300, 308, 'Operating hours: n_o = 8760 (CF / UF)', p.muted, 12.5)
      )
    }
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'pp-hy-hnet': 'pp-hy-hg',
      'pp-hy-pw': 'pp-hy-hg',
      'pp-hy-pgen': 'pp-hy-hg',
      'pp-hy-ns-si': 'pp-hy-ns-eng',
      'pp-hy-sync': 'pp-hy-ns-eng',
      'pp-hy-heff': 'pp-hy-phi',
      'pp-hy-eh': 'pp-hy-phi',
      'pp-so-ee': 'pp-so-ea',
      'pp-so-eo': 'pp-so-ea',
      'pp-so-pv-eff': 'pp-so-pv-p',
      'pp-wi-area': 'pp-wi-pout',
      'pp-wi-mdot': 'pp-wi-pout',
      'pp-wi-betz': 'pp-wi-pw',
      'pp-wi-rho': 'pp-wi-pout',
      'pp-mf-len': 'pp-mf-htrap',
      'pp-mf-hblock': 'pp-mf-htrap',
      'pp-mf-bolt': 'pp-mf-htrap',
      'pp-mf-vf': 'pp-mf-sb',
      'pp-mf-wf': 'pp-mf-sb',
      'pp-ch-q': 'pp-ch-rho',
      'pp-ch-tga': 'pp-ch-rho',
      'pp-ch-hse': 'pp-ch-hw',
      'pp-ch-ha': 'pp-ch-hw',
      'pp-ch-vt': 'pp-ch-va',
      'pp-ch-hf': 'pp-ch-va',
      'pp-vl-lf': 'pp-vl-al',
      'pp-vl-cf': 'pp-vl-al',
      'pp-vl-uf': 'pp-vl-al',
      'pp-vl-rop': 'pp-vl-al',
      'pp-vl-df': 'pp-vl-dif',
      'pp-vl-utf': 'pp-vl-dif'
    });
  }
})();