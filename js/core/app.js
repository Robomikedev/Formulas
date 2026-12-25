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
  return '';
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
let baseDeckCount = filteredSlides.length;
let shuffleMode = false;
let showDiagrams = true;
let activeDetailTab = 'vars';
let wantedDetailTab = 'vars';   // the tab the user picked, kept while moving between slides

// DOM Elements
const svgContainer = document.getElementById('svgContainer');
const canvas3dWrapper = document.getElementById('canvas3dWrapper');
const autoRotateBtn = document.getElementById('autoRotateBtn');
const measurePill = document.getElementById('measurePill');
const measureSwatch = document.getElementById('measureSwatch');
const measureLabel = document.getElementById('measureLabel');
const slideHiddenTopicSwatch = document.getElementById('slideHiddenTopicSwatch');
const slideHiddenTopicLabel = document.getElementById('slideHiddenTopicLabel');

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
  const swatchColor = subColors[slide.subject] || (dark ? '#E87452' : '#D45432');
  measureLabel.textContent = topicLabel;
  measureSwatch.style.backgroundColor = swatchColor;
  if (slideHiddenTopicLabel) slideHiddenTopicLabel.textContent = topicLabel;
  if (slideHiddenTopicSwatch) slideHiddenTopicSwatch.style.backgroundColor = swatchColor;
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
const homeTabFormulas = document.getElementById('homeTabFormulas');
const homeTabProblems = document.getElementById('homeTabProblems');
const homeTabElements = document.getElementById('homeTabElements');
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
const homeProbModePracticeBtn = document.getElementById('homeProbModePracticeBtn');
const homeProbModeQuizBtn = document.getElementById('homeProbModeQuizBtn');
const homeProbShuffleBtn = document.getElementById('homeProbShuffleBtn');
const homeProbStartBtn = document.getElementById('homeProbStartBtn');

const slideStageEl = document.getElementById('slideStage');
const slideFooter = document.getElementById('slideFooter');
const problemStageEl = document.getElementById('problemStage');
const problemFooterEl = document.getElementById('problemFooter');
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
const diagramToggleBtn = document.getElementById('diagramToggleBtn');
const drillStageEl = document.getElementById('drillStage');
const homeStartBtn = document.getElementById('homeStartBtn');

const FORMULA_TO_PROB_TOPICS = {
  'triangles':        ['triangles', 'Geometry'],
  'quadrilaterals':   ['quadrilaterals', 'Geometry'],
  'polygons':         ['polygons', 'Geometry'],
  'circles':          ['circles', 'Geometry'],
  'prisms-cylinders': ['prisms-cylinders', 'Geometry'],
  'pyramids-cones':   ['pyramids-cones', 'Geometry'],
  'spheres':          ['spheres', 'Geometry'],
  'solids-general':   ['solids-general', 'Geometry'],
  'algebra':         ['Algebra'],
  'worded':          ['Algebra'],
  'matrices':        ['Algebra'],
  'complex-vectors': ['Algebra'],
  'prob-stat':       ['Prob & Stat'],
  'progressions':    ['Algebra'],
  'trigonometry':    ['Trigonometry'],
  'analytic-geom':   ['Analytic Geom'],
  'conics':          ['Analytic Geom'],
  'de-laplace':      ['Calculus'],
  'diff-calc':       ['Calculus'],
  'int-calc-de':     ['Calculus'],
  'econ-interest':   ['Eng Econ'],
  'econ-annuities':  ['Eng Econ'],
  'econ-depreciation':['Eng Econ'],
  'econ-eval':       ['Eng Econ'],
  'sci-statics':     ['Physics & EE'],
  'sci-dynamics':    ['Physics & EE'],
  'sci-thermo-ee':   ['Physics & EE', 'Thermo & Fluids'],
  'sci-fluids-shop': ['Thermo & Fluids'],
  'sci-strength':    ['Physics & EE'],
  'sci-shop':        ['Physics & EE']
};


function getAllSubjectProblems(subject = activeSubject) {
  return window.FormulaRegistry
    ? window.FormulaRegistry.getProblems({ subjectId: subject })
    : [];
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
  setTimeout(() => {
    fitAllMath();
    if (window.FormulaExamples) window.FormulaExamples.fitMath();
    if (window.FormulaDetails && guideExtras) window.FormulaDetails.fit(guideExtras);
  }, 30);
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
const guideExtras = document.getElementById('guideExtras');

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
  return new Set([...getAllFormulas(), ...window.FormulaRegistry.getCalcSlides()].map(s => s.id));
}

function loadMasteredIds() {
  try {
    const raw = localStorage.getItem('formulas-mastered');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const allLoaded = !window.PackLoader || window.PackLoader.areAllFormulasLoaded();
        const validIds = allLoaded ? getValidSlideIdSet() : null;
        const migrated = parsed.filter(id => typeof id === 'string' && id).map(id => LEGACY_SLIDE_ID_MAP[id] || id);
        const cleaned = [...new Set(validIds ? migrated.filter(id => validIds.has(id)) : migrated)];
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

  if (homeView) homeView.classList.toggle('hidden', !onHome);
  if (slideStageEl) slideStageEl.classList.toggle('hidden', !onSlides);
  if (slideFooter) slideFooter.classList.toggle('hidden', !onSlides);
  if (drillStageEl) drillStageEl.classList.toggle('hidden', !onDrill);
  if (problemStageEl) problemStageEl?.classList.toggle('hidden', !onProblems);
  if (problemFooterEl) problemFooterEl.classList.toggle('hidden', !onProblems);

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
  if (diagramToggleBtn) {
    const showToggle = onSlides || onDrill || onProblems;
    diagramToggleBtn.classList.toggle('hidden', !showToggle);
    diagramToggleBtn.classList.toggle('flex', showToggle);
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

  const escText = (s) => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const rowsHtml = pageItems.map((p, i) => `
      <button type="button" data-open-prob="${p.id}" class="prob-list-row">
        <div class="min-w-0 flex-1 flex items-center gap-2.5">
          <span class="text-xs font-bold font-mono nb-muted shrink-0 tabular-nums">#${start + i + 1}</span>
          <p class="text-xs sm:text-sm font-medium truncate">${escText(p.statement)}</p>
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
      void 0;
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




function getFilteredHomeFormulas() {
  const q = homeFormulaQuery.trim().toLowerCase();
  if (!q) {
    const list = queryDeckSlides({
      subject: activeSubject,
      topics: homeSelectedTopics,
      doShuffle: false
    });
    return homeMode === 'drill' ? list.filter(f => !f.calc) : list; // calculator slides have no drills
  }
  const pool = homeMode === 'drill' ? getAllFormulas() : [...getAllFormulas(), ...window.FormulaRegistry.getCalcSlides()];
  const found = window.FormulaSearch ? window.FormulaSearch.run(pool, q) : [];
  homeSearchTabs = new Map(found.map(r => [r.item.id, r.tab]));
  return found.map(r => r.item);
}
let homeSearchTabs = new Map(); // the tab of a calculator slide that fits the search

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
        <p class="text-xs nb-muted">Try fewer words, or a symbol like Sy.</p>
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
          <span class="min-w-0 flex-1">
            <span class="block text-xs sm:text-sm font-bold truncate">${item.title}</span>
            ${item.calc ? `<span class="block text-[11px] nb-muted truncate">${item.when}</span>` : ''}
          </span>
          <span class="prob-mode-pill shrink-0">${item.calc ? 'Calculator' : topicLbl}</span>
        </div>
      </button>
    `;
  }).join('');

  homeFormulaSearchList.querySelectorAll('[data-open-formula]').forEach(btn => {
    btn.addEventListener('click', () => {
      studyMode = (homeMode === 'recall');
      const id = btn.dataset.openFormula;
      const tab = homeSearchTabs.get(id) || 0;
      jumpToSlideById(id);
      if (tab && window.CalcView) window.CalcView.openTab(id, tab);
    });
  });
}

function renderHomeView() {
  homeTab = 'formulas';
  if (!homeView || !window.FormulaRegistry) return;
  saveHomeState();

  const onFormulas = homeTab === 'formulas';
  const onProblems = homeTab === 'problems';
  const onElements = homeTab === 'elements';

  if (homeTabFormulas) {
    homeTabFormulas?.classList.toggle('is-active', onFormulas);
    homeTabFormulas?.setAttribute('aria-selected', String(onFormulas));
  }
  if (homeTabProblems) {
    homeTabProblems?.classList.toggle('is-active', onProblems);
    homeTabProblems?.setAttribute('aria-selected', String(onProblems));
  }
  if (homeTabElements) {
    homeTabElements?.classList.toggle('is-active', onElements);
    homeTabElements?.setAttribute('aria-selected', String(onElements));
  }

  if (homeFormulasPane) homeFormulasPane.classList.toggle('hidden', !onFormulas);
  if (homeProblemsPane) homeProblemsPane?.classList.toggle('hidden', !onProblems);
  if (homeElementsPane) homeElementsPane?.classList.toggle('hidden', !onElements);
  if (homeFormulaDockRow) homeFormulaDockRow.classList.toggle('hidden', !onFormulas);
  if (homeProblemDockRow) homeProblemDockRow.classList.toggle('hidden', onFormulas);
  if (homeDrillKindBar) homeDrillKindBar.classList.toggle('hidden', !onFormulas || homeMode !== 'drill');

  if (homeMasteryPill) homeMasteryPill.classList.toggle('hidden', !onFormulas);
  if (onProblems) {
    void 0;
    return;
  }
  if (onElements) {
    void 0;
    return;
  }

  if ((activeSubject === 'power-plant' || activeSubject === 'machine-design') && window.PackLoader && !window.PackLoader.isLoaded(activeSubject)) {
    const loadGroup = activeSubject;
    const subLabel = loadGroup === 'machine-design' ? 'Machine Design' : 'Power Plant';
    if (builtHomeSubject !== activeSubject) buildHomeGrid();
    if (homeTopicGroups) {
      homeTopicGroups.innerHTML = `<div class="nb-well p-6 text-center"><p class="text-xs font-bold nb-muted">Loading ${subLabel} formulas...</p></div>`;
    }
    if (homeMasteryPill) homeMasteryPill.textContent = '…';
    if (homeStartBtn) {
      homeStartBtn.textContent = 'Loading...';
      homeStartBtn.disabled = true;
    }
    window.PackLoader.ensure(loadGroup).then(() => {
      builtHomeSubject = null;
      if (currentScreen === 'home' && homeTab === 'formulas') renderHomeView();
    });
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
    ? (window.FormulaRegistry.getFormulaById(lastSavedSession.slideId) || ((lastSavedSession.subject === 'power-plant' || lastSavedSession.subject === 'machine-design') ? { id: lastSavedSession.slideId } : null))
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
          const runResume = () => {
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
          };
          if ((savedSub === 'power-plant' || savedSub === 'machine-design') && window.PackLoader && !window.PackLoader.isLoaded(savedSub)) {
            window.PackLoader.ensure(savedSub).then(runResume);
            return;
          }
          runResume();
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
  if (false) window.ProblemStage.stop();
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
  if (!boxEl || !innerEl || boxEl.classList.contains('hidden') || innerEl.querySelector('.cv-info')) return;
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
  if (slide.calc) {
    window.CalcView.renderInfo(formulaOutput, slide, jumpToSlideById);
    return;
  }
  if (window.katex && typeof window.katex.render === 'function') {
    try {
      window.katex.render(slide.latex, formulaOutput, {
        displayMode: true,
        throwOnError: false
      });
      Spot.bind(slide, formulaOutput, svgContainer);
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
  if (!slide || masked || slide.calc) {
    breakdownStrip.classList.add('hidden');
    breakdownOutput.innerHTML = '';
    return;
  }

  const bd = window.FormulaBreakdowns.get(slide.id, null);
  if (!bd || (!bd.latex && !bd.fallback)) {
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

// Symbol highlighting lives in spotlight.js; these keep its state in step with the rest of the slide
const Spot = window.Spotlight;
window.CalcView.init();
Spot.setNote(document.getElementById('spotNote'));
Spot.onChange = (keys) => {
  spotlightVars = new Set(keys || []);
  const slide = filteredSlides[currentIndex];
  variableLegend.querySelectorAll('[data-legend-keys]').forEach((row) => {
    const on = row._keys.some((k) => spotlightVars.has(k));
    row.classList.toggle('is-spot-active', on);
    row.classList.toggle('is-spot-dim', spotlightVars.size > 0 && !on);
  });
  if (slide && slide.category !== '2d') Engine3D.requestRender();
};

function setSpotlight(keys) {
  haptic(6);
  Spot.pick(keys);
}
const toggleSpotlight = setSpotlight;
function clearSpotlight() {
  Spot.clear();
}

function renderSlide2D(slide, forceReload = false) {
  if (!slide || slide.category !== '2d') return;
  if (!showDiagrams) return;
  if (window.DiagramLoader) {
    window.DiagramLoader.renderInto(svgContainer, slide.id, {
      scope: 'slide',
      forceReload,
      fallbackFn: get2DSVG,
      onRendered: () => Spot.repaint()
    });
    const nextSlide = filteredSlides[currentIndex + 1];
    if (nextSlide && nextSlide.category === '2d') {
      window.DiagramLoader.prefetch(nextSlide.id);
    }
  } else {
    svgContainer.innerHTML = get2DSVG(slide.id);
    Spot.repaint();
  }
}

function renderLegend(slide) {
  if (slide.calc) { variableLegend.innerHTML = ''; return; }
  const rows = Spot.rowsOf(slide);
  variableLegend.innerHTML = rows
    .map(([sym, desc]) => {
      const symText = String(sym).replace(/(^|[\s,/])([A-Za-zα-ωΑ-Ω]+)_\{?([A-Za-z0-9]+)\}?/g, '$1$2<sub>$3</sub>');
      const nice = String(desc).replace(/\s+\|\s+/g, '<br>');
      return `
        <div data-legend-keys class="legend-row">
          <span class="dt-sym">${symText}</span>
          <span class="legend-desc">${nice.charAt(0).toUpperCase()}${nice.slice(1)}</span>
        </div>
      `;
    })
    .join('');

  variableLegend.querySelectorAll('[data-legend-keys]').forEach((row, i) => {
    row._keys = Spot.keysOfSym(rows[i][0]);
    if (row._keys.length) row.addEventListener('click', () => setSpotlight(row._keys));
  });
}

function setDetailTab(tab, auto = false) {
  if (!auto) wantedDetailTab = tab;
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
  if (target === 'guide' && window.FormulaDetails && guideExtras) {
    setTimeout(() => window.FormulaDetails.fit(guideExtras), 20);
  }
}

function renderSlideNotes(slide) {
  if (slide.calc) { renderBreakdown(slide); return; }
  const meta = getSlideMeta(slide) || (slide && (slide.trap || slide.intuition) ? { trap: slide.trap, intuition: slide.intuition } : null);
  const masked = studyMode && !isFormulaRevealed;

  const hasEx = !!(window.FormulaExamples && window.FormulaExamples.hasExample(slide));
  if (detailTabGuide) detailTabGuide.disabled = masked;
  if (detailTabExample) detailTabExample.disabled = masked || !hasEx;

  const trap = (meta && meta.trap) || (window.FormulaDetails ? window.FormulaDetails.extraTrap(slide.id) : '');
  const hasTrap = !!trap;
  const hasIntuition = !!(meta && meta.intuition);


  if (hasTrap && !masked) {
    trapText.textContent = trap;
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

  let hasExtras = false;
  if (guideExtras) {
    if (masked || !window.FormulaDetails) guideExtras.innerHTML = '';
    else hasExtras = window.FormulaDetails.renderGuideExtras(guideExtras, slide);
  }
  if (guideEmptyMsg) {
    guideEmptyMsg.classList.toggle('hidden', hasTrap || hasIntuition || hasExtras);
  }

  renderBreakdown(slide);

  if (window.FormulaExamples) {
    window.FormulaExamples.render(slide, masked);
  }

  // a slide without an example shows Variables, and the next one goes back to the picked tab
  setDetailTab(!hasEx && wantedDetailTab === 'example' ? 'vars' : wantedDetailTab, true);
}

function refreshCurrentSlideColors() {
  if (currentScreen !== 'slides') return;
  const slide = filteredSlides[currentIndex];
  if (!slide) return;
  renderMath(slide);
  renderBreakdown(slide);
  renderLegend(slide);
  if (slide.category === '2d') {
    renderSlide2D(slide);
  } else {
    Engine3D.requestRender();
  }
  updateMeasurePill(slide);
}
// ==================== RECALL MODE & REVIEW QUEUE ====================
function updateStudyUI(statusMsg = '', syncNotes = true) {
  if (filteredSlides[currentIndex]) window.CalcView.sync(filteredSlides[currentIndex].id, studyMode && !isFormulaRevealed);
  if (viewNavGroup) viewNavGroup.classList.toggle('hidden', studyMode);
  if (recallNavGroup) recallNavGroup.classList.toggle('hidden', !studyMode);
  if (mobileDetailsBtn) {
    const noDetails = studyMode || !!(filteredSlides[currentIndex] && filteredSlides[currentIndex].calc);
    mobileDetailsBtn.classList.toggle('hidden', noDetails);
    mobileDetailsBtn.classList.toggle('inline-flex', !noDetails);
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
  if (viewDoneDrillBtn) viewDoneDrillBtn.classList.toggle('hidden', filteredSlides.every(s => s.calc));
  const label = getActiveDeckLabel();
  if (viewDoneSub) viewDoneSub.textContent = label;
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
  const slide = filteredSlides[currentIndex];
  // Next and Prev leave Details open; anything else starts with it closed
  const keepDetails = isDetailSheetOpen() && !!slide && !slide.calc && !studyMode && (direction === 'next' || direction === 'prev');
  if (!keepDetails) closeDetailSheet();
  if (!slide) return;

  if (slideStageEl) slideStageEl.scrollTop = 0; // phones scroll the whole slide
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
  document.body.classList.toggle('calc-slide', !!slide.calc);
  renderMath(slide);
  isFormulaRevealed = !studyMode;
  updateStudyUI('', false);
  saveSessionState();

  updateMeasurePill(slide);
  renderLegend(slide);
  renderSlideNotes(slide);
  if (keepDetails) {
    detailCard.querySelectorAll('.detail-panels, .detail-panels > *').forEach((el) => { el.scrollTop = 0; });
    openDetailSheet();
  }

  if (window.DiagramEditor) window.DiagramEditor.syncButtonForSlide(slide);
  if (window.FormulaEditor) window.FormulaEditor.syncButtonForSlide(slide.calc ? null : slide);
  if (slide.calc) {
    Engine3D.stop();
    canvas3dWrapper.classList.add('hidden');
    if (autoRotateBtn) autoRotateBtn.classList.add('hidden');
    svgContainer.classList.add('hidden');
  } else if (slide.category === '2d') {
    Engine3D.stop();
    canvas3dWrapper.classList.add('hidden');
    if (autoRotateBtn) autoRotateBtn.classList.add('hidden');
    svgContainer.classList.remove('hidden');
    renderSlide2D(slide);
  } else {
    svgContainer.classList.add('hidden');
    canvas3dWrapper.classList.remove('hidden');
    if (autoRotateBtn) autoRotateBtn.classList.remove('hidden');
    if (showDiagrams) Engine3D.start(slide.id);
    else Engine3D.stop();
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

function jumpToSlideById(targetId) {
  const targetSlide = window.FormulaRegistry
    ? window.FormulaRegistry.getFormulaById(targetId)
    : (window.GeometryBase ? window.GeometryBase.slides.find(s => s.id === targetId) : null);
  if (!targetSlide && window.PackLoader && !window.PackLoader.areAllFormulasLoaded()) {
    window.PackLoader.ensureAll(['power-plant', 'machine-design']).then(() => {
      if (window.FormulaRegistry && window.FormulaRegistry.getFormulaById(targetId)) {
        jumpToSlideById(targetId);
      }
    });
    return;
  }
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
    applyDeckSelection({ topics: targetSlide && targetSlide.calc ? [targetSlide.topics[0]] : [], doShuffle: false, targetSlideId: targetId });
    if (window.OverviewModal) window.OverviewModal.close();
    return;
  }
  currentIndex = Math.max(0, idx);
  if (window.OverviewModal) window.OverviewModal.close();
  renderSlide('fade');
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
  if (window.OverviewModal && typeof window.OverviewModal.refreshTheme === 'function') {
    window.OverviewModal.refreshTheme();
  }
}

function applyDiagramVisibility(visible, save = true) {
  showDiagrams = !!visible;
  document.body.classList.toggle('hide-diagrams', !showDiagrams);
  if (diagramToggleBtn) {
    diagramToggleBtn.setAttribute('aria-pressed', String(showDiagrams));
    diagramToggleBtn.title = showDiagrams ? 'Hide Diagrams (V)' : 'Show Diagrams (V)';
  }
  if (save) {
    try { localStorage.setItem('formulas-show-diagrams', showDiagrams ? '1' : '0'); } catch (e) {}
  }
  if (currentScreen === 'slides') {
    const slide = filteredSlides[currentIndex];
    if (slide && slide.category === '2d' && showDiagrams) {
      renderSlide2D(slide);
    } else if (slide && slide.category === '3d') {
      if (showDiagrams) Engine3D.start(slide.id);
      else Engine3D.stop();
    }
    fitAllMath();
  } else if (currentScreen === 'drill' && window.FormulaDrill && typeof window.FormulaDrill.refreshDiagrams === 'function') {
    window.FormulaDrill.refreshDiagrams();
  } else if (false) {
    window.ProblemStage.refreshDiagrams();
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
          }).filter(f => !f.calc);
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
    if (homeFormulaQuery.trim() && window.PackLoader && !window.PackLoader.areAllFormulasLoaded()) {
      window.PackLoader.ensureAll(['power-plant', 'machine-design']).then(() => {
        if (currentScreen === 'home' && homeTab === 'formulas' && homeFormulaQuery.trim()) renderHomeView();
      });
    }
    formulaSearchTimer = setTimeout(renderHomeView, 80);
  });
}
[homeTabFormulas, homeTabProblems, homeTabElements].forEach(btn => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    homeTab = btn.dataset.homeTab;
    renderHomeView();
  });
});

if (homeProblemSearch) {
  let probSearchTimer = null;
}

if (homeElemSearch) {
  let elemSearchTimer = null;
}

[homeProbModePracticeBtn, homeProbModeQuizBtn].forEach(btn => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    homeProbMode = btn.dataset.homeProbMode;
    if (false) void 0;
    else void 0;
  });
});

if (homeProbShuffleBtn) {
  homeProbShuffleBtn.addEventListener('click', () => {
    homeProbShuffle = !homeProbShuffle;
    if (false) void 0;
    else void 0;
  });
}

if (homeProbStartBtn) {
  homeProbStartBtn.addEventListener('click', () => {
    const isElem = homeTab === 'elements';
    const matches = isElem ? [] : getFilteredHomeProblems();
    if (!matches.length) return;
    const list = homeProbShuffle ? shuffleArray(matches) : matches;
    const label = isElem
      ? (homeElemQuery.trim() ? `Elements: "${homeElemQuery.trim()}"` : 'Elements')
      : (homeProbQuery.trim()
        ? `Search: "${homeProbQuery.trim()}"`
        : (homeProbFolder || 'Problems'));
    void 0;
  });
}

if (footerRevealBtn) footerRevealBtn.addEventListener('click', revealFormula);

formulaBox.addEventListener('click', (e) => {
  if (studyMode && !isFormulaRevealed) {
    revealFormula();
    return;
  }
  setSpotlight(Spot.keysAt(e.target));
});

const diagramCardEl = document.getElementById('diagramCard');
const spotLocked = () => studyMode && !isFormulaRevealed;
if (diagramCardEl) {
  diagramCardEl.addEventListener('click', (e) => {
    if (spotLocked() || e.target.closest('button')) return;
    const keys = Spot.keysNear(e.clientX, e.clientY);
    if (keys) setSpotlight(keys); else if (Spot.pinned()) clearSpotlight();
  });
}
// With a mouse, pointing at a symbol, a part of the drawing or a variable previews it; a click keeps it
if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
  let last = '';
  const look = (keys) => {
    const id = keys ? keys.join(' ') : '';
    if (id === last) return;
    last = id;
    Spot.preview(keys);
  };
  const move = (e) => { if (!spotLocked()) look(e.target.closest('button') ? null : Spot.keysAt(e.target)); };
  [formulaBox, diagramCardEl].forEach((el) => { if (el) { el.addEventListener('pointerover', move); el.addEventListener('pointerleave', () => look(null)); } });
  variableLegend.addEventListener('pointerover', (e) => { const row = e.target.closest('[data-legend-keys]'); look(row && row._keys.length ? row._keys : null); });
  variableLegend.addEventListener('pointerleave', () => look(null));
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

if (diagramToggleBtn) {
  diagramToggleBtn.addEventListener('click', () => {
    haptic(6);
    applyDiagramVisibility(!showDiagrams, true);
  });
}

document.getElementById('themeToggle').addEventListener('click', () => {
  const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
});

window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const overviewOpen = !!(window.OverviewModal && window.OverviewModal.isOpen());
  const isTyping = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';

  const diagEditOpen = !!(window.DiagramEditor && window.DiagramEditor.isOpen());
  if (diagEditOpen) {
    if (e.key === 'Escape') { window.DiagramEditor.close(); }
    return;
  }
  const formulaEditOpen = !!(window.FormulaEditor && window.FormulaEditor.isOpen());
  if (formulaEditOpen) {
    if (e.key === 'Escape') { window.FormulaEditor.close(); }
    return;
  }
  const studio3dOpen = !!(window.Studio3D && window.Studio3D.isOpen());
  if (studio3dOpen) {
    if (e.key === 'Escape') { window.Studio3D.close(); }
    return;
  }
  const createSetOpen = !!(window.ExamSets && window.ExamSets.isCreateModalOpen());
  const viewDoneOpen = viewDoneModal && !viewDoneModal.classList.contains('hidden');
  const recallDoneOpen = recallSummaryModal && !recallSummaryModal.classList.contains('hidden');
  if (!isTyping && !createSetOpen && !viewDoneOpen && !recallDoneOpen && !overviewOpen && currentScreen !== 'home' && (e.key === 'v' || e.key === 'V')) {
    e.preventDefault();
    haptic(6);
    applyDiagramVisibility(!showDiagrams, true);
    return;
  }
  if (e.key === 'Escape') {
    if (createSetOpen) { if (false) window.ExamSets.closeCreateModal(); return; }
    if (viewDoneOpen) { closeViewDoneModal(); return; }
    if (recallDoneOpen) { closeRecallSummary(); return; }
    if (overviewOpen) { if (window.OverviewModal) window.OverviewModal.close(); return; }
    if (currentScreen === 'home' && homeTab === 'formulas' && homeFormulaQuery.trim()) {
      homeFormulaQuery = '';
      if (homeFormulaSearch) homeFormulaSearch.value = '';
      renderHomeView();
      return;
    }
    if (currentScreen !== 'home') { showHomeView(); return; }
  }
  if (isTyping || createSetOpen || viewDoneOpen || recallDoneOpen) return;

  if (currentScreen === 'home' && window.OverviewModal) {
    if (e.key === '/') {
      e.preventDefault();
      window.OverviewModal.open(overviewOpen ? window.OverviewModal.getMode() : 'index', true);
      return;
    }
    if (e.key === 'g' || e.key === 'G') {
      if (overviewOpen && window.OverviewModal.getMode() === 'index') window.OverviewModal.close();
      else window.OverviewModal.open('index', false);
      return;
    }
    if (e.key === 'q' || e.key === 'Q') {
      if (overviewOpen && window.OverviewModal.getMode() === 'sheet') window.OverviewModal.close();
      else window.OverviewModal.open('sheet', false);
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

  } else if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey) {
    window.CalcView.toggle();
  } else if (e.key === 'd' || e.key === 'D') {
    e.preventDefault();
    if (studyMode || (filteredSlides[currentIndex] && filteredSlides[currentIndex].calc)) return;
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
  const isLocalDev = typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.hostname === '[::1]');
  window.addEventListener('load', () => {
    if (isLocalDev) {
      navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister())).catch(() => {});
    } else {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
      requestOfflineDiagrams();
    }
  });
}

// Ask the service worker to download every diagram for offline use (see sw.js).
// Skipped when the device has Data Saver on, so it does not use up mobile data.
// It runs on every load but only downloads diagrams missing from the cache.
function requestOfflineDiagrams() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && conn.saveData) return;
  navigator.serviceWorker.ready
    .then((reg) => {
      const worker = reg.active || navigator.serviceWorker.controller;
      if (worker) worker.postMessage({ type: 'cache-diagrams' });
    })
    .catch(() => {});
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    Engine3D.stop();
  } else if (currentScreen === 'slides') {
    const slide = filteredSlides[currentIndex];
    if (slide && slide.category === '3d' && showDiagrams) Engine3D.start(slide.id);
  } else if (currentScreen === 'drill' && window.FormulaDrill) {
    window.FormulaDrill.refreshTheme();
  } else if (false) {
    window.ProblemStage.refreshTheme();
  }
});

// ==================== INIT ====================
window.addEventListener('DOMContentLoaded', () => {
  if (window.FormulaRegistry && typeof window.FormulaRegistry.flushPacks === 'function') {
    window.FormulaRegistry.flushPacks();
  }
  if (window.FormulaEditor && typeof window.FormulaEditor.applySavedOverrides === 'function') {
    window.FormulaEditor.applySavedOverrides();
  }
  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem('formulas-theme') || 'light';
    const rawSession = localStorage.getItem('formulas-session');
    if (rawSession) lastSavedSession = JSON.parse(rawSession);
  } catch (e) {}

  loadMasteredIds();
  if (false) window.ExamSets.init();
  if (window.OverviewModal) window.OverviewModal.init();
  if (window.DiagramEditor) window.DiagramEditor.init();
  if (window.FormulaEditor) window.FormulaEditor.init();
  if (window.Studio3D) window.Studio3D.init();
  if (window.SlideSwipe) {
    window.SlideSwipe.init({
      stage: slideStageEl,
      container: slideContainer,
      stamp: document.getElementById('swipeStamp'),
      canSwipe: () => currentScreen === 'slides' && !isDetailSheetOpen(),
      resolveAction: (dx) => {
        if (dx < 0) {
          if (currentIndex < filteredSlides.length - 1) return 'next';
          return studyMode ? 'finish-recall' : 'finish-view';
        }
        if (dx > 0 && currentIndex > 0) return 'prev';
        return null;
      },
      onCommit: (action) => {
        if (action === 'next') goNext();
        else if (action === 'prev') goPrev();
        else if (action === 'finish-view') openViewDoneModal();
        else if (action === 'finish-recall') openRecallSummary();
      },
      haptic
    });
  }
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
  let savedDiagrams = true;
  try { savedDiagrams = localStorage.getItem('formulas-show-diagrams') !== '0'; } catch (e) {}
  applyDiagramVisibility(savedDiagrams, false);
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
  updateProblemSetProgress: (...args) => window.ExamSets && window.ExamSets.updateProgress(...args),
  deleteProblemSet: (...args) => window.ExamSets && window.ExamSets.deleteSet(...args),
  resetProblemSet: (...args) => window.ExamSets && window.ExamSets.resetSet(...args),
  getCurrentSlideId: () => filteredSlides[currentIndex]?.id || null,
  getCurrentSlide: () => filteredSlides[currentIndex] || null,
  refreshCurrentDiagram: (forceReload = false) => {
    const s = filteredSlides[currentIndex];
    if (!s) return;
    if (s.category === '2d') renderSlide2D(s, forceReload);
    else if (s.category === '3d' && showDiagrams) Engine3D.start(s.id);
  },
  refreshCurrentSlide: () => {
    if (currentScreen !== 'slides') return;
    const s = filteredSlides[currentIndex];
    if (!s) return;
    slideTitle.textContent = s.title;
    renderMath(s);
    renderLegend(s);
    renderSlideNotes(s);
    if (window.FormulaEditor) window.FormulaEditor.syncButtonForSlide(s);
  },
  jumpToSlideById,
  refreshHomeProblems: () => { if (currentScreen === 'home') void 0; },
  getHomeBankContext: () => ({ tab: homeTab, subject: homeProbSubject, folder: homeProbFolder }),
  getProblemTopicGroup,
  shuffleArray,
  getActiveSubject: () => activeSubject,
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