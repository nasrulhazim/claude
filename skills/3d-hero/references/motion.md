# Making it move as one

## Three rules

1. **One spring on the scroll.** Mouse wheels move in steps. Feed the scroll position to a spring with no
   overshoot (speed about 13) and drive everything from its output.
2. **One curve.** Every stage uses the same slow-start, slow-stop curve (`glide` in the starter). Buttons and
   loose objects use springs, so they can be interrupted.
3. **One written order.** Stages overlap; each starts before the last one ends.

| Stage | Scroll | What happens |
|---|---|---|
| Clear | 0 to 0.08 | Supporting text and buttons fade, before anything passes over them |
| Face | 0.02 to 0.36 | The object turns to face the visitor |
| Open | 0.08 to 0.50 | The object does its action |
| Go in | 0.06 to 0.80 | The camera travels through |
| Settle | 0.79 to 0.985 | What is inside takes its place in the next section |

A hero 400 to 440 screens-percent tall (`svh`) gives each stage room; about 380 on phones.

## The camera

Move in equal steps of apparent size, not distance, or the last part rushes:
`z = (far + b) ** (1 - k) * (near + b) ** k - b`, with `b` about 1.

## A mechanical action

Speed about 9, damping about 0.72: fast, with one small settle. Start the pieces that follow 0.07 seconds apart.

## The hand-over

The usual flaw is a hard edge scrolling past. Remove it:

1. Give the next section `margin-top: -100svh`, so it waits on top of the hero's last screen, with a clear
   background and its content hidden by `opacity` (screen readers still find it).
2. In the last stage, shrink the picture to the exact place and size of the next section's own picture. Clip the
   canvas to that box with `clip-path: inset(... round ...)`, and turn the hero's background to the next section's.
3. At the end, add a class to the next section: its picture replaces yours in the same spot, and its text fades in.
4. Menu links to that section need `scroll-margin-top` slightly below zero, so they land past the switch.

## Traps

- An entrance animation that keeps its last frame beats a later `opacity`. Fade with `filter: opacity()` instead.
- Hide faded controls with `visibility`, or the keyboard still reaches them.
- Compile the scene before showing it (`compileAsync`), or the first second stutters.
