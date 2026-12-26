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
| `angles.py` | Checks angle arcs: how far each end is from its line (0 = correct). Arrows showing rotation are marked `mk` and can be ignored |
| `qa.py` | Layout checker: overlapping labels, labels over lines, clipping, chip collisions, off-style fonts |
| `center.py` | Centres every diagram on its drawing (shapes weigh more than side labels, so a label hanging off one side no longer pulls the picture off-centre; chip and caption excluded) and shifts it into the middle of the canvas, inside a `<g class="body">` wrapper. Safe to run repeatedly |
| `labelfix.py` | Finds labels that sit on lines, overlap other labels, the chip or the caption, or run off the canvas, and moves each to the nearest clear spot (a light halo is added if no clear spot exists). `check` mode only reports |
| `topics/pm.py` | Formulas with a ± / ∓ condition: one diagram per case (`<id>--<key>.svg`), listed in `diagrams/variants.json`; the first case is also saved as `<id>.svg`. Build it last |
| `sync_manifest.py` | Same output as `scripts/sync-diagrams.cjs`: rebuilds `js/core/diagram-manifest.js`, including the `variants` map the app uses for the case switch |
| `declutter.py` | Keeps diagrams to symbols, values and part names: removes in-diagram sentences (the caption explains) and shrinks a note that names a formula symbol to just that symbol |
| `shortcap.py` | Applies the short captions in `short_captions.json` |
| `capfit.py` | Shrinks any caption that would run past the canvas edge |
| `varcheck.py` | Lists diagrams whose labels show few of the formula's own symbols |
| `fix_subs.py` | Final pass that merges multi-letter subscripts written without braces |
| `extract_formulas.py` | Rebuilds `formulas.json` from `js/subjects` and `js/formulas` |

Run from this folder (Python 3; `qa.py`, `center.py` and `labelfix.py` need Pillow, numpy, `rsvg-convert` and the Space Grotesk / JetBrains Mono fonts installed). Always run `center.py` then `labelfix.py` after a build:

```
python3 build.py worm md2 geo alg alg2 calc econ sci ag drives gears2 plantbox brakes journal pm   # pm last
python3 sync_manifest.py ../..
python3 declutter.py run ../..     # drop explanatory sentences inside diagrams
python3 shortcap.py ../..          # short captions from short_captions.json
python3 fix_subs.py
python3 center.py ../..
python3 labelfix.py fix ../..
python3 labelfix.py check ../..
python3 qa.py -f last_build.txt
```

Label text uses `_x` / `^x` for a one-character subscript/superscript; use braces for longer ones: `P_{max}`, `e^{fθ}`.
A caption of `None` keeps the caption already in the SVG.

## Cheat-sheet formulas (cs_*.py)

`topics/cs_mesl*.py`, `cs_pipe*.py` and `cs_mdsp*.py` list every formula in the order of the MESL, PIPE and MDSP cheat sheets:

- `E('id id')` keeps an existing formula, `X(id, svg, cap)` also redraws it, `N(...)` adds a new one, `C(...)` adds one that reuses another drawing.
- Shared pictures are in `scenes.py` and `mesl_lib.py`.

Rebuild, in this order:

    python3 build_cs.py [topic files]
    python3 center.py   $(cat last_build.txt)      drawing on the centre line, labels follow
    python3 labelfix.py fix -f last_build.txt
    python3 finish.py                              one look for all diagrams, caption -> <title>
    python3 pack_cs.py                             js/subjects/cs-*.js and js/core/sheet-order.js
    node ../sync-diagrams.cjs && node ../bump-sw.cjs

**Last step after any rebuild:** `python3 scripts/diagram-studio/radical.py` then `notes.py`: radical.py draws root bars, letter bars and vector arrows. Then run `sync-diagrams.cjs` and `bump-sw.cjs`.

## Gears
`lib.gear` draws real involute teeth (`rot` = middle of a tooth, in degrees); `lib.mate` gives the angle that makes the next gear mesh. Both gears need the same module (2 × radius ÷ teeth).
Rebuild only the gear drawings with `MARK=gear python3 build_cs.py`, then center, finish, radical and spotlight/tag. Skip labelfix for the `cs_z*` files: their labels are already placed.
