from lib import *
D = {}
RO, RB, RJ = 128, 104, 84          # housing outer, bore R, journal r

def journal(hl=(), side=False, ecc=14):
    cx, cy = (170, 215) if side else (280, 212)
    jx, jy = cx, cy + ecc
    s = ci(cx, cy, RO, H) + ci(cx, cy, RB, BLUE, K)              # housing + oil
    s += ci(jx, jy, RJ, WELL) + ('' if 'O' in hl else ci(jx, jy, 22, W))                 # journal + bore of shaft end
    s += cl(cx-RO-12, cy, cx+RO+12, cy) + cl(cx, cy-RO-12, cx, cy+RO+12)
    def P_(x, y, r, a): return (x + r*math.cos(math.radians(a)), y + r*math.sin(math.radians(a)))
    if 'O' in hl:
        s += dot(cx, cy, R, 4) + dot(jx, jy, K, 4)
        s += lb(cx-10, cy-8, 'O_b', R, 'end') + lb(jx+10, jy+20, 'O_j', K, 'start')
    if 'e' in hl: s += lb(cx-10, jy+16, 'e', O, 'end') + ln(cx-5, cy, cx-5, jy, O, 2)
    if 'R' in hl: s += ar(cx, cy, *P_(cx, cy, RB, 215), R, w=2) + lb(*P_(cx, cy, 58, 205), 'R', R)
    if 'r' in hl: s += ar(jx, jy, *P_(jx, jy, RJ, 325), G, w=2) + lb(*P_(jx, jy, 50, 340), 'r', G)
    if 'd2' in hl: s += ar(jx, jy, *P_(jx, jy, RJ, 325), G, w=2) + lb(*P_(jx, jy, 52, 342), 'd/2', G)
    if 'ho' in hl:
        y1 = jy + RJ
        s += leader(cx + 150, cy + 138, cx + 4, y1 + 3, 'h_o  (thinnest film)', 'start', R) if not side else leader(cx + 110, cy + 150, cx + 4, y1 + 3, 'h_o thinnest film', 'start', R)
    if 'Cr' in hl:
        a = 0 if ecc == 0 else -90
        p1, p2 = P_(jx, jy, RJ, a), P_(cx, cy, RB, a)
        if a == 0:
            s += ln(*p1, *p2, O, 3) + leader(cx+RO+26, cy-40, (p1[0]+p2[0])/2, cy-2, 'C_r = R − r', 'start', O)
        else:
            s += ln(*p1, *p2, O, 3) + leader(cx+RO+6, cy-RO+4, cx+2, (p1[1]+p2[1])/2, 'C_r', 'start', O)
    if 'F' in hl: s += ar(jx, jy-74, jx, jy-12, R, w=3) + lb(jx+10, jy-50, 'F', R, 'start')
    if 'N' in hl: s += arc_ar(jx, jy, 58, 30, 150, G, 2.5) + lb(jx, jy+76, 'N', G)
    if 'T' in hl: s += arc_ar(jx, jy, 58, 150, 30, O, 3) + lb(jx, jy+76, 'T', O)
    if 'fF' in hl:
        x, y = P_(jx, jy, RJ, 180)
        s += ar(x, y+8, x, y+62, O, w=3) + lb(x-10, y+50, 'fF', O, 'end')
    if 'v' in hl:
        x, y = P_(jx, jy, RJ, 0)
        s += ar(x-6, y-30, x-6, y+40, G, w=2.5) + lb(x-16, y-26, 'v', G, 'end')
    if 'mu' in hl: s += leader(cx-RO+4, cy-RO-6, *P_(cx, cy, RB-10, 230), 'oil film μ', 'start', M)
    if 'Hg' in hl:
        s += leader(cx+RO+20, cy-RO+10, *P_(cx, cy, RB-8, 300), 'film friction heat', 'start', O) + lb(cx+RO+20, cy-RO+36, 'H_g', O, 'start')
    if side:
        x1, x2, yc, hb, hs = 350, 470, 215, 77, 50
        s += rc(x1-30, yc-hs, x2-x1+60, 2*hs, WELL, K, 2)                # shaft
        s += rc(x1, yc-hb, x2-x1, hb-hs, H) + rc(x1, yc+hs, x2-x1, hb-hs, H)  # housing halves
        s += rc(x1, yc-hs, x2-x1, 2*hs, SAND if 'P' in hl else WELL, K, 0) if 'P' in hl or 'Ld' in hl else ''
        s += cl(x1-44, yc, x2+44, yc)
        s += dim(x1, x2, yc+hb+18, 'L', G, off=0)
        s += vdim(x2+52, yc-hs, yc+hs, 'd' if 'd' in hl else 'D', G)
        if 'P' in hl:
            for i in range(5):
                x = x1+12+i*24; s += ar(x, yc-hs+2, x, yc-hs+26, R, w=1.6)
            s += lb((x1+x2)/2, yc+14, 'P', R) + sm((x1+x2)/2, yc+34, 'on area L·d', R)
        if 'Hd' in hl:
            for i in range(3):
                x = x1+24+i*36; s += p(f'M{x} {yc-hb-4}q-8 -10 0 -20q8 -10 0 -20', O, w=2.5)
            s += lb((x1+x2)/2, yc-hb-58, 'H_d', O)
        if 'dt' in hl:
            s += leader(x1-34, yc-hb-36, x1+10, yc-hb+10, 't_b', 'end', R) + sm(x2+30, yc-hb-30, 'air t_o', M, 'start')
    return s

D['md-brg-clearance'] = (journal(('R', 'r', 'Cr'), ecc=0), None)
D['md-brg-ecc'] = (journal(('O', 'e', 'ho', 'Cr')), None)
D['md-brg-ho'] = (journal(('O', 'e', 'R', 'r', 'ho')), None)
D['md-brg-sommerfeld'] = (journal(('N', 'r', 'mu', 'P', 'd'), side=True), None)
D['md-brg-petroff-f'] = (journal(('N', 'r', 'Cr', 'P', 'd'), side=True), None)
D['md-brg-bm'] = (journal(('N', 'mu', 'P', 'd'), side=True), None)
D['md-brg-press'] = (journal(('F', 'P', 'd'), side=True), None)
D['md-brg-hd-btu'] = (journal(('Hd',), side=True), None)
D['md-brg-hd-mckee'] = (journal(('Hd', 'dt'), side=True), None)
D['md-brg-petroff-t'] = (journal(('F', 'T', 'd2', 'fF')), None)
D['md-brg-hg'] = (journal(('F', 'N', 'v', 'Hg')), None)
