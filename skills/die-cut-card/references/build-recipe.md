# Build Recipe

Python, a headless Chrome through Playwright, OpenCV and segno. Keep fonts, scratch files and any
virtual environment out of the repo.

```bash
pip install playwright opencv-python-headless numpy segno && playwright install chromium
```

## 1. Artwork: small helpers, one function per shape

Draw in a 600 × 600 viewBox. Artwork may run slightly past it; the cut-line step allows 80 units
of margin on each side. Save this as `art.py`.

```python
INK = '#1C1A17'

def path(d, fill='none', stroke=INK, w=9):
    return (f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" '
            'stroke-linejoin="round" stroke-linecap="round"/>')

def rect(x, y, w, h, r, fill, stroke=INK, sw=9):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')

def eye(x, y, r, dx=0, dy=0):
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="7"/>'
            f'<circle cx="{x+dx}" cy="{y+dy}" r="{r*.5}" fill="{INK}"/>'
            f'<circle cx="{x+dx-r*.15}" cy="{y+dy-r*.18}" r="{r*.15}" fill="#fff"/>')

def group(transform, *parts):
    return f'<g transform="{transform}">{"".join(parts)}</g>'

ART = {
    'plaster': group('rotate(-26 300 300)',
        rect(10, 206, 580, 188, 94, '#E8B98A'),
        '<path d="M196 211H404V389H196Z" fill="#F5D7B5"/>',
        path('M196 210V390M404 210V390', w=7, stroke='#B98350')),
}
```

Tips that save a second round:

- Fake a limb or cable with two strokes on the same path: a wide one in ink, a narrower one in colour.
- Gradient ids must be unique across shapes, because several SVGs share one page in the contact sheet.
- Words on an object are real `<text>` while you iterate. Outline them for the print file.
- Leave at least 8% padding inside a label. The final font is often wider than the fallback.

## 2. The cut line, computed

Render on a transparent page, take the alpha, grow it, close the gaps, take the outer contour and
smooth it. This works for any drawing and never leaves a hole.

```python
import json
import cv2
import numpy as np
from playwright.sync_api import sync_playwright
from art import ART

M, SIZE = 80, 760          # margin around the 600 viewBox, page size in px
PAD = 60                   # extra room so growing the shape can't hit the edge

def ellipse(n):
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))

def cutline(png):
    alpha = cv2.imdecode(np.frombuffer(png, np.uint8), -1)[..., 3]
    m = (alpha > 40).astype(np.uint8) * 255
    m = cv2.copyMakeBorder(m, PAD, PAD, PAD, PAD, cv2.BORDER_CONSTANT)
    m = cv2.dilate(m, ellipse(35))                          # white border, about 17 units
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, ellipse(61))   # fills notches a blade would tear
    m = (cv2.GaussianBlur(m, (0, 0), 7) > 127).astype(np.uint8)
    pieces, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    assert len(pieces) == 1, f'{len(pieces)} pieces: move loose marks closer to the body'
    c = pieces[0][:, 0, :].astype(float) - (M + PAD)
    q = c[np.linspace(0, len(c), max(40, len(c) // 22), endpoint=False).astype(int)]
    n, d = len(q), f'M{q[0][0]:.0f} {q[0][1]:.0f}'
    for i in range(n):                                       # Catmull-Rom to cubic Bézier
        p0, p1, p2, p3 = q[i - 1], q[i], q[(i + 1) % n], q[(i + 2) % n]
        a, b = p1 + (p2 - p0) / 6, p2 - (p3 - p1) / 6
        d += f'C{a[0]:.0f} {a[1]:.0f} {b[0]:.0f} {b[1]:.0f} {p2[0]:.0f} {p2[1]:.0f}'
    (x0, y0), (x1, y1) = q.min(0), q.max(0)
    return d + 'Z', [float(v) for v in (x0, y0, x1 - x0, y1 - y0)]

cuts = {}
with sync_playwright() as p:
    page = p.chromium.launch().new_page(viewport={'width': SIZE, 'height': SIZE})
    for name, art in ART.items():
        page.set_content(f'<body style="margin:0;background:transparent"><svg width="{SIZE}" '
                         f'height="{SIZE}" viewBox="{-M} {-M} {SIZE} {SIZE}">{art}</svg>')
        cuts[name] = cutline(page.screenshot(omit_background=True))
json.dump(cuts, open('cuts.json', 'w'))
```

The white border and the notch filling scale with the shape. At 120 mm for 600 units, 17 units is
about 3.4 mm of border and 61 units closes gaps under about 12 mm. Lower both for a simpler outline.

**Contact sheet.** Put every shape on one page in a five-column grid, each with its cut path in
white under the artwork, screenshot it and look. Fix the drawings here, before any layout exists.

## 3. One QR code per design

```python
import cv2
import segno

def qr(link, png):
    code = segno.make(link, error='m', micro=False)
    code.save(png, scale=8, border=4)
    assert cv2.QRCodeDetector().detectAndDecode(cv2.imread(png))[0] == link, link
    return code

qr('https://example.my/?utm_source=plaster', 'plaster-qr.png')
```

- Link: `https://<site>/?utm_source=<idea>`. Short and readable, one per design.
- Open each site that day and check that it answers. For styled codes, follow the QR rules in `sticker-pack`.
- White box, four modules of quiet zone, at least 16 mm across the code on an 85 × 51 mm card.
- Decode again from the **final board image**. OpenCV can miss one code when several share a
  picture, so re-check a miss on its own before calling it broken.

## 4. The review board

One board per idea, 1240 × 700, on a pale tint of the brand colour:

| Zone | Content |
|---|---|
| Left, about 580 px | Shape on its white cut-out, with a soft shadow. Nothing else |
| Right, top | `1. <Idea name>` |
| Right, middle | The card at 520 × 312, in the brand colour: punchline top left, true line and logo bottom left, QR bottom right |
| Right, bottom | Where it goes (bold), then shape size and card size |

- Rows are products, columns are ideas, with one title above each row.
- Every string stays editable text, so the user can change a line without asking.
- Look at the boards in the real fonts. Usual faults: a label wider than its plate, a single word
  alone on the last line, artwork running past the outline.

## 5. Common faults and fixes

| Symptom | Fix |
|---|---|
| `2 pieces` from the cut line | Bring the drops or bubbles closer, or raise the closing size |
| Cut line looks lumpy | Raise the blur, or take fewer points (`// 30`) |
| Logo shows a faint box | The PNG alpha never reaches 0. Threshold it, or get the vector |
| Text wraps differently for the user | You measured in a fallback font. Install the brand font locally first |
| Gradient lost on one shape | Two shapes share a gradient id |
