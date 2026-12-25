// Machine Design & Allied Subjects — Batch 5 (Pages 18-22: Flywheels, Springs, Belts, Roller Chains, Pressure Vessels)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'machine-design',
    topics: [
  {
    "id": "md-flywheels",
    "name": "Flywheels",
    "group": "Energy, Belts & Vessels"
  },
  {
    "id": "md-springs",
    "name": "Springs",
    "group": "Energy, Belts & Vessels"
  },
  {
    "id": "md-belts",
    "name": "Belts",
    "group": "Energy, Belts & Vessels"
  },
  {
    "id": "md-roller-chains",
    "name": "Roller Chains",
    "group": "Energy, Belts & Vessels"
  },
  {
    "id": "md-pressure-vessels",
    "name": "Pressure Vessels",
    "group": "Energy, Belts & Vessels"
  }
],
    topicVisuals: {
  "md-flywheels": {
    "tint": "tint-indigo",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><circle cx=\"20\" cy=\"20\" r=\"13\"/><circle cx=\"20\" cy=\"20\" r=\"9\"/><circle cx=\"20\" cy=\"20\" r=\"3.2\"/><line x1=\"20\" y1=\"11\" x2=\"20\" y2=\"16.8\"/><line x1=\"12.2\" y1=\"24.5\" x2=\"17.2\" y2=\"21.6\"/><line x1=\"27.8\" y1=\"24.5\" x2=\"22.8\" y2=\"21.6\"/></svg>"
  },
  "md-springs": {
    "tint": "tint-emerald",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"7\" x2=\"28\" y2=\"7\"/><polyline points=\"20,7 27,12 13,17 27,22 13,27 20,33\"/><line x1=\"12\" y1=\"33\" x2=\"28\" y2=\"33\"/></svg>"
  },
  "md-belts": {
    "tint": "tint-amber",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><circle cx=\"12\" cy=\"23\" r=\"6\"/><circle cx=\"28\" cy=\"17\" r=\"8\"/><line x1=\"10.2\" y1=\"17.2\" x2=\"25.5\" y2=\"9.4\"/><line x1=\"13.8\" y1=\"28.8\" x2=\"30.5\" y2=\"24.6\"/></svg>"
  },
  "md-roller-chains": {
    "tint": "tint-sky",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><rect x=\"6\" y=\"15\" width=\"12\" height=\"10\" rx=\"5\"/><rect x=\"22\" y=\"15\" width=\"12\" height=\"10\" rx=\"5\"/><line x1=\"14\" y1=\"20\" x2=\"26\" y2=\"20\"/><circle cx=\"11\" cy=\"20\" r=\"1.5\" fill=\"currentColor\"/><circle cx=\"29\" cy=\"20\" r=\"1.5\" fill=\"currentColor\"/></svg>"
  },
  "md-pressure-vessels": {
    "tint": "tint-rose",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><rect x=\"7\" y=\"12\" width=\"26\" height=\"16\" rx=\"8\"/><line x1=\"20\" y1=\"12\" x2=\"20\" y2=\"28\" stroke-dasharray=\"3 2.5\"/></svg>"
  }
},
    formulas: [
  {
    "id": "md-fw-cf",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Coefficient of Fluctuation of Speed",
    "latex": "C_f = \\frac{N_1 - N_2}{N_m},\\quad N_m = \\frac{N_1 + N_2}{2}",
    "fallbackHtml": "<span class=\"math-var\">Coefficient of Fluctuation of Speed</span>",
    "legend": [
      [
        "C<sub>f</sub>",
        "coefficient of speed fluctuation"
      ],
      [
        "N<sub>1</sub>, N<sub>2</sub>",
        "maximum and minimum operating speeds"
      ],
      [
        "N<sub>m</sub>",
        "mean operating speed"
      ]
    ]
  },
  {
    "id": "md-fw-cs",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Coefficient of Steadiness",
    "latex": "C_s = \\frac{1}{C_f}",
    "fallbackHtml": "<span class=\"math-var\">Coefficient of Steadiness</span>",
    "legend": [
      [
        "C<sub>s</sub>",
        "coefficient of steadiness"
      ],
      [
        "C<sub>f</sub>",
        "coefficient of fluctuation of speed"
      ]
    ]
  },
  {
    "id": "md-fw-dke-ang",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Energy Fluctuation (Angular)",
    "latex": "\\Delta KE = \\frac{1}{2} I_m (\\omega_1^2 - \\omega_2^2)",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Energy Fluctuation (Angular)</span>",
    "legend": [
      [
        "ΔKE",
        "energy stored/released per cycle"
      ],
      [
        "I<sub>m</sub>",
        "mass moment of inertia (m_f k²)"
      ],
      [
        "ω<sub>1</sub>, ω<sub>2</sub>",
        "max and min angular velocities (rad/s)"
      ]
    ]
  },
  {
    "id": "md-fw-dke-lin",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Energy Fluctuation (Linear Rim)",
    "latex": "\\Delta KE = \\frac{1}{2} m_f (v_1^2 - v_2^2)",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Energy Fluctuation (Linear Rim)</span>",
    "legend": [
      [
        "ΔKE",
        "energy fluctuation"
      ],
      [
        "m<sub>f</sub>",
        "effective flywheel rim mass (Wf / g)"
      ],
      [
        "v<sub>1</sub>, v<sub>2</sub>",
        "max and min rim speeds (at radius of gyration)"
      ]
    ]
  },
  {
    "id": "md-fw-moi",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Mass Moment of Inertia",
    "latex": "I_m = m_f k^2,\\quad m_f = \\frac{W_f}{g}",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Mass Moment of Inertia</span>",
    "legend": [
      [
        "I<sub>m</sub>",
        "mass moment of inertia (flywheel effect)"
      ],
      [
        "m<sub>f</sub>, W<sub>f</sub>",
        "flywheel mass and weight"
      ],
      [
        "k",
        "radius of gyration"
      ],
      [
        "g",
        "gravitational acceleration"
      ]
    ]
  },
  {
    "id": "md-fw-dke-cf",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Energy Fluctuation (via Cf)",
    "latex": "\\Delta KE = \\frac{W_f C_f v_m^2}{g}",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Energy Fluctuation (via Cf)</span>",
    "legend": [
      [
        "ΔKE",
        "energy fluctuation"
      ],
      [
        "W<sub>f</sub>",
        "effective rim weight"
      ],
      [
        "C<sub>f</sub>",
        "coefficient of speed fluctuation"
      ],
      [
        "v<sub>m</sub>",
        "mean rim velocity (π Dm Nm)"
      ],
      [
        "g",
        "gravitational acceleration"
      ]
    ]
  },
  {
    "id": "md-fw-vel",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Flywheel Rim Tangential Velocity",
    "latex": "v = \\pi D_m N",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Rim Tangential Velocity</span>",
    "legend": [
      [
        "v",
        "mean rim tangential velocity (vm = π Dm Nm)"
      ],
      [
        "D<sub>m</sub>",
        "mean rim diameter"
      ],
      [
        "N",
        "rotational speed (rev/s for m/s or ft/s)"
      ]
    ]
  },
  {
    "id": "md-fw-rim-wt",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Flywheel Rim Weight",
    "latex": "W_r = (\\pi D_m b t_{\\text{rim}})\\gamma",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Rim Weight</span>",
    "legend": [
      [
        "W<sub>r</sub>",
        "rim weight"
      ],
      [
        "D<sub>m</sub>",
        "mean rim diameter"
      ],
      [
        "b, t<sub>rim</sub>",
        "rim axial width and radial thickness (A = b·t_rim)"
      ],
      [
        "γ",
        "specific weight (steel 0.284, cast iron 0.26 lb/in³)"
      ]
    ]
  },
  {
    "id": "md-fw-total-wt",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Total Flywheel Weight (Rim + Arms/Hub)",
    "latex": "W_f = W_r + W_{ah}",
    "fallbackHtml": "<span class=\"math-var\">Total Flywheel Weight (Rim + Arms/Hub)</span>",
    "legend": [
      [
        "W<sub>f</sub>",
        "total flywheel weight"
      ],
      [
        "W<sub>r</sub>",
        "rim weight"
      ],
      [
        "W<sub>ah</sub>",
        "weight of arms (spokes) and hub"
      ]
    ]
  },
  {
    "id": "md-fw-emp-wt",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Empirical Total Flywheel Weight Allowance",
    "latex": "W_f = 1.10\\,W_r",
    "fallbackHtml": "<span class=\"math-var\">Empirical Total Flywheel Weight Allowance</span>",
    "legend": [
      [
        "W<sub>f</sub>",
        "total flywheel weight"
      ],
      [
        "W<sub>r</sub>",
        "rim weight"
      ]
    ]
  },
  {
    "id": "md-fw-torque",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Torque & Rim Force",
    "latex": "T = I_m \\alpha = F R",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Torque & Rim Force</span>",
    "legend": [
      [
        "T",
        "net accelerating/decelerating torque"
      ],
      [
        "I<sub>m</sub>",
        "mass moment of inertia"
      ],
      [
        "α",
        "angular acceleration (rad/s²)"
      ],
      [
        "F, R",
        "tangential force and moment radius"
      ]
    ]
  },
  {
    "id": "md-fw-torque-fric",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Torque with Friction",
    "latex": "T - T_f = I_m \\alpha",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Torque with Friction</span>",
    "legend": [
      [
        "T",
        "applied driving torque"
      ],
      [
        "T<sub>f</sub>",
        "opposing bearing/windage friction torque"
      ],
      [
        "I<sub>m</sub>",
        "mass moment of inertia"
      ],
      [
        "α",
        "angular acceleration (rad/s²)"
      ]
    ]
  },
  {
    "id": "md-fw-work-ke",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Work-Energy Theorem",
    "latex": "T\\theta = \\frac{1}{2} I_m (\\omega_o^2 - \\omega_f^2)",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Work-Energy Theorem</span>",
    "legend": [
      [
        "T",
        "constant torque"
      ],
      [
        "θ",
        "angular rotation (rad; 2π for 1 rev if unspecified)"
      ],
      [
        "I<sub>m</sub>",
        "mass moment of inertia"
      ],
      [
        "ω<sub>o</sub>, ω<sub>f</sub>",
        "initial and final angular speeds (rad/s)"
      ]
    ]
  },
  {
    "id": "md-fw-alpha-t",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Flywheel Angular Acceleration (Time)",
    "latex": "\\alpha = \\frac{\\omega_o - \\omega_f}{t}",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Angular Acceleration (Time)</span>",
    "legend": [
      [
        "α",
        "constant angular acceleration/deceleration (rad/s²)"
      ],
      [
        "ω<sub>o</sub>, ω<sub>f</sub>",
        "angular speeds (rad/s)"
      ],
      [
        "t",
        "elapsed time (s)"
      ]
    ]
  },
  {
    "id": "md-fw-alpha-th",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Flywheel Angular Acceleration (Angle)",
    "latex": "\\alpha = \\frac{\\omega_o^2 - \\omega_f^2}{2\\theta}",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Angular Acceleration (Angle)</span>",
    "legend": [
      [
        "α",
        "constant angular acceleration (rad/s²)"
      ],
      [
        "ω<sub>o</sub>, ω<sub>f</sub>",
        "angular speeds (rad/s)"
      ],
      [
        "θ",
        "angular displacement (radians)"
      ]
    ]
  },
  {
    "id": "md-fw-hoop-gen",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Rim Hoop Stress (Consistent Units)",
    "latex": "\\sigma_t = \\frac{\\gamma v^2}{g}",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Rim Hoop Stress (Consistent Units)</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "centrifugal hoop tensile stress in rim"
      ],
      [
        "γ",
        "specific weight (SI: use mass density ρv² without g)"
      ],
      [
        "v",
        "mean rim tangential velocity"
      ],
      [
        "g",
        "gravitational acceleration"
      ]
    ]
  },
  {
    "id": "md-fw-hoop-psi",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flywheel Rim Hoop Stress (English psi)",
    "latex": "\\sigma_t = \\frac{12 \\gamma v^2}{g}",
    "fallbackHtml": "<span class=\"math-var\">Flywheel Rim Hoop Stress (English psi)</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "rim hoop tensile stress (psi)"
      ],
      [
        "γ",
        "specific weight (lb/in³: steel 0.284, cast iron 0.26, copper 0.322)"
      ],
      [
        "v",
        "rim velocity (ft/s)"
      ],
      [
        "g",
        "32.2 ft/s²"
      ]
    ]
  },
  {
    "id": "md-fw-hoop-ci",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Cast-Iron Flywheel Bursting Stress Rule",
    "latex": "\\sigma_t \\approx \\frac{v^2}{10}",
    "fallbackHtml": "<span class=\"math-var\">Cast-Iron Flywheel Bursting Stress Rule</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "approximate rim hoop stress (psi)"
      ],
      [
        "v",
        "rim velocity (ft/s)"
      ]
    ]
  },
  {
    "id": "md-fw-halfring",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Half-Ring Centrifugal Hoop Equilibrium",
    "latex": "2 F_t = F_c,\\quad F_c = m \\bar{R} \\omega^2",
    "fallbackHtml": "<span class=\"math-var\">Half-Ring Centrifugal Hoop Equilibrium</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "hoop tensile force across one rim cut"
      ],
      [
        "F<sub>c</sub>",
        "centrifugal force of half-ring"
      ],
      [
        "m",
        "mass of half-ring"
      ],
      [
        "R̄",
        "half-ring centroid radius (2 Rm / π)"
      ],
      [
        "ω",
        "angular speed (rad/s)"
      ]
    ]
  },
  {
    "id": "md-fw-disc",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Solid Disc Flywheel Mass & MOI",
    "latex": "m = \\pi R^2 t \\rho,\\quad I_m = \\frac{1}{2} m R^2",
    "fallbackHtml": "<span class=\"math-var\">Solid Disc Flywheel Mass & MOI</span>",
    "legend": [
      [
        "m",
        "solid disc mass"
      ],
      [
        "R, t",
        "disc outer radius and constant thickness"
      ],
      [
        "ρ",
        "material density"
      ],
      [
        "I<sub>m</sub>",
        "polar mass moment of inertia"
      ]
    ]
  },
  {
    "id": "md-fw-thinrim-moi",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thin Rim Moment of Inertia",
    "latex": "I_m = m R_m^2",
    "fallbackHtml": "<span class=\"math-var\">Thin Rim Moment of Inertia</span>",
    "legend": [
      [
        "I<sub>m</sub>",
        "rim mass moment of inertia"
      ],
      [
        "m",
        "rim mass"
      ],
      [
        "R<sub>m</sub>",
        "mean rim radius (Dm / 2)"
      ]
    ]
  },
  {
    "id": "md-fw-rim-geom",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rim Mean Diameter & Radial Thickness",
    "latex": "D_m = \\frac{D_o + D_i}{2},\\quad t = \\frac{D_o - D_i}{2}",
    "fallbackHtml": "<span class=\"math-var\">Rim Mean Diameter & Radial Thickness</span>",
    "legend": [
      [
        "D<sub>m</sub>",
        "mean rim diameter"
      ],
      [
        "t",
        "radial rim thickness"
      ],
      [
        "D<sub>o</sub>, D<sub>i</sub>",
        "outside and inside rim diameters"
      ]
    ]
  },
  {
    "id": "md-fw-punch-f",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Plate Punching Force",
    "latex": "F = S_{us} (\\pi d t)",
    "fallbackHtml": "<span class=\"math-var\">Plate Punching Force</span>",
    "legend": [
      [
        "F",
        "maximum punching force"
      ],
      [
        "S<sub>us</sub>",
        "ultimate shear strength of plate"
      ],
      [
        "d",
        "punched hole diameter"
      ],
      [
        "t",
        "plate thickness"
      ]
    ]
  },
  {
    "id": "md-fw-punch-e",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Punching Energy per Stroke",
    "latex": "E = \\frac{1}{2} F t",
    "fallbackHtml": "<span class=\"math-var\">Punching Energy per Stroke</span>",
    "legend": [
      [
        "E",
        "work/energy required per punch"
      ],
      [
        "F",
        "maximum punching force"
      ],
      [
        "t",
        "plate thickness"
      ]
    ]
  },
  {
    "id": "md-fw-punch-p",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Punch Press Power Required",
    "latex": "P = \\frac{E}{\\text{Time}}",
    "fallbackHtml": "<span class=\"math-var\">Punch Press Power Required</span>",
    "legend": [
      [
        "P",
        "average motor power required"
      ],
      [
        "E",
        "punching energy per stroke"
      ],
      [
        "Time",
        "full cycle time between consecutive punches"
      ]
    ]
  },
  {
    "id": "md-fw-punch-ton-c",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Punching Pressure — Circular Hole (Tons)",
    "latex": "P_{\\text{ton}} = x\\,d\\,t",
    "fallbackHtml": "<span class=\"math-var\">Punching Pressure — Circular Hole (Tons)</span>",
    "legend": [
      [
        "P<sub>ton</sub>",
        "punching force (tons)"
      ],
      [
        "x",
        "material constant (80 steel, 65 brass tons/in²)"
      ],
      [
        "d, t",
        "hole diameter and plate thickness (in.)"
      ]
    ]
  },
  {
    "id": "md-fw-punch-ton-nc",
    "subject": "machine-design",
    "topics": [
      "md-flywheels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Punching Pressure — Non-Circular Hole (Tons)",
    "latex": "P_{\\text{ton}} = x\\left(\\frac{P_{\\text{hole}}}{3}\\right)t",
    "fallbackHtml": "<span class=\"math-var\">Punching Pressure — Non-Circular Hole (Tons)</span>",
    "legend": [
      [
        "P<sub>ton</sub>",
        "punching force (tons)"
      ],
      [
        "x",
        "80 (steel) or 65 (brass) tons/in²"
      ],
      [
        "P<sub>hole</sub>",
        "hole perimeter (in.)"
      ],
      [
        "t",
        "plate thickness (in.)"
      ]
    ]
  },
  {
    "id": "md-spr-index",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Helical Spring Index",
    "latex": "C = \\frac{D_m}{d} = \\frac{D_o - d}{d}",
    "fallbackHtml": "<span class=\"math-var\">Helical Spring Index</span>",
    "legend": [
      [
        "C",
        "spring index (typically 4 to 12)"
      ],
      [
        "D<sub>m</sub>",
        "mean coil diameter (Do − d = Di + d)"
      ],
      [
        "D<sub>o</sub>",
        "outside coil diameter"
      ],
      [
        "d",
        "wire diameter"
      ]
    ]
  },
  {
    "id": "md-spr-pitch-fl",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Coil Spring Pitch (from Free Length)",
    "latex": "p = \\frac{FL}{n_t - 1}",
    "fallbackHtml": "<span class=\"math-var\">Coil Spring Pitch (from Free Length)</span>",
    "legend": [
      [
        "p",
        "center-to-center coil pitch"
      ],
      [
        "FL",
        "free (unloaded) length"
      ],
      [
        "n<sub>t</sub>",
        "total number of coils"
      ]
    ]
  },
  {
    "id": "md-spr-pitch-sl",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Coil Spring Pitch (from Free & Solid Length)",
    "latex": "p = \\frac{FL - SL}{n} + d",
    "fallbackHtml": "<span class=\"math-var\">Coil Spring Pitch (from Free & Solid Length)</span>",
    "legend": [
      [
        "p",
        "coil pitch"
      ],
      [
        "FL, SL",
        "free length and solid (fully compressed) length"
      ],
      [
        "n",
        "number of active coils"
      ],
      [
        "d",
        "wire diameter"
      ]
    ]
  },
  {
    "id": "md-spr-wirelen",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Active Wire Length of Coil Spring",
    "latex": "L = L_1 n = (\\pi D_m) n",
    "fallbackHtml": "<span class=\"math-var\">Active Wire Length of Coil Spring</span>",
    "legend": [
      [
        "L",
        "active wire length"
      ],
      [
        "L<sub>1</sub>",
        "length of one coil (π Dm)"
      ],
      [
        "D<sub>m</sub>",
        "mean coil diameter"
      ],
      [
        "n",
        "number of active coils"
      ]
    ]
  },
  {
    "id": "md-spr-sl",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Coil Spring Solid Length",
    "latex": "SL = n_t d",
    "fallbackHtml": "<span class=\"math-var\">Coil Spring Solid Length</span>",
    "legend": [
      [
        "SL",
        "solid length (all coils touching)"
      ],
      [
        "n<sub>t</sub>",
        "total number of coils"
      ],
      [
        "d",
        "wire diameter"
      ]
    ]
  },
  {
    "id": "md-spr-fl",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Coil Spring Free Length",
    "latex": "FL = SL + \\delta_{\\text{solid}} = CL + \\delta",
    "fallbackHtml": "<span class=\"math-var\">Coil Spring Free Length</span>",
    "legend": [
      [
        "FL",
        "unloaded free length"
      ],
      [
        "SL",
        "solid length"
      ],
      [
        "δ<sub>solid</sub>",
        "deflection from free to solid"
      ],
      [
        "CL, δ",
        "compressed operating length and deflection"
      ]
    ]
  },
  {
    "id": "md-spr-rate",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spring Rate (Stiffness)",
    "latex": "k = \\frac{F}{\\delta} = \\frac{F_2 - F_1}{\\delta_2 - \\delta_1}",
    "fallbackHtml": "<span class=\"math-var\">Spring Rate (Stiffness)</span>",
    "legend": [
      [
        "k",
        "spring rate (force per unit deflection)"
      ],
      [
        "F",
        "applied axial load"
      ],
      [
        "δ",
        "spring deflection"
      ]
    ]
  },
  {
    "id": "md-spr-series",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Springs in Series",
    "latex": "F_t = F_1 = F_2,\\quad \\delta_t = \\delta_1 + \\delta_2",
    "fallbackHtml": "<span class=\"math-var\">Springs in Series</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "total load (identical through every spring)"
      ],
      [
        "δ<sub>t</sub>",
        "total deflection (sum of individual deflections)"
      ]
    ]
  },
  {
    "id": "md-spr-parallel",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Springs in Parallel",
    "latex": "F_t = F_1 + F_2,\\quad \\delta_t = \\delta_1 = \\delta_2",
    "fallbackHtml": "<span class=\"math-var\">Springs in Parallel</span>",
    "legend": [
      [
        "F<sub>t</sub>",
        "total load shared across springs"
      ],
      [
        "δ<sub>t</sub>",
        "common deflection of all parallel springs"
      ]
    ]
  },
  {
    "id": "md-spr-wahl",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Wahl's Stress Correction Factor",
    "latex": "K = \\frac{4C - 1}{4C - 4} + \\frac{0.615}{C}",
    "fallbackHtml": "<span class=\"math-var\">Wahl's Stress Correction Factor</span>",
    "legend": [
      [
        "K",
        "Wahl's correction factor (curvature + direct shear)"
      ],
      [
        "C",
        "spring index (Dm / d)"
      ]
    ]
  },
  {
    "id": "md-spr-ks",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Direct Shear Augmentation Factor (Ks)",
    "latex": "K_s = \\frac{2C + 1}{2C} = 1 + \\frac{0.5}{C}",
    "fallbackHtml": "<span class=\"math-var\">Direct Shear Augmentation Factor (Ks)</span>",
    "legend": [
      [
        "K<sub>s</sub>",
        "direct shear correction factor (no curvature effect)"
      ],
      [
        "C",
        "spring index"
      ]
    ]
  },
  {
    "id": "md-spr-kb",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Bergsträsser Factor (Kb)",
    "latex": "K_b = \\frac{4C + 2}{4C - 3}",
    "fallbackHtml": "<span class=\"math-var\">Bergsträsser Factor (Kb)</span>",
    "legend": [
      [
        "K<sub>b</sub>",
        "Bergsträsser combined shear & curvature factor"
      ],
      [
        "C",
        "spring index"
      ]
    ]
  },
  {
    "id": "md-spr-kc",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Curvature Correction Factor (Kc)",
    "latex": "K_c = \\frac{K}{K_s}",
    "fallbackHtml": "<span class=\"math-var\">Curvature Correction Factor (Kc)</span>",
    "legend": [
      [
        "K<sub>c</sub>",
        "pure curvature stress concentration factor"
      ],
      [
        "K",
        "Wahl's factor"
      ],
      [
        "K<sub>s</sub>",
        "direct shear factor"
      ]
    ]
  },
  {
    "id": "md-spr-stress-rnd",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Round-Wire Coil Spring Shear Stress",
    "latex": "\\tau = \\frac{8 K F D_m}{\\pi d^3} = \\frac{8 K F C}{\\pi d^2}",
    "fallbackHtml": "<span class=\"math-var\">Round-Wire Coil Spring Shear Stress</span>",
    "legend": [
      [
        "τ",
        "maximum torsional + direct shear stress (inner fiber)"
      ],
      [
        "K",
        "Wahl's (or Bergsträsser) factor"
      ],
      [
        "F",
        "axial spring load"
      ],
      [
        "D<sub>m</sub>, d, C",
        "mean dia., wire dia., spring index"
      ]
    ]
  },
  {
    "id": "md-spr-def-rnd",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Round-Wire Coil Spring Deflection",
    "latex": "\\delta = \\frac{8 F C^3 n}{G d} = \\frac{8 F D_m^3 n}{G d^4}",
    "fallbackHtml": "<span class=\"math-var\">Round-Wire Coil Spring Deflection</span>",
    "legend": [
      [
        "δ",
        "axial spring deflection"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "C",
        "spring index (Dm / d)"
      ],
      [
        "n",
        "number of active coils"
      ],
      [
        "G",
        "shear modulus of rigidity"
      ],
      [
        "d",
        "wire diameter"
      ]
    ]
  },
  {
    "id": "md-spr-stress-sq",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Square-Wire Coil Spring Shear Stress",
    "latex": "\\tau = K_q \\frac{2.4\\,F D_m}{b^3}",
    "fallbackHtml": "<span class=\"math-var\">Square-Wire Coil Spring Shear Stress</span>",
    "legend": [
      [
        "τ",
        "maximum shear stress in square wire"
      ],
      [
        "K<sub>q</sub>",
        "curvature/Wahl correction factor"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "D<sub>m</sub>",
        "mean coil diameter"
      ],
      [
        "b",
        "side length of square wire"
      ]
    ]
  },
  {
    "id": "md-spr-def-sq",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Square-Wire Coil Spring Deflection",
    "latex": "\\delta = \\frac{5.575\\,F D_m^3 n}{G b^4}",
    "fallbackHtml": "<span class=\"math-var\">Square-Wire Coil Spring Deflection</span>",
    "legend": [
      [
        "δ",
        "axial deflection"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "D<sub>m</sub>",
        "mean coil diameter"
      ],
      [
        "n",
        "active coils"
      ],
      [
        "G",
        "modulus of rigidity"
      ],
      [
        "b",
        "side of square wire"
      ]
    ]
  },
  {
    "id": "md-spr-stress-rec",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Rectangular-Wire Coil Spring Shear Stress",
    "latex": "\\tau = K_q \\frac{F D_m (3b + 1.8 t)}{2 b^2 t^2}",
    "fallbackHtml": "<span class=\"math-var\">Rectangular-Wire Coil Spring Shear Stress</span>",
    "legend": [
      [
        "τ",
        "maximum shear stress (rectangular wire)"
      ],
      [
        "K<sub>q</sub>",
        "Wahl/curvature correction factor"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "D<sub>m</sub>",
        "mean coil diameter"
      ],
      [
        "b, t",
        "wider and narrower rectangular wire sides"
      ]
    ]
  },
  {
    "id": "md-spr-def-rec",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rectangular-Wire Coil Spring Deflection",
    "latex": "\\delta = \\frac{2.45\\,F D_m^3 n}{G t^3 (b - 0.56 t)}",
    "fallbackHtml": "<span class=\"math-var\">Rectangular-Wire Coil Spring Deflection</span>",
    "legend": [
      [
        "δ",
        "axial deflection"
      ],
      [
        "F",
        "axial load"
      ],
      [
        "D<sub>m</sub>",
        "mean coil diameter"
      ],
      [
        "n",
        "active coils"
      ],
      [
        "G",
        "modulus of rigidity"
      ],
      [
        "b, t",
        "wider and narrower wire dimensions"
      ]
    ]
  },
  {
    "id": "md-spr-leaf-se",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Leaf Spring Stress (Extra Full-Length Leaves)",
    "latex": "\\sigma_{be} = \\frac{18 F L}{b t^2 (3 n_e + 2 n_g)}",
    "fallbackHtml": "<span class=\"math-var\">Leaf Spring Stress (Extra Full-Length Leaves)</span>",
    "legend": [
      [
        "σ<sub>be</sub>",
        "bending stress in extra full-length leaves (not pre-stressed)"
      ],
      [
        "F",
        "end load (half of total axle load 2F)"
      ],
      [
        "L",
        "cantilever half-length"
      ],
      [
        "b, t",
        "leaf width and thickness"
      ],
      [
        "n<sub>e</sub>, n<sub>g</sub>",
        "number of full-length and graduated leaves"
      ]
    ]
  },
  {
    "id": "md-spr-leaf-sg",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Leaf Spring Stress (Graduated Leaves)",
    "latex": "\\sigma_{bg} = \\frac{12 F L}{b t^2 (3 n_e + 2 n_g)}",
    "fallbackHtml": "<span class=\"math-var\">Leaf Spring Stress (Graduated Leaves)</span>",
    "legend": [
      [
        "σ<sub>bg</sub>",
        "bending stress in graduated leaves (not pre-stressed)"
      ],
      [
        "F",
        "cantilever end load"
      ],
      [
        "L",
        "cantilever half-length"
      ],
      [
        "b, t",
        "leaf width and thickness"
      ],
      [
        "n<sub>e</sub>, n<sub>g</sub>",
        "full-length and graduated leaf counts"
      ]
    ]
  },
  {
    "id": "md-spr-leaf-def",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Leaf Spring Deflection (With Extra Leaves)",
    "latex": "\\delta = \\frac{12 F L^3}{b t^3 E (3 n_e + 2 n_g)}",
    "fallbackHtml": "<span class=\"math-var\">Leaf Spring Deflection (With Extra Leaves)</span>",
    "legend": [
      [
        "δ",
        "end deflection"
      ],
      [
        "F",
        "cantilever end load"
      ],
      [
        "L",
        "cantilever half-length"
      ],
      [
        "b, t",
        "leaf width and thickness"
      ],
      [
        "E",
        "Young’s modulus"
      ],
      [
        "n<sub>e</sub>, n<sub>g</sub>",
        "full-length and graduated leaves"
      ]
    ]
  },
  {
    "id": "md-spr-leaf-pre-s",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Pre-Stressed Leaf Spring Bending Stress",
    "latex": "\\sigma_b = \\frac{6 F L}{n b t^2},\\quad n = n_e + n_g",
    "fallbackHtml": "<span class=\"math-var\">Pre-Stressed Leaf Spring Bending Stress</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "equalized bending stress in all leaves (with nip pre-stress)"
      ],
      [
        "F",
        "cantilever end load"
      ],
      [
        "L",
        "cantilever half-length"
      ],
      [
        "n",
        "total number of leaves (ne + ng)"
      ],
      [
        "b, t",
        "leaf width and thickness"
      ]
    ]
  },
  {
    "id": "md-spr-leaf-pre-d",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Leaf Spring Deflection (Graduated / Uniform)",
    "latex": "\\delta = \\frac{6 F L^3}{n b t^3 E}",
    "fallbackHtml": "<span class=\"math-var\">Leaf Spring Deflection (Graduated / Uniform)</span>",
    "legend": [
      [
        "δ",
        "cantilever deflection"
      ],
      [
        "F",
        "end load"
      ],
      [
        "L",
        "cantilever half-length"
      ],
      [
        "n",
        "total leaves (ne + ng)"
      ],
      [
        "b, t",
        "leaf width and thickness"
      ],
      [
        "E",
        "modulus of elasticity"
      ]
    ]
  },
  {
    "id": "md-spr-impact-fall",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spring Impact Load (Falling Weight)",
    "latex": "W(h + \\delta) = \\frac{1}{2} F \\delta",
    "fallbackHtml": "<span class=\"math-var\">Spring Impact Load (Falling Weight)</span>",
    "legend": [
      [
        "W",
        "falling weight"
      ],
      [
        "h",
        "free-fall drop height above spring"
      ],
      [
        "δ",
        "maximum spring compression (F / k)"
      ],
      [
        "F",
        "peak dynamic impact force"
      ]
    ]
  },
  {
    "id": "md-spr-impact-ke",
    "subject": "machine-design",
    "topics": [
      "md-springs"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spring Impact Load (Moving Mass)",
    "latex": "\\frac{1}{2}\\frac{W}{g} v^2 = \\frac{1}{2} F \\delta,\\quad F = \\sqrt{\\frac{k W v^2}{g}}",
    "fallbackHtml": "<span class=\"math-var\">Spring Impact Load (Moving Mass)</span>",
    "legend": [
      [
        "W",
        "weight of moving body"
      ],
      [
        "g",
        "gravitational acceleration"
      ],
      [
        "v",
        "impact velocity"
      ],
      [
        "F",
        "peak spring impact force"
      ],
      [
        "δ",
        "max compression (F / k)"
      ],
      [
        "k",
        "spring stiffness"
      ]
    ]
  },
  {
    "id": "md-blt-open-len",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Open Belt Length",
    "latex": "L = \\frac{\\pi}{2}(D_2 + D_1) + 2C + \\frac{(D_2 - D_1)^2}{4C}",
    "fallbackHtml": "<span class=\"math-var\">Open Belt Length</span>",
    "legend": [
      [
        "L",
        "total open-belt length"
      ],
      [
        "D<sub>2</sub>, D<sub>1</sub>",
        "large and small pulley diameters"
      ],
      [
        "C",
        "center-to-center distance"
      ]
    ]
  },
  {
    "id": "md-blt-open-ang",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Open Belt Angle of Contact",
    "latex": "\\theta = 180^\\circ \\pm 2\\sin^{-1}\\left(\\frac{D_2 - D_1}{2C}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Open Belt Angle of Contact</span>",
    "legend": [
      [
        "θ",
        "angle of wrap (− small pulley, + large pulley; rad: π ± 2α)"
      ],
      [
        "D<sub>2</sub>, D<sub>1</sub>",
        "large and small pulley diameters"
      ],
      [
        "C",
        "center distance"
      ]
    ]
  },
  {
    "id": "md-blt-cross-len",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Crossed Belt Length",
    "latex": "L = \\frac{\\pi}{2}(D_2 + D_1) + 2C + \\frac{(D_2 + D_1)^2}{4C}",
    "fallbackHtml": "<span class=\"math-var\">Crossed Belt Length</span>",
    "legend": [
      [
        "L",
        "total crossed-belt length"
      ],
      [
        "D<sub>2</sub>, D<sub>1</sub>",
        "pulley diameters"
      ],
      [
        "C",
        "center distance"
      ]
    ]
  },
  {
    "id": "md-blt-cross-ang",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Crossed Belt Angle of Contact",
    "latex": "\\theta = 180^\\circ + 2\\sin^{-1}\\left(\\frac{D_2 + D_1}{2C}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Crossed Belt Angle of Contact</span>",
    "legend": [
      [
        "θ",
        "angle of wrap (identical on BOTH pulleys, > 180°)"
      ],
      [
        "D<sub>2</sub>, D<sub>1</sub>",
        "pulley diameters"
      ],
      [
        "C",
        "center distance"
      ]
    ]
  },
  {
    "id": "md-blt-fnet",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Net Belt Pull & Arc of Contact",
    "latex": "F_{\\text{net}} = F_1 - F_2,\\quad s = r\\theta",
    "fallbackHtml": "<span class=\"math-var\">Net Belt Pull & Arc of Contact</span>",
    "legend": [
      [
        "F<sub>net</sub>",
        "effective driving pull"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "tight-side and slack-side tensions"
      ],
      [
        "s",
        "arc length of belt contact"
      ],
      [
        "r, θ",
        "pulley radius and wrap angle (rad)"
      ]
    ]
  },
  {
    "id": "md-blt-fc-gen",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Belt Centrifugal Tension (General)",
    "latex": "F_c = m v^2 = \\frac{W v^2}{g}",
    "fallbackHtml": "<span class=\"math-var\">Belt Centrifugal Tension (General)</span>",
    "legend": [
      [
        "F<sub>c</sub>",
        "centrifugal belt tension"
      ],
      [
        "m",
        "belt mass per unit length (kg/m)"
      ],
      [
        "W",
        "belt weight per unit length (lb/ft)"
      ],
      [
        "v",
        "belt linear velocity (m/s or ft/s)"
      ],
      [
        "g",
        "gravitational acceleration"
      ]
    ]
  },
  {
    "id": "md-blt-fc-en",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Belt Centrifugal Tension (English)",
    "latex": "F_c = \\frac{12 \\gamma b t v^2}{g}",
    "fallbackHtml": "<span class=\"math-var\">Belt Centrifugal Tension (English)</span>",
    "legend": [
      [
        "F<sub>c</sub>",
        "centrifugal tension (lb)"
      ],
      [
        "γ",
        "belt density (lb/in³: leather 0.035, rubber 0.041, balata 0.040)"
      ],
      [
        "b, t",
        "belt width and thickness (in.)"
      ],
      [
        "v",
        "belt speed (ft/s)"
      ],
      [
        "g",
        "32.2 ft/s²"
      ]
    ]
  },
  {
    "id": "md-blt-ratio",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Flat Belt Tension Ratio (With Centrifugal)",
    "latex": "\\frac{F_1 - F_c}{F_2 - F_c} = e^{f\\theta}",
    "fallbackHtml": "<span class=\"math-var\">Flat Belt Tension Ratio (With Centrifugal)</span>",
    "legend": [
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "tight and slack tensions"
      ],
      [
        "F<sub>c</sub>",
        "centrifugal tension (= 0 if neglected)"
      ],
      [
        "f",
        "belt-pulley coefficient of friction"
      ],
      [
        "θ",
        "smaller pulley angle of wrap (radians)"
      ]
    ]
  },
  {
    "id": "md-blt-diff",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Flat Belt Effective Pull Relation",
    "latex": "F_1 - F_2 = (F_1 - F_c)\\left(\\frac{e^{f\\theta} - 1}{e^{f\\theta}}\\right) = \\frac{P}{v}",
    "fallbackHtml": "<span class=\"math-var\">Flat Belt Effective Pull Relation</span>",
    "legend": [
      [
        "F<sub>1</sub> − F<sub>2</sub>",
        "effective net belt pull"
      ],
      [
        "F<sub>1</sub>, F<sub>c</sub>",
        "tight tension and centrifugal tension"
      ],
      [
        "f, θ",
        "friction coeff. and contact angle (rad)"
      ],
      [
        "P, v",
        "transmitted power and belt speed"
      ]
    ]
  },
  {
    "id": "md-blt-x",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Flat Belt Tension Factor (x)",
    "latex": "x = \\frac{e^{f\\theta}}{e^{f\\theta} - 1},\\quad F_1 = x(F_1 - F_2)",
    "fallbackHtml": "<span class=\"math-var\">Flat Belt Tension Factor (x)</span>",
    "legend": [
      [
        "x",
        "belt tension multiplier (neglecting Fc)"
      ],
      [
        "f, θ",
        "friction coefficient and wrap angle (rad)"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "tight and slack belt tensions"
      ]
    ]
  },
  {
    "id": "md-blt-vel",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Belt Linear Velocity",
    "latex": "v = \\pi D N",
    "fallbackHtml": "<span class=\"math-var\">Belt Linear Velocity</span>",
    "legend": [
      [
        "v",
        "belt linear speed"
      ],
      [
        "D",
        "pulley pitch diameter (add belt thickness t if exact)"
      ],
      [
        "N",
        "pulley rotational speed"
      ]
    ]
  },
  {
    "id": "md-blt-slip",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Belt Speed Ratio with Slip",
    "latex": "D_1 N_1 (1 - \\%\\text{slip}) = D_2 N_2",
    "fallbackHtml": "<span class=\"math-var\">Belt Speed Ratio with Slip</span>",
    "legend": [
      [
        "D<sub>1</sub>, D<sub>2</sub>",
        "driving and driven pulley diameters"
      ],
      [
        "N<sub>1</sub>, N<sub>2</sub>",
        "driving and driven pulley speeds"
      ],
      [
        "%slip",
        "total fractional belt slip (e.g., 0.02 for 2%)"
      ]
    ]
  },
  {
    "id": "md-blt-stress",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flat Belt Tensile Stress",
    "latex": "\\sigma_t = \\frac{F_1}{b t}",
    "fallbackHtml": "<span class=\"math-var\">Flat Belt Tensile Stress</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "maximum belt tensile stress (Sw ≈ 300 psi for leather)"
      ],
      [
        "F<sub>1</sub>",
        "tight-side belt tension"
      ],
      [
        "b, t",
        "belt width and thickness"
      ]
    ]
  },
  {
    "id": "md-blt-power",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Belt Transmitted Power & Torque",
    "latex": "P = (F_1 - F_2)v = 2\\pi T N,\\quad T = (F_1 - F_2)r",
    "fallbackHtml": "<span class=\"math-var\">Belt Transmitted Power & Torque</span>",
    "legend": [
      [
        "P",
        "transmitted power"
      ],
      [
        "F<sub>1</sub> − F<sub>2</sub>",
        "net driving pull"
      ],
      [
        "v",
        "belt speed"
      ],
      [
        "T, N, r",
        "pulley torque, speed (rev/s), and pulley radius"
      ]
    ]
  },
  {
    "id": "md-blt-fi-emp",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Empirical Initial Belt Tension",
    "latex": "F_i = 71\\text{ lb/in. of width}",
    "fallbackHtml": "<span class=\"math-var\">Empirical Initial Belt Tension</span>",
    "legend": [
      [
        "F<sub>i</sub>",
        "recommended initial static tension per inch width (leather/rubber)"
      ]
    ]
  },
  {
    "id": "md-blt-fi-barth",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Barth Belt Initial Tension Equation",
    "latex": "2\\sqrt{F_i} = \\sqrt{F_1} + \\sqrt{F_2}",
    "fallbackHtml": "<span class=\"math-var\">Barth Belt Initial Tension Equation</span>",
    "legend": [
      [
        "F<sub>i</sub>",
        "initial (static) belt tension"
      ],
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "operating tight and slack tensions"
      ]
    ]
  },
  {
    "id": "md-blt-bt",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Flat Belt Cross-Section Sizing (b·t)",
    "latex": "b t = \\frac{550\\,P\\,x}{v\\left(\\sigma_d - \\frac{12 \\gamma v^2}{g}\\right)}",
    "fallbackHtml": "<span class=\"math-var\">Flat Belt Cross-Section Sizing (b·t)</span>",
    "legend": [
      [
        "b t",
        "required belt cross-sectional area (in²)"
      ],
      [
        "P",
        "power (hp)"
      ],
      [
        "x",
        "e^(fθ)/(e^(fθ) − 1)"
      ],
      [
        "v",
        "belt speed (ft/s)"
      ],
      [
        "σ<sub>d</sub>",
        "allowable stress (psi)"
      ],
      [
        "γ",
        "belt density (lb/in³)"
      ]
    ]
  },
  {
    "id": "md-blt-rubber",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rubber Flat Belt Net Pull Capacity",
    "latex": "F_1 - F_2 = 13.75\\,K_\\theta\\,b\\,N_p",
    "fallbackHtml": "<span class=\"math-var\">Rubber Flat Belt Net Pull Capacity</span>",
    "legend": [
      [
        "F<sub>1</sub> − F<sub>2</sub>",
        "allowable net pull (lb)"
      ],
      [
        "K<sub>θ</sub>",
        "arc-of-contact correction factor (= 1 if neglected)"
      ],
      [
        "b",
        "belt width (in.)"
      ],
      [
        "N<sub>p</sub>",
        "number of fabric plies"
      ]
    ]
  },
  {
    "id": "md-blt-v-ratio",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "V-Belt Tension Ratio",
    "latex": "\\frac{F_1 - F_c}{F_2 - F_c} = e^{f\\theta / \\sin\\beta}",
    "fallbackHtml": "<span class=\"math-var\">V-Belt Tension Ratio</span>",
    "legend": [
      [
        "F<sub>1</sub>, F<sub>2</sub>",
        "tight and slack tensions"
      ],
      [
        "F<sub>c</sub>",
        "centrifugal tension"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "θ",
        "wrap angle (radians)"
      ],
      [
        "β",
        "half-groove angle (typically 17°–19° for 34°–38° sheave)"
      ]
    ]
  },
  {
    "id": "md-blt-v-diff",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "V-Belt Effective Pull Relation",
    "latex": "F_1 - F_2 = (F_1 - F_c)\\left(\\frac{x - 1}{x}\\right),\\quad x = e^{f\\theta / \\sin\\beta}",
    "fallbackHtml": "<span class=\"math-var\">V-Belt Effective Pull Relation</span>",
    "legend": [
      [
        "F<sub>1</sub> − F<sub>2</sub>",
        "effective V-belt driving pull"
      ],
      [
        "F<sub>1</sub>, F<sub>c</sub>",
        "tight and centrifugal tensions"
      ],
      [
        "x",
        "V-belt tension ratio e^(fθ / sin β)"
      ]
    ]
  },
  {
    "id": "md-blt-v-hp",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "area",
    "title": "V-Belt Rated Horsepower (PME Code)",
    "latex": "\\text{Rated HP} = \\left[a\\left(\\frac{10^3}{V_m}\\right)^{0.09} - \\frac{c}{K_d D_1} - e\\left(\\frac{V_m^2}{10^6}\\right)\\right]\\frac{V_m}{10^3}",
    "fallbackHtml": "<span class=\"math-var\">V-Belt Rated Horsepower (PME Code)</span>",
    "legend": [
      [
        "Rated HP",
        "base horsepower per V-belt"
      ],
      [
        "a, c, e",
        "section constants (A, B, C, D, E table)"
      ],
      [
        "V<sub>m</sub>",
        "belt pitch velocity (fpm)"
      ],
      [
        "K<sub>d</sub>",
        "small-diameter (speed ratio) factor"
      ],
      [
        "D<sub>1</sub>",
        "small sheave pitch diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-blt-v-dhp",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "area",
    "title": "V-Belt Design Horsepower",
    "latex": "\\text{Design HP} = SF \\times (\\text{Transmitted HP})",
    "fallbackHtml": "<span class=\"math-var\">V-Belt Design Horsepower</span>",
    "legend": [
      [
        "Design HP",
        "factored design power"
      ],
      [
        "SF",
        "service factor (driver + driven shock duty)"
      ],
      [
        "Transmitted HP",
        "nominal motor/load horsepower"
      ]
    ]
  },
  {
    "id": "md-blt-v-adj",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "area",
    "title": "V-Belt Adjusted Rated Horsepower",
    "latex": "\\text{Adj. Rated HP} = K_\\theta K_L\\,(\\text{Rated HP})",
    "fallbackHtml": "<span class=\"math-var\">V-Belt Adjusted Rated Horsepower</span>",
    "legend": [
      [
        "Adj. Rated HP",
        "corrected capacity per belt"
      ],
      [
        "K<sub>θ</sub>",
        "arc-of-contact correction factor"
      ],
      [
        "K<sub>L</sub>",
        "belt-length correction factor"
      ],
      [
        "Rated HP",
        "base table/formula HP per belt"
      ]
    ]
  },
  {
    "id": "md-blt-v-num",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Number of V-Belts Required",
    "latex": "N_{\\text{belts}} = \\frac{\\text{Design HP}}{\\text{Adj. Rated HP per belt}}",
    "fallbackHtml": "<span class=\"math-var\">Number of V-Belts Required</span>",
    "legend": [
      [
        "N<sub>belts</sub>",
        "number of parallel V-belts (round UP to integer)"
      ],
      [
        "Design HP",
        "SF × Transmitted HP"
      ],
      [
        "Adj. Rated HP",
        "Kθ · KL · Rated HP"
      ]
    ]
  },
  {
    "id": "md-blt-v-lp",
    "subject": "machine-design",
    "topics": [
      "md-belts"
    ],
    "category": "2d",
    "measure": "length",
    "title": "V-Belt Pitch Length",
    "latex": "L_p = L_n + x",
    "fallbackHtml": "<span class=\"math-var\">V-Belt Pitch Length</span>",
    "legend": [
      [
        "L<sub>p</sub>",
        "pitch length (in.)"
      ],
      [
        "L<sub>n</sub>",
        "nominal inside length from designation (in.)"
      ],
      [
        "x",
        "add-on constant (A: 1.3, B: 1.8, C: 2.9, D: 3.3 in.)"
      ]
    ]
  },
  {
    "id": "md-chn-pitch-est",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Roller Chain Pitch Estimate",
    "latex": "p \\le \\left(\\frac{900}{N_1}\\right)^{2/3}",
    "fallbackHtml": "<span class=\"math-var\">Roller Chain Pitch Estimate</span>",
    "legend": [
      [
        "p",
        "recommended maximum chain pitch (in.)"
      ],
      [
        "N<sub>1</sub>",
        "small (faster) sprocket speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-chn-vr",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Roller Chain Velocity Ratio",
    "latex": "VR = \\frac{T_2}{T_1} = \\frac{N_1}{N_2} = \\frac{D_2}{D_1}",
    "fallbackHtml": "<span class=\"math-var\">Roller Chain Velocity Ratio</span>",
    "legend": [
      [
        "VR",
        "velocity (speed) ratio (keep ≤ 7:1 single stage)"
      ],
      [
        "T<sub>2</sub>, T<sub>1</sub>",
        "teeth on large and small sprockets"
      ],
      [
        "N<sub>1</sub>, N<sub>2</sub>",
        "speeds of small and large sprockets"
      ],
      [
        "D<sub>2</sub>, D<sub>1</sub>",
        "pitch diameters"
      ]
    ]
  },
  {
    "id": "md-chn-vel",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Linear Chain Speed",
    "latex": "v = p T N = \\pi D N",
    "fallbackHtml": "<span class=\"math-var\">Linear Chain Speed</span>",
    "legend": [
      [
        "v",
        "mean linear chain velocity"
      ],
      [
        "p",
        "chain pitch"
      ],
      [
        "T",
        "sprocket tooth count"
      ],
      [
        "N",
        "sprocket speed"
      ],
      [
        "D",
        "sprocket pitch diameter"
      ]
    ]
  },
  {
    "id": "md-chn-dia",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Sprocket Pitch Diameter",
    "latex": "D = \\frac{p}{\\sin\\left(\\frac{180^\\circ}{T}\\right)}",
    "fallbackHtml": "<span class=\"math-var\">Sprocket Pitch Diameter</span>",
    "legend": [
      [
        "D",
        "sprocket pitch circle diameter"
      ],
      [
        "p",
        "chain pitch"
      ],
      [
        "T",
        "number of sprocket teeth"
      ]
    ]
  },
  {
    "id": "md-chn-ansi",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "ANSI Roller Chain Pitch Designation",
    "latex": "p = \\frac{X}{8}\\text{ in.}\\quad(\\text{RC } XY)",
    "fallbackHtml": "<span class=\"math-var\">ANSI Roller Chain Pitch Designation</span>",
    "legend": [
      [
        "p",
        "chain pitch (in.)"
      ],
      [
        "X",
        "leading digit(s) of ANSI RC number (e.g., RC60 → 6/8 = 0.75 in.)"
      ]
    ]
  },
  {
    "id": "md-chn-fu",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Roller Chain Min. Ultimate Tensile Strength",
    "latex": "F_u = 12{,}500\\,p^2",
    "fallbackHtml": "<span class=\"math-var\">Roller Chain Min. Ultimate Tensile Strength</span>",
    "legend": [
      [
        "F<sub>u</sub>",
        "minimum ultimate tensile strength per strand (lb)"
      ],
      [
        "p",
        "chain pitch (in.)"
      ]
    ]
  },
  {
    "id": "md-chn-c-est",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Chain Center Distance Estimate",
    "latex": "C = D_2 + \\frac{D_1}{2},\\quad C_p = \\frac{C}{p}",
    "fallbackHtml": "<span class=\"math-var\">Chain Center Distance Estimate</span>",
    "legend": [
      [
        "C",
        "initial trial center distance (in.)"
      ],
      [
        "D<sub>2</sub>, D<sub>1</sub>",
        "large and small sprocket pitch diameters"
      ],
      [
        "C<sub>p</sub>",
        "center distance expressed in pitches"
      ]
    ]
  },
  {
    "id": "md-chn-len",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Chain Length Approximation (in Pitches)",
    "latex": "L_p = \\frac{T_2 + T_1}{2} + 2 C_p + \\frac{(T_2 - T_1)^2}{40 C_p}",
    "fallbackHtml": "<span class=\"math-var\">Chain Length Approximation (in Pitches)</span>",
    "legend": [
      [
        "L<sub>p</sub>",
        "chain length in pitches (L / p; round UP to even integer)"
      ],
      [
        "T<sub>2</sub>, T<sub>1</sub>",
        "large and small sprocket teeth"
      ],
      [
        "C<sub>p</sub>",
        "center distance in pitches (C / p)"
      ]
    ]
  },
  {
    "id": "md-chn-c-exact",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Exact Center Distance from Chain Length",
    "latex": "C = \\frac{p}{8}\\left[A + \\sqrt{A^2 - 0.81(T_2 - T_1)^2}\\right],\\quad A = 2 L_p - T_1 - T_2",
    "fallbackHtml": "<span class=\"math-var\">Exact Center Distance from Chain Length</span>",
    "legend": [
      [
        "C",
        "exact adjusted center distance (same units as p)"
      ],
      [
        "p",
        "chain pitch"
      ],
      [
        "L<sub>p</sub>",
        "rounded whole-number chain length in pitches"
      ],
      [
        "T<sub>1</sub>, T<sub>2</sub>",
        "sprocket tooth counts"
      ]
    ]
  },
  {
    "id": "md-chn-tmin",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Minimum Sprocket Teeth (from Bore)",
    "latex": "T_{\\min} = \\frac{4 d}{p} + X",
    "fallbackHtml": "<span class=\"math-var\">Minimum Sprocket Teeth (from Bore)</span>",
    "legend": [
      [
        "T<sub>min</sub>",
        "minimum teeth to accommodate shaft bore d"
      ],
      [
        "d",
        "sprocket hub bore diameter (in.)"
      ],
      [
        "p",
        "chain pitch (in.)"
      ],
      [
        "X",
        "4 (RC 1.25≤p≤2.5), 5 (RC p≤1), 6 (silent chain)"
      ]
    ]
  },
  {
    "id": "md-chn-theta",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Sprocket Pitch Angle Between Teeth",
    "latex": "\\theta = \\frac{360^\\circ}{T}",
    "fallbackHtml": "<span class=\"math-var\">Sprocket Pitch Angle Between Teeth</span>",
    "legend": [
      [
        "θ",
        "central angle between adjacent sprocket teeth"
      ],
      [
        "T",
        "number of teeth on sprocket"
      ]
    ]
  },
  {
    "id": "md-chn-hp-link",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Chain HP per Strand (Link-Plate Fatigue)",
    "latex": "\\frac{\\text{HP}}{\\text{strand}} = 0.004\\,T_1^{1.08} N_1^{0.9} p^{3 - 0.07p}",
    "fallbackHtml": "<span class=\"math-var\">Chain HP per Strand (Link-Plate Fatigue)</span>",
    "legend": [
      [
        "HP/strand",
        "allowable HP per strand (fatigue limit)"
      ],
      [
        "T<sub>1</sub>",
        "small sprocket teeth"
      ],
      [
        "N<sub>1</sub>",
        "small sprocket speed (rpm)"
      ],
      [
        "p",
        "chain pitch (in.)"
      ]
    ]
  },
  {
    "id": "md-chn-hp-roll",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Chain HP per Strand (Roller-Bushing Impact)",
    "latex": "\\frac{\\text{HP}}{\\text{strand}} = K_r \\left(\\frac{100\\,T_1}{N_1}\\right)^{1.5} p^{0.8}",
    "fallbackHtml": "<span class=\"math-var\">Chain HP per Strand (Roller-Bushing Impact)</span>",
    "legend": [
      [
        "HP/strand",
        "allowable HP per strand (impact limit)"
      ],
      [
        "K<sub>r</sub>",
        "17 (RC40–240 ex. RC41), 3.4 (RC41), 29 (RC25 & RC35)"
      ],
      [
        "T<sub>1</sub>, N<sub>1</sub>",
        "small sprocket teeth and rpm"
      ],
      [
        "p",
        "chain pitch (in.)"
      ]
    ]
  },
  {
    "id": "md-chn-strands",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Number of Roller Chain Strands",
    "latex": "n_s = \\frac{\\text{Design HP}}{\\text{HP / strand}}",
    "fallbackHtml": "<span class=\"math-var\">Number of Roller Chain Strands</span>",
    "legend": [
      [
        "n<sub>s</sub>",
        "number of parallel chain strands (via strand factor SFt)"
      ],
      [
        "Design HP",
        "SF × Transmitted HP"
      ],
      [
        "HP/strand",
        "governing single-strand rating"
      ]
    ]
  },
  {
    "id": "md-chn-hprating",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Required Single-Strand HP Rating (Hamrock)",
    "latex": "\\text{HP}_{\\text{rating}} = \\text{HP}_{\\text{input}}\\left(\\frac{SF}{SF_t}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Required Single-Strand HP Rating (Hamrock)</span>",
    "legend": [
      [
        "HP<sub>rating</sub>",
        "required catalog single-strand rating"
      ],
      [
        "HP<sub>input</sub>",
        "transmitted input horsepower"
      ],
      [
        "SF",
        "service factor (1.0–1.7 by shock & prime mover)"
      ],
      [
        "SF<sub>t</sub>",
        "multi-strand factor (1.0 to 4.6)"
      ]
    ]
  },
  {
    "id": "md-chn-silent-hp",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Silent Chain HP per Inch of Width",
    "latex": "\\frac{\\text{HP}}{\\text{in. width}} = \\frac{p V}{53}\\left[1 - \\frac{V}{425(T_1 - 8)}\\right]",
    "fallbackHtml": "<span class=\"math-var\">Silent Chain HP per Inch of Width</span>",
    "legend": [
      [
        "HP/in.",
        "rated horsepower per inch of chain width"
      ],
      [
        "p",
        "chain pitch (in.)"
      ],
      [
        "V",
        "chain velocity (π D N / 12, fpm)"
      ],
      [
        "T<sub>1</sub>",
        "small sprocket tooth count"
      ]
    ]
  },
  {
    "id": "md-chn-silent-w",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Required Silent Chain Width",
    "latex": "b = \\frac{\\text{Design HP}}{\\text{HP / in. of width}}",
    "fallbackHtml": "<span class=\"math-var\">Required Silent Chain Width</span>",
    "legend": [
      [
        "b",
        "required silent chain width (in.)"
      ],
      [
        "Design HP",
        "SF × Transmitted HP"
      ],
      [
        "HP/in.",
        "rated capacity per inch width"
      ]
    ]
  },
  {
    "id": "md-chn-crane",
    "subject": "machine-design",
    "topics": [
      "md-roller-chains"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Crane Chain Safe Working Load",
    "latex": "P = 500\\,d^2",
    "fallbackHtml": "<span class=\"math-var\">Crane Chain Safe Working Load</span>",
    "legend": [
      [
        "P",
        "safe working load (kg)"
      ],
      [
        "d",
        "welded link bar diameter (cm)"
      ]
    ]
  },
  {
    "id": "md-pv-class",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Thin-Walled Vessel Classification",
    "latex": "\\frac{t}{D_i} \\le 0.1",
    "fallbackHtml": "<span class=\"math-var\">Thin-Walled Vessel Classification</span>",
    "legend": [
      [
        "t",
        "shell wall thickness"
      ],
      [
        "D<sub>i</sub>",
        "inside vessel diameter"
      ]
    ]
  },
  {
    "id": "md-pv-thin-hoop",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thin Cylinder Tangential (Hoop) Stress",
    "latex": "\\sigma_t = \\frac{P D_i}{2 t e}",
    "fallbackHtml": "<span class=\"math-var\">Thin Cylinder Tangential (Hoop) Stress</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "hoop / circumferential / girth tensile stress"
      ],
      [
        "P",
        "internal gauge pressure"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ],
      [
        "t",
        "wall thickness"
      ],
      [
        "e",
        "longitudinal joint efficiency (= 1 if seamless)"
      ]
    ]
  },
  {
    "id": "md-pv-thin-long",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thin Cylinder Longitudinal (Axial) Stress",
    "latex": "\\sigma_L = \\frac{P D_i}{4 t e}",
    "fallbackHtml": "<span class=\"math-var\">Thin Cylinder Longitudinal (Axial) Stress</span>",
    "legend": [
      [
        "σ<sub>L</sub>",
        "longitudinal (axial) tensile stress"
      ],
      [
        "P",
        "internal gauge pressure"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ],
      [
        "t",
        "wall thickness"
      ],
      [
        "e",
        "circumferential (girth) joint efficiency (= 1 if seamless)"
      ]
    ]
  },
  {
    "id": "md-pv-sph-stress",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thin Spherical Shell Stress",
    "latex": "\\sigma_t = \\frac{P D_i}{4 t e}",
    "fallbackHtml": "<span class=\"math-var\">Thin Spherical Shell Stress</span>",
    "legend": [
      [
        "σ<sub>t</sub>",
        "equal biaxial membrane tensile stress"
      ],
      [
        "P",
        "internal pressure"
      ],
      [
        "D<sub>i</sub>",
        "inside sphere diameter"
      ],
      [
        "t",
        "wall thickness"
      ],
      [
        "e",
        "joint efficiency (= 1 if seamless)"
      ]
    ]
  },
  {
    "id": "md-pv-sph-dd",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spherical Shell Diameter Increase",
    "latex": "\\delta D = \\frac{P D_i^2}{4 t E}(1 - \\nu)",
    "fallbackHtml": "<span class=\"math-var\">Spherical Shell Diameter Increase</span>",
    "legend": [
      [
        "δD",
        "increase in sphere diameter under pressure"
      ],
      [
        "P",
        "internal pressure"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ],
      [
        "t",
        "wall thickness"
      ],
      [
        "E",
        "Young’s modulus"
      ],
      [
        "ν",
        "Poisson's ratio"
      ]
    ]
  },
  {
    "id": "md-pv-sph-dv",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "volume",
    "title": "Spherical Shell Volume Increase",
    "latex": "\\delta V = \\frac{\\pi P D_i^4}{8 t E}(1 - \\nu)",
    "fallbackHtml": "<span class=\"math-var\">Spherical Shell Volume Increase</span>",
    "legend": [
      [
        "δV",
        "internal volume expansion (sphere V = 4/3 π ri³)"
      ],
      [
        "P",
        "internal pressure"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ],
      [
        "t",
        "wall thickness"
      ],
      [
        "E, ν",
        "Young's modulus and Poisson's ratio"
      ]
    ]
  },
  {
    "id": "md-pv-lame-brittle",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Lamé's Thick-Wall Thickness (Brittle)",
    "latex": "t = \\frac{D_i}{2}\\left(\\sqrt{\\frac{\\sigma_t + P}{\\sigma_t - P}} - 1\\right)",
    "fallbackHtml": "<span class=\"math-var\">Lamé's Thick-Wall Thickness (Brittle)</span>",
    "legend": [
      [
        "t",
        "required thick-wall thickness (brittle material, Po = 0)"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ],
      [
        "σ<sub>t</sub>",
        "allowable tensile stress"
      ],
      [
        "P",
        "internal pressure"
      ]
    ]
  },
  {
    "id": "md-pv-lame-ductile",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Thick-Wall Cylinder Thickness (Ductile)",
    "latex": "t = \\frac{D_i}{2}\\left(\\sqrt{\\frac{\\sigma_t}{\\sigma_t - 2 P}} - 1\\right)",
    "fallbackHtml": "<span class=\"math-var\">Thick-Wall Cylinder Thickness (Ductile)</span>",
    "legend": [
      [
        "t",
        "required thick-wall thickness (ductile material, max shear)"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ],
      [
        "σ<sub>t</sub>",
        "allowable tensile stress (2 τ_all)"
      ],
      [
        "P",
        "internal pressure"
      ]
    ]
  },
  {
    "id": "md-pv-lame-axial",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Thick-Wall Axial Stress (Closed Ends)",
    "latex": "\\sigma_L = \\frac{P_i r_i^2 - P_o r_o^2}{r_o^2 - r_i^2}",
    "fallbackHtml": "<span class=\"math-var\">Thick-Wall Axial Stress (Closed Ends)</span>",
    "legend": [
      [
        "σ<sub>L</sub>",
        "uniform axial stress across thick wall"
      ],
      [
        "P<sub>i</sub>, P<sub>o</sub>",
        "internal and external pressures"
      ],
      [
        "r<sub>i</sub>, r<sub>o</sub>",
        "inside and outside radii"
      ]
    ]
  },
  {
    "id": "md-pv-lame-sti",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Lamé's Inner Circumferential Stress (Max)",
    "latex": "\\sigma_{ti} = \\frac{P_i (r_o^2 + r_i^2) - 2 P_o r_o^2}{r_o^2 - r_i^2}",
    "fallbackHtml": "<span class=\"math-var\">Lamé's Inner Circumferential Stress (Max)</span>",
    "legend": [
      [
        "σ<sub>ti</sub>",
        "tangential (hoop) stress at inner wall (r = ri)"
      ],
      [
        "P<sub>i</sub>, P<sub>o</sub>",
        "internal and external pressures"
      ],
      [
        "r<sub>i</sub>, r<sub>o</sub>",
        "inside and outside radii"
      ]
    ]
  },
  {
    "id": "md-pv-lame-sto",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Lamé's Outer Circumferential Stress",
    "latex": "\\sigma_{to} = \\frac{2 P_i r_i^2 - P_o (r_o^2 + r_i^2)}{r_o^2 - r_i^2}",
    "fallbackHtml": "<span class=\"math-var\">Lamé's Outer Circumferential Stress</span>",
    "legend": [
      [
        "σ<sub>to</sub>",
        "tangential (hoop) stress at outer wall (r = ro)"
      ],
      [
        "P<sub>i</sub>, P<sub>o</sub>",
        "internal and external pressures"
      ],
      [
        "r<sub>i</sub>, r<sub>o</sub>",
        "inside and outside radii"
      ]
    ]
  },
  {
    "id": "md-pv-birnie",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Birnie's Equation (Open-End Ductile Thick Wall)",
    "latex": "t = \\frac{D_i}{2}\\left[\\sqrt{\\frac{\\sigma_t + P(1 - \\nu)}{\\sigma_t - P(1 - \\nu)}} - 1\\right]",
    "fallbackHtml": "<span class=\"math-var\">Birnie's Equation (Open-End Ductile Thick Wall)</span>",
    "legend": [
      [
        "t",
        "required wall thickness (open-end ductile cylinder)"
      ],
      [
        "D<sub>i</sub>",
        "inside diameter"
      ],
      [
        "σ<sub>t</sub>",
        "allowable tensile stress"
      ],
      [
        "P",
        "internal pressure"
      ],
      [
        "ν",
        "Poisson's ratio"
      ]
    ]
  },
  {
    "id": "md-pv-barlow",
    "subject": "machine-design",
    "topics": [
      "md-pressure-vessels"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Barlow's Equation (Thick-Wall Pipe)",
    "latex": "t = \\frac{P D_o}{2 \\sigma_t}",
    "fallbackHtml": "<span class=\"math-var\">Barlow's Equation (Thick-Wall Pipe)</span>",
    "legend": [
      [
        "t",
        "pipe/cylinder wall thickness"
      ],
      [
        "P",
        "internal pressure"
      ],
      [
        "D<sub>o</sub>",
        "OUTSIDE diameter"
      ],
      [
        "σ<sub>t</sub>",
        "allowable tensile stress"
      ]
    ]
  }
],
    notes: {
  "md-fw-cf": {
    "intuition": "Equivalently (ω1 − ω2)/ωm or (v1 − v2)/vm; smaller Cf means a heavier flywheel and steadier speed.",
    "trap": "Do not divide by N1 — always divide the speed swing by the MEAN speed Nm."
  },
  "md-fw-cs": {
    "intuition": "Reciprocal of Cf; higher steadiness Cs indicates tighter speed regulation (e.g., Cf = 0.02 → Cs = 50).",
    "trap": "Never confuse Cs (large number, > 1) with Cf (small decimal, < 1)."
  },
  "md-fw-dke-ang": {
    "intuition": "Difference between maximum and minimum rotational kinetic energy over one power cycle.",
    "trap": "Convert RPM to rad/s (× 2π/60) before squaring ω1 and ω2."
  },
  "md-fw-dke-lin": {
    "intuition": "Linear rim-speed form useful when max/min rim velocities are given directly.",
    "trap": "Use m_f = W_f / g (slugs or lbm/g_c) in English units."
  },
  "md-fw-moi": {
    "intuition": "For a thin rim flywheel, k ≈ Rm = Dm / 2; for a solid flat disc, k = R / √2.",
    "trap": "Check whether the problem gives weight Wf (divide by g) or mass mf directly."
  },
  "md-fw-dke-cf": {
    "intuition": "Direct algebraic identity from ½(Wf/g)(v1 − v2)(v1 + v2) = (Wf/g)(Cf vm)(2 vm)/2.",
    "trap": "In SI using mass mf (kg), omit g: ΔKE = mf Cf vm² (in Joules)."
  },
  "md-fw-vel": {
    "intuition": "Peripheral speed at the rim mean diameter (cast iron safely limited to ~6000 fpm / 30 m/s).",
    "trap": "Divide RPM by 60 to get rev/s so v lands in m/s or ft/s."
  },
  "md-fw-rim-wt": {
    "intuition": "Rim circumference π Dm times rectangular rim cross-sectional area b·t_rim times material specific weight.",
    "trap": "Match units across Dm, b, t_rim (all inches with lb/in³, or all meters with N/m³)."
  },
  "md-fw-total-wt": {
    "intuition": "Sum of rim weight plus arms and hub.",
    "trap": "Often arms and hub contribute ~10% of the inertia effect while adding ~20–30% of the rim weight."
  },
  "md-fw-emp-wt": {
    "intuition": "Standard empirical allowance (+10% for hub, spokes, and shaft) when arm/hub weight is unspecified.",
    "trap": "Conversely, when solving for required rim weight from total inertia, rim carries ~90% (Wr ≈ 0.90 Wf)."
  },
  "md-fw-torque": {
    "intuition": "Rotational equivalent of F = ma.",
    "trap": "α must be in rad/s² (not rpm/s)."
  },
  "md-fw-torque-fric": {
    "intuition": "Net torque accelerating the flywheel after subtracting friction torque Tf.",
    "trap": "When coasting to a stop (T = 0), −Tf = Im α determines deceleration rate."
  },
  "md-fw-work-ke": {
    "intuition": "Rotational work Tθ equals the change in flywheel kinetic energy.",
    "trap": "Always convert revolutions to radians (θ = 2π × rev)."
  },
  "md-fw-alpha-t": {
    "intuition": "Use when the time interval t of speed change is given.",
    "trap": "Convert ΔN (rpm) to Δω (rad/s) via 2πΔN/60."
  },
  "md-fw-alpha-th": {
    "intuition": "Use when angular travel θ (or number of revolutions) is given instead of time.",
    "trap": "θ MUST be in radians (2π × revolutions)."
  },
  "md-fw-hoop-gen": {
    "intuition": "Thin unrestrained rotating ring stress (Faires): independent of rim thickness t and radius R!",
    "trap": "In SI with density ρ in kg/m³ and v in m/s, omit g: σt (Pa) = ρ v²."
  },
  "md-fw-hoop-psi": {
    "intuition": "Factor of 12 converts ft to in. so mixed units (γ in lb/in³, v in ft/s, g in ft/s²) output psi directly.",
    "trap": "Ensure v is in FT/SEC (divide fpm by 60) — do not plug fpm directly!"
  },
  "md-fw-hoop-ci": {
    "intuition": "Quick cast-iron shortcut since 12 × 0.26 / 32.2 ≈ 0.097 ≈ 1/10.",
    "trap": "Strictly for CAST IRON with v in ft/s and σt in psi."
  },
  "md-fw-halfring": {
    "intuition": "Free-body cut across a diameter: two rim cross-sections resist the half-ring centrifugal force.",
    "trap": "Centroid of a semicircular arc lies at R̄ = 2 Rm / π ≈ 0.6366 Rm from the center."
  },
  "md-fw-disc": {
    "intuition": "Uniform solid circular plate flywheel (radius of gyration k = R / √2 ≈ 0.707 R).",
    "trap": "Stores half the kinetic energy per unit mass of a thin rim of equal outer radius."
  },
  "md-fw-thinrim-moi": {
    "intuition": "Concentrates virtually all flywheel mass at mean radius Rm for maximum energy storage per pound.",
    "trap": "For a thick hollow cylinder, exact MOI is ½ m (Ro² + Ri²)."
  },
  "md-fw-rim-geom": {
    "intuition": "Geometric relations converting outer/inner diameters to mean diameter and thickness.",
    "trap": "Notice t = (Do − Di)/2 (divide by 2 because wall thickness appears on both sides of diameter)."
  },
  "md-fw-punch-f": {
    "intuition": "Ultimate shear strength multiplied by the cylindrical sheared perimeter area πdt.",
    "trap": "For non-circular holes, replace πd with the total hole perimeter P_hole."
  },
  "md-fw-punch-e": {
    "intuition": "Triangular force-displacement approximation (average force ≈ F/2 acting through plate thickness t).",
    "trap": "Match units of t to energy units (e.g., inches → in-lb, divide by 12 for ft-lb; mm → N·mm, divide by 1000 for J)."
  },
  "md-fw-punch-p": {
    "intuition": "Motor supplies the average energy over the ENTIRE cycle while the flywheel supplies the brief peak surge during punching.",
    "trap": "Divide by the FULL cycle time (not the short fraction-of-a-second punching duration) to size the motor!"
  },
  "md-fw-punch-ton-c": {
    "intuition": "Shop rule-of-thumb directly outputting press tonnage (for steel Su ≈ 51 ksi: π × 51000 / 2000 ≈ 80).",
    "trap": "Strictly English units: d and t in INCHES → output in short TONS."
  },
  "md-fw-punch-ton-nc": {
    "intuition": "Replaces equivalent circular diameter d = P_hole / π ≈ P_hole / 3 for square, slotted, or irregular cutouts.",
    "trap": "Keep hole perimeter P_hole and thickness t in inches."
  },
  "md-spr-index": {
    "intuition": "Controls wire curvature stress and manufacturing ease; C < 4 is hard to wind and C > 12 tends to tangle/buckle.",
    "trap": "Mean diameter Dm = Do − d (subtract 1 wire diameter, NOT 2)."
  },
  "md-spr-pitch-fl": {
    "intuition": "Estimates pitch for plain-end springs directly from free length and total coil count.",
    "trap": "Check end type rules: plain (nt=n, SL=(n+1)d, FL=np+d), ground (nt=n, SL=nd, FL=np), squared & ground (nt=n+2, SL=(n+2)d, FL=np+2d), squared (nt=n+2, SL=(n+3)d, FL=np+3d)."
  },
  "md-spr-pitch-sl": {
    "intuition": "Divides total available clearance (FL − SL) across n active coils and adds one wire diameter d.",
    "trap": "Uses ACTIVE coils n (not total coils nt) in the denominator."
  },
  "md-spr-wirelen": {
    "intuition": "Approximates helical wire length as n full circumferences of the mean coil diameter.",
    "trap": "For total wire required to wind the spring (including dead end coils), use nt instead of n."
  },
  "md-spr-sl": {
    "intuition": "Minimum shut height when compressed coil-to-coil (add +1d for plain or unground squared ends).",
    "trap": "Never compress a working spring all the way to SL — keep a 10–15% clash allowance."
  },
  "md-spr-fl": {
    "intuition": "Links unloaded free length to operating compressed length CL and solid shut height SL.",
    "trap": "With clash allowance (typically 15% of working δ), FL = SL + δ_work + clash."
  },
  "md-spr-rate": {
    "intuition": "Constant slope of the linear force-deflection curve (equals G d / (8 C³ n) for round wire).",
    "trap": "Cutting a coil spring in half DOUBLES its stiffness k (since k ∝ 1/n)!"
  },
  "md-spr-series": {
    "intuition": "Stacked end-to-end: softer overall rate 1/kt = 1/k1 + 1/k2 (for two springs, kt = k1 k2 / (k1 + k2)).",
    "trap": "Equivalent stiffness in series is ALWAYS smaller than the softest individual spring."
  },
  "md-spr-parallel": {
    "intuition": "Side-by-side (or concentric nested): stiffer overall rate kt = k1 + k2.",
    "trap": "All parallel springs deform by the exact same δ only if they share the same free length."
  },
  "md-spr-wahl": {
    "intuition": "Accounts for BOTH wire curvature stress concentration on the inner coil fiber and direct transverse shear.",
    "trap": "Always use Wahl’s K for fatigue/cyclic spring loading."
  },
  "md-spr-ks": {
    "intuition": "Includes only direct transverse shear (4F/πd²); often used for static-only ductile spring checks.",
    "trap": "Always smaller than Wahl’s factor K (ignores inner-fiber curvature peaking)."
  },
  "md-spr-kb": {
    "intuition": "Simpler modern alternative to Wahl’s factor — agrees with Wahl K within ~1% across normal spring indices.",
    "trap": "Check signs carefully: +2 in numerator, −3 in denominator."
  },
  "md-spr-kc": {
    "intuition": "Isolates the wire-curvature effect alone by factoring direct shear Ks out of Wahl’s K.",
    "trap": "Used when applying curvature stress concentration only to the alternating stress component."
  },
  "md-spr-stress-rnd": {
    "intuition": "Peak stress occurs on the INSIDE surface of the coil where curvature and direct shear reinforce torsion.",
    "trap": "Do not substitute outside diameter Do in place of mean diameter Dm."
  },
  "md-spr-def-rnd": {
    "intuition": "Derived via Castigliano’s theorem on torsional strain energy across n active coils.",
    "trap": "Uses ACTIVE coils n (not total coils nt) and shear modulus G (≈ 11.5 Mpsi / 79.3 GPa for spring steel)."
  },
  "md-spr-stress-sq": {
    "intuition": "Square wire packs more stiffness into the same radial space than round wire (coefficient 2.40 vs. 8/π ≈ 2.55).",
    "trap": "Notice b³ in the denominator without π."
  },
  "md-spr-def-sq": {
    "intuition": "About 30% stiffer than round wire of diameter d = b (5.575 vs. 8).",
    "trap": "Raise side b to the 4th power and Dm to the 3rd power."
  },
  "md-spr-stress-rec": {
    "intuition": "Saint-Venant rectangular torsion shear with torque T = F Dm / 2 and Wahl-type factor Kq.",
    "trap": "Verify b is the wider side and t is the narrower side (note: b = t reduces cleanly to 2.4 Kq F Dm / b³!)."
  },
  "md-spr-def-rec": {
    "intuition": "Torsional compliance of rectangular cross-section wire wound into n active helical turns.",
    "trap": "Check that t (narrower side) is CUBED and (b − 0.56t) stays positive (b ≥ t)."
  },
  "md-spr-leaf-se": {
    "intuition": "Full-length leaves are 1.5× stiffer than graduated leaves, so without pre-stress they carry 50% higher stress (σbe = 1.5 Sg).",
    "trap": "L is the HALF-SPAN (cantilever length) and F is the END load (half of central axle load W)!"
  },
  "md-spr-leaf-sg": {
    "intuition": "Constant-strength triangular plate stress for graduated leaves when no initial nip (pre-stress) is applied.",
    "trap": "Compare numerator 12 (graduated) vs. 18 (full-length) — full-length leaves fail first unless nip-prestressed."
  },
  "md-spr-leaf-def": {
    "intuition": "Applies to semi-elliptical leaf springs whether pre-stressed or not (pre-stress equalizes stress without changing net stiffness).",
    "trap": "Notice L is half-span (if total span 2L and total load 2F are given, divide both by 2 first!)."
  },
  "md-spr-leaf-pre-s": {
    "intuition": "Initial gap (nip) between full-length and graduated leaves equalizes stress across all n leaves at design load.",
    "trap": "Equivalent to a single uniform-strength plate of total width n·b."
  },
  "md-spr-leaf-pre-d": {
    "intuition": "Exact triangular-plate deflection when all n leaves are graduated (ne = 0) or approximated with uniform stress.",
    "trap": "Uses E (Young’s modulus in bending), NOT shear modulus G."
  },
  "md-spr-impact-fall": {
    "intuition": "Total potential energy lost by W dropping distance (h + δ) equals elastic strain energy stored in the spring.",
    "trap": "NEVER drop δ inside (h + δ)! Even for a sudden release at h = 0, F = 2W (impact factor = 2)."
  },
  "md-spr-impact-ke": {
    "intuition": "Equates kinetic energy ½mv² to spring strain energy ½kδ² = ½Fδ for a horizontal impact buffer.",
    "trap": "Substitute δ = F/k to get F = v√(k W / g) directly."
  },
  "md-blt-open-len": {
    "intuition": "Standard approximation accurate for all practical open flat-belt and V-belt drives.",
    "trap": "Open belt has MINUS (D2 − D1)² in the third term (contrast with crossed belt’s PLUS)."
  },
  "md-blt-open-ang": {
    "intuition": "The SMALLER pulley always has the smaller wrap angle (use −) and therefore governs belt slip first when both pulleys have equal f.",
    "trap": "Convert θ to RADIANS before plugging into e^(fθ)!"
  },
  "md-blt-cross-len": {
    "intuition": "Because D2 + D1 is constant, a crossed belt keeps constant tension across stepped cone pulleys having equal (D1 + D2).",
    "trap": "Uses PLUS (D2 + D1)² in the final term; pulleys rotate in OPPOSITE directions."
  },
  "md-blt-cross-ang": {
    "intuition": "Both pulleys enjoy the exact same wrap angle greater than 180°, increasing torque capacity over an open belt.",
    "trap": "Uses (+) and (D2 + D1) — convert degrees to radians for e^(fθ)."
  },
  "md-blt-fnet": {
    "intuition": "Only the tension difference (F1 − F2) produces torque and useful shaft power.",
    "trap": "θ must be in radians when computing arc of contact s = rθ."
  },
  "md-blt-fc-gen": {
    "intuition": "High-speed centrifugal force pulls the belt away from the pulley rim, adding tension Fc to both tight and slack sides.",
    "trap": "Maximum power occurs when Fc = F1 / 3 (i.e. optimal speed v = √(F1 / 3m))."
  },
  "md-blt-fc-en": {
    "intuition": "Since weight per foot W = 12 γ b t, this outputs centrifugal force directly in pounds.",
    "trap": "v MUST be in ft/s (divide fpm by 60)."
  },
  "md-blt-ratio": {
    "intuition": "Belt friction acts only on the net rim-pressing tension (F − Fc).",
    "trap": "ALWAYS evaluate f·θ for the pulley with the SMALLER product f·θ, and keep θ in RADIANS!"
  },
  "md-blt-diff": {
    "intuition": "Directly connects allowable tight-side tension F1 to transmitted power P = (F1 − F2)v without solving for F2 first.",
    "trap": "Match units of P and v (W & m/s → N; ft-lb/s & ft/s → lb; 550·hp / v_fps → lb)."
  },
  "md-blt-x": {
    "intuition": "Quick multiplier giving tight-side tension F1 directly from required net pull (F1 − F2) = P/v.",
    "trap": "Note F1 = x(F1 − F2) applies when Fc = 0; with Fc, F1 − Fc = x(F1 − F2)."
  },
  "md-blt-vel": {
    "intuition": "Ideal belt surface speed (divide by 12 for fpm when D is in inches and N in rpm).",
    "trap": "Keep leather flat-belt speed around 3000–4500 fpm for peak efficiency."
  },
  "md-blt-slip": {
    "intuition": "Slip reduces the driven pulley speed N2 below its ideal frictionless speed.",
    "trap": "Enter %slip as a DECIMAL (e.g., 2% → 0.02, giving 0.98)."
  },
  "md-blt-stress": {
    "intuition": "Sizes flat belt cross-section b × t from allowable working stress (typically 250–400 psi for oak-tanned leather).",
    "trap": "Always use TIGHT-side tension F1 (which already includes centrifugal tension Fc)."
  },
  "md-blt-power": {
    "intuition": "Power is equal on both pulleys (neglecting slip); torque is larger on the LARGER pulley.",
    "trap": "In English HP: HP = (F1 − F2) v_fpm / 33000 = (F1 − F2) v_fps / 550."
  },
  "md-blt-fi-emp": {
    "intuition": "Standard shop guideline for setting stationary belt preload before startup.",
    "trap": "Multiply 71 lb/in. by belt width b (in.) to obtain total initial tension."
  },
  "md-blt-fi-barth": {
    "intuition": "Accounts for nonlinear elasticity of leather belts (for linear elastic belts, 2 Fi = F1 + F2).",
    "trap": "Solve as Fi = [(√F1 + √F2) / 2]² — remember to SQUARE the final average!"
  },
  "md-blt-bt": {
    "intuition": "One-step flat-belt sizing accounting for friction wrap, allowable stress σd, and centrifugal stress 12ρv²/g.",
    "trap": "Strictly English units: P in hp, v in ft/s, σd in psi, γ in lb/in³, g = 32.2 ft/s²."
  },
  "md-blt-rubber": {
    "intuition": "Standard ply-rated rubber belt capacity using 13.75 lb/ply/in. of width.",
    "trap": "Width b must be in inches and Np is the integer ply count."
  },
  "md-blt-v-ratio": {
    "intuition": "Sheave groove wedging boosts effective friction to f_eff = f / sin β (~3× higher than flat belts!).",
    "trap": "β is HALF of the total sheave groove angle (e.g., 38° groove → β = 19°), and θ is in RADIANS."
  },
  "md-blt-v-diff": {
    "intuition": "Computes net driving force directly from tight-side tension and groove wedge factor x.",
    "trap": "Make sure β is in degrees/radians matching your calculator mode, while θ inside e^(fθ/sinβ) is ALWAYS in radians."
  },
  "md-blt-v-hp": {
    "intuition": "Standard empirical rating accounting for tension capacity (a), bending over small sheave (c), and centrifugal drop (e).",
    "trap": "Enter Vm in FT/MIN (fpm) and D1 in INCHES; use the correct A/B/C/D/E row constants."
  },
  "md-blt-v-dhp": {
    "intuition": "Scales nominal transmitted power by operating shock/duty service factor SF before selecting belt section and count.",
    "trap": "Always apply SF before dividing by adjusted rated HP per belt."
  },
  "md-blt-v-adj": {
    "intuition": "Derates for wrap angles under 180° (Kθ) and adjusts for bending fatigue frequency via belt length (KL).",
    "trap": "Both Kθ and KL multiply the base Rated HP per belt."
  },
  "md-blt-v-num": {
    "intuition": "Determines how many matched V-belts must run side-by-side in the grooved sheave.",
    "trap": "ALWAYS round UP to the next whole integer (e.g., 3.12 → 4 belts)."
  },
  "md-blt-v-lp": {
    "intuition": "Converts standard belt code to pitch length (e.g., B75 has Ln = 75 in. → Lp = 75 + 1.8 = 76.8 in.).",
    "trap": "Use pitch length Lp (not inside length Ln) when computing exact center distance C."
  },
  "md-chn-pitch-est": {
    "intuition": "Higher sprocket RPM demands smaller pitch p (more compact rollers) to limit polygonal chordal action and noise.",
    "trap": "Always select a standard ANSI pitch p (multiples of 1/8 in.) LESS than or equal to this estimate."
  },
  "md-chn-vr": {
    "intuition": "Positive non-slip drive maintaining exact average speed ratio.",
    "trap": "Keep odd teeth on small sprocket (e.g. 17, 19, 21) with even chain pitches for uniform wear."
  },
  "md-chn-vel": {
    "intuition": "Divide by 12 to obtain fpm when p or D is in inches and N is in rpm.",
    "trap": "p·T·N is the exact average chain travel rate (slightly different from πDN at very low tooth counts due to polygonal geometry)."
  },
  "md-chn-dia": {
    "intuition": "Exact circumcircle diameter of a regular T-sided polygon with chord length p.",
    "trap": "Never use D = pT/π on small sprockets — chain links form straight chords, not circular arcs!"
  },
  "md-chn-ansi": {
    "intuition": "Last digit Y denotes series: 0 standard roller, 1 lightweight (RC41), 5 rollerless bushing (RC25, RC35).",
    "trap": "For 3-digit numbers like RC120, X = 12 → p = 12/8 = 1.50 in."
  },
  "md-chn-fu": {
    "intuition": "ANSI B29.1 empirical breaking load for standard-series carbon-steel roller chains.",
    "trap": "Strictly English units: p in INCHES → Fu in POUNDS."
  },
  "md-chn-c-est": {
    "intuition": "Preferred operating center distance sits between 30p and 50p (approved maximum 80p).",
    "trap": "Always check that C > (D1 + D2)/2 so sprocket teeth clear each other."
  },
  "md-chn-len": {
    "intuition": "Analogous to open-belt length converted to pitches (exact denominator 4π² ≈ 39.48 ≈ 40).",
    "trap": "Round Lp UP to an EVEN whole integer to avoid weak offset (half) links! Convert to inches via L = Lp · p."
  },
  "md-chn-c-exact": {
    "intuition": "Recomputes exact shaft spacing after rounding Lp to an even whole number of pitches.",
    "trap": "Compute A = 2Lp − T1 − T2 first; notice 0.81 ≈ 8/π²."
  },
  "md-chn-tmin": {
    "intuition": "Also check speed minimums: 12 very low, 17 slow, 21 moderate, 23 speed-increasing, 25 high speeds.",
    "trap": "Use the LARGER of the bore-based minimum and speed-based minimum."
  },
  "md-chn-theta": {
    "intuition": "Governs polygonal speed fluctuation (chordal action): smaller θ (more teeth) produces smoother chain flow.",
    "trap": "Half-angle θ/2 = 180°/T appears in sprocket pitch diameter D = p / sin(180°/T)."
  },
  "md-chn-hp-link": {
    "intuition": "Governs at low-to-moderate speeds where link-plate tension fatigue limits chain life.",
    "trap": "Compute BOTH link-plate fatigue and roller-bushing impact ratings and pick whichever is SMALLER."
  },
  "md-chn-hp-roll": {
    "intuition": "Governs at higher speeds where roller impact against sprocket teeth limits life (decreases as N1 increases!).",
    "trap": "Compare with link-plate fatigue HP and use the LOWER value."
  },
  "md-chn-strands": {
    "intuition": "For multi-strand chains, capacity scales by strand factor SFt (1/2/3/4/5/6 strands → 1.0/1.7/2.5/3.3/3.9/4.6), not linearly by ns.",
    "trap": "Always check SFt table so Design HP ≤ SFt × (HP/strand)."
  },
  "md-chn-hprating": {
    "intuition": "Converts a multi-strand design requirement into the equivalent single-strand catalog rating to look up.",
    "trap": "Dividing by SFt (> 1 for multi-strand) lowers the required rating per strand."
  },
  "md-chn-silent-hp": {
    "intuition": "Inverted-tooth (silent) chains run quieter and faster than roller chains by engaging teeth smoothly without sliding.",
    "trap": "V MUST be in ft/min (fpm) and p in inches."
  },
  "md-chn-silent-w": {
    "intuition": "Sizes the face width of an inverted-tooth silent chain (typical width b = 2p to 16p).",
    "trap": "Ensure numerator uses factored Design HP, not raw input HP."
  },
  "md-chn-crane": {
    "intuition": "Empirical metric formula for open-link wrought-iron/steel crane hoist chains.",
    "trap": "Watch mixed metric units: enter link diameter d in CENTIMETERS → P comes out in KILOGRAMS!"
  },
  "md-pv-class": {
    "intuition": "Vallance thin-wall limit (some texts use t/Di ≤ 0.05 or t/ri ≤ 0.1); above 0.1 treat as THICK-walled using Lamé/Birnie.",
    "trap": "Note Collins’ extended thin-wall bound t/Di ≤ 0.7 appears only in specialized contexts — standard board threshold is 0.1 (or 0.05)."
  },
  "md-pv-thin-hoop": {
    "intuition": "Governs cylindrical shell thickness because hoop stress is TWICE as large as longitudinal stress.",
    "trap": "The longitudinal seam resists hoop stress — use LONGITUDINAL joint efficiency e here!"
  },
  "md-pv-thin-long": {
    "intuition": "Half the hoop stress (denominator 4t instead of 2t); resists end-cap pressure blowing the cylinder apart axially.",
    "trap": "Only governs if the circumferential seam has less than half the efficiency of the longitudinal seam."
  },
  "md-pv-sph-stress": {
    "intuition": "Optimal pressure shape: stresses are equal in every direction and half the hoop stress of a cylinder of the same diameter.",
    "trap": "Denominator is 4t (same as cylinder longitudinal stress), NOT 2t."
  },
  "md-pv-sph-dd": {
    "intuition": "From equal biaxial strain ε = (σ/E)(1 − ν) multiplied by diameter Di.",
    "trap": "Include the (1 − ν) Poisson reduction because tension in both perpendicular directions partially restrains expansion."
  },
  "md-pv-sph-dv": {
    "intuition": "Follows from volumetric strain δV/V = 3ε = 3[P Di / (4 t E)](1 − ν) times V = π Di³ / 6.",
    "trap": "Inside diameter Di is raised to the 4th power!"
  },
  "md-pv-lame-brittle": {
    "intuition": "Based on maximum normal stress theory (Rankine) for brittle materials like cast iron (requires P < σt).",
    "trap": "Use ONLY for brittle materials — ductile steels use the Clavarino/Tresca or Birnie forms."
  },
  "md-pv-lame-ductile": {
    "intuition": "Derived from maximum shear stress (Tresca) theory at the inner bore where σt is tensile and σr = −P is compressive.",
    "trap": "Requires P < σt / 2 (denominator σt − 2P must stay positive)."
  },
  "md-pv-lame-axial": {
    "intuition": "Uniform across the wall thickness for closed-end cylinders (zero for open-end cylinders where ends are unrestrained).",
    "trap": "Notice numerator is Pi ri² − Po ro² while denominator is ro² − ri²."
  },
  "md-pv-lame-sti": {
    "intuition": "Maximum hoop tension occurs at the INNER bore under internal pressure; external shrink-fit pressure Po reduces σti!",
    "trap": "When Po = 0 (internal pressure only), simplifies cleanly to σti = Pi(ro² + ri²)/(ro² − ri²)."
  },
  "md-pv-lame-sto": {
    "intuition": "Hoop stress drops from its peak at the inner bore down to σto at the outer surface (with Po = 0, σto = 2 Pi ri² / (ro² − ri²)).",
    "trap": "Check that outer stress is always smaller in magnitude than inner stress under internal pressure alone."
  },
  "md-pv-birnie": {
    "intuition": "Maximum-strain theory for open-end ductile cylinders such as gun barrels or open hydraulic rams (axial stress = 0).",
    "trap": "Notice Birnie has (1 − ν) in both numerator and denominator (Clavarino for closed ends has 1 − 2ν in numerator and 1 + ν in denominator)."
  },
  "md-pv-barlow": {
    "intuition": "Simple conservative pipe formula using OUTSIDE diameter Do instead of inside diameter Di.",
    "trap": "Always uses OUTSIDE diameter Do — never Di (unlike thin-wall hoop stress)!"
  }
}
  });
})();
