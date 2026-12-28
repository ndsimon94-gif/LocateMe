"""
Find the title cards at the start of each film, and what they show, so the
narrator can read the title, the storyteller and the synopsis while each card
is on screen, with a pause between them, before the story itself begins.

Every LORE film opens on dark cards (sometimes after the LORE logo): one card
with everything, or a title card followed by a synopsis card. Their layout
varies, so this reads the frames instead of assuming timings: it splits the
opening into still stretches, keeps the dark ones before the picture starts,
and reads each with Tesseract OCR only to tell which part it shows (logo,
title, storyteller, synopsis). The words spoken come from the story record.

Run (from lore/): python3 scripts/narration/cards.py /tmp/stories.json <films-dir> > /tmp/cards.json
Needs ffmpeg and tesseract on the path.
"""

import json
import re
import subprocess
import sys

import numpy as np

FPS = 2
W, H = 320, 180


def frames(path: str, until: float) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-t", f"{until:.2f}", "-i", path, "-vf", f"fps={FPS},scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
        check=True,
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.uint8).reshape(-1, H, W)


def ocr(path: str, t: float) -> str:
    png = subprocess.run(
        ["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", path, "-frames:v", "1", "-vf", "scale=1920:-2,format=gray,negate", "-f", "image2", "-c:v", "png", "-"],
        check=True,
        capture_output=True,
    ).stdout
    out = subprocess.run(["tesseract", "stdin", "stdout", "--psm", "6"], input=png, capture_output=True).stdout.decode("utf8", "replace")
    return re.sub(r"\s+", " ", out).strip()


def words(s: str) -> set[str]:
    return {w for w in re.findall(r"[a-z]{3,}", s.lower())}


def analyse(story: dict, path: str) -> dict:
    first = story["segments"][0]["start"] if story["segments"] else 30.0
    f = frames(path, first + 0.5).astype(np.int16)
    n = len(f)
    if n == 0:
        return {"slug": story["slug"], "cards": [], "picture": 0.0}
    luma = f.reshape(n, -1).mean(1)
    spread = f.reshape(n, -1).std(1)
    # A card is dark with a little bright text; the picture is brighter or busier.
    dark = (luma < 32) & (spread < 40)
    picture = next((i for i in range(n) if not dark[i] and all(not dark[j] for j in range(i, min(n, i + 3)))), n)
    # Split the dark opening into still stretches.
    cuts = [0]
    for i in range(1, picture):
        if np.abs(f[i] - f[i - 1]).mean() > 1.2 and i - cuts[-1] >= 2:
            cuts.append(i)
    cuts.append(picture)
    cards = []
    syn = words(story.get("description", ""))
    title = words(story["title"])
    teller = words(story.get("storyteller", ""))
    for a, b in zip(cuts, cuts[1:]):
        if b - a < 3:  # under 1.5 s: a fade, not a card
            continue
        mid = (a + b) / 2 / FPS
        text = ocr(path, mid)
        tw = words(text)
        kinds = []
        if title and len(title & tw) / len(title) >= 0.6:
            kinds.append("title")
        if re.search(r"told by|read by|narrated by", text, re.I) or (teller and len(teller & tw) / len(teller) >= 0.6):
            kinds.append("teller")
        if syn and len(syn & tw) / len(syn) >= 0.35:
            kinds.append("synopsis")
        if not kinds and re.search(r"living oral record", text, re.I):
            kinds.append("logo")
        cards.append({"start": a / FPS, "end": b / FPS, "kinds": kinds, "ocr": text[:200]})
    # Neighbouring stretches showing the same card (a cut on a fade) are one card.
    merged: list[dict] = []
    for c in cards:
        if merged and merged[-1]["kinds"] == c["kinds"] and c["start"] - merged[-1]["end"] < 1.0:
            merged[-1]["end"] = c["end"]
        else:
            merged.append(c)
    return {"slug": story["slug"], "first_line": first, "picture": picture / FPS, "cards": merged}


def main() -> None:
    stories = json.load(open(sys.argv[1]))
    films = sys.argv[2]
    out = []
    for s in stories:
        r = analyse(s, f"{films}/{s['slug']}.mp4")
        print(json.dumps({"slug": r["slug"], "picture": r["picture"], "cards": [(c["start"], c["end"], c["kinds"]) for c in r["cards"]]}), file=sys.stderr, flush=True)
        out.append(r)
    json.dump(out, sys.stdout, indent=1, ensure_ascii=False)


if __name__ == "__main__":
    main()
