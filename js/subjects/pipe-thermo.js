// Power & Industrial Plant Engineering (PIPE) — Thermodynamics (Pages 1–2)
// Strict 1-Formula-Per-Slide Pack (38 formulas)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      {
        id: 'pp-th-pabs',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Absolute Pressure',
        latex: String.raw`P_{\text{abs}} = P_{\text{atm}} \pm P_{\text{gage}}`,
        fallbackHtml: 'P<sub>abs</sub> = P<sub>atm</sub> &plusmn; P<sub>gage</sub>',
        legend: [
          ['P<sub>abs</sub>', 'absolute pressure (measured from complete vacuum)'],
          ['P<sub>atm</sub>', 'local atmospheric pressure (1 atm = 101.325 kPa = 14.7 psi)'],
          ['&plusmn;P<sub>gage</sub>', '+ for gage above atm; &minus; for vacuum (negative gage)']
        ]
      },
      {
        id: 'pp-th-temp-f',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Fahrenheit–Celsius Conversion',
        latex: String.raw`{}^\circ\text{F} = \frac{9}{5}{}^\circ\text{C} + 32`,
        fallbackHtml: '&deg;F = (9/5)&deg;C + 32',
        legend: [
          ['&deg;F, &deg;C', 'temperature readings; inverse is &deg;C = (5/9)(&deg;F &minus; 32)'],
          ['&Delta;T', 'temperature differences drop the +32 offset: &Delta;T<sub>F</sub> = (9/5)&Delta;T<sub>C</sub>']
        ]
      },
      {
        id: 'pp-th-temp-k',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Absolute Temperature (Kelvin)',
        latex: String.raw`K = {}^\circ\text{C} + 273`,
        fallbackHtml: 'K = &deg;C + 273',
        legend: [
          ['K', 'absolute SI temperature required for gas laws, Carnot, and entropy'],
          ['&Delta;T<sub>K</sub>', 'equals &Delta;T<sub>C</sub> (no +273 offset on differences)']
        ]
      },
      {
        id: 'pp-th-temp-r',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Absolute Temperature (Rankine)',
        latex: String.raw`{}^\circ\text{R} = {}^\circ\text{F} + 460`,
        fallbackHtml: '&deg;R = &deg;F + 460',
        legend: [
          ['&deg;R', 'absolute English temperature required for gas laws, Carnot, and entropy'],
          ['&Delta;T<sub>R</sub>', 'equals &Delta;T<sub>F</sub> (no +460 offset on differences)']
        ]
      },
      {
        id: 'pp-th-spec-vol',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Specific Volume & Density',
        latex: String.raw`v = \frac{V}{m} = \frac{1}{\rho}`,
        fallbackHtml: 'v = V/m = 1/&rho;',
        legend: [
          ['v', 'specific volume (m³/kg)'],
          ['V, m', 'total volume (m³) and mass (kg)'],
          ['&rho;', 'mass density (kg/m³)']
        ]
      },
      {
        id: 'pp-th-sg',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Specific Gravity',
        latex: String.raw`SG = \frac{\rho_{\text{sub}}}{\rho_{\text{std}}} = \frac{\gamma_{\text{sub}}}{\gamma_{\text{std}}}`,
        fallbackHtml: 'SG = &rho;<sub>sub</sub>/&rho;<sub>std</sub> = &gamma;<sub>sub</sub>/&gamma;<sub>std</sub>',
        legend: [
          ['&rho;<sub>sub</sub>, &gamma;<sub>sub</sub>', 'density and specific weight of the substance'],
          ['std', 'standard reference: water (1000 kg/m³) for liquids, air for gases']
        ]
      },
      {
        id: 'pp-th-enthalpy',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Enthalpy Definition',
        latex: String.raw`H = U + PV = mh`,
        fallbackHtml: 'H = U + PV = mh',
        legend: [
          ['H, h', 'total enthalpy (kJ) and specific enthalpy (kJ/kg)'],
          ['U', 'total internal energy (U = mu)'],
          ['PV', 'boundary flow work (kPa &middot; m³ = kJ)']
        ]
      },
      {
        id: 'pp-th-entropy',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Reversible Entropy Change',
        latex: String.raw`\Delta S = \left(\frac{\Delta Q}{T}\right)_{\text{rev}}`,
        fallbackHtml: '&Delta;S = (&Delta;Q/T)<sub>rev</sub>',
        legend: [
          ['&Delta;S', 'change in total entropy (kJ/K)'],
          ['&Delta;Q', 'reversible heat transfer (kJ)'],
          ['T', 'absolute temperature (K or &deg;R)']
        ]
      },
      {
        id: 'pp-th-spec-heat-q',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Specific Heat (Sensible Heat)',
        latex: String.raw`c = \frac{Q}{m\Delta T}`,
        fallbackHtml: 'c = Q / (m&Delta;T)',
        legend: [
          ['c', 'specific heat capacity (C<sub>pw</sub> = 4.187 kJ/kg&middot;K for water)'],
          ['Q', 'sensible heat transferred with no phase change (kJ)'],
          ['m, &Delta;T', 'mass (kg) and temperature change (K or &deg;C)']
        ]
      },
      {
        id: 'pp-th-ideal-gas',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Gas Law',
        latex: String.raw`PV = mRT = n\bar{R}T`,
        fallbackHtml: 'PV = mRT = nR&#772;T',
        legend: [
          ['P, T', 'absolute pressure (kPa) and absolute temperature (K)'],
          ['R', 'specific gas constant R = R&#772;/MW (R<sub>air</sub> = 0.287 kJ/kg&middot;K)'],
          ['R&#772;, n', 'universal gas constant 8.314 kJ/kmol&middot;K and moles n = m/MW']
        ]
      },
      {
        id: 'pp-th-combined-gas',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Combined Gas Law',
        latex: String.raw`\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}`,
        fallbackHtml: 'P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>',
        legend: [
          ['P, T', 'must be absolute pressure and absolute temperature (fixed mass)'],
          ['Special cases', 'Boyle (T=c): P<sub>1</sub>V<sub>1</sub>=P<sub>2</sub>V<sub>2</sub> | Charles (P=c): V<sub>1</sub>/T<sub>1</sub>=V<sub>2</sub>/T<sub>2</sub> | Gay-Lussac (V=c): P<sub>1</sub>/T<sub>1</sub>=P<sub>2</sub>/T<sub>2</sub>']
        ]
      },
      {
        id: 'pp-th-dalton',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Dalton\'s Law of Partial Pressures',
        latex: String.raw`P_T = P_1 + P_2 + \cdots + P_n`,
        fallbackHtml: 'P<sub>T</sub> = P<sub>1</sub> + P<sub>2</sub> + &hellip; + P<sub>n</sub>',
        legend: [
          ['P<sub>T</sub>', 'total pressure of a non-reacting ideal-gas mixture'],
          ['P<sub>i</sub>', 'partial pressure of component i occupying total V at mixture T'],
          ['Avogadro', 'two gases at same P, V, T obey m<sub>1</sub>/m<sub>2</sub> = MW<sub>1</sub>/MW<sub>2</sub> = R<sub>2</sub>/R<sub>1</sub>']
        ]
      },
      {
        id: 'pp-th-r-cp-cv',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Mayer\'s Relation (Specific Gas Constant)',
        latex: String.raw`R = C_p - C_v`,
        fallbackHtml: 'R = C<sub>p</sub> &minus; C<sub>v</sub>',
        legend: [
          ['R', 'specific gas constant (kJ/kg&middot;K)'],
          ['C<sub>p</sub>, C<sub>v</sub>', 'constant-pressure and constant-volume specific heats (ideal gas only)']
        ]
      },
      {
        id: 'pp-th-k-ratio',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Specific Heat Ratio (k)',
        latex: String.raw`k = \frac{C_p}{C_v}`,
        fallbackHtml: 'k = C<sub>p</sub> / C<sub>v</sub>',
        legend: [
          ['k', 'adiabatic / isentropic exponent (k<sub>air</sub> = 1.4)'],
          ['C<sub>p</sub>, C<sub>v</sub>', 'always k > 1 since C<sub>p</sub> = C<sub>v</sub> + R']
        ]
      },
      {
        id: 'pp-th-cv',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Constant-Volume Specific Heat (Cv)',
        latex: String.raw`C_v = \frac{R}{k - 1} = \frac{\Delta U}{m\Delta T}`,
        fallbackHtml: 'C<sub>v</sub> = R/(k &minus; 1) = &Delta;U/(m&Delta;T)',
        legend: [
          ['C<sub>v</sub>', 'constant-volume specific heat (0.718 kJ/kg&middot;K for air)'],
          ['&Delta;U', 'ideal-gas internal energy change (holds for ANY process)']
        ]
      },
      {
        id: 'pp-th-cp',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Constant-Pressure Specific Heat (Cp)',
        latex: String.raw`C_p = \frac{kR}{k - 1} = \frac{\Delta H}{m\Delta T}`,
        fallbackHtml: 'C<sub>p</sub> = kR/(k &minus; 1) = &Delta;H/(m&Delta;T)',
        legend: [
          ['C<sub>p</sub>', 'constant-pressure specific heat (1.005 kJ/kg&middot;K for air)'],
          ['&Delta;H', 'ideal-gas enthalpy change (holds for ANY process)']
        ]
      },
      {
        id: 'pp-th-sfee',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: '1st Law Steady-Flow Energy Equation',
        latex: String.raw`PE_1 + KE_1 + H_1 + Q = W + PE_2 + KE_2 + H_2`,
        fallbackHtml: 'PE<sub>1</sub> + KE<sub>1</sub> + H<sub>1</sub> + Q = W + PE<sub>2</sub> + KE<sub>2</sub> + H<sub>2</sub>',
        legend: [
          ['PE, KE, H', 'potential, kinetic, and enthalpy streams at inlet (1) and exit (2)'],
          ['Q, W', 'heat added (+) and shaft work output (+) for an open system']
        ]
      },
      {
        id: 'pp-th-wnf',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Non-Flow (Closed System) Work',
        latex: String.raw`W_{nf} = \int P\,dV`,
        fallbackHtml: 'W<sub>nf</sub> = &int; P dV',
        legend: [
          ['W<sub>nf</sub>', 'boundary moving-piston work (area under P-V curve)'],
          ['P = c', 'simplifies to W<sub>nf</sub> = P(V<sub>2</sub> &minus; V<sub>1</sub>) at constant pressure']
        ]
      },
      {
        id: 'pp-th-wsf',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Steady-Flow (Open System) Work',
        latex: String.raw`W_{sf} = -\int V\,dP`,
        fallbackHtml: 'W<sub>sf</sub> = &minus;&int; V dP',
        legend: [
          ['W<sub>sf</sub>', 'reversible open-system shaft work (area to the left of P-V curve)'],
          ['V = c', 'simplifies to W<sub>sf</sub> = V(P<sub>1</sub> &minus; P<sub>2</sub>) for incompressible pumps']
        ]
      },
      {
        id: 'pp-th-carnot-e',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Carnot Thermal Efficiency',
        latex: String.raw`e = \frac{W_{\text{net}}}{Q_A} = \frac{T_H - T_L}{T_H}`,
        fallbackHtml: 'e = W<sub>net</sub>/Q<sub>A</sub> = (T<sub>H</sub> &minus; T<sub>L</sub>)/T<sub>H</sub>',
        legend: [
          ['T<sub>H</sub>, T<sub>L</sub>', 'high and low reservoir temperatures (MUST be absolute K or &deg;R)'],
          ['e', 'maximum theoretical efficiency of any reversible heat engine']
        ]
      },
      {
        id: 'pp-th-cop-r',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Carnot Refrigerator COP',
        latex: String.raw`COP_R = \frac{T_L}{T_H - T_L}`,
        fallbackHtml: 'COP<sub>R</sub> = T<sub>L</sub> / (T<sub>H</sub> &minus; T<sub>L</sub>)',
        legend: [
          ['COP<sub>R</sub>', 'reversible refrigerator cooling ratio (Q<sub>L</sub>/W<sub>net</sub>)'],
          ['T<sub>H</sub>, T<sub>L</sub>', 'condenser (high) and evaporator (low) absolute temperatures']
        ]
      },
      {
        id: 'pp-th-cop-hp',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Carnot Heat Pump COP',
        latex: String.raw`COP_{HP} = \frac{T_H}{T_H - T_L} = COP_R + 1`,
        fallbackHtml: 'COP<sub>HP</sub> = T<sub>H</sub>/(T<sub>H</sub> &minus; T<sub>L</sub>) = COP<sub>R</sub> + 1',
        legend: [
          ['COP<sub>HP</sub>', 'reversible heat pump heating ratio (Q<sub>H</sub>/W<sub>net</sub>)'],
          ['+1', 'heat pump always exceeds refrigerator COP by exactly 1']
        ]
      },
      {
        id: 'pp-th-isometric',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isometric Process (V = c, n = ∞)',
        latex: String.raw`Q = \Delta U = mC_v\Delta T`,
        fallbackHtml: 'Q = &Delta;U = mC<sub>v</sub>&Delta;T',
        legend: [
          ['W<sub>nf</sub>, W<sub>sf</sub>', 'W<sub>nf</sub> = 0; W<sub>sf</sub> = V(P<sub>1</sub> &minus; P<sub>2</sub>)'],
          ['&Delta;H, &Delta;S', '&Delta;H = mC<sub>p</sub>&Delta;T; &Delta;S = mC<sub>v</sub> ln(T<sub>2</sub>/T<sub>1</sub>)']
        ]
      },
      {
        id: 'pp-th-isobaric',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isobaric Process (P = c, n = 0)',
        latex: String.raw`Q = \Delta H = mC_p\Delta T`,
        fallbackHtml: 'Q = &Delta;H = mC<sub>p</sub>&Delta;T',
        legend: [
          ['W<sub>nf</sub>, W<sub>sf</sub>', 'W<sub>nf</sub> = P(V<sub>2</sub> &minus; V<sub>1</sub>); W<sub>sf</sub> = 0'],
          ['&Delta;U, &Delta;S', '&Delta;U = mC<sub>v</sub>&Delta;T; &Delta;S = mC<sub>p</sub> ln(T<sub>2</sub>/T<sub>1</sub>)']
        ]
      },
      {
        id: 'pp-th-isothermal',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isothermal Process Work & Heat (T = c)',
        latex: String.raw`W_{nf} = W_{sf} = Q = mRT\ln\!\left(\frac{V_2}{V_1}\right)`,
        fallbackHtml: 'W<sub>nf</sub> = W<sub>sf</sub> = Q = mRT ln(V<sub>2</sub>/V<sub>1</sub>)',
        legend: [
          ['&Delta;U, &Delta;H', 'both 0 since T is constant (V<sub>2</sub>/V<sub>1</sub> = P<sub>1</sub>/P<sub>2</sub>)'],
          ['&Delta;S', 'mR ln(V<sub>2</sub>/V<sub>1</sub>) = Q/T']
        ]
      },
      {
        id: 'pp-th-isentropic-tpv',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic T-P-V Relations (PVᵏ = c)',
        latex: String.raw`\frac{T_2}{T_1} = \left(\frac{V_1}{V_2}\right)^{k - 1} = \left(\frac{P_2}{P_1}\right)^{\frac{k - 1}{k}}`,
        fallbackHtml: 'T<sub>2</sub>/T<sub>1</sub> = (V<sub>1</sub>/V<sub>2</sub>)<sup>k&minus;1</sup> = (P<sub>2</sub>/P<sub>1</sub>)<sup>(k&minus;1)/k</sup>',
        legend: [
          ['k', 'specific heat ratio (replace k with n for polytropic PV<sup>n</sup> = c)'],
          ['Q, &Delta;S', 'both 0 for reversible adiabatic (isentropic) ideal-gas process']
        ]
      },
      {
        id: 'pp-th-isentropic-w',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic Work (s = c, n = k)',
        latex: String.raw`W_{nf} = \frac{mR(T_2 - T_1)}{1 - k}`,
        fallbackHtml: 'W<sub>nf</sub> = mR(T<sub>2</sub> &minus; T<sub>1</sub>)/(1 &minus; k)',
        legend: [
          ['W<sub>sf</sub>', 'steady-flow work equals k W<sub>nf</sub>'],
          ['&Delta;U', 'equals &minus;W<sub>nf</sub> since Q = 0']
        ]
      },
      {
        id: 'pp-th-polytropic-w',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Polytropic Work (PVⁿ = c)',
        latex: String.raw`W_{nf} = \frac{mR(T_2 - T_1)}{1 - n}`,
        fallbackHtml: 'W<sub>nf</sub> = mR(T<sub>2</sub> &minus; T<sub>1</sub>)/(1 &minus; n)',
        legend: [
          ['n', 'polytropic exponent (n &ne; 1); equals (P<sub>2</sub>V<sub>2</sub> &minus; P<sub>1</sub>V<sub>1</sub>)/(1 &minus; n)'],
          ['W<sub>sf</sub>', 'steady-flow work equals n W<sub>nf</sub>']
        ]
      },
      {
        id: 'pp-th-polytropic-cn',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Polytropic Specific Heat (Cn)',
        latex: String.raw`C_n = C_v\left(\frac{k - n}{1 - n}\right)`,
        fallbackHtml: 'C<sub>n</sub> = C<sub>v</sub>(k &minus; n)/(1 &minus; n)',
        legend: [
          ['Q, &Delta;S', 'polytropic heat Q = mC<sub>n</sub>&Delta;T; entropy &Delta;S = mC<sub>n</sub> ln(T<sub>2</sub>/T<sub>1</sub>)'],
          ['Sign', 'C<sub>n</sub> is negative when 1 < n < k (heat rejected while T rises)']
        ]
      },
      {
        id: 'pp-th-wet-steam',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Wet Steam Property (Enthalpy)',
        latex: String.raw`h = h_f + x h_{fg}`,
        fallbackHtml: 'h = h<sub>f</sub> + xh<sub>fg</sub>',
        legend: [
          ['h<sub>f</sub>, h<sub>fg</sub>', 'saturated liquid enthalpy and latent enthalpy of vaporization'],
          ['x', 'steam quality (0 < x < 1); same linear form holds for v, u, and s']
        ]
      },
      {
        id: 'pp-th-steam-quality',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Steam Quality & Moisture Fraction',
        latex: String.raw`x = \frac{m_g}{m_f + m_g}`,
        fallbackHtml: 'x = m<sub>g</sub> / (m<sub>f</sub> + m<sub>g</sub>)',
        legend: [
          ['m<sub>g</sub>, m<sub>f</sub>', 'mass of saturated vapor and mass of saturated liquid (m<sub>t</sub> = m<sub>f</sub> + m<sub>g</sub>)'],
          ['y', 'moisture fraction: x + y = 1']
        ]
      },
      {
        id: 'pp-th-subcool',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Degrees of Subcooling',
        latex: String.raw`{}^\circ SC = t_{\text{sat}} - t_a`,
        fallbackHtml: '&deg;SC = t<sub>sat</sub> &minus; t<sub>a</sub>',
        legend: [
          ['t<sub>sat</sub>', 'saturation temperature at the given pressure'],
          ['t<sub>a</sub>', 'actual liquid temperature (subcooled when t<sub>a</sub> < t<sub>sat</sub> or P<sub>a</sub> > P<sub>sat</sub>)']
        ]
      },
      {
        id: 'pp-th-superheat',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Degrees of Superheat',
        latex: String.raw`{}^\circ SH = t_a - t_{\text{sat}}`,
        fallbackHtml: '&deg;SH = t<sub>a</sub> &minus; t<sub>sat</sub>',
        legend: [
          ['t<sub>a</sub>', 'actual vapor temperature (superheated when t<sub>a</sub> > t<sub>sat</sub> or P<sub>a</sub> < P<sub>sat</sub>)'],
          ['t<sub>sat</sub>', 'saturation temperature at the given pressure']
        ]
      },
      {
        id: 'pp-th-eta-exp',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic Expansion Efficiency',
        latex: String.raw`\eta_{\text{exp}} = \frac{h_1 - h_{2'}}{h_1 - h_2}`,
        fallbackHtml: '&eta;<sub>exp</sub> = (h<sub>1</sub> &minus; h<sub>2\'</sub>)/(h<sub>1</sub> &minus; h<sub>2</sub>)',
        legend: [
          ['State 2', 'ideal (isentropic) exit state where s<sub>2</sub> = s<sub>1</sub>'],
          ["State 2'", 'actual exit state; &Delta;s<sub>irr</sub> = s<sub>2\'</sub> &minus; s<sub>2</sub>, internal reheat = h<sub>2\'</sub> &minus; h<sub>2</sub>']
        ]
      },
      {
        id: 'pp-th-eta-comp',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic Compression Efficiency',
        latex: String.raw`\eta_{\text{comp}} = \frac{h_2 - h_1}{h_{2'} - h_1}`,
        fallbackHtml: '&eta;<sub>comp</sub> = (h<sub>2</sub> &minus; h<sub>1</sub>)/(h<sub>2\'</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['State 2', 'ideal (isentropic) discharge state (smaller work input)'],
          ["State 2'", 'actual discharge state (larger work input due to friction)']
        ]
      },
      {
        id: 'pp-th-tsat-approx',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Saturation Temperature (Modified Lilley)',
        latex: String.raw`t_{\text{sat}} = \frac{237.7\ln(1.638P_{\text{sat}})}{17.27 - \ln(1.638P_{\text{sat}})}`,
        fallbackHtml: 't<sub>sat</sub> = 237.7 ln(1.638 P<sub>sat</sub>) / [17.27 &minus; ln(1.638 P<sub>sat</sub>)]',
        legend: [
          ['t<sub>sat</sub>', 'approximate saturation temperature in &deg;C (no steam tables)'],
          ['P<sub>sat</sub>', 'saturation pressure in kPa']
        ]
      },
      {
        id: 'pp-th-hg-approx',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Saturated Vapor Enthalpy (Approx.)',
        latex: String.raw`h_g = 2500.9 + 1.82\,t_{\text{sat}}`,
        fallbackHtml: 'h<sub>g</sub> = 2500.9 + 1.82 t<sub>sat</sub>',
        legend: [
          ['h<sub>g</sub>', 'saturated vapor enthalpy in kJ/kg (valid &minus;10 to 50 &deg;C)'],
          ['English / h<sub>f</sub>', 'Btu/lb (15&ndash;120 &deg;F): 1060.9 + 0.435 t<sub>sat</sub> | h<sub>f</sub> &approx; 4.187 t<sub>sat</sub> (&deg;C)']
        ]
      },
      {
        id: 'pp-th-water-rho',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Water Density vs. Temperature',
        latex: String.raw`\rho = 1000 - \frac{(t - 4)^2}{180}`,
        fallbackHtml: '&rho; = 1000 &minus; (t &minus; 4)&sup2; / 180',
        legend: [
          ['&rho;', 'approximate liquid water density in kg/m³ (peaks at 4 &deg;C)'],
          ['t', 'water temperature in &deg;C']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-th-pabs': { P_abs: 'c1', P_atm: 'c2', P_gage: 'c4' },
      'pp-th-temp-f': { F: 'c1', C: 'c2' },
      'pp-th-temp-k': { K: 'c1', C: 'c2' },
      'pp-th-temp-r': { R: 'c1', F: 'c2' },
      'pp-th-spec-vol': { v: 'c1', V: 'c2', m: 'c4' },
      'pp-th-sg': { SG: 'c1' },
      'pp-th-enthalpy': { H: 'c1', U: 'c2', P: 'c4' },
      'pp-th-entropy': { S: 'c1', Q: 'c2', T: 'c4' },
      'pp-th-spec-heat-q': { c: 'c1', Q: 'c2', m: 'c4' },
      'pp-th-ideal-gas': { P: 'c1', V: 'c2', T: 'c4' },
      'pp-th-combined-gas': { P_1: 'c1', V_1: 'c2', T_1: 'c4' },
      'pp-th-dalton': { P_T: 'c1', P_1: 'c2', P_2: 'c4' },
      'pp-th-r-cp-cv': { R: 'c1', C_p: 'c2', C_v: 'c4' },
      'pp-th-k-ratio': { k: 'c1', C_p: 'c2', C_v: 'c4' },
      'pp-th-cv': { C_v: 'c1', R: 'c2', k: 'c4' },
      'pp-th-cp': { C_p: 'c1', R: 'c2', k: 'c4' },
      'pp-th-sfee': { Q: 'c1', W: 'c2', H_1: 'c4' },
      'pp-th-wnf': { W_nf: 'c1', P: 'c2', V: 'c4' },
      'pp-th-wsf': { W_sf: 'c1', V: 'c2', P: 'c4' },
      'pp-th-carnot-e': { e: 'c1', T_H: 'c2', T_L: 'c4' },
      'pp-th-cop-r': { COP_R: 'c1', T_L: 'c2', T_H: 'c4' },
      'pp-th-cop-hp': { COP_HP: 'c1', T_H: 'c2', T_L: 'c4' },
      'pp-th-isometric': { Q: 'c1', C_v: 'c2', m: 'c4' },
      'pp-th-isobaric': { Q: 'c1', C_p: 'c2', m: 'c4' },
      'pp-th-isothermal': { W_nf: 'c1', T: 'c2', V_2: 'c4' },
      'pp-th-isentropic-tpv': { T_2: 'c1', P_2: 'c2', k: 'c4' },
      'pp-th-isentropic-w': { W_nf: 'c1', k: 'c2', T_2: 'c4' },
      'pp-th-polytropic-w': { W_nf: 'c1', n: 'c2', T_2: 'c4' },
      'pp-th-polytropic-cn': { C_n: 'c1', k: 'c2', n: 'c4' },
      'pp-th-wet-steam': { h: 'c1', x: 'c2', h_f: 'c4' },
      'pp-th-steam-quality': { x: 'c1', m_g: 'c2', m_f: 'c4' },
      'pp-th-subcool': { t_sat: 'c1', t_a: 'c2' },
      'pp-th-superheat': { t_a: 'c1', t_sat: 'c2' },
      'pp-th-eta-exp': { h_1: 'c1', h_2: 'c2' },
      'pp-th-eta-comp': { h_1: 'c1', h_2: 'c2' },
      'pp-th-tsat-approx': { t_sat: 'c1', P_sat: 'c2' },
      'pp-th-hg-approx': { h_g: 'c1', t_sat: 'c2' },
      'pp-th-water-rho': { t: 'c1' }
    },
    breakdowns: {
      'pp-th-pabs': { latex: String.raw`P_{\text{abs}} = \underbrace{P_{\text{atm}}}_{\text{101.325 kPa}} + P_{\text{gage}} \quad\text{or}\quad P_{\text{atm}} - P_{\text{vac}}`, fallback: 'Add gage pressure above atmosphere; subtract vacuum pressure below atmosphere' },
      'pp-th-temp-f': { latex: String.raw`{}^\circ\text{C} = \frac{5}{9}({}^\circ\text{F} - 32),\qquad \Delta T_F = \frac{9}{5}\Delta T_C`, fallback: '180 °F span equals 100 °C span (ratio 9/5) with freezing offset at 32 °F' },
      'pp-th-temp-k': { latex: String.raw`0\text{ K} = -273^\circ\text{C}\;(\text{exact } -273.15^\circ\text{C})`, fallback: 'Add 273 to Celsius before using gas laws, Carnot, or entropy' },
      'pp-th-temp-r': { latex: String.raw`0^\circ\text{R} = -460^\circ\text{F}\;(\text{exact } -459.67^\circ\text{F})`, fallback: 'Add 460 to Fahrenheit before using English gas laws or Carnot' },
      'pp-th-spec-vol': { latex: String.raw`v \cdot \rho = \frac{V}{m}\cdot\frac{m}{V} = 1`, fallback: 'Specific volume and density are exact reciprocals' },
      'pp-th-sg': { latex: String.raw`\rho_{\text{sub}} = SG \cdot \rho_{\text{std}},\qquad \gamma_{\text{sub}} = SG \cdot \gamma_{\text{std}}`, fallback: 'Dimensionless ratio relative to water (liquids) or air (gases)' },
      'pp-th-enthalpy': { latex: String.raw`H = \underbrace{U}_{\text{internal energy}} + \underbrace{PV}_{\text{flow work}}`, fallback: 'Enthalpy packages internal energy plus boundary flow work PV' },
      'pp-th-entropy': { latex: String.raw`\Delta S = \int \frac{\delta Q_{\text{rev}}}{T} \quad(T\text{ in K or }{}^\circ\text{R})`, fallback: 'Entropy change equals reversible heat divided by absolute temperature' },
      'pp-th-spec-heat-q': { latex: String.raw`Q = m c \Delta T \quad(\text{sensible heat, no phase change})`, fallback: 'Energy required to raise unit mass by 1 degree' },
      'pp-th-ideal-gas': { latex: String.raw`\underbrace{P}_{\text{kPa}}\underbrace{V}_{\text{m}^3} = \underbrace{m}_{\text{kg}}\underbrace{R}_{\text{kJ/kg}\cdot\text{K}}\underbrace{T}_{\text{K}}`, fallback: 'kPa × m³ = kJ matches kg × kJ/(kg·K) × K directly' },
      'pp-th-combined-gas': { latex: String.raw`\frac{PV}{T} = mR = \text{const. (fixed mass ideal gas)}`, fallback: 'Drop whichever property is constant to recover Boyle, Charles, or Gay-Lussac' },
      'pp-th-dalton': { latex: String.raw`P_T = \sum P_i = \frac{RT}{V}\sum n_i`, fallback: 'Each ideal gas exerts its own pressure independently as if alone in V' },
      'pp-th-r-cp-cv': { latex: String.raw`C_p = C_v + \underbrace{R}_{\text{expansion work per kg}\cdot\text{K}}`, fallback: 'Heating at constant pressure does extra expansion work PΔV = mRΔT' },
      'pp-th-k-ratio': { latex: String.raw`k = \frac{C_p}{C_v} = \frac{C_v + R}{C_v} = 1 + \frac{R}{C_v} > 1`, fallback: 'Ratio of constant-pressure to constant-volume specific heat (1.4 for air)' },
      'pp-th-cv': { latex: String.raw`C_p - C_v = R \implies C_v(k - 1) = R \implies C_v = \frac{R}{k - 1}`, fallback: 'Divide R by (k − 1) to get Cv directly' },
      'pp-th-cp': { latex: String.raw`C_p = k C_v = \frac{kR}{k - 1}`, fallback: 'Multiply Cv by k to get Cp directly' },
      'pp-th-sfee': { latex: String.raw`\text{Total Energy In} = \text{Total Energy Out} \quad(\text{steady open system})`, fallback: 'Everything entering the control volume equals everything leaving' },
      'pp-th-wnf': { latex: String.raw`W_{nf} = \int_1^2 P\,dV = \text{area beneath } P\text{-}V \text{ curve}`, fallback: 'Closed-system boundary work; positive for expansion (V2 > V1)' },
      'pp-th-wsf': { latex: String.raw`W_{sf} = -\int_1^2 V\,dP = \text{area to left of } P\text{-}V \text{ curve}`, fallback: 'Open-system shaft work; positive for pressure drop (P1 > P2)' },
      'pp-th-carnot-e': { latex: String.raw`e_{\text{Carnot}} = 1 - \frac{T_L}{T_H} = \frac{T_H - T_L}{T_H}`, fallback: 'Absolute upper ceiling for any heat engine between TH and TL' },
      'pp-th-cop-r': { latex: String.raw`COP_R = \frac{\text{desired cooling } Q_L}{\text{work input } W} = \frac{T_L}{T_H - T_L}`, fallback: 'Smaller temperature lift (TH − TL) produces higher cooling COP' },
      'pp-th-cop-hp': { latex: String.raw`COP_{HP} = \frac{T_H}{T_H - T_L} = \frac{T_L + (T_H - T_L)}{T_H - T_L} = COP_R + 1`, fallback: 'Heat pump delivers both cold-side heat and compressor input (+1)' },
      'pp-th-isometric': { latex: String.raw`V = c \implies W_{nf} = 0 \implies Q = \Delta U = mC_v\Delta T`, fallback: 'Rigid tank has zero moving boundary, so all heat goes to ΔU' },
      'pp-th-isobaric': { latex: String.raw`P = c \implies Q = \Delta U + P\Delta V = \Delta H = mC_p\Delta T`, fallback: 'Constant-pressure heat covers both ΔU and expansion work PΔV' },
      'pp-th-isothermal': { latex: String.raw`T = c \implies \Delta U = 0 \implies Q = W = P_1 V_1\ln\!\left(\frac{P_1}{P_2}\right)`, fallback: 'Zero internal energy change means heat added converts 100% into work' },
      'pp-th-isentropic-tpv': { latex: String.raw`PV^k = c \text{ and } PV = mRT \implies \frac{T_2}{T_1} = \left(\frac{V_1}{V_2}\right)^{k-1}`, fallback: 'Combine PV^k = c with ideal gas law to eliminate P or V' },
      'pp-th-isentropic-w': { latex: String.raw`Q = 0 \implies W_{nf} = -\Delta U = \frac{P_2 V_2 - P_1 V_1}{1 - k}`, fallback: 'Adiabatic expansion work comes strictly from internal energy drop' },
      'pp-th-polytropic-w': { latex: String.raw`W_{nf} = \frac{P_2 V_2 - P_1 V_1}{1 - n} = \frac{mR(T_2 - T_1)}{1 - n}`, fallback: 'Replace k with general exponent n; steady-flow work is n × W_nf' },
      'pp-th-polytropic-cn': { latex: String.raw`Q = \Delta U + W_{nf} = m\underbrace{C_v\frac{k - n}{1 - n}}_{C_n}\Delta T`, fallback: 'Combines ΔU and polytropic work into one effective specific heat Cn' },
      'pp-th-wet-steam': { latex: String.raw`h = \underbrace{h_f}_{\text{sat. liquid}} + \underbrace{x}_{\text{vapor share}}\underbrace{(h_g - h_f)}_{h_{fg}}`, fallback: 'Linear interpolation across the vapor dome from x = 0 to x = 1' },
      'pp-th-steam-quality': { latex: String.raw`x = \frac{m_g}{m_t},\qquad y = \frac{m_f}{m_t},\qquad x + y = 1`, fallback: 'Vapor mass fraction of a two-phase wet mixture' },
      'pp-th-subcool': { latex: String.raw`{}^\circ SC = t_{\text{sat}}(P_a) - t_a > 0 \quad(\text{compressed liquid})`, fallback: 'Degrees below boiling temperature at the same pressure' },
      'pp-th-superheat': { latex: String.raw`{}^\circ SH = t_a - t_{\text{sat}}(P_a) > 0 \quad(\text{superheated vapor})`, fallback: 'Degrees above boiling temperature at the same pressure' },
      'pp-th-eta-exp': { latex: String.raw`\eta_{\text{exp}} = \frac{\text{actual drop } (h_1 - h_{2'})}{\text{ideal drop } (h_1 - h_2)} \le 1`, fallback: 'Friction reduces actual enthalpy drop in turbines and nozzles' },
      'pp-th-eta-comp': { latex: String.raw`\eta_{\text{comp}} = \frac{\text{ideal rise } (h_2 - h_1)}{\text{actual rise } (h_{2'} - h_1)} \le 1`, fallback: 'Friction increases actual work required by compressors and pumps' },
      'pp-th-tsat-approx': { latex: String.raw`\text{Modified Lilley: solves } t_{\text{sat}}\;(^\circ\text{C}) \text{ directly from } P_{\text{sat}}\;(\text{kPa})`, fallback: 'Empirical Antoine-type approximation when steam tables are unavailable' },
      'pp-th-hg-approx': { latex: String.raw`h_g \approx \underbrace{2500.9}_{h_g\text{ at }0^\circ\text{C}} + 1.82\,t_{\text{sat}}\;\;(\text{kJ/kg})`, fallback: 'Linear fit for low-temperature saturated steam (−10 to 50 °C)' },
      'pp-th-water-rho': { latex: String.raw`\text{Peaks at } t = 4^\circ\text{C}\;(\rho = 1000\text{ kg/m}^3) \text{ and drops symmetrically}`, fallback: 'Quadratic approximation for liquid water density vs. °C' }
    },
    notes: {
      'pp-th-pabs': { intuition: 'Absolute pressure starts from zero vacuum. Atmospheric air adds 101.325 kPa (14.7 psi) at sea level.', trap: 'Vacuum readings are BELOW atmospheric: always subtract P_vac from P_atm.' },
      'pp-th-temp-f': { intuition: 'Water freezes at 0 °C = 32 °F and boils at 100 °C = 212 °F, giving a 9/5 degree size ratio.', trap: 'Never add 32 when converting a temperature DIFFERENCE ΔT.' },
      'pp-th-temp-k': { intuition: 'Kelvin shifts the zero point to absolute zero (−273 °C) while keeping the exact same degree size as Celsius.', trap: 'Always convert °C to K before plugging into PV = mRT, Carnot, or ΔS.' },
      'pp-th-temp-r': { intuition: 'Rankine shifts Fahrenheit to absolute zero (−460 °F) with identical step size to °F.', trap: 'Do not mix +273 (for °C→K) with +460 (for °F→°R).' },
      'pp-th-spec-vol': { intuition: 'Specific volume v is volume per unit mass—the exact reciprocal of density ρ.', trap: 'Check steam-table units: liquid v_f is tiny (~0.001 m³/kg) while vapor v_g can be huge.' },
      'pp-th-sg': { intuition: 'Specific gravity compares a fluid against standard water (liquids) or air (gases) without carrying units.', trap: 'Standard reference is water (1000 kg/m³) for liquids, NOT for gases (gases reference air).' },
      'pp-th-enthalpy': { intuition: 'Open systems continuously push fluid across boundaries, so H = U + PV bundles internal energy and flow work together.', trap: 'Watch units: P in kPa times v in m³/kg equals kJ/kg directly; P in Pa gives J/kg.' },
      'pp-th-entropy': { intuition: 'Entropy tracks energy quality/dispersal: heat added raises S, heat rejected lowers S, and friction always generates extra entropy.', trap: 'Temperature T in the denominator MUST be absolute (K or °R).' },
      'pp-th-spec-heat-q': { intuition: 'Sensible heat changes temperature without melting or boiling; water has an unusually high Cp = 4.187 kJ/kg·K.', trap: 'Do not use mcΔT across a phase change—add latent heat m·h_fg separately.' },
      'pp-th-ideal-gas': { intuition: 'Links pressure, volume, mass, and temperature for gases far from liquefaction. Remember R_air = 0.287 kJ/kg·K.', trap: 'Never plug gage pressure or °C/°F into PV = mRT.' },
      'pp-th-combined-gas': { intuition: 'For any closed fixed mass of ideal gas, PV/T stays constant between state 1 and state 2.', trap: 'Cancel constant terms only AFTER confirming P and T are absolute.' },
      'pp-th-dalton': { intuition: 'In moist air or flue gas mixtures, total pressure is simply the sum of each gas\'s partial pressure.', trap: 'Partial pressure ratio P_i/P_T equals MOLE fraction (volume fraction), NOT mass fraction.' },
      'pp-th-r-cp-cv': { intuition: 'Cp exceeds Cv by R because an ideal gas heated at constant pressure expands and performs work PΔV = mRΔT.', trap: 'Valid for ideal gases only—incompressible liquids and solids have Cp ≈ Cv.' },
      'pp-th-k-ratio': { intuition: 'The adiabatic index k measures molecular degrees of freedom: ~1.67 monatomic, 1.40 diatomic (air), ~1.30 polyatomic.', trap: 'k is always strictly greater than 1.' },
      'pp-th-cv': { intuition: 'Computes Cv from R and k alone—and ΔU = mCvΔT holds for EVERY ideal-gas process, even when volume changes.', trap: 'Use Cv (not Cp) whenever computing internal energy change ΔU.' },
      'pp-th-cp': { intuition: 'Computes Cp from R and k—and ΔH = mCpΔT holds for EVERY ideal-gas process, even when pressure changes.', trap: 'Use Cp (not Cv) whenever computing enthalpy change ΔH.' },
      'pp-th-sfee': { intuition: 'Draw a box around any turbine, pump, compressor, or nozzle: total energy rate in equals total energy rate out.', trap: 'When keeping kinetic energy in kJ/kg, divide v² by 2000 (not 2) so J/kg matches kJ/kg.' },
      'pp-th-wnf': { intuition: 'Visualized as the vertical strip area beneath the process curve on a P-V diagram.', trap: 'Applies to closed (non-flow) systems like piston-cylinders, NOT open steady-flow turbines.' },
      'pp-th-wsf': { intuition: 'Visualized as the horizontal strip area to the left of the process curve on a P-V diagram.', trap: 'Notice the leading minus sign: pressure DROP (dP < 0) produces positive shaft work output.' },
      'pp-th-carnot-e': { intuition: 'Only depends on the hot and cold reservoir temperatures—no real engine can beat Carnot between the same two temperatures.', trap: 'Temperatures TH and TL MUST be absolute (K or °R), never °C or °F.' },
      'pp-th-cop-r': { intuition: 'Cooling COP can easily exceed 1 (often 3–6) because it moves existing heat rather than creating it.', trap: 'Place the COLD temperature TL in the numerator for a refrigerator.' },
      'pp-th-cop-hp': { intuition: 'The same reversible machine used for heating always has COP_HP = COP_R + 1 because compressor work also ends up as heat.', trap: 'Place the HOT temperature TH in the numerator for a heat pump.' },
      'pp-th-isometric': { intuition: 'With walls rigid (dV = 0), no boundary work occurs so all heat enters internal energy ΔU.', trap: 'For steady flow at constant V (like a pump), W_sf = V(P1 − P2) is NOT zero even though W_nf = 0.' },
      'pp-th-isobaric': { intuition: 'At constant pressure, added heat raises internal energy AND pushes the piston out, equaling total enthalpy change ΔH.', trap: 'Do not confuse W_nf = P(V2 − V1) with W_sf = 0 (no pressure drop).' },
      'pp-th-isothermal': { intuition: 'Constant T means ΔU = ΔH = 0 for an ideal gas, so work output equals heat added identically.', trap: 'Check ratio order: ln(V2/V1) = ln(P1/P2) — swapping P1 and P2 flips the sign.' },
      'pp-th-isentropic-tpv': { intuition: 'Relates T, P, and V along a reversible adiabatic (s = c) curve; replace k with n for polytropic PV^n = c.', trap: 'Mind the exponents: (V1/V2)^(k−1) flips indices vs. (P2/P1)^((k−1)/k).' },
      'pp-th-isentropic-w': { intuition: 'Since Q = 0, expansion cools the gas (T2 < T1) and both numerator and denominator (1 − k) are negative, giving positive work.', trap: 'Denominator is (1 − k), NOT (k − 1), when numerator is (T2 − T1); W_sf = k·W_nf.' },
      'pp-th-polytropic-w': { intuition: 'Generalizes non-flow work for real cooled/heated compressions and expansions with PV^n = c.', trap: 'Breaks down at n = 1 (0/0)—use isothermal mRT ln(V2/V1) when n = 1.' },
      'pp-th-polytropic-cn': { intuition: 'Lets you compute polytropic heat Q = mCnΔT and entropy ΔS = mCn ln(T2/T1) in one step.', trap: 'Cn is negative whenever 1 < n < k (e.g., water-cooled air compression cools out heat while T still rises).' },
      'pp-th-wet-steam': { intuition: 'Always locate the state first against t_sat / P_sat; inside the dome, interpolate linearly with quality x.', trap: 'Use h_fg = h_g − h_f (NOT h_g) next to quality x.' },
      'pp-th-steam-quality': { intuition: 'Quality x = 0 is saturated liquid, x = 1 is saturated vapor, and 0 < x < 1 is wet steam.', trap: 'Moisture content y is the liquid fraction (1 − x)—do not plug moisture y where quality x belongs.' },
      'pp-th-subcool': { intuition: 'Measures how many degrees below boiling point a compressed liquid sits at its current pressure.', trap: 'A liquid is subcooled when t_a < t_sat OR P_a > P_sat.' },
      'pp-th-superheat': { intuition: 'Measures how many degrees above saturation a dry vapor has been heated—protecting turbine blades from moisture.', trap: 'A vapor is superheated when t_a > t_sat OR P_a < P_sat.' },
      'pp-th-eta-exp': { intuition: 'Compares actual turbine enthalpy drop (h1 − h2\') against ideal isentropic drop (h1 − h2).', trap: 'Actual exit h2\' is ALWAYS higher than ideal h2 due to internal friction reheat.' },
      'pp-th-eta-comp': { intuition: 'Compares ideal minimum compression work (h2 − h1) against actual larger work input (h2\' − h1).', trap: 'Never invert the fraction—compression efficiency places ideal Δh on top so η ≤ 1.' },
      'pp-th-tsat-approx': { intuition: 'Handy board-exam fallback to estimate steam saturation temperature without tables.', trap: 'Strictly requires P_sat in kPa and returns t_sat in °C.' },
      'pp-th-hg-approx': { intuition: 'Quick low-temperature saturated steam enthalpy used heavily in psychrometrics and chilled water.', trap: 'Valid only from −10 °C to 50 °C (English form 1060.9 + 0.435 t_F is 15 to 120 °F).' },
      'pp-th-water-rho': { intuition: 'Captures water\'s anomalous density maximum of 1000 kg/m³ at 4 °C.', trap: 'Input temperature t must be in °C, returning density in kg/m³.' }
    },
    examples: {
      'pp-th-pabs': { prompt: 'Condenser reads 60 kPa vacuum at 101.325 kPa atm. Find P_abs.', given: [['P_atm', '101.325 kPa'], ['P_vac', '60 kPa']], steps: [String.raw`P_{\text{abs}} = 101.325 - 60 = 41.325\text{ kPa}`], results: [{ label: 'P_abs', text: '41.325 kPa' }] },
      'pp-th-temp-f': { prompt: 'Convert 25 °C to °F.', given: [['°C', '25']], steps: [String.raw`{}^\circ\text{F} = \frac{9}{5}(25) + 32 = 45 + 32 = 77^\circ\text{F}`], results: [{ label: 'Temp', text: '77 °F' }] },
      'pp-th-temp-k': { prompt: 'Convert 27 °C to Kelvin.', given: [['°C', '27']], steps: [String.raw`K = 27 + 273 = 300\text{ K}`], results: [{ label: 'Temp', text: '300 K' }] },
      'pp-th-temp-r': { prompt: 'Convert 80 °F to Rankine.', given: [['°F', '80']], steps: [String.raw`{}^\circ\text{R} = 80 + 460 = 540^\circ\text{R}`], results: [{ label: 'Temp', text: '540 °R' }] },
      'pp-th-spec-vol': { prompt: 'Gas density is ρ = 1.25 kg/m³. Find specific volume v.', given: [['ρ', '1.25 kg/m³']], steps: [String.raw`v = \frac{1}{1.25} = 0.80\text{ m}^3/\text{kg}`], results: [{ label: 'v', text: '0.80 m³/kg' }] },
      'pp-th-sg': { prompt: 'Oil has density 850 kg/m³. Find its specific gravity.', given: [['ρ_sub', '850'], ['ρ_water', '1000']], steps: [String.raw`SG = \frac{850}{1000} = 0.85`], results: [{ label: 'SG', text: '0.85' }] },
      'pp-th-enthalpy': { prompt: 'Gas has u = 200 kJ/kg, P = 300 kPa, v = 0.25 m³/kg. Find h.', given: [['u', '200'], ['P', '300 kPa'], ['v', '0.25']], steps: [String.raw`h = 200 + 300(0.25) = 275\text{ kJ/kg}`], results: [{ label: 'h', text: '275 kJ/kg' }] },
      'pp-th-entropy': { prompt: '600 kJ is added reversibly at constant 300 K. Find ΔS.', given: [['ΔQ', '600 kJ'], ['T', '300 K']], steps: [String.raw`\Delta S = \frac{600}{300} = 2.0\text{ kJ/K}`], results: [{ label: 'ΔS', text: '2.0 kJ/K' }] },
      'pp-th-spec-heat-q': { prompt: 'Heat 5 kg water (c = 4.187) by ΔT = 20 °C. Find Q.', given: [['m', '5 kg'], ['c', '4.187'], ['ΔT', '20 K']], steps: [String.raw`Q = 5(4.187)(20) = 418.7\text{ kJ}`], results: [{ label: 'Q', text: '418.7 kJ' }] },
      'pp-th-ideal-gas': { prompt: 'Find mass of air in 2 m³ at 200 kPa and 300 K (R = 0.287).', given: [['P', '200 kPa'], ['V', '2 m³'], ['T', '300 K']], steps: [String.raw`m = \frac{200(2)}{0.287(300)} = 4.65\text{ kg}`], results: [{ label: 'Mass m', text: '4.65 kg' }] },
      'pp-th-combined-gas': { prompt: 'Gas at 100 kPa, 2 m³, 300 K is compressed to 1 m³ at 600 K. Find P2.', given: [['P1V1/T1', '200/300'], ['V2, T2', '1, 600']], steps: [String.raw`P_2 = 100\left(\frac{2}{1}\right)\left(\frac{600}{300}\right) = 400\text{ kPa}`], results: [{ label: 'P2', text: '400 kPa' }] },
      'pp-th-dalton': { prompt: 'Tank holds N2 at 79 kPa and O2 at 21 kPa. Find total pressure.', given: [['P_N2', '79 kPa'], ['P_O2', '21 kPa']], steps: [String.raw`P_T = 79 + 21 = 100\text{ kPa}`], results: [{ label: 'P_T', text: '100 kPa' }] },
      'pp-th-r-cp-cv': { prompt: 'Air has Cp = 1.005 and Cv = 0.718 kJ/kg·K. Find R.', given: [['Cp', '1.005'], ['Cv', '0.718']], steps: [String.raw`R = 1.005 - 0.718 = 0.287\text{ kJ/kg}\cdot\text{K}`], results: [{ label: 'R', text: '0.287 kJ/kg·K' }] },
      'pp-th-k-ratio': { prompt: 'Find k for air with Cp = 1.005 and Cv = 0.718.', given: [['Cp', '1.005'], ['Cv', '0.718']], steps: [String.raw`k = \frac{1.005}{0.718} = 1.40`], results: [{ label: 'k', text: '1.40' }] },
      'pp-th-cv': { prompt: 'Find Cv for air with R = 0.287 and k = 1.4.', given: [['R', '0.287'], ['k', '1.4']], steps: [String.raw`C_v = \frac{0.287}{1.4 - 1} = 0.7175\text{ kJ/kg}\cdot\text{K}`], results: [{ label: 'Cv', text: '0.718 kJ/kg·K' }] },
      'pp-th-cp': { prompt: 'Find Cp for air with R = 0.287 and k = 1.4.', given: [['R', '0.287'], ['k', '1.4']], steps: [String.raw`C_p = \frac{1.4(0.287)}{1.4 - 1} = 1.0045\text{ kJ/kg}\cdot\text{K}`], results: [{ label: 'Cp', text: '1.005 kJ/kg·K' }] },
      'pp-th-sfee': { prompt: 'Adiabatic turbine expands steam from h1 = 3200 to h2 = 2400 kJ/kg (neglect KE, PE). Find w.', given: [['h1', '3200'], ['h2', '2400']], steps: [String.raw`w = h_1 - h_2 = 3200 - 2400 = 800\text{ kJ/kg}`], results: [{ label: 'Work w', text: '800 kJ/kg' }] },
      'pp-th-wnf': { prompt: 'Gas expands at constant P = 200 kPa from 0.2 to 0.5 m³. Find W_nf.', given: [['P', '200 kPa'], ['ΔV', '0.3 m³']], steps: [String.raw`W_{nf} = 200(0.5 - 0.2) = 60\text{ kJ}`], results: [{ label: 'W_nf', text: '60 kJ' }] },
      'pp-th-wsf': { prompt: 'Water pump (v = 0.001 m³/kg) raises pressure from 100 to 1100 kPa. Find w_sf.', given: [['v', '0.001'], ['P1 − P2', '−1000 kPa']], steps: [String.raw`w_{sf} = 0.001(100 - 1100) = -1.0\text{ kJ/kg (work in)}`], results: [{ label: 'w_sf', text: '−1.0 kJ/kg' }] },
      'pp-th-carnot-e': { prompt: 'Carnot engine operates between 900 K and 300 K. Find efficiency e.', given: [['TH', '900 K'], ['TL', '300 K']], steps: [String.raw`e = \frac{900 - 300}{900} = 66.67\%`], results: [{ label: 'e', text: '66.67%' }] },
      'pp-th-cop-r': { prompt: 'Carnot refrigerator runs between 260 K and 310 K. Find COP_R.', given: [['TL', '260 K'], ['TH', '310 K']], steps: [String.raw`COP_R = \frac{260}{310 - 260} = 5.2`], results: [{ label: 'COP_R', text: '5.2' }] },
      'pp-th-cop-hp': { prompt: 'Carnot heat pump runs between 260 K and 310 K. Find COP_HP.', given: [['TL', '260 K'], ['TH', '310 K']], steps: [String.raw`COP_{HP} = \frac{310}{310 - 260} = 6.2`], results: [{ label: 'COP_HP', text: '6.2' }] },
      'pp-th-isometric': { prompt: 'Heat 2 kg air at constant volume by ΔT = 50 K (Cv = 0.718). Find Q.', given: [['m', '2 kg'], ['Cv', '0.718'], ['ΔT', '50 K']], steps: [String.raw`Q = 2(0.718)(50) = 71.8\text{ kJ}`], results: [{ label: 'Q', text: '71.8 kJ' }] },
      'pp-th-isobaric': { prompt: 'Heat 2 kg air at constant pressure by ΔT = 50 K (Cp = 1.005). Find Q.', given: [['m', '2 kg'], ['Cp', '1.005'], ['ΔT', '50 K']], steps: [String.raw`Q = 2(1.005)(50) = 100.5\text{ kJ}`], results: [{ label: 'Q', text: '100.5 kJ' }] },
      'pp-th-isothermal': { prompt: 'Air at P1V1 = 50 kJ expands isothermally to twice its volume. Find W.', given: [['P1V1', '50 kJ'], ['V2/V1', '2']], steps: [String.raw`W = 50\ln(2) = 34.66\text{ kJ}`], results: [{ label: 'W', text: '34.66 kJ' }] },
      'pp-th-isentropic-tpv': { prompt: 'Air at 300 K is compressed isentropically with V1/V2 = 8 (k = 1.4). Find T2.', given: [['T1', '300 K'], ['V1/V2', '8'], ['k', '1.4']], steps: [String.raw`T_2 = 300(8)^{0.4} = 689.2\text{ K}`], results: [{ label: 'T2', text: '689.2 K' }] },
      'pp-th-isentropic-w': { prompt: '1 kg air (R = 0.287, k = 1.4) expands isentropically from 600 K to 400 K. Find W_nf.', given: [['mR', '0.287'], ['T2 − T1', '−200 K']], steps: [String.raw`W_{nf} = \frac{0.287(-200)}{1 - 1.4} = 143.5\text{ kJ}`], results: [{ label: 'W_nf', text: '143.5 kJ' }] },
      'pp-th-polytropic-w': { prompt: '1 kg air (R = 0.287) expands via PV^1.3 = c from 600 K to 450 K. Find W_nf.', given: [['mR', '0.287'], ['ΔT', '−150 K'], ['n', '1.3']], steps: [String.raw`W_{nf} = \frac{0.287(-150)}{1 - 1.3} = 143.5\text{ kJ}`], results: [{ label: 'W_nf', text: '143.5 kJ' }] },
      'pp-th-polytropic-cn': { prompt: 'Air (k = 1.4, Cv = 0.718) undergoes PV^1.3 = c. Find Cn.', given: [['k', '1.4'], ['n', '1.3'], ['Cv', '0.718']], steps: [String.raw`C_n = 0.718\left(\frac{1.4 - 1.3}{1 - 1.3}\right) = -0.239\text{ kJ/kg}\cdot\text{K}`], results: [{ label: 'Cn', text: '−0.239 kJ/kg·K' }] },
      'pp-th-wet-steam': { prompt: 'Wet steam has x = 0.85, hf = 500, hfg = 2200 kJ/kg. Find h.', given: [['x', '0.85'], ['hf', '500'], ['hfg', '2200']], steps: [String.raw`h = 500 + 0.85(2200) = 2370\text{ kJ/kg}`], results: [{ label: 'h', text: '2370 kJ/kg' }] },
      'pp-th-steam-quality': { prompt: 'Mixture holds 1.5 kg liquid and 8.5 kg vapor. Find quality x.', given: [['mf', '1.5 kg'], ['mg', '8.5 kg']], steps: [String.raw`x = \frac{8.5}{1.5 + 8.5} = 0.85 = 85\%`], results: [{ label: 'Quality x', text: '85%' }] },
      'pp-th-subcool': { prompt: 'Water at 80 °C sits at 1 atm (t_sat = 100 °C). Find °SC.', given: [['t_sat', '100 °C'], ['t_a', '80 °C']], steps: [String.raw`{}^\circ SC = 100 - 80 = 20^\circ\text{C}`], results: [{ label: '°SC', text: '20 °C' }] },
      'pp-th-superheat': { prompt: 'Steam at 260 °C sits at P where t_sat = 180 °C. Find °SH.', given: [['t_a', '260 °C'], ['t_sat', '180 °C']], steps: [String.raw`{}^\circ SH = 260 - 180 = 80^\circ\text{C}`], results: [{ label: '°SH', text: '80 °C' }] },
      'pp-th-eta-exp': { prompt: 'Turbine ideal drop is 800 kJ/kg; actual drop is 680 kJ/kg. Find η_exp.', given: [['Actual', '680'], ['Ideal', '800']], steps: [String.raw`\eta_{\text{exp}} = \frac{680}{800} = 85\%`], results: [{ label: 'η_exp', text: '85%' }] },
      'pp-th-eta-comp': { prompt: 'Compressor ideal rise is 200 kJ/kg; actual rise is 250 kJ/kg. Find η_comp.', given: [['Ideal', '200'], ['Actual', '250']], steps: [String.raw`\eta_{\text{comp}} = \frac{200}{250} = 80\%`], results: [{ label: 'η_comp', text: '80%' }] },
      'pp-th-tsat-approx': { prompt: 'Estimate t_sat at P_sat = 101.325 kPa via Modified Lilley.', given: [['1.638 P', '165.97'], ['ln', '5.1118']], steps: [String.raw`t_{\text{sat}} = \frac{237.7(5.1118)}{17.27 - 5.1118} = 99.9^\circ\text{C}`], results: [{ label: 't_sat', text: '99.9 °C' }] },
      'pp-th-hg-approx': { prompt: 'Estimate hg of saturated steam at 25 °C.', given: [['t_sat', '25 °C']], steps: [String.raw`h_g = 2500.9 + 1.82(25) = 2546.4\text{ kJ/kg}`], results: [{ label: 'hg', text: '2546.4 kJ/kg' }] },
      'pp-th-water-rho': { prompt: 'Estimate water density at t = 40 °C.', given: [['t', '40 °C']], steps: [String.raw`\rho = 1000 - \frac{(40 - 4)^2}{180} = 1000 - 7.2 = 992.8\text{ kg/m}^3`], results: [{ label: 'ρ', text: '992.8 kg/m³' }] }
    },
    drills: {
      'pp-th-pabs': { prompt: String.raw`P_{\text{abs}} = P_{\text{atm}} \pm \boxed{?}`, answer: String.raw`P_{\text{gage}}`, distractors: [String.raw`P_T`, String.raw`RT`, String.raw`\rho g`] },
      'pp-th-temp-f': { prompt: String.raw`{}^\circ\text{F} = \boxed{?}\,{}^\circ\text{C} + 32`, answer: String.raw`\frac{9}{5}`, distractors: [String.raw`\frac{5}{9}`, String.raw`2`, String.raw`\frac{4}{5}`] },
      'pp-th-temp-k': { prompt: String.raw`K = {}^\circ\text{C} + \boxed{?}`, answer: String.raw`273`, distractors: [String.raw`460`, String.raw`32`, String.raw`100`] },
      'pp-th-temp-r': { prompt: String.raw`{}^\circ\text{R} = {}^\circ\text{F} + \boxed{?}`, answer: String.raw`460`, distractors: [String.raw`273`, String.raw`32`, String.raw`212`] },
      'pp-th-spec-vol': { prompt: String.raw`v = \frac{V}{m} = \boxed{?}`, answer: String.raw`\frac{1}{\rho}`, distractors: [String.raw`\rho`, String.raw`\rho g`, String.raw`m\rho`] },
      'pp-th-sg': { prompt: String.raw`SG = \frac{\rho_{\text{sub}}}{\boxed{?}}`, answer: String.raw`\rho_{\text{std}}`, distractors: [String.raw`g`, String.raw`V`, String.raw`101.325`] },
      'pp-th-enthalpy': { prompt: String.raw`H = U + \boxed{?}`, answer: String.raw`PV`, distractors: [String.raw`TS`, String.raw`mRT`, String.raw`Q`] },
      'pp-th-entropy': { prompt: String.raw`\Delta S = \left(\frac{\Delta Q}{\boxed{?}}\right)_{\text{rev}}`, answer: String.raw`T`, distractors: [String.raw`P`, String.raw`m`, String.raw`V`] },
      'pp-th-spec-heat-q': { prompt: String.raw`c = \frac{Q}{\boxed{?}}`, answer: String.raw`m\Delta T`, distractors: [String.raw`mT`, String.raw`\Delta T`, String.raw`mP`] },
      'pp-th-ideal-gas': { prompt: String.raw`PV = \boxed{?}`, answer: String.raw`mRT`, distractors: [String.raw`mC_pT`, String.raw`mRT^2`, String.raw`mR/T`] },
      'pp-th-combined-gas': { prompt: String.raw`\frac{P_1 V_1}{T_1} = \boxed{?}`, answer: String.raw`\frac{P_2 V_2}{T_2}`, distractors: [String.raw`\frac{P_2 T_2}{V_2}`, String.raw`P_2 V_2 T_2`, String.raw`\frac{V_2 T_2}{P_2}`] },
      'pp-th-dalton': { prompt: String.raw`\text{Dalton's law:}\quad P_T = \boxed{?}`, answer: String.raw`P_1 + P_2 + \cdots + P_n`, distractors: [String.raw`P_1 P_2 \cdots P_n`, String.raw`\frac{P_1 + P_2}{2}`, String.raw`P_1 - P_2`] },
      'pp-th-r-cp-cv': { prompt: String.raw`R = \boxed{?}`, answer: String.raw`C_p - C_v`, distractors: [String.raw`C_p + C_v`, String.raw`C_p / C_v`, String.raw`C_v - C_p`] },
      'pp-th-k-ratio': { prompt: String.raw`k = \boxed{?}`, answer: String.raw`\frac{C_p}{C_v}`, distractors: [String.raw`\frac{C_v}{C_p}`, String.raw`C_p - C_v`, String.raw`C_p C_v`] },
      'pp-th-cv': { prompt: String.raw`C_v = \frac{R}{\boxed{?}}`, answer: String.raw`k - 1`, distractors: [String.raw`k + 1`, String.raw`k`, String.raw`1 - k`] },
      'pp-th-cp': { prompt: String.raw`C_p = \frac{\boxed{?}}{k - 1}`, answer: String.raw`kR`, distractors: [String.raw`R`, String.raw`R/k`, String.raw`k`] },
      'pp-th-sfee': { prompt: String.raw`PE_1 + KE_1 + H_1 + Q = \boxed{?} + PE_2 + KE_2 + H_2`, answer: String.raw`W`, distractors: [String.raw`-W`, String.raw`U_2`, String.raw`TS`] },
      'pp-th-wnf': { prompt: String.raw`W_{nf} = \int \boxed{?}`, answer: String.raw`P\,dV`, distractors: [String.raw`-V\,dP`, String.raw`T\,dS`, String.raw`V\,dP`] },
      'pp-th-wsf': { prompt: String.raw`W_{sf} = -\int \boxed{?}`, answer: String.raw`V\,dP`, distractors: [String.raw`P\,dV`, String.raw`T\,dS`, String.raw`m\,dh`] },
      'pp-th-carnot-e': { prompt: String.raw`e_{\text{Carnot}} = \frac{T_H - T_L}{\boxed{?}}`, answer: String.raw`T_H`, distractors: [String.raw`T_L`, String.raw`T_H + T_L`, String.raw`T_H T_L`] },
      'pp-th-cop-r': { prompt: String.raw`COP_R = \frac{\boxed{?}}{T_H - T_L}`, answer: String.raw`T_L`, distractors: [String.raw`T_H`, String.raw`T_H + T_L`, String.raw`1`] },
      'pp-th-cop-hp': { prompt: String.raw`COP_{HP} = COP_R + \boxed{?}`, answer: String.raw`1`, distractors: [String.raw`T_H`, String.raw`T_L`, String.raw`e`] },
      'pp-th-isometric': { prompt: String.raw`\text{Isometric } (V = c):\quad Q = \boxed{?}`, answer: String.raw`mC_v\Delta T`, distractors: [String.raw`mC_p\Delta T`, String.raw`0`, String.raw`P\Delta V`] },
      'pp-th-isobaric': { prompt: String.raw`\text{Isobaric } (P = c):\quad Q = \boxed{?}`, answer: String.raw`mC_p\Delta T`, distractors: [String.raw`mC_v\Delta T`, String.raw`0`, String.raw`mRT\ln(V_2/V_1)`] },
      'pp-th-isothermal': { prompt: String.raw`\text{Isothermal } (T = c):\quad W = mRT\,\boxed{?}`, answer: String.raw`\ln\!\left(\frac{V_2}{V_1}\right)`, distractors: [String.raw`\ln\!\left(\frac{P_2}{P_1}\right)`, String.raw`\frac{V_2 - V_1}{1 - k}`, String.raw`0`] },
      'pp-th-isentropic-tpv': { prompt: String.raw`\frac{T_2}{T_1} = \left(\frac{P_2}{P_1}\right)^{\boxed{?}}`, answer: String.raw`\frac{k - 1}{k}`, distractors: [String.raw`k - 1`, String.raw`\frac{k}{k - 1}`, String.raw`k`] },
      'pp-th-isentropic-w': { prompt: String.raw`W_{nf} = \frac{mR(T_2 - T_1)}{\boxed{?}}`, answer: String.raw`1 - k`, distractors: [String.raw`k - 1`, String.raw`k`, String.raw`k + 1`] },
      'pp-th-polytropic-w': { prompt: String.raw`W_{nf} = \frac{mR(T_2 - T_1)}{\boxed{?}}`, answer: String.raw`1 - n`, distractors: [String.raw`n - 1`, String.raw`n`, String.raw`1 + n`] },
      'pp-th-polytropic-cn': { prompt: String.raw`C_n = C_v\left(\frac{\boxed{?}}{1 - n}\right)`, answer: String.raw`k - n`, distractors: [String.raw`n - k`, String.raw`k + n`, String.raw`k - 1`] },
      'pp-th-wet-steam': { prompt: String.raw`h = h_f + \boxed{?}\,h_{fg}`, answer: String.raw`x`, distractors: [String.raw`y`, String.raw`1 - x`, String.raw`x^2`] },
      'pp-th-steam-quality': { prompt: String.raw`x = \frac{\boxed{?}}{m_f + m_g}`, answer: String.raw`m_g`, distractors: [String.raw`m_f`, String.raw`m_g - m_f`, String.raw`1`] },
      'pp-th-subcool': { prompt: String.raw`{}^\circ SC = \boxed{?}`, answer: String.raw`t_{\text{sat}} - t_a`, distractors: [String.raw`t_a - t_{\text{sat}}`, String.raw`t_{\text{sat}} + t_a`, String.raw`t_a / t_{\text{sat}}`] },
      'pp-th-superheat': { prompt: String.raw`{}^\circ SH = \boxed{?}`, answer: String.raw`t_a - t_{\text{sat}}`, distractors: [String.raw`t_{\text{sat}} - t_a`, String.raw`t_a + t_{\text{sat}}`, String.raw`t_{\text{sat}} / t_a`] },
      'pp-th-eta-exp': { prompt: String.raw`\eta_{\text{exp}} = \frac{h_1 - h_{2'}}{\boxed{?}}`, answer: String.raw`h_1 - h_2`, distractors: [String.raw`h_2 - h_1`, String.raw`h_{2'} - h_2`, String.raw`h_{2'} - h_1`] },
      'pp-th-eta-comp': { prompt: String.raw`\eta_{\text{comp}} = \frac{h_2 - h_1}{\boxed{?}}`, answer: String.raw`h_{2'} - h_1`, distractors: [String.raw`h_1 - h_{2'}`, String.raw`h_{2'} - h_2`, String.raw`h_1 - h_2`] },
      'pp-th-tsat-approx': { prompt: String.raw`t_{\text{sat}} = \frac{237.7\ln(1.638P_{\text{sat}})}{\boxed{?} - \ln(1.638P_{\text{sat}})}`, answer: String.raw`17.27`, distractors: [String.raw`237.7`, String.raw`273`, String.raw`101.3`] },
      'pp-th-hg-approx': { prompt: String.raw`h_g = 2500.9 + \boxed{?}\,t_{\text{sat}}`, answer: String.raw`1.82`, distractors: [String.raw`4.187`, String.raw`0.435`, String.raw`2.50`] },
      'pp-th-water-rho': { prompt: String.raw`\rho = 1000 - \frac{(t - \boxed{?})^2}{180}`, answer: String.raw`4`, distractors: [String.raw`0`, String.raw`20`, String.raw`100`] }
    },
    diagrams: {
      'pp-th-pabs': (p, h) => h.wrap(
        h.txt(300, 40, 'Pressure Reference Datum (1 atm = 101.325 kPa)', p.stroke, 14.5) +
        `<line x1="80" y1="310" x2="520" y2="310" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<line x1="80" y1="190" x2="520" y2="190" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="7 5"/>` +
        h.mono(515, 330, 'Absolute Zero (P_abs = 0)', p.muted, 12, 'end') +
        h.mono(515, 178, 'Atmospheric (P_atm)', p.accent, 12.5, 'end') +
        h.arrow(190, 190, 190, 95, 's', 2.6) + h.mono(190, 82, '+P_gage', p.sage, 13) +
        h.arrow(370, 190, 370, 252, 'a', 2.6) + h.mono(370, 272, '−P_vac', p.accent, 13) +
        h.pill(280, 355, 'P_abs = P_atm + P_gage = P_atm − P_vac', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-th-temp-f': (p, h) => h.wrap(
        h.txt(300, 42, 'Temperature Scales: Freezing, Boiling & Absolute Zero', p.stroke, 14.5) +
        h.box(55, 96, 110, 200, '°C', { sub: '100° / 0° / −273°', border: p.sage, color: p.sage }) +
        h.box(185, 96, 110, 200, 'K', { sub: '373 / 273 / 0', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(315, 96, 110, 200, '°F', { sub: '212° / 32° / −460°', border: p.accent, color: p.accent }) +
        h.box(445, 96, 110, 200, '°R', { sub: '672 / 492 / 0', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 344, 'ΔT_K = ΔT_C  ·  ΔT_R = ΔT_F  ·  ΔT_F = (9/5) ΔT_C', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-th-spec-vol': (p, h) => h.wrap(
        h.txt(300, 48, 'Thermodynamic Systems & Core Properties', p.stroke, 15) +
        h.box(46, 115, 152, 92, 'Closed', { sub: 'Matter: No · Energy: Yes', border: p.accent, color: p.accent }) +
        h.box(224, 115, 152, 92, 'Open', { sub: 'Matter: Yes · Energy: Yes', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(402, 115, 152, 92, 'Isolated', { sub: 'Matter: No · Energy: No', border: p.stroke }) +
        h.pill(300, 275, 'v = 1/ρ   ·   H = U + PV   ·   ΔS = (ΔQ/T)_rev', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-th-ideal-gas': (p, h) => h.wrap(
        h.txt(300, 44, 'Ideal Gas Laws (Fixed Mass m, Absolute P & T)', p.stroke, 14.5) +
        h.box(55, 102, 145, 72, 'Boyle', { sub: 'T = c → P₁V₁ = P₂V₂', border: p.accent, color: p.accent }) +
        h.box(228, 102, 145, 72, 'Charles', { sub: 'P = c → V₁/T₁ = V₂/T₂', border: p.sage, color: p.sage }) +
        h.box(400, 102, 145, 72, 'Gay-Lussac', { sub: 'V = c → P₁/T₁ = P₂/T₂', border: p.ochre, color: p.ochre }) +
        h.box(135, 224, 330, 82, 'PV = mRT = nR̄T', { sub: 'Combined: P₁V₁/T₁ = P₂V₂/T₂  ·  R_air = 0.287', border: p.stroke, fill: p.well })
      ),
      'pp-th-dalton': (p, h) => h.wrap(
        h.txt(300, 44, "Dalton's Law of Gas Mixtures (Same V, T)", p.stroke, 15) +
        h.box(55, 128, 110, 90, 'Gas 1', { sub: 'P₁ (V, T)', border: p.accent, color: p.accent }) +
        h.mono(188, 178, '+', p.stroke, 22) +
        h.box(212, 128, 110, 90, 'Gas 2', { sub: 'P₂ (V, T)', border: p.sage, color: p.sage }) +
        h.mono(346, 178, '=', p.stroke, 22) +
        h.box(370, 128, 175, 90, 'Mixture', { sub: 'P_T = P₁ + P₂ + ...', border: p.stroke, fill: p.sageSoft }) +
        h.pill(300, 290, 'Total pressure equals sum of component partial pressures', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-th-r-cp-cv': (p, h) => h.wrap(
        h.txt(300, 50, 'Ideal Gas Specific Heat Relationship', p.stroke, 15) +
        h.box(70, 130, 175, 76, 'Cv = R / (k − 1)', { sub: 'Air: 0.718 kJ/kg·K', border: p.accent, color: p.accent }) +
        h.mono(278, 173, '+ R →', p.stroke, 15) +
        h.box(325, 130, 205, 76, 'Cp = kR / (k − 1)', { sub: 'Air: 1.005 kJ/kg·K', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 276, 'R = Cp − Cv   ·   k = Cp / Cv   (k_air = 1.4)', { fill: p.surface, border: p.stroke })
      ),
      'pp-th-sfee': (p, h) => h.wrap(
        h.txt(300, 42, 'Steady-Flow Open System Control Volume', p.stroke, 15) +
        h.arrow(65, 195, 185, 195, 's', 2.8) + h.mono(125, 176, 'H₁, KE₁, PE₁', p.sage, 12) +
        h.box(190, 135, 220, 120, 'Control Volume', { sub: 'Steady Flow', border: p.stroke, fill: p.well }) +
        h.arrow(415, 195, 535, 195, 's', 2.8) + h.mono(475, 176, 'H₂, KE₂, PE₂', p.sage, 12) +
        h.arrow(300, 315, 300, 260, 'a', 2.8) + h.mono(300, 336, '+Q (heat in)', p.accent, 13) +
        h.arrow(300, 130, 300, 74, 'a', 2.8) + h.mono(300, 62, '+W (work out)', p.accent, 13)
      ),
      'pp-th-wnf': (p, h) => {
        const sx = v => 120 + v * 90, sy = pr => 330 - pr * 56;
        return h.wrap(
          h.txt(300, 34, 'Boundary Work (∫P dV) vs. Steady-Flow Work (−∫V dP)', p.stroke, 14) +
          h.axes(120, 330, 80, 520, 52, 355, 'V', 'P') +
          h.curve(v => [v, 3.8 / v], 1.0, 3.6, 55, sx, sy, p.accent, 2.8) +
          `<line x1="${sx(1.0)}" y1="${sy(3.8)}" x2="${sx(1.0)}" y2="330" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
          `<line x1="${sx(3.6)}" y1="${sy(3.8 / 3.6)}" x2="${sx(3.6)}" y2="330" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
          `<line x1="120" y1="${sy(3.8)}" x2="${sx(1.0)}" y2="${sy(3.8)}" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
          `<line x1="120" y1="${sy(3.8 / 3.6)}" x2="${sx(3.6)}" y2="${sy(3.8 / 3.6)}" stroke="${p.accent}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
          h.mono(168, 200, 'W_sf', p.accent, 13.5) + h.mono(310, 280, 'W_nf = ∫P dV', p.sage, 13.5)
        );
      },
      'pp-th-carnot-e': (p, h) => h.wrap(
        h.axes(125, 330, 85, 515, 50, 355, 's', 'T') +
        `<rect x="195" y="105" width="220" height="145" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.mono(108, 110, 'T_H', p.accent, 14, 'end') + h.mono(108, 254, 'T_L', p.sage, 14, 'end') +
        h.mono(305, 182, 'W_net = Q_A − Q_R', p.stroke, 14) +
        h.arrow(305, 62, 305, 100, 'a', 2.4) + h.mono(346, 84, 'Q_A', p.accent, 13) +
        h.arrow(305, 254, 305, 298, 's', 2.4) + h.mono(346, 286, 'Q_R', p.sage, 13)
      ),
      'pp-th-isometric': (p, h) => h.wrap(
        h.axes(125, 330, 85, 515, 50, 355, 'V', 'P') +
        `<line x1="210" y1="120" x2="435" y2="120" stroke="${p.accent}" stroke-width="3"/>` +
        `<line x1="210" y1="120" x2="210" y2="285" stroke="${p.sage}" stroke-width="3"/>` +
        `<circle cx="210" cy="120" r="5" fill="${p.stroke}"/>` +
        h.mono(445, 124, 'P = c (n = 0)', p.accent, 13, 'start') +
        h.mono(210, 306, 'V = c (n = ∞)', p.sage, 13) +
        h.pill(360, 232, 'Area under P=c → W_nf = PΔV', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
      ),
      'pp-th-isothermal': (p, h) => {
        const sx = x => 115 + x * 90, sy = y => 330 - y * 56;
        return h.wrap(
          h.axes(115, 330, 80, 520, 48, 355, 'V', 'P') +
          h.curve(x => [x, 3.8 / x], 0.85, 4.1, 60, sx, sy, p.accent, 2.8) +
          `<line x1="${sx(1)}" y1="${sy(3.8)}" x2="${sx(1)}" y2="330" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
          `<line x1="${sx(3.5)}" y1="${sy(3.8 / 3.5)}" x2="${sx(3.5)}" y2="330" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
          h.mono(sx(1), 348, 'V₁', p.stroke, 13) + h.mono(sx(3.5), 348, 'V₂', p.stroke, 13) +
          h.pill(355, 128, 'PV = c  (T = c, ΔU = 0)', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      'pp-th-isentropic-tpv': (p, h) => {
        const sx = x => 115 + x * 90, sy = y => 330 - y * 56;
        return h.wrap(
          h.axes(115, 330, 80, 520, 48, 355, 'V', 'P') +
          h.curve(x => [x, 3.8 / x], 0.9, 4.0, 55, sx, sy, p.grid, 2) +
          h.curve(x => [x, 3.8 / Math.pow(x, 1.4)], 0.9, 4.0, 55, sx, sy, p.accent, 3) +
          h.mono(435, sy(3.8 / 4.0) - 8, 'T = c (n=1)', p.muted, 12) +
          h.mono(435, sy(3.8 / Math.pow(4.0, 1.4)) + 16, 's = c (PVᵏ=c)', p.accent, 13) +
          h.pill(335, 86, 'Isentropic is steeper than Isothermal', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-th-polytropic-w': (p, h) => {
        const sx = x => 115 + x * 90, sy = y => 330 - y * 56;
        return h.wrap(
          h.axes(115, 330, 80, 520, 48, 355, 'V', 'P') +
          `<line x1="${sx(1)}" y1="${sy(3.8)}" x2="${sx(3.8)}" y2="${sy(3.8)}" stroke="${p.grid}" stroke-width="1.8"/>` +
          `<line x1="${sx(1)}" y1="${sy(3.8)}" x2="${sx(1)}" y2="${sy(0.4)}" stroke="${p.grid}" stroke-width="1.8"/>` +
          h.curve(x => [x, 3.8 / x], 1, 3.8, 45, sx, sy, p.sage, 2.2) +
          h.curve(x => [x, 3.8 / Math.pow(x, 1.25)], 1, 3.8, 45, sx, sy, p.accent, 2.8) +
          h.curve(x => [x, 3.8 / Math.pow(x, 1.45)], 1, 3.8, 45, sx, sy, p.ochre, 2.2) +
          h.pill(360, 175, 'PVⁿ = c (1 < n < k)', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      'pp-th-wet-steam': (p, h) => {
        const sx = s => 100 + s * 400, sy = t => 330 - t * 240;
        return h.wrap(
          h.axes(100, 330, 80, 520, 48, 355, 's', 'T') +
          h.curve(u => [u, 0.92 - 3.6 * (u - 0.48) * (u - 0.48)], 0.05, 0.92, 65, sx, sy, p.stroke, 2.4) +
          `<line x1="${sx(0.20)}" y1="${sy(0.64)}" x2="${sx(0.76)}" y2="${sy(0.64)}" stroke="${p.accent}" stroke-width="2.6"/>` +
          `<circle cx="${sx(0.48)}" cy="${sy(0.92)}" r="5" fill="${p.sage}"/>` +
          h.mono(sx(0.48), sy(0.92) - 14, 'Critical Pt', p.sage, 12) +
          h.mono(sx(0.48), sy(0.64) + 22, 'Wet Mixture (0 < x < 1)', p.accent, 12.5) +
          h.mono(150, 145, 'Subcooled (°SC)', p.muted, 11.5) +
          h.mono(455, 145, 'Superheated (°SH)', p.muted, 11.5)
        );
      },
      'pp-th-eta-exp': (p, h) => h.wrap(
        h.axes(115, 330, 80, 520, 48, 355, 's', 'h (Mollier)') +
        `<line x1="150" y1="155" x2="465" y2="75" stroke="${p.grid}" stroke-width="1.8"/>` +
        `<line x1="150" y1="305" x2="465" y2="225" stroke="${p.grid}" stroke-width="1.8"/>` +
        h.arrow(265, 126, 265, 270, 's', 2.8) +
        `<line x1="265" y1="126" x2="345" y2="255" stroke="${p.accent}" stroke-width="2.8" stroke-dasharray="6 4"/>` +
        h.mono(252, 118, '1 (P₁)', p.stroke, 12.5, 'end') +
        h.mono(252, 286, '2 (ideal)', p.sage, 12.5, 'end') +
        h.mono(356, 266, "2' (actual)", p.accent, 12.5, 'start') +
        h.pill(385, 148, "s₂' > s₂ (irreversibility)", { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
      ),
      'pp-th-water-rho': (p, h) => {
        const sx = t => 115 + t * 8, sy = r => 330 - (r - 950) * 4.6;
        return h.wrap(
          h.txt(300, 36, 'Water Density Curve: ρ = 1000 − (t − 4)²/180', p.stroke, 14.5) +
          h.axes(115, 330, 80, 520, 55, 355, 't (°C)', 'ρ (kg/m³)') +
          h.curve(t => [t, 1000 - ((t - 4) * (t - 4)) / 180], 0, 48, 55, sx, sy, p.sage, 2.8) +
          `<circle cx="${sx(4)}" cy="${sy(1000)}" r="5" fill="${p.accent}"/>` +
          h.pill(345, 92, 'Peak ρ = 1000 kg/m³ at 4 °C', { fill: p.surface, border: p.accent, color: p.accent })
        );
      }
    }
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'pp-th-temp-k': 'pp-th-temp-f',
      'pp-th-temp-r': 'pp-th-temp-f',
      'pp-th-sg': 'pp-th-spec-vol',
      'pp-th-enthalpy': 'pp-th-spec-vol',
      'pp-th-entropy': 'pp-th-spec-vol',
      'pp-th-spec-heat-q': 'pp-th-spec-vol',
      'pp-th-combined-gas': 'pp-th-ideal-gas',
      'pp-th-k-ratio': 'pp-th-r-cp-cv',
      'pp-th-cv': 'pp-th-r-cp-cv',
      'pp-th-cp': 'pp-th-r-cp-cv',
      'pp-th-wsf': 'pp-th-wnf',
      'pp-th-cop-r': 'pp-th-carnot-e',
      'pp-th-cop-hp': 'pp-th-carnot-e',
      'pp-th-isobaric': 'pp-th-isometric',
      'pp-th-isentropic-w': 'pp-th-isentropic-tpv',
      'pp-th-polytropic-cn': 'pp-th-polytropic-w',
      'pp-th-steam-quality': 'pp-th-wet-steam',
      'pp-th-subcool': 'pp-th-wet-steam',
      'pp-th-superheat': 'pp-th-wet-steam',
      'pp-th-eta-comp': 'pp-th-eta-exp',
      'pp-th-tsat-approx': 'pp-th-water-rho',
      'pp-th-hg-approx': 'pp-th-water-rho'
    });
  }
})();