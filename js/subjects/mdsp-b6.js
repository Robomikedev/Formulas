// Machine Design & Allied Subjects — Batch 6 (Pages 23-27: Wire Ropes, Screw Fastenings, Riveted Joints, Welded Joints, Machine Shop)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'machine-design',
    topics: [
  {
    "id": "md-wire-ropes",
    "name": "Wire Ropes",
    "group": "Ropes, Fasteners & Shop"
  },
  {
    "id": "md-screw-fastenings",
    "name": "Screw Fastenings",
    "group": "Ropes, Fasteners & Shop"
  },
  {
    "id": "md-riveted-joints",
    "name": "Riveted Joints",
    "group": "Ropes, Fasteners & Shop"
  },
  {
    "id": "md-welded-joints",
    "name": "Welded Joints",
    "group": "Ropes, Fasteners & Shop"
  },
  {
    "id": "md-machine-shop",
    "name": "Machine Shop Practice",
    "group": "Ropes, Fasteners & Shop"
  }
],
    topicVisuals: {
  "md-wire-ropes": {
    "tint": "tint-indigo",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\"><circle cx=\"20\" cy=\"14\" r=\"7.5\"/><line x1=\"12.5\" y1=\"14\" x2=\"12.5\" y2=\"33\"/><line x1=\"27.5\" y1=\"14\" x2=\"27.5\" y2=\"28\"/><rect x=\"8.5\" y=\"29\" width=\"8\" height=\"6\" rx=\"1\"/></svg>"
  },
  "md-screw-fastenings": {
    "tint": "tint-amber",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linejoin=\"round\"><rect x=\"10\" y=\"7\" width=\"20\" height=\"7\" rx=\"1.5\"/><rect x=\"15\" y=\"14\" width=\"10\" height=\"19\" rx=\"1\"/><line x1=\"15\" y1=\"19\" x2=\"25\" y2=\"17\"/><line x1=\"15\" y1=\"24\" x2=\"25\" y2=\"22\"/><line x1=\"15\" y1=\"29\" x2=\"25\" y2=\"27\"/></svg>"
  },
  "md-riveted-joints": {
    "tint": "tint-emerald",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><rect x=\"6\" y=\"14\" width=\"20\" height=\"6\" rx=\"1\"/><rect x=\"14\" y=\"20\" width=\"20\" height=\"6\" rx=\"1\"/><line x1=\"20\" y1=\"10\" x2=\"20\" y2=\"30\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M 16,13 A 4,3 0 0 1 24,13\"/><path d=\"M 16,27 A 4,3 0 0 0 24,27\"/></svg>"
  },
  "md-welded-joints": {
    "tint": "tint-rose",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"22\" width=\"28\" height=\"8\" rx=\"1\"/><rect x=\"16\" y=\"8\" width=\"8\" height=\"14\" rx=\"1\"/><polygon points=\"16,22 10,22 16,16\" fill=\"currentColor\"/><polygon points=\"24,22 30,22 24,16\" fill=\"currentColor\"/></svg>"
  },
  "md-machine-shop": {
    "tint": "tint-sky",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"14\" width=\"18\" height=\"12\" rx=\"1.5\"/><polygon points=\"24,20 34,15 34,25\"/><line x1=\"6\" y1=\"20\" x2=\"24\" y2=\"20\" stroke-dasharray=\"3 2.5\"/></svg>"
  }
},
    formulas: [
  {
    "id": "md-wr-tension",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Hoist Wire Rope Total Tension",
    "latex": "F_t = \\left(\\frac{W_L}{n} + W_R\\right)\\left(1 \\pm \\frac{a}{g}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Hoist Wire Rope Total Tension</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "total dynamic tension per rope"
      ],
      [
        "W<sub>L</sub>",
        "weight of attached load / cage"
      ],
      [
        "n",
        "number of supporting ropes"
      ],
      [
        "W<sub>R</sub>",
        "weight of one suspended rope"
      ],
      [
        "a, g",
        "load acceleration (+ upward, − downward) and gravity"
      ]
    ]
  },
  {
    "id": "md-wr-wt",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Approximate Wire Rope Weight",
    "latex": "W_R = 1.58\\,D_r^2 L",
    "fallbackHtml": "<span class=\"math-var\">Approximate Wire Rope Weight</span>",
    "legend": [
      [
        "W<sub>R</sub>",
        "suspended rope weight (lb)"
      ],
      [
        "D<sub>r</sub>",
        "nominal rope diameter (in.)"
      ],
      [
        "L",
        "suspended rope length (ft)"
      ]
    ]
  },
  {
    "id": "md-wr-wtotal",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Static Total Weight on Rope",
    "latex": "W_t = W_L + W_R",
    "fallbackHtml": "<span class=\"math-var\">Static Total Weight on Rope</span>",
    "legend": [
      [
        "W<sub>t</sub>",
        "total static vertical weight"
      ],
      [
        "W<sub>L</sub>",
        "suspended payload weight"
      ],
      [
        "W<sub>R</sub>",
        "suspended rope weight"
      ]
    ]
  },
  {
    "id": "md-wr-fb",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Equivalent Wire Rope Bending Load",
    "latex": "F_b = E_r A_m \\left(\\frac{D_w}{D_s}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Equivalent Wire Rope Bending Load</span>",
    "legend": [
      [
        "F<sub>b</sub>",
        "equivalent tensile bending load (lb)"
      ],
      [
        "E<sub>r</sub>",
        "rope modulus (12×10⁶ psi for 6×19; 13×10⁶ for 6×7 & 6×37)"
      ],
      [
        "A<sub>m</sub>",
        "metallic cross-sectional area (≈ 0.38–0.40 Dr²)"
      ],
      [
        "D<sub>w</sub>, D<sub>s</sub>",
        "wire diameter and sheave pitch diameter"
      ]
    ]
  },
  {
    "id": "md-wr-sb",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Wire Rope Bending Stress",
    "latex": "\\sigma_b = E_r \\left(\\frac{D_w}{D_s}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Wire Rope Bending Stress</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "outer-fiber wire bending stress (psi)"
      ],
      [
        "E<sub>r</sub>",
        "effective rope modulus (psi)"
      ],
      [
        "D<sub>w</sub>",
        "individual wire diameter (in.)"
      ],
      [
        "D<sub>s</sub>",
        "sheave pitch diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-wr-pb",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Rope-Sheave Bearing Pressure",
    "latex": "P_b = \\frac{2 F_t}{D_s D_r}",
    "fallbackHtml": "<span class=\"math-var\">Rope-Sheave Bearing Pressure</span>",
    "legend": [
      [
        "P<sub>b</sub>",
        "radial bearing pressure between rope and sheave groove"
      ],
      [
        "F<sub>t</sub>",
        "rope tension"
      ],
      [
        "D<sub>s</sub>",
        "sheave pitch diameter"
      ],
      [
        "D<sub>r</sub>",
        "nominal rope diameter"
      ]
    ]
  },
  {
    "id": "md-wr-fs-stat",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Wire Rope Factor of Safety (Static)",
    "latex": "FS = \\frac{F_u - F_b}{F_t}",
    "fallbackHtml": "<span class=\"math-var\">Wire Rope Factor of Safety (Static)</span>",
    "legend": [
      [
        "FS",
        "static factor of safety (bending deducted)"
      ],
      [
        "F<sub>u</sub>",
        "ultimate breaking strength of rope"
      ],
      [
        "F<sub>b</sub>",
        "equivalent bending load"
      ],
      [
        "F<sub>t</sub>",
        "total dynamic tensile load"
      ]
    ]
  },
  {
    "id": "md-wr-fs-fat",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Wire Rope Factor of Safety (Fatigue)",
    "latex": "FS = \\left(\\frac{P_b}{S_u}\\right)_{\\text{allow}} \\frac{S_u}{P_b}",
    "fallbackHtml": "<span class=\"math-var\">Wire Rope Factor of Safety (Fatigue)</span>",
    "legend": [
      [
        "FS",
        "fatigue factor of safety"
      ],
      [
        "(P<sub>b</sub>/S<sub>u</sub>)<sub>allow</sub>",
        "allowable bearing-pressure ratio (< 0.001 for indefinite life)"
      ],
      [
        "S<sub>u</sub>",
        "ultimate tensile strength of wire material"
      ],
      [
        "P<sub>b</sub>",
        "actual sheave bearing pressure (2 Ft / Ds Dr)"
      ]
    ]
  },
  {
    "id": "md-wr-fu-619",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Ultimate Strength (6×7 & 6×19 Plow Steel)",
    "latex": "F_u = 76{,}000\\,D_r^2",
    "fallbackHtml": "<span class=\"math-var\">Ultimate Strength (6×7 & 6×19 Plow Steel)</span>",
    "legend": [
      [
        "F<sub>u</sub>",
        "ultimate breaking load (lb)"
      ],
      [
        "D<sub>r</sub>",
        "nominal rope diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-wr-fu-637",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Ultimate Strength (6×37 Plow Steel)",
    "latex": "F_u = 75{,}000\\,D_r^2",
    "fallbackHtml": "<span class=\"math-var\">Ultimate Strength (6×37 Plow Steel)</span>",
    "legend": [
      [
        "F<sub>u</sub>",
        "ultimate breaking load (lb)"
      ],
      [
        "D<sub>r</sub>",
        "nominal rope diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-wr-el-us1",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Elevator Rated Load (US, A ≤ 50 ft²)",
    "latex": "W = 0.667\\,A^2 + 66.7\\,A",
    "fallbackHtml": "<span class=\"math-var\">Elevator Rated Load (US, A ≤ 50 ft²)</span>",
    "legend": [
      [
        "W",
        "minimum rated passenger load (lb)"
      ],
      [
        "A",
        "net inside elevator platform area (ft², A ≤ 50)"
      ]
    ]
  },
  {
    "id": "md-wr-el-us2",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Elevator Rated Load (US, A > 50 ft²)",
    "latex": "W = 0.0467\\,A^2 + 125\\,A - 1367",
    "fallbackHtml": "<span class=\"math-var\">Elevator Rated Load (US, A > 50 ft²)</span>",
    "legend": [
      [
        "W",
        "minimum rated passenger load (lb)"
      ],
      [
        "A",
        "net inside platform area (ft², A > 50)"
      ]
    ]
  },
  {
    "id": "md-wr-el-si1",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Elevator Rated Load (Metric, A ≤ 4.65 m²)",
    "latex": "W = 35.1\\,A^2 + 325.7\\,A",
    "fallbackHtml": "<span class=\"math-var\">Elevator Rated Load (Metric, A ≤ 4.65 m²)</span>",
    "legend": [
      [
        "W",
        "minimum rated load (kg)"
      ],
      [
        "A",
        "net inside platform area (m², A ≤ 4.65)"
      ]
    ]
  },
  {
    "id": "md-wr-el-si2",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Elevator Rated Load (Metric, A > 4.65 m²)",
    "latex": "W = 2.46\\,A^2 + 610.3\\,A - 620.1",
    "fallbackHtml": "<span class=\"math-var\">Elevator Rated Load (Metric, A > 4.65 m²)</span>",
    "legend": [
      [
        "W",
        "minimum rated load (kg)"
      ],
      [
        "A",
        "net inside platform area (m², A > 4.65)"
      ]
    ]
  },
  {
    "id": "md-wr-el-occ",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Elevator Occupancy Density (PSME)",
    "latex": "\\text{Persons} = \\frac{A}{100\\text{ ft}^2} = \\frac{A}{9.3\\text{ m}^2}",
    "fallbackHtml": "<span class=\"math-var\">Elevator Occupancy Density (PSME)</span>",
    "legend": [
      [
        "Persons",
        "building occupancy estimate per unit floor area"
      ],
      [
        "A",
        "net floor area (ft² or m²)"
      ]
    ]
  },
  {
    "id": "md-wr-el-cap",
    "subject": "machine-design",
    "topics": [
      "md-wire-ropes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Elevator Passenger Capacity (from Load W)",
    "latex": "\\text{Persons} = \\frac{W}{150\\text{ lb}} = \\frac{W}{68\\text{ kg}}",
    "fallbackHtml": "<span class=\"math-var\">Elevator Passenger Capacity (from Load W)</span>",
    "legend": [
      [
        "Persons",
        "maximum rated passenger count"
      ],
      [
        "W",
        "rated elevator load (lb or kg)"
      ]
    ]
  },
  {
    "id": "md-scr-as-gen",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Tensile Stress Area (General)",
    "latex": "A_s = \\frac{\\pi}{4} D_e^2,\\quad D_e = \\frac{D_m + d}{2}",
    "fallbackHtml": "<span class=\"math-var\">Bolt Tensile Stress Area (General)</span>",
    "legend": [
      [
        "A<sub>s</sub>",
        "effective tensile stress area"
      ],
      [
        "D<sub>e</sub>",
        "mean of pitch diameter Dm and minor (root) diameter d"
      ]
    ]
  },
  {
    "id": "md-scr-as-us",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Tensile Stress Area (Unified / US)",
    "latex": "A_s = \\frac{\\pi}{4}(D - 0.9743\\,p)^2,\\quad p = \\frac{1}{\\text{TPI}}",
    "fallbackHtml": "<span class=\"math-var\">Bolt Tensile Stress Area (Unified / US)</span>",
    "legend": [
      [
        "A<sub>s</sub>",
        "tensile stress area (in²)"
      ],
      [
        "D",
        "nominal major diameter (in.)"
      ],
      [
        "p",
        "thread pitch (1 / TPI, in.)"
      ]
    ]
  },
  {
    "id": "md-scr-as-si",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Tensile Stress Area (Metric ISO)",
    "latex": "A_s = \\frac{\\pi}{4}(D - 0.938\\,p)^2",
    "fallbackHtml": "<span class=\"math-var\">Bolt Tensile Stress Area (Metric ISO)</span>",
    "legend": [
      [
        "A<sub>s</sub>",
        "tensile stress area (mm²)"
      ],
      [
        "D",
        "nominal major diameter (mm)"
      ],
      [
        "p",
        "metric thread pitch (mm)"
      ]
    ]
  },
  {
    "id": "md-scr-as-h",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Tensile Stress Area (via Thread Height)",
    "latex": "A_s = \\frac{\\pi}{4}(D - 1.5\\,h)^2",
    "fallbackHtml": "<span class=\"math-var\">Bolt Tensile Stress Area (via Thread Height)</span>",
    "legend": [
      [
        "A<sub>s</sub>",
        "tensile stress area"
      ],
      [
        "D",
        "major diameter"
      ],
      [
        "h",
        "thread radial depth"
      ]
    ]
  },
  {
    "id": "md-scr-ss-tors",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Torsional Shear Stress (Root)",
    "latex": "\\tau = \\frac{16 T}{\\pi d^3}",
    "fallbackHtml": "<span class=\"math-var\">Bolt Torsional Shear Stress (Root)</span>",
    "legend": [
      [
        "τ",
        "torsional shear stress during tightening"
      ],
      [
        "T",
        "thread tightening torque"
      ],
      [
        "d",
        "minor (root) diameter"
      ]
    ]
  },
  {
    "id": "md-scr-ss-strip",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thread Stripping (Transverse) Shear Stress",
    "latex": "\\tau = \\frac{F}{(\\pi D_m b) n_t}",
    "fallbackHtml": "<span class=\"math-var\">Thread Stripping (Transverse) Shear Stress</span>",
    "legend": [
      [
        "τ",
        "mean thread stripping shear stress"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "D<sub>m</sub>",
        "pitch (mean) diameter"
      ],
      [
        "b",
        "thread width at shear root (≈ 0.5p square)"
      ],
      [
        "n<sub>t</sub>",
        "number of engaged threads"
      ]
    ]
  },
  {
    "id": "md-scr-st",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Direct Tensile Stress",
    "latex": "\\sigma_t = \\frac{F_a}{A_r} = \\frac{F_a}{A_s}",
    "fallbackHtml": "<span class=\"math-var\">Bolt Direct Tensile Stress</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "axial tensile stress"
      ],
      [
        "F<sub>a</sub>",
        "applied / total axial bolt load"
      ],
      [
        "A<sub>r</sub>, A<sub>s</sub>",
        "root area (conservative) or tensile stress area"
      ]
    ]
  },
  {
    "id": "md-scr-sc",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thread Compressive (Bearing) Stress",
    "latex": "\\sigma_c = \\frac{F_a}{\\frac{\\pi}{4}(D^2 - d^2) n_t}",
    "fallbackHtml": "<span class=\"math-var\">Thread Compressive (Bearing) Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "bearing pressure between mating thread flanks"
      ],
      [
        "F<sub>a</sub>",
        "axial load"
      ],
      [
        "D, d",
        "major and minor thread diameters"
      ],
      [
        "n<sub>t</sub>",
        "number of engaged threads"
      ]
    ]
  },
  {
    "id": "md-scr-sb",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Bending Stress (Misalignment)",
    "latex": "\\sigma_b = \\frac{x E}{2 L}",
    "fallbackHtml": "<span class=\"math-var\">Bolt Bending Stress (Misalignment)</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "bending stress from non-parallel seating faces"
      ],
      [
        "x",
        "height difference across extreme nut/head corners"
      ],
      [
        "E",
        "Young’s modulus"
      ],
      [
        "L",
        "bolt grip length"
      ]
    ]
  },
  {
    "id": "md-scr-impact",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Stress Under Axial Impact Load",
    "latex": "\\sigma_t = \\frac{P}{A}\\left(1 + \\sqrt{\\frac{2 A E h}{P L} + 1}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Bolt Stress Under Axial Impact Load</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "peak dynamic impact tensile stress"
      ],
      [
        "P",
        "falling weight"
      ],
      [
        "A, L",
        "bolt shank area and stretched length"
      ],
      [
        "E",
        "Young’s modulus"
      ],
      [
        "h",
        "drop height before hitting bolt head"
      ]
    ]
  },
  {
    "id": "md-scr-faires-sd",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Faires Design Tensile Stress (Bolts)",
    "latex": "\\sigma_d = \\frac{S_y A_s^{0.5}}{6}",
    "fallbackHtml": "<span class=\"math-var\">Faires Design Tensile Stress (Bolts)</span>",
    "legend": [
      [
        "σ<sub>d</sub>",
        "allowable design tensile stress (psi)"
      ],
      [
        "S<sub>y</sub>",
        "bolt yield strength (psi)"
      ],
      [
        "A<sub>s</sub>",
        "tensile stress area (in²)"
      ]
    ]
  },
  {
    "id": "md-scr-faires-ft",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Faires Design Tensile Load (Bolts)",
    "latex": "F_t = \\frac{S_y A_s^{1.5}}{6}",
    "fallbackHtml": "<span class=\"math-var\">Faires Design Tensile Load (Bolts)</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "safe external tensile load (lb)"
      ],
      [
        "S<sub>y</sub>",
        "yield strength (psi)"
      ],
      [
        "A<sub>s</sub>",
        "tensile stress area (in²)"
      ]
    ]
  },
  {
    "id": "md-scr-vallance",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Vallance Bolt Working Stress & Load",
    "latex": "\\sigma_d = C A_r^{0.418},\\quad F_a = C A_r^{1.418}",
    "fallbackHtml": "<span class=\"math-var\">Vallance Bolt Working Stress & Load</span>",
    "legend": [
      [
        "σ<sub>d</sub>, F<sub>a</sub>",
        "permissible working stress (psi) and load (lb)"
      ],
      [
        "C",
        "15,000 (alloy steel), 5,000 (carbon steel), 1,000 (bronze)"
      ],
      [
        "A<sub>r</sub>",
        "thread root area (in²)"
      ]
    ]
  },
  {
    "id": "md-scr-packed",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bolt Strength in Tightly Packed Joint",
    "latex": "W = \\sigma_t (0.55 D^2 - 0.25 D)",
    "fallbackHtml": "<span class=\"math-var\">Bolt Strength in Tightly Packed Joint</span>",
    "legend": [
      [
        "W",
        "safe working external load (lb)"
      ],
      [
        "σ<sub>t</sub>",
        "allowable tensile stress (psi)"
      ],
      [
        "D",
        "nominal bolt diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-scr-fi",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Empirical Bolt Initial Tightening Tension",
    "latex": "F_i = 16{,}000\\,D",
    "fallbackHtml": "<span class=\"math-var\">Empirical Bolt Initial Tightening Tension</span>",
    "legend": [
      [
        "F<sub>i</sub>",
        "estimated manual wrench preload (lb)"
      ],
      [
        "D",
        "nominal bolt diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-scr-elong",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bolt Elongation from Nut Turns",
    "latex": "\\delta_b = L \\times (\\text{no. of turns})",
    "fallbackHtml": "<span class=\"math-var\">Bolt Elongation from Nut Turns</span>",
    "legend": [
      [
        "δ<sub>b</sub>",
        "axial advance / elongation"
      ],
      [
        "L",
        "thread lead (= p single, 2p double, 3p triple)"
      ]
    ]
  },
  {
    "id": "md-scr-tap",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Tapped Hole Engagement Depth",
    "latex": "H = k D",
    "fallbackHtml": "<span class=\"math-var\">Tapped Hole Engagement Depth</span>",
    "legend": [
      [
        "H",
        "minimum depth of tapped thread engagement"
      ],
      [
        "k",
        "1.5 (cast iron), 1.2 (steel, Vallance) or 1.0 (steel, Faires)"
      ],
      [
        "D",
        "nominal bolt diameter"
      ]
    ]
  },
  {
    "id": "md-scr-ti-c",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt Tightening Torque (Torque Coefficient)",
    "latex": "T_i = C F_i D",
    "fallbackHtml": "<span class=\"math-var\">Bolt Tightening Torque (Torque Coefficient)</span>",
    "legend": [
      [
        "T<sub>i</sub>",
        "wrench tightening torque"
      ],
      [
        "C",
        "torque coefficient (0.20 as-received/dry, 0.15 lubricated)"
      ],
      [
        "F<sub>i</sub>",
        "target bolt preload tension"
      ],
      [
        "D",
        "nominal bolt diameter"
      ]
    ]
  },
  {
    "id": "md-scr-ti-fa",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Initial Tightening Torque Estimate",
    "latex": "T_i = 0.20\\,F_a D",
    "fallbackHtml": "<span class=\"math-var\">Initial Tightening Torque Estimate</span>",
    "legend": [
      [
        "T<sub>i</sub>",
        "estimated tightening torque"
      ],
      [
        "F<sub>a</sub>",
        "axial bolt load"
      ],
      [
        "D",
        "nominal bolt diameter"
      ]
    ]
  },
  {
    "id": "md-scr-set-t",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Single Set Screw Torque Capacity",
    "latex": "T = 1250\\,D d^{2.3}",
    "fallbackHtml": "<span class=\"math-var\">Single Set Screw Torque Capacity</span>",
    "legend": [
      [
        "T",
        "safe torque transmitted (in-lb)"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "d",
        "set screw diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-scr-set-hp",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Single Set Screw Horsepower Capacity",
    "latex": "\\text{HP} = \\frac{D N d^{2.3}}{50}",
    "fallbackHtml": "<span class=\"math-var\">Single Set Screw Horsepower Capacity</span>",
    "legend": [
      [
        "HP",
        "permissible horsepower transmitted"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "N",
        "shaft speed (rpm)"
      ],
      [
        "d",
        "set screw diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-scr-lead-ang",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Power Screw Lead Angle",
    "latex": "\\tan\\lambda = \\frac{L}{\\pi D_m}",
    "fallbackHtml": "<span class=\"math-var\">Power Screw Lead Angle</span>",
    "legend": [
      [
        "λ",
        "thread lead (helix) angle"
      ],
      [
        "L",
        "lead (p single, 2p double, 3p triple)"
      ],
      [
        "D<sub>m</sub>",
        "mean (pitch) diameter"
      ]
    ]
  },
  {
    "id": "md-scr-helix-len",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Thread Length per Turn",
    "latex": "L_t = \\sqrt{(\\pi D_m)^2 + L^2}",
    "fallbackHtml": "<span class=\"math-var\">Helical Thread Length per Turn</span>",
    "legend": [
      [
        "L<sub>t</sub>",
        "unwrapped thread length for 1 full revolution"
      ],
      [
        "D<sub>m</sub>",
        "mean (pitch) diameter"
      ],
      [
        "L",
        "axial lead"
      ]
    ]
  },
  {
    "id": "md-scr-tr",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Power Screw Torque to Raise Load",
    "latex": "T_R = \\frac{W D_m}{2}\\left(\\frac{\\cos\\theta\\tan\\lambda + f}{\\cos\\theta - f\\tan\\lambda}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Power Screw Torque to Raise Load</span>",
    "legend": [
      [
        "T<sub>R</sub>",
        "thread torque to raise axial load W"
      ],
      [
        "W",
        "axial load"
      ],
      [
        "D<sub>m</sub>",
        "mean thread diameter"
      ],
      [
        "θ",
        "thread half-angle (0° square, 7° buttress, 14.5° Acme, 15° trap., 30° V)"
      ],
      [
        "λ, f",
        "lead angle and thread friction coeff."
      ]
    ]
  },
  {
    "id": "md-scr-tl",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Power Screw Torque to Lower Load",
    "latex": "T_L = \\frac{W D_m}{2}\\left(\\frac{f - \\cos\\theta\\tan\\lambda}{\\cos\\theta + f\\tan\\lambda}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Power Screw Torque to Lower Load</span>",
    "legend": [
      [
        "T<sub>L</sub>",
        "thread torque to lower load W (positive when self-locking)"
      ],
      [
        "W",
        "axial load"
      ],
      [
        "D<sub>m</sub>",
        "mean thread diameter"
      ],
      [
        "θ, λ, f",
        "thread pressure angle, lead angle, friction coeff."
      ]
    ]
  },
  {
    "id": "md-scr-tc",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Power Screw Collar Friction Torque",
    "latex": "T_c = f_c W \\frac{D_o + D_i}{4} = f_c W \\frac{D_c}{2}",
    "fallbackHtml": "<span class=\"math-var\">Power Screw Collar Friction Torque</span>",
    "legend": [
      [
        "T<sub>c</sub>",
        "thrust-collar friction torque"
      ],
      [
        "f<sub>c</sub>",
        "collar coefficient of friction"
      ],
      [
        "W",
        "axial load"
      ],
      [
        "D<sub>o</sub>, D<sub>i</sub>, D<sub>c</sub>",
        "collar outside, inside, and mean diameter (Do+Di)/2"
      ]
    ]
  },
  {
    "id": "md-scr-tt",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Total Power Screw Operating Torque",
    "latex": "T_t = T_R + T_c",
    "fallbackHtml": "<span class=\"math-var\">Total Power Screw Operating Torque</span>",
    "legend": [
      [
        "T<sub>t</sub>",
        "total input torque to raise load"
      ],
      [
        "T<sub>R</sub>",
        "thread raising torque"
      ],
      [
        "T<sub>c</sub>",
        "collar friction torque"
      ]
    ]
  },
  {
    "id": "md-scr-eff-gen",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Power Screw Mechanical Efficiency",
    "latex": "e = \\frac{W L}{2\\pi T_t} = \\frac{A\\tan\\lambda}{\\cos\\theta\\tan\\lambda + f + \\frac{f_c D_c}{D_m} A}",
    "fallbackHtml": "<span class=\"math-var\">Power Screw Mechanical Efficiency</span>",
    "legend": [
      [
        "e",
        "overall screw efficiency (A = cos θ − f tan λ)"
      ],
      [
        "W, L",
        "axial load and lead"
      ],
      [
        "T<sub>t</sub>",
        "total input torque (TR + Tc)"
      ],
      [
        "θ, λ, f, f<sub>c</sub>",
        "thread angle, lead angle, thread/collar friction"
      ]
    ]
  },
  {
    "id": "md-scr-eff-lever",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Screw Jack Efficiency (Lever Force F)",
    "latex": "e = \\frac{W v}{2\\pi F R N} = \\frac{W L}{2\\pi F R}",
    "fallbackHtml": "<span class=\"math-var\">Screw Jack Efficiency (Lever Force F)</span>",
    "legend": [
      [
        "e",
        "mechanical efficiency"
      ],
      [
        "W",
        "lifted load"
      ],
      [
        "v, L",
        "lift velocity (NL) and screw lead"
      ],
      [
        "F, R",
        "handle force at lever arm radius R"
      ],
      [
        "N",
        "rotational speed"
      ]
    ]
  },
  {
    "id": "md-scr-power",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Power Screw Input & Output Power",
    "latex": "P_{\\text{in}} = 2\\pi T_t N,\\quad P_{\\text{out}} = W v,\\quad v = N L",
    "fallbackHtml": "<span class=\"math-var\">Power Screw Input & Output Power</span>",
    "legend": [
      [
        "P<sub>in</sub>, P<sub>out</sub>",
        "input shaft power and useful lifting power"
      ],
      [
        "T<sub>t</sub>",
        "total operating torque"
      ],
      [
        "N",
        "rotational speed (rev/s)"
      ],
      [
        "W, v, L",
        "axial load, lift speed, lead"
      ]
    ]
  },
  {
    "id": "md-scr-dia-rel",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Thread Major, Minor & Pitch Diameters",
    "latex": "D = d + 2h,\\quad D_m = d + h = D - h",
    "fallbackHtml": "<span class=\"math-var\">Thread Major, Minor & Pitch Diameters</span>",
    "legend": [
      [
        "D",
        "major (nominal) diameter"
      ],
      [
        "d",
        "minor (root) diameter"
      ],
      [
        "D<sub>m</sub>",
        "mean (pitch) diameter"
      ],
      [
        "h",
        "radial thread depth"
      ]
    ]
  },
  {
    "id": "md-scr-sq-prop",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Square Thread Proportions",
    "latex": "h = b = \\frac{1}{2} p",
    "fallbackHtml": "<span class=\"math-var\">Square Thread Proportions</span>",
    "legend": [
      [
        "h",
        "thread depth (7/16 p for Sellers square thread)"
      ],
      [
        "b",
        "thread root width"
      ],
      [
        "p",
        "thread pitch"
      ]
    ]
  },
  {
    "id": "md-scr-acme-prop",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Acme & Trapezoidal Thread Proportions",
    "latex": "b = 0.3707\\,p,\\quad h = \\frac{1}{2} p",
    "fallbackHtml": "<span class=\"math-var\">Acme & Trapezoidal Thread Proportions</span>",
    "legend": [
      [
        "b",
        "thread crest/root flat width"
      ],
      [
        "h",
        "basic thread height"
      ],
      [
        "p",
        "pitch (included angle 29° Acme, 30° metric trapezoidal)"
      ]
    ]
  },
  {
    "id": "md-scr-v-prop",
    "subject": "machine-design",
    "topics": [
      "md-screw-fastenings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Buttress & V-Thread Depth Proportions",
    "latex": "h = 0.663\\,p\\;(\\text{Buttress}),\\; 0.866\\,p\\;(\\text{Sharp V}),\\; 0.6495\\,p\\;(\\text{UNC}),\\; 0.625\\,p\\;(\\text{ISO})",
    "fallbackHtml": "<span class=\"math-var\">Buttress & V-Thread Depth Proportions</span>",
    "legend": [
      [
        "h",
        "radial thread depth"
      ],
      [
        "p",
        "thread pitch"
      ]
    ]
  },
  {
    "id": "md-riv-tear-p",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Riveted Plate Tearing Resistance (Pitch)",
    "latex": "F_t = A_t \\sigma_t,\\quad A_t = t(p - d)",
    "fallbackHtml": "<span class=\"math-var\">Riveted Plate Tearing Resistance (Pitch)</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "plate tearing resistance per pitch length"
      ],
      [
        "A<sub>t</sub>",
        "net plate tearing area"
      ],
      [
        "σ<sub>t</sub>",
        "allowable plate tensile stress"
      ],
      [
        "t, p, d",
        "plate thickness, rivet pitch, hole diameter"
      ]
    ]
  },
  {
    "id": "md-riv-tear-w",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Riveted Plate Tearing Resistance (Width)",
    "latex": "F_t = \\sigma_t (w - n d) t",
    "fallbackHtml": "<span class=\"math-var\">Riveted Plate Tearing Resistance (Width)</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "plate tearing resistance across full width"
      ],
      [
        "σ<sub>t</sub>",
        "allowable plate tensile stress"
      ],
      [
        "w",
        "total plate width"
      ],
      [
        "n",
        "number of rivets across critical row"
      ],
      [
        "d, t",
        "rivet hole diameter and plate thickness"
      ]
    ]
  },
  {
    "id": "md-riv-shear-1",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rivet Single-Shear Resistance",
    "latex": "F_s = A_s \\tau,\\quad A_s = \\frac{\\pi}{4} d^2 n",
    "fallbackHtml": "<span class=\"math-var\">Rivet Single-Shear Resistance</span>",
    "legend": [
      [
        "F<sub>s</sub>",
        "rivet shearing resistance per pitch"
      ],
      [
        "A<sub>s</sub>",
        "total rivet shear area"
      ],
      [
        "τ",
        "allowable rivet shear stress"
      ],
      [
        "d, n",
        "rivet diameter and number of rivets per pitch"
      ]
    ]
  },
  {
    "id": "md-riv-shear-ns",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rivet Shear Resistance (General Shear Planes)",
    "latex": "F_s = \\tau \\left(\\frac{\\pi}{4} d^2\\right) n\\, n_s",
    "fallbackHtml": "<span class=\"math-var\">Rivet Shear Resistance (General Shear Planes)</span>",
    "legend": [
      [
        "F<sub>s</sub>",
        "total rivet shear resistance"
      ],
      [
        "τ",
        "allowable rivet shear stress"
      ],
      [
        "d",
        "rivet hole diameter"
      ],
      [
        "n",
        "rivets per pitch length"
      ],
      [
        "n<sub>s</sub>",
        "shear planes per rivet (1 single, 2 double)"
      ]
    ]
  },
  {
    "id": "md-riv-crush",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rivet / Plate Crushing (Bearing) Resistance",
    "latex": "F_c = A_c \\sigma_c,\\quad A_c = n d t",
    "fallbackHtml": "<span class=\"math-var\">Rivet / Plate Crushing (Bearing) Resistance</span>",
    "legend": [
      [
        "F<sub>c</sub>",
        "crushing/bearing resistance per pitch"
      ],
      [
        "A<sub>c</sub>",
        "projected bearing area"
      ],
      [
        "σ<sub>c</sub>",
        "allowable crushing (bearing) stress"
      ],
      [
        "n, d, t",
        "rivets per pitch, diameter, plate thickness"
      ]
    ]
  },
  {
    "id": "md-riv-solid",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Solid Un-Riveted Plate Strength",
    "latex": "F = p\\, t\\, \\sigma_t",
    "fallbackHtml": "<span class=\"math-var\">Solid Un-Riveted Plate Strength</span>",
    "legend": [
      [
        "F",
        "tensile strength of solid plate per pitch length"
      ],
      [
        "p",
        "rivet pitch"
      ],
      [
        "t",
        "plate thickness"
      ],
      [
        "σ<sub>t</sub>",
        "allowable plate tensile stress"
      ]
    ]
  },
  {
    "id": "md-riv-eff",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Riveted Joint Efficiency",
    "latex": "e = \\frac{\\min(F_t,\\, F_s,\\, F_c)}{F}",
    "fallbackHtml": "<span class=\"math-var\">Riveted Joint Efficiency</span>",
    "legend": [
      [
        "e",
        "joint efficiency (×100 for %)"
      ],
      [
        "F<sub>t</sub>, F<sub>s</sub>, F<sub>c</sub>",
        "tearing, shearing, and crushing resistances per pitch"
      ],
      [
        "F",
        "solid plate strength per pitch (p t St)"
      ]
    ]
  },
  {
    "id": "md-riv-eff-geom",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Riveted Joint Tearing Efficiency (No Stresses)",
    "latex": "e = \\frac{p - d}{p}",
    "fallbackHtml": "<span class=\"math-var\">Riveted Joint Tearing Efficiency (No Stresses)</span>",
    "legend": [
      [
        "e",
        "plate tearing (ligament) efficiency"
      ],
      [
        "p",
        "rivet pitch"
      ],
      [
        "d",
        "rivet hole diameter"
      ]
    ]
  },
  {
    "id": "md-riv-unwin-mm",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Unwin's Rivet Diameter Formula (SI, mm)",
    "latex": "d = 6\\sqrt{t}\\;\\text{(mm)}",
    "fallbackHtml": "<span class=\"math-var\">Unwin's Rivet Diameter Formula (SI, mm)</span>",
    "legend": [
      [
        "d",
        "rivet hole diameter (mm)"
      ],
      [
        "t",
        "main plate thickness (mm, valid for t > 8 mm)"
      ]
    ]
  },
  {
    "id": "md-riv-unwin-in",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Unwin's Rivet Diameter Formula (English, in.)",
    "latex": "d = 1.2\\sqrt{t}\\;\\text{(in.)}",
    "fallbackHtml": "<span class=\"math-var\">Unwin's Rivet Diameter Formula (English, in.)</span>",
    "legend": [
      [
        "d",
        "rivet hole diameter (in.)"
      ],
      [
        "t",
        "plate thickness (in.)"
      ]
    ]
  },
  {
    "id": "md-riv-len-snap",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Snap / Button-Head Rivet Shank Length",
    "latex": "L = t + 1.2\\,d",
    "fallbackHtml": "<span class=\"math-var\">Snap / Button-Head Rivet Shank Length</span>",
    "legend": [
      [
        "L",
        "required undriven rivet shank length"
      ],
      [
        "t",
        "total grip thickness of clamped plates"
      ],
      [
        "d",
        "rivet diameter"
      ]
    ]
  },
  {
    "id": "md-riv-len-csk",
    "subject": "machine-design",
    "topics": [
      "md-riveted-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Countersunk-Head Rivet Shank Length",
    "latex": "L = t + 0.7\\,d",
    "fallbackHtml": "<span class=\"math-var\">Countersunk-Head Rivet Shank Length</span>",
    "legend": [
      [
        "L",
        "required rivet shank length"
      ],
      [
        "t",
        "total plate grip thickness"
      ],
      [
        "d",
        "rivet diameter"
      ]
    ]
  },
  {
    "id": "md-wld-throat",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "45° Fillet Weld Throat Thickness",
    "latex": "t = b\\cos 45^\\circ = 0.707\\,b",
    "fallbackHtml": "<span class=\"math-var\">45° Fillet Weld Throat Thickness</span>",
    "legend": [
      [
        "t",
        "effective weld throat thickness"
      ],
      [
        "b",
        "weld leg size (fillet size)"
      ]
    ]
  },
  {
    "id": "md-wld-trans",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Transverse Fillet Weld Strength",
    "latex": "F_t = A \\sigma_t,\\quad A = 0.707\\,b L",
    "fallbackHtml": "<span class=\"math-var\">Transverse Fillet Weld Strength</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "safe load for single transverse fillet (×2 for double)"
      ],
      [
        "A",
        "effective throat area (t L = b cos 45° L)"
      ],
      [
        "σ<sub>t</sub>",
        "allowable tensile (or throat shear) stress"
      ],
      [
        "b, L",
        "weld leg size and weld length"
      ]
    ]
  },
  {
    "id": "md-wld-par",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Double Parallel Fillet Weld Strength",
    "latex": "F_s = 2 A \\tau,\\quad A = (b\\cos 45^\\circ) L",
    "fallbackHtml": "<span class=\"math-var\">Double Parallel Fillet Weld Strength</span>",
    "legend": [
      [
        "F<sub>s</sub>",
        "safe shear load for twin parallel fillets (A τ if single)"
      ],
      [
        "A",
        "throat area per weld bead (0.707 b L)"
      ],
      [
        "τ",
        "allowable weld shear stress"
      ],
      [
        "b, L",
        "leg size and length of each parallel bead"
      ]
    ]
  },
  {
    "id": "md-wld-comb",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Combined Transverse + Parallel Fillet Weld",
    "latex": "F = A_1 \\sigma_t + A_2 \\tau",
    "fallbackHtml": "<span class=\"math-var\">Combined Transverse + Parallel Fillet Weld</span>",
    "legend": [
      [
        "F",
        "total load capacity"
      ],
      [
        "A<sub>1</sub>",
        "transverse throat area (0.707 b L1)"
      ],
      [
        "A<sub>2</sub>",
        "double parallel throat area (2 × 0.707 b L2)"
      ],
      [
        "σ<sub>t</sub>, τ",
        "allowable transverse and shear weld stresses"
      ]
    ]
  },
  {
    "id": "md-wld-qload",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Combined Weld Load (Unit-Length Rating)",
    "latex": "P = q(L_t + 2 L_p) = q L_t + 2 q L_p",
    "fallbackHtml": "<span class=\"math-var\">Combined Weld Load (Unit-Length Rating)</span>",
    "legend": [
      [
        "P",
        "total allowable weld load"
      ],
      [
        "q",
        "allowable load per unit length of fillet weld (0.707 b S_all)"
      ],
      [
        "L<sub>t</sub>",
        "transverse weld length"
      ],
      [
        "L<sub>p</sub>",
        "length of each parallel side weld"
      ]
    ]
  },
  {
    "id": "md-wld-butt-1",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Single V-Butt Weld Strength",
    "latex": "F_t = A \\sigma_t,\\quad A = t L",
    "fallbackHtml": "<span class=\"math-var\">Single V-Butt Weld Strength</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "tensile or compressive joint capacity"
      ],
      [
        "A",
        "full-penetration weld area"
      ],
      [
        "t",
        "plate thickness (throat = plate thickness)"
      ],
      [
        "L",
        "weld length"
      ],
      [
        "σ<sub>t</sub>",
        "allowable tensile/compressive stress"
      ]
    ]
  },
  {
    "id": "md-wld-butt-2",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Double V-Butt Weld Strength",
    "latex": "F_t = A \\sigma_t,\\quad A = (t_1 + t_2) L",
    "fallbackHtml": "<span class=\"math-var\">Double V-Butt Weld Strength</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "joint tensile/compressive strength"
      ],
      [
        "t<sub>1</sub>, t<sub>2</sub>",
        "top and bottom V-groove throat penetrations"
      ],
      [
        "L",
        "weld length"
      ],
      [
        "σ<sub>t</sub>",
        "allowable stress"
      ]
    ]
  },
  {
    "id": "md-wld-unsym-ss",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Unsymmetrical Axial Weld Shear Stress",
    "latex": "\\tau = \\frac{F_a}{(b\\cos 45^\\circ) L_t},\\quad L_t = L_x + L_y",
    "fallbackHtml": "<span class=\"math-var\">Unsymmetrical Axial Weld Shear Stress</span>",
    "legend": [
      [
        "τ",
        "uniform shear stress across balanced welds"
      ],
      [
        "F<sub>a</sub>",
        "axial load along member c.g. axis"
      ],
      [
        "b",
        "weld leg size"
      ],
      [
        "L<sub>t</sub>",
        "total required length (Lx + Ly)"
      ]
    ]
  },
  {
    "id": "md-wld-unsym-len",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Balanced Unsymmetrical Weld Lengths",
    "latex": "L_x = \\frac{y L_t}{x + y},\\quad L_y = \\frac{x L_t}{x + y}",
    "fallbackHtml": "<span class=\"math-var\">Balanced Unsymmetrical Weld Lengths</span>",
    "legend": [
      [
        "L<sub>x</sub>, L<sub>y</sub>",
        "top and bottom parallel weld lengths"
      ],
      [
        "L<sub>t</sub>",
        "total weld length (Lx + Ly)"
      ],
      [
        "x, y",
        "distances from c.g. load axis to top (Lx) and bottom (Ly) welds"
      ]
    ]
  },
  {
    "id": "md-wld-long-tors",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Long Twin Fillet Weld Torsional Stress",
    "latex": "\\tau = \\frac{3 T}{t L^2}",
    "fallbackHtml": "<span class=\"math-var\">Long Twin Fillet Weld Torsional Stress</span>",
    "legend": [
      [
        "τ",
        "maximum torsional shear stress at weld ends"
      ],
      [
        "T",
        "applied twisting torque"
      ],
      [
        "t",
        "throat thickness (0.707 b)"
      ],
      [
        "L",
        "length of each twin weld"
      ]
    ]
  },
  {
    "id": "md-wld-long-j",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Twin Long Fillet Weld Polar MOI",
    "latex": "J = 2\\left(\\frac{t L^3}{12}\\right) = \\frac{t L^3}{6}",
    "fallbackHtml": "<span class=\"math-var\">Twin Long Fillet Weld Polar MOI</span>",
    "legend": [
      [
        "J",
        "polar moment of inertia of two parallel fillet welds"
      ],
      [
        "t",
        "throat thickness (0.707 b)"
      ],
      [
        "L",
        "weld bead length"
      ]
    ]
  },
  {
    "id": "md-wld-circ-tors",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Circular Fillet Weld in Torsion",
    "latex": "\\tau = \\frac{2 T}{\\pi t D^2},\\quad J = \\frac{\\pi t D^3}{4}",
    "fallbackHtml": "<span class=\"math-var\">Circular Fillet Weld in Torsion</span>",
    "legend": [
      [
        "τ",
        "uniform torsional shear stress in circular weld"
      ],
      [
        "T",
        "shaft torque"
      ],
      [
        "t",
        "fillet throat thickness (0.707 b)"
      ],
      [
        "D",
        "welded shaft/rod diameter"
      ],
      [
        "J",
        "polar MOI of circular weld line"
      ]
    ]
  },
  {
    "id": "md-wld-circ-bend",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Circular Fillet Weld in Bending",
    "latex": "\\sigma_b = \\frac{4 M}{\\pi t D^2},\\quad Z = \\frac{\\pi t D^2}{4}",
    "fallbackHtml": "<span class=\"math-var\">Circular Fillet Weld in Bending</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "maximum bending stress in circular weld"
      ],
      [
        "M",
        "bending moment"
      ],
      [
        "t",
        "throat thickness (0.707 b)"
      ],
      [
        "D",
        "shaft/rod diameter"
      ],
      [
        "Z",
        "section modulus of circular weld line"
      ]
    ]
  },
  {
    "id": "md-wld-ks-fat",
    "subject": "machine-design",
    "topics": [
      "md-welded-joints"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Welded Joint Fatigue Stress Concentration (Ks)",
    "latex": "\\sigma_{d,\\text{fat}} = \\frac{\\sigma_d}{K_s}",
    "fallbackHtml": "<span class=\"math-var\">Welded Joint Fatigue Stress Concentration (Ks)</span>",
    "legend": [
      [
        "σ<sub>d,fat</sub>",
        "fatigue-adjusted allowable weld stress"
      ],
      [
        "σ<sub>d</sub>",
        "base allowable weld stress"
      ],
      [
        "K<sub>s</sub>",
        "1.2 (reinforced butt), 1.5 (transverse fillet toe), 2.0 (sharp T-butt), 2.7 (parallel fillet end)"
      ]
    ]
  },
  {
    "id": "md-msp-time",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Basic Machining Time",
    "latex": "T_m = \\frac{L_c}{C_r}",
    "fallbackHtml": "<span class=\"math-var\">Basic Machining Time</span>",
    "legend": [
      [
        "T<sub>m</sub>",
        "machining cut time (min)"
      ],
      [
        "L<sub>c</sub>",
        "total length of cut (including approach & overtravel)"
      ],
      [
        "C<sub>r</sub>",
        "linear feed / cutting rate (mm/min or in./min)"
      ]
    ]
  },
  {
    "id": "md-msp-cr-mill",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Milling Linear Feed (Cutting) Rate",
    "latex": "C_r = n_t \\times N \\times f_t",
    "fallbackHtml": "<span class=\"math-var\">Milling Linear Feed (Cutting) Rate</span>",
    "legend": [
      [
        "C<sub>r</sub>",
        "table feed rate (mm/min or ipm)"
      ],
      [
        "n<sub>t</sub>",
        "number of cutter teeth"
      ],
      [
        "N",
        "spindle rotational speed (rpm)"
      ],
      [
        "f<sub>t</sub>",
        "chip load / feed per tooth (f_r in sheet)"
      ]
    ]
  },
  {
    "id": "md-msp-cr-saw",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Hacksaw / Shaper Cutting Rate",
    "latex": "C_r = N \\times \\frac{\\text{Stroke}}{\\text{Rev}} \\times \\frac{\\text{Feed}}{\\text{Stroke}}",
    "fallbackHtml": "<span class=\"math-var\">Hacksaw / Shaper Cutting Rate</span>",
    "legend": [
      [
        "C<sub>r</sub>",
        "linear cutting advance rate"
      ],
      [
        "N",
        "crank speed (rpm)"
      ],
      [
        "Stroke/Rev",
        "active cutting strokes per rev (1 for power hacksaw)"
      ],
      [
        "Feed/Stroke",
        "downfeed or crossfeed per cutting stroke"
      ]
    ]
  },
  {
    "id": "md-msp-v-emp",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Empirical Cutting Speed (Tool Life & Feed)",
    "latex": "v = \\frac{257}{T^{0.19} f^{0.36} d^{0.8}}",
    "fallbackHtml": "<span class=\"math-var\">Empirical Cutting Speed (Tool Life & Feed)</span>",
    "legend": [
      [
        "v",
        "cutting speed"
      ],
      [
        "T",
        "tool life (min)"
      ],
      [
        "f",
        "feed rate"
      ],
      [
        "d",
        "depth of cut"
      ]
    ]
  },
  {
    "id": "md-msp-mi",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Machinability Index (M.I.)",
    "latex": "M.I. = \\frac{v_t}{v_s}",
    "fallbackHtml": "<span class=\"math-var\">Machinability Index (M.I.)</span>",
    "legend": [
      [
        "M.I.",
        "machinability index (often ×100%)"
      ],
      [
        "v<sub>t</sub>",
        "cutting speed of test metal (for fixed tool life, e.g. 60 min)"
      ],
      [
        "v<sub>s</sub>",
        "cutting speed of standard free-cutting steel (AISI B1112 = 100%)"
      ]
    ]
  },
  {
    "id": "md-msp-taylor",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Taylor's Tool Life Equation",
    "latex": "v T^n = C",
    "fallbackHtml": "<span class=\"math-var\">Taylor's Tool Life Equation</span>",
    "legend": [
      [
        "v",
        "cutting speed (m/min or fpm)"
      ],
      [
        "T",
        "tool life between regrinds (min)"
      ],
      [
        "n",
        "Taylor exponent (steel: HSS 0.1–0.16, carbide 0.18–0.2; CI: HSS 0.08–0.1, carbide 0.2–0.28)"
      ],
      [
        "C",
        "cutting speed for 1-minute tool life"
      ]
    ]
  },
  {
    "id": "md-msp-turn-f",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Resultant Turning Tool Force",
    "latex": "F = \\sqrt{F_r^2 + F_c^2 + F_f^2}",
    "fallbackHtml": "<span class=\"math-var\">Resultant Turning Tool Force</span>",
    "legend": [
      [
        "F",
        "total 3D resultant force on lathe tool"
      ],
      [
        "F<sub>r</sub>",
        "radial (thrust) force"
      ],
      [
        "F<sub>c</sub>",
        "main tangential cutting force"
      ],
      [
        "F<sub>f</sub>",
        "axial feed force"
      ]
    ]
  },
  {
    "id": "md-msp-turn-p",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Turning Cutting Power (SI)",
    "latex": "P = \\frac{F_c v}{60}",
    "fallbackHtml": "<span class=\"math-var\">Turning Cutting Power (SI)</span>",
    "legend": [
      [
        "P",
        "cutting power (W when Fc in N, or kW when Fc in kN)"
      ],
      [
        "F<sub>c</sub>",
        "tangential cutting force"
      ],
      [
        "v",
        "cutting speed (m/min)"
      ]
    ]
  },
  {
    "id": "md-msp-turn-v",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Turning Mean Cutting Speed (SI)",
    "latex": "v = \\frac{\\pi (D - d) N}{1000}",
    "fallbackHtml": "<span class=\"math-var\">Turning Mean Cutting Speed (SI)</span>",
    "legend": [
      [
        "v",
        "mean cutting speed (m/min)"
      ],
      [
        "D",
        "initial workpiece diameter (mm)"
      ],
      [
        "d",
        "radial depth of cut (mm; average dia. = D − d)"
      ],
      [
        "N",
        "spindle speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-msp-turn-q",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Turning Metal Removal Rate (MRR)",
    "latex": "\\text{MRR} = \\pi (D - d)\\, d\\, f\\, N",
    "fallbackHtml": "<span class=\"math-var\">Turning Metal Removal Rate (MRR)</span>",
    "legend": [
      [
        "MRR",
        "metal removal rate (mm³/min)"
      ],
      [
        "D",
        "workpiece diameter (mm)"
      ],
      [
        "d",
        "depth of cut (mm)"
      ],
      [
        "f",
        "feed per revolution (mm/rev)"
      ],
      [
        "N",
        "spindle speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-msp-turn-ps",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Specific Cutting Power Consumption",
    "latex": "P_s = \\frac{P}{\\text{MRR}}",
    "fallbackHtml": "<span class=\"math-var\">Specific Cutting Power Consumption</span>",
    "legend": [
      [
        "P<sub>s</sub>",
        "specific cutting energy (W·min/mm³ or J/mm³)"
      ],
      [
        "P",
        "cutting power"
      ],
      [
        "MRR",
        "metal removal rate"
      ]
    ]
  },
  {
    "id": "md-msp-chip-r",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Orthogonal Chip Thickness Ratio",
    "latex": "r = \\frac{t_o}{t_c} = \\frac{\\sin\\phi}{\\cos(\\phi - \\alpha)}",
    "fallbackHtml": "<span class=\"math-var\">Orthogonal Chip Thickness Ratio</span>",
    "legend": [
      [
        "r",
        "chip thickness (cutting) ratio (always r < 1)"
      ],
      [
        "t<sub>o</sub>, t<sub>c</sub>",
        "uncut and deformed (cut) chip thickness"
      ],
      [
        "φ",
        "shear plane angle"
      ],
      [
        "α",
        "tool rake angle"
      ]
    ]
  },
  {
    "id": "md-msp-shear-ang",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Orthogonal Shear Plane Angle",
    "latex": "\\tan\\phi = \\frac{r\\cos\\alpha}{1 - r\\sin\\alpha}",
    "fallbackHtml": "<span class=\"math-var\">Orthogonal Shear Plane Angle</span>",
    "legend": [
      [
        "φ",
        "shear plane angle"
      ],
      [
        "r",
        "chip thickness ratio (to / tc)"
      ],
      [
        "α",
        "true rake angle"
      ]
    ]
  },
  {
    "id": "md-msp-vc",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Orthogonal Chip Velocity",
    "latex": "v_c = \\frac{v\\sin\\phi}{\\cos(\\phi - \\alpha)} = r v",
    "fallbackHtml": "<span class=\"math-var\">Orthogonal Chip Velocity</span>",
    "legend": [
      [
        "v<sub>c</sub>",
        "chip sliding velocity up the tool rake face"
      ],
      [
        "v",
        "cutting velocity"
      ],
      [
        "φ, α",
        "shear angle and rake angle"
      ],
      [
        "r",
        "chip ratio (to / tc)"
      ]
    ]
  },
  {
    "id": "md-msp-vs",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Orthogonal Shear Velocity",
    "latex": "v_s = \\frac{v\\cos\\alpha}{\\cos(\\phi - \\alpha)}",
    "fallbackHtml": "<span class=\"math-var\">Orthogonal Shear Velocity</span>",
    "legend": [
      [
        "v<sub>s</sub>",
        "shear velocity along the shear plane"
      ],
      [
        "v",
        "cutting speed"
      ],
      [
        "α",
        "tool rake angle"
      ],
      [
        "φ",
        "shear plane angle"
      ]
    ]
  },
  {
    "id": "md-msp-fs",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Shear Force on Shear Plane (Merchant)",
    "latex": "F_s = F_c \\cos\\phi - F_T \\sin\\phi",
    "fallbackHtml": "<span class=\"math-var\">Shear Force on Shear Plane (Merchant)</span>",
    "legend": [
      [
        "F<sub>s</sub>",
        "shear force along shear plane"
      ],
      [
        "F<sub>c</sub>",
        "horizontal cutting force"
      ],
      [
        "F<sub>T</sub>",
        "vertical thrust (feed) force"
      ],
      [
        "φ",
        "shear angle"
      ]
    ]
  },
  {
    "id": "md-msp-fn",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Normal Force on Shear Plane (Merchant)",
    "latex": "F_n = F_c \\sin\\phi + F_T \\cos\\phi",
    "fallbackHtml": "<span class=\"math-var\">Normal Force on Shear Plane (Merchant)</span>",
    "legend": [
      [
        "F<sub>n</sub>",
        "compressive normal force on shear plane"
      ],
      [
        "F<sub>c</sub>, F<sub>T</sub>",
        "cutting and thrust forces"
      ],
      [
        "φ",
        "shear angle"
      ]
    ]
  },
  {
    "id": "md-msp-fc-inv",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cutting Force from Shear Plane Forces",
    "latex": "F_c = F_s \\cos\\phi + F_n \\sin\\phi",
    "fallbackHtml": "<span class=\"math-var\">Cutting Force from Shear Plane Forces</span>",
    "legend": [
      [
        "F<sub>c</sub>",
        "main cutting force"
      ],
      [
        "F<sub>s</sub>, F<sub>n</sub>",
        "shear and normal forces on shear plane"
      ],
      [
        "φ",
        "shear angle"
      ]
    ]
  },
  {
    "id": "md-msp-ft-inv",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Thrust Force from Shear Plane Forces",
    "latex": "F_T = F_n \\cos\\phi - F_s \\sin\\phi",
    "fallbackHtml": "<span class=\"math-var\">Thrust Force from Shear Plane Forces</span>",
    "legend": [
      [
        "F<sub>T</sub>",
        "thrust (feed) force"
      ],
      [
        "F<sub>n</sub>, F<sub>s</sub>",
        "normal and shear forces on shear plane"
      ],
      [
        "φ",
        "shear angle"
      ]
    ]
  },
  {
    "id": "md-msp-ortho-pq",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Orthogonal Cutting Power & MRR",
    "latex": "P = F_c v,\\quad \\text{MRR} = b t_o v",
    "fallbackHtml": "<span class=\"math-var\">Orthogonal Cutting Power & MRR</span>",
    "legend": [
      [
        "P",
        "total cutting power"
      ],
      [
        "F<sub>c</sub>",
        "cutting force"
      ],
      [
        "v",
        "cutting velocity"
      ],
      [
        "MRR",
        "material removal rate"
      ],
      [
        "b, t<sub>o</sub>",
        "chip width and uncut chip thickness"
      ]
    ]
  },
  {
    "id": "md-msp-save",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Average Shear Stress on Shear Plane",
    "latex": "\\tau = \\frac{F_s}{A_s},\\quad A_s = \\frac{b t_o}{\\sin\\phi}",
    "fallbackHtml": "<span class=\"math-var\">Average Shear Stress on Shear Plane</span>",
    "legend": [
      [
        "τ",
        "average flow shear stress on shear plane"
      ],
      [
        "F<sub>s</sub>",
        "shear force"
      ],
      [
        "A<sub>s</sub>",
        "shear plane area"
      ],
      [
        "b, t<sub>o</sub>, φ",
        "chip width, uncut thickness, shear angle"
      ]
    ]
  },
  {
    "id": "md-msp-sn",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Normal Stress on Shear Plane",
    "latex": "\\sigma_n = \\frac{F_n}{A_s}",
    "fallbackHtml": "<span class=\"math-var\">Normal Stress on Shear Plane</span>",
    "legend": [
      [
        "σ<sub>n</sub>",
        "average compressive normal stress on shear plane"
      ],
      [
        "F<sub>n</sub>",
        "normal force on shear plane"
      ],
      [
        "A<sub>s</sub>",
        "shear plane area (b to / sin φ)"
      ]
    ]
  },
  {
    "id": "md-msp-fric",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Tool Rake-Face Friction Coefficient",
    "latex": "f = \\frac{F_c \\sin\\alpha + F_T \\cos\\alpha}{F_c \\cos\\alpha - F_T \\sin\\alpha} = \\tan\\beta",
    "fallbackHtml": "<span class=\"math-var\">Tool Rake-Face Friction Coefficient</span>",
    "legend": [
      [
        "f",
        "coefficient of friction on tool rake face (μ = tan β)"
      ],
      [
        "F<sub>c</sub>, F<sub>T</sub>",
        "cutting and thrust forces"
      ],
      [
        "α",
        "tool rake angle"
      ],
      [
        "β",
        "friction angle"
      ]
    ]
  },
  {
    "id": "md-msp-strain",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Chip Shear Strain",
    "latex": "\\gamma = \\tan(\\phi - \\alpha) + \\frac{1}{\\tan\\phi}",
    "fallbackHtml": "<span class=\"math-var\">Chip Shear Strain</span>",
    "legend": [
      [
        "γ",
        "engineering shear strain in chip"
      ],
      [
        "φ",
        "shear angle"
      ],
      [
        "α",
        "tool rake angle"
      ]
    ]
  },
  {
    "id": "md-msp-merchant",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Merchant's Minimum-Power Condition",
    "latex": "2\\phi + \\beta - \\alpha = \\frac{\\pi}{2}\\quad\\left(\\text{or }\\tan^{-1}\\frac{1}{k}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Merchant's Minimum-Power Condition</span>",
    "legend": [
      [
        "φ",
        "optimal shear angle"
      ],
      [
        "β",
        "tool-chip friction angle (tan β = f)"
      ],
      [
        "α",
        "tool rake angle"
      ],
      [
        "k",
        "machining constant (modified Merchant / Lee-Shaffer)"
      ]
    ]
  },
  {
    "id": "md-msp-mill-mrr",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Slab Milling Material Removal Rate",
    "latex": "\\text{MRR} = f_r A_r,\\quad A_r = d_c b",
    "fallbackHtml": "<span class=\"math-var\">Slab Milling Material Removal Rate</span>",
    "legend": [
      [
        "MRR",
        "material removal rate (in³/min or mm³/min)"
      ],
      [
        "f<sub>r</sub>",
        "table linear feed rate (Cr = nt N ft)"
      ],
      [
        "A<sub>r</sub>",
        "cut cross-sectional area (dc · b)"
      ],
      [
        "d<sub>c</sub>, b",
        "depth of cut and cut width"
      ]
    ]
  },
  {
    "id": "md-msp-mill-p",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Milling Power from Specific Energy",
    "latex": "P = P_s \\cdot \\text{MRR}",
    "fallbackHtml": "<span class=\"math-var\">Milling Power from Specific Energy</span>",
    "legend": [
      [
        "P",
        "spindle cutting power (hp)"
      ],
      [
        "P<sub>s</sub>",
        "specific cutting energy (hp·min/in³)"
      ],
      [
        "MRR",
        "material removal rate (in³/min)"
      ]
    ]
  },
  {
    "id": "md-msp-taper",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Taper per Foot (TPF)",
    "latex": "\\text{TPF} = \\frac{D - d}{L} \\times 12",
    "fallbackHtml": "<span class=\"math-var\">Taper per Foot (TPF)</span>",
    "legend": [
      [
        "TPF",
        "taper per foot (in./ft)"
      ],
      [
        "D, d",
        "large and small end diameters (in.)"
      ],
      [
        "L",
        "tapered section length (in.)"
      ]
    ]
  },
  {
    "id": "md-msp-extrude",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Direct Extrusion Force",
    "latex": "F = A_o k \\ln\\left(\\frac{A_o}{A_f}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Direct Extrusion Force</span>",
    "legend": [
      [
        "F",
        "ideal direct extrusion ram force"
      ],
      [
        "A<sub>o</sub>",
        "initial billet cross-sectional area"
      ],
      [
        "A<sub>f</sub>",
        "final extruded cross-sectional area"
      ],
      [
        "k",
        "material extrusion constant (strength/deformation resistance)"
      ]
    ]
  },
  {
    "id": "md-msp-drill-vf",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Twist Drill Speed & Feed Rate",
    "latex": "V = \\pi D_p N,\\quad f_r = f N",
    "fallbackHtml": "<span class=\"math-var\">Twist Drill Speed & Feed Rate</span>",
    "legend": [
      [
        "V",
        "peripheral drill cutting speed (divide by 12 for fpm, 1000 for m/min)"
      ],
      [
        "D<sub>p</sub>",
        "twist drill diameter"
      ],
      [
        "N",
        "spindle speed (rpm)"
      ],
      [
        "f<sub>r</sub>, f",
        "linear penetration rate and feed per rev"
      ]
    ]
  },
  {
    "id": "md-msp-drill-mrr",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Twist Drill Material Removal Rate",
    "latex": "\\text{MRR} = \\frac{\\pi D_p^2 f_r}{4}",
    "fallbackHtml": "<span class=\"math-var\">Twist Drill Material Removal Rate</span>",
    "legend": [
      [
        "MRR",
        "volumetric drilling removal rate"
      ],
      [
        "D<sub>p</sub>",
        "drill diameter"
      ],
      [
        "f<sub>r</sub>",
        "linear feed rate (f · N)"
      ]
    ]
  },
  {
    "id": "md-msp-drill-t1",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Drilling Time (Blind Hole / Basic)",
    "latex": "T_m = \\frac{t}{f N}",
    "fallbackHtml": "<span class=\"math-var\">Drilling Time (Blind Hole / Basic)</span>",
    "legend": [
      [
        "T<sub>m</sub>",
        "drilling time (min)"
      ],
      [
        "t",
        "drilled depth / plate thickness"
      ],
      [
        "f",
        "feed per revolution"
      ],
      [
        "N",
        "spindle speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-msp-drill-t2",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Drilling Time (Through Hole, 118° Point)",
    "latex": "T_m = \\frac{t + 0.3\\,d}{f N}",
    "fallbackHtml": "<span class=\"math-var\">Drilling Time (Through Hole, 118° Point)</span>",
    "legend": [
      [
        "T<sub>m</sub>",
        "through-hole drilling time (min)"
      ],
      [
        "t",
        "plate thickness"
      ],
      [
        "0.3 d",
        "118° drill point breakthrough allowance A"
      ],
      [
        "f, N",
        "feed per rev and spindle speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-msp-drill-pt",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Drill Point Allowance (118° Standard Tip)",
    "latex": "A = \\frac{D}{2\\tan 59^\\circ} \\approx 0.3\\,D",
    "fallbackHtml": "<span class=\"math-var\">Drill Point Allowance (118° Standard Tip)</span>",
    "legend": [
      [
        "A",
        "conical drill tip height (approach / breakthrough allowance)"
      ],
      [
        "D",
        "drill diameter"
      ]
    ]
  },
  {
    "id": "md-msp-grnd-lc",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Grinding Wheel Contact Length",
    "latex": "l_c = \\sqrt{D_e h},\\quad D_e = \\frac{D_w D_p}{D_w \\pm D_p}",
    "fallbackHtml": "<span class=\"math-var\">Grinding Wheel Contact Length</span>",
    "legend": [
      [
        "l<sub>c</sub>",
        "arc contact length between wheel and work"
      ],
      [
        "D<sub>e</sub>",
        "equivalent diameter (+ external, − internal; Dw for surface grinding)"
      ],
      [
        "D<sub>w</sub>, D<sub>p</sub>",
        "grinding wheel and workpiece diameters"
      ],
      [
        "h",
        "radial depth of cut (downfeed)"
      ]
    ]
  },
  {
    "id": "md-msp-grnd-tgen",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "General Feed-Per-Rev Machining Time",
    "latex": "T_m = \\frac{L_c}{f N}",
    "fallbackHtml": "<span class=\"math-var\">General Feed-Per-Rev Machining Time</span>",
    "legend": [
      [
        "T<sub>m</sub>",
        "machining time (min)"
      ],
      [
        "L<sub>c</sub>",
        "total cut travel length"
      ],
      [
        "f",
        "feed per revolution"
      ],
      [
        "N",
        "rotational speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-msp-grnd-surf",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Surface Grinding Machining Time",
    "latex": "T_m = \\frac{b L n}{f v_t}",
    "fallbackHtml": "<span class=\"math-var\">Surface Grinding Machining Time</span>",
    "legend": [
      [
        "T<sub>m</sub>",
        "surface grinding time (min)"
      ],
      [
        "b, L",
        "workpiece width and table stroke length"
      ],
      [
        "n",
        "number of passes (typically 2 rough, 4 finish)"
      ],
      [
        "f",
        "crossfeed per table pass"
      ],
      [
        "v<sub>t</sub>",
        "table traverse velocity"
      ]
    ]
  },
  {
    "id": "md-msp-grnd-cyl",
    "subject": "machine-design",
    "topics": [
      "md-machine-shop"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cylindrical Grinding Machining Time",
    "latex": "T_m = \\frac{L_c}{(w / x) N},\\quad L_c = L_w - w + L_a",
    "fallbackHtml": "<span class=\"math-var\">Cylindrical Grinding Machining Time</span>",
    "legend": [
      [
        "T<sub>m</sub>",
        "cylindrical traverse grinding time (min)"
      ],
      [
        "L<sub>c</sub>",
        "effective traverse length (Lw − w + La)"
      ],
      [
        "w / x",
        "longitudinal feed per rev (fraction of wheel width w)"
      ],
      [
        "N",
        "workpiece rotational speed (rpm)"
      ]
    ]
  }
],
    notes: {
  "md-wr-tension": {
    "intuition": "Combines static load share, self-weight of the suspended rope, and dynamic acceleration inertia.",
    "trap": "Note W_L is divided by n ropes, while W_R is the weight of ONE rope (not divided by n)."
  },
  "md-wr-wt": {
    "intuition": "Average weight approximation (Faires exact per-ft weights: 6×7 = 1.52 Dr², 6×19 = 1.60 Dr², 6×37 = 1.55 Dr²).",
    "trap": "Mixed English units: D_r in INCHES and L in FEET → W_R in POUNDS."
  },
  "md-wr-wtotal": {
    "intuition": "Static tension at the head sheave for a single rope (n = 1, a = 0).",
    "trap": "Deep mine hoists can have W_R exceed W_L — never neglect rope self-weight."
  },
  "md-wr-fb": {
    "intuition": "Converts bending stress around a sheave into an equivalent axial tension load Fb to subtract from Fu.",
    "trap": "Keep sheave diameter Ds ≥ min Ds (42 Dr for 6×7, 30 Dr for 6×19, 18 Dr for 6×37) to limit bending fatigue."
  },
  "md-wr-sb": {
    "intuition": "Derived from beam curvature σ = E c / R = E (Dw/2) / (Ds/2) = E Dw / Ds.",
    "trap": "Smaller individual wires (6×37: Dw ≈ 0.048 Dr) bend around smaller sheaves with much lower stress than 6×7 (0.111 Dr)."
  },
  "md-wr-pb": {
    "intuition": "Projected groove contact pressure governing fatigue wear of both wire rope and sheave liner.",
    "trap": "Identical in form to band-brake lining pressure (2 F / D b)."
  },
  "md-wr-fs-stat": {
    "intuition": "Net remaining rope strength (Fu − Fb) divided by operating dynamic tension Ft.",
    "trap": "Do NOT add Fb to the denominator — standard Faires static FS subtracts Fb from Fu in the numerator."
  },
  "md-wr-fs-fat": {
    "intuition": "Evaluates fatigue life against wire contact crushing; indefinite life requires Pb / Su < 0.001.",
    "trap": "S_u is the wire steel ultimate strength (psi), NOT breaking load Fu (lb)."
  },
  "md-wr-fu-619": {
    "intuition": "Standard plow-steel breaking load for 6×7 haulage and 6×19 general hoisting wire ropes.",
    "trap": "Enter D_r in INCHES → F_u outputs in POUNDS."
  },
  "md-wr-fu-637": {
    "intuition": "Extra-flexible 6×37 plow-steel rope breaking load (slightly lower than 6×19 due to finer wires).",
    "trap": "Enter D_r in INCHES → F_u outputs in POUNDS."
  },
  "md-wr-el-us1": {
    "intuition": "PSME Code / ASME A17.1 minimum passenger elevator load for compact cabs up to 50 ft².",
    "trap": "Check platform area A first — above 50 ft² switch to the larger-cab equation!"
  },
  "md-wr-el-us2": {
    "intuition": "PSME Code / ASME A17.1 passenger capacity curve for large cabs exceeding 50 ft².",
    "trap": "Valid only for A > 50 ft² (verify continuity at A = 50: both give ≈ 5000 lb)."
  },
  "md-wr-el-si1": {
    "intuition": "Metric PSME Code rated passenger load for smaller elevator cars (4.65 m² ≈ 50 ft²).",
    "trap": "Outputs mass capacity W in KILOGRAMS directly."
  },
  "md-wr-el-si2": {
    "intuition": "Metric PSME Code rated load for large passenger elevators above 4.65 m².",
    "trap": "Verify A > 4.65 m² before using this branch."
  },
  "md-wr-el-occ": {
    "intuition": "PSME building traffic/occupancy guideline (100 ft² ≈ 9.3 m² per person).",
    "trap": "Distinct from cab passenger load capacity (W / 150 lb)."
  },
  "md-wr-el-cap": {
    "intuition": "Standard design passenger weight of 150 lb (68 kg) per person.",
    "trap": "Round DOWN to whole passengers for rated cab signage."
  },
  "md-scr-as-gen": {
    "intuition": "Threaded bolts fracture at an effective diameter midway between pitch diameter Dm and root diameter d.",
    "trap": "Larger than root area Ar = πd²/4 because helical threads reinforce the core."
  },
  "md-scr-as-us": {
    "intuition": "Standard Unified (UNC/UNF) stress-area formula.",
    "trap": "Note 0.9743 is for Unified inch threads; metric ISO threads use 0.9382."
  },
  "md-scr-as-si": {
    "intuition": "Standard ISO metric bolt stress area (e.g., M12 × 1.75 → D = 12, p = 1.75 → As = 84.3 mm²).",
    "trap": "In metric notation \"M12 × 1.75\", the second number IS pitch p directly (not TPI)!"
  },
  "md-scr-as-h": {
    "intuition": "Directly equivalent to De = (Dm + d)/2 = [(D − h) + (D − 2h)]/2 = D − 1.5 h.",
    "trap": "Works for any thread profile once radial depth h is known."
  },
  "md-scr-ss-tors": {
    "intuition": "Twisting shear induced in the threaded shank when torquing a nut or power screw.",
    "trap": "Uses root diameter d (NOT major diameter D)."
  },
  "md-scr-ss-strip": {
    "intuition": "Checks whether axial load strips the threads off the bolt or nut cylinder.",
    "trap": "For internal nut stripping use major D; for external bolt stripping use minor d (mean Dm is the standard average approximation)."
  },
  "md-scr-st": {
    "intuition": "Fundamental axial stress check for tension bolts.",
    "trap": "Modern practice uses stress area As; conservative older codes use root area Ar."
  },
  "md-scr-sc": {
    "intuition": "Divides axial load across the annular bearing projection of nt engaged nut threads.",
    "trap": "Determines minimum nut height H = nt · p to prevent thread galling/wear in power screws."
  },
  "md-scr-sb": {
    "intuition": "Uneven seating surfaces bend the bolt shank; longer grip length L dramatically lowers bending stress.",
    "trap": "Match units of x and L (both in. or both mm) so σb takes the units of E."
  },
  "md-scr-impact": {
    "intuition": "Longer elastic stretch length L (or waisted/drilled shanks) absorbs shock energy and reduces peak stress!",
    "trap": "At h = 0 (suddenly applied load), the radical becomes √1 = 1 → σt = 2 P/A."
  },
  "md-scr-faires-sd": {
    "intuition": "Faires empirical bolt sizing formula accounting for higher accidental wrench over-tightening on small bolts.",
    "trap": "Strictly English units: Sy in psi and As in in²."
  },
  "md-scr-faires-ft": {
    "intuition": "Multiplies Faires design stress Sd by stress area As (As^0.5 × As = As^1.5).",
    "trap": "English units only (psi, in² → lb)."
  },
  "md-scr-vallance": {
    "intuition": "Vallance empirical formula penalizing small-diameter bolts that are easily snapped during tightening.",
    "trap": "Strictly English units (Ar in in²); notice exponent is 0.418 for stress and 1.418 for force."
  },
  "md-scr-packed": {
    "intuition": "Empirical allowance for gasketed/packed fluid-tight joints where heavy initial wrench preload is required.",
    "trap": "Valid only for D > 0.5 in. in English units (smaller bolts yield negative/tiny reserve)."
  },
  "md-scr-fi": {
    "intuition": "Classic rule-of-thumb estimating the preload a mechanic applies with a standard wrench.",
    "trap": "Strictly English units: D in inches → Fi in pounds."
  },
  "md-scr-elong": {
    "intuition": "Relates fractional nut rotation directly to axial travel.",
    "trap": "For multi-start threads, lead L = starts × pitch p."
  },
  "md-scr-tap": {
    "intuition": "Ensures the bolt shank yields in tension before softer tapped base-metal threads strip out.",
    "trap": "Softer materials (cast iron, aluminum) require deeper engagement (1.5D–2D) than steel (1D–1.2D)."
  },
  "md-scr-ti-c": {
    "intuition": "Fast industry standard linking wrench torque directly to clamping force Fi.",
    "trap": "Lubricating threads drops C from 0.20 to 0.15 — applying dry torque to a greased bolt overloads it by ~33%!"
  },
  "md-scr-ti-fa": {
    "intuition": "Direct as-received (C = 0.20) wrench torque estimate from axial load Fa.",
    "trap": "Match units of D (in. → in-lb; m → N·m)."
  },
  "md-scr-set-t": {
    "intuition": "Empirical holding capacity of a single cup-point set screw clamping a hub onto a shaft.",
    "trap": "Strictly English units (in. → in-lb); do not use set screws alone for heavy/shock drives."
  },
  "md-scr-set-hp": {
    "intuition": "Derived directly from HP = T·N / 63025 with T = 1250 Ds d^2.3 (63025 / 1250 ≈ 50.4).",
    "trap": "Strictly English units: D, d in inches and N in rpm."
  },
  "md-scr-lead-ang": {
    "intuition": "Slope of the unwrapped thread incline: rise L over one mean circumference πDm.",
    "trap": "Self-locking occurs when lead angle λ < friction angle φ (tan λ < f / cos θ)."
  },
  "md-scr-helix-len": {
    "intuition": "Hypotenuse of the unwrapped thread right triangle (base πDm, height L).",
    "trap": "For small lead angles, Lt ≈ πDm."
  },
  "md-scr-tr": {
    "intuition": "General inclined-plane wedge equation for any thread profile (for square threads cos 0° = 1).",
    "trap": "θ is HALF the included thread angle (29° Acme → θ = 14.5°; 60° V-thread → θ = 30°)!"
  },
  "md-scr-tl": {
    "intuition": "When f > cos θ tan λ, TL > 0 so the screw is SELF-LOCKING (requires active effort to lower); if negative, the load overhauls (backs down on its own).",
    "trap": "Also written with (cos θ tan λ − f) in the numerator — magnitude is identical, sign simply indicates overhauling vs. self-locking."
  },
  "md-scr-tc": {
    "intuition": "Friction torque on the thrust collar supporting axial load W (uniform-wear mean radius Dc/2 = (Do + Di)/4).",
    "trap": "Use PLUS (Do + Di)/4 for mean collar radius (using thrust ball bearings cuts fc dramatically to ~0.005)."
  },
  "md-scr-tt": {
    "intuition": "Sum of thread friction torque plus thrust-collar friction torque (for lowering: T_t,L = T_L + T_c).",
    "trap": "Never forget collar torque Tc when collar dimensions and fc are provided."
  },
  "md-scr-eff-gen": {
    "intuition": "Useful lift work per revolution (W·L) divided by total input work per revolution (2π Tt).",
    "trap": "A self-locking power screw ALWAYS has efficiency e < 50%!"
  },
  "md-scr-eff-lever": {
    "intuition": "Output power (Wv) divided by input handle power (2π F R N).",
    "trap": "Notice F·R = Tt, so WL / (2πFR) = WL / (2πTt)."
  },
  "md-scr-power": {
    "intuition": "Connects rotational drive motor power to linear lifting speed v = N·L.",
    "trap": "Convert RPM to rev/s (÷ 60) so Pin = 2π Tt N is in Watts (or ft-lb/s)."
  },
  "md-scr-dia-rel": {
    "intuition": "Universal cylindrical thread diameter relations across all thread forms.",
    "trap": "Subtract 2h from major D to get root d, and 1h to get pitch diameter Dm."
  },
  "md-scr-sq-prop": {
    "intuition": "Highest efficiency power thread (θ = 0°), though harder to machine and cannot use split compensating nuts.",
    "trap": "Root diameter for a standard square thread is d = D − p."
  },
  "md-scr-acme-prop": {
    "intuition": "Stronger root than square threads and allows split-nut backlash take-up on lathe leadscrews.",
    "trap": "Half-angle θ = 14.5° for Acme (29°/2) and 15° for metric trapezoidal (30°/2)."
  },
  "md-scr-v-prop": {
    "intuition": "Buttress (7° load face) handles heavy one-way axial thrust; UNC/ISO flatten crests and roots of a sharp 60° V.",
    "trap": "0.866 = √3/2 is the full sharp 60° triangle height; practical UNC/metric threads truncate crest & root."
  },
  "md-riv-tear-p": {
    "intuition": "Plate tears across the net ligament (p − d) between adjacent rivet holes.",
    "trap": "Always subtract rivet HOLE diameter d (not pitch) from pitch p."
  },
  "md-riv-tear-w": {
    "intuition": "Use when total plate width w is given instead of repeating pitch p.",
    "trap": "n is the number of rivet holes across ONE critical cross-section row (outer row in lozenge/diamond joints has n = 1)."
  },
  "md-riv-shear-1": {
    "intuition": "Resistance of n rivets shearing off across one single lap plane.",
    "trap": "Multiply As by 2 if the joint is a double-strap butt joint (double shear)!"
  },
  "md-riv-shear-ns": {
    "intuition": "Handles single-shear lap/single-strap joints (ns = 1) and double-strap butt joints (ns = 2) cleanly.",
    "trap": "In unequal-width double-strap joints, outer rivets may be in single shear while inner rivets are in double shear!"
  },
  "md-riv-crush": {
    "intuition": "Compressive bearing resistance of n rivet shanks pressing against the main plate thickness t.",
    "trap": "Use the THINNER plate thickness if two main plates of unequal thickness are joined."
  },
  "md-riv-solid": {
    "intuition": "Reference 100%-strength baseline denominator for computing riveted joint efficiency e.",
    "trap": "If full width w is used instead of pitch p, F = w · t · σt."
  },
  "md-riv-eff": {
    "intuition": "Compute all three resistances per pitch length — the SMALLEST mode fails first and governs joint strength.",
    "trap": "Never average Ft, Fs, and Fc — strictly take the MINIMUM."
  },
  "md-riv-eff-geom": {
    "intuition": "Ratio Ft / F = [t(p−d)St] / [p t St] = (p − d)/p; used when allowable stresses are not given.",
    "trap": "Represents the upper geometric ceiling of a single-row joint."
  },
  "md-riv-unwin-mm": {
    "intuition": "Empirical starting rivet diameter when only plate thickness t is given in millimeters.",
    "trap": "Strictly for MILLIMETERS and plates thicker than 8 mm (about 5/16 in.)."
  },
  "md-riv-unwin-in": {
    "intuition": "English-unit equivalent of Unwin’s formula (6 / √25.4 ≈ 1.19 ≈ 1.2).",
    "trap": "Strictly INCHES — do not plug mm into 1.2√t."
  },
  "md-riv-len-snap": {
    "intuition": "Extra shank allowance (1.2d to 1.5d for long grips) forms the closing snap/button head during riveting.",
    "trap": "t here is the TOTAL grip (sum of all clamped plate thicknesses), not a single plate."
  },
  "md-riv-len-csk": {
    "intuition": "Flush countersunk heads require less forming volume (0.5d to 0.8d, typically 0.7d) than protruding button heads.",
    "trap": "Always smaller extra allowance than snap/button heads (0.7d vs. 1.2d–1.5d)."
  },
  "md-wld-throat": {
    "intuition": "Minimum fracture plane of an equal-leg 45° fillet weld sits at 45° with thickness b/√2 ≈ 0.707 b.",
    "trap": "NEVER use leg size b directly as throat thickness t for fillet welds!"
  },
  "md-wld-trans": {
    "intuition": "Weld bead runs perpendicular to the applied load; double transverse fillet carries 2 A σt.",
    "trap": "When reinforcement/crater losses are specified, deduct ~12.5 mm (0.5 in.) or add allowance to weld length L."
  },
  "md-wld-par": {
    "intuition": "Twin longitudinal beads running parallel to the load axis carry pure shear along their 45° throats.",
    "trap": "Verify whether L is the length of EACH bead (use 2×0.707 b L) or TOTAL combined length."
  },
  "md-wld-comb": {
    "intuition": "Sums the capacity of one transverse end fillet plus two longitudinal side fillets.",
    "trap": "AWS/modern codes often design both transverse and parallel fillet throats on the same allowable throat shear stress."
  },
  "md-wld-qload": {
    "intuition": "Fast code shortcut when electrode/leg rating is given directly in lb/in. or N/mm of weld bead.",
    "trap": "For E60xx/E70xx AWS code: q = 0.707 b (0.30 S_ut_electrode)."
  },
  "md-wld-butt-1": {
    "intuition": "Full-penetration butt weld has effective throat equal to the thinner joined plate thickness t (no 0.707 factor!).",
    "trap": "Do NOT multiply butt weld area by 0.707 — 0.707 is strictly for 45° fillet welds."
  },
  "md-wld-butt-2": {
    "intuition": "Used for thick plates (> 12 mm) welded from both sides to minimize distortion and filler metal.",
    "trap": "For full penetration, t1 + t2 equals full plate thickness t."
  },
  "md-wld-unsym-ss": {
    "intuition": "Sizes total weld length Lt first before splitting it proportionally between top (Lx) and bottom (Ly) edges of an angle bar.",
    "trap": "Only valid when Lx and Ly are proportioned so net moment about the centroidal load line is zero."
  },
  "md-wld-unsym-len": {
    "intuition": "Moment balance Lx·x = Ly·y puts MORE weld length on the edge CLOSER to the centroidal axis!",
    "trap": "Notice the swapped numerator: top weld Lx uses BOTTOM distance y (closer edge gets the longer weld)."
  },
  "md-wld-long-tors": {
    "intuition": "Derived from τ = T(L/2) / J with J = 2(t L³/12) = t L³/6 → τ = 3T / (t L²).",
    "trap": "Valid for long parallel twin welds on opposite faces of a flat bar/bracket subjected to in-plane torque."
  },
  "md-wld-long-j": {
    "intuition": "Treats each weld throat as a thin line segment of thickness t and length L (neglecting narrow spacing term when small).",
    "trap": "If two welds are separated by wide distance d, add parallel-axis term 2·(tL)·(d/2)² = t L d²/2."
  },
  "md-wld-circ-tors": {
    "intuition": "Shaft/boss welded around its full circumference to a plate: τ = T(D/2) / (π t D³/4) = 2T / (π t D²).",
    "trap": "Use throat thickness t = 0.707 b (not leg size b) when evaluating weld stress."
  },
  "md-wld-circ-bend": {
    "intuition": "Cantilever pipe/rod welded all around a wall plate under bending moment M.",
    "trap": "Combine with direct vertical shear (V / πtd) or torsion (2T / πtd²) when both act simultaneously."
  },
  "md-wld-ks-fat": {
    "intuition": "Applies geometric notch factor Ks under repeated/cyclic loading (parallel fillet ends are the worst stress raiser at 2.7).",
    "trap": "Applied to fatigue/cyclic loads, not static ductile yield checks."
  },
  "md-msp-time": {
    "intuition": "Universal machining cycle time formula across turning, milling, drilling, shaping, and sawing.",
    "trap": "Keep Lc and Cr in matching length units (both mm or both inches) and multiply by number of passes if > 1."
  },
  "md-msp-cr-mill": {
    "intuition": "Multiplies feed per tooth by number of teeth per revolution and RPM.",
    "trap": "Be sure you know whether the problem gives feed per TOOTH (multiply by nt·N) or feed per REV (multiply by N only)."
  },
  "md-msp-cr-saw": {
    "intuition": "Only ONE active cutting stroke occurs per revolution on a reciprocating power hacksaw or shaper (return stroke is idle).",
    "trap": "Never double-count the idle return stroke as a cutting stroke."
  },
  "md-msp-v-emp": {
    "intuition": "Empirical multivariable cutting speed correlation showing stronger sensitivity to depth d (0.8) than feed f (0.36) or tool life T (0.19).",
    "trap": "Check the handbook unit basis matching the 257 constant."
  },
  "md-msp-mi": {
    "intuition": "Compares ease of machining a metal against standard AISI B1112 free-cutting steel.",
    "trap": "M.I. > 100% means easier to machine than B1112 (e.g., brass, aluminum); < 100% means tougher (e.g., stainless steel)."
  },
  "md-msp-taylor": {
    "intuition": "Compares two speeds via v1 T1^n = v2 T2^n: small increases in cutting speed v cut tool life T dramatically!",
    "trap": "Constant C numerically equals the cutting speed that wears out the tool in T = 1 minute."
  },
  "md-msp-turn-f": {
    "intuition": "Orthogonal resultant of the three lathe tool force components (typically Fc is the largest and determines cutting power).",
    "trap": "Only the main cutting force Fc enters cutting power P = Fc v."
  },
  "md-msp-turn-p": {
    "intuition": "Divides v (m/min) by 60 to convert to m/s so Fc · (v/60) gives Watts (or kW).",
    "trap": "Divide by machine mechanical efficiency η_m to find required motor input power."
  },
  "md-msp-turn-v": {
    "intuition": "Uses average cut diameter Dave = [D + (D − 2d)] / 2 = D − d; dividing mm by 1000 outputs m/min.",
    "trap": "Note d is RADIAL depth of cut (so final diameter is D − 2d, making mean diameter D − d)!"
  },
  "md-msp-turn-q": {
    "intuition": "Exact volume of cylindrical shell removed per minute (≈ 1000 v · d · f in mm³/min).",
    "trap": "Keep D, d, f all in mm to obtain mm³/min (divide by 1000 for cm³/min)."
  },
  "md-msp-turn-ps": {
    "intuition": "Material-dependent energy needed to remove one unit volume of metal.",
    "trap": "Watch time units: W·min/mm³ = 60 J/mm³ (convert MRR to mm³/s to get J/mm³ = N/mm² = MPa directly!)."
  },
  "md-msp-chip-r": {
    "intuition": "Because metal compresses and thickens during shearing (tc > to), chip ratio r is always less than 1.",
    "trap": "Uncut thickness to goes on TOP and thicker cut chip tc goes on the BOTTOM (r = to/tc = Lc/Lo)."
  },
  "md-msp-shear-ang": {
    "intuition": "Direct algebraic inversion of r = sin φ / cos(φ − α) to find φ from measured chip thickness ratio r.",
    "trap": "Larger shear angle φ produces a thinner chip, shorter shear plane, and LOWER cutting force."
  },
  "md-msp-vc": {
    "intuition": "By volume continuity (to v = tc vc), chip speed equals r · v (always slower than cutting speed v).",
    "trap": "Shortcut: once r = to/tc is known, simply multiply vc = r · v!"
  },
  "md-msp-vs": {
    "intuition": "Relative sliding velocity of the chip across the shear plane (forms a closed velocity triangle with v and vc).",
    "trap": "Do not confuse vs (cos α in numerator) with vc (sin φ in numerator)."
  },
  "md-msp-fs": {
    "intuition": "Resolves measured tool dynamometer forces (Fc, FT) along the shear plane.",
    "trap": "Notice the MINUS sign on FT sin φ."
  },
  "md-msp-fn": {
    "intuition": "Resolves measured forces perpendicular to the shear plane.",
    "trap": "Both terms ADD together (+)."
  },
  "md-msp-fc-inv": {
    "intuition": "Inverse rotation reconstructing Fc from shear-plane forces (Merchant circle).",
    "trap": "Verify orthogonality: Fc² + FT² = Fs² + Fn² = R²."
  },
  "md-msp-ft-inv": {
    "intuition": "Inverse rotation giving tool thrust force FT from shear-plane components.",
    "trap": "Notice Fn cos φ comes FIRST minus Fs sin φ."
  },
  "md-msp-ortho-pq": {
    "intuition": "Consistent-unit power and volumetric removal rate for 2D orthogonal cutting.",
    "trap": "Total cutting power splits into shear-plane deformation power (Fs vs) + tool-face friction power (F_fric vc)."
  },
  "md-msp-save": {
    "intuition": "Shear plane length equals to / sin φ, multiplied by width b to get area As.",
    "trap": "Always divide b·to by sin φ (not cos φ) — smaller shear angle makes the shear plane longer."
  },
  "md-msp-sn": {
    "intuition": "Compressive stress across the shear zone.",
    "trap": "Uses the exact same shear plane area As = b to / sin φ."
  },
  "md-msp-fric": {
    "intuition": "Ratio of friction force F_f = Fc sin α + FT cos α along the rake face to normal force N = Fc cos α − FT sin α.",
    "trap": "For zero rake angle (α = 0°), simplifies immediately to f = FT / Fc."
  },
  "md-msp-strain": {
    "intuition": "Equivalently γ = cot φ + tan(φ − α) = cos α / [sin φ cos(φ − α)] (often very large, γ ≈ 2 to 4 in metal cutting).",
    "trap": "High positive rake angle α reduces chip shear strain and cutting forces."
  },
  "md-msp-merchant": {
    "intuition": "Minimizes cutting energy with respect to φ: φ = 45° + α/2 − β/2.",
    "trap": "If working in degrees, replace π/2 with 90°."
  },
  "md-msp-mill-mrr": {
    "intuition": "Rectangular chip cross-section (depth × width) swept at linear table feed velocity fr.",
    "trap": "Here fr is linear table feed rate (in./min or mm/min), NOT feed per tooth."
  },
  "md-msp-mill-p": {
    "intuition": "Unit cutting power times volumetric removal rate.",
    "trap": "Divide P by machine drive efficiency to size the drive motor."
  },
  "md-msp-taper": {
    "intuition": "Standard shop specification for lathe tailstock set-over and taper attachments (tailstock offset = (D − d)/2 = TPF·L_total/24).",
    "trap": "L is the length of the TAPERED section (not necessarily total workpiece length) in inches."
  },
  "md-msp-extrude": {
    "intuition": "Logarithmic true strain ln(Ao / Af) times billet area and extrusion constant k (Ao/Af is the extrusion ratio R).",
    "trap": "Uses natural log ln (not log10) and billet area Ao (not final area Af) outside the log."
  },
  "md-msp-drill-vf": {
    "intuition": "Max cutting velocity occurs at the outer drill margin Dp (drops to zero at the chisel edge center).",
    "trap": "Always check unit conversion factor (÷ 12 for in.→ft; ÷ 1000 for mm→m)."
  },
  "md-msp-drill-mrr": {
    "intuition": "Circular hole cross-sectional area (π Dp² / 4) multiplied by axial feed speed fr.",
    "trap": "Keep Dp and fr in consistent length units."
  },
  "md-msp-drill-t1": {
    "intuition": "Use for blind holes measured to the drill shoulder when no breakthrough point allowance is needed.",
    "trap": "For a THROUGH hole, you must add the conical drill point allowance A ≈ 0.3 D!"
  },
  "md-msp-drill-t2": {
    "intuition": "Drill tip must travel an extra conical height A ≈ 0.3 d past the bottom face for the full hole diameter to break through.",
    "trap": "For any custom lip angle 2θ, replace 0.3d with A = d / (2 tan θ)."
  },
  "md-msp-drill-pt": {
    "intuition": "Standard twist drill included point angle is 118° (half-angle = 59°; 1/(2 tan 59°) = 0.3004 ≈ 0.30).",
    "trap": "Add A to plate thickness t for through-holes: Tm = (t + A) / (f N)."
  },
  "md-msp-grnd-lc": {
    "intuition": "Governs chip thickness and grinding burn risk; internal grinding (−) gives larger De and longer contact than external (+).",
    "trap": "For flat surface grinding (Dp → ∞), equivalent diameter simplifies to De = Dw."
  },
  "md-msp-grnd-tgen": {
    "intuition": "General single-pass cut time for turning, boring, drilling, and cylindrical traversing.",
    "trap": "Multiply by number of passes if total stock requires multiple cuts."
  },
  "md-msp-grnd-surf": {
    "intuition": "Number of crossfeed steps (b/f) × time per stroke (L/vt) × number of vertical passes n.",
    "trap": "Include table overtravel in L and wheel width allowance in b when specified."
  },
  "md-msp-grnd-cyl": {
    "intuition": "Traverse feed per revolution is taken as a fraction w/x of grinding wheel face width w (typically x = 2 to 4).",
    "trap": "Note N here is WORKPIECE rpm (not high-speed grinding wheel rpm!)."
  }
}
  });
})();
