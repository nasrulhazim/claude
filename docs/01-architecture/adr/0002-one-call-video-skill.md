# ADR 0002: `make-video` Base Skill with Extensions, on Remotion

## Status

Proposed

## Context

Video work is spread over three skills and three companions, and the user has to know which one
to call:

| Today | Does | Engine |
|---|---|---|
| `motion-video` | Routes a film to cinetic, reanimate or motionmaxxing; adds beat grid and captions | whichever it routes to |
| `docs-explainer-video` | One docs page to a 60-second narrated explainer | its own (frames in a headless browser) |
| `docs-video-series` | Plans a series from a whole docs site | none (planning only) |
| cinetic (companion) | Directs and renders a launch film from a brief | Remotion |
| reanimate, motionmaxxing (companions) | Clone a reference motion; brand film from a site | own / HTML + GSAP |

The owner wants one simple skill that is called once and uses whatever it needs to render, with
Remotion as the engine every time, so the timeline, music and captions are all generated in one
place.

## Decision

Add a base skill, `make-video`, with one command:

```
/make-video <brief | URL | docs page | folder>
```

`make-video` is the base: it owns the sequence, the timeline, the audio, the render and the check.
Anything specific to one kind of video is an **extension** that builds on the base instead of
bringing its own engine. `docs-explainer-video` is the first: it is the base plus the docs scene
patterns, not a separate pipeline.

### Base and extensions

| Layer | Owns | Does not own |
|---|---|---|
| Base: `make-video` | Input classification, brand, `timeline.json`, music and beat grid, voice and captions, Remotion project, render, check, delivery | Any story structure beyond a plain default arc |
| Extension | An input reader, a set of scene patterns as Remotion compositions, defaults (length, narration style, aspect) | Timeline format, audio, render, check |

An extension is a skill whose first instruction is "load `make-video` and follow it", followed
only by what it adds. The base picks the extension from the input (a docs URL loads the docs
explainer), so the user still makes one call. Calling an extension directly also works.

| Extension | Adds | Today |
|---|---|---|
| Docs explainer | Nine scene patterns mapped from doc sections, narrator rules, pronunciation map | `docs-explainer-video`, with its own engine |
| Launch film | cinetic's director method and kit for a brief | Routed by `motion-video` |
| Docs series | Planning only: which pages become videos, in which wave; hands each one to the docs explainer | `docs-video-series` |

A new kind of video (a release note clip, a training lesson, a 9:16 short) is a new extension:
patterns and defaults, nothing else.

### Pipeline

| # | Step | Output | Uses |
|---|---|---|---|
| 1 | Read the input, classify it, load the matching extension | Three-line brief, chosen structure | Launch-film extension for a brief; docs-explainer extension for a docs page; the base's default arc otherwise |
| 2 | Brand: read `DESIGN.md`; if absent, read the live site | Colours, type, logo paths | `extract-design`, `product-brand-kit` output when present |
| 3 | Write the timeline | `video/timeline.json` (contract below) | — |
| 4 | Audio: pick or accept the music bed, measure it, time the voice | `beats.json`, `vo.words.json`, `.srt` | `beatgrid.py`, `captions.py`, moved from `motion-video` into the base |
| 5 | Build compositions from the timeline | Remotion project under `video/` | `remotion-best-practices` (loaded every run), the extension's patterns |
| 6 | Render | `video/out/<name>.mp4` | `npx remotion render` |
| 7 | Check | Pass or a fix list | `check_render.py`, plus a still-frame critique against the `unslop` signs list |
| 8 | Deliver | MP4, `.srt`, the editable project, one next step | — |

One question at most before step 3, and only when the brief is too thin to pick a structure.

### The timeline contract

`video/timeline.json` is the single source. Compositions, audio and checks all read it; nothing
else stores a duration or a cut frame.

```json
{
  "fps": 30,
  "size": { "width": 1920, "height": 1080 },
  "music": { "file": "audio/music.wav", "startFrom": 12.4, "enterAt": 18, "bpm": 118, "offset": 7 },
  "voice": { "file": "audio/vo.wav", "language": "en" },
  "scenes": [
    { "id": "title", "pattern": "title", "from": 0, "durationInFrames": 135, "cutOnBeat": true, "props": {} }
  ],
  "captions": "audio/vo.frames.json"
}
```

Rules: every `from` is derived (previous `from` + `durationInFrames`), never typed twice; a scene
with `cutOnBeat` snaps to the nearest frame in `beats.json`; `size` switches 16:9 and 9:16 without
touching scene code.

### Engine

Remotion is the default and the only engine the skill builds for. When Remotion is not installed,
the skill says so in one line and renders the same timeline with the frame engine that
`docs-explainer-video` has today (frames as a pure function of time), which moves into the base as
its fallback. This keeps the repo rule that no companion is a hard requirement.

### Companions

| Companion | Role | Install |
|---|---|---|
| `remotion-dev/skills` (`remotion-best-practices`) | Keeps the Remotion code correct | `npx skills add remotion-dev/skills -g -y --agent claude-code` |
| cinetic | Direction and kit for brief-driven films | already a motion companion |
| `extract-design` | Brand from a live site | added in 2.21.0 |
| `playwright-cli` | Record real product flows as source footage | added in 2.21.0 |

reanimate and motionmaxxing stay installed and stay reachable through `motion-video`, which
shrinks to routing those two. They leave the default path because they do not render in Remotion.

### Licence stance

This toolkit is an open-source, personal project. It references Remotion and never vendors it, so
the toolkit itself needs no Remotion licence. Remotion's licence applies to whoever runs it: free
for individuals and for organisations of up to 3 people, a paid company licence for larger
for-profit organisations. The skill states this once, in one line, the first time it renders in a
project, and links Remotion's eligibility quiz. It does not ask, block or check.

## Consequences

- One entry point, and one place to fix timing, audio or render bugs. Extensions get shorter.
- `docs-explainer-video` loses its engine, audio toolkit and render steps to the base and keeps
  only its patterns, brief template and narration guide. The real work is porting its nine scene
  patterns to Remotion compositions that read `timeline.json`; until that lands, a docs-page input
  uses the fallback engine.
- `motion-video` hands its beat grid, captions and check scripts to the base.
- Naming, if the extensions take the base's prefix (see Open Questions): renames need
  `migrations.txt` entries and manifest regeneration.
- A managed block in `~/.claude/CLAUDE.md` ("any video work starts with `make-video`"), with its
  own opt-out flag, like the `ui-ux` block.
- Plugin skill count goes to 47.

## Phases

| Phase | Scope | Exit |
|---|---|---|
| 1 | `make-video` base: timeline contract, default arc, audio moved in, Remotion render, check, licence line, `remotion-dev/skills` companion, fallback engine | `/make-video "launch film for X"` renders an MP4 with cuts on the beat |
| 2 | Docs explainer as the first extension: nine scene patterns as Remotion compositions, its own engine removed | `/make-video <docs URL>` renders in Remotion, matching the current explainer |
| 3 | 9:16 via `size`, `playwright-cli` footage scenes, still-frame critique gate | A vertical short and a walkthrough with real footage both pass the check |
| 4 | Managed block, README, description under 1,024 characters for the two existing video skills | Release |

## Open Questions

1. Extension names. Keep `docs-explainer-video` and `docs-video-series` as they are (no migration),
   or rename them under the base's prefix, `make-video-docs-explainer` and `make-video-docs-series`
   (matches the repo's shared-prefix convention; needs migration entries)?
2. Narration default: the local text-to-speech voice `docs-explainer-video` uses, or ElevenLabs when
   a key is present?
3. Malay: WhisperX has no alignment model for `ms`. Ship phase 1 with the spread-by-length fallback
   and evaluate a Malay model later?
