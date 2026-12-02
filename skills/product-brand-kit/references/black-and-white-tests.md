# Thumbnails and Black-and-White Tests — Logo Steps 2c and 2d

## 2c — thumbnail rules

| Rule | Why |
|---|---|
| One idea per thumbnail | A thumbnail is a vote for an idea, not a finished mark |
| Black on white only, no type | Shape is the only thing being judged |
| Rough is fine; 2–5 minutes each for a human, a few paths each for Claude | Speed pushes past the obvious first ideas |
| Label each with its combination number from `logo/nouns.md` | Keeps the story attached |
| Spread: ≥ 10 combinations, none more than 20% of the sheet | Prevents 40 versions of the first idea |

Rough SVG shape for a thumbnail (generated in batches):

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" data-combo="1">
  <!-- rough, solid black shapes only; stroke-width ≥ 4 so it survives the sheet -->
</svg>
```

The sheet is a simple grid page (`logo/thumbnails/sheet.html`) showing each thumbnail at 120 px
with its number and combination label underneath.

## 2d — redraw the 15

Pick 15 that cover different combinations. Redraw each one clean:

- Single fill colour (`#000`), no strokes thinner than 4% of the mark's width
- No `<text>`, no gradients, no opacity, no filters
- Closed shapes; negative space created by real gaps, not white fills on top

## The test set

Each of the 15 is rendered in every column below on one page (`logo/shortlist/bw-tests.html`).

| Test | How | Fails when |
|---|---|---|
| Large | 512 px, black on white | Shape is unbalanced or reads as something unwanted |
| Small | 32 px and 16 px | Details merge into a blob; the idea is no longer recognisable |
| Reversed | White on black | Thin parts vanish; negative-space idea flips into a different reading |
| Silhouette | All interior gaps filled | The outer shape alone is generic (could be any brand) |
| Stamp | One colour on a textured or coloured background, slightly blurred (CSS `filter: blur(0.6px)`) | Fine detail disappears — the mark won't survive embroidery, deboss or a rubber stamp |

Render sizes with rsvg-convert when you need PNG proofs:

```bash
for s in 512 32 16; do
  rsvg-convert -w "$s" -h "$s" mark.svg -o "mark-$s.png"
done
```

## Scoring sheet

| Mark | Combo | Large | 32 px | 16 px | Reversed | Silhouette | Stamp | Keep? |
|---|---|---|---|---|---|---|---|---|
| s01 | 1 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | yes |
| s02 | 4 | ✓ | ✓ | ✗ | ✓ | ✗ | ✗ | cut — too much interior detail |

A single ✗ at 16 px may be acceptable if a simplified icon version is planned; record that in
`logo/decisions.md`. A ✗ on Reversed or Stamp is a cut.

The rule from the source process: **if the logo does not work in black and white, it is not a
good logo.** Colour is added at step 2e, after the shape has earned it.
