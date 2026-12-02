# Diagnosis — Scoring an Existing Logo

Run this only for a rebrand. The point is to name what is wrong in words the client agrees with,
so every later logo step has a target.

## The three scores

| Score (1–5) | Question | 1 looks like | 5 looks like |
|---|---|---|---|
| Legibility | Can a stranger read the name and recognise the mark at a glance? | Script or stacked caps that need a second look; mark unrecognisable under 32 px | Name read correctly in one second; mark holds at favicon size |
| Complexity | Can it be reproduced in one colour, embroidered, stamped or engraved? | Many fine lines, gradients, small enclosed details, photo-like rendering | A few solid shapes; works as a rubber stamp |
| Story | Can the client explain why the mark looks like this? | "The previous designer liked it" / no answer | A two-sentence story naming concrete things the brand owns |

## How to run it

1. Show the current logo at three sizes: business-card size, 32 px, 16 px.
2. Show it reversed (white on black) and as a solid silhouette.
3. Ask the client three questions and write the answers verbatim:
   - "What do people get wrong when they read or say the name?"
   - "Where has the logo caused trouble in production (printing, embroidery, signage, app icon)?"
   - "If a customer asked what the logo means, what would you say?"
4. Score each axis and map it to the step that fixes it.

## Mapping scores to steps

| Weak axis | Fixed in |
|---|---|
| Story ≤ 2 | Step 2b (noun list) — the new mark must carry nouns the client chose |
| Complexity ≤ 2 | Step 2d (black-and-white tests) — anything that needs colour or fine detail is cut |
| Legibility ≤ 2 (mark) | Step 2d size tests, then Step 7 size tests by medium |
| Legibility ≤ 2 (name) | Step 2g (wordmark legibility) |

## Template — `logo/diagnosis.md`

```markdown
# Diagnosis — <Brand>

| Axis | Score | Evidence |
|---|---|---|
| Legibility | 2 | Read as "<wrong reading>" by 3 of 4 staff; mark is a smudge at 16 px |
| Complexity | 1 | 7 colours, gradient, fine outline lost in embroidery |
| Story | 1 | Client: "<verbatim answer>" |

Client's words: "<what they said is wrong>"

Keep from the old logo (equity worth carrying): <colour / a shape / nothing>
```

Always ask what is worth keeping. A rebrand that throws away recognisable equity needs a reason.
