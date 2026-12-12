#!/usr/bin/env node
const fs = require('fs');
const vm = require('vm');
const os = require('os');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const htmlPath = path.join(ROOT, 'index.html');
const statusPath = path.join(ROOT, 'walkthrough-status.json');

const html = fs.readFileSync(htmlPath, 'utf8').replace(/\r\n/g, '\n');
const scripts = [...html.matchAll(/<script\s+(?:defer\s+)?src="\.\/([^"]+)"/g)]
  .map(m => m[1])
  .filter(s => s === 'js/core/registry.js' || s === 'js/core/pack-loader.js' || s.startsWith('js/subjects/math.js') || s.startsWith('js/problems/'));

const sandbox = {
  console, Math, Date, JSON, Set, Map, Array, Object, Number, String, Boolean, RegExp, Error,
  document: { documentElement: { classList: { contains: () => false } }, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
  addEventListener() {}, removeEventListener() {}
};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.globalThis = sandbox;

const ctx = vm.createContext(sandbox);
const queue = scripts.slice();
const seen = new Set();
for (let i = 0; i < queue.length; i++) {
  const rel = queue[i];
  if (seen.has(rel) || rel.endsWith('problem-stage.js')) continue;
  seen.add(rel);
  const full = path.join(ROOT, rel);
  if (fs.existsSync(full)) {
    vm.runInContext(fs.readFileSync(full, 'utf8'), ctx, { filename: rel });
    if (rel === 'js/core/pack-loader.js' && sandbox.window.PackLoader) {
      queue.push(
        ...sandbox.window.PackLoader.getGroupScripts('problems-math'),
        ...sandbox.window.PackLoader.getGroupScripts('walkthroughs-math')
      );
    }
  }
}

const allProblems = sandbox.window.FormulaRegistry.getProblems({ subjectId: 'all' });
const computational = allProblems.filter(p => !(Array.isArray(p.topics) && p.topics.includes('Elements')));
const elements = allProblems.filter(p => Array.isArray(p.topics) && p.topics.includes('Elements'));

const wt = sandbox.window.ProblemWalkthroughs;
const analyzedSet = new Set(wt ? wt.getAnalyzedIds() : []);
const analyzed = computational.filter(p => analyzedSet.has(p.id));
const remaining = computational.filter(p => !analyzedSet.has(p.id));

const byTopicRemaining = {};
remaining.forEach(p => {
  const t = (Array.isArray(p.topics) && p.topics[0]) || 'General';
  byTopicRemaining[t] = (byTopicRemaining[t] || 0) + 1;
});

const status = {
  updatedAt: new Date().toISOString(),
  totalProblems: allProblems.length,
  computationalTotal: computational.length,
  elementsTotal: elements.length,
  analyzedCount: analyzed.length,
  remainingCount: remaining.length,
  batches: wt ? wt.getBatches() : {},
  analyzedIds: analyzed.map(p => p.id),
  remainingByTopic: byTopicRemaining,
  next25Ids: remaining.slice(0, 25).map(p => p.id)
};

fs.writeFileSync(statusPath, JSON.stringify(status, null, 2) + '\n', 'utf8');

console.log(`Walkthrough Status: ${analyzed.length} / ${computational.length} computational problems analyzed (${remaining.length} remaining; ${elements.length} Elements separate).`);
console.log('Remaining by topic:', byTopicRemaining);

// Optional --export N -> writes next N unanalyzed problems to Downloads\Formulas_next_batch.txt
const expIdx = process.argv.indexOf('--export');
if (expIdx >= 0) {
  const n = Math.max(1, parseInt(process.argv[expIdx + 1] || '25', 10) || 25);
  const slice = remaining.slice(0, n);
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const lines = [
    `NEXT UNANALYZED BATCH (${slice.length} of ${remaining.length} remaining | ${analyzed.length}/${computational.length} done)`,
    `Generated: ${status.updatedAt}`,
    ''
  ];
  slice.forEach((p, i) => {
    lines.push(`--- [${i + 1}] ID: ${p.id} | Subject: ${p.subject} | Topics: ${(p.topics || []).join(', ')} | Sources: ${(p.sources || []).join(', ')} ---`);
    lines.push(`Q: ${p.statement}`);
    (p.choices || []).forEach((c, ci) => {
      lines.push(`  ${LETTERS[ci] || ci}. ${c}${ci === p.correctIndex ? '  [ANS]' : ''}`);
    });
    if (p.formula) lines.push(`  Formula: ${p.formula}`);
    lines.push('');
  });
  const dlDir = path.join(os.homedir(), 'Downloads');
  const outPath = fs.existsSync(dlDir)
    ? path.join(dlDir, 'Formulas_next_batch.txt')
    : path.join(ROOT, '_next_batch.txt');
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
  console.log(`Exported next ${slice.length} unanalyzed problems -> ${outPath}`);
}