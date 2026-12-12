window.DiagramEditor = (() => {
  const LOC = (typeof window !== 'undefined' && window.location) ? window.location : null;
  const IS_FILE = !!(LOC && LOC.protocol === 'file:');
  const IS_LOCAL = !!(LOC && (
    IS_FILE ||
    LOC.hostname === 'localhost' ||
    LOC.hostname === '127.0.0.1' ||
    LOC.hostname === '[::1]'
  ));

  let serverOnline = false;
  let hasEditableSource = false;
  let initialized = false;
  let activeSlide = null;
  let activeRelPath = '';
  let activeTab = 'visual'; // 'visual' | 'code'

  let editBtn, modalEl, closeBtn, titleEl, pathEl, statusEl, readonlyBanner;
  let tabVisualBtn, tabCodeBtn, panelVisualEl, panelCodeEl;
  let copyPathBtn, revealBtn, openFileBtn, reloadBtn, importInput, downloadBtn;
  let previewLightEl, previewDarkEl, codeArea, saveBtn;

  function setStatus(msg, tone = 'muted') {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    statusEl.dataset.tone = tone;
  }

  function setTab(tab) {
    activeTab = tab === 'code' ? 'code' : 'visual';
    if (tabVisualBtn) {
      tabVisualBtn.classList.toggle('is-active', activeTab === 'visual');
      tabVisualBtn.setAttribute('aria-selected', String(activeTab === 'visual'));
    }
    if (tabCodeBtn) {
      tabCodeBtn.classList.toggle('is-active', activeTab === 'code');
      tabCodeBtn.setAttribute('aria-selected', String(activeTab === 'code'));
    }
    if (panelVisualEl) panelVisualEl.classList.toggle('hidden', activeTab !== 'visual');
    if (panelCodeEl) panelCodeEl.classList.toggle('hidden', activeTab !== 'code');
    if (activeTab === 'code' && codeArea && codeArea.value.includes('<svg')) {
      updatePreviews(codeArea.value);
    }
  }

  function syncEditPillState() {
    if (!editBtn) return;
    editBtn.classList.toggle('is-offline', !serverOnline);
    const is3d = !!(activeSlide && activeSlide.category === '3d');
    editBtn.title = serverOnline
      ? (is3d ? 'Edit 3D Scene (XYZ Studio)' : 'Edit 2D SVG Diagram')
      : 'Diagram Studio (Read-Only — run start-dev.bat to edit)';
  }

  function syncActionButtons() {
    const readonly = !serverOnline;
    syncEditPillState();

    if (modalEl) {
      modalEl.classList.toggle('is-readonly', readonly);
      modalEl.querySelectorAll('.studio-edit-surface').forEach((el) => { el.inert = readonly; });
    }
    if (readonlyBanner) readonlyBanner.classList.toggle('hidden', !readonly);

    if (revealBtn) revealBtn.disabled = readonly;
    if (openFileBtn) openFileBtn.disabled = readonly;
    if (reloadBtn) reloadBtn.disabled = readonly;
    if (copyPathBtn) copyPathBtn.disabled = readonly;
    if (importInput) importInput.disabled = readonly;
    if (downloadBtn) downloadBtn.disabled = readonly || !hasEditableSource;
    if (saveBtn) {
      saveBtn.textContent = 'Save to File';
      saveBtn.disabled = readonly || !hasEditableSource;
    }
    if (codeArea) {
      codeArea.disabled = readonly || !hasEditableSource;
      codeArea.placeholder = readonly
        ? 'Read-only preview — run start-dev.bat to edit and save.'
        : '';
    }
  }

  async function probeLocalServer() {
    if (!IS_LOCAL || IS_FILE || typeof fetch !== 'function') {
      serverOnline = false;
      syncActionButtons();
      return false;
    }
    try {
      const res = await fetch('/__local/ping', { cache: 'no-store' });
      serverOnline = !!(res && res.ok);
    } catch (e) {
      serverOnline = false;
    }
    syncActionButtons();
    return serverOnline;
  }

  function updatePreviews(rawSvg) {
    if (!window.DiagramLoader) return;
    if (previewLightEl) previewLightEl.innerHTML = window.DiagramLoader.themeifySvg(rawSvg, 'edL');
    if (previewDarkEl) previewDarkEl.innerHTML = window.DiagramLoader.themeifySvg(rawSvg, 'edD');
  }

  function renderImgPreviews(relPath) {
    const imgHtml = `<img src="./${relPath}" alt="SVG preview" class="diagram-svg-img w-full h-full max-w-full max-h-full object-contain" />`;
    if (previewLightEl) previewLightEl.innerHTML = imgHtml;
    if (previewDarkEl) previewDarkEl.innerHTML = imgHtml;
  }

  function handleStudio2dUpdate(newSvg) {
    hasEditableSource = true;
    if (codeArea) codeArea.value = newSvg.trim();
    updatePreviews(newSvg);
    syncActionButtons();
  }

  async function loadCurrentSource(forceDisk = false) {
    if (!activeSlide) return;
    activeRelPath = window.DiagramLoader
      ? window.DiagramLoader.getDefaultPath(activeSlide)
      : `diagrams/formulas/${activeSlide.id}.svg`;
    if (pathEl) pathEl.textContent = activeRelPath;

    let raw = null;
    if (window.DiagramLoader && window.DiagramLoader.hasExternal(activeSlide.id)) {
      raw = await window.DiagramLoader.fetchRaw(activeSlide.id, forceDisk);
    }
    if (!raw && serverOnline && typeof fetch === 'function') {
      try {
        const res = await fetch(`./${activeRelPath}?v=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          const txt = await res.text();
          if (txt.includes('<svg')) raw = txt;
        }
      } catch (e) {}
    }

    if (raw) {
      hasEditableSource = true;
      if (codeArea) codeArea.value = raw.trim();
      updatePreviews(raw);
      if (window.Studio2D) window.Studio2D.loadFromSvg(activeSlide.id, raw, handleStudio2dUpdate);
      syncActionButtons();
      setStatus(serverOnline ? 'Loaded from local SVG file' : 'Read-only (start-dev.bat required)', 'muted');
      return;
    }

    hasEditableSource = false;
    if (codeArea) codeArea.value = '';
    if (window.DiagramLoader && window.DiagramLoader.hasExternal(activeSlide.id)) {
      renderImgPreviews(activeRelPath);
    } else {
      if (previewLightEl) previewLightEl.innerHTML = '';
      if (previewDarkEl) previewDarkEl.innerHTML = '';
    }
    if (window.Studio2D) window.Studio2D.loadFromSvg(activeSlide.id, '', handleStudio2dUpdate);
    syncActionButtons();
    setStatus(
      serverOnline
        ? 'SVG not on disk yet — draw in Visual tab or use Replace .svg'
        : 'Read-only (start-dev.bat required)',
      serverOnline ? 'muted' : 'muted'
    );
  }

  async function openForCurrentSlide() {
    if (!IS_LOCAL) return;
    init();
    const slide = (window.AppBridge && typeof window.AppBridge.getCurrentSlide === 'function')
      ? window.AppBridge.getCurrentSlide()
      : null;
    if (!slide) return;
    activeSlide = slide;

    // Route 3D solids directly to the In-App 3D Scene Studio (with XYZ axes)
    if (slide.category === '3d') {
      if (window.Studio3D) window.Studio3D.openForCurrentSlide();
      return;
    }

    if (titleEl) titleEl.textContent = slide.title || slide.id;
    setTab('visual');
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    await probeLocalServer();
    await loadCurrentSource(true);
  }

  function close() {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  function triggerDownload(filename, content) {
    const blob = new Blob([content], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  async function saveCurrentSvg() {
    if (!serverOnline || !activeSlide || !codeArea || !hasEditableSource) return;
    const content = codeArea.value.trim();
    if (!content.includes('<svg')) {
      setStatus('Invalid SVG: missing <svg> root tag', 'err');
      return;
    }

    setStatus('Saving...', 'muted');
    try {
      const res = await fetch('/__local/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: activeSlide.id, path: activeRelPath, content })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus(data.error || 'Save failed', 'err');
        return;
      }
      if (window.DiagramLoader) {
        window.DiagramLoader.setCachedRaw(activeSlide.id, content, activeRelPath);
      }
      if (window.AppBridge && typeof window.AppBridge.refreshCurrentDiagram === 'function') {
        window.AppBridge.refreshCurrentDiagram();
      }
      setStatus(`Saved ${activeRelPath}`, 'ok');
    } catch (e) {
      setStatus(`Save error: ${e.message}`, 'err');
    }
  }

  async function callLocalAction(endpoint, busyMsg, okMsg) {
    if (!serverOnline || !activeSlide) return;
    setStatus(busyMsg, 'muted');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: activeRelPath })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus(data.error || 'Action failed', 'err');
        return;
      }
      setStatus(okMsg, 'ok');
    } catch (e) {
      setStatus(`Error: ${e.message}`, 'err');
    }
  }

  function syncButtonForSlide(slide) {
    if (!editBtn) return;
    activeSlide = slide || null;
    const show = IS_LOCAL && !!(slide && (slide.category === '2d' || slide.category === '3d'));
    editBtn.classList.toggle('hidden', !show);
    editBtn.classList.toggle('inline-flex', show);
    editBtn.classList.toggle('is-3d-offset', !!(slide && slide.category === '3d'));
    if (show) syncEditPillState();
  }

  function init() {
    if (initialized) return;
    editBtn = document.getElementById('diagramEditBtn');
    modalEl = document.getElementById('diagramEditModal');
    closeBtn = document.getElementById('closeDiagramEditBtn');
    titleEl = document.getElementById('diagramEditTitle');
    pathEl = document.getElementById('diagramEditPath');
    statusEl = document.getElementById('diagramEditStatus');
    readonlyBanner = document.getElementById('diagramReadonlyBanner');
    tabVisualBtn = document.getElementById('diagramTabVisual');
    tabCodeBtn = document.getElementById('diagramTabCode');
    panelVisualEl = document.getElementById('diagramPanelVisual');
    panelCodeEl = document.getElementById('diagramPanelCode');
    copyPathBtn = document.getElementById('diagramCopyPathBtn');
    revealBtn = document.getElementById('diagramRevealBtn');
    openFileBtn = document.getElementById('diagramOpenFileBtn');
    reloadBtn = document.getElementById('diagramReloadBtn');
    importInput = document.getElementById('diagramImportInput');
    downloadBtn = document.getElementById('diagramDownloadBtn');
    previewLightEl = document.getElementById('diagramPreviewLight');
    previewDarkEl = document.getElementById('diagramPreviewDark');
    codeArea = document.getElementById('diagramCodeInput');
    saveBtn = document.getElementById('diagramSaveBtn');

    if (!IS_LOCAL) {
      if (editBtn) editBtn.classList.add('hidden');
      initialized = true;
      return;
    }

    if (editBtn) editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openForCurrentSlide();
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (modalEl) {
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) close();
      });
    }
    if (tabVisualBtn) tabVisualBtn.addEventListener('click', () => setTab('visual'));
    if (tabCodeBtn) tabCodeBtn.addEventListener('click', () => setTab('code'));

    if (copyPathBtn) {
      copyPathBtn.addEventListener('click', async () => {
        if (!serverOnline) return;
        try {
          await navigator.clipboard.writeText(activeRelPath);
          setStatus(`Copied: ${activeRelPath}`, 'ok');
        } catch (e) {
          setStatus(activeRelPath, 'muted');
        }
      });
    }
    if (revealBtn) {
      revealBtn.addEventListener('click', () =>
        callLocalAction('/__local/reveal', 'Opening Explorer...', 'Revealed in Explorer')
      );
    }
    if (openFileBtn) {
      openFileBtn.addEventListener('click', () =>
        callLocalAction('/__local/open', 'Launching editor...', 'Opened SVG file')
      );
    }
    if (reloadBtn) {
      reloadBtn.addEventListener('click', async () => {
        if (!serverOnline || !activeSlide) return;
        if (window.DiagramLoader) window.DiagramLoader.invalidate(activeSlide.id);
        await loadCurrentSource(true);
        if (window.AppBridge && typeof window.AppBridge.refreshCurrentDiagram === 'function') {
          window.AppBridge.refreshCurrentDiagram(true);
        }
        setStatus('Reloaded from disk', 'ok');
      });
    }
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        if (!serverOnline) return;
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const txt = String(reader.result || '').trim();
          if (!txt.includes('<svg')) {
            setStatus('Selected file is not a valid SVG', 'err');
            return;
          }
          hasEditableSource = true;
          if (codeArea) codeArea.value = txt;
          updatePreviews(txt);
          if (window.Studio2D) window.Studio2D.loadFromSvg(activeSlide.id, txt, handleStudio2dUpdate);
          syncActionButtons();
          setStatus(`Imported ${file.name} — click Save to File`, 'ok');
        };
        reader.readAsText(file);
        importInput.value = '';
      });
    }
    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        if (!serverOnline || !activeSlide || !codeArea || !hasEditableSource) return;
        triggerDownload(`${activeSlide.id}.svg`, codeArea.value.trim());
        setStatus(`Downloaded ${activeSlide.id}.svg`, 'ok');
      });
    }
    if (codeArea) {
      let timer = null;
      codeArea.addEventListener('input', () => {
        if (!serverOnline) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          updatePreviews(codeArea.value);
          if (window.Studio2D && activeSlide) {
            window.Studio2D.loadFromSvg(activeSlide.id, codeArea.value, handleStudio2dUpdate);
          }
        }, 160);
      });
    }
    if (saveBtn) saveBtn.addEventListener('click', saveCurrentSvg);

    probeLocalServer();
    initialized = true;
  }

  return {
    init,
    isLocal: () => IS_LOCAL,
    isOpen: () => !!(modalEl && !modalEl.classList.contains('hidden')),
    syncButtonForSlide,
    openForCurrentSlide,
    close
  };
})();