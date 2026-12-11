// Power & Industrial Plant Engineering (PIPE) — Fluid Mechanics & Gas Power Cycles (Pages 3–6)
// Strict 1-Formula-Per-Slide Pack (47 formulas) + PIPE Topic Visuals
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    topicVisuals: {
      'pp-thermo': { tint: 'tint-indigo', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4c3 4 6 6.8 6 11a6 6 0 1 1-12 0c0-2.4 1.1-4.6 2.5-6.4.4 1.6 1.5 2.4 2.5 2.4C13.6 8.4 13.4 6.2 14 4z"/></svg>' },
      'pp-fluids': { tint: 'tint-sky', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10c3-2.5 5-2.5 8 0s5 2.5 8 0 2-1.5 4 0"/><path d="M4 16c3-2.5 5-2.5 8 0s5 2.5 8 0 2-1.5 4 0"/><path d="M4 22c3-2.5 5-2.5 8 0s5 2.5 8 0 2-1.5 4 0"/></svg>' },
      'pp-gas-cycles': { tint: 'tint-amber', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5v18h18"/><path d="M9 17V9q5 2 11 7v4q-6-2-11-3z"/></svg>' },
      'pp-fuels': { tint: 'tint-rose', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4s7 7.8 7 12.5a7 7 0 0 1-14 0C7 11.8 14 4 14 4z"/><path d="M11.5 18.5a2.8 2.8 0 0 0 3.2 2"/></svg>' },
      'pp-diesel': { tint: 'tint-amber', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="5" width="14" height="9" rx="1.5"/><line x1="7" y1="8.5" x2="21" y2="8.5"/><line x1="14" y1="14" x2="14" y2="21"/><circle cx="14" cy="22.5" r="2.2"/></svg>' },
      'pp-gas-turbine': { tint: 'tint-indigo', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="4,9 12,11 12,17 4,19"/><polygon points="24,8 16,11 16,17 24,20"/><line x1="12" y1="14" x2="16" y2="14"/></svg>' },
      'pp-combined': { tint: 'tint-mint', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5" y="5" width="12" height="7" rx="1.5"/><rect x="11" y="16" width="12" height="7" rx="1.5"/><path d="M17 8.5h3v4.5h-9v3"/></svg>' },
      'pp-steam': { tint: 'tint-rose', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="13" width="18" height="10" rx="2"/><path d="M9 10c0-2 1.8-2 1.8-4"/><path d="M14 10c0-2 1.8-2 1.8-4"/><path d="M19 10c0-2 1.8-2 1.8-4"/></svg>' },
      'pp-geothermal': { tint: 'tint-emerald', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 21h20"/><path d="M8 21a6 6 0 0 1 12 0"/><path d="M11 12c0-2 1.5-2 1.5-4"/><path d="M16 12c0-2 1.5-2 1.5-4"/></svg>' },
      'pp-nuclear': { tint: 'tint-violet', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="14" cy="14" r="2" fill="currentColor"/><ellipse cx="14" cy="14" rx="10" ry="4.2"/><ellipse cx="14" cy="14" rx="10" ry="4.2" transform="rotate(60 14 14)"/><ellipse cx="14" cy="14" rx="10" ry="4.2" transform="rotate(120 14 14)"/></svg>' },
      'pp-hydro': { tint: 'tint-sky', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h8l4 15H5z"/><path d="M15.5 14c3 0 5.5 1.8 7.5 6"/><path d="M15 22h9"/></svg>' },
      'pp-solar': { tint: 'tint-amber', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="14" cy="14" r="4.5"/><line x1="14" y1="4" x2="14" y2="7"/><line x1="14" y1="21" x2="14" y2="24"/><line x1="4" y1="14" x2="7" y2="14"/><line x1="21" y1="14" x2="24" y2="14"/><line x1="6.9" y1="6.9" x2="9" y2="9"/><line x1="19" y1="19" x2="21.1" y2="21.1"/><line x1="21.1" y1="6.9" x2="19" y2="9"/><line x1="9" y1="19" x2="6.9" y2="21.1"/></svg>' },
      'pp-wind': { tint: 'tint-mint', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="14" cy="12" r="2"/><line x1="14" y1="10" x2="14" y2="4"/><line x1="15.8" y1="13" x2="21.5" y2="16.5"/><line x1="12.2" y1="13" x2="6.5" y2="16.5"/><line x1="14" y1="14" x2="14" y2="24"/><line x1="10" y1="24" x2="18" y2="24"/></svg>' },
      'pp-foundation': { tint: 'tint-indigo', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="9" y="6" width="10" height="5" rx="1"/><polygon points="7,11 21,11 24,22 4,22"/></svg>' },
      'pp-chimney': { tint: 'tint-rose', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11,9 17,9 20,24 8,24"/><path d="M13 6c1.5-2 4.5-2 6 0"/></svg>' },
      'pp-var-load': { tint: 'tint-violet', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h20"/><polyline points="5,22 5,15 10,15 10,8 16,8 16,12 22,12 22,22"/></svg>' },
      'pp-heat-transfer': { tint: 'tint-indigo', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="5" width="6" height="18" rx="1"/><path d="M4 11h5m-2-2 2 2-2 2"/><path d="M19 17h5m-2-2 2 2-2 2"/></svg>' },
      'pp-pumps': { tint: 'tint-sky', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="16" r="7"/><circle cx="13" cy="16" r="2.2"/><path d="M13 9h10v4h-4.5"/></svg>' },
      'pp-compressors': { tint: 'tint-amber', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="6,6 22,10 22,18 6,22"/><line x1="11" y1="14" x2="17" y2="14"/><polyline points="15,11.5 17.5,14 15,16.5"/></svg>' },
      'pp-fans': { tint: 'tint-mint', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="9.5"/><circle cx="14" cy="14" r="2"/><path d="M14 12c0-4 3.5-5.5 4.5-3.5M16 14c4 0 5.5 3.5 3.5 4.5M14 16c0 4-3.5 5.5-4.5 3.5M12 14c-4 0-5.5-3.5-3.5-4.5" stroke-linecap="round"/></svg>' },
      'pp-refrigeration': { tint: 'tint-sky', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="14" y1="4" x2="14" y2="24"/><line x1="5.3" y1="9" x2="22.7" y2="19"/><line x1="22.7" y1="9" x2="5.3" y2="19"/></svg>' },
      'pp-aircon': { tint: 'tint-emerald', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h18V6"/><path d="M6 21Q17 19 22 7"/></svg>' },
      'pp-cooling-tower': { tint: 'tint-mint', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h10c-2 6-2 10 2 17H7c4-7 4-11 2-17z"/></svg>' },
      'pp-evaporators': { tint: 'tint-amber', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="10" width="14" height="13" rx="2"/><line x1="7" y1="16" x2="21" y2="16"/><path d="M14 10V5m-2.5 2L14 4.5 16.5 7"/></svg>' },
      'pp-dryers': { tint: 'tint-rose', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 9c2.5-2 4.5-2 7 0s4.5 2 7 0"/><path d="M5 14c2.5-2 4.5-2 7 0s4.5 2 7 0"/><path d="M21 15s3 3.5 3 5.5a3 3 0 0 1-6 0c0-2 3-5.5 3-5.5z"/></svg>' },
      'pp-piping': { tint: 'tint-violet', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h10a4 4 0 0 1 4 4v10"/><path d="M6 14h8v8"/><line x1="6" y1="6" x2="6" y2="16"/><line x1="12" y1="22" x2="22" y2="22"/></svg>' },
      'pp-mat-handling': { tint: 'tint-indigo', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="19" r="3.2"/><circle cx="20" cy="11" r="3.2"/><line x1="6.4" y1="16.2" x2="18.4" y2="8.2"/><line x1="9.6" y1="21.8" x2="21.6" y2="13.8"/></svg>' },
      'pp-ac-dc': { tint: 'tint-amber', svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="15,4 7,15 14,15 12,24 21,13 14,13"/></svg>' }
    },
    formulas: [
      // ==================== FLUID MECHANICS (Pages 3–4, 32 cards) ====================
      {
        id: 'pp-fm-gamma',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Specific Weight & Density',
        latex: String.raw`\gamma = \frac{W}{V} = \rho g`,
        fallbackHtml: '&gamma; = W/V = &rho;g',
        legend: [
          ['&gamma;', 'specific weight (water: &gamma;<sub>w</sub> = 9.81 kN/m³ = 9810 N/m³)'],
          ['&rho;, g', 'density &rho; = m/V (water: 1000 kg/m³) and g = 9.81 m/s²']
        ]
      },
      {
        id: 'pp-fm-visc-dyn',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Dynamic Viscosity (Newtonian Fluid)',
        latex: String.raw`\mu_d = \frac{F/A}{dv/dy}`,
        fallbackHtml: '&mu;<sub>d</sub> = (F/A) / (dv/dy)',
        legend: [
          ['&mu;<sub>d</sub>', 'dynamic (absolute) viscosity in Pa&middot;s (N&middot;s/m²)'],
          ['F/A, dv/dy', 'shear stress &tau; and perpendicular velocity gradient']
        ]
      },
      {
        id: 'pp-fm-visc-kin',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Kinematic Viscosity',
        latex: String.raw`\mu_k = \frac{\mu_d}{\rho}`,
        fallbackHtml: '&mu;<sub>k</sub> = &mu;<sub>d</sub> / &rho;',
        legend: [
          ['&mu;<sub>k</sub>', 'kinematic viscosity in m²/s (1 stoke = 10<sup>&minus;4</sup> m²/s)'],
          ['&mu;<sub>d</sub>, &rho;', 'dynamic viscosity (Pa&middot;s) and fluid density (kg/m³)']
        ]
      },
      {
        id: 'pp-fm-bubble',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Surface Tension (Soap Bubble)',
        latex: String.raw`\sigma = \frac{PR}{4}`,
        fallbackHtml: '&sigma; = PR / 4',
        legend: [
          ['&sigma;', 'surface tension (N/m); soap bubble has TWO air-liquid surfaces'],
          ['P, R', 'excess internal gage pressure (Pa) and bubble radius (m)']
        ]
      },
      {
        id: 'pp-fm-droplet',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Surface Tension (Liquid Droplet)',
        latex: String.raw`\sigma = \frac{PR}{2}`,
        fallbackHtml: '&sigma; = PR / 2',
        legend: [
          ['&sigma;', 'surface tension (water: 0.076 N/m at 0 &deg;C, 0.059 at 100 &deg;C)'],
          ['P, R', 'excess pressure and radius (droplet or submerged bubble = ONE surface)']
        ]
      },
      {
        id: 'pp-fm-capillary',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Capillary Rise (Jurin\'s Law)',
        latex: String.raw`h = \frac{4\sigma\cos\theta}{\gamma d}`,
        fallbackHtml: 'h = 4&sigma; cos&theta; / (&gamma;d)',
        legend: [
          ['h, d', 'capillary rise/depression (m) and inside tube diameter (m)'],
          ['&theta;', 'contact angle (< 90&deg; water rises; > 90&deg; mercury depresses)']
        ]
      },
      {
        id: 'pp-fm-hydro-p',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Hydrostatic Pressure with Depth',
        latex: String.raw`P = P_o \pm \gamma h`,
        fallbackHtml: 'P = P<sub>o</sub> &plusmn; &gamma;h',
        legend: [
          ['&plusmn;&gamma;h', '+ going down in a liquid, &minus; going up (Pascal: P<sub>x</sub> = P<sub>y</sub> = P<sub>z</sub>)'],
          ['Gas / Bottom', 'rising in gas: P<sub>abs</sub> = P<sub>atm</sub> &minus; h&gamma;<sub>gas</sub>; under gas P<sub>t</sub>: P<sub>bot</sub> = P<sub>t</sub> + &rho;gh']
        ]
      },
      {
        id: 'pp-fm-buoyancy',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Buoyant Force (Archimedes\' Principle)',
        latex: String.raw`F_b = \gamma V_d = W_d`,
        fallbackHtml: 'F<sub>b</sub> = &gamma;V<sub>d</sub> = W<sub>d</sub>',
        legend: [
          ['F<sub>b</sub>', 'upward buoyant force acting through center of buoyancy'],
          ['V<sub>d</sub>, W<sub>d</sub>', 'volume and weight of displaced fluid']
        ]
      },
      {
        id: 'pp-fm-float',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Floating Body Submerged Fraction',
        latex: String.raw`\frac{V_{\text{sub}}}{V_{\text{body}}} = \frac{\rho_{\text{body}}}{\rho_{\text{fluid}}} = \frac{SG_{\text{body}}}{SG_{\text{fluid}}}`,
        fallbackHtml: 'V<sub>sub</sub>/V<sub>body</sub> = &rho;<sub>body</sub>/&rho;<sub>fluid</sub> = SG<sub>body</sub>/SG<sub>fluid</sub>',
        legend: [
          ['V<sub>sub</sub>/V<sub>body</sub>', 'fraction of body submerged when floating (&rho;<sub>b</sub> < &rho;<sub>f</sub>)'],
          ['Equilibrium', 'suspended if &rho;<sub>b</sub> = &rho;<sub>f</sub>; sinks if &rho;<sub>b</sub> > &rho;<sub>f</sub>']
        ]
      },
      {
        id: 'pp-fm-plane-f',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Hydrostatic Force on Plane Surface',
        latex: String.raw`F = \gamma \bar{h} A_p`,
        fallbackHtml: 'F = &gamma;h&#772;A<sub>p</sub>',
        legend: [
          ['h&#772;', 'vertical depth from free surface to area centroid CG'],
          ['A<sub>p</sub>', 'wetted plane area (valid for vertical or inclined planes)']
        ]
      },
      {
        id: 'pp-fm-plane-cp',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Center of Pressure Eccentricity',
        latex: String.raw`e = \frac{I_g}{A_p \bar{y}}`,
        fallbackHtml: 'e = I<sub>g</sub> / (A<sub>p</sub>y&#772;)',
        legend: [
          ['y&#772; = h&#772;/sin&theta;', 'slant distance along inclined plane to CG (equals h&#772; if vertical)'],
          ['e, I<sub>g</sub>', 'distance CP lies below CG (y<sub>p</sub> = y&#772; + e); centroidal inertia I<sub>g</sub>']
        ]
      },
      {
        id: 'pp-fm-curved-fy',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Curved Surface Vertical Hydrostatic Force',
        latex: String.raw`F_y = \gamma V_d`,
        fallbackHtml: 'F<sub>y</sub> = &gamma;V<sub>d</sub>',
        legend: [
          ['V<sub>d</sub>', 'volume of real or imaginary liquid column vertically above the curved gate'],
          ['F<sub>x</sub>', 'horizontal component uses vertical projection A<sub>p</sub>: F<sub>x</sub> = &gamma;h&#772;A<sub>p</sub>']
        ]
      },
      {
        id: 'pp-fm-curved-res',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Curved Surface Resultant Hydrostatic Force',
        latex: String.raw`F = \sqrt{F_x^2 + F_y^2}`,
        fallbackHtml: 'F = &radic;(F<sub>x</sub>&sup2; + F<sub>y</sub>&sup2;)',
        legend: [
          ['F<sub>x</sub>, F<sub>y</sub>', 'horizontal projection force and vertical fluid-weight force'],
          ['Direction', '&theta; = tan<sup>&minus;1</sup>(F<sub>y</sub>/F<sub>x</sub>) from horizontal']
        ]
      },
      {
        id: 'pp-fm-continuity',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Continuity Equation (Steady Flow)',
        latex: String.raw`\rho_1 A_1 v_1 = \rho_2 A_2 v_2`,
        fallbackHtml: '&rho;<sub>1</sub>A<sub>1</sub>v<sub>1</sub> = &rho;<sub>2</sub>A<sub>2</sub>v<sub>2</sub>',
        legend: [
          ['Incompressible', 'density cancels: Q = A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub>'],
          ['A, v', 'cross-sectional flow area (m²) and average velocity (m/s)']
        ]
      },
      {
        id: 'pp-fm-bernoulli',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Bernoulli Energy Equation',
        latex: String.raw`\frac{v_1^2}{2g} + \frac{P_1}{\gamma} + z_1 = \frac{v_2^2}{2g} + \frac{P_2}{\gamma} + z_2 + h_L`,
        fallbackHtml: 'v<sub>1</sub>&sup2;/2g + P<sub>1</sub>/&gamma; + z<sub>1</sub> = v<sub>2</sub>&sup2;/2g + P<sub>2</sub>/&gamma; + z<sub>2</sub> + h<sub>L</sub>',
        legend: [
          ['Heads', 'velocity head v&sup2;/2g, pressure head P/&gamma;, elevation z (EGL = HGL + v&sup2;/2g)'],
          ['h<sub>L</sub>', 'head loss from 1 to 2 (add pump head upstream if present)']
        ]
      },
      {
        id: 'pp-fm-reynolds',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Reynolds Number (Pipe Flow)',
        latex: String.raw`Re = \frac{vD}{\mu_k} = \frac{\rho vD}{\mu_d}`,
        fallbackHtml: 'Re = vD/&mu;<sub>k</sub> = &rho;vD/&mu;<sub>d</sub>',
        legend: [
          ['Regimes', '< 2000 laminar | 2000&ndash;4000 transition | > 4000 turbulent'],
          ['D', 'inside pipe diameter (or hydraulic diameter 4A/P<sub>w</sub>)']
        ]
      },
      {
        id: 'pp-fm-darcy',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Darcy-Weisbach Major Head Loss',
        latex: String.raw`h_L = f\frac{L}{D}\frac{v^2}{2g}`,
        fallbackHtml: 'h<sub>L</sub> = f (L/D) (v&sup2;/2g)',
        legend: [
          ['f', 'Darcy friction factor (laminar circular pipe: f = 64/Re)'],
          ['Networks', 'series: Q same, h<sub>L</sub> = &Sigma;h<sub>Li</sub> | parallel: Q = &Sigma;Q<sub>i</sub>, h<sub>L</sub> same']
        ]
      },
      {
        id: 'pp-fm-minor',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Minor Head Loss (Fittings & Valves)',
        latex: String.raw`h_m = K\frac{v^2}{2g}`,
        fallbackHtml: 'h<sub>m</sub> = K (v&sup2;/2g)',
        legend: [
          ['K', 'dimensionless minor-loss coefficient for elbows, valves, entrances, exits'],
          ['v&sup2;/2g', 'velocity head in the pipe (m)']
        ]
      },
      {
        id: 'pp-fm-orifice-v',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Orifice Jet Velocity (Torricelli)',
        latex: String.raw`v = C_v\sqrt{2gh}`,
        fallbackHtml: 'v = C<sub>v</sub>&radic;(2gh)',
        legend: [
          ['C<sub>v</sub>', 'coefficient of velocity (ideal C<sub>v</sub> = 1)'],
          ['h', 'static head above orifice centerline (m)']
        ]
      },
      {
        id: 'pp-fm-orifice-q',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Orifice Discharge Flow Rate',
        latex: String.raw`Q = C_d A_o\sqrt{2gh}`,
        fallbackHtml: 'Q = C<sub>d</sub>A<sub>o</sub>&radic;(2gh)',
        legend: [
          ['C<sub>d</sub>', 'coefficient of discharge (C<sub>d</sub> = C<sub>v</sub>C<sub>c</sub>; ideal = 1)'],
          ['A<sub>o</sub>', 'cross-sectional area of the orifice opening (m²)']
        ]
      },
      {
        id: 'pp-fm-weir-rect',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Rectangular Weir Flow Rate',
        latex: String.raw`Q_w = C_d L h^{3/2}`,
        fallbackHtml: 'Q<sub>w</sub> = C<sub>d</sub> L h<sup>3/2</sup>',
        legend: [
          ['L', 'crest length (width) of rectangular weir'],
          ['h', 'head of liquid over the weir crest (exponent 3/2)']
        ]
      },
      {
        id: 'pp-fm-weir-tri',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Triangular (V-Notch) Weir Flow Rate',
        latex: String.raw`Q_w = C_d h^{5/2}`,
        fallbackHtml: 'Q<sub>w</sub> = C<sub>d</sub> h<sup>5/2</sup>',
        legend: [
          ['C<sub>d</sub>', 'weir discharge constant (incorporating notch angle)'],
          ['h', 'head over the V-notch vertex (exponent 5/2)']
        ]
      },
      {
        id: 'pp-fm-drain',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Tank Draining Time',
        latex: String.raw`t = \int_{h_1}^{h_2} \frac{dV}{Q_w}`,
        fallbackHtml: 't = &int; dV / Q<sub>w</sub>',
        legend: [
          ['dV', 'differential tank volume A(h) dh as level falls from h<sub>1</sub> to h<sub>2</sub>'],
          ['Q<sub>w</sub>', 'instantaneous outlet discharge rate as a function of head h']
        ]
      },
      {
        id: 'pp-fm-drag',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Fluid Drag Force',
        latex: String.raw`F_d = C_d \gamma A_p \frac{v^2}{2g}`,
        fallbackHtml: 'F<sub>d</sub> = C<sub>d</sub> &gamma; A<sub>p</sub> (v&sup2;/2g)',
        legend: [
          ['C<sub>d</sub>', 'drag coefficient (use C<sub>d</sub> = 1 if not given); note &gamma;/(2g) = &frac12;&rho;'],
          ['A<sub>p</sub>, v', 'frontal projected area facing flow and relative velocity']
        ]
      },
      {
        id: 'pp-fm-mach',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Mach Number',
        latex: String.raw`M = \frac{v}{c}`,
        fallbackHtml: 'M = v / c',
        legend: [
          ['v, c', 'local gas velocity and local speed of sound'],
          ['Regimes', 'M < 1 subsonic | M = 1 sonic | M > 1 supersonic | M &gg; 1 hypersonic']
        ]
      },
      {
        id: 'pp-fm-sound',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Speed of Sound in Ideal Gas (SI)',
        latex: String.raw`c = \sqrt{1000\,kRT}`,
        fallbackHtml: 'c = &radic;(1000 kRT)',
        legend: [
          ['c', 'speed of sound in m/s (1000 converts kJ to J)'],
          ['k, R, T', 'specific heat ratio, R in kJ/(kg&middot;K), absolute temperature T in K']
        ]
      },
      {
        id: 'pp-fm-stag-t',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic Stagnation Temperature',
        latex: String.raw`\frac{T_0}{T} = 1 + \frac{k - 1}{2}M^2`,
        fallbackHtml: 'T<sub>0</sub>/T = 1 + [(k&minus;1)/2]M&sup2;',
        legend: [
          ['T<sub>0</sub>, T', 'stagnation and static absolute temperatures (K or &deg;R)'],
          ['SI form', 'T<sub>0</sub> = T + v&sup2;/(2000 C<sub>p</sub>) and H<sub>0</sub> = h + v&sup2;/2000']
        ]
      },
      {
        id: 'pp-fm-stag-p',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic Stagnation Pressure',
        latex: String.raw`\frac{P_0}{P} = \left[1 + \frac{k - 1}{2}M^2\right]^{\frac{k}{k - 1}}`,
        fallbackHtml: 'P<sub>0</sub>/P = [1 + ((k&minus;1)/2)M&sup2;]<sup>k/(k&minus;1)</sup>',
        legend: [
          ['P<sub>0</sub>, P', 'stagnation and static absolute pressures'],
          ['T<sub>0</sub>/T form', 'equals (T<sub>0</sub>/T)<sup>k/(k&minus;1)</sup>']
        ]
      },
      {
        id: 'pp-fm-stag-rho',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic Stagnation Density',
        latex: String.raw`\frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{\frac{1}{k - 1}}`,
        fallbackHtml: '&rho;<sub>0</sub>/&rho; = (T<sub>0</sub>/T)<sup>1/(k&minus;1)</sup>',
        legend: [
          ['&rho;<sub>0</sub>, &rho;', 'stagnation (zero-velocity) and local static gas density'],
          ['k', 'specific heat ratio (1.4 for air)']
        ]
      },
      {
        id: 'pp-fm-choked-t',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Choked Nozzle Critical Temperature Ratio',
        latex: String.raw`\frac{T_c}{T_0} = \frac{2}{k + 1}`,
        fallbackHtml: 'T<sub>c</sub>/T<sub>0</sub> = 2 / (k + 1)',
        legend: [
          ['T<sub>c</sub>, T<sub>0</sub>', 'critical throat temperature (M = 1) and stagnation temperature'],
          ['Air (k = 1.4)', 'T<sub>c</sub>/T<sub>0</sub> = 0.8333']
        ]
      },
      {
        id: 'pp-fm-choked-p',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Choked Nozzle Critical Pressure Ratio',
        latex: String.raw`\frac{P_c}{P_0} = \left(\frac{2}{k + 1}\right)^{\frac{k}{k - 1}}`,
        fallbackHtml: 'P<sub>c</sub>/P<sub>0</sub> = [2/(k+1)]<sup>k/(k&minus;1)</sup>',
        legend: [
          ['P<sub>c</sub>, P<sub>0</sub>', 'critical throat pressure (M = 1) and chamber stagnation pressure'],
          ['Air (k = 1.4)', 'P<sub>c</sub>/P<sub>0</sub> = 0.5283 (choked whenever P<sub>exit</sub>/P<sub>0</sub> &le; 0.5283)']
        ]
      },
      {
        id: 'pp-fm-choked-rho',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Choked Nozzle Critical Density Ratio',
        latex: String.raw`\frac{\rho_c}{\rho_0} = \left(\frac{2}{k + 1}\right)^{\frac{1}{k - 1}}`,
        fallbackHtml: '&rho;<sub>c</sub>/&rho;<sub>0</sub> = [2/(k+1)]<sup>1/(k&minus;1)</sup>',
        legend: [
          ['&rho;<sub>c</sub>, &rho;<sub>0</sub>', 'critical throat density (M = 1) and stagnation density'],
          ['Air (k = 1.4)', '&rho;<sub>c</sub>/&rho;<sub>0</sub> = 0.6339']
        ]
      },

      // ==================== GAS POWER CYCLES (Pages 5–6, 15 cards) ====================
      {
        id: 'pp-gc-vd',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'volume',
        title: 'Cylinder Displacement Volume',
        latex: String.raw`V_d = \frac{\pi}{4}D^2 L`,
        fallbackHtml: 'V<sub>d</sub> = (&pi;/4) D&sup2; L',
        legend: [
          ['D, L', 'cylinder bore diameter and piston stroke (TDC to BDC)'],
          ['V<sub>c</sub>', 'clearance volume above TDC: V<sub>c</sub> = c V<sub>d</sub>']
        ]
      },
      {
        id: 'pp-gc-rk',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Compression Ratio & Fractional Clearance',
        latex: String.raw`r_k = \frac{V_d + V_c}{V_c} = \frac{1 + c}{c}`,
        fallbackHtml: 'r<sub>k</sub> = (V<sub>d</sub> + V<sub>c</sub>)/V<sub>c</sub> = (1 + c)/c',
        legend: [
          ['r<sub>k</sub>', 'compression ratio V<sub>1</sub>/V<sub>2</sub> = V<sub>BDC</sub>/V<sub>TDC</sub>'],
          ['c', 'fractional clearance V<sub>c</sub>/V<sub>d</sub> (decimal, e.g. 5% = 0.05)']
        ]
      },
      {
        id: 'pp-gc-mep',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Mean Effective Pressure (MEP)',
        latex: String.raw`MEP = \frac{W_{\text{net}}}{V_d}`,
        fallbackHtml: 'MEP = W<sub>net</sub> / V<sub>d</sub>',
        legend: [
          ['W<sub>net</sub>', 'net cycle work Q<sub>A</sub> &minus; Q<sub>R</sub> (kJ with V<sub>d</sub> in m³ &rarr; kPa)'],
          ['e', 'cycle thermal efficiency e = W<sub>net</sub> / Q<sub>A</sub>']
        ]
      },
      {
        id: 'pp-gc-t2',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic Compression Temperature',
        latex: String.raw`T_2 = T_1 r_k^{k - 1}`,
        fallbackHtml: 'T<sub>2</sub> = T<sub>1</sub> r<sub>k</sub><sup>k&minus;1</sup>',
        legend: [
          ['T<sub>1</sub>, T<sub>2</sub>', 'intake and end-of-compression absolute temperatures (K or &deg;R)'],
          ['r<sub>k</sub>, k', 'compression ratio and specific heat ratio (k<sub>air</sub> = 1.4)']
        ]
      },
      {
        id: 'pp-gc-otto-e',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Otto Cycle Efficiency',
        latex: String.raw`e_{\text{Otto}} = 1 - \frac{1}{r_k^{k - 1}}`,
        fallbackHtml: 'e<sub>Otto</sub> = 1 &minus; 1 / r<sub>k</sub><sup>k&minus;1</sup>',
        legend: [
          ['Cycle', 'spark ignition: 1&rarr;2 &amp; 3&rarr;4 isentropic; 2&rarr;3 &amp; 4&rarr;1 constant volume'],
          ['r<sub>k</sub>', 'compression ratio V<sub>1</sub>/V<sub>2</sub> (sole parameter for cold-air standard)']
        ]
      },
      {
        id: 'pp-gc-otto-qa',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Otto Cycle Heat Added (V = c)',
        latex: String.raw`Q_A = mC_v(T_3 - T_2)`,
        fallbackHtml: 'Q<sub>A</sub> = mC<sub>v</sub>(T<sub>3</sub> &minus; T<sub>2</sub>)',
        legend: [
          ['Process 2&rarr;3', 'constant-volume combustion (P<sub>2</sub>/T<sub>2</sub> = P<sub>3</sub>/T<sub>3</sub>)'],
          ['Q<sub>R</sub>', 'constant-volume rejection (4&rarr;1): Q<sub>R</sub> = mC<sub>v</sub>(T<sub>4</sub> &minus; T<sub>1</sub>)']
        ]
      },
      {
        id: 'pp-gc-diesel-rc',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Diesel Cut-Off & Expansion Ratio Relation',
        latex: String.raw`r_k = r_e r_c`,
        fallbackHtml: 'r<sub>k</sub> = r<sub>e</sub> r<sub>c</sub>',
        legend: [
          ['r<sub>c</sub> = V<sub>3</sub>/V<sub>2</sub>', 'cut-off ratio during constant-pressure combustion (V<sub>2</sub>/T<sub>2</sub> = V<sub>3</sub>/T<sub>3</sub>)'],
          ['r<sub>e</sub> = V<sub>4</sub>/V<sub>3</sub>', 'expansion ratio (applies to both Diesel and Dual cycles)']
        ]
      },
      {
        id: 'pp-gc-diesel-e',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Diesel Cycle Efficiency',
        latex: String.raw`e_{\text{Diesel}} = 1 - \frac{1}{r_k^{k - 1}}\!\left[\frac{r_c^k - 1}{k(r_c - 1)}\right]`,
        fallbackHtml: 'e<sub>Diesel</sub> = 1 &minus; (1/r<sub>k</sub><sup>k&minus;1</sup>)[(r<sub>c</sub><sup>k</sup>&minus;1)/(k(r<sub>c</sub>&minus;1))]',
        legend: [
          ['Q<sub>A</sub>, Q<sub>R</sub>', 'Q<sub>A</sub> = mC<sub>p</sub>(T<sub>3</sub>&minus;T<sub>2</sub>) at P = c; Q<sub>R</sub> = mC<sub>v</sub>(T<sub>4</sub>&minus;T<sub>1</sub>) at V = c'],
          ['r<sub>c</sub>', 'cut-off ratio V<sub>3</sub>/V<sub>2</sub> (bracket > 1 lowers e vs. Otto at same r<sub>k</sub>)']
        ]
      },
      {
        id: 'pp-gc-dual-e',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Dual Cycle Efficiency',
        latex: String.raw`e_{\text{Dual}} = 1 - \frac{1}{r_k^{k - 1}}\!\left[\frac{r_p r_c^k - 1}{(r_p - 1) + k r_p (r_c - 1)}\right]`,
        fallbackHtml: 'e<sub>Dual</sub> = 1 &minus; (1/r<sub>k</sub><sup>k&minus;1</sup>)[(r<sub>p</sub>r<sub>c</sub><sup>k</sup>&minus;1)/((r<sub>p</sub>&minus;1)+kr<sub>p</sub>(r<sub>c</sub>&minus;1))]',
        legend: [
          ['r<sub>p</sub>, r<sub>c</sub>', 'pressure ratio P<sub>3</sub>/P<sub>2</sub> (V=c) and cut-off ratio V<sub>4</sub>/V<sub>3</sub> (P=c)'],
          ['Special cases', 'r<sub>c</sub> = 1 gives Otto; r<sub>p</sub> = 1 gives Diesel']
        ]
      },
      {
        id: 'pp-gc-dual-qa',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Dual Cycle Total Heat Added',
        latex: String.raw`Q_{AT} = mC_v(T_3 - T_2) + mC_p(T_4 - T_3)`,
        fallbackHtml: 'Q<sub>AT</sub> = mC<sub>v</sub>(T<sub>3</sub>&minus;T<sub>2</sub>) + mC<sub>p</sub>(T<sub>4</sub>&minus;T<sub>3</sub>)',
        legend: [
          ['Q<sub>AV</sub>, Q<sub>AP</sub>', 'constant-volume heat (2&rarr;3) plus constant-pressure heat (3&rarr;4)'],
          ['Q<sub>R</sub>', 'constant-volume rejection (5&rarr;1): Q<sub>R</sub> = mC<sub>v</sub>(T<sub>5</sub> &minus; T<sub>1</sub>)']
        ]
      },
      {
        id: 'pp-gc-stirling-e',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Stirling & Ericsson Cycle Efficiency',
        latex: String.raw`e = 1 - \frac{T_L}{T_H} = e_{\text{Carnot}}`,
        fallbackHtml: 'e = 1 &minus; T<sub>L</sub>/T<sub>H</sub> = e<sub>Carnot</sub>',
        legend: [
          ['Regeneration', 'Stirling (2 V=c) &amp; Ericsson (2 P=c) match Carnot with perfect regeneration'],
          ['Isothermal Q', 'Q<sub>A</sub> = T<sub>H</sub>(s<sub>2</sub>&minus;s<sub>1</sub>) and Q<sub>R</sub> = T<sub>L</sub>(s<sub>3</sub>&minus;s<sub>4</sub>)']
        ]
      },
      {
        id: 'pp-gc-brayton-tp',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Brayton Isentropic Temperature Ratio',
        latex: String.raw`\frac{T_2}{T_1} = \frac{T_3}{T_4} = r_p^{\frac{k - 1}{k}}`,
        fallbackHtml: 'T<sub>2</sub>/T<sub>1</sub> = T<sub>3</sub>/T<sub>4</sub> = r<sub>p</sub><sup>(k&minus;1)/k</sup>',
        legend: [
          ['r<sub>p</sub>', 'pressure ratio P<sub>2</sub>/P<sub>1</sub> = P<sub>3</sub>/P<sub>4</sub> (since P<sub>2</sub> = P<sub>3</sub> and P<sub>4</sub> = P<sub>1</sub>)'],
          ['Work &amp; Heat', 'W<sub>c</sub> = mC<sub>p</sub>(T<sub>2</sub>&minus;T<sub>1</sub>), W<sub>t</sub> = mC<sub>p</sub>(T<sub>3</sub>&minus;T<sub>4</sub>), Q<sub>A</sub> = mC<sub>p</sub>(T<sub>3</sub>&minus;T<sub>2</sub>)']
        ]
      },
      {
        id: 'pp-gc-brayton-e',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Simple Brayton Efficiency',
        latex: String.raw`e_{\text{Brayton}} = 1 - \frac{1}{r_p^{(k - 1)/k}}`,
        fallbackHtml: 'e<sub>Brayton</sub> = 1 &minus; 1 / r<sub>p</sub><sup>(k&minus;1)/k</sup>',
        legend: [
          ['r<sub>p</sub>', 'compressor pressure ratio P<sub>2</sub>/P<sub>1</sub> (higher r<sub>p</sub> raises efficiency)'],
          ['Cold-air std', 'k = 1.4, C<sub>p</sub> = 1.0062 kJ/kg&middot;K']
        ]
      },
      {
        id: 'pp-gc-brayton-opt',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Brayton Maximum Net Work Condition',
        latex: String.raw`T_2 = T_4 = \sqrt{T_1 T_3}`,
        fallbackHtml: 'T<sub>2</sub> = T<sub>4</sub> = &radic;(T<sub>1</sub> T<sub>3</sub>)',
        legend: [
          ['T<sub>1</sub>, T<sub>3</sub>', 'compressor inlet (min) and turbine inlet (max) absolute temperatures'],
          ['Optimum r<sub>p</sub>', 'r<sub>p,opt</sub> = (T<sub>3</sub>/T<sub>1</sub>)<sup>k / [2(k&minus;1)]</sup> maximizes net work output']
        ]
      },
      {
        id: 'pp-gc-bwr',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Brayton Back-Work Ratio (BWR)',
        latex: String.raw`BWR = \frac{W_c}{W_t}`,
        fallbackHtml: 'BWR = W<sub>c</sub> / W<sub>t</sub>',
        legend: [
          ['W<sub>c</sub>, W<sub>t</sub>', 'compressor work input and gross turbine work output'],
          ['Typical range', '40%&ndash;60% in gas turbines (vs. < 2% in steam Rankine plants)']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-fm-gamma': { W: 'c1', V: 'c2', g: 'c4' },
      'pp-fm-visc-dyn': { F: 'c1', A: 'c2' },
      'pp-fm-visc-kin': { k: 'c1' },
      'pp-fm-bubble': { P: 'c1', R: 'c2' },
      'pp-fm-droplet': { P: 'c1', R: 'c2' },
      'pp-fm-capillary': { h: 'c1', d: 'c2' },
      'pp-fm-hydro-p': { P: 'c1', h: 'c2' },
      'pp-fm-buoyancy': { F_b: 'c1', V_d: 'c2' },
      'pp-fm-float': { V_sub: 'c1', SG: 'c2' },
      'pp-fm-plane-f': { F: 'c1', A_p: 'c2' },
      'pp-fm-plane-cp': { e: 'c1', I_g: 'c2' },
      'pp-fm-curved-fy': { F_y: 'c1', V_d: 'c2' },
      'pp-fm-curved-res': { F: 'c1', F_x: 'c2', F_y: 'c4' },
      'pp-fm-continuity': { A_1: 'c1', v_1: 'c2' },
      'pp-fm-bernoulli': { v_1: 'c1', P_1: 'c2', z_1: 'c4' },
      'pp-fm-reynolds': { Re: 'c1', v: 'c2', D: 'c4' },
      'pp-fm-darcy': { h_L: 'c1', f: 'c2', L: 'c4' },
      'pp-fm-minor': { h_m: 'c1', K: 'c2', v: 'c4' },
      'pp-fm-orifice-v': { v: 'c1', C_v: 'c2', h: 'c4' },
      'pp-fm-orifice-q': { Q: 'c1', C_d: 'c2', h: 'c4' },
      'pp-fm-weir-rect': { Q_w: 'c1', L: 'c2', h: 'c4' },
      'pp-fm-weir-tri': { Q_w: 'c1', C_d: 'c2', h: 'c4' },
      'pp-fm-drain': { t: 'c1', Q_w: 'c2' },
      'pp-fm-drag': { F_d: 'c1', C_d: 'c2', A_p: 'c4' },
      'pp-fm-mach': { M: 'c1', v: 'c2', c: 'c4' },
      'pp-fm-sound': { c: 'c1', k: 'c2', T: 'c4' },
      'pp-fm-stag-t': { T_0: 'c1', M: 'c2', k: 'c4' },
      'pp-fm-stag-p': { P_0: 'c1', M: 'c2', k: 'c4' },
      'pp-fm-stag-rho': { T_0: 'c1', k: 'c2' },
      'pp-fm-choked-t': { T_c: 'c1', k: 'c2' },
      'pp-fm-choked-p': { P_c: 'c1', k: 'c2' },
      'pp-fm-choked-rho': { k: 'c1' },
      'pp-gc-vd': { D: 'c1', L: 'c2', V_d: 'c4' },
      'pp-gc-rk': { r_k: 'c1', c: 'c2', V_c: 'c4' },
      'pp-gc-mep': { W_net: 'c1', V_d: 'c2' },
      'pp-gc-t2': { T_2: 'c1', r_k: 'c2', k: 'c4' },
      'pp-gc-otto-e': { r_k: 'c1', k: 'c2' },
      'pp-gc-otto-qa': { Q_A: 'c1', C_v: 'c2' },
      'pp-gc-diesel-rc': { r_k: 'c1', r_e: 'c2', r_c: 'c4' },
      'pp-gc-diesel-e': { r_k: 'c1', r_c: 'c2', k: 'c4' },
      'pp-gc-dual-e': { r_p: 'c1', r_c: 'c2', r_k: 'c4' },
      'pp-gc-dual-qa': { Q_AT: 'c1', C_v: 'c2', C_p: 'c4' },
      'pp-gc-stirling-e': { T_L: 'c1', T_H: 'c2' },
      'pp-gc-brayton-tp': { r_p: 'c1', k: 'c2' },
      'pp-gc-brayton-e': { r_p: 'c1', k: 'c2' },
      'pp-gc-brayton-opt': { T_1: 'c1', T_3: 'c2' },
      'pp-gc-bwr': { W_c: 'c1', W_t: 'c2' }
    },
    breakdowns: {
      'pp-fm-gamma': { latex: String.raw`\gamma = \frac{mg}{V} = \rho g \quad(\gamma_w = 9.81\text{ kN/m}^3)`, fallback: 'Specific weight equals fluid weight per unit volume (ρ × g)' },
      'pp-fm-visc-dyn': { latex: String.raw`\tau = \frac{F}{A} = \mu_d\frac{dv}{dy}`, fallback: 'Shear stress is directly proportional to velocity gradient in Newtonian fluids' },
      'pp-fm-visc-kin': { latex: String.raw`\mu_k = \frac{\text{viscous resistance }\mu_d}{\text{fluid inertia }\rho}`, fallback: 'Dividing out density gives pure kinematic diffusion of momentum (m²/s)' },
      'pp-fm-bubble': { latex: String.raw`P(\pi R^2) = 2\cdot \sigma(2\pi R) \implies \sigma = \frac{PR}{4}`, fallback: 'Force balance across two soap film surfaces (inner + outer)' },
      'pp-fm-droplet': { latex: String.raw`P(\pi R^2) = \sigma(2\pi R) \implies \sigma = \frac{PR}{2}`, fallback: 'Force balance across a single liquid-air surface' },
      'pp-fm-capillary': { latex: String.raw`\underbrace{\sigma(\pi d)\cos\theta}_{\text{upward pull}} = \underbrace{\gamma\left(\frac{\pi}{4}d^2 h\right)}_{\text{column weight}} \implies h = \frac{4\sigma\cos\theta}{\gamma d}`, fallback: 'Surface tension perimeter pull balances weight of raised liquid column' },
      'pp-fm-hydro-p': { latex: String.raw`\Delta P = \gamma h = \rho g h \quad(\text{independent of tank shape})`, fallback: 'Hydrostatic pressure depends only on fluid specific weight and vertical depth' },
      'pp-fm-buoyancy': { latex: String.raw`F_b = \text{weight of fluid displaced} = \gamma V_d`, fallback: 'Net upward hydrostatic force equals weight of displaced volume' },
      'pp-fm-float': { latex: String.raw`W_{\text{body}} = F_b \implies \rho_{\text{body}} V_{\text{body}} = \rho_{\text{fluid}} V_{\text{sub}}`, fallback: 'Floating equilibrium sets submerged ratio equal to density ratio' },
      'pp-fm-plane-f': { latex: String.raw`F = \underbrace{(\gamma \bar{h})}_{P_{\text{centroid}}} \cdot A_p`, fallback: 'Total force equals pressure at centroid multiplied by wetted plane area' },
      'pp-fm-plane-cp': { latex: String.raw`y_p = \bar{y} + e = \bar{y} + \frac{I_g}{A_p \bar{y}} > \bar{y}`, fallback: 'Center of pressure always lies deeper than centroid CG by eccentricity e' },
      'pp-fm-curved-fy': { latex: String.raw`F_y = \text{weight of fluid column directly above curve} = \gamma V_d`, fallback: 'Vertical force equals weight of real or imaginary liquid up to free surface' },
      'pp-fm-curved-res': { latex: String.raw`F = \sqrt{F_x^2 + F_y^2},\qquad \theta = \tan^{-1}\!\left(\frac{F_y}{F_x}\right)`, fallback: 'Combine orthogonal horizontal and vertical hydrostatic forces vectorially' },
      'pp-fm-continuity': { latex: String.raw`\dot{m}_1 = \dot{m}_2 \implies \rho_1 A_1 v_1 = \rho_2 A_2 v_2`, fallback: 'Conservation of mass along a steady streamtube' },
      'pp-fm-bernoulli': { latex: String.raw`\text{EGL}_1 = \text{EGL}_2 + h_L \quad(\text{HGL} = P/\gamma + z)`, fallback: 'Mechanical energy head drops strictly by head loss hL along flow' },
      'pp-fm-reynolds': { latex: String.raw`Re = \frac{\text{inertial force } (\rho v D)}{\text{viscous force } (\mu_d)}`, fallback: 'Dimensionless ratio separating laminar (< 2000) from turbulent (> 4000) flow' },
      'pp-fm-darcy': { latex: String.raw`h_L = f\frac{L}{D}\frac{v^2}{2g} \quad\left(\text{laminar: } f = \frac{64}{Re}\right)`, fallback: 'Major pipe friction scales with length L/D and velocity head v²/2g' },
      'pp-fm-minor': { latex: String.raw`h_{L,\text{total}} = \left(f\frac{L}{D} + \sum K\right)\frac{v^2}{2g}`, fallback: 'Each valve, elbow, or entrance adds K velocity heads of loss' },
      'pp-fm-orifice-v': { latex: String.raw`v_{\text{ideal}} = \sqrt{2gh} \implies v_{\text{actual}} = C_v\sqrt{2gh}`, fallback: 'Potential head h converts into kinetic jet head v²/2g' },
      'pp-fm-orifice-q': { latex: String.raw`Q = A_j v = (C_c A_o)(C_v\sqrt{2gh}) = C_d A_o\sqrt{2gh}`, fallback: 'Combines jet area contraction Cc and velocity coefficient Cv into Cd' },
      'pp-fm-weir-rect': { latex: String.raw`Q_w \propto L \cdot h \cdot \sqrt{h} = L h^{3/2}`, fallback: 'Rectangular flow area (Lh) times average velocity (∝ √h) gives h^(3/2)' },
      'pp-fm-weir-tri': { latex: String.raw`Q_w \propto h^2 \cdot \sqrt{h} = h^{5/2}`, fallback: 'Triangular flow area (∝ h²) times velocity (∝ √h) gives h^(5/2)' },
      'pp-fm-drain': { latex: String.raw`Q_w\,dt = dV = A(h)\,dh \implies t = \int_{h_1}^{h_2}\frac{A(h)\,dh}{Q_w(h)}`, fallback: 'Integrate differential volume emptied divided by head-dependent outflow' },
      'pp-fm-drag': { latex: String.raw`F_d = C_d\left(\frac{1}{2}\rho v^2\right)A_p = C_d \gamma A_p \frac{v^2}{2g}`, fallback: 'Drag coefficient times dynamic pressure (½ρv²) times frontal area' },
      'pp-fm-mach': { latex: String.raw`M = \frac{\text{flow speed } v}{\text{acoustic speed } c}`, fallback: 'Compares gas velocity against local speed of pressure waves' },
      'pp-fm-sound': { latex: String.raw`c = \sqrt{k R_{\text{J/kg}\cdot\text{K}} T} = \sqrt{1000\,k R_{\text{kJ/kg}\cdot\text{K}} T}`, fallback: 'Speed of sound in an ideal gas depends strictly on absolute temperature T' },
      'pp-fm-stag-t': { latex: String.raw`T_0 = T + \frac{v^2}{2000 C_p} = T\left(1 + \frac{k - 1}{2}M^2\right)`, fallback: 'Stopping flow converts kinetic energy into stagnation temperature rise' },
      'pp-fm-stag-p': { latex: String.raw`\frac{P_0}{P} = \left(\frac{T_0}{T}\right)^{\frac{k}{k - 1}}`, fallback: 'Isentropic pressure rise when decelerating gas to zero velocity' },
      'pp-fm-stag-rho': { latex: String.raw`\frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{\frac{1}{k - 1}}`, fallback: 'Isentropic density compression ratio at stagnation' },
      'pp-fm-choked-t': { latex: String.raw`\text{Set } M = 1 \text{ in } \frac{T_0}{T} = 1 + \frac{k-1}{2}M^2 \implies \frac{T_c}{T_0} = \frac{2}{k+1}`, fallback: 'Sonic throat temperature is a fixed fraction of stagnation temperature' },
      'pp-fm-choked-p': { latex: String.raw`\frac{P_c}{P_0} = \left(\frac{T_c}{T_0}\right)^{\frac{k}{k - 1}} = \left(\frac{2}{k + 1}\right)^{\frac{k}{k - 1}}`, fallback: 'Critical pressure ratio at M = 1 (0.5283 for air, k = 1.4)' },
      'pp-fm-choked-rho': { latex: String.raw`\frac{\rho_c}{\rho_0} = \left(\frac{T_c}{T_0}\right)^{\frac{1}{k - 1}} = \left(\frac{2}{k + 1}\right)^{\frac{1}{k - 1}}`, fallback: 'Critical density ratio at choked sonic throat (0.6339 for air)' },
      'pp-gc-vd': { latex: String.raw`V_d = \underbrace{\left(\frac{\pi}{4}D^2\right)}_{\text{piston area}} \times \underbrace{L}_{\text{stroke}}`, fallback: 'Swept volume of one cylinder from BDC to TDC' },
      'pp-gc-rk': { latex: String.raw`r_k = \frac{V_d + cV_d}{cV_d} = 1 + \frac{1}{c}`, fallback: 'Smaller clearance fraction c gives a higher compression ratio rk' },
      'pp-gc-mep': { latex: String.raw`W_{\text{net}} = MEP \cdot V_d \quad(\text{equivalent constant pressure over stroke})`, fallback: 'Fictitious uniform pressure producing the exact same net work per stroke' },
      'pp-gc-t2': { latex: String.raw`\frac{T_2}{T_1} = \left(\frac{V_1}{V_2}\right)^{k - 1} = r_k^{k - 1}`, fallback: 'Temperature rise across ideal isentropic compression (1 → 2)' },
      'pp-gc-otto-e': { latex: String.raw`e_{\text{Otto}} = 1 - \frac{T_1}{T_2} = 1 - \frac{1}{r_k^{k - 1}}`, fallback: 'Higher compression ratio raises ideal spark-ignition efficiency' },
      'pp-gc-otto-qa': { latex: String.raw`V_2 = V_3 \implies Q_A = \Delta U_{23} = mC_v(T_3 - T_2)`, fallback: 'Constant-volume heat addition uses Cv' },
      'pp-gc-diesel-rc': { latex: String.raw`r_e r_c = \left(\frac{V_4}{V_3}\right)\left(\frac{V_3}{V_2}\right) = \frac{V_4}{V_2} = \frac{V_1}{V_2} = r_k`, fallback: 'Product of expansion ratio and cut-off ratio equals compression ratio' },
      'pp-gc-diesel-e': { latex: String.raw`e_{\text{Diesel}} = 1 - \frac{1}{r_k^{k - 1}}\underbrace{\left[\frac{r_c^k - 1}{k(r_c - 1)}\right]}_{> 1}`, fallback: 'Cut-off bracket > 1 reduces Diesel efficiency below Otto at identical rk' },
      'pp-gc-dual-e': { latex: String.raw`\text{Same } r_k:\; e_{\text{Otto}} > e_{\text{Dual}} > e_{\text{Diesel}} \quad|\quad \text{Same } P_{\max}:\; e_{\text{Diesel}} > e_{\text{Dual}} > e_{\text{Otto}}`, fallback: 'Combines V=c pressure rise (rp) and P=c cut-off (rc) in one formula' },
      'pp-gc-dual-qa': { latex: String.raw`Q_{AT} = \underbrace{mC_v(T_3 - T_2)}_{Q_{AV}\;(V=c)} + \underbrace{mC_p(T_4 - T_3)}_{Q_{AP}\;(P=c)}`, fallback: 'Split combustion adds Cv heat at constant V then Cp heat at constant P' },
      'pp-gc-stirling-e': { latex: String.raw`\text{Ideal internal regenerator} \implies e_{\text{Stirling}} = e_{\text{Ericsson}} = 1 - \frac{T_L}{T_H}`, fallback: 'Perfect regeneration lets external-combustion cycles match Carnot' },
      'pp-gc-brayton-tp': { latex: String.raw`\frac{T_2}{T_1} = \left(\frac{P_2}{P_1}\right)^{\frac{k - 1}{k}} = \left(\frac{P_3}{P_4}\right)^{\frac{k - 1}{k}} = \frac{T_3}{T_4}`, fallback: 'Compressor and turbine share identical pressure ratio rp in ideal Brayton' },
      'pp-gc-brayton-e': { latex: String.raw`e_{\text{Brayton}} = 1 - \frac{T_1}{T_2} = 1 - \frac{1}{r_p^{(k - 1)/k}}`, fallback: 'Ideal cold-air Brayton efficiency depends strictly on pressure ratio rp' },
      'pp-gc-brayton-opt': { latex: String.raw`\frac{d W_{\text{net}}}{d T_2} = 0 \implies T_2 = \sqrt{T_1 T_3} = T_4`, fallback: 'Maximum net work occurs when compressor exit temp equals turbine exit temp' },
      'pp-gc-bwr': { latex: String.raw`BWR = \frac{W_c}{W_t} = \frac{T_2 - T_1}{T_3 - T_4} = \frac{T_1}{T_4}\quad(\text{ideal})`, fallback: 'Fraction of gross turbine work consumed internally to drive the compressor' }
    },
    notes: {
      'pp-fm-gamma': { intuition: 'Specific weight γ multiplies density ρ by gravity g; water is 9.81 kN/m³ = 9810 N/m³.', trap: 'Do not mix N/m³ with kN/m³ when dividing pressure P (Pa vs. kPa) by γ.' },
      'pp-fm-visc-dyn': { intuition: 'Measures internal sticky resistance to shearing flow between fluid layers.', trap: 'Gas viscosity INCREASES with temperature, whereas liquid viscosity DECREASES.' },
      'pp-fm-visc-kin': { intuition: 'Ratio of viscous force to inertial mass; appears directly in Reynolds number Re = vD/μ_k.', trap: 'Convert centistokes (cSt) to m²/s by multiplying by 10⁻⁶.' },
      'pp-fm-bubble': { intuition: 'A hollow soap bubble in air has both an inner and outer liquid-air interface, doubling surface tension force.', trap: 'Use PR/4 for a soap bubble, NOT PR/2.' },
      'pp-fm-droplet': { intuition: 'A liquid droplet in air (or an air bubble underwater) has only a single liquid-gas boundary.', trap: 'R is the radius (half the diameter D); using D without halving gives 2× error.' },
      'pp-fm-capillary': { intuition: 'Narrower tubes pull wetting liquids higher (h ∝ 1/d). Non-wetting mercury (θ > 90°) drops below the surface.', trap: 'Denominator uses tube DIAMETER d (with 4 in numerator), or radius r (with 2 in numerator).' },
      'pp-fm-hydro-p': { intuition: 'Pascal\'s law guarantees equal pressure at identical depths in any connected static liquid.', trap: 'Add γh going DOWN, subtract γh going UP; for compressible gas use ∫dP/(ρg) = −Δh.' },
      'pp-fm-buoyancy': { intuition: 'Buoyant force depends strictly on the displaced fluid volume V_d and surrounding fluid specific weight γ—not on the object\'s own material.', trap: 'Use the FLUID\'s specific weight γ, not the submerged object\'s weight.' },
      'pp-fm-float': { intuition: 'A floating ship or iceberg sinks just deep enough to displace a fluid mass equal to its own total mass.', trap: 'Valid ONLY when floating (SG_body ≤ SG_fluid); if SG_body > SG_fluid the object sinks 100%.' },
      'pp-fm-plane-f': { intuition: 'Total hydrostatic force on any flat gate equals the pressure at its geometric center CG multiplied by area.', trap: 'Use vertical centroid depth h̄ (NOT slant distance ȳ) to compute force magnitude F.' },
      'pp-fm-plane-cp': { intuition: 'Because pressure grows linearly with depth, the bottom half of a gate carries more load, pushing CP below CG.', trap: 'For an inclined plane, use slant centroid distance ȳ = h̄/sin θ in e = Ig/(Ap·ȳ).' },
      'pp-fm-curved-fy': { intuition: 'Avoid integrating along curves—simply calculate the weight of liquid sitting vertically above the curved surface.', trap: 'If liquid is UNDER the curved gate, Fy points UPWARD with the same magnitude γV_d of the imaginary column.' },
      'pp-fm-curved-res': { intuition: 'For a circular-arc gate, the resultant force line of action ALWAYS passes directly through the circle\'s center of curvature.', trap: 'Compute Fx on the flat vertical projection first, then combine with Fy = γVd.' },
      'pp-fm-continuity': { intuition: 'Steady mass flow entering section 1 equals mass flow leaving section 2; narrowing a pipe speeds up the fluid.', trap: 'Only drop ρ1 = ρ2 for incompressible liquids or low-Mach (< 0.3) gas flows.' },
      'pp-fm-bernoulli': { intuition: 'Tracks total mechanical energy per unit weight (head in meters). EGL always sits above HGL by velocity head v²/2g.', trap: 'Add pump head on the LEFT (upstream) and head loss hL or turbine head on the RIGHT (downstream).' },
      'pp-fm-reynolds': { intuition: 'Predicts whether pipe flow stays smooth and layered (laminar) or chaotic and mixing (turbulent).', trap: 'Always use pipe DIAMETER D (not radius r) in Re = ρvD/μ_d.' },
      'pp-fm-darcy': { intuition: 'Friction head loss grows with the square of velocity and inversely with diameter (for fixed Q, hL ∝ 1/D⁵).', trap: 'For laminar circular pipe flow, Darcy f = 64/Re; watch Darcy f = 4 × Fanning f_f.' },
      'pp-fm-minor': { intuition: 'Sudden expansions, bends, and partially closed valves dissipate eddies proportional to local velocity head.', trap: 'In short pipelines with many fittings, minor losses can exceed major pipe friction.' },
      'pp-fm-orifice-v': { intuition: 'Torricelli\'s theorem: an ideal jet exits at the exact same speed as an object dropped freely through height h.', trap: 'Use Cv (velocity coeff.) for jet speed, and Cd = Cv·Cc for discharge Q.' },
      'pp-fm-orifice-q': { intuition: 'Jet contracts slightly past a sharp orifice (vena contracta), so actual flow is reduced by Cd ≈ 0.60–0.65.', trap: 'Use actual orifice area Ao with Cd; ideal frictionless nozzle sets Cd = 1.' },
      'pp-fm-weir-rect': { intuition: 'Open-channel flow measurement over a flat horizontal rectangular notch.', trap: 'Do not confuse rectangular weir (h^3/2) with V-notch triangular weir (h^5/2).' },
      'pp-fm-weir-tri': { intuition: 'V-notch weirs give far more accurate readings at very low flow rates because head h rises sharply.', trap: 'Exponent on head is 5/2 (2.5), NOT 3/2.' },
      'pp-fm-drain': { intuition: 'Because head h drops as a tank empties, outflow slows down—a cylindrical tank takes TWICE as long to empty as at constant initial flow.', trap: 'Keep area A(h) inside the integral whenever tank cross-section varies with depth (cones, spheres).' },
      'pp-fm-drag': { intuition: 'Drag scales with velocity squared, making aerodynamic streamlining critical at high speeds.', trap: 'Use C_d = 1 when not specified; notice γ/(2g) is identically ½ρ.' },
      'pp-fm-mach': { intuition: 'Once flow exceeds M = 0.3, compressibility can no longer be ignored; at M = 1 shock waves form.', trap: 'Sound speed c changes with local temperature—a plane at fixed speed has higher Mach at cold high altitude.' },
      'pp-fm-sound': { intuition: 'Sound travels faster in hotter gases and lighter gases (larger R). At 300 K in air, c ≈ 347 m/s.', trap: 'Do NOT omit the 1000 factor when R is entered in kJ/(kg·K) (use 1000×0.287 = 287 J/kg·K).' },
      'pp-fm-stag-t': { intuition: 'Stagnation temperature T0 is the temperature reached if moving gas is brought adiabatically to rest.', trap: 'Always use absolute temperature T (K or °R), and remember 2000 in v²/(2000 Cp) for SI kJ/kg·K.' },
      'pp-fm-stag-p': { intuition: 'Total (stagnation) pressure is measured by a Pitot tube facing directly into an isentropic flow.', trap: 'Requires absolute static pressure P; stays constant through an isentropic nozzle until a shock wave hits.' },
      'pp-fm-stag-rho': { intuition: 'Gives the compressible density increase at a stagnation point.', trap: 'Exponent is 1/(k − 1), NOT k/(k − 1) (which is for pressure).' },
      'pp-fm-choked-t': { intuition: 'At a sonic nozzle throat (M = 1), air temperature drops to 83.33% of chamber temperature T0.', trap: 'Valid only at the choked sonic throat (M = 1).' },
      'pp-fm-choked-p': { intuition: 'Once downstream pressure falls below Pc (0.5283 P0 for air), the throat is choked and mass flow hits its absolute maximum.', trap: 'Lowering receiver pressure below Pc does NOT increase mass flow through a converging nozzle.' },
      'pp-fm-choked-rho': { intuition: 'Throat density at M = 1 fixes the choked mass flow rate ṁ_max = ρ_c A_c c_c.', trap: 'Exponent is 1/(k − 1) (= 2.5 for air k = 1.4).' },
      'pp-gc-vd': { intuition: 'Total volume swept as the piston travels once from Bottom Dead Center (BDC) to Top Dead Center (TDC).', trap: 'Multiply by number of cylinders n_c to get total engine displacement.' },
      'pp-gc-rk': { intuition: 'Higher compression ratio extracts more expansion work and improves thermal efficiency.', trap: 'Enter clearance c as a decimal (e.g. 8% clearance -> c = 0.08 -> rk = 13.5).' },
      'pp-gc-mep': { intuition: 'Lets you compare specific work output of engines of completely different sizes independently of displacement.', trap: 'Keep consistent units: W_net in kJ and V_d in m³ yield MEP directly in kPa.' },
      'pp-gc-t2': { intuition: 'Computes compression exit temperature for Otto, Diesel, and Dual air-standard cycles.', trap: 'T1 MUST be absolute (K or °R); high T2 in diesels enables auto-ignition without spark plugs.' },
      'pp-gc-otto-e': { intuition: 'Models spark-ignition gasoline engines (typical rk = 8–11, limited by fuel knock).', trap: 'Exponent is (k − 1), NOT (k − 1)/k (which is for Brayton pressure ratio rp).' },
      'pp-gc-otto-qa': { intuition: 'Rapid spark combustion occurs near TDC while volume barely changes, so heat addition uses Cv.', trap: 'Use Cv (0.718 kJ/kg·K for air), NOT Cp.' },
      'pp-gc-diesel-rc': { intuition: 'Fuel injection continues past TDC until state 3, shortening the remaining isentropic expansion ratio re = rk/rc.', trap: 'Always verify V3/V2 = T3/T2 along the constant-pressure combustion leg (2→3).' },
      'pp-gc-diesel-e': { intuition: 'Although the cut-off bracket lowers efficiency at the SAME rk, real diesels beat gasoline engines because they run much higher rk (16–22).', trap: 'Use Cp for Diesel heat addition QA (P = c) and Cv for heat rejection QR (V = c).' },
      'pp-gc-dual-e': { intuition: 'Modern high-speed diesels burn part of fuel at constant volume (rp) and the rest at constant pressure (rc).', trap: 'Remember the ranking flip: same rk -> Otto > Dual > Diesel; same P_max/T_max -> Diesel > Dual > Otto.' },
      'pp-gc-dual-qa': { intuition: 'Combustion spans two distinct legs: 2→3 at V = c (Cv) followed by 3→4 at P = c (Cp).', trap: 'State numbering shifts by +1 compared to Otto/Diesel: heat rejection is 5→1 (not 4→1).' },
      'pp-gc-stirling-e': { intuition: 'External-combustion cycles with ideal regenerators store heat internally between hot and cold legs to match Carnot efficiency.', trap: 'Requires absolute temperatures TH and TL (K or °R).' },
      'pp-gc-brayton-tp': { intuition: 'Because compressor and turbine work between the exact same two isobars (P2 = P3, P4 = P1), their temperature ratios are identical.', trap: 'Exponent on pressure ratio rp is (k − 1)/k (0.2857 for air), NOT (k − 1).' },
      'pp-gc-brayton-e': { intuition: 'Increasing compressor pressure ratio rp steadily raises ideal simple Brayton thermal efficiency.', trap: 'Do not confuse pressure ratio rp with volume compression ratio rk.' },
      'pp-gc-brayton-opt': { intuition: 'Raising rp too high shrinks (T3 − T2) and collapses net work to zero; peak net work occurs right at T2 = T4 = √(T1·T3).', trap: 'T2 = √(T1·T3) maximizes NET WORK, NOT thermal efficiency.' },
      'pp-gc-bwr': { intuition: 'Compressing a compressible gas absorbs huge work compared to pumping incompressible liquid water in a Rankine plant.', trap: 'High BWR means poor compressor efficiency can wipe out a gas turbine\'s net output completely.' }
    },
    examples: {
      'pp-fm-gamma': { prompt: 'Mercury has ρ = 13,600 kg/m³. Find its specific weight γ in kN/m³.', given: [['ρ', '13,600 kg/m³'], ['g', '9.81 m/s²']], steps: [String.raw`\gamma = 13,600(9.81) = 133,416\text{ N/m}^3 = 133.4\text{ kN/m}^3`], results: [{ label: 'γ', text: '133.4 kN/m³' }] },
      'pp-fm-visc-dyn': { prompt: 'Shear stress τ = 4 Pa produces velocity gradient dv/dy = 50 s⁻¹. Find μ_d.', given: [['F/A', '4 Pa'], ['dv/dy', '50 s⁻¹']], steps: [String.raw`\mu_d = \frac{4}{50} = 0.08\text{ Pa}\cdot\text{s}`], results: [{ label: 'μ_d', text: '0.08 Pa·s' }] },
      'pp-fm-visc-kin': { prompt: 'Oil has μ_d = 0.08 Pa·s and ρ = 800 kg/m³. Find μ_k.', given: [['μ_d', '0.08'], ['ρ', '800']], steps: [String.raw`\mu_k = \frac{0.08}{800} = 1.0 \times 10^{-4}\text{ m}^2/\text{s}`], results: [{ label: 'μ_k', text: '1.0×10⁻⁴ m²/s' }] },
      'pp-fm-bubble': { prompt: 'Soap bubble of radius R = 0.02 m has σ = 0.03 N/m. Find excess internal pressure P.', given: [['σ', '0.03 N/m'], ['R', '0.02 m']], steps: [String.raw`P = \frac{4\sigma}{R} = \frac{4(0.03)}{0.02} = 6.0\text{ Pa}`], results: [{ label: 'Pressure P', text: '6.0 Pa' }] },
      'pp-fm-droplet': { prompt: 'Water droplet of radius R = 0.001 m has σ = 0.073 N/m. Find excess pressure P.', given: [['σ', '0.073 N/m'], ['R', '0.001 m']], steps: [String.raw`P = \frac{2\sigma}{R} = \frac{2(0.073)}{0.001} = 146\text{ Pa}`], results: [{ label: 'Pressure P', text: '146 Pa' }] },
      'pp-fm-capillary': { prompt: 'Find capillary rise of water (σ = 0.073 N/m, θ = 0°) in a d = 2 mm tube.', given: [['σ', '0.073'], ['γ', '9810'], ['d', '0.002 m']], steps: [String.raw`h = \frac{4(0.073)(1)}{9810(0.002)} = 0.0149\text{ m} = 14.9\text{ mm}`], results: [{ label: 'Rise h', text: '14.9 mm' }] },
      'pp-fm-hydro-p': { prompt: 'Find gage pressure 10 m below open water surface (γ = 9.81 kN/m³).', given: [['γ', '9.81 kN/m³'], ['h', '10 m']], steps: [String.raw`P_{\text{gage}} = 9.81(10) = 98.1\text{ kPa}`], results: [{ label: 'P_gage', text: '98.1 kPa' }] },
      'pp-fm-buoyancy': { prompt: 'Submerged block displaces 0.25 m³ of water. Find buoyant force F_b.', given: [['γ', '9.81 kN/m³'], ['Vd', '0.25 m³']], steps: [String.raw`F_b = 9.81(0.25) = 2.45\text{ kN}`], results: [{ label: 'F_b', text: '2.45 kN' }] },
      'pp-fm-float': { prompt: 'Iceberg (SG = 0.92) floats in seawater (SG = 1.03). Find fraction submerged.', given: [['SG_b', '0.92'], ['SG_f', '1.03']], steps: [String.raw`\frac{V_{\text{sub}}}{V_{\text{body}}} = \frac{0.92}{1.03} = 89.3\%`], results: [{ label: 'Submerged', text: '89.3%' }] },
      'pp-fm-plane-f': { prompt: 'Vertical 2 m × 3 m gate has top edge at water surface (h̄ = 1.5 m). Find F.', given: [['γ', '9.81'], ['h̄', '1.5 m'], ['Ap', '6 m²']], steps: [String.raw`F = 9.81(1.5)(6) = 88.29\text{ kN}`], results: [{ label: 'Force F', text: '88.29 kN' }] },
      'pp-fm-plane-cp': { prompt: 'Same vertical 2 m × 3 m gate (Ig = 2·3³/12 = 4.5 m⁴, Ap = 6, ȳ = 1.5 m). Find e.', given: [['Ig', '4.5 m⁴'], ['Ap ȳ', '9 m³']], steps: [String.raw`e = \frac{4.5}{6(1.5)} = 0.5\text{ m}\;\;(y_p = 1.5 + 0.5 = 2.0\text{ m})`], results: [{ label: 'e / yp', text: '0.5 m / 2.0 m' }] },
      'pp-fm-curved-fy': { prompt: 'Water volume directly above a curved gate is Vd = 4 m³. Find vertical force Fy.', given: [['γ', '9.81 kN/m³'], ['Vd', '4 m³']], steps: [String.raw`F_y = 9.81(4) = 39.24\text{ kN}`], results: [{ label: 'Fy', text: '39.24 kN' }] },
      'pp-fm-curved-res': { prompt: 'Curved gate has Fx = 30 kN and Fy = 40 kN. Find resultant F.', given: [['Fx', '30 kN'], ['Fy', '40 kN']], steps: [String.raw`F = \sqrt{30^2 + 40^2} = 50\text{ kN}`], results: [{ label: 'Resultant F', text: '50 kN' }] },
      'pp-fm-continuity': { prompt: 'Water flows at 2 m/s in a 0.2 m² pipe narrowing to 0.05 m². Find v2.', given: [['A1 v1', '0.4 m³/s'], ['A2', '0.05 m²']], steps: [String.raw`v_2 = \frac{0.2(2)}{0.05} = 8\text{ m/s}`], results: [{ label: 'v2', text: '8 m/s' }] },
      'pp-fm-bernoulli': { prompt: 'Horizontal frictionless pipe drops pressure head by 2 m from rest (v1 = 0). Find v2.', given: [['Δ(P/γ)', '2 m']], steps: [String.raw`v_2 = \sqrt{2(9.81)(2)} = 6.26\text{ m/s}`], results: [{ label: 'v2', text: '6.26 m/s' }] },
      'pp-fm-reynolds': { prompt: 'Water (μ_k = 10⁻⁶ m²/s) flows at 1 m/s in a D = 0.05 m pipe. Find Re.', given: [['v', '1 m/s'], ['D', '0.05 m'], ['μ_k', '10⁻⁶']], steps: [String.raw`Re = \frac{1(0.05)}{10^{-6}} = 50,000\text{ (turbulent)}`], results: [{ label: 'Re', text: '50,000 (Turbulent)' }] },
      'pp-fm-darcy': { prompt: 'Water flows at 2 m/s through 100 m of 0.1 m pipe (f = 0.02). Find hL.', given: [['f', '0.02'], ['L/D', '1000'], ['v', '2']], steps: [String.raw`h_L = 0.02(1000)\frac{2^2}{2(9.81)} = 4.08\text{ m}`], results: [{ label: 'hL', text: '4.08 m' }] },
      'pp-fm-minor': { prompt: 'Globe valve (K = 10) sits in a pipe with v = 2 m/s. Find minor head loss h_m.', given: [['K', '10'], ['v²/2g', '0.204 m']], steps: [String.raw`h_m = 10\left(\frac{2^2}{2(9.81)}\right) = 2.04\text{ m}`], results: [{ label: 'h_m', text: '2.04 m' }] },
      'pp-fm-orifice-v': { prompt: 'Orifice (Cv = 0.98) sits 5 m below water surface. Find jet velocity v.', given: [['Cv', '0.98'], ['h', '5 m']], steps: [String.raw`v = 0.98\sqrt{2(9.81)(5)} = 9.71\text{ m/s}`], results: [{ label: 'v', text: '9.71 m/s' }] },
      'pp-fm-orifice-q': { prompt: 'Orifice (Cd = 0.62, Ao = 0.01 m²) sits 5 m deep. Find discharge Q.', given: [['Cd', '0.62'], ['Ao', '0.01'], ['h', '5 m']], steps: [String.raw`Q = 0.62(0.01)\sqrt{2(9.81)(5)} = 0.0614\text{ m}^3/\text{s}`], results: [{ label: 'Q', text: '0.0614 m³/s' }] },
      'pp-fm-weir-rect': { prompt: 'Rectangular weir (Cd = 1.84, L = 2 m) has head h = 0.25 m. Find Q_w.', given: [['Cd', '1.84'], ['L', '2 m'], ['h', '0.25 m']], steps: [String.raw`Q_w = 1.84(2)(0.25)^{3/2} = 3.68(0.125) = 0.46\text{ m}^3/\text{s}`], results: [{ label: 'Q_w', text: '0.46 m³/s' }] },
      'pp-fm-weir-tri': { prompt: 'V-notch weir (Cd = 1.4) runs at head h = 0.5 m. Find Q_w.', given: [['Cd', '1.4'], ['h', '0.5 m']], steps: [String.raw`Q_w = 1.4(0.5)^{5/2} = 1.4(0.1768) = 0.247\text{ m}^3/\text{s}`], results: [{ label: 'Q_w', text: '0.247 m³/s' }] },
      'pp-fm-drain': { prompt: 'Cylindrical tank (A = 2 m², Q = 0.04√h) drains from h1 = 4 m to h2 = 0. Find time t.', given: [['A', '2 m²'], ['Q', '0.04√h']], steps: [String.raw`t = \int_0^4 \frac{2\,dh}{0.04\sqrt{h}} = 50\big[2\sqrt{h}\big]_0^4 = 200\text{ s}`], results: [{ label: 'Time t', text: '200 s' }] },
      'pp-fm-drag': { prompt: 'Flat sign (Ap = 2 m², Cd = 1.2) faces air (γ = 11.8 N/m³) at 20 m/s. Find drag F_d.', given: [['Cd', '1.2'], ['γ', '11.8'], ['Ap', '2'], ['v', '20']], steps: [String.raw`F_d = 1.2(11.8)(2)\frac{20^2}{2(9.81)} = 577.4\text{ N}`], results: [{ label: 'F_d', text: '577 N' }] },
      'pp-fm-mach': { prompt: 'Aircraft flies at 510 m/s where speed of sound is 340 m/s. Find Mach number.', given: [['v', '510 m/s'], ['c', '340 m/s']], steps: [String.raw`M = \frac{510}{340} = 1.50\text{ (supersonic)}`], results: [{ label: 'Mach M', text: '1.50' }] },
      'pp-fm-sound': { prompt: 'Find speed of sound in air at 300 K (k = 1.4, R = 0.287 kJ/kg·K).', given: [['k', '1.4'], ['R', '0.287'], ['T', '300 K']], steps: [String.raw`c = \sqrt{1000(1.4)(0.287)(300)} = 347.2\text{ m/s}`], results: [{ label: 'Speed c', text: '347.2 m/s' }] },
      'pp-fm-stag-t': { prompt: 'Air (k = 1.4) flows at M = 2 and static T = 250 K. Find stagnation T0.', given: [['T', '250 K'], ['M', '2'], ['k', '1.4']], steps: [String.raw`T_0 = 250\big(1 + 0.2(2^2)\big) = 250(1.8) = 450\text{ K}`], results: [{ label: 'T0', text: '450 K' }] },
      'pp-fm-stag-p': { prompt: 'Air (k = 1.4) flows at M = 1 with static P = 100 kPa. Find stagnation P0.', given: [['P', '100 kPa'], ['M', '1'], ['k', '1.4']], steps: [String.raw`P_0 = 100(1.2)^{3.5} = 189.3\text{ kPa}`], results: [{ label: 'P0', text: '189.3 kPa' }] },
      'pp-fm-stag-rho': { prompt: 'Air (k = 1.4) has T0/T = 1.2 and static ρ = 1.0 kg/m³. Find stagnation ρ0.', given: [['T0/T', '1.2'], ['ρ', '1.0']], steps: [String.raw`\rho_0 = 1.0(1.2)^{2.5} = 1.577\text{ kg/m}^3`], results: [{ label: 'ρ0', text: '1.577 kg/m³' }] },
      'pp-fm-choked-t': { prompt: 'Air (k = 1.4) enters a choked nozzle at T0 = 600 K. Find throat Tc.', given: [['T0', '600 K'], ['k', '1.4']], steps: [String.raw`T_c = 600\left(\frac{2}{2.4}\right) = 500\text{ K}`], results: [{ label: 'Tc', text: '500 K' }] },
      'pp-fm-choked-p': { prompt: 'Air (k = 1.4) enters a choked nozzle at P0 = 500 kPa. Find throat Pc.', given: [['P0', '500 kPa'], ['k', '1.4']], steps: [String.raw`P_c = 500(0.8333)^{3.5} = 264.1\text{ kPa}`], results: [{ label: 'Pc', text: '264.1 kPa' }] },
      'pp-fm-choked-rho': { prompt: 'Air (k = 1.4) enters a choked nozzle at ρ0 = 5.0 kg/m³. Find throat ρc.', given: [['ρ0', '5.0 kg/m³'], ['k', '1.4']], steps: [String.raw`\rho_c = 5.0(0.8333)^{2.5} = 3.17\text{ kg/m}^3`], results: [{ label: 'ρc', text: '3.17 kg/m³' }] },
      'pp-gc-vd': { prompt: 'Cylinder has bore D = 0.10 m and stroke L = 0.12 m. Find V_d.', given: [['D', '0.10 m'], ['L', '0.12 m']], steps: [String.raw`V_d = \frac{\pi}{4}(0.10^2)(0.12) = 9.42 \times 10^{-4}\text{ m}^3 = 0.942\text{ L}`], results: [{ label: 'V_d', text: '0.942 L' }] },
      'pp-gc-rk': { prompt: 'Engine has fractional clearance c = 10% (0.10). Find compression ratio rk.', given: [['c', '0.10']], steps: [String.raw`r_k = \frac{1 + 0.10}{0.10} = 11`], results: [{ label: 'rk', text: '11' }] },
      'pp-gc-mep': { prompt: 'Cycle produces W_net = 0.8 kJ with displacement V_d = 0.001 m³. Find MEP.', given: [['W_net', '0.8 kJ'], ['V_d', '0.001 m³']], steps: [String.raw`MEP = \frac{0.8}{0.001} = 800\text{ kPa}`], results: [{ label: 'MEP', text: '800 kPa' }] },
      'pp-gc-t2': { prompt: 'Air at T1 = 300 K is compressed at rk = 9 (k = 1.4). Find T2.', given: [['T1', '300 K'], ['rk', '9'], ['k', '1.4']], steps: [String.raw`T_2 = 300(9)^{0.4} = 722.5\text{ K}`], results: [{ label: 'T2', text: '722.5 K' }] },
      'pp-gc-otto-e': { prompt: 'Find ideal Otto efficiency for rk = 8 and k = 1.4.', given: [['rk', '8'], ['k', '1.4']], steps: [String.raw`e_{\text{Otto}} = 1 - \frac{1}{8^{0.4}} = 56.47\%`], results: [{ label: 'e_Otto', text: '56.47%' }] },
      'pp-gc-otto-qa': { prompt: '1 kg air (Cv = 0.718) heats at V = c from 700 K to 2100 K. Find QA.', given: [['m', '1 kg'], ['Cv', '0.718'], ['ΔT', '1400 K']], steps: [String.raw`Q_A = 1(0.718)(1400) = 1,005.2\text{ kJ}`], results: [{ label: 'QA', text: '1,005 kJ' }] },
      'pp-gc-diesel-rc': { prompt: 'Diesel engine has rk = 18 and cut-off ratio rc = 2.25. Find expansion ratio re.', given: [['rk', '18'], ['rc', '2.25']], steps: [String.raw`r_e = \frac{18}{2.25} = 8`], results: [{ label: 're', text: '8' }] },
      'pp-gc-diesel-e': { prompt: 'Diesel cycle has rk = 16, rc = 2, k = 1.4. Find ideal efficiency.', given: [['rk', '16'], ['rc', '2'], ['k', '1.4']], steps: [String.raw`e_{\text{Diesel}} = 1 - \frac{1}{16^{0.4}}\left[\frac{2^{1.4} - 1}{1.4(1)}\right] = 61.38\%`], results: [{ label: 'e_Diesel', text: '61.38%' }] },
      'pp-gc-dual-e': { prompt: 'Dual cycle has rk = 16, rp = 1.5, rc = 2, k = 1.4. Find ideal efficiency.', given: [['rk', '16'], ['rp', '1.5'], ['rc', '2']], steps: [String.raw`e_{\text{Dual}} = 1 - 0.3299\left[\frac{1.5(2^{1.4}) - 1}{0.5 + 1.4(1.5)(1)}\right] = 62.4\%`], results: [{ label: 'e_Dual', text: '62.4%' }] },
      'pp-gc-dual-qa': { prompt: '1 kg air heats from 800→1200 K at V=c, then 1200→1800 K at P=c. Find Q_AT.', given: [['Cv, Cp', '0.718, 1.005'], ['ΔT_V, ΔT_P', '400, 600 K']], steps: [String.raw`Q_{AT} = 0.718(400) + 1.005(600) = 287.2 + 603.0 = 890.2\text{ kJ}`], results: [{ label: 'Q_AT', text: '890.2 kJ' }] },
      'pp-gc-stirling-e': { prompt: 'Ideal Stirling engine runs between 900 K and 300 K. Find efficiency.', given: [['TH', '900 K'], ['TL', '300 K']], steps: [String.raw`e = 1 - \frac{300}{900} = 66.67\%`], results: [{ label: 'e', text: '66.67%' }] },
      'pp-gc-brayton-tp': { prompt: 'Ideal Brayton takes air at T1 = 300 K with rp = 8 (k = 1.4). Find T2.', given: [['T1', '300 K'], ['rp', '8']], steps: [String.raw`T_2 = 300(8)^{0.4/1.4} = 543.4\text{ K}`], results: [{ label: 'T2', text: '543.4 K' }] },
      'pp-gc-brayton-e': { prompt: 'Ideal Brayton cycle has rp = 8 and k = 1.4. Find thermal efficiency.', given: [['rp', '8'], ['k', '1.4']], steps: [String.raw`e_{\text{Brayton}} = 1 - \frac{1}{8^{0.4/1.4}} = 44.80\%`], results: [{ label: 'e_Brayton', text: '44.80%' }] },
      'pp-gc-brayton-opt': { prompt: 'Brayton runs between T1 = 300 K and T3 = 1200 K. Find T2 for max net work.', given: [['T1', '300 K'], ['T3', '1200 K']], steps: [String.raw`T_2 = \sqrt{300 \times 1200} = 600\text{ K}`], results: [{ label: 'Optimum T2', text: '600 K' }] },
      'pp-gc-bwr': { prompt: 'Gas turbine develops W_t = 500 kW while compressor draws W_c = 220 kW. Find BWR.', given: [['W_c', '220 kW'], ['W_t', '500 kW']], steps: [String.raw`BWR = \frac{220}{500} = 0.44 = 44\%`], results: [{ label: 'BWR', text: '44%' }] }
    },
    drills: {
      'pp-fm-gamma': { prompt: String.raw`\gamma = \frac{W}{V} = \boxed{?}`, answer: String.raw`\rho g`, distractors: [String.raw`\rho / g`, String.raw`mg`, String.raw`1/\rho`] },
      'pp-fm-visc-dyn': { prompt: String.raw`\mu_d = \frac{F/A}{\boxed{?}}`, answer: String.raw`dv/dy`, distractors: [String.raw`\rho`, String.raw`v^2/2g`, String.raw`Q/A`] },
      'pp-fm-visc-kin': { prompt: String.raw`\mu_k = \frac{\mu_d}{\boxed{?}}`, answer: String.raw`\rho`, distractors: [String.raw`\gamma`, String.raw`g`, String.raw`v`] },
      'pp-fm-bubble': { prompt: String.raw`\text{Soap bubble (2 surfaces):}\quad \sigma = \frac{PR}{\boxed{?}}`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`8`, String.raw`1`] },
      'pp-fm-droplet': { prompt: String.raw`\text{Liquid droplet (1 surface):}\quad \sigma = \frac{PR}{\boxed{?}}`, answer: String.raw`2`, distractors: [String.raw`4`, String.raw`8`, String.raw`\pi`] },
      'pp-fm-capillary': { prompt: String.raw`h = \frac{\boxed{?}\,\sigma\cos\theta}{\gamma d}`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`1`, String.raw`8`] },
      'pp-fm-hydro-p': { prompt: String.raw`P = P_o \pm \boxed{?}`, answer: String.raw`\gamma h`, distractors: [String.raw`\rho h`, String.raw`\frac{1}{2}\gamma h^2`, String.raw`gh`] },
      'pp-fm-buoyancy': { prompt: String.raw`\text{Archimedes buoyant force:}\quad F_b = \boxed{?}`, answer: String.raw`\gamma V_d`, distractors: [String.raw`\rho V_d`, String.raw`\gamma \bar{h} A_p`, String.raw`mg`] },
      'pp-fm-float': { prompt: String.raw`\frac{V_{\text{sub}}}{V_{\text{body}}} = \frac{SG_{\text{body}}}{\boxed{?}}`, answer: String.raw`SG_{\text{fluid}}`, distractors: [String.raw`1`, String.raw`g`, String.raw`F_b`] },
      'pp-fm-plane-f': { prompt: String.raw`F = \gamma\,\boxed{?}\,A_p`, answer: String.raw`\bar{h}`, distractors: [String.raw`\bar{y}`, String.raw`e`, String.raw`h_p`] },
      'pp-fm-plane-cp': { prompt: String.raw`e = \frac{I_g}{\boxed{?}}`, answer: String.raw`A_p \bar{y}`, distractors: [String.raw`A_p \bar{y}^2`, String.raw`\gamma \bar{h}`, String.raw`A_p / \bar{y}`] },
      'pp-fm-curved-fy': { prompt: String.raw`\text{Curved surface vertical force:}\quad F_y = \boxed{?}`, answer: String.raw`\gamma V_d`, distractors: [String.raw`\gamma \bar{h} A_p`, String.raw`\rho V_d`, String.raw`\gamma A_p`] },
      'pp-fm-curved-res': { prompt: String.raw`F = \sqrt{\boxed{?}}`, answer: String.raw`F_x^2 + F_y^2`, distractors: [String.raw`F_x + F_y`, String.raw`F_x^2 - F_y^2`, String.raw`F_x F_y`] },
      'pp-fm-continuity': { prompt: String.raw`\text{Steady continuity:}\quad \rho_1 A_1 v_1 = \boxed{?}`, answer: String.raw`\rho_2 A_2 v_2`, distractors: [String.raw`P_2 A_2 v_2`, String.raw`\gamma_2 A_2 v_2`, String.raw`0`] },
      'pp-fm-bernoulli': { prompt: String.raw`\text{Velocity head} = \frac{v^2}{\boxed{?}}`, answer: String.raw`2g`, distractors: [String.raw`g`, String.raw`2\gamma`, String.raw`2\rho`] },
      'pp-fm-reynolds': { prompt: String.raw`Re = \frac{\rho v D}{\boxed{?}}`, answer: String.raw`\mu_d`, distractors: [String.raw`\mu_k`, String.raw`g`, String.raw`\gamma`] },
      'pp-fm-darcy': { prompt: String.raw`\text{Laminar circular pipe Darcy } f = \frac{\boxed{?}}{Re}`, answer: String.raw`64`, distractors: [String.raw`16`, String.raw`32`, String.raw`128`] },
      'pp-fm-minor': { prompt: String.raw`\text{Minor fitting head loss:}\quad h_m = K\,\boxed{?}`, answer: String.raw`\frac{v^2}{2g}`, distractors: [String.raw`\frac{L}{D}`, String.raw`\frac{P}{\gamma}`, String.raw`2gh`] },
      'pp-fm-orifice-v': { prompt: String.raw`v = C_v\sqrt{\boxed{?}}`, answer: String.raw`2gh`, distractors: [String.raw`gh`, String.raw`2g/h`, String.raw`\gamma h`] },
      'pp-fm-orifice-q': { prompt: String.raw`Q = C_d\,\boxed{?}\,\sqrt{2gh}`, answer: String.raw`A_o`, distractors: [String.raw`L`, String.raw`h`, String.raw`\gamma`] },
      'pp-fm-weir-rect': { prompt: String.raw`\text{Rectangular weir:}\quad Q_w = C_d L h^{\boxed{?}}`, answer: String.raw`3/2`, distractors: [String.raw`5/2`, String.raw`1/2`, String.raw`2`] },
      'pp-fm-weir-tri': { prompt: String.raw`\text{Triangular weir:}\quad Q_w = C_d h^{\boxed{?}}`, answer: String.raw`5/2`, distractors: [String.raw`3/2`, String.raw`1/2`, String.raw`2`] },
      'pp-fm-drain': { prompt: String.raw`\text{Tank draining time:}\quad t = \int_{h_1}^{h_2}\frac{\boxed{?}}{Q_w}`, answer: String.raw`dV`, distractors: [String.raw`dh`, String.raw`dA`, String.raw`dv`] },
      'pp-fm-drag': { prompt: String.raw`F_d = C_d \gamma A_p\,\boxed{?}`, answer: String.raw`\frac{v^2}{2g}`, distractors: [String.raw`\frac{v}{2g}`, String.raw`2gh`, String.raw`\frac{v^2}{g}`] },
      'pp-fm-mach': { prompt: String.raw`M = \frac{\boxed{?}}{c}`, answer: String.raw`v`, distractors: [String.raw`P`, String.raw`T`, String.raw`a`] },
      'pp-fm-sound': { prompt: String.raw`\text{SI speed of sound:}\quad c = \sqrt{\boxed{?}\,kRT}`, answer: String.raw`1000`, distractors: [String.raw`1`, String.raw`2000`, String.raw`9.81`] },
      'pp-fm-stag-t': { prompt: String.raw`\frac{T_0}{T} = 1 + \frac{k - 1}{\boxed{?}}M^2`, answer: String.raw`2`, distractors: [String.raw`k`, String.raw`k + 1`, String.raw`1`] },
      'pp-fm-stag-p': { prompt: String.raw`\frac{P_0}{P} = \left(\frac{T_0}{T}\right)^{\boxed{?}}`, answer: String.raw`\frac{k}{k - 1}`, distractors: [String.raw`\frac{k - 1}{k}`, String.raw`\frac{1}{k - 1}`, String.raw`k`] },
      'pp-fm-stag-rho': { prompt: String.raw`\frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{\boxed{?}}`, answer: String.raw`\frac{1}{k - 1}`, distractors: [String.raw`\frac{k}{k - 1}`, String.raw`k - 1`, String.raw`k`] },
      'pp-fm-choked-t': { prompt: String.raw`\frac{T_c}{T_0} = \frac{2}{\boxed{?}}`, answer: String.raw`k + 1`, distractors: [String.raw`k - 1`, String.raw`k`, String.raw`2k`] },
      'pp-fm-choked-p': { prompt: String.raw`\frac{P_c}{P_0} = \left(\frac{2}{k + 1}\right)^{\boxed{?}}`, answer: String.raw`\frac{k}{k - 1}`, distractors: [String.raw`\frac{1}{k - 1}`, String.raw`k - 1`, String.raw`\frac{k - 1}{k}`] },
      'pp-fm-choked-rho': { prompt: String.raw`\frac{\rho_c}{\rho_0} = \left(\frac{2}{k + 1}\right)^{\boxed{?}}`, answer: String.raw`\frac{1}{k - 1}`, distractors: [String.raw`\frac{k}{k - 1}`, String.raw`k`, String.raw`k - 1`] },
      'pp-gc-vd': { prompt: String.raw`V_d = \frac{\pi}{\boxed{?}}D^2 L`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`6`, String.raw`3`] },
      'pp-gc-rk': { prompt: String.raw`r_k = \frac{\boxed{?}}{c}`, answer: String.raw`1 + c`, distractors: [String.raw`1 - c`, String.raw`c`, String.raw`2 + c`] },
      'pp-gc-mep': { prompt: String.raw`MEP = \frac{\boxed{?}}{V_d}`, answer: String.raw`W_{\text{net}}`, distractors: [String.raw`Q_A`, String.raw`Q_R`, String.raw`V_c`] },
      'pp-gc-t2': { prompt: String.raw`T_2 = T_1 r_k^{\boxed{?}}`, answer: String.raw`k - 1`, distractors: [String.raw`k`, String.raw`(k - 1)/k`, String.raw`1 - k`] },
      'pp-gc-otto-e': { prompt: String.raw`e_{\text{Otto}} = 1 - \frac{1}{r_k^{\boxed{?}}}`, answer: String.raw`k - 1`, distractors: [String.raw`k`, String.raw`(k - 1)/k`, String.raw`k + 1`] },
      'pp-gc-otto-qa': { prompt: String.raw`\text{Otto } (V = c):\quad Q_A = m\,\boxed{?}\,(T_3 - T_2)`, answer: String.raw`C_v`, distractors: [String.raw`C_p`, String.raw`R`, String.raw`k`] },
      'pp-gc-diesel-rc': { prompt: String.raw`r_k = r_e\,\boxed{?}`, answer: String.raw`r_c`, distractors: [String.raw`r_p`, String.raw`c`, String.raw`k`] },
      'pp-gc-diesel-e': { prompt: String.raw`\text{Diesel cut-off bracket:}\quad \frac{r_c^k - 1}{\boxed{?}}`, answer: String.raw`k(r_c - 1)`, distractors: [String.raw`r_c - 1`, String.raw`k(r_c + 1)`, String.raw`r_k - 1`] },
      'pp-gc-dual-e': { prompt: String.raw`\text{Dual pressure ratio:}\quad r_p = \frac{\boxed{?}}{P_2}`, answer: String.raw`P_3`, distractors: [String.raw`P_4`, String.raw`P_1`, String.raw`P_5`] },
      'pp-gc-dual-qa': { prompt: String.raw`Q_{AT} = mC_v(T_3 - T_2) + \boxed{?}`, answer: String.raw`mC_p(T_4 - T_3)`, distractors: [String.raw`mC_v(T_4 - T_3)`, String.raw`mC_p(T_5 - T_1)`, String.raw`mC_v(T_5 - T_1)`] },
      'pp-gc-stirling-e': { prompt: String.raw`\text{Ideal Stirling/Ericsson:}\quad e = 1 - \frac{\boxed{?}}{T_H}`, answer: String.raw`T_L`, distractors: [String.raw`1`, String.raw`T_H - T_L`, String.raw`r_k`] },
      'pp-gc-brayton-tp': { prompt: String.raw`\frac{T_2}{T_1} = r_p^{\boxed{?}}`, answer: String.raw`\frac{k - 1}{k}`, distractors: [String.raw`k - 1`, String.raw`\frac{k}{k - 1}`, String.raw`k`] },
      'pp-gc-brayton-e': { prompt: String.raw`e_{\text{Brayton}} = 1 - \frac{1}{r_p^{\boxed{?}}}`, answer: String.raw`(k - 1)/k`, distractors: [String.raw`k - 1`, String.raw`k`, String.raw`k/(k - 1)`] },
      'pp-gc-brayton-opt': { prompt: String.raw`\text{Max net work Brayton:}\quad T_2 = T_4 = \boxed{?}`, answer: String.raw`\sqrt{T_1 T_3}`, distractors: [String.raw`\frac{T_1 + T_3}{2}`, String.raw`T_1 r_p`, String.raw`T_3 / r_p`] },
      'pp-gc-bwr': { prompt: String.raw`BWR = \frac{\boxed{?}}{W_t}`, answer: String.raw`W_c`, distractors: [String.raw`W_{\text{net}}`, String.raw`Q_A`, String.raw`Q_R`] }
    },
    diagrams: {
      'pp-fm-visc-dyn': (p, h) => h.wrap(
        h.txt(300, 42, 'Newtonian Shear Flow Between Parallel Plates', p.stroke, 14.5) +
        `<line x1="100" y1="305" x2="500" y2="305" stroke="${p.stroke}" stroke-width="3"/>` +
        `<line x1="100" y1="125" x2="500" y2="125" stroke="${p.accent}" stroke-width="3"/>` +
        `<line x1="160" y1="305" x2="340" y2="125" stroke="${p.sage}" stroke-width="2.6"/>` +
        h.arrow(160, 260, 205, 260, 's', 2) + h.arrow(160, 215, 250, 215, 's', 2) + h.arrow(160, 170, 295, 170, 's', 2) +
        h.arrow(340, 108, 435, 108, 'a', 2.8) + h.mono(388, 94, 'Moving Plate (F)', p.accent, 13) +
        h.mono(300, 332, 'Fixed Wall (v = 0)', p.muted, 12.5) +
        h.pill(425, 232, 'τ = μ_d (dv / dy)  ·  μ_k = μ_d / ρ', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-fm-capillary': (p, h) => h.wrap(
        h.txt(300, 42, 'Capillary Rise (Water) vs. Depression (Mercury)', p.stroke, 14.5) +
        `<rect x="65" y="210" width="205" height="115" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<rect x="148" y="105" width="38" height="190" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>` +
        `<rect x="150" y="140" width="34" height="155" fill="${p.sageSoft}" stroke="none"/>` +
        h.mono(167, 92, 'Water (θ < 90°)', p.sage, 12.5) +
        `<rect x="330" y="210" width="205" height="115" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2"/>` +
        `<rect x="413" y="105" width="38" height="190" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>` +
        `<rect x="415" y="248" width="34" height="47" fill="${p.accentSoft}" stroke="none"/>` +
        h.mono(432, 92, 'Mercury (θ > 90°)', p.accent, 12.5) +
        h.pill(300, 360, 'Bubble: σ = PR/4  ·  Droplet: σ = PR/2', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-fm-buoyancy': (p, h) => h.wrap(
        h.txt(300, 42, 'Hydrostatic Pressure & Buoyancy Cases (ρ_b vs. ρ_f)', p.stroke, 14.5) +
        `<rect x="55" y="145" width="490" height="175" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<rect x="95" y="122" width="76" height="58" rx="6" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.mono(133, 108, 'ρ_b < ρ_f (Floats)', p.accent, 11.5) +
        `<rect x="262" y="200" width="76" height="58" rx="6" fill="${p.surface}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(300, 188, 'ρ_b = ρ_f', p.sage, 11.5) +
        `<rect x="428" y="260" width="76" height="58" rx="6" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        h.mono(466, 248, 'ρ_b > ρ_f (Sinks)', p.stroke, 11.5)
      ),
      'pp-fm-plane-f': (p, h) => h.wrap(
        `<rect x="75" y="95" width="450" height="245" fill="${p.sageSoft}" stroke="none"/>` +
        `<line x1="75" y1="95" x2="525" y2="95" stroke="${p.sage}" stroke-width="2.4"/>` +
        `<line x1="175" y1="95" x2="415" y2="320" stroke="${p.accent}" stroke-width="4"/>` +
        `<circle cx="295" cy="207.5" r="5" fill="${p.stroke}"/>` +
        `<circle cx="325" cy="235.6" r="6" fill="${p.accent}"/>` +
        h.arrow(225, 298, 315, 242, 'a', 2.8) +
        h.mono(310, 198, 'CG (h̄, ȳ)', p.stroke, 12.5, 'start') +
        h.mono(340, 238, 'CP (y_p = ȳ + e)', p.accent, 12.5, 'start') +
        h.mono(210, 316, 'F = γh̄A_p', p.accent, 13.5) +
        h.mono(235, 118, 'θ', p.stroke, 13.5)
      ),
      'pp-fm-curved-fy': (p, h) => h.wrap(
        `<rect x="95" y="85" width="265" height="245" fill="${p.sageSoft}" stroke="none"/>` +
        `<line x1="95" y1="85" x2="480" y2="85" stroke="${p.sage}" stroke-width="2.4"/>` +
        `<path d="M 360,85 V 200 A 130,130 0 0 1 490,330" fill="none" stroke="${p.accent}" stroke-width="3.6"/>` +
        h.arrow(260, 250, 355, 250, 'a', 2.6) + h.mono(248, 254, 'F_x', p.accent, 14, 'end') +
        h.arrow(415, 145, 415, 210, 's', 2.6) + h.mono(428, 175, 'F_y = γV_d', p.sage, 13, 'start') +
        h.pill(225, 145, 'F = √(Fx² + Fy²)', { fill: p.surface, border: p.stroke })
      ),
      'pp-fm-bernoulli': (p, h) => h.wrap(
        `<line x1="70" y1="335" x2="530" y2="335" stroke="${p.stroke}" stroke-width="2"/>` +
        `<polygon points="105,270 250,270 365,215 495,215 495,255 365,255 250,305 105,305" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2"/>` +
        `<line x1="105" y1="105" x2="495" y2="145" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
        `<line x1="105" y1="150" x2="495" y2="180" stroke="${p.sage}" stroke-width="2.6" stroke-dasharray="8 5"/>` +
        h.mono(504, 148, 'EGL', p.accent, 12.5, 'start') +
        h.mono(504, 184, 'HGL', p.sage, 12.5, 'start') +
        h.mono(175, 292, '1', p.stroke, 13) + h.mono(430, 240, '2', p.stroke, 13) +
        h.mono(520, 352, 'Datum', p.muted, 11.5, 'end')
      ),
      'pp-fm-darcy': (p, h) => h.wrap(
        h.txt(300, 42, 'Pipes in Series vs. Pipes in Parallel', p.stroke, 15) +
        h.box(55, 86, 490, 96, '', { fill: p.well }) +
        h.mono(80, 112, 'Series: Q = Q₁ = Q₂   |   h_L = h_L1 + h_L2', p.accent, 12.5, 'start') +
        `<line x1="95" y1="148" x2="505" y2="148" stroke="${p.accent}" stroke-width="4"/>` +
        h.box(55, 210, 490, 118, '', { fill: p.well }) +
        h.mono(80, 236, 'Parallel: Q = Q₁ + Q₂   |   h_L = h_L1 = h_L2', p.sage, 12.5, 'start') +
        `<path d="M 95,282 H 180 L 210,258 H 390 L 420,282 H 505 M 180,282 L 210,306 H 390 L 420,282" fill="none" stroke="${p.sage}" stroke-width="3.2"/>`
      ),
      'pp-fm-orifice-q': (p, h) => {
        const sx = x => 205 + x * 65, sy = y => 225 + y * 24;
        return h.wrap(
          `<rect x="95" y="105" width="110" height="225" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.curve(x => [x, 0.35 * x * x], 0, 3.6, 45, sx, sy, p.accent, 3) +
          h.mono(150, 170, 'Head h', p.stroke, 13) +
          h.pill(385, 135, 'Jet: v = C_v √(2gh)', { fill: p.surface, border: p.accent, color: p.accent }) +
          h.pill(385, 185, 'Weirs: h^(3/2) rect · h^(5/2) V', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      'pp-fm-mach': (p, h) => h.wrap(
        h.txt(300, 50, 'Compressible Flow Regimes by Mach Number M = v / c', p.stroke, 14.5) +
        h.box(46, 132, 118, 82, 'M < 1', { sub: 'Subsonic', border: p.sage, color: p.sage }) +
        h.box(176, 132, 118, 82, 'M = 1', { sub: 'Sonic (Choked)', border: p.ochre, color: p.ochre }) +
        h.box(306, 132, 118, 82, 'M > 1', { sub: 'Supersonic', border: p.accent, color: p.accent }) +
        h.box(436, 132, 118, 82, 'M ≫ 1', { sub: 'Hypersonic', border: p.stroke }) +
        h.pill(300, 282, 'Stagnation T₀ = T + v²/(2000Cp)   ·   c = √(1000kRT)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-fm-choked-p': (p, h) => h.wrap(
        h.txt(300, 42, 'Converging-Diverging Nozzle (Choked at Throat)', p.stroke, 14.5) +
        `<path d="M 95,115 Q 245,165 295,165 Q 345,165 495,115 M 95,275 Q 245,225 295,225 Q 345,225 495,275" fill="none" stroke="${p.stroke}" stroke-width="3"/>` +
        `<line x1="295" y1="150" x2="295" y2="240" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
        h.mono(155, 198, 'M < 1 (P₀, T₀)', p.sage, 12.5) +
        h.mono(295, 298, 'Throat: M = 1 (P_c, T_c)', p.accent, 13) +
        h.mono(435, 198, 'M > 1 (Exit)', p.stroke, 12.5)
      ),
      'pp-gc-vd': (p, h) => h.wrap(
        h.txt(300, 38, 'Piston-Cylinder Nomenclature (TDC & BDC)', p.stroke, 15) +
        `<rect x="215" y="75" width="170" height="230" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        `<rect x="215" y="75" width="170" height="58" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2"/>` +
        `<rect x="215" y="268" width="170" height="37" fill="${p.ochreSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        h.mono(300, 108, 'Vc = c·Vd', p.accent, 13.5) +
        h.mono(300, 204, 'Vd = (π/4)D²L', p.sage, 14) +
        h.mono(402, 136, 'TDC', p.accent, 12.5, 'start') +
        h.mono(402, 272, 'BDC', p.stroke, 12.5, 'start') +
        h.mono(300, 336, 'Bore D  ·  Stroke L (TDC ↔ BDC)', p.stroke, 13)
      ),
      'pp-gc-otto-e': (p, h) => {
        const sx = v => 110 + v * 110, sy = pr => 330 - pr * 48;
        return h.wrap(
          h.axes(110, 330, 80, 520, 48, 355, 'V', 'P') +
          h.curve(v => [v, 1.4 / Math.pow(v / 3.2, 1.4)], 1, 3.2, 40, sx, sy, p.sage, 2.6) +
          h.curve(v => [v, 0.7 / Math.pow(v / 3.2, 1.4)], 1, 3.2, 40, sx, sy, p.stroke, 2.6) +
          `<line x1="${sx(1)}" y1="${sy(0.7 / Math.pow(1 / 3.2, 1.4))}" x2="${sx(1)}" y2="${sy(1.4 / Math.pow(1 / 3.2, 1.4))}" stroke="${p.accent}" stroke-width="3"/>` +
          `<line x1="${sx(3.2)}" y1="${sy(0.7)}" x2="${sx(3.2)}" y2="${sy(1.4)}" stroke="${p.accent}" stroke-width="3"/>` +
          h.mono(sx(1) - 14, sy(4.6), '3', p.accent, 13, 'end') + h.mono(sx(1) - 14, sy(3.6), '2', p.stroke, 13, 'end') +
          h.mono(sx(3.2) + 12, sy(1.4), '4', p.stroke, 13, 'start') + h.mono(sx(3.2) + 12, sy(0.7), '1', p.stroke, 13, 'start') +
          h.pill(375, 112, 'Otto: V=c heat in (2→3) & out (4→1)', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-gc-diesel-e': (p, h) => {
        const sx = v => 110 + v * 110, sy = pr => 330 - pr * 56;
        return h.wrap(
          h.axes(110, 330, 80, 520, 48, 355, 'V', 'P') +
          `<line x1="${sx(1)}" y1="${sy(4.2)}" x2="${sx(1.75)}" y2="${sy(4.2)}" stroke="${p.accent}" stroke-width="3.2"/>` +
          h.curve(v => [v, 4.2 * Math.pow(1.75 / v, 1.4)], 1.75, 3.2, 35, sx, sy, p.sage, 2.6) +
          h.curve(v => [v, 4.2 * Math.pow(1 / v, 1.4)], 1, 3.2, 40, sx, sy, p.stroke, 2.6) +
          `<line x1="${sx(3.2)}" y1="${sy(4.2 * Math.pow(1 / 3.2, 1.4))}" x2="${sx(3.2)}" y2="${sy(4.2 * Math.pow(1.75 / 3.2, 1.4))}" stroke="${p.stroke}" stroke-width="2.6"/>` +
          h.mono(sx(1.38), sy(4.2) - 12, 'P = c (r_c = V₃/V₂)', p.accent, 12.5) +
          h.pill(385, 122, 'Diesel Cycle (P-v)', { fill: p.surface, border: p.sage, color: p.sage })
        );
      },
      'pp-gc-dual-e': (p, h) => {
        const sx = v => 110 + v * 110, sy = pr => 330 - pr * 52;
        return h.wrap(
          h.axes(110, 330, 80, 520, 48, 355, 'V', 'P') +
          `<line x1="${sx(1)}" y1="${sy(3.1)}" x2="${sx(1)}" y2="${sy(4.4)}" stroke="${p.accent}" stroke-width="3"/>` +
          `<line x1="${sx(1)}" y1="${sy(4.4)}" x2="${sx(1.65)}" y2="${sy(4.4)}" stroke="${p.ochre}" stroke-width="3"/>` +
          h.curve(v => [v, 4.4 * Math.pow(1.65 / v, 1.4)], 1.65, 3.2, 35, sx, sy, p.sage, 2.6) +
          h.curve(v => [v, 3.1 * Math.pow(1 / v, 1.4)], 1, 3.2, 40, sx, sy, p.stroke, 2.6) +
          `<line x1="${sx(3.2)}" y1="${sy(3.1 * Math.pow(1 / 3.2, 1.4))}" x2="${sx(3.2)}" y2="${sy(4.4 * Math.pow(1.65 / 3.2, 1.4))}" stroke="${p.stroke}" stroke-width="2.6"/>` +
          h.pill(375, 108, 'Dual: Q_AV (V=c) + Q_AP (P=c)', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      },
      'pp-gc-stirling-e': (p, h) => h.wrap(
        h.axes(120, 330, 80, 520, 48, 355, 's', 'T') +
        `<path d="M 205,115 H 415 Q 400,190 365,255 H 155 Q 190,190 205,115 Z" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.arrow(370, 185, 225, 185, 'a', 2.4) +
        h.mono(298, 172, 'Internal Regeneration', p.accent, 12.5) +
        h.mono(106, 118, 'T_H', p.accent, 13.5, 'end') + h.mono(106, 258, 'T_L', p.sage, 13.5, 'end') +
        h.pill(310, 74, 'Stirling (V=c) & Ericsson (P=c) = Carnot e', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-gc-brayton-e': (p, h) => {
        const sx = s => 120 + s * 220, sy = t => 330 - t * 235;
        return h.wrap(
          h.axes(120, 330, 80, 520, 48, 355, 's', 'T') +
          `<line x1="${sx(0.25)}" y1="${sy(0.18)}" x2="${sx(0.25)}" y2="${sy(0.42)}" stroke="${p.sage}" stroke-width="2.8"/>` +
          `<line x1="${sx(1.35)}" y1="${sy(0.95)}" x2="${sx(1.35)}" y2="${sy(0.48)}" stroke="${p.accent}" stroke-width="2.8"/>` +
          h.curve(s => [s, 0.42 * Math.exp(0.74 * (s - 0.25))], 0.25, 1.35, 35, sx, sy, p.accent, 2.6) +
          h.curve(s => [s, 0.18 * Math.exp(0.89 * (s - 0.25))], 0.25, 1.35, 35, sx, sy, p.stroke, 2.6) +
          h.mono(sx(0.25) - 14, sy(0.30), 'W_c', p.sage, 13, 'end') +
          h.mono(sx(1.35) + 14, sy(0.72), 'W_t', p.accent, 13, 'start') +
          h.pill(285, 86, 'Ideal Brayton (T-s): P₂=P₃, P₄=P₁', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5 })
        );
      }
    }
  });

  if (window.MeslDiagrams && typeof window.MeslDiagrams.registerAliases === 'function') {
    window.MeslDiagrams.registerAliases({
      'pp-fm-gamma': 'pp-fm-visc-dyn',
      'pp-fm-visc-kin': 'pp-fm-visc-dyn',
      'pp-fm-bubble': 'pp-fm-capillary',
      'pp-fm-droplet': 'pp-fm-capillary',
      'pp-fm-hydro-p': 'pp-fm-buoyancy',
      'pp-fm-float': 'pp-fm-buoyancy',
      'pp-fm-plane-cp': 'pp-fm-plane-f',
      'pp-fm-curved-res': 'pp-fm-curved-fy',
      'pp-fm-continuity': 'pp-fm-bernoulli',
      'pp-fm-reynolds': 'pp-fm-darcy',
      'pp-fm-minor': 'pp-fm-darcy',
      'pp-fm-orifice-v': 'pp-fm-orifice-q',
      'pp-fm-weir-rect': 'pp-fm-orifice-q',
      'pp-fm-weir-tri': 'pp-fm-orifice-q',
      'pp-fm-drain': 'pp-fm-orifice-q',
      'pp-fm-drag': 'pp-fm-orifice-q',
      'pp-fm-sound': 'pp-fm-mach',
      'pp-fm-stag-t': 'pp-fm-mach',
      'pp-fm-stag-p': 'pp-fm-mach',
      'pp-fm-stag-rho': 'pp-fm-mach',
      'pp-fm-choked-t': 'pp-fm-choked-p',
      'pp-fm-choked-rho': 'pp-fm-choked-p',
      'pp-gc-rk': 'pp-gc-vd',
      'pp-gc-mep': 'pp-gc-vd',
      'pp-gc-t2': 'pp-gc-otto-e',
      'pp-gc-otto-qa': 'pp-gc-otto-e',
      'pp-gc-diesel-rc': 'pp-gc-diesel-e',
      'pp-gc-dual-qa': 'pp-gc-dual-e',
      'pp-gc-brayton-tp': 'pp-gc-brayton-e',
      'pp-gc-brayton-opt': 'pp-gc-brayton-e',
      'pp-gc-bwr': 'pp-gc-brayton-e'
    });
  }
})();