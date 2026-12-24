import json, re, html, math, sys, sympy as sp
from tex import *; from units import *
import tex
SUPD = str.maketrans('0123456789-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻')
UTXT = {'mm','in.','lb','kg','ft','rev','hr','(mm)','(in.)','m','in','kW','psi','K','rpm'}
def fix(e):
    if e[0] == 'v' and e[1] in UTXT and e[1] not in ('m', 'K'): return ('n', 1.0)
    return tuple(fix(x) if isinstance(x, tuple) else x for x in e)
def num(x, sig=4):
    if x == 0: return '0'
    a = abs(x)
    if a >= 1e6 or a < 1e-3:
        k = math.floor(math.log10(a)+1e-9); m = f'{x/10**k:.{sig-1}f}'.rstrip('0').rstrip('.')
        if m in ('10', '-10'): m, k = m[:-1], k+1
        return (m, k)
    d = max(0, sig-1-math.floor(math.log10(a)+1e-9)); s = f'{x:.{d}f}'
    return s.rstrip('0').rstrip('.') if '.' in s else s
def txt(x, sig=4):
    n = num(x, sig)
    if isinstance(n, tuple): return ('' if n[0] == '1' else n[0]+' × ')+'10'+str(n[1]).translate(SUPD)
    if '.' not in n and len(n.lstrip('-')) > 4: return f'{int(n):,}'
    return n.replace('-', '−')
def tx(x, sig=4):
    n = num(x, sig)
    return (('' if n[0] == '1' else n[0]+r'\times')+f'10^{{{n[1]}}}') if isinstance(n, tuple) else n
def utex(u):
    if not u: return ''
    if u == 'deg': return r'^\circ'
    if u == '%': return r'\%'
    return r'\,\text{'+u.replace('%', r'\%').replace('₱', '₱')+'}'
def key(s):
    s = html.unescape(re.sub(r'</?sub>', '_', s)); s = s.replace('_{', '_').replace('}', '')
    return re.sub(r"[^\w'̄̇̈]", '', s).strip('_')
norm_sym = lambda v: re.sub(r"[^\w'̄̇̈]", '', v).strip('_')
# units named in a legend text, e.g. "(psi)", ", kPa", "in ft/min"
LU = {'in.':'in','in':'in','inches':'in','ft/min':'fpm','fpm':'fpm','hp':'hp','horsepower':'hp','psi':'psi','psf':'lb/ft²','lb':'lb','lbf':'lb','rpm':'rpm','rev/s':'1/s','rps':'1/s','rad/s':'rad/s','°C':'°C','°F':'°F','mm':'mm','cm':'cm','m':'m','m/s':'m/s','kPa':'kPa','MPa':'MPa','Pa':'Pa','kJ/kg':'kJ/kg','kg/s':'kg/s','kg/h':'kg/h','m³/s':'m³/s','m³/kg':'m³/kg','m³/h':'m³/h','L/s':'L/s','kW':'kW','W':'W','kg/m³':'kg/m³','kg/m²':'kg/m²','ft':'ft','lb/in³':'lb/in³','lb/ft':'lb/ft','lb/ft³':'lb/ft³','in-lb':'in·lb','in·lb':'in·lb','mm³/min':'mm³/min','in³/min':'in³/min','mm/s':'mm/s','min':'min','s':'s','h':'h','kg':'kg','N':'N','kN':'kN','gpm':'gpm','cfm':'cfm','ft²':'ft²','m²':'m²','rad':'rad','radians':'rad','degrees':'deg','deg':'deg','m/min':'m/min','kgf':'kgf','GPa':'GPa','J':'J','kJ':'kJ','K':'K','g':'g','TR':'TR','kJ/kg·K':'kJ/kg·K','cP':'cP','Pa·s':'Pa·s','reyn':'reyn','cSt':'cSt','cm²':'cm²','mm²':'mm²','in²':'in²','lb/hr':'lbm/h','lb/h':'lbm/h','ft/s':'ft/s','ft³/s':'ft³/s','kg/mm²':'kgf/mm²','kgf/mm²':'kgf/mm²','V':'V','A':'A','Ω':'Ω','C':'C','kVA':'kVA','kWh':'kWh','years':'yr','μF':'µF','m/s²':'m/s²','kPag':'kPa','kPaa':'kPa','t/h':'t/h','W/m²·K':'W/m²·K','mi':None}
def legunit(desc):
    d = re.sub('<[^>]+>', '', desc)
    for m in re.finditer(r'\(([^()]*)\)|[,;] ?([^,;()]+)$', d):
        for w in re.split(r'[;,:]| or | for |\s\(|/ ?rad', (m[1] or m[2] or '')):
            w = w.strip(); w = w.split(' = ')[0].strip() if len(w.split(' = ')[0].strip()) > 1 else w
            if w in LU and LU[w]: return LU[w]
            w2 = re.sub(r'^in |^MUST be in ', '', w)
            if w2 in LU and LU[w2] and len(w2) > 1: return LU[w2]
    return None
def parse_vals(s):
    """'F 50 kN; A 500 mm²; σ ~ MPa' -> {sym: (value or None, unit)}"""
    o = {}
    for p in re.split(r';\s*', s.strip().replace('\n', '; ')):
        if not p.strip(): continue
        a = p.split()
        if a[1] == '~': o[norm_sym(a[0])] = (None, a[2] if len(a) > 2 else '')
        else: o[norm_sym(a[0])] = (float(a[1]), a[2] if len(a) > 2 else '')
    return o
CONST = {'g', 'σ_sb', 'R̄', 'R_u', 'N_A'}
def split_legend(sym, desc):
    """'R, i, n' + 'deposit amount, periodic rate, and number of deposits' -> one text per symbol, when they pair up"""
    S = [x.strip() for x in re.split(r',\s*(?![^<]*</sub>)', sym)]
    if len(S) > 1 and '(' not in desc and ';' not in desc:
        d = [x.strip() for x in re.split(r',\s*and\s+|,\s*|\s+and\s+', desc)]
        if len(d) == len(S) and all(' ' in x for x in d): return list(zip(S, d))
    return [(x, desc) for x in S]
def nice(x):
    if x == 0: return 0
    k = math.floor(math.log10(abs(x))); return round(x, 1-k) if abs(round(x, 1-k)/x-1) < .06 else round(x, 2-k)

def subst(rhs, V):
    """formula text with numbers in place of the letters; V: sym -> latex number"""
    T = [t for t in toks(rhs)]; out = []; last = 0; i = 0
    names = sorted(V, key=len, reverse=True)
    # walk the token list and match the same symbols as the parser
    P_ = P(T); src = P_.T
    pos = {t[1]: k for k, t in enumerate(src)}
    k = 0; res = ''; cur = 0
    while k < len(src):
        t, a, b = src[k]
        p = P(src[k:]); 
        ok = re.fullmatch(r'[A-Za-z]|@.*', t) or (t[0] == '\\' and (t[1:] in GREEK or t in ('\\bar', '\\overline', '\\dot', '\\ddot', '\\text', '\\mathrm', '\\hat', '\\vec', '\\operatorname', '\\mathbf')))
        if ok:
            try: e = p.atom(); e = fix(e)
            except Bad: e = None
            if e and e[0] == 'v' and norm_sym(e[1]) in V:
                n = p.i; end = src[k+n-1][2]; val = V[norm_sym(e[1])]
                prv = src[k-1][0] if k else None; nxt = src[k+n][0] if k+n < len(src) else None
                loose = (prv in (None, '+', '-', '{', '(', '[', '=', '\\pm', '\\mp', '|')) and (nxt in (None, '+', '-', '}', ')', ']', '\\pm', '\\mp', '|'))
                v = val if loose and not (val.startswith('-') and prv not in (None, '{', '(', '[', '=')) else f'({val})'
                if prv and prv[0] == '\\' and prv[1:] in FN and not v.startswith('('): v = f'({v})'
                if prv == '\\frac' or (k > 1 and nxt is not None and False): v = f'{{{v}}}'
                if prv == '^': v = '{'+val+'}'
                res += rhs[cur:a]+v; cur = end; k += n; continue
            if t[0] == '\\' and e is None: pass
        k += 1
    return res+rhs[cur:]
def js(e):
    o = e[0]
    if o == 'n': return repr(round(e[1], 12)).rstrip('0').rstrip('.') if 'e' not in repr(e[1]) else repr(e[1])
    if o == 'v': return '['+norm_sym(e[1])+']'
    if o == 'neg': return f'(-{js(e[1])})'
    if o == 'f': return f'{e[1]}({js(e[2])})'
    return f'({js(e[1])}{o}{js(e[2])})'
