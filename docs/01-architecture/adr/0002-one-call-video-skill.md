# ADR 0002: One-Call Video Skill on Remotion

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

Add a thin skill, working name `video-production`, with one command:

```
/video <brief | URL | docs page | folder>
```

It owns the sequence and the timeline. It does not carry film craft itself: it loads the skills
that do, the way `ui-ux-sop` does for design.

### Pipeline

| # | Step | Output | Uses |
|---|---|---|---|
| 1 | Read the input and classify it: brief, live site, docs page, existing project | Three-line brief, chosen structure | cinetic's director method for a brief; the nine scene patterns from `docs-explainer-video` for a docs page |
| 2 | Brand: read `DESIGN.md`; if absent, read the live site | Colours, type, logo paths | `extract-design`, `product-brand-kit` output when present |
| 3 | Write the timeline | `video/timeline.json` (contract below) | — |
| 4 | Audio: pick or accept the music bed, measure it, time the voice | `beats.json`, `vo.words.json`, `.srt` | `beatgrid.py`, `captions.py` from `motion-video` |
| 5 | Build compositions from the timeline | Remotion project under `video/` | `remotion-best-practices` (loaded every run), cinetic's kit |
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
the skill says so in one line and renders the same timeline with the `docs-explainer-video` engine
(frames as a pure function of time). This keeps the repo rule that no companion is a hard
requirement.

### Companions

| Companion | Role | Install |
|---|---|---|
| `remotion-dev/skills` (`remotion-best-practices`) | Keeps the Remotion code correct | `npx skills add remotion-dev/skills -g -y --agent claude-code` |
| cinetic | Direction and kit for brief-driven films | already a motion companion |
| `extract-design` | Brand from a live site | added in 2.21.0 |
| `playwright-cli` | Record real product flows as source footage | added in 2.21.0 |

reanimate and motionmaxxing stay installed and stay reachable through `motion-video`. They leave
the default path because they do not render in Remotion.

### Licence stance

This toolkit is an open-source, personal project. It references Remotion and never vendors it, so
the toolkit itself needs no Remotion licence. Remotion's licence applies to whoever runs it: free
for individuals and for organisations of up to 3 people, a paid company licence for larger
for-profit organisations. The skill states this once, in one line, the first time it renders in a
project, and links Remotion's eligibility quiz. It does not ask, block or check.

## Consequences

- One entry point. `motion-video` and `docs-explainer-video` keep working and keep their commands;
  nothing is renamed, so no `migrations.txt` entry.
- The real work is porting the nine docs scene patterns to Remotion compositions that read
  `timeline.json`. Until that lands, a docs-page input uses the fallback engine.
- A managed block in `~/.claude/CLAUDE.md` ("any video work starts with `video-production`"),
  with its own opt-out flag, like the `ui-ux` block.
- Plugin skill count goes to 47.

## Phases

| Phase | Scope | Exit |
|---|---|---|
| 1 | Skill file, timeline contract, brief-driven path (cinetic + Remotion), audio, check, licence line, `remotion-dev/skills` companion | `/video "launch film for X"` renders an MP4 with cuts on the beat |
| 2 | Nine docs scene patterns as Remotion compositions | `/video <docs URL>` renders in Remotion, matching the current explainer |
| 3 | 9:16 via `size`, `playwright-cli` footage scenes, still-frame critique gate | A vertical short and a walkthrough with real footage both pass the check |
| 4 | Managed block, README, description under 1,024 characters for the two existing video skills | Release |

## Open Questions

1. Name: `video-production`, or something shorter? `video-making` is taken by a built-in skill on
   claude.ai, so it is best avoided.
2. Narration default: the local text-to-speech voice `docs-explainer-video` uses, or ElevenLabs when
   a key is present?
3. Malay: WhisperX has no alignment model for `ms`. Ship phase 1 with the spread-by-length fallback
   and evaluate a Malay model later?
