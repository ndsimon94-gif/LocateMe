"""Find exact on/off frames of each burned-in subtitle. timing.py film.mp4 in.json out.json"""
import sys, json, subprocess, numpy as np
film, inp, out = sys.argv[1:4]
ev = json.load(open(inp))
X0, Y0, CW, CH = 360, 840, 1200, 196  # covers 3-line boxes
p = subprocess.run(["ffmpeg", "-v", "error", "-i", film, "-vf", f"crop={CW}:{CH}:{X0}:{Y0},scale={CW//2}:{CH//2},format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
fr = np.frombuffer(p, np.uint8).reshape(-1, CH // 2, CW // 2)
n = len(fr); fps = 25.0
white = fr > 225
def sim(i, ref):
    m = white[i]; inter = (m & ref).sum(); uni = (m | ref).sum()
    return inter / max(uni, 1)
res = []
for e in ev:
    s, t = e["start"], e["end"]
    mid = int((s + t) / 2 * fps)
    ref = white[mid]
    if ref.sum() < 30:  # try other points
        for q in (0.3, 0.7):
            k = int((s + q * (t - s)) * fps)
            if white[k].sum() >= 30: ref = white[k]; mid = k; break
    a = mid
    while a > 0 and sim(a - 1, ref) > 0.45: a -= 1
    b = mid
    while b < n - 1 and sim(b + 1, ref) > 0.45: b += 1
    e2 = dict(e); e2["on"] = a / fps; e2["off"] = (b + 1) / fps
    res.append(e2)
    flag = "" if abs(e2["on"] - s) < 0.6 and abs(e2["off"] - t) < 0.6 else "  <-- check"
    print(f'{s:7.2f}-{t:7.2f}  ->  {e2["on"]:7.2f}-{e2["off"]:7.2f}{flag}  {e["text"][:40]}')
json.dump(res, open(out, "w"), ensure_ascii=False, indent=0)
