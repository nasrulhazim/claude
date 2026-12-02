---
name: logo-workshop
metadata:
  compatible_agents: [claude-code]
  tags: [design, logo, branding, rebrand, workshop, client, noun-list, sketching, black-and-white, wordmark, legibility, merch]
description: >
  Client-facing logo design process that gives a mark a story from the first minute and judges
  shape before colour. Six gated stages: a noun-list workshop with the client (concrete things
  tied to the brand, then combined into ideas, so every concept can say which nouns it carries),
  50–100 fast rough thumbnails, a shortlist of 15 redrawn in black and white with no colour and
  no text (a mark that fails in black and white is cut, whatever it looks like in colour), the
  client picks 3 directions and each is built as a full system (primary mark, variations, a
  pattern and a cap mockup with the "would you wear this cap?" test), a final mark refined for
  the shapes its overlaps and negative space make, and a wordmark legibility pass that fixes
  compound names read as one long word (for example a lowercase underlined letter instead of an
  added space) and proves it with a one-second read test. Also diagnoses an existing logo before
  a rebrand (hard to read, too complex, no story). Produces a workshop board, a thumbnail sheet,
  a black-and-white shortlist sheet, three direction boards and a decision log. Hands off to
  logo-designer, svg-logo-system or product-brand-kit for production files. Use this skill
  whenever the user asks to "run a logo workshop", "rebrand this logo", "logo process with the
  client", "our logo is hard to read", "give the logo a story", "noun list for a logo", "logo
  directions for the client to choose", "black and white logo test", "fix the wordmark so it
  reads right", "bengkel logo dengan client", "rebrand logo ni", "logo lama susah baca", "logo
  takde cerita", "senarai kata nama untuk logo", "uji logo hitam putih", "bagi client pilih 3
  hala tuju", or "betulkan wordmark supaya senang baca".
---

# Logo Workshop

A logo the client can explain is a logo the client will defend. This skill runs the process a
studio uses with a client in the room: start from **nouns the brand owns**, generate ideas by
**volume**, judge them in **black and white**, let the client choose **three directions built as
full systems**, then fix the **wordmark so the name reads the way it is said**. Every stage ends
with a gate and a written decision, so the final mark arrives with its story attached.

It decides *what* the mark is. Production (golden-ratio construction, export packs, brand kit)
is handed to `logo-designer`, `svg-logo-system` or `product-brand-kit`.

## Command Reference

| Command | What it does |
|---|---|
| `/logo-workshop start <brand>` | Full flow: diagnose → nouns → thumbnails → B&W 15 → 3 directions → final → wordmark |
| `/logo-workshop diagnose <logo>` | Score an existing logo on legibility, complexity and story before a rebrand |
| `/logo-workshop nouns <brand>` | Run or prepare the noun-list session and the combination matrix |
| `/logo-workshop sketch` | 50–100 rough thumbnails from the combination matrix |
| `/logo-workshop shortlist` | Pick 15, redraw clean in black and white, run the B&W tests |
| `/logo-workshop directions` | Build the client's 3 picks as full systems with a cap mockup and the wear test |
| `/logo-workshop final <direction>` | Refine the chosen direction; read its negative space |
| `/logo-workshop wordmark "<NAME>"` | Legibility pass on the name lockup with the one-second read test |
| "logo workshop", "rebrand logo ni", "bengkel logo" | Full flow |

## When to Use

- A new brand or a rebrand where the **client takes part** and must sign off on the idea
- An existing logo that is hard to read, too detailed to reproduce, or means nothing to anyone
- A team (agency, software house, trainers) that wants a repeatable process for client logo work
- Teaching logo process: every stage has an artefact a trainee can show

**Not for:** a quick batch of concepts with no client session (use `logo-designer` or
`svg-logo-system`), a full launch identity with landing page and marketing kit (use
`product-brand-kit` after this skill picks the mark), or redrawing someone else's trademark.

## Output Layout

```
logo-workshop/<brand>/
├── 00-diagnosis.md              # only for a rebrand: scores and quotes from the client
├── 01-nouns.md                  # noun list by category + combination matrix + story lines
├── 02-thumbnails/               # 50–100 rough SVGs (t001.svg …) + sheet.html
├── 03-shortlist/                # 15 clean B&W SVGs + bw-tests.html (sizes, reversed, silhouette)
├── 04-directions/
│   ├── a-<idea>/  b-<idea>/  c-<idea>/   # primary, variations, pattern, cap mockup, board.html
├── 05-final/                    # chosen mark, construction notes, negative-space notes
├── 06-wordmark/                 # before/after lockups + read-test log
├── decisions.md                 # every gate: what was kept, cut, and why, with who decided
└── index.html                   # one review page linking every stage
```

---

## The Flow

| Stage | Do | Gate | Output |
|---|---|---|---|
| 0. Diagnose | Rebrand only. Score the current logo 1–5 on legibility, complexity and story, and write down what the client says is wrong in their own words (`references/diagnosis.md`) | Each weak score names the stage that fixes it | `00-diagnosis.md` |
| 1. Nouns | With the client, list 20–40 **concrete** nouns the brand owns: what it makes, where it comes from, who it serves, the ritual of using it, a feeling made visible. Then combine pairs and triples into ideas (`references/noun-workshop.md`) | ≥ 20 nouns from ≥ 4 categories; ≥ 15 combinations; every combination has a one-line story | `01-nouns.md` |
| 2. Sketch | 50–100 rough thumbnails. Speed over polish: one idea per thumbnail, no colour, no type. Spread them across combinations, not 30 versions of one | ≥ 50 thumbnails; ≥ 10 combinations represented; no single combination > 20% | `02-thumbnails/` + sheet |
| 3. Shortlist | Pick 15, redraw each clean as a single-colour SVG. **No colour, no text.** Run the B&W tests: 16 px, 32 px, reversed, silhouette, one-colour stamp (`references/black-and-white-tests.md`) | A mark that fails in black and white is cut. Nothing goes forward on the strength of its colour | `03-shortlist/` + tests page |
| 4. Directions | The client picks 3. Build each as a system: primary mark, horizontal and stacked lockups, icon, a repeat pattern, and a cap mockup. Ask the wear test: "would you wear this cap?" (`references/direction-systems.md`) | Each direction has all five parts; the wear-test answer is recorded verbatim | `04-directions/` |
| 5. Final | Refine the chosen direction. Look at what the overlaps and the empty space form; keep a shape that appears by itself if it adds to the story, remove one that says something unwanted | The mark's story can be told in two sentences using nouns from stage 1 | `05-final/` |
| 6. Wordmark | Read the name lockup cold. If a compound name reads as one long word, fix it with letterform, case, weight or colour, not by adding a space (`references/wordmark-legibility.md`) | One-second read test: ≥ 4 of 5 people say the name the way the client says it | `06-wordmark/` |
| 7. Hand-off | Pass the final mark and its story to `logo-designer` / `svg-logo-system` / `product-brand-kit` for construction and exports | `decisions.md` complete | `index.html` |

### Who decides what

| Decision | Owner | Why |
|---|---|---|
| Which nouns are true to the brand | Client | They know the business; the designer only asks |
| Which 15 go forward | Designer | It is a craft call; the client sees only marks that pass B&W |
| Which 3 directions | Client | Ownership of the idea starts here |
| The final direction | Client, after the wear test | The test makes the choice concrete |
| Wordmark fix | Designer, proven by the read test | Opinion loses to five people reading it |

### Running it with Claude

- Thumbnails (stage 2) are deliberately rough monochrome SVGs, generated in batches and laid out
  on a sheet. A human designer can replace them with pencil sketches photographed onto the sheet;
  the gates stay the same.
- Show the client nothing in colour before stage 4. If they ask, the answer is the rule:
  colour is decided after the shape works.
- Mockups (stage 4) go on **real product photos** (a licensed cap photo from Unsplash, Pexels or
  the client's own shoot). Draw a mockup only when no photo is reachable, and label it as drawn.

---

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "We already know the idea, skip the noun list" | Then the story is the designer's, not the client's. The list takes 30 minutes and is what the client will repeat when they present the logo |
| "Ten good sketches are enough" | The first ten are the obvious ones every competitor already has. Volume is how you get past them |
| "It looks much better in the brand colour" | Colour hides weak shape. Fax, emboss, embroidery, a one-colour stamp and a favicon all strip it away |
| "Let's show the client all 15" | Fifteen choices stall a client. Show the 15 only if asked; ask them to pick 3 |
| "One direction in three colourways gives them choice" | That is one direction. The three must differ in idea, not palette |
| "The client likes it on screen, so it's approved" | Screen approval is cheap. "Would you wear this cap?" makes them imagine owning it in public |
| "Just add a space between the words" | It changes the registered name and the domain story. Fix how the eye splits the word, not the spelling |
| "I can read the wordmark fine" | You have read it 200 times. Test it on five people who haven't |

## Red Flags

- A concept nobody can explain with nouns from `01-nouns.md`
- Thumbnails that are all variations of the first idea
- Colour, gradients or the brand name appearing before stage 4
- A shortlist mark that turns into a blob at 16 px or disappears when reversed
- Directions that share the same symbol and differ only in frame or colour
- A drawn cap mockup presented as a photo
- A wordmark fix nobody outside the team has read
- `decisions.md` missing who made a call, or why something was cut

## Verification

- [ ] (Rebrand) `00-diagnosis.md` scores the old logo and quotes the client
- [ ] `01-nouns.md`: ≥ 20 nouns across ≥ 4 categories, ≥ 15 combinations with story lines
- [ ] ≥ 50 thumbnails covering ≥ 10 combinations, none above 20% of the total
- [ ] 15 shortlist SVGs are single colour, contain 0 `<text>` elements and pass the B&W tests page
- [ ] 3 directions, each with primary, horizontal, stacked, icon, pattern and cap mockup
- [ ] Wear-test answer recorded verbatim for each direction
- [ ] Final mark's two-sentence story uses nouns from stage 1
- [ ] Wordmark read test logged: ≥ 4 of 5 readers say the name correctly in one second
- [ ] `decisions.md` lists every gate with owner and reason; `index.html` links every stage
- [ ] Hand-off named: which production skill takes the mark next

## Reference Files

| File | Read when |
|---|---|
| `references/diagnosis.md` | Stage 0 — scoring an existing logo before a rebrand |
| `references/noun-workshop.md` | Stage 1 — running the noun session, categories, combination matrix, story lines (EN + BM prompts) |
| `references/black-and-white-tests.md` | Stages 2–3 — thumbnail rules, the B&W test set and the tests page |
| `references/direction-systems.md` | Stage 4 — what a full direction contains, the board layout, the wear test |
| `references/wordmark-legibility.md` | Stage 6 — compound-name problems, fixes ranked, the one-second read test |
| `references/example-chocolate-rebrand.md` | Any stage — a worked example of the whole process on a chocolate brand rebrand |
