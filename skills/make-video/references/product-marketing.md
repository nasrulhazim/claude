# Product marketing videos

A video that sells a product or shows a feature has three parts. Two are fixed for the product and
one is new every time. That is what makes ten videos look like one company made them.

| Part | Changes? | Length | Job |
|---|---|---|---|
| **Intro** | Fixed per product | 1.5 to 2.5 s | The logo arrives with one idea of its own, the name, one line |
| **Middle** | New every video | 12 to 24 s | One problem, one feature, shown working |
| **Outro** | Fixed, except one closing line | 3 to 5 s | Logo, closing line, address, who made it |
| **Music** | New from time to time | Whole film | Its lift lands on the product's first appearance |

Film mode builds it (`references/mode-film.md`); this page decides what goes in it.

## 1. Look for the product's own video skill

Before anything else, look for a skill named `<product>-video`, and for a finished intro and outro in
the project's `marketing/` or `video/` folder.

| Found | Do |
|---|---|
| A product video skill | Load it. Its intro, outro, look and facts win over this page |
| An intro and outro, no skill | Use them as they are, then write the skill (step 5) |
| Neither | Make the intro and outro first (step 2), then the video, then the skill |

Never redraw an intro or outro that exists. Never ship a product video without them unless the user
says so.

## 2. Make the intro and outro once

- **Build the intro from the logo's own shapes.** Find what the mark means and let that be the move: a
  shape that protects, a line that connects, a path that arrives. The shapes come from the brand's SVG,
  unchanged; only when each one arrives is new.
- **Keep it short.** People decide in the first seconds. The logo must be readable by one second.
- **Give it a way out.** One shape in the logo becomes the opening into the middle, so it is one move
  and not a cut.
- **Outro, top to bottom:** logo, closing line, web address, "Made by <company>", company site. The
  company's name comes from its own website or legal page, never from memory.
- No small print or "example data" line on screen unless the user or the law asks for it. Say it in
  the hand-over.
- Build them as components with their lengths in one file, and also export each as its own MP4 for
  editors who work outside the project.

## 3. Write the middle

| Beat | What the viewer sees | Share |
|---|---|---|
| Problem | An everyday moment in the customer's own words. Not the product yet | 15 % |
| Arrival | The product enters. The music lifts here | 10 % |
| Steps | Three to five real actions on real screens, one thing at a time | 60 % |
| Payoff | What the customer has now that they did not have before | 15 % |

- **One feature per video.** A second feature is a second video.
- **Headlines carry it without sound:** two short lines each, plain words, no jargon.
- Point at one thing at a time: one ring or one tap, then move on.
- Show real screens with made-up data. When the user sends a recording of their own account, copy its
  story and replace every name, photo, amount and place.
- Claim only what is live today. No invented customers, numbers or quotes.

**One language from the first frame to the last**, including the intro line and the outro. A tagline in
another language is the easiest mistake to miss; read every word on the contact sheet once for this.

## 4. Choose the music

- A different track from the product's last video. Keep a list of which video used which.
- Save each track under its own name, so an older film still renders with its own music.
- Use a licensed source and write down the licence. Measure where it lifts and line that up with the
  arrival.
- A product may choose one house track instead. Its own skill says so.

## 5. Write the product's skill

After the first video, save what was decided so the next one starts from it. Name it `<product>-video`.
Keep it with the user's own skills: it holds one company's details, so it does not go in a shared or
public toolkit.

| Section | Holds |
|---|---|
| Where things are | The project, the intro and outro, the worked example, finished videos |
| Fixed | Intro, outro, size, total length, language |
| The middle | Colours, type, how screens are shown, what never appears |
| Music | A new track each time or a house track; the list of tracks used |
| Screens | Where the demo data lives and how to capture it; what is private |
| Make a new one | The exact commands, in order |
| Facts | What may be claimed, words to use and avoid, how the product is sold today |
| Hand-over | Files, captions and where they are posted |

Write it so that someone who was not there can make the next video without asking.

## Check

- [ ] The product's own skill was looked for first
- [ ] Intro and outro are the product's standard ones, not redrawn
- [ ] One language on every frame
- [ ] One feature, and everything shown is live today
- [ ] No real customer or family details on any screen
- [ ] The track differs from the last video, or the product has a house track
- [ ] The product's skill exists and lists this video and its track
