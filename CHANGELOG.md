# Changelog

All notable changes to this project are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com) and this project adheres to [Semantic Versioning](https://semver.org).

## [Unreleased]

## [2.36.0] - 2026-12-28

### Added

- `make-video`: product marketing videos have one structure, a fixed intro, a new middle and a fixed outro, with music that
  changes from video to video (`references/product-marketing.md`)
  - Looks for the product's own `<product>-video` skill first, and says how to write one after the first video
  - One language on every frame, including the intro and outro

## [2.35.0] - 2026-12-28

### Changed

- `product-blueprint`: the flow map is now one standard page on React Flow, the same in every project
  - Each use case opens as four steps: Use case, Flow, Actions, Mockups. Current and Future show in every step
  - Flow is a path tree with the current route above the future one; Mockups is a board with today's screenshots above the
    new designs, numbered buttons and lines to the screens they open
  - `check` now asks for a screenshot of every current screen that a future screen replaces. An older map may show this as open
  - The tool is two plain files, `scripts/flow-map.mjs` and `scripts/flow-map-viewer.html`, copied into a project. It replaces
    `references/flow-map-tool.md`. To update an existing map, copy both files in and run `build`; `flows.json` stays as it is
- Installer and manifest: files in a skill's `scripts/` folder are installed too

## [2.34.0] - 2026-12-28

### Added

- `3d-hero`: a landing-page hero built around one realistic 3D object in three.js, with a flat hero as the automatic fallback
  - `references/starter.md` unpacks into a working page; `realism.md` and `motion.md` fix scenes that look fake or feel jerky
  - `references/checks.md`: scripts that photograph every state and scroll stage and measure how evenly the scene moves
  - Other companies' logos: read the owner's rules before making them 3D
  - `references/full-scene.md`: six techniques in order for a film look, which ones a landing page should skip, and tested
    recipes for worn metal and motion blur that keeps frames on time
- `ui-ux-sop`: routes 3D heroes, logos and icons to `3d-hero`

## [2.33.0] - 2026-12-28

### Changed

- `make-video`: Voicebox is the narrator in every mode unless the user names another voice; it never asks and never uses the
  system voice. New `scripts/voicebox.py` starts it, speaks the lines and trims them. Default voice `af_bella`

## [2.32.0] - 2026-12-27

### Added

- `product-announcement`: the last step of every user-facing feature. One banner from the product's real screens, one
  chat message ready to paste, one short email, all saying the same thing
  - Checks that users can really get the update first. An app that is uploaded or in review is marked on hold
  - Nothing is sent without a yes that saw the number of recipients
  - `references/banner.md` and `references/message-templates.md` (English and Malay)
- Project Start block: a feature is finished when its announcement is ready

## [2.31.0] - 2026-12-25

### Added

- `product-blueprint`: a detailed flow map, published as an artifact of its own beside the blueprint. It chains
  requirement, use case, flow, action and mockup for the current and the future state, in five gates
  - `/blueprint flows`, `/blueprint redesign`, `/blueprint audit` and `/blueprint promote`
  - An audit in three passes: requirement to mockup, mockup back to requirement, and a walk through every use case.
    A change to the map or a mockup makes an earlier pass out of date
  - `references/flow-map.md`: the order for a redesign, the gates, the format and the audit
  - `references/flow-map-tool.md`: a dependency-free Node tool that checks the map (dead ends, buttons that do nothing,
    actions a redesign lost, requirements nothing meets), counts the screens, draws a zoomable page and turns the future
    state into the current one after a release
- `start-project`, `project-starter` and the Project Start block: every project keeps `documentation/flows/`. Mockups
  wait until its actions pass, and are done when the audit is
- `ui-ux-sop` and `ui-designer`: redesigning an existing app starts with its current state

### Changed

- `product-blueprint`: the Mockups tab is replaced by a Flows tab with an overview and a link. The mockups live in the
  flow map

## [2.30.0] - 2026-12-24

### Added

- `die-cut-card` skill: handout cards shaped like a real object, with a small card behind for the punchline, logo
  and a QR code tracked per design. Five ideas per product on one review canvas, four tests for every idea, a
  computed one-piece cut line, and rules on where a card may be left. Idea from
  [Jon Davids' reel](https://www.facebook.com/reel/1468338778806725)
- `brand-designer` agent: loads `die-cut-card` for flyers and booth handouts

## [2.29.0] - 2026-12-24

### Added

- `security-hardening`: section 9, Exposure, with `/secure exposure` and `references/exposure-check.md`: what
  Livewire state, the bundle, the route list, AI prompts and MCP tools reveal, and a rebuild test for apps you
  own. Idea from [Spillin AI's reel](https://www.facebook.com/reel/4750291948555332); its legal items are left
  to the launch checklist
- `performance-tuning`: section 7, Perceived performance, and `references/perceived-performance.md`: blurred
  previews, last result first, optimistic updates with undo, early uploads, and where never to use them. Idea from
  [GadirLabs' reel](https://www.facebook.com/reel/1160131520186936)
- `performance-tuning`: `Cache::flexible` in the caching tiers
- `product-brand-kit`: back neck and statement back placements, and the rule that every print size states the point
  it is measured from. Idea from [WennyVisual Studio's reel](https://www.facebook.com/reel/1817562232683966)

## [2.28.1] - 2026-12-23

### Added

- Accent colour rule, from [Infographics Design's reel](https://www.facebook.com/reel/2146748925971523): one accent per
  view, on the action and one part of the visual, plus one key phrase on slides, with contrast measured
  - `ui-ux-sop`: `references/accent-colour.md`, a house override and two checks. Pages still never colour a headline word
  - `courseware-builder`: "Using the Accent" in `references/themes.md` and two checks

### Fixed

- `courseware-builder`: code was almost invisible in the Light Editorial theme (strings at 1.3:1), because syntax
  colours were fixed for dark backgrounds. They are now `--syn-*` variables set per theme
- `courseware-builder`: actor tags were unreadable in the same theme; `--tag-mix` now darkens them on light backgrounds
- `courseware-builder`: the code panel header no longer shows a stray `</span>` after the filename
- `courseware-builder`: muted text and code comments were under 4.5:1 and are now above it in all three themes

## [2.28.0] - 2026-12-23

### Added

- `sell-item` skill: sells physical things on Facebook Marketplace, Carousell and Mudah from photos, in English or BM
  and in RM by default. One skill with modes: `/sell-item <photos>`, `scan`, `price`, `reply`, `pickup`, `stale`,
  `bundle`, `flip`, `sold`. Idea from [Maverick Maltin's reel](https://www.facebook.com/reel/1508778201207898) and his
  [marketplace-skill](https://github.com/maverickmaltin/marketplace-skill) (MIT); instructions and script written for
  this toolkit
  - `rules.py`, embedded in `references/rules-script.md`: list price and private lowest, next move per offer, and a
    check that fails any reply under the lowest or carrying a link, phone, account number, address or code
  - Drafts only. The seller posts and sends; there is no autopilot

## [2.27.0] - 2026-12-21

### Added

- `youtube-agent` companion (MIT, eleven YouTube skills) from
  [Ash and Claude's reel](https://www.facebook.com/reel/2491761331563989), installed from its own upstream with the
  marketing plugins and not vendored:
  - `market-product`: `/market-product youtube` and `references/youtube.md`: niche study, long scripts, title with
    thumbnail, description, weekly plan, comments, retention. House rules: claims table over hook score,
    structure only from other creators, no score for Malay hooks, YouTube's mass-production and AI disclosure rules
  - `make-video` edit mode: cut plan for dead air and retakes, Shorts and chapters from a transcript

### Changed

- `start-project` app baseline (step 7b) now also covers, straight after `kickoff start` and without being asked:
  a **Setup → Integrations** page joining API tokens and MCP, with set-up steps per AI provider (Claude, Claude Code,
  ChatGPT, Cursor and VS Code) checked against each provider's docs; sign-in first with a branded consent screen
  and `offline_access`; the MCP server's title, description and PNG logo; tool names and titles in the user's
  words instead of the code's; an opt-in demo seeder; a screenshot list with one retake script; and a user guide at
  the root of its domain with AI and Developers sections. Learned on Ledgerline.

## [2.26.0] - 2026-12-20

### Added

- Companions from two reels, each installed from its own upstream and none vendored.
  [Marktalksai's reel](https://www.facebook.com/reel/1448512913551137) on video repositories:
  - `video-shotcraft` in `make-video` film mode: product promos from real screens, editable shot by shot. House
    changes drop its author credit and showcase requests and its automatic workbench
  - GreenSock's eight `gsap-*` skills in `ui-ux-sop`: only for motion CSS and Alpine cannot do
  - MCP for Blender, opt-in with `--with-blender`, connected with its usage data switched off
  - HyperFrames, the fourth it names, was already opt-in
- [Thomas Smith's reel](https://www.facebook.com/reel/28813916061610901) on sound effects, as `references/sound-effects.md` in
  `make-video` for film and edit modes: `real-sfx` places real recordings on a finished film, Openverse finds
  licensed ones (no install), `earshot` makes new ones. One route per film, credits saved with each download
- `install.sh`: `install_one_folder` for a skill the skills CLI cannot read, `install_blender_mcp`

## [2.25.1] - 2026-12-20

### Changed

- `README.md` is now a short front page: banner in light and dark, intro, install, example phrases and working
  principles. The detail moved into `docs/02-development/`: `07-catalog.md` (every skill, agent and command),
  `08-installation.md` (flags, plugin and manual install, output and browser defaults) and `09-companions.md`
- `CLAUDE.md`, the contributor workflows and the release process now send new entries to the catalog

### Fixed

- Project Management skill count (said 12, lists 13)

## [2.25.0] - 2026-12-20

### Added

- Companions from [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503) on ten fast-growing Claude
  repositories, each installed from its own upstream and none vendored:
  - `line-art-animation` in `make-video` film mode and `ui-ux-sop`: moving ink illustrations
  - `ffmpeg-skill` in `make-video`, as a new **edit** mode for footage the user already has
  - `agent-browser` in `ui-ux-sop` and `qa-engineer`: after `playwright-cli`, for a running Chrome, the iOS
    Simulator and Electron apps
  - `security-audit` (Cloudflare) in `security-hardening` and `security-analyst`: whole-codebase audits
  - `claude-seo` and `instagram-agent` in `market-product`
- Opt-in companions: `--with-hyperframes` (Remotion stays the video default; no usage notes sent unless
  asked) and `--with-bughunter` (`penetration-tester` uses only its web and reporting skills, inside its own gate)
- `install.sh`: `install_one_plugin` helper, `--no-security` and `--no-marketing`
- Not installed: `claude-animated-shorts`, which has the same skill name as the `cartoon-3d-short` already
  routed, and T3 Code, which is an app

## [2.24.0] - 2026-12-20

### Added

- `market-product` skill: one call to market a product, course or event. Profile with a claims table
  checked against the docs, competitor recon that ends in the gap, three angles, three short-video
  scripts handed to `make-video`, copy scored out of 10 with proof held down until it exists, a
  capped ads test that a person switches on, lead follow-up and a results review. Same pack order
  for every product, plain instructions so it also runs in other assistants. The six-role idea and
  the reel structure come from [Dave.cto's reel](https://www.facebook.com/reel/1653185929408684);
  piloted on a real product before release
- `business-analyst` routes campaign work to `market-product`

### Fixed

- README count for Business & Design (said 12, listed 10; now 11 with `market-product`)

## [2.23.0] - 2026-12-20

### Added

- Five companions from [Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455), each installed from
  its own upstream and none vendored:
  - `antialgorithm` in `ui-ux-sop`: picks the direction when the brief is open or reads as generic
  - `scrolltide-ai-studio` in `ui-ux-sop`: scroll-driven pages only; ordinary landing pages stay with
    `design-taste-frontend`. House overrides drop its tracked promo links and its phone pass, and keep
    its library builds out of anything shipped as a template
  - `sprite-stacking` in `ui-ux-sop`: rotatable pixel-art assets, outside the three-skill count
  - `visualize` in `courseware-builder`: interactive 3D explainers; asks before a full build and never
    publishes to its public Commons unasked
  - `cartoon-3d-short` in `make-video` film mode: vertical cartoon story shorts. The other three skills
    in that repo (`captions`, `minecraft-shorts`, `minecraft-story`) are not installed
- `install.sh --no-visual` skips `visualize` (about 140 MB) and `sprite-stacking`

## [2.22.0] - 2026-12-19

### Added

- `make-video` skill — one entry point for every video. `/make-video <brief, URL, docs page or docs
  site>` picks the mode, reads only that mode's reference file and runs the job: brand from
  `DESIGN.md`, `extract-design` or the live site, one timeline that picture, music, voice and
  captions follow (`references/timeline-contract.md`), stills before any full render, and a check on
  the finished MP4. Modes: `film` (Remotion through cinetic, with `remotion-best-practices`; routes
  to motionmaxxing or reanimate when the input calls for them), `docs` (the bundled frame engine)
  and `series` (planning). See ADR 0002
- `remotion-dev/skills` (`remotion-best-practices`) as a motion companion, installed with the others
- `make-video` managed block in `~/.claude/CLAUDE.md` (skip with `--no-make-video`): any video work
  loads `make-video` first

### Changed

- `docs-explainer-video`, `docs-video-series` and `motion-video` are folded into `make-video` as its
  `docs`, `series` and `film` modes. Their reference files moved with them; the installer removes
  the old copies through `migrations.txt`. Commands change from `/video …`, `/video series …` and
  `/motion …` to `/make-video …`
- The beat grid, captions and render-check scripts unpack to `timing/` (was `toolkit/`) so they no
  longer share a folder with the docs frame engine
- Plugin counts to 44 skills

## [2.21.0] - 2026-12-19

### Added

- `ui-ux-sop` routes three more companions, each from its own upstream: `unslop` (de-slop an
  AI-looking screen, or work from a URL or screenshot), `extract-design` (read a live site's
  tokens into `DESIGN.md`) and `playwright-cli` (check a flow headless; outside the three-skill
  count). New "Refine or de-slop?" rule, extracted tokens placed at precedence row 5, working
  folders kept out of git, `playwright-cli resize` and `--device` under the never-resize
  override, catalogue rows with licences and by-hand fallbacks. Credits Chase AI's reel
- `install.sh` installs `unslop`, `extract-design` and `playwright-cli` with the design skills

### Fixed

- `ui-ux-sop` description cut from 1,292 to under 1,024 characters (claude.ai upload limit)
- Version in `install.sh`, `plugin.json` and `marketplace.json` brought to the release number
  (they were left at 2.19.0 in 2.20.0)

## [2.20.0] - 2026-12-13

### Added

- `start-project` skill and `project-starter` agent, now in the repo (they lived only in a local
  install). New step 7b **App baseline** with `references/app-baseline.md`: right after
  `kickoff start`, refine the logo on the golden ratio and rule of thirds with a 16 px check and a
  review artifact the user picks from, then install it in the app components, favicons, web
  manifest, mail theme and landing page; brand the auth, error and mail pages; confirm the rail
  sidebar and Turnstile on every public form (Kickoff 1.43+); retake screenshots and build the
  explainer artifact and video
- `project-start` managed block in `~/.claude/CLAUDE.md` (skip with `--no-project-start`):
  `documentation/` + `platform/` layout, private `-app`, `-web` and `-docs` repos, and the app
  baseline

### Changed

- `start-project` defaults repo visibility to private and runs Kickoff from its latest release
- Plugin counts to 46 skills and 24 agents

### Fixed

- `motion-video` description cut from 1,145 to 940 characters so the skill uploads to claude.ai
  (limit 1,024)

## [2.19.0] - 2026-12-12

### Added

- `motion-video` skill — routes a product film to the right motion companion (cinetic for a
  brief, motionmaxxing for a live site, reanimate for one reference motion) and adds the audio
  layer they lack: `beatgrid.py` (librosa) writes the beat and downbeat grid in film frames and
  prints the cinetic `beats()` call, `captions.py` (WhisperX) writes word-timed SRT, VTT and the
  words/lines/frames files motionmaxxing and cinetic read, and `check_render.py` checks audio
  and video length, cuts on the beat and caption timing. References: routing with licences,
  the audio toolkit, and a 60-second launch pipeline. Credits Artem Novitckii's reel
- Motion skills companions — cinetic and reanimate via `npx skills add`, motionmaxxing via
  `git clone`, each from its own upstream; `--no-motion` skips only these
- Plugin skill count to 45

## [2.18.0] - 2026-12-11

### Added

- `workshop-builder` skill — builds and runs a multi-day hands-on workshop around one app that
  ships with planted problems: behaviour-only issue tests (red until the lab), LAB.md files with a
  Who / Sign in as / Window table and a named tenant, record, day and time in every step, a
  participant HTML pack, answer patches that reach `main` only after each lab (`/workshop show`,
  `/workshop push` with Pint, static analysis, arch tests and the full suite before the push),
  extra labs on a worktree with tests-only and answer commits, a per-day deck (See it table,
  answer slides after the lab, key code, plain QR, trainer notes, a Today slide kept current),
  before/after lab diagrams as data files, an encrypted answer-code deck unlocked per lab, check
  scripts that prepare data then hand the action to the trainer, re-planning when a class runs
  fast, and the hand-over: PDF export of decks, diagram scenes and answers, uploaded in a
  numbered `Slides/`, `Diagram/`, `Answers/` and `Archive/` layout (move, never delete)
- `courseware-developer` agent loads `workshop-builder` for multi-day hands-on workshops
- Plugin skill count to 44

## [2.17.0] - 2026-12-02

### Changed

- `product-brand-kit` logo step (Step 2) now picks the mark with the client before constructing
  it, in gated sub-steps: 2a rebrand diagnosis (legibility, complexity, story scored 1–5 with the
  client's own words), 2b noun-list workshop (≥ 20 concrete nouns in ≥ 4 categories, a combination
  matrix with merge tactics, a one-line story per combination, EN + BM prompts), 2c 50–100 rough
  thumbnails spread across combinations, 2d a shortlist of 15 redrawn in black and white with no
  colour or text and tested at 512/32/16 px, reversed, silhouette and stamp (fails in black and
  white = cut), 2e three client-picked directions built as small systems (primary, lockups, icon,
  pattern, cap mockup on a real photo) with the "would you wear this cap?" answer recorded
  verbatim, 2f the existing golden-ratio construction plus a negative-space read, and 2g a
  wordmark legibility pass that fixes compound names with a letterform or case change instead of
  a space, proven by a one-second read test (≥ 4 of 5 readers). New `/brand diagnose`, `/brand
  nouns`, `/brand shortlist`, `/brand directions` and `/brand wordmark` commands, a
  `logo/decisions.md` log with an owner per gate, a no-client-session path that never skips the
  black-and-white test, and six new references including a worked chocolate-brand rebrand example
- `brand-designer` agent loads `product-brand-kit` for rebrands and client-chosen logos
- Plugin skill count corrected to 43

## [2.16.0] - 2026-11-24

### Added

- `sticker-pack` skill — print-ready sticker packs for a product or an event: several clearly
  different concepts (5 by default) that each carry the same 6–8 messages, taken only from shipped
  facts in the product's own docs (do-not-claim lists respected, no hosts, IPs or secrets).
  Directions come from ui-ux-pro-max (design-system, style and typography searches per concept)
  adapted for vinyl (no glow, banding gradients or opacity), then an impeccable critique and audit
  of the proofs. Every sticker ships as an SVG (Artwork, hidden SafeArea and CutContour layers,
  text outlined), a 300 dpi PNG with 2 mm bleed and a PDF with a CutContour Separation spot layer.
  Build gates (asserts): 3 mm safe area on real glyph boxes, 6 pt minimum, 4.5:1 contrast,
  contour cuts with notches closed and no holes. Styled QR (round dots, solid rounded eyes, centre
  logo, level H) to a live URL, decoded exactly by zbarimg at full size and 25%. Per-concept
  laptop-lid mockups, `compare.png`, `manifest.json`, and one review gallery page per product.
  A parallel mode runs one agent per product with folder isolation and a copy-ready brief
  (`references/agent-brief.md`). References: print spec, engine recipe (HarfBuzz/fontTools,
  shapely, rsvg-convert, PyMuPDF CutContour recipe), QR style and decode quirks, a concept
  direction catalogue (including borrowing an event site's style without its logo), and the
  gallery/manifest format
- `brand-designer` agent loads `sticker-pack` for sticker and event swag work

## [2.15.0] - 2026-11-22

### Added

- `product-pricing-map` skill — reads a product's spec, features matrix, cost model and billing
  code (plan config, feature gates, flags), then builds one self-contained HTML pricing map:
  every feature on exactly one pricing type (included, subscription or seats, one-time pass or
  unlock, hosted, on-premise, per use, services, add-on), a growth ladder, a column map or React
  Flow diagram with upgrade paths, plan cards with the reason behind each price, per-use pricing
  only where our own cost grows, a sales-call simulator (year cost, best fit or break-even) with
  our direct cost and margin, a filterable feature ledger with each feature's state in code
  (live, built but off, not built, no gate) and a numbered decisions list. Every figure labelled
  decided or proposed; every spec-vs-code mismatch becomes a decision. Vendor-neutral
- `business-analyst` agent loads `product-pricing-map` for packaging and pricing-strategy work

## [2.14.0] - 2026-11-15

### Added

- `product-blueprint` builds a clickable prototype after the blueprint (`/blueprint prototype`,
  `/blueprint critique`, `/blueprint deploy`): a static HTML + Tailwind + Alpine.js site that walks
  the MVP acceptance walkthrough end to end, including its failure and recovery, with sample data
  labelled as sample and a BR-ID overlay on every screen
- Design loop: `ui-ux-pro-max` seeds `DESIGN.md` and light/dark tokens, `impeccable` critiques
  (scored) and audits each deployed round, `ui-ux-pro-max` revises from targeted `--domain`
  queries — tokens before screens. P0–P3 severity scale, `CRITIQUE.md` round log, exit after a
  clean round or 3 rounds. Hand rubric and fallbacks when either skill is missing
  (`references/prototype-loop.md`)
- Unsplash photos only where the product itself shows pictures, never as fake users: MCP / API /
  shortlist routes, hotlinking with `download_location` per the API guidelines, on-page credit and
  `CREDITS.md` (`references/unsplash-photos.md`)
- Netlify deploy per round (draft URL) and `--prod` for the final round via the Netlify MCP
  connector, the CLI or manual drop; `_headers` with `noindex` and a CSP that allows
  `images.unsplash.com` (`references/netlify-deploy.md`)

### Changed

- `ui-ux-sop` routing gains a "Blueprint prototype" row: `ui-ux-pro-max` is primary (designer)
  with `impeccable` as critic, the one route where it is more than a data source

## [2.13.0] - 2026-10-29

### Added

- Golden-ratio logo construction in `product-brand-kit`, `logo-designer` and `svg-logo-system`
  (`references/golden-ratio-construction.md`): 1:1 or 1:φ box, φ-scale radii, φ-stepped rhythm,
  φ lockup, clear space and icon padding, a construction drawing, Python helpers and a ratio check;
  wired into the brand book outline, the logo build pipeline and `/design-logo`
- `product-brand-kit` logo placement rules (`references/logo-placement.md`): standard position,
  size and variant per item (tee, left chest, cap, ID badge, name card, flyer, roll-up, banner,
  box, mug, tote, notebook, bottle, pen, web app, splash), measuring from reference points, zoom
  insets and a per-item review pass

### Changed

- `product-brand-kit` mockup studio rebuilt on real Unsplash photos: face-free blanks, cloning out
  existing logos, measured print areas, multiply/knockout/thread/affine layers, credits; realistic
  web and mobile app screens replace schematic boxes, tablet added, and an exact screen-fitting
  procedure (lit-glass corners, logical sizes, clip, notch, glare)

## [2.12.0] - 2026-10-27

### Added

- `ui-ux-sop` skill — the one entry point for UI/UX work: classifies the surface (page, app
  screen, component, motion, review), routes it to at most three design skills, sets precedence
  when they disagree (brief → `DESIGN.md` → accessibility floor → primary skill → data), keeps a
  single `DESIGN.md` as design memory, applies house overrides (never resize the browser) and
  ends with a pre-delivery gate. `references/design-skills.md` compares the routed skills against
  ui-ux-pro-max and carries hand-applied fallback rules for any that are missing
- `ui-ux` managed block in `~/.claude/CLAUDE.md` (`templates/ui-ux-sop.md`, opt out with
  `--no-ui-sop`): load `ui-ux-sop` before any UI work, and brief subagents to do the same
- Design skills as companions, installed from upstream with `npx skills add`: ui-ux-pro-max,
  taste-skill, interface-design, impeccable, emilkowalski/skills, shadcn

### Changed

- `ui-designer` agent loads `ui-ux-sop` first instead of choosing among design skills itself;
  `frontend-design` and `bencium-controlled-ux-designer` retired from routing

## [2.11.0] - 2026-10-27

### Added

- Narration for `docs-explainer-video`: a timed `narration.json` beside `scenes.js` is voiced by a
  local text-to-speech model (Kokoro, Apache-2.0, no API key), mixed over the music and SFX with the
  music ducked under the voice and normalised to -16 LUFS. `render.sh` adds it automatically
  (`--no-voice` to skip); `narrate.py` checks every line against its slot and stops the render on an
  overrun, naming the line and how long it needs vs has
- `BRAND.voice` in `brand.js` — default voice, speed, language and a `say` pronunciation map
  (written name → spoken form, e.g. `G8Deck` → "Gate Deck"), exported into `timeline.json`
- `references/narration-guide.md` — timing rules (≈2.5 words/s, 0.3s after a scene starts, 0.15s
  gap), writing rules (say why, not what's on screen), voices, the no-Malay limit, and review steps
- `/video voice` command; the bundled G8Deck example is now narrated

### Changed

- `setup.sh` also installs `soundfile` and `kokoro-onnx` and fetches the voice model once
  (`SKIP_VOICE=1` to skip); `render.sh` accepts flags in any order after the resolution

## [2.10.0] - 2026-10-27

### Added

- `docs-video-series` skill — studies every page of a docs site and plans an explainer video
  series: per-page notes in a fixed shape (sub-agent brief included), a top-down triage rubric
  (video / merge / feeds / no video / hold), a series map in four series with hooks taken from
  the pages' own warnings and a status column, nine-scene sheets for wave 1 only, beat outlines
  for later waves, 9:16 gotcha shorts, a trailer, the scene patterns the engine still lacks, a
  log of docs claims to confirm before filming, and a gated roadmap with no invented dates.
  Plans what `docs-explainer-video` renders; ships a complete 29-page example

## [2.9.0] - 2026-10-27

### Added

- `docs-explainer-video` skill — turns a documentation page into a branded ~60s explainer video
  with music and SFX synced to the picture, rendered to 720p, 1080p or 4K MP4. Nine scene
  patterns (title, wizard form, single-path form, word-by-word sentence builder with in-place
  pickers, topology diagram with flowing packets, review with guards, pipeline, "it's live"
  browser scene, end card); real logo, colour variables and fonts read from the product's live
  site; every frame a pure function of time in headless Chromium; a seeded, licence-free music
  bed and SFX synthesised from the same timeline. The engine, render/audio scripts, starter
  brand and a complete G8Deck example ship as marked blocks in `references/toolkit-*.md` and
  unpack with one command, so the skill installs through the markdown-only manifest and works
  in assistants without a shell (they produce the project; the user renders locally)

## [2.8.0] - 2026-10-27

### Added

- `typescript-developer` agent — TypeScript end-to-end for Next.js App Router (Server Components
  by default, Server Actions re-validated as public endpoints, `NEXT_PUBLIC_*` hygiene), React +
  Vite (derived state over effects), Manifest V3 extensions (ephemeral service worker, least
  privilege, untrusted messages) and Node services; strict types with no `any`/`@ts-ignore`,
  Testing Library queries by role, Vitest/Playwright gate
- `go-developer` agent — idiomatic Go for workers, CLIs and HTTP services: `%w` wrapping with
  `errors.Is/As`, context-first APIs, owned goroutines with graceful shutdown, consumer-side
  interfaces, `log/slog`, server/client timeouts, table-driven tests; gofmt, vet, `-race`,
  golangci-lint and govulncheck gate
- `python-developer` agent — Python 3.12+ packaged CLIs and libraries: modern type hints,
  dataclasses, logging in libraries vs printing in the CLI, lazily-imported optional extras,
  `importlib.resources`, `yaml.safe_load`, no `shell=True`, Jinja2 autoescape; pytest
  (parametrize, `tmp_path`), ruff and mypy/pyright gate

### Changed

- Implementation phase in the SDLC coverage map now has one developer agent per runtime;
  ponytail wiring extended to the three new agents

## [2.7.0] - 2026-10-24

### Added

- `product-blueprint` skill — turns a BR document and prototype screenshots (a Drive or local
  folder) into one tabbed HTML blueprint: English requirements with phase, MoSCoW and prototype
  coverage, non-functional requirements the BR doc implies, architecture with state machines,
  the key contract and Pest tests, a phased roadmap with exit criteria, a sprint plan with risks,
  and mockups only for the screens the prototype lacks
- `product-brand-kit` skill — naming (code name vs public brand), a logo built from real font
  outlines, a contrast-checked brand kit, domain advice with a migration plan, a landing page
  with no invented claims, and an all-sizes export pack with circle-safe WhatsApp/social avatars.
  Also sources a licensed, art-directed photo set (Unsplash, Pexels, Pixabay, Openverse, Wikimedia,
  own shoots) with a credits file, and builds a marketing kit: message house in EN/BM, social post
  set, captions, carousel, video script, email, WhatsApp broadcast, blog, press release, ads, deck,
  and print pieces (flyer, poster, roll-up, bunting, booth, brochure, stickers, merch) with bleed,
  QR and UTM rules

## [2.6.0] - 2026-09-20

### Added

- `templates/browser-behavior.md` — a second managed block in `~/.claude/CLAUDE.md`
  (`claude-toolkit:browser`): anything that opens a browser uses the window as the user left
  it — their real screen size, full screen stays full screen. No `resize_window`, no viewport
  override, no mobile emulation, no shrinking the window for a screenshot. Overridden only by
  an explicit instruction in the user's own prompt, for that request only
- `--no-browser-rules` installer flag to skip that block

### Changed

- `install_output_format` generalised to `install_managed_block <name> <template> <label>` so
  each preference block is one template file plus one call. `--no-output-format` keeps its
  exact previous meaning — it gates the output-format block only

## [2.5.0] - 2026-09-13

### Added

- `debugging` and `security-hardening` skills
- `performance-tuning` and `ui-accessibility` skills
- `## Verification` checkbox gates on high-stakes skills
- Companions (graphify, ponytail) installed from upstream by `install.sh`, never vendored
- `templates/output-format.md` — TLDR + tables default written as a managed block in
  `~/.claude/CLAUDE.md`, with `/output <mode>` to switch per session

## [2.4.0] - 2026-08-28

### Added

- `schema-diagram` skill — generates a self-contained interactive ERD from a Laravel
  project's **live database**: one standalone HTML file with domain-coloured table cards,
  foreign-key edges anchored to the actual column rows, a per-table inspector showing both
  directions of every relation, and a committed JSON payload that makes schema drift
  reviewable as a diff rather than as a 1 MB generated file
- `/erd` command — `init`, `generate`, `build`, `refresh`, `check`, `domains`, `verify`
- `database-engineer` agent now loads `schema-diagram` for schema documentation work

### Notes

Distilled from a production ERD build, so the references carry the findings rather than only
the code. The failures worth naming, all of which render *successfully* and are wrong:

- **Read the database, never the migrations.** Migrations are the instructions; only the
  database is the result, and a mature project's column changes, index swaps and drops are
  exactly what a parser gets wrong — silently
- **Filter tables on `getCurrentSchemaName()`, not `getDatabaseName()`.** The two disagree on
  SQLite, where the schema is `main` and the database name is the file path: the wrong filter
  matches nothing, so the test suite passes against an empty schema instead of failing
- **Domain assignment is a hand-written map with a two-way coverage gate.** A name-prefix
  heuristic mis-files tables and gives no sign that it did. The command refuses to write and
  the Pest suite fails when a table is unaccounted for
- **Giving a React Flow node `width`/`height` makes it skip measurement**, so handle bounds
  never exist and every edge is dropped with no error at all — every card draws perfectly and
  all relations vanish. Use `initialWidth`/`initialHeight`
- **An unpainted Chrome tab throttles `ResizeObserver` and `rAF`**, producing exactly those
  symptoms on a healthy page. Screenshot first — that forces a frame — then trust the DOM

## [2.3.0] - 2026-08-13

### Added

- `project-status` skill — TLDR + table status report that cross-checks a project's planning
  tree against live GitHub issues **and the code**, on the rule that a planning document's
  claim is never status until the code confirms it
- `deploy-app` skill — deploy a Kickoff app via `bin/deploy` over SSH: verification checklist,
  a recovery path per failure mode, and the production traps (DB-backed settings overriding
  `.env`, host SMTP port blocks, unattended prompts exiting 0, `APP_KEY` rotation)
- `docs/02-development/06-laravel-boost-coexistence.md` — which skill names Laravel Boost owns
  and why a collision between the two is silent

### Changed

- **`pest-testing` renamed to `kickoff-pest-testing`** (migration entry included). Laravel
  Boost's `boost:install --skills` writes its own `pest-testing` into the same directory and
  had already overwritten the toolkit's copy in a live project, undetected. The two are
  complementary — Boost covers Pest syntax; this covers scaffolding, the arch-test baseline
  and suite performance
- `kickoff-pest-testing` — new sections on what a green suite does not prove (Alpine, Flux
  custom elements, deferred `wire:model`) and on suite performance (seeder placement in
  `$seeder` rather than `beforeEach`, `XDEBUG_MODE` pinning, Test Impact Analysis and pcov)
- `livewire-flux` — client-side gotchas that ship green: Flux renders `<ui-checkbox>` not a
  native input, `x-cloak` is inert without its CSS rule, a double quote anywhere in an Alpine
  attribute un-Alpines the subtree, and `description:trailing` for field help text
- `project-laravel` — `access-control.md` gains a tenancy section (a policy is not a scope;
  scoped finders; per-tenant uniqueness; pinning the guard on non-`web` surfaces);
  `database-conventions.md` gains engine-portability rules (MySQL leading-column FK indexes,
  non-transactional DDL, unreliable `hasIndex()`, the migrate/rollback/migrate round trip);
  `model-conventions.md` gains silent failure modes (null relations, Traitify's `user_id`
  auto-fill, seeder `unguarded()`, factory visibility branches)
- `code-quality` — Larastan blind spots: docblock placement above PHP attributes, casts
  declared via `casts()` being invisible, and baseline churn from generic relation annotations
- `project-conventions` — lessons belong in `CLAUDE.md` and tracking on GitHub, never in a
  local `tasks/todo.md` or `lessons.md`; the multi-repo workspace two-`CLAUDE.md` pattern; and
  the repository housekeeping Claude depends on (`/.claude/worktrees/` in `.gitignore`)
- `kickoff-patch` — records the Kickoff composer-script change (TIA no longer the default
  `test`), the new `build/php-ini` test tooling, `PASSKEYS_USER_HANDLE_SECRET` and the
  `/.claude/worktrees/` ignore rule; restores `laravel/doctor` in the package baseline

## [2.2.0] - 2026-08-03

### Added

- 4 agents completing the role coverage: `database-engineer` (DBA — schema, migrations, indexing, backups, tenant isolation), `project-manager` (roadmaps, milestones, sprints, risk/scope), `api-engineer` (REST design & build), `penetration-tester` (authorized offensive testing — local/staging only, scoped, minimal-impact) — roster is now 20

### Changed

- **Generalised the whole toolkit** — removed personal names, private product names (product suite/ticketing specifics) and machine-specific paths from all agents, skills, docs and manifests so the toolkit reads as a general-purpose Kickoff-based Laravel toolkit. The Kickoff baseline is kept (it is the toolkit's core value)
- Plugin/marketplace author set to CleaniqueCoders; personal email removed
- Docs (product spec, roadmap, using-agents coverage map) updated for the 20-agent roster

## [2.1.0] - 2026-08-03

### Added

- 3 agents completing full SDLC coverage: `software-architect` (design/ADRs), `laravel-developer` (implementation), `performance-engineer` (measure-first optimisation) — roster is now 16
- `docs/02-development/05-using-agents.md` — SDLC coverage map, delegation guide, typical agent chains
- `docs/04-api/02-agent-format.md` and `03-command-format.md` — format contracts for agents and commands

### Changed

- `qa-engineer` description now explicitly covers test strategy / QA planning alongside test writing (QC)
- Docs refreshed for the toolkit era: product spec 0.2, requirements 0.2 (FR-05/06/07 for agent/command/plugin formats, Bash 3.2 requirement), roadmap (2.0 shipped, 2.x planned), architecture overview, FAQ

## [2.0.0] - 2026-08-03

### Changed

- **BREAKING**: Repository renamed from `nasrulhazim/agent-skills` to `nasrulhazim/claude` — old URLs redirect, but update your clones: `git remote set-url origin https://github.com/nasrulhazim/claude.git`
- **BREAKING**: `manifest.txt` entries are now type-prefixed (`skills/…`, `agents/…`, `commands/…`); `install.sh` older than 2.0.0 cannot parse the new manifest (remote installs always fetch the latest installer — stale local clones must `git pull` first)
- `install.sh` rewritten as the Claude Toolkit Installer v2.0.0: installs skills, agents and commands to `~/.claude/{skills,agents,commands}`
- `migrations.txt` format extended with type-prefixed entries (`agents/old:agents/new`); legacy `old:new` skill entries still supported
- `generate-manifest.sh` now scans `skills/`, `agents/` and `commands/`

### Added

- `agents/` — 13 role agents: brand-designer, business-analyst, code-reviewer, courseware-developer, devops-engineer, fleet-auditor, package-maintainer, qa-engineer, security-analyst, support-analyst, tech-writer, ui-designer, upgrade-specialist
- `commands/` — 10 slash commands: analyze-repo, design-logo, docs, sales, sales-create-config, sales-get-marketing, sales-get-pricing, sales-get-quotation, upgrade-laravel, upgrade-livewire
- `.claude-plugin/` plugin + marketplace manifests — install via `/plugin marketplace add nasrulhazim/claude` then `/plugin install claude-toolkit@claude`
- `install.sh` flags: `--dry-run` and `--only <name>`
- This CHANGELOG

## [1.19.0] and earlier

See [GitHub releases](https://github.com/nasrulhazim/claude/releases) for the `agent-skills`-era history (1.0.0 – 1.19.0, skills only).
