# Mode: edit

Footage or audio the user already has: cut, join, reframe, change speed, remove silence, add
captions or an overlay, fix loudness, repair a shaky or dark clip, export for a platform. The work is
done by [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) (MIT), which runs local FFmpeg
through checked Python scripts. No cloud and no API key.

**Not for this mode:** building a film from a brief (`references/mode-film.md`) or generating footage.

| Step command | What it does |
|---|---|
| `/make-video edit <file> <what to change>` | The whole run |
| `/make-video check <mp4>` | The gate on the finished file |

## Steps

1. **Keep the original.** Write a new file next to it. Overwrite only when the user asked for that.
2. **Ask only what changes the result.** A cut, resize or sound fix is one call to one script. For a
   delivery, settle the platform, the length and the crop in one question.
3. **Hand over to `ffmpeg-skill`** and follow its routing table and its own checks.
4. **Look at the picture** after a crop, caption, colour or overlay change: one contact sheet. A
   cut or a loudness fix does not need one.
5. **Deliver** the file, what changed, and any warning its check reported.

**Adding or replacing sound effects** on finished footage: follow `references/sound-effects.md`.

## Talking footage: cut plan, Shorts, chapters

For a recording of someone speaking, plan from the transcript before cutting. These three come from the
[youtube-agent](https://github.com/Jakeschincariol/youtube-agent-skill) plugin (MIT); they print a plan and never
touch the file.

| Want | Skill | Then | Without the plugin |
|---|---|---|---|
| Dead air, filler and repeated takes out | `yt-edit` | The user approves the cut list; `ffmpeg-skill` applies it | Let `ffmpeg-skill` remove silence; mark retakes by reading the transcript |
| Shorts from a long video | `yt-shorts` | The user picks from five; cut and reframe to 9:16 | Pick 20 to 55 second spans that open on a full thought and end on a line |
| Chapters for the description | `yt-chapters` | Rename every line; its titles are only topic words | First entry 0:00, at least three, each 10 seconds or longer |

- Use one silence remover per file: `yt-edit`'s list or `ffmpeg-skill`'s own, not both.
- Cut first, then transcribe the finished file for captions and chapters, so the times match.
- `yt-edit` knows English fillers only. For Malay or mixed speech, find "aa", "macam", "kan" by reading the
  transcript, and keep them where they carry meaning.
- Look at the picture before cutting a silence. A quiet screen demo is not dead air.

## House rules

| Its behaviour | Here |
|---|---|
| Adds captions from a transcription | Malay and mixed Malay-English are read by a person before delivery. Never fill a gap with invented speech |
| Removes silence and filler | Never remove words that change what a speaker said. Show the cut list for interviews and testimonials |
| Exports to its own caption look | Brand fonts and colours come from step 2 of `SKILL.md` |

A film made in another mode keeps its `timeline.json`: change the timeline and render again. Use this
mode on such a film only for a delivery export, such as a 9:16 crop or a loudness pass.

## Install

```bash
claude plugin marketplace add kajisho5/ffmpeg-skill
claude plugin install ffmpeg-skill@ffmpeg-skill
```

It is a plugin because its scripts sit outside the skill folder. `install.sh` installs it with the
motion skills (`--no-motion` skips it).

**Fallback when it is missing:** say so, then run `ffprobe` and `ffmpeg` directly: stream copy when no
re-encode is needed, a new output file every time, and `loudnorm` for loudness.

## Verification

- [ ] The original file is unchanged, unless the user asked to replace it
- [ ] Length, size, frame rate and loudness were read from the output, not assumed
- [ ] The cut list was approved before cutting speech, and chapters were made from the finished file
- [ ] A contact sheet was viewed after any change to the picture
- [ ] Captions match the speech; a person has read the ones that are not in English
