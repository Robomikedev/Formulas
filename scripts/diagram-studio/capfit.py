# Shrink any caption (and formula chip text) that would run past the canvas edge.
import sys, os, re, glob
from PIL import ImageFont
MONO = ImageFont.truetype(os.path.expanduser('~/.fonts/jetbrains-mono-latin-600-normal.ttf'), 13)
def width(txt): return MONO.getlength(re.sub(r'<[^>]+>', '', txt).replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>'))
n = 0
files = glob.glob(os.path.join(sys.argv[1], 'diagrams', '**', '*.svg'), recursive=True)
for f in files:
    s = open(f, encoding='utf8').read()
    def fix(m):
        global n
        w = width(m[2])
        if w <= 532: return m[0]
        n += 1
        z = max(9.5, round(13*532/w, 1))
        return re.sub(r'font-size="[\d.]+"', f'font-size="{z}"', m[1], count=1) + m[2] + '</text>'
    s2 = re.sub(r'(<text x="280" y="40[35]"[^>]*>)(.*?)</text>', fix, s)
    if s2 != s: open(f, 'w', encoding='utf8').write(s2)
print(n, 'captions shrunk to fit')
