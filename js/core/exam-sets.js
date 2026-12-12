window.ExamSets = (() => {
  const TIMER_OPTIONS = [0, 15, 30, 60, 90];

  let problemSets = [];
  let draftSubjects = [];   // empty = all subjects with problems
  let draftType = 'all';    // 'all' | 'computational' | 'elements'
  let draftSources = [];    // empty = all sources
  let draftTopics = [];     // empty = all topics
  let draftCount = '20';    // '10' | '20' | '30' | '50' | 'all' | 'custom'
  let draftCustomCount = 25;
  let draftMode = 'quiz';   // 'quiz' | 'practice'
  let draftTimerMin = 0;    // 0 = off, else minutes
  let draftShuffle = true;
  let initialized = false;

  let openCreateSetBtn, createSetModal, closeCreateSetBtn, setNameInput;
  let setSubjectWrap, setSubjectChips, setTypeChips;
  let setSourceWrap, setSourceChips, setTopicWrap, setTopicChips;
  let setAvailCount, setCountChips, setCustomCountInput;
  let setTimerBtn, setTimerLabel, setShuffleBtn, createSetSubmitBtn;

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function shortSource(src) {
    const m = String(src || '').match(/refresher\s*set\s*(\d+)/i);
    return m ? `RS ${m[1]}` : String(src || '');
  }

  function getAllProblems(subjectId = 'all') {
    return window.FormulaRegistry
      ? window.FormulaRegistry.getProblems({ subjectId })
      : [];
  }

  function getTopicGroups(prob) {
    if (window.AppBridge && typeof window.AppBridge.getProblemTopicGroup === 'function') {
      return window.AppBridge.getProblemTopicGroup(prob);
    }
    return Array.isArray(prob && prob.topics) ? prob.topics.filter(t => t !== 'Elements') : [];
  }

  function isElementProb(p) {
    return !!(p && Array.isArray(p.topics) && p.topics.includes('Elements'));
  }

  function shuffle(list) {
    if (window.AppBridge && typeof window.AppBridge.shuffleArray === 'function') {
      return window.AppBridge.shuffleArray(list);
    }
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getContext() {
    return (window.AppBridge && typeof window.AppBridge.getHomeBankContext === 'function')
      ? window.AppBridge.getHomeBankContext()
      : { tab: 'problems', subject: 'math', folder: null };
  }

  function notifyChanged() {
    if (window.AppBridge && typeof window.AppBridge.refreshHomeProblems === 'function') {
      window.AppBridge.refreshHomeProblems();
    }
  }

  function load() {
    const valid = new Set(getAllProblems('all').map(p => p.id));
    const hasLoadedBank = valid.size > 0;
    try {
      const raw = localStorage.getItem('problem-sets');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          problemSets = parsed
            .filter(s => s && typeof s.id === 'string' && Array.isArray(s.ids))
            .map(s => {
              const cleanIds = hasLoadedBank ? s.ids.filter(id => valid.has(id)) : s.ids.slice();
              const cleanAns = {};
              if (s.answers && typeof s.answers === 'object') {
                cleanIds.forEach(id => {
                  if (s.answers[id]) cleanAns[id] = s.answers[id];
                });
              }
              return {
                id: s.id,
                name: String(s.name || 'Exam Set'),
                subject: (s.subject === 'all') ? 'all' : ((s.subject === 'eng-econ' || s.subject === 'eng-sciences' || !s.subject) ? 'math' : s.subject),
                mode: s.mode === 'practice' ? 'practice' : 'quiz',
                timerMin: Math.max(0, Number(s.timerMin) || 0),
                ids: cleanIds,
                answers: cleanAns,
                currentIndex: Math.max(0, Math.min(Math.max(0, cleanIds.length - 1), Number(s.currentIndex) || 0)),
                createdAt: Number(s.createdAt) || Date.now()
              };
            })
            .filter(s => s.ids.length > 0);
        }
      }
    } catch (e) {
      problemSets = [];
    }
  }

  function pruneAgainstLoaded() {
    const valid = new Set(getAllProblems('all').map(p => p.id));
    if (valid.size === 0) return;
    let changed = false;
    problemSets = problemSets
      .map(s => {
        const cleanIds = s.ids.filter(id => valid.has(id));
        if (cleanIds.length !== s.ids.length) changed = true;
        const cleanAns = {};
        cleanIds.forEach(id => { if (s.answers && s.answers[id]) cleanAns[id] = s.answers[id]; });
        return Object.assign({}, s, {
          ids: cleanIds,
          answers: cleanAns,
          currentIndex: Math.max(0, Math.min(Math.max(0, cleanIds.length - 1), s.currentIndex || 0))
        });
      })
      .filter(s => s.ids.length > 0);
    if (changed) save();
  }

  function save() {
    try { localStorage.setItem('problem-sets', JSON.stringify(problemSets)); } catch (e) {}
  }

  function getById(setId) {
    return problemSets.find(s => s.id === setId) || null;
  }

  function deleteSet(setId) {
    problemSets = problemSets.filter(s => s.id !== setId);
    save();
    notifyChanged();
  }

  function updateProgress(setId, currentIdx, answersObj) {
    const s = getById(setId);
    if (!s) return;
    if (Number.isInteger(currentIdx)) {
      s.currentIndex = Math.max(0, Math.min(Math.max(0, s.ids.length - 1), currentIdx));
    }
    if (answersObj && typeof answersObj === 'object') {
      s.answers = answersObj;
    }
    save();
  }

  function resetSet(setId) {
    const s = getById(setId);
    if (!s) return;
    s.answers = {};
    s.currentIndex = 0;
    save();
    notifyChanged();
  }

  function openSet(setId) {
    const launch = () => {
      const s = getById(setId);
      if (!s) return;
      const map = new Map(getAllProblems('all').map(p => [p.id, p]));
      const list = s.ids.map(id => map.get(id)).filter(Boolean);
      if (!list.length) return;
      if (window.AppBridge && typeof window.AppBridge.showProblemView === 'function') {
        window.AppBridge.showProblemView(list, {
          mode: s.mode,
          timerMin: s.timerMin || 0,
          startIndex: s.currentIndex || 0,
          label: s.name,
          setId: s.id,
          initialAnswers: s.answers || {}
        });
      }
    };
    if (window.PackLoader && !window.PackLoader.isLoaded('problems-math')) {
      window.PackLoader.ensure('problems-math').then(launch);
      return;
    }
    launch();
  }

  function getBasePool() {
    const all = getAllProblems('all');
    const subSet = draftSubjects.length ? new Set(draftSubjects) : null;
    return all.filter(p => {
      if (subSet && !subSet.has(p.subject || 'math')) return false;
      const isElem = isElementProb(p);
      if (draftType === 'computational' && isElem) return false;
      if (draftType === 'elements' && !isElem) return false;
      return true;
    });
  }

  function getCandidateProblems() {
    const base = getBasePool();
    const srcSet = draftSources.length ? new Set(draftSources) : null;
    const topSet = draftTopics.length ? new Set(draftTopics) : null;

    return base.filter(p => {
      if (srcSet) {
        const pSrcs = Array.isArray(p.sources) ? p.sources : (p.set ? [p.set] : []);
        if (!pSrcs.some(s => srcSet.has(s))) return false;
      }
      if (topSet && draftType !== 'elements') {
        const groups = getTopicGroups(p);
        if (!groups.some(g => topSet.has(g))) return false;
      }
      return true;
    });
  }

  function resolveDesiredCount(avail) {
    if (avail <= 0) return 0;
    if (draftCount === 'all') return avail;
    if (draftCount === 'custom') return Math.max(1, Math.min(avail, Number(draftCustomCount) || 1));
    return Math.min(avail, Number(draftCount) || 20);
  }

  function buildAutoName(pickedCount) {
    const parts = [];
    if (draftSubjects.length === 1 && window.FormulaRegistry) {
      const sub = window.FormulaRegistry.getSubject(draftSubjects[0]);
      if (sub && draftSubjects[0] !== 'math') parts.push(sub.shortName);
    }
    if (draftSources.length > 0) {
      parts.push(draftSources.length <= 2 ? draftSources.map(shortSource).join('+') : `${draftSources.length} Sets`);
    }
    if (draftTopics.length > 0 && draftType !== 'elements') {
      parts.push(draftTopics.length <= 2 ? draftTopics.join(' + ') : `${draftTopics.length} Topics`);
    } else if (!parts.length) {
      parts.push(draftType === 'computational' ? 'Problems' : draftType === 'elements' ? 'Elements' : 'Mixed');
    }
    const timerTag = draftTimerMin > 0 ? ` · ${draftTimerMin}m` : '';
    return `${parts.join(' · ')} (${pickedCount})${timerTag}`;
  }

  function renderCreateModal() {
    if (!createSetModal) return;

    // 1. Always prune invalid/empty subjects before computing pool (prevents 0-avail lock from empty tabs)
    const allProbs = getAllProblems('all');
    const subsWithProbs = (window.FormulaRegistry ? window.FormulaRegistry.getSubjects() : [])
      .filter(s => allProbs.some(p => (p.subject || 'math') === s.id));
    const validSubIds = new Set(subsWithProbs.map(s => s.id));
    draftSubjects = draftSubjects.filter(id => validSubIds.has(id));

    if (setSubjectWrap && setSubjectChips) {
      const showSubs = subsWithProbs.length > 1;
      setSubjectWrap.classList.toggle('hidden', !showSubs);
      if (showSubs) {
        const allOn = draftSubjects.length === 0;
        setSubjectChips.innerHTML = [
          `<button type="button" data-set-sub="all" class="subject-chip ${allOn ? 'is-active' : ''}">All</button>`,
          ...subsWithProbs.map(s =>
            `<button type="button" data-set-sub="${s.id}" class="subject-chip ${draftSubjects.includes(s.id) ? 'is-active' : ''}">${esc(s.shortName)}</button>`
          )
        ].join('');
        setSubjectChips.querySelectorAll('[data-set-sub]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.setSub;
            if (id === 'all') draftSubjects = [];
            else if (draftSubjects.includes(id)) draftSubjects = draftSubjects.filter(x => x !== id);
            else draftSubjects = [...draftSubjects, id];
            renderCreateModal();
          });
        });
      }
    }

    // 2. Type chips
    if (setTypeChips) {
      setTypeChips.querySelectorAll('[data-set-type]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.setType === draftType);
      });
    }

    const basePool = getBasePool();

    // 3. Source chips (RS 1, RS 2, ... multi-select)
    if (setSourceWrap && setSourceChips) {
      const srcCounts = new Map();
      basePool.forEach(p => {
        const list = Array.isArray(p.sources) ? p.sources : (p.set ? [p.set] : []);
        list.forEach(s => srcCounts.set(s, (srcCounts.get(s) || 0) + 1));
      });
      const sources = [...srcCounts.keys()].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      draftSources = draftSources.filter(s => srcCounts.has(s));
      const showSrc = sources.length > 1;
      setSourceWrap.classList.toggle('hidden', !showSrc);
      if (showSrc) {
        const allOn = draftSources.length === 0;
        setSourceChips.innerHTML = [
          `<button type="button" data-set-src="all" class="alt-tab ${allOn ? 'is-active' : ''}">All</button>`,
          ...sources.map(s =>
            `<button type="button" data-set-src="${esc(s)}" class="alt-tab ${draftSources.includes(s) ? 'is-active' : ''}">${esc(shortSource(s))}</button>`
          )
        ].join('');
        setSourceChips.querySelectorAll('[data-set-src]').forEach(btn => {
          btn.addEventListener('click', () => {
            const s = btn.dataset.setSrc;
            if (s === 'all') draftSources = [];
            else if (draftSources.includes(s)) draftSources = draftSources.filter(x => x !== s);
            else draftSources = [...draftSources, s];
            renderCreateModal();
          });
        });
      }
    }

    // 4. Multi-select Topic chips (hidden when Elements-only)
    if (setTopicWrap && setTopicChips) {
      const srcSet = draftSources.length ? new Set(draftSources) : null;
      const topicCounts = new Map();
      basePool.forEach(p => {
        if (srcSet) {
          const pSrcs = Array.isArray(p.sources) ? p.sources : (p.set ? [p.set] : []);
          if (!pSrcs.some(s => srcSet.has(s))) return;
        }
        getTopicGroups(p).forEach(g => topicCounts.set(g, (topicCounts.get(g) || 0) + 1));
      });
      const topics = [...topicCounts.keys()].sort();
      draftTopics = draftTopics.filter(t => topicCounts.has(t));
      const showTopics = draftType !== 'elements' && topics.length > 0;
      setTopicWrap.classList.toggle('hidden', !showTopics);
      if (showTopics) {
        const allOn = draftTopics.length === 0;
        setTopicChips.innerHTML = [
          `<button type="button" data-set-topic="all" class="alt-tab ${allOn ? 'is-active' : ''}">All</button>`,
          ...topics.map(t =>
            `<button type="button" data-set-topic="${esc(t)}" class="alt-tab ${draftTopics.includes(t) ? 'is-active' : ''}">${esc(t)}</button>`
          )
        ].join('');
        setTopicChips.querySelectorAll('[data-set-topic]').forEach(btn => {
          btn.addEventListener('click', () => {
            const t = btn.dataset.setTopic;
            if (t === 'all') draftTopics = [];
            else if (draftTopics.includes(t)) draftTopics = draftTopics.filter(x => x !== t);
            else draftTopics = [...draftTopics, t];
            renderCreateModal();
          });
        });
      }
    }

    // 5. Available & Question Count
    const avail = getCandidateProblems().length;
    const desired = resolveDesiredCount(avail);

    if (setAvailCount) setAvailCount.textContent = `${avail} avail`;

    if (setCountChips) {
      setCountChips.querySelectorAll('[data-set-count]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.setCount === draftCount);
      });
    }
    if (setCustomCountInput) {
      setCustomCountInput.classList.toggle('is-active', draftCount === 'custom');
      if (draftCount !== 'custom') setCustomCountInput.value = '';
    }

    // 6. Mode, Timer & Shuffle
    createSetModal.querySelectorAll('[data-set-mode]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.setMode === draftMode);
    });

    if (setTimerBtn) {
      setTimerBtn.classList.toggle('is-active', draftTimerMin > 0);
      setTimerBtn.setAttribute('aria-pressed', String(draftTimerMin > 0));
    }
    if (setTimerLabel) {
      setTimerLabel.textContent = draftTimerMin > 0 ? `${draftTimerMin}m` : 'Timer';
    }

    if (setShuffleBtn) {
      setShuffleBtn.classList.toggle('is-active', draftShuffle);
      setShuffleBtn.setAttribute('aria-pressed', String(draftShuffle));
    }

    if (createSetSubmitBtn) {
      createSetSubmitBtn.textContent = desired > 0 ? `Start (${desired})` : 'No Matches';
      createSetSubmitBtn.disabled = desired === 0;
    }
  }

  function openCreateModal() {
    if (!createSetModal) return;
    if (window.PackLoader && !window.PackLoader.isLoaded('problems-math')) {
      window.PackLoader.ensure('problems-math').then(() => openCreateModal());
      return;
    }
    const ctx = getContext();
    draftSubjects = ctx.subject ? [ctx.subject] : [];
    draftType = ctx.tab === 'elements' ? 'elements' : 'computational';
    draftSources = [];
    draftTopics = ctx.folder ? [ctx.folder] : [];
    draftCount = '20';
    draftCustomCount = 25;
    draftMode = 'quiz';
    draftTimerMin = 0;
    draftShuffle = true;
    if (setNameInput) setNameInput.value = '';
    if (setCustomCountInput) setCustomCountInput.value = '';
    renderCreateModal();
    createSetModal.classList.remove('hidden');
    createSetModal.classList.add('flex');
  }

  function closeCreateModal() {
    if (!createSetModal) return;
    createSetModal.classList.add('hidden');
    createSetModal.classList.remove('flex');
  }

  function submitCreateSet() {
    const candidates = getCandidateProblems();
    if (!candidates.length) return;
    const pool = draftShuffle ? shuffle(candidates) : candidates.slice();
    const count = resolveDesiredCount(pool.length);
    const picked = pool.slice(0, count);

    const customName = setNameInput ? setNameInput.value.trim() : '';
    const name = customName || buildAutoName(picked.length);
    const pickedSubs = [...new Set(picked.map(p => p.subject || 'math'))];
    const subId = pickedSubs.length === 1 ? pickedSubs[0] : 'all';

    const newSet = {
      id: `set-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      subject: subId,
      mode: draftMode,
      timerMin: draftTimerMin,
      ids: picked.map(p => p.id),
      answers: {},
      currentIndex: 0,
      createdAt: Date.now()
    };

    problemSets.unshift(newSet);
    save();
    closeCreateModal();
    openSet(newSet.id);
  }

  function renderSetsGrid(containerEl, subjectId) {
    if (!containerEl) return;
    const subSets = problemSets.filter(s => !subjectId || s.subject === 'all' || (s.subject || 'math') === subjectId);
    if (subSets.length === 0) {
      containerEl.classList.add('hidden');
      containerEl.innerHTML = '';
      return;
    }

    containerEl.classList.remove('hidden');
    containerEl.innerHTML = subSets.map(s => {
      const total = s.ids.length;
      const ansEntries = Object.values(s.answers || {});
      const answered = ansEntries.length;
      const correct = ansEntries.filter(a => a && a.isCorrect).length;
      const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
      const scorePart = answered > 0 ? ` | ${Math.round((correct / answered) * 100)}%` : '';
      const timerPill = s.timerMin > 0 ? `<span class="prob-mode-pill shrink-0">${s.timerMin}m</span>` : '';
      return `
        <div data-open-set="${s.id}" class="exam-set-card" role="button" tabindex="0">
          <div class="min-w-0 flex-1 space-y-1.5">
            <div class="flex items-center gap-1.5">
              <span class="text-xs sm:text-sm font-bold truncate">${esc(s.name)}</span>
              <span class="prob-mode-pill shrink-0">${s.mode}</span>
              ${timerPill}
            </div>
            <div class="exam-set-bar-track">
              <div class="exam-set-bar-fill" style="width:${pct}%"></div>
            </div>
            <p class="text-[11px] font-bold nb-muted tabular-nums">${answered} / ${total}${scorePart}</p>
          </div>
          <button type="button" data-del-set="${s.id}" class="exam-set-del" title="Delete Set" aria-label="Delete Set">
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      `;
    }).join('');

    containerEl.querySelectorAll('[data-open-set]').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-del-set]')) return;
        openSet(card.dataset.openSet);
      });
    });
    containerEl.querySelectorAll('[data-del-set]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteSet(btn.dataset.delSet);
      });
    });
  }

  function init() {
    if (initialized) return;
    load();

    openCreateSetBtn = document.getElementById('openCreateSetBtn');
    createSetModal = document.getElementById('createSetModal');
    closeCreateSetBtn = document.getElementById('closeCreateSetBtn');
    setNameInput = document.getElementById('setNameInput');
    setSubjectWrap = document.getElementById('setSubjectWrap');
    setSubjectChips = document.getElementById('setSubjectChips');
    setTypeChips = document.getElementById('setTypeChips');
    setSourceWrap = document.getElementById('setSourceWrap');
    setSourceChips = document.getElementById('setSourceChips');
    setTopicWrap = document.getElementById('setTopicWrap');
    setTopicChips = document.getElementById('setTopicChips');
    setAvailCount = document.getElementById('setAvailCount');
    setCountChips = document.getElementById('setCountChips');
    setCustomCountInput = document.getElementById('setCustomCountInput');
    setTimerBtn = document.getElementById('setTimerBtn');
    setTimerLabel = document.getElementById('setTimerLabel');
    setShuffleBtn = document.getElementById('setShuffleBtn');
    createSetSubmitBtn = document.getElementById('createSetSubmitBtn');

    if (openCreateSetBtn) openCreateSetBtn.addEventListener('click', openCreateModal);
    if (closeCreateSetBtn) closeCreateSetBtn.addEventListener('click', closeCreateModal);
    if (createSetModal) {
      createSetModal.addEventListener('click', (e) => {
        if (e.target === createSetModal) closeCreateModal();
      });
      createSetModal.querySelectorAll('[data-set-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          draftMode = btn.dataset.setMode;
          renderCreateModal();
        });
      });
    }
    if (setTypeChips) {
      setTypeChips.querySelectorAll('[data-set-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          draftType = btn.dataset.setType;
          renderCreateModal();
        });
      });
    }
    if (setCountChips) {
      setCountChips.querySelectorAll('[data-set-count]').forEach(btn => {
        btn.addEventListener('click', () => {
          draftCount = btn.dataset.setCount;
          renderCreateModal();
        });
      });
    }
    if (setCustomCountInput) {
      setCustomCountInput.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        if (Number.isFinite(val) && val > 0) {
          draftCustomCount = val;
          draftCount = 'custom';
          renderCreateModal();
        } else if (!e.target.value.trim()) {
          draftCount = '20';
          renderCreateModal();
        }
      });
      setCustomCountInput.addEventListener('focus', () => {
        const val = parseInt(setCustomCountInput.value, 10);
        if (Number.isFinite(val) && val > 0) {
          draftCustomCount = val;
          draftCount = 'custom';
          renderCreateModal();
        }
      });
    }
    if (setTimerBtn) {
      setTimerBtn.addEventListener('click', () => {
        const idx = TIMER_OPTIONS.indexOf(draftTimerMin);
        draftTimerMin = TIMER_OPTIONS[(idx + 1) % TIMER_OPTIONS.length];
        renderCreateModal();
      });
    }
    if (setShuffleBtn) {
      setShuffleBtn.addEventListener('click', () => {
        draftShuffle = !draftShuffle;
        renderCreateModal();
      });
    }
    if (createSetSubmitBtn) createSetSubmitBtn.addEventListener('click', submitCreateSet);

    initialized = true;
  }

  return {
    init,
    pruneAgainstLoaded,
    renderSetsGrid,
    openCreateModal,
    closeCreateModal,
    isCreateModalOpen: () => !!(createSetModal && !createSetModal.classList.contains('hidden')),
    updateProgress,
    deleteSet,
    resetSet,
    openSet
  };
})();