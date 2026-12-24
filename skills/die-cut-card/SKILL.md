---
name: die-cut-card
metadata:
  compatible_agents: [claude-code]
  tags: [design, print, business-card, flyer, die-cut, guerrilla-marketing, qr, events, booth, branding]
description: >
  Handout cards nobody throws away: a die-cut shape that looks like a real object and tells a
  joke without words, with a small card behind it for the punchline, logo and a tracked QR code.
  Produces 5 clearly different ideas per product, for one product or a family, on one zoomable
  review canvas, with computed one-piece cut lines, decoded QR codes, claims taken only from the
  live site or docs, and rules on where a card may be left. Use this skill whenever the user asks
  for "die-cut cards", "a flyer people keep", "a creative flyer", "guerrilla marketing card",
  "booth handout", "event giveaway card", "a card shaped like something", "5 card ideas for each
  product", "buat kad bentuk pelik", "flyer yang orang tak buang", "kad untuk booth", "buat
  sampel kad untuk setiap produk", or "idea flyer kelakar". Not for sticker sheets (sticker-pack)
  or a person's own contact card (business-card).
---

# Die-Cut Card

An ordinary flyer looks like an ad, so it's ignored. This skill makes a handout in two parts: a
**shape** that looks like a real object and gets picked up, and a **card** behind it that explains
the joke and gives one thing to do. The drawing earns the attention; the card uses it.

## Command Reference

| Command | What it does |
|---|---|
| `/die-cut ideas <product>` | Pains, objects and jokes only, as a table. No artwork |
| `/die-cut samples <product>` | Full flow: facts → 5 ideas → artwork → cut lines → cards → review canvas |
| `/die-cut samples <a,b,c>` | The same for a product family: one row of 5 per product, on one canvas |
| `/die-cut print <product> <idea>` | Print files for the picked idea, plus a mockup on a real photo |
| `/die-cut verify <folder>` | Re-run the gates: one cut piece, QR decode, live link, text size, claims |

## When to Use

- A booth, meetup, training, campus visit or partner counter needs something people keep
- The user shares a reel or photo of a clever flyer and wants the same for their product
- Several products need sample ideas to compare before anything is printed

| Not this skill | Use instead |
|---|---|
| A sheet of stickers with the same messages in several styles | `sticker-pack` |
| A person's name card with contact details | `business-card` |
| Copy, ads and lead follow-up for the campaign around the card | `market-product` |

## The Two Parts

| Part | Carries | Never carries |
|---|---|---|
| **Shape** (front, about 120 mm on the long side) | One object, one joke. Words only if the real object would have them: a label, a gauge, a note taped on a plug | Tagline, web address, QR code, feature list. The logo only where the object would really have one |
| **Card** (behind it, about 85 × 51 mm) | Punchline (2–3 short lines), one true line about the product, logo, QR code | A second offer, a long feature list, contact details for five people |

If the shape needs the card to be funny, the drawing isn't finished.

---

## The Flow

| Step | Do | Output |
|---|---|---|
| 1. Brand | Find the product's approved logo, colours, fonts and tone, and look at earlier stickers or posters so the family matches. Reuse the real logo paths; never redraw a logo | Brand table per product |
| 2. Facts | Read the live site and the status docs. Mark each claim *live / coming*. Note rules such as "never show X" | Claims you may print |
| 3. Pains | List 8–10 small, daily, slightly embarrassing moments the product fixes | Pain list |
| 4. Objects | Turn each pain into an object, then exaggerate it (`references/idea-bank.md`) | 8–10 ideas |
| 5. Pick 5 | Keep five that differ in object, joke and location. Run the four tests below | Ideas table |
| 6. Draw | Flat vector artwork, thick outline, 600 × 600 viewBox. Draw all of them, then look at one contact sheet before going on | Contact sheet |
| 7. Cut line | Compute it from the artwork (`references/build-recipe.md`). Never trace it by hand | One closed path each |
| 8. Card | Punchline, true line, logo, QR code with its own `utm_source` | Card per idea |
| 9. Gates | QR decode, live link, single piece, text size | Gate log |
| 10. Review | One zoomable canvas, one row per product, one board per idea: shape, card, where it goes, size | Link for the user |
| 11. Print | Only for the ideas the user picks (`references/print-and-placement.md`) | Print files + photo mockup |

Stop at step 10 and let the user pick. Print files for ideas nobody chose are waste.

### Four tests for every idea

| Test | Pass when |
|---|---|
| **Arm's length** | A stranger can name the object in one second |
| **Mute** | It's funny or odd with the card hidden |
| **Pick-up** | There's a reason to touch it: it looks real, misplaced, or about to fall |
| **Link** | The step from the object to the product takes one sentence |

### Copy

- Punchline: the object speaking, or the customer's own excuse. Two or three lines, up to about 20 characters each.
- Write it the way the audience talks. For Malaysian events, casual BM or Manglish usually lands
  better than formal copy. Product names stay as the brand writes them.
- True line: words that already appear on the live site. A feature that is "coming" is printed as coming, or left out.

### Artwork

- Thick outline (about 1.5% of the width), flat fills, one shade per object. Use a gradient only for metal, and check it on the proof.
- Give a face to the object only if it makes the joke better. A bolt that looks real beats a bolt with eyes.
- Small loose marks (sweat drops, motion lines) sit close to the body, so the cut line can take them in.
- No known characters, no other company's logo, and no real person's likeness.

---

## Companions and Fallbacks

| Companion | Used for | If it's missing |
|---|---|---|
| `sticker-pack` | Print engine, CutContour layer and styled QR rules | Use `references/build-recipe.md` for the cut line and give the printer the SVG with the cut path on its own layer |
| `ui-ux-sop` | Routes the review canvas design | Keep to one row per product and one board per idea |
| A design canvas tool | Zoomable review with the user | Build one HTML page with pan and zoom, or a contact sheet PNG per product |
| Photo source (Unsplash or the user's own) | Mockup of the picked ideas on a real photo | Say the samples are flat artwork. Don't draw a fake photo |

---

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Put the logo on the front so people know who it's from" | Then it looks like an ad and nobody picks it up. The card behind does that job |
| "Shape it like our logo" | A logo means nothing to a stranger. An object they know does |
| "Five animals are five ideas" | That's one idea five times. Change the object, the joke and the location |
| "The site says the feature is coming, so print it" | Print can't be patched. Say "coming" or leave it out |
| "One QR code for all of them is simpler" | Then you'll never know which design worked. Use one link per design |
| "Stick them on parked cars, like the reel" | It annoys owners, can mark paint and may need a permit. Use places you're invited to |
| "A realistic loose bolt on their bike will get attention" | It will, as a safety scare. Alarming objects stay on the booth counter |
| "I'll draw the cut line by eye" | It drifts, splits into islands and leaves thin necks. Compute it |

## Red Flags

- The front has a tagline, a web address or a QR code
- The contour step reports more than one piece
- Two ideas share an object, a joke or a location
- A QR code nobody decoded, or a link nobody opened that day
- The joke laughs at the customer, a race, a religion, a body or a tragedy
- The card could pass for a summons, a bill, a bank letter or another official notice
- The idea goes against a brand rule found in step 2
- The card behind sticks out past a narrow shape and nobody mentioned it

## Verification

- [ ] Five ideas per product, each with a different object, joke and location
- [ ] Every shape passes the four tests on the contact sheet
- [ ] Every cut line is one closed path with no holes
- [ ] Every QR code decodes to the exact link, each link has its own `utm_source`, and each address opened that day
- [ ] The user knows the tracking only works if the site has analytics that read the tag
- [ ] Every claim on a card is live on the site or in the docs
- [ ] Logos come from approved files; a low-resolution one is flagged for replacement before print
- [ ] Boards were looked at in the final fonts: nothing clipped, no lone last word on a line
- [ ] The report names a pick per product with a reason, and says where not to leave the risky ones
- [ ] Still open, always listed: paper cut-out test at real size, CMYK proof, phone scan of a printed proof

## Reference Files

| File | When to read |
|---|---|
| [references/idea-bank.md](references/idea-bank.md) | Steps 3–5: turning a pain into an object, joke patterns, worked examples by industry |
| [references/build-recipe.md](references/build-recipe.md) | Steps 6–9: artwork helpers, the computed cut line, QR codes and gates, the board layout |
| [references/print-and-placement.md](references/print-and-placement.md) | Step 11: sizes, stock, joining the two parts, quantities, where to leave them and what to measure |
