window.OverviewModal = (() => {
  let overviewModal, overviewContent, overviewModalTitle, overviewSearchInput;
  let overviewFilterChips, overviewResultCount, printSheetBtn;

  let overviewMode = 'index';
  let overviewFilter = 'all';
  let overviewQuery = '';
  let qsObserver = null;
  let initialized = false;

  function getAllFormulas() {
    if (window.AppBridge && typeof window.AppBridge.getAllSlides === 'function') {
      return window.AppBridge.getAllSlides();
    }
    return window.FormulaRegistry ? window.FormulaRegistry.getFormulas() : [];
  }

  function slideMatchesQuery(item, q) {
    if (!q) return true;
    const sub = window.FormulaRegistry ? window.FormulaRegistry.getSubject(item.subject || 'math') : null;
    const topicNames = (item.topics || []).map(t => window.FormulaRegistry ? window.FormulaRegistry.getTopicLabel(t) : t).join(' ');
    const hay = [
      item.title,
      sub ? `${sub.name} ${sub.shortName}` : '',
      topicNames,
      item.category === '3d' ? '3d solid mensuration volume' : '2d',
      (item.legend || []).map(([s, d]) => `${s} ${d}`).join(' ')
    ];
    if (item.intuition) hay.push(item.intuition);
    if (item.trap) hay.push(item.trap);
    const meta = window.SLIDE_NOTES && window.SLIDE_NOTES[item.id];
    if (meta) {
      if (meta.intuition) hay.push(meta.intuition);
      if (meta.trap) hay.push(meta.trap);
    }
    return hay.join(' ').toLowerCase().includes(q);
  }

  function buildOverviewFilters() {
    if (!overviewFilterChips) return;
    const allList = getAllFormulas();
    const activeSubs = window.FormulaRegistry
      ? window.FormulaRegistry.getSubjects().filter(s => s.status !== 'planned' && allList.some(f => (f.subject || 'math') === s.id))
      : [];
    const items = [
      { id: 'all', label: 'All' },
      ...activeSubs.map(s => ({ id: s.id, label: s.shortName })),
      { id: '3d', label: '3D' }
    ];
    const validIds = new Set(items.map(x => x.id));
    if (!validIds.has(overviewFilter)) overviewFilter = 'all';

    overviewFilterChips.innerHTML = items.map(it =>
      `<button type="button" data-ov-filter="${it.id}" class="ov-filter-btn alt-tab ${it.id === overviewFilter ? 'is-active' : ''}">${it.label}</button>`
    ).join('');

    overviewFilterChips.querySelectorAll('.ov-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        overviewFilter = btn.dataset.ovFilter;
        renderContent();
      });
    });
  }

  function getOverviewMatches() {
    const q = overviewQuery.trim().toLowerCase();
    return getAllFormulas().filter((item) => {
      if (overviewFilter === '3d') {
        if (item.category !== '3d') return false;
      } else if (overviewFilter !== 'all') {
        if ((item.subject || 'math') !== overviewFilter) return false;
      }
      return slideMatchesQuery(item, q);
    });
  }

  function buildOverviewGroups(matches) {
    if (!window.FormulaRegistry) {
      return [{ label: 'Formulas', items: matches }];
    }

    if (overviewFilter === 'all') {
      const subs = window.FormulaRegistry.getSubjects().filter(s => s.status !== 'planned');
      const buckets = new Map(subs.map(s => [s.id, { label: s.name, items: [] }]));
      matches.forEach(item => {
        const sid = item.subject || 'math';
        if (!buckets.has(sid)) buckets.set(sid, { label: sid, items: [] });
        buckets.get(sid).items.push(item);
      });
      return [...buckets.values()].filter(g => g.items.length > 0);
    }

    const topicSourceSub = overviewFilter === '3d' ? 'math' : overviewFilter;
    const topics = window.FormulaRegistry.getTopics(topicSourceSub);
    const buckets = new Map(topics.map(t => [t.id, { label: t.name, items: [] }]));
    const topicIds = new Set(topics.map(t => t.id));
    const other = { label: 'Other', items: [] };

    matches.forEach(item => {
      const primary = (item.topics || []).find(t => topicIds.has(t));
      if (primary && buckets.has(primary)) buckets.get(primary).items.push(item);
      else other.items.push(item);
    });

    const out = [...buckets.values()].filter(g => g.items.length > 0);
    if (other.items.length > 0) out.push(other);
    return out;
  }

  function updateToolbarUI() {
    if (overviewModalTitle) {
      overviewModalTitle.textContent = overviewMode === 'sheet' ? 'Quick Sheet' : 'Index';
    }
    document.querySelectorAll('.ov-mode-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.ovMode === overviewMode);
    });
    if (overviewFilterChips) {
      if (!overviewFilterChips.children.length) buildOverviewFilters();
      overviewFilterChips.querySelectorAll('.ov-filter-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.ovFilter === overviewFilter);
      });
    }
    if (printSheetBtn) {
      const showPrint = overviewMode === 'sheet';
      printSheetBtn.classList.toggle('hidden', !showPrint);
      printSheetBtn.classList.toggle('flex', showPrint);
    }
  }

  function hydrateQuickSheetCard(card) {
    if (!card || card.dataset.qsReady === '1') return;
    card.dataset.qsReady = '1';
    const id = card.dataset.jump;
    const item = window.FormulaRegistry ? window.FormulaRegistry.getFormulaById(id) : getAllFormulas().find(s => s.id === id);
    if (!item) return;

    const formulaEl = card.querySelector('[data-qs-formula]');
    if (formulaEl) {
      if (window.katex && typeof window.katex.render === 'function') {
        try {
          window.katex.render(item.latex, formulaEl, { displayMode: true, throwOnError: false });
        } catch (e) {
          formulaEl.innerHTML = `<div class="math-fallback">${item.fallbackHtml}</div>`;
        }
      } else {
        formulaEl.innerHTML = `<div class="math-fallback">${item.fallbackHtml}</div>`;
      }
    }

    const thumbBox = card.querySelector('[data-qs-thumb]');
    if (thumbBox) {
      if (item.category === '2d') {
        const svgFn = window.AppBridge ? window.AppBridge.get2DSVG : null;
        if (window.DiagramLoader) {
          window.DiagramLoader.renderInto(thumbBox, item.id, { scope: 'qs', fallbackFn: svgFn });
        } else {
          thumbBox.innerHTML = svgFn ? svgFn(item.id) : '';
        }
      } else if (window.Engine3D) {
        const cv = document.createElement('canvas');
        cv.className = 'w-full h-full block';
        thumbBox.innerHTML = '';
        thumbBox.appendChild(cv);
        window.Engine3D.renderThumbnail(item.id, cv);
      }
    }
  }

  function hydrateAllQuickSheetCards() {
    if (!overviewContent || overviewMode !== 'sheet') return;
    overviewContent.querySelectorAll('.qs-card').forEach(hydrateQuickSheetCard);
  }

  function renderContent() {
    if (!overviewContent) return;
    if (qsObserver) {
      qsObserver.disconnect();
      qsObserver = null;
    }

    updateToolbarUI();
    const allList = getAllFormulas();
    const matches = getOverviewMatches();
    const currentSlideId = (window.AppBridge && typeof window.AppBridge.getCurrentSlideId === 'function')
      ? window.AppBridge.getCurrentSlideId()
      : null;

    if (overviewResultCount) {
      overviewResultCount.textContent = String(matches.length);
    }

    if (matches.length === 0) {
      overviewContent.innerHTML = `
        <div class="py-12 text-center">
          <p class="text-sm font-bold mb-1">No matches</p>
        </div>
      `;
      return;
    }

    const groups = buildOverviewGroups(matches);
    const jump = (id) => {
      if (window.AppBridge && typeof window.AppBridge.jumpToSlideById === 'function') {
        window.AppBridge.jumpToSlideById(id);
      }
    };

    if (overviewMode === 'index') {
      overviewContent.innerHTML = groups.map(group => `
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider nb-muted mb-2.5">${group.label} (${group.items.length})</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            ${group.items.map(item => {
              const globalNum = allList.indexOf(item) + 1;
              const isActive = item.id === currentSlideId;
              const topicLbl = (item.topics && item.topics[0] && window.FormulaRegistry)
                ? window.FormulaRegistry.getTopicLabel(item.topics[0])
                : '';
              const showTopic = overviewFilter === 'all' && topicLbl;
              return `
                <button data-jump="${item.id}" class="jump-btn nb-jump ${isActive ? 'is-active' : ''} text-left p-2.5 flex items-center gap-2.5">
                  <span class="nb-jump-num w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0">${globalNum}</span>
                  <div class="min-w-0 flex-1">
                    <span class="block text-xs sm:text-sm font-semibold truncate">${item.title}</span>
                    ${showTopic ? `<span class="block text-[10px] font-mono nb-muted truncate">${topicLbl}</span>` : ''}
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `).join('');

      overviewContent.querySelectorAll('.jump-btn').forEach(btn => {
        btn.addEventListener('click', () => jump(btn.dataset.jump));
      });
      return;
    }

    overviewContent.innerHTML = groups.map(group => `
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider nb-muted mb-3">${group.label} (${group.items.length})</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${group.items.map(item => {
            const globalNum = allList.indexOf(item) + 1;
            const badgeClass = item.category === '3d' ? 'nb-badge-3d' : 'nb-badge-2d';
            const badgeText = item.category === '3d'
              ? '3D'
              : ((item.topics && item.topics[0] && window.FormulaRegistry)
                ? window.FormulaRegistry.getTopicLabel(item.topics[0])
                : '2D');
            const legendHtml = (item.legend || []).map(([sym, desc]) =>
              `<span class="inline-flex items-baseline gap-1 mr-2.5"><span class="font-math italic font-semibold">${sym}</span><span class="nb-muted">= ${String(desc).replace(/\s+\|\s+/g, '<br>')}</span></span>`
            ).join('');

            return `
              <div data-jump="${item.id}" class="qs-card p-3 flex flex-col gap-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="nb-jump-num w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0">${globalNum}</span>
                    <span class="${badgeClass} px-1.5 py-0.5 rounded text-[10px] font-bold uppercase shrink-0">${badgeText}</span>
                    <h5 class="text-xs sm:text-sm font-bold truncate">${item.title}</h5>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div data-qs-thumb class="qs-thumb w-28 sm:w-32 h-24 shrink-0 p-1.5 flex items-center justify-center overflow-hidden"></div>
                  <div class="flex-1 min-w-0 flex flex-col gap-1.5">
                    <div data-qs-formula="${item.id}" class="qs-formula overflow-x-auto py-0.5 min-h-[2rem]"></div>
                    <div class="text-[11px] leading-snug">${legendHtml}</div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    const cards = [...overviewContent.querySelectorAll('.qs-card')];
    if (typeof IntersectionObserver !== 'undefined') {
      qsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            hydrateQuickSheetCard(entry.target);
            qsObserver.unobserve(entry.target);
          }
        });
      }, { root: overviewContent, rootMargin: '180px 0px' });
      cards.forEach(card => qsObserver.observe(card));
    } else {
      cards.forEach(hydrateQuickSheetCard);
    }

    cards.forEach(card => {
      card.addEventListener('click', () => jump(card.dataset.jump));
    });
  }

  function open(mode = null, focusSearch = false) {
    init();
    if (!overviewModal) return;
    if (mode === 'index' || mode === 'sheet') {
      overviewMode = mode;
    }
    buildOverviewFilters();
    overviewModal.classList.remove('hidden');
    overviewModal.classList.add('flex');
    renderContent();
    if (focusSearch && overviewSearchInput) {
      setTimeout(() => {
        overviewSearchInput.focus();
        overviewSearchInput.select();
      }, 20);
    }
    if (window.PackLoader && !window.PackLoader.areAllFormulasLoaded()) {
      window.PackLoader.ensureAll(['power-plant', 'machine-design']).then(() => {
        if (overviewModal && !overviewModal.classList.contains('hidden')) {
          buildOverviewFilters();
          renderContent();
        }
      });
    }
  }

  function close() {
    if (qsObserver) {
      qsObserver.disconnect();
      qsObserver = null;
    }
    if (!overviewModal) return;
    overviewModal.classList.add('hidden');
    overviewModal.classList.remove('flex');
  }

  function init() {
    if (initialized) return;
    overviewModal = document.getElementById('overviewModal');
    overviewContent = document.getElementById('overviewContent');
    overviewModalTitle = document.getElementById('overviewModalTitle');
    overviewSearchInput = document.getElementById('overviewSearchInput');
    overviewFilterChips = document.getElementById('overviewFilterChips');
    overviewResultCount = document.getElementById('overviewResultCount');
    printSheetBtn = document.getElementById('printSheetBtn');

    const ovBtn = document.getElementById('overviewBtn');
    const closeBtn = document.getElementById('closeOverviewBtn');

    if (ovBtn) ovBtn.addEventListener('click', () => open('index', false));
    if (printSheetBtn) {
      printSheetBtn.addEventListener('click', () => {
        hydrateAllQuickSheetCards();
        window.print();
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (overviewModal) {
      overviewModal.addEventListener('click', (e) => {
        if (e.target === overviewModal) close();
      });
    }

    document.querySelectorAll('.ov-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        overviewMode = btn.dataset.ovMode;
        renderContent();
      });
    });

    if (overviewSearchInput) {
      let searchDebounce = null;
      overviewSearchInput.addEventListener('input', (e) => {
        overviewQuery = e.target.value;
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(renderContent, overviewMode === 'sheet' ? 160 : 40);
      });
    }

    window.addEventListener('beforeprint', hydrateAllQuickSheetCards);
    initialized = true;
  }

  function refreshTheme() {
    if (!overviewModal || overviewModal.classList.contains('hidden')) return;
    if (overviewMode === 'sheet') renderContent();
  }

  return {
    init,
    open,
    close,
    refreshTheme,
    isOpen: () => !!(overviewModal && !overviewModal.classList.contains('hidden')),
    getMode: () => overviewMode,
    slideMatchesQuery
  };
})();