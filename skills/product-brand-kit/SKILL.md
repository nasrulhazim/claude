---
name: product-brand-kit
metadata:
  compatible_agents: [claude-code]
  tags: [branding, naming, logo, rebrand, logo-workshop, black-and-white, wordmark, golden-ratio, design-system, landing-page, photography, marketing, print, social-media, export, whatsapp, mockup, merchandise, apparel, packaging]
description: >
  Takes a scoped product from name to launch-ready identity and launch material in one run: naming
  options that keep an internal code name apart from the public brand, a logo process that gives
  the mark a story and judges shape before colour (a noun-list workshop with the client, 50–100
  rough thumbnails, a shortlist of 15 tested in black and white with no colour or text, three
  client-picked directions built as small systems with a "would you wear this cap?" test, and a
  diagnosis of the old logo for a rebrand), constructed on the golden ratio (golden rectangle outer shape, φ-stepped
  proportions, φ lockup, clear space and icon padding) with the wordmark built from real font outlines
  (never SVG text) and checked for legibility (compound names fixed with a letterform or case
  change instead of a space, proven by a one-second read test), a
  brand kit with contrast-checked light and dark colour tokens, type, a brand book and
  product-specific components, domain advice that avoids paying for premium exact matches before
  revenue, a licensed and art-directed photo set from Unsplash, Pexels, Openverse or the user's own
  shoots with a credits file, a marketing landing page with no invented claims, a production check (full, simplified and micro
  marks, knockout and stacked variants, colour spec, minimum-detail tests for embroidery, pad print,
  engraving, deboss, screen print and icons), a mockup studio showing the logo on apparel, print,
  merchandise, packaging and the product on laptop, tablet and phone (real product photos when reachable), a logo export pack
  in every size and format (SVG, transparent PNGs, app icons, favicon.ico, Open Graph image,
  circle-safe WhatsApp/social avatars), and a marketing kit covering digital material (message
  house, social post set, captions, carousel, video script, email, WhatsApp broadcast, blog,
  press release, ads, deck) and print material (flyer, poster, roll-up banner, bunting, booth
  backdrop, brochure, stickers, merchandise) with bleed, QR and UTM rules. Use this skill whenever
  the user asks to "name this product", "design the logo and brand kit", "make a landing page",
  "find photos for the landing page", "which domain should I buy", "export the logo in all sizes",
  "logo for the WhatsApp group", "use the golden ratio for the logo", "run a logo workshop with the client", "rebrand this logo",
  "our logo is hard to read", "give the logo a story", "black and white logo test", "fix the wordmark so it reads right", "is the logo ready for print and embroidery",
  "show the logo on t-shirts, mugs, packaging and the app", "create marketing materials", "social media posts for the launch",
  "design a flyer / bunting / roll-up banner", "cadangkan nama produk", "reka logo dan brand kit", "guna nisbah emas untuk logo",
  "bengkel logo dengan client", "rebrand logo ni", "logo lama susah baca", "logo takde cerita",
  "senarai kata nama untuk logo", "uji logo hitam putih", "bagi client pilih 3 hala tuju",
  "buat landing page", "cari gambar untuk landing page", "domain mana patut beli", "bagi logo semua
  saiz", "logo boleh print dan sulam tak", "buat mockup baju, mug, kotak dan app", "buat bahan marketing", "buat post media sosial", or "reka flyer dan bunting". Runs after
  product-blueprint; use svg-logo-system or logo-designer to explore many logo concepts first, and
  business-card for name cards.
---

# Product Brand Kit

Goes from "this product needs a name" to a logo, a brand book, a photo set, a landing page, a zip
of every logo file, and the launch material the team will ask for in the first month, online and in
print. Each step builds on the ones before it, so run them in order unless the user asks for a
single piece.

## Command Reference

| Command | Description |
|---|---|
| `/brand name` | Naming options: code name vs public brand, with one pick |
| `/brand logo` | Full logo step: nouns → thumbnails → B&W shortlist → 3 directions → golden-ratio construction → wordmark legibility |
| `/brand diagnose` | Rebrand only: score the current logo on legibility, complexity and story |
| `/brand nouns` | Run or prepare the noun-list session with the client and the combination matrix |
| `/brand shortlist` | 50–100 thumbnails, then 15 redrawn in black and white and put through the B&W tests |
| `/brand directions` | Build the client's 3 picks as systems with a cap mockup and the wear test |
| `/brand wordmark` | Legibility pass on the name lockup with the one-second read test |
| `/brand kit` | Colour and type tokens, brand book, components, cover |
| `/brand domain` | Domain recommendation and the migration plan for moving domains later |
| `/brand photos` | Art-directed, licensed photo set per slot, with a credits file |
| `/brand landing` | Marketing landing page using the kit and photo set |
| `/brand production` | Mark levels, knockout and stacked variants, colour spec, size tests by medium, vendor pack |
| `/brand mockups` | Mockup studio: apparel, print, merchandise, packaging and digital (laptop, tablet, phone) |
| `/brand export` | Every logo size and format, zipped, with the WhatsApp/social avatar called out |
| `/brand marketing` | Message house, then digital and print marketing pieces and a launch calendar |

---

## When to Use

- A product is scoped (often by `product-blueprint`) and needs a public identity
- The user has a name and wants a logo, brand kit, landing page or photos built on it
- A rebrand, or a logo the client must help choose: the old mark is hard to read, too complex to
  reproduce, or has no story
- The team needs logo files or launch material now: a WhatsApp group icon, social posts, a flyer, a bunting for an event

**Do not** use this skill:
- to explore 25 logo concepts (use `svg-logo-system` or `logo-designer`)
- for name cards (use `business-card`)
- for pricing, quotations and revenue planning (use `sales-planner`)

---

## Step 1: Name

1. Separate two names:
   - **internal code name**: the product-family prefix plus one word, lowercase (e.g. `g8market`)
   - **public brand**: doesn't need the family prefix; endorsed as "<Brand> · part of <family>"
2. Offer about 10 options in a table: name · meaning · feel · fit. Mix family-prefixed, English
   standalone and local-language standalone names (`references/naming-patterns.md`).
3. Give one pick with a one-line reason. Flag a real connotation risk once (a negative meaning, a
   collision). If the user picks it anyway, go with their choice.

## Step 2: Logo

The mark is chosen before it is constructed. Steps 2a–2e pick the idea with the client, 2f builds
it on the golden ratio, 2g makes the name read right. Write every gate's outcome to
`brand/<product>/logo/decisions.md`: what was kept, what was cut, why, and who decided.

| Step | Do | Gate |
|---|---|---|
| 2a. Diagnose | Rebrand only. Score the current logo 1–5 on legibility, complexity and story; quote what the client says is wrong (`references/logo-diagnosis.md`) | Each weak score names the step that fixes it |
| 2b. Nouns | With the client, list 20–40 **concrete** nouns the brand owns (product, origin, people, ritual, feeling made visible, tools), circle the strongest, combine them into ideas with a one-line story each (`references/noun-workshop.md`) | ≥ 20 nouns in ≥ 4 categories; ≥ 15 combinations, each with a story line |
| 2c. Thumbnails | 50–100 rough black-on-white thumbnails, one idea each, no colour, no type (`references/black-and-white-tests.md`) | ≥ 10 combinations covered, none above 20% of the sheet |
| 2d. B&W shortlist | Pick 15, redraw clean in one colour with no text, test at 512/32/16 px, reversed, silhouette and stamp | A mark that fails in black and white is cut. Nothing goes forward on its colour |
| 2e. Directions | The client picks 3. Build each as a system: primary, horizontal and stacked lockups, icon, pattern, cap mockup on a real photo. Ask "would you wear this cap?" (`references/logo-directions.md`) | All parts present; wear-test answer recorded verbatim; the 3 differ in idea, not colour |
| 2f. Construct | Build the chosen direction on the golden ratio (below) and read its negative space: keep a shape the overlaps form by themselves when it adds to the story | The story fits in two sentences using nouns from 2b |
| 2g. Wordmark | Read the name lockup cold. Fix a compound name read as one word with a case change, a marked letter, weight or colour, never an added space (`references/wordmark-legibility.md`) | One-second read test: ≥ 4 of 5 new readers say the name the way the client does |

Who decides: the client owns the nouns (2b), the 3 directions (2e) and the final pick after the
wear test; the designer owns the shortlist (2d) and the wordmark fix, proven by the read test.
Show the client nothing in colour before 2e.

**No client session** (internal product, the team just needs a mark): still write the noun list
from the product's docs and requirements, then compress 2c–2e to the 15 B&W tests and 3
directions presented to the user. Never skip 2d.

### 2f. Construct

1. Make one element stand for something true about the product (from the 2b story). Example:
   four shutter blades for four publishing platforms.
2. Construct the mark on the golden ratio (`references/golden-ratio-construction.md`):
   - **outer shape**: a square or a 1:φ golden rectangle
   - **proportions**: every radius, bar height and width-to-gap step comes from one φ scale
   - **lockup**: wordmark ink height = mark height ÷ φ, gap = mark height ÷ φ³
   - **clear space** = mark height ÷ φ²; **app icon** mark = tile ÷ φ
   Derive each dimension from φ in code, never by eye, and keep the ratio report.
3. Build the wordmark from real glyph outlines and generate the mark's geometry in code
   (`references/logo-build-pipeline.md`). Never ship `<text>` in a logo SVG. It falls back to
   whatever font the viewer has.
4. Produce the variants (`references/production-readiness.md`):
   - mark at three levels: **full** (48 px+), **simplified** (24–47 px, embroidery, deboss), **micro** (favicon)
   - wordmark lockup and **stacked** lockup: colour, reversed, mono-ink, mono-paper
   - mono variants as true **knockouts** (holes, not white ink)
   - app icon: dark tile and light tile, mark raised by tile ÷ φ⁸ for the optical centre
5. Render the construction drawing (golden rectangle and the mark's guides over a ghosted mark)
   and a contact sheet on light, dark and at 16–28 px. Look once. Fix strokes that poke out,
   blades that vanish and colour-on-colour clashes.
6. Present several concepts side by side when the user asks for options: one board per concept with
   the colour and reversed lockups, the construction drawing, the app icon at 112/32/16 px, and
   meaning · why it fits · watch out.

Output for the whole logo step:

```
brand/<product>/logo/
├── diagnosis.md         # 2a, rebrand only
├── nouns.md             # 2b
├── thumbnails/          # 2c + sheet.html
├── shortlist/           # 2d, 15 B&W SVGs + bw-tests.html
├── directions/a|b|c/    # 2e, board.html per direction
├── construction/        # 2f, ratio report, construction drawing, contact sheet
├── wordmark/            # 2g, before/after + read-test.md
└── decisions.md
```

## Step 3: Brand Kit

1. Tokens: brand fill + `on-brand` text, a dark brand block + its text, ground, surface, sunk,
   line, line-strong, ink, ink-muted, focus, and four status colours. Light theme plus a dark theme
   named for the metaphor. Carry the prototype's colours over when one exists.
2. Contrast-check every text pair in both themes with a script: 4.5:1 for text, 3:1 for control
   borders and focus rings. Change any shade that fails.
3. Type: a display face, a text face and a data face, with real font files (fontsource).
4. Brand book and 2–3 product-specific components (`references/brand-book-outline.md`). The brand
   book includes a **photography** section: light, subjects, setting, people, palette fit, what to avoid.
5. Output:
   - **Design System artifact type available**: create the kit from it, uploading the logos as assets.
   - **Otherwise**: write `brand/<product>/` with `tokens.json`, `README.md`, `fonts/`, `logos/`.

## Step 4: Domain

- Advise against premium exact-match domains before revenue. Offer prefix/suffix patterns
  (`get-`, `use-`, `try-`, `-hq`, `-app`) on the local ccTLD and `.app`, with typical prices
  marked unverified.
- If the user already owns a company domain, a launch subdomain (`<brand>.<company-domain>`) is a
  valid first step. Record the domain rules in the brand book, including the migration hygiene in
  `references/naming-patterns.md`.

## Step 5: Photos

Follow `references/photo-sourcing.md`:

1. Write the art-direction brief from the brand book's photography section.
2. List the slots the landing page and marketing pieces need, with ratio and minimum size.
3. Search licensed sources in order: the user's own shoots, Unsplash, Pexels, Pixabay, Openverse,
   Wikimedia Commons. Pick one photo per slot.
4. Get the files by whichever route the environment allows:
   - **Download** via the API when the network allows it
   - **Network blocked**: give the user a shortlist with links and credits, and ask them to allowlist the photo domains or attach the files
   - **Inside an artifact**: upload each photo as an asset, because external image URLs are blocked
5. Write `photos/CREDITS.md`. Never use photos of real, identifiable people as fake customers.

## Step 6: Landing Page

Build it from the kit's tokens, logo and photo set (`references/landing-page-sections.md`).

- **Design artifact type available**: create the page on a fluid page artboard.
- **Otherwise**: write `brand/<product>/landing/index.html`.

Replace any claim the user hasn't confirmed (prices, hosting region, offers, dates, features outside
the requirements) with a `[PLACEHOLDER]`, and list those placeholders in the reply. Put the photo
credit line in the footer.

## Step 7: Production Readiness

Follow `references/production-readiness.md`:

1. Every mark function returns its features (smallest stroke, gap, tooth, counter). Run the size
   test for each medium: favicon, app icons, embroidery (cap, left chest), pad print, laser
   engraving, deboss, screen print. Fix failures in the geometry of the right mark level, never by
   lowering the threshold, and re-run the table.
2. Check contrast on both grounds: text 4.5:1, graphic parts 3:1, ink vs accent told apart by
   lightness. Shift lightness, keep hue, when a colour fails, and tell the user which colours changed.
3. Run the perception tests once: squint (blur), greyscale, one colour, reversal, small size.
4. Write the colour spec (HEX, CMYK start, Pantone and thread left to physical guides), the
   placement guide and the vendor pack list.

## Step 8: Mockup Studio

Follow `references/mockup-studio.md`: one page with a concept switcher and tabs for **Production
check, Apparel, Print, Merchandise and Digital**.

- **Apparel:** tees (light and dark), polo left chest, cap, lanyard and ID card
- **Print:** name card with foil back, A5 flyer, roll-up, feather flag, stickers
- **Merchandise:** packaging box, mug, tote, notebook, pen, tumbler
- **Digital:** laptop and tablet showing the web app, phone showing the mobile app (realistic
  screens with sample data, not grey boxes); in drawn mode also favicon, home-screen icon, splash
  and laptop lid

Use real blank product photos when the environment can fetch them (photo mode); otherwise build
the SVG items and say so. Position every logo by `references/logo-placement.md`: pick front-facing
photos, measure reference points (centre front, 2nd button, crown seam, card corners), place at
the standard position and real size, and add a zoomed inset for small placements such as the left chest. Each card names the technique, variant and real size, with its size-test
result. Render each tab once and fix what spills or clips before publishing.

## Step 9: Export Pack

Render every file in `references/export-matrix.md`, zip it with a README, and send the files. Name the
exact file to use for the most urgent need first, e.g. "use `<brand>-avatar-dark-640.jpg` for the
WhatsApp group icon".

## Step 10: Marketing Kit

Follow `references/marketing-kit.md`:

1. Write the **message house** first: tagline, one-liner, three pillars with proof points from the
   requirements, audiences, CTA, words to use and avoid. Write it in EN and BM when the market is local.
2. Ask which pieces the user needs now. With nobody to ask, default to:
   - **digital**: launch social set, captions per platform, WhatsApp broadcast, announcement email, launch article
   - **print**: A5 flyer and an 850×2000 mm roll-up banner
3. Build the digital pieces at exact pixel sizes and the print pieces at their final size in mm, with
   bleed and a safe area. All of them use the kit, the logo masters and the photo set.
4. QR codes point to a redirect path you control, with a UTM tag per piece.
5. Finish with a two-week launch calendar: week · channel · piece · owner · status.

Output:
- **claude.ai**: Design artboards for visual pieces, Slides for decks, Docs for articles and press releases.
- **Claude Code**: `brand/<product>/marketing/{digital,print}/`, with PNGs and PDFs rendered by Playwright, plus `copy.md`.

---

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "We already know the idea, skip the noun list" | Then the story is the designer's, not the client's. The list takes 30 minutes and is what the client will repeat when they present the logo. |
| "Ten good sketches are enough" | The first ten are the obvious ones every competitor already has. Volume is how you get past them. |
| "It looks much better in the brand colour" | Colour hides weak shape. Embroidery, deboss, a one-colour stamp and a favicon all strip it away. Judge in black and white first. |
| "One direction in three colourways gives them choice" | That is one direction. The three must differ in idea and silhouette. |
| "The client likes it on screen, so it's approved" | "Would you wear this cap?" makes them imagine owning it in public. A brand the owner won't wear won't be defended. |
| "Just add a space between the words" | It changes the registered name and the domain story. Fix how the eye splits the word, not the spelling. |
| "I can read the wordmark fine" | You've read it 200 times. Test it on five people who haven't. |
| "The proportions look balanced, no need for φ" | "Looks balanced" can't be checked or repeated. Derive the box, radii, bar steps, lockup and padding from φ and keep the ratio report, so the next revision lands on the same grid. |
| "It looks fine on screen, it'll print fine" | Embroidery, pad print and favicons each have a minimum detail size. Measure the smallest feature at the real size; a 0.9 px gap or a 0.6 mm tooth fills in. |
| "White ink on the dark tee is the same as a knockout" | It isn't: white ink adds a screen, cracks and covers the fabric. Knockouts let the garment show through. |
| "A flat SVG t-shirt is enough to sell the logo" | Clients judge the logo on things they recognise. Use real product photos when they can be fetched; otherwise say the mockups are drawn. |
| "SVG `<text>` with the brand font is fine" | Inside `<img>`, on another machine, or in a PNG export, the font isn't there and the wordmark changes shape. Outline the glyphs. |
| "Yellow on yellow works if we add an outline" | An outline is a patch for the wrong file. Use the mono-ink variant on brand-colour grounds. |
| "The colours look readable" | Contrast is a number. A muted grey that looks fine on a laptop fails 4.5:1 on a phone in sunlight. Run the check. |
| "Just put the full logo in the WhatsApp icon" | WhatsApp crops to a circle and shows the icon at ~48 px. A wordmark becomes a smudge; the mark at 58% of the square survives. |
| "Hosted in Malaysia sounds right, I'll add it" | An unconfirmed claim on a public page is a liability. It becomes a placeholder until the user confirms it. |
| "Buy the exact-match domain now so nobody takes it" | Paying a premium price before revenue rarely pays back. A modifier domain or a subdomain launches the same day. |
| "It's on Google Images, it's fine" | Search results aren't a licence. Use a licensed source and record it in CREDITS.md. |
| "A stock smiling face works as a testimonial" | A stock model presented as a customer is a fake endorsement. Testimonials use real customers or none. |
| "The web hero photo will do for the bunting" | A 1600 px photo on an 850×2000 mm banner prints as mush. Check the pixel count at 300 dpi (or the printer's minimum for large format). |
| "We'll write the BM version later" | Later means two drifting messages. Write both from the same message house now. |

---

## Red Flags

- A logo idea nobody can explain with nouns from `logo/nouns.md`
- Thumbnails that are all variations of the first idea, or colour shown to the client before 2e
- A shortlisted mark that turns into a blob at 16 px or vanishes when reversed
- Three directions that share one symbol and differ only in frame or colour
- A wordmark fix nobody outside the team has read
- A mark's aspect ratio is neither 1.000 nor 1.618, or the lockup's ink/gap/clear ratios aren't 0.618/0.236/0.382
- No construction drawing ships with the chosen logo
- A logo SVG contains `<text>` or references a web font
- A mark's strokes extend past its disc or tile at large sizes
- The colour mark is used on the brand-colour background in any export
- A token's usage note doesn't name the grounds it was checked on
- The landing page states prices, hosting, certifications or dates nobody gave you
- The export pack has no favicon or no square avatar, or the avatar's mark crosses the circle crop
- The brand book uses the brand metaphor's words as UI status labels
- A photo has no row in CREDITS.md, or is hotlinked from the source site
- A photo shows a third-party logo, a competitor's UI or a recognisable person used as an endorser
- A print file has no bleed, text sits outside the safe area, or a QR is smaller than 20 mm
- A size test was passed by lowering its threshold, or a medium has no test
- The colour mark appears on the brand-colour ground in a mockup (cap, flag, box side)
- A logo floats on a crumpled or angled garment, sits off the left-chest or cap-front position, or
  ignores the item's real-world size
- A mockup texture or logo spills outside the item, or an item is drawn at the wrong proportions
- A device mockup shows white slivers at the screen edge, covers the bezel, or fills the screen with
  grey placeholder boxes instead of a realistic app view
- A Pantone or thread code appears that nobody picked from a physical guide
- Marketing copy contradicts the message house or makes a claim the landing page doesn't

---

## Verification

- [ ] Code name and public brand are recorded separately
- [ ] (Rebrand) `logo/diagnosis.md` scores the old logo and quotes the client
- [ ] `logo/nouns.md`: ≥ 20 nouns in ≥ 4 categories, ≥ 15 combinations with story lines
- [ ] ≥ 50 thumbnails over ≥ 10 combinations; 15 shortlist SVGs are one colour, 0 `<text>`, and pass the B&W tests
- [ ] 3 directions with primary, lockups, icon, pattern and cap mockup; wear-test answers verbatim
- [ ] The final mark's two-sentence story uses nouns from 2b
- [ ] Wordmark read test logged: ≥ 4 of 5 new readers say the name correctly in one second
- [ ] `logo/decisions.md` lists every gate with owner and reason
- [ ] Mark box is 1:1 or 1:φ; radii, bar steps, lockup, clear space and icon padding come from φ (ratio report kept)
- [ ] A construction drawing ships with the logo and the brand book has a Construction subsection
- [ ] Wordmark glyphs are paths; the contact sheet was rendered and looked at once
- [ ] Every text token pair passes 4.5:1 in both themes (script output kept)
- [ ] Brand book covers story, voice, logo rules, colour, type, layout, photography, iconography, motion
- [ ] Every photo is licensed, sized for its slot, credited in CREDITS.md and uploaded (never hotlinked)
- [ ] Landing page placeholders are listed back to the user
- [ ] Full, simplified and micro marks exist; every size test by medium passes (table kept)
- [ ] Mono variants are true knockouts; a stacked lockup exists
- [ ] Colour spec lists HEX and CMYK start, with Pantone and thread marked for physical matching
- [ ] Mockup studio covers apparel, print, merchandise, packaging and digital, and states photo or drawn mode
- [ ] Every mockup passed the placement review in `references/logo-placement.md` (position, size, axis, no other brands)
- [ ] Export zip holds SVG masters, transparent PNGs, app icons 16–1024, favicon.ico, OG image,
      circle-safe avatars at 640 and 1080, and a README naming which file goes where
- [ ] Message house exists, in EN and BM when local; each marketing piece traces to it
- [ ] Print files are at final size with bleed and safe area, photos are 300 dpi, and each QR has a UTM tag
- [ ] A launch calendar lists every piece with a channel, an owner and a week
- [ ] The user was told which artifacts are private until shared

---

## Reference Files

| File | Read When |
|---|---|
| `references/naming-patterns.md` | Proposing names, judging connotations, recommending a domain and its migration plan |
| `references/logo-diagnosis.md` | Step 2a: scoring an existing logo before a rebrand |
| `references/noun-workshop.md` | Step 2b: running the noun session, categories, combination matrix, story lines (EN + BM prompts) |
| `references/black-and-white-tests.md` | Steps 2c–2d: thumbnail rules, the black-and-white test set and scoring sheet |
| `references/logo-directions.md` | Step 2e: what a direction contains, the board layout, the wear test |
| `references/wordmark-legibility.md` | Step 2g: compound-name problems, fixes ranked, the one-second read test |
| `references/example-chocolate-rebrand.md` | Any logo step: a worked example of 2a–2g on a chocolate brand rebrand |
| `references/golden-ratio-construction.md` | Constructing the mark, lockup, clear space and icon on φ; construction drawing; ratio check |
| `references/production-readiness.md` | Mark levels, knockout and stacked variants, colour spec, size tests by medium, perception tests, vendor pack, legal |
| `references/logo-placement.md` | Where the logo goes on each apparel, print, merch and digital item, at what size, in which variant; the placement review |
| `references/mockup-studio.md` | Building the mockup page: apparel, print, merchandise, packaging, digital; photo mode and SVG fallback; material filters |
| `references/logo-build-pipeline.md` | Building the wordmark from font outlines and generating the mark geometry |
| `references/brand-book-outline.md` | Writing tokens, the brand book sections and the component set |
| `references/photo-sourcing.md` | Choosing photo sources, the art-direction brief, slots, downloading, treatment and credits |
| `references/landing-page-sections.md` | Building the landing page and checking its claims |
| `references/export-matrix.md` | Rendering the export pack: every size, format and the render script |
| `references/marketing-kit.md` | Writing the message house and building each digital and print piece, plus the launch calendar |
