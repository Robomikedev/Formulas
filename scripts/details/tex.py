"""LaTeX -> expression tree for the formulas of the app. Tree nodes: ('n',float) ('v',sym) ('+',a,b) ('-',a,b) ('*',a,b)
('/',a,b) ('^',a,b) ('neg',a) ('f',name,arg). Raises Bad for anything it does not fully understand."""
import re, math
class Bad(Exception): pass
GREEK = dict(alpha='α', beta='β', gamma='γ', delta='δ', epsilon='ε', varepsilon='ε', zeta='ζ', eta='η', theta='θ', lambda_='λ', mu='μ', nu='ν', xi='ξ', rho='ρ', sigma='σ', tau='τ', phi='φ', varphi='φ', chi='χ', psi='ψ', omega='ω', Gamma='Γ', Delta='Δ', Theta='Θ', Lambda='Λ', Sigma='Σ', Phi='Φ', Psi='Ψ', Omega='Ω', ell='ℓ', kappa='κ')
GREEK['lambda'] = 'λ'
FN = {'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'ln', 'log', 'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh', 'exp'}
SKIP = {'left', 'right', 'big', 'Big', 'bigg', 'Bigg', 'bigl', 'bigr', 'Bigl', 'Bigr', 'displaystyle', 'limits', ',', ';', '!', ' ', ':', 'quad', 'qquad', 'tfrac_'}
TOK = re.compile(r'\\(?:[A-Za-z]+|.)|\d+(?:\{,\}\d+|,\d{3})*(?:\.\d+)?|\.\d+|\s+|.')

NAMES = []      # multi-letter symbols of the formula being read (from its legend), longest first
def toks(s):
    """[(text, start, end)]"""
    out = []
    s = s.replace('\\pm', '+').replace('\\mp', '-') if False else s
    for m in TOK.finditer(s):
        t = m[0]
        if t.isspace() or (out and m.start() < out[-1][2]): continue
        if t.isalpha():
            for n in NAMES:
                if s.startswith(n, m.start()) and not s[m.start()+len(n):m.start()+len(n)+1].isalpha(): t = '@'+n; break
        if t[0] == '@': out.append((t, m.start(), m.start()+len(t)-1)); continue
        out.append((t, m.start(), m.end()))
    return out

def brace(T, i):
    if i >= len(T): raise Bad('arg')
    if T[i][0] != '{': return T[i:i+1], i+1
    d = 0
    for j in range(i, len(T)):
        d += (T[j][0] == '{')-(T[j][0] == '}')
        if d == 0: return T[i+1:j], j+1
    raise Bad('brace')

def plain(T):
    """subscript / text content as plain string"""
    s = ''; i = 0
    while i < len(T):
        t = T[i][0]
        if t in ('\\text', '\\mathrm', '\\textrm', '\\mathit', '\\operatorname', '\\mathbf', '\\mathcal', '\\bar', '\\overline'): i += 1; continue
        if t[0] == '\\':
            n = t[1:]
            if n in GREEK: s += GREEK[n]
            elif n in SKIP: pass
            elif n in FN or n in ('max', 'min'): s += n
            elif n == 'infty': s += '∞'
            else: raise Bad('sub '+t)
        elif t in '{}': pass
        elif t in '_^': pass
        else: s += t
        i += 1
    return s

class P:
    def __init__(s, T): s.T = [t for t in T if not (t[0][0] == '\\' and t[0][1:] in SKIP)]; s.i = 0; s.spans = []
    def pk(s, k=0): return s.T[s.i+k][0] if s.i+k < len(s.T) else None
    def nx(s): s.i += 1; return s.T[s.i-1]
    def run(s):
        e = s.sum()
        if s.i < len(s.T): raise Bad('left '+s.pk())
        return e
    def sum(s):
        neg = False
        if s.pk() in ('-', '−', '\\mp'): s.nx(); neg = True
        elif s.pk() in ('+', '\\pm'): s.nx()
        a = s.term(); a = ('neg', a) if neg else a
        while s.pk() in ('+', '-', '−', '\\pm', '\\mp'):
            o = s.nx()[0]; b = s.term(); a = ('+' if o in ('+', '\\pm') else '-', a, b)
        return a
    def term(s):
        a = s.power()
        while True:
            t = s.pk()
            if t is None or t in ('+', '-', '−', ')', ']', '}', '|', ',', '\\pm', '\\mp'): return a
            if t in ('\\cdot', '\\times', '·', '×', '*'): s.nx(); a = ('*', a, s.unary())
            elif t in ('/', '\\div'):
                s.nx(); b = s.unary()
                while t == '/' and b[0] == 'v' and s.pk() and (re.fullmatch(r'[A-Za-z]|@.+', s.pk()) or s.pk()[1:] in GREEK): b = ('*', b, s.power())
                a = ('/', a, b)
            else: a = ('*', a, s.power())
    def unary(s):
        if s.pk() in ('-', '−'): s.nx(); return ('neg', s.power())
        return s.power()
    def power(s):
        a = s.atom()
        while s.pk() == '^':
            j = s.i; s.nx(); A, k = brace(s.T, s.i)
            if [x[0] for x in A] == ['\\circ']: s.i = k; a = ('*', a, ('n', math.pi/180)); continue
            if all(x[0] in ("'", '*', '\\prime') for x in A): raise Bad('prime')
            s.i = k; a = ('^', a, P(A).run())
        return a
    def group(s, c):
        d = 0; o = s.pk(); j = s.i
        while j < len(s.T):
            t = s.T[j][0]; d += (t == o)-(t == c)
            if d == 0: break
            j += 1
        else: raise Bad('paren')
        e = P(s.T[s.i+1:j]).run(); s.i = j+1; return e
    def atom(s):
        t, a0, a1 = s.nx() if s.pk() else (_ for _ in ()).throw(Bad('end'))
        if re.fullmatch(r'\d.*|\.\d+', t): return ('n', float(t.replace('{,}', '').replace(',', '')))
        if t == '{': s.i -= 1; A, k = brace(s.T, s.i); s.i = k; return P(A).run()
        if t in ('(', '['): s.i -= 1; return s.group({'(': ')', '[': ']'}[t])
        if t == '|':
            j = s.i
            while j < len(s.T) and s.T[j][0] != '|': j += 1
            if j == len(s.T): raise Bad('abs')
            e = P(s.T[s.i:j]).run(); s.i = j+1; return ('f', 'abs', e)
        if t in ('\\frac', '\\dfrac', '\\tfrac'):
            A, k = brace(s.T, s.i); s.i = k; B, k = brace(s.T, s.i); s.i = k; return ('/', P(A).run(), P(B).run())
        if t == '\\sqrt':
            n = None
            if s.pk() == '[':
                j = s.i
                while s.T[j][0] != ']': j += 1
                n = P(s.T[s.i+1:j]).run(); s.i = j+1
            A, k = brace(s.T, s.i); s.i = k; e = P(A).run(); return ('f', 'sqrt', e) if n is None else ('^', e, ('/', ('n', 1.0), n))
        if t == '\\pi': return ('n', math.pi)
        if t[0] == '\\' and t[1:] in FN:
            f = t[1:]; pw = None
            if s.pk() == '^':
                s.nx(); A, k = brace(s.T, s.i); s.i = k; pw = P(A).run()
            if s.pk() == '_': 
                s.nx(); A, k = brace(s.T, s.i); s.i = k; b = P(A).run()
                if pw: raise Bad('logpow')
                x = s.fnarg(); return ('/', ('f', 'ln', x), ('f', 'ln', b))
            if pw == ('neg', ('n', 1.0)): f = 'arc'+f; pw = None
            e = ('f', f, s.fnarg()); return ('^', e, pw) if pw else e
        # symbols
        nm = None; st = a0
        if t[0] == '\\' and t[1:] in GREEK:
            nm = GREEK[t[1:]]
            if nm == 'Δ' and s.pk() and re.fullmatch(r'[A-Za-z]|@.+', s.pk()): nm += s.nx()[0].lstrip('@')
            elif nm == 'Δ' and s.pk() and s.pk()[0] == '\\' and s.pk()[1:] in GREEK: nm += GREEK[s.nx()[0][1:]]
            elif nm in ('Σ',): raise Bad('sum')
        elif t in ('\\bar', '\\overline', '\\dot', '\\ddot', '\\hat', '\\tilde', '\\vec'):
            A, k = brace(s.T, s.i); s.i = k; nm = plain(A)+{'\\bar': '̄', '\\overline': '̄', '\\dot': '̇', '\\ddot': '̈'}.get(t, '')
        elif t in ('\\text', '\\mathrm', '\\textrm', '\\operatorname', '\\mathbf', '\\mathit'):
            A, k = brace(s.T, s.i); s.i = k; nm = plain(A).strip()
            if not nm: raise Bad('text')
        elif re.fullmatch(r'[A-Za-z]', t): nm = t
        elif t[0] == '@': nm = t[1:]
        elif t == '\\%': raise Bad('%')
        if nm is None: raise Bad('tok '+t)
        while s.pk() in ('_', "'"):
            if s.pk() == "'": s.nx(); nm += "'"; continue
            s.nx(); A, k = brace(s.T, s.i); s.i = k; nm += '_'+plain(A)
        if s.pk() == '^' and s.pk(1) in ('\\prime', '*'): s.nx(); s.nx(); nm += "'"
        return ('n', math.e) if nm == 'e' and s.pk() == '^' else ('v', nm)
    def fnarg(s):
        if s.pk() in ('(', '['): 
            e = s.group({'(': ')', '[': ']'}[s.pk()]); return e
        a = s.power()
        while s.pk() and s.pk() not in ('+', '-', '−', '\\pm', '\\mp', ')', ']', '}', '|', ',', '/', '\\cdot', '\\times', '·', '(') and not (s.pk()[0] == '\\' and s.pk()[1:] in FN): a = ('*', a, s.power())
        return a

def normtex(s):
    """\\frac12 -> \\frac{1}{2}, \\sqrt3 -> \\sqrt{3}: one shape for every argument"""
    def arg(i):
        while i < len(s) and s[i] == ' ': i += 1
        if i >= len(s): return '', i
        if s[i] == '{':
            d = 0
            for j in range(i, len(s)):
                d += (s[j] == '{')-(s[j] == '}')
                if d == 0: return normtex(s[i+1:j]), j+1
        if s[i] == '\\':
            m = re.match(r'\\[A-Za-z]+|\\.', s[i:]); return m[0], i+len(m[0])
        return s[i], i+1
    out = ''; i = 0
    while i < len(s):
        m = re.match(r'\\([dt]?frac|sqrt)(?![A-Za-z])', s[i:])
        if m:
            i += len(m[0]); opt = ''
            if m[1] == 'sqrt':
                if i < len(s) and s[i] == '[': k = s.index(']', i); opt = s[i:k+1]; i = k+1
                a, i = arg(i); out += '\\sqrt'+opt+'{'+a+'}'
            else:
                a, i = arg(i); b, i = arg(i); out += '\\'+m[1]+'{'+a+'}{'+b+'}'
            continue
        if s[i] in '^_':
            c = s[i]; a, i = arg(i+1); out += c+('{'+a+'}' if len(a) != 1 or a.isdigit() else a); continue
        m = re.match(r'\\[A-Za-z]+|\\.', s[i:])
        t = m[0] if m else s[i]; out += t; i += len(t)
    return out
SEP = re.compile(r'\\qquad|\\quad|\\Rightarrow|\\implies|\\\\|\\;\\;|,\\;|,(?=\s*\\?[A-Za-z])')
def split_top(s, rx):
    """split outside braces/brackets"""
    out = []; d = 0; last = 0; i = 0
    while i < len(s):
        m = rx.match(s, i)
        if d == 0 and m: out.append(s[last:i]); i = last = m.end(); continue
        c = s[i]
        if c == '\\' and i+1 < len(s): 
            m2 = re.match(r'\\([A-Za-z]+|.)', s[i:]); i += len(m2[0]); continue
        d += (c in '{([')-(c in '})]'); i += 1
    out.append(s[last:]); return [x.strip(' ,;') for x in out if x.strip(' ,;')]
def equations(latex, legend=()):
    """[(lhs tree, rhs tree, lhs latex, rhs latex)] for every  a = b  the parser understands"""
    global NAMES
    names = set()
    for sym, *_ in legend:
        for x in re.split(r'[,;/]| and ', re.sub(r'<sub>.*?</sub>', '', sym)):
            x = x.strip().split('_')[0].lstrip('Δ')
            if re.fullmatch(r"[A-Z][A-Za-z]{1,3}|pH|[A-Z]\.[A-Z]\.", x): names.add(x)
    names -= {'and'}; NAMES[:] = sorted(names, key=len, reverse=True)
    res = []
    for part in split_top(latex, SEP):
        sides = split_top(part, re.compile(r'=|\\approx'))
        if len(sides) < 2: continue
        T = []
        for r in sides:
            r = re.sub(r'(?:\\;|\s)*\(\d[\d.]*\^\\circ[^()]*\)\s*$', '', r); r = re.sub(r'\\;?\((?:\\text\{[^}]*\}[^()]*|[a-zA-Z]=[^()]*)\)\s*$', '', r)
            try: T.append((P(toks(r)).run(), r))
            except Bad: T.append(None)
        if T[0] is None: continue
        for t in T[1:]:
            if t: res.append((T[0][0], t[0], T[0][1], t[1]))
    return res
def syms(e, S=None):
    S = [] if S is None else S
    if e[0] == 'v':
        if e[1] not in S: S.append(e[1])
    else: [syms(x, S) for x in e[1:] if isinstance(x, tuple)]
    return S
