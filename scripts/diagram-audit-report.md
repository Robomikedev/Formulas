# Diagram Audit Report (December 2026)

- **Diagrams:** 1,386 (one per 2D formula), every one listed in `js/core/diagram-manifest.js`.
- **Style:** all 1,386 use the house style: 560×420 canvas, formula chip, Space Grotesk labels, JetBrains Mono chip and caption. No `<style>` blocks or inherited fonts remain.
- **Validity:** all files parse as XML (two were broken by an unescaped `<`).
- **Dark mode:** every fill and stroke colour used is mapped to a theme variable in `diagram-loader.js` (new: `--svg-steel`, `--svg-water`, `--svg-water-line`).
- **Layout QA** (`scripts/diagram-studio/qa.py`): 16 files flagged, all intentional (strike-through cancellations, the crossed-out row/column of a minor) or labels just touching a line.

## Redrawn
- All of Math/MESL (306) and the unfinished Machine Design topics (gear trains, pressure vessels, riveted joints, simple machines, welded joints, worm gears: 85).
- Weak finished topics: roller chains, belts, bevel gears, helical gears, elevator capacity, combined cycle, dryers, evaporators (133).
