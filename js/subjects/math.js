(() => {
  if (!window.FormulaRegistry) return;

  // Active Subject: Mathematics (MESL Core + Geometry & Mensuration)
  window.FormulaRegistry.registerSubject({
    id: 'math',
    name: 'Math',
    shortName: 'Math',
    status: 'active',
    // Same order as the MESL formula cheat sheet
    topics: [
      { id: 'algebra',          name: 'Algebra',                           group: 'Algebra & Trig' },
      { id: 'worded',           name: 'Worded Problems',                   group: 'Algebra & Trig' },
      { id: 'progressions',     name: 'Progressions & Series',             group: 'Algebra & Trig' },
      { id: 'prob-stat',        name: 'Prob & Stat',                       group: 'Algebra & Trig' },
      { id: 'matrices',         name: 'Matrices & Determinants',           group: 'Algebra & Trig' },
      { id: 'complex-vectors',  name: 'Complex & Vectors',                group: 'Algebra & Trig' },
      { id: 'trigonometry',     name: 'Trigonometry',                      group: 'Algebra & Trig' },
      { id: 'polygons',         name: 'Polygons',                          group: '2D Plane Geometry' },
      { id: 'triangles',        name: 'Triangles',                         group: '2D Plane Geometry' },
      { id: 'circles',          name: 'Circles & Curves',                  group: '2D Plane Geometry' },
      { id: 'quadrilaterals',   name: 'Quadrilaterals',                    group: '2D Plane Geometry' },
      { id: 'prisms-cylinders', name: 'Prisms & Cylinders',                group: '3D Solid Mensuration' },
      { id: 'pyramids-cones',   name: 'Pyramids & Cones',                  group: '3D Solid Mensuration' },
      { id: 'spheres',          name: 'Spheres',                           group: '3D Solid Mensuration' },
      { id: 'solids-general',   name: 'Torus & General 3D',                group: '3D Solid Mensuration' },
      { id: 'analytic-geom',    name: 'Analytic Geometry I',               group: 'Analytic & Calculus' },
      { id: 'conics',           name: 'Analytic Geometry II',              group: 'Analytic & Calculus' },
      { id: 'diff-calc',        name: 'Diff Calculus',                     group: 'Analytic & Calculus' },
      { id: 'int-calc-de',      name: 'Integral Calculus',                 group: 'Analytic & Calculus' },
      { id: 'de-laplace',       name: 'Diff Equations & Laplace',          group: 'Analytic & Calculus' },
      { id: 'econ-interest',    name: 'Interest & Discount',               group: 'Engineering Economics' },
      { id: 'econ-annuities',   name: 'Annuities & Gradient',              group: 'Engineering Economics' },
      { id: 'econ-depreciation', name: 'Depreciation',                      group: 'Engineering Economics' },
      { id: 'econ-eval',        name: 'Bonds & Evaluation',                group: 'Engineering Economics' },
      { id: 'sci-statics',      name: 'Statics & Friction',                group: 'Engineering Sciences' },
      { id: 'sci-dynamics',     name: 'Dynamics & Energy',                 group: 'Engineering Sciences' },
      { id: 'sci-thermo-ee',    name: 'Heat, Electricity & Physics',       group: 'Engineering Sciences' },
      { id: 'sci-fluids-shop',  name: 'Fluid Mechanics',                   group: 'Engineering Sciences' },
      { id: 'sci-strength',     name: 'Strength of Materials',             group: 'Engineering Sciences' },
      { id: 'sci-shop',         name: 'Machine Elements & Shop',           group: 'Engineering Sciences' }
    ]
  });

  // MESL Subject Slots (Eng Econ activates Step 3, Eng Sciences activates Step 4)

  // Per-formula topic tags & shaded measure type:
  // measure: 'area' | 'perimeter' | 'length' | 'angle' | 'volume' | 'surface-area' | 'lateral-area'
  window.FormulaRegistry.registerMeta({
    // 2D Plane Geometry
    'triangle-area':        { subject: 'math', topics: ['triangles'],            measure: 'area' },
        'heron':                { subject: 'math', topics: ['triangles'],            measure: 'area' },
    'triangle-semiperimeter':{ subject: 'math', topics: ['triangles'],           measure: 'perimeter' },
    'triangle-sas':         { subject: 'math', topics: ['triangles'],            measure: 'area' },
    'equilateral-triangle': { subject: 'math', topics: ['triangles'],            measure: 'area' },
    'pythagorean':          { subject: 'math', topics: ['triangles'],            measure: 'length' },
    'triangle-inradius':    { subject: 'math', topics: ['triangles', 'circles'], measure: 'length' },
    'triangle-circumradius':{ subject: 'math', topics: ['triangles', 'circles'], measure: 'length' },
    'law-of-sines':         { subject: 'math', topics: ['triangles', 'trigonometry'],            measure: 'length' },
    'law-of-cosines':       { subject: 'math', topics: ['triangles', 'trigonometry'],            measure: 'length' },

    'rectangle':            { subject: 'math', topics: ['quadrilaterals'],       measure: 'area' },
    'square':               { subject: 'math', topics: ['quadrilaterals'],       measure: 'area' },
    'parallelogram':        { subject: 'math', topics: ['quadrilaterals'],       measure: 'area' },
    'trapezoid':            { subject: 'math', topics: ['quadrilaterals'],       measure: 'area' },
    'rhombus':              { subject: 'math', topics: ['quadrilaterals'],       measure: 'area' },

    'regular-polygon':      { subject: 'math', topics: ['polygons'],             measure: 'area' },
    'polygon-angles':       { subject: 'math', topics: ['polygons'],             measure: 'angle' },

    'circle-area':          { subject: 'math', topics: ['circles'],              measure: 'area' },
    'circle-circumference': { subject: 'math', topics: ['circles'],              measure: 'perimeter' },
    'arc-length':           { subject: 'math', topics: ['circles'],              measure: 'length' },
    'circular-sector':      { subject: 'math', topics: ['circles'],              measure: 'area' },
    'circular-segment':     { subject: 'math', topics: ['circles'],              measure: 'area' },
    'annulus':              { subject: 'math', topics: ['circles'],              measure: 'area' },
    'ellipse':              { subject: 'math', topics: ['circles'],              measure: 'area' },
    'parabolic-segment':    { subject: 'math', topics: ['circles'],              measure: 'area' },

    // 3D Solid Mensuration
    'cube-vol':             { subject: 'math', topics: ['prisms-cylinders'],     measure: 'volume' },
    'cube-sa':              { subject: 'math', topics: ['prisms-cylinders'],     measure: 'surface-area' },
    'rect-prism-vol':       { subject: 'math', topics: ['prisms-cylinders'],     measure: 'volume' },
    'rect-prism-sa':        { subject: 'math', topics: ['prisms-cylinders'],     measure: 'surface-area' },
    'right-prism-vol':      { subject: 'math', topics: ['prisms-cylinders'],     measure: 'volume' },
    'cylinder-vol':         { subject: 'math', topics: ['prisms-cylinders'],     measure: 'volume' },
    'cylinder-sa':          { subject: 'math', topics: ['prisms-cylinders'],     measure: 'surface-area' },
    'hollow-cylinder-vol':  { subject: 'math', topics: ['prisms-cylinders'],     measure: 'volume' },

    'pyramid-vol':          { subject: 'math', topics: ['pyramids-cones'],       measure: 'volume' },
    'cone-vol':             { subject: 'math', topics: ['pyramids-cones'],       measure: 'volume' },
        'cone-sa':              { subject: 'math', topics: ['pyramids-cones'],       measure: 'surface-area' },
    'cone-slant-height':    { subject: 'math', topics: ['pyramids-cones'],       measure: 'length' },
    'frustum-cone-vol':     { subject: 'math', topics: ['pyramids-cones'],       measure: 'volume' },
    'frustum-pyramid-vol':  { subject: 'math', topics: ['pyramids-cones'],       measure: 'volume' },

    'sphere-vol':           { subject: 'math', topics: ['spheres'],              measure: 'volume' },
    'sphere-sa':            { subject: 'math', topics: ['spheres'],              measure: 'surface-area' },
    'spherical-cap-vol':    { subject: 'math', topics: ['spheres'],              measure: 'volume' },
    'hemisphere-vol':       { subject: 'math', topics: ['spheres'],              measure: 'volume' },
    'spherical-zone-sa':    { subject: 'math', topics: ['spheres'],              measure: 'surface-area' },
    'spherical-sector-vol': { subject: 'math', topics: ['spheres'],              measure: 'volume' },
    'spherical-segment-2b': { subject: 'math', topics: ['spheres'],              measure: 'volume' },

    'torus-vol':            { subject: 'math', topics: ['solids-general'],       measure: 'volume' },
    'ellipsoid-vol':        { subject: 'math', topics: ['solids-general'],       measure: 'volume' },
    'prismoidal':           { subject: 'math', topics: ['solids-general'],       measure: 'volume' },
    'pappus-guldinus':      { subject: 'math', topics: ['solids-general'],       measure: 'volume' }
  });

  window.FormulaRegistry.registerSubject({
    id: 'machine-design',
    name: 'Machine Design',
    shortName: 'Machine Design',
    status: 'active',
    topics: [
      {"id":"md-materials","name":"Engineering Materials","group":"Materials & Mechanics"},
      {"id":"md-strength","name":"Strength of Materials","group":"Materials & Mechanics"},
      {"id":"md-columns","name":"Columns","group":"Materials & Mechanics"},
      {"id":"md-mechanics","name":"Engineering Mechanics","group":"Materials & Mechanics"},
      {"id":"md-simple-machines","name":"Simple Machines","group":"Materials & Mechanics"},
      {"id":"md-theory-machines","name":"Theory of Machines","group":"Kinematics & Design Core"},
      {"id":"md-failure","name":"Theories of Failure & Fatigue","group":"Kinematics & Design Core"},
      {"id":"md-shafting","name":"Shafting","group":"Kinematics & Design Core"},
      {"id":"md-keys-splines","name":"Keys & Splines","group":"Kinematics & Design Core"},
      {"id":"md-couplings-pins","name":"Couplings & Pins","group":"Couplings, Friction & Bearings"},
      {"id":"md-clutches","name":"Clutches","group":"Couplings, Friction & Bearings"},
      {"id":"md-brakes","name":"Brakes","group":"Couplings, Friction & Bearings"},
      {"id":"md-bearings","name":"Bearings","group":"Couplings, Friction & Bearings"},
      {"id":"md-spur-gears","name":"Spur Gears","group":"Gears & Gear Trains"},
      {"id":"md-helical-gears","name":"Helical Gears","group":"Gears & Gear Trains"},
      {"id":"md-bevel-gears","name":"Bevel Gears","group":"Gears & Gear Trains"},
      {"id":"md-worm-gears","name":"Worm Gears","group":"Gears & Gear Trains"},
      {"id":"md-gear-trains","name":"Gear Trains","group":"Gears & Gear Trains"},
      {"id":"md-flywheels","name":"Flywheels","group":"Energy, Belts & Vessels"},
      {"id":"md-springs","name":"Springs","group":"Energy, Belts & Vessels"},
      {"id":"md-belts","name":"Belts","group":"Energy, Belts & Vessels"},
      {"id":"md-roller-chains","name":"Roller Chains","group":"Energy, Belts & Vessels"},
      {"id":"md-pressure-vessels","name":"Pressure Vessels","group":"Energy, Belts & Vessels"},
      {"id":"md-wire-ropes","name":"Wire Ropes","group":"Ropes, Fasteners & Shop"},
      {"id":"md-screw-fastenings","name":"Screw Fastenings","group":"Ropes, Fasteners & Shop"},
      {"id":"md-riveted-joints","name":"Riveted Joints","group":"Ropes, Fasteners & Shop"},
      {"id":"md-welded-joints","name":"Welded Joints","group":"Ropes, Fasteners & Shop"},
      {"id":"md-machine-shop","name":"Machine Shop Practice","group":"Ropes, Fasteners & Shop"}
    ]
  });

  window.FormulaRegistry.registerSubject({
    id: 'power-plant',
    name: 'Power Plant',
    shortName: 'Power Plant',
    status: 'active',
    topics: [
      {"id":"pp-thermo","name":"Thermodynamics","group":"Power Plant"},
      {"id":"pp-fluids","name":"Fluid Mechanics","group":"Power Plant"},
      {"id":"pp-gas-cycles","name":"Gas Power Cycles","group":"Power Plant"},
      {"id":"pp-fuels","name":"Fuels & Combustion","group":"Power Plant"},
      {"id":"pp-diesel","name":"Diesel Power Plant","group":"Power Plant"},
      {"id":"pp-gas-turbine","name":"Gas Turbine Plant","group":"Power Plant"},
      {"id":"pp-combined","name":"Combined Gas-Steam Cycle","group":"Power Plant"},
      {"id":"pp-steam","name":"Steam Power Plant","group":"Power Plant"},
      {"id":"pp-geothermal","name":"Geothermal Power Plant","group":"Power Plant"},
      {"id":"pp-nuclear","name":"Nuclear Power Plant","group":"Power Plant"},
      {"id":"pp-hydro","name":"Hydroelectric Plant","group":"Power Plant"},
      {"id":"pp-solar","name":"Solar Power Plant","group":"Power Plant"},
      {"id":"pp-wind","name":"Wind Power Plant","group":"Power Plant"},
      {"id":"pp-foundation","name":"Machine Foundation","group":"Power Plant"},
      {"id":"pp-chimney","name":"Chimney","group":"Power Plant"},
      {"id":"pp-var-load","name":"Variable Load","group":"Power Plant"},
      {"id":"pp-heat-transfer","name":"Heat Transfer","group":"Industrial Plant"},
      {"id":"pp-pumps","name":"Pumps","group":"Industrial Plant"},
      {"id":"pp-compressors","name":"Compressors","group":"Industrial Plant"},
      {"id":"pp-fans","name":"Fans & Blowers","group":"Industrial Plant"},
      {"id":"pp-refrigeration","name":"Refrigeration","group":"Industrial Plant"},
      {"id":"pp-aircon","name":"Airconditioning","group":"Industrial Plant"},
      {"id":"pp-cooling-tower","name":"Cooling Tower","group":"Industrial Plant"},
      {"id":"pp-evaporators","name":"Evaporators","group":"Industrial Plant"},
      {"id":"pp-dryers","name":"Dryers","group":"Industrial Plant"},
      {"id":"pp-piping","name":"Piping Systems","group":"Industrial Plant"},
      {"id":"pp-mat-handling","name":"Materials Handling","group":"Industrial Plant"},
      {"id":"pp-ac-dc","name":"AC & DC Machinery","group":"Industrial Plant"}
    ]
  });
})();