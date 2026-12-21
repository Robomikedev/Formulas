# Remove explanatory sentences from inside diagrams: the one-line caption already explains.
# Kept: symbols, values, short part names. Removed: muted notes with 2+ real words, and any
# label with 4+ real words. A leader line that pointed at a removed note goes too.
import sys, os, re, glob, math
import xml.etree.ElementTree as ET
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
Q = lambda t: f'{{{NS}}}{t}'
MUTED = '#5E5C56'
STOP = {'a', 'an', 'of', 'in', 'to', 'the', 'and', 'or', 'is', 'at', 'by', 'on', 'for', 'as', 'be', 'it', 'no', 'up', 'one', 'per', 'cos', 'sin', 'tan', 'log', 'ln', 'e', 'i', 'x', 'y'}
FUNC = {'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'log', 'det', 'max', 'min', 'exp'}
def real_words(t):
    return [w for w in re.findall(r'[A-Za-z]{3,}', t) if w.lower() not in FUNC]
def is_note(e, has_leader=False):
    t = ''.join(e.itertext()).strip()
    n = len(real_words(t))
    if n >= 4: return True
    if (e.get('fill') or '').upper() == MUTED and n >= 3 and not has_leader: return True
    return False
def leaders(root):
    out = []
    for el in root.iter(Q('path')):
        m = re.fullmatch(r'M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)', (el.get('d') or '').strip())
        if m and (el.get('stroke') or '').upper() == MUTED and el.get('stroke-width') in ('1', '1.0'):
            out.append((el, *map(float, m.groups())))
    return out
def tbox(e):
    x, y = float(e.get('x', 0)), float(e.get('y', 0)); z = float(e.get('font-size', 14))
    w = len(''.join(e.itertext()))*z*0.56; a = e.get('text-anchor', 'start')
    x0 = x if a == 'start' else x - w if a == 'end' else x - w/2
    return x0, y - z, x0 + w, y + 4
def near(px, py, b, d=10):
    return b[0] - d <= px <= b[2] + d and b[1] - d <= py <= b[3] + d
def process(path, dry=False):
    root = ET.parse(path).getroot()
    removed = []
    parents = {c: p for p in root.iter() for c in p}
    L = leaders(root)
    for e in list(root.iter(Q('text'))):
        if e.get('y') in ('32', '403', '405') and parents.get(e) is root: continue
        if 'Mono' in (e.get('font-family') or ''): continue   # chip and caption text
        b = tbox(e)
        if is_note(e, any(near(sx, sy, b) for _, _, _, sx, sy in L)): removed.append(e)
    # a removed note's second line goes too
    changed = True
    while changed:
        changed = False
        for e in list(root.iter(Q('text'))):
            if e in removed or (e.get('fill') or '').upper() != MUTED or parents.get(e) is root and e.get('y') in ('32', '403', '405'): continue
            for r in removed:
                if r.get('x') == e.get('x') and r.get('text-anchor') == e.get('text-anchor') and parents[r] is parents[e] and abs(float(r.get('y')) - float(e.get('y'))) <= 26:
                    removed.append(e); changed = True; break
    if not removed: return []
    # a note that names one of the formula's symbols shrinks to just that symbol
    chip = next((e for e in root if e.tag == Q('text') and e.get('y') == '32'), None)
    subs, singles = set(), set()
    if chip is not None:
        prev = chip.text or ''
        for c in chip:
            if c.get('baseline-shift') == 'sub' and re.search(r'[A-Za-zα-ωΔΣθ]$', prev):
                subs.add((prev[-1], (c.text or '').strip()))
            prev = (c.text or '') + (c.tail or '')
        flat = (chip.text or '') + ''.join((c.text or '') + (c.tail or '') for c in chip if c.get('baseline-shift') != 'sub')
        singles = set(re.findall(r'(?<![A-Za-z0-9])([A-Zα-ωΔΣθ])(?![A-Za-z0-9])', flat))
    kept = []
    for e in removed:
        txt = ''.join(e.itertext())
        if len(real_words(txt)) > 6: continue
        hit = None
        for base, sb in subs:
            if re.search(r'(?<![A-Za-z])' + re.escape(base + sb) + r'(?![A-Za-z])', txt): hit = (base, sb); break
        if not hit:
            m = [w for w in re.findall(r'(?<![A-Za-z0-9])([A-Zα-ωΔΣθ])(?![A-Za-z0-9])', txt) if w in singles]
            if m: hit = (m[0], '')
        if hit:
            for c in list(e): e.remove(c)
            e.text = hit[0]
            if hit[1]:
                t_ = ET.SubElement(e, Q('tspan'), {'baseline-shift': 'sub', 'font-size': '70%'}); t_.text = hit[1]
            kept.append(e)
    removed = [e for e in removed if e not in kept]
    if not removed: return [f'→ {"".join(e.itertext())}' for e in kept] if kept else []
    boxes = [tbox(e) for e in removed]
    for e in removed: parents[e].remove(e)
    # leader lines: thin muted single segment with one end at a removed note; drop it and its end dot
    for el in list(root.iter(Q('path'))):
        d = el.get('d', '')
        m = re.fullmatch(r'M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)', d.strip())
        if not m or (el.get('stroke') or '').upper() != MUTED or el.get('stroke-width') not in ('1', '1.0'): continue
        tx, ty, sx, sy = map(float, m.groups())
        if any(near(sx, sy, b) for b in boxes):
            parents[el].remove(el)
            for c in list(root.iter(Q('circle'))):
                if c.get('r') == '2.2' and abs(float(c.get('cx')) - tx) < 0.6 and abs(float(c.get('cy')) - ty) < 0.6:
                    parents[c].remove(c)
    if not dry:
        open(path, 'w', encoding='utf8').write('<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding='unicode') + '\n')
    return [''.join(e.itertext()) for e in removed] + [f'→ {"".join(e.itertext())}' for e in kept]
if __name__ == '__main__':
    dry = sys.argv[1] == 'dry'
    files = sorted(glob.glob(os.path.join(sys.argv[2], 'diagrams', '**', '*.svg'), recursive=True))
    tot = nf = 0
    for f in files:
        r = process(f, dry)
        if r:
            nf += 1; tot += len(r)
            if dry: print(os.path.basename(f)[:-4], '|', ' ‖ '.join(r))
    print(tot, 'notes removed from', nf, 'diagrams')
