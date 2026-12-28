# Making it look real

Work from the top. Most "looks fake" complaints are settled by the first three rows.

| # | Do | Why |
|---|---|---|
| 1 | Turn the object 15 to 25 degrees and give it a long side | Face-on, a perfect 3D model still reads as a flat drawing |
| 2 | Put parts at different depths: a rim in front, a recess, the detail well behind | Depth shows as soon as anything moves |
| 3 | Shadows: one key light that casts them, plus a soft painted shadow on the wall behind | Grounds the object. Let the shadow fall over the headline too |
| 4 | Bevel every edge, even by 0.005 | Real edges catch a line of light |
| 5 | Light with a small studio, not plain lamps: 3 or 4 bright panels in a dim room, turned into an environment map | Metal and glass only show what they reflect |
| 6 | Break up the surface: fine grain in the roughness, stretched highlights (`anisotropy`) on brushed metal | One even roughness looks like plastic |
| 7 | Small true details: ribs, grooves, engraved words, a thin accent ring | The eye checks these for scale |
| 8 | Brand colour as lacquer that takes light, not as an unlit fill | Unlit colour looks painted on |

## Colour

- Use `NeutralToneMapping`. It keeps brand colours closer than the film-like curves.
- Photos and lettering that must match the page: `toneMapped: false`.
- Near-black materials go solid black. Start lighter than you think (`#4a4a50` for black metal) and let the
  light do the rest.

## Glass

Add only its reflections: black colour, `AdditiveBlending`, `depthWrite: false`. Give it its own environment map
with **black walls**, or the room's colour tints everything behind it. Keep `iridescence` near 0.5; at 1 the
coating turns green. Fade the reflections out before the camera passes through.

## Out of focus, cheaply

Draw loose cards to a canvas with transparent padding, then sample that texture about 36 times in a disc from
a softer mipmap (`textureLod`). Edges blur as well as the picture, and nothing else pays for it.

## Seeing through a hole

A photo behind a round opening shows outside it as well. Draw an invisible disc in the opening that writes to
the stencil buffer, and let the photo draw only there. Switch the test off once the camera is past the disc.

## Moving rigid blades or panels

- Discard pixels outside the barrel in the fragment shader, using the **position** passed from the vertex shader.
  Passing a ready-made distance goes wrong: it is averaged across a large flat face and hides all of it.
- Lean each blade a few degrees, so each one sits over the next with no flicker.

## Logos as solid icons

`SVGLoader` reads the outline, `ExtrudeGeometry` gives it thickness. For a mark with the letter cut out, put a
white plate behind it. Low clearcoat, or the shine washes the colour out at some angles. Do not spin them right
round: the back is blank. Read the logo's rules first.
