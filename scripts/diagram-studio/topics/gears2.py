from lib import *
D = {}
EQ = {'md-hg-buckingham': 'F_d = F_t + 0.05v(bC cos²ψ + F_t)cos ψ/[0.05v + √(bC cos²ψ + F_t)]'}

# =============================== BEVEL GEARS ===============================
AX, AY = 430, 330                    # apex (shaft axes cross here)
RP, RG = 112, 134                     # pitch radii of pinion (vertical) and gear (horizontal)
PX, PY = AX - RG, AY - RP            # pitch point at the large end
LL = math.hypot(RP, RG)
UX, UY = (AX-PX)/LL, (AY-PY)/LL      # along the cone element, toward apex
NX, NY = UY, -UX                     # normal: from pinion side to gear side
GP = math.degrees(math.atan2(RP, RG))
def pt(base, along=0, norm=0): return (base[0] + UX*along + NX*norm, base[1] + UY*along + NY*norm)
def to_y(p0, y):   # move from p0 along -n until reaching y (pinion axis)
    t_ = (y - p0[1]) / (-NY); return (p0[0] - NX*t_, p0[1] - NY*t_)
def to_x(p0, x):   # move from p0 along +n until reaching x (gear axis)
    t_ = (x - p0[0]) / NX; return (p0[0] + NX*t_, p0[1] + NY*t_)
B = 58; AD, DD = 15, 18               # face width, addendum, dedendum (large end)
def bevel(hl=(), extra=''):
    P = (PX, PY); k = (LL-B)/LL; Pb = pt(P, B)
    Q1, Q2 = pt(P, 0, AD), pt(Pb, 0, AD*k)          # pinion tips
    Q4, Q3 = pt(P, 0, -DD), pt(Pb, 0, -DD*k)        # pinion roots
    G1, G2 = pt(P, 0, -AD), pt(Pb, 0, -AD*k)        # gear tips (into pinion side)
    G4, G3 = pt(P, 0, DD), pt(Pb, 0, DD*k)          # gear roots
    s = cl(50, AY, AX+30, AY) + cl(AX, 62, AX, AY+30)
    # gear half-section (sage) then pinion half-section (hatched)
    s += poly([G1, G2, to_x(G2, AX-18), to_x(G1, AX-18)], SAGE)
    s += poly([Q1, Q2, to_y(Q2, AY-14), to_y(Q1, AY-14)], H)
    s += rc(to_y(Q1, AY-14)[0]-40, AY-14, to_y(Q2, AY-14)[0]-to_y(Q1, AY-14)[0]+60, 28, WELL)  # pinion shaft
    s += rc(AX-18, to_x(G1, AX-18)[1]-40, 36, to_x(G2, AX-18)[1]-to_x(G1, AX-18)[1]+60, WELL)  # gear shaft
    s += dash(f'M{fmt(P[0])} {fmt(P[1])}L{AX} {AY}', M) + dot(AX, AY, K, 4) + lb(AX+10, AY+24, 'apex', K, 'start')
    s += lb(80, AY-22, 'pinion axis', M, 'start').replace('font-size="18"', 'font-size="13"') + lb(AX+10, 80, 'gear axis', M, 'start').replace('font-size="18"', 'font-size="13"')
    if 'L' in hl: s += ln(*P, AX, AY, R, 3.5) + lb((P[0]+AX)/2+10, (P[1]+AY)/2+30, 'L', R)
    if 'gp' in hl: s += adim(AX, AY, 92, 180, 180+GP, 'γ_p', O, 116)
    if 'gg' in hl: s += adim(AX, AY, 70, 180+GP, 270, 'γ_g', G, 92)
    if 'b' in hl: s += ln(*pt(P, 0, AD+16), *pt(Pb, 0, AD*k+16), G, 1.5) + lb(*pt(pt(P, B/2, AD+30), 0, 0), 'b', G)
    if 'Dp' in hl: s += vdim(PX-26, AY, PY, 'D_p/2', R, -1)
    if 'Do' in hl: s += vdim(Q1[0]-30, AY, Q1[1], 'D_o/2', R, -1) + dash(f'M{fmt(Q1[0])} {fmt(Q1[1])}H{fmt(Q1[0]-40)}', M)
    if 'Di' in hl: s += vdim(Q4[0]-30, AY, Q4[1], 'D_i/2', G, -1) + dash(f'M{fmt(Q4[0])} {fmt(Q4[1])}H{fmt(Q4[0]-40)}', M)
    if 'Dm' in hl: Pm = pt(P, B/2); s += dot(*Pm, R, 5) + vdim(Pm[0], AY, Pm[1], 'D_m/2', R)
    if 'Dg' in hl: s += dim(PX, AX, 372, 'D_g/2', G, off=-10) + dash(f'M{PX} {PY}V363', M)
    if 'add' in hl: s += dash(f'M{fmt(Q1[0])} {fmt(Q1[1])}L{AX} {AY}', R) + lb(Q1[0]-6, Q1[1]-10, 'tip', R, 'end')
    if 'ded' in hl: s += dash(f'M{fmt(Q4[0])} {fmt(Q4[1])}L{AX} {AY}', G) + lb(Q4[0]-10, Q4[1]+36, 'root line', G, 'end')
    if 'a' in hl: s += ln(*P, *Q1, R, 3) + lb(Q1[0]-14, Q1[1]+6, 'a', R, 'end')
    if 'd' in hl: s += ln(*P, *Q4, G, 3) + lb(Q4[0]-14, Q4[1]+8, 'd', G, 'end')
    if 'Rb' in hl: Bc = to_y(P, AY); s += ln(*P, *Bc, R, 3) + lb((P[0]+Bc[0])/2-12, (P[1]+Bc[1])/2, 'R_b', R, 'end') + dot(*Bc, R, 4) + sm(Bc[0]-10, AY+44, 'back cone', R)
    if 'small' in hl: s += p(f'M{fmt(Q2[0])} {fmt(Q2[1])}L{fmt(Q3[0])} {fmt(Q3[1])}', R, w=5) + leader(520, 210, *pt(Pb, 0, 4), 'small end', 'end', R)
    if 'large' in hl: s += p(f'M{fmt(Q1[0])} {fmt(Q1[1])}L{fmt(Q4[0])} {fmt(Q4[1])}', R, w=5) + leader(120, 120, *pt(P, 0, 4), 'large end', 'start', R)
    if 'ts' in hl: s += adim(AX, AY, 40, 180, 270, 'θ_s', K, 58)
    return s + extra
D['md-bg-cone-90'] = (bevel(('L', 'Dp', 'Dg')), None)
D['md-bg-cone-gen'] = (bevel(('L', 'gp', 'Dp')), None)
D['md-bg-gam-p'] = (bevel(('gp', 'ts')), None)
D['md-bg-gam-g'] = (bevel(('gg', 'ts')), None)
D['md-bg-shaft-ang'] = (bevel(('gp', 'gg')), None)
D['md-bg-speed-ang'] = (bevel(('gp', 'gg', 'Dp', 'Dg')), None)
D['md-bg-add-ang'] = (bevel(('add', 'a', 'L')), None)
D['md-bg-ded-ang'] = (bevel(('ded', 'd', 'L')), None)
D['md-bg-face-ang'] = (bevel(('add', 'gp')), None)
D['md-bg-root-ang'] = (bevel(('ded', 'gp')), None)
D['md-bg-do'] = (bevel(('Do', 'a')), None)
D['md-bg-di'] = (bevel(('Di', 'd')), None)
D['md-bg-dm'] = (bevel(('Dm', 'b')), None)
D['md-bg-bmax'] = (bevel(('b', 'L')), None)
D['md-bg-ast'] = (bevel(('small', 'b', 'L')), None)
D['md-bg-t-small'] = (bevel(('small', 'b', 'L')), None)
D['md-bg-ach-sm'] = (bevel(('small', 'b')), None)
D['md-bg-tch-sm'] = (bevel(('small', 'b')), None)
D['md-bg-ach-lg'] = (bevel(('large', 'a')), None)
D['md-bg-tch-lg'] = (bevel(('large',)), None)
D['md-bg-rb'] = (bevel(('Rb', 'gp')), None)
D['md-bg-te'] = (bevel(('Rb',)) + sm(60, 96, 'virtual spur gear of radius R_b', M, 'start'), None)
def bevel_forces(hl):
    cx, cy = 230, 215
    s = poly([(150, 120), (330, 150), (330, 280), (150, 310)], H) + rc(60, 190, 92, 50, WELL) + cl(40, 215, 470, 215) + dash('M330 150L470 215L330 280', M)
    s += dot(250, 134, K, 6) + sm(258, 112, 'mean pitch point', M, 'start')
    comp = {'Ft': (250, 134, 250, 134, R, 'F_t (into page)'), 'Fr': (250, 134, 250, 60, G, 'F_r radial'), 'Fa': (250, 134, 150, 134, O, 'F_a axial')}
    if 'Ft' in hl or 'all' in hl: s += ci(250, 134, 14, 'none', R, 3) + ln(240, 124, 260, 144, R, 3) + ln(240, 144, 260, 124, R, 3) + lb(272, 160, 'F_t into page', R, 'start')
    if 'Fr' in hl or 'all' in hl: s += ar(250, 120, 250, 62, G, w=3) + lb(262, 72, 'F_r', G, 'start')
    if 'Fa' in hl or 'all' in hl: s += ar(236, 134, 150, 94, O, w=3) if False else ar(236, 134, 140, 134, O, w=3) + lb(140, 122, 'F_a', O, 'end').replace('end', 'middle')
    s += sm(400, 340, 'pinion seen side-on; axis left–right', M)
    return s
D['md-bg-ft'] = (bevel_forces(('Ft',)), None)
D['md-bg-fr'] = (bevel_forces(('Fr', 'Ft')), None)
D['md-bg-fa'] = (bevel_forces(('Fa', 'Ft')), None)
D['md-bg-fn'] = (bevel_forces(('all',)), None)

# =============================== HELICAL GEARS ===============================
PSI = 28
def developed(hl=()):
    """Pitch surface unrolled: x = around the gear, y = along the axis (face width)."""
    y0, y1, pc = 120, 300, 86
    t_ = math.tan(math.radians(PSI))
    s = rc(60, y0, 440, y1-y0, WELL, K, 0) + ar(60, 340, 500, 340, M, w=1.2) + lb(500, 362, 'around the pitch circle', M, 'end').replace('font-size="18"', 'font-size="13"')
    s += ar(40, 300, 40, 110, M, w=1.2) + t(30, 104, 'axis', M, 13, a='end')
    for k in range(-3, 7):
        xa, xb = 70 + k*pc, 70 + k*pc + (y1-y0)*t_
        ya_, yb_ = y1, y0
        if xb < 60 or xa > 500: continue
        if xa < 60: ya_ = y1 - (60-xa)/t_; xa = 60
        if xb > 500: yb_ = y1 - (500-(70+k*pc))/t_; xb = 500
        s += pl([(xa, ya_), (xb, yb_)], K, 3)
    x0 = 70 + 1*pc
    if 'Pc' in hl: s += dim(x0, x0+pc, y1+0, '', R) if False else ar(x0, y1-14, x0+pc, y1-14, R, True, 2) + lb(x0+pc/2, y1-22, 'P_c', R)
    if 'psi' in hl: s += dash(f'M{x0} {y1}V{y0}', M) + adim(x0, y1, 70, -90, -90+PSI, 'ψ', O, 92)
    if 'Pcn' in hl:
        L_ = pc*math.cos(math.radians(PSI)); ang = math.radians(PSI)
        bx, by = x0 + pc*0.5 + 30*t_, y1 - 30
        s += ar(bx, by, bx + L_*math.cos(ang), by + L_*math.sin(ang)*-1*-1 if False else by - 0 + 0, R, w=0) if False else ''
        sx, sy = x0 + 60*t_, y1 - 60; ex, ey = sx + L_*math.cos(ang), sy + L_*math.sin(ang)
        s += ar(sx, sy, ex, ey, G, True, 2.5) + lb(ex+8, ey+16, 'P_{cn}', G, 'start')
    if 'Pa' in hl:
        pa = pc/t_
        s += vdim(x0+(y1-y0)*t_+40, y1, y1-min(pa, y1-y0+40), 'P_a', G) if False else ''
        s += ar(x0+pc+14, y1, x0+pc+14, y1-min(pa, 180), O, True, 2) + lb(x0+pc+24, y1-90, 'P_a (axial)', O, 'start')
    if 'b' in hl: s += vdim(520, y1, y0, 'b', G)
    if 'ov' in hl: s += ln(x0, y1+12, x0+(y1-y0)*t_, y1+12, R, 4) + lb(x0+(y1-y0)*t_/2, y1+34, 'b tan ψ overlap', R)
    if 'lead' in hl: s += sm(280, 98, 'one full helix turn advances L = πD cot ψ', M)
    return s
D['md-hg-pa-pc'] = (developed(('Pc', 'Pa', 'psi')), None)
D['md-hg-pa-pd'] = (developed(('Pa', 'psi')), None)
D['md-hg-pcn'] = (developed(('Pc', 'Pcn', 'psi')), None)
D['md-hg-sin-psi'] = (developed(('Pcn', 'Pa', 'psi')), None)
D['md-hg-cos-psi'] = (developed(('Pc', 'Pcn', 'psi')), None)
D['md-hg-bmin'] = (developed(('b', 'Pa', 'psi')), None)
D['md-hg-overlap'] = (developed(('b', 'ov', 'psi')), None)
D['md-hg-lead'] = (developed(('psi', 'lead')), None)
def hforces(hl):
    s = rc(80, 130, 300, 170, WELL, K, 6)
    for k in range(-2, 6):
        xa, ya_, xb, yb_ = 100+k*56, 300, 100+k*56+90, 130
        sl = (yb_-ya_)/(xb-xa)
        if xa < 80: ya_ = ya_ + sl*(80-xa); xa = 80
        if xb > 380: yb_ = ya_ + sl*(380-xa); xb = 380
        if xb > xa: s += pl([(xa, ya_), (xb, yb_)], K, 3)
    s = f'<g>{s}</g>'
    ox, oy = 250, 215
    s += dot(ox, oy, K, 6)
    on = lambda k: k in hl or 'all' in hl
    s += ar(ox, oy, ox+150, oy, R if on('t') else M, w=3 if on('t') else 1.6) + lb(ox+156, oy+6, 'F_t', R if on('t') else M, 'start')
    s += ar(ox, oy, ox, oy-120, O if on('a') else M, w=3 if on('a') else 1.6) + lb(ox+10, oy-110, 'F_a (axial)', O if on('a') else M, 'start')
    s += ar(ox, oy, ox-70, oy+70, G if on('r') else M, w=3 if on('r') else 1.6) + lb(60, 330, 'F_r: radial, into the gear', G if on('r') else M, 'start')
    if 'n' in hl or 'all' in hl: s += ar(ox, oy, ox+130, oy-90, K, w=3.5) + lb(ox+136, oy-96, 'F_n', K, 'start')
    s += adim(ox, oy, 44, -90, -90+PSI, 'ψ', O, 62) if on('a') else ''
    return s + sm(470, 340, 'tooth face, helix angle ψ', M, 'end')
D['md-hg-fa-ft'] = (hforces(('t', 'a')), None)
D['md-hg-fa-fn'] = (hforces(('a', 'n')), None)
D['md-hg-fr-ft'] = (hforces(('t', 'r')), None)
D['md-hg-fr-fn'] = (hforces(('r', 'n')), None)
D['md-hg-ft-fn'] = (hforces(('t', 'n')), None)
D['md-hg-fn'] = (hforces(('all',)), None)
D['md-hg-theta-n'] = (hforces(('r', 'n')) + sm(280, 372, 'θ in the face plane, θ_n normal to the tooth', M), None)
def hpair(hl=()):
    s = gear(170, 215, 70, 16, H) + gear(170+70+100, 215, 100, 23, SAGE, rot=7.8)
    s += ''.join(ln(170+70*math.cos(math.radians(a)), 215+70*math.sin(math.radians(a)), 170+60*math.cos(math.radians(a+8)), 215+60*math.sin(math.radians(a+8)), M, 1) for a in range(0, 360, 22))
    if 'C' in hl: s += dim(170, 340, 350, 'C', G) + dash('M170 220V341M340 220V341', M)
    if 'D' in hl: s += ln(100, 215, 240, 215, R, 2.5) + lb(170, 318, 'D (pitch)', R)
    if 'Do' in hl: s += dim(170-80, 170+80, 82, 'D_o', R, off=-12)
    if 'N' in hl: s += arc_ar(170, 215, 92, 200, 300, R) + lb(80, 130, 'T, N', R, 'end')
    return s
D['md-hg-center'] = (hpair(('C',)), None)
D['md-hg-dia'] = (hpair(('D',)), None)
D['md-hg-do'] = (hpair(('Do', 'D')), None)
D['md-hg-power'] = (hpair(('N',)), None)
D['md-hg-buckingham'] = (hpair(('N',)) + sm(280, 380, 'dynamic load adds to the steady F_t', M), None)
D['md-hg-te'] = (hpair(('D',)) + sm(280, 380, 'seen normal to the teeth, the gear looks bigger', M), None)
def htooth(hl):
    s = rack(60, 500, 170, 90, 70, H)
    s += dash('M60 222H500', M) + lb(500, 214, 'pitch line', M, 'end').replace('font-size="18"', 'font-size="13"')
    x0 = 60 + 90*0.32
    if 'a' in hl: s += vdim(520, 170, 222, 'a', R)
    if 'wh' in hl: s += vdim(54, 170, 240, 'W_h', G, -1)
    if 'tn' in hl: s += dim(60+90*0.25, 60+90*0.65, 300, 't_n', R) + dash('M82 222V291M118 222V291', M)
    return s + sm(280, 360, 'normal section of the teeth (pitch P_dn)', M)
D['md-hg-add'] = (htooth(('a',)), None)
D['md-hg-wh'] = (htooth(('wh', 'a')), None)
D['md-hg-tn'] = (htooth(('tn',)), None)
