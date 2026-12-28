---
name: 3d-hero
metadata:
  compatible_agents: [claude-code, codex-cli, gemini-cli, cursor, chatgpt, gemini]
  tags: [3d, threejs, webgl, landing-page, hero, scroll, motion, realism]
description: >
  Builds a landing-page hero around one realistic 3D object in three.js: the product or the logo made
  real, with proper materials, light and shadow, the headline behind it, pieces that move for a reason,
  and a scroll that takes the camera through it into the next section. Works in any stack, keeps the
  flat hero as an automatic fallback, and measures the result instead of guessing. Use this skill
  whenever the user asks for a "3D hero", "3D landing page", "three.js website", "make the product 3D",
  "scroll into the product", "make the logo 3D", "3D icons", shares a reel of such a page, or says a 3D
  scene looks fake, flat or jerky, or wants a "cinematic" or "film look" scene, including "buat landing page 3D", "hero 3D", "jadikan logo 3D",
  "icon 3D", "tak realistic", or "transition tak smooth". Not for an ordinary landing page
  (design-taste-frontend), scroll effects without 3D (scrolltide-ai-studio), CAD or product
  configurators, or video (make-video).
---

# 3D Hero

One object, made real, that carries the page's idea. The object does the persuading, so most of the work
goes into making it believable and into making every part move together.

## Command Reference

| Command | Description |
|---|---|
| `/3d-hero <page or idea>` | The whole job, on a preview address beside the current page |
| `/3d-hero realism` | An existing scene looks fake: work through `references/realism.md` |
| `/3d-hero motion` | An existing scene feels jerky or untidy: work through `references/motion.md` |
| `/3d-hero film` | Wear, dust, motion blur, or a whole outdoor scene: `references/full-scene.md` |
| `/3d-hero check` | Run the checks in `references/checks.md` |
| `/3d-hero publish` | The user picked it: make it the main page |

## When to Use

- The product, its packaging or its logo is a physical thing, or can honestly become one.
- The user shows a 3D page they like and wants that for their own product.

**Not for** app screens, pages read on slow office machines, or a brand with no object to show. Say so and
offer `design-taste-frontend` instead.

## 1. Find the object and its one action

Write this sentence before any code: **"[object from this brand] [does something] when [the visitor does
something that matters to the product]."** Example: a shutter opens when a sample post is approved. If a
competitor could use the same sentence, look again.

Then fill in the six parts. A gap here is what makes a scene look generic.

| Part | Decide |
|---|---|
| Real 3D | Which object, built from which simple shapes |
| Real materials | Name each surface: brushed metal, matte rubber, coated glass, enamel |
| Headline behind it | Two short lines, close to the full width, still readable |
| Movement | What moves, when, and what it tells the visitor |
| A real lens | What is in focus, and what being out of focus means |
| Scroll | Where the camera goes, and what it lands on |

*The six parts are adapted from a public reel by "Mihail - AI Developer".*

## 2. Build beside the current page

- Work on a branch, at a preview address such as `/3d/`. The current page's output must not change.
- Leave the flat hero in the HTML. The 3D is added on top through one class, so removing that class brings
  the flat hero back. Text, links and buttons stay real HTML.
- The 3D listens to the page's own buttons and state. It never replaces them.
- Start from `references/starter.md`. Install the latest `three`; it is free (MIT).

## 3. Make it real

Follow `references/realism.md`. The order matters: shape and depth, then light, then material, then glass.
Look at a full-size close-up after each one.

## 4. Make it move as one

Follow `references/motion.md`: one spring on the scroll, one curve for every stage, a written order of
stages, and a hand-over into the next section with no visible edge.

## 5. Check, then show

Run `references/checks.md` in a hidden browser: every state, every scroll stage, five screen sizes, the
fallbacks and the frame times. Then give the user both addresses, say what was not tested (a real phone,
Safari, Firefox), and state the download cost.

Expect two or three rounds. "Not realistic" means step 3. "Not tidy" or "not smooth" means step 4.

## 6. Publish

When the user picks it, make it the main page, remove the preview address, run the checks again on the
main address, and record the idea, the fallback rules and the open logo questions in `DESIGN.md`.

## Other companies' logos

Tilting, bevelling, recolouring or animating a logo is often against its owner's rules. Read the owner's
current brand page **before** building 3D icons, and tell the user which rule is touched. If it is not
allowed, use the official flat file on a plain 3D card. Never redraw a logo by eye: use exact outlines.

Checked 28 Dec 2026, so read them again: Facebook forbids 3D, outlines, shadows, effects and recolouring, and writing
"Facebook" beside the logo. LinkedIn allows blue, black or white only and no change of shape. A flat logo that is safe
in a 3D scene is a `Sprite`: it always faces the visitor, upright, in one colour, with a quarter of its width kept clear.
Official files come with terms to accept; that is the user's step.

## Companion: ui-ux-sop, design-taste-frontend, playwright-cli

`ui-ux-sop` settles design conflicts, `design-taste-frontend` handles the rest of the page, and any headless
browser can run the checks. Without them, follow the project's `DESIGN.md` and use an installed Chrome.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Add more objects, it looks empty" | It looks empty because the one object is flat. Add depth and shadow first. |
| "Smooth scrolling will fix the jerkiness" | The page scroll is fine. The scene needs its own spring. |
| "Everyone has a fast phone" | Keep the flat hero, and switch back to it when frames are slow. |
| "The stills look good, so it's done" | Stills hide jumps. Measure the frames while scrolling. |
| "Blur everything with a post-processing pass" | It costs every frame. Blur only the loose cards, in their own shader. |
| "It's only a logo, everybody uses it" | Its owner still has rules. Read them first. |

## Red Flags

- The object faces the camera square-on, with no side visible and no shadow
- Text drawn inside the canvas, or a button that only exists in 3D
- Different easing curves for the camera, the object and the text
- A hard edge scrolls past between the 3D hero and the next section
- Loose objects cover the headline, the supporting sentence or the button
- The 3D file downloads for people who asked for reduced motion

## Verification

- [ ] The object-and-action sentence belongs to this brand only
- [ ] The current page's output was unchanged while the preview existed
- [ ] A close-up was looked at after light, material and glass
- [ ] Every state and scroll stage was looked at, at desktop and phone size
- [ ] Reduced motion loads no 3D file; losing the graphics context brings back the flat hero
- [ ] Median frame time is about 17 ms on the test machine and nothing jumps
- [ ] Menu links, keyboard and focus still work
- [ ] Download cost, untested devices and logo rules were told to the user

## Reference Files

| File | Read when |
|---|---|
| [references/starter.md](references/starter.md) | Step 2: a tested scene to copy: fallback switch, layout, engine and one example object |
| [references/realism.md](references/realism.md) | Step 3, or when the scene looks fake |
| [references/motion.md](references/motion.md) | Step 4, or when it feels jerky or untidy |
| [references/full-scene.md](references/full-scene.md) | A film look or a whole scene: six techniques in order, which to skip, tested wear and motion blur |
| [references/checks.md](references/checks.md) | Step 5: the capture and frame-timing scripts |
