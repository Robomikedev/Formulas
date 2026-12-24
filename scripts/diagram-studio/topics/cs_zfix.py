"""Machine Design repairs: redrawn scenes with correct geometry (tangent belts, concentric arcs, dimensions on the part)."""
import sys
_solo = 'cs_mdsp2' not in sys.modules
import cs
from cs import *
import cs_mdsp1 as A1, cs_mdsp2 as A2
if _solo: cs.NEW.clear(); cs.REDRAW.clear(); cs.ORDER.clear(); cs.MISS.clear()
def Z(ids, svg, cap=None):
    for i in ids.split(): cs.REDRAW['md-'+i] = (svg, cap)
rad = math.radians
pol = lambda x, y, r, a: (x+r*math.cos(rad(a)), y+r*math.sin(rad(a)))
def al(x1, y1, x2, y2, a, b, off, s, c, lo=16, w=3, rev=False):
    """Arrow parallel to a line, from fraction a to b, moved sideways by off, label beyond it."""
    L = math.hypot(x2-x1, y2-y1); ux, uy = (x2-x1)/L, (y2-y1)/L; nx, ny = uy*off, -ux*off
    P_, Q = (x1+ux*L*a+nx, y1+uy*L*a+ny), (x1+ux*L*b+nx, y1+uy*L*b+ny); k = (off+math.copysign(lo, off))/off; mx, my = x1+ux*L*(a+b)/2+nx*k, y1+uy*L*(a+b)/2+ny*k
    return (ar(*Q, *P_, c, w=w) if rev else ar(*P_, *Q, c, w=w)) + (lb(mx, my+6, s, c) if s else '')
red = lambda pts: poly(pts, R, 'none', 0).replace(f'fill="{R}"', 'fill="#D45432" fill-opacity="0.55"')
rrc = lambda x, y, w, h: red([(x, y), (x+w, y), (x+w, y+h), (x, y+h)])
thin = lambda s: s.replace('/>', ' stroke-dasharray="6 4"/>')

# ------------------------------------------------ belts and chains
def drive(lab, cross=False, tg=None, chain=False, r1=44, r2=78, x1=150, x2=400, y=205):
    if chain: r2 = r1*math.sin(math.pi/12)/math.sin(math.pi/21)      # same pitch on both wheels
    s = (sprocket(x1, y, r1, 12, H, 195)+sprocket(x2, y, r2, 21, SAGE, 360/42)) if chain else pulley(x1, y, r1)+pulley(x2, y, r2)
    D_ = x2-x1; b = math.asin(((r1+r2) if cross else (r2-r1))/D_); bd = math.degrees(b)
    if cross: a1, a2 = -90+bd, 90+bd     # tangent directions: small pulley, large pulley
    else: a1 = a2 = -90-bd
    t1, b1 = pol(x1, y, r1, a1), pol(x1, y, r1, -a1); t2, b2 = pol(x2, y, r2, a2 if not cross else 90+bd), pol(x2, y, r2, -a2 if not cross else -90-bd)
    # small pulley is wrapped on its left side, large one on its right side
    A_ = f'M{fmt(t1[0])} {fmt(t1[1])}A{r1} {r1} 0 {int(cross)} 0 {fmt(b1[0])} {fmt(b1[1])}'
    e1, e2 = (b2, t2) if cross else (t2, b2)      # top point, bottom point on the large pulley
    B_ = f'M{fmt(e1[0])} {fmt(e1[1])}A{r2} {r2} 0 1 1 {fmt(e2[0])} {fmt(e2[1])}'
    st = [(t1, t2), (b1, b2)]
    if chain:      # one roller in every tooth space, links between the rollers
        S_ = [pol(x1, y, r1, 180+q*30) for q in (-2.5, -1.5, -.5, .5, 1.5, 2.5)]; B2 = [pol(x2, y, r2, (q-5.5)*360/21) for q in range(12)]; pit = 2*r1*math.sin(math.pi/12)
        def run(a, c): n_ = max(1, round(math.dist(a, c)/pit)); return [(a[0]+(c[0]-a[0])*k/n_, a[1]+(c[1]-a[1])*k/n_) for k in range(1, n_)]
        R_ = S_+run(S_[-1], B2[0])+B2+run(B2[-1], S_[0]); nR = len(R_)
        for k in range(nR): a, c = R_[k], R_[(k+1) % nR]; s += ln(*a, *c, K, 6.4)+ln(*a, *c, WELL, 4)
        s += ''.join(ci(*q, 4.6, STEEL, K, 1) for q in R_)
    else: s += ''.join(ln(*a, *c, O, 4) for a, c in st)+p(A_, O, w=4)+p(B_, O, w=4)
    yd = y+r2+22
    if 'D1' in lab and chain: s += dia(x1, y, r1, lab['D1'], R, 0, .5)
    elif 'D1' in lab: s += dim(x1-r1, x1+r1, y+r1+34, lab['D1'], R)+dash(f'M{x1-r1} {y}V{y+r1+40}M{x1+r1} {y}V{y+r1+40}')
    if 'D2' in lab and chain: s += dia(x2, y, r2, lab['D2'], G, 0, .6)
    elif 'D2' in lab: s += dim(x2-r2, x2+r2, yd+4, lab['D2'], G)+dash(f'M{x2-r2} {y}V{yd+10}M{x2+r2} {y}V{yd+10}')
    if 'C' in lab: s += dim(x1, x2, y-r2-24, lab['C'], K, off=-10)+(dash(f'M{x1} {y}V{y-r2-30}M{x2} {y}V{y-r2-30}') if not chain else thinl(f'M{x1} {y-r1-14}V{y-r2-32}M{x2} {y-r2-14}V{y-r2-32}'))
    if 'F1' in lab: s += al(*t1, *t2, .3, .66, 13, lab['F1'], R, rev=True)
    if 'F2' in lab: s += al(*b1, *b2, .3, .66, -13, lab['F2'], G, rev=False)
    if 'v' in lab: s += al(*t1, *t2, .3, .66, 13, lab['v'], O, rev=True)
    if 'vb' in lab: s += al(*b1, *b2, .3, .66, -13, lab['vb'], O)
    if 'th' in lab:
        s += arc_ar(x1, y, r1+13, -a1+(0 if not cross else 0), 360+a1, R, 2.2, two=True)+dash(f'M{x1} {y}L{fmt(pol(x1, y, r1+18, a1)[0])} {fmt(pol(x1, y, r1+18, a1)[1])}M{x1} {y}L{fmt(pol(x1, y, r1+18, -a1)[0])} {fmt(pol(x1, y, r1+18, -a1)[1])}', R)+lb(x1-r1-24, y+6, lab['th'], R, 'end')
    if 'th2' in lab:
        e = 90+bd; s += arc_ar(x2, y, r2+13, -e, e, R, 2.2, two=True)+dash(f'M{x2} {y}L{fmt(pol(x2, y, r2+18, e)[0])} {fmt(pol(x2, y, r2+18, e)[1])}M{x2} {y}L{fmt(pol(x2, y, r2+18, -e)[0])} {fmt(pol(x2, y, r2+18, -e)[1])}', R)+lb(x2+r2+24, y+6, lab['th2'], R, 'start')
    if 'N1' in lab: s += (arc_ar(x1, y, r1+14, 215, 145, R) if 'th' not in lab else '')+lb(x1-r1-24, y+6, lab['N1'], R, 'end')
    if 'N2' in lab: s += (arc_ar(x2, y, r2+14, 30, -30, G) if 'th2' not in lab else '')+lb(x2+r2+24, y+6, lab['N2'], G, 'start')
    if 'n1' in lab: s += lb(x1, y+r1+34, lab['n1'], R)
    if 'n2' in lab: s += lb(x2, y+r2+30, lab['n2'], G)
    if 'al' in lab:
        s += dash(f'M{fmt(t1[0])} {fmt(t1[1])}H{fmt(t1[0]+170)}')+p(f'M{fmt(t1[0]+130)} {fmt(t1[1])}A130 130 0 0 0 {fmt(t1[0]+130*math.cos(b))} {fmt(t1[1]-130*math.sin(b))}', O, w=2)+lb(t1[0]+144, t1[1]-3, lab['al'], O, 'start')
    return s+(tags(tg, 366) if tg else '')
Z('blt-open-ang', drive(dict(D1='D_1', D2='D_2', C='C', th='θ', th2='θ'))); Z('blt-ang-rad', drive(dict(th='θ', th2='θ', al='α')))
Z('blt-cross-ang', drive(dict(D1='D_1', D2='D_2', C='C', th='θ', th2='θ'), True)); Z('blt-cross-len', drive(dict(D1='D_1', D2='D_2', C='C'), True, [('L', 'belt length')])); Z('blt-open-len', drive(dict(D1='D_1', D2='D_2', C='C'), tg=[('L', 'belt length')]))
Z('blt-diff', drive(dict(F1='F_1', F2='F_2', th='θ'), tg=[('F_c', 'centrifugal'), ('f', 'friction'), ('v', 'speed')])); Z('blt-fnet', drive(dict(F1='F_1', F2='F_2', th='s = rθ')))
Z('blt-fi-barth', drive(dict(F1='F_1', F2='F_2'), tg=[('F_i', 'tension at rest')])); Z('blt-fi-emp', drive(dict(F1='F_i', F2='F_i')))
Z('blt-power', drive(dict(F1='F_1', F2='F_2', N1='T , N'), tg=[('v', 'belt speed'), ('r', 'pulley radius')])); Z('blt-ratio', drive(dict(F1='F_1', F2='F_2', th='θ'), tg=[('f', 'friction'), ('F_c', 'centrifugal')])); Z('blt-x', drive(dict(F1='F_1', F2='F_2', th='θ'), tg=[('f', 'friction')]))
Z('blt-rubber', drive(dict(F1='F_1', F2='F_2', th='K_θ'), tg=[('b', 'width'), ('N_p', 'plies')])); Z('blt-slip', drive(dict(D1='D_1', D2='D_2', N1='N_1', N2='N_2')))
Z('blt-v-diff', drive(dict(F1='F_1', F2='F_2', th='θ'), tg=[('β', 'half groove'), ('F_c', 'centrifugal'), ('f', 'friction')])); Z('blt-v-lp', drive(dict(D1='D_1', D2='D_2'), tg=[('L_p', 'pitch length'), ('L_n', 'inside length')]))
Z('blt-v-adj', drive(dict(th='K_θ'), tg=[('K_L', 'length factor'), ('Rated HP', 'from table')])); Z('blt-v-hp', drive(dict(D1='D_1', v='V_m'), tg=[('a , c , e', 'section constants'), ('K_d', 'ratio')])); Z('blt-vel', drive(dict(D1='D', N1='N', v='v')))
def wrapF(tg=None):
    x, y, r = 330, 205, 96; s = pulley(x, y, r)+p(f'M90 {y-r}H{x}A{r} {r} 0 0 1 {x} {y+r}H90', O, w=6)
    s += ''.join(ar(*pol(x, y, r+6, a), *pol(x, y, r+42, a), R, w=2.6) for a in (-60, -30, 0, 30, 60))+lb(x+r+50, y+6, 'F_c', R, 'start')+ar(110, y-r-16, 200, y-r-16, G, w=3)+lb(155, y-r-26, 'v', G)
    return s+(tags(tg, 356) if tg else '')
Z('blt-fc-gen', wrapF([('m', 'mass per length')])); Z('blt-fc-en', wrapF([('b , t', 'width, thickness'), ('ρ', 'density')]))
Z('blt-stress', box3(230, 200, 120, 26, 150, PEACH)+dim(230, 350, 252, 'b', G)+vdim(214, 200, 226, 't', K, -1)+ar(290, 214, 226, 292, R, w=3.4)*0+ar(440, 150, 500, 114, R, w=3.4)+lb(510, 112, 'F_1', R, 'start')+tag(430, 290, 'S_b', 'belt stress'))
Z('chn-c-est', drive(dict(D1='D_1', D2='D_2', C='C'), chain=True, tg=[('p', 'pitch')])); Z('chn-c-exact', drive(dict(C='C', n1='T_1', n2='T_2'), chain=True, tg=[('L_p', 'length in pitches'), ('p', 'pitch')])); Z('chn-len', drive(dict(C='C_p', n1='T_1', n2='T_2'), chain=True, tg=[('L_p', 'length in pitches')]))
Z('chn-vel', drive(dict(D1='D', N1='N', v='v'), chain=True, tg=[('T', 'teeth'), ('p', 'pitch')])); Z('chn-vr', drive(dict(D1='D_1', D2='D_2', N1='T_1 , N_1', N2='T_2 , N_2'), chain=True, x1=190, x2=400))

# ------------------------------------------------ shafts
def two(mid=''):
    return ci(160, 200, 78, H)+dim(82, 238, 312, 'D', R)+dash('M82 200V318M238 200V318')+ci(390, 200, 94, H)+ci(390, 200, 62, W)+dim(296, 484, 326, 'D_o', K)+dash('M296 200V332M484 200V332')+dim(328, 452, 200, '', G)+lb(390, 190, 'D_i', G)+mid
Z('shf-eq-str', two(lb(267, 210, '=', K, z=30))); Z('shf-halfwt-di shf-halfwt-do', two(lb(267, 208, '½ W', M, z=16))); Z('shf-wt-saved', two(ar(248, 200, 288, 200, O, w=3)))
def shf(lab, hollow=False, tg=None, ex=''): return shaft(lab, hollow, tg)+ex
disc = lambda x, l, c, on, y: ln(x-80, y, x+80, y, K, 5)+''.join(rc(x+d-8, y-34, 16, 68, H if d < 0 else SAGE) for d in on)+''.join(poly([(x+e, y+4), (x+e-10, y+22), (x+e+10, y+22)], WELL) for e in (-80, 80))+lb(x, y+58, l, c)
Z('shf-dunkerley', disc(150, 'ω_1', R, (-30,), 130)+disc(400, 'ω_2', G, (30,), 130)+disc(275, 'ω_c', O, (-30, 30), 280)+lb(275, 136, '+', K, z=24))
Z('shf-me', shf(dict(M='M', T='T'), tg=[('M_e', 'equivalent moment')])); Z('shf-heavy-shear', shf(dict(D='D'), ex=ar(340, 96, 340, 156, R, w=3.4)+lb(354, 116, 'V', R, 'start')+tag(250, 330, 'τ_{max}', 'allowable')))
Z('shf-mh-008-t-en shf-mh-008-t-si', shf(dict(D='D', T='T'), tg=[('0.08°', 'twist per foot')])); Z('shf-mh-20d-t', shf(dict(D='D', T='T', L='20D'), tg=[('1°', 'twist in 20D')]))
shP = lambda tg: shf(dict(D='D', T='N'), tg=[('P', 'power')]+tg)
Z('shf-mh-008-p-en shf-mh-008-p-si', shP([('0.08°', 'per foot')])); Z('shf-mh-20d-p', shP([('1°', 'in 20D')]))
Z('shf-twist-deg-s', shf(dict(D='D', T='T', L='L', th='θ'), tg=[('G', 'rigidity')])); Z('shf-twist-deg-h', shf(dict(D='D_o', Di='D_i', T='T', L='L', th='θ'), True, [('G', 'rigidity')])); Z('str-angle-twist', shf(dict(T='T', L='L', th='θ'), tg=[('J', 'polar inertia'), ('G', 'rigidity')]))
Z('str-shaft-power', shf(dict(T='T , N'), tg=[('P', 'power')])); Z('str-torsion-general', shf(dict(T='T', tau='τ'), tg=[('J', 'polar inertia')], ex=vdim(416, 160, 200, 'c', K)+dash('M380 160H424M380 200H424'))); Z('str-torsion-hollow', shf(dict(D='D', Di='d', T='T', tau='τ'), True))

# ------------------------------------------------ keys and splines
def key(lab, tg=None, kind='sq', slot=False):
    x, y, r = 210, 215, 92; bw, th = 46, {'sq': 46, 'rect': 30, 'saddle': 18, 'wood': 32}[kind]
    top = y-r-th/2 if kind != 'saddle' else y-r-th+3
    s = ci(x, y, r, WELL)
    if slot: yb = y-math.sqrt(r*r-23*23); s += p(f'M{x-23} {yb:.1f}V{y-r+26}H{x+23}V{yb:.1f}', K, W)+ln(x-22, yb, x+22, yb, W, 3); top = yb; th = y-r+26-yb
    elif kind == 'saddle': yb = y-math.sqrt(r*r-23*23); s += p(f'M{x-23} {yb:.1f}V{top}H{x+23}V{yb:.1f}A{r} {r} 0 0 0 {x-23} {yb:.1f}Z', K, H)
    elif kind == 'wood': s += p(f'M{x-23} {y-r-10}H{x+23}V{y-r+2}A24 28 0 0 1 {x-23} {y-r+2}Z', K, W)+p(f'M{x-23} {y-r-10}H{x+23}V{y-r+2}A24 28 0 0 1 {x-23} {y-r+2}Z', K, H); top = y-r-10
    else: s += rc(x-bw/2, top, bw, th, W, 'none')+rc(x-bw/2, top, bw, th, H, K, 0, 1.5)
    if 'D' in lab: s += dim(x-r, x+r, 336, lab['D'], K)+dash(f'M{x-r} {y}V342M{x+r} {y}V342')
    if 'b' in lab: s += dim(x-23, x+23, top-14, lab['b'], G, off=-10)
    if 't' in lab: s += vdim(x+62, top, top+th, lab['t'], O)+dash(f'M{x+23} {top:.1f}H{x+70}M{x+23} {top+th:.1f}H{x+70}')
    if 'L' in lab: s += box3(370, 180, 40, 40 if kind != 'rect' else 26, 90, H)+ar(418, 224, 506, 171, K, True, 1.5)+lb(476, 220, lab['L'], K, 'start')
    if 'T' in lab: s += arc_ar(x, y, 50, 200, 330, R)+lb(x, y+16, lab['T'], R)
    return s+(tags(tg, 382) if tg else '')
Z('key-len-std key-same-mat', key(dict(D='D', L='L'))); Z('key-rect-t', key(dict(D='D', t='t'), kind='rect')); Z('key-saddle-t', key(dict(D='D', t='t'), kind='saddle')); Z('key-saddle-bl', key(dict(D='D', b='b', L='L'), kind='saddle')); Z('key-woodruff-b', key(dict(D='D', b='b'), kind='wood')); Z('key-wood-tl', key(dict(D='D', t='t'), kind='wood')+tag(440, 230, 'L', 'key length'))
Z('key-same-w', key(dict(D='D', b='w', t='h'))); Z('key-moore', key(dict(D='D', b='b', t='h'), slot=True)); Z('key-shaft-75', key({}, slot=True)+leader(380, 270, 262, 250, 'S_{s,shaft}', 'start', R, 18)+rc(380, 140, 46, 46, H)+lb(436, 170, 'S_{s,key}', G, 'start'))
gib = lambda lab: rc(90, 210, 330, 104, WELL)+poly([(130, 184), (380, 172), (380, 210), (130, 210)], H)+rc(130, 210, 250, 18, W)+rc(130, 210, 250, 18, H)+poly([(380, 142), (420, 142), (420, 210), (380, 210)], H)+poly([(130, 210), (380, 210), (380, 228), (130, 228)], H, 'none', 0)*0+cl(70, 262, 428, 262)+vdim(440, 210, 314, 'D', K)*(1 if 'D' in lab else 0)+(vdim(110, 184, 228, 't', O, -1)+dash('M104 184H130M104 228H130') if 't' in lab else '')+(vdim(446, 142, 228, 'h', R)+dash('M420 142H452M380 228H452') if 'h' in lab else '')
Z('key-gib-h', gib('th')); Z('key-gib-tb', gib('tD')+box3(490, 184, 1, 1, 1)*0+tag(255, 346, 'b', 'width across'))
Z('key-fric', rc(120, 120, 320, 56, WELL)+rc(120, 224, 320, 56, WELL)+rc(150, 176, 250, 48, H)+''.join(ar(x, 132, x, 172, R, w=2.6)+ar(x, 268, x, 228, R, w=2.6) for x in (190, 275, 360))+lb(275, 112, 'F', R)+lb(275, 304, 'F', R)+ar(230, 190, 170, 190, O, w=3)+ar(230, 212, 170, 212, O, w=3)+lb(240, 207, 'F_f', O, 'start')+ar(404, 200, 480, 200, K, w=3)+tag(275, 350, 'f', 'friction'))
Z('key-pulley-force', ci(240, 210, 122, WELL)+ci(240, 210, 40, W)+rc(230, 162, 20, 20, H)+ar(362, 210, 362, 104, R, w=3.4)+lb(376, 118, 'F_p', R, 'start')+ar(240, 210, 360, 210, K, w=2)+lb(326, 232, 'R_p', K)+ar(252, 172, 302, 172, G, w=3)+lb(310, 168, 'F', G, 'start')+ar(240, 210, 240, 172, O, w=2)+lb(228, 212, 'R_s', O, 'end'))
def spl(lab, tg=None):
    s = A2.spl([k for k in lab if k in ('D', 'd', 'h', 'Rm')]); x, y = 230, 205
    if 'w' in lab: s += dim(210, 250, 66, '', K)+dash('M210 102V60M250 102V60')+lb(264, 72, 'w', K, 'start')
    if 'F' in lab: s += ar(252, 114, 306, 114, R, w=3.2)+lb(330, 112, lab['F'], R, 'start') if 'h' not in lab else ar(208, 114, 154, 114, R, w=3.2)+lb(130, 112, lab['F'], R, 'end')
    if 'T' in lab: s += arc_ar(x, y, 46, 200, 330, R)+lb(x, y+30, 'T', R) if 'Rm' not in lab else arc_ar(x, y, 48, 150, 30, R)+lb(x, y+34, 'T', R)
    return s+''.join(tag(450, 180+i*46, a, b) for i, (a, b) in enumerate(tg or []))
Z('spl-ts', spl({'F': 'T_s', 'T': 1}, [('n_t', 'splines')])); Z('spl-sae-k', spl({'D': 1, 'T': 1}, [('L', 'length'), ('k', 'fit constant')])); Z('spl-shear', spl({'F': 'F', 'w': 1}, [('L', 'length'), ('n_t', 'splines')]))

# ------------------------------------------------ couplings and pins
def bpin(lab, tg=None):
    s = rc(130, 100, 100, 200, SAGE)+rc(262, 100, 44, 200, H)+rc(140, 166, 90, 68, SAND, K, 6)+rc(140, 184, 210, 32, STEEL)+rc(306, 172, 26, 56, STEEL)
    if 'l' in lab: s += dim(140, 230, 330, 'l', G)+dash('M140 234V336M230 300V336')
    if 'd2' in lab: s += vdim(104, 166, 234, 'd_2', K, -1)+dash('M98 166H140M98 234H140')
    if 'W' in lab: s += ar(185, 116, 185, 162, R, w=3.2)+lb(197, 132, lab['W'], R, 'start')
    if 'sh' in lab: s += ln(262, 184, 262, 216, R, 4)
    if 'x' in lab: s += dim(230, 262, 330, 'x', O)
    return s+(tags(tg, 386) if tg else '')
Z('cpl-bpin-wb', bpin(dict(l=1, d2=1, W='W_b'), [('P_b', 'bearing pressure')])); Z('cpl-bpin-smax cpl-bpin-ssmax', bpin(dict(W='W_b', sh=1), [('σ_b', 'bending'), ('S_s', 'shear')]))
def clamp(lab, tg=None):
    s = rc(60, 180, 440, 50, STEEL)+rc(170, 130, 220, 150, WELL)+rc(170, 180, 220, 50, red and STEEL)+cl(50, 205, 510, 205)
    if 'A' in lab: s += rrc(170, 180, 110, 50)+lb(225, 212, 'A', K)
    s += ln(280, 180, 280, 230, K, 1.5)+''.join(rc(x-7, 118, 14, 174, W)+rc(x-13, 110, 26, 10, STEEL)+rc(x-13, 290, 26, 10, STEEL) for x in ((195, 250, 310, 365) if 'F' in lab else ()))
    if 'F' in lab: s += ''.join(ar(x, 72, x, 106, R, w=2.6) for x in (195, 250))+lb(222, 64, 'F_b', R)+dim(170, 280, 328, 'n/2', G)
    if 'L' in lab: s += dim(170, 390, 312, 'L', K)
    if 'd' in lab: s += vdim(520, 180, 230, 'd', G)
    if 'Ff' in lab: s += ar(230, 160, 300, 160, O, w=3)*0+dot(330, 180, O, 5)+lb(330, 168, 'F_f', O)
    if 'T' in lab: s += p('M96 168C122 184 122 226 96 242', R, w=3, x='marker-end="url(#r)"')+lb(90, 158, 'T', R)
    return s+(tags(tg, 386) if tg else '')
Z('cpl-comp-a', clamp(['A', 'L', 'd'])); Z('cpl-comp-f', clamp(['F'], [('F', '= F_b × n/2')])); Z('cpl-comp-t', ci(230, 205, 118, WELL)+ci(230, 205, 78, STEEL)+dim(152, 308, 348, 'd', G)+dash('M152 205V354M308 205V354')+''.join(ar(*pol(230, 205, 78, a), *(lambda q, e: (q[0]+34*math.cos(rad(e)), q[1]+34*math.sin(rad(e))))(pol(230, 205, 78, a), a+90), O, w=3) for a in range(0, 360, 60))+lb(358, 250, 'F_f', O, 'start')+arc_ar(230, 205, 44, 330, 200, R)+lb(230, 212, 'T', R))
def muff(lab, tg=None):
    s = rc(60, 180, 440, 50, STEEL)+rc(160, 130, 240, 150, WELL)+rc(160, 168, 240, 24, H)+rc(160, 192, 240, 38, STEEL)+ln(280, 192, 280, 230, K, 1.5)+cl(50, 211, 510, 211)
    if 'L' in lab: s += dim(160, 400, 306, 'L', K)
    if 'd' in lab: s += vdim(516, 180, 230, 'd', G)
    if 'D' in lab: s += vdim(556, 130, 280, 'D', R)+dash('M400 130H564M400 280H564')
    if 'T' in lab: s += p('M96 168C122 184 122 226 96 242', R, w=3, x='marker-end="url(#r)"')+lb(90, 158, lab['T'], R)
    return s+(tags(tg, 360) if tg else '')
Z('cpl-muff-len', muff(dict(L=1, d=1))); Z('cpl-muff-ss', muff(dict(D=1, d=1, T='T'), [('S_s', 'shear in the muff')])); Z('cpl-muff-ts', muff(dict(L=1, d=1, T='T'), [('b', 'key width'), ('S_s', 'key shear')])); Z('cpl-power', muff(dict(T='T , N'), [('P', 'power')]))
def kn(lab, hl='', tg=None):
    """Knuckle joint: section on the left, face of the eye on the right."""
    y = 200; s = poly([(140, 128), (330, 128), (330, 166), (176, 166), (176, 234), (330, 234), (330, 272), (140, 272)], SAGE)+rc(60, 180, 80, 40, SAGE)+poly([(216, 168), (304, 168), (304, 182), (380, 182), (380, 218), (304, 218), (304, 232), (216, 232)], H)
    s += rc(240, 104, 40, 192, STEEL)+rc(228, 92, 64, 14, STEEL, K, 3)
    X_, r, q = 494, 58, 22; c = SAGE if 'fork' in hl else H; s += ci(X_, y, r, c)+ci(X_, y, q, STEEL)
    if hl in ('eye-c', ): s += rrc(240, 168, 8, 64)
    if hl in ('fork-c', ): s += rrc(272, 128, 8, 38)+rrc(272, 234, 8, 38)
    if hl in ('eye-t', 'fork-t'): s += rrc(X_-4, y-r, 8, r-q)+rrc(X_-4, y+q, 8, r-q)
    if hl in ('tear-eye', 'tear-fork'): k = math.sqrt(r*r-q*q); sg = -1 if hl == 'tear-eye' else 1; x0 = min(X_, X_+sg*k); s += rrc(x0, y-q-4, k, 8)+rrc(x0, y+q-4, k, 8)
    if hl == 'shear': s += rrc(240, 163, 40, 8)+rrc(240, 229, 40, 8)
    if hl == 'rod': s += rrc(68, 180, 8, 40)
    s += ar(58, y, 22, y, R, w=3.4)+lb(38, y-14, 'F', R)+ar(380, y, 404, y, R, w=3.4)
    if 'b' in lab: s += vdim(200, 168, 232, 'b', G, -1, off=8)
    if 'a' in lab: s += vdim(346, 128, 166, 'a', G)+vdim(346, 234, 272, 'a', G)
    if 'd' in lab: s += dim(240, 280, 318, 'd', K)
    if 'df' in lab: s += dim(X_-q, X_+q, y, '', K)+lb(X_, y-6, 'd', K, z=16)
    if 'do' in lab: s += dim(X_-r, X_+r, 286, 'd_o', K)+dash(f'M{X_-r} {y}V292M{X_+r} {y}V292')
    if 'D' in lab: s += vdim(98, 180, 220, 'D', K, off=9)
    return s+(tags(tg, 366) if tg else '')
Z('pin-kn-rod', kn('D', 'rod')); Z('pin-kn-shear', kn('d', 'shear')); Z('pin-kn-eye-c', kn(['d', 'b'], 'eye-c')); Z('pin-kn-fork-c', kn(['d', 'a'], 'fork-c')); Z('pin-kn-eye-t', kn(['b', 'df', 'do'], 'eye-t')); Z('pin-kn-fork-t', kn(['a', 'df', 'do'], 'fork-t')); Z('pin-kn-tear-eye', kn(['b', 'df', 'do'], 'tear-eye')); Z('pin-kn-tear-fork', kn(['a', 'df', 'do'], 'tear-fork'))
Z('pin-taper-s pin-taper-t', rc(60, 170, 420, 70, STEEL)+rc(180, 120, 160, 170, WELL)+rc(180, 170, 160, 70, STEEL)+poly([(246, 104), (274, 104), (270, 306), (250, 306)], H)+ln(248, 170, 273, 170, R, 4)+ln(249, 240, 271, 240, R, 4)+vdim(470, 170, 240, 'D', K)+dim(247, 273, 88, 'd', G, off=-10)+p('M104 158C130 178 130 232 104 252', R, w=3, x='marker-end="url(#r)"')+lb(98, 148, 'T', R)+tag(260, 346, 'S', 'pin shear stress'))

# ------------------------------------------------ bearings
def jb(lab, tg=None):
    x, y = 180, 200; s = ci(x, y, 92, WELL)+ci(x, y, 66, BLUE)+ci(x, y+4, 56, STEEL)
    s += rc(350, 134, 130, 38, WELL)+rc(350, 228, 130, 38, WELL)+rc(350, 172, 130, 56, BLUE)+rc(316, 176, 198, 48, STEEL)
    if 'F' in lab: s += ar(x, 60, x, 142, R, w=3.4)+lb(x+14, 84, 'F', R, 'start')+ar(415, 88, 415, 130, R, w=3)
    if 'N' in lab: s += arc_ar(x, y+4, 36, 150, 340, O)+lb(x, y+16, lab['N'], O)
    if 'T' in lab: s += arc_ar(x, y+4, 36, 340, 150, O)+lb(x, y+16, lab['T'], O)
    if 'L' in lab: s += dim(350, 480, 292, lab['L'], G)
    if 'd' in lab: s += vdim(524, 176, 224, lab['d'], K)
    if 'r' in lab: s += ar(x, y+4, *pol(x, y+4, 56, 35), K, w=2)+lb(x+14, y+36, 'r', K)+leader(x-108, y+110, x-43, y+44, 'C_r', 'end', G, 18)
    if 'v' in lab: s += ar(x+56, y+4, x+56, y-56, G, w=3)+lb(x+66, y-46, 'v', G, 'start')
    return s+(tags(tg, 356) if tg else '')
MU = ('μ', 'oil viscosity')
Z('brg-bm', jb(dict(N='N', F=1, L='L', d='d'), [MU, ('P', '= F/Ld')])); Z('brg-press', jb(dict(F=1, L='L', d='d'))); Z('brg-hd-btu', jb(dict(L='L', d='D'), [('C_h', 'heat coefficient')])); Z('brg-hd-mckee', jb(dict(L='L', d='D'), [('Δt', 'above air'), ('k', 'housing')]))
Z('brg-petroff-f', jb(dict(N='N', r=1), [MU, ('P', '= F/Ld')])); Z('brg-sommerfeld', jb(dict(N='N', r=1), [MU, ('P', '= F/Ld')])); Z('brg-hg', jb(dict(F=1, N='N', d='D', v=1), [('f', 'friction')])); Z('brg-petroff-t', jb(dict(F=1, T='T', d='d'), [('f', 'friction')]))
Z('clt-start-rpm', wheel(dict(w='ΔN', Rm='R'), [('w', 'weight'), ('t', 'time')])); Z('clt-temp', A2.disk([], [('H', 'heat in'), ('w', 'weight'), ('C_p', 'specific heat')])); Z('clt-heat', A2.disk(['T'], [('ΔE', 'energy lost')])); 

# ------------------------------------------------ band brakes
def bband(kind, lab, tg=None):
    x, y, r = 230, 165, 80; yl = 300; s = ci(x, y, r, WELL)+ci(x, y, 12, W)+p(f'M{x-r-3} {yl-6}V{y}A{r+3} {r+3} 0 0 1 {x+r+3} {y}V{yl-6}', O, w=6)
    if kind == 'none': s = ci(x, y, r, WELL)+ci(x, y, 12, W)+p(f'M{x-r-3} {yl}V{y}A{r+3} {r+3} 0 0 1 {x+r+3} {y}V{yl}', O, w=6)
    l, rr = x-r-3, x+r+3; px = {'simple': l, 'diff': 215, 'none': None}[kind]
    if px:
        s += rc(l-14, yl-7, 510-l+14, 14, STEEL)+poly([(px, yl+7), (px-13, yl+30), (px+13, yl+30)], WELL)+dot(px, yl, K, 4)+dot(l, yl, K, 3)+dot(rr, yl, K, 3)+ar(500, yl-66, 500, yl-10, G, w=3.4)+lb(488, yl-48, lab.get('FB', 'F_B'), G, 'end')
        yd = 352; s += (dim(px, rr, yd, lab['r'], K, off=-8) if 'r' in lab else '')+(dim(l, px, yd, lab['l'], K, off=-8) if 'l' in lab else '')+(dim(px, 500, 384, 'L', K, off=-8) if 'L' in lab else '')
    for side, k in ((l, 'FL'), (rr, 'FR')):
        if k in lab: c = R if lab[k] == 'F_1' else G; o = -14 if k == 'FL' else 14; s += ar(side+o, 214, side+o, 272, c, w=3)+lb(side+o*1.8, 248, lab[k], c, 'end' if o < 0 else 'start')
    if 'cw' in lab: s += arc_ar(x, y, 46, 215, 325, R)
    if 'ccw' in lab: s += arc_ar(x, y, 46, 325, 215, R)
    if 'T' in lab: s += lb(x, y-20, 'T', R)
    if 'D' in lab: s += dim(x-r, x+r, y+40, 'D', K, off=-8) if False else ar(x-r, y, x+r, y, K, True, 1.5)+lb(x+42, y-8, 'D', K)
    if 'th' in lab: s += arc_ar(x, y, r+20, 180, 360, O, 2.2, True)+lb(x, y-r-30, 'θ', O)
    return s+(tags(tg, 384) if tg else '')
Z('brk-band-fb', bband('simple', dict(FL='F_1', FR='F_2', cw=1, r='a', L=1))); Z('brk-diff-ccw', bband('diff', dict(FL='F_2', FR='F_1', ccw=1, r='b', l='a', L=1))); Z('brk-diff-cw', bband('diff', dict(FL='F_1', FR='F_2', cw=1, r='b', l='a', L=1))); Z('brk-diff-lock', bband('diff', dict(FL='F_2', FR='F_1', ccw=1, FB='F_B ≤ 0')))
Z('brk-band-ratio', bband('none', dict(FL='F_2', FR='F_1', ccw=1, th=1), [('f', 'friction')])); Z('brk-band-t', bband('none', dict(FL='F_2', FR='F_1', ccw=1, T=1, D=1))); Z('brk-band-st', bband('none', dict(FL='F_2', FR='F_1', ccw=1))+rc(430, 150, 50, 14, PEACH)*0+box3(420, 190, 60, 14, 40, PEACH)+dim(420, 480, 228, 'b', K)+vdim(406, 190, 204, 't', K, -1))
Z('brk-ek-rot', wheel(dict(w='ω_1 → ω_2'), [('I', 'mass inertia')])); Z('brk-hd', ci(270, 200, 78, H)+ci(270, 200, 22, WELL)+''.join(ar(*pol(270, 200, 84, a), *pol(270, 200, 122, a), R, w=2.6) for a in range(0, 360, 45))+lb(270, 166, 't_2', R)+lb(420, 130, 't_1', WL)+leader(430, 258, 343, 228, 'A_r', 'start', G, 18)+tag(270, 356, 'h', 'transfer coefficient'))
Z('brk-hg-rate', ci(230, 210, 100, WELL)+ci(230, 210, 14, W)+p('M333 170A110 110 0 0 1 333 250L366 262A145 145 0 0 0 366 158Z', K, H)+ar(440, 210, 376, 210, R, w=3.4)+lb(450, 216, 'P_N', R, 'start')+arc_ar(230, 210, 114, -120, -50, G, 3)+lb(230, 84, 'v', G)+leader(400, 130, 350, 172, 'A', 'start', O, 18)+tag(250, 360, 'f', 'friction'))
