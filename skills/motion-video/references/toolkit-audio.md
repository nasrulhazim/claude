# Toolkit: audio and check scripts

Write `unpack.py` first (the first block below, copied verbatim), then run it over this file to get
every script:

```bash
python3 toolkit/unpack.py toolkit references/toolkit-audio.md
bash toolkit/scripts/setup.sh                    # librosa; add WITH_WHISPERX=1 for captions
```

| File | Role |
|---|---|
| `unpack.py` | Writes every marked block in this reference to disk |
| `scripts/setup.sh` | Installs librosa + soundfile; `WITH_WHISPERX=1` also installs WhisperX (pulls PyTorch, several GB). Needs python3 and ffmpeg |
| `scripts/beatgrid.py` | Music bed → `beats.json` (BPM from a fit over every beat, estimated downbeats, strong onsets) and the `beats(bpm, offset)` line for cinetic; warns when a fixed grid drifts more than 2 frames |
| `scripts/captions.py` | Recorded voice → WhisperX word timings → `words.json`, `lines.json`, `frames.json`, `.srt`, `.vtt`; unaligned words interpolated inside their segment; `--from-json` reuses an earlier run |
| `scripts/check_render.py` | Final MP4 gate: stream lengths, hard cuts against the beat grid, captions inside the film |

Notes:
- librosa's onset envelope peaks slightly after the attack, so detected beats can sit up to one frame
  late. cinetic already places the kick 2-3 frames after a carried cut; do not "correct" for it.
- WhisperX's default alignment models cover English, French, German, Spanish and Italian, plus many
  languages through Hugging Face. For a language with none, `captions.py` keeps segment timing and
  spreads words by length, and says so.
- Everything runs locally. No audio leaves the machine; WhisperX downloads its models once.

<!-- file: unpack.py -->
````python
import pathlib, re, sys
# Unpack every <!-- file: path --> block from the given reference files into a toolkit folder.
# Usage: python3 unpack.py <out_dir> references/*.md
out = pathlib.Path(sys.argv[1]); n = 0
for ref in sys.argv[2:]:
    text = pathlib.Path(ref).read_text()
    for path, body in re.findall(r"<!-- file: (.+?) -->\n````[a-z]*\n(.*?)````\n", text, re.S):
        f = out / path; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(body)
        if f.suffix in (".sh", ".py"): f.chmod(0o755)
        n += 1
print(f"unpacked {n} files -> {out}")
````

<!-- file: scripts/setup.sh -->
````bash
#!/usr/bin/env bash
# One-time setup for the motion-video audio scripts. Safe to rerun.
# Default: librosa + soundfile (small). WITH_WHISPERX=1 also installs WhisperX (pulls PyTorch, several GB).
set -euo pipefail
command -v python3 >/dev/null || { echo "install python3 first"; exit 1; }
command -v ffmpeg  >/dev/null || { echo "install ffmpeg first (brew install ffmpeg / apt install ffmpeg)"; exit 1; }
pipi() { python3 -m pip install --quiet "$@" 2>/dev/null || python3 -m pip install --quiet --break-system-packages "$@"; }
pipi librosa soundfile numpy
if [[ "${WITH_WHISPERX:-0}" == 1 ]]; then
  pipi whisperx
  python3 -c "import whisperx" && echo "whisperx ready (models download on first transcription)"
fi
python3 -c "import librosa; print('librosa', librosa.__version__, 'ready')"
````

<!-- file: scripts/beatgrid.py -->
````python
#!/usr/bin/env python3
"""beatgrid.py - measure a beat grid from a music bed so cuts and hits land on the beat.

Usage:
  python3 beatgrid.py music.wav [--fps 30] [--out beats.json] [--bpm-hint 120]
                       [--start 0] [--duration 60] [--enter-at 0] [--phase N] [--meter 4]

--start is where in the file the film's music starts (cinetic <Music startFrom>), in seconds;
--enter-at is the film frame where the music comes in (cinetic <Music enterAt>).
"t" values are seconds in the music file; "frame" values are film frames.

Writes JSON:
  {source, fps, meter, bpm, frames_per_beat, start, enter_at, offset_s, offset_frame, phase,
   drift_frames, beats: [{i, t, frame, bar, beat, downbeat}], strong_onsets: [{t, frame}]}
Prints the cinetic call  beats(BPM, OFFSET_FRAME[, FPS])  and a drift verdict.

Downbeats are estimated: librosa tracks beats, not bars. The phase (0..meter-1) whose beats carry the
most onset energy is taken as beat 1 of the bar. If it sounds one beat off, rerun with --phase N.
Exit: 0 ok, 1 error, 2 no usable pulse (use a fixed grid from a known BPM instead).
"""
import argparse
import json
import pathlib
import sys


def fail(msg, code=1):
    print(f"error: {msg}", file=sys.stderr)
    sys.exit(code)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("audio")
    ap.add_argument("--fps", type=float, default=30.0)
    ap.add_argument("--out")
    ap.add_argument("--bpm-hint", type=float, help="expected tempo, steers the tracker away from half/double time")
    ap.add_argument("--start", type=float, default=0.0, help="seconds into the file where the film's music starts")
    ap.add_argument("--duration", type=float, help="seconds of music the film uses")
    ap.add_argument("--enter-at", type=int, default=0, help="film frame where the music comes in")
    ap.add_argument("--phase", type=int, help="override which beat (0-based) is the first downbeat")
    ap.add_argument("--meter", type=int, default=4, help="beats per bar (default 4)")
    a = ap.parse_args()

    if a.fps <= 0:
        fail("--fps must be > 0")
    if a.start < 0 or a.enter_at < 0:
        fail("--start and --enter-at must be >= 0")
    if a.meter < 1:
        fail("--meter must be >= 1")
    src = pathlib.Path(a.audio)
    if not src.is_file():
        fail(f"not found: {src}")
    try:
        import numpy as np
        import librosa
    except ImportError:
        fail("librosa is not installed: run toolkit/scripts/setup.sh "
             "(fallback: give cinetic the track's published BPM, beats(bpm, offset))")

    hop = 512
    y, sr = librosa.load(str(src), sr=22050, mono=True, offset=a.start, duration=a.duration)
    length = len(y) / sr if sr else 0
    if length < 4:
        fail(f"only {length:.1f}s of audio; need at least 4s to find a pulse", 2)

    env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    kw = {"start_bpm": a.bpm_hint} if a.bpm_hint else {}
    _, beat_idx = librosa.beat.beat_track(onset_envelope=env, sr=sr, hop_length=hop, **kw)
    beat_t = librosa.frames_to_time(beat_idx, sr=sr, hop_length=hop)
    if len(beat_t) < 8:
        fail(f"only {len(beat_t)} beats found; the bed has no clear pulse", 2)

    # Fit beat time = offset + i * period over all beats: far steadier than the median gap, whose
    # 23 ms hop quantisation alone drifts a fixed grid several frames over a minute.
    idx = np.arange(len(beat_t))
    period, t0 = (float(v) for v in np.polyfit(idx, beat_t, 1))
    bpm = 60.0 / period
    ibi = np.diff(beat_t)
    wobble = float(np.std(ibi) / np.mean(ibi))

    strength = env[np.minimum(beat_idx, len(env) - 1)]
    if a.phase is not None:
        if not 0 <= a.phase < min(a.meter, len(beat_t)):
            fail(f"--phase must be between 0 and {min(a.meter, len(beat_t)) - 1}")
        phase = a.phase
    else:
        phase = int(np.argmax([strength[p::a.meter].mean() for p in range(min(a.meter, len(beat_t)))]))

    to_frame = lambda t_rel: a.enter_at + round(t_rel * a.fps)   # seconds after --start -> film frame
    offset_s = t0 + phase * period + a.start          # first downbeat on the fitted grid, file seconds
    offset_frame = to_frame(t0 + phase * period)
    fpb = a.fps * period

    # How far the fixed grid (bpm, offset) wanders from the detected beats, in film frames.
    grid = t0 + idx * period
    drift = float(np.max(np.abs(beat_t - grid)) * a.fps)

    beats = []
    for i, t in enumerate(beat_t):
        k = i - phase
        beats.append({
            "i": i,
            "t": round(float(t) + a.start, 3),
            "frame": to_frame(float(t)),
            "bar": (k // a.meter) + 1,
            "beat": (k % a.meter) + 1,
            "downbeat": k % a.meter == 0,
        })

    on_idx = librosa.onset.onset_detect(onset_envelope=env, sr=sr, hop_length=hop)
    strong = []
    if len(on_idx):
        s = env[on_idx]
        cut = float(np.percentile(s, 90))
        for f in on_idx[s >= cut]:
            t_rel = float(librosa.frames_to_time(f, sr=sr, hop_length=hop))
            strong.append({"t": round(t_rel + a.start, 3), "frame": to_frame(t_rel)})

    out = {
        "source": src.name,
        "fps": a.fps,
        "meter": a.meter,
        "bpm": round(bpm, 2),
        "frames_per_beat": round(fpb, 3),
        "start": a.start,
        "enter_at": a.enter_at,
        "offset_s": round(offset_s, 3),
        "offset_frame": offset_frame,
        "phase": phase,
        "phase_estimated": a.phase is None,
        "tempo_wobble": round(wobble, 4),
        "drift_frames": round(drift, 2),
        "beats": beats,
        "strong_onsets": strong,
    }
    dest = pathlib.Path(a.out) if a.out else src.with_suffix(".beats.json")
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(out, indent=2))

    print(f"{src.name}: {bpm:.2f} BPM, {fpb:.2f} frames/beat at {a.fps:g} fps, {len(beat_t)} beats over {length:.1f}s")
    print(f"first downbeat: {offset_s:.3f}s into the file = film frame {offset_frame}"
          + (" (estimated; --phase N to move it)" if a.phase is None else ""))
    fps_arg = "" if a.fps == 30 else f", {a.fps:g}"
    print(f"cinetic:  const g = beats({bpm:.2f}, {offset_frame}{fps_arg});")
    if drift > 2:
        print(f"WARNING: a fixed grid drifts up to {drift:.1f} frames from the music (tempo wobble {wobble:.1%}); "
              f"place cuts at the frames in {dest.name}, not on beats(bpm, offset).")
    else:
        print(f"fixed grid holds: worst drift {drift:.1f} frames")
    print(f"wrote {dest}")


if __name__ == "__main__":
    main()
````

<!-- file: scripts/captions.py -->
````python
#!/usr/bin/env python3
"""captions.py - word-timed captions from a recorded voice, with WhisperX.

Usage:
  python3 captions.py vo.wav [--language en] [--model large-v2] [--device cpu|cuda]
                      [--compute-type int8] [--batch-size 8] [--fps 30] [--lead 2]
                      [--max-chars 42] [--max-gap 0.35] [--out-dir DIR]
  python3 captions.py vo.wav --from-json vo.whisperx.json [...]   # reuse a WhisperX JSON, no model run

Writes, next to the audio unless --out-dir:
  <stem>.words.json   [{word, start, end, score}] seconds     (motionmaxxing scripts/sync.mjs reads it as is)
  <stem>.lines.json   [{text, start, end}] seconds             (sync.mjs picks it up next to the words file)
  <stem>.frames.json  {fps, lead, lines:[{text, at, times:[frame per word]}]}  (cinetic InkLine times={...})
  <stem>.srt, <stem>.vtt
  <stem>.whisperx.json  the raw aligned result, so a rerun can use --from-json

Words WhisperX could not align (numbers, symbols, unsupported languages) get times interpolated from
their neighbours; the summary says how many. Exit: 0 ok, 1 error.
"""
import argparse
import json
import pathlib
import re
import sys


def fail(msg):
    print(f"error: {msg}", file=sys.stderr)
    sys.exit(1)


def transcribe(audio, a):
    try:
        import whisperx
    except ImportError:
        fail("whisperx is not installed: WITH_WHISPERX=1 bash toolkit/scripts/setup.sh "
             "(fallback: openai-whisper with --word_timestamps True, or time captions from the script)")
    device = a.device
    if device is None:
        try:
            import torch
            device = "cuda" if torch.cuda.is_available() else "cpu"
        except ImportError:
            device = "cpu"
    compute = a.compute_type or ("float16" if device == "cuda" else "int8")
    model = whisperx.load_model(a.model, device, compute_type=compute, language=a.language)
    wav = whisperx.load_audio(str(audio))
    result = model.transcribe(wav, batch_size=a.batch_size)
    lang = result.get("language") or a.language
    try:
        align_model, meta = whisperx.load_align_model(language_code=lang, device=device)
        result = whisperx.align(result["segments"], align_model, meta, wav, device, return_char_alignments=False)
        result["aligned"] = True
    except Exception as e:  # no alignment model for this language, or download failed
        print(f"WARNING: no word alignment for '{lang}' ({e.__class__.__name__}); "
              f"words are spread across each segment by length. Check by ear.", file=sys.stderr)
        result["aligned"] = False
    result["language"] = lang
    return result


def spread(seg):
    """Give a segment without word timings words spread by character length."""
    text = seg.get("text", "").strip()
    toks = text.split()
    if not toks:
        return []
    s, e = float(seg["start"]), float(seg["end"])
    total = sum(len(t) for t in toks) or 1
    out, t = [], s
    for tok in toks:
        d = (e - s) * len(tok) / total
        out.append({"word": tok, "start": t, "end": t + d})
        t += d
    return out


def collect_words(result):
    words = []
    for seg in result.get("segments", []):
        ws = seg.get("words")
        if not ws:
            ws = spread(seg)
        for w in ws:
            word = str(w.get("word", "")).strip()
            if word:
                words.append({"word": word, "start": w.get("start"), "end": w.get("end"),
                              "score": w.get("score"), "seg": id(seg),
                              "seg_start": float(seg.get("start", 0.0)), "seg_end": float(seg.get("end", 0.0))})
    return words


def fill_gaps(words):
    """Interpolate start/end for words WhisperX left unaligned, inside their own segment.
    Returns how many were filled."""
    num = lambda v: isinstance(v, (int, float))
    filled = 0
    n = len(words)
    for i, w in enumerate(words):
        if num(w["start"]) and num(w["end"]):
            continue
        filled += 1
        same = lambda j: words[j]["seg"] == w["seg"]
        prev = next((words[j]["end"] for j in range(i - 1, -1, -1) if same(j) and num(words[j]["end"])), None)
        lo = prev if prev is not None else w["seg_start"]
        nxt = next((j for j in range(i + 1, n) if same(j) and num(words[j]["start"])), None)
        if nxt is not None:
            hi, count = words[nxt]["start"], nxt - i          # this word and the unaligned ones after it
        else:
            last = max(j for j in range(n) if same(j))
            hi, count = max(w["seg_end"], lo), last - i + 1
        step = max((hi - lo) / count, 0.05)
        w["start"], w["end"] = lo, lo + step
    for i in range(1, n):                                      # keep times monotonic
        if words[i]["start"] < words[i - 1]["start"]:
            words[i]["start"] = words[i - 1]["start"]
        if words[i]["end"] < words[i]["start"]:
            words[i]["end"] = words[i]["start"] + 0.05
    return filled


def make_lines(words, max_chars, max_gap):
    lines, cur = [], []

    def flush():
        if cur:
            lines.append({"text": " ".join(w["word"] for w in cur),
                          "start": cur[0]["start"], "end": cur[-1]["end"], "words": list(cur)})
            cur.clear()

    for w in words:
        if cur:
            text_len = len(" ".join(x["word"] for x in cur)) + 1 + len(w["word"])
            pause = w["start"] - cur[-1]["end"]
            if text_len > max_chars or pause > max_gap or w["seg"] != cur[-1]["seg"]:
                flush()
        cur.append(w)
        if re.search(r"[.!?]$", w["word"]):
            flush()
    flush()
    return lines


def ts(t, sep):
    ms = int(round(max(t, 0) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}{sep}{ms:03d}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("audio")
    ap.add_argument("--from-json", help="aligned WhisperX JSON to reuse instead of running the model")
    ap.add_argument("--language", help="e.g. en, ms; detected when omitted")
    ap.add_argument("--model", default="large-v2")
    ap.add_argument("--device", choices=["cpu", "cuda"])
    ap.add_argument("--compute-type")
    ap.add_argument("--batch-size", type=int, default=8)
    ap.add_argument("--fps", type=float, default=30.0)
    ap.add_argument("--lead", type=int, default=2, help="frames a word appears before it is heard")
    ap.add_argument("--max-chars", type=int, default=42, help="longest caption line")
    ap.add_argument("--max-gap", type=float, default=0.35, help="pause in seconds that starts a new line")
    ap.add_argument("--out-dir")
    a = ap.parse_args()

    if a.fps <= 0 or a.lead < 0 or a.max_chars < 8:
        fail("--fps must be > 0, --lead >= 0, --max-chars >= 8")
    audio = pathlib.Path(a.audio)
    if a.from_json:
        try:
            result = json.loads(pathlib.Path(a.from_json).read_text())
        except (OSError, ValueError) as e:
            fail(f"cannot read {a.from_json}: {e}")
    else:
        if not audio.is_file():
            fail(f"not found: {audio}")
        result = transcribe(audio, a)

    words = collect_words(result)
    if not words:
        fail("no speech found")
    filled = fill_gaps(words)
    lines = make_lines(words, a.max_chars, a.max_gap)

    out_dir = pathlib.Path(a.out_dir) if a.out_dir else audio.parent
    out_dir.mkdir(parents=True, exist_ok=True)
    stem = audio.stem
    r3 = lambda x: round(float(x), 3)
    fr = lambda t: max(0, round(t * a.fps) - a.lead)

    (out_dir / f"{stem}.words.json").write_text(json.dumps(
        [{"word": w["word"], "start": r3(w["start"]), "end": r3(w["end"]),
          "score": None if w["score"] is None else r3(w["score"])} for w in words], indent=1))
    (out_dir / f"{stem}.lines.json").write_text(json.dumps(
        [{"text": l["text"], "start": r3(l["start"]), "end": r3(l["end"])} for l in lines], indent=1))
    (out_dir / f"{stem}.frames.json").write_text(json.dumps({
        "fps": a.fps, "lead": a.lead,
        "lines": [{"text": l["text"], "at": fr(l["start"]), "times": [fr(w["start"]) for w in l["words"]]} for l in lines],
    }, indent=1))
    srt = [f"{i}\n{ts(l['start'], ',')} --> {ts(l['end'], ',')}\n{l['text']}\n" for i, l in enumerate(lines, 1)]
    (out_dir / f"{stem}.srt").write_text("\n".join(srt))
    vtt = ["WEBVTT\n"] + [f"{ts(l['start'], '.')} --> {ts(l['end'], '.')}\n{l['text']}\n" for l in lines]
    (out_dir / f"{stem}.vtt").write_text("\n".join(vtt))
    if not a.from_json:
        clean = {k: v for k, v in result.items() if k in ("segments", "language", "aligned")}
        (out_dir / f"{stem}.whisperx.json").write_text(json.dumps(clean, default=float))

    aligned = result.get("aligned", True)
    print(f"{audio.name}: {len(words)} words in {len(lines)} caption lines, "
          f"{lines[0]['start']:.2f}s to {lines[-1]['end']:.2f}s, language {result.get('language', '?')}")
    if filled:
        print(f"note: {filled} word(s) had no alignment and were interpolated; check them in {stem}.srt")
    if not aligned:
        print("WARNING: segment-level timing only; captions are approximate. Check by ear.")
    print(f"wrote {stem}.words.json, .lines.json, .frames.json, .srt, .vtt -> {out_dir}")


if __name__ == "__main__":
    main()
````

<!-- file: scripts/check_render.py -->
````python
#!/usr/bin/env python3
"""check_render.py - the motion-video gate on a finished render.

Usage:
  python3 check_render.py film.mp4 [--beats beats.json] [--captions vo.srt] [--scene 0.3] [--tolerance 2]

Checks:
  1. video and audio streams exist and their lengths differ by no more than one frame
  2. with --beats: every hard cut (ffmpeg scene score > --scene) sits within --tolerance frames of a beat
  3. with --captions: no caption ends after the film, none overlaps the next
Prints one line per check and a PASS/FAIL total. Exit: 0 all pass, 1 a check failed, 2 bad input.
Cut detection finds hard cuts only; carried transitions (morphs, match moves) are by design not cuts.
"""
import argparse
import json
import pathlib
import re
import subprocess
import sys


def bad(msg):
    print(f"error: {msg}", file=sys.stderr)
    sys.exit(2)


def run(cmd):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, check=True)
    except FileNotFoundError:
        bad(f"{cmd[0]} not found; install ffmpeg")
    except subprocess.CalledProcessError as e:
        bad(f"{cmd[0]} failed: {e.stderr.strip()[-300:]}")


def probe(path):
    out = run(["ffprobe", "-v", "error", "-show_entries",
               "stream=codec_type,duration,avg_frame_rate:format=duration", "-of", "json", str(path)]).stdout
    return json.loads(out)


def rate(s):
    num, _, den = (s or "0/1").partition("/")
    try:
        return float(num) / float(den or 1)
    except (ValueError, ZeroDivisionError):
        return 0.0


def srt_times(path):
    text = pathlib.Path(path).read_text(encoding="utf-8-sig")
    pat = re.compile(r"(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)")
    sec = lambda h, m, s, ms: int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000
    return [(sec(*m.groups()[:4]), sec(*m.groups()[4:])) for m in pat.finditer(text)]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video")
    ap.add_argument("--beats")
    ap.add_argument("--captions", help=".srt or .vtt")
    ap.add_argument("--scene", type=float, default=0.3, help="ffmpeg scene score that counts as a hard cut")
    ap.add_argument("--tolerance", type=float, default=2, help="frames a cut may sit from a beat")
    a = ap.parse_args()
    if not pathlib.Path(a.video).is_file():
        bad(f"not found: {a.video}")

    info = probe(a.video)
    streams = {s["codec_type"]: s for s in info.get("streams", [])}
    v, au = streams.get("video"), streams.get("audio")
    if not v:
        bad("no video stream")
    fps = rate(v.get("avg_frame_rate")) or 30.0
    vdur = float(v.get("duration") or info["format"]["duration"])
    results = []

    if not au:
        results.append((False, "audio: no audio stream"))
    else:
        adur = float(au.get("duration") or info["format"]["duration"])
        gap = abs(vdur - adur) * fps
        results.append((gap <= 1, f"lengths: video {vdur:.3f}s, audio {adur:.3f}s ({gap:.1f} frames apart)"))

    if a.beats:
        beats = json.loads(pathlib.Path(a.beats).read_text())
        bfps = float(beats.get("fps", fps))
        beat_t = [b["frame"] / bfps for b in beats.get("beats", [])]   # film seconds
        if not beat_t:
            bad(f"no beats in {a.beats}")
        if abs(bfps - fps) > 0.01:
            print(f"note: beats.json is at {bfps:g} fps, film is {fps:g} fps; comparing in seconds")
        log = run(["ffmpeg", "-hide_banner", "-nostats", "-i", a.video, "-map", "0:v:0",
                   "-vf", f"select='gt(scene,{a.scene})',showinfo", "-f", "null", "-"]).stderr
        cuts = [float(x) for x in re.findall(r"pts_time:([0-9.]+)", log)]
        off = []
        for c in cuts:
            d = min(abs(c - t) for t in beat_t) * fps
            if d > a.tolerance:
                off.append(f"{c:.2f}s ({d:.1f}f)")
        ok = not off
        msg = f"cuts on beat: {len(cuts) - len(off)}/{len(cuts)} within {a.tolerance:g} frames"
        if off:
            msg += "; off: " + ", ".join(off[:8]) + (" ..." if len(off) > 8 else "")
        results.append((ok, msg))

    if a.captions:
        cues = srt_times(a.captions)
        if not cues:
            bad(f"no cues in {a.captions}")
        late = [e for _, e in cues if e > vdur + 1 / fps]
        overlap = sum(1 for (s1, e1), (s2, _) in zip(cues, cues[1:]) if s2 < e1 - 0.001)
        results.append((not late and not overlap,
                        f"captions: {len(cues)} cues, {len(late)} end after the film, {overlap} overlap the next"))

    failed = 0
    for ok, msg in results:
        print(("PASS " if ok else "FAIL ") + msg)
        failed += not ok
    print(f"{len(results) - failed}/{len(results)} checks passed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
````
