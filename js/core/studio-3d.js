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
  let dragging = false;
  let dragX = 0, dragY = 0;

  let modalEl, closeBtn, titleEl, subEl, readonlyBanner, statusEl;
  let canvasEl, objListEl, propBodyEl;
  let axesBtn, gridBtn, themeBtn, setDefaultCamBtn, revertBtn, copyJsonBtn, saveBtn;
  let camZoomInput, camSpeedInput, slideAxesChk;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function setStatus(msg, tone = 'muted') {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    statusEl.dataset.tone = tone;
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
    if (themeBtn) themeBtn.textContent = previewDark ? 'Dark' : 'Light';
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
      serverOnline = !!(data && data.ok === true && data.dev === true);
    } catch (e) {
      serverOnline = false;
    }
    syncToolbar();
    return serverOnline;
  }

  function renderObjectList() {
    if (!objListEl || !scene) return;
    objListEl.innerHTML = scene.objects.map((o, idx) => {
      const active = o.id === selectedId;
      const lbl = o.type === 'label' ? `Label "${o.text || ''}"` : `${o.type} #${idx + 1}`;
      return `
        <div data-obj-id="${o.id}" class="studio-obj-row ${active ? 'is-active' : ''}">
          <span class="truncate text-xs font-semibold">${lbl}</span>
          <button type="button" data-del-obj="${o.id}" class="exam-set-del" title="Delete" aria-label="Delete object">
            <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      `;
    }).join('');

    objListEl.querySelectorAll('[data-obj-id]').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-del-obj]')) return;
        selectedId = row.dataset.objId;
        renderObjectList();
        renderInspector();
        renderPreview();
      });
    });
    objListEl.querySelectorAll('[data-del-obj]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!serverOnline) return;
        const id = btn.dataset.delObj;
        scene.objects = scene.objects.filter(o => o.id !== id);
        if (selectedId === id) selectedId = scene.objects[0]?.id || null;
        renderObjectList();
        renderInspector();
        renderPreview();
      });
    });
  }

  function numField(key, label, val, step = 0.1) {
    return `
      <label class="space-y-0.5">
        <span class="block text-[10px] font-mono nb-muted uppercase">${label}</span>
        <input type="number" step="${step}" data-prop="${key}" value="${Number(val ?? 0)}" class="nb-input h-7 w-full px-1.5 font-mono text-xs tabular-nums" />
      </label>
    `;
  }

  function renderInspector() {
    if (!propBodyEl || !scene) return;
    const obj = scene.objects.find(o => o.id === selectedId);
    if (!obj) {
      propBodyEl.innerHTML = '<p class="text-xs nb-muted py-3 text-center">Select an object to edit XYZ coordinates & dimensions.</p>';
      return;
    }

    let fields = '';
    if (obj.type === 'line') {
      fields = `
        <div class="grid grid-cols-3 gap-1.5">
          ${numField('x1', 'X1', obj.x1)}${numField('y1', 'Y1', obj.y1)}${numField('z1', 'Z1', obj.z1)}
          ${numField('x2', 'X2', obj.x2)}${numField('y2', 'Y2', obj.y2)}${numField('z2', 'Z2', obj.z2)}
        </div>
        <div class="grid grid-cols-2 gap-1.5">
          <label class="space-y-0.5">
            <span class="block text-[10px] font-mono nb-muted uppercase">Arrow</span>
            <select data-prop="arrow" class="nb-input h-7 w-full px-1.5 text-xs">
              <option value="none" ${obj.arrow === 'none' || !obj.arrow ? 'selected' : ''}>None</option>
              <option value="end" ${obj.arrow === 'end' ? 'selected' : ''}>End →</option>
              <option value="both" ${obj.arrow === 'both' ? 'selected' : ''}>Both ↔</option>
            </select>
          </label>
          ${numField('strokeWidth', 'Width', obj.strokeWidth ?? 2.2, 0.2)}
        </div>
      `;
    } else {
      const dims = [];
      if (obj.type === 'box') {
        dims.push(numField('w', 'W (X)', obj.w), numField('d', 'D (Y)', obj.d), numField('h', 'H (Z)', obj.h));
      } else if (obj.type === 'cylinder' || obj.type === 'cone') {
        dims.push(numField('r', 'Radius', obj.r), numField('h', 'Height', obj.h));
      } else if (obj.type === 'frustum') {
        dims.push(numField('R', 'Bot R', obj.R), numField('r', 'Top r', obj.r), numField('h', 'Height', obj.h));
      } else if (obj.type === 'pyramid') {
        dims.push(numField('r', 'Radius', obj.r), numField('h', 'Height', obj.h), numField('sides', 'Sides', obj.sides ?? 4, 1));
      } else if (obj.type === 'sphere' || obj.type === 'hemisphere') {
        dims.push(numField('r', 'Radius', obj.r));
      } else if (obj.type === 'torus') {
        dims.push(numField('R', 'Major R', obj.R), numField('r', 'Tube r', obj.r));
      } else if (obj.type === 'ring') {
        dims.push(numField('r', 'Radius', obj.r));
      } else if (obj.type === 'label') {
        dims.push(numField('size', 'Size', obj.size ?? 21, 1));
      }

      fields = `
        <div class="grid grid-cols-3 gap-1.5">
          ${numField('x', 'X', obj.x)}${numField('y', 'Y', obj.y)}${numField('z', 'Z', obj.z)}
        </div>
        ${dims.length ? `<div class="grid grid-cols-3 gap-1.5">${dims.join('')}</div>` : ''}
        ${obj.type === 'ring' ? `
          <label class="space-y-0.5 block">
            <span class="block text-[10px] font-mono nb-muted uppercase">Plane Axis</span>
            <select data-prop="axis" class="nb-input h-7 w-full px-1.5 text-xs">
              <option value="z" ${obj.axis === 'z' || !obj.axis ? 'selected' : ''}>XY Plane (Z axis)</option>
              <option value="x" ${obj.axis === 'x' ? 'selected' : ''}>YZ Plane (X axis)</option>
              <option value="y" ${obj.axis === 'y' ? 'selected' : ''}>XZ Plane (Y axis)</option>
            </select>
          </label>
        ` : ''}
        ${obj.type === 'label' ? `
          <label class="space-y-0.5 block">
            <span class="block text-[10px] font-mono nb-muted uppercase">Math Text (e.g. r, R, h_1, θ)</span>
            <input type="text" data-prop="text" value="${String(obj.text || '').replace(/"/g, '&quot;')}" class="nb-input h-8 w-full px-2 font-mono text-xs" />
          </label>
        ` : ''}
      `;
    }

    const swatches = COLORS.map(c =>
      `<button type="button" data-swatch="${c.id}" class="studio-swatch swatch-${c.id} ${(obj.color || 'stroke') === c.id ? 'is-active' : ''}" title="${c.label}"></button>`
    ).join('');

    propBodyEl.innerHTML = `
      <div class="space-y-2.5">
        ${fields}
        <div class="space-y-1">
          <span class="block text-[10px] font-mono nb-muted uppercase">Theme Color</span>
          <div class="flex items-center gap-1.5">${swatches}</div>
        </div>
        <div class="grid grid-cols-2 gap-1.5 items-center">
          ${obj.type !== 'label' ? numField('fillOpacity', 'Fill', obj.fillOpacity ?? 0.08, 0.02) : '<div></div>'}
          <label class="space-y-0.5">
            <span class="block text-[10px] font-mono nb-muted uppercase">Spotlight Var</span>
            <input type="text" data-prop="varKey" placeholder="r, h..." value="${String(obj.varKey || '').replace(/"/g, '&quot;')}" class="nb-input h-7 w-full px-1.5 font-mono text-xs" />
          </label>
        </div>
        ${obj.type !== 'label' ? `
          <label class="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
            <input type="checkbox" data-prop-bool="dashed" ${obj.dashed ? 'checked' : ''} />
            <span>Dashed</span>
          </label>
        ` : ''}
      </div>
    `;

    propBodyEl.querySelectorAll('[data-prop]').forEach(inp => {
      const ev = inp.tagName === 'SELECT' ? 'change' : 'input';
      inp.addEventListener(ev, () => {
        if (!serverOnline) return;
        const k = inp.dataset.prop;
        obj[k] = inp.type === 'number' ? (parseFloat(inp.value) || 0) : inp.value;
        if (k === 'text') renderObjectList();
        renderPreview();
      });
    });
    propBodyEl.querySelectorAll('[data-prop-bool]').forEach(chk => {
      chk.addEventListener('change', () => {
        if (!serverOnline) return;
        obj[chk.dataset.propBool] = !!chk.checked;
        renderPreview();
      });
    });
    propBodyEl.querySelectorAll('[data-swatch]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!serverOnline) return;
        obj.color = btn.dataset.swatch;
        renderInspector();
        renderPreview();
      });
    });
  }

  function addObject(type) {
    if (!serverOnline || !scene || !ADD_TEMPLATES[type]) return;
    const item = Object.assign({ id: `o-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}` }, ADD_TEMPLATES[type]());
    scene.objects.push(item);
    selectedId = item.id;
    renderObjectList();
    renderInspector();
    renderPreview();
  }

  async function saveScene() {
    if (!serverOnline || !activeSlide || !scene) return;
    setStatus('Saving 3D scene...', 'muted');
    try {
      const payload = clone(scene);
      payload.id = activeSlide.id;
      const res = await fetch('/__local/save-scene-3d', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: activeSlide.id, scene: payload })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus(data.error || 'Save failed', 'err');
        return;
      }
      if (!window.Scene3DOverrides) window.Scene3DOverrides = {};
      window.Scene3DOverrides[activeSlide.id] = payload;
      if (window.AppBridge && typeof window.AppBridge.refreshCurrentDiagram === 'function') {
        window.AppBridge.refreshCurrentDiagram(true);
      }
      if (subEl) subEl.textContent = `${activeSlide.id} · custom 3D scene`;
      syncToolbar();
      setStatus(`Saved ${activeSlide.id} to js/formulas/scene-3d-overrides.js`, 'ok');
    } catch (e) {
      setStatus(`Save error: ${e.message}`, 'err');
    }
  }

  async function revertScene() {
    if (!serverOnline || !activeSlide) return;
    setStatus('Reverting...', 'muted');
    try {
      const res = await fetch('/__local/save-scene-3d', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: activeSlide.id, scene: null })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus(data.error || 'Revert failed', 'err');
        return;
      }
      if (window.Scene3DOverrides) delete window.Scene3DOverrides[activeSlide.id];
      if (window.AppBridge && typeof window.AppBridge.refreshCurrentDiagram === 'function') {
        window.AppBridge.refreshCurrentDiagram(true);
      }
      await openForCurrentSlide();
      setStatus(`Reverted ${activeSlide.id} to built-in engine-3d.js`, 'ok');
    } catch (e) {
      setStatus(`Revert error: ${e.message}`, 'err');
    }
  }

  async function openForCurrentSlide() {
    if (!IS_DEV_HOST) return;
    init();
    if (!(await probeServer())) return;
    const slide = (window.AppBridge && typeof window.AppBridge.getCurrentSlide === 'function')
      ? window.AppBridge.getCurrentSlide()
      : null;
    if (!slide || slide.category !== '3d') return;
    activeSlide = slide;

    const existing = window.Scene3D ? window.Scene3D.getOverride(slide.id) : null;
    scene = clone(existing || (window.Scene3D ? window.Scene3D.getStarterScene(slide.id) : { id: slide.id, camera: { yaw: -0.95, pitch: 0.36, zoom: 1, autoRotateSpeed: 0.35 }, objects: [] }));
    selectedId = scene.objects[0]?.id || null;
    viewYaw = scene.camera?.yaw ?? -0.95;
    viewPitch = scene.camera?.pitch ?? 0.36;
    previewDark = document.documentElement.classList.contains('dark');

    if (titleEl) titleEl.textContent = slide.title || slide.id;
    if (subEl) subEl.textContent = `${slide.id}${existing ? ' · custom 3D scene' : ' · starter template'}`;
    if (camZoomInput) camZoomInput.value = String(scene.camera?.zoom ?? 1.0);
    if (camSpeedInput) camSpeedInput.value = String(scene.camera?.autoRotateSpeed ?? 0.35);
    if (slideAxesChk) slideAxesChk.checked = !!scene.showAxes;

    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    renderObjectList();
    renderInspector();
    await probeServer();
    renderPreview();
    setStatus(
      serverOnline
        ? 'Drag viewport to orbit · click Set Default View to store camera angle'
        : 'Read-only (start-dev.bat required)',
      'muted'
    );
  }

  function close() {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  function init() {
    if (initialized) return;
    modalEl = document.getElementById('studio3dModal');
    closeBtn = document.getElementById('closeStudio3dBtn');
    titleEl = document.getElementById('studio3dTitle');
    subEl = document.getElementById('studio3dSub');
    readonlyBanner = document.getElementById('studio3dReadonlyBanner');
    statusEl = document.getElementById('studio3dStatus');
    canvasEl = document.getElementById('studio3dCanvas');
    objListEl = document.getElementById('studio3dObjList');
    propBodyEl = document.getElementById('studio3dPropBody');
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
      modalEl.addEventListener('click', (e) => { if (e.target === modalEl) close(); });
      modalEl.querySelectorAll('[data-add-3d]').forEach(btn => {
        btn.addEventListener('click', () => addObject(btn.dataset.add3d));
      });
      modalEl.querySelectorAll('[data-cam-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = btn.dataset.camPreset;
          if (p === 'iso')   { viewYaw = -0.95; viewPitch = 0.36; }
          if (p === 'front') { viewYaw = -Math.PI / 2; viewPitch = 0; }
          if (p === 'side')  { viewYaw = 0; viewPitch = 0; }
          if (p === 'top')   { viewYaw = -Math.PI / 2; viewPitch = 1.42; }
          renderPreview();
        });
      });
    }

    if (canvasEl) {
      canvasEl.addEventListener('pointerdown', (e) => {
        dragging = true; dragX = e.clientX; dragY = e.clientY;
        if (canvasEl.setPointerCapture) { try { canvasEl.setPointerCapture(e.pointerId); } catch (err) {} }
      });
      canvasEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        viewYaw += (e.clientX - dragX) * 0.01;
        viewPitch = Math.max(-1.42, Math.min(1.42, viewPitch + (e.clientY - dragY) * 0.009));
        dragX = e.clientX; dragY = e.clientY;
        renderPreview();
      });
      canvasEl.addEventListener('pointerup', () => { dragging = false; });
      canvasEl.addEventListener('pointercancel', () => { dragging = false; });
    }

    if (axesBtn) axesBtn.addEventListener('click', () => { showEditorAxes = !showEditorAxes; syncToolbar(); renderPreview(); });
    if (gridBtn) gridBtn.addEventListener('click', () => { showEditorGrid = !showEditorGrid; syncToolbar(); renderPreview(); });
    if (themeBtn) themeBtn.addEventListener('click', () => { previewDark = !previewDark; syncToolbar(); renderPreview(); });
    if (setDefaultCamBtn) {
      setDefaultCamBtn.addEventListener('click', () => {
        if (!serverOnline || !scene) return;
        scene.camera = Object.assign({}, scene.camera, {
          yaw: Number(viewYaw.toFixed(3)),
          pitch: Number(viewPitch.toFixed(3))
        });
        setStatus(`Default camera set (yaw ${scene.camera.yaw}, pitch ${scene.camera.pitch})`, 'ok');
      });
    }
    if (camZoomInput) {
      camZoomInput.addEventListener('input', () => {
        if (!serverOnline || !scene) return;
        scene.camera.zoom = parseFloat(camZoomInput.value) || 1;
        renderPreview();
      });
    }
    if (camSpeedInput) {
      camSpeedInput.addEventListener('input', () => {
        if (!serverOnline || !scene) return;
        scene.camera.autoRotateSpeed = parseFloat(camSpeedInput.value) || 0;
      });
    }
    if (slideAxesChk) {
      slideAxesChk.addEventListener('change', () => {
        if (!serverOnline || !scene) return;
        scene.showAxes = !!slideAxesChk.checked;
      });
    }
    if (copyJsonBtn) {
      copyJsonBtn.addEventListener('click', async () => {
        if (!serverOnline || !scene) return;
        try {
          await navigator.clipboard.writeText(JSON.stringify(scene, null, 2));
          setStatus('Copied 3D scene JSON to clipboard', 'ok');
        } catch (e) {}
      });
    }
    if (revertBtn) revertBtn.addEventListener('click', revertScene);
    if (saveBtn) saveBtn.addEventListener('click', saveScene);

    initialized = true;
  }

  return {
    init,
    openForCurrentSlide,
    close,
    isOpen: () => !!(modalEl && !modalEl.classList.contains('hidden'))
  };
})();