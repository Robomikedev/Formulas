// Machine Design & Allied Subjects — Batch 1 (Pages 1-4: Materials, Strength, Mechanics, Simple Machines)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'machine-design',
    topics: [
  {
    "id": "md-materials",
    "name": "Engineering Materials",
    "group": "Materials & Mechanics"
  },
  {
    "id": "md-strength",
    "name": "Strength of Materials",
    "group": "Materials & Mechanics"
  },
  {
    "id": "md-columns",
    "name": "Columns",
    "group": "Materials & Mechanics"
  },
  {
    "id": "md-mechanics",
    "name": "Engineering Mechanics",
    "group": "Materials & Mechanics"
  },
  {
    "id": "md-simple-machines",
    "name": "Simple Machines",
    "group": "Materials & Mechanics"
  }
],
    topicVisuals: {
  "md-materials": {
    "tint": "tint-indigo",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"7,32 7,8\"/><polyline points=\"7,32 34,32\"/><path d=\"M 7,32 L 16,15 Q 23,11 32,18\"/></svg>"
  },
  "md-strength": {
    "tint": "tint-rose",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><rect x=\"11\" y=\"15\" width=\"18\" height=\"10\" rx=\"2\"/><line x1=\"4\" y1=\"20\" x2=\"11\" y2=\"20\"/><line x1=\"29\" y1=\"20\" x2=\"36\" y2=\"20\"/><polyline points=\"7,17 4,20 7,23\"/><polyline points=\"33,17 36,20 33,23\"/></svg>"
  },
  "md-mechanics": {
    "tint": "tint-mint",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"8\" y1=\"30\" x2=\"31\" y2=\"11\"/><polyline points=\"24,11 31,11 30,18\"/><line x1=\"8\" y1=\"30\" x2=\"31\" y2=\"30\" stroke-dasharray=\"3 3\"/><line x1=\"8\" y1=\"30\" x2=\"8\" y2=\"12\" stroke-dasharray=\"3 3\"/></svg>"
  },
  "md-simple-machines": {
    "tint": "tint-amber",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linejoin=\"round\"><polygon points=\"6,31 34,31 34,13\"/><rect x=\"17\" y=\"18\" width=\"8\" height=\"6\" transform=\"rotate(-33 21 21)\"/></svg>"
  }
},
    formulas: [
  {
    "id": "md-mat-poisson",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Poisson's Ratio",
    "latex": "\\nu = \\frac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{axial}}} = \\frac{\\Delta D / D_o}{\\delta / L_o}",
    "fallbackHtml": "<span class=\"math-var\">Poisson's Ratio</span>",
    "legend": [
      [
        "ν",
        "Poisson's ratio"
      ],
      [
        "ε<sub>lat</sub>, ε<sub>axial</sub>",
        "lateral and axial strain"
      ],
      [
        "ΔD, D<sub>o</sub>",
        "diameter change and original diameter"
      ],
      [
        "δ, L<sub>o</sub>",
        "elongation and original length"
      ]
    ]
  },
  {
    "id": "md-mat-resilience-sy",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Modulus of Resilience (Yield Strain)",
    "latex": "U_R = \\frac{1}{2} S_y \\varepsilon_y",
    "fallbackHtml": "<span class=\"math-var\">Modulus of Resilience (Yield Strain)</span>",
    "legend": [
      [
        "U<sub>R</sub>",
        "modulus of resilience (elastic energy/volume)"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ],
      [
        "ε<sub>y</sub>",
        "yield strain"
      ]
    ]
  },
  {
    "id": "md-mat-resilience-e",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Modulus of Resilience (from E)",
    "latex": "U_R = \\frac{S_y^2}{2E}",
    "fallbackHtml": "<span class=\"math-var\">Modulus of Resilience (from E)</span>",
    "legend": [
      [
        "U<sub>R</sub>",
        "modulus of resilience"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ],
      [
        "E",
        "modulus of elasticity"
      ]
    ]
  },
  {
    "id": "md-mat-strain-energy",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Strain Energy per Unit Volume",
    "latex": "U = \\int_0^{\\varepsilon_{\\text{final}}} \\sigma \\, d\\varepsilon",
    "fallbackHtml": "<span class=\"math-var\">Strain Energy per Unit Volume</span>",
    "legend": [
      [
        "U",
        "strain energy per unit volume (internal work / AL)"
      ],
      [
        "σ",
        "tensile stress"
      ],
      [
        "ε",
        "axial strain"
      ]
    ]
  },
  {
    "id": "md-mat-cutting-hardness",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Cutting Hardness",
    "latex": "C_H = \\frac{F}{b t}",
    "fallbackHtml": "<span class=\"math-var\">Cutting Hardness</span>",
    "legend": [
      [
        "C<sub>H</sub>",
        "cutting hardness"
      ],
      [
        "F",
        "cutting force"
      ],
      [
        "b",
        "chip width"
      ],
      [
        "t",
        "chip thickness"
      ]
    ]
  },
  {
    "id": "md-mat-notch-sensitivity",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Fatigue Notch Sensitivity",
    "latex": "q = \\frac{K_f - 1}{K_t - 1}",
    "fallbackHtml": "<span class=\"math-var\">Fatigue Notch Sensitivity</span>",
    "legend": [
      [
        "q",
        "fatigue notch sensitivity (0 ≤ q ≤ 1)"
      ],
      [
        "K<sub>f</sub>",
        "fatigue notch factor"
      ],
      [
        "K<sub>t</sub>",
        "theoretical stress concentration factor"
      ]
    ]
  },
  {
    "id": "md-mat-su-bhn-si",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Ultimate Strength from BHN (SI)",
    "latex": "S_u = 3.45\\,(\\text{BHN})",
    "fallbackHtml": "<span class=\"math-var\">Ultimate Strength from BHN (SI)</span>",
    "legend": [
      [
        "S<sub>u</sub>",
        "ultimate tensile strength (MPa)"
      ],
      [
        "BHN",
        "Brinell hardness number"
      ]
    ]
  },
  {
    "id": "md-mat-su-bhn-en",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Ultimate Strength from BHN (English)",
    "latex": "S_u = 500\\,(\\text{BHN})",
    "fallbackHtml": "<span class=\"math-var\">Ultimate Strength from BHN (English)</span>",
    "legend": [
      [
        "S<sub>u</sub>",
        "ultimate tensile strength (psi)"
      ],
      [
        "BHN",
        "Brinell hardness number"
      ]
    ]
  },
  {
    "id": "md-mat-bhn",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Brinell Hardness Number (BHN)",
    "latex": "\\text{BHN} = \\frac{2P}{\\pi D \\left(D - \\sqrt{D^2 - d^2}\\right)}",
    "fallbackHtml": "<span class=\"math-var\">Brinell Hardness Number (BHN)</span>",
    "legend": [
      [
        "BHN",
        "Brinell hardness number (kgf/mm²)"
      ],
      [
        "P",
        "indenter load (kgf)"
      ],
      [
        "D",
        "ball indenter diameter (mm)"
      ],
      [
        "d",
        "indentation diameter (mm)"
      ]
    ]
  },
  {
    "id": "md-mat-rhn",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rockwell Hardness Number (RHN)",
    "latex": "\\text{RHN} = C_1 - C_2 t",
    "fallbackHtml": "<span class=\"math-var\">Rockwell Hardness Number (RHN)</span>",
    "legend": [
      [
        "RHN",
        "Rockwell hardness number"
      ],
      [
        "C<sub>1</sub>, C<sub>2</sub>",
        "scale constants"
      ],
      [
        "t",
        "permanent indentation depth (mm)"
      ]
    ]
  },
  {
    "id": "md-mat-vhn",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Vickers Hardness Number (VHN)",
    "latex": "\\text{VHN} = \\frac{1.854\\,P}{d_1^2}",
    "fallbackHtml": "<span class=\"math-var\">Vickers Hardness Number (VHN)</span>",
    "legend": [
      [
        "VHN",
        "Vickers hardness number (kgf/mm²)"
      ],
      [
        "P",
        "indenter load (kgf)"
      ],
      [
        "d<sub>1</sub>",
        "mean diagonal of square indent (mm)"
      ]
    ]
  },
  {
    "id": "md-mat-mhn",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Meyer Hardness Number (MHN)",
    "latex": "\\text{MHN} = \\frac{4P}{\\pi d^2}",
    "fallbackHtml": "<span class=\"math-var\">Meyer Hardness Number (MHN)</span>",
    "legend": [
      [
        "MHN",
        "Meyer hardness number (kgf/mm²)"
      ],
      [
        "P",
        "indenter load (kgf)"
      ],
      [
        "d",
        "indentation diameter (mm)"
      ]
    ]
  },
  {
    "id": "md-mat-mvhn",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Meyer-Vickers Hardness Number (MVHN)",
    "latex": "\\text{MVHN} = \\frac{2P}{d_1^2}",
    "fallbackHtml": "<span class=\"math-var\">Meyer-Vickers Hardness Number (MVHN)</span>",
    "legend": [
      [
        "MVHN",
        "Meyer-Vickers hardness number (kgf/mm²)"
      ],
      [
        "P",
        "indenter load (kgf)"
      ],
      [
        "d<sub>1</sub>",
        "mean diagonal of square indent (mm)"
      ]
    ]
  },
  {
    "id": "md-mat-khn",
    "subject": "machine-design",
    "topics": [
      "md-materials"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knoop Hardness Number (KHN)",
    "latex": "\\text{KHN} = \\frac{14.2\\,P}{L^2}",
    "fallbackHtml": "<span class=\"math-var\">Knoop Hardness Number (KHN)</span>",
    "legend": [
      [
        "KHN",
        "Knoop hardness number (kgf/mm²)"
      ],
      [
        "P",
        "indenter load (kgf)"
      ],
      [
        "L",
        "long diagonal of indent (mm)"
      ]
    ]
  },
  {
    "id": "md-str-normal-stress",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Axial Normal Stress",
    "latex": "\\sigma = \\frac{P}{A}",
    "fallbackHtml": "<span class=\"math-var\">Axial Normal Stress</span>",
    "legend": [
      [
        "σ",
        "normal stress (tension or compression)"
      ],
      [
        "P",
        "axial load / force"
      ],
      [
        "A",
        "cross-sectional area"
      ]
    ]
  },
  {
    "id": "md-str-normal-strain",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Unit Axial Strain",
    "latex": "\\varepsilon = \\frac{\\delta}{L}",
    "fallbackHtml": "<span class=\"math-var\">Unit Axial Strain</span>",
    "legend": [
      [
        "ε",
        "normal (unit) strain (dimensionless)"
      ],
      [
        "δ",
        "total elongation or shortening"
      ],
      [
        "L",
        "original length"
      ]
    ]
  },
  {
    "id": "md-str-axial-def",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Axial Deformation (Hooke's Law)",
    "latex": "\\delta = \\frac{PL}{AE}",
    "fallbackHtml": "<span class=\"math-var\">Axial Deformation (Hooke's Law)</span>",
    "legend": [
      [
        "δ",
        "axial elongation / contraction"
      ],
      [
        "P",
        "axial force"
      ],
      [
        "L",
        "member length"
      ],
      [
        "A",
        "cross-sectional area"
      ],
      [
        "E",
        "modulus of elasticity"
      ]
    ]
  },
  {
    "id": "md-str-shear-def",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Shear Deformation",
    "latex": "\\delta = \\frac{PL}{AG}",
    "fallbackHtml": "<span class=\"math-var\">Shear Deformation</span>",
    "legend": [
      [
        "δ",
        "shear displacement"
      ],
      [
        "P",
        "shear force"
      ],
      [
        "L",
        "height / thickness sheared"
      ],
      [
        "A",
        "sheared area"
      ],
      [
        "G",
        "modulus of rigidity"
      ]
    ]
  },
  {
    "id": "md-str-shear-modulus",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Modulus of Rigidity (Shear Modulus)",
    "latex": "G = \\frac{E}{2(1 + \\nu)}",
    "fallbackHtml": "<span class=\"math-var\">Modulus of Rigidity (Shear Modulus)</span>",
    "legend": [
      [
        "G",
        "modulus of rigidity (shear modulus)"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "ν",
        "Poisson's ratio (≈ 0.25–0.30 for metals)"
      ]
    ]
  },
  {
    "id": "md-str-single-shear",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Direct Shear Stress",
    "latex": "\\tau = \\frac{P}{A}",
    "fallbackHtml": "<span class=\"math-var\">Direct Shear Stress</span>",
    "legend": [
      [
        "τ",
        "average shear stress"
      ],
      [
        "P",
        "shear force"
      ],
      [
        "A",
        "sheared cross-sectional area"
      ]
    ]
  },
  {
    "id": "md-str-double-shear-area",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Double Shear Area",
    "latex": "A = 2\\left(\\frac{\\pi}{4} d^2\\right)",
    "fallbackHtml": "<span class=\"math-var\">Double Shear Area</span>",
    "legend": [
      [
        "A",
        "total sheared area"
      ],
      [
        "d",
        "pin or bolt diameter"
      ]
    ]
  },
  {
    "id": "md-str-punching-area",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Punching Shear Area (Round Hole)",
    "latex": "A = \\pi d t",
    "fallbackHtml": "<span class=\"math-var\">Punching Shear Area (Round Hole)</span>",
    "legend": [
      [
        "A",
        "punched shear surface area"
      ],
      [
        "d",
        "hole diameter"
      ],
      [
        "t",
        "plate thickness"
      ]
    ]
  },
  {
    "id": "md-str-bearing-stress",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bearing (Contact) Stress",
    "latex": "\\sigma_c = \\frac{P}{d t}",
    "fallbackHtml": "<span class=\"math-var\">Bearing (Contact) Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "bearing (crushing) stress"
      ],
      [
        "P",
        "transmitted load"
      ],
      [
        "d",
        "pin or hole diameter"
      ],
      [
        "t",
        "plate thickness"
      ]
    ]
  },
  {
    "id": "md-str-bolt-shear",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bolt / Rivet Group Shear Stress",
    "latex": "\\tau = \\frac{F_s}{n\\, n_s\\, A_s}",
    "fallbackHtml": "<span class=\"math-var\">Bolt / Rivet Group Shear Stress</span>",
    "legend": [
      [
        "τ",
        "shear stress per bolt/rivet"
      ],
      [
        "F<sub>s</sub>",
        "total shear force"
      ],
      [
        "n",
        "number of bolts or rivets"
      ],
      [
        "n<sub>s</sub>",
        "shear planes per bolt (1 single, 2 double)"
      ],
      [
        "A<sub>s</sub>",
        "cross-sectional area per bolt"
      ]
    ]
  },
  {
    "id": "md-str-torsion-general",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Torsional Shear Stress (General)",
    "latex": "\\tau = \\frac{Tc}{J}",
    "fallbackHtml": "<span class=\"math-var\">Torsional Shear Stress (General)</span>",
    "legend": [
      [
        "τ",
        "torsional shear stress"
      ],
      [
        "T",
        "applied torque"
      ],
      [
        "c",
        "radial distance to outer fiber (D/2)"
      ],
      [
        "J",
        "polar moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-torsion-solid",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Torsional Stress (Solid Circular Shaft)",
    "latex": "\\tau = \\frac{16T}{\\pi D^3}",
    "fallbackHtml": "<span class=\"math-var\">Torsional Stress (Solid Circular Shaft)</span>",
    "legend": [
      [
        "τ",
        "maximum torsional shear stress"
      ],
      [
        "T",
        "torque"
      ],
      [
        "D",
        "solid shaft diameter"
      ]
    ]
  },
  {
    "id": "md-str-polar-solid",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Polar Moment of Inertia (Solid Circle)",
    "latex": "J = \\frac{\\pi}{32} D^4",
    "fallbackHtml": "<span class=\"math-var\">Polar Moment of Inertia (Solid Circle)</span>",
    "legend": [
      [
        "J",
        "polar moment of inertia"
      ],
      [
        "D",
        "solid shaft diameter"
      ]
    ]
  },
  {
    "id": "md-str-torsion-hollow",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Torsional Stress (Hollow Circular Shaft)",
    "latex": "\\tau = \\frac{16 T D_o}{\\pi (D_o^4 - D_i^4)}",
    "fallbackHtml": "<span class=\"math-var\">Torsional Stress (Hollow Circular Shaft)</span>",
    "legend": [
      [
        "τ",
        "maximum outer-fiber shear stress"
      ],
      [
        "T",
        "torque"
      ],
      [
        "D<sub>o</sub>",
        "outside diameter"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ]
    ]
  },
  {
    "id": "md-str-polar-hollow",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Polar Moment of Inertia (Hollow Circle)",
    "latex": "J = \\frac{\\pi}{32}(D_o^4 - D_i^4)",
    "fallbackHtml": "<span class=\"math-var\">Polar Moment of Inertia (Hollow Circle)</span>",
    "legend": [
      [
        "J",
        "polar moment of inertia"
      ],
      [
        "D<sub>o</sub>",
        "outside diameter"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ]
    ]
  },
  {
    "id": "md-str-angle-twist",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Angle of Twist",
    "latex": "\\theta = \\frac{TL}{JG}",
    "fallbackHtml": "<span class=\"math-var\">Angle of Twist</span>",
    "legend": [
      [
        "θ",
        "angle of twist (radians)"
      ],
      [
        "T",
        "torque"
      ],
      [
        "L",
        "shaft length"
      ],
      [
        "J",
        "polar moment of inertia"
      ],
      [
        "G",
        "modulus of rigidity"
      ]
    ]
  },
  {
    "id": "md-str-shaft-power",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Power Transmitted by a Rotating Shaft",
    "latex": "P = 2\\pi T N",
    "fallbackHtml": "<span class=\"math-var\">Power Transmitted by a Rotating Shaft</span>",
    "legend": [
      [
        "P",
        "power transmitted (W when T in N·m, N in rev/s)"
      ],
      [
        "T",
        "torque"
      ],
      [
        "N",
        "rotational speed (rev/s)"
      ]
    ]
  },
  {
    "id": "md-str-flexure",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flexure Formula (Bending Stress)",
    "latex": "\\sigma_b = \\frac{Mc}{I}",
    "fallbackHtml": "<span class=\"math-var\">Flexure Formula (Bending Stress)</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "bending (flexural) normal stress"
      ],
      [
        "M",
        "internal bending moment"
      ],
      [
        "c",
        "distance from neutral axis to outer fiber"
      ],
      [
        "I",
        "centroidal moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-bending-solid",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bending Stress (Solid Round Shaft)",
    "latex": "\\sigma_b = \\frac{32M}{\\pi D^3}",
    "fallbackHtml": "<span class=\"math-var\">Bending Stress (Solid Round Shaft)</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "maximum bending stress"
      ],
      [
        "M",
        "bending moment"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-str-bending-hollow",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bending Stress (Hollow Round Shaft)",
    "latex": "\\sigma_b = \\frac{32 M D_o}{\\pi (D_o^4 - D_i^4)}",
    "fallbackHtml": "<span class=\"math-var\">Bending Stress (Hollow Round Shaft)</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "maximum outer-fiber bending stress"
      ],
      [
        "M",
        "bending moment"
      ],
      [
        "D<sub>o</sub>",
        "outside diameter"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ]
    ]
  },
  {
    "id": "md-str-bending-rect",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bending Stress (Rectangular Section)",
    "latex": "\\sigma_b = \\frac{M}{Z} = \\frac{6M}{b h^2}",
    "fallbackHtml": "<span class=\"math-var\">Bending Stress (Rectangular Section)</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "maximum bending stress"
      ],
      [
        "M",
        "bending moment"
      ],
      [
        "Z",
        "section modulus (I / c)"
      ],
      [
        "b",
        "section width"
      ],
      [
        "h",
        "section depth (parallel to load)"
      ]
    ]
  },
  {
    "id": "md-str-beam-cant-c-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Cantilever Max Moment (End Load)",
    "latex": "M_{\\max} = PL",
    "fallbackHtml": "<span class=\"math-var\">Cantilever Max Moment (End Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "maximum bending moment (at fixed wall)"
      ],
      [
        "P",
        "concentrated end load"
      ],
      [
        "L",
        "beam length"
      ]
    ]
  },
  {
    "id": "md-str-beam-cant-c-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cantilever Max Deflection (End Load)",
    "latex": "\\delta_{\\max} = \\frac{PL^3}{3EI}",
    "fallbackHtml": "<span class=\"math-var\">Cantilever Max Deflection (End Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection (at free end)"
      ],
      [
        "P",
        "concentrated end load"
      ],
      [
        "L",
        "beam length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-beam-cant-d-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Cantilever Max Moment (Uniform Load)",
    "latex": "M_{\\max} = \\frac{wL^2}{2}",
    "fallbackHtml": "<span class=\"math-var\">Cantilever Max Moment (Uniform Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "maximum bending moment (at wall)"
      ],
      [
        "w",
        "uniformly distributed load per unit length"
      ],
      [
        "L",
        "beam length"
      ]
    ]
  },
  {
    "id": "md-str-beam-cant-d-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cantilever Max Deflection (Uniform Load)",
    "latex": "\\delta_{\\max} = \\frac{wL^4}{8EI}",
    "fallbackHtml": "<span class=\"math-var\">Cantilever Max Deflection (Uniform Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection (at free end)"
      ],
      [
        "w",
        "uniform load per unit length"
      ],
      [
        "L",
        "beam length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-beam-cant-v-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Cantilever Max Moment (Triangular Load)",
    "latex": "M_{\\max} = \\frac{wL^2}{6}",
    "fallbackHtml": "<span class=\"math-var\">Cantilever Max Moment (Triangular Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "maximum bending moment (at wall)"
      ],
      [
        "w",
        "max load intensity at fixed end"
      ],
      [
        "L",
        "beam length"
      ]
    ]
  },
  {
    "id": "md-str-beam-cant-v-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cantilever Max Deflection (Triangular Load)",
    "latex": "\\delta_{\\max} = \\frac{wL^4}{30EI}",
    "fallbackHtml": "<span class=\"math-var\">Cantilever Max Deflection (Triangular Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection (at free end)"
      ],
      [
        "w",
        "max triangular load intensity at wall"
      ],
      [
        "L",
        "beam length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-beam-ss-c-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Simply Supported Max Moment (Midspan Load)",
    "latex": "M_{\\max} = \\frac{PL}{4}",
    "fallbackHtml": "<span class=\"math-var\">Simply Supported Max Moment (Midspan Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "maximum moment (at midspan)"
      ],
      [
        "P",
        "concentrated midspan load"
      ],
      [
        "L",
        "span length"
      ]
    ]
  },
  {
    "id": "md-str-beam-ss-c-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Simply Supported Max Deflection (Midspan Load)",
    "latex": "\\delta_{\\max} = \\frac{PL^3}{48EI}",
    "fallbackHtml": "<span class=\"math-var\">Simply Supported Max Deflection (Midspan Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection (at midspan)"
      ],
      [
        "P",
        "concentrated midspan load"
      ],
      [
        "L",
        "span length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-beam-ss-d-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Simply Supported Max Moment (Uniform Load)",
    "latex": "M_{\\max} = \\frac{wL^2}{8}",
    "fallbackHtml": "<span class=\"math-var\">Simply Supported Max Moment (Uniform Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "maximum moment (at midspan)"
      ],
      [
        "w",
        "uniform load per unit length"
      ],
      [
        "L",
        "span length"
      ]
    ]
  },
  {
    "id": "md-str-beam-ss-d-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Simply Supported Max Deflection (Uniform Load)",
    "latex": "\\delta_{\\max} = \\frac{5wL^4}{384EI}",
    "fallbackHtml": "<span class=\"math-var\">Simply Supported Max Deflection (Uniform Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection (at midspan)"
      ],
      [
        "w",
        "uniform load per unit length"
      ],
      [
        "L",
        "span length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-beam-ss-v-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Simply Supported Max Moment (Triangular Load)",
    "latex": "M_{\\max} = \\frac{wL^2}{9\\sqrt{3}}",
    "fallbackHtml": "<span class=\"math-var\">Simply Supported Max Moment (Triangular Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "maximum moment (at x = L/√3 from light end)"
      ],
      [
        "w",
        "max triangular load intensity"
      ],
      [
        "L",
        "span length"
      ]
    ]
  },
  {
    "id": "md-str-beam-ss-v-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Simply Supported Max Deflection (Triangular Load)",
    "latex": "\\delta_{\\max} = \\frac{2.5\\,wL^4}{384EI}",
    "fallbackHtml": "<span class=\"math-var\">Simply Supported Max Deflection (Triangular Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection"
      ],
      [
        "w",
        "max triangular load intensity"
      ],
      [
        "L",
        "span length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-beam-fix-c-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Fixed-End Beam Max Moment (Midspan Load)",
    "latex": "M_{\\max} = \\frac{PL}{8}",
    "fallbackHtml": "<span class=\"math-var\">Fixed-End Beam Max Moment (Midspan Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "max moment (at fixed ends and midspan)"
      ],
      [
        "P",
        "concentrated midspan load"
      ],
      [
        "L",
        "span length"
      ]
    ]
  },
  {
    "id": "md-str-beam-fix-c-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Fixed-End Beam Max Deflection (Midspan Load)",
    "latex": "\\delta_{\\max} = \\frac{PL^3}{192EI}",
    "fallbackHtml": "<span class=\"math-var\">Fixed-End Beam Max Deflection (Midspan Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection (at midspan)"
      ],
      [
        "P",
        "concentrated midspan load"
      ],
      [
        "L",
        "span length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-beam-fix-d-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Fixed-End Beam Max Moment (Uniform Load)",
    "latex": "M_{\\max} = \\frac{wL^2}{12}",
    "fallbackHtml": "<span class=\"math-var\">Fixed-End Beam Max Moment (Uniform Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "maximum moment (at fixed supports)"
      ],
      [
        "w",
        "uniform load per unit length"
      ],
      [
        "L",
        "span length"
      ]
    ]
  },
  {
    "id": "md-str-beam-fix-d-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Fixed-End Beam Max Deflection (Uniform Load)",
    "latex": "\\delta_{\\max} = \\frac{wL^4}{384EI}",
    "fallbackHtml": "<span class=\"math-var\">Fixed-End Beam Max Deflection (Uniform Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection (at midspan)"
      ],
      [
        "w",
        "uniform load per unit length"
      ],
      [
        "L",
        "span length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-beam-fix-v-m",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Fixed-End Beam Max Moment (Triangular Load)",
    "latex": "M_{\\max} = \\frac{wL^2}{20}",
    "fallbackHtml": "<span class=\"math-var\">Fixed-End Beam Max Moment (Triangular Load)</span>",
    "legend": [
      [
        "M<sub>max</sub>",
        "max moment at heavy end (wL²/30 at light end)"
      ],
      [
        "w",
        "max triangular load intensity"
      ],
      [
        "L",
        "span length"
      ]
    ]
  },
  {
    "id": "md-str-beam-fix-v-d",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Fixed-End Beam Max Deflection (Triangular Load)",
    "latex": "\\delta_{\\max} = \\frac{wL^4}{768EI}",
    "fallbackHtml": "<span class=\"math-var\">Fixed-End Beam Max Deflection (Triangular Load)</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum deflection"
      ],
      [
        "w",
        "max triangular load intensity"
      ],
      [
        "L",
        "span length"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "I",
        "moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-col-eff-len",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Column Effective Length",
    "latex": "L_e = K L",
    "fallbackHtml": "<span class=\"math-var\">Column Effective Length</span>",
    "legend": [
      [
        "L<sub>e</sub>",
        "effective column length"
      ],
      [
        "K",
        "end-restraint factor (2 fixed-free, 1 pin-pin, 0.707 fix-pin, 0.5 fix-fix)"
      ],
      [
        "L",
        "actual unsupported length"
      ]
    ]
  },
  {
    "id": "md-str-col-gyration",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Radius of Gyration (General)",
    "latex": "k = \\sqrt{\\frac{I}{A}}",
    "fallbackHtml": "<span class=\"math-var\">Radius of Gyration (General)</span>",
    "legend": [
      [
        "k",
        "least radius of gyration"
      ],
      [
        "I",
        "minimum centroidal moment of inertia"
      ],
      [
        "A",
        "cross-sectional area"
      ]
    ]
  },
  {
    "id": "md-str-col-gyr-circ",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Radius of Gyration (Solid Circle)",
    "latex": "k = \\frac{D}{4}",
    "fallbackHtml": "<span class=\"math-var\">Radius of Gyration (Solid Circle)</span>",
    "legend": [
      [
        "k",
        "radius of gyration"
      ],
      [
        "D",
        "solid circular diameter"
      ]
    ]
  },
  {
    "id": "md-str-col-gyr-rect",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Radius of Gyration (Rectangle)",
    "latex": "k = \\frac{h\\sqrt{3}}{6}",
    "fallbackHtml": "<span class=\"math-var\">Radius of Gyration (Rectangle)</span>",
    "legend": [
      [
        "k",
        "least radius of gyration (≈ 0.2887 h)"
      ],
      [
        "h",
        "smaller rectangular side dimension"
      ]
    ]
  },
  {
    "id": "md-str-col-euler",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Euler Critical Buckling Load (Long Column)",
    "latex": "P_{cr} = \\frac{\\pi^2 E A}{(L_e / k)^2}",
    "fallbackHtml": "<span class=\"math-var\">Euler Critical Buckling Load (Long Column)</span>",
    "legend": [
      [
        "P<sub>cr</sub>",
        "critical elastic buckling load"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "A",
        "cross-sectional area"
      ],
      [
        "L<sub>e</sub>/k",
        "slenderness ratio"
      ]
    ]
  },
  {
    "id": "md-str-col-cc",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Critical Slenderness Ratio (Column Transition)",
    "latex": "C_c = \\sqrt{\\frac{2\\pi^2 E}{S_y}}",
    "fallbackHtml": "<span class=\"math-var\">Critical Slenderness Ratio (Column Transition)</span>",
    "legend": [
      [
        "C<sub>c</sub>",
        "transition slenderness ratio (≈ 120 for mild steel)"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ]
    ]
  },
  {
    "id": "md-str-col-johnson",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "J.B. Johnson Critical Load (Intermediate Column)",
    "latex": "P_{cr} = S_y A \\left(1 - \\frac{S_y (L_e / k)^2}{4\\pi^2 E}\\right)",
    "fallbackHtml": "<span class=\"math-var\">J.B. Johnson Critical Load (Intermediate Column)</span>",
    "legend": [
      [
        "P<sub>cr</sub>",
        "critical column load"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ],
      [
        "A",
        "cross-sectional area"
      ],
      [
        "L<sub>e</sub>/k",
        "slenderness ratio"
      ],
      [
        "E",
        "modulus of elasticity"
      ]
    ]
  },
  {
    "id": "md-str-col-eq-stress",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Equivalent Column Stress",
    "latex": "\\sigma_c = \\frac{P}{A}\\,\\alpha",
    "fallbackHtml": "<span class=\"math-var\">Equivalent Column Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "equivalent column compressive stress"
      ],
      [
        "P",
        "applied compressive load"
      ],
      [
        "A",
        "cross-sectional area"
      ],
      [
        "α",
        "column-action factor"
      ]
    ]
  },
  {
    "id": "md-str-col-alpha-euler",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Column-Action Factor (Euler Range)",
    "latex": "\\alpha = \\frac{S_y (L_e / k)^2}{\\pi^2 E}",
    "fallbackHtml": "<span class=\"math-var\">Column-Action Factor (Euler Range)</span>",
    "legend": [
      [
        "α",
        "column-action factor (Euler)"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ],
      [
        "L<sub>e</sub>/k",
        "slenderness ratio"
      ],
      [
        "E",
        "modulus of elasticity"
      ]
    ]
  },
  {
    "id": "md-str-col-alpha-john",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Column-Action Factor (Johnson Range)",
    "latex": "\\alpha = \\frac{1}{1 - \\frac{S_y (L_e / k)^2}{4\\pi^2 E}}",
    "fallbackHtml": "<span class=\"math-var\">Column-Action Factor (Johnson Range)</span>",
    "legend": [
      [
        "α",
        "column-action factor (Johnson)"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ],
      [
        "L<sub>e</sub>/k",
        "slenderness ratio"
      ],
      [
        "E",
        "modulus of elasticity"
      ]
    ]
  },
  {
    "id": "md-str-col-fs",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Column Factor of Safety",
    "latex": "FS = \\frac{P_{cr}}{P} = \\frac{S_y}{\\sigma_c}",
    "fallbackHtml": "<span class=\"math-var\">Column Factor of Safety</span>",
    "legend": [
      [
        "FS",
        "factor of safety"
      ],
      [
        "P<sub>cr</sub>",
        "critical buckling load"
      ],
      [
        "P",
        "applied axial load"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ],
      [
        "σ<sub>c</sub>",
        "equivalent column stress"
      ]
    ]
  },
  {
    "id": "md-str-col-secant-def",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Secant Formula: Eccentric Column Deflection",
    "latex": "\\delta_{\\max} = e\\left[\\sec\\left(\\frac{L}{2}\\sqrt{\\frac{P}{EI}}\\right) - 1\\right]",
    "fallbackHtml": "<span class=\"math-var\">Secant Formula: Eccentric Column Deflection</span>",
    "legend": [
      [
        "δ<sub>max</sub>",
        "maximum lateral mid-height deflection"
      ],
      [
        "e",
        "load eccentricity"
      ],
      [
        "L",
        "column length"
      ],
      [
        "P",
        "axial load"
      ],
      [
        "E, I",
        "elastic modulus and moment of inertia"
      ]
    ]
  },
  {
    "id": "md-str-col-secant-stress",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Secant Formula: Eccentric Column Max Stress",
    "latex": "\\sigma_{\\max} = \\frac{P}{A}\\left[1 + \\frac{e c}{k^2}\\sec\\left(\\frac{L}{2k}\\sqrt{\\frac{P}{EA}}\\right)\\right]",
    "fallbackHtml": "<span class=\"math-var\">Secant Formula: Eccentric Column Max Stress</span>",
    "legend": [
      [
        "σ<sub>max</sub>",
        "maximum combined compressive stress"
      ],
      [
        "P, A",
        "axial load and area"
      ],
      [
        "e",
        "load eccentricity"
      ],
      [
        "c",
        "outer fiber distance"
      ],
      [
        "k",
        "radius of gyration"
      ],
      [
        "L, E",
        "length and elastic modulus"
      ]
    ]
  },
  {
    "id": "md-str-thermal-lin",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Linear Thermal Expansion",
    "latex": "\\delta = \\alpha_T L (T_2 - T_1)",
    "fallbackHtml": "<span class=\"math-var\">Linear Thermal Expansion</span>",
    "legend": [
      [
        "δ",
        "change in length"
      ],
      [
        "α<sub>T</sub>",
        "coefficient of linear thermal expansion"
      ],
      [
        "L",
        "original length"
      ],
      [
        "T<sub>1</sub>, T<sub>2</sub>",
        "initial and final temperature"
      ]
    ]
  },
  {
    "id": "md-str-thermal-stress",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Restrained Thermal Stress",
    "latex": "\\sigma = \\alpha_T E (T_2 - T_1)",
    "fallbackHtml": "<span class=\"math-var\">Restrained Thermal Stress</span>",
    "legend": [
      [
        "σ",
        "induced thermal stress"
      ],
      [
        "α<sub>T</sub>",
        "linear expansion coefficient"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "T<sub>1</sub>, T<sub>2</sub>",
        "initial and final temperature"
      ]
    ]
  },
  {
    "id": "md-str-thermal-area",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thermal Area Deformation",
    "latex": "\\Delta A = \\pm \\gamma A_o (T_2 - T_1)",
    "fallbackHtml": "<span class=\"math-var\">Thermal Area Deformation</span>",
    "legend": [
      [
        "ΔA",
        "change in area"
      ],
      [
        "γ",
        "area expansion coefficient (≈ 2αT)"
      ],
      [
        "A<sub>o</sub>",
        "original area"
      ],
      [
        "T<sub>1</sub>, T<sub>2</sub>",
        "initial and final temperature"
      ]
    ]
  },
  {
    "id": "md-str-thermal-vol",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Thermal Volume Deformation",
    "latex": "\\Delta V = \\pm \\beta V_o (T_2 - T_1)",
    "fallbackHtml": "<span class=\"math-var\">Thermal Volume Deformation</span>",
    "legend": [
      [
        "ΔV",
        "change in volume"
      ],
      [
        "β",
        "volumetric expansion coefficient (≈ 3αT)"
      ],
      [
        "V<sub>o</sub>",
        "original volume"
      ],
      [
        "T<sub>1</sub>, T<sub>2</sub>",
        "initial and final temperature"
      ]
    ]
  },
  {
    "id": "md-str-bulk-modulus",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bulk Modulus & Elastic Modulus Relation",
    "latex": "E = 3K(1 - 2\\nu)",
    "fallbackHtml": "<span class=\"math-var\">Bulk Modulus & Elastic Modulus Relation</span>",
    "legend": [
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "K",
        "bulk modulus of elasticity"
      ],
      [
        "ν",
        "Poisson's ratio"
      ]
    ]
  },
  {
    "id": "md-str-poisson-eg",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Poisson's Ratio from E and G",
    "latex": "\\nu = \\frac{E}{2G} - 1",
    "fallbackHtml": "<span class=\"math-var\">Poisson's Ratio from E and G</span>",
    "legend": [
      [
        "ν",
        "Poisson's ratio"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "G",
        "modulus of rigidity"
      ]
    ]
  },
  {
    "id": "md-str-principal-stress",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Biaxial Principal Stresses",
    "latex": "\\sigma_{1,2} = \\frac{\\sigma_x + \\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}",
    "fallbackHtml": "<span class=\"math-var\">Biaxial Principal Stresses</span>",
    "legend": [
      [
        "σ<sub>1</sub>, σ<sub>2</sub>",
        "maximum and minimum principal stresses"
      ],
      [
        "σ<sub>x</sub>, σ<sub>y</sub>",
        "applied normal stresses"
      ],
      [
        "τ<sub>xy</sub>",
        "applied in-plane shear stress"
      ]
    ]
  },
  {
    "id": "md-str-max-shear",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Biaxial Maximum Shear Stress",
    "latex": "\\tau_{\\max,\\min} = \\pm \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}",
    "fallbackHtml": "<span class=\"math-var\">Biaxial Maximum Shear Stress</span>",
    "legend": [
      [
        "τ<sub>max</sub>, τ<sub>min</sub>",
        "maximum and minimum in-plane shear stress"
      ],
      [
        "σ<sub>x</sub>, σ<sub>y</sub>",
        "normal stresses"
      ],
      [
        "τ<sub>xy</sub>",
        "shear stress"
      ]
    ]
  },
  {
    "id": "md-str-principal-angle",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Principal Plane Orientation",
    "latex": "\\tan 2\\theta_p = \\frac{2\\tau_{xy}}{\\sigma_x - \\sigma_y}",
    "fallbackHtml": "<span class=\"math-var\">Principal Plane Orientation</span>",
    "legend": [
      [
        "θ<sub>p</sub>",
        "principal plane angle from x-axis"
      ],
      [
        "τ<sub>xy</sub>",
        "applied shear stress"
      ],
      [
        "σ<sub>x</sub>, σ<sub>y</sub>",
        "normal stresses"
      ]
    ]
  },
  {
    "id": "md-str-kt",
    "subject": "machine-design",
    "topics": [
      "md-strength"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Stress Concentration Factor",
    "latex": "K_t = \\frac{\\sigma_{\\max}}{\\sigma_{\\text{ave}}}",
    "fallbackHtml": "<span class=\"math-var\">Stress Concentration Factor</span>",
    "legend": [
      [
        "K<sub>t</sub>",
        "geometric stress concentration factor"
      ],
      [
        "σ<sub>max</sub>",
        "peak localized stress at discontinuity"
      ],
      [
        "σ<sub>ave</sub>",
        "nominal (average) stress on net section"
      ]
    ]
  },
  {
    "id": "md-mech-res-collinear",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Resultant of Collinear Forces",
    "latex": "R = \\sum F = F_1 - F_2",
    "fallbackHtml": "<span class=\"math-var\">Resultant of Collinear Forces</span>",
    "legend": [
      [
        "R",
        "resultant force"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "collinear forces in opposite directions"
      ]
    ]
  },
  {
    "id": "md-mech-res-perp",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Resultant of Perpendicular Forces",
    "latex": "R = \\sqrt{F_1^2 + F_2^2}",
    "fallbackHtml": "<span class=\"math-var\">Resultant of Perpendicular Forces</span>",
    "legend": [
      [
        "R",
        "resultant magnitude"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "mutually perpendicular forces"
      ]
    ]
  },
  {
    "id": "md-mech-res-angle",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Direction of Perpendicular Resultant",
    "latex": "\\tan\\theta = \\frac{F_2}{F_1}",
    "fallbackHtml": "<span class=\"math-var\">Direction of Perpendicular Resultant</span>",
    "legend": [
      [
        "θ",
        "angle of resultant R from F1"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "perpendicular force components"
      ]
    ]
  },
  {
    "id": "md-mech-res-cos",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Force Triangle Cosine Law",
    "latex": "R^2 = F_1^2 + F_2^2 - 2 F_1 F_2 \\cos\\theta",
    "fallbackHtml": "<span class=\"math-var\">Force Triangle Cosine Law</span>",
    "legend": [
      [
        "R",
        "resultant force"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "two concurrent forces"
      ],
      [
        "θ",
        "interior triangle angle opposite R"
      ]
    ]
  },
  {
    "id": "md-mech-res-sin",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Force Triangle Sine Law",
    "latex": "\\frac{R}{\\sin\\theta} = \\frac{F_1}{\\sin\\delta} = \\frac{F_2}{\\sin\\alpha}",
    "fallbackHtml": "<span class=\"math-var\">Force Triangle Sine Law</span>",
    "legend": [
      [
        "R, F<sub>1</sub>, F<sub>2</sub>",
        "sides of the force triangle"
      ],
      [
        "θ, δ, α",
        "interior angles opposite R, F1, and F2"
      ]
    ]
  },
  {
    "id": "md-mech-friction",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Dry Friction Force (Impending Motion)",
    "latex": "F_f = f N",
    "fallbackHtml": "<span class=\"math-var\">Dry Friction Force (Impending Motion)</span>",
    "legend": [
      [
        "F<sub>f</sub>",
        "maximum static (or kinetic) friction force"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "N",
        "normal reaction force"
      ]
    ]
  },
  {
    "id": "md-mech-friction-angle",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Angle of Friction / Repose",
    "latex": "f = \\tan\\phi",
    "fallbackHtml": "<span class=\"math-var\">Angle of Friction / Repose</span>",
    "legend": [
      [
        "f",
        "coefficient of static friction"
      ],
      [
        "φ",
        "maximum incline angle before sliding (angle of repose φ)"
      ]
    ]
  },
  {
    "id": "md-mech-belt-friction",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Belt / Rope Friction on a Drum",
    "latex": "\\frac{F_1}{F_2} = e^{f \\theta}",
    "fallbackHtml": "<span class=\"math-var\">Belt / Rope Friction on a Drum</span>",
    "legend": [
      [
        "F<sub>1</sub>",
        "tight-side tension"
      ],
      [
        "F<sub>2</sub>",
        "slack-side tension"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "θ",
        "angle of contact (radians)"
      ]
    ]
  },
  {
    "id": "md-mech-cable-t",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cable Support Tension",
    "latex": "T = \\sqrt{\\left(\\frac{wL}{2}\\right)^2 + H^2}",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cable Support Tension</span>",
    "legend": [
      [
        "T",
        "maximum tension at supports (equal level)"
      ],
      [
        "w",
        "uniform load per horizontal length"
      ],
      [
        "L",
        "horizontal span"
      ],
      [
        "H",
        "horizontal (lowest-point) tension"
      ]
    ]
  },
  {
    "id": "md-mech-cable-h",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cable Lowest-Point Tension",
    "latex": "H = \\frac{wL^2}{8d}",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cable Lowest-Point Tension</span>",
    "legend": [
      [
        "H",
        "minimum (horizontal) cable tension"
      ],
      [
        "w",
        "load per horizontal unit length"
      ],
      [
        "L",
        "span between supports"
      ],
      [
        "d",
        "maximum sag at midspan"
      ]
    ]
  },
  {
    "id": "md-mech-cable-len",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cable Length",
    "latex": "S = L + \\frac{8 d^2}{3 L} - \\frac{32 d^4}{5 L^3}",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cable Length</span>",
    "legend": [
      [
        "S",
        "total cable length"
      ],
      [
        "L",
        "horizontal span"
      ],
      [
        "d",
        "midspan sag"
      ]
    ]
  },
  {
    "id": "md-mech-cat-s",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Catenary Cable Arc Length",
    "latex": "s = c \\sinh\\left(\\frac{x}{c}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Catenary Cable Arc Length</span>",
    "legend": [
      [
        "s",
        "cable arc length from lowest point"
      ],
      [
        "c",
        "catenary parameter (H / w)"
      ],
      [
        "x",
        "horizontal distance from lowest point"
      ]
    ]
  },
  {
    "id": "md-mech-cat-y",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Catenary Curve Equation",
    "latex": "y = c \\cosh\\left(\\frac{x}{c}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Catenary Curve Equation</span>",
    "legend": [
      [
        "y",
        "vertical coordinate above directrix"
      ],
      [
        "c",
        "catenary parameter (H / w)"
      ],
      [
        "x",
        "horizontal distance from lowest point"
      ]
    ]
  },
  {
    "id": "md-mech-cat-rel",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Catenary Geometry Relation",
    "latex": "c^2 + s^2 = y^2",
    "fallbackHtml": "<span class=\"math-var\">Catenary Geometry Relation</span>",
    "legend": [
      [
        "c",
        "catenary parameter (H / w)"
      ],
      [
        "s",
        "arc length from lowest point"
      ],
      [
        "y",
        "elevation above directrix (c + sag)"
      ]
    ]
  },
  {
    "id": "md-mech-cat-x",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Catenary Horizontal Span Coordinate",
    "latex": "x = c \\ln\\left(\\frac{s + y}{c}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Catenary Horizontal Span Coordinate</span>",
    "legend": [
      [
        "x",
        "horizontal coordinate from lowest point"
      ],
      [
        "c",
        "catenary parameter"
      ],
      [
        "s",
        "arc length from lowest point"
      ],
      [
        "y",
        "elevation above directrix"
      ]
    ]
  },
  {
    "id": "md-mech-cat-tension",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Catenary Cable Tension",
    "latex": "T = w y",
    "fallbackHtml": "<span class=\"math-var\">Catenary Cable Tension</span>",
    "legend": [
      [
        "T",
        "cable tension at elevation y (H = wc at lowest point)"
      ],
      [
        "w",
        "weight per unit cable length"
      ],
      [
        "y",
        "elevation above directrix (c + sag)"
      ]
    ]
  },
  {
    "id": "md-mech-moi-rect",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Moment of Inertia (Rectangle)",
    "latex": "I_x = \\frac{b h^3}{12}",
    "fallbackHtml": "<span class=\"math-var\">Moment of Inertia (Rectangle)</span>",
    "legend": [
      [
        "I<sub>x</sub>",
        "centroidal moment of inertia about x-axis"
      ],
      [
        "b",
        "base parallel to x-axis"
      ],
      [
        "h",
        "height perpendicular to x-axis"
      ]
    ]
  },
  {
    "id": "md-mech-moi-tri",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Moment of Inertia (Triangle)",
    "latex": "I_x = \\frac{b h^3}{36}",
    "fallbackHtml": "<span class=\"math-var\">Moment of Inertia (Triangle)</span>",
    "legend": [
      [
        "I<sub>x</sub>",
        "centroidal moment of inertia parallel to base"
      ],
      [
        "b",
        "base width"
      ],
      [
        "h",
        "altitude"
      ]
    ]
  },
  {
    "id": "md-mech-moi-circ",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Moment of Inertia (Circle)",
    "latex": "I_x = I_y = \\frac{\\pi r^4}{4} = \\frac{\\pi D^4}{64}",
    "fallbackHtml": "<span class=\"math-var\">Moment of Inertia (Circle)</span>",
    "legend": [
      [
        "I<sub>x</sub>, I<sub>y</sub>",
        "centroidal moments of inertia"
      ],
      [
        "r",
        "radius"
      ],
      [
        "D",
        "diameter"
      ]
    ]
  },
  {
    "id": "md-mech-moi-ell",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Moment of Inertia (Ellipse)",
    "latex": "I_x = \\frac{\\pi a b^3}{4}",
    "fallbackHtml": "<span class=\"math-var\">Moment of Inertia (Ellipse)</span>",
    "legend": [
      [
        "I<sub>x</sub>",
        "centroidal MOI about semi-axis a"
      ],
      [
        "a",
        "semi-axis along x"
      ],
      [
        "b",
        "semi-axis along y"
      ]
    ]
  },
  {
    "id": "md-mech-parallel-axis",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Parallel-Axis (Transfer) Theorem",
    "latex": "I = \\bar{I} + A d^2",
    "fallbackHtml": "<span class=\"math-var\">Parallel-Axis (Transfer) Theorem</span>",
    "legend": [
      [
        "I",
        "moment of inertia about new parallel axis"
      ],
      [
        "Ī",
        "centroidal moment of inertia"
      ],
      [
        "A",
        "cross-sectional area"
      ],
      [
        "d",
        "perpendicular distance between axes"
      ]
    ]
  },
  {
    "id": "md-mech-ref",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "D'Alembert Reverse Effective Force",
    "latex": "\\text{REF} = ma = \\frac{W}{g} a",
    "fallbackHtml": "<span class=\"math-var\">D'Alembert Reverse Effective Force</span>",
    "legend": [
      [
        "REF",
        "reverse effective (inertia) force"
      ],
      [
        "m, W",
        "mass and weight"
      ],
      [
        "a",
        "linear acceleration"
      ],
      [
        "g",
        "gravitational acceleration"
      ]
    ]
  },
  {
    "id": "md-mech-cf",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Centrifugal Force",
    "latex": "F_c = \\frac{W}{g} \\omega^2 r",
    "fallbackHtml": "<span class=\"math-var\">Centrifugal Force</span>",
    "legend": [
      [
        "F<sub>c</sub>",
        "outward centrifugal force"
      ],
      [
        "W",
        "body weight"
      ],
      [
        "g",
        "gravity"
      ],
      [
        "ω",
        "angular velocity (rad/s)"
      ],
      [
        "r",
        "path radius"
      ]
    ]
  },
  {
    "id": "md-mech-tangential-f",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Tangential Reversed Effective Force",
    "latex": "T = \\frac{W}{g} \\alpha r",
    "fallbackHtml": "<span class=\"math-var\">Tangential Reversed Effective Force</span>",
    "legend": [
      [
        "T",
        "tangential inertia force"
      ],
      [
        "W",
        "body weight"
      ],
      [
        "g",
        "gravity"
      ],
      [
        "α",
        "angular acceleration (rad/s²)"
      ],
      [
        "r",
        "radius of rotation"
      ]
    ]
  },
  {
    "id": "md-mech-rect-cv",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Uniform Rectilinear Motion",
    "latex": "S = v t",
    "fallbackHtml": "<span class=\"math-var\">Uniform Rectilinear Motion</span>",
    "legend": [
      [
        "S",
        "distance traveled"
      ],
      [
        "v",
        "constant velocity"
      ],
      [
        "t",
        "elapsed time"
      ]
    ]
  },
  {
    "id": "md-mech-rect-v",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Velocity-Time Relation (Constant Accel.)",
    "latex": "v_f = v_o \\pm a t",
    "fallbackHtml": "<span class=\"math-var\">Velocity-Time Relation (Constant Accel.)</span>",
    "legend": [
      [
        "v<sub>f</sub>, v<sub>o</sub>",
        "final and initial velocity"
      ],
      [
        "a",
        "constant acceleration (+ accel., − decel.)"
      ],
      [
        "t",
        "time"
      ]
    ]
  },
  {
    "id": "md-mech-rect-v2",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Velocity-Distance Relation (Constant Accel.)",
    "latex": "v_f^2 = v_o^2 \\pm 2 a S",
    "fallbackHtml": "<span class=\"math-var\">Velocity-Distance Relation (Constant Accel.)</span>",
    "legend": [
      [
        "v<sub>f</sub>, v<sub>o</sub>",
        "final and initial velocity"
      ],
      [
        "a",
        "constant acceleration"
      ],
      [
        "S",
        "displacement"
      ]
    ]
  },
  {
    "id": "md-mech-rect-s",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Displacement-Time Relation (Constant Accel.)",
    "latex": "S = v_o t \\pm \\frac{1}{2} a t^2",
    "fallbackHtml": "<span class=\"math-var\">Displacement-Time Relation (Constant Accel.)</span>",
    "legend": [
      [
        "S",
        "displacement"
      ],
      [
        "v<sub>o</sub>",
        "initial velocity"
      ],
      [
        "a",
        "constant acceleration"
      ],
      [
        "t",
        "time"
      ]
    ]
  },
  {
    "id": "md-mech-vert-hmax",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Vertical Throw Maximum Height",
    "latex": "S_{\\max} = \\frac{v_o^2}{2g}",
    "fallbackHtml": "<span class=\"math-var\">Vertical Throw Maximum Height</span>",
    "legend": [
      [
        "S<sub>max</sub>",
        "maximum height reached"
      ],
      [
        "v<sub>o</sub>",
        "initial upward velocity"
      ],
      [
        "g",
        "gravitational acceleration"
      ]
    ]
  },
  {
    "id": "md-mech-vert-time",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Vertical Throw Total Time of Flight",
    "latex": "t = \\frac{2 v_o}{g}",
    "fallbackHtml": "<span class=\"math-var\">Vertical Throw Total Time of Flight</span>",
    "legend": [
      [
        "t",
        "total time up and back to launch level"
      ],
      [
        "v<sub>o</sub>",
        "initial upward velocity"
      ],
      [
        "g",
        "gravity"
      ]
    ]
  },
  {
    "id": "md-mech-proj-x",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Projectile Horizontal Displacement",
    "latex": "x = (v_o \\cos\\theta)\\,t",
    "fallbackHtml": "<span class=\"math-var\">Projectile Horizontal Displacement</span>",
    "legend": [
      [
        "x",
        "horizontal displacement"
      ],
      [
        "v<sub>o</sub>",
        "initial launch speed"
      ],
      [
        "θ",
        "launch elevation angle"
      ],
      [
        "t",
        "flight time"
      ]
    ]
  },
  {
    "id": "md-mech-proj-y",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Projectile Vertical Displacement",
    "latex": "\\pm y = (v_o \\sin\\theta)\\,t - \\frac{1}{2} g t^2",
    "fallbackHtml": "<span class=\"math-var\">Projectile Vertical Displacement</span>",
    "legend": [
      [
        "y",
        "vertical displacement (+ above origin, − below)"
      ],
      [
        "v<sub>o</sub>",
        "initial launch speed"
      ],
      [
        "θ",
        "launch angle"
      ],
      [
        "g",
        "gravity"
      ],
      [
        "t",
        "flight time"
      ]
    ]
  },
  {
    "id": "md-mech-proj-range",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Projectile Horizontal Range",
    "latex": "R = \\frac{v_o^2 \\sin 2\\theta}{g}",
    "fallbackHtml": "<span class=\"math-var\">Projectile Horizontal Range</span>",
    "legend": [
      [
        "R",
        "horizontal range (level ground)"
      ],
      [
        "v<sub>o</sub>",
        "launch speed"
      ],
      [
        "θ",
        "launch angle"
      ],
      [
        "g",
        "gravity"
      ]
    ]
  },
  {
    "id": "md-mech-proj-hmax",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Projectile Maximum Height",
    "latex": "h = \\frac{v_o^2 \\sin^2\\theta}{2g}",
    "fallbackHtml": "<span class=\"math-var\">Projectile Maximum Height</span>",
    "legend": [
      [
        "h",
        "peak height above launch elevation"
      ],
      [
        "v<sub>o</sub>",
        "launch speed"
      ],
      [
        "θ",
        "launch angle"
      ],
      [
        "g",
        "gravity"
      ]
    ]
  },
  {
    "id": "md-mech-impulse",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Impulse-Momentum Theorem",
    "latex": "F \\Delta t = m v_f - m v_o",
    "fallbackHtml": "<span class=\"math-var\">Impulse-Momentum Theorem</span>",
    "legend": [
      [
        "F Δt",
        "linear impulse"
      ],
      [
        "m",
        "mass"
      ],
      [
        "v<sub>o</sub>, v<sub>f</sub>",
        "initial and final velocity"
      ]
    ]
  },
  {
    "id": "md-mech-momentum",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Conservation of Linear Momentum",
    "latex": "m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'",
    "fallbackHtml": "<span class=\"math-var\">Conservation of Linear Momentum</span>",
    "legend": [
      [
        "m<sub>1</sub>, m<sub>2</sub>",
        "colliding masses"
      ],
      [
        "v<sub>1</sub>, v<sub>2</sub>",
        "pre-impact velocities"
      ],
      [
        "v<sub>1</sub>', v<sub>2</sub>'",
        "post-impact velocities"
      ]
    ]
  },
  {
    "id": "md-mech-restitution",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Coefficient of Restitution",
    "latex": "e = \\frac{v_2' - v_1'}{v_1 - v_2}",
    "fallbackHtml": "<span class=\"math-var\">Coefficient of Restitution</span>",
    "legend": [
      [
        "e",
        "coefficient of restitution (0 ≤ e ≤ 1)"
      ],
      [
        "v<sub>1</sub>, v<sub>2</sub>",
        "pre-impact velocities"
      ],
      [
        "v<sub>1</sub>', v<sub>2</sub>'",
        "post-impact velocities"
      ]
    ]
  },
  {
    "id": "md-mech-bank-ideal",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Ideal Banking Angle (No Friction)",
    "latex": "\\tan\\theta = \\frac{v^2}{g R}",
    "fallbackHtml": "<span class=\"math-var\">Ideal Banking Angle (No Friction)</span>",
    "legend": [
      [
        "θ",
        "ideal road banking angle"
      ],
      [
        "v",
        "vehicle speed"
      ],
      [
        "g",
        "gravity"
      ],
      [
        "R",
        "curve radius"
      ]
    ]
  },
  {
    "id": "md-mech-bank-fric",
    "subject": "machine-design",
    "topics": [
      "md-mechanics"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Banking Curve with Friction",
    "latex": "\\tan(\\theta + \\phi) = \\frac{v^2}{g R}",
    "fallbackHtml": "<span class=\"math-var\">Banking Curve with Friction</span>",
    "legend": [
      [
        "θ",
        "road banking angle"
      ],
      [
        "φ",
        "angle of friction (tan φ = f)"
      ],
      [
        "v",
        "maximum safe speed"
      ],
      [
        "g",
        "gravity"
      ],
      [
        "R",
        "curve radius"
      ]
    ]
  },
  {
    "id": "md-sm-work-bal",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Principle of Work (Machine Energy Balance)",
    "latex": "W_i = W_o + W_f",
    "fallbackHtml": "<span class=\"math-var\">Principle of Work (Machine Energy Balance)</span>",
    "legend": [
      [
        "W<sub>i</sub>",
        "work input"
      ],
      [
        "W<sub>o</sub>",
        "useful work output"
      ],
      [
        "W<sub>f</sub>",
        "work lost to friction"
      ]
    ]
  },
  {
    "id": "md-sm-ama",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Actual Mechanical Advantage (AMA)",
    "latex": "\\text{AMA} = \\frac{F_e}{F_o}",
    "fallbackHtml": "<span class=\"math-var\">Actual Mechanical Advantage (AMA)</span>",
    "legend": [
      [
        "AMA",
        "actual mechanical advantage"
      ],
      [
        "F<sub>e</sub>",
        "output force exerted on load"
      ],
      [
        "F<sub>o</sub>",
        "input operating (effort) force"
      ]
    ]
  },
  {
    "id": "md-sm-ima",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Ideal Mechanical Advantage (IMA)",
    "latex": "\\text{IMA} = \\frac{D_i}{D_L}",
    "fallbackHtml": "<span class=\"math-var\">Ideal Mechanical Advantage (IMA)</span>",
    "legend": [
      [
        "IMA",
        "ideal mechanical advantage"
      ],
      [
        "D<sub>i</sub>",
        "distance moved by input effort"
      ],
      [
        "D<sub>L</sub>",
        "distance moved by load"
      ]
    ]
  },
  {
    "id": "md-sm-eff",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Machine Mechanical Efficiency",
    "latex": "e = \\frac{\\text{AMA}}{\\text{IMA}} = \\frac{W_o}{W_i}",
    "fallbackHtml": "<span class=\"math-var\">Machine Mechanical Efficiency</span>",
    "legend": [
      [
        "e",
        "mechanical efficiency (×100 for %)"
      ],
      [
        "AMA, IMA",
        "actual and ideal mechanical advantage"
      ],
      [
        "W<sub>o</sub>, W<sub>i</sub>",
        "work output and work input"
      ]
    ]
  },
  {
    "id": "md-sm-screw-jack",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Screw Jack Ideal Mechanical Advantage",
    "latex": "\\text{IMA} = \\frac{2\\pi L}{p}",
    "fallbackHtml": "<span class=\"math-var\">Screw Jack Ideal Mechanical Advantage</span>",
    "legend": [
      [
        "IMA",
        "ideal mechanical advantage"
      ],
      [
        "L",
        "lever (handle) arm length"
      ],
      [
        "p",
        "screw pitch (lead for single-start)"
      ]
    ]
  },
  {
    "id": "md-sm-diff-pulley",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Differential Pulley (Chain Hoist) IMA",
    "latex": "\\text{IMA} = \\frac{2R}{R - r}",
    "fallbackHtml": "<span class=\"math-var\">Differential Pulley (Chain Hoist) IMA</span>",
    "legend": [
      [
        "IMA",
        "ideal mechanical advantage"
      ],
      [
        "R",
        "larger upper pulley radius"
      ],
      [
        "r",
        "smaller upper pulley radius"
      ]
    ]
  },
  {
    "id": "md-sm-incline-len",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Inclined Plane IMA (Length & Height)",
    "latex": "\\text{IMA} = \\frac{L_d}{h}",
    "fallbackHtml": "<span class=\"math-var\">Inclined Plane IMA (Length & Height)</span>",
    "legend": [
      [
        "IMA",
        "ideal mechanical advantage"
      ],
      [
        "L<sub>d</sub>",
        "inclined ramp length"
      ],
      [
        "h",
        "vertical lift height"
      ]
    ]
  },
  {
    "id": "md-sm-incline-sin",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Inclined Plane Angle Relation",
    "latex": "\\sin\\theta = \\frac{h}{L_d}",
    "fallbackHtml": "<span class=\"math-var\">Inclined Plane Angle Relation</span>",
    "legend": [
      [
        "θ",
        "inclined plane angle"
      ],
      [
        "h",
        "vertical height"
      ],
      [
        "L<sub>d</sub>",
        "inclined plane length"
      ]
    ]
  },
  {
    "id": "md-sm-incline-ang",
    "subject": "machine-design",
    "topics": [
      "md-simple-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Inclined Plane IMA (from Angle)",
    "latex": "\\text{IMA} = \\frac{1}{\\sin\\theta}",
    "fallbackHtml": "<span class=\"math-var\">Inclined Plane IMA (from Angle)</span>",
    "legend": [
      [
        "IMA",
        "ideal mechanical advantage"
      ],
      [
        "θ",
        "inclined plane angle"
      ]
    ]
  }
],
    notes: {
  "md-mat-poisson": {
    "intuition": "Use from a tension test to relate lateral contraction to axial elongation; typical metals sit around 0.25–0.33.",
    "trap": "Use absolute magnitudes (lateral contraction is negative while axial elongation is positive, making ν positive)."
  },
  "md-mat-resilience-sy": {
    "intuition": "Area of the linear elastic triangle under the stress-strain curve up to yield when Sy and εy are read directly.",
    "trap": "Valid only up to the proportional/yield limit — do not substitute ultimate stress Su here."
  },
  "md-mat-resilience-e": {
    "intuition": "Use when only yield strength Sy and Young’s modulus E are given (derived by substituting εy = Sy / E).",
    "trap": "Match units of Sy and E (both MPa or both psi) so U_R comes out in MJ/m³ (J/cm³) or in-lb/in³."
  },
  "md-mat-strain-energy": {
    "intuition": "Total internal work per unit volume equals the total area under the stress-strain curve up to the final strain.",
    "trap": "Up to fracture this equals the modulus of toughness; up to yield it reduces to modulus of resilience."
  },
  "md-mat-cutting-hardness": {
    "intuition": "Force per unit uncut chip cross-sectional area when cutting a chip at low speed.",
    "trap": "Keep b and t in consistent length units (both mm or both in.) to match the force unit."
  },
  "md-mat-notch-sensitivity": {
    "intuition": "Rearrange as Kf = 1 + q(Kt − 1) to find the fatigue stress concentration factor from geometric Kt.",
    "trap": "q = 0 means no notch sensitivity (Kf = 1); q = 1 means full notch sensitivity (Kf = Kt)."
  },
  "md-mat-su-bhn-si": {
    "intuition": "Quick estimate of ultimate tensile strength in MPa for heat-treated plain-carbon and medium-alloy steels.",
    "trap": "This constant (3.45) outputs MPa directly — do not use it when psi is required."
  },
  "md-mat-su-bhn-en": {
    "intuition": "Use in English units when BHN is given and ultimate strength Su in psi is needed for plain-carbon or medium-alloy steels.",
    "trap": "Result is in psi (divide by 1000 for ksi)."
  },
  "md-mat-bhn": {
    "intuition": "Load divided by the spherical surface area of the indent made by a hardened sphere penetrator.",
    "trap": "P must be in kgf and D, d in mm (standard steel test: D = 10 mm, P = 3000 kgf)."
  },
  "md-mat-rhn": {
    "intuition": "Sphere or diamond cone penetrator measuring permanent depth t; deeper penetration gives a lower hardness reading.",
    "trap": "Constants C1 and C2 depend on the Rockwell scale (e.g., B vs. C scale)."
  },
  "md-mat-vhn": {
    "intuition": "Square-based diamond pyramid (136° included angle) load divided by pyramidal contact surface area (2 sin 68° ≈ 1.854).",
    "trap": "Use the mean of both diagonals d1 in mm and load P in kgf."
  },
  "md-mat-mhn": {
    "intuition": "Sphere penetrator load divided by the projected circular area of the indentation (less sensitive to load than BHN).",
    "trap": "Uses projected area (πd²/4), unlike Brinell which uses spherical surface area."
  },
  "md-mat-mvhn": {
    "intuition": "Square pyramid load divided by the projected square area (d1²/2) rather than pyramidal surface area.",
    "trap": "Coefficient is 2 (projected area), compared to 1.854 for standard Vickers."
  },
  "md-mat-khn": {
    "intuition": "Asymmetrical rhombic diamond pyramid (172.5° × 130°) for microhardness tests; measure only the long diagonal L.",
    "trap": "L is the long diagonal in mm and P is in kgf (constant 14.2 ≈ 1 / 0.07028)."
  },
  "md-str-normal-stress": {
    "intuition": "Uniform normal stress over a cross-section loaded axially through its centroid.",
    "trap": "Check whether A is gross area or net area (subtract holes in tension members)."
  },
  "md-str-normal-strain": {
    "intuition": "Deformation per unit original length.",
    "trap": "Keep δ and L in identical length units (both mm or both in.)."
  },
  "md-str-axial-def": {
    "intuition": "Elastic axial deformation of a uniform bar under constant axial load.",
    "trap": "Valid only within the linear elastic range (σ ≤ Sy)."
  },
  "md-str-shear-def": {
    "intuition": "Transverse displacement of a block subjected to uniform direct shear stress τ = P/A.",
    "trap": "Uses shear modulus G, not Young’s modulus E."
  },
  "md-str-shear-modulus": {
    "intuition": "Relates isotropic shear modulus G directly to Young’s modulus E and Poisson’s ratio ν.",
    "trap": "For steel (ν ≈ 0.3), G is roughly 0.385 E (~80 GPa or 11.5–12 Mpsi)."
  },
  "md-str-single-shear": {
    "intuition": "Average direct shear stress across a single sheared plane such as a pin, bolt, or key.",
    "trap": "For double shear, A is twice the cross-sectional area of the pin."
  },
  "md-str-double-shear-area": {
    "intuition": "A clevis/yoke pin must shear across two circular cross-sections simultaneously.",
    "trap": "Halves the shear stress compared to single shear for the same load F."
  },
  "md-str-punching-area": {
    "intuition": "Perimeter of the punched slug multiplied by plate thickness (for a square hole of side s, A = 4st).",
    "trap": "Do not confuse punching shear area (πdt) with the circular cross-section of the punch (πd²/4)."
  },
  "md-str-bearing-stress": {
    "intuition": "Compressive contact stress computed over the projected rectangular area d × t of a pin in a hole.",
    "trap": "Uses projected area dt, never the curved half-circumference πdt/2."
  },
  "md-str-bolt-shear": {
    "intuition": "Divides total direct shear load equally across n fasteners and ns shear planes per fastener.",
    "trap": "Remember ns = 2 for double-lap/clevis joints and ns = 1 for single-lap joints."
  },
  "md-str-torsion-general": {
    "intuition": "Applies to any circular solid or hollow shaft within the elastic range; stress varies linearly from 0 at center to max at outer radius.",
    "trap": "Only valid for circular cross-sections — rectangular/square shafts warp and need special coefficients."
  },
  "md-str-torsion-solid": {
    "intuition": "Direct solid-shaft torsion stress obtained by substituting c = D/2 and J = πD⁴/32 into Tc/J.",
    "trap": "Watch bending (32M/πD³) vs. torsion (16T/πD³) — torsion has 16 in the numerator."
  },
  "md-str-polar-solid": {
    "intuition": "Resistance of a solid circular cross-section to twisting (J = Ix + Iy = 2I).",
    "trap": "Polar J uses /32 while rectangular bending I uses /64."
  },
  "md-str-torsion-hollow": {
    "intuition": "Outer-surface torsional shear stress for a hollow circular shaft.",
    "trap": "Denominator is (Do⁴ − Di⁴), NOT (Do − Di)⁴."
  },
  "md-str-polar-hollow": {
    "intuition": "Difference of outer and inner circular polar moments of inertia.",
    "trap": "Never compute (Do − Di)⁴ — raise each diameter to the 4th power first."
  },
  "md-str-angle-twist": {
    "intuition": "Elastic angular twist between shaft ends over length L.",
    "trap": "Output θ is in RADIANS — multiply by 180/π to convert to degrees."
  },
  "md-str-shaft-power": {
    "intuition": "Fundamental rotational power relation P = Tω with ω = 2πN.",
    "trap": "Convert RPM to rev/s (divide by 60) before multiplying by 2πT."
  },
  "md-str-flexure": {
    "intuition": "Applies to any symmetric beam cross-section in pure elastic bending.",
    "trap": "Always compute I about the neutral axis perpendicular to the load plane."
  },
  "md-str-bending-solid": {
    "intuition": "Substitutes c = D/2 and I = πD⁴/64 into Mc/I for a solid circular bar.",
    "trap": "Numerator is 32 for bending vs. 16 for torsion."
  },
  "md-str-bending-hollow": {
    "intuition": "Substitutes c = Do/2 and I = π(Do⁴ − Di⁴)/64 for a hollow circular shaft.",
    "trap": "Uses Do⁴ − Di⁴ in the denominator and outer Do in the numerator."
  },
  "md-str-bending-rect": {
    "intuition": "Fast flexure formula for rectangular beams using section modulus Z = bh²/6.",
    "trap": "h is the dimension parallel to the bending load (squared), b is perpendicular."
  },
  "md-str-beam-cant-c-m": {
    "intuition": "Concentrated load P at the free end of a cantilever creates maximum moment at the fixed support.",
    "trap": "For a load at distance a from the fixed end, replace L with a."
  },
  "md-str-beam-cant-c-d": {
    "intuition": "Maximum tip deflection of a cantilever carrying a concentrated load P at its free end.",
    "trap": "Deflection scales with L³ — doubling length increases tip deflection 8×."
  },
  "md-str-beam-cant-d-m": {
    "intuition": "Total load W = wL acts at L/2 from the fixed wall, giving M = (wL)(L/2) = wL²/2.",
    "trap": "Do not confuse distributed load intensity w (N/m) with total load W = wL (N)."
  },
  "md-str-beam-cant-d-d": {
    "intuition": "Maximum tip deflection of a cantilever under a full-span uniformly distributed load w.",
    "trap": "Note L⁴ when using load intensity w (or WL³/8EI with total load W = wL)."
  },
  "md-str-beam-cant-v-m": {
    "intuition": "Triangular load peaking at w at the fixed end has total load wL/2 acting at L/3 from the wall.",
    "trap": "If the triangle peaks at the FREE end instead, centroid is at 2L/3 and M = wL²/3."
  },
  "md-str-beam-cant-v-d": {
    "intuition": "Free-end deflection for a cantilever with triangular load tapering from w at the fixed end to 0 at the tip.",
    "trap": "Denominator is 30EI (much stiffer than UDL’s 8EI since load sits closer to the support)."
  },
  "md-str-beam-ss-c-m": {
    "intuition": "Reactions are P/2 each, producing peak triangular moment (P/2)(L/2) = FL/4 at midspan.",
    "trap": "Only valid when P is centered at L/2 (off-center load uses Fab/L)."
  },
  "md-str-beam-ss-c-d": {
    "intuition": "Classic midspan deflection for a simply supported beam with a central point load.",
    "trap": "Compare 48EI (simply supported) vs. 192EI (fixed-fixed — 4× stiffer)."
  },
  "md-str-beam-ss-d-m": {
    "intuition": "Parabolic bending moment peaking at midspan under full-span UDL w.",
    "trap": "Keep w in force/length so wL² gives moment units."
  },
  "md-str-beam-ss-d-d": {
    "intuition": "Midspan deflection of a simply supported beam under uniform load w.",
    "trap": "5× larger than a fixed-fixed beam under the same UDL (wL⁴/384EI)."
  },
  "md-str-beam-ss-v-m": {
    "intuition": "Maximum moment occurs where shear equals zero (x = L/√3 ≈ 0.577L from the zero-load end).",
    "trap": "Does NOT occur at midspan because the triangular load is asymmetric."
  },
  "md-str-beam-ss-v-d": {
    "intuition": "Exactly half the UDL deflection factor (2.5/384 ≈ 0.00652 wL⁴/EI) for a triangular load across a simply supported span.",
    "trap": "Peak deflection sits slightly off-center (x ≈ 0.519L from the light end)."
  },
  "md-str-beam-fix-c-m": {
    "intuition": "Fixed ends carry −FL/8 and midspan carries +FL/8 — half the peak moment of a simply supported span.",
    "trap": "Magnitude is identical at both supports and at midspan."
  },
  "md-str-beam-fix-c-d": {
    "intuition": "Midspan deflection of a both-ends-fixed beam with central concentrated load P.",
    "trap": "Four times stiffer than a simply supported beam (192EI vs. 48EI)."
  },
  "md-str-beam-fix-d-m": {
    "intuition": "Fixed-end moments equal −wL²/12 at each wall, which exceeds the midspan moment (+wL²/24).",
    "trap": "Governing max moment occurs at the fixed walls (wL²/12), not at midspan (wL²/24)."
  },
  "md-str-beam-fix-d-d": {
    "intuition": "Midspan deflection of a fixed-fixed beam under uniform distributed load w.",
    "trap": "Five times stiffer than a simply supported UDL beam (1/384 vs. 5/384)."
  },
  "md-str-beam-fix-v-m": {
    "intuition": "Asymmetric fixed-end moments: wL²/20 at the heavy-load wall and wL²/30 at the zero-load wall.",
    "trap": "Always design for the heavy-end moment wL²/20 unless asked specifically for the light end (wL²/30)."
  },
  "md-str-beam-fix-v-d": {
    "intuition": "Fixed-end beam deflection under full-span triangular load (half the fixed-end UDL factor).",
    "trap": "Uses full triangular peak intensity w in force/length."
  },
  "md-str-col-eff-len": {
    "intuition": "Converts any column end condition into an equivalent pinned-pinned buckling length.",
    "trap": "Never forget K = 2 for a flag-pole (fixed-free) column — it reduces Euler buckling capacity by 4×."
  },
  "md-str-col-gyration": {
    "intuition": "Determines slenderness ratio Le/k; buckling always occurs about the axis with the smallest I.",
    "trap": "Always pick I_min (weakest bending axis) unless braced in that direction."
  },
  "md-str-col-gyr-circ": {
    "intuition": "Shortcut for a solid round column derived from √((πD⁴/64)/(πD²/4)).",
    "trap": "For a hollow circle, k = √(D² + d²) / 4 instead."
  },
  "md-str-col-gyr-rect": {
    "intuition": "Derived from √((bh³/12)/(bh)) = h / √12 = h√3 / 6; use the smaller side h for unbraced buckling.",
    "trap": "Always use the smaller side h of the rectangle for least radius of gyration."
  },
  "md-str-col-euler": {
    "intuition": "Use for LONG columns where Le/k > Cc; buckling is purely elastic and independent of yield strength Sy.",
    "trap": "Do not use Euler if Le/k < Cc — it overpredicts load above material yielding."
  },
  "md-str-col-cc": {
    "intuition": "Boundary between J.B. Johnson intermediate columns (30 < Le/k < Cc) and Euler long columns (Le/k > Cc).",
    "trap": "Always compute Cc first before deciding between Euler and Johnson equations."
  },
  "md-str-col-johnson": {
    "intuition": "Parabolic formula for INTERMEDIATE columns (30 < Le/k < Cc) transitioning smoothly into Euler at Le/k = Cc.",
    "trap": "Matches Pcr = 0.5 Sy A exactly at Le/k = Cc."
  },
  "md-str-col-eq-stress": {
    "intuition": "Amplifies direct compressive stress P/A by the column-action factor α to compare directly against Sy.",
    "trap": "Ensure α is selected from the correct range (Euler vs. Johnson)."
  },
  "md-str-col-alpha-euler": {
    "intuition": "Column-action multiplier when Le/k > Cc (so Sc = (F/A)α = Sy·F/Fc).",
    "trap": "Valid only for long columns (Le/k > Cc)."
  },
  "md-str-col-alpha-john": {
    "intuition": "Column-action multiplier for intermediate columns (30 < Le/k < Cc).",
    "trap": "Denominator approaches 0.5 at Le/k = Cc (giving α = 2)."
  },
  "md-str-col-fs": {
    "intuition": "Ratio of critical buckling load to actual load (equivalently yield strength over equivalent column stress).",
    "trap": "For eccentrically loaded secant columns, FS must be applied to the load P, NOT linearly to stress."
  },
  "md-str-col-secant-def": {
    "intuition": "Lateral deflection of a pinned-pinned column loaded at eccentricity e from the centroidal axis.",
    "trap": "The argument inside sec(...) is in RADIANS — switch your calculator to RAD mode!"
  },
  "md-str-col-secant-stress": {
    "intuition": "Combines direct compression and secondary P-Δ bending for an eccentrically loaded column.",
    "trap": "Argument of sec(...) is in RADIANS; ec/k² is the dimensionless eccentricity ratio."
  },
  "md-str-thermal-lin": {
    "intuition": "Free thermal elongation or contraction of an unrestrained bar.",
    "trap": "Steel αT ≈ 11.7 × 10⁻⁶ /°C (6.5 × 10⁻⁶ /°F)."
  },
  "md-str-thermal-stress": {
    "intuition": "Stress induced when thermal expansion is completely prevented by rigid supports (independent of length L).",
    "trap": "Heating a restrained bar produces COMPRESSION; cooling produces TENSION."
  },
  "md-str-thermal-area": {
    "intuition": "Surface area change under heating (+) or cooling (−); holes expand at the same rate as solid material.",
    "trap": "For isotropic solids, γ ≈ 2αT."
  },
  "md-str-thermal-vol": {
    "intuition": "Volumetric expansion (+) or contraction (−) of solids or liquids.",
    "trap": "For isotropic solids, β ≈ 3αT."
  },
  "md-str-bulk-modulus": {
    "intuition": "Links Young’s modulus E to bulk modulus K (resistance to uniform hydrostatic compression).",
    "trap": "As ν approaches 0.5 (incompressible rubber), K approaches infinity."
  },
  "md-str-poisson-eg": {
    "intuition": "Rearranged form of G = E / [2(1 + ν)] to solve directly for ν when E and G are known.",
    "trap": "Verify E and G share the exact same stress units."
  },
  "md-str-principal-stress": {
    "intuition": "First step in every static failure theory: center ± radius of Mohr’s circle for a 2D stress element.",
    "trap": "Enter compressive normal stresses with a negative sign (−)."
  },
  "md-str-max-shear": {
    "intuition": "Equals the radius R of Mohr’s circle.",
    "trap": "If σ1 and σ2 have the same sign, absolute 3D max shear is max(|σ1|, |σ2|)/2."
  },
  "md-str-principal-angle": {
    "intuition": "Locates the two perpendicular principal planes (separated by 90°) where shear stress is zero.",
    "trap": "Remember to divide 2θp by 2 after taking arctan — angles double on Mohr’s circle."
  },
  "md-str-kt": {
    "intuition": "Quantifies stress peaking at fillets, holes, keyways, and grooves.",
    "trap": "Always compute σ_ave using the NET cross-section at the notch, not the gross section."
  },
  "md-mech-res-collinear": {
    "intuition": "Algebraic sum of forces acting along the same line of action.",
    "trap": "Define one positive axis direction first so signs stay consistent."
  },
  "md-mech-res-perp": {
    "intuition": "Pythagorean magnitude when two component forces meet at 90°.",
    "trap": "Only valid when the angle between F1 and F2 is 90°."
  },
  "md-mech-res-angle": {
    "intuition": "Finds the inclination angle of the resultant vector in a right force triangle.",
    "trap": "Check quadrant signs of F1 and F2 so θ lands in the right quadrant."
  },
  "md-mech-res-cos": {
    "intuition": "Use for two non-perpendicular forces arranged head-to-tail in a force triangle.",
    "trap": "If using the angle α between the tails of F1 and F2 (parallelogram law), the sign becomes +2F1F2 cos α."
  },
  "md-mech-res-sin": {
    "intuition": "Relates force magnitudes and angles when solving a closed force triangle.",
    "trap": "Each force goes over the sine of the angle directly OPPOSITE it."
  },
  "md-mech-friction": {
    "intuition": "Maximum friction available at impending slip (or sliding friction using μk).",
    "trap": "On an incline, N = W cos θ, NOT W — and if static equilibrium holds below slip, Ff ≤ μs N."
  },
  "md-mech-friction-angle": {
    "intuition": "Maximum inclination of a plane at which a block stays at rest under gravity alone (φ = φ).",
    "trap": "Independent of the block’s weight."
  },
  "md-mech-belt-friction": {
    "intuition": "Tension ratio across a stationary drum or flat pulley at impending slip.",
    "trap": "θ MUST be in RADIANS (multiply degrees by π/180; 1 full wrap = 2π rad)."
  },
  "md-mech-cable-t": {
    "intuition": "Vector resultant of vertical support reaction (wL/2) and constant horizontal tension H.",
    "trap": "Assumes supports are at the same elevation and load is uniform per horizontal length."
  },
  "md-mech-cable-h": {
    "intuition": "Derived by taking moments about one support for half the symmetrical parabolic cable.",
    "trap": "Smaller sag d drives horizontal tension H rapidly upward."
  },
  "md-mech-cable-len": {
    "intuition": "Series approximation for cable length when the sag-to-span ratio (d/L) is small.",
    "trap": "Watch the alternating signs: +8d²/(3L) minus 32d⁴/(5L³)."
  },
  "md-mech-cat-s": {
    "intuition": "Exact arc length for a flexible cable hanging under its own uniform weight per unit arc length.",
    "trap": "For full symmetrical span L, substitute x = L/2 and double s."
  },
  "md-mech-cat-y": {
    "intuition": "Vertical profile of a self-weight cable; sag equals y − c.",
    "trap": "Origin of y is c units BELOW the lowest point of the cable (at x = 0, y = c)."
  },
  "md-mech-cat-rel": {
    "intuition": "Follows directly from cosh²(u) − sinh²(u) = 1; lets you solve for c, s, or y algebraically without hyperbolic functions.",
    "trap": "Remember y = c + d (parameter plus sag), not just sag d."
  },
  "md-mech-cat-x": {
    "intuition": "Inverse hyperbolic relation solving directly for horizontal distance x when c, s, and y are known.",
    "trap": "Uses natural logarithm ln, not base-10 log."
  },
  "md-mech-cat-tension": {
    "intuition": "Tension at any point along a catenary equals unit weight w times vertical coordinate y above the directrix.",
    "trap": "At the lowest point y = c, reducing to horizontal tension H = wc."
  },
  "md-mech-moi-rect": {
    "intuition": "Centroidal second moment of area (about y-axis, swap to Iy = b³h/12).",
    "trap": "Cube the dimension PERPENDICULAR to the bending axis."
  },
  "md-mech-moi-tri": {
    "intuition": "Centroidal MOI about an axis through the centroid (at h/3 from base) parallel to base b.",
    "trap": "About the BASE itself (not centroid), I_base = bh³/12."
  },
  "md-mech-moi-circ": {
    "intuition": "Symmetric second moment of area for a solid circular cross-section.",
    "trap": "Do not mix up I = πD⁴/64 (bending) with J = πD⁴/32 (polar/torsion)."
  },
  "md-mech-moi-ell": {
    "intuition": "About the y-axis swap a and b (Iy = πa³b/4).",
    "trap": "a and b are SEMI-axes (half the full widths), not full diameters."
  },
  "md-mech-parallel-axis": {
    "intuition": "Transfers centroidal MOI to any parallel axis for built-up beams (I-beams, T-sections, channels).",
    "trap": "Only valid when Ī is about the shape’s OWN centroid — never transfer directly between two non-centroidal axes."
  },
  "md-mech-ref": {
    "intuition": "Fictitious inertia force applied opposite to acceleration to convert dynamics problems into static equilibrium.",
    "trap": "Always point REF in the OPPOSITE direction of acceleration a."
  },
  "md-mech-cf": {
    "intuition": "Outward inertia force on a rotating mass (also written Fc = W v² / (g r)).",
    "trap": "ω must be in rad/s (multiply RPM by 2π/60)."
  },
  "md-mech-tangential-f": {
    "intuition": "Tangential inertia force arising from angular acceleration α = at / r.",
    "trap": "Acts tangent to the circular path, opposite the direction of α."
  },
  "md-mech-rect-cv": {
    "intuition": "Rectilinear motion with zero acceleration (a = 0).",
    "trap": "Do not apply if velocity is changing — use constant-acceleration kinematics instead."
  },
  "md-mech-rect-v": {
    "intuition": "Same form applies to vertical motion (a → g) and rotation (v → ω, a → α).",
    "trap": "Match the sign of a to whether speed increases (+) or decreases (−)."
  },
  "md-mech-rect-v2": {
    "intuition": "Use when time t is unknown or not required; also applies to rotation (ω2² = ω1² ± 2αθ).",
    "trap": "Remember to square both velocities before solving for S or a."
  },
  "md-mech-rect-s": {
    "intuition": "Area under the velocity-time trapezoid; also applies to vertical motion (a → g) and rotation (θ = ω1 t ± ½αt²).",
    "trap": "For starting from rest (vo = 0), simplifies to S = ½at²."
  },
  "md-mech-vert-hmax": {
    "intuition": "Peak elevation where instantaneous vertical velocity hits zero (vf = 0).",
    "trap": "Use consistent units for vo and g (m/s with 9.81 m/s², or ft/s with 32.2 ft/s²)."
  },
  "md-mech-vert-time": {
    "intuition": "Double the ascent time (vo/g) when landing at the same elevation as launch.",
    "trap": "Time to peak height alone is half this value (vo/g)."
  },
  "md-mech-proj-x": {
    "intuition": "Neglecting air drag, horizontal velocity vox = vo cos θ stays constant throughout flight.",
    "trap": "Never include gravity g in the horizontal x-equation."
  },
  "md-mech-proj-y": {
    "intuition": "Vertical projectile motion using initial vertical velocity voy = vo sin θ.",
    "trap": "Use −y when the target sits below the launch point (e.g., firing from a cliff)."
  },
  "md-mech-proj-range": {
    "intuition": "Maximum horizontal range on level ground occurs at θ = 45° (where sin 2θ = 1).",
    "trap": "Only valid when launch and landing elevations are identical (y = 0)."
  },
  "md-mech-proj-hmax": {
    "intuition": "Peak altitude reached when vertical velocity component becomes zero.",
    "trap": "Square sin θ, not 2θ (contrast with range’s sin 2θ)."
  },
  "md-mech-impulse": {
    "intuition": "Linear impulse applied over interval Δt equals the net change in linear momentum.",
    "trap": "Track velocity signs carefully when impact reverses direction (vf = −|vf|)."
  },
  "md-mech-momentum": {
    "intuition": "Holds in all collisions (elastic or inelastic) whenever net external impulse is zero.",
    "trap": "Assign one positive direction so opposing velocities carry opposite signs."
  },
  "md-mech-restitution": {
    "intuition": "Ratio of relative speed of separation to relative speed of approach; e = 1 perfectly elastic, e = 0 perfectly plastic.",
    "trap": "Notice the swapped order in numerator (2 − 1) vs. denominator (1 − 2)."
  },
  "md-mech-bank-ideal": {
    "intuition": "Banking angle at which a vehicle rounds a curve without relying on tire friction.",
    "trap": "Convert km/h to m/s (÷ 3.6) or mph to ft/s (× 5280/3600) to match g and R."
  },
  "md-mech-bank-fric": {
    "intuition": "Maximum speed before skidding outward up a banked curve with friction f = tan φ.",
    "trap": "For minimum speed before sliding inward down the bank, use tan(θ − φ)."
  },
  "md-sm-work-bal": {
    "intuition": "Energy conservation for any real machine: input work equals useful output plus friction loss.",
    "trap": "Ideal (frictionless) machine sets Wf = 0 so Wi = Wo."
  },
  "md-sm-ama": {
    "intuition": "Ratio of actual load lifted to actual effort applied (accounts for friction).",
    "trap": "Always less than IMA in any real machine with friction."
  },
  "md-sm-ima": {
    "intuition": "Purely geometric velocity ratio assuming zero friction.",
    "trap": "Input distance goes on TOP (effort moves farther than the load to multiply force)."
  },
  "md-sm-eff": {
    "intuition": "Also equals Power output / Power input — use whichever pair of quantities is given.",
    "trap": "Efficiency of a real machine is always ≤ 1 (100%)."
  },
  "md-sm-screw-jack": {
    "intuition": "One full turn of the handle moves effort 2πL while raising the screw by one pitch p.",
    "trap": "For multi-start threads, replace pitch p with lead = (starts × p)."
  },
  "md-sm-diff-pulley": {
    "intuition": "Two concentric fixed upper sheaves (radii R and r) on one shaft yield very high mechanical advantage when R ≈ r.",
    "trap": "Denominator is (R − r), NOT (R + r); factor 2 comes from the double-loop lower pulley."
  },
  "md-sm-incline-len": {
    "intuition": "Ratio of ramp travel distance to vertical height gained.",
    "trap": "Ld is the SLOPED hypotenuse length, not the horizontal base run."
  },
  "md-sm-incline-sin": {
    "intuition": "Basic right-triangle relation connecting ramp angle, height, and ramp length.",
    "trap": "Opposite over hypotenuse: h / Ld (do not confuse with tan θ = h / run)."
  },
  "md-sm-incline-ang": {
    "intuition": "Direct angle form obtained by substituting sin θ = h / Ld into IMA = Ld / h.",
    "trap": "Applies when effort acts PARALLEL to the inclined plane."
  }
}
  });
})();
