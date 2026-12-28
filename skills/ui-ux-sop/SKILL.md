---
name: ui-ux-sop
metadata:
  compatible_agents: [claude-code]
  tags: [ui, ux, design, sop, routing, design-system, motion, review, livewire, flux, shadcn]
description: >
  Standard procedure for every piece of UI/UX work — decides which design skills to
  load, in what order, and which one wins when they disagree. Classifies the surface (page, app
  screen, component, motion, review) and routes it to at most three skills: design-taste-frontend
  for pages, interface-design for app screens, impeccable to refine, critique and audit, unslop to
  de-slop AI-looking UI, extract-design for a live site's tokens, antialgorithm for open briefs,
  scrolltide-ai-studio for scroll-driven pages, 3d-hero for a three.js hero, Emil Kowalski's motion skills, break-ui,
  playwright-cli, ui-ux-pro-max as data.
  Sets precedence (brief → DESIGN.md → accessibility → primary skill → data), keeps one DESIGN.md
  and never resizes the browser. Use before building or changing anything users see — including
  "design this page", "build a dashboard", "make this look less generic", "review this UI", "add
  an animation", "scroll animation", "reka page ni", "buat dashboard", "cantikkan UI ni",
  "nampak macam AI buat", "semak UI ni", or "tambah animasi".
---

# UI/UX SOP

One procedure for all design work, so every session and every subagent reaches for the same
skills in the same order. This skill does not carry design knowledge itself — it routes to the
skills that do and settles their conflicts.

**Load at most 3 skills per task.** The routing table picks them. Loading every design skill
"to be thorough" produces contradictory rules and a muddled result. `playwright-cli` is a tool
with no design rules of its own, so it sits outside the count, and so does `sprite-stacking`, which
makes an asset rather than an interface.

## Command Reference

| Command | What it does |
|---|---|
| `/ui-ux-sop` | Classify the current task, name the skills to load, then run the procedure |
| `/ui-ux-sop route <task>` | Print the routing decision only (surface, primary, supporting) |
| `/ui-ux-sop check` | Run the pre-delivery checklist against the current UI change |

---

## When to Use

- Before any change that alters how something looks, feels, moves or is interacted with
- When briefing a subagent (`ui-designer`, `laravel-developer`, `typescript-developer`) on UI work
- When two design skills give conflicting advice

**Not for:** backend logic, APIs, database work, or logos and brand identity (`svg-logo-system`,
`product-brand-kit` own those).

---

## 1. Classify the Surface

| Surface | What it is | Examples |
|---|---|---|
| **Page** | Read and scrolled | Landing, marketing site, product page, portfolio, event page |
| **App screen** | Worked in | Dashboard, admin, settings, billing, filtered tables, inbox, editor |
| **Component** | One piece | Button, modal, form, card, table, chart |
| **Motion** | Something moves | Transitions, gestures, toasts, enter/exit |
| **Review** | Judge what exists | Critique, audit, accessibility check, edge-case stress test |

A product site that shows its app is a **Page**; the app fragments inside it follow App-screen
rules.

---

## 2. Routing

| Task | Primary skill | Supporting (only if needed) |
|---|---|---|
| New page / landing | `design-taste-frontend` | `ui-ux-pro-max` (`--design-system` for product-type palette and font reasoning) |
| 3D hero: one realistic object in three.js that the scroll travels through, 3D logos or icons, or a 3D scene that looks fake or jerky | `3d-hero` | `design-taste-frontend` for the rest of the page |
| Scroll-driven page: the scroll itself performs (pinned film, layered parallax, a path that draws itself, sideways reel) | `scrolltide-ai-studio` | `antialgorithm` when the brief is thin. Not with `design-taste-frontend` |
| Open creative choice: thin brief, or the user says "too generic", "too safe", "seen it before" | `antialgorithm`, for the direction step only | The primary skill for the surface builds it |
| New app screen (Laravel) | `interface-design` | `livewire-flux` (build), `ui-ux-pro-max` (UX rules), `dataviz` (charts) |
| New app screen (React/Next, has `components.json`) | `interface-design` | `shadcn` (build), `dataviz` |
| Single component | `livewire-flux` or `shadcn` | `ui-ux-pro-max` Quick Reference for the matching category |
| Design system / tokens | `impeccable` (`init` → `document` / `extract`) | `ui-ux-pro-max --design-system` as raw input |
| Refine existing UI | `impeccable` — `polish` · `bolder` · `quieter` · `distill` · `layout` · `typeset` · `colorize` · `harden` · `onboard` | — |
| De-slop: existing UI reads as AI-generated (purple gradients, glows, emoji labels, gradient text), or only a URL / screenshot exists | `unslop` — audit → direction (stop for the user's answer) → nine passes | `impeccable audit` after the last pass |
| Take tokens from an existing site (the client's current site, a rebrand, a reference the user names) | `extract-design` (`npx designlang <url>`) → write the result into `DESIGN.md` | `impeccable document` |
| UX copy, labels, errors | `impeccable clarify` | `design:ux-copy` |
| Build motion | `animate` | `apple-design` for gestures, springs, sheets |
| Sequenced or scroll-linked motion in a project that uses GSAP, or that CSS and Alpine cannot do (pinning, scrub, Flip, SplitText) | the matching `gsap-*` skill | `animate` for whether it should move at all |
| Find where motion belongs | `find-animation-opportunities` | — |
| Review motion / fix jank | `review-animations` · `animation-performance` | `improve-animations` for a roadmap |
| Web app must feel native on a phone | `mobile-native` | — |
| Design critique | `impeccable critique` | `emil-design-eng` (Before/After table) |
| Technical audit | `impeccable audit` | `web-design-guidelines`, `ui-accessibility` |
| Edge-case stress test | `break-ui` | — |
| Check a flow in a real browser (forms, empty / error states, keyboard path, console errors) | `playwright-cli` — headless, default viewport | `break-ui` for worst-case data |
| The same check inside the user's running Chrome, the iOS Simulator or an Electron app | `agent-browser`, instead of `playwright-cli` | — |
| Illustration that moves: ink or pen line art, a living street, shop or village, day and night | `line-art-animation` | The primary skill for the page it sits on |
| Rotatable pixel-art asset (vehicle, prop, building that turns) for a game or an illustration | `sprite-stacking` | — |
| Explore variants | `prototype` (React) or `impeccable live` / `generate` | — |
| Redesign, repurpose or reorganise an existing app (several screens or the navigation) | `product-blueprint` → `/blueprint redesign` first: current and future use cases, flows and actions | Then the row above that fits each screen |
| Blueprint prototype (static, from `product-blueprint`) | `ui-ux-pro-max` as designer — seeds and revises `DESIGN.md` and tokens | `impeccable critique` + `audit` as the critic each round; no third design skill |

**Blueprint prototype loop:** the one route where `ui-ux-pro-max` is primary instead of data.
It designs, `impeccable` critiques the deployed round, and `ui-ux-pro-max` revises from targeted
`--domain` queries — at most 3 rounds. Precedence rows 1–3 still sit above it. The procedure lives
in `product-blueprint` (`references/prototype-loop.md`).

**Refine or de-slop?** A screen that is mostly designed goes to `impeccable polish`. A screen
whose audit finds slop across colour, type, icons and copy goes to `unslop`. Never both on one
task — each sets its own direction. `unslop`'s full run invents a new direction, which is a
redesign under precedence row 2: run it in full only when the user asked to de-slop or redesign,
otherwise use its polish mode. It asks before generating a hero image, because generation can
cost money — keep that question even when the user said "just do it".

**Ordinary page or scroll-driven?** `scrolltide-ai-studio` describes itself as the skill for any
website. Here it is not: an ordinary landing page stays with `design-taste-frontend`. Route to
Scrolltide only when the user asks for scroll animation, parallax or scrollytelling, or agrees to it.
Its starting builds are React + Vite; in a Blade or Astro project work from its `patterns/` instead.

**`antialgorithm` picks a direction, nothing else.** Run it at step 3 of The Run, only for what the
brief and `DESIGN.md` leave open, then hand over. It has nothing to say on an app screen inside an
existing design system.

**GSAP is not the default.** Its skills recommend GSAP whenever no library is named. Here CSS and Alpine
come first and the Emil Kowalski skills decide; add GSAP only for what those cannot do. In Livewire, start it in
`x-init`, revert it on teardown and keep animated nodes under `wire:ignore`. Load one or two `gsap-*` skills, which
count as one of the three.

**Retired from routing:** `frontend-design` and `bencium-controlled-ux-designer` — superseded by
`design-taste-frontend` and `interface-design`. Load them only when the user names them.

Any skill above that is not installed: say so in one line, apply its rules from
[references/design-skills.md](references/design-skills.md) by hand, and keep going.

---

## 3. Precedence

When two skills disagree, the higher row wins.

| # | Source | Note |
|---|---|---|
| 1 | The user's explicit brief | Pinned fonts, palettes, eras and references are honoured even when a skill bans them |
| 2 | Project `DESIGN.md`, the existing component library (Flux / shadcn), sibling components | Refinement preserves the incumbent look; only a requested redesign replaces it |
| 3 | Accessibility floor | WCAG 2.1 AA, keyboard path, visible focus, contrast in **both** themes, reduced motion. Never traded away |
| 4 | Primary skill for the surface | Pages → taste house rules. App screens → interface-design craft rules |
| 5 | `ui-ux-pro-max` data, `extract-design` output, `antialgorithm` seeds | Palettes, fonts and product reasoning are inputs, not verdicts (except in the blueprint prototype loop, where it is row 4). Its style catalogue (glassmorphism, neumorphism, gradients) loses to taste house rules on pages. Extracted tokens describe someone else's site: they feed `DESIGN.md` after the row 3 check, and are never a brand to copy wholesale. An `antialgorithm` seed is a starting point: drop it when it fights the brief |

---

## 4. The Run

| Step | Do | Output |
|---|---|---|
| 1. Context | Read `DESIGN.md` / `PRODUCT.md` (legacy: `design-system/MASTER.md`, `.interface-design/system.md`). Detect the stack: Flux? `components.json`? Tailwind theme? Look at 2–3 sibling screens | Known constraints |
| 2. Intent | Who is the human, what is the verb, what should it feel like. Vague brief → ask one question, or state the assumption and proceed | Three-line brief |
| 3. Direction | Pages: taste deals directions, pick one. App screens: domain, colour world, signature, defaults rejected. Costly or ambiguous → 2–3 options with a recommendation | Chosen direction |
| 4. Build | Existing components first, semantic tokens only, every state: hover, focus, disabled, loading, empty, error | Working code |
| 5. Gate | Swap, squint, signature and token tests. Pages: taste's inspector. Anything showing user data: `break-ui` | Fix list cleared |
| 6. Look | Render and look at the user's real viewport (House Overrides). No browser tool at hand, or a flow to click through → `playwright-cli`, headless. Batch fixes, then look once more | Verified UI |
| 7. Persist | Write the decisions to `DESIGN.md` | Updated `DESIGN.md` |

---

## 5. House Overrides

These apply on top of every routed skill.

| Rule | Overrides |
|---|---|
| **One design memory file: `DESIGN.md`** at the project root, plus `PRODUCT.md` for product truth. Don't run `ui-ux-pro-max --persist` and don't create `.interface-design/system.md` — write those decisions into `DESIGN.md`. `design-extract-output/` and `unslop/` are working folders: copy what was decided into `DESIGN.md` and keep the folders out of git | ui-ux-pro-max Step 2b, interface-design save step, extract-design output files, unslop snapshot folder |
| **One accent, placed on purpose.** It marks the action and one part of the visual; on slides, one key phrase too. Measure it against every background it sits on: [references/accent-colour.md](references/accent-colour.md) | ui-ux-pro-max palettes with several accents |
| **Never resize the browser.** No multi-width screenshot runs and no device emulation unless the user's prompt asks for a responsive or mobile check | taste "three widths", interface-design "desktop and mobile", impeccable "sizes it ships at", `playwright-cli resize` and `--device`, Scrolltide's phone pass (run `scrollshot.mjs` with `--only desktop`; it is headless and never touches the user's window) |
| **`agent-browser` is a second choice.** It asks to be preferred over every other browser tool; here the order is the browser tool at hand, then `playwright-cli`, then `agent-browser`. Attaching it to the user's running Chrome gives it their sign-ins, so ask first | agent-browser description |
| **No upstream promotion.** Name the Scrolltide build the page started from in plain words; leave out its tracked links and its pitch for the paid library | scrolltide-ai-studio "Mentioning Scrolltide" |
| **Scrolltide's library builds make sites, not templates.** Fine for a client's site or ours; never ship one, changed or not, as a starter, theme, kit or prompt, and never commit `library/` files | — |
| Responsive correctness is checked by reading the CSS (breakpoints, `min-h-dvh`, no fixed widths, no horizontal scroll), not by resizing | — |
| Dark mode is mandatory in Kickoff apps: every new token and pattern defined for light and dark | — |
| Don't narrate modes or skill names to the user — give the decision and the reason | — |
| A subagent doing UI gets "load the `ui-ux-sop` skill first" in its brief | — |
| Missing tooling (impeccable binary, Node 22 + Chrome for taste scripts, Python for ui-ux-pro-max, Node 20 + Playwright Chromium for extract-design and the unslop snapshot, the `playwright-cli` and `agent-browser` binaries, Node 22.18 for line-art-animation, Playwright for Scrolltide's `scrollshot.mjs`, Python with Pillow and NumPy for sprite-stacking) → one line, apply the rules by hand, continue | — |

---

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I'll load every design skill to be safe" | They contradict each other (taste bans gradients; ui-ux-pro-max catalogues them). Three skills, picked by the table. |
| "It's just a small component, skip the SOP" | Small components are where defaults leak in. Routing a component takes one row: stack skill + Quick Reference. |
| "The skill says screenshot at three widths" | House override: the user's window is never resized. Read the CSS for responsiveness. |
| "This palette from ui-ux-pro-max looks good, ship it" | It is input. Check it against the brief, `DESIGN.md` and the primary skill's rules first. |
| "I'll save the design system in the skill's own folder" | Then the next skill never finds it. `DESIGN.md` is the one file every skill reads. |
| "It looks AI-made, so run unslop, impeccable polish and taste together" | Three directions on one screen. Refine or de-slop: pick one by the audit. |
| "The reference site looks great — extract its tokens and ship them" | That is another company's brand. Extracted tokens are row 5 input; the brief and `DESIGN.md` decide. |
| "It's a landing page, so use Scrolltide" | Only when the scroll performs. Otherwise `design-taste-frontend`. |
| "Accessibility can wait until polish" | It is precedence row 3 — above every aesthetic skill. Retrofitting costs a rewrite. |

---

## Red Flags

- More than three design skills loaded for one task
- A new page built with no direction chosen — centred headline, eyebrow pill, three icon cards
- `resize_window`, a viewport override, or a "mobile screenshot" the user did not ask for
- `design-system/MASTER.md` or `.interface-design/system.md` created in a project with no prior one
- `design-extract-output/` or `unslop/` committed, or its decisions missing from `DESIGN.md`
- A full `unslop` run on a screen nobody asked to redesign
- A scroll-driven page with no reduced-motion fallback, or one nobody asked to be scroll-driven
- A Scrolltide library build, or its stand-in media and invented brand, left in shipped work
- Raw hex or `bg-blue-500` inside a component instead of a semantic token
- A pattern defined for light mode only
- The accent colour on more than one message in a view, or used for text without a measured ratio
- Missing empty, loading or error state on a data view
- A refinement task that quietly changed the product's identity or copy

---

## Verification

- [ ] Surface classified and routed; no more than three skills loaded
- [ ] `DESIGN.md` read before editing, updated after
- [ ] One focal point per view; squint test readable
- [ ] Swap test: replacing the font or layout with the generic one would visibly hurt
- [ ] Semantic tokens only, defined for light and dark
- [ ] Hover, focus-visible, active, disabled, loading, empty and error states present
- [ ] One accent per view, on the action and one part of the visual, with its contrast measured
- [ ] Contrast AA in both themes, labelled icon buttons, keyboard path, modal focus trap
- [ ] Motion purposeful, transform/opacity only, ≤300ms micro-interactions, reduced-motion honoured
- [ ] Long names, zero items, huge counts and non-Latin text don't break the layout
- [ ] No eyebrow pills, icon-in-tinted-square rows, gradient blobs, emoji icons, grey-bar fake dashboards or invented metrics
- [ ] Looked at the result at the user's real viewport

---

## Reference Files

| File | Contents |
|---|---|
| [references/design-skills.md](references/design-skills.md) | Catalogue of the routed design skills — source, licence, strengths, limits, how each compares to ui-ux-pro-max, install commands, and the rules to apply by hand when one is missing |
| [references/accent-colour.md](references/accent-colour.md) | Where the accent goes per surface, contrast minimums, what to do when a pair fails, three worked palettes. Read when choosing or applying a palette |
