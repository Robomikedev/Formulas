"""Make the worked example and the guide extras of every formula from its own LaTeX."""
import signal, os, sys, json
from engine import *
HERE = os.path.dirname(os.path.abspath(__file__))
def tables(sub):
    T = {}; cur = None
    for l in open(f'{HERE}/vals/{sub}.txt', encoding='utf8'):
        l = l.strip()
        if not l: continue
        if l[0] == '[': cur = T.setdefault(l[1:-1], {}); continue
        if l[0] == '>': continue
        cur.update(parse_vals(l))
    return T
class TO(Exception): pass
def _al(*a): raise TO()
signal.signal(signal.SIGALRM, _al)
def symtex(latex):
    """symbol -> how the formula writes it"""
    out = {}
    try: src = P(toks(latex)).T
    except Bad: return out
    k = 0
    while k < len(src):
        p = P(src[k:]); t = src[k][0]
        if re.fullmatch(r'[A-Za-z]|@.*', t) or t[0] == '\\':
            if t[1:] in FN or t in ('\\frac', '\\sqrt', '\\pi', '\\dfrac', '\\tfrac'): k += 1; continue
            try: e = p.atom()
            except Exception: k += 1; continue
            if e[0] == 'v': out[norm_sym(e[1])] = latex[src[k][1]:src[k+p.i-1][2]]; k += p.i; continue
        k += 1
    return out
def to_sp(e, S):
    o = e[0]
    if o == 'n':
        x = e[1]
        if abs(x-math.pi) < 1e-12: return sp.pi
        if abs(x-math.e) < 1e-12: return sp.E
        if abs(x-math.pi/180) < 1e-15: return sp.pi/180
        return sp.nsimplify(repr(x) if x != int(x) else int(x), rational=False) if x != int(x) else sp.Integer(int(x))
    if o == 'v': return S.setdefault(norm_sym(e[1]), sp.Symbol(norm_sym(e[1]), positive=True))
    if o == 'neg': return -to_sp(e[1], S)
    if o == 'f': return {'ln': sp.log, 'log': lambda x: sp.log(x)/sp.log(10), 'arcsin': sp.asin, 'arccos': sp.acos, 'arctan': sp.atan, 'abs': sp.Abs}.get(e[1], getattr(sp, e[1], None))(to_sp(e[2], S))
    a, b = to_sp(e[1], S), to_sp(e[2], S)
    return a+b if o == '+' else a-b if o == '-' else a*b if o == '*' else a/b if o == '/' else a**b
def rearr(l, r, x, S, vals):
    """solve l = r for x; returns sympy expression matching vals, or None"""
    signal.alarm(6)
    try:
        L_, R_ = to_sp(l, S), to_sp(r, S)
        if x not in S: return None
        sol = sp.solve(sp.Eq(L_, R_), S[x])
    except TO: return None
    except Exception: return None
    finally: signal.alarm(0)
    best = None
    for s in sol:
        try:
            v = complex(s.subs({S[k]: vals[k] for k in S if k != x and k in vals}).evalf())
            if abs(v.imag) > 1e-9*max(1, abs(v)): continue
            d = abs(v.real-vals[x])/max(1e-9, abs(vals[x])) if x in vals else (len(str(s))/1000 if v.real > 0 else 1)
            if best is None or d < best[0]: best = (d, s, v.real)
        except Exception: continue
    if not best: return None
    e = best[1]
    try:
        signal.alarm(3); c = [e]
        for g in (lambda q: sp.powsimp(q, force=True), sp.factor, lambda q: sp.powsimp(sp.factor(q), force=True)):
            c.append(g(e))
        e = min(c, key=lambda q: sp.count_ops(q)*10+len(str(q)))
    except Exception: pass
    except TO: pass
    finally: signal.alarm(0)
    return (e, best[2])
def sptex(e, ST):
    t = sp.latex(e, symbol_names={s: ST.get(s.name, s.name) for s in e.free_symbols}, ln_notation=True, inv_trig_style='power', mul_symbol=None)
    t = re.sub(r'\\(sin|cos|tan|ln)(\^\{[^}]*\})?\{\\left\((\\?[A-Za-z]+(?:_\{?\w+\}?)?|\{[^{}]*\}) \\right\)\}', lambda m: f'\\{m[1]}{m[2] or ""} {m[3]}', t)
    return t
def fullval(v, u): return v*unit(u)[0]
def build(f, T, over):
    f = dict(f, latex=normtex(f['latex']))
    tab = dict(T.get('*', {})); tab.update(T.get(f['top'], {}))
    ov = over.get(f['id'], ''); raw = False; pick = None; find = None; units_out = {}
    if ov:
        for w in ov.split(';'):
            w = w.strip()
            if w.startswith('!'): raw = True
            elif w.startswith('eq'): pick = [int(x) for x in w[2:].split(',')]
            elif w.startswith('find '): find = w[5:].strip()
            elif w: tab.update(parse_vals(w))
    LG = {}
    for sym, desc, *_ in f['legend']:
        d = re.sub('<[^>]+>', '', desc); 
        for a, b in split_legend(sym, d): LG[key(a)] = (a.strip(), b, legunit(b))
    eqs = [(fix(l), fix(r), a, b) for l, r, a, b in equations(f['latex'], f['legend'])]
    if not eqs: raise Bad('no equation')
    if pick: eqs = [eqs[i] for i in pick]
    ST = {}
    for l, r, a, b in eqs: ST.update(symtex(a)); ST.update(symtex(b))
    def get(s):
        s = norm_sym(s)
        if s not in tab or tab[s][0] is None: raise KeyError(s)
        v, u = tab[s]; lu = LG.get(s, (0, 0, None))[2]
        if lu and lu != u and s not in ovs:
            try:
                (a, da), (b, db) = unit(u), unit(lu)
                if da == db and da: v, u = nice(v*a/b), lu
            except KeyError: pass
        return v, u
    ovs = set(parse_vals('; '.join(w for w in ov.split(';') if w.strip() and not re.match(r'\s*(!|eq|find )', w)))) if ov else set()
    given = {}; known = {}; tpl = []; steps = []; results = []; calc = []; warn = []; first = None
    seen = set()
    for l, r, lt, rt in eqs[:4]:
        ls, rs = [norm_sym(x) for x in syms(l)], [norm_sym(x) for x in syms(r)]
        pre = None
        if l[0] == 'v' and ls[0] not in rs and not find:
            x = ls[0]; ex, ext = r, rt
        else:
            x = norm_sym(find) if find else (ls[0] if len(ls) == 1 and ls[0] not in rs else (rs or ls)[-1])
            S = {}; vals = {}
            for s in set(ls+rs):
                try: v, u = known[s] if s in known else get(s); vals[s] = fullval(v, u)
                except KeyError:
                    if s != x: raise
            z = rearr(l, r, x, S, vals)
            if not z: warn.append('nosolve '+x); continue
            ext = sptex(z[0], ST)
            try: ex = fix(P(toks(ext)).run())
            except Bad as e_: warn.append(f'reparse {e_} {ext}'); continue
            pre = f"{ST.get(x, x)} = {ext}"
            if '\\pm' in lt+rt: ext = ext
        if x in seen: 
            continue
        need = [norm_sym(s) for s in syms(ex)]
        if not need: continue
        try: Q = {s: (known[s] if s in known else given[s] if s in given else get(s)) for s in need}
        except KeyError as k:
            if results: continue
            raise
        SI = {s: fullval(*q) for s, q in Q.items()}; RAW = {s: (SI[s] if q[1] in ('deg', '%') else q[0]) for s, q in Q.items()}
        if not raw and re.search(r'(?<![\d.,}])(1000|2000|3600|33000)(?![\d.])', rt): raw1 = True
        else: raw1 = raw
        exn = ren(ex); lu = (tab.get(x, (None, None))[1] if x in tab else None); lgu = LG.get(x, (0, 0, None))[2]
        if lgu in ENG and not any(q[1] in ENG for q in Q.values()) and not raw: lgu = None
        mode = 'si'
        try:
            d = dim(exn, {s: unit(q[1])[1] for s, q in Q.items()}, SI)
            if raw1 and not raw:
                if any(abs(unit(q[1])[0]-1) > 1e-9 for q in Q.values()) or (lu or lgu or '')[:1] == 'k': raise Dim('const')
            elif raw: raise Dim('forced')
            if lgu and unit(lgu)[1] != d: raise Dim('legend unit '+lgu) 
            if lu is not None and unit(lu)[1] != d and d: raise Dim(f'table unit {lu}')
        except Dim as e_: mode = 'raw'; why = str(e_)
        if mode == 'si':
            y = ev(exn, SI); yr = ev(exn, RAW); want = lgu or lu
            opts = [(u, fc) for u, fc in BY.get(d, [])]
            if want is not None and unit(want)[1] == d: opts = [(want, unit(want)[0])]+opts
            if not d: opts = [('deg', math.pi/180), ('', 1.0)] if want != 'rad' and (ext_angle(ex) or want == 'deg' or (all(q[1] == 'deg' for q in Q.values()) and not has_f(ex))) else [('', 1.0)] if want in ('', None, 'rad') else [(want, unit(want)[0]), ('', 1.0)]
            if not d and opts[0][0] == 'deg': opts = opts[:1]
            hit = [(u, fc) for u, fc in opts if opts[0][0] == 'deg' or y == 0 or abs(yr*fc/y-1) < 1e-9]
            if not opts: warn.append(f'unit? {d}'); opts = [('SI', 1.0)]; hit = opts
            best = min(opts, key=lambda o: (o[0] != want if .01 <= abs(y/o[1]) < 1e5 else 5, abs(math.log10(abs(y/o[1])/30)) if y else 0)) if want else min(opts, key=lambda o: score(y/o[1]))
            if hit:
                u0, f0 = min(hit, key=lambda o: score(y/o[1])); useraw = True
            else: u0, f0 = next(((u, fc) for u, fc in opts if abs(fc-1) < 1e-12), best); useraw = False
            sub = subst(ext, {s: valtex(Q[s], SI[s], useraw) for s in need}); val = y/f0
            sub = sub.replace('\\pm', '+').replace('\\mp', '-')
            eqv = '' if re.fullmatch(r'\(?[\d.]+(\^\\circ)?\)?', sub) else f' = {sub}'
            line = f"{ST.get(x, x)}{eqv} = {tx(val)}{utex(u0)}"
            if best[0] != u0 and (score(y/best[1])+.6 < score(val) or (want and best[0] == want and score(y/want_f(want)) <= score(val)+.4)): line += f" = {tx(y/best[1])}{utex(best[0])}"; ur, vr, fr = best[0], y/best[1], best[1]
            else: ur, vr, fr = u0, val, f0
            fac = {s: unit(Q[s][1])[0] for s in need}; rf = fr
        else:
            y = ev(exn, RAW); ur = lgu or lu
            if ur is None: warn.append(f'rawunit {x} ({why})'); ur = ''
            sub = subst(ext, {s: valtex(Q[s], SI[s], True) for s in need}); vr = y; rf = unit(ur)[0] if ur == 'deg' else 1; vr = y/rf
            sub = sub.replace('\\pm', '+').replace('\\mp', '-')
            line = f"{ST.get(x, x)} = {sub} = {tx(vr)}{utex(ur)}"; fac = {s: (unit(Q[s][1])[0] if Q[s][1] in ('deg', '%') else 1) for s in need}
        if isinstance(y, complex) or y != y: raise ValueError('nan')
        for s in need:
            if s not in known: given[s] = Q[s]
        known[x] = (vr, ur); seen.add(x)
        if pre: steps.append(pre)
        if mode == 'si': outs = [[u0, f0]]+([[best[0], best[1]]] if best[0] != u0 and ur == best[0] else [])
        else: outs = [[ur, rf]]
        T_ = subst(ext, {s: '\x01'+s+'\x02' for s in need}).replace('\\pm', '+').replace('\\mp', '-')
        if re.fullmatch(r'\(?\x01[^\x02]*\x02\)?', T_): T_ = ''
        tpl.append(dict(x=x, n=ST.get(x, x), p=pre or '', t=T_, e=js(exn), f={s: round(v, 15) if v > 1e-6 else v for s, v in fac.items()}, s=int(mode == 'si' and not useraw), o=outs))
        steps.append(line); results.append((x, vr, ur)); calc.append((x, js(ex), fac, rf, ur))
        if first is None: first = (l, r, x, exn, SI if mode == 'si' else RAW, mode, ext)
        if find: break
    if not results: raise Bad('nothing solved: '+'; '.join(warn))
    # scaling
    x, exn, V = first[2], first[3], first[4]; sc = []; y0 = ev(exn, V)
    for s in V:
        try:
            a, b = ev(exn, {**V, s: V[s]*2})/y0, ev(exn, {**V, s: V[s]*3})/y0
            p = math.log2(a) if a > 0 else None
            if p and abs(p) > .05 and abs(3**p/b-1) < 1e-6: sc.append((s, round(p, 3)))
        except Exception: pass
    # other unknowns
    re_ = []
    l, r = first[0], first[1]; al = list(dict.fromkeys([norm_sym(q) for q in syms(l)+syms(r)]))
    if 2 <= len(al) <= 7 and os.environ.get('FULL'):
        vals = {s: v for s, v in V.items()}; vals[x] = y0
        for s in al:
            if s == x and l[0] == 'v': continue
            z = rearr(l, r, s, {}, vals)
            if z and s != x:
                t = sptex(z[0], ST)
                if len(re.sub(r'\\[a-z]+', '#', t)) < 90 and 'Lambert' not in t and 'Piecewise' not in t and 'operatorname' not in t: re_.append((s, f"{ST.get(s, s)} = {t}"))
    sym = lambda s: LG[s][0] if s in LG else s2html(s)
    desc = lambda s: LG[s][1] if s in LG else ''
    return dict(tpl=tpl, sym={q: sym(q) for q in known}, given=[[sym(s), s, v, u, desc(s)] for s, (v, u) in given.items()], steps=steps, res=[[sym(a), a, txt(b)+unithtml(c), desc(a)] for a, b, c in results], calc=calc, sc=[[sym(s), p] for s, p in sc], x=sym(x), re=re_, warn=warn, mode=first[5])
ENG = {'in', 'lb', 'psi', 'ft·lb', 'in·lb', 'hp', 'fpm', 'ft', 'ft/s', 'lb/in³', 'lb/ft³', 'lb/ft', 'Btu', 'in³/min', 'in²', 'ft²', '°F', 'lbm', 'lbm/h', 'gpm', 'cfm', 'Btu/min', 'kip', 'ksi', 'lb/ft²', 'Btu/h'}
def want_f(u): return unit(u)[0]
def score(v):
    v = abs(v)
    if v == 0: return 0
    k = math.log10(v)
    return 0 if 0 <= k < 3.7 else (-k*1.2 if k < 0 else (k-3.7)*2)
def ext_angle(e): return (e[0] == 'f' and e[1].startswith('arc')) or (e[0] in ('neg', '+', '-', '*', '/') and any(ext_angle(x) for x in e[1:] if isinstance(x, tuple)))
def has_f(e): return e[0] == 'f' or any(has_f(x) for x in e[1:] if isinstance(x, tuple))
def ren(e):
    if e[0] == 'v': return ('v', norm_sym(e[1]))
    return tuple(ren(x) if isinstance(x, tuple) else x for x in e)
def valtex(q, si, raw):
    if q[1] == 'deg': return tx(q[0])+r'^\circ'
    if q[1] == '%': return tx(si)
    return tx(q[0]) if raw else tx(si)
def unithtml(u): return '' if not u else ('°' if u == 'deg' else '%' if u == '%' else ' '+u)
def s2html(s):
    a, _, b = s.partition('_'); return a+(f'<sub>{b}</sub>' if b else '')
def overrides(sub):
    o = {}
    p = f'{HERE}/vals/{sub}.over'
    if os.path.exists(p):
        for l in open(p, encoding='utf8'):
            if l.strip() and l[0] != '#': a, b = l.split(':', 1); o[a.strip()] = b.strip()
    return o
if __name__ == '__main__':
    sub = sys.argv[1]; A = [f for f in json.load(open(f'{HERE}/data/formulas.json')) if f['sub'] == sub]; T = tables(sub); O = overrides(sub); out = {}; bad = []
    only = set(sys.argv[2:])
    if only: out = json.load(open(f'{HERE}/out/{sub}.json')); A = [f for f in A if f['id'] in only]
    for f in A:
        out.pop(f['id'], None)
        try: out[f['id']] = build(f, T, O)
        except KeyError as e: bad.append((f['id'], 'no value '+str(e)))
        except (Bad, ValueError, ZeroDivisionError, OverflowError, Dim) as e: bad.append((f['id'], type(e).__name__+' '+str(e)))
        except Exception as e: bad.append((f['id'], 'ERR '+type(e).__name__+' '+str(e)))
    json.dump(out, open(f'{HERE}/out/{sub}.json', 'w'), ensure_ascii=False)
    print(len(out), 'made', len(bad), 'not'); 
    ex = {f['id']: f['ex'] for f in A}
    for i, m in bad:
        if not ex[i]: print(' ', i, m)
