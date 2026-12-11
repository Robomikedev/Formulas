// Power & Industrial Plant Engineering (PIPE) — Batch 2 (Pages 7–11)
// Fuels & Combustion, Diesel Power Plant, Gas Turbine Plant & Combined Gas-Steam Cycle
// Strict 1-Formula-Per-Slide Pack (57 formulas)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== FUELS & COMBUSTION (Page 7, 18 cards) ====================
      {
        id: 'pp-fc-air-ratio',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Atmospheric Air Nitrogen-to-Oxygen Ratio',
        latex: String.raw`\frac{N_2}{O_2} = \frac{79}{21} = 3.76`,
        fallbackHtml: 'N<sub>2</sub> / O<sub>2</sub> = 79 / 21 = 3.76',
        legend: [
          ['79% / 21%', 'dry air composition by volume / moles (by weight: 23% O<sub>2</sub> + 77% N<sub>2</sub>)'],
          ['Air MW', '28.97 kg/kmol; Orsat dry flue gas: CO<sub>2</sub> + CO + O<sub>2</sub> + N<sub>2</sub> = 100%']
        ]
      },
      {
        id: 'pp-fc-flue-mass',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Total Flue Gas Mass Balance',
        latex: String.raw`W_{fg} = W_a + W_f`,
        fallbackHtml: 'W<sub>fg</sub> = W<sub>a</sub> + W<sub>f</sub>',
        legend: [
          ['W<sub>fg</sub>', 'total mass of wet flue gas produced'],
          ['W<sub>a</sub>, W<sub>f</sub>', 'mass of combustion air supplied and mass of fuel burned']
        ]
      },
      {
        id: 'pp-fc-dry-flue',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Dry Flue Gas Mass per kg Fuel',
        latex: String.raw`W_{dg} = \left(\frac{A}{F}\right)_a + 1 - (SO_2 + H_2O + \text{ash})`,
        fallbackHtml: 'W<sub>dg</sub> = (A/F)<sub>a</sub> + 1 &minus; (SO<sub>2</sub> + H<sub>2</sub>O + ash)',
        legend: [
          ['W<sub>dg</sub>', 'mass of dry flue gas per kg of fuel burned'],
          ['(A/F)<sub>a</sub>', 'actual air-fuel mass ratio (kg air / kg fuel)']
        ]
      },
      {
        id: 'pp-fc-sgt',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Fuel Specific Gravity Temperature Correction',
        latex: String.raw`SG_t = SG_{15.6}\big[1 - 0.00072(t - 15.6)\big]`,
        fallbackHtml: 'SG<sub>t</sub> = SG<sub>15.6</sub>[1 &minus; 0.00072(t &minus; 15.6)]',
        legend: [
          ['SG<sub>t</sub>, SG<sub>15.6</sub>', 'liquid fuel specific gravity at t (&deg;C) and standard 15.6 &deg;C (60 &deg;F)'],
          ['English CF', 'CF = 1 &minus; 0.0004(t &minus; 60) with t in &deg;F']
        ]
      },
      {
        id: 'pp-fc-api',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'API Gravity of Petroleum Fuels',
        latex: String.raw`{}^\circ\text{API} = \frac{141.5}{SG_{15.6}} - 131.5`,
        fallbackHtml: '&deg;API = (141.5 / SG<sub>15.6</sub>) &minus; 131.5',
        legend: [
          ['&deg;API', 'American Petroleum Institute gravity scale (water = 10 &deg;API)'],
          ['SG<sub>15.6</sub>', 'specific gravity at 15.6 &deg;C (60 &deg;F); lighter oils have higher &deg;API']
        ]
      },
      {
        id: 'pp-fc-baume',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Baumé Gravity of Fuel Oils',
        latex: String.raw`{}^\circ\text{Be} = \frac{140.5}{SG_{15.6}} - 130.5`,
        fallbackHtml: '&deg;Be = (140.5 / SG<sub>15.6</sub>) &minus; 130.5',
        legend: [
          ['&deg;Be', 'Baum&eacute; hydrometer gravity scale for liquids lighter than water'],
          ['SG<sub>15.6</sub>', 'specific gravity at 15.6 &deg;C (60 &deg;F)']
        ]
      },
      {
        id: 'pp-fc-dulong',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Solid Fuel HHV (Dulong-Petit Formula)',
        latex: String.raw`Q_h = 33820C + 144212\!\left(H - \frac{O}{8}\right) + 9304S`,
        fallbackHtml: 'Q<sub>h</sub> = 33820C + 144212(H &minus; O/8) + 9304S',
        legend: [
          ['Q<sub>h</sub>', 'higher heating value (HHV) in kJ/kg (English: 13500C + 60890H Btu/lb)'],
          ['C, H, O, S', 'ultimate-analysis mass fractions; (H &minus; O/8) = free hydrogen']
        ]
      },
      {
        id: 'pp-fc-lhv',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Lower Heating Value (LHV)',
        latex: String.raw`Q_L = Q_h - 9H_2(2442)`,
        fallbackHtml: 'Q<sub>L</sub> = Q<sub>h</sub> &minus; 9H<sub>2</sub>(2442)',
        legend: [
          ['Q<sub>L</sub>, Q<sub>h</sub>', 'lower and higher heating values in kJ/kg'],
          ['H<sub>2</sub>', 'hydrogen mass fraction (if not given for fuel oil: %H<sub>2</sub> = 26 &minus; 15 SG)']
        ]
      },
      {
        id: 'pp-fc-hhv-asme',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Petroleum HHV (ASME Correlation)',
        latex: String.raw`Q_h = 41130 + 139.6({}^\circ\text{API})`,
        fallbackHtml: 'Q<sub>h</sub> = 41130 + 139.6(&deg;API)',
        legend: [
          ['Q<sub>h</sub>', 'higher heating value of petroleum products in kJ/kg'],
          ['&deg;API', 'API gravity at 15.6 &deg;C (60 &deg;F)']
        ]
      },
      {
        id: 'pp-fc-hhv-bs',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Petroleum HHV (Bureau of Standards)',
        latex: String.raw`Q_h = 51716 - 8793.8(SG)^2`,
        fallbackHtml: 'Q<sub>h</sub> = 51716 &minus; 8793.8(SG)&sup2;',
        legend: [
          ['Q<sub>h</sub>', 'higher heating value of petroleum fuels in kJ/kg'],
          ['SG', 'specific gravity at 15.6 &deg;C (60 &deg;F)']
        ]
      },
      {
        id: 'pp-fc-hhv-sk',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Petroleum HHV (Sherman & Kropff)',
        latex: String.raw`Q_h = 42450 - 93({}^\circ\text{Be} + 10)`,
        fallbackHtml: 'Q<sub>h</sub> = 42450 &minus; 93(&deg;Be + 10)',
        legend: [
          ['Q<sub>h</sub>', 'higher heating value in kJ/kg'],
          ['&deg;Be', 'Baum&eacute; gravity of the fuel oil']
        ]
      },
      {
        id: 'pp-fc-aft-solid',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Theoretical Air-Fuel Ratio (Ultimate Analysis)',
        latex: String.raw`\left(\frac{A}{F}\right)_t = 11.5C + 34.5\!\left(H - \frac{O}{8}\right) + 4.3S`,
        fallbackHtml: '(A/F)<sub>t</sub> = 11.5C + 34.5(H &minus; O/8) + 4.3S',
        legend: [
          ['(A/F)<sub>t</sub>', 'stoichiometric (theoretical) kg air required per kg fuel'],
          ['C, H, O, S', 'mass fractions from ultimate analysis']
        ]
      },
      {
        id: 'pp-fc-aft-approx',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Approximate Theoretical Air-Fuel Ratio',
        latex: String.raw`\left(\frac{A}{F}\right)_t = \frac{Q_h}{3117}`,
        fallbackHtml: '(A/F)<sub>t</sub> = Q<sub>h</sub> / 3117',
        legend: [
          ['Q<sub>h</sub>', 'higher heating value in kJ/kg (use when ultimate analysis is not given)'],
          ['(A/F)<sub>t</sub>', 'approximate theoretical kg air per kg fuel']
        ]
      },
      {
        id: 'pp-fc-afa-excess',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Actual Air-Fuel Ratio with Excess Air',
        latex: String.raw`\left(\frac{A}{F}\right)_a = \left(\frac{A}{F}\right)_t(1 + e)`,
        fallbackHtml: '(A/F)<sub>a</sub> = (A/F)<sub>t</sub>(1 + e)',
        legend: [
          ['(A/F)<sub>a</sub>', 'actual air supplied per kg fuel'],
          ['e', 'excess-air fraction (decimal, e.g. 25% excess air &rarr; e = 0.25)']
        ]
      },
      {
        id: 'pp-fc-afa-orsat',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Actual Air-Fuel Ratio from Orsat Analysis',
        latex: String.raw`\left(\frac{A}{F}\right)_a = \frac{1}{32.72}\left(\frac{C \cdot N_2}{CO_2 + CO}\right)`,
        fallbackHtml: '(A/F)<sub>a</sub> = (1 / 32.72) &times; (C &middot; N<sub>2</sub>) / (CO<sub>2</sub> + CO)',
        legend: [
          ['C', 'carbon mass fraction from ultimate analysis'],
          ['N<sub>2</sub>, CO<sub>2</sub>, CO', 'dry flue-gas volume percentages from Orsat apparatus']
        ]
      },
      {
        id: 'pp-fc-equiv',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Fuel-Air Equivalence Ratio (Φ)',
        latex: String.raw`\Phi = \frac{(A/F)_t}{(A/F)_a}`,
        fallbackHtml: '&Phi; = (A/F)<sub>t</sub> / (A/F)<sub>a</sub>',
        legend: [
          ['&Phi; = 1', 'stoichiometric (exact theoretical air)'],
          ['&Phi; < 1 / > 1', '&Phi; < 1 lean (excess air e > 0); &Phi; > 1 rich (insufficient air)']
        ]
      },
      {
        id: 'pp-fc-hc-o2',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Stoichiometric Oxygen for Hydrocarbon Fuel',
        latex: String.raw`a = n + \frac{m}{4}`,
        fallbackHtml: 'a = n + m / 4',
        legend: [
          ['a', 'moles of O<sub>2</sub> per mole of hydrocarbon C<sub>n</sub>H<sub>m</sub>'],
          ['n, m', 'carbon and hydrogen atoms (alkane C<sub>n</sub>H<sub>2n+2</sub>, alkene C<sub>n</sub>H<sub>2n</sub>, alkyne C<sub>n</sub>H<sub>2n&minus;2</sub>)']
        ]
      },
      {
        id: 'pp-fc-hc-bal',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Hydrocarbon Combustion Mole Balance',
        latex: String.raw`C_n H_m + a(1+e)(O_2 + 3.76N_2) \to nCO_2 + \frac{m}{2}H_2O + 3.76a(1+e)N_2 + eaO_2`,
        fallbackHtml: 'C<sub>n</sub>H<sub>m</sub> + a(1+e)(O<sub>2</sub>+3.76N<sub>2</sub>) &rarr; nCO<sub>2</sub> + (m/2)H<sub>2</sub>O + 3.76a(1+e)N<sub>2</sub> + eaO<sub>2</sub>',
        legend: [
          ['a, e', 'stoichiometric O<sub>2</sub> moles (n + m/4) and excess-air fraction'],
          ['Products', 'b = n mol CO<sub>2</sub>, c = m/2 mol H<sub>2</sub>O, plus free O<sub>2</sub> = ea']
        ]
      },

      // ==================== DIESEL POWER PLANT (Page 8, 17 cards) ====================
      {
        id: 'pp-dp-vd',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'volume',
        title: 'Diesel Engine Piston Displacement Rate',
        latex: String.raw`V_D = \frac{\pi}{4}D^2 L N n_c n_p`,
        fallbackHtml: 'V<sub>D</sub> = (&pi;/4) D&sup2; L N n<sub>c</sub> n<sub>p</sub>',
        legend: [
          ['D, L, N', 'bore (m), stroke (m), speed (rev/s; use N/2 for 4-stroke)'],
          ['n<sub>c</sub>, n<sub>p</sub>', 'number of cylinders and piston actions/rev (n<sub>p</sub> = 2 if double-acting)']
        ]
      },
      {
        id: 'pp-dp-piston-v',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Mean Piston Speed',
        latex: String.raw`v = 2LN`,
        fallbackHtml: 'v = 2LN',
        legend: [
          ['v', 'average linear piston speed (m/s)'],
          ['L, N', 'piston stroke (m) and crankshaft rotational speed (rev/s)']
        ]
      },
      {
        id: 'pp-dp-pind',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Indicated Power',
        latex: String.raw`P_{\text{ind}} = P_{mi} V_D`,
        fallbackHtml: 'P<sub>ind</sub> = P<sub>mi</sub> V<sub>D</sub>',
        legend: [
          ['P<sub>ind</sub>', 'indicated power developed inside cylinders (kW)'],
          ['P<sub>mi</sub>, V<sub>D</sub>', 'indicated mean effective pressure (kPa) and displacement rate (m³/s)']
        ]
      },
      {
        id: 'pp-dp-pmi',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Indicated MEP from Indicator Card',
        latex: String.raw`P_{mi} = \frac{A_c S_c}{L_c}`,
        fallbackHtml: 'P<sub>mi</sub> = (A<sub>c</sub> S<sub>c</sub>) / L<sub>c</sub>',
        legend: [
          ['A<sub>c</sub>, L<sub>c</sub>', 'indicator diagram area and card length'],
          ['S<sub>c</sub>', 'indicator spring scale (if crankcase card used: (AS/L)<sub>wc</sub> &minus; (AS/L)<sub>cc</sub>)']
        ]
      },
      {
        id: 'pp-dp-pb-torque',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Brake Power from Shaft Torque',
        latex: String.raw`P_b = 2\pi T N`,
        fallbackHtml: 'P<sub>b</sub> = 2&pi; T N',
        legend: [
          ['T', 'brake torque T = F &middot; r (kN&middot;m for kW)'],
          ['N', 'shaft speed in revolutions per second (rpm / 60)']
        ]
      },
      {
        id: 'pp-dp-pb-mep',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Brake Power from Brake MEP',
        latex: String.raw`P_b = P_{mb} V_D`,
        fallbackHtml: 'P<sub>b</sub> = P<sub>mb</sub> V<sub>D</sub>',
        legend: [
          ['P<sub>b</sub>', 'useful crankshaft brake power (kW)'],
          ['P<sub>mb</sub>, V<sub>D</sub>', 'brake mean effective pressure (kPa) and displacement rate (m³/s)']
        ]
      },
      {
        id: 'pp-dp-fp',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Friction Power & Morse Test Identity',
        latex: String.raw`FP = P_{\text{ind}} - P_b`,
        fallbackHtml: 'FP = P<sub>ind</sub> &minus; P<sub>b</sub>',
        legend: [
          ['FP', 'mechanical friction and pumping power lost'],
          ['Morse test', 'FP<sub>1</sub> = FP<sub>2</sub> (FP stays constant regardless of cylinders firing)']
        ]
      },
      {
        id: 'pp-dp-em',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Mechanical Efficiency',
        latex: String.raw`e_m = \frac{P_b}{P_{\text{ind}}} = \frac{P_{mb}}{P_{mi}}`,
        fallbackHtml: 'e<sub>m</sub> = P<sub>b</sub> / P<sub>ind</sub> = P<sub>mb</sub> / P<sub>mi</sub>',
        legend: [
          ['e<sub>m</sub>', 'mechanical efficiency (e<sub>gen</sub> = P<sub>gen</sub> / P<sub>b</sub> for generator)'],
          ['P<sub>b</sub>, P<sub>ind</sub>', 'brake shaft power and indicated cylinder power']
        ]
      },
      {
        id: 'pp-dp-ev',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Volumetric Efficiency',
        latex: String.raw`e_v = \frac{V_a}{V_D}`,
        fallbackHtml: 'e<sub>v</sub> = V<sub>a</sub> / V<sub>D</sub>',
        legend: [
          ['V<sub>a</sub>', 'actual intake air volume flow rate at ambient conditions'],
          ['V<sub>D</sub>', 'theoretical piston displacement volume rate']
        ]
      },
      {
        id: 'pp-dp-eth',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Brake Thermal Efficiency',
        latex: String.raw`e_{tb} = \frac{P_b}{m_f Q_h}`,
        fallbackHtml: 'e<sub>tb</sub> = P<sub>b</sub> / (m<sub>f</sub> Q<sub>h</sub>)',
        legend: [
          ['e<sub>tb</sub>', 'brake thermal efficiency (replace P<sub>b</sub> with P<sub>ind</sub> for e<sub>ti</sub>, P<sub>gen</sub> for e<sub>tc</sub>)'],
          ['m<sub>f</sub>, Q<sub>h</sub>', 'fuel mass flow (kg/s) and higher heating value (kJ/kg); Q<sub>A</sub> = m<sub>f</sub>Q<sub>h</sub>']
        ]
      },
      {
        id: 'pp-dp-eeng',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Brake Engine Efficiency',
        latex: String.raw`e_{eb} = \frac{e_{tb}}{e}`,
        fallbackHtml: 'e<sub>eb</sub> = e<sub>tb</sub> / e',
        legend: [
          ['e<sub>eb</sub>', 'brake engine efficiency (also e<sub>ei</sub> = e<sub>ti</sub>/e, e<sub>ec</sub> = e<sub>tc</sub>/e)'],
          ['e', 'ideal air-standard cycle thermal efficiency']
        ]
      },
      {
        id: 'pp-dp-sfc',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Specific Fuel Consumption (SFC)',
        latex: String.raw`SFC = \frac{m_f}{P} \times 3600`,
        fallbackHtml: 'SFC = (m<sub>f</sub> / P) &times; 3600',
        legend: [
          ['SFC', 'specific fuel consumption in kg/kWh (A/F = m<sub>a</sub>/m<sub>f</sub>)'],
          ['m<sub>f</sub>, P', 'fuel mass flow in kg/s and power in kW (P<sub>ind</sub>, P<sub>b</sub>, or P<sub>gen</sub>)']
        ]
      },
      {
        id: 'pp-dp-hr',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Plant Heat Rate (HR)',
        latex: String.raw`HR = \frac{m_f Q_h}{P} \times 3600`,
        fallbackHtml: 'HR = (m<sub>f</sub> Q<sub>h</sub> / P) &times; 3600',
        legend: [
          ['HR', 'heat rate in kJ/kWh (= SFC &times; Q<sub>h</sub> = 3600 / e<sub>t</sub>)'],
          ['Heat balance', 'typical full load: 34% brake, 30% cooling, 26% exhaust, 10% radiation/friction']
        ]
      },
      {
        id: 'pp-dp-whb',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Waste-Heat Boiler Energy Balance',
        latex: String.raw`m_s(h_s - h_f) = m_g C_{pg}(t_{g,\text{in}} - t_{g,\text{out}})`,
        fallbackHtml: 'm<sub>s</sub>(h<sub>s</sub> &minus; h<sub>f</sub>) = m<sub>g</sub>C<sub>pg</sub>(t<sub>g,in</sub> &minus; t<sub>g,out</sub>)',
        legend: [
          ['m<sub>s</sub>, h<sub>s</sub>, h<sub>f</sub>', 'steam mass flow and enthalpies of steam and feedwater'],
          ['e<sub>b</sub>', 'waste-heat boiler efficiency e<sub>b</sub> = Q<sub>steam</sub> / Q<sub>gas</sub>']
        ]
      },
      {
        id: 'pp-dp-jw',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Closed Jacket-Water Cooling Balance',
        latex: String.raw`m_{jw}\Delta T_{jw} = m_w\Delta T_w`,
        fallbackHtml: 'm<sub>jw</sub> &Delta;T<sub>jw</sub> = m<sub>w</sub> &Delta;T<sub>w</sub>',
        legend: [
          ['m<sub>jw</sub>, &Delta;T<sub>jw</sub>', 'closed-loop engine jacket water flow and temperature drop'],
          ['m<sub>w</sub>, &Delta;T<sub>w</sub>', 'external raw cooling-water flow and temperature rise']
        ]
      },
      {
        id: 'pp-dp-alt-p',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'ICAO Diesel Power at Higher Elevation',
        latex: String.raw`P_h = P_s\!\left(\frac{P}{29.92}\right)\sqrt{\frac{T}{520}}`,
        fallbackHtml: 'P<sub>h</sub> = P<sub>s</sub> (P / 29.92) &radic;(T / 520)',
        legend: [
          ['P<sub>h</sub>, P<sub>s</sub>', 'power at elevation h (ft) and standard sea-level power'],
          ['P, T', 'barometric pressure (inHg; std 29.92) and ambient temp (&deg;R; std 520)']
        ]
      },
      {
        id: 'pp-dp-alt-std',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Standard Barometric Pressure vs. Altitude',
        latex: String.raw`P = 29.92 - \frac{h}{1000}`,
        fallbackHtml: 'P = 29.92 &minus; h / 1000',
        legend: [
          ['P, h', 'standard barometric pressure in inHg at elevation h in feet'],
          ['Temperature', 'standard temperature lapse: T = 520 &minus; 3.6(h / 1000) in &deg;R']
        ]
      },

      // ==================== GAS TURBINE POWER PLANT (Pages 9–10, 13 cards) ====================
      {
        id: 'pp-gt-wc',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Gas Turbine Compressor Work',
        latex: String.raw`W_c = m_a C_{pa}(T_2 - T_1) = m_a(h_2 - h_1)`,
        fallbackHtml: 'W<sub>c</sub> = m<sub>a</sub>C<sub>pa</sub>(T<sub>2</sub> &minus; T<sub>1</sub>) = m<sub>a</sub>(h<sub>2</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['m<sub>a</sub>, C<sub>pa</sub>', 'air mass flow and air specific heat (1.0062 kJ/kg&middot;K)'],
          ['T<sub>1</sub>, T<sub>2</sub>', 'compressor inlet and outlet temperatures (use T<sub>2a</sub> for actual)']
        ]
      },
      {
        id: 'pp-gt-wt',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Gas Turbine Expansion Work',
        latex: String.raw`W_t = m_g C_{pg}(T_3 - T_4) = m_g(h_3 - h_4)`,
        fallbackHtml: 'W<sub>t</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub> &minus; T<sub>4</sub>) = m<sub>g</sub>(h<sub>3</sub> &minus; h<sub>4</sub>)',
        legend: [
          ['m<sub>g</sub>, C<sub>pg</sub>', 'exhaust gas flow (m<sub>a</sub> + m<sub>f</sub>) and gas specific heat (use C<sub>pa</sub> if not given)'],
          ['T<sub>3</sub>, T<sub>4</sub>', 'turbine inlet and exhaust temperatures (use T<sub>4a</sub> for actual)']
        ]
      },
      {
        id: 'pp-gt-qa',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Gas Turbine Combustor Heat Added',
        latex: String.raw`Q_A = m_g C_{pg}(T_3 - T_2) = m_g(h_3 - h_2)`,
        fallbackHtml: 'Q<sub>A</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub> &minus; T<sub>2</sub>)',
        legend: [
          ['Q<sub>A</sub>', 'heat absorbed by air/gas in combustor (use T<sub>2a</sub> for real cycle)'],
          ['Q<sub>f</sub>, e<sub>c</sub>', 'fuel heat Q<sub>f</sub> = m<sub>f</sub>Q<sub>h</sub>; combustor eff. e<sub>c</sub> = Q<sub>air</sub> / Q<sub>fuel</sub>']
        ]
      },
      {
        id: 'pp-gt-wnet',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Gas Turbine Net Shaft Work',
        latex: String.raw`W_{\text{net}} = W_t - W_c - W_{\text{aux}}`,
        fallbackHtml: 'W<sub>net</sub> = W<sub>t</sub> &minus; W<sub>c</sub> &minus; W<sub>aux</sub>',
        legend: [
          ['W<sub>t</sub>, W<sub>c</sub>', 'gross turbine work and compressor work'],
          ['W<sub>aux</sub>', 'auxiliary drive losses (set W<sub>aux</sub> = 0 if not given)']
        ]
      },
      {
        id: 'pp-gt-ecomp',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Gas Turbine Compressor Isentropic Efficiency',
        latex: String.raw`e_{\text{comp}} = \frac{T_{2s} - T_1}{T_{2a} - T_1}`,
        fallbackHtml: 'e<sub>comp</sub> = (T<sub>2s</sub> &minus; T<sub>1</sub>) / (T<sub>2a</sub> &minus; T<sub>1</sub>)',
        legend: [
          ['T<sub>2s</sub>, T<sub>2a</sub>', 'ideal isentropic and actual irreversible compressor exit temperatures'],
          ['T<sub>1</sub>', 'compressor inlet temperature']
        ]
      },
      {
        id: 'pp-gt-eturb',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Gas Turbine Expansion Isentropic Efficiency',
        latex: String.raw`e_{\text{turb}} = \frac{T_3 - T_{4a}}{T_3 - T_{4s}}`,
        fallbackHtml: 'e<sub>turb</sub> = (T<sub>3</sub> &minus; T<sub>4a</sub>) / (T<sub>3</sub> &minus; T<sub>4s</sub>)',
        legend: [
          ['T<sub>4a</sub>, T<sub>4s</sub>', 'actual and ideal isentropic turbine exhaust temperatures'],
          ['T<sub>3</sub>', 'turbine inlet temperature']
        ]
      },
      {
        id: 'pp-gt-eth',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Actual Gas Turbine Thermal Efficiency',
        latex: String.raw`e_{th} = \frac{W_{ta} - W_{ca} - W_{\text{aux}}}{m_f Q_h}`,
        fallbackHtml: 'e<sub>th</sub> = (W<sub>ta</sub> &minus; W<sub>ca</sub> &minus; W<sub>aux</sub>) / (m<sub>f</sub> Q<sub>h</sub>)',
        legend: [
          ['e<sub>th</sub>', 'actual cycle thermal efficiency (overall e<sub>tc</sub> = Generator output / Q<sub>f</sub>)'],
          ['m<sub>f</sub> Q<sub>h</sub>', 'total fuel heat input Q<sub>f</sub>']
        ]
      },
      {
        id: 'pp-gt-regen-eff',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Gas Turbine Regenerator Effectiveness',
        latex: String.raw`\epsilon = \frac{h_5 - h_2}{h_4 - h_2} \approx \frac{T_5 - T_2}{T_4 - T_2}`,
        fallbackHtml: '&epsilon; = (h<sub>5</sub> &minus; h<sub>2</sub>)/(h<sub>4</sub> &minus; h<sub>2</sub>) &approx; (T<sub>5</sub> &minus; T<sub>2</sub>)/(T<sub>4</sub> &minus; T<sub>2</sub>)',
        legend: [
          ['&epsilon;', 'ratio of actual heat recovered (h<sub>5</sub>&minus;h<sub>2</sub>) to max possible (h<sub>4</sub>&minus;h<sub>2</sub>)'],
          ['States', '2 comp. exit, 5 regenerator air exit, 4 turbine exhaust (requires T<sub>4</sub> > T<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-gt-regen-e',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Regenerative Brayton Efficiency',
        latex: String.raw`e_{\text{regen}} = 1 - \frac{T_1}{T_3}\,r_p^{\frac{k - 1}{k}}`,
        fallbackHtml: 'e<sub>regen</sub> = 1 &minus; (T<sub>1</sub>/T<sub>3</sub>) r<sub>p</sub><sup>(k&minus;1)/k</sup>',
        legend: [
          ['T<sub>1</sub>, T<sub>3</sub>', 'compressor inlet and turbine inlet absolute temperatures'],
          ['r<sub>p</sub>', 'pressure ratio (valid only when T<sub>4</sub> > T<sub>2</sub>; lower r<sub>p</sub> raises regenerative eff.)']
        ]
      },
      {
        id: 'pp-gt-intercool',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Equal Stage Pressure Ratio (Intercooling / Reheat)',
        latex: String.raw`\frac{P_2}{P_1} = \frac{P_4}{P_3} = \sqrt{r_p}`,
        fallbackHtml: 'P<sub>2</sub> / P<sub>1</sub> = P<sub>4</sub> / P<sub>3</sub> = &radic;r<sub>p</sub>',
        legend: [
          ['Optimality', 'equal stage ratios minimize compressor work (intercooling) and maximize turbine work (reheat)'],
          ['Ericsson limit', 'adding more intercooling/reheat stages approaches the Ericsson cycle']
        ]
      },
      {
        id: 'pp-gt-thrust',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Jet Propulsion Thrust Force',
        latex: String.raw`F = \dot{m}(v_{\text{exit}} - v_{\text{inlet}})`,
        fallbackHtml: 'F = m&#775;(v<sub>exit</sub> &minus; v<sub>inlet</sub>)',
        legend: [
          ['F', 'propulsive thrust force in Newtons (N)'],
          ['m&#775;, v', 'air mass flow (kg/s) and exhaust / inlet velocities (m/s)']
        ]
      },
      {
        id: 'pp-gt-jet-p',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Jet Propulsive Power',
        latex: String.raw`W_p = F v_{\text{aircraft}}`,
        fallbackHtml: 'W<sub>p</sub> = F v<sub>aircraft</sub>',
        legend: [
          ['W<sub>p</sub>', 'propulsive power in Watts (e<sub>p</sub> = W&#775;<sub>p</sub> / (m&#775;<sub>f</sub> Q<sub>h</sub>))'],
          ['Diffuser / Nozzle', 'Diffuser: P&uarr;, KE&darr; | Nozzle: P&darr;, KE&uarr;']
        ]
      },
      {
        id: 'pp-gt-nhr',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Gas Turbine Net Heat Rate (NHR)',
        latex: String.raw`NHR = \frac{3600}{e_{tc}}`,
        fallbackHtml: 'NHR = 3600 / e<sub>tc</sub>',
        legend: [
          ['NHR', 'net heat rate in kJ/kWh'],
          ['e<sub>tc</sub>', 'overall thermal efficiency expressed as a decimal fraction']
        ]
      },

      // ==================== COMBINED GAS-STEAM CYCLE (Page 11, 9 cards) ====================
      {
        id: 'pp-cc-wgt',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Combined Cycle: Gas-Turbine Net Work',
        latex: String.raw`W_{gt} = m_g C_{pg}(T_3 - T_4) - m_a C_{pa}(T_2 - T_1)`,
        fallbackHtml: 'W<sub>gt</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub> &minus; T<sub>4</sub>) &minus; m<sub>a</sub>C<sub>pa</sub>(T<sub>2</sub> &minus; T<sub>1</sub>)',
        legend: [
          ['W<sub>gt</sub>', 'topping gas-turbine net work (~2/3 of combined plant output)'],
          ['e<sub>gt</sub>', 'topping cycle efficiency e<sub>gt</sub> = W<sub>gt</sub> / Q<sub>A</sub>']
        ]
      },
      {
        id: 'pp-cc-qexh',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Gas-Turbine Exhaust Energy Available to HRSG',
        latex: String.raw`Q_{\text{exh}} = m_g C_{pg}(T_4 - T_0) \approx Q_A - W_{gt}`,
        fallbackHtml: 'Q<sub>exh</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>4</sub> &minus; T<sub>0</sub>) &approx; Q<sub>A</sub> &minus; W<sub>gt</sub>',
        legend: [
          ['T<sub>4</sub>, T<sub>0</sub>', 'gas-turbine exhaust temperature and ambient temperature'],
          ['Q<sub>exh</sub>', 'maximum exhaust heat available above ambient T<sub>0</sub>']
        ]
      },
      {
        id: 'pp-cc-hrsg-bal',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'HRSG Exhaust-to-Steam Energy Balance',
        latex: String.raw`m_g C_{pg}(T_4 - T_5) = m_s(h_s - h_{fw})`,
        fallbackHtml: 'm<sub>g</sub>C<sub>pg</sub>(T<sub>4</sub> &minus; T<sub>5</sub>) = m<sub>s</sub>(h<sub>s</sub> &minus; h<sub>fw</sub>)',
        legend: [
          ['T<sub>5</sub>', 'HRSG stack exit gas temperature; pinch point = T<sub>gas,evap out</sub> &minus; t<sub>sat</sub>'],
          ['m<sub>s</sub>', 'steam generated m<sub>s</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>4</sub>&minus;T<sub>5</sub>) / (h<sub>s</sub>&minus;h<sub>fw</sub>)']
        ]
      },
      {
        id: 'pp-cc-hrsg-eff',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'HRSG Heat-Recovery Efficiency',
        latex: String.raw`e_{\text{HRSG}} = \frac{Q_{\text{HRSG}}}{Q_{\text{exh}}}`,
        fallbackHtml: 'e<sub>HRSG</sub> = Q<sub>HRSG</sub> / Q<sub>exh</sub>',
        legend: [
          ['Q<sub>HRSG</sub>', 'heat absorbed by steam m<sub>s</sub>(h<sub>s</sub> &minus; h<sub>fw</sub>)'],
          ['Q<sub>exh</sub>', 'exhaust energy above ambient m<sub>g</sub>C<sub>pg</sub>(T<sub>4</sub> &minus; T<sub>0</sub>)']
        ]
      },
      {
        id: 'pp-cc-hrsg-eps',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'HRSG Temperature Effectiveness',
        latex: String.raw`\epsilon = \frac{T_4 - T_5}{T_4 - T_{fw}}`,
        fallbackHtml: '&epsilon; = (T<sub>4</sub> &minus; T<sub>5</sub>) / (T<sub>4</sub> &minus; T<sub>fw</sub>)',
        legend: [
          ['T<sub>4</sub>, T<sub>5</sub>', 'exhaust gas entering HRSG and leaving stack'],
          ['T<sub>fw</sub>', 'entering feedwater temperature']
        ]
      },
      {
        id: 'pp-cc-wst',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Combined Cycle: Bottoming Steam Net Work',
        latex: String.raw`W_{st} = m_s(h_s - h_b)e_t - W_p`,
        fallbackHtml: 'W<sub>st</sub> = m<sub>s</sub>(h<sub>s</sub> &minus; h<sub>b</sub>)e<sub>t</sub> &minus; W<sub>p</sub>',
        legend: [
          ['W<sub>st</sub>', 'bottoming steam-turbine net work (~1/3 of combined plant output)'],
          ['W<sub>p</sub>', 'feedwater pump work m<sub>s</sub>v<sub>f</sub>(P<sub>boiler</sub> &minus; P<sub>c</sub>) / e<sub>p</sub>']
        ]
      },
      {
        id: 'pp-cc-est',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Combined Cycle: Bottoming Steam Efficiency',
        latex: String.raw`e_{st} = \frac{W_{st}}{Q_{\text{HRSG}}}`,
        fallbackHtml: 'e<sub>st</sub> = W<sub>st</sub> / Q<sub>HRSG</sub>',
        legend: [
          ['W<sub>st</sub>', 'net steam-cycle shaft work'],
          ['Q<sub>HRSG</sub>', 'heat supplied by HRSG to steam m<sub>s</sub>(h<sub>s</sub> &minus; h<sub>fw</sub>)']
        ]
      },
      {
        id: 'pp-cc-ecc',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Combined-Cycle Overall Thermal Efficiency',
        latex: String.raw`e_{cc} = e_{gt} + (1 - e_{gt})e_{\text{HRSG}}e_{st}`,
        fallbackHtml: 'e<sub>cc</sub> = e<sub>gt</sub> + (1 &minus; e<sub>gt</sub>) e<sub>HRSG</sub> e<sub>st</sub>',
        legend: [
          ['e<sub>cc</sub>', 'total efficiency (W<sub>gt</sub> + W<sub>st</sub>)/Q<sub>f</sub>; add Q<sub>supp</sub> in denominator if duct-fired'],
          ['NHR', 'combined net heat rate NHR = 3600 / e<sub>cc</sub>']
        ]
      },
      {
        id: 'pp-cc-ecc-ideal',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Combined-Cycle Efficiency Limit',
        latex: String.raw`e_{cc,\text{ideal}} = e_{gt} + e_{st} - e_{gt}e_{st}`,
        fallbackHtml: 'e<sub>cc,ideal</sub> = e<sub>gt</sub> + e<sub>st</sub> &minus; e<sub>gt</sub> e<sub>st</sub>',
        legend: [
          ['Condition', 'holds when all exhaust heat is recovered (e<sub>HRSG</sub> = 1) with no duct firing'],
          ['e<sub>gt</sub>, e<sub>st</sub>', 'gas-turbine topping and steam-turbine bottoming efficiencies']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-fc-air-ratio': { N_2: 'c1', O_2: 'c2' },
      'pp-fc-flue-mass': { W_fg: 'c1', W_a: 'c2', W_f: 'c4' },
      'pp-fc-dry-flue': { W_dg: 'c1' },
      'pp-fc-sgt': { SG_t: 'c1', t: 'c2' },
      'pp-fc-api': { SG: 'c1' },
      'pp-fc-baume': { SG: 'c1' },
      'pp-fc-dulong': { Q_h: 'c1', C: 'c2', H: 'c4' },
      'pp-fc-lhv': { Q_L: 'c1', Q_h: 'c2', H_2: 'c4' },
      'pp-fc-hhv-asme': { Q_h: 'c1' },
      'pp-fc-hhv-bs': { Q_h: 'c1', SG: 'c2' },
      'pp-fc-hhv-sk': { Q_h: 'c1' },
      'pp-fc-aft-solid': { C: 'c1', H: 'c2', S: 'c4' },
      'pp-fc-aft-approx': { Q_h: 'c1' },
      'pp-fc-afa-excess': { e: 'c1' },
      'pp-fc-afa-orsat': { C: 'c1', N_2: 'c2' },
      'pp-fc-equiv': { 'Φ': 'c1' },
      'pp-fc-hc-o2': { a: 'c1', n: 'c2', m: 'c4' },
      'pp-fc-hc-bal': { a: 'c1', n: 'c2', m: 'c4' },
      'pp-dp-vd': { D: 'c1', L: 'c2', N: 'c4' },
      'pp-dp-piston-v': { v: 'c1', L: 'c2', N: 'c4' },
      'pp-dp-pind': { P_ind: 'c1', P_mi: 'c2', V_D: 'c4' },
      'pp-dp-pmi': { P_mi: 'c1', A_c: 'c2', L_c: 'c4' },
      'pp-dp-pb-torque': { P_b: 'c1', T: 'c2', N: 'c4' },
      'pp-dp-pb-mep': { P_b: 'c1', P_mb: 'c2', V_D: 'c4' },
      'pp-dp-fp': { FP: 'c1', P_ind: 'c2', P_b: 'c4' },
      'pp-dp-em': { e_m: 'c1', P_b: 'c2', P_ind: 'c4' },
      'pp-dp-ev': { e_v: 'c1', V_a: 'c2', V_D: 'c4' },
      'pp-dp-eth': { e_tb: 'c1', P_b: 'c2', Q_h: 'c4' },
      'pp-dp-eeng': { e_eb: 'c1', e_tb: 'c2', e: 'c4' },
      'pp-dp-sfc': { SFC: 'c1', m_f: 'c2', P: 'c4' },
      'pp-dp-hr': { HR: 'c1', Q_h: 'c2', P: 'c4' },
      'pp-dp-whb': { m_s: 'c1', m_g: 'c2' },
      'pp-dp-jw': { m_jw: 'c1', m_w: 'c2' },
      'pp-dp-alt-p': { P_h: 'c1', P: 'c2', T: 'c4' },
      'pp-dp-alt-std': { P: 'c1', h: 'c2' },
      'pp-gt-wc': { W_c: 'c1', T_2: 'c2', T_1: 'c4' },
      'pp-gt-wt': { W_t: 'c1', T_3: 'c2', T_4: 'c4' },
      'pp-gt-qa': { Q_A: 'c1', T_3: 'c2', T_2: 'c4' },
      'pp-gt-wnet': { W_net: 'c1', W_t: 'c2', W_c: 'c4' },
      'pp-gt-ecomp': { T_2s: 'c1', T_2a: 'c2', T_1: 'c4' },
      'pp-gt-eturb': { T_4a: 'c1', T_4s: 'c2', T_3: 'c4' },
      'pp-gt-eth': { e_th: 'c1', W_ta: 'c2', Q_h: 'c4' },
      'pp-gt-regen-eff': { 'ε': 'c1', T_5: 'c2', T_4: 'c4' },
      'pp-gt-regen-e': { r_p: 'c1', T_1: 'c2', T_3: 'c4' },
      'pp-gt-intercool': { r_p: 'c1', P_2: 'c2', P_1: 'c4' },
      'pp-gt-thrust': { F: 'c1', v_exit: 'c2', v_inlet: 'c4' },
      'pp-gt-jet-p': { W_p: 'c1', F: 'c2' },
      'pp-gt-nhr': { NHR: 'c1', e_tc: 'c2' },
      'pp-cc-wgt': { W_gt: 'c1', T_3: 'c2', T_2: 'c4' },
      'pp-cc-qexh': { Q_exh: 'c1', T_4: 'c2', T_0: 'c4' },
      'pp-cc-hrsg-bal': { m_s: 'c1', T_4: 'c2', T_5: 'c4' },
      'pp-cc-hrsg-eff': { e_HRSG: 'c1', Q_HRSG: 'c2', Q_exh: 'c4' },
      'pp-cc-hrsg-eps': { 'ε': 'c1', T_4: 'c2', T_5: 'c4' },
      'pp-cc-wst': { W_st: 'c1', e_t: 'c2', W_p: 'c4' },
      'pp-cc-est': { e_st: 'c1', W_st: 'c2', Q_HRSG: 'c4' },
      'pp-cc-ecc': { e_cc: 'c1', e_gt: 'c2', e_st: 'c4' },
      'pp-cc-ecc-ideal': { e_gt: 'c1', e_st: 'c2' }
    },
    breakdowns: {
      'pp-fc-air-ratio': { latex: String.raw`1\text{ mol } O_2 + 3.76\text{ mol } N_2 = 4.76\text{ mol dry air}`, fallback: 'Every mole of atmospheric O2 carries 3.76 moles of inert N2' },
      'pp-fc-flue-mass': { latex: String.raw`\text{Conservation of mass: } W_{\text{products}} = W_{\text{air}} + W_{\text{fuel}}`, fallback: 'Total wet flue gas mass equals air mass plus fuel mass' },
      'pp-fc-dry-flue': { latex: String.raw`W_{dg} = \underbrace{\left(\frac{A}{F}\right)_a + 1}_{\text{total } W_{fg}\text{ per kg fuel}} - \text{moisture, SO}_2\text{, and ash}`, fallback: 'Subtract condensed H2O, SO2, and solid ash from wet flue gas mass' },
      'pp-fc-sgt': { latex: String.raw`\Delta SG = -0.00072\,SG_{15.6}(t - 15.6)\quad(t\text{ in }{}^\circ\text{C})`, fallback: 'Thermal expansion reduces liquid fuel density as temperature rises' },
      'pp-fc-api': { latex: String.raw`SG_{15.6} = \frac{141.5}{{}^\circ\text{API} + 131.5}`, fallback: 'Inverse relation: lower specific gravity yields higher °API' },
      'pp-fc-baume': { latex: String.raw`SG_{15.6} = \frac{140.5}{{}^\circ\text{Be} + 130.5}`, fallback: 'Inverse Baumé relation at standard 15.6 °C (60 °F)' },
      'pp-fc-dulong': { latex: String.raw`Q_h = 33820C + 144212\underbrace{\left(H - \frac{O}{8}\right)}_{\text{available } H_2} + 9304S`, fallback: 'Sums heating contributions of carbon, free hydrogen, and sulfur' },
      'pp-fc-lhv': { latex: String.raw`Q_L = Q_h - \underbrace{9H_2}_{\text{kg H}_2\text{O formed}} \cdot \underbrace{2442}_{\text{kJ/kg } h_{fg}}`, fallback: 'Subtracts latent heat of the 9 kg of water formed per kg of hydrogen' },
      'pp-fc-hhv-asme': { latex: String.raw`Q_h = 41130 + 139.6({}^\circ\text{API})\quad(\text{kJ/kg})`, fallback: 'Higher °API (lighter oil) means higher hydrogen content and higher HHV' },
      'pp-fc-hhv-bs': { latex: String.raw`Q_h = 51716 - 8793.8(SG)^2\quad(\text{kJ/kg})`, fallback: 'Bureau of Standards empirical quadratic fit in specific gravity' },
      'pp-fc-hhv-sk': { latex: String.raw`Q_h = 42450 - 93({}^\circ\text{Be} + 10)\quad(\text{kJ/kg})`, fallback: 'Sherman & Kropff empirical linear fit in degrees Baumé' },
      'pp-fc-aft-solid': { latex: String.raw`\left(\frac{A}{F}\right)_t = 11.5C + 34.5\left(H - \frac{O}{8}\right) + 4.3S`, fallback: 'Stoichiometric kg of dry air needed to burn C, free H, and S completely' },
      'pp-fc-aft-approx': { latex: String.raw`\left(\frac{A}{F}\right)_t \approx \frac{Q_h\text{ (kJ/kg)}}{3117}`, fallback: 'Quick rule of thumb when ultimate fuel composition is unavailable' },
      'pp-fc-afa-excess': { latex: String.raw`\left(\frac{A}{F}\right)_a = \left(\frac{A}{F}\right)_t + e\left(\frac{A}{F}\right)_t = \left(\frac{A}{F}\right)_t(1 + e)`, fallback: 'Scales stoichiometric air by (1 + excess-air fraction)' },
      'pp-fc-afa-orsat': { latex: String.raw`\left(\frac{A}{F}\right)_a = \frac{1}{32.72}\left(\frac{C \cdot N_2}{CO_2 + CO}\right)`, fallback: 'Links carbon mass fraction C to dry Orsat N2 and carbon-gas percentages' },
      'pp-fc-equiv': { latex: String.raw`\Phi = \frac{(A/F)_t}{(A/F)_a} = \frac{1}{1 + e}`, fallback: 'Reciprocal of (1 + e): lean mixtures have Φ < 1, rich have Φ > 1' },
      'pp-fc-hc-o2': { latex: String.raw`C_n H_m + a O_2 \to n CO_2 + \frac{m}{2}H_2O \implies a = n + \frac{m}{4}`, fallback: 'n moles O2 for carbon plus m/4 moles O2 for hydrogen' },
      'pp-fc-hc-bal': { latex: String.raw`\text{Total } O_2\text{ in} = a(1+e) \implies \text{unburned } O_2\text{ out} = ea`, fallback: 'Complete combustion equation with excess air fraction e' },
      'pp-dp-vd': { latex: String.raw`V_D = \underbrace{\left(\frac{\pi}{4}D^2 L\right)}_{\text{1 cylinder}} \cdot N \cdot n_c n_p`, fallback: 'Swept volume rate across all working cylinder ends' },
      'pp-dp-piston-v': { latex: String.raw`v = (2L\text{ per rev}) \times N\text{ (rev/s)} = 2LN`, fallback: 'Piston travels 2 strokes (down + up) per crankshaft revolution' },
      'pp-dp-pind': { latex: String.raw`P_{\text{ind}}\text{ (kW)} = P_{mi}\text{ (kPa)} \times V_D\text{ (m}^3/\text{s)}`, fallback: 'Gas power developed on piston crowns before mechanical friction' },
      'pp-dp-pmi': { latex: String.raw`P_{mi} = \underbrace{\left(\frac{A_c}{L_c}\right)}_{\text{mean card height}} \times S_c`, fallback: 'Average card height times indicator spring stiffness gives P_mi' },
      'pp-dp-pb-torque': { latex: String.raw`P_b = T\omega = T(2\pi N)`, fallback: 'Shaft torque times angular speed ω = 2πN' },
      'pp-dp-pb-mep': { latex: String.raw`P_b = e_m P_{\text{ind}} = (e_m P_{mi})V_D = P_{mb}V_D`, fallback: 'Brake MEP times displacement volume rate gives useful shaft power' },
      'pp-dp-fp': { latex: String.raw`P_{\text{ind}} = P_b + FP \implies FP_1 = FP_2\text{ (Morse test)}`, fallback: 'Difference between indicated cylinder power and brake output' },
      'pp-dp-em': { latex: String.raw`e_m = \frac{P_b}{P_{\text{ind}}} = \frac{P_{mb}}{P_{mi}} < 1`, fallback: 'Fraction of cylinder indicated power delivered to the crankshaft' },
      'pp-dp-ev': { latex: String.raw`e_v = \frac{\text{actual intake air volume } V_a}{\text{swept displacement } V_D}`, fallback: 'Measures cylinder breathing effectiveness during intake' },
      'pp-dp-eth': { latex: String.raw`e_{tb} = \frac{P_b}{Q_A} = \frac{P_b}{m_f Q_h}`, fallback: 'Ratio of brake shaft power to total fuel chemical energy rate' },
      'pp-dp-eeng': { latex: String.raw`e_{eb} = \frac{e_{tb}}{e_{\text{ideal cycle}}}`, fallback: 'Compares real engine thermal efficiency against ideal air-standard cycle' },
      'pp-dp-sfc': { latex: String.raw`SFC = \frac{m_f\text{ (kg/s)} \times 3600\text{ (s/h)}}{P\text{ (kW)}} = \text{kg/kWh}`, fallback: 'Fuel mass burned per kilowatt-hour of output' },
      'pp-dp-hr': { latex: String.raw`HR = SFC \times Q_h = \frac{3600}{e_t}\quad(\text{kJ/kWh})`, fallback: 'Fuel thermal energy required per kilowatt-hour of output' },
      'pp-dp-whb': { latex: String.raw`Q_{\text{steam}} = m_s(h_s - h_f) = e_b Q_{\text{gas}}`, fallback: 'Exhaust gas enthalpy drop generates steam in waste-heat boiler' },
      'pp-dp-jw': { latex: String.raw`Q_{\text{cooling}} = m_{jw}C_{pw}\Delta T_{jw} = m_w C_{pw}\Delta T_w`, fallback: 'Equal specific heats cancel in closed water-to-water heat exchanger' },
      'pp-dp-alt-p': { latex: String.raw`\frac{P_h}{P_s} = \left(\frac{P}{29.92}\right)\sqrt{\frac{T}{520}}\quad(\text{ICAO standard})`, fallback: 'Combines barometric pressure drop and temperature change at altitude' },
      'pp-dp-alt-std': { latex: String.raw`P\text{ (inHg)} = 29.92 - \frac{h\text{ (ft)}}{1000}`, fallback: 'Barometric pressure drops ~1 inHg per 1,000 ft of elevation' },
      'pp-gt-wc': { latex: String.raw`W_c = m_a(h_2 - h_1) = m_a C_{pa}(T_2 - T_1)`, fallback: 'Steady-flow enthalpy rise across the adiabatic compressor' },
      'pp-gt-wt': { latex: String.raw`W_t = m_g(h_3 - h_4) = m_g C_{pg}(T_3 - T_4)`, fallback: 'Steady-flow enthalpy drop across the adiabatic gas turbine' },
      'pp-gt-qa': { latex: String.raw`Q_A = m_g(h_3 - h_2) = m_g C_{pg}(T_3 - T_2)`, fallback: 'Constant-pressure heat addition in the combustion chamber' },
      'pp-gt-wnet': { latex: String.raw`W_{\text{net}} = W_t - W_c - W_{\text{aux}}`, fallback: 'Net shaft power equals turbine work minus compressor and auxiliaries' },
      'pp-gt-ecomp': { latex: String.raw`e_{\text{comp}} = \frac{\text{ideal rise } (T_{2s} - T_1)}{\text{actual rise } (T_{2a} - T_1)} < 1`, fallback: 'Irreversibility raises actual compressor exit temperature T2a > T2s' },
      'pp-gt-eturb': { latex: String.raw`e_{\text{turb}} = \frac{\text{actual drop } (T_3 - T_{4a})}{\text{ideal drop } (T_3 - T_{4s})} < 1`, fallback: 'Irreversibility lowers actual turbine temperature drop (T4a > T4s)' },
      'pp-gt-eth': { latex: String.raw`e_{th} = \frac{W_{ta} - W_{ca} - W_{\text{aux}}}{Q_f}`, fallback: 'Actual net shaft output divided by fuel heating input mf·Qh' },
      'pp-gt-regen-eff': { latex: String.raw`\epsilon = \frac{T_5 - T_2}{T_4 - T_2}\quad(\text{requires } T_4 > T_2)`, fallback: 'Fraction of exhaust-to-compressor temperature gap recovered' },
      'pp-gt-regen-e': { latex: String.raw`e_{\text{regen}} = 1 - \left(\frac{T_1}{T_3}\right)r_p^{(k-1)/k}`, fallback: 'Ideal regenerative Brayton efficiency with ε = 100%' },
      'pp-gt-intercool': { latex: String.raw`r_{p,\text{stage}} = \sqrt{r_{p,\text{total}}} \implies P_{\text{int}} = \sqrt{P_1 P_4}`, fallback: 'Equal pressure ratio per stage minimizes compression / maximizes expansion' },
      'pp-gt-thrust': { latex: String.raw`F = \dot{m}\Delta v = \dot{m}(v_{\text{exit}} - v_{\text{inlet}})`, fallback: 'Momentum flux increase from intake to nozzle exit produces thrust' },
      'pp-gt-jet-p': { latex: String.raw`W_p = F v_{\text{aircraft}} = \dot{m}(v_{\text{exit}} - v_{\text{inlet}})v_{\text{aircraft}}`, fallback: 'Thrust force multiplied by aircraft flight speed' },
      'pp-gt-nhr': { latex: String.raw`NHR = \frac{3600\text{ kJ/kWh}}{e_{tc}}`, fallback: 'Fuel energy input in kJ per kWh of electrical output' },
      'pp-cc-wgt': { latex: String.raw`W_{gt} = W_{t,\text{gas}} - W_{c,\text{air}}`, fallback: 'Net work produced by the topping Brayton gas-turbine unit' },
      'pp-cc-qexh': { latex: String.raw`Q_{\text{exh}} = m_g C_{pg}(T_4 - T_0) \approx Q_A(1 - e_{gt})`, fallback: 'Thermal energy in turbine exhaust relative to ambient T0' },
      'pp-cc-hrsg-bal': { latex: String.raw`Q_{\text{HRSG}} = m_g C_{pg}(T_4 - T_5) = m_s(h_s - h_{fw})`, fallback: 'Heat lost cooling exhaust from T4 to stack T5 boils feedwater into steam' },
      'pp-cc-hrsg-eff': { latex: String.raw`e_{\text{HRSG}} = \frac{T_4 - T_5}{T_4 - T_0}\quad(\text{const. } C_{pg})`, fallback: 'Fraction of available exhaust heat captured by the HRSG' },
      'pp-cc-hrsg-eps': { latex: String.raw`\epsilon = \frac{T_4 - T_5}{T_4 - T_{fw}}`, fallback: 'Ratio of actual gas temperature drop to max gas-to-feedwater span' },
      'pp-cc-wst': { latex: String.raw`W_{st} = W_{t,\text{steam,actual}} - W_{\text{pump}}`, fallback: 'Net work produced by the bottoming Rankine steam unit' },
      'pp-cc-est': { latex: String.raw`e_{st} = \frac{W_{st}}{Q_{\text{HRSG}}}`, fallback: 'Bottoming Rankine thermal efficiency based on HRSG heat input' },
      'pp-cc-ecc': { latex: String.raw`e_{cc} = \underbrace{e_{gt}}_{\text{gas}} + \underbrace{(1 - e_{gt})e_{\text{HRSG}}e_{st}}_{\text{steam}}`, fallback: 'Topping efficiency plus steam share of gas-turbine rejected heat' },
      'pp-cc-ecc-ideal': { latex: String.raw`\text{Set } e_{\text{HRSG}} = 1 \text{ in } e_{cc} \implies e_{gt} + e_{st} - e_{gt}e_{st}`, fallback: 'Theoretical ceiling when 100% of exhaust heat enters the steam cycle' }
    },
    notes: {
      'pp-fc-air-ratio': { intuition: 'Dry air is 21% O2 and 79% N2 by volume (moles), so every 1 mol O2 brings 79/21 = 3.76 mol N2.', trap: 'Do not confuse mole/volume composition (21% O2, 79% N2) with mass composition (23% O2, 77% N2).' },
      'pp-fc-flue-mass': { intuition: 'Total mass entering the furnace (air + fuel) equals total wet flue gas mass leaving.', trap: 'Includes water vapor formed from burning hydrogen and fuel moisture.' },
      'pp-fc-dry-flue': { intuition: 'Orsat apparatus absorbs H2O and SO2, measuring only dry flue gas constituents.', trap: 'Keep all terms on a per-kg-fuel basis (mf = 1 kg).' },
      'pp-fc-sgt': { intuition: 'Fuel oil expands when heated, reducing its specific gravity relative to standard 15.6 °C (60 °F).', trap: 'Use 0.00072(t − 15.6) for °C, and 0.0004(t − 60) for °F.' },
      'pp-fc-api': { intuition: 'Higher °API indicates a lighter, less dense petroleum product (water = 10 °API; gasoline ~ 60 °API).', trap: 'Always use SG at standard 15.6 °C (60 °F) in the °API formula.' },
      'pp-fc-baume': { intuition: 'Alternative hydrometer gravity scale used in older fuel specifications.', trap: 'Notice the constants: 140.5 and 130.5 for °Be vs. 141.5 and 131.5 for °API.' },
      'pp-fc-dulong': { intuition: 'Estimates solid fuel HHV from ultimate analysis; oxygen in fuel combines with O/8 of hydrogen, leaving (H − O/8) free to burn.', trap: 'Enter C, H, O, S as decimal mass fractions (e.g. 75% C -> 0.75).' },
      'pp-fc-lhv': { intuition: 'HHV condenses exhaust water vapor to liquid; LHV subtracts the 2442 kJ/kg latent heat of the 9 kg water formed per kg H2.', trap: 'Convert %H2 = 26 − 15(SG) from percent to decimal before multiplying by 9 × 2442.' },
      'pp-fc-hhv-asme': { intuition: 'Quick petroleum HHV estimator when only °API is specified.', trap: 'Returns kJ/kg directly.' },
      'pp-fc-hhv-bs': { intuition: 'Bureau of Standards empirical correlation relating petroleum HHV to specific gravity squared.', trap: 'Returns kJ/kg; remember heavier oils (larger SG) have lower heating value per kg.' },
      'pp-fc-hhv-sk': { intuition: 'Sherman & Kropff correlation estimating fuel-oil HHV from Baumé gravity.', trap: 'Add 10 to °Be BEFORE multiplying by 93.' },
      'pp-fc-aft-solid': { intuition: 'Computes minimum stoichiometric air required for complete combustion of C, free H, and S.', trap: 'C, H, O, S must be decimal mass fractions (not percentages).' },
      'pp-fc-aft-approx': { intuition: 'Handy board-exam shortcut when fuel heating value Qh (kJ/kg) is given without ultimate analysis.', trap: 'Requires Qh in kJ/kg (not Btu/lb).' },
      'pp-fc-afa-excess': { intuition: 'Industrial burners supply excess air (e > 0) to prevent incomplete combustion and CO formation.', trap: 'Enter excess air e as a decimal (e.g. 20% excess air -> 1 + e = 1.20).' },
      'pp-fc-afa-orsat': { intuition: 'Determines actual air-fuel ratio directly from dry Orsat flue-gas readings and fuel carbon fraction C.', trap: 'C is a decimal mass fraction (0.80 for 80%), while N2, CO2, CO are Orsat percentages.' },
      'pp-fc-equiv': { intuition: 'Equivalence ratio Φ compares theoretical air to actual air; equals 1/(1 + e).', trap: 'Φ < 1 means LEAN (excess air); Φ > 1 means RICH (excess fuel).' },
      'pp-fc-hc-o2': { intuition: 'Each C atom needs 1 O2 (to form CO2) and every 4 H atoms need 1 O2 (to form 2 H2O).', trap: 'Gives moles of O2; multiply by 4.76 to get moles of dry air.' },
      'pp-fc-hc-bal': { intuition: 'Complete mole balance for any hydrocarbon burned with excess air fraction e.', trap: 'Convert mole ratio to mass A/F ratio using air MW = 28.97 and fuel MW = 12n + m.' },
      'pp-dp-vd': { intuition: 'Total volume swept per second across all cylinders; divide N by 2 for 4-stroke engines.', trap: 'Keep D and L in meters and N in rev/s so V_D is in m³/s.' },
      'pp-dp-piston-v': { intuition: 'Measures mechanical wear and inertia stress limits (typically 6–12 m/s in stationary diesels).', trap: 'Convert N from rpm to rev/s (divide by 60) before multiplying by 2L.' },
      'pp-dp-pind': { intuition: 'Total power transferred by combustion gases to the pistons before friction losses.', trap: 'With P_mi in kPa and V_D in m³/s, P_ind comes out directly in kW.' },
      'pp-dp-pmi': { intuition: 'Indicator card area divided by card length gives mean height; multiplying by spring scale converts to pressure.', trap: 'If both working-cylinder and crankcase cards are taken, subtract crankcase P_mi.' },
      'pp-dp-pb-torque': { intuition: 'Measured at the flywheel/dynamometer using brake force F at arm radius r (T = Fr).', trap: 'Ensure N is in rev/s (rpm / 60) and T is in kN·m for kW (or N·m for Watts).' },
      'pp-dp-pb-mep': { intuition: 'Brake MEP is the net effective pressure after subtracting friction MEP (P_mb = e_m P_mi).', trap: 'Use V_D in m³/s and P_mb in kPa for kW.' },
      'pp-dp-fp': { intuition: 'In a Morse test, cutting fuel to one cylinder keeps FP unchanged so the brake power drop equals that cylinder\'s P_ind.', trap: 'FP stays constant at fixed engine speed regardless of how many cylinders fire.' },
      'pp-dp-em': { intuition: 'Ratio of shaft brake output to cylinder indicated power (typically 80%–90%).', trap: 'Also equals P_mb / P_mi because V_D cancels.' },
      'pp-dp-ev': { intuition: 'Naturally aspirated diesels have ev ≈ 80%–90%; turbocharged diesels can exceed 100%.', trap: 'Both Va and VD must be in identical volume-flow units.' },
      'pp-dp-eth': { intuition: 'Measures how effectively chemical fuel heat m_f·Qh converts into useful shaft power.', trap: 'Keep m_f in kg/s when P_b is in kW and Qh is in kJ/kg.' },
      'pp-dp-eeng': { intuition: 'Relative efficiency showing how close the real engine comes to its ideal air-standard cycle.', trap: 'Enter both e_tb and ideal e as decimals (or both as percentages).' },
      'pp-dp-sfc': { intuition: 'Lower SFC means better fuel economy (typical stationary diesel BSFC ≈ 0.20–0.25 kg/kWh).', trap: 'Convert m_f from kg/hr to kg/s (÷ 3600) or simply divide m_f (kg/hr) directly by P (kW).' },
      'pp-dp-hr': { intuition: 'Links fuel economy directly to thermal efficiency: HR = 3600 / e_t.', trap: 'Specify whether HR is based on indicated, brake, or generator kW.' },
      'pp-dp-whb': { intuition: 'Recovers exhaust heat (~26% of fuel energy) to generate process steam.', trap: 'Exhaust mass flow m_g equals air flow PLUS fuel flow (m_a + m_f).' },
      'pp-dp-jw': { intuition: 'Heat absorbed by closed-loop engine jacket water equals heat rejected to raw cooling water.', trap: 'If specific heats differ (e.g. glycol coolant), include Cp on each side.' },
      'pp-dp-alt-p': { intuition: 'Higher altitude thins air density, reducing oxygen intake and derating naturally aspirated engine power.', trap: 'Requires English units: P in inHg (std 29.92) and T in °R (std 520).' },
      'pp-dp-alt-std': { intuition: 'ICAO standard atmosphere barometric pressure drops 1 inHg per 1,000 ft of altitude.', trap: 'Elevation h MUST be entered in feet.' },
      'pp-gt-wc': { intuition: 'Compressor absorbs 40%–60% of total turbine work in a gas turbine plant.', trap: 'Use actual compressor exit T_2a (not T_2s) for real-cycle calculations.' },
      'pp-gt-wt': { intuition: 'Hot combustion gas expands through the turbine to drive both the compressor and generator.', trap: 'Use actual exhaust T_4a (not T_4s) for real-cycle work.' },
      'pp-gt-qa': { intuition: 'Heat added at constant pressure in the combustion chamber.', trap: 'Use compressor discharge T_2a (or regenerator exit T_5 if regenerative).' },
      'pp-gt-wnet': { intuition: 'Net output available to drive the electrical generator.', trap: 'Set W_aux = 0 when auxiliary power is not mentioned.' },
      'pp-gt-ecomp': { intuition: 'Isentropic efficiency of the compressor (typically 80%–88%).', trap: 'Ideal temperature rise (T_2s − T_1) goes in the NUMERATOR so e_comp < 1.' },
      'pp-gt-eturb': { intuition: 'Isentropic efficiency of the gas turbine (typically 85%–92%).', trap: 'Actual temperature drop (T_3 − T_4a) goes in the NUMERATOR so e_turb < 1.' },
      'pp-gt-eth': { intuition: 'Actual net shaft work divided by total fuel heat input m_f·Qh.', trap: 'For overall plant efficiency e_tc, use net generator electrical output in the numerator.' },
      'pp-gt-regen-eff': { intuition: 'Measures how closely compressed air T_5 approaches hot turbine exhaust T_4.', trap: 'Regeneration is useful ONLY when T_4 > T_2.' },
      'pp-gt-regen-e': { intuition: 'Unlike simple Brayton, regenerative Brayton efficiency DECREASES as pressure ratio r_p rises.', trap: 'Requires absolute temperatures T_1 and T_3 (K or °R).' },
      'pp-gt-intercool': { intuition: 'Splitting compression with intercooling or expansion with reheat works best when all stages share the same pressure ratio.', trap: 'For s stages, each stage pressure ratio is (r_p)^(1/s).' },
      'pp-gt-thrust': { intuition: 'Turbojet accelerates exhaust gases far above inlet airspeed to create forward reaction thrust.', trap: 'For a stationary test stand, v_inlet = 0 so F = ṁ · v_exit.' },
      'pp-gt-jet-p': { intuition: 'Useful propulsive power equals thrust times aircraft flight speed.', trap: 'Keep F in N and v in m/s for Watts (divide by 1000 for kW).' },
      'pp-gt-nhr': { intuition: 'Converts overall decimal efficiency e_tc directly into net heat rate (kJ/kWh).', trap: 'Enter e_tc as a decimal (e.g. 0.36 -> 10,000 kJ/kWh).' },
      'pp-cc-wgt': { intuition: 'Gas turbine acts as the high-temperature topping cycle, generating roughly 2/3 of total combined output.', trap: 'Use actual temperatures T_2, T_3, T_4 when analyzing real combined plants.' },
      'pp-cc-qexh': { intuition: 'Total exhaust thermal energy above ambient T_0 available to drive the bottoming steam plant.', trap: 'Q_exh ≈ Q_A − W_gt holds when radiation/casing losses are negligible.' },
      'pp-cc-hrsg-bal': { intuition: 'Heat recovered from cooling exhaust gas (T_4 -> T_5) boils feedwater into superheated steam.', trap: 'Check pinch point: gas leaving evaporator must stay above steam saturation temp t_sat.' },
      'pp-cc-hrsg-eff': { intuition: 'Fraction of total available exhaust heat Q_exh actually transferred to the steam cycle.', trap: 'Always ≤ 1 because stack temperature T_5 must stay above ambient T_0 (and dew point).' },
      'pp-cc-hrsg-eps': { intuition: 'Heat-exchanger temperature effectiveness of the HRSG.', trap: 'Denominator uses entering feedwater temperature T_fw (not ambient T_0).' },
      'pp-cc-wst': { intuition: 'Bottoming Rankine steam turbine generates roughly 1/3 of total combined-cycle output without extra fuel.', trap: 'Subtract feedwater pump work W_p from actual steam turbine output.' },
      'pp-cc-est': { intuition: 'Thermal efficiency of the bottoming Rankine cycle alone.', trap: 'Denominator is Q_HRSG (heat given to steam), NOT topping fuel heat Q_f.' },
      'pp-cc-ecc': { intuition: 'Combines topping efficiency plus bottoming recovery of the (1 − e_gt) exhaust stream, routinely reaching 55%–62%.', trap: 'If duct firing Q_supp is used, compute e_cc = (W_gt + W_st)/(Q_f + Q_supp).' },
      'pp-cc-ecc-ideal': { intuition: 'Upper bound for a combined cycle when e_HRSG = 100% and no supplementary firing is used.', trap: 'Subtract the product e_gt·e_st so you do not double-count work already extracted.' }
    },
    examples: {
      'pp-fc-air-ratio': { prompt: 'Burning fuel requires 2 mol O2. How many moles of N2 and dry air accompany it?', given: [['O2', '2 mol'], ['N2/O2', '3.76']], steps: [String.raw`N_2 = 2(3.76) = 7.52\text{ mol},\qquad \text{Dry air} = 2 + 7.52 = 9.52\text{ mol}`], results: [{ label: 'N2 / Air', text: '7.52 / 9.52 mol' }] },
      'pp-fc-flue-mass': { prompt: '1 kg fuel burns with 15.5 kg air. Find total wet flue gas mass W_fg.', given: [['Wa', '15.5 kg'], ['Wf', '1 kg']], steps: [String.raw`W_{fg} = 15.5 + 1 = 16.5\text{ kg/kg fuel}`], results: [{ label: 'W_fg', text: '16.5 kg/kg fuel' }] },
      'pp-fc-dry-flue': { prompt: 'Actual (A/F)_a = 16, with H2O = 0.9, SO2 = 0.02, ash = 0.08 kg/kg fuel. Find W_dg.', given: [['(A/F)_a', '16'], ['Losses', '1.00']], steps: [String.raw`W_{dg} = 16 + 1 - (0.02 + 0.9 + 0.08) = 16.0\text{ kg/kg fuel}`], results: [{ label: 'W_dg', text: '16.0 kg/kg fuel' }] },
      'pp-fc-sgt': { prompt: 'Fuel has SG_15.6 = 0.88. Find SG at t = 35.6 °C (Δt = 20 °C).', given: [['SG_15.6', '0.88'], ['t − 15.6', '20 °C']], steps: [String.raw`SG_{35.6} = 0.88\big[1 - 0.00072(20)\big] = 0.88(0.9856) = 0.867`], results: [{ label: 'SG_35.6', text: '0.867' }] },
      'pp-fc-api': { prompt: 'Fuel oil has SG_15.6 = 0.876. Find its °API gravity.', given: [['SG_15.6', '0.876']], steps: [String.raw`{}^\circ\text{API} = \frac{141.5}{0.876} - 131.5 = 161.53 - 131.5 = 30.0^\circ\text{API}`], results: [{ label: '°API', text: '30.0 °API' }] },
      'pp-fc-baume': { prompt: 'Fuel oil has SG_15.6 = 0.876. Find its Baumé gravity (°Be).', given: [['SG_15.6', '0.876']], steps: [String.raw`{}^\circ\text{Be} = \frac{140.5}{0.876} - 130.5 = 160.39 - 130.5 = 29.9^\circ\text{Be}`], results: [{ label: '°Be', text: '29.9 °Be' }] },
      'pp-fc-dulong': { prompt: 'Coal has C = 0.75, H = 0.05, O = 0.08, S = 0.01. Find HHV via Dulong-Petit.', given: [['H − O/8', '0.05 − 0.01 = 0.04']], steps: [String.raw`Q_h = 33820(0.75) + 144212(0.04) + 9304(0.01) = 31,226.5\text{ kJ/kg}`], results: [{ label: 'HHV (Qh)', text: '31,227 kJ/kg' }] },
      'pp-fc-lhv': { prompt: 'Fuel has HHV = 44,000 kJ/kg and H2 = 0.12. Find LHV (Q_L).', given: [['Qh', '44,000'], ['H2', '0.12']], steps: [String.raw`Q_L = 44,000 - 9(0.12)(2442) = 41,362.6\text{ kJ/kg}`], results: [{ label: 'LHV (QL)', text: '41,363 kJ/kg' }] },
      'pp-fc-hhv-asme': { prompt: 'Estimate ASME HHV for a 28 °API diesel fuel.', given: [['°API', '28']], steps: [String.raw`Q_h = 41130 + 139.6(28) = 45,038.8\text{ kJ/kg}`], results: [{ label: 'Qh', text: '45,039 kJ/kg' }] },
      'pp-fc-hhv-bs': { prompt: 'Estimate Bureau of Standards HHV for oil with SG = 0.85.', given: [['SG', '0.85']], steps: [String.raw`Q_h = 51716 - 8793.8(0.85^2) = 51716 - 6353.5 = 45,362.5\text{ kJ/kg}`], results: [{ label: 'Qh', text: '45,363 kJ/kg' }] },
      'pp-fc-hhv-sk': { prompt: 'Estimate Sherman & Kropff HHV for oil with 30 °Be.', given: [['°Be', '30']], steps: [String.raw`Q_h = 42450 - 93(30 + 10) = 42450 - 3720 = 38,730\text{ kJ/kg}`], results: [{ label: 'Qh', text: '38,730 kJ/kg' }] },
      'pp-fc-aft-solid': { prompt: 'Coal has C = 0.75, H = 0.05, O = 0.08, S = 0.01. Find theoretical (A/F)_t.', given: [['H − O/8', '0.04']], steps: [String.raw`\left(\frac{A}{F}\right)_t = 11.5(0.75) + 34.5(0.04) + 4.3(0.01) = 10.05\text{ kg/kg}`], results: [{ label: '(A/F)_t', text: '10.05 kg/kg' }] },
      'pp-fc-aft-approx': { prompt: 'Fuel has Qh = 43,638 kJ/kg (ultimate analysis unknown). Estimate (A/F)_t.', given: [['Qh', '43,638 kJ/kg']], steps: [String.raw`\left(\frac{A}{F}\right)_t = \frac{43,638}{3117} = 14.0\text{ kg/kg}`], results: [{ label: '(A/F)_t', text: '14.0 kg/kg' }] },
      'pp-fc-afa-excess': { prompt: 'Coal has (A/F)_t = 10.5 and burns with 20% excess air. Find (A/F)_a.', given: [['(A/F)_t', '10.5'], ['e', '0.20']], steps: [String.raw`\left(\frac{A}{F}\right)_a = 10.5(1 + 0.20) = 12.6\text{ kg/kg}`], results: [{ label: '(A/F)_a', text: '12.6 kg/kg' }] },
      'pp-fc-afa-orsat': { prompt: 'Fuel has C = 0.80; Orsat reads N2 = 80%, CO2 = 14%, CO = 1%. Find (A/F)_a.', given: [['C', '0.80'], ['N2', '80'], ['CO2 + CO', '15']], steps: [String.raw`\left(\frac{A}{F}\right)_a = \frac{1}{32.72}\left(\frac{0.80 \times 80}{14 + 1}\right) = \frac{64}{490.8} = 13.04\text{ kg/kg}`], results: [{ label: '(A/F)_a', text: '13.04 kg/kg' }] },
      'pp-fc-equiv': { prompt: 'Engine has (A/F)_t = 14.7 and runs at (A/F)_a = 17.64. Find Φ.', given: [['(A/F)_t', '14.7'], ['(A/F)_a', '17.64']], steps: [String.raw`\Phi = \frac{14.7}{17.64} = 0.833\text{ (lean)}`], results: [{ label: 'Φ', text: '0.833 (Lean)' }] },
      'pp-fc-hc-o2': { prompt: 'Find stoichiometric O2 moles (a) for octane C8H18.', given: [['n', '8'], ['m', '18']], steps: [String.raw`a = 8 + \frac{18}{4} = 12.5\text{ mol } O_2`], results: [{ label: 'O2 moles a', text: '12.5 mol' }] },
      'pp-fc-hc-bal': { prompt: 'Burn 1 mol methane CH4 (a = 2) with 20% excess air (e = 0.20). Find exhaust O2 moles.', given: [['a', '2'], ['e', '0.20']], steps: [String.raw`\text{Free } O_2 = e\cdot a = 0.20(2) = 0.40\text{ mol } O_2\;\;(\text{with } 1CO_2 + 2H_2O + 9.024N_2)`], results: [{ label: 'Free O2', text: '0.40 mol' }] },
      'pp-dp-vd': { prompt: '4-stroke, 6-cylinder diesel has D = 0.2 m, L = 0.3 m at 600 rpm (N_eff = 5/s). Find V_D.', given: [['D, L', '0.2, 0.3 m'], ['N_eff, nc', '5/s, 6']], steps: [String.raw`V_D = \frac{\pi}{4}(0.2^2)(0.3)(5)(6) = 0.2827\text{ m}^3/\text{s}`], results: [{ label: 'V_D', text: '0.283 m³/s' }] },
      'pp-dp-piston-v': { prompt: 'Diesel engine with stroke L = 0.3 m runs at 600 rpm (10 rev/s). Find mean piston speed.', given: [['L', '0.3 m'], ['N', '10 rev/s']], steps: [String.raw`v = 2(0.3)(10) = 6.0\text{ m/s}`], results: [{ label: 'Piston speed v', text: '6.0 m/s' }] },
      'pp-dp-pind': { prompt: 'Diesel has P_mi = 900 kPa and displacement rate V_D = 0.30 m³/s. Find P_ind.', given: [['P_mi', '900 kPa'], ['V_D', '0.30 m³/s']], steps: [String.raw`P_{\text{ind}} = 900(0.30) = 270\text{ kW}`], results: [{ label: 'P_ind', text: '270 kW' }] },
      'pp-dp-pmi': { prompt: 'Indicator card has area 450 mm², length 75 mm, spring scale 150 kPa/mm. Find P_mi.', given: [['Ac', '450 mm²'], ['Lc', '75 mm'], ['Sc', '150 kPa/mm']], steps: [String.raw`P_{mi} = \frac{450(150)}{75} = 900\text{ kPa}`], results: [{ label: 'P_mi', text: '900 kPa' }] },
      'pp-dp-pb-torque': { prompt: 'Engine produces torque T = 1.2 kN·m at 3000 rpm (50 rev/s). Find brake power P_b.', given: [['T', '1.2 kN·m'], ['N', '50 rev/s']], steps: [String.raw`P_b = 2\pi(1.2)(50) = 377.0\text{ kW}`], results: [{ label: 'P_b', text: '377 kW' }] },
      'pp-dp-pb-mep': { prompt: 'Engine has P_mb = 750 kPa and V_D = 0.40 m³/s. Find brake power P_b.', given: [['P_mb', '750 kPa'], ['V_D', '0.40 m³/s']], steps: [String.raw`P_b = 750(0.40) = 300\text{ kW}`], results: [{ label: 'P_b', text: '300 kW' }] },
      'pp-dp-fp': { prompt: 'Engine develops P_ind = 500 kW and brake output P_b = 420 kW. Find friction power FP.', given: [['P_ind', '500 kW'], ['P_b', '420 kW']], steps: [String.raw`FP = 500 - 420 = 80\text{ kW}`], results: [{ label: 'FP', text: '80 kW' }] },
      'pp-dp-em': { prompt: 'Diesel has P_b = 420 kW and P_ind = 500 kW. Find mechanical efficiency e_m.', given: [['P_b', '420 kW'], ['P_ind', '500 kW']], steps: [String.raw`e_m = \frac{420}{500} = 84\%`], results: [{ label: 'e_m', text: '84%' }] },
      'pp-dp-ev': { prompt: 'Engine draws V_a = 0.255 m³/s actual air with displacement V_D = 0.30 m³/s. Find e_v.', given: [['Va', '0.255'], ['VD', '0.30']], steps: [String.raw`e_v = \frac{0.255}{0.30} = 85\%`], results: [{ label: 'e_v', text: '85%' }] },
      'pp-dp-eth': { prompt: 'Diesel develops P_b = 400 kW burning 0.025 kg/s fuel (Qh = 44,000 kJ/kg). Find e_tb.', given: [['P_b', '400 kW'], ['mf Qh', '1100 kW']], steps: [String.raw`e_{tb} = \frac{400}{0.025(44,000)} = 36.36\%`], results: [{ label: 'e_tb', text: '36.36%' }] },
      'pp-dp-eeng': { prompt: 'Engine has brake thermal eff. e_tb = 36% and ideal cycle eff. e = 60%. Find e_eb.', given: [['e_tb', '0.36'], ['e', '0.60']], steps: [String.raw`e_{eb} = \frac{0.36}{0.60} = 60\%`], results: [{ label: 'e_eb', text: '60%' }] },
      'pp-dp-sfc': { prompt: 'Engine burns 0.025 kg/s fuel at 400 kW brake power. Find BSFC in kg/kWh.', given: [['mf', '0.025 kg/s'], ['Pb', '400 kW']], steps: [String.raw`SFC = \frac{0.025}{400}\times 3600 = 0.225\text{ kg/kWh}`], results: [{ label: 'SFC', text: '0.225 kg/kWh' }] },
      'pp-dp-hr': { prompt: 'Diesel burns 0.025 kg/s fuel (Qh = 44,000 kJ/kg) at 400 kW output. Find Heat Rate.', given: [['mf Qh', '1100 kW'], ['P', '400 kW']], steps: [String.raw`HR = \frac{1100}{400}\times 3600 = 9,900\text{ kJ/kWh}`], results: [{ label: 'Heat Rate', text: '9,900 kJ/kWh' }] },
      'pp-dp-whb': { prompt: 'Exhaust (2 kg/s, Cpg = 1.1) cools by 250 °C to make steam (Δh = 2200 kJ/kg). Find m_s.', given: [['mg Cpg Δt', '550 kW'], ['Δh', '2200 kJ/kg']], steps: [String.raw`m_s = \frac{2(1.1)(250)}{2200} = 0.25\text{ kg/s}`], results: [{ label: 'Steam m_s', text: '0.25 kg/s' }] },
      'pp-dp-jw': { prompt: 'Jacket water (5 kg/s) drops ΔT_jw = 12 °C; cooling water rises ΔT_w = 6 °C. Find m_w.', given: [['m_jw ΔT_jw', '60'], ['ΔT_w', '6 °C']], steps: [String.raw`m_w = \frac{5(12)}{6} = 10\text{ kg/s}`], results: [{ label: 'Cooling m_w', text: '10 kg/s' }] },
      'pp-dp-alt-p': { prompt: 'A 1000 kW sea-level diesel runs at P = 24.92 inHg and T = 502 °R. Find P_h.', given: [['Ps', '1000 kW'], ['P, T', '24.92, 502']], steps: [String.raw`P_h = 1000\left(\frac{24.92}{29.92}\right)\sqrt{\frac{502}{520}} = 818.4\text{ kW}`], results: [{ label: 'P_h', text: '818.4 kW' }] },
      'pp-dp-alt-std': { prompt: 'Find ICAO standard barometric pressure at h = 5,000 ft elevation.', given: [['h', '5,000 ft']], steps: [String.raw`P = 29.92 - \frac{5000}{1000} = 24.92\text{ inHg}`], results: [{ label: 'Pressure P', text: '24.92 inHg' }] },
      'pp-gt-wc': { prompt: 'Compressor handles 10 kg/s air (Cpa = 1.0062) from 300 K to 550 K. Find W_c.', given: [['ma', '10 kg/s'], ['ΔT', '250 K']], steps: [String.raw`W_c = 10(1.0062)(550 - 300) = 2,515.5\text{ kW}`], results: [{ label: 'W_c', text: '2,516 kW' }] },
      'pp-gt-wt': { prompt: 'Turbine expands 10.2 kg/s gas (Cpg = 1.1) from 1200 K to 700 K. Find W_t.', given: [['mg', '10.2 kg/s'], ['Cpg', '1.1'], ['ΔT', '500 K']], steps: [String.raw`W_t = 10.2(1.1)(1200 - 700) = 5,610\text{ kW}`], results: [{ label: 'W_t', text: '5,610 kW' }] },
      'pp-gt-qa': { prompt: 'Combustor heats 10.2 kg/s gas (Cpg = 1.1) from 550 K to 1200 K. Find Q_A.', given: [['mg', '10.2 kg/s'], ['ΔT', '650 K']], steps: [String.raw`Q_A = 10.2(1.1)(1200 - 550) = 7,293\text{ kW}`], results: [{ label: 'Q_A', text: '7,293 kW' }] },
      'pp-gt-wnet': { prompt: 'Turbine outputs W_t = 5610 kW, compressor draws W_c = 2516 kW, W_aux = 94 kW. Find W_net.', given: [['Wt', '5610'], ['Wc', '2516'], ['Waux', '94']], steps: [String.raw`W_{\text{net}} = 5610 - 2516 - 94 = 3,000\text{ kW}`], results: [{ label: 'W_net', text: '3,000 kW' }] },
      'pp-gt-ecomp': { prompt: 'Compressor ideal exit is 540 K and actual exit is 600 K from T1 = 300 K. Find e_comp.', given: [['T2s − T1', '240 K'], ['T2a − T1', '300 K']], steps: [String.raw`e_{\text{comp}} = \frac{540 - 300}{600 - 300} = 80\%`], results: [{ label: 'e_comp', text: '80%' }] },
      'pp-gt-eturb': { prompt: 'Turbine expands from 1200 K to 660 K actual (600 K isentropic). Find e_turb.', given: [['Actual drop', '540 K'], ['Ideal drop', '600 K']], steps: [String.raw`e_{\text{turb}} = \frac{1200 - 660}{1200 - 600} = 90\%`], results: [{ label: 'e_turb', text: '90%' }] },
      'pp-gt-eth': { prompt: 'Gas turbine delivers 3000 kW net shaft work using 0.20 kg/s fuel (Qh = 45,000 kJ/kg). Find e_th.', given: [['W_net', '3000 kW'], ['mf Qh', '9000 kW']], steps: [String.raw`e_{th} = \frac{3000}{0.20(45,000)} = 33.33\%`], results: [{ label: 'e_th', text: '33.33%' }] },
      'pp-gt-regen-eff': { prompt: 'Air enters regenerator at T2 = 500 K, leaves at T5 = 740 K, with turbine exhaust T4 = 800 K. Find ε.', given: [['T5 − T2', '240 K'], ['T4 − T2', '300 K']], steps: [String.raw`\epsilon = \frac{740 - 500}{800 - 500} = 80\%`], results: [{ label: 'Effectiveness ε', text: '80%' }] },
      'pp-gt-regen-e': { prompt: 'Ideal regenerative Brayton has T1 = 300 K, T3 = 1200 K, rp = 6 (k = 1.4). Find e_regen.', given: [['T1/T3', '0.25'], ['6^(0.2857)', '1.6685']], steps: [String.raw`e_{\text{regen}} = 1 - (0.25)(1.6685) = 58.29\%`], results: [{ label: 'e_regen', text: '58.29%' }] },
      'pp-gt-intercool': { prompt: 'Two-stage compressor runs from P1 = 100 kPa to P4 = 900 kPa. Find intercooler pressure P2.', given: [['P1', '100 kPa'], ['P4', '900 kPa']], steps: [String.raw`P_2 = \sqrt{100 \times 900} = 300\text{ kPa}`], results: [{ label: 'Intercooler P2', text: '300 kPa' }] },
      'pp-gt-thrust': { prompt: 'Jet engine ingests 40 kg/s air at 200 m/s and discharges at 700 m/s. Find thrust F.', given: [['m_dot', '40 kg/s'], ['Δv', '500 m/s']], steps: [String.raw`F = 40(700 - 200) = 20,000\text{ N} = 20\text{ kN}`], results: [{ label: 'Thrust F', text: '20 kN' }] },
      'pp-gt-jet-p': { prompt: 'Jet engine develops F = 20 kN thrust while flying at v_aircraft = 250 m/s. Find W_p.', given: [['F', '20 kN'], ['v_aircraft', '250 m/s']], steps: [String.raw`W_p = 20(250) = 5,000\text{ kW} = 5.0\text{ MW}`], results: [{ label: 'W_p', text: '5.0 MW' }] },
      'pp-gt-nhr': { prompt: 'Gas turbine has overall efficiency e_tc = 36% (0.36). Find Net Heat Rate.', given: [['e_tc', '0.36']], steps: [String.raw`NHR = \frac{3600}{0.36} = 10,000\text{ kJ/kWh}`], results: [{ label: 'NHR', text: '10,000 kJ/kWh' }] },
      'pp-cc-wgt': { prompt: 'Topping gas turbine produces 50 MW turbine work and uses 20 MW compressor work. Find W_gt.', given: [['Wt', '50 MW'], ['Wc', '20 MW']], steps: [String.raw`W_{gt} = 50 - 20 = 30\text{ MW}`], results: [{ label: 'W_gt', text: '30 MW' }] },
      'pp-cc-qexh': { prompt: 'Exhaust (100 kg/s, Cpg = 1.1) exits turbine at T4 = 530 °C into ambient T0 = 30 °C. Find Q_exh.', given: [['mg Cpg', '110 kW/K'], ['T4 − T0', '500 K']], steps: [String.raw`Q_{\text{exh}} = 100(1.1)(530 - 30) = 55,000\text{ kW} = 55\text{ MW}`], results: [{ label: 'Q_exh', text: '55 MW' }] },
      'pp-cc-hrsg-bal': { prompt: 'HRSG cools 100 kg/s gas (Cpg = 1.1) from 550 °C to 150 °C to make steam (Δh = 2750). Find m_s.', given: [['mg Cpg ΔT', '44,000 kW'], ['Δh', '2750 kJ/kg']], steps: [String.raw`m_s = \frac{100(1.1)(400)}{2750} = 16\text{ kg/s}`], results: [{ label: 'Steam m_s', text: '16 kg/s' }] },
      'pp-cc-hrsg-eff': { prompt: 'HRSG recovers Q_HRSG = 44 MW out of Q_exh = 55 MW available exhaust heat. Find e_HRSG.', given: [['Q_HRSG', '44 MW'], ['Q_exh', '55 MW']], steps: [String.raw`e_{\text{HRSG}} = \frac{44}{55} = 80\%`], results: [{ label: 'e_HRSG', text: '80%' }] },
      'pp-cc-hrsg-eps': { prompt: 'Gas enters HRSG at 530 °C and leaves at 130 °C; feedwater enters at 30 °C. Find ε.', given: [['T4 − T5', '400 °C'], ['T4 − Tfw', '500 °C']], steps: [String.raw`\epsilon = \frac{530 - 130}{530 - 30} = 80\%`], results: [{ label: 'Effectiveness ε', text: '80%' }] },
      'pp-cc-wst': { prompt: 'Steam flow 16 kg/s expands across Δh = 1000 kJ/kg with et = 90%, pump work W_p = 400 kW. Find W_st.', given: [['ms Δh et', '14,400 kW'], ['Wp', '400 kW']], steps: [String.raw`W_{st} = 16(1000)(0.90) - 400 = 14,000\text{ kW} = 14\text{ MW}`], results: [{ label: 'W_st', text: '14 MW' }] },
      'pp-cc-est': { prompt: 'Bottoming cycle outputs W_st = 15.4 MW from Q_HRSG = 44 MW. Find e_st.', given: [['W_st', '15.4 MW'], ['Q_HRSG', '44 MW']], steps: [String.raw`e_{st} = \frac{15.4}{44} = 35\%`], results: [{ label: 'e_st', text: '35%' }] },
      'pp-cc-ecc': { prompt: 'Combined plant has e_gt = 36%, e_HRSG = 80%, and e_st = 35%. Find overall e_cc.', given: [['e_gt', '0.36'], ['e_HRSG', '0.80'], ['e_st', '0.35']], steps: [String.raw`e_{cc} = 0.36 + (1 - 0.36)(0.80)(0.35) = 53.92\%`], results: [{ label: 'e_cc', text: '53.92%' }] },
      'pp-cc-ecc-ideal': { prompt: 'Find ideal combined-cycle efficiency limit for e_gt = 40% and e_st = 35% (e_HRSG = 1).', given: [['e_gt', '0.40'], ['e_st', '0.35']], steps: [String.raw`e_{cc,\text{ideal}} = 0.40 + 0.35 - 0.40(0.35) = 61.0\%`], results: [{ label: 'e_cc,ideal', text: '61.0%' }] }
    },
    drills: {
      'pp-fc-air-ratio': { prompt: String.raw`\frac{N_2}{O_2} = \frac{79}{21} = \boxed{?}`, answer: String.raw`3.76`, distractors: [String.raw`3.35`, String.raw`4.76`, String.raw`0.21`] },
      'pp-fc-flue-mass': { prompt: String.raw`W_{fg} = \boxed{?}`, answer: String.raw`W_a + W_f`, distractors: [String.raw`W_a - W_f`, String.raw`W_a / W_f`, String.raw`W_a W_f`] },
      'pp-fc-dry-flue': { prompt: String.raw`W_{dg} = \left(\frac{A}{F}\right)_a + \boxed{?} - (SO_2 + H_2O + \text{ash})`, answer: String.raw`1`, distractors: [String.raw`0`, String.raw`3.76`, String.raw`e`] },
      'pp-fc-sgt': { prompt: String.raw`SG_t = SG_{15.6}\big[1 - \boxed{?}(t - 15.6)\big]`, answer: String.raw`0.00072`, distractors: [String.raw`0.0004`, String.raw`0.0072`, String.raw`0.72`] },
      'pp-fc-api': { prompt: String.raw`{}^\circ\text{API} = \frac{141.5}{SG_{15.6}} - \boxed{?}`, answer: String.raw`131.5`, distractors: [String.raw`130.5`, String.raw`140.5`, String.raw`100`] },
      'pp-fc-baume': { prompt: String.raw`{}^\circ\text{Be} = \frac{140.5}{SG_{15.6}} - \boxed{?}`, answer: String.raw`130.5`, distractors: [String.raw`131.5`, String.raw`141.5`, String.raw`100`] },
      'pp-fc-dulong': { prompt: String.raw`Q_h = 33820C + 144212\!\left(H - \frac{O}{\boxed{?}}\right) + 9304S`, answer: String.raw`8`, distractors: [String.raw`2`, String.raw`4`, String.raw`16`] },
      'pp-fc-lhv': { prompt: String.raw`Q_L = Q_h - \boxed{?}\,H_2(2442)`, answer: String.raw`9`, distractors: [String.raw`8`, String.raw`18`, String.raw`2`] },
      'pp-fc-hhv-asme': { prompt: String.raw`Q_h = 41130 + \boxed{?}({}^\circ\text{API})`, answer: String.raw`139.6`, distractors: [String.raw`93`, String.raw`141.5`, String.raw`8793.8`] },
      'pp-fc-hhv-bs': { prompt: String.raw`Q_h = 51716 - 8793.8\,\boxed{?}`, answer: String.raw`(SG)^2`, distractors: [String.raw`SG`, String.raw`\sqrt{SG}`, String.raw`(SG)^3`] },
      'pp-fc-hhv-sk': { prompt: String.raw`Q_h = 42450 - 93(\boxed{?})`, answer: String.raw`{}^\circ\text{Be} + 10`, distractors: [String.raw`{}^\circ\text{Be} - 10`, String.raw`{}^\circ\text{API}`, String.raw`SG`] },
      'pp-fc-aft-solid': { prompt: String.raw`\left(\frac{A}{F}\right)_t = \boxed{?}\,C + 34.5\!\left(H - \frac{O}{8}\right) + 4.3S`, answer: String.raw`11.5`, distractors: [String.raw`34.5`, String.raw`4.3`, String.raw`3.76`] },
      'pp-fc-aft-approx': { prompt: String.raw`\left(\frac{A}{F}\right)_t = \frac{Q_h}{\boxed{?}}`, answer: String.raw`3117`, distractors: [String.raw`2442`, String.raw`3600`, String.raw`2257`] },
      'pp-fc-afa-excess': { prompt: String.raw`\left(\frac{A}{F}\right)_a = \left(\frac{A}{F}\right)_t(\boxed{?})`, answer: String.raw`1 + e`, distractors: [String.raw`1 - e`, String.raw`e`, String.raw`1 / e`] },
      'pp-fc-afa-orsat': { prompt: String.raw`\left(\frac{A}{F}\right)_a = \frac{1}{\boxed{?}}\left(\frac{C \cdot N_2}{CO_2 + CO}\right)`, answer: String.raw`32.72`, distractors: [String.raw`28.97`, String.raw`3.76`, String.raw`11.5`] },
      'pp-fc-equiv': { prompt: String.raw`\Phi = \frac{(A/F)_t}{\boxed{?}}`, answer: String.raw`(A/F)_a`, distractors: [String.raw`1 + e`, String.raw`e`, String.raw`Q_h`] },
      'pp-fc-hc-o2': { prompt: String.raw`a = n + \boxed{?}`, answer: String.raw`\frac{m}{4}`, distractors: [String.raw`\frac{m}{2}`, String.raw`m`, String.raw`2m`] },
      'pp-fc-hc-bal': { prompt: String.raw`\text{Products of } C_n H_m \text{ include } \boxed{?}\,H_2O`, answer: String.raw`\frac{m}{2}`, distractors: [String.raw`m`, String.raw`\frac{m}{4}`, String.raw`n`] },
      'pp-dp-vd': { prompt: String.raw`V_D = \frac{\pi}{4}D^2 L N\,\boxed{?}`, answer: String.raw`n_c n_p`, distractors: [String.raw`n_c / n_p`, String.raw`2n_c`, String.raw`1`] },
      'pp-dp-piston-v': { prompt: String.raw`\text{Mean piston speed:}\quad v = \boxed{?}`, answer: String.raw`2LN`, distractors: [String.raw`LN`, String.raw`\pi DN`, String.raw`4LN`] },
      'pp-dp-pind': { prompt: String.raw`P_{\text{ind}} = \boxed{?}\,V_D`, answer: String.raw`P_{mi}`, distractors: [String.raw`P_{mb}`, String.raw`FP`, String.raw`T`] },
      'pp-dp-pmi': { prompt: String.raw`P_{mi} = \frac{A_c S_c}{\boxed{?}}`, answer: String.raw`L_c`, distractors: [String.raw`V_D`, String.raw`D`, String.raw`2\pi N`] },
      'pp-dp-pb-torque': { prompt: String.raw`P_b = \boxed{?}\,T N`, answer: String.raw`2\pi`, distractors: [String.raw`\pi`, String.raw`4\pi`, String.raw`\frac{\pi}{4}`] },
      'pp-dp-pb-mep': { prompt: String.raw`P_b = \boxed{?}\,V_D`, answer: String.raw`P_{mb}`, distractors: [String.raw`P_{mi}`, String.raw`FP`, String.raw`e_m`] },
      'pp-dp-fp': { prompt: String.raw`FP = \boxed{?}`, answer: String.raw`P_{\text{ind}} - P_b`, distractors: [String.raw`P_b - P_{\text{ind}}`, String.raw`P_{\text{ind}} + P_b`, String.raw`P_b / P_{\text{ind}}`] },
      'pp-dp-em': { prompt: String.raw`e_m = \frac{P_b}{\boxed{?}}`, answer: String.raw`P_{\text{ind}}`, distractors: [String.raw`P_{\text{gen}}`, String.raw`FP`, String.raw`m_f Q_h`] },
      'pp-dp-ev': { prompt: String.raw`e_v = \frac{V_a}{\boxed{?}}`, answer: String.raw`V_D`, distractors: [String.raw`V_c`, String.raw`P_b`, String.raw`m_f`] },
      'pp-dp-eth': { prompt: String.raw`e_{tb} = \frac{P_b}{\boxed{?}}`, answer: String.raw`m_f Q_h`, distractors: [String.raw`P_{\text{ind}}`, String.raw`m_a Q_h`, String.raw`Q_L`] },
      'pp-dp-eeng': { prompt: String.raw`e_{eb} = \frac{e_{tb}}{\boxed{?}}`, answer: String.raw`e`, distractors: [String.raw`e_m`, String.raw`e_v`, String.raw`Q_h`] },
      'pp-dp-sfc': { prompt: String.raw`SFC\text{ (kg/kWh)} = \frac{m_f}{P} \times \boxed{?}`, answer: String.raw`3600`, distractors: [String.raw`60`, String.raw`1000`, String.raw`2545`] },
      'pp-dp-hr': { prompt: String.raw`HR = \frac{m_f Q_h}{P} \times \boxed{?}`, answer: String.raw`3600`, distractors: [String.raw`2545`, String.raw`1000`, String.raw`60`] },
      'pp-dp-whb': { prompt: String.raw`m_s(h_s - h_f) = m_g C_{pg}(\boxed{?})`, answer: String.raw`t_{g,\text{in}} - t_{g,\text{out}}`, distractors: [String.raw`t_{g,\text{out}} - t_{g,\text{in}}`, String.raw`t_s - t_f`, String.raw`\Delta T_{jw}`] },
      'pp-dp-jw': { prompt: String.raw`m_{jw}\Delta T_{jw} = \boxed{?}`, answer: String.raw`m_w\Delta T_w`, distractors: [String.raw`m_g\Delta T_g`, String.raw`m_s h_{fg}`, String.raw`m_f Q_h`] },
      'pp-dp-alt-p': { prompt: String.raw`P_h = P_s\!\left(\frac{P}{29.92}\right)\sqrt{\frac{T}{\boxed{?}}}`, answer: String.raw`520`, distractors: [String.raw`460`, String.raw`273`, String.raw`29.92`] },
      'pp-dp-alt-std': { prompt: String.raw`P = 29.92 - \frac{h}{\boxed{?}}`, answer: String.raw`1000`, distractors: [String.raw`520`, String.raw`3600`, String.raw`100`] },
      'pp-gt-wc': { prompt: String.raw`W_c = m_a C_{pa}(\boxed{?})`, answer: String.raw`T_2 - T_1`, distractors: [String.raw`T_3 - T_4`, String.raw`T_3 - T_2`, String.raw`T_4 - T_1`] },
      'pp-gt-wt': { prompt: String.raw`W_t = m_g C_{pg}(\boxed{?})`, answer: String.raw`T_3 - T_4`, distractors: [String.raw`T_2 - T_1`, String.raw`T_3 - T_2`, String.raw`T_4 - T_1`] },
      'pp-gt-qa': { prompt: String.raw`Q_A = m_g C_{pg}(\boxed{?})`, answer: String.raw`T_3 - T_2`, distractors: [String.raw`T_3 - T_4`, String.raw`T_2 - T_1`, String.raw`T_4 - T_1`] },
      'pp-gt-wnet': { prompt: String.raw`W_{\text{net}} = W_t - W_c - \boxed{?}`, answer: String.raw`W_{\text{aux}}`, distractors: [String.raw`Q_A`, String.raw`Q_R`, String.raw`m_f Q_h`] },
      'pp-gt-ecomp': { prompt: String.raw`e_{\text{comp}} = \frac{T_{2s} - T_1}{\boxed{?}}`, answer: String.raw`T_{2a} - T_1`, distractors: [String.raw`T_3 - T_{4a}`, String.raw`T_{2a} - T_{2s}`, String.raw`T_3 - T_1`] },
      'pp-gt-eturb': { prompt: String.raw`e_{\text{turb}} = \frac{T_3 - T_{4a}}{\boxed{?}}`, answer: String.raw`T_3 - T_{4s}`, distractors: [String.raw`T_{2s} - T_1`, String.raw`T_{4a} - T_{4s}`, String.raw`T_3 - T_1`] },
      'pp-gt-eth': { prompt: String.raw`e_{th} = \frac{W_{ta} - W_{ca} - W_{\text{aux}}}{\boxed{?}}`, answer: String.raw`m_f Q_h`, distractors: [String.raw`W_{ta}`, String.raw`Q_R`, String.raw`W_{ca}`] },
      'pp-gt-regen-eff': { prompt: String.raw`\epsilon \approx \frac{T_5 - T_2}{\boxed{?}}`, answer: String.raw`T_4 - T_2`, distractors: [String.raw`T_3 - T_2`, String.raw`T_4 - T_1`, String.raw`T_5 - T_1`] },
      'pp-gt-regen-e': { prompt: String.raw`e_{\text{regen}} = 1 - \frac{T_1}{T_3}\,\boxed{?}`, answer: String.raw`r_p^{(k-1)/k}`, distractors: [String.raw`r_p^{-(k-1)/k}`, String.raw`r_p^{k-1}`, String.raw`r_p`] },
      'pp-gt-intercool': { prompt: String.raw`\frac{P_2}{P_1} = \frac{P_4}{P_3} = \boxed{?}`, answer: String.raw`\sqrt{r_p}`, distractors: [String.raw`r_p / 2`, String.raw`r_p^2`, String.raw`2 r_p`] },
      'pp-gt-thrust': { prompt: String.raw`F = \dot{m}(\boxed{?})`, answer: String.raw`v_{\text{exit}} - v_{\text{inlet}}`, distractors: [String.raw`v_{\text{inlet}} - v_{\text{exit}}`, String.raw`v_{\text{exit}} + v_{\text{inlet}}`, String.raw`v_{\text{exit}}^2`] },
      'pp-gt-jet-p': { prompt: String.raw`W_p = F\,\boxed{?}`, answer: String.raw`v_{\text{aircraft}}`, distractors: [String.raw`v_{\text{exit}}`, String.raw`\dot{m}`, String.raw`Q_h`] },
      'pp-gt-nhr': { prompt: String.raw`NHR = \frac{3600}{\boxed{?}}`, answer: String.raw`e_{tc}`, distractors: [String.raw`BWR`, String.raw`Q_h`, String.raw`r_p`] },
      'pp-cc-wgt': { prompt: String.raw`W_{gt} = m_g C_{pg}(T_3 - T_4) - \boxed{?}`, answer: String.raw`m_a C_{pa}(T_2 - T_1)`, distractors: [String.raw`m_s(h_s - h_{fw})`, String.raw`W_p`, String.raw`Q_{\text{exh}}`] },
      'pp-cc-qexh': { prompt: String.raw`Q_{\text{exh}} = m_g C_{pg}(\boxed{?})`, answer: String.raw`T_4 - T_0`, distractors: [String.raw`T_3 - T_2`, String.raw`T_2 - T_1`, String.raw`T_3 - T_4`] },
      'pp-cc-hrsg-bal': { prompt: String.raw`m_g C_{pg}(T_4 - T_5) = m_s(\boxed{?})`, answer: String.raw`h_s - h_{fw}`, distractors: [String.raw`h_s - h_b`, String.raw`T_4 - T_0`, String.raw`T_3 - T_4`] },
      'pp-cc-hrsg-eff': { prompt: String.raw`e_{\text{HRSG}} = \frac{Q_{\text{HRSG}}}{\boxed{?}}`, answer: String.raw`Q_{\text{exh}}`, distractors: [String.raw`Q_A`, String.raw`Q_f`, String.raw`W_{gt}`] },
      'pp-cc-hrsg-eps': { prompt: String.raw`\epsilon = \frac{T_4 - T_5}{\boxed{?}}`, answer: String.raw`T_4 - T_{fw}`, distractors: [String.raw`T_3 - T_5`, String.raw`T_5 - T_{fw}`, String.raw`T_4 - T_0`] },
      'pp-cc-wst': { prompt: String.raw`W_{st} = m_s(h_s - h_b)e_t - \boxed{?}`, answer: String.raw`W_p`, distractors: [String.raw`W_c`, String.raw`W_{gt}`, String.raw`Q_{\text{HRSG}}`] },
      'pp-cc-est': { prompt: String.raw`e_{st} = \frac{W_{st}}{\boxed{?}}`, answer: String.raw`Q_{\text{HRSG}}`, distractors: [String.raw`Q_A`, String.raw`Q_f`, String.raw`W_{gt}`] },
      'pp-cc-ecc': { prompt: String.raw`e_{cc} = e_{gt} + (\boxed{?})e_{\text{HRSG}}e_{st}`, answer: String.raw`1 - e_{gt}`, distractors: [String.raw`1 + e_{gt}`, String.raw`e_{gt}`, String.raw`1 - e_{st}`] },
      'pp-cc-ecc-ideal': { prompt: String.raw`e_{cc,\text{ideal}} = e_{gt} + e_{st} - \boxed{?}`, answer: String.raw`e_{gt}e_{st}`, distractors: [String.raw`e_{gt}/e_{st}`, String.raw`W_p`, String.raw`1`] }
    },
    diagrams: {
      'pp-fc-air-ratio': (p, h) => h.wrap(
        h.txt(300, 44, 'Combustion Mass Balance & Dry Air Composition', p.stroke, 14.5) +
        h.box(55, 108, 175, 76, 'Air (W_a)', { sub: '23% O₂ wt · 21% O₂ vol', border: p.sage, color: p.sage }) +
        h.box(55, 206, 175, 68, 'Fuel (W_f)', { sub: 'C, H, O, S, ash', border: p.accent, color: p.accent }) +
        h.arrow(238, 146, 290, 178, 's', 2.4) + h.arrow(238, 240, 290, 204, 'a', 2.4) +
        h.box(296, 142, 248, 96, 'Flue Gas (W_fg)', { sub: 'W_fg = W_a + W_f · N₂/O₂ = 3.76', border: p.stroke, fill: p.well }) +
        h.pill(300, 316, 'Orsat (dry): CO₂ + CO + O₂ + N₂ = 100%', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-fc-api': (p, h) => {
        const sx = sg => 105 + (sg - 0.7) * 1050, sy = api => 325 - api * 3.1;
        return h.wrap(
          h.txt(300, 34, 'Inverse Relation: °API = 141.5 / SG₁₅.₆ − 131.5', p.stroke, 14.5) +
          h.axes(105, 325, 80, 520, 52, 355, 'SG (15.6 °C)', '°API') +
          h.curve(sg => [sg, 141.5 / sg - 131.5], 0.72, 1.0, 50, sx, sy, p.accent, 2.8) +
          h.pill(360, 104, 'Light oil: low SG → high °API', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
          h.pill(395, 274, 'Water: SG = 1.0 → 10 °API', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-fc-dulong': (p, h) => h.wrap(
        h.txt(300, 48, 'Higher vs. Lower Heating Value (HHV vs. LHV)', p.stroke, 15) +
        `<rect x="95" y="112" width="410" height="58" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.mono(300, 146, 'HHV (Q_h): Water condenses as liquid', p.accent, 13.5) +
        `<rect x="95" y="196" width="308" height="58" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(249, 230, 'LHV (Q_L)', p.sage, 14) +
        `<rect x="409" y="196" width="96" height="58" rx="8" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
        h.mono(457, 230, '9H₂(2442)', p.ochre, 11.5) +
        h.pill(300, 312, 'Latent heat of H₂O formed = 9 H₂ × 2442 kJ/kg', { fill: p.surface, border: p.stroke })
      ),
      'pp-fc-hhv-asme': (p, h) => h.wrap(
        h.txt(300, 46, 'Petroleum Heating Value Estimators (kJ/kg)', p.stroke, 15) +
        h.box(55, 104, 490, 58, 'ASME:  Q_h = 41,130 + 139.6 (°API)', { border: p.accent, color: p.accent }) +
        h.box(55, 178, 490, 58, 'Bureau of Standards:  Q_h = 51,716 − 8,793.8 (SG)²', { border: p.sage, color: p.sage }) +
        h.box(55, 252, 490, 58, 'Sherman & Kropff:  Q_h = 42,450 − 93 (°Be + 10)', { border: p.ochre, color: p.ochre })
      ),
      'pp-fc-equiv': (p, h) => h.wrap(
        h.txt(300, 52, 'Equivalence Ratio Φ = (A/F)_t / (A/F)_a', p.stroke, 15) +
        h.box(55, 128, 152, 92, 'Lean (Φ < 1)', { sub: 'Excess air e > 0', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(224, 128, 152, 92, 'Stoich. (Φ = 1)', { sub: 'Exact air (e = 0)', border: p.stroke, fill: p.well }) +
        h.box(393, 128, 152, 92, 'Rich (Φ > 1)', { sub: 'Air deficient', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 286, '(A/F)_a = (A/F)_t (1 + e)   ·   Approx (A/F)_t = Q_h / 3117', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-fc-hc-bal': (p, h) => h.wrap(
        h.txt(300, 46, 'Hydrocarbon Combustion Balance: C_n H_m', p.stroke, 15) +
        h.box(50, 118, 200, 88, 'Reactants', { sub: 'C_n H_m + a(1+e)(O₂+3.76N₂)', border: p.accent, color: p.accent }) +
        h.arrow(258, 162, 312, 162, 's', 2.8) +
        h.box(320, 118, 230, 88, 'Products', { sub: 'nCO₂ + (m/2)H₂O + N₂ + eaO₂', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 276, 'a = n + m/4  ·  Alkane 2n+2 · Alkene 2n · Alkyne 2n−2', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-dp-vd': (p, h) => h.wrap(
        h.txt(300, 40, 'Multi-Cylinder Engine Displacement V_D', p.stroke, 15) +
        `<rect x="115" y="102" width="110" height="190" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<rect x="115" y="252" width="110" height="40" fill="${p.ochreSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        h.mono(170, 185, 'Bore D', p.stroke, 13) + h.mono(170, 208, 'Stroke L', p.sage, 13) +
        h.box(275, 108, 260, 74, '4-Stroke: use N / 2', { sub: '1 power stroke per 2 rev', border: p.accent, color: p.accent }) +
        h.box(275, 204, 260, 74, '2-Stroke: use N', { sub: 'Double-acting: n_p = 2', border: p.sage, color: p.sage }) +
        h.pill(300, 340, 'v_piston = 2 L N   ·   V_D = (π/4)D² L N n_c n_p', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-dp-pmi': (p, h) => h.wrap(
        h.txt(300, 42, 'Indicator Card (P_mi) & Power Flow', p.stroke, 15) +
        `<rect x="65" y="105" width="205" height="145" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
        `<path d="M 95,215 Q 110,125 165,130 Q 225,145 245,215 Q 170,225 95,215 Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.mono(168, 182, 'Area A_c', p.accent, 13) + h.mono(168, 270, 'Length L_c → P_mi = A_c S_c / L_c', p.stroke, 11.5) +
        h.box(315, 105, 225, 58, 'Indicated: P_ind = P_mi V_D', { border: p.accent, color: p.accent }) +
        h.arrow(427, 168, 427, 198, 'k', 2) + h.mono(495, 186, '− FP', p.muted, 12) +
        h.box(315, 202, 225, 58, 'Brake: P_b = 2πTN', { border: p.sage, color: p.sage, fill: p.sageSoft })
      ),
      'pp-dp-em': (p, h) => h.wrap(
        h.txt(300, 48, 'Diesel Plant Efficiency Chain', p.stroke, 15) +
        h.box(46, 128, 122, 76, 'Fuel Heat', { sub: 'm_f · Q_h', border: p.accent, color: p.accent }) +
        h.arrow(172, 166, 202, 166, 'k', 2) + h.mono(187, 150, 'e_ti', p.stroke, 11.5) +
        h.box(206, 128, 104, 76, 'P_ind', { sub: 'Cylinder' }) +
        h.arrow(314, 166, 344, 166, 'k', 2) + h.mono(329, 150, 'e_m', p.stroke, 11.5) +
        h.box(348, 128, 96, 76, 'P_b', { sub: 'Shaft' }) +
        h.arrow(448, 166, 478, 166, 's', 2) + h.mono(463, 150, 'e_gen', p.sage, 11) +
        h.box(482, 128, 86, 76, 'P_gen', { sub: 'Elec.', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 276, 'Combined Thermal: e_tc = P_gen / (m_f Q_h) = e_ti · e_m · e_gen', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-dp-sfc': (p, h) => h.wrap(
        h.txt(300, 46, 'Typical Diesel Full-Load Heat Balance (100% Fuel)', p.stroke, 14.5) +
        `<rect x="65" y="130" width="160" height="72" rx="6" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(145, 162, 'Brake Work', p.sage, 12.5) + h.mono(145, 184, '34%', p.sage, 15) +
        `<rect x="231" y="130" width="141" height="72" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
        h.mono(301, 162, 'Cooling', p.stroke, 12.5) + h.mono(301, 184, '30%', p.stroke, 15) +
        `<rect x="378" y="130" width="122" height="72" rx="6" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
        h.mono(439, 162, 'Exhaust', p.accent, 12.5) + h.mono(439, 184, '26%', p.accent, 15) +
        `<rect x="506" y="130" width="52" height="72" rx="6" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2"/>` +
        h.mono(532, 170, '10%', p.ochre, 12.5) +
        h.pill(300, 276, 'HR = SFC × Q_h = 3600 / e_t  (kJ/kWh)', { fill: p.surface, border: p.stroke })
      ),
      'pp-dp-whb': (p, h) => h.wrap(
        h.txt(300, 44, 'Waste-Heat Recovery Boiler (Exhaust → Steam)', p.stroke, 15) +
        h.box(55, 136, 130, 86, 'ENGINE', { sub: 'Exhaust m_g', border: p.accent, color: p.accent }) +
        h.arrow(190, 179, 245, 179, 'a', 2.6) + h.mono(217, 162, 't_g,in', p.accent, 12) +
        h.box(250, 118, 175, 122, 'Waste-Heat Boiler', { sub: 'Q_steam = Q_gas', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(430, 179, 520, 179, 'k', 2.4) + h.mono(475, 162, 't_g,out', p.muted, 12) +
        h.arrow(338, 305, 338, 245, 's', 2.4) + h.mono(338, 324, 'Feedwater h_f', p.sage, 12) +
        h.arrow(338, 114, 338, 66, 's', 2.4) + h.mono(425, 86, 'Steam m_s, h_s', p.sage, 12)
      ),
      'pp-dp-alt-p': (p, h) => {
        const sx = alt => 110 + (alt / 10) * 395, sy = pf => 325 - (pf - 0.5) * 440;
        return h.wrap(
          h.txt(300, 34, 'ICAO Altitude Power Derating (Sea Level to 10,000 ft)', p.stroke, 14) +
          h.axes(110, 325, 80, 520, 54, 355, 'Altitude h (×1000 ft)', 'P_h / P_s') +
          h.curve(a => [a, ((29.92 - a) / 29.92) * Math.sqrt((520 - 3.6 * a) / 520)], 0, 10, 40, sx, sy, p.accent, 3) +
          h.pill(360, 118, '5,000 ft → ~81.8% of sea-level power', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-gt-wnet': (p, h) => h.wrap(
        h.txt(300, 40, 'Open Gas Turbine (Brayton) Plant Layout', p.stroke, 15) +
        h.box(205, 76, 190, 62, 'Combustor (Q_A)', { sub: 'P₂ = P₃ = const.', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(85, 210, 130, 74, 'Compressor', { sub: 'W_c in (1→2)', border: p.sage, color: p.sage }) +
        h.box(385, 210, 130, 74, 'Turbine', { sub: 'W_t out (3→4)', border: p.accent, color: p.accent }) +
        `<line x1="215" y1="247" x2="385" y2="247" stroke="${p.stroke}" stroke-width="3"/>` +
        h.mono(300, 236, 'Shaft', p.stroke, 12) +
        `<polyline points="150,210 150,107 205,107" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>` +
        `<polyline points="395,107 450,107 450,210" fill="none" stroke="${p.stroke}" stroke-width="2.2"/>` +
        h.pill(300, 336, 'W_net = W_t − W_c − W_aux', { fill: p.surface, border: p.stroke })
      ),
      'pp-gt-ecomp': (p, h) => {
        const sx = s => 115 + s * 220, sy = t => 330 - t * 235;
        return h.wrap(
          h.axes(115, 330, 80, 520, 48, 355, 's', 'T') +
          `<line x1="${sx(0.25)}" y1="${sy(0.18)}" x2="${sx(0.25)}" y2="${sy(0.42)}" stroke="${p.grid}" stroke-width="2"/>` +
          `<line x1="${sx(0.25)}" y1="${sy(0.18)}" x2="${sx(0.42)}" y2="${sy(0.48)}" stroke="${p.accent}" stroke-width="2.8" stroke-dasharray="6 4"/>` +
          `<line x1="${sx(1.25)}" y1="${sy(0.95)}" x2="${sx(1.25)}" y2="${sy(0.48)}" stroke="${p.grid}" stroke-width="2"/>` +
          `<line x1="${sx(1.25)}" y1="${sy(0.95)}" x2="${sx(1.45)}" y2="${sy(0.56)}" stroke="${p.accent}" stroke-width="2.8" stroke-dasharray="6 4"/>` +
          h.curve(s => [s, 0.42 * Math.exp(0.82 * (s - 0.25))], 0.25, 1.25, 35, sx, sy, p.stroke, 2.2) +
          h.curve(s => [s, 0.18 * Math.exp(0.98 * (s - 0.25))], 0.25, 1.45, 35, sx, sy, p.stroke, 2.2) +
          h.mono(sx(0.46), sy(0.48), '2a', p.accent, 13, 'start') + h.mono(sx(0.20), sy(0.42), '2s', p.muted, 12, 'end') +
          h.mono(sx(1.48), sy(0.56), '4a', p.accent, 13, 'start') + h.mono(sx(1.20), sy(0.48), '4s', p.muted, 12, 'end') +
          h.pill(285, 84, 'Dashed = Actual Irreversible (s increases)', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-gt-regen-eff': (p, h) => h.wrap(
        h.txt(300, 44, 'Regenerative Gas Turbine Heat Recovery (T₄ > T₂)', p.stroke, 14.5) +
        h.box(55, 135, 115, 76, 'Comp.', { sub: '1 → 2', border: p.stroke }) +
        h.arrow(175, 173, 210, 173, 's', 2.4) +
        h.box(215, 118, 155, 110, 'Regenerator', { sub: 'Air 2→5 · Gas 4→6', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(375, 152, 415, 152, 'a', 2.4) +
        h.box(420, 118, 125, 58, 'Combustor', { sub: '5 → 3', border: p.accent, color: p.accent }) +
        h.box(420, 194, 125, 58, 'Turbine', { sub: '3 → 4', border: p.accent, color: p.accent }) +
        h.arrow(415, 223, 375, 223, 'a', 2.4) +
        h.pill(300, 310, 'ε = (T₅ − T₂) / (T₄ − T₂)  ·  Cuts fuel input Q_A', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-gt-intercool': (p, h) => h.wrap(
        h.txt(300, 46, 'Multi-Stage Compression (Intercooling) & Expansion (Reheat)', p.stroke, 14) +
        h.box(46, 112, 102, 66, 'Comp 1', { sub: 'P₁ → P₂', border: p.sage, color: p.sage }) +
        h.arrow(152, 145, 174, 145, 'k', 2) +
        h.box(178, 112, 106, 66, 'Intercooler', { sub: 'Cool to T₁', border: p.ochre, color: p.ochre }) +
        h.arrow(288, 145, 310, 145, 'k', 2) +
        h.box(314, 112, 102, 66, 'Comp 2', { sub: 'P₃ → P₄', border: p.sage, color: p.sage }) +
        h.arrow(420, 145, 444, 145, 'a', 2) +
        h.box(448, 112, 108, 66, 'Comb + Reheat', { sub: 'HP & LP Turb', border: p.accent, color: p.accent }) +
        h.pill(300, 255, 'Optimal equal ratio: P₂/P₁ = P₄/P₃  &  P₆/P₇ = P₈/P₉', { fill: p.surface, border: p.stroke, size: 11.5 }) +
        h.mono(300, 302, 'More stages push cycle toward Ericsson (isothermal)', p.muted, 12)
      ),
      'pp-gt-thrust': (p, h) => h.wrap(
        h.txt(300, 48, 'Turbojet Engine Flow Stations', p.stroke, 15) +
        h.box(38, 134, 92, 74, 'Diffuser', { sub: 'P↑ KE↓', border: p.sage, color: p.sage }) +
        h.arrow(134, 171, 148, 171, 'k', 2) +
        h.box(152, 134, 92, 74, 'Comp.', { sub: 'W_c' }) +
        h.arrow(248, 171, 262, 171, 'k', 2) +
        h.box(266, 134, 92, 74, 'Comb.', { sub: 'Q_A', border: p.accent, color: p.accent }) +
        h.arrow(362, 171, 376, 171, 'k', 2) +
        h.box(380, 134, 86, 74, 'Turb.', { sub: 'W_t = W_c' }) +
        h.arrow(470, 171, 484, 171, 'a', 2) +
        h.box(488, 134, 80, 74, 'Nozzle', { sub: 'P↓ KE↑', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 282, 'Thrust F = ṁ(v_exit − v_inlet)  ·  W_p = F · v_aircraft', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
      ),
      'pp-cc-wgt': (p, h) => h.wrap(
        h.txt(300, 42, 'Combined Cycle on T-s (Brayton Topping + Rankine Bottoming)', p.stroke, 13.5) +
        h.axes(115, 330, 80, 520, 54, 355, 's', 'T') +
        `<polygon points="180,220 180,158 395,78 395,165" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        `<polygon points="150,315 150,268 305,268 345,235 345,315" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.arrow(395, 175, 348, 226, 'a', 2.4) +
        h.mono(288, 152, 'Brayton (~2/3 W)', p.accent, 12.5) +
        h.mono(248, 298, 'Rankine (~1/3 W)', p.sage, 12.5) +
        h.mono(408, 212, 'HRSG', p.accent, 12.5, 'start')
      ),
      'pp-cc-hrsg-bal': (p, h) => h.wrap(
        h.txt(300, 40, 'Heat-Recovery Steam Generator (HRSG) Sections', p.stroke, 14.5) +
        h.box(210, 82, 180, 58, 'Superheater', { border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(210, 146, 180, 58, 'Evaporator', { sub: 'Pinch Point', border: p.ochre, color: p.ochre, fill: p.ochreSoft }) +
        h.box(210, 210, 180, 58, 'Economizer', { border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(95, 110, 204, 110, 'a', 2.6) + h.mono(145, 96, 'Gas T₄ in', p.accent, 12) +
        h.arrow(204, 240, 95, 240, 'k', 2.4) + h.mono(145, 260, 'Stack T₅', p.muted, 12) +
        h.arrow(505, 240, 396, 240, 's', 2.4) + h.mono(452, 260, 'Feedwater h_fw', p.sage, 12) +
        h.arrow(396, 110, 505, 110, 's', 2.6) + h.mono(452, 96, 'Steam h_s', p.sage, 12) +
        h.pill(300, 326, 'm_g C_pg (T₄ − T₅) = m_s (h_s − h_fw)', { fill: p.surface, border: p.stroke })
      ),
      'pp-cc-wst': (p, h) => h.wrap(
        h.txt(300, 44, 'Bottoming Steam Cycle (Powered by HRSG)', p.stroke, 15) +
        h.box(55, 128, 145, 84, 'HRSG', { sub: 'Q_HRSG in', border: p.accent, color: p.accent }) +
        h.arrow(205, 170, 248, 170, 's', 2.6) +
        h.box(254, 128, 140, 84, 'Steam Turb.', { sub: 'W_t · e_t', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(398, 170, 442, 170, 'k', 2.4) +
        h.box(448, 128, 110, 84, 'Cond + Pump', { sub: '−W_p' }) +
        h.pill(300, 282, 'W_st = m_s(h_s − h_b)e_t − W_p   ·   e_st = W_st / Q_HRSG', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-cc-ecc': (p, h) => h.wrap(
        h.txt(300, 44, 'Combined-Cycle Overall Energy Balance', p.stroke, 15) +
        h.box(46, 134, 118, 82, 'Fuel Q_f', { sub: '100%', border: p.accent, color: p.accent }) +
        h.arrow(168, 175, 200, 175, 'a', 2.4) +
        h.box(205, 92, 155, 68, 'Gas Turbine', { sub: 'W_gt = e_gt · Q_f', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(205, 186, 155, 68, 'Exhaust → HRSG', { sub: '(1 − e_gt) · Q_f', border: p.ochre, color: p.ochre }) +
        h.arrow(364, 220, 396, 220, 's', 2.4) +
        h.box(400, 186, 156, 68, 'Steam Turbine', { sub: 'W_st = (1−e_gt)e_H e_st Q_f', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 316, 'e_cc = e_gt + (1 − e_gt) e_HRSG e_st   ·   NHR = 3600 / e_cc', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      )
    }
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'pp-fc-flue-mass': 'pp-fc-air-ratio',
      'pp-fc-dry-flue': 'pp-fc-air-ratio',
      'pp-fc-sgt': 'pp-fc-api',
      'pp-fc-baume': 'pp-fc-api',
      'pp-fc-lhv': 'pp-fc-dulong',
      'pp-fc-hhv-bs': 'pp-fc-hhv-asme',
      'pp-fc-hhv-sk': 'pp-fc-hhv-asme',
      'pp-fc-aft-solid': 'pp-fc-equiv',
      'pp-fc-aft-approx': 'pp-fc-equiv',
      'pp-fc-afa-excess': 'pp-fc-equiv',
      'pp-fc-afa-orsat': 'pp-fc-equiv',
      'pp-fc-hc-o2': 'pp-fc-hc-bal',
      'pp-dp-piston-v': 'pp-dp-vd',
      'pp-dp-pind': 'pp-dp-pmi',
      'pp-dp-pb-torque': 'pp-dp-pmi',
      'pp-dp-pb-mep': 'pp-dp-pmi',
      'pp-dp-fp': 'pp-dp-pmi',
      'pp-dp-ev': 'pp-dp-em',
      'pp-dp-eth': 'pp-dp-em',
      'pp-dp-eeng': 'pp-dp-em',
      'pp-dp-hr': 'pp-dp-sfc',
      'pp-dp-jw': 'pp-dp-whb',
      'pp-dp-alt-std': 'pp-dp-alt-p',
      'pp-gt-wc': 'pp-gt-wnet',
      'pp-gt-wt': 'pp-gt-wnet',
      'pp-gt-qa': 'pp-gt-wnet',
      'pp-gt-eturb': 'pp-gt-ecomp',
      'pp-gt-eth': 'pp-gt-ecomp',
      'pp-gt-regen-e': 'pp-gt-regen-eff',
      'pp-gt-jet-p': 'pp-gt-thrust',
      'pp-gt-nhr': 'pp-gt-thrust',
      'pp-cc-qexh': 'pp-cc-wgt',
      'pp-cc-hrsg-eff': 'pp-cc-hrsg-bal',
      'pp-cc-hrsg-eps': 'pp-cc-hrsg-bal',
      'pp-cc-est': 'pp-cc-wst',
      'pp-cc-ecc-ideal': 'pp-cc-ecc'
    });
  }
})();