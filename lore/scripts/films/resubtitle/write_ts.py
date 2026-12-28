"""write_ts.py transcript.ts events.json "new header sentence" -> rewrites segments and the first header line"""
import sys, json, re
p, evp, header = sys.argv[1:4]
src = open(p).read()
ev = json.load(open(evp))
name = re.search(r"export const (\w+): TranscriptSegment\[\] = \[", src).group(1)
head = src[:src.index("export const")]
head = re.sub(r"/\*\*\n \* .*?\n", "/**\n * " + header + "\n", head, count=1, flags=re.S)
head = head.replace(" * Read from the English subtitles burned into the film, line by line, with\n * their on-screen timings (to the nearest half second). Check against the\n * film before treating it as final.\n",
                    " * Matches the English subtitles burned into the film, line by line, with their\n * on-screen timings.\n")
def r(x): return round(x * 10) / 10
lines = [f'  {{ start: {r(e["on"])}, end: {r(e["off"])}, english: {json.dumps(e["text"], ensure_ascii=False)} }},' for e in ev]
open(p, "w").write(head + f"export const {name}: TranscriptSegment[] = [\n" + "\n".join(lines) + "\n];\n")
print(p, len(ev))
