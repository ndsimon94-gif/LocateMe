"""Replace a film's burned-in English subtitles.

resub.py old.json new.json workdir
old/new: [{"start","end","text"}]. Each old subtitle box is covered by an opaque box in the
same style (Instrument Sans, white on dark, bottom at y=1029), sized to hold both the old box
(estimated from the old text with a safety margin) and the new text. Writes workdir/list.txt,
a concat list of transparent 1920x1080 PNGs for one ffmpeg overlay.
"""
import sys, json, os
from PIL import Image, ImageDraw, ImageFont

old = json.load(open(sys.argv[1])); new = json.load(open(sys.argv[2])); wd = sys.argv[3]
os.makedirs(wd, exist_ok=True)
FONT = ImageFont.truetype("/mnt/project-files/lore-bumpers/lower-third/editable-kit/fonts/InstrumentSans-" + os.environ.get("SUB_WEIGHT", "Regular") + ".ttf", float(os.environ.get("SUB_SIZE", "41.5")))
NEW_WRAP = float(os.environ.get("SUB_WRAP", "818"))
OLD_WRAPS = [float(x) for x in os.environ.get("SUB_OLDWRAPS", "815,818,821").split(",")]
W, H = 1920, 1080
BOTTOM, LINE_H, PAD_X, PAD_Y, RADIUS = 1029, int(os.environ.get("SUB_LINE", "54")), 34, 12, 9
BOX = (28, 25, 25, 255)

def wrap(text, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if FONT.getlength(t) <= maxw or not cur: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def box_for(lines):
    w = max(FONT.getlength(l) for l in lines)
    h = len(lines) * LINE_H + 25
    return [W / 2 - w / 2 - PAD_X, BOTTOM - h, W / 2 + w / 2 + PAD_X, BOTTOM]

def old_cover(text):
    # the old subtitles wrapped somewhere between 762 and 821 px: cover the larger box either way
    bs = [box_for(wrap(text, m)) for m in OLD_WRAPS]
    return [min(b[0] for b in bs) - 6, min(b[1] for b in bs) - 6, max(b[2] for b in bs) + 6, BOTTOM + 4]

def balance(text, maxw=800):
    lines = wrap(text, maxw)
    if len(lines) == 2:  # even out two-line subtitles
        best = None
        ws = text.split()
        for i in range(1, len(ws)):
            a, b = " ".join(ws[:i]), " ".join(ws[i:])
            m = max(FONT.getlength(a), FONT.getlength(b))
            if m <= maxw and (best is None or m < best[0]): best = (m, [a, b])
        if best: lines = best[1]
    return lines

# timeline: events carry on/off (when the old box is on screen), old text and new text
ev = sorted(new, key=lambda e: e["on"])
if os.environ.get("SUB_ONLY_CHANGED"): ev = [e for e in ev if e["text"] != e["old"]]
segs, t = [], 0.0
for e in ev:
    if e["on"] > t + 1e-6: segs.append((t, e["on"], (), None))
    segs.append((e["on"], e["off"], (e["old"],) if e.get("old") else (), e["text"]))
    t = e["off"]
merged = segs + [(t, t + 0.04, (), None)]
cache, lines_out, warn = {}, [], 0
blank = os.path.join(wd, "blank.png"); Image.new("RGBA", (W, H), (0, 0, 0, 0)).save(blank)
for a, b, otexts, ntext in merged:
    key = (otexts, ntext)
    if not otexts and not ntext: path = blank
    elif otexts and not ntext: raise SystemExit(f"old subtitle with no new text at {a}")
    elif key in cache: path = cache[key]
    else:
        FIX = os.environ.get("SUB_FIXED")
        rects = [[float(v) for v in FIX.split(",")]] if FIX else [old_cover(t) for t in otexts]
        nl = wrap(ntext, NEW_WRAP) if ntext else None
        if nl: rects.append(box_for(nl))
        if otexts and not ntext: warn += 1
        x0 = min(r[0] for r in rects); y0 = min(r[1] for r in rects); x1 = max(r[2] for r in rects); y1 = max(r[3] for r in rects)
        im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        d.rounded_rectangle([x0, y0, x1, y1], RADIUS, fill=BOX)
        if nl:
            top = y1 - 6 - PAD_Y - len(nl) * LINE_H + 2 if otexts else y0 + PAD_Y - 2
            # vertically: keep text sitting at the bottom of the box like the originals
            top = BOTTOM - PAD_Y - len(nl) * LINE_H + 4
            if os.environ.get("SUB_FIXED"): top = (y0 + y1) / 2 - len(nl) * LINE_H / 2
            for i, l in enumerate(nl):
                d.text((W / 2, top + i * LINE_H + LINE_H / 2), l, font=FONT, fill=(255, 255, 255, 255), anchor="mm")
        path = os.path.join(wd, f"s{len(cache):04d}.png"); im.save(path); cache[key] = path
    lines_out.append(f"file '{path}'\nduration {b - a:.3f}")
lines_out.append(f"file '{blank}'\nduration 1.000\nfile '{blank}'")
open(os.path.join(wd, "list.txt"), "w").write("\n".join(lines_out) + "\n")
print("segments", len(merged), "images", len(cache), "old-without-new", warn)
