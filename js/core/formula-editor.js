window.FormulaEditor = (() => {
  const LOC = (typeof window !== 'undefined' && window.location) ? window.location : null;
  const IS_DEV_HOST = !!(LOC && (LOC.protocol === 'http:' || LOC.protocol === 'https:') && (
    LOC.hostname === 'localhost' ||
    LOC.hostname === '127.0.0.1' ||
    LOC.hostname === '[::1]'
  ));

  const QUICK_SYMBOLS = [
    { label: 'θ', insert: '\\theta' },
    { label: 'φ', insert: '\\phi' },
    { label: 'π', insert: '\\pi' },
    { label: 'ρ', insert: '\\rho' },
    { label: 'γ', insert: '\\gamma' },
    { label: 'η', insert: '\\eta' },
    { label: 'σ', insert: '\\sigma' },
    { label: 'μ', insert: '\\mu' },
    { label: 'ω', insert: '\\omega' },
    { label: 'Δ', insert: '\\Delta ' },
    { label: '±', insert: '\\pm ' },
    { label: '·', insert: '\\cdot ' },
    { label: '×', insert: '\\times ' },
    { label: 'a/b', insert: '\\frac{}{}', cursorBack: 3 },
    { label: '√', insert: '\\sqrt{}', cursorBack: 1 },
    { label: 'xₙ', insert: '_{}', cursorBack: 1 },
    { label: 'xⁿ', insert: '^{}', cursorBack: 1 },
    { label: 'text', insert: '\\text{}', cursorBack: 1 }
  ];

  const originals = new Map();
  const appliedOverrideIds = new Set();
  let serverOnline = false;
  let initialized = false;
  let activeSlide = null;
  let activeTab = 'formula'; // 'formula' | 'guide'
  let lastFocusedMathInput = null;
  let latexValid = true;
  let breakdownValid = true;

  let editBtn, modalEl, closeBtn, headerSubEl, statusEl, readonlyBanner;
  let tabFormulaBtn, tabGuideBtn, panelFormulaEl, panelGuideEl;
  let titleInput, latexInput, latexPreviewEl, latexErrEl, symbolBarEl;
  let legendListEl, addLegendBtn;
  let breakdownInput, breakdownPreviewEl, breakdownErrEl;
  let intuitionInput, trapInput;
  let revealBtn, revertBtn, copyBtn, saveBtn;

  function cloneLegend(legend) {
    return Array.isArray(legend) ? legend.map(pair => [String(pair[0] ?? ''), String(pair[1] ?? '')]) : [];
  }

  function snapshotOriginal(id) {
    if (!id || originals.has(id) || !window.FormulaRegistry) return;
    const slide = window.FormulaRegistry.getFormulaById(id);
    if (!slide) return;
    const bd = (window.FormulaBreakdowns && typeof window.FormulaBreakdowns.get === 'function')
      ? window.FormulaBreakdowns.get(id, null)
      : null;
    const note = (window.SLIDE_NOTES && window.SLIDE_NOTES[id]) ? window.SLIDE_NOTES[id] : null;
    originals.set(id, {
      title: slide.title || '',
      latex: slide.latex || '',
      legend: cloneLegend(slide.legend),
      inlineIntuition: slide.intuition,
      inlineTrap: slide.trap,
      breakdown: bd ? { latex: bd.latex || '', fallback: bd.fallback || '' } : null,
      note: note ? { intuition: note.intuition || '', trap: note.trap || '' } : null
    });
  }

  function applyOverrideToMemory(id, ov) {
    if (!id || !window.FormulaRegistry) return;
    const slide = window.FormulaRegistry.getFormulaById(id);
    if (!slide) return;
    snapshotOriginal(id);
    const orig = originals.get(id);

    if (!ov) {
      if (!orig) return;
      slide.title = orig.title;
      slide.latex = orig.latex;
      slide.legend = cloneLegend(orig.legend);
      if (orig.inlineIntuition !== undefined) slide.intuition = orig.inlineIntuition;
      else delete slide.intuition;
      if (orig.inlineTrap !== undefined) slide.trap = orig.inlineTrap;
      else delete slide.trap;

      if (window.FormulaBreakdowns && typeof window.FormulaBreakdowns.register === 'function') {
        window.FormulaBreakdowns.register({
          [id]: orig.breakdown ? { latex: orig.breakdown.latex, fallback: orig.breakdown.fallback } : { latex: '', fallback: '' }
        });
      }
      if (window.SLIDE_NOTES) {
        if (orig.note) window.SLIDE_NOTES[id] = { intuition: orig.note.intuition, trap: orig.note.trap };
        else delete window.SLIDE_NOTES[id];
      }
      return;
    }

    if (typeof ov.title === 'string' && ov.title.trim()) slide.title = ov.title.trim();
    if (typeof ov.latex === 'string' && ov.latex.trim()) slide.latex = ov.latex.trim();
    if (Array.isArray(ov.legend)) slide.legend = cloneLegend(ov.legend);

    if (ov.breakdown !== undefined && window.FormulaBreakdowns && typeof window.FormulaBreakdowns.register === 'function') {
      const bTex = (ov.breakdown && typeof ov.breakdown.latex === 'string') ? ov.breakdown.latex.trim() : '';
      const bFb = (ov.breakdown && typeof ov.breakdown.fallback === 'string') ? ov.breakdown.fallback.trim() : bTex;
      window.FormulaBreakdowns.register({ [id]: { latex: bTex, fallback: bFb } });
    }

    if (ov.notes !== undefined) {
      const intText = (ov.notes && typeof ov.notes.intuition === 'string') ? ov.notes.intuition.trim() : '';
      const trapText = (ov.notes && typeof ov.notes.trap === 'string') ? ov.notes.trap.trim() : '';
      if (window.SLIDE_NOTES) {
        if (intText || trapText) {
          window.SLIDE_NOTES[id] = { intuition: intText, trap: trapText };
        } else {
          delete window.SLIDE_NOTES[id];
        }
      }
      if (intText) slide.intuition = intText;
      else delete slide.intuition;
      if (trapText) slide.trap = trapText;
      else delete slide.trap;
    }
  }

  function applySavedOverrides() {
    const map = (window.FormulaOverrides && typeof window.FormulaOverrides === 'object')
      ? window.FormulaOverrides
      : null;
    if (!map || !window.FormulaRegistry) return;
    Object.entries(map).forEach(([id, ov]) => {
      if (!id || !ov || typeof ov !== 'object' || appliedOverrideIds.has(id)) return;
      if (!window.FormulaRegistry.getFormulaById(id)) return;
      appliedOverrideIds.add(id);
      applyOverrideToMemory(id, ov);
    });
  }

  function setStatus(msg, tone = 'muted') {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    statusEl.dataset.tone = tone;
  }

  function hasOverride(id) {
    return !!(id && window.FormulaOverrides && Object.prototype.hasOwnProperty.call(window.FormulaOverrides, id));
  }

  function syncEditPillState() {
    if (!editBtn) return;
    editBtn.classList.toggle('is-offline', !serverOnline);
    editBtn.title = serverOnline
      ? 'Edit Local Formula & Symbols'
      : 'Formula Editor (Read-Only — run start-dev.bat to edit)';
  }

  function syncActionButtons() {
    const readonly = !serverOnline;
    syncEditPillState();

    if (modalEl) {
      modalEl.classList.toggle('is-readonly', readonly);
      modalEl.querySelectorAll('.studio-edit-surface').forEach((el) => {
        el.inert = readonly;
      });
    }
    if (readonlyBanner) readonlyBanner.classList.toggle('hidden', !readonly);

    if (revealBtn) revealBtn.disabled = readonly;
    if (copyBtn) copyBtn.disabled = readonly;
    if (revertBtn) {
      const canRevert = !!(activeSlide && hasOverride(activeSlide.id));
      revertBtn.classList.toggle('hidden', !canRevert);
      revertBtn.disabled = readonly || !canRevert;
    }
    if (saveBtn) {
      saveBtn.textContent = 'Save';
      saveBtn.disabled = readonly || !latexValid || !breakdownValid;
    }
  }

  function removeEditButton() {
    if (editBtn && editBtn.parentNode) editBtn.parentNode.removeChild(editBtn);
    editBtn = null;
  }

  function ensureEditButton() {
    if (!serverOnline || typeof document === 'undefined') return null;
    if (editBtn && editBtn.isConnected) return editBtn;
    const box = document.getElementById('formulaBox');
    if (!box) return null;
    editBtn = document.createElement('button');
    editBtn.id = 'formulaEditBtn';
    editBtn.type = 'button';
    editBtn.title = 'Edit Local Formula & Symbols';
    editBtn.className = 'hidden formula-edit-pill';
    editBtn.setAttribute('aria-label', 'Edit Formula');
    editBtn.innerHTML = '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>';
    editBtn.addEventListener('click', (e) => { e.stopPropagation(); openForCurrentSlide(); });
    box.insertBefore(editBtn, box.firstChild);
    return editBtn;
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
      serverOnline = !!(data && data.ok === true && data.dev === true);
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

  function renderPreview(tex, previewEl, errEl, required = false) {
    const clean = String(tex || '').trim();
    if (!clean) {
      if (previewEl) previewEl.innerHTML = '<span class="text-xs nb-muted">—</span>';
      if (errEl) {
        errEl.textContent = required ? 'Formula LaTeX cannot be empty' : '';
        errEl.classList.toggle('hidden', !required);
      }
      return !required;
    }
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(clean, previewEl, { displayMode: true, throwOnError: true, strict: 'ignore' });
        if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
        return true;
      } catch (e) {
        if (previewEl) previewEl.textContent = clean;
        if (errEl) {
          errEl.textContent = e.message || 'KaTeX syntax error';
          errEl.classList.remove('hidden');
        }
        return false;
      }
    }
    if (previewEl) previewEl.textContent = clean;
    if (errEl) errEl.classList.add('hidden');
    return true;
  }

  function refreshPreviews() {
    latexValid = renderPreview(latexInput ? latexInput.value : '', latexPreviewEl, latexErrEl, true);
    breakdownValid = renderPreview(breakdownInput ? breakdownInput.value : '', breakdownPreviewEl, breakdownErrEl, false);
    syncActionButtons();
  }

  function createLegendRow(sym = '', desc = '') {
    const row = document.createElement('div');
    row.className = 'flex items-center gap-1.5 formula-legend-row';
    row.innerHTML = `
      <input type="text" data-leg-sym placeholder="sym" class="nb-input h-8 w-24 sm:w-28 px-2 font-mono text-xs shrink-0" />
      <input type="text" data-leg-desc placeholder="meaning / units" class="nb-input h-8 flex-1 min-w-0 px-2 text-xs" />
      <button type="button" data-leg-del class="exam-set-del" title="Remove" aria-label="Remove variable">
        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;
    row.querySelector('[data-leg-sym]').value = sym;
    row.querySelector('[data-leg-desc]').value = desc;
    row.querySelector('[data-leg-del]').addEventListener('click', () => {
      if (!serverOnline) return;
      row.remove();
    });
    return row;
  }

  function renderLegendRows(legend) {
    if (!legendListEl) return;
    legendListEl.innerHTML = '';
    const rows = Array.isArray(legend) && legend.length ? legend : [['', '']];
    rows.forEach(([s, d]) => legendListEl.appendChild(createLegendRow(s, d)));
  }

  function readLegendRows() {
    if (!legendListEl) return [];
    const out = [];
    legendListEl.querySelectorAll('.formula-legend-row').forEach((row) => {
      const sym = (row.querySelector('[data-leg-sym]')?.value || '').trim();
      const desc = (row.querySelector('[data-leg-desc]')?.value || '').trim();
      if (sym || desc) out.push([sym, desc]);
    });
    return out;
  }

  function setTab(tab) {
    activeTab = tab === 'guide' ? 'guide' : 'formula';
    if (tabFormulaBtn) {
      tabFormulaBtn.classList.toggle('is-active', activeTab === 'formula');
      tabFormulaBtn.setAttribute('aria-selected', String(activeTab === 'formula'));
    }
    if (tabGuideBtn) {
      tabGuideBtn.classList.toggle('is-active', activeTab === 'guide');
      tabGuideBtn.setAttribute('aria-selected', String(activeTab === 'guide'));
    }
    if (panelFormulaEl) panelFormulaEl.classList.toggle('hidden', activeTab !== 'formula');
    if (panelGuideEl) panelGuideEl.classList.toggle('hidden', activeTab !== 'guide');
  }

  function insertSymbol(snippet, cursorBack = 0) {
    if (!serverOnline) return;
    const target = (lastFocusedMathInput && !lastFocusedMathInput.closest('.hidden'))
      ? lastFocusedMathInput
      : (activeTab === 'guide' ? breakdownInput : latexInput);
    if (!target) return;
    const start = target.selectionStart ?? target.value.length;
    const end = target.selectionEnd ?? target.value.length;
    const before = target.value.slice(0, start);
    const after = target.value.slice(end);
    target.value = before + snippet + after;
    const pos = start + snippet.length - cursorBack;
    target.focus();
    target.setSelectionRange(pos, pos);
    refreshPreviews();
  }

  function collectDraftOverride() {
    const title = (titleInput?.value || '').trim();
    const latex = (latexInput?.value || '').trim();
    const legend = readLegendRows();
    const bdLatex = (breakdownInput?.value || '').trim();
    const intuition = (intuitionInput?.value || '').trim();
    const trap = (trapInput?.value || '').trim();

    return {
      title,
      latex,
      legend,
      breakdown: bdLatex ? { latex: bdLatex, fallback: bdLatex } : null,
      notes: (intuition || trap) ? { intuition, trap } : null
    };
  }

  async function openForCurrentSlide() {
    init();
    if (!serverOnline) return;
    const slide = (window.AppBridge && typeof window.AppBridge.getCurrentSlide === 'function')
      ? window.AppBridge.getCurrentSlide()
      : null;
    if (!slide) return;

    activeSlide = slide;
    snapshotOriginal(slide.id);

    const bd = (window.FormulaBreakdowns && typeof window.FormulaBreakdowns.get === 'function')
      ? window.FormulaBreakdowns.get(slide.id, null)
      : null;
    const note = (window.SLIDE_NOTES && window.SLIDE_NOTES[slide.id])
      ? window.SLIDE_NOTES[slide.id]
      : { intuition: slide.intuition || '', trap: slide.trap || '' };

    if (headerSubEl) {
      headerSubEl.textContent = `${slide.id}${hasOverride(slide.id) ? ' · customized' : ''}`;
    }
    if (titleInput) titleInput.value = slide.title || '';
    if (latexInput) latexInput.value = slide.latex || '';
    renderLegendRows(slide.legend || []);
    if (breakdownInput) breakdownInput.value = (bd && bd.latex) ? bd.latex : '';
    if (intuitionInput) intuitionInput.value = note.intuition || '';
    if (trapInput) trapInput.value = note.trap || '';

    setTab('formula');
    lastFocusedMathInput = latexInput;
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    refreshPreviews();
    await probeLocalServer();
    setStatus(
      serverOnline
        ? 'Edits save directly to js/formulas/formula-overrides.js'
        : 'Read-only (start-dev.bat required)',
      'muted'
    );
  }

  function close() {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  async function saveCurrent() {
    if (!serverOnline || !activeSlide || !latexValid || !breakdownValid) return;
    const id = activeSlide.id;
    const ov = collectDraftOverride();
    if (!ov.title) {
      setStatus('Title cannot be empty', 'err');
      return;
    }

    setStatus('Saving...', 'muted');
    try {
      const res = await fetch('/__local/save-formula', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, override: ov })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus(data.error || 'Save failed', 'err');
        return;
      }
      if (!window.FormulaOverrides || typeof window.FormulaOverrides !== 'object') {
        window.FormulaOverrides = {};
      }
      window.FormulaOverrides[id] = ov;
      appliedOverrideIds.add(id);
      applyOverrideToMemory(id, ov);
      if (window.AppBridge && typeof window.AppBridge.refreshCurrentSlide === 'function') {
        window.AppBridge.refreshCurrentSlide();
      }
      if (headerSubEl) headerSubEl.textContent = `${id} · customized`;
      syncActionButtons();
      setStatus(`Saved ${id} to js/formulas/formula-overrides.js`, 'ok');
    } catch (e) {
      setStatus(`Save error: ${e.message}`, 'err');
    }
  }

  async function revertCurrent() {
    if (!serverOnline || !activeSlide || !hasOverride(activeSlide.id)) return;
    const id = activeSlide.id;

    setStatus('Reverting...', 'muted');
    try {
      const res = await fetch('/__local/save-formula', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, override: null })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus(data.error || 'Revert failed', 'err');
        return;
      }
      delete window.FormulaOverrides[id];
      appliedOverrideIds.delete(id);
      applyOverrideToMemory(id, null);
      if (window.AppBridge && typeof window.AppBridge.refreshCurrentSlide === 'function') {
        window.AppBridge.refreshCurrentSlide();
      }
      await openForCurrentSlide();
      setStatus(`Reverted ${id} to built-in default`, 'ok');
    } catch (e) {
      setStatus(`Revert error: ${e.message}`, 'err');
    }
  }

  function syncButtonForSlide(slide) {
    activeSlide = slide || null;
    if (!serverOnline) { removeEditButton(); return; }
    const btn = ensureEditButton();
    if (!btn) return;
    const show = !!slide;
    btn.classList.toggle('hidden', !show);
    btn.classList.toggle('inline-flex', show);
    if (show) {
      btn.classList.toggle('is-customized', hasOverride(slide.id));
      syncEditPillState();
    }
  }

  function init() {
    if (initialized) return;
    editBtn = document.getElementById('formulaEditBtn');
    modalEl = document.getElementById('formulaEditModal');
    closeBtn = document.getElementById('closeFormulaEditBtn');
    headerSubEl = document.getElementById('formulaEditSub');
    statusEl = document.getElementById('formulaEditStatus');
    readonlyBanner = document.getElementById('formulaReadonlyBanner');

    tabFormulaBtn = document.getElementById('formulaEditTabMain');
    tabGuideBtn = document.getElementById('formulaEditTabGuide');
    panelFormulaEl = document.getElementById('formulaEditPanelMain');
    panelGuideEl = document.getElementById('formulaEditPanelGuide');

    titleInput = document.getElementById('formulaEditTitle');
    latexInput = document.getElementById('formulaEditLatex');
    latexPreviewEl = document.getElementById('formulaEditPreview');
    latexErrEl = document.getElementById('formulaEditLatexErr');
    symbolBarEl = document.getElementById('formulaSymbolBar');
    legendListEl = document.getElementById('formulaLegendList');
    addLegendBtn = document.getElementById('formulaAddLegendBtn');

    breakdownInput = document.getElementById('formulaEditBreakdown');
    breakdownPreviewEl = document.getElementById('formulaEditBreakdownPreview');
    breakdownErrEl = document.getElementById('formulaEditBreakdownErr');
    intuitionInput = document.getElementById('formulaEditIntuition');
    trapInput = document.getElementById('formulaEditTrap');

    revealBtn = document.getElementById('formulaRevealBtn');
    revertBtn = document.getElementById('formulaRevertBtn');
    copyBtn = document.getElementById('formulaCopyJsonBtn');
    saveBtn = document.getElementById('formulaSaveBtn');

    if (!IS_DEV_HOST) {
      if (editBtn) editBtn.classList.add('hidden');
      initialized = true;
      return;
    }

    if (symbolBarEl) {
      symbolBarEl.innerHTML = QUICK_SYMBOLS.map((s, i) =>
        `<button type="button" data-sym-idx="${i}" class="alt-tab h-7 px-2 font-mono text-[11px]">${s.label}</button>`
      ).join('');
      symbolBarEl.querySelectorAll('[data-sym-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = QUICK_SYMBOLS[Number(btn.dataset.symIdx)];
          if (item) insertSymbol(item.insert, item.cursorBack || 0);
        });
      });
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
    if (tabFormulaBtn) tabFormulaBtn.addEventListener('click', () => { if (serverOnline) setTab('formula'); });
    if (tabGuideBtn) tabGuideBtn.addEventListener('click', () => { if (serverOnline) setTab('guide'); });
    if (addLegendBtn) {
      addLegendBtn.addEventListener('click', () => {
        if (!serverOnline || !legendListEl) return;
        const row = createLegendRow('', '');
        legendListEl.appendChild(row);
        row.querySelector('[data-leg-sym]')?.focus();
      });
    }

    [latexInput, breakdownInput].forEach((el) => {
      if (!el) return;
      el.addEventListener('focus', () => { lastFocusedMathInput = el; });
      let timer = null;
      el.addEventListener('input', () => {
        if (!serverOnline) return;
        clearTimeout(timer);
        timer = setTimeout(refreshPreviews, 90);
      });
    });

    if (revealBtn) {
      revealBtn.addEventListener('click', async () => {
        if (!serverOnline) return;
        try {
          const res = await fetch('/__local/reveal', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ path: 'js/formulas/formula-overrides.js' })
          });
          if (res.ok) setStatus('Revealed js/formulas/formula-overrides.js in Explorer', 'ok');
        } catch (e) {}
      });
    }
    if (revertBtn) revertBtn.addEventListener('click', revertCurrent);
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        if (!serverOnline || !activeSlide) return;
        const snippet = JSON.stringify({ [activeSlide.id]: collectDraftOverride() }, null, 2);
        try {
          await navigator.clipboard.writeText(snippet);
          setStatus('Copied JSON override to clipboard', 'ok');
        } catch (e) {
          setStatus('Clipboard unavailable', 'err');
        }
      });
    }
    if (saveBtn) saveBtn.addEventListener('click', saveCurrent);

    probeLocalServer();
    initialized = true;
  }

  return {
    init,
    applySavedOverrides,
    isLocal: () => IS_DEV_HOST,
    isOpen: () => !!(modalEl && !modalEl.classList.contains('hidden')),
    syncButtonForSlide,
    openForCurrentSlide,
    close
  };
})();