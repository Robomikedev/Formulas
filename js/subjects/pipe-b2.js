// Power & Industrial Plant Engineering (PIPE) — Batch 2 (Pages 7–11)
// Fuels & Combustion, Diesel Power Plant, Gas Turbine Plant & Combined Gas-Steam Cycle
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== FUELS & COMBUSTION (Page 7) ====================
      {
        id: 'pp-fc-air-flue',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Air Composition, Orsat & Flue Gas Mass',
        latex: String.raw`\frac{N_2}{O_2} = \frac{79}{21} = 3.76,\qquad W_{fg} = W_a + W_f,\qquad W_{dg} = \left(\frac{A}{F}\right)_a + 1 - (SO_2 + H_2O + \text{ash})`,
        fallbackHtml: 'N<sub>2</sub>/O<sub>2</sub> = 3.76, W<sub>fg</sub> = W<sub>a</sub> + W<sub>f</sub>, W<sub>dg</sub> = (A/F)<sub>a</sub> + 1 &minus; (SO<sub>2</sub> + H<sub>2</sub>O + ash)',
        legend: [
          ['Air composition', '23% O<sub>2</sub> + 77% N<sub>2</sub> by weight; 21% O<sub>2</sub> + 79% N<sub>2</sub> by volume (MW<sub>air</sub> = 28.97)'],
          ['Orsat (dry)', 'CO<sub>2</sub> + CO + O<sub>2</sub> + N<sub>2</sub> = 100% (no H<sub>2</sub>O vapor)'],
          ['W<sub>fg</sub>, W<sub>dg</sub>', 'total flue gas and dry flue gas mass per kg fuel']
        ]
      },
      {
        id: 'pp-fc-fuel-grav',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Fuel Gravity, °API, °Baumé & Temp. Correction',
        latex: String.raw`SG_t = SG_{15.6}\big[1 - 0.00072(t - 15.6)\big],\qquad {}^\circ\text{API} = \frac{141.5}{SG_{15.6}} - 131.5,\qquad {}^\circ\text{Be} = \frac{140.5}{SG_{15.6}} - 130.5`,
        fallbackHtml: 'SG<sub>t</sub> = SG<sub>15.6</sub>(CF), &deg;API = 141.5/SG<sub>15.6</sub> &minus; 131.5, &deg;Be = 140.5/SG<sub>15.6</sub> &minus; 130.5',
        legend: [
          ['CF (SI / Eng)', 'SI: 1 &minus; 0.00072(t<sub>&deg;C</sub> &minus; 15.6); English: 1 &minus; 0.0004(t<sub>&deg;F</sub> &minus; 60)'],
          ['SG<sub>f</sub>, SG<sub>g</sub>', 'liquid fuel relative to water; gaseous fuel relative to air'],
          ['&deg;API, &deg;Be', 'API gravity for petroleum; Baum&eacute; scale (lower SG gives higher &deg;API)']
        ]
      },
      {
        id: 'pp-fc-hhv-lhv',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Solid Fuel HHV (Dulong-Petit) & LHV',
        latex: String.raw`Q_h = 33820C + 144212\!\left(H - \frac{O}{8}\right) + 9304S,\qquad Q_L = Q_h - 9H_2(2442)`,
        fallbackHtml: 'Q<sub>h</sub> = 33820C + 144212(H &minus; O/8) + 9304S, Q<sub>L</sub> = Q<sub>h</sub> &minus; 9H<sub>2</sub>(2442)',
        legend: [
          ['C, H, O, S', 'ultimate-analysis mass fractions (decimals, e.g. 72% = 0.72); Q<sub>h</sub> in kJ/kg'],
          ['H &minus; O/8', 'free (combustible) hydrogen; combined moisture = 9(O/8)'],
          ['H<sub>2</sub> (fuel oil)', 'when not given: %H<sub>2</sub> = 26 &minus; 15(SG) (convert to decimal for Q<sub>L</sub>)']
        ]
      },
      {
        id: 'pp-fc-petro-hv',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Petroleum Heating Value Correlations',
        latex: String.raw`Q_{h,\text{ASME}} = 41130 + 139.6({}^\circ\text{API}),\qquad Q_{h,\text{BS}} = 51716 - 8793.8(SG)^2,\qquad Q_{h,\text{SK}} = 42450 - 93({}^\circ\text{Be} + 10)`,
        fallbackHtml: 'ASME: 41130 + 139.6(&deg;API); Bureau of Std: 51716 &minus; 8793.8(SG)&sup2;; S&amp;K: 42450 &minus; 93(&deg;Be + 10)',
        legend: [
          ['Units', 'all three empirical petroleum correlations output Q<sub>h</sub> in kJ/kg'],
          ['Hydrocarbons (Btu/lb)', 'Q<sub>h</sub> = 13500C + 60890H']
        ]
      },
      {
        id: 'pp-fc-solid-af',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Theoretical & Actual Air-Fuel Ratio (Solid & Orsat)',
        latex: String.raw`\left(\frac{A}{F}\right)_t = 11.5C + 34.5\!\left(H - \frac{O}{8}\right) + 4.3S,\qquad \left(\frac{A}{F}\right)_a = \left(\frac{A}{F}\right)_t(1 + e),\qquad \Phi = \frac{(A/F)_t}{(A/F)_a}`,
        fallbackHtml: '(A/F)<sub>t</sub> = 11.5C + 34.5(H&minus;O/8) + 4.3S, (A/F)<sub>a</sub> = (A/F)<sub>t</sub>(1+e), &Phi; = (A/F)<sub>t</sub>/(A/F)<sub>a</sub>',
        legend: [
          ['Approx. (A/F)<sub>t</sub>', 'Q<sub>h</sub> / 3117 when ultimate analysis is missing (Q<sub>h</sub> in kJ/kg)'],
          ['Orsat (A/F)<sub>a</sub>', '(1 / 32.72) &times; (C &middot; N<sub>2</sub>) / (CO<sub>2</sub> + CO) with C from ultimate analysis'],
          ['&Phi; (equivalence)', '&Phi; = 1 stoichiometric, &Phi; < 1 lean (excess air e > 0), &Phi; > 1 rich']
        ]
      },
      {
        id: 'pp-fc-hydrocarbon',
        subject: 'power-plant',
        topics: ['pp-fuels'],
        category: '2d',
        measure: 'other',
        title: 'Hydrocarbon Combustion Mole Balance',
        latex: String.raw`C_n H_m + a(1+e)(O_2 + 3.76N_2) \to nCO_2 + \frac{m}{2}H_2O + 3.76a(1+e)N_2 + eaO_2,\qquad a = n + \frac{m}{4}`,
        fallbackHtml: 'C<sub>n</sub>H<sub>m</sub> + a(1+e)(O<sub>2</sub>+3.76N<sub>2</sub>) &rarr; nCO<sub>2</sub> + (m/2)H<sub>2</sub>O + 3.76a(1+e)N<sub>2</sub> + eaO<sub>2</sub>',
        legend: [
          ['a, b, c', 'stoichiometric moles: a = n + m/4 (O<sub>2</sub>), b = n (CO<sub>2</sub>), c = m/2 (H<sub>2</sub>O)'],
          ['e', 'excess-air fraction (e = 0 for theoretical combustion)'],
          ['Series', 'Alkane C<sub>n</sub>H<sub>2n+2</sub>, Alkene C<sub>n</sub>H<sub>2n</sub>, Alkyne C<sub>n</sub>H<sub>2n&minus;2</sub>']
        ]
      },

      // ==================== DIESEL POWER PLANT (Page 8) ====================
      {
        id: 'pp-dp-geom',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'volume',
        title: 'Diesel Piston Displacement & Mean Piston Speed',
        latex: String.raw`V_D = \frac{\pi}{4}D^2 L N n_c n_p,\qquad v = 2LN`,
        fallbackHtml: 'V<sub>D</sub> = (&pi;/4)D&sup2;LNn<sub>c</sub>n<sub>p</sub>, v = 2LN',
        legend: [
          ['D, L, N', 'cylinder bore (m), stroke (m), and speed (rev/s for m³/s)'],
          ['n<sub>c</sub>, n<sub>p</sub>', 'number of cylinders and actions/rev (use N/2 for 4-stroke; n<sub>p</sub> = 2 if double-acting)'],
          ['v = 2LN', 'mean piston speed (m/s with L in m, N in rev/s)']
        ]
      },
      {
        id: 'pp-dp-power',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Indicated, Brake, Indicator Card & Friction Power',
        latex: String.raw`P_{\text{ind}} = P_{mi}V_D,\qquad P_{mi} = \frac{A_c S_c}{L_c},\qquad P_b = 2\pi TN = P_{mb}V_D,\qquad FP = P_{\text{ind}} - P_b`,
        fallbackHtml: 'P<sub>ind</sub> = P<sub>mi</sub>V<sub>D</sub>, P<sub>mi</sub> = A<sub>c</sub>S<sub>c</sub>/L<sub>c</sub>, P<sub>b</sub> = 2&pi;TN = P<sub>mb</sub>V<sub>D</sub>, FP = P<sub>ind</sub> &minus; P<sub>b</sub>',
        legend: [
          ['P<sub>mi</sub>, P<sub>mb</sub>', 'indicated and brake mean effective pressure (kPa &times; m³/s = kW)'],
          ['A<sub>c</sub>, S<sub>c</sub>, L<sub>c</sub>', 'indicator card area, spring scale, and card length (with crankcase: (AS/L)<sub>wc</sub> &minus; (AS/L)<sub>cc</sub>)'],
          ['FP<sub>1</sub> = FP<sub>2</sub>', 'friction power stays constant regardless of cylinders firing (Morse test); T = Fr']
        ]
      },
      {
        id: 'pp-dp-eff',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Mechanical, Thermal, Volumetric & Engine Eff.',
        latex: String.raw`e_m = \frac{P_b}{P_{\text{ind}}},\qquad e_v = \frac{V_a}{V_D},\qquad e_{ti} = \frac{P_{\text{ind}}}{m_f Q_h},\qquad e_{tb} = \frac{P_b}{m_f Q_h},\qquad e_{tc} = \frac{P_{\text{gen}}}{m_f Q_h}`,
        fallbackHtml: 'e<sub>m</sub> = P<sub>b</sub>/P<sub>ind</sub>, e<sub>v</sub> = V<sub>a</sub>/V<sub>D</sub>, e<sub>ti</sub> = P<sub>ind</sub>/(m<sub>f</sub>Q<sub>h</sub>), e<sub>tb</sub> = P<sub>b</sub>/(m<sub>f</sub>Q<sub>h</sub>)',
        legend: [
          ['e<sub>gen</sub>', 'generator efficiency P<sub>gen</sub>/P<sub>b</sub>; also e<sub>m</sub> = P<sub>mb</sub>/P<sub>mi</sub>'],
          ['Engine eff.', 'e<sub>ei</sub> = e<sub>ti</sub>/e, e<sub>eb</sub> = e<sub>tb</sub>/e, e<sub>ec</sub> = e<sub>tc</sub>/e (ratio to ideal-cycle eff. e)']
        ]
      },
      {
        id: 'pp-dp-sfc-hr',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Fuel Heat, SFC & Heat Rate',
        latex: String.raw`Q_A = m_f Q_h,\qquad \frac{A}{F} = \frac{m_a}{m_f},\qquad SFC = \frac{m_f}{P}\times 3600,\qquad HR = \frac{m_f Q_h}{P}\times 3600`,
        fallbackHtml: 'Q<sub>A</sub> = m<sub>f</sub>Q<sub>h</sub>, SFC = (m<sub>f</sub>/P)&times;3600, HR = (m<sub>f</sub>Q<sub>h</sub>/P)&times;3600',
        legend: [
          ['SFC', 'specific fuel consumption in kg/kWh (m<sub>f</sub> in kg/s, P in kW: P<sub>ind</sub>, P<sub>b</sub>, or P<sub>gen</sub>)'],
          ['HR', 'heat rate in kJ/kWh (equals SFC &times; Q<sub>h</sub> = 3600 / e<sub>t</sub>)'],
          ['Heat balance', 'typical full load: 34% brake, 30% cooling, 26% exhaust, 10% radiation/friction']
        ]
      },
      {
        id: 'pp-dp-whb',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Waste-Heat Boiler & Closed Cooling Water Balance',
        latex: String.raw`m_s(h_s - h_f) = m_g C_{pg}(t_{g,\text{in}} - t_{g,\text{out}}),\qquad e_b = \frac{Q_{\text{steam}}}{Q_{\text{gas}}},\qquad m_{jw}\Delta T_{jw} = m_w\Delta T_w`,
        fallbackHtml: 'm<sub>s</sub>(h<sub>s</sub>&minus;h<sub>f</sub>) = m<sub>g</sub>C<sub>pg</sub>(t<sub>g,in</sub>&minus;t<sub>g,out</sub>), m<sub>jw</sub>&Delta;T<sub>jw</sub> = m<sub>w</sub>&Delta;T<sub>w</sub>',
        legend: [
          ['m<sub>s</sub>, m<sub>g</sub>', 'steam produced and exhaust-gas mass flow (m<sub>g</sub> = m<sub>a</sub> + m<sub>f</sub>)'],
          ['m<sub>jw</sub>, m<sub>w</sub>', 'jacket-water flow and external raw cooling-water flow in closed cooler']
        ]
      },
      {
        id: 'pp-dp-altitude',
        subject: 'power-plant',
        topics: ['pp-diesel'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Engine Power at Higher Elevation (ICAO)',
        latex: String.raw`P_h = P_s\!\left(\frac{P}{29.92}\right)\sqrt{\frac{T}{520}},\qquad P = 29.92 - \frac{h}{1000},\qquad T = 520 - \frac{3.6h}{1000}`,
        fallbackHtml: 'P<sub>h</sub> = P<sub>s</sub>(P/29.92)&radic;(T/520), P = 29.92 &minus; h/1000, T = 520 &minus; 3.6h/1000',
        legend: [
          ['P<sub>h</sub>, P<sub>s</sub>', 'derated power at elevation h (ft) and sea-level standard power'],
          ['P, T', 'barometric pressure in inHg (std 29.92) and ambient temp in &deg;R (std 520 &deg;R = 60 &deg;F)'],
          ['Single effects', 'pressure alone: P<sub>s</sub>(P/29.92); temperature alone: P<sub>s</sub>&radic;(T/520)']
        ]
      },

      // ==================== GAS TURBINE POWER PLANT (Pages 9–10) ====================
      {
        id: 'pp-gt-ideal',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Gas Turbine (Brayton) Work & Efficiency',
        latex: String.raw`W_c = m_a C_{pa}(T_2 - T_1),\qquad W_t = m_g C_{pg}(T_3 - T_4),\qquad W_{\text{net}} = W_t - W_c - W_{\text{aux}},\qquad e_c = 1 - \frac{1}{r_p^{(k-1)/k}}`,
        fallbackHtml: 'W<sub>c</sub> = m<sub>a</sub>C<sub>pa</sub>(T<sub>2</sub>&minus;T<sub>1</sub>), W<sub>t</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub>&minus;T<sub>4</sub>), e<sub>c</sub> = 1 &minus; 1/r<sub>p</sub><sup>(k&minus;1)/k</sup>',
        legend: [
          ['States 1&ndash;4', '1 comp. in, 2 comp. out, 3 turb. in, 4 turb. out; T<sub>2</sub>/T<sub>1</sub> = T<sub>3</sub>/T<sub>4</sub> = r<sub>p</sub><sup>(k&minus;1)/k</sup>'],
          ['Q<sub>A</sub>', 'combustor heat m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub>&minus;T<sub>2</sub>); C<sub>pa</sub> = 1.0062 kJ/kg&middot;K (use for C<sub>pg</sub> if not given)']
        ]
      },
      {
        id: 'pp-gt-actual',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Actual Gas Turbine Efficiencies (Irreversible)',
        latex: String.raw`e_{\text{comp}} = \frac{T_{2s} - T_1}{T_{2a} - T_1},\qquad e_{\text{turb}} = \frac{T_3 - T_{4a}}{T_3 - T_{4s}},\qquad e_{th} = \frac{W_{ta} - W_{ca} - W_{\text{aux}}}{m_f Q_h}`,
        fallbackHtml: 'e<sub>comp</sub> = (T<sub>2s</sub>&minus;T<sub>1</sub>)/(T<sub>2a</sub>&minus;T<sub>1</sub>), e<sub>turb</sub> = (T<sub>3</sub>&minus;T<sub>4a</sub>)/(T<sub>3</sub>&minus;T<sub>4s</sub>)',
        legend: [
          ['Actual work', 'W<sub>ca</sub> = m<sub>a</sub>C<sub>pa</sub>(T<sub>2a</sub>&minus;T<sub>1</sub>), W<sub>ta</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub>&minus;T<sub>4a</sub>), Q<sub>A</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub>&minus;T<sub>2a</sub>)'],
          ['e<sub>tc</sub>, e<sub>c</sub>', 'overall e<sub>tc</sub> = P<sub>gen</sub>/(m<sub>f</sub>Q<sub>h</sub>); combustor e<sub>c</sub> = Q<sub>air</sub>/Q<sub>fuel</sub>']
        ]
      },
      {
        id: 'pp-gt-regen',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Regenerative Brayton Cycle & Effectiveness',
        latex: String.raw`\epsilon = \frac{h_5 - h_2}{h_4 - h_2} \approx \frac{T_5 - T_2}{T_4 - T_2},\qquad e_{\text{regen}} = 1 - \frac{T_1}{T_3}\,r_p^{\frac{k - 1}{k}}`,
        fallbackHtml: '&epsilon; = (h<sub>5</sub>&minus;h<sub>2</sub>)/(h<sub>4</sub>&minus;h<sub>2</sub>) &approx; (T<sub>5</sub>&minus;T<sub>2</sub>)/(T<sub>4</sub>&minus;T<sub>2</sub>), e = 1 &minus; (T<sub>1</sub>/T<sub>3</sub>)r<sub>p</sub><sup>(k&minus;1)/k</sup>',
        legend: [
          ['Q<sub>regen</sub>', 'actual heat recovered h<sub>5</sub> &minus; h<sub>2</sub> vs. max possible h<sub>4</sub> &minus; h<sub>2</sub>'],
          ['Condition', 'regeneration helps ONLY when turbine exhaust T<sub>4</sub> > compressor exit T<sub>2</sub>']
        ]
      },
      {
        id: 'pp-gt-multi',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Intercooling & Reheating (Equal Stage Ratios)',
        latex: String.raw`\frac{P_2}{P_1} = \frac{P_4}{P_3} = \sqrt{r_p},\qquad \frac{P_6}{P_7} = \frac{P_8}{P_9} = \sqrt{r_p}`,
        fallbackHtml: 'P<sub>2</sub>/P<sub>1</sub> = P<sub>4</sub>/P<sub>3</sub> (min compressor work), P<sub>6</sub>/P<sub>7</sub> = P<sub>8</sub>/P<sub>9</sub> (max turbine work)',
        legend: [
          ['Intercooling', 'equal stage pressure ratio minimizes total compressor work'],
          ['Reheating', 'equal stage expansion ratio maximizes turbine output; many stages approach Ericsson cycle']
        ]
      },
      {
        id: 'pp-gt-jet',
        subject: 'power-plant',
        topics: ['pp-gas-turbine'],
        category: '2d',
        measure: 'other',
        title: 'Jet Propulsion Thrust, Net Heat Rate & BWR',
        latex: String.raw`F = \dot{m}(v_{\text{exit}} - v_{\text{inlet}}),\qquad W_p = F v_{\text{aircraft}},\qquad NHR = \frac{3600}{e_{tc}},\qquad BWR = \frac{W_c}{W_t} \approx \frac{T_1}{T_{4s}}`,
        fallbackHtml: 'F = m&#775;(v<sub>exit</sub>&minus;v<sub>inlet</sub>), W<sub>p</sub> = Fv<sub>aircraft</sub>, NHR = 3600/e<sub>tc</sub>, BWR = W<sub>c</sub>/W<sub>t</sub>',
        legend: [
          ['e<sub>p</sub>', 'propulsive efficiency W<sub>p</sub> / (m&#775;<sub>f</sub>Q<sub>h</sub>); Diffuser: P&uarr;, KE&darr; | Nozzle: P&darr;, KE&uarr;'],
          ['NHR', 'net heat rate in kJ/kWh (with e<sub>tc</sub> as a decimal fraction)'],
          ['BWR', 'back-work ratio W<sub>c</sub>/W<sub>t</sub> = (T<sub>2s</sub>&minus;T<sub>1</sub>)/(T<sub>3</sub>&minus;T<sub>4s</sub>) &approx; T<sub>1</sub>/T<sub>4s</sub>']
        ]
      },

      // ==================== COMBINED GAS-STEAM CYCLE (Page 11) ====================
      {
        id: 'pp-cc-topping',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Combined Cycle: Gas-Turbine Topping & Exhaust Heat',
        latex: String.raw`W_{gt} = m_g C_{pg}(T_3 - T_4) - m_a C_{pa}(T_2 - T_1),\qquad e_{gt} = \frac{W_{gt}}{Q_A},\qquad Q_{\text{exh}} = m_g C_{pg}(T_4 - T_0) \approx Q_A - W_{gt}`,
        fallbackHtml: 'W<sub>gt</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub>&minus;T<sub>4</sub>) &minus; m<sub>a</sub>C<sub>pa</sub>(T<sub>2</sub>&minus;T<sub>1</sub>), e<sub>gt</sub> = W<sub>gt</sub>/Q<sub>A</sub>, Q<sub>exh</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>4</sub>&minus;T<sub>0</sub>)',
        legend: [
          ['Q<sub>A</sub>', 'combustor heat m<sub>g</sub>C<sub>pg</sub>(T<sub>3</sub>&minus;T<sub>2</sub>) or fuel heat Q<sub>f</sub> = m<sub>f</sub>Q<sub>h</sub>'],
          ['Q<sub>exh</sub>', 'exhaust energy above ambient T<sub>0</sub> available to drive the HRSG']
        ]
      },
      {
        id: 'pp-cc-hrsg',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'HRSG Energy Balance, Steam Flow & Effectiveness',
        latex: String.raw`m_g C_{pg}(T_4 - T_5) = m_s(h_s - h_{fw}),\qquad e_{\text{HRSG}} = \frac{Q_{\text{HRSG}}}{Q_{\text{exh}}},\qquad \epsilon = \frac{T_4 - T_5}{T_4 - T_{fw}}`,
        fallbackHtml: 'm<sub>g</sub>C<sub>pg</sub>(T<sub>4</sub>&minus;T<sub>5</sub>) = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>fw</sub>), e<sub>HRSG</sub> = Q<sub>HRSG</sub>/Q<sub>exh</sub>, &epsilon; = (T<sub>4</sub>&minus;T<sub>5</sub>)/(T<sub>4</sub>&minus;T<sub>fw</sub>)',
        legend: [
          ['T<sub>5</sub>', 'stack temperature T<sub>4</sub> &minus; Q<sub>HRSG</sub>/(m<sub>g</sub>C<sub>pg</sub>); m<sub>s</sub> = m<sub>g</sub>C<sub>pg</sub>(T<sub>4</sub>&minus;T<sub>5</sub>)/(h<sub>s</sub>&minus;h<sub>fw</sub>)'],
          ['Pinch point', 'section balance m<sub>g</sub>C<sub>pg</sub>(T<sub>4</sub>&minus;T<sub>x</sub>) = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>x</sub>); pinch = T<sub>gas,evap out</sub> &minus; t<sub>sat</sub>'],
          ['Q<sub>supp</sub>', 'supplementary duct firing heat m<sub>sf</sub>Q<sub>h</sub>']
        ]
      },
      {
        id: 'pp-cc-bottoming',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Combined Cycle: Steam Bottoming Cycle',
        latex: String.raw`Q_{\text{HRSG}} = m_s(h_s - h_{fw}),\qquad W_{st} = m_s(h_s - h_b)e_t - W_p,\qquad e_{st} = \frac{W_{st}}{Q_{\text{HRSG}}}`,
        fallbackHtml: 'Q<sub>HRSG</sub> = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>fw</sub>), W<sub>st</sub> = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>b</sub>)e<sub>t</sub> &minus; W<sub>p</sub>, e<sub>st</sub> = W<sub>st</sub>/Q<sub>HRSG</sub>',
        legend: [
          ['W<sub>p</sub>', 'feedwater pump work m<sub>s</sub>v<sub>f</sub>(P<sub>boiler</sub> &minus; P<sub>c</sub>)/e<sub>p</sub>'],
          ['Typical split', 'gas turbine generates ~2/3 and steam turbine ~1/3 of total combined output']
        ]
      },
      {
        id: 'pp-cc-overall',
        subject: 'power-plant',
        topics: ['pp-combined'],
        category: '2d',
        measure: 'other',
        title: 'Combined Plant Efficiency, Ideal Limit & Heat Rate',
        latex: String.raw`e_{cc} = e_{gt} + (1 - e_{gt})e_{\text{HRSG}}e_{st},\qquad e_{cc,\text{ideal}} = e_{gt} + e_{st} - e_{gt}e_{st},\qquad NHR = \frac{3600}{e_{cc}}`,
        fallbackHtml: 'e<sub>cc</sub> = e<sub>gt</sub> + (1&minus;e<sub>gt</sub>)e<sub>HRSG</sub>e<sub>st</sub>, ideal: e<sub>gt</sub> + e<sub>st</sub> &minus; e<sub>gt</sub>e<sub>st</sub>, NHR = 3600/e<sub>cc</sub>',
        legend: [
          ['W<sub>cc</sub>', 'total output W<sub>gt</sub> + W<sub>st</sub>; with duct firing: e<sub>cc</sub> = (W<sub>gt</sub> + W<sub>st</sub>)/(Q<sub>f</sub> + Q<sub>supp</sub>)'],
          ['Energy balance', 'Q<sub>f</sub> = W<sub>gt</sub> + W<sub>st</sub> + Q<sub>stack</sub> + Q<sub>cond</sub> + Q<sub>loss</sub>']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-fc-air-flue': { W_fg: 'c1', W_a: 'c2', W_f: 'c4' },
      'pp-fc-fuel-grav': { SG: 'c1', t: 'c2' },
      'pp-fc-hhv-lhv': { Q_h: 'c1', Q_L: 'c2', H: 'c4' },
      'pp-fc-petro-hv': { Q_h: 'c1', SG: 'c2' },
      'pp-fc-solid-af': { e: 'c1', C: 'c2', H: 'c4' },
      'pp-fc-hydrocarbon': { a: 'c1', n: 'c2', m: 'c4' },
      'pp-dp-geom': { D: 'c1', L: 'c2', N: 'c4' },
      'pp-dp-power': { P_ind: 'c1', P_b: 'c2', FP: 'c4' },
      'pp-dp-eff': { e_m: 'c1', e_tb: 'c2', Q_h: 'c4' },
      'pp-dp-sfc-hr': { m_f: 'c1', P: 'c2', Q_h: 'c4' },
      'pp-dp-whb': { m_s: 'c1', m_g: 'c2' },
      'pp-dp-altitude': { P_h: 'c1', P: 'c2', T: 'c4' },
      'pp-gt-ideal': { W_t: 'c1', W_c: 'c2', r_p: 'c4' },
      'pp-gt-actual': { T_2a: 'c1', T_4a: 'c2' },
      'pp-gt-regen': { r_p: 'c1', T_1: 'c2', T_3: 'c4' },
      'pp-gt-multi': { r_p: 'c1', P_2: 'c2' },
      'pp-gt-jet': { F: 'c1', NHR: 'c2', BWR: 'c4' },
      'pp-cc-topping': { W_gt: 'c1', e_gt: 'c2' },
      'pp-cc-hrsg': { m_s: 'c1', T_4: 'c2', T_5: 'c4' },
      'pp-cc-bottoming': { W_st: 'c1', e_st: 'c2' },
      'pp-cc-overall': { e_cc: 'c1', e_gt: 'c2', e_st: 'c4' }
    },
    breakdowns: {
      'pp-fc-air-flue': {
        latex: String.raw`\text{1 mol } O_2 \text{ brings } \frac{79}{21} = 3.76\text{ mol } N_2 \text{ along into flue gas}`,
        fallback: 'Every 1 mole of O2 in atmospheric air carries 3.76 moles of inert N2'
      },
      'pp-fc-fuel-grav': {
        latex: String.raw`SG_{15.6} = \frac{141.5}{{}^\circ\text{API} + 131.5},\qquad SG_t = SG_{15.6}(CF)`,
        fallback: 'Invert °API to get SG at 15.6 °C (60 °F), then multiply by CF for temperature t'
      },
      'pp-fc-hhv-lhv': {
        latex: String.raw`Q_L = Q_h - \underbrace{9H_2}_{\text{kg H}_2\text{O formed}} \cdot \underbrace{2442}_{\text{kJ/kg } h_{fg}}`,
        fallback: 'LHV subtracts latent heat of the 9 kg of water formed per kg of hydrogen burned'
      },
      'pp-fc-petro-hv': {
        latex: String.raw`\text{Lighter fuel (lower } SG \text{ / higher } {}^\circ\text{API)} \implies \text{higher } Q_h \text{ per kg}`,
        fallback: 'Lighter petroleum fuels hold more hydrogen per kg and thus higher heating value'
      },
      'pp-fc-solid-af': {
        latex: String.raw`\left(\frac{A}{F}\right)_a = \left(\frac{A}{F}\right)_t(1 + e),\qquad \Phi < 1 \text{ (lean / excess air)}`,
        fallback: 'Multiply stoichiometric air-fuel ratio by (1 + excess fraction) to get actual air'
      },
      'pp-fc-hydrocarbon': {
        latex: String.raw`a = \underbrace{n}_{\text{for } CO_2} + \underbrace{\frac{m}{4}}_{\text{for } H_2O} \implies \text{excess } O_2\text{ in products} = e\cdot a`,
        fallback: 'Balance C first (n CO2), H second (m/2 H2O), then O2 (a = n + m/4)'
      },
      'pp-dp-geom': {
        latex: String.raw`V_D = \underbrace{\left(\frac{\pi}{4}D^2 L\right)}_{\text{1 cylinder}} \cdot N_{\text{cycles}} \cdot n_c n_p`,
        fallback: 'Single cylinder swept volume times firing cycles/s times cylinder count'
      },
      'pp-dp-power': {
        latex: String.raw`P_{\text{ind}} \xrightarrow{-FP} P_b = 2\pi TN \xrightarrow{\times e_{\text{gen}}} P_{\text{gen}}`,
        fallback: 'Indicated power minus friction equals brake power; multiply by e_gen for electrical kW'
      },
      'pp-dp-eff': {
        latex: String.raw`e_{tc} = e_{ti} \cdot e_m \cdot e_{\text{gen}} = \frac{P_{\text{gen}}}{m_f Q_h}`,
        fallback: 'Combined thermal efficiency chains indicated thermal, mechanical, and generator efficiencies'
      },
      'pp-dp-sfc-hr': {
        latex: String.raw`HR = SFC \cdot Q_h = \frac{3600}{e_t}\quad\left(\text{kJ/kWh}\right)`,
        fallback: 'Multiply SFC (kg/kWh) by fuel heating value Qh (kJ/kg) to get Heat Rate (kJ/kWh)'
      },
      'pp-dp-whb': {
        latex: String.raw`\text{Heat gained by steam } m_s(h_s - h_f) = \text{Heat lost by exhaust } m_g C_{pg}\Delta t_g`,
        fallback: 'Energy lost cooling exhaust gas equals enthalpy gained boiling feedwater into steam'
      },
      'pp-dp-altitude': {
        latex: String.raw`\frac{P_h}{P_s} = \underbrace{\left(\frac{P}{29.92}\right)}_{\text{thinner air pressure}} \cdot \underbrace{\sqrt{\frac{T}{520}}}_{\text{ambient temp. factor}}`,
        fallback: 'Higher elevation lowers air density and power via both pressure and temperature ratios'
      },
      'pp-gt-ideal': {
        latex: String.raw`W_{\text{net}} = \underbrace{m_g C_{pg}(T_3 - T_4)}_{W_t} - \underbrace{m_a C_{pa}(T_2 - T_1)}_{W_c} - W_{\text{aux}}`,
        fallback: 'Net shaft work is turbine output minus compressor draw and auxiliary loads'
      },
      'pp-gt-actual': {
        latex: String.raw`T_{2a} = T_1 + \frac{T_{2s} - T_1}{e_{\text{comp}}},\qquad T_{4a} = T_3 - e_{\text{turb}}(T_3 - T_{4s})`,
        fallback: 'Compressor irreversibility raises exit T2a; turbine irreversibility raises exit T4a'
      },
      'pp-gt-regen': {
        latex: String.raw`\text{Regenerator preheats } 2 \to 5 \text{ using hot exhaust } 4 \to 6 \text{ (requires } T_4 > T_2\text{)}`,
        fallback: 'Exhaust heat preheats compressed air before combustor, cutting fuel needed'
      },
      'pp-gt-multi': {
        latex: String.raw`r_{p,\text{stage}} = (r_{p,\text{total}})^{1/s} \implies \text{for 2 stages: } P_{\text{int}} = \sqrt{P_{\text{low}} P_{\text{high}}}`,
        fallback: 'Geometric-mean intermediate pressure equalizes stage ratios for optimal work'
      },
      'pp-gt-jet': {
        latex: String.raw`F = \dot{m}(v_{\text{exit}} - v_{\text{inlet}}),\qquad e_p = \frac{Fv_{\text{aircraft}}}{\dot{m}_f Q_h}`,
        fallback: 'Thrust is momentum rate change; propulsive power is thrust times aircraft speed'
      },
      'pp-cc-topping': {
        latex: String.raw`Q_A = W_{gt} + Q_{\text{exh}} \implies Q_{\text{exh}} \approx Q_A(1 - e_{gt})`,
        fallback: 'Fraction (1 − e_gt) of gas-turbine fuel heat exits hot into the HRSG'
      },
      'pp-cc-hrsg': {
        latex: String.raw`m_s = \frac{m_g C_{pg}(T_4 - T_5)}{h_s - h_{fw}},\qquad \text{Pinch} = T_{\text{gas,evap out}} - t_{\text{sat}}`,
        fallback: 'Divide exhaust heat recovered by steam enthalpy rise to get steam mass flow'
      },
      'pp-cc-bottoming': {
        latex: String.raw`W_{st} = m_s(h_s - h_b)e_t - W_p,\qquad e_{st} = \frac{W_{st}}{Q_{\text{HRSG}}}`,
        fallback: 'Bottoming Rankine cycle converts recovered HRSG heat into extra shaft work'
      },
      'pp-cc-overall': {
        latex: String.raw`e_{cc} = \underbrace{e_{gt}}_{\text{gas side}} + \underbrace{(1 - e_{gt})e_{\text{HRSG}}e_{st}}_{\text{recovered steam side}}`,
        fallback: 'Combined efficiency adds topping efficiency plus steam-cycle share of rejected heat'
      }
    },
    notes: {
      'pp-fc-air-flue': {
        intuition: 'Dry air is 21% O2 by volume (moles), giving 79/21 = 3.76 moles of inert N2 for every mole of O2. Orsat analysis measures dry flue gas volume percentages excluding H2O.',
        trap: 'Do not mix air weight percentages (23% O2, 77% N2) with mole/volume percentages (21% O2, 79% N2).'
      },
      'pp-fc-fuel-grav': {
        intuition: 'Higher °API means lighter oil (lower specific gravity). Specific gravity decreases as fuel temperature rises above standard 15.6 °C (60 °F).',
        trap: 'Verify temperature units: use 0.00072(t − 15.6) for °C and 0.0004(t − 60) for °F.'
      },
      'pp-fc-hhv-lhv': {
        intuition: 'HHV assumes combustion water condenses back to liquid; LHV subtracts the 2442 kJ/kg latent heat of the 9 kg of water formed per kg of H2.',
        trap: 'In Dulong-Petit, C, H, O, S are mass fractions (0.72 for 72%), whereas H2 = 26 − 15(SG) outputs percent (e.g. 12.5% -> 0.125).'
      },
      'pp-fc-petro-hv': {
        intuition: 'When ultimate analysis of liquid fuel is not given, ASME (°API), Bureau of Standards (SG), or Sherman & Kropff (°Be) estimate HHV directly.',
        trap: 'ASME, Bureau of Standards, and Sherman & Kropff give kJ/kg, while 13500C + 60890H gives Btu/lb.'
      },
      'pp-fc-solid-af': {
        intuition: 'Actual engines always burn with excess air (e > 0, lean mixture Φ < 1) to ensure complete combustion of carbon.',
        trap: 'In the Orsat formula (1/32.72)(C·N2)/(CO2 + CO), C is the carbon mass fraction from ultimate analysis while N2, CO2, CO are dry Orsat percentages.'
      },
      'pp-fc-hydrocarbon': {
        intuition: 'Balance carbon (b = n) and hydrogen (c = m/2) first; oxygen needed is a = n + m/4. Excess air adds e·a moles of free O2 to the exhaust.',
        trap: 'Convert mole ratio to mass A/F ratio by multiplying O2+3.76N2 by (32 + 3.76×28 = 137.28) and dividing by fuel MW (12n + m).'
      },
      'pp-dp-geom': {
        intuition: 'A 4-stroke cylinder fires once every 2 revolutions, so replace N with N/2; a 2-stroke fires every revolution.',
        trap: 'Keep units consistent: if N is in rpm, divide by 60 to get rev/s so V_D is in m³/s and P_mi(kPa)×V_D(m³/s) gives kW.'
      },
      'pp-dp-power': {
        intuition: 'In a Morse test, cutting ignition to one cylinder keeps friction power FP constant so the drop in brake power equals that cylinder\'s indicated power.',
        trap: 'Ensure indicator spring scale S_c (kPa/mm) matches card area A_c (mm²) and length L_c (mm) so P_mi comes out in kPa.'
      },
      'pp-dp-eff': {
        intuition: 'Thermal efficiency compares output power against fuel energy m_f·Qh; engine efficiency divides thermal efficiency by the ideal air-standard cycle efficiency e.',
        trap: 'Keep m_f in kg/s when P is in kW and Qh is in kJ/kg (convert kg/hr by dividing by 3600).'
      },
      'pp-dp-sfc-hr': {
        intuition: 'Lower SFC and lower Heat Rate mean a more economical engine. Notice HR = 3600 / e_t links heat rate directly to thermal efficiency.',
        trap: 'Specify whether SFC is indicated (ISFC), brake (BSFC), or combined (CSFC) depending on which power P sits in the denominator.'
      },
      'pp-dp-whb': {
        intuition: 'A waste-heat recovery boiler salvages part of the ~26% exhaust gas energy to generate process steam; closed cooling transfers jacket heat to raw cooling water.',
        trap: 'Exhaust mass flow m_g equals air flow PLUS fuel flow (m_a + m_f), not air flow alone.'
      },
      'pp-dp-altitude': {
        intuition: 'At higher altitudes, lower barometric pressure reduces oxygen mass per intake stroke, cutting maximum diesel power output.',
        trap: 'Standard ICAO formula uses English units: elevation h in feet, barometric P in inHg (sea level 29.92), and T in °R (sea level 520 °R).'
      },
      'pp-gt-ideal': {
        intuition: 'Ideal Brayton compresses air isentropically (1->2), burns fuel at constant pressure (2->3), and expands through the turbine (3->4).',
        trap: 'Never use °C in T2/T1 = r_p^((k−1)/k); always convert to Kelvin or Rankine first.'
      },
      'pp-gt-actual': {
        intuition: 'Real compressor friction makes actual exit T2a hotter than T2s (more work in); real turbine friction makes exit T4a hotter than T4s (less work out).',
        trap: 'Use actual compressor exit T2a (not T2s) when computing combustor heat added Q_A = m_g C_pg (T3 − T2a).'
      },
      'pp-gt-regen': {
        intuition: 'Regeneration lowers fuel input without changing net work, raising efficiency—especially at low pressure ratios where T4 is much hotter than T2.',
        trap: 'Check T4 > T2 first; at very high pressure ratios, T2 exceeds T4 so a regenerator would cool the compressed air and hurt efficiency.'
      },
      'pp-gt-multi': {
        intuition: 'Splitting compression with intercooling reduces compression work, and splitting expansion with reheating increases turbine work; infinite stages approach the Ericsson cycle.',
        trap: 'Intercooling and reheating alone can lower efficiency unless paired with regeneration to recover the hotter exhaust.'
      },
      'pp-gt-jet': {
        intuition: 'In a turbojet, the turbine produces just enough work to drive the compressor, leaving high-pressure gas to accelerate through the nozzle for thrust.',
        trap: 'In NHR = 3600 / e_tc, enter e_tc as a decimal (e.g., 0.36 gives 10,000 kJ/kWh, not 100).'
      },
      'pp-cc-topping': {
        intuition: 'A combined cycle captures hot gas-turbine exhaust (typically 500–600 °C) to boil steam for a Rankine bottoming plant.',
        trap: 'Exhaust energy available Q_exh is measured relative to ambient T0, while actual HRSG heat depends on stack exit T5 > T0.'
      },
      'pp-cc-hrsg': {
        intuition: 'The HRSG has three zones in reverse gas order: superheater, evaporator, and economizer. Always check the pinch point (gas leaving evaporator minus steam t_sat) stays positive.',
        trap: 'With supplementary duct firing, add Q_supp = m_sf Qh to the gas-side heat input to the HRSG.'
      },
      'pp-cc-bottoming': {
        intuition: 'The steam bottoming cycle operates like a standard Rankine plant whose boiler heat input is Q_HRSG.',
        trap: 'Subtract feedwater pump work W_p from actual steam turbine output to get net bottoming work W_st.'
      },
      'pp-cc-overall': {
        intuition: 'Because the steam cycle converts part of the (1 − e_gt) rejected heat into work, combined plants routinely reach 55%–62% efficiency.',
        trap: 'Use e_gt + e_st − e_gt·e_st ONLY in the ideal limit where e_HRSG = 1 and there is no supplementary firing.'
      }
    },
    examples: {
      'pp-fc-air-flue': {
        prompt: 'Burning 1 kg fuel uses 16 kg air. Find total flue gas mass W_fg per kg fuel.',
        given: [['W_a', '16 kg'], ['W_f', '1 kg']],
        steps: [String.raw`W_{fg} = 16 + 1 = 17\text{ kg flue gas / kg fuel}`],
        results: [{ label: 'W_fg', text: '17 kg/kg fuel' }]
      },
      'pp-fc-fuel-grav': {
        prompt: 'Fuel oil has 30 °API. Find its standard specific gravity SG_15.6.',
        given: [['°API', '30']],
        steps: [String.raw`SG_{15.6} = \frac{141.5}{30 + 131.5} = \frac{141.5}{161.5} = 0.876`],
        results: [{ label: 'SG_15.6', text: '0.876' }]
      },
      'pp-fc-hhv-lhv': {
        prompt: 'Fuel oil has HHV = 44,000 kJ/kg and 12% hydrogen (H2 = 0.12). Find LHV.',
        given: [['Qh', '44,000 kJ/kg'], ['H2', '0.12']],
        steps: [String.raw`Q_L = 44,000 - 9(0.12)(2442) = 44,000 - 2637.4 = 41,362.6\text{ kJ/kg}`],
        results: [{ label: 'LHV (QL)', text: '41,363 kJ/kg' }]
      },
      'pp-fc-petro-hv': {
        prompt: 'Estimate ASME higher heating value for a 28 °API diesel fuel.',
        given: [['°API', '28']],
        steps: [String.raw`Q_h = 41130 + 139.6(28) = 45,038.8\text{ kJ/kg}`],
        results: [{ label: 'Qh (ASME)', text: '45,039 kJ/kg' }]
      },
      'pp-fc-solid-af': {
        prompt: 'Coal has (A/F)_t = 10.5 kg/kg and burns with 20% excess air. Find (A/F)_a and Φ.',
        given: [['(A/F)_t', '10.5'], ['e', '0.20']],
        steps: [String.raw`\left(\frac{A}{F}\right)_a = 10.5(1.20) = 12.6,\qquad \Phi = \frac{10.5}{12.6} = 0.833\text{ (lean)}`],
        results: [{ label: '(A/F)_a / Φ', text: '12.6 / 0.833' }]
      },
      'pp-fc-hydrocarbon': {
        prompt: 'Find stoichiometric O2 moles (a) for complete combustion of propane C3H8.',
        given: [['n', '3'], ['m', '8']],
        steps: [String.raw`a = 3 + \frac{8}{4} = 5\text{ mol } O_2\;\;(\text{products: } 3CO_2 + 4H_2O + 18.8N_2)`],
        results: [{ label: 'O2 moles (a)', text: '5 mol' }]
      },
      'pp-dp-geom': {
        prompt: 'A 4-stroke, 6-cylinder diesel has D = 0.2 m, L = 0.3 m at 600 rpm (10 rev/s). Find V_D and v.',
        given: [['D', '0.2 m'], ['L', '0.3 m'], ['N_eff', '10/2 = 5/s'], ['n_c', '6']],
        steps: [String.raw`V_D = \frac{\pi}{4}(0.2^2)(0.3)(5)(6) = 0.2827\text{ m}^3/\text{s},\qquad v = 2(0.3)(10) = 6\text{ m/s}`],
        results: [{ label: 'V_D / v', text: '0.283 m³/s / 6 m/s' }]
      },
      'pp-dp-power': {
        prompt: 'Engine develops P_ind = 500 kW and brake torque T = 1200 N·m at 3000 rpm (50 rev/s). Find P_b and FP.',
        given: [['P_ind', '500 kW'], ['T', '1.2 kN·m'], ['N', '50 rev/s']],
        steps: [String.raw`P_b = 2\pi(1.2)(50) = 377\text{ kW},\qquad FP = 500 - 377 = 123\text{ kW}`],
        results: [{ label: 'P_b / FP', text: '377 kW / 123 kW' }]
      },
      'pp-dp-eff': {
        prompt: 'Diesel produces P_b = 400 kW using 0.025 kg/s fuel (Qh = 44,000 kJ/kg). Find brake thermal eff. e_tb.',
        given: [['P_b', '400 kW'], ['m_f', '0.025 kg/s'], ['Qh', '44,000 kJ/kg']],
        steps: [String.raw`e_{tb} = \frac{400}{0.025(44,000)} = \frac{400}{1100} = 36.36\%`],
        results: [{ label: 'e_tb', text: '36.36%' }]
      },
      'pp-dp-sfc-hr': {
        prompt: 'Engine burns 0.025 kg/s fuel (Qh = 44,000 kJ/kg) at 400 kW brake output. Find BSFC and HR.',
        given: [['m_f', '0.025 kg/s'], ['P_b', '400 kW']],
        steps: [String.raw`SFC = \frac{0.025}{400}(3600) = 0.225\text{ kg/kWh},\qquad HR = 0.225(44,000) = 9,900\text{ kJ/kWh}`],
        results: [{ label: 'SFC / HR', text: '0.225 kg/kWh / 9900 kJ/kWh' }]
      },
      'pp-dp-whb': {
        prompt: 'Exhaust gas (2 kg/s, Cpg = 1.1 kJ/kg·K) cools from 420 °C to 170 °C to boil water (Δh = 2200 kJ/kg). Find m_s.',
        given: [['m_g', '2 kg/s'], ['Δt_g', '250 °C'], ['Δh', '2200 kJ/kg']],
        steps: [String.raw`m_s = \frac{2(1.1)(250)}{2200} = 0.25\text{ kg/s}`],
        results: [{ label: 'Steam flow m_s', text: '0.25 kg/s' }]
      },
      'pp-dp-altitude': {
        prompt: 'A 1000 kW sea-level diesel operates at h = 5,000 ft. Find ICAO derated power P_h.',
        given: [['P_s', '1000 kW'], ['P', '24.92 inHg'], ['T', '502 °R']],
        steps: [String.raw`P_h = 1000\left(\frac{24.92}{29.92}\right)\sqrt{\frac{502}{520}} = 1000(0.8329)(0.9825) = 818.4\text{ kW}`],
        results: [{ label: 'P_h', text: '818.4 kW' }]
      },
      'pp-gt-ideal': {
        prompt: 'Ideal gas turbine has rp = 10 and k = 1.4. Find ideal Brayton efficiency e_c.',
        given: [['rp', '10'], ['k', '1.4']],
        steps: [String.raw`e_c = 1 - \frac{1}{10^{0.4/1.4}} = 1 - 0.5179 = 48.21\%`],
        results: [{ label: 'e_c', text: '48.21%' }]
      },
      'pp-gt-actual': {
        prompt: 'Compressor raises air ideally from 300 K to 540 K with e_comp = 80%. Find actual exit T2a.',
        given: [['T1', '300 K'], ['T2s', '540 K'], ['e_comp', '0.80']],
        steps: [String.raw`T_{2a} = 300 + \frac{540 - 300}{0.80} = 300 + 300 = 600\text{ K}`],
        results: [{ label: 'T2a', text: '600 K' }]
      },
      'pp-gt-regen': {
        prompt: 'Ideal regenerative Brayton runs at T1 = 300 K, T3 = 1200 K, rp = 6 (k = 1.4). Find efficiency.',
        given: [['T1/T3', '0.25'], ['rp^(0.2857)', '1.6685']],
        steps: [String.raw`e_{\text{regen}} = 1 - (0.25)(1.6685) = 58.29\%`],
        results: [{ label: 'e_regen', text: '58.29%' }]
      },
      'pp-gt-multi': {
        prompt: 'Two-stage compressor with intercooling operates between P1 = 100 kPa and P4 = 900 kPa. Find intercooler pressure.',
        given: [['P1', '100 kPa'], ['P4', '900 kPa']],
        steps: [String.raw`P_{\text{int}} = \sqrt{100 \times 900} = 300\text{ kPa}\;\;(r_{p,\text{stage}} = 3)`],
        results: [{ label: 'P_int', text: '300 kPa' }]
      },
      'pp-gt-jet': {
        prompt: 'Jet engine ingests 40 kg/s air at 200 m/s and discharges at 700 m/s. Find thrust F and propulsive power.',
        given: [['m_dot', '40 kg/s'], ['v_in', '200 m/s'], ['v_exit', '700 m/s']],
        steps: [String.raw`F = 40(700 - 200) = 20,000\text{ N} = 20\text{ kN},\qquad W_p = 20(200) = 4,000\text{ kW}`],
        results: [{ label: 'Thrust / W_p', text: '20 kN / 4 MW' }]
      },
      'pp-cc-topping': {
        prompt: 'Gas turbine receives Q_A = 100 MW and outputs W_gt = 36 MW. Estimate exhaust heat Q_exh.',
        given: [['Q_A', '100 MW'], ['W_gt', '36 MW']],
        steps: [String.raw`e_{gt} = 36\%,\qquad Q_{\text{exh}} \approx 100 - 36 = 64\text{ MW}`],
        results: [{ label: 'Q_exh', text: '64 MW' }]
      },
      'pp-cc-hrsg': {
        prompt: 'HRSG cools 100 kg/s exhaust (Cpg = 1.1) from 550 °C to 150 °C to make steam (Δh = 2750 kJ/kg). Find m_s.',
        given: [['m_g', '100 kg/s'], ['T4 − T5', '400 °C'], ['Δh', '2750 kJ/kg']],
        steps: [String.raw`m_s = \frac{100(1.1)(400)}{2750} = 16\text{ kg/s}`],
        results: [{ label: 'Steam flow m_s', text: '16 kg/s' }]
      },
      'pp-cc-bottoming': {
        prompt: 'HRSG supplies 44 MW to a steam bottoming cycle with e_st = 35%. Find net steam output W_st.',
        given: [['Q_HRSG', '44 MW'], ['e_st', '0.35']],
        steps: [String.raw`W_{st} = 0.35(44) = 15.4\text{ MW}`],
        results: [{ label: 'W_st', text: '15.4 MW' }]
      },
      'pp-cc-overall': {
        prompt: 'Combined plant has e_gt = 36%, e_HRSG = 80%, and e_st = 35%. Find overall e_cc and NHR.',
        given: [['e_gt', '0.36'], ['e_HRSG', '0.80'], ['e_st', '0.35']],
        steps: [String.raw`e_{cc} = 0.36 + (0.64)(0.80)(0.35) = 0.5392 = 53.92\%,\qquad NHR = \frac{3600}{0.5392} = 6,677\text{ kJ/kWh}`],
        results: [{ label: 'e_cc / NHR', text: '53.92% / 6,677 kJ/kWh' }]
      }
    },
    drills: {
      'pp-fc-air-flue': { prompt: String.raw`\text{Atmospheric air mole ratio:}\quad \frac{N_2}{O_2} = \frac{79}{21} = \boxed{?}`, answer: String.raw`3.76`, distractors: [String.raw`3.35`, String.raw`4.76`, String.raw`0.21`] },
      'pp-fc-fuel-grav': { prompt: String.raw`{}^\circ\text{API} = \frac{141.5}{SG_{15.6}} - \boxed{?}`, answer: String.raw`131.5`, distractors: [String.raw`130.5`, String.raw`140.5`, String.raw`100`] },
      'pp-fc-hhv-lhv': { prompt: String.raw`Q_L = Q_h - \boxed{?}\,H_2(2442)`, answer: String.raw`9`, distractors: [String.raw`8`, String.raw`18`, String.raw`2`] },
      'pp-fc-petro-hv': { prompt: String.raw`\text{ASME petroleum HHV:}\quad Q_h = 41130 + \boxed{?}({}^\circ\text{API})`, answer: String.raw`139.6`, distractors: [String.raw`93`, String.raw`8793.8`, String.raw`141.5`] },
      'pp-fc-solid-af': { prompt: String.raw`\text{Equivalence ratio:}\quad \Phi = \frac{(A/F)_t}{\boxed{?}}`, answer: String.raw`(A/F)_a`, distractors: [String.raw`1 + e`, String.raw`e`, String.raw`Q_h`] },
      'pp-fc-hydrocarbon': { prompt: String.raw`\text{Stoichiometric } O_2 \text{ for } C_nH_m:\quad a = n + \boxed{?}`, answer: String.raw`\frac{m}{4}`, distractors: [String.raw`\frac{m}{2}`, String.raw`m`, String.raw`2m`] },
      'pp-dp-geom': { prompt: String.raw`\text{Mean piston speed:}\quad v = \boxed{?}`, answer: String.raw`2LN`, distractors: [String.raw`LN`, String.raw`\pi DN`, String.raw`4LN`] },
      'pp-dp-power': { prompt: String.raw`\text{Indicator card MEP:}\quad P_{mi} = \frac{A_c S_c}{\boxed{?}}`, answer: String.raw`L_c`, distractors: [String.raw`V_D`, String.raw`2\pi N`, String.raw`D`] },
      'pp-dp-eff': { prompt: String.raw`\text{Engine efficiency:}\quad e_{eb} = \frac{e_{tb}}{\boxed{?}}`, answer: String.raw`e`, distractors: [String.raw`e_m`, String.raw`e_{\text{gen}}`, String.raw`Q_h`] },
      'pp-dp-sfc-hr': { prompt: String.raw`SFC\text{ (kg/kWh)} = \frac{m_f}{P} \times \boxed{?}`, answer: String.raw`3600`, distractors: [String.raw`60`, String.raw`1000`, String.raw`2545`] },
      'pp-dp-whb': { prompt: String.raw`\text{Closed jacket cooler:}\quad m_{jw}\Delta T_{jw} = \boxed{?}`, answer: String.raw`m_w\Delta T_w`, distractors: [String.raw`m_g C_{pg}\Delta t_g`, String.raw`m_s h_{fg}`, String.raw`m_f Q_h`] },
      'pp-dp-altitude': { prompt: String.raw`\text{ICAO pressure drop (h in ft):}\quad P = 29.92 - \frac{h}{\boxed{?}}`, answer: String.raw`1000`, distractors: [String.raw`520`, String.raw`3600`, String.raw`100`] },
      'pp-gt-ideal': { prompt: String.raw`W_{\text{net}} = W_t - W_c - \boxed{?}`, answer: String.raw`W_{\text{aux}}`, distractors: [String.raw`Q_A`, String.raw`Q_R`, String.raw`m_f Q_h`] },
      'pp-gt-actual': { prompt: String.raw`e_{\text{comp}} = \frac{T_{2s} - T_1}{\boxed{?}}`, answer: String.raw`T_{2a} - T_1`, distractors: [String.raw`T_3 - T_{4a}`, String.raw`T_{2a} - T_{2s}`, String.raw`T_3 - T_1`] },
      'pp-gt-regen': { prompt: String.raw`\text{Ideal regen. Brayton:}\quad e = 1 - \frac{T_1}{T_3}\,\boxed{?}`, answer: String.raw`r_p^{(k-1)/k}`, distractors: [String.raw`r_p^{-(k-1)/k}`, String.raw`r_p^{k-1}`, String.raw`r_p`] },
      'pp-gt-multi': { prompt: String.raw`\text{Optimal 2-stage intercooler pressure:}\quad P_2 = \boxed{?}`, answer: String.raw`\sqrt{P_1 P_4}`, distractors: [String.raw`\frac{P_1 + P_4}{2}`, String.raw`2P_1`, String.raw`P_4 / 2`] },
      'pp-gt-jet': { prompt: String.raw`\text{Net heat rate (kJ/kWh):}\quad NHR = \frac{3600}{\boxed{?}}`, answer: String.raw`e_{tc}`, distractors: [String.raw`BWR`, String.raw`Q_h`, String.raw`r_p`] },
      'pp-cc-topping': { prompt: String.raw`Q_{\text{exh}} = m_g C_{pg}(\boxed{?})`, answer: String.raw`T_4 - T_0`, distractors: [String.raw`T_3 - T_2`, String.raw`T_2 - T_1`, String.raw`T_3 - T_4`] },
      'pp-cc-hrsg': { prompt: String.raw`\text{HRSG effectiveness:}\quad \epsilon = \frac{T_4 - T_5}{\boxed{?}}`, answer: String.raw`T_4 - T_{fw}`, distractors: [String.raw`T_3 - T_5`, String.raw`T_5 - T_{fw}`, String.raw`T_4 - T_0`] },
      'pp-cc-bottoming': { prompt: String.raw`e_{st} = \frac{W_{st}}{\boxed{?}}`, answer: String.raw`Q_{\text{HRSG}}`, distractors: [String.raw`Q_A`, String.raw`Q_f`, String.raw`W_{gt}`] },
      'pp-cc-overall': { prompt: String.raw`\text{Ideal combined cycle } (e_{\text{HRSG}}=1):\quad e_{cc} = e_{gt} + e_{st} - \boxed{?}`, answer: String.raw`e_{gt}e_{st}`, distractors: [String.raw`e_{gt}/e_{st}`, String.raw`W_p`, String.raw`1`] }
    },
    diagrams: {
      'pp-fc-air-flue': (p, h) => h.wrap(
        h.txt(300, 44, 'Combustion Mass Balance & Dry Air Composition', p.stroke, 14.5) +
        h.box(55, 108, 175, 76, 'Air (W_a)', { sub: '23% O₂ wt · 21% O₂ vol', border: p.sage, color: p.sage }) +
        h.box(55, 206, 175, 68, 'Fuel (W_f)', { sub: 'C, H, O, S, ash', border: p.accent, color: p.accent }) +
        h.arrow(238, 146, 290, 178, 's', 2.4) + h.arrow(238, 240, 290, 204, 'a', 2.4) +
        h.box(296, 142, 248, 96, 'Flue Gas (W_fg)', { sub: 'W_fg = W_a + W_f · N₂/O₂ = 3.76', border: p.stroke, fill: p.well }) +
        h.pill(300, 316, 'Orsat (dry): CO₂ + CO + O₂ + N₂ = 100%', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-fc-fuel-grav': (p, h) => {
        const sx = sg => 105 + (sg - 0.7) * 1050, sy = api => 325 - api * 3.1;
        return h.wrap(
          h.txt(300, 34, 'Inverse Relation: °API = 141.5 / SG₁₅.₆ − 131.5', p.stroke, 14.5) +
          h.axes(105, 325, 80, 520, 52, 355, 'SG (15.6 °C)', '°API') +
          h.curve(sg => [sg, 141.5 / sg - 131.5], 0.72, 1.0, 50, sx, sy, p.accent, 2.8) +
          h.pill(360, 104, 'Light oil: low SG → high °API', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 }) +
          h.pill(395, 274, 'Water: SG = 1.0 → 10 °API', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-fc-hhv-lhv': (p, h) => h.wrap(
        h.txt(300, 48, 'Higher vs. Lower Heating Value (HHV vs. LHV)', p.stroke, 15) +
        `<rect x="95" y="112" width="410" height="58" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.mono(300, 146, 'HHV (Q_h): Water condenses as liquid', p.accent, 13.5) +
        `<rect x="95" y="196" width="308" height="58" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(249, 230, 'LHV (Q_L)', p.sage, 14) +
        `<rect x="409" y="196" width="96" height="58" rx="8" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
        h.mono(457, 230, '9H₂(2442)', p.ochre, 11.5) +
        h.pill(300, 312, 'Latent heat of H₂O formed = 9 H₂ × 2442 kJ/kg', { fill: p.surface, border: p.stroke })
      ),
      'pp-fc-petro-hv': (p, h) => h.wrap(
        h.txt(300, 46, 'Petroleum Heating Value Estimators (kJ/kg)', p.stroke, 15) +
        h.box(55, 104, 490, 58, 'ASME:  Q_h = 41,130 + 139.6 (°API)', { border: p.accent, color: p.accent }) +
        h.box(55, 178, 490, 58, 'Bureau of Standards:  Q_h = 51,716 − 8,793.8 (SG)²', { border: p.sage, color: p.sage }) +
        h.box(55, 252, 490, 58, 'Sherman & Kropff:  Q_h = 42,450 − 93 (°Be + 10)', { border: p.ochre, color: p.ochre })
      ),
      'pp-fc-solid-af': (p, h) => h.wrap(
        h.txt(300, 52, 'Equivalence Ratio Φ = (A/F)_t / (A/F)_a', p.stroke, 15) +
        h.box(55, 128, 152, 92, 'Lean (Φ < 1)', { sub: 'Excess air e > 0', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(224, 128, 152, 92, 'Stoich. (Φ = 1)', { sub: 'Exact air (e = 0)', border: p.stroke, fill: p.well }) +
        h.box(393, 128, 152, 92, 'Rich (Φ > 1)', { sub: 'Air deficient', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 286, '(A/F)_a = (A/F)_t (1 + e)   ·   Approx (A/F)_t = Q_h / 3117', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-fc-hydrocarbon': (p, h) => h.wrap(
        h.txt(300, 46, 'Hydrocarbon Combustion Balance: C_n H_m', p.stroke, 15) +
        h.box(50, 118, 200, 88, 'Reactants', { sub: 'C_n H_m + a(1+e)(O₂+3.76N₂)', border: p.accent, color: p.accent }) +
        h.arrow(258, 162, 312, 162, 's', 2.8) +
        h.box(320, 118, 230, 88, 'Products', { sub: 'nCO₂ + (m/2)H₂O + N₂ + eaO₂', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 276, 'a = n + m/4  ·  Alkane 2n+2 · Alkene 2n · Alkyne 2n−2', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-dp-geom': (p, h) => h.wrap(
        h.txt(300, 40, 'Multi-Cylinder Engine Displacement V_D', p.stroke, 15) +
        `<rect x="115" y="102" width="110" height="190" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<rect x="115" y="252" width="110" height="40" fill="${p.ochreSoft}" stroke="${p.stroke}" stroke-width="2.2"/>` +
        h.mono(170, 185, 'Bore D', p.stroke, 13) + h.mono(170, 208, 'Stroke L', p.sage, 13) +
        h.box(275, 108, 260, 74, '4-Stroke: use N / 2', { sub: '1 power stroke per 2 rev', border: p.accent, color: p.accent }) +
        h.box(275, 204, 260, 74, '2-Stroke: use N', { sub: 'Double-acting: n_p = 2', border: p.sage, color: p.sage }) +
        h.pill(300, 340, 'v_piston = 2 L N   ·   V_D = (π/4)D² L N n_c n_p', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-dp-power': (p, h) => h.wrap(
        h.txt(300, 42, 'Indicator Card (P_mi) & Power Flow', p.stroke, 15) +
        `<rect x="65" y="105" width="205" height="145" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
        `<path d="M 95,215 Q 110,125 165,130 Q 225,145 245,215 Q 170,225 95,215 Z" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.mono(168, 182, 'Area A_c', p.accent, 13) + h.mono(168, 270, 'Length L_c → P_mi = A_c S_c / L_c', p.stroke, 11.5) +
        h.box(315, 105, 225, 58, 'Indicated: P_ind = P_mi V_D', { border: p.accent, color: p.accent }) +
        h.arrow(427, 168, 427, 198, 'k', 2) + h.mono(495, 186, '− FP', p.muted, 12) +
        h.box(315, 202, 225, 58, 'Brake: P_b = 2πTN', { border: p.sage, color: p.sage, fill: p.sageSoft })
      ),
      'pp-dp-eff': (p, h) => h.wrap(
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
      'pp-dp-sfc-hr': (p, h) => h.wrap(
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
      'pp-dp-altitude': (p, h) => {
        const sx = alt => 110 + (alt / 10) * 395, sy = pf => 325 - (pf - 0.5) * 440;
        return h.wrap(
          h.txt(300, 34, 'ICAO Altitude Power Derating (Sea Level to 10,000 ft)', p.stroke, 14) +
          h.axes(110, 325, 80, 520, 54, 355, 'Altitude h (×1000 ft)', 'P_h / P_s') +
          h.curve(a => [a, ((29.92 - a) / 29.92) * Math.sqrt((520 - 3.6 * a) / 520)], 0, 10, 40, sx, sy, p.accent, 3) +
          h.pill(360, 118, '5,000 ft → ~81.8% of sea-level power', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-gt-ideal': (p, h) => h.wrap(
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
      'pp-gt-actual': (p, h) => {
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
      'pp-gt-regen': (p, h) => h.wrap(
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
      'pp-gt-multi': (p, h) => h.wrap(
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
      'pp-gt-jet': (p, h) => h.wrap(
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
      'pp-cc-topping': (p, h) => h.wrap(
        h.txt(300, 42, 'Combined Cycle on T-s (Brayton Topping + Rankine Bottoming)', p.stroke, 13.5) +
        h.axes(115, 330, 80, 520, 54, 355, 's', 'T') +
        `<polygon points="180,220 180,158 395,78 395,165" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
        `<polygon points="150,315 150,268 305,268 345,235 345,315" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.arrow(395, 175, 348, 226, 'a', 2.4) +
        h.mono(288, 152, 'Brayton (~2/3 W)', p.accent, 12.5) +
        h.mono(248, 298, 'Rankine (~1/3 W)', p.sage, 12.5) +
        h.mono(408, 212, 'HRSG', p.accent, 12.5, 'start')
      ),
      'pp-cc-hrsg': (p, h) => h.wrap(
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
      'pp-cc-bottoming': (p, h) => h.wrap(
        h.txt(300, 44, 'Bottoming Steam Cycle (Powered by HRSG)', p.stroke, 15) +
        h.box(55, 128, 145, 84, 'HRSG', { sub: 'Q_HRSG in', border: p.accent, color: p.accent }) +
        h.arrow(205, 170, 248, 170, 's', 2.6) +
        h.box(254, 128, 140, 84, 'Steam Turb.', { sub: 'W_t · e_t', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(398, 170, 442, 170, 'k', 2.4) +
        h.box(448, 128, 110, 84, 'Cond + Pump', { sub: '−W_p' }) +
        h.pill(300, 282, 'W_st = m_s(h_s − h_b)e_t − W_p   ·   e_st = W_st / Q_HRSG', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-cc-overall': (p, h) => h.wrap(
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
})();