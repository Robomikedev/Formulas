# Diagram Studio

Python tools that draw the formula diagrams in the house style:
560×420 canvas, formula chip at the top (JetBrains Mono 13), Space Grotesk 600 labels,
one-line JetBrains Mono caption at y = 405, colours from the theme-mapped palette.

| File | What it does |
| --- | --- |
| `lib.py` | Drawing primitives and detailed components (gears, sprockets, chains, pulleys, belts, bearings, bolts, springs, rivets, welds, worms, pumps, tanks, cash-flow lines…) |
| `latex2chip.py` | Turns each formula's LaTeX into the chip text |
| `build.py` | Builds topic files into `diagrams/…` (uses `js/core/diagram-manifest.js` for paths) |
| `topics/*.py` | One file per group of topics; each defines `D[id] = (svg_body, caption)` |
| `qa.py` | Layout checker: overlapping labels, labels over lines, clipping, chip collisions, off-style fonts |
| `fix_subs.py` | Final pass that merges multi-letter subscripts written without braces |
| `extract_formulas.py` | Rebuilds `formulas.json` from `js/subjects` and `js/formulas` |

Run from this folder (Python 3, no extra packages; `qa.py` needs Pillow and `rsvg-convert`):

```
python3 build.py worm md2 geo alg calc econ sci ag drives gears2 plantbox
python3 fix_subs.py
python3 qa.py -f last_build.txt
```

Label text uses `_x` / `^x` for a one-character subscript/superscript; use braces for longer ones: `P_{max}`, `e^{fθ}`.
A caption of `None` keeps the caption already in the SVG.
