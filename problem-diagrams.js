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
  const CUSTOM_3D_IDS = new Set(['rs1-028', 'rs1-041']);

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
      drawTag('Wedge: θ = 100° · D = 30 cm', cx1, footY, pal.stroke, compact ? 10.5 : 12);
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
          ? '60 mm Cube · 8 Marbles · V_water = 102,902.66 mm³'
          : '60 mm Cube · 8 Marbles (2×2×2) · V_water = ?',
        cx, H - 20, pal.sage, compact ? 10.5 : 12.5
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
          yaw = id === 'rs1-041' ? -0.52 : -0.62;
          pitch = id === 'rs1-041' ? 0.38 : 0.32;
        }
        renderFrame();
        wake();
        const pal = getPal();
        return id === 'rs1-028'
          ? { label: '3D Volume Conservation', color: pal.ochre }
          : { label: '3D Sphere Packing', color: pal.sage };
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
        yaw = currentId === 'rs1-041' ? -0.52 : -0.62;
        pitch = currentId === 'rs1-041' ? 0.38 : 0.32;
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

    const mono = (x, y, text, color = p.muted, size = 12.5, anchor = 'middle', weight = 700) =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace">${text}</text>`;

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
      const w = Math.max(opts.minW || 0, Math.ceil(String(text).length * sz * 0.64) + 28);
      const h = opts.h || 32;
      const fill = opts.fill || p.well;
      const border = opts.border || p.grid;
      const col = opts.color || p.stroke;
      return `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${border}" stroke-width="1.5"/>`
        + mono(cx, cy + 4.5, text, col, sz);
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
      (cfg.ticks || []).forEach(([frac, lbl, pos = 'below']) => {
        const x = xL + frac * (xR - xL);
        inner += `<line x1="${x.toFixed(1)}" y1="${y0 - 5}" x2="${x.toFixed(1)}" y2="${y0 + 5}" stroke="${p.stroke}" stroke-width="1.6"/>`;
        const ly = pos === 'above' ? y0 - 14 : y0 + 21;
        inner += mono(x, ly, lbl, p.muted, 11.5);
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
        inner += pill(300, 382, 'n = 4 values · Square → Mean → Root', { size: 11.5, h: 28 });
        return { label: 'Statistics · RMS', color: p.accent, svg: wrap(inner) };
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
            pill(345, 96, 'f(x) = x³ + x⁵ + sin x', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 }) +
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
          label: 'Cash Flow · Amortization', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below'], [0.16, '1', 'above'], [0.32, '2', 'above'], [0.55, '...', 'above'], [0.84, '119', 'above'], [1, '120 mo', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 102, label: 'P = P50,000', color: 's', anchor: 'start', ox: -14 },
              { frac: 0.16, dir: 'down', len: 62, color: 'a' },
              { frac: 0.32, dir: 'down', len: 62, color: 'a' },
              { frac: 0.84, dir: 'down', len: 62, color: 'a' },
              { frac: 1, dir: 'down', len: 62, label: revealed ? 'A = P551.10/mo' : 'A = ? / mo', color: 'a', anchor: 'end', ox: 14 }
            ],
            note: '6% compounded annually · 10 years (120 monthly payments)'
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
            pill(410, 86, 'y = 5 sin(4x) · B = 4', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 }) +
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
          label: 'Cash Flow · Present Worth', color: p.sage,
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
          + pill(300, 326, revealed ? 'n = 11 → 277,200 permutations' : 'n = 11 letters · Distinct Permutations = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 32 });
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
            pill(390, 92, '9x² + 18xy + 9y² − 16x² = 0', { fill: p.surface, border: p.grid, color: p.stroke, size: 11.5, h: 28 }) +
            pill(300, 382, revealed ? 'First Derivative dy/dx = 1/3' : 'Find First Derivative dy/dx = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12.5, h: 28 })
          )
        };
      }

      case 'rs1-010':
        return {
          label: 'Cash Flow · Simple Interest', color: p.sage,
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
          label: 'Probability · Without Replacement', color: p.accent,
          svg: wrap(
            `<rect x="54" y="132" width="204" height="128" rx="14" fill="${p.well}" stroke="${p.stroke}" stroke-width="2"/>` +
            balls +
            mono(156, 284, '4 White · 5 Red (9 total)', p.muted, 12) +
            arrow(264, 196, 310, 196, 'k', 2.2) +
            box(316, 162, 108, 68, '1st: W', { sub: revealed ? '4 / 9' : 'pick 1' }) +
            arrow(428, 196, 456, 196, 'a', 2.2) +
            box(462, 162, 108, 68, '2nd: W', { border: p.accent, fill: p.accentSoft, color: p.accent, sub: revealed ? '3 / 8' : 'pick 2' }) +
            pill(300, 355, revealed ? 'P(Both White) = 1/6 ≈ 0.16667' : 'Drawn without replacement · P(W, W) = ?', { size: 12, h: 30 })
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
            pill(300, 378, revealed ? 'Opposite at 3:49.09' : 'Between 3:00 & 4:00 · Opposite (180°) · Time = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-014':
        return {
          label: '2D Geometry · Grazing Area', color: p.accent,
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
            pill(300, 92, 'r = 25.4 cm · v = 10 m/s · μ = 1.131×10⁻² Pa·s', { size: 11.5, h: 28 }) +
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
            pill(300, 358, revealed ? 'Odd one out: C (cos³x − sin³x)' : 'Which identity does NOT match the other three?', { size: 12, h: 28 })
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
        return { label: 'Statistics · Median', color: p.accent, svg: wrap(inner) };
      }

      case 'rs1-018':
        return {
          label: 'Permutations', color: p.accent,
          svg: wrap(
            pill(300, 92, 'Available Letters: { x, y, z } · Pick 2 (Order Matters)', { size: 12, h: 28 }) +
            box(76, 166, 134, 76, 'Slot 1', { sub: '3 choices', border: p.accent, fill: p.accentSoft, color: p.accent }) +
            txt(245, 210, '×', p.stroke, 26) +
            box(280, 166, 134, 76, 'Slot 2', { sub: '2 remaining', border: p.sage, fill: p.sageSoft, color: p.sage }) +
            txt(448, 210, '=', p.stroke, 26) +
            box(476, 166, 84, 76, revealed ? '6' : '?', { fill: p.well, size: 22 }) +
            pill(300, 326, 'Ordered pairs: xy ≠ yx  →  ₃P₂', { size: 12, h: 28 })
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
          label: 'Kinematics · v–t Graph', color: p.accent,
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
          label: 'Cash Flow · Simple Rate', color: p.sage,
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
          label: 'Cash Flow · Continuous', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'above'], [0.5, '2.5 yr', 'below'], [1, '5 yr', 'below']],
            arrows: [
              { frac: 0, dir: 'down', len: 88, label: revealed ? 'P = P13,406.40' : 'P = ?', color: 'a', anchor: 'start', ox: -10 },
              { frac: 1, dir: 'up', len: 106, label: 'F = P20,000', color: 's', anchor: 'end', ox: 10 }
            ],
            arcs: [{ from: 0.96, to: 0.04, side: 'top', label: '8% compounded continuously (e⁻ʳᵗ)', color: 'a' }],
            note: 'Continuous compounding: P = F · e^(−rt)'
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
        const sx = x => 148 + x * 155, sy = y => 214 - y * 34;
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
            axes(148, 214, 96, 515, 62, 368) +
            curve(x => [x, 2 * x], 0, 2, 20, sx, sy, p.sage, 2.5) +
            curve(x => [x, x * x], 0, 2, 40, sx, sy, p.accent, 2.5) +
            `<ellipse cx="${sx(1.2)}" cy="214" rx="15" ry="${(2.4 * 34).toFixed(1)}" fill="none" stroke="${p.stroke}" stroke-width="1.6" stroke-dasharray="4 4" class="prob-anim-flow"/>
             <ellipse cx="${sx(1.2)}" cy="214" rx="8" ry="${(1.44 * 34).toFixed(1)}" fill="none" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="4 4"/>` +
            mono(sx(2) + 12, sy(4) + 4, '(2, 4)', p.stroke, 12.5, 'start') +
            mono(244, 126, 'y = 2x', p.sage, 13) +
            mono(374, 174, 'y = x²', p.accent, 13) +
            pill(428, 344, revealed ? 'V = 64π / 15' : 'Rotate about x-axis · V = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 })
          )
        };
      }

      case 'rs1-026':
        return {
          label: 'Related Rates · Beacon', color: p.accent,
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
            pill(220, 354, 'Beacon · 1 rev/s (2π rad/s)', { size: 12, h: 28 })
          )
        };

      case 'rs1-027': {
        const cx = 300, cy = 204, rx = 182, ry = 122;
        const rw = rx * Math.SQRT2, rh = ry * Math.SQRT2;
        return {
          label: 'Optimization · Ellipse', color: p.accent,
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
          label: '3D Optimization · Open Box', color: p.accent,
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
          label: 'Cash Flow · Installment', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below'], [0.18, '1', 'above'], [0.36, '2', 'above'], [0.60, '...', 'above'], [0.82, '9', 'above'], [1, '10', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 100, label: 'Balance P = P7,000', color: 's', sub: '(P9,000 − P2,000 DP)', anchor: 'start', ox: -10 },
              { frac: 0.18, dir: 'down', len: 62, color: 'a' },
              { frac: 0.36, dir: 'down', len: 62, color: 'a' },
              { frac: 0.82, dir: 'down', len: 62, color: 'a' },
              { frac: 1, dir: 'down', len: 62, label: revealed ? 'A = P863' : 'A = ?', color: 'a', anchor: 'end', ox: 10 }
            ],
            note: '8% semi-annual · 5 yrs → i = 4%, n = 10 payments'
          })
        };

      case 'rs1-031':
        return {
          label: 'Cash Flow · Payback', color: p.sage,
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
            pill(300, 358, revealed ? 'P(Spade ∪ Face) = 22/52 = 42.31%' : '52-card deck · P(Spade or Face) = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 30 })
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
            pill(sx(0.06) + 92, sy(420) - 4, '1: 0.06 m³, 147°C', { fill: p.surface, border: p.grid, color: p.stroke, size: 11.5, h: 26 }) +
            pill(sx(0.21) - 86, sy(294) - 24, '2: 0.21 m³, 21°C', { fill: p.surface, border: p.accent, color: p.accent, size: 11.5, h: 26 }) +
            pill(300, 386, revealed ? 'Polytropic index n = 1.285' : 'PVⁿ = C · Find index n = ? (convert °C → K)', { size: 11.5, h: 28 })
          )
        };
      }

      case 'rs1-034':
        return {
          label: 'Cash Flow · Equation of Value', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below'], [0.35, 'Yr 3', 'below'], [0.70, 'Focal Yr 6', 'above'], [1, 'Yr 8', 'below']],
            arrows: [
              { frac: 0.35, dir: 'up', len: 76, label: 'P500', color: 'k' },
              { frac: 0.70, dir: 'down', len: 94, label: revealed ? 'X = P1,360.68' : 'X = ?', color: 'a' },
              { frac: 1, dir: 'up', len: 96, label: 'P800', color: 's', anchor: 'end', ox: 10 }
            ],
            arcs: [
              { from: 0.36, to: 0.69, side: 'top', label: '+6 periods', color: 's' },
              { from: 0.99, to: 0.71, side: 'top', label: '−4 periods', color: 'a' }
            ],
            note: '14% compounded semi-annually (i = 7% / period)'
          })
        };

      case 'rs1-035': {
        if (revealed) {
          const ox = 300, oy = 204, sc = 42;
          return {
            label: 'Conic · Hyperbola', color: p.accent,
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
            box(58, 126, 210, 88, 'x² + y² − 6x = 0', { sub: 'Given: Circle', border: p.sage, fill: p.sageSoft, color: p.sage }) +
            box(332, 126, 210, 88, '3xy = 7', { sub: 'Classify conic = ?', border: p.accent, fill: p.accentSoft, color: p.accent, size: 17 }) +
            pill(300, 294, 'General form: Ax² + Bxy + Cy² + Dx + Ey + F = 0', { size: 11.5, h: 30 }) +
            pill(300, 344, 'Check discriminant  Δ = B² − 4AC', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 30 })
          )
        };
      }

      case 'rs1-036':
        return {
          label: 'Cash Flow · Bank Discount', color: p.ochre,
          svg: cashFlow({
            ticks: [[0, 't = 0', 'below'], [1, 't = 1 yr', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 88, label: 'Cash P = P1,850', color: 's', anchor: 'start', ox: -10 },
              { frac: 1, dir: 'down', len: 102, label: 'Repay F = P2,000', color: 'a', anchor: 'end', ox: 10 }
            ],
            arcs: [{ from: 0.96, to: 0.04, side: 'top', label: revealed ? 'Discount d = 7.50%' : 'Discount rate d = ?', color: 'a' }],
            note: 'Discount D = F − P deducted upfront · d = D / F'
          })
        };

      case 'rs1-037':
        return {
          label: 'Cash Flow · Cash Price', color: p.sage,
          svg: cashFlow({
            ticks: [[0, '0', 'below'], [0.20, '1', 'above'], [0.40, '2', 'above'], [0.66, '...', 'above'], [1, '60 mo', 'above']],
            arrows: [
              { frac: 0, dir: 'up', len: 104, label: revealed ? 'CP = P264,775.19' : 'Cash Price = ?', color: 's', dashed: true, anchor: 'start', ox: -10 },
              { frac: 0, dir: 'down', len: 74, label: 'DP = P40,000', color: 'a', anchor: 'start', ox: -10 },
              { frac: 0.20, dir: 'down', len: 52, color: 'k' },
              { frac: 0.40, dir: 'down', len: 52, color: 'k' },
              { frac: 1, dir: 'down', len: 52, label: 'P5,000/mo', color: 'k', anchor: 'end', ox: 10 }
            ],
            note: '12% compounded monthly · 5 yrs → i = 1%, n = 60'
          })
        };

      case 'rs1-038':
        return {
          label: 'Escribed Circle', color: p.accent,
          svg: wrap(
            `<line x1="72" y1="204" x2="508" y2="74" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
             <line x1="72" y1="204" x2="508" y2="334" stroke="${p.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
             <polygon points="72,204 240,154 252,258" fill="url(#${hid})" stroke="${p.stroke}" stroke-width="2.4" stroke-linejoin="round"/>
             <circle cx="354" cy="204" r="94" fill="${p.sageSoft}" stroke="${p.sage}" stroke-width="2.8" class="prob-anim-pulse"/>
             <line x1="354" y1="204" x2="246" y2="204" stroke="${p.accent}" stroke-width="2.6"/>
             <circle cx="354" cy="204" r="4.5" fill="${p.accent}"/>` +
            mono(146, 162, 'a = 30', p.stroke, 12.5) +
            mono(148, 254, 'c = 40', p.stroke, 12.5) +
            mono(222, 214, 'b=35', p.accent, 12, 'end') +
            mono(302, 194, 'r_b', p.accent, 13.5) +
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
          + pill(300, 74, '+5% each tier · L5 → L2 reduction = P3,000/mo', { size: 11.5, h: 28 })
          + pill(300, 382, revealed ? 'Present Salary (L5) = P22,032.50/mo' : 'Present Salary (L5) = ?', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 28 });
        return { label: 'Cash Flow · Salary Tiers', color: p.accent, svg: wrap(inner) };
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
            curve(t => [t, vfn(t)], 0.24, 0.62, 50, sx, sy, p.accent, 2.7) +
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
          label: 'Two Towers · Elevation', color: p.accent,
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
            pill(sx(1) + 72, sy(4) - 22, 'P(1, 4)', { fill: p.surface, border: p.accent, color: p.accent, size: 12, h: 26 }) +
            pill(300, 386, revealed ? 'Tangent: 5x − 8y + 27 = 0' : '3x² − 2y² + 4x + 25 = 0 · Tangent at P(1, 4) = ?', { size: 11.5, h: 28 })
          )
        };
      }

      default:
        return null;
    }
  }

  // ==================== ELEMENTS & THEORIES DIAGRAMS (#46–#99 — STEP 3 REWORK NEXT) ====================
  function buildElements(id, p) {
    const h = makeHelpers(id, p);
    const { hid, wrap, txt, mono, math, box, arrow, axes, curve, cashFlow } = h;
    switch (id) {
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


      default:
        return null;
    }
  }

  function has3D(prob) {
    return !!(prob && prob.id && CUSTOM_3D_IDS.has(prob.id));
  }

  function has(prob) {
    if (!prob || !prob.id) return false;
    if (prob.id === 'rs1-100' || CUSTOM_3D_IDS.has(prob.id)) return false;
    return /^rs1-(0[0-9]{2})$/.test(prob.id);
  }

  function render(prob, containerEl, opts = {}) {
    if (!prob || !containerEl) return null;
    const p = getPal();
    const revealed = !!(opts && opts.revealed);
    const res = buildComputational(prob.id, p, revealed) || buildElements(prob.id, p, revealed);
    if (!res) return null;
    containerEl.innerHTML = res.svg;
    return { label: res.label, color: res.color };
  }

  return {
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
