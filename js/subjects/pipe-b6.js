// Power & Industrial Plant Engineering (PIPE) — Batch 6 (Pages 28–38)
// Refrigeration, Airconditioning, Cooling Tower, Evaporators, Dryers, Piping, Materials Handling & AC/DC Machinery
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== REFRIGERATION (Pages 28–29) ====================
      {
        id: 'pp-rf-vcc',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Vapor-Compression Cycle, COP, EER & Power per Ton',
        latex: String.raw`W_c = m(h_2 - h_1),\qquad RE = m(h_1 - h_4),\qquad COP = \frac{RE}{W_c},\qquad \frac{\text{kW}}{\text{TON}} = \frac{3.516}{COP}`,
        fallbackHtml: 'W<sub>c</sub> = m(h<sub>2</sub>&minus;h<sub>1</sub>), RE = m(h<sub>1</sub>&minus;h<sub>4</sub>), COP = RE/W<sub>c</sub>, kW/TON = 3.516/COP',
        legend: [
          ['States 1&ndash;4', '1 comp. in, 2 comp. out, 3 cond. out, 4 valve out (h<sub>4</sub> = h<sub>3</sub> = h<sub>f4</sub> + xh<sub>fg4</sub>); Q<sub>R</sub> = m(h<sub>2</sub>&minus;h<sub>3</sub>)'],
          ['EER, HP/TON', 'EER = 3.412 COP; HP/TON = 4.71/COP; PPT = W<sub>c</sub>/TR; 1 TR = 12,000 Btu/hr = 3.516 kW'],
          ['&eta;<sub>R</sub>, V<sub>1</sub>', 'refrigeration eff. &eta;<sub>R</sub> = (COP<sub>sys</sub>/COP<sub>Carnot</sub>)&times;100%; suction flow V<sub>1</sub> = mv<sub>1</sub>']
        ]
      },
      {
        id: 'pp-rf-carnot-load',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Reverse Carnot, Cooling Load, Superheat & Compressor',
        latex: String.raw`COP_c = \frac{T_1}{T_2 - T_1},\qquad COP_H = COP_c + 1,\qquad SH = t_1 - t_{\text{evap}},\qquad SC = t_{\text{con}} - t_3`,
        fallbackHtml: 'COP<sub>c</sub> = T<sub>1</sub>/(T<sub>2</sub>&minus;T<sub>1</sub>), COP<sub>H</sub> = COP<sub>c</sub>+1, SH = t<sub>1</sub>&minus;t<sub>evap</sub>, SC = t<sub>con</sub>&minus;t<sub>3</sub>',
        legend: [
          ['Reverse Carnot', 'RE = T<sub>1</sub>(s<sub>1</sub>&minus;s<sub>4</sub>), Q<sub>R</sub> = T<sub>2</sub>(s<sub>1</sub>&minus;s<sub>4</sub>), W<sub>net</sub> = (T<sub>2</sub>&minus;T<sub>1</sub>)(s<sub>1</sub>&minus;s<sub>4</sub>); temps absolute'],
          ['Water loads', 'chilled liquid RE = m<sub>L</sub>C<sub>p</sub>(t<sub>1</sub>&minus;t<sub>2</sub>); condenser water Q<sub>R</sub> = m<sub>w</sub>C<sub>p</sub>(t<sub>2</sub>&minus;t<sub>1</sub>), V&#775; = m<sub>w</sub>/&rho;<sub>w</sub>'],
          ['Recip. comp.', 'V<sub>D</sub> = (&pi;/4)D&sup2;LNn<sub>c</sub> (&times;2 double-acting); e<sub>v</sub> = 1 + c &minus; c(P<sub>2</sub>/P<sub>1</sub>)<sup>1/n</sup>, c = 1/(r<sub>k</sub>&minus;1)']
        ]
      },
      {
        id: 'pp-rf-product',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Product Cooling & Freezing Load',
        latex: String.raw`Q = Q_1 + Q_2 + Q_3 = mC_1(t_1 - t_f) + mL_p + mC_2(t_f - t_2)`,
        fallbackHtml: 'Q = mC<sub>1</sub>(t<sub>1</sub>&minus;t<sub>f</sub>) + mL<sub>p</sub> + mC<sub>2</sub>(t<sub>f</sub>&minus;t<sub>2</sub>)',
        legend: [
          ['Q<sub>1</sub>, Q<sub>2</sub>, Q<sub>3</sub>', 'sensible above freezing (C<sub>1</sub>), latent freezing (L<sub>p</sub>), sensible sub-cooling below freezing (C<sub>2</sub>)'],
          ['No phase change', 'when t<sub>2</sub> &ge; t<sub>f</sub>: Q = mC(t<sub>1</sub> &minus; t<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-rf-cascade',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Cascade Refrigeration System',
        latex: String.raw`P_2 = \sqrt{P_1 P_6},\qquad m_5 h_5 + m_1 h_3 = m_5 h_8 + m_1 h_2,\qquad COP = \frac{m_1(h_1 - h_4)}{W_1 + W_2}`,
        fallbackHtml: 'P<sub>2</sub> = &radic;(P<sub>1</sub>P<sub>6</sub>), m<sub>5</sub>h<sub>5</sub> + m<sub>1</sub>h<sub>3</sub> = m<sub>5</sub>h<sub>8</sub> + m<sub>1</sub>h<sub>2</sub>, COP = Q<sub>A</sub>/(W<sub>1</sub>+W<sub>2</sub>)',
        legend: [
          ['Loops', 'low-temp loop 1&ndash;4 (flow m<sub>1</sub>); high-temp loop 5&ndash;8 (flow m<sub>5</sub>); P<sub>3</sub> = P<sub>8</sub> = P<sub>5</sub> = P<sub>2</sub>'],
          ['Compressor work', 'W<sub>1</sub> = m<sub>1</sub>(h<sub>2</sub> &minus; h<sub>1</sub>), W<sub>2</sub> = m<sub>5</sub>(h<sub>6</sub> &minus; h<sub>5</sub>); evaporator load Q<sub>A</sub> = m<sub>1</sub>(h<sub>1</sub> &minus; h<sub>4</sub>)']
        ]
      },
      {
        id: 'pp-rf-gas',
        subject: 'power-plant',
        topics: ['pp-refrigeration'],
        category: '2d',
        measure: 'other',
        title: 'Gas Refrigeration (Reverse Brayton Cycle)',
        latex: String.raw`RE = mC_p(T_1 - T_4),\qquad W_c = \frac{k}{k-1}P_1 V_1\!\left[\left(\frac{P_2}{P_1}\right)^{\frac{k-1}{k}} - 1\right],\qquad W_E = \frac{k}{k-1}P_3 V_3\!\left[1 - \left(\frac{P_4}{P_3}\right)^{\frac{k-1}{k}}\right]`,
        fallbackHtml: 'RE = mC<sub>p</sub>(T<sub>1</sub>&minus;T<sub>4</sub>), W<sub>net</sub> = W<sub>c</sub> &minus; W<sub>E</sub>, COP = RE/W<sub>net</sub>',
        legend: [
          ['Heat &amp; COP', 'Q<sub>R</sub> = mC<sub>p</sub>(T<sub>3</sub> &minus; T<sub>2</sub>); net work W<sub>net</sub> = W<sub>c</sub> &minus; W<sub>E</sub>; COP = RE / W<sub>net</sub>'],
          ['Exponents', 'use k for isentropic compression/expansion; replace k with n for polytropic']
        ]
      },

      // ==================== AIRCONDITIONING (Pages 30–31) ====================
      {
        id: 'pp-ac-psychro',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Psychrometric Properties of Moist Air',
        latex: String.raw`W = 0.622\frac{P_v}{P_t - P_v},\qquad RH = \frac{P_v}{P_{\text{sat}}},\qquad v = \frac{R_a(t_{db} + 273)}{P_t - P_v},\qquad h = C_p t_{db} + W h_g`,
        fallbackHtml: 'W = 0.622 P<sub>v</sub>/(P<sub>t</sub>&minus;P<sub>v</sub>), RH = P<sub>v</sub>/P<sub>sat</sub>, v = R<sub>a</sub>(t<sub>db</sub>+273)/(P<sub>t</sub>&minus;P<sub>v</sub>), h = C<sub>p</sub>t<sub>db</sub> + Wh<sub>g</sub>',
        legend: [
          ['Dalton &amp; &mu;', 'P<sub>t</sub> = P<sub>a</sub> + P<sub>v</sub>; W<sub>sat</sub> = 0.622P<sub>sat</sub>/(P<sub>t</sub>&minus;P<sub>sat</sub>); &mu; = W/W<sub>sat</sub> = RH(P<sub>atm</sub>&minus;P<sub>sat</sub>)/(P<sub>atm</sub>&minus;P<sub>v</sub>)'],
          ['Constants', 'R<sub>a</sub> = 0.287 kJ/(kg&middot;K) [Eng: 53.35 ft&middot;lbf/(lbm&middot;&deg;R), +460]; h<sub>g</sub> &approx; 2501.5 kJ/kg']
        ]
      },
      {
        id: 'pp-ac-mixing',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Adiabatic Air Mixing, Coil Bypass & Cooling Capacity',
        latex: String.raw`m_1 h_1 + m_2 h_2 = (m_1 + m_2)h_3,\qquad BF_C = \frac{t_b - t_{\text{coil}}}{t_a - t_{\text{coil}}},\qquad CF = 1 - BF,\qquad Q_t = m_a(h_a - h_b)`,
        fallbackHtml: 'm<sub>1</sub>h<sub>1</sub>+m<sub>2</sub>h<sub>2</sub> = m<sub>3</sub>h<sub>3</sub>, BF<sub>C</sub> = (t<sub>b</sub>&minus;t<sub>coil</sub>)/(t<sub>a</sub>&minus;t<sub>coil</sub>), CF = 1&minus;BF',
        legend: [
          ['Mixing', 'm<sub>1</sub> + m<sub>2</sub> = m<sub>3</sub>; moisture m<sub>1</sub>W<sub>1</sub> + m<sub>2</sub>W<sub>2</sub> = m<sub>3</sub>W<sub>3</sub> (state 3 lies on line 1&ndash;2)'],
          ['Coils &amp; Cond.', 'heating BF<sub>H</sub> = (t<sub>coil</sub>&minus;t<sub>b</sub>)/(t<sub>coil</sub>&minus;t<sub>a</sub>); condensate m<sub>c</sub> = m<sub>a</sub>(W<sub>a</sub>&minus;W<sub>b</sub>); 1 TR = 3.516 kW']
        ]
      },
      {
        id: 'pp-ac-loads',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Sensible Load, Latent Load, SHR & All-Outside-Air Coil',
        latex: String.raw`Q_s = m_s C_{pa}(t_2 - t_1),\qquad Q_L = m_s h_v(W_2 - W_1),\qquad SHR = \frac{Q_s}{Q_s + Q_L},\qquad Q_{RE} = m_s(h_3 - h_1)`,
        fallbackHtml: 'Q<sub>s</sub> = m<sub>s</sub>C<sub>pa</sub>(t<sub>2</sub>&minus;t<sub>1</sub>), Q<sub>L</sub> = m<sub>s</sub>h<sub>v</sub>(W<sub>2</sub>&minus;W<sub>1</sub>), SHR = Q<sub>s</sub>/Q<sub>total</sub>, Q<sub>RE</sub> = m<sub>s</sub>(h<sub>3</sub>&minus;h<sub>1</sub>)',
        legend: [
          ['States', '1 = supply air, 2 = room/return air, 3 = outside air; h<sub>v</sub> = 2442 kJ/kg'],
          ['Chart directions', 'sensible: horizontal (W const.); humidify: up; cool + dehumidify: down-left']
        ]
      },
      {
        id: 'pp-ac-recirc',
        subject: 'power-plant',
        topics: ['pp-aircon'],
        category: '2d',
        measure: 'other',
        title: 'Air Handling with Outside Air & Recirculation',
        latex: String.raw`m_s = m_o + m_r,\qquad m_o h_3 + m_r h_2 = m_s h_4,\qquad Q_{RE} = m_s(h_4 - h_1),\qquad Q_v = m_o(h_3 - h_1)`,
        fallbackHtml: 'm<sub>s</sub> = m<sub>o</sub> + m<sub>r</sub>, m<sub>o</sub>h<sub>3</sub> + m<sub>r</sub>h<sub>2</sub> = m<sub>s</sub>h<sub>4</sub>, Q<sub>RE</sub> = m<sub>s</sub>(h<sub>4</sub>&minus;h<sub>1</sub>), Q<sub>v</sub> = m<sub>o</sub>(h<sub>3</sub>&minus;h<sub>1</sub>)',
        legend: [
          ['Streams', 'm<sub>s</sub> supply (1), m<sub>r</sub> return (2), m<sub>o</sub> outside (3), mixed state before coil (4)'],
          ['Split coil load', 'Q<sub>RE</sub> = m<sub>o</sub>(h<sub>3</sub> &minus; h<sub>1</sub>) + m<sub>r</sub>(h<sub>2</sub> &minus; h<sub>1</sub>) = ventilation + recirculated load']
        ]
      },

      // ==================== COOLING TOWER (Page 32) ====================
      {
        id: 'pp-ct-perf',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Range, Approach, Effectiveness & Balance',
        latex: String.raw`\text{Range} = t_A - t_B,\qquad \text{Approach} = t_B - t_{wb1},\qquad e = \frac{t_A - t_B}{t_A - t_{wb1}}\times 100\%,\qquad m_A C_{pw}(t_A - t_B) = m_1(h_2 - h_1)`,
        fallbackHtml: 'Range = t<sub>A</sub>&minus;t<sub>B</sub>, Approach = t<sub>B</sub>&minus;t<sub>wb1</sub>, e = Range/(Range+Approach)&times;100%',
        legend: [
          ['Temperatures', 't<sub>A</sub> hot water in, t<sub>B</sub> cold water out, t<sub>wb1</sub> entering air wet-bulb temp'],
          ['Full balance', 'Q<sub>water</sub> = m<sub>A</sub>(h<sub>A</sub>&minus;h<sub>B</sub>); w/ make-up: m<sub>1</sub>h<sub>1</sub> + m<sub>A</sub>h<sub>A</sub> + m<sub>mw</sub>h<sub>mw</sub> = m<sub>2</sub>h<sub>2</sub> + m<sub>B</sub>h<sub>B</sub> (m<sub>1</sub>=m<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-ct-losses',
        subject: 'power-plant',
        topics: ['pp-cooling-tower'],
        category: '2d',
        measure: 'other',
        title: 'Cooling Tower Make-Up, Evaporation, Blowdown & Drift',
        latex: String.raw`m_{mw} = m_1(W_2 - W_1),\qquad \dot{V}_{mw} = EL + BL + DL,\qquad COC = \frac{TDS_{\text{recirc}}}{TDS_{\text{makeup}}},\qquad BL = \frac{EL}{COC - 1}`,
        fallbackHtml: 'm<sub>mw</sub> = m<sub>1</sub>(W<sub>2</sub>&minus;W<sub>1</sub>), V&#775;<sub>mw</sub> = EL + BL + DL, BL = EL / (COC &minus; 1)',
        legend: [
          ['Evaporation EL', 'EL = V&#775;<sub>A</sub>C<sub>pw</sub>(t<sub>A</sub>&minus;t<sub>B</sub>)/h<sub>fg</sub> (h<sub>fg</sub> &approx; 2442 kJ/kg) or Perry: 0.00085&times;1.8&times;V&#775;<sub>A</sub>(t<sub>A</sub>&minus;t<sub>B</sub>)'],
          ['Drift &amp; Blowdown', 'DL = (0.001&ndash;0.003)V&#775;<sub>A</sub> (0.001V&#775;<sub>A</sub> w/ eliminators); w/ drift: BL = [EL + (1&minus;COC)DL]/(COC&minus;1)']
        ]
      },

      // ==================== EVAPORATORS (Page 33) ====================
      {
        id: 'pp-ev-balance',
        subject: 'power-plant',
        topics: ['pp-evaporators'],
        category: '2d',
        measure: 'other',
        title: 'Single-Effect Evaporator Mass, Solids & Enthalpy Balances',
        latex: String.raw`m_1 = m_2 + m_v,\qquad m_1 x_1 = m_2 x_2 + m_v x_v,\qquad m_1 h_1 + m_s h_g = m_v h_v + m_s h_f + m_2 h_2`,
        fallbackHtml: 'm<sub>1</sub> = m<sub>2</sub> + m<sub>v</sub>, m<sub>1</sub>x<sub>1</sub> = m<sub>2</sub>x<sub>2</sub>, m<sub>1</sub>h<sub>1</sub> + m<sub>s</sub>h<sub>g</sub> = m<sub>v</sub>h<sub>v</sub> + m<sub>s</sub>h<sub>f</sub> + m<sub>2</sub>h<sub>2</sub>',
        legend: [
          ['Streams', '1 = feed (m<sub>1</sub>, x<sub>1</sub>, h<sub>1</sub>), 2 = concentrated product (m<sub>2</sub>, x<sub>2</sub>, h<sub>2</sub>), v = vapor (x<sub>v</sub> = 0 usually), s = steam'],
          ['Feed enthalpy', 'h<sub>1</sub> = C<sub>p1</sub>(T<sub>1</sub> &minus; T<sub>solution</sub>), where T<sub>solution</sub> = T<sub>v</sub> + T<sub>bpe</sub> (boiling-point elevation)']
        ]
      },
      {
        id: 'pp-ev-calandria',
        subject: 'power-plant',
        topics: ['pp-evaporators'],
        category: '2d',
        measure: 'other',
        title: 'Evaporator Calandria Heat Transfer & Steam Economy',
        latex: String.raw`Q = UA(T_s - T) = m_s(h_g - h_f) = m_s h_{fg},\qquad SE = \frac{m_v}{m_s}`,
        fallbackHtml: 'Q = UA(T<sub>s</sub>&minus;T) = m<sub>s</sub>h<sub>fg</sub>, SE = m<sub>v</sub>/m<sub>s</sub>',
        legend: [
          ['U, A, T<sub>s</sub>, T', 'overall heat-transfer coeff., calandria area, saturated steam temp, and evaporator temp'],
          ['Steam Economy', 'single effect SE &approx; 1; multiple-effect SE &approx; number of effects']
        ]
      },

      // ==================== DRYERS (Page 34) ====================
      {
        id: 'pp-dr-moisture',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Dryer Wet-Basis vs. Dry-Basis Moisture & Bone-Dry Mass',
        latex: String.raw`m_{GW} = m_M + m_{BD},\qquad M = \frac{m_M}{m_{GW}},\qquad R = \frac{m_M}{m_{BD}},\qquad m_{BD} = m_{GW}(1 - M) = \frac{m_{GW}}{1 + R}`,
        fallbackHtml: 'm<sub>GW</sub> = m<sub>M</sub>+m<sub>BD</sub>, M = m<sub>M</sub>/m<sub>GW</sub>, R = m<sub>M</sub>/m<sub>BD</sub>, m<sub>BD</sub> = m<sub>GW</sub>(1&minus;M)',
        legend: [
          ['Wet vs. Dry basis', 'M = R/(1 + R) and R = M/(1 &minus; M); R is also called moisture regain'],
          ['Constant mass', 'bone-dry solid weight never changes through dryer: m<sub>BD4</sub> = m<sub>BD5</sub>']
        ]
      },
      {
        id: 'pp-dr-process',
        subject: 'power-plant',
        topics: ['pp-dryers'],
        category: '2d',
        measure: 'other',
        title: 'Dryer Moisture Removal, Heater Load & Process Lines',
        latex: String.raw`m_R = m_{GW4} - m_{GW5} = m_a(W_3 - W_2),\qquad Q_{\text{sup}} = m_a(h_2 - h_1),\qquad e = \frac{Q_{\text{material}}}{Q_{\text{sup}}}\times 100\%`,
        fallbackHtml: 'm<sub>R</sub> = m<sub>GW4</sub>&minus;m<sub>GW5</sub> = m<sub>a</sub>(W<sub>3</sub>&minus;W<sub>2</sub>), Q<sub>sup</sub> = m<sub>a</sub>(h<sub>2</sub>&minus;h<sub>1</sub>)',
        legend: [
          ['Stations 1&ndash;5', '1 fresh air, 2 heated air (W<sub>1</sub>=W<sub>2</sub>), 3 moist exhaust, 4 wet feed, 5 dried product'],
          ['Dryer paths', 'adiabatic: h<sub>2</sub> = h<sub>3</sub> (W rises); isothermal: t<sub>db2</sub> = t<sub>db3</sub>; non-adiabatic: h<sub>1</sub> &ne; h<sub>2</sub>']
        ]
      },

      // ==================== PIPING SYSTEMS (Page 35) ====================
      {
        id: 'pp-pi-sched',
        subject: 'power-plant',
        topics: ['pp-piping'],
        category: '2d',
        measure: 'other',
        title: 'Pipe Schedule, Minimum Wall Thickness & Sizing',
        latex: String.raw`\text{SCHED} = \frac{1000P}{S},\qquad t_{\min} = \frac{PD}{2S + yP} + C,\qquad D = \sqrt{\frac{4Q}{\pi v}}`,
        fallbackHtml: 'SCHED = 1000P/S, t<sub>min</sub> = PD/(2S + yP) + C, D = &radic;(4Q/&pi;v)',
        legend: [
          ['Schedule classes', 'P and S in psi; Sched 40 = STD (&le;10"), Sched 80 = XS (&le;8"), Sched 160 = XXS'],
          ['t<sub>min</sub> variants', 'power piping uses y; industrial/gas &amp; refrigeration piping use y = 0.8: PD/(2S + 0.8P) + C'],
          ['PME color code', 'Water: green &middot; Steam: silver-gray &middot; Air: light blue &middot; Fire: safety red &middot; Oil: brown &middot; Acid: violet']
        ]
      },

      // ==================== MATERIALS HANDLING (Page 36) ====================
      {
        id: 'pp-mh-convey',
        subject: 'power-plant',
        topics: ['pp-mat-handling'],
        category: '2d',
        measure: 'other',
        title: 'Pneumatic Conveying Velocity & Belt Conveyor HP',
        latex: String.raw`v_{\text{fpm}} = 15,000\!\left(\frac{SG}{SG + 1}\right)\sqrt{d_{\text{in}}},\qquad HP = 0.4 + \left(\frac{\dot{m}}{2000}\right)\!\left(\frac{0.00325C}{100} + \frac{0.01h}{10}\right)`,
        fallbackHtml: 'v<sub>fpm</sub> = 15,000[SG/(SG+1)]&radic;d<sub>in</sub>, HP = 0.4 + (m&#775;/2000)(0.00325C/100 + 0.01h/10)',
        legend: [
          ['Pneumatic lift', 'theoretical air velocity (ft/min) to lift smooth sphere of diameter d<sub>in</sub> (in)'],
          ['Belt HP &amp; SAR', 'm&#775; (lbm/hr), pulley centers C (ft), lift h (ft); Venturi SAR = vol. air flow / mass of solids']
        ]
      },
      {
        id: 'pp-mh-elevator',
        subject: 'power-plant',
        topics: ['pp-mat-handling'],
        category: '2d',
        measure: 'other',
        title: 'Bucket Elevator Capacity & Lifting Power',
        latex: String.raw`CA = \frac{V_B v}{b},\qquad P = W v_e = \dot{m} h`,
        fallbackHtml: 'CA = V<sub>B</sub>v / b, P = Wv<sub>e</sub> = m&#775;h',
        legend: [
          ['V<sub>B</sub>, v, b', 'single bucket volume, belt/chain speed, and center-to-center bucket spacing'],
          ['P (lifting)', 'total carried weight W &times; elevator speed v<sub>e</sub>, or weight flow rate m&#775; &times; lift height h']
        ]
      },

      // ==================== AC & DC MACHINERY (Pages 37–38) ====================
      {
        id: 'pp-el-basic',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'Ohm\'s Law, Wire Resistance, Circular Mils & Temp. Effect',
        latex: String.raw`E = IR,\qquad P = IE = I^2R = \frac{E^2}{R},\qquad R = \frac{\rho L}{A},\qquad CM = d^2,\qquad R_2 = R_1\big[1 + \alpha(t_2 - t_1)\big]`,
        fallbackHtml: 'E = IR, P = I&sup2;R = E&sup2;/R, R = &rho;L/A, CM = d&sup2;, R<sub>2</sub> = R<sub>1</sub>[1 + &alpha;&Delta;t]',
        legend: [
          ['Conductance &amp; Cable', 'G = 1/R = SA/L; wire vol. V = AL; cable insulation R = [&rho;/(2&pi;L)]ln(r<sub>o</sub>/r<sub>i</sub>); 1 in = 1000 mil'],
          ['Networks', 'series: R<sub>t</sub> = &Sigma;R<sub>i</sub>; parallel: R<sub>t</sub> = (&Sigma;R<sub>i</sub><sup>&minus;1</sup>)<sup>&minus;1</sup>; total power P<sub>t</sub> = &Sigma;P<sub>i</sub> always']
        ]
      },
      {
        id: 'pp-el-dc-wind',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Generator Armature Windings & Generated EMF',
        latex: String.raw`E = \frac{PNZ\Phi}{60a} = kN\Phi,\qquad a_{\text{lap}} = mP,\qquad a_{\text{wave}} = 2m,\qquad N_c = \frac{Z}{2}`,
        fallbackHtml: 'E = PNZ&Phi;/(60a), a<sub>lap</sub> = mP, a<sub>wave</sub> = 2m, N<sub>c</sub> = Z/2',
        legend: [
          ['Conductors Z', 'Z = (elements/slot)(slots); brushes N<sub>lap</sub> = P, N<sub>wave</sub> = 2; 1 Wb = 10<sup>8</sup> maxwells'],
          ['Winding pitch', 'lap: Y<sub>b</sub> = Y<sub>f</sub> &plusmn; 2m (+ prog., &minus; retro.); wave: Y = (Z &plusmn; 2m)/P = (Y<sub>b</sub>+Y<sub>f</sub>)/2 (integer)']
        ]
      },
      {
        id: 'pp-el-dc-gen',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Generator Circuits (Shunt, Series & Compound)',
        latex: String.raw`\text{Shunt: } E = V_L + I_a R_a',\; I_a = I_L + I_{sh} \quad|\quad \text{Long-Shunt: } E = V_L + I_a(R_a' + R_{se})`,
        fallbackHtml: 'Shunt: E = V<sub>L</sub> + I<sub>a</sub>R<sub>a</sub>\', I<sub>a</sub> = I<sub>L</sub> + I<sub>sh</sub> | Long-shunt: E = V<sub>L</sub> + I<sub>a</sub>(R<sub>a</sub>\' + R<sub>se</sub>)',
        legend: [
          ['Series / Short-shunt', 'series: I<sub>a</sub>=I<sub>se</sub>=I<sub>L</sub>; short-shunt: E = V<sub>L</sub>+I<sub>a</sub>R<sub>a</sub>\'+I<sub>se</sub>R<sub>se</sub>, I<sub>sh</sub> = (V<sub>L</sub>+I<sub>se</sub>R<sub>se</sub>)/R<sub>sh</sub>'],
          ['Power &amp; R<sub>a</sub>\'', 'I<sub>L</sub> = P<sub>L</sub>/V<sub>L</sub>, P<sub>g</sub> = E<sub>g</sub>I<sub>a</sub>, R<sub>a</sub>\' = R<sub>a</sub> + R<sub>ip</sub> + R<sub>cw</sub>; sep. excited: I<sub>a</sub> = I<sub>L</sub>']
        ]
      },
      {
        id: 'pp-el-dc-loss',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Generator Losses, Efficiency, Regulation & Paralleling',
        latex: String.raw`e = \frac{P_L}{P_L + P_{\text{losses}}},\qquad e_{\max} = \frac{P_L}{P_L + 2P_k},\qquad \%VR = \frac{V_{NL} - V_{FL}}{V_{FL}}\times 100,\qquad \frac{\Delta V}{\Delta I} = \frac{\%VR\cdot V_{FL}}{100I_{FL}}`,
        fallbackHtml: 'e = P<sub>L</sub>/(P<sub>L</sub>+P<sub>losses</sub>), e<sub>max</sub> = P<sub>L</sub>/(P<sub>L</sub>+2P<sub>k</sub>), %VR = (V<sub>NL</sub>&minus;V<sub>FL</sub>)/V<sub>FL</sub> &times; 100',
        legend: [
          ['Losses', 'P<sub>a</sub> = I<sub>a</sub>&sup2;R<sub>a</sub>, P<sub>b</sub> = I<sub>a</sub>V<sub>b</sub>, P<sub>core</sub> = P<sub>eddy</sub> + P<sub>hys</sub>, P<sub>f</sub> = I<sub>sh</sub>&sup2;R<sub>sh</sub> + I<sub>se</sub>&sup2;R<sub>se</sub>, P<sub>SL</sub> = 1% (&ge;150 kW)'],
          ['Paralleling', 'I<sub>t</sub> = I<sub>a</sub>+I<sub>b</sub>, &Delta;I = &Delta;I<sub>a</sub>+&Delta;I<sub>b</sub>, V<sub>bus,new</sub> = V<sub>bus</sub> &mp; &Delta;V (same polarity &amp; bus voltage required)']
        ]
      },
      {
        id: 'pp-el-dc-motor',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Motor Back EMF, Torque, HP & Pony Brake Test',
        latex: String.raw`E_b = \frac{PNZ\Phi}{60a},\qquad T = \frac{PZ\Phi I_a}{2\pi a} = 9.55\frac{P_d}{N},\qquad P_d = E_b I_a,\qquad HP = \frac{2\pi TN}{33,000}`,
        fallbackHtml: 'E<sub>b</sub> = PNZ&Phi;/(60a), T = PZ&Phi;I<sub>a</sub>/(2&pi;a) = 9.55 P<sub>d</sub>/N, HP = 2&pi;TN/33,000',
        legend: [
          ['Units', '9.55 = 60/(2&pi;) gives T in N&middot;m (P<sub>d</sub> in W, N in rpm); HP = 2&pi;TN/33,000 uses T in ft&middot;lb'],
          ['Pony brake', 'T = (scale reading &minus; dead weight) &times; arm length (1 HP = 33,000 ft&middot;lb/min)']
        ]
      },
      {
        id: 'pp-el-dc-mcirc',
        subject: 'power-plant',
        topics: ['pp-ac-dc'],
        category: '2d',
        measure: 'other',
        title: 'DC Motor Circuits, Starting Rheostat & Speed Regulation',
        latex: String.raw`E_b = V_s - I_a R_a',\qquad I_{as} = \frac{V_s}{R_a' + R},\qquad R = \frac{V_s}{I_{as}} - R_a',\qquad \%NR = \frac{N_{NL} - N_{FL}}{N_{FL}}\times 100`,
        fallbackHtml: 'E<sub>b</sub> = V<sub>s</sub> &minus; I<sub>a</sub>R<sub>a</sub>\', R<sub>start</sub> = V<sub>s</sub>/I<sub>as</sub> &minus; R<sub>a</sub>\', %NR = (N<sub>NL</sub>&minus;N<sub>FL</sub>)/N<sub>FL</sub> &times; 100',
        legend: [
          ['Motor types', 'shunt: I<sub>m</sub>=I<sub>a</sub>+I<sub>sh</sub>; series: E<sub>b</sub>=V<sub>s</sub>&minus;I<sub>a</sub>(R<sub>a</sub>\'+R<sub>se</sub>); short-shunt: I<sub>sh</sub>=(V<sub>s</sub>&minus;I<sub>se</sub>R<sub>se</sub>)/R<sub>sh</sub>'],
          ['Efficiency', 'e = P<sub>out</sub>/P<sub>in</sub> = (P<sub>in</sub> &minus; P<sub>losses</sub>)/P<sub>in</sub> with P<sub>in</sub> = V<sub>s</sub>I<sub>m</sub>; at start E<sub>b</sub> = 0']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-rf-vcc': { W_c: 'c1', RE: 'c2', COP: 'c4' },
      'pp-rf-carnot-load': { T_1: 'c1', T_2: 'c2', COP_c: 'c4' },
      'pp-rf-product': { Q: 'c1', L_p: 'c2', t_f: 'c4' },
      'pp-rf-cascade': { P_2: 'c1', m_1: 'c2', m_5: 'c4' },
      'pp-rf-gas': { RE: 'c1', W_c: 'c2', W_E: 'c4' },
      'pp-ac-psychro': { W: 'c1', P_v: 'c2', h: 'c4' },
      'pp-ac-mixing': { BF_C: 'c1', CF: 'c2', Q_t: 'c4' },
      'pp-ac-loads': { Q_s: 'c1', Q_L: 'c2', SHR: 'c4' },
      'pp-ac-recirc': { m_s: 'c1', Q_RE: 'c2', Q_v: 'c4' },
      'pp-ct-perf': { t_A: 'c1', t_B: 'c2', e: 'c4' },
      'pp-ct-losses': { EL: 'c1', BL: 'c2', COC: 'c4' },
      'pp-ev-balance': { m_1: 'c1', m_2: 'c2', m_v: 'c4' },
      'pp-ev-calandria': { Q: 'c1', m_s: 'c2', SE: 'c4' },
      'pp-dr-moisture': { M: 'c1', R: 'c2', m_BD: 'c4' },
      'pp-dr-process': { m_R: 'c1', Q_sup: 'c2', e: 'c4' },
      'pp-pi-sched': { P: 'c1', S: 'c2', t_min: 'c4' },
      'pp-mh-convey': { SG: 'c1', d_in: 'c2', HP: 'c4' },
      'pp-mh-elevator': { CA: 'c1', V_B: 'c2', P: 'c4' },
      'pp-el-basic': { E: 'c1', I: 'c2', R: 'c4' },
      'pp-el-dc-wind': { E: 'c1', N: 'c2', a: 'c4' },
      'pp-el-dc-gen': { E: 'c1', V_L: 'c2', I_a: 'c4' },
      'pp-el-dc-loss': { e: 'c1', P_k: 'c2', V_FL: 'c4' },
      'pp-el-dc-motor': { E_b: 'c1', T: 'c2', HP: 'c4' },
      'pp-el-dc-mcirc': { E_b: 'c1', I_as: 'c2', R: 'c4' }
    },
    breakdowns: {
      'pp-rf-vcc': {
        latex: String.raw`COP = \frac{h_1 - h_4}{h_2 - h_1},\qquad \text{kW/TON} = \frac{3.516}{COP},\qquad EER = 3.412\,COP`,
        fallback: 'Divide evaporator cooling effect by compressor work for COP; 3.516/COP gives kW per ton'
      },
      'pp-rf-carnot-load': {
        latex: String.raw`COP_c = \frac{T_{\text{low}}}{T_{\text{high}} - T_{\text{low}}},\qquad COP_H = COP_c + 1`,
        fallback: 'Reverse Carnot sets the upper ceiling for COP between absolute temperatures T1 and T2'
      },
      'pp-rf-product': {
        latex: String.raw`Q = \underbrace{mC_1(t_1 - t_f)}_{\text{cool to freeze pt}} + \underbrace{mL_p}_{\text{freeze}} + \underbrace{mC_2(t_f - t_2)}_{\text{sub-cool}}`,
        fallback: 'Split freezing into three stages because specific heat drops once water turns to ice'
      },
      'pp-rf-cascade': {
        latex: String.raw`\text{Cascade condenser balance:}\quad m_1(h_2 - h_3) = m_5(h_5 - h_8) \implies P_2 = \sqrt{P_1 P_6}`,
        fallback: 'Heat rejected by low-stage condenser equals heat absorbed by high-stage evaporator'
      },
      'pp-rf-gas': {
        latex: String.raw`W_{\text{net}} = W_c - W_E \quad(\text{expander recovers work from compressed gas})`,
        fallback: 'Aircraft/air-cycle cooling uses a turbine expander instead of a throttling valve to recover work'
      },
      'pp-ac-psychro': {
        latex: String.raw`W = 0.622\frac{P_v}{P_t - P_v} \quad\left(\frac{MW_{\text{water}}}{MW_{\text{air}}} = \frac{18.015}{28.97} = 0.622\right)`,
        fallback: '0.622 is the molecular-weight ratio of water vapor to dry air'
      },
      'pp-ac-mixing': {
        latex: String.raw`CF = 1 - BF = \frac{t_a - t_b}{t_a - t_{\text{coil}}},\qquad m_c = m_a(W_a - W_b)`,
        fallback: 'Bypass factor is the fraction of air passing through the coil untouched; coil factor is the treated share'
      },
      'pp-ac-loads': {
        latex: String.raw`Q_{\text{total}} = \underbrace{m_s C_{pa}\Delta t}_{\text{sensible } Q_s} + \underbrace{m_s h_v\Delta W}_{\text{latent } Q_L},\qquad SHR = \frac{Q_s}{Q_{\text{total}}}`,
        fallback: 'Sensible heat changes dry-bulb temperature; latent heat removes moisture vapor'
      },
      'pp-ac-recirc': {
        latex: String.raw`Q_{RE} = m_s(h_4 - h_1) = \underbrace{m_o(h_3 - h_1)}_{\text{ventilation } Q_v} + \underbrace{m_r(h_2 - h_1)}_{\text{return load}}`,
        fallback: 'Recirculating room air lowers entering coil enthalpy from h3 to mixed state h4, saving refrigeration tonnage'
      },
      'pp-ct-perf': {
        latex: String.raw`e = \frac{\text{Range}}{\text{Range} + \text{Approach}}\times 100\% = \frac{t_A - t_B}{t_A - t_{wb1}}\times 100\%`,
        fallback: 'Water cannot cool below entering air wet-bulb temp twb1 (the 100% effectiveness limit)'
      },
      'pp-ct-losses': {
        latex: String.raw`\dot{V}_{mw} = \underbrace{EL}_{\text{evaporation}} + \underbrace{BL}_{\text{blowdown}} + \underbrace{DL}_{\text{drift}},\qquad BL = \frac{EL}{COC - 1}`,
        fallback: 'Evaporation concentrates dissolved solids; blowdown bleeds mineral-rich water to hold target COC'
      },
      'pp-ev-balance': {
        latex: String.raw`\text{Solids stay in liquid } (x_v = 0) \implies m_1 x_1 = m_2 x_2 \implies m_v = m_1\left(1 - \frac{x_1}{x_2}\right)`,
        fallback: 'Since pure water boils off (xv = 0), solute mass balance immediately solves concentrate and vapor flows'
      },
      'pp-ev-calandria': {
        latex: String.raw`m_s = \frac{UA(T_s - T)}{h_{fg}},\qquad SE = \frac{\text{kg vapor boiled } m_v}{\text{kg heating steam } m_s}`,
        fallback: 'Calandria steam condenses at Ts releasing hfg; each effect multiplies steam economy roughly by +1'
      },
      'pp-dr-moisture': {
        latex: String.raw`M = \frac{R}{1 + R} \iff R = \frac{M}{1 - M},\qquad m_{BD4} = m_{BD5}`,
        fallback: 'Always tie wet feed (4) to dried product (5) through unchanging bone-dry weight m_BD'
      },
      'pp-dr-process': {
        latex: String.raw`m_R = m_{GW4} - m_{GW5} = m_a(W_3 - W_2) \implies m_a = \frac{m_R}{W_3 - W_2}`,
        fallback: 'Moisture lost by wet solid equals water vapor gained by heated drying air'
      },
      'pp-pi-sched': {
        latex: String.raw`\text{SCHED} = \frac{1000P}{S} \quad(P, S\text{ in psi}),\qquad Q = \frac{\pi}{4}D^2 v \implies D = \sqrt{\frac{4Q}{\pi v}}`,
        fallback: 'Higher pressure-to-stress ratio requires a higher pipe schedule (thicker wall t_min)'
      },
      'pp-mh-convey': {
        latex: String.raw`HP = \underbrace{0.4}_{\text{base}} + \underbrace{\frac{\dot{m}}{2000}}_{\text{tons/hr}}\left(\underbrace{\frac{0.00325C}{100}}_{\text{horizontal}} + \underbrace{\frac{0.01h}{10}}_{\text{lift}}\right)`,
        fallback: 'Approximate belt conveyor horsepower sums idle friction plus horizontal haul and vertical lift terms'
      },
      'pp-mh-elevator': {
        latex: String.raw`CA = \underbrace{V_B}_{\text{vol/bucket}}\cdot \underbrace{\left(\frac{v}{b}\right)}_{\text{buckets/time}},\qquad P = W v_e = \dot{m} h`,
        fallback: 'Bucket capacity equals bucket volume times bucket arrival rate (speed divided by spacing)'
      },
      'pp-el-basic': {
        latex: String.raw`P = IE = I^2 R = \frac{E^2}{R},\qquad R_2 = R_1\big[1 + \alpha(t_2 - t_1)\big]`,
        fallback: 'Circular mils CM = d² (d in mils) eliminates π/4 when sizing round conductors'
      },
      'pp-el-dc-wind': {
        latex: String.raw`E = \frac{PNZ\Phi}{60a},\qquad \text{Lap: } a = mP\;\;(\text{high current}) \quad|\quad \text{Wave: } a = 2m\;\;(\text{high voltage})`,
        fallback: 'Lap winding maximizes parallel paths (a = mP) for high current; wave keeps a = 2m for high voltage'
      },
      'pp-el-dc-gen': {
        latex: String.raw`\text{Generator: } E > V_L \implies E = V_L + I_a R_a'\;\;(+ I_{se}R_{se}\text{ if compound/series})`,
        fallback: 'Generated emf must exceed terminal load voltage by internal armature and series-field drops'
      },
      'pp-el-dc-loss': {
        latex: String.raw`\text{Max efficiency occurs when variable copper loss} = \text{constant loss } P_k \implies e_{\max} = \frac{P_L}{P_L + 2P_k}`,
        fallback: 'At maximum efficiency, variable losses equal constant losses so total loss is 2 Pk'
      },
      'pp-el-dc-motor': {
        latex: String.raw`P_d = E_b I_a = T\omega = T\left(\frac{2\pi N}{60}\right) \implies T = 9.55\frac{P_d}{N}`,
        fallback: 'Armature developed power Eb·Ia converts directly into electromagnetic shaft torque T'
      },
      'pp-el-dc-mcirc': {
        latex: String.raw`\text{Motor: } E_b < V_s \implies E_b = V_s - I_a R_a',\qquad \text{At start } (E_b = 0):\; R = \frac{V_s}{I_{as}} - R_a'`,
        fallback: 'At standstill Eb = 0, so a starting rheostat R limits inrush armature current I_as'
      }
    },
    notes: {
      'pp-rf-vcc': {
        intuition: 'Refrigerant evaporates absorbing RE (4->1), is compressed adding Wc (1->2), condenses rejecting QR = RE + Wc (2->3), and throttles at constant enthalpy h4 = h3 (3->4).',
        trap: 'Remember the exact refrigeration conversions: 1 TR = 3.516 kW = 12,000 Btu/hr, kW/TON = 3.516/COP, HP/TON = 4.71/COP, EER = 3.412 COP.'
      },
      'pp-rf-carnot-load': {
        intuition: 'Subcooling liquid leaving the condenser (SC = t_con − t3) shifts point 3 left on the P-h chart and increases refrigerating effect RE without extra compressor work.',
        trap: 'Use absolute temperatures (K or °R) in Reverse Carnot COP_c = T1/(T2 − T1)—never °C!'
      },
      'pp-rf-product': {
        intuition: 'Freezing food or making ice has 3 distinct zones on a T-h curve: sensible cooling down to tf (use C1), flat latent freezing plateau (Lp), and sub-cooling below tf (use C2).',
        trap: 'Specific heat above freezing C1 is roughly double specific heat below freezing C2 (for water: 4.187 vs. 2.09 kJ/kg·K, Lp = 335 kJ/kg).'
      },
      'pp-rf-cascade': {
        intuition: 'Cascade systems pair two separate refrigerants (low-temp loop 1–4 and high-temp loop 5–8) for ultra-low temperatures where a single refrigerant would hit extreme pressure ratios.',
        trap: 'The two loops have DIFFERENT mass flows (m1 ≠ m5); find m5/m1 strictly from the cascade condenser energy balance m5(h5 − h8) = m1(h2 − h3).'
      },
      'pp-rf-gas': {
        intuition: 'Reverse Brayton (air-cycle) uses a non-condensing gas (usually air) and recovers expansion work W_E via a turbine, making it lightweight for aircraft cabin cooling.',
        trap: 'Net work input is W_net = W_c − W_E (subtract recovered expander work W_E from compressor work W_c).'
      },
      'pp-ac-psychro': {
        intuition: 'Moist air is an ideal-gas mixture of dry air (Pa) and water vapor (Pv). At the dew-point temperature, air hits 100% RH so Pv = Psat.',
        trap: 'Degree of saturation μ = W/W_sat is slightly smaller than relative humidity RH = Pv/Psat because of the (P_atm − P_sat)/(P_atm − P_v) factor.'
      },
      'pp-ac-mixing': {
        intuition: 'When two air streams mix adiabatically, the mixed state 3 lies directly on the straight line connecting states 1 and 2 on the psychrometric chart, weighted by dry-air mass.',
        trap: 'Notice the sign flip between cooling bypass factor BF_C = (t_b − t_coil)/(t_a − t_coil) and heating bypass factor BF_H = (t_coil − t_b)/(t_coil − t_a)—both stay between 0 and 1.'
      },
      'pp-ac-loads': {
        intuition: 'Sensible Heat Ratio (SHR = Qs/Qtotal) sets the slope of the room condition line on the psychrometric chart; pure sensible cooling moves straight left at constant W.',
        trap: 'Use latent heat hv = 2442 kJ/kg with humidity ratio W in kg_v/kg_da (divide g/kg by 1000!).'
      },
      'pp-ac-recirc': {
        intuition: 'Most commercial AHU systems mix a small fresh outside-air fraction mo with cool return air mr to meet ventilation codes while minimizing coil cooling load.',
        trap: 'Coil load Q_RE uses mixed-air enthalpy h4 (ms(h4 − h1)), whereas ventilation load Q_v uses outside air enthalpy h3 (mo(h3 − h1)).'
      },
      'pp-ct-perf': {
        intuition: 'Range measures how many degrees the water was cooled (tA − tB); Approach measures how close the cold water got to the theoretical wet-bulb floor (tB − twb1).',
        trap: 'Entering air wet-bulb temperature twb1 (NOT dry-bulb temperature) is the theoretical minimum temperature water can reach in an evaporative cooling tower.'
      },
      'pp-ct-losses': {
        intuition: 'Evaporation removes pure H2O leaving minerals behind; Cycles of Concentration (COC) tracks how many times dissolved solids build up before blowdown flushes the basin.',
        trap: 'Drift loss DL is typically 0.1%–0.3% of circulating flow (0.001·V̇_A with drift eliminators); when drift is included, BL = [EL + (1 − COC)DL]/(COC − 1).'
      },
      'pp-ev-balance': {
        intuition: 'An evaporator boils off solvent vapor mv to concentrate a liquid solution from solids fraction x1 up to x2. Always start with the solids balance m1·x1 = m2·x2.',
        trap: 'When boiling-point elevation Tbpe is given, solution temperature inside the effect is Tv + Tbpe, reducing the effective calandria temperature difference (Ts − T).'
      },
      'pp-ev-calandria': {
        intuition: 'A single-effect evaporator achieves Steam Economy SE ≈ 1 (roughly 1 kg vapor per 1 kg steam). Reusing effect-1 vapor to heat effect-2 raises SE roughly to the number of effects.',
        trap: 'Forward feed helps heat-sensitive products because highest concentration sees the lowest boiling temperature.'
      },
      'pp-dr-moisture': {
        intuition: 'Wet-basis moisture M divides water by total wet weight; dry-basis regain R divides water by bone-dry solids. Bone-dry mass m_BD stays invariant from inlet (4) to outlet (5).',
        trap: 'Never subtract wet-basis percentages directly (e.g., drying from 50% to 10% wet basis does NOT remove 40% of feed weight)—always solve via constant m_BD = m_GW(1 − M)!'
      },
      'pp-dr-process': {
        intuition: 'Fresh air is heated sensibly at constant W (1->2), then picks up moisture from the wet product (2->3): along constant enthalpy h2 = h3 in an adiabatic dryer, or constant tdb in an isothermal dryer.',
        trap: 'Check which moisture basis (wet M or dry R) is specified before computing m_GW5 and moisture removed m_R = m_GW4 − m_GW5.'
      },
      'pp-pi-sched': {
        intuition: 'Schedule number directly approximates 1000 × (operating pressure / allowable stress). Larger schedule numbers always keep the same pipe OD while thickening the wall inward.',
        trap: 'Both P and S must be in psi for SCHED = 1000P/S; memorize PME color codes (Green = water, Silver-gray = steam, Safety red = fire fighting, Light blue = air).'
      },
      'pp-mh-convey': {
        intuition: 'Pneumatic lifting speed depends on particle density (SG) and diameter d_in; belt conveyor HP adds an idle 0.4 HP base plus horizontal friction and vertical lift components.',
        trap: 'Watch exact English units in belt HP: ṁ in lbm/hr (divided by 2000 to convert to tons/hr), pulley length C in ft, vertical rise h in ft.'
      },
      'pp-mh-elevator': {
        intuition: 'Bucket elevators lift bulk solids vertically; capacity CA scales directly with bucket size VB and belt speed v, and inversely with bucket spacing b.',
        trap: 'Keep consistent units across V_B, v, and b (e.g., m³, m/s, m -> CA in m³/s) and check N·m/s (W) vs. ft·lb/min (÷ 33,000 for HP).'
      },
      'pp-el-basic': {
        intuition: 'Circular mils (CM = d² with d in thousandths of an inch) simplify wire-gauge area comparisons. Metallic resistance rises linearly with temperature via coefficient α.',
        trap: 'Total power Pt = P1 + P2 + ... ALWAYS adds directly whether resistors are connected in series, parallel, or series-parallel!'
      },
      'pp-el-dc-wind': {
        intuition: 'Simplex lap winding puts mP parallel armature paths (a = P) suited for high-current/low-voltage machines; wave winding uses only 2m paths (a = 2) suited for high-voltage machines.',
        trap: 'In E = PNZΦ/(60a), flux Φ MUST be in Webers (1 Wb = 10⁸ maxwells) and speed N in rpm.'
      },
      'pp-el-dc-gen': {
        intuition: 'In a generator, armature current Ia splits into load current IL plus shunt field current Ish, and generated emf E drives current outward (E = VL + internal drops).',
        trap: 'Compare long-shunt (shunt across BOTH armature + series field, Ish = VL/Rsh) vs. short-shunt (shunt across armature ONLY, Ish = (VL + Ise·Rse)/Rsh).'
      },
      'pp-el-dc-loss': {
        intuition: 'Voltage regulation %VR measures how much terminal voltage rises when full load is removed. Parallel generators share load changes inversely proportional to their droop slopes ΔV/ΔI.',
        trap: 'Always divide by FULL-LOAD voltage V_FL in %VR = (V_NL − V_FL)/V_FL × 100, NOT by V_NL!'
      },
      'pp-el-dc-motor': {
        intuition: 'A spinning DC motor generates counter-emf Eb opposing supply voltage Vs; armature power Pd = Eb·Ia produces shaft torque T = 9.55 Pd/N (N·m).',
        trap: 'Watch unit constants: 9.55 = 60/(2π) gives torque in N·m (with Pd in Watts, N in rpm), while HP = 2πTN/33,000 requires T in ft·lb.'
      },
      'pp-el-dc-mcirc': {
        intuition: 'In a motor, supply voltage Vs pushes current inward against back emf Eb (Eb = Vs − Ia·Ra\'). At zero speed (Eb = 0), a starting rheostat R prevents armature burnout.',
        trap: 'Notice the sign flip vs. generators: Generator has E = VL + Ia·Ra\' and Ia = IL + Ish; Motor has Eb = Vs − Ia·Ra\' and Im = Ia + Ish.'
      }
    },
    examples: {
      'pp-rf-vcc': {
        prompt: 'A vapor-compression chiller has RE = 140 kJ/kg and Wc = 35 kJ/kg. Find COP, kW/TON, and EER.',
        given: [['RE', '140 kJ/kg'], ['Wc', '35 kJ/kg']],
        steps: [
          String.raw`COP = \frac{140}{35} = 4.0`,
          String.raw`\frac{\text{kW}}{\text{TON}} = \frac{3.516}{4.0} = 0.879,\qquad EER = 3.412(4.0) = 13.65`
        ],
        results: [{ label: 'COP / kW/TON / EER', text: '4.0 / 0.879 / 13.65' }]
      },
      'pp-rf-carnot-load': {
        prompt: 'Reverse Carnot chiller runs between T1 = −10 °C (263 K) and T2 = 40 °C (313 K). Find COP_c and COP_H.',
        given: [['T1', '263 K'], ['T2', '313 K']],
        steps: [String.raw`COP_c = \frac{263}{313 - 263} = 5.26,\qquad COP_H = 5.26 + 1 = 6.26`],
        results: [{ label: 'COP_c / COP_H', text: '5.26 / 6.26' }]
      },
      'pp-rf-product': {
        prompt: 'Freeze 10 kg of water from 20 °C to −10 °C (C1 = 4.187, Lp = 335, C2 = 2.09 kJ/kg·K). Find total Q.',
        given: [['m', '10 kg'], ['tf', '0 °C']],
        steps: [String.raw`Q = 10\big[4.187(20) + 335 + 2.09(10)\big] = 10(83.74 + 335 + 20.9) = 4,396.4\text{ kJ}`],
        results: [{ label: 'Total Q', text: '4,396 kJ' }]
      },
      'pp-rf-cascade': {
        prompt: 'Cascade system runs between evaporator P1 = 100 kPa and high condenser P6 = 1600 kPa. Find optimal cascade pressure P2.',
        given: [['P1', '100 kPa'], ['P6', '1600 kPa']],
        steps: [String.raw`P_2 = \sqrt{100 \times 1600} = 400\text{ kPa}`],
        results: [{ label: 'Cascade P2', text: '400 kPa' }]
      },
      'pp-rf-gas': {
        prompt: 'Air-cycle chiller circulates 0.5 kg/s air (Cp = 1.005) entering refrigerated space at T4 = 240 K and leaving at T1 = 280 K. Find RE.',
        given: [['m', '0.5 kg/s'], ['T1 − T4', '40 K']],
        steps: [String.raw`RE = 0.5(1.005)(280 - 240) = 20.1\text{ kW} = 5.72\text{ TR}`],
        results: [{ label: 'RE', text: '20.1 kW (5.72 TR)' }]
      },
      'pp-ac-psychro': {
        prompt: 'Moist air at Pt = 101.325 kPa has Pv = 1.8 kPa (Psat = 3.0 kPa). Find humidity ratio W and RH.',
        given: [['Pv', '1.8 kPa'], ['Pt − Pv', '99.525 kPa'], ['Psat', '3.0 kPa']],
        steps: [String.raw`W = 0.622\left(\frac{1.8}{99.525}\right) = 0.01125\text{ kg/kg},\qquad RH = \frac{1.8}{3.0} = 60\%`],
        results: [{ label: 'W / RH', text: '0.01125 kg/kg / 60%' }]
      },
      'pp-ac-mixing': {
        prompt: 'Air enters a cooling coil (t_coil = 10 °C) at 30 °C and leaves at 14 °C. Find bypass factor BF_C and coil factor CF.',
        given: [['ta', '30 °C'], ['tb', '14 °C'], ['t_coil', '10 °C']],
        steps: [String.raw`BF_C = \frac{14 - 10}{30 - 10} = \frac{4}{20} = 0.20,\qquad CF = 1 - 0.20 = 0.80`],
        results: [{ label: 'BF_C / CF', text: '0.20 / 0.80' }]
      },
      'pp-ac-loads': {
        prompt: 'A conditioned room has sensible load Qs = 30 kW and latent load QL = 10 kW. Find total load (TR) and SHR.',
        given: [['Qs', '30 kW'], ['QL', '10 kW']],
        steps: [String.raw`Q_{\text{total}} = 40\text{ kW} = \frac{40}{3.516} = 11.38\text{ TR},\qquad SHR = \frac{30}{40} = 0.75`],
        results: [{ label: 'Load / SHR', text: '11.38 TR / 0.75' }]
      },
      'pp-ac-recirc': {
        prompt: 'Mix 2 kg/s outside air (h3 = 85 kJ/kg) with 8 kg/s return air (h2 = 55 kJ/kg). Find mixed enthalpy h4.',
        given: [['mo', '2 kg/s'], ['mr', '8 kg/s'], ['ms', '10 kg/s']],
        steps: [String.raw`h_4 = \frac{2(85) + 8(55)}{10} = \frac{170 + 440}{10} = 61\text{ kJ/kg}`],
        results: [{ label: 'Mixed h4', text: '61 kJ/kg' }]
      },
      'pp-ct-perf': {
        prompt: 'Water enters a cooling tower at 42 °C and leaves at 30 °C when ambient wet-bulb is 26 °C. Find Range, Approach, and e.',
        given: [['tA', '42 °C'], ['tB', '30 °C'], ['twb1', '26 °C']],
        steps: [String.raw`\text{Range} = 12^\circ\text{C},\quad \text{Approach} = 4^\circ\text{C},\quad e = \frac{12}{12 + 4}\times 100\% = 75\%`],
        results: [{ label: 'Range / Appr / e', text: '12 °C / 4 °C / 75%' }]
      },
      'pp-ct-losses': {
        prompt: 'Cooling tower evaporates EL = 12 L/s at COC = 4 (neglect drift). Find blowdown BL and total make-up V̇_mw.',
        given: [['EL', '12 L/s'], ['COC', '4']],
        steps: [String.raw`BL = \frac{12}{4 - 1} = 4\text{ L/s},\qquad \dot{V}_{mw} = 12 + 4 = 16\text{ L/s}`],
        results: [{ label: 'BL / Make-up', text: '4 L/s / 16 L/s' }]
      },
      'pp-ev-balance': {
        prompt: 'Single-effect evaporator concentrates 1000 kg/h of 10% solids feed up to 25% solids (xv = 0). Find product m2 and vapor mv.',
        given: [['m1', '1000 kg/h'], ['x1', '0.10'], ['x2', '0.25']],
        steps: [String.raw`m_2 = \frac{1000(0.10)}{0.25} = 400\text{ kg/h},\qquad m_v = 1000 - 400 = 600\text{ kg/h}`],
        results: [{ label: 'm2 / mv', text: '400 / 600 kg/h' }]
      },
      'pp-ev-calandria': {
        prompt: 'Evaporator boils mv = 600 kg/h vapor using ms = 660 kg/h saturated steam (hfg = 2200 kJ/kg). Find Q and steam economy SE.',
        given: [['mv', '600 kg/h'], ['ms', '660 kg/h'], ['hfg', '2200 kJ/kg']],
        steps: [String.raw`Q = \frac{660(2200)}{3600} = 403.3\text{ kW},\qquad SE = \frac{600}{660} = 0.909`],
        results: [{ label: 'Q / SE', text: '403.3 kW / 0.909' }]
      },
      'pp-dr-moisture': {
        prompt: 'Wet feed (100 kg) has 40% wet-basis moisture (M = 0.40). Find bone-dry weight m_BD and dry-basis regain R.',
        given: [['m_GW', '100 kg'], ['M', '0.40']],
        steps: [String.raw`m_{BD} = 100(1 - 0.40) = 60\text{ kg},\qquad R = \frac{0.40}{1 - 0.40} = 0.667 = 66.7\%`],
        results: [{ label: 'm_BD / R', text: '60 kg / 66.7%' }]
      },
      'pp-dr-process': {
        prompt: 'Dryer removes m_R = 50 kg/h water using air whose humidity rises from W2 = 0.015 to W3 = 0.040 kg/kg. Find dry-air flow ma.',
        given: [['m_R', '50 kg/h'], ['W3 − W2', '0.025 kg/kg']],
        steps: [String.raw`m_a = \frac{50}{0.040 - 0.015} = 2,000\text{ kg dry air / h}`],
        results: [{ label: 'Air flow ma', text: '2,000 kg/h' }]
      },
      'pp-pi-sched': {
        prompt: 'Steam pipe carries P = 600 psi with allowable working stress S = 15,000 psi. Find schedule number.',
        given: [['P', '600 psi'], ['S', '15,000 psi']],
        steps: [String.raw`\text{SCHED} = \frac{1000(600)}{15,000} = 40\;\;(\text{Standard STD})`],
        results: [{ label: 'Schedule', text: 'Schedule 40 (STD)' }]
      },
      'pp-mh-convey': {
        prompt: 'Find pneumatic lifting velocity for spherical grain (SG = 1.5, d = 0.25 in).',
        given: [['SG', '1.5'], ['d_in', '0.25 in']],
        steps: [String.raw`v_{\text{fpm}} = 15,000\left(\frac{1.5}{2.5}\right)\sqrt{0.25} = 15,000(0.6)(0.5) = 4,500\text{ ft/min}`],
        results: [{ label: 'v_fpm', text: '4,500 ft/min' }]
      },
      'pp-mh-elevator': {
        prompt: 'Bucket elevator has 0.008 m³ buckets spaced b = 0.4 m apart moving at v = 1.5 m/s. Find capacity CA.',
        given: [['VB', '0.008 m³'], ['v', '1.5 m/s'], ['b', '0.4 m']],
        steps: [String.raw`CA = \frac{0.008(1.5)}{0.4} = 0.03\text{ m}^3/\text{s} = 108\text{ m}^3/\text{h}`],
        results: [{ label: 'Capacity CA', text: '0.03 m³/s (108 m³/h)' }]
      },
      'pp-el-basic': {
        prompt: 'Copper coil has R1 = 20 Ω at 20 °C (α = 0.004 /°C). Find resistance R2 at 70 °C.',
        given: [['R1', '20 Ω'], ['α', '0.004 /°C'], ['Δt', '50 °C']],
        steps: [String.raw`R_2 = 20\big[1 + 0.004(50)\big] = 20(1.20) = 24\,\Omega`],
        results: [{ label: 'R2', text: '24 Ω' }]
      },
      'pp-el-dc-wind': {
        prompt: 'A 4-pole simplex lap generator (a = 4) has Z = 600 conductors, Φ = 0.04 Wb at N = 1000 rpm. Find generated emf E.',
        given: [['P', '4'], ['a', '4'], ['Z', '600'], ['Φ', '0.04 Wb'], ['N', '1000 rpm']],
        steps: [String.raw`E = \frac{4(1000)(600)(0.04)}{60(4)} = 400\text{ V}`],
        results: [{ label: 'Generated EMF E', text: '400 V' }]
      },
      'pp-el-dc-gen': {
        prompt: 'Shunt generator supplies IL = 50 A at VL = 220 V (Rsh = 110 Ω, Ra\' = 0.2 Ω). Find Ia and generated emf E.',
        given: [['Ish', '220/110 = 2 A'], ['Ia', '50 + 2 = 52 A']],
        steps: [String.raw`E = 220 + 52(0.2) = 230.4\text{ V}`],
        results: [{ label: 'Ia / E', text: '52 A / 230.4 V' }]
      },
      'pp-el-dc-loss': {
        prompt: 'DC generator has V_NL = 242 V and V_FL = 220 V. Find % voltage regulation.',
        given: [['V_NL', '242 V'], ['V_FL', '220 V']],
        steps: [String.raw`\%VR = \frac{242 - 220}{220}\times 100 = 10\%`],
        results: [{ label: '%VR', text: '10%' }]
      },
      'pp-el-dc-motor': {
        prompt: 'DC motor develops Pd = 15,000 W at N = 1500 rpm. Find developed torque T in N·m.',
        given: [['Pd', '15,000 W'], ['N', '1500 rpm']],
        steps: [String.raw`T = 9.55\left(\frac{15,000}{1500}\right) = 95.5\text{ N}\cdot\text{m}`],
        results: [{ label: 'Torque T', text: '95.5 N·m' }]
      },
      'pp-el-dc-mcirc': {
        prompt: 'A 240 V DC motor (Ra\' = 0.5 Ω) limits starting current to I_as = 40 A. Find starting rheostat R.',
        given: [['Vs', '240 V'], ['I_as', '40 A'], ["Ra'", '0.5 Ω']],
        steps: [String.raw`R = \frac{240}{40} - 0.5 = 6.0 - 0.5 = 5.5\,\Omega`],
        results: [{ label: 'Rheostat R', text: '5.5 Ω' }]
      }
    },
    drills: {
      'pp-rf-vcc': { prompt: String.raw`\text{Power per ton of refrigeration:}\quad \frac{\text{kW}}{\text{TON}} = \frac{\boxed{?}}{COP}`, answer: String.raw`3.516`, distractors: [String.raw`3.412`, String.raw`4.71`, String.raw`12,000`] },
      'pp-rf-carnot-load': { prompt: String.raw`\text{Subcooling leaving condenser:}\quad SC = t_{\text{con}} - \boxed{?}`, answer: String.raw`t_3`, distractors: [String.raw`t_1`, String.raw`t_{\text{evap}}`, String.raw`t_2`] },
      'pp-rf-product': { prompt: String.raw`\text{Latent freezing load:}\quad Q_2 = \boxed{?}`, answer: String.raw`m L_p`, distractors: [String.raw`m C_1(t_1 - t_f)`, String.raw`m C_2(t_f - t_2)`, String.raw`m h_{fg}`] },
      'pp-rf-cascade': { prompt: String.raw`\text{Optimal cascade intermediate pressure:}\quad P_2 = \boxed{?}`, answer: String.raw`\sqrt{P_1 P_6}`, distractors: [String.raw`\frac{P_1 + P_6}{2}`, String.raw`P_1 P_6`, String.raw`2P_1`] },
      'pp-rf-gas': { prompt: String.raw`\text{Reverse Brayton net work:}\quad W_{\text{net}} = \boxed{?}`, answer: String.raw`W_c - W_E`, distractors: [String.raw`W_c + W_E`, String.raw`W_E - W_c`, String.raw`RE - W_c`] },
      'pp-ac-psychro': { prompt: String.raw`\text{Humidity ratio:}\quad W = \boxed{?}\,\frac{P_v}{P_t - P_v}`, answer: String.raw`0.622`, distractors: [String.raw`0.287`, String.raw`1.005`, String.raw`0.378`] },
      'pp-ac-mixing': { prompt: String.raw`\text{Cooling coil bypass factor:}\quad BF_C = \frac{t_b - t_{\text{coil}}}{\boxed{?}}`, answer: String.raw`t_a - t_{\text{coil}}`, distractors: [String.raw`t_{\text{coil}} - t_a`, String.raw`t_a - t_b`, String.raw`t_b - t_a`] },
      'pp-ac-loads': { prompt: String.raw`\text{Sensible heat ratio:}\quad SHR = \frac{Q_s}{\boxed{?}}`, answer: String.raw`Q_s + Q_L`, distractors: [String.raw`Q_L`, String.raw`Q_s - Q_L`, String.raw`Q_v`] },
      'pp-ac-recirc': { prompt: String.raw`\text{Ventilation load (3 = outside, 1 = supply):}\quad Q_v = m_o(\boxed{?})`, answer: String.raw`h_3 - h_1`, distractors: [String.raw`h_4 - h_1`, String.raw`h_2 - h_1`, String.raw`h_3 - h_2`] },
      'pp-ct-perf': { prompt: String.raw`\text{Cooling tower approach:}\quad \text{Approach} = t_B - \boxed{?}`, answer: String.raw`t_{wb1}`, distractors: [String.raw`t_A`, String.raw`t_{db1}`, String.raw`t_{wb2}`] },
      'pp-ct-losses': { prompt: String.raw`\text{Blowdown (drift neglected):}\quad BL = \frac{EL}{\boxed{?}}`, answer: String.raw`COC - 1`, distractors: [String.raw`COC`, String.raw`COC + 1`, String.raw`1 - COC`] },
      'pp-ev-balance': { prompt: String.raw`\text{Solution boiling temp. with BPE:}\quad T_{\text{solution}} = T_v + \boxed{?}`, answer: String.raw`T_{bpe}`, distractors: [String.raw`T_s`, String.raw`T_1`, String.raw`T_c`] },
      'pp-ev-calandria': { prompt: String.raw`\text{Evaporator steam economy:}\quad SE = \frac{\boxed{?}}{m_s}`, answer: String.raw`m_v`, distractors: [String.raw`m_1`, String.raw`m_2`, String.raw`Q`] },
      'pp-dr-moisture': { prompt: String.raw`\text{Convert wet-basis } M \text{ to dry-basis regain:}\quad R = \frac{M}{\boxed{?}}`, answer: String.raw`1 - M`, distractors: [String.raw`1 + M`, String.raw`M - 1`, String.raw`1 / M`] },
      'pp-dr-process': { prompt: String.raw`\text{Adiabatic dryer process line:}\quad h_2 = \boxed{?}`, answer: String.raw`h_3`, distractors: [String.raw`h_1`, String.raw`0`, String.raw`W_3`] },
      'pp-pi-sched': { prompt: String.raw`\text{Pipe schedule number (P, S in psi):}\quad \text{SCHED} = \frac{\boxed{?}\,P}{S}`, answer: String.raw`1000`, distractors: [String.raw`100`, String.raw`2`, String.raw`144`] },
      'pp-mh-convey': { prompt: String.raw`\text{Pneumatic particle lift velocity:}\quad v_{\text{fpm}} = 15,000\left(\frac{SG}{\boxed{?}}\right)\sqrt{d_{\text{in}}}`, answer: String.raw`SG + 1`, distractors: [String.raw`SG - 1`, String.raw`1`, String.raw`2SG`] },
      'pp-mh-elevator': { prompt: String.raw`\text{Bucket elevator capacity:}\quad CA = \frac{V_B v}{\boxed{?}}`, answer: String.raw`b`, distractors: [String.raw`h`, String.raw`W`, String.raw`2b`] },
      'pp-el-basic': { prompt: String.raw`\text{Cable insulation resistance:}\quad R = \frac{\rho}{2\pi L}\,\boxed{?}`, answer: String.raw`\ln\!\left(\frac{r_o}{r_i}\right)`, distractors: [String.raw`\frac{r_o}{r_i}`, String.raw`r_o - r_i`, String.raw`\pi r_o^2`] },
      'pp-el-dc-wind': { prompt: String.raw`\text{Parallel armature paths for wave winding:}\quad a_{\text{wave}} = \boxed{?}`, answer: String.raw`2m`, distractors: [String.raw`mP`, String.raw`P`, String.raw`Z/2`] },
      'pp-el-dc-gen': { prompt: String.raw`\text{Shunt generator armature current:}\quad I_a = \boxed{?}`, answer: String.raw`I_L + I_{sh}`, distractors: [String.raw`I_L - I_{sh}`, String.raw`I_L`, String.raw`I_{sh}`] },
      'pp-el-dc-loss': { prompt: String.raw`\text{Maximum DC generator efficiency:}\quad e_{\max} = \frac{P_L}{P_L + \boxed{?}}`, answer: String.raw`2P_k`, distractors: [String.raw`P_k`, String.raw`P_a`, String.raw`P_{\text{core}}`] },
      'pp-el-dc-motor': { prompt: String.raw`\text{Motor torque (N}\cdot\text{m) from } P_d\text{ (W) and } N\text{ (rpm):}\quad T = \boxed{?}\,\frac{P_d}{N}`, answer: String.raw`9.55`, distractors: [String.raw`33,000`, String.raw`60`, String.raw`2\pi`] },
      'pp-el-dc-mcirc': { prompt: String.raw`\text{DC motor starting rheostat (where } E_b = 0\text{):}\quad R = \frac{V_s}{I_{as}} - \boxed{?}`, answer: String.raw`R_a'`, distractors: [String.raw`R_{sh}`, String.raw`E_b`, String.raw`I_a R_a'`] }
    },
    diagrams: {
      'pp-rf-vcc': (p, h) => {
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
      'pp-rf-carnot-load': (p, h) => h.wrap(
        h.axes(125, 330, 85, 515, 50, 355, 's', 'T') +
        `<rect x="195" y="108" width="220" height="142" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.mono(110, 114, 'T₂ (high)', p.accent, 13, 'end') + h.mono(110, 254, 'T₁ (low)', p.sage, 13, 'end') +
        h.mono(305, 184, 'W_net = (T₂−T₁)Δs', p.stroke, 13) +
        h.arrow(305, 102, 305, 62, 'a', 2.4) + h.mono(355, 82, 'Q_R out', p.accent, 12.5) +
        h.arrow(305, 298, 305, 254, 's', 2.4) + h.mono(362, 282, 'RE = Q_A in', p.sage, 12.5)
      ),
      'pp-rf-product': (p, h) => h.wrap(
        h.txt(300, 38, 'Product Cooling, Freezing & Sub-Cooling Curve', p.stroke, 14.5) +
        h.axes(105, 325, 80, 525, 56, 350, 'Heat Removed Q', 'Temp t') +
        `<polyline points="120,96 225,195 395,195 495,295" fill="none" stroke="${p.accent}" stroke-width="3"/>` +
        h.mono(172, 130, 'Q₁ = mC₁Δt', p.stroke, 12) +
        h.mono(310, 182, 'Q₂ = mL_p (t = t_f)', p.accent, 13) +
        h.mono(455, 244, 'Q₃ = mC₂Δt', p.sage, 12) +
        h.mono(94, 199, 't_f', p.accent, 13, 'end')
      ),
      'pp-rf-cascade': (p, h) => h.wrap(
        h.txt(300, 40, 'Two-Stage Cascade Refrigeration System', p.stroke, 15) +
        h.box(165, 72, 270, 56, 'High-Temp Condenser (Loop 5–8)', { border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(165, 168, 270, 62, 'Cascade Condenser (P₂ = √(P₁P₆))', { sub: 'm₁(h₂−h₃) = m₅(h₅−h₈)', border: p.ochre, color: p.ochre, fill: p.ochreSoft }) +
        h.box(165, 270, 270, 56, 'Low-Temp Evaporator (Loop 1–4)', { border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(462, 118, 86, 52, 'Comp C2', { sub: 'W₂', border: p.accent, color: p.accent }) +
        h.box(462, 218, 86, 52, 'Comp C1', { sub: 'W₁', border: p.sage, color: p.sage }) +
        h.box(52, 118, 86, 52, 'Valve 2', { border: p.stroke }) +
        h.box(52, 218, 86, 52, 'Valve 1', { border: p.stroke })
      ),
      'pp-rf-gas': (p, h) => h.wrap(
        h.txt(300, 42, 'Gas Refrigeration (Reverse Brayton) Cycle', p.stroke, 15) +
        h.box(195, 76, 210, 58, 'Cooler (Q_R out)', { sub: '2 → 3 (P = c)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(80, 170, 130, 68, 'Compressor', { sub: 'W_c in (1→2)', border: p.stroke }) +
        h.box(390, 170, 130, 68, 'Expander', { sub: 'W_E out (3→4)', border: p.ochre, color: p.ochre }) +
        `<line x1="210" y1="204" x2="390" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.box(195, 270, 210, 58, 'Cold Space (RE in)', { sub: '4 → 1 (P = c)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.mono(300, 192, 'Shaft: W_net = W_c − W_E', p.stroke, 12)
      ),
      'pp-ac-psychro': (p, h) => {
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
      'pp-ac-mixing': (p, h) => h.wrap(
        h.txt(300, 44, 'Adiabatic Air Mixing & Cooling Coil Bypass', p.stroke, 15) +
        h.box(46, 102, 136, 62, 'Stream 1', { sub: 'm₁, h₁, W₁', border: p.sage, color: p.sage }) +
        h.box(46, 186, 136, 62, 'Stream 2', { sub: 'm₂, h₂, W₂', border: p.accent, color: p.accent }) +
        h.arrow(186, 133, 230, 166, 's', 2.2) + h.arrow(186, 217, 230, 184, 'a', 2.2) +
        h.box(234, 136, 122, 76, 'Mix (3)', { sub: 'm₃ = m₁ + m₂', border: p.stroke, fill: p.well }) +
        h.arrow(360, 174, 396, 174, 'k', 2.4) +
        h.box(400, 136, 156, 76, 'Coil (t_coil)', { sub: 'BF + CF = 1', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 296, 'Q_t = m_a(h_a − h_b)   ·   Condensate m_c = m_a(W_a − W_b)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-ac-loads': (p, h) => h.wrap(
        h.txt(300, 44, 'Room Sensible & Latent Load Triangle (SHR)', p.stroke, 15) +
        `<polygon points="150,285 435,285 435,115" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>` +
        `<polyline points="435,269 419,269 419,285" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>` +
        h.mono(292, 312, 'Sensible Q_s = m_s C_pa Δt', p.sage, 13) +
        h.mono(448, 204, 'Latent Q_L', p.accent, 13, 'start') +
        h.mono(270, 184, 'Total Q_total', p.stroke, 13.5, 'end') +
        h.pill(300, 352, 'SHR = Q_s / (Q_s + Q_L)   ·   h_v = 2,442 kJ/kg', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-ac-recirc': (p, h) => h.wrap(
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
      'pp-ct-perf': (p, h) => h.wrap(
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
      'pp-ct-losses': (p, h) => h.wrap(
        h.txt(300, 44, 'Cooling Tower Water Balance (Make-Up = EL + BL + DL)', p.stroke, 14) +
        h.box(195, 118, 210, 130, 'Cooling Tower', { sub: 'Circulating V̇_A', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(300, 114, 300, 68, 'a', 2.6) + h.mono(395, 86, 'EL (evap) + DL (drift)', p.accent, 12) +
        h.arrow(75, 220, 190, 220, 's', 2.6) + h.mono(128, 204, 'Make-Up V̇_mw', p.sage, 12.5) +
        h.arrow(410, 220, 525, 220, 'a', 2.6) + h.mono(472, 204, 'Blowdown BL', p.accent, 12.5) +
        h.pill(300, 314, 'BL = EL / (COC − 1)   ·   DL = (0.001–0.003) V̇_A', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-ev-balance': (p, h) => h.wrap(
        h.txt(300, 40, 'Single-Effect Evaporator Mass & Solids Balance', p.stroke, 14.5) +
        h.box(215, 102, 170, 162, 'Evaporator', { sub: 'Calandria', border: p.stroke, fill: p.well }) +
        h.arrow(300, 98, 300, 58, 's', 2.6) + h.mono(402, 74, 'Vapor m_v, h_v', p.sage, 12) +
        h.arrow(75, 145, 210, 145, 'a', 2.6) + h.mono(138, 130, 'Feed m₁, x₁', p.accent, 12) +
        h.arrow(75, 225, 210, 225, 'k', 2.4) + h.mono(138, 210, 'Steam m_s, h_g', p.stroke, 12) +
        h.arrow(390, 225, 520, 225, 'k', 2.2) + h.mono(458, 210, 'Condensate h_f', p.muted, 12) +
        h.arrow(300, 268, 300, 316, 's', 2.6) + h.mono(418, 298, 'Product m₂, x₂', p.sage, 12) +
        h.pill(145, 336, 'm₁ = m₂ + m_v  ·  m₁x₁ = m₂x₂', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
      ),
      'pp-ev-calandria': (p, h) => h.wrap(
        h.txt(300, 48, 'Single-Effect vs. Multiple-Effect Steam Economy', p.stroke, 15) +
        h.box(55, 118, 225, 102, 'Single Effect', { sub: 'SE = m_v / m_s ≈ 1', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(320, 118, 225, 102, 'Multiple Effect (N)', { sub: 'SE ≈ N effects (reuses vapor)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 286, 'Calandria Duty: Q = UA(T_s − T) = m_s h_fg', { fill: p.surface, border: p.stroke })
      ),
      'pp-dr-moisture': (p, h) => h.wrap(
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
      'pp-dr-process': (p, h) => {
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
      'pp-mh-convey': (p, h) => h.wrap(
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
      'pp-mh-elevator': (p, h) => h.wrap(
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
      'pp-el-basic': (p, h) => h.wrap(
        h.txt(300, 44, 'Series vs. Parallel Resistors & Cable Insulation', p.stroke, 15) +
        h.box(55, 102, 225, 96, 'Series Circuit', { sub: 'R_t = ΣRᵢ · I same · E adds', border: p.accent, color: p.accent }) +
        h.box(320, 102, 225, 96, 'Parallel Circuit', { sub: '1/R_t = Σ(1/Rᵢ) · E same · I adds', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 260, 'Total Power ALWAYS Adds:  P_t = P₁ + P₂ + ... + Pₙ', { fill: p.surface, border: p.stroke }) +
        h.mono(300, 310, 'Wire area in Circular Mils: CM = d² (1 in = 1,000 mil)', p.muted, 12)
      ),
      'pp-el-dc-wind': (p, h) => h.wrap(
        h.txt(300, 46, 'DC Armature Winding Comparison (Lap vs. Wave)', p.stroke, 15) +
        h.box(55, 114, 225, 108, 'Lap Winding', { sub: 'a = mP · Brushes = P (High I)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(320, 114, 225, 108, 'Wave Winding', { sub: 'a = 2m · Brushes = 2 (High V)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 290, 'Generated EMF: E = (P N Z Φ) / (60 a)   ·   1 Wb = 10⁸ maxwells', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-el-dc-gen': (p, h) => h.wrap(
        h.txt(300, 42, 'Self-Excited DC Generator Circuits', p.stroke, 15) +
        h.box(46, 100, 156, 92, 'Shunt Gen.', { sub: 'E = V_L + I_a R_a\'', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(222, 100, 156, 92, 'Long-Shunt', { sub: 'I_sh = V_L / R_sh', border: p.ochre, color: p.ochre }) +
        h.box(398, 100, 156, 92, 'Short-Shunt', { sub: 'I_sh = (V_L+I_seR_se)/R_sh', border: p.accent, color: p.accent }) +
        h.pill(300, 264, 'Generator: E > V_L  ·  I_a = I_L + I_sh (except series: I_a = I_L)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-el-dc-loss': (p, h) => {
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
      'pp-el-dc-motor': (p, h) => h.wrap(
        h.txt(300, 42, 'DC Motor Power Conversion & Pony Brake', p.stroke, 15) +
        h.box(46, 122, 140, 84, 'Electrical In', { sub: 'P_in = V_s · I_m', border: p.accent, color: p.accent }) +
        h.arrow(190, 164, 224, 164, 'k', 2.4) +
        h.box(228, 122, 146, 84, 'Armature P_d', { sub: 'P_d = E_b · I_a', border: p.ochre, color: p.ochre }) +
        h.arrow(378, 164, 412, 164, 's', 2.4) +
        h.box(416, 122, 140, 84, 'Shaft Output', { sub: 'T = 9.55 P_d / N', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 282, 'HP = (2π T N) / 33,000  (T in ft·lb, N in rpm)', { fill: p.surface, border: p.stroke })
      ),
      'pp-el-dc-mcirc': (p, h) => h.wrap(
        h.txt(300, 44, 'DC Motor Starting Rheostat (E_b = 0 at Standstill)', p.stroke, 14.5) +
        h.box(50, 122, 118, 84, 'Supply V_s', { sub: 'I_m = I_a + I_sh', border: p.accent, color: p.accent }) +
        h.arrow(172, 164, 206, 164, 'a', 2.4) +
        h.box(210, 122, 156, 84, 'Starter R', { sub: 'R = V_s/I_as − R_a\'', border: p.ochre, color: p.ochre, fill: p.ochreSoft }) +
        h.arrow(370, 164, 404, 164, 's', 2.4) +
        h.box(408, 122, 146, 84, 'Armature', { sub: 'E_b = V_s − I_a R_a\'', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 282, 'Speed Regulation: %NR = (N_NL − N_FL) / N_FL × 100', { fill: p.surface, border: p.stroke, size: 11.5 })
      )
    }
  });
})();