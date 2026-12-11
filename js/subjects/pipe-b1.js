// Power & Industrial Plant Engineering (PIPE) — Batch 1 (Pages 1–6)
// Thermodynamics, Fluid Mechanics & Gas Power Cycles
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'power-plant',
    topicVisuals: {
    "pp-thermo": {
        "tint": "tint-indigo",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 4c3 4 6 6.8 6 11a6 6 0 1 1-12 0c0-2.4 1.1-4.6 2.5-6.4.4 1.6 1.5 2.4 2.5 2.4C13.6 8.4 13.4 6.2 14 4z\"/></svg>"
    },
    "pp-fluids": {
        "tint": "tint-sky",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M4 10c3-2.5 5-2.5 8 0s5 2.5 8 0 2-1.5 4 0\"/><path d=\"M4 16c3-2.5 5-2.5 8 0s5 2.5 8 0 2-1.5 4 0\"/><path d=\"M4 22c3-2.5 5-2.5 8 0s5 2.5 8 0 2-1.5 4 0\"/></svg>"
    },
    "pp-gas-cycles": {
        "tint": "tint-amber",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 5v18h18\"/><path d=\"M9 17V9q5 2 11 7v4q-6-2-11-3z\"/></svg>"
    },
    "pp-fuels": {
        "tint": "tint-rose",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 4s7 7.8 7 12.5a7 7 0 0 1-14 0C7 11.8 14 4 14 4z\"/><path d=\"M11.5 18.5a2.8 2.8 0 0 0 3.2 2\"/></svg>"
    },
    "pp-diesel": {
        "tint": "tint-amber",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"7\" y=\"5\" width=\"14\" height=\"9\" rx=\"1.5\"/><line x1=\"7\" y1=\"8.5\" x2=\"21\" y2=\"8.5\"/><line x1=\"14\" y1=\"14\" x2=\"14\" y2=\"21\"/><circle cx=\"14\" cy=\"22.5\" r=\"2.2\"/></svg>"
    },
    "pp-gas-turbine": {
        "tint": "tint-indigo",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><polygon points=\"4,9 12,11 12,17 4,19\"/><polygon points=\"24,8 16,11 16,17 24,20\"/><line x1=\"12\" y1=\"14\" x2=\"16\" y2=\"14\"/></svg>"
    },
    "pp-combined": {
        "tint": "tint-mint",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"5\" width=\"12\" height=\"7\" rx=\"1.5\"/><rect x=\"11\" y=\"16\" width=\"12\" height=\"7\" rx=\"1.5\"/><path d=\"M17 8.5h3v4.5h-9v3\"/></svg>"
    },
    "pp-steam": {
        "tint": "tint-rose",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"13\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M9 10c0-2 1.8-2 1.8-4\"/><path d=\"M14 10c0-2 1.8-2 1.8-4\"/><path d=\"M19 10c0-2 1.8-2 1.8-4\"/></svg>"
    },
    "pp-geothermal": {
        "tint": "tint-emerald",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M4 21h20\"/><path d=\"M8 21a6 6 0 0 1 12 0\"/><path d=\"M11 12c0-2 1.5-2 1.5-4\"/><path d=\"M16 12c0-2 1.5-2 1.5-4\"/></svg>"
    },
    "pp-nuclear": {
        "tint": "tint-violet",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"><circle cx=\"14\" cy=\"14\" r=\"2\" fill=\"currentColor\"/><ellipse cx=\"14\" cy=\"14\" rx=\"10\" ry=\"4.2\"/><ellipse cx=\"14\" cy=\"14\" rx=\"10\" ry=\"4.2\" transform=\"rotate(60 14 14)\"/><ellipse cx=\"14\" cy=\"14\" rx=\"10\" ry=\"4.2\" transform=\"rotate(120 14 14)\"/></svg>"
    },
    "pp-hydro": {
        "tint": "tint-sky",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 7h8l4 15H5z\"/><path d=\"M15.5 14c3 0 5.5 1.8 7.5 6\"/><path d=\"M15 22h9\"/></svg>"
    },
    "pp-solar": {
        "tint": "tint-amber",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"14\" cy=\"14\" r=\"4.5\"/><line x1=\"14\" y1=\"4\" x2=\"14\" y2=\"7\"/><line x1=\"14\" y1=\"21\" x2=\"14\" y2=\"24\"/><line x1=\"4\" y1=\"14\" x2=\"7\" y2=\"14\"/><line x1=\"21\" y1=\"14\" x2=\"24\" y2=\"14\"/><line x1=\"6.9\" y1=\"6.9\" x2=\"9\" y2=\"9\"/><line x1=\"19\" y1=\"19\" x2=\"21.1\" y2=\"21.1\"/><line x1=\"21.1\" y1=\"6.9\" x2=\"19\" y2=\"9\"/><line x1=\"9\" y1=\"19\" x2=\"6.9\" y2=\"21.1\"/></svg>"
    },
    "pp-wind": {
        "tint": "tint-mint",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"14\" cy=\"12\" r=\"2\"/><line x1=\"14\" y1=\"10\" x2=\"14\" y2=\"4\"/><line x1=\"15.8\" y1=\"13\" x2=\"21.5\" y2=\"16.5\"/><line x1=\"12.2\" y1=\"13\" x2=\"6.5\" y2=\"16.5\"/><line x1=\"14\" y1=\"14\" x2=\"14\" y2=\"24\"/><line x1=\"10\" y1=\"24\" x2=\"18\" y2=\"24\"/></svg>"
    },
    "pp-foundation": {
        "tint": "tint-indigo",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"6\" width=\"10\" height=\"5\" rx=\"1\"/><polygon points=\"7,11 21,11 24,22 4,22\"/></svg>"
    },
    "pp-chimney": {
        "tint": "tint-rose",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"11,9 17,9 20,24 8,24\"/><path d=\"M13 6c1.5-2 4.5-2 6 0\"/></svg>"
    },
    "pp-var-load": {
        "tint": "tint-violet",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 22h20\"/><polyline points=\"5,22 5,15 10,15 10,8 16,8 16,12 22,12 22,22\"/></svg>"
    },
    "pp-heat-transfer": {
        "tint": "tint-indigo",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"11\" y=\"5\" width=\"6\" height=\"18\" rx=\"1\"/><path d=\"M4 11h5m-2-2 2 2-2 2\"/><path d=\"M19 17h5m-2-2 2 2-2 2\"/></svg>"
    },
    "pp-pumps": {
        "tint": "tint-sky",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"13\" cy=\"16\" r=\"7\"/><circle cx=\"13\" cy=\"16\" r=\"2.2\"/><path d=\"M13 9h10v4h-4.5\"/></svg>"
    },
    "pp-compressors": {
        "tint": "tint-amber",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><polygon points=\"6,6 22,10 22,18 6,22\"/><line x1=\"11\" y1=\"14\" x2=\"17\" y2=\"14\"/><polyline points=\"15,11.5 17.5,14 15,16.5\"/></svg>"
    },
    "pp-fans": {
        "tint": "tint-mint",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"14\" cy=\"14\" r=\"9.5\"/><circle cx=\"14\" cy=\"14\" r=\"2\"/><path d=\"M14 12c0-4 3.5-5.5 4.5-3.5M16 14c4 0 5.5 3.5 3.5 4.5M14 16c0 4-3.5 5.5-4.5 3.5M12 14c-4 0-5.5-3.5-3.5-4.5\" stroke-linecap=\"round\"/></svg>"
    },
    "pp-refrigeration": {
        "tint": "tint-sky",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><line x1=\"14\" y1=\"4\" x2=\"14\" y2=\"24\"/><line x1=\"5.3\" y1=\"9\" x2=\"22.7\" y2=\"19\"/><line x1=\"22.7\" y1=\"9\" x2=\"5.3\" y2=\"19\"/></svg>"
    },
    "pp-aircon": {
        "tint": "tint-emerald",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 22h18V6\"/><path d=\"M6 21Q17 19 22 7\"/></svg>"
    },
    "pp-cooling-tower": {
        "tint": "tint-mint",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 6h10c-2 6-2 10 2 17H7c4-7 4-11 2-17z\"/></svg>"
    },
    "pp-evaporators": {
        "tint": "tint-amber",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"7\" y=\"10\" width=\"14\" height=\"13\" rx=\"2\"/><line x1=\"7\" y1=\"16\" x2=\"21\" y2=\"16\"/><path d=\"M14 10V5m-2.5 2L14 4.5 16.5 7\"/></svg>"
    },
    "pp-dryers": {
        "tint": "tint-rose",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M5 9c2.5-2 4.5-2 7 0s4.5 2 7 0\"/><path d=\"M5 14c2.5-2 4.5-2 7 0s4.5 2 7 0\"/><path d=\"M21 15s3 3.5 3 5.5a3 3 0 0 1-6 0c0-2 3-5.5 3-5.5z\"/></svg>"
    },
    "pp-piping": {
        "tint": "tint-violet",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8h10a4 4 0 0 1 4 4v10\"/><path d=\"M6 14h8v8\"/><line x1=\"6\" y1=\"6\" x2=\"6\" y2=\"16\"/><line x1=\"12\" y1=\"22\" x2=\"22\" y2=\"22\"/></svg>"
    },
    "pp-mat-handling": {
        "tint": "tint-indigo",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"8\" cy=\"19\" r=\"3.2\"/><circle cx=\"20\" cy=\"11\" r=\"3.2\"/><line x1=\"6.4\" y1=\"16.2\" x2=\"18.4\" y2=\"8.2\"/><line x1=\"9.6\" y1=\"21.8\" x2=\"21.6\" y2=\"13.8\"/></svg>"
    },
    "pp-ac-dc": {
        "tint": "tint-amber",
        "svg": "<svg class=\"w-6 h-6\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"15,4 7,15 14,15 12,24 21,13 14,13\"/></svg>"
    }
},
    formulas: [
      // ==================== THERMODYNAMICS (Pages 1–2) ====================
      {
        id: 'pp-th-press-temp',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Absolute Pressure & Temperature Scales',
        latex: String.raw`P_{\text{abs}} = P_{\text{atm}} \pm P_{\text{gage}},\qquad K = {}^\circ\text{C} + 273,\qquad {}^\circ\text{R} = {}^\circ\text{F} + 460`,
        fallbackHtml: 'P<sub>abs</sub> = P<sub>atm</sub> &plusmn; P<sub>gage</sub>, K = &deg;C + 273, &deg;R = &deg;F + 460',
        legend: [
          ['P<sub>abs</sub>', 'absolute pressure (+ gage above atm, − vacuum below atm)'],
          ['K, &deg;R', 'absolute temperature scales (Kelvin, Rankine)'],
          ['&deg;F = (9/5)&deg;C + 32', 'reading conversion (&Delta;T<sub>F</sub> = (9/5)&Delta;T<sub>C</sub> has no offset)']
        ]
      },
      {
        id: 'pp-th-basic-props',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Specific Volume, SG, Enthalpy & Entropy',
        latex: String.raw`v = \frac{V}{m} = \frac{1}{\rho},\qquad H = U + PV = mh,\qquad \Delta S = \left(\frac{\Delta Q}{T}\right)_{\text{rev}}`,
        fallbackHtml: 'v = V/m = 1/&rho;, H = U + PV = mh, &Delta;S = (&Delta;Q/T)<sub>rev</sub>',
        legend: [
          ['v, &rho;', 'specific volume (m³/kg) and density (kg/m³); SG = &rho;<sub>sub</sub>/&rho;<sub>std</sub>'],
          ['H, U', 'total enthalpy and internal energy (kJ)'],
          ['&Delta;S', 'entropy change for reversible heat transfer at absolute T; c = Q/(m&Delta;T)']
        ]
      },
      {
        id: 'pp-th-ideal-gas',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Gas Law, Combined Law & Dalton Mixture',
        latex: String.raw`PV = mRT = n\bar{R}T,\qquad \frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2},\qquad P_T = \sum P_i`,
        fallbackHtml: 'PV = mRT = nR&#772;T, P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>, P<sub>T</sub> = &Sigma;P<sub>i</sub>',
        legend: [
          ['R = R&#772;/MW', 'specific gas constant (R&#772; = 8.314 kJ/kmol&middot;K; R<sub>air</sub> = 0.287 kJ/kg&middot;K)'],
          ['P, T', 'must be absolute pressure (kPa) and absolute temperature (K or &deg;R)'],
          ['Avogadro', 'm<sub>1</sub>/m<sub>2</sub> = MW<sub>1</sub>/MW<sub>2</sub> = R<sub>2</sub>/R<sub>1</sub> at same P, V, T']
        ]
      },
      {
        id: 'pp-th-spec-heats',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Gas Specific Heats (Cp, Cv, k, R)',
        latex: String.raw`R = C_p - C_v,\qquad k = \frac{C_p}{C_v},\qquad C_v = \frac{R}{k - 1},\qquad C_p = \frac{kR}{k - 1}`,
        fallbackHtml: 'R = C<sub>p</sub> &minus; C<sub>v</sub>, k = C<sub>p</sub>/C<sub>v</sub>, C<sub>v</sub> = R/(k&minus;1), C<sub>p</sub> = kR/(k&minus;1)',
        legend: [
          ['C<sub>p</sub>, C<sub>v</sub>', 'constant-pressure and constant-volume specific heats (kJ/kg&middot;K)'],
          ['k', 'specific heat ratio (k<sub>air</sub> = 1.4)'],
          ['&Delta;U, &Delta;H', 'C<sub>v</sub> = &Delta;U/(m&Delta;T), C<sub>p</sub> = &Delta;H/(m&Delta;T) for any ideal gas process']
        ]
      },
      {
        id: 'pp-th-sfee',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: '1st Law Steady-Flow (Open) & Boundary Work',
        latex: String.raw`PE_1 + KE_1 + H_1 + Q = W + PE_2 + KE_2 + H_2,\qquad W_{nf} = \int P\,dV,\qquad W_{sf} = -\int V\,dP`,
        fallbackHtml: 'PE<sub>1</sub> + KE<sub>1</sub> + H<sub>1</sub> + Q = W + PE<sub>2</sub> + KE<sub>2</sub> + H<sub>2</sub>',
        legend: [
          ['Q, W', 'heat added (+) and shaft work output (+)'],
          ['W<sub>nf</sub>', 'non-flow (closed system) work; equals P(V<sub>2</sub> &minus; V<sub>1</sub>) if P = c'],
          ['W<sub>sf</sub>', 'steady-flow (open system) work; equals V(P<sub>1</sub> &minus; P<sub>2</sub>) if V = c']
        ]
      },
      {
        id: 'pp-th-carnot',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Carnot Engine, Refrigerator & Heat Pump',
        latex: String.raw`e = \frac{T_H - T_L}{T_H},\qquad COP_R = \frac{T_L}{T_H - T_L},\qquad COP_{HP} = \frac{T_H}{T_H - T_L} = COP_R + 1`,
        fallbackHtml: 'e = (T<sub>H</sub>&minus;T<sub>L</sub>)/T<sub>H</sub>, COP<sub>R</sub> = T<sub>L</sub>/(T<sub>H</sub>&minus;T<sub>L</sub>), COP<sub>HP</sub> = COP<sub>R</sub> + 1',
        legend: [
          ['T<sub>H</sub>, T<sub>L</sub>', 'high and low reservoir temperatures (absolute K or &deg;R)'],
          ['e', 'reversible Carnot thermal efficiency (W<sub>net</sub>/Q<sub>A</sub>)'],
          ['COP<sub>HP</sub>, COP<sub>R</sub>', 'heat pump and refrigerator coefficients of performance']
        ]
      },
      {
        id: 'pp-th-iso-proc',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isometric (V=c) & Isobaric (P=c) Processes',
        latex: String.raw`V=c:\; Q = \Delta U = mC_v\Delta T,\; W_{nf}=0 \quad|\quad P=c:\; Q = \Delta H = mC_p\Delta T,\; W_{nf} = P\Delta V`,
        fallbackHtml: 'V=c: Q=&Delta;U=mC<sub>v</sub>&Delta;T, W<sub>nf</sub>=0 | P=c: Q=&Delta;H=mC<sub>p</sub>&Delta;T, W<sub>nf</sub>=P&Delta;V',
        legend: [
          ['V = c (n = &infin;)', 'W<sub>sf</sub> = V(P<sub>1</sub>&minus;P<sub>2</sub>), &Delta;S = mC<sub>v</sub> ln(T<sub>2</sub>/T<sub>1</sub>)'],
          ['P = c (n = 0)', 'W<sub>sf</sub> = 0, &Delta;S = mC<sub>p</sub> ln(T<sub>2</sub>/T<sub>1</sub>)']
        ]
      },
      {
        id: 'pp-th-isothermal',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isothermal Ideal-Gas Process (T = c, n = 1)',
        latex: String.raw`W_{nf} = W_{sf} = Q = mRT\ln\!\left(\frac{V_2}{V_1}\right),\qquad \Delta U = \Delta H = 0,\qquad \Delta S = mR\ln\!\left(\frac{V_2}{V_1}\right)`,
        fallbackHtml: 'W<sub>nf</sub> = W<sub>sf</sub> = Q = mRT ln(V<sub>2</sub>/V<sub>1</sub>), &Delta;U = &Delta;H = 0',
        legend: [
          ['V<sub>2</sub>/V<sub>1</sub>', 'equals P<sub>1</sub>/P<sub>2</sub> by Boyle\'s Law (P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>)'],
          ['&Delta;U, &Delta;H', 'both zero because ideal-gas U and H depend only on T']
        ]
      },
      {
        id: 'pp-th-isentropic',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Isentropic Ideal-Gas Process (s = c, PVᵏ = c)',
        latex: String.raw`\frac{T_2}{T_1} = \left(\frac{V_1}{V_2}\right)^{k-1} = \left(\frac{P_2}{P_1}\right)^{\frac{k-1}{k}},\qquad W_{nf} = \frac{mR(T_2 - T_1)}{1 - k},\qquad W_{sf} = kW_{nf}`,
        fallbackHtml: 'T<sub>2</sub>/T<sub>1</sub> = (V<sub>1</sub>/V<sub>2</sub>)<sup>k&minus;1</sup> = (P<sub>2</sub>/P<sub>1</sub>)<sup>(k&minus;1)/k</sup>, W<sub>sf</sub> = kW<sub>nf</sub>',
        legend: [
          ['Q, &Delta;S', 'both 0 (reversible adiabatic); &Delta;U = &minus;W<sub>nf</sub>, &Delta;H = mC<sub>p</sub>&Delta;T'],
          ['k', 'specific heat ratio C<sub>p</sub>/C<sub>v</sub> (1.4 for cold air)']
        ]
      },
      {
        id: 'pp-th-polytropic',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Polytropic Ideal-Gas Process (PVⁿ = c)',
        latex: String.raw`W_{nf} = \frac{mR(T_2 - T_1)}{1 - n},\qquad W_{sf} = nW_{nf},\qquad C_n = C_v\frac{k - n}{1 - n},\qquad Q = mC_n\Delta T`,
        fallbackHtml: 'W<sub>nf</sub> = mR(T<sub>2</sub>&minus;T<sub>1</sub>)/(1&minus;n), W<sub>sf</sub> = nW<sub>nf</sub>, C<sub>n</sub> = C<sub>v</sub>(k&minus;n)/(1&minus;n)',
        legend: [
          ['n', 'polytropic exponent (replace k with n in T-P-V relations)'],
          ['C<sub>n</sub>', 'polytropic specific heat; &Delta;S = mC<sub>n</sub> ln(T<sub>2</sub>/T<sub>1</sub>)']
        ]
      },
      {
        id: 'pp-th-wet-steam',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Wet Steam Quality, Subcooling & Superheat',
        latex: String.raw`h = h_f + xh_{fg},\qquad x = \frac{m_g}{m_f + m_g},\qquad {}^\circ SC = t_{\text{sat}} - t_a,\qquad {}^\circ SH = t_a - t_{\text{sat}}`,
        fallbackHtml: 'h = h<sub>f</sub> + xh<sub>fg</sub>, x + y = 1, &deg;SC = t<sub>sat</sub> &minus; t<sub>a</sub>, &deg;SH = t<sub>a</sub> &minus; t<sub>sat</sub>',
        legend: [
          ['x, y', 'steam quality (vapor fraction) and moisture fraction (x + y = 1)'],
          ['h, v, u, s', 'same linear form applies to v, u, and s inside the vapor dome (0 < x < 1)'],
          ['&deg;SC, &deg;SH', 'degrees of subcooling (t<sub>a</sub> < t<sub>sat</sub>) and superheat (t<sub>a</sub> > t<sub>sat</sub>)']
        ]
      },
      {
        id: 'pp-th-irrev-adiab',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Irreversible Adiabatic Efficiency & Reheat',
        latex: String.raw`\eta_{\text{exp}} = \frac{h_1 - h_{2'}}{h_1 - h_2},\qquad \eta_{\text{comp}} = \frac{h_2 - h_1}{h_{2'} - h_1},\qquad \Delta s_{\text{irr}} = s_{2'} - s_2`,
        fallbackHtml: '&eta;<sub>exp</sub> = (h<sub>1</sub>&minus;h<sub>2\'</sub>)/(h<sub>1</sub>&minus;h<sub>2</sub>), &eta;<sub>comp</sub> = (h<sub>2</sub>&minus;h<sub>1</sub>)/(h<sub>2\'</sub>&minus;h<sub>1</sub>)',
        legend: [
          ['State 2', 'ideal (isentropic) exit state (s<sub>2</sub> = s<sub>1</sub>)'],
          ["State 2'", 'actual exit state; h<sub>2\'</sub> &minus; h<sub>2</sub> = internal reheat']
        ]
      },
      {
        id: 'pp-th-approx-steam',
        subject: 'power-plant',
        topics: ['pp-thermo'],
        category: '2d',
        measure: 'other',
        title: 'Approximate Steam Properties (No Tables)',
        latex: String.raw`t_{\text{sat}} = \frac{237.7\ln(1.638P_{\text{sat}})}{17.27 - \ln(1.638P_{\text{sat}})},\qquad h_g = 2500.9 + 1.82\,t_{\text{sat}},\qquad \rho = 1000 - \frac{(t - 4)^2}{180}`,
        fallbackHtml: 't<sub>sat</sub> (Lilley, &deg;C, kPa), h<sub>g</sub> = 2500.9 + 1.82 t<sub>sat</sub> (kJ/kg), &rho; = 1000 &minus; (t&minus;4)&sup2;/180',
        legend: [
          ['t<sub>sat</sub>', 'modified Lilley formula: t in &deg;C, P<sub>sat</sub> in kPa'],
          ['h<sub>g</sub>, h<sub>f</sub>', 'h<sub>g</sub> valid &minus;10 to 50 &deg;C (Btu/lb: 1060.9 + 0.435 t<sub>F</sub>); h<sub>f</sub> = 4.187 t<sub>sat</sub>'],
          ['&rho;', 'water density in kg/m³ as a function of t in &deg;C (peaks at 4 &deg;C)']
        ]
      },

      // ==================== FLUID MECHANICS (Pages 3–4) ====================
      {
        id: 'pp-fm-props-visc',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Specific Weight, Dynamic & Kinematic Viscosity',
        latex: String.raw`\gamma = \frac{W}{V} = \rho g,\qquad \mu_d = \frac{F/A}{dv/dy},\qquad \mu_k = \frac{\mu_d}{\rho}`,
        fallbackHtml: '&gamma; = W/V = &rho;g, &mu;<sub>d</sub> = (F/A)/(dv/dy), &mu;<sub>k</sub> = &mu;<sub>d</sub>/&rho;',
        legend: [
          ['&gamma;, &rho;', 'specific weight (N/m³, &gamma;<sub>w</sub> = 9.81 kN/m³) and density (&rho;<sub>w</sub> = 1000 kg/m³)'],
          ['&mu;<sub>d</sub>', 'dynamic viscosity (Pa&middot;s); Newtonian shear stress &tau; = &mu;<sub>d</sub>(dv/dy)'],
          ['&mu;<sub>k</sub>', 'kinematic viscosity (m²/s)']
        ]
      },
      {
        id: 'pp-fm-capillary',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Surface Tension & Capillary Rise (Jurin\'s Law)',
        latex: String.raw`\sigma_{\text{bubble}} = \frac{PR}{4},\qquad \sigma_{\text{droplet}} = \frac{PR}{2},\qquad h = \frac{4\sigma\cos\theta}{\gamma d}`,
        fallbackHtml: '&sigma;<sub>bubble</sub> = PR/4, &sigma;<sub>droplet</sub> = PR/2, h = 4&sigma;cos&theta;/(&gamma;d)',
        legend: [
          ['&sigma;', 'surface tension (N/m; water: 0.076 at 0 &deg;C, 0.059 at 100 &deg;C)'],
          ['R, d', 'bubble/droplet radius R; capillary tube inside diameter d'],
          ['&theta;', 'contact angle (< 90&deg; water rises; > 90&deg; mercury depresses)']
        ]
      },
      {
        id: 'pp-fm-statics',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Hydrostatic Pressure & Buoyancy (Archimedes)',
        latex: String.raw`P = P_o \pm \gamma h,\qquad F_b = \gamma V_d = W_d,\qquad \frac{V_{\text{sub}}}{V_{\text{body}}} = \frac{SG_{\text{body}}}{SG_{\text{fluid}}}`,
        fallbackHtml: 'P = P<sub>o</sub> &plusmn; &gamma;h, F<sub>b</sub> = &gamma;V<sub>d</sub> = W<sub>d</sub>, V<sub>sub</sub>/V<sub>body</sub> = SG<sub>body</sub>/SG<sub>fluid</sub>',
        legend: [
          ['&plusmn;&gamma;h', '+ going down in a liquid, &minus; going up (Pascal: P<sub>x</sub> = P<sub>y</sub> = P<sub>z</sub>)'],
          ['F<sub>b</sub>, V<sub>d</sub>', 'buoyant force equals weight of displaced fluid'],
          ['Floating', 'floats if &rho;<sub>b</sub> < &rho;<sub>f</sub>, suspended if equal, sinks if >']
        ]
      },
      {
        id: 'pp-fm-hydro-plane',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Hydrostatic Force on Plane & Inclined Surfaces',
        latex: String.raw`F = \gamma \bar{h} A_p,\qquad \bar{y} = \frac{\bar{h}}{\sin\theta},\qquad e = \frac{I_g}{A_p \bar{y}},\qquad y_p = \bar{y} + e`,
        fallbackHtml: 'F = &gamma;h&#772;A<sub>p</sub>, y&#772; = h&#772;/sin&theta;, e = I<sub>g</sub>/(A<sub>p</sub>y&#772;), y<sub>p</sub> = y&#772; + e',
        legend: [
          ['h&#772;, y&#772;', 'vertical depth and slant distance to area centroid CG'],
          ['e, I<sub>g</sub>', 'eccentricity (CP below CG) and centroidal moment of inertia'],
          ['&theta;', 'inclination angle of plane from free surface (90&deg; for vertical)']
        ]
      },
      {
        id: 'pp-fm-hydro-curved',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Hydrostatic Force on Curved Surfaces',
        latex: String.raw`F_x = \gamma \bar{h} A_p,\qquad F_y = \gamma V_d,\qquad F = \sqrt{F_x^2 + F_y^2},\qquad \theta = \tan^{-1}\!\left(\frac{F_y}{F_x}\right)`,
        fallbackHtml: 'F<sub>x</sub> = &gamma;h&#772;A<sub>p</sub>, F<sub>y</sub> = &gamma;V<sub>d</sub>, F = &radic;(F<sub>x</sub>&sup2; + F<sub>y</sub>&sup2;)',
        legend: [
          ['F<sub>x</sub>, A<sub>p</sub>', 'horizontal force on vertical projection A<sub>p</sub> of the curved gate'],
          ['F<sub>y</sub>, V<sub>d</sub>', 'vertical force equals weight of real or imaginary fluid volume directly above the curve']
        ]
      },
      {
        id: 'pp-fm-bernoulli',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Continuity & Bernoulli Energy Equation',
        latex: String.raw`\rho_1 A_1 v_1 = \rho_2 A_2 v_2,\qquad \frac{v_1^2}{2g} + \frac{P_1}{\gamma} + z_1 = \frac{v_2^2}{2g} + \frac{P_2}{\gamma} + z_2 + h_L`,
        fallbackHtml: '&rho;<sub>1</sub>A<sub>1</sub>v<sub>1</sub> = &rho;<sub>2</sub>A<sub>2</sub>v<sub>2</sub>, v<sub>1</sub>&sup2;/2g + P<sub>1</sub>/&gamma; + z<sub>1</sub> = v<sub>2</sub>&sup2;/2g + P<sub>2</sub>/&gamma; + z<sub>2</sub> + h<sub>L</sub>',
        legend: [
          ['v&sup2;/2g, P/&gamma;, z', 'velocity head, pressure head, and elevation head (HGL = P/&gamma; + z; EGL = HGL + v&sup2;/2g)'],
          ['h<sub>L</sub>', 'total head loss between sections 1 and 2 (add pump head upstream if present)']
        ]
      },
      {
        id: 'pp-fm-pipe-loss',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Reynolds Number, Darcy-Weisbach & Pipe Networks',
        latex: String.raw`Re = \frac{\rho v D}{\mu_d} = \frac{vD}{\mu_k},\qquad h_L = f\frac{L}{D}\frac{v^2}{2g},\qquad h_m = K\frac{v^2}{2g}`,
        fallbackHtml: 'Re = &rho;vD/&mu;<sub>d</sub>, h<sub>L</sub> = f(L/D)(v&sup2;/2g), h<sub>m</sub> = K(v&sup2;/2g)',
        legend: [
          ['Re', '< 2000 laminar (f = 64/Re), 2000–4000 transition, > 4000 turbulent'],
          ['K', 'minor-loss coefficient for valves, bends, and entrances'],
          ['Series / Parallel', 'series: Q same, h<sub>L</sub> = &Sigma;h<sub>Li</sub>; parallel: Q = &Sigma;Q<sub>i</sub>, h<sub>L</sub> same']
        ]
      },
      {
        id: 'pp-fm-orifice-weir',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Orifice Jet, Weirs, Tank Draining & Drag Force',
        latex: String.raw`Q = C_d A_o\sqrt{2gh},\qquad Q_{\text{rect}} = C_d L h^{3/2},\qquad Q_{\text{tri}} = C_d h^{5/2},\qquad F_d = C_d \gamma A_p \frac{v^2}{2g}`,
        fallbackHtml: 'Q = C<sub>d</sub>A<sub>o</sub>&radic;(2gh), Q<sub>rect</sub> = C<sub>d</sub>Lh<sup>3/2</sup>, Q<sub>tri</sub> = C<sub>d</sub>h<sup>5/2</sup>, F<sub>d</sub> = C<sub>d</sub>&gamma;A<sub>p</sub>v&sup2;/2g',
        legend: [
          ['v = C<sub>v</sub>&radic;(2gh)', 'orifice jet velocity under head h (ideal C<sub>v</sub> = C<sub>d</sub> = 1)'],
          ['t = &int;(dV/Q<sub>w</sub>)', 'tank draining time from h<sub>1</sub> to h<sub>2</sub> with dV = A dh'],
          ['F<sub>d</sub>', 'fluid drag force on projected area A<sub>p</sub>']
        ]
      },
      {
        id: 'pp-fm-compressible',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Compressible Flow: Mach Number & Stagnation',
        latex: String.raw`M = \frac{v}{c},\qquad c = \sqrt{1000kRT},\qquad \frac{T_0}{T} = 1 + \frac{k-1}{2}M^2,\qquad \frac{P_0}{P} = \left(\frac{T_0}{T}\right)^{\frac{k}{k-1}}`,
        fallbackHtml: 'M = v/c, c = &radic;(1000kRT), T<sub>0</sub>/T = 1 + [(k&minus;1)/2]M&sup2;, P<sub>0</sub>/P = (T<sub>0</sub>/T)<sup>k/(k&minus;1)</sup>',
        legend: [
          ['c', 'speed of sound in m/s (R in kJ/kg&middot;K, T in K); M < 1 subsonic, M > 1 supersonic'],
          ['T<sub>0</sub>, H<sub>0</sub>', 'stagnation state: T<sub>0</sub> = T + v&sup2;/(2000C<sub>p</sub>), H<sub>0</sub> = h + v&sup2;/2000 (SI)'],
          ['&rho;<sub>0</sub>/&rho;', 'equals (T<sub>0</sub>/T)<sup>1/(k&minus;1)</sup>']
        ]
      },
      {
        id: 'pp-fm-choked',
        subject: 'power-plant',
        topics: ['pp-fluids'],
        category: '2d',
        measure: 'other',
        title: 'Critical (Choked Nozzle, M = 1) Ratios',
        latex: String.raw`\frac{T_c}{T_0} = \frac{2}{k + 1},\qquad \frac{P_c}{P_0} = \left(\frac{2}{k + 1}\right)^{\frac{k}{k - 1}},\qquad \frac{\rho_c}{\rho_0} = \left(\frac{2}{k + 1}\right)^{\frac{1}{k - 1}}`,
        fallbackHtml: 'T<sub>c</sub>/T<sub>0</sub> = 2/(k+1), P<sub>c</sub>/P<sub>0</sub> = [2/(k+1)]<sup>k/(k&minus;1)</sup>, &rho;<sub>c</sub>/&rho;<sub>0</sub> = [2/(k+1)]<sup>1/(k&minus;1)</sup>',
        legend: [
          ['c, 0', 'critical throat state (M = 1) and stagnation chamber state'],
          ['k = 1.4 (air)', 'T<sub>c</sub>/T<sub>0</sub> = 0.8333, P<sub>c</sub>/P<sub>0</sub> = 0.5283, &rho;<sub>c</sub>/&rho;<sub>0</sub> = 0.6339']
        ]
      },

      // ==================== GAS POWER CYCLES (Pages 5–6) ====================
      {
        id: 'pp-gc-piston',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'volume',
        title: 'Piston-Engine Geometry, Compression Ratio & MEP',
        latex: String.raw`V_d = \frac{\pi}{4}D^2 L,\qquad V_c = cV_d,\qquad r_k = \frac{V_d + V_c}{V_c} = \frac{1 + c}{c},\qquad MEP = \frac{W_{\text{net}}}{V_d}`,
        fallbackHtml: 'V<sub>d</sub> = (&pi;/4)D&sup2;L, V<sub>c</sub> = cV<sub>d</sub>, r<sub>k</sub> = (1+c)/c, MEP = W<sub>net</sub>/V<sub>d</sub>',
        legend: [
          ['D, L', 'cylinder bore diameter and piston stroke (TDC to BDC)'],
          ['c, r<sub>k</sub>', 'fractional clearance and compression ratio V<sub>1</sub>/V<sub>2</sub>'],
          ['MEP', 'mean effective pressure; T<sub>2</sub> = T<sub>1</sub>r<sub>k</sub><sup>k&minus;1</sup> for isentropic compression']
        ]
      },
      {
        id: 'pp-gc-otto',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Otto Cycle (Spark Ignition)',
        latex: String.raw`e_{\text{Otto}} = 1 - \frac{1}{r_k^{k - 1}},\qquad Q_A = mC_v(T_3 - T_2),\qquad Q_R = mC_v(T_4 - T_1)`,
        fallbackHtml: 'e<sub>Otto</sub> = 1 &minus; 1/r<sub>k</sub><sup>k&minus;1</sup>, Q<sub>A</sub> = mC<sub>v</sub>(T<sub>3</sub>&minus;T<sub>2</sub>), Q<sub>R</sub> = mC<sub>v</sub>(T<sub>4</sub>&minus;T<sub>1</sub>)',
        legend: [
          ['Processes', '1&rarr;2 &amp; 3&rarr;4 isentropic; 2&rarr;3 &amp; 4&rarr;1 constant volume (P<sub>2</sub>/T<sub>2</sub> = P<sub>3</sub>/T<sub>3</sub>)'],
          ['r<sub>k</sub>', 'compression ratio V<sub>1</sub>/V<sub>2</sub> (higher r<sub>k</sub> raises efficiency)']
        ]
      },
      {
        id: 'pp-gc-diesel',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Diesel Cycle (Compression Ignition)',
        latex: String.raw`e_{\text{Diesel}} = 1 - \frac{1}{r_k^{k - 1}}\!\left[\frac{r_c^k - 1}{k(r_c - 1)}\right],\qquad r_c = \frac{V_3}{V_2},\qquad r_k = r_e r_c`,
        fallbackHtml: 'e<sub>Diesel</sub> = 1 &minus; (1/r<sub>k</sub><sup>k&minus;1</sup>)[(r<sub>c</sub><sup>k</sup>&minus;1)/(k(r<sub>c</sub>&minus;1))]',
        legend: [
          ['Q<sub>A</sub>, Q<sub>R</sub>', 'Q<sub>A</sub> = mC<sub>p</sub>(T<sub>3</sub>&minus;T<sub>2</sub>) at P = c (V<sub>2</sub>/T<sub>2</sub> = V<sub>3</sub>/T<sub>3</sub>); Q<sub>R</sub> = mC<sub>v</sub>(T<sub>4</sub>&minus;T<sub>1</sub>) at V = c'],
          ['r<sub>c</sub>, r<sub>e</sub>', 'cut-off ratio V<sub>3</sub>/V<sub>2</sub> and expansion ratio V<sub>4</sub>/V<sub>3</sub>']
        ]
      },
      {
        id: 'pp-gc-dual',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Dual Cycle & Cycle Comparison',
        latex: String.raw`e_{\text{Dual}} = 1 - \frac{1}{r_k^{k - 1}}\!\left[\frac{r_p r_c^k - 1}{(r_p - 1) + k r_p (r_c - 1)}\right],\qquad r_p = \frac{P_3}{P_2}`,
        fallbackHtml: 'e<sub>Dual</sub> = 1 &minus; (1/r<sub>k</sub><sup>k&minus;1</sup>)[(r<sub>p</sub>r<sub>c</sub><sup>k</sup>&minus;1)/((r<sub>p</sub>&minus;1)+kr<sub>p</sub>(r<sub>c</sub>&minus;1))]',
        legend: [
          ['Q<sub>AT</sub>', 'Q<sub>AV</sub> + Q<sub>AP</sub> = mC<sub>v</sub>(T<sub>3</sub>&minus;T<sub>2</sub>) + mC<sub>p</sub>(T<sub>4</sub>&minus;T<sub>3</sub>); Q<sub>R</sub> = mC<sub>v</sub>(T<sub>5</sub>&minus;T<sub>1</sub>)'],
          ['Special cases', 'r<sub>c</sub> = 1 reduces to Otto; r<sub>p</sub> = 1 reduces to Diesel']
        ]
      },
      {
        id: 'pp-gc-stirling',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Stirling & Ericsson Cycles (Regenerative)',
        latex: String.raw`Q_A = T_H(s_2 - s_1),\qquad Q_R = T_L(s_3 - s_4),\qquad e = 1 - \frac{T_L}{T_H} = e_{\text{Carnot}}`,
        fallbackHtml: 'Q<sub>A</sub> = T<sub>H</sub>(s<sub>2</sub>&minus;s<sub>1</sub>), Q<sub>R</sub> = T<sub>L</sub>(s<sub>3</sub>&minus;s<sub>4</sub>), e = 1 &minus; T<sub>L</sub>/T<sub>H</sub>',
        legend: [
          ['Stirling', '2 isothermal + 2 constant-volume (V = c) regenerative processes'],
          ['Ericsson', '2 isothermal + 2 constant-pressure (P = c) regenerative processes']
        ]
      },
      {
        id: 'pp-gc-brayton',
        subject: 'power-plant',
        topics: ['pp-gas-cycles'],
        category: '2d',
        measure: 'other',
        title: 'Ideal Simple Brayton Cycle (Gas Turbine)',
        latex: String.raw`e_{\text{Brayton}} = 1 - \frac{1}{r_p^{(k - 1)/k}},\qquad BWR = \frac{W_c}{W_t},\qquad T_{2,\text{opt}} = T_4 = \sqrt{T_1 T_3}`,
        fallbackHtml: 'e<sub>Brayton</sub> = 1 &minus; 1/r<sub>p</sub><sup>(k&minus;1)/k</sup>, BWR = W<sub>c</sub>/W<sub>t</sub>, T<sub>2</sub> = T<sub>4</sub> = &radic;(T<sub>1</sub>T<sub>3</sub>)',
        legend: [
          ['r<sub>p</sub>', 'pressure ratio P<sub>2</sub>/P<sub>1</sub> = P<sub>3</sub>/P<sub>4</sub>; T<sub>2</sub>/T<sub>1</sub> = T<sub>3</sub>/T<sub>4</sub> = r<sub>p</sub><sup>(k&minus;1)/k</sup>'],
          ['W<sub>c</sub>, W<sub>t</sub>', 'W<sub>c</sub> = mC<sub>p</sub>(T<sub>2</sub>&minus;T<sub>1</sub>), W<sub>t</sub> = mC<sub>p</sub>(T<sub>3</sub>&minus;T<sub>4</sub>), Q<sub>A</sub> = mC<sub>p</sub>(T<sub>3</sub>&minus;T<sub>2</sub>)'],
          ['T<sub>2</sub> = &radic;(T<sub>1</sub>T<sub>3</sub>)', 'optimum pressure ratio condition for maximum net work']
        ]
      }
    ],
    problems: [],
    varColors: {
      'pp-th-press-temp': { P: 'c1', K: 'c2' },
      'pp-th-basic-props': { v: 'c1', H: 'c2', S: 'c4' },
      'pp-th-ideal-gas': { P: 'c1', V: 'c2', T: 'c4' },
      'pp-th-spec-heats': { R: 'c1', k: 'c2' },
      'pp-th-sfee': { Q: 'c1', W: 'c2', H: 'c3' },
      'pp-th-carnot': { T_H: 'c1', T_L: 'c2' },
      'pp-th-iso-proc': { Q: 'c1', W: 'c2' },
      'pp-th-isothermal': { W: 'c1', T: 'c2' },
      'pp-th-isentropic': { k: 'c1', T: 'c2' },
      'pp-th-polytropic': { n: 'c1', k: 'c2' },
      'pp-th-wet-steam': { x: 'c1', h: 'c2' },
      'pp-th-irrev-adiab': { h_1: 'c1', h_2: 'c2' },
      'pp-th-approx-steam': { t: 'c1', P: 'c2' },
      'pp-fm-props-visc': { g: 'c1', F: 'c2' },
      'pp-fm-capillary': { P: 'c1', R: 'c2', h: 'c3' },
      'pp-fm-statics': { P: 'c1', h: 'c2', F_b: 'c3' },
      'pp-fm-hydro-plane': { F: 'c1', e: 'c2' },
      'pp-fm-hydro-curved': { F_x: 'c1', F_y: 'c2' },
      'pp-fm-bernoulli': { v: 'c1', P: 'c2', z: 'c3' },
      'pp-fm-pipe-loss': { Re: 'c1', f: 'c2', h_L: 'c3' },
      'pp-fm-orifice-weir': { Q: 'c1', h: 'c2', F_d: 'c3' },
      'pp-fm-compressible': { M: 'c1', c: 'c2', k: 'c4' },
      'pp-fm-choked': { k: 'c1', P_c: 'c2' },
      'pp-gc-piston': { D: 'c1', L: 'c2', r_k: 'c4' },
      'pp-gc-otto': { r_k: 'c1', k: 'c2' },
      'pp-gc-diesel': { r_k: 'c1', r_c: 'c2', k: 'c4' },
      'pp-gc-dual': { r_p: 'c1', r_c: 'c2', r_k: 'c4' },
      'pp-gc-stirling': { T_H: 'c1', T_L: 'c2' },
      'pp-gc-brayton': { r_p: 'c1', k: 'c2' }
    },
    breakdowns: {
      'pp-th-press-temp': {
        latex: String.raw`P_{\text{abs}} = P_{\text{atm}} + P_{\text{gage}} \quad\text{or}\quad P_{\text{atm}} - P_{\text{vac}}`,
        fallback: 'Add gage pressure above atmosphere; subtract vacuum pressure below atmosphere'
      },
      'pp-th-basic-props': {
        latex: String.raw`H = \underbrace{U}_{\text{internal energy}} + \underbrace{PV}_{\text{flow work}}`,
        fallback: 'Enthalpy = Internal energy + PV flow work'
      },
      'pp-th-ideal-gas': {
        latex: String.raw`\underbrace{P}_{\text{kPa}}\underbrace{V}_{\text{m}^3} = \underbrace{m}_{\text{kg}}\underbrace{R}_{\text{kJ/(kg}\cdot\text{K)}}\underbrace{T}_{\text{K}}`,
        fallback: 'kPa × m³ = kJ matches kg × kJ/(kg·K) × K directly'
      },
      'pp-th-spec-heats': {
        latex: String.raw`C_p = C_v + R \implies C_v = \frac{R}{k - 1},\quad C_p = \frac{kR}{k - 1}`,
        fallback: 'Divide R by (k−1) for Cv; multiply Cv by k for Cp'
      },
      'pp-th-sfee': {
        latex: String.raw`\text{Energy In } (PE_1 + KE_1 + H_1 + Q) = \text{Energy Out } (W + PE_2 + KE_2 + H_2)`,
        fallback: 'Total energy entering steady-flow control volume equals total energy leaving'
      },
      'pp-th-carnot': {
        latex: String.raw`COP_{HP} = \frac{T_H}{T_H - T_L} = \frac{T_L + (T_H - T_L)}{T_H - T_L} = COP_R + 1`,
        fallback: 'Heat pump delivers both cold-side heat and compressor work (+1)'
      },
      'pp-th-iso-proc': {
        latex: String.raw`\text{Isometric: } W_{nf}=0,\; Q=\Delta U \qquad|\qquad \text{Isobaric: } W_{sf}=0,\; Q=\Delta H`,
        fallback: 'V=c puts all heat into ΔU; P=c puts all heat into ΔH'
      },
      'pp-th-isothermal': {
        latex: String.raw`\Delta T = 0 \implies \Delta U = 0 \implies Q = W_{nf} = W_{sf} = P_1 V_1 \ln\!\left(\frac{P_1}{P_2}\right)`,
        fallback: 'At constant T, all heat added converts directly into work'
      },
      'pp-th-isentropic': {
        latex: String.raw`Q = 0 \implies W_{nf} = -\Delta U = \frac{P_2 V_2 - P_1 V_1}{1 - k},\qquad W_{sf} = kW_{nf}`,
        fallback: 'Zero heat transfer; steady-flow work is k times non-flow work'
      },
      'pp-th-polytropic': {
        latex: String.raw`C_n = C_v\frac{k - n}{1 - n} \implies Q = mC_n(T_2 - T_1)`,
        fallback: 'Polytropic specific heat Cn handles heat transfer for any exponent n'
      },
      'pp-th-wet-steam': {
        latex: String.raw`h = \underbrace{h_f}_{\text{sat. liquid}} + \underbrace{x}_{\text{vapor fraction}}\underbrace{(h_g - h_f)}_{h_{fg}}`,
        fallback: 'Linear interpolation between saturated liquid (x=0) and saturated vapor (x=1)'
      },
      'pp-th-irrev-adiab': {
        latex: String.raw`\eta_{\text{exp}} = \frac{\text{actual drop}}{\text{ideal drop}} < 1,\qquad \eta_{\text{comp}} = \frac{\text{ideal rise}}{\text{actual rise}} < 1`,
        fallback: 'Always place smaller Δh on top so efficiency stays ≤ 1'
      },
      'pp-th-approx-steam': {
        latex: String.raw`h_f \approx 4.187\,t_{\text{sat}}\;\;({}^\circ\text{C}),\qquad h_g \approx 2500.9 + 1.82\,t_{\text{sat}}`,
        fallback: 'Quick low-temperature steam estimates without steam tables'
      },
      'pp-fm-props-visc': {
        latex: String.raw`\tau = \frac{F}{A} = \mu_d\frac{dv}{dy},\qquad \mu_k = \frac{\mu_d}{\rho}`,
        fallback: 'Dynamic viscosity links shear stress to velocity gradient; divide by ρ for kinematic'
      },
      'pp-fm-capillary': {
        latex: String.raw`\text{Soap bubble (2 films): } P = \frac{4\sigma}{R} \quad|\quad \text{Droplet (1 film): } P = \frac{2\sigma}{R}`,
        fallback: 'Soap bubble has inside and outside films, doubling pressure jump'
      },
      'pp-fm-statics': {
        latex: String.raw`\text{Floating: } W = F_b \implies \rho_{\text{body}} V_{\text{body}} = \rho_{\text{fluid}} V_{\text{sub}}`,
        fallback: 'Submerged volume fraction equals body-to-fluid density ratio'
      },
      'pp-fm-hydro-plane': {
        latex: String.raw`\text{CP always lies below CG by } e = \frac{I_g}{A_p \bar{y}}`,
        fallback: 'Pressure increases with depth, shifting center of pressure below centroid'
      },
      'pp-fm-hydro-curved': {
        latex: String.raw`F_x = \text{force on vertical shadow},\qquad F_y = \text{weight of fluid column above}`,
        fallback: 'Split curved-gate force into vertical-projection Fx and fluid-weight Fy'
      },
      'pp-fm-bernoulli': {
        latex: String.raw`\underbrace{\frac{v_1^2}{2g} + \frac{P_1}{\gamma} + z_1}_{\text{EGL}_1} = \underbrace{\frac{v_2^2}{2g} + \frac{P_2}{\gamma} + z_2}_{\text{EGL}_2} + h_L`,
        fallback: 'Total head (EGL) drops strictly by head loss hL along flow direction'
      },
      'pp-fm-pipe-loss': {
        latex: String.raw`h_{L,\text{total}} = \left(f\frac{L}{D} + \sum K\right)\frac{v^2}{2g}`,
        fallback: 'Combine major pipe friction and minor fitting losses times velocity head'
      },
      'pp-fm-orifice-weir': {
        latex: String.raw`\text{Orifice: } Q \propto h^{1/2} \quad|\quad \text{Rect. weir: } Q \propto h^{3/2} \quad|\quad \text{Tri. weir: } Q \propto h^{5/2}`,
        fallback: 'Exponent of head increases by +1 from orifice to rectangular to V-notch weir'
      },
      'pp-fm-compressible': {
        latex: String.raw`T_0 = T\left(1 + \frac{k - 1}{2}M^2\right),\qquad c = \sqrt{1000kRT}`,
        fallback: 'Bringing gas to rest converts kinetic energy into stagnation temperature rise'
      },
      'pp-fm-choked': {
        latex: String.raw`\text{Set } M = 1 \text{ in } \frac{T_0}{T} = 1 + \frac{k-1}{2}M^2 \implies \frac{T_c}{T_0} = \frac{2}{k+1}`,
        fallback: 'Sonic throat (M = 1) fixes T, P, and ρ ratios as pure functions of k'
      },
      'pp-gc-piston': {
        latex: String.raw`r_k = \frac{V_{\text{BDC}}}{V_{\text{TDC}}} = \frac{V_d + V_c}{V_c} = 1 + \frac{1}{c}`,
        fallback: 'Compression ratio = total cylinder volume divided by clearance volume'
      },
      'pp-gc-otto': {
        latex: String.raw`e_{\text{Otto}} = 1 - \frac{T_1}{T_2} = 1 - \frac{1}{r_k^{k - 1}}`,
        fallback: 'Ideal Otto efficiency depends solely on compression ratio rk and k'
      },
      'pp-gc-diesel': {
        latex: String.raw`e_{\text{Diesel}} = 1 - \frac{1}{r_k^{k - 1}}\underbrace{\left[\frac{r_c^k - 1}{k(r_c - 1)}\right]}_{> 1 \text{ (lowers } e \text{ vs. Otto at same } r_k)}`,
        fallback: 'Cut-off bracket > 1 makes Diesel lower than Otto at the exact same rk'
      },
      'pp-gc-dual': {
        latex: String.raw`\text{Same } r_k:\; e_{\text{Otto}} > e_{\text{Dual}} > e_{\text{Diesel}} \quad|\quad \text{Same } P_{\max}/T_{\max}:\; e_{\text{Diesel}} > e_{\text{Dual}} > e_{\text{Otto}}`,
        fallback: 'Ranking flips depending on whether rk or peak pressure/temperature is fixed'
      },
      'pp-gc-stirling': {
        latex: String.raw`\text{Perfect regeneration} \implies Q_{\text{regen,in}} = Q_{\text{regen,out}} \implies e = 1 - \frac{T_L}{T_H}`,
        fallback: 'Internal heat storage lets Stirling and Ericsson match Carnot efficiency'
      },
      'pp-gc-brayton': {
        latex: String.raw`e_{\text{Brayton}} = 1 - \frac{1}{r_p^{(k-1)/k}},\qquad r_{p,\text{max } W} = \left(\frac{T_3}{T_1}\right)^{\frac{k}{2(k-1)}}`,
        fallback: 'Peak net work occurs when compressor exit temp T2 equals turbine exit temp T4'
      }
    },
    notes: {
      'pp-th-press-temp': {
        intuition: 'Always convert temperatures to K or °R and pressures to absolute before using gas laws, Carnot efficiency, or entropy. Temperature differences ΔT have no +273 or +460 offset.',
        trap: 'Vacuum gage pressure is negative: P_abs = P_atm − P_vac (1 atm = 101.325 kPa = 14.7 psi).'
      },
      'pp-th-basic-props': {
        intuition: 'Specific volume v is the exact reciprocal of density ρ. Enthalpy H packages internal energy U plus boundary flow work PV together for open-system balances.',
        trap: 'Standard reference for SG is water (1000 kg/m³) for liquids, but air for gases.'
      },
      'pp-th-ideal-gas': {
        intuition: 'Use kPa, m³, kg, kJ/(kg·K), and K together—every unit cancels cleanly without extra conversion factors.',
        trap: 'Never plug °C, °F, or gage pressure into PV = mRT or P1V1/T1 = P2V2/T2.'
      },
      'pp-th-spec-heats': {
        intuition: 'Cp is always larger than Cv by exactly R because heating at constant pressure also performs expansion work PΔV.',
        trap: 'ΔU = mCvΔT and ΔH = mCpΔT hold for EVERY ideal-gas process, even when volume or pressure is changing.'
      },
      'pp-th-sfee': {
        intuition: 'Draw a boundary around the turbine, pump, or nozzle: everything entering (PE1 + KE1 + H1 + Q) equals everything leaving (PE2 + KE2 + H2 + W).',
        trap: 'Sign convention: heat IN is positive (+Q) and work OUT is positive (+W); check kJ/kg vs J/kg when keeping KE = v²/2000.'
      },
      'pp-th-carnot': {
        intuition: 'Carnot gives the absolute thermodynamic ceiling between two temperatures. The same machine running as a heat pump always beats its refrigerator COP by exactly +1.',
        trap: 'Temperatures TH and TL MUST be in Kelvin or Rankine—using °C gives wildly wrong efficiencies.'
      },
      'pp-th-iso-proc': {
        intuition: 'Rigid tank (V=c) has zero piston movement so W_nf = 0 and Q = ΔU. Free-moving weighted piston (P=c) has W_nf = PΔV and Q = ΔH.',
        trap: 'Notice the steady-flow swap: W_sf = V(P1 − P2) for V=c (like a pump), while W_sf = 0 for P=c (like a boiler).'
      },
      'pp-th-isothermal': {
        intuition: 'At constant temperature an ideal gas stores zero extra internal energy (ΔU = 0), so every joule of heat added leaves immediately as work.',
        trap: 'Be consistent with logarithm ratio: ln(V2/V1) = ln(P1/P2) — flipping the pressure ratio reverses the sign of work.'
      },
      'pp-th-isentropic': {
        intuition: 'Isentropic means reversible and adiabatic (Q = 0, ΔS = 0), the ideal benchmark for turbines, compressors, and engine compression strokes.',
        trap: 'Denominator is (1 − k), NOT (k − 1), when numerator is (T2 − T1); steady-flow work is k times non-flow work.'
      },
      'pp-th-polytropic': {
        intuition: 'Polytropic PV^n = c unifies all processes: n = 0 (isobaric), n = 1 (isothermal), n = k (isentropic), and n = ∞ (isometric).',
        trap: 'Cn can be negative when 1 < n < k (meaning heat is rejected even while temperature rises during compression).'
      },
      'pp-th-wet-steam': {
        intuition: 'Always identify the steam state first by comparing given t or P against t_sat / P_sat, then read tables or interpolate linearly with quality x.',
        trap: 'Quality x is the VAPOR mass fraction; moisture content y is the LIQUID fraction (x = 1 − y).'
      },
      'pp-th-irrev-adiab': {
        intuition: 'Friction increases exit entropy (s2\' > s2) and exit enthalpy (h2\' > h2) in both turbines and compressors—reducing turbine output and raising compressor input.',
        trap: 'Never invert the ratio: turbine puts actual drop on top, compressor puts ideal rise on top.'
      },
      'pp-th-approx-steam': {
        intuition: 'Handy board-exam fallback when no steam table is given for low-temperature moist air or chilled water calculations.',
        trap: 'Watch unit limits: hg = 2500.9 + 1.82 t_sat is kJ/kg for −10 to 50 °C; English form 1060.9 + 0.435 t_F is Btu/lb for 15 to 120 °F.'
      },
      'pp-fm-props-visc': {
        intuition: 'Dynamic viscosity μ_d measures internal resistance to shear; kinematic viscosity μ_k = μ_d / ρ divides out fluid inertia for Reynolds calculations.',
        trap: 'Do not mix N/m³ with kN/m³ when computing γ = ρg (water is 9810 N/m³ = 9.81 kN/m³).'
      },
      'pp-fm-capillary': {
        intuition: 'Smaller tube diameter d produces higher capillary rise h. Wetting fluids like water (θ < 90°) rise; non-wetting mercury (θ > 90°, cos θ < 0) drops.',
        trap: 'Soap bubbles have TWO air-liquid surfaces (PR/4), whereas a liquid droplet or submerged air bubble has ONE surface (PR/2).'
      },
      'pp-fm-statics': {
        intuition: 'Pressure depends only on fluid specific weight and vertical depth h, never on tank width or shape. Floating objects displace their own total weight.',
        trap: 'For rising in a gas atmosphere, P_abs = P_atm − h·γ_gas; for liquid under top gas pressure P_t, P_bottom = P_t + ρgh.'
      },
      'pp-fm-hydro-plane': {
        intuition: 'Force magnitude depends only on centroid depth h̄, while its point of application (CP) always sits slightly deeper than CG by eccentricity e = Ig/(Ap·ȳ).',
        trap: 'For inclined planes, use slant distance ȳ = h̄/sin θ in e = Ig/(Ap·ȳ), not vertical depth h̄.'
      },
      'pp-fm-hydro-curved': {
        intuition: 'Never integrate pressure over a curved arc directly—compute Fx on the flat vertical shadow and Fy as the weight of liquid vertically above the curve.',
        trap: 'If liquid sits BELOW the curved gate, Fy still equals γVd of the imaginary column up to the free surface, but points UPWARD.'
      },
      'pp-fm-bernoulli': {
        intuition: 'Bernoulli tracks mechanical energy per unit weight (head in meters). Energy Grade Line (EGL) always stays above Hydraulic Grade Line (HGL) by velocity head v²/2g.',
        trap: 'Add pump head h_pump on the UPSTREAM (left) side and head loss h_L / turbine head on the DOWNSTREAM (right) side.'
      },
      'pp-fm-pipe-loss': {
        intuition: 'Series pipes carry identical flow Q while head losses add; parallel pipes share identical head loss hL while flows add (just like electrical resistors).',
        trap: 'Do not confuse Darcy friction factor f with Fanning friction factor f_f (f = 4 f_f); for laminar circular flow, Darcy f = 64/Re.'
      },
      'pp-fm-orifice-weir': {
        intuition: 'Ideal orifice jet obeys Torricelli v = √(2gh); actual flow shrinks by discharge coefficient Cd = Cv·Cc.',
        trap: 'Remember the weir head exponents: 3/2 for rectangular weir, 5/2 for triangular (V-notch) weir.'
      },
      'pp-fm-compressible': {
        intuition: 'Stagnation properties (T0, P0, ρ0) represent the state reached if a high-speed gas is decelerated isentropically to zero velocity.',
        trap: 'In c = √(1000 k R T) and T0 = T + v²/(2000 Cp), the 1000/2000 factors convert kJ to J in SI units—do not omit them.'
      },
      'pp-fm-choked': {
        intuition: 'Once throat Mach number hits M = 1, the nozzle is choked: lowering downstream back pressure further cannot increase mass flow rate.',
        trap: 'For air (k = 1.4), remember P_c / P_0 = 0.5283—if downstream pressure ratio is below 0.5283, the throat is choked.'
      },
      'pp-gc-piston': {
        intuition: 'MEP is the imaginary constant pressure over one full stroke that produces the exact same net work as the real varying-pressure cycle.',
        trap: 'Clearance c = Vc/Vd is a decimal fraction (e.g., 5% = 0.05 gives rk = 1.05/0.05 = 21).'
      },
      'pp-gc-otto': {
        intuition: 'Otto models spark-ignition gasoline engines where combustion happens rapidly at TDC (constant volume).',
        trap: 'Always use absolute temperatures (K or °R) for T1, T2, T3, T4—and remember T4/T1 = T3/T2 = P3/P2.'
      },
      'pp-gc-diesel': {
        intuition: 'Diesel ignites fuel by high compression alone, adding heat at constant pressure while the piston starts moving down (cut-off ratio rc = V3/V2).',
        trap: 'Use Cp for Diesel heat addition QA (P = c) and Cv for heat rejection QR (V = c), and verify rk = re·rc.'
      },
      'pp-gc-dual': {
        intuition: 'Dual cycle models modern high-speed diesels: part of fuel burns at constant volume (pressure ratio rp) and the rest at constant pressure (cut-off ratio rc).',
        trap: 'Same rk gives Otto > Dual > Diesel, but at the same peak pressure/temperature, Diesel > Dual > Otto.'
      },
      'pp-gc-stirling': {
        intuition: 'With an ideal regenerator transferring heat internally between the two constant-V (Stirling) or constant-P (Ericsson) legs, both achieve Carnot efficiency.',
        trap: 'External heat addition and rejection occur strictly along the isothermal legs at TH and TL.'
      },
      'pp-gc-brayton': {
        intuition: 'Higher pressure ratio rp raises ideal Brayton efficiency, while back-work ratio BWR = Wc/Wt is typically high (40%–60%) because compressing gas takes large work.',
        trap: 'Maximum net work occurs at T2 = T4 = √(T1·T3), NOT at the maximum possible pressure ratio.'
      }
    },
    examples: {
      'pp-th-press-temp': {
        prompt: 'A condenser reads 60 kPa vacuum when barometer is 101.325 kPa. Find absolute pressure.',
        given: [['P_atm', '101.325 kPa'], ['P_vac', '60 kPa']],
        steps: [String.raw`P_{\text{abs}} = 101.325 - 60 = 41.325\text{ kPa}`],
        results: [{ label: 'P_abs', text: '41.325 kPa' }]
      },
      'pp-th-basic-props': {
        prompt: 'A gas has u = 200 kJ/kg, P = 300 kPa, and v = 0.25 m³/kg. Find specific enthalpy h.',
        given: [['u', '200 kJ/kg'], ['P', '300 kPa'], ['v', '0.25 m³/kg']],
        steps: [String.raw`h = u + Pv = 200 + (300)(0.25) = 275\text{ kJ/kg}`],
        results: [{ label: 'h', text: '275 kJ/kg' }]
      },
      'pp-th-ideal-gas': {
        prompt: 'Find mass of air in a 2 m³ tank at 200 kPa and 27 °C (R = 0.287 kJ/kg·K).',
        given: [['P', '200 kPa'], ['V', '2 m³'], ['T', '300 K']],
        steps: [String.raw`m = \frac{PV}{RT} = \frac{200(2)}{0.287(300)} = 4.65\text{ kg}`],
        results: [{ label: 'Mass (m)', text: '4.65 kg' }]
      },
      'pp-th-spec-heats': {
        prompt: 'Find Cv and Cp of air with R = 0.287 kJ/kg·K and k = 1.4.',
        given: [['R', '0.287 kJ/kg·K'], ['k', '1.4']],
        steps: [String.raw`C_v = \frac{0.287}{1.4 - 1} = 0.7175,\qquad C_p = 1.4(0.7175) = 1.0045\text{ kJ/kg}\cdot\text{K}`],
        results: [{ label: 'Cv, Cp', text: '0.718, 1.005 kJ/kg·K' }]
      },
      'pp-th-sfee': {
        prompt: 'Adiabatic steam turbine expands steam from h1 = 3200 to h2 = 2400 kJ/kg (neglect KE, PE). Find work.',
        given: [['h1', '3200 kJ/kg'], ['h2', '2400 kJ/kg'], ['Q', '0']],
        steps: [String.raw`w = h_1 - h_2 = 3200 - 2400 = 800\text{ kJ/kg}`],
        results: [{ label: 'Work (w)', text: '800 kJ/kg' }]
      },
      'pp-th-carnot': {
        prompt: 'Carnot refrigerator operates between −13 °C (260 K) and 37 °C (310 K). Find COP_R and COP_HP.',
        given: [['TL', '260 K'], ['TH', '310 K']],
        steps: [String.raw`COP_R = \frac{260}{310 - 260} = 5.2,\qquad COP_{HP} = 5.2 + 1 = 6.2`],
        results: [{ label: 'COP_R / COP_HP', text: '5.2 / 6.2' }]
      },
      'pp-th-iso-proc': {
        prompt: '2 kg of air is heated at constant pressure by ΔT = 50 K (Cp = 1.005 kJ/kg·K). Find Q.',
        given: [['m', '2 kg'], ['Cp', '1.005'], ['ΔT', '50 K']],
        steps: [String.raw`Q = \Delta H = 2(1.005)(50) = 100.5\text{ kJ}`],
        results: [{ label: 'Heat Q', text: '100.5 kJ' }]
      },
      'pp-th-isothermal': {
        prompt: 'Air at P1 = 100 kPa, V1 = 0.5 m³ expands isothermally to V2 = 1.0 m³. Find work.',
        given: [['P1V1', '50 kJ'], ['V2/V1', '2']],
        steps: [String.raw`W = 50\ln(2) = 34.66\text{ kJ}`],
        results: [{ label: 'Work (W)', text: '34.66 kJ' }]
      },
      'pp-th-isentropic': {
        prompt: 'Air at 300 K is compressed isentropically with volume ratio V1/V2 = 8 (k = 1.4). Find T2.',
        given: [['T1', '300 K'], ['V1/V2', '8'], ['k', '1.4']],
        steps: [String.raw`T_2 = 300(8)^{0.4} = 300(2.297) = 689.2\text{ K}`],
        results: [{ label: 'T2', text: '689.2 K' }]
      },
      'pp-th-polytropic': {
        prompt: 'Air (k = 1.4, Cv = 0.718) undergoes PV^1.3 = c. Find polytropic specific heat Cn.',
        given: [['k', '1.4'], ['n', '1.3'], ['Cv', '0.718']],
        steps: [String.raw`C_n = 0.718\left(\frac{1.4 - 1.3}{1 - 1.3}\right) = -0.239\text{ kJ/kg}\cdot\text{K}`],
        results: [{ label: 'Cn', text: '−0.239 kJ/kg·K' }]
      },
      'pp-th-wet-steam': {
        prompt: 'Wet steam has quality x = 0.85, hf = 500 kJ/kg, hfg = 2200 kJ/kg. Find enthalpy h.',
        given: [['x', '0.85'], ['hf', '500'], ['hfg', '2200']],
        steps: [String.raw`h = 500 + 0.85(2200) = 2370\text{ kJ/kg}`],
        results: [{ label: 'Enthalpy h', text: '2370 kJ/kg' }]
      },
      'pp-th-irrev-adiab': {
        prompt: 'Turbine ideal drop h1 − h2 = 800 kJ/kg; actual exit gives h1 − h2\' = 680 kJ/kg. Find η_exp.',
        given: [['Actual drop', '680 kJ/kg'], ['Ideal drop', '800 kJ/kg']],
        steps: [String.raw`\eta_{\text{exp}} = \frac{680}{800} = 0.85 = 85\%`],
        results: [{ label: 'η_exp', text: '85%' }]
      },
      'pp-th-approx-steam': {
        prompt: 'Estimate saturated vapor enthalpy hg at t_sat = 25 °C without steam tables.',
        given: [['t_sat', '25 °C']],
        steps: [String.raw`h_g = 2500.9 + 1.82(25) = 2546.4\text{ kJ/kg}`],
        results: [{ label: 'hg', text: '2546.4 kJ/kg' }]
      },
      'pp-fm-props-visc': {
        prompt: 'Oil has μ_d = 0.08 Pa·s and ρ = 800 kg/m³. Find kinematic viscosity μ_k.',
        given: [['μ_d', '0.08 Pa·s'], ['ρ', '800 kg/m³']],
        steps: [String.raw`\mu_k = \frac{0.08}{800} = 1.0 \times 10^{-4}\text{ m}^2/\text{s}`],
        results: [{ label: 'μ_k', text: '1.0×10⁻⁴ m²/s' }]
      },
      'pp-fm-capillary': {
        prompt: 'Find capillary rise of water (σ = 0.073 N/m, θ = 0°) in a 2 mm glass tube.',
        given: [['σ', '0.073 N/m'], ['γ', '9810 N/m³'], ['d', '0.002 m']],
        steps: [String.raw`h = \frac{4(0.073)(1)}{9810(0.002)} = 0.0149\text{ m} = 14.9\text{ mm}`],
        results: [{ label: 'Rise (h)', text: '14.9 mm' }]
      },
      'pp-fm-statics': {
        prompt: 'An iceberg (SG = 0.92) floats in seawater (SG = 1.03). What fraction is submerged?',
        given: [['SG_body', '0.92'], ['SG_fluid', '1.03']],
        steps: [String.raw`\frac{V_{\text{sub}}}{V_{\text{body}}} = \frac{0.92}{1.03} = 0.893 = 89.3\%`],
        results: [{ label: 'Submerged', text: '89.3%' }]
      },
      'pp-fm-hydro-plane': {
        prompt: 'Vertical rectangular gate 2 m wide × 3 m tall has its top edge at the water surface. Find F.',
        given: [['γ', '9.81 kN/m³'], ['h̄', '1.5 m'], ['Ap', '6 m²']],
        steps: [String.raw`F = 9.81(1.5)(6) = 88.29\text{ kN}`],
        results: [{ label: 'Force (F)', text: '88.29 kN' }]
      },
      'pp-fm-hydro-curved': {
        prompt: 'A curved gate has Fx = 30 kN and Fy = 40 kN. Find resultant force F.',
        given: [['Fx', '30 kN'], ['Fy', '40 kN']],
        steps: [String.raw`F = \sqrt{30^2 + 40^2} = 50\text{ kN}`],
        results: [{ label: 'Resultant F', text: '50 kN' }]
      },
      'pp-fm-bernoulli': {
        prompt: 'Water flows in a horizontal frictionless pipe; pressure head drops by 2 m from rest. Find v2.',
        given: [['Δ(P/γ)', '2 m'], ['v1', '0']],
        steps: [String.raw`\frac{v_2^2}{2(9.81)} = 2 \implies v_2 = \sqrt{39.24} = 6.26\text{ m/s}`],
        results: [{ label: 'Velocity v2', text: '6.26 m/s' }]
      },
      'pp-fm-pipe-loss': {
        prompt: 'Water flows at 2 m/s through a 100 m pipe (D = 0.1 m, f = 0.02). Find Darcy head loss hL.',
        given: [['f', '0.02'], ['L/D', '1000'], ['v', '2 m/s']],
        steps: [String.raw`h_L = 0.02(1000)\frac{2^2}{2(9.81)} = 4.08\text{ m}`],
        results: [{ label: 'Head loss hL', text: '4.08 m' }]
      },
      'pp-fm-orifice-weir': {
        prompt: 'Ideal orifice (Cd = 1) of area 0.01 m² sits 5 m below water surface. Find discharge Q.',
        given: [['Ao', '0.01 m²'], ['h', '5 m']],
        steps: [String.raw`Q = 0.01\sqrt{2(9.81)(5)} = 0.099\text{ m}^3/\text{s}`],
        results: [{ label: 'Flow Q', text: '0.099 m³/s' }]
      },
      'pp-fm-compressible': {
        prompt: 'Find speed of sound in air at T = 300 K (k = 1.4, R = 0.287 kJ/kg·K).',
        given: [['k', '1.4'], ['R', '0.287'], ['T', '300 K']],
        steps: [String.raw`c = \sqrt{1000(1.4)(0.287)(300)} = 347.2\text{ m/s}`],
        results: [{ label: 'Speed of sound c', text: '347.2 m/s' }]
      },
      'pp-fm-choked': {
        prompt: 'Air (k = 1.4) enters a choked nozzle at P0 = 500 kPa. Find critical throat pressure Pc.',
        given: [['P0', '500 kPa'], ['k', '1.4']],
        steps: [String.raw`P_c = 500\left(\frac{2}{2.4}\right)^{3.5} = 500(0.5283) = 264.1\text{ kPa}`],
        results: [{ label: 'Pc', text: '264.1 kPa' }]
      },
      'pp-gc-piston': {
        prompt: 'An engine has fractional clearance c = 10% (0.10). Find its compression ratio rk.',
        given: [['c', '0.10']],
        steps: [String.raw`r_k = \frac{1 + 0.10}{0.10} = 11`],
        results: [{ label: 'Compression ratio rk', text: '11' }]
      },
      'pp-gc-otto': {
        prompt: 'Find ideal Otto thermal efficiency for rk = 8 and k = 1.4.',
        given: [['rk', '8'], ['k', '1.4']],
        steps: [String.raw`e_{\text{Otto}} = 1 - \frac{1}{8^{0.4}} = 1 - 0.4353 = 56.47\%`],
        results: [{ label: 'e_Otto', text: '56.47%' }]
      },
      'pp-gc-diesel': {
        prompt: 'Diesel cycle has rk = 16, rc = 2, k = 1.4. Find ideal efficiency.',
        given: [['rk', '16'], ['rc', '2'], ['k', '1.4']],
        steps: [String.raw`e_{\text{Diesel}} = 1 - \frac{1}{16^{0.4}}\left[\frac{2^{1.4} - 1}{1.4(1)}\right] = 1 - 0.3299(1.171) = 61.38\%`],
        results: [{ label: 'e_Diesel', text: '61.38%' }]
      },
      'pp-gc-dual': {
        prompt: 'In a Dual cycle, verify what happens when cut-off ratio rc = 1.',
        given: [['rc', '1']],
        steps: [String.raw`\frac{r_p(1)^k - 1}{(r_p - 1) + 0} = \frac{r_p - 1}{r_p - 1} = 1 \implies e_{\text{Dual}} = e_{\text{Otto}}`],
        results: [{ label: 'Limit', text: 'Reduces to Otto' }]
      },
      'pp-gc-stirling': {
        prompt: 'Ideal Stirling engine runs between 900 K and 300 K. Find thermal efficiency.',
        given: [['TH', '900 K'], ['TL', '300 K']],
        steps: [String.raw`e = 1 - \frac{300}{900} = 66.67\%`],
        results: [{ label: 'Efficiency', text: '66.67%' }]
      },
      'pp-gc-brayton': {
        prompt: 'Ideal Brayton cycle has pressure ratio rp = 8 and k = 1.4. Find thermal efficiency.',
        given: [['rp', '8'], ['k', '1.4']],
        steps: [String.raw`e_{\text{Brayton}} = 1 - \frac{1}{8^{0.4/1.4}} = 1 - 0.552 = 44.80\%`],
        results: [{ label: 'e_Brayton', text: '44.80%' }]
      }
    },
    drills: {
      'pp-th-press-temp': { prompt: String.raw`{}^\circ\text{R} = {}^\circ\text{F} + \boxed{?}`, answer: String.raw`460`, distractors: [String.raw`273`, String.raw`32`, String.raw`100`] },
      'pp-th-basic-props': { prompt: String.raw`H = U + \boxed{?}`, answer: String.raw`PV`, distractors: [String.raw`TS`, String.raw`mRT`, String.raw`\frac{1}{2}mv^2`] },
      'pp-th-ideal-gas': { prompt: String.raw`R = \frac{\bar{R}}{\boxed{?}}`, answer: String.raw`MW`, distractors: [String.raw`k`, String.raw`n`, String.raw`m`] },
      'pp-th-spec-heats': { prompt: String.raw`C_v = \frac{R}{\boxed{?}}`, answer: String.raw`k - 1`, distractors: [String.raw`k + 1`, String.raw`k`, String.raw`1 - k`] },
      'pp-th-sfee': { prompt: String.raw`W_{sf} = -\int \boxed{?}`, answer: String.raw`V\,dP`, distractors: [String.raw`P\,dV`, String.raw`T\,dS`, String.raw`m\,dh`] },
      'pp-th-carnot': { prompt: String.raw`COP_{HP} = COP_R + \boxed{?}`, answer: String.raw`1`, distractors: [String.raw`T_H`, String.raw`T_L`, String.raw`e`] },
      'pp-th-iso-proc': { prompt: String.raw`\text{Isobaric } (P=c):\quad Q = \boxed{?}`, answer: String.raw`mC_p\Delta T`, distractors: [String.raw`mC_v\Delta T`, String.raw`0`, String.raw`V(P_1 - P_2)`] },
      'pp-th-isothermal': { prompt: String.raw`\text{Isothermal } (T=c):\quad \Delta U = \boxed{?}`, answer: String.raw`0`, distractors: [String.raw`mC_v\Delta T`, String.raw`W_{nf}`, String.raw`-W_{nf}`] },
      'pp-th-isentropic': { prompt: String.raw`\text{Isentropic:}\quad W_{sf} = \boxed{?}\,W_{nf}`, answer: String.raw`k`, distractors: [String.raw`1/k`, String.raw`k - 1`, String.raw`0`] },
      'pp-th-polytropic': { prompt: String.raw`C_n = C_v\frac{\boxed{?}}{1 - n}`, answer: String.raw`k - n`, distractors: [String.raw`n - k`, String.raw`k + n`, String.raw`k - 1`] },
      'pp-th-wet-steam': { prompt: String.raw`h = h_f + \boxed{?}\,h_{fg}`, answer: String.raw`x`, distractors: [String.raw`y`, String.raw`1 + x`, String.raw`x^2`] },
      'pp-th-irrev-adiab': { prompt: String.raw`\eta_{\text{comp}} = \frac{h_2 - h_1}{\boxed{?}}`, answer: String.raw`h_{2'} - h_1`, distractors: [String.raw`h_1 - h_{2'}`, String.raw`h_{2'} - h_2`, String.raw`h_1 - h_2`] },
      'pp-th-approx-steam': { prompt: String.raw`h_g \approx 2500.9 + \boxed{?}\,t_{\text{sat}}\;\;(\text{kJ/kg})`, answer: String.raw`1.82`, distractors: [String.raw`4.187`, String.raw`0.435`, String.raw`2.50`] },
      'pp-fm-props-visc': { prompt: String.raw`\mu_k = \frac{\mu_d}{\boxed{?}}`, answer: String.raw`\rho`, distractors: [String.raw`\gamma`, String.raw`g`, String.raw`v`] },
      'pp-fm-capillary': { prompt: String.raw`\text{Soap bubble (2 surfaces):}\quad \sigma = \frac{PR}{\boxed{?}}`, answer: String.raw`4`, distractors: [String.raw`2`, String.raw`8`, String.raw`1`] },
      'pp-fm-statics': { prompt: String.raw`\text{Floating:}\quad \frac{V_{\text{sub}}}{V_{\text{body}}} = \frac{SG_{\text{body}}}{\boxed{?}}`, answer: String.raw`SG_{\text{fluid}}`, distractors: [String.raw`1`, String.raw`g`, String.raw`F_b`] },
      'pp-fm-hydro-plane': { prompt: String.raw`\text{Eccentricity:}\quad e = \frac{I_g}{\boxed{?}}`, answer: String.raw`A_p \bar{y}`, distractors: [String.raw`A_p \bar{y}^2`, String.raw`\gamma \bar{h}`, String.raw`A_p / \bar{y}`] },
      'pp-fm-hydro-curved': { prompt: String.raw`\text{Curved gate vertical force:}\quad F_y = \boxed{?}`, answer: String.raw`\gamma V_d`, distractors: [String.raw`\gamma \bar{h} A_p`, String.raw`\rho V_d`, String.raw`\gamma A_p`] },
      'pp-fm-bernoulli': { prompt: String.raw`\text{Velocity head} = \frac{v^2}{\boxed{?}}`, answer: String.raw`2g`, distractors: [String.raw`g`, String.raw`2\gamma`, String.raw`2\rho`] },
      'pp-fm-pipe-loss': { prompt: String.raw`\text{Laminar circular pipe Darcy } f = \frac{\boxed{?}}{Re}`, answer: String.raw`64`, distractors: [String.raw`16`, String.raw`32`, String.raw`128`] },
      'pp-fm-orifice-weir': { prompt: String.raw`\text{Triangular weir:}\quad Q_w = C_d h^{\boxed{?}}`, answer: String.raw`5/2`, distractors: [String.raw`3/2`, String.raw`1/2`, String.raw`2`] },
      'pp-fm-compressible': { prompt: String.raw`\text{SI speed of sound:}\quad c = \sqrt{\boxed{?}\,kRT}`, answer: String.raw`1000`, distractors: [String.raw`1`, String.raw`2000`, String.raw`9.81`] },
      'pp-fm-choked': { prompt: String.raw`\text{Choked nozzle } (M=1):\quad \frac{T_c}{T_0} = \frac{2}{\boxed{?}}`, answer: String.raw`k + 1`, distractors: [String.raw`k - 1`, String.raw`2k`, String.raw`k`] },
      'pp-gc-piston': { prompt: String.raw`r_k = \frac{\boxed{?}}{c}`, answer: String.raw`1 + c`, distractors: [String.raw`1 - c`, String.raw`c`, String.raw`2 + c`] },
      'pp-gc-otto': { prompt: String.raw`e_{\text{Otto}} = 1 - \frac{1}{r_k^{\boxed{?}}}`, answer: String.raw`k - 1`, distractors: [String.raw`k`, String.raw`(k-1)/k`, String.raw`k + 1`] },
      'pp-gc-diesel': { prompt: String.raw`\text{Diesel cut-off ratio:}\quad r_c = \frac{\boxed{?}}{V_2}`, answer: String.raw`V_3`, distractors: [String.raw`V_1`, String.raw`V_4`, String.raw`V_d`] },
      'pp-gc-dual': { prompt: String.raw`\text{Same } r_k:\quad e_{\text{Otto}} > e_{\text{Dual}} > \boxed{?}`, answer: String.raw`e_{\text{Diesel}}`, distractors: [String.raw`e_{\text{Carnot}}`, String.raw`e_{\text{Brayton}}`, String.raw`e_{\text{Stirling}}`] },
      'pp-gc-stirling': { prompt: String.raw`\text{Ideal Stirling/Ericsson:}\quad e = 1 - \frac{\boxed{?}}{T_H}`, answer: String.raw`T_L`, distractors: [String.raw`1`, String.raw`T_H - T_L`, String.raw`r_k`] },
      'pp-gc-brayton': { prompt: String.raw`\text{Max net work Brayton:}\quad T_2 = T_4 = \boxed{?}`, answer: String.raw`\sqrt{T_1 T_3}`, distractors: [String.raw`\frac{T_1 + T_3}{2}`, String.raw`T_1 r_p`, String.raw`T_3 / r_p`] }
    },
    diagrams: {
      'pp-th-press-temp': (p, h) => h.wrap(
        h.txt(300, 40, 'Pressure Reference Datum (1 atm = 101.325 kPa)', p.stroke, 14.5) +
        `<line x1="80" y1="310" x2="520" y2="310" stroke="${p.stroke}" stroke-width="2.4"/>` +
        `<line x1="80" y1="190" x2="520" y2="190" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="7 5"/>` +
        h.mono(515, 330, 'Absolute Zero (P_abs = 0)', p.muted, 12, 'end') +
        h.mono(515, 178, 'Atmospheric (P_atm)', p.accent, 12.5, 'end') +
        h.arrow(190, 190, 190, 95, 's', 2.6) + h.mono(190, 82, '+P_gage', p.sage, 13) +
        h.arrow(370, 190, 370, 252, 'a', 2.6) + h.mono(370, 272, '−P_vac', p.accent, 13) +
        h.pill(280, 355, 'P_abs = P_atm + P_gage = P_atm − P_vac', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-th-basic-props': (p, h) => h.wrap(
        h.txt(300, 48, 'Thermodynamic Systems & Enthalpy', p.stroke, 15) +
        h.box(46, 115, 152, 92, 'Closed', { sub: 'Matter: No · Energy: Yes', border: p.accent, color: p.accent }) +
        h.box(224, 115, 152, 92, 'Open', { sub: 'Matter: Yes · Energy: Yes', border: p.sage, color: p.sage, fill: p.sageSoft }) +
        h.box(402, 115, 152, 92, 'Isolated', { sub: 'Matter: No · Energy: No', border: p.stroke }) +
        h.pill(300, 275, 'H = U + PV = mh   |   v = V/m = 1/ρ', { fill: p.surface, border: p.sage, color: p.sage })
      ),
      'pp-th-ideal-gas': (p, h) => h.wrap(
        h.txt(300, 44, 'Ideal Gas Laws (Fixed Mass m, Absolute P & T)', p.stroke, 14.5) +
        h.box(55, 102, 145, 72, 'Boyle', { sub: 'T = c → P₁V₁ = P₂V₂', border: p.accent, color: p.accent }) +
        h.box(228, 102, 145, 72, 'Charles', { sub: 'P = c → V₁/T₁ = V₂/T₂', border: p.sage, color: p.sage }) +
        h.box(400, 102, 145, 72, 'Gay-Lussac', { sub: 'V = c → P₁/T₁ = P₂/T₂', border: p.ochre, color: p.ochre }) +
        h.box(135, 224, 330, 82, 'PV = mRT = nR̄T', { sub: 'Combined: P₁V₁/T₁ = P₂V₂/T₂ · Dalton: P_T = ΣPᵢ', border: p.stroke, fill: p.well })
      ),
      'pp-th-spec-heats': (p, h) => h.wrap(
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
      'pp-th-carnot': (p, h) => h.wrap(
        h.axes(125, 330, 85, 515, 50, 355, 's', 'T') +
        `<rect x="195" y="105" width="220" height="145" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.mono(108, 110, 'T_H', p.accent, 14, 'end') + h.mono(108, 254, 'T_L', p.sage, 14, 'end') +
        h.mono(185, 96, '1', p.stroke, 13) + h.mono(424, 96, '2', p.stroke, 13) +
        h.mono(424, 268, '3', p.stroke, 13) + h.mono(185, 268, '4', p.stroke, 13) +
        h.mono(305, 182, 'W_net = Q_A − Q_R', p.stroke, 14) +
        h.arrow(305, 62, 305, 100, 'a', 2.4) + h.mono(346, 84, 'Q_A', p.accent, 13) +
        h.arrow(305, 254, 305, 298, 's', 2.4) + h.mono(346, 286, 'Q_R', p.sage, 13)
      ),
      'pp-th-iso-proc': (p, h) => h.wrap(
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
      'pp-th-isentropic': (p, h) => {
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
      'pp-th-polytropic': (p, h) => {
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
          h.mono(150, 145, 'Subcooled', p.muted, 11.5) +
          h.mono(455, 145, 'Superheated', p.muted, 11.5)
        );
      },
      'pp-th-irrev-adiab': (p, h) => h.wrap(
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
      'pp-th-approx-steam': (p, h) => {
        const sx = t => 115 + t * 8, sy = r => 330 - (r - 950) * 4.6;
        return h.wrap(
          h.txt(300, 36, 'Water Density Curve: ρ = 1000 − (t − 4)²/180', p.stroke, 14.5) +
          h.axes(115, 330, 80, 520, 55, 355, 't (°C)', 'ρ (kg/m³)') +
          h.curve(t => [t, 1000 - ((t - 4) * (t - 4)) / 180], 0, 48, 55, sx, sy, p.sage, 2.8) +
          `<circle cx="${sx(4)}" cy="${sy(1000)}" r="5" fill="${p.accent}"/>` +
          h.pill(345, 92, 'Peak ρ = 1000 kg/m³ at 4 °C', { fill: p.surface, border: p.accent, color: p.accent })
        );
      },
      'pp-fm-props-visc': (p, h) => h.wrap(
        h.txt(300, 42, 'Newtonian Shear Flow Between Parallel Plates', p.stroke, 14.5) +
        `<line x1="100" y1="305" x2="500" y2="305" stroke="${p.stroke}" stroke-width="3"/>` +
        `<line x1="100" y1="125" x2="500" y2="125" stroke="${p.accent}" stroke-width="3"/>` +
        `<line x1="160" y1="305" x2="340" y2="125" stroke="${p.sage}" stroke-width="2.6"/>` +
        h.arrow(160, 260, 205, 260, 's', 2) + h.arrow(160, 215, 250, 215, 's', 2) + h.arrow(160, 170, 295, 170, 's', 2) +
        h.arrow(340, 108, 435, 108, 'a', 2.8) + h.mono(388, 94, 'Moving Plate (F)', p.accent, 13) +
        h.mono(300, 332, 'Fixed Wall (v = 0)', p.muted, 12.5) +
        h.pill(425, 232, 'τ = μ_d (dv / dy)', { fill: p.surface, border: p.sage, color: p.sage })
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
        h.mono(432, 92, 'Mercury (θ > 90°)', p.accent, 12.5)
      ),
      'pp-fm-statics': (p, h) => h.wrap(
        h.txt(300, 42, 'Buoyancy Cases (ρ_b vs. ρ_f)', p.stroke, 15) +
        `<rect x="55" y="145" width="490" height="175" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
        `<rect x="95" y="122" width="76" height="58" rx="6" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.4"/>` +
        h.mono(133, 108, 'ρ_b < ρ_f (Floats)', p.accent, 11.5) +
        `<rect x="262" y="200" width="76" height="58" rx="6" fill="${p.surface}" stroke="${p.sage}" stroke-width="2.4"/>` +
        h.mono(300, 188, 'ρ_b = ρ_f', p.sage, 11.5) +
        `<rect x="428" y="260" width="76" height="58" rx="6" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.4"/>` +
        h.mono(466, 248, 'ρ_b > ρ_f (Sinks)', p.stroke, 11.5)
      ),
      'pp-fm-hydro-plane': (p, h) => h.wrap(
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
      'pp-fm-hydro-curved': (p, h) => h.wrap(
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
      'pp-fm-pipe-loss': (p, h) => h.wrap(
        h.txt(300, 42, 'Pipes in Series vs. Pipes in Parallel', p.stroke, 15) +
        h.box(55, 86, 490, 96, '', { fill: p.well }) +
        h.mono(80, 112, 'Series: Q = Q₁ = Q₂   |   h_L = h_L1 + h_L2', p.accent, 12.5, 'start') +
        `<line x1="95" y1="148" x2="505" y2="148" stroke="${p.accent}" stroke-width="4"/>` +
        h.box(55, 210, 490, 118, '', { fill: p.well }) +
        h.mono(80, 236, 'Parallel: Q = Q₁ + Q₂   |   h_L = h_L1 = h_L2', p.sage, 12.5, 'start') +
        `<path d="M 95,282 H 180 L 210,258 H 390 L 420,282 H 505 M 180,282 L 210,306 H 390 L 420,282" fill="none" stroke="${p.sage}" stroke-width="3.2"/>`
      ),
      'pp-fm-orifice-weir': (p, h) => {
        const sx = x => 205 + x * 65, sy = y => 225 + y * 24;
        return h.wrap(
          `<rect x="95" y="105" width="110" height="225" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.4"/>` +
          h.curve(x => [x, 0.35 * x * x], 0, 3.6, 45, sx, sy, p.accent, 3) +
          h.mono(150, 170, 'Head h', p.stroke, 13) +
          h.pill(385, 135, 'Jet: v = C_v √(2gh)', { fill: p.surface, border: p.accent, color: p.accent }) +
          h.pill(385, 185, 'Weirs: h^(3/2) rect · h^(5/2) V', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
        );
      },
      'pp-fm-compressible': (p, h) => h.wrap(
        h.txt(300, 50, 'Compressible Flow Regimes by Mach Number M = v / c', p.stroke, 14.5) +
        h.box(46, 132, 118, 82, 'M < 1', { sub: 'Subsonic', border: p.sage, color: p.sage }) +
        h.box(176, 132, 118, 82, 'M = 1', { sub: 'Sonic (Choked)', border: p.ochre, color: p.ochre }) +
        h.box(306, 132, 118, 82, 'M > 1', { sub: 'Supersonic', border: p.accent, color: p.accent }) +
        h.box(436, 132, 118, 82, 'M ≫ 1', { sub: 'Hypersonic', border: p.stroke }) +
        h.pill(300, 282, 'Stagnation T₀ = T + v²/(2000Cp)   ·   c = √(1000kRT)', { fill: p.surface, border: p.stroke, size: 11.5 })
      ),
      'pp-fm-choked': (p, h) => h.wrap(
        h.txt(300, 42, 'Converging-Diverging Nozzle (Choked at Throat)', p.stroke, 14.5) +
        `<path d="M 95,115 Q 245,165 295,165 Q 345,165 495,115 M 95,275 Q 245,225 295,225 Q 345,225 495,275" fill="none" stroke="${p.stroke}" stroke-width="3"/>` +
        `<line x1="295" y1="150" x2="295" y2="240" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
        h.mono(155, 198, 'M < 1 (P₀, T₀)', p.sage, 12.5) +
        h.mono(295, 298, 'Throat: M = 1 (P_c, T_c)', p.accent, 13) +
        h.mono(435, 198, 'M > 1 (Exit)', p.stroke, 12.5)
      ),
      'pp-gc-piston': (p, h) => h.wrap(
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
      'pp-gc-otto': (p, h) => {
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
      'pp-gc-diesel': (p, h) => {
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
      'pp-gc-dual': (p, h) => {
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
      'pp-gc-stirling': (p, h) => h.wrap(
        h.axes(120, 330, 80, 520, 48, 355, 's', 'T') +
        `<path d="M 205,115 H 415 Q 400,190 365,255 H 155 Q 190,190 205,115 Z" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.6"/>` +
        h.arrow(370, 185, 225, 185, 'a', 2.4) +
        h.mono(298, 172, 'Internal Regeneration', p.accent, 12.5) +
        h.mono(106, 118, 'T_H', p.accent, 13.5, 'end') + h.mono(106, 258, 'T_L', p.sage, 13.5, 'end') +
        h.pill(310, 74, 'Stirling (V=c) & Ericsson (P=c) = Carnot e', { fill: p.surface, border: p.sage, color: p.sage, size: 11.5 })
      ),
      'pp-gc-brayton': (p, h) => {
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
})();