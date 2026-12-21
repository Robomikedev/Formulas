from lib import *
import importlib.util, os
_s = importlib.util.spec_from_file_location('plantbox', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plantbox.py'))
_p = importlib.util.module_from_spec(_s); _s.loader.exec_module(_p)
D = {}

DC = (250, 270); DR = 88          # drum centre and radius
def drum(rot='ccw', a1=150, a2=210):
    s = ci(*DC, DR, WELL) + ci(*DC, DR*0.72, 'none', M, 1) + ci(*DC, 16, W) + ci(*DC, 4, K, K)
    s += arc_ar(*DC, DR+22, a1, a2, G, 2.5) if rot == 'ccw' else arc_ar(*DC, DR+22, a2, a1, G, 2.5)
    return s

def block_brake(rot='ccw', hl=('P', 'F', 'R', 'a', 'b', 'c')):
    top = DC[1] - DR                        # contact point y
    ly = top - 34                           # lever centreline
    px, py = 90, ly - 50                    # fulcrum (offset c above the friction line)
    bx = DC[0]                              # block centre x
    rx = 480                                # applied-force end
    s = drum(rot)
    s += rc(bx-34, top-26, 68, 26, H, K, 3)                          # block / shoe
    s += rc(px-6, ly-6, rx-px+6, 12, STEEL, K, 3)                    # lever
    s += rc(bx-8, ly+6, 16, top-26-ly-6, STEEL, K, 0)                # stem from lever to block
    s += ln(px, py, px, ly, K, 3) + ci(px, py, 6, W) + poly([(px, py-6), (px-16, py-30), (px+16, py-30)], WELL) + ln(px-30, py-30, px+30, py-30, K, 2.5) + ''.join(ln(px-30+i*10, py-30, px-22+i*10, py-40, K, 1.2) for i in range(7))
    s += lb(px-12, py+4, 'O', K, 'end')
    if 'R' in hl: s += ar(rx-6, ly-70, rx-6, ly-8, O, w=3) + lb(rx+4, ly-60, 'R', O, 'start')
    if 'P' in hl:
        sx = 1 if rot == 'ccw' else -1
        s += ar(bx+sx*62, top-30, bx+sx*62, top+8, G, w=2.5) + lb(bx+sx*72, top-4, 'P', G, 'start' if sx > 0 else 'end')
    if 'F' in hl:
        d = -1 if rot == 'ccw' else 1
        s += ar(bx, top+4, bx + d*80, top+4, R, w=3) + lb(bx + d*90, top+10, 'F', R, 'end' if d < 0 else 'start')
    if 'a' in hl: s += dim(px, bx, ly-92, 'a', K, off=-10) + dash(f'M{bx} {ly-83}V{ly-8}', M)
    if 'b' in hl: s += dim(bx, rx-6, ly-92, 'b', K, off=-10) + dash(f'M{rx-6} {ly-83}V{ly-74}', M)
    if 'c' in hl: s += vdim(px-44, py, top+4, 'c', K, -1) + dash(f'M{px-52} {top+4}H{bx-40}', M)
    return s

def long_shoe(hl=()):
    th = 42
    s = drum('ccw')
    a1, a2 = -90-th, -90+th
    def P_(r, a): return (DC[0] + r*math.cos(math.radians(a)), DC[1] + r*math.sin(math.radians(a)))
    o1, o2 = P_(DR+18, a1), P_(DR+18, a2); i1, i2 = P_(DR, a1), P_(DR, a2)
    s += p(f'M{fmt(i1[0])} {fmt(i1[1])}A{DR} {DR} 0 0 1 {fmt(i2[0])} {fmt(i2[1])}L{fmt(o2[0])} {fmt(o2[1])}A{DR+18} {DR+18} 0 0 0 {fmt(o1[0])} {fmt(o1[1])}Z', K, H)
    for a in range(-90-th+6, -90+th, 12):
        mag = 30*math.cos(math.radians(a+90))
        s += ar(*P_(DR+20+mag, a), *P_(DR+20, a), R, w=1.6)
    s += lb(DC[0]+16, DC[1]-DR-64, 'p_{max}', R, 'start')
    s += cl(DC[0], DC[1], DC[0], DC[1]-DR-30)
    s += ln(*DC, *P_(DR, a1), M, 1) + ln(*DC, *P_(DR, a2), M, 1)
    s += adim(*DC, 44, -90, a2, 'θ', O, 62)
    if 'r' in hl: s += ar(*DC, *P_(DR, 20), G, w=2) + lb(*P_(DR*0.72, 6), 'r', G)
    if 'P' in hl: s += ar(DC[0]+112, DC[1]-DR-70, DC[0]+86, DC[1]-DR-22, G, w=3) + lb(DC[0]+122, DC[1]-DR-50, 'P', G, 'start')
    if 'F' in hl: s += ar(DC[0]-4, DC[1]-DR+12, DC[0]-46, DC[1]-DR+12, R, w=3) + lb(DC[0]-26, DC[1]-DR+38, 'F', R)
    if 'T' in hl: s += arc_ar(*DC, 40, 20, 160, O, 3) + lb(DC[0], DC[1]+62, 'T', O)
    s += sm(470, 380, 'shoe width w into the page', M, 'end')
    return s

def short_t(double=False):
    s = drum('ccw', 60, 120) if double else drum('ccw')
    top = DC[1] - DR
    s += ar(*DC, DC[0]+DR*0.7, DC[1]-DR*0.7, G, w=2) + lb(DC[0]+40, DC[1]-30, 'D/2', G, 'start')
    s += arc_ar(*DC, 36, 30, 150, O, 3) + lb(DC[0], DC[1]+58, 'T', O)
    if not double:
        s += rc(DC[0]-34, top-26, 68, 26, H, K, 3) + ar(DC[0], top+4, DC[0]-84, top+4, R, w=3) + lb(DC[0]-94, top+10, 'F', R, 'end')
        s += ar(DC[0]+50, top-60, DC[0]+50, top-6, G, w=2.5) + lb(DC[0]+60, top-36, 'P', G, 'start')
    else:
        for side in (-1, 1):
            x = DC[0] + side*DR
            s += rc(x + (0 if side > 0 else -26), DC[1]-34, 26, 68, H, K, 3)
            s += ar(x + side*-4, DC[1], x + side*-4, DC[1] + side*-84, R, w=3)
            s += lb(x + side*16, DC[1] + side*-70, 'F_L' if side < 0 else 'F_R', R, 'end' if side < 0 else 'start')
    return s

D['md-brk-blk-ccw'] = (block_brake('ccw'), None)
D['md-brk-blk-cw'] = (block_brake('cw'), None)
D['md-brk-blk-f'] = (long_shoe(('F', 'P')), None)
D['md-brk-blk-pmax-p'] = (long_shoe(('P', 'r')), None)
D['md-brk-blk-pmax-t'] = (long_shoe(('T', 'r')), None)
D['md-brk-blk-t'] = (short_t(), None)
D['md-brk-dbl-t'] = (short_t(True), None)

# ------------------------------ elevators ------------------------------
D['md-wr-el-si2'] = (_p.elevator('si'), None)
D['md-wr-el-us2'] = (_p.elevator('us'), None)
def occupancy():
    x0, y0, cw, ch = 70, 72, 75, 60
    s = ''
    for i in range(4):
        for j in range(4):
            s += rc(x0+i*cw, y0+j*ch, cw, ch, W if (i+j) % 2 else WELL, M, 0, 1)
            s += ci(x0+i*cw+cw/2, y0+j*ch+ch/2-8, 8, H, K, 1.2) + rc(x0+i*cw+cw/2-9, y0+j*ch+ch/2+2, 18, 18, H, K, 6)
    s += rc(x0, y0, 4*cw, 4*ch, 'none', K, 0, 2.5)
    s += ln(410, 120, x0+3*cw+cw/2+10, y0+ch/2, R, 1.2) + sm(470, 118, '1 person', R) + sm(470, 138, 'per 100 ft²', R)
    s += dim(x0, x0+4*cw, y0+4*ch+28, 'floor area A', G)
    return s
D['md-wr-el-occ'] = (occupancy(), None)

# --------------------------- collinear forces ---------------------------
def collinear():
    y = 190
    s = dash(f'M50 {y}H510', M) + sm(505, y-10, 'line of action', M, 'end')
    s += rc(250, y-26, 60, 52, H, K, 4)
    s += ar(250, y, 80, y, R, w=3.5) + lb(150, y-14, 'F_1', R)
    s += ar(310, y, 430, y, G, w=3.5) + lb(380, y-14, 'F_2', G)
    s += ar(250, y+90, 200, y+90, O, w=4) + lb(280, y+96, 'R = F_1 − F_2', O, 'start')
    return s
D['md-mech-res-collinear'] = (collinear(), None)
