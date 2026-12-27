"""chunk_ev.py new.json out.json wrapPx size: split long subtitles into <=2-line chunks, timed by length;
spans extended 0.3 s each side (clamped) so they cover the old subtitles' rounded timings."""
import sys, json, re
from PIL import ImageFont
new = json.load(open(sys.argv[1])); WRAP = float(sys.argv[3]); SIZE = float(sys.argv[4])
F = ImageFont.truetype("/mnt/project-files/lore-bumpers/lower-third/editable-kit/fonts/InstrumentSans-Regular.ttf", SIZE)
def nlines(t):
    n, cur = 1, ""
    for w in t.split():
        c = (cur + " " + w).strip()
        if F.getlength(c) > WRAP and cur: n += 1; cur = w
        else: cur = c
    return n
def atoms(t):
    if nlines(t) <= 2: return [t]
    for pat in (r'(?:(?<=[.!?…])|(?<=[.!?…][”"’]))\s+', r'(?<=[,;:])\s+'):
        parts = re.split(pat, t)
        if len(parts) > 1: return [a for p in parts for a in atoms(p)]
    ws = t.split(); h = len(ws) // 2
    return atoms(" ".join(ws[:h])) + atoms(" ".join(ws[h:]))
def split(t):
    A = atoms(t); n = len(A)
    best = {0: (0, 0, 0, [])}  # i -> (chunks, short chunks, maxlen, cuts)
    for i in range(n):
        if i not in best: continue
        for j in range(i + 1, n + 1):
            c = " ".join(A[i:j])
            if nlines(c) > 2: break
            cand = (best[i][0] + 1, best[i][1] + (len(c) < 28), max(best[i][2], len(c)), best[i][3] + [c])
            if j not in best or cand[:3] < best[j][:3]: best[j] = cand
    return best[n][3]
ev = []
for i, e in enumerate(new):
    a = e["start"] - 0.3 if i == 0 or new[i-1]["end"] <= e["start"] - 0.6 else (new[i-1]["end"] + e["start"]) / 2
    b = e["end"] + 0.3 if i == len(new) - 1 or new[i+1]["start"] >= e["end"] + 0.6 else (e["end"] + new[i+1]["start"]) / 2
    a = max(a, e["start"] - 0.3); b = min(b, e["end"] + 0.3)
    ch = split(e["text"]); L = sum(len(c) for c in ch); t = a
    for c in ch:
        d = (b - a) * len(c) / L
        ev.append({"on": round(t, 3), "off": round(t + d, 3), "old": "x", "text": c, "seg": i}); t += d
json.dump(ev, open(sys.argv[2], "w"), ensure_ascii=False, indent=0)
short = [e for e in ev if e["off"] - e["on"] < 1.2]
print(len(new), "->", len(ev), "chunks; shortest", min(e["off"] - e["on"] for e in ev), "under 1.2s:", len(short))
for s in short: print("  ", s)
