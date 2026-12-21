---
name: market-product
metadata:
  compatible_agents: [claude-code, codex-cli, gemini-cli, cursor, chatgpt, gemini]
  tags: [marketing, youtube, sales, positioning, competitor-research, short-video, copywriting, ads, lead-generation, campaign]
description: >
  Markets one product, course or event from a single call, in the same format every time: product
  profile, competitor recon, angle, three short-video scripts, scored copy, a small ads test, lead
  follow-up and a results review. Only shipped features and evidence that exists go in. Use this
  skill whenever the user asks to "market this product", "make a marketing plan for X", "campaign
  for X", "research our competitors' marketing", "write reel scripts", "short video script for our
  product", "score this copy", "plan a small ad test", "how do we get leads for X", "YouTube script", "title and thumbnail",
  "audit our YouTube channel", "buat skrip YouTube", "kenapa orang tak habis tonton video", "buat marketing
  untuk produk ni", "plan kempen produk", "buat skrip reel", "kaji marketing pesaing", "semak copy
  ni", "rancang iklan", or "macam mana nak dapat lead". Not for pricing or quotations
  (sales-planner), rendering the video (make-video) or a brand identity (product-brand-kit).
---

# Market Product

One skill, called once per product. It plays the roles of a small marketing team in a fixed order
(research, positioning, video, copy, ads, leads), so every product gets the same treatment and the
results can be compared. It writes plans and drafts; a person approves anything that is sent,
published or paid for.

## Command Reference

| Command | Description |
|---|---|
| `/market-product <product>` | Full run, steps 1 to 7 |
| `/market-product recon <product>` | Profile and competitor recon only |
| `/market-product reel <product>` | Angle and three scripts, reusing saved recon |
| `/market-product copy <product \| pasted text>` | Write copy, or score copy that is pasted in |
| `/market-product ads <product>` | Channels, calendar and paid test |
| `/market-product leads <product>` | Buying signals, first messages, follow-up |
| `/market-product youtube <product \| channel>` | YouTube only: niche study, long script, title and thumbnail, description, retention |
| `/market-product review <product>` | Step 8, once results are in |

## When to Use

- Launching, relaunching or running a campaign for a product, course or event.
- Scoring existing marketing copy, or finding what competitors are not saying.

**Not for:**
- Prices, margins or quotations: `sales-planner`, or `product-pricing-map` for what to charge for.
- Rendering the video: hand the script to `make-video`.
- A name, logo or brand: `product-brand-kit`.

## 1. Profile the product

Read what exists before asking anything: an earlier pack, `product-config.md`, the docs, the live
site, and **the marketing plan for the period**. A campaign that is already planned sets the goal,
audience, owner and month; fit the pack to it. Ask for what is still missing in one round.

Record: promise, buyer (who signs) and user (who feels the pain), three pains, price in local
currency, one goal for this run, brand rules, words to avoid, and two to five competitors, including
"do nothing". Mark pains as assumptions until real customers have said them.

Then build the claims table, which everything later must respect:

| Safe to say | Limit to respect | Evidence we can show |
|---|---|---|

- **The docs beat the homepage.** Check each claim on the detailed docs page; limits live there.
- **A feature is not proof.** "Restore drills are supported" is a feature. A completed drill with a
  date on screen is proof. Where a live system can be read, check whether the thing has really run.
- Roadmap, beta and untested features stay out.

## 2. Recon

Use public sources and link each finding. Read each competitor's home and pricing pages, then search
the Meta Ad Library and Google Ads Transparency Center.

| Competitor | What they say first | Entry price | Trial or free option | Proof shown |
|---|---|---|---|---|

- Write absence carefully: "not mentioned on the pages read", never "they don't have it".
- No ads found is a finding. Check that keyword results really belong to the competitor.
- If a price comes from a third party, say so and give the date it was checked.
- Where useful, study three to five short videos that did well in the niche: first second, how often
  the picture changes, proof shown, call to action. Borrow structure only.

End with **the gap**: one thing buyers need that none of the pages read says. List too what is *not*
unique about the product, so nobody claims it.

## 3. Angle

Write three: pain, promise, proof today, verdict. Recommend the one that fits the product's main
purpose, sits in the gap, and can be shown in a single sitting. On a full run carry on with the
recommendation and say so; on `reel`, let the user choose first. An angle without proof is kept on
hold, not published.

## 4. Short videos

Three scripts, portrait 9:16, 15 seconds by default, one per hook, following
`references/reel-beat-sheet.md`. Hand the approved script to `make-video`.

When YouTube is a channel, read `references/youtube.md` first: it adds a niche study to step 2, a long
script here, title and thumbnail to step 5, and the retention chart to step 8.

## 5. Copy

Caption, landing page top, three ads, one email, one WhatsApp or chat message. Score each with
`references/copy-scorecard.md` and show the scores. Below 8, rewrite. If only proof is missing, hold
the score down and list what to collect.

## 6. Channels and paid test

- Post all versions unpaid first. Put money only behind the one that brings the goal, not likes.
- Use a keyword call to action ("Comment LAB") only when the promised item exists and someone owns
  the replies.
- Keep the test small: audience, offer, daily spend, total cap, length, rule for stopping, rule for a
  second round. Say what the budget is too small to prove.
- Build ads paused. A person checks them and switches them on.
- Date the calendar backwards from the campaign month, starting with collecting the proof. Name an
  owner per row, marked as proposed until they agree.

## 7. Leads

Pick signals that happen in this buyer's world. Social activity suits founders and startups;
universities and government show intent through sessions attended, tenders and new appointments.
Start with people who already know the company.

For each signal: what prompted the message, one useful thing, one small ask. Follow up twice, then
stop. For a live tender, use only its official contact route. Contact people who gave their details
for this purpose, follow local privacy law (PDPA in Malaysia), and offer a way out.

## 8. Review

Fill in the scorecard in `references/pack-template.md`, find the weakest step, fix only that, and run
again. Add what was learned to the profile.

## Output

One document, or one folder with a file per step, using the order in `references/pack-template.md`.
Open with the summary: angle, best hook, next action with owner and date, proof still missing. If the
pack will be shared, leave out internal finance figures and raw system data.

## Companion: make-video, sales-planner, claude-seo, instagram-agent, youtube-agent

| Skill | Used for | If it's missing |
|---|---|---|
| `make-video` | Rendering an approved script | Deliver the shot table; any editor can follow it |
| `sales-planner` | Price and offer details | Take prices from the live pricing page and mark them |
| [claude-seo](https://github.com/AgriciDaniel/claude-seo) (MIT) | Steps 2 and 5: `/seo page`, `/seo technical`, `/seo geo` on our landing page; `/seo content-brief` for an article | Check title, description, one `h1`, indexability, speed and schema by hand |
| [instagram-agent](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT) | Steps 4 and 5 when Instagram is a channel: `ig-reel` hooks, `ig-caption` lint, `ig-carousel`, `ig-plan`; step 8: `ig-audit` | Use the beat sheet and the copy scorecard |
| [youtube-agent](https://github.com/Jakeschincariol/youtube-agent-skill) (MIT) | YouTube in steps 2 and 4 to 8, routed by `references/youtube.md` | The last column of that file's first table |

The three plugins are installed by `install.sh` (`--no-marketing` skips them). Rules that hold over them:

- The claims table and the copy scorecard win. A hook that scores well but has no proof stays on hold.
- Study other people's videos for structure only. Titles, wording and thumbnails are ours.
- Replies, comments and messages are drafts; a person reads and sends each one.
- `ig-human` removes stock AI phrasing. Its score is a local guess, so never promise that text
  "passes as human".
- Say what a full `/seo audit` will do first: it starts many agents. Paid data sources need a yes.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The homepage says it, so we can advertise it" | Homepages run ahead of the product. Read the docs page and its limits. |
| "We support it, so that's our proof" | Buyers believe what they can see. Record it working, with a date. |
| "No competitor does this" | You read a few pages. Say what those pages leave out. |
| "Many customers tell us…" | Name who, or cut the line. |
| "It got lots of likes" | Likes are not the goal. Count requests, calls and sales. |
| "Let's put the budget behind all three" | Split spend teaches nothing. Post first, then back one. |
| "Automate the channel and post daily" | YouTube can demonetise a whole channel for templated videos. Fewer, each with its own point. |
| "His reel worked because of the characters" | Those belong to someone else. Take the structure and invent the theme. |

## Red Flags

- A line a competitor could use without changing a word
- Every piece of copy scoring 9 or 10 with no recording, number or named reference behind it
- A keyword call to action with nothing ready to send
- A campaign date that ignores the year's marketing plan
- A count in the video that differs from the caption or the giveaway
- A title or hook that is another creator's with the nouns swapped
- Finance figures or customer names in a pack that will be shared

## Verification

- [ ] Every product claim traces to a docs page or a live check, with its limit
- [ ] Every competitor fact has a link, and absences are worded as "on the pages read"
- [ ] No invented customers, quotes, numbers, accreditation or partnerships
- [ ] Each script makes sense on mute and has one call to action
- [ ] Copy scores are shown, and pieces without proof are on hold
- [ ] The paid test has a cap, a stopping rule and a person who switches it on
- [ ] Dates match their weekdays and fit the period's marketing plan
- [ ] YouTube work passes "Before anything goes up" in `references/youtube.md`
- [ ] Missing proof is listed at the top

## Reference Files

| File | Contents |
|---|---|
| [references/reel-beat-sheet.md](references/reel-beat-sheet.md) | Timings for 15 and 60 to 75 second videos, craft rules, shot table. Read in step 4 |
| [references/copy-scorecard.md](references/copy-scorecard.md) | The 10-point score, automatic fails, how to handle missing proof. Read in step 5 |
| [references/youtube.md](references/youtube.md) | Which youtube-agent skill to use when, house rules, fallbacks, upload checks. Read when YouTube is a channel |
| [references/pack-template.md](references/pack-template.md) | Order of the finished pack, tables for each part, review scorecard. Read in steps 1 and 8 |
