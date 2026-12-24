# House-style SVG library for the Formulas app diagrams.
# Mirrors the "new style": 560x420, formula chip at top (JetBrains Mono 13),
# Space Grotesk 600 labels, one-line JetBrains Mono caption at y=405.
import re, math, os, json

K, R, G, O, M = '#181818', '#D45432', '#2B7A57', '#B87B14', '#5E5C56'
W = '#FFFDF8'        # paper / surface
WELL = '#ECEAE2'     # light neutral fill
SAGE = '#DCEBE3'     # light green fill
STEEL = '#ADA89E'    # metal (theme var --svg-steel)
BLUE = '#E3EEF2'     # water / air
PEACH = '#F4C7A8'    # hot
SAND = '#F6E6C4'     # ochre soft
AUX = '#7D7A72'
SANS = "'Space Grotesk',system-ui,sans-serif"
MONO = "'JetBrains Mono',ui-monospace,monospace"
H = 'url(#H)'

def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def sup(s):
    return re.sub(r'\^(\{[^}]*\}|\([^)]*\)|.)', lambda m: f'<tspan baseline-shift="super" font-size="70%">{m[1][1:-1] if m[1][0] in "({" else m[1]}</tspan>', s)

def sb(s):
    s = esc(s)
    s = sup(s)
    return re.sub(r'_(\{[^}]*\}|.)', lambda m: f'<tspan baseline-shift="sub" font-size="70%">{m[1].strip("{}")}</tspan>', s)

def t(x, y, s, c=K, z=18, f=SANS, a='middle', w=600, rot=None, it=False):
    tr = f' transform="rotate({rot} {x} {y})"' if rot is not None else ''
    st = 'italic' if it else 'normal'
    return (f'<text x="{fmt(x)}" y="{fmt(y)}" fill="{c}" font-size="{z}" font-weight="{w}" font-family="{f}" '
            f'font-style="{st}" text-anchor="{a}"{tr}>{sb(s)}</text>')

def lb(x, y, s, c=K, a='middle', z=18): return t(x, y, s, c, z, SANS, a)
def sm(x, y, s, c=M, a='middle', z=14): return t(x, y, s, c, z, SANS, a, 600)
def n(x, y, s, c=M, z=13, a='middle'): return t(x, y, s, c, z, MONO, a)

def fmt(v):
    if isinstance(v, float):
        v = round(v, 1)
        return str(int(v)) if v == int(v) else str(v)
    return str(v)

def p(d, c=K, fill='none', w=1.5, x=''):
    return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" stroke-linejoin="round" stroke-linecap="round" {x}/>'.replace(' />', '/>')

def dash(d, c=M, w=1.2, da='5 4'): return p(d, c, w=w, x=f'stroke-dasharray="{da}"')
def ln(x1, y1, x2, y2, c=K, w=1.5): return p(f'M{fmt(x1)} {fmt(y1)}L{fmt(x2)} {fmt(y2)}', c, w=w)
def cl(x1, y1, x2, y2, c=M): return p(f'M{fmt(x1)} {fmt(y1)}L{fmt(x2)} {fmt(y2)}', c, w=1, x='stroke-dasharray="14 4 3 4"')  # centre line

def rc(x, y, w, h, fill=H, c=K, r=0, sw=1.5):
    return f'<rect x="{fmt(x)}" y="{fmt(y)}" width="{fmt(w)}" height="{fmt(h)}" rx="{fmt(r)}" fill="{fill}" stroke="{c}" stroke-width="{sw}"/>'

def ci(x, y, r, fill=W, c=K, sw=1.5):
    return f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="{fmt(r)}" fill="{fill}" stroke="{c}" stroke-width="{sw}"/>'

def el(x, y, rx, ry, fill=W, c=K, sw=1.5):
    return f'<ellipse cx="{fmt(x)}" cy="{fmt(y)}" rx="{fmt(rx)}" ry="{fmt(ry)}" fill="{fill}" stroke="{c}" stroke-width="{sw}"/>'

def poly(pts, fill=H, c=K, w=1.5):
    return p('M' + 'L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts) + 'Z', c, fill, w)

def pl(pts, c=K, w=1.5):
    return p('M' + 'L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts), c, w=w)

MK = {R: 'r', G: 'g', O: 'o', K: 'k'}
def ar(x1, y1, x2, y2, c=R, two=False, w=2):
    k = MK.get(c, 'k'); s = f' marker-start="url(#{k})"' if two else ''
    return p(f'M{fmt(x1)} {fmt(y1)}L{fmt(x2)} {fmt(y2)}', c, w=w, x=f'marker-end="url(#{k})"{s}')

def arc_ar(cx, cy, r, a1, a2, c=R, w=2.5, two=False):
    """Curved arrow along a circle from angle a1 to a2 (degrees, SVG coords: 0=east, 90=south)."""
    x1, y1 = cx + r * math.cos(math.radians(a1)), cy + r * math.sin(math.radians(a1))
    x2, y2 = cx + r * math.cos(math.radians(a2)), cy + r * math.sin(math.radians(a2))
    large = 1 if abs(a2 - a1) > 180 else 0; sweep = 1 if a2 > a1 else 0
    k = MK.get(c, 'k'); s = f' marker-start="url(#{k})"' if two else ''
    return p(f'M{fmt(x1)} {fmt(y1)}A{r} {r} 0 {large} {sweep} {fmt(x2)} {fmt(y2)}', c, w=w, x=f'marker-end="url(#{k})"{s}')

def dim(x1, x2, y, s, c=G, ext=9, off=26):
    return p(f'M{fmt(x1)} {fmt(y-ext)}v{2*ext}M{fmt(x2)} {fmt(y-ext)}v{2*ext}', c, w=1) + ar(x1, y, x2, y, c, True, 1.5) + (t((x1+x2)/2, y+off, s, c) if s else '')

def vdim(x, y1, y2, s, c=G, side=1, ext=9, off=14):
    a = 'start' if side > 0 else 'end'
    return p(f'M{fmt(x-ext)} {fmt(y1)}h{2*ext}M{fmt(x-ext)} {fmt(y2)}h{2*ext}', c, w=1) + ar(x, y1, x, y2, c, True, 1.5) + (t(x + side*off, (y1+y2)/2 + 6, s, c, a=a) if s else '')

def adim(cx, cy, r, a1, a2, s, c=O, lr=None):
    """Angle arc with label."""
    x1, y1 = cx + r*math.cos(math.radians(a1)), cy + r*math.sin(math.radians(a1))
    x2, y2 = cx + r*math.cos(math.radians(a2)), cy + r*math.sin(math.radians(a2))
    large = 1 if abs(a2-a1) > 180 else 0; sweep = 1 if a2 > a1 else 0
    am = math.radians((a1+a2)/2); lr = lr or r + 18
    return p(f'M{fmt(x1)} {fmt(y1)}A{r} {r} 0 {large} {sweep} {fmt(x2)} {fmt(y2)}', c, w=2) + t(cx+lr*math.cos(am), cy+lr*math.sin(am)+6, s, c)

def leader(x, y, tx, ty, s, a='start', c=M, z=14):
    """Note at (x, y) with a thin leader to (tx, ty); the line meets the end of the text nearest the target."""
    plain = re.sub(r'[_^]\{([^}]*)\}|[_^](.)', lambda m: m[1] or m[2], s)
    w = len(plain)*z*0.56
    x0 = x if a == 'start' else x - w if a == 'end' else x - w/2
    x1 = x0 + w
    if tx < x0 - 2: sx, sy = x0 - 4, y - z*0.35
    elif tx > x1 + 2: sx, sy = x1 + 4, y - z*0.35
    else: sx, sy = min(max(tx, x0), x1), (y + 5 if ty > y else y - z - 2)
    return p(f'M{fmt(tx)} {fmt(ty)}L{fmt(sx)} {fmt(sy)}', M, w=1) + ci(tx, ty, 2.2, M, M, 1) + sm(x, y, s, c, a, z)

def dot(x, y, c=R, r=5): return ci(x, y, r, c, c, 1)
def g(body, tr): return f'<g transform="{tr}">{body}</g>'

# ---------------- hatch / ground ----------------
def ground(x1, x2, y, c=K):
    s = ln(x1, y, x2, y, c, 2)
    s += ''.join(ln(x, y, x-10, y+12, M, 1.2) for x in range(int(x1)+12, int(x2)+1, 14))
    return s

def wallv(x, y1, y2, side=-1):
    s = ln(x, y1, x, y2, K, 2.5)
    s += ''.join(ln(x, y, x+side*12, y+10, M, 1.2) for y in range(int(y1)+6, int(y2), 14))
    return s

def pin_support(x, y):
    return poly([(x, y), (x-18, y+28), (x+18, y+28)], WELL) + ci(x, y, 4.5, W) + ground(x-28, x+28, y+28)

def roller_support(x, y):
    return poly([(x, y), (x-16, y+22), (x+16, y+22)], WELL) + ci(x-9, y+28, 5.5, W) + ci(x+9, y+28, 5.5, W) + ground(x-28, x+28, y+34)

# ---------------- axes / charts ----------------
def axes(x0=80, y0=340, x1=500, y1=70, xl='x', yl='y', c=K):
    s = ar(x0-10, y0, x1, y0, K, w=1.6) + ar(x0, y0+10, x0, y1, K, w=1.6)
    s += t(x1+4, y0+24, xl, c, 18, a='end') + t(x0-14, y1+8, yl, c, 18, a='end')
    return s

def curve(fn, xa, xb, X, Y, steps=80, c=R, w=3):
    """Plot y=fn(x) for x in [xa,xb]; X,Y map data->px."""
    pts = [(X(xa + (xb-xa)*i/steps), Y(fn(xa + (xb-xa)*i/steps))) for i in range(steps+1)]
    return pl(pts, c, w)

def grid(x0, y0, x1, y1, dx, dy):
    s = ''
    x = x0
    while x <= x1 + 0.1: s += ln(x, y0, x, y1, '#CFCAC0', 0.8); x += dx
    y = y1
    while y <= y0 + 0.1: s += ln(x0, y, x1, y, '#CFCAC0', 0.8); y += dy
    return s

# ---------------- mechanical components ----------------
def gear_pts(cx, cy, r, T, rot=-90, add=.85, ded=1.1, thin=.04):
    """Outline of a real involute gear: pitch radius r, T teeth, the middle of one tooth at angle rot (degrees)."""
    m = 2*r/T; ra, rf = r+add*m, r-ded*m; pa = math.radians(25); rb = r*math.cos(pa); inv = lambda a: math.tan(a)-a
    half = math.pi/(2*T)-thin/T+inv(pa); ang = lambda q: half-inv(math.acos(min(1, rb/q))) if q > rb else half
    lo = max(rb, rf); fl = [lo+(ra-lo)*k/6 for k in range(7)]; pts = []
    if rf < rb: fl = [rf]+fl
    for i in range(T):
        c = math.radians(rot)+2*math.pi*i/T
        for q, sg in [(q, -1) for q in fl]+[(q, 1) for q in reversed(fl)]: a = c+sg*max(ang(q), .01); pts.append((cx+q*math.cos(a), cy+q*math.sin(a)))
    return pts

def mate(phi, T1, rot1, T2, internal=False):
    """Angle for gear 2 so its teeth fall in the spaces of gear 1; phi = direction from gear 1 to gear 2 (degrees)."""
    u = (phi-rot1)*T1/360; return phi-u*360/T2 if internal else phi+180+(u+.5)*360/T2

def gear(cx, cy, r, teeth=18, fill=H, hub=True, rot=-90, bore=None, depth=None):
    s = '<!--gear-->'+poly(gear_pts(cx, cy, r, teeth, rot), fill, K, 1.5)
    return s+ci(cx, cy, max(9, r*0.26), WELL)+ci(cx, cy, bore or max(4, r*0.1), W) if hub else s

def ring_gear(cx, cy, r, teeth, fill=SAGE, rot=-90, wall=20):
    """Internal gear: rot = middle of one tooth SPACE."""
    ro = r+2*r/teeth*1.1+wall; pts = gear_pts(cx, cy, r, teeth, rot, 1.1, .85, -.04)
    d = f'M{fmt(cx+ro)} {fmt(cy)}A{fmt(ro)} {fmt(ro)} 0 1 0 {fmt(cx-ro)} {fmt(cy)}A{fmt(ro)} {fmt(ro)} 0 1 0 {fmt(cx+ro)} {fmt(cy)}Z'
    return '<!--gear-->'+p(d+'M'+'L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts)+'Z', K, fill, 1.5, 'fill-rule="evenodd"')

def cutter(cx, cy, r, teeth=10, fill=STEEL):
    """Milling cutter: saw-like teeth."""
    pts = []
    for i in range(teeth): a = 2*math.pi*i/teeth; pts += [(cx+(r+4)*math.cos(a), cy+(r+4)*math.sin(a)), (cx+(r-12)*math.cos(a+.12), cy+(r-12)*math.sin(a+.12))]
    return "<!--gear-->"+poly(pts, fill, K, 1.5)

def rack(x1, x2, y, pitch=26, h=14, fill=H):
    pts = [(x1, y+h+22)]
    x = x1
    pts.append((x1, y+h))
    while x + pitch <= x2:
        pts += [(x+pitch*0.18, y+h), (x+pitch*0.32, y), (x+pitch*0.58, y), (x+pitch*0.72, y+h), (x+pitch, y+h)]
        x += pitch
    pts += [(x2, y+h), (x2, y+h+22)]
    return poly(pts, fill)

def shaft_h(x1, x2, cy, d, fill=WELL, key=False, cham=4):
    """Side view of a round shaft with chamfered ends and centre line."""
    r = d/2
    s = p(f'M{x1+cham} {cy-r}H{x2-cham}L{x2} {cy-r+cham}V{cy+r-cham}L{x2-cham} {cy+r}H{x1+cham}L{x1} {cy+r-cham}V{cy-r+cham}Z', K, fill)
    s += ln(x1+cham, cy-r+cham*0, x1+cham, cy+r, M, 0.8) + ln(x2-cham, cy-r, x2-cham, cy+r, M, 0.8)
    if key: s += rc((x1+x2)/2-30, cy-r, 60, d*0.22, W, K, 2, 1.2)
    return s + cl(x1-18, cy, x2+18, cy)

def shaft_end(cx, cy, r, fill=WELL, hollow=0, key=False):
    """End (cross-section) view of a shaft."""
    s = ci(cx, cy, r, H if fill == H else fill)
    if hollow: s += ci(cx, cy, hollow, W)
    if key: s += rc(cx-r*0.13, cy-r-1, r*0.26, r*0.28, W, K, 0, 1.2)
    return s + cl(cx-r-14, cy, cx+r+14, cy) + cl(cx, cy-r-14, cx, cy+r+14)

def hexnut_side(x, y, w=56, h=26, fill=WELL):
    s = rc(x-w/2, y, w, h, fill, K, 3)
    s += ln(x-w/6, y, x-w/6, y+h, M, 1) + ln(x+w/6, y, x+w/6, y+h, M, 1)
    return s

def bolt_v(x, ytop, L, d=24, head=True, nut_y=None, thread_from=None):
    """Vertical hex bolt (side view): head on top, threaded shank."""
    s = ''
    if head: s += hexnut_side(x, ytop-22, d*2.2, 22)
    s += rc(x-d/2, ytop, d, L, WELL, K, 0)
    tf = thread_from if thread_from is not None else ytop + L*0.45
    yy = tf
    while yy < ytop + L - 3:
        s += ln(x-d/2, yy, x+d/2, yy+5, M, 1); yy += 6
    s += cl(x, ytop-30, x, ytop+L+12)
    if nut_y is not None: s += hexnut_side(x, nut_y, d*2.2, 20)
    return s

def spring_v(x, y1, y2, r=28, coils=8, c=K, w=3, fill_ends=True):
    """Side-view helical compression spring between y1 (top) and y2."""
    s = ''
    step = (y2-y1)/coils
    d = ''
    for i in range(coils):
        ya = y1 + i*step
        d += f'M{fmt(x-r)} {fmt(ya+step*0.5)}L{fmt(x+r)} {fmt(ya)}' if i == 0 else ''
    # front coils
    pts = []
    for i in range(coils*2+1):
        yy = y1 + i*step/2
        xx = x - r if i % 2 == 0 else x + r
        pts.append((xx, yy))
    s += pl(pts, c, w)
    # back coils (thin, muted)
    back = []
    for i in range(coils*2+1):
        yy = y1 + i*step/2 + step/4
        if yy > y2: break
        xx = x + r if i % 2 == 0 else x - r
        back.append((xx, yy))
    s = pl(back, '#B5B0A6', w*0.7) + s
    return s

def spring_h(x1, x2, y, r=20, coils=8, c=K, w=2.5):
    pts = [(x1, y)]
    step = (x2-x1-20)/(coils*2)
    for i in range(coils*2):
        pts.append((x1+10+step*(i+0.5), y + (-r if i % 2 == 0 else r)))
    pts += [(x2-10, y), (x2, y)]
    return pl(pts, c, w)

def pulley(cx, cy, r, fill=WELL, spokes=6, groove=False, hub=0.28):
    s = ci(cx, cy, r, fill) + ci(cx, cy, r*0.82, W)
    for i in range(spokes):
        a = 2*math.pi*i/spokes + math.pi/spokes
        s += ln(cx + r*hub*math.cos(a), cy + r*hub*math.sin(a), cx + r*0.82*math.cos(a), cy + r*0.82*math.sin(a), K, 4 if r > 50 else 3)
    s += ci(cx, cy, r*hub, WELL) + ci(cx, cy, r*0.1, W)
    if groove: s += ci(cx, cy, r*0.92, 'none', M, 1)
    return s

def belt_open(c1, r1, c2, r2, c=O, w=4):
    """Open belt around two pulleys (centres on same horizontal line)."""
    (x1, y1), (x2, y2) = c1, c2
    dx, dy = x2-x1, y2-y1; D = math.hypot(dx, dy)
    ang = math.atan2(dy, dx); beta = math.asin((r1-r2)/D)
    a_top = ang - math.pi/2 + beta; a_bot = ang + math.pi/2 - beta; f1, f2 = int(r1 > r2), int(r2 > r1)   # the bigger pulley is wrapped more than half
    def pt(cx, cy, r, a): return cx + r*math.cos(a), cy + r*math.sin(a)
    t1 = pt(x1, y1, r1, a_top); t2 = pt(x2, y2, r2, a_top)
    b1 = pt(x1, y1, r1, a_bot); b2 = pt(x2, y2, r2, a_bot)
    return (ln(*t1, *t2, c, w) + ln(*b1, *b2, c, w) +
            p(f'M{fmt(t1[0])} {fmt(t1[1])}A{r1} {r1} 0 {f1} 0 {fmt(b1[0])} {fmt(b1[1])}', c, w=w) +
            p(f'M{fmt(t2[0])} {fmt(t2[1])}A{r2} {r2} 0 {f2} 1 {fmt(b2[0])} {fmt(b2[1])}', c, w=w))

def ball_bearing(cx, cy, ro, ri, balls=10):
    rm = (ro+ri)/2; br = (ro-ri)*0.32
    s = ci(cx, cy, ro, WELL) + ci(cx, cy, rm+br*0.95, W) + ci(cx, cy, rm-br*0.95, WELL) + ci(cx, cy, ri, W)
    for i in range(balls):
        a = 2*math.pi*i/balls
        s += ci(cx+rm*math.cos(a), cy+rm*math.sin(a), br, STEEL)
    return s

def plate(x, y, w, h, fill=H, label=None):
    s = rc(x, y, w, h, fill)
    if label: s += lb(x+w/2, y+h/2+6, label)
    return s

def rivet_side(x, y_top, y_bot, d=16):
    """Rivet through plates, side section: shank + two domed heads."""
    s = rc(x-d/2, y_top, d, y_bot-y_top, STEEL, K, 0)
    s += p(f'M{x-d} {y_top}A{d} {d*0.75} 0 0 1 {x+d} {y_top}Z', K, STEEL)
    s += p(f'M{x-d} {y_bot}A{d} {d*0.75} 0 0 0 {x+d} {y_bot}Z', K, STEEL)
    return s

def weld_fillet(x, y, s_, orient='ur'):
    """Right-triangle fillet weld bead at corner (x,y) with leg s_."""
    if orient == 'ur': pts = [(x, y), (x+s_, y), (x, y-s_)]
    elif orient == 'ul': pts = [(x, y), (x-s_, y), (x, y-s_)]
    elif orient == 'dr': pts = [(x, y), (x+s_, y), (x, y+s_)]
    else: pts = [(x, y), (x-s_, y), (x, y+s_)]
    return poly(pts, R, K, 1.2).replace(f'fill="{R}"', 'fill="#D45432" fill-opacity="0.55"')

def worm(x1, x2, cy, r, pitch=26, fill=WELL):
    """Side view of a worm: cylinder with slanted thread crests."""
    s = rc(x1, cy-r, x2-x1, 2*r, fill, K, 6)
    x = x1 + 8
    while x < x2 - 10:
        s += ln(x, cy+r, x+pitch*0.55, cy-r, K, 2)
        x += pitch
    s += rc(x1-40, cy-r*0.4, 40, r*0.8, WELL) + rc(x2, cy-r*0.4, 40, r*0.8, WELL)
    return s + cl(x1-55, cy, x2+55, cy)

def chain_links(x1, x2, y, pitch=30, rr=9):
    s = ''
    x = x1
    while x + pitch <= x2:
        s += rc(x-4, y-rr-3, pitch+8, 2*rr+6, WELL, K, rr+3)
        x += pitch
    x = x1
    while x <= x2:
        s += ci(x, y, rr, STEEL) + ci(x, y, 3, W); x += pitch
    return s

def sprocket(cx, cy, r, teeth=16, fill=H, rot=-90, rr=None):
    """Chain wheel: r = circle through the roller centres, one roller seat at angle rot, rr = roller radius."""
    pr = 2*r*math.sin(math.pi/teeth); rr = rr or pr*.3; pts = []
    for i in range(teeth):
        a = math.radians(rot)+2*math.pi*i/teeth; sx, sy = cx+r*math.cos(a), cy+r*math.sin(a)
        for k in range(9): b = a+math.pi+math.radians(-95+190*k/8)*-1; pts.append((sx+(rr+.8)*math.cos(b), sy+(rr+.8)*math.sin(b)))
        for q in (.42, .58): b = a+2*math.pi*q/teeth; pts.append((cx+(r+rr*1.15)*math.cos(b), cy+(r+rr*1.15)*math.sin(b)))
    return '<!--gear-->'+poly(pts, fill, K, 1.5)+ci(cx, cy, r*0.28, WELL)+ci(cx, cy, r*0.1, W)

def pressure_gauge(x, y, r=18, label=None):
    s = ci(x, y, r, W) + ln(x, y, x+r*0.6, y-r*0.5, R, 2) + ci(x, y, 2.5, K, K)
    s += ''.join(ln(x+r*0.75*math.cos(a), y+r*0.75*math.sin(a), x+r*0.95*math.cos(a), y+r*0.95*math.sin(a), M, 1) for a in [math.radians(d) for d in range(150, 391, 30)])
    s += rc(x-4, y+r, 8, 10, WELL, K, 0, 1)
    if label: s += sm(x, y-r-8, label)
    return s

def mass_block(x, y, w, h, label='m', fill=H):
    return rc(x, y, w, h, fill, K, 3) + lb(x+w/2, y+h/2+7, label)

def lever_fulcrum(x, y, s_=22):
    return poly([(x, y), (x-s_, y+s_*1.3), (x+s_, y+s_*1.3)], WELL) + ground(x-s_-12, x+s_+12, y+s_*1.3)

# ---------------- cash-flow / econ ----------------
def cashflow(n_periods, x0=70, x1=490, y=240, labels=None, ups=None, downs=None, upc=G, downc=R, tick_labels=True):
    """Time line with arrows. ups/downs: dict period->(length,label)."""
    s = ln(x0, y, x1, y, K, 2.2)
    step = (x1-x0)/n_periods
    for i in range(n_periods+1):
        xx = x0 + i*step
        s += ln(xx, y-6, xx, y+6, K, 1.6)
        if tick_labels:
            lab = (labels[i] if labels and i < len(labels) else str(i))
            below = not (downs and i in downs)
            if lab: s += sm(xx + (0 if below else 12), y+26 if below else y-12, lab, M, z=14)
    for d, c, sign in [(ups or {}, upc, -1), (downs or {}, downc, 1)]:
        for i, (L, lab) in d.items():
            xx = x0 + i*step
            s += ar(xx, y + sign*4, xx, y + sign*(L+4), c, w=2.4)
            if lab: s += t(xx, y + sign*(L+22) + (6 if sign > 0 else 0), lab, c, 16)
    return s

# ---------------- thermo/fluid components ----------------
def pump_sym(cx, cy, r=26, fill=W):
    return ci(cx, cy, r, fill) + poly([(cx-r*0.55, cy-r*0.6), (cx+r*0.75, cy), (cx-r*0.55, cy+r*0.6)], WELL, K, 1.2)

def tank(x, y, w, h, level=0.6, fill=BLUE):
    s = rc(x, y+h*(1-level), w, h*level, fill, 'none', 0)
    s += p(f'M{x} {y}V{y+h}H{x+w}V{y}', K, w=2.5)
    s += p(f'M{x} {y+h*(1-level)}h{w}', '#4C8FB0', w=1.5)
    return s

def pipe_h(x1, x2, y, d=18, fill=BLUE):
    return rc(x1, y-d/2, x2-x1, d, fill, 'none') + ln(x1, y-d/2, x2, y-d/2, K, 2) + ln(x1, y+d/2, x2, y+d/2, K, 2)

# ---------------- document assembly ----------------
SVG_COUNTER = [0]
def defs(k):
    d = (f'<pattern id="H-{k}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
         f'<rect width="10" height="10" fill="rgba(212,84,50,.08)"/><line y2="10" stroke="rgba(212,84,50,.22)" stroke-width="1.6"/></pattern>')
    d += ''.join(f'<marker id="{i}-{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
                 f'<path d="M1 1L9 5L1 9z" fill="{c}"/></marker>' for i, c in zip('rgok', [R, G, O, K]))
    return d

def chip_width(eq):
    plain = re.sub(r'[_{}^]', '', eq)
    return len(plain)*7.8 + 36

def chip(eq):
    w = chip_width(eq)
    z = 13
    if w > 536:
        z = max(10, 13*536/w); w = 536
    return rc(280-w/2, 12, w, 30, WELL, '#D8D5CA', 6) + n(280, 32, eq, K, round(z, 1))

def doc(fid, eq, body, cap, vb='0 0 560 420'):
    k = re.sub(r'[^A-Za-z0-9-]', '', fid)
    body = re.sub(r'url\(#([Hrgok])\)', lambda m: f'url(#{m[1]}-{k})', body)
    capsvg = n(280, 405, cap) if cap else ''
    return (f'<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" '
            f'aria-label="{esc(fid)} diagram"><defs>{defs(k)}</defs>{chip(eq) if eq else ""}{body}{capsvg}</svg>\n')

def flame(x, y, k=1):
    return (f'<g transform="translate({fmt(x)} {fmt(y)}) scale({k})">' + p('M0 0C-34 0-30-34-8-52C-8-34 6-34 6-64C30-40 40 0 0 0Z', R, PEACH)
            + p('M0-2C-16-2-12-22 0-32C2-20 16-14 0-2Z', O, '#F6DFA0') + '</g>')
