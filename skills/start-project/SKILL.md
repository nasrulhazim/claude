---
name: start-project
metadata:
  compatible_agents: [claude-code]
  tags: [kickoff, new-product, orchestration, blueprint, brand, docs, mockups, laravel, astro, netlify, github]
description: >
  End-to-end kickoff for a brand-new product, taking it from a raw idea to a scoped spec, a blueprint,
  lifecycle mockups, numbered docs, a roadmap, a brand kit, a Laravel app (Kickoff), an Astro landing page,
  private GitHub repos and a live Netlify deploy, with a RESUME.md handoff kept current throughout.
  Use this skill whenever the user starts a new product or project
  from scratch, or asks to "start a new project", "kickoff a new product", "set up a new product end to end",
  "spin up docs, app and landing for X", "new product from this idea", "kickoff produk baru",
  "mula projek baru", "buat projek baru dari awal", "setup produk baru", "rangka produk baru". Also use it
  to resume a half-finished kickoff that has a RESUME.md. It orchestrates product-blueprint, project-docs,
  project-roadmap, product-brand-kit, ui-ux-sop, ui-ux-pro-max and gh-workflow rather than replacing them.
  Does NOT cover deploying an existing Kickoff app to a VPS (`deploy-app`) or a status report on an
  existing project (`project-status`).
---

# Start project

Runs the new-product kickoff in a fixed order. Each step hands off to an existing skill. This file
covers the order, what has to be decided up front, and the lessons that cost real time on earlier kickoffs.
The other skills cover how to do each step, so this one doesn't repeat them.

Report to the user as **TLDR + tables**. Keep `RESUME.md` at the project root current after every step,
because kickoffs get interrupted (terminal restarts, stopped agents) and RESUME.md is the only handoff.
Template: `references/resume-template.md`.

## Layout

```
~/Products/<code>/
├── RESUME.md                    handoff, kept current
├── documentation/               → repo <code>-docs
│   ├── README.md                index: sections, visual layer, repos, status
│   ├── 00-product/ … 05-support/   project-docs numbered structure
│   ├── flows/               use cases, flows, actions: flows.json, the tool, index.html
│   ├── blueprint/ roadmap/ mockups/ brand/   HTML views + assets
│   └── LICENSE
└── platform/
    ├── <code>-app/              Laravel via Kickoff → repo <code>-app
    └── <code>-web/              Astro landing → repo <code>-web → Netlify
```

Markdown under `documentation/` is the source of truth. The HTML folders are views of it.

## Ask these once, at the start

Ask these in a single message, then don't ask again:

| Question | Why it is early |
|---|---|
| Public brand name, and internal code name | A late rename (code name → brand) cost a full pass over copy, titles, OG, wordmark and docs |
| Is `<brand>.my` / `.com` free? Run the checks yourself and report | The domain can kill a name. See `references/deploy-runbook.md#domain-check` |
| GitHub org/owner | Repo creation and the Kickoff owner |
| Repo visibility (default **private** for `-app`, `-web` and `-docs`) | Outward-facing and hard to undo. Ask only to confirm the private default |
| OK to deploy the landing page to `<brand>.netlify.app`? | Outward-facing |
| Docs licence (proprietary/open) | Needed for `documentation/LICENSE` and the README badge |

Code name = everything a developer types (repos, folders, `--<code>-*` CSS tokens, namespaces).
Brand = everything a user reads (UI, `<title>`, OG, reports, marketing, docs prose). Write this split into
the spec's **Naming** section on day one.

## The flow

| # | Step | Use | Output | Lesson |
|---|---|---|---|---|
| 1 | **Intake** | `project-docs` (spec interview) | `documentation/00-product/01-product-spec.md`, with Naming + Domains tables | Capture only what the user said. No invented customers, stats or claims. Every later page quotes this file |
| 2 | **Blueprint** | `product-blueprint` | `documentation/blueprint/<code>-blueprint.html` | Requirements, NFRs, architecture (riskiest behaviour gets a key contract + Pest tests), roadmap, delivery plan |
| 2b | **Flow map** | `product-blueprint` Step 3 (`references/flow-map.md`) | `documentation/flows/flows.json` + `index.html` | Requirement → use case → flow → action → mockup, current and future. An artifact of its own, linked from the blueprint. No mockup starts before gate 3 (`check actions`) passes; after step 3, audit in three passes |
| 3 | **Mockups** | `ui-ux-sop` → `interface-design`, `ui-ux-pro-max` | `documentation/mockups/NN-*.html`, `index.html`, shared `app.css`/`tokens.css`, `help.js` | Cover the **whole lifecycle**, not a few screens. Checklist: `references/mockup-coverage.md` |
| 4 | **Docs** | `project-docs` | `00-product … 05-support`, `06-glossary.md`, root `README.md` | **Propose the file → folder mapping as a table and wait for a yes before moving anything** |
| 5 | **Roadmap** | `project-roadmap` | `00-product/03-roadmap.md`, `roadmap/<code>-roadmap.html`, `roadmap/milestones.html` | Keep a **Parked / later** list (e.g. SBOM, competitive benchmark) so ideas aren't lost or smuggled into the MVP |
| 6 | **Brand** | `product-brand-kit`, `ui-ux-pro-max` (required for logo/UI work) | `documentation/brand/` (logos, mascot, wordmark, tokens.css, photos + CREDITS.md, export pack) | Checklist: `references/brand-checklist.md` |
| 7 | **App** | Kickoff (latest) | `platform/<code>-app` | `composer global update cleaniquecoders/kickoff`, then `kickoff start <owner> <code>-app platform/<code>-app -n`, then set `APP_NAME="<Brand>"` in `.env` and `.env.example` |
| 7b | **App baseline** | `logo-designer`, `ui-ux-sop`, `make-video` | Refined logo (user picks from a review artifact), favicons + manifest, branded auth, error and mail pages, rail sidebar, Turnstile on every public form, **Setup → Integrations** (API + MCP with provider steps, branded consent, server logo, tool names in the user's words), demo seeder, screenshot script, user guide, screenshots + explainer | Checklist: `references/app-baseline.md`. Do all of it straight after `kickoff start`, in one pass, without being asked and without asking which parts; the landing page (step 8) uses the same logo in the same run |
| 8 | **Web** | `ui-ux-sop` + `ui-ux-pro-max` (+ `design-taste-frontend`) | `platform/<code>-web` with `DESIGN.md`, `netlify.toml` | See "Web" below |
| 9 | **Repos** | `gh-workflow` | `<org>/<code>-docs`, `-app`, `-web` | Visibility as confirmed. Runbook: `references/deploy-runbook.md#repos` |
| 10 | **Deploy** | Netlify CLI | `https://<brand>.netlify.app` | Runbook: `references/deploy-runbook.md#netlify` |

Steps 2 and 6 can run in parallel once step 1 is done. 7b needs 6 and 7. 3 needs 2b; 4 and 5 can run beside it once 2 is done.
8 needs the brand tokens from 6. The `project-starter` agent does this fan-out.

### Mockups (step 3), short version

- The screen list comes from `documentation/flows/flows.json`. Check it against the lifecycle table so gaps are visible before any HTML gets written.
- Every control carries its `data-action` id, and `mockup` in `flows.json` points at the file. `check` then finds buttons that do nothing.
- Include reporting: a reports library, a printable report, and a posture/trend dashboard.
- One shared shell (sidebar, header) plus one `tokens.css`. Mockups import `../brand/tokens.css` once the brand exists.
- An in-app glossary (`help.js` tooltips plus a `help-glossary.html` page) worded from `00-product/06-glossary.md`.
- **Render every screen and look at the screenshot.** On one kickoff, a `.chip.app` class collision broke every
  badge, and reading the code alone never catches that. Use the browser at the user's window size, and never resize it.

### Web (step 8), short version

```bash
npm create astro@latest platform/<code>-web -- --template minimal --install --no-git --skip-houston --yes
```

- Load `ui-ux-sop` first, then `ui-ux-pro-max`. Record the direction in `platform/<code>-web/DESIGN.md`
  (product type, style, landing pattern, type, colour roles with contrast ratios, photos, motion table, rules).
- **Hero shows the real product** (an HTML/CSS product illustration built from the mockups), not a giant word.
- Photos are art-directed: one duotone treatment built only from tokens, so a palette change re-tints everything.
  No stock person should read as a customer: no faces, no quotes beside people, and a footer line saying they're stock.
- Motion has a purpose: only `transform`/`opacity`, everything inside `prefers-reduced-motion: no-preference`,
  and the static CSS is the final state.
- `src/components/Logo.astro` is the **only** place the mark lives, so a logo swap touches one file.
- Copy comes only from the spec, roadmap and glossary. No pricing, waitlist, testimonials or logos you don't have.
- Ship `netlify.toml` (build `npm run build`, publish `dist`, `NODE_VERSION`, immutable cache for `/_astro/*`).

## Done means

| Check | Evidence |
|---|---|
| Spec has Naming + Domains, no invented claims | `01-product-spec.md` |
| Docs index links every section and HTML view | `documentation/README.md` |
| Flow map passes all five gates, audit included, and is published on its own | `node documentation/flows/flow-map.mjs check` |
| Mockups cover every lifecycle step + reporting + glossary, screenshots viewed | `mockups/index.html` |
| Brand tokens pass WCAG AA in light and dark, export pack exists, photo credits exist | `brand/` |
| App boots with `APP_NAME` = brand | `platform/<code>-app/.env` |
| App baseline done: logo picked and installed everywhere, auth/error/mail branded, rail, Turnstile, Integrations page, MCP identity and plain tool names, demo seeder, screenshots, user guide | `references/app-baseline.md` → Done means |
| Landing builds, brand only (no code name) in visible copy/title/OG | `npm run build`, grep `dist/` for the code name |
| Repos pushed with the user's attribution lines | `git log -1` per repo |
| Live URL returns 200 | `curl -sI https://<brand>.netlify.app` |
| RESUME.md lists open decisions + next steps | `RESUME.md` |

## References

| File | Read when |
|---|---|
| `references/brand-checklist.md` | Step 6, and any time a logo or colour gets rejected |
| `references/mockup-coverage.md` | Step 3, before the first screen |
| `references/deploy-runbook.md` | Before naming (domain check), and at steps 9–10 |
| `references/resume-template.md` | At the start; create RESUME.md from it straight away |
| `references/app-baseline.md` | Step 7b, right after `kickoff start` |
