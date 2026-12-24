window.FormulaRegistry = (() => {
  const subjects = [];
  const subjectMap = new Map();
  const formulas = [];
  const formulaMap = new Map();
  const problems = [];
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

  function normalizeSubjectId(raw) {
    const s = String(raw || '').trim().toLowerCase();
    if (!s || s === 'math' || s === 'mesl' || s === 'eng-econ' || s === 'eng-sciences') return 'math';
    if (s.includes('machine') || s === 'mdsp') return 'machine-design';
    if (s.includes('power') || s.includes('refrig') || s === 'pipe') return 'power-plant';
    return s;
  }

  function normalizeProblemStatement(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/°/g, ' deg ')
      .replace(/\bdegrees?\b/g, 'deg')
      .replace(/[−–—]/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/([+=*/^<>])/g, ' $1 ')
      .replace(/(^|[\s(])-(?=[\s\d])/g, '$1 - ')
      .replace(/(\d|[a-z])-(?=\d)/g, '$1 - ')
      .replace(/[^a-z0-9+\-=/^*<>]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function canonicalizeSourceLabel(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    const mRef = s.match(/(?:math\s+)?refresher[\s_-]*(?:set[\s_-]*)?(\d+)/i);
    if (mRef) return `Refresher Set ${mRef[1]}`;
    const mRs = s.match(/^rs\s*[-_]?\s*(\d+)$/i);
    if (mRs) return `Refresher Set ${mRs[1]}`;
    return s;
  }

  function extractProblemSources(p) {
    const set = new Set();
    const add = (val) => {
      const c = canonicalizeSourceLabel(val);
      if (c) set.add(c);
    };
    if (Array.isArray(p.sources)) p.sources.forEach(add);
    if (p.set) add(p.set);
    if (Array.isArray(p.tags)) {
      p.tags.forEach(t => {
        if (/refresher[\s_-]*(?:set[\s_-]*)?\d+|^rs\d+$/i.test(String(t || ''))) {
          add(String(t).replace(/[-_]+/g, ' '));
        }
      });
    }
    const idMatch = String(p.id || '').match(/^rs(\d+)[-_]/i);
    if (idMatch) add(`Refresher Set ${idMatch[1]}`);
    const titleMatch = String(p.title || '').match(/^rs\s*(\d+)\b/i);
    if (titleMatch) add(`Refresher Set ${titleMatch[1]}`);
    return [...set];
  }

  const problemById = new Map();
  const problemByStem = new Map();
  const subjectProblemSeq = new Map();

  function registerProblems(list) {
    if (!Array.isArray(list)) return;
    list.forEach((p) => {
      if (!p || !p.id) return;
      const sub = normalizeSubjectId(p.subject);
      const sources = extractProblemSources(p);
      const stem = normalizeProblemStatement(p.statement);
      const stemKey = stem ? `${sub}:${stem}` : '';

      // Deduplicate by ID or normalized statement within the same subject, merging sources/tags/topics
      let existing = problemById.get(p.id) || (stemKey ? problemByStem.get(stemKey) : null);
      if (existing) {
        const mergedSources = new Set(Array.isArray(existing.sources) ? existing.sources : []);
        sources.forEach(s => mergedSources.add(s));
        existing.sources = [...mergedSources];
        if (existing.sources.length) existing.set = existing.sources[0];

        if (Array.isArray(p.tags) && p.tags.length) {
          const mergedTags = new Set(Array.isArray(existing.tags) ? existing.tags : []);
          p.tags.forEach(t => mergedTags.add(t));
          existing.tags = [...mergedTags];
        }
        if (Array.isArray(p.topics) && p.topics.length) {
          const mergedTopics = new Set(Array.isArray(existing.topics) ? existing.topics : []);
          p.topics.forEach(t => mergedTopics.add(t));
          existing.topics = [...mergedTopics];
        }
        if ((!existing.steps || !existing.steps.length) && Array.isArray(p.steps) && p.steps.length) {
          existing.steps = p.steps;
        }
        if (!existing.formula && p.formula) existing.formula = p.formula;
        if (!existing.given && p.given) existing.given = p.given;
        if (!existing.explanation && p.explanation) existing.explanation = p.explanation;
        return;
      }

      const nextNum = (subjectProblemSeq.get(sub) || 0) + 1;
      subjectProblemSeq.set(sub, nextNum);

      const clean = Object.assign({}, p, {
        subject: sub,
        title: `#${nextNum}`,
        sources
      });
      if (sources.length) clean.set = sources[0];

      problems.push(clean);
      problemById.set(clean.id, clean);
      if (stemKey) problemByStem.set(stemKey, clean);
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

  const topicVisuals = new Map();
  const problemFolderVisuals = new Map();
  const formulaProblemTopics = new Map();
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
    if (Array.isArray(pack.problems) && pack.problems.length) {
      registerProblems(pack.problems.map(pr => Object.assign({ subject: subId }, pr)));
    }
    if (pack.topicVisuals && typeof pack.topicVisuals === 'object') {
      Object.entries(pack.topicVisuals).forEach(([id, vis]) => {
        if (id && vis) topicVisuals.set(id, vis);
      });
    }
    if (pack.problemFolderVisuals && typeof pack.problemFolderVisuals === 'object') {
      Object.entries(pack.problemFolderVisuals).forEach(([name, vis]) => {
        if (name && vis) problemFolderVisuals.set(name, vis);
      });
    }
    if (pack.formulaProblemTopics && typeof pack.formulaProblemTopics === 'object') {
      Object.entries(pack.formulaProblemTopics).forEach(([fTopic, pTopics]) => {
        if (fTopic && Array.isArray(pTopics)) formulaProblemTopics.set(fTopic, pTopics.slice());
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

  function getProblemFolderVisual(folderName) {
    return problemFolderVisuals.get(folderName) || null;
  }

  function getProblemTopicsForFormulaTopic(topicId) {
    return formulaProblemTopics.get(topicId) || null;
  }

  return {
    registerSheetOrder,
    registerSubject,
    addTopics,
    registerMeta,
    registerFormulas,
    registerProblems,
    registerPack,
    flushPacks,
    getSubjects,
    getSubject,
    getTopics,
    getTopicLabel,
    getTopicVisual,
    getCalcSlides,
    getProblemFolderVisual,
    getProblemTopicsForFormulaTopic,
    getFormulas,
    getFormulaById,
    getProblems,
    getTopicCount
  };
})();