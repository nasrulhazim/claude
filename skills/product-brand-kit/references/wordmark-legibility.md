# Wordmark Legibility — Logo Step 2g

Many brand names are two words written as one: a prefix plus a noun, a name plus a product,
a local word plus an English word. Set in all caps with even spacing, the eye reads one long
unfamiliar word and stumbles. The fix is to change how the eye **splits** the word, without
changing the spelling or adding a space.

## Spot the problem

| Symptom | Example shape |
|---|---|
| All caps compound | `DECOCOA` read as "deco-coa" instead of "De Cocoa" |
| Repeated letters at the join | `GATHERHUB` — the H–H junction blurs |
| A prefix that is also a word | `DEVHUB`, `MYSHOP` — readers guess where the break is |
| Mixed language | A Malay word joined to an English word, read with the wrong vowels |

## Fixes, in order of preference

| # | Fix | How it works | Watch out for |
|---|---|---|---|
| 1 | Case change on one letter | Drop the prefix to lowercase, or a single letter (`deCOCOA`, or a lowercase `e` among caps) | Must still look intentional at small sizes |
| 2 | Mark the break on a letter | Underline, a bar or a dot under the last letter of the first word (e.g. lowercase `e` with an underline) | The mark must not read as a separate glyph or punctuation |
| 3 | Weight split | First word lighter, second bolder (or the reverse) | Weak in one-colour embossing; test it like step 2d |
| 4 | Colour split | Two colours on the two words | Disappears in one-colour use, so never the only fix |
| 5 | Tracking or kerning gap | A slightly larger gap at the join | Close to "adding a space"; use only alongside another fix |

Adding a real space or a hyphen is out of scope: it changes the name, the domain and the
registration. If the client wants that, it is a naming decision, not a lockup fix.

## The one-second read test

1. Prepare the current lockup and 2–3 fixed versions, each alone on a white card.
2. Find 5 people who have not seen the brand (not the team, not the client's staff).
3. Show each card for about one second, then hide it.
4. Ask: "Say the name you just read." Record exactly what they said.
5. Pass: ≥ 4 of 5 say it the way the client says it.

## Log — `logo/wordmark/read-test.md`

```markdown
| Version | Reader 1 | Reader 2 | Reader 3 | Reader 4 | Reader 5 | Pass |
|---|---|---|---|---|---|---|
| Before (all caps) | deco-coa | decoca | de cocoa | deco-coa | decoka | 1/5 ✗ |
| Lowercase underlined e | de cocoa | de cocoa | de cocoa | dee cocoa | de cocoa | 5/5 ✓ |
```

Then confirm the chosen fix still works at the icon-lockup size and in one colour.
