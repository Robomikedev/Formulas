window.Studio3D = (() => {
  const LOC = (typeof window !== 'undefined' && window.location) ? window.location : null;
  const IS_DEV_HOST = !!(LOC && (LOC.protocol === 'http:' || LOC.protocol === 'https:') && (
    LOC.hostname === 'localhost' ||
    LOC.hostname === '127.0.0.1' ||
    LOC.hostname === '[::1]'
  ));

  const COLORS = [
    { id: 'stroke', label: 'Ink' },
    { id: 'accent', label: 'Terracotta' },
    { id: 'sage',   label: 'Sage' },
    { id: 'ochre',  label: 'Ochre' },
    { id: 'muted',  label: 'Muted' }
  ];

  const QUICK_SYMS = ['θ', 'φ', 'π', '°', '²', '³', '₁', '₂', '±', '√', 'Δ'];

  const ADD_TEMPLATES = {
    sphere:     () => ({ type: 'sphere', x: 0, y: 0, z: 0, r: 1.1, color: 'stroke', fillOpacity: 0.10 }),
    hemisphere: () => ({ type: 'hemisphere', x: 0, y: 0, z: -0.2, r: 1.1, color: 'stroke', fillOpacity: 0.10 }),
    cylinder:   () => ({ type: 'cylinder', x: 0, y: 0, z: 0, r: 0.85, h: 1.6, color: 'stroke', fillOpacity: 0.08 }),
    cone:       () => ({ type: 'cone', x: 0, y: 0, z: 0, r: 0.95, h: 1.8, color: 'stroke', fillOpacity: 0.08 }),
    frustum:    () => ({ type: 'frustum', x: 0, y: 0, z: 0, R: 1.05, r: 0.55, h: 1.5, color: 'stroke', fillOpacity: 0.09 }),
    box:        () => ({ type: 'box', x: 0, y: 0, z: 0, w: 1.4, d: 1.2, h: 1.2, color: 'stroke', fillOpacity: 0.08 }),
    pyramid:    () => ({ type: 'pyramid', x: 0, y: 0, z: 0, r: 1.1, h: 1.6, sides: 4, color: 'stroke', fillOpacity: 0.08 }),
    torus:      () => ({ type: 'torus', x: 0, y: 0, z: 0, R: 1.0, r: 0.32, color: 'stroke', fillOpacity: 0.08 }),
    ring:       () => ({ type: 'ring', x: 0, y: 0, z: 0, r: 0.9, axis: 'z', color: 'accent', strokeWidth: 2.1, fillOpacity: 0.12 }),
    line:       () => ({ type: 'line', x1: 0, y1: 0, z1: 0, x2: 1.1, y2: 0, z2: 0, color: 'accent', strokeWidth: 2.3, arrow: 'none', dashed: false }),
    label:      () => ({ type: 'label', x: 0.6, y: 0, z: 0.25, text: 'r', color: 'accent', size: 21 })
  };

  let initialized = false;
  let serverOnline = false;
  let activeSlide = null;
  let scene = null;
  let selectedId = null;
  let viewYaw = -0.95;
  let viewPitch = 0.36;
  let showEditorAxes = true;
  let showEditorGrid = true;
  let previewDark = false;
  let undoStack = [];
  let redoStack = [];
  let drag = null;
  let inlineEditor = null;

  let modalEl, closeBtn, titleEl, subEl, readonlyBanner, statusEl, angleEl;
  let viewportEl, canvasEl, objListEl, objCountEl, propBodyEl;
  let fileMenuBtn, fileMenuDrop, undoBtn, redoBtn;
  let axesBtn, gridBtn, themeBtn, setDefaultCamBtn, revertBtn, copyJsonBtn, saveBtn;
  let camZoomInput, camSpeedInput, slideAxesChk;

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const r2 = (v) => Math.round((Number(v) || 0) * 100) / 100;

  function setStatus(msg, tone = 'muted') {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    statusEl.dataset.tone = tone;
  }

  function closeFileMenu() {
    if (fileMenuDrop) fileMenuDrop.classList.add('hidden');
  }

  function pushUndo() {
    if (!scene) return;
    undoStack.push(JSON.stringify(scene));
    if (undoStack.length > 60) undoStack.shift();
    redoStack = [];
    syncToolbar();
  }

  function undo() {
    closeInlineEdit(false);
    if (!undoStack.length) return;
    redoStack.push(JSON.stringify(scene));
    scene = JSON.parse(undoStack.pop());
    if (selectedId && !scene.objects.some(o => o.id === selectedId)) selectedId = scene.objects[0]?.id || null;
    syncCameraInputs();
    renderAll();
    setStatus('Unsaved', 'muted');
  }

  function redo() {
    closeInlineEdit(false);
    if (!redoStack.length) return;
    undoStack.push(JSON.stringify(scene));
    scene = JSON.parse(redoStack.pop());
    if (selectedId && !scene.objects.some(o => o.id === selectedId)) selectedId = scene.objects[0]?.id || null;
    syncCameraInputs();
    renderAll();
    setStatus('Unsaved', 'muted');
  }

  // Matches Scene3D.makeCamera projection for direct viewport click-to-select & inline label placement
  function projectPt(x, y, z) {
    if (!canvasEl || !scene) return null;
    const rect = canvasEl.getBoundingClientRect ? canvasEl.getBoundingClientRect() : null;
    const w = Math.max(120, (rect && rect.width) || 500);
    const h = Math.max(100, (rect && rect.height) || 380);
    const cy = Math.cos(viewYaw), sy = Math.sin(viewYaw);
    const cp = Math.cos(viewPitch), sp = Math.sin(viewPitch);
    const rx = x * (-sy) + y * cy;
    const ux = x * (-sp * cy) + y * (-sp * sy) + z * cp;
    const dp = x * (cp * cy) + y * (cp * sy) + z * sp;
    const scale = Math.min(w, h) * 0.23 * Math.max(0.35, Math.min(2.6, Number(scene.camera?.zoom) || 1));
    const persp = 7.4 / Math.max(1.2, 7.4 - dp);
    return { x: w * 0.5 + rx * scale * persp, y: h * 0.52 - ux * scale * persp };
  }

  function pickObject3D(e) {
    if (!canvasEl || !scene) return null;
    const rect = canvasEl.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    let best = null, bestDist = 34;

    // Labels & lines first for crisp picking
    for (const obj of scene.objects) {
      let d = Infinity;
      if (obj.type === 'label') {
        const p = projectPt(Number(obj.x) || 0, Number(obj.y) || 0, Number(obj.z) || 0);
        if (p) d = Math.hypot(px - p.x, py - p.y) - 6;
      } else if (obj.type === 'line') {
        const p1 = projectPt(Number(obj.x1) || 0, Number(obj.y1) || 0, Number(obj.z1) || 0);
        const p2 = projectPt(Number(obj.x2) || 0, Number(obj.y2) || 0, Number(obj.z2) || 0);
        if (p1 && p2) {
          const vx = p2.x - p1.x, vy = p2.y - p1.y;
          const l2 = vx * vx + vy * vy || 1;
          const t = Math.max(0, Math.min(1, ((px - p1.x) * vx + (py - p1.y) * vy) / l2));
          d = Math.hypot(px - (p1.x + t * vx), py - (p1.y + t * vy));
        }
      } else {
        const p = projectPt(Number(obj.x) || 0, Number(obj.y) || 0, Number(obj.z) || 0);
        if (p) d = Math.hypot(px - p.x, py - p.y) + 8;
      }
      if (d < bestDist) { bestDist = d; best = obj; }
    }
    return best;
  }

  function renderPreview() {
    if (!canvasEl || !scene || !window.Scene3D) return;
    window.Scene3D.renderSceneToCanvas(canvasEl, scene, {
      yaw: viewYaw,
      pitch: viewPitch,
      zoom: scene.camera?.zoom ?? 1.0,
      dark: previewDark,
      fillBg: true,
      showAxes: showEditorAxes,
      showGrid: showEditorGrid,
      selectedId,
      slideId: activeSlide ? activeSlide.id : ''
    });
    if (angleEl) {
      const yd = Math.round(((viewYaw * 180 / Math.PI) % 360 + 360) % 360);
      const pd = Math.round(viewPitch * 180 / Math.PI);
      angleEl.textContent = `${yd}° · ${pd}° · ${Math.round((scene.camera?.zoom ?? 1) * 100)}%`;
    }
  }

  function syncCameraInputs() {
    if (!scene) return;
    if (camZoomInput) camZoomInput.value = String(r2(scene.camera?.zoom ?? 1.0));
    if (camSpeedInput) camSpeedInput.value = String(r2(scene.camera?.autoRotateSpeed ?? 0.35));
    if (slideAxesChk) slideAxesChk.checked = !!scene.showAxes;
  }

  function syncToolbar() {
    const readonly = !serverOnline;
    if (modalEl) {
      modalEl.classList.toggle('is-readonly', readonly);
      modalEl.querySelectorAll('.studio-edit-surface').forEach((el) => { el.inert = readonly; });
    }
    if (readonlyBanner) readonlyBanner.classList.toggle('hidden', !readonly);
    if (axesBtn) axesBtn.classList.toggle('is-active', showEditorAxes);
    if (gridBtn) gridBtn.classList.toggle('is-active', showEditorGrid);
    if (themeBtn) themeBtn.classList.toggle('is-active', previewDark);
    if (undoBtn) undoBtn.disabled = readonly || undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = readonly || redoStack.length === 0;
    if (revertBtn) {
      const hasOv = !!(activeSlide && window.Scene3D && window.Scene3D.hasOverride(activeSlide.id));
      revertBtn.classList.toggle('hidden', !hasOv);
      revertBtn.disabled = readonly || !hasOv;
    }
    if (saveBtn) saveBtn.disabled = readonly;
  }

  async function probeServer() {
    if (!IS_DEV_HOST || typeof fetch !== 'function') {
      serverOnline = false;
      syncToolbar();
      return false;
    }
    try {
      const res = await fetch('/__local/ping', { cache: 'no-store' });
      const data = res && res.ok ? await res.json().catch(() => null) : null;
      serverOnline = !!(data && data.ok === true);
    } catch (e) {
      serverOnline = false;
    }
    syncToolbar();
    return serverOnline;
  }

  // ==================== ON-VIEWPORT INLINE LABEL EDIT ====================
  function onDocDown3d(e) {
    if (!inlineEditor) return;
    if (inlineEditor.wrap.contains(e.target)) return;
    closeInlineEdit(true);
  }

  function closeInlineEdit(save) {
    if (!inlineEditor) return;
    const cur = inlineEditor;
    inlineEditor = null;
    document.removeEventListener('pointerdown', onDocDown3d, true);
    const val = cur.inp.value.trim();
    cur.wrap.remove();
    if (save && val && val !== cur.origText) {
      pushUndo();
      cur.obj.text = val;
      renderAll();
      setStatus('Unsaved', 'muted');
    }
  }

  function openInlineLabelEdit(obj) {
    if (!obj || obj.type !== 'label' || !viewportEl) return;
    closeInlineEdit(true);
    const p = projectPt(Number(obj.x) || 0, Number(obj.y) || 0, Number(obj.z) || 0);
    const vr = viewportEl.getBoundingClientRect();
    const bw = 170;
    const lx = p ? p.x : vr.width / 2;
    const ly = p ? p.y : vr.height / 2;

    const wrap = document.createElement('div');
    wrap.className = 'studio2d-inline-wrap';
    wrap.style.left = `${Math.max(8, Math.min(vr.width - bw - 8, lx - bw / 2))}px`;
    wrap.style.top = `${Math.max(8, Math.min(vr.height - 76, ly - 18))}px`;
    wrap.style.width = `${bw}px`;

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.value = obj.text || '';
    inp.className = 'studio2d-inline-input';

    const syms = document.createElement('div');
    syms.className = 'studio2d-inline-syms';
    syms.innerHTML = QUICK_SYMS.map(s => `<button type="button" data-s3="${s}" tabindex="-1">${s}</button>`).join('');

    wrap.appendChild(inp);
    wrap.appendChild(syms);
    wrap.addEventListener('pointerdown', (e) => e.stopPropagation());

    syms.querySelectorAll('[data-s3]').forEach(btn => {
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => {
        const s = inp.selectionStart ?? inp.value.length;
        const en = inp.selectionEnd ?? inp.value.length;
        inp.value = inp.value.slice(0, s) + btn.getAttribute('data-s3') + inp.value.slice(en);
        inp.focus();
        inp.setSelectionRange(s + btn.getAttribute('data-s3').length, s + btn.getAttribute('data-s3').length);
      });
    });

    inp.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') { e.preventDefault(); closeInlineEdit(true); }
      else if (e.key === 'Escape') { e.preventDefault(); closeInlineEdit(false); }
    });

    inlineEditor = { wrap, inp, obj, origText: obj.text || '' };
    viewportEl.appendChild(wrap);
    setTimeout(() => {
      if (!inlineEditor || inlineEditor.inp !== inp) return;
      document.addEventListener('pointerdown', onDocDown3d, true);
      inp.focus();
      inp.select();
    }, 0);
  }

  // ==================== OBJECT ACTIONS ====================
  function addObject(type) {
    if (!serverOnline || !scene || !ADD_TEMPLATES[type]) return;
    pushUndo();
    const item = Object.assign({ id: `o-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}` }, ADD_TEMPLATES[type]());
    // Gently offset if an existing solid already sits at exact (0,0,0) so the new shape is immediately visible
    if (item.type !== 'line' && item.type !== 'label') {
      const overlap = scene.objects.some(o => o.type !== 'line' && o.type !== 'label' && Math.hypot((o.x || 0) - item.x, (o.y || 0) - item.y, (o.z || 0) - item.z) < 0.05);
      if (overlap) item.x = r2((item.x || 0) + 0.6);
    }
    scene.objects.push(item);
    selectedId = item.id;
    renderAll();
    setStatus(`Added ${type}`, 'muted');
    if (type === 'label') openInlineLabelEdit(item);
  }

  function duplicateSelected() {
    if (!serverOnline || !scene || !selectedId) return;
    const orig = scene.objects.find(o => o.id === selectedId);
    if (!orig) return;
    pushUndo();
    const copy = clone(orig);
    copy.id = `o-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
    if (copy.type === 'line') { copy.x1 = r2((copy.x1 || 0) + 0.25); copy.x2 = r2((copy.x2 || 0) + 0.25); }
    else { copy.x = r2((copy.x || 0) + 0.25); }
    scene.objects.push(copy);
    selectedId = copy.id;
    renderAll();
    setStatus('Unsaved', 'muted');
  }

  function deleteSelected() {
    if (!serverOnline || !scene || !selectedId) return;
    closeInlineEdit(false);
    pushUndo();
    scene.objects = scene.objects.filter(o => o.id !== selectedId);
    selectedId = scene.objects[0]?.id || null;
    renderAll();
    setStatus('Unsaved', 'muted');
  }

  function nudgeSelected(dx, dy, dz) {
    if (!serverOnline || !scene || !selectedId) return;
    const obj = scene.objects.find(o => o.id === selectedId);
    if (!obj) return;
    pushUndo();
    if (obj.type === 'line') {
      obj.x1 = r2((obj.x1 || 0) + dx); obj.y1 = r2((obj.y1 || 0) + dy); obj.z1 = r2((obj.z1 || 0) + dz);
      obj.x2 = r2((obj.x2 || 0) + dx); obj.y2 = r2((obj.y2 || 0) + dy); obj.z2 = r2((obj.z2 || 0) + dz);
    } else {
      obj.x = r2((obj.x || 0) + dx); obj.y = r2((obj.y || 0) + dy); obj.z = r2((obj.z || 0) + dz);
    }
    renderAll();
    setStatus('Unsaved', 'muted');
  }

  function setCameraPreset(p) {
    if (p === 'iso')   { viewYaw = -0.95; viewPitch = 0.36; }
    if (p === 'front') { viewYaw = -Math.PI / 2; viewPitch = 0; }
    if (p === 'side')  { viewYaw = 0; viewPitch = 0; }
    if (p === 'top')   { viewYaw = -Math.PI / 2; viewPitch = 1.42; }
    renderPreview();
  }

  // ==================== COMPACT OBJECTS LIST & INSPECTOR ====================
  function renderObjectList() {
    if (objCountEl && scene) objCountEl.textContent = String(scene.objects.length);
    if (!objListEl || !scene) return;
    objListEl.innerHTML = scene.objects.map((o, idx) => {
      const active = o.id === selectedId;
      const lbl = o.type === 'label' ? `"${o.text || ''}"` : `${o.type} ${idx + 1}`;
      return `
        <button type="button" data-obj-id="${o.id}" class="studio-layer-row ${active ? 'is-active' : ''}">
          <span class="truncate">${lbl}</span>
          <span class="text-[10px] font-mono opacity-55 shrink-0">${o.type}</span>
        </button>
      `;
    }).join('');

    objListEl.querySelectorAll('[data-obj-id]').forEach(row => {
      row.addEventListener('click', () => {
        selectedId = row.getAttribute('data-obj-id');
        renderAll();
      });
      row.addEventListener('dblclick', () => {
        const obj = scene.objects.find(o => o.id === row.getAttribute('data-obj-id'));
        if (obj && obj.type === 'label') openInlineLabelEdit(obj);
      });
    });
  }

  function nf(key, lbl, val, step = 0.1) {
    return `
      <div class="studio-num-field">
        <span>${lbl}</span>
        <input type="number" step="${step}" data-prop="${key}" value="${r2(val ?? 0)}" />
      </div>
    `;
  }

  function renderInspector() {
    if (!propBodyEl || !scene) return;
    const obj = scene.objects.find(o => o.id === selectedId);
    if (!obj) {
      propBodyEl.innerHTML = '';
      propBodyEl.classList.add('hidden');
      return;
    }
    propBodyEl.classList.remove('hidden');

    let fields = '';
    if (obj.type === 'line') {
      fields = `
        <div class="grid grid-cols-3 gap-1">${nf('x1','X1',obj.x1)}${nf('y1','Y1',obj.y1)}${nf('z1','Z1',obj.z1)}${nf('x2','X2',obj.x2)}${nf('y2','Y2',obj.y2)}${nf('z2','Z2',obj.z2)}</div>
        <div class="flex items-center gap-1">
          <div class="grid grid-cols-3 gap-1 flex-1">
            ${[['none','—'],['end','→'],['both','↔']].map(([k, lbl]) =>
              `<button type="button" data-3d-arr="${k}" class="alt-tab h-6 font-mono text-[11px] ${(obj.arrow || 'none') === k ? 'is-active' : ''}">${lbl}</button>`
            ).join('')}
          </div>
          <div class="w-16">${nf('strokeWidth','W',obj.strokeWidth ?? 2.2, 0.2)}</div>
        </div>
      `;
    } else {
      const dims = [];
      if (obj.type === 'box') dims.push(nf('w','W',obj.w), nf('d','D',obj.d), nf('h','H',obj.h));
      else if (obj.type === 'cylinder' || obj.type === 'cone') dims.push(nf('r','R',obj.r), nf('h','H',obj.h));
      else if (obj.type === 'frustum') dims.push(nf('R','R',obj.R), nf('r','r',obj.r), nf('h','H',obj.h));
      else if (obj.type === 'pyramid') dims.push(nf('r','R',obj.r), nf('h','H',obj.h), nf('sides','N',obj.sides ?? 4, 1));
      else if (obj.type === 'sphere' || obj.type === 'hemisphere') dims.push(nf('r','R',obj.r));
      else if (obj.type === 'torus') dims.push(nf('R','R',obj.R), nf('r','r',obj.r));
      else if (obj.type === 'ring') dims.push(nf('r','R',obj.r));
      else if (obj.type === 'label') dims.push(nf('size','Px',obj.size ?? 21, 1));

      fields = `
        <div class="grid grid-cols-3 gap-1">${nf('x','X',obj.x)}${nf('y','Y',obj.y)}${nf('z','Z',obj.z)}</div>
        ${dims.length ? `<div class="grid ${dims.length === 1 ? 'grid-cols-1' : dims.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-1">${dims.join('')}</div>` : ''}
        ${obj.type === 'ring' ? `
          <div class="grid grid-cols-3 gap-1">
            ${[['z','XY'],['x','YZ'],['y','XZ']].map(([k, lbl]) =>
              `<button type="button" data-3d-axis="${k}" class="alt-tab h-6 font-mono text-[10px] ${(obj.axis || 'z') === k ? 'is-active' : ''}">${lbl}</button>`
            ).join('')}
          </div>
        ` : ''}
      `;
    }

    const swatches = COLORS.map(c =>
      `<button type="button" data-swatch="${c.id}" class="studio-swatch swatch-${c.id} ${(obj.color || 'stroke') === c.id ? 'is-active' : ''}" title="${c.label}"></button>`
    ).join('');

    const headLbl = obj.type === 'label' ? `"${obj.text || ''}"` : obj.type;
    propBodyEl.innerHTML = `
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-1">
          <span class="text-[11px] font-bold uppercase tracking-wide truncate">${headLbl}</span>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" id="st3dDupBtn" class="studio-icon-sm" title="Duplicate (Ctrl+D)"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>
            <button type="button" id="st3dDelBtn" class="studio-icon-sm is-danger" title="Delete (Del)"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button>
          </div>
        </div>
        <div class="flex items-center justify-between gap-1">
          <div class="flex items-center gap-1.5">${swatches}</div>
          ${obj.type !== 'label' ? `<button type="button" id="st3dDashBtn" class="alt-tab h-6 px-2 font-mono text-[10px] ${obj.dashed ? 'is-active' : ''}" title="Dashed">- -</button>` : ''}
        </div>
        ${fields}
        <div class="grid grid-cols-2 gap-1">
          ${obj.type !== 'label' ? nf('fillOpacity','Fill',obj.fillOpacity ?? 0.08, 0.02) : '<div></div>'}
          <div class="studio-num-field"><span>Var</span><input type="text" data-prop="varKey" value="${String(obj.varKey || '').replace(/"/g, '&quot;')}" /></div>
        </div>
      </div>
    `;

    propBodyEl.querySelector('#st3dDupBtn')?.addEventListener('click', duplicateSelected);
    propBodyEl.querySelector('#st3dDelBtn')?.addEventListener('click', deleteSelected);
    propBodyEl.querySelector('#st3dDashBtn')?.addEventListener('click', () => {
      if (!serverOnline) return;
      pushUndo(); obj.dashed = !obj.dashed; renderAll(); setStatus('Unsaved', 'muted');
    });
    propBodyEl.querySelectorAll('[data-3d-arr]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!serverOnline) return;
        pushUndo(); obj.arrow = btn.getAttribute('data-3d-arr'); renderAll(); setStatus('Unsaved', 'muted');
      });
    });
    propBodyEl.querySelectorAll('[data-3d-axis]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!serverOnline) return;
        pushUndo(); obj.axis = btn.getAttribute('data-3d-axis'); renderAll(); setStatus('Unsaved', 'muted');
      });
    });
    propBodyEl.querySelectorAll('[data-prop]').forEach(inp => {
      inp.addEventListener('input', () => {
        if (!serverOnline) return;
        const k = inp.getAttribute('data-prop');
        obj[k] = inp.type === 'number' ? (parseFloat(inp.value) || 0) : inp.value;
        renderPreview();
        setStatus('Unsaved', 'muted');
      });
    });
    propBodyEl.querySelectorAll('[data-swatch]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!serverOnline) return;
        pushUndo(); obj.color = btn.getAttribute('data-swatch'); renderAll(); setStatus('Unsaved', 'muted');
      });
    });
  }

  function renderAll() {
    syncToolbar();
    renderObjectList();
    renderInspector();
    renderPreview();
  }

  async function saveScene() {
    closeInlineEdit(true);
    if (!serverOnline || !activeSlide || !scene) return;
    setStatus('Saving...', 'muted');
    try {
      const payload = clone(scene);
      payload.id = activeSlide.id;
      const res = await fetch('/__local/save-scene-3d', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: activeSlide.id, scene: payload })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) { setStatus(data.error || 'Save failed', 'err'); return; }
      if (!window.Scene3DOverrides) window.Scene3DOverrides = {};
      window.Scene3DOverrides[activeSlide.id] = payload;
      window.AppBridge?.refreshCurrentDiagram?.(true);
      if (subEl) subEl.textContent = `${activeSlide.id} · custom`;
      syncToolbar();
      setStatus('Saved', 'ok');
    } catch (e) {
      setStatus(`Save error: ${e.message}`, 'err');
    }
  }

  async function revertScene() {
    closeFileMenu();
    if (!serverOnline || !activeSlide) return;
    setStatus('Reverting...', 'muted');
    try {
      const res = await fetch('/__local/save-scene-3d', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: activeSlide.id, scene: null })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) { setStatus(data.error || 'Revert failed', 'err'); return; }
      if (window.Scene3DOverrides) delete window.Scene3DOverrides[activeSlide.id];
      window.AppBridge?.refreshCurrentDiagram?.(true);
      await openForCurrentSlide();
      setStatus('Reverted', 'ok');
    } catch (e) {
      setStatus(`Error: ${e.message}`, 'err');
    }
  }

  async function openForCurrentSlide() {
    if (!IS_DEV_HOST) return;
    init();
    if (!(await probeServer())) return;
    const slide = window.AppBridge?.getCurrentSlide?.() || null;
    if (!slide || slide.category !== '3d') return;
    activeSlide = slide;

    closeFileMenu();
    closeInlineEdit(false);
    const existing = window.Scene3D ? window.Scene3D.getOverride(slide.id) : null;
    scene = clone(existing || (window.Scene3D ? window.Scene3D.getStarterScene(slide.id) : { id: slide.id, camera: { yaw: -0.95, pitch: 0.36, zoom: 1, autoRotateSpeed: 0.35 }, objects: [] }));
    selectedId = scene.objects[0]?.id || null;
    viewYaw = scene.camera?.yaw ?? -0.95;
    viewPitch = scene.camera?.pitch ?? 0.36;
    undoStack = [];
    redoStack = [];
    previewDark = document.documentElement.classList.contains('dark');

    if (titleEl) titleEl.textContent = slide.title || slide.id;
    if (subEl) subEl.textContent = `${slide.id}${existing ? ' · custom' : ''}`;
    syncCameraInputs();

    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    renderAll();
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(renderPreview);
    setStatus('Ready', 'muted');
  }

  function close() {
    closeFileMenu();
    closeInlineEdit(true);
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  function handleKeyDown(e) {
    if (!modalEl || modalEl.classList.contains('hidden')) return;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();

    if (mod && k === 's') { e.preventDefault(); e.stopImmediatePropagation(); saveScene(); return; }
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'Escape') {
      if (inlineEditor) { e.preventDefault(); e.stopImmediatePropagation(); closeInlineEdit(false); return; }
      if (selectedId) { e.preventDefault(); e.stopImmediatePropagation(); selectedId = null; renderAll(); return; }
      return;
    }
    if (e.key === 'Enter' && selectedId) {
      const obj = scene?.objects.find(o => o.id === selectedId);
      if (obj && obj.type === 'label') { e.preventDefault(); openInlineLabelEdit(obj); return; }
    }
    if (mod && k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
    if (mod && k === 'y') { e.preventDefault(); redo(); return; }
    if (mod && k === 'd') { e.preventDefault(); duplicateSelected(); return; }
    if (e.key === 'Delete' || e.key === 'Backspace') { if (selectedId) { e.preventDefault(); deleteSelected(); } return; }

    const step = e.shiftKey ? 0.25 : 0.05;
    if (e.key === 'ArrowLeft' && selectedId)  { e.preventDefault(); nudgeSelected(-step, 0, 0); return; }
    if (e.key === 'ArrowRight' && selectedId) { e.preventDefault(); nudgeSelected(step, 0, 0); return; }
    if (e.key === 'ArrowUp' && selectedId)    { e.preventDefault(); e.altKey ? nudgeSelected(0, step, 0) : nudgeSelected(0, 0, step); return; }
    if (e.key === 'ArrowDown' && selectedId)  { e.preventDefault(); e.altKey ? nudgeSelected(0, -step, 0) : nudgeSelected(0, 0, -step); return; }

    if (!mod && !e.altKey) {
      if (e.key === '1') { e.preventDefault(); setCameraPreset('front'); }
      if (e.key === '3') { e.preventDefault(); setCameraPreset('side'); }
      if (e.key === '7') { e.preventDefault(); setCameraPreset('top'); }
      if (e.key === '0') { e.preventDefault(); setCameraPreset('iso'); }
    }
  }

  function init() {
    if (initialized) return;
    modalEl = document.getElementById('studio3dModal');
    closeBtn = document.getElementById('closeStudio3dBtn');
    titleEl = document.getElementById('studio3dTitle');
    subEl = document.getElementById('studio3dSub');
    readonlyBanner = document.getElementById('studio3dReadonlyBanner');
    statusEl = document.getElementById('studio3dStatus');
    angleEl = document.getElementById('studio3dAngle');
    viewportEl = document.getElementById('studio3dViewport');
    canvasEl = document.getElementById('studio3dCanvas');
    objListEl = document.getElementById('studio3dObjList');
    objCountEl = document.getElementById('studio3dObjCount');
    propBodyEl = document.getElementById('studio3dPropBody');
    fileMenuBtn = document.getElementById('studio3dFileMenuBtn');
    fileMenuDrop = document.getElementById('studio3dFileMenuDrop');
    undoBtn = document.getElementById('studio3dUndoBtn');
    redoBtn = document.getElementById('studio3dRedoBtn');
    axesBtn = document.getElementById('studio3dAxesBtn');
    gridBtn = document.getElementById('studio3dGridBtn');
    themeBtn = document.getElementById('studio3dThemeBtn');
    setDefaultCamBtn = document.getElementById('studio3dSetCamBtn');
    revertBtn = document.getElementById('studio3dRevertBtn');
    copyJsonBtn = document.getElementById('studio3dCopyJsonBtn');
    saveBtn = document.getElementById('studio3dSaveBtn');
    camZoomInput = document.getElementById('studio3dZoom');
    camSpeedInput = document.getElementById('studio3dSpeed');
    slideAxesChk = document.getElementById('studio3dSlideAxes');

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (modalEl) {
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) close();
        else if (!e.target.closest('#studio3dFileMenuWrap')) closeFileMenu();
      });
      modalEl.querySelectorAll('[data-add-3d]').forEach(btn => {
        btn.addEventListener('click', () => addObject(btn.getAttribute('data-add-3d')));
      });
      modalEl.querySelectorAll('[data-cam-preset]').forEach(btn => {
        btn.addEventListener('click', () => setCameraPreset(btn.getAttribute('data-cam-preset')));
      });
    }
    if (fileMenuBtn && fileMenuDrop) {
      fileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileMenuDrop.classList.toggle('hidden');
      });
    }

    if (canvasEl) {
      canvasEl.addEventListener('dblclick', (e) => {
        const hit = pickObject3D(e);
        if (hit && hit.type === 'label') {
          selectedId = hit.id;
          renderAll();
          openInlineLabelEdit(hit);
        }
      });
      canvasEl.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        closeInlineEdit(true);
        drag = { sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, yaw0: viewYaw, pitch0: viewPitch, moved: false };
        canvasEl.setPointerCapture?.(e.pointerId);
      });
      canvasEl.addEventListener('pointermove', (e) => {
        if (!drag) return;
        if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
        drag.moved = true;
        let ny = drag.yaw0 + (e.clientX - drag.sx) * 0.01;
        let np = Math.max(-1.42, Math.min(1.42, drag.pitch0 + (e.clientY - drag.sy) * 0.009));
        if (e.shiftKey) {
          const step = Math.PI / 12; // 15° snap
          ny = Math.round(ny / step) * step;
          np = Math.round(np / step) * step;
        }
        viewYaw = ny; viewPitch = np;
        renderPreview();
      });
      const endDrag = (e) => {
        if (!drag) return;
        const wasClick = !drag.moved;
        drag = null;
        if (wasClick) {
          const hit = pickObject3D(e);
          selectedId = hit ? hit.id : null;
          renderAll();
        }
      };
      canvasEl.addEventListener('pointerup', endDrag);
      canvasEl.addEventListener('pointercancel', endDrag);
      canvasEl.addEventListener('wheel', (e) => {
        if (!scene) return;
        e.preventDefault();
        const cur = Number(scene.camera?.zoom ?? 1);
        scene.camera.zoom = Math.max(0.4, Math.min(2.4, r2(cur + (e.deltaY < 0 ? 0.08 : -0.08))));
        syncCameraInputs();
        renderPreview();
      }, { passive: false });
    }

    if (undoBtn) undoBtn.addEventListener('click', undo);
    if (redoBtn) redoBtn.addEventListener('click', redo);
    if (axesBtn) axesBtn.addEventListener('click', () => { showEditorAxes = !showEditorAxes; syncToolbar(); renderPreview(); });
    if (gridBtn) gridBtn.addEventListener('click', () => { showEditorGrid = !showEditorGrid; syncToolbar(); renderPreview(); });
    if (themeBtn) themeBtn.addEventListener('click', () => { previewDark = !previewDark; syncToolbar(); renderPreview(); });
    if (setDefaultCamBtn) {
      setDefaultCamBtn.addEventListener('click', () => {
        if (!serverOnline || !scene) return;
        pushUndo();
        scene.camera = Object.assign({}, scene.camera, { yaw: r2(viewYaw), pitch: r2(viewPitch) });
        setStatus('Default view set', 'ok');
      });
    }
    if (camZoomInput) {
      camZoomInput.addEventListener('input', () => {
        if (!serverOnline || !scene) return;
        scene.camera.zoom = parseFloat(camZoomInput.value) || 1;
        renderPreview();
        setStatus('Unsaved', 'muted');
      });
    }
    if (camSpeedInput) {
      camSpeedInput.addEventListener('input', () => {
        if (!serverOnline || !scene) return;
        scene.camera.autoRotateSpeed = parseFloat(camSpeedInput.value) || 0;
        setStatus('Unsaved', 'muted');
      });
    }
    if (slideAxesChk) {
      slideAxesChk.addEventListener('change', () => {
        if (!serverOnline || !scene) return;
        pushUndo();
        scene.showAxes = !!slideAxesChk.checked;
        setStatus('Unsaved', 'muted');
      });
    }
    if (copyJsonBtn) {
      copyJsonBtn.addEventListener('click', async () => {
        closeFileMenu();
        if (!serverOnline || !scene) return;
        try { await navigator.clipboard.writeText(JSON.stringify(scene, null, 2)); setStatus('Copied JSON', 'ok'); } catch (e) {}
      });
    }
    if (revertBtn) revertBtn.addEventListener('click', revertScene);
    if (saveBtn) saveBtn.addEventListener('click', saveScene);

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', () => { if (modalEl && !modalEl.classList.contains('hidden')) renderPreview(); });
    initialized = true;
  }

  return {
    init,
    openForCurrentSlide,
    close,
    isOpen: () => !!(modalEl && !modalEl.classList.contains('hidden')),
    _test: {
      setOnline: (v) => { serverOnline = !!v; },
      setScene: (s) => { scene = s; selectedId = s?.objects?.[0]?.id || null; },
      getScene: () => scene,
      addObject
    }
  };
})();