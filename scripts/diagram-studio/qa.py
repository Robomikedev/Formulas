import os
# Layout QA for diagrams: label/label overlap, label over drawn lines, out of canvas,
# collision with formula chip, fonts outside the house pair, colours dark mode can't map.
import sys, os, re, json, subprocess, tempfile
import xml.etree.ElementTree as ET
from PIL import Image, ImageFont
NS = '{http://www.w3.org/2000/svg}'
ET.register_namespace('', 'http://www.w3.org/2000/svg')
FD = os.path.expanduser('~/.fonts')
FONTS = {}
def font(fam, size):
    key = (fam, round(size))
    if key not in FONTS:
        f = 'space-grotesk-latin-600-normal.ttf' if 'Grotesk' in fam else 'jetbrains-mono-latin-600-normal.ttf'
        FONTS[key] = ImageFont.truetype(os.path.join(FD, f), max(6, round(size)))
    return FONTS[key]
MAPPED = {'#181818','#141414','#000000','#000','black','#ffffff','#fff','white','#d45432','#bd4424','#fbeae4','#2b7a57','#e3f1ea','#b87b14','#fbf1d6','#5e5c56','#7d7a72','#cfcac0','#d4cfc5','#edeae2','#f6f4ef','none','transparent','#eceae2','#e2ded5','#d8d5ca','#fffdf8','#dcebe3','#8a867c','#ada89e','#e3eef2','#4c8fb0','#f4c7a8','#f6dfa0','#f6e6c4'}

def text_boxes(root, vbw, vbh):
    boxes = []
    skip = set()
    for gg in root.iter(NS+'g'):
        if gg.get('transform'):
            for e in gg.iter(NS+'text'): skip.add(id(e))
    for e in root.iter(NS+'text'):
        if id(e) in skip: continue
        fam = e.get('font-family') or ''
        size = float(e.get('font-size') or 16)
        x = float(e.get('x') or 0); y = float(e.get('y') or 0)
        if e.get('transform'): continue
        w = 0
        f0 = font(fam, size)
        if e.text: w += f0.getlength(e.text)
        for c in e:
            fs = size*0.7 if c.get('font-size') == '70%' else size
            if c.text: w += font(fam, fs).getlength(c.text)
            if c.tail: w += f0.getlength(c.tail)
        a = e.get('text-anchor') or 'start'
        x0 = x - w/2 if a == 'middle' else x - w if a == 'end' else x
        boxes.append(dict(txt=''.join(e.itertext()), x0=x0, x1=x0+w, y0=y-size*0.74, y1=y+size*0.22, size=size, fam=fam, y=y))
    return boxes

def ov(a, b):
    w = min(a['x1'], b['x1']) - max(a['x0'], b['x0']); h = min(a['y1'], b['y1']) - max(a['y0'], b['y0'])
    return max(0, w)*max(0, h)

def check(path, render=True):
    s = open(path, encoding='utf8').read()
    issues = []
    try: root = ET.fromstring(s)
    except Exception as ex: return [('xml', str(ex))]
    vb = [float(v) for v in (root.get('viewBox') or '0 0 560 420').split()]
    W_, H_ = vb[2], vb[3]
    if (W_, H_) != (560, 420): issues.append(('canvas', f'{W_:g}x{H_:g}'))
    B = text_boxes(root, W_, H_)
    for b in B:
        if 'Grotesk' not in b['fam'] and 'JetBrains' not in b['fam']: issues.append(('font', f'{b["fam"] or "none"}: {b["txt"][:30]}'))
        if b['x0'] < 2 or b['x1'] > W_-2 or b['y0'] < 0 or b['y1'] > H_: issues.append(('clip', b['txt'][:40]))
    chipb = [b for b in B if abs(b['y']-32) < 0.5 and 'JetBrains' in b['fam']]
    chipbox = None
    for r in root.iter(NS+'rect'):
        if r.get('y') == '12' and r.get('height') == '30': chipbox = dict(x0=float(r.get('x')), x1=float(r.get('x'))+float(r.get('width')), y0=12, y1=42)
    if not chipbox: issues.append(('nochip', ''))
    for i, a in enumerate(B):
        if a in chipb: continue
        if chipbox and ov(a, chipbox) > 4: issues.append(('chip-overlap', a['txt'][:40]))
        for b in B[i+1:]:
            if b in chipb: continue
            o = ov(a, b)
            if o > 0.12*min((a['x1']-a['x0'])*(a['y1']-a['y0']), (b['x1']-b['x0'])*(b['y1']-b['y0'])):
                issues.append(('text-overlap', f'{a["txt"][:25]} / {b["txt"][:25]}'))
    for c in set(re.findall(r'(?:fill|stroke|stop-color)="(#[0-9A-Fa-f]{3,6}|[a-z]+)"', s)):
        if c.lower() not in MAPPED and not c.startswith('url'): issues.append(('color', c))
    if render:
        g = re.sub(r'<text\b.*?</text>', '', s, flags=re.S)
        # drop hatch so only drawn strokes count
        g = re.sub(r'fill="url\(#H[^"]*\)"', 'fill="none"', g)
        tmp = tempfile.NamedTemporaryFile(suffix='.svg', delete=False); tmp.write(g.encode()); tmp.close()
        png = tmp.name + '.png'
        subprocess.run(['rsvg-convert', '-w', str(int(W_)), '-h', str(int(H_)), '-b', 'white', tmp.name, '-o', png], capture_output=True)
        im = Image.open(png).convert('L'); px = im.load()
        for b in B:
            if b in chipb or b['y'] > 395: continue
            x0, x1 = int(max(0, b['x0']+1)), int(min(W_-1, b['x1']-1)); y0, y1 = int(max(0, b['y0']+1)), int(min(H_-1, b['y1']-1))
            tot = max(1, (x1-x0)*(y1-y0)); dark = 0
            for yy in range(y0, y1):
                for xx in range(x0, x1):
                    if px[xx, yy] < 120: dark += 1
            if dark/tot > 0.06: issues.append(('over-lines', f'{b["txt"][:40]} ({dark/tot:.0%})'))
        os.unlink(tmp.name); os.unlink(png)
    return issues

if __name__ == '__main__':
    files = sys.argv[1:] if sys.argv[1] != '-f' else open(sys.argv[2]).read().split()
    root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
    tot = 0; rep = {}
    for f in files:
        full = f if f.startswith('/') else os.path.join(root, f)
        iss = [i for i in check(full) if i[0] != 'color']
        if iss: rep[f] = iss; tot += 1
    for f, iss in rep.items():
        print(os.path.basename(f)[:-4], '::', '; '.join(f'{a}:{b}' for a, b in iss))
    print(f'{tot}/{len(files)} files with issues')
