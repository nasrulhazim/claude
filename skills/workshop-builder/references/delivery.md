# Delivery

## Export

```bash
# serve the docs folder so relative assets load
python3 -m http.server 8766 --bind 127.0.0.1 &
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# one deck → one PDF (print CSS = one 1920×1080 page per slide)
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000 \
  --print-to-pdf=out/05-Day-5.pdf http://127.0.0.1:8766/slides/day-5.html

# one diagram scene → one image, then join per day (PIL / img2pdf), JPEG to keep size down
"$CHROME" --headless=new --screenshot=dg/001.png --window-size=1920,1080 \
  --virtual-time-budget=6000 'http://127.0.0.1:8766/slides/diagrams.html#lab-9-1'
```

- Count pages against the number of `<section class="slide">` before uploading.
- Answers PDF: render the plain answer data (not the encrypted page) to a printable HTML, one lab
  per page break, then print it.
- Split files per day when an upload channel limits file size (~10 MB).

## Upload layout (client drive, SharePoint, LMS)

| Folder | Files |
|---|---|
| `Slides/` | `00-Overview-…pdf`, `01-Day-1-…pdf` … numbered so they sort in course order |
| `Diagram/` | One PDF per day + capstone |
| `Answers/` | One PDF per day |
| `Archive/` | Anything replaced or superseded (old versions, a bonus deck now inside a day deck) |

- Move, never delete. Moving keeps version history; replaced files go to `Archive/`.
- Don't touch files the client put there.
- Two decks with the same slides: keep the one the class used, archive the other.
- After uploading, list the folder and compare names and sizes with the local files.

## Hand-over checklist

- [ ] All answers on `main`, full suite and CI green
- [ ] Slides, diagrams and answers exported and uploaded in the layout above
- [ ] Code deck: every lab unlocked
- [ ] Participant pack rebuilt from the final LAB.md files
- [ ] Local services the course stopped are started again
