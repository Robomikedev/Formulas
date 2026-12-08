window.ProblemDiagrams = (() => {
  function getPal() {
    const dark = document.documentElement.classList.contains('dark');
    return {
      dark,
      stroke: dark ? '#EDEDED' : '#181818',
      hidden: dark ? 'rgba(170,170,170,0.34)' : 'rgba(94,92,86,0.34)',
      accent: dark ? '#E87452' : '#D45432',
      accentSoft: dark ? 'rgba(232,116,82,0.16)' : 'rgba(212,84,50,0.11)',
      sage: dark ? '#5AC18E' : '#2B7A57',
      sageSoft: dark ? 'rgba(90,193,142,0.16)' : 'rgba(43,122,87,0.12)',
      ochre: dark ? '#E6B14A' : '#B87B14',
      ochreSoft: dark ? 'rgba(230,177,74,0.18)' : 'rgba(184,123,20,0.14)',
      muted: dark ? '#9A9A9A' : '#5E5C56',
      grid: dark ? '#343434' : '#D4CFC5',
      surface: dark ? '#1F1F1F' : '#FFFFFF',
      well: dark ? '#272727' : '#EDEAE2'
    };
  }

  // ==================== INTERACTIVE 3D CANVAS ENGINE (PROBLEMS) ====================
  const CUSTOM_3D_IDS = new Set(['rs1-028', 'rs1-041', 'rs1-079', 'rs1-089']);

  const EngineProb3D = (() => {
    let canvas = null;
    let ctx = null;
    let currentId = null;
    let isRevealed = false;
    let yaw = -0.62;
    let pitch = 0.34;
    let autoRotate = true;
    let isDragging = false;
    let lastX = 0, lastY = 0;
    let rafId = null;
    let lastTime = 0;
    let dirty = true;
    const bound = new WeakSet();

    function defaultCam(id) {
      if (id === 'rs1-041') return { yaw: -0.52, pitch: 0.38 };
      if (id === 'rs1-079') return { yaw: -0.78, pitch: 0.32 };
      if (id === 'rs1-089') return { yaw: -0.62, pitch: 0.42 };
      return { yaw: -0.62, pitch: 0.32 };
    }

    const FOV = 5.4;
    const DEPTH_K = 0.40;
    const ROT_SPEED = 0.34;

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
      return { x: cx + r[0] * scale * d, y: cy - r[1] * scale * d, z: r[2], d };
    }

    function drawLine(a, b, cx, cy, sc, col, w = 2, dashed = false) {
      const pa = proj(a, cx, cy, sc);
      const pb = proj(b, cx, cy, sc);
      ctx.save();
      ctx.beginPath();
      if (dashed) ctx.setLineDash([5, 5]);
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }

    function drawTag(text, x, y, col, size = 13, align = 'center') {
      ctx.save();
      ctx.font = `700 ${size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = col;
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y);
      ctx.restore();
    }

    function drawBox(verts, faces, cx, cy, sc, rgb, pal, hlFaceIdx = -1, strokeCol = null) {
      const rV = verts.map(rot);
      const pV = verts.map(v => proj(v, cx, cy, sc));
      const fInfo = faces.map((f, idx) => {
        const v0 = rV[f[0]], v1 = rV[f[1]], v2 = rV[f[2]];
        const ux = v1[0] - v0[0], uy = v1[1] - v0[1], uz = v1[2] - v0[2];
        const vx = v2[0] - v0[0], vy = v2[1] - v0[1], vz = v2[2] - v0[2];
        const ny = uz * vx - ux * vz;
        const nx = uy * vz - uz * vy;
        const nz = ux * vy - uy * vx;
        const len = Math.hypot(nx, ny, nz) || 1;
        const avgZ = f.reduce((s, i) => s + rV[i][2], 0) / f.length;
        const p0 = pV[f[0]], p1 = pV[f[1]], p2 = pV[f[2]];
        const cross2D = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
        return { f, idx, ny: ny / len, avgZ, front: cross2D < 0 };
      });
      fInfo.sort((a, b) => a.avgZ - b.avgZ);

      const edges = new Map();
      for (const info of fInfo) {
        for (let i = 0; i < info.f.length; i++) {
          const a = info.f[i], b = info.f[(i + 1) % info.f.length];
          const key = a < b ? `${a}-${b}` : `${b}-${a}`;
          if (!edges.has(key)) edges.set(key, { a, b, front: false });
          if (info.front) edges.get(key).front = true;
        }
      }

      const [r, g, b] = rgb;
      const fillFace = (info) => {
        ctx.beginPath();
        info.f.forEach((vi, i) => i === 0 ? ctx.moveTo(pV[vi].x, pV[vi].y) : ctx.lineTo(pV[vi].x, pV[vi].y));
        ctx.closePath();
        const isHL = info.idx === hlFaceIdx;
        const alpha = isHL
          ? (pal.dark ? 0.36 : 0.34)
          : Math.max(0.08, Math.min(0.30, (pal.dark ? 0.12 : 0.14) + info.ny * 0.06 + (info.front ? 0.06 : -0.02)));
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.fill();
      };

      for (const info of fInfo) if (!info.front) fillFace(info);
      for (const e of edges.values()) if (!e.front) drawLine(verts[e.a], verts[e.b], cx, cy, sc, pal.hidden, 1.3, true);
      for (const info of fInfo) if (info.front) fillFace(info);
      for (const e of edges.values()) if (e.front) drawLine(verts[e.a], verts[e.b], cx, cy, sc, strokeCol || pal.stroke, 1.9, false);
      return pV;
    }

    // ---- #28: 3D Spherical Wedge (100 deg, R = 15 cm) -> Melted Rectangular Gold Bar (A = 100 cm², L = ?) ----
    function renderWedgeToBar(W, H, pal) {
      const compact = W < 440;
      const cx1 = W * (compact ? 0.33 : 0.32);
      const cy1 = H * 0.49;
      const sc1 = Math.min(W * 0.46, H * 0.72) * 0.38;
      const R = 1.05;
      const goldRGB = pal.dark ? [230, 177, 74] : [184, 123, 20];
      const accRGB = pal.dark ? [232, 116, 82] : [212, 84, 50];

      // 1. Ghost parent sphere silhouette & equatorial guide
      const radPx = R * sc1;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx1, cy1, radPx, 0, Math.PI * 2);
      ctx.fillStyle = pal.dark ? 'rgba(255,255,255,0.03)' : 'rgba(24,24,24,0.025)';
      ctx.fill();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = pal.hidden;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      // Ghost equator circle
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 56; i++) {
        const a = (i / 56) * Math.PI * 2;
        const p = proj([R * Math.cos(a), 0, R * Math.sin(a)], cx1, cy1, sc1);
        i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = pal.hidden;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // 2. Build depth-sorted 100-degree Spherical Wedge mesh (lune surface + 2 planar semicircular faces)
      const thetaRad = (100 * Math.PI) / 180;
      const phi0 = -thetaRad / 2;
      const phi1 = thetaRad / 2;
      const latN = 12, lonN = 8;
      const polys = [];

      const sphPt = (lat, phi) => [
        R * Math.cos(lat) * Math.cos(phi),
        R * Math.sin(lat),
        R * Math.cos(lat) * Math.sin(phi)
      ];

      // Curved lune quads
      for (let i = 0; i < latN; i++) {
        const la0 = -Math.PI / 2 + (Math.PI * i) / latN;
        const la1 = -Math.PI / 2 + (Math.PI * (i + 1)) / latN;
        for (let j = 0; j < lonN; j++) {
          const pA = phi0 + (thetaRad * j) / lonN;
          const pB = phi0 + (thetaRad * (j + 1)) / lonN;
          const pts3 = [sphPt(la0, pA), sphPt(la0, pB), sphPt(la1, pB), sphPt(la1, pA)];
          const rPts = pts3.map(rot);
          const avgZ = rPts.reduce((s, q) => s + q[2], 0) / 4;
          const avgY = rPts.reduce((s, q) => s + q[1], 0) / 4;
          polys.push({ pts3, avgZ, kind: 'lune', shade: 0.24 + avgY * 0.10 + avgZ * 0.07 });
        }
      }

      // Two semi-circular planar wedge faces at phi0 & phi1 (sliced into clean strips from axis)
      [phi0, phi1].forEach((phi, idx) => {
        for (let i = 0; i < latN; i++) {
          const la0 = -Math.PI / 2 + (Math.PI * i) / latN;
          const la1 = -Math.PI / 2 + (Math.PI * (i + 1)) / latN;
          const y0 = R * Math.sin(la0), y1 = R * Math.sin(la1);
          const pts3 = [[0, y0, 0], sphPt(la0, phi), sphPt(la1, phi), [0, y1, 0]];
          const rPts = pts3.map(rot);
          const avgZ = rPts.reduce((s, q) => s + q[2], 0) / 4;
          polys.push({ pts3, avgZ, kind: 'flat', shade: idx === 0 ? 0.34 : 0.26 });
        }
      });

      polys.sort((a, b) => a.avgZ - b.avgZ);

      for (const poly of polys) {
        const p2 = poly.pts3.map(v => proj(v, cx1, cy1, sc1));
        ctx.beginPath();
        p2.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
        ctx.closePath();
        const a = Math.max(0.14, Math.min(0.46, poly.shade));
        ctx.fillStyle = `rgba(${goldRGB[0]},${goldRGB[1]},${goldRGB[2]},${a.toFixed(3)})`;
        ctx.fill();
      }

      // Crisp meridian outlines of the 100-degree wedge + central vertical axis
      drawLine([0, -R, 0], [0, R, 0], cx1, cy1, sc1, pal.stroke, 2.0, false);
      [phi0, phi1].forEach(phi => {
        ctx.beginPath();
        for (let i = 0; i <= 28; i++) {
          const la = -Math.PI / 2 + (Math.PI * i) / 28;
          const p = proj(sphPt(la, phi), cx1, cy1, sc1);
          i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = pal.ochre;
        ctx.lineWidth = 2.3;
        ctx.stroke();
      });

      // Highlighted equatorial dihedral arc (θ = 100°) and radius R
      ctx.beginPath();
      for (let i = 0; i <= 20; i++) {
        const phi = phi0 + (thetaRad * i) / 20;
        const p = proj([R * 0.52 * Math.cos(phi), 0, R * 0.52 * Math.sin(phi)], cx1, cy1, sc1);
        i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      drawLine([0, 0, 0], [R * Math.cos(phi1), 0, R * Math.sin(phi1)], cx1, cy1, sc1, pal.accent, 2.2, false);

      // Middle transition indicator (V_wedge = V_bar)
      const midX = W * 0.585;
      ctx.save();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(midX - 18, cy1);
      ctx.lineTo(midX + 16, cy1);
      ctx.moveTo(midX + 9, cy1 - 6);
      ctx.lineTo(midX + 16, cy1);
      ctx.lineTo(midX + 9, cy1 + 6);
      ctx.stroke();
      ctx.restore();
      drawTag('V₁ = V₂', midX, cy1 - 18, pal.muted, compact ? 10.5 : 12);

      // 3. Recast 3D Rectangular Gold Bar on Right
      const cx2 = W * (compact ? 0.80 : 0.79);
      const cy2 = H * 0.49;
      const sc2 = sc1 * 0.82;
      const hx = 0.42, hy = 1.02, hz = 0.42;
      const bVerts = [
        [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
        [-hx, -hy,  hz], [hx, -hy,  hz], [hx, hy,  hz], [-hx, hy,  hz]
      ];
      const bFaces = [
        [0, 3, 2, 1], [4, 5, 6, 7],
        [0, 1, 5, 4], [3, 7, 6, 2],
        [0, 4, 7, 3], [1, 2, 6, 5]
      ];
      drawBox(bVerts, bFaces, cx2, cy2, sc2, goldRGB, pal, 3, pal.ochre);

      // Highlight top cross-section A = 100 cm²
      const topC = proj([0, hy, 0], cx2, cy2, sc2);
      drawTag('A = 100 cm²', cx2, Math.max(54, topC.y - 26), pal.accent, compact ? 10.5 : 12);

      // Clean non-overlapping footer tags
      const footY = H - 22;
      drawTag('Wedge → θ = 100° | D = 30 cm', cx1, footY, pal.stroke, compact ? 10.5 : 12);
      drawTag(isRevealed ? 'Bar L = 39.27 cm' : 'Bar L = ?', cx2, footY, pal.accent, compact ? 11 : 12.5);
    }

    // ---- #41: 3D Cube (60 mm) + 8 Tightly Packed Depth-Sorted Marbles + Water ----
    function renderCubeMarbles(W, H, pal) {
      const cx = W * 0.50;
      const cy = H * 0.48;
      const sc = Math.min(W, H) * 0.275;
      const waterRGB = pal.dark ? [90, 193, 142] : [43, 122, 87];
      const h = 1.0;

      const verts = [
        [-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h],
        [-h, -h,  h], [h, -h,  h], [h, h,  h], [-h, h,  h]
      ];
      const faces = [
        [0, 3, 2, 1], [4, 5, 6, 7],
        [0, 1, 5, 4], [3, 7, 6, 2],
        [0, 4, 7, 3], [1, 2, 6, 5]
      ];

      const rV = verts.map(rot);
      const pV = verts.map(v => proj(v, cx, cy, sc));
      const fInfo = faces.map((f, idx) => {
        const avgZ = f.reduce((s, i) => s + rV[i][2], 0) / 4;
        const p0 = pV[f[0]], p1 = pV[f[1]], p2 = pV[f[2]];
        const cross2D = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
        return { f, idx, avgZ, front: cross2D < 0 };
      });
      fInfo.sort((a, b) => a.avgZ - b.avgZ);

      const edges = new Map();
      for (const info of fInfo) {
        for (let i = 0; i < 4; i++) {
          const a = info.f[i], b = info.f[(i + 1) % 4];
          const key = a < b ? `${a}-${b}` : `${b}-${a}`;
          if (!edges.has(key)) edges.set(key, { a, b, front: false });
          if (info.front) edges.get(key).front = true;
        }
      }

      // 1. Back cube faces (translucent water) & dashed back edges
      for (const info of fInfo) {
        if (info.front) continue;
        ctx.beginPath();
        info.f.forEach((vi, i) => i === 0 ? ctx.moveTo(pV[vi].x, pV[vi].y) : ctx.lineTo(pV[vi].x, pV[vi].y));
        ctx.closePath();
        ctx.fillStyle = `rgba(${waterRGB[0]},${waterRGB[1]},${waterRGB[2]},${pal.dark ? 0.14 : 0.15})`;
        ctx.fill();
      }
      for (const e of edges.values()) {
        if (!e.front) drawLine(verts[e.a], verts[e.b], cx, cy, sc, pal.hidden, 1.3, true);
      }

      // 2. Eight 3D marbles in exact 2×2×2 packing (center ±0.5, radius 0.5) sorted back-to-front
      const marbles = [];
      for (const sx of [-0.5, 0.5]) {
        for (const sy of [-0.5, 0.5]) {
          for (const sz of [-0.5, 0.5]) {
            const p = proj([sx, sy, sz], cx, cy, sc);
            marbles.push({ x: p.x, y: p.y, z: p.z, r: 0.495 * sc * p.d });
          }
        }
      }
      marbles.sort((a, b) => a.z - b.z);

      for (const m of marbles) {
        const grad = ctx.createRadialGradient(
          m.x - m.r * 0.34, m.y - m.r * 0.34, m.r * 0.08,
          m.x, m.y, m.r
        );
        if (pal.dark) {
          grad.addColorStop(0, '#F5A68C');
          grad.addColorStop(0.55, '#D96B4A');
          grad.addColorStop(1, '#7D3520');
        } else {
          grad.addColorStop(0, '#FCE4DC');
          grad.addColorStop(0.55, '#D45432');
          grad.addColorStop(1, '#8C2F16');
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = pal.dark ? 'rgba(24,24,24,0.75)' : 'rgba(24,24,24,0.65)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      // 3. Translucent front water faces & crisp front cube edges
      for (const info of fInfo) {
        if (!info.front) continue;
        ctx.beginPath();
        info.f.forEach((vi, i) => i === 0 ? ctx.moveTo(pV[vi].x, pV[vi].y) : ctx.lineTo(pV[vi].x, pV[vi].y));
        ctx.closePath();
        ctx.fillStyle = `rgba(${waterRGB[0]},${waterRGB[1]},${waterRGB[2]},${pal.dark ? 0.09 : 0.11})`;
        ctx.fill();
      }
      for (const e of edges.values()) {
        if (e.front) drawLine(verts[e.a], verts[e.b], cx, cy, sc, pal.stroke, 2.0, false);
      }

      // Clean non-overlapping footer caption
      const compact = W < 440;
      drawTag(
        isRevealed
          ? '60 mm Cube | 8 Marbles | V_water = 102,902.66 mm³'
          : '60 mm Cube | 8 Marbles (2×2×2) | V_water = ?',
        cx, H - 20, pal.sage, compact ? 10.5 : 12.5
      );
    }

    // ---- #79: Interactive 3D Intersecting Planes (Dihedral Angle) ----
    function renderDihedral(W, H, pal) {
      const cx = W * 0.50;
      const cy = H * 0.50;
      const sc = Math.min(W, H) * 0.285;
      const accRGB = pal.dark ? [232, 116, 82] : [212, 84, 50];
      const sageRGB = pal.dark ? [90, 193, 142] : [43, 122, 87];
      const angle = (58 * Math.PI) / 180;
      const L = 1.05, Wp = 1.25;

      // Plane 1 (horizontal XZ half-plane along hinge z in [-L, L], x in [0, Wp])
      const p1 = [[0, 0, -L], [Wp, 0, -L], [Wp, 0, L], [0, 0, L]];
      // Plane 2 (tilted at 58 deg from Plane 1 along same hinge)
      const cx2 = Wp * Math.cos(angle), cy2 = Wp * Math.sin(angle);
      const p2 = [[0, 0, -L], [cx2, cy2, -L], [cx2, cy2, L], [0, 0, L]];

      const planes = [
        { pts: p1, rgb: sageRGB, stroke: pal.sage, avgZ: p1.reduce((s, q) => s + rot(q)[2], 0) / 4 },
        { pts: p2, rgb: accRGB, stroke: pal.accent, avgZ: p2.reduce((s, q) => s + rot(q)[2], 0) / 4 }
      ];
      planes.sort((a, b) => a.avgZ - b.avgZ);

      for (const pl of planes) {
        const pr = pl.pts.map(v => proj(v, cx, cy, sc));
        ctx.beginPath();
        pr.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
        ctx.closePath();
        ctx.fillStyle = `rgba(${pl.rgb[0]},${pl.rgb[1]},${pl.rgb[2]},${pal.dark ? 0.22 : 0.20})`;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 1.9;
        ctx.stroke();
      }

      // Highlighted hinge line of intersection
      drawLine([0, 0, -L], [0, 0, L], cx, cy, sc, pal.accent, 3.0, false);

      // Perpendicular rays in each plane at z = 0 + angle arc θ
      const rLen = 0.85;
      drawLine([0, 0, 0], [rLen, 0, 0], cx, cy, sc, pal.sage, 2.2, true);
      drawLine([0, 0, 0], [rLen * Math.cos(angle), rLen * Math.sin(angle), 0], cx, cy, sc, pal.accent, 2.2, true);

      const arcR = 0.56;
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const a = (angle * i) / 24;
        const pt = proj([arcR * Math.cos(a), arcR * Math.sin(a), 0], cx, cy, sc);
        i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      const midPt = proj([0.74 * Math.cos(angle / 2), 0.74 * Math.sin(angle / 2), 0], cx, cy, sc);
      drawTag('θ', midPt.x, midPt.y, pal.accent, 16);

      const compact = W < 440;
      drawTag(
        isRevealed ? 'Dihedral Angle (between 2 intersecting planes)' : 'Divergence between 2 Intersecting Planes | θ = ?',
        cx, H - 20, pal.accent, compact ? 10.5 : 12.5
      );
    }

    // ---- #89: Interactive 3D Elliptic Cylinder (Cylindroid) ----
    function renderCylindroid(W, H, pal) {
      const cx = W * 0.50;
      const cy = H * 0.48;
      const sc = Math.min(W, H) * 0.275;
      const sageRGB = pal.dark ? [90, 193, 142] : [43, 122, 87];
      const accRGB = pal.dark ? [232, 116, 82] : [212, 84, 50];
      const rx = 1.24, rz = 0.66, yBot = -0.92, yTop = 0.92;
      const N = 64;

      const ringPts = (y) => {
        const pts = [];
        for (let i = 0; i < N; i++) {
          const t = (i / N) * Math.PI * 2;
          const p3 = [rx * Math.cos(t), y, rz * Math.sin(t)];
          pts.push({ p3, p2: proj(p3, cx, cy, sc), t });
        }
        return pts;
      };

      const bot = ringPts(yBot);
      const top = ringPts(yTop);

      // Find left/right projected silhouette indices for clean cylinder wall shading
      let minIdx = 0, maxIdx = 0;
      for (let i = 1; i < N; i++) {
        if (bot[i].p2.x < bot[minIdx].p2.x) minIdx = i;
        if (bot[i].p2.x > bot[maxIdx].p2.x) maxIdx = i;
      }

      // Soft translucent body silhouette
      ctx.beginPath();
      ctx.moveTo(bot[minIdx].p2.x, bot[minIdx].p2.y);
      ctx.lineTo(top[minIdx].p2.x, top[minIdx].p2.y);
      ctx.lineTo(top[maxIdx].p2.x, top[maxIdx].p2.y);
      ctx.lineTo(bot[maxIdx].p2.x, bot[maxIdx].p2.y);
      ctx.closePath();
      ctx.fillStyle = `rgba(${sageRGB[0]},${sageRGB[1]},${sageRGB[2]},${pal.dark ? 0.13 : 0.12})`;
      ctx.fill();

      // Bottom elliptic face fill + depth-split front/back rim
      ctx.beginPath();
      bot.forEach((b, i) => i === 0 ? ctx.moveTo(b.p2.x, b.p2.y) : ctx.lineTo(b.p2.x, b.p2.y));
      ctx.closePath();
      ctx.fillStyle = `rgba(${sageRGB[0]},${sageRGB[1]},${sageRGB[2]},${pal.dark ? 0.14 : 0.14})`;
      ctx.fill();

      for (let i = 0; i < N; i++) {
        const a = bot[i], b = bot[(i + 1) % N];
        const isFront = (a.p2.z + b.p2.z) * 0.5 >= 0;
        ctx.save();
        ctx.beginPath();
        if (!isFront) ctx.setLineDash([5, 5]);
        ctx.moveTo(a.p2.x, a.p2.y);
        ctx.lineTo(b.p2.x, b.p2.y);
        ctx.strokeStyle = isFront ? pal.stroke : pal.hidden;
        ctx.lineWidth = isFront ? 2.0 : 1.35;
        ctx.stroke();
        ctx.restore();
      }

      // Vertical silhouette edges + subtle vertical generator ribs
      for (const ribIdx of [0, 16, 32, 48]) {
        const isFront = bot[ribIdx].p2.z >= 0;
        drawLine(bot[ribIdx].p3, top[ribIdx].p3, cx, cy, sc, isFront ? pal.hidden : pal.hidden, 1.1, true);
      }
      ctx.beginPath();
      ctx.moveTo(bot[minIdx].p2.x, bot[minIdx].p2.y); ctx.lineTo(top[minIdx].p2.x, top[minIdx].p2.y);
      ctx.moveTo(bot[maxIdx].p2.x, bot[maxIdx].p2.y); ctx.lineTo(top[maxIdx].p2.x, top[maxIdx].p2.y);
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 2.1;
      ctx.stroke();

      // Top elliptic cross-section highlighted (a ≠ b)
      ctx.beginPath();
      top.forEach((t, i) => i === 0 ? ctx.moveTo(t.p2.x, t.p2.y) : ctx.lineTo(t.p2.x, t.p2.y));
      ctx.closePath();
      ctx.fillStyle = `rgba(${accRGB[0]},${accRGB[1]},${accRGB[2]},${pal.dark ? 0.22 : 0.18})`;
      ctx.fill();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.3;
      ctx.stroke();

      // Semi-major (a) & semi-minor (b) axes on top face
      drawLine([0, yTop, 0], [rx, yTop, 0], cx, cy, sc, pal.accent, 2.4, false);
      drawLine([0, yTop, 0], [0, yTop, rz], cx, cy, sc, pal.sage, 2.4, false);
      const pa = proj([rx * 0.56, yTop, 0], cx, cy, sc);
      const pb = proj([0, yTop, rz * 0.62], cx, cy, sc);
      drawTag('a', pa.x, pa.y - 12, pal.accent, 14);
      drawTag('b', pb.x + 12, pb.y, pal.sage, 14);

      const compact = W < 440;
      drawTag(
        isRevealed ? 'Cylindroid (Elliptic Cylinder | a ≠ b)' : 'Elliptic Cross-Section (a ≠ b) | Solid = ?',
        cx, H - 20, pal.accent, compact ? 10.5 : 12.5
      );
    }

    function renderFrame() {
      if (!currentId || !canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const W = rect.width || canvas.clientWidth || 460;
      const H = rect.height || canvas.clientHeight || 340;
      if (W === 0 || H === 0) return;
      const dpr = window.devicePixelRatio || 1;
      const tW = Math.round(W * dpr), tH = Math.round(H * dpr);
      if (canvas.width !== tW || canvas.height !== tH) {
        canvas.width = tW;
        canvas.height = tH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const pal = getPal();
      if (currentId === 'rs1-028') renderWedgeToBar(W, H, pal);
      else if (currentId === 'rs1-041') renderCubeMarbles(W, H, pal);
      else if (currentId === 'rs1-079') renderDihedral(W, H, pal);
      else if (currentId === 'rs1-089') renderCylindroid(W, H, pal);
    }

    function loop(now) {
      rafId = null;
      if (!currentId) { lastTime = 0; return; }
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
      lastTime = now;
      if (autoRotate && !isDragging) {
        yaw += ROT_SPEED * dt;
        dirty = true;
      }
      if (dirty) {
        renderFrame();
        dirty = false;
      }
      if (autoRotate || isDragging) {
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

    function bindCanvas(el) {
      if (!el || bound.has(el)) return;
      bound.add(el);
      let lastTap = 0;
      el.addEventListener('pointerdown', (e) => {
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
        wake();
      });
      el.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        yaw -= dx * 0.01;
        pitch = Math.max(-1.15, Math.min(1.15, pitch + dy * 0.01));
        lastX = e.clientX;
        lastY = e.clientY;
        wake();
      });
      el.addEventListener('dblclick', () => { yaw = -0.62; pitch = 0.34; wake(); });
      el.addEventListener('pointerup', (e) => {
        isDragging = false;
        if (e.pointerType === 'touch') {
          const now = Date.now();
          if (now - lastTap < 280) { yaw = -0.62; pitch = 0.34; wake(); lastTap = 0; }
          else lastTap = now;
        }
      });
      el.addEventListener('pointercancel', () => { isDragging = false; });
      if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(() => { if (currentId && canvas === el) wake(); }).observe(el);
      }
    }

    return {
      start(id, targetCanvas, revealed = false) {
        if (!targetCanvas) return null;
        bindCanvas(targetCanvas);
        canvas = targetCanvas;
        ctx = targetCanvas.getContext('2d');
        const changed = currentId !== id;
        currentId = id;
        isRevealed = !!revealed;
        if (changed) {
          const cam = defaultCam(id);
          yaw = cam.yaw;
          pitch = cam.pitch;
        }
        renderFrame();
        wake();
        const pal = getPal();
        if (id === 'rs1-028') return { label: '3D Volume Conservation', color: pal.ochre };
        if (id === 'rs1-041') return { label: '3D Sphere Packing', color: pal.sage };
        if (id === 'rs1-079') return { label: isRevealed ? '3D Dihedral Angle' : '3D Intersecting Planes', color: pal.accent };
        return { label: isRevealed ? '3D Cylindroid' : '3D Elliptic Cylinder', color: pal.sage };
      },
      stop() {
        currentId = null;
        lastTime = 0;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      },
      isActive() {
        return !!currentId;
      },
      toggleAutoRotate() {
        autoRotate = !autoRotate;
        wake();
        return autoRotate;
      },
      reset() {
        const cam = defaultCam(currentId);
        yaw = cam.yaw;
        pitch = cam.pitch;
        wake();
      }
    };
  })();

  // ==================== SVG HELPERS (GENEROUS MARGINS & SAFE TOP CLEARANCE) ====================
  function makeHelpers(id, p) {
    const hid = `pHatch-${id}`;
    const wrap = (inner, vb = '0 0 600 420') => `
      <svg viewBox="${vb}" class="w-full h-full max-w-full max-h-full" role="img" aria-label="${id} diagram">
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

    const txt = (x, y, text, color = p.stroke, size = 15, anchor = 'middle', weight = 700) =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="Space Grotesk, sans-serif">${text}</text>`;

    const mono = (x, y, text, color = p.muted, size = 12.5, anchor = 'middle', weight = 700) => {
      const parts = String(text ?? '').split(/\s+\|\s+/);
      if (parts.length <= 1) {
        return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace">${text}</text>`;
      }
      const lh = Math.round(size * 1.32);
      const totalH = (parts.length - 1) * lh;
      let startY = y - totalH / 2;
      if (startY + totalH > 406) startY = 406 - totalH;
      const body = parts.map((part, idx) => `<tspan x="${x}" dy="${idx === 0 ? 0 : lh}">${part}</tspan>`).join('');
      return `<text x="${x}" y="${startY.toFixed(1)}" data-lines="${parts.length}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace">${body}</text>`;
    };

    const math = (x, y, text, color = p.stroke, size = 21, anchor = 'middle') =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" class="svg-label">${text}</text>`;

    // Shape with guaranteed inner margins (>= 18px horizontal, >= 14px vertical)
    const box = (x, y, w, h, label, opts = {}) => {
      const sz = opts.size || 14;
      const minW = Math.max(w, Math.ceil(String(label).length * sz * 0.62) + 32, opts.sub ? Math.ceil(String(opts.sub).length * 11 * 0.65) + 28 : 0);
      const minH = Math.max(h, opts.sub ? 62 : 46);
      const dx = (minW - w) / 2;
      const dy = (minH - h) / 2;
      const rx = x - dx, ry = y - dy;
      const fill = opts.fill || p.well;
      const border = opts.border || p.stroke;
      const tc = opts.color || p.stroke;
      const cx = rx + minW / 2;
      const ty = opts.sub ? ry + minH / 2 - 4 : ry + minH / 2 + 5;
      const sub = opts.sub ? mono(cx, ry + minH / 2 + 16, opts.sub, p.muted, 11) : '';
      return `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${minW.toFixed(1)}" height="${minH.toFixed(1)}" rx="9" fill="${fill}" stroke="${border}" stroke-width="1.8"/>`
        + txt(cx, ty, label, tc, sz) + sub;
    };

    const pill = (cx, cy, text, opts = {}) => {
      const sz = opts.size || 12.5;
      const parts = String(text ?? '').split(/\s+\|\s+/);
      const maxLen = Math.max(...parts.map(s => s.length));
      const lh = Math.round(sz * 1.32);
      const w = Math.max(opts.minW || 0, Math.ceil(maxLen * sz * 0.64) + 28);
      const h = Math.max(opts.h || 32, parts.length > 1 ? parts.length * lh + 14 : 32);
      const safeCy = (cy + h / 2 > 414) ? (414 - h / 2) : cy;
      const fill = opts.fill || p.well;
      const border = opts.border || p.grid;
      const col = opts.color || p.stroke;
      return `<rect x="${(cx - w / 2).toFixed(1)}" y="${(safeCy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${border}" stroke-width="1.5"/>`
        + mono(cx, safeCy + 4.5, text, col, sz);
    };

    const arrow = (x1, y1, x2, y2, kind = 'k', width = 2.2, dashed = false, anim = '') =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${kind === 'a' ? p.accent : kind === 's' ? p.sage : p.stroke}" stroke-width="${width}" ${dashed ? 'stroke-dasharray="6 5"' : ''} ${anim ? `class="${anim}"` : ''} marker-end="url(#arr-${id}-${kind})"/>`;

    const axes = (ox, oy, x1, x2, y1, y2, lx = 'x', ly = 'y') =>
      `<line x1="${x1}" y1="${oy}" x2="${x2}" y2="${oy}" stroke="${p.muted}" stroke-width="1.6"/>
       <line x1="${ox}" y1="${y1}" x2="${ox}" y2="${y2}" stroke="${p.muted}" stroke-width="1.6"/>`
      + math(x2 - 6, oy - 10, lx, p.muted, 15, 'end')
      + math(ox + 12, y1 + 14, ly, p.muted, 15, 'start');

    const curve = (fn, t0, t1, steps, sx, sy, strokeCol = p.stroke, width = 2.4, dashed = false, cls = '') => {
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const t = t0 + (t1 - t0) * (i / steps);
        const [x, y] = fn(t);
        d += (i === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(y).toFixed(1) + ' ';
      }
      return `<path d="${d}" fill="none" stroke="${strokeCol}" stroke-width="${width}" ${dashed ? 'stroke-dasharray="6 5"' : ''} ${cls ? `class="${cls}"` : ''}/>`;
    };

    // Standardized Engineering Economy Cash Flow Diagram Builder (Zero Overlaps)
    const cashFlow = (cfg) => {
      const y0 = 212, xL = 78, xR = 522;
      let inner = `<line x1="${xL}" y1="${y0}" x2="${xR}" y2="${y0}" stroke="${p.stroke}" stroke-width="2.4"/>`;

      // Optional top curved compounding / discounting transfer arcs
      (cfg.arcs || []).forEach(({ from, to, side = 'top', label, color = 'a' }) => {
        const xa = xL + from * (xR - xL);
        const xb = xL + to * (xR - xL);
        const xm = (xa + xb) / 2;
        const yc = side === 'top' ? y0 - 118 : y0 + 118;
        const ys = side === 'top' ? y0 - 12 : y0 + 12;
        const col = color === 's' ? p.sage : p.accent;
        inner += `<path d="M ${xa.toFixed(1)},${ys} Q ${xm.toFixed(1)},${yc} ${xb.toFixed(1)},${ys}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="6 5" class="prob-anim-flow" marker-end="url(#arr-${id}-${color})"/>`;
        if (label) {
          inner += pill(xm, side === 'top' ? yc + 24 : yc - 24, label, { fill: p.surface, border: col, color: col, size: 11.5, h: 26 });
        }
      });

      // Timeline ticks (placed safely away from arrows)
      (cfg.ticks || []).forEach(([frac, lbl, pos = 'below', ox = 0]) => {
        const x = xL + frac * (xR - xL);
        inner += `<line x1="${x.toFixed(1)}" y1="${y0 - 5}" x2="${x.toFixed(1)}" y2="${y0 + 5}" stroke="${p.stroke}" stroke-width="1.6"/>`;
        if (lbl) {
          const ly = pos === 'above' ? y0 - 14 : y0 + 21;
          inner += mono(x + ox, ly, lbl, p.muted, 11.5);
        }
      });

      // Cash-flow arrows
      (cfg.arrows || []).forEach(({ frac, dir, len, label, color = 'k', sub, dashed = false, anchor = 'middle', ox = 0 }) => {
        const x = xL + frac * (xR - xL);
        const y2 = dir === 'up' ? y0 - len : y0 + len;
        const k = color === 's' ? 's' : color === 'a' ? 'a' : 'k';
        const col = k === 'a' ? p.accent : k === 's' ? p.sage : p.stroke;
        inner += arrow(x, y0, x, y2, k, 2.6, dashed);
        const lx = x + ox;
        if (label) inner += txt(lx, dir === 'up' ? y2 - 14 : y2 + 20, label, col, 13.5, anchor);
        if (sub) inner += mono(lx, dir === 'up' ? y2 - 31 : y2 + 37, sub, p.muted, 11, anchor);
      });

      if (cfg.note) {
        inner += pill(300, 380, cfg.note, { fill: p.well, border: p.grid, color: p.stroke, size: 12, h: 30 });
      }
      return wrap(inner);
    };

    return { hid, wrap, txt, mono, math, box, pill, arrow, axes, curve, cashFlow };
  }

  // ==================== REWORKED COMPUTATIONAL DIAGRAMS (#1–#45, SPOILER-FREE) ====================
  function buildComputational(id, p, revealed) {
    const h = makeHelpers(id, p);
    const { hid, wrap, txt, mono, math, box, pill, arrow, axes, curve, cashFlow } = h;

    switch (id) {
      case 'rs1-001': {
        const vals = [9, 11, 23, 35];
        const yBase = 326, sc = 5.4;
        let inner = `<line x1="78" y1="${yBase}" x2="522" y2="${yBase}" stroke="${p.stroke}" stroke-width="2.2"/>`;
        vals.forEach((v, i) => {
          const x = 114 + i * 102, bh = v * sc, y = yBase - bh;
          inner += `<rect x="${x}" y="${y}" width="64" height="${bh}" rx="7" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>`;
          inner += mono(x + 32, y - 12, String(v), p.stroke, 14);
          inner += mono(x + 32, yBase + 22, `x${i + 1}`, p.muted, 12);
        });
        const yRms = yBase - 22.11 * sc;
        inner += `<line x1="78" y1="${yRms.toFixed(1)}" x2="522" y2="${yRms.toFixed(1)}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="7 5" class="prob-anim-pulse"/>`;
        inner += pill(452, yRms - 22, revealed ? 'RMS = 22.11' : 'RMS = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 });
        inner += pill(300, 382, 'n = 4 values | Square → Mean → Root', { size: 11.5, h: 28 });
        return { label: 'Statistics | RMS', color: p.accent, svg: wrap(inner) };
      }

      case 'rs1-002': {
        const sx = x => 225 + x * 105;
        const sy = y => 286 - y * 4.1;
        const f = x => x ** 3 + x ** 5 + Math.sin(x);
        let areaD = `M ${sx(-1)},286 `;
        for (let i = 0; i <= 50; i++) {
          const x = -1 + 3 * (i / 50);
          areaD += `L ${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)} `;
        }
        areaD += `L ${sx(2)},286 Z`;
        return {
          label: 'Definite Integral', color: p.accent,
          svg: wrap(
            `<path d="${areaD}" fill="url(#${hid})" stroke="none"/>` +
            axes(225, 286, 70, 525, 68, 342) +
            curve(x => [x, f(x)], -1.12, 2.04, 60, sx, sy, p.accent, 2.7) +
            `<line x1="${sx(-1)}" y1="280" x2="${sx(-1)}" y2="292" stroke="${p.stroke}" stroke-width="2.2"/>
             <line x1="${sx(2)}" y1="280" x2="${sx(2)}" y2="292" stroke="${p.stroke}" stroke-width="2.2"/>` +
            mono(sx(-1), 312, 'a = -1', p.stroke, 12.5) +
            mono(sx(2), 312, 'b = 2', p.stroke, 12.5) +
            pill(372, 82, 'f(x) = x³ + x⁵ + sin x', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 }) +
            pill(300, 380, revealed ? 'Signed Area = 15.21 (rad)' : 'Signed Area = ? (use radians)', { size: 12, h: 28 })
          )
        };
      }

      case 'rs1-003':
        return {
          label: 'Algebra Flow', color: p.accent,
          svg: wrap(
            box(34, 174, 86, 62, revealed ? 'x = 23' : 'x = ?', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 15 }) +
            arrow(124, 205, 158, 205, 'k', 2.2) +
            box(164, 174, 86, 62, '× 2', { sub: 'double' }) +
            arrow(254, 205, 288, 205, 'k', 2.2) +
            box(294, 174, 86, 62, '− 6', { sub: 'subtract' }) +
            arrow(384, 205, 418, 205, 'k', 2.2) +
            box(424, 174, 134, 62, '÷ 2  →  20', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'quotient' }) +
            pill(300, 315, 'Set up (2x − 6) / 2 = 20 and isolate x', { size: 12, h: 30 })
          )
        };

      case 'rs1-004':
        return {
          label: 'Cash Flow | Amortization', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below'], [0.16, '1', 'above'], [0.32, '2', 'above'], [0.55, '...', 'above'], [0.84, '119', 'above'], [1, '120 mo', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 102, label: 'P = P50,000', color: 's', anchor: 'start', ox: -14 },
              { frac: 0.16, dir: 'down', len: 62, color: 'a' },
              { frac: 0.32, dir: 'down', len: 62, color: 'a' },
              { frac: 0.84, dir: 'down', len: 62, color: 'a' },
              { frac: 1, dir: 'down', len: 62, label: revealed ? 'A = P551.10/mo' : 'A = ? / mo', color: 'a', anchor: 'end', ox: 14 }
            ],
            note: '6% compounded annually | 10 years (120 monthly payments)'
          })
        };

      case 'rs1-005': {
        const sx = x => 72 + x * 456, sy = y => 206 - y * 19;
        return {
          label: 'Sine Wave', color: p.accent,
          svg: wrap(
            axes(72, 206, 56, 540, 74, 342, 'x', 'y') +
            `<line x1="72" y1="${sy(5)}" x2="528" y2="${sy(5)}" stroke="${p.grid}" stroke-dasharray="5 5"/>
             <line x1="72" y1="${sy(-5)}" x2="528" y2="${sy(-5)}" stroke="${p.grid}" stroke-dasharray="5 5"/>` +
            curve(t => [t, 5 * Math.sin(4 * Math.PI * t)], 0, 1, 140, sx, sy, p.accent, 2.7) +
            arrow(sx(0.125), 206, sx(0.125), sy(5) + 4, 's', 2.4) +
            pill(sx(0.125) + 52, 152, 'A = 5', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 26 }) +
            pill(410, 86, 'y = 5 sin(4x) | B = 4', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 }) +
            pill(300, 382, revealed ? 'Amplitude + Frequency = 5 + 4 = 9' : 'Amplitude + Frequency = ?', { size: 12, h: 28 })
          )
        };
      }

      case 'rs1-006': {
        const cx = 315, cy = 224, r = 104;
        return {
          label: 'Analytic Circle', color: p.accent,
          svg: wrap(
            axes(240, 185, 72, 525, 68, 355) +
            `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.3"/>
             <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${p.accent}" stroke-width="3" class="prob-anim-pulse"/>
             <circle cx="${cx}" cy="${cy}" r="4.5" fill="${p.accent}"/>` +
            pill(395, 86, 'x² + y² − 6x + 4y − 23 = 0', { fill: p.surface, border: p.grid, color: p.stroke, size: 11.5, h: 28 }) +
            mono(cx + 12, cy - 14, revealed ? 'C(3, -2)' : 'C(h, k)', p.stroke, 12.5, 'start') +
            pill(cx, cy + 28, revealed ? 'd = 2r = 12 units' : 'd = 2r = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 26 })
          )
        };
      }

      case 'rs1-007':
        return {
          label: 'Cash Flow | Present Worth', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'above'], [0.5, '4 yr (8)', 'below'], [1, '8 yr (n = 16)', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 88, label: revealed ? 'P = P2,361.88' : 'P = ?', color: 'a', anchor: 'start', ox: -10 },
              { frac: 1, dir: 'up', len: 102, label: 'F = P6,000', color: 's', anchor: 'end', ox: 10 }
            ],
            arcs: [{ from: 0.96, to: 0.04, side: 'top', label: 'Discount 16 periods @ 6%', color: 'a' }],
            note: '12% compounded semi-annually → i = 6%, n = 16'
          })
        };

      case 'rs1-008': {
        const letters = 'ENGINEERING'.split('');
        let inner = '';
        letters.forEach((ch, i) => {
          const x = 44 + i * 47;
          const col = ch === 'E' ? p.accent : ch === 'N' ? p.sage : (ch === 'G' || ch === 'I') ? p.ochre : p.stroke;
          inner += `<rect x="${x}" y="106" width="40" height="48" rx="7" fill="${p.well}" stroke="${col}" stroke-width="1.8"/>`;
          inner += mono(x + 20, 136, ch, col, 17);
        });
        inner += pill(108, 218, 'E × 3', { border: p.accent, color: p.accent, size: 12.5, h: 32, minW: 86 })
          + pill(204, 218, 'N × 3', { border: p.sage, color: p.sage, size: 12.5, h: 32, minW: 86 })
          + pill(300, 218, 'G × 2', { border: p.ochre, color: p.ochre, size: 12.5, h: 32, minW: 86 })
          + pill(396, 218, 'I × 2', { border: p.ochre, color: p.ochre, size: 12.5, h: 32, minW: 86 })
          + pill(492, 218, 'R × 1', { border: p.grid, color: p.muted, size: 12.5, h: 32, minW: 86 })
          + pill(300, 326, revealed ? 'n = 11 → 277,200 permutations' : 'n = 11 letters | Distinct Permutations = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 32 });
        return { label: 'Permutations', color: p.accent, svg: wrap(inner) };
      }

      case 'rs1-009': {
        const ox = 285, oy = 216;
        return {
          label: 'Implicit Differentiation', color: p.accent,
          svg: wrap(
            axes(ox, oy, 74, 525, 70, 348) +
            `<line x1="105" y1="276" x2="465" y2="156" stroke="${p.accent}" stroke-width="2.8"/>
             <polyline points="315,206 405,206 405,176" fill="none" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
            mono(360, 224, 'dx', p.sage, 13) +
            mono(418, 194, 'dy', p.sage, 13, 'start') +
            pill(438, 88, '9x² + 18xy + 9y² − 16x² = 0', { fill: p.surface, border: p.grid, color: p.stroke, size: 11.5, h: 28 }) +
            pill(300, 382, revealed ? 'First Derivative dy/dx = 1/3' : 'Find First Derivative dy/dx = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 })
          )
        };
      }

      case 'rs1-010':
        return {
          label: 'Cash Flow | Simple Interest', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'above'], [1, '7 mos (t = 7/12 yr)', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 88, label: revealed ? 'P = P65,420.56' : 'P = ?', color: 'a', anchor: 'start', ox: -10 },
              { frac: 1, dir: 'up', len: 102, label: 'F = P70,000', color: 's', anchor: 'end', ox: 10 }
            ],
            arcs: [{ from: 0.96, to: 0.04, side: 'top', label: 'Simple interest r = 12%/yr', color: 'a' }],
            note: 'Present Worth P = F / (1 + rt)'
          })
        };

      case 'rs1-011':
        return {
          label: 'Least Common Denominator', color: p.accent,
          svg: wrap(
            box(76, 108, 150, 74, '1 / 12', { sub: '12 = 2² × 3', size: 18 }) +
            box(374, 108, 150, 74, '1 / 16', { sub: '16 = 2⁴', size: 18 }) +
            arrow(151, 188, 255, 258, 'k', 2.2) +
            arrow(449, 188, 345, 258, 'k', 2.2) +
            box(210, 264, 180, 70, revealed ? 'LCD = 48' : 'LCD = ?', { fill: p.accentSoft, border: p.accent, color: p.accent, size: 17, sub: 'LCM(12, 16)' })
          )
        };

      case 'rs1-012': {
        let balls = '';
        for (let i = 0; i < 4; i++) balls += `<circle cx="${104 + i * 34}" cy="176" r="12" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2"/>`;
        for (let i = 0; i < 5; i++) balls += `<circle cx="${88 + i * 34}" cy="222" r="12" fill="${p.accent}" stroke="${p.stroke}" stroke-width="1.6"/>`;
        return {
          label: 'Probability | Without Replacement', color: p.accent,
          svg: wrap(
            `<rect x="54" y="132" width="204" height="128" rx="14" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            balls +
            mono(156, 284, '4 White | 5 Red (9 total)', p.muted, 12) +
            arrow(264, 196, 310, 196, 'k', 2.2) +
            box(316, 162, 108, 68, '1st → W', { sub: revealed ? '4 / 9' : 'pick 1' }) +
            arrow(428, 196, 456, 196, 'a', 2.2) +
            box(462, 162, 108, 68, '2nd → W', { border: p.accent, fill: p.accentSoft, color: p.accent, sub: revealed ? '3 / 8' : 'pick 2' }) +
            pill(300, 355, revealed ? 'P(Both White) = 1/6 ≈ 0.16667' : 'Drawn without replacement | P(W, W) = ?', { size: 12, h: 30 })
          )
        };
      }

      case 'rs1-013': {
        const cx = 300, cy = 204, R = 128;
        let ticks = '';
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6 - Math.PI / 2;
          ticks += `<line x1="${(cx + (R - 14) * Math.cos(a)).toFixed(1)}" y1="${(cy + (R - 14) * Math.sin(a)).toFixed(1)}" x2="${(cx + (R - 4) * Math.cos(a)).toFixed(1)}" y2="${(cy + (R - 4) * Math.sin(a)).toFixed(1)}" stroke="${p.stroke}" stroke-width="${i % 3 === 0 ? 2.6 : 1.4}"/>`;
        }
        const ah = (114.545 - 90) * Math.PI / 180;
        const am = (294.545 - 90) * Math.PI / 180;
        return {
          label: 'Clock Problem', color: p.accent,
          svg: wrap(
            `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.surface}" stroke="${p.stroke}" stroke-width="2.4"/>` +
            ticks +
            mono(cx, cy - R + 28, '12', p.muted, 13) + mono(cx + R - 24, cy + 5, '3', p.muted, 13) +
            mono(cx, cy + R - 20, '6', p.muted, 13) + mono(cx - R + 24, cy + 5, '9', p.muted, 13) +
            `<path d="M ${(cx + 36 * Math.cos(ah)).toFixed(1)},${(cy + 36 * Math.sin(ah)).toFixed(1)} A 36,36 0 0 1 ${(cx + 36 * Math.cos(am)).toFixed(1)},${(cy + 36 * Math.sin(am)).toFixed(1)}" fill="none" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="4 3"/>
             <line x1="${cx}" y1="${cy}" x2="${(cx + 68 * Math.cos(ah)).toFixed(1)}" y2="${(cy + 68 * Math.sin(ah)).toFixed(1)}" stroke="${p.stroke}" stroke-width="4.4" stroke-linecap="round"/>
             <line x1="${cx}" y1="${cy}" x2="${(cx + 102 * Math.cos(am)).toFixed(1)}" y2="${(cy + 102 * Math.sin(am)).toFixed(1)}" stroke="${p.accent}" stroke-width="3" stroke-linecap="round"/>
             <circle cx="${cx}" cy="${cy}" r="5" fill="${p.accent}"/>` +
            mono(cx - 46, cy + 28, '180°', p.sage, 12.5) +
            pill(300, 378, revealed ? 'Opposite at 3:49.09' : 'Between 3:00 & 4:00 | Opposite (180°) | Time = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-014':
        return {
          label: '2D Geometry | Grazing Area', color: p.accent,
          svg: wrap(
            `<polygon points="135,332 465,332 300,66" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <path d="M 465,332 A 330,330 0 0 0 300,66" fill="none" stroke="${p.accent}" stroke-width="2.6" stroke-dasharray="8 6" class="prob-anim-flow"/>
             <line x1="135" y1="332" x2="380" y2="196" stroke="${p.sage}" stroke-width="2.4" stroke-dasharray="6 5"/>
             <circle cx="135" cy="332" r="7" fill="${p.accent}" class="prob-anim-pulse"/>` +
            mono(135, 360, 'Tie Post', p.accent, 12) +
            mono(300, 360, 'side a = 15 m', p.stroke, 13.5) +
            pill(296, 232, 'rope = 15 m', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 26 }) +
            pill(455, 118, revealed ? 'Area = 97.43 m²' : 'Grass Area = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };

      case 'rs1-015':
        return {
          label: 'Pipe Fluid Flow', color: p.sage,
          svg: wrap(
            `<rect x="92" y="130" width="416" height="136" fill="${p.sageSoft}" stroke="none"/>
             <line x1="92" y1="130" x2="508" y2="130" stroke="${p.stroke}" stroke-width="3.2"/>
             <line x1="92" y1="266" x2="508" y2="266" stroke="${p.stroke}" stroke-width="3.2"/>
             <line x1="115" y1="164" x2="480" y2="164" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="14 10" class="prob-anim-flow"/>
             <line x1="115" y1="198" x2="480" y2="198" stroke="${p.accent}" stroke-width="2.6" stroke-dasharray="14 10" class="prob-anim-flow"/>
             <line x1="115" y1="232" x2="480" y2="232" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="14 10" class="prob-anim-flow"/>` +
            arrow(66, 134, 66, 262, 'k', 2) +
            mono(56, 202, 'D', p.stroke, 15, 'end') +
            pill(300, 92, 'r = 25.4 cm | v = 10 m/s | μ = 1.131×10⁻² Pa·s', { size: 11.5, h: 28 }) +
            pill(300, 344, revealed ? 'Re ≈ 449,160 > 4,000 → Turbulent' : 'Compute Re = ρvD / μ  →  Flow Regime = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 30 })
          )
        };

      case 'rs1-016':
        return {
          label: 'Trig Identities', color: p.accent,
          svg: wrap(
            pill(300, 88, 'Test each expression against cos(2x)', { fill: p.surface, border: p.grid, color: p.stroke, size: 12.5, h: 30 }) +
            box(64, 136, 210, 62, 'A.  2cos²x − 1', revealed ? { border: p.sage, fill: p.sageSoft, color: p.sage, sub: '= cos 2x' } : {}) +
            box(326, 136, 210, 62, 'B.  cos⁴x − sin⁴x', revealed ? { border: p.sage, fill: p.sageSoft, color: p.sage, sub: '= cos 2x' } : {}) +
            box(64, 232, 210, 62, 'C.  cos³x − sin³x', revealed ? { border: p.accent, fill: p.accentSoft, color: p.accent, sub: '≠ cos 2x (Different)' } : {}) +
            box(326, 232, 210, 62, 'D.  1 − 2sin²x', revealed ? { border: p.sage, fill: p.sageSoft, color: p.sage, sub: '= cos 2x' } : {}) +
            pill(300, 358, revealed ? 'Odd one out → C (cos³x − sin³x)' : 'Which identity does NOT match the other three?', { size: 12, h: 28 })
          )
        };

      case 'rs1-017': {
        const nums = [18, 24, 27, 30, 36, 42, 50, 60];
        let inner = pill(300, 96, 'Sorted Dataset (n = 8, even)', { size: 12, h: 28 });
        nums.forEach((n, i) => {
          const x = 44 + i * 65;
          const mid = i === 3 || i === 4;
          inner += `<rect x="${x}" y="156" width="56" height="58" rx="8" fill="${mid ? p.accentSoft : p.well}" stroke="${mid ? p.accent : p.stroke}" stroke-width="${mid ? 2.2 : 1.6}"/>`;
          inner += mono(x + 28, 190, String(n), mid ? p.accent : p.stroke, 15.5);
          inner += mono(x + 28, 146, `#${i + 1}`, p.muted, 10.5);
        });
        inner += `<path d="M 267,222 L 267,252 L 332,252 L 332,222" fill="none" stroke="${p.accent}" stroke-width="2.2"/>`
          + pill(300, 304, revealed ? 'Median = (30 + 36) / 2 = 33' : 'Middle pair (#4 & #5) → Median = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 30 });
        return { label: 'Statistics | Median', color: p.accent, svg: wrap(inner) };
      }

      case 'rs1-018':
        return {
          label: 'Permutations', color: p.accent,
          svg: wrap(
            pill(300, 92, 'Available Letters → { x, y, z } | Pick 2 (Order Matters)', { size: 12, h: 28 }) +
            box(76, 166, 134, 76, 'Slot 1', { sub: '3 choices', border: p.accent, fill: p.accentSoft, color: p.accent }) +
            txt(245, 210, '×', p.stroke, 26) +
            box(280, 166, 134, 76, 'Slot 2', { sub: '2 remaining', border: p.sage, fill: p.sageSoft, color: p.sage }) +
            txt(448, 210, '=', p.stroke, 26) +
            box(476, 166, 84, 76, revealed ? '6' : '?', { fill: p.well, size: 22 }) +
            pill(300, 326, 'Ordered pairs → xy ≠ yx  |  ₃P₂', { size: 12, h: 28 })
          )
        };

      case 'rs1-019':
        return {
          label: 'Right Triangle', color: p.accent,
          svg: wrap(
            `<polygon points="126,336 474,336 126,108" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <polyline points="126,312 150,312 150,336" fill="none" stroke="${p.stroke}" stroke-width="2"/>
             <line x1="126" y1="108" x2="474" y2="336" stroke="${p.accent}" stroke-width="3.4" class="prob-anim-pulse"/>` +
            mono(92, 224, '7 m', p.sage, 15) +
            mono(300, 366, '14 m', p.sage, 15) +
            pill(340, 186, revealed ? 'c = 15.652 m' : 'c = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 13.5, h: 30 })
          )
        };

      case 'rs1-020': {
        const pts = '112,316 112,220 468,112 468,316';
        return {
          label: 'Kinematics | v–t Graph', color: p.accent,
          svg: wrap(
            `<polygon points="${pts}" fill="url(#${hid})" stroke="none"/>` +
            axes(112, 316, 84, 520, 74, 344, 't (s)', 'v') +
            `<line x1="112" y1="220" x2="468" y2="112" stroke="${p.accent}" stroke-width="3"/>
             <line x1="468" y1="112" x2="468" y2="316" stroke="${p.stroke}" stroke-width="1.8" stroke-dasharray="5 5"/>
             <circle cx="112" cy="220" r="5" fill="${p.stroke}"/>
             <circle cx="468" cy="112" r="5" fill="${p.accent}"/>` +
            mono(102, 224, '40 km/h', p.stroke, 11.5, 'end') +
            mono(468, 96, '90 km/h', p.accent, 12.5) +
            mono(468, 340, 't = 8 s', p.stroke, 12.5) +
            pill(296, 250, revealed ? 's = 144.4 m ≈ 474 ft' : 'Trapezoid Area = Distance s = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-021':
        return {
          label: 'Cash Flow | Simple Rate', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'above'], [1, '16 mos (4/3 yr)', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 84, label: 'P = P37,500', color: 'k', anchor: 'start', ox: -10 },
              { frac: 1, dir: 'up', len: 106, label: 'F = P45,937.50', color: 's', anchor: 'end', ox: 10 }
            ],
            arcs: [{ from: 0.04, to: 0.96, side: 'top', label: revealed ? 'Simple rate r = 17%' : 'Simple interest rate r = ?', color: 'a' }],
            note: 'I = F − P = P r t  (t = 16 / 12 yr)'
          })
        };

      case 'rs1-022':
        return {
          label: 'Cash Flow | Continuous', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'above'], [0.5, '2.5 yr', 'below'], [1, '5 yr', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 88, label: revealed ? 'P = P13,406.40' : 'P = ?', color: 'a', anchor: 'start', ox: -10 },
              { frac: 1, dir: 'up', len: 106, label: 'F = P20,000', color: 's', anchor: 'end', ox: 10 }
            ],
            arcs: [{ from: 0.96, to: 0.04, side: 'top', label: '8% compounded continuously (e⁻ʳᵗ)', color: 'a' }],
            note: 'Continuous compounding → P = F · e^(−rt)'
          })
        };

      case 'rs1-023':
        return {
          label: 'Work & Pay Balance', color: p.accent,
          svg: wrap(
            `<rect x="66" y="106" width="382" height="62" rx="9" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2"/>
             <rect x="456" y="106" width="78" height="62" rx="9" fill="${p.well}" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
            txt(257, 142, '17 Working Days (wage w / day)', p.sage, 14) +
            mono(495, 141, '3 idle', p.muted, 11.5) +
            `<rect x="66" y="202" width="468" height="54" rx="9" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="1.8"/>` +
            txt(300, 234, '− 20 Days Food & Lodging (P350 / day)', p.accent, 13.5) +
            pill(300, 326, revealed ? 'Net Pay = P10,000 → w = P1,000/day' : 'Net Pay after 20 days = P10,000 → Daily wage w = ?', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12, h: 32 })
          )
        };

      case 'rs1-024': {
        const sx = t => 104 + t * 62, sy = T => 332 - T * 3.35;
        const Tfn = t => 20 + 50 * Math.pow(0.4, t / 3);
        return {
          label: "Newton's Cooling", color: p.accent,
          svg: wrap(
            axes(104, 332, 74, 526, 70, 355, 't (min)', 'T (°F)') +
            `<line x1="104" y1="${sy(20)}" x2="516" y2="${sy(20)}" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>` +
            mono(512, sy(20) - 10, 'Medium Tₘ = 20°F', p.sage, 12, 'end') +
            curve(t => [t, Tfn(t)], 0, 6.4, 60, sx, sy, p.accent, 2.8) +
            `<circle cx="${sx(0)}" cy="${sy(70)}" r="5" fill="${p.stroke}"/>
             <circle cx="${sx(3)}" cy="${sy(40)}" r="5" fill="${p.stroke}"/>
             <circle cx="${sx(6)}" cy="${sy(28)}" r="7" fill="${p.accent}" class="prob-anim-pulse"/>` +
            mono(sx(0) + 12, sy(70) + 4, '(0, 70°F)', p.stroke, 12, 'start') +
            mono(sx(3) + 12, sy(40) - 10, '(3, 40°F)', p.stroke, 12, 'start') +
            pill(sx(6), sy(28) - 28, revealed ? 'T(6) = 28°F' : 'T(6) = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 26 })
          )
        };
      }

      case 'rs1-025': {
        const sx = x => 148 + x * 155, sy = y => 206 - y * 31;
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
            axes(148, 206, 96, 515, 62, 354) +
            curve(x => [x, 2 * x], 0, 2, 20, sx, sy, p.sage, 2.5) +
            curve(x => [x, x * x], 0, 2, 40, sx, sy, p.accent, 2.5) +
            `<ellipse cx="${sx(1.2)}" cy="206" rx="15" ry="${(2.4 * 31).toFixed(1)}" fill="none" stroke="${p.stroke}" stroke-width="1.6" stroke-dasharray="4 4" class="prob-anim-flow"/>
             <ellipse cx="${sx(1.2)}" cy="206" rx="8" ry="${(1.44 * 31).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="4 4"/>` +
            mono(sx(2) + 12, sy(4) + 4, '(2, 4)', p.stroke, 12.5, 'start') +
            mono(244, 122, 'y = 2x', p.sage, 13) +
            mono(374, 170, 'y = x²', p.accent, 13) +
            pill(300, 388, revealed ? 'Rotate about x-axis | V = 64π / 15' : 'Rotate about x-axis | V = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-026':
        return {
          label: 'Related Rates | Beacon', color: p.accent,
          svg: wrap(
            `<line x1="88" y1="98" x2="512" y2="98" stroke="${p.stroke}" stroke-width="3.4"/>
             <line x1="220" y1="98" x2="220" y2="306" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>
             <g class="prob-anim-beam" style="transform-origin: 220px 306px;">
               <polygon points="220,306 368,98 414,98" fill="${p.accentSoft}" stroke="none"/>
               <line x1="220" y1="306" x2="391" y2="98" stroke="${p.accent}" stroke-width="2.8"/>
             </g>
             <polyline points="220,116 238,116 238,98" fill="none" stroke="${p.muted}" stroke-width="1.8"/>
             <circle cx="220" cy="306" r="10" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
            arrow(230, 76, 355, 76, 'a', 2.2) +
            mono(365, 80, revealed ? 'dx/dt = 40π ft/s' : 'dx/dt = ? (at θ = 0)', p.accent, 12.5, 'start') +
            mono(204, 206, '20 ft', p.stroke, 13.5, 'end') +
            pill(220, 354, 'Beacon | 1 rev/s (2π rad/s)', { size: 12, h: 28 })
          )
        };

      case 'rs1-027': {
        const cx = 300, cy = 204, rx = 182, ry = 122;
        const rw = rx * Math.SQRT2, rh = ry * Math.SQRT2;
        return {
          label: 'Optimization | Ellipse', color: p.accent,
          svg: wrap(
            axes(cx, cy, 66, 534, 62, 352) +
            `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${p.stroke}" stroke-width="2.4"/>
             <rect x="${(cx - rw / 2).toFixed(1)}" y="${(cy - rh / 2).toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.6"/>` +
            pill(450, 82, 'x²/200 + y²/100 = 1', { fill: p.surface, border: p.grid, color: p.stroke, size: 11.5, h: 26 }) +
            pill(cx, cy, revealed ? 'Max Area = 283' : 'Max Inscribed Area = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 30 })
          )
        };
      }

      case 'rs1-029': {
        const s = 182, x0 = 64, y0 = 114, c = 38;
        return {
          label: '3D Optimization | Open Box', color: p.accent,
          svg: wrap(
            `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
             <rect x="${x0}" y="${y0}" width="${c}" height="${c}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.8"/>
             <rect x="${x0 + s - c}" y="${y0}" width="${c}" height="${c}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.8"/>
             <rect x="${x0}" y="${y0 + s - c}" width="${c}" height="${c}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.8"/>
             <rect x="${x0 + s - c}" y="${y0 + s - c}" width="${c}" height="${c}" fill="url(#${hid})" stroke="${p.accent}" stroke-width="1.8"/>
             <rect x="${x0 + c}" y="${y0 + c}" width="${s - 2 * c}" height="${s - 2 * c}" fill="none" stroke="${p.sage}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
            mono(x0 + c / 2, y0 + c / 2 + 4, 'x', p.accent, 13) +
            mono(x0 + s / 2, y0 + s + 24, '12 in × 12 in sheet', p.stroke, 12.5) +
            arrow(264, 205, 316, 205, 'k', 2.2) +
            `<polygon points="342,178 446,146 520,178 416,210" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="1.8"/>
             <polygon points="342,178 416,210 416,256 342,224" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.8"/>
             <polygon points="416,210 520,178 520,224 416,256" fill="${p.surface}" stroke="${p.stroke}" stroke-width="1.8"/>` +
            mono(532, 204, 'x', p.accent, 14, 'start') +
            pill(430, 314, revealed ? 'Max Volume at x = 2 in' : 'Maximize V(x) → cut x = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-030':
        return {
          label: 'Cash Flow | Installment', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below'], [0.18, '1', 'above'], [0.36, '2', 'above'], [0.60, '...', 'above'], [0.82, '9', 'above'], [1, '10', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 100, label: 'Balance P = P7,000', color: 's', sub: '(P9,000 − P2,000 DP)', anchor: 'start', ox: -10 },
              { frac: 0.18, dir: 'down', len: 62, color: 'a' },
              { frac: 0.36, dir: 'down', len: 62, color: 'a' },
              { frac: 0.82, dir: 'down', len: 62, color: 'a' },
              { frac: 1, dir: 'down', len: 62, label: revealed ? 'A = P863' : 'A = ?', color: 'a', anchor: 'end', ox: 10 }
            ],
            note: '8% semi-annual | 5 yrs → i = 4%, n = 10 payments'
          })
        };

      case 'rs1-031':
        return {
          label: 'Cash Flow | Payback', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'above'], [0.22, '1', 'below'], [0.44, '2', 'below'], [0.66, '...', 'below'], [1, revealed ? 'n = 5 yr' : 'n = ?', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 102, label: 'Cost = P2,250,000', color: 'a', anchor: 'start', ox: -10 },
              { frac: 0.22, dir: 'up', len: 66, color: 's' },
              { frac: 0.44, dir: 'up', len: 66, color: 's' },
              { frac: 1, dir: 'up', len: 66, label: '+P450k / yr net', color: 's', sub: '(500k rev − 50k O&M)', anchor: 'end', ox: 10 }
            ],
            note: 'Payback Period = Initial Cost / Net Annual Cash Inflow'
          })
        };

      case 'rs1-032':
        return {
          label: 'Venn Probability', color: p.accent,
          svg: wrap(
            `<circle cx="232" cy="196" r="102" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>
             <circle cx="368" cy="196" r="102" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.2"/>` +
            txt(178, 190, 'Spades', p.accent, 14) + mono(178, 212, '13 total', p.muted, 12) +
            txt(422, 190, 'Face', p.sage, 14) + mono(422, 212, '12 total', p.muted, 12) +
            mono(300, 194, '3', p.stroke, 20) + mono(300, 214, 'overlap', p.muted, 11) +
            pill(300, 358, revealed ? 'P(Spade ∪ Face) = 22/52 = 42.31%' : '52-card deck | P(Spade or Face) = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 30 })
          )
        };

      case 'rs1-033': {
        const sx = v => 104 + (v - 0.04) * 1950, sy = T => 342 - (T - 240) * 1.25;
        return {
          label: 'Polytropic Expansion', color: p.accent,
          svg: wrap(
            axes(104, 336, 74, 526, 68, 358, 'V (m³)', 'T') +
            curve(v => [v, 420 * Math.pow(0.06 / v, 0.285)], 0.06, 0.21, 50, sx, sy, p.accent, 2.8, false, 'prob-anim-pulse') +
            `<circle cx="${sx(0.06).toFixed(1)}" cy="${sy(420).toFixed(1)}" r="5.5" fill="${p.stroke}"/>
             <circle cx="${sx(0.21).toFixed(1)}" cy="${sy(294).toFixed(1)}" r="5.5" fill="${p.accent}"/>` +
            pill(sx(0.06) + 92, sy(420) - 4, '1 → 0.06 m³, 147°C', { fill: p.surface, border: p.grid, color: p.stroke, size: 11.5, h: 26 }) +
            pill(sx(0.21) - 86, sy(294) - 24, '2 → 0.21 m³, 21°C', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5, h: 26 }) +
            pill(300, 386, revealed ? 'Polytropic index n = 1.285' : 'PVⁿ = C | Find index n = ? (convert °C → K)', { size: 11.5, h: 28 })
          )
        };
      }

      case 'rs1-034':
        return {
          label: 'Cash Flow | Equation of Value', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below'], [0.30, 'Yr 3', 'below'], [0.68, '', 'above'], [1, 'Yr 8', 'below']],
            arrows: [
              { frac: 0.30, dir: 'up', len: 76, label: 'P500', color: 'k', anchor: 'end', ox: -6 },
              { frac: 0.68, dir: 'down', len: 88, label: revealed ? 'X = P1,360.68' : 'X = ?', sub: 'Focal Yr 6', color: 'a' },
              { frac: 1, dir: 'up', len: 86, label: 'P800', color: 's', anchor: 'end', ox: 10 }
            ],
            arcs: [
              { from: 0.32, to: 0.66, side: 'top', label: '+6 per.', color: 's' },
              { from: 0.98, to: 0.70, side: 'top', label: '−4 per.', color: 'a' }
            ],
            note: '14% compounded semi-annually (i = 7% / period)'
          })
        };

      case 'rs1-035': {
        if (revealed) {
          const ox = 300, oy = 204, sc = 42;
          return {
            label: 'Conic | Hyperbola', color: p.accent,
            svg: wrap(
              axes(ox, oy, 76, 524, 58, 350) +
              curve(x => [x, 7 / (3 * x)], 0.72, 4.2, 50, x => ox + x * sc, y => oy - y * sc, p.accent, 2.8) +
              curve(x => [x, 7 / (3 * x)], -4.2, -0.72, 50, x => ox + x * sc, y => oy - y * sc, p.accent, 2.8) +
              pill(436, 98, '3xy = 7 (Hyperbola)', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 }) +
              pill(300, 382, 'B² − 4AC = 9 > 0  →  Hyperbola', { size: 12, h: 28 })
            )
          };
        }
        return {
          label: 'Conic Classification', color: p.accent,
          svg: wrap(
            box(58, 126, 210, 88, 'x² + y² − 6x = 0', { sub: 'Given → Circle', border: p.sage, fill: p.sageSoft, color: p.sage }) +
            box(332, 126, 210, 88, '3xy = 7', { sub: 'Classify conic = ?', border: p.accent, fill: p.accentSoft, color: p.accent, size: 17 }) +
            pill(300, 294, 'General form → Ax² + Bxy + Cy² + Dx + Ey + F = 0', { size: 11.5, h: 30 }) +
            pill(300, 344, 'Check discriminant  Δ = B² − 4AC', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 30 })
          )
        };
      }

      case 'rs1-036':
        return {
          label: 'Cash Flow | Bank Discount', color: p.ochre,
          svg: cashFlow({
            ticks: [[0, 't = 0', 'below'], [1, 't = 1 yr', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 88, label: 'Cash P = P1,850', color: 's', anchor: 'start', ox: -10 },
              { frac: 1, dir: 'down', len: 102, label: 'Repay F = P2,000', color: 'a', anchor: 'end', ox: 10 }
            ],
            arcs: [{ from: 0.96, to: 0.04, side: 'top', label: revealed ? 'Discount d = 7.50%' : 'Discount rate d = ?', color: 'a' }],
            note: 'Discount D = F − P deducted upfront | d = D / F'
          })
        };

      case 'rs1-037':
        return {
          label: 'Cash Flow | Cash Price', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below', -18], [0.20, '1', 'above'], [0.40, '2', 'above'], [0.66, '...', 'above'], [1, '60 mo', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 104, label: revealed ? 'CP = P264,775.19' : 'Cash Price = ?', color: 's', dashed: true, anchor: 'start', ox: -10 },
              { frac: 0, dir: 'down', len: 74, label: 'DP = P40,000', color: 'a', anchor: 'start', ox: -10 },
              { frac: 0.20, dir: 'down', len: 52, color: 'k' },
              { frac: 0.40, dir: 'down', len: 52, color: 'k' },
              { frac: 1, dir: 'down', len: 52, label: 'P5,000/mo', color: 'k', anchor: 'end', ox: 10 }
            ],
            note: '12% compounded monthly | 5 yrs → i = 1%, n = 60'
          })
        };

      case 'rs1-038':
        return {
          label: 'Escribed Circle', color: p.accent,
          svg: wrap(
            `<line x1="72" y1="204" x2="508" y2="74" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
             <line x1="72" y1="204" x2="508" y2="334" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
             <polygon points="72,204 240,154 252,258" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <circle cx="340" cy="204" r="94" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.8" class="prob-anim-pulse"/>
             <line x1="340" y1="204" x2="246" y2="204" stroke="${p.accent}" stroke-width="2.6"/>
             <circle cx="340" cy="204" r="4.5" fill="${p.accent}"/>` +
            mono(146, 162, 'a = 30', p.stroke, 12.5) +
            mono(148, 254, 'c = 40', p.stroke, 12.5) +
            mono(222, 214, 'b=35', p.accent, 12, 'end') +
            mono(293, 192, 'r_b', p.accent, 13.5) +
            pill(300, 376, revealed ? 'Excircle Perimeter C = 182.51 cm' : 'Find Perimeter (Circumference) of Excircle = ?', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 28 })
          )
        };

      case 'rs1-039':
        return {
          label: 'Extension Ladder', color: p.accent,
          svg: wrap(
            `<line x1="176" y1="68" x2="176" y2="338" stroke="${p.stroke}" stroke-width="3.2"/>
             <line x1="145" y1="338" x2="465" y2="338" stroke="${p.stroke}" stroke-width="2.4"/>
             <line x1="364" y1="338" x2="176" y2="180" stroke="${p.muted}" stroke-width="2.6" stroke-dasharray="7 5"/>
             <line x1="364" y1="338" x2="176" y2="96" stroke="${p.accent}" stroke-width="3.4"/>` +
            arrow(146, 180, 146, 98, 's', 2.4) +
            mono(136, 142, '+2 m', p.sage, 13, 'end') +
            mono(136, 264, 'h₁', p.muted, 13, 'end') +
            mono(270, 362, '3 m (base fixed)', p.stroke, 12.5) +
            mono(258, 278, '5 m', p.muted, 13) +
            pill(398, 174, revealed ? 'ΔL = 1.71 m' : '5 m + ΔL (?)', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 })
          )
        };

      case 'rs1-040': {
        let inner = '';
        for (let i = 0; i < 5; i++) {
          const x = 86 + i * 88, bh = 80 + i * 28, y = 312 - bh;
          const hl = i === 1 || i === 4;
          inner += `<rect x="${x}" y="${y}" width="66" height="${bh}" rx="7" fill="${hl ? p.accentSoft : p.well}" stroke="${hl ? p.accent : p.stroke}" stroke-width="${hl ? 2.2 : 1.6}"/>`;
          inner += mono(x + 33, 334, `L${i + 1}`, hl ? p.accent : p.muted, 13);
        }
        inner += `<line x1="206" y1="204" x2="504" y2="204" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="5 4"/>`
          + arrow(522, 120, 522, 204, 'a', 2.4)
          + mono(530, 166, '−3k', p.accent, 13, 'start')
          + pill(300, 74, '+5% each tier | L5 → L2 reduction = P3,000/mo', { size: 11.5, h: 28 })
          + pill(300, 382, revealed ? 'Present Salary (L5) = P22,032.50/mo' : 'Present Salary (L5) = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 });
        return { label: 'Cash Flow | Salary Tiers', color: p.accent, svg: wrap(inner) };
      }

      case 'rs1-042': {
        const sx = t => 86 + t * 680, sy = v => 326 - v * 9.3;
        const vfn = t => 12 * (t ** 4) + 7 / t;
        let area = `M ${sx(0.3).toFixed(1)},326 `;
        for (let i = 0; i <= 30; i++) {
          const t = 0.3 + 0.2 * i / 30;
          area += `L ${sx(t).toFixed(1)},${sy(vfn(t)).toFixed(1)} `;
        }
        area += `L ${sx(0.5).toFixed(1)},326 Z`;
        return {
          label: 'Velocity Integral', color: p.accent,
          svg: wrap(
            `<path d="${area}" fill="url(#${hid})"/>` +
            axes(86, 326, 62, 530, 68, 350, 't (s)', 'v') +
            curve(t => [t, vfn(t)], 0.28, 0.62, 50, sx, sy, p.accent, 2.7) +
            mono(sx(0.3), 350, '0.3 s', p.stroke, 12.5) +
            mono(sx(0.5), 350, '0.5 s', p.stroke, 12.5) +
            pill(410, 102, 'v(t) = 12t⁴ + 7/t', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 }) +
            pill(360, 256, revealed ? 'Distance s = 3.64 cm' : 'Area = Distance s = ?', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-043':
        return {
          label: 'Age Timeline', color: p.accent,
          svg: wrap(
            `<line x1="58" y1="210" x2="542" y2="210" stroke="${p.stroke}" stroke-width="2.2"/>` +
            box(44, 114, 122, 62, '−5 yrs', { sub: 'F = 3 × Son' }) +
            box(224, 114, 110, 62, 'Now', { sub: 'F, S', border: p.sage, fill: p.sageSoft, color: p.sage }) +
            box(392, 114, 126, 62, '+10 yrs', { sub: 'F = 2 × Son' }) +
            arrow(279, 212, 464, 260, 'a', 2.2, true) +
            box(382, 264, 166, 62, revealed ? 'Son = 35 yrs' : 'Son (+15 yrs) = ?', { border: p.accent, fill: p.accentSoft, color: p.accent, sub: 'S + 15' })
          )
        };

      case 'rs1-044':
        return {
          label: 'Two Towers | Elevation', color: p.accent,
          svg: wrap(
            `<line x1="66" y1="336" x2="534" y2="336" stroke="${p.stroke}" stroke-width="2.4"/>
             <rect x="116" y="246" width="34" height="90" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2"/>
             <rect x="424" y="84" width="38" height="252" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
             <line x1="150" y1="246" x2="424" y2="246" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
             <line x1="150" y1="246" x2="424" y2="84" stroke="${p.accent}" stroke-width="2.6"/>
             <line x1="424" y1="336" x2="150" y2="246" stroke="${p.sage}" stroke-width="2.6"/>
             <path d="M 206,246 A 56,56 0 0 0 198,218" fill="none" stroke="${p.accent}" stroke-width="2.2"/>
             <path d="M 366,336 A 58,58 0 0 1 372,319" fill="none" stroke="${p.sage}" stroke-width="2.2"/>` +
            mono(102, 294, revealed ? '47.5 m' : 'h = ?', p.accent, 14, 'end') +
            mono(476, 214, '140 m', p.stroke, 13.5, 'start') +
            mono(222, 232, '46°', p.accent, 13.5) +
            mono(350, 324, '28°', p.sage, 13.5) +
            mono(288, 362, 'level ground distance d', p.muted, 12.5)
          )
        };

      case 'rs1-045': {
        const sx = x => 300 + x * 46, sy = y => 238 - y * 24;
        const yPos = x => Math.sqrt((3 * x * x + 4 * x + 25) / 2);
        return {
          label: 'Tangent to Hyperbola', color: p.accent,
          svg: wrap(
            axes(300, 238, 74, 526, 62, 356) +
            curve(x => [x, yPos(x)], -3.5, 3.2, 60, sx, sy, p.stroke, 2.4) +
            curve(x => [x, -yPos(x)], -3.5, 3.2, 60, sx, sy, p.muted, 1.8, true) +
            curve(x => [x, 4 + (5 / 8) * (x - 1)], -3.2, 3.5, 20, sx, sy, p.accent, 2.7) +
            `<circle cx="${sx(1)}" cy="${sy(4)}" r="6" fill="${p.accent}" class="prob-anim-pulse"/>` +
            pill(sx(1) - 70, sy(4) - 24, 'P(1, 4)', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 26 }) +
            pill(300, 386, revealed ? 'Tangent → 5x − 8y + 27 = 0' : '3x² − 2y² + 4x + 25 = 0 | Tangent at P(1, 4) = ?', { size: 11.5, h: 28 })
          )
        };
      }

      default:
        return null;
    }
  }

  // ==================== REWORKED ELEMENTS & THEORIES DIAGRAMS (#46–#99, ZERO SPOILERS) ====================
  function buildElements(id, p, revealed) {
    const h = makeHelpers(id, p);
    const { hid, wrap, txt, mono, math, box, pill, arrow, axes, curve, cashFlow } = h;

    switch (id) {
      case 'rs1-046':
        return {
          label: revealed ? 'Acid-Test Ratio' : 'Financial Liquidity', color: p.sage,
          svg: wrap(
            revealed
              ? (box(56, 94, 290, 64, 'Current Assets − Inventory', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'Liquid assets only' }) +
                 box(384, 94, 152, 64, 'Inventory', { fill: p.well, border: p.muted, color: p.muted, sub: 'excluded' }) +
                 `<line x1="68" y1="196" x2="532" y2="196" stroke="${p.stroke}" stroke-width="2.4"/>` +
                 box(150, 224, 300, 62, 'Total Current Liabilities', { fill: p.well }) +
                 pill(300, 356, '(Current Assets − Inventory) / Current Liabilities', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 30 }))
              : (box(44, 94, 156, 64, 'Current Assets', { fill: p.well }) +
                 box(222, 94, 156, 64, 'Inventory', { fill: p.well }) +
                 box(400, 94, 156, 64, "Owner's Equity", { fill: p.well }) +
                 `<line x1="68" y1="196" x2="532" y2="196" stroke="${p.stroke}" stroke-width="2.4"/>` +
                 box(150, 224, 300, 62, 'Total Current Liabilities', { fill: p.well }) +
                 pill(300, 356, 'Identify numerator & denominator for the liquidity ratio', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 30 }))
          )
        };

      case 'rs1-047':
        return {
          label: revealed ? 'Voltage (V)' : 'Electrical Energy', color: p.accent,
          svg: wrap(
            `<line x1="66" y1="204" x2="178" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>
             <line x1="422" y1="204" x2="534" y2="204" stroke="${p.stroke}" stroke-width="2.6"/>` +
            box(182, 160, 236, 88, 'Circuit Element', { fill: p.well }) +
            txt(150, 184, '+', p.accent, 22) + txt(450, 184, '−', p.sage, 22) +
            arrow(204, 118, 396, 118, 'a', 2.6, true, 'prob-anim-flow') +
            pill(300, 92, 'Energy W to move 1 Coulomb of charge', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 }) +
            pill(300, 326, revealed ? 'Voltage = dW / dQ  (1 V = 1 J/C)' : 'Quantity = Energy / 1 Coulomb = ?', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12.5, h: 30 })
          )
        };

      case 'rs1-048':
        return {
          label: revealed ? 'Fibonacci Sequence' : 'Number Sequence', color: p.accent,
          svg: wrap(
            `<rect x="278" y="196" width="22" height="22" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="300" y="196" width="22" height="22" fill="${p.well}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="278" y="152" width="44" height="44" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="212" y="152" width="66" height="66" fill="${p.ochreSoft}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="212" y="218" width="110" height="110" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="1.6"/>
             <rect x="322" y="152" width="176" height="176" fill="${p.well}" stroke="${p.accent}" stroke-width="2"/>
             <path d="M 300,218 A 22,22 0 0 0 278,196 M 278,196 A 44,44 0 0 1 322,152 M 278,152 A 66,66 0 0 0 212,218 A 110,110 0 0 0 322,328 A 176,176 0 0 0 498,152" fill="none" stroke="${p.accent}" stroke-width="2.8" class="prob-anim-pulse"/>` +
            mono(410, 246, '8', p.accent, 18) + mono(267, 278, '5', p.stroke, 16) +
            mono(245, 190, '3', p.stroke, 14) + mono(300, 179, '2', p.stroke, 13) +
            pill(300, 88, '1, 1, 2, 3, 5, 8, ...  (aₙ = aₙ₋₁ + aₙ₋₂)', { size: 12, h: 28 }) +
            pill(300, 382, revealed ? 'Fibonacci Number Sequence' : 'Name of this sequence = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 })
          )
        };

      case 'rs1-049':
        return {
          label: revealed ? 'Trivial Solutions' : 'Zero Roots', color: p.accent,
          svg: wrap(
            axes(300, 210, 96, 504, 68, 344) +
            `<line x1="150" y1="306" x2="450" y2="114" stroke="${p.stroke}" stroke-width="2.2"/>
             <line x1="170" y1="112" x2="430" y2="308" stroke="${p.sage}" stroke-width="2.2"/>
             <circle cx="300" cy="210" r="15" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6" class="prob-anim-pulse"/>
             <circle cx="300" cy="210" r="4.5" fill="${p.accent}"/>` +
            pill(300, 378, revealed ? 'Roots = 0 → Trivial Solutions' : 'Roots equal to zero (x = 0) → Classification = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };

      case 'rs1-050':
      case 'rs1-054': {
        const is50 = id === 'rs1-050';
        return {
          label: is50 ? (revealed ? 'Electric Current' : 'Charge Flow') : 'SI Unit | 1 Ampere',
          color: p.accent,
          svg: wrap(
            `<rect x="86" y="146" width="428" height="114" rx="57" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
             <ellipse cx="300" cy="203" rx="18" ry="57" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
            [158, 228, 298, 368, 438].map(x => `<circle cx="${x}" cy="203" r="12" fill="${p.accent}" class="prob-anim-pulse"/><text x="${x}" y="208" fill="${p.surface}" font-size="14" font-weight="700" text-anchor="middle">+</text>`).join('') +
            arrow(195, 108, 405, 108, 'a', 2.6, true, 'prob-anim-flow') +
            pill(300, 78, is50 ? 'Flow of charge Q through cross-section per unit time t' : '1 Ampere = Flow rate of charge across boundary', { size: 11.5, h: 28 }) +
            pill(300, 332, is50
              ? (revealed ? 'Current (I = dQ / dt)' : 'Rate of Charge Flow = ?')
              : (revealed ? '1 Ampere = 1 Coulomb per second (C/s)' : '1 Ampere equivalent = ?'),
              { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 30 })
          )
        };
      }

      case 'rs1-051':
        return {
          label: revealed ? "Kirchhoff's Current Law" : 'Circuit Node Law', color: p.accent,
          svg: wrap(
            `<circle cx="300" cy="196" r="18" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.8" class="prob-anim-pulse"/>` +
            arrow(110, 108, 282, 184, 's', 2.6, true, 'prob-anim-flow') +
            arrow(110, 284, 282, 208, 's', 2.6, true, 'prob-anim-flow') +
            arrow(318, 184, 490, 108, 'a', 2.6, true, 'prob-anim-flow') +
            arrow(318, 208, 490, 284, 'a', 2.6, true, 'prob-anim-flow') +
            pill(145, 92, 'I₁ (in)', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 26 }) +
            pill(145, 304, 'I₂ (in)', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 26 }) +
            pill(455, 92, 'I₃ (out)', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 26 }) +
            pill(455, 304, 'I₄ (out)', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 26 }) +
            pill(300, 372, revealed ? "Kirchhoff's Current Law → ΣI_node = 0" : 'ΣI entering node = 0  →  Law = ?', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12.5, h: 30 })
          )
        };

      case 'rs1-052':
        return {
          label: revealed ? "Kirchhoff's Voltage Law" : 'Circuit Loop Law', color: p.accent,
          svg: wrap(
            `<rect x="148" y="106" width="304" height="186" rx="12" fill="none" stroke="${p.stroke}" stroke-width="2.6"/>` +
            box(104, 170, 88, 58, '+ Vs −', { fill: p.sageSoft, border: p.sage, color: p.sage, size: 13.5 }) +
            box(256, 78, 88, 52, '− V₁ +', { fill: p.well, size: 13.5 }) +
            box(408, 170, 88, 58, '− V₂ +', { fill: p.well, size: 13.5 }) +
            box(256, 266, 88, 52, '− V₃ +', { fill: p.well, size: 13.5 }) +
            `<path d="M 266,178 A 38,38 0 1 1 266,220" fill="none" stroke="${p.accent}" stroke-width="2.6" stroke-dasharray="6 4" class="prob-anim-flow" marker-end="url(#arr-${id}-a)"/>` +
            mono(300, 203, 'ΣV = 0', p.accent, 14) +
            pill(300, 376, revealed ? "Kirchhoff's Voltage Law (Loop)" : 'ΣV around closed loop = 0  →  Law = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };

      case 'rs1-053':
        return {
          label: revealed ? 'Conductance | Siemens' : 'SI Conductance', color: p.sage,
          svg: wrap(
            box(62, 152, 190, 86, 'Resistance (R)', { sub: 'Opposes flow' }) +
            arrow(260, 195, 340, 195, 's', 2.6) +
            mono(300, 180, 'G = 1 / R', p.sage, 13) +
            box(348, 152, 190, 86, 'Conductance (G)', { fill: p.sageSoft, border: p.sage, color: p.sage, sub: revealed ? 'SI Unit → Siemens (S)' : 'SI Unit = ?' })
          )
        };

      case 'rs1-055':
        return {
          label: revealed ? 'Polynomial Factoring' : 'Polynomial Process', color: p.accent,
          svg: wrap(
            box(52, 154, 196, 86, 'x² − 5x + 6', { sub: 'Degree 2 polynomial', size: 16 }) +
            arrow(256, 197, 336, 197, 'a', 2.6) +
            mono(296, 182, revealed ? 'Factoring' : 'Process ?', p.accent, 12.5) +
            box(344, 154, 204, 86, '(x − 2)(x − 3)', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Product of lower degree', size: 16 })
          )
        };

      case 'rs1-056': {
        const sx = x => 300 + x * 94, sy = y => 204 - y * 28;
        return {
          label: revealed ? 'Point of Inflection' : 'Curve Concavity', color: p.accent,
          svg: wrap(
            axes(300, 204, 78, 522, 64, 346) +
            curve(x => [x, x ** 3], -1.65, 0, 30, sx, sy, p.sage, 2.9) +
            curve(x => [x, x ** 3], 0, 1.65, 30, sx, sy, p.accent, 2.9) +
            `<circle cx="300" cy="204" r="8" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.8" class="prob-anim-pulse"/>` +
            pill(170, 122, 'Concave Down', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 28 }) +
            pill(430, 286, 'Concave Up', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 }) +
            pill(300, 380, revealed ? 'Point of Inflection (concavity changes)' : 'Point where concavity reverses = ?', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-057': {
        const ox = 300, oy = 200, a = 64, b = 52;
        return {
          label: revealed ? 'Transverse Axis' : 'Hyperbola Geometry', color: p.accent,
          svg: wrap(
            `<line x1="82" y1="${oy}" x2="518" y2="${oy}" stroke="${p.accent}" stroke-width="3" class="prob-anim-pulse"/>
             <line x1="${ox}" y1="62" x2="${ox}" y2="338" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
            curve(t => [a * Math.cosh(t), b * Math.sinh(t)], -1.45, 1.45, 40, x => ox + x, y => oy - y, p.stroke, 2.5) +
            curve(t => [-a * Math.cosh(t), b * Math.sinh(t)], -1.45, 1.45, 40, x => ox + x, y => oy - y, p.stroke, 2.5) +
            `<circle cx="${ox - 98}" cy="${oy}" r="5" fill="${p.accent}"/>
             <circle cx="${ox + 98}" cy="${oy}" r="5" fill="${p.accent}"/>
             <circle cx="${ox - a}" cy="${oy}" r="4.5" fill="${p.sage}"/>
             <circle cx="${ox + a}" cy="${oy}" r="4.5" fill="${p.sage}"/>` +
            mono(ox + 98, oy - 16, 'Focus', p.accent, 11.5) +
            mono(ox + a, oy + 22, 'Vertex', p.sage, 11.5) +
            pill(300, 376, revealed ? 'Transverse Axis (Center | Vertices | Foci)' : 'Highlighted Axis through Center, Foci & Vertices = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5, h: 28 })
          )
        };
      }

      case 'rs1-058':
        return {
          label: revealed ? 'Irrational Numbers' : 'Number Sets', color: p.accent,
          svg: wrap(
            `<rect x="64" y="84" width="472" height="252" rx="14" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
             <rect x="86" y="114" width="212" height="196" rx="10" fill="${p.surface}" stroke="${p.sage}" stroke-width="2"/>
             <rect x="316" y="114" width="198" height="196" rx="10" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4"/>` +
            txt(192, 152, 'Quotient p / q', p.sage, 14) +
            mono(192, 198, '1/2, −3, 0.75', p.muted, 13) +
            mono(192, 232, 'p, q ∈ Integers', p.muted, 11.5) +
            txt(415, 152, revealed ? 'Irrational' : 'Number Type = ?', p.accent, 15) +
            mono(415, 198, '√2, π, e', p.accent, 16) +
            mono(415, 234, 'Cannot be p / q', p.accent, 12)
          )
        };

      case 'rs1-059':
      case 'rs1-068': {
        const isDeka = id === 'rs1-068';
        const items = isDeka
          ? [['10⁰', 'base'], ['10¹', revealed ? 'Deka' : '?'], ['10²', '100×'], ['10³', '1000×']]
          : [['10⁻⁹', 'nano'], ['10⁻⁶', 'micro'], ['10⁰', 'base'], ['10⁺⁶', 'Mega'], ['10⁺⁹', revealed ? 'Giga' : '?']];
        let inner = `<line x1="66" y1="220" x2="534" y2="220" stroke="${p.stroke}" stroke-width="2.2"/>`;
        items.forEach(([pow, name], i) => {
          const x = 104 + i * (392 / (items.length - 1));
          const hl = isDeka ? i === 1 : (i === 0 || i === 4);
          inner += `<circle cx="${x}" cy="220" r="${hl ? 9 : 5.5}" fill="${hl ? p.accent : p.stroke}"/>`;
          inner += mono(x, 190, pow, hl ? p.accent : p.muted, 13.5);
          inner += txt(x, 254, name, hl ? p.accent : p.stroke, 14);
        });
        if (!isDeka) {
          inner += `<path d="M 104,160 Q 300,82 496,160" fill="none" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 5" class="prob-anim-flow"/>`
            + pill(300, 106, revealed ? 'Opposite of nano (10⁻⁹) = Giga (10⁺⁹)' : 'Opposite of nano (10⁻⁹) → 10⁺⁹ = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 });
        } else {
          inner += pill(300, 108, revealed ? '10× SI Prefix = Deka (da)' : 'SI Prefix for 10¹ (10×) = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 });
        }
        return { label: 'SI Metric Prefixes', color: p.accent, svg: wrap(inner) };
      }

      case 'rs1-060':
        return {
          label: revealed ? 'Scalene Triangle' : 'Triangle Classification', color: p.accent,
          svg: wrap(
            `<polygon points="104,322 496,322 212,96" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
             <line x1="150" y1="205" x2="166" y2="215" stroke="${p.accent}" stroke-width="2.8"/>
             <line x1="342" y1="202" x2="354" y2="216" stroke="${p.sage}" stroke-width="2.8"/>
             <line x1="350" y1="194" x2="362" y2="208" stroke="${p.sage}" stroke-width="2.8"/>
             <line x1="290" y1="313" x2="290" y2="331" stroke="${p.ochre}" stroke-width="2.8"/>
             <line x1="300" y1="313" x2="300" y2="331" stroke="${p.ochre}" stroke-width="2.8"/>
             <line x1="310" y1="313" x2="310" y2="331" stroke="${p.ochre}" stroke-width="2.8"/>` +
            pill(300, 376, revealed ? '3 Unequal Sides → Scalene Triangle' : 'a ≠ b ≠ c (3 unequal sides) → Name = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };

      case 'rs1-061':
        return {
          label: revealed ? 'Abscissa (x)' : 'Cartesian Plane', color: p.accent,
          svg: wrap(
            axes(156, 304, 96, 512, 70, 344) +
            `<line x1="156" y1="152" x2="394" y2="152" stroke="${p.accent}" stroke-width="3.4" class="prob-anim-pulse"/>
             <line x1="394" y1="152" x2="394" y2="304" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>
             <circle cx="394" cy="152" r="6" fill="${p.accent}"/>` +
            pill(275, 126, revealed ? 'Abscissa (x)' : 'Distance from y-axis = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 }) +
            mono(410, 156, 'P(x, y)', p.stroke, 13.5, 'start')
          )
        };

      case 'rs1-062': {
        const heights = [48, 96, 182, 112, 62];
        let inner = `<line x1="84" y1="322" x2="516" y2="322" stroke="${p.stroke}" stroke-width="2.2"/>`;
        heights.forEach((bh, i) => {
          const x = 114 + i * 78, y = 322 - bh, peak = i === 2;
          inner += `<rect x="${x}" y="${y}" width="58" height="${bh}" rx="7" fill="${peak ? p.accentSoft : p.well}" stroke="${peak ? p.accent : p.stroke}" stroke-width="${peak ? 2.6 : 1.6}"/>`;
          if (peak) inner += pill(x + 29, y - 24, revealed ? 'MODE (Peak)' : 'Most Frequent = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 });
        });
        inner += pill(300, 374, 'Measure of central tendency at peak frequency', { size: 11.5, h: 28 });
        return { label: 'Central Tendency', color: p.accent, svg: wrap(inner) };
      }

      case 'rs1-063':
        return {
          label: 'Unit | 1 Mil', color: p.accent,
          svg: wrap(
            `<rect x="86" y="142" width="428" height="62" rx="8" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            Array.from({ length: 11 }, (_, i) => `<line x1="${106 + i * 38.8}" y1="142" x2="${106 + i * 38.8}" y2="${i % 5 === 0 ? 176 : 162}" stroke="${p.stroke}" stroke-width="1.6"/>`).join('') +
            `<rect x="106" y="142" width="6" height="62" fill="${p.accent}" class="prob-anim-pulse"/>` +
            mono(300, 124, '1 inch scale', p.muted, 12.5) +
            pill(300, 268, revealed ? '1 mil = 1/1000 inch (0.001 in)' : '1 mil = what fraction of an inch?', { fill: p.surface, border: p.accent, color: p.accent, size: 13, h: 32 })
          )
        };

      case 'rs1-064': {
        const n = 10, cx = 300, cy = 196, R = 128;
        const pts = Array.from({ length: n }, (_, i) => {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
          return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
        });
        return {
          label: revealed ? 'Decagon (10)' : '10-Sided Polygon', color: p.accent,
          svg: wrap(
            `<polygon points="${pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.5"/>` +
            mono(cx, cy + 5, 'n = 10 sides', p.stroke, 15) +
            pill(300, 376, revealed ? '10-Sided Polygon = Decagon' : 'Polygon with 10 sides = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 })
          )
        };
      }

      case 'rs1-065':
        return {
          label: revealed ? 'Duodecimal (Base 12)' : 'Place-Value Base 12', color: p.accent,
          svg: wrap(
            box(96, 134, 120, 78, '12²', { sub: '144s place', size: 17 }) +
            box(240, 134, 120, 78, '12¹', { sub: '12s place', border: p.accent, fill: p.accentSoft, color: p.accent, size: 17 }) +
            box(384, 134, 120, 78, '12⁰', { sub: '1s place', size: 17 }) +
            pill(300, 276, 'Digits → 0 1 2 3 4 5 6 7 8 9 A B', { size: 12.5, h: 28 }) +
            pill(300, 336, revealed ? 'Base 12 = Duodecimal System' : 'Base-12 Notation Name = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 30 })
          )
        };

      case 'rs1-066': {
        const sx = x => 126 + x * 102, sy = y => 318 - y * 24;
        return {
          label: revealed ? 'Differential Coefficient' : 'Derivative Term', color: p.accent,
          svg: wrap(
            axes(126, 318, 86, 514, 70, 344) +
            curve(x => [x, 0.7 * x * x], 0.2, 3.3, 40, sx, sy, p.stroke, 2.5) +
            curve(x => [x, 2.8 + 2.8 * (x - 2)], 0.7, 3.2, 10, sx, sy, p.accent, 2.6) +
            `<polyline points="${sx(2)},${sy(2.8)} ${sx(2.9)},${sy(2.8)} ${sx(2.9)},${sy(5.32)}" fill="none" stroke="${p.sage}" stroke-width="2.4"/>` +
            mono(sx(2.45), sy(2.8) + 20, 'dx', p.sage, 14) +
            mono(sx(2.9) + 14, sy(4.05), 'dy', p.sage, 14, 'start') +
            pill(300, 382, revealed ? 'dy/dx = Differential Coefficient' : 'Another name for Derivative (dy/dx) = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-067':
        return {
          label: revealed ? 'Rhombus | Diamond' : 'Quadrilateral', color: p.accent,
          svg: wrap(
            `<polygon points="300,72 472,202 300,332 128,202" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
             <line x1="128" y1="202" x2="472" y2="202" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
             <line x1="300" y1="72" x2="300" y2="332" stroke="${p.sage}" stroke-width="2" stroke-dasharray="6 5"/>
             <polyline points="300,184 318,184 318,202" fill="none" stroke="${p.stroke}" stroke-width="1.8"/>` +
            pill(300, 378, revealed ? 'Another term for Rhombus = Diamond' : '4 Equal Sides (Rhombus) → Common Name = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };

      case 'rs1-069':
        return {
          label: revealed ? 'Euclid | Elements' : 'Geometry History', color: p.accent,
          svg: wrap(
            `<circle cx="248" cy="214" r="102" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
             <circle cx="352" cy="214" r="102" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
             <polygon points="248,214 352,214 300,124" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2.6" stroke-linejoin="round"/>` +
            pill(300, 366, revealed ? 'Euclid — Father of Plane Geometry' : 'Compass Construction | Father of Plane Geometry = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };

      case 'rs1-070':
        return {
          label: revealed ? 'Ambiguous Case (SSA)' : 'Triangle SSA', color: p.accent,
          svg: wrap(
            `<line x1="82" y1="304" x2="518" y2="304" stroke="${p.stroke}" stroke-width="2.4"/>
             <line x1="98" y1="304" x2="278" y2="110" stroke="${p.stroke}" stroke-width="2.6"/>
             <path d="M 192,294 A 196,196 0 0 0 404,294" fill="none" stroke="${p.muted}" stroke-width="1.8" stroke-dasharray="6 5"/>
             <line x1="278" y1="110" x2="220" y2="304" stroke="${p.sage}" stroke-width="2.8"/>
             <line x1="278" y1="110" x2="374" y2="304" stroke="${p.accent}" stroke-width="2.8"/>` +
            mono(164, 196, 'b', p.stroke, 15) + mono(222, 224, 'a', p.sage, 15) + mono(358, 214, 'a', p.accent, 15) +
            mono(220, 328, 'Δ₁', p.sage, 13) + mono(374, 328, 'Δ₂', p.accent, 13) +
            pill(300, 376, revealed ? '2-Solution SSA Triangle = Ambiguous Case' : 'Same (A, a, b) yields 2 triangles → Case = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };

      case 'rs1-071':
        return {
          label: revealed ? 'Convex Polygon' : 'Polygon Class', color: p.sage,
          svg: wrap(
            `<polygon points="164,108 250,144 234,252 118,262 86,170" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.8" stroke-linejoin="round"/>
             <polygon points="412,108 504,148 482,262 362,262 408,194 340,148" fill="${p.well}" stroke="${p.muted}" stroke-width="2" stroke-linejoin="round"/>` +
            pill(168, 304, revealed ? 'Convex (all θ ≤ 180°)' : 'All θ ≤ 180° → ?', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 28 }) +
            pill(424, 304, 'Has θ > 180° (inward)', { fill: p.well, border: p.grid, color: p.muted, size: 11.5, h: 28 })
          )
        };

      case 'rs1-072':
        return {
          label: revealed ? 'Cash Flow | Deferred Annuity' : 'Cash Flow | Annuity', color: p.accent,
          svg: cashFlow({
            ticks: [[0, '0', 'above'], [0.20, '1', 'above'], [0.42, 'k', 'above'], [0.60, 'k+1', 'above'], [0.80, 'k+2', 'above'], [1, 'n', 'above']],
            arrows: [
              { frac: 0.60, dir: 'down', len: 74, label: 'A', color: 'a' },
              { frac: 0.80, dir: 'down', len: 74, label: 'A', color: 'a' },
              { frac: 1, dir: 'down', len: 74, label: 'A', color: 'a' }
            ],
            arcs: [{ from: 0.02, to: 0.42, side: 'top', label: 'Wait k periods (no payment)', color: 's' }],
            note: revealed ? 'Deferred Annuity (first payment after k periods)' : 'First equal payment begins after several periods = ?'
          })
        };

      case 'rs1-073':
        return {
          label: revealed ? 'Collective Bargaining' : 'Labor Relations', color: p.accent,
          svg: wrap(
            box(52, 154, 162, 82, 'Labor Reps', { fill: p.accentSoft, border: p.accent, color: p.accent }) +
            box(386, 154, 162, 82, 'Management', { fill: p.sageSoft, border: p.sage, color: p.sage }) +
            arrow(224, 180, 376, 180, 'a', 2.4, true, 'prob-anim-flow') +
            arrow(376, 210, 224, 210, 's', 2.4, true, 'prob-anim-flow') +
            pill(300, 114, 'Wages | Hours | Working Conditions', { size: 12, h: 28 }) +
            pill(300, 316, revealed ? 'Collective Bargaining' : 'Negotiation Process = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 30 })
          )
        };

      case 'rs1-074':
        return {
          label: revealed ? 'Cash Flow | Registered Bond' : 'Cash Flow | Bond', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0 (Recorded)', 'above'], [0.25, '1', 'below'], [0.50, '2', 'below'], [0.75, '...', 'below'], [1, 'Maturity', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 78, label: 'Bond Price', color: 'k', anchor: 'start', ox: -10 },
              { frac: 0.25, dir: 'up', len: 56, label: 'I', color: 's' },
              { frac: 0.50, dir: 'up', len: 56, label: 'I', color: 's' },
              { frac: 1, dir: 'up', len: 98, label: 'F + I', color: 's', anchor: 'end', ox: 10 }
            ],
            note: revealed ? 'Registered Bond (owner recorded | auto interest)' : 'Owner name recorded | automatic periodic interest = ?'
          })
        };

      case 'rs1-075': {
        const sx = u => 104 + u * 92, sy = y => 318 - y * 172;
        let area = `M ${sx(1)},318 `;
        for (let i = 0; i <= 30; i++) { const u = 1 + 2.5 * i / 30; area += `L ${sx(u).toFixed(1)},${sy(1 / u).toFixed(1)} `; }
        area += `L ${sx(3.5)},318 Z`;
        return {
          label: revealed ? 'Logarithm Integral' : 'Quotient Integral', color: p.accent,
          svg: wrap(
            `<path d="${area}" fill="url(#${hid})"/>` +
            axes(104, 318, 72, 524, 68, 344, 'u', '1/u') +
            curve(u => [u, 1 / u], 0.72, 4.3, 50, sx, sy, p.accent, 2.8) +
            mono(sx(1), 342, '1', p.stroke, 13) + mono(sx(3.5), 342, 'x', p.stroke, 13) +
            pill(360, 128, revealed ? '∫ (du / u) = ln|u| + C (Logarithm)' : '∫ (du / u) = ? (numerator = d[denom])', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 30 })
          )
        };
      }

      case 'rs1-076': {
        if (revealed) {
          const n = 9, cx = 300, cy = 194, R = 128;
          const pts = Array.from({ length: n }, (_, i) => {
            const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
            return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
          });
          let diags = '';
          for (let i = 0; i < n; i++) {
            for (let j = i + 2; j < n; j++) {
              if (i === 0 && j === n - 1) continue;
              diags += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="${p.accent}" stroke-opacity="0.38" stroke-width="1.3"/>`;
            }
          }
          return {
            label: 'Nonagon (27 Diagonals)', color: p.accent,
            svg: wrap(
              `<polygon points="${pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
              diags +
              pill(300, 376, 'n = 9 (Nonagon) | D = 9(6)/2 = 27', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 })
            )
          };
        }
        // Unrevealed: spoiler-free generic n-gon vertex emitting (n-3) diagonals (cannot count 9 sides!)
        return {
          label: 'Polygon Diagonals', color: p.accent,
          svg: wrap(
            `<path d="M 185,120 L 300,82 L 415,120 L 456,225" fill="none" stroke="${p.stroke}" stroke-width="2.6"/>
             <path d="M 456,225 A 156,156 0 0 1 144,225" fill="none" stroke="${p.muted}" stroke-width="2.2" stroke-dasharray="7 6"/>
             <line x1="144" y1="225" x2="185" y2="120" stroke="${p.stroke}" stroke-width="2.6"/>
             <line x1="300" y1="82" x2="456" y2="225" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>
             <line x1="300" y1="82" x2="395" y2="306" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>
             <line x1="300" y1="82" x2="300" y2="328" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>
             <line x1="300" y1="82" x2="205" y2="306" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>
             <line x1="300" y1="82" x2="144" y2="225" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>
             <circle cx="300" cy="82" r="6" fill="${p.accent}" class="prob-anim-pulse"/>` +
            mono(300, 210, 'n−3 diagonals', p.accent, 13) +
            pill(300, 376, 'Total Diagonals D = n(n − 3)/2 = 27 | Polygon = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-077': {
        const sx = n => 104 + n * 68, sy = y => 322 - y * 40;
        const fact = [1, 1, 2, 6, 24, 120];
        let dots = '';
        for (let n = 1; n <= 5; n++) {
          dots += `<circle cx="${sx(n)}" cy="${sy(Math.log(fact[n])).toFixed(1)}" r="5.5" fill="${p.stroke}"/>`;
        }
        return {
          label: revealed ? "Stirling's Approximation" : 'Large Factorial', color: p.accent,
          svg: wrap(
            axes(104, 322, 74, 524, 68, 346, 'n', 'ln(n!)') +
            curve(n => [n, 0.5 * Math.log(2 * Math.PI * n) + n * Math.log(n / Math.E)], 1, 5.5, 40, sx, sy, p.accent, 2.8) +
            dots +
            pill(346, 112, revealed ? "Stirling's → n! ≈ √(2πn)·(n/e)ⁿ" : 'Smooth approximation for large n! = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-078':
        return {
          label: 'Buoyancy | Floating', color: p.sage,
          svg: wrap(
            `<rect x="148" y="190" width="304" height="148" fill="${p.sageSoft}" stroke="none"/>
             <polyline points="148,122 148,338 452,338 452,122" fill="none" stroke="${p.stroke}" stroke-width="2.6"/>
             <line x1="148" y1="190" x2="452" y2="190" stroke="${p.sage}" stroke-width="2.2" stroke-dasharray="7 5" class="prob-anim-flow"/>
             <rect x="230" y="156" width="140" height="62" rx="9" fill="${p.surface}" stroke="${p.accent}" stroke-width="2.4"/>` +
            txt(300, 192, 'Ivory Soap', p.stroke, 14) +
            arrow(300, 152, 300, 96, 's', 2.6) + mono(314, 116, 'F_B (Buoyancy)', p.sage, 12.5, 'start') +
            arrow(300, 222, 300, 276, 'a', 2.6) + mono(314, 264, 'W (Weight)', p.accent, 12.5, 'start') +
            pill(300, 376, revealed ? 'SG_soap < SG_water (1.0) → Floats' : 'Condition for floating → SG_soap vs SG_water?', { fill: p.surface, border: p.sage, color: p.sage, size: 12, h: 28 })
          )
        };

      case 'rs1-080':
        return {
          label: revealed ? 'Break-Even Point' : 'Cost vs. Revenue', color: p.accent,
          svg: wrap(
            axes(104, 322, 74, 524, 68, 346, 'Output / Sales', '₱') +
            `<line x1="104" y1="322" x2="496" y2="96" stroke="${p.sage}" stroke-width="2.8"/>
             <line x1="104" y1="246" x2="496" y2="154" stroke="${p.accent}" stroke-width="2.8"/>
             <circle cx="298" cy="204" r="7" fill="${p.stroke}" class="prob-anim-pulse"/>` +
            mono(496, 84, 'Income / Revenue', p.sage, 12, 'end') +
            mono(496, 184, 'Operating Cost', p.accent, 12, 'end') +
            pill(298, 168, revealed ? 'Break-Even Point' : 'Intersection = ?', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12, h: 26 }) +
            mono(182, 294, 'Loss Zone', p.accent, 12) + mono(450, 144, 'Profit', p.sage, 12.5)
          )
        };

      case 'rs1-081':
        return {
          label: revealed ? 'Cash Flow | Salvage Value' : 'Cash Flow | Asset Life', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0 (Purchase)', 'above'], [0.5, 'Useful Life', 'below'], [1, 'End of Life (N)', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 102, label: 'First Cost P', color: 'k', anchor: 'start', ox: -10 },
              { frac: 1, dir: 'up', len: 68, label: revealed ? 'Salvage Value (S)' : 'End Market Value = ?', color: 's', anchor: 'end', ox: 10 }
            ],
            arcs: [{ from: 0.04, to: 0.96, side: 'top', label: 'Depreciation over life N', color: 'a' }],
            note: 'Estimated net market value remaining at end of asset life'
          })
        };

      case 'rs1-082':
        return {
          label: revealed ? 'Depletion' : 'Natural Resources', color: p.ochre,
          svg: wrap(
            `<rect x="92" y="102" width="416" height="80" rx="9" fill="url(#${hid})" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>
             <rect x="92" y="190" width="416" height="114" rx="9" fill="${p.ochreSoft}" stroke="${p.ochre}" stroke-width="2.2"/>` +
            txt(300, 146, 'Extracted Quantity (Coal | Oil | Timber)', p.accent, 14) +
            txt(300, 252, 'Remaining Finite Reserve', p.stroke, 14) +
            pill(300, 356, revealed ? 'Value loss from extraction = Depletion' : 'Asset value loss as finite quantity decreases = ?', { fill: p.surface, border: p.ochre, color: p.ochre, size: 12, h: 30 })
          )
        };

      case 'rs1-083':
        return {
          label: revealed ? 'Cash Flow | Depreciation Recovery' : 'Cash Flow | Depreciation', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below'], [0.25, '1', 'above'], [0.50, '2', 'above'], [0.75, '...', 'above'], [1, 'N', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 102, label: revealed ? 'Depreciation Recovery' : 'PW of all D = ?', color: 's', anchor: 'start', ox: -10 },
              { frac: 0.25, dir: 'down', len: 56, label: 'D₁', color: 'a' },
              { frac: 0.50, dir: 'down', len: 56, label: 'D₂', color: 'a' },
              { frac: 1, dir: 'down', len: 56, label: 'Dₙ', color: 'a' }
            ],
            arcs: [{ from: 0.96, to: 0.22, side: 'top', label: 'PW of Σ Dₖ(1+i)⁻ᵏ', color: 's' }],
            note: 'Present worth of all depreciation over economic life'
          })
        };

      case 'rs1-084':
        return {
          label: revealed ? 'Escalatory Clause' : 'Contract Cost', color: p.accent,
          svg: wrap(
            axes(98, 318, 70, 526, 72, 344, 'Project Time', 'Cost') +
            `<line x1="98" y1="248" x2="496" y2="248" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 5"/>
             <polyline points="98,248 212,248 212,206 346,206 346,148 496,148" fill="none" stroke="${p.accent}" stroke-width="3.2"/>` +
            mono(490, 268, 'Base Contract Cost', p.muted, 12, 'end') +
            mono(490, 134, 'Adjusted for Material & Labor', p.accent, 12, 'end') +
            pill(300, 380, revealed ? 'Contract Provision = Escalatory Clause' : 'Clause allowing material/labor cost adjustment = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5, h: 28 })
          )
        };

      case 'rs1-085':
        return {
          label: revealed ? 'Appraisal' : 'Property Valuation', color: p.accent,
          svg: wrap(
            box(76, 148, 174, 88, 'Property', { sub: 'Land | Plant | Asset' }) +
            arrow(260, 192, 340, 192, 'a', 2.6) +
            box(348, 148, 176, 88, revealed ? 'Appraisal' : 'Process = ?', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Determine Value' })
          )
        };

      case 'rs1-086':
      case 'rs1-087': {
        const is87 = id === 'rs1-087';
        return {
          label: revealed ? (is87 ? 'Producer Goods' : 'Consumer Goods') : 'Economic Goods',
          color: is87 ? p.sage : p.accent,
          svg: wrap(
            box(32, 152, 166, 82, is87 ? (revealed ? 'Producer Goods' : 'Category = ?') : 'Inputs / Tools',
              is87 ? { fill: p.sageSoft, border: p.sage, color: p.sage, sub: 'Makes final goods' } : { sub: 'Factories | Tools' }) +
            arrow(206, 193, 238, 193, 'k', 2.2) +
            box(244, 152, 172, 82, !is87 ? (revealed ? 'Consumer Goods' : 'Category = ?') : 'Final Goods',
              !is87 ? { fill: p.accentSoft, border: p.accent, color: p.accent, sub: 'Direct personal use' } : { sub: 'End products' }) +
            arrow(424, 193, 456, 193, 'k', 2.2) +
            box(462, 152, 108, 82, 'Wants', { sub: 'People' })
          )
        };
      }

      case 'rs1-088':
        return {
          label: revealed ? 'Necessity Products' : 'Demand Elasticity', color: p.accent,
          svg: wrap(
            axes(118, 322, 86, 514, 70, 346, 'Quantity (Q)', 'Price (P)') +
            `<line x1="274" y1="88" x2="314" y2="306" stroke="${p.accent}" stroke-width="3.2"/>
             <line x1="118" y1="130" x2="281" y2="130" stroke="${p.muted}" stroke-dasharray="5 4"/>
             <line x1="118" y1="256" x2="305" y2="256" stroke="${p.muted}" stroke-dasharray="5 4"/>` +
            mono(108, 134, 'P₂', p.accent, 13, 'end') + mono(108, 260, 'P₁', p.stroke, 13, 'end') +
            pill(428, 196, 'Big ΔP → Tiny ΔQ', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 }) +
            pill(300, 380, revealed ? 'Necessity Products & Services' : 'Required for life | Same Q despite ΔP → ?', { size: 11.5, h: 28 })
          )
        };

      case 'rs1-090':
        return {
          label: revealed ? 'Monopsony' : 'Market Structure', color: p.accent,
          svg: wrap(
            box(54, 88, 146, 56, 'Seller 1') +
            box(54, 174, 146, 56, 'Seller 2') +
            box(54, 260, 146, 56, 'Seller 3') +
            arrow(208, 116, 354, 192, 'a', 2.4) +
            arrow(208, 202, 354, 202, 'a', 2.4) +
            arrow(208, 288, 354, 212, 'a', 2.4) +
            box(360, 158, 186, 88, '1 Single Buyer', { fill: p.accentSoft, border: p.accent, color: p.accent, sub: revealed ? 'Monopsony' : 'Market Type = ?' })
          )
        };

      case 'rs1-091':
        return {
          label: 'Dielectric Material', color: p.accent,
          svg: wrap(
            `<rect x="114" y="132" width="372" height="132" rx="14" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
             <circle cx="226" cy="198" r="40" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="5 4" class="prob-anim-pulse"/>` +
            mono(226, 204, '+ + +', p.accent, 18) +
            mono(386, 202, 'Dielectric Body', p.muted, 13) +
            pill(300, 332, revealed ? 'Charge remains confined to region where placed' : 'Charge placed on dielectric → What happens?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 30 })
          )
        };

      case 'rs1-092':
        return {
          label: 'Magnetic Field Lines', color: p.accent,
          svg: wrap(
            `<rect x="190" y="172" width="110" height="60" fill="${p.accentSoft}" stroke="${p.stroke}" stroke-width="2.2"/>
             <rect x="300" y="172" width="110" height="60" fill="${p.sageSoft}" stroke="${p.stroke}" stroke-width="2.2"/>
             <path d="M 190,184 C 76,66 524,66 410,184" fill="none" stroke="${p.stroke}" stroke-width="2" stroke-dasharray="10 6" class="prob-anim-flow"/>
             <path d="M 190,220 C 76,338 524,338 410,220" fill="none" stroke="${p.stroke}" stroke-width="2" stroke-dasharray="10 6" class="prob-anim-flow"/>
             <path d="M 190,196 C 130,118 470,118 410,196" fill="none" stroke="${p.accent}" stroke-width="2.2"/>` +
            txt(245, 209, 'N', p.accent, 20) + txt(355, 209, 'S', p.sage, 20) +
            pill(300, 372, revealed ? 'FALSE → Lines NEVER cross each other' : 'Identify which field-line statement is FALSE', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };

      case 'rs1-093':
        return {
          label: 'SI Unit | Tesla', color: p.sage,
          svg: wrap(
            `<polygon points="158,252 262,158 442,158 338,252" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.4"/>` +
            [228, 276, 324, 372].map(x => arrow(x, 304, x, 98, 'a', 2.2, true, 'prob-anim-flow')).join('') +
            mono(452, 210, 'A = 1 m²', p.sage, 13.5, 'start') +
            pill(300, 74, 'Φ = 1 Weber (Wb)', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 26 }) +
            pill(300, 366, revealed ? '1 Tesla (Wb/m²) = Magnetic Induction (B)' : '1 Tesla = 1 Wb / m²  →  Unit of ?', { fill: p.surface, border: p.stroke, color: p.stroke, size: 12.5, h: 30 })
          )
        };

      case 'rs1-094': {
        const cx = 300, cy = 198, R = 122;
        return {
          label: 'Electrical Machine', color: p.accent,
          svg: wrap(
            `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.2"/>
             <circle cx="${cx}" cy="${cy}" r="74" fill="${p.surface}" stroke="${p.stroke}" stroke-width="1.8"/>
             <line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${p.muted}" stroke-dasharray="5 4"/>
             <line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="${p.muted}" stroke-dasharray="5 4"/>
             <path d="M ${cx},${cy - R} A ${R},${R} 0 0 1 ${cx + R},${cy}" fill="none" stroke="${p.accent}" stroke-width="5.5" class="prob-anim-pulse"/>` +
            txt(cx + 68, cy - 64, 'N', p.accent, 16) + txt(cx - 68, cy - 64, 'S', p.sage, 16) +
            txt(cx - 68, cy + 74, 'N', p.muted, 16) + txt(cx + 68, cy + 74, 'S', p.muted, 16) +
            pill(300, 372, revealed ? 'Pole Pitch = Stator space for 1 Pole' : 'Highlighted stator span | Pole Pitch = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-095':
        return {
          label: revealed ? 'Myriagon (10,000)' : 'Large Polygon', color: p.accent,
          svg: wrap(
            `<rect x="66" y="152" width="90" height="90" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
             <polygon points="296,144 334,162 344,204 318,240 274,240 248,204 258,162" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>
             <circle cx="472" cy="197" r="54" fill="${p.accentSoft}" stroke="${p.accent}" stroke-width="2.6"/>` +
            arrow(172, 197, 232, 197, 'k', 2.2) + arrow(358, 197, 406, 197, 'a', 2.2) +
            mono(111, 272, 'n = 4', p.muted, 12.5) + mono(296, 272, 'n = 7...', p.muted, 12.5) +
            mono(472, 272, 'n = 10,000', p.accent, 13.5) +
            pill(300, 354, revealed ? '10,000-Sided Polygon = Myriagon' : 'Polygon with 10,000 sides = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 30 })
          )
        };

      case 'rs1-096':
        return {
          label: revealed ? 'Cevian' : 'Triangle Segment', color: p.accent,
          svg: wrap(
            `<polygon points="102,324 498,324 268,86" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <line x1="268" y1="86" x2="362" y2="324" stroke="${p.accent}" stroke-width="3.4" class="prob-anim-pulse"/>
             <circle cx="268" cy="86" r="5" fill="${p.accent}"/>
             <circle cx="362" cy="324" r="5" fill="${p.accent}"/>` +
            mono(268, 68, 'Vertex A', p.stroke, 13) +
            mono(362, 348, 'Point D on opposite side', p.accent, 12.5) +
            pill(474, 152, revealed ? 'Cevian' : 'Segment = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 13, h: 28 })
          )
        };

      case 'rs1-097':
        return {
          label: revealed ? 'Force (F = ma)' : 'Newtonian Mechanics', color: p.accent,
          svg: wrap(
            `<line x1="72" y1="268" x2="528" y2="268" stroke="${p.stroke}" stroke-width="2.4"/>
             <rect x="196" y="176" width="132" height="92" rx="9" fill="${p.well}" stroke="${p.stroke}" stroke-width="2.4"/>` +
            txt(262, 228, 'Object (m)', p.stroke, 15) +
            arrow(334, 222, 474, 222, 'a', 3.4, true, 'prob-anim-flow') +
            pill(408, 190, revealed ? 'Force (F)' : 'Influence = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 }) +
            pill(300, 340, 'Capable of producing a change in motion (Δv)', { size: 12, h: 28 })
          )
        };

      case 'rs1-098':
        return {
          label: revealed ? 'Cash Flow | Initial Working Capital' : 'Cash Flow | Startup', color: p.accent,
          svg: cashFlow({
            ticks: [[0, '0 (Startup)', 'above'], [0.35, 'First Sale', 'below'], [0.65, 'Period 2', 'below'], [1, 'Period 3', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 96, label: revealed ? 'Initial Working Capital' : 'Pre-Revenue Fund = ?', color: 'a', anchor: 'start', ox: -10 },
              { frac: 0.35, dir: 'up', len: 64, label: 'Sales', color: 's' },
              { frac: 0.65, dir: 'up', len: 74, label: 'Sales', color: 's' },
              { frac: 1, dir: 'up', len: 82, label: 'Sales', color: 's' }
            ],
            note: 'Amount needed to begin functioning BEFORE sales income arrives'
          })
        };

      case 'rs1-099':
        return {
          label: revealed ? 'Translation of Axes' : 'Coordinate Shift', color: p.accent,
          svg: wrap(
            axes(148, 298, 76, 466, 92, 348, 'x', 'y') +
            `<line x1="202" y1="208" x2="516" y2="208" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 5"/>
             <line x1="292" y1="68" x2="292" y2="338" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="6 5"/>
             <circle cx="292" cy="208" r="5.5" fill="${p.accent}"/>` +
            arrow(148, 298, 286, 212, 's', 2.4, true, 'prob-anim-flow') +
            mono(306, 196, "O'(h, k)", p.accent, 13, 'start') +
            mono(512, 196, "x'", p.accent, 14, 'end') + mono(304, 82, "y'", p.accent, 14, 'start') +
            pill(300, 380, revealed ? 'Translation of Axes (parallel & similarly directed)' : 'Parallel, similarly directed new axes → ?', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5, h: 28 })
          )
        };

      default:
        return null;
    }
  }

  const BUILTIN_SVG_IDS = new Set(
    Array.from({ length: 99 }, (_, i) => `rs1-${String(i + 1).padStart(3, '0')}`)
      .filter(id => !CUSTOM_3D_IDS.has(id))
  );
  const customRenderers = new Map();

  function register(map) {
    if (!map) return;
    Object.entries(map).forEach(([id, fn]) => {
      if (id && typeof fn === 'function') customRenderers.set(id, fn);
    });
  }

  function has3D(prob) {
    return !!(prob && prob.id && CUSTOM_3D_IDS.has(prob.id));
  }

  function has(prob) {
    if (!prob || !prob.id || CUSTOM_3D_IDS.has(prob.id)) return false;
    return customRenderers.has(prob.id) || BUILTIN_SVG_IDS.has(prob.id);
  }

  function render(prob, containerEl, opts = {}) {
    if (!prob || !containerEl) return null;
    const p = getPal();
    const revealed = !!(opts && opts.revealed);
    const customFn = customRenderers.get(prob.id);
    const res = customFn
      ? customFn(p, makeHelpers(prob.id, p), revealed)
      : (buildComputational(prob.id, p, revealed) || buildElements(prob.id, p, revealed));
    if (!res) return null;
    containerEl.innerHTML = res.svg;
    return { label: res.label, color: res.color };
  }

  return {
    register,
    has,
    has3D,
    render,
    start3D: (prob, canvasEl, opts = {}) => EngineProb3D.start(prob && prob.id, canvasEl, !!(opts && opts.revealed)),
    stop3D: () => EngineProb3D.stop(),
    is3DActive: () => EngineProb3D.isActive(),
    toggle3DRotate: () => EngineProb3D.toggleAutoRotate(),
    reset3D: () => EngineProb3D.reset()
  };
})();
