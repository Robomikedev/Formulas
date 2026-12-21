# Diagram Audit Report (December 2026)

- **Diagrams:** 1,386 (one per 2D formula), every one listed in `js/core/diagram-manifest.js`.
- **Style:** all 1,386 use the house style: 560×420 canvas, formula chip, Space Grotesk labels, JetBrains Mono chip and caption. No `<style>` blocks or inherited fonts remain.
- **Validity:** all files parse as XML (two were broken by an unescaped `<`).
- **Dark mode:** every fill and stroke colour used is mapped to a theme variable in `diagram-loader.js` (new: `--svg-steel`, `--svg-water`, `--svg-water-line`).
- **Layout QA** (`scripts/diagram-studio/qa.py`): 16 files flagged, all intentional (strike-through cancellations, the crossed-out row/column of a minor) or labels just touching a line.

## Redrawn
- All of Math/MESL (306) and the unfinished Machine Design topics (gear trains, pressure vessels, riveted joints, simple machines, welded joints, worm gears: 85).
- Weak finished topics: roller chains, belts, bevel gears, helical gears, elevator capacity, combined cycle, dryers, evaporators (133).

## Pass 3: centring, alignment and overlapping text (all 1,386 diagrams)

- **Centring:** every diagram's drawing is measured and moved to the middle of the canvas, between the formula chip and the caption. 1,308 diagrams moved; the other 78 were already centred.
- **Overlapping labels:** each label was checked against lines, other labels, the chip, the caption and the canvas edge, then moved to the nearest clear spot. Result: 0 of 1,386 diagrams still have a flagged label.
- **Leader lines:** these now attach to the end of their text nearest the target, so they no longer cross their own words.
- **Redrawn:**
  - the journal bearings (11), with clear O_b/O_j/e/h_o/R/r/C_r and a side view for L, d and P
  - the block brakes (7)
  - large-car elevator capacity and occupancy
  - collinear forces
  - spur-gear centre distance and speed ratio
- **Corrected:**
  - pressure-vessel wall thickness
  - butt welds
  - sprocket tooth angle
  - payback chart
  - muff coupling
  - dry flue gas
  - the algebra examples (expansion, trinomial square, cubes, perfect square, significant figures, difference of squares)

## Pass 4: balance, ± cases and readable variables

- **Balance:** each diagram is now centred on the drawing itself, not on its labels. Labels hanging off one side used to pull the picture toward the other side.
- **± / ∓ cases:** 29 formulas now have one diagram per case. The app shows a small switch under the diagram to change case. The case files are `<id>--<key>.svg`, listed in `diagrams/variants.json` and `js/core/diagram-manifest.js` (`variants`), and they are cached for offline use.
  - Clock: minute hand ahead (+) or behind (−)
  - Gears: external or internal
  - Kinematics (v, s, v², ω): speeding up or slowing down
  - Thermal change: heating or cooling
  - Hoist: accelerating up or down
  - Pressure: gage or vacuum, going down or up
  - Grinding: external or internal
  - Gradient: increasing or decreasing
  - Belt wrap: large or small pulley
  - Tooth thickness: enlarged or reduced
  - Algebra and trig identities: (x + y) or (x − y), sum or difference
  - Parabolas: open up/down or left/right
  - Polar circles: + or −
  - Projectile: point above or below the launch level
  - Mixture: adding or removing
- **Algebra redrawn so the formula's symbols are visible:**
  - Quadratic, Vieta sum and product, discriminant: y = ax² + bx + c with c, −b/2a and ±√Δ/2a marked
  - Negative exponent, difference of squares (pieces A and B), cofactor, De Moivre roots (radii and the 360°/k angle)
  - Dot product (component form), cross product (3-D), work rates, clock (∠ref = 30H and θ), Pascal triangle, significant figures (N, a, k)
- **Other symbols added:**
  - Annuities now use R (as in the formula) with n and i marked
  - 3-D distance coordinates, polygon n and D, permutations n, s, t
  - Sensible and latent heat
  - Circular mils
  - Polar circles get a sample point P(r, θ)
- **Corrected:** the V-belt tension and pitch-length formulas showed a belt cross-section; they now show the drive.
- **Power-plant state-point diagrams** (67) now say that subscripts are the numbered points (h₁ at point 1).
- **Still to do:** `varcheck.py` lists the diagrams whose labels show fewer than a third of the formula's symbols. Most are engineering-code and rating formulas (screws, linkages, clutches, shafts, failure theories, flywheels). Their pictures are correct, but they don't name every symbol yet.

## Pass 5: fewer words

- In-diagram sentences removed (the one-line caption already explains). A note that named a formula symbol was shortened to just that symbol. Part names with pointer lines were kept.
- 123 long captions shortened to a few words.
- The clock, quadratic, cofactor, significant-figures, work-rate, Pascal and all ± case diagrams were relabelled with short labels only.
