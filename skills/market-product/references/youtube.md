# YouTube

Read when YouTube is a channel in the pack, or for `/market-product youtube`. The work is done by the
[youtube-agent](https://github.com/Jakeschincariol/youtube-agent-skill) plugin (MIT): eleven skills and six
small Python tools, no API key. It writes drafts and never publishes. Found via
[Ash and Claude's reel](https://www.facebook.com/reel/2491761331563989).

## Which skill, when

| Job | Skill | Where it fits | If the plugin is missing |
|---|---|---|---|
| Find what works in the niche | `yt-viral` | Step 2, recon | Collect at least 4 videos per channel; divide each video's views by that channel's median |
| Script a long video | `yt-script` | Step 4 | Five hooks, keep two; then turn, body, payoff, one ask, with the screen noted per beat |
| Title and thumbnail | `yt-package` | Step 5 | Ten titles, keep two; subject inside the first 40 characters; thumbnail up to three words, none repeated from the title |
| Description, tags, search | `yt-seo` | Step 5 | Name three searches it should win; use those words in the title and first two lines |
| The week | `yt-plan` | Step 6 | One main video, one cheap one, three Shorts cut from the main one, sized to the hours available |
| Comments | `yt-comment` | Step 7 | Sort into questions, corrections, praise, bait; draft the first three, skip bait |
| Why people leave | `yt-retention` | Step 8 | Read the Studio chart: loss in the first 30 seconds, then the steepest single drop |
| The whole channel | `yt-audit` | Step 8 | End with one fix, not a list |

Cutting footage, Shorts and chapters (`yt-edit`, `yt-shorts`, `yt-chapters`) belong to `make-video` edit mode.
For 15-second product reels stay with `reel-beat-sheet.md`; `yt-script` is for longer videos.

## `/market-product youtube` order

1. Profile and claims table (step 1), or reuse the saved ones.
2. `yt-viral` on three to five channels in the niche.
3. `yt-script`, with every claim checked against the table.
4. `yt-package`, then `yt-seo`.
5. Hand the approved script to `make-video`.
6. After a week of numbers: `yt-retention`, and one change for the next video.

## House rules

| Its behaviour | Here |
|---|---|
| Scores hooks and rewards numbers | The claims table wins. A number goes in only with its source |
| `hookscore.py` matches English words only | A hook in Malay always lands in its WEAK band. Ignore the score; judge Malay hooks by the hook row of `copy-scorecard.md` and read them aloud |
| Its author says the score hardly separates a creator's hits from misses | Use a low score to look again. Never quote a score as a forecast |
| Studies viral videos to rework them | Take the structure only. Never reuse another creator's title, wording, thumbnail or story, and link what was studied |
| Names the formula a viral title used | It describes the title, not why the video worked. Say so |
| Reads `~/.claude/youtube/voice.md` | One file per person. For a company channel, put the brand's voice in the project and say which was used |
| `retention.py` guesses the axis | Pass `--duration` with a percentage export. A video under about 100 seconds exported in seconds is misread as percentages; read that chart by hand |

## Before anything goes up

- **Do not mass-produce.** YouTube can remove monetisation from a whole channel for templated or repetitive
  videos: [channel monetisation policies](https://support.google.com/youtube/answer/1311392). Each video needs its
  own point, example or demonstration.
- **Disclose realistic AI content.** Realistic altered or synthetic footage and voices must be declared at
  upload: [disclosure rules](https://support.google.com/youtube/answer/14328491). Check both pages again before
  a campaign, because they change.
- A person uploads the video and posts each reply.
