// Power & Industrial Plant Engineering (PIPE) — Batch 6 (Pages 28–38)
// Refrigeration, Airconditioning, Cooling Tower, Evaporators, Dryers, Piping, Materials Handling & AC/DC Machinery
// Strict 1-Formula-Per-Slide Pack (78 formulas)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== REFRIGERATION (Pages 28–29, 16 cards) ====================
      {
        id: 'pp-rf-wc',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Vapor-Compression Compressor Work',
        latex: String.raw`W_c = m(h_2 - h_1)`,
        fallbackHtml: 'W<sub>c</sub> = m(h<sub>2</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['States 1&ndash;4', '1 comp. in, 2 comp. out, 3 cond. out, 4 valve out (h<sub>4</sub> = h<sub>3</sub>)'],
          ['m, V<sub>1</sub>', 'refrigerant mass flow (kg/s); suction volume flow V<sub>1</sub> = m v<sub>1</sub>']
        ]
      },
      {
        id: 'pp-rf-re',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Refrigerating Effect (Cooling Capacity)',
        latex: String.raw`RE = m(h_1 - h_4)`,
        fallbackHtml: 'RE = m(h<sub>1</sub> &minus; h<sub>4</sub>)',
        legend: [
          ['1 TR', '12,000 Btu/hr = 3.516 kW = 211 kJ/min'],
          ['Throttling', 'h<sub>4</sub> = h<sub>3</sub> = h<sub>f4</sub> + x h<sub>fg4</sub>; chilled liquid RE = m<sub>L</sub>C<sub>p</sub>(t<sub>1</sub> &minus; t<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-rf-qr',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Condenser Heat Rejected',
        latex: String.raw`Q_R = m(h_2 - h_3) = RE + W_c`,
        fallbackHtml: 'Q<sub>R</sub> = m(h<sub>2</sub> &minus; h<sub>3</sub>) = RE + W<sub>c</sub>',
        legend: [
          ['Cooling water', 'Q<sub>R</sub> = m<sub>w</sub> C<sub>p</sub>(t<sub>2</sub> &minus; t<sub>1</sub>); volume flow V&#775; = m<sub>w</sub> / &rho;<sub>w</sub>'],
          ['Energy balance', 'condenser rejects both evaporator heat RE and compressor input W<sub>c</sub>']
        ]
      },
      {
        id: 'pp-rf-cop',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Coefficient of Performance (COP)',
        latex: String.raw`COP = \frac{RE}{W_c} = \frac{h_1 - h_4}{h_2 - h_1}`,
        fallbackHtml: 'COP = RE / W<sub>c</sub> = (h<sub>1</sub> &minus; h<sub>4</sub>) / (h<sub>2</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['&eta;<sub>R</sub>', 'refrigeration efficiency = (COP<sub>sys</sub> / COP<sub>Carnot</sub>) &times; 100%'],
          ['COP', 'dimensionless cooling delivered per unit of compressor work input']
        ]
      },
      {
        id: 'pp-rf-kwton',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Power per Ton of Refrigeration (kW/TON)',
        latex: String.raw`\frac{\text{kW}}{\text{TON}} = \frac{3.516}{COP}`,
        fallbackHtml: 'kW / TON = 3.516 / COP',
        legend: [
          ['HP/TON', '4.71 / COP; general power per ton PPT = W<sub>c</sub> / TR'],
          ['3.516', 'kW per ton of refrigeration (1 TR = 3.516 kW)']
        ]
      },
      {
        id: 'pp-rf-eer',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Energy Efficiency Ratio (EER)',
        latex: String.raw`EER = 3.412\,COP`,
        fallbackHtml: 'EER = 3.412 COP',
        legend: [
          ['EER', 'cooling in Btu/hr divided by electrical input in Watts'],
          ['3.412', 'Btu/hr per Watt (1 W = 3.412 Btu/hr)']
        ]
      },
      {
        id: 'pp-rf-copc',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Reverse Carnot Refrigerator COP',
        latex: String.raw`COP_c = \frac{T_1}{T_2 - T_1}`,
        fallbackHtml: 'COP<sub>c</sub> = T<sub>1</sub> / (T<sub>2</sub> &minus; T<sub>1</sub>)',
        legend: [
          ['T<sub>1</sub>, T<sub>2</sub>', 'evaporator (low) and condenser (high) absolute temperatures (K or &deg;R)'],
          ['Carnot cycle', 'RE = T<sub>1</sub>(s<sub>1</sub>&minus;s<sub>4</sub>), Q<sub>R</sub> = T<sub>2</sub>(s<sub>1</sub>&minus;s<sub>4</sub>), W<sub>net</sub> = (T<sub>2</sub>&minus;T<sub>1</sub>)(s<sub>1</sub>&minus;s<sub>4</sub>)']
        ]
      },
      {
        id: 'pp-rf-coph',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Reverse Carnot Heat Pump COP',
        latex: String.raw`COP_H = COP_c + 1`,
        fallbackHtml: 'COP<sub>H</sub> = COP<sub>c</sub> + 1',
        legend: [
          ['COP<sub>H</sub>', 'ideal heat-pump ratio T<sub>2</sub> / (T<sub>2</sub> &minus; T<sub>1</sub>)'],
          ['COP<sub>c</sub>', 'ideal cooling COP between identical reservoirs']
        ]
      },
      {
        id: 'pp-rf-sh',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Evaporator Suction Superheat (SH)',
        latex: String.raw`SH = t_1 - t_{\text{evap}}`,
        fallbackHtml: 'SH = t<sub>1</sub> &minus; t<sub>evap</sub>',
        legend: [
          ['t<sub>1</sub>', 'actual vapor temperature entering compressor suction'],
          ['t<sub>evap</sub>', 'evaporator saturation temperature (protects compressor from liquid slugging)']
        ]
      },
      {
        id: 'pp-rf-sc',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Condenser Liquid Subcooling (SC)',
        latex: String.raw`SC = t_{\text{con}} - t_3`,
        fallbackHtml: 'SC = t<sub>con</sub> &minus; t<sub>3</sub>',
        legend: [
          ['t<sub>con</sub>', 'condenser saturation temperature'],
          ['t<sub>3</sub>', 'liquid refrigerant temperature leaving condenser (boosts RE without extra W<sub>c</sub>)']
        ]
      },
      {
        id: 'pp-rf-prod',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Product Cooling & Freezing Load',
        latex: String.raw`Q = mC_1(t_1 - t_f) + mL_p + mC_2(t_f - t_2)`,
        fallbackHtml: 'Q = mC<sub>1</sub>(t<sub>1</sub> &minus; t<sub>f</sub>) + mL<sub>p</sub> + mC<sub>2</sub>(t<sub>f</sub> &minus; t<sub>2</sub>)',
        legend: [
          ['C<sub>1</sub>, L<sub>p</sub>, C<sub>2</sub>', 'specific heat above freezing, latent heat of fusion, specific heat below freezing'],
          ['No freezing', 'when final t<sub>2</sub> &ge; t<sub>f</sub>: Q = m C<sub>1</sub>(t<sub>1</sub> &minus; t<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-rf-casc-p2',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Optimal Cascade Intermediate Pressure',
        latex: String.raw`P_2 = \sqrt{P_1 P_6}`,
        fallbackHtml: 'P<sub>2</sub> = &radic;(P<sub>1</sub> P<sub>6</sub>)',
        legend: [
          ['P<sub>1</sub>, P<sub>6</sub>', 'low-stage evaporator pressure and high-stage condenser pressure'],
          ['Cascade pressure', 'P<sub>3</sub> = P<sub>8</sub> = P<sub>5</sub> = P<sub>2</sub> for equal stage ratios']
        ]
      },
      {
        id: 'pp-rf-casc-bal',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Cascade Condenser Energy Balance',
        latex: String.raw`m_5(h_5 - h_8) = m_1(h_2 - h_3)`,
        fallbackHtml: 'm<sub>5</sub>(h<sub>5</sub> &minus; h<sub>8</sub>) = m<sub>1</sub>(h<sub>2</sub> &minus; h<sub>3</sub>)',
        legend: [
          ['m<sub>1</sub>, m<sub>5</sub>', 'mass flows in low-temp loop (1&ndash;4) and high-temp loop (5&ndash;8)'],
          ['Heat exchange', 'heat rejected by lower loop equals heat absorbed by upper loop']
        ]
      },
      {
        id: 'pp-rf-casc-cop',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Cascade Refrigeration System COP',
        latex: String.raw`COP = \frac{m_1(h_1 - h_4)}{W_1 + W_2}`,
        fallbackHtml: 'COP = m<sub>1</sub>(h<sub>1</sub> &minus; h<sub>4</sub>) / (W<sub>1</sub> + W<sub>2</sub>)',
        legend: [
          ['W<sub>1</sub>, W<sub>2</sub>', 'W<sub>1</sub> = m<sub>1</sub>(h<sub>2</sub> &minus; h<sub>1</sub>) and W<sub>2</sub> = m<sub>5</sub>(h<sub>6</sub> &minus; h<sub>5</sub>)'],
          ['Q<sub>A</sub>', 'low-stage evaporator cooling load m<sub>1</sub>(h<sub>1</sub> &minus; h<sub>4</sub>)']
        ]
      },
      {
        id: 'pp-rf-gas-re',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Gas Refrigeration (Reverse Brayton) Cooling Effect',
        latex: String.raw`RE = mC_p(T_1 - T_4)`,
        fallbackHtml: 'RE = m C<sub>p</sub>(T<sub>1</sub> &minus; T<sub>4</sub>)',
        legend: [
          ['T<sub>4</sub>, T<sub>1</sub>', 'cold gas entering and leaving refrigerated space (P = c)'],
          ['Q<sub>R</sub>', 'high-pressure cooler rejection Q<sub>R</sub> = m C<sub>p</sub>(T<sub>3</sub> &minus; T<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-rf-gas-wnet',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Gas Refrigeration Net Work Input',
        latex: String.raw`W_{\text{net}} = W_c - W_E`,
        fallbackHtml: 'W<sub>net</sub> = W<sub>c</sub> &minus; W<sub>E</sub>',
        legend: [
          ['W<sub>c</sub>, W<sub>E</sub>', 'compressor work input minus turbine expander work recovered'],
          ['COP', 'COP = RE / W<sub>net</sub> (use k for isentropic or n for polytropic stages)']
        ]
      },

      // ==================== AIRCONDITIONING (Pages 30–31, 14 cards) ====================
      {
        id: 'pp-ac-w',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Moist Air Humidity Ratio (Specific Humidity)',
        latex: String.raw`W = 0.622\frac{P_v}{P_t - P_v}`,
        fallbackHtml: 'W = 0.622 P<sub>v</sub> / (P<sub>t</sub> &minus; P<sub>v</sub>)',
        legend: [
          ['P<sub>t</sub> = P<sub>a</sub> + P<sub>v</sub>', 'barometric total pressure = dry-air + water-vapor partial pressures'],
          ['&mu; (saturation)', '&mu; = W / W<sub>sat</sub> = RH(P<sub>atm</sub> &minus; P<sub>sat</sub>) / (P<sub>atm</sub> &minus; P<sub>v</sub>)']
        ]
      },
      {
        id: 'pp-ac-rh',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Relative Humidity (RH)',
        latex: String.raw`RH = \frac{P_v}{P_{\text{sat}}}`,
        fallbackHtml: 'RH = P<sub>v</sub> / P<sub>sat</sub>',
        legend: [
          ['P<sub>v</sub>', 'actual partial pressure of water vapor in moist air'],
          ['P<sub>sat</sub>', 'saturation pressure of water at the air\'s dry-bulb temperature t<sub>db</sub>']
        ]
      },
      {
        id: 'pp-ac-v',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Specific Volume of Moist Air (SI)',
        latex: String.raw`v = \frac{R_a(t_{db} + 273)}{P_t - P_v}`,
        fallbackHtml: 'v = R<sub>a</sub>(t<sub>db</sub> + 273) / (P<sub>t</sub> &minus; P<sub>v</sub>)',
        legend: [
          ['R<sub>a</sub>', '0.287 kJ/(kg&middot;K) with P in kPa (English: 53.35(t<sub>db</sub>+460)/(P<sub>t</sub>&minus;P<sub>v</sub>))'],
          ['v', 'm³ of moist air mixture per kg of DRY air (kg<sub>da</sub>)']
        ]
      },
      {
        id: 'pp-ac-h',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Specific Enthalpy of Moist Air',
        latex: String.raw`h = C_p t_{db} + W h_g`,
        fallbackHtml: 'h = C<sub>p</sub> t<sub>db</sub> + W h<sub>g</sub>',
        legend: [
          ['C<sub>p</sub>, h<sub>g</sub>', 'dry-air C<sub>p</sub> &approx; 1.005 kJ/(kg&middot;K); vapor h<sub>g</sub> &approx; 2501.5 kJ/kg (at 0 &deg;C ref)'],
          ['h', 'kJ per kg of dry air']
        ]
      },
      {
        id: 'pp-ac-mix',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Adiabatic Air Mixing Enthalpy Balance',
        latex: String.raw`m_1 h_1 + m_2 h_2 = (m_1 + m_2)h_3`,
        fallbackHtml: 'm<sub>1</sub>h<sub>1</sub> + m<sub>2</sub>h<sub>2</sub> = (m<sub>1</sub> + m<sub>2</sub>)h<sub>3</sub>',
        legend: [
          ['Moisture balance', 'm<sub>1</sub>W<sub>1</sub> + m<sub>2</sub>W<sub>2</sub> = (m<sub>1</sub> + m<sub>2</sub>)W<sub>3</sub>'],
          ['Chart geometry', 'mixed state 3 lies on straight segment joining states 1 and 2']
        ]
      },
      {
        id: 'pp-ac-bfc',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Coil Bypass Factor (BF)',
        latex: String.raw`BF_C = \frac{t_b - t_{\text{coil}}}{t_a - t_{\text{coil}}}`,
        fallbackHtml: 'BF<sub>C</sub> = (t<sub>b</sub> &minus; t<sub>coil</sub>) / (t<sub>a</sub> &minus; t<sub>coil</sub>)',
        legend: [
          ['t<sub>a</sub>, t<sub>b</sub>, t<sub>coil</sub>', 'entering air, leaving air, and average coil surface (ADP) temps'],
          ['Heating coil', 'BF<sub>H</sub> = (t<sub>coil</sub> &minus; t<sub>b</sub>) / (t<sub>coil</sub> &minus; t<sub>a</sub>)']
        ]
      },
      {
        id: 'pp-ac-cf',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Coil Contact Factor (CF)',
        latex: String.raw`CF = 1 - BF`,
        fallbackHtml: 'CF = 1 &minus; BF',
        legend: [
          ['CF', 'fraction of air stream making effective contact with coil surface'],
          ['BF', 'bypass factor (fraction of air passing through untreated)']
        ]
      },
      {
        id: 'pp-ac-qt',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Total Cooling Coil Capacity',
        latex: String.raw`Q_t = m_a(h_a - h_b)`,
        fallbackHtml: 'Q<sub>t</sub> = m<sub>a</sub>(h<sub>a</sub> &minus; h<sub>b</sub>)',
        legend: [
          ['m<sub>a</sub>', 'dry-air mass flow across coil (kg<sub>da</sub>/s); divide kW by 3.516 for TR'],
          ['Condensate', 'moisture condensed out of air: m<sub>c</sub> = m<sub>a</sub>(W<sub>a</sub> &minus; W<sub>b</sub>)']
        ]
      },
      {
        id: 'pp-ac-qs',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Room Sensible Heat Load',
        latex: String.raw`Q_s = m_s C_{pa}(t_2 - t_1)`,
        fallbackHtml: 'Q<sub>s</sub> = m<sub>s</sub> C<sub>pa</sub>(t<sub>2</sub> &minus; t<sub>1</sub>)',
        legend: [
          ['States 1, 2', '1 = supply air entering room, 2 = room/return air condition'],
          ['C<sub>pa</sub>', 'moist-air specific heat (~1.02 kJ/kg&middot;K or dry-air 1.005)']
        ]
      },
      {
        id: 'pp-ac-ql',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Room Latent Heat Load',
        latex: String.raw`Q_L = m_s h_v(W_2 - W_1)`,
        fallbackHtml: 'Q<sub>L</sub> = m<sub>s</sub> h<sub>v</sub>(W<sub>2</sub> &minus; W<sub>1</sub>)',
        legend: [
          ['h<sub>v</sub>', 'latent heat of vaporization (~2442 kJ/kg at room conditions)'],
          ['W<sub>2</sub> &minus; W<sub>1</sub>', 'humidity ratio pickup in kg<sub>v</sub>/kg<sub>da</sub>']
        ]
      },
      {
        id: 'pp-ac-shr',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Sensible Heat Ratio (SHR)',
        latex: String.raw`SHR = \frac{Q_s}{Q_s + Q_L}`,
        fallbackHtml: 'SHR = Q<sub>s</sub> / (Q<sub>s</sub> + Q<sub>L</sub>)',
        legend: [
          ['SHR', 'ratio of sensible load to total room load (sets condition-line slope)'],
          ['All-OA coil', 'for 100% outside air (state 3): Q<sub>RE</sub> = m<sub>s</sub>(h<sub>3</sub> &minus; h<sub>1</sub>)']
        ]
      },
      {
        id: 'pp-ac-recirc-mix',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'AHU Outside & Return Air Mixing Balance',
        latex: String.raw`m_o h_3 + m_r h_2 = m_s h_4`,
        fallbackHtml: 'm<sub>o</sub>h<sub>3</sub> + m<sub>r</sub>h<sub>2</sub> = m<sub>s</sub>h<sub>4</sub>',
        legend: [
          ['Mass balance', 'supply air m<sub>s</sub> = outside air m<sub>o</sub> + return air m<sub>r</sub>'],
          ['State 4', 'mixed air entering the cooling coil']
        ]
      },
      {
        id: 'pp-ac-recirc-qre',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Recirculating AHU Cooling Coil Load',
        latex: String.raw`Q_{RE} = m_s(h_4 - h_1)`,
        fallbackHtml: 'Q<sub>RE</sub> = m<sub>s</sub>(h<sub>4</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['Split form', 'Q<sub>RE</sub> = m<sub>o</sub>(h<sub>3</sub> &minus; h<sub>1</sub>) + m<sub>r</sub>(h<sub>2</sub> &minus; h<sub>1</sub>)'],
          ['h<sub>4</sub>, h<sub>1</sub>', 'mixed-air enthalpy entering coil and supply-air enthalpy leaving coil']
        ]
      },
      {
        id: 'pp-ac-qv',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Outside-Air Ventilation Load',
        latex: String.raw`Q_v = m_o(h_3 - h_1)`,
        fallbackHtml: 'Q<sub>v</sub> = m<sub>o</sub>(h<sub>3</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['m<sub>o</sub>', 'fresh outside air mass flow required for occupancy ventilation'],
          ['h<sub>3</sub>, h<sub>1</sub>', 'ambient outside air enthalpy and conditioned supply enthalpy']
        ]
      },

      // ==================== COOLING TOWER (Page 32, 8 cards) ====================
      {
        id: 'pp-ct-range',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Range',
        latex: String.raw`\text{Range} = t_A - t_B`,
        fallbackHtml: 'Range = t<sub>A</sub> &minus; t<sub>B</sub>',
        legend: [
          ['t<sub>A</sub>', 'hot condenser water temperature entering top of tower'],
          ['t<sub>B</sub>', 'cooled water temperature leaving tower basin']
        ]
      },
      {
        id: 'pp-ct-appr',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Approach',
        latex: String.raw`\text{Approach} = t_B - t_{wb1}`,
        fallbackHtml: 'Approach = t<sub>B</sub> &minus; t<sub>wb1</sub>',
        legend: [
          ['t<sub>B</sub>', 'cold water temperature leaving cooling tower'],
          ['t<sub>wb1</sub>', 'entering ambient air wet-bulb temperature (theoretical minimum floor)']
        ]
      },
      {
        id: 'pp-ct-eff',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Effectiveness (Efficiency)',
        latex: String.raw`e = \frac{t_A - t_B}{t_A - t_{wb1}}\times 100\%`,
        fallbackHtml: 'e = [(t<sub>A</sub> &minus; t<sub>B</sub>) / (t<sub>A</sub> &minus; t<sub>wb1</sub>)] &times; 100%',
        legend: [
          ['Range / Approach', 'equals Range / (Range + Approach) &times; 100%'],
          ['Limit', 'reaches 100% only when cold water cools all the way down to t<sub>wb1</sub>']
        ]
      },
      {
        id: 'pp-ct-bal',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Air-Water Energy Balance',
        latex: String.raw`m_A C_{pw}(t_A - t_B) = m_1(h_2 - h_1)`,
        fallbackHtml: 'm<sub>A</sub> C<sub>pw</sub>(t<sub>A</sub> &minus; t<sub>B</sub>) = m<sub>1</sub>(h<sub>2</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['m<sub>A</sub>, m<sub>1</sub>', 'circulating water flow and dry-air flow through tower'],
          ['Exact w/ make-up', 'm<sub>1</sub>h<sub>1</sub> + m<sub>A</sub>h<sub>A</sub> + m<sub>mw</sub>h<sub>mw</sub> = m<sub>2</sub>h<sub>2</sub> + m<sub>B</sub>h<sub>B</sub> (m<sub>1</sub> = m<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-ct-mmw',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Evaporative Make-Up Mass',
        latex: String.raw`m_{mw} = m_1(W_2 - W_1)`,
        fallbackHtml: 'm<sub>mw</sub> = m<sub>1</sub>(W<sub>2</sub> &minus; W<sub>1</sub>)',
        legend: [
          ['m<sub>1</sub>', 'dry-air mass flow rate through tower'],
          ['W<sub>2</sub> &minus; W<sub>1</sub>', 'moisture picked up per kg dry air (equals evaporated water EL)']
        ]
      },
      {
        id: 'pp-ct-vmw',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Total Make-Up Water',
        latex: String.raw`\dot{V}_{mw} = EL + BL + DL`,
        fallbackHtml: 'V&#775;<sub>mw</sub> = EL + BL + DL',
        legend: [
          ['EL (Evaporation)', 'V&#775;<sub>A</sub>C<sub>pw</sub>(t<sub>A</sub>&minus;t<sub>B</sub>)/2442 or Perry: 0.00085&times;1.8&times;V&#775;<sub>A</sub>(t<sub>A</sub>&minus;t<sub>B</sub>)'],
          ['DL (Drift)', 'typical DL = (0.001&ndash;0.003)V&#775;<sub>A</sub> (0.001V&#775;<sub>A</sub> with eliminators)']
        ]
      },
      {
        id: 'pp-ct-coc',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Cycles of Concentration (COC)',
        latex: String.raw`COC = \frac{TDS_{\text{recirc}}}{TDS_{\text{makeup}}}`,
        fallbackHtml: 'COC = TDS<sub>recirc</sub> / TDS<sub>makeup</sub>',
        legend: [
          ['TDS', 'total dissolved solids concentration (ppm) in basin vs. fresh make-up water'],
          ['Typical range', 'COC = 3 to 7 in industrial cooling towers']
        ]
      },
      {
        id: 'pp-ct-bl',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Blowdown Rate (BL)',
        latex: String.raw`BL = \frac{EL}{COC - 1}`,
        fallbackHtml: 'BL = EL / (COC &minus; 1)',
        legend: [
          ['Drift neglected', 'holds when DL &approx; 0'],
          ['With drift DL', 'BL = [EL + (1 &minus; COC)DL] / (COC &minus; 1)']
        ]
      },

      // ==================== EVAPORATORS (Page 33, 5 cards) ====================
      {
        id: 'pp-ev-mass',
        subject: 'power-plant',
        topics: ['pp-evaporators'],
        category: '2d',
        measure: 'other',
        title: 'Evaporator Overall Mass Balance',
        latex: String.raw`m_1 = m_2 + m_v`,
        fallbackHtml: 'm<sub>1</sub> = m<sub>2</sub> + m<sub>v</sub>',
        legend: [
          ['m<sub>1</sub>, m<sub>2</sub>', 'dilute feed solution in and concentrated thick-liquor product out'],
          ['m<sub>v</sub>', 'solvent vapor boiled off overhead']
        ]
      },
      {
        id: 'pp-ev-solids',
        subject: 'power-plant',
        topics: ['pp-evaporators'],
        category: '2d',
        measure: 'other',
        title: 'Evaporator Solute (Solids) Balance',
        latex: String.raw`m_1 x_1 = m_2 x_2 + m_v x_v`,
        fallbackHtml: 'm<sub>1</sub> x<sub>1</sub> = m<sub>2</sub> x<sub>2</sub> + m<sub>v</sub> x<sub>v</sub>',
        legend: [
          ['x<sub>1</sub>, x<sub>2</sub>', 'solids mass fractions in feed and concentrated product'],
          ['Pure vapor', 'usually x<sub>v</sub> = 0 &rarr; simplifies to m<sub>1</sub>x<sub>1</sub> = m<sub>2</sub>x<sub>2</sub>']
        ]
      },
      {
        id: 'pp-ev-enth',
        subject: 'power-plant',
        topics: ['pp-evaporators'],
        category: '2d',
        measure: 'other',
        title: 'Single-Effect Evaporator Enthalpy Balance',
        latex: String.raw`m_1 h_1 + m_s h_g = m_v h_v + m_s h_f + m_2 h_2`,
        fallbackHtml: 'm<sub>1</sub>h<sub>1</sub> + m<sub>s</sub>h<sub>g</sub> = m<sub>v</sub>h<sub>v</sub> + m<sub>s</sub>h<sub>f</sub> + m<sub>2</sub>h<sub>2</sub>',
        legend: [
          ['m<sub>s</sub>', 'heating steam condensing from h<sub>g</sub> to h<sub>f</sub> inside calandria'],
          ['BPE', 'h<sub>1</sub> = C<sub>p1</sub>(T<sub>1</sub> &minus; T<sub>solution</sub>), where T<sub>solution</sub> = T<sub>v</sub> + T<sub>bpe</sub>']
        ]
      },
      {
        id: 'pp-ev-cal',
        subject: 'power-plant',
        topics: ['pp-evaporators'],
        category: '2d',
        measure: 'other',
        title: 'Evaporator Calandria Heat Transfer Duty',
        latex: String.raw`Q = UA(T_s - T) = m_s h_{fg}`,
        fallbackHtml: 'Q = U A (T<sub>s</sub> &minus; T) = m<sub>s</sub> h<sub>fg</sub>',
        legend: [
          ['U, A', 'overall heat-transfer coefficient and calandria heating surface area'],
          ['T<sub>s</sub>, T', 'condensing steam temperature and boiling solution temperature']
        ]
      },
      {
        id: 'pp-ev-se',
        subject: 'power-plant',
        topics: ['pp-evaporators'],
        category: '2d',
        measure: 'other',
        title: 'Evaporator Steam Economy (SE)',
        latex: String.raw`SE = \frac{m_v}{m_s}`,
        fallbackHtml: 'SE = m<sub>v</sub> / m<sub>s</sub>',
        legend: [
          ['m<sub>v</sub>, m<sub>s</sub>', 'kg of vapor evaporated per kg of heating steam supplied'],
          ['Effects', 'single effect SE &approx; 1; N-effect evaporator SE &approx; N']
        ]
      },

      // ==================== DRYERS (Page 34, 7 cards) ====================
      {
        id: 'pp-dr-gw',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Gross Wet Solid Mass Balance',
        latex: String.raw`m_{GW} = m_M + m_{BD}`,
        fallbackHtml: 'm<sub>GW</sub> = m<sub>M</sub> + m<sub>BD</sub>',
        legend: [
          ['m<sub>GW</sub>', 'total gross weight of wet solid material'],
          ['m<sub>M</sub>, m<sub>BD</sub>', 'mass of water (moisture) and invariant bone-dry solid mass']
        ]
      },
      {
        id: 'pp-dr-m',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Wet-Basis Moisture Content (M)',
        latex: String.raw`M = \frac{m_M}{m_{GW}} = \frac{R}{1 + R}`,
        fallbackHtml: 'M = m<sub>M</sub> / m<sub>GW</sub> = R / (1 + R)',
        legend: [
          ['M', 'moisture fraction based on total wet weight (always < 1)'],
          ['R', 'corresponding dry-basis moisture regain']
        ]
      },
      {
        id: 'pp-dr-r',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Dry-Basis Moisture Regain (R)',
        latex: String.raw`R = \frac{m_M}{m_{BD}} = \frac{M}{1 - M}`,
        fallbackHtml: 'R = m<sub>M</sub> / m<sub>BD</sub> = M / (1 &minus; M)',
        legend: [
          ['R', 'moisture ratio based on bone-dry solid weight (can exceed 100%)'],
          ['M', 'corresponding wet-basis moisture fraction']
        ]
      },
      {
        id: 'pp-dr-bd',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Bone-Dry Solid Mass Invariant',
        latex: String.raw`m_{BD} = m_{GW}(1 - M) = \frac{m_{GW}}{1 + R}`,
        fallbackHtml: 'm<sub>BD</sub> = m<sub>GW</sub>(1 &minus; M) = m<sub>GW</sub> / (1 + R)',
        legend: [
          ['m<sub>BD4</sub> = m<sub>BD5</sub>', 'bone-dry solid weight stays strictly unchanged from wet feed (4) to dried product (5)'],
          ['Use', 'bridge wet feed mass to dried product mass via constant m<sub>BD</sub>']
        ]
      },
      {
        id: 'pp-dr-mr',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Dryer Moisture Removal Balance',
        latex: String.raw`m_R = m_{GW4} - m_{GW5} = m_a(W_3 - W_2)`,
        fallbackHtml: 'm<sub>R</sub> = m<sub>GW4</sub> &minus; m<sub>GW5</sub> = m<sub>a</sub>(W<sub>3</sub> &minus; W<sub>2</sub>)',
        legend: [
          ['Stations 1&ndash;5', '1 fresh air, 2 heated air (W<sub>1</sub>=W<sub>2</sub>), 3 exhaust, 4 wet feed, 5 dried solid'],
          ['Dryer paths', 'adiabatic: h<sub>2</sub> = h<sub>3</sub> | isothermal: t<sub>db2</sub> = t<sub>db3</sub>']
        ]
      },
      {
        id: 'pp-dr-qsup',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Dryer Air Heater Heat Supplied',
        latex: String.raw`Q_{\text{sup}} = m_a(h_2 - h_1)`,
        fallbackHtml: 'Q<sub>sup</sub> = m<sub>a</sub>(h<sub>2</sub> &minus; h<sub>1</sub>)',
        legend: [
          ['m<sub>a</sub>', 'dry-air mass flow rate through heater and drying chamber'],
          ['h<sub>1</sub>, h<sub>2</sub>', 'enthalpy of ambient air entering heater and hot air leaving heater']
        ]
      },
      {
        id: 'pp-dr-eff',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Dryer Thermal Efficiency',
        latex: String.raw`e = \frac{Q_{\text{material}}}{Q_{\text{sup}}}\times 100\%`,
        fallbackHtml: 'e = (Q<sub>material</sub> / Q<sub>sup</sub>) &times; 100%',
        legend: [
          ['Q<sub>material</sub>', 'useful heat evaporating moisture and heating wet solid'],
          ['Q<sub>sup</sub>', 'total heat input to the air heater']
        ]
      },

      // ==================== PIPING SYSTEMS (Page 35, 3 cards) ====================
      {
        id: 'pp-pi-sched',
        subject: 'power-plant',
        topics: ['pp-piping'],
        category: '2d',
        measure: 'other',
        title: 'Pipe Schedule Number',
        latex: String.raw`\text{SCHED} = \frac{1000P}{S}`,
        fallbackHtml: 'SCHED = 1000 P / S',
        legend: [
          ['P, S', 'internal design pressure and allowable working stress (both in psi)'],
          ['Classes', 'Sched 40 = STD (&le;10") | Sched 80 = XS (&le;8") | Sched 160 = XXS']
        ]
      },
      {
        id: 'pp-pi-tmin',
        subject: 'power-plant',
        topics: ['pp-piping'],
        category: '2d',
        measure: 'other',
        title: 'Pipe Minimum Wall Thickness',
        latex: String.raw`t_{\min} = \frac{PD}{2S + yP} + C`,
        fallbackHtml: 't<sub>min</sub> = PD / (2S + yP) + C',
        legend: [
          ['y, C', 'temperature coefficient (industrial/gas/refrig. use y = 0.8) and corrosion allowance C'],
          ['PME colors', 'Water: green | Steam: silver-gray | Air: lt blue | Fire: red | Oil: brown | Acid: violet']
        ]
      },
      {
        id: 'pp-pi-diam',
        subject: 'power-plant',
        topics: ['pp-piping'],
        category: '2d',
        measure: 'other',
        title: 'Pipe Inside Diameter Sizing',
        latex: String.raw`D = \sqrt{\frac{4Q}{\pi v}}`,
        fallbackHtml: 'D = &radic;[4Q / (&pi;v)]',
        legend: [
          ['Q, v', 'volumetric flow rate (m³/s) and recommended design velocity (m/s)'],
          ['D', 'required inside pipe diameter (from Q = (&pi;/4)D²v)']
        ]
      },

      // ==================== MATERIALS HANDLING (Page 36, 4 cards) ====================
      {
        id: 'pp-mh-pneu',
        subject: 'power-plant',
        topics: ['pp-mat-handling'],
        category: '2d',
        measure: 'other',
        title: 'Pneumatic Conveying Lifting Velocity',
        latex: String.raw`v_{\text{fpm}} = 15,000\!\left(\frac{SG}{SG + 1}\right)\sqrt{d_{\text{in}}}`,
        fallbackHtml: 'v<sub>fpm</sub> = 15,000 [SG / (SG + 1)] &radic;d<sub>in</sub>',
        legend: [
          ['v<sub>fpm</sub>', 'theoretical air velocity in ft/min to lift a smooth spherical particle'],
          ['SG, d<sub>in</sub>', 'solid specific gravity and particle diameter in inches']
        ]
      },
      {
        id: 'pp-mh-belt',
        subject: 'power-plant',
        topics: ['pp-mat-handling'],
        category: '2d',
        measure: 'other',
        title: 'Belt Conveyor Driving Horsepower',
        latex: String.raw`HP = 0.4 + \left(\frac{\dot{m}}{2000}\right)\!\left(\frac{0.00325C}{100} + \frac{0.01h}{10}\right)`,
        fallbackHtml: 'HP = 0.4 + (m&#775;/2000)(0.00325C/100 + 0.01h/10)',
        legend: [
          ['m&#775;, C, h', 'capacity in lbm/hr (÷ 2000 = tons/hr), pulley centers C (ft), vertical rise h (ft)'],
          ['Venturi SAR', 'solids-air ratio = volume of air flow / mass of solids conveyed']
        ]
      },
      {
        id: 'pp-mh-ca',
        subject: 'power-plant',
        topics: ['pp-mat-handling'],
        category: '2d',
        measure: 'other',
        title: 'Bucket Elevator Volumetric Capacity',
        latex: String.raw`CA = \frac{V_B v}{b}`,
        fallbackHtml: 'CA = (V<sub>B</sub> v) / b',
        legend: [
          ['V<sub>B</sub>, v', 'single bucket volume and belt/chain linear speed'],
          ['b', 'center-to-center bucket spacing along belt/chain']
        ]
      },
      {
        id: 'pp-mh-pow',
        subject: 'power-plant',
        topics: ['pp-mat-handling'],
        category: '2d',
        measure: 'other',
        title: 'Bucket Elevator Lifting Power',
        latex: String.raw`P = W v_e = \dot{m} h`,
        fallbackHtml: 'P = W v<sub>e</sub> = m&#775; h',
        legend: [
          ['W, v<sub>e</sub>', 'total carried load weight on belt and elevator speed'],
          ['m&#775;, h', 'weight flow rate (N/s for W, or lb/min ÷ 33,000 for HP) and vertical lift h']
        ]
      },

      // ==================== AC & DC MACHINERY (Pages 37–38, 21 cards) ====================
      {
        id: 'pp-el-ohm',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Ohm\'s Law (DC Circuits)',
        latex: String.raw`E = IR`,
        fallbackHtml: 'E = I R',
        legend: [
          ['E, I, R', 'voltage (V), current (A), and resistance (&Omega;)'],
          ['Networks', 'series: R<sub>t</sub> = &Sigma;R<sub>i</sub> | parallel: 1/R<sub>t</sub> = &Sigma;(1/R<sub>i</sub>)']
        ]
      },
      {
        id: 'pp-el-pow',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Electrical Power (Resistive / DC)',
        latex: String.raw`P = IE = I^2 R = \frac{E^2}{R}`,
        fallbackHtml: 'P = I E = I² R = E² / R',
        legend: [
          ['P', 'electrical power in Watts (1 kW = 1000 W)'],
          ['Total power', 'P<sub>t</sub> = P<sub>1</sub> + P<sub>2</sub> + &hellip; ALWAYS adds in series or parallel']
        ]
      },
      {
        id: 'pp-el-res',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Conductor Wire Resistance',
        latex: String.raw`R = \frac{\rho L}{A}`,
        fallbackHtml: 'R = &rho; L / A',
        legend: [
          ['&rho;, L, A', 'resistivity, conductor length, and cross-section area (vol. V = AL; G = 1/R)'],
          ['Cable insulation', 'R<sub>ins</sub> = [&rho; / (2&pi;L)] ln(r<sub>o</sub> / r<sub>i</sub>)']
        ]
      },
      {
        id: 'pp-el-cm',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'area',
        title: 'Circular Mils Wire Area',
        latex: String.raw`CM = d^2`,
        fallbackHtml: 'CM = d²',
        legend: [
          ['d', 'round wire diameter in mils (1 inch = 1,000 mils)'],
          ['CM', 'area of circle with diameter 1 mil = 1 CM (eliminates &pi;/4 factor)']
        ]
      },
      {
        id: 'pp-el-temp',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Conductor Resistance vs. Temperature',
        latex: String.raw`R_2 = R_1\big[1 + \alpha(t_2 - t_1)\big]`,
        fallbackHtml: 'R<sub>2</sub> = R<sub>1</sub>[1 + &alpha;(t<sub>2</sub> &minus; t<sub>1</sub>)]',
        legend: [
          ['&alpha;', 'temperature coefficient of resistance at reference temp t<sub>1</sub> (/&deg;C)'],
          ['R<sub>1</sub>, R<sub>2</sub>', 'conductor resistance at temperatures t<sub>1</sub> and t<sub>2</sub>']
        ]
      },
      {
        id: 'pp-el-emf',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Generator Generated EMF',
        latex: String.raw`E = \frac{PNZ\Phi}{60a}`,
        fallbackHtml: 'E = (P N Z &Phi;) / (60 a)',
        legend: [
          ['P, N, Z', 'magnetic poles, speed (rpm), and total armature conductors (coils N<sub>c</sub> = Z/2)'],
          ['&Phi;, a', 'flux per pole in Webers (1 Wb = 10<sup>8</sup> maxwells) and parallel paths a']
        ]
      },
      {
        id: 'pp-el-paths',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Armature Parallel Paths (Lap Winding)',
        latex: String.raw`a_{\text{lap}} = mP`,
        fallbackHtml: 'a<sub>lap</sub> = m P',
        legend: [
          ['m, P', 'winding plex (simplex m = 1, duplex m = 2) and number of poles (brushes = P)'],
          ['Pitch', 'Y<sub>b</sub> = Y<sub>f</sub> &plusmn; 2m (+ progressive, &minus; retrogressive); high-current winding']
        ]
      },
      {
        id: 'pp-el-wave',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Armature Parallel Paths (Wave Winding)',
        latex: String.raw`a_{\text{wave}} = 2m`,
        fallbackHtml: 'a<sub>wave</sub> = 2m',
        legend: [
          ['m', 'winding plex (independent of pole count P; brushes = 2; high-voltage winding)'],
          ['Pitch', 'average pitch Y = (Z &plusmn; 2m)/P = (Y<sub>b</sub> + Y<sub>f</sub>)/2 (must be an integer)']
        ]
      },
      {
        id: 'pp-el-shunt-e',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Shunt DC Generator EMF Equation',
        latex: String.raw`E = V_L + I_a R_a'`,
        fallbackHtml: 'E = V<sub>L</sub> + I<sub>a</sub> R<sub>a</sub>\'',
        legend: [
          ['V<sub>L</sub>', 'terminal load voltage (I<sub>L</sub> = P<sub>L</sub>/V<sub>L</sub>, I<sub>sh</sub> = V<sub>L</sub>/R<sub>sh</sub>)'],
          ["R<sub>a</sub>'", 'total armature circuit resistance R<sub>a</sub> + R<sub>ip</sub> + R<sub>cw</sub>']
        ]
      },
      {
        id: 'pp-el-shunt-i',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Shunt DC Generator Current Split',
        latex: String.raw`I_a = I_L + I_{sh}`,
        fallbackHtml: 'I<sub>a</sub> = I<sub>L</sub> + I<sub>sh</sub>',
        legend: [
          ['I<sub>a</sub>', 'armature current (generated power P<sub>g</sub> = E I<sub>a</sub>)'],
          ['Series / Sep.', 'series &amp; separately excited generators have I<sub>a</sub> = I<sub>L</sub>']
        ]
      },
      {
        id: 'pp-el-lshunt',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Long-Shunt Compound Generator EMF',
        latex: String.raw`E = V_L + I_a(R_a' + R_{se})`,
        fallbackHtml: 'E = V<sub>L</sub> + I<sub>a</sub>(R<sub>a</sub>\' + R<sub>se</sub>)',
        legend: [
          ['Long-shunt', 'I<sub>se</sub> = I<sub>a</sub> and I<sub>sh</sub> = V<sub>L</sub> / R<sub>sh</sub>'],
          ['Short-shunt', 'E = V<sub>L</sub> + I<sub>a</sub>R<sub>a</sub>\' + I<sub>se</sub>R<sub>se</sub> with I<sub>sh</sub> = (V<sub>L</sub> + I<sub>se</sub>R<sub>se</sub>)/R<sub>sh</sub>']
        ]
      },
      {
        id: 'pp-el-eff',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Generator Efficiency',
        latex: String.raw`e = \frac{P_L}{P_L + P_{\text{losses}}}`,
        fallbackHtml: 'e = P<sub>L</sub> / (P<sub>L</sub> + P<sub>losses</sub>)',
        legend: [
          ['Losses', 'P<sub>a</sub> = I<sub>a</sub>²R<sub>a</sub>, P<sub>b</sub> = I<sub>a</sub>V<sub>b</sub>, P<sub>core</sub> = P<sub>eddy</sub> + P<sub>hys</sub>, P<sub>f</sub> = I<sub>sh</sub>²R<sub>sh</sub> + I<sub>se</sub>²R<sub>se</sub>'],
          ['Stray load', 'P<sub>SL</sub> = 1% of output for machines &ge; 150 kW']
        ]
      },
      {
        id: 'pp-el-emax',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Generator Maximum Efficiency',
        latex: String.raw`e_{\max} = \frac{P_L}{P_L + 2P_k}`,
        fallbackHtml: 'e<sub>max</sub> = P<sub>L</sub> / (P<sub>L</sub> + 2 P<sub>k</sub>)',
        legend: [
          ['Condition', 'occurs when variable copper loss (I<sub>a</sub>²R<sub>a</sub>) equals constant loss P<sub>k</sub>'],
          ['P<sub>k</sub>', 'constant losses (core + friction/windage + shunt-field losses)']
        ]
      },
      {
        id: 'pp-el-vr',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Generator Percent Voltage Regulation',
        latex: String.raw`\%VR = \frac{V_{NL} - V_{FL}}{V_{FL}}\times 100`,
        fallbackHtml: '%VR = [(V<sub>NL</sub> &minus; V<sub>FL</sub>) / V<sub>FL</sub>] &times; 100',
        legend: [
          ['V<sub>NL</sub>, V<sub>FL</sub>', 'no-load and full-load terminal voltages'],
          ['Lower %VR', 'indicates stiffer, more stable terminal voltage under load']
        ]
      },
      {
        id: 'pp-el-droop',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Parallel DC Generator Voltage Droop Slope',
        latex: String.raw`\frac{\Delta V}{\Delta I} = \frac{\%VR \cdot V_{FL}}{100\,I_{FL}}`,
        fallbackHtml: '&Delta;V / &Delta;I = (%VR &middot; V<sub>FL</sub>) / (100 I<sub>FL</sub>)',
        legend: [
          ['Paralleling', 'I<sub>t</sub> = I<sub>a</sub> + I<sub>b</sub>, &Delta;I = &Delta;I<sub>a</sub> + &Delta;I<sub>b</sub>, V<sub>bus,new</sub> = V<sub>bus</sub> &mp; &Delta;V'],
          ['Requirements', 'same polarity and matched bus voltage before closing breaker']
        ]
      },
      {
        id: 'pp-el-eb',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Motor Back EMF',
        latex: String.raw`E_b = \frac{PNZ\Phi}{60a}`,
        fallbackHtml: 'E<sub>b</sub> = (P N Z &Phi;) / (60 a)',
        legend: [
          ['E<sub>b</sub>', 'counter-emf induced in spinning motor armature opposing supply V<sub>s</sub>'],
          ['P<sub>d</sub>', 'mechanical power developed in armature: P<sub>d</sub> = E<sub>b</sub> I<sub>a</sub>']
        ]
      },
      {
        id: 'pp-el-torque',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Motor Electromagnetic Torque',
        latex: String.raw`T = \frac{PZ\Phi I_a}{2\pi a} = 9.55\frac{P_d}{N}`,
        fallbackHtml: 'T = (P Z &Phi; I<sub>a</sub>)/(2&pi;a) = 9.55 P<sub>d</sub> / N',
        legend: [
          ['9.55', '60 / (2&pi;) outputs torque T in N&middot;m with P<sub>d</sub> in Watts and N in rpm'],
          ['Proportionality', 'T &prop; &Phi; I<sub>a</sub> (strong starting torque in series motors: T &prop; I<sub>a</sub>²)']
        ]
      },
      {
        id: 'pp-el-hp',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Motor Brake Horsepower (Pony Brake)',
        latex: String.raw`HP = \frac{2\pi T N}{33,000}`,
        fallbackHtml: 'HP = (2&pi; T N) / 33,000',
        legend: [
          ['T, N', 'brake torque in ft&middot;lb and shaft speed in rpm (1 HP = 33,000 ft&middot;lb/min)'],
          ['Pony brake', 'T = (scale reading &minus; dead weight) &times; brake arm length']
        ]
      },
      {
        id: 'pp-el-mvolt',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Motor Armature Voltage Equation',
        latex: String.raw`E_b = V_s - I_a R_a'`,
        fallbackHtml: 'E<sub>b</sub> = V<sub>s</sub> &minus; I<sub>a</sub> R<sub>a</sub>\'',
        legend: [
          ['Shunt / Series', 'shunt: I<sub>m</sub> = I<sub>a</sub> + I<sub>sh</sub> | series: E<sub>b</sub> = V<sub>s</sub> &minus; I<sub>a</sub>(R<sub>a</sub>\' + R<sub>se</sub>)'],
          ['Efficiency', 'e = P<sub>out</sub> / P<sub>in</sub> = (P<sub>in</sub> &minus; P<sub>losses</sub>) / P<sub>in</sub> with P<sub>in</sub> = V<sub>s</sub> I<sub>m</sub>']
        ]
      },
      {
        id: 'pp-el-start',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Motor Starting Rheostat Resistance',
        latex: String.raw`R = \frac{V_s}{I_{as}} - R_a'`,
        fallbackHtml: 'R = (V<sub>s</sub> / I<sub>as</sub>) &minus; R<sub>a</sub>\'',
        legend: [
          ['At start', 'motor speed N = 0 &rarr; E<sub>b</sub> = 0 &rarr; I<sub>as</sub> = V<sub>s</sub> / (R<sub>a</sub>\' + R)'],
          ['R', 'external starting resistance (&Omega;) limiting safe inrush current I<sub>as</sub>']
        ]
      },
      {
        id: 'pp-el-nr',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Motor Percent Speed Regulation (%NR)',
        latex: String.raw`\%NR = \frac{N_{NL} - N_{FL}}{N_{FL}}\times 100`,
        fallbackHtml: '%NR = [(N<sub>NL</sub> &minus; N<sub>FL</sub>) / N<sub>FL</sub>] &times; 100',
        legend: [
          ['N<sub>NL</sub>, N<sub>FL</sub>', 'no-load speed and full-load speed (rpm)'],
          ['Shunt vs. Series', 'shunt motor has low %NR (nearly constant speed); series motor runs away at no load']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-rf-wc': { W_c: 'c1', h_2: 'c2', h_1: 'c4' },
      'pp-rf-re': { RE: 'c1', h_1: 'c2', h_4: 'c4' },
      'pp-rf-qr': { Q_R: 'c1', h_2: 'c2', h_3: 'c4' },
      'pp-rf-cop': { COP: 'c1', RE: 'c2', W_c: 'c4' },
      'pp-rf-kwton': { COP: 'c1' },
      'pp-rf-eer': { EER: 'c1', COP: 'c2' },
      'pp-rf-copc': { COP_c: 'c1', T_1: 'c2', T_2: 'c4' },
      'pp-rf-coph': { COP_H: 'c1', COP_c: 'c2' },
      'pp-rf-sh': { SH: 'c1', t_1: 'c2' },
      'pp-rf-sc': { SC: 'c1', t_3: 'c2' },
      'pp-rf-prod': { Q: 'c1', L_p: 'c2', t_f: 'c4' },
      'pp-rf-casc-p2': { P_2: 'c1', P_1: 'c2', P_6: 'c4' },
      'pp-rf-casc-bal': { m_5: 'c1', m_1: 'c2' },
      'pp-rf-casc-cop': { COP: 'c1', W_1: 'c2', W_2: 'c4' },
      'pp-rf-gas-re': { RE: 'c1', T_1: 'c2', T_4: 'c4' },
      'pp-rf-gas-wnet': { W_net: 'c1', W_c: 'c2', W_E: 'c4' },
      'pp-ac-w': { W: 'c1', P_v: 'c2', P_t: 'c4' },
      'pp-ac-rh': { RH: 'c1', P_v: 'c2' },
      'pp-ac-v': { v: 'c1', t_db: 'c2', P_v: 'c4' },
      'pp-ac-h': { h: 'c1', t_db: 'c2', W: 'c4' },
      'pp-ac-mix': { m_1: 'c1', m_2: 'c2', h_3: 'c4' },
      'pp-ac-bfc': { BF_C: 'c1', t_b: 'c2', t_a: 'c4' },
      'pp-ac-cf': { CF: 'c1', BF: 'c2' },
      'pp-ac-qt': { Q_t: 'c1', m_a: 'c2' },
      'pp-ac-qs': { Q_s: 'c1', t_2: 'c2', t_1: 'c4' },
      'pp-ac-ql': { Q_L: 'c1', W_2: 'c2', W_1: 'c4' },
      'pp-ac-shr': { SHR: 'c1', Q_s: 'c2', Q_L: 'c4' },
      'pp-ac-recirc-mix': { m_o: 'c1', m_r: 'c2', h_4: 'c4' },
      'pp-ac-recirc-qre': { Q_RE: 'c1', h_4: 'c2', h_1: 'c4' },
      'pp-ac-qv': { Q_v: 'c1', m_o: 'c2', h_3: 'c4' },
      'pp-ct-range': { t_A: 'c1', t_B: 'c2' },
      'pp-ct-appr': { t_B: 'c1', t_wb1: 'c2' },
      'pp-ct-eff': { e: 'c1', t_A: 'c2', t_wb1: 'c4' },
      'pp-ct-bal': { m_A: 'c1', m_1: 'c2' },
      'pp-ct-mmw': { m_mw: 'c1', W_2: 'c2', W_1: 'c4' },
      'pp-ct-vmw': { EL: 'c1', BL: 'c2', DL: 'c4' },
      'pp-ct-coc': { COC: 'c1' },
      'pp-ct-bl': { BL: 'c1', EL: 'c2', COC: 'c4' },
      'pp-ev-mass': { m_1: 'c1', m_2: 'c2', m_v: 'c4' },
      'pp-ev-solids': { x_1: 'c1', x_2: 'c2', m_1: 'c4' },
      'pp-ev-enth': { m_s: 'c1', m_v: 'c2', m_2: 'c4' },
      'pp-ev-cal': { Q: 'c1', U: 'c2', A: 'c4' },
      'pp-ev-se': { SE: 'c1', m_v: 'c2', m_s: 'c4' },
      'pp-dr-gw': { m_GW: 'c1', m_M: 'c2', m_BD: 'c4' },
      'pp-dr-m': { M: 'c1', R: 'c2' },
      'pp-dr-r': { R: 'c1', M: 'c2' },
      'pp-dr-bd': { m_BD: 'c1', M: 'c2', R: 'c4' },
      'pp-dr-mr': { m_R: 'c1', m_a: 'c2' },
      'pp-dr-qsup': { Q_sup: 'c1', h_2: 'c2', h_1: 'c4' },
      'pp-dr-eff': { e: 'c1', Q_sup: 'c2' },
      'pp-pi-sched': { P: 'c1', S: 'c2' },
      'pp-pi-tmin': { t_min: 'c1', P: 'c2', D: 'c4' },
      'pp-pi-diam': { D: 'c1', Q: 'c2', v: 'c4' },
      'pp-mh-pneu': { SG: 'c1', d_in: 'c2' },
      'pp-mh-belt': { HP: 'c1', C: 'c2', h: 'c4' },
      'pp-mh-ca': { CA: 'c1', V_B: 'c2', b: 'c4' },
      'pp-mh-pow': { P: 'c1', W: 'c2', h: 'c4' },
      'pp-el-ohm': { E: 'c1', I: 'c2', R: 'c4' },
      'pp-el-pow': { P: 'c1', I: 'c2', E: 'c4' },
      'pp-el-res': { R: 'c1', L: 'c2', A: 'c4' },
      'pp-el-cm': { CM: 'c1', d: 'c2' },
      'pp-el-temp': { R_2: 'c1', R_1: 'c2' },
      'pp-el-emf': { E: 'c1', N: 'c2', a: 'c4' },
      'pp-el-paths': { m: 'c1', P: 'c2' },
      'pp-el-wave': { m: 'c1' },
      'pp-el-shunt-e': { E: 'c1', V_L: 'c2', I_a: 'c4' },
      'pp-el-shunt-i': { I_a: 'c1', I_L: 'c2', I_sh: 'c4' },
      'pp-el-lshunt': { E: 'c1', V_L: 'c2', R_se: 'c4' },
      'pp-el-eff': { e: 'c1', P_L: 'c2' },
      'pp-el-emax': { P_L: 'c1', P_k: 'c2' },
      'pp-el-vr': { V_NL: 'c1', V_FL: 'c2' },
      'pp-el-droop': { V_FL: 'c1', I_FL: 'c2' },
      'pp-el-eb': { E_b: 'c1', N: 'c2', a: 'c4' },
      'pp-el-torque': { T: 'c1', P_d: 'c2', N: 'c4' },
      'pp-el-hp': { HP: 'c1', T: 'c2', N: 'c4' },
      'pp-el-mvolt': { E_b: 'c1', V_s: 'c2', I_a: 'c4' },
      'pp-el-start': { R: 'c1', V_s: 'c2', I_as: 'c4' },
      'pp-el-nr': { N_NL: 'c1', N_FL: 'c2' }
    },
    breakdowns: {
      'pp-rf-wc': { latex: String.raw`W_c = m(h_2 - h_1)\quad(\text{adiabatic compression } 1\to 2)`, fallback: 'Work added to compress low-pressure vapor to high-pressure hot gas' },
      'pp-rf-re': { latex: String.raw`RE = m(h_1 - h_4)\quad(\text{boiling at low pressure } 4\to 1)`, fallback: 'Cooling effect absorbed in evaporator (divide kW by 3.516 for TR)' },
      'pp-rf-qr': { latex: String.raw`Q_R = m(h_2 - h_3) = RE + W_c`, fallback: 'Condenser dumps both room cooling load and compressor work' },
      'pp-rf-cop': { latex: String.raw`COP = \frac{\text{cooling } (h_1 - h_4)}{\text{work in } (h_2 - h_1)}`, fallback: 'Ratio of desired cooling effect to electrical/shaft work input' },
      'pp-rf-kwton': { latex: String.raw`\frac{\text{kW}}{\text{TON}} = \frac{3.516\text{ kW/TR}}{COP}`, fallback: 'Lower kW/TON means a more energy-efficient chiller' },
      'pp-rf-eer': { latex: String.raw`EER = \frac{3.412\text{ Btu/hr}}{1\text{ W}} \times COP`, fallback: 'Standard US air-conditioner efficiency rating directly proportional to COP' },
      'pp-rf-copc': { latex: String.raw`COP_c = \frac{T_{\text{evap}}}{T_{\text{cond}} - T_{\text{evap}}}\quad(\text{absolute K or }{}^\circ\text{R})`, fallback: 'Theoretical maximum COP between two constant-temperature reservoirs' },
      'pp-rf-coph': { latex: String.raw`COP_H = \frac{T_2}{T_2 - T_1} = \frac{T_1}{T_2 - T_1} + 1 = COP_c + 1`, fallback: 'Heat pump delivers both cold-side heat and compressor input (+1)' },
      'pp-rf-sh': { latex: String.raw`SH = t_{\text{suction}} - t_{\text{sat,evap}} \ge 0`, fallback: 'Extra vapor heating past saturated vapor guarantees dry suction' },
      'pp-rf-sc': { latex: String.raw`SC = t_{\text{sat,cond}} - t_{\text{liquid out}} \ge 0`, fallback: 'Cooling liquid below condensation temp reduces flash gas at valve' },
      'pp-rf-prod': { latex: String.raw`Q = \underbrace{mC_1(t_1 - t_f)}_{\text{above } t_f} + \underbrace{mL_p}_{\text{freeze}} + \underbrace{mC_2(t_f - t_2)}_{\text{below } t_f}`, fallback: 'Three-part load splits sensible cooling around the latent freezing plateau' },
      'pp-rf-casc-p2': { latex: String.raw`\frac{P_2}{P_1} = \frac{P_6}{P_2} \implies P_2 = \sqrt{P_1 P_6}`, fallback: 'Equalizes pressure ratios across lower and upper cascade loops' },
      'pp-rf-casc-bal': { latex: String.raw`Q_{\text{cond,low}} = Q_{\text{evap,high}} \implies \frac{m_5}{m_1} = \frac{h_2 - h_3}{h_5 - h_8}`, fallback: 'Solves the ratio of upper-loop to lower-loop refrigerant mass flows' },
      'pp-rf-casc-cop': { latex: String.raw`COP = \frac{Q_{A,\text{low}}}{W_{\text{comp 1}} + W_{\text{comp 2}}}`, fallback: 'Low-stage cooling divided by sum of both cascade compressors' },
      'pp-rf-gas-re': { latex: String.raw`RE = mC_p(T_1 - T_4)\quad(\text{sensible gas warming})`, fallback: 'Non-condensing gas absorbs heat sensibly from T4 up to T1' },
      'pp-rf-gas-wnet': { latex: String.raw`W_{\text{net}} = W_{\text{compressor}} - W_{\text{expander}}`, fallback: 'Turbine expander recovers part of compressor work on the same shaft' },
      'pp-ac-w': { latex: String.raw`W = \underbrace{\frac{18.015}{28.97}}_{0.622}\cdot\frac{P_v}{P_t - P_v}`, fallback: 'Mass of water vapor per kg of dry air from ideal-gas partial pressures' },
      'pp-ac-rh': { latex: String.raw`RH = \frac{P_v}{P_{\text{sat}}(t_{db})}\times 100\%`, fallback: 'Actual vapor pressure divided by saturated vapor pressure at same t_db' },
      'pp-ac-v': { latex: String.raw`v = \frac{R_a T}{P_a} = \frac{R_a(t_{db} + 273)}{P_t - P_v}`, fallback: 'Ideal gas law applied to dry-air partial pressure Pa = Pt − Pv' },
      'pp-ac-h': { latex: String.raw`h = \underbrace{C_p t_{db}}_{\text{dry air}} + \underbrace{W h_g}_{\text{water vapor}}`, fallback: 'Total moist-air enthalpy per kg of dry air' },
      'pp-ac-mix': { latex: String.raw`h_3 = \frac{m_1 h_1 + m_2 h_2}{m_1 + m_2}`, fallback: 'Mass-weighted average enthalpy of two adiabatically mixed airstreams' },
      'pp-ac-bfc': { latex: String.raw`BF_C = \frac{t_{\text{out}} - t_{\text{coil}}}{t_{\text{in}} - t_{\text{coil}}} \in [0, 1]`, fallback: 'Smaller bypass factor means closer approach to coil surface temp' },
      'pp-ac-cf': { latex: String.raw`CF + BF = 1 \implies CF = \frac{t_a - t_b}{t_a - t_{\text{coil}}}`, fallback: 'Complement of bypass factor (share of air contacting coil fins)' },
      'pp-ac-qt': { latex: String.raw`Q_t = m_a(h_a - h_b) = Q_s + Q_L`, fallback: 'Total enthalpy drop across cooling coil captures both sensible and latent heat' },
      'pp-ac-qs': { latex: String.raw`Q_s = m_s C_{pa}(t_{\text{room}} - t_{\text{supply}})`, fallback: 'Horizontal move on psychrometric chart at constant humidity W' },
      'pp-ac-ql': { latex: String.raw`Q_L = m_s(2442)(W_{\text{room}} - W_{\text{supply}})`, fallback: 'Vertical moisture removal component on psychrometric chart' },
      'pp-ac-shr': { latex: String.raw`SHR = \frac{Q_s}{Q_{\text{total}}} = \frac{Q_s}{Q_s + Q_L}`, fallback: 'Pure sensible cooling has SHR = 1; humid spaces have lower SHR' },
      'pp-ac-recirc-mix': { latex: String.raw`h_4 = \frac{m_o h_3 + m_r h_2}{m_o + m_r}`, fallback: 'Mixed air enthalpy entering AHU coil sits between return (2) and outside (3)' },
      'pp-ac-recirc-qre': { latex: String.raw`Q_{RE} = m_s(h_4 - h_1) = Q_v + Q_{\text{room}}`, fallback: 'Total refrigeration coil capacity cooling mixed air (4) to supply (1)' },
      'pp-ac-qv': { latex: String.raw`Q_v = m_o(h_3 - h_1)`, fallback: 'Share of coil capacity spent conditioning fresh outside ventilation air' },
      'pp-ct-range': { latex: String.raw`\text{Range} = t_{\text{hot in}} - t_{\text{cold out}}`, fallback: 'Total degrees of cooling achieved across the cooling tower' },
      'pp-ct-appr': { latex: String.raw`\text{Approach} = t_{\text{cold out}} - t_{\text{wet-bulb in}} > 0`, fallback: 'Closer approach to wet-bulb requires a larger, taller cooling tower' },
      'pp-ct-eff': { latex: String.raw`e = \frac{\text{Range}}{\text{Range} + \text{Approach}}\times 100\%`, fallback: 'Actual water cooling divided by theoretical maximum cooling down to twb1' },
      'pp-ct-bal': { latex: String.raw`Q_{\text{water lost}} = Q_{\text{air gained}} \implies m_A C_{pw}\Delta t_w = m_1\Delta h_{\text{air}}`, fallback: 'Sensible cooling of water equals enthalpy rise of moist tower air' },
      'pp-ct-mmw': { latex: String.raw`m_{mw} = m_1(W_{\text{air out}} - W_{\text{air in}})`, fallback: 'Water evaporated into tower air stream must be replenished as make-up' },
      'pp-ct-vmw': { latex: String.raw`\dot{V}_{mw} = \underbrace{EL}_{\text{evap}} + \underbrace{BL}_{\text{blowdown}} + \underbrace{DL}_{\text{drift}}`, fallback: 'Total fresh make-up replaces evaporation, mineral purge, and entrained droplets' },
      'pp-ct-coc': { latex: String.raw`COC = \frac{TDS_{\text{basin}}}{TDS_{\text{makeup}}} > 1`, fallback: 'Measures mineral build-up ratio in recirculating cooling water' },
      'pp-ct-bl': { latex: String.raw`BL = \frac{EL}{COC - 1}\quad(\text{higher } COC \implies \text{less blowdown water wasted})`, fallback: 'Steady solids balance with zero drift sets blowdown directly from EL and COC' },
      'pp-ev-mass': { latex: String.raw`\text{Feed } (m_1) = \text{Thick liquor } (m_2) + \text{Vapor } (m_v)`, fallback: 'Total mass conservation across a steady single-effect evaporator' },
      'pp-ev-solids': { latex: String.raw`x_v = 0 \implies m_2 = m_1\left(\frac{x_1}{x_2}\right)`, fallback: 'Non-volatile solids stay completely in liquid product stream' },
      'pp-ev-enth': { latex: String.raw`\text{Energy In } (m_1 h_1 + m_s h_g) = \text{Energy Out } (m_v h_v + m_s h_f + m_2 h_2)`, fallback: 'Solves required heating steam ms from feed, vapor, and product enthalpies' },
      'pp-ev-cal': { latex: String.raw`A = \frac{m_s h_{fg}}{U(T_s - T)}`, fallback: 'Sizes evaporator heat-transfer surface area A from steam duty' },
      'pp-ev-se': { latex: String.raw`SE = \frac{\text{vapor boiled } m_v}{\text{heating steam } m_s}`, fallback: 'Each added evaporator effect multiplies steam economy roughly by +1' },
      'pp-dr-gw': { latex: String.raw`m_{GW} = m_{\text{water}} + m_{\text{bone-dry solid}}`, fallback: 'Every wet product decomposes into removable moisture plus dry solids' },
      'pp-dr-m': { latex: String.raw`M = \frac{m_M}{m_M + m_{BD}} = \frac{R}{1 + R}`, fallback: 'Wet-basis moisture fraction is always smaller than dry-basis regain R' },
      'pp-dr-r': { latex: String.raw`R = \frac{m_M}{m_{GW} - m_M} = \frac{M}{1 - M}`, fallback: 'Dry-basis moisture regain is always larger than wet-basis fraction M' },
      'pp-dr-bd': { latex: String.raw`m_{BD4} = m_{BD5} \implies m_{GW5} = m_{GW4}\left(\frac{1 - M_4}{1 - M_5}\right)`, fallback: 'Constant bone-dry weight cleanly computes final dried weight m_GW5' },
      'pp-dr-mr': { latex: String.raw`m_R = m_{GW4} - m_{GW5} = m_a(W_3 - W_2)`, fallback: 'Water evaporated from wet solid equals moisture gained by drying air' },
      'pp-dr-qsup': { latex: String.raw`Q_{\text{sup}} = m_a(h_2 - h_1)\quad(\text{sensible heating } W_1 = W_2)`, fallback: 'Heat required in air preheater before air enters drying chamber' },
      'pp-dr-eff': { latex: String.raw`e = \frac{Q_{\text{material}}}{Q_{\text{sup}}}\times 100\%`, fallback: 'Percentage of heater input usefully absorbed by the drying material' },
      'pp-pi-sched': { latex: String.raw`\text{SCHED} = 1000\left(\frac{P}{S}\right)\quad(P, S\text{ in psi})`, fallback: 'Standardized wall-thickness class matching pressure-to-stress ratio' },
      'pp-pi-tmin': { latex: String.raw`t_{\min} = \underbrace{\frac{PD}{2S + yP}}_{\text{pressure wall}} + \underbrace{C}_{\text{corrosion}}`, fallback: 'ASME pressure-piping minimum wall thickness plus corrosion allowance' },
      'pp-pi-diam': { latex: String.raw`Q = \frac{\pi}{4}D^2 v \implies D = \sqrt{\frac{4Q}{\pi v}}`, fallback: 'Solves required circular pipe ID directly from flow rate and velocity' },
      'pp-mh-pneu': { latex: String.raw`v_{\text{fpm}} = 15,000\left(\frac{SG}{SG + 1}\right)\sqrt{d_{\text{in}}}`, fallback: 'Heavier (larger SG) and coarser (larger d) particles need faster air' },
      'pp-mh-belt': { latex: String.raw`HP = \underbrace{0.4}_{\text{idle}} + \underbrace{\frac{\dot{m}}{2000}}_{\text{tons/h}}\left(\text{horizontal} + \text{lift}\right)`, fallback: 'Empirical belt conveyor horsepower combining idle, haul, and lift terms' },
      'pp-mh-ca': { latex: String.raw`CA = V_B \times \left(\frac{v}{b}\right)`, fallback: 'Bucket volume multiplied by number of buckets passing per unit time' },
      'pp-mh-pow': { latex: String.raw`P = W v_e = \dot{m} h`, fallback: 'Vertical lifting power equals weight flow rate times elevation rise' },
      'pp-el-ohm': { latex: String.raw`E = IR \iff I = \frac{E}{R} \iff R = \frac{E}{I}`, fallback: 'Linear relationship linking voltage, current, and resistance' },
      'pp-el-pow': { latex: String.raw`P = IE = I^2 R = \frac{E^2}{R}`, fallback: 'Substitute Ohm\'s law to compute power from any two of E, I, R' },
      'pp-el-res': { latex: String.raw`R = \rho\frac{L}{A}\quad(\text{longer } L \uparrow R,\;\text{thicker } A \downarrow R)`, fallback: 'Electrical resistance scales with wire length and inversely with area' },
      'pp-el-cm': { latex: String.raw`1\text{ in} = 1000\text{ mil} \implies CM = (d_{\text{mils}})^2`, fallback: 'Standard AWG wire-area unit avoiding π/4 conversions' },
      'pp-el-temp': { latex: String.raw`\Delta R = R_1 \alpha \Delta t \implies R_2 = R_1(1 + \alpha\Delta t)`, fallback: 'Metallic winding resistance increases linearly with temperature rise' },
      'pp-el-emf': { latex: String.raw`E = \frac{PNZ\Phi}{60a} = k N \Phi`, fallback: 'Induced armature voltage scales with speed N and pole flux Φ' },
      'pp-el-paths': { latex: String.raw`\text{Lap winding: } a = mP\quad(\text{many parallel paths} \to \text{high current})`, fallback: 'Parallel paths grow with pole count P and plex m' },
      'pp-el-wave': { latex: String.raw`\text{Wave winding: } a = 2m\quad(\text{series coils} \to \text{high voltage})`, fallback: 'Parallel paths stay at 2m regardless of pole count P' },
      'pp-el-shunt-e': { latex: String.raw`E = V_L + I_a R_a' > V_L\quad(\text{generator pushes current out})`, fallback: 'Generated emf overcomes internal armature voltage drop to supply VL' },
      'pp-el-shunt-i': { latex: String.raw`I_a = I_L + I_{sh}\quad\left(I_{sh} = \frac{V_L}{R_{sh}}\right)`, fallback: 'Armature supplies both external load current and shunt field excitation' },
      'pp-el-lshunt': { latex: String.raw`E = V_L + I_a(R_a' + R_{se})`, fallback: 'Full armature current flows through both armature and series field' },
      'pp-el-eff': { latex: String.raw`e = \frac{P_{\text{out}}}{P_{\text{in}}} = \frac{P_L}{P_L + P_{\text{losses}}}`, fallback: 'Electrical output divided by mechanical shaft input (output + losses)' },
      'pp-el-emax': { latex: String.raw`P_{\text{var}} = P_k \implies P_{\text{losses}} = 2P_k \implies e_{\max} = \frac{P_L}{P_L + 2P_k}`, fallback: 'Peak efficiency occurs when variable copper losses equal constant losses' },
      'pp-el-vr': { latex: String.raw`\%VR = \frac{V_{NL} - V_{FL}}{V_{FL}}\times 100`, fallback: 'Percentage voltage rise when full load is suddenly disconnected' },
      'pp-el-droop': { latex: String.raw`\text{Slope } \frac{\Delta V}{\Delta I} = \frac{V_{NL} - V_{FL}}{I_{FL}} = \frac{\%VR \cdot V_{FL}}{100 I_{FL}}`, fallback: 'Parallel generators divide load shifts inversely to their droop slopes' },
      'pp-el-eb': { latex: String.raw`E_b = \frac{PNZ\Phi}{60a} = k N \Phi`, fallback: 'Motor back emf follows the exact same Faraday law as generator emf' },
      'pp-el-torque': { latex: String.raw`P_d = E_b I_a = T\left(\frac{2\pi N}{60}\right) \implies T = 9.55\frac{P_d}{N}`, fallback: 'Converts armature developed power (W) and rpm into torque (N·m)' },
      'pp-el-hp': { latex: String.raw`HP = \frac{2\pi T N}{33,000}\quad(T\text{ in ft}\cdot\text{lb},\; N\text{ in rpm})`, fallback: 'Measures actual shaft horsepower on a mechanical Pony brake' },
      'pp-el-mvolt': { latex: String.raw`V_s = E_b + I_a R_a' \implies E_b = V_s - I_a R_a'`, fallback: 'Supply voltage exceeds motor back emf by internal armature drop' },
      'pp-el-start': { latex: String.raw`E_b = 0 \implies I_{as} = \frac{V_s}{R_a' + R} \implies R = \frac{V_s}{I_{as}} - R_a'`, fallback: 'External starter resistor prevents massive standstill inrush current' },
      'pp-el-nr': { latex: String.raw`\%NR = \frac{N_{NL} - N_{FL}}{N_{FL}}\times 100`, fallback: 'Percentage speed drop from no-load to full-load shaft torque' }
    },
    notes: {
      'pp-rf-wc': { intuition: 'Ideal compression follows constant entropy (s1 = s2) up to condenser pressure.', trap: 'Divide ideal Wc by compressor efficiency ec when real compression efficiency is given.' },
      'pp-rf-re': { intuition: 'Low-pressure wet refrigerant boils inside the evaporator coil, absorbing room heat.', trap: 'Since expansion valve is isenthalpic (h4 = h3), RE equals m(h1 − h3).' },
      'pp-rf-qr': { intuition: 'Condenser always rejects MORE heat than the evaporator absorbs because compressor work enters the fluid.', trap: 'Check units: QR = RE + Wc requires both RE and Wc in kW (or both in Btu/hr).' },
      'pp-rf-cop': { intuition: 'Higher COP means more cooling per kW of electricity (typical chillers: COP = 3–6).', trap: 'Never confuse COP (cooling/work > 1) with thermal efficiency (< 1).' },
      'pp-rf-kwton': { intuition: 'Quick HVAC plant rule of thumb: COP = 3.516 means exactly 1.0 kW per ton of cooling.', trap: 'Use 3.516 for kW/TON and 4.71 for HP/TON.' },
      'pp-rf-eer': { intuition: 'Window and split AC units quote EER (Btu/hr per Watt) directly from COP.', trap: 'Multiply COP by 3.412 (NOT 3.516).' },
      'pp-rf-copc': { intuition: 'Absolute upper ceiling for any refrigeration system working between T1 and T2.', trap: 'Both T1 and T2 MUST be absolute temperatures (Kelvin or Rankine), never °C.' },
      'pp-rf-coph': { intuition: 'A heat pump delivers compressor work as useful indoor heat in addition to outdoor heat pumped in.', trap: 'Always add +1 to cooling COPc—heat pump COP is always > 1.' },
      'pp-rf-sh': { intuition: 'Superheating guarantees dry vapor enters the compressor so incompressible liquid droplets cannot wreck valves.', trap: 'Subcooling and superheating are temperature differences (°C or °F, no +273 needed).' },
      'pp-rf-sc': { intuition: 'Subcooling liquid refrigerant shifts state 3 left on the P-h chart, increasing cooling effect RE for free.', trap: 'Subtract actual exit temp t3 from condensing saturation temp t_con.' },
      'pp-rf-prod': { intuition: 'Food/ice freezing crosses three zones: sensible down to tf (C1), flat latent freezing (Lp), and sub-cooling below tf (C2).', trap: 'Water C1 = 4.187 kJ/kg·K above 0 °C, Lp = 335 kJ/kg, C2 = 2.09 kJ/kg·K below 0 °C.' },
      'pp-rf-casc-p2': { intuition: 'Geometric-mean cascade pressure splits compression work evenly between low- and high-temp stages.', trap: 'Requires absolute evaporator P1 and absolute high-stage condenser P6.' },
      'pp-rf-casc-bal': { intuition: 'Lower and upper loops use different refrigerants and ALWAYS carry different mass flow rates m1 ≠ m5.', trap: 'Solve m5 from this cascade heat-exchanger balance before computing upper compressor work W2.' },
      'pp-rf-casc-cop': { intuition: 'Overall cascade COP puts ONLY the useful low-stage evaporator cooling over BOTH compressors.', trap: 'Do NOT include cascade condenser heat transfer in the numerator—it is internal.' },
      'pp-rf-gas-re': { intuition: 'Air-cycle cooling is lightweight and safe for aircraft cabins because air never condenses.', trap: 'Uses constant-pressure specific heat Cp (1.005 kJ/kg·K for air).' },
      'pp-rf-gas-wnet': { intuition: 'Replacing a throttling valve with an expander turbine recovers shaft work and cuts net input.', trap: 'Subtract expander work W_E from compressor work W_c.' },
      'pp-ac-w': { intuition: 'Factor 0.622 is simply the molecular weight ratio of water (18.015) to dry air (28.97).', trap: 'Keep Pv and Pt in identical pressure units; output W is in kg_v/kg_da (× 1000 for g/kg).' },
      'pp-ac-rh': { intuition: 'Air reaches 100% RH at its dew-point temperature where Pv = Psat.', trap: 'Do not confuse RH = Pv/Psat with degree of saturation μ = W/Wsat.' },
      'pp-ac-v': { intuition: 'Always referenced per kg of DRY air so mass flow m_a = V̇/v stays constant even as moisture condenses.', trap: 'Use dry-air partial pressure (Pt − Pv) in the denominator, NOT total pressure Pt.' },
      'pp-ac-h': { intuition: 'Sums dry-air sensible enthalpy and water-vapor enthalpy (including latent heat ~2501.5 kJ/kg).', trap: 'Enter t_db in °C (0 °C reference) and W in kg_v/kg_da (not g/kg).' },
      'pp-ac-mix': { intuition: 'Mixed state 3 sits on the straight tie-line between states 1 and 2 on the psychrometric chart.', trap: 'Use DRY air mass flows m1, m2 (not volumetric flow rates when densities differ).' },
      'pp-ac-bfc': { intuition: 'Measures the fraction of air passing through finned cooling coils without reaching coil temperature.', trap: 'Cooling BF_C = (tb − t_coil)/(ta − t_coil); heating flips signs to (t_coil − tb)/(t_coil − ta).' },
      'pp-ac-cf': { intuition: 'More coil rows increase contact factor CF toward 1 and shrink bypass factor BF toward 0.', trap: 'Both CF and BF stay strictly between 0 and 1.' },
      'pp-ac-qt': { intuition: 'Directly reads total coil cooling capacity from enthalpy difference across the coil.', trap: 'Divide kW by 3.516 to convert to Tons of Refrigeration (TR).' },
      'pp-ac-qs': { intuition: 'Accounts for heat gain raising room dry-bulb temperature (walls, lighting, computers, sensible occupant heat).', trap: 'Keep mass flow m_s in kg_da/s for kW.' },
      'pp-ac-ql': { intuition: 'Accounts for moisture addition from occupants, infiltration, cooking, and humidifiers.', trap: 'Convert humidity ratios W1, W2 from g/kg to kg/kg (÷ 1000) before multiplying by hv = 2442.' },
      'pp-ac-shr': { intuition: 'Fixes the slope of the room condition line on the psychrometric chart.', trap: 'SHR is always between 0 and 1 (typical comfort AC: 0.70–0.85).' },
      'pp-ac-recirc-mix': { intuition: 'Mixing a small share of hot outside air with cool return air slashes cooling tonnage.', trap: 'Always check supply mass conservation ms = mo + mr.' },
      'pp-ac-recirc-qre': { intuition: 'Total refrigeration duty required to cool the mixed stream (4) down to supply condition (1).', trap: 'Uses mixed-air enthalpy h4 (NOT outside air h3 unless 100% outside air).' },
      'pp-ac-qv': { intuition: 'Isolates the cooling penalty imposed solely by bringing in fresh outside ventilation air.', trap: 'Multiplies outside air mass mo (NOT total supply ms) by (h3 − h1).' },
      'pp-ct-range': { intuition: 'Equal to the temperature rise across the plant condenser being served.', trap: 'Range is set by condenser heat load and water flow—not by ambient weather.' },
      'pp-ct-appr': { intuition: 'Key indicator of cooling tower size and thermal performance; typical industrial approach is 3–6 °C.', trap: 'Uses entering air WET-BULB temp twb1 (NEVER dry-bulb temp).' },
      'pp-ct-eff': { intuition: 'Compares actual cooling range against the theoretical maximum drop to ambient wet-bulb.', trap: 'Typical mechanical-draft cooling towers achieve 65%–80% effectiveness.' },
      'pp-ct-bal': { intuition: 'Energy removed from falling hot water transfers into rising unsaturated air via evaporation and convection.', trap: 'When make-up water enthalpy is included, use the full enthalpy balance.' },
      'pp-ct-mmw': { intuition: 'Evaporating roughly 1% of circulating water cools the remaining 99% by about 5.5 °C (10 °F).', trap: 'Keep W1, W2 in kg_v/kg_da (divide g/kg by 1000).' },
      'pp-ct-vmw': { intuition: 'Make-up water replaces all three losses leaving the tower: pure evaporation, mineral blowdown, and windage drift.', trap: 'Drift loss DL is typically 0.1%–0.3% of circulating flow (0.001·V̇_A with eliminators).' },
      'pp-ct-coc': { intuition: 'Evaporation leaves dissolved minerals behind, concentrating TDS until blowdown stabilizes COC.', trap: 'Too high COC causes condenser tube scaling; too low wastes make-up water and chemicals.' },
      'pp-ct-bl': { intuition: 'Running at COC = 5 instead of COC = 2 cuts blowdown water loss by 75%!', trap: 'If drift DL is non-zero, use BL = [EL + (1 − COC)DL] / (COC − 1).' },
      'pp-ev-mass': { intuition: 'Steady-state conservation of total mass entering and leaving an evaporator body.', trap: 'Always solve solids balance first to split m1 into m2 and mv.' },
      'pp-ev-solids': { intuition: 'Since vapor boiled off is pure solvent (xv = 0), solute mass in equals solute mass out.', trap: 'Enter solids concentrations x1, x2 consistently (both decimal fractions or both %).' },
      'pp-ev-enth': { intuition: 'Finds heating steam flow ms needed to preheat feed and boil off vapor mv.', trap: 'When boiling-point elevation Tbpe is given, solution boils at Tv + Tbpe.' },
      'pp-ev-cal': { intuition: 'Heating steam condenses on the shell side releasing latent heat hfg through tube area A.', trap: 'BPE reduces the effective driving temperature difference (Ts − T).' },
      'pp-ev-se': { intuition: 'Single effect boils ~0.8–1.0 kg vapor per kg steam; reusing vapor in N effects approaches SE ≈ N.', trap: 'Do not invert SE: vapor evaporated mv goes on top, heating steam ms on bottom.' },
      'pp-dr-gw': { intuition: 'Every wet feedstock consists of water mass m_M plus unchanging bone-dry solid mass m_BD.', trap: 'Keep all dryer weights strictly anchored to bone-dry mass m_BD.' },
      'pp-dr-m': { intuition: 'Expresses moisture as a fraction of total WET weight.', trap: 'Never subtract wet-basis percentages directly across a dryer—convert via constant m_BD!' },
      'pp-dr-r': { intuition: 'Dry-basis moisture regain R can exceed 100% when water weighs more than dry solids.', trap: 'Double-check whether the problem quotes moisture on wet basis M or dry basis R.' },
      'pp-dr-bd': { intuition: 'Bone-dry mass is invariant from dryer inlet (4) to outlet (5): m_BD4 = m_BD5.', trap: 'Multiply by (1 − M) for wet basis, or divide by (1 + R) for dry basis.' },
      'pp-dr-mr': { intuition: 'Moisture lost by wet solid equals water vapor picked up by the air stream.', trap: 'In an adiabatic dryer h2 = h3; in an isothermal dryer t_db2 = t_db3.' },
      'pp-dr-qsup': { intuition: 'Heating ambient air lowers its relative humidity so it can absorb moisture from the wet solid.', trap: 'Air humidity stays constant across the heater (W1 = W2).' },
      'pp-dr-eff': { intuition: 'Ratio of heat used for actual drying to total heat added in the air preheater.', trap: 'Exhaust air carries away unused sensible heat, keeping typical dryer efficiency 40%–70%.' },
      'pp-pi-sched': { intuition: 'Higher schedule number means thicker pipe wall (keeping outside diameter OD fixed for standard fittings).', trap: 'Both P and S MUST be entered in psi (or identical stress units).' },
      'pp-pi-tmin': { intuition: 'ASME B31 minimum wall thickness equation protecting pipe against hoop stress plus corrosion.', trap: 'Use y = 0.8 for industrial/gas/refrigeration piping; add corrosion allowance C AFTER the fraction.' },
      'pp-pi-diam': { intuition: 'Rearranges continuity Q = (π/4)D²v to pick nominal inside pipe diameter.', trap: 'Convert Q from m³/h or L/s into m³/s before taking the square root.' },
      'pp-mh-pneu': { intuition: 'Minimum vertical air velocity to suspend and convey solid particles pneumatically.', trap: 'Strict English units: d_in in inches yields v_fpm in ft/min.' },
      'pp-mh-belt': { intuition: 'Empirical belt conveyor horsepower combining idle friction, horizontal haul C, and vertical lift h.', trap: 'Check units: ṁ in lbm/hr (divided by 2000 for tons/hr), C and h in feet.' },
      'pp-mh-ca': { intuition: 'Volumetric bulk handling rate of a vertical bucket elevator.', trap: 'Ensure v (m/s) and bucket spacing b (m) share the same length unit.' },
      'pp-mh-pow': { intuition: 'Theoretical lifting power equals weight hoisted per second times vertical elevation h.', trap: 'Divide theoretical power by mechanical drive efficiency to size the motor.' },
      'pp-el-ohm': { intuition: 'Foundation of all DC electrical circuit analysis.', trap: 'Series resistors add directly; parallel resistors add via reciprocals.' },
      'pp-el-pow': { intuition: 'Choose IE, I²R, or E²/R depending on which two quantities are known.', trap: 'Total power Pt = ΣPi ALWAYS sums directly regardless of series or parallel topology.' },
      'pp-el-res': { intuition: 'Long thin wires have high resistance and voltage drop; short thick wires have low resistance.', trap: 'For concentric cable insulation, resistance is logarithmic: [ρ/(2πL)] ln(ro/ri).' },
      'pp-el-cm': { intuition: 'Standard wire-sizing unit in North American/Philippine electrical practice.', trap: 'Convert wire diameter from inches to mils (× 1000) BEFORE squaring.' },
      'pp-el-temp': { intuition: 'Copper and aluminum windings heat up under load, increasing resistance and I²R losses.', trap: 'Ensure α is specified at reference temperature t1.' },
      'pp-el-emf': { intuition: 'Faraday\'s law for DC generators: emf increases linearly with rpm N and pole flux Φ.', trap: 'Flux Φ MUST be in Webers (1 Wb = 10⁸ maxwells) and speed N in rpm.' },
      'pp-el-paths': { intuition: 'Lap winding puts armature coils in mP parallel paths for high-current, low-voltage generators.', trap: 'Number of brush sets equals number of poles P.' },
      'pp-el-wave': { intuition: 'Wave winding puts coils in series to build higher voltage with only 2m parallel paths.', trap: 'Always a = 2m regardless of how many poles P the machine has.' },
      'pp-el-shunt-e': { intuition: 'Generated internal emf E must exceed terminal load voltage VL by internal armature drop Ia·Ra\'.', trap: 'Include interpole and compensating winding resistances in Ra\' = Ra + Rip + Rcw.' },
      'pp-el-shunt-i': { intuition: 'Self-excited shunt generator armature supplies both external load and its own shunt field.', trap: 'For a shunt MOTOR, the current equation flips to Im = Ia + Ish.' },
      'pp-el-lshunt': { intuition: 'Long-shunt places the shunt field across BOTH armature and series field; short-shunt spans armature only.', trap: 'Short-shunt shunt current is Ish = (VL + Ise·Rse)/Rsh, NOT VL/Rsh.' },
      'pp-el-eff': { intuition: 'Includes copper losses (armature + fields), brush contact drop, core iron loss, and stray load loss.', trap: 'Brush loss is Ia·Vb (linear in Ia, typically Vb = 2 V total), NOT Ia²R.' },
      'pp-el-emax': { intuition: 'Variable armature copper loss rises as I² while core/friction losses stay constant; peak efficiency hits where they match.', trap: 'Denominator has 2 Pk (not Pk) because total losses at e_max = Pk + P_var = 2 Pk.' },
      'pp-el-vr': { intuition: 'Measures terminal voltage stability from full load to no load (0% VR = flat-compounded).', trap: 'ALWAYS divide by FULL-LOAD voltage V_FL, never by V_NL.' },
      'pp-el-droop': { intuition: 'Parallel generators share load changes cleanly only if their voltage characteristics droop slightly with load.', trap: 'Generator with flatter droop slope (smaller ΔV/ΔI) picks up a LARGER share of added load.' },
      'pp-el-eb': { intuition: 'Back emf regulates motor armature current automatically: as load slows the motor, Eb drops and Ia rises.', trap: 'Flux Φ must be in Webers and speed N in rpm.' },
      'pp-el-torque': { intuition: 'Electromagnetic torque is proportional to flux times armature current (T ∝ Φ·Ia).', trap: '9.55 = 60/(2π) requires Pd in WATTS (not kW) and N in rpm to give N·m.' },
      'pp-el-hp': { intuition: 'Standard dynamometer formula converting brake torque and rpm into shaft horsepower.', trap: 'Requires English torque T in ft·lb and N in rpm.' },
      'pp-el-mvolt': { intuition: 'Opposite sign from a generator: supply voltage Vs drives current against back emf Eb.', trap: 'Remember: Generator E = VL + Ia·Ra\'; Motor Eb = Vs − Ia·Ra\'.' },
      'pp-el-start': { intuition: 'Because Eb = 0 at zero speed, direct-on-line starting would draw massive current Vs/Ra\' and burn the commutator.', trap: 'Subtract internal armature resistance Ra\' from Vs/I_as.' },
      'pp-el-nr': { intuition: 'Quantifies how well a DC motor holds speed as mechanical shaft load increases.', trap: 'ALWAYS divide by FULL-LOAD speed N_FL, never by N_NL.' }
    },
    examples: {
      'pp-rf-wc': { prompt: 'Refrigerant (0.2 kg/s) compresses from h1 = 400 to h2 = 435 kJ/kg. Find W_c.', given: [['m', '0.2 kg/s'], ['h2 − h1', '35 kJ/kg']], steps: [String.raw`W_c = 0.2(435 - 400) = 7.0\text{ kW}`], results: [{ label: 'W_c', text: '7.0 kW' }] },
      'pp-rf-re': { prompt: 'Refrigerant (0.2 kg/s) evaporates from h4 = 260 to h1 = 400 kJ/kg. Find RE in kW and TR.', given: [['m', '0.2 kg/s'], ['h1 − h4', '140 kJ/kg']], steps: [String.raw`RE = 0.2(400 - 260) = 28.0\text{ kW} = \frac{28.0}{3.516} = 7.96\text{ TR}`], results: [{ label: 'RE', text: '28.0 kW (7.96 TR)' }] },
      'pp-rf-qr': { prompt: 'Chiller absorbs RE = 28 kW with compressor input W_c = 7 kW. Find condenser rejection Q_R.', given: [['RE', '28 kW'], ['Wc', '7 kW']], steps: [String.raw`Q_R = 28 + 7 = 35\text{ kW}`], results: [{ label: 'Q_R', text: '35 kW' }] },
      'pp-rf-cop': { prompt: 'Cycle has RE = 140 kJ/kg and compressor work W_c = 35 kJ/kg. Find COP.', given: [['RE', '140'], ['Wc', '35']], steps: [String.raw`COP = \frac{140}{35} = 4.0`], results: [{ label: 'COP', text: '4.0' }] },
      'pp-rf-kwton': { prompt: 'Chiller operates at COP = 4.0. Find power consumption in kW/TON.', given: [['COP', '4.0']], steps: [String.raw`\frac{\text{kW}}{\text{TON}} = \frac{3.516}{4.0} = 0.879\text{ kW/TON}`], results: [{ label: 'kW/TON', text: '0.879 kW/TON' }] },
      'pp-rf-eer': { prompt: 'Split air conditioner operates at COP = 3.5. Find its EER.', given: [['COP', '3.5']], steps: [String.raw`EER = 3.412(3.5) = 11.94\text{ Btu/(h}\cdot\text{W)}`], results: [{ label: 'EER', text: '11.94' }] },
      'pp-rf-copc': { prompt: 'Reverse Carnot chiller runs between −10 °C (263 K) and 40 °C (313 K). Find COP_c.', given: [['T1', '263 K'], ['T2', '313 K']], steps: [String.raw`COP_c = \frac{263}{313 - 263} = 5.26`], results: [{ label: 'COP_c', text: '5.26' }] },
      'pp-rf-coph': { prompt: 'Reverse Carnot refrigerator has COP_c = 5.26. Find its heat-pump COP_H.', given: [['COP_c', '5.26']], steps: [String.raw`COP_H = 5.26 + 1 = 6.26`], results: [{ label: 'COP_H', text: '6.26' }] },
      'pp-rf-sh': { prompt: 'Vapor enters compressor at t1 = 5 °C from an evaporator at t_evap = −5 °C. Find superheat SH.', given: [['t1', '5 °C'], ['t_evap', '−5 °C']], steps: [String.raw`SH = 5 - (-5) = 10^\circ\text{C}`], results: [{ label: 'Superheat SH', text: '10 °C' }] },
      'pp-rf-sc': { prompt: 'Liquid leaves a 42 °C condenser at t3 = 36 °C. Find subcooling SC.', given: [['t_con', '42 °C'], ['t3', '36 °C']], steps: [String.raw`SC = 42 - 36 = 6^\circ\text{C}`], results: [{ label: 'Subcooling SC', text: '6 °C' }] },
      'pp-rf-prod': { prompt: 'Freeze 10 kg water from 20 °C to −10 °C (C1 = 4.187, Lp = 335, C2 = 2.09). Find Q.', given: [['m', '10 kg'], ['tf', '0 °C']], steps: [String.raw`Q = 10\big[4.187(20) + 335 + 2.09(10)\big] = 4,396.4\text{ kJ}`], results: [{ label: 'Total Q', text: '4,396 kJ' }] },
      'pp-rf-casc-p2': { prompt: 'Cascade system runs between P1 = 100 kPa and P6 = 1600 kPa. Find optimal P2.', given: [['P1', '100 kPa'], ['P6', '1600 kPa']], steps: [String.raw`P_2 = \sqrt{100 \times 1600} = 400\text{ kPa}`], results: [{ label: 'Cascade P2', text: '400 kPa' }] },
      'pp-rf-casc-bal': { prompt: 'Lower loop (m1 = 0.5 kg/s) rejects Δh = 180 kJ/kg to upper loop (Δh = 150 kJ/kg). Find m5.', given: [['m1(h2−h3)', '90 kW'], ['h5 − h8', '150']], steps: [String.raw`m_5 = \frac{0.5(180)}{150} = 0.60\text{ kg/s}`], results: [{ label: 'Upper m5', text: '0.60 kg/s' }] },
      'pp-rf-casc-cop': { prompt: 'Cascade evaporator absorbs 60 kW while compressors draw W1 = 10 kW and W2 = 14 kW. Find COP.', given: [['QA', '60 kW'], ['W1 + W2', '24 kW']], steps: [String.raw`COP = \frac{60}{10 + 14} = 2.50`], results: [{ label: 'Cascade COP', text: '2.50' }] },
      'pp-rf-gas-re': { prompt: 'Air-cycle chiller circulates 0.5 kg/s air (Cp = 1.005) from T4 = 240 K to T1 = 280 K. Find RE.', given: [['m', '0.5 kg/s'], ['T1 − T4', '40 K']], steps: [String.raw`RE = 0.5(1.005)(280 - 240) = 20.1\text{ kW}`], results: [{ label: 'RE', text: '20.1 kW (5.72 TR)' }] },
      'pp-rf-gas-wnet': { prompt: 'Air-cycle compressor draws 35 kW and turbine expander recovers 15 kW. Find W_net.', given: [['Wc', '35 kW'], ['WE', '15 kW']], steps: [String.raw`W_{\text{net}} = 35 - 15 = 20\text{ kW}`], results: [{ label: 'W_net', text: '20 kW' }] },
      'pp-ac-w': { prompt: 'Moist air at Pt = 101.325 kPa has vapor pressure Pv = 1.8 kPa. Find humidity ratio W.', given: [['Pv', '1.8 kPa'], ['Pt − Pv', '99.525 kPa']], steps: [String.raw`W = 0.622\left(\frac{1.8}{99.525}\right) = 0.01125\text{ kg/kg}`], results: [{ label: 'Humidity W', text: '0.01125 kg/kg' }] },
      'pp-ac-rh': { prompt: 'Air has Pv = 1.8 kPa where saturation pressure is Psat = 3.0 kPa. Find RH.', given: [['Pv', '1.8 kPa'], ['Psat', '3.0 kPa']], steps: [String.raw`RH = \frac{1.8}{3.0}\times 100\% = 60\%`], results: [{ label: 'RH', text: '60%' }] },
      'pp-ac-v': { prompt: 'Moist air at 27 °C (300 K) has Pt − Pv = 99.5 kPa (Ra = 0.287). Find specific volume v.', given: [['Ra T', '86.1'], ['Pt − Pv', '99.5 kPa']], steps: [String.raw`v = \frac{0.287(27 + 273)}{99.5} = 0.865\text{ m}^3/\text{kg}_{da}`], results: [{ label: 'Volume v', text: '0.865 m³/kg' }] },
      'pp-ac-h': { prompt: 'Moist air has t_db = 25 °C and W = 0.012 kg/kg (Cp = 1.005, hg = 2501.5). Find h.', given: [['Cp t', '25.13'], ['W hg', '30.02']], steps: [String.raw`h = 1.005(25) + 0.012(2501.5) = 55.14\text{ kJ/kg}_{da}`], results: [{ label: 'Enthalpy h', text: '55.14 kJ/kg' }] },
      'pp-ac-mix': { prompt: 'Mix 3 kg/s air at h1 = 80 kJ/kg with 7 kg/s air at h2 = 50 kJ/kg. Find h3.', given: [['m1 h1', '240'], ['m2 h2', '350'], ['m3', '10']], steps: [String.raw`h_3 = \frac{3(80) + 7(50)}{3 + 7} = 59.0\text{ kJ/kg}`], results: [{ label: 'Mixed h3', text: '59.0 kJ/kg' }] },
      'pp-ac-bfc': { prompt: 'Air enters cooling coil (t_coil = 10 °C) at 30 °C and leaves at 14 °C. Find BF_C.', given: [['tb − t_coil', '4 °C'], ['ta − t_coil', '20 °C']], steps: [String.raw`BF_C = \frac{14 - 10}{30 - 10} = 0.20`], results: [{ label: 'BF_C', text: '0.20' }] },
      'pp-ac-cf': { prompt: 'Cooling coil has bypass factor BF = 0.20. Find its contact factor CF.', given: [['BF', '0.20']], steps: [String.raw`CF = 1 - 0.20 = 0.80`], results: [{ label: 'Contact CF', text: '0.80' }] },
      'pp-ac-qt': { prompt: 'Cooling coil handles 2.5 kg/s dry air dropping enthalpy from 72 to 42 kJ/kg. Find Q_t in TR.', given: [['ma', '2.5 kg/s'], ['Δh', '30 kJ/kg']], steps: [String.raw`Q_t = 2.5(72 - 42) = 75\text{ kW} = \frac{75}{3.516} = 21.33\text{ TR}`], results: [{ label: 'Capacity Q_t', text: '75 kW (21.3 TR)' }] },
      'pp-ac-qs': { prompt: 'Supply air (3 kg/s, Cpa = 1.005) enters at 14 °C to hold a 24 °C room. Find Q_s.', given: [['ms', '3 kg/s'], ['t2 − t1', '10 °C']], steps: [String.raw`Q_s = 3(1.005)(24 - 14) = 30.15\text{ kW}`], results: [{ label: 'Sensible Q_s', text: '30.15 kW' }] },
      'pp-ac-ql': { prompt: 'Supply air (3 kg/s) picks up ΔW = 0.002 kg/kg moisture (hv = 2442 kJ/kg). Find Q_L.', given: [['ms', '3 kg/s'], ['ΔW', '0.002']], steps: [String.raw`Q_L = 3(2442)(0.002) = 14.65\text{ kW}`], results: [{ label: 'Latent Q_L', text: '14.65 kW' }] },
      'pp-ac-shr': { prompt: 'Room has sensible load Q_s = 30 kW and latent load Q_L = 10 kW. Find SHR.', given: [['Qs', '30 kW'], ['QL', '10 kW']], steps: [String.raw`SHR = \frac{30}{30 + 10} = 0.75`], results: [{ label: 'SHR', text: '0.75' }] },
      'pp-ac-recirc-mix': { prompt: 'Mix 2 kg/s outside air (h3 = 85) with 8 kg/s return air (h2 = 55). Find mixed h4.', given: [['mo, mr', '2, 8 kg/s'], ['ms', '10 kg/s']], steps: [String.raw`h_4 = \frac{2(85) + 8(55)}{10} = 61.0\text{ kJ/kg}`], results: [{ label: 'Mixed h4', text: '61.0 kJ/kg' }] },
      'pp-ac-recirc-qre': { prompt: 'AHU cools 10 kg/s mixed air from h4 = 61 kJ/kg to supply h1 = 40 kJ/kg. Find Q_RE.', given: [['ms', '10 kg/s'], ['h4 − h1', '21 kJ/kg']], steps: [String.raw`Q_{RE} = 10(61 - 40) = 210\text{ kW} = 59.7\text{ TR}`], results: [{ label: 'Coil Q_RE', text: '210 kW (59.7 TR)' }] },
      'pp-ac-qv': { prompt: 'AHU brings in 2 kg/s outside air (h3 = 85 kJ/kg) cooled to supply h1 = 40 kJ/kg. Find Q_v.', given: [['mo', '2 kg/s'], ['h3 − h1', '45 kJ/kg']], steps: [String.raw`Q_v = 2(85 - 40) = 90\text{ kW}`], results: [{ label: 'Ventilation Q_v', text: '90 kW' }] },
      'pp-ct-range': { prompt: 'Hot water enters cooling tower at 42 °C and leaves at 30 °C. Find Range.', given: [['tA', '42 °C'], ['tB', '30 °C']], steps: [String.raw`\text{Range} = 42 - 30 = 12^\circ\text{C}`], results: [{ label: 'Range', text: '12 °C' }] },
      'pp-ct-appr': { prompt: 'Cold water leaves tower at 30 °C when ambient air wet-bulb is 26 °C. Find Approach.', given: [['tB', '30 °C'], ['twb1', '26 °C']], steps: [String.raw`\text{Approach} = 30 - 26 = 4^\circ\text{C}`], results: [{ label: 'Approach', text: '4 °C' }] },
      'pp-ct-eff': { prompt: 'Tower cools water 42→30 °C at twb1 = 26 °C. Find cooling tower effectiveness e.', given: [['Range', '12 °C'], ['tA − twb1', '16 °C']], steps: [String.raw`e = \frac{42 - 30}{42 - 26}\times 100\% = 75.0\%`], results: [{ label: 'Effectiveness e', text: '75.0%' }] },
      'pp-ct-bal': { prompt: 'Tower cools 50 kg/s water by 10 °C while air gains Δh = 41.87 kJ/kg. Find dry-air flow m1.', given: [['mA Cpw Δt', '2093.5 kW'], ['h2 − h1', '41.87']], steps: [String.raw`m_1 = \frac{50(4.187)(10)}{41.87} = 50\text{ kg/s}`], results: [{ label: 'Air flow m1', text: '50 kg/s' }] },
      'pp-ct-mmw': { prompt: 'Tower dry-air flow 50 kg/s rises in humidity from W1 = 0.015 to W2 = 0.035. Find m_mw.', given: [['m1', '50 kg/s'], ['ΔW', '0.020']], steps: [String.raw`m_{mw} = 50(0.035 - 0.015) = 1.0\text{ kg/s}`], results: [{ label: 'Evap. m_mw', text: '1.0 kg/s' }] },
      'pp-ct-vmw': { prompt: 'Tower has evaporation EL = 12, blowdown BL = 4, and drift DL = 0.5 L/s. Find make-up V̇_mw.', given: [['EL, BL, DL', '12, 4, 0.5 L/s']], steps: [String.raw`\dot{V}_{mw} = 12 + 4 + 0.5 = 16.5\text{ L/s}`], results: [{ label: 'Make-up V̇_mw', text: '16.5 L/s' }] },
      'pp-ct-coc': { prompt: 'Basin water holds 1200 ppm TDS while make-up water has 300 ppm TDS. Find COC.', given: [['TDS_recirc', '1200 ppm'], ['TDS_makeup', '300 ppm']], steps: [String.raw`COC = \frac{1200}{300} = 4`], results: [{ label: 'COC', text: '4 cycles' }] },
      'pp-ct-bl': { prompt: 'Tower evaporates EL = 12 L/s at COC = 4 (neglect drift). Find blowdown rate BL.', given: [['EL', '12 L/s'], ['COC', '4']], steps: [String.raw`BL = \frac{12}{4 - 1} = 4.0\text{ L/s}`], results: [{ label: 'Blowdown BL', text: '4.0 L/s' }] },
      'pp-ev-mass': { prompt: 'Evaporator takes 1000 kg/h feed and yields 400 kg/h thick liquor. Find vapor mv.', given: [['m1', '1000'], ['m2', '400']], steps: [String.raw`m_v = 1000 - 400 = 600\text{ kg/h}`], results: [{ label: 'Vapor mv', text: '600 kg/h' }] },
      'pp-ev-solids': { prompt: 'Concentrate 1000 kg/h of 10% solids feed up to 25% solids (xv = 0). Find product m2.', given: [['m1 x1', '100'], ['x2', '0.25']], steps: [String.raw`m_2 = \frac{1000(0.10)}{0.25} = 400\text{ kg/h}`], results: [{ label: 'Product m2', text: '400 kg/h' }] },
      'pp-ev-enth': { prompt: 'Feed (h1 = 100, 1000 kg/h) boils mv = 600 (hv = 2675) and m2 = 400 (h2 = 420) using steam hfg = 2200. Find ms.', given: [['Out − Feed', '1.673×10⁶ kJ/h'], ['hfg', '2200']], steps: [String.raw`m_s = \frac{600(2675) + 400(420) - 1000(100)}{2200} = 760.5\text{ kg/h}`], results: [{ label: 'Steam ms', text: '760.5 kg/h' }] },
      'pp-ev-cal': { prompt: 'Calandria condenses 660 kg/h steam (hfg = 2200 kJ/kg) with U = 2.0 kW/m²·K, ΔT = 20 K. Find A.', given: [['Q', '403.3 kW'], ['U ΔT', '40 kW/m²']], steps: [String.raw`Q = \frac{660(2200)}{3600} = 403.3\text{ kW},\qquad A = \frac{403.3}{2.0(20)} = 10.08\text{ m}^2`], results: [{ label: 'Area A', text: '10.1 m²' }] },
      'pp-ev-se': { prompt: 'Evaporator boils mv = 600 kg/h vapor using ms = 660 kg/h heating steam. Find SE.', given: [['mv', '600 kg/h'], ['ms', '660 kg/h']], steps: [String.raw`SE = \frac{600}{660} = 0.909`], results: [{ label: 'SE', text: '0.909' }] },
      'pp-dr-gw': { prompt: 'Wet wood batch holds 40 kg water and 60 kg bone-dry fiber. Find gross weight m_GW.', given: [['m_M', '40 kg'], ['m_BD', '60 kg']], steps: [String.raw`m_{GW} = 40 + 60 = 100\text{ kg}`], results: [{ label: 'm_GW', text: '100 kg' }] },
      'pp-dr-m': { prompt: 'Material has dry-basis regain R = 0.667 (66.7%). Convert to wet-basis moisture M.', given: [['R', '0.667']], steps: [String.raw`M = \frac{0.667}{1 + 0.667} = 0.40 = 40\%`], results: [{ label: 'Wet M', text: '40%' }] },
      'pp-dr-r': { prompt: 'Wet feed has wet-basis moisture M = 0.40 (40%). Convert to dry-basis regain R.', given: [['M', '0.40']], steps: [String.raw`R = \frac{0.40}{1 - 0.40} = 0.667 = 66.7\%`], results: [{ label: 'Regain R', text: '66.7%' }] },
      'pp-dr-bd': { prompt: 'Dry 100 kg wet feed from M4 = 40% down to M5 = 20% wet basis. Find m_BD and final m_GW5.', given: [['m_GW4', '100 kg'], ['M4, M5', '0.40, 0.20']], steps: [String.raw`m_{BD} = 100(0.60) = 60\text{ kg},\qquad m_{GW5} = \frac{60}{1 - 0.20} = 75\text{ kg}`], results: [{ label: 'm_BD / m_GW5', text: '60 kg / 75 kg' }] },
      'pp-dr-mr': { prompt: 'Dryer removes m_R = 50 kg/h water using air rising from W2 = 0.015 to W3 = 0.040. Find m_a.', given: [['m_R', '50 kg/h'], ['ΔW', '0.025']], steps: [String.raw`m_a = \frac{50}{0.040 - 0.015} = 2,000\text{ kg dry air / h}`], results: [{ label: 'Air flow ma', text: '2,000 kg/h' }] },
      'pp-dr-qsup': { prompt: 'Heater warms 0.5 kg/s dry air from h1 = 60 to h2 = 120 kJ/kg. Find Q_sup.', given: [['ma', '0.5 kg/s'], ['h2 − h1', '60 kJ/kg']], steps: [String.raw`Q_{\text{sup}} = 0.5(120 - 60) = 30.0\text{ kW}`], results: [{ label: 'Q_sup', text: '30.0 kW' }] },
      'pp-dr-eff': { prompt: 'Dryer absorbs Q_material = 18 kW usefully out of Q_sup = 30 kW heater input. Find e.', given: [['Q_mat', '18 kW'], ['Q_sup', '30 kW']], steps: [String.raw`e = \frac{18}{30}\times 100\% = 60\%`], results: [{ label: 'Dryer eff. e', text: '60%' }] },
      'pp-pi-sched': { prompt: 'Steam line carries P = 600 psi with allowable stress S = 15,000 psi. Find schedule number.', given: [['P', '600 psi'], ['S', '15,000 psi']], steps: [String.raw`\text{SCHED} = \frac{1000(600)}{15,000} = 40\;\;(\text{STD})`], results: [{ label: 'Schedule', text: 'Schedule 40' }] },
      'pp-pi-tmin': { prompt: 'Pipe (D = 10 in, P = 600 psi, S = 15,000 psi, y = 0.8, C = 0.05 in). Find t_min.', given: [['PD', '6000'], ['2S + yP', '30,480']], steps: [String.raw`t_{\min} = \frac{600(10)}{2(15,000) + 0.8(600)} + 0.05 = 0.247\text{ in}`], results: [{ label: 't_min', text: '0.247 in' }] },
      'pp-pi-diam': { prompt: 'Water pipe carries Q = 0.04 m³/s at design velocity v = 2.0 m/s. Find inside diameter D.', given: [['4Q', '0.16'], ['πv', '6.283']], steps: [String.raw`D = \sqrt{\frac{4(0.04)}{\pi(2.0)}} = 0.160\text{ m} = 160\text{ mm}`], results: [{ label: 'Diameter D', text: '160 mm' }] },
      'pp-mh-pneu': { prompt: 'Find pneumatic lift velocity for spherical grain (SG = 1.5, d = 0.25 in).', given: [['SG/(SG+1)', '0.6'], ['√d', '0.5']], steps: [String.raw`v_{\text{fpm}} = 15,000(0.6)(0.5) = 4,500\text{ ft/min}`], results: [{ label: 'v_fpm', text: '4,500 ft/min' }] },
      'pp-mh-belt': { prompt: 'Belt conveys 200,000 lbm/h (100 tons/h) over C = 200 ft with rise h = 20 ft. Find HP.', given: [['ṁ/2000', '100'], ['Bracket', '0.0065 + 0.02']], steps: [String.raw`HP = 0.4 + 100\left(\frac{0.00325(200)}{100} + \frac{0.01(20)}{10}\right) = 3.05\text{ HP}`], results: [{ label: 'Drive HP', text: '3.05 HP' }] },
      'pp-mh-ca': { prompt: 'Elevator has 0.008 m³ buckets spaced b = 0.4 m apart moving at 1.5 m/s. Find CA.', given: [['VB', '0.008'], ['v', '1.5'], ['b', '0.4']], steps: [String.raw`CA = \frac{0.008(1.5)}{0.4} = 0.030\text{ m}^3/\text{s} = 108\text{ m}^3/\text{h}`], results: [{ label: 'Capacity CA', text: '108 m³/h' }] },
      'pp-mh-pow': { prompt: 'Bucket elevator lifts weight flow ṁ = 500 N/s through h = 12 m. Find lifting power P.', given: [['ṁ', '500 N/s'], ['h', '12 m']], steps: [String.raw`P = 500(12) = 6,000\text{ W} = 6.0\text{ kW}`], results: [{ label: 'Lift Power P', text: '6.0 kW' }] },
      'pp-el-ohm': { prompt: 'A 22 Ω heater connects across E = 220 V. Find current I.', given: [['E', '220 V'], ['R', '22 Ω']], steps: [String.raw`I = \frac{220}{22} = 10\text{ A}`], results: [{ label: 'Current I', text: '10 A' }] },
      'pp-el-pow': { prompt: 'Heater draws I = 10 A across R = 22 Ω. Find electrical power P.', given: [['I', '10 A'], ['R', '22 Ω']], steps: [String.raw`P = 10^2(22) = 2,200\text{ W} = 2.2\text{ kW}`], results: [{ label: 'Power P', text: '2.2 kW' }] },
      'pp-el-res': { prompt: 'Copper wire (ρ = 1.72 × 10⁻⁸ Ω·m) is L = 100 m long with A = 2 × 10⁻⁶ m². Find R.', given: [['ρL', '1.72×10⁻⁶'], ['A', '2×10⁻⁶']], steps: [String.raw`R = \frac{1.72\times 10^{-8}(100)}{2\times 10^{-6}} = 0.86\,\Omega`], results: [{ label: 'Resistance R', text: '0.86 Ω' }] },
      'pp-el-cm': { prompt: 'Round copper wire has diameter 0.08 in (80 mils). Find area in circular mils.', given: [['d', '80 mils']], steps: [String.raw`CM = 80^2 = 6,400\text{ CM}`], results: [{ label: 'Area', text: '6,400 CM' }] },
      'pp-el-temp': { prompt: 'Coil has R1 = 20 Ω at 20 °C (α = 0.004 /°C). Find resistance R2 at 70 °C.', given: [['R1', '20 Ω'], ['α Δt', '0.20']], steps: [String.raw`R_2 = 20\big[1 + 0.004(50)\big] = 24.0\,\Omega`], results: [{ label: 'R2', text: '24.0 Ω' }] },
      'pp-el-emf': { prompt: '4-pole simplex lap generator (a = 4) has Z = 600, Φ = 0.04 Wb at 1000 rpm. Find E.', given: [['P, a', '4, 4'], ['N, Z, Φ', '1000, 600, 0.04']], steps: [String.raw`E = \frac{4(1000)(600)(0.04)}{60(4)} = 400\text{ V}`], results: [{ label: 'EMF E', text: '400 V' }] },
      'pp-el-paths': { prompt: 'Find parallel paths a for a 6-pole duplex (m = 2) lap-wound armature.', given: [['m', '2'], ['P', '6']], steps: [String.raw`a_{\text{lap}} = 2(6) = 12\text{ paths}`], results: [{ label: 'Paths a', text: '12 paths' }] },
      'pp-el-wave': { prompt: 'Find parallel paths a for a 6-pole simplex (m = 1) wave-wound armature.', given: [['m', '1']], steps: [String.raw`a_{\text{wave}} = 2(1) = 2\text{ paths}`], results: [{ label: 'Paths a', text: '2 paths' }] },
      'pp-el-shunt-e': { prompt: 'Shunt generator runs at VL = 220 V with Ia = 52 A and Ra\' = 0.2 Ω. Find E.', given: [['VL', '220 V'], ['Ia Ra\'', '10.4 V']], steps: [String.raw`E = 220 + 52(0.2) = 230.4\text{ V}`], results: [{ label: 'EMF E', text: '230.4 V' }] },
      'pp-el-shunt-i': { prompt: 'Shunt generator delivers IL = 50 A to load with Ish = 2 A field current. Find Ia.', given: [['IL', '50 A'], ['Ish', '2 A']], steps: [String.raw`I_a = 50 + 2 = 52\text{ A}`], results: [{ label: 'Armature Ia', text: '52 A' }] },
      'pp-el-lshunt': { prompt: 'Long-shunt generator has VL = 220 V, Ia = 50 A, Ra\' = 0.15 Ω, Rse = 0.05 Ω. Find E.', given: [['Ia', '50 A'], ["Ra' + Rse", '0.20 Ω']], steps: [String.raw`E = 220 + 50(0.15 + 0.05) = 230\text{ V}`], results: [{ label: 'EMF E', text: '230 V' }] },
      'pp-el-eff': { prompt: 'DC generator delivers PL = 90 kW with total internal losses 10 kW. Find efficiency e.', given: [['PL', '90 kW'], ['Losses', '10 kW']], steps: [String.raw`e = \frac{90}{90 + 10} = 90\%`], results: [{ label: 'Efficiency e', text: '90%' }] },
      'pp-el-emax': { prompt: 'DC generator has constant losses Pk = 2.5 kW at peak-efficiency output PL = 45 kW. Find e_max.', given: [['PL', '45 kW'], ['2 Pk', '5 kW']], steps: [String.raw`e_{\max} = \frac{45}{45 + 2(2.5)} = 90.0\%`], results: [{ label: 'e_max', text: '90.0%' }] },
      'pp-el-vr': { prompt: 'Generator reads V_NL = 242 V at no load and V_FL = 220 V at full load. Find %VR.', given: [['V_NL', '242 V'], ['V_FL', '220 V']], steps: [String.raw`\%VR = \frac{242 - 220}{220}\times 100 = 10.0\%`], results: [{ label: '%VR', text: '10.0%' }] },
      'pp-el-droop': { prompt: 'Generator has V_FL = 220 V, I_FL = 100 A, and %VR = 5%. Find droop slope ΔV/ΔI.', given: [['%VR · V_FL', '1100'], ['100 I_FL', '10,000']], steps: [String.raw`\frac{\Delta V}{\Delta I} = \frac{5(220)}{100(100)} = 0.11\text{ V/A}`], results: [{ label: 'Droop', text: '0.11 V/A' }] },
      'pp-el-eb': { prompt: '4-pole wave motor (a = 2) has Z = 400, Φ = 0.015 Wb at 1200 rpm. Find back emf Eb.', given: [['P, a', '4, 2'], ['N, Z, Φ', '1200, 400, 0.015']], steps: [String.raw`E_b = \frac{4(1200)(400)(0.015)}{60(2)} = 240\text{ V}`], results: [{ label: 'Back EMF Eb', text: '240 V' }] },
      'pp-el-torque': { prompt: 'DC motor develops Pd = 15,000 W at N = 1500 rpm. Find torque T in N·m.', given: [['Pd', '15,000 W'], ['N', '1500 rpm']], steps: [String.raw`T = 9.55\left(\frac{15,000}{1500}\right) = 95.5\text{ N}\cdot\text{m}`], results: [{ label: 'Torque T', text: '95.5 N·m' }] },
      'pp-el-hp': { prompt: 'Pony brake measures T = 52.5 ft·lb at N = 1000 rpm. Find shaft brake HP.', given: [['T', '52.5 ft·lb'], ['N', '1000 rpm']], steps: [String.raw`HP = \frac{2\pi(52.5)(1000)}{33,000} = 10.0\text{ HP}`], results: [{ label: 'Brake HP', text: '10.0 HP' }] },
      'pp-el-mvolt': { prompt: 'A 240 V DC motor draws Ia = 40 A through Ra\' = 0.5 Ω. Find back emf Eb.', given: [['Vs', '240 V'], ['Ia Ra\'', '20 V']], steps: [String.raw`E_b = 240 - 40(0.5) = 220\text{ V}`], results: [{ label: 'Back EMF Eb', text: '220 V' }] },
      'pp-el-start': { prompt: 'A 240 V motor (Ra\' = 0.5 Ω) limits starting current to I_as = 40 A. Find starter R.', given: [['Vs/Ias', '6.0 Ω'], ["Ra'", '0.5 Ω']], steps: [String.raw`R = \frac{240}{40} - 0.5 = 5.5\,\Omega`], results: [{ label: 'Starter R', text: '5.5 Ω' }] },
      'pp-el-nr': { prompt: 'DC shunt motor runs at 1560 rpm no load and 1500 rpm full load. Find %NR.', given: [['N_NL', '1560'], ['N_FL', '1500']], steps: [String.raw`\%NR = \frac{1560 - 1500}{1500}\times 100 = 4.0\%`], results: [{ label: '%NR', text: '4.0%' }] }
    },
    drills: {
      'pp-rf-wc': { prompt: String.raw`W_c = m(\boxed{?})`, answer: String.raw`h_2 - h_1`, distractors: [String.raw`h_1 - h_4`, String.raw`h_2 - h_3`, String.raw`h_3 - h_4`] },
      'pp-rf-re': { prompt: String.raw`RE = m(\boxed{?})`, answer: String.raw`h_1 - h_4`, distractors: [String.raw`h_2 - h_1`, String.raw`h_2 - h_3`, String.raw`h_1 - h_2`] },
      'pp-rf-qr': { prompt: String.raw`Q_R = RE + \boxed{?}`, answer: String.raw`W_c`, distractors: [String.raw`COP`, String.raw`h_4`, String.raw`W_E`] },
      'pp-rf-cop': { prompt: String.raw`COP = \frac{\boxed{?}}{W_c}`, answer: String.raw`RE`, distractors: [String.raw`Q_R`, String.raw`3.516`, String.raw`EER`] },
      'pp-rf-kwton': { prompt: String.raw`\frac{\text{kW}}{\text{TON}} = \frac{\boxed{?}}{COP}`, answer: String.raw`3.516`, distractors: [String.raw`3.412`, String.raw`4.71`, String.raw`12,000`] },
      'pp-rf-eer': { prompt: String.raw`EER = \boxed{?}\,COP`, answer: String.raw`3.412`, distractors: [String.raw`3.516`, String.raw`4.71`, String.raw`12`] },
      'pp-rf-copc': { prompt: String.raw`COP_c = \frac{\boxed{?}}{T_2 - T_1}`, answer: String.raw`T_1`, distractors: [String.raw`T_2`, String.raw`T_1 + T_2`, String.raw`1`] },
      'pp-rf-coph': { prompt: String.raw`COP_H = COP_c + \boxed{?}`, answer: String.raw`1`, distractors: [String.raw`T_2`, String.raw`3.516`, String.raw`W_c`] },
      'pp-rf-sh': { prompt: String.raw`SH = t_1 - \boxed{?}`, answer: String.raw`t_{\text{evap}}`, distractors: [String.raw`t_{\text{con}}`, String.raw`t_3`, String.raw`t_2`] },
      'pp-rf-sc': { prompt: String.raw`SC = t_{\text{con}} - \boxed{?}`, answer: String.raw`t_3`, distractors: [String.raw`t_1`, String.raw`t_{\text{evap}}`, String.raw`t_2`] },
      'pp-rf-prod': { prompt: String.raw`\text{Latent freezing term in product load} = \boxed{?}`, answer: String.raw`m L_p`, distractors: [String.raw`m C_1(t_1 - t_f)`, String.raw`m C_2(t_f - t_2)`, String.raw`m h_{fg}`] },
      'pp-rf-casc-p2': { prompt: String.raw`P_2 = \boxed{?}`, answer: String.raw`\sqrt{P_1 P_6}`, distractors: [String.raw`\frac{P_1 + P_6}{2}`, String.raw`P_1 P_6`, String.raw`2P_1`] },
      'pp-rf-casc-bal': { prompt: String.raw`m_5(h_5 - h_8) = m_1(\boxed{?})`, answer: String.raw`h_2 - h_3`, distractors: [String.raw`h_1 - h_4`, String.raw`h_2 - h_1`, String.raw`h_6 - h_5`] },
      'pp-rf-casc-cop': { prompt: String.raw`COP_{\text{cascade}} = \frac{m_1(h_1 - h_4)}{\boxed{?}}`, answer: String.raw`W_1 + W_2`, distractors: [String.raw`W_1 - W_2`, String.raw`W_1`, String.raw`W_2`] },
      'pp-rf-gas-re': { prompt: String.raw`RE = mC_p(\boxed{?})`, answer: String.raw`T_1 - T_4`, distractors: [String.raw`T_3 - T_2`, String.raw`T_2 - T_1`, String.raw`T_4 - T_1`] },
      'pp-rf-gas-wnet': { prompt: String.raw`W_{\text{net}} = \boxed{?}`, answer: String.raw`W_c - W_E`, distractors: [String.raw`W_c + W_E`, String.raw`W_E - W_c`, String.raw`RE - W_c`] },
      'pp-ac-w': { prompt: String.raw`W = \boxed{?}\,\frac{P_v}{P_t - P_v}`, answer: String.raw`0.622`, distractors: [String.raw`0.287`, String.raw`1.005`, String.raw`0.378`] },
      'pp-ac-rh': { prompt: String.raw`RH = \frac{P_v}{\boxed{?}}`, answer: String.raw`P_{\text{sat}}`, distractors: [String.raw`P_t`, String.raw`P_t - P_v`, String.raw`W_{\text{sat}}`] },
      'pp-ac-v': { prompt: String.raw`v = \frac{R_a(t_{db} + 273)}{\boxed{?}}`, answer: String.raw`P_t - P_v`, distractors: [String.raw`P_t`, String.raw`P_v`, String.raw`P_{\text{sat}}`] },
      'pp-ac-h': { prompt: String.raw`h = C_p t_{db} + \boxed{?}`, answer: String.raw`W h_g`, distractors: [String.raw`W h_f`, String.raw`RH \cdot h_g`, String.raw`P_v h_g`] },
      'pp-ac-mix': { prompt: String.raw`m_1 h_1 + m_2 h_2 = (\boxed{?})h_3`, answer: String.raw`m_1 + m_2`, distractors: [String.raw`m_1 - m_2`, String.raw`2`, String.raw`m_1 m_2`] },
      'pp-ac-bfc': { prompt: String.raw`BF_C = \frac{t_b - t_{\text{coil}}}{\boxed{?}}`, answer: String.raw`t_a - t_{\text{coil}}`, distractors: [String.raw`t_{\text{coil}} - t_a`, String.raw`t_a - t_b`, String.raw`t_b - t_a`] },
      'pp-ac-cf': { prompt: String.raw`CF = \boxed{?}`, answer: String.raw`1 - BF`, distractors: [String.raw`1 + BF`, String.raw`1 / BF`, String.raw`BF`] },
      'pp-ac-qt': { prompt: String.raw`Q_t = m_a(\boxed{?})`, answer: String.raw`h_a - h_b`, distractors: [String.raw`t_a - t_b`, String.raw`W_a - W_b`, String.raw`h_b - h_a`] },
      'pp-ac-qs': { prompt: String.raw`Q_s = m_s C_{pa}(\boxed{?})`, answer: String.raw`t_2 - t_1`, distractors: [String.raw`W_2 - W_1`, String.raw`h_2 - h_1`, String.raw`t_1 - t_2`] },
      'pp-ac-ql': { prompt: String.raw`Q_L = m_s h_v(\boxed{?})`, answer: String.raw`W_2 - W_1`, distractors: [String.raw`t_2 - t_1`, String.raw`h_2 - h_1`, String.raw`RH_2 - RH_1`] },
      'pp-ac-shr': { prompt: String.raw`SHR = \frac{Q_s}{\boxed{?}}`, answer: String.raw`Q_s + Q_L`, distractors: [String.raw`Q_L`, String.raw`Q_s - Q_L`, String.raw`Q_v`] },
      'pp-ac-recirc-mix': { prompt: String.raw`m_o h_3 + m_r h_2 = \boxed{?}\,h_4`, answer: String.raw`m_s`, distractors: [String.raw`m_o`, String.raw`m_r`, String.raw`m_o - m_r`] },
      'pp-ac-recirc-qre': { prompt: String.raw`Q_{RE} = m_s(\boxed{?})`, answer: String.raw`h_4 - h_1`, distractors: [String.raw`h_3 - h_1`, String.raw`h_2 - h_1`, String.raw`h_3 - h_2`] },
      'pp-ac-qv': { prompt: String.raw`Q_v = m_o(\boxed{?})`, answer: String.raw`h_3 - h_1`, distractors: [String.raw`h_4 - h_1`, String.raw`h_2 - h_1`, String.raw`h_3 - h_2`] },
      'pp-ct-range': { prompt: String.raw`\text{Range} = \boxed{?}`, answer: String.raw`t_A - t_B`, distractors: [String.raw`t_B - t_{wb1}`, String.raw`t_A - t_{wb1}`, String.raw`t_B - t_A`] },
      'pp-ct-appr': { prompt: String.raw`\text{Approach} = t_B - \boxed{?}`, answer: String.raw`t_{wb1}`, distractors: [String.raw`t_A`, String.raw`t_{db1}`, String.raw`t_{wb2}`] },
      'pp-ct-eff': { prompt: String.raw`e = \frac{t_A - t_B}{\boxed{?}}\times 100\%`, answer: String.raw`t_A - t_{wb1}`, distractors: [String.raw`t_B - t_{wb1}`, String.raw`t_A - t_{db1}`, String.raw`t_A`] },
      'pp-ct-bal': { prompt: String.raw`m_A C_{pw}(t_A - t_B) = m_1(\boxed{?})`, answer: String.raw`h_2 - h_1`, distractors: [String.raw`W_2 - W_1`, String.raw`t_2 - t_1`, String.raw`h_1 - h_2`] },
      'pp-ct-mmw': { prompt: String.raw`m_{mw} = m_1(\boxed{?})`, answer: String.raw`W_2 - W_1`, distractors: [String.raw`h_2 - h_1`, String.raw`t_A - t_B`, String.raw`COC - 1`] },
      'pp-ct-vmw': { prompt: String.raw`\dot{V}_{mw} = EL + BL + \boxed{?}`, answer: String.raw`DL`, distractors: [String.raw`COC`, String.raw`TDS`, String.raw`Q_R`] },
      'pp-ct-coc': { prompt: String.raw`COC = \frac{TDS_{\text{recirc}}}{\boxed{?}}`, answer: String.raw`TDS_{\text{makeup}}`, distractors: [String.raw`EL`, String.raw`BL`, String.raw`DL`] },
      'pp-ct-bl': { prompt: String.raw`BL = \frac{EL}{\boxed{?}}`, answer: String.raw`COC - 1`, distractors: [String.raw`COC`, String.raw`COC + 1`, String.raw`1 - COC`] },
      'pp-ev-mass': { prompt: String.raw`m_1 = m_2 + \boxed{?}`, answer: String.raw`m_v`, distractors: [String.raw`m_s`, String.raw`m_f`, String.raw`SE`] },
      'pp-ev-solids': { prompt: String.raw`\text{Pure vapor } (x_v = 0):\quad m_1 x_1 = \boxed{?}`, answer: String.raw`m_2 x_2`, distractors: [String.raw`m_v x_2`, String.raw`m_s x_2`, String.raw`m_2 / x_2`] },
      'pp-ev-enth': { prompt: String.raw`m_1 h_1 + m_s h_g = m_v h_v + \boxed{?} + m_2 h_2`, answer: String.raw`m_s h_f`, distractors: [String.raw`m_s h_g`, String.raw`m_1 h_f`, String.raw`0`] },
      'pp-ev-cal': { prompt: String.raw`Q = UA(T_s - T) = m_s\,\boxed{?}`, answer: String.raw`h_{fg}`, distractors: [String.raw`h_g`, String.raw`h_f`, String.raw`C_p`] },
      'pp-ev-se': { prompt: String.raw`SE = \frac{\boxed{?}}{m_s}`, answer: String.raw`m_v`, distractors: [String.raw`m_1`, String.raw`m_2`, String.raw`Q`] },
      'pp-dr-gw': { prompt: String.raw`m_{GW} = m_M + \boxed{?}`, answer: String.raw`m_{BD}`, distractors: [String.raw`m_R`, String.raw`m_a`, String.raw`M`] },
      'pp-dr-m': { prompt: String.raw`M = \frac{R}{\boxed{?}}`, answer: String.raw`1 + R`, distractors: [String.raw`1 - R`, String.raw`R - 1`, String.raw`R`] },
      'pp-dr-r': { prompt: String.raw`R = \frac{M}{\boxed{?}}`, answer: String.raw`1 - M`, distractors: [String.raw`1 + M`, String.raw`M - 1`, String.raw`1 / M`] },
      'pp-dr-bd': { prompt: String.raw`m_{BD} = m_{GW}(\boxed{?})`, answer: String.raw`1 - M`, distractors: [String.raw`1 + M`, String.raw`M`, String.raw`1 + R`] },
      'pp-dr-mr': { prompt: String.raw`m_R = m_a(\boxed{?})`, answer: String.raw`W_3 - W_2`, distractors: [String.raw`h_2 - h_1`, String.raw`W_2 - W_1`, String.raw`M_4 - M_5`] },
      'pp-dr-qsup': { prompt: String.raw`Q_{\text{sup}} = m_a(\boxed{?})`, answer: String.raw`h_2 - h_1`, distractors: [String.raw`h_3 - h_2`, String.raw`W_3 - W_2`, String.raw`h_1 - h_2`] },
      'pp-dr-eff': { prompt: String.raw`e = \frac{Q_{\text{material}}}{\boxed{?}}\times 100\%`, answer: String.raw`Q_{\text{sup}}`, distractors: [String.raw`m_R`, String.raw`m_a`, String.raw`m_{BD}`] },
      'pp-pi-sched': { prompt: String.raw`\text{SCHED} = \frac{\boxed{?}\,P}{S}`, answer: String.raw`1000`, distractors: [String.raw`100`, String.raw`2`, String.raw`144`] },
      'pp-pi-tmin': { prompt: String.raw`t_{\min} = \frac{PD}{\boxed{?}} + C`, answer: String.raw`2S + yP`, distractors: [String.raw`2S - yP`, String.raw`S + yP`, String.raw`4S`] },
      'pp-pi-diam': { prompt: String.raw`D = \sqrt{\frac{\boxed{?}\,Q}{\pi v}}`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`1`, String.raw`8`] },
      'pp-mh-pneu': { prompt: String.raw`v_{\text{fpm}} = 15,000\left(\frac{SG}{\boxed{?}}\right)\sqrt{d_{\text{in}}}`, answer: String.raw`SG + 1`, distractors: [String.raw`SG - 1`, String.raw`1`, String.raw`2SG`] },
      'pp-mh-belt': { prompt: String.raw`HP = \boxed{?} + \left(\frac{\dot{m}}{2000}\right)\!\left(\frac{0.00325C}{100} + \frac{0.01h}{10}\right)`, answer: String.raw`0.4`, distractors: [String.raw`1.0`, String.raw`0.2`, String.raw`4.0`] },
      'pp-mh-ca': { prompt: String.raw`CA = \frac{V_B v}{\boxed{?}}`, answer: String.raw`b`, distractors: [String.raw`h`, String.raw`W`, String.raw`2b`] },
      'pp-mh-pow': { prompt: String.raw`P = W v_e = \boxed{?}`, answer: String.raw`\dot{m} h`, distractors: [String.raw`\dot{m} v_e`, String.raw`V_B h`, String.raw`\dot{m} / h`] },
      'pp-el-ohm': { prompt: String.raw`E = \boxed{?}`, answer: String.raw`IR`, distractors: [String.raw`I / R`, String.raw`I^2 R`, String.raw`R / I`] },
      'pp-el-pow': { prompt: String.raw`P = \frac{\boxed{?}}{R}`, answer: String.raw`E^2`, distractors: [String.raw`E`, String.raw`I^2`, String.raw`I`] },
      'pp-el-res': { prompt: String.raw`R = \frac{\rho\,\boxed{?}}{A}`, answer: String.raw`L`, distractors: [String.raw`A`, String.raw`I`, String.raw`E`] },
      'pp-el-cm': { prompt: String.raw`CM = \boxed{?}\quad(d\text{ in mils})`, answer: String.raw`d^2`, distractors: [String.raw`\frac{\pi}{4}d^2`, String.raw`2d`, String.raw`\pi d^2`] },
      'pp-el-temp': { prompt: String.raw`R_2 = R_1\big[1 + \boxed{?}(t_2 - t_1)\big]`, answer: String.raw`\alpha`, distractors: [String.raw`\rho`, String.raw`\Phi`, String.raw`a`] },
      'pp-el-emf': { prompt: String.raw`E = \frac{PNZ\Phi}{\boxed{?}}`, answer: String.raw`60a`, distractors: [String.raw`2\pi a`, String.raw`60P`, String.raw`120a`] },
      'pp-el-paths': { prompt: String.raw`\text{Lap winding parallel paths:}\quad a_{\text{lap}} = \boxed{?}`, answer: String.raw`mP`, distractors: [String.raw`2m`, String.raw`P/2`, String.raw`2P`] },
      'pp-el-wave': { prompt: String.raw`\text{Wave winding parallel paths:}\quad a_{\text{wave}} = \boxed{?}`, answer: String.raw`2m`, distractors: [String.raw`mP`, String.raw`P`, String.raw`Z/2`] },
      'pp-el-shunt-e': { prompt: String.raw`\text{Shunt generator:}\quad E = V_L + \boxed{?}`, answer: String.raw`I_a R_a'`, distractors: [String.raw`-I_a R_a'`, String.raw`I_{sh} R_{sh}`, String.raw`I_L R_a'`] },
      'pp-el-shunt-i': { prompt: String.raw`\text{Shunt generator:}\quad I_a = \boxed{?}`, answer: String.raw`I_L + I_{sh}`, distractors: [String.raw`I_L - I_{sh}`, String.raw`I_L`, String.raw`I_{sh}`] },
      'pp-el-lshunt': { prompt: String.raw`\text{Long-shunt generator:}\quad E = V_L + I_a(\boxed{?})`, answer: String.raw`R_a' + R_{se}`, distractors: [String.raw`R_a' - R_{se}`, String.raw`R_a' + R_{sh}`, String.raw`R_{se}`] },
      'pp-el-eff': { prompt: String.raw`e = \frac{P_L}{\boxed{?}}`, answer: String.raw`P_L + P_{\text{losses}}`, distractors: [String.raw`P_L - P_{\text{losses}}`, String.raw`P_{\text{losses}}`, String.raw`2P_k`] },
      'pp-el-emax': { prompt: String.raw`e_{\max} = \frac{P_L}{P_L + \boxed{?}}`, answer: String.raw`2P_k`, distractors: [String.raw`P_k`, String.raw`P_a`, String.raw`P_{\text{core}}`] },
      'pp-el-vr': { prompt: String.raw`\%VR = \frac{V_{NL} - V_{FL}}{\boxed{?}}\times 100`, answer: String.raw`V_{FL}`, distractors: [String.raw`V_{NL}`, String.raw`E`, String.raw`I_{FL}`] },
      'pp-el-droop': { prompt: String.raw`\frac{\Delta V}{\Delta I} = \frac{\%VR \cdot V_{FL}}{\boxed{?}}`, answer: String.raw`100\,I_{FL}`, distractors: [String.raw`I_{FL}`, String.raw`100\,V_{NL}`, String.raw`P_L`] },
      'pp-el-eb': { prompt: String.raw`P_d = E_b\,\boxed{?}`, answer: String.raw`I_a`, distractors: [String.raw`I_{sh}`, String.raw`R_a'`, String.raw`V_s`] },
      'pp-el-torque': { prompt: String.raw`T\text{ (N}\cdot\text{m)} = \boxed{?}\,\frac{P_d}{N}`, answer: String.raw`9.55`, distractors: [String.raw`33,000`, String.raw`60`, String.raw`2\pi`] },
      'pp-el-hp': { prompt: String.raw`HP = \frac{2\pi T N}{\boxed{?}}`, answer: String.raw`33,000`, distractors: [String.raw`9.55`, String.raw`3600`, String.raw`746`] },
      'pp-el-mvolt': { prompt: String.raw`\text{DC motor:}\quad E_b = V_s - \boxed{?}`, answer: String.raw`I_a R_a'`, distractors: [String.raw`-I_a R_a'`, String.raw`I_{sh} R_{sh}`, String.raw`I_m R_{sh}`] },
      'pp-el-start': { prompt: String.raw`R = \frac{V_s}{I_{as}} - \boxed{?}`, answer: String.raw`R_a'`, distractors: [String.raw`R_{sh}`, String.raw`E_b`, String.raw`I_a R_a'`] },
      'pp-el-nr': { prompt: String.raw`\%NR = \frac{N_{NL} - N_{FL}}{\boxed{?}}\times 100`, answer: String.raw`N_{FL}`, distractors: [String.raw`N_{NL}`, String.raw`N_{NL} + N_{FL}`, String.raw`100`] }
    },
    diagrams: {
      'pp-rf-wc': (p, h) => {
        const sx = x => 110 + x * 390, sy = pr => 325 - pr * 235;
        return h.wrap(
          h.axes(110, 325, 80, 520, 48, 355, 'h', 'P') +
          h.curve(u => [u, 0.88 - 3.6 * (u - 0.44) * (u - 0.44)], 0.08, 0.86, 55, sx, sy, p.grid, 1.8) +
          `<polygon points="${sx(0.24)},${sy(0.68)} ${sx(0.84)},${sy(0.68)} ${sx(0.68)},${sy(0.24)} ${sx(0.24)},${sy(0.24)}" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>` +
          h.mono(sx(0.68) + 12, sy(0.24) + 6, '1', p.stroke, 13, 'start') +
          h.mono(sx(0.84) + 12, sy(0.68), '2', p.accent, 13, 'start') +
          h.mono(sx(0.24) - 10, sy(0.68), '3', p.stroke, 13, 'end') +
          h.mono(sx(0.24) - 10, sy(0.24) + 6, '4', p.stroke, 13, 'end') +
          h.mono(sx(0.54), sy(0.74), 'Condenser Q_R', p.accent, 12) +
          h.mono(sx(0.46), sy(0.15), 'Evaporator RE', p.sage, 12.5) +
          h.pill(310, 74, 'Vapor-Compression Cycle (P-h): h₄ = h₃', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      'pp-rf-copc': (p, h) => h.wrap(
        h.axes(125, 330, 85, 515, 50, 355, 's', 'T') +
        `<rect x="195" y="108" width="220" height="142" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.mono(110, 114, 'T₂ (high)', p.accent, 13, 'end') + h.mono(110, 254, 'T₁ (low)', p.sage, 13, 'end') +
        h.mono(305, 184, 'W_net = (T₂−T₁)Δs', p.stroke, 13) +
        h.arrow(305, 102, 305, 62, 'a', 2.4) + h.mono(355, 82, 'Q_R out', p.accent, 12.5) +
        h.arrow(305, 298, 305, 254, 's', 2.4) + h.mono(362, 282, 'RE = Q_A in', p.sage, 12.5)
      ),
      'pp-rf-prod': (p, h) => h.wrap(
        h.txt(300, 38, 'Product Cooling, Freezing & Sub-Cooling Curve', p.stroke, 14.5) +
        h.axes(105, 325, 80, 525, 56, 350, 'Heat Removed Q', 'Temp t') +
        `<polyline points="120,96 225,195 395,195 495,295" fill="none" stroke="${p.accent}" stroke-width="3"/>` +
        h.mono(172, 130, 'Q₁ = mC₁Δt', p.stroke, 12) +
        h.mono(310, 182, 'Q₂ = mL_p (t = t_f)', p.accent, 13) +
        h.mono(455, 244, 'Q₃ = mC₂Δt', p.sage, 12) +
        h.mono(94, 199, 't_f', p.accent, 13, 'end')
      ),
      'pp-rf-casc-p2': (p, h) => h.wrap(
        h.txt(300, 40, 'Two-Stage Cascade Refrigeration System', p.stroke, 15) +
        h.box(165, 72, 270, 56, 'High-Temp Condenser (Loop 5–8)', { border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(165, 168, 270, 62, 'Cascade Condenser (P₂ = √(P₁P₆))', { sub: 'm₁(h₂−h₃) = m₅(h₅−h₈)', border: p.ochre, color: p.ochre, fill: p.ochreSoft }) +
        h.box(165, 270, 270, 56, 'Low-Temp Evaporator (Loop 1–4)', { border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(462, 118, 86, 52, 'Comp C2', { sub: 'W₂', border: p.accent, color: p.accent }) +
        h.box(462, 218, 86, 52, 'Comp C1', { sub: 'W₁', border: p.sage, color: p.sage }) +
        h.box(52, 118, 86, 52, 'Valve 2', { border: p.stroke }) +
        h.box(52, 218, 86, 52, 'Valve 1', { border: p.stroke })
      ),
      'pp-rf-gas-re': (p, h) => h.wrap(
        h.txt(300, 42, 'Gas Refrigeration (Reverse Brayton) Cycle', p.stroke, 15) +
        h.box(195, 76, 210, 58, 'Cooler (Q_R out)', { sub: '2 → 3 (P = c)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(80, 170, 130, 68, 'Compressor', { sub: 'W_c in (1→2)', border: p.stroke }) +
        h.box(390, 170, 130, 68, 'Expander', { sub: 'W_E out (3→4)', border: p.ochre, color: p.ochre }) +
        `<line x1="210" y1="204" x2="390" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.box(195, 270, 210, 58, 'Cold Space (RE in)', { sub: '4 → 1 (P = c)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.mono(300, 192, 'Shaft: W_net = W_c − W_E', p.stroke, 12)
      ),
      'pp-ac-w': (p, h) => {
        const sx = t => 105 + t * 8, sy = w => 330 - w * 220;
        return h.wrap(
          h.txt(300, 34, 'Psychrometric Chart & 8 Basic Air Processes', p.stroke, 14.5) +
          h.axes(105, 330, 80, 520, 52, 355, 'Dry-Bulb t_db', 'Humidity W') +
          h.curve(t => [t, 0.08 + 0.00048 * t * t], 0, 46, 55, sx, sy, p.sage, 2.8) +
          h.arrow(320, 220, 405, 220, 'a', 2.4) + h.arrow(320, 220, 235, 220, 's', 2.4) +
          h.arrow(320, 220, 320, 145, 'k', 2.2) + h.arrow(320, 220, 320, 295, 'k', 2.2) +
          h.mono(418, 224, 'Heat', p.accent, 12, 'start') + h.mono(222, 224, 'Cool', p.sage, 12, 'end') +
          h.mono(320, 134, 'Humidify', p.stroke, 11.5) + h.mono(320, 312, 'Dehumidify', p.stroke, 11.5) +
          h.mono(225, 115, '100% RH Sat. Line', p.sage, 12)
        );
      },
      'pp-ac-mix': (p, h) => h.wrap(
        h.txt(300, 44, 'Adiabatic Air Mixing & Cooling Coil Bypass', p.stroke, 15) +
        h.box(46, 102, 136, 62, 'Stream 1', { sub: 'm₁, h₁, W₁', border: p.sage, color: p.sage }) +
        h.box(46, 186, 136, 62, 'Stream 2', { sub: 'm₂, h₂, W₂', border: p.accent, color: p.accent }) +
        h.arrow(186, 133, 230, 166, 's', 2.2) + h.arrow(186, 217, 230, 184, 'a', 2.2) +
        h.box(234, 136, 122, 76, 'Mix (3)', { sub: 'm₃ = m₁ + m₂', border: p.stroke, fill: p.well }) +
        h.arrow(360, 174, 396, 174, 'k', 2.4) +
        h.box(400, 136, 156, 76, 'Coil (t_coil)', { sub: 'BF + CF = 1', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 296, 'Q_t = m_a(h_a − h_b)   ·   Condensate m_c = m_a(W_a − W_b)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-ac-qs': (p, h) => h.wrap(
        h.txt(300, 44, 'Room Sensible & Latent Load Triangle (SHR)', p.stroke, 15) +
        `<polygon points="150,285 435,285 435,115" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
        `<polyline points="435,269 419,269 419,285" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>` +
        h.mono(292, 312, 'Sensible Q_s = m_s C_pa Δt', p.sage, 13) +
        h.mono(448, 204, 'Latent Q_L', p.accent, 13, 'start') +
        h.mono(270, 184, 'Total Q_total', p.stroke, 13.5, 'end') +
        h.pill(300, 352, 'SHR = Q_s / (Q_s + Q_L)   ·   h_v = 2,442 kJ/kg', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-ac-recirc-mix': (p, h) => h.wrap(
        h.txt(300, 40, 'Air Handling Unit (AHU) with Outside Air & Recirculation', p.stroke, 14) +
        h.box(46, 118, 108, 66, 'Outside (3)', { sub: 'm_o', border: p.accent, color: p.accent }) +
        h.arrow(158, 151, 186, 151, 'a', 2.2) +
        h.box(190, 118, 92, 66, 'Mix (4)', { sub: 'm_s', border: p.ochre, color: p.ochre }) +
        h.arrow(286, 151, 314, 151, 'k', 2.2) +
        h.box(318, 118, 94, 66, 'Coil', { sub: 'Q_RE', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(416, 151, 444, 151, 's', 2.2) +
        h.box(448, 118, 112, 66, 'Room (2)', { sub: 'Supply (1)', border: p.stroke }) +
        `<polyline points="504,184 504,252 236,252 236,184" fill="none" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(370, 272, 'Return Air Recirculated m_r (2)', p.sage, 12) +
        h.pill(300, 326, 'm_s = m_o + m_r   ·   Q_RE = m_s(h₄ − h₁)', { fill: p.surface, border: p.stroke })
      ),
      'pp-ct-range': (p, h) => h.wrap(
        h.txt(300, 40, 'Cooling Tower Range & Approach Temperature Ladder', p.stroke, 14.5) +
        `<line x1="165" y1="95" x2="365" y2="95" stroke="${p.accent}" stroke-width="3"/>` +
        `<line x1="165" y1="215" x2="365" y2="215" stroke="${p.sage}" stroke-width="3"/>` +
        `<line x1="165" y1="295" x2="365" y2="295" stroke="${p.stroke}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
        h.mono(380, 100, 'Hot Water In (t_A)', p.accent, 13, 'start') +
        h.mono(380, 220, 'Cold Water Out (t_B)', p.sage, 13, 'start') +
        h.mono(380, 300, 'Air Wet-Bulb (t_wb1)', p.stroke, 13, 'start') +
        h.arrow(135, 100, 135, 210, 'a', 2.4) + h.mono(122, 160, 'Range', p.accent, 13, 'end') +
        h.arrow(135, 220, 135, 290, 's', 2.4) + h.mono(122, 260, 'Approach', p.sage, 13, 'end') +
        h.pill(300, 348, 'Effectiveness e = Range / (Range + Approach)', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-ct-vmw': (p, h) => h.wrap(
        h.txt(300, 44, 'Cooling Tower Water Balance (Make-Up = EL + BL + DL)', p.stroke, 14) +
        h.box(195, 118, 210, 130, 'Cooling Tower', { sub: 'Circulating V̇_A', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(300, 114, 300, 68, 'a', 2.6) + h.mono(395, 86, 'EL (evap) + DL (drift)', p.accent, 12) +
        h.arrow(75, 220, 190, 220, 's', 2.6) + h.mono(128, 204, 'Make-Up V̇_mw', p.sage, 12.5) +
        h.arrow(410, 220, 525, 220, 'a', 2.6) + h.mono(472, 204, 'Blowdown BL', p.accent, 12.5) +
        h.pill(300, 314, 'BL = EL / (COC − 1)   ·   DL = (0.001–0.003) V̇_A', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-ev-mass': (p, h) => h.wrap(
        h.txt(300, 40, 'Single-Effect Evaporator Mass & Solids Balance', p.stroke, 14.5) +
        h.box(215, 102, 170, 162, 'Evaporator', { sub: 'Calandria', border: p.stroke, fill: p.well }) +
        h.arrow(300, 98, 300, 58, 's', 2.6) + h.mono(402, 74, 'Vapor m_v, h_v', p.sage, 12) +
        h.arrow(75, 145, 210, 145, 'a', 2.6) + h.mono(138, 130, 'Feed m₁, x₁', p.accent, 12) +
        h.arrow(75, 225, 210, 225, 'k', 2.4) + h.mono(138, 210, 'Steam m_s, h_g', p.stroke, 12) +
        h.arrow(390, 225, 520, 225, 'k', 2.2) + h.mono(458, 210, 'Condensate h_f', p.muted, 12) +
        h.arrow(300, 268, 300, 316, 's', 2.6) + h.mono(418, 298, 'Product m₂, x₂', p.sage, 12) +
        h.pill(145, 336, 'm₁ = m₂ + m_v  ·  m₁x₁ = m₂x₂', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
      ),
      'pp-ev-cal': (p, h) => h.wrap(
        h.txt(300, 48, 'Single-Effect vs. Multiple-Effect Steam Economy', p.stroke, 15) +
        h.box(55, 118, 225, 102, 'Single Effect', { sub: 'SE = m_v / m_s ≈ 1', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(320, 118, 225, 102, 'Multiple Effect (N)', { sub: 'SE ≈ N effects (reuses vapor)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 286, 'Calandria Duty: Q = UA(T_s − T) = m_s h_fg', { fill: p.surface, border: p.stroke })
      ),
      'pp-dr-gw': (p, h) => h.wrap(
        h.txt(300, 44, 'Wet Feed (4) → Dryer → Dried Product (5)', p.stroke, 15) +
        `<rect x="65" y="112" width="110" height="82" rx="6" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>` +
        `<rect x="65" y="194" width="110" height="86" rx="6" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(120, 156, 'Water m_M4', p.accent, 12) + h.mono(120, 240, 'Bone-Dry m_BD', p.sage, 12) +
        h.arrow(195, 195, 395, 195, 's', 2.8) + h.mono(295, 178, 'm_BD stays CONSTANT', p.sage, 13) +
        `<rect x="425" y="168" width="110" height="26" rx="4" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2"/>` +
        `<rect x="425" y="194" width="110" height="86" rx="6" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(480, 156, 'Less m_M5', p.accent, 11.5) + h.mono(480, 240, 'Same m_BD', p.sage, 12) +
        h.pill(300, 326, 'M = R / (1 + R)   ·   R = M / (1 − M)', { fill: p.surface, border: p.stroke })
      ),
      'pp-dr-mr': (p, h) => {
        const sx = t => 105 + t * 8, sy = w => 325 - w * 220;
        return h.wrap(
          h.txt(300, 34, 'Dryer Psychrometric Process Lines (1 → 2 → 3)', p.stroke, 14.5) +
          h.axes(105, 325, 80, 520, 52, 355, 't_db', 'W') +
          h.curve(t => [t, 0.08 + 0.0005 * t * t], 0, 46, 55, sx, sy, p.grid, 1.8) +
          h.arrow(170, 275, 385, 275, 'a', 2.8) +
          h.arrow(385, 275, 285, 185, 's', 2.8) +
          h.arrow(385, 275, 385, 150, 'o', 2.6) +
          h.mono(278, 298, 'Heater (W₁ = W₂)', p.accent, 12) +
          h.mono(258, 172, '3_adiab (h₂=h₃)', p.sage, 12) +
          h.mono(400, 150, '3_iso (t_db=c)', p.ochre, 12, 'start')
        );
      },
      'pp-pi-sched': (p, h) => h.wrap(
        h.txt(300, 44, 'Pipe Wall Schedule Classes & PME Color Codes', p.stroke, 15) +
        h.box(46, 102, 156, 86, 'Sched 40', { sub: 'Standard (STD)', border: p.sage, color: p.sage }) +
        h.box(222, 102, 156, 86, 'Sched 80', { sub: 'Extra Strong (XS)', border: p.ochre, color: p.ochre }) +
        h.box(398, 102, 156, 86, 'Sched 160', { sub: 'Double XS (XXS)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(55, 224, 490, 92, 'PME Pipe Color Code', { sub: 'Green: Water · Silver-Gray: Steam · Red: Fire · Lt Blue: Air · Brown: Oil', border: p.stroke, fill: p.well })
      ),
      'pp-mh-pneu': (p, h) => h.wrap(
        h.txt(300, 42, 'Inclined Belt Conveyor & Pneumatic Venturi Feeder', p.stroke, 14.5) +
        `<circle cx="115" cy="255" r="24" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<circle cx="475" cy="145" r="24" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<line x1="108" y1="232" x2="468" y2="122" stroke="${p.accent}" stroke-width="3.2"/>` +
        `<line x1="122" y1="278" x2="482" y2="168" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<line x1="475" y1="145" x2="475" y2="255" stroke="${p.sage}" stroke-width="2" stroke-dasharray="5 4"/>` +
        h.mono(285, 160, 'Center Distance C (ft)', p.accent, 12.5) +
        h.mono(488, 205, 'Rise h', p.sage, 12.5, 'start') +
        h.pill(300, 326, 'HP = 0.4 + (ṁ/2000)(0.00325C/100 + 0.01h/10)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-mh-ca': (p, h) => h.wrap(
        h.txt(300, 40, 'Vertical Bucket Elevator Geometry', p.stroke, 15) +
        `<circle cx="235" cy="108" r="26" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<circle cx="235" cy="292" r="26" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<line x1="209" y1="108" x2="209" y2="292" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<line x1="261" y1="108" x2="261" y2="292" stroke="${p.accent}" stroke-width="2.8"/>` +
        `<rect x="261" y="142" width="22" height="18" rx="3" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<rect x="261" y="196" width="22" height="18" rx="3" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<rect x="261" y="250" width="22" height="18" rx="3" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        h.mono(300, 178, 'Spacing b', p.sage, 12.5, 'start') +
        h.mono(300, 210, 'Bucket Vol V_B', p.accent, 12.5, 'start') +
        h.pill(425, 118, 'CA = V_B · v / b', { fill: p.surface, border: p.sage, color: p.sage }) +
        h.pill(425, 282, 'Lift P = W v_e = ṁ h', { fill: p.surface, border: p.accent, color: p.accent })
      ),
      'pp-el-ohm': (p, h) => h.wrap(
        h.txt(300, 44, 'Series vs. Parallel Resistors & Cable Insulation', p.stroke, 15) +
        h.box(55, 102, 225, 96, 'Series Circuit', { sub: 'R_t = ΣRᵢ · I same · E adds', border: p.accent, color: p.accent }) +
        h.box(320, 102, 225, 96, 'Parallel Circuit', { sub: '1/R_t = Σ(1/Rᵢ) · E same · I adds', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 260, 'Total Power ALWAYS Adds:  P_t = P₁ + P₂ + ... + Pₙ', { fill: p.surface, border: p.stroke }) +
        h.mono(300, 310, 'Wire area in Circular Mils: CM = d² (1 in = 1,000 mil)', p.muted, 12)
      ),
      'pp-el-emf': (p, h) => h.wrap(
        h.txt(300, 46, 'DC Armature Winding Comparison (Lap vs. Wave)', p.stroke, 15) +
        h.box(55, 114, 225, 108, 'Lap Winding', { sub: 'a = mP · Brushes = P (High I)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(320, 114, 225, 108, 'Wave Winding', { sub: 'a = 2m · Brushes = 2 (High V)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 290, 'Generated EMF: E = (P N Z Φ) / (60 a)   ·   1 Wb = 10⁸ maxwells', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-el-shunt-e': (p, h) => h.wrap(
        h.txt(300, 42, 'Self-Excited DC Generator Circuits', p.stroke, 15) +
        h.box(46, 100, 156, 92, 'Shunt Gen.', { sub: "E = V_L + I_a R_a'", border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(222, 100, 156, 92, 'Long-Shunt', { sub: 'I_sh = V_L / R_sh', border: p.ochre, color: p.ochre }) +
        h.box(398, 100, 156, 92, 'Short-Shunt', { sub: 'I_sh = (V_L+I_seR_se)/R_sh', border: p.accent, color: p.accent }) +
        h.pill(300, 264, 'Generator: E > V_L  ·  I_a = I_L + I_sh (except series: I_a = I_L)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-el-vr': (p, h) => {
        const sx = i => 115 + i * 76, sy = v => 325 - v * 58;
        return h.wrap(
          h.txt(300, 34, 'DC Generator Drooping Characteristic & %VR', p.stroke, 14.5) +
          h.axes(115, 325, 80, 520, 52, 355, 'Load Current I', 'Voltage V') +
          `<line x1="${sx(0)}" y1="${sy(4.0)}" x2="${sx(4.4)}" y2="${sy(3.15)}" stroke="${p.accent}" stroke-width="3"/>` +
          `<line x1="${sx(0)}" y1="${sy(4.0)}" x2="${sx(4.4)}" y2="${sy(4.0)}" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
          `<line x1="${sx(4.4)}" y1="${sy(3.15)}" x2="${sx(4.4)}" y2="325" stroke="${p.grid}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
          h.mono(102, sy(4.0) + 4, 'V_NL', p.stroke, 12.5, 'end') +
          h.mono(102, sy(3.15) + 4, 'V_FL', p.accent, 12.5, 'end') +
          h.mono(sx(4.4), 346, 'I_FL', p.stroke, 12.5) +
          h.pill(320, 240, 'Slope ΔV/ΔI = (%VR · V_FL) / (100 I_FL)', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-el-torque': (p, h) => h.wrap(
        h.txt(300, 42, 'DC Motor Power Conversion & Pony Brake', p.stroke, 15) +
        h.box(46, 122, 140, 84, 'Electrical In', { sub: 'P_in = V_s · I_m', border: p.accent, color: p.accent }) +
        h.arrow(190, 164, 224, 164, 'k', 2.4) +
        h.box(228, 122, 146, 84, 'Armature P_d', { sub: 'P_d = E_b · I_a', border: p.ochre, color: p.ochre }) +
        h.arrow(378, 164, 412, 164, 's', 2.4) +
        h.box(416, 122, 140, 84, 'Shaft Output', { sub: 'T = 9.55 P_d / N', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 282, 'HP = (2π T N) / 33,000  (T in ft·lb, N in rpm)', { fill: p.surface, border: p.stroke })
      ),
      'pp-el-start': (p, h) => h.wrap(
        h.txt(300, 44, 'DC Motor Starting Rheostat (E_b = 0 at Standstill)', p.stroke, 14.5) +
        h.box(50, 122, 118, 84, 'Supply V_s', { sub: 'I_m = I_a + I_sh', border: p.accent, color: p.accent }) +
        h.arrow(172, 164, 206, 164, 'a', 2.4) +
        h.box(210, 122, 156, 84, 'Starter R', { sub: "R = V_s/I_as − R_a'", border: p.ochre, color: p.ochre, fill: p.ochreSoft }) +
        h.arrow(370, 164, 404, 164, 's', 2.4) +
        h.box(408, 122, 146, 84, 'Armature', { sub: "E_b = V_s − I_a R_a'", border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 282, 'Speed Regulation: %NR = (N_NL − N_FL) / N_FL × 100', { fill: p.surface, border: p.stroke, size: 11.5 })
      )
    }
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'pp-rf-re': 'pp-rf-wc',
      'pp-rf-qr': 'pp-rf-wc',
      'pp-rf-cop': 'pp-rf-wc',
      'pp-rf-kwton': 'pp-rf-wc',
      'pp-rf-eer': 'pp-rf-wc',
      'pp-rf-coph': 'pp-rf-copc',
      'pp-rf-sh': 'pp-rf-copc',
      'pp-rf-sc': 'pp-rf-copc',
      'pp-rf-casc-bal': 'pp-rf-casc-p2',
      'pp-rf-casc-cop': 'pp-rf-casc-p2',
      'pp-rf-gas-wnet': 'pp-rf-gas-re',
      'pp-ac-rh': 'pp-ac-w',
      'pp-ac-v': 'pp-ac-w',
      'pp-ac-h': 'pp-ac-w',
      'pp-ac-bfc': 'pp-ac-mix',
      'pp-ac-cf': 'pp-ac-mix',
      'pp-ac-qt': 'pp-ac-mix',
      'pp-ac-ql': 'pp-ac-qs',
      'pp-ac-shr': 'pp-ac-qs',
      'pp-ac-recirc-qre': 'pp-ac-recirc-mix',
      'pp-ac-qv': 'pp-ac-recirc-mix',
      'pp-ct-appr': 'pp-ct-range',
      'pp-ct-eff': 'pp-ct-range',
      'pp-ct-bal': 'pp-ct-range',
      'pp-ct-mmw': 'pp-ct-vmw',
      'pp-ct-coc': 'pp-ct-vmw',
      'pp-ct-bl': 'pp-ct-vmw',
      'pp-ev-solids': 'pp-ev-mass',
      'pp-ev-enth': 'pp-ev-mass',
      'pp-ev-se': 'pp-ev-cal',
      'pp-dr-m': 'pp-dr-gw',
      'pp-dr-r': 'pp-dr-gw',
      'pp-dr-bd': 'pp-dr-gw',
      'pp-dr-qsup': 'pp-dr-mr',
      'pp-dr-eff': 'pp-dr-mr',
      'pp-pi-tmin': 'pp-pi-sched',
      'pp-pi-diam': 'pp-pi-sched',
      'pp-mh-belt': 'pp-mh-pneu',
      'pp-mh-pow': 'pp-mh-ca',
      'pp-el-pow': 'pp-el-ohm',
      'pp-el-res': 'pp-el-ohm',
      'pp-el-cm': 'pp-el-ohm',
      'pp-el-temp': 'pp-el-ohm',
      'pp-el-paths': 'pp-el-emf',
      'pp-el-wave': 'pp-el-emf',
      'pp-el-shunt-i': 'pp-el-shunt-e',
      'pp-el-lshunt': 'pp-el-shunt-e',
      'pp-el-eff': 'pp-el-vr',
      'pp-el-emax': 'pp-el-vr',
      'pp-el-droop': 'pp-el-vr',
      'pp-el-eb': 'pp-el-torque',
      'pp-el-hp': 'pp-el-torque',
      'pp-el-mvolt': 'pp-el-start',
      'pp-el-nr': 'pp-el-start'
    });
  }
})();