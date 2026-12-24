# Symbol highlighting

Click a symbol in a formula and its part of the diagram lights up (`js/core/spotlight.js`). The links are stored in the SVGs as `data-v="symbol"`.

After changing or adding diagrams or formulas:

1. `python3 notes.py` fills `js/formulas/symbol-notes.js`: meanings for symbols that a legend leaves out (edit `meanings.txt`).
2. `python3 tag.py` (or `python3 tag.py some-id`) links symbols to shapes and labels.
3. `node ../sync-diagrams.cjs`, then `node ../bump-sw.cjs`.

If a diagram is linked wrongly, add it to `fixes.json`: `{"diagram-id": {"symbol": [element numbers]}}`,
counting `path`, `rect`, `circle`, `ellipse` and `text` elements from 0, in file order, outside `<defs>`.
