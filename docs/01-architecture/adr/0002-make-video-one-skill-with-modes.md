# ADR 0002: `make-video`, One Skill with Modes

## Status

Accepted (2.22.0)

## Context

Video work was spread over three skills, and the user had to know which one to call:

| Before | Did | Engine |
|---|---|---|
| `motion-video` | Routed a film to cinetic, reanimate or motionmaxxing; added the beat grid and captions | Whichever it routed to |
| `docs-explainer-video` | One docs page to a 60-second narrated explainer | Its own (frames in a headless browser) |
| `docs-video-series` | Planned a series from a whole docs site | None (planning only) |

The owner wants one skill that is simple to remember and is called once, which then uses whatever
it needs to render, with Remotion as the engine, and the timeline, music and captions generated in
one place.

Two shapes were considered:

| | One skill, modes | A base skill plus extension skills |
|---|---|---|
| What the user calls | `/make-video <input>` | The right skill, or a base that routes |
| Always-loaded cost | One description | One description per skill |
| Loaded per run | `SKILL.md` + one mode file | Base + one extension: about the same |
| Triggering | No competition | Several similar descriptions compete for "make a video" |
| Adding a kind of video | One reference file | A skill, manifest entry, README row and count bump |
| Shared logic | Cannot drift | Each extension can diverge |

Splitting buys almost nothing on size, because reference files load only when read, and costs on
triggering and upkeep.

## Decision

One skill, `make-video`. `SKILL.md` is the base and holds what every video shares: reading the
input, the brand, the timeline rule, the review order, the render check and the hand-over. Each
kind of video is a mode in its own reference file, and only the chosen mode's file is read.

```
skills/make-video/
├── SKILL.md
└── references/
    ├── mode-film.md           # was motion-video
    ├── mode-docs.md           # was docs-explainer-video
    ├── mode-series.md         # was docs-video-series
    ├── timeline-contract.md
    └── …                      # each mode's templates, scripts and examples
```

`/make-video <input>` detects the mode; `/make-video film|docs|series …` forces one.

### Engine by mode

| Mode | Engine in 2.22.0 | Target |
|---|---|---|
| film | Remotion, through cinetic, with `remotion-best-practices`; motionmaxxing or reanimate when the input calls for them | Unchanged |
| docs | The bundled frame engine | Remotion, once its nine scene patterns are ported to compositions that read the timeline |
| series | None | None |

The frame engine stays as the fallback when Remotion is not installed. That keeps the repo rule
that no companion is a hard requirement.

### One timeline

Every duration, cut and cue is written once (`references/timeline-contract.md`): `SPEC` in
`scenes.js` for the docs engine, `timeline.json` for a Remotion film. Audio, captions and the check
are generated from it.

### Licence stance

The toolkit is an open-source, personal project. It references Remotion and never vendors it, so
the toolkit needs no Remotion licence. Remotion's licence applies to whoever runs it: free for
individuals and for organisations of up to 3 people, a paid company licence for larger for-profit
organisations. The skill states this in one line the first time it renders with Remotion in a
project. It does not ask, block or check.

## Consequences

- One name to remember and one description competing for video requests.
- `docs-explainer-video`, `docs-video-series` and `motion-video` no longer exist as skills.
  `migrations.txt` maps each to `make-video`, so the installer removes the old copies. Commands
  move from `/video …` and `/motion …` to `/make-video …`.
- A new kind of video is a new `mode-*.md` file, not a new skill.
- The docs mode does not render in Remotion yet. Porting its nine scene patterns is the remaining
  work and is the next phase.

## When to split a mode out

Split a mode into its own skill only when its file passes roughly 300 lines, or it needs trigger
phrases that the base description cannot carry.

## Next Phases

| Phase | Scope | Exit |
|---|---|---|
| 2 | Docs mode on Remotion: the nine scene patterns as compositions that read `timeline.json` | `/make-video docs <url>` renders in Remotion and matches the current explainer |
| 3 | 9:16 through the timeline's `size`, real product footage recorded with `playwright-cli`, a still-frame critique gate | A vertical short and a walkthrough with real footage both pass the check |
| 4 | Malay: an alignment model for captions and a pronunciation map for narration | Malay captions pass without a by-ear correction pass |

## Open Questions

1. Narration default: the local text-to-speech voice the docs mode uses, or ElevenLabs when a key is
   present?
2. Malay captions: WhisperX has no alignment model for `ms`, so timing falls back to words spread
   by length. Evaluate a Malay model in phase 4, or sooner?
