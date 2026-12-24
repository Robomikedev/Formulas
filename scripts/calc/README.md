# Calculator techniques (Canon F-789SGA)

- `tech.py`: the techniques. Each has formula ids, a title, a simple example, steps (what it does, keys, screen), an answer and a tip.
- `emulator.py`: a small model of the calculator, based on Canon's "Calculation Examples" booklet.
- `python3 build.py` presses every key sequence on the model, compares it with the screen shown, then writes `js/formulas/calc-tech.js`.

Keys: `S:x` is Shift + x, `A:x` is Alpha + x. `js/core/calc-view.js` draws them.
