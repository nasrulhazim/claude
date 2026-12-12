---
name: motion-video
metadata:
  compatible_agents: [claude-code, codex-cli, gemini-cli, cursor]
  tags: [video, motion-graphics, launch-video, animation, remotion, gsap, beat-sync, captions, whisperx, librosa, cinetic, reanimate, motionmaxxing]
description: >
  Routes motion-design work to the right upstream skill and adds the two things those skills do not
  do on their own: a beat grid measured from the real music bed (librosa) and captions timed to the
  millisecond from a recorded voice (WhisperX). cinetic directs launch films from a text brief in
  Remotion, reanimate clones an animation from a live site or a video and proves the match frame by
  frame, and motionmaxxing builds brand films with measured easing and fixes stiff AI motion. This
  skill picks one, hands it the beat and caption files in the format it already reads, and gates the
  final render (cuts on the grid, captions within two frames, audio and video the same length). Use it
  whenever the user asks to "make a launch video", "product promo video", "animate this", "copy this
  animation from that site", "make the motion feel less AI", "sync the cuts to the music", "cut on the
  beat", "add captions / subtitles to the video", "1-minute launch video", "buat video launch",
  "buat video promo produk", "tiru animasi dari website ni", "betulkan animasi yang kaku",
  "sync dengan muzik / ikut beat", or "tambah caption / sarikata pada video".
---

# Motion Video

One entry point for motion work. It decides which upstream skill does the film, measures the music
and the voice, and checks the result. The three film skills are companions installed from their own
repositories by `install.sh` (never copied here); librosa and WhisperX are Python libraries installed
on first use.

Credit: the set of five comes from a public reel by Artem Novitckii. Each tool belongs to its
authors and keeps its own licence (see `references/routing.md`).

## Command Reference

| Command | Description |
|---|---|
| `/motion route <brief>` | Pick cinetic, reanimate, motionmaxxing or `docs-explainer-video` for the job, and say why in one line |
| `/motion beats <music>` | Beat grid from the music bed → `beats.json` and the `beats(bpm, offset)` call for cinetic |
| `/motion captions <voice>` | WhisperX word timings → `words.json`, `lines.json`, `.srt`, `.vtt`, frame table |
| `/motion launch <brief>` | The full 60-second launch film: route, music, build, voice, captions, verify |
| `/motion check <mp4>` | The verification gate on a finished render |

## When to Use

- A launch film, product promo, feature reveal, teaser, social clip, logo sting or kinetic-type piece.
- An animation someone saw on a site or in a video that should be rebuilt in the user's own code.
- A film that already exists but whose motion looks stiff, linear or "made by AI".
- Cuts and hits that should land on the music, or captions that should follow a recorded voice.

**Not for:**
- A video made from one documentation page; use `docs-explainer-video` (it has its own engine, music and narrator).
- Planning a series of videos for a whole docs site; use `docs-video-series`.
- A brand from scratch; run `product-brand-kit` first, then come back with the brand.
- Live-action editing, talking heads or AI-generated footage.

## 1. Route the job

Read `references/routing.md` and pick exactly one film skill. Say the pick and the reason in one line
before any work. The short version:

| The user has | Use |
|---|---|
| A brief or a product and wants a film ("make a launch video for X") | **cinetic** (Remotion, React) |
| A URL, gif or video of motion they want rebuilt in their code | **reanimate** |
| A website and wants a brand film, or a film whose motion feels stiff | **motionmaxxing** (HTML + GSAP) |
| A docs page | `docs-explainer-video` (this toolkit) |

If the user's project already uses Remotion, prefer cinetic; if it is plain HTML or GSAP, prefer
motionmaxxing. Never run two film skills on one film: their runtimes, timing rules and review gates
differ, and a film built by one and patched by the other matches neither.

Then hand control to that skill and follow its own method. This skill only adds steps 2, 3 and 5.

## 2. Measure the music (librosa)

Unpack the toolkit once, then run the beat grid on the actual bed the film will use:

```bash
# write toolkit/unpack.py from the first block of references/toolkit-audio.md, then:
python3 toolkit/unpack.py toolkit references/toolkit-audio.md
bash toolkit/scripts/setup.sh                       # librosa + soundfile; WhisperX only with WITH_WHISPERX=1
python3 toolkit/scripts/beatgrid.py film/audio/music.wav --fps 30 --start 12.4 --enter-at 18 --out film/beats.json
```

`--start` is how far into the file the film's music begins (cinetic's `startFrom`, seconds) and
`--enter-at` is the film frame where it comes in (cinetic's `enterAt`); both default to 0. The script
prints the BPM (fitted over every beat, not guessed from one gap), the first downbeat as a film frame,
and the grid's worst drift against the detected beats.

| Film skill | How the grid goes in |
|---|---|
| cinetic | `const g = beats(BPM, OFFSET)` with the printed numbers; snap cuts with `g.snap(f)`. When the script warns of drift, place cuts at the frames in `beats.json` instead of the fixed grid |
| motionmaxxing | Read `beats.json` frames for cut points; its `mix.py` events stay as they are |
| reanimate | Not needed: the reference sets the timing |

Downbeats are estimated (librosa tracks beats, not bars). Listen to the first bar; if the hit is one
beat early or late, pass `--phase N` to move it.

## 3. Time the captions (WhisperX)

Only when a real voice is in the film: a recorded voice-over, a founder clip, a screen recording with
speech. Generated voices from motionmaxxing's `voice.py` already come with word timings; do not run
WhisperX over them.

```bash
WITH_WHISPERX=1 bash toolkit/scripts/setup.sh       # once; pulls PyTorch (several GB)
python3 toolkit/scripts/captions.py film/audio/vo.wav --language en --fps 30 --lead 2 --out-dir film/audio
```

| Output | Read by |
|---|---|
| `vo.words.json` (`[{word,start,end}]` seconds) | motionmaxxing `scripts/sync.mjs` as is |
| `vo.lines.json` (`[{text,start,end}]`) | motionmaxxing `sync.mjs` (found next to the words file) |
| `vo.frames.json` (per line, one frame per word, minus `--lead`) | cinetic `InkLine` / `CornerLine` `times={…}` |
| `vo.srt`, `vo.vtt` | the platform upload (YouTube, LinkedIn, Facebook) and burned-in captions |

Malay (`--language ms`) and other languages without a default alignment model fall back to
segment timing with words spread by length; the script says so. Check those captions by ear.

## 4. Build with the chosen skill

Follow the chosen skill's own steps, unchanged: cinetic's director method and kit, reanimate's
record → spec → build → compare loop, motionmaxxing's idea, storyboard and gates. Give it `beats.json`
and the caption files from steps 2 and 3. For the full launch-film sequence see
`references/launch-pipeline.md`.

## 5. Verify the render

```bash
python3 toolkit/scripts/check_render.py film/out.mp4 --beats film/beats.json --captions film/audio/vo.srt
```

It reports audio and video stream lengths, how far each detected cut sits from the nearest beat, and
whether any caption runs past the end of the film. Then do the chosen skill's own review (cinetic's
frame tools, reanimate's comparison sheets, motionmaxxing's `look.py` gates). Both must pass.

## Companion: cinetic, reanimate, motionmaxxing

Installed by `install.sh` from upstream (`--no-motion` skips them, `--no-companions` skips all).

| Companion | Install by hand | Needs |
|---|---|---|
| cinetic | `npx skills add Leonxlnx/cinetic -g -y --agent claude-code` | Node 22+, ffmpeg 6+, Chromium; Remotion licence for companies over 3 people |
| reanimate | `npx skills add NiazMorshed2007/reanimate -g -y --agent claude-code` | Bun 1.1+, macOS or Linux; downloads ffmpeg and Chromium (~250 MB) on first run |
| motionmaxxing | `git clone https://github.com/Tejashmakwana/motionmaxxing ~/.claude/skills/motionmaxxing` | Node 22+, Python 3, ffmpeg, Chrome; optional `ELEVENLABS_API_KEY`; bundles GSAP under GreenSock's own licence |

**Fallback when none is installed:** say so, then build with `docs-explainer-video`'s engine (frames as
a pure function of time, its music and SFX), using `beats.json` for cut times. The beat and caption
scripts in this skill work on their own with any engine.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "120 BPM sounds about right, skip the analysis" | A guessed tempo drifts a frame every few bars; by 45 s the cuts are visibly late. Measure the bed you will ship. |
| "Use both cinetic and motionmaxxing, best of both" | Two runtimes and two sets of timing laws in one film produce neither look. Pick one. |
| "The beat grid says cut here, so cut" | The grid is where a cut may go, not where it must. The film skill's story decides; the grid only places it. |
| "WhisperX the generated voice too, for consistency" | The TTS already returned exact word times; re-aligning adds error. |
| "Captions look fine in the preview" | Previews hide drift. The check compares caption times with the film length and the voice. |
| "Copy the upstream skill into our repo so it's always there" | It stops getting fixes and may break its licence (GSAP is not open source). Install from upstream. |
| "The reanimate copy is close enough, ship it" | reanimate's point is the numbers. Ship only when its comparison passes. |

## Red Flags

- A film whose cuts land 3+ frames off the beat with no reason in the storyboard.
- `beatgrid.py` warned of drift and the film still uses a fixed `beats(bpm, offset)` grid.
- Captions in Malay or another language with no alignment model, not checked by ear.
- Audio and video streams of different lengths in the final MP4.
- Any upstream skill's files committed into this repository.
- A cloned animation from a third-party site shipped as-is in a product, without the user's own content and design on top.

## Verification

- [ ] One film skill was chosen and the reason was stated
- [ ] `beats.json` was measured from the final music bed (not a temp track)
- [ ] Cuts sit within 2 frames of a beat, or the storyboard says why not
- [ ] Captions (if any) come from the real voice; none runs past the end; `.srt` delivered
- [ ] `check_render.py` passes and the chosen skill's own review passes
- [ ] Music licence, Remotion licence (cinetic) and GSAP licence (motionmaxxing) were stated to the user where they apply

---

## Reference Files

| File | Read When |
|---|---|
| `references/routing.md` | Choosing the film skill; requirements, licences and credits for each of the five tools |
| `references/toolkit-audio.md` | Unpacking `setup.sh`, `beatgrid.py`, `captions.py` and `check_render.py` |
| `references/launch-pipeline.md` | Running the full 60-second launch film from brief to delivered MP4 |
