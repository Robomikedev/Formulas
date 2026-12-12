window.DiagramEditor = (() => {
  const LOC = (typeof window !== 'undefined' && window.location) ? window.location : null;
  const IS_LOCAL = !!(LOC && (
    LOC.protocol === 'file:' ||
    LOC.hostname === 'localhost' ||
    LOC.hostname === '127.0.0.1' ||
    LOC.hostname === '[::1]'
  ));

  let serverOnline = false;
  let initialized = false;
  let activeSlide = null;
  let activeRelPath = '';

  let editBtn, modalEl, closeBtn, titleEl, pathEl, statusEl;
  let copyPathBtn, revealBtn, openFileBtn, reloadBtn, importInput, downloadBtn;
  let previewLightEl, previewDarkEl, codeArea, saveBtn;

  function setStatus(msg, tone = 'muted') {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    statusEl.dataset.tone = tone;
  }

  async function probeLocalServer() {
    if (!IS_LOCAL || (LOC && LOC.protocol === 'file:') || typeof fetch !== 'function') {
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

  function syncActionButtons() {
    if (revealBtn) revealBtn.classList.toggle('hidden', !serverOnline);
    if (openFileBtn) openFileBtn.classList.toggle('hidden', !serverOnline);
    if (reloadBtn) reloadBtn.classList.toggle('hidden', !serverOnline);
    if (saveBtn) {
      saveBtn.textContent = serverOnline ? 'Save to File' : 'Download .svg';
    }
  }

  function updatePreviews(rawSvg) {
    if (!window.DiagramLoader) return;
    const themedLight = window.DiagramLoader.themeifySvg(rawSvg, 'edL');
    const themedDark = window.DiagramLoader.themeifySvg(rawSvg, 'edD');
    if (previewLightEl) previewLightEl.innerHTML = themedLight;
    if (previewDarkEl) previewDarkEl.innerHTML = themedDark;
  }

  function getCurrentLightRawSvg(slide) {
    if (!slide) return '';
    // Generate clean Light-mode SVG from legacy renderer if no external file exists yet
    const htmlEl = document.documentElement;
    const wasDark = htmlEl.classList.contains('dark');
    if (wasDark) htmlEl.classList.remove('dark');
    let svg = '';
    try {
      if (window.AppBridge && typeof window.AppBridge.get2DSVG === 'function') {
        svg = window.AppBridge.get2DSVG(slide.id) || '';
      }
    } finally {
      if (wasDark) htmlEl.classList.add('dark');
    }
    return svg.trim();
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
      if (codeArea) codeArea.value = raw.trim();
      updatePreviews(raw);
      setStatus(serverOnline ? 'Loaded from local SVG file' : 'Loaded SVG (run start-dev.bat for Explorer & direct Save)');
    } else {
      const fallbackSvg = getCurrentLightRawSvg(activeSlide);
      if (codeArea) codeArea.value = fallbackSvg;
      updatePreviews(fallbackSvg);
      setStatus(
        serverOnline
          ? 'Not yet saved as .svg — click Save to File to create it'
          : 'Run start-dev.bat for 1-click Explorer reveal & direct Save'
      );
    }
  }

  async function openForCurrentSlide() {
    if (!IS_LOCAL) return;
    init();
    const slide = (window.AppBridge && typeof window.AppBridge.getCurrentSlide === 'function')
      ? window.AppBridge.getCurrentSlide()
      : null;
    if (!slide || slide.category !== '2d') return;
    activeSlide = slide;

    if (titleEl) titleEl.textContent = slide.title || slide.id;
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
    if (!activeSlide || !codeArea) return;
    const content = codeArea.value.trim();
    if (!content.includes('<svg')) {
      setStatus('Invalid SVG: missing <svg> root tag', 'err');
      return;
    }

    if (!serverOnline) {
      triggerDownload(`${activeSlide.id}.svg`, content);
      if (window.DiagramLoader) {
        window.DiagramLoader.setCachedRaw(activeSlide.id, content, activeRelPath);
      }
      if (window.AppBridge && typeof window.AppBridge.refreshCurrentDiagram === 'function') {
        window.AppBridge.refreshCurrentDiagram();
      }
      setStatus(`Downloaded ${activeSlide.id}.svg — place in ${activeRelPath}`, 'ok');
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
    // Ensure the file exists on disk before revealing/opening it!
    if (window.DiagramLoader && !window.DiagramLoader.hasExternal(activeSlide.id) && codeArea && codeArea.value.includes('<svg')) {
      await saveCurrentSvg();
    }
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
    const show = IS_LOCAL && !!(slide && slide.category === '2d');
    editBtn.classList.toggle('hidden', !show);
    editBtn.classList.toggle('inline-flex', show);
  }

  function init() {
    if (initialized) return;
    editBtn = document.getElementById('diagramEditBtn');
    modalEl = document.getElementById('diagramEditModal');
    closeBtn = document.getElementById('closeDiagramEditBtn');
    titleEl = document.getElementById('diagramEditTitle');
    pathEl = document.getElementById('diagramEditPath');
    statusEl = document.getElementById('diagramEditStatus');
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
    if (copyPathBtn) {
      copyPathBtn.addEventListener('click', async () => {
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
        if (!activeSlide) return;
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
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const txt = String(reader.result || '').trim();
          if (!txt.includes('<svg')) {
            setStatus('Selected file is not a valid SVG', 'err');
            return;
          }
          if (codeArea) codeArea.value = txt;
          updatePreviews(txt);
          setStatus(`Imported ${file.name} — click Save to apply`, 'ok');
        };
        reader.readAsText(file);
        importInput.value = '';
      });
    }
    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        if (!activeSlide || !codeArea) return;
        triggerDownload(`${activeSlide.id}.svg`, codeArea.value.trim());
        setStatus(`Downloaded ${activeSlide.id}.svg`, 'ok');
      });
    }
    if (codeArea) {
      let timer = null;
      codeArea.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => updatePreviews(codeArea.value), 120);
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