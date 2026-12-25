"""One quantity, one symbol. renames.txt says which old symbol becomes which new one, per formula.
   python3 scripts/symbols/rename.py          rewrite every data file and drawing (only ids not yet in applied.json)
build_cs.py calls svg() on each drawing it saves, so a rebuild keeps the new symbols."""
import re, json, html, sys, os, glob, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
GREEK = dict(alpha='α', beta='β', gamma='γ', delta='δ', epsilon='ε', varepsilon='ε', theta='θ', lambda_='λ', mu='μ', nu='ν', pi='π', rho='ρ', sigma='σ', tau='τ', phi='φ', omega='ω', eta='η', Delta='Δ', psi='ψ')
GREEK['lambda'] = GREEK.pop('lambda_'); TEX = {v: k for k, v in GREEK.items()} | {'ε': 'varepsilon'}
DIG = str.maketrans('₀₁₂₃₄₅₆₇₈₉', '0123456789')
def load():
    M = {}
    for l in open(pathlib.Path(__file__).with_name('renames.txt'), encoding='utf8'):
        l = l.split('#')[0].strip()
        if not l: continue
        ids, r = l.split(' : ')
        m = {}
        for x in re.split(r',\s+', r): a, b = x.split('>'); m[a.strip()] = b.strip()
        for i in ids.split():
            assert not set(M.get(i, {})) & set(m), (i, m); M.setdefault(i, {}).update(m)
    return M
MAP = load()
split = lambda k: k.split('_', 1) if '_' in k else [k, '']
norm = lambda s: re.sub(r'\\(?:text|mathrm)|[{}\s\\]|,(?=max|min)', lambda m: ',' if m[0] == ',' else '', s)
def tex_of(new, oldsub=None, oldnorm=None):
    b, s = split(new)
    B = {'I̅': r'\bar{I}', 'R̅': r'\bar{R}', 'MRR': r'\text{MRR}'}.get(b) or ('\\' + TEX[b] if b in TEX else b)
    if not s: return B
    if oldnorm == s: return B + oldsub
    if s in ('shaft', 'key', 'ave'): return B + r'_{\text{' + s + '}}'
    return B + ('_' + s if len(s) == 1 else '_{' + s.replace('max', r'\max').replace('min', r'\min') + '}')
LT = re.compile(r"\\text\{[^{}]*\}|\\bar\s*(?:\{\s*([A-Za-z])\s*\}|([A-Za-z]))|\\([A-Za-z]+)|([A-Za-z])")
SUB = re.compile(r"('?)\s*_\s*(\{(?:[^{}]|\{[^{}]*\})*\}|\\[A-Za-z]+|[A-Za-z0-9])('?)")
def latex(s, m):
    s = s.replace('\\epsilon', '\\varepsilon')
    if not m: return s
    words = sorted((k for k in m if len(split(k)[0]) > 1 and split(k)[0].isascii()), key=len, reverse=True); out = []; i = 0
    while i < len(s):
        if s[i] == '\x01': j = s.index('\x02', i) + 1; out.append(s[i:j]); i = j; continue
        w = next((w for w in words if s.startswith(w, i) and not (i and (s[i-1].isalpha() or s[i-1] == '\\')) and not s[i+len(w):i+len(w)+1].isalpha()), None)
        if w: out.append(tex_of(m[w])); i += len(w); continue
        if s.startswith('FS', i) and not (i and s[i-1] == '\\'): out.append('FS'); i += 2; continue
        t = LT.match(s, i)
        if not t: out.append(s[i]); i += 1; continue
        if t[0].startswith('\\text'): out.append(t[0]); i = t.end(); continue
        b = (t[1] or t[2]) + '̅' if t[1] or t[2] else GREEK.get(t[3]) if t[3] else t[4]
        if b is None: out.append(t[0]); i = t.end(); continue
        q = SUB.match(s, t.end()); n = norm(q[2]) if q else ''; e = q.end() if q else t.end(); pr = (q[1] or q[3]) if q else ''
        k = b + ('_' + n if n else '')
        if k + pr in m: k += pr; pr = ''
        if k not in m: out.append(s[i:e]); i = e; continue
        r = tex_of(m[k], s[t.end():e], n) + pr
        if re.search(r'\\[A-Za-z]+$', r) and s[e:e+1].isalpha(): r += ' '
        if r[0].isalpha() and out and re.search(r'\\[A-Za-z]+$', ''.join(out[-3:])): r = ' ' + r
        out.append(r); i = e
    return ''.join(out)
def html_of(new): b, s = split(new); return b.replace('I̅', 'Ī') + (f'<sub>{s}</sub>' if s else '')
ENT = {**{f'&{k};': v for k, v in GREEK.items()}}
L = r'A-Za-zα-ωΑ-Ω'
def prose(s, m, whole=False):
    """HTML or plain text: S<sub>s</sub>, S_s, S₁, Ss"""
    if not m: return s
    s = s.replace('R&#772;', 'R̅').replace('R̄', 'R̅').replace('Ī', 'I̅') if 'R̅' in m or 'I̅' in m else s
    U = {v: k for k, v in ENT.items()}; tab = {}; keep = lambda k: re.escape(k)
    for k, v in sorted(m.items(), key=lambda x: -len(x[0])):
        b, n = split(k); B = '(?:' + re.escape(b).replace('̅', '[̅̄]') + ('|' + U[b] if b in U else '') + ')'
        forms = [B + r'<sub>\s*' + re.escape(n).replace(',', r',\s*') + r'\s*</sub>', B + '_' + re.escape(n) + rf'(?![{L}0-9])', B + r'_\{?\(?' + re.escape(n) + r'\)?\}'] if n else [B + rf'(?![{L}0-9_₀-₉\'’̅̄]|<sub>)']
        if n.isdigit(): forms += [B + n.translate(str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉')), B + n + rf'(?![{L}0-9])']
        elif n and "'" not in n: forms += [B + re.escape(n.replace(',', '')) + rf'(?![{L}0-9])']
        tab[k] = (forms, v)
    alln = [(re.compile(rf'(?<![A-Za-z\\&<])(?:{f})'), html_of(v), split(v), j) for k, (F, v) in tab.items() for j, f in enumerate(F)]
    out = []; i = 0
    while i < len(s):
        hit = None
        for r, h, (b, n), j in alln:
            t = r.match(s, i)
            if t: hit = (t, h, b, n, j); break
        if not hit:
            t = re.match(r'<[^>]*>|&\w+;', s[i:]); step = t.end() if t else 1; out.append(s[i:i+step]); i += step; continue
        t, h, b, n, j = hit
        if '<sub>' in t[0] or whole: r = h
        elif not n: r = b.replace('I̅', 'Ī')
        elif '_' in t[0]: r = f'{b}_{n}'
        elif re.search('[₀-₉]', t[0]) and n.isdigit(): r = b + n.translate(str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉'))
        else: r = b + (n if n else '')
        out.append(r); i = t.end()
    return ''.join(out)
WORDS = {'max', 'min', 'sin', 'cos', 'tan', 'sec', 'sinh', 'cosh', 'ln', 'log', 'if', 'or', 'and', 'kW', 'mm', 'hp', 'HP', 'FS', 'SG', 'VR', 'MA', 'KE', 'CR', 'MW', 'HHV', 'LHV', 'FP', 'EL', 'TPI', 'MEP', 'slip', 'COP', 'PPT', 'rpm', 'BM', 'BG', 'MG', 'Re', 'Pr', 'Gr', 'REF', 'SCHED', 'Rev', 'circle', 'rectangle', 'least', 'strength', 'plate', 'solid', 'single', 'double', 'triple', 'shaft', 'key', 'raise', 'lower', 'for', 'restrained', 'unbanked', 'laminar', 'mR', 'opp'}
def load_labels():
    D = {}
    for l in open(pathlib.Path(__file__).with_name('labels.txt'), encoding='utf8'):
        if l.startswith('#') or ' | ' not in l: continue
        ids, r = l.rstrip('\n').split(' | '); a, b = r.split(' >> ')
        for i in ids.split(): D.setdefault(i, {})[a] = b
    return D
LABELS = load_labels()
def label(s, fid):
    D = LABELS.get(fid) or LABELS.get(fid.split('--')[0])
    if not D: return s
    def one(t):
        flat = re.sub(r'<tspan baseline-shift="sub"[^>]*>(.*?)</tspan>', r'_\1', re.sub(r'<tspan data-v="[^"]*">([^<]*)</tspan>', r'\1', t[2])); flat = re.sub('<[^>]+>', '', flat).replace('\xa0', ' ')
        if 'data-chip-text' in t[1] or flat.strip() not in D: return t[0]
        return t[1] + re.sub(r'_(\w+)', r'<tspan baseline-shift="sub" font-size="70%">\1</tspan>', D[flat.strip()]) + '</text>'
    return re.sub(r'(<text[^>]*[^/]>)(.*?)</text>', one, s, flags=re.S)
def svg(s, fid): return label(_svg(s, fid), fid)
def _svg(s, fid):
    m = MAP.get(fid.split('--')[0])
    if not m: return s
    s = re.sub(r' data-v="[^"]*"', '', s); s = re.sub(r'<tspan>((?:[^<]|<(?!/tspan))*?)</tspan>', r'\1', s)
    SB = '<tspan baseline-shift="sub"[^>]*>'
    def text(t):
        inner = t[2]; chip = 'data-chip-text' in t[1] or 'JetBrains Mono' in t[1] and re.search(r'y="32"', t[1]); size = 0
        if chip and any('_' in v and v not in m and re.search(re.escape(split(v)[0]) + SB + re.escape(split(v)[1]) + '<', inner) for v in m.values()): return t[0]      # built from the renamed formula already
        op = (re.search(SB, inner) or ['<tspan baseline-shift="sub" font-size="70%">'])[0]; out = []; i = 0
        P = re.compile(rf'(I̅|Ī|R̅|R̄|[A-Za-zα-ωΑ-Ω]+)((?:{SB})([^<]*)</tspan>)?')
        while i < len(inner):
            if inner[i] == '<': j = inner.index('>', i) + 1; out.append(inner[i:j]); i = j; continue
            if inner[i] == '&': j = inner.find(';', i) + 1 or i + 1; out.append(inner[i:j]); i = j; continue
            q = P.match(inner, i)
            if not q: out.append(inner[i]); i += 1; continue
            run, sub, n = q[1].replace('Ī', 'I̅').replace('R̄', 'R̅'), q[2] or '', norm(q[3] or ''); pre = ''
            k = run + ('_' + n if n else '')
            if inner[q.end():q.end()+1] == "'" and k + "'" in m: b, z = split(m[k + "'"]); out.append(b + op + z + '</tspan>'); i = q.end() + 1; continue
            if k not in m and len(run) > 1 and run not in WORDS and (chip or n) and '̅' not in run:
                head, run = run[:-1], run[-1]
                pre = ''.join(_one(m.get(c), c) for c in head) if chip and head not in WORDS else head
                k = run + ('_' + n if n else '')
            if k in m and (chip or n or len(run) > 1 or not run.isascii() or inner.strip() == run or not re.search('[A-Za-z]{2}', re.sub('<[^>]+>', '', inner))):
                b, z = split(m[k]); out.append(pre + b.replace('I̅', 'Ī') + (op + z + '</tspan>' if z else ''))
            else: out.append(pre + q[1][-len(run):] + sub if pre else q[0])
            i = q.end()
        new = ''.join(out)
        if chip: wid[0] = sum(-1 if False else 0 for _ in ()) + (_w(new) - _w(inner))
        return t[1] + new + '</text>'
    wid = [0]
    s = re.sub(r'(<text[^>]*[^/]>)(.*?)</text>', text, s, flags=re.S)
    if abs(wid[0]) > .1:
        def rect(r): x, w = float(r[2]), float(r[4]); return f'{r[1]}{x - wid[0]/2:.1f}{r[3]}{w + wid[0]:.1f}{r[5]}'
        s = re.sub(r'(<rect data-chip="c" x=")([\d.]+)(" y="12" width=")([\d.]+)(")', rect, s, count=1)
    return re.sub(r'<title>(.*?)</title>', lambda t: '<title>' + re.sub('<[^>]+>', '', prose(t[1], m)) + '</title>', s, count=1, flags=re.S)
def _one(v, c):
    if not v: return c
    b, z = split(v); return b + (f'<tspan baseline-shift="sub" font-size="70%">{z}</tspan>' if z else '')
def _w(t): return sum(len(html.unescape(re.sub('<[^>]+>', '', a))) * 7.8 * f for a, f in [(re.sub(r'<tspan baseline-shift="sub".*?</tspan>', '', t), 1), (''.join(re.findall(r'<tspan baseline-shift="sub"[^>]*>(.*?)</tspan>', t)), .7)])
SKIP = {'id', 'subject', 'topics', 'category', 'measure', 'file', 'sub', 'top', 'type', 'key', 'svg', 'prevId'}
is_tex = lambda s: bool(re.search(r'\\[A-Za-z]{2,}|[_^]\{|\^', s))
LOG = []
def value(s, m, raw=False, field='', fid='', head=False):
    if raw or field in ('latex', 'answer', 'distractors'): return latex(s, m)
    if is_tex(s) and '<' not in s: return latex(s, m)
    if head: return prose(s.replace('’', "'"), m, True)
    r = prose(s, m, field == 'fallbackHtml' and ('<sub>' in s or '&' in s))
    if r != s and field not in ('legend0',): LOG.append((fid, field, s, r))
    return r
IDS = set(json.load(open(ROOT / 'scripts/diagram-studio/formulas.json', encoding='utf8')))
STR = re.compile(r'String\.raw`([^`]*)`|"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'')
def source(path):
    """JS / JSON text: finds the block of each formula and rewrites its strings"""
    s = open(path, encoding='utf8', newline='').read(); out = []; i = 0; cur = None; field = ''
    for t in STR.finditer(s):
        gap = s[i:t.start()]
        f = re.findall(r'(?:^|[{,\s])([A-Za-z]\w*)\s*:\s*[\[{(]*\s*$', gap)
        if f: field = f[-1]
        if cur and MAP.get(cur): gap = re.sub(r"([{,]\s*)([A-Za-z]\w*)(:\s*)$", lambda k: k[1] + (MAP[cur].get(k[2], k[2]) if re.match(r"'c\d'", t[0]) else k[2]).replace(',', '_') + k[3], gap)
        out.append(gap); i = t.end(); raw = t[1] is not None
        v = t[1] if raw else json.loads('"' + t[2] + '"', strict=False) if t[2] is not None else t[3].replace("\\'", "'").replace('\\\\', '\\')
        key = bool(re.match(r'\s*:', s[t.end():t.end()+4])) and not raw
        if v in IDS and (key or field == 'id'): cur = v; field = ''; out.append(t[0]); continue
        if key: field = v; out.append(t[0]); continue
        m = MAP.get(cur, {}) if cur else {}
        if field in SKIP or not (m or '\\epsilon' in v): out.append(t[0]); continue
        n = value(v, m, raw, field, cur, field in ('legend', '') and gap.rstrip().endswith('['))
        if n == v: out.append(t[0])
        elif raw: out.append(f'String.raw`{n}`')
        elif t[2] is not None: out.append(json.dumps(n, ensure_ascii=False))
        else: out.append("'" + n.replace('\\', '\\\\').replace("'", "\\'") + "'")
    out.append(s[i:]); r = ''.join(out)
    if r != s: open(path, 'w', encoding='utf8', newline='').write(r)
    return r != s
def example(d, m, fid):
    """one entry of details-*.js. The inner names (x, e, f) stay: nobody sees them."""
    P = lambda s: value(s, m, False, 'example', fid); H = lambda s: prose(s, m, True)
    for g in d.get('g', []): g[0] = H(g[0]); g[4] = P(g[4])
    for c in d.get('c', []):
        for k in ('n', 't', 'p'):
            if k in c: c[k] = latex(c[k], m)
        if 'h' in c: c['h'] = H(c['h'])
        if 'd' in c: c['d'] = P(c['d'])
    if 'h' in d: d['h'] = [P(d['h'][0]), [latex(x, m) for x in d['h'][1]], P(d['h'][2])]
    if 'k' in d: d['k'] = [H(d['k'][0]), [[H(a), b] for a, b in d['k'][1]]]
    if 'q' in d: d['q'] = [[H(a), latex(b, m)] for a, b in d['q']]
    for k in ('d', 'w'):
        if isinstance(d.get(k), str): d[k] = P(d[k])
    return d
def details(path):
    ch = 0; L = open(path, encoding='utf8', newline='').read().split('\n')
    for j, l in enumerate(L):
        t = re.match(r'"([\w-]+)":(\{.*\})(,?)$', l)
        if not t or not (MAP.get(t[1]) or 'epsilon' in l): continue
        n = json.dumps(example(json.loads(t[2]), MAP.get(t[1], {}), t[1]), ensure_ascii=False, separators=(',', ':')).replace('\x01', '\\u0001').replace('\x02', '\\u0002')
        n = f'"{t[1]}":{n}{t[3]}'
        if n != l: L[j] = n; ch += 1
    open(path, 'w', encoding='utf8', newline='').write('\n'.join(L)); return ch
def drills(path):
    L = open(path, encoding='utf8', newline='').read().split('\n')
    for j, l in enumerate(L):
        t = re.match(r'([a-z0-9-]+) \| (.*)$', l)
        if t and 'md-' + t[1] in IDS: L[j] = t[1] + ' | ' + ' | '.join(latex(x, MAP.get('md-' + t[1], {})) for x in t[2].split(' | '))
    open(path, 'w', encoding='utf8', newline='').write('\n'.join(L))
if __name__ == '__main__':
    os.chdir(ROOT); J = 'js/subjects/'; AP = pathlib.Path('scripts/symbols/applied.json')
    DONE = json.load(open(AP, encoding='utf8')) if AP.exists() else {}
    for i in list(MAP):
        MAP[i] = {} if DONE.get(i) == MAP[i] else MAP[i] if i not in DONE else sys.exit(f'{i} was already renamed with another rule: {DONE[i]}')
    for p in sorted(glob.glob(J + '*.js')):
        if 'details-' in p: print(p, details(p), 'examples')
        elif source(p): print(p)
    for p in ('js/formulas/mesl-drills-calc.js', 'js/formulas/symbol-notes.js', 'js/formulas/drill.js', 'scripts/diagram-studio/formulas.json'): source(p) and print(p)
    drills('js/formulas/md-drills.js')
    p = 'scripts/details/data/formulas.json'; D = json.load(open(p, encoding='utf8'))
    for f in D:
        m = MAP.get(f['id'], {}); f['latex'] = latex(f['latex'], m); f['legend'] = [[prose(a[0].replace('’', "'"), m, True)] + [value(x, m) for x in a[1:]] for a in f['legend']]
        for k in ('trap', 'intu'):
            if f.get(k): f[k] = value(f[k], m)
    json.dump(D, open(p, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    n = 0
    for f in glob.glob('diagrams/formulas/*/*/*.svg'):
        fid = os.path.basename(f)[:-4]
        if MAP.get(fid.split('--')[0]) or fid.split('--')[0] in LABELS or fid in LABELS:
            s = open(f, encoding='utf8', newline='').read(); r = svg(s, fid)
            if r != s: open(f, 'w', encoding='utf8', newline='').write(r); n += 1
    print(n, 'drawings'); json.dump(DONE | {i: m for i, m in MAP.items() if m}, open(AP, 'w', encoding='utf8'), ensure_ascii=False, indent=0); json.dump(LOG, open('/tmp/prose.json', 'w'), ensure_ascii=False)
