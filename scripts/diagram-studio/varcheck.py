# Which of the formula's own symbols appear as labels in its diagram?
# Prints formulas whose diagram shows few of them (chip and caption are not counted).
import sys, os, re, json, glob
import xml.etree.ElementTree as ET
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from latex2chip import chip_eq
ROOT = sys.argv[1]
F = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'formulas.json'), encoding='utf8'))
MAN = dict(re.findall(r'"([^"]+)":\s*"(diagrams/[^"]+\.svg)"', open(f'{ROOT}/js/core/diagram-manifest.js').read()))
NS = '{http://www.w3.org/2000/svg}'
FUNCS = {'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'ln', 'log', 'exp', 'det', 'max', 'min', 'lim', 'arc', 'rad', 'sinh', 'cosh', 'tanh', 'and', 'or'}
def symbols(eq):
    eq = re.sub(r'\b(' + '|'.join(sorted(FUNCS, key=len, reverse=True)) + r')\b', ' ', eq)
    out = set()
    for m in re.finditer(r'([A-Za-zΑ-Ωα-ωΔθ])(?:_\{([^}]*)\}|_([A-Za-z0-9]))?', eq):
        base, sub = m[1], m[2] or m[3] or ''
        out.add((base, sub))
    return out
def labels(path):
    root = ET.parse(path).getroot()
    txt = []
    for e in root.iter(NS + 'text'):
        y = e.get('y')
        if y in ('32', '403', '405'): continue
        out = e.text or ''
        for c in e:
            bs = c.get('baseline-shift')
            out += ('_{' + (c.text or '') + '}' if bs == 'sub' else (c.text or '')) + (c.tail or '')
        txt.append(out)
    return ' '.join(txt)
rows = []
for fid, f in F.items():
    if fid not in MAN or not os.path.exists(f'{ROOT}/{MAN[fid]}'): continue
    syms = symbols(chip_eq(f['latex']).split('=', 1)[-1] if '=' in chip_eq(f['latex']) else chip_eq(f['latex'])) | symbols(chip_eq(f['latex']).split('=', 1)[0])
    if not syms: continue
    L = labels(f'{ROOT}/{MAN[fid]}')
    found = {s for s in syms if re.search(r'(?<![A-Za-z])' + re.escape(s[0]) + (r'_\{?' + re.escape(s[1]) if s[1] else r'(?![a-z])'), L)}
    rows.append((len(found)/len(syms), fid, sorted(a + ('_' + b if b else '') for a, b in syms - found)))
rows.sort()
thr = float(sys.argv[2]) if len(sys.argv) > 2 else 0.34
bad = [r for r in rows if r[0] < thr]
for r in bad: print(f'{r[0]:.2f} {r[1]:28s} missing: {" ".join(r[2])}')
print(len(bad), 'of', len(rows), 'below', thr)
