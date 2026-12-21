import os
# Final pass: merge multi-letter subscripts written without braces (e.g. P_max -> P<sub>max</sub>).
import re, glob, os, sys
ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', '..')
SKIP = {'te', 'gh', 'ok', 'eh', 'ah', 'mbn', 'mbt', 'ov'}   # these are products, not subscripts
pat = re.compile(r'<tspan baseline-shift="sub" font-size="70%">([A-Za-z])</tspan>([a-z]{1,5})(?=[\s<,)/=+\-·×.:;]|$)')
n = 0
for f in glob.glob(os.path.join(ROOT, 'diagrams', '**', '*.svg'), recursive=True):
    s = open(f, encoding='utf8').read()
    def rep(m):
        global n
        if m[1] + m[2] in SKIP: return m[0]
        n += 1; return f'<tspan baseline-shift="sub" font-size="70%">{m[1]}{m[2]}</tspan>'
    s2 = pat.sub(rep, s)
    if s2 != s: open(f, 'w', encoding='utf8').write(s2)
print('merged', n)
