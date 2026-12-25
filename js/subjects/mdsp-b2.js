// Machine Design & Allied Subjects — Batch 2 (Pages 5-8: Theory of Machines, Failure, Shafting, Keys & Splines)
(() => {
  if (!window.FormulaRegistry) return;

  window.FormulaRegistry.registerPack({
    subject: 'machine-design',
    topics: [
  {
    "id": "md-theory-machines",
    "name": "Theory of Machines",
    "group": "Kinematics & Design Core"
  },
  {
    "id": "md-failure",
    "name": "Theories of Failure & Fatigue",
    "group": "Kinematics & Design Core"
  },
  {
    "id": "md-shafting",
    "name": "Shafting",
    "group": "Kinematics & Design Core"
  },
  {
    "id": "md-keys-splines",
    "name": "Keys & Splines",
    "group": "Kinematics & Design Core"
  }
],
    topicVisuals: {
  "md-theory-machines": {
    "tint": "tint-sky",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"25\" r=\"4\"/><line x1=\"14.5\" y1=\"22.5\" x2=\"29\" y2=\"14\"/><rect x=\"27\" y=\"10\" width=\"8\" height=\"8\" rx=\"1.5\"/><line x1=\"7\" y1=\"31\" x2=\"34\" y2=\"31\" stroke-dasharray=\"3 3\"/></svg>"
  },
  "md-failure": {
    "tint": "tint-rose",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><line x1=\"6\" y1=\"20\" x2=\"34\" y2=\"20\"/><line x1=\"20\" y1=\"6\" x2=\"20\" y2=\"34\"/><ellipse cx=\"20\" cy=\"20\" rx=\"11\" ry=\"6.5\" transform=\"rotate(-45 20 20)\"/></svg>"
  },
  "md-shafting": {
    "tint": "tint-indigo",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"><rect x=\"7\" y=\"15\" width=\"22\" height=\"10\" rx=\"1.5\"/><ellipse cx=\"29\" cy=\"20\" rx=\"3\" ry=\"5\"/><path d=\"M 34,13 A 5,8 0 0 1 34,27\"/></svg>"
  },
  "md-keys-splines": {
    "tint": "tint-emerald",
    "svg": "<svg viewBox=\"0 0 40 40\" class=\"w-full h-full\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><circle cx=\"20\" cy=\"21\" r=\"11\"/><rect x=\"16.5\" y=\"7\" width=\"7\" height=\"7\" rx=\"1\"/></svg>"
  }
},
    formulas: [
  {
    "id": "md-tm-chain-pairs",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Kinematic Chain (Links vs. Pairs)",
    "latex": "L = 2p - 4",
    "fallbackHtml": "<span class=\"math-var\">Kinematic Chain (Links vs. Pairs)</span>",
    "legend": [
      [
        "L",
        "number of links"
      ],
      [
        "p",
        "number of lower pairs"
      ]
    ]
  },
  {
    "id": "md-tm-chain-joints",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Kinematic Chain (Joints vs. Links)",
    "latex": "2J = 3L - 4",
    "fallbackHtml": "<span class=\"math-var\">Kinematic Chain (Joints vs. Links)</span>",
    "legend": [
      [
        "J",
        "number of binary joints"
      ],
      [
        "L",
        "number of links"
      ]
    ]
  },
  {
    "id": "md-tm-klein",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Klein's Equation (Constrained Motion)",
    "latex": "J + \\frac{H}{2} = \\frac{3}{2}L - 2",
    "fallbackHtml": "<span class=\"math-var\">Klein's Equation (Constrained Motion)</span>",
    "legend": [
      [
        "J",
        "number of binary joints"
      ],
      [
        "H",
        "number of higher pairs"
      ],
      [
        "L",
        "number of links"
      ]
    ]
  },
  {
    "id": "md-tm-dof-3d",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "3D Mechanism Mobility (Space DOF)",
    "latex": "\\text{DOF} = 6(L - 1) - 5P_1 - 4P_2 - 3P_3 - 2P_4 - P_5",
    "fallbackHtml": "<span class=\"math-var\">3D Mechanism Mobility (Space DOF)</span>",
    "legend": [
      [
        "DOF",
        "degrees of freedom"
      ],
      [
        "L",
        "total links (including frame)"
      ],
      [
        "P<sub>1</sub>…P<sub>5</sub>",
        "pairs with 1 to 5 degrees of freedom"
      ]
    ]
  },
  {
    "id": "md-tm-dof-gruebler",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Planar Mobility (Gruebler's Criterion)",
    "latex": "\\text{DOF} = 3(L - 1) - 2P_1 - P_2",
    "fallbackHtml": "<span class=\"math-var\">Planar Mobility (Gruebler's Criterion)</span>",
    "legend": [
      [
        "DOF",
        "planar degrees of freedom"
      ],
      [
        "L",
        "number of links (incl. frame)"
      ],
      [
        "P<sub>1</sub>",
        "1-DOF lower pairs (revolute/prismatic)"
      ],
      [
        "P<sub>2</sub>",
        "2-DOF higher pairs (cam/gear)"
      ]
    ]
  },
  {
    "id": "md-tm-dof-kutzbach",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Kutzbach Equation (Planar Mechanism)",
    "latex": "\\text{DOF} = 3(L - 1) - 2J - H_j",
    "fallbackHtml": "<span class=\"math-var\">Kutzbach Equation (Planar Mechanism)</span>",
    "legend": [
      [
        "DOF",
        "degrees of freedom"
      ],
      [
        "L",
        "number of links"
      ],
      [
        "J",
        "number of binary lower joints"
      ],
      [
        "H<sub>j</sub>",
        "number of higher joints"
      ]
    ]
  },
  {
    "id": "md-tm-gruebler-eq",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Gruebler's Equation (1-DOF Linkage)",
    "latex": "3L - 2J - 4 = 0",
    "fallbackHtml": "<span class=\"math-var\">Gruebler's Equation (1-DOF Linkage)</span>",
    "legend": [
      [
        "L",
        "number of links"
      ],
      [
        "J",
        "number of binary joints"
      ]
    ]
  },
  {
    "id": "md-tm-grashof",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Grashof's Law (Four-Bar Linkage)",
    "latex": "S + L \\le P + Q",
    "fallbackHtml": "<span class=\"math-var\">Grashof's Law (Four-Bar Linkage)</span>",
    "legend": [
      [
        "S",
        "shortest link length"
      ],
      [
        "L",
        "longest link length"
      ],
      [
        "P, Q",
        "lengths of the other two links"
      ]
    ]
  },
  {
    "id": "md-tm-4bar-power",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Four-Bar Ideal Power Balance",
    "latex": "T_2 \\omega_2 = T_4 \\omega_4",
    "fallbackHtml": "<span class=\"math-var\">Four-Bar Ideal Power Balance</span>",
    "legend": [
      [
        "T<sub>2</sub>, T<sub>4</sub>",
        "torques on input/output links"
      ],
      [
        "ω<sub>2</sub>, ω<sub>4</sub>",
        "angular velocities of links 2 and 4"
      ]
    ]
  },
  {
    "id": "md-tm-4bar-ma",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Four-Bar Mechanical Advantage",
    "latex": "M.A. = \\frac{T_4}{T_2} = \\frac{\\omega_2}{\\omega_4}",
    "fallbackHtml": "<span class=\"math-var\">Four-Bar Mechanical Advantage</span>",
    "legend": [
      [
        "M.A.",
        "instantaneous mechanical advantage"
      ],
      [
        "T<sub>4</sub>, T<sub>2</sub>",
        "output and input link torques"
      ],
      [
        "ω<sub>2</sub>, ω<sub>4</sub>",
        "input and output angular speeds"
      ]
    ]
  },
  {
    "id": "md-tm-sc-ratio",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Slider-Crank Length Ratio",
    "latex": "n = \\frac{L}{r}",
    "fallbackHtml": "<span class=\"math-var\">Slider-Crank Length Ratio</span>",
    "legend": [
      [
        "n",
        "connecting-rod to crank ratio (L/r)"
      ],
      [
        "L",
        "connecting rod length"
      ],
      [
        "r",
        "crank radius"
      ]
    ]
  },
  {
    "id": "md-tm-sc-angle",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Slider-Crank Angle Relation",
    "latex": "\\sin\\phi = \\frac{\\sin\\theta}{n}",
    "fallbackHtml": "<span class=\"math-var\">Slider-Crank Angle Relation</span>",
    "legend": [
      [
        "φ",
        "connecting-rod obliquity angle"
      ],
      [
        "θ",
        "crank angle from TDC"
      ],
      [
        "n",
        "length ratio L / r"
      ]
    ]
  },
  {
    "id": "md-tm-sc-pos-exact",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Slider Position (Exact)",
    "latex": "x_p = (L + r) - L\\cos\\phi - r\\cos\\theta",
    "fallbackHtml": "<span class=\"math-var\">Slider Position (Exact)</span>",
    "legend": [
      [
        "x<sub>p</sub>",
        "piston/slider displacement from TDC"
      ],
      [
        "L",
        "connecting rod length"
      ],
      [
        "r",
        "crank radius"
      ],
      [
        "φ",
        "rod angle"
      ],
      [
        "θ",
        "crank angle"
      ]
    ]
  },
  {
    "id": "md-tm-sc-pos-approx",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Slider Position (Approximate)",
    "latex": "x_p = r\\left[(1 - \\cos\\theta) + \\frac{\\sin^2\\theta}{2n}\\right]",
    "fallbackHtml": "<span class=\"math-var\">Slider Position (Approximate)</span>",
    "legend": [
      [
        "x<sub>p</sub>",
        "approximate slider displacement"
      ],
      [
        "r",
        "crank radius"
      ],
      [
        "θ",
        "crank angle"
      ],
      [
        "n",
        "length ratio L / r"
      ]
    ]
  },
  {
    "id": "md-tm-sc-vel",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Slider Velocity",
    "latex": "v_p = r\\omega\\left(\\sin\\theta + \\frac{\\sin 2\\theta}{2n}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Slider Velocity</span>",
    "legend": [
      [
        "v<sub>p</sub>",
        "slider linear velocity"
      ],
      [
        "r",
        "crank radius"
      ],
      [
        "ω",
        "crank angular speed (rad/s)"
      ],
      [
        "θ",
        "crank angle"
      ],
      [
        "n",
        "length ratio L / r"
      ]
    ]
  },
  {
    "id": "md-tm-sc-acc",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Slider Acceleration",
    "latex": "a_p = r\\omega^2\\left(\\cos\\theta + \\frac{\\cos 2\\theta}{n}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Slider Acceleration</span>",
    "legend": [
      [
        "a<sub>p</sub>",
        "slider linear acceleration"
      ],
      [
        "r",
        "crank radius"
      ],
      [
        "ω",
        "crank angular speed (rad/s)"
      ],
      [
        "θ",
        "crank angle"
      ],
      [
        "n",
        "length ratio L / r"
      ]
    ]
  },
  {
    "id": "md-tm-sc-inertia",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Slider Reciprocating Inertia Force",
    "latex": "F = m r \\omega^2\\left(\\cos\\theta + \\frac{\\cos 2\\theta}{n}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Slider Reciprocating Inertia Force</span>",
    "legend": [
      [
        "F",
        "reciprocating inertia force"
      ],
      [
        "m",
        "reciprocating mass"
      ],
      [
        "r",
        "crank radius"
      ],
      [
        "ω",
        "crank angular speed (rad/s)"
      ],
      [
        "θ",
        "crank angle"
      ],
      [
        "n",
        "length ratio L / r"
      ]
    ]
  },
  {
    "id": "md-tm-cr-omega",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Connecting Rod Angular Velocity",
    "latex": "\\omega_{cr} = \\frac{\\omega}{n}\\frac{\\cos\\theta}{\\cos\\phi}",
    "fallbackHtml": "<span class=\"math-var\">Connecting Rod Angular Velocity</span>",
    "legend": [
      [
        "ω<sub>cr</sub>",
        "connecting rod angular velocity"
      ],
      [
        "ω",
        "crank angular velocity"
      ],
      [
        "n",
        "length ratio L / r"
      ],
      [
        "θ, φ",
        "crank and connecting-rod angles"
      ]
    ]
  },
  {
    "id": "md-tm-cr-alpha",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Connecting Rod Angular Acceleration",
    "latex": "\\alpha_{cr} = \\omega^2\\frac{\\sin\\theta}{n}",
    "fallbackHtml": "<span class=\"math-var\">Connecting Rod Angular Acceleration</span>",
    "legend": [
      [
        "α<sub>cr</sub>",
        "connecting rod angular acceleration (magnitude)"
      ],
      [
        "ω",
        "crank angular velocity (rad/s)"
      ],
      [
        "θ",
        "crank angle"
      ],
      [
        "n",
        "length ratio L / r"
      ]
    ]
  },
  {
    "id": "md-tm-cam-phi-off",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Cam Pressure Angle (Offset Follower)",
    "latex": "\\tan\\phi = \\frac{(v/\\omega) - x}{r_b + R}",
    "fallbackHtml": "<span class=\"math-var\">Cam Pressure Angle (Offset Follower)</span>",
    "legend": [
      [
        "φ",
        "cam pressure angle"
      ],
      [
        "v",
        "follower velocity"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "x",
        "follower offset"
      ],
      [
        "r<sub>b</sub>",
        "base circle radius"
      ],
      [
        "R",
        "current follower rise"
      ]
    ]
  },
  {
    "id": "md-tm-cam-phi-rad",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Cam Pressure Angle (Radial Follower)",
    "latex": "\\tan\\phi = \\frac{v}{\\omega(r_b + R)}",
    "fallbackHtml": "<span class=\"math-var\">Cam Pressure Angle (Radial Follower)</span>",
    "legend": [
      [
        "φ",
        "cam pressure angle"
      ],
      [
        "v",
        "follower velocity"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "r<sub>b</sub>",
        "base circle radius (x = 0)"
      ],
      [
        "R",
        "current follower rise"
      ]
    ]
  },
  {
    "id": "md-tm-cam-geom",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Offset Cam Follower Radius Geometry",
    "latex": "r_b^2 = y_b^2 + x^2",
    "fallbackHtml": "<span class=\"math-var\">Offset Cam Follower Radius Geometry</span>",
    "legend": [
      [
        "r<sub>b</sub>",
        "base circle radius"
      ],
      [
        "y<sub>b</sub>",
        "initial vertical contact distance"
      ],
      [
        "x",
        "horizontal follower offset"
      ]
    ]
  },
  {
    "id": "md-tm-cam-par1-r",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cam Rise (First Half)",
    "latex": "R = 2L\\left(\\frac{\\theta}{\\theta_o}\\right)^2",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cam Rise (First Half)</span>",
    "legend": [
      [
        "R",
        "follower rise at cam angle θ"
      ],
      [
        "L",
        "full follower lift"
      ],
      [
        "θ",
        "cam angle (rad)"
      ],
      [
        "θ<sub>o</sub>",
        "cam angle for full rise (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-par1-v",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cam Velocity (First Half)",
    "latex": "\\dot{R} = \\frac{4 L \\omega \\theta}{\\theta_o^2}",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cam Velocity (First Half)</span>",
    "legend": [
      [
        "Ṙ",
        "follower velocity"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "θ",
        "cam angle (rad)"
      ],
      [
        "θ<sub>o</sub>",
        "full-rise cam angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-par1-a",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cam Acceleration (First Half)",
    "latex": "\\ddot{R} = \\frac{4 L \\omega^2}{\\theta_o^2}",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cam Acceleration (First Half)</span>",
    "legend": [
      [
        "R̈",
        "follower acceleration"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "θ<sub>o</sub>",
        "full-rise cam angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-par2-r",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cam Rise (Second Half)",
    "latex": "R = L\\left[1 - 2\\left(1 - \\frac{\\theta}{\\theta_o}\\right)^2\\right]",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cam Rise (Second Half)</span>",
    "legend": [
      [
        "R",
        "follower rise"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "θ",
        "cam angle (rad)"
      ],
      [
        "θ<sub>o</sub>",
        "full-rise cam angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-par2-v",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cam Velocity (Second Half)",
    "latex": "\\dot{R} = \\frac{4 L \\omega}{\\theta_o}\\left(1 - \\frac{\\theta}{\\theta_o}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cam Velocity (Second Half)</span>",
    "legend": [
      [
        "Ṙ",
        "follower velocity"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "θ",
        "cam angle (rad)"
      ],
      [
        "θ<sub>o</sub>",
        "full-rise cam angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-par2-a",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Parabolic Cam Acceleration (Second Half)",
    "latex": "\\ddot{R} = -\\frac{4 L \\omega^2}{\\theta_o^2}",
    "fallbackHtml": "<span class=\"math-var\">Parabolic Cam Acceleration (Second Half)</span>",
    "legend": [
      [
        "R̈",
        "follower deceleration"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "θ<sub>o</sub>",
        "full-rise cam angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-harm-r",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Harmonic Cam Displacement",
    "latex": "R = \\frac{L}{2}\\left(1 - \\cos\\frac{\\pi\\theta}{\\theta_o}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Harmonic Cam Displacement</span>",
    "legend": [
      [
        "R",
        "follower rise"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "θ",
        "cam angle (rad)"
      ],
      [
        "θ<sub>o</sub>",
        "full-rise cam angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-harm-v",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Harmonic Cam Velocity",
    "latex": "\\dot{R} = \\frac{\\pi L \\omega}{2\\theta_o}\\sin\\frac{\\pi\\theta}{\\theta_o}",
    "fallbackHtml": "<span class=\"math-var\">Harmonic Cam Velocity</span>",
    "legend": [
      [
        "Ṙ",
        "follower velocity"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "θ, θ<sub>o</sub>",
        "cam angle and full-rise angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-harm-a",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Harmonic Cam Acceleration",
    "latex": "\\ddot{R} = \\frac{\\pi^2 L \\omega^2}{2\\theta_o^2}\\cos\\frac{\\pi\\theta}{\\theta_o}",
    "fallbackHtml": "<span class=\"math-var\">Harmonic Cam Acceleration</span>",
    "legend": [
      [
        "R̈",
        "follower acceleration"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "θ, θ<sub>o</sub>",
        "cam angle and full-rise angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-cyc-r",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cycloidal Cam Displacement",
    "latex": "R = \\frac{L}{\\pi}\\left[\\frac{\\pi\\theta}{\\theta_o} - \\frac{1}{2}\\sin\\frac{2\\pi\\theta}{\\theta_o}\\right]",
    "fallbackHtml": "<span class=\"math-var\">Cycloidal Cam Displacement</span>",
    "legend": [
      [
        "R",
        "follower rise"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "θ, θ<sub>o</sub>",
        "cam angle and full-rise angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-cyc-v",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cycloidal Cam Velocity",
    "latex": "\\dot{R} = \\frac{L\\omega}{\\theta_o}\\left(1 - \\cos\\frac{2\\pi\\theta}{\\theta_o}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Cycloidal Cam Velocity</span>",
    "legend": [
      [
        "Ṙ",
        "follower velocity"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "θ, θ<sub>o</sub>",
        "cam angle and full-rise angle (rad)"
      ]
    ]
  },
  {
    "id": "md-tm-cam-cyc-a",
    "subject": "machine-design",
    "topics": [
      "md-theory-machines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Cycloidal Cam Acceleration",
    "latex": "\\ddot{R} = \\frac{2\\pi L \\omega^2}{\\theta_o^2}\\sin\\frac{2\\pi\\theta}{\\theta_o}",
    "fallbackHtml": "<span class=\"math-var\">Cycloidal Cam Acceleration</span>",
    "legend": [
      [
        "R̈",
        "follower acceleration"
      ],
      [
        "L",
        "full lift"
      ],
      [
        "ω",
        "cam angular speed (rad/s)"
      ],
      [
        "θ, θ<sub>o</sub>",
        "cam angle and full-rise angle (rad)"
      ]
    ]
  },
  {
    "id": "md-fail-tresca-yield",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Max Shear Stress Yield Criterion (Tresca)",
    "latex": "\\tau_{\\max} = \\frac{S_y}{2} = 0.5\\,S_y",
    "fallbackHtml": "<span class=\"math-var\">Max Shear Stress Yield Criterion (Tresca)</span>",
    "legend": [
      [
        "τ<sub>max</sub>",
        "critical shear stress at yielding"
      ],
      [
        "S<sub>y</sub>",
        "uniaxial tensile yield strength"
      ]
    ]
  },
  {
    "id": "md-fail-de-shear-yield",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Distortion Energy Shear Yield Strength",
    "latex": "S_{ys} = 0.577\\,S_{yt}",
    "fallbackHtml": "<span class=\"math-var\">Distortion Energy Shear Yield Strength</span>",
    "legend": [
      [
        "S<sub>ys</sub>",
        "shear yield strength"
      ],
      [
        "S<sub>yt</sub>",
        "tensile yield strength"
      ]
    ]
  },
  {
    "id": "md-fail-rankine",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Maximum Normal Stress Theory (Brittle)",
    "latex": "\\sigma_1,\\, \\sigma_2 = \\frac{S_{ut}}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Maximum Normal Stress Theory (Brittle)</span>",
    "legend": [
      [
        "σ<sub>1</sub>, σ<sub>2</sub>",
        "principal stresses"
      ],
      [
        "S<sub>ut</sub>",
        "ultimate tensile strength (use Suc in compression)"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-cm-opp",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Coulomb-Mohr Theory (Opposite-Sign Stresses)",
    "latex": "\\frac{\\sigma_1}{S_{ut}} - \\frac{\\sigma_2}{S_{uc}} = \\frac{1}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Coulomb-Mohr Theory (Opposite-Sign Stresses)</span>",
    "legend": [
      [
        "σ<sub>1</sub>",
        "tensile principal stress (σ1 ≥ 0)"
      ],
      [
        "σ<sub>2</sub>",
        "compressive principal stress (σ2 ≤ 0)"
      ],
      [
        "S<sub>ut</sub>, S<sub>uc</sub>",
        "ultimate tensile and compressive strengths (positive magnitudes)"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-cm-tens",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Coulomb-Mohr Theory (Both Tensile)",
    "latex": "\\sigma_1 = \\frac{S_{ut}}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Coulomb-Mohr Theory (Both Tensile)</span>",
    "legend": [
      [
        "σ<sub>1</sub>",
        "larger principal stress (σ1 ≥ σ2 ≥ 0)"
      ],
      [
        "S<sub>ut</sub>",
        "ultimate tensile strength"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-cm-comp",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Coulomb-Mohr Theory (Both Compressive)",
    "latex": "|\\sigma_2| = \\frac{S_{uc}}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Coulomb-Mohr Theory (Both Compressive)</span>",
    "legend": [
      [
        "σ<sub>2</sub>",
        "most compressive principal stress (0 ≥ σ1 ≥ σ2)"
      ],
      [
        "S<sub>uc</sub>",
        "ultimate compressive strength"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-principal",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "2D Principal Stresses (Failure Analysis)",
    "latex": "\\sigma_{1,2} = \\frac{\\sigma_x + \\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}",
    "fallbackHtml": "<span class=\"math-var\">2D Principal Stresses (Failure Analysis)</span>",
    "legend": [
      [
        "σ<sub>1</sub>, σ<sub>2</sub>",
        "in-plane principal stresses"
      ],
      [
        "σ<sub>x</sub>, σ<sub>y</sub>",
        "normal stress components"
      ],
      [
        "τ<sub>xy</sub>",
        "shear stress component"
      ]
    ]
  },
  {
    "id": "md-fail-shear12",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "2D Maximum & Minimum Shear Stresses",
    "latex": "\\tau_{1,2} = \\pm\\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}",
    "fallbackHtml": "<span class=\"math-var\">2D Maximum & Minimum Shear Stresses</span>",
    "legend": [
      [
        "τ<sub>1</sub>, τ<sub>2</sub>",
        "max and min in-plane shear stress"
      ],
      [
        "σ<sub>x</sub>, σ<sub>y</sub>",
        "normal stresses"
      ],
      [
        "τ<sub>xy</sub>",
        "applied shear stress"
      ]
    ]
  },
  {
    "id": "md-fail-vm-design",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Von Mises Design Equation (Ductile)",
    "latex": "\\sigma_e = \\frac{S_{yt}}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Von Mises Design Equation (Ductile)</span>",
    "legend": [
      [
        "σ<sub>e</sub>",
        "von Mises effective (equivalent) stress"
      ],
      [
        "S<sub>yt</sub>",
        "tensile yield strength"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-tresca-design",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Tresca Design Equation (Opposite Signs)",
    "latex": "\\sigma_1 - \\sigma_2 = \\frac{S_{yt}}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Tresca Design Equation (Opposite Signs)</span>",
    "legend": [
      [
        "σ<sub>1</sub>, σ<sub>2</sub>",
        "principal stresses of opposite sign"
      ],
      [
        "S<sub>yt</sub>",
        "tensile yield strength"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-vm-comp",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Von Mises Stress (Component Form)",
    "latex": "\\sigma_e = \\sqrt{\\sigma_x^2 + \\sigma_y^2 - \\sigma_x\\sigma_y + 3\\tau_{xy}^2}",
    "fallbackHtml": "<span class=\"math-var\">Von Mises Stress (Component Form)</span>",
    "legend": [
      [
        "σ<sub>e</sub>",
        "von Mises effective stress"
      ],
      [
        "σ<sub>x</sub>, σ<sub>y</sub>",
        "normal stress components"
      ],
      [
        "τ<sub>xy</sub>",
        "shear stress component"
      ]
    ]
  },
  {
    "id": "md-fail-vm-princ",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Von Mises Stress (Principal Form)",
    "latex": "\\sigma_e = \\sqrt{\\sigma_1^2 + \\sigma_2^2 - \\sigma_1\\sigma_2}",
    "fallbackHtml": "<span class=\"math-var\">Von Mises Stress (Principal Form)</span>",
    "legend": [
      [
        "σ<sub>e</sub>",
        "von Mises effective stress"
      ],
      [
        "σ<sub>1</sub>, σ<sub>2</sub>",
        "2D principal stresses"
      ]
    ]
  },
  {
    "id": "md-fail-design-stress",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Design (Allowable) Stress",
    "latex": "\\sigma_d = \\frac{S_y}{FS} \\quad\\text{or}\\quad \\sigma_d = \\frac{S_u}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Design (Allowable) Stress</span>",
    "legend": [
      [
        "σ<sub>d</sub>",
        "design (allowable) stress"
      ],
      [
        "S<sub>y</sub>",
        "yield strength (ductile basis)"
      ],
      [
        "S<sub>u</sub>",
        "ultimate strength (brittle basis)"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-fs",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Factor of Safety (Normal Stress)",
    "latex": "FS = \\frac{S_y}{\\sigma_d} \\quad\\text{or}\\quad FS = \\frac{S_u}{\\sigma_d}",
    "fallbackHtml": "<span class=\"math-var\">Factor of Safety (Normal Stress)</span>",
    "legend": [
      [
        "FS",
        "factor of safety"
      ],
      [
        "S<sub>y</sub>, S<sub>u</sub>",
        "yield or ultimate material strength"
      ],
      [
        "σ<sub>d</sub>",
        "actual / allowable working stress"
      ]
    ]
  },
  {
    "id": "md-fail-ms",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Margin of Safety",
    "latex": "MS = FS - 1",
    "fallbackHtml": "<span class=\"math-var\">Margin of Safety</span>",
    "legend": [
      [
        "MS",
        "margin of safety"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-fs-shear",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Factor of Safety (Shear / Tresca Basis)",
    "latex": "FS = \\frac{S_{ys}}{\\tau_{\\max}},\\quad S_{ys} = \\frac{S_{yt}}{2}",
    "fallbackHtml": "<span class=\"math-var\">Factor of Safety (Shear / Tresca Basis)</span>",
    "legend": [
      [
        "FS",
        "factor of safety in shear"
      ],
      [
        "S<sub>ys</sub>",
        "shear yield strength (Syt/2 under Tresca)"
      ],
      [
        "τ<sub>max</sub>",
        "maximum induced shear stress"
      ]
    ]
  },
  {
    "id": "md-fail-haigh-u",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Haigh Total Strain Energy Limit",
    "latex": "U = \\frac{S_y^2}{2E}",
    "fallbackHtml": "<span class=\"math-var\">Haigh Total Strain Energy Limit</span>",
    "legend": [
      [
        "U",
        "uniaxial yield strain energy per unit volume"
      ],
      [
        "S<sub>y</sub>",
        "tensile yield strength"
      ],
      [
        "E",
        "modulus of elasticity"
      ]
    ]
  },
  {
    "id": "md-fail-haigh-up",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Principal Total Strain Energy (Haigh)",
    "latex": "U_p = \\frac{1}{2}(\\sigma_1\\varepsilon_1 + \\sigma_2\\varepsilon_2 + \\sigma_3\\varepsilon_3)",
    "fallbackHtml": "<span class=\"math-var\">Principal Total Strain Energy (Haigh)</span>",
    "legend": [
      [
        "U<sub>p</sub>",
        "total strain energy density"
      ],
      [
        "σ<sub>1</sub>, σ<sub>2</sub>, σ<sub>3</sub>",
        "principal stresses"
      ],
      [
        "ε<sub>1</sub>, ε<sub>2</sub>, ε<sub>3</sub>",
        "principal strains"
      ]
    ]
  },
  {
    "id": "md-fail-hooke-3d",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "length",
    "title": "3D Principal Strain (Generalized Hooke)",
    "latex": "\\varepsilon_1 = \\frac{\\sigma_1}{E} - \\frac{\\nu}{E}(\\sigma_2 + \\sigma_3)",
    "fallbackHtml": "<span class=\"math-var\">3D Principal Strain (Generalized Hooke)</span>",
    "legend": [
      [
        "ε<sub>1</sub>",
        "principal strain along axis 1"
      ],
      [
        "σ<sub>1</sub>, σ<sub>2</sub>, σ<sub>3</sub>",
        "principal stresses"
      ],
      [
        "E",
        "modulus of elasticity"
      ],
      [
        "ν",
        "Poisson's ratio"
      ]
    ]
  },
  {
    "id": "md-fail-st-venant",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Saint-Venant Max Principal Strain Limit",
    "latex": "\\varepsilon = \\frac{S_{yt}}{E}",
    "fallbackHtml": "<span class=\"math-var\">Saint-Venant Max Principal Strain Limit</span>",
    "legend": [
      [
        "ε",
        "limiting uniaxial yield strain"
      ],
      [
        "S<sub>yt</sub>",
        "tensile yield strength"
      ],
      [
        "E",
        "modulus of elasticity"
      ]
    ]
  },
  {
    "id": "md-fail-fat-rev",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Fatigue Design (Completely Reversed)",
    "latex": "\\sigma_a = \\frac{S_e}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Fatigue Design (Completely Reversed)</span>",
    "legend": [
      [
        "σ<sub>a</sub>",
        "allowable alternating stress"
      ],
      [
        "S<sub>e</sub>",
        "endurance limit (or fatigue strength)"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-fail-fat-sm",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Fluctuating Mean Stress",
    "latex": "\\sigma_m = \\frac{\\sigma_{\\max} + \\sigma_{\\min}}{2}",
    "fallbackHtml": "<span class=\"math-var\">Fluctuating Mean Stress</span>",
    "legend": [
      [
        "σ<sub>m</sub>",
        "mean (steady) stress component"
      ],
      [
        "σ<sub>max</sub>, σ<sub>min</sub>",
        "maximum and minimum cyclic stresses"
      ]
    ]
  },
  {
    "id": "md-fail-fat-sa",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Fluctuating Alternating Stress",
    "latex": "\\sigma_a = \\frac{\\sigma_{\\max} - \\sigma_{\\min}}{2}",
    "fallbackHtml": "<span class=\"math-var\">Fluctuating Alternating Stress</span>",
    "legend": [
      [
        "σ<sub>a</sub>",
        "alternating (amplitude) stress"
      ],
      [
        "σ<sub>max</sub>, σ<sub>min</sub>",
        "maximum and minimum cyclic stresses"
      ]
    ]
  },
  {
    "id": "md-fail-fat-r",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Fatigue Stress Ratio (R)",
    "latex": "R = \\frac{\\sigma_{\\min}}{\\sigma_{\\max}}",
    "fallbackHtml": "<span class=\"math-var\">Fatigue Stress Ratio (R)</span>",
    "legend": [
      [
        "R",
        "stress ratio"
      ],
      [
        "σ<sub>min</sub>, σ<sub>max</sub>",
        "minimum and maximum cyclic stress"
      ]
    ]
  },
  {
    "id": "md-fail-fat-a",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Fatigue Amplitude Ratio (A)",
    "latex": "A = \\frac{\\sigma_a}{\\sigma_m}",
    "fallbackHtml": "<span class=\"math-var\">Fatigue Amplitude Ratio (A)</span>",
    "legend": [
      [
        "A",
        "amplitude ratio"
      ],
      [
        "σ<sub>a</sub>",
        "alternating stress"
      ],
      [
        "σ<sub>m</sub>",
        "mean stress"
      ]
    ]
  },
  {
    "id": "md-fail-gerber",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Gerber Parabolic Fatigue Criterion",
    "latex": "\\frac{1}{FS} = FS\\left(\\frac{\\sigma_m}{S_u}\\right)^2 + K_f\\frac{\\sigma_a}{S_e}",
    "fallbackHtml": "<span class=\"math-var\">Gerber Parabolic Fatigue Criterion</span>",
    "legend": [
      [
        "FS",
        "factor of safety"
      ],
      [
        "σ<sub>m</sub>, σ<sub>a</sub>",
        "mean and alternating stress"
      ],
      [
        "S<sub>u</sub>, S<sub>e</sub>",
        "ultimate and endurance strength"
      ],
      [
        "K<sub>f</sub>",
        "fatigue notch factor (= 1 if not given)"
      ]
    ]
  },
  {
    "id": "md-fail-goodman",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Modified Goodman Fatigue Criterion",
    "latex": "\\frac{1}{FS} = \\frac{\\sigma_m}{S_u} + K_f\\frac{\\sigma_a}{S_e}",
    "fallbackHtml": "<span class=\"math-var\">Modified Goodman Fatigue Criterion</span>",
    "legend": [
      [
        "FS",
        "factor of safety"
      ],
      [
        "σ<sub>m</sub>, σ<sub>a</sub>",
        "mean and alternating stress"
      ],
      [
        "S<sub>u</sub>, S<sub>e</sub>",
        "ultimate and endurance strength"
      ],
      [
        "K<sub>f</sub>",
        "fatigue notch factor (= 1 if not given)"
      ]
    ]
  },
  {
    "id": "md-fail-soderberg",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Soderberg Fatigue Criterion",
    "latex": "\\frac{1}{FS} = \\frac{\\sigma_m}{S_y} + K_f\\frac{\\sigma_a}{S_e}",
    "fallbackHtml": "<span class=\"math-var\">Soderberg Fatigue Criterion</span>",
    "legend": [
      [
        "FS",
        "factor of safety"
      ],
      [
        "σ<sub>m</sub>, σ<sub>a</sub>",
        "mean and alternating stress"
      ],
      [
        "S<sub>y</sub>, S<sub>e</sub>",
        "yield and endurance strength"
      ],
      [
        "K<sub>f</sub>",
        "fatigue notch factor (= 1 if not given)"
      ]
    ]
  },
  {
    "id": "md-fail-asme-ell",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "ASME Elliptic Fatigue Criterion",
    "latex": "\\frac{1}{FS^2} = \\left(\\frac{\\sigma_m}{S_y}\\right)^2 + \\left(\\frac{K_f \\sigma_a}{S_e}\\right)^2",
    "fallbackHtml": "<span class=\"math-var\">ASME Elliptic Fatigue Criterion</span>",
    "legend": [
      [
        "FS",
        "factor of safety"
      ],
      [
        "σ<sub>m</sub>, σ<sub>a</sub>",
        "mean and alternating stress"
      ],
      [
        "S<sub>y</sub>, S<sub>e</sub>",
        "yield and endurance strength"
      ],
      [
        "K<sub>f</sub>",
        "fatigue notch factor"
      ]
    ]
  },
  {
    "id": "md-fail-smax",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Maximum Fluctuating Stress",
    "latex": "\\sigma_{\\max} = \\sigma_m + \\sigma_a",
    "fallbackHtml": "<span class=\"math-var\">Maximum Fluctuating Stress</span>",
    "legend": [
      [
        "σ<sub>max</sub>",
        "maximum cyclic stress"
      ],
      [
        "σ<sub>m</sub>",
        "mean stress"
      ],
      [
        "σ<sub>a</sub>",
        "alternating stress"
      ]
    ]
  },
  {
    "id": "md-fail-smin",
    "subject": "machine-design",
    "topics": [
      "md-failure"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Minimum Fluctuating Stress",
    "latex": "\\sigma_{\\min} = \\sigma_m - \\sigma_a",
    "fallbackHtml": "<span class=\"math-var\">Minimum Fluctuating Stress</span>",
    "legend": [
      [
        "σ<sub>min</sub>",
        "minimum cyclic stress"
      ],
      [
        "σ<sub>m</sub>",
        "mean stress"
      ],
      [
        "σ<sub>a</sub>",
        "alternating stress"
      ]
    ]
  },
  {
    "id": "md-shf-tau-solid",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Solid Shaft Torsional Shear Stress",
    "latex": "\\tau = \\frac{Tc}{J} = \\frac{16T}{\\pi D^3}",
    "fallbackHtml": "<span class=\"math-var\">Solid Shaft Torsional Shear Stress</span>",
    "legend": [
      [
        "τ",
        "maximum torsional shear stress"
      ],
      [
        "T",
        "transmitted torque"
      ],
      [
        "D",
        "solid shaft diameter"
      ]
    ]
  },
  {
    "id": "md-shf-tau-hollow",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Hollow Shaft Torsional Shear Stress",
    "latex": "\\tau = \\frac{16 T D_o}{\\pi (D_o^4 - D_i^4)}",
    "fallbackHtml": "<span class=\"math-var\">Hollow Shaft Torsional Shear Stress</span>",
    "legend": [
      [
        "τ",
        "maximum outer-surface shear stress"
      ],
      [
        "T",
        "torque"
      ],
      [
        "D<sub>o</sub>, D<sub>i</sub>",
        "outside and inside diameters"
      ]
    ]
  },
  {
    "id": "md-shf-tau-min",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Hollow Shaft Inner-Surface Shear Stress",
    "latex": "\\tau_{\\min} = \\frac{16 T D_i}{\\pi (D_o^4 - D_i^4)}",
    "fallbackHtml": "<span class=\"math-var\">Hollow Shaft Inner-Surface Shear Stress</span>",
    "legend": [
      [
        "τ<sub>min</sub>",
        "shear stress at inside bore"
      ],
      [
        "T",
        "torque"
      ],
      [
        "D<sub>i</sub>, D<sub>o</sub>",
        "inside and outside diameters"
      ]
    ]
  },
  {
    "id": "md-shf-sig-solid",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Solid Shaft Bending Stress",
    "latex": "\\sigma_b = \\frac{32M}{\\pi D^3}",
    "fallbackHtml": "<span class=\"math-var\">Solid Shaft Bending Stress</span>",
    "legend": [
      [
        "σ<sub>b</sub>",
        "maximum flexural (bending) stress"
      ],
      [
        "M",
        "bending moment"
      ],
      [
        "D",
        "solid shaft diameter"
      ]
    ]
  },
  {
    "id": "md-shf-sig-hollow",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Hollow Shaft Bending Stress",
    "latex": "\\sigma_b = \\frac{32 M D_o}{\\pi (D_o^4 - D_i^4)}",
    "fallbackHtml": "<span class=\"math-var\">Hollow Shaft Bending Stress</span>",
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
        "D<sub>o</sub>, D<sub>i</sub>",
        "outside and inside diameters"
      ]
    ]
  },
  {
    "id": "md-shf-square",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Square Shaft Torsional Shear Stress",
    "latex": "\\tau = \\frac{4.81\\,T}{a^3}",
    "fallbackHtml": "<span class=\"math-var\">Square Shaft Torsional Shear Stress</span>",
    "legend": [
      [
        "τ",
        "maximum shear stress (at midpoint of flat sides)"
      ],
      [
        "T",
        "applied torque"
      ],
      [
        "a",
        "side length of square shaft"
      ]
    ]
  },
  {
    "id": "md-shf-te",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Equivalent Twisting Moment (Shaft)",
    "latex": "T_e = \\sqrt{T^2 + M^2}",
    "fallbackHtml": "<span class=\"math-var\">Equivalent Twisting Moment (Shaft)</span>",
    "legend": [
      [
        "T<sub>e</sub>",
        "equivalent torque"
      ],
      [
        "T",
        "applied torque"
      ],
      [
        "M",
        "applied bending moment"
      ]
    ]
  },
  {
    "id": "md-shf-me",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Equivalent Bending Moment (Shaft)",
    "latex": "M_e = \\frac{1}{2}\\left(M + \\sqrt{T^2 + M^2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Equivalent Bending Moment (Shaft)</span>",
    "legend": [
      [
        "M<sub>e</sub>",
        "equivalent bending moment"
      ],
      [
        "M",
        "applied bending moment"
      ],
      [
        "T",
        "applied torque"
      ]
    ]
  },
  {
    "id": "md-shf-comb-tau-s",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Solid Shaft Combined Max Shear Stress",
    "latex": "\\tau_{\\max} = \\frac{16 T_e}{\\pi D^3}",
    "fallbackHtml": "<span class=\"math-var\">Solid Shaft Combined Max Shear Stress</span>",
    "legend": [
      [
        "τ<sub>max</sub>",
        "maximum combined shear stress"
      ],
      [
        "T<sub>e</sub>",
        "equivalent torque √(T² + M²)"
      ],
      [
        "D",
        "solid shaft diameter"
      ]
    ]
  },
  {
    "id": "md-shf-comb-sig-s",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Solid Shaft Combined Max Normal Stress",
    "latex": "\\sigma_{\\max} = \\frac{32 M_e}{\\pi D^3}",
    "fallbackHtml": "<span class=\"math-var\">Solid Shaft Combined Max Normal Stress</span>",
    "legend": [
      [
        "σ<sub>max</sub>",
        "maximum principal normal stress"
      ],
      [
        "M<sub>e</sub>",
        "equivalent bending moment ½(M + √(T²+M²))"
      ],
      [
        "D",
        "solid shaft diameter"
      ]
    ]
  },
  {
    "id": "md-shf-comb-tau-h",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Hollow Shaft Combined Max Shear Stress",
    "latex": "\\tau_{\\max} = \\frac{16 T_e}{\\pi D_o^3 (1 - C^4)}",
    "fallbackHtml": "<span class=\"math-var\">Hollow Shaft Combined Max Shear Stress</span>",
    "legend": [
      [
        "τ<sub>max</sub>",
        "maximum combined shear stress"
      ],
      [
        "T<sub>e</sub>",
        "equivalent torque"
      ],
      [
        "D<sub>o</sub>",
        "outside diameter"
      ],
      [
        "C",
        "diameter ratio Di / Do"
      ]
    ]
  },
  {
    "id": "md-shf-comb-sig-h",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Hollow Shaft Combined Max Normal Stress",
    "latex": "\\sigma_{\\max} = \\frac{32 M_e}{\\pi D_o^3 (1 - C^4)}",
    "fallbackHtml": "<span class=\"math-var\">Hollow Shaft Combined Max Normal Stress</span>",
    "legend": [
      [
        "σ<sub>max</sub>",
        "maximum principal normal stress"
      ],
      [
        "M<sub>e</sub>",
        "equivalent bending moment ½(M + √(T²+M²))"
      ],
      [
        "D<sub>o</sub>",
        "outside diameter"
      ],
      [
        "C",
        "diameter ratio Di / Do"
      ]
    ]
  },
  {
    "id": "md-shf-shock-tau-s",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "ASME Solid Shaft Shear (Shock & Fatigue)",
    "latex": "\\tau_{\\max} = \\frac{16}{\\pi D^3}\\sqrt{(K_s T)^2 + (K_m M)^2}",
    "fallbackHtml": "<span class=\"math-var\">ASME Solid Shaft Shear (Shock & Fatigue)</span>",
    "legend": [
      [
        "τ<sub>max</sub>",
        "design max shear stress"
      ],
      [
        "D",
        "solid shaft diameter"
      ],
      [
        "K<sub>s</sub>, K<sub>m</sub>",
        "shock & fatigue factors (torsion, bending)"
      ],
      [
        "T, M",
        "torque and bending moment"
      ]
    ]
  },
  {
    "id": "md-shf-shock-sig-s",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "ASME Solid Shaft Principal Stress (Shock)",
    "latex": "\\sigma_{\\max} = \\frac{16}{\\pi D^3}\\left[K_m M + \\sqrt{(K_s T)^2 + (K_m M)^2}\\right]",
    "fallbackHtml": "<span class=\"math-var\">ASME Solid Shaft Principal Stress (Shock)</span>",
    "legend": [
      [
        "σ<sub>max</sub>",
        "maximum principal normal stress"
      ],
      [
        "D",
        "solid shaft diameter"
      ],
      [
        "K<sub>m</sub>, K<sub>s</sub>",
        "bending and torsion shock factors"
      ],
      [
        "M, T",
        "bending moment and torque"
      ]
    ]
  },
  {
    "id": "md-shf-shock-tau-h",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "ASME Hollow Shaft Shear (Shock & Fatigue)",
    "latex": "\\tau_{\\max} = \\frac{16}{\\pi D_o^3 (1 - C^4)}\\sqrt{(K_s T)^2 + (K_m M)^2}",
    "fallbackHtml": "<span class=\"math-var\">ASME Hollow Shaft Shear (Shock & Fatigue)</span>",
    "legend": [
      [
        "τ<sub>max</sub>",
        "design max shear stress"
      ],
      [
        "D<sub>o</sub>",
        "outside diameter"
      ],
      [
        "C",
        "diameter ratio Di / Do"
      ],
      [
        "K<sub>s</sub>, K<sub>m</sub>",
        "torsion and bending shock factors"
      ],
      [
        "T, M",
        "torque and bending moment"
      ]
    ]
  },
  {
    "id": "md-shf-asme-taud",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "ASME Allowable Shear Design Stress",
    "latex": "\\tau_d = \\min(0.30\\,S_y,\\; 0.18\\,S_u)",
    "fallbackHtml": "<span class=\"math-var\">ASME Allowable Shear Design Stress</span>",
    "legend": [
      [
        "τ<sub>d</sub>",
        "allowable shear design stress"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ],
      [
        "S<sub>u</sub>",
        "ultimate tensile strength"
      ]
    ]
  },
  {
    "id": "md-shf-asme-sigd",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "ASME Allowable Normal Design Stress",
    "latex": "\\sigma_d = \\min(0.60\\,S_y,\\; 0.36\\,S_u)",
    "fallbackHtml": "<span class=\"math-var\">ASME Allowable Normal Design Stress</span>",
    "legend": [
      [
        "σ<sub>d</sub>",
        "allowable normal design stress"
      ],
      [
        "S<sub>y</sub>",
        "yield strength"
      ],
      [
        "S<sub>u</sub>",
        "ultimate tensile strength"
      ]
    ]
  },
  {
    "id": "md-shf-pme-main",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "PME Code: Main Shaft Power",
    "latex": "P = \\frac{D^3 N}{80}",
    "fallbackHtml": "<span class=\"math-var\">PME Code: Main Shaft Power</span>",
    "legend": [
      [
        "P",
        "transmitted power (hp)"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "N",
        "shaft speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-shf-pme-line",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "PME Code: Line Shaft Power",
    "latex": "P = \\frac{D^3 N}{53.5}",
    "fallbackHtml": "<span class=\"math-var\">PME Code: Line Shaft Power</span>",
    "legend": [
      [
        "P",
        "transmitted power (hp)"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "N",
        "shaft speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-shf-pme-short",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "PME Code: Short Shaft Power",
    "latex": "P = \\frac{D^3 N}{38}",
    "fallbackHtml": "<span class=\"math-var\">PME Code: Short Shaft Power</span>",
    "legend": [
      [
        "P",
        "transmitted power (hp)"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "N",
        "shaft speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-shf-twist-deg-s",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Angle of Twist in Degrees (Solid Shaft)",
    "latex": "\\theta_{\\deg} = \\frac{584\\,T L}{D^4 G}",
    "fallbackHtml": "<span class=\"math-var\">Angle of Twist in Degrees (Solid Shaft)</span>",
    "legend": [
      [
        "θ<sub>deg</sub>",
        "angle of twist (degrees)"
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
        "D",
        "solid diameter"
      ],
      [
        "G",
        "modulus of rigidity"
      ]
    ]
  },
  {
    "id": "md-shf-twist-deg-h",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Angle of Twist in Degrees (Hollow Shaft)",
    "latex": "\\theta_{\\deg} = \\frac{584\\,T L}{(D_o^4 - D_i^4) G}",
    "fallbackHtml": "<span class=\"math-var\">Angle of Twist in Degrees (Hollow Shaft)</span>",
    "legend": [
      [
        "θ<sub>deg</sub>",
        "angle of twist (degrees)"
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
        "D<sub>o</sub>, D<sub>i</sub>",
        "outside and inside diameters"
      ],
      [
        "G",
        "modulus of rigidity"
      ]
    ]
  },
  {
    "id": "md-shf-mh-008-t-en",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Allowable Twist ≤ 0.08°/ft (English, Torque)",
    "latex": "D = 0.29\\sqrt[4]{T}",
    "fallbackHtml": "<span class=\"math-var\">Allowable Twist ≤ 0.08°/ft (English, Torque)</span>",
    "legend": [
      [
        "D",
        "minimum steel shaft diameter (in.)"
      ],
      [
        "T",
        "torque (in-lb)"
      ]
    ]
  },
  {
    "id": "md-shf-mh-008-p-en",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Allowable Twist ≤ 0.08°/ft (English, Power)",
    "latex": "D = 4.6\\sqrt[4]{\\frac{P}{N}}",
    "fallbackHtml": "<span class=\"math-var\">Allowable Twist ≤ 0.08°/ft (English, Power)</span>",
    "legend": [
      [
        "D",
        "minimum steel shaft diameter (in.)"
      ],
      [
        "P",
        "power (hp)"
      ],
      [
        "N",
        "speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-shf-mh-008-t-si",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Allowable Twist ≤ 0.08°/ft (SI, Torque)",
    "latex": "D = 2.26\\sqrt[4]{T}",
    "fallbackHtml": "<span class=\"math-var\">Allowable Twist ≤ 0.08°/ft (SI, Torque)</span>",
    "legend": [
      [
        "D",
        "minimum steel shaft diameter (mm)"
      ],
      [
        "T",
        "torque (N·mm)"
      ]
    ]
  },
  {
    "id": "md-shf-mh-008-p-si",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Allowable Twist ≤ 0.08°/ft (SI, Power)",
    "latex": "D = 125.7\\sqrt[4]{\\frac{P}{N}}",
    "fallbackHtml": "<span class=\"math-var\">Allowable Twist ≤ 0.08°/ft (SI, Power)</span>",
    "legend": [
      [
        "D",
        "minimum steel shaft diameter (mm)"
      ],
      [
        "P",
        "power (kW)"
      ],
      [
        "N",
        "speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-shf-mh-20d-t",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Allowable Twist ≤ 1° per 20D (Torque)",
    "latex": "D = 0.1\\sqrt[3]{T}",
    "fallbackHtml": "<span class=\"math-var\">Allowable Twist ≤ 1° per 20D (Torque)</span>",
    "legend": [
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "T",
        "torque (in-lb)"
      ]
    ]
  },
  {
    "id": "md-shf-mh-20d-p",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Allowable Twist ≤ 1° per 20D (Power)",
    "latex": "D = 4.0\\sqrt[3]{\\frac{P}{N}}",
    "fallbackHtml": "<span class=\"math-var\">Allowable Twist ≤ 1° per 20D (Power)</span>",
    "legend": [
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "P",
        "power (hp)"
      ],
      [
        "N",
        "speed (rpm)"
      ]
    ]
  },
  {
    "id": "md-shf-heavy-shear",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Short Shaft Under Heavy Transverse Shear",
    "latex": "D = \\sqrt{\\frac{1.7\\,V}{\\tau_{\\max}}}",
    "fallbackHtml": "<span class=\"math-var\">Short Shaft Under Heavy Transverse Shear</span>",
    "legend": [
      [
        "D",
        "shaft diameter (in.)"
      ],
      [
        "V",
        "transverse shear force (lb)"
      ],
      [
        "τ<sub>max</sub>",
        "allowable shear stress (psi)"
      ]
    ]
  },
  {
    "id": "md-shf-span-own",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Max Bearing Spacing (Shaft Weight Only)",
    "latex": "L = 8.95\\sqrt[3]{D^2}",
    "fallbackHtml": "<span class=\"math-var\">Max Bearing Spacing (Shaft Weight Only)</span>",
    "legend": [
      [
        "L",
        "maximum distance between bearings (ft)"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-shf-span-pulley",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Max Bearing Spacing (With Pulleys/Loads)",
    "latex": "L = 5.2\\sqrt[3]{D^2}",
    "fallbackHtml": "<span class=\"math-var\">Max Bearing Spacing (With Pulleys/Loads)</span>",
    "legend": [
      [
        "L",
        "maximum distance between bearings (ft)"
      ],
      [
        "D",
        "shaft diameter (in.)"
      ]
    ]
  },
  {
    "id": "md-shf-vert-shear",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Transverse (Vertical) Shear Stress",
    "latex": "\\tau = \\frac{VQ}{Ib}",
    "fallbackHtml": "<span class=\"math-var\">Transverse (Vertical) Shear Stress</span>",
    "legend": [
      [
        "τ",
        "transverse shear stress"
      ],
      [
        "V",
        "vertical shear force"
      ],
      [
        "Q",
        "first moment of area above cut"
      ],
      [
        "I",
        "moment of inertia"
      ],
      [
        "b",
        "section width at cut"
      ]
    ]
  },
  {
    "id": "md-shf-crit-single",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Critical Speed (Single Mass on Shaft)",
    "latex": "\\omega_c = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{g}{\\delta}}",
    "fallbackHtml": "<span class=\"math-var\">Critical Speed (Single Mass on Shaft)</span>",
    "legend": [
      [
        "ω<sub>c</sub>",
        "critical angular speed (rad/s)"
      ],
      [
        "k",
        "shaft lateral stiffness"
      ],
      [
        "m",
        "attached mass"
      ],
      [
        "g",
        "gravity"
      ],
      [
        "δ",
        "static lateral deflection"
      ]
    ]
  },
  {
    "id": "md-shf-fn",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Shaft Natural Frequency (Hz)",
    "latex": "f_n = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}",
    "fallbackHtml": "<span class=\"math-var\">Shaft Natural Frequency (Hz)</span>",
    "legend": [
      [
        "f<sub>n</sub>",
        "natural frequency (Hz = rev/s)"
      ],
      [
        "k",
        "shaft stiffness"
      ],
      [
        "m",
        "mass"
      ]
    ]
  },
  {
    "id": "md-shf-rayleigh",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Rayleigh-Ritz Critical Speed (Multi-Mass)",
    "latex": "\\omega_n = \\sqrt{g\\frac{\\sum m_i \\delta_i}{\\sum m_i \\delta_i^2}}",
    "fallbackHtml": "<span class=\"math-var\">Rayleigh-Ritz Critical Speed (Multi-Mass)</span>",
    "legend": [
      [
        "ω<sub>n</sub>",
        "fundamental critical speed (rad/s)"
      ],
      [
        "g",
        "gravitational acceleration"
      ],
      [
        "m<sub>i</sub>",
        "individual rotor masses"
      ],
      [
        "δ<sub>i</sub>",
        "static deflections at each mass"
      ]
    ]
  },
  {
    "id": "md-shf-dunkerley",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "angle",
    "title": "Dunkerley's Critical Speed Equation",
    "latex": "\\frac{1}{\\omega_c^2} = \\frac{1}{\\omega_1^2} + \\frac{1}{\\omega_2^2} + \\cdots + \\frac{1}{\\omega_n^2}",
    "fallbackHtml": "<span class=\"math-var\">Dunkerley's Critical Speed Equation</span>",
    "legend": [
      [
        "ω<sub>c</sub>",
        "combined fundamental critical speed"
      ],
      [
        "ω<sub>1</sub>…ω<sub>n</sub>",
        "individual critical speeds of each mass acting alone"
      ]
    ]
  },
  {
    "id": "md-shf-tors-axial",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Combined Torsion & Axial Max Normal Stress",
    "latex": "\\sigma_{\\max} = \\frac{\\sigma}{2} + \\sqrt{\\left(\\frac{\\sigma}{2}\\right)^2 + \\tau^2}",
    "fallbackHtml": "<span class=\"math-var\">Combined Torsion & Axial Max Normal Stress</span>",
    "legend": [
      [
        "σ<sub>max</sub>",
        "maximum principal tensile stress"
      ],
      [
        "σ",
        "direct axial stress (F/A, + tension)"
      ],
      [
        "τ",
        "torsional shear stress"
      ]
    ]
  },
  {
    "id": "md-shf-eq-str",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Solid-to-Hollow Equal Strength Shaft",
    "latex": "\\frac{1}{D^3} = \\frac{D_o}{D_o^4 - D_i^4}",
    "fallbackHtml": "<span class=\"math-var\">Solid-to-Hollow Equal Strength Shaft</span>",
    "legend": [
      [
        "D",
        "original solid shaft diameter"
      ],
      [
        "D<sub>o</sub>, D<sub>i</sub>",
        "hollow shaft outside and inside diameters"
      ]
    ]
  },
  {
    "id": "md-shf-wt-saved",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Hollow Shaft Percent Weight Saved",
    "latex": "\\%W_{\\text{saved}} = \\frac{D^2 - (D_o^2 - D_i^2)}{D^2} \\times 100",
    "fallbackHtml": "<span class=\"math-var\">Hollow Shaft Percent Weight Saved</span>",
    "legend": [
      [
        "%W<sub>saved</sub>",
        "percentage weight reduction"
      ],
      [
        "D",
        "solid shaft diameter"
      ],
      [
        "D<sub>o</sub>, D<sub>i</sub>",
        "hollow outside and inside diameters"
      ]
    ]
  },
  {
    "id": "md-shf-halfwt-do",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Half-Weight Hollow Shaft Outside Diameter",
    "latex": "D_o = \\frac{1 + \\sqrt{2}}{2}\\,D",
    "fallbackHtml": "<span class=\"math-var\">Half-Weight Hollow Shaft Outside Diameter</span>",
    "legend": [
      [
        "D<sub>o</sub>",
        "hollow outside diameter (≈ 1.207 D)"
      ],
      [
        "D",
        "solid shaft diameter"
      ]
    ]
  },
  {
    "id": "md-shf-halfwt-di",
    "subject": "machine-design",
    "topics": [
      "md-shafting"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Half-Weight Hollow Shaft Inside Diameter",
    "latex": "D_i = \\sqrt{D_o^2 - 0.5\\,D^2}",
    "fallbackHtml": "<span class=\"math-var\">Half-Weight Hollow Shaft Inside Diameter</span>",
    "legend": [
      [
        "D<sub>i</sub>",
        "hollow inside diameter (≈ 0.978 D)"
      ],
      [
        "D<sub>o</sub>",
        "hollow outside diameter"
      ],
      [
        "D",
        "original solid shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-saddle-t",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Saddle Key Thickness",
    "latex": "t = \\frac{D}{12}",
    "fallbackHtml": "<span class=\"math-var\">Saddle Key Thickness</span>",
    "legend": [
      [
        "t",
        "saddle key thickness (width b = D/4)"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-square-prop",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Square Sunk Key Proportions",
    "latex": "b = t = \\frac{D}{4}",
    "fallbackHtml": "<span class=\"math-var\">Square Sunk Key Proportions</span>",
    "legend": [
      [
        "b, t",
        "square key width and thickness (w = h = D/4)"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-rect-t",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Rectangular Sunk Key Thickness",
    "latex": "t = \\frac{D}{6}",
    "fallbackHtml": "<span class=\"math-var\">Rectangular Sunk Key Thickness</span>",
    "legend": [
      [
        "t",
        "flat/rectangular key thickness (width b = D/4)"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-gib-h",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Gib-Head Key Head Height",
    "latex": "h = 1.75\\,t",
    "fallbackHtml": "<span class=\"math-var\">Gib-Head Key Head Height</span>",
    "legend": [
      [
        "h",
        "gib-head height"
      ],
      [
        "t",
        "key thickness (t = D/6, b = D/4)"
      ]
    ]
  },
  {
    "id": "md-key-woodruff-b",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Woodruff Key Width",
    "latex": "b = 0.16\\,D",
    "fallbackHtml": "<span class=\"math-var\">Woodruff Key Width</span>",
    "legend": [
      [
        "b",
        "Woodruff key width (thickness t = 0.35D–0.4D, L = 0.15D–0.4D)"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-len-std",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Standard Sunk Key Length",
    "latex": "L = 1.5\\,D",
    "fallbackHtml": "<span class=\"math-var\">Standard Sunk Key Length</span>",
    "legend": [
      [
        "L",
        "nominal key/hub length"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-torque",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Tangential Force on a Key",
    "latex": "T = F\\left(\\frac{D}{2}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Tangential Force on a Key</span>",
    "legend": [
      [
        "T",
        "transmitted shaft torque"
      ],
      [
        "F",
        "tangential force at shaft surface"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-shear",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Key Shearing Stress",
    "latex": "\\tau = \\frac{F}{b L}",
    "fallbackHtml": "<span class=\"math-var\">Key Shearing Stress</span>",
    "legend": [
      [
        "τ",
        "key shearing stress"
      ],
      [
        "F",
        "tangential force (2T / D)"
      ],
      [
        "b",
        "key width"
      ],
      [
        "L",
        "key length"
      ]
    ]
  },
  {
    "id": "md-key-crush",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Key Compressive (Crushing) Stress",
    "latex": "\\sigma_c = \\frac{F}{\\frac{1}{2} t L}",
    "fallbackHtml": "<span class=\"math-var\">Key Compressive (Crushing) Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "key bearing/crushing stress"
      ],
      [
        "F",
        "tangential force (2T / D)"
      ],
      [
        "t",
        "total key thickness"
      ],
      [
        "L",
        "key length"
      ]
    ]
  },
  {
    "id": "md-key-moore",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Keyway Weakening Factor (H.F. Moore)",
    "latex": "e = 1 - 0.2\\left(\\frac{b}{D}\\right) - 1.1\\left(\\frac{h}{D}\\right)",
    "fallbackHtml": "<span class=\"math-var\">Keyway Weakening Factor (H.F. Moore)</span>",
    "legend": [
      [
        "e",
        "shaft strength ratio (with keyway / without)"
      ],
      [
        "b",
        "keyway width"
      ],
      [
        "h",
        "keyway depth in shaft (≈ t/2)"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-same-mat",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Same-Material Key Length (General)",
    "latex": "L = 1.18\\,D",
    "fallbackHtml": "<span class=\"math-var\">Same-Material Key Length (General)</span>",
    "legend": [
      [
        "L",
        "required key length (1.2D for square key)"
      ],
      [
        "D",
        "shaft diameter"
      ]
    ]
  },
  {
    "id": "md-key-allow-ss",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Key Allowable Shear Stress",
    "latex": "\\tau = \\frac{S_{ys}}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Key Allowable Shear Stress</span>",
    "legend": [
      [
        "τ",
        "allowable key shear stress"
      ],
      [
        "S<sub>ys</sub>",
        "shear yield strength of key"
      ],
      [
        "FS",
        "factor of safety (1.5 smooth, 2–2.25 minor shock, 4.5+ heavy)"
      ]
    ]
  },
  {
    "id": "md-key-allow-sc",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Key Allowable Crushing Stress",
    "latex": "\\sigma_c = \\frac{S_{yc}}{FS}",
    "fallbackHtml": "<span class=\"math-var\">Key Allowable Crushing Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "allowable compressive (bearing) stress"
      ],
      [
        "S<sub>yc</sub>",
        "compressive yield strength of weakest member (shaft, hub, or key)"
      ],
      [
        "FS",
        "factor of safety"
      ]
    ]
  },
  {
    "id": "md-key-pulley-force",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Pulley Rim to Shaft Force Transfer",
    "latex": "F_p R_p = F R_s",
    "fallbackHtml": "<span class=\"math-var\">Pulley Rim to Shaft Force Transfer</span>",
    "legend": [
      [
        "F<sub>p</sub>",
        "net belt force at pulley rim"
      ],
      [
        "R<sub>p</sub>",
        "pulley radius"
      ],
      [
        "F",
        "tangential force on key"
      ],
      [
        "R<sub>s</sub>",
        "shaft radius (D/2)"
      ]
    ]
  },
  {
    "id": "md-key-fric",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Key Removal Friction Force",
    "latex": "F_f = 2 f F",
    "fallbackHtml": "<span class=\"math-var\">Key Removal Friction Force</span>",
    "legend": [
      [
        "F<sub>f</sub>",
        "axial friction force resisting key extraction"
      ],
      [
        "f",
        "coefficient of friction"
      ],
      [
        "F",
        "tangential key force"
      ]
    ]
  },
  {
    "id": "md-key-shaft-75",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Keyway Shaft Strength Reduction (25%)",
    "latex": "\\tau_{\\text{shaft}} = 0.75\\,\\tau_{\\text{key}}",
    "fallbackHtml": "<span class=\"math-var\">Keyway Shaft Strength Reduction (25%)</span>",
    "legend": [
      [
        "τ<sub>shaft</sub>",
        "effective allowable shaft shear stress"
      ],
      [
        "τ<sub>key</sub>",
        "key allowable shear stress (same material)"
      ]
    ]
  },
  {
    "id": "md-spl-torque-f",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spline Torque Capacity (Force)",
    "latex": "T = F\\left(\\frac{D_m}{2}\\right) = F R_m",
    "fallbackHtml": "<span class=\"math-var\">Spline Torque Capacity (Force)</span>",
    "legend": [
      [
        "T",
        "torque transmitted by spline"
      ],
      [
        "F",
        "total tangential force across all splines"
      ],
      [
        "D<sub>m</sub>, R<sub>m</sub>",
        "mean spline diameter and radius"
      ]
    ]
  },
  {
    "id": "md-spl-torque-p",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spline Torque Capacity (Pressure)",
    "latex": "T = P A R_m",
    "fallbackHtml": "<span class=\"math-var\">Spline Torque Capacity (Pressure)</span>",
    "legend": [
      [
        "T",
        "torque capacity"
      ],
      [
        "P",
        "permissible bearing pressure (1000 psi if sliding under load)"
      ],
      [
        "A",
        "total spline side bearing area"
      ],
      [
        "R<sub>m</sub>",
        "mean spline radius"
      ]
    ]
  },
  {
    "id": "md-spl-pressure",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spline Bearing Pressure",
    "latex": "P = \\frac{F}{A}",
    "fallbackHtml": "<span class=\"math-var\">Spline Bearing Pressure</span>",
    "legend": [
      [
        "P",
        "bearing pressure on spline sides"
      ],
      [
        "F",
        "total tangential force"
      ],
      [
        "A",
        "total bearing area"
      ]
    ]
  },
  {
    "id": "md-spl-area",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spline Total Bearing Area",
    "latex": "A = \\frac{1}{2}(D - d)\\, L\\, n_t",
    "fallbackHtml": "<span class=\"math-var\">Spline Total Bearing Area</span>",
    "legend": [
      [
        "A",
        "total bearing contact area"
      ],
      [
        "D, d",
        "major and root spline diameters"
      ],
      [
        "L",
        "engaged spline length"
      ],
      [
        "n<sub>t</sub>",
        "number of splines (teeth)"
      ]
    ]
  },
  {
    "id": "md-spl-root",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spline Root Diameter & Depth",
    "latex": "d = D - 2h",
    "fallbackHtml": "<span class=\"math-var\">Spline Root Diameter & Depth</span>",
    "legend": [
      [
        "d",
        "spline root (minor) diameter"
      ],
      [
        "D",
        "spline major (nominal) diameter"
      ],
      [
        "h",
        "radial spline depth = (D − d)/2"
      ]
    ]
  },
  {
    "id": "md-spl-rm",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "length",
    "title": "Spline Mean Radius",
    "latex": "R_m = \\frac{D - h}{2}",
    "fallbackHtml": "<span class=\"math-var\">Spline Mean Radius</span>",
    "legend": [
      [
        "R<sub>m</sub>",
        "mean radius of spline contact"
      ],
      [
        "D",
        "major diameter"
      ],
      [
        "h",
        "spline tooth depth"
      ]
    ]
  },
  {
    "id": "md-spl-shear",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spline Tooth Shearing Stress",
    "latex": "\\tau = \\frac{F}{b L n_t}",
    "fallbackHtml": "<span class=\"math-var\">Spline Tooth Shearing Stress</span>",
    "legend": [
      [
        "τ",
        "shear stress across spline tooth roots"
      ],
      [
        "F",
        "total tangential force"
      ],
      [
        "b",
        "spline tooth width"
      ],
      [
        "L",
        "engaged length"
      ],
      [
        "n<sub>t</sub>",
        "number of splines"
      ]
    ]
  },
  {
    "id": "md-spl-crush",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Spline Side Crushing Stress",
    "latex": "\\sigma_c = \\frac{F}{n_t h L}",
    "fallbackHtml": "<span class=\"math-var\">Spline Side Crushing Stress</span>",
    "legend": [
      [
        "σ<sub>c</sub>",
        "crushing (bearing) stress on spline sides"
      ],
      [
        "F",
        "total tangential contact force"
      ],
      [
        "n<sub>t</sub>",
        "number of splines"
      ],
      [
        "h",
        "spline tooth depth"
      ],
      [
        "L",
        "spline length"
      ]
    ]
  },
  {
    "id": "md-spl-sae-k",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "SAE Spline Torque Capacity (1000 psi)",
    "latex": "T = k D^2 L",
    "fallbackHtml": "<span class=\"math-var\">SAE Spline Torque Capacity (1000 psi)</span>",
    "legend": [
      [
        "T",
        "torque capacity (in-lb at p = 1000 psi)"
      ],
      [
        "k",
        "SAE fit constant (e.g., 6-spline: A=143, B=208, C=270)"
      ],
      [
        "D",
        "major diameter (in.)"
      ],
      [
        "L",
        "spline length (in.)"
      ]
    ]
  },
  {
    "id": "md-spl-ts",
    "subject": "machine-design",
    "topics": [
      "md-keys-splines"
    ],
    "category": "2d",
    "measure": "area",
    "title": "Torque per Spline (Unequal Sharing)",
    "latex": "T_s = \\frac{1.1\\,T}{n_t}",
    "fallbackHtml": "<span class=\"math-var\">Torque per Spline (Unequal Sharing)</span>",
    "legend": [
      [
        "T<sub>s</sub>",
        "design torque carried by one spline"
      ],
      [
        "T",
        "total shaft torque"
      ],
      [
        "n<sub>t</sub>",
        "number of splines"
      ]
    ]
  }
],
    notes: {
  "md-tm-chain-pairs": {
    "intuition": "Condition for a closed constrained kinematic chain built solely from binary lower pairs.",
    "trap": "If L > 2p − 4 the assembly has excess links (unconstrained); if L < 2p − 4 it is locked."
  },
  "md-tm-chain-joints": {
    "intuition": "Equivalent check for a single-DOF planar linkage containing only binary pin joints.",
    "trap": "Count a ternary joint (3 links meeting at one pin) as 2 binary joints (k links = k − 1 joints)."
  },
  "md-tm-klein": {
    "intuition": "LHS > RHS = locked structure; LHS = RHS = constrained chain (DOF = 1); LHS < RHS = unconstrained.",
    "trap": "Higher pairs (cams, gear teeth) count as half a binary joint (H/2)."
  },
  "md-tm-dof-3d": {
    "intuition": "General spatial Grübler-Kutzbach mobility formula where each free rigid body has 6 DOF.",
    "trap": "Always include the fixed ground/frame in L (hence L − 1 movable links)."
  },
  "md-tm-dof-gruebler": {
    "intuition": "DOF = 0 is a rigid frame; DOF < 0 is a redundant (statically indeterminate) frame; DOF = 1 is a constrained mechanism.",
    "trap": "A slider-crank has L = 4, P1 = 4, P2 = 0 → DOF = 3(3) − 8 = 1."
  },
  "md-tm-dof-kutzbach": {
    "intuition": "Standard planar mobility equation written directly in terms of binary joints J and higher joints Hj.",
    "trap": "Every joint connecting n links contributes (n − 1) to J."
  },
  "md-tm-gruebler-eq": {
    "intuition": "Special case of Kutzbach with DOF = 1 and zero higher pairs (Hj = 0).",
    "trap": "Applies only to planar mechanisms with strictly 1-DOF lower pairs."
  },
  "md-tm-grashof": {
    "intuition": "Ensures at least one link can make a full 360° revolution: S as frame = double-crank; S adjacent = crank-rocker; S coupler = double-rocker; equality = change-point.",
    "trap": "If S + L > P + Q, ALL inversions are double-rockers (no continuous crank rotation)."
  },
  "md-tm-4bar-power": {
    "intuition": "Conservation of instantaneous power (Power in = Power out) assuming frictionless joints.",
    "trap": "Keep ω2 and ω4 in matching units (both rad/s or both rpm)."
  },
  "md-tm-4bar-ma": {
    "intuition": "M.A. becomes infinite at toggle positions (transmission angle 0° or 180°).",
    "trap": "Mechanical advantage is always Output Torque / Input Torque = Input Speed / Output Speed."
  },
  "md-tm-sc-ratio": {
    "intuition": "Dimensionless ratio governing connecting-rod obliquity; larger n approaches pure harmonic motion.",
    "trap": "Typical IC engine values sit around n = 3.5 to 4.5."
  },
  "md-tm-sc-angle": {
    "intuition": "Derived directly from the vertical closure geometry L sin φ = r sin θ.",
    "trap": "Max obliquity angle φ_max occurs when crank angle θ = 90° (sin φ_max = 1/n)."
  },
  "md-tm-sc-pos-exact": {
    "intuition": "Exact piston travel measured from top dead center (TDC, where θ = 0, xp = 0).",
    "trap": "Total stroke equals 2r (at θ = 180°, xp = 2r)."
  },
  "md-tm-sc-pos-approx": {
    "intuition": "First-order binomial expansion of cos φ = √(1 − sin²θ/n²) ≈ 1 − sin²θ/(2n²).",
    "trap": "Accurate for standard engines where n ≥ 3.5."
  },
  "md-tm-sc-vel": {
    "intuition": "Time derivative of approximate slider position assuming constant crank speed ω.",
    "trap": "ω must be in rad/s; peak piston velocity occurs slightly BEFORE θ = 90°."
  },
  "md-tm-sc-acc": {
    "intuition": "Primary (cos θ) plus secondary (cos 2θ / n) harmonic acceleration components.",
    "trap": "Max acceleration occurs at TDC (θ = 0°): a_max = rω²(1 + 1/n); at BDC (θ = 180°): rω²(−1 + 1/n)."
  },
  "md-tm-sc-inertia": {
    "intuition": "Newton’s second law (m·ap) for primary and secondary shaking forces in reciprocating engines.",
    "trap": "In English units use m = W / g with g = 32.2 ft/s² (or 386.4 in/s² if r is in inches)."
  },
  "md-tm-cr-omega": {
    "intuition": "Differentiating sin φ = (sin θ)/n with respect to time gives ω_cr = dφ/dt.",
    "trap": "Reaches maximum magnitude at TDC and BDC (θ = 0°, 180°) and is zero at θ = 90°."
  },
  "md-tm-cr-alpha": {
    "intuition": "Approximate angular acceleration of the connecting rod (peak at θ = 90°, zero at dead centers).",
    "trap": "Assumes constant crank angular velocity ω (α_crank = 0)."
  },
  "md-tm-cam-phi-off": {
    "intuition": "Measures side-thrust tendency on an offset translating follower; keep φ ≤ 30° to avoid jamming.",
    "trap": "Offsetting the follower in the direction of cam rotation reduces pressure angle during rise."
  },
  "md-tm-cam-phi-rad": {
    "intuition": "Special case of zero offset (x = 0, rb = rb) for an in-line radial follower.",
    "trap": "Increasing base circle radius rb directly decreases pressure angle φ."
  },
  "md-tm-cam-geom": {
    "intuition": "Right-triangle relation locating the initial contact point on the base circle (similarly r² = y² + x² at any lift).",
    "trap": "Offset x must always be strictly less than base circle radius rb."
  },
  "md-tm-cam-par1-r": {
    "intuition": "Constant-acceleration rise valid for the first half of lift (0 ≤ θ/θo ≤ 0.5).",
    "trap": "At the midpoint θ/θo = 0.5, rise reaches exactly R = L/2."
  },
  "md-tm-cam-par1-v": {
    "intuition": "Linear velocity ramp reaching peak velocity 2Lω/θo at the midpoint θ = θo/2.",
    "trap": "Keep both θ and θo in RADIANS whenever multiplying by ω in rad/s."
  },
  "md-tm-cam-par1-a": {
    "intuition": "Minimum possible peak acceleration for a given lift L and cam angle θo (constant positive over 0 ≤ θ/θo ≤ 0.5).",
    "trap": "Produces infinite jerk spikes at θ = 0, θo/2, and θo — unsuitable for high-speed cams."
  },
  "md-tm-cam-par2-r": {
    "intuition": "Constant-deceleration rise valid for the second half of lift (0.5 ≤ θ/θo ≤ 1).",
    "trap": "Check boundary values: R = L/2 at θ/θo = 0.5 and R = L at θ = θo."
  },
  "md-tm-cam-par2-v": {
    "intuition": "Velocity ramps linearly down from 2Lω/θo at midpoint to 0 at full rise θ = θo.",
    "trap": "Both θ and θo must be in radians."
  },
  "md-tm-cam-par2-a": {
    "intuition": "Constant negative acceleration over the second half (0.5 ≤ θ/θo ≤ 1).",
    "trap": "Abrupt step jump from +4Lω²/θo² to −4Lω²/θo² at midpoint causes shock."
  },
  "md-tm-cam-harm-r": {
    "intuition": "Simple harmonic motion profile; smoother than parabolic throughout mid-stroke.",
    "trap": "Inside cos(...), πθ/θo is in radians (equivalent to 180°·θ/θo in degrees)."
  },
  "md-tm-cam-harm-v": {
    "intuition": "Peak harmonic velocity equals πLω/(2θo) at the midpoint θ = θo/2.",
    "trap": "Keep θo in radians in the outer denominator 2θo."
  },
  "md-tm-cam-harm-a": {
    "intuition": "Maximum acceleration occurs right at start (θ/θo = 0) and end (θ/θo = 1).",
    "trap": "Non-zero acceleration at dwell boundaries still produces finite impact at start/end of rise."
  },
  "md-tm-cam-cyc-r": {
    "intuition": "Best standard profile for high-speed cams — zero acceleration and finite jerk at dwell boundaries.",
    "trap": "Note the 2π argument inside sin(2πθ/θo), double that of harmonic motion."
  },
  "md-tm-cam-cyc-v": {
    "intuition": "Peak velocity equals 2Lω/θo at midpoint θ = θo/2 (higher than harmonic’s 1.57 Lω/θo).",
    "trap": "Outer θo must be in radians."
  },
  "md-tm-cam-cyc-a": {
    "intuition": "Smooth sine wave starting and ending at 0; peak acceleration occurs at θ/θo = 0.25 and 0.75.",
    "trap": "Peak acceleration (2π ≈ 6.28) is higher than parabolic (4) and harmonic (4.93) in exchange for zero shock."
  },
  "md-fail-tresca-yield": {
    "intuition": "Uniaxial yield basis for maximum shear stress theory (predicts pure shear yield Ssy = 0.50 Sy).",
    "trap": "More conservative than distortion energy (0.50 Sy vs. 0.577 Sy)."
  },
  "md-fail-de-shear-yield": {
    "intuition": "Von Mises (maximum distortion energy) prediction for yielding under pure shear: Sy / √3 ≈ 0.577 Sy.",
    "trap": "Matches experimental ductile metal tests much closer than Tresca’s 0.50 Sy."
  },
  "md-fail-rankine": {
    "intuition": "Rankine criterion for brittle materials: failure occurs when largest principal stress reaches Sut (or Suc).",
    "trap": "Never use for ductile materials — it ignores shear yielding completely."
  },
  "md-fail-cm-opp": {
    "intuition": "Brittle Coulomb-Mohr line across the 2nd/4th quadrants when principal stresses have opposite signs.",
    "trap": "Enter σ2 with its NEGATIVE sign and Suc as a POSITIVE magnitude so both terms add up."
  },
  "md-fail-cm-tens": {
    "intuition": "In the 1st quadrant (both stresses tensile), Coulomb-Mohr reduces to maximum normal tensile stress.",
    "trap": "Check that both σ1 and σ2 are ≥ 0 before applying."
  },
  "md-fail-cm-comp": {
    "intuition": "In the 3rd quadrant (both stresses compressive), failure is governed by Suc.",
    "trap": "For cast iron, Suc is typically 3–4× larger than Sut."
  },
  "md-fail-principal": {
    "intuition": "First step in applying principal-stress failure theories to any 2D biaxial stress state.",
    "trap": "In plane stress, the third principal stress is σ3 = 0."
  },
  "md-fail-shear12": {
    "intuition": "In-plane extreme shear stresses equal to the radius of Mohr’s circle.",
    "trap": "Always verify absolute 3D max shear = max(|σ1−σ2|, |σ1|, |σ2|)/2."
  },
  "md-fail-vm-design": {
    "intuition": "Ductile static design check under maximum distortion energy theory: safe when σe ≤ Syt / FS.",
    "trap": "Applies to ductile materials (≥ 5% elongation), not brittle cast iron."
  },
  "md-fail-tresca-design": {
    "intuition": "Max shear stress theory for σ1 ≥ 0 ≥ σ2 (since 2τ_max = σ1 − σ2 = Syt/FS).",
    "trap": "When σ1 and σ2 share the SAME sign, the governing stress is max(|σ1|, |σ2|) = Syt/FS."
  },
  "md-fail-vm-comp": {
    "intuition": "Direct shortcut from (σx, σy, τxy) without needing to compute principal stresses first.",
    "trap": "Coefficient on τxy² is 3 (for pure torsion σx = σy = 0, σe = √3 τ)."
  },
  "md-fail-vm-princ": {
    "intuition": "Distortion energy ellipse in the σ1–σ2 plane; failure predicted when σe ≥ Syt / FS.",
    "trap": "Mind the minus sign on −σ1σ2: opposite-sign stresses make the sum larger!"
  },
  "md-fail-design-stress": {
    "intuition": "Use Sy for ductile materials (yielding governs) and Su for brittle materials (fracture governs).",
    "trap": "Never base static ductile design on Su unless explicitly instructed by code."
  },
  "md-fail-fs": {
    "intuition": "Strength-to-stress ratio; FS > 1 indicates a safe design margin.",
    "trap": "Use Sy for ductile materials and Su for brittle materials."
  },
  "md-fail-ms": {
    "intuition": "Excess safety factor above unity (MS = 0 means right at the failure threshold; MS < 0 means failure).",
    "trap": "Often expressed as a percentage: MS% = (FS − 1) × 100%."
  },
  "md-fail-fs-shear": {
    "intuition": "Shear-based factor of safety under maximum shear stress theory.",
    "trap": "Under von Mises distortion energy, substitute Sys = 0.577 Syt instead."
  },
  "md-fail-haigh-u": {
    "intuition": "Reference threshold for Haigh’s maximum total strain energy theory.",
    "trap": "Predicts failure when multiaxial strain energy Up ≥ U."
  },
  "md-fail-haigh-up": {
    "intuition": "Multiaxial elastic strain energy density compared against uniaxial yield energy U = Sy²/(2E).",
    "trap": "Under pure hydrostatic tension/compression it predicts yielding even though ductile metals resist hydrostatic stress."
  },
  "md-fail-hooke-3d": {
    "intuition": "Cycle subscripts (1→2→3) to obtain ε2 and ε3.",
    "trap": "Positive σ2 and σ3 reduce ε1 via lateral Poisson contraction."
  },
  "md-fail-st-venant": {
    "intuition": "Maximum principal strain theory predicts yielding when max(|ε1|, |ε2|, |ε3|) ≥ Syt / E.",
    "trap": "In 2D plane stress this becomes |σ1 − νσ2| ≤ Syt / FS."
  },
  "md-fail-fat-rev": {
    "intuition": "Purely reversed cyclic loading (σm = 0, R = −1) for infinite life (or finite-life strength Sf).",
    "trap": "Remember to include fatigue notch factor Kf when stress concentrations exist: Kf σa = Se / FS."
  },
  "md-fail-fat-sm": {
    "intuition": "Midpoint of the cyclic stress wave.",
    "trap": "Keep signs! For completely reversed stress (σmin = −σmax), σm = 0."
  },
  "md-fail-fat-sa": {
    "intuition": "Half of the peak-to-peak stress range (ΔS / 2).",
    "trap": "For completely reversed stress from −σ to +σ, σa = (σ − (−σ))/2 = σ (NOT 0)."
  },
  "md-fail-fat-r": {
    "intuition": "Characterizes cyclic wave shape: R = −1 completely reversed, R = 0 repeated (pulsating), R = +1 static.",
    "trap": "σmin goes in the numerator and σmax in the denominator."
  },
  "md-fail-fat-a": {
    "intuition": "Ratio of alternating component to mean component (A = ∞ for completely reversed, A = 1 for repeated).",
    "trap": "Related to stress ratio by A = (1 − R)/(1 + R)."
  },
  "md-fail-gerber": {
    "intuition": "Parabolic curve passing best through average ductile fatigue test data (solve quadratic for FS).",
    "trap": "Less conservative than Goodman and Soderberg; always check first-cycle yielding separately."
  },
  "md-fail-goodman": {
    "intuition": "Most widely used board-exam fatigue line connecting Se on the σa-axis to Su on the σm-axis.",
    "trap": "Uses ULTIMATE strength Su on σm (contrast with Soderberg which uses yield Sy)."
  },
  "md-fail-soderberg": {
    "intuition": "Most conservative linear fatigue criterion — automatically guards against static yielding too.",
    "trap": "Uses YIELD strength Sy on σm, giving a larger shaft/part size than Goodman."
  },
  "md-fail-asme-ell": {
    "intuition": "Elliptic curve linking Se and Sy — tracks ductile fatigue data closely while guarding against yielding.",
    "trap": "Remember to take the square root at the end to get FS (the LHS is 1/FS²)."
  },
  "md-fail-smax": {
    "intuition": "Peak stress reached in each cycle (check σmax ≤ Sy / FS for static yielding).",
    "trap": "σa is always positive; σm can be positive (tensile) or negative (compressive)."
  },
  "md-fail-smin": {
    "intuition": "Valley stress reached in each load cycle.",
    "trap": "If σa > σm, σmin becomes negative (stress reverses into compression)."
  },
  "md-shf-tau-solid": {
    "intuition": "Pure torsion shear stress at the outer radius of a solid circular shaft.",
    "trap": "Keep T and D in matching units (N·mm & mm → MPa; in-lb & in. → psi)."
  },
  "md-shf-tau-hollow": {
    "intuition": "Torsion shear stress at the outer radius of a hollow shaft.",
    "trap": "Can also be written 16T / [π Do³ (1 − C⁴)] where C = Di / Do."
  },
  "md-shf-tau-min": {
    "intuition": "Because torsional shear varies linearly with radius, inner-bore stress equals (Di/Do)·τmax.",
    "trap": "Numerator uses inner diameter Di (not Do)."
  },
  "md-shf-sig-solid": {
    "intuition": "Flexure stress at the top/bottom fiber of a solid circular shaft.",
    "trap": "Uses 32M (twice the coefficient of torsion’s 16T)."
  },
  "md-shf-sig-hollow": {
    "intuition": "Pure bending normal stress for a hollow circular shaft.",
    "trap": "Never replace (Do⁴ − Di⁴) with (Do − Di)⁴."
  },
  "md-shf-square": {
    "intuition": "Saint-Venant torsion result for a solid square cross-section (1 / 0.208 ≈ 4.81).",
    "trap": "Maximum shear occurs at the MIDPOINT of each flat face, NOT at the corners (corner shear = 0)."
  },
  "md-shf-te": {
    "intuition": "Combines simultaneous bending and torsion into a single equivalent torque for max shear stress design.",
    "trap": "Applies to steady loading without shock factors (multiply T by Ks and M by Km when shock factors are given)."
  },
  "md-shf-me": {
    "intuition": "Combines simultaneous bending and torsion for maximum principal normal stress design.",
    "trap": "Because Me already includes the ½ factor, substitute it into σmax = 32 Me / (π Ds³)."
  },
  "md-shf-comb-tau-s": {
    "intuition": "Maximum shear stress (Tresca) check for a solid shaft under steady torsion + bending.",
    "trap": "Compare τmax against ASME allowable shear stress τd."
  },
  "md-shf-comb-sig-s": {
    "intuition": "Equals (16 / πD³)(M + √(T² + M²)) once Me = ½(M + √(T² + M²)) is substituted.",
    "trap": "Watch the 32 vs. 16 trap: use 32·Me when Me has the ½ factor, or 16·(M + √(T²+M²)) without ½."
  },
  "md-shf-comb-tau-h": {
    "intuition": "Hollow-shaft combined shear stress using diameter ratio C = Di / Do.",
    "trap": "Do not forget the 4th power on C⁴."
  },
  "md-shf-comb-sig-h": {
    "intuition": "Principal normal stress check for a hollow shaft in combined bending and torsion.",
    "trap": "With Me = ½(M + √(T²+M²)), the factor is 32 (equivalently 16[M + √(T²+M²)])."
  },
  "md-shf-shock-tau-s": {
    "intuition": "Standard ASME code shaft sizing equation incorporating shock/fatigue multipliers Ks and Km.",
    "trap": "Typical rotating shaft steady load: Km = 1.5, Ks = 1.0; sudden minor shock: Km = 1.5–2.0, Ks = 1.0–1.5."
  },
  "md-shf-shock-sig-s": {
    "intuition": "Maximum principal stress form for solid shafts with shock & fatigue factors (critical for brittle shafts).",
    "trap": "Notice 16/(πD³) multiplies the bracket without a ½ factor inside."
  },
  "md-shf-shock-tau-h": {
    "intuition": "ASME shaft design equation for hollow rotating shafts under combined shock loading.",
    "trap": "Check both τmax ≤ τd (with 0.75 keyway factor if keyed) and torsional rigidity."
  },
  "md-shf-asme-taud": {
    "intuition": "Compute both 0.30 Sy and 0.18 Su and use whichever is SMALLER.",
    "trap": "Multiply τd by 0.75 whenever a keyway is cut into the shaft."
  },
  "md-shf-asme-sigd": {
    "intuition": "Compute both 0.60 Sy and 0.36 Su and use whichever is SMALLER.",
    "trap": "Apply the 0.75 strength-reduction factor if a keyway is present."
  },
  "md-shf-pme-main": {
    "intuition": "Empirical PME/ASME Code formula for main power-transmitting shafts (Ss = 4000 psi, FS = 15).",
    "trap": "Strictly English units: P in hp, D in inches, N in rpm."
  },
  "md-shf-pme-line": {
    "intuition": "Empirical PME Code formula for line shafts carrying pulleys (Ss = 6000 psi, FS = 10).",
    "trap": "Strictly English units: P in hp, D in inches, N in rpm."
  },
  "md-shf-pme-short": {
    "intuition": "Empirical PME Code formula for short shafts with negligible bending (Ss = 8500 psi, FS = 7).",
    "trap": "Memorize the three PME divisors in order: Main 80, Line 53.5, Short 38."
  },
  "md-shf-twist-deg-s": {
    "intuition": "Converts θ = TL/(JG) directly to degrees since (32/π)(180/π) ≈ 583.6 ≈ 584.",
    "trap": "Unit-independent as long as T, L, D, and G use one consistent length-force system (e.g. N·mm, mm, MPa or in-lb, in., psi)."
  },
  "md-shf-twist-deg-h": {
    "intuition": "Direct degree formula for angular twist of a hollow circular shaft.",
    "trap": "Use consistent units across T, L, Do, Di, and G."
  },
  "md-shf-mh-008-t-en": {
    "intuition": "Machinery’s Handbook rigidity sizing for steel shafts limited to 0.08° twist per foot.",
    "trap": "4th root (not cube root!) with T strictly in in-lb and D in inches."
  },
  "md-shf-mh-008-p-en": {
    "intuition": "Machinery’s Handbook rigidity sizing (0.08°/ft) directly from horsepower and rpm.",
    "trap": "Uses 4th root with P in hp, N in rpm, D in inches."
  },
  "md-shf-mh-008-t-si": {
    "intuition": "SI equivalent of the 0.08°/ft torsional rigidity rule.",
    "trap": "T must be in N·mm (multiply N·m by 1000) to get D in mm."
  },
  "md-shf-mh-008-p-si": {
    "intuition": "SI rigidity formula directly from kW and rpm (0.08°/ft limit).",
    "trap": "P must be in kW (NOT watts) and N in rpm."
  },
  "md-shf-mh-20d-t": {
    "intuition": "Machinery’s Handbook sizing when twist is limited to 1° per 20 diameters of length.",
    "trap": "Notice CUBE root (because L = 20D cancels one D from D⁴)."
  },
  "md-shf-mh-20d-p": {
    "intuition": "Power form of the 1°-per-20D twist limit (English units).",
    "trap": "Uses cube root with P in hp and N in rpm."
  },
  "md-shf-heavy-shear": {
    "intuition": "Derived from circular peak transverse shear τmax = 4V/(3A) = 16V/(3πD²) → D = √(1.698 V/τmax).",
    "trap": "Use for very short stub shafts where direct transverse shear governs over bending."
  },
  "md-shf-span-own": {
    "intuition": "Limits linear lateral deflection to 0.01 in./ft for a bare rotating shaft carrying only its own weight.",
    "trap": "Mixed units: enter D in INCHES and read L in FEET."
  },
  "md-shf-span-pulley": {
    "intuition": "Empirical bearing spacing limit when shaft carries external pulleys, gears, or sprockets.",
    "trap": "Mixed units: D in INCHES → L in FEET."
  },
  "md-shf-vert-shear": {
    "intuition": "General Jourawski shear formula; peaks at neutral axis: τmax = 4V/(3A) for solid circle and 3V/(2A) for rectangle.",
    "trap": "Transverse shear is MAX at the neutral axis and ZERO at the outer fibers (opposite of bending)."
  },
  "md-shf-crit-single": {
    "intuition": "First whirling resonance speed of a light shaft carrying a single concentrated rotor mass.",
    "trap": "Convert ωc (rad/s) to RPM by multiplying by 30/π (or use Nc ≈ 187.7 / √δ_in rpm)."
  },
  "md-shf-fn": {
    "intuition": "Natural lateral vibration frequency in cycles per second (multiply by 60 for critical RPM).",
    "trap": "Match stiffness units to mass units (N/m & kg, or lb/in. & lb·s²/in.)."
  },
  "md-shf-rayleigh": {
    "intuition": "Energy method for shafts carrying multiple disks/gears; slightly overestimates the true first critical speed.",
    "trap": "Use total static deflections δi caused by ALL masses acting simultaneously (can use Wi in place of mi)."
  },
  "md-shf-dunkerley": {
    "intuition": "Combines individual critical speeds (including shaft self-weight); gives a conservative lower bound.",
    "trap": "Works identically with Nc (rpm) or fn (Hz) in place of ωc."
  },
  "md-shf-tors-axial": {
    "intuition": "Principal stress equation for propeller or thrust shafts carrying axial load plus torque.",
    "trap": "Use negative σ if axial load is compressive (find max compressive stress with −√)."
  },
  "md-shf-eq-str": {
    "intuition": "Equates section modulus Z (or Zp) of a solid shaft and hollow shaft made of the same material.",
    "trap": "Equivalent to D³ = Do³(1 − C⁴) where C = Di / Do."
  },
  "md-shf-wt-saved": {
    "intuition": "Compares cross-sectional areas (same material & length) when replacing a solid shaft with a hollow one.",
    "trap": "All diameters are SQUARED because weight is proportional to cross-sectional area πD²/4."
  },
  "md-shf-halfwt-do": {
    "intuition": "Exact outside diameter for a hollow shaft having the same torsional strength at HALF the weight of a solid shaft.",
    "trap": "1 + √2 over 2 ≈ 1.2071 D (about 21% larger outside diameter)."
  },
  "md-shf-halfwt-di": {
    "intuition": "Follows directly from requiring hollow area (Do² − Di²) = 0.5 D² (50% weight reduction).",
    "trap": "Compute Do = 1.2071 D first, then solve for Di."
  },
  "md-key-saddle-t": {
    "intuition": "Hollow or flat saddle key relies purely on friction (length L = 1.5D–3D hollow, D–1.5D flat).",
    "trap": "Low torque capacity — suitable only for light duty."
  },
  "md-key-square-prop": {
    "intuition": "Standard square key sizing (typical hub/key length L = 1.5D).",
    "trap": "Half the thickness (t/2 = D/8) sits inside the shaft keyway and half inside the hub."
  },
  "md-key-rect-t": {
    "intuition": "Flatter than a square key (b > t, L = 1.5D to 3D) to reduce shaft weakening while keeping shear width.",
    "trap": "Check crushing stress closely since t/2 is smaller than in a square key."
  },
  "md-key-gib-h": {
    "intuition": "Tapered sunk key with a protruding gib head for easy extraction (L = 1.5D to 3D).",
    "trap": "Avoid exposed spinning gib heads near operators (safety hazard)."
  },
  "md-key-woodruff-b": {
    "intuition": "Semicircular self-aligning key commonly used on tapered automotive/machine shafts.",
    "trap": "Deep circular keyseat weakens the shaft more than a standard shallow flat keyway."
  },
  "md-key-len-std": {
    "intuition": "Standard empirical starting length for square keys and splines when hub length is not specified.",
    "trap": "Always verify that L meets BOTH the shear stress and crushing stress length requirements."
  },
  "md-key-torque": {
    "intuition": "Converts shaft torque into the shearing/crushing force acting at radius D/2.",
    "trap": "Solve as F = 2T / D before checking key shear and compression."
  },
  "md-key-shear": {
    "intuition": "Equation 1 for key sizing: shearing across the horizontal width × length plane.",
    "trap": "Compute required length from BOTH shear and crushing — always pick the LONGER length."
  },
  "md-key-crush": {
    "intuition": "Equation 2 for key sizing: bearing acts only on the half-height (t/2) embedded in shaft or hub.",
    "trap": "Do not forget the ½ factor on t — crushing acts over half the key thickness."
  },
  "md-key-moore": {
    "intuition": "Estimates how much a standard milled keyway reduces shaft elastic strength.",
    "trap": "h is the depth CUT INTO THE SHAFT (t/2), not the full thickness t of the key."
  },
  "md-key-same-mat": {
    "intuition": "Minimum length so a key made of the same material as the shaft matches the keyed shaft’s torque capacity.",
    "trap": "With a standard square key (b = D/4) and 25% shaft keyway loss, L ≈ (π/4)(0.75)D·2 ≈ 1.18D (often rounded to 1.2D)."
  },
  "md-key-allow-ss": {
    "intuition": "Allowable shear design stress for key sizing.",
    "trap": "If Sys is not given, estimate Sys = 0.5 Sy (Tresca) or 0.577 Sy (von Mises)."
  },
  "md-key-allow-sc": {
    "intuition": "Use the compressive yield strength of the WEAKEST of the three contacting parts (shaft, key, or hub).",
    "trap": "Cast-iron hubs often govern crushing even when shaft and key are strong steel."
  },
  "md-key-pulley-force": {
    "intuition": "Torque equilibrium equating rim torque to key torque.",
    "trap": "Because Rs ≪ Rp, the force F on the key is much larger than the belt pull Fp."
  },
  "md-key-fric": {
    "intuition": "Friction acts on both opposite bearing faces of the key (factor of 2).",
    "trap": "Applies while the key is under load F."
  },
  "md-key-shaft-75": {
    "intuition": "Standard ASME 25% strength reduction factor applied to a shaft weakened by a keyseat.",
    "trap": "Equating keyed shaft torque to key shear torque with w = D/4 yields L ≈ 1.2 D."
  },
  "md-spl-torque-f": {
    "intuition": "Resultant tangential spline force acts at the mean pitch radius Rm = (D + d)/4.",
    "trap": "Use mean diameter Dm, NOT major diameter D."
  },
  "md-spl-torque-p": {
    "intuition": "Combines bearing force F = pA with mean moment arm Rm.",
    "trap": "For SAE sliding splines under load, standard allowable pressure is P = 1000 psi."
  },
  "md-spl-pressure": {
    "intuition": "Check P ≤ 1000 psi when axial sliding occurs under load to prevent galling.",
    "trap": "Higher permissible pressures apply for permanent (non-sliding) fits."
  },
  "md-spl-area": {
    "intuition": "Each spline tooth has radial height h = (D − d)/2, giving area h·L per tooth times nt teeth.",
    "trap": "Designation format is nt × d × D (e.g. 8 × 52 × 56)."
  },
  "md-spl-root": {
    "intuition": "Connects major diameter D, minor diameter d, and single-tooth radial depth h.",
    "trap": "Subtract 2h (both sides of diameter), not 1h."
  },
  "md-spl-rm": {
    "intuition": "Equivalent to (D + d)/4 — midpoint along the radial bearing flank of each tooth.",
    "trap": "Always multiply total spline force F by Rm (not D/2) to get torque."
  },
  "md-spl-shear": {
    "intuition": "Direct shear check across the root width b of all nt splines.",
    "trap": "Bearing pressure (crushing) usually governs before tooth root shear."
  },
  "md-spl-crush": {
    "intuition": "Equivalent to bearing pressure p = F / A with A = nt·h·L.",
    "trap": "If unequal load sharing is specified, apply a 1.1 load factor (or 75% effective teeth)."
  },
  "md-spl-sae-k": {
    "intuition": "Fast table-driven SAE spline torque rating (Fit A permanent, Fit B slide no-load, Fit C slide under load).",
    "trap": "Scale linearly if permissible pressure differs from 1000 psi (multiply by p / 1000)."
  },
  "md-spl-ts": {
    "intuition": "Applies a 10% overload multiplier (1.1) to account for machining tolerances and unequal load sharing among teeth.",
    "trap": "Only include the 1.1 factor when evaluating individual-tooth capacity under unequal load distribution."
  }
}
  });
})();
