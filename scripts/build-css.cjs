#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const outPath = path.join(ROOT, 'css/tailwind.css');

const res = spawnSync(
  'npx',
  ['-y', 'tailwindcss@3.4.17', '-c', 'tailwind.config.cjs', '-i', 'css/tailwind.input.css', '-o', 'css/tailwind.css', '--minify'],
  { cwd: ROOT, stdio: 'inherit', shell: true }
);

if (res.status !== 0) {
  console.error('Tailwind CSS compilation failed.');
  process.exit(res.status || 1);
}

if (!fs.existsSync(outPath)) {
  console.error('Expected output css/tailwind.css was not created.');
  process.exit(1);
}

const compiled = fs.readFileSync(outPath, 'utf8');
const kb = (Buffer.byteLength(compiled, 'utf8') / 1024).toFixed(1);
const requiredTokens = ['.hidden', '.flex', '.grid', 'Space Grotesk', 'JetBrains Mono'];
const missing = requiredTokens.filter(tok => !compiled.includes(tok));
if (compiled.length < 4000 || missing.length > 0) {
  console.error('Compiled css/tailwind.css failed sanity check. Missing:', missing.join(', '));
  process.exit(1);
}

console.log(`Built css/tailwind.css (${kb} KB minified).`);

if (process.argv.includes('--bump')) {
  const bump = spawnSync(process.execPath, [path.join(__dirname, 'bump-sw.cjs')], { cwd: ROOT, stdio: 'inherit' });
  if (bump.status !== 0) process.exit(bump.status || 1);
}
