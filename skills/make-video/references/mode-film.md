# Mode: film

A launch film, product promo, feature reveal, teaser, social clip, logo sting or kinetic-type piece;
an animation someone saw and wants rebuilt in their own code; or a film whose motion looks stiff. This
mode picks which upstream film skill does the work, measures the music and the voice, and checks the
result. The film skills are companions installed from their own repositories (never copied into the
toolkit); librosa and WhisperX are Python libraries installed on first use.

**Engine:** Remotion, through cinetic, unless the input calls for one of the others (see step 1).

Credit: the first five tools come from a public reel by Artem Novitckii, `cartoon-3d-short` from
[Andi Xiong's](https://www.facebook.com/reel/1175125295479455), `line-art-animation` from
[Charles J Dove's](https://www.facebook.com/reel/1177783848268503). Each tool belongs to its authors
and keeps its own licence (see `references/film-routing.md`).

**Not for this mode:** editing existing footage (`references/mode-edit.md`) or AI-generated footage; a brand from
scratch (run `product-brand-kit` first, then come back with the brand).

| Step command | What it does |
|---|---|
| `/make-video film <brief>` | The whole run: route, music, build, voice, captions, verify |
| `/make-video beats <music>` | Beat grid from the music bed → `beats.json` and the `beats(bpm, offset)` call for cinetic |
| `/make-video captions <voice>` | WhisperX word timings → `words.json`, `lines.json`, `.srt`, `.vtt`, frame table |
| `/make-video check <mp4>` | The verification gate on a finished render |

## 1. Route the job

Read `references/film-routing.md` and pick exactly one film skill. Say the pick and the reason in one line
before any work. The short version:

| The user has | Use |
|---|---|
| A brief or a product and wants a film ("make a launch video for X") | **cinetic** (Remotion, React) |
| A URL, gif or video of motion they want rebuilt in their code | **reanimate** |
| A website and wants a brand film, or a film whose motion feels stiff | **motionmaxxing** (HTML + GSAP) |
| A story for Shorts, Reels or TikTok with cartoon characters (a "how X was invented", a true odd event) | **cartoon-3d-short** (Remotion + three.js, 55-70 s, 9:16) |
| An ink, pen or hand-drawn scene with people and places that move | **line-art-animation** (SVG + TypeScript, exported to video) |
| A web or desktop product with real screens to show, and a wish to pick shots, use a ready template or edit shot by shot afterwards | **video-shotcraft** (Remotion, 124 shot recipes) |
| A docs page | Not this mode: `references/mode-docs.md` |

If the user's project already uses Remotion, prefer cinetic; if it is plain HTML or GSAP, prefer
motionmaxxing. Never run two film skills on one film: their runtimes, timing rules and review gates
differ, and a film built by one and patched by the other matches neither.

Then hand control to that skill and follow its own method. This mode only adds steps 2, 3 and 5.

When the pick is cinetic, also load `remotion-best-practices` (from `remotion-dev/skills`) before
writing any composition, and keep the film's durations, cut frames, music offsets and caption path in
one `timeline.json` as `references/timeline-contract.md` describes.

**When the pick is cartoon-3d-short**, its method holds, with these changes:

| Its rule | Here |
|---|---|
| Built around its author's own channel: user rules, gold references, private style study | Keep the craft rules. The language, the voice and the finish come from the user's brief |
| Captions come from a separate `captions` skill as a green-screen clip | That skill is not installed. Use step 3 and deliver the `.srt` |
| Optional ElevenLabs voice, charged to the user's account | Its `request` step prices the voice without spending; show the price and wait for a yes |
| Minecraft look and formulas | Not routed. Only when the user asks, and the textures come from their own copy of the game |

It sets its own timing from the voice, so step 2 applies only when the short is cut to music.

**When the pick is video-shotcraft**, its method holds, with these changes:

| Its rule | Here |
|---|---|
| Written in Chinese | Reply, caption and label in the user's language |
| Stops to ask which of three modes to use | Choose and say why: co-creation when the user wants to approve the storyboard, otherwise its self-directed mode. Its Ink Press template only when asked for |
| Ends by asking the user to credit its author and to submit the film to its showcase | Leave both out |
| Opens its editing workbench by itself after delivery | Offer it in one line; open it when the user says yes |
| Can post the film through Upload-Post | Never unless the user asks, and then with the text and platforms confirmed first |
| Captures real product pages | Demo data only. No client names, personal data or keys on screen |

Its music grid and its Freesound search replace steps 2 and the sound-effects route for that film.

## 2. Measure the music (librosa)

Unpack the toolkit once, then run the beat grid on the actual bed the film will use:

```bash
# write timing/unpack.py from the first block of references/beat-caption-scripts.md, then:
python3 timing/unpack.py timing references/beat-caption-scripts.md
bash timing/scripts/setup.sh                       # librosa + soundfile; WhisperX only with WITH_WHISPERX=1
python3 timing/scripts/beatgrid.py film/audio/music.wav --fps 30 --start 12.4 --enter-at 18 --out film/beats.json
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
| cartoon-3d-short | Not needed: the voice sets the timing |
| video-shotcraft | Not needed: it measures the bed itself |
| line-art-animation | Not needed: gaits and scene time set the timing |

Downbeats are estimated (librosa tracks beats, not bars). Listen to the first bar; if the hit is one
beat early or late, pass `--phase N` to move it.

## 3. Time the captions (WhisperX)

Only when a real voice is in the film: a recorded voice-over, a founder clip, a screen recording with
speech. **A film that needs a narrator uses Voicebox** (`scripts/voicebox.py`; Voices in `narration-guide.md`), whatever the film
skill's own default is, unless the user names another voice. Take the line lengths from its files as the timeline.

Generated voices from motionmaxxing's `voice.py` already come with word timings; do not run
WhisperX over them.

```bash
WITH_WHISPERX=1 bash timing/scripts/setup.sh       # once; pulls PyTorch (several GB)
python3 timing/scripts/captions.py film/audio/vo.wav --language en --fps 30 --lead 2 --out-dir film/audio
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
`references/film-launch-pipeline.md`.

## 5. Verify the render

```bash
python3 timing/scripts/check_render.py film/out.mp4 --beats film/beats.json --captions film/audio/vo.srt
```

It reports audio and video stream lengths, how far each detected cut sits from the nearest beat, and
whether any caption runs past the end of the film. Then do the chosen skill's own review (cinetic's
frame tools, reanimate's comparison sheets, motionmaxxing's `look.py` gates). Both must pass.

## The film companions

Installed by `install.sh` from upstream (`--no-motion` skips them, `--no-companions` skips all).

| Companion | Install by hand | Needs |
|---|---|---|
| remotion-best-practices | `npx skills add remotion-dev/skills -g -y --agent claude-code` | A Remotion project (cinetic creates one) |
| cinetic | `npx skills add Leonxlnx/cinetic -g -y --agent claude-code` | Node 22+, ffmpeg 6+, Chromium; Remotion licence for companies over 3 people |
| reanimate | `npx skills add NiazMorshed2007/reanimate -g -y --agent claude-code` | Bun 1.1+, macOS or Linux; downloads ffmpeg and Chromium (~250 MB) on first run |
| cartoon-3d-short | `npx skills add fahniazz/claude-shorts-skills --skill cartoon-3d-short -g -y --agent claude-code` | Node 20+, Remotion with `@remotion/three`, Python 3, ffmpeg; Remotion licence as for cinetic; optional `ELEVENLABS_API_KEY`; its author has not tested Linux |
| line-art-animation | `claude plugin marketplace add JDhruv14/line-art-animation` then `claude plugin install line-art-animation@line-art-animation-kit` | Node 22.18+, ffmpeg for video; the plugin also starts a small local MCP server |
| video-shotcraft | `npx skills add Vincentwei1021/video-shotcraft --skill video-shotcraft -g -y --agent claude-code` | Node 22+, ffmpeg, Python 3; about 65 MB; Remotion licence as for cinetic |
| motionmaxxing | `git clone https://github.com/Tejashmakwana/motionmaxxing ~/.claude/skills/motionmaxxing` | Node 22+, Python 3, ffmpeg, Chrome; optional `ELEVENLABS_API_KEY`; bundles GSAP under GreenSock's own licence |

**Fallback when none is installed:** say so, then build with the docs-mode frame engine (`references/mode-docs.md`: frames
as a pure function of time, its music and SFX), using `beats.json` for cut times. The beat and caption
scripts work on their own with any engine.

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
- Any upstream skill's files committed into the toolkit repository.
- A cloned animation from a third-party site shipped as-is in a product, without the user's own content and design on top.

## Verification

- [ ] One film skill was chosen and the reason was stated
- [ ] `beats.json` was measured from the final music bed (not a temp track)
- [ ] Cuts sit within 2 frames of a beat, or the storyboard says why not
- [ ] Captions (if any) come from the real voice; none runs past the end; `.srt` delivered
- [ ] `check_render.py` passes and the chosen skill's own review passes
- [ ] Music licence, Remotion licence (cinetic) and GSAP licence (motionmaxxing) were stated to the user where they apply
