# Calculator techniques (Canon F-789SGA II)

- `tech.py`: the techniques. Each has formula ids, a title, a simple example, steps (what it does, keys, screen), an answer and a tip.
- `emulator.py`: a small model of the calculator, based on Canon's "Calculation Examples" booklet.
- `python3 build.py` presses every key sequence on the model, compares it with the screen shown, then writes `js/formulas/calc-tech.js`.

Keys: `S:x` is Shift + x, `A:x` is Alpha + x. `js/core/calc-view.js` draws them.

## Screens

The app draws each technique as the calculator screens to match (`js/core/calc-view.js`, `cards()` reads the same keys). The dot font `vendor/fonts/lcd-5x7.woff2` is made by `python3 font.py`.

The "Calculator Techniques" section is made from `slides.py`: its extra techniques (`NEW`), its slides (`S`), and the formulas with no Calculator button of their own (`DROP`).
