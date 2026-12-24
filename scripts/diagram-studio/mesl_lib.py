# Shared little pictures for the MESL topic files.
from cs import *
def rows(L, y0=110, dy=52, x=280, z=22):   # stacked coloured expressions, each line centred
    return ''.join(rich(x, y0+i*dy, r_ if isinstance(r_, list) else [r_], z) for i, r_ in enumerate(L))
def dn(x=280, y=130, y2=152): return ar(x, y, x, y2, K, w=1.8)
def ex(gen, num, res=None): return pick(gen, num, res)
def sq(parts, labels, S=230, x0=150, y0=90, top=None):   # area model
    s = ''; X_ = [x0]
    for f in parts: X_.append(X_[-1]+f*S)
    cl_ = [H, SAGE, SAND]
    for i in range(len(parts)):
        for j in range(len(parts)): s += rc(X_[i], y0+X_[j]-x0, X_[i+1]-X_[i], X_[j+1]-X_[j], cl_[0] if i == j else cl_[1+(i+j) % 2])+lb((X_[i]+X_[i+1])/2, y0+(X_[j]+X_[j+1])/2-x0+7, labels[j][i], z=17)
    for i, l in enumerate(top or []): s += lb((X_[i]+X_[i+1])/2, y0-10, l, [R, G, O][i])+lb(x0-10, y0+(X_[i]+X_[i+1])/2-x0+6, l, [R, G, O][i], 'end')
    return s
def det2(x, y, a, c=(R, G, R, G), w=64): return ln(x-w/2-14, y-34, x-w/2-14, y+34, K, 2)+ln(x+w/2+14, y-34, x+w/2+14, y+34, K, 2)+lb(x-w/2+6, y-8, a[0], c[0])+lb(x+w/2-6, y-8, a[1], c[1])+lb(x-w/2+6, y+26, a[2], c[2])+lb(x+w/2-6, y+26, a[3], c[3])
stair = lambda vals, labs, c=H: ''.join(rc(90+i*62, 310-v, 48, v, c if i % 2 == 0 else SAGE)+lb(114+i*62, 334, l, K, z=16) for i, (v, l) in enumerate(zip(vals, labs)))
def mat(M_, x, y, w=44, h=38, hl=None, br=True):
    n_, m_ = len(M_), len(M_[0]); W_, H_ = m_*w, n_*h; s = ''
    if br == 'd': s += ln(x-6, y-4, x-6, y+H_+4, K, 2.4)+ln(x+W_+6, y-4, x+W_+6, y+H_+4, K, 2.4)
    elif br: s += p(f'M{x+4} {y-6}H{x-6}V{y+H_+6}H{x+4}M{x+W_-4} {y-6}H{x+W_+6}V{y+H_+6}H{x+W_-4}', K, w=2.4)
    for i in range(n_):
        for j in range(m_):
            c = hl(i, j) if hl else None
            if c: s += rc(x+j*w+3, y+i*h+2, w-6, h-4, {R: H, G: SAGE, O: SAND}.get(c, WELL), c, 5, 1.4)
            s += lb(x+j*w+w/2, y+i*h+h/2+7, M_[i][j], c or K, z=17)
    return s
argd = lambda lab, conj=False: (lambda P_: P_.ax('Re', 'Im')+ar(P_.X(0), P_.Y(0), P_.X(4), P_.Y(3), R, w=3.4)+dash(f'M{P_.X(4)} {P_.Y(3)}V{P_.Y(0)}M{P_.X(4)} {P_.Y(3)}H{P_.X(0)}')+lb(P_.X(4)+10, P_.Y(3)-8, lab[0], R, 'start')+lb(P_.X(1.8), P_.Y(1.7)-10, 'r', R)+lb(P_.X(2), P_.Y(0)+24, 'a', G)+lb(P_.X(4)+10, P_.Y(1.5), 'b', O, 'start')+adim(P_.X(0), P_.Y(0), 46, -34, 0, 'θ', K, 64)+(ar(P_.X(0), P_.Y(0), P_.X(4), P_.Y(-3), WL if WL in MK else G, w=3)+lb(P_.X(4)+10, P_.Y(-3)+8, 'a − bi', G, 'start') if conj else ''))(PL(-1, 5.4, -3.6 if conj else -1, 4.2))
nrm = lambda ex: (lambda P_: P_.f(lambda x: 8*math.exp(-x*x/2), -3.6, 3.6)+ar(P_.l-8, P_.b, P_.r+14, P_.b, K, w=1.5)+ex(P_))(PL(-3.7, 3.7, 0, 9))
job = lambda parts, t_='1 job': total(t_, parts)
hyp = lambda fs: (lambda P_: P_.ax('x', 'y')+''.join(P_.f(f, a, b, c)+lb(P_.X(x), P_.Y(y), l, c, z=16) for f, a, b, c, l, x, y in fs))(PL(-3, 3, -4, 4.4))

def C(fid, title, latex, legend, src, cap, trap=None, eq=None):
    """New formula that reuses the drawing of an existing one (src id, full)."""
    N(fid, title, latex, legend, cap, ('clone', src), trap, eq)
def ngon(x, y, r, n_, fill=H, rot=-90): return poly([(x+r*math.cos(math.radians(rot+360*i/n_)), y+r*math.sin(math.radians(rot+360*i/n_))) for i in range(n_)], fill)
def cpt(x, y, r, a): return x+r*math.cos(math.radians(a)), y-r*math.sin(math.radians(a))
def ucirc(a=40, r=104, x=270, y=205): X_, Y_ = cpt(x, y, r, a); return ln(x-r-26, y, x+r+26, y, M, 1.3)+ln(x, y-r-26, x, y+r+20, M, 1.3)+ci(x, y, r, 'none', K, 1.6), X_, Y_
def con(kind, lab, x=280, y=205):
    """Conic with parts. kind: ell | hyp | par."""
    s = ''
    if kind == 'ell':
        a, b, c = 150, 90, 120; s = el(x, y, a, b, H, R, 2.6)+ln(x-a-30, y, x+a+30, y, M, 1.2)+ln(x, y-b-24, x, y+b+24, M, 1.2)+dot(x-c, y)+dot(x+c, y)
        if 'a' in lab: s += dim(x-a, x, y+b+30, 'a', G)
        if 'b' in lab: s += vdim(x-a-20, y-b, y, 'b', O, -1)+dash(f'M{x-a-28} {y-b}H{x}')
        if 'c' in lab: s += dim(x, x+c, y+b+30, 'c', K)+dash(f'M{x+c} {y}V{y+b+30}')
        if 'P' in lab: q_ = (x+a*math.cos(1.1), y-b*math.sin(1.1)); s += ln(x-c, y, *q_, G, 2.2)+ln(x+c, y, *q_, O, 2.2)+dot(*q_, K)+lb(q_[0]+10, q_[1]-8, 'P', K, 'start')
        if 'LR' in lab: h_ = b*b/a; s += ln(x+c, y-h_, x+c, y+h_, R, 5)+lb(x+c+34, y-h_-6, 'LR', R)
        if 'dir' in lab: s += ln(x+a*a/c, y-110, x+a*a/c, y+110, O, 2)+dim(x, x+a*a/c, y+122, lab['dir'], O)
        if 'F' in lab: s += lb(x-c, y+24, 'F_1', R)+lb(x+c, y+24, 'F_2', R)
        if 'C' in lab: s += dot(x, y, K)+lb(x-8, y-10, lab['C'], K, 'end', 16)
    if kind == 'hyp':
        a, b = 70, 60; c = math.hypot(a, b); f = lambda t_, sg: (x+sg*a*math.cosh(t_), y-b*math.sinh(t_)); s = ''.join(pl([f(-1.35+2.7*i/40, sg) for i in range(41)], R, 3) for sg in (1, -1))+ln(x-190, y, x+190, y, M, 1.2)+ln(x, y-120, x, y+120, M, 1.2)+dot(x-c, y)+dot(x+c, y)
        if 'as' in lab: s += dash(f'M{x-140} {y+120}L{x+140} {y-120}M{x-140} {y-120}L{x+140} {y+120}', G, 1.8)+(lb(x+118, y-128, lab['as'], G) if lab['as'] else '')
        if 'box' in lab: s += rc(x-a, y-b, 2*a, 2*b, 'none', M, 0, 1.2).replace('/>', ' stroke-dasharray="5 4"/>')
        if 'a' in lab: s += dim(x, x+a, y+b+22, 'a', G)
        if 'b' in lab: s += vdim(x-a+10, y-b, y, '', O, -1)+lb(x-a+22, y-b/2+6, 'b', O, 'start')
        if 'c' in lab: s += dim(x, x+c, y+130, 'c', K)+dash(f'M{x+c} {y}V{y+130}')
        if 'P' in lab: q_ = f(1.0, 1); s += ln(x-c, y, *q_, G, 2.2)+ln(x+c, y, *q_, O, 2.2)+dot(*q_, K)+lb(q_[0]+12, q_[1]+4, 'P', K, 'start')
        if 'LR' in lab: h_ = b*b/a; s += ln(x+c, y-h_, x+c, y+h_, R, 5)+lb(x+c+12, y-h_-6, 'LR', R, 'start')
        if 'dir' in lab: s += ln(x+a*a/c, y-110, x+a*a/c, y+110, O, 2)+dim(x, x+a*a/c, y+124, lab['dir'], O)
        if 'F' in lab: s += lb(x-c-8, y+24, 'F_1', R)+lb(x+c+8, y+24, 'F_2', R)
        if 'C' in lab: s += dot(x, y, K)+lb(x-8, y-10, lab['C'], K, 'end', 16)
    if kind == 'par':
        a = 46; y0 = y+70; s = pl([(x-150+300*i/60, y0-(-150+300*i/60)**2/(4*a)) for i in range(61)], R, 3)+dot(x, y0, K)+dot(x, y0-a)+ln(x-160, y0+a, x+160, y0+a, O, 2)
        if 'a' in lab: s += vdim(x+176, y0-a, y0, 'a', G)+vdim(x+176, y0, y0+a, 'a', G)+dash(f'M{x} {y0-a}H{x+180}M{x} {y0}H{x+180}')
        if 'LR' in lab: s += ln(x-2*a, y0-a, x+2*a, y0-a, G, 4)+lb(x-2*a-12, y0-a+6, lab['LR'], G, 'end')
        if 'V' in lab: s += lb(x-10, y0+24, lab['V'], K, 'end')
        if 'F' in lab: s += lb(x, y0-a-14, 'F', R)
        s += lb(x-120, y0+a+22, 'directrix', O, z=15)
    return s
def graph(f, a, b, ya, yb, extra=lambda P_: '', xl='x', yl='y', c=R):
    P_ = PL(a, b, ya, yb); return P_.ax(xl, yl)+(P_.f(f, a, b, c) if f else '')+extra(P_)
DEF_MS.update({'x': 'unknown or variable', 'y': 'variable', 'n': 'number of terms or items', 'r': 'radius', 'a': 'constant', 'b': 'constant', 'θ': 'angle', 'A': 'area', 'V': 'volume', 'h': 'height', 'R': 'larger radius', 't': 'time', 'v': 'velocity', 'm': 'mass', 'g': '9.81 m/s²', 'F': 'force', 'P': 'present worth', 'i': 'interest rate per period', 'k': 'constant', 'u': 'function of x', 'C': 'constant of integration', 'L': 'length', 'D': 'diameter', 's': 'semi-perimeter', 'P(E)': 'probability of event E'})

def tiles(x, y, n_, fill, strike=0, w=38, g_=6):
    """Row of x-boxes starting at x; the first `strike` ones are cancelled."""
    return ''.join(rc(x+i*(w+g_), y, w, w, fill, K, 6, 1.5)+lb(x+i*(w+g_)+w/2, y+w/2+6, 'x', M if i < strike else K)+(ln(x+i*(w+g_)+7, y+w-7, x+i*(w+g_)+w-7, y+7, R, 2.4) if i < strike else '') for i in range(n_))
def blk(x, y, w, h, d, f):   # small block, depth drawn up and to the right
    return box3(x, y, w, h, d, f)
def cube_split(minus=False):
    """Cube of side x + y (or x) cut into 8 blocks, and the 4 kinds of block with their counts."""
    BL = {'x³': H, 'x²y': SAND, 'xy²': SAGE, 'y³': BLUE}; a, b = (84, 48); S_ = a+b; k = .5; x0, y0 = 280-(S_+S_*k)/2, 128; dx, dy = lambda u: u*k, lambda u: -u*k*.6
    q = lambda u, v, w: (x0+u+dx(w), y0+S_-v+dy(w))                      # u right, v up, w back
    F = lambda pts, f: poly([q(*p_) for p_ in pts], f)
    s = ''
    for (u0, u1, U) in ((0, a, 0), (a, S_, 1)):
        for (v0, v1, V) in ((0, a, 0), (a, S_, 1)): s += F([(u0, v0, 0), (u1, v0, 0), (u1, v1, 0), (u0, v1, 0)], list(BL.values())[U+V])
        for (w0, w1, Z) in ((0, a, 0), (a, S_, 1)): s += F([(u0, S_, w0), (u1, S_, w0), (u1, S_, w1), (u0, S_, w1)], list(BL.values())[U+1+Z])
    for (v0, v1, V) in ((0, a, 0), (a, S_, 1)):
        for (w0, w1, Z) in ((0, a, 0), (a, S_, 1)): s += F([(S_, v0, w0), (S_, v0, w1), (S_, v1, w1), (S_, v1, w0)], list(BL.values())[1+V+Z])
    A_, B_ = ('x − y', 'y') if minus else ('x', 'y')
    s += vdim(x0-16, y0+b, y0+S_, A_, R, -1)+vdim(x0-16, y0, y0+b, B_, G, -1)
    if minus: s += vdim(x0-104, y0, y0+S_, 'x', K, -1)
    p1, p2 = 46, 26; by = 372; P = [('x³', '', p1, p1, p1), ('x²y', '3', p1, p2, p1), ('xy²', '3', p2, p1, p2), ('y³', '', p2, p2, p2)]; sg = ['', '−', '+', '−'] if minus else ['', '+', '+', '+']
    for i, (nm, c, w, h, d) in enumerate(P): cx_ = 100+i*120; s += blk(cx_-(w+d*k)/2, by-28-h, w, h, d*k, BL[nm])+lb(cx_, by+4, (sg[i]+' ' if sg[i] else '')+c+nm, K, z=18)
    return s
