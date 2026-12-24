"""Makes vendor/fonts/lcd-5x7.woff2: a 5x7 dot font like the F-789SGA screen, with the maths symbols it needs.   python3 font.py"""
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
# one byte per column, lowest bit on top, from the space character on
HEX = """0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402
3E4141413E 00427F4000 4261514946 2141454B31 1814127F10 2745454539 3C4A494930 0171090503 3649494936 064949291E 0036360000 0056360000 0814224100 1414141414 0041221408 0201510906
324979413E 7E1111117E 7F49494936 3E41414122 7F4141221C 7F49494941 7F09090901 3E4149497A 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F020C027F 7F0408107F 3E4141413E
7F09090906 3E4151215E 7F09192946 4649494931 01017F0101 3F4040403F 1F2040201F 3F4038403F 6314081463 0708700807 6151494543 007F414100 0204081020 0041417F00 0402010204 4040404040
0001020400 2054545478 7F48444438 3844444420 384444487F 3854545418 087E090102 0C5252523E 7F08040478 00447D4000 2040443D00 7F10284400 00417F4000 7C04180478 7C08040478 3844444438
7C14141408 081414187C 7C08040408 4854545420 043F444020 3C4040207C 1C2040201C 3C4030403C 4428102844 0C5050503C 4464544C44 0008364100 00007F0000 0041360800 0804080408""".split()
G = {chr(32 + i): [int(h[k:k + 2], 16) for k in range(0, 10, 2)] for i, h in enumerate(HEX)}
ART = {
 '×': '.....|#...#|.#.#.|..#..|.#.#.|#...#|.....', '÷': '..#..|.....|.....|#####|.....|.....|..#..', '−': '.....|.....|.....|#####|.....|.....|.....',
 'π': '.....|.....|#####|.#.#.|.#.#.|.#.#.|#..##', 'Σ': '#####|#....|.#...|..#..|.#...|#....|#####', 'σ': '.....|.....|.####|#..#.|#...#|#...#|.###.', 'θ': '.##..|#..#.|#..#.|####.|#..#.|#..#.|.##..',
 '∠': '.....|....#|...#.|..#..|.#...|#....|#####', '▶': '#....|##...|###..|####.|###..|##...|#....', '•': '.....|.....|.###.|.###.|.###.|.....|.....', '°': '.##..|#..#.|#..#.|.##..|.....|.....|.....',
 '→': '.....|..#..|...#.|#####|...#.|..#..|.....', '∫': '..##.|.#..#|.#...|.#...|.#...|#..#.|.##..', '√': '..###|..#..|..#..|..#..|#.#..|.##..|..#..', 
 '▼': '.....|#####|.###.|.###.|..#..|..#..|.....', '′': '..#..|..#..|.#...|.....|.....|.....|.....', '│': '..#..|..#..|..#..|..#..|..#..|..#..|..#..'}
for k, a in ART.items():
    r = a.split('|'); G[k] = [sum((r[y][x] == '#') << y for y in range(7)) for x in range(5)]
P = 100
# Letters with a hat or a bar stand two dots taller than the others
TALL = {'ŷ': '..#..|.#.#.|.....|.....|#...#|#...#|.####|....#|.###.', '\ue001': '..#..|.#.#.|.....|.....|#...#|.#.#.|..#..|.#.#.|#...#', '\ue002': '.....|#####|.....|.....|#...#|.#.#.|..#..|.#.#.|#...#'}
for k, a in TALL.items():
    r = a.split('|'); G[k] = [sum((r[y][x] == '#') << y for y in range(9)) for x in range(5)]
def glyph(c, up=0):
    pen = TTGlyphPen(None)
    for y in range(9):
        x = 0
        while x < 5:
            if c[x] >> y & 1:
                e = x
                while e < 5 and c[e] >> y & 1: e += 1
                l, r, t, b = x * P + 50, e * P + 50, (7 + up - y) * P + 2, (6 + up - y) * P - 2
                pen.moveTo((l, b)); pen.lineTo((l, t)); pen.lineTo((r, t)); pen.lineTo((r, b)); pen.closePath(); x = e
            else: x += 1
    return pen.glyph()
names = {c: f'u{ord(c):04X}' for c in G}; fb = FontBuilder(800, isTTF=True)
fb.setupGlyphOrder(['.notdef'] + list(names.values())); fb.setupCharacterMap({ord(c): n for c, n in names.items()})
gl = {n: glyph(G[c], 2 if c in TALL else 0) for c, n in names.items()}; gl['.notdef'] = glyph([127, 65, 65, 65, 127]); fb.setupGlyf(gl)
fb.setupHorizontalMetrics({n: (600, 50) for n in gl}); fb.setupHorizontalHeader(ascent=750, descent=-150)
fb.setupNameTable({'familyName': 'LCD 5x7', 'styleName': 'Regular'}); fb.setupOS2(sTypoAscender=750, sTypoDescender=-150, usWinAscent=750, usWinDescent=150); fb.setupPost()
fb.font.flavor = 'woff2'; out = Path(__file__).resolve().parents[2] / 'vendor/fonts/lcd-5x7.woff2'; fb.save(out); print(len(G), 'glyphs', out.stat().st_size, 'bytes')
