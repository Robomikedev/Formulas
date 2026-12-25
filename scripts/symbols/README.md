# One quantity, one symbol

- `renames.txt` which old symbol became which new one, per formula
- `labels.txt` words inside single drawings
- `rename.py` rewrites formulas, legends, tips, examples, drills and drawings (each formula once, see `applied.json`)
- `pills.py` refits the small word tags under a drawing

After a change: `python3 scripts/symbols/rename.py`, `python3 scripts/symbols/pills.py`, `python3 scripts/spotlight/tag.py`, `node scripts/sync-diagrams.cjs`.
`diagram-studio/build_cs.py` and `details/pack.py` pass through the same rules, so a rebuild keeps the new symbols.
