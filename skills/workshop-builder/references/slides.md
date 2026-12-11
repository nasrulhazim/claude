# Slides

## Engine

One `deck.css` + `deck.js` shared by every deck (`00-overview.html`, `day-1.html` … `day-N.html`).
Each slide is `<section class="slide …">` with an `<aside class="notes">` for trainer notes.
`#day-N-S` deep-links a slide. A print stylesheet makes every slide one 1920×1080 PDF page.
Client and main-contractor logos lead on every slide when the trainer is a subcontractor.

## Per-day sequence

| # | Slide | Content |
|---|---|---|
| 1 | Title | Day name, one-line lede, meta: which labs this morning and afternoon |
| 2 | Why, what, result | Brief for the day |
| 3 | Today | Real times. Update it whenever the plan changes |
| 4 | Yesterday | What they can do now; the `git pull` / `migrate` they must run |
| … | Concept slides | Diagram first, then the words |

## Per-lab sequence

| Slide | Content |
|---|---|
| Section | Lab title + one line |
| Brief | Why, what, result |
| The report | The user complaint |
| See it | Table: Who (role, window) · Room · Do · Expect |
| Your turn | What to build, the test filter, minutes |
| *(lab runs)* | |
| Answer | The idea in one picture or table |
| Key code | The smallest excerpt that shows the idea; link to the code deck |
| Code link | Code-deck link + plain black-on-white QR |

## Rules

- Tables over bullets for any steps, times or comparisons.
- Answer slides come after the lab and are labelled as such; nothing before the lab leaks the fix.
- Diagrams are inline SVG in the deck's tokens; reuse one helper so they look alike.
- New slides go into the existing day deck. Never start a parallel deck unless asked.
- Before publishing: open the slide in the browser at the user's real window size; fix overflow.
- Closing slide of each day: what they built, total tests green.
- Reference slides (a public starter kit's CI files, a deploy script) state what was read and where.
