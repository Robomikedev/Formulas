"""Machine Design repairs, part 2: gears, worm, trains, flywheels, springs, ropes, dished heads, screws."""
from cs_zfix import *
from cs_zfix import Z, _solo, pol, al, red, rrc, rad, thin
if _solo and 'cs_zfix' not in sys.argv: cs.REDRAW.clear()
sol = lambda d, c=M: p(d, c, w=1.1)
import worm as WM, md2 as M2

# ------------------------------------------------ spur gears
def one(lab, tg=None, r=96, teeth=20, x=230, y=195, dep=None, fill=H):
    s = gear(x, y, r, teeth, fill, depth=dep); dep = dep or max(6, r*.11); ro = r+dep/2; y1 = y+ro+20
    if 'D' in lab: s += dim(x-r, x+r, y1, lab['D'], K)+dash(f'M{x-r} {y}V{y1+6}M{x+r} {y}V{y1+6}'); y1 += 38
    if 'Do' in lab: s += ci(x, y, ro, 'none', O, 1.2)+dim(x-ro, x+ro, y1, lab['Do'], O)+dash(f'M{x-ro} {y}V{y1+6}M{x+ro} {y}V{y1+6}')
    if 'a' in lab: s += ln(*pol(x, y, r, -45), *pol(x, y, ro, -45), R, 4)+lb(pol(x, y, ro, -45)[0]+12, pol(x, y, ro, -45)[1]-4, 'a', R, 'start')
    if 'Ft' in lab: s += ar(x+r, y, x+r, y-96, R, w=3.4)+lb(x+r+14, y-84, lab['Ft'], R, 'start')
    if 'T' in lab: s += arc_ar(x, y, r*.52, 330, 200, O)+lb(x, y-r*.52-8, lab['T'], O)
    return s+(''.join(tag(460, 140+i*46, a, b) for i, (a, b) in enumerate(tg)) if tg else '')
Z('sg-ft-torque', one(dict(D='D', T='T', Ft='F_t'))); Z('sg-power', one(dict(D='D', T='T , N', Ft='F_t'))); Z('sg-do hg-do', one(dict(D='D', Do='D_o', a=1), dep=30, teeth=16))
def base():
    x, y, r = 250, 210, 120; th = 28; B = pol(x, y, r*math.cos(rad(th)), -90+th); P_ = (x, y-r)
    s = '<!--gear-->'+ci(x, y, r, WELL)+ci(x, y, r*math.cos(rad(th)), H, R, 1.6)+ln(x, y, *P_, K, 2)+ln(x, y, *B, R, 2.4)+ln(*P_, *B, O, 2)+dot(x, y, K, 4)+adim(x, y, 44, -90, -90+th, 'θ', O, 62)
    rb = r*math.cos(rad(th)); return s+dim(x-rb, x+rb, y+r+22, 'D_b', R)+sol(f'M{x-rb} {y}V{y+r+28}M{x+rb} {y}V{y+r+28}')+dim(x-r, x+r, y+r+60, 'D', K)+sol(f'M{x-r} {y}V{y+r+66}M{x+r} {y}V{y+r+66}')
Z('sg-db', base())
def act():
    x, y, r = 280, 262, 110; s = gear(x, y, r, 22, H, rot=-4)+gear(x, y-r-58, 58, 12, SAGE, rot=7)+dash(f'M{x} {y}V{y-r}', K)
    L_, R_ = pol(x, y, r, -118), pol(x, y, r, -66); return s+ln(x, y, *L_, R, 2)+ln(x, y, *R_, G, 2)+adim(x, y, 62, -118, -90, '', R)+adim(x, y, 62, -90, -66, '', G)+lb(*(lambda q: (q[0], q[1]+4))(pol(x, y, 80, -104)), 'α', R)+lb(*(lambda q: (q[0], q[1]+4))(pol(x, y, 80, -78)), 'β', G)+dot(x, y-r, O, 5)+tag(450, 330, 'δ', '= α + β')
Z('sg-angle-act', act()); Z('sg-buckingham', gears(dict(Ft='F_t'), [('v', 'pitch speed'), ('b', 'face width'), ('C', 'error factor')])); Z('sg-ratio', gears(dict(D1='D_p', D2='D_g', N1='N_p , T_p', N2='N_g , T_g')))
def rowt(lab, mate=False):
    """Teeth cut by the pitch line: tooth 74 wide, space 74 (or wider than the mating tooth)."""
    y = 210; W2 = 148; path = f'M40 280'; s = '<!--gear-->'
    for k in range(3): x = 66+k*W2; path += f'H{x}L{x+20} {y-70}H{x+74+-20+20-6}L{x+94} 280'
    s += p(path+'H500V322H40Z', K, H)
    tl = lambda k: 66+k*W2+20*(280-y)/140; w_ = 74+4   # tooth edges on the pitch line
    a, b = tl(0), 66+68+26*(1-(280-y)/140)
    return s, a, b, W2, y
def teeth(lab):
    s, a, b, W2, y = rowt(lab)
    if 'mate' in lab:
        x0, x1 = b, a+W2; w = x1-x0-16; s += ''.join(p(f'M{x0+W2*k-12} {y-84}L{x0+W2*k+10} {y+52}H{x0+W2*k+w-10}L{x0+W2*k+w+12} {y-84}', K, SAGE) for k in (0, 1))+rc(x0-34, y-116, 2*W2-4, 34, SAGE, 'none')+p(f'M{x0-34} {y-116}H{x0+2*W2-38}M{x0-34} {y-84}H{x0-12}M{x0+w+12} {y-84}H{x0+W2-12}', K)
        s += sol(f'M30 {y}H510', O)+ln(x1-16, y, x1, y, R, 5)+leader(x1+70, y+92, x1-8, y+2, 'BL', 'start', R, 18)
        s += dim(x0, x1, 344, 't_s', G)+sol(f'M{x0} {y}V350M{x1} {y}V350')+dim(x0+W2, x0+W2+w, y-134, 't_t', K, off=-10)+sol(f'M{x0+W2} {y}V{y-140}M{x0+W2+w} {y}V{y-140}')
        return s
    return s+sol(f'M30 {y}H510', O)+dim(a, b, y, '', R)+lb((a+b)/2, y-12, 't_t', R)+dim(b, a+W2, y, '', G)+lb((b+a+W2)/2, y-12, 't_s', G)+dim(a, a+W2, 344, 'P_c', K)+sol(f'M{a} {y}V350M{a+W2} {y}V350')
Z('sg-pc-ts', teeth({})); Z('sg-backlash', teeth(['mate']))
Z('sg-clearance', tooth(dict(a='a', d='d', c='c'))); Z('sg-lewis', tooth(dict(Ft='F_t'), [('S_a', 'allowable'), ('b', 'face width'), ('Y', 'form factor')])); Z('sg-tooth-stress', tooth(dict(Ft='F_t', L='L', tb=''), [('b', 'face width')])+lb(280, 301, 't', K))
def chordal(lab, tg=None):
    """One tooth, pitch circle through it: arc and chord thickness, both addendums."""
    x, yc, r = 250, 400, 220; h = 19; A_, B_ = pol(x, yc, r, -90-h), pol(x, yc, r, -90+h); T1, T2 = pol(x, yc, r+64, -90-7), pol(x, yc, r+64, -90+7); R1, R2 = pol(x, yc, r-70, -90-32), pol(x, yc, r-70, -90+32)
    s = '<!--gear-->'+p(f'M{R1[0]:.1f} {R1[1]:.1f}Q{A_[0]-6:.1f} {A_[1]+44:.1f} {A_[0]:.1f} {A_[1]:.1f}Q{A_[0]+14:.1f} {A_[1]-44:.1f} {T1[0]:.1f} {T1[1]:.1f}A{r+64} {r+64} 0 0 1 {T2[0]:.1f} {T2[1]:.1f}Q{B_[0]-14:.1f} {B_[1]-44:.1f} {B_[0]:.1f} {B_[1]:.1f}Q{B_[0]+6:.1f} {B_[1]+44:.1f} {R2[0]:.1f} {R2[1]:.1f}Z', K, H)
    e1, e2 = pol(x, yc, r, -90-42), pol(x, yc, r, -90+42); s += sol(f'M{e1[0]:.1f} {e1[1]:.1f}A{r} {r} 0 0 1 {e2[0]:.1f} {e2[1]:.1f}')
    top = yc-r-64; arc = lambda c: p(f'M{A_[0]:.1f} {A_[1]:.1f}A{r} {r} 0 0 1 {B_[0]:.1f} {B_[1]:.1f}', c, w=3)
    s += ln(*A_, *B_, R, 2.6)
    if 'tt' in lab: s += arc(G)+lb(x-24, yc-r-9, lab['tt'], G)
    if 'tc' in lab: s += dim(A_[0], B_[0], 296, lab['tc'], R)+sol(f'M{A_[0]:.1f} {A_[1]:.1f}V302M{B_[0]:.1f} {B_[1]:.1f}V302', R)
    if 'ac' in lab: s += vdim(108, top, A_[1], lab['ac'], R, -1)+sol(f'M100 {top}H{x}M100 {A_[1]:.1f}H{A_[0]:.1f}')
    if 'a' in lab: s += arc(G)+vdim(392, top, yc-r, lab['a'], G)+sol(f'M{x} {top}H400M{x} {yc-r}H400')
    return s+(tags(tg, 356) if tg else '')
PD = ('D', 'pitch diameter')
Z('sg-tc-std', chordal(dict(tc='t_c'), [PD, ('T', 'teeth')])); Z('sg-tc-spec', chordal(dict(tc='t_c', tt='t_t'), [PD])); Z('sg-ac', chordal(dict(ac='a_c', a='a'), [('t_t', 'arc thickness'), PD]))
Z('bg-tch-lg', chordal(dict(tc='t_{ch}', tt='t_t'), [('D', 'large end')])); Z('bg-tch-sm', chordal(dict(tc='t_{ch1}', tt='t'), [('D − 2b sin γ', 'small end')])); Z('bg-ach-lg', chordal(dict(ac='a_{ch}', a='a'), [('t_t', 'thickness'), ('D', 'pitch dia.'), ('γ', 'pitch angle')])); Z('bg-ach-sm', chordal(dict(ac='a_{ch1}', a='a_{st}'), [('t', 'thickness'), ('D − 2b sin γ', 'small end')]))

# ------------------------------------------------ helical and bevel
def tri(b='', a='', c='', th='', top='', force=False, tg=None):
    x0, x1, y0, y1 = 130, 430, 310, 130; ang = math.degrees(math.atan2(y0-y1, x1-x0))
    s = poly([(x0, y0), (x1, y0), (x1, y1)], H, 'none', 0)
    if force: s += ar(x0, y0, x1, y0, G, w=3)+ar(x1, y0, x1, y1, O, w=3)+ar(x0, y0, x1, y1, R, w=3.2)
    else: s += poly([(x0, y0), (x1, y0), (x1, y1)], 'none', K, 2)
    s += p(f'M{x1-14} {y0}v-14h14', K, w=1.2)+(lb(280, y0+28, b, G) if b else '')+(lb(x1+14, 226, a, O, 'start') if a else '')+(lb(264, 206, c, R, 'end') if c else '')
    if th: s += adim(x0, y0, 62, -ang, 0, '', K)+lb(x0+84, y0-14, th, K)
    if top: s += adim(x1, y1, 50, 90, 180-ang, '', K)+lb(*(lambda q: (q[0], q[1]+4))(pol(x1, y1, 70, 90+(90-ang)/2)), top, K)
    return s+(tags(tg, 366) if tg else '')
Z('hg-lead', tri('πD', 'L', '', '', 'ψ')); Z('hg-fr-fn', tri('', 'F_r', 'F_n', 'θ_n', force=True)); Z('hg-fr-ft', tri('F_t', 'F_r', '', 'θ', force=True)); Z('wg-lead-ang', tri('πD_w', 'L', '', 'λ'))
def fbox():
    O_ = (170, 250); X_ = (400, 250); Zd = (-60, 60); h = 120
    P3 = lambda i, j, k: (O_[0]+(X_[0]-O_[0])*i+Zd[0]*k, O_[1]+Zd[1]*k-h*j); e = lambda a, b: f'M{P3(*a)[0]} {P3(*a)[1]}L{P3(*b)[0]} {P3(*b)[1]}'
    s = dash(''.join(e(a, b) for a, b in (((1, 0, 0), (1, 1, 0)), ((0, 1, 0), (1, 1, 0)), ((1, 0, 0), (1, 0, 1)), ((0, 0, 1), (1, 0, 1)), ((1, 0, 1), (1, 1, 1)), ((1, 1, 0), (1, 1, 1)), ((0, 1, 0), (0, 1, 1)), ((0, 1, 1), (1, 1, 1)), ((0, 0, 1), (0, 1, 1)))))
    return s+ar(*O_, *P3(1, 0, 0), G, w=3)+ar(*O_, *P3(0, 1, 0), O, w=3)+ar(*O_, *P3(0, 0, 1), K, w=3)+ar(*O_, *P3(1, 1, 1), R, w=3.4)+lb(414, 256, 'F_t', G, 'start')+lb(170, 118, 'F_r', O)+lb(100, 330, 'F_a', K, 'end')+lb(300, 176, 'F_n', R)
Z('hg-fn', fbox())
def wedge():
    A_, B_, C_, h = (110, 230), (390, 230), (450, 330), 120; Bt, Ct = (B_[0], B_[1]-h), (C_[0], C_[1]-h)
    s = poly([A_, B_, C_], WELL)+poly([A_, B_, Bt], SAGE).replace('/>', ' fill-opacity=".8"/>')+poly([A_, C_, Ct], H)+poly([B_, C_, Ct, Bt], 'none')
    a2 = math.degrees(math.atan2(100, 340)); an = math.degrees(math.atan2(C_[1]-h-A_[1], 340)); at = -math.degrees(math.atan2(h, 280))
    s += adim(*A_, 170, at, 0, '', G)+lb(296, 210, 'θ', G)+adim(*A_, 230, an, a2, '', R)+lb(374, 278, 'θ_n', R)+adim(*A_, 110, 0, a2, '', O)+lb(200, 282, 'ψ', O)
    return s
Z('hg-theta-n', wedge())
def bev2(lab, tg=None):
    A_ = (90, 300); g_ = rad(32); nx, ny = -math.sin(g_), -math.cos(g_); d = lambda o, a, b, s_, c: g(dim(a, b, 0, s_, c, off=-10), f'translate({A_[0]+nx*o:.1f} {A_[1]+ny*o:.1f}) rotate(-32)')
    return A2.bev({k: v for k, v in lab.items() if k in ('gam', 'big', 'sm')})+d(84, 0, 330, 'L', K)+d(42, 220, 330, lab.get('b', 'b'), G)+(tags(tg, 356) if tg else '')
Z('bg-bmax', bev2(dict(b='b_{max}'), [('P_d', 'diametral pitch')]))
def bt():
    s = bev2({}); g_ = rad(32); A_ = (90, 300); e = lambda L, k: (A_[0]+L*math.cos(g_)-math.sin(g_)*k, A_[1]-L*math.sin(g_)-math.cos(g_)*k)
    return s+ln(*e(330, 26), *e(330, -32), R, 4)+ln(*e(220, 17), *e(220, -21), O, 4)+lb(e(330, -3)[0]+14, e(330, -3)[1]+8, 't_t', R, 'start')+lb(e(220, -21)[0]+8, e(220, -21)[1]+20, 't', O)
Z('bg-t-small', bt())

# ------------------------------------------------ worm gears
Z('wg-center-vr', WM.mesh(('C',))+dim(254, 278, 84, '', R)+lb(266, 72, 'L', R)+tag(90, 250, 'λ', 'lead angle')+tag(90, 296, 'VR', 'ratio')); Z('wg-hp-agma', WM.mesh(('C',))+tag(90, 270, 'VR', 'ratio')); Z('wg-lead-compact', WM.mesh(('Nw', 'Ng'))+tag(90, 270, 'λ', 'lead angle'))
def threads(lab, tg=None):
    """Worm thread unrolled: parallel thread lines; axial distance is vertical."""
    x0, x1, y0, a = 120, 420, 320, 22; m = math.tan(rad(a)); n_ = 3; P_ = 66; s = poly([(x0, y0), (x1, y0-(x1-x0)*m), (x1, y0-(x1-x0)*m-(n_-1)*P_), (x0, y0-(n_-1)*P_)], WELL, 'none', 0)
    Y = lambda x, k: y0-(x-x0)*m-k*P_; s += ''.join(ln(x0, Y(x0, k), x1, Y(x1, k), K, 3) for k in range(n_))+dash(f'M{x0} {y0}H{x1}')+adim(x0, y0, 110, -a, 0, 'λ', O, 130)
    if 'Pa' in lab: s += vdim(x1+22, Y(x1, 1), Y(x1, 0), 'P_a', K)+dash(f'M{x1} {Y(x1,0)}h30M{x1} {Y(x1,1)}h30')
    k = 2 if 'L' in lab else 1
    if 'L' in lab: s += vdim(x0-22, y0-2*P_, y0, 'L', G, -1)+dash(f'M{x0} {y0}h-30M{x0} {y0-2*P_}h-30')
    d = k*P_*math.cos(rad(a)); bx, by = 300, Y(300, 0); s += ar(bx, by, bx-d*math.sin(rad(a)), by-d*math.cos(rad(a)), R, True, 2)+lb(bx+8, by-d*.36, lab['n'], R, 'start')
    return s+(tags(tg, 366) if tg else '')
Z('wg-lead', threads(dict(L=1, Pa=1, n='L_n'), [('n', 'starts (here 2)')])); Z('wg-pcn', threads(dict(Pa=1, n='P_{cn}')))
Z('wg-wt-torque', '<!--gear-->'+ci(240, 200, 96, H)+ci(240, 200, 74, 'none', M, 1.2)+ci(240, 200, 48, WELL)+arc_ar(240, 200, 30, 200, 340, O)+lb(240, 216, 'T', O)+ar(240, 126, 340, 126, R, w=3.4)+lb(350, 130, 'W_t', R, 'start')+dim(166, 314, 322, 'D_w', K)+sol('M166 200V328M314 200V328'))
def pcg():
    x, y, r = 240, 195, 100; s = one(dict(D='D_g'), r=r, teeth=16, x=x, y=y, dep=22, fill=SAGE); a1, a2 = -360/16*3+8, -360/16*2+8
    return s+p(f'M{pol(x,y,r,a1)[0]:.1f} {pol(x,y,r,a1)[1]:.1f}A{r} {r} 0 0 1 {pol(x,y,r,a2)[0]:.1f} {pol(x,y,r,a2)[1]:.1f}', R, w=4)+lb(*pol(x, y, r+18, (a1+a2)/2), 'P_c', R, 'start')+tag(450, 260, 'T_g', 'teeth')
Z('wg-pc', pcg())

# ------------------------------------------------ gear trains
def train(n_, lab, tg=None):
    s = ''; y = 105 if n_ == 3 else 130; x = 150 if n_ == 3 else 190; h1, h2, dx = 42, 88, 110; k = 1; X0 = x-80
    for i in range(n_):
        y2 = y+(h1+h2)/2; s += ln(X0, y, x+34, y, STEEL, 8)+ln(X0 if i == 0 else x-dx-10, y, x+34, y, K, 1)*0
        s += rc(x-15, y-h1/2, 30, h1, H)+rc(x-15, y2-h2/2, 30, h2, SAGE)+lb(x-24, y-h1/2+2, lab[2*i], R, 'end')+lb(x-24, y2+26, lab[2*i+1], G, 'end')
        X0 = x-40; y = y2; x += dx
    s += ln(X0, y, x-dx+90, y, STEEL, 8)
    x0 = 150 if n_ == 3 else 190; y0 = 105 if n_ == 3 else 130
    return s+arc_ar(x0-70, y0, 24, 120, 240, R)+lb(x0-102, y0+6, 'in', R, 'end')+arc_ar(x-dx+80, y, 24, 60, -60, G)+lb(x-dx+112, y+6, 'out', G, 'start')+(tags(tg, 372) if tg else '')
Z('gt-tv', train(2, ['T_1', 'T_2', 'T_3', 'T_4'], [('T_1 , T_3', 'driving'), ('T_2 , T_4', 'driven')])); Z('gt-compound', train(3, ['T_1', 'T_2', 'T_3', 'T_4', 'T_5', 'T_6']))

# ------------------------------------------------ flywheels
def slow(xl, y1, y2, xt):
    P_ = PL(0, 10, 0, 10, b=315); f = lambda x: 8-.45*x
    return P_.ax(xl[0], xl[1])+P_.f(f, 0, 8)+P_.pt(0, 8)+P_.pt(8, 4.4)+lb(P_.l-10, P_.Y(8)+6, y1, G, 'end')+P_.py(8, 4.4, y2)+P_.px(8, 4.4, xt)+lb(P_.X(4.6), P_.Y(6)-14, 'α', R)
Z('fw-alpha-t', slow(('', 'ω'), 'ω_1', 'ω_2', 't')); Z('fw-alpha-th', slow(('', 'ω²'), 'ω_1²', 'ω_2²', 'θ'))
wh = lambda lab, tg=None, ex='': wheel(lab, tg)+ex
arcs = lambda t1='T', t2=None: arc_ar(230, 200, 50, 200, 330, O)+lb(262, 142, t1, O, 'start')+((arc_ar(230, 200, 50, 60, 150, G)*0+arc_ar(230, 200, 50, 150, 30, G)+lb(262, 268, t2, G, 'start')) if t2 else '')
Z('fw-emp-wt', wh({}, None, leader(400, 150, 322, 172, 'W_r', 'start', R, 18)+tag(440, 250, 'W_f', 'whole wheel'))); Z('fw-hoop-ci', wh(dict(S='S', v='v'))); Z('fw-rim-wt', wh(dict(Dm='D_m', t='t_{rim}', b='b'), None, tag(448, 356, 'ρ', 'density'))); Z('fw-thinrim-moi', wh(dict(Rm='R_m'), [('m', 'rim mass')]))
Z('fw-rim-geom', ci(280, 190, 104, H)+ci(280, 190, 72, W)+ci(280, 190, 88, 'none', O, 1.6).replace('/>', ' stroke-dasharray="6 4"/>')+dim(208, 352, 190, '', G)+lb(280, 180, 'D_i', G)+dim(192, 368, 318, 'D_m', O)+dash('M192 190V324M368 190V324', O)+dim(176, 384, 354, 'D_o', K)+dash('M176 190V360M384 190V360')+ln(*pol(280, 190, 72, -45), *pol(280, 190, 104, -45), R, 3.4)+lb(364, 114, 't', R, 'start'))
Z('fw-torque-fric', wh(dict(w='α'), [('I_m', 'mass inertia')], arcs('T', 'T_f'))); Z('fw-torque', wh(dict(Rm='R', v='F'), [('I_m', 'mass inertia'), ('α', 'acceleration')], '')); Z('fw-vel', wh(dict(w='N', v='v', Dm='D_m'))); Z('fw-work-ke', wh(dict(w='ω_1 → ω_2'), [('I_m', 'mass inertia'), ('θ', 'angle turned')], arcs('T')))

# ------------------------------------------------ springs
def coil(lab, wire='rnd', n_=6, pit=36, tg=None, r=11):
    """Helical spring cut through its axis: every wire section sits on the mean diameter."""
    x, D2 = 220, 72; y0 = 104; s = ''; bw, bh = {'rnd': (r, r), 'sq': (r, r), 'rec': (8, 13)}[wire]; hw = bw
    top, bot = y0-bh, y0+(n_-.5)*pit+bh
    for i in range(n_):
        yl, yr = y0+i*pit, y0+i*pit+pit/2
        s += poly([(x-D2, yl-bh), (x+D2, yr-bh), (x+D2, yr+bh), (x-D2, yl+bh)], WELL)*(1)
    for i in range(n_):
        for X_, Y in ((x-D2, y0+i*pit), (x+D2, y0+i*pit+pit/2)): s += (ci(X_, Y, r, W)+ci(X_, Y, r, H)) if wire == 'rnd' else rc(X_-bw, Y-bh, 2*bw, 2*bh, W)+rc(X_-bw, Y-bh, 2*bw, 2*bh, H)
    s += cl(x, top-14, x, bot+12)
    if 'F' in lab: s += rc(x-D2-r, top-10, 2*(D2+r), 8, STEEL)+ar(x, top-56, x, top-12, R, w=3.2)+lb(x+14, top-34, lab['F'], R, 'start')
    if 'Dm' in lab: s += dim(x-D2, x+D2, bot+28, lab['Dm'], K)+dash(f'M{x-D2} {y0+(n_-1)*pit}V{bot+34}M{x+D2} {bot-bh}V{bot+34}')
    if 'd' in lab: yy = y0+1.5*pit; s += vdim(x+D2+44, yy-bh, yy+bh, '', G)+lb(x+D2+58, yy+6, lab['d'], G, 'start')+dash(f'M{x+D2} {yy-bh}h52M{x+D2} {yy+bh}h52')
    if 'b' in lab: yy = y0+1.5*pit; s += ''.join([rc(400, 150, 44 if wire == 'sq' else 34, 44 if wire == 'sq' else 60, H), vdim(462, 150, 194 if wire == 'sq' else 210, lab['b'], K), dim(400, 444, 218, 'b', G) if wire == 'sq' else dim(400, 434, 234, 't', G)])
    if 'p' in lab: s += vdim(x-D2-34, y0+2*pit, y0+3*pit, lab['p'], O, -1)+dash(f'M{x-D2} {y0+2*pit}h-42M{x-D2} {y0+3*pit}h-42')
    if 'H' in lab: s += vdim(x+D2+(44 if 'd' not in lab else 84), top, bot, lab['H'], K)+dash(f'M{x-D2} {top}H{x+D2+(52 if "d" not in lab else 92)}M{x+D2} {bot}h{52 if "d" not in lab else 92}')
    if 'n' in lab: s += lb(x-D2-26, y0+pit*2.6, lab['n'], M, 'end')
    return s+(''.join(tag(450, (300 if 'b' in lab else 250)+i*46, a, b) for i, (a, b) in enumerate(tg)) if tg else '')
Z('spr-index', coil(dict(Dm='D_m', d='d'))); Z('spr-ks spr-wahl spr-kb', coil(dict(Dm='D_m', d='d'), tg=[('C', '= D_m / d')])); Z('spr-kc', coil(dict(F='F', d='d'), tg=[('K', 'Wahl factor'), ('K_s', 'direct shear')])); Z('spr-stress-rnd', coil(dict(F='F', Dm='D_m', d='d'), tg=[('K', 'Wahl factor')], n_=5))
Z('spr-stress-sq', coil(dict(F='F', Dm='D_m', b='b'), 'sq', 5, tg=[('K_q', 'curvature')])); Z('spr-stress-rec', coil(dict(F='F', Dm='D_m', b='b'), 'rec', 5, tg=[('K_q', 'curvature')])); Z('spr-def-rec', coil(dict(F='F', Dm='D_m', b='b'), 'rec', 5, tg=[('n', 'coils'), ('G', 'rigidity')]))
Z('spr-wirelen', coil(dict(Dm='D_m', n='n'), tg=[('L_1', '= π D_m')])); Z('spr-sl', coil(dict(H='SL', d='d', n='n_t'), n_=8, pit=22)); Z('spr-pitch-sl', coil(dict(p='p', H='FL', d='d'), n_=6, pit=36, tg=None)+tag(280, 372, 'SL', 'solid length'))
Z('spr-impact-fall', rc(200, 74, 80, 40, H)+lb(240, 100, 'W', K)+vdim(330, 114, 180, 'h', G)+dash('M280 114H338M300 180H338')+rc(180, 180, 120, 9, WELL)+spring_v(240, 189, 320, 34, 6, K, 5)+ground(170, 310, 326)+dash('M180 230H338', R)+vdim(330, 180, 230, 'δ', R)+ar(150, 262, 150, 214, O, w=3)+lb(138, 244, 'F', O, 'end'))
Z('spr-impact-ke', ground(80, 480, 270)+wallv(460, 150, 270, 1)+rc(110, 200, 90, 70, H)+lb(155, 242, 'W', K)+ar(204, 180, 264, 180, R, w=3)*0+ar(120, 180, 190, 180, R, w=3)+lb(155, 168, 'v', R)+spring_h(300, 460, 235, 24, 7, K, 4)+rc(292, 200, 9, 70, WELL)+dash('M360 176V270', O)+dim(296, 360, 160, 'δ', O, off=-10)+ar(290, 235, 236, 235, G, w=3)+lb(260, 224, 'F', G)+tag(280, 340, 'k', 'spring stiffness'))
def leaf(lab, tg=None):
    x0, y0, t_ = 110, 170, 16; L_ = [340, 340, 270, 200, 130]; s = wallv(x0, 130, 290)
    for i, l_ in enumerate(L_): s += rc(x0, y0+i*t_, l_, t_, H if i < 2 else SAGE)
    xe = x0+340; s += ar(xe-4, y0-64, xe-4, y0-3, R, w=3.4)+lb(xe-18, y0-42, 'F', R, 'end')+dim(x0, xe, 292, 'L', K)+dash(f'M{xe} {y0+32}V298')
    if 'ne' in lab: s += p(f'M{x0-1+350} {y0+1}h8v30h-8', R, w=1.6)+lb(xe+26, y0+22, 'n_e', R, 'start')+leader(400, 254, 270, y0+58, 'n_g', 'start', G, 18)
    if 'dl' in lab: s += p(f'M{x0} {y0-6}Q{x0+200} {y0-4} {xe} {y0+44}', M, w=0)+dash(f'M{x0} {y0}Q{x0+190} {y0+4} {xe+30} {y0+62}', R)+vdim(xe+30, y0, y0+62, 'δ', R)+dash(f'M{xe} {y0}h38', M)
    s += rc(180, 88, 70, t_, H)+dim(180, 250, 76, '', G)+lb(215, 68, 'b', G)+vdim(268, 88, 88+t_, 't', O)
    return s+(tags(tg, 364) if tg else '')
Z('spr-leaf-def', leaf(['dl'], [('n_e', 'full leaves'), ('n_g', 'graduated'), ('E', 'modulus')])); Z('spr-leaf-pre-d', leaf(['dl'], [('n', 'all leaves'), ('E', 'modulus')])); Z('spr-leaf-pre-s spr-leaf-se spr-leaf-sg', leaf(['ne']))

# ------------------------------------------------ wire ropes
def strandsec(x, y, r, rings):
    s = ''; R_ = r*3
    for k in [None]+list(range(6)):
        cx, cy = (x, y) if k is None else pol(x, y, 2*r, 60*k-30); s += ci(cx, cy, r, WELL if k is None else H, K, 1.2); w = r/(2*rings+1)
        if k is None: continue
        for q in range(rings+1):
            for j in range(max(1, 6*q)): a = 360*j/max(1, 6*q); u, v = pol(cx, cy, 2*w*q, a) if q else (cx, cy); s += ci(u, v, w*.93, STEEL, K, .6)
    return s
def ropeD(rings): return strandsec(280, 195, 36, rings)+dim(172, 388, 330, 'D_r', G)+dash('M172 195V336M388 195V336')
Z('wr-fu-619', ropeD(2)); Z('wr-fu-637', ropeD(3))
def sheave(lab, tg=None):
    x, y, r, w = 200, 190, 80, 12; s = pulley(x, y, r)+p(f'M{x-r-w/2} 316V{y}A{r+w/2} {r+w/2} 0 0 1 {x+r+w/2} {y}V316', K, w=w+3)+p(f'M{x-r-w/2} 316V{y}A{r+w/2} {r+w/2} 0 0 1 {x+r+w/2} {y}V316', SAND, w=w)
    if 'Ft' in lab: s += ''.join(ar(q, 318, q, 360, R, w=3) for q in (x-r-w/2, x+r+w/2))+lb(x+r+w/2+14, 348, 'F_t', R, 'start')+lb(x-r-w/2-14, 348, 'F_t', R, 'end')
    if 'Ds' in lab: s += dim(x-r-w/2, x+r+w/2, y+r+22, 'D_s', K)
    if 'Dr' in lab: s += dim(x+r, x+r+w, 86, '', O)*0+leader(330, 130, x+r+w/2, 230, 'D_r', 'start', O, 18)*0+ar(x+r-22, 240, x+r-1, 240, O, w=1.8)+ar(x+r+w+24, 240, x+r+w+1, 240, O, w=1.8)+lb(x+r+w+30, 246, 'D_r', O, 'start')
    if 'Pb' in lab: s += ''.join(ar(*pol(x, y, r+w+36, a), *pol(x, y, r+w+4, a), R, w=2.6) for a in (-150, -120, -90, -60, -30))+lb(x+84, y-r-40, 'P_b', R, 'start')
    if 'Dw' in lab: s += strandsec(430, 180, 24, 1)+dim(430-8, 430+8, 280, '', G)*0+leader(462, 290, *pol(*pol(430, 180, 48, 30), 16, 60), 'D_w', 'start', G, 18)
    return s+(tags(tg, 384) if tg and 'Ft' not in lab else ''.join(tag(440, 150+i*46, a, b) for i, (a, b) in enumerate(tg)) if tg else '')
Z('wr-sb', sheave(['Ds', 'Dw'], [('E_r', 'rope modulus')])); Z('wr-fb', sheave(['Ds', 'Dw'], [('E_r', 'rope modulus'), ('A_m', 'metal area')])); Z('wr-pb', sheave(['Ds', 'Dr', 'Ft', 'Pb'])); Z('wr-fs-fat', sheave(['Pb'], [('S_u', 'wire strength')])); Z('wr-fs-stat', sheave(['Ft'], [('F_u', 'breaking load'), ('F_b', 'bending load')]))
def hoist(lab, up=None):
    x, y, r = 210, 110, 34; xr = x+r; s = ground(150, 330, 60).replace('/>', '/>')*0+pulley(x, y, r)+p(f'M{x-r} 150V{y}A{r} {r} 0 0 1 {xr} {y}V268', O, w=4)*0+p(f'M120 {y-r}H{x}A{r} {r} 0 0 1 {xr} {y}V262', O, w=4)+rc(xr-44, 262, 88, 56, H)+lb(xr, 296, 'W_L', K)+lb(xr+14, 200, 'W_R', O, 'start')
    if 'Ft' in lab: s += ar(xr-16, 236, xr-16, 176, R, w=3)+lb(xr-28, 214, 'F_t', R, 'end')
    if up is not None: s += (ar(xr+66, 310, xr+66, 256, G, w=3) if up else ar(xr+66, 256, xr+66, 310, G, w=3))+lb(xr+78, 290, 'a', G, 'start')
    if 'Wt' in lab: s += ar(xr, 320, xr, 366, R, w=3.2)+lb(xr+14, 354, 'W_t', R, 'start')
    return s
Z('wr-wtotal', hoist(['Wt'])); Z('wr-tension', hoist(['Ft'], True)+tag(430, 180, 'n', 'ropes'))

# ------------------------------------------------ dished heads
def dish(cv):
    cx, cy, R_ = 280, 360, 230; a = 34; q = lambda r, an: pol(cx, cy, r, an); A_, B_ = q(R_, -90-a), q(R_, -90+a); C_, D_ = q(R_+14, -90+a), q(R_+14, -90-a); yb = 290
    s = p(f'M{A_[0]:.1f} {yb}V{A_[1]:.1f}A{R_} {R_} 0 0 1 {B_[0]:.1f} {B_[1]:.1f}V{yb}H{C_[0]:.1f}V{C_[1]:.1f}A{R_+14} {R_+14} 0 0 0 {D_[0]:.1f} {D_[1]:.1f}V{yb}Z', K, PEACH)
    s += ''.join(ar(*q(R_-44, -90+k), *q(R_-4, -90+k), R, w=2.6) if not cv else ar(*q(R_+58, -90+k), *q(R_+18, -90+k), R, w=2.6) for k in (-22, -8, 8, 22))+lb(280, 100 if cv else 190, 'P', R)
    s += ar(cx, cy, *q(R_, -90+30), G, w=2)+dot(cx, cy, G, 4)+lb(q(R_*.5, -60)[0]+12, q(R_*.5, -60)[1]+14, 'R', G, 'start')
    return s+leader(78, 160, *q(R_+7, -90-30), 't', 'end', O, 20)+tag(110, 350, 'S', 'allowable')
Z('pv-dish-p pv-dish-t', dish(False)); Z('pv-dish-pcx pv-dish-tcx', dish(True))

# ------------------------------------------------ screws
def thrd(lab, kind='v', tg=None):
    """Threaded rod cut on its axis: crest line = D, root line = d."""
    y, rD, h, P_, x0, n_ = 205, 100, 36, 56, 130, 5; rd = rD-h
    prof = {'v': [(0, 0), (.5, 1), (1, 0)], 'sq': [(0, 0), (.25, 0), (.25, 1), (.75, 1), (.75, 0), (1, 0)], 'acme': [(0, 0), (.185, 0), (.315, 1), (.685, 1), (.815, 0), (1, 0)]}[kind]
    top = [(x0+(i+u)*P_, y-rd-h*v) for i in range(n_) for u, v in prof]; s = poly([(x0-40, y-rd)]+top+[(x0+n_*P_+20, y-rd), (x0+n_*P_+20, y+rd)]+[(a+0, 2*y-b) for a, b in reversed(top)]+[(x0-40, y+rd)], H)+cl(70, y, x0+n_*P_+34, y)
    c = lambda i: x0+(i+.5)*P_; xr = x0+n_*P_
    if 'D' in lab: s += vdim(xr+86, y-rD, y+rD, 'D', K)+dash(f'M{c(4)} {y-rD}H{xr+92}M{c(4)} {y+rD}H{xr+92}')
    if 'd' in lab: s += vdim(72, y-rd, y+rd, 'd', G, -1)+dash(f'M64 {y-rd}H{x0-40}M64 {y+rd}H{x0-40}')
    if 'Dm' in lab: s += dash(f'M{x0+20} {y-rd-h/2}H{xr+40}M{x0+20} {y+rd+h/2}H{xr+40}', O)+vdim(xr+36, y-rd-h/2, y+rd+h/2, 'D_m', O, 1, off=7)
    if 'p' in lab: k = {'v': 0, 'sq': .25, 'acme': .185}[kind]; s += dim(c(1)-k*P_, c(2)-k*P_, y-rD-16, 'p', R, off=-8)+dash(f'M{c(1)-k*P_} {y-rD}v-22M{c(2)-k*P_} {y-rD}v-22', R)
    if 'h' in lab: s += vdim(x0-16, y-rD, y-rd, 'h', O, -1)+dash(f'M{x0-24} {y-rD}H{c(0)}')
    if 'b' in lab: e = {'sq': .25, 'acme': .185}[kind]; s += ln(c(3)-e*P_, y-rD, c(3)+e*P_, y-rD, G, 4)+lb(c(3), y-rD-12, 'b', G)
    return s+(tags(tg, 356) if tg else '')
Z('scr-dia-rel', thrd(['D', 'd', 'h', 'Dm'])); Z('scr-as-h', thrd(['D', 'h'])); Z('scr-as-si', thrd(['D', 'p'])); Z('scr-sq-prop', thrd(['p', 'h', 'b'], 'sq')); Z('scr-acme-prop', thrd(['p', 'h', 'b'], 'acme'))
def lead():
    s = thrd([]); c = lambda i: 130+(i+.5)*56; y = 105
    for k, (n_, l, col) in enumerate(((1, 'p', R), (2, '2p', G), (3, '3p', O))): yy = y+224+k*24; s += ar(c(0), yy, c(n_), yy, col, True, 1.8)+lb(c(0)-10, yy+6, 'L = '+l, col, 'end', 16)+dash(f'M{c(n_)} {305}V{yy}', col)
    return s+dash(f'M{c(0)} 305V377')
Z('scr-lead', lead()); Z('scr-fi', bolt(dict(F='F_i', D='D')))
sets = lambda l: ci(240, 220, 104, WELL)+ci(240, 220, 62, STEEL)+rc(228, 104, 24, 54, H)+''.join(ln(228, yy+6, 252, yy, K, 1.4) for yy in range(108, 154, 8))+dim(228, 252, 90, '', R)+lb(264, 96, 'd', R, 'start')+dim(178, 302, 348, 'D_s', K)+dash('M178 220V354M302 220V354')+arc_ar(240, 220, 38, 200, 340, O)+lb(240, 236, l, O)
Z('scr-set-t', sets('T')); Z('scr-set-hp', sets('N')+tag(440, 220, 'HP', 'power'))
Z('scr-eff-lever', screw(dict(W='W', L='L'))+rc(310, 92, 150, 12, STEEL)+ar(456, 98, 494, 66, G, w=3.4)+lb(500, 62, 'F', G, 'start')+dim(240, 456, 126, '', K)+lb(384, 146, 'R', K)); Z('scr-tc', ci(220, 200, 104, H)+ci(220, 200, 50, W)+ci(220, 200, 77, 'none', O, 1.6).replace('/>', ' stroke-dasharray="6 4"/>')+dim(170, 270, 200, '', G)+lb(220, 190, 'D_i', G)+dim(143, 297, 322, 'D_c', O)+dash('M143 200V328M297 200V328', O)+dim(116, 324, 358, 'D_o', K)+dash('M116 200V364M324 200V364')+tag(450, 180, 'W', 'axial load')+tag(450, 226, 'f_c', 'friction'))
def bars():
    s = ln(110, 320, 470, 320, K, 2)
    for i, (l, h, c) in enumerate((('F_t', 150, SAND), ('F_s', 110, PEACH), ('F_c', 175, SAND), ('F', 215, WELL))): x = 140+i*82+(16 if i == 3 else 0); s += rc(x, 320-h, 54, h, c)+lb(x+27, 344, l, R if i == 1 else K)
    return s+lb(249, 200, 'smallest', R, z=15)
Z('riv-eff', bars())
