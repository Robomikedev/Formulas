"""Gear drawings with real, meshing teeth and as few helper lines as possible."""
import sys
_solo = 'cs_zfix4' not in sys.modules
from cs_zfix2 import *
from cs_zfix2 import Z, pol, al, red, rrc, rad, thin
from cs_zfix import drive
if _solo: cs.NEW.clear(); cs.REDRAW.clear(); cs.ORDER.clear(); cs.MISS.clear()

# ------------------------------------------------ center distance, both kinds
def ext(D=('D_p', 'D_g'), N=None, T=None, C=True, y=225):
    T1, T2, m = 14, 22, 160/18; r1, r2, x1 = m*7, m*11, 196; x2 = x1+r1+r2; a = m*.85; s = gear(x1, y, r1, T1, H, rot=0)+gear(x2, y, r2, T2, SAGE, rot=mate(0, T1, 0, T2))
    if D: s += dia(x1, y, r1, D[0], R)+dia(x2, y, r2, D[1], G, 180)
    if C: yy = y-r2-a-24; s += dim(x1, x2, yy, 'C', K, off=-10)+thinl(f'M{x1:.1f} {y-r1-a-6:.1f}V{yy-8:.1f}M{x2:.1f} {y-r2-a-6:.1f}V{yy-8:.1f}')
    if N: s += arc_ar(x1, y, r1+a+13, -150, -60, R, 3)+lb(x1-r1-10, y-r1-14, N[0], R)+arc_ar(x2, y, r2+a+13, -60, -125, G, 3)+lb(x2+r2*.72, y-r2-22, N[1], G, 'start')
    if T: s += lb(x1, y+r1+a+26, T[0], R)+lb(x2, y+r2+a+26, T[1], G)
    return s
def inn():
    x, y, r, r1 = 280, 215, 124, 56*124/132; Tr, T1 = 33, 14; r1 = r*T1/Tr; xp = x+r-r1; s = ring_gear(x, y, r, Tr, SAGE, rot=mate(0, T1, 0, Tr, True), wall=14)+gear(xp, y, r1, T1, H, rot=0, hub=False)
    return s+dia(x, y, r, '', G, -70)+lb(x+r*.17-14, y-r*.47, 'D_g', G, 'end')+dia(xp, y, r1, 'D_p', R, 0, .5)+ar(x, y+74, xp, y+74, K, True, 1.6)+lb((x+xp)/2, y+94, 'C', K)+thinl(f'M{x} {y+4}V{y+82}M{xp:.1f} {y+r1+9:.1f}V{y+82}')+dot(x, y, K, 4)+dot(xp, y, K, 4)
_e = lambda i, q: cs.EQ.__setitem__('md-'+i, q)
_e('sg-center--external', 'C = (D_g + D_p)/2'); _e('sg-center--internal', 'C = (D_g − D_p)/2'); Z('sg-center sg-center--external', ext()); Z('sg-center--internal', inn())
Z('gt-simple', ext(None, ('N_1', 'N_2'), ('T_1', 'T_2'), False)); Z('hg-center', gears(dict(D1='D_p', D2='D_g', T1='T_p', T2='T_g', C='C'), [('ψ', 'helix angle')])); Z('sg-ratio', gears(dict(D1='D_p', D2='D_g', N1='N_p , T_p', N2='N_g , T_g')))

# ------------------------------------------------ single gears
def one(lab, tg=None, r=96, T=16, x=230, y=195, fill=H):
    m = 2*r/T; ro = r+.85*m; s = gear(x, y, r, T, fill); y1 = y+ro+24
    if 'D' in lab: s += dia(x, y, r, lab['D'], K)
    if 'Do' in lab: s += dim(x-ro, x+ro, y1, lab['Do'], O)+thinl(f'M{x-ro:.1f} {y+14}V{y1+8:.1f}M{x+ro:.1f} {y+14}V{y1+8:.1f}')
    if 'a' in lab: k = -90+360/T*2; s += ln(*pol(x, y, r, k), *pol(x, y, ro, k), R, 5)+lb(pol(x, y, ro, k)[0]+12, pol(x, y, ro, k)[1]-2, 'a', R, 'start')
    if 'Ft' in lab: s += ar(x+r, y, x+r, y-104, R, w=3.4)+lb(x+r+14, y-94, lab['Ft'], R, 'start')
    if 'T' in lab: s += arc_ar(x, y, r*.5, 330, 210, O)+lb(x, y-r*.5-8, lab['T'], O)
    if 'Pc' in lab: k = -90+360/T; s += p(f'M{pol(x,y,r,k)[0]:.1f} {pol(x,y,r,k)[1]:.1f}A{r} {r} 0 0 1 {pol(x,y,r,k+360/T)[0]:.1f} {pol(x,y,r,k+360/T)[1]:.1f}', R, w=4)+lb(*pol(x, y, ro+12, k+180/T), 'P_c', R, 'start')
    return s+(tag(450, 260, *tg) if tg else '')
Z('sg-ft-torque', one(dict(D='D', T='T', Ft='F_t'))); Z('sg-power', one(dict(D='D', T='T , N', Ft='F_t'))); Z('sg-do hg-do', one(dict(D='D', Do='D_o', a=1))); Z('wg-pc', one(dict(D='D_g', Pc=1), ('T_g', 'teeth'), fill=SAGE))
def act():
    x, y, T1, T2, m = 280, 258, 22, 12, 168/17; r1, r2 = m*11, m*6; y2 = y-r1-r2; s = gear(x, y, r1, T1, H, rot=-90)+gear(x, y2, r2, T2, SAGE, rot=mate(-90, T1, -90, T2))
    s += ln(x, y, x, y-r1, K, 1.6)+ln(x, y, *pol(x, y, r1, -120), R, 2)+ln(x, y, *pol(x, y, r1, -64), G, 2)+adim(x, y, 58, -120, -90, '', R)+adim(x, y, 58, -90, -64, '', G)
    return s+lb(pol(x, y, 78, -105)[0], pol(x, y, 78, -105)[1]+5, 'α', R)+lb(pol(x, y, 78, -77)[0], pol(x, y, 78, -77)[1]+5, 'β', G)+dot(x, y-r1, O, 5)+tag(460, 330, 'δ', '= α + β')
Z('sg-angle-act', act())
m_ = 146/19; Z('sg-cr-aoc', gears({})+p(f'M{193+53.8*math.cos(rad(-32)):.1f} {200+53.8*math.sin(rad(-32)):.1f}A53.8 53.8 0 0 1 {193+53.8*math.cos(rad(32)):.1f} {200+53.8*math.sin(rad(32)):.1f}', O, w=4)+leader(214, 92, 193+53.8*math.cos(rad(-30)), 200+53.8*math.sin(rad(-30)), 'AoC', 'middle', O, 18)+tag(270, 350, 'P_c', 'circular pitch'))

# ------------------------------------------------ worm and gear: the worm cut on its axis is a rack
def mesh(lab, tg=()):
    GX, GY, r, T, WR = 270, 270, 96, 24, 26; m = 2*r/T; P_ = math.pi*m; yp = GY-r; WY = yp-WR; a, d = .85*m, 1.1*m; t = math.tan(rad(25)); n_ = 5
    s = gear(GX, GY, r, T, SAGE, rot=-90); xl, xr = GX-n_*P_, GX+n_*P_
    def row(yb, sg, sh):      # sg=1 bottom edge (teeth down), -1 top edge
        q = []
        for k in range(-n_, n_): c = GX+(k+.5)*P_+sh; h = P_/4-.3; q += [(c-h-d*t, yb-sg*d), (c-h+a*t, yb+sg*a), (c+h-a*t, yb+sg*a), (c+h+d*t, yb-sg*d)]
        return q
    B_, T_ = row(yp, 1, 0), row(WY-WR, -1, P_/2); lo, hi = xl-8, xr+P_/2+8
    s += rc(lo-42, WY-10, 42, 20, WELL)+rc(hi, WY-10, 42, 20, WELL)+poly([(lo, WY-WR+d)]+T_+[(hi, WY-WR+d), (hi, yp-d)]+B_[::-1]+[(lo, yp-d)], H)
    s += ''.join(ln(*B_[4*k+j], *T_[4*k+j], K, 1.1) for k in range(2*n_) for j in (1, 2))
    if 'C' in lab: s += vdim(470, WY, GY, 'C', G)+thinl(f'M{hi+44:.1f} {WY}H480M{GX+r+a+6:.1f} {GY}H480')
    if 'Dw' in lab: s += vdim(lo-62, WY-WR, WY+WR, 'D_w', O, -1)
    if 'Dg' in lab: s += dia(GX, GY, r, 'D_g', O)
    if 'Nw' in lab: s += p(f'M{hi+54:.1f} {WY-24}q18 24 0 48', R, w=2.6, x='marker-end="url(#r)"')+lb(hi+74, WY+6, 'N_w', R, 'start')
    if 'Ng' in lab: s += arc_ar(GX, GY, r+a+14, 10, 60, R)+lb(GX+r+18, GY+82, 'N_g', R, 'start')
    if 'L' in lab: c = GX-P_/2; yy = WY-WR-a-18; s += dim(c+P_/2, c+1.5*P_, yy, 'L', R, off=-9)
    if 'Pc' in lab: k = -90+360/T*3; s += p(f'M{pol(GX,GY,r,k)[0]:.1f} {pol(GX,GY,r,k)[1]:.1f}A{r} {r} 0 0 1 {pol(GX,GY,r,k+15)[0]:.1f} {pol(GX,GY,r,k+15)[1]:.1f}', R, w=4)+lb(*pol(GX, GY, r+a+10, k+10), 'P_c', R, 'start')
    if 'v' in lab: s += ar(GX+r, GY, GX+r, GY+78, G, w=3)+lb(GX+r+14, GY+64, 'v', G, 'start')
    return s+''.join(tag(92, 262+i*44, *q) for i, q in enumerate(tg))
Z('wg-center-dia', mesh(['C', 'Dw', 'Dg'])); Z('wg-center-agma', mesh(['C', 'Dw', 'Pc'])); Z('wg-center-vr', mesh(['C', 'L'], [('λ', 'lead angle'), ('VR', 'ratio')])); Z('wg-hp-agma', mesh(['C'], [('VR', 'ratio')])); Z('wg-lead-compact', mesh(['Nw', 'Ng'], [('λ', 'lead angle')])); Z('wg-vr', mesh(['Nw', 'Ng'], [('T_w', 'worm starts'), ('T_g', 'gear teeth')])); Z('wg-vel-g', mesh(['Dg', 'v'], [('N_g', 'gear speed')]))

# ------------------------------------------------ planetary: 11, 10 and 31 teeth close perfectly with three planets
def planet(fixed, lab=('sun', 'ring', 'carrier')):
    x, y, m = 240, 215, 7.8; Ts, Tp, Tr = 11, 10, 31; rs, rp, rr = m*Ts/2, m*Tp/2, m*Tr/2; dead = lambda k, c: WELL if fixed == k else c; s = ''; q0 = mate(-90, Ts, -90, Tp)
    s += ring_gear(x, y, rr, Tr, dead('ring', SAGE), rot=mate(-90, Tp, q0, Tr, True), wall=12)
    C_ = [(psi, *pol(x, y, rs+rp, psi)) for psi in (-90, 30, 150)]
    s += ''.join(gear(px, py, rp, Tp, SAND, hub=False, rot=mate(psi, Ts, -90, Tp)) for psi, px, py in C_)+gear(x, y, rs, Ts, dead('sun', H), hub=False, rot=-90)
    s += ''.join(ln(x, y, px, py, K, 9)+ln(x, y, px, py, dead('carrier', PEACH), 6.4)+ci(px, py, 7, W) for _, px, py in C_)+ci(x, y, 9, W)
    s += leader(420, 100, *pol(x, y, rr+16, -38), 'ring', 'start', G, 17)+leader(420, 340, *pol(x, y, rs*.75, 62), 'sun', 'start', R, 17)+leader(52, 340, *pol(x, y, (rs+rp)*.62, 151), 'arm', 'end', O, 17)
    return s+tag(470, 215, 'fixed', {'ring': 'ring', 'sun': 'sun', 'carrier': 'arm'}[fixed])
Z('gt-ep-vr1', planet('ring')); Z('gt-ep-vr2', planet('sun')); Z('gt-ep-vr3 gt-ep-sun-ring', planet('carrier'))
cs.REDRAW['el-g-pd'] = (gears(dict(D2='D', T2='T')), None)
cs.REDRAW['el-g-pc'] = cs.REDRAW.get('el-g-pc') or ('<!--gear-->'+p('M60 300H100L116 150H170L186 300H240L256 150H310L326 300H380L396 150H450L466 300H510V340H60Z', K, H)+p('M50 225H520', O, w=1.2)+dim(108, 248, 225, '', R)+lb(213, 214, 'p_c', R)+tags([('D', 'pitch diameter'), ('T', 'teeth')], 372), None)
