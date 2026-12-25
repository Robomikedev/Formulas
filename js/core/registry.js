window.FormulaRegistry = (() => {
  const subjects = [];
  const subjectMap = new Map();
  const formulas = [];
  const formulaMap = new Map();
  const metaOverrides = new Map();
  // Cheat-sheet order: topicId -> Map(formulaId -> position), and topics of formulas that moved
  const sheetPos = new Map();
  let sheetTopics = {};

  // Cached lookup indexes ordered by Subject -> Topic grid order (auto-invalidated on registration)
  let sortedAll = null;
  let calcSlides = []; // calculator slides: listed only when their own topic is asked for
  let bySubject = null;
  let bySubjectTopic = null;

  function invalidateIndexes() {
    sortedAll = null;
    bySubject = null;
    bySubjectTopic = null;
  }

  function ensureIndexes() {
    if (sortedAll && bySubject && bySubjectTopic) return;
    bySubject = new Map();
    bySubjectTopic = new Map();

    const subOrder = new Map(subjects.map((s, i) => [s.id, i]));
    const topicOrderBySub = new Map();
    subjects.forEach(s => {
      topicOrderBySub.set(s.id, new Map((s.topics || []).map((t, i) => [t.id, i])));
    });

    const posIn = (topicId, id) => {
      const m = sheetPos.get(topicId);
      return m && m.has(id) ? m.get(id) : 1e6;
    };

    const rankOf = (f) => {
      const sub = f.subject || 'math';
      const sRank = subOrder.has(sub) ? subOrder.get(sub) : 999;
      const tMap = topicOrderBySub.get(sub);
      let tRank = 999, topic = null;
      if (tMap && Array.isArray(f.topics)) {
        for (const t of f.topics) {
          if (tMap.has(t) && tMap.get(t) < tRank) { tRank = tMap.get(t); topic = t; }
        }
      }
      return { rank: sRank * 10000 + tRank, pos: posIn(topic, f.id) };
    };

    sortedAll = formulas
      .map((f, idx) => Object.assign({ f, idx }, rankOf(f)))
      .sort((a, b) => (a.rank - b.rank) || (a.pos - b.pos) || (a.idx - b.idx))
      .map(x => x.f);

    calcSlides = sortedAll.filter(f => f.calc);
    const everything = sortedAll;
    sortedAll = sortedAll.filter(f => !f.calc);
    for (const f of everything) {
      const sub = f.subject || 'math';
      if (!bySubject.has(sub)) bySubject.set(sub, []);
      if (!f.calc) bySubject.get(sub).push(f);
      for (const t of f.topics) {
        const key = `${sub}:${t}`;
        if (!bySubjectTopic.has(key)) bySubjectTopic.set(key, []);
        bySubjectTopic.get(key).push(f);
      }
    }
    // A formula can sit in two topics: order each topic by its own list
    for (const [key, list] of bySubjectTopic) {
      const topicId = key.slice(key.indexOf(':') + 1);
      if (sheetPos.has(topicId)) list.sort((a, b) => posIn(topicId, a.id) - posIn(topicId, b.id));
    }
  }

  function registerSheetOrder({ order = {}, topics = {} } = {}) {
    Object.entries(order).forEach(([topicId, ids]) => {
      sheetPos.set(topicId, new Map(ids.map((id, i) => [id, i])));
    });
    sheetTopics = topics;
    formulas.forEach(f => { if (sheetTopics[f.id]) f.topics = sheetTopics[f.id].slice(); });
    invalidateIndexes();
  }

  function registerSubject(subjectDef) {
    if (!subjectDef || !subjectDef.id) return;
    if (!subjectMap.has(subjectDef.id)) {
      subjects.push(subjectDef);
    } else {
      const idx = subjects.findIndex(s => s.id === subjectDef.id);
      if (idx >= 0) subjects[idx] = subjectDef;
    }
    subjectMap.set(subjectDef.id, subjectDef);
    invalidateIndexes();
  }

  function addTopics(subjectId, topicList) {
    const sub = subjectMap.get(subjectId);
    if (!sub || !Array.isArray(topicList)) return;
    if (!Array.isArray(sub.topics)) sub.topics = [];
    topicList.forEach((t) => {
      if (!t || !t.id) return;
      const idx = sub.topics.findIndex(x => x.id === t.id);
      if (idx >= 0) sub.topics[idx] = t;
      else sub.topics.push(t);
    });
    invalidateIndexes();
  }

  function registerMeta(metaById) {
    if (!metaById) return;
    Object.entries(metaById).forEach(([id, meta]) => {
      metaOverrides.set(id, meta);
      if (formulaMap.has(id)) {
        Object.assign(formulaMap.get(id), meta);
        if (sheetTopics[id]) formulaMap.get(id).topics = sheetTopics[id].slice();
      }
    });
    invalidateIndexes();
  }

  function registerFormulas(list) {
    if (!Array.isArray(list)) return;
    list.forEach((raw) => {
      if (!raw || !raw.id) return;
      const meta = metaOverrides.get(raw.id) || {};
      const item = Object.assign(
        {
          subject: 'math',
          topics: [],
          measure: raw.category === '3d' ? 'volume' : 'area'
        },
        raw,
        meta
      );
      if (sheetTopics[raw.id]) item.topics = sheetTopics[raw.id].slice();
      if (!formulaMap.has(item.id)) {
        formulas.push(item);
      } else {
        const idx = formulas.findIndex(f => f.id === item.id);
        if (idx >= 0) formulas[idx] = item;
      }
      formulaMap.set(item.id, item);
    });
    invalidateIndexes();
  }

  function getSubjects() {
    return subjects.slice();
  }

  function getSubject(id) {
    return subjectMap.get(id) || null;
  }

  function getTopics(subjectId = null) {
    if (subjectId) {
      const sub = subjectMap.get(subjectId);
      return sub && Array.isArray(sub.topics) ? sub.topics.slice() : [];
    }
    return subjects.flatMap(s => (s.topics || []).map(t => Object.assign({ subjectId: s.id }, t)));
  }

  function getTopicLabel(topicId) {
    for (const s of subjects) {
      const found = (s.topics || []).find(t => t.id === topicId);
      if (found) return found.name;
    }
    return topicId;
  }

  function getFormulas({ subjectId = null, topics = null, ids = null } = {}) {
    ensureIndexes();
    const hasSubject = subjectId && subjectId !== 'all';
    const hasTopics = Array.isArray(topics) && topics.length > 0;
    const hasIds = Array.isArray(ids) && ids.length > 0;

    if (!hasIds && hasSubject && !hasTopics) {
      return (bySubject.get(subjectId) || []).slice();
    }
    if (!hasIds && hasSubject && hasTopics && topics.length === 1) {
      return (bySubjectTopic.get(`${subjectId}:${topics[0]}`) || []).slice();
    }

    if (!hasIds && !hasSubject && !hasTopics) return sortedAll.slice();
    const base = (hasSubject ? (bySubject.get(subjectId) || []) : sortedAll)
      .concat(calcSlides.filter(f => !hasSubject || f.subject === subjectId));
    const idSet = hasIds ? new Set(ids) : null;
    const topicSet = hasTopics ? new Set(topics) : null;

    return base.filter((f) => {
      if (topicSet && !f.topics.some(t => topicSet.has(t))) return false;
      if (idSet && !idSet.has(f.id)) return false;
      return true;
    });
  }

  function getCalcSlides() {
    ensureIndexes();
    return calcSlides.slice();
  }

  function getFormulaById(id) {
    return formulaMap.get(id) || null;
  }

  function getTopicCount(topicId, subjectId = null) {
    ensureIndexes();
    if (subjectId && subjectId !== 'all') {
      return (bySubjectTopic.get(`${subjectId}:${topicId}`) || []).length;
    }
    let total = 0;
    for (const f of formulas) {
      if (f.topics.includes(topicId)) total++;
    }
    return total;
  }

  const topicVisuals = new Map();
  const pendingPacks = [];

  function flushPacks() {
    for (let i = pendingPacks.length - 1; i >= 0; i--) {
      const p = pendingPacks[i];
      if (p.diagrams && window.MeslDiagrams && typeof window.MeslDiagrams.register === 'function') {
        window.MeslDiagrams.register(p.diagrams);
        delete p.diagrams;
      }
      if (p.drills && window.FormulaDrill && typeof window.FormulaDrill.register === 'function') {
        window.FormulaDrill.register(p.drills);
        delete p.drills;
      }
      if (p.examples && window.FormulaExamples && typeof window.FormulaExamples.registerMap === 'function') {
        window.FormulaExamples.registerMap(p.examples);
        delete p.examples;
      }
      if (p.notes && window.SLIDE_NOTES) {
        Object.assign(window.SLIDE_NOTES, p.notes);
        delete p.notes;
      }
      if (p.breakdowns && window.FormulaBreakdowns && typeof window.FormulaBreakdowns.register === 'function') {
        window.FormulaBreakdowns.register(p.breakdowns);
        delete p.breakdowns;
      }
      if (p.varColors && window.VarColors && typeof window.VarColors.registerSlideMap === 'function') {
        Object.entries(p.varColors).forEach(([id, map]) => window.VarColors.registerSlideMap(id, map));
        delete p.varColors;
      }
      if (Object.keys(p).length === 0) {
        pendingPacks.splice(i, 1);
      }
    }
  }

  function registerPack(pack) {
    if (!pack || typeof pack !== 'object') return;
    if (pack.subjectDef && pack.subjectDef.id) {
      registerSubject(pack.subjectDef);
    }
    const subId = pack.subject || (pack.subjectDef && pack.subjectDef.id) || 'math';

    if (Array.isArray(pack.topics) && pack.topics.length) {
      addTopics(subId, pack.topics);
    }
    if (pack.meta && typeof pack.meta === 'object') {
      registerMeta(pack.meta);
    }
    if (Array.isArray(pack.formulas) && pack.formulas.length) {
      registerFormulas(pack.formulas.map(f => Object.assign({ subject: subId, category: '2d' }, f)));
    }
    if (pack.topicVisuals && typeof pack.topicVisuals === 'object') {
      Object.entries(pack.topicVisuals).forEach(([id, vis]) => {
        if (id && vis) topicVisuals.set(id, vis);
      });
    }
    const deferred = {};
    if (pack.diagrams) deferred.diagrams = pack.diagrams;
    if (pack.drills) deferred.drills = pack.drills;
    if (pack.examples) deferred.examples = pack.examples;
    if (pack.notes) deferred.notes = pack.notes;
    if (pack.breakdowns) deferred.breakdowns = pack.breakdowns;
    if (pack.varColors) deferred.varColors = pack.varColors;

    if (Object.keys(deferred).length > 0) {
      pendingPacks.push(deferred);
      flushPacks();
    }
  }

  function getTopicVisual(topicId) {
    return topicVisuals.get(topicId) || null;
  }

  return {
    registerSheetOrder,
    registerSubject,
    addTopics,
    registerMeta,
    registerFormulas,
    registerPack,
    flushPacks,
    getSubjects,
    getSubject,
    getTopics,
    getTopicLabel,
    getTopicVisual,
    getCalcSlides,
    getFormulas,
    getFormulaById,
    getTopicCount
  };
})();