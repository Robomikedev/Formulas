// Power & Industrial Plant Engineering (PIPE) — Batch 3 (Pages 12–15)
// Steam Power Plant, Geothermal Power Plant & Nuclear Power Plant
// Strict 1-Formula-Per-Slide Pack (44 formulas)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== STEAM POWER PLANT (Pages 12–13, 28 cards) ====================
      {
        id: 'pp-st-rankine-qa',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Simple Rankine Boiler Heat Added',
        latex: String.raw`Q_A = m(h_1 - h_4)`,
        fallbackHtml: 'Q<sub>A</sub> = m(h<sub>1</sub> &minus; h<sub>4</sub>)',
        legend: [
          ['States 1&ndash;4', '1 turbine in, 2 turbine out, 3 condenser out, 4 pump out'],
          ['m, h', 'steam mass flow (kg/s) and specific enthalpy (kJ/kg)']
        ]
      },
      {
        id: 'pp-st-rankine-wt',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Simple Rankine Turbine Work',
        latex: String.raw`W_t = m(h_1 - h_2)`,
        fallbackHtml: 'W<sub>t</sub> = m(h<sub>1</sub> &minus; h<sub>2</sub>)',
        legend: [
          ['h<sub>1</sub>, h<sub>2</sub>', 'turbine inlet and ideal isentropic exit enthalpy (s<sub>2</sub> = s<sub>1</sub>)'],
          ['Actual W<sub>ta</sub>', 'W<sub>ta</sub> = e<sub>t</sub> W<sub>t</sub> = m(h<sub>1</sub> &minus; h<sub>2a</sub>)']
        ]
      },
      {
        id: 'pp-st-rankine-qr',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Simple Rankine Condenser Heat Rejected',
        latex: String.raw`Q_R = m(h_2 - h_3)`,
        fallbackHtml: 'Q<sub>R</sub> = m(h<sub>2</sub> &minus; h<sub>3</sub>)',
        legend: [
          ['h<sub>2</sub>, h<sub>3</sub>', 'turbine exhaust enthalpy and saturated liquid condensate enthalpy h<sub>f3</sub>'],
          ['Q<sub>R</sub>', 'heat rejected to condenser cooling water (kW)']
        ]
      },
      {
        id: 'pp-st-rankine-wp',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Feedwater Pump Work (Incompressible)',
        latex: String.raw`W_p \approx m v_{f3}(P_4 - P_3)`,
        fallbackHtml: 'W<sub>p</sub> &approx; m v<sub>f3</sub>(P<sub>4</sub> &minus; P<sub>3</sub>)',
        legend: [
          ['Exact W<sub>p</sub>', 'm(h<sub>4</sub> &minus; h<sub>3</sub>); actual pump input W<sub>pa</sub> = W<sub>p</sub> / e<sub>p</sub>'],
          ['v<sub>f3</sub>, P', 'saturated liquid specific volume (m³/kg) and boiler/condenser pressures (kPa)']
        ]
      },
      {
        id: 'pp-st-reheat-qa',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Reheat Rankine Total Heat Added',
        latex: String.raw`Q_A = m(h_1 - h_6) + m(h_3 - h_2)`,
        fallbackHtml: 'Q<sub>A</sub> = m(h<sub>1</sub> &minus; h<sub>6</sub>) + m(h<sub>3</sub> &minus; h<sub>2</sub>)',
        legend: [
          ['States 1&ndash;6', '1 HP in, 2 HP out, 3 reheated LP in, 4 LP out, 5 cond. out, 6 pump out'],
          ['Reheater', 'm(h<sub>3</sub> &minus; h<sub>2</sub>) adds heat at intermediate pressure to dry LP exhaust']
        ]
      },
      {
        id: 'pp-st-reheat-wt',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Reheat Rankine Total Turbine Work',
        latex: String.raw`W_t = m(h_1 - h_2) + m(h_3 - h_4)`,
        fallbackHtml: 'W<sub>t</sub> = m(h<sub>1</sub> &minus; h<sub>2</sub>) + m(h<sub>3</sub> &minus; h<sub>4</sub>)',
        legend: [
          ['HP + LP', 'high-pressure turbine drop (1&rarr;2) plus low-pressure turbine drop (3&rarr;4)'],
          ['Q<sub>R</sub>, W<sub>p</sub>', 'Q<sub>R</sub> = m(h<sub>4</sub> &minus; h<sub>5</sub>); W<sub>p</sub> &approx; m v<sub>f5</sub>(P<sub>6</sub> &minus; P<sub>5</sub>)']
        ]
      },
      {
        id: 'pp-st-regen-m1',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Regenerative Rankine Bleed Steam Mass (OFWH)',
        latex: String.raw`m_1 = \frac{m(h_6 - h_5)}{h_2 - h_5}`,
        fallbackHtml: 'm<sub>1</sub> = m(h<sub>6</sub> &minus; h<sub>5</sub>) / (h<sub>2</sub> &minus; h<sub>5</sub>)',
        legend: [
          ['States 1&ndash;7', '1 turb. in, 2 bleed, 3 cond. in, 4 cond. out, 5 P1 out, 6 OFWH out, 7 P2 out'],
          ['m<sub>1</sub>', 'extracted steam mass entering open feedwater heater']
        ]
      },
      {
        id: 'pp-st-regen-wt',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Regenerative Rankine Turbine Work',
        latex: String.raw`W_t = m(h_1 - h_2) + (m - m_1)(h_2 - h_3)`,
        fallbackHtml: 'W<sub>t</sub> = m(h<sub>1</sub> &minus; h<sub>2</sub>) + (m &minus; m<sub>1</sub>)(h<sub>2</sub> &minus; h<sub>3</sub>)',
        legend: [
          ['m &minus; m<sub>1</sub>', 'remaining steam expanding to condenser after extraction at state 2'],
          ['Q<sub>A</sub>, Q<sub>R</sub>', 'Q<sub>A</sub> = m(h<sub>1</sub> &minus; h<sub>7</sub>); Q<sub>R</sub> = (m &minus; m<sub>1</sub>)(h<sub>3</sub> &minus; h<sub>4</sub>)']
        ]
      },
      {
        id: 'pp-st-rhreg-qa',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Reheat-Regenerative Total Heat Added',
        latex: String.raw`Q_A = m(h_1 - h_9) + (m - m_1)(h_4 - h_3)`,
        fallbackHtml: 'Q<sub>A</sub> = m(h<sub>1</sub> &minus; h<sub>9</sub>) + (m &minus; m<sub>1</sub>)(h<sub>4</sub> &minus; h<sub>3</sub>)',
        legend: [
          ['States 1&ndash;9', '1 in, 2 bleed, 3 reheat in, 4 reheat out, 5 cond. in, 6 cond. out, 7 P1, 8 OFWH, 9 P2'],
          ['m<sub>1</sub>', 'open-heater bleed m<sub>1</sub> = m(h<sub>8</sub> &minus; h<sub>7</sub>) / (h<sub>2</sub> &minus; h<sub>7</sub>)']
        ]
      },
      {
        id: 'pp-st-rhreg-wt',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Reheat-Regenerative Turbine Work',
        latex: String.raw`W_t = m(h_1 - h_2) + (m - m_1)(h_2 - h_3 + h_4 - h_5)`,
        fallbackHtml: 'W<sub>t</sub> = m(h<sub>1</sub>&minus;h<sub>2</sub>) + (m&minus;m<sub>1</sub>)(h<sub>2</sub>&minus;h<sub>3</sub> + h<sub>4</sub>&minus;h<sub>5</sub>)',
        legend: [
          ['Flow split', 'full flow m through stage 1&rarr;2; remaining (m &minus; m<sub>1</sub>) through reheat &amp; LP'],
          ['Q<sub>R</sub>', 'Q<sub>R</sub> = (m &minus; m<sub>1</sub>)(h<sub>5</sub> &minus; h<sub>6</sub>)']
        ]
      },
      {
        id: 'pp-st-eff',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Steam Cycle Thermal Efficiency',
        latex: String.raw`e = \frac{W_{\text{net}}}{Q_A} = \frac{W_t - W_p}{Q_A}`,
        fallbackHtml: 'e = W<sub>net</sub> / Q<sub>A</sub> = (W<sub>t</sub> &minus; W<sub>p</sub>) / Q<sub>A</sub>',
        legend: [
          ['W<sub>net</sub>', 'net cycle work Q<sub>A</sub> &minus; Q<sub>R</sub> = W<sub>t</sub> &minus; W<sub>p</sub>'],
          ['Q<sub>A</sub>', 'total boiler + reheater heat supplied']
        ]
      },
      {
        id: 'pp-st-sr',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Steam Rate (Specific Steam Consumption)',
        latex: String.raw`SR = \frac{3600}{W_{\text{net}}}`,
        fallbackHtml: 'SR = 3600 / W<sub>net</sub>',
        legend: [
          ['SR', 'steam rate in kg steam per kWh of net output'],
          ['W<sub>net</sub>', 'net work per kg of steam (kJ/kg)']
        ]
      },
      {
        id: 'pp-st-ert',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Rankine Turbine Thermal Efficiency',
        latex: String.raw`e_{rt} = \frac{h_1 - h_2}{h_1 - h_{f2}}`,
        fallbackHtml: 'e<sub>rt</sub> = (h<sub>1</sub> &minus; h<sub>2</sub>) / (h<sub>1</sub> &minus; h<sub>f2</sub>)',
        legend: [
          ['h<sub>1</sub>, h<sub>2</sub>', 'inlet and ideal isentropic exhaust enthalpy'],
          ['h<sub>f2</sub>', 'saturated liquid enthalpy at exhaust pressure (neglects pump work)']
        ]
      },
      {
        id: 'pp-st-etc',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Combined Steam Turbine-Generator Efficiency',
        latex: String.raw`e_{tc} = \frac{(h_1 - h_2)e_t e_g}{h_1 - h_{f2}}`,
        fallbackHtml: 'e<sub>tc</sub> = (h<sub>1</sub> &minus; h<sub>2</sub>) e<sub>t</sub> e<sub>g</sub> / (h<sub>1</sub> &minus; h<sub>f2</sub>)',
        legend: [
          ['e<sub>t</sub>, e<sub>g</sub>', 'turbine internal/stage efficiency and generator efficiency (e<sub>tb</sub> omits e<sub>g</sub>)'],
          ['Engine eff.', 'e<sub>eb</sub> = P<sub>b</sub>/[m<sub>s</sub>(h<sub>1</sub>&minus;h<sub>2</sub>)], e<sub>eo</sub> = P<sub>gen</sub>/[m<sub>s</sub>(h<sub>1</sub>&minus;h<sub>2</sub>)]']
        ]
      },
      {
        id: 'pp-st-eng-vd',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'volume',
        title: 'Double-Acting Steam Engine Displacement',
        latex: String.raw`V_D = \frac{\pi}{4}LN(2D^2 - d^2)`,
        fallbackHtml: 'V<sub>D</sub> = (&pi;/4) L N (2D&sup2; &minus; d&sup2;)',
        legend: [
          ['D, d', 'cylinder bore diameter and piston rod diameter (if rod neglected: 2(&pi;/4)D&sup2;LN)'],
          ['L, N', 'piston stroke (m) and rotational speed (rev/s); P<sub>ind</sub> = P<sub>mi</sub>V<sub>D</sub>']
        ]
      },
      {
        id: 'pp-st-willan',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Willan\'s Line (Steam Consumption vs. Load)',
        latex: String.raw`m_s = (m_{sFL} - m_{sNL})(\%\text{load}) + m_{sNL}`,
        fallbackHtml: 'm<sub>s</sub> = (m<sub>sFL</sub> &minus; m<sub>sNL</sub>)(%load) + m<sub>sNL</sub>',
        legend: [
          ['m<sub>sFL</sub>, m<sub>sNL</sub>', 'full-load and no-load steam flow rates (kg/h)'],
          ['SR', 'steam rate at load L (kW): SR = m<sub>s</sub> / L']
        ]
      },
      {
        id: 'pp-st-cond-bal',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Surface Condenser Heat Balance',
        latex: String.raw`m_w C_{pw}(t_2 - t_1) = m_s(h_2 - h_{f2})(HEF)`,
        fallbackHtml: 'm<sub>w</sub> C<sub>pw</sub>(t<sub>2</sub> &minus; t<sub>1</sub>) = m<sub>s</sub>(h<sub>2</sub> &minus; h<sub>f2</sub>)(HEF)',
        legend: [
          ['m<sub>w</sub>, t<sub>1</sub>, t<sub>2</sub>', 'cooling water flow and inlet/outlet temperatures'],
          ['HEF', 'heat extraction factor (= 1 if not given); HWD = T<sub>sat,P</sub> &minus; T<sub>condensate</sub>']
        ]
      },
      {
        id: 'pp-st-vac-eff',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Condenser Vacuum Efficiency',
        latex: String.raw`e_v = \frac{P_{\text{atm}} - P_{\text{total}}}{P_{\text{atm}} - P_{\text{sat}}}`,
        fallbackHtml: 'e<sub>v</sub> = (P<sub>atm</sub> &minus; P<sub>total</sub>) / (P<sub>atm</sub> &minus; P<sub>sat</sub>)',
        legend: [
          ['P<sub>total</sub>', 'actual condenser absolute pressure (steam + air leakage)'],
          ['P<sub>sat</sub>', 'saturation pressure corresponding to exhaust steam temperature']
        ]
      },
      {
        id: 'pp-st-fwh-y',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Open Feedwater Heater Bleed Fraction',
        latex: String.raw`y = \frac{h_C - h_B}{h_A - h_B}`,
        fallbackHtml: 'y = (h<sub>C</sub> &minus; h<sub>B</sub>) / (h<sub>A</sub> &minus; h<sub>B</sub>)',
        legend: [
          ['A, B, C', 'bled steam in (A), cold feedwater in (B), mixed liquid out (C)'],
          ['y', 'fraction of total steam bled into open heater']
        ]
      },
      {
        id: 'pp-st-ttd',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Closed Feedwater Heater TTD',
        latex: String.raw`TTD = T_{\text{steam,sat}} - T_{fw,\text{out}}`,
        fallbackHtml: 'TTD = T<sub>steam,sat</sub> &minus; T<sub>fw,out</sub>',
        legend: [
          ['TTD', 'terminal temperature difference across a closed shell-and-tube heater'],
          ['T<sub>steam,sat</sub>, T<sub>fw,out</sub>', 'condensing bleed-steam saturation temp and outlet feedwater temp']
        ]
      },
      {
        id: 'pp-st-dbh',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Developed Boiler Horsepower (DBH)',
        latex: String.raw`DBH = \frac{m_s(h_s - h_f)}{35,322}`,
        fallbackHtml: 'DBH = m<sub>s</sub>(h<sub>s</sub> &minus; h<sub>f</sub>) / 35,322',
        legend: [
          ['1 Bo.hp', '35,322 kJ/h = 15.65 kg/h evaporated from &amp; at 100 &deg;C (AEU = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>f</sub>))'],
          ['m<sub>s</sub>', 'steam generation rate in kg/h (NOT kg/s)']
        ]
      },
      {
        id: 'pp-st-fe',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Boiler Factor of Evaporation (FE)',
        latex: String.raw`FE = \frac{h_s - h_f}{2257}`,
        fallbackHtml: 'FE = (h<sub>s</sub> &minus; h<sub>f</sub>) / 2257',
        legend: [
          ['2257 kJ/kg', 'latent heat h<sub>fg</sub> of water at 100 &deg;C and 1 atm'],
          ['EE', 'equivalent evaporation EE = m<sub>s</sub> &middot; FE (and DBH = EE / 15.65)']
        ]
      },
      {
        id: 'pp-st-pr',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Boiler Percent Rating (PR)',
        latex: String.raw`PR = \frac{DBH}{RBH}\times 100\%`,
        fallbackHtml: 'PR = (DBH / RBH) &times; 100%',
        legend: [
          ['RBH', 'rated boiler hp: fire-tube HS(m²)/1.1 | water-tube HS(m²)/0.91'],
          ['Fire-tube HS', 'HS = &frac12;A<sub>1</sub> + A<sub>2</sub> + &frac23;A<sub>3</sub> &minus; A<sub>4</sub>']
        ]
      },
      {
        id: 'pp-st-ese',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Equivalent Specific Evaporation (ESE)',
        latex: String.raw`ESE = \left(\frac{m_s}{m_f}\right)FE`,
        fallbackHtml: 'ESE = (m<sub>s</sub> / m<sub>f</sub>) &middot; FE',
        legend: [
          ['ASE', 'actual specific evaporation m<sub>s</sub> / m<sub>f</sub> (kg steam / kg fuel)'],
          ['FE', 'factor of evaporation (h<sub>s</sub> &minus; h<sub>f</sub>) / 2257']
        ]
      },
      {
        id: 'pp-st-eb',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Boiler Thermal Efficiency',
        latex: String.raw`e_b = \frac{m_s(h_s - h_f)}{m_f Q_h}`,
        fallbackHtml: 'e<sub>b</sub> = m<sub>s</sub>(h<sub>s</sub> &minus; h<sub>f</sub>) / (m<sub>f</sub> Q<sub>h</sub>)',
        legend: [
          ['e<sub>bnet</sub>', 'net boiler eff. subtracts Q<sub>aux</sub> from numerator'],
          ['e<sub>bf</sub>', 'boiler-and-furnace eff. subtracts refuse ash heat m<sub>ash</sub>Q<sub>ash</sub> from denominator']
        ]
      },
      {
        id: 'pp-st-egrate',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Boiler Grate Efficiency',
        latex: String.raw`e_g = 1 - \frac{m_c Q_c}{m_f Q_h}`,
        fallbackHtml: 'e<sub>g</sub> = 1 &minus; (m<sub>c</sub> Q<sub>c</sub>) / (m<sub>f</sub> Q<sub>h</sub>)',
        legend: [
          ['m<sub>c</sub>, Q<sub>c</sub>', 'unburned refuse carbon rate and carbon heating value'],
          ['m<sub>f</sub>, Q<sub>h</sub>', 'total fuel firing rate and fuel higher heating value']
        ]
      },
      {
        id: 'pp-st-cr',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Boiler Circulation Ratio (CR)',
        latex: String.raw`CR = \frac{m_w}{m_s} = \frac{1}{x}`,
        fallbackHtml: 'CR = m<sub>w</sub> / m<sub>s</sub> = 1 / x',
        legend: [
          ['m<sub>w</sub>, m<sub>s</sub>', 'water circulating through riser tubes vs. steam leaving drum'],
          ['x', 'steam quality at riser outlet (e.g. x = 0.10 &rarr; CR = 10)']
        ]
      },
      {
        id: 'pp-st-blowdown',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Boiler Drum Mass & Blowdown Balance',
        latex: String.raw`m_{fw} = m_s + m_{bd}`,
        fallbackHtml: 'm<sub>fw</sub> = m<sub>s</sub> + m<sub>bd</sub>',
        legend: [
          ['m<sub>fw</sub>, m<sub>bd</sub>', 'feedwater flow entering drum and continuous blowdown flow'],
          ['TDS balance', 'm<sub>fw</sub>(ppm)<sub>fw</sub> = m<sub>bd</sub>(ppm)<sub>drum</sub> + (1&minus;x)m<sub>s</sub>(ppm)<sub>carry</sub>']
        ]
      },

      // ==================== GEOTHERMAL POWER PLANT (Page 14, 8 cards) ====================
      {
        id: 'pp-geo-x2',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Geothermal Flash Quality After Throttling',
        latex: String.raw`x_2 = \frac{h_2 - h_{f2}}{h_{fg2}}`,
        fallbackHtml: 'x<sub>2</sub> = (h<sub>2</sub> &minus; h<sub>f2</sub>) / h<sub>fg2</sub>',
        legend: [
          ['h<sub>1</sub> = h<sub>2</sub>', 'isenthalpic throttling across flash valve from wellhead (1) to separator (2)'],
          ['h<sub>f2</sub>, h<sub>fg2</sub>', 'saturated liquid and evaporation enthalpies at separator pressure']
        ]
      },
      {
        id: 'pp-geo-ms',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Separated Geothermal Steam Flow',
        latex: String.raw`m_s = x_2 m_g`,
        fallbackHtml: 'm<sub>s</sub> = x<sub>2</sub> m<sub>g</sub>',
        legend: [
          ['m<sub>s</sub>', 'dry saturated steam flow sent to turbine (state 3: h<sub>3</sub> = h<sub>g2</sub>)'],
          ['m<sub>g</sub>', 'total geofluid mass flow from production wells (brine (1&minus;x<sub>2</sub>)m<sub>g</sub> reinjected)']
        ]
      },
      {
        id: 'pp-geo-x4',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Geothermal Isentropic Exhaust Quality',
        latex: String.raw`x_4 = \frac{s_3 - s_{f4}}{s_{fg4}}`,
        fallbackHtml: 'x<sub>4</sub> = (s<sub>3</sub> &minus; s<sub>f4</sub>) / s<sub>fg4</sub>',
        legend: [
          ['s<sub>3</sub> = s<sub>4</sub>', 'ideal isentropic expansion from separator vapor (3) to condenser (4)'],
          ['h<sub>4</sub>', 'compute h<sub>4</sub> = h<sub>f4</sub> + x<sub>4</sub> h<sub>fg4</sub> for turbine enthalpy drop']
        ]
      },
      {
        id: 'pp-geo-wgen',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Geothermal Plant Generator Output',
        latex: String.raw`W_{\text{gen}} = m_s(h_3 - h_4)e_t e_{\text{gen}}`,
        fallbackHtml: 'W<sub>gen</sub> = m<sub>s</sub>(h<sub>3</sub> &minus; h<sub>4</sub>) e<sub>t</sub> e<sub>gen</sub>',
        legend: [
          ['W<sub>t</sub>', 'turbine shaft output m<sub>s</sub>(h<sub>3</sub> &minus; h<sub>4</sub>)e<sub>t</sub> (e<sub>t</sub> = 1 if ideal)'],
          ['Q<sub>R</sub>', 'condenser heat m<sub>s</sub>(h<sub>4</sub> &minus; h<sub>5</sub>) = m<sub>w</sub>C<sub>pw</sub>(t<sub>2</sub> &minus; t<sub>1</sub>)']
        ]
      },
      {
        id: 'pp-geo-eo',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Geothermal Overall Plant Efficiency',
        latex: String.raw`e_o = \frac{W_{\text{gen}}}{m_g h_1}`,
        fallbackHtml: 'e<sub>o</sub> = W<sub>gen</sub> / (m<sub>g</sub> h<sub>1</sub>)',
        legend: [
          ['W<sub>gen</sub>', 'net electrical generator output (kW)'],
          ['m<sub>g</sub> h<sub>1</sub>', 'total wellhead geofluid thermal energy input (kW)']
        ]
      },
      {
        id: 'pp-geo-wells',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Number of Geothermal Production Wells',
        latex: String.raw`n = \frac{m_g}{m_d}`,
        fallbackHtml: 'n = m<sub>g</sub> / m<sub>d</sub>',
        legend: [
          ['m<sub>g</sub>, m<sub>d</sub>', 'total required geofluid mass flow and discharge capacity per well'],
          ['PH plants', 'Tiwi 330 MW, Mak-Ban 330 MW, Tongonan 112.5 MW, Palinpinon 112.5 MW']
        ]
      },
      {
        id: 'pp-geo-double',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Double-Flash Geothermal LP Steam Flow',
        latex: String.raw`m_{s2} = x_{2'}(m_g - m_{s1})`,
        fallbackHtml: 'm<sub>s2</sub> = x<sub>2\'</sub>(m<sub>g</sub> &minus; m<sub>s1</sub>)',
        legend: [
          ['m<sub>g</sub> &minus; m<sub>s1</sub>', 'separated hot brine leaving first flasher (m<sub>s1</sub> = x<sub>2</sub> m<sub>g</sub>)'],
          ["x<sub>2'</sub>", 'quality after second lower-pressure flash feeding LP turbine']
        ]
      },
      {
        id: 'pp-geo-binary',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Binary Geothermal Heat-Exchanger Balance',
        latex: String.raw`m_g(h_{\text{in}} - h_{\text{out}}) = m_{wf}(h_{wf,\text{out}} - h_{wf,\text{in}})`,
        fallbackHtml: 'm<sub>g</sub>(h<sub>in</sub> &minus; h<sub>out</sub>) = m<sub>wf</sub>(h<sub>wf,out</sub> &minus; h<sub>wf,in</sub>)',
        legend: [
          ['m<sub>g</sub>, m<sub>wf</sub>', 'hot brine mass flow and closed-loop organic working-fluid mass flow'],
          ['Zero release', 'brine stays pressurized and returns directly to reinjection well']
        ]
      },

      // ==================== NUCLEAR POWER PLANT (Page 15, 8 cards) ====================
      {
        id: 'pp-nuc-emc2',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Mass-Energy Equivalence (Einstein)',
        latex: String.raw`\Delta E = \Delta m\,c^2`,
        fallbackHtml: '&Delta;E = &Delta;m c&sup2;',
        legend: [
          ['&Delta;E, &Delta;m', 'nuclear binding/fission energy (J) and mass defect (kg)'],
          ['c', 'speed of light 3 &times; 10<sup>8</sup> m/s (also E = mc&sup2;)']
        ]
      },
      {
        id: 'pp-nuc-defect',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Nuclear Mass Defect (amu)',
        latex: String.raw`\Delta m = Z m_H + (A - Z)m_n - M`,
        fallbackHtml: '&Delta;m = Z m<sub>H</sub> + (A &minus; Z) m<sub>n</sub> &minus; M',
        legend: [
          ['Z, A, M', 'atomic number (protons), mass number (nucleons), and actual atomic mass (amu)'],
          ['m<sub>H</sub>, m<sub>n</sub>', 'H-1 atom mass 1.0078 amu; neutron mass 1.008665 amu']
        ]
      },
      {
        id: 'pp-nuc-ke-rel',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Relativistic Kinetic Energy',
        latex: String.raw`KE = mc^2(\gamma - 1)`,
        fallbackHtml: 'KE = mc&sup2;(&gamma; &minus; 1)',
        legend: [
          ['m, c', 'particle rest mass (kg) and speed of light (3 &times; 10<sup>8</sup> m/s)'],
          ['&gamma;', 'Lorentz factor (use whenever particle speed v is close to c)']
        ]
      },
      {
        id: 'pp-nuc-lorentz',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Relativistic Lorentz Factor (γ)',
        latex: String.raw`\gamma = \frac{1}{\sqrt{1 - (v/c)^2}}`,
        fallbackHtml: '&gamma; = 1 / &radic;[1 &minus; (v/c)&sup2;]',
        legend: [
          ['v/c', 'particle velocity as a fraction of the speed of light'],
          ['&gamma; &ge; 1', 'approaches 1 at low speeds and &infin; as v &rarr; c']
        ]
      },
      {
        id: 'pp-nuc-en',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Non-Relativistic Neutron Kinetic Energy',
        latex: String.raw`E_n = \frac{1}{2}m_n v^2`,
        fallbackHtml: 'E<sub>n</sub> = &frac12; m<sub>n</sub> v&sup2;',
        legend: [
          ['m<sub>n</sub>, v', 'neutron mass (1.675 &times; 10<sup>&minus;27</sup> kg) and thermal/slow speed v &ll; c'],
          ['E<sub>n</sub>', 'classical kinetic energy in Joules']
        ]
      },
      {
        id: 'pp-nuc-photon',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Photon Energy (Planck-Einstein)',
        latex: String.raw`E_p = \frac{hc}{\lambda} = hf`,
        fallbackHtml: 'E<sub>p</sub> = hc / &lambda; = hf',
        legend: [
          ['h', 'Planck\'s constant 6.625 &times; 10<sup>&minus;34</sup> J&middot;s'],
          ['&lambda;, f', 'wavelength (m) and frequency (Hz = c/&lambda;)']
        ]
      },
      {
        id: 'pp-nuc-na',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Atoms of U-235 per Gram',
        latex: String.raw`n_a = 1\text{ g}\left(\frac{N_A}{\text{Atomic weight}}\right)`,
        fallbackHtml: 'n<sub>a</sub> = 1 g (N<sub>A</sub> / Atomic weight)',
        legend: [
          ['N<sub>A</sub>', 'Avogadro\'s number 6.02 &times; 10<sup>23</sup> atoms/mol'],
          ['U-235', 'atomic weight 235 g/mol &rarr; 2.562 &times; 10<sup>21</sup> atoms/g']
        ]
      },
      {
        id: 'pp-nuc-er',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'U-235 Fission Energy Released (W-day)',
        latex: String.raw`E_r = \frac{n_a}{2.68 \times 10^{15}\text{ atoms/W}\cdot\text{day}}`,
        fallbackHtml: 'E<sub>r</sub> = n<sub>a</sub> / (2.68 &times; 10<sup>15</sup> fissions/W-day)',
        legend: [
          ['E<sub>r</sub>', 'thermal energy released in watt-days (~0.956 MW-day per gram U-235)'],
          ['PWR vs. BWR', 'PWR heats a separate secondary steam loop; BWR boils reactor steam directly']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-st-rankine-qa': { Q_A: 'c1', h_1: 'c2', h_4: 'c4' },
      'pp-st-rankine-wt': { W_t: 'c1', h_1: 'c2', h_2: 'c4' },
      'pp-st-rankine-qr': { Q_R: 'c1', h_2: 'c2', h_3: 'c4' },
      'pp-st-rankine-wp': { W_p: 'c1', P_4: 'c2', P_3: 'c4' },
      'pp-st-reheat-qa': { Q_A: 'c1', h_3: 'c2', h_2: 'c4' },
      'pp-st-reheat-wt': { W_t: 'c1', h_1: 'c2', h_3: 'c4' },
      'pp-st-regen-m1': { m_1: 'c1', h_6: 'c2', h_2: 'c4' },
      'pp-st-regen-wt': { W_t: 'c1', m_1: 'c2' },
      'pp-st-rhreg-qa': { Q_A: 'c1', m_1: 'c2' },
      'pp-st-rhreg-wt': { W_t: 'c1', m_1: 'c2' },
      'pp-st-eff': { e: 'c1', W_net: 'c2', Q_A: 'c4' },
      'pp-st-sr': { SR: 'c1', W_net: 'c2' },
      'pp-st-ert': { e_rt: 'c1', h_1: 'c2', h_f2: 'c4' },
      'pp-st-etc': { e_tc: 'c1', e_t: 'c2', e_g: 'c4' },
      'pp-st-eng-vd': { V_D: 'c1', D: 'c2', d: 'c4' },
      'pp-st-willan': { m_s: 'c1', m_sFL: 'c2', m_sNL: 'c4' },
      'pp-st-cond-bal': { m_w: 'c1', m_s: 'c2' },
      'pp-st-vac-eff': { e_v: 'c1', P_total: 'c2', P_sat: 'c4' },
      'pp-st-fwh-y': { y: 'c1', h_C: 'c2', h_A: 'c4' },
      'pp-st-ttd': { TTD: 'c1' },
      'pp-st-dbh': { DBH: 'c1', m_s: 'c2' },
      'pp-st-fe': { FE: 'c1', h_s: 'c2', h_f: 'c4' },
      'pp-st-pr': { PR: 'c1', DBH: 'c2', RBH: 'c4' },
      'pp-st-ese': { ESE: 'c1', FE: 'c2' },
      'pp-st-eb': { e_b: 'c1', m_s: 'c2', Q_h: 'c4' },
      'pp-st-egrate': { e_g: 'c1', m_c: 'c2', Q_h: 'c4' },
      'pp-st-cr': { CR: 'c1', x: 'c2' },
      'pp-st-blowdown': { m_fw: 'c1', m_s: 'c2', m_bd: 'c4' },
      'pp-geo-x2': { x_2: 'c1', h_2: 'c2', h_fg2: 'c4' },
      'pp-geo-ms': { m_s: 'c1', x_2: 'c2', m_g: 'c4' },
      'pp-geo-x4': { x_4: 'c1', s_3: 'c2' },
      'pp-geo-wgen': { W_gen: 'c1', m_s: 'c2', e_t: 'c4' },
      'pp-geo-eo': { e_o: 'c1', W_gen: 'c2', m_g: 'c4' },
      'pp-geo-wells': { n: 'c1', m_g: 'c2', m_d: 'c4' },
      'pp-geo-double': { m_s2: 'c1', m_s1: 'c2' },
      'pp-geo-binary': { m_g: 'c1', m_wf: 'c2' },
      'pp-nuc-emc2': { E: 'c1', m: 'c2', c: 'c4' },
      'pp-nuc-defect': { Z: 'c1', A: 'c2', M: 'c4' },
      'pp-nuc-ke-rel': { KE: 'c1', m: 'c2' },
      'pp-nuc-lorentz': { v: 'c1', c: 'c2' },
      'pp-nuc-en': { E_n: 'c1', m_n: 'c2', v: 'c4' },
      'pp-nuc-photon': { E_p: 'c1', h: 'c2', f: 'c4' },
      'pp-nuc-na': { n_a: 'c1', N_A: 'c2' },
      'pp-nuc-er': { E_r: 'c1', n_a: 'c2' }
    },
    breakdowns: {
      'pp-st-rankine-qa': { latex: String.raw`Q_A = m(\underbrace{h_1}_{\text{boiler out}} - \underbrace{h_4}_{\text{pump out}})`, fallback: 'Boiler heat input from compressed feedwater (4) to superheated steam (1)' },
      'pp-st-rankine-wt': { latex: String.raw`W_t = m(h_1 - h_2)\quad(\text{isentropic } s_1 = s_2)`, fallback: 'Ideal adiabatic turbine shaft work equals enthalpy drop across blades' },
      'pp-st-rankine-qr': { latex: String.raw`Q_R = m(h_2 - h_3)\quad(\text{condensation at constant } P_2 = P_3)`, fallback: 'Latent heat removed in condenser to return exhaust vapor to liquid' },
      'pp-st-rankine-wp': { latex: String.raw`w_p = \int_3^4 v\,dP \approx v_{f3}(P_4 - P_3)`, fallback: 'Incompressible liquid specific volume stays nearly constant across pump' },
      'pp-st-reheat-qa': { latex: String.raw`Q_A = \underbrace{m(h_1 - h_6)}_{\text{main boiler}} + \underbrace{m(h_3 - h_2)}_{\text{reheater}}`, fallback: 'Total heat added includes both primary boiler and intermediate reheater' },
      'pp-st-reheat-wt': { latex: String.raw`W_t = \underbrace{m(h_1 - h_2)}_{\text{HP stage}} + \underbrace{m(h_3 - h_4)}_{\text{LP stage}}`, fallback: 'Sum of high-pressure and low-pressure turbine expansion stages' },
      'pp-st-regen-m1': { latex: String.raw`m_1 h_2 + (m - m_1)h_5 = m h_6 \implies m_1 = m\frac{h_6 - h_5}{h_2 - h_5}`, fallback: 'Direct-contact enthalpy balance inside the open feedwater heater' },
      'pp-st-regen-wt': { latex: String.raw`W_t = \underbrace{m(h_1 - h_2)}_{\text{before bleed}} + \underbrace{(m - m_1)(h_2 - h_3)}_{\text{after bleed}}`, fallback: 'Subtract bled steam m1 from mass flow expanding to condenser' },
      'pp-st-rhreg-qa': { latex: String.raw`Q_A = m(h_1 - h_9) + (m - m_1)(h_4 - h_3)`, fallback: 'Only remaining flow (m − m1) passes through the reheater' },
      'pp-st-rhreg-wt': { latex: String.raw`W_t = m(h_1 - h_2) + (m - m_1)\big[(h_2 - h_3) + (h_4 - h_5)\big]`, fallback: 'Full flow before bleed, reduced flow (m − m1) across remaining stages' },
      'pp-st-eff': { latex: String.raw`e = \frac{W_{\text{net}}}{Q_A} = 1 - \frac{Q_R}{Q_A}`, fallback: 'Fraction of boiler heat converted into net mechanical work' },
      'pp-st-sr': { latex: String.raw`SR = \frac{3600\text{ kJ/kWh}}{W_{\text{net}}\text{ (kJ/kg)}} = \text{kg/kWh}`, fallback: 'Mass of steam required to produce 1 kilowatt-hour of work' },
      'pp-st-ert': { latex: String.raw`e_{rt} = \frac{h_1 - h_2}{h_1 - h_{f2}}\quad(\text{neglecting } W_p)`, fallback: 'Ideal Rankine cycle efficiency approximating boiler inlet h4 ≈ hf2' },
      'pp-st-etc': { latex: String.raw`e_{tc} = e_{rt} \cdot e_t \cdot e_g = \frac{(h_1 - h_2)e_t e_g}{h_1 - h_{f2}}`, fallback: 'Chains ideal Rankine, turbine stage, and electrical generator efficiencies' },
      'pp-st-eng-vd': { latex: String.raw`V_D = \underbrace{\frac{\pi}{4}D^2 LN}_{\text{head end}} + \underbrace{\frac{\pi}{4}(D^2 - d^2)LN}_{\text{crank end}}`, fallback: 'Double-acting cylinder subtracts piston-rod cross-section on crank side' },
      'pp-st-willan': { latex: String.raw`m_s = m_{sNL} + (\text{slope})(\%\text{load})`, fallback: 'Linear steam consumption law for throttle-governed steam engines' },
      'pp-st-cond-bal': { latex: String.raw`Q_{\text{water gained}} = Q_{\text{steam condensed}} \times HEF`, fallback: 'Cooling water sensible rise absorbs exhaust steam latent heat' },
      'pp-st-vac-eff': { latex: String.raw`e_v = \frac{\text{actual vacuum}}{\text{ideal pure-steam vacuum}}`, fallback: 'Air leakage raises P_total above P_sat, reducing condenser vacuum' },
      'pp-st-fwh-y': { latex: String.raw`y h_A + (1 - y)h_B = h_C \implies y = \frac{h_C - h_B}{h_A - h_B}`, fallback: 'Unit-mass energy balance for an open direct-contact heater' },
      'pp-st-ttd': { latex: String.raw`TTD = T_{\text{steam,sat}} - T_{fw,\text{out}} \ge 0`, fallback: 'Temperature gap between condensing steam and exiting feedwater' },
      'pp-st-dbh': { latex: String.raw`DBH = \frac{m_s(h_s - h_f)}{15.65(2257)} = \frac{m_s(h_s - h_f)}{35,322}`, fallback: 'Divides actual boiler heat output (kJ/h) by 1 Bo.hp standard (35,322 kJ/h)' },
      'pp-st-fe': { latex: String.raw`FE = \frac{\text{actual }\Delta h}{\text{standard } h_{fg}\text{ at }100^\circ\text{C}} = \frac{h_s - h_f}{2257}`, fallback: 'Normalizes steam enthalpy rise against standard 100 °C evaporation' },
      'pp-st-pr': { latex: String.raw`PR = \frac{\text{Developed } DBH}{\text{Rated } RBH}\times 100\%`, fallback: 'Percentage of nominal boiler capacity currently being developed' },
      'pp-st-ese': { latex: String.raw`ESE = \underbrace{\left(\frac{m_s}{m_f}\right)}_{ASE} \times FE`, fallback: 'Equivalent kg of steam evaporated from & at 100 °C per kg fuel' },
      'pp-st-eb': { latex: String.raw`e_b = \frac{\text{steam heat absorbed } m_s(h_s - h_f)}{\text{fuel heat supplied } m_f Q_h}`, fallback: 'Overall thermal efficiency of the steam generator' },
      'pp-st-egrate': { latex: String.raw`e_g = \frac{m_f Q_h - m_c Q_c}{m_f Q_h} = 1 - \frac{m_c Q_c}{m_f Q_h}`, fallback: 'Fraction of fuel heating value not lost as unburned carbon in ash' },
      'pp-st-cr': { latex: String.raw`CR = \frac{m_w}{m_s} = \frac{1}{x}\quad(\text{riser outlet quality } x)`, fallback: 'Reciprocal of riser steam quality prevents tube dry-out' },
      'pp-st-blowdown': { latex: String.raw`\text{Feedwater in } (m_{fw}) = \text{Steam out } (m_s) + \text{Blowdown } (m_{bd})`, fallback: 'Steady drum mass conservation including continuous solids purge' },
      'pp-geo-x2': { latex: String.raw`h_1 = h_2 = h_{f2} + x_2 h_{fg2} \implies x_2 = \frac{h_2 - h_{f2}}{h_{fg2}}`, fallback: 'Constant-enthalpy flashing turns pressurized hot water into wet steam' },
      'pp-geo-ms': { latex: String.raw`m_s = x_2 m_g,\qquad m_{\text{brine}} = (1 - x_2)m_g`, fallback: 'Only the flashed vapor fraction x2 enters the geothermal turbine' },
      'pp-geo-x4': { latex: String.raw`s_3 = s_4 = s_{f4} + x_4 s_{fg4} \implies x_4 = \frac{s_3 - s_{f4}}{s_{fg4}}`, fallback: 'Isentropic turbine expansion determines condenser exhaust quality' },
      'pp-geo-wgen': { latex: String.raw`W_{\text{gen}} = \underbrace{m_s(h_3 - h_4)}_{\text{ideal } W_t}\cdot e_t \cdot e_{\text{gen}}`, fallback: 'Ideal steam power scaled by turbine and generator efficiencies' },
      'pp-geo-eo': { latex: String.raw`e_o = \frac{\text{electrical output } W_{\text{gen}}}{\text{wellhead enthalpy flow } m_g h_1}`, fallback: 'Overall conversion efficiency from total geofluid heat to electricity' },
      'pp-geo-wells': { latex: String.raw`n = \frac{\text{total geofluid needed } m_g}{\text{flow per well } m_d}`, fallback: 'Always round up to whole production wells in plant design' },
      'pp-geo-double': { latex: String.raw`m_{s2} = x_{2'}\underbrace{(m_g - m_{s1})}_{\text{brine from 1st separator}}`, fallback: 'Second lower-pressure flash harvests extra LP steam from hot brine' },
      'pp-geo-binary': { latex: String.raw`Q_{\text{brine lost}} = Q_{\text{working fluid gained}}`, fallback: 'Closed-loop heat exchanger boils low-boiling-point organic fluid' },
      'pp-nuc-emc2': { latex: String.raw`\Delta E = \Delta m \cdot (3\times 10^8\text{ m/s})^2 = 9\times 10^{16}\Delta m`, fallback: 'Tiny mass conversion releases enormous nuclear energy' },
      'pp-nuc-defect': { latex: String.raw`\Delta m = \underbrace{Z m_H + (A - Z)m_n}_{\text{free nucleons}} - \underbrace{M}_{\text{bound atom}}`, fallback: 'Difference between separated nucleon masses and bound nucleus mass' },
      'pp-nuc-ke-rel': { latex: String.raw`KE = E_{\text{total}} - E_{\text{rest}} = \gamma mc^2 - mc^2`, fallback: 'Total relativistic energy minus rest-mass energy mc²' },
      'pp-nuc-lorentz': { latex: String.raw`\gamma = \left(1 - \frac{v^2}{c^2}\right)^{-1/2} \ge 1`, fallback: 'Relativistic scaling factor governing time, mass, and kinetic energy' },
      'pp-nuc-en': { latex: String.raw`E_n = \frac{1}{2}m_n v^2 \quad(\text{valid when } v \ll c)`, fallback: 'Standard Newtonian kinetic energy for slow/thermal neutrons' },
      'pp-nuc-photon': { latex: String.raw`c = \lambda f \implies E_p = hf = \frac{hc}{\lambda}`, fallback: 'Shorter wavelength (higher frequency) gamma rays carry higher energy' },
      'pp-nuc-na': { latex: String.raw`n_a = \frac{6.02\times 10^{23}}{235} = 2.562\times 10^{21}\text{ atoms/g}`, fallback: 'Moles per gram (1 / AW) multiplied by Avogadro\'s number' },
      'pp-nuc-er': { latex: String.raw`E_r = \frac{2.562\times 10^{21}}{2.68\times 10^{15}} \approx 0.956\text{ MW}\cdot\text{day/g}`, fallback: 'Complete fission of 1 g of U-235 yields nearly 1 MW-day of heat' }
    },
    notes: {
      'pp-st-rankine-qa': { intuition: 'Boiler converts compressed liquid from the feedwater pump (state 4) into high-pressure superheated steam (state 1).', trap: 'If pump work is neglected, h4 ≈ h3 = hf3.' },
      'pp-st-rankine-wt': { intuition: 'High-pressure steam expands isentropically through turbine blades to generate shaft power.', trap: 'Multiply by turbine efficiency et to get actual shaft work Wta.' },
      'pp-st-rankine-qr': { intuition: 'Condenser turns wet turbine exhaust back into saturated liquid so the pump can pressurize it with minimal work.', trap: 'State 3 is saturated liquid at condenser pressure (h3 = hf3).' },
      'pp-st-rankine-wp': { intuition: 'Pumping incompressible liquid takes less than 2% of turbine output—why Rankine plants beat gas turbines on BWR.', trap: 'Keep P in kPa and vf3 in m³/kg so v·ΔP comes out directly in kJ/kg.' },
      'pp-st-reheat-qa': { intuition: 'Reheating sends HP exhaust back to the boiler to restore superheat before entering the LP turbine.', trap: 'Never omit the reheater term m(h3 − h2) when computing cycle efficiency.' },
      'pp-st-reheat-wt': { intuition: 'Total shaft output is the sum of HP and LP turbine stages, keeping LP exhaust drier to prevent blade erosion.', trap: 'Apply stage efficiencies separately if HP and LP turbines have different et.' },
      'pp-st-regen-m1': { intuition: 'Bleeding steam m1 into an open feedwater heater preheats boiler feedwater and raises average heat-addition temperature.', trap: 'Ensure h6 is saturated liquid at the extraction (bleed) pressure P2.' },
      'pp-st-regen-wt': { intuition: 'Bled steam m1 does work only in the HP section (1→2) and does not expand through the LP section (2→3).', trap: 'Condenser heat rejection also uses (m − m1), while boiler QA uses full flow m.' },
      'pp-st-rhreg-qa': { intuition: 'Combines reheat and open-heater regeneration for high-efficiency utility steam stations.', trap: 'Verify where extraction occurs: here bleed m1 leaves before reheat (3→4), so reheater flow is (m − m1).' },
      'pp-st-rhreg-wt': { intuition: 'Tracks mass flow m before extraction and (m − m1) across all downstream stages.', trap: 'Pump 1 handles (m − m1) while Pump 2 handles full flow m.' },
      'pp-st-eff': { intuition: 'Standard thermal efficiency for all Rankine, reheat, and regenerative steam cycles.', trap: 'Do not forget to subtract pump work Wp when exact efficiency is requested.' },
      'pp-st-sr': { intuition: 'Lower steam rate means fewer kg of steam are needed per kWh of electricity.', trap: 'W_net must be in kJ/kg (not kW); 1 kWh = 3600 kJ.' },
      'pp-st-ert': { intuition: 'Classic board-exam Rankine efficiency shortcut that omits tiny pump work.', trap: 'Denominator is (h1 − hf2), NOT (h1 − h2).' },
      'pp-st-etc': { intuition: 'Overall thermal efficiency from boiler heat to electrical generator terminals.', trap: 'Multiply ideal drop (h1 − h2) by both turbine eff. et and generator eff. eg.' },
      'pp-st-eng-vd': { intuition: 'Double-acting steam pistons admit steam on both sides of the piston per revolution.', trap: 'Subtract rod diameter squared d² only ONCE (not 2d²) because the rod sits on the crank end only.' },
      'pp-st-willan': { intuition: 'Throttle-governed steam engines exhibit a straight-line plot of steam flow vs. kW load.', trap: 'Enter %load as a decimal (e.g. 75% load -> 0.75).' },
      'pp-st-cond-bal': { intuition: 'Sizes condenser cooling-water flow mw from exhaust steam enthalpy drop.', trap: 'Hot-well depression HWD = T_sat − T_cond measures condensate subcooling.' },
      'pp-st-vac-eff': { intuition: 'Air leaking into sub-atmospheric condensers raises total pressure and hurts turbine work.', trap: 'Use consistent pressure units (all kPa or all mmHg).' },
      'pp-st-fwh-y': { intuition: 'Unit-mass version of the open feedwater heater energy balance (y = m1/m).', trap: 'A = bleed steam in, B = cold feedwater in, C = mixed outlet.' },
      'pp-st-ttd': { intuition: 'Closed heaters keep bleed steam separate from feedwater inside tubes, leaving a small temperature gap TTD.', trap: 'Smaller TTD means a larger, more expensive heat exchanger.' },
      'pp-st-dbh': { intuition: 'One Boiler HP equals evaporating 15.65 kg/h of water from and at 100 °C (35,322 kJ/h).', trap: 'Steam flow ms MUST be in kg/h (multiply kg/s by 3600 first).' },
      'pp-st-fe': { intuition: 'Ratios actual steam enthalpy pickup against standard 100 °C latent heat (2257 kJ/kg).', trap: 'FE is typically slightly greater than 1.0 (around 1.05–1.30).' },
      'pp-st-pr': { intuition: 'Modern boilers routinely run above 100% percent rating.', trap: 'Fire-tube RBH divides heating surface HS (m²) by 1.1; water-tube divides by 0.91.' },
      'pp-st-ese': { intuition: 'Standardizes boiler evaporation per kg of fuel so boilers at different pressures can be compared fairly.', trap: 'ASE = ms/mf is actual evaporation; multiply by FE to get equivalent ESE.' },
      'pp-st-eb': { intuition: 'Fraction of fuel heating value transferred into steam.', trap: 'Keep ms and mf in identical mass-flow units (both kg/s or both kg/h).' },
      'pp-st-egrate': { intuition: 'Measures combustion completeness on solid-fuel grates by penalizing unburned carbon in refuse.', trap: 'Subtract mc·Qc / (mf·Qh) from 1.' },
      'pp-st-cr': { intuition: 'High circulation ratios (CR = 5–20) keep water-tube boiler risers flooded so tubes do not overheat.', trap: 'CR = 1/x uses steam quality x leaving the riser tubes.' },
      'pp-st-blowdown': { intuition: 'Continuous blowdown bleeds mineral-laden drum water to control total dissolved solids (TDS).', trap: 'If steam is dry (x = 1), carryover term (1 − x)ms(ppm) vanishes.' },
      'pp-geo-x2': { intuition: 'Throttling pressurized geothermal liquid at constant enthalpy flashes a fraction x2 into steam.', trap: 'Use h1 = h2 at separator pressure; typical single-flash quality is 15%–25%.' },
      'pp-geo-ms': { intuition: 'Separator routes dry vapor ms to the turbine and liquid brine to reinjection.', trap: 'State 3 entering the turbine is saturated vapor (h3 = hg2, s3 = sg2).' },
      'pp-geo-x4': { intuition: 'Finds ideal turbine exhaust quality at condenser pressure using s3 = s4.', trap: 'Always use entropy s (not enthalpy h) for isentropic expansion.' },
      'pp-geo-wgen': { intuition: 'Electrical output of a single-flash geothermal turbine-generator set.', trap: 'Uses separated steam flow ms (= x2·mg), NOT total well flow mg.' },
      'pp-geo-eo': { intuition: 'Overall geothermal efficiency is typically 10%–20% because most wellhead heat stays in reinjected brine.', trap: 'Denominator uses TOTAL wellhead flow mg·h1, not ms·h3.' },
      'pp-geo-wells': { intuition: 'Determines how many production wells are needed to supply the plant.', trap: 'Always round up to the next whole well if fractional.' },
      'pp-geo-double': { intuition: 'Second lower-pressure flash boosts geothermal output by 15%–25% using hot brine from the first separator.', trap: 'Second flash acts ONLY on remaining brine (mg − ms1), NOT on total mg.' },
      'pp-geo-binary': { intuition: 'Used for moderate-temperature geothermal fields; organic working fluid boils in a closed loop.', trap: 'Keep enthalpies consistent on both brine and working-fluid sides.' },
      'pp-nuc-emc2': { intuition: 'Converts nuclear mass defect Δm directly into released binding/fission energy.', trap: 'Convert Δm from amu to kg (× 1.6605 × 10⁻²⁷) before multiplying by c² = 9 × 10¹⁶.' },
      'pp-nuc-defect': { intuition: 'Bound nucleus is lighter than its separated protons and neutrons by mass defect Δm.', trap: 'Number of neutrons is (A − Z), NOT A.' },
      'pp-nuc-ke-rel': { intuition: 'Required whenever particle speed v exceeds ~0.1c where classical ½mv² underestimates energy.', trap: 'Subtract 1 from γ: (γ − 1)mc², not γmc².' },
      'pp-nuc-lorentz': { intuition: 'Grows rapidly as v approaches c (at v = 0.6c, γ = 1.25; at 0.8c, γ = 1.667).', trap: 'Square the ratio (v/c)² inside the square root.' },
      'pp-nuc-en': { intuition: 'Classical kinetic energy for thermal and slow neutrons in nuclear reactors.', trap: 'Use kg and m/s for Joules (1 eV = 1.602 × 10⁻¹⁹ J).' },
      'pp-nuc-photon': { intuition: 'Links electromagnetic/gamma photon energy to frequency f and wavelength λ.', trap: 'Convert wavelength λ to meters when using h = 6.625 × 10⁻³⁴ J·s and c = 3 × 10⁸ m/s.' },
      'pp-nuc-na': { intuition: 'Counts fissile U-235 nuclei contained in 1 gram of pure U-235.', trap: 'Atomic weight of U-235 is 235 g/mol.' },
      'pp-nuc-er': { intuition: 'Dividing atoms by 2.68 × 10¹⁵ fissions per W-day gives ~0.956 MW-day of thermal energy per gram.', trap: 'PWR isolates radioactive water in a steam generator; BWR sends reactor steam directly to the turbine.' }
    },
    examples: {
      'pp-st-rankine-qa': { prompt: 'Boiler heats 10 kg/s steam from h4 = 208 to h1 = 3200 kJ/kg. Find Q_A.', given: [['m', '10 kg/s'], ['h1 − h4', '2992 kJ/kg']], steps: [String.raw`Q_A = 10(3200 - 208) = 29,920\text{ kW}`], results: [{ label: 'Q_A', text: '29.92 MW' }] },
      'pp-st-rankine-wt': { prompt: 'Turbine expands 10 kg/s steam from h1 = 3200 to h2 = 2300 kJ/kg. Find W_t.', given: [['m', '10 kg/s'], ['h1 − h2', '900 kJ/kg']], steps: [String.raw`W_t = 10(3200 - 2300) = 9,000\text{ kW}`], results: [{ label: 'W_t', text: '9.0 MW' }] },
      'pp-st-rankine-qr': { prompt: 'Condenser cools 10 kg/s exhaust from h2 = 2300 to h3 = 200 kJ/kg. Find Q_R.', given: [['m', '10 kg/s'], ['h2 − h3', '2100 kJ/kg']], steps: [String.raw`Q_R = 10(2300 - 200) = 21,000\text{ kW}`], results: [{ label: 'Q_R', text: '21.0 MW' }] },
      'pp-st-rankine-wp': { prompt: 'Pump lifts 10 kg/s water (vf3 = 0.001 m³/kg) from 10 kPa to 8010 kPa. Find W_p.', given: [['m vf3', '0.01'], ['ΔP', '8000 kPa']], steps: [String.raw`W_p = 10(0.001)(8010 - 10) = 80\text{ kW}`], results: [{ label: 'W_p', text: '80 kW' }] },
      'pp-st-reheat-qa': { prompt: 'Reheat cycle (1 kg/s) has h1 − h6 = 3100 and h3 − h2 = 550 kJ/kg. Find Q_A.', given: [['Boiler', '3100'], ['Reheat', '550']], steps: [String.raw`Q_A = 3100 + 550 = 3,650\text{ kJ/kg}`], results: [{ label: 'Q_A', text: '3,650 kJ/kg' }] },
      'pp-st-reheat-wt': { prompt: 'Reheat cycle has h1 = 3400, h2 = 2900, h3 = 3450, h4 = 2450 kJ/kg. Find w_t.', given: [['HP drop', '500'], ['LP drop', '1000']], steps: [String.raw`w_t = (3400 - 2900) + (3450 - 2450) = 1,500\text{ kJ/kg}`], results: [{ label: 'w_t', text: '1,500 kJ/kg' }] },
      'pp-st-regen-m1': { prompt: 'OFWH receives bleed h2 = 2800 and condensate h5 = 200, exiting at h6 = 650 (m = 10 kg/s). Find m1.', given: [['h6 − h5', '450'], ['h2 − h5', '2600']], steps: [String.raw`m_1 = \frac{10(650 - 200)}{2800 - 200} = 1.73\text{ kg/s}`], results: [{ label: 'Bleed m1', text: '1.73 kg/s' }] },
      'pp-st-regen-wt': { prompt: 'With m = 10 kg/s, m1 = 2 kg/s, h1 − h2 = 400 and h2 − h3 = 700 kJ/kg. Find W_t.', given: [['m', '10'], ['m − m1', '8']], steps: [String.raw`W_t = 10(400) + 8(700) = 9,600\text{ kW}`], results: [{ label: 'W_t', text: '9.6 MW' }] },
      'pp-st-rhreg-qa': { prompt: 'With m = 10, m1 = 2 kg/s, h1 − h9 = 2800 and h4 − h3 = 500 kJ/kg. Find Q_A.', given: [['m', '10'], ['m − m1', '8']], steps: [String.raw`Q_A = 10(2800) + 8(500) = 32,000\text{ kW}`], results: [{ label: 'Q_A', text: '32.0 MW' }] },
      'pp-st-rhreg-wt': { prompt: 'With 20% bleed (m1/m = 0.20), h1 − h2 = 400, h2 − h3 = 200, h4 − h5 = 900. Find w_t.', given: [['1 − m1/m', '0.80']], steps: [String.raw`w_t = 400 + 0.80(200 + 900) = 1,280\text{ kJ/kg}`], results: [{ label: 'w_t', text: '1,280 kJ/kg' }] },
      'pp-st-eff': { prompt: 'Steam cycle has W_t = 900, W_p = 8, Q_A = 2992 kJ/kg. Find thermal efficiency e.', given: [['W_net', '892 kJ/kg'], ['Q_A', '2992']], steps: [String.raw`e = \frac{900 - 8}{2992} = 29.81\%`], results: [{ label: 'Efficiency e', text: '29.81%' }] },
      'pp-st-sr': { prompt: 'Steam cycle produces W_net = 900 kJ/kg. Find steam rate SR.', given: [['W_net', '900 kJ/kg']], steps: [String.raw`SR = \frac{3600}{900} = 4.0\text{ kg/kWh}`], results: [{ label: 'SR', text: '4.0 kg/kWh' }] },
      'pp-st-ert': { prompt: 'Steam expands ideally from h1 = 3200 to h2 = 2300 kJ/kg with hf2 = 200 kJ/kg. Find e_rt.', given: [['h1 − h2', '900'], ['h1 − hf2', '3000']], steps: [String.raw`e_{rt} = \frac{3200 - 2300}{3200 - 200} = 30.0\%`], results: [{ label: 'e_rt', text: '30.0%' }] },
      'pp-st-etc': { prompt: 'Same steam (e_rt = 30%) drives turbine (et = 85%) and generator (eg = 96%). Find e_tc.', given: [['e_rt', '0.30'], ['et, eg', '0.85, 0.96']], steps: [String.raw`e_{tc} = 0.30(0.85)(0.96) = 24.48\%`], results: [{ label: 'e_tc', text: '24.48%' }] },
      'pp-st-eng-vd': { prompt: 'Double-acting steam engine has D = 0.3 m, d = 0.05 m, L = 0.4 m at 5 rev/s. Find V_D.', given: [['2D² − d²', '0.1775'], ['LN', '2.0']], steps: [String.raw`V_D = \frac{\pi}{4}(0.4)(5)(0.1775) = 0.279\text{ m}^3/\text{s}`], results: [{ label: 'V_D', text: '0.279 m³/s' }] },
      'pp-st-willan': { prompt: 'Engine uses 200 kg/h at no load and 2200 kg/h at full load. Find m_s at 60% load.', given: [['m_sNL', '200'], ['m_sFL', '2200'], ['%load', '0.60']], steps: [String.raw`m_s = (2200 - 200)(0.60) + 200 = 1,400\text{ kg/h}`], results: [{ label: 'm_s', text: '1,400 kg/h' }] },
      'pp-st-cond-bal': { prompt: 'Condense 10 kg/s steam (Δh = 2093.5 kJ/kg, HEF = 1) with cooling water Δt = 10 °C. Find m_w.', given: [['m_s Δh', '20,935 kW'], ['Cpw Δt', '41.87']], steps: [String.raw`m_w = \frac{10(2093.5)}{4.187(10)} = 500\text{ kg/s}`], results: [{ label: 'Water m_w', text: '500 kg/s' }] },
      'pp-st-vac-eff': { prompt: 'P_atm = 101.3 kPa, P_total = 12 kPa, P_sat = 9 kPa. Find condenser vacuum eff. e_v.', given: [['Actual vac', '89.3'], ['Ideal vac', '92.3']], steps: [String.raw`e_v = \frac{101.3 - 12}{101.3 - 9} = 96.75\%`], results: [{ label: 'e_v', text: '96.75%' }] },
      'pp-st-fwh-y': { prompt: 'Open heater mixes steam hA = 2800 with feedwater hB = 200 to exit at hC = 650 kJ/kg. Find y.', given: [['hC − hB', '450'], ['hA − hB', '2600']], steps: [String.raw`y = \frac{650 - 200}{2800 - 200} = 0.1731 = 17.31\%`], results: [{ label: 'Bleed y', text: '17.31%' }] },
      'pp-st-ttd': { prompt: 'Closed heater steam condenses at 180 °C and feedwater leaves at 174 °C. Find TTD.', given: [['T_sat', '180 °C'], ['T_fw,out', '174 °C']], steps: [String.raw`TTD = 180 - 174 = 6^\circ\text{C}`], results: [{ label: 'TTD', text: '6 °C' }] },
      'pp-st-dbh': { prompt: 'Boiler produces 5000 kg/h steam with hs − hf = 2700 kJ/kg. Find DBH.', given: [['m_s', '5000 kg/h'], ['Δh', '2700 kJ/kg']], steps: [String.raw`DBH = \frac{5000(2700)}{35,322} = 382.2\text{ Bo.hp}`], results: [{ label: 'DBH', text: '382.2 Bo.hp' }] },
      'pp-st-fe': { prompt: 'Boiler raises feedwater enthalpy by hs − hf = 2700 kJ/kg. Find Factor of Evaporation.', given: [['hs − hf', '2700 kJ/kg']], steps: [String.raw`FE = \frac{2700}{2257} = 1.196`], results: [{ label: 'FE', text: '1.196' }] },
      'pp-st-pr': { prompt: 'Boiler develops 382.2 Bo.hp on a 250 Bo.hp rated unit. Find Percent Rating PR.', given: [['DBH', '382.2'], ['RBH', '250']], steps: [String.raw`PR = \frac{382.2}{250}\times 100\% = 152.9\%`], results: [{ label: 'PR', text: '152.9%' }] },
      'pp-st-ese': { prompt: 'Boiler evaporates 12 kg steam per kg fuel (ASE = 12) with FE = 1.15. Find ESE.', given: [['ASE', '12'], ['FE', '1.15']], steps: [String.raw`ESE = 12(1.15) = 13.8\text{ kg/kg fuel}`], results: [{ label: 'ESE', text: '13.8 kg/kg' }] },
      'pp-st-eb': { prompt: 'Boiler makes 10 kg/s steam (Δh = 2600) burning 0.75 kg/s fuel (Qh = 42,000). Find e_b.', given: [['m_s Δh', '26,000'], ['m_f Qh', '31,500']], steps: [String.raw`e_b = \frac{26,000}{31,500} = 82.54\%`], results: [{ label: 'e_b', text: '82.54%' }] },
      'pp-st-egrate': { prompt: 'Refuse carries 1200 kJ/kg fuel of unburned carbon out of Qh = 30,000 kJ/kg. Find grate eff.', given: [['mc Qc / mf', '1200'], ['Qh', '30,000']], steps: [String.raw`e_g = 1 - \frac{1200}{30,000} = 96.0\%`], results: [{ label: 'Grate eff. e_g', text: '96.0%' }] },
      'pp-st-cr': { prompt: 'Water-tube risers leave at steam quality x = 0.125 (12.5%). Find circulation ratio CR.', given: [['x', '0.125']], steps: [String.raw`CR = \frac{1}{0.125} = 8`], results: [{ label: 'CR', text: '8' }] },
      'pp-st-blowdown': { prompt: 'Boiler produces 18 kg/s steam with 2 kg/s continuous blowdown. Find feedwater m_fw.', given: [['m_s', '18 kg/s'], ['m_bd', '2 kg/s']], steps: [String.raw`m_{fw} = 18 + 2 = 20\text{ kg/s}`], results: [{ label: 'm_fw', text: '20 kg/s' }] },
      'pp-geo-x2': { prompt: 'Brine at h1 = h2 = 1000 kJ/kg flashes to hf2 = 600, hfg2 = 2000 kJ/kg. Find x2.', given: [['h2 − hf2', '400'], ['hfg2', '2000']], steps: [String.raw`x_2 = \frac{1000 - 600}{2000} = 0.20 = 20\%`], results: [{ label: 'Quality x2', text: '20%' }] },
      'pp-geo-ms': { prompt: 'Well delivers mg = 50 kg/s geofluid with flash quality x2 = 0.20. Find turbine steam ms.', given: [['x2', '0.20'], ['mg', '50 kg/s']], steps: [String.raw`m_s = 0.20(50) = 10\text{ kg/s}`], results: [{ label: 'Steam m_s', text: '10 kg/s' }] },
      'pp-geo-x4': { prompt: 'Steam enters turbine at s3 = 6.6 kJ/kg·K; condenser has sf4 = 0.6, sfg4 = 7.5. Find x4.', given: [['s3 − sf4', '6.0'], ['sfg4', '7.5']], steps: [String.raw`x_4 = \frac{6.6 - 0.6}{7.5} = 0.80 = 80\%`], results: [{ label: 'Exhaust x4', text: '80%' }] },
      'pp-geo-wgen': { prompt: 'Steam (10 kg/s) expands across Δh = 600 kJ/kg with et = 80%, egen = 95%. Find W_gen.', given: [['ms Δh', '6000 kW'], ['et, egen', '0.80, 0.95']], steps: [String.raw`W_{\text{gen}} = 10(600)(0.80)(0.95) = 4,560\text{ kW} = 4.56\text{ MW}`], results: [{ label: 'W_gen', text: '4.56 MW' }] },
      'pp-geo-eo': { prompt: 'Plant outputs W_gen = 4560 kW from mg = 50 kg/s brine at h1 = 1000 kJ/kg. Find e_o.', given: [['W_gen', '4560 kW'], ['mg h1', '50,000 kW']], steps: [String.raw`e_o = \frac{4560}{50(1000)} = 9.12\%`], results: [{ label: 'Overall e_o', text: '9.12%' }] },
      'pp-geo-wells': { prompt: 'Plant requires mg = 240 kg/s geofluid and each well yields md = 40 kg/s. Find well count n.', given: [['mg', '240'], ['md', '40']], steps: [String.raw`n = \frac{240}{40} = 6\text{ wells}`], results: [{ label: 'Wells n', text: '6 wells' }] },
      'pp-geo-double': { prompt: 'Double-flash plant has mg = 50, first flash ms1 = 10 kg/s, second flash x2\' = 0.10. Find ms2.', given: [['mg − ms1', '40 kg/s'], ["x2'", '0.10']], steps: [String.raw`m_{s2} = 0.10(50 - 10) = 4.0\text{ kg/s}`], results: [{ label: 'LP steam ms2', text: '4.0 kg/s' }] },
      'pp-geo-binary': { prompt: 'Brine (40 kg/s) drops Δh = 200 kJ/kg to heat organic fluid (Δh_wf = 400 kJ/kg). Find m_wf.', given: [['mg Δh', '8000 kW'], ['Δh_wf', '400']], steps: [String.raw`m_{wf} = \frac{40(200)}{400} = 20\text{ kg/s}`], results: [{ label: 'm_wf', text: '20 kg/s' }] },
      'pp-nuc-emc2': { prompt: 'Nuclear reaction converts Δm = 0.001 kg into energy. Find ΔE in Joules.', given: [['Δm', '0.001 kg'], ['c', '3 × 10⁸ m/s']], steps: [String.raw`\Delta E = (0.001)(3 \times 10^8)^2 = 9.0 \times 10^{13}\text{ J}`], results: [{ label: 'Energy ΔE', text: '9.0 × 10¹³ J' }] },
      'pp-nuc-defect': { prompt: 'He-4 (Z = 2, A = 4) has M = 4.0026 amu (mH = 1.0078, mn = 1.0087). Find Δm.', given: [['2mH + 2mn', '4.0330 amu'], ['M', '4.0026 amu']], steps: [String.raw`\Delta m = 2(1.0078) + 2(1.0087) - 4.0026 = 0.0304\text{ amu}`], results: [{ label: 'Defect Δm', text: '0.0304 amu' }] },
      'pp-nuc-ke-rel': { prompt: 'Particle with rest energy mc² = 0.511 MeV moves at γ = 1.25. Find relativistic KE.', given: [['mc²', '0.511 MeV'], ['γ − 1', '0.25']], steps: [String.raw`KE = 0.511(1.25 - 1) = 0.128\text{ MeV}`], results: [{ label: 'KE', text: '0.128 MeV' }] },
      'pp-nuc-lorentz': { prompt: 'Find Lorentz factor γ for a particle moving at v = 0.6c.', given: [['v/c', '0.6']], steps: [String.raw`\gamma = \frac{1}{\sqrt{1 - 0.6^2}} = \frac{1}{0.8} = 1.25`], results: [{ label: 'Lorentz γ', text: '1.25' }] },
      'pp-nuc-en': { prompt: 'Thermal neutron (mn = 1.675 × 10⁻²⁷ kg) moves at v = 2200 m/s. Find E_n.', given: [['mn', '1.675×10⁻²⁷'], ['v', '2200 m/s']], steps: [String.raw`E_n = \frac{1}{2}(1.675 \times 10^{-27})(2200)^2 = 4.05 \times 10^{-21}\text{ J}`], results: [{ label: 'E_n', text: '4.05 × 10⁻²¹ J' }] },
      'pp-nuc-photon': { prompt: 'Find energy of a photon with frequency f = 10²⁰ Hz (h = 6.625 × 10⁻³⁴ J·s).', given: [['h', '6.625×10⁻³⁴'], ['f', '10²⁰ Hz']], steps: [String.raw`E_p = (6.625 \times 10^{-34})(10^{20}) = 6.625 \times 10^{-14}\text{ J}`], results: [{ label: 'E_p', text: '6.625 × 10⁻¹⁴ J' }] },
      'pp-nuc-na': { prompt: 'Find number of U-235 atoms in 1 gram (NA = 6.02 × 10²³, AW = 235).', given: [['NA', '6.02×10²³'], ['AW', '235']], steps: [String.raw`n_a = \frac{6.02 \times 10^{23}}{235} = 2.562 \times 10^{21}\text{ atoms/g}`], results: [{ label: 'Atoms n_a', text: '2.562 × 10²¹ /g' }] },
      'pp-nuc-er': { prompt: 'Complete fission of 1 g U-235 (2.562 × 10²¹ atoms). Find thermal energy E_r in MW-days.', given: [['n_a', '2.562×10²¹']], steps: [String.raw`E_r = \frac{2.562 \times 10^{21}}{2.68 \times 10^{15}} = 9.56 \times 10^5\text{ W}\cdot\text{day} = 0.956\text{ MW}\cdot\text{day}`], results: [{ label: 'Energy E_r', text: '0.956 MW-day/g' }] }
    },
    drills: {
      'pp-st-rankine-qa': { prompt: String.raw`\text{Simple Rankine boiler heat:}\quad Q_A = m(\boxed{?})`, answer: String.raw`h_1 - h_4`, distractors: [String.raw`h_1 - h_2`, String.raw`h_2 - h_3`, String.raw`h_4 - h_3`] },
      'pp-st-rankine-wt': { prompt: String.raw`\text{Simple Rankine turbine work:}\quad W_t = m(\boxed{?})`, answer: String.raw`h_1 - h_2`, distractors: [String.raw`h_1 - h_4`, String.raw`h_2 - h_3`, String.raw`h_4 - h_3`] },
      'pp-st-rankine-qr': { prompt: String.raw`\text{Simple Rankine condenser heat:}\quad Q_R = m(\boxed{?})`, answer: String.raw`h_2 - h_3`, distractors: [String.raw`h_1 - h_4`, String.raw`h_1 - h_2`, String.raw`h_4 - h_3`] },
      'pp-st-rankine-wp': { prompt: String.raw`W_p \approx m v_{f3}(\boxed{?})`, answer: String.raw`P_4 - P_3`, distractors: [String.raw`P_3 - P_4`, String.raw`T_4 - T_3`, String.raw`h_1 - h_2`] },
      'pp-st-reheat-qa': { prompt: String.raw`Q_A = m(h_1 - h_6) + \boxed{?}`, answer: String.raw`m(h_3 - h_2)`, distractors: [String.raw`m(h_4 - h_5)`, String.raw`m(h_1 - h_2)`, String.raw`m(h_6 - h_5)`] },
      'pp-st-reheat-wt': { prompt: String.raw`W_t = m(h_1 - h_2) + \boxed{?}`, answer: String.raw`m(h_3 - h_4)`, distractors: [String.raw`m(h_3 - h_2)`, String.raw`m(h_4 - h_5)`, String.raw`m(h_1 - h_6)`] },
      'pp-st-regen-m1': { prompt: String.raw`m_1 = m\frac{h_6 - h_5}{\boxed{?}}`, answer: String.raw`h_2 - h_5`, distractors: [String.raw`h_1 - h_7`, String.raw`h_2 - h_6`, String.raw`h_3 - h_4`] },
      'pp-st-regen-wt': { prompt: String.raw`W_t = m(h_1 - h_2) + (\boxed{?})(h_2 - h_3)`, answer: String.raw`m - m_1`, distractors: [String.raw`m`, String.raw`m_1`, String.raw`m + m_1`] },
      'pp-st-rhreg-qa': { prompt: String.raw`Q_A = m(h_1 - h_9) + (\boxed{?})(h_4 - h_3)`, answer: String.raw`m - m_1`, distractors: [String.raw`m`, String.raw`m_1`, String.raw`m + m_1`] },
      'pp-st-rhreg-wt': { prompt: String.raw`W_t = m(h_1 - h_2) + (m - m_1)(\boxed{?})`, answer: String.raw`h_2 - h_3 + h_4 - h_5`, distractors: [String.raw`h_1 - h_9`, String.raw`h_5 - h_6`, String.raw`h_4 - h_3`] },
      'pp-st-eff': { prompt: String.raw`e = \frac{W_t - \boxed{?}}{Q_A}`, answer: String.raw`W_p`, distractors: [String.raw`Q_R`, String.raw`W_c`, String.raw`0`] },
      'pp-st-sr': { prompt: String.raw`SR = \frac{\boxed{?}}{W_{\text{net}}}`, answer: String.raw`3600`, distractors: [String.raw`2257`, String.raw`35,322`, String.raw`1000`] },
      'pp-st-ert': { prompt: String.raw`e_{rt} = \frac{h_1 - h_2}{\boxed{?}}`, answer: String.raw`h_1 - h_{f2}`, distractors: [String.raw`h_1 - h_2`, String.raw`h_2 - h_{f2}`, String.raw`h_1`] },
      'pp-st-etc': { prompt: String.raw`e_{tc} = \frac{(h_1 - h_2)\,\boxed{?}}{h_1 - h_{f2}}`, answer: String.raw`e_t e_g`, distractors: [String.raw`e_t / e_g`, String.raw`e_p`, String.raw`1`] },
      'pp-st-eng-vd': { prompt: String.raw`V_D = \frac{\pi}{4}LN(\boxed{?})`, answer: String.raw`2D^2 - d^2`, distractors: [String.raw`2D^2 + d^2`, String.raw`D^2 - d^2`, String.raw`2(D - d)^2`] },
      'pp-st-willan': { prompt: String.raw`m_s = (m_{sFL} - m_{sNL})(\%\text{load}) + \boxed{?}`, answer: String.raw`m_{sNL}`, distractors: [String.raw`m_{sFL}`, String.raw`0`, String.raw`SR`] },
      'pp-st-cond-bal': { prompt: String.raw`m_w C_{pw}(t_2 - t_1) = m_s(\boxed{?})(HEF)`, answer: String.raw`h_2 - h_{f2}`, distractors: [String.raw`h_1 - h_2`, String.raw`h_1 - h_{f2}`, String.raw`h_{f2}`] },
      'pp-st-vac-eff': { prompt: String.raw`e_v = \frac{P_{\text{atm}} - P_{\text{total}}}{\boxed{?}}`, answer: String.raw`P_{\text{atm}} - P_{\text{sat}}`, distractors: [String.raw`P_{\text{atm}}`, String.raw`P_{\text{total}} - P_{\text{sat}}`, String.raw`P_{\text{sat}}`] },
      'pp-st-fwh-y': { prompt: String.raw`y = \frac{h_C - h_B}{\boxed{?}}`, answer: String.raw`h_A - h_B`, distractors: [String.raw`h_A - h_C`, String.raw`h_B - h_C`, String.raw`h_A`] },
      'pp-st-ttd': { prompt: String.raw`TTD = T_{\text{steam,sat}} - \boxed{?}`, answer: String.raw`T_{fw,\text{out}}`, distractors: [String.raw`T_{fw,\text{in}}`, String.raw`T_{\text{cond}}`, String.raw`T_1`] },
      'pp-st-dbh': { prompt: String.raw`DBH = \frac{m_s(h_s - h_f)}{\boxed{?}}`, answer: String.raw`35,322`, distractors: [String.raw`2257`, String.raw`3600`, String.raw`15.65`] },
      'pp-st-fe': { prompt: String.raw`FE = \frac{h_s - h_f}{\boxed{?}}`, answer: String.raw`2257`, distractors: [String.raw`35,322`, String.raw`3600`, String.raw`4.187`] },
      'pp-st-pr': { prompt: String.raw`PR = \frac{DBH}{\boxed{?}}\times 100\%`, answer: String.raw`RBH`, distractors: [String.raw`FE`, String.raw`HS`, String.raw`EE`] },
      'pp-st-ese': { prompt: String.raw`ESE = \left(\frac{m_s}{m_f}\right)\boxed{?}`, answer: String.raw`FE`, distractors: [String.raw`PR`, String.raw`CR`, String.raw`e_b`] },
      'pp-st-eb': { prompt: String.raw`e_b = \frac{m_s(h_s - h_f)}{\boxed{?}}`, answer: String.raw`m_f Q_h`, distractors: [String.raw`m_s h_s`, String.raw`35,322`, String.raw`W_t`] },
      'pp-st-egrate': { prompt: String.raw`e_g = 1 - \frac{\boxed{?}}{m_f Q_h}`, answer: String.raw`m_c Q_c`, distractors: [String.raw`Q_{\text{aux}}`, String.raw`m_s h_f`, String.raw`m_{bd}`] },
      'pp-st-cr': { prompt: String.raw`CR = \frac{m_w}{m_s} = \boxed{?}`, answer: String.raw`\frac{1}{x}`, distractors: [String.raw`x`, String.raw`1 - x`, String.raw`x^2`] },
      'pp-st-blowdown': { prompt: String.raw`m_{fw} = m_s + \boxed{?}`, answer: String.raw`m_{bd}`, distractors: [String.raw`m_f`, String.raw`m_w`, String.raw`m_c`] },
      'pp-geo-x2': { prompt: String.raw`x_2 = \frac{h_2 - h_{f2}}{\boxed{?}}`, answer: String.raw`h_{fg2}`, distractors: [String.raw`h_{g2}`, String.raw`h_1`, String.raw`s_{fg2}`] },
      'pp-geo-ms': { prompt: String.raw`m_s = \boxed{?}\,m_g`, answer: String.raw`x_2`, distractors: [String.raw`1 - x_2`, String.raw`x_4`, String.raw`e_t`] },
      'pp-geo-x4': { prompt: String.raw`x_4 = \frac{s_3 - s_{f4}}{\boxed{?}}`, answer: String.raw`s_{fg4}`, distractors: [String.raw`h_{fg4}`, String.raw`s_{g4}`, String.raw`s_3`] },
      'pp-geo-wgen': { prompt: String.raw`W_{\text{gen}} = m_s(h_3 - h_4)\,\boxed{?}`, answer: String.raw`e_t e_{\text{gen}}`, distractors: [String.raw`e_o`, String.raw`x_2`, String.raw`C_{pw}`] },
      'pp-geo-eo': { prompt: String.raw`e_o = \frac{W_{\text{gen}}}{\boxed{?}}`, answer: String.raw`m_g h_1`, distractors: [String.raw`m_s h_3`, String.raw`m_s(h_3 - h_4)`, String.raw`Q_R`] },
      'pp-geo-wells': { prompt: String.raw`n = \frac{m_g}{\boxed{?}}`, answer: String.raw`m_d`, distractors: [String.raw`m_s`, String.raw`m_w`, String.raw`x_2`] },
      'pp-geo-double': { prompt: String.raw`m_{s2} = x_{2'}(\boxed{?})`, answer: String.raw`m_g - m_{s1}`, distractors: [String.raw`m_g`, String.raw`m_{s1}`, String.raw`m_g + m_{s1}`] },
      'pp-geo-binary': { prompt: String.raw`m_g(h_{\text{in}} - h_{\text{out}}) = \boxed{?}(h_{wf,\text{out}} - h_{wf,\text{in}})`, answer: String.raw`m_{wf}`, distractors: [String.raw`m_s`, String.raw`m_w`, String.raw`x_2`] },
      'pp-nuc-emc2': { prompt: String.raw`\Delta E = \Delta m\,\boxed{?}`, answer: String.raw`c^2`, distractors: [String.raw`c`, String.raw`\gamma`, String.raw`hf`] },
      'pp-nuc-defect': { prompt: String.raw`\Delta m = Z m_H + (\boxed{?})m_n - M`, answer: String.raw`A - Z`, distractors: [String.raw`A + Z`, String.raw`Z - A`, String.raw`A`] },
      'pp-nuc-ke-rel': { prompt: String.raw`KE = mc^2(\boxed{?})`, answer: String.raw`\gamma - 1`, distractors: [String.raw`\gamma`, String.raw`\gamma + 1`, String.raw`1 - \gamma`] },
      'pp-nuc-lorentz': { prompt: String.raw`\gamma = \frac{1}{\sqrt{1 - \boxed{?}}}`, answer: String.raw`(v/c)^2`, distractors: [String.raw`v/c`, String.raw`(c/v)^2`, String.raw`v^2`] },
      'pp-nuc-en': { prompt: String.raw`E_n = \boxed{?}\,m_n v^2`, answer: String.raw`\frac{1}{2}`, distractors: [String.raw`1`, String.raw`2`, String.raw`\gamma - 1`] },
      'pp-nuc-photon': { prompt: String.raw`E_p = \frac{hc}{\boxed{?}} = hf`, answer: String.raw`\lambda`, distractors: [String.raw`f`, String.raw`v`, String.raw`\gamma`] },
      'pp-nuc-na': { prompt: String.raw`n_a = 1\text{ g}\left(\frac{\boxed{?}}{\text{Atomic weight}}\right)`, answer: String.raw`N_A`, distractors: [String.raw`c^2`, String.raw`h`, String.raw`Z`] },
      'pp-nuc-er': { prompt: String.raw`E_r = \frac{n_a}{\boxed{?}}`, answer: String.raw`2.68 \times 10^{15}`, distractors: [String.raw`6.02 \times 10^{23}`, String.raw`3 \times 10^8`, String.raw`6.625 \times 10^{-34}`] }
    },
    diagrams: {
      'pp-st-rankine-qa': (p, h) => {
        const sx = s => 110 + s * 390, sy = t => 330 - t * 245;
        return h.wrap(
          h.axes(110, 330, 80, 520, 48, 355, 's', 'T') +
          h.curve(u => [u, 0.86 - 3.3 * (u - 0.48) * (u - 0.48)], 0.06, 0.90, 60, sx, sy, p.grid, 1.8) +
          `<polyline points="${sx(0.14)},${sy(0.24)} ${sx(0.14)},${sy(0.30)} ${sx(0.26)},${sy(0.68)} ${sx(0.70)},${sy(0.68)} ${sx(0.84)},${sy(0.92)} ${sx(0.84)},${sy(0.24)} ${sx(0.14)},${sy(0.24)}" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.8" stroke-linejoin="round"/>` +
          h.mono(sx(0.84) + 10, sy(0.92), '1', p.accent, 13, 'start') +
          h.mono(sx(0.84) + 10, sy(0.24) + 4, '2', p.accent, 13, 'start') +
          h.mono(sx(0.14) - 10, sy(0.24) + 6, '3', p.stroke, 13, 'end') +
          h.mono(sx(0.14) - 10, sy(0.32), '4', p.stroke, 13, 'end') +
          h.mono(sx(0.48), sy(0.56), 'Q_A (boiler)', p.accent, 12.5) +
          h.mono(sx(0.48), sy(0.16), 'Q_R (condenser)', p.sage, 12.5) +
          h.pill(285, 76, 'Simple Rankine Cycle (T-s)', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      'pp-st-reheat-qa': (p, h) => {
        const sx = s => 110 + s * 390, sy = t => 330 - t * 245;
        return h.wrap(
          h.axes(110, 330, 80, 520, 48, 355, 's', 'T') +
          h.curve(u => [u, 0.86 - 3.3 * (u - 0.48) * (u - 0.48)], 0.06, 0.90, 60, sx, sy, p.grid, 1.8) +
          `<polyline points="${sx(0.14)},${sy(0.22)} ${sx(0.14)},${sy(0.29)} ${sx(0.26)},${sy(0.68)} ${sx(0.68)},${sy(0.68)} ${sx(0.76)},${sy(0.92)} ${sx(0.76)},${sy(0.58)} ${sx(0.90)},${sy(0.90)} ${sx(0.90)},${sy(0.22)} ${sx(0.14)},${sy(0.22)}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6" stroke-linejoin="round"/>` +
          h.mono(sx(0.76), sy(0.92) - 10, '1', p.stroke, 12.5) +
          h.mono(sx(0.72), sy(0.54), '2', p.accent, 12.5) +
          h.mono(sx(0.90), sy(0.90) - 10, '3', p.accent, 12.5) +
          h.mono(sx(0.90) + 10, sy(0.22), '4', p.stroke, 12.5, 'start') +
          h.pill(285, 72, 'Reheat (2→3) raises LP steam quality x₄', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      'pp-st-regen-m1': (p, h) => h.wrap(
        h.txt(300, 40, 'Regenerative Rankine with Open Feedwater Heater (OFWH)', p.stroke, 13.5) +
        h.box(46, 108, 108, 148, 'Boiler', { sub: 'm (7→1)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.arrow(158, 132, 224, 132, 'a', 2.4) +
        h.box(228, 102, 136, 62, 'Turbine', { sub: 'Bleed m₁ at 2', border: p.sage, color: p.sage }) +
        h.arrow(368, 132, 434, 132, 'k', 2.2) +
        h.box(438, 102, 114, 62, 'Condenser', { sub: 'm − m₁' }) +
        h.arrow(296, 168, 296, 214, 'a', 2.4) + h.mono(310, 196, 'm₁', p.accent, 12.5, 'start') +
        h.box(228, 218, 136, 60, 'OFWH (6)', { sub: 'm₁ + (m−m₁)', border: p.ochre, color: p.ochre, fill: p.ochreSoft }) +
        h.arrow(438, 248, 368, 248, 'k', 2.2) + h.mono(403, 236, 'Pump 1', p.muted, 11.5) +
        h.arrow(224, 248, 158, 248, 's', 2.4) + h.mono(191, 236, 'Pump 2', p.sage, 11.5) +
        h.pill(300, 326, 'm₁ = m(h₆ − h₅) / (h₂ − h₅)', { fill: p.surface, border: p.stroke })
      ),
      'pp-st-rhreg-qa': (p, h) => h.wrap(
        h.txt(300, 42, 'Reheat-Regenerative Steam Flow Split', p.stroke, 15) +
        h.box(48, 118, 115, 76, 'HP Turb', { sub: 'm (1→2)', border: p.accent, color: p.accent }) +
        h.arrow(168, 156, 215, 156, 'a', 2.4) +
        h.box(220, 96, 135, 58, 'Reheater', { sub: '(m−m₁) 3→4', border: p.ochre, color: p.ochre }) +
        h.arrow(360, 125, 405, 125, 's', 2.4) +
        h.box(410, 96, 138, 58, 'LP Turb', { sub: '(m−m₁) 4→5', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(192, 156, 192, 234, 'a', 2.2) + h.arrow(192, 234, 216, 234, 'a', 2.2) +
        h.box(220, 206, 170, 58, 'OFWH (8)', { sub: 'Bleed m₁ mixes w/ 7', border: p.stroke, fill: p.well }) +
        h.pill(300, 320, 'Q_A = m(h₁−h₉) + (m−m₁)(h₄−h₃)', { fill: p.surface, border: p.stroke })
      ),
      'pp-st-eff': (p, h) => h.wrap(
        h.txt(300, 46, 'Steam Turbine Work & Efficiency Chain', p.stroke, 15) +
        h.box(55, 122, 155, 84, 'Ideal Drop', { sub: 'm_s(h₁ − h₂)', border: p.stroke }) +
        h.arrow(215, 164, 248, 164, 'a', 2.4) + h.mono(231, 148, '× e_t', p.accent, 12) +
        h.box(252, 122, 132, 84, 'Shaft P_t', { sub: 'e_tb = e_rt·e_t', border: p.accent, color: p.accent }) +
        h.arrow(388, 164, 420, 164, 's', 2.4) + h.mono(404, 148, '× e_g', p.sage, 12) +
        h.box(424, 122, 124, 84, 'Gen. P_gen', { sub: 'e_tc = e_tb·e_g', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 278, 'e_rt = (h₁ − h₂)/(h₁ − h_f2)   ·   SR = 3600 / W_net', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-st-willan': (p, h) => {
        const sx = l => 115 + l * 3.8, sy = ms => 325 - ms * 1.95;
        return h.wrap(
          h.txt(300, 36, "Willan's Line: Steam Consumption vs. Load", p.stroke, 15) +
          h.axes(115, 325, 80, 520, 54, 355, 'Load L (% or kW)', 'm_s (kg/h)') +
          `<line x1="${sx(0)}" y1="${sy(25)}" x2="${sx(100)}" y2="${sy(115)}" stroke="${p.accent}" stroke-width="3"/>` +
          `<line x1="${sx(100)}" y1="${sy(115)}" x2="${sx(100)}" y2="325" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
          `<circle cx="${sx(0)}" cy="${sy(25)}" r="5" fill="${p.sage}"/>` +
          `<circle cx="${sx(100)}" cy="${sy(115)}" r="5" fill="${p.accent}"/>` +
          h.mono(102, sy(25) + 4, 'm_sNL', p.sage, 12, 'end') +
          h.mono(sx(100) - 10, sy(115) - 14, 'Full Load (m_sFL)', p.accent, 12, 'end') +
          h.pill(315, 255, 'm_s = (m_sFL − m_sNL)(%load) + m_sNL', { fill: p.surface, border: p.stroke, size: 11.5 })
        );
      },
      'pp-st-cond-bal': (p, h) => h.wrap(
        h.txt(300, 40, 'Surface Condenser & Open vs. Closed Heaters', p.stroke, 14.5) +
        h.box(55, 112, 210, 122, 'Surface Condenser', { sub: 'm_w C_pw Δt = m_s Δh (HEF)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(160, 68, 160, 108, 'a', 2.4) + h.mono(215, 88, 'Exhaust h₂', p.accent, 12) +
        h.arrow(160, 238, 160, 286, 's', 2.4) + h.mono(222, 268, 'Condensate h_f2', p.sage, 12) +
        h.box(315, 112, 112, 122, 'Open FWH', { sub: 'Direct mix (y)', border: p.ochre, color: p.ochre }) +
        h.box(442, 112, 112, 122, 'Closed FWH', { sub: 'Shell & tube (TTD)', border: p.accent, color: p.accent }) +
        h.pill(300, 332, 'HWD = T_sat − T_cond  ·  TTD = T_sat − T_fw,out', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-st-dbh': (p, h) => h.wrap(
        h.txt(300, 42, 'Fire-Tube vs. Water-Tube Boilers & 1 Bo.hp Standard', p.stroke, 14) +
        h.box(55, 102, 225, 118, 'Fire-Tube (HRT)', { sub: 'Gas in tubes · RBH = HS / 1.1', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(320, 102, 225, 118, 'Water-Tube', { sub: 'Water in tubes · RBH = HS / 0.91', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(95, 252, 410, 74, '1 Bo.hp = 35,322 kJ/h = 15.65 kg/h @ 100 °C', { sub: 'h_fg (1 atm, 100 °C) = 2,257 kJ/kg  ·  PR = (DBH/RBH)×100%', border: p.stroke, fill: p.well })
      ),
      'pp-st-cr': (p, h) => h.wrap(
        h.txt(300, 42, 'Steam Drum Circulation Ratio (CR) & Blowdown Balance', p.stroke, 14) +
        `<ellipse cx="300" cy="115" rx="95" ry="30" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(300, 119, 'Steam Drum', p.sage, 13.5) +
        `<ellipse cx="300" cy="270" rx="72" ry="22" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        h.mono(300, 274, 'Mud Drum', p.stroke, 12.5) +
        `<line x1="255" y1="142" x2="255" y2="250" stroke="${p.accent}" stroke-width="4"/>` +
        `<line x1="345" y1="142" x2="345" y2="250" stroke="${p.sage}" stroke-width="4"/>` +
        h.mono(238, 198, 'Risers (m_w)', p.accent, 12, 'end') +
        h.mono(362, 198, 'Downcomer', p.sage, 12, 'start') +
        h.arrow(400, 110, 500, 110, 's', 2.4) + h.mono(452, 96, 'Steam m_s', p.sage, 12) +
        h.arrow(100, 115, 200, 115, 'k', 2.2) + h.mono(148, 100, 'm_fw', p.stroke, 12) +
        h.arrow(378, 270, 495, 270, 'a', 2.2) + h.mono(442, 256, 'Blowdown m_bd', p.accent, 12) +
        h.pill(300, 336, 'CR = m_w / m_s = 1 / x   ·   m_fw = m_s + m_bd', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-geo-x2': (p, h) => {
        const sx = s => 110 + s * 390, sy = t => 330 - t * 245;
        return h.wrap(
          h.axes(110, 330, 80, 520, 48, 355, 's', 'T') +
          h.curve(u => [u, 0.88 - 3.3 * (u - 0.48) * (u - 0.48)], 0.06, 0.90, 60, sx, sy, p.grid, 1.8) +
          `<line x1="${sx(0.14)}" y1="${sy(0.64)}" x2="${sx(0.32)}" y2="${sy(0.60)}" stroke="${p.accent}" stroke-width="2.8" stroke-dasharray="6 4"/>` +
          `<line x1="${sx(0.18)}" y1="${sy(0.60)}" x2="${sx(0.77)}" y2="${sy(0.60)}" stroke="${p.sage}" stroke-width="2.6"/>` +
          `<line x1="${sx(0.77)}" y1="${sy(0.60)}" x2="${sx(0.77)}" y2="${sy(0.22)}" stroke="${p.accent}" stroke-width="3"/>` +
          `<line x1="${sx(0.14)}" y1="${sy(0.22)}" x2="${sx(0.77)}" y2="${sy(0.22)}" stroke="${p.stroke}" stroke-width="2.2"/>` +
          h.mono(sx(0.12), sy(0.64), '1', p.accent, 12.5, 'end') +
          h.mono(sx(0.34), sy(0.60) - 10, '2 (flash)', p.accent, 12) +
          h.mono(sx(0.77) + 10, sy(0.60), '3 (steam)', p.sage, 12, 'start') +
          h.mono(sx(0.77) + 10, sy(0.22), '4', p.accent, 12.5, 'start') +
          h.pill(295, 76, 'Single-Flash Geothermal (T-s): h₁ = h₂, s₃ = s₄', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-geo-wgen': (p, h) => h.wrap(
        h.txt(300, 42, 'Single-Flash Geothermal Power Plant Flow', p.stroke, 14.5) +
        h.box(42, 134, 96, 76, 'Well (1)', { sub: 'm_g, h₁', border: p.accent, color: p.accent }) +
        h.arrow(142, 172, 168, 172, 'a', 2.2) +
        h.box(172, 134, 112, 76, 'Separator', { sub: 'm_s = x₂ m_g', border: p.ochre, color: p.ochre }) +
        h.arrow(288, 172, 314, 172, 's', 2.2) +
        h.box(318, 134, 108, 76, 'Turb + Gen', { sub: 'W_gen (3→4)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(430, 172, 454, 172, 'k', 2.2) +
        h.box(458, 134, 102, 76, 'Condenser', { sub: 'Q_R (4→5)' }) +
        h.arrow(228, 214, 228, 266, 'k', 2.2) + h.mono(228, 286, 'Brine (6) → Reinjection', p.muted, 12) +
        h.pill(300, 336, 'e_o = W_gen / (m_g h₁)   ·   Wells n = m_g / m_d', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-geo-binary': (p, h) => h.wrap(
        h.txt(300, 42, 'Binary Geothermal Cycle (Closed Secondary Loop)', p.stroke, 14.5) +
        h.box(55, 118, 135, 112, 'Brine Loop', { sub: 'm_g: h_in → h_out', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.arrow(195, 174, 232, 174, 'a', 2.6) +
        h.box(236, 118, 136, 112, 'Heat Exch.', { sub: 'm_g Δh = m_wf Δh', border: p.ochre, color: p.ochre }) +
        h.arrow(376, 174, 412, 174, 's', 2.6) +
        h.box(416, 118, 132, 112, 'Organic Cycle', { sub: 'Turbine + Cond.', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 304, 'Closed binary loop releases zero geothermal gases', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-nuc-defect': (p, h) => h.wrap(
        h.txt(300, 48, 'Nuclear Mass Defect & Binding Energy', p.stroke, 15) +
        h.box(55, 122, 195, 86, 'Free Nucleons', { sub: 'Z m_H + (A − Z) m_n', border: p.accent, color: p.accent }) +
        h.mono(272, 170, '−', p.stroke, 24) +
        h.box(294, 122, 112, 86, 'Atom M', { sub: 'Bound mass', border: p.stroke }) +
        h.mono(424, 170, '=', p.stroke, 22) +
        h.box(444, 122, 110, 86, 'Δm > 0', { sub: 'ΔE = Δm·c²', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 282, 'c = 3 × 10⁸ m/s   ·   m_H = 1.0078 amu', { fill: p.surface, border: p.stroke })
      ),
      'pp-nuc-lorentz': (p, h) => {
        const sx = b => 105 + b * 390, sy = g => 325 - (g - 1) * 54;
        return h.wrap(
          h.txt(300, 34, 'Lorentz Factor γ = 1 / √(1 − (v/c)²)', p.stroke, 14.5) +
          h.axes(105, 325, 80, 520, 52, 355, 'v / c', 'γ') +
          h.curve(b => [b, 1 / Math.sqrt(1 - b * b)], 0, 0.96, 55, sx, sy, p.accent, 2.8) +
          h.pill(285, 115, 'v ≪ c: E_n = ½m_n v²  ·  v → c: KE = mc²(γ − 1)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      'pp-nuc-er': (p, h) => h.wrap(
        h.txt(300, 42, 'PWR (Two Loops) vs. BWR (Direct Steam Loop)', p.stroke, 14.5) +
        h.box(55, 92, 490, 92, 'PWR: Pressurized Water Reactor', { sub: 'Reactor (liquid high-P) → Steam Gen. → Isolated Turbine Loop', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(55, 206, 490, 92, 'BWR: Boiling Water Reactor', { sub: 'Reactor boils steam directly → Turbine (leak makes steam radioactive)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 340, '1 g U-235 → ~0.956 MW-day  (2.68 × 10¹⁵ fissions / W-day)', { fill: p.surface, border: p.stroke, size: 11.5 })
      )
    }
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'pp-st-rankine-wt': 'pp-st-rankine-qa',
      'pp-st-rankine-qr': 'pp-st-rankine-qa',
      'pp-st-rankine-wp': 'pp-st-rankine-qa',
      'pp-st-reheat-wt': 'pp-st-reheat-qa',
      'pp-st-regen-wt': 'pp-st-regen-m1',
      'pp-st-rhreg-wt': 'pp-st-rhreg-qa',
      'pp-st-sr': 'pp-st-eff',
      'pp-st-ert': 'pp-st-eff',
      'pp-st-etc': 'pp-st-eff',
      'pp-st-eng-vd': 'pp-st-willan',
      'pp-st-vac-eff': 'pp-st-cond-bal',
      'pp-st-fwh-y': 'pp-st-cond-bal',
      'pp-st-ttd': 'pp-st-cond-bal',
      'pp-st-fe': 'pp-st-dbh',
      'pp-st-pr': 'pp-st-dbh',
      'pp-st-ese': 'pp-st-dbh',
      'pp-st-eb': 'pp-st-cr',
      'pp-st-egrate': 'pp-st-cr',
      'pp-st-blowdown': 'pp-st-cr',
      'pp-geo-ms': 'pp-geo-x2',
      'pp-geo-x4': 'pp-geo-x2',
      'pp-geo-eo': 'pp-geo-wgen',
      'pp-geo-wells': 'pp-geo-wgen',
      'pp-geo-double': 'pp-geo-wgen',
      'pp-nuc-emc2': 'pp-nuc-defect',
      'pp-nuc-ke-rel': 'pp-nuc-lorentz',
      'pp-nuc-en': 'pp-nuc-lorentz',
      'pp-nuc-photon': 'pp-nuc-lorentz',
      'pp-nuc-na': 'pp-nuc-er'
    });
  }
})();