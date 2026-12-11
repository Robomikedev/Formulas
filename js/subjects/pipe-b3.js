// Power & Industrial Plant Engineering (PIPE) — Batch 3 (Pages 12–15)
// Steam Power Plant, Geothermal Power Plant & Nuclear Power Plant
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    formulas: [
      // ==================== STEAM POWER PLANT (Pages 12–13) ====================
      {
        id: 'pp-st-rankine',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Simple Rankine Cycle',
        latex: String.raw`Q_A = m(h_1 - h_4),\qquad W_t = m(h_1 - h_2),\qquad Q_R = m(h_2 - h_3),\qquad W_p \approx m v_{f3}(P_4 - P_3)`,
        fallbackHtml: 'Q<sub>A</sub> = m(h<sub>1</sub>&minus;h<sub>4</sub>), W<sub>t</sub> = m(h<sub>1</sub>&minus;h<sub>2</sub>), Q<sub>R</sub> = m(h<sub>2</sub>&minus;h<sub>3</sub>), W<sub>p</sub> &approx; mv<sub>f3</sub>(P<sub>4</sub>&minus;P<sub>3</sub>)',
        legend: [
          ['States 1&ndash;4', '1 turbine in, 2 turbine out, 3 condenser out, 4 pump out'],
          ['W<sub>p</sub> (exact)', 'm(h<sub>4</sub> &minus; h<sub>3</sub>); incompressible approx. mv<sub>f3</sub>(P<sub>4</sub> &minus; P<sub>3</sub>) with P in kPa']
        ]
      },
      {
        id: 'pp-st-reheat',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Reheat Rankine Cycle',
        latex: String.raw`Q_A = m(h_1 - h_6) + m(h_3 - h_2),\qquad W_t = m(h_1 - h_2) + m(h_3 - h_4),\qquad Q_R = m(h_4 - h_5)`,
        fallbackHtml: 'Q<sub>A</sub> = m(h<sub>1</sub>&minus;h<sub>6</sub>) + m(h<sub>3</sub>&minus;h<sub>2</sub>), W<sub>t</sub> = m(h<sub>1</sub>&minus;h<sub>2</sub>) + m(h<sub>3</sub>&minus;h<sub>4</sub>)',
        legend: [
          ['States 1&ndash;6', '1 HP in, 2 HP out, 3 reheated LP in, 4 LP out, 5 cond. out, 6 pump out'],
          ['W<sub>p</sub>', 'm(h<sub>6</sub> &minus; h<sub>5</sub>) &approx; mv<sub>f5</sub>(P<sub>6</sub> &minus; P<sub>5</sub>)']
        ]
      },
      {
        id: 'pp-st-regen',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Regenerative Rankine Cycle (Open Heater)',
        latex: String.raw`m_1 = \frac{m(h_6 - h_5)}{h_2 - h_5},\qquad W_t = m(h_1 - h_2) + (m - m_1)(h_2 - h_3),\qquad Q_A = m(h_1 - h_7)`,
        fallbackHtml: 'm<sub>1</sub> = m(h<sub>6</sub>&minus;h<sub>5</sub>)/(h<sub>2</sub>&minus;h<sub>5</sub>), W<sub>t</sub> = m(h<sub>1</sub>&minus;h<sub>2</sub>) + (m&minus;m<sub>1</sub>)(h<sub>2</sub>&minus;h<sub>3</sub>)',
        legend: [
          ['States 1&ndash;7', '1 turb. in, 2 bleed, 3 cond. in, 4 cond. out, 5 pump 1 out, 6 OFWH out, 7 pump 2 out'],
          ['Q<sub>R</sub>, W<sub>p</sub>', 'Q<sub>R</sub> = (m&minus;m<sub>1</sub>)(h<sub>3</sub>&minus;h<sub>4</sub>); W<sub>p</sub>/m &approx; v<sub>f4</sub>(P<sub>5</sub>&minus;P<sub>4</sub>) + v<sub>f6</sub>(P<sub>7</sub>&minus;P<sub>6</sub>)']
        ]
      },
      {
        id: 'pp-st-reheat-regen',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Reheat-Regenerative Steam Cycle',
        latex: String.raw`m_1 = \frac{m(h_8 - h_7)}{h_2 - h_7},\qquad Q_A = m(h_1 - h_9) + (m - m_1)(h_4 - h_3),\qquad W_t = m(h_1 - h_2) + (m - m_1)(h_2 - h_3 + h_4 - h_5)`,
        fallbackHtml: 'm<sub>1</sub> = m(h<sub>8</sub>&minus;h<sub>7</sub>)/(h<sub>2</sub>&minus;h<sub>7</sub>), Q<sub>A</sub> = m(h<sub>1</sub>&minus;h<sub>9</sub>) + (m&minus;m<sub>1</sub>)(h<sub>4</sub>&minus;h<sub>3</sub>)',
        legend: [
          ['States 1&ndash;9', '1 in, 2 bleed, 3 reheat in, 4 reheat out, 5 cond. in, 6 cond. out, 7 P1 out, 8 OFWH out, 9 P2 out'],
          ['Q<sub>R</sub>, W<sub>p</sub>', 'Q<sub>R</sub> = (m&minus;m<sub>1</sub>)(h<sub>5</sub>&minus;h<sub>6</sub>); W<sub>p</sub>/m &approx; v<sub>f6</sub>(P<sub>7</sub>&minus;P<sub>6</sub>) + v<sub>f8</sub>(P<sub>9</sub>&minus;P<sub>8</sub>)']
        ]
      },
      {
        id: 'pp-st-turbine',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Steam Cycle Performance, Steam Rate & Turbine Eff.',
        latex: String.raw`e = \frac{W_{\text{net}}}{Q_A},\qquad SR = \frac{3600}{W_{\text{net}}},\qquad e_{rt} = \frac{h_1 - h_2}{h_1 - h_{f2}},\qquad e_{tc} = \frac{(h_1 - h_2)e_t e_g}{h_1 - h_{f2}}`,
        fallbackHtml: 'e = W<sub>net</sub>/Q<sub>A</sub>, SR = 3600/W<sub>net</sub>, e<sub>rt</sub> = (h<sub>1</sub>&minus;h<sub>2</sub>)/(h<sub>1</sub>&minus;h<sub>f2</sub>)',
        legend: [
          ['Actual work', 'W<sub>ta</sub> = e<sub>t</sub>W<sub>t</sub> = m<sub>s</sub>(h<sub>1</sub>&minus;h<sub>2a</sub>) = W<sub>t</sub>e<sub>st</sub>; W<sub>pa</sub> = W<sub>p</sub>/e<sub>p</sub>'],
          ['e<sub>tb</sub>, e<sub>eb</sub>, e<sub>eo</sub>', 'e<sub>tb</sub> = (h<sub>1</sub>&minus;h<sub>2</sub>)e<sub>t</sub>/(h<sub>1</sub>&minus;h<sub>f2</sub>); e<sub>eb</sub> = P<sub>b</sub>/[m<sub>s</sub>(h<sub>1</sub>&minus;h<sub>2</sub>)]; e<sub>eo</sub> = P<sub>gen</sub>/[m<sub>s</sub>(h<sub>1</sub>&minus;h<sub>2</sub>)]']
        ]
      },
      {
        id: 'pp-st-engine',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Reciprocating Steam Engine & Willan\'s Line',
        latex: String.raw`V_D = \frac{\pi}{4}LN(2D^2 - d^2),\qquad P_{\text{ind}} = P_{mi}V_D,\qquad m_s = (m_{sFL} - m_{sNL})(\%\text{load}) + m_{sNL}`,
        fallbackHtml: 'V<sub>D</sub> = (&pi;/4)LN(2D&sup2;&minus;d&sup2;), m<sub>s</sub> = (m<sub>sFL</sub>&minus;m<sub>sNL</sub>)(%load) + m<sub>sNL</sub>',
        legend: [
          ['No rod / P<sub>bp</sub>', 'V<sub>D</sub> = 2(&pi;/4)D&sup2;LN (double-acting); P<sub>bp</sub> = P<sub>mb</sub>V<sub>D</sub> = 2&pi;TN; FP = P<sub>ind</sub> &minus; P<sub>bp</sub>'],
          ['Thermal / SR', 'e<sub>ti</sub> = P<sub>ind</sub>/[m<sub>s</sub>(h<sub>1</sub>&minus;h<sub>f2</sub>)], e<sub>tb</sub> = P<sub>bp</sub>/[m<sub>s</sub>(h<sub>1</sub>&minus;h<sub>f2</sub>)]; SR = m<sub>s</sub>/L (kg/kWh)']
        ]
      },
      {
        id: 'pp-st-condenser',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Steam Condenser, Vacuum Eff. & Feedwater Heaters',
        latex: String.raw`m_w C_{pw}(t_2 - t_1) = m_s(h_2 - h_{f2})(HEF),\qquad e_v = \frac{P_{\text{atm}} - P_{\text{total}}}{P_{\text{atm}} - P_{\text{sat}}},\qquad y = \frac{h_C - h_B}{h_A - h_B}`,
        fallbackHtml: 'm<sub>w</sub>C<sub>pw</sub>(t<sub>2</sub>&minus;t<sub>1</sub>) = m<sub>s</sub>(h<sub>2</sub>&minus;h<sub>f2</sub>)(HEF), e<sub>v</sub> = (P<sub>atm</sub>&minus;P<sub>total</sub>)/(P<sub>atm</sub>&minus;P<sub>sat</sub>)',
        legend: [
          ['HWD, TTD', 'hot-well depression HWD = T<sub>sat,P</sub> &minus; T<sub>cond</sub>; closed heater TTD = T<sub>steam,sat</sub> &minus; T<sub>fw,out</sub>'],
          ['Pump / Bleed y', 'W<sub>in</sub> = m(h<sub>2</sub>&minus;h<sub>1</sub>)/e<sub>p</sub>; open heater bleed y = (h<sub>C</sub>&minus;h<sub>B</sub>)/(h<sub>A</sub>&minus;h<sub>B</sub>)']
        ]
      },
      {
        id: 'pp-st-boiler-hp',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Boiler Horsepower, Factor of Evaporation & Rating',
        latex: String.raw`DBH = \frac{m_s(h_s - h_f)}{35,322},\qquad FE = \frac{h_s - h_f}{2257},\qquad PR = \frac{DBH}{RBH}\times 100\%,\qquad ESE = \frac{m_s}{m_f}\cdot FE`,
        fallbackHtml: 'DBH = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>f</sub>)/35,322, FE = (h<sub>s</sub>&minus;h<sub>f</sub>)/2257, PR = (DBH/RBH)&times;100%',
        legend: [
          ['1 Bo.hp', '35,322 kJ/h = 15.65 kg/h from &amp; at 100 &deg;C (h<sub>fg</sub> = 2257 kJ/kg); AEU = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>f</sub>)'],
          ['RBH &amp; HS', 'fire-tube RBH = HS/1.1, water-tube RBH = HS/0.91; fire-tube HS = &frac12;A<sub>1</sub> + A<sub>2</sub> + &frac23;A<sub>3</sub> &minus; A<sub>4</sub>'],
          ['EE, ASE', 'equivalent evaporation EE = m<sub>s</sub>&middot;FE; actual specific evaporation ASE = m<sub>s</sub>/m<sub>f</sub>']
        ]
      },
      {
        id: 'pp-st-boiler-eff',
        subject: 'power-plant',
        topics: ['pp-steam'],
        category: '2d',
        measure: 'other',
        title: 'Boiler Efficiencies, Circulation Ratio & Blowdown',
        latex: String.raw`e_b = \frac{m_s(h_s - h_f)}{m_f Q_h},\qquad e_g = 1 - \frac{m_c Q_c}{m_f Q_h},\qquad CR = \frac{m_w}{m_s} = \frac{1}{x},\qquad m_{fw} = m_s + m_{bd}`,
        fallbackHtml: 'e<sub>b</sub> = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>f</sub>)/(m<sub>f</sub>Q<sub>h</sub>), CR = m<sub>w</sub>/m<sub>s</sub> = 1/x, m<sub>fw</sub> = m<sub>s</sub> + m<sub>bd</sub>',
        legend: [
          ['e<sub>bnet</sub>, e<sub>bf</sub>', 'e<sub>bnet</sub> = [m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>f</sub>)&minus;Q<sub>aux</sub>]/(m<sub>f</sub>Q<sub>h</sub>); e<sub>bf</sub> = m<sub>s</sub>(h<sub>s</sub>&minus;h<sub>f</sub>)/(m<sub>f</sub>Q<sub>h</sub>&minus;m<sub>ash</sub>Q<sub>ash</sub>)'],
          ['TDS blowdown', 'm<sub>fw</sub>(ppm)<sub>fw</sub> = m<sub>bd</sub>(ppm)<sub>drum</sub> + (1&minus;x)m<sub>s</sub>(ppm)<sub>carry</sub>']
        ]
      },

      // ==================== GEOTHERMAL POWER PLANT (Page 14) ====================
      {
        id: 'pp-geo-flash',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Single-Flash Geothermal Throttling & Expansion',
        latex: String.raw`h_1 = h_2,\qquad x_2 = \frac{h_2 - h_{f2}}{h_{fg2}},\qquad m_s = x_2 m_g,\qquad x_4 = \frac{s_3 - s_{f4}}{s_{fg4}}`,
        fallbackHtml: 'h<sub>1</sub> = h<sub>2</sub>, x<sub>2</sub> = (h<sub>2</sub>&minus;h<sub>f2</sub>)/h<sub>fg2</sub>, m<sub>s</sub> = x<sub>2</sub>m<sub>g</sub>, x<sub>4</sub> = (s<sub>3</sub>&minus;s<sub>f4</sub>)/s<sub>fg4</sub>',
        legend: [
          ['States 1&ndash;6', '1 well, 2 after flash (h=c), 3 sat. steam to turbine, 4 turb. exit (s<sub>3</sub>=s<sub>4</sub>), 5 cond. out, 6 reinjection'],
          ['m<sub>s</sub>, m<sub>g</sub>', 'separated steam flow to turbine and total geofluid well flow']
        ]
      },
      {
        id: 'pp-geo-power',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Geothermal Output, Condenser, Efficiency & Wells',
        latex: String.raw`W_{\text{gen}} = m_s(h_3 - h_4)e_t e_{\text{gen}},\qquad Q_R = m_s(h_4 - h_5) = m_w C_{pw}(t_2 - t_1),\qquad e_o = \frac{W_{\text{gen}}}{m_g h_1},\qquad n = \frac{m_g}{m_d}`,
        fallbackHtml: 'W<sub>gen</sub> = m<sub>s</sub>(h<sub>3</sub>&minus;h<sub>4</sub>)e<sub>t</sub>e<sub>gen</sub>, e<sub>o</sub> = W<sub>gen</sub>/(m<sub>g</sub>h<sub>1</sub>), n = m<sub>g</sub>/m<sub>d</sub>',
        legend: [
          ['W<sub>t</sub>', 'turbine power m<sub>s</sub>(h<sub>3</sub> &minus; h<sub>4</sub>)e<sub>t</sub> (e<sub>t</sub> = 1 if ideal)'],
          ['n = m<sub>g</sub>/m<sub>d</sub>', 'number of production wells needed for discharge m<sub>d</sub> per well']
        ]
      },
      {
        id: 'pp-geo-types',
        subject: 'power-plant',
        topics: ['pp-geothermal'],
        category: '2d',
        measure: 'other',
        title: 'Double-Flash, Dry-Steam & Binary Geothermal Plants',
        latex: String.raw`m_{s1} = x_2 m_g,\qquad m_{s2} = x_{2'}(m_g - m_{s1}),\qquad m_g(h_{\text{in}} - h_{\text{out}}) = m_{wf}(h_{wf,\text{out}} - h_{wf,\text{in}})`,
        fallbackHtml: 'm<sub>s1</sub> = x<sub>2</sub>m<sub>g</sub>, m<sub>s2</sub> = x<sub>2\'</sub>(m<sub>g</sub>&minus;m<sub>s1</sub>), binary: m<sub>g</sub>&Delta;h<sub>brine</sub> = m<sub>wf</sub>&Delta;h<sub>wf</sub>',
        legend: [
          ['Dry-steam', 'superheated steam goes straight to turbine: W<sub>t</sub> = m<sub>s</sub>(h<sub>in</sub> &minus; h<sub>out</sub>)e<sub>t</sub>'],
          ['Double-flash', 'second flash acts on separated brine (m<sub>g</sub> &minus; m<sub>s1</sub>) to feed LP turbine'],
          ['Binary plant', 'closed-loop heat exchanger transfers brine heat to organic working fluid m<sub>wf</sub>']
        ]
      },

      // ==================== NUCLEAR POWER PLANT (Page 15) ====================
      {
        id: 'pp-nuc-defect',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Mass-Energy Equivalence & Nuclear Mass Defect',
        latex: String.raw`E = mc^2,\qquad \Delta E = \Delta m\,c^2,\qquad \Delta m = Z m_H + (A - Z)m_n - M`,
        fallbackHtml: 'E = mc&sup2;, &Delta;E = &Delta;m c&sup2;, &Delta;m = Zm<sub>H</sub> + (A&minus;Z)m<sub>n</sub> &minus; M',
        legend: [
          ['c', 'speed of light 3 &times; 10<sup>8</sup> m/s (1 amu &approx; 1.6605 &times; 10<sup>&minus;27</sup> kg &approx; 931.5 MeV)'],
          ['Z, A, M', 'protons (atomic no.), nucleons (mass no.), and actual atomic mass M in amu'],
          ['m<sub>H</sub>, m<sub>n</sub>', 'H-1 atom mass 1.0078 amu; neutron mass 1.008665 amu']
        ]
      },
      {
        id: 'pp-nuc-particle',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Relativistic KE, Neutron Energy & Photon Energy',
        latex: String.raw`KE = mc^2(\gamma - 1),\qquad \gamma = \frac{1}{\sqrt{1 - (v/c)^2}},\qquad E_n = \frac{1}{2}m_n v^2,\qquad E_p = \frac{hc}{\lambda} = hf`,
        fallbackHtml: 'KE = mc&sup2;(&gamma;&minus;1), &gamma; = 1/&radic;(1&minus;(v/c)&sup2;), E<sub>n</sub> = &frac12;m<sub>n</sub>v&sup2;, E<sub>p</sub> = hc/&lambda; = hf',
        legend: [
          ['&gamma; (Lorentz)', 'use relativistic KE when v is close to c; classical E<sub>n</sub> = &frac12;m<sub>n</sub>v&sup2; for slow neutrons'],
          ['h', 'Planck\'s constant 6.625 &times; 10<sup>&minus;34</sup> J&middot;s; f frequency, &lambda; wavelength']
        ]
      },
      {
        id: 'pp-nuc-u235',
        subject: 'power-plant',
        topics: ['pp-nuclear'],
        category: '2d',
        measure: 'other',
        title: 'Energy Released from U-235 Fission (PWR & BWR)',
        latex: String.raw`n_a = 1\text{ g}\!\left(\frac{N_A}{\text{Atomic weight}}\right),\qquad E_r = \frac{n_a}{2.68 \times 10^{15}\text{ atoms/W}\cdot\text{day}}`,
        fallbackHtml: 'n<sub>a</sub> = 1 g (N<sub>A</sub> / Atomic wt), E<sub>r</sub> = n<sub>a</sub> / (2.68&times;10<sup>15</sup> fissions/W-day)',
        legend: [
          ['N<sub>A</sub>', 'Avogadro\'s number 6.02 &times; 10<sup>23</sup> mol<sup>&minus;1</sup>; U-235 atomic wt = 235 g/mol'],
          ['E<sub>r</sub>', 'energy released per gram U-235 in watt-days (~0.956 MW-day/g &approx; 1 MW-day/g)'],
          ['PWR vs. BWR', 'PWR heats a separate secondary steam loop; BWR sends reactor steam directly to turbine']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-st-rankine': { Q_A: 'c1', W_t: 'c2', W_p: 'c4' },
      'pp-st-reheat': { Q_A: 'c1', W_t: 'c2' },
      'pp-st-regen': { m_1: 'c1', W_t: 'c2', Q_A: 'c4' },
      'pp-st-reheat-regen': { m_1: 'c1', Q_A: 'c2', W_t: 'c4' },
      'pp-st-turbine': { e: 'c1', SR: 'c2', e_tc: 'c4' },
      'pp-st-engine': { V_D: 'c1', m_s: 'c2' },
      'pp-st-condenser': { e_v: 'c1', y: 'c2' },
      'pp-st-boiler-hp': { DBH: 'c1', FE: 'c2', PR: 'c4' },
      'pp-st-boiler-eff': { e_b: 'c1', CR: 'c2', m_bd: 'c4' },
      'pp-geo-flash': { x_2: 'c1', m_s: 'c2', x_4: 'c4' },
      'pp-geo-power': { W_gen: 'c1', e_o: 'c2', n: 'c4' },
      'pp-geo-types': { m_s1: 'c1', m_s2: 'c2', m_wf: 'c4' },
      'pp-nuc-defect': { E: 'c1', m: 'c2', c: 'c4' },
      'pp-nuc-particle': { KE: 'c1', E_p: 'c2', h: 'c4' },
      'pp-nuc-u235': { n_a: 'c1', E_r: 'c2' }
    },
    breakdowns: {
      'pp-st-rankine': {
        latex: String.raw`W_{\text{net}} = W_t - W_p = m(h_1 - h_2) - m(h_4 - h_3),\qquad e = \frac{W_{\text{net}}}{m(h_1 - h_4)}`,
        fallback: 'Simple Rankine: Boiler QA (4->1), Turbine Wt (1->2), Condenser QR (2->3), Pump Wp (3->4)'
      },
      'pp-st-reheat': {
        latex: String.raw`\text{Reheating } (2 \to 3) \text{ boosts LP exhaust quality } x_4 \text{ and total work } W_t`,
        fallback: 'Returning HP exhaust to boiler dries LP steam and adds second expansion stage'
      },
      'pp-st-regen': {
        latex: String.raw`\text{OFWH energy balance:}\quad m_1 h_2 + (m - m_1)h_5 = m h_6 \implies m_1 = m\frac{h_6 - h_5}{h_2 - h_5}`,
        fallback: 'Bled steam m1 mixes with condensate (m - m1) to preheat feedwater before boiler'
      },
      'pp-st-reheat-regen': {
        latex: String.raw`\text{Only } (m - m_1) \text{ continues through reheater } (3\to 4) \text{ and LP turbine } (4\to 5)`,
        fallback: 'Subtract extracted bleed m1 from flow entering reheater, LP turbine, and condenser'
      },
      'pp-st-turbine': {
        latex: String.raw`SR = \frac{3600\text{ kJ/kWh}}{W_{\text{net}}\text{ (kJ/kg)}} = \text{kg steam / kWh}`,
        fallback: 'Steam rate equals 3600 divided by net work per kg of steam'
      },
      'pp-st-engine': {
        latex: String.raw`\text{Willan's line: straight-line steam consumption } m_s \text{ from no-load } m_{sNL} \text{ to full-load } m_{sFL}`,
        fallback: 'Linear interpolation between no-load and full-load steam flow vs. % load'
      },
      'pp-st-condenser': {
        latex: String.raw`e_v = \frac{\text{actual vacuum } (P_{\text{atm}} - P_{\text{total}})}{\text{ideal vacuum } (P_{\text{atm}} - P_{\text{sat}})},\qquad TTD = T_{\text{steam,sat}} - T_{fw,\text{out}}`,
        fallback: 'Vacuum efficiency compares actual condenser vacuum against pure-steam saturation vacuum'
      },
      'pp-st-boiler-hp': {
        latex: String.raw`DBH = \frac{m_s(h_s - h_f)}{15.65(2257)} = \frac{EE}{15.65},\qquad FE = \frac{h_s - h_f}{2257}`,
        fallback: 'Factor of evaporation scales actual enthalpy rise against 2257 kJ/kg (at 100 °C, 1 atm)'
      },
      'pp-st-boiler-eff': {
        latex: String.raw`CR = \frac{\text{water circulating in risers } m_w}{\text{steam leaving drum } m_s} = \frac{1}{x}`,
        fallback: 'Circulation ratio is the reciprocal of steam quality x leaving riser tubes'
      },
      'pp-geo-flash': {
        latex: String.raw`\text{Well fluid } 1 \xrightarrow{\text{flash } h_1=h_2} \text{wet mix } 2 \xrightarrow{\text{separator}} \text{steam } m_s = x_2 m_g`,
        fallback: 'Isenthalpic throttling flashes hot pressurized brine; only vapor fraction x2 drives turbine'
      },
      'pp-geo-power': {
        latex: String.raw`W_{\text{gen}} = \underbrace{x_2 m_g}_{m_s}(h_3 - h_4)e_t e_{\text{gen}},\qquad e_o = \frac{W_{\text{gen}}}{m_g h_1}`,
        fallback: 'Overall geothermal efficiency divides generator kW by total wellhead thermal input mg·h1'
      },
      'pp-geo-types': {
        latex: String.raw`\text{Double-flash recovers extra steam } m_{s2} = x_{2'}(m_g - m_{s1}) \text{ from separated brine}`,
        fallback: 'Second lower-pressure flash extracts more power from separator liquid before reinjection'
      },
      'pp-nuc-defect': {
        latex: String.raw`\Delta m = \underbrace{Z m_H + (A - Z)m_n}_{\text{separated nucleons}} - \underbrace{M}_{\text{bound atom}} > 0`,
        fallback: 'Missing mass Δm converted into nuclear binding energy ΔE = Δm·c²'
      },
      'pp-nuc-particle': {
        latex: String.raw`\gamma = (1 - v^2/c^2)^{-1/2} \ge 1 \implies KE_{\text{rel}} = (\gamma - 1)mc^2`,
        fallback: 'Relativistic kinetic energy grows sharply as particle speed v approaches c'
      },
      'pp-nuc-u235': {
        latex: String.raw`E_r = \frac{6.02\times 10^{23} / 235}{2.68\times 10^{15}} \approx 9.56\times 10^5\text{ W}\cdot\text{day/g} \approx 0.956\text{ MW}\cdot\text{day/g}`,
        fallback: 'Complete fission of 1 gram of U-235 releases roughly 0.956 MW-day of thermal energy'
      }
    },
    notes: {
      'pp-st-rankine': {
        intuition: 'Simple Rankine is the baseline steam cycle: pump liquid to boiler pressure (3->4), boil/superheat (4->1), expand in turbine (1->2), and condense back to saturated liquid (2->3).',
        trap: 'When using Wp = m·vf3(P4 − P3), keep pressures in kPa and vf3 in m³/kg so the product comes out directly in kJ/kg (or kW with m in kg/s).'
      },
      'pp-st-reheat': {
        intuition: 'Reheating expands steam partially in an HP turbine, sends it back to the boiler to reheat, then expands through an LP turbine—preventing wet-steam blade erosion.',
        trap: 'Do not forget to add the reheater heat m(h3 − h2) into total heat supplied QA.'
      },
      'pp-st-regen': {
        intuition: 'Bleeding a fraction m1 of steam from the turbine into an open feedwater heater (OFWH) raises boiler inlet temperature and increases cycle thermal efficiency.',
        trap: 'Only the remaining (m − m1) passes through the LP section of the turbine, the condenser, and Pump 1—while full flow m passes through Pump 2 and the boiler.'
      },
      'pp-st-reheat-regen': {
        intuition: 'Combines both reheat (higher LP quality) and open-heater regeneration (higher average heat-addition temperature) for high-efficiency utility steam plants.',
        trap: 'Verify whether extraction occurs before or after the reheater—here bleed m1 leaves at state 2 before reheat (3->4), so reheater flow is (m − m1).'
      },
      'pp-st-turbine': {
        intuition: 'Steam rate SR (kg/kWh) tells how much steam is needed to generate 1 kWh; ideal Rankine efficiency e_rt neglects pump work by using (h1 − hf2) in the denominator.',
        trap: 'In e_rt and e_tb, denominator is (h1 − hf2) using saturated liquid enthalpy at exhaust pressure, NOT (h1 − h2).'
      },
      'pp-st-engine': {
        intuition: 'Willan\'s line shows that total steam flow m_s of a throttle-governed steam engine rises linearly with load from a positive no-load intercept m_sNL.',
        trap: 'A double-acting steam cylinder has two working faces per revolution; subtract piston rod area (π/4)d² on the crank end when rod diameter d is given.'
      },
      'pp-st-condenser': {
        intuition: 'Surface condensers keep cooling water separate from condensate. Air leaks raise P_total above P_sat, lowering vacuum efficiency e_v below 100%.',
        trap: 'Hot-well depression (HWD) measures subcooling of condensate below condenser saturation temperature; closed heater TTD measures steam saturation minus outlet feedwater temp.'
      },
      'pp-st-boiler-hp': {
        intuition: 'One Boiler Horsepower (Bo.hp) equals evaporating 15.65 kg/h of water from and at 100 °C (35,322 kJ/h). Percent rating compares developed Bo.hp against rated Bo.hp.',
        trap: 'Ensure m_s is in kg/h (not kg/s) when dividing m_s(h_s − h_f) by 35,322 to get DBH; fire-tube RBH divides HS(m²) by 1.1, water-tube by 0.91.'
      },
      'pp-st-boiler-eff': {
        intuition: 'Boiler efficiency measures steam enthalpy absorbed divided by fuel heating input. Continuous blowdown removes dissolved solids (TDS) to prevent drum scaling.',
        trap: 'In TDS balance, steam carryover moisture is (1 − x)m_s; if steam is dry saturated (x = 1), carryover term drops to zero.'
      },
      'pp-geo-flash': {
        intuition: 'Pressurized hot geofluid flashes across a throttling valve at constant enthalpy (h1 = h2) into wet steam; the separator sends dry vapor (x2·mg) to the turbine and reinjects brine.',
        trap: 'State 3 entering the turbine is saturated vapor at separator pressure (h3 = hg2, s3 = sg2), NOT the wet mixture h2.'
      },
      'pp-geo-power': {
        intuition: 'Geothermal overall efficiency divides electrical output by total wellhead enthalpy flow mg·h1 (typically 10%–20% because only fraction x2 flashes to steam).',
        trap: 'Major Philippine geothermal references: Tiwi 330 MW, Mak-Ban 330 MW, Tongonan 112.5 MW, Palinpinon-Dauin 112.5 MW.'
      },
      'pp-geo-types': {
        intuition: 'Double-flash harvests 15%–25% more power by flashing separator brine a second time; binary plants use low-temperature brine in a closed organic loop with zero emissions.',
        trap: 'In double-flash, the second flash acts strictly on the remaining liquid (mg − ms1), NOT on total well flow mg.'
      },
      'pp-nuc-defect': {
        intuition: 'A bound nucleus weighs slightly less than the sum of its free protons and neutrons; that missing mass defect Δm equals the binding energy holding the nucleus together.',
        trap: 'Convert mass defect Δm from amu to kg (× 1.6605 × 10⁻²⁷ kg/amu) before multiplying by c² = 9 × 10¹⁶ m²/s² to get Joules.'
      },
      'pp-nuc-particle': {
        intuition: 'Use classical ½mv² for thermal/slow neutrons, relativistic mc²(γ − 1) whenever particle speed v is a noticeable fraction of c, and hf = hc/λ for gamma photons.',
        trap: 'Always check units: wavelength λ must be in meters when using c = 3 × 10⁸ m/s and h = 6.625 × 10⁻³⁴ J·s.'
      },
      'pp-nuc-u235': {
        intuition: 'Each gram of U-235 contains 2.56 × 10²¹ atoms; dividing by 2.68 × 10¹⁵ fissions per watt-day yields ~0.956 MW-day of heat. Steam-side calculations use standard Rankine formulas.',
        trap: 'PWR isolates radioactive primary water inside a steam generator; BWR boils water directly in the reactor vessel, making turbine steam mildly radioactive.'
      }
    },
    examples: {
      'pp-st-rankine': {
        prompt: 'Rankine cycle has h1 = 3200, h2 = 2300, h3 = 200, h4 = 208 kJ/kg. Find net work and thermal efficiency.',
        given: [['Wt', '900 kJ/kg'], ['Wp', '8 kJ/kg'], ['QA', '2992 kJ/kg']],
        steps: [String.raw`W_{\text{net}} = 900 - 8 = 892\text{ kJ/kg},\qquad e = \frac{892}{2992} = 29.81\%`],
        results: [{ label: 'W_net / e', text: '892 kJ/kg / 29.81%' }]
      },
      'pp-st-reheat': {
        prompt: 'Reheat cycle has h1 = 3400, h2 = 2900, h3 = 3450, h4 = 2450 kJ/kg. Find total turbine work per kg.',
        given: [['HP drop', '500 kJ/kg'], ['LP drop', '1000 kJ/kg']],
        steps: [String.raw`w_t = (3400 - 2900) + (3450 - 2450) = 1500\text{ kJ/kg}`],
        results: [{ label: 'Total w_t', text: '1500 kJ/kg' }]
      },
      'pp-st-regen': {
        prompt: 'Open feedwater heater receives bleed steam h2 = 2800 and condensate h5 = 200, exiting at h6 = 650 kJ/kg. Find bleed fraction m1/m.',
        given: [['h2', '2800'], ['h5', '200'], ['h6', '650']],
        steps: [String.raw`\frac{m_1}{m} = \frac{650 - 200}{2800 - 200} = \frac{450}{2600} = 0.1731 = 17.31\%`],
        results: [{ label: 'Bleed m1/m', text: '17.31%' }]
      },
      'pp-st-reheat-regen': {
        prompt: 'With 20% bleed (m1/m = 0.20), h1 − h2 = 400, h2 − h3 = 200, h4 − h5 = 900 kJ/kg. Find turbine work per kg.',
        given: [['m1/m', '0.20'], ['1 − m1/m', '0.80']],
        steps: [String.raw`w_t = 1(400) + 0.80(200 + 900) = 400 + 880 = 1280\text{ kJ/kg}`],
        results: [{ label: 'Turbine w_t', text: '1280 kJ/kg' }]
      },
      'pp-st-turbine': {
        prompt: 'Steam cycle develops W_net = 900 kJ/kg. Find its steam rate SR in kg/kWh.',
        given: [['W_net', '900 kJ/kg']],
        steps: [String.raw`SR = \frac{3600}{900} = 4.0\text{ kg/kWh}`],
        results: [{ label: 'Steam Rate SR', text: '4.0 kg/kWh' }]
      },
      'pp-st-engine': {
        prompt: 'Steam engine uses 200 kg/h at no load and 2200 kg/h at full load. Find steam flow at 60% load.',
        given: [['m_sNL', '200 kg/h'], ['m_sFL', '2200 kg/h'], ['%load', '0.60']],
        steps: [String.raw`m_s = (2200 - 200)(0.60) + 200 = 1400\text{ kg/h}`],
        results: [{ label: 'm_s at 60%', text: '1400 kg/h' }]
      },
      'pp-st-condenser': {
        prompt: 'Barometer is 101.3 kPa, condenser pressure is 12 kPa, and saturation pressure at exhaust temp is 9 kPa. Find vacuum eff.',
        given: [['P_atm', '101.3 kPa'], ['P_total', '12 kPa'], ['P_sat', '9 kPa']],
        steps: [String.raw`e_v = \frac{101.3 - 12}{101.3 - 9} = \frac{89.3}{92.3} = 96.75\%`],
        results: [{ label: 'Vacuum eff. e_v', text: '96.75%' }]
      },
      'pp-st-boiler-hp': {
        prompt: 'Boiler generates 5000 kg/h of steam with (hs − hf) = 2700 kJ/kg. Find FE and developed boiler hp (DBH).',
        given: [['m_s', '5000 kg/h'], ['hs − hf', '2700 kJ/kg']],
        steps: [String.raw`FE = \frac{2700}{2257} = 1.196,\qquad DBH = \frac{5000(2700)}{35,322} = 382.2\text{ Bo.hp}`],
        results: [{ label: 'FE / DBH', text: '1.196 / 382.2 Bo.hp' }]
      },
      'pp-st-boiler-eff': {
        prompt: 'Boiler makes 10 kg/s steam (Δh = 2600 kJ/kg) burning 0.75 kg/s fuel (Qh = 42,000 kJ/kg). Find boiler eff. e_b.',
        given: [['m_s Δh', '26,000 kW'], ['m_f Qh', '31,500 kW']],
        steps: [String.raw`e_b = \frac{26,000}{31,500} = 82.54\%`],
        results: [{ label: 'Boiler eff. e_b', text: '82.54%' }]
      },
      'pp-geo-flash': {
        prompt: 'Wellhead brine at h1 = 1000 kJ/kg flashes to separator pressure where hf2 = 600, hfg2 = 2000 kJ/kg (mg = 50 kg/s). Find x2 and ms.',
        given: [['h2 = h1', '1000 kJ/kg'], ['hf2', '600'], ['hfg2', '2000']],
        steps: [String.raw`x_2 = \frac{1000 - 600}{2000} = 0.20,\qquad m_s = 0.20(50) = 10\text{ kg/s}`],
        results: [{ label: 'x2 / ms', text: '20% / 10 kg/s' }]
      },
      'pp-geo-power': {
        prompt: 'Separated steam (10 kg/s) expands across Δh = 600 kJ/kg with et = 80%, egen = 95%. Find W_gen.',
        given: [['m_s', '10 kg/s'], ['h3 − h4', '600 kJ/kg'], ['et, egen', '0.80, 0.95']],
        steps: [String.raw`W_{\text{gen}} = 10(600)(0.80)(0.95) = 4,560\text{ kW} = 4.56\text{ MW}`],
        results: [{ label: 'W_gen', text: '4.56 MW' }]
      },
      'pp-geo-types': {
        prompt: 'Double-flash plant has mg = 50 kg/s, first flash ms1 = 10 kg/s, and second flash quality x2\' = 0.10. Find LP steam ms2.',
        given: [['mg − ms1', '40 kg/s'], ["x2'", '0.10']],
        steps: [String.raw`m_{s2} = 0.10(50 - 10) = 4.0\text{ kg/s}`],
        results: [{ label: 'LP steam ms2', text: '4.0 kg/s' }]
      },
      'pp-nuc-defect': {
        prompt: 'A nuclear reaction converts mass defect Δm = 0.001 kg into energy. Find ΔE in Joules.',
        given: [['Δm', '0.001 kg'], ['c', '3 × 10⁸ m/s']],
        steps: [String.raw`\Delta E = (0.001)(3 \times 10^8)^2 = 9.0 \times 10^{13}\text{ J}`],
        results: [{ label: 'Energy ΔE', text: '9.0 × 10¹³ J' }]
      },
      'pp-nuc-particle': {
        prompt: 'Find Lorentz factor γ for a particle moving at v = 0.6c.',
        given: [['v/c', '0.6']],
        steps: [String.raw`\gamma = \frac{1}{\sqrt{1 - 0.6^2}} = \frac{1}{\sqrt{0.64}} = 1.25`],
        results: [{ label: 'Lorentz γ', text: '1.25' }]
      },
      'pp-nuc-u235': {
        prompt: 'Compute atoms n_a and energy E_r released by complete fission of 1 g of U-235.',
        given: [['NA', '6.02 × 10²³'], ['AW', '235 g/mol']],
        steps: [
          String.raw`n_a = \frac{6.02 \times 10^{23}}{235} = 2.562 \times 10^{21}\text{ atoms}`,
          String.raw`E_r = \frac{2.562 \times 10^{21}}{2.68 \times 10^{15}} = 9.56 \times 10^5\text{ W}\cdot\text{day} = 0.956\text{ MW}\cdot\text{day}`
        ],
        results: [{ label: 'Energy E_r', text: '0.956 MW-day/g' }]
      }
    },
    drills: {
      'pp-st-rankine': { prompt: String.raw`\text{Incompressible pump work:}\quad W_p \approx m v_{f3}(\boxed{?})`, answer: String.raw`P_4 - P_3`, distractors: [String.raw`P_3 - P_4`, String.raw`T_4 - T_3`, String.raw`h_1 - h_2`] },
      'pp-st-reheat': { prompt: String.raw`\text{Reheat Rankine total heat:}\quad Q_A = m(h_1 - h_6) + \boxed{?}`, answer: String.raw`m(h_3 - h_2)`, distractors: [String.raw`m(h_4 - h_5)`, String.raw`m(h_1 - h_2)`, String.raw`m(h_6 - h_5)`] },
      'pp-st-regen': { prompt: String.raw`\text{Open heater bleed mass:}\quad m_1 = m\frac{h_6 - h_5}{\boxed{?}}`, answer: String.raw`h_2 - h_5`, distractors: [String.raw`h_1 - h_7`, String.raw`h_2 - h_6`, String.raw`h_3 - h_4`] },
      'pp-st-reheat-regen': { prompt: String.raw`\text{Reheat-regen condenser rejection:}\quad Q_R = (\boxed{?})(h_5 - h_6)`, answer: String.raw`m - m_1`, distractors: [String.raw`m`, String.raw`m_1`, String.raw`m + m_1`] },
      'pp-st-turbine': { prompt: String.raw`\text{Steam rate (kg/kWh):}\quad SR = \frac{\boxed{?}}{W_{\text{net}}}`, answer: String.raw`3600`, distractors: [String.raw`2257`, String.raw`35,322`, String.raw`1000`] },
      'pp-st-engine': { prompt: String.raw`\text{Double-acting cylinder with rod:}\quad V_D = \frac{\pi}{4}LN(\boxed{?})`, answer: String.raw`2D^2 - d^2`, distractors: [String.raw`2D^2 + d^2`, String.raw`D^2 - d^2`, String.raw`2(D - d)^2`] },
      'pp-st-condenser': { prompt: String.raw`\text{Condenser vacuum efficiency:}\quad e_v = \frac{P_{\text{atm}} - P_{\text{total}}}{\boxed{?}}`, answer: String.raw`P_{\text{atm}} - P_{\text{sat}}`, distractors: [String.raw`P_{\text{atm}}`, String.raw`P_{\text{total}} - P_{\text{sat}}`, String.raw`P_{\text{sat}}`] },
      'pp-st-boiler-hp': { prompt: String.raw`\text{Factor of evaporation:}\quad FE = \frac{h_s - h_f}{\boxed{?}}`, answer: String.raw`2257`, distractors: [String.raw`35,322`, String.raw`3600`, String.raw`4.187`] },
      'pp-st-boiler-eff': { prompt: String.raw`\text{Boiler circulation ratio:}\quad CR = \frac{m_w}{m_s} = \boxed{?}`, answer: String.raw`\frac{1}{x}`, distractors: [String.raw`x`, String.raw`1 - x`, String.raw`x^2`] },
      'pp-geo-flash': { prompt: String.raw`\text{Geothermal flash valve process:}\quad h_1 = \boxed{?}`, answer: String.raw`h_2`, distractors: [String.raw`h_3`, String.raw`h_{f2}`, String.raw`0`] },
      'pp-geo-power': { prompt: String.raw`\text{Overall geothermal efficiency:}\quad e_o = \frac{W_{\text{gen}}}{\boxed{?}}`, answer: String.raw`m_g h_1`, distractors: [String.raw`m_s h_3`, String.raw`m_s(h_3 - h_4)`, String.raw`Q_R`] },
      'pp-geo-types': { prompt: String.raw`\text{Double-flash LP steam:}\quad m_{s2} = x_{2'}(\boxed{?})`, answer: String.raw`m_g - m_{s1}`, distractors: [String.raw`m_g`, String.raw`m_{s1}`, String.raw`m_g + m_{s1}`] },
      'pp-nuc-defect': { prompt: String.raw`\text{Nuclear mass defect:}\quad \Delta m = Z m_H + (\boxed{?})m_n - M`, answer: String.raw`A - Z`, distractors: [String.raw`A + Z`, String.raw`Z - A`, String.raw`A`] },
      'pp-nuc-particle': { prompt: String.raw`\text{Photon energy:}\quad E_p = \frac{hc}{\boxed{?}} = hf`, answer: String.raw`\lambda`, distractors: [String.raw`f`, String.raw`v`, String.raw`\gamma`] },
      'pp-nuc-u235': { prompt: String.raw`\text{Fissions per W}\cdot\text{day of U-235:}\quad E_r = \frac{n_a}{\boxed{?}}`, answer: String.raw`2.68 \times 10^{15}`, distractors: [String.raw`6.02 \times 10^{23}`, String.raw`3 \times 10^8`, String.raw`6.625 \times 10^{-34}`] }
    },
    diagrams: {
      'pp-st-rankine': (p, h) => {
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
      'pp-st-reheat': (p, h) => {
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
      'pp-st-regen': (p, h) => h.wrap(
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
      'pp-st-reheat-regen': (p, h) => h.wrap(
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
      'pp-st-turbine': (p, h) => h.wrap(
        h.txt(300, 46, 'Steam Turbine Work & Efficiency Chain', p.stroke, 15) +
        h.box(55, 122, 155, 84, 'Ideal Drop', { sub: 'm_s(h₁ − h₂)', border: p.stroke }) +
        h.arrow(215, 164, 248, 164, 'a', 2.4) + h.mono(231, 148, '× e_t', p.accent, 12) +
        h.box(252, 122, 132, 84, 'Shaft P_t', { sub: 'e_tb = e_rt·e_t', border: p.accent, color: p.accent }) +
        h.arrow(388, 164, 420, 164, 's', 2.4) + h.mono(404, 148, '× e_g', p.sage, 12) +
        h.box(424, 122, 124, 84, 'Gen. P_gen', { sub: 'e_tc = e_tb·e_g', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.pill(300, 278, 'e_rt = (h₁ − h₂)/(h₁ − h_f2)   ·   SR = 3600 / W_net', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-st-engine': (p, h) => {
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
      'pp-st-condenser': (p, h) => h.wrap(
        h.txt(300, 40, 'Surface Condenser & Open vs. Closed Heaters', p.stroke, 14.5) +
        h.box(55, 112, 210, 122, 'Surface Condenser', { sub: 'm_w C_pw Δt = m_s Δh (HEF)', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.arrow(160, 68, 160, 108, 'a', 2.4) + h.mono(215, 88, 'Exhaust h₂', p.accent, 12) +
        h.arrow(160, 238, 160, 286, 's', 2.4) + h.mono(222, 268, 'Condensate h_f2', p.sage, 12) +
        h.box(315, 112, 112, 122, 'Open FWH', { sub: 'Direct mix (y)', border: p.ochre, color: p.ochre }) +
        h.box(442, 112, 112, 122, 'Closed FWH', { sub: 'Shell & tube (TTD)', border: p.accent, color: p.accent }) +
        h.pill(300, 332, 'HWD = T_sat − T_cond  ·  TTD = T_sat − T_fw,out', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-st-boiler-hp': (p, h) => h.wrap(
        h.txt(300, 42, 'Fire-Tube vs. Water-Tube Boilers & 1 Bo.hp Standard', p.stroke, 14) +
        h.box(55, 102, 225, 118, 'Fire-Tube (HRT)', { sub: 'Gas in tubes · RBH = HS / 1.1', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.box(320, 102, 225, 118, 'Water-Tube', { sub: 'Water in tubes · RBH = HS / 0.91', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(95, 252, 410, 74, '1 Bo.hp = 35,322 kJ/h = 15.65 kg/h @ 100 °C', { sub: 'h_fg (1 atm, 100 °C) = 2,257 kJ/kg  ·  PR = (DBH/RBH)×100%', border: p.stroke, fill: p.well })
      ),
      'pp-st-boiler-eff': (p, h) => h.wrap(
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
      'pp-geo-flash': (p, h) => {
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
      'pp-geo-power': (p, h) => h.wrap(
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
      'pp-geo-types': (p, h) => h.wrap(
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
      'pp-nuc-particle': (p, h) => {
        const sx = b => 105 + b * 390, sy = g => 325 - (g - 1) * 54;
        return h.wrap(
          h.txt(300, 34, 'Lorentz Factor γ = 1 / √(1 − (v/c)²)', p.stroke, 14.5) +
          h.axes(105, 325, 80, 520, 52, 355, 'v / c', 'γ') +
          h.curve(b => [b, 1 / Math.sqrt(1 - b * b)], 0, 0.96, 55, sx, sy, p.accent, 2.8) +
          h.pill(285, 115, 'v ≪ c: E_n = ½m_n v²  ·  v → c: KE = mc²(γ − 1)', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      'pp-nuc-u235': (p, h) => h.wrap(
        h.txt(300, 42, 'PWR (Two Loops) vs. BWR (Direct Steam Loop)', p.stroke, 14.5) +
        h.box(55, 92, 490, 92, 'PWR: Pressurized Water Reactor', { sub: 'Reactor (liquid high-P) → Steam Gen. → Isolated Turbine Loop', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(55, 206, 490, 92, 'BWR: Boiling Water Reactor', { sub: 'Reactor boils steam directly → Turbine (leak makes steam radioactive)', border: p.accent, color: p.accent, fill: p.accentSoft }) +
        h.pill(300, 340, '1 g U-235 → ~0.956 MW-day  (2.68 × 10¹⁵ fissions / W-day)', { fill: p.surface, border: p.stroke, size: 11.5 })
      )
    }
  });
})();