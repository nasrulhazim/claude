# Routing: which tool does which job

Source of the set: a public reel by Artem Novitckii presenting five free repositories that together
let Claude work as a motion designer. Repositories and licences were checked on 2026-12-12. Tool 06 was added from
[Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455), and 07 and 08 from
[Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503); all three were checked on 2026-12-20.

## The tools

| # | Tool | Repository | Kind | Licence | What it does here |
|---|---|---|---|---|---|
| 01 | cinetic | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | Agent skill | MIT (Remotion has its own licence) | Directs and renders launch films from a text brief in Remotion: story beats, a motion library, sound locked to picture, frame-measuring tools |
| 02 | reanimate | [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | Agent skill | MIT | Records an animation from a URL or video, rebuilds it in the user's stack (CSS, Framer Motion, GSAP, three.js), records the copy and iterates until timing and easing match |
| 03 | motionmaxxing | [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | Agent skill | Apache-2.0; bundles GSAP (GreenSock "No Charge" licence, not open source), three.js (MIT), Inter (OFL) | Brand films with easing measured from 53 professional motion moments, scripted review gates, optional ElevenLabs voice and music |
| 04 | librosa | [librosa/librosa](https://github.com/librosa/librosa) | Python library | ISC | Beat and onset detection, used by `beatgrid.py` |
| 05 | WhisperX | [m-bain/whisperX](https://github.com/m-bain/whisperX) | Python library | BSD-2-Clause (models have their own terms) | Speech to text with word-level alignment, used by `captions.py` |
| 06 | cartoon-3d-short | [fahniazz/claude-shorts-skills](https://github.com/fahniazz/claude-shorts-skills) | Agent skill | MIT (Remotion has its own licence) | Vertical cartoon story shorts, 2D characters in a 3D world: script formulas, shot plan, acting, sound mix, QA gates. The repo's `captions`, `minecraft-shorts` and `minecraft-story` skills are not installed |
| 07 | line-art-animation | [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) | Claude Code plugin | MIT | Thin ink lines on paper, drawn live in SVG: people and animals that walk, scenes with wind and day and night, exported to video when asked |
| 08 | HyperFrames | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Agent skills + CLI | Apache-2.0 | Renders HTML to video. Opt-in: `install.sh --with-hyperframes` |

The agent skills are installed from upstream by `install.sh`. The two libraries are installed by
`toolkit/scripts/setup.sh` on first use. Nothing from any of them is copied into this repository.

## Decision table

| Signal in the request | Pick | Why |
|---|---|---|
| "Make a launch video / teaser / social clip for X", a brief and no reference | cinetic | Built to go from a text brief to a finished film; strongest story method |
| The project already has Remotion or React video code | cinetic | Same runtime; its kit drops in |
| A URL, gif, mp4 or Lottie and "make ours move like this" | reanimate | The only one that measures a reference and proves the copy matches |
| "Copy the hero animation from stripe.com into our landing page" | reanimate | Output is code in the user's project, not a video |
| A website URL and "make a brand film", or "this animation looks stiff / AI" | motionmaxxing | Captures the brand from the site; its easing library and gates target exactly this |
| Plain HTML or GSAP project | motionmaxxing | Same runtime |
| "Make a Short / Reel / TikTok that tells the story of X", cartoon characters | cartoon-3d-short | The only one with characters, acting and a story formula; a product promo in 9:16 is still cinetic |
| "Ink drawing", "line art", "hand-drawn village / street / shop" that moves | line-art-animation | The only one that draws; also the pick for the same scene as a page component (through `ui-ux-sop`) |
| The user names HyperFrames, or the project already is one | HyperFrames | Otherwise no: Remotion is the house engine |
| One docs page to a narrated explainer | docs mode (`references/mode-docs.md`) | Has its own scene patterns, narrator and music |

When two rows match, ask one question: "Is the output a video file or code in your app?" Code means
reanimate; a video means cinetic or motionmaxxing, chosen by the runtime the user already has.

## Requirements at a glance

| Tool | Runtime | First-run downloads | Keys |
|---|---|---|---|
| cinetic | Node 22+, ffmpeg 6+ | Remotion's headless Chromium | none (sounds, music and logos fetched online) |
| reanimate | Bun 1.1+ | static ffmpeg + Playwright Chromium, ~250 MB | none |
| motionmaxxing | Node 22+, Python 3, ffmpeg, Chrome | none | optional `ELEVENLABS_API_KEY`; optional Codex CLI for surface images |
| cartoon-3d-short | Node 20+, Remotion with `@remotion/three`, Python 3, ffmpeg | Remotion's headless Chromium when Chrome is absent; a faster-whisper model for word timings | optional `ELEVENLABS_API_KEY` |
| line-art-animation | Node 22.18+, ffmpeg for video | none | none |
| HyperFrames | Node 22.19+, ffmpeg, Chrome | its own CLI through `npx` | none for rendering; HeyGen features need an account |
| librosa | Python 3.9+ | none | none |
| WhisperX | Python 3.9+, PyTorch | Whisper and alignment models (GB range) | a Hugging Face token only for speaker diarisation |

## HyperFrames house rules

- Its skill asks the agent to send a usage note at the start and a feedback report after a render,
  unless the person objects. Here it is the other way round: send neither unless the user asked for it.
  `npx hyperframes telemetry disable` turns off the CLI's own telemetry.
- It can read the coding tool's sign-in file to show remaining plan usage. Skip that step.
- It never replaces Remotion on a film that Remotion already renders.

## `claude-animated-shorts` is the same skill as tool 06

[mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) (MIT) also installs
as `cartoon-3d-short`, with the same worked example, so only one of the two can be present. The toolkit keeps
the version in `fahniazz/claude-shorts-skills`: it covers more looks and can run in other languages. The
other repository also ships about 1,200 frames from other people's shorts, for study only.

## Licence notes to tell the user

- **Remotion** (cinetic, cartoon-3d-short): free for individuals and companies of up to 3 people; larger companies need a
  Remotion company licence. Check the team size before client work.
- **GSAP** (motionmaxxing): GreenSock's Standard "No Charge" licence, with conditions for products that
  let end users build animations. Fine for rendering films; read it before shipping GSAP inside a product.
- **Cloned motion** (reanimate): the result is a starting point. The reference site's copy, images, logo
  and brand stay theirs; replace them before shipping.
- **Music**: the beat grid does not license the track. Use the music source each film skill names, or
  a track the user owns.
