# Builds the cheat-sheet formulas: diagrams, JS packs and display order.
#   python3 build_cs.py [topic-file ...]      (default: every topics/cs_*.py)
import sys, os, re, json, glob, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, 'topics')]
from lib import doc, sb
from latex2chip import chip_eq
import cs
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
mods = sys.argv[1:] or sorted(os.path.basename(f)[:-3] for f in glob.glob(f'{HERE}/topics/cs_*.py'))
for m in mods: importlib.import_module(m)
MAN = dict(re.findall(r'"([^"]+)":\s*"(diagrams/[^"]+\.svg)"', open(f'{ROOT}/js/core/diagram-manifest.js', encoding='utf8').read()))
F = json.load(open(f'{HERE}/formulas.json', encoding='utf8'))
out = []
MARK = os.environ.get('MARK')      # MARK=gear rebuilds only the drawings that hold a gear
sys.path.insert(0, f'{ROOT}/scripts/symbols'); import rename as renames
def save(rel, svg):
    if MARK and f'<!--{MARK}-->' not in svg: return
    if os.environ.get('ONLY') and os.path.basename(rel)[:-4] not in os.environ['ONLY'].split(): return      # ONLY="id id" rebuilds just those
    svg = re.sub(r'<!--\w+-->', '', svg)
    svg = renames.svg(svg, os.path.basename(rel)[:-4])      # one quantity, one symbol: scripts/symbols/renames.txt
    os.makedirs(os.path.dirname(f'{ROOT}/{rel}'), exist_ok=True); open(f'{ROOT}/{rel}', 'w', encoding='utf8').write(svg); out.append(rel)
clean = lambda s: re.sub(r'\s+', ' ', s).strip()
_ce = chip_eq
chip_eq = lambda l: _ce(re.sub(r',?\s*\\q?quad', r' \\;,\\; ', l)).replace('Δ ', 'Δ')
clones = []
for fid, n in cs.NEW.items():
    if isinstance(n['svg'], tuple): clones.append(fid); continue   # reuses another drawing
    save(f"diagrams/formulas/{n['subject']}/{n['topics'][0]}/{fid}.svg", doc(fid, n['eq'] or clean(chip_eq(n['latex'])), n['svg'], n['cap']))
from build import existing
for fid, (svg, cap) in cs.REDRAW.items():
    if fid not in MAN: print('!! unknown id', fid); continue
    if cap is None: cap = existing(fid, 'cap') or ''
    save(MAN[fid], doc(fid, cs.EQ.get(fid) or clean(chip_eq(F[fid]['latex'])), svg, cap))
def relabel(body, table, src=''):
    m = renames.MAP.get(src, {}); table = table | {m[k]: v for k, v in table.items() if k in m}      # the source drawing may already carry the new symbols
    def one(m):
        flat = re.sub(r'<tspan baseline-shift="sub"[^>]*>(.*?)</tspan>', r'_\1', m[2]); flat = re.sub('<[^>]+>', '', flat)
        return m[0] if flat not in table else (m[1] + sb(table[flat]) + '</text>' if table[flat] else '')
    return re.sub(r'(<text[^>]*>)(.*?)</text>', one, body, flags=re.S)
def body_of(src):
    rel = MAN.get(src) or next((f'diagrams/formulas/{s}' for s in [os.path.relpath(x, f'{ROOT}/diagrams/formulas') for x in glob.glob(f'{ROOT}/diagrams/formulas/*/*/{src}.svg')]), None)
    if not rel: print('!! clone source missing', src); return ''
    s = open(f'{ROOT}/{rel}', encoding='utf8').read(); s = s[s.index('</defs>')+7:s.rindex('</svg>')]
    s = re.sub(r'<rect data-chip="s"[^>]*/>', '', s)
    s = re.sub(r'<rect[^>]*y="12"[^>]*height="30"[^>]*/>', '', s, count=1); s = re.sub(r'<text[^>]*y="32"[^>]*>.*?</text>', '', s, count=1, flags=re.S); s = re.sub(r'<text[^>]*y="405"[^>]*>.*?</text>', '', s, flags=re.S)
    return re.sub(r'url\(#([Hrgok])-[^)]*\)', r'url(#\1)', s)
for fid in clones:
    n = cs.NEW[fid]; save(f"diagrams/formulas/{n['subject']}/{n['topics'][0]}/{fid}.svg", doc(fid, n['eq'] or clean(chip_eq(n['latex'])), relabel(body_of(n['svg'][1]), cs.LAB.get(fid, {}), n['svg'][1]), n['cap']))
if cs.MISS: print('!! no meaning for', cs.MISS)
known = set(MAN) | set(F) | set(cs.NEW)
for t, L in cs.ORDER.items():
    bad = [i for i in L if i not in known]
    if bad: print('!! order: unknown', t, bad)
    if len(set(L)) != len(L): print('!! order: repeated', t, sorted({i for i in L if L.count(i) > 1}))
open(f'{HERE}/last_build.txt', 'w').write('\n'.join(out))
print(len(cs.NEW), 'new,', len(cs.REDRAW), 'redrawn')
