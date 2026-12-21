# Replace long captions with the short versions in short_captions.json.
import sys, os, re, json, glob
HERE = os.path.dirname(os.path.abspath(__file__))
C = json.load(open(os.path.join(HERE, 'short_captions.json'), encoding='utf8'))
def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
n = 0
for f in glob.glob(os.path.join(sys.argv[1], 'diagrams', '**', '*.svg'), recursive=True):
    k = os.path.basename(f)[:-4]
    if k not in C: continue
    s = open(f, encoding='utf8').read()
    s2 = re.sub(r'(<text x="280" y="40[35]"[^>]*>).*?(</text>)', lambda m: m[1] + esc(C[k]) + m[2], s, count=1)
    s2 = re.sub(r'(<text x="280" y="40[35]"[^>]*?)font-size="[\d.]+"', r'\1font-size="13"', s2, count=1) if s2 != s else s2
    if s2 != s: open(f, 'w', encoding='utf8').write(s2); n += 1
print(n, 'captions shortened')
