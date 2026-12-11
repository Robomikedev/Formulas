window.LessonPlans = (() => {
  const STORAGE_KEY = 'formulas-lessons-done';
  const units = [];
  const unitMap = new Map();
  const lessons = [];
  const lessonMap = new Map();
  let completed = new Set();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) completed = new Set(parsed.filter(Boolean));
      }
    } catch (e) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
    } catch (e) {}
  }

  function registerUnits(list) {
    if (!Array.isArray(list)) return;
    list.forEach((u) => {
      if (!u || !u.id) return;
      const item = Object.assign({ subject: 'math', order: 99, status: 'active' }, u);
      if (!unitMap.has(item.id)) units.push(item);
      else {
        const idx = units.findIndex(x => x.id === item.id);
        if (idx >= 0) units[idx] = item;
      }
      unitMap.set(item.id, item);
    });
    units.sort((a, b) => (a.order - b.order));
  }

  function registerLessons(list) {
    if (!Array.isArray(list)) return;
    list.forEach((raw) => {
      if (!raw || !raw.id) return;
      const item = Object.assign({ subject: 'math', order: 99, estMin: 5, formulaTopics: [], problemTopics: [], cards: [] }, raw);
      if (!lessonMap.has(item.id)) lessons.push(item);
      else {
        const idx = lessons.findIndex(x => x.id === item.id);
        if (idx >= 0) lessons[idx] = item;
      }
      lessonMap.set(item.id, item);
    });
    lessons.sort((a, b) => {
      const ua = unitMap.get(a.unitId)?.order ?? 99;
      const ub = unitMap.get(b.unitId)?.order ?? 99;
      return (ua - ub) || (a.order - b.order);
    });
  }

  function getUnits(subjectId = null) {
    return units.filter(u => !subjectId || subjectId === 'all' || u.subject === subjectId);
  }

  function getLessons(subjectId = null, unitId = null) {
    return lessons.filter(l => {
      if (subjectId && subjectId !== 'all' && l.subject !== subjectId) return false;
      if (unitId && l.unitId !== unitId) return false;
      return true;
    });
  }

  function getLessonById(id) {
    return lessonMap.get(id) || null;
  }

  function isCompleted(id) {
    return completed.has(id);
  }

  function markCompleted(id, done = true) {
    if (!id) return;
    if (done) completed.add(id);
    else completed.delete(id);
    saveProgress();
  }

  function getProgress(subjectId = 'math') {
    const list = getLessons(subjectId);
    const done = list.filter(l => completed.has(l.id)).length;
    return { done, total: list.length };
  }

  function getNextLesson(subjectId = 'math') {
    const list = getLessons(subjectId);
    return list.find(l => !completed.has(l.id)) || list[0] || null;
  }

  function getAdjacentLesson(currentId, delta) {
    const cur = lessonMap.get(currentId);
    if (!cur) return null;
    const list = getLessons(cur.subject);
    const idx = list.findIndex(l => l.id === currentId);
    if (idx < 0) return null;
    return list[idx + delta] || null;
  }

  loadProgress();

  // Register full Math MESL study roadmap (Units 1-2 active in Module 1; Units 3-6 ready for next batches)
  registerUnits([
    { id: 'u1-algebra',   subject: 'math', order: 1, title: 'Unit 1 · Algebra & Foundations',       desc: 'Equations, quadratics, word-problem blueprints, and progressions.' },
    { id: 'u2-geometry',  subject: 'math', order: 2, title: 'Unit 2 · Geometry & Mensuration',      desc: 'Triangles, circles, chords, polygons, and 3D solid volumes.' },
    { id: 'u3-trig-ag',   subject: 'math', order: 3, title: 'Unit 3 · Trigonometry & Analytic Geom', desc: 'Trig waves, conics, lines, and polar coordinates.', status: 'upcoming' },
    { id: 'u4-calculus',  subject: 'math', order: 4, title: 'Unit 4 · Calculus & Diff. Equations',  desc: 'Rates, optimization, curvature, areas, volumes, and ODEs.', status: 'upcoming' },
    { id: 'u5-prob-stat', subject: 'math', order: 5, title: 'Unit 5 · Probability & Statistics',    desc: 'Counting, permutations, combinations, and distributions.', status: 'upcoming' },
    { id: 'u6-econ-sci',  subject: 'math', order: 6, title: 'Unit 6 · Eng Econ & Sciences',         desc: 'Time value of money, annuities, mechanics, and thermo/fluids.', status: 'upcoming' }
  ]);

  return {
    registerUnits,
    registerLessons,
    getUnits,
    getLessons,
    getLessonById,
    isCompleted,
    markCompleted,
    getProgress,
    getNextLesson,
    getAdjacentLesson
  };
})();