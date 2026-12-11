// Power & Industrial Plant Engineering (PIPE) — Batch 4 (Pages 16–21)
// Hydroelectric, Solar, Wind, Machine Foundation, Chimney & Variable Load
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== HYDROELECTRIC POWER PLANT (Page 16) ====================
      {
        id: 'pp-hy-heads',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Hydroelectric Heads, Friction Loss & Power Output',
        latex: String.raw`h_g = h_{hw} - h_{tw},\qquad h_{\text{net}} = h_g - h_f,\qquad P_w = Q\gamma h_{\text{net}},\qquad P_{\text{gen}} = Q\gamma h_{\text{net}}(e_t e_{\text{gen}})`,
        fallbackHtml: 'h<sub>g</sub> = h<sub>hw</sub>&minus;h<sub>tw</sub>, h<sub>net</sub> = h<sub>g</sub>&minus;h<sub>f</sub>, P<sub>w</sub> = Q&gamma;h<sub>net</sub>, P<sub>gen</sub> = Q&gamma;h<sub>net</sub>(e<sub>t</sub>e<sub>gen</sub>)',
        legend: [
          ['h<sub>f</sub> (Darcy / Fanning)', 'h<sub>f</sub> = f<sub>d</sub>Lv&sup2;/(2gD) = 2f<sub>f</sub>Lv&sup2;/(gD) with f<sub>d</sub> = 4f<sub>f</sub>; Q = Av'],
          ['Efficiencies', 'penstock e<sub>p</sub> = h<sub>net</sub>/h<sub>g</sub>; turbine e<sub>t</sub> = P<sub>t</sub>/P<sub>w</sub>; gen. e<sub>gen</sub> = P<sub>gen</sub>/P<sub>t</sub>; overall e<sub>o</sub> = &Pi;e<sub>i</sub>'],
          ['Units', '&gamma;<sub>w</sub> = 9.81 kN/m³, Q in m³/s, h<sub>net</sub> in m &rarr; P in kW']
        ]
      },
      {
        id: 'pp-hy-speed',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Hydro Turbine Specific Speed & Synchronous Speed',
        latex: String.raw`N_{s,\text{Eng}} = \frac{N\sqrt{HP}}{h_{\text{net}}^{5/4}},\qquad N_{s,\text{SI}} = \frac{0.2623N\sqrt{\text{kW}}}{h_{\text{net}}^{5/4}},\qquad N = \frac{120f}{P_o}`,
        fallbackHtml: 'N<sub>s,Eng</sub> = N&radic;HP / h<sub>net</sub><sup>5/4</sup>, N<sub>s,SI</sub> = 0.2623 N&radic;kW / h<sub>net</sub><sup>5/4</sup>, N = 120f / P<sub>o</sub>',
        legend: [
          ['N<sub>s</sub> units', 'English: h<sub>net</sub> in ft; SI (converted to Eng scale): h<sub>net</sub> in m; dimensionless: N<sub>rad/s</sub>&radic;kW / (gh<sub>net</sub>)<sup>5/4</sup>'],
          ['N = 120f/P<sub>o</sub>', 'synchronous generator speed (rpm), frequency f (Hz), even number of poles P<sub>o</sub>']
        ]
      },
      {
        id: 'pp-hy-pelton',
        subject: 'power-plant',
        topics: ['pp-hydro'],
        category: '2d',
        measure: 'other',
        title: 'Impulse (Pelton) Turbine Nozzle Head & Peripheral Coeff.',
        latex: String.raw`h_{\text{eff}} = \frac{P}{\gamma} + \frac{v^2}{2g},\qquad \Phi = \frac{v_p}{v_j} = \frac{\pi DN}{\sqrt{2g h_{\text{net}}}},\qquad e_h = \frac{h_w}{h_{\text{net}}}`,
        fallbackHtml: 'h<sub>eff</sub> = P/&gamma; + v&sup2;/2g, &Phi; = v<sub>p</sub>/v<sub>j</sub> = &pi;DN/&radic;(2gh<sub>net</sub>), e<sub>h</sub> = h<sub>w</sub>/h<sub>net</sub>',
        legend: [
          ['h<sub>eff</sub>', 'effective head at nozzle inlet (gage pressure P and approach velocity v)'],
          ['&Phi;', 'peripheral velocity ratio v<sub>p</sub>/v<sub>j</sub> (runner diameter D in m, N in rev/s; optimal &Phi; &approx; 0.45&ndash;0.48)'],
          ['e<sub>h</sub>', 'hydraulic efficiency = utilized head h<sub>w</sub> / net head h<sub>net</sub>']
        ]
      },

      // ==================== SOLAR POWER PLANT (Page 17) ====================
      {
        id: 'pp-so-csp',
        subject: 'power-plant',
        topics: ['pp-solar'],
        category: '2d',
        measure: 'other',
        title: 'Concentrated Solar Power (Thermodynamic Limit)',
        latex: String.raw`e_a = \frac{Q_{\text{abs}} - Q_{\text{lost}}}{Q_{\text{solar}}} = 1 - \left(\frac{T_h}{T_s}\right)^4,\qquad e_e = 1 - \frac{T_c}{T_h},\qquad e_o = e_a \times e_e`,
        fallbackHtml: 'e<sub>a</sub> = 1 &minus; (T<sub>h</sub>/T<sub>s</sub>)<sup>4</sup>, e<sub>e</sub> = 1 &minus; T<sub>c</sub>/T<sub>h</sub>, e<sub>o</sub> = e<sub>a</sub> &times; e<sub>e</sub>',
        legend: [
          ['e<sub>a</sub>', 'absorber/receiver efficiency (radiation loss only in T<sup>4</sup> form; &sigma; = 5.67 &times; 10<sup>&minus;8</sup> W/m²&middot;K⁴)'],
          ['T<sub>s</sub>, T<sub>h</sub>, T<sub>c</sub>', 'receiver, steam-generator, and condenser temperatures (absolute K or &deg;R)'],
          ['e<sub>e</sub>, e<sub>o</sub>', 'Carnot heat-engine efficiency and overall ideal solar plant efficiency']
        ]
      },
      {
        id: 'pp-so-pv',
        subject: 'power-plant',
        topics: ['pp-solar'],
        category: '2d',
        measure: 'other',
        title: 'Photovoltaic (PV) Panel Output & Efficiency',
        latex: String.raw`P = VI,\qquad \eta_{pv} = \frac{P_{\max}}{GA}`,
        fallbackHtml: 'P = VI, &eta;<sub>pv</sub> = P<sub>max</sub> / (GA)',
        legend: [
          ['P, V, I', 'electrical power (W), DC voltage (V), and current (A) before DC&rarr;AC inverter'],
          ['G, A', 'solar irradiance (W/m², standard test = 1000 W/m²) and panel area (m²)']
        ]
      },

      // ==================== WIND POWER PLANT (Page 18) ====================
      {
        id: 'pp-wi-betz',
        subject: 'power-plant',
        topics: ['pp-wind'],
        category: '2d',
        measure: 'other',
        title: 'Wind Power Available & Betz Limit',
        latex: String.raw`A = \frac{\pi}{4}D^2,\qquad \dot{m} = \rho_a A v_a,\qquad P_w = \frac{1}{2}\rho_a A v_a^3,\qquad P_{w,\max} = \frac{1}{2}C_{p\max}\rho_a A v_a^3`,
        fallbackHtml: 'A = (&pi;/4)D&sup2;, m&#775; = &rho;<sub>a</sub>Av<sub>a</sub>, P<sub>w</sub> = &frac12;&rho;<sub>a</sub>Av<sub>a</sub>³, C<sub>p,max</sub> = 0.593',
        legend: [
          ['KE = &frac12;m<sub>a</sub>v<sub>a</sub>&sup2;', 'kinetic energy of moving air mass through rotor swept area A'],
          ['C<sub>p,max</sub>', 'Betz limit = 16/27 &approx; 0.593 (max 59.3% of wind kinetic power can be extracted)'],
          ['v<sub>a</sub>³', 'wind power scales with the CUBE of wind velocity']
        ]
      },
      {
        id: 'pp-wi-output',
        subject: 'power-plant',
        topics: ['pp-wind'],
        category: '2d',
        measure: 'other',
        title: 'Wind Turbine Electrical Output & Air Density',
        latex: String.raw`\rho_a = \frac{P}{RT},\qquad P_{\text{out}} = C_p\left(\frac{1}{2}\rho_a A v_a^3\right)\eta_m \eta_g`,
        fallbackHtml: '&rho;<sub>a</sub> = P/(RT), P<sub>out</sub> = C<sub>p</sub>(&frac12;&rho;<sub>a</sub>Av<sub>a</sub>³)&eta;<sub>m</sub>&eta;<sub>g</sub>',
        legend: [
          ['&rho;<sub>a</sub>', 'air density from ideal gas law (R<sub>air</sub> = 0.287 kJ/kg&middot;K; ~1.2 kg/m³ at sea level, 20 &deg;C)'],
          ['C<sub>p</sub>, &eta;<sub>m</sub>, &eta;<sub>g</sub>', 'rotor power coefficient, mechanical/gearbox efficiency, and generator efficiency']
        ]
      },

      // ==================== MACHINE FOUNDATION (Page 19) ====================
      {
        id: 'pp-mf-dim',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'volume',
        title: 'Machine Foundation Dimensions & Trapezoidal Depth',
        latex: String.raw`L = L_b + 2c,\qquad a = w_b + 2c,\qquad h = \frac{2V_f}{(a + b)L},\qquad h_{\text{block}} = \frac{V_f}{aL}`,
        fallbackHtml: 'L = L<sub>b</sub> + 2c, a = w<sub>b</sub> + 2c, h = 2V<sub>f</sub> / [(a+b)L], h<sub>block</sub> = V<sub>f</sub>/(aL)',
        legend: [
          ['L<sub>b</sub>, w<sub>b</sub>, c', 'bedplate length, bedplate width, and edge clearance on each side'],
          ['a, b, h', 'upper width, lower width, and foundation depth (cross-section area A = &frac12;(a+b)h)']
        ]
      },
      {
        id: 'pp-mf-soil',
        subject: 'power-plant',
        topics: ['pp-foundation'],
        category: '2d',
        measure: 'other',
        title: 'Foundation Weight, Soil Bearing Capacity & Anchor Bolts',
        latex: String.raw`V_f = \frac{W_f}{\rho},\qquad W_f = e W_e\sqrt{N},\qquad S_b = FS\left(\frac{W_m + W_f}{bL}\right),\qquad h_d \ge 30d`,
        fallbackHtml: 'V<sub>f</sub> = W<sub>f</sub>/&rho;, W<sub>f</sub> = eW<sub>e</sub>&radic;N, S<sub>b</sub> = FS(W<sub>m</sub>+W<sub>f</sub>)/(bL), h<sub>d</sub> &ge; 30d',
        legend: [
          ['&rho;<sub>concrete</sub>', '2406 kg/m³; rule of thumb W<sub>f</sub> = 3 to 5 W<sub>m</sub>; rebar W<sub>sb</sub> = (0.5% to 1%) W<sub>f</sub>'],
          ['FS, bL', 'factor of safety (typical FS = 5) and lower bearing footprint area bL'],
          ['Class A (1:2:4)', 'per m³: 7.8 sacks cement, 0.44 m³ sand, 0.88 m³ stone; anchor-bolt depth h<sub>d</sub> &ge; 30d']
        ]
      },

      // ==================== CHIMNEY (Page 20) ====================
      {
        id: 'pp-ch-props',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Chimney Air/Flue-Gas Density & Volume Flow',
        latex: String.raw`\rho_a = \frac{P}{R_a T_a},\qquad \rho_g = \frac{P}{R_g T_g},\qquad Q = \frac{m_g R_g T_g}{P} = \frac{\pi}{4}D^2 v,\qquad T_{ga} = \frac{T_1 + T_2}{2}`,
        fallbackHtml: '&rho;<sub>a</sub> = P/(R<sub>a</sub>T<sub>a</sub>), &rho;<sub>g</sub> = P/(R<sub>g</sub>T<sub>g</sub>), Q = m<sub>g</sub>R<sub>g</sub>T<sub>g</sub>/P = (&pi;/4)D&sup2;v',
        legend: [
          ['R<sub>a</sub>, R<sub>g</sub>', '0.287 kJ/kg&middot;K for air (use 0.287 for flue gas if R<sub>g</sub> not given); P barometric'],
          ['m<sub>g</sub>, T<sub>ga</sub>', 'flue gas mass flow m<sub>a</sub> + m<sub>f</sub>; average gas temp (base T<sub>1</sub> + top T<sub>2</sub>)/2']
        ]
      },
      {
        id: 'pp-ch-draft',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Chimney Theoretical Draft, Height & Stack Effect',
        latex: String.raw`h_w = (\rho_a - \rho_g)H,\qquad H = \frac{h_w}{\rho_a - \rho_g},\qquad h_{SE} = \frac{h_w}{\gamma_{ga}},\qquad h_a = h_w - h_f`,
        fallbackHtml: 'h<sub>w</sub> = (&rho;<sub>a</sub>&minus;&rho;<sub>g</sub>)H, H = h<sub>w</sub>/(&rho;<sub>a</sub>&minus;&rho;<sub>g</sub>), h<sub>SE</sub> = h<sub>w</sub>/&gamma;<sub>ga</sub>, h<sub>a</sub> = h<sub>w</sub>&minus;h<sub>f</sub>',
        legend: [
          ['h<sub>w</sub>', 'theoretical draft in mm H<sub>2</sub>O (&rho; in kg/m³, H in m — since 1 kg/m² = 1 mm H<sub>2</sub>O)'],
          ['h<sub>SE</sub>, h<sub>a</sub>', 'stack-effect head (m of flue gas) and available draft after stack friction h<sub>f</sub>']
        ]
      },
      {
        id: 'pp-ch-vel',
        subject: 'power-plant',
        topics: ['pp-chimney'],
        category: '2d',
        measure: 'other',
        title: 'Flue-Gas Velocity & Stack Friction Loss',
        latex: String.raw`v_t = \sqrt{2g h_{SE}},\qquad v_a = C_v v_t,\qquad h_f = \frac{Kv^2}{2g},\qquad h_f = \frac{0.119L\rho Q^2}{d^5}`,
        fallbackHtml: 'v<sub>t</sub> = &radic;(2gh<sub>SE</sub>), v<sub>a</sub> = C<sub>v</sub>v<sub>t</sub>, h<sub>f</sub> = Kv&sup2;/2g = 0.119L&rho;Q&sup2;/d<sup>5</sup>',
        legend: [
          ['C<sub>v</sub>', 'velocity coefficient 0.30&ndash;0.50 (use average v<sub>a</sub> = 0.40 v<sub>t</sub> if C<sub>v</sub> is not given)'],
          ['Approx. h<sub>f</sub>', '0.119L&rho;Q&sup2;/d<sup>5</sup> gives kPa with L (m), &rho; (kg/m³), Q (lps), d (cm)']
        ]
      },

      // ==================== VARIABLE LOAD (Page 21) ====================
      {
        id: 'pp-vl-factors',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Load Factor, Capacity Factor, Use Factor & Reserve',
        latex: String.raw`AL = \frac{\text{kWh}}{\text{hrs}},\qquad LF = \frac{AL}{PL},\qquad CF = \frac{AL}{PC},\qquad UF = \frac{\text{Annual kWh}}{PC \cdot n_o},\qquad ROP = PC - PL`,
        fallbackHtml: 'AL = kWh/hrs, LF = AL/PL, CF = AL/PC, UF = Annual kWh / (PC &middot; n<sub>o</sub>), ROP = PC &minus; PL',
        legend: [
          ['Annual kWh', 'CF &times; PC &times; 8760 (1 yr = 8760 h); ACF = Annual kWh / (PC &times; 8760)'],
          ['Relations', 'n<sub>o</sub> = 8760(CF / UF); LF &le; 1; reserve over peak ROP = PC &minus; PL']
        ]
      },
      {
        id: 'pp-vl-demand',
        subject: 'power-plant',
        topics: ['pp-var-load'],
        category: '2d',
        measure: 'other',
        title: 'Demand, Diversity, Operation, Utilization & Plant Factors',
        latex: String.raw`DF = \frac{kW_{\max}}{kW_{\text{conn}}},\qquad DiF = \frac{\sum kW_{\max,i}}{kW_{\max,\text{sim}}} \ge 1,\qquad UTF = \frac{PL}{PC},\qquad PF = \frac{AL}{\text{Equip. Rating}}`,
        fallbackHtml: 'DF = kW<sub>max</sub>/kW<sub>conn</sub>, DiF = &Sigma;kW<sub>max,i</sub>/kW<sub>max,sim</sub> &ge; 1, UTF = PL/PC',
        legend: [
          ['DF, DiF', 'demand factor (&le; 1) and diversity factor (&ge; 1 because individual peaks occur at different times)'],
          ['OF', 'operation factor = duration of actual service / total duration of period']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-hy-heads': { h_g: 'c1', h_net: 'c2', P_gen: 'c4' },
      'pp-hy-speed': { N_s: 'c1', N: 'c2', P_o: 'c4' },
      'pp-hy-pelton': { h_eff: 'c1', D: 'c2', e_h: 'c4' },
      'pp-so-csp': { e_a: 'c1', e_e: 'c2', e_o: 'c4' },
      'pp-so-pv': { P: 'c1', G: 'c2', A: 'c4' },
      'pp-wi-betz': { D: 'c1', v_a: 'c2', P_w: 'c4' },
      'pp-wi-output': { P_out: 'c1', C_p: 'c2' },
      'pp-mf-dim': { L: 'c1', a: 'c2', h: 'c4' },
      'pp-mf-soil': { W_f: 'c1', S_b: 'c2', h_d: 'c4' },
      'pp-ch-props': { Q: 'c1', D: 'c2', T_ga: 'c4' },
      'pp-ch-draft': { h_w: 'c1', H: 'c2', h_a: 'c4' },
      'pp-ch-vel': { v_t: 'c1', v_a: 'c2', h_f: 'c4' },
      'pp-vl-factors': { LF: 'c1', CF: 'c2', ROP: 'c4' },
      'pp-vl-demand': { DF: 'c1', DiF: 'c2', UTF: 'c4' }
    },
    breakdowns: {
      'pp-hy-heads': {
        latex: String.raw`P_{\text{gen}} = \underbrace{Q\gamma (h_{hw} - h_{tw} - h_f)}_{P_w\text{ (hydraulic kW)}} \cdot e_t \cdot e_{\text{gen}}`,
        fallback: 'Subtract tailwater and friction head from headwater, multiply by Qγ, then turbine & gen. efficiencies'
      },
      'pp-hy-speed': {
        latex: String.raw`\text{Low } N_s \text{ (high head)} \to \text{Pelton} \quad|\quad \text{Mid } N_s \to \text{Francis} \quad|\quad \text{High } N_s \to \text{Kaplan}`,
        fallback: 'Specific speed classifies turbine runner type from high-head impulse to low-head propeller'
      },
      'pp-hy-pelton': {
        latex: String.raw`\Phi = \frac{\text{runner rim speed } \pi DN}{\text{ideal jet speed } \sqrt{2g h_{\text{net}}}}`,
        fallback: 'Peripheral coefficient compares bucket rim speed to ideal spouting jet velocity'
      },
      'pp-so-csp': {
        latex: String.raw`e_o = \underbrace{\left[1 - \left(\frac{T_h}{T_s}\right)^4\right]}_{\text{radiation receiver } e_a} \times \underbrace{\left(1 - \frac{T_c}{T_h}\right)}_{\text{Carnot engine } e_e}`,
        fallback: 'Higher Th boosts Carnot engine efficiency but raises T^4 radiation loss—creating an optimum Th'
      },
      'pp-so-pv': {
        latex: String.raw`\eta_{pv} = \frac{P_{\max}}{G \cdot A} = \frac{V_{mp} I_{mp}}{G \cdot A}`,
        fallback: 'Panel efficiency divides peak DC electrical watts by incident solar watts (G × A)'
      },
      'pp-wi-betz': {
        latex: String.raw`P_w = \frac{1}{2}\dot{m}v_a^2 = \frac{1}{2}(\rho_a A v_a)v_a^2 = \frac{1}{2}\rho_a A v_a^3`,
        fallback: 'Doubling wind velocity multiplies available wind power by 2³ = 8 times'
      },
      'pp-wi-output': {
        latex: String.raw`P_{\text{out}} = \underbrace{C_p}_{\le 0.593}\cdot \underbrace{\frac{1}{2}\rho_a A v_a^3}_{P_w}\cdot \eta_m \eta_g`,
        fallback: 'Chain rotor power coefficient Cp, mechanical gearbox eff., and generator eff.'
      },
      'pp-mf-dim': {
        latex: String.raw`V_f = A_{\text{trap}} \cdot L = \frac{1}{2}(a + b)h L \implies h = \frac{2V_f}{(a + b)L}`,
        fallback: 'Foundation volume equals trapezoidal cross-section area times foundation length'
      },
      'pp-mf-soil': {
        latex: String.raw`\text{Actual bearing pressure} = \frac{W_m + W_f}{bL} \le \frac{S_b}{FS}`,
        fallback: 'Total machine + concrete weight over bottom footprint bL must stay within allowable soil stress'
      },
      'pp-ch-props': {
        latex: String.raw`m_g = m_a + m_f = m_f\!\left(\frac{A}{F} + 1\right),\qquad Q = \frac{m_g R_g T_{ga}}{P}`,
        fallback: 'Combine air and fuel mass flow, then use ideal gas law at average chimney temp Tga for volume flow'
      },
      'pp-ch-draft': {
        latex: String.raw`h_w\text{ (mm H}_2\text{O)} = (\rho_a - \rho_g)H,\qquad h_a = h_w - h_f`,
        fallback: 'Hot flue gas is lighter than outside air; density difference times stack height H creates natural draft'
      },
      'pp-ch-vel': {
        latex: String.raw`v_a = C_v\sqrt{2g h_{SE}} \approx 0.40\sqrt{2g h_{SE}}`,
        fallback: 'Actual flue-gas velocity is 30%–50% of ideal Torricelli stack-effect velocity'
      },
      'pp-vl-factors': {
        latex: String.raw`CF = \frac{AL}{PC} = \underbrace{\frac{AL}{PL}}_{LF}\cdot \underbrace{\frac{PL}{PC}}_{UTF},\qquad \text{Annual kWh} = CF \cdot PC \cdot 8760`,
        fallback: 'Capacity factor equals average load over plant capacity; reserve over peak is PC − PL'
      },
      'pp-vl-demand': {
        latex: String.raw`DiF = \frac{\sum \text{individual max demands}}{\text{simultaneous system peak}} \ge 1`,
        fallback: 'Diversity factor exceeds 1 because individual consumers peak at different hours'
      }
    },
    notes: {
      'pp-hy-heads': {
        intuition: 'Gross head is the static water level drop from headwater to tailwater; net head subtracts penstock friction loss hf before entering the turbine.',
        trap: 'Watch Darcy vs. Fanning friction factors: fd = 4 ff (Darcy divides by 2gD; Fanning has 2 in numerator over gD).'
      },
      'pp-hy-speed': {
        intuition: 'Specific speed Ns guides runner selection: low Ns (high head) uses Pelton impulse, medium uses Francis reaction, high Ns (low head) uses Kaplan/propeller.',
        trap: 'In N = 120f/Po, the number of generator poles Po MUST always be an even integer.'
      },
      'pp-hy-pelton': {
        intuition: 'In an impulse turbine, all effective head converts to high-speed jet kinetic energy at the nozzle before striking Pelton buckets at atmospheric pressure.',
        trap: 'In Φ = πDN / √(2g h_net), convert speed N from rpm to rev/s (divide by 60) so πDN is in m/s.'
      },
      'pp-so-csp': {
        intuition: 'Raising receiver steam temperature Th improves Carnot engine efficiency (1 − Tc/Th), but raises T^4 radiative heat loss from the receiver—trading off to an optimal Th.',
        trap: 'All temperatures Ts, Th, and Tc MUST be absolute (Kelvin or Rankine).'
      },
      'pp-so-pv': {
        intuition: 'PV modules convert sunlight directly to DC power P = VI; an inverter then converts DC to AC before stepping up via a transformer to the grid.',
        trap: 'Keep irradiance G in W/m² and area A in m² so G·A matches P_max in Watts.'
      },
      'pp-wi-betz': {
        intuition: 'Wind power grows linearly with air density, quadratically with rotor diameter D², and cubically with wind speed v³—so site wind speed dominates energy yield.',
        trap: 'No wind turbine can ever exceed the Betz limit (Cp,max = 0.593) because stopping air completely would block flow through the rotor.'
      },
      'pp-wi-output': {
        intuition: 'Cold, high-pressure air is denser (ρ = P/RT) and carries more power at the same wind speed than hot, high-altitude air.',
        trap: 'Ensure P is in Pa (not kPa) if R is 287 J/kg·K, OR P in kPa with R = 0.287 kJ/kg·K—both yield ρ in kg/m³.'
      },
      'pp-mf-dim': {
        intuition: 'Adding clearance c on both sides expands bedplate dimensions by +2c. Sloping foundation sides outward (b > a) widens the bottom soil footprint to reduce bearing pressure.',
        trap: 'Check whether the foundation is a trapezoidal block (use (a+b)/2) or a straight-sided block (a = b).'
      },
      'pp-mf-soil': {
        intuition: 'Heavier foundations dampen reciprocating engine vibrations. Concrete Class A (1:2:4) requires 7.8 sacks cement, 0.44 m³ sand, and 0.88 m³ stone per m³.',
        trap: 'Soil bearing stress uses the LOWER footprint area (b × L), NOT the upper width a; steel rebar is 0.5%–1% of Wf and anchor bolt embedment hd ≥ 30d.'
      },
      'pp-ch-props': {
        intuition: 'Chimney sizing computes total flue gas mass flow mg = ma + mf, converts to volumetric flow Q at average stack temperature Tga, then sizes area A = Q/v.',
        trap: 'Use absolute temperatures (K) for Ta, Tg, and Tga, and barometric pressure P in kPa with R = 0.287 kJ/kg·K.'
      },
      'pp-ch-draft': {
        intuition: 'Natural draft works by buoyancy: hot flue gas inside the stack is less dense than cooler outside air, pulling air through the furnace without fans.',
        trap: 'Watch units on h_w = (ρ_a − ρ_g)H: with ρ in kg/m³ and H in m, the result is kg/m², which numerically equals mm H2O (multiply by 9.81 for Pa).'
      },
      'pp-ch-vel': {
        intuition: 'Real stacks lose head to wall friction and bends, cutting actual gas velocity to roughly 40% of ideal √(2g h_SE).',
        trap: 'In the empirical stack friction formula hf = 0.119 L ρ Q² / d⁵, check every unit strictly: L in m, ρ in kg/m³, Q in L/s (lps), d in cm -> hf in kPa.'
      },
      'pp-vl-factors': {
        intuition: 'The load-duration curve sorts the exact same load-curve bars from highest to lowest, so the total area (kWh energy) under both curves is identical.',
        trap: 'Capacity factor divides by full-year hours (8760 h), while use factor divides by actual operating hours n_o ≤ 8760.'
      },
      'pp-vl-demand': {
        intuition: 'High diversity factor (DiF > 1) lets utilities install less total generating capacity than the sum of every customer\'s individual peak demand.',
        trap: 'Demand factor DF ≤ 1, load factor LF ≤ 1, whereas diversity factor DiF ≥ 1—never invert DiF below 1.'
      }
    },
    examples: {
      'pp-hy-heads': {
        prompt: 'Hydro plant has h_hw = 120 m, h_tw = 15 m, hf = 5 m, Q = 10 m³/s, et = 88%, egen = 95%. Find P_gen.',
        given: [['h_net', '120 − 15 − 5 = 100 m'], ['Qγ', '98.1 kN/s']],
        steps: [String.raw`P_w = 10(9.81)(100) = 9,810\text{ kW},\qquad P_{\text{gen}} = 9,810(0.88)(0.95) = 8,201\text{ kW}`],
        results: [{ label: 'P_gen', text: '8.20 MW' }]
      },
      'pp-hy-speed': {
        prompt: 'A 60 Hz hydro generator has 24 poles. Find its synchronous speed N in rpm.',
        given: [['f', '60 Hz'], ['Po', '24 poles']],
        steps: [String.raw`N = \frac{120(60)}{24} = 300\text{ rpm}`],
        results: [{ label: 'Speed N', text: '300 rpm' }]
      },
      'pp-hy-pelton': {
        prompt: 'Pelton wheel (D = 1.5 m) runs at 6 rev/s under h_net = 100 m. Find peripheral coefficient Φ.',
        given: [['v_p', 'π(1.5)(6) = 28.27 m/s'], ['v_j', '√(2×9.81×100) = 44.29 m/s']],
        steps: [String.raw`\Phi = \frac{28.27}{44.29} = 0.638`],
        results: [{ label: 'Φ', text: '0.638' }]
      },
      'pp-so-csp': {
        prompt: 'Ideal CSP receiver has Ts = 2000 K, Th = 1000 K, Tc = 300 K. Find ea, ee, and overall eo.',
        given: [['Th/Ts', '0.5'], ['Tc/Th', '0.3']],
        steps: [String.raw`e_a = 1 - 0.5^4 = 0.9375,\qquad e_e = 1 - 0.3 = 0.70,\qquad e_o = 0.9375(0.70) = 65.63\%`],
        results: [{ label: 'Overall eo', text: '65.63%' }]
      },
      'pp-so-pv': {
        prompt: 'A 2 m² solar panel delivers V = 40 V, I = 10 A under G = 1000 W/m². Find panel efficiency η_pv.',
        given: [['P_max', '400 W'], ['G·A', '2000 W']],
        steps: [String.raw`\eta_{pv} = \frac{400}{1000(2)} = 0.20 = 20\%`],
        results: [{ label: 'η_pv', text: '20%' }]
      },
      'pp-wi-betz': {
        prompt: 'Wind at 10 m/s (ρ = 1.2 kg/m³) hits a D = 40 m rotor. Find theoretical Pw and Betz maximum power.',
        given: [['A', '(π/4)(40²) = 1256.6 m²'], ['v³', '1000 m³/s³']],
        steps: [String.raw`P_w = \frac{1}{2}(1.2)(1256.6)(1000) = 754\text{ kW},\qquad P_{\max} = 0.593(754) = 447.1\text{ kW}`],
        results: [{ label: 'Pw / Betz Max', text: '754 kW / 447 kW' }]
      },
      'pp-wi-output': {
        prompt: 'Find air density at P = 100 kPa, T = 293 K (20 °C), then P_out for Pw = 500 kW, Cp = 0.40, ηm = 0.90, ηg = 0.92.',
        given: [['P', '100 kPa'], ['T', '293 K'], ['R', '0.287']],
        steps: [String.raw`\rho_a = \frac{100}{0.287(293)} = 1.189\text{ kg/m}^3,\qquad P_{\text{out}} = 0.40(500)(0.90)(0.92) = 165.6\text{ kW}`],
        results: [{ label: 'ρa / P_out', text: '1.189 kg/m³ / 165.6 kW' }]
      },
      'pp-mf-dim': {
        prompt: 'Foundation has V_f = 24 m³, length L = 6 m, upper width a = 2 m, lower width b = 3 m. Find depth h.',
        given: [['V_f', '24 m³'], ['a + b', '5 m'], ['L', '6 m']],
        steps: [String.raw`h = \frac{2(24)}{(2 + 3)(6)} = \frac{48}{30} = 1.6\text{ m}`],
        results: [{ label: 'Depth h', text: '1.6 m' }]
      },
      'pp-mf-soil': {
        prompt: 'Machine (5,000 kg) sits on a 20,000 kg foundation (b = 2.5 m, L = 5 m, FS = 5). Find required soil bearing Sb.',
        given: [['Wm + Wf', '25,000 kg'], ['bL', '12.5 m²'], ['FS', '5']],
        steps: [String.raw`S_b = 5\left(\frac{25,000}{12.5}\right) = 10,000\text{ kg/m}^2 \approx 98.1\text{ kPa}`],
        results: [{ label: 'Required Sb', text: '10,000 kg/m² (98.1 kPa)' }]
      },
      'pp-ch-props': {
        prompt: 'Flue gas at T1 = 600 K (base) and T2 = 500 K (top) at 101.3 kPa (Rg = 0.287). Find Tga and ρg.',
        given: [['Tga', '550 K'], ['P', '101.3 kPa']],
        steps: [String.raw`\rho_g = \frac{101.3}{0.287(550)} = 0.642\text{ kg/m}^3`],
        results: [{ label: 'ρg', text: '0.642 kg/m³' }]
      },
      'pp-ch-draft': {
        prompt: 'Outside air is ρa = 1.18 kg/m³, flue gas is ρg = 0.68 kg/m³ in a 40 m chimney. Find theoretical draft hw.',
        given: [['ρa − ρg', '0.50 kg/m³'], ['H', '40 m']],
        steps: [String.raw`h_w = (1.18 - 0.68)(40) = 20\text{ mm H}_2\text{O}`],
        results: [{ label: 'Draft hw', text: '20 mm H₂O' }]
      },
      'pp-ch-vel': {
        prompt: 'Chimney stack-effect head is h_SE = 30 m (Cv not given → use 0.40). Find actual gas velocity va.',
        given: [['h_SE', '30 m'], ['Cv', '0.40']],
        steps: [String.raw`v_t = \sqrt{2(9.81)(30)} = 24.26\text{ m/s},\qquad v_a = 0.40(24.26) = 9.70\text{ m/s}`],
        results: [{ label: 'Actual va', text: '9.70 m/s' }]
      },
      'pp-vl-factors': {
        prompt: 'A 100 MW plant has peak load 80 MW and average load 60 MW. Find LF, CF, and ROP.',
        given: [['PC', '100 MW'], ['PL', '80 MW'], ['AL', '60 MW']],
        steps: [String.raw`LF = \frac{60}{80} = 75\%,\qquad CF = \frac{60}{100} = 60\%,\qquad ROP = 100 - 80 = 20\text{ MW}`],
        results: [{ label: 'LF / CF / ROP', text: '75% / 60% / 20 MW' }]
      },
      'pp-vl-demand': {
        prompt: 'Three feeders have max demands 40, 35, and 25 kW, with simultaneous system peak 80 kW. Find diversity factor DiF.',
        given: [['Sum of peaks', '100 kW'], ['Simultaneous peak', '80 kW']],
        steps: [String.raw`DiF = \frac{40 + 35 + 25}{80} = 1.25`],
        results: [{ label: 'Diversity DiF', text: '1.25' }]
      }
    },
    drills: {
      'pp-hy-heads': { prompt: String.raw`\text{Darcy vs. Fanning friction factor:}\quad f_d = \boxed{?}\,f_f`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`1/4`, String.raw`8`] },
      'pp-hy-speed': { prompt: String.raw`\text{Synchronous speed (rpm):}\quad N = \frac{\boxed{?}\,f}{P_o}`, answer: String.raw`120`, distractors: [String.raw`60`, String.raw`3600`, String.raw`240`] },
      'pp-hy-pelton': { prompt: String.raw`\text{Peripheral coefficient:}\quad \Phi = \frac{\pi DN}{\boxed{?}}`, answer: String.raw`\sqrt{2g h_{\text{net}}}`, distractors: [String.raw`2g h_{\text{net}}`, String.raw`\sqrt{g h_{\text{net}}}`, String.raw`Q/A`] },
      'pp-so-csp': { prompt: String.raw`\text{Ideal solar absorber efficiency:}\quad e_a = 1 - \left(\frac{T_h}{T_s}\right)^{\boxed{?}}`, answer: String.raw`4`, distractors: [String.raw`1`, String.raw`2`, String.raw`3`] },
      'pp-so-pv': { prompt: String.raw`\text{PV panel efficiency:}\quad \eta_{pv} = \frac{P_{\max}}{\boxed{?}}`, answer: String.raw`GA`, distractors: [String.raw`VI`, String.raw`G/A`, String.raw`\sigma T^4 A`] },
      'pp-wi-betz': { prompt: String.raw`\text{Betz limit maximum power coefficient:}\quad C_{p\max} = \boxed{?}`, answer: String.raw`0.593`, distractors: [String.raw`0.500`, String.raw`0.750`, String.raw`0.382`] },
      'pp-wi-output': { prompt: String.raw`\text{Wind power scales with velocity as:}\quad P_w = \frac{1}{2}\rho_a A\,\boxed{?}`, answer: String.raw`v_a^3`, distractors: [String.raw`v_a^2`, String.raw`v_a`, String.raw`v_a^4`] },
      'pp-mf-dim': { prompt: String.raw`\text{Trapezoidal foundation depth:}\quad h = \frac{\boxed{?}}{(a + b)L}`, answer: String.raw`2V_f`, distractors: [String.raw`V_f`, String.raw`V_f / 2`, String.raw`W_f`] },
      'pp-mf-soil': { prompt: String.raw`\text{Minimum anchor-bolt embedment depth:}\quad h_d \ge \boxed{?}`, answer: String.raw`30d`, distractors: [String.raw`10d`, String.raw`15d`, String.raw`50d`] },
      'pp-ch-props': { prompt: String.raw`\text{Average chimney flue-gas temp:}\quad T_{ga} = \frac{\boxed{?}}{2}`, answer: String.raw`T_1 + T_2`, distractors: [String.raw`T_1 - T_2`, String.raw`T_a + T_g`, String.raw`2T_1`] },
      'pp-ch-draft': { prompt: String.raw`\text{Theoretical chimney draft (mm H}_2\text{O):}\quad h_w = (\boxed{?})H`, answer: String.raw`\rho_a - \rho_g`, distractors: [String.raw`\rho_g - \rho_a`, String.raw`\rho_a + \rho_g`, String.raw`\rho_a / \rho_g`] },
      'pp-ch-vel': { prompt: String.raw`\text{Default chimney velocity coeff. when not given:}\quad v_a = \boxed{?}\,v_t`, answer: String.raw`0.40`, distractors: [String.raw`0.80`, String.raw`0.65`, String.raw`0.15`] },
      'pp-vl-factors': { prompt: String.raw`\text{Reserve over peak:}\quad ROP = \boxed{?}`, answer: String.raw`PC - PL`, distractors: [String.raw`PL - AL`, String.raw`PC - AL`, String.raw`AL / PC`] },
      'pp-vl-demand': { prompt: String.raw`\text{Diversity factor is always:}\quad DiF \;\boxed{?}\; 1`, answer: String.raw`\ge`, distractors: [String.raw`\le`, String.raw`<`, String.raw`= 0 \text{ to }`] }
    },
    diagrams: {
      'pp-hy-heads': (p, h) => h.wrap(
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
      'pp-hy-speed': (p, h) => h.wrap(
        h.txt(300, 48, 'Hydro Turbine Selection by Specific Speed N_s', p.stroke, 15) +
        h.box(46, 114, 156, 86, 'Pelton (Impulse)', { sub: 'High head · Low N_s', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(222, 114, 156, 86, 'Francis (Reaction)', { sub: 'Medium head & N_s', border: p.ochre, color: p.ochre }) +
        h.box(398, 114, 156, 86, 'Kaplan / Prop.', { sub: 'Low head · High N_s', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 276, 'Synchronous Speed: N = 120 f / P_o  (P_o = even poles)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-hy-pelton': (p, h) => h.wrap(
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
      'pp-so-csp': (p, h) => h.wrap(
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
      'pp-so-pv': (p, h) => h.wrap(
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
      'pp-wi-betz': (p, h) => {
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
      'pp-wi-output': (p, h) => h.wrap(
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
      'pp-mf-dim': (p, h) => h.wrap(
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
      'pp-mf-soil': (p, h) => h.wrap(
        h.txt(300, 44, 'Foundation Soil Bearing & Class A Concrete (1:2:4)', p.stroke, 14.5) +
        h.box(55, 102, 235, 118, 'Soil Bearing Check', { sub: 'S_b = FS (W_m + W_f) / (bL)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(310, 102, 235, 118, 'Class A Mix (per m³)', { sub: '7.8 sacks · 0.44 sand · 0.88 stone', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 276, 'ρ_concrete = 2,406 kg/m³  ·  Rebar W_sb = 0.5%–1% W_f', { fill: p.surface, border: p.stroke, size: 11.5 }) +
        h.mono(300, 320, 'Rule of thumb: W_f = 3 to 5 W_m  ·  Typical FS = 5', p.muted, 12)
      ),
      'pp-ch-props': (p, h) => h.wrap(
        h.txt(300, 38, 'Chimney Stack Geometry & Gas Temperature', p.stroke, 15) +
        `<polygon points="274,80 326,80 356,315 244,315" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.arrow(300, 290, 300, 102, 'a', 2.8) +
        h.mono(300, 70, 'Top D, T₂', p.accent, 12.5) +
        h.mono(374, 198, 'Avg T_ga = (T₁+T₂)/2', p.accent, 12.5, 'start') +
        h.mono(228, 198, 'Height H', p.sage, 13, 'end') +
        h.mono(374, 300, 'Base T₁, m_g = m_a + m_f', p.stroke, 12, 'start') +
        h.pill(145, 120, 'Outside Air ρ_a', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-ch-draft': (p, h) => h.wrap(
        h.txt(300, 48, 'Three Types of Boiler Draft Systems', p.stroke, 15) +
        h.box(46, 118, 154, 92, 'Natural Draft', { sub: 'Stack effect (ρ_a − ρ_g)H', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(223, 118, 154, 92, 'Forced Draft', { sub: 'Fan before furnace', border: p.ochre, color: p.ochre }) +
        h.box(400, 118, 154, 92, 'Induced Draft', { sub: 'Fan in stack / breech', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 282, 'Available Draft: h_a = h_w − h_f   ·   h_SE = h_w / γ_ga', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-ch-vel': (p, h) => h.wrap(
        h.txt(300, 48, 'Chimney Flue-Gas Velocity & Friction Loss', p.stroke, 15) +
        h.box(46, 124, 156, 84, 'Stack Head h_SE', { sub: 'h_w / γ_ga', border: p.sage, color: p.sage }) +
        h.arrow(206, 166, 232, 166, 'k', 2.2) +
        h.box(236, 124, 132, 84, 'Ideal v_t', { sub: '√(2g h_SE)', border: p.ochre, color: p.ochre }) +
        h.arrow(372, 166, 398, 166, 'a', 2.2) +
        h.box(402, 124, 152, 84, 'Actual v_a', { sub: 'C_v v_t (≈ 0.40 v_t)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 280, 'Friction: h_f = Kv²/(2g)  or  0.119 L ρ Q² / d⁵ (kPa)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-vl-factors': (p, h) => h.wrap(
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
      'pp-vl-demand': (p, h) => h.wrap(
        h.txt(300, 44, 'Variable Load Ratio Bounds', p.stroke, 15) +
        h.box(55, 102, 225, 88, 'Always ≤ 1.0', { sub: 'LF, CF, DF, OF, UTF', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(320, 102, 225, 88, 'Always ≥ 1.0', { sub: 'Diversity Factor (DiF)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 260, 'Annual kWh = CF × PC × 8,760  (1 yr = 8,760 h)', { fill: p.surface, border: p.stroke }) +
        h.mono(300, 308, 'Operating hours: n_o = 8760 (CF / UF)', p.muted, 12.5)
      )
    }
  });
})();