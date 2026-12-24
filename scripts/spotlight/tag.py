"""Links formula symbols to diagram parts: writes data-v="symbol ..." on the shapes and labels of every SVG.
Run: python3 tag.py [ids...]   then: node ../sync-diagrams.cjs      Corrections for single diagrams go in fixes.json."""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).parent; ROOT = HERE.parents[1]
fix = json.loads((HERE / 'fixes.json').read_text(encoding='utf8')) if (HERE / 'fixes.json').exists() else {}
files = {f.stem: f for f in sorted((ROOT / 'diagrams/formulas').rglob('*.svg'))}
ids = sys.argv[1:] or list(files); rep = {}; changed = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); pg = b.new_page(viewport={'width': 1200, 'height': 900})
    pg.goto((ROOT / 'index.html').as_uri()); pg.wait_for_timeout(900); pg.evaluate("PackLoader.ensureAll(['machine-design','power-plant'])"); pg.wait_for_timeout(1500)
    for js in ('js/formulas/symbol-notes.js', 'js/core/spotlight.js'): pg.add_script_tag(path=str(ROOT / js))
    pg.add_script_tag(path=str(HERE / 'tag-page.js')); pg.evaluate('document.fonts.ready.then(()=>1)')
    for i in ids:
        raw = files[i].read_text(encoding='utf8'); base = i.split('--')[0]
        r = pg.evaluate("([i,raw,fix])=>{const f=FormulaRegistry.getFormulaById(i);if(!f)return null;try{return tagDiagram(f,raw,fix)}catch(e){return {err:String(e.stack).slice(0,300)}}}", [base, raw, fix.get(i, {})])
        if not r or r.get('err') or not r['count']: print('PROBLEM', i, r and (r.get('err') or 'count')); continue
        svg = r.pop('svg'); rep[i] = r
        if svg != raw: files[i].write_text(svg, encoding='utf8', newline=''); changed += 1
    b.close()
json.dump(rep, open('/tmp/tag-report.json', 'w'), ensure_ascii=False)
tot = sum(len(r['f']) for r in rep.values())
print(f"{len(rep)} diagrams, {changed} written; symbols {tot}, in the drawing {tot - sum(len(r['no']) for r in rep.values())}, label only {sum(len(r['nogeo']) for r in rep.values())}, not in heading {sum(len(r['nochip']) for r in rep.values())}")
