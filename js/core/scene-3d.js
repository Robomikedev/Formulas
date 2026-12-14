window.Scene3D = (() => {
  const baseEngine = window.Engine3D || null;
  let spotlightProvider = null;

  function getPalette(dark) {
    return dark ? {
      dark: true,
      bg: '#1F1F1F',
      stroke: '#EDEDED',
      accent: '#E87452',
      accentSoft: 'rgba(232, 116, 82, 0.17)',
      sage: '#5AC18E',
      sageSoft: 'rgba(90, 193, 142, 0.17)',
      ochre: '#E6B14A',
      ochreSoft: 'rgba(230, 177, 74, 0.18)',
      muted: '#9A9A9A',
      grid: 'rgba(255, 255, 255, 0.10)',
      faceFill: 'rgba(255, 255, 255, 0.055)',
      faceShade: 'rgba(232, 116, 82, 0.11)',
      dim: 'rgba(255, 255, 255, 0.18)'
    } : {
      dark: false,
      bg: '#FFFFFF',
      stroke: '#181818',
      accent: '#D45432',
      accentSoft: 'rgba(212, 84, 50, 0.13)',
      sage: '#2B7A57',
      sageSoft: 'rgba(43, 122, 87, 0.13)',
      ochre: '#B87B14',
      ochreSoft: 'rgba(184, 123, 20, 0.14)',
      muted: '#5E5C56',
      grid: 'rgba(24, 24, 24, 0.09)',
      faceFill: 'rgba(24, 24, 24, 0.035)',
      faceShade: 'rgba(212, 84, 50, 0.08)',
      dim: 'rgba(24, 24, 24, 0.18)'
    };
  }

  function resolveTokenColor(token, pal, slideId, varKey) {
    const spot = typeof spotlightProvider === 'function' ? spotlightProvider() : null;
    if (spot && spot.active && varKey) {
      if (spot.has(varKey)) return spot.getColor(slideId, varKey, pal.dark);
      return pal.dim;
    }
    if (token === 'accent') return pal.accent;
    if (token === 'sage') return pal.sage;
    if (token === 'ochre') return pal.ochre;
    if (token === 'muted') return pal.muted;
    return pal.stroke;
  }

  function resolveSoftFill(token, pal, opacity) {
    const alpha = Math.max(0, Math.min(0.6, Number(opacity) || 0));
    if (alpha <= 0) return null;
    const rgb = pal.dark
      ? (token === 'accent' ? '232,116,82' : token === 'sage' ? '90,193,142' : token === 'ochre' ? '230,177,74' : '255,255,255')
      : (token === 'accent' ? '212,84,50' : token === 'sage' ? '43,122,87' : token === 'ochre' ? '184,123,20' : '24,24,24');
    return `rgba(${rgb},${alpha.toFixed(3)})`;
  }

  // Right-handed Z-up orthonormal camera basis:
  // X = front-right, Y = back-right, Z = up
  function makeCamera(yaw, pitch, zoom, w, h) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const V = [cp * cy, cp * sy, sp];            // toward viewer
    const R = [-sy, cy, 0];                      // screen right
    const U = [-sp * cy, -sp * sy, cp];          // screen up
    const cx = w * 0.5;
    const cyPx = h * 0.52;
    const scale = Math.min(w, h) * 0.23 * Math.max(0.35, Math.min(2.6, Number(zoom) || 1));
    const camDist = 7.4;

    function project(x, y, z) {
      const rx = x * R[0] + y * R[1] + z * R[2];
      const ux = x * U[0] + y * U[1] + z * U[2];
      const dp = x * V[0] + y * V[1] + z * V[2];
      const persp = camDist / Math.max(1.2, camDist - dp);
      return {
        x: cx + rx * scale * persp,
        y: cyPx - ux * scale * persp,
        depth: dp,
        persp
      };
    }

    return { V, R, U, cx, cy: cyPx, scale, camDist, project };
  }

  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  function drawArrowHead(ctx, x1, y1, x2, y2, size, color) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - size * Math.cos(ang - 0.42), y2 - size * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - size * Math.cos(ang + 0.42), y2 - size * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawMathLabel(ctx, x, y, text, color, size) {
    const raw = String(text || '');
    if (!raw) return;
    ctx.save();
    ctx.fillStyle = color;
    ctx.textBaseline = 'middle';
    const basePx = Math.max(11, Math.min(34, Number(size) || 20));
    const subPx = Math.round(basePx * 0.64);

    // Parse simple sub/sup tokens: r_1, x^2, A_m
    const tokens = [];
    const re = /([_^])(?:\{([^}]+)\}|([A-Za-z0-9+\-−]+))|([^_^]+)/g;
    let m;
    while ((m = re.exec(raw)) !== null) {
      if (m[4]) tokens.push({ kind: 'base', text: m[4] });
      else tokens.push({ kind: m[1] === '_' ? 'sub' : 'sup', text: m[2] || m[3] || '' });
    }

    let totalW = 0;
    const measured = tokens.map((tk) => {
      const italic = tk.kind === 'base' && /^[A-Za-zα-ωΑ-Ω]$/.test(tk.text.trim());
      const font = tk.kind === 'base'
        ? `${italic ? 'italic ' : ''}600 ${basePx}px "STIX Two Text", "Cambria Math", Georgia, serif`
        : `600 ${subPx}px "STIX Two Text", "Cambria Math", Georgia, serif`;
      ctx.font = font;
      const w = ctx.measureText(tk.text).width;
      totalW += w;
      return { ...tk, font, w };
    });

    let curX = x - totalW * 0.5;
    for (const tk of measured) {
      ctx.font = tk.font;
      const dy = tk.kind === 'sub' ? basePx * 0.24 : (tk.kind === 'sup' ? -basePx * 0.30 : 0);
      ctx.fillText(tk.text, curX, y + dy);
      curX += tk.w;
    }
    ctx.restore();
  }

  function drawGroundGrid(ctx, cam, pal) {
    ctx.save();
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const half = 2.4;
    const step = 0.6;
    for (let k = -4; k <= 4; k++) {
      const v = k * step;
      const a1 = cam.project(v, -half, 0), a2 = cam.project(v, half, 0);
      const b1 = cam.project(-half, v, 0), b2 = cam.project(half, v, 0);
      ctx.beginPath();
      ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y);
      ctx.moveTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAxesTriad(ctx, cam, pal) {
    const len = 2.15;
    const o = cam.project(0, 0, 0);
    const axes = [
      { pt: [len, 0, 0], label: 'X', col: pal.accent },
      { pt: [0, len, 0], label: 'Y', col: pal.sage },
      { pt: [0, 0, len], label: 'Z', col: pal.ochre }
    ];
    axes.sort((a, b) => cam.project(...a.pt).depth - cam.project(...b.pt).depth);

    ctx.save();
    for (const ax of axes) {
      const tip = cam.project(...ax.pt);
      const neg = cam.project(-ax.pt[0] * 0.55, -ax.pt[1] * 0.55, -ax.pt[2] * 0.55);
      ctx.strokeStyle = ax.col;
      ctx.globalAlpha = 0.28;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.moveTo(neg.x, neg.y); ctx.lineTo(o.x, o.y); ctx.stroke();

      ctx.globalAlpha = 0.92;
      ctx.setLineDash([]);
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
      drawArrowHead(ctx, o.x, o.y, tip.x, tip.y, 7.5, ax.col);

      const lbl = cam.project(ax.pt[0] * 1.12, ax.pt[1] * 1.12, ax.pt[2] * 1.12);
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = ax.col;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ax.label, lbl.x, lbl.y);
    }
    ctx.fillStyle = pal.stroke;
    ctx.beginPath(); ctx.arc(o.x, o.y, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function strokePolyline(ctx, pts, color, width, dashed) {
    if (pts.length < 2) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.setLineDash(dashed ? [5, 5] : []);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    ctx.restore();
  }

  function drawCircle3D(ctx, cam, cx, cy, cz, r, axis, color, width, mode, fillStyle, normZ = 0) {
    // mode: 'solid' | 'dashed' | 'split-front-back'
    const N = 72;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * Math.PI * 2;
      const ct = Math.cos(t), st = Math.sin(t);
      let x = cx, y = cy, z = cz, nx = 0, ny = 0, nz = 0;
      if (axis === 'x') {
        y += r * ct; z += r * st; nx = 0; ny = ct; nz = st;
      } else if (axis === 'y') {
        x += r * ct; z += r * st; nx = ct; ny = 0; nz = st;
      } else {
        x += r * ct; y += r * st; nx = ct; ny = st; nz = normZ;
      }
      const p = cam.project(x, y, z);
      const vis = dot([nx, ny, nz], cam.V) >= 0;
      pts.push({ x: p.x, y: p.y, vis });
    }

    if (fillStyle) {
      ctx.save();
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (mode === 'solid' || mode === 'dashed') {
      strokePolyline(ctx, pts, color, width, mode === 'dashed');
      return;
    }

    // Split into visible front & hidden back segments
    let seg = [pts[0]];
    let curVis = pts[0].vis;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].vis === curVis) {
        seg.push(pts[i]);
      } else {
        seg.push(pts[i]);
        strokePolyline(ctx, seg, curVis ? color : color, curVis ? width : Math.max(1.2, width * 0.78), !curVis);
        seg = [pts[i]];
        curVis = pts[i].vis;
      }
    }
    if (seg.length > 1) {
      strokePolyline(ctx, seg, color, curVis ? width : Math.max(1.2, width * 0.78), !curVis);
    }
  }

  function renderPolyhedron(ctx, cam, verts, faces, color, width, fillColor, forceDashed) {
    const proj = verts.map(v => cam.project(v[0], v[1], v[2]));
    const faceVis = faces.map((f) => {
      const a = verts[f[0]], b = verts[f[1]], c = verts[f[2]];
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      const avgD = f.reduce((s, idx) => s + proj[idx].depth, 0) / f.length;
      return { f, vis: dot(n, cam.V) > 0, avgD };
    });

    // Soft matte fills for visible faces
    if (fillColor) {
      faceVis
        .filter(x => x.vis)
        .sort((a, b) => a.avgD - b.avgD)
        .forEach(({ f }) => {
          ctx.save();
          ctx.fillStyle = fillColor;
          ctx.beginPath();
          ctx.moveTo(proj[f[0]].x, proj[f[0]].y);
          for (let i = 1; i < f.length; i++) ctx.lineTo(proj[f[i]].x, proj[f[i]].y);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
    }

    // Collect unique edges; solid if adjacent to any visible face, dashed otherwise
    const edgeMap = new Map();
    faceVis.forEach(({ f, vis }) => {
      for (let i = 0; i < f.length; i++) {
        const i1 = f[i], i2 = f[(i + 1) % f.length];
        const key = i1 < i2 ? `${i1}-${i2}` : `${i2}-${i1}`;
        const prev = edgeMap.get(key);
        edgeMap.set(key, { i1, i2, vis: (prev && prev.vis) || vis });
      }
    });

    // Draw hidden dashed edges first, then visible solid edges on top
    edgeMap.forEach((e) => {
      if (!e.vis || forceDashed) {
        ctx.save();
        ctx.globalAlpha = forceDashed ? 0.85 : 0.48;
        strokePolyline(ctx, [proj[e.i1], proj[e.i2]], color, Math.max(1.2, width * 0.78), true);
        ctx.restore();
      }
    });
    if (!forceDashed) {
      edgeMap.forEach((e) => {
        if (e.vis) strokePolyline(ctx, [proj[e.i1], proj[e.i2]], color, width, false);
      });
    }
  }

  function renderObject(ctx, cam, obj, pal, slideId, isSelected) {
    const col = isSelected ? pal.accent : resolveTokenColor(obj.color || 'stroke', pal, slideId, obj.varKey);
    const width = (Number(obj.strokeWidth) || 2) + (isSelected ? 1.1 : 0);
    const dashed = !!obj.dashed;
    const fillOp = obj.fillOpacity !== undefined ? Number(obj.fillOpacity) : 0.08;
    const softFill = resolveSoftFill(obj.color || 'accent', pal, fillOp);
    const ox = Number(obj.x) || 0, oy = Number(obj.y) || 0, oz = Number(obj.z) || 0;

    if (obj.type === 'box') {
      const hw = (Number(obj.w) || 1.6) * 0.5;
      const hd = (Number(obj.d) || 1.2) * 0.5;
      const hh = (Number(obj.h) || 1.2) * 0.5;
      const v = [
        [ox - hw, oy - hd, oz - hh], [ox + hw, oy - hd, oz - hh], [ox + hw, oy + hd, oz - hh], [ox - hw, oy + hd, oz - hh],
        [ox - hw, oy - hd, oz + hh], [ox + hw, oy - hd, oz + hh], [ox + hw, oy + hd, oz + hh], [ox - hw, oy + hd, oz + hh]
      ];
      // CCW outward normals
      const faces = [
        [0, 3, 2, 1], // bottom (-Z)
        [4, 5, 6, 7], // top (+Z)
        [0, 1, 5, 4], // front (-Y)
        [2, 3, 7, 6], // back (+Y)
        [1, 2, 6, 5], // right (+X)
        [3, 0, 4, 7]  // left (-X)
      ];
      renderPolyhedron(ctx, cam, v, faces, col, width, softFill, dashed);
      return;
    }

    if (obj.type === 'pyramid') {
      const sides = Math.max(3, Math.min(8, Math.round(Number(obj.sides) || 4)));
      const r = Number(obj.r) || 1.1;
      const h = Number(obj.h) || 1.7;
      const zBot = oz - h * 0.5, zTop = oz + h * 0.5;
      const verts = [];
      const baseIdx = [];
      for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
        verts.push([ox + r * Math.cos(a), oy + r * Math.sin(a), zBot]);
        baseIdx.push(i);
      }
      verts.push([ox, oy, zTop]);
      const apex = sides;
      const faces = [[...baseIdx].reverse()];
      for (let i = 0; i < sides; i++) {
        faces.push([i, (i + 1) % sides, apex]);
      }
      renderPolyhedron(ctx, cam, verts, faces, col, width, softFill, dashed);
      return;
    }

    if (obj.type === 'cylinder' || obj.type === 'frustum') {
      const R = Number(obj.R !== undefined ? obj.R : obj.r) || 0.95;
      const rTop = obj.type === 'frustum' ? (Number(obj.r) || 0.52) : R;
      const h = Number(obj.h) || 1.8;
      const zBot = oz - h * 0.5, zTop = oz + h * 0.5;
      const topVis = cam.V[2] >= 0;
      const botVis = cam.V[2] <= 0;

      // Silhouette side angles perpendicular to camera horizontal direction
      const yaw = Math.atan2(cam.V[1], cam.V[0]);
      const a1 = yaw + Math.PI * 0.5, a2 = yaw - Math.PI * 0.5;
      const b1 = cam.project(ox + R * Math.cos(a1), oy + R * Math.sin(a1), zBot);
      const t1 = cam.project(ox + rTop * Math.cos(a1), oy + rTop * Math.sin(a1), zTop);
      const b2 = cam.project(ox + R * Math.cos(a2), oy + R * Math.sin(a2), zBot);
      const t2 = cam.project(ox + rTop * Math.cos(a2), oy + rTop * Math.sin(a2), zTop);

      if (softFill) {
        ctx.save();
        ctx.fillStyle = softFill;
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y); ctx.lineTo(t1.x, t1.y); ctx.lineTo(t2.x, t2.y); ctx.lineTo(b2.x, b2.y);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      drawCircle3D(ctx, cam, ox, oy, zBot, R, 'z', col, width, dashed ? 'dashed' : (botVis ? 'solid' : 'split-front-back'), botVis ? softFill : null);
      drawCircle3D(ctx, cam, ox, oy, zTop, rTop, 'z', col, width, dashed ? 'dashed' : (topVis ? 'solid' : 'split-front-back'), topVis ? softFill : null);
      strokePolyline(ctx, [b1, t1], col, width, dashed);
      strokePolyline(ctx, [b2, t2], col, width, dashed);
      return;
    }

    if (obj.type === 'cone') {
      const r = Number(obj.r) || 1.05;
      const h = Number(obj.h) || 1.9;
      const zBot = oz - h * 0.5, zTop = oz + h * 0.5;
      const botVis = cam.V[2] <= 0;
      const yaw = Math.atan2(cam.V[1], cam.V[0]);
      const a1 = yaw + Math.PI * 0.5, a2 = yaw - Math.PI * 0.5;
      const b1 = cam.project(ox + r * Math.cos(a1), oy + r * Math.sin(a1), zBot);
      const b2 = cam.project(ox + r * Math.cos(a2), oy + r * Math.sin(a2), zBot);
      const apex = cam.project(ox, oy, zTop);

      if (softFill) {
        ctx.save();
        ctx.fillStyle = softFill;
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y); ctx.lineTo(apex.x, apex.y); ctx.lineTo(b2.x, b2.y);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      drawCircle3D(ctx, cam, ox, oy, zBot, r, 'z', col, width, dashed ? 'dashed' : (botVis ? 'solid' : 'split-front-back'), botVis ? softFill : null);
      strokePolyline(ctx, [b1, apex], col, width, dashed);
      strokePolyline(ctx, [b2, apex], col, width, dashed);
      return;
    }

    if (obj.type === 'sphere' || obj.type === 'hemisphere') {
      const r = Number(obj.r) || 1.25;
      const c = cam.project(ox, oy, oz);
      const radPx = r * cam.scale * c.persp;

      if (obj.type === 'sphere') {
        if (fillOp > 0) {
          const g = ctx.createRadialGradient(c.x - radPx * 0.28, c.y - radPx * 0.28, radPx * 0.08, c.x, c.y, radPx);
          g.addColorStop(0, resolveSoftFill(obj.color || 'accent', pal, Math.min(0.32, fillOp * 2.2)));
          g.addColorStop(1, resolveSoftFill(obj.color || 'accent', pal, Math.max(0.02, fillOp * 0.35)));
          ctx.save();
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(c.x, c.y, radPx, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        drawCircle3D(ctx, cam, ox, oy, oz, r, 'z', col, Math.max(1.4, width * 0.85), dashed ? 'dashed' : 'split-front-back', null);
        ctx.save();
        ctx.strokeStyle = col;
        ctx.lineWidth = width;
        ctx.setLineDash(dashed ? [5, 5] : []);
        ctx.beginPath(); ctx.arc(c.x, c.y, radPx, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      } else {
        // Hemisphere dome (+Z)
        ctx.save();
        if (softFill) {
          ctx.fillStyle = softFill;
          ctx.beginPath(); ctx.arc(c.x, c.y, radPx, Math.PI, 0); ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = col;
        ctx.lineWidth = width;
        ctx.setLineDash(dashed ? [5, 5] : []);
        ctx.beginPath(); ctx.arc(c.x, c.y, radPx, Math.PI, 0); ctx.stroke();
        ctx.restore();
        drawCircle3D(ctx, cam, ox, oy, oz, r, 'z', col, width, dashed ? 'dashed' : (cam.V[2] <= 0 ? 'solid' : 'split-front-back'), softFill);
      }
      return;
    }

    if (obj.type === 'torus') {
      const R = Number(obj.R) || 1.1;
      const r = Number(obj.r) || 0.36;
      const uSteps = 24, vSteps = 16;
      ctx.save();
      for (let i = 0; i < uSteps; i++) {
        const u = (i / uSteps) * Math.PI * 2;
        const ringPts = [];
        for (let j = 0; j <= vSteps; j++) {
          const v = (j / vSteps) * Math.PI * 2;
          const x = ox + (R + r * Math.cos(v)) * Math.cos(u);
          const y = oy + (R + r * Math.cos(v)) * Math.sin(u);
          const z = oz + r * Math.sin(v);
          ringPts.push(cam.project(x, y, z));
        }
        ctx.globalAlpha = 0.28;
        strokePolyline(ctx, ringPts, col, 1.15, false);
      }
      ctx.globalAlpha = 0.95;
      drawCircle3D(ctx, cam, ox, oy, oz, R + r, 'z', col, width, 'solid', null);
      drawCircle3D(ctx, cam, ox, oy, oz, Math.max(0.08, R - r), 'z', col, width * 0.9, 'solid', null);
      drawCircle3D(ctx, cam, ox, oy, oz, R, 'z', pal.accent, 1.5, 'dashed', null);
      ctx.restore();
      return;
    }

    if (obj.type === 'ring') {
      const r = Number(obj.r) || 0.95;
      const axis = obj.axis || 'z';
      drawCircle3D(ctx, cam, ox, oy, oz, r, axis, col, width, dashed ? 'dashed' : 'solid', softFill);
      return;
    }

    if (obj.type === 'line') {
      const p1 = cam.project(Number(obj.x1) || 0, Number(obj.y1) || 0, Number(obj.z1) || 0);
      const p2 = cam.project(Number(obj.x2) || 0, Number(obj.y2) || 0, Number(obj.z2) || 0);
      strokePolyline(ctx, [p1, p2], col, width, dashed);
      if (obj.arrow === 'end' || obj.arrow === 'both') drawArrowHead(ctx, p1.x, p1.y, p2.x, p2.y, 8, col);
      if (obj.arrow === 'both') drawArrowHead(ctx, p2.x, p2.y, p1.x, p1.y, 8, col);
      if (obj.dotStart) {
        ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p1.x, p1.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      if (obj.dotEnd) {
        ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p2.x, p2.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      return;
    }

    if (obj.type === 'label') {
      const p = cam.project(ox, oy, oz);
      drawMathLabel(ctx, p.x, p.y, obj.text || 'x', col, Number(obj.size) || 22);
    }
  }

  function renderSceneToCanvas(canvas, scene, opts = {}) {
    if (!canvas || !scene) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
    const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null;
    const w = Math.max(120, Math.round((opts.width || (rect && rect.width) || canvas.width || 420)));
    const h = Math.max(100, Math.round((opts.height || (rect && rect.height) || canvas.height || 320)));

    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    const dark = opts.dark !== undefined
      ? !!opts.dark
      : (typeof document !== 'undefined' && document.documentElement.classList.contains('dark'));
    const pal = getPalette(dark);

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (opts.fillBg) {
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);
    }

    const yaw = opts.yaw !== undefined ? opts.yaw : (scene.camera?.yaw ?? -0.95);
    const pitch = opts.pitch !== undefined ? opts.pitch : (scene.camera?.pitch ?? 0.36);
    const zoom = opts.zoom !== undefined ? opts.zoom : (scene.camera?.zoom ?? 1.0);
    const cam = makeCamera(yaw, pitch, zoom, w, h);

    if (opts.showGrid || scene.showGrid) drawGroundGrid(ctx, cam, pal);
    if (opts.showAxes || scene.showAxes) drawAxesTriad(ctx, cam, pal);

    const objs = Array.isArray(scene.objects) ? scene.objects : [];
    const solids = objs.filter(o => o.type !== 'line' && o.type !== 'label');
    const lines = objs.filter(o => o.type === 'line');
    const labels = objs.filter(o => o.type === 'label');

    // Depth-sort solids back to front, then overlay lines & math labels crisply
    solids
      .map(o => ({ o, d: cam.project(Number(o.x) || 0, Number(o.y) || 0, Number(o.z) || 0).depth }))
      .sort((a, b) => a.d - b.d)
      .forEach(({ o }) => renderObject(ctx, cam, o, pal, opts.slideId || scene.id, opts.selectedId && o.id === opts.selectedId));

    lines.forEach(o => renderObject(ctx, cam, o, pal, opts.slideId || scene.id, opts.selectedId && o.id === opts.selectedId));
    labels.forEach(o => renderObject(ctx, cam, o, pal, opts.slideId || scene.id, opts.selectedId && o.id === opts.selectedId));

    // selectedOriginMarker (only in 3D Studio when opts.selectedId is passed)
    if (opts.selectedId) {
      const selObj = objs.find(o => o.id === opts.selectedId);
      if (selObj) {
        const sx = selObj.type === 'line' ? ((Number(selObj.x1) || 0) + (Number(selObj.x2) || 0)) / 2 : (Number(selObj.x) || 0);
        const sy = selObj.type === 'line' ? ((Number(selObj.y1) || 0) + (Number(selObj.y2) || 0)) / 2 : (Number(selObj.y) || 0);
        const sz = selObj.type === 'line' ? ((Number(selObj.z1) || 0) + (Number(selObj.z2) || 0)) / 2 : (Number(selObj.z) || 0);
        const sp = cam.project(sx, sy, sz);
        ctx.save();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(sp.x, sp.y, 5, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function getOverride(id) {
    const map = (window.Scene3DOverrides && typeof window.Scene3DOverrides === 'object') ? window.Scene3DOverrides : null;
    return (map && id && map[id]) ? map[id] : null;
  }

  function hasOverride(id) {
    return !!getOverride(id);
  }

  // Built-in parametric starter scenes for all 25 3D solids (used when opening 3D Studio on an uncustomized solid)
  function getStarterScene(id) {
    const baseCam = { yaw: -0.95, pitch: 0.36, zoom: 1.0, autoRotateSpeed: 0.35 };
    const mk = (objects, cam = {}) => ({
      id,
      camera: Object.assign({}, baseCam, cam),
      showAxes: false,
      showGrid: false,
      objects
    });

    if (id === 'sphere-vol' || id === 'sphere-sa') {
      return mk([
        { id: 's1', type: 'sphere', x: 0, y: 0, z: 0, r: 1.35, color: 'stroke', fillOpacity: 0.10 },
        { id: 'l1', type: 'line', x1: 0, y1: 0, z1: 0, x2: 1.35, y2: 0, z2: 0, color: 'accent', strokeWidth: 2.4, dotStart: true, varKey: 'r' },
        { id: 't1', type: 'label', x: 0.72, y: 0, z: 0.22, text: 'r', color: 'accent', size: 22, varKey: 'r' }
      ]);
    }
    if (id === 'hemisphere-vol') {
      return mk([
        { id: 'h1', type: 'hemisphere', x: 0, y: 0, z: -0.35, r: 1.35, color: 'stroke', fillOpacity: 0.11 },
        { id: 'l1', type: 'line', x1: 0, y1: 0, z1: -0.35, x2: 1.35, y2: 0, z2: -0.35, color: 'accent', strokeWidth: 2.4, dotStart: true, varKey: 'r' },
        { id: 't1', type: 'label', x: 0.7, y: 0, z: -0.1, text: 'r', color: 'accent', size: 22, varKey: 'r' }
      ]);
    }
    if (id === 'cylinder-vol' || id === 'cylinder-sa') {
      return mk([
        { id: 'c1', type: 'cylinder', x: 0, y: 0, z: 0, r: 0.95, h: 1.85, color: 'stroke', fillOpacity: 0.08 },
        { id: 'l1', type: 'line', x1: 0, y1: 0, z1: 0.925, x2: 0.95, y2: 0, z2: 0.925, color: 'accent', strokeWidth: 2.3, dotStart: true, varKey: 'r' },
        { id: 'l2', type: 'line', x1: 0, y1: 0, z1: -0.925, x2: 0, y2: 0, z2: 0.925, color: 'sage', strokeWidth: 2.2, dashed: true, varKey: 'h' },
        { id: 't1', type: 'label', x: 0.5, y: 0, z: 1.12, text: 'r', color: 'accent', size: 21, varKey: 'r' },
        { id: 't2', type: 'label', x: -0.22, y: 0, z: 0, text: 'h', color: 'sage', size: 21, varKey: 'h' }
      ]);
    }
    if (id === 'hollow-cylinder-vol') {
      return mk([
        { id: 'c1', type: 'cylinder', x: 0, y: 0, z: 0, r: 1.05, h: 1.8, color: 'stroke', fillOpacity: 0.08 },
        { id: 'c2', type: 'cylinder', x: 0, y: 0, z: 0, r: 0.55, h: 1.8, color: 'muted', dashed: true, fillOpacity: 0 },
        { id: 'l1', type: 'line', x1: 0, y1: 0, z1: 0.9, x2: 1.05, y2: 0, z2: 0.9, color: 'accent', strokeWidth: 2.3, dotStart: true, varKey: 'R' },
        { id: 'l2', type: 'line', x1: 0, y1: 0, z1: 0.9, x2: 0, y2: 0.55, z2: 0.9, color: 'sage', strokeWidth: 2.2, varKey: 'r' },
        { id: 't1', type: 'label', x: 0.62, y: 0, z: 1.12, text: 'R', color: 'accent', size: 20, varKey: 'R' },
        { id: 't2', type: 'label', x: 0, y: 0.35, z: 1.12, text: 'r', color: 'sage', size: 20, varKey: 'r' },
        { id: 't3', type: 'label', x: 1.32, y: 0, z: 0, text: 'h', color: 'ochre', size: 20, varKey: 'h' }
      ]);
    }
    if (id === 'cone-vol' || id === 'cone-sa' || id === 'cone-slant-height') {
      return mk([
        { id: 'k1', type: 'cone', x: 0, y: 0, z: 0, r: 1.05, h: 2.0, color: 'stroke', fillOpacity: 0.08 },
        { id: 'l1', type: 'line', x1: 0, y1: 0, z1: -1.0, x2: 1.05, y2: 0, z2: -1.0, color: 'accent', strokeWidth: 2.3, dotStart: true, varKey: 'r' },
        { id: 'l2', type: 'line', x1: 0, y1: 0, z1: -1.0, x2: 0, y2: 0, z2: 1.0, color: 'sage', strokeWidth: 2.2, dashed: true, varKey: 'h' },
        { id: 'l3', type: 'line', x1: 1.05, y1: 0, z1: -1.0, x2: 0, y2: 0, z2: 1.0, color: 'ochre', strokeWidth: 2.3, varKey: 'l' },
        { id: 't1', type: 'label', x: 0.55, y: 0, z: -1.24, text: 'r', color: 'accent', size: 21, varKey: 'r' },
        { id: 't2', type: 'label', x: -0.22, y: 0, z: -0.05, text: 'h', color: 'sage', size: 21, varKey: 'h' },
        { id: 't3', type: 'label', x: 0.72, y: 0, z: 0.12, text: 'l', color: 'ochre', size: 21, varKey: 'l' }
      ]);
    }
    if (id === 'frustum-cone-vol') {
      return mk([
        { id: 'f1', type: 'frustum', x: 0, y: 0, z: 0, R: 1.15, r: 0.62, h: 1.65, color: 'stroke', fillOpacity: 0.09 },
        { id: 'l1', type: 'line', x1: 0, y1: 0, z1: -0.825, x2: 1.15, y2: 0, z2: -0.825, color: 'accent', strokeWidth: 2.3, dotStart: true, varKey: 'R' },
        { id: 'l2', type: 'line', x1: 0, y1: 0, z1: 0.825, x2: 0.62, y2: 0, z2: 0.825, color: 'ochre', strokeWidth: 2.3, dotStart: true, varKey: 'r' },
        { id: 'l3', type: 'line', x1: 0, y1: 0, z1: -0.825, x2: 0, y2: 0, z2: 0.825, color: 'sage', strokeWidth: 2.2, dashed: true, varKey: 'h' },
        { id: 't1', type: 'label', x: 0.62, y: 0, z: -1.06, text: 'R', color: 'accent', size: 21, varKey: 'R' },
        { id: 't2', type: 'label', x: 0.36, y: 0, z: 1.04, text: 'r', color: 'ochre', size: 21, varKey: 'r' },
        { id: 't3', type: 'label', x: -0.22, y: 0, z: 0, text: 'h', color: 'sage', size: 21, varKey: 'h' }
      ]);
    }
    if (id === 'cube-vol' || id === 'cube-sa') {
      return mk([
        { id: 'b1', type: 'box', x: 0, y: 0, z: 0, w: 1.55, d: 1.55, h: 1.55, color: 'stroke', fillOpacity: 0.08 },
        { id: 'l1', type: 'line', x1: -0.775, y1: -0.775, z1: -0.775, x2: 0.775, y2: -0.775, z2: -0.775, color: 'accent', strokeWidth: 2.6, varKey: 'a' },
        { id: 't1', type: 'label', x: 0, y: -1.05, z: -0.85, text: 'a', color: 'accent', size: 22, varKey: 'a' }
      ]);
    }
    if (id === 'rect-prism-vol' || id === 'rect-prism-sa') {
      return mk([
        { id: 'b1', type: 'box', x: 0, y: 0, z: 0, w: 2.0, d: 1.25, h: 1.35, color: 'stroke', fillOpacity: 0.08 },
        { id: 'l1', type: 'line', x1: -1.0, y1: -0.625, z1: -0.675, x2: 1.0, y2: -0.625, z2: -0.675, color: 'accent', strokeWidth: 2.5, varKey: 'l' },
        { id: 'l2', type: 'line', x1: 1.0, y1: -0.625, z1: -0.675, x2: 1.0, y2: 0.625, z2: -0.675, color: 'ochre', strokeWidth: 2.5, varKey: 'w' },
        { id: 'l3', type: 'line', x1: 1.0, y1: -0.625, z1: -0.675, x2: 1.0, y2: -0.625, z2: 0.675, color: 'sage', strokeWidth: 2.5, varKey: 'h' },
        { id: 't1', type: 'label', x: 0, y: -0.92, z: -0.78, text: 'l', color: 'accent', size: 21, varKey: 'l' },
        { id: 't2', type: 'label', x: 1.26, y: 0, z: -0.78, text: 'w', color: 'ochre', size: 21, varKey: 'w' },
        { id: 't3', type: 'label', x: 1.25, y: -0.65, z: 0, text: 'h', color: 'sage', size: 21, varKey: 'h' }
      ]);
    }
    if (id === 'pyramid-vol' || id === 'frustum-pyramid-vol') {
      return mk([
        { id: 'p1', type: 'pyramid', x: 0, y: 0, z: 0, r: 1.25, h: 1.85, sides: 4, color: 'stroke', fillOpacity: 0.08 },
        { id: 'l1', type: 'line', x1: 0, y1: 0, z1: -0.925, x2: 0, y2: 0, z2: 0.925, color: 'sage', strokeWidth: 2.2, dashed: true, varKey: 'h' },
        { id: 't1', type: 'label', x: -0.22, y: 0, z: 0.05, text: 'h', color: 'sage', size: 21, varKey: 'h' },
        { id: 't2', type: 'label', x: 0, y: -1.15, z: -1.05, text: 'B', color: 'accent', size: 21, varKey: 'B' }
      ]);
    }
    if (id === 'torus-vol') {
      return mk([
        { id: 'tr1', type: 'torus', x: 0, y: 0, z: 0, R: 1.1, r: 0.36, color: 'stroke', fillOpacity: 0.08 },
        { id: 'l1', type: 'line', x1: 0, y1: 0, z1: 0, x2: 1.1, y2: 0, z2: 0, color: 'accent', strokeWidth: 2.3, dotStart: true, varKey: 'R' },
        { id: 'l2', type: 'line', x1: 1.1, y1: 0, z1: 0, x2: 1.1, y2: 0, z2: 0.36, color: 'sage', strokeWidth: 2.3, varKey: 'r' },
        { id: 't1', type: 'label', x: 0.52, y: 0, z: 0.2, text: 'R', color: 'accent', size: 21, varKey: 'R' },
        { id: 't2', type: 'label', x: 1.32, y: 0, z: 0.25, text: 'r', color: 'sage', size: 20, varKey: 'r' }
      ]);
    }

    // Generic parametric starter for remaining 3D solids (right-prism, spherical-cap/zone/sector/segment, ellipsoid, prismoidal, pappus)
    return mk([
      { id: 's1', type: 'sphere', x: 0, y: 0, z: 0, r: 1.25, color: 'stroke', fillOpacity: 0.08 },
      { id: 'r1', type: 'ring', x: 0, y: 0, z: 0.55, r: 1.12, axis: 'z', color: 'accent', strokeWidth: 2.2, fillOpacity: 0.14 },
      { id: 'l1', type: 'line', x1: 0, y1: 0, z1: 0.55, x2: 0, y2: 0, z2: 1.25, color: 'sage', strokeWidth: 2.2, dashed: true, varKey: 'h' },
      { id: 't1', type: 'label', x: 0.22, y: 0, z: 0.9, text: 'h', color: 'sage', size: 21, varKey: 'h' }
    ]);
  }

  // ==================== INTERACTIVE CONTROLLER FOR CUSTOM 3D SCENES ====================
  let activeId = null;
  let activeCanvas = null;
  let activeScene = null;
  let rafId = 0;
  let lastTs = 0;
  let curYaw = -0.95;
  let curPitch = 0.36;
  let autoRotate = true;
  let dragging = false;
  let dragX = 0, dragY = 0;
  let boundCanvas = null;

  function onPointerDown(e) {
    if (!activeScene) return;
    dragging = true;
    dragX = e.clientX;
    dragY = e.clientY;
    if (activeCanvas && activeCanvas.setPointerCapture) {
      try { activeCanvas.setPointerCapture(e.pointerId); } catch (err) {}
    }
  }
  function onPointerMove(e) {
    if (!dragging || !activeScene) return;
    const dx = e.clientX - dragX;
    const dy = e.clientY - dragY;
    dragX = e.clientX;
    dragY = e.clientY;
    curYaw += dx * 0.01;
    curPitch = Math.max(-1.42, Math.min(1.42, curPitch + dy * 0.009));
    drawActiveFrame();
  }
  function onPointerUp() { dragging = false; }
  function onDblClick() { resetActive(); }

  function bindCanvasEvents(cv) {
    if (boundCanvas === cv) return;
    if (boundCanvas) {
      boundCanvas.removeEventListener('pointerdown', onPointerDown);
      boundCanvas.removeEventListener('pointermove', onPointerMove);
      boundCanvas.removeEventListener('pointerup', onPointerUp);
      boundCanvas.removeEventListener('pointercancel', onPointerUp);
      boundCanvas.removeEventListener('dblclick', onDblClick);
    }
    boundCanvas = cv;
    if (cv) {
      cv.addEventListener('pointerdown', onPointerDown);
      cv.addEventListener('pointermove', onPointerMove);
      cv.addEventListener('pointerup', onPointerUp);
      cv.addEventListener('pointercancel', onPointerUp);
      cv.addEventListener('dblclick', onDblClick);
    }
  }

  function drawActiveFrame() {
    if (!activeCanvas || !activeScene) return;
    renderSceneToCanvas(activeCanvas, activeScene, {
      yaw: curYaw,
      pitch: curPitch,
      zoom: activeScene.camera?.zoom ?? 1.0,
      slideId: activeId
    });
  }

  function tick(ts) {
    if (!activeScene || !activeCanvas) { rafId = 0; return; }
    const dt = Math.min(0.05, Math.max(0.008, (ts - (lastTs || ts)) / 1000));
    lastTs = ts;
    const speed = Number(activeScene.camera?.autoRotateSpeed ?? 0.35);
    if (autoRotate && !dragging && speed !== 0) {
      curYaw += speed * dt;
      drawActiveFrame();
    }
    rafId = requestAnimationFrame(tick);
  }

  function stopCustom() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    activeId = null;
    activeScene = null;
    dragging = false;
    bindCanvasEvents(null);
  }

  function startCustom(id, targetCanvas) {
    const scene = getOverride(id);
    if (!scene) return false;
    const cv = targetCanvas || (typeof document !== 'undefined' ? document.getElementById('canvas3d') : null);
    if (!cv) return false;
    if (baseEngine && typeof baseEngine.stop === 'function') baseEngine.stop();

    activeId = id;
    activeCanvas = cv;
    activeScene = scene;
    curYaw = scene.camera?.yaw ?? -0.95;
    curPitch = scene.camera?.pitch ?? 0.36;
    bindCanvasEvents(cv);
    drawActiveFrame();
    if (!rafId) {
      lastTs = performance.now();
      rafId = requestAnimationFrame(tick);
    }
    return true;
  }

  function resetActive() {
    if (activeScene) {
      curYaw = activeScene.camera?.yaw ?? -0.95;
      curPitch = activeScene.camera?.pitch ?? 0.36;
      drawActiveFrame();
    } else if (baseEngine && typeof baseEngine.reset === 'function') {
      baseEngine.reset();
    }
  }

  // Wrap window.Engine3D seamlessly so app.js, drill.js, and overview-modal.js automatically use Scene3DOverrides
  window.Engine3D = {
    start(id, targetCanvas) {
      if (hasOverride(id)) {
        startCustom(id, targetCanvas);
      } else {
        stopCustom();
        if (baseEngine && typeof baseEngine.start === 'function') baseEngine.start(id, targetCanvas);
      }
    },
    stop() {
      stopCustom();
      if (baseEngine && typeof baseEngine.stop === 'function') baseEngine.stop();
    },
    reset() {
      resetActive();
    },
    toggleAutoRotate() {
      autoRotate = !autoRotate;
      if (baseEngine && typeof baseEngine.toggleAutoRotate === 'function') {
        const baseState = baseEngine.toggleAutoRotate();
        if (!activeScene && typeof baseState === 'boolean') autoRotate = baseState;
      }
      return autoRotate;
    },
    requestRender() {
      if (activeScene) drawActiveFrame();
      else if (baseEngine && typeof baseEngine.requestRender === 'function') baseEngine.requestRender();
    },
    setSpotlightProvider(fn) {
      spotlightProvider = fn;
      if (baseEngine && typeof baseEngine.setSpotlightProvider === 'function') baseEngine.setSpotlightProvider(fn);
    },
    renderThumbnail(id, cv) {
      if (hasOverride(id)) {
        renderSceneToCanvas(cv, getOverride(id), { slideId: id });
      } else if (baseEngine && typeof baseEngine.renderThumbnail === 'function') {
        baseEngine.renderThumbnail(id, cv);
      }
    }
  };

  // __AUTO_3D_SYMBOL_LABELS_START__
  const EXTRA_3D_LABELS = {"right-prism-vol":[{"id":"auto-lbl-1","type":"label","x":0,"y":0,"z":-1.08,"text":"B","color":"accent","size":19}],"frustum-pyramid-vol":[{"id":"auto-lbl-1","type":"label","x":0,"y":0,"z":1.15,"text":"B1","color":"accent","size":19},{"id":"auto-lbl-2","type":"label","x":0,"y":0,"z":-1.12,"text":"B2","color":"sage","size":19}],"spherical-cap-vol":[{"id":"auto-lbl-1","type":"label","x":1.05,"y":0,"z":0.25,"text":"R","color":"accent","size":19}],"spherical-zone-sa":[{"id":"auto-lbl-1","type":"label","x":1.05,"y":0,"z":0.25,"text":"R","color":"accent","size":19}],"spherical-sector-vol":[{"id":"auto-lbl-1","type":"label","x":1.05,"y":0,"z":0.25,"text":"R","color":"accent","size":19}],"spherical-segment-2b":[{"id":"auto-lbl-1","type":"label","x":1.3,"y":0,"z":0,"text":"a","color":"accent","size":19},{"id":"auto-lbl-2","type":"label","x":0,"y":1.25,"z":0,"text":"b","color":"sage","size":19}],"ellipsoid-vol":[{"id":"auto-lbl-1","type":"label","x":1.3,"y":0,"z":0,"text":"a","color":"accent","size":19},{"id":"auto-lbl-2","type":"label","x":0,"y":1.25,"z":0,"text":"b","color":"sage","size":19},{"id":"auto-lbl-3","type":"label","x":-1.32,"y":0,"z":0.45,"text":"c","color":"ochre","size":19}],"prismoidal":[{"id":"auto-lbl-1","type":"label","x":1.18,"y":0.35,"z":0.35,"text":"L","color":"accent","size":19},{"id":"auto-lbl-2","type":"label","x":0,"y":1.38,"z":0.35,"text":"A1","color":"sage","size":19},{"id":"auto-lbl-3","type":"label","x":0,"y":0,"z":-1.12,"text":"A2","color":"ochre","size":19},{"id":"auto-lbl-4","type":"label","x":-1.32,"y":0,"z":0.45,"text":"Am","color":"stroke","size":19}],"pappus-guldinus":[{"id":"auto-lbl-1","type":"label","x":1.38,"y":0,"z":0.35,"text":"A","color":"accent","size":19},{"id":"auto-lbl-2","type":"label","x":0,"y":1.38,"z":0.35,"text":"r","color":"sage","size":19}]};
  function enrichStarterScene(id, sc) {
    const extras = EXTRA_3D_LABELS[id];
    if (!sc || !Array.isArray(sc.objects) || !extras) return sc;
    const copy = JSON.parse(JSON.stringify(sc));
    for (const ex of extras) {
      if (!copy.objects.some(o => o.type === 'label' && o.text === ex.text)) copy.objects.push(ex);
    }
    return copy;
  }
  // __AUTO_3D_SYMBOL_LABELS_END__

  return {
    getOverride,
    hasOverride,
    getStarterScene: (id) => enrichStarterScene(id, getStarterScene(id)),
    renderSceneToCanvas
  };
})();