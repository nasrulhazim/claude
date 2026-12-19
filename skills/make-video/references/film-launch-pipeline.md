# The 60-second launch film

The combined run the reel ends on: one product, one film, about a minute, every cut on the music and
every spoken word captioned. Steps marked with a skill name are that skill's own method; follow it,
do not shortcut it from here.

## 0. Inputs to collect first

| Input | Why | If missing |
|---|---|---|
| Product name, one real feature, the site URL | The film shows a real thing, not a category | Ask; never invent a feature and show it as real |
| Brand: logo SVG, colours, fonts | A redrawn logo is a fake logo | motionmaxxing captures it from the URL; otherwise `product-brand-kit` |
| Music bed the user may use | The beat grid is measured from it | Use the film skill's licensed source; never a track pulled from a video site |
| Voice: none, generated, or recorded | Decides whether WhisperX runs | Default to no voice: picture and music only |
| Length and aspect (16:9, 9:16, 1:1) | Sets beats per act | 60 s, 16:9, plus a 9:16 cut-down later |

## 1. Route (this skill)

Pick cinetic (brief → film, Remotion) or motionmaxxing (site → brand film, HTML + GSAP) with
`references/film-routing.md`. reanimate joins only when one beat should reproduce a specific motion from a
reference; it builds that one component, which the film skill then places.

## 2. Story and storyboard (film skill)

cinetic: story, beats, one world, carried transitions. motionmaxxing: one true thing, the idea, the
world, `STORYBOARD.md` with the beat table. Do not start building until the storyboard has, per beat,
its job, its length in frames and how it hands over to the next.

## 3. Lock the music, then measure it (this skill)

1. Choose the bed and the in point. Trim nothing yet.
2. `beatgrid.py bed.wav --start <in point s> --enter-at <frame> --fps 30 --out film/beats.json`
3. Round every beat length in the storyboard to whole beats or half beats (`frames_per_beat` from the
   output). A 60 s film at 120 BPM is 30 beats, about 7 bars: hook 2 bars, proof 3-4 bars, CTA 1 bar.
4. Mark the main hit on a downbeat, with the breath (bed drop) just before it.

## 4. Voice (optional)

| Voice | Do |
|---|---|
| Generated with motionmaxxing `voice.py vo` | Its `vo.words.json` already has word times; go to its `sync.mjs` |
| Recorded (founder, presenter, screen recording) | `captions.py vo.wav --language en --fps 30 --lead 2` |
| None | Skip; captions are not needed |

Speech lands on the picture, not on the beat: words drive type, the beat drives cuts and hits.

## 5. Build (film skill)

Build the hardest beat first, as both skills say. Feed in:
- cinetic: `const g = beats(BPM, OFFSET)` from step 3 (or the frames in `beats.json` when it warned of
  drift), `InkLine times={…}` from `vo.frames.json`.
- motionmaxxing: cut frames from `beats.json`; `vo.words.json` and `vo.lines.json` into `sync.mjs`.

## 6. Review (film skill), then gate (this skill)

1. The film skill's own review: cinetic's frame tools, motionmaxxing's `look.py` gates G0-G5 and
   `lint.mjs`. Fix in their order.
2. `check_render.py film/out.mp4 --beats film/beats.json --captions film/audio/vo.srt`
3. A person watches it once at full speed with sound. Neither script can tell if it is good.

## 7. Deliver

| File | Note |
|---|---|
| `out.mp4` (1080p) | The film |
| `out-9x16.mp4` | Recomposed, not cropped, when the film skill supports it |
| `vo.srt`, `vo.vtt` | Upload as a caption track; burn in only for the 9:16 social cut |
| Source project | Without render caches |
| A note | Music source and licence, Remotion or GSAP licence where it applies, anything fictional on screen |
