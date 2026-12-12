window.DiagramEditor = (() => {
  const LOC = (typeof window !== 'undefined' && window.location) ? window.location : null;
  const IS_DEV_HOST = !!(LOC && (LOC.protocol === 'http:' || LOC.protocol === 'https:') && (
    LOC.hostname === 'localhost' ||
    LOC.hostname === '127.0.0.1' ||
    LOC.hostname === '[::1]'
  ));

  let serverOnline = false;
  let hasEditableSource = false;
  let initialized = false;
  let activeSlide = null;
  let activeRelPath = '';
  let activeTab = 'visual';

  let editBtn = null;
  let modalEl, closeBtn, titleEl, pathEl, statusEl, readonlyBanner;
  let tabVisualBtn, tabCodeBtn, panelVisualEl, panelCodeEl;
  let fileMenuBtn, fileMenuDrop, clearBtn;
  let copyPathBtn, revealBtn, openFileBtn, reloadBtn, importInput, downloadBtn;
  let previewLightEl, previewDarkEl, codeArea, saveBtn;

  function setStatus(msg, tone = 'muted') {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    statusEl.dataset.tone = tone;
  }

  function closeFileMenu() {
    if (fileMenuDrop) fileMenuDrop.classList.add('hidden');
  }

  function removeEditButton() {
    if (editBtn && editBtn.parentNode) editBtn.parentNode.removeChild(editBtn);
    editBtn = null;
  }

  function ensureEditButton() {
    if (!serverOnline || typeof document === 'undefined') return null;
    if (editBtn && editBtn.isConnected) return editBtn;
    const host =
      (document.getElementById('measurePill') && document.getElementById('measurePill').parentElement) ||
      (document.getElementById('svgContainer') && document.getElementById('svgContainer').parentElement);
    if (!host) return null;

    editBtn = document.createElement('button');
    editBtn.id = 'diagramEditBtn';
    editBtn.type = 'button';
    editBtn.className = 'hidden diagram-edit-pill';
    editBtn.setAttribute('aria-label', 'Edit Diagram');
    editBtn.innerHTML =
      '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M12 20h9"></path>' +
      '<path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>' +
      '</svg>';
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openForCurrentSlide();
    });
    host.appendChild(editBtn);
    return editBtn;
  }

  function setTab(tab) {
    const prev = activeTab;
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
    } else if (activeTab === 'visual' && prev === 'code' && codeArea && activeSlide && window.Studio2D) {
      window.Studio2D.loadFromSvg(activeSlide.id, codeArea.value, handleStudio2dUpdate, saveCurrentSvg);
    }
  }

  function syncActionButtons() {
    const readonly = !serverOnline;
    if (modalEl) {
      modalEl.classList.toggle('is-readonly', readonly);
      modalEl.querySelectorAll('.studio-edit-surface').forEach((el) => { el.inert = readonly; });
    }
    if (readonlyBanner) readonlyBanner.classList.toggle('hidden', !readonly);
    if (saveBtn) saveBtn.disabled = readonly || !hasEditableSource;
    if (downloadBtn) downloadBtn.disabled = readonly || !hasEditableSource;
    if (codeArea) codeArea.disabled = readonly || !hasEditableSource;
  }

  async function probeLocalServer() {
    if (!IS_DEV_HOST || typeof fetch !== 'function') {
      serverOnline = false;
      removeEditButton();
      syncActionButtons();
      return false;
    }
    try {
      const res = await fetch('/__local/ping', { cache: 'no-store' });
      const data = res && res.ok ? await res.json().catch(() => null) : null;
      serverOnline = !!(data && data.ok === true);
    } catch (e) {
      serverOnline = false;
    }
    if (serverOnline) {
      ensureEditButton();
      const cur = window.AppBridge?.getCurrentSlide?.() || activeSlide;
      if (cur) syncButtonForSlide(cur);
    } else {
      removeEditButton();
    }
    syncActionButtons();
    return serverOnline;
  }

  function updatePreviews(rawSvg) {
    if (!window.DiagramLoader) return;
    if (previewLightEl) previewLightEl.innerHTML = window.DiagramLoader.themeifySvg(rawSvg, 'edL');
    if (previewDarkEl) previewDarkEl.innerHTML = window.DiagramLoader.themeifySvg(rawSvg, 'edD');
  }

  function handleStudio2dUpdate(newSvg) {
    hasEditableSource = true;
    if (codeArea) codeArea.value = newSvg.trim();
    if (activeTab === 'code') updatePreviews(newSvg);
    syncActionButtons();
    setStatus('Unsaved changes (Ctrl+S to save)', 'muted');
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
      if (window.Studio2D) window.Studio2D.loadFromSvg(activeSlide.id, raw, handleStudio2dUpdate, saveCurrentSvg);
      syncActionButtons();
      setStatus('Ready — click any shape or double-click text to edit', 'muted');
      return;
    }

    hasEditableSource = false;
    if (codeArea) codeArea.value = '';
    if (previewLightEl) previewLightEl.innerHTML = '';
    if (previewDarkEl) previewDarkEl.innerHTML = '';
    if (window.Studio2D) window.Studio2D.loadFromSvg(activeSlide.id, '', handleStudio2dUpdate, saveCurrentSvg);
    syncActionButtons();
    setStatus('Blank canvas — pick a tool on the left to draw', 'muted');
  }

  async function openForCurrentSlide() {
    init();
    if (!serverOnline) return;
    const slide = window.AppBridge?.getCurrentSlide?.() || null;
    if (!slide) return;
    activeSlide = slide;

    if (slide.category === '3d') {
      if (window.Studio3D) window.Studio3D.openForCurrentSlide();
      return;
    }

    closeFileMenu();
    if (titleEl) titleEl.textContent = slide.title || slide.id;
    setTab('visual');
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    await probeLocalServer();
    if (!serverOnline) { close(); return; }
    await loadCurrentSource(true);
  }

  function close() {
    closeFileMenu();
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
    activeSlide = slide || null;
    if (!serverOnline) { removeEditButton(); return; }
    const btn = ensureEditButton();
    if (!btn) return;
    const show = !!(slide && (slide.category === '2d' || slide.category === '3d'));
    btn.classList.toggle('hidden', !show);
    btn.classList.toggle('inline-flex', show);
    btn.classList.toggle('is-3d-offset', !!(slide && slide.category === '3d'));
    btn.title = (slide && slide.category === '3d')
      ? 'Edit 3D Scene (XYZ Studio)'
      : 'Edit 2D SVG Diagram';
  }

  function init() {
    if (initialized) return;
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
    fileMenuBtn = document.getElementById('diagramFileMenuBtn');
    fileMenuDrop = document.getElementById('diagramFileMenuDrop');
    clearBtn = document.getElementById('studio2dClearBtn');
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

    if (!IS_DEV_HOST) {
      initialized = true;
      return;
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (modalEl) {
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) close();
        else if (!e.target.closest('#diagramFileMenuWrap')) closeFileMenu();
      });
    }
    if (fileMenuBtn && fileMenuDrop) {
      fileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileMenuDrop.classList.toggle('hidden');
      });
    }
    if (tabVisualBtn) tabVisualBtn.addEventListener('click', () => setTab('visual'));
    if (tabCodeBtn) tabCodeBtn.addEventListener('click', () => setTab('code'));

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        closeFileMenu();
        if (window.Studio2D) window.Studio2D.clearCanvas();
      });
    }
    if (copyPathBtn) {
      copyPathBtn.addEventListener('click', async () => {
        closeFileMenu();
        try {
          await navigator.clipboard.writeText(activeRelPath);
          setStatus(`Copied: ${activeRelPath}`, 'ok');
        } catch (e) { setStatus(activeRelPath, 'muted'); }
      });
    }
    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        closeFileMenu();
        callLocalAction('/__local/reveal', 'Opening Explorer...', 'Revealed in Explorer');
      });
    }
    if (openFileBtn) {
      openFileBtn.addEventListener('click', () => {
        closeFileMenu();
        callLocalAction('/__local/open', 'Launching external app...', 'Opened SVG file');
      });
    }
    if (reloadBtn) {
      reloadBtn.addEventListener('click', async () => {
        closeFileMenu();
        if (!serverOnline || !activeSlide) return;
        if (window.DiagramLoader) window.DiagramLoader.invalidate(activeSlide.id);
        await loadCurrentSource(true);
        window.AppBridge?.refreshCurrentDiagram?.(true);
        setStatus('Reloaded from disk', 'ok');
      });
    }
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        closeFileMenu();
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const txt = String(reader.result || '').trim();
          if (!txt.includes('<svg')) { setStatus('Selected file is not a valid SVG', 'err'); return; }
          hasEditableSource = true;
          if (codeArea) codeArea.value = txt;
          updatePreviews(txt);
          if (window.Studio2D) window.Studio2D.loadFromSvg(activeSlide.id, txt, handleStudio2dUpdate, saveCurrentSvg);
          syncActionButtons();
          setStatus(`Imported ${file.name} — press Save`, 'ok');
        };
        reader.readAsText(file);
        importInput.value = '';
      });
    }
    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        closeFileMenu();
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
        timer = setTimeout(() => updatePreviews(codeArea.value), 160);
      });
    }
    if (saveBtn) saveBtn.addEventListener('click', saveCurrentSvg);

    probeLocalServer();
    initialized = true;
  }

  return {
    init,
    isDevServer: () => serverOnline,
    isOpen: () => !!(modalEl && !modalEl.classList.contains('hidden')),
    syncButtonForSlide,
    openForCurrentSlide,
    close
  };
})();
