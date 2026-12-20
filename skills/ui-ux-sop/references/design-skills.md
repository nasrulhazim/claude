# Design Skills Catalogue

The skills `ui-ux-sop` routes to. None are vendored in this repo — each installs from its own
upstream (see `install_companions()` in `install.sh`) and keeps its own licence.

## At a Glance

| Skill | Upstream | Licence | Best at | Weak at |
|---|---|---|---|---|
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT | Searchable data: 161 palettes, 57 font pairings, 161 product types, 99 UX rules, chart types, per-stack guidance via a Python CLI | No taste filter — its style catalogue happily recommends glassmorphism and gradients; no visual verification loop |
| `design-taste-frontend` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT | Marketing pages: dealt directions from a 247-site study, strict anti-slop house rules, a browser inspector that measures them | Opinionated bans (no gradients, no monospace, no eyebrows) can clash with a brief; needs Node 22 + Chrome for its scripts |
| `interface-design` | [Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design) | MIT | App screens: intent-first, domain exploration, signature element, swap/squint/token tests, subtle layering | Explicitly not for marketing pages; saves to its own `.interface-design/system.md` (overridden → `DESIGN.md`) |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | Breadth: 23 sub-commands (critique, audit, polish, bolder, quieter, harden, typeset, layout, clarify, live variants), `PRODUCT.md` / `DESIGN.md` context, a design-detector hook, native iOS/Android | Heavy: downloads a checksum-verified binary on first run; many sub-commands to choose from |
| `unslop` | [heydamir/unslop](https://github.com/heydamir/unslop) | CC-BY-4.0 (keep the credit to Damir Sokolovsky in any copy) | De-slopping an existing screen: a sign-by-sign audit, a five-line direction from the product itself, then nine ordered passes (spacing → colour → icons → copy → type → layout → details → visuals → motion); works from a live URL or a screenshot when there is no code; RTL and CJK rules | A full run is a redesign, not a refinement; overlaps `impeccable polish`; the URL snapshot needs Node + Playwright Chromium, the story video needs ffmpeg; a generated hero image can cost money |
| `extract-design` | [Manavarya09/design-extract](https://github.com/Manavarya09/design-extract) (`designlang`) | MIT | Reading a live site: colours, type, spacing, shadows, components and a WCAG score, written as markdown, W3C tokens, Tailwind config, CSS variables, shadcn theme and Figma variables | Describes what a site *is*, not what it should be — no judgement; output lands in its own `design-extract-output/` folder (overridden → `DESIGN.md`); needs Node 20+ and Playwright Chromium |
| `playwright-cli` | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | Apache-2.0 | Driving a real browser from the shell, headless by default: snapshots with element refs, clicks, form fills, console and network, tracing, several sessions at once | A tool, not a design voice — it says nothing about what good looks like; the skill needs the `playwright-cli` binary (`npm install -g @playwright/cli@latest`) |
| `agent-browser` | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Apache-2.0 | A native browser CLI: text snapshots with element refs; can attach to a running Chrome, drive Safari in the iOS Simulator or an Electron app; a click on a hidden or covered element fails instead of passing | Overlaps `playwright-cli`; the skill file is a stub that loads its guide from the CLI (`npm i -g agent-browser && agent-browser install`) |
| `line-art-animation` | [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) | MIT | Animated ink illustration in SVG and TypeScript: planted walks, cloth, wind, a day and night palette, scenes that react to the pointer | One look only; build one figure and get a yes before a full scene; needs Node 22.18+ |
| `antialgorithm` | [mankidev/antialgorithm](https://github.com/mankidev/antialgorithm) | MIT | Getting off the first, most average idea: names the default, then starts from the project's own facts or a rolled seed (method, colour, layout, type, setting) and remembers past moves | A direction tool, not a builder; seeds can fight a real brief; keeps a history file in `~/.local/state/antialgorithm/` |
| `scrolltide-ai-studio` | [scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill) | MIT for the skill; the nine builds in `library/` are © Scrolltide: free to make your own and client sites, not to redistribute as templates, kits or prompts | Pages where the scroll performs: pinned films, layered parallax, drawn paths, sideways reels, with screenshots at scroll checkpoints | Claims every website by its description (routing overrides that); React + Vite builds; asks for tracked promo links in replies (overridden); assets download from Scrolltide |
| `sprite-stacking` | [danielwh2/ply2d](https://github.com/danielwh2/ply2d) | MIT | Fake-3D pixel art from four views or a drawn idea: carves slices, checks them, renders for Canvas, Godot, Unity or Phaser | Game and illustration assets only; needs Python 3, Pillow and NumPy; no Flutter adapter |
| `emil-design-eng`, `animate`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `animation-performance`, `apple-design`, `mobile-native`, `break-ui`, `prototype` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT | Motion craft (easing, springs, interruptibility, composite-only properties), phone-native web feel, worst-case data stress tests | Motion examples lean React / Framer Motion; translate to Alpine/CSS for Livewire |
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-react`, `gsap-frameworks`, `gsap-performance` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | MIT (GSAP itself has GreenSock's own free licence) | Correct GSAP from its makers: timelines, easing, ScrollTrigger, plugins, cleanup | Recommend GSAP for everything (routing overrides that); nothing on Livewire or Alpine |
| `shadcn` | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | MIT | React projects with `components.json`: CLI search/add, composition rules, semantic tokens, forms with `Field` | Irrelevant to Livewire/Flux projects |

## Compared with ui-ux-pro-max

| Dimension | ui-ux-pro-max | What the others add |
|---|---|---|
| Direction | Reasoning rules pick a style from a catalogue | taste deals researched directions; interface-design derives one from the product's domain |
| Anti-slop | A few anti-patterns per product type | taste house rules + inspector; interface-design swap/signature tests; impeccable craft floor |
| Verification | Static pre-delivery checklist | taste and impeccable look at the rendered result; break-ui renders worst-case data |
| Motion | Duration/easing rules | Emil: a decision framework (should it animate at all?), springs, gestures, performance pipeline |
| Design memory | `design-system/MASTER.md` + page overrides | impeccable `PRODUCT.md` / `DESIGN.md` (adopted as the single file) |
| Component build | Stack guidelines text | shadcn CLI and composition rules; `livewire-flux` in this toolkit |
| Review | Checklist | impeccable critique (heuristic scoring) and audit; emil Before/After table |
| Existing slop | Anti-patterns to avoid on a new build | unslop audits a screen that already exists and repairs it pass by pass |
| Reference sites | Product-type reasoning from its own dataset | extract-design measures the actual site; playwright-cli checks the result in a real browser |

**Verdict:** keep ui-ux-pro-max as the data source; let taste, interface-design and impeccable
make the decisions.

## Install

The toolkit installer runs these as companions. To install one by hand:

```bash
npx skills add nextlevelbuilder/ui-ux-pro-max-skill -g -y --agent claude-code
npx skills add Leonxlnx/taste-skill -g -y --agent claude-code
npx skills add Dammyjay93/interface-design -g -y --agent claude-code
npx skills add pbakaus/impeccable -g -y --agent claude-code
npx skills add emilkowalski/skills -g -y --agent claude-code
npx skills add shadcn-ui/ui -g -y --agent claude-code
npx skills add greensock/gsap-skills -g -y --agent claude-code
npx skills add heydamir/unslop -g -y --agent claude-code
npx skills add Manavarya09/design-extract -g -y --agent claude-code
npx skills add microsoft/playwright-cli -g -y --agent claude-code
npx skills add mankidev/antialgorithm --skill antialgorithm -g -y --agent claude-code
npx skills add scrolltide/ai-studio-skill --skill scrolltide-ai-studio -g -y --agent claude-code
npx skills add danielwh2/ply2d --skill sprite-stacking -g -y --agent claude-code
npx skills add vercel-labs/agent-browser --skill agent-browser -g -y --agent claude-code
npm install -g @playwright/cli@latest   # the binary the playwright-cli skill drives
npm install -g agent-browser && agent-browser install   # the binary the agent-browser skill drives
claude plugin marketplace add JDhruv14/line-art-animation
claude plugin install line-art-animation@line-art-animation-kit
```

Plugin route, where the upstream offers one: `/plugin marketplace add Leonxlnx/taste-skill`,
`/plugin marketplace add Dammyjay93/interface-design`, `/plugin marketplace add pbakaus/impeccable`,
`/plugin marketplace add heydamir/unslop`, `/plugin marketplace add Manavarya09/design-extract`.
A copied `unslop` skill shadows the plugin, so install it one way only.

`unslop`, `extract-design` and `playwright-cli` were added from
[Chase AI's reel](https://www.facebook.com/reel/1646972863639764) on five front-end design skills;
the other two it names, `impeccable` and Taste Skill, were already routed.

`antialgorithm`, `scrolltide-ai-studio` and `sprite-stacking` were added from
[Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455) on five new Claude skills. The other two
it names are wired elsewhere: `visualize` in `courseware-builder`, `cartoon-3d-short` in `make-video`.

`agent-browser` and `line-art-animation` were added from
[Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503) on ten fast-growing Claude repositories.

## Fallback Rules When a Skill Is Missing

Apply these by hand, then keep going.

| Missing | Minimum rules to apply |
|---|---|
| `design-taste-frontend` | Headlines ≤2 lines; one `h1` saying what this is; no eyebrow pills, monospace labels, 01/02/03 numbering, hairline rules, gradients, resting shadows, glass, emoji, icon-card rows, styled accent word; ≤2 typefaces; fill space with scale, real content or real pictures |
| `interface-design` | Name the human, the verb and the feel; pick a signature element; one focal point; one accent colour; one depth strategy; whisper-quiet surface steps; run swap/squint/token tests |
| `impeccable` | Refinement preserves identity and copy; redesign replaces the look but keeps content and function; check every state, i18n length, error paths before calling it polished |
| Emil motion skills | Ask whether it should animate at all; transform/opacity only; ease-out to enter, shorter exit; never from `scale(0)`; origin-aware popovers; interruptible CSS transitions; honour reduced motion |
| `break-ui` | Render with a 60-char name, an unbroken email, a one-letter name, missing fields, 0 and 1,000,000 items, non-Latin text and emoji; fix every overflow |
| `unslop` | List every sign of slop with where it lives; write product, character, world, moments and signature before editing; fix in order — spacing on a 4px grid, one tinted neutral ramp plus one accent, icons, copy, type, layout, details, visuals, motion; one bright element per screen, quiet chrome; no gradient text, glows or emoji labels |
| `extract-design` | Open the site, read the computed styles of body, headings, buttons, links, cards and inputs; record colours, families, sizes, weights, spacing steps, radii and shadows in `DESIGN.md`; check contrast before reusing any pair |
| `playwright-cli` | Use the browser tool that is available at the user's real viewport; walk the flow by hand — submit empty, submit invalid, tab through, read the console |
| `agent-browser` | `playwright-cli`, or the browser tool at hand. After each click, check that the page really changed |
| `line-art-animation` | One pen weight, one paper colour, one or two flat accents; limbs as two open strokes; feet stay planted while the body passes over them; a still version under reduced motion |
| `antialgorithm` | Say "the default here is X" in one line, then don't use X; start from a fact only this project has; don't swap a cliché for its opposite; give a one-sentence reason for every choice |
| `scrolltide-ai-studio` | One scroll moment per page, written as a sentence before any code; `position: sticky` stage with progress read from one scroll loop; transform and opacity only; a static version under reduced motion; look at 0, 25, 50, 75 and 100 % of the scroll |
| `sprite-stacking` | Horizontal strip of top-down slices, ground first; draw bottom to top, same rotation, y scale 0.75, 1 px lift per slice, nearest filtering, one outline around the finished stack |
| `gsap-*` | Register plugins once; one timeline with position parameters instead of chained delays; transforms and `autoAlpha` only; `gsap.matchMedia()` for reduced motion; `ScrollTrigger.refresh()` after layout changes; revert on teardown |
| `shadcn` | Existing component first; built-in variants; semantic colours; `gap-*` not `space-*`; Dialog/Sheet always titled |
| `ui-ux-pro-max` | AA contrast, 44px touch targets, 16px body, 1.5 line height, 4/8pt spacing, semantic tokens, skeleton after 300ms |
