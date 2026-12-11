window.ExamSets = (() => {
  let problemSets = [];
  let draftSetType = 'all';
  let draftSetTopic = 'all';
  let draftSetCount = '20';
  let draftSetMode = 'quiz';
  let draftSetShuffle = true;
  let initialized = false;

  let openCreateSetBtn, createSetModal, closeCreateSetBtn, setNameInput;
  let setTypeChips, setTopicSelect, setAvailCount, setCountChips, setShuffleBtn, createSetSubmitBtn;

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
    try {
      const raw = localStorage.getItem('problem-sets');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          problemSets = parsed
            .filter(s => s && typeof s.id === 'string' && Array.isArray(s.ids))
            .map(s => {
              const cleanIds = s.ids.filter(id => valid.has(id));
              const cleanAns = {};
              if (s.answers && typeof s.answers === 'object') {
                cleanIds.forEach(id => {
                  if (s.answers[id]) cleanAns[id] = s.answers[id];
                });
              }
              return {
                id: s.id,
                name: String(s.name || 'Exam Set'),
                subject: (s.subject === 'eng-econ' || s.subject === 'eng-sciences' || !s.subject) ? 'math' : s.subject,
                mode: s.mode === 'practice' ? 'practice' : 'quiz',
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
    const s = getById(setId);
    if (!s) return;
    const map = new Map(getAllProblems('all').map(p => [p.id, p]));
    const list = s.ids.map(id => map.get(id)).filter(Boolean);
    if (!list.length) return;
    if (window.AppBridge && typeof window.AppBridge.showProblemView === 'function') {
      window.AppBridge.showProblemView(list, {
        mode: s.mode,
        startIndex: s.currentIndex || 0,
        label: s.name,
        setId: s.id,
        initialAnswers: s.answers || {}
      });
    }
  }

  function getCandidateProblems(type = draftSetType, topic = draftSetTopic, subject = getContext().subject) {
    const all = getAllProblems(subject);
    return all.filter(p => {
      const isElement = Array.isArray(p.topics) && p.topics.includes('Elements');
      if (type === 'computational' && isElement) return false;
      if (type === 'elements' && !isElement) return false;
      if (topic !== 'all' && !getTopicGroups(p).includes(topic)) return false;
      return true;
    });
  }

  function renderCreateModal() {
    if (!createSetModal) return;
    const ctx = getContext();
    const allProbs = getAllProblems(ctx.subject);

    if (setTopicSelect) {
      const topicSet = new Set();
      allProbs.forEach(p => getTopicGroups(p).forEach(g => topicSet.add(g)));
      const topics = ['all', ...[...topicSet].sort()];
      if (!topics.includes(draftSetTopic)) draftSetTopic = 'all';
      setTopicSelect.innerHTML = topics.map(t => `<option value="${t}">${t === 'all' ? 'All Topics' : t}</option>`).join('');
      setTopicSelect.value = draftSetTopic;
    }

    if (setTypeChips) {
      setTypeChips.querySelectorAll('[data-set-type]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.setType === draftSetType);
      });
    }

    const avail = getCandidateProblems(draftSetType, draftSetTopic, ctx.subject).length;
    const desired = draftSetCount === 'all' ? avail : Math.min(avail, Number(draftSetCount) || 20);

    if (setAvailCount) setAvailCount.textContent = `${avail} available`;

    if (setCountChips) {
      setCountChips.querySelectorAll('[data-set-count]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.setCount === draftSetCount);
      });
    }

    createSetModal.querySelectorAll('[data-set-mode]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.setMode === draftSetMode);
    });

    if (setShuffleBtn) {
      setShuffleBtn.classList.toggle('is-active', draftSetShuffle);
      setShuffleBtn.setAttribute('aria-pressed', String(draftSetShuffle));
    }

    if (createSetSubmitBtn) {
      createSetSubmitBtn.textContent = `Create & Start (${desired})`;
      createSetSubmitBtn.disabled = desired === 0;
    }
  }

  function openCreateModal() {
    if (!createSetModal) return;
    const ctx = getContext();
    draftSetType = ctx.tab === 'elements' ? 'elements' : 'computational';
    draftSetTopic = ctx.folder || 'all';
    draftSetCount = '20';
    draftSetMode = 'quiz';
    draftSetShuffle = true;
    if (setNameInput) setNameInput.value = '';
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
    const ctx = getContext();
    const candidates = getCandidateProblems(draftSetType, draftSetTopic, ctx.subject);
    if (!candidates.length) return;
    const pool = draftSetShuffle ? shuffle(candidates) : candidates.slice();
    const count = draftSetCount === 'all' ? pool.length : Math.min(pool.length, Number(draftSetCount) || 20);
    const picked = pool.slice(0, count);

    const customName = setNameInput ? setNameInput.value.trim() : '';
    const typeLbl = draftSetType === 'computational' ? 'Computational' : draftSetType === 'elements' ? 'Elements' : 'Mixed';
    const scopeLbl = draftSetTopic !== 'all' ? draftSetTopic : typeLbl;
    const name = customName || `${scopeLbl} | ${picked.length}`;

    const newSet = {
      id: `set-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      subject: ctx.subject,
      mode: draftSetMode,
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
    const subSets = problemSets.filter(s => (s.subject || 'math') === subjectId);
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
      const safeName = String(s.name).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `
        <div data-open-set="${s.id}" class="exam-set-card" role="button" tabindex="0">
          <div class="min-w-0 flex-1 space-y-1.5">
            <div class="flex items-center gap-1.5">
              <span class="text-xs sm:text-sm font-bold truncate">${safeName}</span>
              <span class="prob-mode-pill shrink-0">${s.mode}</span>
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
    setTypeChips = document.getElementById('setTypeChips');
    setTopicSelect = document.getElementById('setTopicSelect');
    setAvailCount = document.getElementById('setAvailCount');
    setCountChips = document.getElementById('setCountChips');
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
          draftSetMode = btn.dataset.setMode;
          renderCreateModal();
        });
      });
    }
    if (setTypeChips) {
      setTypeChips.querySelectorAll('[data-set-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          draftSetType = btn.dataset.setType;
          renderCreateModal();
        });
      });
    }
    if (setTopicSelect) {
      setTopicSelect.addEventListener('change', (e) => {
        draftSetTopic = e.target.value;
        renderCreateModal();
      });
    }
    if (setCountChips) {
      setCountChips.querySelectorAll('[data-set-count]').forEach(btn => {
        btn.addEventListener('click', () => {
          draftSetCount = btn.dataset.setCount;
          renderCreateModal();
        });
      });
    }
    if (setShuffleBtn) {
      setShuffleBtn.addEventListener('click', () => {
        draftSetShuffle = !draftSetShuffle;
        renderCreateModal();
      });
    }
    if (createSetSubmitBtn) createSetSubmitBtn.addEventListener('click', submitCreateSet);

    initialized = true;
  }

  return {
    init,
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