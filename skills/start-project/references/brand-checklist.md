# Brand checklist (step 6)

Load `product-brand-kit` for the method, and `ui-ux-pro-max` for any logo or UI decision (the user requires it).
Output goes under `documentation/brand/`.

## Logo rounds

| Rule | Why |
|---|---|
| Show **5 concepts per round** in one in-context HTML gallery | Choosing goes fast; raw SVG dumps don't |
| Each concept shown at favicon 16 and 32, in the app sidebar, as a README header, and as a sticker | A mark that dies at 16px or in a dark sidebar gets rejected later anyway |
| Iterate on **direction**, not just shape. After one rejection, change the kind of mark (literal icon → mascot → lettermark), not only the drawing | Flat literal "metaphor" icons (shields, gates) were rejected 3 times. A mascot (a native animal tied to the product idea) won |
| Ask what the user disliked about the *direction* before round 2 | Saves a round |
| Prefer a local, ownable metaphor (native animal, local word) | A native animal can give the name and the mark together |

## Wordmark

- Build it from **real font outlines** (convert glyphs to paths, e.g. fonttools / opentype.js). Never SVG `<text>`,
  because it re-renders in whatever font the viewer has.
- Keep the font files in `brand/fonts/` with their licence.

## Tokens (`brand/tokens.css`)

| Rule | Detail |
|---|---|
| WCAG AA in **light and dark** | Text ≥ 4.5:1, large text/UI ≥ 3:1. Record the measured ratio next to each role |
| Split the accent by role | `--<code>-accent` (text/ring/border), `--<code>-accent-fill` + `-fill-fg` (buttons) |
| **Never dark text on a saturated fill** | Black on orange was rejected. Use white on a darkened fill (e.g. white on `#C2410C` = 5.18:1) |
| Severity/status colours stay **distinct from the brand accent** | One product moved "high" from orange to red so orange never means a severity |
| Semantic green/red are never brand | Pass/fail only |
| Prefix with the **code name** (`--<code>-*`) | Tokens are developer-facing |

## Photos

| Step | Detail |
|---|---|
| Source | Unsplash MCP → Pexels → Openverse → the user's own shoots |
| **Unsplash MCP fallback** | The MCP can fail with an "unconfirmed email" error. Then open the photo's page, confirm the licence there (Unsplash License), and download straight from `images.unsplash.com/photo-<id>?w=2400&q=85&fm=jpg` |
| Credits | `brand/photos/CREDITS.md`: file, photographer, source URL, licence, date, and where it's used. List rejected images too, so they stay out |
| Direction | No faces or "customer" reads. Hands, screens, racks, teams seen from behind, textures |

## Export pack (`brand/export/`)

| Folder | Contents |
|---|---|
| `svg/` | mark, wordmark, lockups, light + dark |
| `mark/`, `wordmark/` | transparent PNGs at 16–1024 |
| `app-icon/` | iOS/Android/PWA sizes, maskable |
| `web/` | `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og.png` (1200×630) |
| `social/` | circle-safe avatars (WhatsApp, GitHub org), banners |
| root | `README.txt` (what's what), a zip of everything, `contact-sheet.html` + `.png` |

Render the contact sheet and look at it before calling the brand done.
