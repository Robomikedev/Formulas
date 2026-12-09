/**
 * =========================================================================
 * 3. CUSTOM INTERACTIVE 3D CANVAS ENGINE
 * =========================================================================
 */
window.Engine3D = (() => {
  const mainCanvas = document.getElementById('canvas3d');
  let canvas = mainCanvas;
  let ctx = mainCanvas ? mainCanvas.getContext('2d') : null;
  let spotlightProvider = () => ({ active: false, has: () => false, getColor: (_, __, dark) => (dark ? '#E87452' : '#D45432') });
  let currentId = null;
  let yaw = -0.58;
  let pitch = 0.36;
  let autoRotate = true;
  let isDragging = false;
  let lastX = 0, lastY = 0;
  let rafId = null;
  let lastTime = 0;
  let dirty = true;
  let inThumbnail = false;
  let activeSpotColors = new Set();
  let spotPulse = 0;

  const FOV = 5.2;
  const DEPTH_K = 0.42;
  const ROT_SPEED = 0.36; // rad/s (frame-rate independent)

  function rot(p) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = p[0] * cy - p[2] * sy;
    const z1 = p[0] * sy + p[2] * cy;
    const y2 = p[1] * cp - z1 * sp;
    const z2 = p[1] * sp + z1 * cp;
    return [x1, y2, z2];
  }

  function proj(p, cx, cy, scale) {
    const r = rot(p);
    const d = FOV / (FOV - r[2] * DEPTH_K);
    return {
      x: cx + r[0] * scale * d,
      y: cy - r[1] * scale * d,
      z: r[2]
    };
  }

  // Yaw-invariant camera-aligned circle projection (zero vertex hopping)
  function projCamCircle(phi, y, rad, cx, cy, scale) {
    const x1 = rad * Math.cos(phi);
    const z1 = rad * Math.sin(phi);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const d = FOV / (FOV - z2 * DEPTH_K);
    return {
      x: cx + x1 * scale * d,
      y: cy - y2 * scale * d,
      z: z2
    };
  }

  // Analytical perspective tangent angles (dx/dphi = 0)
  function getCircleSilhouette(y, rad, cx, cy, scale) {
    const A = FOV - y * Math.sin(pitch) * DEPTH_K;
    const B = rad * Math.cos(pitch) * DEPTH_K;
    const sinPhi = Math.max(-0.98, Math.min(0.98, B / A));
    const phiRight = Math.asin(sinPhi);
    const phiLeft = Math.PI - phiRight;
    return {
      phiRight,
      phiLeft,
      right: projCamCircle(phiRight, y, rad, cx, cy, scale),
      left: projCamCircle(phiLeft, y, rad, cx, cy, scale)
    };
  }

  function getPalette(measure = 'volume') {
    const dark = document.documentElement.classList.contains('dark');
    const isSurface = measure === 'surface-area' || measure === 'lateral-area';
    return {
      stroke: dark ? '#EDEDED' : '#181818',
      hidden: dark ? 'rgba(160, 160, 160, 0.30)' : 'rgba(94, 92, 86, 0.34)',
      accent: dark ? (isSurface ? '#5AC18E' : '#E87452') : (isSurface ? '#2B7A57' : '#D45432'),
      faceBase: dark
        ? (isSurface ? [90, 193, 142] : [232, 116, 82])
        : (isSurface ? [43, 122, 87] : [212, 84, 50]),
      label: dark ? '#F0F0F0' : '#141414',
      accentLabel: dark ? '#E87452' : '#D45432',
      isSurface,
      dark
    };
  }

  function drawLabel(text, p3, cx, cy, scale, color, ox = 0, oy = 0, sub = '') {
    const p = proj(p3, cx, cy, scale);
    const isSpot = activeSpotColors.has(color);
    const baseSize = Math.max(16, Math.min(22, Math.round(scale * 0.24)));
    const fontSize = isSpot ? Math.round(baseSize * (1.2 + spotPulse * 0.12)) : baseSize;
    ctx.save();
    if (isSpot) {
      const dark = document.documentElement.classList.contains('dark');
      ctx.beginPath();
      ctx.arc(p.x + ox, p.y + oy, fontSize * 0.72, 0, Math.PI * 2);
      ctx.fillStyle = dark ? 'rgba(232,116,82,0.20)' : 'rgba(212,84,50,0.15)';
      ctx.fill();
    }
    ctx.font = `italic 600 ${fontSize}px "STIX Two Text", Georgia, serif`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, p.x + ox, p.y + oy);
    if (sub) {
      const w = ctx.measureText(text).width;
      ctx.font = `600 ${Math.round(fontSize * 0.6)}px "STIX Two Text", Georgia, serif`;
      ctx.fillText(sub, p.x + ox + w * 0.55 + 2, p.y + oy + 5);
    }
    ctx.restore();
  }

  function drawLine3D(a, b, cx, cy, scale, color, width = 2, dashed = false) {
    const pa = proj(a, cx, cy, scale);
    const pb = proj(b, cx, cy, scale);
    const isSpot = activeSpotColors.has(color);
    ctx.save();
    if (isSpot) {
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.22 + spotPulse * 0.22;
      ctx.lineWidth = width + 6 + spotPulse * 3.5;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.beginPath();
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = isSpot ? width + 1.5 : width;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  function drawDot3D(p3, cx, cy, scale, color, r = 3.2) {
    const p = proj(p3, cx, cy, scale);
    const isSpot = activeSpotColors.has(color);
    ctx.save();
    if (isSpot) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 4 + spotPulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.24;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, isSpot ? r + 1.4 : r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawPolyhedron(verts, faces, cx, cy, scale, pal, highlightFaceIdx = -1, accentEdges = null) {
    const rVerts = verts.map(rot);
    const pVerts = verts.map(v => proj(v, cx, cy, scale));

    const faceInfos = faces.map((f, idx) => {
      const v0 = rVerts[f[0]], v1 = rVerts[f[1]], v2 = rVerts[f[2]];
      const ux = v1[0] - v0[0], uy = v1[1] - v0[1], uz = v1[2] - v0[2];
      const vx = v2[0] - v0[0], vy = v2[1] - v0[1], vz = v2[2] - v0[2];
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      const avgZ = f.reduce((s, i) => s + rVerts[i][2], 0) / f.length;

      // Exact perspective-space backface culling via 2D projected winding
      const p0 = pVerts[f[0]], p1 = pVerts[f[1]], p2 = pVerts[f[2]];
      const cross2D = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
      return { f, idx, ny: ny / len, avgZ, front: cross2D < 0 };
    });

    faceInfos.sort((a, b) => a.avgZ - b.avgZ);

    const [r, g, b] = pal.faceBase;
    const fillFace = (info) => {
      ctx.beginPath();
      info.f.forEach((vi, i) => {
        const p = pVerts[vi];
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      const isHL = info.idx === highlightFaceIdx;
      const boost = pal.isSurface ? 0.08 : 0.02;
      const shade = pal.dark
        ? Math.max(0.04, Math.min(0.24, 0.07 + boost + info.ny * 0.04 + (info.front ? 0.04 : -0.01)))
        : Math.max(0.07, Math.min(0.32, 0.12 + boost + info.ny * 0.07 + (info.front ? 0.05 : -0.02)));
      ctx.fillStyle = isHL
        ? `rgba(${r},${g},${b},${pal.dark ? 0.22 : 0.24})`
        : `rgba(${r},${g},${b},${shade})`;
      ctx.fill();
    };

    const accentMap = new Map();
    if (Array.isArray(accentEdges)) {
      for (const [a, b, color] of accentEdges) {
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        accentMap.set(key, color);
      }
    }

    const edgeMap = new Map();
    for (const info of faceInfos) {
      const f = info.f;
      for (let i = 0; i < f.length; i++) {
        const a = f[i], b = f[(i + 1) % f.length];
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!edgeMap.has(key)) edgeMap.set(key, { a, b, key, front: false });
        if (info.front) edgeMap.get(key).front = true;
      }
    }

    // 1. Back faces
    for (const info of faceInfos) {
      if (!info.front) fillFace(info);
    }

    // 2. Occluded back edges (dashed & dimmed behind front faces, including colored dimension edges)
    for (const e of edgeMap.values()) {
      if (e.front) continue;
      const acc = accentMap.get(e.key);
      if (acc) {
        ctx.save();
        ctx.globalAlpha = 0.42;
        drawLine3D(verts[e.a], verts[e.b], cx, cy, scale, acc, 1.8, true);
        ctx.restore();
      } else {
        drawLine3D(verts[e.a], verts[e.b], cx, cy, scale, pal.hidden, 1.4, true);
      }
    }

    // 3. Front faces
    for (const info of faceInfos) {
      if (info.front) fillFace(info);
    }

    // 4. Visible front edges (standard first, then colored dimension edges on top)
    for (const e of edgeMap.values()) {
      if (e.front && !accentMap.has(e.key)) {
        drawLine3D(verts[e.a], verts[e.b], cx, cy, scale, pal.stroke, 2.0, false);
      }
    }
    for (const e of edgeMap.values()) {
      if (e.front && accentMap.has(e.key)) {
        drawLine3D(verts[e.a], verts[e.b], cx, cy, scale, accentMap.get(e.key), 2.8, false);
      }
    }
  }
  function traceCamArc(y, rad, startPhi, endPhi, steps, cx, cy, scale, moveToStart = true) {
    for (let i = 0; i <= steps; i++) {
      const phi = startPhi + (endPhi - startPhi) * (i / steps);
      const p = projCamCircle(phi, y, rad, cx, cy, scale);
      if (i === 0 && moveToStart) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
  }

  function drawCircleXZ(y, rad, cx, cy, scale, pal, fillAlpha = 0.12, dashedBack = true) {
    const sil = getCircleSilhouette(y, rad, cx, cy, scale);
    const [r, g, b] = pal.faceBase;

    ctx.beginPath();
    traceCamArc(y, rad, 0, Math.PI * 2, 72, cx, cy, scale, true);
    ctx.closePath();
    ctx.fillStyle = `rgba(${r},${g},${b},${fillAlpha})`;
    ctx.fill();

    if (!dashedBack) {
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      return sil;
    }

    ctx.save();
    ctx.beginPath();
    traceCamArc(y, rad, sil.phiLeft, sil.phiRight + Math.PI * 2, 44, cx, cy, scale, true);
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = pal.hidden;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    traceCamArc(y, rad, sil.phiRight, sil.phiLeft, 44, cx, cy, scale, true);
    ctx.strokeStyle = pal.stroke;
    ctx.lineWidth = 2.0;
    ctx.stroke();
    return sil;
  }

  function drawLatheSolid(yBot, rBot, yTop, rTop, cx, cy, scale, pal) {
    const silBot = getCircleSilhouette(yBot, rBot, cx, cy, scale);
    const [r, g, b] = pal.faceBase;
    const isCone = rTop <= 0.01;
    const silTop = isCone ? null : getCircleSilhouette(yTop, rTop, cx, cy, scale);
    const apex = isCone ? proj([0, yTop, 0], cx, cy, scale) : null;

    ctx.beginPath();
    traceCamArc(yBot, rBot, silBot.phiRight, silBot.phiLeft, 44, cx, cy, scale, true);
    if (isCone) {
      ctx.lineTo(apex.x, apex.y);
    } else {
      ctx.lineTo(silTop.left.x, silTop.left.y);
      traceCamArc(yTop, rTop, silTop.phiLeft, silTop.phiRight, 44, cx, cy, scale, false);
    }
    ctx.closePath();
    ctx.fillStyle = `rgba(${r},${g},${b},${pal.dark ? 0.10 : 0.11})`;
    ctx.fill();

    drawCircleXZ(yBot, rBot, cx, cy, scale, pal, pal.dark ? 0.12 : 0.14, true);

    ctx.beginPath();
    if (isCone) {
      ctx.moveTo(silBot.left.x, silBot.left.y);
      ctx.lineTo(apex.x, apex.y);
      ctx.moveTo(silBot.right.x, silBot.right.y);
      ctx.lineTo(apex.x, apex.y);
    } else {
      ctx.moveTo(silBot.left.x, silBot.left.y);
      ctx.lineTo(silTop.left.x, silTop.left.y);
      ctx.moveTo(silBot.right.x, silBot.right.y);
      ctx.lineTo(silTop.right.x, silTop.right.y);
    }
    ctx.strokeStyle = pal.stroke;
    ctx.lineWidth = 2.05;
    ctx.lineCap = 'round';
    ctx.stroke();

    if (!isCone) {
      drawCircleXZ(yTop, rTop, cx, cy, scale, pal, pal.dark ? 0.15 : 0.18, false);
    }
  }

  function boxGeometry(hx, hy, hz) {
    const verts = [
      [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
      [-hx, -hy,  hz], [hx, -hy,  hz], [hx, hy,  hz], [-hx, hy,  hz]
    ];
    const faces = [
      [0, 3, 2, 1], [4, 5, 6, 7],
      [0, 1, 5, 4], [3, 7, 6, 2],
      [0, 4, 7, 3], [1, 2, 6, 5]
    ];
    return { verts, faces };
  }

  function renderScene() {
    if (!currentId) return;
    const rect = canvas.getBoundingClientRect();
    const W = rect.width || canvas.clientWidth || 150;
    const H = rect.height || canvas.clientHeight || 110;
    if (W === 0 || H === 0) return;
    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.round(W * dpr);
    const targetH = Math.round(H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2, cy = H / 2 - 4;
    const scale = Math.min(W, H) * 0.28;
    const meta3d = window.FormulaRegistry ? window.FormulaRegistry.getFormulaById(currentId) : null;
    const pal = getPalette(meta3d ? meta3d.measure : 'volume');
    activeSpotColors.clear();
    const sp = spotlightProvider();
    const hasSpot = !inThumbnail && sp.active;
    spotPulse = hasSpot ? (0.5 + 0.5 * Math.sin(performance.now() * 0.0085)) : 0;
    const vc = (v, fb = pal.accentLabel) => {
      const baseCol = window.VarColors ? window.VarColors.getColor(currentId, v, fb) : fb;
      if (!hasSpot) return baseCol;
      if (sp.has(v)) {
        const col = sp.getColor(currentId, v, pal.dark);
        activeSpotColors.add(col);
        return col;
      }
      return pal.dark ? 'rgba(255, 255, 255, 0.20)' : 'rgba(28, 28, 28, 0.18)';
    };

    const drawLoop3D = (pts3, color, width = 2.4, dashed = false) => {
      for (let i = 0; i < pts3.length; i++) {
        drawLine3D(pts3[i], pts3[(i + 1) % pts3.length], cx, cy, scale, color, width, dashed);
      }
    };

    switch (currentId) {
      case 'cube-vol':
      case 'cube-sa': {
        const ca = vc('a');
        const { verts, faces } = boxGeometry(0.92, 0.92, 0.92);
        drawPolyhedron(verts, faces, cx, cy, scale, pal, currentId === 'cube-sa' ? 1 : -1, [
          [4, 5, ca], [5, 6, ca], [5, 1, ca]
        ]);
        drawLabel('a', [0, -0.92, 0.92], cx, cy, scale, ca, 0, 16);
        drawLabel('a', [0.92, 0, 0.92], cx, cy, scale, ca, 14, 0);
        drawLabel('a', [0.92, -0.92, 0], cx, cy, scale, ca, 14, 12);
        break;
      }

      case 'rect-prism-vol':
      case 'rect-prism-sa': {
        const cl = vc('l'), cw = vc('w'), ch = vc('h');
        const { verts, faces } = boxGeometry(1.25, 0.78, 0.68);
        drawPolyhedron(verts, faces, cx, cy, scale, pal, currentId === 'rect-prism-sa' ? 1 : -1, [
          [4, 5, cl], [5, 1, cw], [5, 6, ch]
        ]);
        drawLabel('l', [0, -0.78, 0.68], cx, cy, scale, cl, 0, 16);
        drawLabel('w', [1.25, -0.78, 0], cx, cy, scale, cw, 14, 12);
        drawLabel('h', [1.25, 0, 0.68], cx, cy, scale, ch, 14, 0);
        break;
      }

      case 'right-prism-vol': {
        const cB = vc('B'), ch = vc('h');
        const h = 0.95;
        const bPts = [[-1.0, -h, 0.65], [1.0, -h, 0.65], [0, -h, -0.95]];
        const tPts = [[-1.0,  h, 0.65], [1.0,  h, 0.65], [0,  h, -0.95]];
        const verts = [...bPts, ...tPts];
        const faces = [
          [0, 2, 1], [3, 4, 5],
          [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]
        ];
        drawPolyhedron(verts, faces, cx, cy, scale, pal, 0, [
          [0, 1, cB], [1, 2, cB], [2, 0, cB], [1, 4, ch]
        ]);
        drawLabel('B', [0, -h, 0.1], cx, cy, scale, cB, 0, 4);
        drawLabel('h', [1.0, 0, 0.65], cx, cy, scale, ch, 16, 0);
        break;
      }

      case 'cylinder-vol':
      case 'cylinder-sa': {
        const cr = vc('r'), ch = vc('h');
        drawLatheSolid(-1.0, 0.88, 1.0, 0.88, cx, cy, scale, pal);
        drawLine3D([0, -1.0, 0], [0, 1.0, 0], cx, cy, scale, ch, 2.2, true);
        drawLine3D([0, 1.0, 0], [0.88, 1.0, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, 1.0, 0], cx, cy, scale, cr, 3.4);
        drawLabel('r', [0.44, 1.0, 0], cx, cy, scale, cr, 0, -13);
        drawLabel('h', [0, 0, 0], cx, cy, scale, ch, -14, 0);
        break;
      }

      case 'pyramid-vol': {
        const cB = vc('B'), ch = vc('h');
        const s = 1.0, h = 1.15;
        const basePts = [[-s, -0.85, -s], [s, -0.85, -s], [s, -0.85, s], [-s, -0.85, s]];
        const verts = [...basePts, [0, h, 0]];
        const faces = [
          [0, 1, 2, 3], [3, 2, 4], [2, 1, 4], [1, 0, 4], [0, 3, 4]
        ];
        drawPolyhedron(verts, faces, cx, cy, scale, pal, 0, [
          [0, 1, cB], [1, 2, cB], [2, 3, cB], [3, 0, cB]
        ]);
        drawLine3D([0, -0.85, 0], [0, h, 0], cx, cy, scale, ch, 2.3, true);
        drawDot3D([0, -0.85, 0], cx, cy, scale, ch, 3.3);
        drawLabel('h', [0, 0.15, 0], cx, cy, scale, ch, 14, 0);
        drawLabel('B', [0, -0.85, 0.45], cx, cy, scale, cB, 0, 12);
        break;
      }

      case 'cone-vol':
      case 'cone-sa':
      case 'cone-slant-height': {
        const cr = vc('r'), ch = vc('h'), cl = vc('l');
        drawLatheSolid(-0.95, 0.98, 1.15, 0, cx, cy, scale, pal);
        drawLine3D([0, -0.95, 0], [0.98, -0.95, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, -0.95, 0], cx, cy, scale, cr, 3.3);
        drawLabel('r', [0.49, -0.95, 0], cx, cy, scale, cr, 0, 14);
        if (currentId !== 'cone-sa') {
          drawLine3D([0, -0.95, 0], [0, 1.15, 0], cx, cy, scale, ch, 2.3, true);
          drawLabel('h', [0, 0.1, 0], cx, cy, scale, ch, -14, 0);
        }
        if (currentId === 'cone-sa' || currentId === 'cone-slant-height') {
          drawLine3D([0.98, -0.95, 0], [0, 1.15, 0], cx, cy, scale, cl, 2.8);
          drawLabel('l', [0.55, 0.15, 0], cx, cy, scale, cl, 14, -6);
        }
        break;
      }

      case 'frustum-cone-vol': {
        const cR = vc('R'), cr = vc('r'), ch = vc('h');
        drawLatheSolid(-0.9, 1.05, 0.85, 0.56, cx, cy, scale, pal);
        drawLine3D([0, -0.9, 0], [0, 0.85, 0], cx, cy, scale, ch, 2.2, true);
        drawLine3D([0, -0.9, 0], [1.05, -0.9, 0], cx, cy, scale, cR, 2.6);
        drawLine3D([0, 0.85, 0], [0.56, 0.85, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, -0.9, 0], cx, cy, scale, cR, 3.3);
        drawDot3D([0, 0.85, 0], cx, cy, scale, cr, 3.3);
        drawLabel('R', [0.52, -0.9, 0], cx, cy, scale, cR, 0, 14);
        drawLabel('r', [0.28, 0.85, 0], cx, cy, scale, cr, 0, -13);
        drawLabel('h', [0, 0, 0], cx, cy, scale, ch, -14, 0);
        break;
      }

      case 'frustum-pyramid-vol': {
        const cB1 = vc('B_1'), cB2 = vc('B_2'), ch = vc('h');
        const s1 = 1.05, s2 = 0.55, y1 = -0.85, y2 = 0.85;
        const b1Pts = [[-s1, y1, -s1], [s1, y1, -s1], [s1, y1, s1], [-s1, y1, s1]];
        const b2Pts = [[-s2, y2, -s2], [s2, y2, -s2], [s2, y2, s2], [-s2, y2, s2]];
        const verts = [...b1Pts, ...b2Pts];
        const faces = [
          [0, 1, 2, 3], [4, 7, 6, 5],
          [3, 2, 6, 7], [2, 1, 5, 6], [1, 0, 4, 5], [0, 3, 7, 4]
        ];
        drawPolyhedron(verts, faces, cx, cy, scale, pal, 1, [
          [0, 1, cB1], [1, 2, cB1], [2, 3, cB1], [3, 0, cB1],
          [4, 5, cB2], [5, 6, cB2], [6, 7, cB2], [7, 4, cB2]
        ]);
        drawLine3D([0, y1, 0], [0, y2, 0], cx, cy, scale, ch, 2.2, true);
        drawLabel('B', [0, y1, 0.35], cx, cy, scale, cB1, 0, 10, '1');
        drawLabel('B', [0, y2, 0], cx, cy, scale, cB2, 0, -4, '2');
        drawLabel('h', [0, 0, 0], cx, cy, scale, ch, -14, 0);
        break;
      }

      case 'sphere-vol':
      case 'sphere-sa': {
        const cr = vc('r');
        const R = 1.15;
        const radPx = R * scale;
        const [r, g, b] = pal.faceBase;
        const grad = ctx.createRadialGradient(cx - radPx * 0.3, cy - radPx * 0.3, radPx * 0.1, cx, cy, radPx);
        grad.addColorStop(0, `rgba(${r},${g},${b},${pal.dark ? 0.22 : 0.20})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},${pal.dark ? 0.04 : 0.04})`);
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        drawCircleXZ(0, R, cx, cy, scale, pal, 0.04, true);
        drawLine3D([0, 0, 0], [R, 0, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, 0, 0], cx, cy, scale, cr, 3.6);
        drawLabel('r', [R * 0.52, 0, 0], cx, cy, scale, cr, 0, -13);
        break;
      }

      case 'spherical-cap-vol': {
        const cR = vc('R'), ch = vc('h');
        const R = 1.15;
        const radPx = R * scale;
        const capY = 0.48;
        const capR = Math.sqrt(R * R - capY * capY);

        ctx.save();
        ctx.beginPath();
        ctx.setLineDash([5, 5]);
        ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
        ctx.strokeStyle = pal.hidden;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();

        const [r, g, b] = pal.faceBase;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, Math.PI * 1.14, Math.PI * 1.86);
        ctx.fillStyle = `rgba(${r},${g},${b},${pal.dark ? 0.18 : 0.22})`;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();

        drawCircleXZ(capY, capR, cx, cy, scale, pal, pal.dark ? 0.14 : 0.18, true);
        drawLine3D([0, capY, 0], [0, R, 0], cx, cy, scale, ch, 2.6);
        drawLine3D([0, 0, 0], [R * 0.72, -R * 0.69, 0], cx, cy, scale, cR, 2.2, true);
        drawDot3D([0, 0, 0], cx, cy, scale, cR, 3.4);
        drawDot3D([0, capY, 0], cx, cy, scale, ch, 3.4);
        drawLabel('h', [0, (capY + R) / 2, 0], cx, cy, scale, ch, 14, 0);
        drawLabel('R', [R * 0.36, -R * 0.35, 0], cx, cy, scale, cR, 14, -6);
        break;
      }

      case 'torus-vol': {
        const cR = vc('R'), cr = vc('r');
        const R = 0.88, tr = 0.36;
        const uSteps = 44, vSteps = 20;
        const [crBase, cgBase, cbBase] = pal.faceBase;
        for (let j = 0; j < vSteps; j += 2) {
          const v = (j / vSteps) * Math.PI * 2;
          ctx.beginPath();
          for (let i = 0; i <= uSteps; i++) {
            const u = (i / uSteps) * Math.PI * 2;
            const x = (R + tr * Math.cos(v)) * Math.cos(u);
            const y = tr * Math.sin(v);
            const z = (R + tr * Math.cos(v)) * Math.sin(u);
            const p = proj([x, y, z], cx, cy, scale);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = `rgba(${crBase},${cgBase},${cbBase},${pal.dark ? 0.34 : 0.36})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        for (let i = 0; i < uSteps; i += 2) {
          const u = (i / uSteps) * Math.PI * 2;
          ctx.beginPath();
          for (let j = 0; j <= vSteps; j++) {
            const v = (j / vSteps) * Math.PI * 2;
            const x = (R + tr * Math.cos(v)) * Math.cos(u);
            const y = tr * Math.sin(v);
            const z = (R + tr * Math.cos(v)) * Math.sin(u);
            const p = proj([x, y, z], cx, cy, scale);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = pal.stroke;
          ctx.globalAlpha = 0.36;
          ctx.lineWidth = 1.15;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        drawLine3D([0, 0, 0], [R, 0, 0], cx, cy, scale, cR, 2.6);
        drawLine3D([R, 0, 0], [R, tr, 0], cx, cy, scale, cr, 2.6);
        drawDot3D([0, 0, 0], cx, cy, scale, cR, 3.4);
        drawDot3D([R, 0, 0], cx, cy, scale, cr, 3.4);
        drawLabel('R', [R * 0.5, 0, 0], cx, cy, scale, cR, 0, 14);
        drawLabel('r', [R, tr * 0.55, 0], cx, cy, scale, cr, 13, 0);
        break;
      }

      case 'ellipsoid-vol': {
        const ca = vc('a'), cb = vc('b'), cc = vc('c');
        const a = 1.32, b = 0.82, c = 0.96;
        const [crBase, cgBase, cbBase] = pal.faceBase;
        const drawEllipseCurve = (fn, strokeCol, width) => {
          const N = 72;
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i <= N; i++) {
            const t = (i / N) * Math.PI * 2;
            const p = proj(fn(t), cx, cy, scale);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = strokeCol;
          ctx.lineWidth = width;
          ctx.stroke();
          ctx.restore();
        };
        drawEllipseCurve(t => [a * Math.cos(t), 0, c * Math.sin(t)], pal.stroke, 1.9);
        drawEllipseCurve(t => [a * Math.cos(t), b * Math.sin(t), 0], pal.stroke, 2.0);
        drawEllipseCurve(t => [0, b * Math.sin(t), c * Math.cos(t)], `rgba(${crBase},${cgBase},${cbBase},${pal.dark ? 0.35 : 0.45})`, 1.6);

        drawLine3D([0, 0, 0], [a, 0, 0], cx, cy, scale, ca, 2.6);
        drawLine3D([0, 0, 0], [0, b, 0], cx, cy, scale, cb, 2.6);
        drawLine3D([0, 0, 0], [0, 0, c], cx, cy, scale, cc, 2.6);
        drawDot3D([0, 0, 0], cx, cy, scale, pal.stroke, 3.5);
        drawLabel('a', [a * 0.65, 0, 0], cx, cy, scale, ca, 0, 14);
        drawLabel('b', [0, b * 0.65, 0], cx, cy, scale, cb, -13, 0);
        drawLabel('c', [0, 0, c * 0.65], cx, cy, scale, cc, 13, 8);
        break;
      }

      case 'prismoidal': {
        const cA1 = vc('A_1'), cAm = vc('A_m'), cA2 = vc('A_2'), cL = vc('L');
        const s1 = 1.05, s2 = 0.65, sm = (s1 + s2) / 2;
        const y1 = -0.92, y2 = 0.92, ym = 0;
        const b1Pts = [[-s1, y1, -s1 * 0.7], [s1, y1, -s1 * 0.7], [s1, y1, s1 * 0.7], [-s1, y1, s1 * 0.7]];
        const b2Pts = [[-s2, y2, -s2 * 0.7], [s2, y2, -s2 * 0.7], [s2, y2, s2 * 0.7], [-s2, y2, s2 * 0.7]];
        const verts = [...b1Pts, ...b2Pts];
        const faces = [
          [0, 1, 2, 3], [4, 7, 6, 5],
          [3, 2, 6, 7], [2, 1, 5, 6], [1, 0, 4, 5], [0, 3, 7, 4]
        ];
        drawPolyhedron(verts, faces, cx, cy, scale, pal, -1, [
          [0, 1, cA1], [1, 2, cA1], [2, 3, cA1], [3, 0, cA1],
          [4, 5, cA2], [5, 6, cA2], [6, 7, cA2], [7, 4, cA2]
        ]);

        const mVerts = [
          [-sm, ym, -sm * 0.7], [sm, ym, -sm * 0.7], [sm, ym, sm * 0.7], [-sm, ym, sm * 0.7]
        ].map(v => proj(v, cx, cy, scale));
        const [r, g, b] = pal.faceBase;
        ctx.beginPath();
        mVerts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();
        ctx.fillStyle = `rgba(${r},${g},${b},${pal.dark ? 0.16 : 0.18})`;
        ctx.fill();
        ctx.strokeStyle = cAm;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        drawLine3D([1.28, y1, 0], [1.28, y2, 0], cx, cy, scale, cL, 2.2, true);
        drawLabel('L', [1.28, 0, 0], cx, cy, scale, cL, 13, 0);
        drawLabel('A', [0, y1, 0], cx, cy, scale, cA1, 0, 12, '1');
        drawLabel('A', [0, ym, 0], cx, cy, scale, cAm, 0, 0, 'm');
        drawLabel('A', [0, y2, 0], cx, cy, scale, cA2, 0, -10, '2');
        break;
      }

      default: {
        if (window.ExtraSlides && typeof window.ExtraSlides.render3D === 'function') {
          window.ExtraSlides.render3D(currentId, {
            ctx, cx, cy, scale, pal, vc,
            proj, rot, drawLabel, drawLine3D, drawDot3D,
            drawPolyhedron, drawCircleXZ, drawLatheSolid, drawLoop3D,
            getCircleSilhouette
          });
        }
        break;
      }
    }
  }

  function needsContinuousLoop() {
    if (!currentId) return false;
    return autoRotate || isDragging || spotlightProvider().active;
  }

  function loop(now) {
    rafId = null;
    if (!currentId) {
      lastTime = 0;
      return;
    }
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
    lastTime = now;

    if (autoRotate && !isDragging) {
      yaw += ROT_SPEED * dt;
      dirty = true;
    }
    if (spotlightProvider().active) {
      dirty = true;
    }

    if (dirty) {
      renderScene();
      dirty = false;
    }

    if (needsContinuousLoop()) {
      rafId = requestAnimationFrame(loop);
    } else {
      lastTime = 0;
    }
  }

  function wake() {
    dirty = true;
    if (!currentId) return;
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  const boundCanvases = new WeakSet();
  const endDrag = () => { isDragging = false; };
  function bindCanvas(el) {
    if (!el || boundCanvases.has(el)) return;
    boundCanvases.add(el);
    el.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
      wake();
    });
    el.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      yaw -= dx * 0.01;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.01));
      lastX = e.clientX;
      lastY = e.clientY;
      wake();
    });
    let lastTapTime = 0;
    el.addEventListener('dblclick', () => { yaw = -0.58; pitch = 0.36; wake(); });
    el.addEventListener('pointerup', (e) => {
      endDrag();
      if (e.pointerType === 'touch') {
        const now = Date.now();
        if (now - lastTapTime < 280) { yaw = -0.58; pitch = 0.36; wake(); lastTapTime = 0; }
        else { lastTapTime = now; }
      }
    });
    el.addEventListener('pointercancel', endDrag);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => {
        if (currentId && canvas === el) wake();
      }).observe(el);
    }
  }
  bindCanvas(mainCanvas);

  return {
    setSpotlightProvider(fn) {
      if (typeof fn === 'function') spotlightProvider = fn;
    },
    start(id, targetCanvas = null) {
      const nextCanvas = targetCanvas || mainCanvas;
      if (nextCanvas) {
        bindCanvas(nextCanvas);
        canvas = nextCanvas;
        ctx = nextCanvas.getContext('2d');
      }
      currentId = id;
      wake();
    },
    stop() {
      currentId = null;
      lastTime = 0;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    reset() {
      yaw = -0.58;
      pitch = 0.36;
      wake();
    },
    toggleAutoRotate() {
      autoRotate = !autoRotate;
      wake();
      return autoRotate;
    },
    requestRender() {
      wake();
    },
    renderThumbnail(id, targetCanvas) {
      if (!targetCanvas) return;
      const targetCtx = targetCanvas.getContext('2d');
      if (!targetCtx) return;
      const prevCanvas = canvas;
      const prevCtx = ctx;
      const prevId = currentId;
      const prevYaw = yaw;
      const prevPitch = pitch;
      try {
        inThumbnail = true;
        canvas = targetCanvas;
        ctx = targetCtx;
        currentId = id;
        yaw = -0.58;
        pitch = 0.36;
        renderScene();
      } finally {
        inThumbnail = false;
        canvas = prevCanvas;
        ctx = prevCtx;
        currentId = prevId;
        yaw = prevYaw;
        pitch = prevPitch;
      }
    }
  };
})();
