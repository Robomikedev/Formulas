# Details window data

Makes `js/subjects/details-*.js`: worked example, "if one value doubles", "solve for another variable" and extra warnings.

1. `python3 build.py math` (also `machine-design`, `power-plant`) reads each formula's LaTeX, puts in the values from `vals/<subject>.txt`
   (per-formula changes in `vals/<subject>.over`), checks the units and computes the answer. Results go to `out/`.
2. `python3 pack.py` adds the handwritten examples (`hand/*.txt`: `id | given | step ;; step | answer`) and writes the app files.

`FULL=1 python3 build.py <subject>` also solves for the other variables (slow; needs sympy) for `data/solve-for-*.json`.
`data/formulas.json` is a snapshot of the formulas: refresh it after adding formulas.
