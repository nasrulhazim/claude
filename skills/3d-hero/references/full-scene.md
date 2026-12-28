# A full scene, and the film look

"Make it realistic" is too vague to build from. Name the technique. These six, in this order, take a toy-looking
scene to a film-looking one. *The list and order are adapted from a public reel by "Ash and Claude"; the notes are ours.*

| # | Ask for | It gives | On a landing page |
|---|---|---|---|
| 1 | Procedural geometry | Real shapes built by code: hulls, cliffs, ribs, threads | Always |
| 2 | PBR textures | Surfaces that react to light: grain, scratches, wear | Always. See "Wear" |
| 3 | Atmospheric scattering | A real sky, and distance that fades into haze | Only with an outdoor scene |
| 4 | Volumetric clouds | Clouds with depth and light inside | Rarely: heavy. Use a photo or painted sky |
| 5 | GPU particles | Rain, spray, smoke, sparks | Only when they mean something |
| 6 | Motion blur and colour grading | The film look | A little, if frames stay on time |

Each step depends on the one before. Particles over flat shapes still look like a toy. Finish a step, look at a
full-size picture, then go on.

## Which ones to use

- **One object on a brand colour:** 1, 2 and perhaps 6. Skip 3, 4 and 5; there is no air to scatter light in.
- **An outdoor scene** (a place, a vehicle, a journey): 1, 2, 3 and 6. Add 4 or 5 only if the weather is the story.
- **A game or a showpiece:** all six. Offer it as its own page, not as the first screen people wait for.

three.js ships starting points in `examples/jsm`: `objects/Sky.js` for 3, `misc/GPUComputationRenderer.js` for 5 and
`postprocessing/LUTPass.js` for grading. Steps 3, 4 and 5 have not been tested in this skill: measure them.

## Wear (tested)

Draw the marks on a canvas once, with a fixed random seed so every picture can be compared.

| Mark | How | Goes wrong when |
|---|---|---|
| Brushing | Thousands of thin streaks one way, as `roughnessMap` and a faint `bumpMap` | The bump is strong: it turns to noise |
| Rubbing | Long thin arcs, mostly dark, where parts slide over each other | They are evenly spread |
| Paint worn to metal | A second skin 0.0005 above the edge, brass-coloured, with an `alphaMap` of many tiny flecks crowding the ridge | Flecks are round or large: it looks like leopard print |
| Dust | About 200 faint specks on a disc just inside the front glass, fading before the camera passes | It covers the subject |

More wear where a hand would hold the object. Stop as soon as it reads as used, before it reads as dirty.

## Motion blur (tested)

Streak the finished picture away from the vanishing point, only while the camera travels:

1. Render as usual, then `renderer.copyFramebufferToTexture(copy)` into a `FramebufferTexture` of the drawing-buffer size.
2. Draw a full-screen square over it: 8 samples from each pixel towards the centre, with a little random offset.
   `NoBlending`, no depth test, `renderer.autoClear = false` around it.
3. Strength = how much larger things grow during one short exposure, limited to about 0.055. Nothing below 0.004.

| Trap | Fix |
|---|---|
| Late frames: copying a picture that has edge smoothing is slow. Fewer samples does not help | Create the renderer with `antialias: false` when the blur is on |
| Rough edges without smoothing | Use the blur only when the canvas is drawn at 2x. Everyone else keeps smooth edges and no blur |
| A half-second stall the first time it runs | Draw it once before the scene is shown |
| Smeared logos and text | Fade them out before the camera picks up speed |

Always time the page with and without the blur. If it costs frames, leave it out: a smooth page without blur looks
better than a blurred one that stutters.
