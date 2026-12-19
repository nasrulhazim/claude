# Timeline Contract

One timeline per video. It is the only place a duration, a cut or a cue time is written. Picture,
music, narration, captions and the final check all read it.

## Where it lives

| Mode | Authored in | Generated from it | Read by |
|---|---|---|---|
| docs | `SPEC` in `scenes.js` (`d`, `k`, `cap`, `rail`, `reveal`, `lift`) | `timeline.json`, written by `capture.py --timeline` | `audio.py` (music and SFX), `narrate.py` (line room and overruns), `render.sh` |
| film, on Remotion | `timeline.json` beside the Remotion project (shape below) | Each scene's `from`, by adding up the durations | The root composition, the captions component, `check_render.py` |
| film, on motionmaxxing or reanimate | That skill's own storyboard or spec | Its own event list | Its own gates, plus `check_render.py` |
| series | Not applicable | — | — |

In docs mode never edit `timeline.json` by hand: change `SPEC`, then run `capture.py --timeline`
again so the audio matches the picture.

## Shape for a Remotion film

```json
{
  "fps": 30,
  "size": { "width": 1920, "height": 1080 },
  "music": { "file": "audio/music.wav", "startFrom": 12.4, "enterAt": 18, "bpm": 118, "offset": 7 },
  "voice": { "file": "audio/vo.wav", "language": "en" },
  "captions": "audio/vo.frames.json",
  "scenes": [
    { "id": "title", "durationInFrames": 135, "cutOnBeat": true },
    { "id": "problem", "durationInFrames": 210, "cutOnBeat": true }
  ]
}
```

| Key | Meaning |
|---|---|
| `fps`, `size` | Passed to the composition. Changing `size` to 1080 × 1920 gives the 9:16 cut; scene code reads the size and never hardcodes it |
| `music.startFrom` | Seconds into the music file where the film's music begins |
| `music.enterAt` | Film frame where the music comes in |
| `music.bpm`, `music.offset` | The numbers `beatgrid.py` printed for this bed, at these two settings |
| `captions` | The per-line frame table `captions.py` wrote |
| `scenes[].durationInFrames` | The only place a scene's length is written |
| `scenes[].cutOnBeat` | The scene's end snaps to the nearest beat frame in `beats.json` |

## Rules

1. A scene's start is never typed. It is the sum of the durations before it.
2. The film's total length is never typed. It is the sum of all durations.
3. When the music bed, `startFrom` or `enterAt` changes, run `beatgrid.py` again and copy its `bpm`
   and `offset`; a grid measured on another bed is wrong for this one.
4. When a scene's length changes, regenerate what depends on it (captions frame table, snapped cut
   frames) before rendering.
5. A component that needs a time asks the timeline for it. No literal frame numbers in scene code,
   apart from offsets inside the scene's own duration.
6. No timers, wall-clock reads or unseeded randomness anywhere: a frame depends only on its frame
   number, so the same timeline always renders the same film.

## Checking it

`check_render.py --beats beats.json --captions vo.srt` reports stream lengths, how far each detected
cut sits from the nearest beat, and any caption past the end. A cut more than 2 frames off a beat is
either a storyboard decision that is written down, or a number that was typed twice.
