"""Draw real root signs: every "√" character becomes a hook with a bar over exactly what is under the root.
Also draws the bar over a letter (mean, centroid) and the arrow over a vector, which fonts place badly.
Run LAST (after build_cs, center, labelfix, finish): python3 scripts/diagram-studio/radical.py [files]
"""
import re, sys, glob, html, os, pathlib, unicodedata
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
TX = re.compile(r'<text\b([^>]*)>(.*?)</text>', re.S)
CL = {'(': ')', '[': ']', '{': '}'}

def parse(inner):
    out = []; st = [{}]
    for m in re.finditer(r'<tspan([^>]*)>|(</tspan>)|([^<]+)', inner):
        if m[2]: st.pop()
        elif m[3] is None: st.append({**st[-1], **dict(re.findall(r'([\w-]+)="([^"]*)"', m[1]))})
        else: out += [[c, ''.join(f' {k}="{v}"' for k, v in st[-1].items())] for c in html.unescape(m[3])]
    out = [[d, a] for c, a in out for d in (unicodedata.normalize('NFD', c) if '\u0304' in unicodedata.normalize('NFD', c) else c)]
    r = []
    for c in out:
        if c[0].isspace(): c[0] = ' '
        if c[0] == ' ' and (not r or r[-1][0] == ' '): continue
        if c[0] in '\u0304\u20d7':
            if r: r[-1].append(c[0])
            continue
        if c[0] in '∛∜':
            col = re.search(r' fill="[^"]+"', c[1]); r.append(['3' if c[0] == '∛' else '4', ' baseline-shift="85%" font-size="58%"'+(col[0] if col else ''), 'index']); c = ['√', c[1]]
        r.append(c)
    while r and r[-1][0] == ' ': r.pop()
    return r
HIT = re.compile('[√∛∜\u0304\u20d7ȳ]')
sh = lambda c: 'super' in c[1] or 'sub' in c[1]

def spans(ch, keep):
    """[(root char, first, last)] of char objects; removes brackets the bar makes needless."""
    R = []; drop = set()
    for i, c in enumerate(ch):
        if c[0] != '√': continue
        j = i+1
        while j < len(ch) and ch[j][0] == ' ': j += 1
        if j >= len(ch): R.append((c, None, None)); continue
        if ch[j][0] in CL:
            o, n, k = ch[j][0], 0, j
            while k < len(ch):
                n += (ch[k][0] == o)-(ch[k][0] == CL[o])
                if n == 0: break
                k += 1
            if keep:
                while k+1 < len(ch) and sh(ch[k+1]): k += 1
                R.append((c, ch[j], ch[k]))
            else:
                drop |= {id(ch[j]), id(ch[k])}; R.append((c, ch[j+1], ch[k-1]))
        else:
            k = j
            while k+1 < len(ch) and (ch[k+1][0].isalnum() and not (sh(ch[k]) and not sh(ch[k+1])) or sh(ch[k+1]) or (sh(ch[k]) and ch[k+1][0] in '/')) : k += 1
            R.append((c, ch[j], ch[k]))
    return [c for c in ch if id(c) not in drop], R

def join(ch):
    s = ''; last = None
    for c, a in (g[:2] for g in ch):
        if a != last:
            if last: s += '</tspan>'
            if a: s += f'<tspan{a}>'
            last = a
        s += html.escape(c, quote=False)
    return s+('</tspan>' if last else '')
JS = '''()=>[...document.querySelectorAll('text')].map(t=>{const n=t.getNumberOfChars(),r=[];for(let i=0;i<n;i++)r.push([t.getStartPositionOfChar(i).x,t.getEndPositionOfChar(i).x]);return r})'''
f1 = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')

def main(files):
    css = (ROOT/'css/fonts.css').as_uri()
    with sync_playwright() as p:
        pg = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files']).new_page()
        tmp = ROOT/'_radical.html'
        def measure(s):
            tmp.write_text(f'<meta charset=utf-8><link rel=stylesheet href="{css}">{s}'); pg.goto(tmp.as_uri()); pg.evaluate('document.fonts.ready'); return pg.evaluate(JS)
        n = 0
        for f in files:
            s = open(f).read()
            if 'data-rad=' in s or not HIT.search(s): continue
            old = measure(s); T = list(TX.finditer(s)); info = []
            s_rep = 'prog-repeat' in f                       # 0.(ab) repeating: the bar covers both digits
            keep = os.path.basename(f).startswith('alg-rad-parity')
            mid = s
            for m in reversed(T):
                if HIT.search(m[2]):
                    ch, R = spans(parse(m[2]), keep and 'y="32"' not in m[1]); info.append((ch, R)); mid = mid[:m.start(2)]+join(ch)+mid[m.end(2):]
                else: info.append(None)
            info.reverse(); pos = measure(mid); M = list(TX.finditer(mid)); out = mid
            chipd = 0
            for q in range(len(M)-1, -1, -1):
                if not info[q]: continue
                m = M[q]; ch, R = info[q]; P = pos[q]; assert len(P) == len(ch), (f, join(ch), len(P), len(ch))
                a = m[1]; z = float(re.search(r'font-size="([\d.]+)', a)[1]); y = float(re.search(r'\by="([\d.-]+)', a)[1]); fill = re.search(r'fill="([^"]+)', a)[1]
                ix = {id(c): i for i, c in enumerate(ch)}; paths = ''; lev = {}
                for c, b, e in reversed(R):                        # inner roots first
                    i = ix[id(c)]; col = (re.search(r'fill="([^"]+)', c[1]) or [0, fill])[1]
                    if b is None:                                  # root alone: covers the next labels on its line
                        x0 = x1 = None; tall = 0
                        for w in range(q+1, len(M)):
                            wt = re.sub('<[^>]+>', '', M[w][2])
                            if float(re.search(r'\by="([\d.-]+)', M[w][1])[1]) != y: continue
                            if '√' in wt or wt.strip()[:1] in '=÷': break
                            x0 = P[i][1] if x0 is None else x0; x0 = min(pos[w][0][0], x0) if x1 is None else x0; x0 = pos[w][0][0] if x1 is None else x0; x1 = pos[w][-1][1]
                    else:
                        j, k = ix[id(b)], ix[id(e)]; x0, x1 = P[j][0], P[k][1]
                        tall = any('super' in g[1] for g in ch[j:k+1])
                        inner = [lev[t] for t in lev if j <= t <= k]
                    top = y-z*(1.14 if tall else .9)
                    if b is not None and inner: top = min(top, min(inner)-z*.16)
                    lev[i] = top; low = y+z*.12; w_ = z*.56
                    paths += f'<path data-rad="1" d="M{f1(x0-w_)} {f1(y-z*.3)}L{f1(x0-w_+z*.13)} {f1(y-z*.38)}L{f1(x0-w_+z*.29)} {f1(low)}L{f1(x0-z*.06)} {f1(top)}L{f1(x1+z*.05)} {f1(top)}" fill="none" stroke="{col}" stroke-width="{f1(max(1.1, z*.075))}" stroke-linejoin="round" stroke-linecap="round" />'
                    if 'fill=' in c[1]: c[1] = re.sub(r'fill="[^"]+"', 'fill="none"', c[1])
                    else: c[1] += ' fill="none"'
                for i, c in enumerate(ch):
                    col = (re.search(r'fill="([^"]+)', c[1]) or [0, fill])[1]
                    if '\u0304' in c[2:] or '\u20d7' in c[2:]:
                        a_ = P[i][0]; b_ = P[i][1]
                        if s_rep and i: a_ = P[i-1][0]
                        h = y-z*(.66 if c[0] in 'acemnopqrsuvwxyz' else .88); w_ = f1(max(1.1, z*.07)); d = f'M{f1(a_+z*.05)} {f1(h)}L{f1(b_-z*.05)} {f1(h)}'
                        if '\u20d7' in c[2:]: d += f'M{f1(b_-z*.2)} {f1(h-z*.13)}L{f1(b_-z*.05)} {f1(h)}L{f1(b_-z*.2)} {f1(h+z*.13)}'
                        paths += f'<path data-rad="1" d="{d}" fill="none" stroke="{col}" stroke-width="{w_}" stroke-linejoin="round" stroke-linecap="round" />'
                a2 = re.sub(r'\bx="[^"]+"', 'x="'+' '.join(f1(v[0]) for v in P)+'"', a, count=1); a2 = re.sub(r'text-anchor="\w+"', 'text-anchor="start"', a2)
                out = out[:m.start()]+f'<text{a2}>{join(ch)}</text>'+paths+out[m.end():]
                if y == 32: chipd = (old[q][-1][1]-old[q][0][0])-(P[-1][1]-P[0][0])
            if chipd > .5:
                def fit(r):
                    x = float(re.search(r'\bx="([\d.-]+)', r[0])[1]); w = float(re.search(r'width="([\d.]+)', r[0])[1])
                    t = re.sub(r'\bx="[^"]+"', f'x="{f1(x+chipd/2)}"', r[0], count=1); return re.sub(r'(?<![-\w])width="[^"]+"', f'width="{f1(w-chipd)}"', t, count=1)
                out = re.sub(r'<rect\b[^>]*data-chip="c"[^>]*>', fit, out)
            open(f, 'w').write(out); n += 1; print(f)
        tmp.unlink(missing_ok=True); print(n, 'diagrams with drawn roots', file=sys.stderr)
main(sys.argv[1:] or sorted(glob.glob(str(ROOT/'diagrams/formulas/**/*.svg'), recursive=True)))
