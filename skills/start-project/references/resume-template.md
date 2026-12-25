# <Brand> (code name <code>): RESUME HERE

> Handoff doc. Last updated **<YYYY-MM-DD HH:MM>**. Open `~/Products/<code>` and continue from **Next steps**.
> Scope source of truth = `documentation/00-product/01-product-spec.md`. Docs index = `documentation/README.md`.

## Naming
| Name | Used for |
|---|---|
| **<Brand>** | Public brand: landing, app UI, reports, marketing, user-facing docs prose |
| **<code>** | Internal code name: repos, folders, `--<code>-*` tokens, packages |

| Domain | Purpose | Status |
|---|---|---|
| `<brand>.my` | Landing | <AVAILABLE / taken> at MYNIC on <date>; not registered |
| `app.<brand>.my` | App | Planned; host TBD |
| `<brand>.netlify.app` | Interim landing | <planned / live> |

## What <Brand> is (locked)
<2–4 lines from the spec. What it is, what it is NOT, MVP scope.>

## Decisions locked
| Item | Decision |
|---|---|
| Org | `<org>` |
| Repos | `<code>-docs`, `<code>-app`, `<code>-web`: <private/public>, <created/pushed?> |
| Netlify | `<brand>.netlify.app` |
| Docs license | <Proprietary / MIT …> |

## Current state
| Area | Status | Notes |
|---|---|---|
| `documentation/00-product/01-product-spec.md` | ⬜/🟡/✅ | |
| `documentation/blueprint/` | | |
| `documentation/flows/` | | <gates passed: cases / flows / actions / mockups / audit, round N, artifact link, Lost actions waiting for an answer> |
| `documentation/mockups/` | | <N screens, lifecycle covered?, screenshots viewed?> |
| `documentation/` 00–05 + glossary | | |
| `documentation/roadmap/` | | |
| `documentation/brand/` | | <logo round N, direction, tokens AA?, photos + CREDITS?, export pack?> |
| `platform/<code>-app/` | | <Kickoff version, APP_NAME set?, git?> |
| `platform/<code>-web/` | | <DESIGN.md, build OK?, git?> |
| Repos pushed | | <short SHAs> |
| Deploy | | <live URL> |

> Agents stopped mid-run: list their folders here and treat their output as drafts to verify.

## Open decisions
| # | Question | Where |
|---|---|---|

## Parked / later
- <idea>: why parked

## Next steps (in order)
1. …

## Environment (verified <date>)
- gh: authed as `<user>`, org `<org>` reachable.
- netlify CLI: v<x>. kickoff: v<x> (`kickoff start <owner> <name> <path> -n`). node v<x>.

## To resume with Claude
"baca `~/Products/<code>/RESUME.md`, sambung dari Next steps." (read RESUME.md and continue from Next steps)
