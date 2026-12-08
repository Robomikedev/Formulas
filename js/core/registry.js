window.FormulaRegistry = (() => {
  const subjects = [];
  const subjectMap = new Map();
  const formulas = [];
  const formulaMap = new Map();
  const problems = [];
  const metaOverrides = new Map();

  // Cached lookup indexes ordered by Subject -> Topic grid order (auto-invalidated on registration)
  let sortedAll = null;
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

    const rankOf = (f) => {
      const sub = f.subject || 'math';
      const sRank = subOrder.has(sub) ? subOrder.get(sub) : 999;
      const tMap = topicOrderBySub.get(sub);
      let tRank = 999;
      if (tMap && Array.isArray(f.topics)) {
        for (const t of f.topics) {
          if (tMap.has(t)) tRank = Math.min(tRank, tMap.get(t));
        }
      }
      return sRank * 10000 + tRank;
    };

    sortedAll = formulas
      .map((f, idx) => ({ f, idx, rank: rankOf(f) }))
      .sort((a, b) => (a.rank - b.rank) || (a.idx - b.idx))
      .map(x => x.f);

    for (const f of sortedAll) {
      const sub = f.subject || 'math';
      if (!bySubject.has(sub)) bySubject.set(sub, []);
      bySubject.get(sub).push(f);
      for (const t of f.topics) {
        const key = `${sub}:${t}`;
        if (!bySubjectTopic.has(key)) bySubjectTopic.set(key, []);
        bySubjectTopic.get(key).push(f);
      }
    }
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

  function normalizeSubjectId(raw) {
    const s = String(raw || '').trim().toLowerCase();
    if (!s || s === 'math' || s === 'mesl' || s === 'eng-econ' || s === 'eng-sciences') return 'math';
    if (s.includes('machine') || s === 'mdsp') return 'machine-design';
    if (s.includes('power') || s.includes('refrig') || s === 'pipe') return 'power-plant';
    return s;
  }

  function registerProblems(list) {
    if (!Array.isArray(list)) return;
    list.forEach((p) => {
      if (!p || !p.id) return;
      if (!problems.some(existing => existing.id === p.id)) {
        const sub = normalizeSubjectId(p.subject);
        problems.push(sub === p.subject ? p : Object.assign({}, p, { subject: sub }));
      }
    });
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
    const base = hasSubject ? (bySubject.get(subjectId) || []) : sortedAll;
    const idSet = hasIds ? new Set(ids) : null;
    const topicSet = hasTopics ? new Set(topics) : null;

    return base.filter((f) => {
      if (topicSet && !f.topics.some(t => topicSet.has(t))) return false;
      if (idSet && !idSet.has(f.id)) return false;
      return true;
    });
  }

  function getFormulaById(id) {
    return formulaMap.get(id) || null;
  }

  function getProblems({ subjectId = null, topics = null } = {}) {
    const topicSet = (Array.isArray(topics) && topics.length > 0) ? new Set(topics) : null;
    return problems.filter((p) => {
      if (subjectId && subjectId !== 'all' && p.subject !== subjectId) return false;
      if (topicSet) {
        const pTopics = Array.isArray(p.topics) ? p.topics : [];
        if (!pTopics.some(t => topicSet.has(t))) return false;
      }
      return true;
    });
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

  return {
    registerSubject,
    addTopics,
    registerMeta,
    registerFormulas,
    registerProblems,
    getSubjects,
    getSubject,
    getTopics,
    getTopicLabel,
    getFormulas,
    getFormulaById,
    getProblems,
    getTopicCount
  };
})();