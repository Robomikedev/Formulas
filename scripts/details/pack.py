"""Write js/subjects/details-*.js: the worked example, scaling, rearrangements and extra warnings shown in the Details window.
Needs /tmp/out-<subject>.json (python3 build.py <subject>), optional /tmp/re-<subject>.json (FULL=1 run: rearranged formulas)."""
import json, re, glob, os, html, pathlib
from tex import *; from units import unit
import tex, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]/'symbols')); import rename      # one quantity, one symbol
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
A = json.load(open(HERE/'data/formulas.json')); OLD = json.load(open(HERE/'data/older-examples.json'))
H = {}
for p in sorted(HERE.glob('hand/*.txt')):
    for l in open(p, encoding='utf8'):
        if l.strip(): a = [x.strip() for x in re.split(r' \| ', l.strip())]; H[a[0]] = [a[1], [x.strip() for x in a[2].split(';;')], a[3]]
PURE = {'algebra', 'worded', 'progressions', 'prob-stat', 'matrices', 'complex-vectors', 'trigonometry', 'diff-calc', 'int-calc-de', 'de-laplace', 'conics', 'analytic-geom', 'sci-shop'}
MAN = json.loads(re.search(r'files: (\{.*?\n  \})', open(ROOT/'js/core/diagram-manifest.js', encoding='utf8').read(), re.S)[1])
def caption(i):
    f = ROOT/MAN.get(i, 'x')
    if not f.exists(): return ''
    m = re.search(r'<title>(.*?)</title>', open(f, encoding='utf8').read(), re.S); c = html.unescape(m[1]).strip() if m else ''
    return c if len(c) > 9 and ' ' in c else ''
def warn(f):
    """A caution that follows from the formula itself, for formulas that have none"""
    L = f['latex']; txt = ' '.join(d for _, d, *_ in f['legend']); T = f['top']; W = []
    if re.search(r'e\^\{[^}]*(\\theta|\\beta)', L): W.append('The angle in the exponent must be in radians.')
    elif re.search(r'\brad\b|radians', txt) and re.search(r'\\theta|\\phi|\\alpha|\\beta', L): W.append('Use radians here, not degrees.')
    if re.search(r'2\\pi\s*T\s*N|2\\pi\s*TN|\\pi\s*D\s*N|\\pi\s*DN', L) and not re.search(r'33000|1000|\}\{12\}|\}\{60\}|rpm', L+txt): W.append('N is in rev/s: divide rpm by 60.')
    if f['sub'] == 'power-plant' or T == 'sci-thermo-ee':
        if re.search(r'T_1|T_2|RT|T_H|T_L', L) and re.search(r'\\frac\{?T|/T|RT|T_H|T_L|\^4|\\ln', L) and T not in ('pp-ac-dc', 'pp-chimney'): W.append('Temperatures must be absolute: K = °C + 273.')
        elif re.search(r'PV|P_1V|\\frac\{?P_', L) and 'P_1' in L and T in ('pp-thermo', 'pp-gas-cycles', 'pp-compressors', 'pp-gas-turbine'): W.append('Use absolute pressure: gage + atmospheric.')
    if re.search(r'\{2000\}', L): W.append('Dividing by 2000 turns m²/s² into kJ/kg, so keep v in m/s and h in kJ/kg.')
    if T.startswith('econ') and re.search(r'\(1\s*\+\s*i\)', L): W.append('i and n must use the same period: a monthly rate goes with months.')
    if re.search(r'\\ln', L) and not W and f['sub'] != 'math': W.append('This is ln (base e), not log (base 10).')
    if re.search(r'\bD_o|\bD_i', L) and re.search(r'\^4', L) and not W: W.append('Raise each diameter to the 4th power first, then subtract.')
    if not W and re.search(r'(?<![A-Za-z])d\^\{?2|D\^\{?2|r\^\{?2', L) and re.search(r'\\pi', L): W.append('Check whether the diameter or the radius is given before squaring.')
    if not W and re.search(r'\\pm', L) and T.startswith(('sci', 'md-mech')): W.append('Plus when speeding up, minus when slowing down.')
    if not W and T in ('trigonometry', 'polygons', 'triangles') and re.search(r'\\(sin|cos|tan)', L): W.append('Check that the calculator is in the right angle mode.')
    if not W and T in ('int-calc-de',) and '\\int' in L: W.append('Do not forget + C on an indefinite integral, and adjust for the inner derivative.')
    if not W and T == 'diff-calc' and re.match(r'd\(', L): W.append('Chain rule: always multiply by du.')
    if not W and T.startswith('pp') and re.search(r'\be_[a-z]+\s*=', L): W.append('Enter efficiencies as decimals: 85% = 0.85.')
    return W[0] if W else ''
OUT = {'math': 'details-math.js', 'machine-design': 'details-mdsp.js', 'power-plant': 'details-pipe.js'}
r6 = lambda v: float(f'{v:.10g}')
stat = {}
for sub, fn in OUT.items():
    E = json.load(open(HERE/f'out/{sub}.json')); RE = json.load(open(HERE/f'data/solve-for-{sub}.json')) if os.path.exists(HERE/f'data/solve-for-{sub}.json') else {}
    D = {}; n = dict(calc=0, hand=0, old=0, none=0, k=0, q=0, w=0, d=0)
    for f in A:
        if f['sub'] != sub: continue
        i = f['id']; o = E.get(i); d = {}
        if i in H: d['h'] = H[i]; n['hand'] += 1
        elif i in OLD and not OLD[i]['spec']: n['old'] += 1
        elif o and any(t['t'] for t in o['tpl']) and not o['warn']:
            n['calc'] += 1; used = set()
            for t in o['tpl']: used |= set(t['f'])
            d['g'] = [[a, k, r6(v), u, ('gravity' if k == 'g' and b[:3] in ('9.8', '32.') else 'Stefan–Boltzmann constant' if b.startswith('5.67') else b)] for a, k, v, u, b in o['given'] if k in used]
            d['c'] = [{k: v for k, v in t.items() if v or k in 'xneo'} | {'h': o['res'][j][0], 'd': o['res'][j][3]} for j, t in enumerate(o['tpl']) if t['t']]
        else: n['none'] += 1; print('NO EXAMPLE', i, o and (o['warn'], [t['t'] for t in o['tpl']]))
        if o and not o['warn'] and f['top'] not in PURE:
            fixed = {g[0] for g in o['given'] if g[1] in ('g', 'R̄', 'R_u', 'N_A') or (g[1] == 'σ' and g[2] < 1e-6) or (g[1] == 'G' and g[2] < 1e-6)}
            sc = [x for x in o['sc'] if x[0] not in fixed]
            if sc: d['k'] = [o['x'], sc]; n['k'] += 1
            q = [[next((g[0] for g in o['given'] if g[1] == s), s), t] for s, t in RE.get(i, {}).get('re', []) if len(t) < 130]; q = [x for x in q if x[0] not in fixed]
            if q: d['q'] = q[:6]; n['q'] += 1
        if not f['trap']:
            w = warn(f)
            if w: d['w'] = w; n['w'] += 1
        c = caption(i); ws = lambda t: {w[:5] for w in re.findall(r'[a-z]{3,}', t.lower())}; cw = ws(c)
        if cw and len(cw & ws(f['title']+' '+(f['intu'] or ''))) >= .4*len(cw): c = ''
        if c and c.lower().strip(' .') not in (f['intu'] or '').lower() and (f['intu'] or '').lower().strip(' .') not in c.lower(): d['d'] = c[0].upper()+c[1:]; n['d'] += 1
        D[i] = rename.example(d, rename.MAP.get(i, {}), i)
    body = ',\n'.join(json.dumps(k)+':'+json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in D.items())
    open(ROOT/'js/subjects'/fn, 'w', encoding='utf8').write('// Auto-generated by scripts/details/pack.py: worked examples and guide extras\nwindow.FormulaDetails.add({\n'+body+'\n});\n'); print(sub, n, os.path.getsize(ROOT/'js/subjects'/fn)//1024, 'KB')
