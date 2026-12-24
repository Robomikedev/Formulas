"""Machine Design repairs, part 3: strength, columns, mechanics, mechanisms, failure, materials, machine shop."""
from cs_zfix2 import *
from cs_zfix2 import Z, _solo, pol, al, red, rrc, rad, thin, tri, thrd, drive, hoist
if _solo and 'cs_zfix' not in sys.argv: cs.REDRAW.clear()

# ------------------------------------------------ bending and stress
def bend(kind, lab, tg=None):
    y = 200; s = rc(90, y-34, 220, 68, H)+cl(70, y, 330, y)+p(f'M78 {y+46}C44 {y+30} 44 {y-30} 78 {y-46}', O, w=3, x='marker-end="url(#o)"')+p(f'M322 {y+46}C356 {y+30} 356 {y-30} 322 {y-46}', O, w=3, x='marker-end="url(#o)"')+lb(40, y+6, 'M', O, 'end')
    x = 440
    if kind == 'rect': s += rc(x-28, y-50, 56, 100, H)+dim(x-28, x+28, y+72, 'b', G)+vdim(x+52, y-50, y+50, 'h', R)+cl(x-44, y, x+40, y)
    if kind in ('solid', 'hollow'): s += ci(x, y, 54, H)+(ci(x, y, 32, W)+dim(x-32, x+32, y, '', G)+lb(x, y-8, 'd', G) if kind == 'hollow' else '')+dim(x-54, x+54, y+78, 'D', K)+dash(f'M{x-54} {y}V{y+84}M{x+54} {y}V{y+84}')
    if kind == 'c':
        s += ln(200, y-34, 200, y+34, K, 1)+poly([(200, y), (200, y-34), (152, y-34)], SAGE)+poly([(200, y), (200, y+34), (248, y+34)], PEACH)+''.join(ar(200, y-34*k, 200-48*k, y-34*k, G, w=1.8)+ar(200, y+34*k, 200+48*k, y+34*k, R, w=1.8) for k in (1, .6))
        s += lb(262, y-14, 'σ', R, 'start')*0+lb(228, y+58, 'σ', R)+lb(172, y-44, 'σ', G)+vdim(390, y-34, y, 'c', K)+dash(f'M310 {y-34}H398M330 {y}H398')+tag(200, 320, 'I', 'inertia of the section')
    return s+(tags(tg, 346) if tg else '')
Z('str-bending-rect', bend('rect', '')); Z('str-bending-solid', bend('solid', '')); Z('str-bending-hollow', bend('hollow', '')); Z('str-flexure', bend('c', ''))
Z('str-normal-stress', A1.rod(dict(F='P', A='A'))+lb(60, 211, 'P', R)); Z('str-polar-hollow', section('ring', dict(D='D', d='d')))
def elem(lab, tg=None, rot_=False):
    x, y, h = 270, 205, 52; s = rc(x-h, y-h, 2*h, 2*h, H)
    if 'x' in lab: s += ar(x+h, y, x+h+62, y, R, w=3)+ar(x-h, y, x-h-62, y, R, w=3)+lb(x+h+72, y+6, lab['x'], R, 'start')
    if 'y' in lab: s += ar(x, y-h, x, y-h-52, G, w=3)+ar(x, y+h, x, y+h+52, G, w=3)+lb(x+12, y-h-36, lab['y'], G, 'start')
    if 't' in lab: s += ar(x-h+8, y-h-9, x+h-6, y-h-9, O, w=2.4)*0+ar(x+14, y-h-8, x+h, y-h-8, O, w=2.4)+ar(x-14, y+h+8, x-h, y+h+8, O, w=2.4)+ar(x+h+8, y-14, x+h+8, y-h, O, w=2.4)+ar(x-h-8, y+14, x-h-8, y+h, O, w=2.4)+lb(x+h+18, y-h-2, lab['t'], O, 'start')
    if rot_: a = 24; s += thin(poly([pol(x, y, h*1.414, k*90+45-a) for k in range(4)], 'none', K, 1.6))+dash(f'M{x} {y}H{x+h}')+ln(x, y, *pol(x, y, 92, -a), K, 1.6)+adim(x, y, 34, -a, 0, '', K)+lb(x+18, y+22, 'θ_p', K)
    return s+(tags(tg, 356) if tg else '')
XY = dict(x='σ_x', y='σ_y', t='τ_{xy}')
Z('fail-principal', elem(XY, [('σ_1 , σ_2', 'largest, smallest')])); Z('fail-vm-comp', elem(XY, [('σ_e', 'one equal stress')])); Z('fail-vm-princ', elem(dict(x='σ_1', y='σ_2'), [('σ_e', 'one equal stress')])); Z('str-principal-angle', elem(XY, rot_=True))
Z('str-shear-def', ground(140, 400, 300)+thin(poly([(170, 160), (350, 160), (350, 300), (170, 300)], 'none', M, 1.2))+poly([(170, 300), (350, 300), (396, 160), (216, 160)], H)+ln(216, 160, 396, 160, G, 4)+lb(306, 182, 'A', G)+ar(216, 128, 306, 128, R, w=3.4)+lb(260, 116, 'F', R)+dim(350, 396, 142, '', O)+lb(374, 130, 'δ', O)+vdim(140, 160, 300, 'L', K, -1)+dash('M132 160H216')+tag(460, 240, 'G', 'rigidity'))
eg = lambda hi: thin(rc(90, 170, 130, 70, 'none', M, 0, 1.2))+rc(74, 178, 162, 54, H)+ar(74, 205, 34, 205, R, w=3)+ar(236, 205, 276, 205, R, w=3)+lb(155, 212, 'E', R, z=22)+lb(155, 160, 'ν', O)+thin(rc(360, 160, 90, 90, 'none', M, 0, 1.2))+poly([(360, 250), (450, 250), (476, 160), (386, 160)], SAGE)+ar(390, 146, 470, 146, G, w=3)+ar(446, 264, 366, 264, G, w=3)+lb(418, 212, 'G', G, z=22)
Z('str-shear-modulus str-poisson-eg', eg(0)); Z('str-thermal-lin', wallv(100, 150, 260)+rc(100, 175, 270, 60, H)+thin(rc(370, 175, 60, 60, PEACH, R, 0, 1.3))+dim(100, 370, 268, 'L', K)+dim(370, 430, 158, 'δ', R, off=-10)+tags([('α_T', 'expansion coefficient'), ('T_1 → T_2', 'heated')], 336))

# ------------------------------------------------ columns
def colsec(tg=None, c=False):
    xl, xe, y1, y2, dl = 190, 218, 110, 310, 46; b = lambda k: ' '.join(f'{xe+dl*math.sin(math.pi*i/30)+k:.1f} {y1+(y2-y1)*i/30:.1f}' for i in range(31))
    A_ = [(xe+dl*math.sin(math.pi*i/30)-6, y1+(y2-y1)*i/30) for i in range(31)]; B_ = [(a+12, b_) for a, b_ in A_][::-1]
    s = poly(A_+B_, H)+rc(xl-14, y1-10, xe-xl+26, 10, STEEL)+rc(xl-14, y2, xe-xl+26, 10, STEEL)+dash(f'M{xl} {y1}V{y2}', R)+dash(f'M{xe} {y1}V{y2}')+ar(xl, y1-58, xl, y1-12, R, w=3.2)+ar(xl, y2+58, xl, y2+12, R, w=3.2)+lb(xl-12, y1-36, 'F', R, 'end')
    s += dim(xl, xe, y1+34, '', G)+lb(xl-8, y1+40, 'e', G, 'end')+dim(xe, xe+dl, 210, '', O)+lb(xe+dl+14, 216, 'δ_{max}', O, 'start')+vdim(130, y1, y2, 'L', K, -1)
    if c: s += ci(430, 180, 48, H)+cl(430, 118, 430, 242)+dim(430, 478, 180, '', K)+lb(454, 172, 'c', K)+lb(404, 208, 'A', G)
    return s+(''.join(tag(440, 286+i*42, a, b_) for i, (a, b_) in enumerate(tg)) if tg else '')
Z('str-col-secant-def', colsec([('E , I', 'stiffness')])); Z('str-col-secant-stress', colsec([('k', 'radius of gyration'), ('E', 'modulus')], True))
def cfix():
    x, y1, y2 = 260, 90, 330; f = lambda u: 46*(1-math.cos(2*math.pi*u))/2; s = poly([(x+f(i/40)-6, y1+(y2-y1)*i/40) for i in range(41)]+[(x+f(i/40)+6, y1+(y2-y1)*i/40) for i in range(40, -1, -1)], H)+ground(210, 310, y2)+rc(210, y1-12, 100, 12, STEEL)
    for u in (.25, .75): s += dot(x+f(u), y1+(y2-y1)*u, R, 5)
    return s+vdim(170, y1, y2, 'L', K, -1)+vdim(370, y1+60, y1+180, 'L_e', R)+dash(f'M{x+23} {y1+60}H378M{x+23} {y1+180}H378', R)+tag(460, 330, 'K', 'end factor')
Z('str-col-eff-len', cfix()); Z('str-col-eq-stress', column(dict(P='F'), [('α', 'column factor')], sec='')+ci(390, 210, 48, H)+lb(390, 216, 'A', G)); Z('str-col-fs', column(dict(P='F'), [('F_c', 'buckling load'), ('S_y', 'yield')], sec=''))
gy = lambda shape, k, r_: shape+cl(150, 205, 410, 205)+dash(f'M160 {205-r_}H400M160 {205+r_}H400', O)+vdim(180, 205-r_, 205, k, O, -1)
Z('str-col-gyr-circ', gy(ci(280, 205, 96, H), 'k', 48)+dim(184, 376, 330, 'D', K)+dash('M184 205V336M376 205V336')); Z('str-col-gyr-rect', gy(rc(210, 140, 140, 130, H), 'k', 37.5)+vdim(424, 140, 270, 'h', G)+dash('M350 140H432M350 270H432')); Z('str-col-gyration', gy(p('M210 130H350V160H296V250H350V280H210V250H264V160H210Z', K, H), 'k', 52)+lb(280, 236, 'A', G)+lb(420, 211, 'I', K, 'start'))

# ------------------------------------------------ mechanics
Z('mech-friction', ground(130, 430, 280)+rc(210, 196, 140, 84, H)+ar(290, 238, 290, 344, R, w=3)+lb(302, 338, 'W', R, 'start')+ar(270, 280, 270, 150, G, w=3)+lb(258, 164, 'N', G, 'end')+ar(130, 226, 206, 226, K, w=3)+ar(350, 276, 276, 276, O, w=3.2)*0+ar(420, 270, 354, 270, O, w=3.2)+lb(430, 262, 'F_f', O, 'start')+tag(430, 340, 'μ', 'friction'))
def incl():
    a = 24; s = poly([(100, 320), (440, 320), (440, 320-340*math.tan(rad(a)))], WELL)+adim(100, 320, 80, -a, 0, 'θ', O, 100); cx, cy = 290, 320-190*math.tan(rad(a)); c_, s_ = math.cos(rad(a)), math.sin(rad(a))
    s += g(rc(-40, -50, 80, 50, H), f'translate({cx} {cy:.1f}) rotate({-a})'); mx, my = cx-25*s_, cy-25*c_
    return s+ar(mx, my, mx, my+92, R, w=3)+lb(mx+10, my+88, 'W', R, 'start')+ar(cx, cy, cx-112*s_, cy-112*c_, G, w=3)+lb(cx-112*s_-10, cy-112*c_, 'N', G, 'end')+ar(cx+42*c_, cy-42*s_-4, cx+112*c_, cy-112*s_-4, O, w=3)+lb(cx+116*c_, cy-122*s_-6, 'F_f', O)
Z('mech-friction-angle', incl()); Z('mech-belt-friction', ci(280, 185, 78, WELL)+p('M196 330V185A84 84 0 0 1 364 185V330', O, w=6)+ar(182, 256, 182, 326, G, w=3)+lb(170, 300, 'T_2', G, 'end')+ar(378, 256, 378, 326, R, w=3)+lb(390, 300, 'T_1', R, 'start')+dash('M280 185H196M280 185H364')+arc_ar(280, 185, 46, 180, 360, K, 2.2, True)+lb(280, 168, 'β', K)+tag(280, 366, 'μ', 'friction'))
def sinlaw():
    A_, B_, C_ = (120, 300), (330, 330), (440, 130); mid = lambda a, b, dx, dy: ((a[0]+b[0])/2+dx, (a[1]+b[1])/2+dy); an = lambda a, b: math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); s = ar(*A_, *B_, G, w=3)+ar(*B_, *C_, O, w=3)+ar(*A_, *C_, R, w=3.4)
    s += lb(*mid(A_, B_, 0, 28), 'F_1', G)+lb(*mid(B_, C_, 16, 14), 'F_2', O, 'start')+lb(*mid(A_, C_, -12, -8), 'R', R, 'end')
    s += adim(*A_, 56, an(A_, C_), an(A_, B_), 'α', K, 76)+adim(*B_, 34, an(B_, A_)-360 if an(B_, A_) > 0 else an(B_, A_), an(B_, C_), 'θ', K, 54)+adim(*C_, 44, an(C_, B_), an(C_, A_), 'δ', K, 62); return s
Z('mech-res-sin', sinlaw()); Z('mech-res-angle', tri('F_1', 'F_2', 'R', 'θ', force=True))
def coll():
    s = ''
    for y, l1, l2, v1, v2, a, b in ((135, 'm_1', 'm_2', 'v_1', 'v_2', 62, 34), (285, 'm_1', 'm_2', "v_1'", "v_2'", 34, 62)):
        x1, x2 = (190, 350) if y < 200 else (230, 340); s += ln(120, y+28, 450, y+28, M, 1.2)+ci(x1, y, 27, H)+lb(x1, y+6, l1, K, z=16)+ci(x2, y, 27, SAGE)+lb(x2, y+6, l2, K, z=16)+ar(x1-10, y-40, x1-10+a, y-40, R, w=3)+lb(x1-10+a/2, y-50, v1, R)+ar(x2-10, y-40, x2-10+b, y-40, G, w=3)+lb(x2-10+b/2, y-50, v2, G)
    return s+sm(104, 140, 'before', M, 'end')+sm(104, 290, 'after', M, 'end')
Z('mech-restitution mech-momentum', coll())
def whirl(k):
    x, y, r = 250, 215, 104; q = pol(x, y, r, -35); u = pol(x, y, r+82, -35); s = thin(ci(x, y, r, 'none', M, 1.2))+dot(x, y, K, 5)+ln(x, y, *q, K, 2)+lb((x+q[0])/2-6, (y+q[1])/2-10, 'r', K, 'end')+ci(*q, 20, W)+ci(*q, 20, H)+lb(q[0], q[1]+6, 'W', K, z=16)
    if k == 'cf': return s+ar(*pol(x, y, r+20, -35), *u, R, w=3.4)+lb(u[0]+10, u[1], 'CF', R, 'start')+arc_ar(x, y, 40, 30, 150, O)+lb(x, y+64, 'ω', O)
    e = (q[0]-76*math.sin(rad(35)), q[1]-76*math.cos(rad(35))); b = (q[0]-20*math.sin(rad(35)), q[1]-20*math.cos(rad(35))); return s+ar(*b, *e, R, w=3.4)+lb(e[0]-10, e[1]-4, 'T', R, 'end')+arc_ar(x, y, 40, 150, 30, O)+lb(x, y+64, 'α', O)
Z('mech-cf', whirl('cf')); Z('mech-tangential-f', whirl('t'))
Z('mech-parallel-axis', rc(200, 110, 150, 90, H)+cl(140, 155, 420, 155, G)+dot(275, 155, G, 5)+lb(430, 161, 'I_g', G, 'start')+lb(230, 138, 'A', K)+cl(140, 290, 420, 290, R)+lb(430, 296, 'I', R, 'start')+vdim(275, 155, 290, 'd', K))
def proj(k):
    P_ = PL(0, 10, 0, 5, 80, 480, 110, 310); s = A1.projc('')
    if k == 'h': return s+vdim(P_.X(5), P_.Y(3.6), P_.Y(0), 'h', R)
    if k == 'R': return s+dim(P_.X(0), P_.X(10), 344, 'R', R)
    X_ = 7; return s+P_.pt(X_, 3.6*(1-((X_-5)/5)**2), '', R)+dash(f'M{P_.X(X_)} {P_.Y(3.6*(1-.16))}V344')+dim(P_.X(0), P_.X(X_), 344, 'x', R)+lb(P_.X(X_)+14, P_.Y(3.02)-4, 'at time t', M, 'start', 15)
Z('mech-proj-hmax', proj('h')); Z('mech-proj-range', proj('R')); Z('mech-proj-x', proj('x'))
Z('mech-vert-time', ground(130, 430, 330)+p('M240 312V110A20 20 0 0 1 280 110V304', M, w=1.6, x='stroke-dasharray="6 4" marker-end="url(#k)"')+ci(240, 315, 13, H)+ar(214, 312, 214, 236, R, w=3.2)+lb(202, 270, 'v_1', R, 'end')+ci(260, 92, 13, SAGE)+ar(400, 160, 400, 240, O, w=3)+lb(412, 206, 'g', O, 'start')+tag(342, 260, 't', 'up + down')); Z('mech-vert-s', A1.vert('v')+tag(400, 290, 't', 'time'))
def rotn(lab):
    x, y, r = 250, 205, 100; a1, a2 = 0, -75; s = ci(x, y, r, H)+ln(x, y, *pol(x, y, r, a1), K, 2)+ln(x, y, *pol(x, y, r, a2), K, 2)+dot(x, y, K, 5)
    s += arc_ar(x, y, r+16, 24, -14, R, 3)+lb(x+r+30, y+6, 'ω_1', R, 'start')
    if 'w2' in lab: s += arc_ar(x, y, r+16, -64, -108, G, 3)+lb(x+20, y-r-26, 'ω_2', G, 'start')
    if 'th' in lab: s += adim(x, y, 46, a2, a1, 'θ', O, 66)
    s += arc_ar(x, y, r*.62, 170, 100, O, 2.4)+lb(*pol(x, y, 40, 135), 'α', O)
    return s+(tag(450, 290, 't', 'time') if 't' in lab else '')
Z('mech-rot-th', rotn(['th', 't'])); Z('mech-rot-w', rotn(['w2', 't'])); Z('mech-rot-w2', rotn(['w2', 'th']))
Z('mech-moi-circ', ci(270, 205, 92, H)+cl(140, 205, 400, 205, O)+cl(270, 90, 270, 320, G)+lb(410, 211, 'I_x', O, 'start')+lb(270, 80, 'I_y', G)+ar(270, 205, *pol(270, 205, 92, -40), R, w=2)+lb(296, 168, 'r', R, 'end')+dim(178, 362, 346, 'D', K)+dash('M178 205V352M362 205V352')); Z('mech-moi-rect', rc(205, 115, 130, 180, H)+cl(190, 205, 390, 205, O)+lb(400, 211, 'I_x', O, 'start')+dim(205, 335, 322, 'b', G)+vdim(170, 115, 295, 'h', R, -1))
def dpul():
    x, y = 280, 110; s = rc(200, 40, 160, 10, STEEL)+ln(x, 50, x, y, K, 4)+ci(x, y, 54, WELL)+ci(x, y, 36, SAND)+dot(x, y, K, 4); y2, r2 = 280, 45   # load pulley hangs between the big and the small radius
    s += ln(x+54, y, x+54, y2, O, 3)*0; xl, xr = x-54, x+36; cx, r2 = (xl+xr)/2, (xr-xl)/2; s += ln(xl, y, xl, y2, O, 3)+ln(xr, y, xr, y2, O, 3)+ci(cx, y2, r2, H)+p(f'M{xl} {y2}A{r2} {r2} 0 0 0 {xr} {y2}', O, w=3)+dot(cx, y2, K, 4)+ln(x+54, y, x+54, 230, O, 3)+ar(x+54, 230, x+54, 282, G, w=3.2)+lb(x+68, 270, 'F', G, 'start')+ar(cx, y2+r2, cx, y2+r2+46, R, w=3.4)+lb(cx+14, y2+r2+34, 'W', R, 'start')
    a, b = pol(x, y, 54, -150), pol(x, y, 36, -40); return s+ar(x, y, *a, K, w=2)+lb(a[0]-10, a[1]-6, 'R', K, 'end')+ar(x, y, *b, R, w=2)+leader(400, 70, (x+b[0])/2, (y+b[1])/2, 'r', 'start', R, 18)
Z('sm-diff-pulley', dpul()); Z('sm-eff', rc(200, 150, 160, 100, WELL, K, 10)+lb(280, 206, 'machine', M, z=16)+ar(80, 200, 194, 200, R, w=6)+lb(130, 180, 'W_i', R)+ar(364, 200, 470, 200, G, w=4)+lb(416, 180, 'W_o', G)+ar(280, 254, 280, 306, M, w=2.4)+sm(280, 326, 'friction loss', M))

# ------------------------------------------------ cams
def camp(kind, der, half=None):
    """Motion plots over the rise. der: r | a."""
    pi = math.pi
    if der == 'a':
        P_ = PL(0, 10.4, -5, 5, b=325); a = 3.2; f = {'par': lambda x: a if x <= 5 else -a, 'harm': lambda x: a*math.cos(pi*x/10), 'cyc': lambda x: a*math.sin(2*pi*x/10)}[kind]; s = P_.ax('θ', 'R̈')
        if kind == 'par':
            for i, (u, v, k) in enumerate(((0, 5, a), (5, 10, -a))): on = half == i+1; c = R if on else M; s += (P_.fill(lambda x: k, u, v) if on else '')+P_.f(lambda x: k, u, v, c, 4 if on else 2)+dash(f'M{P_.X(v)} {P_.Y(0)}V{P_.Y(k)}', c)+(dash(f'M{P_.X(u)} {P_.Y(0)}V{P_.Y(k)}', c) if u else '')
            s += lb(P_.X(5)+8, P_.Y(0)+(22 if half == 1 else -10), 'θ_o/2', G, 'start', 16)
        else: s += P_.f(f, 0, 10)+(dash(f'M{P_.X(10)} {P_.Y(0)}V{P_.Y(f(10))}') if kind == 'harm' else '')
        return s+dash(f'M{P_.X(10)} {P_.Y(0)-6}v12', K)+lb(P_.X(10)-4, P_.Y(0)-12, 'θ_o', G, 'end', 16)
    P_ = PL(0, 10.4, 0, 10, b=315); L_ = 7.6; f = {'par': lambda x: L_*2*(x/10)**2 if x <= 5 else L_*(1-2*(1-x/10)**2), 'harm': lambda x: L_/2*(1-math.cos(pi*x/10)), 'cyc': lambda x: L_*(x/10-math.sin(2*pi*x/10)/(2*pi))}[kind]; s = P_.ax('θ', 'R')
    if kind == 'par': s += P_.f(f, 0, 5, R if half == 1 else M, 4 if half == 1 else 2)+P_.f(f, 5, 10, R if half == 2 else M, 4 if half == 2 else 2)+P_.px(5, f(5), 'θ_o/2')
    else: s += P_.f(f, 0, 10)
    return s+P_.px(10, L_, 'θ_o')+P_.py(10, L_, 'L')
for k, kd, h in (('par1', 'par', 1), ('par2', 'par', 2), ('harm', 'harm', None), ('cyc', 'cyc', None)): Z(f'tm-cam-{k}-r', camp(kd, 'r', h)); Z(f'tm-cam-{k}-a', camp(kd, 'a', h))
def cam(lab, off=0, rise=26):
    x, y, rb = 250, 235, 74; sm_ = lambda u: 0 if u <= 0 or u >= 1 else (1-math.cos(2*math.pi*u))/2; R_ = lambda a: rb+58*sm_((a+20)/200)   # lobe between -20 and 180 degrees (screen angle measured upward)
    T = math.degrees(math.atan2(math.sqrt(max(rb*rb-off*off, 1)), off)) if not rise else None
    shift = 0
    if rise:   # turn the cam so the follower sits part-way up the lobe
        shift = -52
    prof = [(x+R_((a+shift+360) % 360 if (a+shift+360) % 360 < 200 else (a+shift+360) % 360-360)*math.cos(rad(a)), y-R_((a+shift+360) % 360 if (a+shift+360) % 360 < 200 else (a+shift+360) % 360-360)*math.sin(rad(a))) for a in range(0, 360, 3)]
    # contact point: where the follower axis x+off meets the profile on top
    up = [(px, py) for px, py in prof if py < y]; i = min(range(len(prof)), key=lambda k: abs(prof[k][0]-(x+off))+(1e4 if prof[k][1] > y else 0)); c = prof[i]
    (ax_, ay_), (bx_, by_) = prof[i-1], prof[(i+1) % len(prof)]; tx, ty = bx_-ax_, by_-ay_; L = math.hypot(tx, ty); nx, ny = -ty/L, tx/L
    if ny > 0: nx, ny = -nx, -ny
    s = poly(prof, H)+thin(ci(x, y, rb, 'none', M, 1.4))+dot(x, y, K, 5)+rc(c[0]-7, 60, 14, c[1]-76, STEEL)+poly([(c[0]-7, c[1]-16), (c[0]+7, c[1]-16), c], STEEL)
    return s, x, y, rb, c, (nx, ny)
def camg():
    x, y, rb, off = 250, 235, 86, 40; yb = math.sqrt(rb*rb-off*off); c = (x+off, y-yb); lob = [pol(x, y, rb+(46*(1-math.cos(2*math.pi*(a-60)/200))/2 if 60 < a < 260 else 0), a) for a in range(0, 360, 4)]
    return poly(lob, H)+thin(ci(x, y, rb, 'none', M, 1.4))+rc(c[0]-7, 60, 14, c[1]-76, STEEL)+poly([(c[0]-7, c[1]-16), (c[0]+7, c[1]-16), c], STEEL)+ln(x, y, *c, R, 2.6)+lb((x+c[0])/2-10, (y+c[1])/2, 'r_b', R, 'end')+ln(x, y, c[0], y, G, 2.6)+lb(x+off/2, y+24, 'x', G)+ln(c[0], y, *c, O, 2.6)+lb(c[0]+10, (y+c[1])/2+10, 'y_b', O, 'start')+dot(x, y, K, 5)+p(f'M{c[0]-10} {y}v-10h10', K, w=1)
Z('tm-cam-geom', camg())
def camphi(off):
    s, x, y, rb, c, (nx, ny) = cam('', off); s += cl(c[0], 50, c[0], c[1])+ln(*c, c[0]+nx*130, c[1]+ny*130, R, 2.2)
    a = math.degrees(math.atan2(ny, nx)); s += adim(c[0], c[1], 88, min(a, -90), max(a, -90), '', R)+lb(*pol(c[0], c[1], 108, (a-90)/2), 'φ', R)
    s += ar(c[0]-(24 if nx > 0 else -24), 130, c[0]-(24 if nx > 0 else -24), 82, G, w=3)+lb(c[0]-(36 if nx > 0 else -36), 110, 'v', G, 'end' if nx > 0 else 'start')+arc_ar(x, y, 28, 30, 150, O)*0+arc_ar(x, y, 30, 40, 150, O)+lb(x, y+52, 'ω', O)
    if off: s += dash(f'M{x} {y+76}V338M{c[0]} {c[1]}V338')+dim(min(x, c[0]), max(x, c[0]), 332, 'x', G)+ar(x, y, *pol(x, y, rb, 180), K, w=1.8)+lb(x-40, y-10, 'r_b', K)
    else: s += vdim(130, c[1], y-rb, 'R', K, -1)+dash(f'M122 {c[1]:.1f}H{c[0]:.1f}M122 {y-rb}H{x}')+vdim(130, y-rb, y, 'y_b', K, -1)+dash(f'M122 {y}H{x}')
    if off: yb = math.sqrt(rb*rb-off*off); s += vdim(400, c[1], y-yb, 'R', K)+dash(f'M{c[0]} {c[1]:.1f}H408M{c[0]} {y-yb:.1f}H408')
    return s
Z('tm-cam-phi-rad', camphi(0)); Z('tm-cam-phi-off', camphi(30))

# ------------------------------------------------ slider crank and links
def sc(lab, tg=None, th=52):
    O_ = (120, 215); r, L = 62, 200; C_ = pol(*O_, r, -th); P_ = (O_[0]+r*math.cos(rad(th))+math.sqrt(L*L-(r*math.sin(rad(th)))**2), O_[1]); T_ = O_[0]+r+L; s = thin(ci(*O_, r, 'none', M, 1.2))+cl(50, 215, 470, 215)
    s += ground(250, 470, 246)+rc(P_[0]-26, 184, 52, 62, H)
    bar = lambda a, b, c: p(f'M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}', K, w=12)+p(f'M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}', c, w=9)
    s += bar(C_, P_, SAND)+bar(O_, C_, PEACH)+''.join(ci(*q, 6, W, K, 2) for q in (O_, C_, P_))
    if 'r' in lab: s += lb(*(lambda m: (m[0]-14, m[1]-2))(((O_[0]+C_[0])/2, (O_[1]+C_[1])/2)), 'r', R, 'end')
    if 'L' in lab: s += lb((C_[0]+P_[0])/2+4, (C_[1]+P_[1])/2-14, 'L', O)
    if 'th' in lab: s += adim(*O_, 32, -th, 0, '', G)+lb(*(lambda q: (q[0]+2, q[1]+6))(pol(*O_, 50, -th/2)), 'θ', G)
    ph = math.degrees(math.asin(r*math.sin(rad(th))/L))
    if 'ph' in lab: s += adim(*P_, 84, 180, 180+ph, '', K)+lb(*(lambda q: (q[0], q[1]+6))(pol(*P_, 102, 180+ph/2)), 'φ', K)
    if 'w' in lab: s += arc_ar(*O_, r+16, 200, 140, R)*0+arc_ar(*O_, r+16, 200, 130, R, 2.6)+lb(*(lambda q: (q[0]-4, q[1]+6))(pol(*O_, r+30, 165)), 'ω', R, 'end')
    if 'x' in lab: s += dim(P_[0], T_, 292, 'x_p', R)+dash(f'M{P_[0]:.1f} 215V300M{T_:.1f} 215V300')+sm(T_+14, 297, 'top dead centre', M, 'start')
    if 'v' in lab: s += (ar(P_[0]+30, 200, P_[0]+88, 200, R, w=3.2) if lab['v'] == 'F' else ar(P_[0]+88, 200, P_[0]+30, 200, R, w=3.2))+lb(P_[0]+60, 188, lab['v'], R)
    if 'cr' in lab: m = ((C_[0]+P_[0])/2, (C_[1]+P_[1])/2); s += arc_ar(*m, 34, -150, -40, G)+lb(m[0], m[1]-42, lab['cr'], G)
    return s+(tags(tg, 366) if tg else '')
N_ = ('n', '= L / r')
Z('tm-sc-ratio', sc(dict(r=1, L=1))); Z('tm-sc-pos-exact', sc(dict(r=1, L=1, th=1, ph=1, x=1))); Z('tm-sc-pos-approx', sc(dict(r=1, th=1, x=1), [N_])); Z('tm-sc-vel', sc(dict(r=1, th=1, w=1, v='v_p'), [N_])); Z('tm-sc-acc', sc(dict(r=1, th=1, w=1, v='a_p'), [N_])); Z('tm-sc-inertia', sc(dict(r=1, th=1, w=1, v='F'), [('m', 'moving mass'), N_])); Z('tm-sc-angle', sc(dict(th=1, ph=1), [N_])); Z('tm-cr-omega', sc(dict(th=1, ph=1, w=1, cr='ω_{cr}'), [N_])); Z('tm-cr-alpha', sc(dict(th=1, w=1, cr='α_{cr}'), [N_]))
Z('tm-grashof', A1.links({})+lb(158, 212, 'S', R, 'end')+lb(290, 324, 'L', K)+lb(286, 108, 'P', O)+lb(424, 200, 'Q', G, 'start'))
def dof():
    x, y = 260, 220; s = box3(215, 190, 80, 70, 40, H); a = ((x+96, y, x+170, y, R), (x-10, 160, x-10, 90, G), (212, 262, 152, 316, O))
    s += ''.join(ar(*q[:4], q[4], w=3) for q in a)+lb(x+182, y+6, 'x', R, 'start')+lb(x-10, 80, 'y', G)+lb(140, 332, 'z', O, 'end')
    return s+p('M366 196q16 24 0 48', R, w=2.4, x='marker-end="url(#r)"')+p('M226 128q24 14 48 0', G, w=2.4, x='marker-end="url(#g)"')+p('M164 278q0 26 28 30', O, w=2.4, x='marker-end="url(#o)"')+tag(430, 330, '6', '3 slides + 3 turns')
Z('tm-dof-3d', dof())

# ------------------------------------------------ failure and materials
def des():
    P_ = PL(0, 5.4, 0, 9, b=325); f = lambda x: 5*x if x < 1 else 5+2.8*(1-math.exp(-1.1*(x-1))); return P_.ax('ε', 'S')+P_.f(f, 0, 4.4)+P_.py(1, 5, 'S_y')+P_.py(4.4, f(4.4), 'S_u')+dash(f'M{P_.l} {P_.Y(2.5)}H{P_.r}', R, 2)+lb(P_.l-8, P_.Y(2.5)+6, 'S_d', R, 'end')+ar(P_.X(2.6), P_.Y(5), P_.X(2.6), P_.Y(2.5)-2, O, True, 1.8)+dash(f'M{P_.X(1)} {P_.Y(5)}H{P_.X(2.8)}')+lb(P_.X(2.6)+12, P_.Y(3.6), '÷ FS', O, 'start')
def rev():
    P_ = PL(0, 10, -5, 5, b=325); a = 2.4; return P_.ax('t', 'S')+P_.f(lambda x: a*math.sin(x*1.6), 0, 10)+dash(f'M{P_.l} {P_.Y(4)}H{P_.r}', G, 2)+lb(P_.l-8, P_.Y(4)+6, 'S_e', G, 'end')+vdim(P_.r+8, P_.Y(a), P_.Y(0), 'S_a', K)+dash(f'M{P_.l} {P_.Y(a)}H{P_.r}M{P_.l} {P_.Y(-a)}H{P_.r}')
def sod():
    P_ = PL(0, 10, 0, 10, b=315); return P_.ax('S_m', 'S_a')+P_.fill(lambda x: 7*(1-x/9), 0, 9, 0)+ln(P_.X(0), P_.Y(7), P_.X(9), P_.Y(0), R, 3)+lb(P_.l-8, P_.Y(7)+6, 'S_e', G, 'end')+lb(P_.X(9), P_.b+24, 'S_y', G)+P_.pt(3.2, 2.2, '', K)+P_.px(3.2, 2.2, 'S_m', K)+P_.py(3.2, 2.2, 'S_a', K)+lb(P_.X(5.8), P_.Y(5.2), 'fails', M, z=15)+lb(P_.X(1.6), P_.Y(4), 'safe', M, z=15)
Z('fail-design-stress', des()); Z('fail-fat-rev', rev()); Z('fail-soderberg', sod().replace('>S<tspan', '>S<tspan', 1)); Z('fail-cm-comp', A1.env('cm'))
Z('mat-bhn', A1.hard('ball', dict(D=1, d='d'))); Z('mat-vhn', A1.hard('pyr', dict(sq='d_1'))); Z('mat-khn', A1.hard('pyr', dict(rh='L')))
Z('mat-cutting-hardness', cut(dict(to='t', Fc='F'), [('b', 'chip width')])); Z('mat-notch-sensitivity', p('M110 130H250A28 28 0 0 0 306 130H450V280H306A28 28 0 0 0 250 280H110Z', K, H)+ar(106, 205, 56, 205, R, w=3.2)+ar(454, 205, 504, 205, R, w=3.2)+dash('M278 158V252')+p('M278 158C330 164 304 190 302 205C304 220 330 246 278 252', G, w=2.4)+ar(278, 166, 312, 166, G, w=1.8)+ar(278, 244, 312, 244, G, w=1.8)+leader(380, 330, 312, 246, 'stress peak', 'start', G, 15)+tags([('K_t', 'theory'), ('K_f', 'real, fatigue')], 366))

# ------------------------------------------------ machine shop
Z('msp-chip-r', cut(dict(to='t_o', phi='φ', alpha='α'))+ar(322, 210, 266, 189, O, True, 1.8)+lb(254, 190, 't_c', O, 'end')); Z('msp-shear-ang', cut(dict(phi='φ', alpha='α'), [('r', '= t_o / t_c')])); Z('msp-strain', cut(dict(phi='φ', alpha='α'), [('γ', 'chip strain')])); Z('msp-vc', cut(dict(v='v', phi='φ', alpha='α'))+ar(244, 184, 272, 110, O, w=3)+lb(246, 138, 'v_c', O, 'end')); Z('msp-vs', cut(dict(v='v', vs='v_s', phi='φ', alpha='α')))
def merch(lab, ang=()):
    """Merchant force circle: every pair of forces closes on the resultant R, the circle's diameter."""
    ph, al_, be = 30, 10, 32; L = 240; A_ = (140, 160); d = be-al_; B_ = pol(*A_, L, d); c = ((A_[0]+B_[0])/2, (A_[1]+B_[1])/2); foot = lambda an: (lambda k: (A_[0]+k*math.cos(rad(an)), A_[1]+k*math.sin(rad(an))))(L*math.cos(rad(d-an)))
    s = thin(ci(*c, L/2, 'none', M, 1.4))+ar(*A_, *B_, K, w=3)+lb(c[0]-6, c[1]+26, 'R', K, 'end'); o = lambda a, b, k: ((a[0]+b[0])/2+k*((a[0]+b[0])/2-c[0])/20, (a[1]+b[1])/2+k*((a[1]+b[1])/2-c[1])/20+6)
    for pair, an, c1, c2 in ((('F_c', 'F_T'), 0, R, G), (('F_s', 'F_n'), -ph, O, '#B87B14'), (('N', 'F'), -al_, G, G)):
        if pair[0] in lab:
            f = foot(an); c2 = G if pair[0] == 'F_c' else O; s += ar(*A_, *f, R if pair[0] == 'F_c' else O, w=3)+ar(*f, *B_, c2, w=3); m1, m2 = ((A_[0]+f[0])/2, (A_[1]+f[1])/2), ((f[0]+B_[0])/2, (f[1]+B_[1])/2)
            if pair[0] == 'F_c': s += lb(A_[0]+(f[0]-A_[0])*.62, A_[1]+20, 'F_c', R)+lb(f[0]+20, m2[1]+6, 'F_T', G, 'start')
            else: k = 34/math.dist(m1, c); s += lb(m1[0]+(m1[0]-c[0])*k, m1[1]+(m1[1]-c[1])*k+6, pair[0], O)+(lb(f[0]+(B_[0]-f[0])*.22+12, f[1]+(B_[1]-f[1])*.22+4, pair[1], O, 'start') if pair[1] == 'F_n' else lb(m2[0]-14, m2[1]+4, pair[1], O, 'end'))
    if 'phi' in ang: s += (dash(f'M{A_[0]} {A_[1]}H{foot(0)[0]}') if 'F_c' not in lab else '')+adim(*A_, 58, -ph, 0, '', K)+lb(*(lambda q: (q[0], q[1]+6))(pol(*A_, 76, -ph/2)), 'φ', K)
    if 'be' in ang: s += adim(*A_, 96, -al_, d, '', K)+lb(*(lambda q: (q[0], q[1]+6))(pol(*A_, 116, 12)), 'β', K)
    return s
Z('msp-fs', merch(['F_c', 'F_s'], ['phi'])); Z('msp-fn', merch(['F_c', 'F_s'], ['phi'])); Z('msp-fc-inv msp-ft-inv', merch(['F_c', 'F_s'], ['phi'])); Z('msp-fric', merch(['F_c', 'N'], ['be'])+tag(470, 330, 'α', 'rake angle'))
def drill(lab, deep=0, tg=None):
    x, r = 270, 30; h = r/math.tan(rad(59)); yt = 210+deep; s = rc(110, 210, 320, 80, H)+(poly([(x-r, 210), (x+r, 210), (x+r, yt), (x, yt+h), (x-r, yt)], W) if deep >= 0 else '')
    s += poly([(x-r, 70), (x+r, 70), (x+r, yt), (x, yt+h), (x-r, yt)], STEEL)+''.join(p(f'M{x-r} {yy+26}Q{x} {yy+22} {x+r} {yy}', W, w=2.4) for yy in range(78, int(yt)-24, 26))
    if 't' in lab: s += vdim(456, 210, 290, 't', G)
    if 'd' in lab: s += dim(x-r, x+r, 56, '', K)+lb(x+r+14, 62, lab['d'], K, 'start')
    if 'A' in lab: s += vdim(x+r+56, yt, yt+h, '', R)+lb(x+r+70, yt+(6 if deep < 60 else 18)+h/2, lab['A'], R, 'start')+dash(f'M{x+r} {yt}h64M{x} {yt+h:.1f}H{x+r+64}', R)
    if 'N' in lab: s += p(f'M{x-r-16} 100A46 14 0 0 0 {x+r+16} 100', O, w=2.6, x='marker-end="url(#o)"')+lb(x-r-26, 104, lab['N'], O, 'end')
    if 'f' in lab: s += ar(x+r+30, 120, x+r+30, 180, G, w=3)+lb(x+r+42, 156, lab['f'], G, 'start')
    return s+(tags(tg, 336+(24 if deep > 60 else 0)) if tg else '')
Z('msp-drill-pt', drill(dict(d='D', A='A'), -30)); Z('msp-drill-t1', drill(dict(t=1, N='N', f='f'), 0)); Z('msp-drill-t2', drill(dict(t=1, N='N', d='d', A='0.3d'), 80)); Z('msp-drill-vf', drill(dict(N='N', d='D_p', f='f_r'), 0, [('V', 'rim speed'), ('f', 'feed per turn')]))
def turn(lab, tg=None):
    y, R1, R2, xt = 185, 70, 48, 310; s = rc(70, y-90, 50, 180, STEEL)+rc(120, y-R2, xt-120, 2*R2, H)*0+poly([(120, y-R1), (xt, y-R1), (xt, y-R2), (460, y-R2), (460, y+R2), (xt, y+R2), (xt, y+R1), (120, y+R1)], H)+cl(54, y, 480, y)+poly([(xt, y+R2), (xt+30, y+R2+14), (xt+30, y+R1+66), (xt+4, y+R1+66), (xt-2, y+R2+24)], STEEL)
    if 'D' in lab: s += vdim(160, y-R1, y+R1, '', K)+lb(172, y-22, 'D', K, 'start')
    if 'd' in lab: s += vdim(488, y-R1, y-R2, 'd', G)+dash(f'M{xt} {y-R1}H496M460 {y-R2}H496')
    if 'N' in lab: s += p('M52 145C26 160 26 208 52 224', O, w=2.8, x='marker-end="url(#o)"')+lb(22, 191, 'N', O, 'end')
    if 'f' in lab: s += ar(xt+34, y+R1+44, xt-40, y+R1+44, R, w=3)*0+ar(xt-8, y+R1+44, xt-72, y+R1+44, R, w=3)+lb(xt-82, y+R1+50, 'f', R, 'end')
    if 'v' in lab: s += ar(236, y-R1-16, 300, y-R1-16, R, w=3)*0+lb(236, y-R1-14, lab['v'], R)
    if 'Lc' in lab: s += dim(120, 460, y+R1+92, 'L_c', K)*0+dim(120, 460, y-R1-22, 'L_c', K, off=-10)
    if 'Fc' in lab: s += ar(xt, y+R2, xt, y+R2-76, R, w=3.2)+lb(xt+12, y+R2-58, 'F_c', R, 'start')
    return s+(tags(tg, 364) if tg else '')
Z('msp-turn-q', turn(['D', 'd', 'N', 'f'])); Z('msp-turn-v', turn(['D', 'd', 'N'])); Z('msp-v-emp', turn(['d', 'f'], [('T', 'tool life'), ('v', 'cutting speed')])); Z('msp-turn-ps', turn([], [('P', 'cutting power'), ('Q', 'metal removed')])); Z('msp-turn-p', turn(['Fc', 'N'], [('v', 'cutting speed')])); Z('msp-grnd-tgen', turn(['Lc', 'N', 'f']))
f3 = fbox().replace('>F<tspan baseline-shift="sub" font-size="70%">t<', '>F<tspan baseline-shift="sub" font-size="70%">@<')
def f3d():
    O_, X_ = (170, 250), (400, 250); s = fbox(); i = s.index('<text'); return s[:i]+lb(414, 256, 'F_f', G, 'start')+lb(170, 118, 'F_c', O)+lb(100, 330, 'F_r', K, 'end')+lb(300, 176, 'F', R)
Z('msp-turn-f', f3d()); Z('msp-taper', poly([(130, 120), (420, 160), (420, 250), (130, 290)], H)+cl(118, 205, 434, 205)+vdim(104, 120, 290, 'D', K, -1)+vdim(446, 160, 250, 'd', G)+dim(130, 420, 326, 'L', R)+dash('M130 290V332M420 250V332'))
Z('msp-mill-mrr', box3(130, 230, 200, 70, 100, H)+poly([(130, 230), (330, 230), (330, 256), (130, 256)], PEACH)+vdim(112, 230, 256, 'd_c', R, -1)+dim(130, 330, 322, 'w', G)+ar(340, 268, 420, 222, O, w=3)+lb(442, 238, 'f_r', O, 'start')+lb(230, 249, 'A_r', K, z=16)+rc(200, 80, 60, 104, STEEL)+arc_ar(230, 74, 40, 200, 340, K, 2)*0)
bar2 = ln(130, 310, 430, 310, K, 2)+rc(180, 200, 70, 110, H)+rc(310, 130, 70, 180, SAGE)+lb(215, 190, 'v_t', R)+lb(345, 120, 'v_s', G)+sm(215, 334, 'test metal')+sm(345, 334, 'standard')
Z('msp-mi', bar2)
def tay():
    P_ = PL(0, 10, 0, 10, b=315); f = lambda x: 8.4*x**-.5; return P_.ax('T', 'v')+P_.f(f, .8, 9.4)+P_.px(1, 8.4, '1')+P_.py(1, 8.4, 'C')+P_.pt(1, 8.4)+P_.px(5, f(5), 'T')+P_.py(5, f(5), 'v')+P_.pt(5, f(5))+tag(400, 130, 'n', 'slope exponent')
Z('msp-taylor', tay())

# ------------------------------------------------ the + and - versions
_e = lambda i, plus: cs.EQ.__setitem__('md-'+i, plus)
wrp = lambda big: drive(dict(D1='D_1', D2='D_2', C='C', **({'th2': 'θ'} if big else {'th': 'θ'})))
for i, e, sv in (('blt-open-ang--large', 'θ = 180° + 2 sin^{-1}((D_2 − D_1)/2C)', wrp(1)), ('blt-open-ang--small', 'θ = 180° − 2 sin^{-1}((D_2 − D_1)/2C)', wrp(0)), ('wr-tension--up', 'F_t = (W_L/n + W_R)(1 + a/g)', hoist(['Ft'], True)+tag(430, 180, 'n', 'ropes')), ('wr-tension--down', 'F_t = (W_L/n + W_R)(1 − a/g)', hoist(['Ft'], False)+tag(430, 180, 'n', 'ropes'))): _e(i, e); Z(i, sv)
def ttm(big):
    x, y, tn, w, e = 260, 200, math.tan(rad(20)), 62, 26*(1 if big else -1); T_ = lambda dy, f, c: poly([(x-w-(60+0)*tn-0*dy, y+60), (x-w+(70)*tn, y-70), (x+w-70*tn, y-70), (x+w+60*tn, y+60)], f, c, 1.6).replace('M', 'M') if dy == 0 else poly([(x-w-dy*tn-60*tn, y+60), (x-w-dy*tn+(70+dy)*tn, y-70-dy), (x+w+dy*tn-(70+dy)*tn, y-70-dy), (x+w+dy*tn+60*tn, y+60)], f, c, 1.6)
    s = T_(e, H, K)+thin(T_(0, 'none', M))+dash(f'M100 {y}H440', O); a, b = x-w-e*tn, x+w+e*tn; s += dim(a, b, y+92, 't_t', R)+dash(f'M{a:.1f} {y}V{y+98}M{b:.1f} {y}V{y+98}', R)+dim(x-w, x+w, y-126, 'P_c/2', M, off=-10)+dash(f'M{x-w} {y}V{y-132}M{x+w} {y}V{y-132}')
    t0, t1 = y-70, y-70-e; s += vdim(400, min(t0, t1), max(t0, t1), 'e', G)+dash(f'M{x+20} {t0}H408M{x+20} {t1}H408'); q = (b, y); return s+dash(f'M{b:.1f} {y}V{y-66}')*0+adim(b, y, 46, -110, -90, '', O)+lb(b+16, y-34, 'θ', O, 'start')+dash(f'M{b:.1f} {y}V{y-60}', O)
Z('sg-tt-mod', ttm(True)); 
for i, e, k in (('sg-tt-mod--enlarge', 't_t = P_c/2 + e tan θ', True), ('sg-tt-mod--reduce', 't_t = P_c/2 − e tan θ', False)): _e(i, e); Z(i, ttm(k))
