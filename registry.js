window.FormulaRegistry = (() => {
  const subjects = [];
  const subjectMap = new Map();
  const formulas = [];
  const formulaMap = new Map();
  const problems = [];
  const metaOverrides = new Map();

  // Cached lookup indexes (invalidated automatically on registration)
  let bySubject = null;
  let bySubjectTopic = null;

  function invalidateIndexes() {
    bySubject = null;
    bySubjectTopic = null;
  }

  function ensureIndexes() {
    if (bySubject && bySubjectTopic) return;
    bySubject = new Map();
    bySubjectTopic = new Map();
    for (const f of formulas) {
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

  function registerProblems(list) {
    if (!Array.isArray(list)) return;
    list.forEach((p) => {
      if (!p || !p.id) return;
      if (!problems.some(existing => existing.id === p.id)) {
        problems.push(p);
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

    const base = hasSubject ? (bySubject.get(subjectId) || []) : formulas;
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