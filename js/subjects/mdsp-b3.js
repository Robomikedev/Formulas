// Machine Design & Allied Subjects — Batch 3 (Pages 9-12: Couplings & Pins, Clutches, Brakes, Bearings)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'machine-design',
    topics: [
  {
    "id": "md-couplings-pins",
    "name": "Couplings & Pins",
    "group": "Couplings, Friction & Bearings"
  },
  {
    "id": "md-clutches",
    "name": "Clutches",
    "group": "Couplings, Friction & Bearings"
  },
  {
    "id": "md-brakes",
    "name": "Brakes",
    "group": "Couplings, Friction & Bearings"
  },
  {
    "id": "md-bearings",
    "name": "Bearings",
    "group": "Couplings, Friction & Bearings"
  }
],
    topicVisuals: {
  "md-couplings-pins": {
    "tint": "tint-indigo",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"15\" width=\"11\" height=\"10\" rx=\"1\"/><rect x=\"17\" y=\"10\" width=\"6\" height=\"20\" rx=\"1\"/><rect x=\"23\" y=\"15\" width=\"11\" height=\"10\" rx=\"1\"/><line x1=\"15\" y1=\"13\" x2=\"25\" y2=\"13\"/><line x1=\"15\" y1=\"27\" x2=\"25\" y2=\"27\"/></svg>"
  },
  "md-clutches": {
    "tint": "tint-amber",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><circle cx=\"20\" cy=\"20\" r=\"12\"/><circle cx=\"20\" cy=\"20\" r=\"5.5\"/><line x1=\"20\" y1=\"8\" x2=\"20\" y2=\"14.5\"/><line x1=\"20\" y1=\"25.5\" x2=\"20\" y2=\"32\"/></svg>"
  },
  "md-brakes": {
    "tint": "tint-rose",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><circle cx=\"20\" cy=\"21\" r=\"10\"/><path d=\"M 10,21 A 10,10 0 0 1 30,21\"/><line x1=\"10\" y1=\"21\" x2=\"10\" y2=\"33\"/><line x1=\"30\" y1=\"21\" x2=\"30\" y2=\"33\"/></svg>"
  },
  "md-bearings": {
    "tint": "tint-mint",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"20\" cy=\"20\" r=\"12.5\"/><circle cx=\"20\" cy=\"20\" r=\"6\"/><circle cx=\"20\" cy=\"10.8\" r=\"2.2\"/><circle cx=\"20\" cy=\"29.2\" r=\"2.2\"/><circle cx=\"10.8\" cy=\"20\" r=\"2.2\"/><circle cx=\"29.2\" cy=\"20\" r=\"2.2\"/></svg>"
  }
},
    formulas: [
  {
    "id": "md-cpl-comp-t",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Compression Coupling Friction Torque",
    "latex": "T = F_f \\left(\\frac{D}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Compression Coupling Friction Torque</span>",
    "legend": [
      [
        "T",
        "torque transmitted by friction"
      ],
      [
        "F<sub>f</sub>",
        "tangential friction force on shaft"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-comp-p",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Compression Coupling Clamping Pressure",
    "latex": "P = \\frac{F}{\\frac{1}{2} L D}",
    "fallbackHtml": "<span class=\"math-var\">Compression Coupling Clamping Pressure</span>",
    "legend": [
      [
        "P",
        "clamping pressure on shaft-muff surface"
      ],
      [
        "F",
        "total bolt clamping force on one side"
      ],
      [
        "L",
        "coupling sleeve length"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-comp-ff",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Compression Coupling Friction Force",
    "latex": "F_f = f P A",
    "fallbackHtml": "<span class=\"math-var\">Compression Coupling Friction Force</span>",
    "legend": [
      [
        "F<sub>f</sub>",
        "total tangential friction force"
      ],
      [
        "f",
        "coefficient of friction (0.3 if not given)"
      ],
      [
        "P",
        "normal clamping pressure"
      ],
      [
        "A",
        "shaft contact area (½πdL)"
      ]
    ]
  },
  {
    "id": "md-cpl-comp-a",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Compression Coupling Contact Area",
    "latex": "A = \\frac{1}{2}\\pi D L",
    "fallbackHtml": "<span class=\"math-var\">Compression Coupling Contact Area</span>",
    "legend": [
      [
        "A",
        "cylindrical contact area per shaft"
      ],
      [
        "D",
        "shaft diameter"
      ],
      [
        "L",
        "total sleeve length"
      ]
    ]
  },
  {
    "id": "md-cpl-comp-fb",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Compression Coupling Force per Bolt",
    "latex": "F_b = \\frac{\\pi}{4} d_b^2 \\sigma_t",
    "fallbackHtml": "<span class=\"math-var\">Compression Coupling Force per Bolt</span>",
    "legend": [
      [
        "F<sub>b</sub>",
        "tensile clamping force per bolt"
      ],
      [
        "d<sub>b</sub>",
        "bolt core / nominal diameter"
      ],
      [
        "σ<sub>t</sub>",
        "permissible tensile stress of bolt"
      ]
    ]
  },
  {
    "id": "md-cpl-comp-f",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Compression Coupling Total Side Bolt Force",
    "latex": "F = F_b \\left(\\frac{n}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Compression Coupling Total Side Bolt Force</span>",
    "legend": [
      [
        "F",
        "total clamping force on one side of shaft"
      ],
      [
        "F<sub>b</sub>",
        "force per bolt"
      ],
      [
        "n",
        "total number of clamping bolts"
      ]
    ]
  },
  {
    "id": "md-cpl-muff-ts",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Muff Coupling Torque (Key Shear)",
    "latex": "T = b \\tau \\left(\\frac{L}{2}\\right)\\left(\\frac{D}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Muff Coupling Torque (Key Shear)</span>",
    "legend": [
      [
        "T",
        "torque capacity based on key shear"
      ],
      [
        "b",
        "key width"
      ],
      [
        "τ",
        "allowable key shear stress"
      ],
      [
        "L",
        "total muff length"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-muff-tc",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Muff Coupling Torque (Key Crushing)",
    "latex": "T = \\sigma_c \\left(\\frac{L}{2}\\right)\\left(\\frac{t}{2}\\right)\\left(\\frac{D}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Muff Coupling Torque (Key Crushing)</span>",
    "legend": [
      [
        "T",
        "torque capacity based on key crushing"
      ],
      [
        "σ<sub>c</sub>",
        "allowable crushing (bearing) stress"
      ],
      [
        "L",
        "total muff length"
      ],
      [
        "t",
        "key thickness"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-muff-ss",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Muff Coupling Sleeve Shear Stress",
    "latex": "\\tau = \\frac{16 T D_o}{\\pi (D_o^4 - D^4)}",
    "fallbackHtml": "<span class=\"math-var\">Muff Coupling Sleeve Shear Stress</span>",
    "legend": [
      [
        "τ",
        "torsional shear stress in hollow muff"
      ],
      [
        "T",
        "transmitted torque"
      ],
      [
        "D<sub>o</sub>",
        "muff outside diameter"
      ],
      [
        "D",
        "shaft (inside) diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-muff-dim",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Muff Coupling Empirical Outer Diameter",
    "latex": "D_o = 2D + 13\\text{ mm}",
    "fallbackHtml": "<span class=\"math-var\">Muff Coupling Empirical Outer Diameter</span>",
    "legend": [
      [
        "D<sub>o</sub>",
        "muff outside diameter (mm)"
      ],
      [
        "D",
        "shaft diameter (mm)"
      ]
    ]
  },
  {
    "id": "md-cpl-muff-len",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Muff Coupling Empirical Length",
    "latex": "L = 3.5\\,D",
    "fallbackHtml": "<span class=\"math-var\">Muff Coupling Empirical Length</span>",
    "legend": [
      [
        "L",
        "total muff sleeve length"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-flg-t",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flange Coupling Torque Capacity",
    "latex": "T = F_t \\left(\\frac{D_{bc}}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Flange Coupling Torque Capacity</span>",
    "legend": [
      [
        "T",
        "transmitted torque"
      ],
      [
        "F<sub>t</sub>",
        "total tangential force at bolt circle"
      ],
      [
        "D<sub>bc</sub>",
        "bolt circle diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-flg-fb",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Flange Coupling Load per Bolt",
    "latex": "F_b = \\frac{F_t}{n}",
    "fallbackHtml": "<span class=\"math-var\">Flange Coupling Load per Bolt</span>",
    "legend": [
      [
        "F<sub>b</sub>",
        "shear/bearing load carried by each bolt"
      ],
      [
        "F<sub>t</sub>",
        "total tangential force (2T / Dbc)"
      ],
      [
        "n",
        "number of bolts on bolt circle"
      ]
    ]
  },
  {
    "id": "md-cpl-flg-sc",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flange Coupling Bolt Bearing Stress",
    "latex": "\\sigma_c = \\frac{2T}{n d_b t D_{bc}} = \\frac{F_b}{t d_b}",
    "fallbackHtml": "<span class=\"math-var\">Flange Coupling Bolt Bearing Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "compressive (bearing) stress on bolt/flange"
      ],
      [
        "T",
        "torque"
      ],
      [
        "n",
        "number of bolts"
      ],
      [
        "d<sub>b</sub>",
        "bolt diameter"
      ],
      [
        "t",
        "flange thickness"
      ],
      [
        "D<sub>bc</sub>",
        "bolt circle diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-flg-ss",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flange Coupling Bolt Shear Stress",
    "latex": "\\tau = \\frac{8T}{\\pi d_b^2 n D_{bc}} = \\frac{F_b}{\\frac{\\pi}{4} d_b^2}",
    "fallbackHtml": "<span class=\"math-var\">Flange Coupling Bolt Shear Stress</span>",
    "legend": [
      [
        "τ",
        "bolt direct shearing stress"
      ],
      [
        "T",
        "torque"
      ],
      [
        "d<sub>b</sub>",
        "bolt diameter"
      ],
      [
        "n",
        "number of bolts"
      ],
      [
        "D<sub>bc</sub>",
        "bolt circle diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-bpin-wb",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bushed-Pin Bearing Load per Pin",
    "latex": "W_b = P_b d_2 l",
    "fallbackHtml": "<span class=\"math-var\">Bushed-Pin Bearing Load per Pin</span>",
    "legend": [
      [
        "W<sub>b</sub>",
        "safe bearing load per rubber-bushed pin"
      ],
      [
        "P<sub>b</sub>",
        "permissible bearing pressure on rubber bush"
      ],
      [
        "d<sub>2</sub>",
        "outer diameter of rubber bush"
      ],
      [
        "l",
        "effective bush contact length"
      ]
    ]
  },
  {
    "id": "md-cpl-bpin-wt",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bushed-Pin Total Bearing Load",
    "latex": "W_t = W_b n",
    "fallbackHtml": "<span class=\"math-var\">Bushed-Pin Total Bearing Load</span>",
    "legend": [
      [
        "W<sub>t</sub>",
        "total tangential bearing load"
      ],
      [
        "W<sub>b</sub>",
        "bearing load per pin"
      ],
      [
        "n",
        "number of pins"
      ]
    ]
  },
  {
    "id": "md-cpl-bpin-sigb",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bushed-Pin Bending Stress",
    "latex": "\\sigma_b = \\frac{W_b\\left(\\frac{l}{2} + x\\right)}{\\frac{\\pi}{32} d_1^3}",
    "fallbackHtml": "<span class=\"math-var\">Bushed-Pin Bending Stress</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "bending stress in steel pin (MPa)"
      ],
      [
        "W<sub>b</sub>",
        "load per pin (N)"
      ],
      [
        "l",
        "bush length (mm)"
      ],
      [
        "x",
        "clearance/gap between flanges (mm)"
      ],
      [
        "d<sub>1</sub>",
        "enlarged steel pin diameter (mm)"
      ]
    ]
  },
  {
    "id": "md-cpl-bpin-ss",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bushed-Pin Direct Shear Stress",
    "latex": "\\tau = \\frac{W_b}{\\frac{\\pi}{4} d_1^2}",
    "fallbackHtml": "<span class=\"math-var\">Bushed-Pin Direct Shear Stress</span>",
    "legend": [
      [
        "τ",
        "direct shear stress in steel pin"
      ],
      [
        "W<sub>b</sub>",
        "load per pin"
      ],
      [
        "d<sub>1</sub>",
        "steel pin diameter"
      ]
    ]
  },
  {
    "id": "md-cpl-bpin-t",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bushed-Pin Torque Transmitted",
    "latex": "T = W_t\\left(\\frac{D_1}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Bushed-Pin Torque Transmitted</span>",
    "legend": [
      [
        "T",
        "torque transmitted by bushed-pin coupling"
      ],
      [
        "W<sub>t</sub>",
        "total tangential load (Wb·n)"
      ],
      [
        "D<sub>1</sub>",
        "pitch circle diameter of pins"
      ]
    ]
  },
  {
    "id": "md-cpl-bpin-smax",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bushed-Pin Max Principal Stress",
    "latex": "\\sigma_{\\max} = \\frac{1}{2}\\left(\\sigma_b + \\sqrt{\\sigma_b^2 + 4 \\tau^2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Bushed-Pin Max Principal Stress</span>",
    "legend": [
      [
        "σ<sub>max</sub>",
        "maximum principal normal stress in pin"
      ],
      [
        "σ<sub>b</sub>",
        "pin bending stress"
      ],
      [
        "τ",
        "pin direct shear stress"
      ]
    ]
  },
  {
    "id": "md-cpl-bpin-ssmax",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Bushed-Pin Max Shear Stress",
    "latex": "\\tau_{\\max} = \\frac{1}{2}\\sqrt{\\sigma_b^2 + 4 \\tau^2}",
    "fallbackHtml": "<span class=\"math-var\">Bushed-Pin Max Shear Stress</span>",
    "legend": [
      [
        "τ<sub>max</sub>",
        "maximum combined shear stress in pin"
      ],
      [
        "σ<sub>b</sub>",
        "pin bending stress"
      ],
      [
        "τ",
        "pin direct shear stress"
      ]
    ]
  },
  {
    "id": "md-pin-kn-rod",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Rod Tensile Stress",
    "latex": "\\sigma_t = \\frac{F}{\\frac{\\pi}{4} D^2}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Rod Tensile Stress</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "tensile stress in solid rod"
      ],
      [
        "F",
        "axial pull load"
      ],
      [
        "D",
        "rod diameter"
      ]
    ]
  },
  {
    "id": "md-pin-kn-eye-t",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Eye Net Tensile Stress",
    "latex": "\\sigma_t = \\frac{F}{(d_o - d) b}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Eye Net Tensile Stress</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "tensile stress across eye net section"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "d<sub>o</sub>",
        "outer eye diameter"
      ],
      [
        "d",
        "pin diameter"
      ],
      [
        "b",
        "eye thickness"
      ]
    ]
  },
  {
    "id": "md-pin-kn-fork-t",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Fork (Clevis) Tensile Stress",
    "latex": "\\sigma_t = \\frac{F}{2 a (d_o - d)}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Fork (Clevis) Tensile Stress</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "tensile stress across double-eye fork"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "a",
        "thickness of each fork jaw"
      ],
      [
        "d<sub>o</sub>",
        "outer fork eye diameter"
      ],
      [
        "d",
        "pin diameter"
      ]
    ]
  },
  {
    "id": "md-pin-kn-eye-c",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Pin-on-Eye Bearing Stress",
    "latex": "\\sigma_c = \\frac{F}{d b}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Pin-on-Eye Bearing Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "crushing/bearing stress on central eye"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "d",
        "pin diameter"
      ],
      [
        "b",
        "eye thickness"
      ]
    ]
  },
  {
    "id": "md-pin-kn-fork-c",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Pin-on-Fork Bearing Stress",
    "latex": "\\sigma_c = \\frac{F}{2 a d}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Pin-on-Fork Bearing Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "crushing/bearing stress on fork jaws"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "a",
        "thickness of each fork jaw"
      ],
      [
        "d",
        "pin diameter"
      ]
    ]
  },
  {
    "id": "md-pin-kn-shear",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Pin Double Shear Stress",
    "latex": "\\tau = \\frac{2F}{\\pi d^2}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Pin Double Shear Stress</span>",
    "legend": [
      [
        "τ",
        "pin shear stress (double shear)"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "d",
        "pin diameter"
      ]
    ]
  },
  {
    "id": "md-pin-kn-tear-eye",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Eye Tear-Out Shear",
    "latex": "\\tau = \\frac{F}{(d_o - d) b}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Eye Tear-Out Shear</span>",
    "legend": [
      [
        "τ",
        "tear-out shear stress in central eye"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "d<sub>o</sub>, d",
        "outer eye and pin diameters"
      ],
      [
        "b",
        "eye thickness"
      ]
    ]
  },
  {
    "id": "md-pin-kn-tear-fork",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Fork Tear-Out Shear",
    "latex": "\\tau = \\frac{F}{2 a (d_o - d)}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Fork Tear-Out Shear</span>",
    "legend": [
      [
        "τ",
        "tear-out shear stress in fork jaws"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "a",
        "single fork jaw thickness"
      ],
      [
        "d<sub>o</sub>, d",
        "outer fork and pin diameters"
      ]
    ]
  },
  {
    "id": "md-pin-kn-bend",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Knuckle Joint Pin Bending Stress",
    "latex": "\\sigma_b = \\frac{M c}{I},\\quad M = \\frac{F b}{8}",
    "fallbackHtml": "<span class=\"math-var\">Knuckle Joint Pin Bending Stress</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "maximum bending stress at pin center"
      ],
      [
        "M",
        "central bending moment (Fb/8)"
      ],
      [
        "c",
        "pin radius (d/2)"
      ],
      [
        "I",
        "pin MOI (πd⁴/64)"
      ]
    ]
  },
  {
    "id": "md-pin-taper-hp",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Taper Pin Diameter (from HP & RPM)",
    "latex": "d = 283\\left(\\frac{\\text{HP}}{N D \\tau}\\right)^{0.5}",
    "fallbackHtml": "<span class=\"math-var\">Taper Pin Diameter (from HP & RPM)</span>",
    "legend": [
      [
        "d",
        "mean taper pin diameter (in.)"
      ],
      [
        "HP",
        "transmitted horsepower"
      ],
      [
        "N",
        "shaft speed (rpm)"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "τ",
        "safe shear stress (psi)"
      ]
    ]
  },
  {
    "id": "md-pin-taper-t",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Taper Pin Diameter (from Torque)",
    "latex": "d = 1.13\\left(\\frac{T}{D \\tau}\\right)^{0.5}",
    "fallbackHtml": "<span class=\"math-var\">Taper Pin Diameter (from Torque)</span>",
    "legend": [
      [
        "d",
        "mean taper pin diameter (in.)"
      ],
      [
        "T",
        "torque (in-lb)"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "τ",
        "safe shear stress (psi)"
      ]
    ]
  },
  {
    "id": "md-pin-taper-s",
    "subject": "machine-design",
    "topics": [
      "md-couplings-pins"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Taper Pin Shear Stress",
    "latex": "\\tau = \\frac{1.27\\,T}{D d^2}",
    "fallbackHtml": "<span class=\"math-var\">Taper Pin Shear Stress</span>",
    "legend": [
      [
        "τ",
        "shear stress in taper pin"
      ],
      [
        "T",
        "transmitted torque"
      ],
      [
        "D",
        "shaft diameter"
      ],
      [
        "d",
        "mean taper pin diameter"
      ]
    ]
  },
  {
    "id": "md-clt-up-t",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Disc Clutch Torque (Uniform Pressure)",
    "latex": "T = \\frac{2}{3} f F \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2} = f F R_m",
    "fallbackHtml": "<span class=\"math-var\">Disc Clutch Torque (Uniform Pressure)</span>",
    "legend": [
      [
        "T",
        "torque capacity per friction surface"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "F",
        "axial clamping force"
      ],
      [
        "r<sub>o</sub>, r<sub>i</sub>",
        "outer and inner lining radii"
      ],
      [
        "R<sub>m</sub>",
        "uniform-pressure mean radius"
      ]
    ]
  },
  {
    "id": "md-clt-up-f",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Disc Clutch Axial Force (Uniform Pressure)",
    "latex": "F = P\\,\\pi (r_o^2 - r_i^2)",
    "fallbackHtml": "<span class=\"math-var\">Disc Clutch Axial Force (Uniform Pressure)</span>",
    "legend": [
      [
        "F",
        "axial engaging force"
      ],
      [
        "P",
        "uniform contact pressure (P = Pmax)"
      ],
      [
        "r<sub>o</sub>, r<sub>i</sub>",
        "outer and inner radii"
      ]
    ]
  },
  {
    "id": "md-clt-up-rm",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Mean Friction Radius (Uniform Pressure)",
    "latex": "R_m = \\frac{2}{3}\\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2} = \\frac{1}{3}\\frac{D_o^3 - D_i^3}{D_o^2 - D_i^2}",
    "fallbackHtml": "<span class=\"math-var\">Mean Friction Radius (Uniform Pressure)</span>",
    "legend": [
      [
        "R<sub>m</sub>",
        "effective friction radius"
      ],
      [
        "r<sub>o</sub>, r<sub>i</sub>",
        "outer and inner radii"
      ],
      [
        "D<sub>o</sub>, D<sub>i</sub>",
        "outer and inner diameters"
      ]
    ]
  },
  {
    "id": "md-clt-uw-t",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Disc Clutch Torque (Uniform Wear)",
    "latex": "T = f F R_m = \\frac{1}{2} f F (r_o + r_i)",
    "fallbackHtml": "<span class=\"math-var\">Disc Clutch Torque (Uniform Wear)</span>",
    "legend": [
      [
        "T",
        "torque capacity per contacting surface"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "F",
        "axial engaging force"
      ],
      [
        "R<sub>m</sub>",
        "mean radius (ro + ri)/2"
      ]
    ]
  },
  {
    "id": "md-clt-uw-rm",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Mean Friction Radius (Uniform Wear)",
    "latex": "R_m = \\frac{r_o + r_i}{2}",
    "fallbackHtml": "<span class=\"math-var\">Mean Friction Radius (Uniform Wear)</span>",
    "legend": [
      [
        "R<sub>m</sub>",
        "uniform-wear mean radius"
      ],
      [
        "r<sub>o</sub>, r<sub>i</sub>",
        "outer and inner lining radii"
      ]
    ]
  },
  {
    "id": "md-clt-uw-pr",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Uniform Wear Pressure Distribution",
    "latex": "P_r = \\frac{P_{\\max} r_i}{r}",
    "fallbackHtml": "<span class=\"math-var\">Uniform Wear Pressure Distribution</span>",
    "legend": [
      [
        "P<sub>r</sub>",
        "contact pressure at radius r"
      ],
      [
        "P<sub>max</sub>",
        "maximum pressure (at inner radius ri)"
      ],
      [
        "r<sub>i</sub>",
        "inner lining radius"
      ],
      [
        "r",
        "radial position"
      ]
    ]
  },
  {
    "id": "md-clt-pave",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Average Axial Pressure (Disc & Cone)",
    "latex": "P_{\\text{ave}} = \\frac{F}{\\pi (r_o^2 - r_i^2)}",
    "fallbackHtml": "<span class=\"math-var\">Average Axial Pressure (Disc & Cone)</span>",
    "legend": [
      [
        "P<sub>ave</sub>",
        "average axial pressure"
      ],
      [
        "F",
        "axial force"
      ],
      [
        "r<sub>o</sub>, r<sub>i</sub>",
        "outer and inner radii"
      ]
    ]
  },
  {
    "id": "md-clt-uw-c",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Uniform Wear Constant (C = p·r)",
    "latex": "C = \\frac{F}{2\\pi (r_o - r_i)}",
    "fallbackHtml": "<span class=\"math-var\">Uniform Wear Constant (C = p·r)</span>",
    "legend": [
      [
        "C",
        "uniform wear constant (P·r)"
      ],
      [
        "F",
        "axial force"
      ],
      [
        "r<sub>o</sub>, r<sub>i</sub>",
        "outer and inner radii"
      ]
    ]
  },
  {
    "id": "md-clt-uw-pmax",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Uniform Wear Max Lining Pressure",
    "latex": "P_{\\max} = \\frac{F}{2\\pi r_i (r_o - r_i)}",
    "fallbackHtml": "<span class=\"math-var\">Uniform Wear Max Lining Pressure</span>",
    "legend": [
      [
        "P<sub>max</sub>",
        "maximum lining pressure (at ri)"
      ],
      [
        "F",
        "axial clamping force"
      ],
      [
        "r<sub>i</sub>, r<sub>o</sub>",
        "inner and outer radii"
      ]
    ]
  },
  {
    "id": "md-clt-cone-t",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Cone Clutch Torque Capacity",
    "latex": "T = \\frac{f F R_m}{\\sin\\alpha}",
    "fallbackHtml": "<span class=\"math-var\">Cone Clutch Torque Capacity</span>",
    "legend": [
      [
        "T",
        "torque capacity"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "F",
        "axial engaging force"
      ],
      [
        "R<sub>m</sub>",
        "mean radius (matching wear or pressure theory)"
      ],
      [
        "α",
        "semi-cone angle"
      ]
    ]
  },
  {
    "id": "md-clt-cone-fn",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cone Clutch Normal Force",
    "latex": "F_n = \\frac{F}{\\sin\\alpha}",
    "fallbackHtml": "<span class=\"math-var\">Cone Clutch Normal Force</span>",
    "legend": [
      [
        "F<sub>n</sub>",
        "total normal force on conical face"
      ],
      [
        "F",
        "axial clamping force"
      ],
      [
        "α",
        "semi-cone angle"
      ]
    ]
  },
  {
    "id": "md-clt-cone-an",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Cone Clutch Frictional Contact Area",
    "latex": "A_n = \\pi D_m b",
    "fallbackHtml": "<span class=\"math-var\">Cone Clutch Frictional Contact Area</span>",
    "legend": [
      [
        "A<sub>n</sub>",
        "conical frustum contact surface area"
      ],
      [
        "D<sub>m</sub>",
        "mean diameter (D + d)/2"
      ],
      [
        "b",
        "conical slant face width"
      ]
    ]
  },
  {
    "id": "md-clt-cone-b",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cone Clutch Slant Face Width",
    "latex": "b = \\frac{D - d}{2\\sin\\alpha}",
    "fallbackHtml": "<span class=\"math-var\">Cone Clutch Slant Face Width</span>",
    "legend": [
      [
        "b",
        "slant face width"
      ],
      [
        "D, d",
        "outer and inner cone diameters"
      ],
      [
        "α",
        "semi-cone angle"
      ]
    ]
  },
  {
    "id": "md-clt-cone-pn",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Cone Clutch Normal Pressure",
    "latex": "P_n = \\frac{F}{\\pi (r_o^2 - r_i^2)}",
    "fallbackHtml": "<span class=\"math-var\">Cone Clutch Normal Pressure</span>",
    "legend": [
      [
        "P<sub>n</sub>",
        "normal lining pressure (Fn / An)"
      ],
      [
        "F",
        "axial force"
      ],
      [
        "r<sub>o</sub>, r<sub>i</sub>",
        "outer and inner radii"
      ]
    ]
  },
  {
    "id": "md-clt-cone-fe",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cone Clutch Axial Engaging Force",
    "latex": "F_e = F_n (\\sin\\alpha + f\\cos\\alpha)",
    "fallbackHtml": "<span class=\"math-var\">Cone Clutch Axial Engaging Force</span>",
    "legend": [
      [
        "F<sub>e</sub>",
        "axial force required to push cone into engagement"
      ],
      [
        "F<sub>n</sub>",
        "normal force on cone face"
      ],
      [
        "α",
        "semi-cone angle"
      ],
      [
        "f",
        "coefficient of friction"
      ]
    ]
  },
  {
    "id": "md-clt-cone-fd",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cone Clutch Axial Disengaging Force",
    "latex": "F_d = F_n (f\\cos\\alpha - \\sin\\alpha)",
    "fallbackHtml": "<span class=\"math-var\">Cone Clutch Axial Disengaging Force</span>",
    "legend": [
      [
        "F<sub>d</sub>",
        "axial pull force required to disengage"
      ],
      [
        "F<sub>n</sub>",
        "normal force"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "α",
        "semi-cone angle"
      ]
    ]
  },
  {
    "id": "md-clt-multi-disc",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Multiple-Disk Clutch Torque",
    "latex": "T = n f F R_m,\\quad n = n_1 + n_2 - 1",
    "fallbackHtml": "<span class=\"math-var\">Multiple-Disk Clutch Torque</span>",
    "legend": [
      [
        "T",
        "total torque capacity"
      ],
      [
        "n",
        "number of active pairs of friction surfaces"
      ],
      [
        "n<sub>1</sub>, n<sub>2</sub>",
        "disks on driving and driven shafts"
      ],
      [
        "f, F, R<sub>m</sub>",
        "friction coeff., axial force, mean radius"
      ]
    ]
  },
  {
    "id": "md-clt-multi-cone",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Multiple-Cone Clutch Torque",
    "latex": "T = \\frac{n f F R_m}{\\sin\\alpha}",
    "fallbackHtml": "<span class=\"math-var\">Multiple-Cone Clutch Torque</span>",
    "legend": [
      [
        "T",
        "total torque capacity"
      ],
      [
        "n",
        "number of contacting conical surfaces (even)"
      ],
      [
        "f, F, R<sub>m</sub>",
        "friction coeff., axial force, mean radius"
      ],
      [
        "α",
        "semi-cone angle"
      ]
    ]
  },
  {
    "id": "md-clt-energy",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Clutch Slip Energy Dissipated",
    "latex": "\\Delta E = \\frac{I_m (\\omega_o^2 - \\omega_f^2)}{2g}",
    "fallbackHtml": "<span class=\"math-var\">Clutch Slip Energy Dissipated</span>",
    "legend": [
      [
        "ΔE",
        "energy dissipated as heat during slip"
      ],
      [
        "I<sub>m</sub>",
        "weight moment of inertia (W k²)"
      ],
      [
        "ω<sub>o</sub>, ω<sub>f</sub>",
        "initial and final angular speeds (rad/s)"
      ],
      [
        "g",
        "gravitational acceleration"
      ]
    ]
  },
  {
    "id": "md-clt-heat",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Clutch Heat Generated (Btu)",
    "latex": "H = \\frac{\\Delta E}{9336}",
    "fallbackHtml": "<span class=\"math-var\">Clutch Heat Generated (Btu)</span>",
    "legend": [
      [
        "H",
        "heat generated (Btu)"
      ],
      [
        "ΔE",
        "energy dissipated (in-lb)"
      ]
    ]
  },
  {
    "id": "md-clt-temp",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Clutch Temperature Rise",
    "latex": "\\Delta T = \\frac{H}{C_p w}",
    "fallbackHtml": "<span class=\"math-var\">Clutch Temperature Rise</span>",
    "legend": [
      [
        "ΔT",
        "temperature rise (°F)"
      ],
      [
        "H",
        "heat absorbed (Btu)"
      ],
      [
        "C<sub>p</sub>",
        "specific heat (≈ 0.12 Btu/lb·°F for steel/cast iron)"
      ],
      [
        "w",
        "weight of heat-absorbing clutch parts (lb)"
      ]
    ]
  },
  {
    "id": "md-clt-cent-fc",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Centrifugal Clutch Shoe Force",
    "latex": "F_c = m \\omega^2 r",
    "fallbackHtml": "<span class=\"math-var\">Centrifugal Clutch Shoe Force</span>",
    "legend": [
      [
        "F<sub>c</sub>",
        "outward centrifugal force per shoe"
      ],
      [
        "m",
        "mass of one shoe"
      ],
      [
        "ω",
        "running angular speed (rad/s)"
      ],
      [
        "r",
        "radial distance to shoe c.g."
      ]
    ]
  },
  {
    "id": "md-clt-cent-fs",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Centrifugal Clutch Spring Force",
    "latex": "F_s = m \\omega_1^2 r",
    "fallbackHtml": "<span class=\"math-var\">Centrifugal Clutch Spring Force</span>",
    "legend": [
      [
        "F<sub>s</sub>",
        "inward restraining spring force per shoe"
      ],
      [
        "m",
        "mass of one shoe"
      ],
      [
        "ω<sub>1</sub>",
        "engagement angular speed (rad/s)"
      ],
      [
        "r",
        "radial c.g. distance of shoe"
      ]
    ]
  },
  {
    "id": "md-clt-cent-fnet",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Centrifugal Clutch Net Radial Force",
    "latex": "F_{\\text{net}} = F_c - F_s",
    "fallbackHtml": "<span class=\"math-var\">Centrifugal Clutch Net Radial Force</span>",
    "legend": [
      [
        "F<sub>net</sub>",
        "net outward normal force per shoe"
      ],
      [
        "F<sub>c</sub>",
        "centrifugal force at running speed"
      ],
      [
        "F<sub>s</sub>",
        "inward spring force at engagement speed"
      ]
    ]
  },
  {
    "id": "md-clt-cent-t",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Centrifugal Clutch Total Torque",
    "latex": "T_f = n f R (F_c - F_s)",
    "fallbackHtml": "<span class=\"math-var\">Centrifugal Clutch Total Torque</span>",
    "legend": [
      [
        "T<sub>f</sub>",
        "total frictional torque"
      ],
      [
        "n",
        "number of shoes"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "R",
        "inside radius of drum"
      ],
      [
        "F<sub>c</sub> − F<sub>s</sub>",
        "net radial force per shoe"
      ]
    ]
  },
  {
    "id": "md-clt-cent-p",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Centrifugal Clutch Shoe Pressure",
    "latex": "P = \\frac{F_{\\text{net}}}{A_c},\\quad A_c = R\\theta_{\\text{rad}} b",
    "fallbackHtml": "<span class=\"math-var\">Centrifugal Clutch Shoe Pressure</span>",
    "legend": [
      [
        "P",
        "lining contact pressure"
      ],
      [
        "F<sub>net</sub>",
        "net radial force per shoe"
      ],
      [
        "A<sub>c</sub>",
        "contact area per shoe (S·b)"
      ],
      [
        "R, θ<sub>rad</sub>, b",
        "drum radius, subtended angle (rad), shoe width"
      ]
    ]
  },
  {
    "id": "md-clt-start-t",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Clutch Accelerating Torque",
    "latex": "T = I_m \\alpha = m k^2 \\frac{\\Delta\\omega}{t}",
    "fallbackHtml": "<span class=\"math-var\">Clutch Accelerating Torque</span>",
    "legend": [
      [
        "T",
        "starting/accelerating torque"
      ],
      [
        "I<sub>m</sub>",
        "mass moment of inertia (m k²)"
      ],
      [
        "α",
        "angular acceleration (Δω / t)"
      ],
      [
        "Δω, t",
        "speed change (rad/s) and acceleration time (s)"
      ]
    ]
  },
  {
    "id": "md-clt-start-rpm",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Clutch Accelerating Torque (English RPM)",
    "latex": "T = \\frac{w R^2 \\Delta N}{308\\,t}",
    "fallbackHtml": "<span class=\"math-var\">Clutch Accelerating Torque (English RPM)</span>",
    "legend": [
      [
        "T",
        "accelerating torque (ft-lb)"
      ],
      [
        "w R<sup>2</sup>",
        "flywheel/inertia effect WK² (lb-ft²)"
      ],
      [
        "ΔN",
        "change in speed (rpm)"
      ],
      [
        "t",
        "acceleration time (s)"
      ]
    ]
  },
  {
    "id": "md-clt-diskbrk-t",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Caliper Disk Brake Torque",
    "latex": "T = n_s f F R_m",
    "fallbackHtml": "<span class=\"math-var\">Caliper Disk Brake Torque</span>",
    "legend": [
      [
        "T",
        "braking torque"
      ],
      [
        "n<sub>s</sub>",
        "number of friction pad surfaces (usually 2)"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "F",
        "caliper clamping force"
      ],
      [
        "R<sub>m</sub>",
        "mean pad radius"
      ]
    ]
  },
  {
    "id": "md-clt-diskbrk-a",
    "subject": "machine-design",
    "topics": [
      "md-clutches"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Disk Brake Pad Effective Area (Uniform Wear)",
    "latex": "A = 2\\pi r_i (r_o - r_i)\\frac{\\theta}{360^\\circ}",
    "fallbackHtml": "<span class=\"math-var\">Disk Brake Pad Effective Area (Uniform Wear)</span>",
    "legend": [
      [
        "A",
        "effective uniform-wear pad load area (F / Pmax)"
      ],
      [
        "r<sub>i</sub>, r<sub>o</sub>",
        "inner and outer pad radii"
      ],
      [
        "θ",
        "angular span of pad (degrees)"
      ]
    ]
  },
  {
    "id": "md-brk-band-ratio",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Band Brake Tension Ratio",
    "latex": "\\frac{F_1}{F_2} = e^{f\\theta}",
    "fallbackHtml": "<span class=\"math-var\">Band Brake Tension Ratio</span>",
    "legend": [
      [
        "F<sub>1</sub>",
        "tight-side band tension"
      ],
      [
        "F<sub>2</sub>",
        "slack-side band tension"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "θ",
        "wrap (contact) angle (radians)"
      ]
    ]
  },
  {
    "id": "md-brk-band-t",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Band Brake Braking Torque",
    "latex": "T = (F_1 - F_2)\\frac{D}{2}",
    "fallbackHtml": "<span class=\"math-var\">Band Brake Braking Torque</span>",
    "legend": [
      [
        "T",
        "braking torque"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "tight and slack band tensions"
      ],
      [
        "D",
        "brake drum diameter"
      ]
    ]
  },
  {
    "id": "md-brk-band-fb",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Simple Band Brake Operating Force",
    "latex": "F_B = F_2\\left(\\frac{a}{L}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Simple Band Brake Operating Force</span>",
    "legend": [
      [
        "F<sub>B</sub>",
        "applied lever force"
      ],
      [
        "F<sub>2</sub>",
        "slack-side tension attached to lever"
      ],
      [
        "a",
        "pivot-to-band pin distance"
      ],
      [
        "L",
        "pivot-to-handle lever length"
      ]
    ]
  },
  {
    "id": "md-brk-diff-ccw",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Differential Band Brake Force (CCW)",
    "latex": "F_B = \\frac{b F_1 - a F_2}{L}",
    "fallbackHtml": "<span class=\"math-var\">Differential Band Brake Force (CCW)</span>",
    "legend": [
      [
        "F<sub>B</sub>",
        "lever actuating force"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "tight and slack tensions"
      ],
      [
        "a, b",
        "moment arms on opposite sides of pivot"
      ],
      [
        "L",
        "lever length"
      ]
    ]
  },
  {
    "id": "md-brk-diff-cw",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Differential Band Brake Force (CW)",
    "latex": "F_B = \\frac{b F_2 - a F_1}{L}",
    "fallbackHtml": "<span class=\"math-var\">Differential Band Brake Force (CW)</span>",
    "legend": [
      [
        "F<sub>B</sub>",
        "lever actuating force"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "tight and slack tensions"
      ],
      [
        "a, b",
        "moment arms from pivot"
      ],
      [
        "L",
        "lever length"
      ]
    ]
  },
  {
    "id": "md-brk-diff-lock",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Differential Band Brake Self-Locking",
    "latex": "F_B \\le 0",
    "fallbackHtml": "<span class=\"math-var\">Differential Band Brake Self-Locking</span>",
    "legend": [
      [
        "F<sub>B</sub>",
        "required actuating lever force"
      ]
    ]
  },
  {
    "id": "md-brk-band-st",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Band Brake Tensile Stress",
    "latex": "\\sigma_t = \\frac{F_1}{b t}",
    "fallbackHtml": "<span class=\"math-var\">Band Brake Tensile Stress</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "tensile stress in steel band"
      ],
      [
        "F<sub>1</sub>",
        "maximum (tight-side) tension"
      ],
      [
        "b",
        "band width"
      ],
      [
        "t",
        "steel band thickness"
      ]
    ]
  },
  {
    "id": "md-brk-band-pmax",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Band Brake Max Lining Pressure",
    "latex": "P_{\\max} = \\frac{2 F_1}{D b}",
    "fallbackHtml": "<span class=\"math-var\">Band Brake Max Lining Pressure</span>",
    "legend": [
      [
        "P<sub>max</sub>",
        "maximum radial pressure (at tight end)"
      ],
      [
        "F<sub>1</sub>",
        "tight-side tension"
      ],
      [
        "D",
        "drum diameter"
      ],
      [
        "b",
        "band width"
      ]
    ]
  },
  {
    "id": "md-brk-band-thick",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Band Thickness from Lining Pressure",
    "latex": "t = \\frac{P_{\\max} D}{2 \\sigma_t}",
    "fallbackHtml": "<span class=\"math-var\">Band Thickness from Lining Pressure</span>",
    "legend": [
      [
        "t",
        "required steel band thickness"
      ],
      [
        "P<sub>max</sub>",
        "allowable lining pressure"
      ],
      [
        "D",
        "drum diameter"
      ],
      [
        "σ<sub>t</sub>",
        "allowable band tensile stress"
      ]
    ]
  },
  {
    "id": "md-brk-blk-ccw",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Single Block Brake Lever Force (CCW)",
    "latex": "R = \\frac{N a + F c}{a + b}",
    "fallbackHtml": "<span class=\"math-var\">Single Block Brake Lever Force (CCW)</span>",
    "legend": [
      [
        "R",
        "applied lever force"
      ],
      [
        "N",
        "normal force on block"
      ],
      [
        "F",
        "tangential friction force"
      ],
      [
        "a, b, c",
        "lever arms and pivot offset c"
      ]
    ]
  },
  {
    "id": "md-brk-blk-cw",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Single Block Brake Lever Force (CW)",
    "latex": "R = \\frac{N a - F c}{a + b}",
    "fallbackHtml": "<span class=\"math-var\">Single Block Brake Lever Force (CW)</span>",
    "legend": [
      [
        "R",
        "applied lever force"
      ],
      [
        "N",
        "normal force on block"
      ],
      [
        "F",
        "tangential friction force"
      ],
      [
        "a, b, c",
        "lever arms and pivot offset c"
      ]
    ]
  },
  {
    "id": "md-brk-blk-f",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Long-Shoe Block Brake Friction Force",
    "latex": "F = N f\\left[\\frac{4\\sin\\theta}{2\\theta_{\\text{rad}} + \\sin 2\\theta}\\right]",
    "fallbackHtml": "<span class=\"math-var\">Long-Shoe Block Brake Friction Force</span>",
    "legend": [
      [
        "F",
        "equivalent tangential friction force"
      ],
      [
        "N",
        "normal force on shoe"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "2θ",
        "total angle of contact subtended by block"
      ]
    ]
  },
  {
    "id": "md-brk-blk-t",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Single Block Brake Torque",
    "latex": "T = F\\left(\\frac{D}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Single Block Brake Torque</span>",
    "legend": [
      [
        "T",
        "braking torque"
      ],
      [
        "F",
        "friction force on shoe (fP short, f’P long)"
      ],
      [
        "D",
        "drum diameter"
      ]
    ]
  },
  {
    "id": "md-brk-blk-pmax-p",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Block Brake Normal Force (from Max Pressure)",
    "latex": "N = \\frac{P_{\\max} b r (2\\theta_{\\text{rad}} + \\sin 2\\theta)}{2}",
    "fallbackHtml": "<span class=\"math-var\">Block Brake Normal Force (from Max Pressure)</span>",
    "legend": [
      [
        "N",
        "resultant normal force on block"
      ],
      [
        "P<sub>max</sub>",
        "maximum lining pressure (at center of shoe)"
      ],
      [
        "b",
        "shoe face width"
      ],
      [
        "r",
        "drum radius"
      ],
      [
        "2θ",
        "total subtended contact angle"
      ]
    ]
  },
  {
    "id": "md-brk-blk-pmax-t",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Block Brake Torque (from Max Pressure)",
    "latex": "T = 2 f P_{\\max} b r^2 \\sin\\theta",
    "fallbackHtml": "<span class=\"math-var\">Block Brake Torque (from Max Pressure)</span>",
    "legend": [
      [
        "T",
        "braking torque"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "P<sub>max</sub>",
        "maximum lining pressure"
      ],
      [
        "b",
        "shoe width"
      ],
      [
        "r",
        "drum radius"
      ],
      [
        "θ",
        "half contact angle"
      ]
    ]
  },
  {
    "id": "md-brk-dbl-t",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Double Block Brake Total Torque",
    "latex": "T = (F_L + F_R)\\left(\\frac{D}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Double Block Brake Total Torque</span>",
    "legend": [
      [
        "T",
        "total braking torque"
      ],
      [
        "F<sub>L</sub>, F<sub>R</sub>",
        "left and right shoe friction forces"
      ],
      [
        "D",
        "drum diameter"
      ]
    ]
  },
  {
    "id": "md-brk-ek-trans",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Brake Kinetic Energy (Translation)",
    "latex": "E_k = \\frac{1}{2} m (v_o^2 - v_f^2)",
    "fallbackHtml": "<span class=\"math-var\">Brake Kinetic Energy (Translation)</span>",
    "legend": [
      [
        "E<sub>k</sub>",
        "translational kinetic energy absorbed"
      ],
      [
        "m",
        "moving mass (W / g)"
      ],
      [
        "v<sub>o</sub>, v<sub>f</sub>",
        "initial and final velocities"
      ]
    ]
  },
  {
    "id": "md-brk-ek-rot",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Brake Kinetic Energy (Rotation)",
    "latex": "E_k = \\frac{1}{2} I_m (\\omega_o^2 - \\omega_f^2)",
    "fallbackHtml": "<span class=\"math-var\">Brake Kinetic Energy (Rotation)</span>",
    "legend": [
      [
        "E<sub>k</sub>",
        "rotational kinetic energy absorbed"
      ],
      [
        "I<sub>m</sub>",
        "mass moment of inertia (m k²)"
      ],
      [
        "ω<sub>o</sub>, ω<sub>f</sub>",
        "initial and final angular speeds (rad/s)"
      ]
    ]
  },
  {
    "id": "md-brk-hg-tot",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Total Brake Heat Generated",
    "latex": "H_g = E_k + E_p",
    "fallbackHtml": "<span class=\"math-var\">Total Brake Heat Generated</span>",
    "legend": [
      [
        "H<sub>g</sub>",
        "total mechanical energy converted to heat"
      ],
      [
        "E<sub>k</sub>",
        "kinetic energy absorbed"
      ],
      [
        "E<sub>p</sub>",
        "potential energy released (W·h when lowering a load)"
      ]
    ]
  },
  {
    "id": "md-brk-hg-rate",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Friction Heat Generation Rate",
    "latex": "H_g = f P_n A v",
    "fallbackHtml": "<span class=\"math-var\">Friction Heat Generation Rate</span>",
    "legend": [
      [
        "H<sub>g</sub>",
        "rate of heat generation (friction power)"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "P<sub>n</sub>",
        "normal lining pressure"
      ],
      [
        "A",
        "projected contact area"
      ],
      [
        "v",
        "peripheral drum velocity"
      ]
    ]
  },
  {
    "id": "md-brk-hd",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Brake Heat Dissipated to Air",
    "latex": "H_d = h A_r (t_2 - t_1)",
    "fallbackHtml": "<span class=\"math-var\">Brake Heat Dissipated to Air</span>",
    "legend": [
      [
        "H<sub>d</sub>",
        "heat dissipation rate to ambient air"
      ],
      [
        "h",
        "combined convection/radiation heat transfer coeff."
      ],
      [
        "A<sub>r</sub>",
        "radiating surface area of drum"
      ],
      [
        "t<sub>2</sub>, t<sub>1</sub>",
        "drum temperature and ambient air temperature"
      ]
    ]
  },
  {
    "id": "md-brk-shoe-t",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Internal Shoe Brake Torque (Both Shoes)",
    "latex": "T = f b r^2 \\frac{\\cos\\theta_1 - \\cos\\theta_2}{\\sin\\theta_m}(P_R + P_L)",
    "fallbackHtml": "<span class=\"math-var\">Internal Shoe Brake Torque (Both Shoes)</span>",
    "legend": [
      [
        "T",
        "total braking torque"
      ],
      [
        "f, b, r",
        "friction coeff., shoe width, drum radius"
      ],
      [
        "θ<sub>1</sub>, θ<sub>2</sub>",
        "start and end lining angles from pivot line"
      ],
      [
        "θ<sub>m</sub>",
        "angle of max pressure (90° if θ2 ≥ 90°, else θ2)"
      ],
      [
        "P<sub>R</sub>, P<sub>L</sub>",
        "max pressures on right and left shoes"
      ]
    ]
  },
  {
    "id": "md-brk-shoe-p",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Internal Shoe Lining Pressure at Angle θ",
    "latex": "P = P_R \\frac{\\sin\\theta}{\\sin\\theta_m}",
    "fallbackHtml": "<span class=\"math-var\">Internal Shoe Lining Pressure at Angle θ</span>",
    "legend": [
      [
        "P",
        "local normal pressure at angle θ"
      ],
      [
        "P<sub>R</sub>",
        "maximum lining pressure on shoe"
      ],
      [
        "θ",
        "angular coordinate from pivot line"
      ],
      [
        "θ<sub>m</sub>",
        "angle where max pressure occurs"
      ]
    ]
  },
  {
    "id": "md-brk-shoe-mf",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Internal Shoe Friction Moment (Mf)",
    "latex": "M_f = \\frac{f P_R b r}{\\sin\\theta_m}\\int_{\\theta_1}^{\\theta_2} \\sin\\theta\\,(r - a\\cos\\theta)\\,d\\theta",
    "fallbackHtml": "<span class=\"math-var\">Internal Shoe Friction Moment (Mf)</span>",
    "legend": [
      [
        "M<sub>f</sub>",
        "moment of friction forces about shoe pivot"
      ],
      [
        "f, P<sub>R</sub>, b, r",
        "friction, max pressure, width, drum radius"
      ],
      [
        "a",
        "distance from drum center to shoe pivot"
      ],
      [
        "θ<sub>1</sub>, θ<sub>2</sub>, θ<sub>m</sub>",
        "lining angles and max-pressure angle"
      ]
    ]
  },
  {
    "id": "md-brk-shoe-mn",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Internal Shoe Normal Moment (Mn)",
    "latex": "M_n = \\frac{P_R b r a}{\\sin\\theta_m}\\int_{\\theta_1}^{\\theta_2} \\sin^2\\theta\\,d\\theta",
    "fallbackHtml": "<span class=\"math-var\">Internal Shoe Normal Moment (Mn)</span>",
    "legend": [
      [
        "M<sub>n</sub>",
        "moment of normal lining forces about shoe pivot"
      ],
      [
        "P<sub>R</sub>, b, r",
        "max pressure, shoe width, drum radius"
      ],
      [
        "a",
        "drum-center to pivot distance"
      ],
      [
        "θ<sub>1</sub>, θ<sub>2</sub>, θ<sub>m</sub>",
        "lining angles and max-pressure angle"
      ]
    ]
  },
  {
    "id": "md-brk-shoe-fr",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Internal Shoe Force (Self-Energizing Right)",
    "latex": "F = \\frac{M_n - M_f}{c}",
    "fallbackHtml": "<span class=\"math-var\">Internal Shoe Force (Self-Energizing Right)</span>",
    "legend": [
      [
        "F",
        "actuating cam/cylinder force"
      ],
      [
        "M<sub>n</sub>",
        "normal-force moment about pivot"
      ],
      [
        "M<sub>f</sub>",
        "friction-force moment about pivot"
      ],
      [
        "c",
        "perpendicular moment arm of F to pivot"
      ]
    ]
  },
  {
    "id": "md-brk-shoe-fl",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Internal Shoe Force (Trailing Left Shoe)",
    "latex": "F = \\frac{M_n' + M_f'}{c}",
    "fallbackHtml": "<span class=\"math-var\">Internal Shoe Force (Trailing Left Shoe)</span>",
    "legend": [
      [
        "F",
        "actuating force"
      ],
      [
        "M<sub>n</sub>', M<sub>f</sub>'",
        "normal and friction moments on trailing shoe (scaled by PL/PR)"
      ],
      [
        "c",
        "moment arm of F about pivot"
      ]
    ]
  },
  {
    "id": "md-brk-shoe-pl",
    "subject": "machine-design",
    "topics": [
      "md-brakes"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Internal Shoe Trailing Max Pressure (PL)",
    "latex": "P_L = \\frac{c F P_R}{M_n + M_f}",
    "fallbackHtml": "<span class=\"math-var\">Internal Shoe Trailing Max Pressure (PL)</span>",
    "legend": [
      [
        "P<sub>L</sub>",
        "maximum pressure on left (trailing) shoe"
      ],
      [
        "c, F",
        "actuating moment arm and force"
      ],
      [
        "P<sub>R</sub>",
        "max pressure on right (leading) shoe"
      ],
      [
        "M<sub>n</sub>, M<sub>f</sub>",
        "normal and friction moments evaluated at PR"
      ]
    ]
  },
  {
    "id": "md-brg-newton-visc",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Newton's Law of Viscosity",
    "latex": "\\tau = \\mu \\frac{dv}{dy}",
    "fallbackHtml": "<span class=\"math-var\">Newton's Law of Viscosity</span>",
    "legend": [
      [
        "τ",
        "fluid shear stress (F / A)"
      ],
      [
        "μ",
        "dynamic (absolute) viscosity"
      ],
      [
        "dv/dy",
        "velocity gradient across oil film"
      ]
    ]
  },
  {
    "id": "md-brg-visc-thin",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thin-Film Dynamic Viscosity",
    "latex": "\\mu = \\frac{\\tau h}{v}",
    "fallbackHtml": "<span class=\"math-var\">Thin-Film Dynamic Viscosity</span>",
    "legend": [
      [
        "μ",
        "dynamic viscosity"
      ],
      [
        "τ",
        "shear stress (F / A)"
      ],
      [
        "h",
        "oil film thickness (gap)"
      ],
      [
        "v",
        "relative sliding velocity"
      ]
    ]
  },
  {
    "id": "md-brg-mu-nu",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Dynamic from Kinematic Viscosity",
    "latex": "\\mu = \\rho \\nu",
    "fallbackHtml": "<span class=\"math-var\">Dynamic from Kinematic Viscosity</span>",
    "legend": [
      [
        "μ",
        "dynamic (absolute) viscosity"
      ],
      [
        "ρ",
        "lubricant mass density"
      ],
      [
        "ν",
        "kinematic viscosity (1 stoke = 1 cm²/s)"
      ]
    ]
  },
  {
    "id": "md-brg-reyn",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Centipoise to Reyn Conversion",
    "latex": "\\mu_{\\text{reyn}} = \\frac{\\mu_{\\text{cP}}}{6.89 \\times 10^6}",
    "fallbackHtml": "<span class=\"math-var\">Centipoise to Reyn Conversion</span>",
    "legend": [
      [
        "μ<sub>reyn</sub>",
        "dynamic viscosity in reyn (lb·s/in²)"
      ],
      [
        "μ<sub>cP</sub>",
        "dynamic viscosity in centipoise (mPa·s)"
      ]
    ]
  },
  {
    "id": "md-brg-ssu",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Saybolt Seconds Universal (SSU) to cSt",
    "latex": "\\nu_{\\text{cSt}} = 0.22\\,\\text{SSU} - \\frac{180}{\\text{SSU}}",
    "fallbackHtml": "<span class=\"math-var\">Saybolt Seconds Universal (SSU) to cSt</span>",
    "legend": [
      [
        "ν<sub>cSt</sub>",
        "kinematic viscosity (centistokes = mm²/s)"
      ],
      [
        "SSU",
        "Saybolt universal viscosity (seconds)"
      ]
    ]
  },
  {
    "id": "md-brg-hg",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Journal Bearing Friction Heat Generated",
    "latex": "H_g = f F v,\\quad v = \\pi D N",
    "fallbackHtml": "<span class=\"math-var\">Journal Bearing Friction Heat Generated</span>",
    "legend": [
      [
        "H<sub>g</sub>",
        "frictional heat generated"
      ],
      [
        "f",
        "bearing coefficient of friction"
      ],
      [
        "F",
        "radial shaft load"
      ],
      [
        "v",
        "journal surface speed (πDN)"
      ]
    ]
  },
  {
    "id": "md-brg-hd-mckee",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Journal Bearing Heat Dissipated (McKee)",
    "latex": "H_d = \\frac{(\\Delta t + 33)^2 L D}{k}",
    "fallbackHtml": "<span class=\"math-var\">Journal Bearing Heat Dissipated (McKee)</span>",
    "legend": [
      [
        "H<sub>d</sub>",
        "heat dissipated (ft-lb/min)"
      ],
      [
        "Δt",
        "bearing-to-air temperature rise (tb − to, °F)"
      ],
      [
        "L, D",
        "bearing length and diameter (in.)"
      ],
      [
        "k",
        "housing constant (31 heavy duty, 55 light duty)"
      ]
    ]
  },
  {
    "id": "md-brg-hd-btu",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Journal Bearing Heat Dissipated (Btu/min)",
    "latex": "H_d = \\frac{C_h L D}{778}",
    "fallbackHtml": "<span class=\"math-var\">Journal Bearing Heat Dissipated (Btu/min)</span>",
    "legend": [
      [
        "H<sub>d</sub>",
        "heat dissipated (Btu/min)"
      ],
      [
        "C<sub>h</sub>",
        "heat-dissipation coefficient (ft-lb/min·in²)"
      ],
      [
        "L, D",
        "bearing length and diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-brg-clearance",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Journal Bearing Clearance & Ratio",
    "latex": "C_r = R - r,\\quad \\frac{C_d}{d} = \\frac{D - d}{d}",
    "fallbackHtml": "<span class=\"math-var\">Journal Bearing Clearance & Ratio</span>",
    "legend": [
      [
        "C<sub>r</sub>, C<sub>d</sub>",
        "radial and diametral clearance (Cd = 2Cr)"
      ],
      [
        "R, r",
        "bearing bore and journal radii"
      ],
      [
        "D, d",
        "bearing bore and journal diameters"
      ]
    ]
  },
  {
    "id": "md-brg-ho",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Minimum Oil Film Thickness",
    "latex": "h_o = R - (r + e) = C_r(1 - \\varepsilon)",
    "fallbackHtml": "<span class=\"math-var\">Minimum Oil Film Thickness</span>",
    "legend": [
      [
        "h<sub>o</sub>",
        "minimum lubricant film thickness"
      ],
      [
        "R, r",
        "bearing and journal radii"
      ],
      [
        "e",
        "journal eccentricity"
      ],
      [
        "C<sub>r</sub>, ε",
        "radial clearance and eccentricity ratio"
      ]
    ]
  },
  {
    "id": "md-brg-ecc",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Journal Bearing Eccentricity Ratio",
    "latex": "\\varepsilon = \\frac{e}{C_r} = 1 - \\frac{h_o}{C_r}",
    "fallbackHtml": "<span class=\"math-var\">Journal Bearing Eccentricity Ratio</span>",
    "legend": [
      [
        "ε",
        "eccentricity ratio (0 ≤ ε < 1)"
      ],
      [
        "e",
        "center offset between journal and bearing"
      ],
      [
        "C<sub>r</sub>",
        "radial clearance"
      ],
      [
        "h<sub>o</sub>",
        "minimum film thickness"
      ]
    ]
  },
  {
    "id": "md-brg-press",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Journal Bearing Projected Pressure",
    "latex": "P = \\frac{F}{L d}",
    "fallbackHtml": "<span class=\"math-var\">Journal Bearing Projected Pressure</span>",
    "legend": [
      [
        "P",
        "unit bearing load (projected pressure)"
      ],
      [
        "F",
        "radial shaft load"
      ],
      [
        "L",
        "bearing length"
      ],
      [
        "d",
        "journal diameter"
      ]
    ]
  },
  {
    "id": "md-brg-sommerfeld",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Sommerfeld Number (Bearing Characteristic)",
    "latex": "S = \\frac{\\mu N}{P}\\left(\\frac{r}{C_r}\\right)^2",
    "fallbackHtml": "<span class=\"math-var\">Sommerfeld Number (Bearing Characteristic)</span>",
    "legend": [
      [
        "S",
        "dimensionless Sommerfeld number"
      ],
      [
        "μ",
        "dynamic viscosity (Pa·s or reyn)"
      ],
      [
        "N",
        "shaft speed (rev/s)"
      ],
      [
        "P",
        "projected pressure (Pa or psi)"
      ],
      [
        "r/C<sub>r</sub>",
        "inverse clearance ratio"
      ]
    ]
  },
  {
    "id": "md-brg-bm",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bearing Modulus (μN/P)",
    "latex": "BM = \\frac{\\mu N}{P}",
    "fallbackHtml": "<span class=\"math-var\">Bearing Modulus (μN/P)</span>",
    "legend": [
      [
        "BM",
        "bearing characteristic modulus"
      ],
      [
        "μ",
        "dynamic viscosity"
      ],
      [
        "N",
        "shaft speed (rev/s)"
      ],
      [
        "P",
        "bearing projected pressure"
      ]
    ]
  },
  {
    "id": "md-brg-petroff-t",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Journal Bearing Frictional Torque",
    "latex": "T = f F \\left(\\frac{d}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Journal Bearing Frictional Torque</span>",
    "legend": [
      [
        "T",
        "frictional torque resisting rotation"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "F",
        "radial shaft load"
      ],
      [
        "d",
        "journal diameter"
      ]
    ]
  },
  {
    "id": "md-brg-petroff-f",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Petroff's Coefficient of Friction",
    "latex": "f = \\frac{2\\pi^2 \\mu N}{P}\\left(\\frac{r}{C_r}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Petroff's Coefficient of Friction</span>",
    "legend": [
      [
        "f",
        "coefficient of friction (lightly loaded)"
      ],
      [
        "μ",
        "dynamic viscosity"
      ],
      [
        "N",
        "rotational speed (rev/s)"
      ],
      [
        "P",
        "bearing pressure (F / Ld)"
      ],
      [
        "r/C<sub>r</sub>",
        "radius-to-radial-clearance ratio"
      ]
    ]
  },
  {
    "id": "md-brg-petroff-shear",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Petroff's Viscous Shear Torque",
    "latex": "T = \\frac{4\\pi^2 \\mu r^3 L N}{C_r}",
    "fallbackHtml": "<span class=\"math-var\">Petroff's Viscous Shear Torque</span>",
    "legend": [
      [
        "T",
        "viscous shear torque"
      ],
      [
        "μ",
        "dynamic viscosity"
      ],
      [
        "r",
        "journal radius"
      ],
      [
        "L",
        "bearing length"
      ],
      [
        "N",
        "speed (rev/s)"
      ],
      [
        "C<sub>r</sub>",
        "radial clearance"
      ]
    ]
  },
  {
    "id": "md-brg-roll-speed",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Rolling Bearing Allowable Speed Limit",
    "latex": "N_{\\text{rpm}} < \\frac{10^6}{d_{\\text{mm}} + D_{\\text{mm}}}",
    "fallbackHtml": "<span class=\"math-var\">Rolling Bearing Allowable Speed Limit</span>",
    "legend": [
      [
        "N<sub>rpm</sub>",
        "maximum allowable bearing speed (rpm)"
      ],
      [
        "d<sub>mm</sub>",
        "bearing bore diameter (mm)"
      ],
      [
        "D<sub>mm</sub>",
        "bearing outside diameter (mm)"
      ]
    ]
  },
  {
    "id": "md-brg-roll-bore",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "SAE Ball Bearing Bore Number (YXX)",
    "latex": "d_{\\text{bore}} = \\text{XX} \\times 5\\text{ mm}",
    "fallbackHtml": "<span class=\"math-var\">SAE Ball Bearing Bore Number (YXX)</span>",
    "legend": [
      [
        "d<sub>bore</sub>",
        "bearing inside bore diameter (mm)"
      ],
      [
        "XX",
        "last two digits of SAE bearing number (for XX ≥ 04)"
      ]
    ]
  },
  {
    "id": "md-brg-roll-feq",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rolling Bearing Equivalent Dynamic Load",
    "latex": "F_{\\text{eq}} = X V F_r + Y F_a",
    "fallbackHtml": "<span class=\"math-var\">Rolling Bearing Equivalent Dynamic Load</span>",
    "legend": [
      [
        "F<sub>eq</sub>",
        "equivalent radial dynamic load"
      ],
      [
        "X, Y",
        "radial and thrust load factors"
      ],
      [
        "V",
        "race-rotation factor (1.0 inner rotates, 1.2 outer rotates)"
      ],
      [
        "F<sub>r</sub>, F<sub>a</sub>",
        "applied radial and axial loads"
      ]
    ]
  },
  {
    "id": "md-brg-life-rev",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rolling Bearing Rating Life (Revolutions)",
    "latex": "L = \\left(\\frac{C_d}{F_r}\\right)^k \\times 10^6\\text{ rev}",
    "fallbackHtml": "<span class=\"math-var\">Rolling Bearing Rating Life (Revolutions)</span>",
    "legend": [
      [
        "L",
        "L10 rating life (revolutions, 90% survival)"
      ],
      [
        "C<sub>d</sub>",
        "basic dynamic load rating (at 10⁶ rev)"
      ],
      [
        "F<sub>r</sub>",
        "equivalent radial load (Feq)"
      ],
      [
        "k",
        "life exponent (3 for ball, 10/3 for roller)"
      ]
    ]
  },
  {
    "id": "md-brg-life-hr",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rolling Bearing Rating Life (Hours)",
    "latex": "L = \\frac{10^6}{60\\,N_{\\text{rpm}}}\\left(\\frac{C_d}{F_r}\\right)^k\\text{ hr}",
    "fallbackHtml": "<span class=\"math-var\">Rolling Bearing Rating Life (Hours)</span>",
    "legend": [
      [
        "L",
        "L10 rating life (operating hours)"
      ],
      [
        "N<sub>rpm</sub>",
        "shaft speed (rpm)"
      ],
      [
        "C<sub>d</sub>",
        "dynamic load capacity"
      ],
      [
        "F<sub>r</sub>",
        "equivalent radial load"
      ],
      [
        "k",
        "3 (ball) or 10/3 (roller)"
      ]
    ]
  },
  {
    "id": "md-brg-fm",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Mean Cubic Equivalent Bearing Load",
    "latex": "F_m = \\sqrt[3]{\\frac{\\sum F_i^3 N_i}{L_n}}",
    "fallbackHtml": "<span class=\"math-var\">Mean Cubic Equivalent Bearing Load</span>",
    "legend": [
      [
        "F<sub>m</sub>",
        "mean cubic equivalent radial load"
      ],
      [
        "F<sub>i</sub>",
        "radial load during cycle segment i"
      ],
      [
        "N<sub>i</sub>",
        "revolutions (or fraction) spent at load Fi"
      ],
      [
        "L<sub>n</sub>",
        "total revolutions (ΣNi)"
      ]
    ]
  },
  {
    "id": "md-brg-life-ratio",
    "subject": "machine-design",
    "topics": [
      "md-bearings"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rolling Bearing Life-Load Ratio",
    "latex": "\\frac{L_A}{L_B} = \\left(\\frac{F_{rB}}{F_{rA}}\\right)^k",
    "fallbackHtml": "<span class=\"math-var\">Rolling Bearing Life-Load Ratio</span>",
    "legend": [
      [
        "L<sub>A</sub>, L<sub>B</sub>",
        "rating lives at loads A and B"
      ],
      [
        "F<sub>rA</sub>, F<sub>rB</sub>",
        "radial loads A and B (same bearing)"
      ],
      [
        "k",
        "3 (ball) or 10/3 (roller)"
      ]
    ]
  }
],
    notes: {
  "md-cpl-comp-t": {
    "intuition": "Friction torque developed at the shaft-muff interface; safe power P = 2πTN uses the lowest torque among all failure modes.",
    "trap": "Do not confuse tangential friction force Ff with clamping bolt force F."
  },
  "md-cpl-comp-p": {
    "intuition": "Average pressure across the projected half-sleeve area (½Ld) clamping each shaft end.",
    "trap": "Length L/2 is used because each half of the muff clamps one of the two mating shafts."
  },
  "md-cpl-comp-ff": {
    "intuition": "Substituting P = F/(½Ld) and A = ½πdL yields Ff = πμF for a split compression muff.",
    "trap": "Assume f = 0.30 for cast iron on steel if no friction coefficient is stated."
  },
  "md-cpl-comp-a": {
    "intuition": "Curved cylindrical contact surface gripping one shaft over half the sleeve length (L/2).",
    "trap": "Notice ½πdL is per shaft end (full sleeve covers both shafts over length L)."
  },
  "md-cpl-comp-fb": {
    "intuition": "Maximum safe axial clamping tension carried by a single coupling bolt.",
    "trap": "Use root/stress area diameter if root diameter is explicitly specified."
  },
  "md-cpl-comp-f": {
    "intuition": "Half of the n bolts sit along each split side of the clamp muff (usually n = 4, 6, or 8).",
    "trap": "Always divide total bolts n by 2 to get clamping force per side."
  },
  "md-cpl-muff-ts": {
    "intuition": "Each shaft engages half of the sleeve key (length L/2), shearing across width b at radius D/2.",
    "trap": "Do not use the full sleeve length L for a single shaft — each shaft only gets L/2."
  },
  "md-cpl-muff-tc": {
    "intuition": "Crushing acts over embedded half-thickness (t/2) along half-sleeve length (L/2) at radius D/2.",
    "trap": "Contains three ½ factors (L/2, t/2, D/2) → overall factor 1/8."
  },
  "md-cpl-muff-ss": {
    "intuition": "Treats the sleeve coupling as a hollow circular shaft transmitting torque T.",
    "trap": "Check against allowable shear stress of cast iron (~15 MPa) when muff is cast iron."
  },
  "md-cpl-muff-dim": {
    "intuition": "Standard cast-iron sleeve coupling proportioning rule when Do is not given.",
    "trap": "The +13 mm constant is strictly in MILLIMETERS (+0.5 in. in English units)."
  },
  "md-cpl-muff-len": {
    "intuition": "Empirical sleeve length ensuring adequate key engagement (L/2 = 1.75D per shaft).",
    "trap": "Remember each mating shaft penetrates L/2 = 1.75D into the sleeve."
  },
  "md-cpl-flg-t": {
    "intuition": "Total bolt tangential resistance acts at the bolt circle radius Dbc / 2.",
    "trap": "Do not substitute shaft diameter d in place of bolt circle diameter Dbc."
  },
  "md-cpl-flg-fb": {
    "intuition": "Assumes reamed fitted bolts share the transmitted tangential load equally.",
    "trap": "For bolts at two different bolt circles, load is proportional to radial distance from center."
  },
  "md-cpl-flg-sc": {
    "intuition": "Bearing stress over projected area (t × db) of each bolt against the flange wall.",
    "trap": "Use the weaker flange/bolt bearing allowable stress (often cast-iron flange)."
  },
  "md-cpl-flg-ss": {
    "intuition": "Single-shear stress across the circular cross-section of all n coupling bolts.",
    "trap": "Check that bolt diameter db is squared in the denominator."
  },
  "md-cpl-bpin-wb": {
    "intuition": "Bearing force limit on each rubber-bushed flexible coupling pin.",
    "trap": "Uses OUTER bush diameter d2 (not inner steel pin diameter d1)."
  },
  "md-cpl-bpin-wt": {
    "intuition": "Total tangential load transmitted across all n pins around the pitch circle.",
    "trap": "Multiply by pitch circle radius D1/2 to obtain torque capacity."
  },
  "md-cpl-bpin-sigb": {
    "intuition": "Cantilever bending on the pin with load Wb centered at l/2 + x from the fixed flange face (Z = πd1³/32).",
    "trap": "Notice l/2 (bush half-length), NOT 1/2 — and d1 is the steel pin diameter, not bush d2."
  },
  "md-cpl-bpin-ss": {
    "intuition": "Transverse direct shear acting on the steel pin cross-section.",
    "trap": "Combine with σb to find maximum principal and maximum shear stress in the pin."
  },
  "md-cpl-bpin-t": {
    "intuition": "Follow with P = 2πTN (N in rev/s) to determine power transmitted.",
    "trap": "Match units of D1 (m or mm) to torque units."
  },
  "md-cpl-bpin-smax": {
    "intuition": "Uniaxial bending + direct shear principal stress check for flexible coupling pins.",
    "trap": "Remember the factor of 4 inside the radical (4 τ²)."
  },
  "md-cpl-bpin-ssmax": {
    "intuition": "Maximum shear stress (Mohr’s radius) combining bending and direct shear on the pin.",
    "trap": "Equivalent to √((σb/2)² + τ²)."
  },
  "md-pin-kn-rod": {
    "intuition": "Direct axial tension in the main circular rods of the knuckle joint.",
    "trap": "Sizes the base rod diameter D before proportioning eye and fork dimensions."
  },
  "md-pin-kn-eye-t": {
    "intuition": "Tearing failure across the single central eye subtracting the pin hole diameter d.",
    "trap": "Net width is (do − d), not do."
  },
  "md-pin-kn-fork-t": {
    "intuition": "Two parallel fork jaws share the axial load equally (total thickness 2a).",
    "trap": "Do not omit the factor of 2 for the two jaws of the clevis."
  },
  "md-pin-kn-eye-c": {
    "intuition": "Projected bearing area of pin against the single central eye.",
    "trap": "Typically b ≈ 1.25D and a ≈ 0.75D so 2a > b, making the eye govern crushing."
  },
  "md-pin-kn-fork-c": {
    "intuition": "Projected bearing contact across both jaws of the clevis fork.",
    "trap": "Uses total jaw thickness 2a."
  },
  "md-pin-kn-shear": {
    "intuition": "Knuckle pin shears simultaneously across two circular planes: F / [2(πd²/4)] = 2F / (πd²).",
    "trap": "Notice 2 in the numerator (half of single-shear 4F/πd²)."
  },
  "md-pin-kn-tear-eye": {
    "intuition": "Pin shearing out the end of the eye along two parallel shear planes of length (do − d)/2 each → total shear area (do − d)b.",
    "trap": "Same geometric denominator as eye tension, compared against allowable SHEAR stress."
  },
  "md-pin-kn-tear-fork": {
    "intuition": "Double tear-out shear across both fork jaws simultaneously.",
    "trap": "Compare against allowable shear stress of the fork material."
  },
  "md-pin-kn-bend": {
    "intuition": "Uniformly distributed load across eye thickness b gives max bending moment Fb/8 (with loose fit, F(b/4 + a/3)/2).",
    "trap": "Substituting c = d/2 and I = πd⁴/64 simplifies to σb = 4Fb / (πd³)."
  },
  "md-pin-taper-hp": {
    "intuition": "Machinery’s Handbook sizing for a radial taper pin passing completely through a hub and shaft (double shear).",
    "trap": "Strictly English units: d and D in inches, N in rpm, τ in psi."
  },
  "md-pin-taper-t": {
    "intuition": "Derived from double-shear torque T = 2(πd²/4 · τ)(D/2) → d = √(4T / πDS) ≈ 1.128 √(T/DS).",
    "trap": "Constant 1.13 is dimensionless — works in SI too if T (N·mm), D (mm), τ (MPa)!"
  },
  "md-pin-taper-s": {
    "intuition": "Rearranged form of double-shear pin torque (4/π ≈ 1.273).",
    "trap": "Works in any consistent unit system (in-lb/in. → psi or N·mm/mm → MPa)."
  },
  "md-clt-up-t": {
    "intuition": "Applies to a NEW unworn clutch where contact pressure is uniform across the face.",
    "trap": "Uniform pressure predicts HIGHER torque than uniform wear — use uniform wear for safe design unless stated otherwise."
  },
  "md-clt-up-f": {
    "intuition": "Uniform pressure multiplied by the annular friction lining area π(ro² − ri²).",
    "trap": "Valid only for uniform pressure (for uniform wear, use F = 2π Pmax ri (ro − ri))."
  },
  "md-clt-up-rm": {
    "intuition": "Always slightly larger than the arithmetic mean (ro + ri)/2.",
    "trap": "Watch the leading fraction: 2/3 for radii (r) vs. 1/3 for diameters (Do)."
  },
  "md-clt-uw-t": {
    "intuition": "Standard design basis for worn clutches (wear rate ∝ p·v ⇒ p·r = constant).",
    "trap": "Always default to Uniform Wear in board problems unless \"new clutch\" or \"uniform pressure\" is stated."
  },
  "md-clt-uw-rm": {
    "intuition": "Simple arithmetic average of outer and inner friction radii (equals (D + d)/4).",
    "trap": "Never use 2/3(ro³−ri³)/(ro²−ri²) when uniform wear applies."
  },
  "md-clt-uw-pr": {
    "intuition": "Because p·r = C is constant, pressure peaks at the INNER radius ri and is lowest at outer radius ro.",
    "trap": "Maximum pressure ALWAYS occurs at the inner radius ri, not the outer edge."
  },
  "md-clt-pave": {
    "intuition": "Total axial clamping load divided by projected annular lining area.",
    "trap": "In uniform wear, Pmax > Pave > Pmin."
  },
  "md-clt-uw-c": {
    "intuition": "Gives both pressure extremes immediately: Pmax = C / ri and Pmin = C / ro.",
    "trap": "Notice (ro − ri) is linear, NOT squared."
  },
  "md-clt-uw-pmax": {
    "intuition": "Rearranged as F = 2π Pmax ri (ro − ri) to find max allowable axial force for a lining pressure limit.",
    "trap": "Optimal torque for fixed outer radius ro and Pmax occurs at ri / ro = 1/√3 ≈ 0.577."
  },
  "md-clt-cone-t": {
    "intuition": "Wedge action multiplies normal force by 1 / sin α compared to a flat plate clutch.",
    "trap": "Use the matching Rm formula (uniform wear vs. uniform pressure) and keep α > friction angle to avoid locking."
  },
  "md-clt-cone-fn": {
    "intuition": "Small semi-cone angles (typically 8°–15°) create large normal clamping force from modest spring force.",
    "trap": "α is the HALF-cone angle (between axis and slant face), not the included angle 2α."
  },
  "md-clt-cone-an": {
    "intuition": "Lateral surface area of the frustum of a cone (equals π(ro² − ri²) / sin α).",
    "trap": "b is measured ALONG the slanted cone face, not axially."
  },
  "md-clt-cone-b": {
    "intuition": "Equivalently b = (ro − ri) / sin α from the right triangle across the cone face.",
    "trap": "Divide (D − d) by 2 sin α (not sin α) because D and d are diameters."
  },
  "md-clt-cone-pn": {
    "intuition": "Both Fn and An contain 1/sin α, so sin α cancels cleanly when computing average normal pressure.",
    "trap": "Valid for uniform pressure; for uniform wear, Pmax = F / [2π ri (ro − ri)]."
  },
  "md-clt-cone-fe": {
    "intuition": "Includes axial friction resistance f Fn cos α opposing sliding engagement.",
    "trap": "During static torque transmission after engagement, axial spring force is just F = Fn sin α."
  },
  "md-clt-cone-fd": {
    "intuition": "If f cos α > sin α (i.e. tan α < f), the cone clutch is self-locking and needs active pull Fd to release.",
    "trap": "Design standard cone clutches with tan α > f (typically α ≥ 12.5°) so they disengage freely."
  },
  "md-clt-multi-disc": {
    "intuition": "Stacking alternating driving and driven plates multiplies torque capacity by n without increasing diameter or spring force.",
    "trap": "A single-plate automotive clutch has n = 2 active friction surfaces (front and back faces)."
  },
  "md-clt-multi-cone": {
    "intuition": "Combines wedge multiplication (1/sin α) with multiple contacting pairs n.",
    "trap": "n must be an EVEN number for balanced axial thrust in multiple-cone designs."
  },
  "md-clt-energy": {
    "intuition": "Kinetic energy lost to friction during engagement slip.",
    "trap": "Include g in the denominator when Im = Wk² (weight units); omit g when using mass moment of inertia I (kg·m²)."
  },
  "md-clt-heat": {
    "intuition": "Converts mechanical slip work in in-lb to Btu (778 ft-lb/Btu × 12 in./ft = 9336 in-lb/Btu).",
    "trap": "Divide by 778 instead if ΔE is in ft-lb."
  },
  "md-clt-temp": {
    "intuition": "Checks whether single-engagement slip overheats the friction lining.",
    "trap": "In SI: ΔT (°C) = Q (J) / [m (kg) · Cp (J/kg·°C)] where steel Cp ≈ 500 J/kg·°C."
  },
  "md-clt-cent-fc": {
    "intuition": "Outward radial force generated by each rotating shoe at operating speed ω.",
    "trap": "ω must be in rad/s (2πN/60)."
  },
  "md-clt-cent-fs": {
    "intuition": "Preload spring holds shoes disengaged until speed exceeds engagement speed ω1 (commonly ~75% of running speed).",
    "trap": "Uses ENGAGEMENT speed ω1, not full running speed ω."
  },
  "md-clt-cent-fnet": {
    "intuition": "Net normal clamping force pressing each shoe against the inside of the drum.",
    "trap": "Zero (disengaged) whenever ω ≤ ω1."
  },
  "md-clt-cent-t": {
    "intuition": "Torque equals n shoes × friction force f(Fc − Fs) × drum inside radius R.",
    "trap": "Multiply by drum radius R, NOT shoe c.g. radius r (r is only for Fc and Fs)!"
  },
  "md-clt-cent-p": {
    "intuition": "Contact length S = R θ_rad times shoe width b gives area Ac to verify lining pressure.",
    "trap": "Convert shoe subtended angle θ to RADIANS before multiplying by R."
  },
  "md-clt-start-t": {
    "intuition": "Minimum clutch torque required to accelerate a driven inertia load from rest to operating speed in time t.",
    "trap": "Add external load torque T_load if the machine is under load while accelerating."
  },
  "md-clt-start-rpm": {
    "intuition": "Shortcut combining g = 32.174 ft/s² and 2π/60 rpm-to-rad/s conversion (60g / 2π ≈ 307.2 ≈ 308).",
    "trap": "Strictly English units: wR² in lb-ft², ΔN in rpm, t in seconds → T in ft-lb."
  },
  "md-clt-diskbrk-t": {
    "intuition": "Identical in form to a disc clutch with ns active brake pads (typically 2 pads per caliper).",
    "trap": "Use Rm = (ro + ri)/2 for uniform wear or 2/3(ro³−ri³)/(ro²−ri²) for uniform pressure."
  },
  "md-clt-diskbrk-a": {
    "intuition": "Sector fraction θ/360° of the uniform-wear load factor so F = Pmax · A.",
    "trap": "True geometric sector area is π(ro² − ri²)(θ/360°); this form gives F / Pmax directly under uniform wear."
  },
  "md-brk-band-ratio": {
    "intuition": "Capstan friction equation governing tight-to-slack tension ratio around the brake drum.",
    "trap": "θ MUST be in RADIANS (e.g., 270° = 3π/2 ≈ 4.712 rad)."
  },
  "md-brk-band-t": {
    "intuition": "Net friction drag (F1 − F2) multiplied by drum radius D/2.",
    "trap": "F1 and F2 swap sides if drum rotation direction reverses."
  },
  "md-brk-band-fb": {
    "intuition": "Attaching the tight side F1 to the fixed pivot and slack side F2 to the arm minimizes required operator force FB.",
    "trap": "If the drum reverses direction, F1 acts on the lever arm instead, raising FB to F1(a/L)."
  },
  "md-brk-diff-ccw": {
    "intuition": "Self-energizing differential linkage where both band ends attach to the lever on opposite sides of the pivot.",
    "trap": "Always verify free-body moments about the pivot — arm assignment (a vs. b) depends on rotation sense."
  },
  "md-brk-diff-cw": {
    "intuition": "Reversed rotation swaps tight side F1 and slack side F2 on the differential lever arms.",
    "trap": "Check if b F2 ≤ a F1 (i.e. b/a ≤ e^(fθ)): if so, the brake self-locks!"
  },
  "md-brk-diff-lock": {
    "intuition": "Occurs when the self-energizing moment exceeds the opposing tension moment (e.g., a/b ≥ F1/F2 = e^(fθ) or b/a ≤ e^(fθ)).",
    "trap": "Useful for one-way backstops/hoists, dangerous for regular vehicle or machinery braking."
  },
  "md-brk-band-st": {
    "intuition": "Sizes steel band thickness t using the TIGHT-side tension F1.",
    "trap": "Subtract rivet hole diameter from width b if the band is riveted."
  },
  "md-brk-band-pmax": {
    "intuition": "Derived from hoop equilibrium p = F / (r·b) = 2F / (D·b), peaking at the tight end F1.",
    "trap": "Minimum pressure occurs at the slack end: Pmin = 2 F2 / (D b)."
  },
  "md-brk-band-thick": {
    "intuition": "Directly combines F1 = Pmax D b / 2 and F1 = σt b t so band width b cancels out.",
    "trap": "Ensure Pmax and σt use identical stress units (both psi or both MPa)."
  },
  "md-brk-blk-ccw": {
    "intuition": "Moment equilibrium about the lever pivot when friction torque opposes lever application (de-energizing).",
    "trap": "If the pivot lies on the line of action of F (c = 0), both CW and CCW give R = Pa/(a + b)."
  },
  "md-brk-blk-cw": {
    "intuition": "Self-energizing rotation where friction force F assists clamping the block onto the drum.",
    "trap": "Self-locks if F c ≥ N a (i.e. f_eq · c ≥ a)."
  },
  "md-brk-blk-f": {
    "intuition": "Use whenever total block contact angle 2θ > 40°–60° (replaces f with equivalent friction f’ = f·[4sinθ/(2θ+sin2θ)]).",
    "trap": "θ is HALF the total subtended block angle, and 2θ in the denominator must be in RADIANS!"
  },
  "md-brk-blk-t": {
    "intuition": "Braking torque from a single external shoe pressing on a drum of diameter D.",
    "trap": "For short blocks (2θ ≤ 40°), F = f P directly."
  },
  "md-brk-blk-pmax-p": {
    "intuition": "Integrates cosine pressure distribution p = P_max cos α across −θ to +θ.",
    "trap": "Remember 2θ inside parentheses is in RADIANS."
  },
  "md-brk-blk-pmax-t": {
    "intuition": "Direct torque capacity from allowable lining pressure P_max without computing P first.",
    "trap": "θ is HALF the total contact angle of the block."
  },
  "md-brk-dbl-t": {
    "intuition": "Two opposing shoes balance radial shaft bending loads; compute FL and FR separately since PL and PR can differ.",
    "trap": "Never assume FL = FR unless the linkage is symmetric with c = 0."
  },
  "md-brk-ek-trans": {
    "intuition": "Energy absorbed when decelerating a linearly moving mass (hoist, crane, vehicle) from vo to vf.",
    "trap": "For a complete stop, vf = 0."
  },
  "md-brk-ek-rot": {
    "intuition": "Energy absorbed when slowing rotating drums, flywheels, or shafts.",
    "trap": "Include BOTH translational and rotational Ek for hoists/vehicles."
  },
  "md-brk-hg-tot": {
    "intuition": "Always add potential energy Ep = mgh = Wh whenever braking a descending hoist or downhill vehicle.",
    "trap": "Convert mechanical work (ft-lb or J) to heat units if comparing with Btu or kJ."
  },
  "md-brk-hg-rate": {
    "intuition": "Instantaneous frictional power dissipated at the lining interface (since f·Pn·A = friction force F).",
    "trap": "Match power units with dissipation rate Hd to ensure steady-state temperature stays safe."
  },
  "md-brk-hd": {
    "intuition": "Thermal equilibrium requires Hd ≥ Hg so the brake lining does not glaze or fade.",
    "trap": "Keep time basis consistent (per second vs. per minute) between Hg and Hd."
  },
  "md-brk-shoe-t": {
    "intuition": "Exact integrated braking torque for twin internal-expanding drum brake shoes.",
    "trap": "sin θm = 1 whenever the lining spans across 90° (θ1 < 90° < θ2); otherwise θm = θ2."
  },
  "md-brk-shoe-p": {
    "intuition": "Rigid-shoe assumption: normal pressure is proportional to sin θ from the hinge pin.",
    "trap": "Peaks at θ = 90° if the lining extends past 90°."
  },
  "md-brk-shoe-mf": {
    "intuition": "Closed-form integral evaluates to: r(cos θ1 − cos θ2) − (a/2)(sin²θ2 − sin²θ1).",
    "trap": "Assists braking on the leading (self-energizing) shoe and opposes braking on the trailing shoe."
  },
  "md-brk-shoe-mn": {
    "intuition": "Integral of sin²θ from θ1 to θ2 equals [½(θ2 − θ1) − ¼(sin 2θ2 − sin 2θ1)] with θ in radians.",
    "trap": "Remember (θ2 − θ1) outside trig functions MUST be in RADIANS!"
  },
  "md-brk-shoe-fr": {
    "intuition": "On the leading (self-energizing) shoe, drum friction pulls the shoe into the drum, reducing required F.",
    "trap": "Self-locking occurs if Mf ≥ Mn (avoid by keeping Mn > Mf)."
  },
  "md-brk-shoe-fl": {
    "intuition": "On the trailing (de-energizing) shoe, friction pushes the shoe away from the drum, requiring larger force.",
    "trap": "M_n’ = Mn (PL/PR) and M_f’ = Mf (PL/PR) for identical geometry shoes."
  },
  "md-brk-shoe-pl": {
    "intuition": "Finds trailing-shoe peak pressure PL when both shoes share the same hydraulic cylinder force F.",
    "trap": "PL is always LESS than PR because the trailing shoe is de-energizing."
  },
  "md-brg-newton-visc": {
    "intuition": "Fundamental Couette shear relation for Newtonian lubricants between moving surfaces.",
    "trap": "1 poise = 0.1 Pa·s = 1 dyne·s/cm²; 1 reyn = 1 lb·s/in²."
  },
  "md-brg-visc-thin": {
    "intuition": "Linear velocity gradient approximation (dv/dy ≈ v/h) valid for thin bearing oil films.",
    "trap": "Keep length units identical across τ, h, and v."
  },
  "md-brg-mu-nu": {
    "intuition": "Converts kinematic viscosity (cSt or m²/s) into dynamic viscosity (cP or Pa·s).",
    "trap": "In cgs units, μ (cP) = SG × ν (cSt) because water density is 1 g/cm³."
  },
  "md-brg-reyn": {
    "intuition": "Essential unit conversion before plugging viscosity into English Petroff or Sommerfeld equations.",
    "trap": "1 microreyn = 10⁻⁶ reyn ≈ 6.895 cP."
  },
  "md-brg-ssu": {
    "intuition": "Empirical conversion from Saybolt viscometer efflux time to centistokes.",
    "trap": "Remember to multiply cSt by lubricant specific gravity SG to get centipoise (cP)."
  },
  "md-brg-hg": {
    "intuition": "Frictional power dissipated in the lubricant film.",
    "trap": "Watch speed units: v in ft/min gives Hg in ft-lb/min (divide by 778 for Btu/min)."
  },
  "md-brg-hd-mckee": {
    "intuition": "Empirical natural-convection cooling capacity for self-contained journal bearings.",
    "trap": "Strictly English units: L and D in inches, Δt in °F, Hd in ft-lb/min."
  },
  "md-brg-hd-btu": {
    "intuition": "Converts projected-area dissipation (Ch·L·D in ft-lb/min) into Btu/min.",
    "trap": "Equate Hd = Hg / 778 to check steady-state operating temperature."
  },
  "md-brg-clearance": {
    "intuition": "Radial clearance Cr = (D − d)/2; clearance ratio Cr/r = Cd/d typically sits around 0.001.",
    "trap": "NEVER mix diametral clearance Cd with radial radius r (always pair r/Cr OR d/Cd)."
  },
  "md-brg-ho": {
    "intuition": "Smallest gap between spinning journal and bearing sleeve; must exceed combined surface roughness.",
    "trap": "At ε = 0 (concentric), ho = Cr; at ε = 1 (metal contact), ho = 0."
  },
  "md-brg-ecc": {
    "intuition": "Dimensionless measure of how far off-center the journal rides to build the hydrodynamic oil wedge.",
    "trap": "Do not confuse eccentricity ratio ε with radial eccentricity e (which has length units)."
  },
  "md-brg-press": {
    "intuition": "Nominal bearing pressure used in Petroff, Sommerfeld, and Raimondi-Boyd charts.",
    "trap": "Uses projected rectangular area L × d (not cylindrical circumference πdL)."
  },
  "md-brg-sommerfeld": {
    "intuition": "Master dimensionless group for looking up ho/Cr, friction variable, and oil flow on Raimondi-Boyd charts.",
    "trap": "N MUST be in REV/SEC (divide RPM by 60) and μ, P in matching units (reyn & psi, or Pa·s & Pa)!"
  },
  "md-brg-bm": {
    "intuition": "Defines lubrication regime on the Stribeck curve; equal BM at two operating points means (μN/P)1 = (μN/P)2.",
    "trap": "Keep operating μN/P well above critical boundary-lubrication threshold (typically ≥ 3–5× minimum)."
  },
  "md-brg-petroff-t": {
    "intuition": "Frictional drag force f·F acting at journal radius d/2.",
    "trap": "Friction power loss equals 2πTN (with N in rev/s)."
  },
  "md-brg-petroff-f": {
    "intuition": "Valid for concentric journals (light radial load, high speed, no lubricant slip).",
    "trap": "N must be in rev/s and r/Cr is NOT squared here (unlike Sommerfeld S which squares r/Cr)."
  },
  "md-brg-petroff-shear": {
    "intuition": "Direct torque from shearing the full cylindrical film of area 2πrL at velocity 2πrN across gap Cr.",
    "trap": "Notice radius is CUBED (r³) and speed N is in rev/s."
  },
  "md-brg-roll-speed": {
    "intuition": "DN-style empirical speed ceiling for standard rolling-element bearings.",
    "trap": "Enter both bore d and outside diameter D strictly in MILLIMETERS."
  },
  "md-brg-roll-bore": {
    "intuition": "Standard metric bore code (first digit Y = series: 2 light, 3 medium, 4 heavy; e.g., 308 → 08 × 5 = 40 mm bore).",
    "trap": "Exceptions for small bores: 00 = 10 mm, 01 = 12 mm, 02 = 15 mm, 03 = 17 mm; ×5 rule starts at 04 (20 mm)."
  },
  "md-brg-roll-feq": {
    "intuition": "Combines simultaneous radial and thrust loads into an equivalent pure radial load for life calculation.",
    "trap": "Pure radial → Feq = Fr; pure axial → Feq = Fa; remember V = 1.2 when the OUTER ring rotates."
  },
  "md-brg-life-rev": {
    "intuition": "Revolutions that 90% of identical bearings will complete before fatigue spalling.",
    "trap": "Use k = 3 for BALL bearings and k = 10/3 (≈ 3.333) for ROLLER bearings."
  },
  "md-brg-life-hr": {
    "intuition": "Converts bearing life in revolutions directly into operating hours at constant speed N_rpm.",
    "trap": "Keep Cd and Fr in the same force units (both kN or both lb)."
  },
  "md-brg-fm": {
    "intuition": "Miner’s-rule cubic average for ball bearings operating under varying stepped loads over a duty cycle.",
    "trap": "For roller bearings, replace exponent 3 with 10/3."
  },
  "md-brg-life-ratio": {
    "intuition": "Because L ∝ 1/F^k, cutting load in half multiplies ball-bearing life by 2³ = 8× (10× for rollers)!",
    "trap": "Notice the INVERSE ratio: LA/LB has FrB on top and FrA on the bottom."
  }
}
  });
})();
