# App baseline (step 7b)

What a freshly scaffolded Kickoff app needs before any product feature lands. Do it right after
`kickoff start`, on the branded tokens from step 6, so nobody has to ask for it again later.

## 1. Kickoff version

| Check | How |
|---|---|
| Kickoff is the latest release | `composer global update cleaniquecoders/kickoff`, then `composer global show cleaniquecoders/kickoff` |
| Turnstile guards every public form | Kickoff ≥ 1.43: login, register, forgot password, reset password. Off until both keys are set (Admin > Settings > Bot protection, or `TURNSTILE_*` in `.env`) |
| Sidebar is the rail | Kickoff ≥ 1.43 renders the rail for every signed-in user, and each page in `menu.globals` (except Dashboard and Notifications) becomes a labelled rail area. Keep that list short and give long labels a short rail label. Older apps: `NavRail::MIN_AREAS` was 2, so anyone who saw one section got the plain sidebar. Patch with `kickoff-patch` (upgrade notes in Kickoff's CHANGELOG 1.43.0) |

**App-specific public forms** (a code-entry page, a contact form, a public submission) get the same
guard. Put `<x-turnstile />` inside the form and the `turnstile` route middleware on its POST route
(or `new App\Rules\Turnstile($request->ip())` in a Livewire action). Test with Cloudflare's test keys:
site key `1x00000000000000000000AA` always passes, `2x00000000000000000000AB` always fails.

## 2. Logo, refined before it is installed

Use `logo-designer` (golden-ratio construction) on the mark from step 6, then publish a review artifact.
**Install nothing until the user picks an option.**

| Principle | Check |
|---|---|
| Golden ratio | Mark box 1:1 or 1:φ; parts on the φ scale; lockup ink = mark ÷ φ, gap = mark ÷ φ³, clear space = mark ÷ φ² (ratio report from a script) |
| Rule of thirds | Main joints (where parts start, end or meet) sit on the ⅓ and ⅔ lines |
| Optical balance | Pointed or round tips overshoot up to 3%; note every correction in the construction drawing |
| Small sizes | Smallest gap or stroke ≥ 1 px at 16 px. Compute it, don't eyeball it |
| Few vertices | The simplest option that still tells the story is usually the right one for favicon, embroidery and deboss |

Review artifact: current mark beside 2–3 options, construction overlay toggle, size ladder 128 → 16 px on
light and dark, app tiles and a favicon in a browser tab, the lockup with its ratios, and a recommendation.

## 3. Install the chosen logo everywhere

| Place | Files |
|---|---|
| Brand folder | `documentation/brand/logos/`: mark, lockup, reversed, powered-by, construction SVG, ratio report |
| App components | `resources/views/components/app-logo.blade.php`, `app-logo-icon.blade.php` (inline SVG, `currentColor` only where the mark is one colour) |
| Favicons | `public/favicon.svg`, `favicon.ico` (16+32+48), `favicon-96x96.png`, `apple-touch-icon.png` (180), `web-app-manifest-192x192.png`, `web-app-manifest-512x512.png` (maskable, mark at tile ÷ φ), `site.webmanifest` with brand name and theme colour |
| Head | `partials/head.blade.php` links every favicon and the manifest, `theme-color` light and dark |
| Mail | Header logo in the mail theme (step 6 below) |
| Landing page | `platform/<code>-web/src/components/Logo.astro` and `public/favicon*`, then redeploy |

Render PNGs from the SVG (`magick -background none -density 512 mark.svg -resize 180x180 out.png`), and look at
the 16 px favicon in a real tab before calling it done.

## 4. Auth pages

Load `ui-ux-sop` first. Kickoff's auth views are the starter kit's plain card. Redesign all of them on one
branded layout (`components/layouts/auth/*`):

| Page | Notes |
|---|---|
| login, register | Turnstile inside the form; register keeps Kickoff's honeypot |
| forgot password, reset password | Turnstile inside the form |
| verify email, confirm password, two-factor challenge | Same shell, no Turnstile (the user is already identified) |

Split layout works well: brand panel (mark, one line of product promise from the spec, no invented stats)
beside the form; one column below 1024 px. Real labels, visible focus, errors next to fields, dark mode.

## 5. Error pages

Publish and brand `resources/views/errors/{401,403,404,419,429,500,503}.blade.php` on one minimal layout:
mark, code, plain-language cause, one next step (home, sign in, try again). No stack traces, no framework
branding, works without the app layout (500 must not depend on the database or session).

## 6. Email layout

`php artisan vendor:publish --tag=laravel-mail`, then edit `resources/views/vendor/mail/html/`:
header with the logo as an inline-styled `<img>` from an absolute URL (email clients block SVG, so use the
PNG), brand colours in `themes/default.css` (button fill with white text ≥ 4.5:1), footer with the product
name and the install's support contact. Preview every notification in Mailpit (or a mail preview route)
in light and dark clients before calling it done.

## 7. Integrations: REST API and MCP

Kickoff ships an MCP server (laravel-mcp-kit) and API tokens. Before the first feature, make them usable by
someone who is not a developer.

| Item | What |
|---|---|
| One **Setup → Integrations** page | Not separate "API" and "MCP" pages. In order: **Connect an AI assistant** (server address with a copy button, then a tab per provider: Claude web/Desktop, Claude Code, ChatGPT, other apps such as Cursor and VS Code with a config snippet), **Connected apps** (disconnect), **API tokens** (OpenAPI link, log). Any member may see the connect steps; tokens and connected apps stay with the owner |
| Provider steps from the provider's own docs | Check each provider's current help page before writing its steps, and give plan limits in one line (e.g. ChatGPT custom MCP: Business, Enterprise and Edu, added by an admin; Claude free plan: one custom connector). Leave a provider out rather than guess |
| Sign-in first | OAuth sign-in is the recommended way; a pasted token is the fallback for clients that cannot sign in. Branded consent screen: app name, where it sends you back to, signed-in user, which company, what it may do, Deny / Approve |
| `offline_access` | Accepted as a scope and listed in the OAuth metadata, so ChatGPT gets a refresh token instead of asking people to sign in again |
| Server identity | serverInfo has the brand `title`, a one-line `description`, `websiteUrl`, and icons as absolute URLs: a 512 px PNG first, then 180 px PNG, then SVG (clients often skip SVG). This is the logo a connector shows |
| Tool names and titles in the user's words | Name tools in the domain's plain language, not the code's (`get_company_details`, `lock_month`, `add_contact`, `approve_and_post`; not `get_setup`, `lock_period`, `create_contact`, `approve_draft`). Every tool's `title` is its name in words ("Get company details"); laravel/mcp's fallback is the class name ("Api Tool"). The assistant shows these to people |
| Safe by default | Every feature gets REST + OpenAPI + an MCP tool. Writes are drafts unless the connection has a manage scope; destructive tools need `confirm` repeating the target uuid |

## 8. Demo data, screenshots and the user guide

| Item | What |
|---|---|
| `DemoSeeder` | Opt-in, deterministic (fixed dates and names, a made-up company and people that match the guide's text), built through the app's own Actions, with a test that the seeded data is consistent (e.g. books balance). Never real customer names or emails |
| Screenshot list + script | `manifest.json` (file, url, login, steps, what it shows) and one Playwright script that retakes every shot at desktop (1440×900) and loads each page at phone width (390×844) to catch sideways scrolling |
| User guide | Starlight site at the root of its domain (no `/docs` prefix). Sections by job, plus **AI** (what AI does, connect an assistant, the tools by area) and **Developers** (REST API, tokens, webhooks, MCP for developers). Every screen has a screenshot from the demo data |
| Retake rule | Retake every shot when the shell, auth pages, logo or demo data change, and look at each one |

## 9. Screenshots and explainer

After 1–6, capture the real flow end to end at the user's window size (never resize it), then:

| Output | Skill |
|---|---|
| "How it works" explainer artifact: swimlane flow by role (ReactFlow) + step-by-step timeline, every step beside its screenshot | `ui-ux-sop`, artifact guide |
| Narrated explainer video | `make-video` (docs mode) |

Re-take the screenshots whenever the shell, auth pages or logo change.

## Done means

| Check | Evidence |
|---|---|
| Kickoff at latest, Turnstile on every public form | Test with the always-fail key: each form rejects |
| Rail for every role | Screenshot per role |
| Chosen logo in app, favicon, manifest, mail, landing | Browser tab at 16 px, `site.webmanifest`, a Mailpit message, the live landing |
| Auth, error and mail pages branded, light and dark | Screenshots |
| Integrations page with provider steps, consent screen branded, `offline_access` in the OAuth metadata | Screenshots; `curl /.well-known/oauth-authorization-server` |
| MCP serverInfo has title, description and absolute PNG icons; tool titles in words | MCP initialize and tools/list in a test |
| Demo seeder test passes; screenshot script retakes every shot with no phone overflow | Test output; script report |
| Explainer artifact and video use the new screenshots | Artifact link, mp4 |
