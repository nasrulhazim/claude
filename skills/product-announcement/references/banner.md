# Banner

One HTML file rendered to a picture. Keep the HTML: the next release starts from it.

## Layout, top to bottom

| Part | Content | Limit |
|---|---|---|
| Top bar | Logo on the left, version on the right | Logo file from the brand folder |
| Headline | The one benefit | Two lines, about 30 characters |
| Support line | What it covers | One line |
| Screens | One to three real screens in phone or window frames | Three |
| Captions | Bold: the button or screen name. Under it: what to do | Two short lines each |
| Note | One thing to know first, and "sample figures" when they are | One line |
| Bottom bar | One action, and the copyright line | One action |

Size: 1080×1350 for chat groups and feeds. Make 1080×1920 or 1200×630 only when asked.

## Screens

- Draw them from the product itself: screenshot tests, a local run, or a headless browser with sample data.
- Sample data must add up. A year total cannot be smaller than one of its months.
- Hide or replace names, plates, addresses, amounts and account details.
- Ring the button to press in the brand's accent colour. One ring per screen.
- Check for empty boxes where a character is missing: test fonts often lack currency signs and emoji.
- Show the part that matters. Crop from the top unless the button sits at the bottom.

## Style

Colours, fonts and shapes from `DESIGN.md`. Flat, no glow, no stock photos, no invented awards or numbers.
Text at least 22 px on a 1080 px canvas, or it cannot be read in a chat list.

## Render

```bash
"<chrome>" --headless=new --hide-scrollbars --allow-file-access-from-files \
  --user-data-dir="<temp folder>" --window-size=1080,1350 \
  --screenshot=out.png "file:///absolute/path/banner.html"
```

Headless only. Never use the user's open browser window.

## Look it over

1. Read it at the size of a phone. Is the benefit clear in three seconds?
2. Anything cut off, overlapping or outside its frame?
3. Do the names on the captions match the screens above them?
4. Is the version the one users can really get?
