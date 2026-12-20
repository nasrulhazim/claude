# Claude Toolkit

[![Latest Version](https://img.shields.io/github/v/release/nasrulhazim/claude?style=flat-square)](https://github.com/nasrulhazim/claude/releases)
[![License](https://img.shields.io/github/license/nasrulhazim/claude?style=flat-square)](LICENSE)

A complete Claude Code toolkit — **skills**, **agents** and **commands** — for Laravel developers, solo founders, and package authors. Skills target the [Laravel Cloud Skills](https://skills.laravel.cloud) ecosystem.

- **Skills** carry knowledge and method — loaded on demand by trigger phrases or `/name`.
- **Agents** are role personas (code reviewer, QA engineer, DevOps engineer, …) that load the matching skills as their playbook and can be delegated to or fanned out in parallel.
- **Commands** are workflow entry points invoked as slash commands.

## Skills Directory

<details open>
<summary><strong>Development & Quality</strong> (11 skills)</summary>

| Skill | Description |
|---|---|
| [project-laravel](skills/project-laravel/) | Kickoff Laravel conventions enforcer and code scaffolder |
| [kickoff-patch](skills/kickoff-patch/) | Patch a Kickoff-based project to the latest Kickoff baseline via category-grouped 3-way merge |
| [kickoff-pest-testing](skills/kickoff-pest-testing/) | Pest PHP test generator with Livewire, arch testing, and factory patterns |
| [code-quality](skills/code-quality/) | PHPStan + Pint + Rector workflow automation |
| [php-best-practices](skills/php-best-practices/) | PHP 8.2+ modernization, refactoring, and code review |
| [design-patterns](skills/design-patterns/) | PHP & Laravel design patterns with decision matrix |
| [livewire-flux](skills/livewire-flux/) | Livewire 4 + Flux UI component patterns |
| [debugging](skills/debugging/) | Five-step triage — reproduce, localise, reduce, fix at the root, guard with a regression test |
| [performance-tuning](skills/performance-tuning/) | Measure-first optimisation — baselines, N+1s, indexing, caching tiers, queue offloading, Livewire payloads |
| [ui-accessibility](skills/ui-accessibility/) | WCAG 2.1 AA for Livewire/Flux — keyboard paths, accessible names, contrast in both themes, live regions |
| [ui-ux-sop](skills/ui-ux-sop/) | UI/UX SOP — classifies the surface, routes to at most three design skills, precedence when they disagree, one `DESIGN.md`, pre-delivery gate |

</details>

<details>
<summary><strong>Project Management</strong> (12 skills)</summary>

| Skill | Description |
|---|---|
| [product-blueprint](skills/product-blueprint/) | BR doc + prototype screenshots to one tabbed HTML blueprint — requirements, NFRs, architecture, roadmap, sprint plan and mockups for the missing screens — then a clickable prototype designed by ui-ux-pro-max, critiqued by impeccable in up to 3 rounds, with Unsplash photos and a Netlify URL per round |
| [project-api](skills/project-api/) | Full API lifecycle — design through governance |
| [project-conventions](skills/project-conventions/) | Auto-update CLAUDE.md with corrections, preferences, and gotchas |
| [project-ddd](skills/project-ddd/) | Pragmatic DDD — domain discovery, migration planning, and boundary enforcement |
| [project-docs](skills/project-docs/) | Full SDLC documentation toolchain |
| [project-faq](skills/project-faq/) | Multi-audience FAQ generator by stakeholder persona |
| [project-inventory](skills/project-inventory/) | Discover and inventory all Claude Code projects with HTML dashboard |
| [project-requirements](skills/project-requirements/) | SRS, user stories, proposals, and wireframes |
| [project-roadmap](skills/project-roadmap/) | Phase-based roadmap in Markdown + styled HTML |
| [project-status](skills/project-status/) | TLDR + table status report — planning docs cross-checked against live GitHub issues and the code |
| [project-sync](skills/project-sync/) | Sync CLAUDE.md conventions across multiple Kickoff projects |
| [start-project](skills/start-project/) | New product end to end — spec, blueprint, mockups, docs, roadmap, brand, Kickoff app with its baseline (refined logo, branded auth/error/mail, rail, Turnstile), landing page, private repos and deploy |
| [schema-diagram](skills/schema-diagram/) | Interactive database ERD — live schema introspection to one self-contained HTML document, with a hand-written domain map the build refuses to skip |

</details>

<details>
<summary><strong>Deployment & Ops</strong> (8 skills)</summary>

| Skill | Description |
|---|---|
| [deploy-app](skills/deploy-app/) | Deploy a Kickoff app via bin/deploy over SSH — verification checklist, failure recovery, production traps |
| [ci-cd-pipeline](skills/ci-cd-pipeline/) | GitHub Actions + Docker workflow automation |
| [git-workflow](skills/git-workflow/) | Conventional commits, branching, release automation, and git hooks |
| [gh-workflow](skills/gh-workflow/) | GitHub CLI automation — issues, PRs, Projects, Actions debugging |
| [package-dev](skills/package-dev/) | Laravel package scaffolding, testing, and release |
| [log-monitor](skills/log-monitor/) | Production log analysis, error triage, and GitHub issue creation |
| [soc-analyst](skills/soc-analyst/) | Senior SOC analyst — security triage, investigation, remediation, and hardening |
| [security-hardening](skills/security-hardening/) | Defensive Laravel hardening — OWASP Top 10, authorization coverage, uploads, secrets, config, CI/CD |

</details>

<details>
<summary><strong>Research & Analytics</strong> (2 skills)</summary>

| Skill | Description |
|---|---|
| [repo-research](skills/repo-research/) | Deep codebase analysis with structured research documents and diagrams |
| [dev-summary](skills/dev-summary/) | Multi-repo development stats, timelines, and contributor analytics |

</details>

<details>
<summary><strong>Business & Design</strong> (11 skills)</summary>

| Skill | Description |
|---|---|
| [business-card](skills/business-card/) | SVG business card designer with print-ready export |
| [sticker-pack](skills/sticker-pack/) | Print-ready sticker packs: 5 clearly different concepts × the same 6–8 true messages from the product's docs, directions from ui-ux-pro-max adapted for vinyl, impeccable critique, SVG/300 dpi PNG/PDF with a CutContour spot layer, safe-area/6 pt/contrast gates, styled QR decoded by zbar, laptop-lid mockups and one review gallery per product; one agent per product in parallel |
| [product-brand-kit](skills/product-brand-kit/) | Name to launch — naming, a client logo process (noun list, 50–100 thumbnails, 15 judged in black and white, 3 directions with a cap wear test, rebrand diagnosis), golden-ratio logo with outlined-font wordmark and a one-second read test, production-ready variants with size tests per medium, apparel/print/merch/packaging/digital mockup studio, contrast-checked brand kit, domain plan, licensed photo set, landing page, all-sizes export pack, and digital + print marketing kit |
| [sales-planner](skills/sales-planner/) | Pricing, quotations, marketing copy, and financial planning |
| [market-product](skills/market-product/) | One call to market a product, course or event — claims checked against the docs, competitor recon and the gap, three angles, three short-video scripts for `make-video`, copy scored out of 10, a capped ads test, lead follow-up and a results review, in the same pack every time |
| [product-pricing-map](skills/product-pricing-map/) | Spec, feature matrix, cost model and billing code to one HTML pricing map — every feature on one way of charging, growth ladder, diagram with upgrade paths, per-use pricing only where our cost grows, sales-call simulator with cost and margin, feature ledger with each feature's state in code, decisions for the team; vendor-neutral |
| [svg-logo-system](skills/svg-logo-system/) | SVG logo system design on the golden ratio, with multi-platform export |
| [logo-designer](skills/logo-designer/) | Professional SVG logo designer with granular category and style control, built on the golden ratio |
| [courseware-builder](skills/courseware-builder/) | Interactive HTML courseware builder with animated diagrams |
| [workshop-builder](skills/workshop-builder/) | Multi-day hands-on workshop around one app with planted problems — labs, issue tests, answers pushed only after each lab, day decks, lab diagrams, locked answer-code deck, check scripts, PDF hand-over |
| [make-video](skills/make-video/) | One call for any video: `/make-video <brief, URL, docs page or docs site>` picks the mode and reads only that mode's file. **film** — launch film, promo or cloned motion on Remotion through cinetic, with a measured beat grid and word-timed captions. **docs** — one docs page to a branded, narrated 60s explainer MP4 (720p/1080p/4K). **series** — a whole docs site to a planned video series. **edit** — cut, caption, repair or export footage you already have, through ffmpeg-skill. One timeline drives picture, music, voice and captions; stills before any full render; a check on the finished MP4 |

</details>

## Agents Directory

24 role agents — thin personas that load the skills above as their playbook, covering the full SDLC (see [Using Agents](docs/02-development/05-using-agents.md) for the coverage map). Reviewer, auditor and security roles are restricted to read-only tools.

| Agent | Role |
|---|---|
| [software-architect](agents/software-architect.md) | System/module design, DDD boundaries, API design, ADRs, architectural review |
| [database-engineer](agents/database-engineer.md) | Schema, migrations, indexing, integrity, backups, multi-tenant data isolation |
| [laravel-developer](agents/laravel-developer.md) | Implements features end-to-end — models, Actions, Livewire/Flux, policies, tests |
| [typescript-developer](agents/typescript-developer.md) | TypeScript end-to-end — Next.js App Router, React + Vite, MV3 extensions, Node; Vitest/Playwright |
| [go-developer](agents/go-developer.md) | Go end-to-end — workers, CLIs, HTTP services; context, graceful shutdown, table-driven tests |
| [python-developer](agents/python-developer.md) | Python end-to-end — packaged CLIs/libraries, typed, optional extras, pytest |
| [api-engineer](agents/api-engineer.md) | REST API design & build — versioning, Resources, auth/scopes, rate limits, OpenAPI |
| [code-reviewer](agents/code-reviewer.md) | Read-only Laravel code review — Kickoff conventions, patterns, security, test gaps |
| [qa-engineer](agents/qa-engineer.md) | Test strategy (QA) + writes and repairs Pest tests until green (QC) |
| [performance-engineer](agents/performance-engineer.md) | Measure-first optimisation — N+1, indexes, caching, queues, Livewire payloads |
| [package-maintainer](agents/package-maintainer.md) | Package scaffolding, dependency bumps, Testbench, releases — parallel-safe |
| [devops-engineer](agents/devops-engineer.md) | CI/CD, Docker, deployments, GitHub administration, release automation |
| [upgrade-specialist](agents/upgrade-specialist.md) | Laravel/Livewire/PHP upgrades and Kickoff baseline patching |
| [tech-writer](agents/tech-writer.md) | SDLC docs, roadmaps, FAQs, release notes, READMEs |
| [business-analyst](agents/business-analyst.md) | SRS, user stories, wireframes, proposals (BM/EN), pricing |
| [project-manager](agents/project-manager.md) | Roadmaps, GitHub milestones/boards, sprints, risk & scope, multi-repo status |
| [project-starter](agents/project-starter.md) | Orchestrates a new-product kickoff end to end from the start-project skill |
| [brand-designer](agents/brand-designer.md) | SVG logo systems, wordmarks, business cards, brand assets |
| [ui-designer](agents/ui-designer.md) | UI/UX design and Livewire+Flux implementation, accessibility audits |
| [support-analyst](agents/support-analyst.md) | Ticket triage with SLA awareness, production log analysis |
| [security-analyst](agents/security-analyst.md) | Defensive security audits, dependency advisories, incident investigation |
| [penetration-tester](agents/penetration-tester.md) | Authorized offensive testing — local/staging only, scoped, minimal-impact |
| [fleet-auditor](agents/fleet-auditor.md) | Read-only sweeps across many repos — drift, inventory, statistics |
| [courseware-developer](agents/courseware-developer.md) | Interactive HTML courseware and training decks |

## Commands Directory

| Command | Purpose |
|---|---|
| [/analyze-repo](commands/analyze-repo.md) | Repository analysis assistant |
| [/design-logo](commands/design-logo.md) | Design an SVG logo system |
| [/docs](commands/docs.md) | Documentation management |
| [/erd](commands/erd.md) | Generate, refresh or verify the interactive database ERD |
| [/output](commands/output.md) | Set the response output format — `tldr`, `table`, `verbose`, `bullets`, `narrative`, `json`, `raw` |
| [/sales](commands/sales.md) | All-in-one sales — config, pricing, marketing, quotation |
| [/sales-create-config](commands/sales-create-config.md) | Create a product-config.md interactively |
| [/sales-get-marketing](commands/sales-get-marketing.md) | Marketing copy — taglines, pitches, social posts |
| [/sales-get-pricing](commands/sales-get-pricing.md) | Pricing by scenario |
| [/sales-get-quotation](commands/sales-get-quotation.md) | Generate a quotation |
| [/upgrade-laravel](commands/upgrade-laravel.md) | Laravel 12 → 13 upgrade assistant |
| [/upgrade-livewire](commands/upgrade-livewire.md) | Livewire 3 → 4 upgrade assistant |

## Output Format

By default every response is **TLDR + tables** — a bold `**TLDR:**` line carrying the answer,
then the substance in markdown tables. The installer writes this as a delimited managed block
in `~/.claude/CLAUDE.md`, so it applies to every prompt and is replaced (never duplicated) on
reinstall. Skip it with `--no-output-format`.

Switch modes for a session with `/output`:

| Mode | Shape |
|---|---|
| `default` | TLDR line + tables. The baseline. |
| `tldr` | The TLDR line only. |
| `table` | Tables, prose only where a table cannot carry the meaning. |
| `verbose` | Full reasoning, trade-offs, alternatives, worked examples. |
| `bullets` | Flat bullet lists. |
| `narrative` | Flowing prose — post-mortems, proposals, non-technical readers. |
| `json` | One fenced JSON block, no surrounding prose. |
| `raw` | Command output, files or diffs verbatim, no commentary. |

A one-off instruction in your own prompt always wins for that reply ("explain in detail",
"just the table", "terangkan panjang"), then the session mode resumes. Safety caveats, unmet
requirements and failing tests are reported in **every** mode.

## Browser Sessions

Anything that opens a browser — Claude in Chrome, Playwright, Puppeteer, a preview server —
uses the window as you left it: your current screen size, full screen stays full screen. No
`resize_window`, no mobile emulation, no shrinking the window for a screenshot. Ask for it in
your own prompt ("check this at mobile width", "tengok kat mobile view") and that request only
is resized. Installed as its own managed block in `~/.claude/CLAUDE.md`; skip it with
`--no-browser-rules`.

## Companions

Upstream tools are installed alongside the toolkit because several skills and agents
assume them. None is vendored — each is installed through its own mechanism so it stays
current and keeps its own licence. Skip all of them with `--no-companions`.

| Companion | What it does | Installed via |
|---|---|---|
| [graphify](https://github.com/Graphify-Labs/graphify) | Turns a codebase into a queryable knowledge graph — structural questions answered in seconds instead of a grep sweep | `uv tool install graphifyy` then `graphify install --platform claude` |
| [ponytail](https://github.com/dietrichgebert/ponytail) | Minimalism ladder applied to every response — skip it, reuse, stdlib, native, existing dep, one line, minimum that works | `/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail` |
| Motion skills | The film skills `make-video` (film mode) routes to, plus Remotion's own [agent skills](https://github.com/remotion-dev/skills) (`remotion-best-practices`): [cinetic](https://github.com/Leonxlnx/cinetic) (MIT; renders with Remotion, which has its own licence), [reanimate](https://github.com/NiazMorshed2007/reanimate) (MIT) and [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) (Apache-2.0; uses GSAP under its own licence). Found via [Artem Novitckii's reel](https://www.facebook.com/reel/1150001121169234). Plus [cartoon-3d-short](https://github.com/fahniazz/claude-shorts-skills) (MIT) for vertical cartoon stories, via [Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455). Plus [line-art-animation](https://github.com/JDhruv14/line-art-animation) (MIT) for moving ink drawings and [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) (MIT) for editing footage, via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503) | cinetic and reanimate: `npx skills add <repo> -g -y --agent claude-code`; motionmaxxing: `git clone` into `~/.claude/skills/motionmaxxing` as its README says; line-art-animation and ffmpeg-skill: Claude Code plugins. Skip with `--no-motion` |
| Design skills | The skills `ui-ux-sop` routes to: [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [taste-skill](https://github.com/Leonxlnx/taste-skill), [interface-design](https://github.com/Dammyjay93/interface-design), [impeccable](https://github.com/pbakaus/impeccable), [emilkowalski/skills](https://github.com/emilkowalski/skills), [shadcn](https://github.com/shadcn-ui/ui), [unslop](https://github.com/heydamir/unslop) (CC-BY-4.0), [design-extract](https://github.com/Manavarya09/design-extract), [playwright-cli](https://github.com/microsoft/playwright-cli). These three found via [Chase AI's reel](https://www.facebook.com/reel/1646972863639764). Plus [antialgorithm](https://github.com/mankidev/antialgorithm) (MIT) and [scrolltide-ai-studio](https://github.com/scrolltide/ai-studio-skill) (MIT; its library builds may not be redistributed), via [Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455). Plus [agent-browser](https://github.com/vercel-labs/agent-browser) (Apache-2.0), via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503) | `npx skills add <repo> -g -y --agent claude-code` (needs Node; skipped with a hint otherwise) |
| Visual skills | [visualize](https://github.com/Aaryan1524/Visualize) (MIT): interactive 3D explainers in one offline HTML file. [sprite-stacking](https://github.com/danielwh2/ply2d) (MIT): rotatable pixel art. Both via [Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455) | `npx skills add <repo> --skill <name> -g -y --agent claude-code`. `visualize` is about 140 MB and needs `npm install` in its folder once. Skip with `--no-visual` |
| Security skill | [security-audit](https://github.com/cloudflare/security-audit-skill) (MIT), Cloudflare's whole-codebase audit. Via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503) | `npx skills add cloudflare/security-audit-skill --skill security-audit -g -y --agent claude-code`. Skip with `--no-security` |
| Marketing plugins | [claude-seo](https://github.com/AgriciDaniel/claude-seo) (MIT): 30 SEO skills and 20 agents; adds hooks that run on file reads and edits. [instagram-agent](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT): 13 Instagram skills. Both via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503) | Claude Code plugins. Skip with `--no-marketing` |
| Opt-in | [HyperFrames](https://github.com/heygen-com/hyperframes) (Apache-2.0): HTML-to-video engine; Remotion stays the default. [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) (MIT; content CC-BY-4.0): 87 offensive-security skills, for systems you own or may test. Both via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503) | Not installed by default. Add `--with-hyperframes` or `--with-bughunter` |

The same reel also names [T3 Code](https://github.com/pingdotgg/t3code) (MIT). It is an app that controls Claude Code and other
agents from desktop or phone, not a skill, so nothing here installs it: `brew install --cask t3-code`.
Its tenth entry, [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts), installs under the same name
as `cartoon-3d-short` above, so the toolkit keeps one.

**Where they are wired in:**

| Companion | Skills | Agents |
|---|---|---|
| graphify | `repo-research`, `project-ddd`, `debugging` | `software-architect`, `fleet-auditor` |
| ponytail | `design-patterns`, `php-best-practices`, `performance-tuning` | `code-reviewer`, `laravel-developer`, `typescript-developer`, `go-developer`, `python-developer` |
| Design skills | `ui-ux-sop`, `product-blueprint` | `ui-designer`, `qa-engineer` (agent-browser) |
| Motion skills | `make-video`, `ui-ux-sop` (line-art-animation) | — |
| Visual skills | `courseware-builder`, `ui-ux-sop` | `courseware-developer` |
| Security skill | `security-hardening` | `security-analyst` |
| Marketing plugins | `market-product` | — |
| Opt-in | `make-video` (HyperFrames) | `penetration-tester` (BugHunter) |

All of them are accelerators, not prerequisites — every skill falls back to its normal approach when
the companion is absent, and the installer reports a skip rather than failing.

## Installation

<details open>
<summary><strong>Quick Install (everything)</strong></summary>

```bash
# Remote — install all skills, agents and commands via curl
curl -fsSL https://raw.githubusercontent.com/nasrulhazim/claude/main/install.sh | bash
```

```bash
# Local — clone and install
git clone https://github.com/nasrulhazim/claude.git
cd claude
bash install.sh
```

Content is installed to `~/.claude/skills/`, `~/.claude/agents/` and `~/.claude/commands/` and available globally in Claude Code.

Useful flags:

```bash
bash install.sh --dry-run                     # preview without writing
bash install.sh --only kickoff-pest-testing   # install a single skill, agent or command
bash install.sh --no-companions               # skip every companion
bash install.sh --no-motion                   # skip only the motion skills (cinetic, reanimate, motionmaxxing, remotion-best-practices, cartoon-3d-short, line-art-animation, ffmpeg-skill)
bash install.sh --no-visual                   # skip only the visual skills (visualize ~140 MB, sprite-stacking)
bash install.sh --no-security                 # skip only security-audit
bash install.sh --no-marketing                # skip only claude-seo and instagram-agent
bash install.sh --with-hyperframes            # also install HyperFrames (opt-in)
bash install.sh --with-bughunter              # also install Claude-BugHunter (opt-in, offensive security)
bash install.sh --no-output-format            # skip the TLDR+table block in ~/.claude/CLAUDE.md
bash install.sh --no-ui-sop                   # skip the UI/UX SOP block in ~/.claude/CLAUDE.md
bash install.sh --no-project-start            # skip the Project Start block in ~/.claude/CLAUDE.md
bash install.sh --no-make-video               # skip the Video Work block in ~/.claude/CLAUDE.md
bash install.sh --no-browser-rules            # skip the browser-sessions block in ~/.claude/CLAUDE.md
```

</details>

<details>
<summary><strong>Plugin Marketplace</strong></summary>

```bash
# In Claude Code
/plugin marketplace add nasrulhazim/claude
/plugin install claude-toolkit@claude
```

Use either the installer **or** the plugin — installing both duplicates the content in your setup.

</details>

<details>
<summary><strong>Manual Install (single item)</strong></summary>

```bash
# Copy a skill directory into your project's .claude/skills/ folder
cp -r skills/kickoff-pest-testing /path/to/your-project/.claude/skills/

# Or a single agent / command
cp agents/code-reviewer.md /path/to/your-project/.claude/agents/
cp commands/docs.md /path/to/your-project/.claude/commands/
```

</details>

## Documentation

Full SDLC documentation is available in the [`docs/`](docs/) directory:

| Section | Contents |
|---|---|
| [Product](docs/00-product/) | Specification, requirements, roadmap |
| [Architecture](docs/01-architecture/) | Design overview, patterns, ADRs |
| [Development](docs/02-development/) | Getting started, workflows, testing |
| [Using Skills](docs/02-development/04-using-skills.md) | Installation, commands, tips |
| [Deployment](docs/03-deployment/) | Publishing and release process |
| [API Reference](docs/04-api/) | Skill format schema and contracts |
| [Support](docs/05-support/) | FAQ, triage, SLA, deprecation |

## Kickoff.my Baseline

Many skills assume the [Kickoff.my](https://kickoff.my) bootstrap stack:

- Livewire 4 + Flux UI
- Pest (with arch testing)
- PHPStan / Larastan
- Rector
- Laravel Pint
- GitHub Actions CI
- Spatie Permission, Activity Log, Media Library

Skills build on top of this baseline rather than re-scaffolding what Kickoff already provides.

<details>
<summary><strong>Repository Structure</strong></summary>

```text
claude/
├── .claude-plugin/       # Plugin + marketplace manifests
├── skills/[skill-name]/
│   ├── SKILL.md          # Skill definition (YAML frontmatter + instructions)
│   └── references/       # Reference files (templates, patterns, examples)
├── agents/[agent-name].md      # Role agent definitions
├── commands/[command-name].md  # Slash command definitions
├── install.sh            # Installer (remote or local mode)
├── generate-manifest.sh  # Regenerates manifest.txt
├── manifest.txt          # Type-prefixed file list for remote installs
└── migrations.txt        # Rename/removal mappings applied by the installer
```

### SKILL.md Frontmatter

```yaml
---
name: skill-name
metadata:
  compatible_agents: [claude-code]
  tags: [tag1, tag2]
description: >
  Multi-line description with trigger phrases...
---
```

### Agent Frontmatter

```yaml
---
name: agent-name
color: orange              # semantic: red=security, orange=quality, green=build/ship,
                           # pink=docs/business, blue=design, cyan=audit, yellow=support
description: Use this agent when...   # third-person, trigger-oriented
tools: Read, Grep, Glob, Bash, Skill  # optional allowlist; omit for all tools
---
```

</details>

<details>
<summary><strong>Contributing</strong></summary>

1. Follow the existing structure and frontmatter format for each content type
2. Skills: include `metadata` with `compatible_agents` and `tags`; add reference files for templates and patterns
3. Agents: thin role personas (25–75 lines) that load skills — no duplicated skill content
4. Include trigger phrases in both English and Bahasa Malaysia where appropriate
5. Run `bash generate-manifest.sh` before committing; record renames in `migrations.txt`

</details>

## License

MIT
