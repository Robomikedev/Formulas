// Machine Design & Allied Subjects — Batch 4 (Pages 13-17: Spur, Helical, Bevel, Worm Gears & Gear Trains)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'machine-design',
    topics: [
  {
    "id": "md-spur-gears",
    "name": "Spur Gears",
    "group": "Gears & Gear Trains"
  },
  {
    "id": "md-helical-gears",
    "name": "Helical Gears",
    "group": "Gears & Gear Trains"
  },
  {
    "id": "md-bevel-gears",
    "name": "Bevel Gears",
    "group": "Gears & Gear Trains"
  },
  {
    "id": "md-worm-gears",
    "name": "Worm Gears",
    "group": "Gears & Gear Trains"
  },
  {
    "id": "md-gear-trains",
    "name": "Gear Trains",
    "group": "Gears & Gear Trains"
  }
],
    topicVisuals: {
  "md-spur-gears": {
    "tint": "tint-indigo",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><circle cx=\"20\" cy=\"20\" r=\"6\"/><circle cx=\"20\" cy=\"20\" r=\"11.5\" stroke-dasharray=\"3.5 2.5\"/><path d=\"M 18,5 L 22,5 L 23,8.5 M 35,18 L 35,22 L 31.5,23 M 22,35 L 18,35 L 17,31.5 M 5,22 L 5,18 L 8.5,17\"/></svg>"
  },
  "md-helical-gears": {
    "tint": "tint-sky",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\"><rect x=\"9\" y=\"10\" width=\"22\" height=\"20\" rx=\"2\"/><line x1=\"13\" y1=\"10\" x2=\"18\" y2=\"30\"/><line x1=\"20\" y1=\"10\" x2=\"25\" y2=\"30\"/><line x1=\"27\" y1=\"10\" x2=\"31\" y2=\"26\"/></svg>"
  },
  "md-bevel-gears": {
    "tint": "tint-amber",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linejoin=\"round\"><polygon points=\"8,11 22,15 22,25 8,29\"/><polygon points=\"22,15 29,29 15,29\" transform=\"translate(3,0)\"/><line x1=\"5\" y1=\"20\" x2=\"26\" y2=\"20\" stroke-dasharray=\"2.5 2.5\"/></svg>"
  },
  "md-worm-gears": {
    "tint": "tint-rose",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\"><rect x=\"7\" y=\"8\" width=\"26\" height=\"8\" rx=\"2\"/><line x1=\"13\" y1=\"8\" x2=\"16\" y2=\"16\"/><line x1=\"20\" y1=\"8\" x2=\"23\" y2=\"16\"/><line x1=\"27\" y1=\"8\" x2=\"30\" y2=\"16\"/><circle cx=\"20\" cy=\"27\" r=\"8\"/></svg>"
  },
  "md-gear-trains": {
    "tint": "tint-emerald",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><circle cx=\"13\" cy=\"24\" r=\"6.5\"/><circle cx=\"26.5\" cy=\"15.5\" r=\"9\"/><circle cx=\"13\" cy=\"24\" r=\"2\"/><circle cx=\"26.5\" cy=\"15.5\" r=\"2.5\"/></svg>"
  }
},
    formulas: [
  {
    "id": "md-sg-pc",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Gear Circular Pitch",
    "latex": "P_c = \\frac{\\pi D}{T} = \\frac{2\\pi C}{T_2 + T_1}",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Circular Pitch</span>",
    "legend": [
      [
        "P<sub>c</sub>",
        "circular pitch (arc distance tooth-to-tooth)"
      ],
      [
        "D",
        "pitch diameter"
      ],
      [
        "T",
        "number of teeth"
      ],
      [
        "C",
        "center distance (external mesh)"
      ]
    ]
  },
  {
    "id": "md-sg-pd",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Diametral Pitch",
    "latex": "P_d = \\frac{T}{D} = \\frac{\\pi}{P_c}",
    "fallbackHtml": "<span class=\"math-var\">Diametral Pitch</span>",
    "legend": [
      [
        "P<sub>d</sub>",
        "diametral pitch (teeth per inch of pitch diameter)"
      ],
      [
        "T",
        "number of teeth"
      ],
      [
        "D",
        "pitch diameter (in.)"
      ],
      [
        "P<sub>c</sub>",
        "circular pitch (in.)"
      ]
    ]
  },
  {
    "id": "md-sg-module",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Gear Module (SI)",
    "latex": "m = \\frac{D}{T}",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Module (SI)</span>",
    "legend": [
      [
        "m",
        "metric module (mm/tooth)"
      ],
      [
        "D",
        "pitch diameter (mm)"
      ],
      [
        "T",
        "number of teeth"
      ]
    ]
  },
  {
    "id": "md-sg-pc-ts",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Circular Pitch (Space + Tooth Width)",
    "latex": "P_c = t_s + t_t",
    "fallbackHtml": "<span class=\"math-var\">Circular Pitch (Space + Tooth Width)</span>",
    "legend": [
      [
        "P<sub>c</sub>",
        "circular pitch"
      ],
      [
        "t<sub>s</sub>",
        "tooth space width along pitch circle"
      ],
      [
        "t<sub>t</sub>",
        "circular tooth thickness along pitch circle"
      ]
    ]
  },
  {
    "id": "md-sg-backlash",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Gear Tooth Backlash",
    "latex": "BL = t_s - t_t",
    "fallbackHtml": "<span class=\"math-var\">Gear Tooth Backlash</span>",
    "legend": [
      [
        "BL",
        "backlash (clearance along pitch circle)"
      ],
      [
        "t<sub>s</sub>",
        "tooth space width"
      ],
      [
        "t<sub>t</sub>",
        "mating tooth thickness"
      ]
    ]
  },
  {
    "id": "md-sg-clearance",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Tooth Root Clearance",
    "latex": "c = d - a",
    "fallbackHtml": "<span class=\"math-var\">Tooth Root Clearance</span>",
    "legend": [
      [
        "c",
        "radial clearance (0.157/Pd for 14.5°, 0.25/Pd for 20° FD)"
      ],
      [
        "d",
        "dedendum"
      ],
      [
        "a",
        "addendum"
      ]
    ]
  },
  {
    "id": "md-sg-center",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Gear Center Distance",
    "latex": "C = \\frac{D_g \\pm D_p}{2}",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Center Distance</span>",
    "legend": [
      [
        "C",
        "center-to-center shaft distance"
      ],
      [
        "D<sub>g</sub>, D<sub>p</sub>",
        "pitch diameters of gear and pinion"
      ]
    ]
  },
  {
    "id": "md-sg-ratio",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Gear Transmission (Speed) Ratio",
    "latex": "\\frac{N_p}{N_g} = \\frac{T_g}{T_p} = \\frac{D_g}{D_p}",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Transmission (Speed) Ratio</span>",
    "legend": [
      [
        "N<sub>p</sub>, N<sub>g</sub>",
        "pinion and gear speeds (rpm)"
      ],
      [
        "T<sub>g</sub>, T<sub>p</sub>",
        "gear and pinion tooth counts"
      ],
      [
        "D<sub>g</sub>, D<sub>p</sub>",
        "gear and pinion pitch diameters"
      ]
    ]
  },
  {
    "id": "md-sg-add",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Standard Spur Addendum",
    "latex": "a = \\frac{1}{P_d}",
    "fallbackHtml": "<span class=\"math-var\">Standard Spur Addendum</span>",
    "legend": [
      [
        "a",
        "addendum (radial height above pitch circle)"
      ],
      [
        "P<sub>d</sub>",
        "diametral pitch (in SI, a = m)"
      ]
    ]
  },
  {
    "id": "md-sg-ded",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Standard Spur Dedendum",
    "latex": "d = \\frac{1.157}{P_d}\\;(14.5^\\circ\\text{ FD}),\\quad \\frac{1.25}{P_d}\\;(20^\\circ\\text{ FD})",
    "fallbackHtml": "<span class=\"math-var\">Standard Spur Dedendum</span>",
    "legend": [
      [
        "d",
        "dedendum (radial depth below pitch circle)"
      ],
      [
        "P<sub>d</sub>",
        "diametral pitch (in SI, 1.157m or 1.25m)"
      ]
    ]
  },
  {
    "id": "md-sg-wk",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Working Depth",
    "latex": "W_k = \\frac{2}{P_d}",
    "fallbackHtml": "<span class=\"math-var\">Spur Working Depth</span>",
    "legend": [
      [
        "W<sub>k</sub>",
        "working depth (sum of mating addenda)"
      ],
      [
        "P<sub>d</sub>",
        "diametral pitch"
      ]
    ]
  },
  {
    "id": "md-sg-wh",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Whole Depth",
    "latex": "W_h = \\frac{2.157}{P_d}\\;(14.5^\\circ\\text{ FD}),\\quad \\frac{2.25}{P_d}\\;(20^\\circ\\text{ FD})",
    "fallbackHtml": "<span class=\"math-var\">Spur Whole Depth</span>",
    "legend": [
      [
        "W<sub>h</sub>",
        "total tooth depth (a + d)"
      ],
      [
        "P<sub>d</sub>",
        "diametral pitch"
      ]
    ]
  },
  {
    "id": "md-sg-tt-std",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Standard Circular Tooth Thickness",
    "latex": "t_t = \\frac{1.5708}{P_d} = \\frac{\\pi}{2 P_d}",
    "fallbackHtml": "<span class=\"math-var\">Standard Circular Tooth Thickness</span>",
    "legend": [
      [
        "t<sub>t</sub>",
        "circular tooth thickness at pitch circle"
      ],
      [
        "P<sub>d</sub>",
        "diametral pitch"
      ]
    ]
  },
  {
    "id": "md-sg-cr-aoc",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Contact Ratio (Arc of Contact)",
    "latex": "CR = \\frac{\\text{AoC}}{P_c}",
    "fallbackHtml": "<span class=\"math-var\">Contact Ratio (Arc of Contact)</span>",
    "legend": [
      [
        "CR",
        "contact ratio (average tooth pairs in mesh)"
      ],
      [
        "AoC",
        "arc of contact along pitch circle"
      ],
      [
        "P<sub>c</sub>",
        "circular pitch"
      ]
    ]
  },
  {
    "id": "md-sg-cr-dia",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Contact Ratio (from Diameters)",
    "latex": "CR = \\frac{\\sqrt{D_o^2 - D_b^2} + \\sqrt{d_o^2 - d_b^2} - 2C\\sin\\theta}{2 P_c \\cos\\theta}",
    "fallbackHtml": "<span class=\"math-var\">Contact Ratio (from Diameters)</span>",
    "legend": [
      [
        "CR",
        "contact ratio"
      ],
      [
        "D<sub>o</sub>, d<sub>o</sub>",
        "outside diameters of gear and pinion"
      ],
      [
        "D<sub>b</sub>, d<sub>b</sub>",
        "base circle diameters"
      ],
      [
        "C, θ, P<sub>c</sub>",
        "center distance, pressure angle, circular pitch"
      ]
    ]
  },
  {
    "id": "md-sg-db",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Involute Base Circle Diameter",
    "latex": "D_b = D\\cos\\theta",
    "fallbackHtml": "<span class=\"math-var\">Involute Base Circle Diameter</span>",
    "legend": [
      [
        "D<sub>b</sub>",
        "base circle diameter (pinion: db = d cos θ)"
      ],
      [
        "D",
        "pitch diameter"
      ],
      [
        "θ",
        "pressure angle (14.5°, 20°, or 25°)"
      ]
    ]
  },
  {
    "id": "md-sg-do",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Gear Outside Diameter",
    "latex": "D_o = D + 2a",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Outside Diameter</span>",
    "legend": [
      [
        "D<sub>o</sub>",
        "outside (addendum) diameter"
      ],
      [
        "D",
        "pitch diameter"
      ],
      [
        "a",
        "addendum (1/Pd)"
      ]
    ]
  },
  {
    "id": "md-sg-angle-act",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Angle of Action",
    "latex": "\\delta = \\alpha + \\beta",
    "fallbackHtml": "<span class=\"math-var\">Angle of Action</span>",
    "legend": [
      [
        "δ",
        "total angle of action"
      ],
      [
        "α",
        "angle of approach (before pitch point)"
      ],
      [
        "β",
        "angle of recess (after pitch point)"
      ]
    ]
  },
  {
    "id": "md-sg-tp-min",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Minimum Pinion Teeth (No Interference)",
    "latex": "T_{p,\\min} = \\frac{2 a_c}{G\\left[\\sqrt{1 + \\frac{1}{G}\\left(\\frac{1}{G} + 2\\right)\\sin^2\\theta} - 1\\right]}",
    "fallbackHtml": "<span class=\"math-var\">Minimum Pinion Teeth (No Interference)</span>",
    "legend": [
      [
        "T<sub>p,min</sub>",
        "minimum pinion teeth to prevent undercutting"
      ],
      [
        "a<sub>c</sub>",
        "addendum coefficient (1.0 FD, 0.8 stub)"
      ],
      [
        "G",
        "gear ratio Tg / Tp = Dg / Dp"
      ],
      [
        "θ",
        "pressure angle"
      ]
    ]
  },
  {
    "id": "md-sg-lewis",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Gear Beam Strength (Lewis Equation)",
    "latex": "F_t = \\frac{\\sigma_b b Y}{P_d}",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Beam Strength (Lewis Equation)</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "transmitted tangential tooth load (beam strength)"
      ],
      [
        "σ<sub>b</sub>",
        "allowable bending stress"
      ],
      [
        "b",
        "face width"
      ],
      [
        "Y",
        "Lewis form factor (π·y)"
      ],
      [
        "P<sub>d</sub>",
        "diametral pitch (SI: Ft = σb b Y m)"
      ]
    ]
  },
  {
    "id": "md-sg-tooth-stress",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Lewis Tooth Cantilever Bending Stress",
    "latex": "\\sigma_b = \\frac{M c}{I} = \\frac{6 F_t L}{b t^2}",
    "fallbackHtml": "<span class=\"math-var\">Lewis Tooth Cantilever Bending Stress</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "bending stress at critical root section"
      ],
      [
        "F<sub>t</sub>",
        "tangential tooth load"
      ],
      [
        "L",
        "tooth bending height"
      ],
      [
        "b",
        "face width"
      ],
      [
        "t",
        "critical root thickness (t = x Pc)"
      ]
    ]
  },
  {
    "id": "md-sg-y-145",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Lewis Form Factor Y (14.5° Full-Depth)",
    "latex": "Y = 0.39 - \\frac{2.15}{T}",
    "fallbackHtml": "<span class=\"math-var\">Lewis Form Factor Y (14.5° Full-Depth)</span>",
    "legend": [
      [
        "Y",
        "Lewis form factor (= π·y)"
      ],
      [
        "T",
        "number of teeth on gear/pinion"
      ]
    ]
  },
  {
    "id": "md-sg-y-20",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Lewis Form Factor Y (20° Full-Depth)",
    "latex": "Y = 0.484 - \\frac{2.87}{T}",
    "fallbackHtml": "<span class=\"math-var\">Lewis Form Factor Y (20° Full-Depth)</span>",
    "legend": [
      [
        "Y",
        "Lewis form factor (= π·y)"
      ],
      [
        "T",
        "number of teeth on gear/pinion"
      ]
    ]
  },
  {
    "id": "md-sg-fr",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Gear Radial (Separating) Force",
    "latex": "F_r = F_t \\tan\\theta",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Radial (Separating) Force</span>",
    "legend": [
      [
        "F<sub>r</sub>",
        "radial separating force pushing shafts apart"
      ],
      [
        "F<sub>t</sub>",
        "transmitted tangential force"
      ],
      [
        "θ",
        "pressure angle"
      ]
    ]
  },
  {
    "id": "md-sg-fn",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spur Gear Normal Tooth Force",
    "latex": "F_n = \\sqrt{F_t^2 + F_r^2} = \\frac{F_t}{\\cos\\theta}",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Normal Tooth Force</span>",
    "legend": [
      [
        "F<sub>n</sub>",
        "resultant normal force along line of action"
      ],
      [
        "F<sub>t</sub>, F<sub>r</sub>",
        "tangential and radial tooth forces"
      ],
      [
        "θ",
        "pressure angle"
      ]
    ]
  },
  {
    "id": "md-sg-sa-barth",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Allowable Dynamic Stress (Barth)",
    "latex": "\\sigma_b = \\sigma_{bs} C_v,\\quad \\sigma_{bs} = \\frac{S_u}{3}",
    "fallbackHtml": "<span class=\"math-var\">Allowable Dynamic Stress (Barth)</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "allowable dynamic bending stress"
      ],
      [
        "σ<sub>bs</sub>",
        "allowable static bending stress (Su/3 for steel)"
      ],
      [
        "C<sub>v</sub>",
        "Barth velocity factor"
      ]
    ]
  },
  {
    "id": "md-sg-cv-ord",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Barth Velocity Factor (Ordinary Cut)",
    "latex": "C_v = \\frac{600}{600 + v}",
    "fallbackHtml": "<span class=\"math-var\">Barth Velocity Factor (Ordinary Cut)</span>",
    "legend": [
      [
        "C<sub>v</sub>",
        "velocity factor (ordinary cut, v ≤ 2000 fpm)"
      ],
      [
        "v",
        "pitch-line velocity (fpm = π D N / 12)"
      ]
    ]
  },
  {
    "id": "md-sg-cv-acc",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Barth Velocity Factor (Accurately Cut)",
    "latex": "C_v = \\frac{1200}{1200 + v}",
    "fallbackHtml": "<span class=\"math-var\">Barth Velocity Factor (Accurately Cut)</span>",
    "legend": [
      [
        "C<sub>v</sub>",
        "velocity factor (accurately cut, 2000 < v ≤ 4000 fpm)"
      ],
      [
        "v",
        "pitch-line velocity (fpm)"
      ]
    ]
  },
  {
    "id": "md-sg-cv-prec",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Barth Velocity Factor (Precision Cut)",
    "latex": "C_v = \\frac{78}{78 + \\sqrt{v}}",
    "fallbackHtml": "<span class=\"math-var\">Barth Velocity Factor (Precision Cut)</span>",
    "legend": [
      [
        "C<sub>v</sub>",
        "velocity factor (precision cut/ground, v > 4000 fpm)"
      ],
      [
        "v",
        "pitch-line velocity (fpm)"
      ]
    ]
  },
  {
    "id": "md-sg-power",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spur Gear Horsepower & Torque",
    "latex": "P = \\frac{2\\pi T N}{33000},\\quad T = \\frac{F_t D}{2}",
    "fallbackHtml": "<span class=\"math-var\">Spur Gear Horsepower & Torque</span>",
    "legend": [
      [
        "P",
        "transmitted power (hp)"
      ],
      [
        "T",
        "torque (ft-lb)"
      ],
      [
        "N",
        "speed (rpm)"
      ],
      [
        "F<sub>t</sub>",
        "tangential load (lb)"
      ],
      [
        "D",
        "pitch diameter (ft)"
      ]
    ]
  },
  {
    "id": "md-sg-ft-torque",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Tangential Tooth Load from Torque",
    "latex": "F_t = \\frac{2T}{D}",
    "fallbackHtml": "<span class=\"math-var\">Tangential Tooth Load from Torque</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "transmitted tangential tooth load"
      ],
      [
        "T",
        "gear or pinion torque"
      ],
      [
        "D",
        "corresponding pitch diameter"
      ]
    ]
  },
  {
    "id": "md-sg-buckingham",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Buckingham Dynamic Tooth Load (Spur)",
    "latex": "F_d = F_t + \\frac{0.05\\,v\\,(b C + F_t)}{0.05\\,v + \\sqrt{b C + F_t}}",
    "fallbackHtml": "<span class=\"math-var\">Buckingham Dynamic Tooth Load (Spur)</span>",
    "legend": [
      [
        "F<sub>d</sub>",
        "total dynamic tooth load (Ft + Fi)"
      ],
      [
        "F<sub>t</sub>",
        "transmitted tangential load (lb)"
      ],
      [
        "v",
        "pitch-line velocity (fpm)"
      ],
      [
        "b",
        "face width (in.)"
      ],
      [
        "C",
        "Buckingham deformation factor (lb/in.)"
      ]
    ]
  },
  {
    "id": "md-sg-emesh",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Gear Mesh Efficiency",
    "latex": "e_{\\text{mesh}} = \\frac{P_{\\text{gear}}}{P_{\\text{pinion}}} \\times 100\\%",
    "fallbackHtml": "<span class=\"math-var\">Gear Mesh Efficiency</span>",
    "legend": [
      [
        "e<sub>mesh</sub>",
        "gear mesh efficiency (%)"
      ],
      [
        "P<sub>gear</sub>",
        "output power at driven gear"
      ],
      [
        "P<sub>pinion</sub>",
        "input power at driving pinion"
      ]
    ]
  },
  {
    "id": "md-sg-tt-mod",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Arc Tooth Thickness (Modified OD)",
    "latex": "t_t = \\frac{P_c}{2} \\pm e\\tan\\theta",
    "fallbackHtml": "<span class=\"math-var\">Arc Tooth Thickness (Modified OD)</span>",
    "legend": [
      [
        "t<sub>t</sub>",
        "modified circular tooth thickness"
      ],
      [
        "P<sub>c</sub>",
        "circular pitch"
      ],
      [
        "e",
        "diameter enlargement (+) or reduction (−)"
      ],
      [
        "θ",
        "pressure angle"
      ]
    ]
  },
  {
    "id": "md-sg-tc-std",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Chordal Tooth Thickness (Standard OD)",
    "latex": "t_c = D \\sin\\left(\\frac{90^\\circ}{T}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Chordal Tooth Thickness (Standard OD)</span>",
    "legend": [
      [
        "t<sub>c</sub>",
        "straight-line chordal thickness (gear tooth vernier)"
      ],
      [
        "D",
        "pitch diameter"
      ],
      [
        "T",
        "number of teeth"
      ]
    ]
  },
  {
    "id": "md-sg-tc-spec",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Chordal Tooth Thickness (Special OD)",
    "latex": "t_c = t_t - \\frac{t_t^3}{6 D^2}",
    "fallbackHtml": "<span class=\"math-var\">Chordal Tooth Thickness (Special OD)</span>",
    "legend": [
      [
        "t<sub>c</sub>",
        "chordal tooth thickness"
      ],
      [
        "t<sub>t</sub>",
        "arc tooth thickness"
      ],
      [
        "D",
        "pitch diameter"
      ]
    ]
  },
  {
    "id": "md-sg-ac",
    "subject": "machine-design",
    "topics": [
      "md-spur-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Chordal Addendum",
    "latex": "a_c = a + \\frac{t_t^2}{4 D}",
    "fallbackHtml": "<span class=\"math-var\">Chordal Addendum</span>",
    "legend": [
      [
        "a<sub>c</sub>",
        "chordal addendum (caliper depth setting)"
      ],
      [
        "a",
        "standard addendum"
      ],
      [
        "t<sub>t</sub>",
        "arc tooth thickness"
      ],
      [
        "D",
        "pitch diameter"
      ]
    ]
  },
  {
    "id": "md-hg-pcn",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Normal Circular Pitch",
    "latex": "P_{cn} = P_c \\cos\\psi",
    "fallbackHtml": "<span class=\"math-var\">Helical Normal Circular Pitch</span>",
    "legend": [
      [
        "P<sub>cn</sub>",
        "normal circular pitch (perpendicular to teeth)"
      ],
      [
        "P<sub>c</sub>",
        "transverse circular pitch (in rotation plane)"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-cos-psi",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Transverse vs. Normal Pitch Ratio",
    "latex": "\\cos\\psi = \\frac{P_d}{P_{dn}} = \\frac{P_{cn}}{P_c}",
    "fallbackHtml": "<span class=\"math-var\">Transverse vs. Normal Pitch Ratio</span>",
    "legend": [
      [
        "ψ",
        "helix angle"
      ],
      [
        "P<sub>d</sub>, P<sub>dn</sub>",
        "transverse and normal diametral pitch"
      ],
      [
        "P<sub>cn</sub>, P<sub>c</sub>",
        "normal and transverse circular pitch"
      ]
    ]
  },
  {
    "id": "md-hg-pa-pc",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Axial Pitch (from Pc)",
    "latex": "P_c = P_a \\tan\\psi",
    "fallbackHtml": "<span class=\"math-var\">Helical Axial Pitch (from Pc)</span>",
    "legend": [
      [
        "P<sub>c</sub>",
        "transverse circular pitch"
      ],
      [
        "P<sub>a</sub>",
        "axial pitch (advance per tooth along shaft axis)"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-sin-psi",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Normal vs. Axial Pitch Relation",
    "latex": "\\sin\\psi = \\frac{P_{cn}}{P_a}",
    "fallbackHtml": "<span class=\"math-var\">Normal vs. Axial Pitch Relation</span>",
    "legend": [
      [
        "ψ",
        "helix angle"
      ],
      [
        "P<sub>cn</sub>",
        "normal circular pitch"
      ],
      [
        "P<sub>a</sub>",
        "axial pitch"
      ]
    ]
  },
  {
    "id": "md-hg-pa-pd",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Axial Pitch (from Diametral Pitch)",
    "latex": "P_a = \\frac{\\pi}{P_d \\tan\\psi} = \\frac{\\pi}{P_{dn} \\sin\\psi}",
    "fallbackHtml": "<span class=\"math-var\">Helical Axial Pitch (from Diametral Pitch)</span>",
    "legend": [
      [
        "P<sub>a</sub>",
        "axial pitch"
      ],
      [
        "P<sub>d</sub>, P<sub>dn</sub>",
        "transverse and normal diametral pitch"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-theta-n",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Helical Normal vs. Transverse Pressure Angle",
    "latex": "\\tan\\theta_n = \\tan\\theta \\cos\\psi",
    "fallbackHtml": "<span class=\"math-var\">Helical Normal vs. Transverse Pressure Angle</span>",
    "legend": [
      [
        "θ<sub>n</sub>",
        "normal pressure angle (cutter angle)"
      ],
      [
        "θ",
        "transverse pressure angle (default 14.5° if unstated)"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-fr-ft",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Radial Force (from Ft)",
    "latex": "F_r = F_t \\tan\\theta",
    "fallbackHtml": "<span class=\"math-var\">Helical Radial Force (from Ft)</span>",
    "legend": [
      [
        "F<sub>r</sub>",
        "radial separating force"
      ],
      [
        "F<sub>t</sub>",
        "transmitted tangential force"
      ],
      [
        "θ",
        "transverse pressure angle"
      ]
    ]
  },
  {
    "id": "md-hg-fa-ft",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Axial (Thrust) Force",
    "latex": "F_a = F_t \\tan\\psi",
    "fallbackHtml": "<span class=\"math-var\">Helical Axial (Thrust) Force</span>",
    "legend": [
      [
        "F<sub>a</sub>",
        "axial thrust load along shaft"
      ],
      [
        "F<sub>t</sub>",
        "transmitted tangential force"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-fn",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Resultant Normal Tooth Load",
    "latex": "F_n = \\sqrt{F_r^2 + F_t^2 + F_a^2}",
    "fallbackHtml": "<span class=\"math-var\">Helical Resultant Normal Tooth Load</span>",
    "legend": [
      [
        "F<sub>n</sub>",
        "total 3D normal tooth force"
      ],
      [
        "F<sub>r</sub>, F<sub>t</sub>, F<sub>a</sub>",
        "radial, tangential, and axial force components"
      ]
    ]
  },
  {
    "id": "md-hg-fr-fn",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Radial Force (from Fn)",
    "latex": "F_r = F_n \\sin\\theta_n",
    "fallbackHtml": "<span class=\"math-var\">Helical Radial Force (from Fn)</span>",
    "legend": [
      [
        "F<sub>r</sub>",
        "radial separating force"
      ],
      [
        "F<sub>n</sub>",
        "resultant normal tooth load"
      ],
      [
        "θ<sub>n</sub>",
        "normal pressure angle"
      ]
    ]
  },
  {
    "id": "md-hg-fa-fn",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Axial Force (from Fn)",
    "latex": "F_a = F_n \\cos\\theta_n \\sin\\psi",
    "fallbackHtml": "<span class=\"math-var\">Helical Axial Force (from Fn)</span>",
    "legend": [
      [
        "F<sub>a</sub>",
        "axial thrust force"
      ],
      [
        "F<sub>n</sub>",
        "resultant normal load"
      ],
      [
        "θ<sub>n</sub>",
        "normal pressure angle"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-ft-fn",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Tangential Force (from Fn)",
    "latex": "F_t = F_n \\cos\\theta_n \\cos\\psi",
    "fallbackHtml": "<span class=\"math-var\">Helical Tangential Force (from Fn)</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "transmitted tangential force"
      ],
      [
        "F<sub>n</sub>",
        "resultant normal load"
      ],
      [
        "θ<sub>n</sub>",
        "normal pressure angle"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-dia",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Gear Pitch Diameter",
    "latex": "D = \\frac{T}{P_{dn} \\cos\\psi}",
    "fallbackHtml": "<span class=\"math-var\">Helical Gear Pitch Diameter</span>",
    "legend": [
      [
        "D",
        "pitch diameter"
      ],
      [
        "T",
        "number of teeth"
      ],
      [
        "P<sub>dn</sub>",
        "normal diametral pitch"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-center",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Gear Center Distance",
    "latex": "C = \\frac{T_g + T_p}{2 P_{dn} \\cos\\psi} = \\frac{D_p + D_g}{2}",
    "fallbackHtml": "<span class=\"math-var\">Helical Gear Center Distance</span>",
    "legend": [
      [
        "C",
        "center distance (parallel shafts, opposite hands)"
      ],
      [
        "T<sub>g</sub>, T<sub>p</sub>",
        "gear and pinion tooth counts"
      ],
      [
        "P<sub>dn</sub>",
        "normal diametral pitch"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-add",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Gear Standard Addendum",
    "latex": "a = \\frac{1}{P_{dn}}",
    "fallbackHtml": "<span class=\"math-var\">Helical Gear Standard Addendum</span>",
    "legend": [
      [
        "a",
        "standard addendum"
      ],
      [
        "P<sub>dn</sub>",
        "normal diametral pitch"
      ]
    ]
  },
  {
    "id": "md-hg-wh",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Gear Whole Depth",
    "latex": "W_h = \\frac{2.157}{P_{dn}}",
    "fallbackHtml": "<span class=\"math-var\">Helical Gear Whole Depth</span>",
    "legend": [
      [
        "W<sub>h</sub>",
        "whole tooth depth (14.5° normal; 2.25/Pdn for 20°)"
      ],
      [
        "P<sub>dn</sub>",
        "normal diametral pitch"
      ]
    ]
  },
  {
    "id": "md-hg-tn",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Normal Tooth Thickness",
    "latex": "t_n = \\frac{\\pi}{2 P_{dn}}",
    "fallbackHtml": "<span class=\"math-var\">Helical Normal Tooth Thickness</span>",
    "legend": [
      [
        "t<sub>n</sub>",
        "normal circular tooth thickness"
      ],
      [
        "P<sub>dn</sub>",
        "normal diametral pitch"
      ]
    ]
  },
  {
    "id": "md-hg-do",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Gear Outside Diameter",
    "latex": "D_o = D + 2a",
    "fallbackHtml": "<span class=\"math-var\">Helical Gear Outside Diameter</span>",
    "legend": [
      [
        "D<sub>o</sub>",
        "outside diameter"
      ],
      [
        "D",
        "pitch diameter (T / (Pdn cos ψ))"
      ],
      [
        "a",
        "addendum (1 / Pdn)"
      ]
    ]
  },
  {
    "id": "md-hg-lead",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Gear Lead",
    "latex": "L = \\pi D \\cot\\psi",
    "fallbackHtml": "<span class=\"math-var\">Helical Gear Lead</span>",
    "legend": [
      [
        "L",
        "axial lead of one full 360° helix revolution"
      ],
      [
        "D",
        "pitch diameter"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-overlap",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Face Overlap",
    "latex": "\\text{Overlap} = b \\tan\\psi",
    "fallbackHtml": "<span class=\"math-var\">Helical Face Overlap</span>",
    "legend": [
      [
        "Overlap",
        "circumferential advance of one tooth end over the other"
      ],
      [
        "b",
        "face width"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-bmin",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Minimum Face Width (Full Overlap)",
    "latex": "b_{\\min} = \\frac{P_c}{\\tan\\psi} = P_a",
    "fallbackHtml": "<span class=\"math-var\">Helical Minimum Face Width (Full Overlap)</span>",
    "legend": [
      [
        "b<sub>min</sub>",
        "minimum face width for 100% overlap"
      ],
      [
        "P<sub>c</sub>",
        "transverse circular pitch"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-te",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Virtual (Formative) Teeth",
    "latex": "T_e = \\frac{T}{\\cos^3\\psi}",
    "fallbackHtml": "<span class=\"math-var\">Helical Virtual (Formative) Teeth</span>",
    "legend": [
      [
        "T<sub>e</sub>",
        "equivalent (formative) spur gear tooth count"
      ],
      [
        "T",
        "actual number of teeth"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-buckingham",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Buckingham Dynamic Load (Helical Gear)",
    "latex": "F_d = F_t + \\frac{0.05\\,v\\,(b C \\cos^2\\psi + F_t)\\cos\\psi}{0.05\\,v + \\sqrt{b C \\cos^2\\psi + F_t}}",
    "fallbackHtml": "<span class=\"math-var\">Buckingham Dynamic Load (Helical Gear)</span>",
    "legend": [
      [
        "F<sub>d</sub>",
        "total dynamic load (Ft + Fi)"
      ],
      [
        "F<sub>t</sub>",
        "transmitted tangential load (lb)"
      ],
      [
        "v",
        "pitch-line velocity (fpm)"
      ],
      [
        "b",
        "face width (in.)"
      ],
      [
        "C",
        "deformation factor (lb/in.)"
      ],
      [
        "ψ",
        "helix angle"
      ]
    ]
  },
  {
    "id": "md-hg-power",
    "subject": "machine-design",
    "topics": [
      "md-helical-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Helical Gear Transmitted Power",
    "latex": "P = \\frac{F_t v}{33000} = \\frac{2\\pi T N}{33000}",
    "fallbackHtml": "<span class=\"math-var\">Helical Gear Transmitted Power</span>",
    "legend": [
      [
        "P",
        "transmitted power (hp)"
      ],
      [
        "F<sub>t</sub>",
        "tangential load (lb)"
      ],
      [
        "v",
        "pitch-line velocity (fpm)"
      ],
      [
        "T",
        "torque (ft-lb)"
      ],
      [
        "N",
        "speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-bg-gam-p",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Bevel Pinion Pitch Angle",
    "latex": "\\tan\\gamma_p = \\frac{\\sin\\theta_s}{\\frac{N_p}{N_g} + \\cos\\theta_s}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Pinion Pitch Angle</span>",
    "legend": [
      [
        "γ<sub>p</sub>",
        "pinion pitch cone angle"
      ],
      [
        "θ<sub>s</sub>",
        "shaft angle between intersecting axes"
      ],
      [
        "N<sub>p</sub>/N<sub>g</sub>",
        "speed ratio (= Tg / Tp)"
      ]
    ]
  },
  {
    "id": "md-bg-gam-g",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Bevel Gear Pitch Angle",
    "latex": "\\tan\\gamma_g = \\frac{\\sin\\theta_s}{\\frac{N_g}{N_p} + \\cos\\theta_s}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Gear Pitch Angle</span>",
    "legend": [
      [
        "γ<sub>g</sub>",
        "gear pitch cone angle"
      ],
      [
        "θ<sub>s</sub>",
        "shaft angle"
      ],
      [
        "N<sub>g</sub>/N<sub>p</sub>",
        "inverse speed ratio (= Tp / Tg)"
      ]
    ]
  },
  {
    "id": "md-bg-shaft-ang",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Bevel Gear Shaft Angle",
    "latex": "\\theta_s = \\gamma_p + \\gamma_g",
    "fallbackHtml": "<span class=\"math-var\">Bevel Gear Shaft Angle</span>",
    "legend": [
      [
        "θ<sub>s</sub>",
        "angle between intersecting shafts (usually 90°)"
      ],
      [
        "γ<sub>p</sub>, γ<sub>g</sub>",
        "pinion and gear pitch cone angles"
      ]
    ]
  },
  {
    "id": "md-bg-speed-ang",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Bevel Speed-Pitch Angle Relation",
    "latex": "N_p \\sin\\gamma_p = N_g \\sin\\gamma_g",
    "fallbackHtml": "<span class=\"math-var\">Bevel Speed-Pitch Angle Relation</span>",
    "legend": [
      [
        "N<sub>p</sub>, N<sub>g</sub>",
        "pinion and gear speeds (rpm)"
      ],
      [
        "γ<sub>p</sub>, γ<sub>g</sub>",
        "pinion and gear pitch angles"
      ]
    ]
  },
  {
    "id": "md-bg-cone-gen",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Pitch Cone Distance (General)",
    "latex": "L = \\frac{D_p}{2\\sin\\gamma_p} = \\frac{D_g}{2\\sin\\gamma_g}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Pitch Cone Distance (General)</span>",
    "legend": [
      [
        "L",
        "pitch cone distance (cone radius from apex to large end)"
      ],
      [
        "D<sub>p</sub>, D<sub>g</sub>",
        "large-end pitch diameters"
      ],
      [
        "γ<sub>p</sub>, γ<sub>g</sub>",
        "pinion and gear pitch angles"
      ]
    ]
  },
  {
    "id": "md-bg-cone-90",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Cone Distance (90° Right-Angle)",
    "latex": "L = \\sqrt{\\left(\\frac{D_p}{2}\\right)^2 + \\left(\\frac{D_g}{2}\\right)^2}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Cone Distance (90° Right-Angle)</span>",
    "legend": [
      [
        "L",
        "pitch cone distance"
      ],
      [
        "D<sub>p</sub>, D<sub>g</sub>",
        "pinion and gear large-end pitch diameters"
      ]
    ]
  },
  {
    "id": "md-bg-add-ang",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Bevel Addendum Angle",
    "latex": "\\tan\\alpha_{\\text{add}} = \\frac{a}{L}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Addendum Angle</span>",
    "legend": [
      [
        "α<sub>add</sub>",
        "addendum angle"
      ],
      [
        "a",
        "large-end addendum (1 / Pd)"
      ],
      [
        "L",
        "pitch cone distance"
      ]
    ]
  },
  {
    "id": "md-bg-ded-ang",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Bevel Dedendum Angle",
    "latex": "\\tan\\alpha_{\\text{ded}} = \\frac{d}{L}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Dedendum Angle</span>",
    "legend": [
      [
        "α<sub>ded</sub>",
        "dedendum angle"
      ],
      [
        "d",
        "large-end dedendum (1.157/Pd or 1.25/Pd)"
      ],
      [
        "L",
        "pitch cone distance"
      ]
    ]
  },
  {
    "id": "md-bg-face-ang",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Bevel Face Angle",
    "latex": "\\beta = \\gamma + \\alpha_{\\text{add}}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Face Angle</span>",
    "legend": [
      [
        "β",
        "face angle (blank tip cone angle)"
      ],
      [
        "γ",
        "pitch cone angle"
      ],
      [
        "α<sub>add</sub>",
        "addendum angle"
      ]
    ]
  },
  {
    "id": "md-bg-root-ang",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Bevel Root (Cutting) Angle",
    "latex": "\\theta_c = \\gamma - \\alpha_{\\text{ded}}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Root (Cutting) Angle</span>",
    "legend": [
      [
        "θ<sub>c</sub>",
        "root (cutting) angle"
      ],
      [
        "γ",
        "pitch cone angle"
      ],
      [
        "α<sub>ded</sub>",
        "dedendum angle"
      ]
    ]
  },
  {
    "id": "md-bg-dm",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Mean Pitch Diameter",
    "latex": "D_m = D - b\\sin\\gamma",
    "fallbackHtml": "<span class=\"math-var\">Bevel Mean Pitch Diameter</span>",
    "legend": [
      [
        "D<sub>m</sub>",
        "mean pitch diameter (at midpoint of face width)"
      ],
      [
        "D",
        "large-end pitch diameter"
      ],
      [
        "b",
        "face width along cone"
      ],
      [
        "γ",
        "pitch angle"
      ]
    ]
  },
  {
    "id": "md-bg-di",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Inside (Root) Diameter",
    "latex": "D_i = D - 2 d \\cos\\gamma",
    "fallbackHtml": "<span class=\"math-var\">Bevel Inside (Root) Diameter</span>",
    "legend": [
      [
        "D<sub>i</sub>",
        "large-end root diameter"
      ],
      [
        "D",
        "large-end pitch diameter"
      ],
      [
        "d",
        "dedendum"
      ],
      [
        "γ",
        "pitch cone angle"
      ]
    ]
  },
  {
    "id": "md-bg-do",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Outside Diameter",
    "latex": "D_o = D + 2 a \\cos\\gamma",
    "fallbackHtml": "<span class=\"math-var\">Bevel Outside Diameter</span>",
    "legend": [
      [
        "D<sub>o</sub>",
        "large-end outside (blank) diameter"
      ],
      [
        "D",
        "large-end pitch diameter"
      ],
      [
        "a",
        "addendum"
      ],
      [
        "γ",
        "pitch cone angle"
      ]
    ]
  },
  {
    "id": "md-bg-ft",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Tangential Tooth Load",
    "latex": "F_t = \\frac{2T}{D_m} = F_n \\cos\\theta_n",
    "fallbackHtml": "<span class=\"math-var\">Bevel Tangential Tooth Load</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "transmitted tangential load at tooth midpoint"
      ],
      [
        "T",
        "shaft torque"
      ],
      [
        "D<sub>m</sub>",
        "mean pitch diameter (D − b sin γ)"
      ],
      [
        "F<sub>n</sub>, θ<sub>n</sub>",
        "normal load and normal pressure angle"
      ]
    ]
  },
  {
    "id": "md-bg-fr",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Radial Force",
    "latex": "F_r = F_t \\tan\\theta_n \\cos\\gamma",
    "fallbackHtml": "<span class=\"math-var\">Bevel Radial Force</span>",
    "legend": [
      [
        "F<sub>r</sub>",
        "radial separating force on shaft"
      ],
      [
        "F<sub>t</sub>",
        "mean tangential load"
      ],
      [
        "θ<sub>n</sub>",
        "pressure angle"
      ],
      [
        "γ",
        "pitch cone angle"
      ]
    ]
  },
  {
    "id": "md-bg-fa",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Axial (Thrust) Force",
    "latex": "F_a = F_t \\tan\\theta_n \\sin\\gamma",
    "fallbackHtml": "<span class=\"math-var\">Bevel Axial (Thrust) Force</span>",
    "legend": [
      [
        "F<sub>a</sub>",
        "axial thrust force pushing bevel gear away from apex"
      ],
      [
        "F<sub>t</sub>",
        "mean tangential load"
      ],
      [
        "θ<sub>n</sub>",
        "pressure angle"
      ],
      [
        "γ",
        "pitch cone angle"
      ]
    ]
  },
  {
    "id": "md-bg-fn",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Resultant Normal Tooth Load",
    "latex": "F_n = \\sqrt{F_a^2 + F_t^2 + F_r^2}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Resultant Normal Tooth Load</span>",
    "legend": [
      [
        "F<sub>n</sub>",
        "total normal tooth load"
      ],
      [
        "F<sub>a</sub>, F<sub>t</sub>, F<sub>r</sub>",
        "axial, tangential, and radial force components"
      ]
    ]
  },
  {
    "id": "md-bg-te",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Virtual (Formative) Teeth — Tredgold",
    "latex": "T_e = T\\sec\\gamma = \\frac{T}{\\cos\\gamma} = 2 P_d R_b",
    "fallbackHtml": "<span class=\"math-var\">Bevel Virtual (Formative) Teeth — Tredgold</span>",
    "legend": [
      [
        "T<sub>e</sub>",
        "Tredgold equivalent spur gear tooth count"
      ],
      [
        "T",
        "actual bevel teeth"
      ],
      [
        "γ",
        "pitch angle"
      ],
      [
        "P<sub>d</sub>, R<sub>b</sub>",
        "diametral pitch and back-cone radius"
      ]
    ]
  },
  {
    "id": "md-bg-rb",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Back-Cone Radius",
    "latex": "R_b = \\frac{D}{2\\cos\\gamma}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Back-Cone Radius</span>",
    "legend": [
      [
        "R<sub>b</sub>",
        "back-cone radius (pitch radius of virtual spur gear)"
      ],
      [
        "D",
        "large-end pitch diameter"
      ],
      [
        "γ",
        "pitch cone angle"
      ]
    ]
  },
  {
    "id": "md-bg-t-small",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Small-End Tooth Thickness",
    "latex": "t = t_t\\left(\\frac{L - b}{L}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Bevel Small-End Tooth Thickness</span>",
    "legend": [
      [
        "t",
        "circular tooth thickness at small (inner) end"
      ],
      [
        "t<sub>t</sub>",
        "circular tooth thickness at large end (π / 2Pd)"
      ],
      [
        "L",
        "cone distance"
      ],
      [
        "b",
        "face width"
      ]
    ]
  },
  {
    "id": "md-bg-tch-lg",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Chordal Thickness (Large End)",
    "latex": "t_{ch} = t_t - \\frac{t_t^3}{6 D^2}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Chordal Thickness (Large End)</span>",
    "legend": [
      [
        "t<sub>ch</sub>",
        "chordal thickness at large end"
      ],
      [
        "t<sub>t</sub>",
        "large-end circular tooth thickness"
      ],
      [
        "D",
        "large-end pitch diameter"
      ]
    ]
  },
  {
    "id": "md-bg-tch-sm",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Chordal Thickness (Small End)",
    "latex": "t_{ch1} = t - \\frac{t^3}{6(D - 2b\\sin\\gamma)^2}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Chordal Thickness (Small End)</span>",
    "legend": [
      [
        "t<sub>ch1</sub>",
        "chordal thickness at small end"
      ],
      [
        "t",
        "small-end circular tooth thickness"
      ],
      [
        "D − 2b sin γ",
        "small-end pitch diameter"
      ]
    ]
  },
  {
    "id": "md-bg-ach-lg",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Chordal Addendum (Large End)",
    "latex": "a_{ch} = a + \\frac{t_t^2 \\cos\\gamma}{4 D}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Chordal Addendum (Large End)</span>",
    "legend": [
      [
        "a<sub>ch</sub>",
        "chordal addendum at large end"
      ],
      [
        "a",
        "large-end addendum"
      ],
      [
        "t<sub>t</sub>",
        "large-end arc tooth thickness"
      ],
      [
        "D, γ",
        "pitch diameter and pitch angle"
      ]
    ]
  },
  {
    "id": "md-bg-ach-sm",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Chordal Addendum (Small End)",
    "latex": "a_{ch1} = a_{st} + \\frac{t^2 \\cos\\gamma}{4(D - 2b\\sin\\gamma)}",
    "fallbackHtml": "<span class=\"math-var\">Bevel Chordal Addendum (Small End)</span>",
    "legend": [
      [
        "a<sub>ch1</sub>",
        "chordal addendum at small end"
      ],
      [
        "a<sub>st</sub>",
        "small-end addendum"
      ],
      [
        "t",
        "small-end arc tooth thickness"
      ],
      [
        "D − 2b sin γ",
        "small-end pitch diameter"
      ]
    ]
  },
  {
    "id": "md-bg-ast",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Small-End Addendum",
    "latex": "a_{st} = a\\left(\\frac{L - b}{L}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Bevel Small-End Addendum</span>",
    "legend": [
      [
        "a<sub>st</sub>",
        "addendum at inner (small) end"
      ],
      [
        "a",
        "large-end addendum"
      ],
      [
        "L",
        "pitch cone distance"
      ],
      [
        "b",
        "face width"
      ]
    ]
  },
  {
    "id": "md-bg-bmax",
    "subject": "machine-design",
    "topics": [
      "md-bevel-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bevel Maximum Face Width",
    "latex": "b_{\\max} = \\min\\left(\\frac{L}{3},\\; \\frac{8}{P_d}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Bevel Maximum Face Width</span>",
    "legend": [
      [
        "b<sub>max</sub>",
        "maximum recommended face width"
      ],
      [
        "L",
        "pitch cone distance"
      ],
      [
        "P<sub>d</sub>",
        "large-end diametral pitch"
      ]
    ]
  },
  {
    "id": "md-wg-pc",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Gear Circular Pitch",
    "latex": "P_c = \\frac{\\pi D_g}{T_g}",
    "fallbackHtml": "<span class=\"math-var\">Worm Gear Circular Pitch</span>",
    "legend": [
      [
        "P<sub>c</sub>",
        "circular pitch of worm gear (= axial pitch Pa of worm)"
      ],
      [
        "D<sub>g</sub>",
        "worm gear pitch diameter"
      ],
      [
        "T<sub>g</sub>",
        "number of teeth on worm gear"
      ]
    ]
  },
  {
    "id": "md-wg-pcn",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Normal Pitch",
    "latex": "P_{cn} = P_a \\cos\\lambda",
    "fallbackHtml": "<span class=\"math-var\">Worm Normal Pitch</span>",
    "legend": [
      [
        "P<sub>cn</sub>",
        "normal pitch perpendicular to worm threads"
      ],
      [
        "P<sub>a</sub>",
        "axial pitch of worm (= gear Pc)"
      ],
      [
        "λ",
        "worm lead angle"
      ]
    ]
  },
  {
    "id": "md-wg-lead",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Lead & Normal Lead",
    "latex": "L = n P_a,\\quad L_n = L\\cos\\lambda",
    "fallbackHtml": "<span class=\"math-var\">Worm Lead & Normal Lead</span>",
    "legend": [
      [
        "L",
        "axial lead (advance per 1 worm revolution)"
      ],
      [
        "n",
        "number of worm starts/threads (Tw)"
      ],
      [
        "P<sub>a</sub>",
        "axial pitch (= Pc)"
      ],
      [
        "L<sub>n</sub>, λ",
        "normal lead and lead angle"
      ]
    ]
  },
  {
    "id": "md-wg-lead-ang",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Worm Lead Angle",
    "latex": "\\tan\\lambda = \\frac{L}{\\pi D_w}",
    "fallbackHtml": "<span class=\"math-var\">Worm Lead Angle</span>",
    "legend": [
      [
        "λ",
        "worm lead angle (90° shafts)"
      ],
      [
        "L",
        "worm lead (n · Pa)"
      ],
      [
        "D<sub>w</sub>",
        "worm pitch diameter"
      ]
    ]
  },
  {
    "id": "md-wg-lead-compact",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Compact-Design Worm Lead Angle",
    "latex": "\\tan\\lambda = \\left(\\frac{N_g}{N_w}\\right)^{1/3}",
    "fallbackHtml": "<span class=\"math-var\">Compact-Design Worm Lead Angle</span>",
    "legend": [
      [
        "λ",
        "recommended compact-design lead angle"
      ],
      [
        "N<sub>g</sub>, N<sub>w</sub>",
        "gear and worm speeds (rpm)"
      ]
    ]
  },
  {
    "id": "md-wg-vel-w",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Axial Advance Velocity",
    "latex": "v = L N_w",
    "fallbackHtml": "<span class=\"math-var\">Worm Axial Advance Velocity</span>",
    "legend": [
      [
        "v",
        "axial advance speed of worm threads (= gear pitch speed)"
      ],
      [
        "L",
        "worm lead"
      ],
      [
        "N<sub>w</sub>",
        "worm rotational speed"
      ]
    ]
  },
  {
    "id": "md-wg-vel-g",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Gear Pitch-Line Velocity",
    "latex": "v = \\pi D_g N_g",
    "fallbackHtml": "<span class=\"math-var\">Worm Gear Pitch-Line Velocity</span>",
    "legend": [
      [
        "v",
        "worm gear pitch-line velocity"
      ],
      [
        "D<sub>g</sub>",
        "worm gear pitch diameter"
      ],
      [
        "N<sub>g</sub>",
        "worm gear rotational speed"
      ]
    ]
  },
  {
    "id": "md-wg-center-dia",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Gear Center Distance (Diameters)",
    "latex": "C = \\frac{D_g + D_w}{2}",
    "fallbackHtml": "<span class=\"math-var\">Worm Gear Center Distance (Diameters)</span>",
    "legend": [
      [
        "C",
        "center distance between perpendicular shafts"
      ],
      [
        "D<sub>g</sub>",
        "worm gear pitch diameter"
      ],
      [
        "D<sub>w</sub>",
        "worm pitch diameter"
      ]
    ]
  },
  {
    "id": "md-wg-center-vr",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Center Distance (Lead & VR)",
    "latex": "C = \\frac{L}{2\\pi}(\\cot\\lambda + VR)",
    "fallbackHtml": "<span class=\"math-var\">Worm Center Distance (Lead & VR)</span>",
    "legend": [
      [
        "C",
        "center distance"
      ],
      [
        "L",
        "worm lead"
      ],
      [
        "λ",
        "lead angle"
      ],
      [
        "VR",
        "velocity ratio (Nw / Ng)"
      ]
    ]
  },
  {
    "id": "md-wg-center-agma",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "AGMA Worm Diameter Proportioning",
    "latex": "C = (2.2\\,D_w)^{8/7} \\approx 3 P_c",
    "fallbackHtml": "<span class=\"math-var\">AGMA Worm Diameter Proportioning</span>",
    "legend": [
      [
        "C",
        "center distance (in.)"
      ],
      [
        "D<sub>w</sub>",
        "worm pitch diameter (in.)"
      ],
      [
        "P<sub>c</sub>",
        "circular pitch (in.)"
      ]
    ]
  },
  {
    "id": "md-wg-vr",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Gear Velocity Ratio",
    "latex": "VR = \\frac{N_w}{N_g} = \\frac{\\pi D_g}{L} = \\frac{T_g}{T_w}",
    "fallbackHtml": "<span class=\"math-var\">Worm Gear Velocity Ratio</span>",
    "legend": [
      [
        "VR",
        "velocity (speed reduction) ratio"
      ],
      [
        "N<sub>w</sub>, N<sub>g</sub>",
        "worm and gear speeds"
      ],
      [
        "D<sub>g</sub>, L",
        "gear pitch diameter and worm lead"
      ],
      [
        "T<sub>g</sub>, T<sub>w</sub>",
        "gear teeth and worm starts (n)"
      ]
    ]
  },
  {
    "id": "md-wg-hp-agma",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "AGMA Worm Gear Power Rating",
    "latex": "\\text{HP} = \\frac{9.5\\,C^{1.7}}{VR + 5}",
    "fallbackHtml": "<span class=\"math-var\">AGMA Worm Gear Power Rating</span>",
    "legend": [
      [
        "HP",
        "permissible input horsepower (worm speed up to 2000 rpm)"
      ],
      [
        "C",
        "center distance (in.)"
      ],
      [
        "VR",
        "velocity ratio"
      ]
    ]
  },
  {
    "id": "md-wg-pf",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Worm Power Lost to Friction",
    "latex": "P_f = P(1 - e)",
    "fallbackHtml": "<span class=\"math-var\">Worm Power Lost to Friction</span>",
    "legend": [
      [
        "P<sub>f</sub>",
        "frictional heat power loss"
      ],
      [
        "P",
        "worm input power"
      ],
      [
        "e",
        "worm mesh efficiency (decimal)"
      ]
    ]
  },
  {
    "id": "md-wg-pg",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Worm Gear Output Power",
    "latex": "P_g = P_w\\, e",
    "fallbackHtml": "<span class=\"math-var\">Worm Gear Output Power</span>",
    "legend": [
      [
        "P<sub>g</sub>",
        "power delivered by worm gear"
      ],
      [
        "P<sub>w</sub>",
        "power supplied to worm"
      ],
      [
        "e",
        "worm efficiency (decimal)"
      ]
    ]
  },
  {
    "id": "md-wg-wt-torque",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Tangential Force (from Torque)",
    "latex": "W_t = \\frac{2T}{D_w}",
    "fallbackHtml": "<span class=\"math-var\">Worm Tangential Force (from Torque)</span>",
    "legend": [
      [
        "W<sub>t</sub>",
        "tangential force on worm"
      ],
      [
        "T",
        "worm shaft torque"
      ],
      [
        "D<sub>w</sub>",
        "worm pitch diameter"
      ]
    ]
  },
  {
    "id": "md-wg-wt-wn",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Tangential Force (from Normal Load)",
    "latex": "W_t = W_n(\\cos\\theta_n \\sin\\lambda + f\\cos\\lambda)",
    "fallbackHtml": "<span class=\"math-var\">Worm Tangential Force (from Normal Load)</span>",
    "legend": [
      [
        "W<sub>t</sub>",
        "tangential force on worm (= gear axial Fa)"
      ],
      [
        "W<sub>n</sub>",
        "normal tooth force"
      ],
      [
        "θ<sub>n</sub>",
        "normal pressure angle"
      ],
      [
        "λ",
        "lead angle"
      ],
      [
        "f",
        "coefficient of sliding friction"
      ]
    ]
  },
  {
    "id": "md-wg-wa-wn",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Axial Force (from Normal Load)",
    "latex": "W_a = W_n(\\cos\\theta_n \\cos\\lambda - f\\sin\\lambda)",
    "fallbackHtml": "<span class=\"math-var\">Worm Axial Force (from Normal Load)</span>",
    "legend": [
      [
        "W<sub>a</sub>",
        "axial force on worm (= gear tangential Ft)"
      ],
      [
        "W<sub>n</sub>",
        "normal tooth force"
      ],
      [
        "θ<sub>n</sub>",
        "normal pressure angle"
      ],
      [
        "λ",
        "lead angle"
      ],
      [
        "f",
        "sliding friction coefficient"
      ]
    ]
  },
  {
    "id": "md-wg-ws-wn",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Separating (Radial) Force",
    "latex": "W_s = W_n \\sin\\theta_n",
    "fallbackHtml": "<span class=\"math-var\">Worm Separating (Radial) Force</span>",
    "legend": [
      [
        "W<sub>s</sub>",
        "separating (radial) force (= gear Fs)"
      ],
      [
        "W<sub>n</sub>",
        "normal tooth load"
      ],
      [
        "θ<sub>n</sub>",
        "normal pressure angle"
      ]
    ]
  },
  {
    "id": "md-wg-ws-wt",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Separating Force (from Wt)",
    "latex": "F_s = W_s = \\frac{W_t \\sin\\theta_n}{\\cos\\theta_n \\sin\\lambda + f\\cos\\lambda}",
    "fallbackHtml": "<span class=\"math-var\">Worm Separating Force (from Wt)</span>",
    "legend": [
      [
        "F<sub>s</sub>, W<sub>s</sub>",
        "separating radial force on gear/worm"
      ],
      [
        "W<sub>t</sub>",
        "worm tangential force"
      ],
      [
        "θ<sub>n</sub>, λ, f",
        "normal pressure angle, lead angle, friction coeff."
      ]
    ]
  },
  {
    "id": "md-wg-wn-res",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Worm Resultant Tooth Force",
    "latex": "W_N = \\sqrt{W_a^2 + W_t^2 + W_s^2}",
    "fallbackHtml": "<span class=\"math-var\">Worm Resultant Tooth Force</span>",
    "legend": [
      [
        "W<sub>N</sub>",
        "total resultant tooth force on worm"
      ],
      [
        "W<sub>a</sub>, W<sub>t</sub>, W<sub>s</sub>",
        "axial, tangential, and separating components"
      ]
    ]
  },
  {
    "id": "md-wg-ft-wt",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Gear-to-Worm Tangential Force Ratio",
    "latex": "\\frac{F_t}{W_t} = \\frac{e}{\\tan\\lambda} = \\frac{\\cos\\theta_n \\cos\\lambda - f\\sin\\lambda}{\\cos\\theta_n \\sin\\lambda + f\\cos\\lambda}",
    "fallbackHtml": "<span class=\"math-var\">Gear-to-Worm Tangential Force Ratio</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "gear tangential force (= worm Wa)"
      ],
      [
        "W<sub>t</sub>",
        "worm tangential force (= gear Fa)"
      ],
      [
        "e",
        "worm efficiency"
      ],
      [
        "θ<sub>n</sub>, λ, f",
        "normal pressure angle, lead angle, friction coeff."
      ]
    ]
  },
  {
    "id": "md-wg-theta-n",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Worm Pressure Angle Relation",
    "latex": "\\tan\\theta_n = \\tan\\theta \\cos\\lambda",
    "fallbackHtml": "<span class=\"math-var\">Worm Pressure Angle Relation</span>",
    "legend": [
      [
        "θ<sub>n</sub>",
        "normal pressure angle"
      ],
      [
        "θ",
        "axial/transverse pressure angle"
      ],
      [
        "λ",
        "lead angle"
      ]
    ]
  },
  {
    "id": "md-wg-eff",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Worm Gear Efficiency (General)",
    "latex": "e = \\frac{\\cos\\theta_n - f\\tan\\lambda}{\\cos\\theta_n + f\\cot\\lambda}",
    "fallbackHtml": "<span class=\"math-var\">Worm Gear Efficiency (General)</span>",
    "legend": [
      [
        "e",
        "worm gear efficiency (×100 for %)"
      ],
      [
        "θ<sub>n</sub>",
        "normal pressure angle"
      ],
      [
        "f",
        "sliding friction coefficient"
      ],
      [
        "λ",
        "lead angle"
      ]
    ]
  },
  {
    "id": "md-wg-eff-sq",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Worm Gear Efficiency (Square Thread)",
    "latex": "e = \\frac{1 - f\\tan\\lambda}{1 + f\\cot\\lambda}",
    "fallbackHtml": "<span class=\"math-var\">Worm Gear Efficiency (Square Thread)</span>",
    "legend": [
      [
        "e",
        "efficiency for square worm thread (θn = 0°)"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "λ",
        "lead angle"
      ]
    ]
  },
  {
    "id": "md-wg-eff-max",
    "subject": "machine-design",
    "topics": [
      "md-worm-gears"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Worm Lead Angle for Max Efficiency",
    "latex": "\\tan\\lambda = \\sqrt{1 + f^2} - f",
    "fallbackHtml": "<span class=\"math-var\">Worm Lead Angle for Max Efficiency</span>",
    "legend": [
      [
        "λ",
        "optimal lead angle maximizing efficiency"
      ],
      [
        "f",
        "coefficient of sliding friction"
      ]
    ]
  },
  {
    "id": "md-gt-tv",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Gear Train Value (TV)",
    "latex": "TV = \\frac{\\prod T_{\\text{driving}}}{\\prod T_{\\text{driven}}} = \\frac{1}{VR}",
    "fallbackHtml": "<span class=\"math-var\">Gear Train Value (TV)</span>",
    "legend": [
      [
        "TV",
        "train value (N_last / N_first)"
      ],
      [
        "T<sub>driving</sub>",
        "tooth counts of all driving gears"
      ],
      [
        "T<sub>driven</sub>",
        "tooth counts of all driven gears"
      ],
      [
        "VR",
        "velocity ratio (N_first / N_last)"
      ]
    ]
  },
  {
    "id": "md-gt-simple",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Simple Gear Train Velocity Ratio",
    "latex": "VR = \\frac{N_1}{N_2} = \\frac{T_2}{T_1} = \\frac{1}{TV}",
    "fallbackHtml": "<span class=\"math-var\">Simple Gear Train Velocity Ratio</span>",
    "legend": [
      [
        "VR",
        "velocity ratio (driver 1 to driven 2)"
      ],
      [
        "N<sub>1</sub>, N<sub>2</sub>",
        "driver and driven speeds (rpm)"
      ],
      [
        "T<sub>1</sub>, T<sub>2</sub>",
        "driver and driven tooth counts"
      ]
    ]
  },
  {
    "id": "md-gt-compound",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Compound Gear Train Velocity Ratio",
    "latex": "VR = \\frac{N_1}{N_2}\\cdot\\frac{N_3}{N_4}\\cdot\\frac{N_5}{N_6} = \\frac{T_2}{T_1}\\cdot\\frac{T_4}{T_3}\\cdot\\frac{T_6}{T_5}",
    "fallbackHtml": "<span class=\"math-var\">Compound Gear Train Velocity Ratio</span>",
    "legend": [
      [
        "VR",
        "overall velocity ratio"
      ],
      [
        "N<sub>1</sub>…N<sub>6</sub>",
        "stage speeds (N2 = N3, N4 = N5 on shared shafts)"
      ],
      [
        "T<sub>1</sub>, T<sub>3</sub>, T<sub>5</sub>",
        "driving gear teeth"
      ],
      [
        "T<sub>2</sub>, T<sub>4</sub>, T<sub>6</sub>",
        "driven gear teeth"
      ]
    ]
  },
  {
    "id": "md-gt-reverted",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Reverted Gear Train Velocity Ratio",
    "latex": "VR = \\frac{N_1}{N_2}\\cdot\\frac{N_3}{N_4} = \\frac{T_2}{T_1}\\cdot\\frac{T_4}{T_3}",
    "fallbackHtml": "<span class=\"math-var\">Reverted Gear Train Velocity Ratio</span>",
    "legend": [
      [
        "VR",
        "overall velocity ratio (coaxial input & output)"
      ],
      [
        "T<sub>1</sub>, T<sub>3</sub>",
        "driving gear teeth"
      ],
      [
        "T<sub>2</sub>, T<sub>4</sub>",
        "driven gear teeth"
      ]
    ]
  },
  {
    "id": "md-gt-roll-dn",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Pure Rolling Contact Speed Relation",
    "latex": "D_1 N_1 = D_2 N_2",
    "fallbackHtml": "<span class=\"math-var\">Pure Rolling Contact Speed Relation</span>",
    "legend": [
      [
        "D<sub>1</sub>, D<sub>2</sub>",
        "pitch (rolling) diameters"
      ],
      [
        "N<sub>1</sub>, N<sub>2</sub>",
        "rotational speeds (rpm)"
      ]
    ]
  },
  {
    "id": "md-gt-roll-cext",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "External Contact Center Distance",
    "latex": "C = \\frac{D_1 + D_2}{2}",
    "fallbackHtml": "<span class=\"math-var\">External Contact Center Distance</span>",
    "legend": [
      [
        "C",
        "center distance (external contact)"
      ],
      [
        "D<sub>1</sub>, D<sub>2</sub>",
        "rolling / pitch diameters"
      ]
    ]
  },
  {
    "id": "md-gt-roll-cint",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Internal Contact Center Distance",
    "latex": "C = \\frac{D_2 - D_1}{2}",
    "fallbackHtml": "<span class=\"math-var\">Internal Contact Center Distance</span>",
    "legend": [
      [
        "C",
        "center distance (internal contact)"
      ],
      [
        "D<sub>2</sub>",
        "outer internal ring diameter"
      ],
      [
        "D<sub>1</sub>",
        "inner pinion diameter"
      ]
    ]
  },
  {
    "id": "md-gt-ep-sun-ring",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Planetary Gear Train (Sun-Ring Relation)",
    "latex": "TV = \\frac{N_{\\text{sun}} - N_{\\text{carrier}}}{N_{\\text{ring}} - N_{\\text{carrier}}} = -\\frac{T_{\\text{ring}}}{T_{\\text{sun}}}",
    "fallbackHtml": "<span class=\"math-var\">Planetary Gear Train (Sun-Ring Relation)</span>",
    "legend": [
      [
        "TV",
        "relative train value (carrier held stationary)"
      ],
      [
        "N<sub>sun</sub>, N<sub>ring</sub>, N<sub>carrier</sub>",
        "signed speeds of sun, ring, and arm"
      ],
      [
        "T<sub>ring</sub>, T<sub>sun</sub>",
        "teeth on internal ring and central sun"
      ]
    ]
  },
  {
    "id": "md-gt-ep-sun-plan",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Planetary Gear Train (Sun-Planet Relation)",
    "latex": "\\frac{T_{\\text{planet}}}{T_{\\text{sun}}} = -\\frac{N_{\\text{sun}} - N_{\\text{carrier}}}{N_{\\text{planet}} - N_{\\text{carrier}}}",
    "fallbackHtml": "<span class=\"math-var\">Planetary Gear Train (Sun-Planet Relation)</span>",
    "legend": [
      [
        "T<sub>planet</sub>, T<sub>sun</sub>",
        "teeth on planet and sun gears"
      ],
      [
        "N<sub>sun</sub>, N<sub>planet</sub>, N<sub>carrier</sub>",
        "signed rotational speeds"
      ]
    ]
  },
  {
    "id": "md-gt-ep-vr1",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Planetary Overall Ratio (Ring Fixed)",
    "latex": "VR = \\frac{T_{\\text{sun}} + T_{\\text{ring}}}{T_{\\text{sun}}}",
    "fallbackHtml": "<span class=\"math-var\">Planetary Overall Ratio (Ring Fixed)</span>",
    "legend": [
      [
        "VR",
        "overall speed reduction (N_sun / N_carrier, range 2 to ∞)"
      ],
      [
        "T<sub>sun</sub>",
        "sun gear teeth"
      ],
      [
        "T<sub>ring</sub>",
        "ring gear teeth"
      ]
    ]
  },
  {
    "id": "md-gt-ep-vr2",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Planetary Overall Ratio (Sun Fixed)",
    "latex": "VR = \\frac{T_{\\text{sun}} + T_{\\text{ring}}}{T_{\\text{ring}}}",
    "fallbackHtml": "<span class=\"math-var\">Planetary Overall Ratio (Sun Fixed)</span>",
    "legend": [
      [
        "VR",
        "overall speed reduction (N_ring / N_carrier, range 1 to 2)"
      ],
      [
        "T<sub>sun</sub>",
        "sun gear teeth"
      ],
      [
        "T<sub>ring</sub>",
        "ring gear teeth"
      ]
    ]
  },
  {
    "id": "md-gt-ep-vr3",
    "subject": "machine-design",
    "topics": [
      "md-gear-trains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Planetary Overall Ratio (Carrier Fixed)",
    "latex": "VR = \\frac{T_{\\text{ring}}}{T_{\\text{sun}}}",
    "fallbackHtml": "<span class=\"math-var\">Planetary Overall Ratio (Carrier Fixed)</span>",
    "legend": [
      [
        "VR",
        "speed ratio magnitude (N_sun / N_ring, range 1 to ∞)"
      ],
      [
        "T<sub>ring</sub>, T<sub>sun</sub>",
        "ring and sun tooth counts"
      ]
    ]
  }
],
    notes: {
  "md-sg-pc": {
    "intuition": "Arc length measured along the pitch circle from a point on one tooth to the corresponding point on the next tooth.",
    "trap": "Mating gears MUST have the exact same circular pitch Pc (and diametral pitch Pd / module m)."
  },
  "md-sg-pd": {
    "intuition": "US/English measure of tooth size: LARGER Pd means SMALLER teeth (Pd · Pc = π).",
    "trap": "Never invert the relationship — a 12-pitch tooth is half the size of a 6-pitch tooth."
  },
  "md-sg-module": {
    "intuition": "SI reciprocal of diametral pitch: LARGER module m means LARGER teeth (m = 25.4 / Pd).",
    "trap": "Always enter D in millimeters so module m is in standard mm."
  },
  "md-sg-pc-ts": {
    "intuition": "One circular pitch equals one tooth thickness plus one adjacent tooth space.",
    "trap": "Without backlash, ts = tt = Pc / 2 = π / (2 Pd)."
  },
  "md-sg-backlash": {
    "intuition": "Small intentional play preventing tooth binding from thermal expansion and manufacturing tolerances.",
    "trap": "Backlash is measured along the pitch circle; radial clearance is measured at the tooth root."
  },
  "md-sg-clearance": {
    "intuition": "Radial gap between the top land of one gear tooth and the bottom land of the mating gear space.",
    "trap": "Whole depth equals a + d = 2a + c (working depth = 2a)."
  },
  "md-sg-center": {
    "intuition": "Use (+) for external meshing gears (opposite rotation) and (−) for internal ring-pinion mesh (same rotation).",
    "trap": "In terms of teeth: C = (Tg ± Tp) / (2 Pd) = m(Tg ± Tp) / 2."
  },
  "md-sg-ratio": {
    "intuition": "Smaller pinion turns faster in inverse proportion to its tooth count and pitch diameter.",
    "trap": "Watch the inverse index: Np/Ng has GEAR (g) in the numerator of teeth and diameter."
  },
  "md-sg-add": {
    "intuition": "Identical for both 14.5° and 20° full-depth (FD) involute teeth (for 20° stub teeth, a = 0.8/Pd).",
    "trap": "In metric units simply use a = 1.0 m."
  },
  "md-sg-ded": {
    "intuition": "Radial distance from pitch circle to root circle; includes addendum plus root clearance c.",
    "trap": "Notice 20° FD has deeper root clearance (0.25/Pd vs. 0.157/Pd for 14.5° FD) to accommodate a larger fillet radius."
  },
  "md-sg-wk": {
    "intuition": "Radial depth to which a mating tooth extends into the tooth space (2a = 2/Pd for standard full-depth gears).",
    "trap": "Does NOT include root clearance c (contrast with whole depth Wh = a + d)."
  },
  "md-sg-wh": {
    "intuition": "Full radial height of the gear tooth from root circle to addendum (outside) circle.",
    "trap": "Equals working depth plus clearance (2/Pd + c)."
  },
  "md-sg-tt-std": {
    "intuition": "Half of the circular pitch Pc (π/2 ≈ 1.5708) assuming zero backlash.",
    "trap": "In metric units: tt = πm / 2 = 1.5708 m."
  },
  "md-sg-cr-aoc": {
    "intuition": "Must always satisfy CR > 1 (ideally ≥ 1.2–1.4) so the next tooth pair engages before the current pair leaves contact.",
    "trap": "Equivalently CR = (Length of Line of Action) / Base Pitch (Pc cos θ)."
  },
  "md-sg-cr-dia": {
    "intuition": "Exact analytical contact ratio computed directly from gear and pinion outside/base diameters.",
    "trap": "Keep 2 in the denominator because diameters (not radii) are used inside the square roots."
  },
  "md-sg-db": {
    "intuition": "The involute tooth flank is generated by unwinding a taut string from this base circle.",
    "trap": "No involute profile exists inside the base circle — contact below Db causes interference."
  },
  "md-sg-do": {
    "intuition": "Outer tip-to-tip diameter of the gear blank: Do = (T + 2) / Pd = m(T + 2).",
    "trap": "Add 2a (both sides of diameter), NOT 1a."
  },
  "md-sg-angle-act": {
    "intuition": "Total angular rotation of a gear while one tooth remains in continuous contact with its mating tooth.",
    "trap": "Arc of contact equals pitch radius times δ (in radians)."
  },
  "md-sg-tp-min": {
    "intuition": "For a pinion meshing with a rack (G → ∞), reduces to 2 ac / sin²θ (18 teeth for 20° FD, 32 teeth for 14.5° FD).",
    "trap": "Always round UP to the next integer tooth count."
  },
  "md-sg-lewis": {
    "intuition": "Models a gear tooth as a parabolic cantilever beam carrying tangential load Ft at the tip.",
    "trap": "Check whether the table gives y or Y = πy! With Y (like 0.484 − 2.87/T), divide by Pd (no extra π)."
  },
  "md-sg-tooth-stress": {
    "intuition": "Foundation of the Lewis equation treating the tooth root as a rectangular section of width b and depth t.",
    "trap": "Always evaluate the weaker gear (smaller product Sas · Y) — usually the pinion if both use the same material."
  },
  "md-sg-y-145": {
    "intuition": "Empirical form factor for 14.5° full-depth involute teeth (plug directly into Ft = Sa b Y / Pd).",
    "trap": "Already includes π (since y = 0.124 − 0.684/T and π·0.124 = 0.39)."
  },
  "md-sg-y-20": {
    "intuition": "20° teeth have a wider root than 14.5° teeth, yielding higher Lewis form factor Y and greater beam strength.",
    "trap": "Already includes π (y = 0.154 − 0.912/T → Y = πy = 0.484 − 2.87/T)."
  },
  "md-sg-fr": {
    "intuition": "Acts radially toward the gear center; creates shaft bending and bearing loads without transmitting torque.",
    "trap": "Larger pressure angle θ strengthens the tooth root but increases radial bearing load Fr."
  },
  "md-sg-fn": {
    "intuition": "Total resultant force acting between meshing involute flanks along the pressure line.",
    "trap": "Always larger than Ft since Fn = Ft / cos θ."
  },
  "md-sg-sa-barth": {
    "intuition": "De-rates allowable static stress to account for dynamic tooth impact at pitch-line velocity v.",
    "trap": "When only Brinell hardness BHN is given for steel, estimate Su = 500(BHN) psi (or 3.45 BHN MPa)."
  },
  "md-sg-cv-ord": {
    "intuition": "Use for commercially / ordinarily cut spur gears running up to 2000 ft/min.",
    "trap": "v MUST be in ft/min (fpm); in SI (v in m/s), replace 600 with 3.05."
  },
  "md-sg-cv-acc": {
    "intuition": "Use for carefully/accurately cut gears (hobbed/shaped) running between 2000 and 4000 ft/min.",
    "trap": "In SI (v in m/s), replace 1200 with 6.1."
  },
  "md-sg-cv-prec": {
    "intuition": "Use for high-speed shaved or ground precision gears exceeding 4000 fpm.",
    "trap": "Take the SQUARE ROOT of pitch-line velocity v in fpm (in SI m/s, 5.56 / (5.56 + √v))."
  },
  "md-sg-power": {
    "intuition": "Standard English gear power relation (also P = Ft · v_fpm / 33000; if T is in in-lb, divide by 63025).",
    "trap": "Watch ft-lb (33000) vs. in-lb (63025 = 33000 × 12 / 2π)!"
  },
  "md-sg-ft-torque": {
    "intuition": "Equal and opposite on both mating gears: 2Tp / Dp = 2Tg / Dg.",
    "trap": "Match length units of T and D (in-lb with in., or N·mm with mm)."
  },
  "md-sg-buckingham": {
    "intuition": "More accurate than Barth: adds dynamic increment Fi to Ft for checking against endurance beam strength and wear.",
    "trap": "Strictly English units: Ft (lb), v (fpm), b (in.), C (lb/in.)."
  },
  "md-sg-emesh": {
    "intuition": "Ratio of driven output power to driver input power (typically 98–99% per spur gear pair).",
    "trap": "For multi-stage trains, overall efficiency is the product of individual mesh efficiencies."
  },
  "md-sg-tt-mod": {
    "intuition": "Adjusts pitch-circle arc thickness when cutting an enlarged (+) or undersized (−) outside diameter blank.",
    "trap": "Add for enlarged outside diameter, subtract for reduced outside diameter."
  },
  "md-sg-tc-std": {
    "intuition": "Straight chord across the tooth at the pitch circle measured by a gear-tooth vernier caliper.",
    "trap": "The angle inside sine is 90° / T (derived from half-tooth angle = 360° / (4T))."
  },
  "md-sg-tc-spec": {
    "intuition": "Taylor-series chord approximation when arc tooth thickness tt differs from standard Pc / 2.",
    "trap": "Requires arc thickness tt and pitch diameter D in identical length units."
  },
  "md-sg-ac": {
    "intuition": "Slightly taller than standard addendum a by the pitch-circle sagitta (tt² / 4D) so the vernier jaws hit the pitch circle.",
    "trap": "Always larger than standard addendum a."
  },
  "md-hg-pcn": {
    "intuition": "Pitch measured perpendicular to the slanted helical teeth; always smaller than transverse pitch Pc.",
    "trap": "Standard hob/cutter size matches the NORMAL plane (Pcn, Pdn), while center distance uses the TRANSVERSE plane."
  },
  "md-hg-cos-psi": {
    "intuition": "Since Pd · Pc = Pdn · Pcn = π, transverse diametral pitch Pd = Pdn cos ψ is SMALLER than normal Pdn.",
    "trap": "Watch which goes on top: Pd/Pdn = Pcn/Pc = cos ψ (inverted between circular and diametral!)."
  },
  "md-hg-pa-pc": {
    "intuition": "Rearrange as Pa = Pc / tan ψ to find axial pitch along the face width.",
    "trap": "To ensure continuous overlap across the face width, require face width b ≥ Pa."
  },
  "md-hg-sin-psi": {
    "intuition": "Right-triangle relation across one helical tooth pitch triangle (sides Pc, Pa, altitude Pcn).",
    "trap": "Check limits: as ψ → 0 (spur gear), Pa → ∞ and Pcn → Pc."
  },
  "md-hg-pa-pd": {
    "intuition": "Direct calculation of axial pitch from either transverse Pd or standard cutter pitch Pdn.",
    "trap": "Use tan ψ with Pd and sin ψ with Pdn."
  },
  "md-hg-theta-n": {
    "intuition": "Normal pressure angle θn is always slightly SMALLER than transverse pressure angle θ.",
    "trap": "Check carefully whether the problem states θ (transverse) or θn (normal) before computing Fr!"
  },
  "md-hg-fr-ft": {
    "intuition": "Uses the TRANSVERSE pressure angle θ (or equivalently Fr = Ft tan θn / cos ψ).",
    "trap": "Do NOT plug normal angle θn directly into Ft tan θ without dividing by cos ψ!"
  },
  "md-hg-fa-ft": {
    "intuition": "Slanted teeth push axially on shaft bearings; use herringbone/double-helical gears to cancel Fa.",
    "trap": "Larger helix angle ψ runs quieter but creates heavier axial bearing thrust."
  },
  "md-hg-fn": {
    "intuition": "3D vector resultant of the three mutually perpendicular helical gear force components.",
    "trap": "Equivalently Fn = Ft / (cos θn cos ψ)."
  },
  "md-hg-fr-fn": {
    "intuition": "Directly projects normal load Fn onto the radial axis using normal pressure angle θn.",
    "trap": "Here θn is the NORMAL pressure angle (contrast with Fr = Ft tan θ which uses transverse θ)."
  },
  "md-hg-fa-fn": {
    "intuition": "Projects Fn into the pitch plane (cos θn) and then along the shaft axis (sin ψ).",
    "trap": "Dividing Fa by Ft cancels Fn cos θn to recover Fa/Ft = tan ψ."
  },
  "md-hg-ft-fn": {
    "intuition": "Projects Fn into the pitch plane (cos θn) and then onto the transverse rotation plane (cos ψ).",
    "trap": "Rearrange as Fn = Ft / (cos θn cos ψ) when solving for total tooth load from shaft torque."
  },
  "md-hg-dia": {
    "intuition": "Equivalent to D = T / Pd since Pd = Pdn cos ψ (in metric SI: D = mn T / cos ψ).",
    "trap": "Dividing by cos ψ makes a helical gear LARGER in diameter than a spur gear of the same Pdn and tooth count T."
  },
  "md-hg-center": {
    "intuition": "Adjusting helix angle ψ lets helical gears fit exact non-standard center distances without backlash.",
    "trap": "Parallel-shaft external helical gears must have EQUAL helix angles and OPPOSITE hands (1 LH, 1 RH)."
  },
  "md-hg-add": {
    "intuition": "Tooth height proportions are standardized in the NORMAL plane (cutter plane) using Pdn.",
    "trap": "Use Pdn (normal), NOT transverse Pd, for addendum and whole depth."
  },
  "md-hg-wh": {
    "intuition": "Total tooth depth measured in the normal plane.",
    "trap": "Always paired with normal diametral pitch Pdn."
  },
  "md-hg-tn": {
    "intuition": "Half of normal circular pitch Pcn = π / Pdn.",
    "trap": "Transverse tooth thickness is larger: tt = tn / cos ψ."
  },
  "md-hg-do": {
    "intuition": "Pitch diameter plus twice the normal addendum.",
    "trap": "Do not use (T + 2)/Pdn directly — pitch diameter D includes the 1/cos ψ factor!"
  },
  "md-hg-lead": {
    "intuition": "Axial distance a single tooth helix would advance in one full turn around the pitch cylinder (also L = T · Pa).",
    "trap": "Notice cot ψ (NOT tan ψ): smaller helix angle ψ gives a longer, straighter lead."
  },
  "md-hg-overlap": {
    "intuition": "Helical overlap ratio equals (b tan ψ) / Pc = b / Pa; keep ≥ 1.0 (ideally ≥ 1.15) for smooth helical action.",
    "trap": "Without at least 1.0 overlap, the gear loses its continuous-contact quietness advantage."
  },
  "md-hg-bmin": {
    "intuition": "Sets Overlap = b tan ψ equal to one circular pitch Pc so a tooth enters mesh before its opposite end exits.",
    "trap": "In practice, design face width b ≥ 1.15 Pc / tan ψ (or ≥ 2 Pa for double-helical)."
  },
  "md-hg-te": {
    "intuition": "Use Te (NOT actual T) when looking up Lewis form factor Y for helical gear beam strength.",
    "trap": "CUBE the cosine (cos³ψ) — derived from curvature of the normal ellipse through the pitch cylinder."
  },
  "md-hg-buckingham": {
    "intuition": "Helical counterpart of Buckingham’s dynamic equation; the cos²ψ and cos ψ terms reduce impact increment Fi vs. spur gears.",
    "trap": "Strictly English units: Ft (lb), v (fpm), b (in.), C (lb/in.)."
  },
  "md-hg-power": {
    "intuition": "Only tangential component Ft transmits useful power; Fr and Fa do zero work.",
    "trap": "Ensure v is in ft/min (πDN/12) and T in ft-lb."
  },
  "md-bg-gam-p": {
    "intuition": "General pitch angle for any shaft angle θs; when θs = 90°, simplifies to tan γp = Tp / Tg = Dp / Dg.",
    "trap": "Note Np/Ng = Tg/Tp goes in the denominator for the PINION angle γp."
  },
  "md-bg-gam-g": {
    "intuition": "For standard 90° right-angle bevel gears, tan γg = Tg / Tp and γg = 90° − γp.",
    "trap": "Check that γp + γg = θs identically."
  },
  "md-bg-shaft-ang": {
    "intuition": "Sum of the two pitch cone half-angles equals the shaft intersection angle.",
    "trap": "For miter gears (1:1 ratio, 90° shafts), γp = γg = 45°."
  },
  "md-bg-speed-ang": {
    "intuition": "Follows directly from equal pitch-cone radius L = Dp/(2 sin γp) = Dg/(2 sin γg) and Dp Np = Dg Ng.",
    "trap": "Holds for ANY shaft angle θs, not just 90°."
  },
  "md-bg-cone-gen": {
    "intuition": "Slant distance from the pitch-cone apex to the outer (large) end of the bevel teeth.",
    "trap": "Always use LARGE-end pitch diameters Dp, Dg (not mean diameters Dm)."
  },
  "md-bg-cone-90": {
    "intuition": "Pythagorean shortcut strictly for right-angle (θs = 90°) bevel and miter gears.",
    "trap": "Divide each diameter by 2 BEFORE squaring (equivalently ½√(Dp² + Dg²))."
  },
  "md-bg-add-ang": {
    "intuition": "Small angle between the pitch cone and the outer tip (face) cone.",
    "trap": "Bevel proportions a, d, c are always defined at the LARGE end of the tooth."
  },
  "md-bg-ded-ang": {
    "intuition": "Small angle between the pitch cone and the root cone.",
    "trap": "Slightly larger than α_add because dedendum d includes root clearance c."
  },
  "md-bg-face-ang": {
    "intuition": "Angle used when turning the outer cone of the bevel gear blank on a lathe.",
    "trap": "Applies to either pinion or gear using its own pitch angle γ."
  },
  "md-bg-root-ang": {
    "intuition": "Angle at which the gear cutter travels along the root of the tooth space.",
    "trap": "Subtract α_ded from γ (contrast with face angle which ADDS α_add)."
  },
  "md-bg-dm": {
    "intuition": "Tooth forces are treated as concentrated at Dm when computing shaft and bearing loads.",
    "trap": "Notice it subtracts b sin γ (two halves of b/2 sin γ), NOT 2b sin γ (2b sin γ gives the SMALL-end pitch diameter)."
  },
  "md-bg-di": {
    "intuition": "Projects dedendum d radially inward perpendicular to the pitch cone (factor cos γ).",
    "trap": "Uses cos γ (NOT sin γ) because d is measured perpendicular to the pitch cone element."
  },
  "md-bg-do": {
    "intuition": "Maximum outer diameter of the bevel gear blank (always smaller than a spur gear’s D + 2a).",
    "trap": "For a 90° gear pair, note cos γp = sin γg."
  },
  "md-bg-ft": {
    "intuition": "Use mean diameter Dm (NOT large-end D) to find average tangential load for shaft/bearing reactions.",
    "trap": "Using large-end D instead of Dm underestimates the actual mean tangential force!"
  },
  "md-bg-fr": {
    "intuition": "For a 90° bevel pair, pinion radial force Fr,p equals gear axial thrust Fa,g!",
    "trap": "Uses cos γ for radial force and sin γ for axial thrust."
  },
  "md-bg-fa": {
    "intuition": "Straight bevel gears always push OUTWARD away from the cone apex, requiring thrust bearings.",
    "trap": "For a 90° pair, pinion axial thrust Fa,p equals gear radial force Fr,g."
  },
  "md-bg-fn": {
    "intuition": "3D vector magnitude of the three orthogonal bevel force components (equals Ft / cos θn).",
    "trap": "Notice separating component in the axial-radial plane is √(Fr² + Fa²) = Ft tan θn."
  },
  "md-bg-te": {
    "intuition": "Use Te (NOT actual T) to select Lewis form factor Y in bevel gear beam strength calculations.",
    "trap": "Bevel gears use 1/cos γ (1st power), whereas helical gears use 1/cos³ψ (3rd power)!"
  },
  "md-bg-rb": {
    "intuition": "Slant length of the back cone drawn perpendicular to the pitch cone at the large end.",
    "trap": "Bevel gear teeth behave like an equivalent spur gear of pitch radius Rb."
  },
  "md-bg-t-small": {
    "intuition": "Because bevel teeth taper linearly toward the cone apex, small-end dimensions scale by (L − b)/L.",
    "trap": "The ratio (L − b)/L is also the bevel factor in the bevel Lewis strength equation."
  },
  "md-bg-tch-lg": {
    "intuition": "Machinery’s Handbook vernier caliper thickness setting at the outer end of a bevel tooth.",
    "trap": "Identical series approximation to special-OD spur gear chordal thickness."
  },
  "md-bg-tch-sm": {
    "intuition": "Applies the chordal correction using the tapered small-end pitch diameter D − 2b sin γ.",
    "trap": "Note 2b sin γ here (small end), NOT b sin γ (midpoint Dm)."
  },
  "md-bg-ach-lg": {
    "intuition": "Caliper depth setting at the outer end; cos γ accounts for the back-cone virtual diameter D / cos γ.",
    "trap": "Notice cos γ sits in the NUMERATOR (since Rb = D / (2 cos γ) is in the denominator)."
  },
  "md-bg-ach-sm": {
    "intuition": "Vernier depth setting at the inner small end of the bevel tooth.",
    "trap": "Compute small-end addendum ast = a(L − b)/L first."
  },
  "md-bg-ast": {
    "intuition": "Linear taper scaling of addendum from cone distance L to inner distance (L − b).",
    "trap": "Never let b exceed L/3 or teeth become too thin and fragile at the small end."
  },
  "md-bg-bmax": {
    "intuition": "Compute both L/3 and 8/Pd (some standards use 10/Pd) and pick whichever value is SMALLER.",
    "trap": "Exceeding L/3 causes poor tooth taper and concentrates load on the large end."
  },
  "md-wg-pc": {
    "intuition": "For standard 90° non-intersecting shafts, the worm’s axial pitch Pa MUST equal the worm gear’s circular pitch Pc.",
    "trap": "Do not compute Pc using the worm diameter Dw — always use worm GEAR diameter Dg and teeth Tg."
  },
  "md-wg-pcn": {
    "intuition": "Distance measured perpendicular to the worm thread flanks.",
    "trap": "Note worm uses LEAD angle λ (measured from transverse plane), whereas helical gears use helix angle ψ (measured from shaft axis; λ = 90° − ψ)."
  },
  "md-wg-lead": {
    "intuition": "Single-start worm (n = 1) advances 1 pitch per turn; double-start (n = 2) advances 2 pitches per turn.",
    "trap": "Higher starts n give higher lead angle λ and better efficiency, at the expense of lower speed ratio VR."
  },
  "md-wg-lead-ang": {
    "intuition": "Slope angle of the unwrapped worm pitch-cylinder helix (rise L over circumference πDw).",
    "trap": "Uses WORM diameter Dw (not gear Dg) and LEAD L (not pitch Pa, unless single-threaded!)."
  },
  "md-wg-lead-compact": {
    "intuition": "Empirical proportioning guideline giving compact center distance for a target reduction ratio VR = Nw/Ng.",
    "trap": "Notice gear speed Ng is on top (Ng/Nw = 1/VR)."
  },
  "md-wg-vel-w": {
    "intuition": "Equals the pitch-line velocity of the mating worm gear (since L·Nw = π Dg Ng).",
    "trap": "Do not confuse axial thread advance v = L Nw with worm pitch-circle speed Vw = π Dw Nw or rubbing speed Vs = Vw / cos λ."
  },
  "md-wg-vel-g": {
    "intuition": "Peripheral speed at the worm gear pitch circle (divide by 12 for fpm if Dg is in inches and Ng in rpm).",
    "trap": "Output power equals Ft · v (gear tangential force × gear pitch-line velocity)."
  },
  "md-wg-center-dia": {
    "intuition": "Shortest perpendicular distance between the worm shaft axis and the worm gear shaft axis.",
    "trap": "Matches external mesh geometry along the common perpendicular line."
  },
  "md-wg-center-vr": {
    "intuition": "Derived directly from Dw = L cot λ / π and Dg = L · VR / π.",
    "trap": "Handy when pitch diameters Dw and Dg are not yet chosen."
  },
  "md-wg-center-agma": {
    "intuition": "Rearranged form of AGMA standard worm diameter Dw ≈ C^0.875 / 2.2 (with C and Dw in inches).",
    "trap": "Strictly English units (inches) for the (2.2 Dw)^(8/7) expression."
  },
  "md-wg-vr": {
    "intuition": "Achieves huge single-stage reductions (10:1 to 100:1) compactly.",
    "trap": "NEVER compute VR = Dg / Dw for worm gears! Velocity ratio depends on teeth/lead, NOT diameter ratio."
  },
  "md-wg-hp-agma": {
    "intuition": "Quick AGMA thermal/wear capacity estimate for enclosed worm speed reducers.",
    "trap": "C MUST be in INCHES and worm speed ≤ 2000 rpm."
  },
  "md-wg-pf": {
    "intuition": "Sliding contact makes worm heat dissipation critical — cooling fins or oil sumps must reject Pf.",
    "trap": "Convert efficiency % to decimal (e.g. 0.78) before multiplying."
  },
  "md-wg-pg": {
    "intuition": "Output power equals input power times worm-gear efficiency.",
    "trap": "Because worm friction is substantial, never assume Pg = Pw."
  },
  "md-wg-wt-torque": {
    "intuition": "Action-reaction for 90° shafts: worm Wt = gear axial Fa, worm axial Wa = gear tangential Ft, and Ws = Fs.",
    "trap": "Remember worm Wt drives the gear AXIALLY, while worm axial thrust Wa turns the gear (Ft)!"
  },
  "md-wg-wt-wn": {
    "intuition": "Combines thread-wedge reaction and sliding friction resisting worm rotation.",
    "trap": "Valid when the WORM drives the gear."
  },
  "md-wg-wa-wn": {
    "intuition": "Drives the mating worm gear tangentially (Ft = Wa).",
    "trap": "Notice the MINUS sign on the friction term f sin λ."
  },
  "md-wg-ws-wn": {
    "intuition": "Pushes the worm and worm gear shafts radially apart (Ws = Fs).",
    "trap": "Independent of sliding friction f."
  },
  "md-wg-ws-wt": {
    "intuition": "Eliminates Wn directly so you can compute radial load straight from worm torque (Wt = 2T/Dw).",
    "trap": "Watch signs in denominator: (+) when worm drives."
  },
  "md-wg-wn-res": {
    "intuition": "Total resultant force magnitude including friction component (note WN = Wn √(1 + f²)).",
    "trap": "Combines all three orthogonal force components on the worm."
  },
  "md-wg-ft-wt": {
    "intuition": "Quick bridge between worm torque and gear torque since Ft = Wa.",
    "trap": "Because λ is small, Ft is usually much larger than Wt."
  },
  "md-wg-theta-n": {
    "intuition": "Converts between axial worm thread angle θ and normal pressure angle θn.",
    "trap": "For small lead angles (λ < 10°), θn ≈ θ."
  },
  "md-wg-eff": {
    "intuition": "Self-locking occurs when e < 50% (roughly tan λ < f / cos θn — gear cannot back-drive the worm).",
    "trap": "Remember cot λ = 1 / tan λ in the denominator!"
  },
  "md-wg-eff-sq": {
    "intuition": "Special case of general worm efficiency with cos 0° = 1.",
    "trap": "Only valid when normal pressure angle θn = 0°."
  },
  "md-wg-eff-max": {
    "intuition": "Peaks around λ ≈ 42°–45° for typical friction f ≈ 0.03–0.08 (exact maximum for square threads).",
    "trap": "Practical power worms usually sit at λ = 15°–35° because efficiency flattens out above 30°."
  },
  "md-gt-tv": {
    "intuition": "Train value is Output Speed / Input Speed — the exact reciprocal of Velocity Ratio VR.",
    "trap": "NEVER flip TV and VR: TV = Driving / Driven = N_out / N_in; VR = Driven / Driving = N_in / N_out."
  },
  "md-gt-simple": {
    "intuition": "One gear per shaft; any intermediate idler gears cancel out of VR and only change rotation direction.",
    "trap": "Adding one idler makes input and output rotate in the SAME direction without changing speed ratio."
  },
  "md-gt-compound": {
    "intuition": "Two rigidly keyed gears share each intermediate shaft (N2 = N3), multiplying stage ratios together for compact high reduction.",
    "trap": "Because N2 = N3 and N4 = N5, the speed product telescopes cleanly to N1 / N6."
  },
  "md-gt-reverted": {
    "intuition": "Input shaft 1 and output shaft 4 are coaxial, requiring equal center distances: (D1 + D2)/2 = (D3 + D4)/2.",
    "trap": "If all four gears share the same module/Pd, enforce T1 + T2 = T3 + T4!"
  },
  "md-gt-roll-dn": {
    "intuition": "No slip at the pitch point requires identical peripheral velocities π D1 N1 = π D2 N2 (VR = N1/N2 = D2/D1).",
    "trap": "Applies to friction rollers as well as pitch circles of meshing gears."
  },
  "md-gt-roll-cext": {
    "intuition": "External rolling wheels or external spur gears always rotate in OPPOSITE directions.",
    "trap": "Sum of radii R1 + R2."
  },
  "md-gt-roll-cint": {
    "intuition": "Internal contact wheels/gears always rotate in the SAME direction.",
    "trap": "Subtract smaller inner diameter D1 from larger ring diameter D2."
  },
  "md-gt-ep-sun-ring": {
    "intuition": "Master Willis equation for simple epicyclic trains; negative sign reflects opposite relative rotation of sun and ring.",
    "trap": "Use consistent +/- signs for CW/CCW speeds; remember geometry constraint Tring = Tsun + 2 Tplanet!"
  },
  "md-gt-ep-sun-plan": {
    "intuition": "Relative to the carrier arm, the external sun and planet mesh in opposite directions (negative sign).",
    "trap": "Always subtract N_carrier from BOTH numerator and denominator speeds."
  },
  "md-gt-ep-vr1": {
    "intuition": "Ring held stationary (N_ring = 0), sun drives, carrier outputs in the SAME direction with high reduction (> 2).",
    "trap": "Substitute N_ring = 0 into the sun-ring Willis equation to verify this instantly."
  },
  "md-gt-ep-vr2": {
    "intuition": "Sun held stationary (N_sun = 0), ring drives, carrier outputs in the SAME direction with modest reduction (1 < VR < 2).",
    "trap": "Notice Tring sits in the denominator here (smaller ratio than ring-fixed)."
  },
  "md-gt-ep-vr3": {
    "intuition": "Carrier locked (N_carrier = 0): behaves as a simple reversing star train where sun and ring turn in OPPOSITE directions.",
    "trap": "Because planets act purely as idlers here, output reverses direction (signed ratio = −Tring / Tsun)."
  }
}
  });
})();
