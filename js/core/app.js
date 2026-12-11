/**
 * =========================================================================
 * 2. 2D VECTOR SVG DIAGRAM GENERATOR
 * =========================================================================
 */
let spotlightVars = new Set();

function normalizeVarKey(k) {
  if (!k) return '';
  return String(k)
    .trim()
    .replace(/&theta;/gi, 'θ')
    .replace(/&phi;/gi, 'φ')
    .replace(/&pi;/gi, 'π')
    .replace(/<sub>\s*([^<]+?)\s*<\/sub>/gi, '_$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, '');
}

function parseLegendKeys(rawSym) {
  return normalizeVarKey(rawSym)
    .split(',')
    .map(s => s.trim())
    .filter(s => s && s !== 'π');
}

function isVarSpotlighted(v) {
  return spotlightVars.size > 0 && spotlightVars.has(normalizeVarKey(v));
}

function getSpotlightColor(slideId, v, dark) {
  return dark ? '#E87452' : '#D45432';
}

function get2DSVG(id) {
  const dark = document.documentElement.classList.contains('dark');
  const meta = window.FormulaRegistry ? window.FormulaRegistry.getFormulaById(id) : null;
  const measure = (meta && meta.measure) ? meta.measure : 'area';

  const stroke = dark ? '#EDEDED' : '#181818';
  const accent = dark ? '#E87452' : '#D45432';
  const aux = dark ? '#757575' : '#7D7A72';
  const bgHole = dark ? '#1F1F1F' : '#FFFFFF';
  const labelColor = dark ? '#F0F0F0' : '#141414';

  const hatchId = `areaHatch-${id}`;
  const hatchStrongId = `areaHatchStrong-${id}`;
  const hatchBg = dark ? 'rgba(232, 116, 82, 0.10)' : 'rgba(212, 84, 50, 0.08)';
  const hatchLine = dark ? 'rgba(232, 116, 82, 0.24)' : 'rgba(212, 84, 50, 0.22)';
  const hatchStrongBg = dark ? 'rgba(232, 116, 82, 0.17)' : 'rgba(212, 84, 50, 0.14)';
  const hatchStrongLine = dark ? 'rgba(232, 116, 82, 0.34)' : 'rgba(212, 84, 50, 0.32)';

  const fill = measure === 'area'
    ? `url(#${hatchId})`
    : measure === 'perimeter'
      ? 'none'
      : (dark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(28, 28, 28, 0.025)');

  const fillHighlight = measure === 'area'
    ? `url(#${hatchStrongId})`
    : (dark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(212, 84, 50, 0.14)');

  const hasSpot = (typeof currentScreen === 'undefined' || currentScreen === 'slides') && spotlightVars.size > 0;
  const vc = (v, fb = accent) => {
    const baseCol = window.VarColors ? window.VarColors.getColor(id, v, fb) : fb;
    if (!hasSpot) return baseCol;
    if (isVarSpotlighted(v)) return getSpotlightColor(id, v, dark);
    return dark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(28, 28, 28, 0.16)';
  };

  const wrap = (inner) => `
    <svg viewBox="0 0 560 420" class="w-full h-full max-w-full max-h-full" role="img" aria-label="${id} diagram">
      <defs>
        <pattern id="${hatchId}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" fill="${hatchBg}"/>
          <line x1="0" y1="0" x2="0" y2="10" stroke="${hatchLine}" stroke-width="1.6"/>
        </pattern>
        <pattern id="${hatchStrongId}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="${hatchStrongBg}"/>
          <line x1="0" y1="0" x2="0" y2="9" stroke="${hatchStrongLine}" stroke-width="2"/>
        </pattern>
      </defs>
      ${inner}
    </svg>`;

  const txt = (x, y, content, color = labelColor, size = 26, anchor = 'middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" class="svg-label">${content}</text>`;

  const subTxt = (x, y, base, sub, color = labelColor, size = 26) =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" class="svg-label">${base}<tspan dy="6" font-size="${Math.round(size * 0.62)}" class="svg-label-upright">${sub}</tspan></text>`;

  if (window.GeometryBase && typeof window.GeometryBase.get2DSVG === 'function') {
    const baseSvg = window.GeometryBase.get2DSVG(id, {
      dark, stroke, fill, fillHighlight, accent, aux, bgHole, labelColor, vc, wrap, txt, subTxt
    });
    if (baseSvg) return baseSvg;
  }
  if (window.ExtraSlides && typeof window.ExtraSlides.get2DSVG === 'function') {
    const extraSvg = window.ExtraSlides.get2DSVG(id, {
      dark, stroke, fill, fillHighlight, accent, aux, bgHole, labelColor, vc, wrap, txt, subTxt
    });
    if (extraSvg) return extraSvg;
  }
  if (window.MeslDiagrams && typeof window.MeslDiagrams.get2DSVG === 'function') {
    const meslSvg = window.MeslDiagrams.get2DSVG(id, {
      dark, stroke, fill, fillHighlight, accent, aux, bgHole, labelColor, vc, wrap, txt, subTxt
    });
    if (meslSvg) return meslSvg;
  }
  return wrap('');
}

const Engine3D = window.Engine3D;
if (Engine3D && typeof Engine3D.setSpotlightProvider === 'function') {
  Engine3D.setSpotlightProvider(() => ({
    active: currentScreen === 'slides' && spotlightVars.size > 0,
    has: (v) => isVarSpotlighted(v),
    getColor: (id, v, dark) => getSpotlightColor(id, v, dark)
  }));
}

/**
 * =========================================================================
 * 4. SLIDE DECK CONTROLLER, MULTI-TOPIC PICKER, STUDY MODE & PWA
 * =========================================================================
 */
let currentScreen = 'home'; // 'home' | 'slides' | 'drill'
let homeTab = 'formulas';   // 'formulas' | 'problems'
let homeMode = 'view';      // 'view' | 'recall' | 'drill'
let homeDrillKind = 'mix';  // 'mix' | 'match' | 'blank'
let homeSelectedTopics = [];
let homeShuffle = false;
let homeFormulaQuery = '';
let homeStateReady = false;
let lastSavedSession = null;

// Home Problems & Elements State
let homeProbSubject = 'math';  // 'math' | 'machine-design' | 'power-plant'
let homeProbFolder = null;     // null (folders view) | topic group string
let homeProbMode = 'practice'; // 'practice' | 'quiz'
let homeProbQuery = '';
let homeProbShuffle = false;
let homeProbPage = 0;

let homeLessonSubject = 'math'; // 'math' | 'machine-design' | 'power-plant'
let homeElemSubject = 'math';  // 'math' | 'machine-design' | 'power-plant'
let homeElemQuery = '';
let homeElemPage = 0;

const HOME_PROB_PAGE_SIZE = 100;

const LEGACY_SLIDE_ID_MAP = {
  'trig-sine-law': 'law-of-sines',
  'trig-cosine-law': 'law-of-cosines',
  'alg-factoring-squares': 'alg-diff-squares',
  'alg-exponents': 'alg-exp-product',
  'alg-vieta': 'alg-vieta-sum',
  'alg-variation': 'alg-var-direct',
  'alg-partial-fractions': 'alg-pf-linear',
  'stat-mean-rms': 'stat-mean',
  'stat-sd-var': 'stat-sd-pop',
  'prog-ap': 'prog-ap-term',
  'prog-gp': 'prog-gp-term',
  'prog-means': 'prog-am',
  'trig-right': 'trig-sin',
  'trig-log-laws': 'trig-log-prod',
  'trig-pyth-ident': 'trig-pyth-sin-cos',
  'trig-sum-double': 'trig-sum-sin',
  'ag-midpoint-dist-slope': 'ag-midpoint',
  'ag-line-forms': 'ag-line-pt-slope',
  'ag-line-dist-angle': 'ag-pt-to-line',
  'ag-circle': 'ag-circle-std',
  'ag-parabola': 'ag-parabola-vert',
  'ag-ellipse': 'ag-ellipse-std',
  'ag-hyperbola': 'ag-hyperbola-std',
  'ag-polar': 'ag-polar-dist',
  'ag-solid-3d': 'ag-dist-3d',
  'dc-basic-rules': 'dc-power-rule',
  'dc-log-exp': 'dc-ln',
  'dc-trig': 'dc-sin',
  'dc-kinematics': 'dc-vel',
  'dc-tangent-normal': 'dc-tangent-line',
  'ic-power-exp': 'ic-power',
  'ic-trig': 'ic-sin',
  'ic-plane-area': 'ic-area-vert',
  'ic-vol-rev': 'ic-vol-ring',
  'de-separable-homog': 'de-separable',
  'de-2nd-order': 'de-2nd-distinct',
  'circle-arc-sector-deg': 'circle-arc-deg',
  'opt-cylinder-min-sa': 'opt-cyl-closed',
  'econ-discount': 'econ-discount-rate',
  'econ-compound-interest': 'econ-compound-future',
  'econ-continuous': 'econ-continuous-future',
  'econ-ordinary-annuity': 'econ-ord-annuity-p',
  'econ-continuous-annuity': 'econ-cont-annuity-p',
  'econ-annuity-due': 'econ-annuity-due-p',
  'econ-dep-db': 'econ-dep-db-rate',
  'econ-dep-soyd': 'econ-dep-soyd-dm',
  'econ-dep-macrs': 'econ-dep-macrs-y1',
  'sci-statics-forces': 'sci-force-x',
  'sci-rectilinear': 'sci-rect-vf',
  'sci-circular': 'sci-circ-w',
  'sci-projectile': 'sci-proj-range',
  'sci-work-energy': 'sci-work',
  'sci-impulse-momentum': 'sci-momentum',
  'sci-water-phases': 'sci-latent-heat',
  'sci-thermal-exp': 'sci-thermal-lin',
  'sci-ohms-wire': 'sci-ohms-law',
  'sci-series-parallel': 'sci-res-series',
  'sci-fluid-heads': 'sci-press-head',
  'sci-bubbles': 'sci-boyle',
  'sci-head-loss': 'sci-darcy',
  'sci-beams': 'sci-beam-ss-udl',
  'sci-machine-shop': 'sci-milling-time',
  'sci-ac-triangles': 'sci-ac-power',
  'sci-hydrostatic-plane': 'sci-hydro-force',
  'sci-hydrostatic-curved': 'sci-hydro-curved-v',
  'sci-moment-inertia': 'sci-ig-rect',
  'sci-bernoulli-pitot': 'sci-bernoulli'
};

function getAllFormulas() {
  return window.FormulaRegistry ? window.FormulaRegistry.getFormulas() : (window.GeometryBase ? window.GeometryBase.slides : []);
}

let activeSubject = 'math';
let selectedTopics = []; // empty = all topics in activeSubject
let filteredSlides = getAllFormulas();
let currentIndex = 0;

let studyMode = false;
let isFormulaRevealed = true;
let sessionMastered = new Set();
let masteredIds = new Set();        // Formulas Mastered Pool
let problemSets = [];               // Custom Exam Sets (per-set isolated progress)
let draftSetType = 'all';
let draftSetTopic = 'all';
let draftSetCount = '20';           // '10' | '20' | '30' | '50' | 'all'
let draftSetMode = 'quiz';          // 'quiz' | 'practice'
let draftSetShuffle = true;
let baseDeckCount = filteredSlides.length;
let shuffleMode = false;
let activeDetailTab = 'vars';

// DOM Elements
const svgContainer = document.getElementById('svgContainer');
const canvas3dWrapper = document.getElementById('canvas3dWrapper');
const autoRotateBtn = document.getElementById('autoRotateBtn');
const measurePill = document.getElementById('measurePill');
const measureSwatch = document.getElementById('measureSwatch');
const measureLabel = document.getElementById('measureLabel');

function updateMeasurePill(slide) {
  if (!measurePill || !measureLabel || !measureSwatch || !slide) return;
  const dark = document.documentElement.classList.contains('dark');
  const primaryTopic = Array.isArray(slide.topics) && slide.topics[0] ? slide.topics[0] : null;
  const topicLabel = (primaryTopic && window.FormulaRegistry)
    ? window.FormulaRegistry.getTopicLabel(primaryTopic)
    : (slide.category === '3d' ? '3D Solids' : '2D Geometry');
  const subColors = {
    'math': dark ? '#E87452' : '#D45432',
    'machine-design': dark ? '#5AC18E' : '#2B7A57',
    'power-plant': dark ? '#E6B14A' : '#B87B14'
  };
  measureLabel.textContent = topicLabel;
  measureSwatch.style.backgroundColor = subColors[slide.subject] || (dark ? '#E87452' : '#D45432');
}
const slideTitle = document.getElementById('slideTitle');
const formulaBox = document.getElementById('formulaBox');
const formulaOutput = document.getElementById('formulaOutput');
const breakdownStrip = document.getElementById('breakdownStrip');
const breakdownOutput = document.getElementById('breakdownOutput');
const variableLegend = document.getElementById('variableLegend');
const slideCounter = document.getElementById('slideCounter');
const progressBarFill = document.getElementById('progressBarFill');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const nextBtnLabel = document.getElementById('nextBtnLabel');
const viewNavGroup = document.getElementById('viewNavGroup');
const recallNavGroup = document.getElementById('recallNavGroup');
const footerRevealBtn = document.getElementById('footerRevealBtn');
const viewDoneModal = document.getElementById('viewDoneModal');
const viewDoneSub = document.getElementById('viewDoneSub');
const closeViewDoneBtn = document.getElementById('closeViewDoneBtn');
const viewDoneRecallBtn = document.getElementById('viewDoneRecallBtn');
const viewDoneDrillBtn = document.getElementById('viewDoneDrillBtn');
const viewDoneSolveBtn = document.getElementById('viewDoneSolveBtn');
const viewDoneRestartBtn = document.getElementById('viewDoneRestartBtn');
const viewDoneHomeBtn = document.getElementById('viewDoneHomeBtn');
const slideContainer = document.getElementById('slideContainer');
const themeColorMeta = document.getElementById('themeColorMeta');

const homeView = document.getElementById('homeView');
const homeTabLessons = document.getElementById('homeTabLessons');
const homeTabFormulas = document.getElementById('homeTabFormulas');
const homeTabProblems = document.getElementById('homeTabProblems');
const homeTabElements = document.getElementById('homeTabElements');
const homeLessonsPane = document.getElementById('homeLessonsPane');
const homeLessonSubjectChips = document.getElementById('homeLessonSubjectChips');
const homeLessonRoadmap = document.getElementById('homeLessonRoadmap');
const homeLessonDockRow = document.getElementById('homeLessonDockRow');
const homeLessonStartBtn = document.getElementById('homeLessonStartBtn');
const homeFormulasPane = document.getElementById('homeFormulasPane');
const homeProblemsPane = document.getElementById('homeProblemsPane');
const homeElementsPane = document.getElementById('homeElementsPane');
const homeFormulaDockRow = document.getElementById('homeFormulaDockRow');
const homeProblemDockRow = document.getElementById('homeProblemDockRow');
const homeProbSubjectChips = document.getElementById('homeProbSubjectChips');
const homeProblemSearch = document.getElementById('homeProblemSearch');
const homeProbSetsSection = document.getElementById('homeProbSetsSection');
const homeProbSetsList = document.getElementById('homeProbSetsList');
const homeProbFoldersWrap = document.getElementById('homeProbFoldersWrap');
const homeProbFolders = document.getElementById('homeProbFolders');
const homeProbListWrap = document.getElementById('homeProbListWrap');
const homeProbListHeader = document.getElementById('homeProbListHeader');
const homeProbList = document.getElementById('homeProbList');
const homeElemSubjectChips = document.getElementById('homeElemSubjectChips');
const homeElemSearch = document.getElementById('homeElemSearch');
const homeElemList = document.getElementById('homeElemList');
const openCreateSetBtn = document.getElementById('openCreateSetBtn');
const createSetModal = document.getElementById('createSetModal');
const closeCreateSetBtn = document.getElementById('closeCreateSetBtn');
const setNameInput = document.getElementById('setNameInput');
const setTypeChips = document.getElementById('setTypeChips');
const setTopicSelect = document.getElementById('setTopicSelect');
const setAvailCount = document.getElementById('setAvailCount');
const setCountChips = document.getElementById('setCountChips');
const setShuffleBtn = document.getElementById('setShuffleBtn');
const createSetSubmitBtn = document.getElementById('createSetSubmitBtn');
const homeProbModePracticeBtn = document.getElementById('homeProbModePracticeBtn');
const homeProbModeQuizBtn = document.getElementById('homeProbModeQuizBtn');
const homeProbShuffleBtn = document.getElementById('homeProbShuffleBtn');
const homeProbStartBtn = document.getElementById('homeProbStartBtn');

const slideStageEl = document.getElementById('slideStage');
const slideFooter = document.getElementById('slideFooter');
const problemStageEl = document.getElementById('problemStage');
const problemFooterEl = document.getElementById('problemFooter');
const lessonStageEl = document.getElementById('lessonStage');
const lessonFooterEl = document.getElementById('lessonFooter');
const homeBackBtn = document.getElementById('homeBackBtn');
const homeBrandBtn = document.getElementById('homeBrandBtn');
const homeBrandTitle = document.getElementById('homeBrandTitle');
const homeSubjectChips = document.getElementById('homeSubjectChips');
const homeFormulaSearch = document.getElementById('homeFormulaSearch');
const homeFormulaBrowseWrap = document.getElementById('homeFormulaBrowseWrap');
const homeFormulaSearchWrap = document.getElementById('homeFormulaSearchWrap');
const homeFormulaSearchHeader = document.getElementById('homeFormulaSearchHeader');
const homeFormulaSearchList = document.getElementById('homeFormulaSearchList');
const homeMasteryPill = document.getElementById('homeMasteryPill');
const homeQuickRow = document.getElementById('homeQuickRow');
const homeSelectedBar = document.getElementById('homeSelectedBar');
const homeSelectedLabel = document.getElementById('homeSelectedLabel');
const homeTopicGroups = document.getElementById('homeTopicGroups');
const homeClearTopicsBtn = document.getElementById('homeClearTopicsBtn');
const homeShuffleBtn = document.getElementById('homeShuffleBtn');
const homeModeViewBtn = document.getElementById('homeModeViewBtn');
const homeModeRecallBtn = document.getElementById('homeModeRecallBtn');
const homeModeDrillBtn = document.getElementById('homeModeDrillBtn');
const homeDrillKindBar = document.getElementById('homeDrillKindBar');
const overviewBtnEl = document.getElementById('overviewBtn');
const drillStageEl = document.getElementById('drillStage');
const homeStartBtn = document.getElementById('homeStartBtn');

const FORMULA_TO_PROB_TOPICS = {
  'algebra':         ['Algebra'],
  'prob-stat':       ['Prob & Stat'],
  'progressions':    ['Algebra'],
  'trigonometry':    ['Trigonometry'],
  'analytic-geom':   ['Analytic Geom'],
  'diff-calc':       ['Calculus'],
  'int-calc-de':     ['Calculus'],
  'econ-interest':   ['Eng Econ'],
  'econ-annuities':  ['Eng Econ'],
  'econ-depreciation':['Eng Econ'],
  'econ-eval':       ['Eng Econ'],
  'sci-statics':     ['Physics & EE'],
  'sci-dynamics':    ['Physics & EE'],
  'sci-thermo-ee':   ['Physics & EE', 'Thermo & Fluids'],
  'sci-fluids-shop': ['Thermo & Fluids']
};

function getMatchingProblems(scope = 'selected') {
  if (!window.FormulaRegistry) return [];
  let topicFilter = null;
  if (scope === 'selected' && selectedTopics.length > 0) {
    const mapped = new Set();
    selectedTopics.forEach(t => {
      const alias = (window.FormulaRegistry && window.FormulaRegistry.getProblemTopicsForFormulaTopic(t)) || FORMULA_TO_PROB_TOPICS[t];
      if (alias) alias.forEach(a => mapped.add(a));
      else mapped.add(t);
    });
    topicFilter = [...mapped];
  }
  return window.FormulaRegistry.getProblems({
    subjectId: activeSubject,
    topics: topicFilter
  });
}

function getAllSubjectProblems(subject = activeSubject) {
  return window.FormulaRegistry
    ? window.FormulaRegistry.getProblems({ subjectId: subject })
    : [];
}

function getValidProblemIdSet() {
  return new Set(getAllSubjectProblems('all').map(p => p.id));
}

function loadProblemSets() {
  const valid = getValidProblemIdSet();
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

function saveProblemSets() {
  try { localStorage.setItem('problem-sets', JSON.stringify(problemSets)); } catch (e) {}
}

function getProblemSetById(setId) {
  return problemSets.find(s => s.id === setId) || null;
}

function deleteProblemSet(setId) {
  problemSets = problemSets.filter(s => s.id !== setId);
  saveProblemSets();
  if (currentScreen === 'home') renderHomeProblemsPane();
}

function updateProblemSetProgress(setId, currentIdx, answersObj) {
  const s = getProblemSetById(setId);
  if (!s) return;
  if (Number.isInteger(currentIdx)) {
    s.currentIndex = Math.max(0, Math.min(Math.max(0, s.ids.length - 1), currentIdx));
  }
  if (answersObj && typeof answersObj === 'object') {
    s.answers = answersObj;
  }
  saveProblemSets();
}

function resetProblemSet(setId) {
  const s = getProblemSetById(setId);
  if (!s) return;
  s.answers = {};
  s.currentIndex = 0;
  saveProblemSets();
  if (currentScreen === 'home') renderHomeProblemsPane();
}

function openProblemSet(setId) {
  const s = getProblemSetById(setId);
  if (!s) return;
  const map = new Map(getAllSubjectProblems('all').map(p => [p.id, p]));
  const list = s.ids.map(id => map.get(id)).filter(Boolean);
  if (!list.length) return;
  showProblemView(list, {
    mode: s.mode,
    startIndex: s.currentIndex || 0,
    label: s.name,
    setId: s.id,
    initialAnswers: s.answers || {}
  });
}

const GEOMETRY_TOPIC_IDS = new Set([
  'triangles', 'quadrilaterals', 'polygons', 'circles',
  'prisms-cylinders', 'pyramids-cones', 'spheres', 'solids-general'
]);

function getProblemTopicGroup(prob) {
  const topics = Array.isArray(prob.topics) ? prob.topics : [];
  const groups = new Set();
  topics.forEach(t => {
    if (t === 'Elements') return;
    if (GEOMETRY_TOPIC_IDS.has(t)) groups.add('Geometry');
    else groups.add(t);
  });
  return [...groups];
}

function isElementProblem(p) {
  return !!(p && Array.isArray(p.topics) && p.topics.includes('Elements'));
}

function problemMatchesSearch(p, q) {
  if (!q) return true;
  const sourceList = Array.isArray(p.sources) ? p.sources : (p.set ? [p.set] : []);
  const sourceAliases = [];
  sourceList.forEach(src => {
    sourceAliases.push(src);
    const m = String(src).match(/refresher\s*set\s*(\d+)/i);
    if (m) sourceAliases.push(`rs${m[1]}`, `set ${m[1]}`);
  });
  const hay = [
    p.id,
    p.set || '',
    sourceAliases.join(' '),
    p.title || '',
    p.statement || '',
    Array.isArray(p.tags) ? p.tags.join(' ') : '',
    Array.isArray(p.choices) ? p.choices.join(' ') : '',
    Array.isArray(p.topics) ? p.topics.join(' ') : '',
    p.answer || ''
  ].join(' ').toLowerCase();
  return hay.includes(q);
}

function getFilteredHomeProblems() {
  const q = homeProbQuery.trim().toLowerCase();
  // When searching from Problems menu, search across all computational problems immediately
  const pool = q
    ? getAllSubjectProblems('all').filter(p => !isElementProblem(p))
    : getAllSubjectProblems(homeProbSubject).filter(p => !isElementProblem(p));

  return pool.filter(p => {
    if (!q && homeProbFolder && !getProblemTopicGroup(p).includes(homeProbFolder)) return false;
    return problemMatchesSearch(p, q);
  });
}

function getFilteredHomeElements() {
  const q = homeElemQuery.trim().toLowerCase();
  const pool = getAllSubjectProblems(homeElemSubject).filter(isElementProblem);
  return pool.filter(p => problemMatchesSearch(p, q));
}

function showProblemView(list, opts = {}) {
  clearSpotlight(true);
  closeDetailSheet();
  closeRecallSummary();
  closeViewDoneModal();
  if (window.FormulaDrill) window.FormulaDrill.stop();
  Engine3D.stop();
  currentScreen = 'problems';
  syncHeaderForScreen();
  if (window.ProblemStage) {
    window.ProblemStage.start(list, opts);
  }
}

function openProblemsModal(customList = null, customLabel = null, opts = {}) {
  let list = Array.isArray(customList) ? customList : null;
  if (!list) {
    if (currentScreen === 'home' || currentScreen === 'drill') {
      selectedTopics = [...homeSelectedTopics];
    }
    const scoped = getMatchingProblems('selected');
    list = scoped.length > 0 ? scoped : getMatchingProblems('all');
  }
  if (!list.length) return;
  showProblemView(list, {
    mode: opts.mode || homeProbMode || 'practice',
    startIndex: opts.startIndex || 0,
    label: customLabel || ''
  });
}

const studyAgainBtn = document.getElementById('studyAgainBtn');
const studyGotItBtn = document.getElementById('studyGotItBtn');
const recallSummaryModal = document.getElementById('recallSummaryModal');
const closeRecallSummaryBtn = document.getElementById('closeRecallSummaryBtn');
const summaryGotItCount = document.getElementById('summaryGotItCount');
const summaryRestartBtn = document.getElementById('summaryRestartBtn');
const summaryExitBtn = document.getElementById('summaryExitBtn');
const summarySolveBtn = document.getElementById('summarySolveBtn');

const detailTabVars = document.getElementById('detailTabVars');
const detailTabGuide = document.getElementById('detailTabGuide');
const detailTabExample = document.getElementById('detailTabExample');
const detailCard = document.getElementById('detailCard');
const detailSheetBackdrop = document.getElementById('detailSheetBackdrop');
const detailSheetHead = document.getElementById('detailSheetHead');
const detailSheetCloseBtn = document.getElementById('detailSheetCloseBtn');
const mobileDetailsBtn = document.getElementById('mobileDetailsBtn');

function isDetailSheetOpen() {
  return !!(detailCard && detailCard.classList.contains('is-sheet-open'));
}

function openDetailSheet(tab = null) {
  if (!detailCard) return;
  if (tab) setDetailTab(tab);
  detailCard.classList.add('is-sheet-open');
  document.body.classList.add('details-open');
  if (detailSheetBackdrop && window.innerWidth < 1024) {
    detailSheetBackdrop.classList.remove('hidden');
  }
  if (mobileDetailsBtn) {
    mobileDetailsBtn.setAttribute('aria-expanded', 'true');
    mobileDetailsBtn.classList.add('is-active');
  }
  setTimeout(fitAllMath, 30);
}

function closeDetailSheet() {
  if (!detailCard) return;
  detailCard.classList.remove('is-sheet-open');
  document.body.classList.remove('details-open');
  if (detailSheetBackdrop) detailSheetBackdrop.classList.add('hidden');
  if (mobileDetailsBtn) {
    mobileDetailsBtn.setAttribute('aria-expanded', 'false');
    mobileDetailsBtn.classList.remove('is-active');
  }
}
const panelVars = document.getElementById('panelVars');
const panelGuide = document.getElementById('panelGuide');
const panelExample = document.getElementById('panelExample');

const trapBox = document.getElementById('trapBox');
const trapText = document.getElementById('trapText');
const intuitionBox = document.getElementById('intuitionBox');
const intuitionBody = document.getElementById('intuitionBody');
const guideEmptyMsg = document.getElementById('guideEmptyMsg');

// ==================== UTILITY & PERSISTENCE ====================
function haptic(pattern = 10) {
  try {
    if (navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch (e) {}
}

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function queryDeckSlides({ subject = activeSubject, topics = selectedTopics, doShuffle = shuffleMode } = {}) {
  const list = window.FormulaRegistry
    ? window.FormulaRegistry.getFormulas({ subjectId: subject, topics })
    : (window.GeometryBase ? [...window.GeometryBase.slides] : []);
  return doShuffle ? shuffleArray(list) : list;
}

function getValidSlideIdSet() {
  return new Set(getAllFormulas().map(s => s.id));
}

function loadMasteredIds() {
  try {
    const raw = localStorage.getItem('formulas-mastered');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const validIds = getValidSlideIdSet();
        const migrated = parsed.map(id => LEGACY_SLIDE_ID_MAP[id] || id);
        const cleaned = [...new Set(migrated.filter(id => validIds.has(id)))];
        masteredIds = new Set(cleaned);
        if (cleaned.length !== parsed.length || cleaned.some((id, i) => id !== parsed[i])) saveMasteredIds();
      }
    }
  } catch (e) {}
}

function saveMasteredIds() {
  try {
    localStorage.setItem('formulas-mastered', JSON.stringify([...masteredIds]));
  } catch (e) {}
}

function saveSessionState() {
  if (currentScreen !== 'slides') return;
  try {
    const slideId = filteredSlides[currentIndex]?.id || null;
    const payload = {
      subject: activeSubject,
      topics: selectedTopics,
      slideId,
      shuffle: shuffleMode,
      studyMode
    };
    lastSavedSession = payload;
    localStorage.setItem('formulas-session', JSON.stringify(payload));
  } catch (e) {}
}

function saveHomeState() {
  if (!homeStateReady) return;
  try {
    const payload = {
      homeTab,
      activeSubject,
      homeMode,
      homeDrillKind,
      homeSelectedTopics,
      homeShuffle,
      homeProbSubject,
      homeProbMode,
      homeProbShuffle,
      homeElemSubject
    };
    localStorage.setItem('formulas-home-state', JSON.stringify(payload));
  } catch (e) {}
}

function loadHomeState() {
  try {
    const raw = localStorage.getItem('formulas-home-state');
    if (!raw) return false;
    const st = JSON.parse(raw);
    if (!st || typeof st !== 'object') return false;

    const validSub = (id) => {
      const norm = (id === 'eng-econ' || id === 'eng-sciences') ? 'math' : id;
      const def = (norm && window.FormulaRegistry) ? window.FormulaRegistry.getSubject(norm) : null;
      return (def && def.status === 'active') ? def.id : null;
    };

    if (st.homeTab === 'lessons' || st.homeTab === 'formulas' || st.homeTab === 'problems' || st.homeTab === 'elements') {
      homeTab = st.homeTab;
    }
    const sub = validSub(st.activeSubject);
    if (sub) activeSubject = sub;

    if (st.homeMode === 'view' || st.homeMode === 'recall' || st.homeMode === 'drill') {
      homeMode = st.homeMode;
    }
    if (st.homeDrillKind === 'mix' || st.homeDrillKind === 'match' || st.homeDrillKind === 'blank') {
      homeDrillKind = st.homeDrillKind;
    }
    if (Array.isArray(st.homeSelectedTopics)) {
      const validTopics = new Set((window.FormulaRegistry ? window.FormulaRegistry.getTopics(activeSubject) : []).map(t => t.id));
      homeSelectedTopics = st.homeSelectedTopics.filter(t => validTopics.has(t));
    }
    if (typeof st.homeShuffle === 'boolean') homeShuffle = st.homeShuffle;

    const pSub = validSub(st.homeProbSubject);
    if (pSub) homeProbSubject = pSub;
    if (st.homeProbMode === 'practice' || st.homeProbMode === 'quiz') homeProbMode = st.homeProbMode;
    if (typeof st.homeProbShuffle === 'boolean') homeProbShuffle = st.homeProbShuffle;

    const eSub = validSub(st.homeElemSubject);
    if (eSub) homeElemSubject = eSub;

    return true;
  } catch (e) {
    return false;
  }
}

function getActiveDeckLabel() {
  const count = baseDeckCount;
  if (!selectedTopics.length) return `${count} formulas`;
  const names = selectedTopics.map(t => window.FormulaRegistry ? window.FormulaRegistry.getTopicLabel(t) : t);
  if (names.length === 1) return `${names[0]} (${count})`;
  if (names.length === 2) return `${names[0]} + ${names[1]} (${count})`;
  return `${names[0]} + ${names.length - 1} more (${count})`;
}

// ==================== HOME LAUNCHER SCREEN ====================
const TOPIC_VISUALS = {
  'triangles': {
    tint: 'tint-indigo',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="14,4 4,23 24,23"/><line x1="14" y1="4" x2="14" y2="23" stroke-dasharray="2.5 2.5"/></svg>`
  },
  'quadrilaterals': {
    tint: 'tint-amber',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="7,7 24,7 21,21 4,21"/></svg>`
  },
  'polygons': {
    tint: 'tint-violet',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="14,3 23,8.5 23,19.5 14,25 5,19.5 5,8.5"/></svg>`
  },
  'circles': {
    tint: 'tint-mint',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="9.5"/><line x1="14" y1="14" x2="23.5" y2="14"/><circle cx="14" cy="14" r="1.5" fill="currentColor"/></svg>`
  },
  'prisms-cylinders': {
    tint: 'tint-sky',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><ellipse cx="14" cy="7.5" rx="8" ry="3.2"/><path d="M6,7.5 V20.5 C6,22.3 9.6,23.7 14,23.7 C18.4,23.7 22,22.3 22,20.5 V7.5"/></svg>`
  },
  'pyramids-cones': {
    tint: 'tint-rose',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M14,4 L5,21 C5,22.8 9,24 14,24 C19,24 23,22.8 23,21 Z"/><ellipse cx="14" cy="21" rx="9" ry="2.8" stroke-dasharray="2.5 2.5"/></svg>`
  },
  'spheres': {
    tint: 'tint-mint',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="9.5"/><ellipse cx="14" cy="14" rx="9.5" ry="3.6"/></svg>`
  },
  'solids-general': {
    tint: 'tint-indigo',
    svg: `<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="14" cy="14" rx="10" ry="6"/><ellipse cx="14" cy="14" rx="4.2" ry="2.2"/></svg>`
  }
};

function syncHeaderForScreen() {
  document.body.dataset.screen = currentScreen;
  const onHome = currentScreen === 'home';
  const onSlides = currentScreen === 'slides';
  const onDrill = currentScreen === 'drill';
  const onProblems = currentScreen === 'problems';
  const onLessons = currentScreen === 'lessons';

  if (homeView) homeView.classList.toggle('hidden', !onHome);
  if (slideStageEl) slideStageEl.classList.toggle('hidden', !onSlides);
  if (slideFooter) slideFooter.classList.toggle('hidden', !onSlides);
  if (drillStageEl) drillStageEl.classList.toggle('hidden', !onDrill);
  if (problemStageEl) problemStageEl.classList.toggle('hidden', !onProblems);
  if (problemFooterEl) problemFooterEl.classList.toggle('hidden', !onProblems);
  if (lessonStageEl) lessonStageEl.classList.toggle('hidden', !onLessons);
  if (lessonFooterEl) lessonFooterEl.classList.toggle('hidden', !onLessons);

  if (homeBackBtn) {
    homeBackBtn.classList.toggle('hidden', onHome);
    homeBackBtn.classList.toggle('flex', !onHome);
  }
  if (homeBrandBtn) {
    homeBrandBtn.classList.remove('hidden');
    homeBrandBtn.classList.add('flex');
  }

  if (overviewBtnEl) {
    overviewBtnEl.classList.toggle('hidden', !onHome);
    overviewBtnEl.classList.toggle('flex', onHome);
  }
}
let builtHomeSubject = null;

function buildHomeGrid() {
  if (!homeView || !window.FormulaRegistry) return;
  builtHomeSubject = activeSubject;

  const subjects = window.FormulaRegistry.getSubjects();
  homeSubjectChips.innerHTML = subjects.map(sub => {
    const isPlanned = sub.status === 'planned';
    const isActive = sub.id === activeSubject;
    return `
      <button type="button" data-home-sub="${sub.id}" class="subject-chip ${isActive ? 'is-active' : ''}" ${isPlanned ? 'disabled' : ''}>
        ${sub.shortName}
      </button>
    `;
  }).join('');

  homeSubjectChips.querySelectorAll('[data-home-sub]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.disabled || btn.dataset.homeSub === activeSubject) return;
      activeSubject = btn.dataset.homeSub;
      homeSelectedTopics = [];
      selectedTopics = [];
      renderHomeView();
    });
  });

  const topics = window.FormulaRegistry.getTopics(activeSubject);
  if (topics.length === 0) {
    const subObj = window.FormulaRegistry.getSubject(activeSubject);
    const subName = subObj ? subObj.name : activeSubject;
    homeTopicGroups.innerHTML = `
      <div class="nb-well p-6 text-center space-y-1">
        <p class="text-sm font-bold">No ${subName} formulas yet</p>
        <p class="text-xs nb-muted">Subcategories and formulas added to ${subName} will appear here.</p>
      </div>
    `;
    return;
  }
  const grouped = new Map();
  topics.forEach(t => {
    const g = t.group === '2D Plane Geometry' ? '2D' : t.group === '3D Solid Mensuration' ? '3D' : (t.group || 'Topics');
    if (!grouped.has(g)) grouped.set(g, []);
    grouped.get(g).push(t);
  });

  let topicsHtml = '';
  grouped.forEach((items, groupName) => {
    topicsHtml += `
      <div class="space-y-2">
        <p class="text-[11px] font-bold uppercase tracking-wider nb-muted">${groupName}</p>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          ${items.map(t => {
            const cnt = window.FormulaRegistry.getTopicCount(t.id, activeSubject);
            const vis = TOPIC_VISUALS[t.id] || (window.FormulaRegistry && window.FormulaRegistry.getTopicVisual(t.id)) || (window.MeslDiagrams && window.MeslDiagrams.getTopicVisual(t.id)) || { tint: 'tint-indigo', svg: '' };
            return `
              <button type="button" data-home-topic="${t.id}" class="bento-card">
                <div class="flex items-start justify-between gap-2 w-full">
                  <div class="bento-art ${vis.tint}">${vis.svg}</div>
                  <div class="bento-badge-row">
                    <span class="bento-count tabular-nums">${cnt}</span>
                    <span class="bento-check" aria-hidden="true">
                      <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </span>
                  </div>
                </div>
                <div class="w-full space-y-1.5">
                  <p class="text-xs sm:text-sm font-bold leading-tight truncate">${t.name}</p>
                  <div class="bento-bar-track">
                    <div class="bento-bar-fill" style="width:0%"></div>
                  </div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  });
  homeTopicGroups.innerHTML = topicsHtml;

  homeTopicGroups.querySelectorAll('[data-home-topic]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.homeTopic;
      if (homeSelectedTopics.includes(id)) {
        homeSelectedTopics = homeSelectedTopics.filter(x => x !== id);
      } else {
        homeSelectedTopics = [...homeSelectedTopics, id];
      }
      renderHomeView();
    });
  });
}

function getSetCandidateProblems(type = draftSetType, topic = draftSetTopic, subject = homeProbSubject) {
  const all = getAllSubjectProblems(subject);
  return all.filter(p => {
    const isElement = Array.isArray(p.topics) && p.topics.includes('Elements');
    if (type === 'computational' && isElement) return false;
    if (type === 'elements' && !isElement) return false;
    if (topic !== 'all') {
      if (!getProblemTopicGroup(p).includes(topic)) return false;
    }
    return true;
  });
}

function renderCreateSetModal() {
  if (!createSetModal) return;
  const allProbs = getAllSubjectProblems(homeProbSubject);

  if (setTopicSelect) {
    const topicSet = new Set();
    allProbs.forEach(p => getProblemTopicGroup(p).forEach(g => topicSet.add(g)));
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

  const avail = getSetCandidateProblems(draftSetType, draftSetTopic).length;
  const desired = draftSetCount === 'all' ? avail : Math.min(avail, Number(draftSetCount) || 20);

  if (setAvailCount) {
    setAvailCount.textContent = `${avail} available`;
  }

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

function openCreateSetModal() {
  if (!createSetModal) return;
  draftSetType = homeTab === 'elements' ? 'elements' : 'computational';
  draftSetTopic = homeProbFolder || 'all';
  draftSetCount = '20';
  draftSetMode = 'quiz';
  draftSetShuffle = true;
  if (setNameInput) setNameInput.value = '';
  renderCreateSetModal();
  createSetModal.classList.remove('hidden');
  createSetModal.classList.add('flex');
}

function closeCreateSetModal() {
  if (!createSetModal) return;
  createSetModal.classList.add('hidden');
  createSetModal.classList.remove('flex');
}

function submitCreateSet() {
  const candidates = getSetCandidateProblems(draftSetType, draftSetTopic);
  if (!candidates.length) return;
  const pool = draftSetShuffle ? shuffleArray(candidates) : candidates.slice();
  const count = draftSetCount === 'all' ? pool.length : Math.min(pool.length, Number(draftSetCount) || 20);
  const picked = pool.slice(0, count);

  const customName = setNameInput ? setNameInput.value.trim() : '';
  const typeLbl = draftSetType === 'computational' ? 'Computational' : draftSetType === 'elements' ? 'Elements' : 'Mixed';
  const scopeLbl = draftSetTopic !== 'all' ? draftSetTopic : typeLbl;
  const name = customName || `${scopeLbl} | ${picked.length}`;

  const newSet = {
    id: `set-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    subject: homeProbSubject,
    mode: draftSetMode,
    ids: picked.map(p => p.id),
    answers: {},
    currentIndex: 0,
    createdAt: Date.now()
  };

  problemSets.unshift(newSet);
  saveProblemSets();
  closeCreateSetModal();
  openProblemSet(newSet.id);
}

const PROB_FOLDER_VISUALS = {
  'Algebra':        { tint: 'tint-rose',    svg: '<svg viewBox="0 0 40 40" class="w-full h-full"><text x="20" y="27" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="18" fill="currentColor">x²</text></svg>' },
  'Trigonometry':   { tint: 'tint-indigo',  svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><polygon points="8,31 33,31 33,10"/><path d="M 16,31 A 8,8 0 0 0 14,26"/></svg>' },
  'Geometry':       { tint: 'tint-mint',    svg: '<svg class="w-6 h-6" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="14,4 4,23 24,23"/><line x1="14" y1="4" x2="14" y2="23" stroke-dasharray="2.5 2.5"/></svg>' },
  'Analytic Geom':  { tint: 'tint-emerald', svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="20" x2="34" y2="20"/><line x1="20" y1="6" x2="20" y2="34"/><ellipse cx="20" cy="20" rx="12" ry="7"/></svg>' },
  'Calculus':       { tint: 'tint-amber',   svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M 24,8 C 19,8 20,32 15,32"/><line x1="16" y1="20" x2="24" y2="20"/></svg>' },
  'Prob & Stat':    { tint: 'tint-sky',     svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="7" y="22" width="6" height="11" rx="1"/><rect x="17" y="10" width="6" height="23" rx="1"/><rect x="27" y="16" width="6" height="17" rx="1"/></svg>' },
  'Eng Econ':       { tint: 'tint-emerald', svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,30 15,24 24,18 34,9"/><circle cx="34" cy="9" r="2.2" fill="currentColor"/></svg>' },
  'Physics & EE':   { tint: 'tint-violet',  svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22,6 11,22 20,22 18,34 29,18 20,18 22,6"/></svg>' },
  'Thermo & Fluids':{ tint: 'tint-indigo',  svg: '<svg viewBox="0 0 40 40" class="w-full h-full" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M 20,8 C 20,8 10,19 10,25 A 10,10 0 0 0 30,25 C 30,19 20,8 20,8 Z"/></svg>' }
};

function renderPaginatedProblemRows(containerEl, matches, pageState, setPageFn, emptyTitle, emptySub) {
  if (!containerEl) return;
  if (matches.length === 0) {
    containerEl.innerHTML = `
      <div class="nb-well p-6 text-center space-y-1">
        <p class="text-xs sm:text-sm font-bold">${emptyTitle}</p>
        ${emptySub ? `<p class="text-xs nb-muted">${emptySub}</p>` : ''}
      </div>
    `;
    return;
  }

  const totalPages = Math.max(1, Math.ceil(matches.length / HOME_PROB_PAGE_SIZE));
  let curPage = pageState;
  if (curPage >= totalPages) curPage = totalPages - 1;
  if (curPage < 0) curPage = 0;
  if (curPage !== pageState) setPageFn(curPage, false);

  const start = curPage * HOME_PROB_PAGE_SIZE;
  const pageItems = matches.slice(start, start + HOME_PROB_PAGE_SIZE);
  const end = start + pageItems.length;

  const rowsHtml = pageItems.map((p, i) => `
      <button type="button" data-open-prob="${p.id}" class="prob-list-row">
        <div class="min-w-0 flex-1 flex items-center gap-2.5">
          <span class="text-xs font-bold font-mono nb-muted shrink-0 tabular-nums">#${start + i + 1}</span>
          <p class="text-xs sm:text-sm font-medium truncate">${p.statement}</p>
        </div>
      </button>
    `).join('');

  const makePager = (pos) => totalPages > 1 ? `
    <div class="flex items-center justify-between gap-2 ${pos === 'top' ? 'pb-1.5' : 'pt-2'}">
      <button type="button" data-prob-page="prev" class="nb-btn h-9 px-3 text-xs font-bold" ${curPage === 0 ? 'disabled' : ''}>
        &larr; Prev
      </button>
      <span class="text-xs font-bold font-mono nb-muted tabular-nums">${start + 1}&ndash;${end} of ${matches.length}</span>
      <button type="button" data-prob-page="next" class="nb-btn-primary h-9 px-3.5 text-xs font-bold" ${curPage >= totalPages - 1 ? 'disabled' : ''}>
        Next &rarr;
      </button>
    </div>
  ` : '';

  containerEl.innerHTML = makePager('top') + rowsHtml + makePager('bottom');

  containerEl.querySelectorAll('[data-open-prob]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openProb;
      const startIdx = Math.max(0, matches.findIndex(p => p.id === id));
      showProblemView(matches, { mode: homeProbMode, startIndex: startIdx, label: matches[startIdx]?.title || 'Problems' });
    });
  });

  const scrollTopHome = () => {
    const scroller = homeView ? homeView.querySelector('.home-scroll') : null;
    if (scroller) scroller.scrollTop = 0;
  };
  containerEl.querySelectorAll('[data-prob-page="prev"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (curPage > 0) { setPageFn(curPage - 1, true); scrollTopHome(); }
    });
  });
  containerEl.querySelectorAll('[data-prob-page="next"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (curPage < totalPages - 1) { setPageFn(curPage + 1, true); scrollTopHome(); }
    });
  });
}

function renderSubjectChipRow(containerEl, activeId, onPick) {
  if (!containerEl || !window.FormulaRegistry) return;
  const subjects = window.FormulaRegistry.getSubjects();
  containerEl.innerHTML = subjects.map(sub => `
    <button type="button" data-bank-sub="${sub.id}" class="subject-chip ${sub.id === activeId ? 'is-active' : ''}">
      ${sub.shortName}
    </button>
  `).join('');
  containerEl.querySelectorAll('[data-bank-sub]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.bankSub === activeId) return;
      onPick(btn.dataset.bankSub);
    });
  });
}

function syncProblemDock(matchCount) {
  if (homeProbModePracticeBtn) homeProbModePracticeBtn.classList.toggle('is-active', homeProbMode === 'practice');
  if (homeProbModeQuizBtn) homeProbModeQuizBtn.classList.toggle('is-active', homeProbMode === 'quiz');
  if (homeProbShuffleBtn) {
    homeProbShuffleBtn.classList.toggle('is-active', homeProbShuffle);
    homeProbShuffleBtn.setAttribute('aria-pressed', String(homeProbShuffle));
  }
  if (homeProbStartBtn) {
    const verb = homeProbMode === 'quiz' ? 'Start Quiz' : 'Start Practice';
    homeProbStartBtn.textContent = matchCount > 0 ? `${verb} (${matchCount})` : verb;
    homeProbStartBtn.disabled = matchCount === 0;
  }
}

function renderHomeProblemsPane() {
  if (!homeProblemsPane) return;
  saveHomeState();

  renderSubjectChipRow(homeProbSubjectChips, homeProbSubject, (nextSub) => {
    homeProbSubject = nextSub;
    homeProbFolder = null;
    homeProbPage = 0;
    renderHomeProblemsPane();
  });

  const q = homeProbQuery.trim();
  const isSearching = q.length > 0;
  const inFolder = !isSearching && homeProbFolder !== null;
  const showList = isSearching || inFolder;

  // Show Exam Sets on Problems root (folder overview)
  if (homeProbSetsSection) {
    homeProbSetsSection.classList.toggle('hidden', showList);
  }
  if (!showList && homeProbSetsList) {
    const subSets = problemSets.filter(s => (s.subject || 'math') === homeProbSubject);
    if (subSets.length === 0) {
      homeProbSetsList.classList.add('hidden');
      homeProbSetsList.innerHTML = '';
    } else {
      homeProbSetsList.classList.remove('hidden');
      homeProbSetsList.innerHTML = subSets.map(s => {
        const total = s.ids.length;
        const ansEntries = Object.values(s.answers || {});
        const answered = ansEntries.length;
        const correct = ansEntries.filter(a => a && a.isCorrect).length;
        const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
        const scorePart = answered > 0 ? ` | ${Math.round((correct / answered) * 100)}%` : '';
        return `
          <div data-open-set="${s.id}" class="exam-set-card" role="button" tabindex="0">
            <div class="min-w-0 flex-1 space-y-1.5">
              <div class="flex items-center gap-1.5">
                <span class="text-xs sm:text-sm font-bold truncate">${String(s.name).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span>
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

      homeProbSetsList.querySelectorAll('[data-open-set]').forEach(card => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('[data-del-set]')) return;
          openProblemSet(card.dataset.openSet);
        });
      });
      homeProbSetsList.querySelectorAll('[data-del-set]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          deleteProblemSet(btn.dataset.delSet);
        });
      });
    }
  }

  if (homeProbFoldersWrap) homeProbFoldersWrap.classList.toggle('hidden', showList);
  if (homeProbListWrap) homeProbListWrap.classList.toggle('hidden', !showList);

  const matches = getFilteredHomeProblems();

  if (!showList) {
    // Render Topic Folders (Bento grid matching Formulas)
    if (homeProbFolders) {
      const subObj = window.FormulaRegistry ? window.FormulaRegistry.getSubject(homeProbSubject) : null;
      const subName = subObj ? subObj.name : homeProbSubject;
      const subProbs = getAllSubjectProblems(homeProbSubject).filter(p => !isElementProblem(p));

      if (subProbs.length === 0) {
        homeProbFolders.className = '';
        homeProbFolders.innerHTML = `
          <div class="nb-well p-6 text-center space-y-1">
            <p class="text-sm font-bold">No ${subName} problems yet</p>
            <p class="text-xs nb-muted">Topic folders for ${subName} will appear here once added.</p>
          </div>
        `;
      } else {
        const counts = new Map();
        subProbs.forEach(p => {
          getProblemTopicGroup(p).forEach(g => counts.set(g, (counts.get(g) || 0) + 1));
        });
        const folderNames = [...counts.keys()].sort();
        homeProbFolders.className = 'grid grid-cols-2 sm:grid-cols-4 gap-2.5';
        homeProbFolders.innerHTML = folderNames.map(name => {
          const cnt = counts.get(name) || 0;
          const vis = PROB_FOLDER_VISUALS[name] || (window.FormulaRegistry && window.FormulaRegistry.getProblemFolderVisual(name)) || { tint: 'tint-indigo', svg: '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>' };
          return `
            <button type="button" data-prob-folder="${name}" class="bento-card">
              <div class="flex items-start justify-between gap-2 w-full">
                <div class="bento-art ${vis.tint}">${vis.svg}</div>
                <span class="bento-count tabular-nums">${cnt}</span>
              </div>
              <div class="w-full flex items-center justify-between gap-1.5">
                <p class="text-xs sm:text-sm font-bold leading-tight truncate">${name}</p>
                <svg class="w-3.5 h-3.5 nb-muted shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </div>
            </button>
          `;
        }).join('');

        homeProbFolders.querySelectorAll('[data-prob-folder]').forEach(btn => {
          btn.addEventListener('click', () => {
            homeProbFolder = btn.dataset.probFolder;
            homeProbPage = 0;
            renderHomeProblemsPane();
            const scroller = homeView ? homeView.querySelector('.home-scroll') : null;
            if (scroller) scroller.scrollTop = 0;
          });
        });
      }
    }
  } else {
    // Render Folder / Search Header + List View
    if (homeProbListHeader) {
      if (isSearching) {
        homeProbListHeader.innerHTML = `
          <span class="text-xs font-bold nb-muted">Search results (${matches.length})</span>
          <button type="button" id="homeProbClearSearchBtn" class="text-xs font-bold nb-accent">Clear</button>
        `;
        const clr = document.getElementById('homeProbClearSearchBtn');
        if (clr) {
          clr.addEventListener('click', () => {
            homeProbQuery = '';
            homeProbPage = 0;
            if (homeProblemSearch) homeProblemSearch.value = '';
            renderHomeProblemsPane();
          });
        }
      } else {
        const subObj = window.FormulaRegistry ? window.FormulaRegistry.getSubject(homeProbSubject) : null;
        const subName = subObj ? subObj.name : homeProbSubject;
        homeProbListHeader.innerHTML = `
          <button type="button" id="homeProbFolderBackBtn" class="nb-btn h-8 px-2.5 text-xs font-bold inline-flex items-center gap-1 shrink-0">
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            <span>Folders</span>
          </button>
          <span class="text-xs sm:text-sm font-bold truncate flex-1">${subName} &rsaquo; ${homeProbFolder}</span>
          <span class="text-[11px] font-bold font-mono nb-muted shrink-0 tabular-nums">${matches.length}</span>
        `;
        const backBtn = document.getElementById('homeProbFolderBackBtn');
        if (backBtn) {
          backBtn.addEventListener('click', () => {
            homeProbFolder = null;
            homeProbPage = 0;
            renderHomeProblemsPane();
          });
        }
      }
    }

    renderPaginatedProblemRows(
      homeProbList,
      matches,
      homeProbPage,
      (p, rerender) => { homeProbPage = p; if (rerender) renderHomeProblemsPane(); },
      'No matching problems',
      ''
    );
  }

  syncProblemDock(matches.length);
}

function renderHomeLessonsPane() {
  if (!homeLessonsPane || !window.LessonPlans) return;
  saveHomeState();

  renderSubjectChipRow(homeLessonSubjectChips, homeLessonSubject, (nextSub) => {
    homeLessonSubject = nextSub;
    renderHomeLessonsPane();
  });

  const prog = window.LessonPlans.getProgress(homeLessonSubject);
  if (homeMasteryPill) {
    homeMasteryPill.classList.remove('hidden');
    homeMasteryPill.textContent = prog.total > 0 ? `${prog.done}/${prog.total} done` : '—';
  }

  const units = window.LessonPlans.getUnits(homeLessonSubject);
  const subObj = window.FormulaRegistry ? window.FormulaRegistry.getSubject(homeLessonSubject) : null;
  const subName = subObj ? subObj.name : homeLessonSubject;

  if (!units.length) {
    if (homeLessonRoadmap) {
      homeLessonRoadmap.innerHTML = `
        <div class="nb-well p-6 text-center space-y-1">
          <p class="text-sm font-bold">No ${subName} lessons yet</p>
          <p class="text-xs nb-muted">Guided lesson plans for ${subName} will appear here.</p>
        </div>
      `;
    }
    if (homeLessonStartBtn) {
      homeLessonStartBtn.textContent = 'No Lessons Yet';
      homeLessonStartBtn.disabled = true;
    }
    return;
  }

  let seq = 0;
  let htmlOut = '';
  units.forEach((u) => {
    const uLessons = window.LessonPlans.getLessons(homeLessonSubject, u.id);
    if (uLessons.length === 0) {
      htmlOut += `
        <div class="lesson-unit-upcoming flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-xs font-bold truncate">${u.title}</p>
            <p class="text-[11px] nb-muted truncate">${u.desc || ''}</p>
          </div>
          <span class="prob-mode-pill shrink-0">Next Batch</span>
        </div>
      `;
      return;
    }

    htmlOut += `
      <div class="space-y-2">
        <div class="flex items-baseline justify-between gap-2">
          <p class="text-[11px] font-bold uppercase tracking-wider nb-muted">${u.title}</p>
          <span class="text-[11px] font-mono nb-muted">${uLessons.filter(l => window.LessonPlans.isCompleted(l.id)).length}/${uLessons.length}</span>
        </div>
        <div class="space-y-2">
          ${uLessons.map((l) => {
            seq++;
            const done = window.LessonPlans.isCompleted(l.id);
            const num = String(seq).padStart(2, '0');
            return `
              <button type="button" data-open-lesson="${l.id}" class="lesson-roadmap-card ${done ? 'is-done' : ''}">
                <span class="lesson-num-badge">${done ? '✓' : num}</span>
                <div class="min-w-0 flex-1">
                  <p class="text-xs sm:text-sm font-bold leading-snug truncate">${l.title}</p>
                  <p class="text-[11px] sm:text-xs nb-muted truncate">${l.subtitle || ''}</p>
                </div>
                <span class="text-[11px] font-mono nb-muted shrink-0 tabular-nums">${l.cards.length} cards</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  });

  if (homeLessonRoadmap) {
    homeLessonRoadmap.innerHTML = htmlOut;
    homeLessonRoadmap.querySelectorAll('[data-open-lesson]').forEach(btn => {
      btn.addEventListener('click', () => showLessonView(btn.dataset.openLesson));
    });
  }

  const nextLesson = window.LessonPlans.getNextLesson(homeLessonSubject);
  if (homeLessonStartBtn) {
    if (nextLesson) {
      homeLessonStartBtn.disabled = false;
      homeLessonStartBtn.textContent = prog.done > 0 && prog.done < prog.total
        ? `Continue: ${nextLesson.title}`
        : `Start: ${nextLesson.title}`;
      homeLessonStartBtn.dataset.targetLesson = nextLesson.id;
    } else {
      homeLessonStartBtn.disabled = true;
      homeLessonStartBtn.textContent = 'No Lessons';
      homeLessonStartBtn.dataset.targetLesson = '';
    }
  }
}

function renderHomeElementsPane() {
  if (!homeElementsPane) return;
  saveHomeState();

  renderSubjectChipRow(homeElemSubjectChips, homeElemSubject, (nextSub) => {
    homeElemSubject = nextSub;
    homeElemPage = 0;
    renderHomeElementsPane();
  });

  const subObj = window.FormulaRegistry ? window.FormulaRegistry.getSubject(homeElemSubject) : null;
  const subName = subObj ? subObj.name : homeElemSubject;
  const matches = getFilteredHomeElements();
  const isSearching = homeElemQuery.trim().length > 0;

  renderPaginatedProblemRows(
    homeElemList,
    matches,
    homeElemPage,
    (p, rerender) => { homeElemPage = p; if (rerender) renderHomeElementsPane(); },
    isSearching ? 'No matching elements' : `No ${subName} elements yet`,
    isSearching ? '' : `Elements & theories added to ${subName} will appear here directly.`
  );

  syncProblemDock(matches.length);
}

function getFilteredHomeFormulas() {
  const q = homeFormulaQuery.trim().toLowerCase();
  if (!q) {
    return queryDeckSlides({
      subject: activeSubject,
      topics: homeSelectedTopics,
      doShuffle: false
    });
  }
  return getAllFormulas().filter(item => slideMatchesQuery(item, q));
}

function renderHomeFormulaSearch(matches) {
  if (!homeFormulaSearchWrap || !homeFormulaSearchList) return;
  if (homeFormulaSearchHeader) {
    homeFormulaSearchHeader.innerHTML = `
      <span class="text-xs font-bold nb-muted">Search results (${matches.length})</span>
      <button type="button" id="homeFormulaClearSearchBtn" class="text-xs font-bold nb-accent">Clear</button>
    `;
    const clr = document.getElementById('homeFormulaClearSearchBtn');
    if (clr) {
      clr.addEventListener('click', () => {
        homeFormulaQuery = '';
        if (homeFormulaSearch) homeFormulaSearch.value = '';
        renderHomeView();
      });
    }
  }

  if (matches.length === 0) {
    homeFormulaSearchList.innerHTML = `
      <div class="nb-well p-6 text-center space-y-1">
        <p class="text-xs sm:text-sm font-bold">No matching formulas</p>
        <p class="text-xs nb-muted">Try a different title, topic, or variable name.</p>
      </div>
    `;
    return;
  }

  homeFormulaSearchList.innerHTML = matches.map(item => {
    const topicLbl = (item.topics && item.topics[0] && window.FormulaRegistry)
      ? window.FormulaRegistry.getTopicLabel(item.topics[0])
      : (item.category === '3d' ? '3D' : '2D');
    return `
      <button type="button" data-open-formula="${item.id}" class="prob-list-row">
        <div class="min-w-0 flex-1 flex items-center justify-between gap-2.5">
          <span class="text-xs sm:text-sm font-bold truncate">${item.title}</span>
          <span class="prob-mode-pill shrink-0">${topicLbl}</span>
        </div>
      </button>
    `;
  }).join('');

  homeFormulaSearchList.querySelectorAll('[data-open-formula]').forEach(btn => {
    btn.addEventListener('click', () => {
      jumpToSlideById(btn.dataset.openFormula);
    });
  });
}

function renderHomeView() {
  if (!homeView || !window.FormulaRegistry) return;
  saveHomeState();

  const onLessons = homeTab === 'lessons';
  const onFormulas = homeTab === 'formulas';
  const onProblems = homeTab === 'problems';
  const onElements = homeTab === 'elements';

  if (homeTabLessons) {
    homeTabLessons.classList.toggle('is-active', onLessons);
    homeTabLessons.setAttribute('aria-selected', String(onLessons));
  }
  if (homeTabFormulas) {
    homeTabFormulas.classList.toggle('is-active', onFormulas);
    homeTabFormulas.setAttribute('aria-selected', String(onFormulas));
  }
  if (homeTabProblems) {
    homeTabProblems.classList.toggle('is-active', onProblems);
    homeTabProblems.setAttribute('aria-selected', String(onProblems));
  }
  if (homeTabElements) {
    homeTabElements.classList.toggle('is-active', onElements);
    homeTabElements.setAttribute('aria-selected', String(onElements));
  }

  if (homeLessonsPane) homeLessonsPane.classList.toggle('hidden', !onLessons);
  if (homeFormulasPane) homeFormulasPane.classList.toggle('hidden', !onFormulas);
  if (homeProblemsPane) homeProblemsPane.classList.toggle('hidden', !onProblems);
  if (homeElementsPane) homeElementsPane.classList.toggle('hidden', !onElements);
  if (homeLessonDockRow) homeLessonDockRow.classList.toggle('hidden', !onLessons);
  if (homeFormulaDockRow) homeFormulaDockRow.classList.toggle('hidden', !onFormulas);
  if (homeProblemDockRow) homeProblemDockRow.classList.toggle('hidden', !(onProblems || onElements));
  if (homeDrillKindBar) homeDrillKindBar.classList.toggle('hidden', !onFormulas || homeMode !== 'drill');

  if (homeMasteryPill) homeMasteryPill.classList.toggle('hidden', !(onFormulas || onLessons));

  if (onLessons) {
    renderHomeLessonsPane();
    return;
  }
  if (onProblems) {
    renderHomeProblemsPane();
    return;
  }
  if (onElements) {
    renderHomeElementsPane();
    return;
  }

  if (builtHomeSubject !== activeSubject || !homeTopicGroups.children.length) {
    buildHomeGrid();
  }

  const subjectFormulas = window.FormulaRegistry.getFormulas({ subjectId: activeSubject });
  const masteredCount = subjectFormulas.filter(f => masteredIds.has(f.id)).length;
  if (homeMasteryPill) {
    homeMasteryPill.textContent = `${masteredCount}/${subjectFormulas.length} mastered`;
  }

  const quickPills = [];
  const resumeSlide = (lastSavedSession && lastSavedSession.slideId)
    ? window.FormulaRegistry.getFormulaById(lastSavedSession.slideId)
    : null;
  if (resumeSlide) {
    quickPills.push(`<button type="button" id="homeQuickResumeBtn" class="quick-pill">&#9654; Resume</button>`);
  }

  if (homeQuickRow) {
    if (quickPills.length > 0) {
      homeQuickRow.innerHTML = quickPills.join('');
      homeQuickRow.classList.remove('hidden');

      const resBtn = document.getElementById('homeQuickResumeBtn');
      if (resBtn) {
        resBtn.addEventListener('click', () => {
          if (!lastSavedSession) return;
          const rawSub = lastSavedSession.subject;
          const savedSub = (rawSub === 'eng-econ' || rawSub === 'eng-sciences') ? 'math' : rawSub;
          const subDef = (savedSub && window.FormulaRegistry) ? window.FormulaRegistry.getSubject(savedSub) : null;
          if (subDef && subDef.status === 'active') {
            activeSubject = subDef.id;
          }
          const validTopicIds = new Set((window.FormulaRegistry ? window.FormulaRegistry.getTopics(activeSubject) : []).map(t => t.id));
          const safeTopics = Array.isArray(lastSavedSession.topics)
            ? lastSavedSession.topics.filter(t => validTopicIds.has(t))
            : [];
          studyMode = !!lastSavedSession.studyMode;
          homeMode = studyMode ? 'recall' : 'view';
          showSlideView();
          applyDeckSelection({
            topics: safeTopics,
            doShuffle: !!lastSavedSession.shuffle,
            targetSlideId: lastSavedSession.slideId || null
          });
        });
      }
    } else {
      homeQuickRow.classList.add('hidden');
      homeQuickRow.innerHTML = '';
    }
  }

  const selectedSet = new Set(homeSelectedTopics);
  homeTopicGroups.querySelectorAll('[data-home-topic]').forEach(btn => {
    const id = btn.dataset.homeTopic;
    btn.classList.toggle('is-selected', selectedSet.has(id));
    const list = window.FormulaRegistry.getFormulas({ subjectId: activeSubject, topics: [id] });
    const cnt = list.length;
    const done = list.filter(f => masteredIds.has(f.id)).length;
    const pct = cnt > 0 ? Math.round((done / cnt) * 100) : 0;
    const fill = btn.querySelector('.bento-bar-fill');
    if (fill) fill.style.width = `${pct}%`;
  });

  if (homeSelectedLabel) {
    if (homeSelectedTopics.length > 0) {
      const names = homeSelectedTopics.map(t => window.FormulaRegistry.getTopicLabel(t)).join(' + ');
      homeSelectedLabel.textContent = names;
      homeSelectedLabel.classList.remove('nb-muted');
      homeSelectedLabel.classList.add('nb-accent');
      if (homeClearTopicsBtn) homeClearTopicsBtn.classList.remove('opacity-0', 'pointer-events-none');
    } else {
      homeSelectedLabel.textContent = 'All topics';
      homeSelectedLabel.classList.add('nb-muted');
      homeSelectedLabel.classList.remove('nb-accent');
      if (homeClearTopicsBtn) homeClearTopicsBtn.classList.add('opacity-0', 'pointer-events-none');
    }
  }

  if (homeModeViewBtn) homeModeViewBtn.classList.toggle('is-active', homeMode === 'view');
  if (homeModeRecallBtn) homeModeRecallBtn.classList.toggle('is-active', homeMode === 'recall');
  if (homeModeDrillBtn) homeModeDrillBtn.classList.toggle('is-active', homeMode === 'drill');
  if (homeDrillKindBar) {
    homeDrillKindBar.querySelectorAll('[data-home-drill-kind]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.homeDrillKind === homeDrillKind);
    });
  }
  if (homeShuffleBtn) {
    homeShuffleBtn.classList.toggle('is-active', homeShuffle);
    homeShuffleBtn.setAttribute('aria-pressed', String(homeShuffle));
  }

  const isSearchingFormulas = homeFormulaQuery.trim().length > 0;
  const formulaMatches = getFilteredHomeFormulas();
  if (homeFormulaBrowseWrap) homeFormulaBrowseWrap.classList.toggle('hidden', isSearchingFormulas);
  if (homeFormulaSearchWrap) homeFormulaSearchWrap.classList.toggle('hidden', !isSearchingFormulas);
  if (isSearchingFormulas) {
    renderHomeFormulaSearch(formulaMatches);
  }

  const matchCount = formulaMatches.length;
  const verb = homeMode === 'drill' ? 'Drill' : homeMode === 'recall' ? 'Recall' : 'Start';
  homeStartBtn.textContent = `${verb} (${matchCount})`;
  homeStartBtn.disabled = matchCount === 0;
}

function showHomeView() {
  clearSpotlight(true);
  currentScreen = 'home';
  if (window.FormulaDrill) window.FormulaDrill.stop();
  if (window.ProblemStage) window.ProblemStage.stop();
  if (window.LessonStage) window.LessonStage.stop();
  Engine3D.stop();
  closeDetailSheet();
  closeRecallSummary();
  closeViewDoneModal();
  try {
    const rawSession = localStorage.getItem('formulas-session');
    if (rawSession) {
      lastSavedSession = JSON.parse(rawSession);
      if (lastSavedSession && lastSavedSession.slideId && LEGACY_SLIDE_ID_MAP[lastSavedSession.slideId]) {
        lastSavedSession.slideId = LEGACY_SLIDE_ID_MAP[lastSavedSession.slideId];
      }
    }
  } catch (e) {}
  syncHeaderForScreen();
  renderHomeView();
  const scroller = homeView ? homeView.querySelector('.home-scroll') : null;
  if (scroller) scroller.scrollTop = 0;
}

function showSlideView() {
  if (window.FormulaDrill) window.FormulaDrill.stop();
  currentScreen = 'slides';
  syncHeaderForScreen();
}

function showDrillView(slidesList) {
  clearSpotlight(true);
  closeDetailSheet();
  closeRecallSummary();
  currentScreen = 'drill';
  syncHeaderForScreen();
  if (window.FormulaDrill) window.FormulaDrill.start(slidesList, homeDrillKind);
}

function showLessonView(lessonId) {
  clearSpotlight(true);
  closeDetailSheet();
  closeRecallSummary();
  closeViewDoneModal();
  if (window.FormulaDrill) window.FormulaDrill.stop();
  if (window.ProblemStage) window.ProblemStage.stop();
  Engine3D.stop();
  currentScreen = 'lessons';
  syncHeaderForScreen();
  if (window.LessonStage) window.LessonStage.start(lessonId);
}
// ==================== DECK SELECTION ====================
function applyDeckSelection({ topics = [], doShuffle = shuffleMode, targetSlideId = null } = {}) {
  selectedTopics = [...topics];
  shuffleMode = doShuffle;
  homeSelectedTopics = [...selectedTopics];
  homeShuffle = shuffleMode;
  sessionMastered.clear();

  filteredSlides = queryDeckSlides({
    subject: activeSubject,
    topics: selectedTopics,
    doShuffle: shuffleMode
  });
  baseDeckCount = filteredSlides.length;

  if (targetSlideId) {
    const found = filteredSlides.findIndex(s => s.id === targetSlideId);
    currentIndex = found >= 0 ? found : 0;
  } else {
    currentIndex = 0;
  }

  renderSlide('fade');
}

// ==================== MATH, BREAKDOWNS & INSPECTOR (STRICT 1 FORMULA) ====================
function getSlideMeta(slide) {
  return (window.SLIDE_NOTES && slide && window.SLIDE_NOTES[slide.id]) ? window.SLIDE_NOTES[slide.id] : null;
}


function fitMathToBox(boxEl, innerEl) {
  if (!boxEl || !innerEl || boxEl.classList.contains('hidden')) return;
  const target = innerEl.querySelector('.katex') || innerEl.querySelector('.math-fallback') || innerEl;
  target.style.fontSize = '';
  innerEl.style.transform = '';

  const style = getComputedStyle(boxEl);
  const padX = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
  const availW = boxEl.clientWidth - padX - 4;
  if (availW <= 40) return;

  const contentW = innerEl.scrollWidth;
  if (contentW > availW) {
    const ratio = (availW / contentW) * 0.96;
    const basePx = parseFloat(getComputedStyle(target).fontSize) || 24;
    const nextPx = Math.max(12, basePx * ratio);
    target.style.fontSize = `${nextPx.toFixed(2)}px`;

    const afterW = innerEl.scrollWidth;
    if (afterW > availW) {
      const scale = Math.max(0.55, (availW / afterW) * 0.97);
      innerEl.style.transform = `scale(${scale.toFixed(3)})`;
    }
  }
}

function fitAllMath() {
  requestAnimationFrame(() => {
    fitMathToBox(formulaBox, formulaOutput);
    fitMathToBox(breakdownStrip, breakdownOutput);
  });
}

function renderMath(slide) {
  if (!slide) return;
  if (window.katex && typeof window.katex.render === 'function') {
    try {
      window.katex.render(slide.latex, formulaOutput, {
        displayMode: true,
        throwOnError: false
      });
      applyFormulaSpotlight(formulaOutput, slide);
      fitAllMath();
      return;
    } catch (err) {}
  }
  formulaOutput.innerHTML = `<div class="math-fallback">${slide.fallbackHtml}</div>`;
  fitAllMath();
}

function renderBreakdown(slide) {
  if (!breakdownStrip || !breakdownOutput || !window.FormulaBreakdowns) return;
  const masked = studyMode && !isFormulaRevealed;
  if (!slide || masked) {
    breakdownStrip.classList.add('hidden');
    breakdownOutput.innerHTML = '';
    return;
  }

  const bd = window.FormulaBreakdowns.get(slide.id, null);
  if (!bd) {
    breakdownStrip.classList.add('hidden');
    breakdownOutput.innerHTML = '';
    return;
  }

  breakdownStrip.classList.remove('hidden');
  if (window.katex && typeof window.katex.render === 'function') {
    try {
      window.katex.render(bd.latex, breakdownOutput, {
        displayMode: true,
        throwOnError: false
      });
      fitAllMath();
      return;
    } catch (e) {}
  }
  breakdownOutput.innerHTML = `<span class="breakdown-fallback">${bd.fallback}</span>`;
  fitAllMath();
}

function applySvgSpotlight(container, slideId) {
  if (!container || spotlightVars.size === 0) return;
  const svg = container.querySelector('svg');
  if (!svg) return;
  const dark = document.documentElement.classList.contains('dark');
  const activeCols = new Set([...spotlightVars].map(v => getSpotlightColor(slideId, v, dark).toLowerCase()));
  svg.querySelectorAll('line, path, circle, ellipse, polygon, rect, polyline, text').forEach((el) => {
    const st = (el.getAttribute('stroke') || '').toLowerCase();
    const fl = (el.getAttribute('fill') || '').toLowerCase();
    if (activeCols.has(st) || activeCols.has(fl)) {
      el.classList.add('svg-spot-pulse');
      if (el.tagName.toLowerCase() !== 'text') {
        const w = parseFloat(el.getAttribute('stroke-width') || '0');
        if (w > 0) el.setAttribute('stroke-width', String((w + 1.5).toFixed(1)));
      }
    } else if (el.tagName.toLowerCase() === 'text') {
      el.classList.add('svg-spot-dim');
    }
  });
}

function getFormulaVarKeys(slide) {
  const set = new Set();
  if (!slide || !Array.isArray(slide.legend)) return set;
  slide.legend.forEach(([sym]) => {
    parseLegendKeys(sym).forEach(k => set.add(k));
  });
  return set;
}

function applyFormulaSpotlight(container, slide) {
  if (!container || !slide) return;
  const validKeys = getFormulaVarKeys(slide);
  const hasSpot = spotlightVars.size > 0;
  const compactSpot = new Set([...spotlightVars].map(k => k.replace('_', '')));

  container.querySelectorAll('.katex-spot-hit, .katex-spot-dim').forEach((el) => {
    el.classList.remove('katex-spot-hit', 'katex-spot-dim');
  });

  const nodes = container.querySelectorAll('.mord.mathnormal, .mord.mathdefault, .math-var');
  nodes.forEach((node) => {
    const raw = (node.textContent || '').trim();
    if (!raw || raw.length > 3) return;
    const parentMord = node.closest('.mord');
    const fullText = parentMord ? (parentMord.textContent || '').replace(/\s+/g, '') : raw;
    let key = validKeys.has(raw) ? raw : null;
    if (!key) {
      for (const vk of validKeys) {
        if (vk.replace('_', '') === fullText) { key = vk; break; }
      }
    }
    if (!key) return;

    node.dataset.spotVar = key;
    if (hasSpot) {
      const hit = spotlightVars.has(key) || compactSpot.has(fullText);
      node.classList.toggle('katex-spot-hit', hit);
      node.classList.toggle('katex-spot-dim', !hit);
    }
  });
}

function setSpotlight(keys) {
  const next = new Set((keys || []).map(normalizeVarKey).filter(Boolean));
  spotlightVars = next;
  haptic(6);
  refreshSpotlightUI();
}

function toggleSpotlight(keys) {
  const norm = (keys || []).map(normalizeVarKey).filter(Boolean);
  const same = norm.length > 0 && norm.length === spotlightVars.size && norm.every(k => spotlightVars.has(k));
  spotlightVars = same ? new Set() : new Set(norm);
  haptic(6);
  refreshSpotlightUI();
}

function clearSpotlight(silent = false) {
  if (spotlightVars.size === 0) return;
  spotlightVars.clear();
  if (!silent) refreshSpotlightUI();
}

function refreshSpotlightUI() {
  if (currentScreen !== 'slides') return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  renderLegend(slide);
  applyFormulaSpotlight(formulaOutput, slide);
  if (slide.category === '2d') {
    svgContainer.innerHTML = get2DSVG(slide.id);
    applySvgSpotlight(svgContainer, slide.id);
  } else {
    Engine3D.requestRender();
  }
}
function renderLegend(slide) {
  const hasSpot = spotlightVars.size > 0;
  variableLegend.innerHTML = slide.legend
    .map(([sym, desc]) => {
      const keys = parseLegendKeys(sym);
      const isActive = hasSpot && keys.length > 0 && keys.some(k => spotlightVars.has(k));
      const isDim = hasSpot && keys.length > 0 && !isActive;
      return `
        <div data-legend-keys="${keys.join(',')}" class="legend-row flex items-baseline gap-1.5 ${isActive ? 'is-spot-active' : ''} ${isDim ? 'is-spot-dim' : ''}">
          <span class="font-math italic font-semibold text-base nb-accent shrink-0">${sym}</span>
          <span class="nb-muted leading-snug">= ${String(desc).replace(/\s+\|\s+/g, '<br>')}</span>
        </div>
      `;
    })
    .join('');

  variableLegend.querySelectorAll('[data-legend-keys]').forEach((row) => {
    const raw = row.dataset.legendKeys;
    if (!raw) return;
    row.addEventListener('click', () => {
      toggleSpotlight(raw.split(',').filter(Boolean));
    });
  });
}

function setDetailTab(tab) {
  const masked = studyMode && !isFormulaRevealed;
  const target = (masked && tab !== 'vars') ? 'vars' : tab;
  activeDetailTab = target;

  const tabs = [
    [detailTabVars, panelVars, 'vars'],
    [detailTabGuide, panelGuide, 'guide'],
    [detailTabExample, panelExample, 'example']
  ];
  tabs.forEach(([btn, panel, key]) => {
    const active = key === target;
    if (btn) {
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    }
    if (panel) panel.classList.toggle('hidden', !active);
  });

  if (target === 'example' && window.FormulaExamples) {
    setTimeout(() => window.FormulaExamples.fitMath(), 20);
  }
}

function renderSlideNotes(slide) {
  const meta = getSlideMeta(slide) || (slide && (slide.trap || slide.intuition) ? { trap: slide.trap, intuition: slide.intuition } : null);
  const masked = studyMode && !isFormulaRevealed;

  const hasEx = !!(window.FormulaExamples && window.FormulaExamples.hasExample(slide));
  if (detailTabGuide) detailTabGuide.disabled = masked;
  if (detailTabExample) detailTabExample.disabled = masked || !hasEx;

  const hasTrap = !!(meta && meta.trap);
  const hasIntuition = !!(meta && meta.intuition);


  if (hasTrap && !masked) {
    trapText.textContent = meta.trap;
    trapBox.classList.remove('hidden');
  } else {
    trapBox.classList.add('hidden');
  }

  if (hasIntuition && !masked) {
    intuitionBody.textContent = meta.intuition;
    intuitionBox.classList.remove('hidden');
  } else {
    intuitionBox.classList.add('hidden');
  }

  if (guideEmptyMsg) {
    guideEmptyMsg.classList.toggle('hidden', hasTrap || hasIntuition);
  }

  renderBreakdown(slide);

  if (window.FormulaExamples) {
    window.FormulaExamples.render(slide, masked);
  }

  if ((masked && activeDetailTab !== 'vars') || (!hasEx && activeDetailTab === 'example')) {
    setDetailTab('vars');
  } else {
    setDetailTab(activeDetailTab);
  }
}

function refreshCurrentSlideColors() {
  if (currentScreen !== 'slides') return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  renderMath(slide);
  renderBreakdown(slide);
  renderLegend(slide);
  if (slide.category === '2d') {
    svgContainer.innerHTML = get2DSVG(slide.id);
    applySvgSpotlight(svgContainer, slide.id);
  } else {
    Engine3D.requestRender();
  }
  updateMeasurePill(slide);
}
// ==================== RECALL MODE & REVIEW QUEUE ====================
function updateStudyUI(statusMsg = '', syncNotes = true) {
  if (viewNavGroup) viewNavGroup.classList.toggle('hidden', studyMode);
  if (recallNavGroup) recallNavGroup.classList.toggle('hidden', !studyMode);
  if (mobileDetailsBtn) {
    mobileDetailsBtn.classList.toggle('hidden', studyMode);
    mobileDetailsBtn.classList.toggle('inline-flex', !studyMode);
  }
  if (studyMode) closeDetailSheet();

  if (!studyMode) {
    formulaBox.classList.remove('is-masked');
    return;
  }

  formulaBox.classList.toggle('is-masked', !isFormulaRevealed);

  if (footerRevealBtn) footerRevealBtn.classList.toggle('hidden', isFormulaRevealed);
  if (studyAgainBtn) studyAgainBtn.classList.toggle('hidden', !isFormulaRevealed);
  if (studyGotItBtn) studyGotItBtn.classList.toggle('hidden', !isFormulaRevealed);

  if (syncNotes) {
    const curSlide = filteredSlides[currentIndex];
    if (curSlide) renderSlideNotes(curSlide);
  }
}
function revealFormula() {
  if (!studyMode || isFormulaRevealed) return;
  isFormulaRevealed = true;
  haptic(8);
  updateStudyUI('', true);
}

function openRecallSummary() {
  if (!recallSummaryModal) return;
  summaryGotItCount.textContent = String(sessionMastered.size);

  if (summarySolveBtn) {
    const probCount = getMatchingProblems('selected').length;
    summarySolveBtn.textContent = probCount > 0
      ? `Solve Problems (${probCount})`
      : 'Solve Problems';
  }

  recallSummaryModal.classList.remove('hidden');
  recallSummaryModal.classList.add('flex');
}

function closeRecallSummary() {
  if (!recallSummaryModal) return;
  recallSummaryModal.classList.add('hidden');
  recallSummaryModal.classList.remove('flex');
}

function openViewDoneModal() {
  if (!viewDoneModal) return;
  const label = getActiveDeckLabel();
  if (viewDoneSub) viewDoneSub.textContent = label;
  if (viewDoneSolveBtn) {
    const pCnt = getMatchingProblems('selected').length;
    viewDoneSolveBtn.textContent = pCnt > 0 ? `Solve Problems (${pCnt})` : 'Solve Problems';
  }
  viewDoneModal.classList.remove('hidden');
  viewDoneModal.classList.add('flex');
}

function closeViewDoneModal() {
  if (!viewDoneModal) return;
  viewDoneModal.classList.add('hidden');
  viewDoneModal.classList.remove('flex');
}

function toggleStudyMode() {
  closeRecallSummary();
  studyMode = !studyMode;
  sessionMastered.clear();
  const currentId = filteredSlides[currentIndex]?.id;
  filteredSlides = queryDeckSlides();
  baseDeckCount = filteredSlides.length;
  const restoredIdx = filteredSlides.findIndex(s => s.id === currentId);
  currentIndex = restoredIdx >= 0 ? restoredIdx : 0;
  isFormulaRevealed = !studyMode;
  renderSlide('fade');
}

function markReviewAgain() {
  if (!studyMode) return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  sessionMastered.delete(slide.id);

  if (currentIndex < filteredSlides.length - 1) {
    currentIndex++;
    renderSlide('next');
  } else {
    openRecallSummary();
  }
}

function markGotIt() {
  if (!studyMode) return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  sessionMastered.add(slide.id);
  masteredIds.add(slide.id);
  saveMasteredIds();

  if (currentIndex < filteredSlides.length - 1) {
    currentIndex++;
    renderSlide('next');
  } else {
    openRecallSummary();
  }
}

// ==================== CORE SLIDE RENDERING ====================
function renderSlide(direction = 'fade') {
  clearSpotlight(true);
  closeDetailSheet();
  const slide = filteredSlides[currentIndex];
  if (!slide) return;

  slideContainer.style.transition = '';
  slideContainer.style.transform = '';
  slideContainer.style.opacity = '';
  const stampEl = document.getElementById('swipeStamp');
  if (stampEl) {
    stampEl.style.opacity = '0';
    stampEl.className = 'swipe-stamp';
  }
  slideContainer.classList.remove('anim-next', 'anim-prev', 'anim-fade', 'anim-up', 'anim-down');
  void slideContainer.offsetWidth;
  const animClass = direction === 'next' ? 'anim-next'
    : direction === 'prev' ? 'anim-prev'
    : direction === 'up' ? 'anim-up'
    : direction === 'down' ? 'anim-down'
    : 'anim-fade';
  slideContainer.classList.add(animClass);

  slideTitle.textContent = slide.title;
  renderMath(slide);
  isFormulaRevealed = !studyMode;
  updateStudyUI('', false);
  saveSessionState();

  updateMeasurePill(slide);
  renderLegend(slide);
  renderSlideNotes(slide);

  if (slide.category === '2d') {
    Engine3D.stop();
    canvas3dWrapper.classList.add('hidden');
    if (autoRotateBtn) autoRotateBtn.classList.add('hidden');
    svgContainer.classList.remove('hidden');
    svgContainer.innerHTML = get2DSVG(slide.id);
    applySvgSpotlight(svgContainer, slide.id);
  } else {
    svgContainer.classList.add('hidden');
    canvas3dWrapper.classList.remove('hidden');
    if (autoRotateBtn) autoRotateBtn.classList.remove('hidden');
    Engine3D.start(slide.id);
  }

  const total = filteredSlides.length;
  const isLast = currentIndex === total - 1;
  slideCounter.textContent = `${currentIndex + 1} / ${total}`;
  progressBarFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = false;
  if (nextBtnLabel) {
    nextBtnLabel.textContent = isLast ? (studyMode ? 'Finish' : 'Done') : 'Next';
  }
}

function goNext() {
  if (currentIndex < filteredSlides.length - 1) {
    currentIndex++;
    renderSlide('next');
  } else if (!studyMode) {
    openViewDoneModal();
  } else {
    openRecallSummary();
  }
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex--;
    renderSlide('prev');
  }
}

// ==================== OVERVIEW & QUICK SHEET MODAL ====================
const overviewModal = document.getElementById('overviewModal');
const overviewContent = document.getElementById('overviewContent');
const overviewModalTitle = document.getElementById('overviewModalTitle');
const overviewSearchInput = document.getElementById('overviewSearchInput');
const overviewFilterChips = document.getElementById('overviewFilterChips');
const overviewResultCount = document.getElementById('overviewResultCount');
const printSheetBtn = document.getElementById('printSheetBtn');

let overviewMode = 'index';
let overviewFilter = 'all'; // 'all' | subjectId ('math' | 'eng-econ' | 'eng-sciences') | '3d'
let overviewQuery = '';
let qsObserver = null;

function buildOverviewFilters() {
  if (!overviewFilterChips) return;
  const activeSubs = window.FormulaRegistry
    ? window.FormulaRegistry.getSubjects().filter(s => s.status !== 'planned')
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
      renderOverviewContent();
    });
  });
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

  // Filter = All -> Group by Active Subject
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

  // Filter = Specific Subject or 3D -> Group by canonical Topic (each formula placed once in its primary topic)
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

function jumpToSlideById(targetId) {
  const targetSlide = window.FormulaRegistry
    ? window.FormulaRegistry.getFormulaById(targetId)
    : (window.GeometryBase ? window.GeometryBase.slides.find(s => s.id === targetId) : null);
  if (targetSlide && targetSlide.subject && targetSlide.subject !== activeSubject) {
    const subDef = window.FormulaRegistry ? window.FormulaRegistry.getSubject(targetSlide.subject) : null;
    if (subDef && subDef.status === 'active') {
      activeSubject = subDef.id;
      homeSelectedTopics = [];
      selectedTopics = [];
    }
  }
  showSlideView();
  let idx = filteredSlides.findIndex(s => s.id === targetId);
  if (idx === -1 || (targetSlide && filteredSlides[idx] && filteredSlides[idx].subject !== activeSubject)) {
    applyDeckSelection({ topics: [], doShuffle: false, targetSlideId: targetId });
    closeOverview();
    return;
  }
  currentIndex = Math.max(0, idx);
  closeOverview();
  renderSlide('fade');
}

function updateOverviewToolbarUI() {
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
      thumbBox.innerHTML = get2DSVG(item.id);
    } else {
      const cv = document.createElement('canvas');
      cv.className = 'w-full h-full block';
      thumbBox.innerHTML = '';
      thumbBox.appendChild(cv);
      Engine3D.renderThumbnail(item.id, cv);
    }
  }
}

function hydrateAllQuickSheetCards() {
  if (!overviewContent || overviewMode !== 'sheet') return;
  overviewContent.querySelectorAll('.qs-card').forEach(hydrateQuickSheetCard);
}

window.addEventListener('beforeprint', hydrateAllQuickSheetCards);

function renderOverviewContent() {
  if (qsObserver) {
    qsObserver.disconnect();
    qsObserver = null;
  }

  updateOverviewToolbarUI();
  const allList = getAllFormulas();
  const matches = getOverviewMatches();
  const currentSlideId = filteredSlides[currentIndex]?.id;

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
      btn.addEventListener('click', () => jumpToSlideById(btn.dataset.jump));
    });
    return;
  }

  // Lazy Quick Sheet: build lightweight DOM shells, hydrate visible cards via IntersectionObserver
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
    card.addEventListener('click', () => jumpToSlideById(card.dataset.jump));
  });
}

function openOverview(mode = null, focusSearch = false) {
  if (mode === 'index' || mode === 'sheet') {
    overviewMode = mode;
  }
  buildOverviewFilters();
  overviewModal.classList.remove('hidden');
  overviewModal.classList.add('flex');
  renderOverviewContent();
  if (focusSearch && overviewSearchInput) {
    setTimeout(() => {
      overviewSearchInput.focus();
      overviewSearchInput.select();
    }, 20);
  }
}

function closeOverview() {
  if (qsObserver) {
    qsObserver.disconnect();
    qsObserver = null;
  }
  overviewModal.classList.add('hidden');
  overviewModal.classList.remove('flex');
}
// ==================== THEME ====================
function applyTheme(mode) {
  const html = document.documentElement;
  const isDark = mode === 'dark';
  html.classList.toggle('dark', isDark);
  html.classList.toggle('light', !isDark);
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#161616' : '#F6F4EF');
  }
  try { localStorage.setItem('formulas-theme', mode); } catch (e) {}
  refreshCurrentSlideColors();
  if (currentScreen === 'drill' && window.FormulaDrill) {
    window.FormulaDrill.refreshTheme();
  }
  if (currentScreen === 'problems' && window.ProblemStage) {
    window.ProblemStage.refreshTheme();
  }
  if (currentScreen === 'lessons' && window.LessonStage) {
    window.LessonStage.refreshTheme();
  }
}

// ==================== EVENT LISTENERS ====================
prevBtn.addEventListener('click', goPrev);
nextBtn.addEventListener('click', goNext);

if (homeBackBtn) homeBackBtn.addEventListener('click', showHomeView);
if (homeBrandBtn) {
  homeBrandBtn.addEventListener('click', () => {
    homeTab = 'formulas';
    homeFormulaQuery = '';
    if (homeFormulaSearch) homeFormulaSearch.value = '';
    if (currentScreen !== 'home') {
      showHomeView();
    } else {
      renderHomeView();
      const scroller = homeView ? homeView.querySelector('.home-scroll') : null;
      if (scroller) scroller.scrollTop = 0;
    }
  });
}
if (homeClearTopicsBtn) {
  homeClearTopicsBtn.addEventListener('click', () => {
    homeSelectedTopics = [];
    renderHomeView();
  });
}
if (homeShuffleBtn) {
  homeShuffleBtn.addEventListener('click', () => {
    homeShuffle = !homeShuffle;
    renderHomeView();
  });
}
document.querySelectorAll('[data-home-drill-kind]').forEach(btn => {
  btn.addEventListener('click', () => {
    homeDrillKind = btn.dataset.homeDrillKind;
    renderHomeView();
  });
});

[homeModeViewBtn, homeModeRecallBtn, homeModeDrillBtn].forEach(btn => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    homeMode = btn.dataset.homeMode;
    renderHomeView();
  });
});
if (homeStartBtn) {
  homeStartBtn.addEventListener('click', () => {
    saveHomeState();
    const isSearching = homeFormulaQuery.trim().length > 0;
    const matched = isSearching ? getFilteredHomeFormulas() : null;

    if (homeMode === 'drill') {
      const drillSlides = isSearching
        ? shuffleArray(matched)
        : queryDeckSlides({
            subject: activeSubject,
            topics: homeSelectedTopics,
            doShuffle: true
          });
      if (!drillSlides.length) return;
      showDrillView(drillSlides);
      return;
    }
    studyMode = (homeMode === 'recall');
    showSlideView();
    if (isSearching) {
      filteredSlides = homeShuffle ? shuffleArray(matched) : matched.slice();
      baseDeckCount = filteredSlides.length;
      currentIndex = 0;
      sessionMastered.clear();
      renderSlide('fade');
      return;
    }
    applyDeckSelection({
      topics: homeSelectedTopics,
      doShuffle: homeShuffle
    });
  });
}

if (homeFormulaSearch) {
  let formulaSearchTimer = null;
  homeFormulaSearch.addEventListener('input', (e) => {
    homeFormulaQuery = e.target.value;
    clearTimeout(formulaSearchTimer);
    formulaSearchTimer = setTimeout(renderHomeView, 80);
  });
}
if (homeLessonStartBtn) {
  homeLessonStartBtn.addEventListener('click', () => {
    const id = homeLessonStartBtn.dataset.targetLesson;
    if (id) showLessonView(id);
  });
}
[homeTabLessons, homeTabFormulas, homeTabProblems, homeTabElements].forEach(btn => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    homeTab = btn.dataset.homeTab;
    renderHomeView();
  });
});

if (homeProblemSearch) {
  let probSearchTimer = null;
  homeProblemSearch.addEventListener('input', (e) => {
    homeProbQuery = e.target.value;
    homeProbPage = 0;
    clearTimeout(probSearchTimer);
    probSearchTimer = setTimeout(renderHomeProblemsPane, 80);
  });
}

if (homeElemSearch) {
  let elemSearchTimer = null;
  homeElemSearch.addEventListener('input', (e) => {
    homeElemQuery = e.target.value;
    homeElemPage = 0;
    clearTimeout(elemSearchTimer);
    elemSearchTimer = setTimeout(renderHomeElementsPane, 80);
  });
}

if (openCreateSetBtn) openCreateSetBtn.addEventListener('click', openCreateSetModal);
if (closeCreateSetBtn) closeCreateSetBtn.addEventListener('click', closeCreateSetModal);
if (createSetModal) {
  createSetModal.addEventListener('click', (e) => {
    if (e.target === createSetModal) closeCreateSetModal();
  });
  createSetModal.querySelectorAll('[data-set-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      draftSetMode = btn.dataset.setMode;
      renderCreateSetModal();
    });
  });
}
if (setTypeChips) {
  setTypeChips.querySelectorAll('[data-set-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      draftSetType = btn.dataset.setType;
      renderCreateSetModal();
    });
  });
}
if (setTopicSelect) {
  setTopicSelect.addEventListener('change', (e) => {
    draftSetTopic = e.target.value;
    renderCreateSetModal();
  });
}
if (setCountChips) {
  setCountChips.querySelectorAll('[data-set-count]').forEach(btn => {
    btn.addEventListener('click', () => {
      draftSetCount = btn.dataset.setCount;
      renderCreateSetModal();
    });
  });
}
if (setShuffleBtn) {
  setShuffleBtn.addEventListener('click', () => {
    draftSetShuffle = !draftSetShuffle;
    renderCreateSetModal();
  });
}
if (createSetSubmitBtn) createSetSubmitBtn.addEventListener('click', submitCreateSet);

[homeProbModePracticeBtn, homeProbModeQuizBtn].forEach(btn => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    homeProbMode = btn.dataset.homeProbMode;
    if (homeTab === 'elements') renderHomeElementsPane();
    else renderHomeProblemsPane();
  });
});

if (homeProbShuffleBtn) {
  homeProbShuffleBtn.addEventListener('click', () => {
    homeProbShuffle = !homeProbShuffle;
    if (homeTab === 'elements') renderHomeElementsPane();
    else renderHomeProblemsPane();
  });
}

if (homeProbStartBtn) {
  homeProbStartBtn.addEventListener('click', () => {
    const isElem = homeTab === 'elements';
    const matches = isElem ? getFilteredHomeElements() : getFilteredHomeProblems();
    if (!matches.length) return;
    const list = homeProbShuffle ? shuffleArray(matches) : matches;
    const label = isElem
      ? (homeElemQuery.trim() ? `Elements: "${homeElemQuery.trim()}"` : 'Elements')
      : (homeProbQuery.trim()
        ? `Search: "${homeProbQuery.trim()}"`
        : (homeProbFolder || 'Problems'));
    openProblemsModal(list, label);
  });
}

if (footerRevealBtn) footerRevealBtn.addEventListener('click', revealFormula);

formulaBox.addEventListener('click', (e) => {
  if (studyMode && !isFormulaRevealed) {
    revealFormula();
    return;
  }
  const hit = e.target.closest('[data-spot-var]');
  if (hit && hit.dataset.spotVar) {
    toggleSpotlight([hit.dataset.spotVar]);
  }
});

const diagramCardEl = document.getElementById('diagramCard');
if (diagramCardEl) {
  diagramCardEl.addEventListener('click', (e) => {
    if (spotlightVars.size > 0 && !e.target.closest('button')) {
      clearSpotlight();
    }
  });
}
studyAgainBtn.addEventListener('click', markReviewAgain);
studyGotItBtn.addEventListener('click', markGotIt);
if (closeRecallSummaryBtn) closeRecallSummaryBtn.addEventListener('click', closeRecallSummary);
if (recallSummaryModal) {
  recallSummaryModal.addEventListener('click', (e) => {
    if (e.target === recallSummaryModal) closeRecallSummary();
  });
}
if (summaryRestartBtn) {
  summaryRestartBtn.addEventListener('click', () => {
    closeRecallSummary();
    sessionMastered.clear();
    filteredSlides = queryDeckSlides();
    baseDeckCount = filteredSlides.length;
    currentIndex = 0;
    isFormulaRevealed = false;
    renderSlide('fade');
  });
}
if (summaryExitBtn) {
  summaryExitBtn.addEventListener('click', () => {
    closeRecallSummary();
    if (studyMode) toggleStudyMode();
  });
}
if (closeViewDoneBtn) closeViewDoneBtn.addEventListener('click', closeViewDoneModal);
if (viewDoneModal) {
  viewDoneModal.addEventListener('click', (e) => {
    if (e.target === viewDoneModal) closeViewDoneModal();
  });
}
if (viewDoneRecallBtn) {
  viewDoneRecallBtn.addEventListener('click', () => {
    closeViewDoneModal();
    homeMode = 'recall';
    saveHomeState();
    studyMode = true;
    sessionMastered.clear();
    currentIndex = 0;
    isFormulaRevealed = false;
    renderSlide('fade');
  });
}
if (viewDoneDrillBtn) {
  viewDoneDrillBtn.addEventListener('click', () => {
    closeViewDoneModal();
    homeMode = 'drill';
    saveHomeState();
    showDrillView([...filteredSlides]);
  });
}
if (viewDoneSolveBtn) {
  viewDoneSolveBtn.addEventListener('click', () => {
    closeViewDoneModal();
    openProblemsModal();
  });
}
if (viewDoneRestartBtn) {
  viewDoneRestartBtn.addEventListener('click', () => {
    closeViewDoneModal();
    currentIndex = 0;
    renderSlide('fade');
  });
}
if (viewDoneHomeBtn) {
  viewDoneHomeBtn.addEventListener('click', () => {
    closeViewDoneModal();
    showHomeView();
  });
}

if (summarySolveBtn) {
  summarySolveBtn.addEventListener('click', () => {
    closeRecallSummary();
    openProblemsModal();
  });
}


if (mobileDetailsBtn) {
  mobileDetailsBtn.addEventListener('click', () => {
    if (isDetailSheetOpen()) closeDetailSheet();
    else openDetailSheet();
  });
}
if (detailSheetCloseBtn) detailSheetCloseBtn.addEventListener('click', closeDetailSheet);
if (detailSheetBackdrop) detailSheetBackdrop.addEventListener('click', closeDetailSheet);

if (detailSheetHead) {
  let sheetDragY = 0;
  detailSheetHead.addEventListener('touchstart', (e) => {
    sheetDragY = e.changedTouches[0].clientY;
  }, { passive: true });
  detailSheetHead.addEventListener('touchend', (e) => {
    if (e.changedTouches[0].clientY - sheetDragY > 40) {
      closeDetailSheet();
    }
  }, { passive: true });
}

document.querySelectorAll('[data-detail-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setDetailTab(btn.dataset.detailTab);
    if (btn.dataset.detailTab === 'guide') setTimeout(fitAllMath, 20);
    if (btn.dataset.detailTab === 'example' && window.FormulaExamples) setTimeout(() => window.FormulaExamples.fitMath(), 20);
  });
});

document.getElementById('overviewBtn').addEventListener('click', () => openOverview('index', false));
if (printSheetBtn) printSheetBtn.addEventListener('click', () => {
  hydrateAllQuickSheetCards();
  window.print();
});
document.getElementById('closeOverviewBtn').addEventListener('click', closeOverview);
overviewModal.addEventListener('click', (e) => {
  if (e.target === overviewModal) closeOverview();
});

document.querySelectorAll('.ov-mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    overviewMode = btn.dataset.ovMode;
    renderOverviewContent();
  });
});

if (overviewSearchInput) {
  let searchDebounce = null;
  overviewSearchInput.addEventListener('input', (e) => {
    overviewQuery = e.target.value;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(renderOverviewContent, overviewMode === 'sheet' ? 160 : 40);
  });
}

document.getElementById('progressBarTrack').addEventListener('click', (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const idx = Math.min(filteredSlides.length - 1, Math.floor(ratio * filteredSlides.length));
  if (idx !== currentIndex) {
    const dir = idx > currentIndex ? 'next' : 'prev';
    currentIndex = idx;
    renderSlide(dir);
  }
});

if (autoRotateBtn) {
  autoRotateBtn.addEventListener('click', (e) => {
    const on = Engine3D.toggleAutoRotate();
    e.currentTarget.classList.toggle('is-active', on);
    e.currentTarget.setAttribute('aria-pressed', String(on));
  });
}

document.getElementById('themeToggle').addEventListener('click', () => {
  const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
});

window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const overviewOpen = !overviewModal.classList.contains('hidden');
  const isTyping = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';

  const createSetOpen = createSetModal && !createSetModal.classList.contains('hidden');
  const viewDoneOpen = viewDoneModal && !viewDoneModal.classList.contains('hidden');
  const recallDoneOpen = recallSummaryModal && !recallSummaryModal.classList.contains('hidden');
  if (currentScreen === 'problems' && !isTyping) {
    if (window.ProblemStage && window.ProblemStage.handleKey(e)) {
      e.preventDefault();
    }
    return;
  }
  if (currentScreen === 'lessons' && !isTyping) {
    if (window.LessonStage && window.LessonStage.handleKey(e)) {
      e.preventDefault();
    }
    return;
  }
  if (e.key === 'Escape') {
    if (createSetOpen) { closeCreateSetModal(); return; }
    if (viewDoneOpen) { closeViewDoneModal(); return; }
    if (recallDoneOpen) { closeRecallSummary(); return; }
    if (overviewOpen) { closeOverview(); return; }
    if (currentScreen === 'home' && homeTab === 'formulas' && homeFormulaQuery.trim()) {
      homeFormulaQuery = '';
      if (homeFormulaSearch) homeFormulaSearch.value = '';
      renderHomeView();
      return;
    }
    if (currentScreen === 'home' && homeTab === 'problems' && homeProbFolder) {
      homeProbFolder = null;
      homeProbPage = 0;
      renderHomeProblemsPane();
      return;
    }
    if (currentScreen !== 'home') { showHomeView(); return; }
  }
  if (isTyping || createSetOpen || viewDoneOpen || recallDoneOpen) return;

  if (currentScreen === 'home') {
    if (e.key === '/') {
      e.preventDefault();
      openOverview(overviewOpen ? overviewMode : 'index', true);
      return;
    }
    if (e.key === 'g' || e.key === 'G') {
      if (overviewOpen && overviewMode === 'index') closeOverview();
      else openOverview('index', false);
      return;
    }
    if (e.key === 'q' || e.key === 'Q') {
      if (overviewOpen && overviewMode === 'sheet') closeOverview();
      else openOverview('sheet', false);
      return;
    }
  }
  if (overviewOpen) return;
  if (currentScreen === 'drill') {
    if (e.key === 'Escape') { showHomeView(); return; }
    if (window.FormulaDrill && window.FormulaDrill.handleKey(e.key)) {
      e.preventDefault();
    }
    return;
  }
  if (currentScreen !== 'slides') return;

  if (e.key === 's' || e.key === 'S') {
    e.preventDefault();
    toggleStudyMode();

  } else if (e.key === 'd' || e.key === 'D') {
    e.preventDefault();
    if (studyMode) return;
    if (isDetailSheetOpen()) closeDetailSheet();
    else openDetailSheet();
    return;
  } else if (e.key === 'e' || e.key === 'E') {
    e.preventDefault();
    if (studyMode) return;
    const slide = filteredSlides[currentIndex];
    if (slide && window.FormulaExamples && window.FormulaExamples.hasExample(slide)) {
      if (isDetailSheetOpen() && activeDetailTab === 'example') closeDetailSheet();
      else openDetailSheet('example');
    }
  } else if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const slide = filteredSlides[currentIndex];
    if (slide && slide.category === '3d') {
      e.preventDefault();
      Engine3D.reset();
    }
  } else if (e.key === ' ') {
    e.preventDefault();
    if (studyMode && !isFormulaRevealed) revealFormula();
    else goNext();
  } else if (e.key === '1' && studyMode && isFormulaRevealed) {
    e.preventDefault();
    markReviewAgain();
  } else if (e.key === '2' && studyMode && isFormulaRevealed) {
    e.preventDefault();
    markGotIt();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    goNext();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goPrev();
  } else if (e.key === 'Home') {
    e.preventDefault();
    currentIndex = 0;
    renderSlide('prev');
  } else if (e.key === 'End') {
    e.preventDefault();
    currentIndex = filteredSlides.length - 1;
    renderSlide('next');
  }
});

// Unified Horizontal Swipe Navigation (Consistent across View & Recall)
(() => {
  const stage = document.getElementById('slideStage');
  const stamp = document.getElementById('swipeStamp');
  if (!stage || !slideContainer) return;

  const THRESHOLD = 78;
  const FLICK_MIN_DIST = 34;
  const FLICK_VELOCITY = 0.52;

  let active = false;
  let busy = false;
  let axis = null;
  let startX = 0, startY = 0, startTime = 0;
  let curDx = 0;
  let armedAction = null;

  function canStartSwipe(e) {
    if (busy || currentScreen !== 'slides' || isDetailSheetOpen()) return false;
    if (e.touches && e.touches.length > 1) return false;
    const t = e.target;
    if (!t) return false;
    if (t.id === 'canvas3d' || t.closest('#detailCard') || t.closest('button') || t.closest('input')) {
      return false;
    }
    return true;
  }

  function hideStamp() {
    if (!stamp) return;
    stamp.style.opacity = '0';
    stamp.style.transform = 'translate(-50%, -50%) scale(0.86)';
    stamp.className = 'swipe-stamp';
  }

  function showStamp(label, kindClass, progress, isArmed) {
    if (!stamp) return;
    const clamped = Math.max(0, Math.min(1, progress));
    const scale = 0.86 + clamped * 0.18;
    stamp.textContent = label;
    stamp.className = `swipe-stamp ${kindClass}${isArmed ? ' is-armed' : ''}`;
    stamp.style.opacity = String(clamped.toFixed(2));
    stamp.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
  }

  function resolveAction(dx) {
    if (dx < 0) {
      if (currentIndex < filteredSlides.length - 1) return 'next';
      return studyMode ? 'finish-recall' : 'finish-view';
    }
    if (dx > 0 && currentIndex > 0) return 'prev';
    return null;
  }

  function springBack() {
    hideStamp();
    slideContainer.style.transition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';
    slideContainer.style.transform = 'translate3d(0, 0, 0)';
    slideContainer.style.opacity = '1';
    setTimeout(() => {
      if (!active && !busy) {
        slideContainer.style.transition = '';
        slideContainer.style.transform = '';
        slideContainer.style.opacity = '';
      }
    }, 230);
  }

  function commitSwipe(action) {
    busy = true;
    hideStamp();

    const isPrev = action === 'prev';
    const tx = (isPrev ? 1 : -1) * Math.min(window.innerWidth * 0.72, 340);
    const rot = isPrev ? 5 : -5;

    haptic(12);
    slideContainer.style.transition = 'transform 0.16s cubic-bezier(0.32, 0, 0.67, 0), opacity 0.16s ease';
    slideContainer.style.transform = `translate3d(${tx}px, 0, 0) rotate(${rot}deg)`;
    slideContainer.style.opacity = '0.15';

    setTimeout(() => {
      slideContainer.style.transition = '';
      slideContainer.style.transform = '';
      slideContainer.style.opacity = '';
      busy = false;

      if (action === 'next') goNext();
      else if (action === 'prev') goPrev();
      else if (action === 'finish-view') openViewDoneModal();
      else if (action === 'finish-recall') openRecallSummary();
    }, 160);
  }

  stage.addEventListener('touchstart', (e) => {
    if (!canStartSwipe(e)) return;
    active = true;
    axis = null;
    armedAction = null;
    curDx = 0;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startTime = Date.now();
    slideContainer.style.transition = 'none';
  }, { passive: true });

  stage.addEventListener('touchmove', (e) => {
    if (!active || busy) return;
    if (e.touches.length > 1) {
      active = false;
      springBack();
      return;
    }

    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (!axis) {
      if (absX < 10 && absY < 10) return;
      axis = absX >= absY ? 'x' : 'y';
      if (axis === 'y') {
        active = false;
        slideContainer.style.transition = '';
        return;
      }
    }

    curDx = dx;
    e.preventDefault();

    const candidate = resolveAction(dx);
    const progress = absX / THRESHOLD;
    const isArmed = !!(candidate && absX >= THRESHOLD);

    if (isArmed && armedAction !== candidate) {
      armedAction = candidate;
      haptic(8);
    } else if (!isArmed) {
      armedAction = null;
    }

    const resist = candidate ? 0.85 : 0.22;
    const moveX = dx * resist;
    const rot = candidate ? Math.max(-7, Math.min(7, dx * 0.032)) : 0;
    slideContainer.style.transform = `translate3d(${moveX.toFixed(1)}px, 0, 0) rotate(${rot.toFixed(2)}deg)`;
    slideContainer.style.opacity = candidate ? String(Math.max(0.58, 1 - progress * 0.25).toFixed(2)) : '1';

    if (candidate === 'next') showStamp('Next', 'is-nav', progress, isArmed);
    else if (candidate === 'prev') showStamp('Prev', 'is-nav', progress, isArmed);
    else if (candidate === 'finish-view' || candidate === 'finish-recall') showStamp('Done', 'is-gotit', progress, isArmed);
    else hideStamp();
  }, { passive: false });

  function finishTouch() {
    if (!active) return;
    active = false;

    if (axis !== 'x') {
      slideContainer.style.transition = '';
      hideStamp();
      return;
    }

    const elapsed = Math.max(1, Date.now() - startTime);
    const dist = Math.abs(curDx);
    const velocity = dist / elapsed;
    const candidate = resolveAction(curDx);

    if (candidate && (dist >= THRESHOLD || (dist >= FLICK_MIN_DIST && velocity >= FLICK_VELOCITY))) {
      commitSwipe(candidate);
    } else {
      springBack();
    }
  }

  stage.addEventListener('touchend', finishTouch, { passive: true });
  stage.addEventListener('touchcancel', () => {
    if (!active) return;
    active = false;
    springBack();
  }, { passive: true });
})();
// ==================== PWA INSTALL & SERVICE WORKER ====================
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove('hidden');
  installBtn.classList.add('flex');
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add('hidden');
  installBtn.classList.remove('flex');
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  installBtn.classList.add('hidden');
  installBtn.classList.remove('flex');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    Engine3D.stop();
    if (window.ProblemDiagrams && typeof window.ProblemDiagrams.stop3D === 'function') {
      window.ProblemDiagrams.stop3D();
    }
  } else if (currentScreen === 'slides') {
    const slide = filteredSlides[currentIndex];
    if (slide && slide.category === '3d') Engine3D.start(slide.id);
  } else if (currentScreen === 'drill' && window.FormulaDrill) {
    window.FormulaDrill.refreshTheme();
  } else if (currentScreen === 'problems' && window.ProblemStage) {
    window.ProblemStage.refreshTheme();
  }
});

// ==================== INIT ====================
window.addEventListener('DOMContentLoaded', () => {
  if (window.FormulaRegistry && typeof window.FormulaRegistry.flushPacks === 'function') {
    window.FormulaRegistry.flushPacks();
  }
  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem('formulas-theme') || 'light';
    const rawSession = localStorage.getItem('formulas-session');
    if (rawSession) lastSavedSession = JSON.parse(rawSession);
  } catch (e) {}

  loadMasteredIds();
  loadProblemSets();
  try {
    localStorage.removeItem('formulas-missed');
    localStorage.removeItem('formulas-review-queue');
    localStorage.removeItem('problems-missed');
    localStorage.removeItem('problems-mastered');
  } catch (e) {}

  const restoredHome = loadHomeState();
  if (!restoredHome && lastSavedSession) {
    const rawSub = lastSavedSession.subject;
    const savedSub = (rawSub === 'eng-econ' || rawSub === 'eng-sciences') ? 'math' : rawSub;
    const subDef = (savedSub && window.FormulaRegistry) ? window.FormulaRegistry.getSubject(savedSub) : null;
    if (subDef && subDef.status === 'active') {
      activeSubject = subDef.id;
    }
    const validTopicIds = new Set((window.FormulaRegistry ? window.FormulaRegistry.getTopics(activeSubject) : []).map(t => t.id));
    homeSelectedTopics = Array.isArray(lastSavedSession.topics)
      ? lastSavedSession.topics.filter(t => validTopicIds.has(t))
      : [];
    homeShuffle = !!lastSavedSession.shuffle;
    homeMode = lastSavedSession.studyMode ? 'recall' : 'view';
  }

  homeStateReady = true;
  applyTheme(savedTheme);
  showHomeView();
});

if (typeof ResizeObserver !== 'undefined') {
  const mathRO = new ResizeObserver(() => fitAllMath());
  if (formulaBox) mathRO.observe(formulaBox);
  if (breakdownStrip) mathRO.observe(breakdownStrip);
}

window.addEventListener('resize', () => {
  fitAllMath();
  if (currentScreen === 'slides' && activeDetailTab === 'example' && window.FormulaExamples) {
    window.FormulaExamples.fitMath();
  }
  if (currentScreen === 'drill' && window.FormulaDrill) {
    window.FormulaDrill.fitAllDrillMath();
  }
  if (currentScreen === 'lessons' && window.LessonStage) {
    window.LessonStage.fitMath();
  }
});

window.AppBridge = {
  getAllSlides: getAllFormulas,
  get2DSVG,
  Engine3D,
  haptic,
  fitMathToBox,
  showHomeView,
  setSpotlight,
  toggleSpotlight,
  clearSpotlight,
  openProblemsModal,
  showProblemView,
  showLessonView,
  launchLessonFormulas(topics, mode = 'view') {
    const list = queryDeckSlides({ subject: activeSubject, topics: topics || [], doShuffle: false });
    if (!list.length) return;
    if (mode === 'drill') {
      showDrillView(shuffleArray(list));
      return;
    }
    studyMode = (mode === 'recall');
    showSlideView();
    applyDeckSelection({ topics: topics || [], doShuffle: false });
  },
  launchLessonProblems(problemTopics, label) {
    if (!window.FormulaRegistry) return;
    const list = window.FormulaRegistry.getProblems({ subjectId: activeSubject, topics: problemTopics || null })
      .filter(p => !isElementProblem(p));
    if (!list.length) return;
    showProblemView(list, { mode: 'practice', startIndex: 0, label: label || 'Practice' });
  },
  updateProblemSetProgress,
  deleteProblemSet,
  resetProblemSet,
  getMatchingProblemsCount: () => getMatchingProblems('selected').length,
  recordDrillResult(slideId, isCorrect) {
    if (isCorrect) {
      masteredIds.add(slideId);
      saveMasteredIds();
    }
  }
};

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(fitAllMath);
}

window.addEventListener('load', () => {
  if (currentScreen !== 'slides') return;
  const slide = filteredSlides[currentIndex];
  if (slide) {
    renderMath(slide);
  renderBreakdown(slide);
    fitAllMath();
  }
});