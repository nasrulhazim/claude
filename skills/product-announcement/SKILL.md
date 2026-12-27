---
name: product-announcement
metadata:
  compatible_agents: [claude-code, codex-cli, gemini-cli, cursor, chatgpt, gemini]
  tags: [release, announcement, banner, whatsapp, email, changelog, product-marketing]
description: >
  Tells users about a feature once it has shipped, in the same format every time: one banner made from
  the product's real screens, one chat message ready to paste into the user group, one short email and,
  where the product has them, a changelog entry and an in-app notice. Checks first that users can really
  get the feature, writes only what shipped, and sends nothing without a yes. Use this skill whenever a
  user-facing feature or release is finished, and whenever the user asks to "announce this feature",
  "write the release announcement", "make a banner for this release", "tell our users", "WhatsApp message
  for the group", "email our users about the update", "what's new post", "buat announcement", "buat
  banner", "ayat untuk group WhatsApp", "hebahkan feature baru", "bagitahu user", or "email user pasal
  update ni". Not for campaigns, ads or lead generation (market-product), developer release notes
  (project-docs) or video (make-video).
---

# Product Announcement

A feature nobody hears about might as well not exist. This skill is the last step of building one: it
turns what just shipped into a banner, a chat message and an email that say the same thing, and holds
them until users can actually get it.

## Command Reference

| Command | Description |
|---|---|
| `/product-announcement <feature \| version>` | Full pack: banner, chat message, email |
| `/product-announcement banner <version>` | Banner only |
| `/product-announcement message <version>` | Chat message only |
| `/product-announcement email <version>` | Email draft only |
| `/product-announcement send <version>` | Check it is live, show who gets what, ask, then send |

## When to Use

- Every time something a user can see, tap or notice has shipped. Prepare the pack without being asked.
- Several small changes in one release: one announcement, led by the change users will care about most.

**Skip it** for refactors, internal tools, dependency updates and fixes nobody noticed. Say so in one line.

**Not for:** campaigns, ads and leads (`market-product`); developer release notes (`project-docs`); video
(`make-video`); a new brand (`product-brand-kit`).

## 1. List what really shipped

Read the merged changes since the last announced release, not the plan. Keep what a user can see and
write each as a benefit in plain words: "See your distance for the whole year", not "Added a reporting
module". Pick **one** lead. Everything else is a short line or left out.

Note who gets it (everyone, one plan, one platform) and how to reach it: the exact names on the buttons.

## 2. Check that users can get it

| Shipped as | Live when |
|---|---|
| Web app | The production release holds the change and the page answers |
| Mobile app | The **public** store page shows the version. Uploaded or in review is not live |
| Package or CLI | The registry serves the version |

Not live yet: prepare everything, mark it **hold**, and say what it is waiting for. An announcement that
sends people to an update they cannot find costs trust.

## 3. Banner

Follow `references/banner.md`: portrait 1080×1350, real screens, one headline, at most three steps, one
action. Reuse the previous banner's file so every release looks like the same product. Look at the
finished picture before handing it over.

## 4. Chat message

Follow `references/message-templates.md`. Under 500 characters, in the language the group speaks, with
the chat app's own formatting. Give it as raw text in a code block, **first and alone**, so it can be
copied in one go.

## 5. Email

Subject, two or three short paragraphs, one button, from the same file. Use the product's own mail
template and mailer, never a new design. Leave out people who opted out, and send a second time to nobody.

## 6. Ask, then send

Show the recipients count, the subject and the date, and wait for a clear yes. A yes to "make the
announcement" is not a yes to send it. A person posts in the group unless they asked for that to be done
too. After sending, report the number from the sending tool, not an estimate.

## Output

| File | Where |
|---|---|
| Banner source and picture | The project's marketing folder, named by version |
| Message and email text | Beside the banner, named by version |
| Status | Ready, or on hold and why; sent to how many and when |

## Companion: ui-ux-sop, product-brand-kit

`ui-ux-sop` settles design questions on the banner and `product-brand-kit` supplies logo and colours. If
either is missing, take both from `DESIGN.md` or the live product. Never invent a logo.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "It's uploaded, so announce it" | Store review can take days. Check the public page. |
| "List all nine changes" | People remember one. Lead with it. |
| "Draw a nicer screen for the banner" | They will look for that screen and not find it. Use the real one. |
| "Use the owner's account for the screenshot" | That is a person's data. Use sample data and say so. |
| "They said make it, so I'll send it" | Making is private, sending is not. Ask with the number in front of them. |
| "It's a small feature, skip it" | If a user can see it, one line in the group is enough. Skip only what nobody can see. |

## Red Flags

- A version on the banner that the public store page does not show
- The message arriving after a long explanation instead of first
- Technical words: endpoint, module, validation, sync job
- A promised date for something still in review or not built
- Banner, message and email naming different buttons or benefits
- Real names, plates, addresses or amounts in a screenshot

## Verification

- [ ] Every line traces to a merged change that is live, or the pack is marked on hold
- [ ] One lead benefit, the same in the banner, message and email
- [ ] Button and screen names match the product exactly
- [ ] Banner looked at in full; screens are real, with sample data marked as sample
- [ ] Message is under 500 characters and pastes cleanly
- [ ] Nothing sent without a yes that saw the recipients count
- [ ] Sent count, date and files recorded

## Reference Files

| File | Contents |
|---|---|
| [references/banner.md](references/banner.md) | Layout, screenshots, rendering and the look-over. Read in step 3 |
| [references/message-templates.md](references/message-templates.md) | Chat message and email in English and Malay, with a filled example. Read in steps 4 and 5 |
