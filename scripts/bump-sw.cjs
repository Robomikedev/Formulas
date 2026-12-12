#!/usr/bin/env node
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const swPath = path.join(ROOT, 'sw.js');
const noBump = process.argv.includes('--no-bump');
const skipValidate = process.argv.includes('--skip-validate');

if (!skipValidate) {
  const valPath = path.join(__dirname, 'validate.cjs');
  if (fs.existsSync(valPath)) {
    const valRes = spawnSync(process.execPath, [valPath, '--pre-bump'], { cwd: ROOT, stdio: 'inherit' });
    if (valRes.status !== 0) {
      console.error('Aborting sw.js update because validation failed.');
      process.exit(valRes.status || 1);
    }
  }
}

if (!fs.existsSync(swPath)) {
  console.error('sw.js not found in project root.');
  process.exit(1);
}

function walkJs(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('_') || ent.name.startsWith('.')) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkJs(full, acc);
    else if (ent.name.endsWith('.js') && !ent.name.endsWith('.min.js')) {
      acc.push('./' + path.relative(ROOT, full).replace(/\\/g, '/'));
    }
  }
  return acc;
}

function walkVendor(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('_') || ent.name.startsWith('.')) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkVendor(full, acc);
    else if (/\.(?:js|css|woff2|woff|ttf)$/i.test(ent.name)) {
      acc.push('./' + path.relative(ROOT, full).replace(/\\/g, '/'));
    }
  }
  return acc;
}

function scanLocalAssets() {
  const list = ['./', './index.html'];

  const rootStatic = fs.readdirSync(ROOT, { withFileTypes: true })
    .filter(e => e.isFile() && !e.name.startsWith('_') && /^(manifest\.webmanifest|favicon\.ico|icon.*\.(svg|png|ico))$/i.test(e.name))
    .map(e => './' + e.name)
    .sort();
  list.push(...rootStatic);

  const cssDir = path.join(ROOT, 'css');
  if (fs.existsSync(cssDir)) {
    const cssFiles = fs.readdirSync(cssDir, { withFileTypes: true })
      .filter(e => e.isFile() && e.name.endsWith('.css') && !e.name.endsWith('.input.css') && !e.name.startsWith('_'))
      .map(e => './css/' + e.name)
      .sort();
    list.push(...cssFiles);
  }

  const vendorFiles = walkVendor(path.join(ROOT, 'vendor')).sort();
  list.push(...vendorFiles);

  const jsFiles = walkJs(path.join(ROOT, 'js')).sort();
  list.push(...jsFiles);

  const walkDiagrams = (dir, acc = []) => {
    if (!fs.existsSync(dir)) return acc;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name.startsWith('_') || ent.name.startsWith('.')) continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walkDiagrams(full, acc);
      else if (ent.name.toLowerCase().endsWith('.svg')) {
        acc.push('./' + path.relative(ROOT, full).replace(/\\/g, '/'));
      }
    }
    return acc;
  };
  list.push(...walkDiagrams(path.join(ROOT, 'diagrams')).sort());

  return [...new Set(list)];
}

let sw = fs.readFileSync(swPath, 'utf8').replace(/\r\n/g, '\n');

const anchorRe = /(['"])\.\/index\.html\1/;
const anchorMatch = anchorRe.exec(sw);
if (!anchorMatch) {
  console.error('Could not locate ./index.html precache array in sw.js.');
  process.exit(1);
}

const quote = anchorMatch[1];
const lineStart = sw.lastIndexOf('\n', anchorMatch.index) + 1;
const indent = (sw.slice(lineStart, anchorMatch.index).match(/^[ \t]*/) || ['  '])[0] || '  ';

let openIdx = -1;
let depth = 0;
for (let i = anchorMatch.index; i >= 0; i--) {
  const ch = sw[i];
  if (ch === ']') depth++;
  else if (ch === '[') {
    if (depth === 0) { openIdx = i; break; }
    depth--;
  }
}

let closeIdx = -1;
let inStr = null;
depth = 0;
for (let i = openIdx; i < sw.length; i++) {
  const ch = sw[i];
  if (inStr) {
    if (ch === '\\') { i++; continue; }
    if (ch === inStr) inStr = null;
    continue;
  }
  if (ch === "'" || ch === '"' || ch === '`') { inStr = ch; continue; }
  if (ch === '[') depth++;
  else if (ch === ']') {
    depth--;
    if (depth === 0) { closeIdx = i; break; }
  }
}

if (openIdx < 0 || closeIdx < 0) {
  console.error('Could not find balanced precache array bounds in sw.js.');
  process.exit(1);
}

const oldSlice = sw.slice(openIdx + 1, closeIdx);
const preservedExternal = [];
for (const m of oldSlice.matchAll(/(['"])(https?:\/\/[^'"]+)\1/g)) {
  const url = m[2];
  if (/cdn\.tailwindcss\.com|cdn\.jsdelivr\.net\/npm\/katex/i.test(url)) continue;
  if (!preservedExternal.includes(url)) preservedExternal.push(url);
}

const localAssets = scanLocalAssets();
const allAssets = [...localAssets, ...preservedExternal];

const openLineStart = sw.lastIndexOf('\n', openIdx) + 1;
const closeIndent = (sw.slice(openLineStart, openIdx).match(/^[ \t]*/) || [''])[0];
const formattedArray = '[\n' + allAssets.map(a => `${indent}${quote}${a}${quote}`).join(',\n') + '\n' + closeIndent + ']';

sw = sw.slice(0, openIdx) + formattedArray + sw.slice(closeIdx + 1);

const versions = [...sw.matchAll(/formulas-v(\d+)/g)].map(m => parseInt(m[1], 10));
if (!versions.length) {
  console.error('Could not find formulas-vN cache version token in sw.js.');
  process.exit(1);
}
const curVer = Math.max(...versions);
const nextVer = noBump ? curVer : curVer + 1;
sw = sw.replace(/formulas-v\d+/g, `formulas-v${nextVer}`);

new vm.Script(sw, { filename: 'sw.js' });
fs.writeFileSync(swPath, sw, 'utf8');

console.log(`Updated sw.js -> formulas-v${nextVer} (${localAssets.length} local + ${preservedExternal.length} external assets precached).`);
