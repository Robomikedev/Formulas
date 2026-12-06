window.FormulaRegistry = (() => {
  const subjects = [];
  const subjectMap = new Map();
  const formulas = [];
  const formulaMap = new Map();
  const problems = [];
  const metaOverrides = new Map();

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
    return formulas.filter((f) => {
      if (subjectId && subjectId !== 'all' && f.subject !== subjectId) return false;
      if (Array.isArray(topics) && topics.length > 0) {
        if (!f.topics.some(t => topics.includes(t))) return false;
      }
      if (Array.isArray(ids) && ids.length > 0) {
        if (!ids.includes(f.id)) return false;
      }
      return true;
    });
  }

  function getFormulaById(id) {
    return formulaMap.get(id) || null;
  }

  function getProblems({ subjectId = null, topics = null } = {}) {
    return problems.filter((p) => {
      if (subjectId && subjectId !== 'all' && p.subject !== subjectId) return false;
      if (Array.isArray(topics) && topics.length > 0) {
        const pTopics = Array.isArray(p.topics) ? p.topics : [];
        if (!pTopics.some(t => topics.includes(t))) return false;
      }
      return true;
    });
  }

  function getTopicCount(topicId, subjectId = null) {
    return formulas.filter((f) => {
      if (subjectId && subjectId !== 'all' && f.subject !== subjectId) return false;
      return f.topics.includes(topicId);
    }).length;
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