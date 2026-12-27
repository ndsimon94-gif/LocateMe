"""events.py old_t.json new_texts.json out.json: pair detected on/off with the new texts (same count),
falling back to transcript times +-0.3 (clamped between neighbours) where detection looked wrong."""
import sys, json
old = json.load(open(sys.argv[1])); new = json.load(open(sys.argv[2]))
assert len(old) == len(new), (len(old), len(new))
out = []
for i, (o, n) in enumerate(zip(old, new)):
    good = abs(o["on"] - o["start"]) < 0.6 and abs(o["off"] - o["end"]) < 0.6
    on, off = (o["on"], o["off"]) if good else (o["start"] - 0.3, o["end"] + 0.3)
    out.append({"on": on, "off": off, "old": o["text"], "text": n["text"] if isinstance(n, dict) else n})
for a, b in zip(out, out[1:]):  # no overlaps
    if a["off"] > b["on"]:
        m = (a["off"] + b["on"]) / 2 if True else 0
        a["off"] = b["on"] = round(m, 3)
json.dump(out, open(sys.argv[3], "w"), ensure_ascii=False, indent=0)
print(len(out))
