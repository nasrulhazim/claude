---
name: workshop-builder
metadata:
  compatible_agents:
    - claude-code
  tags:
    - training
    - workshop
    - labs
    - slides
    - diagrams
    - courseware
    - teaching
    - laravel
description: >
  Builds and runs a multi-day hands-on technical workshop around one app that ships with planted
  problems: numbered labs (LAB.md + a participant HTML pack), failing behaviour tests per issue,
  answer patches that reach the repo only after each lab, a per-day slide deck (problem slides
  before the lab, answer slides after, trainer notes on every slide), before/after lab diagrams,
  a locked answer-code deck, "check it works" scripts that prepare data so the fix can be tried by
  hand, and the end-of-course hand-over (PDF export of slides, diagrams and answers, uploaded and
  organised). Use this skill whenever the user wants to plan, build, re-plan or deliver a training
  course with labs — "build the labs for my Laravel training", "set up a workshop repo with broken
  issues", "add a lab", "write the slides for day 3", "make the diagram for lab 9", "show answer 7",
  "push the answer for lab 5", "unlock the lab", "export the slides to PDF and upload", "buat lab
  baru", "buat slide untuk hari 2", "tambah diagram lab", "show answer lab 10", "push jawapan lab",
  "plan semula jadual hari ni", "export slide jadi PDF", "upload nota kursus". Not for a single
  self-contained interactive lesson (courseware-builder) or for client proposals (sales-planner).
---

# Workshop Builder

One app, many planted problems, one lab per problem. Participants reproduce the problem, fix it,
and turn a red test green; the trainer reveals the answer only after the lab. Everything else
(slides, diagrams, code deck, checks, PDFs) is generated from a few source files so the materials
stay in step with the repo.

## Command Reference

| Command | What it does |
|---|---|
| `/workshop plan` | Interview, then write the course spec: days, issues, schedule, test policy |
| `/workshop lab NN` | Add or rework one lab end to end: issue test, LAB.md, answer patch, slides, diagram, check, code deck |
| `/workshop show NN` | Stage the answer for lab NN on the app repo for a live demo (never committed) |
| `/workshop push NN` | After the lab: commit the answer on `main`, update the README, run the gates, push |
| `/workshop replan` | The class ran faster or slower: move labs between days and update every place that names them |
| `/workshop deliver` | Export slides, diagrams and answers to PDF and upload them, organised, to the client's drive |

---

## 1. The Shape of a Workshop

| Piece | Source of truth (edit this) | Generated (never hand-edit) |
|---|---|---|
| Course spec | `documentation/course/app-spec.md`: issues, schedule, test policy | — |
| App repo | `<app>/` with one commit "problems only" (the base) | — |
| Issue test | `tests/Issues/IssueNNTest.php`: behaviour only, never names a class or pattern | — |
| Lab | `materials/labs/issue-NN/LAB.md` | Participant HTML pack via `build.py` |
| Answer | `documentation/answers/main/issue-NN.patch` (one commit) | Code deck pages |
| Check | `documentation/tools/checks/NN.sh` (line 1 = the note) | "check-it-works.sh" in the code deck |
| Diagram | `documentation/tools/diagram/labs/NN.js` | One diagram page with every lab |
| Slides | `documentation/slides/day-N.html` on a shared `deck.css` + `deck.js` | PDFs |

Rule of the house: **change the spec first, then the app, then the materials** — and every
participant-facing doc names the same commands, scripts and issue numbers as the repo.

## 2. Answers Enter the Repo Only After the Lab

| Stage | `main` holds | How |
|---|---|---|
| Before the course | Problems only + all issue tests (red) | One commit, tagged or noted as the patch base |
| Lab NN running | Still red for NN | Demo with `show NN`: patch staged, not committed |
| Lab NN done, user says so | Answer NN | `git am issue-NN.patch`, README "Answered so far", amend, gates, push |
| Course over | All answers | Full suite green, CI green |

- No solutions, solution tags, or comments that name the problem before the lab. Never in the pack.
- One commit per answer, comments that say *why*. Extra labs ship their tests first ("tests only"
  commit), answers later.
- Applying a later answer can 3-way-merge badly (a dropped import). Run Pint + static analysis + the
  full suite before every push and regenerate the patch from the fixed commit.

Details: [references/repo-and-answers.md](references/repo-and-answers.md).

## 3. The Lab

Every LAB.md has the same sections, in this order: header (day, slot, minutes, the test filter),
Objective, What you will learn, Your output, What users report, Before you start, **Reproduce**,
Your task, **Check your fix**, Done when, Stuck.

- **Reproduce names everything:** the tenant/faculty, a Who / Sign in as / Window table (private
  window for the second role), the exact room or record, the exact day and time. "Book a room"
  wastes ten minutes per pair; "Staff books Room 2 next Thursday 10:00–11:00" does not.
- Each lab uses its own slot so labs never collide, and seed data must never occupy those slots.
- Infra a lab needs (a websocket server, a mail catcher, a build step) is written **in the lab**,
  including the compose block, not only on a slide.
- Commands a participant runs live in the lab or the code deck, never only on a slide.

Template: [references/lab-template.md](references/lab-template.md).

## 4. Slides

Per lab, in the day deck: section → brief (why, what, result) → the report → **See it** (table:
Who, Room, Do, Expect) → your turn → *(lab)* → answer slides → key code (short; the full code lives
in the code deck) → one slide with the code-deck link and a plain QR. Every slide carries trainer
notes. The **Today** slide holds the real times and is updated the moment the plan changes.

- Tables beat bullet lists for steps; the user reads slides from the back of the room.
- Diagrams before concepts, not after: a fundamentals topic (queues, caching, tenancy) gets its
  picture before the tool that manages it.
- New material goes into the **existing day deck**, never a new deck, unless asked.
- Check every new slide in the browser at the real window size before publishing; overflowing
  tables are the commonest defect.

Details: [references/slides.md](references/slides.md).

## 5. Diagrams

One data file per lab: `before` map, `after` map, and `scenes` that light up links and mark nodes
`bad` / `good`. Titles match the lab title. Diagrams show answers: keep the page private until the
course is over. Schema: [references/diagrams.md](references/diagrams.md).

## 6. Code Deck and Checks

One page, VS Code style, every answer file as a diff, each lab encrypted with its own key; the owner
unlocks a lab after it is taught. Each lab ends with `check-it-works.sh`, which **prepares the data**
(truncate, find a free slot, create the record that the fix acts on), then tells the trainer what to
do by hand, then verifies. A check that does the action itself proves nothing in front of a class.
Details: [references/code-deck.md](references/code-deck.md).

## 7. Re-planning During the Week

When the class finishes early or late, change, in one pass: the Today slide of each affected day,
lab headers (day and slot), the diagram day groups, the spec's schedule, and the closing "done"
slide's test count. Prefer pulling the next lab forward over inventing filler; check the client's
stated outcomes before adding a bonus topic they never asked for.

## 8. Delivery

Export every deck to PDF (headless Chrome, print CSS at 1920×1080), every diagram scene to a
per-day PDF, the answers to a per-day PDF, then upload in this layout: `Slides/` (numbered
`00-Overview`, `01-Day-1` …), `Diagram/`, `Answers/`, `Archive/` (anything replaced — move, never
delete). Details: [references/delivery.md](references/delivery.md).

---

## Common Rationalizations

| Excuse | Reality |
|---|---|
| "I'll commit the answer now, the lab is nearly done" | The pair still working on it pulls and sees the fix. Wait for the user's word. |
| "The slide explains the setup, the lab can skip it" | Participants work from the lab. Missing compose blocks cost the whole room 15 minutes. |
| "Any room will do for the demo" | Two pairs pick the same slot and fight the overlap rule. Name the room, day and time. |
| "A new deck keeps it tidy" | The trainer presents from the day deck. New material goes there. |
| "The check script can cancel the booking itself" | Then nobody sees the mechanism. Prepare data, act by hand, verify. |
| "Tests pass, the diagram can wait" | A lab without its picture is explained twice. Ship them together. |

## Red Flags

- A solution, hint comment or answer tag on `main` before its lab is done
- A Reproduce step without the role, tenant, record and time
- Two labs that use the same room and slot
- A command that exists only on a slide
- The Today slide still showing yesterday's plan
- A deck, artifact or PDF published without being opened in the browser first
- Something replaced on the client's drive and the old copy gone instead of archived

## Verification

- [ ] Issue test red on `main` before the lab, green with the patch
- [ ] LAB.md has the role table, tenant, record and time; pack rebuilt; links check passes
- [ ] Slides: See it table, answer slides after the lab, notes on every slide, Today updated
- [ ] Diagram title matches the lab; before/after scenes render
- [ ] Check script prepares data, then a manual step, then verifies
- [ ] Code deck rebuilt; the lab unlocks
- [ ] After the push: Pint, static analysis, arch tests and the full suite green; README updated

## Reference Files

| File | Contents |
|---|---|
| [references/repo-and-answers.md](references/repo-and-answers.md) | Problems-first repo, patch base, `answer show/reset`, push procedure, extra labs |
| [references/lab-template.md](references/lab-template.md) | LAB.md template, Reproduce table, pack build rules |
| [references/slides.md](references/slides.md) | Deck engine, per-lab slide sequence, See it table, Today slide, branding |
| [references/diagrams.md](references/diagrams.md) | `labs/NN.js` schema: nodes, links, scenes, day groups |
| [references/code-deck.md](references/code-deck.md) | Encrypted answer deck, keys and unlock, check scripts |
| [references/delivery.md](references/delivery.md) | PDF export commands, upload layout, archive rule |
