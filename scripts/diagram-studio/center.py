# Centre each diagram's drawing in the space between the formula chip and the caption.
# The chip (top) and caption (bottom) stay put; everything else is wrapped in one
# <g class="body" transform="translate(dx dy)"> group. Safe to run repeatedly.
import sys, os, re, glob, subprocess, tempfile, copy
import xml.etree.ElementTree as ET
from PIL import Image
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
Q = lambda t: f'{{{NS}}}{t}'
TOP, BOT_CAP, BOT_NOCAP = 50, 390, 404   # usable band (chip ends at 42, caption text starts ~395)

def classify(root):
    keep, body, bg = [], [], []
    for el in list(root):
        tag = el.tag.split('}')[1]
        if tag in ('defs', 'style', 'title', 'desc'): keep.append(el); continue
        if tag == 'rect' and el.get('y') == '12' and el.get('height') == '30': keep.append(el); continue
        if tag == 'text' and el.get('y') == '32' and 'Mono' in (el.get('font-family') or ''): keep.append(el); continue
        if tag == 'text' and el.get('y') in ('403', '405') and 'Mono' in (el.get('font-family') or ''): keep.append(el); continue
        if tag == 'rect' and el.get('width') in ('560', '100%') and el.get('height') in ('420', '100%'): bg.append(el); continue
        body.append(el)
    return keep, body, bg

def unwrap(root):
    """Undo a previous centring group so the measurement starts fresh."""
    for i, el in enumerate(list(root)):
        if el.tag == Q('g') and el.get('class') == 'body':
            root.remove(el)
            for j, c in enumerate(list(el)): root.insert(i + j, c)
            return True
    return False

def bbox_of(svg_text):
    tmp = tempfile.NamedTemporaryFile(suffix='.svg', delete=False); tmp.write(svg_text.encode()); tmp.close()
    png = tmp.name + '.png'
    subprocess.run(['rsvg-convert', '-w', '560', '-h', '420', tmp.name, '-o', png], capture_output=True)
    im = Image.open(png).convert('RGBA'); a = im.split()[3].point(lambda v: 255 if v > 24 else 0)
    bb = a.getbbox(); os.unlink(tmp.name); os.unlink(png)
    return bb

def process(path, dry=False):
    src = open(path, encoding='utf8').read()
    root = ET.fromstring(src)
    unwrap(root)
    keep, body, bg = classify(root)
    if not body: return None
    has_cap = any(e.tag == Q('text') and e.get('y') in ('403', '405') for e in keep)
    # measure body only (keep defs so hatches/markers render)
    probe = ET.Element(Q('svg'), {'viewBox': root.get('viewBox') or '0 0 560 420'})
    for e in keep:
        if e.tag in (Q('defs'), Q('style')): probe.append(copy.deepcopy(e))
    for e in body: probe.append(copy.deepcopy(e))
    bb = bbox_of(ET.tostring(probe, encoding='unicode'))
    if not bb: return None
    x0, y0, x1, y1 = bb
    # Balance on the drawing itself: labels hanging off one side should not pull the
    # picture off-centre, so measure the shapes with all text removed.
    shapes = copy.deepcopy(probe)
    def strip_text(el):
        for c in list(el):
            if c.tag == Q('text'): el.remove(c)
            else: strip_text(c)
    strip_text(shapes)
    sb = bbox_of(ET.tostring(shapes, encoding='unicode')) or bb
    if (sb[2] - sb[0]) * (sb[3] - sb[1]) < 0.15 * (x1 - x0) * (y1 - y0): sb = bb   # mostly text: use everything
    sx0, sy0, sx1, sy1 = sb
    bot = BOT_CAP if has_cap else BOT_NOCAP
    dx = round(280 - (0.8*(sx0 + sx1) + 0.2*(x0 + x1))/2)
    dy = round((TOP + bot)/2 - (0.5*(sy0 + sy1) + 0.5*(y0 + y1))/2)
    # never push content off the canvas or into the chip/caption if it already fits
    if y1 - y0 <= bot - TOP:
        dy = max(TOP - y0, min(bot - y1, dy))
    else:
        dy = round(TOP - y0 + ((bot - TOP) - (y1 - y0))/2)
    if x1 - x0 <= 540: dx = max(10 - x0, min(550 - x1, dx))
    else: dx = round(280 - (x0 + x1)/2)
    if abs(dx) <= 3 and abs(dy) <= 3: dx = dy = 0
    # rebuild: defs/bg first, then chip, then the body group, then caption
    for el in list(root): root.remove(el)
    defs = [e for e in keep if e.tag in (Q('defs'), Q('style'), Q('title'), Q('desc'))]
    chip = [e for e in keep if e not in defs and not (e.tag == Q('text') and e.get('y') in ('403', '405'))]
    cap = [e for e in keep if e.tag == Q('text') and e.get('y') in ('403', '405')]
    for e in defs + bg + chip: root.append(e)
    if dx or dy:
        g = ET.SubElement(root, Q('g'), {'class': 'body', 'transform': f'translate({dx} {dy})'})
        for e in body: g.append(e)
    else:
        for e in body: root.append(e)
    for e in cap: root.append(e)
    if not dry:
        out = '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding='unicode') + '\n'
        open(path, 'w', encoding='utf8').write(out)
    return dx, dy, (x0, y0, x1, y1)

if __name__ == '__main__':
    root_dir = sys.argv[1]
    files = sorted(glob.glob(os.path.join(root_dir, 'diagrams', '**', '*.svg'), recursive=True)) if os.path.isdir(root_dir) else sys.argv[1:]
    moved = 0
    for f in files:
        r = process(f)
        if r and (r[0] or r[1]): moved += 1
    print(f'{moved}/{len(files)} diagrams re-centred')
