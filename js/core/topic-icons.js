// The small picture on every topic card. All are drawn on a 40 x 40 grid with one line width,
// so they look like one set. [color, drawing]
window.TopicIcons = (() => {
  const f = (n) => +n.toFixed(2);
  const p = (d, w) => `<path d="${d}"${w ? ` stroke-width="${w}"` : ''}/>`;
  const dash = (d) => `<path d="${d}" stroke-width="1.5" stroke-dasharray="2.6 3"/>`;
  const fill = (d) => `<path d="${d}" fill="currentColor" fill-opacity="0.22" stroke="none"/>`;
  const dot = (x, y, r = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
  const circle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const ell = (x, y, a, b) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`;
  const old = (d) => `<path d="${d}" transform="translate(-1.5 -1)scale(1.52)" stroke-width="1.32"/>`;
  const arrow = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1); const h = (t) => `${f(x2 - 5 * Math.cos(a + t))} ${f(y2 - 5 * Math.sin(a + t))}`;
    return p(`M${x1} ${y1}L${x2} ${y2}M${h(0.6)}L${x2} ${y2}L${h(-0.6)}`);
  };
  // n teeth between the root circle and the tip circle; turn is in degrees
  const gear = (cx, cy, tip, root, n, turn = 0) => {
    const at = (r, a) => `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`; const s = (2 * Math.PI) / n; const P = [];
    for (let i = 0; i < n; i++) { const a = i * s + (turn * Math.PI) / 180; P.push(at(root, a - s * 0.3), at(tip, a - s * 0.17), at(tip, a + s * 0.17), at(root, a + s * 0.3)); }
    return p(`M${P.join('L')}z`);
  };
  const around = (n, fn) => Array.from({ length: n }, (_, i) => fn((i * 2 * Math.PI) / n)).join('');
  const ring = (n, r, ball) => around(n, (a) => circle(f(20 + r * Math.sin(a)), f(20 - r * Math.cos(a)), ball));
  const rays = (n, r1, r2) => around(n, (a) => p(`M${f(20 + r1 * Math.sin(a))} ${f(20 - r1 * Math.cos(a))}L${f(20 + r2 * Math.sin(a))} ${f(20 - r2 * Math.cos(a))}`));
  // two pulleys and the belt that touches both
  const belt = (x1, y1, r1, x2, y2, r2) => {
    const d = Math.hypot(x2 - x1, y2 - y1); const a = Math.atan2(y2 - y1, x2 - x1); const b = Math.acos((r1 - r2) / d);
    const at = (x, y, r, t) => `${f(x + r * Math.cos(t))} ${f(y + r * Math.sin(t))}`;
    return circle(x1, y1, r1) + circle(x2, y2, r2) + p([a + b, a - b].map((t) => `M${at(x1, y1, r1, t)}L${at(x2, y2, r2, t)}`).join(''));
  };

  const ICONS = {
    // Math
    'algebra': ['rose', `<text x="20" y="27" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="19" fill="currentColor" stroke="none">x²</text>`],
    'worded': ['amber', p('M9 6h22v28H9z M14 12.5h12 M14 18h12') + p('M17.5 25c0-3 5-3 5 0 0 1.8-2.5 1.6-2.5 3.6') + dot(20, 31, 1.1)],
    'progressions': ['amber', p('M7 31L33 9') + dot(7, 31) + dot(15.7, 23.7) + dot(24.3, 16.3) + dot(33, 9)],
    'prob-stat': ['emerald', p('M7 23h6v10H7z M17 9h6v24h-6z M27 16h6v17h-6z')],
    'matrices': ['sky', p('M12 7H7v26h5 M28 7h5v26h-5') + dot(15, 14.5) + dot(25, 14.5) + dot(15, 25.5) + dot(25, 25.5)],
    'complex-vectors': ['indigo', p('M8 6v26h26') + arrow(8, 32, 29, 12) + dash('M29 12v20')],
    'trigonometry': ['indigo', p('M6 32h28V9z M28.5 32v-5.5H34') + p('M16 32a10 10 0 0 0-2.3-6.4')],
    'polygons': ['violet', p('M20 6l12.1 7v14L20 34 7.9 27V13z')],
    'triangles': ['indigo', p('M15 7L5 32h30z M15 27.5h4.5V32') + dash('M15 9v22')],
    'circles': ['mint', circle(20, 20, 14) + p('M20 20l10-9.8') + dot(20, 20)],
    'quadrilaterals': ['amber', p('M12 10h23l-7 20H5z')],
    'prisms-cylinders': ['sky', p('M8 10v20c0 5.6 24 5.6 24 0V10') + ell(20, 10, 12, 4.2) + dash('M8 30c0-5.6 24-5.6 24 0')],
    'pyramids-cones': ['rose', p('M20 5L7 29.5c1 6 25 6 26 0z') + dash('M7 29.5c1.5-5 24.5-5 26 0')],
    'spheres': ['mint', circle(20, 20, 14) + p('M6 20c0 6.5 28 6.5 28 0') + dash('M6 20c0-6.5 28-6.5 28 0')],
    'solids-general': ['indigo', ell(20, 20, 15, 10) + p('M12.5 18c3.5 5 11.5 5 15 0 M14.7 20.3c3-3 7.6-3 10.6 0')],
    'analytic-geom': ['emerald', p('M8 6v26h26') + p('M12 29L33 10') + dot(16.5, 25) + dot(28, 14.5)],
    'conics': ['emerald', p('M4 20h32 M20 6v28', 1.3) + ell(20, 20, 14, 8.5) + dot(9, 20) + dot(31, 20)],
    'diff-calc': ['rose', p('M6 32C20 32 28 22 32 6') + p('M13.3 35L32.5 14.6', 1.5) + dot(23.3, 24.4)],
    'int-calc-de': ['amber', fill('M14 32V17.2Q19.5 11.2 27 11.2V32z') + p('M7 6v26h27 M9 24Q18 8 33 12.5 M14 32V17.2 M27 32V11.2')],
    'de-laplace': ['rose', p('M5 20h30', 1.3) + p('M5 20c2.5-18 6.5-18 9 0s5.5 12.5 7.5 0 5-9 6.7 0 4 5.5 6 0')],
    'econ-interest': ['emerald', p('M6 31l9-9 6 5L32.5 11') + p('M24.5 10.5H33V19')],
    'econ-annuities': ['indigo', p('M5 11h30') + [10, 20, 30].map((x) => arrow(x, 11, x, 30)).join('')],
    'econ-depreciation': ['rose', p('M7 6v26h27') + p('M7 11h6.5v5H20v5h6.5v5H33')],
    'econ-eval': ['amber', p('M5 9h30v20H5z M11 15.5h14 M11 21.5h8') + `<circle cx="28" cy="25" r="4" fill="currentColor"/>` + p('M26 28.5V35l2-1.6 2 1.6v-6.5')],
    'sci-statics': ['indigo', p('M4 29h32 M15 14h15v15H15z') + arrow(4, 21.5, 14, 21.5) + arrow(30, 34, 17, 34)],
    'sci-dynamics': ['rose', p('M4 33h32') + dash('M6 33Q20-5 34 33') + `<circle cx="20" cy="14" r="3.4" fill="currentColor"/>` + arrow(23.5, 14, 35, 14)],
    'sci-thermo-ee': ['amber', p('M4 20h6l2-7 4 14 4-14 4 14 4-14 2 7h6')],
    'sci-fluids-shop': ['emerald', p('M4 9h8c5 0 4 6.5 8 6.5S23 9 28 9h8 M4 31h8c5 0 4-6.5 8-6.5s3 6.5 8 6.5h8') + arrow(5, 20, 34, 20)],
    'sci-strength': ['violet', p('M7 18Q20 31 33 18 M7 18l-3.5 8h7z M33 18l-3.5 8h7z') + arrow(20, 5, 20, 22) + p('M3 30h8 M29 30h8', 1.5)],
    'sci-shop': ['mint', gear(20, 20, 15, 11, 8) + circle(20, 20, 4)],
    // Calculator techniques
    'calc-exam': ['indigo', [9, 20, 31].map((y) => circle(9.5, y, 3.2) + p(`M18 ${y}h16`)).join('') + dot(9.5, 20, 3.2)],
    'calc-seq': ['amber', p('M29 11V7H11l10 13-10 13h18v-4')],
    'calc-stat': ['rose', p('M7 6v26h27 M11 27.5L33 10') + dot(13, 22) + dot(18.5, 24.5) + dot(23, 14.5) + dot(29, 16.5)],
    'calc-solve': ['mint', p('M7 13l11 14 M18 13L7 27 M24 16.5h10 M24 23.5h10')],
    'calc-calculus': ['violet', p('M27 10.5C26.5 5 21 5 20.5 11.5l-1 17C19 35 13.5 35 13 29.5')],
    'calc-geom': ['sky', p('M20 6l15 26H5z') + circle(20, 23.34, 8.66)],
    'calc-matrix': ['indigo', p('M12 7H7v26h5 M28 7h5v26h-5') + arrow(13.5, 26.5, 26, 13.5)],
    'calc-complex': ['amber', arrow(7, 32, 25, 32) + arrow(7, 32, 14, 12) + arrow(7, 32, 32, 12) + dash('M14 12h18 M25 32l7-20')],
    'calc-data': ['mint', fill('M26.5 20.5C28.5 26 30.5 30 35 31H26.5z') + p('M4 32h32') + p('M5 30.5c8 0 9-22 15-22s7 22 15 22')],
    'calc-money': ['rose', circle(20, 20, 14.5) + p('M16 29V11.5h5a5 5 0 0 1 0 10h-5') + p('M12.5 14.8h16 M12.5 18.2h16', 1.5)],
    'calc-machine': ['sky', gear(20, 20, 15, 11, 8) + circle(20, 20, 4)],
    // Machine Design
    'md-materials': ['indigo', p('M7 6v26h27') + p('M7 32l5.5-15.5c.8-2 1.8 1.5 3.5.5C20 13.5 27 7.5 32 14') + p('M30 12l4 4 M34 12l-4 4', 1.6)],
    'md-strength': ['rose', p('M12 13.5h16v13H12z') + arrow(12, 20, 3.5, 20) + arrow(28, 20, 36.5, 20)],
    'md-columns': ['mint', arrow(20, 2.5, 20, 9) + p('M12 10h16 M12 34h16 M20 10Q31 22 20 34') + dash('M20 12v20')],
    'md-mechanics': ['mint', arrow(7, 32, 32, 9) + dash('M7 32h25 M32 32V10') + p('M16.5 32a9.5 9.5 0 0 0-2.5-6.4', 1.5)],
    'md-simple-machines': ['amber', p('M4 33h32V13z') + `<path transform="translate(20 23)rotate(-32)" d="M-5.5 0V-8.5H5.5V0z"/>`],
    'md-theory-machines': ['sky', circle(11.5, 22, 8.5) + p('M11.5 22L17 15.5 L30 22') + p('M25.5 17.5h9v9h-9z') + p('M22 29h15', 1.4) + dot(11.5, 22, 1.7) + dot(17, 15.5, 1.7) + dot(30, 22, 1.7)],
    'md-failure': ['rose', p('M4 20h32 M20 4v32', 1.3) + `<ellipse cx="20" cy="20" rx="15" ry="8" transform="rotate(-45 20 20)"/>` + dot(26, 14)],
    'md-shafting': ['indigo', p('M8 14h18 M8 26h18') + ell(8, 20, 3, 6) + p('M26 14a3 6 0 0 1 0 12') + p('M31.5 9.5c5 5.5 5 15.5 0 21 M31 25.5v5.5h5.5')],
    'md-keys-splines': ['emerald', circle(20, 21, 14) + p('M23.5 13.2A8.5 8.5 0 1 1 16.5 13.2 M16.5 9h7v8h-7z')],
    'md-couplings-pins': ['indigo', p('M4 16.5h9v7H4z M27 16.5h9v7h-9z M13 7h7v26h-7z M20 7h7v26h-7z') + p('M10.5 11.5h19 M10.5 28.5h19')],
    'md-clutches': ['amber', p('M4 20h8 M12 7h5v26h-5z M24 7h5v26h-5z M29 20h7') + `<path d="M17 7.5h3.2v25H17z" fill="currentColor" stroke="none"/>`],
    'md-brakes': ['rose', circle(18, 26, 9) + p('M12.5 9.5h11V17a11 11 0 0 0-11 0z M4 9.5h31') + arrow(33, 1.5, 33, 8.5) + dot(4.5, 9.5, 2) + dot(18, 26, 1.8)],
    'md-bearings': ['mint', circle(20, 20, 15) + circle(20, 20, 6) + ring(8, 10.5, 2.3)],
    'md-spur-gears': ['indigo', gear(20, 20, 15.5, 12, 12) + circle(20, 20, 4.5) + p('M18.5 15.7v-2.2h3v2.2', 1.5)],
    'md-helical-gears': ['sky', p('M8 9h24v22H8z M4 20h4 M32 20h4') + p('M8 20l5-11 M10.5 31l10-22 M18 31l10-22 M25.5 31L32 16.5')],
    'md-bevel-gears': ['amber', p('M22 11.5l7.5-6v22l-7.5-6z M21.5 22l7.5 7.5H5.5L12.5 22z') + p('M29.5 16.5H36 M17 29.5V36') + p('M22 14.5l7.5-3.5 M22 18.5l7.5 3.5 M15.5 22l-3 7.5 M18.5 22l3 7.5', 1.4)],
    'md-worm-gears': ['rose', p('M9 4h22v8.5H9z M4 8.2h5 M31 8.2h5') + p('M11.5 12.5l4-8.5 M17.5 12.5l4-8.5 M23.5 12.5l4-8.5') + gear(20, 26, 10.8, 8.2, 12, 15) + circle(20, 26, 2.8)],
    'md-gear-trains': ['emerald', gear(13.3, 26.7, 9.8, 6.8, 8) + gear(26.7, 13.3, 9.8, 6.8, 8, 22.5) + dot(13.3, 26.7) + dot(26.7, 13.3)],
    'md-flywheels': ['indigo', circle(20, 20, 15) + circle(20, 20, 11) + circle(20, 20, 3) + p('M20 9v8 M20 23v8 M9 20h8 M23 20h8')],
    'md-springs': ['emerald', p('M11 5.5h18 M11 34.5h18') + p('M20 5.5c12 0 12 6-.5 6.5S8 16 20 17.5s12.5 4-.5 5.5S8 27.5 20 28.5 26 34 20 34.5')],
    'md-belts': ['amber', belt(10.5, 25, 6, 27.5, 16.5, 9) + dot(10.5, 25) + dot(27.5, 16.5)],
    'md-roller-chains': ['sky', p('M8.5 14h9a6 6 0 0 1 0 12h-9a6 6 0 0 1 0-12z M31.5 14h-6 M31.5 26h-6 M31.5 14a6 6 0 0 1 0 12') + circle(8.5, 20, 2.2) + circle(17.5, 20, 2.2) + circle(31.5, 20, 2.2) + p('M19.7 20h9.6')],
    'md-pressure-vessels': ['rose', p('M12 13h16a8.5 8.5 0 0 1 0 17H12a8.5 8.5 0 0 1 0-17z M20 13V7.5 M16 7.5h8') + dash('M12 14v15 M28 14v15')],
    'md-wire-ropes': ['indigo', circle(20, 12.5, 8) + dot(20, 12.5) + p('M12 12.5V26 M28 12.5V33') + p('M7.5 26h9v8h-9z') + p('M20 4.5V2', 2)],
    'md-screw-fastenings': ['amber', p('M10 6h20v7.5H10z M15 13.5V34h10V13.5') + p('M15 19.5l10-2.5 M15 24.5L25 22 M15 29.5L25 27')],
    'md-riveted-joints': ['emerald', p('M4 14.5h22.5V20H4z M13.5 20H36v5.5H13.5z') + `<path d="M14.5 14.5a5.5 5.5 0 0 1 11 0z M14.5 25.5a5.5 5.5 0 0 0 11 0z M17.5 14h5v12h-5z" fill="currentColor"/>`],
    'md-welded-joints': ['rose', p('M4 24h32v8H4z M16 7h8v17h-8z') + `<path d="M16 24H9.5L16 17z M24 24h6.5L24 17z" fill="currentColor"/>`],
    'md-machine-shop': ['sky', p('M4 8h6v22H4z M10 13h22v11H10z') + dash('M10 18.5h26') + p('M23 24.5l6 5V37h-8v-7.5z')],
    // Power Plant
    'pp-thermo': ['indigo', old('M14 4c3 4 6 6.8 6 11a6 6 0 1 1-12 0c0-2.4 1.1-4.6 2.5-6.4.4 1.6 1.5 2.4 2.5 2.4C13.6 8.4 13.4 6.2 14 4z')],
    'pp-fluids': ['sky', [12, 20, 28].map((y) => p(`M5 ${y}c3.3-4.5 6.7-4.5 10 0s6.7 4.5 10 0 6.7-4.5 10 0`)).join('')],
    'pp-gas-cycles': ['amber', p('M7 6v26h27') + p('M12.5 21V9Q16 21.5 31 23.5v4.5Q17 27 12.5 21z')],
    'pp-fuels': ['rose', old('M14 4s7 7.8 7 12.5a7 7 0 0 1-14 0C7 11.8 14 4 14 4z M11 18a3 3 0 0 0 3.2 2.6')],
    'pp-diesel': ['amber', p('M8 4v21 M32 4v21') + p('M11 8h18v10H11z M11 11.5h18') + p('M20 15l6 13.5') + circle(20, 31, 6) + dot(20, 15, 1.7) + dot(25, 28, 1.7)],
    'pp-gas-turbine': ['indigo', p('M5 9l12 5v12L5 31z M23 14l12-6v24l-12-6z M17 20h6') + p('M14 9.5V5h12v5', 1.7)],
    'pp-combined': ['mint', p('M5 10l11-5v14L5 14z M24 25l11-5v14l-11-5z') + p('M16 12h13.5') + arrow(29.5, 12, 29.5, 20.5) + p('M24 27H11.5V20', 1.7)],
    'pp-steam': ['rose', p('M11 12h14a7 7 0 0 1 0 15H11a7 7 0 0 1 0-15z') + p('M5 20c2.2-1.8 4.3-1.8 6.5 0s4.3 1.8 6.5 0 4.3-1.8 6.5 0 4.3 1.8 6.5 0', 1.6) + p('M18 12V6') + arrow(18, 6, 34, 6) + [11, 18, 25].map((x) => p(`M${x} 36c-2.3-2 1.5-3 0-5.5 3.2 1.5 2.6 4.5 0 5.5z`, 1.5)).join('')],
    'pp-geothermal': ['emerald', p('M4 17h12 M24 17h12 M16 17v10 M24 17v10') + p('M4 33c2.7-3.5 5.3-3.5 8 0s5.3 3.5 8 0 5.3-3.5 8 0 5.3 3.5 8 0') + [16.5, 23.5].map((x) => p(`M${x} 12.5c-2.5-3 2.5-4.5 0-7.5`)).join('')],
    'pp-nuclear': ['violet', [0, 60, 120].map((a) => `<ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(${a} 20 20)"/>`).join('') + dot(20, 20, 2.6)],
    'pp-hydro': ['sky', p('M14 7h5l8 25H14z') + p('M3 12c1.8-2 3.7-2 5.5 0s3.7 2 5.5 0 M3 32h34 M14 26h16') + p('M26 26c4 0 7 1.5 8.5 6')],
    'pp-solar': ['amber', circle(20, 20, 6.5) + rays(8, 10.5, 15)],
    'pp-wind': ['mint', [0, 120, 240].map((a) => `<path transform="rotate(${a} 20 15)" d="M20 13C16.8 9.5 17.5 5.5 20 2c2.5 3.5 1.5 7.5 0 11z"/>`).join('') + p('M20 17v18 M14 35h12') + dot(20, 15, 1.8)],
    'pp-foundation': ['indigo', p('M12 7h16v8H12z M28 11h5 M9 15h22v4H9z M9 19L5 32h30l-4-13') + p('M2.5 27h4 M33.5 27h4', 1.5)],
    'pp-chimney': ['rose', p('M16 14h8l4 21H12z M14.7 21h10.6') + p('M20 10c-3-1.5-2.5-5 1-4.5 1-3.5 7-3 6.5 1 3.5.5 3 4-.5 4')],
    'pp-var-load': ['violet', p('M7 6v26h27') + p('M7 26h6v-7h6v-9h6v6h6v16')],
    'pp-heat-transfer': ['indigo', p('M15 5h10v30H15z M4 10h11l10 20h11') + arrow(4, 23, 12, 23) + arrow(28, 16, 36, 16)],
    'pp-pumps': ['sky', p('M19 9h15v7h-5.5 M19 9A11 11 0 1 0 28.5 16') + circle(18, 20.3, 3.2) + p('M12 30.5L9 35h18.5l-3-4.7')],
    'pp-compressors': ['amber', p('M7 6l26 8v12L7 34z M3 20h4 M33 20h4') + arrow(13, 20, 26, 20)],
    'pp-fans': ['mint', circle(20, 20, 15) + [0, 120, 240].map((a) => `<path transform="rotate(${a} 20 20)" d="M20 17.5C14.5 15 15 8.5 20.5 8.5c4.5 0 4.5 6-.5 9z"/>`).join('') + dot(20, 20, 2.4)],
    'pp-refrigeration': ['sky', [0, 60, 120, 180, 240, 300].map((a) => `<path transform="rotate(${a} 20 20)" d="M20 20V5 M15.8 7.2l4.2 4 4.2-4"/>`).join('')],
    'pp-aircon': ['emerald', p('M5 32h29V6') + p('M6 31C19 29.5 28 21 33.5 7') + p('M8.5 32C21 31 29 26.5 34 19', 1.4)],
    'pp-cooling-tower': ['mint', p('M12 12h16c-2.5 8-1.5 14 3 22H9c4.5-8 5.5-14 3-22z') + p('M15.5 8c-2-2.2 2-3.3 0-5.5 M24.5 8c-2-2.2 2-3.3 0-5.5', 1.7)],
    'pp-evaporators': ['amber', p('M9 13h22v20H9z') + p('M9 22c1.8-1.8 3.7-1.8 5.5 0s3.7 1.8 5.5 0 3.7-1.8 5.5 0 3.7 1.8 5.5 0') + arrow(20, 13, 20, 3.5) + p('M14 28.5h12', 1.6)],
    'pp-dryers': ['rose', [9, 16.5].map((y) => p(`M4 ${y}c2.8-3 5.6-3 8.5 0s5.6 3 8.5 0 5.6-3 8.5 0`)).join('') + p('M30 21s5 5.6 5 8.8a5 5 0 0 1-10 0C25 26.6 30 21 30 21z') + p('M5 27h14 M5 33h14')],
    'pp-piping': ['violet', p('M9 9h11a11 11 0 0 1 11 11v11 M9 18h10a3 3 0 0 1 3 3v10') + p('M7 5.5v16 M18.5 32.5h16')],
    'pp-mat-handling': ['indigo', belt(8, 29, 4.5, 31, 17, 4.5) + `<path transform="translate(17.8 18.9)rotate(-27.5)" d="M-4.5 0v-9h9v9z"/>` + dot(8, 29, 1.4) + dot(31, 17, 1.4)],
    'pp-ac-dc': ['amber', circle(20, 20, 12) + p('M3 20h5 M32 20h5') + p('M15 25v-10l5 6.5 5-6.5v10')]
  };
  return {
    get: (id) => {
      const [tint, art] = ICONS[id] || ['indigo', ''];
      return { tint: `tint-${tint}`, svg: `<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg>` };
    }
  };
})();
