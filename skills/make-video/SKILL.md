---
name: make-video
metadata:
  compatible_agents: [claude-code, codex-cli, gemini-cli, cursor, chatgpt, gemini]
  tags: [video, explainer, launch-video, motion-graphics, documentation, series, remotion, narration, captions, beat-sync, audio, branding, marketing]
description: >
  One entry point for making a video. Call it once with a brief, a URL, a docs page or a docs site;
  it picks the mode, reads only that mode's reference file and runs the whole job: brand from
  DESIGN.md or the live site, one timeline that picture, music, voice and captions all follow,
  stills before any full render, a check on the finished MP4. Modes: film (launch film, promo,
  cartoon short or cloned motion, on Remotion), docs (one docs page to a narrated explainer),
  series (a docs site to a planned series) and edit (cut, caption or export footage). Use this
  skill whenever the user asks to "make a video", "launch video for X", "promo video", "product marketing video", "make an intro and outro", "explainer
  video for this page", "turn the docs into a video", "plan videos for all our docs", "add a
  voice-over", "add sound effects", "trim this clip", "make shorts", "sync the cuts to the music", "buat video", "buat video
  promo produk", "buat video marketing untuk produk", "buat intro dan outro", "buat video explainer untuk page ni", "jadikan docs ni video", "rancang siri
  video untuk docs", "tambah suara", or "potong video ni".
---

# Make Video

One skill for every video. It owns the parts every video shares: reading the input, the brand, the
timeline, the sound, the review, the render check and the hand-over. What differs between kinds of
video lives in one reference file per mode, and only the chosen mode's file is read.

## Command Reference

| Command | Description |
|---|---|
| `/make-video <brief \| URL \| docs page \| docs site>` | Detect the mode and run the whole job |
| `/make-video film <brief>` | Launch film, promo, teaser, social clip, cartoon story short, or a motion to rebuild |
| `/make-video docs <docs-url>` | One documentation page to a narrated explainer |
| `/make-video series <docs-url>` | A whole docs site to a video series plan (plans, renders nothing) |
| `/make-video edit <file>` | Cut, join, reframe, caption, clean up or export footage the user already has |
| `/make-video stills` | One still per scene in a contact sheet, before any full render |
| `/make-video render [720\|1080\|2160]` | Render at a size; 720p preview first |
| `/make-video check <mp4>` | The gate on a finished render |

Each mode file lists its own step commands (`beats`, `captions`, `voice`, `series wave`, and so on).

## When to Use

- Any request whose result is a video: a launch film, a product promo, a docs explainer, a tutorial
  clip, a social cut, or a plan for a set of them.
- A re-render, a new voice, a new aspect ratio or a wording change on a project this skill made.

**Not for:**
- AI-generated footage.
- A brand identity from scratch; run `product-brand-kit` first, then come back with the brand.
- Motion inside a product UI (transitions, gestures); that is `ui-ux-sop`.

## 1. Pick the mode

Say the mode and the reason in one line, then read that mode's file and nothing else from the other
modes.

| The input is | Mode | Read |
|---|---|---|
| A brief or a product name ("launch video for X"), a story to tell as a vertical cartoon short, a site to turn into a brand film, or a URL, gif or clip of motion to rebuild | **film** | `references/mode-film.md` |
| One docs, guide, tutorial or getting-started page | **docs** | `references/mode-docs.md` |
| A docs site or a section of 10+ pages | **series** | `references/mode-series.md` |
| A video or audio file to cut, caption, reframe, repair or export | **edit** | `references/mode-edit.md` |

Ask one question only when the input fits two modes and the answer changes what gets built (a single
URL that is both a docs index and a page, for example). A thin brief is not a reason to ask: state
the brief in three lines and build.

**A video that markets a product** (a launch, a feature, a promo) also reads
`references/product-marketing.md`, in film mode. It has a fixed intro, a new middle and a fixed outro. If
the product has its own `<product>-video` skill, load that first: its intro, outro and look win.

## 2. Get the real brand

In this order, stopping at the first that works:

1. `DESIGN.md` at the project root, and `product-brand-kit` output when the project has it.
2. The live site, read with `extract-design` (`npx designlang <url>`).
3. The live site by hand, following `references/brand-template.md`.
4. Ask the user for the logo SVG, hex colours and font names.

Never invent a logo or a palette, and never redraw a logo from a screenshot.

## 3. Keep one timeline

Every duration, cut and cue is written once, in one place, and everything else reads it:
`references/timeline-contract.md`. Picture, music, narration, captions and the final check all follow
that timeline, which is what keeps them in sync without hand-tuning. A number typed in two places is a
bug waiting for the next edit.

## 4. Build with the mode

Follow the mode file from its first step to its last. The engine depends on the mode:

| Mode | Engine | Needs |
|---|---|---|
| film | Remotion, through cinetic, with `remotion-best-practices` loaded. motionmaxxing (HTML + GSAP), reanimate, cartoon-3d-short, line-art-animation or video-shotcraft when the input calls for them | Node 22+, ffmpeg, Chromium |
| docs | The bundled frame engine: frames as a pure function of time, music and SFX synthesised from the timeline | Python 3, ffmpeg, Chromium |
| series | None; the output is a plan document | A way to read the docs site |
| edit | Local FFmpeg, through ffmpeg-skill | FFmpeg 6.1+, Python 3.10+ |

**Remotion's licence** applies to whoever runs it, not to this skill: free for individuals and for
organisations of up to 3 people, a paid company licence for larger for-profit organisations. Say this
in one line the first time a Remotion render happens in a project, with
`https://www.remotion.dev/license`. Do not ask, block or check.

**Voice:** Voicebox, in every mode, unless the user names another. Do not ask, and never use the system voice (`say`).
Voices and the script: `references/narration-guide.md`.

**Sound effects** (film and edit): when the film needs effects, better ones, or a missing one, read
`references/sound-effects.md` and pick one route. Docs mode makes its own.

## 5. Review, then render

Stills first, always: one frame per scene on a contact sheet, read before any full render. Then a 720p
preview, then the final size. Fix wraps, overlaps, off-target cursors and hardcoded colours on the
stills, where a fix costs seconds.

## 6. Check the result

- Video and audio streams are the same length.
- Cuts sit on the timeline's beats, captions and narration stay inside their scenes, and nothing runs
  past the end. The mode file names the script that measures this.
- Loudness is measured (about -16 LUFS); you cannot hear the audio, so a person listens, at least to
  the product-name pronunciation.
- Key stills carry none of the usual AI-made tells: gradient blobs, glows, emoji as icons, invented
  metrics.

## 7. Deliver

Send the MP4, the caption file when there is a voice, and the editable project without rendered
frames. Reply with a table of what each scene shows, what is fictional (sample data, mock UI), any
licence that applies (music, Remotion, GSAP), and one next step.

## Companion: the film skills, Remotion skills, extract-design

Installed by `install.sh` from their own upstreams, never copied here (`--no-motion` skips the film
and Remotion skills, `--no-companions` skips all).

| Companion | Used in | Install by hand |
|---|---|---|
| `remotion-best-practices` | film (with cinetic) | `npx skills add remotion-dev/skills -g -y --agent claude-code` |
| cinetic, reanimate, motionmaxxing, cartoon-3d-short, line-art-animation, video-shotcraft | film | See `references/mode-film.md` |
| ffmpeg-skill | edit | See `references/mode-edit.md` |
| HyperFrames (opt-in, `--with-hyperframes`) | film, only when the user names it | See `references/film-routing.md` |
| youtube-agent (`yt-edit`, `yt-shorts`, `yt-chapters`) | edit, talking footage | See `references/mode-edit.md` |
| real-sfx, earshot | film and edit, effects | See `references/sound-effects.md` |
| Blender MCP (opt-in, `--with-blender`) | film, only when the user names Blender | See `references/film-routing.md` |
| `extract-design` | Step 2 | `npx skills add Manavarya09/design-extract -g -y --agent claude-code` |

**Fallback when one is missing:** say so in one line and carry on. Without the film skills or
Remotion, build the film with the docs-mode frame engine, which needs none of them. Without
`extract-design`, read the brand by hand (step 2, option 3).

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Read every mode file to be safe" | They describe different engines and different timing rules. One mode, one file. |
| "It's a docs page but a launch film would look better" | The input decides the mode. Offer the other as the next step; don't swap silently. |
| "I'll set this scene's length here and fix the audio after" | Then two places hold the same number. Change the timeline and regenerate. |
| "Skip the stills, render the whole thing" | A full render takes minutes; a contact sheet takes seconds and catches layout bugs. |
| "The site's colours look roughly like this" | Roughly is a different brand. Read `DESIGN.md`, extract, or ask. |
| "Audio sounds fine" | You can't hear it. Measure loudness and ask the user to listen. |
| "Remotion isn't installed, so I can't make the film" | The frame engine renders without it. Say which engine you used. |

## Red Flags

- More than one mode file read for one video.
- A duration, cut frame or cue time that appears in two files.
- A full render started with no contact sheet reviewed.
- A logo redrawn, or colours typed as hex literals in scene code.
- Two sound-effect tools run over the same film.
- An MP4 whose audio and video streams differ in length.
- A Remotion render delivered without the one-line licence note.
- A series plan delivered as a long chat message instead of an editable document.

## Verification

- [ ] The mode was stated with its reason, and only that mode's file was followed
- [ ] Brand came from `DESIGN.md`, the live site or the user; nothing was invented
- [ ] One timeline holds every duration and cue; audio and captions were generated from it after the last edit
- [ ] Stills were reviewed before the full render
- [ ] Streams are equal length; cuts, captions and narration pass the mode's check; loudness was measured
- [ ] A person has listened when there is a voice
- [ ] A product video opens and closes with the product's standard intro and outro, in one language throughout
- [ ] The mode file's own verification list passes
- [ ] Fictional data and every licence that applies were stated to the user

---

## Reference Files

| File | Read When |
|---|---|
| `references/mode-film.md` | Film mode: routing to cinetic, reanimate, motionmaxxing, cartoon-3d-short, line-art-animation or video-shotcraft, the beat grid, captions, the render check |
| `references/mode-docs.md` | Docs mode: the seven steps from a docs page to a narrated explainer |
| `references/mode-edit.md` | Edit mode: footage the user already has, through ffmpeg-skill; cut plans, Shorts and chapters from a transcript |
| `references/mode-series.md` | Series mode: inventory, triage, series map, waves and the plan document |
| `references/timeline-contract.md` | Any mode that renders: where the timeline lives and what must be derived from it |
| `references/sound-effects.md` | Film and edit: adding or replacing sound effects; real-sfx, Openverse, earshot |
| `references/product-marketing.md` | Film mode, when the video markets a product: intro, middle, outro, music, and writing the product's own video skill |
| `references/film-routing.md` | Film mode: the companions' licences, requirements and which one fits which input |
| `references/film-launch-pipeline.md` | Film mode: the full 60-second launch-film sequence |
| `references/beat-caption-scripts.md` | Film mode: `beatgrid.py`, `captions.py` and `check_render.py` to unpack |
| `references/scene-patterns.md` | Docs mode: planning scenes; helpers, sound cues and timeline keys |
| `references/brief-template.md` | Docs mode: the scene sheet to fill before building |
| `references/brand-template.md` | Reading a brand from a site by hand and filling `brand.js` |
| `references/narration-guide.md` | Any mode with a voice: Voicebox and its voices. Docs mode: writing `narration.json`: timing rules, voices, pronunciation, review |
| `references/toolkit-scripts.md` | Docs mode: unpacking the frame engine; setup, render, capture, narration and font scripts |
| `references/toolkit-engine.md` | Docs mode: changing motion, camera or HUD behaviour (rare) |
| `references/toolkit-audio.md` | Docs mode: adjusting the synthesised music sections or SFX palette |
| `references/example-g8deck.md` | Docs mode: the complete approved example to copy `scenes.js` and `narration.json` from |
| `references/page-notes-template.md` | Series mode: notes for each page; briefing sub-agents |
| `references/triage-rubric.md` | Series mode: deciding video / merge / feeds / no video / hold |
| `references/plan-template.md` | Series mode: the plan document's section order and table formats |
| `references/example-g8deck-series.md` | Series mode: a complete approved plan for a 29-page docs site |
