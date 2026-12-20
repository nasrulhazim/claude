# Sound effects: real, found or made

Any mode that ends in an MP4 except docs, whose frame engine already makes its own sound from the
timeline. Music and voice come first; this file covers the effects on top of them.

The three sources come from [Thomas Smith's reel](https://www.facebook.com/reel/28813916061610901).

## Pick one route per film

| The user has | Route | What comes back |
|---|---|---|
| A film skill that brings its own sound (cinetic, motionmaxxing, cartoon-3d-short, video-shotcraft) and no complaint about it | Leave it alone | — |
| A finished MP4 and a folder of sounds, or a film whose effects sound synthetic | **real-sfx** | A new MP4, a separate WAV of the effects, a report of what went where |
| No sound library, and a real recording is wanted | **Openverse** for the files, then real-sfx or the film's own timeline to place them | Files plus a credits list |
| A sound nobody has recorded, or a matching set for an interface, a game or a film | **earshot** | Sound files computed on this machine |

Never run two mixers over one film. The second one doubles the hits of the first.

## How many

Two to five effects carry a film that music leads: the reveal, the logo, one key action. Most cuts get
none. A screen recording can take more, because each click and keystroke is something the viewer sees.

## Where each one sits

Cue times come from the timeline (`references/timeline-contract.md`), never typed a second time. Line up
the loudest moment of the sound with the frame, not the start of the file: a whoosh that peaks 0.3 s in
starts 0.3 s early. A riser ends on its hit.

## real-sfx

[Clipwing/skills](https://github.com/Clipwing/skills), folder `skills/real-sfx`; its README gives MIT for the
scripts and CC0 for the 78 interface sounds. Needs Python 3.9+ and ffmpeg; on macOS `ffmpeg-full`.

- **Read `~/.claude/skills/real-sfx/SKILL.md` by path.** Its header has an unquoted colon, so the skills CLI
  skips it and an assistant may not list it.
- It arrives with interface sounds only. Ask once where the user keeps their sound library; without one,
  fill the gaps from Openverse.
- Its `setup.py scan` looks through folders. Point it at the folder the user named, not the home folder.
- `listen_page.py --lan` opens the review page to everyone on the network. Leave `--lan` off unless asked.

## Openverse

A search API for openly licensed media, no key needed. Audio comes from Freesound, Wikimedia Commons
and others.

```bash
curl -sG "https://api.openverse.org/v1/audio/" \
  --data-urlencode "q=whoosh" --data-urlencode "category=sound_effect" \
  --data-urlencode "license=cc0,by" --data-urlencode "page_size=20"
```

| Rule | Why |
|---|---|
| Keep `license=cc0,by` | NC bars commercial films, ND bars editing, SA can bind the whole film |
| Open the item's `foreign_landing_url` and check the licence there before use | Openverse indexes other sites and can be out of date |
| Write title, creator, licence, source link and file name to `audio/CREDITS.md` as each file is saved | BY needs the credit wherever the film is published; rebuilding the list later is guesswork |
| Save the file into the project and play that | A remote URL can change or vanish between renders |
| 20 results a page, one request at a time, stop on a 429 | It is a shared free service; its reply headers show what is left |

## earshot

[Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) (MIT), by the author of cinetic. `install.sh` adds the skill; the
command itself is a Python 3.10+ package the user installs once:

```bash
uv tool install "earshot @ git+https://github.com/Leonxlnx/earshot"   # not the PyPI "earshot", another project
earshot make "a soft whoosh for a transition" -o audio/whoosh.wav
earshot make --set film -o audio/kit                                  # 17 effects as one family
```

- Read its first line: anything but `clean` is made again with another seed. `earshot makes no X` means
  the file is a stand-in; build it, find a recording, or leave the moment silent.
- Its listening commands need the `[listen]` extra and download about 1.1 GB of models. Say so first.
- `llm_critique` sends the audio to Google and needs a key. Off unless the user asks for it.
- The same repository ships `real-sound`, a ten-step soundtrack process. Not installed; offer it only for a film
  that needs a full score and mix.

## Fallback when none is installed

Search Openverse with `curl`, save the files, then place them with ffmpeg: one `adelay` per cue in
milliseconds from the timeline, `amix` with `normalize=0`, then `loudnorm` to -16 LUFS.

## Check

- [ ] One route used; no effect sounds twice
- [ ] Each effect's peak sits within 2 frames of its cue
- [ ] Voice stays clear over every effect; loudness measured on the final MP4
- [ ] `audio/CREDITS.md` covers every downloaded file, and BY credits reached the description
- [ ] A person listened. You cannot hear; report what was measured and name the moments to check
