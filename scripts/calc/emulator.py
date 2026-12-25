"""A small model of the Canon F-789SGA, following the key sequences in Canon's "Calculation Examples" booklet.
It presses the keys of every technique so that the screens shown in the app can be checked."""
import math, cmath, re, itertools
NUM = re.compile(r'^\d*\.?\d+$')
MENU = {'COMP': {'1': 'prod', '2': 'sum', '6': 'mod', '7': 'lcm', '8': 'gcd'}}

def det(m):
    if len(m) == 1: return m[0][0]
    return sum((-1) ** j * m[0][j] * det([r[:j] + r[j + 1:] for r in m[1:]]) for j in range(len(m)))
class Mat:
    def __init__(s, r): s.r = [[float(x) for x in q] for q in r]
    def z(s, o, f): return Mat([[f(a, b) for a, b in zip(p, q)] for p, q in zip(s.r, o.r)])
    def __add__(s, o): return s.z(o, lambda a, b: a + b)
    def __sub__(s, o): return s.z(o, lambda a, b: a - b)
    def __mul__(s, o): return Mat([[x * o for x in q] for q in s.r]) if not isinstance(o, Mat) else Mat([[sum(a * b for a, b in zip(p, c)) for c in zip(*o.r)] for p in s.r])
    __rmul__ = lambda s, o: s * o
    T = lambda s: Mat(list(zip(*s.r)))
    def adj(s):
        n = len(s.r); return Mat([[(-1) ** (i + j) * det([[s.r[a][b] for b in range(n) if b != i] for a in range(n) if a != j]) for j in range(n)] for i in range(n)])
    def inv(s): return s.adj() * (1 / det(s.r))
    def flat(s): return [x for q in s.r for x in q]
class Vec:
    def __init__(s, v): s.v = [float(x) for x in v]
    def __add__(s, o): return Vec([a + b for a, b in zip(s.v, o.v)])
    def __sub__(s, o): return Vec([a - b for a, b in zip(s.v, o.v)])
    def __mul__(s, o):
        if isinstance(o, Vec):
            a, b = (x.v + [0] * (3 - len(x.v)) for x in (s, o)); return Vec([a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]])
        return Vec([x * o for x in s.v])
    __rmul__ = lambda s, o: s * o
    def __truediv__(s, o): return Vec([x / o for x in s.v])
    def __matmul__(s, o): return sum(a * b for a, b in zip(s.v, o.v))
    def flat(s): return s.v

def fit(kind, X, Y):
    f, g = {'2': (lambda x: x, lambda y: y), '5': (lambda x: x, math.log), '6': (lambda x: x, math.log), '7': (math.log, math.log)}[kind]
    x = [f(a) for a in X]; y = [g(b) for b in Y]; n = len(x); mx = sum(x) / n; my = sum(y) / n
    B = sum((a - mx) * (b - my) for a, b in zip(x, y)) / sum((a - mx) ** 2 for a in x); A = my - B * mx
    if kind == '2': return A, B, (lambda q: A + B * q), (lambda q: (q - A) / B)
    if kind == '7': return math.exp(A), B, (lambda q: math.exp(A) * q ** B), (lambda q: (q / math.exp(A)) ** (1 / B))
    A2 = math.exp(A); B2 = math.exp(B) if kind == '6' else B
    return A2, B2, (lambda q: math.exp(A + B * q)), (lambda q: (math.log(q) - A) / B)

class Calc:
    def __init__(s): s.mode = 'COMP'; s.rad = False; s.ans = 0; s.vars = dict.fromkeys('ABCDEFMXY', 0); s.mats = {}; s.vecs = {}; s.reset(); s.out = None; s.src = None
    def reset(s): s.e = []; s.tpl = []; s.eq = None
    def trig(s, f, inv=False):
        k = 1 if s.rad else math.pi / 180
        return (lambda x: f(x) / k) if inv else (lambda x: f(x * k))
    def env(s):
        k = 1 if s.rad else math.pi / 180
        def integ(f, a, b):
            n = 4000; h = (b - a) / n; eps = 1e-13
            g = lambda x: f(x if a < x < b else (a + eps * (b - a) if x <= a else b - eps * (b - a)))
            return h / 3 * sum((1 if i in (0, n) else 4 if i % 2 else 2) * g(a + i * h) for i in range(n + 1))
        d = dict(sqrt=lambda x: cmath.sqrt(x) if isinstance(x, complex) else math.sqrt(x), nroot=lambda n, x: x ** (1 / n), logb=lambda b, x: math.log(x) / math.log(b), log=math.log10, ln=math.log,
                 sin=s.trig(math.sin), cos=s.trig(math.cos), tan=s.trig(math.tan), asin=s.trig(math.asin, 1), acos=s.trig(math.acos, 1), atan=s.trig(math.atan, 1), sinh=math.sinh, cosh=math.cosh, tanh=math.tanh,
                 sum=lambda f, a, b: math.fsum(f(x) for x in range(int(a), int(b) + 1)), prod=lambda f, a, b: math.prod(f(x) for x in range(int(a), int(b) + 1)), integ=integ, diff=lambda f, a: (f(a + 1e-5) - f(a - 1e-5)) / 2e-5,
                 mod=lambda a, b: a % b, lcm=lambda *a: math.lcm(*map(int, a)), gcd=lambda *a: math.gcd(*map(int, a)), COMB=lambda n, r: math.comb(int(n), int(r)), PERM=math.perm, fact=lambda n: math.factorial(int(n)), e=math.e, pi=math.pi, Ans=s.ans,
                 Abs=lambda x: math.sqrt(sum(q * q for q in x.v)) if isinstance(x, Vec) else abs(x), polar=lambda r, t: cmath.rect(r, t * k), arg=lambda z: cmath.phase(z) / k, conj=lambda z: complex(z).conjugate(), real=lambda z: complex(z).real, imag=lambda z: complex(z).imag,
                 Det=lambda m: det(m.r), Trn=lambda m: m.T(), Adj=lambda m: m.adj(), Inv=lambda m: m.inv(), PN=lambda z: .5 * (1 + math.erf(z / math.sqrt(2))), **s.vars)
        d.update({'Mat' + a: m for a, m in s.mats.items()}); d.update({'Vct' + a: m for a, m in s.vecs.items()}); return d
    def put(s, t, start=True, end=True):
        if start and s.e and s.e[-1][1]: s.e.append(('*', False))
        s.e.append((t, end))
    def text(s, e=None):
        x = ''.join(t for t, _ in (s.e if e is None else e))
        for c in reversed(s.tpl): x += c[-1]
        x += ')' * (x.count('(') - x.count(')'))
        x = re.sub(r'([\d.]+)nCr([\d.]+|X)', r'COMB(\1,\2)', x); x = re.sub(r'([\d.]+)nPr([\d.]+)', r'PERM(\1,\2)', x); x = re.sub(r'([\d.]+)!', r'fact(\1)', x); x = re.sub(r'([\d.]+)∠([\d.]+)', r'polar(\1,\2)', x)
        return x
    def ev(s, x): return eval(x, dict(s.env(), __builtins__={}))
    def finish(s, v):
        s.out = v
        if isinstance(v, Mat): s.mats['Ans'] = v
        elif isinstance(v, Vec): s.vecs['Ans'] = v
        else: s.ans = v
        s.reset(); s.done = True
    def press(s, keys):
        K = keys.split(); i = 0; s.done = getattr(s, 'done', False)
        def nxt():
            nonlocal i; i += 1; return K[i - 1]
        while i < len(K):
            k = nxt()
            if k == 'MODE':
                m = nxt(); s.mode = {'1': 'COMP', '2': 'CPLX', '3': 'STAT', '5': 'EQN', '7': 'MATX', '8': 'VCTR'}[m]; s.reset(); s.src = None; s.done = False
                if m == '3': s.kind = nxt(); s.D = [[], []]; s.col = 0; s.entry = 'data'
                if m == '5':
                    pg = 0
                    while K[i] == '▼': i += 1; pg = 1
                    n = nxt(); s.kind = ('L' if not pg else 'P') + n; s.co = []; s.entry = 'eqn'; s.need = {'L1': 6, 'L2': 12, 'L3': 20, 'P1': 3, 'P2': 4, 'P3': 5}[s.kind]; s.roots = None
                if m in '78': s.dim(nxt, lambda: K[i])
                continue
            if k == 'S:SET-UP' and K[i] == '▼': i += 1; assert nxt() == '4'; s.freq = nxt() == '1'; continue      # second page, 4: STAT, 1: ON
            if k == 'S:SET-UP': n = nxt(); s.rad = {'3': False, '4': True}.get(n, s.rad); continue
            ent = getattr(s, 'entry', None) if s.mode != 'COMP' and s.mode != 'CPLX' else None
            if ent:
                if k == 'CA': s.entry = None; s.reset(); continue
                if k == '=':
                    if ent == 'eqn' and len(s.co) == s.need:
                        if s.roots is None: s.roots = s.solve_eqn(); s.ri = 0
                        s.out = s.roots[s.ri]; s.ri += 1; continue
                    v = s.ev(s.text()); s.reset()
                    if ent == 'data': s.D[s.col].append(v)
                    elif ent == 'eqn': s.co.append(v)
                    else: s.cells.append(v); s.store()
                    continue
                if k == '▼' and ent == 'data': assert nxt() == '▶'; s.col = 1; continue
            elif k == 'CA': s.reset(); s.done = False; continue
            if k == 'Apps': s.apps(nxt, lambda: K[i]); continue
            if s.done:  # a new entry after a result
                if k in ('×', '÷', '+', '−', 'x²', 'x³', 'x⁻¹', '^') : s.put('Ans')
                s.done = False
            if NUM.match(k):
                if s.e and NUM.match(s.e[-1][0]): s.e[-1] = (s.e[-1][0] + k, True)
                else: s.put(k)
            elif k in '+−×÷' : s.put({'+': '+', '−': '-', '×': '*', '÷': '/'}[k], False, False)
            elif k == '(−)': s.put('-', False, False)
            elif k == '(': s.put('(', True, False)
            elif k == ')': s.put(')', False)
            elif k == 'S:,': s.put(',', False, False)
            elif k in ('x²', 'S:x³', 'x⁻¹'): s.put({'x²': '**2', 'S:x³': '**3', 'x⁻¹': '**(-1)'}[k], False)
            elif k == 'S:x!': s.put('!', False)
            elif k in ('S:nCr', 'S:nPr'): s.put(k[2:], False, False)
            elif k in ('sin', 'cos', 'tan', 'log', 'ln'): s.put(k + '(', True, False)
            elif k in ('S:sin⁻¹', 'S:cos⁻¹', 'S:tan⁻¹'): s.put('a' + k[2:5] + '(', True, False)
            elif k == 'hyp': s.put({'1': 'sinh(', '2': 'cosh(', '3': 'tanh('}[nxt()], True, False)
            elif k == 'S:π': s.put('pi')
            elif k == 'Ans': s.put('Ans')
            elif k.startswith('A:') and k[2:] in s.vars: s.put(k[2:])
            elif k == 'RCL': s.put(nxt())
            elif k == 'S:STO': s.vars[nxt()] = s.ans; s.done = True
            elif k == 'i' and s.mode == 'CPLX': s.put('1j')
            elif k == '∠' and s.mode == 'CPLX': s.put('∠', False, False)
            elif k in ('√', '^', 'S:e^', 'S:10^', 'S:ⁿ√', 'A:log▯', '∫', 'S:d/dx') or k == 'Abs' and s.mode in ('COMP', 'CPLX'):
                op, cl = {'√': ('sqrt(', [')']), '^': ('**(', [')']), 'S:e^': ('e**(', [')']), 'S:10^': ('10**(', [')']), 'S:ⁿ√': ('nroot(', [',', ')']), 'A:log▯': ('logb(', [',', ')']), '∫': ('integ(lambda X:(', ['),', ',', ')']), 'S:d/dx': ('diff(lambda X:(', ['),', ')']), 'Abs': ('Abs(', [')'])}[k]
                s.put(op, k != '^', False); s.tpl.append(list(cl))
            elif k == 'F':  # fraction: a value just typed becomes the top, otherwise top then bottom
                if s.e and s.e[-1][1]:
                    a = s.e.pop()[0]; assert re.match(r'^([\d.]+|[A-Z]|Ans|pi)$', a) and not (s.e and s.e[-1][0] == '*'), 'top of fraction'; s.put(f'(({a})/(', True, False); s.tpl.append(['))'])
                else: s.put('((', True, False); s.tpl.append([')/(', '))'])
            elif k == 'Abs': s.put('Abs(', True, False)
            elif k == '▶':
                assert s.tpl, 'arrow with no template'
                c = s.tpl[-1].pop(0); s.put(c, False, not s.tpl[-1])
                if not s.tpl[-1]: s.tpl.pop()
            elif k == 'S:Pol(': s.put('POL(', True, False)
            elif k == 'S:Rec(': s.put('REC(', True, False)
            elif k == 'A:=': s.put('==', False, False)
            elif k == 'S:Solve':
                q, _, v = s.text().partition(','); v = v or 'X'
                s.src = ('solve', q, v, [c for c in 'ABCDEFMXY' if c != v and c in q]); s.reset()
            elif k == 'CALC':
                if s.e: s.src = ('calc', s.text())
                s.reset()
            elif k == '=':
                x = s.text()
                if s.src and s.src[0] == 'solve':
                    if s.src[3]: s.vars[s.src[3].pop(0)] = s.ev(x); s.reset(); continue  # it asks for the other letters first
                    l, r = s.src[1].split('=='); u = s.src[2]; f = lambda q: (s.vars.__setitem__(u, q), s.ev(l) - s.ev(r))[1]; q = float(s.ev(x))
                    for _ in range(200):
                        d = (f(q + 1e-6) - f(q - 1e-6)) / 2e-6; q -= f(q) / d
                    assert abs(f(q)) < 1e-6; s.src = None; s.finish(q)
                elif s.src: src = s.src; s.vars['X'] = s.ev(x); v = s.ev(src[1]); s.finish(v); s.src = src
                elif x.startswith(('POL(', 'REC(')):
                    a, b = s.ev(x[3:]); z = complex(a, b) if x[0] == 'P' else s.env()['polar'](a, b); s.finish(z.real)
                    s.out = (abs(z), s.env()['arg'](z)) if x[0] == 'P' else (z.real, z.imag); s.vars['X'], s.vars['Y'] = s.out
                else:
                    pol = x.endswith('▸P') or '▸P' in x; x = x.replace('▸P', '').replace('▸R', ''); v = s.ev(x); s.finish(v); s.polar = pol
                    if pol: s.out = (abs(v), s.env()['arg'](v))
            else: raise ValueError('key ' + k)
        return s.out
    def dim(s, nxt, peek):
        a = 'ABCD'[int(nxt()) - 1]; s.name = a; s.cells = []; s.entry = 'cells'
        if s.mode == 'VCTR': s.size = (1, {'1': 3, '2': 2}[nxt()]); return
        pg = 0
        while peek() == '▼': nxt(); pg += 1
        s.size = (4 - pg, 5 - int(nxt()))
    def store(s):
        r, c = s.size
        if len(s.cells) == r * c:
            if s.mode == 'VCTR': s.vecs[s.name] = Vec(s.cells)
            else: s.mats[s.name] = Mat([s.cells[q * c:q * c + c] for q in range(r)])
    def apps(s, nxt, peek):
        n = nxt(); f = lambda t: s.put(t, True, False)
        if s.done: s.done = False
        if s.mode == 'COMP':
            if n in '12': f({'1': 'prod', '2': 'sum'}[n] + '(lambda X:('); s.tpl.append(['),', ',', ')'])
            else: f(MENU['COMP'][n] + '(')
        elif s.mode == 'CPLX':
            if n in '12': 
                if not s.e: s.put('Ans')
                s.put({'1': '▸P', '2': '▸R'}[n], False)
            else: f({'3': 'arg(', '4': 'conj(', '5': 'real(', '6': 'imag('}[n])
        elif s.mode == 'MATX':
            if n == '1': s.dim(nxt, peek); s.reset()
            elif n == '▼': f({'1': 'Det(', '2': 'Trn(', '4': 'Adj(', '5': 'Inv('}[nxt()])
            else: s.put({'3': 'MatA', '4': 'MatB', '5': 'MatC', '6': 'MatD', '7': 'MatAns'}[n])
        elif s.mode == 'VCTR':
            if n == '1': s.dim(nxt, peek); s.reset()
            elif n == '8': s.put('@', False, False)
            else: s.put({'3': 'VctA', '4': 'VctB', '5': 'VctC', '6': 'VctD', '7': 'VctAns'}[n])
        elif s.mode == 'STAT':
            X, Y = s.D; q = nxt()
            if s.kind == '1' and getattr(s, 'freq', False): X = [x for x, f in zip(X, Y) for _ in range(int(f))]
            N = len(X)
            if n == '4': s.put(repr(sum(x * x for x in X) if q == '1' else sum(X)))
            elif n == '5':
                m = sum(X) / N; v = sum((x - m) ** 2 for x in X); s.put(repr({'1': N, '2': m, '3': math.sqrt(v / N), '4': math.sqrt(v / (N - 1)) if N > 1 else 0}[q]))
            elif n == '6': s.put(repr({'1': min(X), '2': max(X)}[q]))
            elif n == '7':
                m = sum(X) / N if N else 0
                if q == '4': z = (s.ev(s.text()) - m) / math.sqrt(sum((x - m) ** 2 for x in X) / N); s.reset(); s.put(repr(z))
                else: assert q == '1'; f('PN(')
            elif n == '8':
                if s.kind == '3':
                    A = Mat([[1, x, x * x] for x in X]); c = (A.inv() * Mat([[y] for y in Y])).flat(); v = {'1': lambda _: c[0], '2': lambda _: c[1], '3': lambda _: c[2], '6': lambda t: c[0] + c[1] * t + c[2] * t * t}[q]; one = q in '123'
                else: r = fit(s.kind, X, Y); v = {'1': lambda _: r[0], '2': lambda _: r[1], '4': r[3], '5': r[2]}[q]; one = q in '12'
                if one: s.put(repr(v(0)))
                else: z = v(s.ev(s.text())); s.reset(); s.put(repr(z))
    def solve_eqn(s):
        c = s.co
        if s.kind[0] == 'L':
            n = int(s.kind[1]) + 1; R = [c[k * (n + 1):(k + 1) * (n + 1)] for k in range(n)]; return (Mat([r[:n] for r in R]).inv() * Mat([[r[n]] for r in R])).flat()
        z = [complex(.4, .9) ** k for k in range(len(c) - 1)]; p = lambda x: sum(a * x ** (len(c) - 1 - k) for k, a in enumerate(c)) / c[0]
        for _ in range(3000):
            for a in range(len(z)): 
                q = p(z[a]); 
                for b in range(len(z)):
                    if b != a: q /= (z[a] - z[b]) or 1e-9
                z[a] -= q
        z = [round(w.real, 5) + 1j * round(w.imag, 5) for w in z]; return sorted(z, key=lambda w: (abs(w.imag) > 1e-6, -w.real, -w.imag))
