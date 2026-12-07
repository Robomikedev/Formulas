window.ProblemDiagrams = (() => {
  function getPal() {
    const dark = document.documentElement.classList.contains('dark');
    return {
      dark,
      stroke: dark ? '#EDEDED' : '#181818',
      accent: dark ? '#E87452' : '#D45432',
      accentSoft: dark ? 'rgba(232,116,82,0.16)' : 'rgba(212,84,50,0.12)',
      sage: dark ? '#5AC18E' : '#2B7A57',
      sageSoft: dark ? 'rgba(90,193,142,0.16)' : 'rgba(43,122,87,0.12)',
      ochre: dark ? '#E6B14A' : '#B87B14',
      ochreSoft: dark ? 'rgba(230,177,74,0.16)' : 'rgba(184,123,20,0.13)',
      muted: dark ? '#9A9A9A' : '#5E5C56',
      grid: dark ? '#343434' : '#D4CFC5',
      surface: dark ? '#1F1F1F' : '#FFFFFF',
      well: dark ? '#272727' : '#EDEAE2'
    };
  }

  function makeHelpers(id, p) {
    const hid = `pHatch-${id}`;
    const wrap = (inner) => `
      <svg viewBox="0 0 560 400" class="w-full h-full max-w-full max-h-full" role="img" aria-label="${id} diagram">
        <defs>
          <pattern id="${hid}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="10" fill="${p.accentSoft}"/>
            <line x1="0" y1="0" x2="0" y2="10" stroke="${p.accent}" stroke-opacity="0.28" stroke-width="1.5"/>
          </pattern>
          <marker id="arr-${id}-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.accent}"/>
          </marker>
          <marker id="arr-${id}-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.sage}"/>
          </marker>
          <marker id="arr-${id}-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="${p.stroke}"/>
          </marker>
        </defs>
        ${inner}
      </svg>`;

    const txt = (x, y, text, color = p.stroke, size = 16, anchor = 'middle', weight = 700) =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="Space Grotesk, sans-serif">${text}</text>`;

    const mono = (x, y, text, color = p.muted, size = 13, anchor = 'middle', weight = 700) =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace">${text}</text>`;

    const math = (x, y, text, color = p.stroke, size = 22, anchor = 'middle') =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" class="svg-label">${text}</text>`;

    const box = (x, y, w, h, label, opts = {}) => {
      const fill = opts.fill || p.well;
      const border = opts.border || p.stroke;
      const tc = opts.color || p.stroke;
      const sub = opts.sub ? mono(x + w / 2, y + h / 2 + 16, opts.sub, p.muted, 11) : '';
      const ty = opts.sub ? y + h / 2 - 2 : y + h / 2 + 5;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${border}" stroke-width="1.8"/>`
        + txt(x + w / 2, ty, label, tc, opts.size || 14) + sub;
    };

    const arrow = (x1, y1, x2, y2, kind = 'k', width = 2.2, dashed = false) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${kind === 'a' ? p.accent : kind === 's' ? p.sage : p.stroke}" stroke-width="${width}" ${dashed ? 'stroke-dasharray="6 5"' : ''} marker-end="url(#arr-${id}-${kind})"/>`;

    const axes = (ox, oy, x1, x2, y1, y2, lx = 'x', ly = 'y') =>
      `<line x1="${x1}" y1="${oy}" x2="${x2}" y2="${oy}" stroke="${p.muted}" stroke-width="1.6"/>
       <line x1="${ox}" y1="${y1}" x2="${ox}" y2="${y2}" stroke="${p.muted}" stroke-width="1.6"/>`
      + math(x2 - 8, oy - 10, lx, p.muted, 16, 'end')
      + math(ox + 12, y1 + 14, ly, p.muted, 16, 'start');

    const curve = (fn, t0, t1, steps, sx, sy, strokeCol = p.stroke, width = 2.4, dashed = false) => {
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const t = t0 + (t1 - t0) * (i / steps);
        const [x, y] = fn(t);
        const px = sx(x), py = sy(y);
        d += (i === 0 ? 'M' : 'L') + px.toFixed(1) + ',' + py.toFixed(1) + ' ';
      }
      return `<path d="${d}" fill="none" stroke="${strokeCol}" stroke-width="${width}" ${dashed ? 'stroke-dasharray="6 5"' : ''}/>`;
    };

    const cashFlow = (cfg) => {
      const y0 = 215, xL = 70, xR = 490;
      let inner = `<line x1="${xL}" y1="${y0}" x2="${xR}" y2="${y0}" stroke="${p.stroke}" stroke-width="2.2"/>`;
      (cfg.ticks || []).forEach(([frac, lbl]) => {
        const x = xL + frac * (xR - xL);
        inner += `<line x1="${x}" y1="${y0 - 5}" x2="${x}" y2="${y0 + 5}" stroke="${p.stroke}" stroke-width="1.6"/>`;
        inner += mono(x, y0 + 22, lbl, p.muted, 12);
      });
      (cfg.arrows || []).forEach(({ frac, dir, len, label, color, sub }) => {
        const x = xL + frac * (xR - xL);
        const y2 = dir === 'up' ? y0 - len : y0 + len;
        const k = color === 's' ? 's' : color === 'a' ? 'a' : 'k';
        const col = k === 'a' ? p.accent : k === 's' ? p.sage : p.stroke;
        inner += arrow(x, y0, x, y2, k, 2.5);
        if (label) inner += txt(x, dir === 'up' ? y2 - 12 : y2 + 18, label, col, 14);
        if (sub) inner += mono(x, dir === 'up' ? y2 - 28 : y2 + 34, sub, p.muted, 11);
      });
      if (cfg.note) inner += mono(280, 355, cfg.note, p.muted, 12.5);
      return wrap(inner);
    };

    return { hid, wrap, txt, mono, math, box, arrow, axes, curve, cashFlow };
  }

  function buildDiagram(id, p) {
    const h = makeHelpers(id, p);
    const { hid, wrap, txt, mono, math, box, arrow, axes, curve, cashFlow } = h;

    switch (id) {
      // ==================== COMPUTATIONAL (1–45) ====================
      case 'rs1-001': {
        const vals = [9, 11, 23, 35];
        const yBase = 325, scale = 5.6;
        let bars = `<line x1="75" y1="${yBase}" x2="485" y2="${yBase}" stroke="${p.stroke}" stroke-width="2"/>`;
        vals.forEach((v, i) => {
          const x = 115 + i * 95, bh = v * scale, y = yBase - bh;
          bars += `<rect x="${x}" y="${y}" width="54" height="${bh}" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>`;
          bars += mono(x + 27, y - 10, String(v), p.stroke, 14);
          bars += mono(x + 27, yBase + 20, `x${i + 1}`, p.muted, 12);
        });
        const yRms = yBase - 22.11 * scale;
        bars += `<line x1="75" y1="${yRms.toFixed(1)}" x2="485" y2="${yRms.toFixed(1)}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="7 5"/>`;
        bars += mono(480, yRms - 8, 'RMS = 22.11', p.accent, 13, 'end');
        return { label: 'Statistics', color: p.accent, svg: wrap(bars) };
      }

      case 'rs1-002': {
        const sx = x => 210 + x * 95;
        const sy = y => 280 - y * 4.2;
        const f = x => x ** 3 + x ** 5 + Math.sin(x);
        let areaD = `M ${sx(-1)},280 `;
        for (let i = 0; i <= 50; i++) {
          const x = -1 + 3 * (i / 50);
          areaD += `L ${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)} `;
        }
        areaD += `L ${sx(2)},280 Z`;
        return {
          label: 'Definite Integral', color: p.accent,
          svg: wrap(
            `<path d="${areaD}" fill="url(#${hid})" stroke="none"/>` +
            axes(210, 280, 65, 485, 55, 345) +
            curve(x => [x, f(x)], -1.15, 2.05, 60, sx, sy, p.accent, 2.6) +
            `<line x1="${sx(-1)}" y1="274" x2="${sx(-1)}" y2="286" stroke="${p.stroke}" stroke-width="2"/>
             <line x1="${sx(2)}" y1="274" x2="${sx(2)}" y2="286" stroke="${p.stroke}" stroke-width="2"/>` +
            mono(sx(-1), 304, '-1', p.stroke, 13) +
            mono(sx(2), 304, '2', p.stroke, 13) +
            mono(345, 110, 'f(x) = x³ + x⁵ + sin x', p.accent, 13) +
            mono(310, 250, 'Area = 15.21', p.stroke, 13)
          )
        };
      }

      case 'rs1-003':
        return {
          label: 'Algebra Flow', color: p.accent,
          svg: wrap(
            box(35, 165, 80, 64, 'x = ?', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 17 }) +
            arrow(115, 197, 155, 197, 'k') +
            box(157, 165, 84, 64, '× 2', { sub: 'double' }) +
            arrow(241, 197, 281, 197, 'k') +
            box(283, 165, 84, 64, '− 6', { sub: 'subtract' }) +
            arrow(367, 197, 407, 197, 'k') +
            box(409, 165, 115, 64, '÷ 2 → 20', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
            mono(280, 285, 'Reverse: 20 × 2 + 6 ÷ 2 = 23', p.muted, 13)
          )
        };

      case 'rs1-004':
        return {
          label: 'Cash Flow', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0'], [0.15, '1'], [0.3, '2'], [0.5, '...'], [0.85, '119'], [1, '120 mo']],
            arrows: [
              { frac: 0, dir: 'up', len: 105, label: 'P = 50,000', color: 's' },
              { frac: 0.15, dir: 'down', len: 55, color: 'a' },
              { frac: 0.3, dir: 'down', len: 55, color: 'a' },
              { frac: 0.85, dir: 'down', len: 55, color: 'a' },
              { frac: 1, dir: 'down', len: 55, label: 'A = ?', color: 'a' }
            ],
            note: '6% eff/yr → iₘ = (1.06)^(1/12) - 1 · n = 120'
          })
        };

      case 'rs1-005': {
        const sx = x => 70 + x * 420, sy = y => 205 - y * 19;
        return {
          label: 'Sine Wave', color: p.accent,
          svg: wrap(
            axes(70, 205, 55, 505, 65, 345, 'x', 'y') +
            `<line x1="70" y1="${sy(5)}" x2="495" y2="${sy(5)}" stroke="${p.grid}" stroke-dasharray="5 5"/>
             <line x1="70" y1="${sy(-5)}" x2="495" y2="${sy(-5)}" stroke="${p.grid}" stroke-dasharray="5 5"/>` +
            curve(t => [t, 5 * Math.sin(4 * Math.PI * t)], 0, 1, 120, sx, sy, p.accent, 2.6) +
            arrow(sx(0.125), 205, sx(0.125), sy(5) + 4, 's', 2.2) +
            mono(sx(0.125) + 34, 155, 'A = 5', p.sage, 14) +
            mono(360, 82, 'y = 5 sin(4x)  →  B = 4', p.accent, 14)
          )
        };
      }

      case 'rs1-006': {
        const cx = 305, cy = 225, r = 108;
        return {
          label: 'Analytic Circle', color: p.accent,
          svg: wrap(
            axes(250, 190, 75, 495, 50, 360) +
            `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.3"/>
             <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${p.accent}" stroke-width="3"/>
             <circle cx="${cx}" cy="${cy}" r="4.5" fill="${p.accent}"/>` +
            mono(cx + 12, cy - 12, 'C(3, -2)', p.stroke, 13, 'start') +
            mono(cx, cy + 24, 'd = 2r = 12', p.accent, 15)
          )
        };
      }

      case 'rs1-007':
        return {
          label: 'Present Worth', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0'], [0.5, '4 yr (8)'], [1, '8 yr (16)']],
            arrows: [
              { frac: 0, dir: 'down', len: 85, label: 'P = ?', color: 'a' },
              { frac: 1, dir: 'up', len: 105, label: 'F = 6,000', color: 's' }
            ],
            note: '12% semi-annual → i = 6%, n = 16 periods'
          })
        };

      case 'rs1-008': {
        const letters = 'ENGINEERING'.split('');
        let tiles = '';
        letters.forEach((ch, i) => {
          const x = 44 + i * 43;
          const col = ch === 'E' ? p.accent : ch === 'N' ? p.sage : ch === 'G' || ch === 'I' ? p.ochre : p.stroke;
          tiles += `<rect x="${x}" y="110" width="37" height="46" rx="6" fill="${p.well}" stroke="${col}" stroke-width="1.8"/>`;
          tiles += mono(x + 18.5, 139, ch, col, 17);
        });
        tiles += box(70, 215, 92, 54, 'E × 3', { border: p.accent, color: p.accent })
          + box(178, 215, 92, 54, 'N × 3', { border: p.sage, color: p.sage })
          + box(286, 215, 92, 54, 'G × 2', { border: p.ochre, color: p.ochre })
          + box(394, 215, 92, 54, 'I × 2', { border: p.ochre, color: p.ochre })
          + mono(280, 325, 'n = 11  →  11! / (3! 3! 2! 2!)', p.muted, 13.5);
        return { label: 'Permutations', color: p.accent, svg: wrap(tiles) };
      }

      case 'rs1-009': {
        const ox = 280, oy = 210;
        return {
          label: 'Implicit Slope', color: p.accent,
          svg: wrap(
            axes(ox, oy, 75, 485, 55, 355) +
            `<line x1="100" y1="270" x2="460" y2="150" stroke="${p.accent}" stroke-width="2.8"/>
             <line x1="220" y1="70" x2="340" y2="350" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
             <polyline points="310,200 400,200 400,170" fill="none" stroke="${p.sage}" stroke-width="2.2"/>` +
            mono(355, 218, 'Δx = 3', p.sage, 12) +
            mono(412, 188, 'Δy = 1', p.sage, 12, 'start') +
            mono(395, 136, 'y = (1/3)x  (m = 1/3)', p.accent, 13)
          )
        };
      }

      case 'rs1-010':
        return {
          label: 'Simple Interest', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0'], [1, '7 mos']],
            arrows: [
              { frac: 0, dir: 'down', len: 85, label: 'P = ?', color: 'a' },
              { frac: 1, dir: 'up', len: 105, label: 'F = 70,000', color: 's' }
            ],
            note: 'Simple interest r = 12%/yr · t = 7/12 yr'
          })
        };

      case 'rs1-011':
        return {
          label: 'LCM / LCD', color: p.accent,
          svg: wrap(
            `<circle cx="220" cy="195" r="95" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2"/>
             <circle cx="340" cy="195" r="95" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
            txt(175, 135, '12', p.accent, 16) +
            txt(385, 135, '16', p.sage, 16) +
            mono(175, 200, '3', p.accent, 20) +
            mono(280, 200, '2 × 2', p.stroke, 18) +
            mono(385, 200, '2 × 2', p.sage, 20) +
            mono(280, 335, 'LCD = 3 × 2 × 2 × 2 × 2 = 48', p.stroke, 14)
          )
        };

      case 'rs1-012': {
        let balls = '';
        for (let i = 0; i < 4; i++) balls += `<circle cx="${108 + i * 32}" cy="175" r="12" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>`;
        for (let i = 0; i < 5; i++) balls += `<circle cx="${92 + i * 32}" cy="215" r="12" fill="${p.accent}" stroke="${p.stroke}" stroke-width="1.6"/>`;
        return {
          label: 'Probability', color: p.accent,
          svg: wrap(
            `<rect x="65" y="130" width="185" height="125" rx="14" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            balls + mono(157, 278, '4 White · 5 Red', p.muted, 12.5) +
            arrow(255, 192, 315, 155, 'k') + arrow(318, 155, 425, 155, 'a') +
            box(315, 125, 86, 54, '4 / 9', { sub: '1st W' }) +
            box(428, 125, 86, 54, '3 / 8', { border: p.accent, fill: p.accentSoft, color: p.accent, sub: '2nd W' }) +
            mono(395, 240, 'P(WW) = (4/9)(3/8) = 1/6', p.stroke, 13)
          )
        };
      }

      case 'rs1-013': {
        const cx = 280, cy = 200, R = 132;
        let ticks = '';
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6 - Math.PI / 2;
          ticks += `<line x1="${(cx + (R - 14) * Math.cos(a)).toFixed(1)}" y1="${(cy + (R - 14) * Math.sin(a)).toFixed(1)}" x2="${(cx + (R - 4) * Math.cos(a)).toFixed(1)}" y2="${(cy + (R - 4) * Math.sin(a)).toFixed(1)}" stroke="${p.stroke}" stroke-width="${i % 3 === 0 ? 2.6 : 1.4}"/>`;
        }
        // 3:49.09 -> hour angle = (3 + 49.09/60)*30 = 114.545 deg from 12; minute = 294.545 deg
        const ah = (114.545 - 90) * Math.PI / 180;
        const am = (294.545 - 90) * Math.PI / 180;
        return {
          label: 'Clock Angle', color: p.accent,
          svg: wrap(
            `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.4"/>` +
            ticks +
            mono(cx, cy - R + 28, '12', p.muted, 13) + mono(cx + R - 24, cy + 5, '3', p.muted, 13) +
            mono(cx, cy + R - 20, '6', p.muted, 13) + mono(cx - R + 24, cy + 5, '9', p.muted, 13) +
            `<line x1="${cx}" y1="${cy}" x2="${(cx + 72 * Math.cos(ah)).toFixed(1)}" y2="${(cy + 72 * Math.sin(ah)).toFixed(1)}" stroke="${p.stroke}" stroke-width="4.2" stroke-linecap="round"/>
             <line x1="${cx}" y1="${cy}" x2="${(cx + 106 * Math.cos(am)).toFixed(1)}" y2="${(cy + 106 * Math.sin(am)).toFixed(1)}" stroke="${p.accent}" stroke-width="3" stroke-linecap="round"/>
             <circle cx="${cx}" cy="${cy}" r="5" fill="${p.accent}"/>` +
            mono(280, 366, '180° Opposite  →  3:49.09', p.accent, 14)
          )
        };
      }

      case 'rs1-014':
        return {
          label: '2D Geometry', color: p.accent,
          svg: wrap(
            `<polygon points="120,335 440,335 280,58" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <path d="M 440,335 A 320,320 0 0 0 280,58" fill="none" stroke="${p.accent}" stroke-width="3" stroke-dasharray="8 6"/>
             <line x1="120" y1="335" x2="365" y2="205" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 5"/>
             <circle cx="120" cy="335" r="6" fill="${p.accent}"/>` +
            mono(120, 360, 'Tie Post', p.accent, 12) +
            mono(280, 360, 'a = 15 m', p.stroke, 14) +
            mono(268, 240, 'rope = 15 m', p.sage, 13) +
            mono(280, 195, 'Full Triangle Covered', p.accent, 13)
          )
        };

      case 'rs1-015':
        return {
          label: 'Pipe Flow', color: p.sage,
          svg: wrap(
            `<rect x="85" y="125" width="390" height="140" fill="${p.sageSoft}" stroke="none"/>
             <line x1="85" y1="125" x2="475" y2="125" stroke="${p.stroke}" stroke-width="3.2"/>
             <line x1="85" y1="265" x2="475" y2="265" stroke="${p.stroke}" stroke-width="3.2"/>
             <path d="M 110,160 Q 150,145 190,162 T 270,158 T 350,164 T 430,155" fill="none" stroke="${p.sage}" stroke-width="2.2"/>
             <path d="M 110,195 Q 155,212 200,192 T 290,200 T 380,190 T 445,198" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
             <path d="M 110,232 Q 145,218 185,235 T 265,228 T 345,236 T 430,226" fill="none" stroke="${p.sage}" stroke-width="2.2"/>` +
            arrow(58, 125, 58, 265, 'k', 1.8) +
            mono(48, 198, 'D', p.stroke, 15, 'end') +
            mono(280, 102, 'v = 10 m/s · D = 0.508 m', p.stroke, 13.5) +
            mono(280, 315, 'Re ≈ 449,160  ≫  4,000  →  Turbulent', p.accent, 14)
          )
        };

      case 'rs1-016':
        return {
          label: 'Trig Identity', color: p.accent,
          svg: wrap(
            box(45, 70, 175, 48, '2cos²x − 1', { border: p.sage }) +
            box(45, 138, 175, 48, 'cos⁴x − sin⁴x', { border: p.sage }) +
            box(45, 206, 175, 48, '1 − 2sin²x', { border: p.sage }) +
            arrow(220, 94, 330, 162, 's', 2) + arrow(220, 162, 330, 162, 's', 2) + arrow(220, 230, 330, 162, 's', 2) +
            box(335, 134, 175, 56, '= cos(2x)', { fill: p.sageSoft, border: p.sage, color: p.sage, size: 17 }) +
            box(45, 295, 175, 48, 'cos³x − sin³x', { fill: p.accentSoft, border: p.accent, color: p.accent }) +
            arrow(220, 319, 330, 319, 'a', 2, true) +
            box(335, 295, 175, 48, '≠ cos(2x)', { fill: p.accentSoft, border: p.accent, color: p.accent })
          )
        };

      case 'rs1-017': {
        const nums = [18, 24, 27, 30, 36, 42, 50, 60];
        let boxes = '';
        nums.forEach((n, i) => {
          const x = 44 + i * 60;
          const mid = i === 3 || i === 4;
          boxes += box(x, 155, 52, 56, String(n), mid ? { fill: p.accentSoft, border: p.accent, color: p.accent, size: 16 } : { size: 15 });
        });
        boxes += `<path d="M 250,218 L 250,248 L 310,248 L 310,218" fill="none" stroke="${p.accent}" stroke-width="2.2"/>` +
          mono(280, 275, '(30 + 36) / 2 = 33', p.accent, 15) +
          mono(280, 125, 'Sorted n = 8 (middle pair)', p.muted, 13);
        return { label: 'Median', color: p.accent, svg: wrap(boxes) };
      }

      case 'rs1-018':
        return {
          label: 'Permutations', color: p.accent,
          svg: wrap(
            box(70, 150, 115, 76, 'Slot 1', { sub: '3 choices (x,y,z)', border: p.accent, fill: p.accentSoft, color: p.accent }) +
            txt(230, 195, '×', p.stroke, 26) +
            box(275, 150, 115, 76, 'Slot 2', { sub: '2 remaining', border: p.sage, fill: p.sageSoft, color: p.sage }) +
            txt(432, 195, '=', p.stroke, 26) +
            box(462, 150, 66, 76, '6', { fill: p.well, size: 22 }) +
            mono(280, 295, 'xy · xz · yx · yz · zx · zy', p.muted, 14)
          )
        };

      case 'rs1-019':
        return {
          label: 'Right Triangle', color: p.accent,
          svg: wrap(
            `<polygon points="115,325 445,325 115,105" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <polyline points="115,301 139,301 139,325" fill="none" stroke="${p.stroke}" stroke-width="2"/>
             <line x1="115" y1="105" x2="445" y2="325" stroke="${p.accent}" stroke-width="3.4"/>` +
            mono(82, 220, '7 m', p.sage, 15) +
            mono(280, 355, '14 m', p.sage, 15) +
            mono(305, 195, 'c = ?', p.accent, 18)
          )
        };

      case 'rs1-020': {
        const pts = '110,305 110,215 440,105 440,305';
        return {
          label: 'v–t Graph', color: p.accent,
          svg: wrap(
            `<polygon points="${pts}" fill="url(#${hid})" stroke="none"/>` +
            axes(110, 305, 85, 485, 65, 330, 't (s)', 'v') +
            `<line x1="110" y1="215" x2="440" y2="105" stroke="${p.accent}" stroke-width="3"/>
             <line x1="440" y1="105" x2="440" y2="305" stroke="${p.stroke}" stroke-width="1.8" stroke-dasharray="5 5"/>` +
            mono(100, 218, '40 km/h', p.muted, 11.5, 'end') +
            mono(440, 92, '90 km/h', p.accent, 12.5) +
            mono(440, 328, 't = 8 s', p.stroke, 13) +
            txt(280, 240, 'Area = Distance s', p.stroke, 14)
          )
        };
      }

      case 'rs1-021':
        return {
          label: 'Simple Interest', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0'], [1, '16 mos']],
            arrows: [
              { frac: 0, dir: 'down', len: 80, label: 'P = 37,500', color: 'k' },
              { frac: 1, dir: 'up', len: 105, label: 'F = 45,937.50', color: 's', sub: 'I = +8,437.50' }
            ],
            note: 'r = I / (P · t)  with  t = 16/12 yr'
          })
        };

      case 'rs1-022': {
        const sx = t => 105 + t * 72, sy = v => 315 - v * 10;
        return {
          label: 'Continuous Growth', color: p.sage,
          svg: wrap(
            axes(105, 315, 75, 495, 65, 340, 't (yr)', '₱') +
            curve(t => [t, 13.4 * Math.exp(0.08 * t)], 0, 5, 50, sx, sy, p.sage, 2.8) +
            `<circle cx="${sx(0)}" cy="${sy(13.4).toFixed(1)}" r="5" fill="${p.accent}"/>
             <circle cx="${sx(5)}" cy="${sy(20).toFixed(1)}" r="5" fill="${p.sage}"/>` +
            mono(sx(0) + 12, sy(13.4) + 5, 'P = ?', p.accent, 14, 'start') +
            mono(sx(5), sy(20) - 14, 'F = 20,000', p.sage, 13.5) +
            mono(sx(5), 336, 't = 5 yr', p.muted, 12.5) +
            mono(290, 140, 'F = P · e^(0.08t)', p.muted, 13)
          )
        };
      }

      case 'rs1-023':
        return {
          label: 'Work & Deductions', color: p.accent,
          svg: wrap(
            `<rect x="70" y="120" width="357" height="58" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>
             <rect x="433" y="120" width="63" height="58" rx="8" fill="${p.well}" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
            txt(248, 154, '17 Working Days (17w)', p.sage, 14) +
            mono(464, 154, '3 idle', p.muted, 11) +
            `<rect x="70" y="210" width="426" height="46" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="1.8"/>` +
            txt(283, 238, '− 20 Days Food & Lodging (20 × P350 = P7,000)', p.accent, 13) +
            mono(283, 308, 'Net Pay = 17w − 7,000 = P10,000', p.stroke, 14)
          )
        };

      case 'rs1-024': {
        const sx = t => 100 + t * 56, sy = T => 330 - T * 3.4;
        const Tfn = t => 20 + 50 * Math.pow(0.4, t / 3);
        return {
          label: 'Cooling Curve', color: p.accent,
          svg: wrap(
            axes(100, 330, 70, 495, 65, 350, 't (min)', 'T (°F)') +
            `<line x1="100" y1="${sy(20)}" x2="480" y2="${sy(20)}" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
            mono(475, sy(20) - 8, 'Tₘ = 20°F', p.sage, 12.5, 'end') +
            curve(t => [t, Tfn(t)], 0, 6.5, 60, sx, sy, p.accent, 2.8) +
            `<circle cx="${sx(0)}" cy="${sy(70)}" r="5" fill="${p.stroke}"/>
             <circle cx="${sx(3)}" cy="${sy(40)}" r="5" fill="${p.stroke}"/>
             <circle cx="${sx(6)}" cy="${sy(28)}" r="5.5" fill="${p.accent}"/>` +
            mono(sx(0) + 12, sy(70) + 4, '(0, 70°)', p.stroke, 12, 'start') +
            mono(sx(3) + 10, sy(40) - 10, '(3, 40°)', p.stroke, 12, 'start') +
            mono(sx(6), sy(28) - 14, '(6, ?)', p.accent, 14)
          )
        };
      }

      case 'rs1-025': {
        const sx = x => 140 + x * 145, sy = y => 210 - y * 34;
        let reg = `M ${sx(0)},${sy(0)} L ${sx(2)},${sy(4)} `;
        for (let i = 30; i >= 0; i--) { const x = 2 * i / 30; reg += `L ${sx(x).toFixed(1)},${sy(x * x).toFixed(1)} `; }
        reg += 'Z';
        let mir = `M ${sx(0)},${sy(0)} L ${sx(2)},${sy(-4)} `;
        for (let i = 30; i >= 0; i--) { const x = 2 * i / 30; mir += `L ${sx(x).toFixed(1)},${sy(-x * x).toFixed(1)} `; }
        mir += 'Z';
        return {
          label: 'Washer Volume', color: p.accent,
          svg: wrap(
            `<path d="${reg}" fill="url(#${hid})"/>
             <path d="${mir}" fill="${p.well}" opacity="0.55"/>` +
            axes(140, 210, 95, 485, 50, 365) +
            curve(x => [x, 2 * x], 0, 2, 20, sx, sy, p.sage, 2.4) +
            curve(x => [x, x * x], 0, 2, 40, sx, sy, p.accent, 2.4) +
            `<ellipse cx="${sx(1.2)}" cy="210" rx="14" ry="${(2.4 * 34).toFixed(1)}" fill="none" stroke="${p.stroke}" stroke-width="1.6" stroke-dasharray="4 4"/>
             <ellipse cx="${sx(1.2)}" cy="210" rx="8" ry="${(1.44 * 34).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="4 4"/>` +
            mono(sx(2) + 10, sy(4) + 4, '(2, 4)', p.stroke, 12.5, 'start') +
            mono(240, 115, 'R = 2x', p.sage, 13) +
            mono(355, 165, 'r = x²', p.accent, 13)
          )
        };
      }

      case 'rs1-026':
        return {
          label: 'Related Rates', color: p.accent,
          svg: wrap(
            `<line x1="90" y1="95" x2="470" y2="95" stroke="${p.stroke}" stroke-width="3.2"/>
             <line x1="210" y1="95" x2="210" y2="300" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>
             <line x1="210" y1="300" x2="385" y2="95" stroke="${p.accent}" stroke-width="2.8"/>
             <polyline points="210,113 228,113 228,95" fill="none" stroke="${p.muted}" stroke-width="1.8"/>
             <path d="M 210,235 A 65,65 0 0 1 252,250" fill="none" stroke="${p.sage}" stroke-width="2.4"/>
             <circle cx="210" cy="300" r="10" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>
             <circle cx="385" cy="95" r="6" fill="${p.accent}"/>` +
            arrow(220, 74, 345, 74, 'a', 2.2) +
            mono(282, 62, 'dx/dt at θ = 0', p.accent, 13) +
            mono(196, 200, '20 ft', p.stroke, 13.5, 'end') +
            math(242, 224, '&theta;', p.sage, 20) +
            mono(210, 332, 'Beacon (1 rev/s)', p.stroke, 12.5)
          )
        };

      case 'rs1-027': {
        const cx = 280, cy = 200, rx = 175, ry = 124;
        const rw = rx * Math.SQRT2, rh = ry * Math.SQRT2;
        return {
          label: 'Optimization', color: p.accent,
          svg: wrap(
            axes(cx, cy, 65, 495, 50, 355) +
            `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
             <rect x="${(cx - rw / 2).toFixed(1)}" y="${(cy - rh / 2).toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.6"/>` +
            mono(cx + rx - 10, cy + 20, 'a = √200', p.stroke, 12.5, 'end') +
            mono(cx + 10, cy - ry + 18, 'b = 10', p.stroke, 12.5, 'start') +
            txt(cx, cy + 5, 'Max Area = 2ab', p.accent, 14)
          )
        };
      }

      case 'rs1-028':
        return {
          label: '3D Volume Conservation', color: p.ochre,
          svg: wrap(
            // Sphere with highlighted 100-deg wedge
            `<circle cx="155" cy="200" r="92" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
             <path d="M 155,108 A 92,92 0 0 1 155,292 A 34,92 0 0 1 155,108 Z" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.4"/>
             <ellipse cx="155" cy="200" rx="92" ry="28" fill="none" stroke="${p.muted}" stroke-width="1.4" stroke-dasharray="5 4"/>` +
            mono(155, 322, 'Wedge θ = 100°, R = 15 cm', p.ochre, 12) +
            arrow(262, 200, 316, 200, 'a', 2.4) +
            mono(289, 186, 'melt', p.muted, 11.5) +
            // Isometric rectangular bar
            `<polygon points="340,175 460,135 510,160 390,200" fill="${p.ochreSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
             <polygon points="340,175 390,200 390,255 340,230" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>
             <polygon points="390,200 510,160 510,215 390,255" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>` +
            mono(365, 224, '100', p.accent, 11.5) +
            mono(462, 250, 'L = ?', p.accent, 15) +
            mono(425, 322, 'Bar A = 100 cm²', p.stroke, 12)
          )
        };

      case 'rs1-029': {
        const s = 176, x0 = 65, y0 = 112, c = 38;
        return {
          label: '3D Optimization', color: p.accent,
          svg: wrap(
            `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
             <rect x="${x0}" y="${y0}" width="${c}" height="${c}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.8"/>
             <rect x="${x0 + s - c}" y="${y0}" width="${c}" height="${c}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.8"/>
             <rect x="${x0}" y="${y0 + s - c}" width="${c}" height="${c}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.8"/>
             <rect x="${x0 + s - c}" y="${y0 + s - c}" width="${c}" height="${c}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.8"/>
             <rect x="${x0 + c}" y="${y0 + c}" width="${s - 2 * c}" height="${s - 2 * c}" fill="none" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
            mono(x0 + c / 2, y0 + c / 2 + 4, 'x', p.accent, 13) +
            mono(x0 + s / 2, y0 + s + 22, '12 in × 12 in', p.stroke, 12.5) +
            arrow(256, 200, 306, 200, 'k', 2.2) +
            // Folded open box
            `<polygon points="330,175 430,145 500,175 400,205" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
             <polygon points="330,175 400,205 400,250 330,220" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>
             <polygon points="400,205 500,175 500,220 400,250" fill="${p.surface}" stroke="${p.stroke}" stroke-width="1.8"/>` +
            mono(512, 202, 'x', p.accent, 14, 'start') +
            mono(418, 285, 'V = x(12 − 2x)²', p.accent, 13)
          )
        };
      }

      case 'rs1-030':
        return {
          label: 'Installment', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0'], [0.2, '1'], [0.4, '2'], [0.6, '...'], [1, '10']],
            arrows: [
              { frac: 0, dir: 'up', len: 100, label: 'P = 7,000', color: 's', sub: '(9k − 2k DP)' },
              { frac: 0.2, dir: 'down', len: 55, color: 'a' },
              { frac: 0.4, dir: 'down', len: 55, color: 'a' },
              { frac: 1, dir: 'down', len: 55, label: 'A = ?', color: 'a' }
            ],
            note: '8% semi-annual → i = 4%, n = 10 periods'
          })
        };

      case 'rs1-031': {
        const sx = yr => 105 + yr * 72, sy = v => 205 - v * 46;
        return {
          label: 'Payback Period', color: p.sage,
          svg: wrap(
            axes(105, 205, 80, 495, 65, 340, 'Year', '₱M') +
            `<line x1="${sx(0)}" y1="${sy(-2.25).toFixed(1)}" x2="${sx(5.3)}" y2="${sy(0.135).toFixed(1)}" stroke="${p.sage}" stroke-width="3"/>
             <circle cx="${sx(0)}" cy="${sy(-2.25).toFixed(1)}" r="5" fill="${p.accent}"/>
             <circle cx="${sx(5)}" cy="205" r="6" fill="${p.sage}"/>` +
            mono(sx(0) + 10, sy(-2.25) + 5, '-2.25M', p.accent, 12.5, 'start') +
            mono(sx(5), 185, 'Payback = 5 yr', p.sage, 13.5) +
            mono(285, 110, 'Net = +P450k / yr', p.muted, 13)
          )
        };
      }

      case 'rs1-032':
        return {
          label: 'Venn Probability', color: p.accent,
          svg: wrap(
            `<circle cx="220" cy="195" r="98" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>
             <circle cx="340" cy="195" r="98" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            txt(172, 188, 'Spades', p.accent, 14) + mono(172, 210, '10 only', p.muted, 12) +
            txt(388, 188, 'Face', p.sage, 14) + mono(388, 210, '9 only', p.muted, 12) +
            mono(280, 195, '3', p.stroke, 20) + mono(280, 215, 'J♠ Q♠ K♠', p.muted, 10.5) +
            mono(280, 340, '(13 + 12 − 3) / 52 = 22 / 52 = 42.31%', p.stroke, 13.5)
          )
        };

      case 'rs1-033': {
        const sx = v => 100 + (v - 0.04) * 1850, sy = T => 340 - (T - 240) * 1.25;
        return {
          label: 'Polytropic Process', color: p.accent,
          svg: wrap(
            axes(100, 330, 75, 495, 65, 350, 'V (m³)', 'T (K)') +
            curve(v => [v, 420 * Math.pow(0.06 / v, 0.285)], 0.06, 0.21, 50, sx, sy, p.accent, 2.8) +
            `<circle cx="${sx(0.06).toFixed(1)}" cy="${sy(420).toFixed(1)}" r="5.5" fill="${p.stroke}"/>
             <circle cx="${sx(0.21).toFixed(1)}" cy="${sy(294).toFixed(1)}" r="5.5" fill="${p.accent}"/>` +
            mono(sx(0.06) + 12, sy(420) - 8, '1: (0.06, 420 K)', p.stroke, 12, 'start') +
            mono(sx(0.21) - 10, sy(294) - 12, '2: (0.21, 294 K)', p.accent, 12, 'end') +
            mono(310, 155, 'TV^(n-1) = C', p.muted, 13.5)
          )
        };
      }

      case 'rs1-034':
        return {
          label: 'Equation of Value', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0'], [0.35, 'Yr 3'], [0.7, 'Focal Yr 6'], [1, 'Yr 8']],
            arrows: [
              { frac: 0.35, dir: 'up', len: 78, label: '500', color: 'k', sub: '+6 per.' },
              { frac: 0.7, dir: 'down', len: 95, label: 'X = ?', color: 'a' },
              { frac: 1, dir: 'up', len: 98, label: '800', color: 's', sub: '−4 per.' }
            ],
            note: '14% semi-annual → i = 7% per period'
          })
        };

      case 'rs1-035': {
        const ox = 280, oy = 200, sc = 42;
        return {
          label: 'Hyperbola Conic', color: p.accent,
          svg: wrap(
            axes(ox, oy, 75, 485, 50, 350) +
            curve(x => [x, 7 / (3 * x)], 0.72, 4.2, 50, x => ox + x * sc, y => oy - y * sc, p.accent, 2.8) +
            curve(x => [x, 7 / (3 * x)], -4.2, -0.72, 50, x => ox + x * sc, y => oy - y * sc, p.accent, 2.8) +
            mono(395, 115, '3xy = 7', p.accent, 15) +
            mono(165, 325, 'B² − 4AC = 9 > 0', p.muted, 12.5)
          )
        };
      }

      case 'rs1-036':
        return {
          label: 'Bank Discount', color: p.ochre,
          svg: cashFlow({
            ticks: [[0, 't = 0'], [1, 't = 1 yr']],
            arrows: [
              { frac: 0, dir: 'up', len: 88, label: 'P = 1,850', color: 's', sub: 'D = 150 upfront' },
              { frac: 1, dir: 'down', len: 105, label: 'F = 2,000', color: 'a' }
            ],
            note: 'Discount rate d = D / F = 150 / 2000 = 7.50%'
          })
        };

      case 'rs1-037':
        return {
          label: 'Cash Price', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0'], [0.2, '1'], [0.4, '2'], [0.65, '...'], [1, '60 mo']],
            arrows: [
              { frac: 0, dir: 'down', len: 82, label: 'DP = 40k', color: 'a' },
              { frac: 0.2, dir: 'down', len: 52, color: 'k' },
              { frac: 0.4, dir: 'down', len: 52, color: 'k' },
              { frac: 1, dir: 'down', len: 52, label: '5k/mo', color: 'k' },
              { frac: 0, dir: 'up', len: 96, label: 'CP = ?', color: 's' }
            ],
            note: '12% monthly → i = 1%, n = 60 months'
          })
        };

      case 'rs1-038':
        return {
          label: 'Escribed Circle', color: p.accent,
          svg: wrap(
            // Extended rays from vertex B through A and C
            `<line x1="70" y1="200" x2="470" y2="78" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
             <line x1="70" y1="200" x2="470" y2="322" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
             <polygon points="70,200 225,153 238,251" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <circle cx="332" cy="200" r="88" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6"/>
             <line x1="332" y1="200" x2="232" y2="200" stroke="${p.accent}" stroke-width="2.6"/>
             <circle cx="332" cy="200" r="4" fill="${p.accent}"/>` +
            mono(142, 162, 'a = 30', p.stroke, 12.5) +
            mono(145, 248, 'c = 40', p.stroke, 12.5) +
            mono(210, 212, 'b=35', p.accent, 12, 'end') +
            mono(288, 190, 'r_b', p.accent, 14) +
            mono(355, 224, 'C = 2πr_b', p.sage, 13)
          )
        };

      case 'rs1-039':
        return {
          label: 'Extension Ladder', color: p.accent,
          svg: wrap(
            `<line x1="165" y1="60" x2="165" y2="335" stroke="${p.stroke}" stroke-width="3"/>
             <line x1="140" y1="335" x2="440" y2="335" stroke="${p.stroke}" stroke-width="2.4"/>
             <line x1="345" y1="335" x2="165" y2="175" stroke="${p.muted}" stroke-width="2.6" stroke-dasharray="7 5"/>
             <line x1="345" y1="335" x2="165" y2="95" stroke="${p.accent}" stroke-width="3.2"/>` +
            arrow(140, 175, 140, 95, 's', 2.2) +
            mono(130, 140, '+2 m', p.sage, 13, 'end') +
            mono(130, 260, 'h₁=4m', p.muted, 12, 'end') +
            mono(255, 358, '3 m (fixed)', p.stroke, 13) +
            mono(245, 275, '5 m', p.muted, 13) +
            mono(285, 195, '5 + ΔL', p.accent, 14, 'start')
          )
        };

      case 'rs1-040': {
        let s = '';
        for (let i = 0; i < 5; i++) {
          const x = 80 + i * 82, bh = 85 + i * 28, y = 325 - bh;
          const hl = i === 1 || i === 4;
          s += `<rect x="${x}" y="${y}" width="64" height="${bh}" rx="6" fill="${hl ? p.accentSoft : p.well}" stroke="${hl ? p.accent : p.stroke}" stroke-width="${hl ? 2.2 : 1.6}"/>`;
          s += mono(x + 32, 346, `L${i + 1}`, hl ? p.accent : p.muted, 13);
        }
        s += `<line x1="194" y1="212" x2="472" y2="212" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
          arrow(490, 128, 490, 212, 'a', 2.2) +
          mono(498, 174, '−3k', p.accent, 13, 'start') +
          mono(280, 75, '+5% each level (3 steps L2 → L5)', p.muted, 13);
        return { label: 'Geometric Steps', color: p.accent, svg: wrap(s) };
      }

      case 'rs1-041': {
        let balls = '';
        const coords = [
          [220, 165], [305, 165], [220, 250], [305, 250],
          [252, 135], [337, 135], [252, 220], [337, 220]
        ];
        coords.forEach(([x, y], i) => {
          const back = i >= 4;
          balls += `<circle cx="${x}" cy="${y}" r="40" fill="${back ? p.well : p.accentSoft}" stroke="${back ? p.muted : p.accent}" stroke-width="${back ? 1.4 : 2}" ${back ? 'stroke-dasharray="4 3"' : ''}/>`;
        });
        return {
          label: '3D Packing', color: p.accent,
          svg: wrap(
            `<rect x="210" y="95" width="170" height="170" fill="${p.sageSoft}" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
            balls +
            `<rect x="178" y="125" width="170" height="170" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
             <line x1="178" y1="125" x2="210" y2="95" stroke="${p.stroke}" stroke-width="2"/>
             <line x1="348" y1="125" x2="380" y2="95" stroke="${p.stroke}" stroke-width="2"/>
             <line x1="348" y1="295" x2="380" y2="265" stroke="${p.stroke}" stroke-width="2"/>` +
            mono(263, 322, '60 mm cube · 8 marbles (r = 15 mm)', p.stroke, 13) +
            mono(263, 344, 'Shaded void = Water Volume', p.sage, 12.5)
          )
        };
      }

      case 'rs1-042': {
        const sx = t => 80 + t * 650, sy = v => 330 - v * 9.5;
        const vfn = t => 12 * (t ** 4) + 7 / t;
        let area = `M ${sx(0.3).toFixed(1)},330 `;
        for (let i = 0; i <= 30; i++) {
          const t = 0.3 + 0.2 * i / 30;
          area += `L ${sx(t).toFixed(1)},${sy(vfn(t)).toFixed(1)} `;
        }
        area += `L ${sx(0.5).toFixed(1)},330 Z`;
        return {
          label: 'Velocity Integral', color: p.accent,
          svg: wrap(
            `<path d="${area}" fill="url(#${hid})"/>` +
            axes(80, 330, 60, 495, 65, 350, 't (s)', 'v') +
            curve(t => [t, vfn(t)], 0.24, 0.62, 50, sx, sy, p.accent, 2.6) +
            mono(sx(0.3), 352, '0.3', p.stroke, 13) + mono(sx(0.5), 352, '0.5', p.stroke, 13) +
            mono(355, 115, 'v = 12t⁴ + 7/t', p.accent, 13.5) +
            mono(340, 260, 'Area = s = 3.64 cm', p.stroke, 13)
          )
        };
      }

      case 'rs1-043':
        return {
          label: 'Age Timeline', color: p.accent,
          svg: wrap(
            `<line x1="65" y1="205" x2="495" y2="205" stroke="${p.stroke}" stroke-width="2.2"/>` +
            box(52, 115, 112, 58, 't = −5 yr', { sub: 'F = 3S' }) +
            box(195, 115, 100, 58, 'Now', { sub: 'S = 20', border: p.sage, fill: p.sageSoft, color: p.sage }) +
            box(320, 115, 106, 58, 't = +10 yr', { sub: 'F = 2S' }) +
            box(442, 232, 92, 58, '+15 yr', { sub: 'S = 35', border: p.accent, fill: p.accentSoft, color: p.accent }) +
            arrow(245, 205, 488, 230, 'a', 2, true)
          )
        };

      case 'rs1-044':
        return {
          label: 'Angles of Elevation', color: p.accent,
          svg: wrap(
            `<line x1="65" y1="335" x2="495" y2="335" stroke="${p.stroke}" stroke-width="2.4"/>
             <rect x="115" y="245" width="30" height="90" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>
             <rect x="400" y="80" width="34" height="255" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
             <line x1="145" y1="245" x2="400" y2="245" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
             <line x1="145" y1="245" x2="400" y2="80" stroke="${p.accent}" stroke-width="2.4"/>
             <line x1="400" y1="335" x2="145" y2="245" stroke="${p.sage}" stroke-width="2.4"/>` +
            mono(102, 295, 'h=?', p.accent, 14, 'end') +
            mono(448, 210, '140 m', p.stroke, 13.5, 'start') +
            mono(215, 228, '46°', p.accent, 14) +
            mono(340, 322, '28°', p.sage, 14) +
            mono(272, 358, 'd', p.muted, 14)
          )
        };

      case 'rs1-045': {
        const sx = x => 280 + x * 46, sy = y => 235 - y * 24;
        const yPos = x => Math.sqrt((3 * x * x + 4 * x + 25) / 2);
        return {
          label: 'Tangent Line', color: p.accent,
          svg: wrap(
            axes(280, 235, 75, 485, 50, 355) +
            curve(x => [x, yPos(x)], -3.5, 3.2, 60, sx, sy, p.stroke, 2.4) +
            curve(x => [x, -yPos(x)], -3.5, 3.2, 60, sx, sy, p.muted, 1.8, true) +
            curve(x => [x, 4 + (5 / 8) * (x - 1)], -3.2, 3.5, 20, sx, sy, p.accent, 2.6) +
            `<circle cx="${sx(1)}" cy="${sy(4)}" r="5.5" fill="${p.accent}"/>` +
            mono(sx(1) + 12, sy(4) - 10, 'P(1, 4) · m = 5/8', p.accent, 13, 'start')
          )
        };
      }

      // ==================== ELEMENTS & THEORIES (46–99) ====================
      case 'rs1-046':
        return {
          label: 'Liquidity Ratio', color: p.sage,
          svg: wrap(
            box(70, 88, 260, 58, 'Current Assets − Inventory', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
            box(345, 88, 145, 58, 'Inventory', { fill: p.well, border: p.muted, color: p.muted }) +
            `<line x1="355" y1="98" x2="480" y2="136" stroke="${p.accent}" stroke-width="2.4"/>
             <line x1="70" y1="185" x2="490" y2="185" stroke="${p.stroke}" stroke-width="2.6"/>` +
            box(115, 212, 330, 58, 'Total Current Liabilities', { fill: p.well }) +
            mono(280, 322, 'Acid-Test (Quick) Ratio', p.sage, 14)
          )
        };

      case 'rs1-047':
        return {
          label: 'Voltage', color: p.accent,
          svg: wrap(
            `<line x1="85" y1="195" x2="180" y2="195" stroke="${p.stroke}" stroke-width="2.4"/>
             <line x1="380" y1="195" x2="475" y2="195" stroke="${p.stroke}" stroke-width="2.4"/>` +
            box(180, 152, 200, 86, 'Circuit Element', { fill: p.well }) +
            txt(155, 175, '+', p.accent, 22) + txt(405, 175, '−', p.sage, 22) +
            arrow(205, 120, 355, 120, 'a', 2.4) +
            mono(280, 106, 'Work W moving 1 C charge', p.accent, 13) +
            mono(280, 295, 'V = dW / dQ   (1 V = 1 J/C)', p.stroke, 14.5)
          )
        };

      case 'rs1-048':
        return {
          label: 'Fibonacci Spiral', color: p.accent,
          svg: wrap(
            `<rect x="260" y="190" width="22" height="22" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="282" y="190" width="22" height="22" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="260" y="146" width="44" height="44" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="194" y="146" width="66" height="66" fill="${p.ochreSoft}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="194" y="212" width="110" height="110" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="304" y="146" width="176" height="176" fill="${p.well}" stroke="${p.accent}" stroke-width="2"/>
             <path d="M 282,212 A 22,22 0 0 0 260,190 M 260,190 A 44,44 0 0 1 304,146 M 260,146 A 66,66 0 0 0 194,212 A 110,110 0 0 0 304,322 A 176,176 0 0 0 480,146" fill="none" stroke="${p.accent}" stroke-width="2.8"/>` +
            mono(392, 240, '8', p.accent, 18) + mono(249, 272, '5', p.stroke, 16) +
            mono(227, 184, '3', p.stroke, 14) + mono(282, 173, '2', p.stroke, 13) +
            mono(280, 88, '1, 1, 2, 3, 5, 8, 13 ... (Fₙ = Fₙ₋₁ + Fₙ₋₂)', p.muted, 13)
          )
        };

      case 'rs1-049':
        return {
          label: 'Trivial Root', color: p.accent,
          svg: wrap(
            axes(280, 210, 95, 465, 65, 345) +
            `<line x1="140" y1="305" x2="420" y2="115" stroke="${p.stroke}" stroke-width="2.2"/>
             <line x1="160" y1="110" x2="400" y2="310" stroke="${p.sage}" stroke-width="2.2"/>
             <circle cx="280" cy="210" r="14" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>
             <circle cx="280" cy="210" r="4" fill="${p.accent}"/>` +
            mono(305, 185, '(0, 0) Trivial Solution', p.accent, 13.5, 'start')
          )
        };

      case 'rs1-050':
      case 'rs1-054':
        return {
          label: id === 'rs1-050' ? 'Electric Current' : '1 Ampere', color: p.accent,
          svg: wrap(
            `<rect x="85" y="135" width="390" height="115" rx="57" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
             <ellipse cx="280" cy="192" rx="18" ry="57" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
            [155, 220, 285, 355].map(x => `<circle cx="${x}" cy="192" r="11" fill="${p.accent}"/><text x="${x}" y="197" fill="${p.surface}" font-size="13" font-weight="700" text-anchor="middle">+</text>`).join('') +
            arrow(190, 98, 370, 98, 'a', 2.6) +
            mono(280, 84, id === 'rs1-050' ? 'Rate of Charge Flow  I = dQ/dt' : '1 Coulomb / 1 Second = 1 Ampere', p.accent, 13.5)
          )
        };

      case 'rs1-051':
        return {
          label: 'KCL · Node', color: p.accent,
          svg: wrap(
            `<circle cx="280" cy="195" r="16" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
            arrow(110, 110, 264, 184, 's', 2.6) + arrow(110, 280, 264, 206, 's', 2.6) +
            arrow(296, 184, 450, 110, 'a', 2.6) + arrow(296, 206, 450, 280, 'a', 2.6) +
            mono(145, 115, 'I₁ (in)', p.sage, 14) + mono(145, 285, 'I₂ (in)', p.sage, 14) +
            mono(415, 115, 'I₃ (out)', p.accent, 14) + mono(415, 285, 'I₄ (out)', p.accent, 14) +
            mono(280, 345, 'ΣI_in = ΣI_out   ⇔   ΣI_node = 0', p.stroke, 14)
          )
        };

      case 'rs1-052':
        return {
          label: 'KVL · Loop', color: p.accent,
          svg: wrap(
            `<rect x="135" y="100" width="290" height="190" rx="10" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>` +
            box(100, 165, 70, 60, '+Vs−', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
            box(242, 74, 76, 50, '−V₁+', { fill: p.well }) +
            box(387, 165, 76, 60, '−V₂+', { fill: p.well }) +
            box(242, 265, 76, 50, '−V₃+', { fill: p.well }) +
            `<path d="M 245,175 A 40,40 0 1 1 245,215" fill="none" stroke="${p.accent}" stroke-width="2.4" marker-end="url(#arr-${id}-a)"/>` +
            mono(280, 200, 'ΣV = 0', p.accent, 15)
          )
        };

      case 'rs1-053':
        return {
          label: 'Conductance', color: p.sage,
          svg: wrap(
            box(65, 145, 175, 86, 'Resistance (R)', { sub: 'Unit: Ohm (Ω)' }) +
            arrow(242, 188, 316, 188, 's', 2.4) +
            mono(279, 174, '1 / R', p.sage, 13) +
            box(320, 145, 175, 86, 'Conductance (G)', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'SI Unit: Siemens (S)' })
          )
        };

      case 'rs1-055':
        return {
          label: 'Factoring', color: p.accent,
          svg: wrap(
            box(140, 115, 165, 110, 'x²', { fill: p.accentSoft, border: p.accent }) +
            box(305, 115, 115, 110, '−3x', { fill: p.well }) +
            box(140, 225, 165, 75, '−2x', { fill: p.well }) +
            box(305, 225, 115, 75, '+6', { fill: p.sageSoft, border: p.sage }) +
            mono(222, 100, 'x', p.accent, 15) + mono(362, 100, '−3', p.stroke, 15) +
            mono(122, 175, 'x', p.accent, 15, 'end') + mono(122, 268, '−2', p.stroke, 15, 'end') +
            mono(280, 344, 'x² − 5x + 6 = (x − 2)(x − 3)', p.stroke, 14)
          )
        };

      case 'rs1-056': {
        const sx = x => 280 + x * 90, sy = y => 200 - y * 28;
        return {
          label: 'Inflection Point', color: p.accent,
          svg: wrap(
            axes(280, 200, 75, 485, 55, 345) +
            curve(x => [x, x ** 3], -1.65, 0, 30, sx, sy, p.sage, 2.8) +
            curve(x => [x, x ** 3], 0, 1.65, 30, sx, sy, p.accent, 2.8) +
            `<circle cx="280" cy="200" r="7" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
            mono(165, 130, 'Concave Down (f″ < 0)', p.sage, 12.5) +
            mono(395, 275, 'Concave Up (f″ > 0)', p.accent, 12.5) +
            mono(280, 175, 'Inflection', p.accent, 13)
          )
        };
      }

      case 'rs1-057': {
        const ox = 280, oy = 200, a = 62, b = 52;
        return {
          label: 'Hyperbola Axes', color: p.accent,
          svg: wrap(
            `<line x1="85" y1="${oy}" x2="475" y2="${oy}" stroke="${p.accent}" stroke-width="2.6"/>
             <line x1="${ox}" y1="55" x2="${ox}" y2="345" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
            curve(t => [a * Math.cosh(t), b * Math.sinh(t)], -1.45, 1.45, 40, x => ox + x, y => oy - y, p.stroke, 2.4) +
            curve(t => [-a * Math.cosh(t), b * Math.sinh(t)], -1.45, 1.45, 40, x => ox + x, y => oy - y, p.stroke, 2.4) +
            `<circle cx="${ox - 95}" cy="${oy}" r="4.5" fill="${p.accent}"/>
             <circle cx="${ox + 95}" cy="${oy}" r="4.5" fill="${p.accent}"/>
             <circle cx="${ox - a}" cy="${oy}" r="4" fill="${p.sage}"/>
             <circle cx="${ox + a}" cy="${oy}" r="4" fill="${p.sage}"/>` +
            mono(375, oy - 14, 'F', p.accent, 13) + mono(342, oy + 20, 'V', p.sage, 13) +
            mono(405, oy + 36, 'Transverse Axis', p.accent, 13) +
            mono(ox + 12, 75, 'Conjugate Axis', p.muted, 12, 'start')
          )
        };
      }

      case 'rs1-058':
        return {
          label: 'Real Numbers', color: p.accent,
          svg: wrap(
            `<rect x="65" y="75" width="430" height="250" rx="14" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
             <rect x="85" y="105" width="215" height="195" rx="10" fill="${p.surface}" stroke="${p.sage}" stroke-width="2"/>
             <rect x="315" y="105" width="160" height="195" rx="10" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
            txt(192, 136, 'Rational (p / q)', p.sage, 14) +
            mono(192, 175, '1/2 · −3 · 0.75', p.muted, 13) +
            txt(395, 136, 'Irrational', p.accent, 15) +
            mono(395, 185, '√2 · π · e', p.accent, 16) +
            mono(395, 222, '≠ p / q', p.accent, 13.5)
          )
        };

      case 'rs1-059':
      case 'rs1-068': {
        const isDeka = id === 'rs1-068';
        const items = isDeka
          ? [['10⁰', 'base'], ['10¹', 'Deka'], ['10²', 'Hecto'], ['10³', 'Kilo']]
          : [['10⁻⁹', 'Nano'], ['10⁻⁶', 'Micro'], ['10⁰', 'Base'], ['10⁺⁶', 'Mega'], ['10⁺⁹', 'Giga']];
        let inner = `<line x1="60" y1="205" x2="500" y2="205" stroke="${p.stroke}" stroke-width="2.2"/>`;
        items.forEach(([pow, name], i) => {
          const x = 95 + i * (370 / (items.length - 1));
          const hl = isDeka ? name === 'Deka' : (name === 'Nano' || name === 'Giga');
          inner += `<circle cx="${x}" cy="205" r="${hl ? 9 : 5}" fill="${hl ? p.accent : p.stroke}"/>`;
          inner += mono(x, 178, pow, hl ? p.accent : p.muted, 13.5);
          inner += txt(x, 236, name, hl ? p.accent : p.stroke, 13.5);
        });
        if (!isDeka) inner += `<path d="M 95,148 Q 280,82 465,148" fill="none" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 5"/>` + mono(280, 108, 'Mirror Opposites (10⁻⁹ ↔ 10⁺⁹)', p.accent, 13);
        return { label: 'SI Prefixes', color: p.accent, svg: wrap(inner) };
      }

      case 'rs1-060':
        return {
          label: 'Scalene Triangle', color: p.accent,
          svg: wrap(
            `<polygon points="90,320 470,320 195,95" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
             <line x1="136" y1="204" x2="152" y2="213" stroke="${p.accent}" stroke-width="2.6"/>
             <line x1="322" y1="201" x2="334" y2="215" stroke="${p.sage}" stroke-width="2.6"/>
             <line x1="330" y1="194" x2="342" y2="208" stroke="${p.sage}" stroke-width="2.6"/>
             <line x1="270" y1="311" x2="270" y2="329" stroke="${p.ochre}" stroke-width="2.6"/>
             <line x1="280" y1="311" x2="280" y2="329" stroke="${p.ochre}" stroke-width="2.6"/>
             <line x1="290" y1="311" x2="290" y2="329" stroke="${p.ochre}" stroke-width="2.6"/>` +
            mono(280, 362, 'a ≠ b ≠ c  (3 unequal sides)', p.accent, 14)
          )
        };

      case 'rs1-061':
        return {
          label: 'Coordinates', color: p.accent,
          svg: wrap(
            axes(145, 300, 95, 475, 65, 340) +
            `<line x1="145" y1="145" x2="365" y2="145" stroke="${p.accent}" stroke-width="3.2"/>
             <line x1="365" y1="145" x2="365" y2="300" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>
             <circle cx="365" cy="145" r="6" fill="${p.accent}"/>` +
            mono(255, 130, 'Abscissa (x)', p.accent, 15) +
            mono(380, 225, 'Ordinate (y)', p.muted, 13, 'start') +
            mono(378, 140, 'P(x, y)', p.stroke, 13.5, 'start')
          )
        };

      case 'rs1-062': {
        const heights = [45, 90, 175, 110, 60];
        let bars = `<line x1="75" y1="320" x2="485" y2="320" stroke="${p.stroke}" stroke-width="2"/>`;
        heights.forEach((bh, i) => {
          const x = 105 + i * 74, y = 320 - bh, peak = i === 2;
          bars += `<rect x="${x}" y="${y}" width="54" height="${bh}" rx="6" fill="${peak ? p.accentSoft : p.well}" stroke="${peak ? p.accent : p.stroke}" stroke-width="${peak ? 2.4 : 1.6}"/>`;
          if (peak) bars += mono(x + 27, y - 12, 'MODE (Peak)', p.accent, 13.5);
        });
        return { label: 'Central Tendency', color: p.accent, svg: wrap(bars) };
      }

      case 'rs1-063':
        return {
          label: 'Unit · 1 Mil', color: p.accent,
          svg: wrap(
            `<rect x="75" y="135" width="410" height="58" rx="6" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            Array.from({ length: 11 }, (_, i) => `<line x1="${95 + i * 37}" y1="135" x2="${95 + i * 37}" y2="${i % 5 === 0 ? 168 : 154}" stroke="${p.stroke}" stroke-width="1.6"/>`).join('') +
            `<rect x="95" y="135" width="6" height="58" fill="${p.accent}"/>` +
            mono(280, 232, '1 inch ÷ 1,000 = 1 mil', p.accent, 16) +
            mono(280, 264, '1 mil = 0.001 in = 0.0254 mm', p.muted, 13)
          )
        };

      case 'rs1-064':
      case 'rs1-076': {
        const n = id === 'rs1-064' ? 10 : 9;
        const cx = 280, cy = 195, R = 132;
        const pts = Array.from({ length: n }, (_, i) => {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
          return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
        });
        let diags = '';
        if (n === 9) {
          for (let i = 0; i < n; i++) {
            for (let j = i + 2; j < n; j++) {
              if (i === 0 && j === n - 1) continue;
              diags += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="${p.accent}" stroke-opacity="0.35" stroke-width="1.3"/>`;
            }
          }
        }
        return {
          label: n === 10 ? 'Decagon (10)' : 'Nonagon (27 Diags)', color: p.accent,
          svg: wrap(
            `<polygon points="${pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${n === 10 ? `url(#${hid})` : p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
            diags +
            mono(280, 362, n === 10 ? 'n = 10 sides · Decagon' : 'n = 9 · D = 9(6)/2 = 27 diagonals', p.accent, 14)
          )
        };
      }

      case 'rs1-065':
        return {
          label: 'Base 12', color: p.accent,
          svg: wrap(
            box(95, 135, 110, 76, '12²', { sub: '144s place' }) +
            box(225, 135, 110, 76, '12¹', { sub: '12s place', border: p.accent, fill: p.accentSoft, color: p.accent }) +
            box(355, 135, 110, 76, '12⁰', { sub: '1s place' }) +
            mono(280, 272, 'Digits: 0 1 2 3 4 5 6 7 8 9 A B', p.stroke, 14) +
            mono(280, 304, 'Duodecimal System (Base 12)', p.accent, 13.5)
          )
        };

      case 'rs1-066': {
        const sx = x => 120 + x * 95, sy = y => 315 - y * 24;
        return {
          label: 'Derivative', color: p.accent,
          svg: wrap(
            axes(120, 315, 85, 485, 65, 340) +
            curve(x => [x, 0.7 * x * x], 0.2, 3.3, 40, sx, sy, p.stroke, 2.4) +
            curve(x => [x, 2.8 + 2.8 * (x - 2)], 0.7, 3.2, 10, sx, sy, p.accent, 2.4) +
            `<polyline points="${sx(2)},${sy(2.8)} ${sx(2.9)},${sy(2.8)} ${sx(2.9)},${sy(5.32)}" fill="none" stroke="${p.sage}" stroke-width="2.2"/>` +
            mono(sx(2.45), sy(2.8) + 18, 'dx', p.sage, 14) +
            mono(sx(2.9) + 14, sy(4.05), 'dy', p.sage, 14, 'start') +
            mono(280, 92, 'dy / dx = Differential Coefficient', p.accent, 14)
          )
        };
      }

      case 'rs1-067':
        return {
          label: 'Rhombus / Diamond', color: p.accent,
          svg: wrap(
            `<polygon points="280,65 445,200 280,335 115,200" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
             <line x1="115" y1="200" x2="445" y2="200" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
             <line x1="280" y1="65" x2="280" y2="335" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
             <polyline points="280,182 298,182 298,200" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>` +
            mono(280, 368, '4 Equal Sides · Diamond', p.accent, 14)
          )
        };

      case 'rs1-069':
        return {
          label: 'Euclid Elements', color: p.accent,
          svg: wrap(
            `<circle cx="230" cy="225" r="100" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
             <circle cx="330" cy="225" r="100" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
             <polygon points="230,225 330,225 280,138.4" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.6" stroke-linejoin="round"/>` +
            mono(280, 355, 'Euclid · Prop. I.1 (Plane Geometry)', p.stroke, 13.5)
          )
        };

      case 'rs1-070':
        return {
          label: 'Ambiguous Case (SSA)', color: p.accent,
          svg: wrap(
            `<line x1="85" y1="305" x2="475" y2="305" stroke="${p.stroke}" stroke-width="2.4"/>
             <line x1="95" y1="305" x2="265" y2="115" stroke="${p.stroke}" stroke-width="2.6"/>
             <path d="M 185,295 A 195,195 0 0 0 385,295" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
             <line x1="265" y1="115" x2="210" y2="305" stroke="${p.sage}" stroke-width="2.8"/>
             <line x1="265" y1="115" x2="355" y2="305" stroke="${p.accent}" stroke-width="2.8"/>` +
            mono(162, 196, 'b', p.stroke, 15) + mono(224, 224, 'a', p.sage, 15) + mono(328, 215, 'a', p.accent, 15) +
            mono(210, 330, 'B₁', p.sage, 13) + mono(355, 330, 'B₂', p.accent, 13) +
            mono(280, 78, 'Two valid triangles for same (A, a, b)', p.accent, 13)
          )
        };

      case 'rs1-071':
        return {
          label: 'Convex vs Concave', color: p.sage,
          svg: wrap(
            `<polygon points="155,105 235,140 220,245 110,255 80,165" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.6" stroke-linejoin="round"/>
             <polygon points="390,105 475,145 455,255 340,255 385,188 320,145" fill="${p.well}" stroke="${p.muted}" stroke-width="2" stroke-linejoin="round"/>` +
            txt(160, 298, 'Convex', p.sage, 15) + mono(160, 320, 'all angles ≤ 180°', p.muted, 12) +
            txt(400, 298, 'Concave', p.muted, 15) + mono(400, 320, 'reflex > 180°', p.accent, 12)
          )
        };

      case 'rs1-072':
        return {
          label: 'Deferred Annuity', color: p.accent,
          svg: cashFlow({
            ticks: [[0, '0'], [0.22, '1'], [0.44, 'k'], [0.62, 'k+1'], [0.8, 'k+2'], [1, 'n']],
            arrows: [
              { frac: 0.62, dir: 'down', len: 64, label: 'A', color: 'a' },
              { frac: 0.8, dir: 'down', len: 64, label: 'A', color: 'a' },
              { frac: 1, dir: 'down', len: 64, label: 'A', color: 'a' }
            ],
            note: 'Deferral period (0 → k): zero payments before first A'
          })
        };

      case 'rs1-073':
        return {
          label: 'Labor Relations', color: p.accent,
          svg: wrap(
            box(55, 145, 150, 80, 'Labor Reps', { fill: p.accentSoft, border: p.accent, color: p.accent }) +
            box(355, 145, 150, 80, 'Management', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
            arrow(212, 172, 348, 172, 'a', 2.4) + arrow(348, 200, 212, 200, 's', 2.4) +
            mono(280, 132, 'Wages · Hours · Terms', p.stroke, 13) +
            mono(280, 285, 'Collective Bargaining', p.muted, 14)
          )
        };

      case 'rs1-074':
        return {
          label: 'Registered Bond', color: p.sage,
          svg: wrap(
            box(65, 130, 175, 95, 'Issuer Registry', { sub: 'Owner Name Recorded', fill: p.sageSoft, border: p.sage, color: p.sage }) +
            arrow(244, 178, 336, 178, 's', 2.6) +
            mono(290, 162, 'Auto Interest', p.sage, 12) +
            box(342, 130, 155, 95, 'Bondholder', { sub: 'Paid Periodically' })
          )
        };

      case 'rs1-075': {
        const sx = u => 95 + u * 88, sy = y => 315 - y * 175;
        let area = `M ${sx(1)},315 `;
        for (let i = 0; i <= 30; i++) { const u = 1 + 2.5 * i / 30; area += `L ${sx(u).toFixed(1)},${sy(1 / u).toFixed(1)} `; }
        area += `L ${sx(3.5)},315 Z`;
        return {
          label: 'Logarithmic Form', color: p.accent,
          svg: wrap(
            `<path d="${area}" fill="url(#${hid})"/>` +
            axes(95, 315, 70, 485, 65, 340, 'u', '1/u') +
            curve(u => [u, 1 / u], 0.72, 4.2, 50, sx, sy, p.accent, 2.8) +
            mono(sx(1), 338, '1', p.stroke, 13) + mono(sx(3.5), 338, 'x', p.stroke, 13) +
            mono(310, 135, '∫ (du / u) = ln|u| + C', p.accent, 15)
          )
        };
      }

      case 'rs1-077': {
        const sx = n => 95 + n * 64, sy = y => 320 - y * 40;
        const fact = [1, 1, 2, 6, 24, 120];
        let dots = '';
        for (let n = 1; n <= 5; n++) {
          dots += `<circle cx="${sx(n)}" cy="${sy(Math.log(fact[n])).toFixed(1)}" r="5" fill="${p.stroke}"/>`;
        }
        return {
          label: 'Stirling Formula', color: p.accent,
          svg: wrap(
            axes(95, 320, 70, 485, 65, 345, 'n', 'ln(n!)') +
            curve(n => [n, 0.5 * Math.log(2 * Math.PI * n) + n * Math.log(n / Math.E)], 1, 5.5, 40, sx, sy, p.accent, 2.6) +
            dots +
            mono(315, 115, 'n! ≈ √(2πn) · (n/e)ⁿ', p.accent, 14)
          )
        };
      }

      case 'rs1-078':
        return {
          label: 'Buoyancy', color: p.sage,
          svg: wrap(
            `<rect x="135" y="185" width="290" height="155" fill="${p.sageSoft}" stroke="none"/>
             <polyline points="135,120 135,340 425,340 425,120" fill="none" stroke="${p.stroke}" stroke-width="2.6"/>
             <line x1="135" y1="185" x2="425" y2="185" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="7 5"/>
             <rect x="215" y="152" width="130" height="62" rx="8" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.4"/>` +
            txt(280, 188, 'Ivory Soap', p.stroke, 13.5) +
            arrow(280, 150, 280, 96, 's', 2.4) + mono(294, 115, 'F_B (Buoyancy)', p.sage, 12.5, 'start') +
            arrow(280, 216, 280, 272, 'a', 2.4) + mono(294, 260, 'W (Weight)', p.accent, 12.5, 'start') +
            mono(280, 318, 'SG_soap < SG_water (1.0)', p.sage, 13.5)
          )
        };

      case 'rs1-079':
        return {
          label: '3D Dihedral Angle', color: p.accent,
          svg: wrap(
            `<polygon points="160,260 270,180 430,225 320,305" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
             <polygon points="160,260 270,180 235,75 125,155" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2"/>
             <line x1="160" y1="260" x2="270" y2="180" stroke="${p.accent}" stroke-width="3.2"/>
             <path d="M 255,215 A 45,45 0 0 0 210,175" fill="none" stroke="${p.sage}" stroke-width="2.8"/>` +
            math(264, 182, '&theta;', p.sage, 24) +
            mono(280, 348, 'Dihedral Angle between 2 Planes', p.stroke, 13.5)
          )
        };

      case 'rs1-080':
        return {
          label: 'Break-Even Chart', color: p.accent,
          svg: wrap(
            axes(95, 320, 70, 485, 65, 345, 'Units', '₱') +
            `<line x1="95" y1="320" x2="465" y2="95" stroke="${p.sage}" stroke-width="2.8"/>
             <line x1="95" y1="245" x2="465" y2="155" stroke="${p.accent}" stroke-width="2.8"/>
             <circle cx="280" cy="200" r="6.5" fill="${p.stroke}"/>` +
            mono(458, 86, 'Revenue', p.sage, 12.5, 'end') +
            mono(458, 146, 'Total Cost', p.accent, 12.5, 'end') +
            mono(280, 180, 'Break-Even', p.stroke, 13.5) +
            mono(185, 275, 'Loss', p.accent, 12) + mono(385, 162, 'Profit', p.sage, 12)
          )
        };

      case 'rs1-081':
        return {
          label: 'Salvage Value', color: p.sage,
          svg: wrap(
            axes(100, 315, 75, 485, 70, 340, 'Time', 'Value') +
            `<line x1="100" y1="105" x2="435" y2="255" stroke="${p.stroke}" stroke-width="2.8"/>
             <line x1="435" y1="255" x2="435" y2="315" stroke="${p.sage}" stroke-width="2.8"/>
             <circle cx="435" cy="255" r="6" fill="${p.sage}"/>` +
            mono(112, 102, 'First Cost (P)', p.muted, 12.5, 'start') +
            mono(435, 240, 'Salvage Value (S)', p.sage, 13.5) +
            mono(435, 336, 'End of Life (N)', p.muted, 12)
          )
        };

      case 'rs1-082':
        return {
          label: 'Depletion', color: p.ochre,
          svg: wrap(
            `<rect x="115" y="105" width="330" height="75" rx="6" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>
             <rect x="115" y="185" width="330" height="115" rx="6" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
            txt(280, 148, 'Extracted Resource (Depleted)', p.accent, 14) +
            txt(280, 248, 'Remaining Natural Reserve (Coal · Oil · Timber)', p.stroke, 13.5)
          )
        };

      case 'rs1-083':
        return {
          label: 'Depreciation Recovery', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0'], [0.25, '1'], [0.5, '2'], [0.75, '...'], [1, 'N']],
            arrows: [
              { frac: 0, dir: 'up', len: 98, label: 'PW (Recovery)', color: 's' },
              { frac: 0.25, dir: 'down', len: 52, label: 'D₁', color: 'a' },
              { frac: 0.5, dir: 'down', len: 52, label: 'D₂', color: 'a' },
              { frac: 1, dir: 'down', len: 52, label: 'Dₙ', color: 'a' }
            ],
            note: 'Present worth of all depreciation over economic life'
          })
        };

      case 'rs1-084':
        return {
          label: 'Escalatory Clause', color: p.accent,
          svg: wrap(
            axes(95, 315, 70, 485, 75, 340, 'Time', 'Cost') +
            `<line x1="95" y1="245" x2="465" y2="245" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>
             <polyline points="95,245 200,245 200,205 325,205 325,150 465,150" fill="none" stroke="${p.accent}" stroke-width="3"/>` +
            mono(460, 265, 'Base Contract', p.muted, 12, 'end') +
            mono(395, 135, 'Adjusted Cost (+Material/Labor)', p.accent, 12.5, 'end')
          )
        };

      case 'rs1-085':
        return {
          label: 'Appraisal', color: p.accent,
          svg: wrap(
            box(95, 135, 145, 95, 'Property', { sub: 'Asset / Land' }) +
            arrow(245, 182, 315, 182, 'a', 2.4) +
            box(320, 135, 155, 95, 'Appraisal', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Fair Market Value' })
          )
        };

      case 'rs1-086':
      case 'rs1-087': {
        const isProd = id === 'rs1-087';
        return {
          label: isProd ? 'Producer Goods' : 'Consumer Goods', color: isProd ? p.sage : p.accent,
          svg: wrap(
            box(40, 152, 145, 78, 'Producer Goods', isProd ? { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'Machines · Tools' } : { sub: 'Machines · Tools' }) +
            arrow(188, 191, 224, 191, 'k', 2.2) +
            box(228, 152, 145, 78, 'Consumer Goods', !isProd ? { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Direct Use' } : { sub: 'Final Output' }) +
            arrow(376, 191, 412, 191, 'k', 2.2) +
            box(416, 152, 108, 78, 'Wants', { sub: 'Human Use' })
          )
        };
      }

      case 'rs1-088':
        return {
          label: 'Inelastic Demand', color: p.accent,
          svg: wrap(
            axes(115, 320, 85, 475, 65, 345, 'Quantity (Q)', 'Price (P)') +
            `<line x1="255" y1="85" x2="295" y2="305" stroke="${p.accent}" stroke-width="3.2"/>
             <line x1="115" y1="125" x2="262" y2="125" stroke="${p.muted}" stroke-dasharray="5 4"/>
             <line x1="115" y1="255" x2="286" y2="255" stroke="${p.muted}" stroke-dasharray="5 4"/>` +
            mono(105, 130, 'P₂', p.accent, 13, 'end') + mono(105, 260, 'P₁', p.stroke, 13, 'end') +
            mono(365, 195, 'Large ΔP → Tiny ΔQ', p.accent, 13) +
            mono(280, 360, 'Necessity Products (Steep Curve)', p.muted, 12.5)
          )
        };

      case 'rs1-089':
        return {
          label: '3D Cylindroid', color: p.sage,
          svg: wrap(
            `<path d="M 145,120 L 145,275 A 135,44 0 0 0 415,275 L 415,120 Z" fill="${p.sageSoft}" stroke="none"/>
             <ellipse cx="280" cy="275" rx="135" ry="44" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
             <path d="M 145,275 A 135,44 0 0 0 415,275" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
             <line x1="145" y1="120" x2="145" y2="275" stroke="${p.stroke}" stroke-width="2.4"/>
             <line x1="415" y1="120" x2="415" y2="275" stroke="${p.stroke}" stroke-width="2.4"/>
             <ellipse cx="280" cy="120" rx="135" ry="44" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>
             <line x1="280" y1="120" x2="415" y2="120" stroke="${p.accent}" stroke-width="2"/>
             <line x1="280" y1="120" x2="280" y2="76" stroke="${p.sage}" stroke-width="2"/>` +
            mono(345, 112, 'a', p.accent, 14) + mono(292, 102, 'b', p.sage, 14) +
            mono(280, 354, 'Elliptic Cross-Section (a ≠ b) → Cylindroid', p.stroke, 13)
          )
        };

      case 'rs1-090':
        return {
          label: 'Monopsony', color: p.accent,
          svg: wrap(
            box(65, 85, 130, 50, 'Seller 1') + box(65, 165, 130, 50, 'Seller 2') + box(65, 245, 130, 50, 'Seller 3') +
            arrow(198, 110, 336, 185, 'a', 2.2) + arrow(198, 190, 336, 190, 'a', 2.2) + arrow(198, 270, 336, 195, 'a', 2.2) +
            box(340, 150, 155, 80, '1 Single Buyer', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Monopsony' })
          )
        };

      case 'rs1-091':
        return {
          label: 'Dielectric Charge', color: p.accent,
          svg: wrap(
            `<rect x="115" y="130" width="330" height="125" rx="12" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
             <circle cx="210" cy="192" r="36" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
            mono(210, 198, '+ + +', p.accent, 18) +
            mono(355, 196, 'Insulator (no drift)', p.muted, 12.5) +
            mono(280, 305, 'Charge remains confined where placed', p.stroke, 13.5)
          )
        };

      case 'rs1-092':
        return {
          label: 'Magnetic Field Lines', color: p.accent,
          svg: wrap(
            `<rect x="175" y="170" width="105" height="58" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>
             <rect x="280" y="170" width="105" height="58" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2"/>
             <path d="M 175,182 C 70,70 490,70 385,182" fill="none" stroke="${p.stroke}" stroke-width="2"/>
             <path d="M 175,216 C 70,328 490,328 385,216" fill="none" stroke="${p.stroke}" stroke-width="2"/>
             <path d="M 175,194 C 120,120 440,120 385,194" fill="none" stroke="${p.accent}" stroke-width="2"/>` +
            txt(227, 206, 'N', p.accent, 20) + txt(332, 206, 'S', p.sage, 20) +
            mono(280, 355, 'Closed loops · NEVER intersect each other', p.accent, 13.5)
          )
        };

      case 'rs1-093':
        return {
          label: 'SI Unit · Tesla', color: p.sage,
          svg: wrap(
            `<polygon points="150,245 250,155 410,155 310,245" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            [215, 260, 305, 345].map(x => arrow(x, 295, x, 98, 'a', 2.2)).join('') +
            mono(418, 205, 'A = 1 m²', p.sage, 13.5, 'start') +
            mono(280, 78, 'Φ = 1 Weber (Wb)', p.accent, 13.5) +
            mono(280, 348, '1 Tesla (T) = 1 Wb / m² (Magnetic Induction B)', p.stroke, 13.5)
          )
        };

      case 'rs1-094': {
        const cx = 280, cy = 200, R = 122;
        return {
          label: 'Stator Pole Pitch', color: p.accent,
          svg: wrap(
            `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
             <circle cx="${cx}" cy="${cy}" r="74" fill="${p.surface}" stroke="${p.stroke}" stroke-width="1.8"/>
             <line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${p.muted}" stroke-dasharray="5 4"/>
             <line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="${p.muted}" stroke-dasharray="5 4"/>
             <path d="M ${cx},${cy - R} A ${R},${R} 0 0 1 ${cx + R},${cy}" fill="none" stroke="${p.accent}" stroke-width="5"/>` +
            txt(cx + 66, cy - 55, 'N', p.accent, 16) + txt(cx - 66, cy - 55, 'S', p.sage, 16) +
            txt(cx - 66, cy + 68, 'N', p.muted, 16) + txt(cx + 66, cy + 68, 'S', p.muted, 16) +
            mono(280, 358, 'Pole Pitch = Stator arc for 1 Pole (180° elec.)', p.accent, 13)
          )
        };
      }

      case 'rs1-095':
        return {
          label: 'Myriagon (10,000)', color: p.accent,
          svg: wrap(
            `<rect x="65" y="150" width="90" height="90" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            `<polygon points="280,145 316,162 325,202 300,235 260,235 235,202 244,162" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            `<circle cx="445" cy="195" r="52" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
            arrow(168, 195, 220, 195, 'k', 2) + arrow(338, 195, 382, 195, 'a', 2) +
            mono(110, 270, 'n = 4', p.muted, 12.5) + mono(280, 270, 'n = 7...', p.muted, 12.5) +
            mono(445, 270, 'n = 10,000', p.accent, 13.5) +
            mono(280, 332, 'Myriagon (10,000 sides)', p.stroke, 14)
          )
        };

      case 'rs1-096':
        return {
          label: 'Cevian', color: p.accent,
          svg: wrap(
            `<polygon points="95,320 465,320 250,82" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <line x1="250" y1="82" x2="338" y2="320" stroke="${p.accent}" stroke-width="3.2"/>
             <circle cx="250" cy="82" r="4.5" fill="${p.accent}"/>
             <circle cx="338" cy="320" r="4.5" fill="${p.accent}"/>` +
            mono(250, 68, 'Vertex A', p.stroke, 13) + mono(338, 344, 'Point D on BC', p.accent, 13) +
            mono(318, 200, 'Cevian', p.accent, 15, 'start')
          )
        };

      case 'rs1-097':
        return {
          label: 'Newton Force', color: p.accent,
          svg: wrap(
            `<line x1="70" y1="265" x2="490" y2="265" stroke="${p.stroke}" stroke-width="2.4"/>
             <rect x="190" y="175" width="125" height="90" rx="8" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
            txt(252, 226, 'Mass m', p.stroke, 15) +
            arrow(318, 220, 445, 220, 'a', 3.4) +
            mono(385, 204, 'Force F', p.accent, 15) +
            arrow(205, 142, 305, 142, 's', 2.2, true) +
            mono(255, 128, 'Acceleration a', p.sage, 13) +
            mono(280, 322, 'F = m · a (changes state of motion)', p.muted, 13.5)
          )
        };

      case 'rs1-098':
        return {
          label: 'Working Capital', color: p.accent,
          svg: wrap(
            `<rect x="65" y="145" width="185" height="72" rx="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>
             <rect x="262" y="145" width="233" height="72" rx="8" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>` +
            txt(157, 178, 'Initial Working Capital', p.accent, 13) + mono(157, 198, 'Pre-revenue startup', p.muted, 11) +
            txt(378, 178, 'Regular Working Capital', p.sage, 13) + mono(378, 198, 'Ongoing sales income', p.muted, 11) +
            mono(256, 255, '▲ First Revenue', p.stroke, 12.5)
          )
        };

      case 'rs1-099':
        return {
          label: 'Translation of Axes', color: p.accent,
          svg: wrap(
            axes(145, 295, 75, 455, 85, 345, 'x', 'y') +
            `<line x1="190" y1="210" x2="485" y2="210" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 5"/>
             <line x1="275" y1="55" x2="275" y2="335" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 5"/>
             <circle cx="275" cy="210" r="5" fill="${p.accent}"/>` +
            arrow(145, 295, 270, 214, 's', 2.2) +
            mono(290, 200, "O'(h, k)", p.accent, 13, 'start') +
            mono(478, 198, "x'", p.accent, 14, 'end') + mono(286, 72, "y'", p.accent, 14, 'start') +
            mono(215, 280, 'Parallel shift', p.sage, 12)
          )
        };

      // rs1-100 intentionally returns null so ProblemStage uses the live interactive 3D Torus Canvas!
      default:
        return null;
    }
  }

  function has(prob) {
    if (!prob || !prob.id) return false;
    if (prob.id === 'rs1-100') return false;
    return /^rs1-(0[0-9]{2})$/.test(prob.id);
  }

  function render(prob, containerEl) {
    if (!prob || !containerEl) return null;
    const p = getPal();
    const res = buildDiagram(prob.id, p);
    if (!res) return null;
    containerEl.innerHTML = res.svg;
    return { label: res.label, color: res.color };
  }

  return { has, render };
})();
