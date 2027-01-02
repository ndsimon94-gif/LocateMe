"""
Make the English narration tracks for "Hear it in English".

For each story, every English line of its transcript is spoken by an AI voice
(Kokoro, an open-weight text-to-speech model, Apache 2.0, run locally), placed
at the moment the storyteller says it. The storyteller's own soundtrack stays
underneath, about 22 dB quieter than the English voice while it speaks (measured
per story, since recordings vary), and comes back up only in songs and pauses
longer than a few seconds, the way a documentary voice-over does. Songs (lines marked with ♪) are
left unspoken so the singing is heard.

The result is <slug>.en.m4a, exactly as long as the film, so the site can play
it in step with the picture (muted) or on its own in Listen.

Setup (once):
  python3 -m venv venv && venv/bin/pip install kokoro-onnx soundfile numpy
  curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
  curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin

Run (from lore/):
  npx tsx scripts/narration/export-transcripts.ts > /tmp/stories.json
  venv/bin/python scripts/narration/narrate.py /tmp/stories.json <audio-dir> <out-dir> \
      --model kokoro-v1.0.onnx --voices voices-v1.0.bin --voice bm_george [--only slug ...]

<audio-dir> holds the Listen soundtracks (<slug>.m4a), as uploaded to media.lorestories.org.
"""

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys

import numpy as np

SR = 48000
NARRATION_RMS = 0.1  # the English voice, about -20 dBFS
UNDER_DB = 22  # how far the storyteller sits below the English voice while it speaks
FADE = 0.5  # seconds for the dip to go down and come back up
BRIDGE = 3.0  # gaps between English lines shorter than this stay dipped
MAX_SPEED = 1.2
CATCH_UP_SPEED = 1.3  # when the English has fallen behind
JOIN_GAP = 1.2  # subtitle lines this close that split one sentence are read as one

NOTE = re.compile(
    r"unclear|uncertain|untranslated|no english|music|laugh|begins|sound of|unfinished|description|inaudible|applause",
    re.I,
)
LABEL = re.compile(r"^\[(interviewer|audience|in [a-z]+)\]\s*", re.I)


def clean(text: str) -> str | None:
    """What the narrator should say for one subtitle line, or None to stay silent."""
    t = text.strip()
    if "♪" in t:
        return None  # a song: let it be heard
    if re.fullmatch(r"\[[^\]]*\]", t) and not re.match(r"\[audience:", t, re.I):
        return None  # a whole-line editorial note
    t = LABEL.sub("", t)
    t = re.sub(r"\[audience:\s*([^\]]*)\]", r"\1", t, flags=re.I)

    def bracket(m: re.Match) -> str:
        inner = m.group(1)
        return "" if NOTE.search(inner) or re.fullmatch(r"audience|interviewer", inner, re.I) else inner

    t = re.sub(r"\[([^\]]*)\]", bracket, t)
    t = re.sub(r"\(([^)]*)\)", r"\1", t)
    t = t.replace(" / ", " ").replace("/", " ")
    t = re.sub(r"\s+", " ", t).strip()
    t = re.sub(r"\s+([,.!?;:])", r"\1", t)
    return t if re.search(r"\w", t) else None


SENTENCE_END = re.compile(r"[.!?…:;][\"'”’)\]]*$")
CONTINUES = re.compile(r"([,;:—–-]|\b(and|but|or|the|a|an|of|to|in|on|at|with|that|who|which|when|because|so|for|from|his|her|their|my|our|was|were|is|are))$", re.I)
OPENER = re.compile(
    r"^(once upon a time|long,? long ago|long ago|a long time ago|in the (old|earliest) days|there (was|were|lived) once|once,? there|"
    r"this is the (old )?(story|tale)|let me tell|let'?s begin|i will tell|i'?ll tell|i('m| am) going to tell|now i('ll| will)? ?tell|"
    r"we are going to hear|the story (i will tell|is about)|my story)",
    re.I,
)
CLOSER = re.compile(r"^(and )?(that('s| is| was) (the end|all|it|how|why|the story)|the end|so that('s| is) (how|why)|this is (how|why))", re.I)

# Pauses before a line, in seconds: how a reader would breathe between the parts of a story.
PAUSE = {"line": 0.3, "dialogue": 0.45, "paragraph": 0.65, "turn": 1.0, "heading": 1.2}


def words_of(t: str) -> set[str]:
    return set(re.findall(r"[a-z]{3,}", t.lower()))


def is_heading(text: str, title: str, first: bool = False) -> bool:
    """A title line shown on screen, like "Anansi and Wisdom": read on its own."""
    if not first or SENTENCE_END.search(text) or text.endswith(","):
        return False
    tw, w = words_of(title), words_of(text)
    if tw and len(tw & w) / len(tw) >= 0.8 and len(w) <= len(tw) + 2:
        return True
    toks = text.split()
    major = [t for t in toks if len(t) > 3]
    return (
        0 < len(toks) <= 6
        and toks[0][0].isupper()
        and not re.match(r"(I|I'm|I’m|Thank|Hello|Hi|Greetings|Okay|Ok|Yes|So)\b", text)
        and bool(major)
        and all(t[0].isupper() for t in major)
    )


def parts(segs: list[dict], title: str) -> list[dict]:
    """
    Group the subtitle lines into what a reader would say in one breath, and
    mark the pause before each: headings stand alone; a line that only
    continues the sentence before it is joined to it; a new speaker, a new
    paragraph, the start of the tale and its closing words get longer pauses.
    """
    out: list[dict] = []
    prev_end = None
    after_heading = False
    for s in segs:
        text = clean(s["english"])
        if not text:
            out.append({"start": s["start"], "end": s["end"], "text": None, "pause": 0})
            prev_end = s["end"]
            continue
        heading = is_heading(text, title, first=not any(o["text"] for o in out))
        gap = s["start"] - prev_end if prev_end is not None else 99
        prev = out[-1] if out else None
        if (
            prev
            and prev["text"]
            and not prev["heading"]
            and not heading
            and not SENTENCE_END.search(prev["text"])
            and (text[0].islower() or CONTINUES.search(prev["text"]))
            and gap < JOIN_GAP
            and not OPENER.match(text)
            and len(prev["text"]) + len(text) < 320
        ):
            prev["text"] += " " + text
            prev["end"] = s["end"]
        else:
            if heading or after_heading:
                pause = PAUSE["heading"]
            elif OPENER.match(text) or CLOSER.match(text):
                pause = PAUSE["turn"]
            elif text[0] in "\"“‘'":
                pause = PAUSE["dialogue"]
            elif gap >= 1.5:
                pause = PAUSE["paragraph"]
            else:
                pause = PAUSE["line"]
            out.append({"start": s["start"], "end": s["end"], "text": text, "pause": pause, "heading": heading})
            after_heading = heading
        prev_end = s["end"]
    return out


def spoken_language(name: str) -> str:
    return re.sub(r"\s*\(.*?\)", "", name).strip()


def intro(story: dict, card: dict | None, say, first_line: float) -> list[dict]:
    """
    The opening cards, read while each is on screen: the title, who tells it,
    then the synopsis, each on its own with a pause between, all finished
    well before the storyteller begins.
    """
    title = story["title"].rstrip(".")
    title = title if title[-1:] in "?!" else title + "."
    lang = spoken_language(story.get("languageName", ""))
    teller = story.get("storyteller", "")
    if re.match(r"archive speaker|unknown|unnamed|anonymous", teller, re.I) or re.search(r"\b[A-Z]{2,}\d|\b[A-Z]\d{2,}\b|^speaker\b", teller, re.I):
        teller = ""  # a catalogue code, not a name: "Told in Teop." says enough
    verb = "Read" if (story.get("storytellerRole") or "").lower().startswith("read") else "Told"
    by = f"{verb} in {lang} by {teller}." if lang and teller else (f"{verb} by {teller}." if teller else (f"{verb} in {lang}." if lang else None))
    synopsis = (story.get("description") or "").strip() or None

    cards = [c for c in (card or {}).get("cards", []) if "logo" not in c["kinds"]]
    tcard = next((c for c in cards if "title" in c["kinds"]), cards[0] if cards else None)
    scard = next((c for c in cards if "synopsis" in c["kinds"] and c is not tcard), None)
    if not scard and tcard and cards.index(tcard) + 1 < len(cards):
        scard = cards[cards.index(tcard) + 1]  # the card after the title, when OCR can't read its italics
    start = tcard["start"] + 0.6 if tcard else 0.6
    limit = first_line - 0.9
    if limit - start < 2.5:
        return []

    def plan(texts: list[tuple[str, float | None]]) -> list[dict] | None:
        items, cursor = [], start
        for text, at in texts:
            d = len(say(text)) / SR
            t = max(at or cursor, cursor)
            items.append({"at": t, "text": text, "dur": d})
            cursor = t + d + 0.9
        return items if items and items[-1]["at"] + items[-1]["dur"] <= limit else None

    syn_at = scard["start"] + 0.6 if scard else None
    for texts in (
        [(title, start), (by, None), (synopsis, syn_at)],
        # The synopsis may start while the title card is still up, if that's what it takes to fit.
        [(title, start), (by, None), (synopsis, None)],
        [(title, start), (synopsis, syn_at)],
        [(title, start), (synopsis, None)],
        [(title, start), (by, None)],
        [(title, start)],
    ):
        texts = [(t, a) for t, a in texts if t]
        p = plan(texts)
        if p:
            return p
    return []


def decode(path: str) -> np.ndarray:
    raw = subprocess.run(
        # Some soundtracks have no packets over the silent title cards; keep the gap as silence
        # so the timeline matches the film's.
        ["ffmpeg", "-v", "error", "-i", path, "-af", "aresample=async=1:first_pts=0", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
        check=True,
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def resample(a: np.ndarray, sr: int) -> np.ndarray:
    if sr == SR:
        return a
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-ar", str(SR), "-f", "f32le", "-"],
        input=a.astype(np.float32).tobytes(),
        check=True,
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


class Voice:
    def __init__(self, model: str, voices: str, voice: str, speed: float, cache: str):
        from kokoro_onnx import Kokoro

        self.k = Kokoro(model, voices)
        self.voice = voice
        self.lang = "en-gb" if voice.startswith("b") else "en-us"
        self.speed = speed
        self.cache = cache
        os.makedirs(cache, exist_ok=True)

    def say(self, text: str, speed: float) -> np.ndarray:
        key = hashlib.sha1(f"{self.voice}|{speed:.3f}|{text}".encode()).hexdigest()
        path = os.path.join(self.cache, key + ".npy")
        if os.path.exists(path):
            return np.load(path)
        a, sr = self.k.create(text, voice=self.voice, speed=speed, lang=self.lang)
        a = resample(np.asarray(a, dtype=np.float32), sr)
        # Trim the model's leading and trailing silence so lines land on time.
        nz = np.flatnonzero(np.abs(a) > 0.01)
        if len(nz):
            a = a[max(0, nz[0] - int(0.02 * SR)) : nz[-1] + int(0.08 * SR)]
        np.save(path, a)
        return a


def narrate(story: dict, voice: Voice, audio_dir: str, out_dir: str, card: dict | None = None, read_cards: bool = False) -> dict:
    slug = story["slug"]
    orig = decode(os.path.join(audio_dir, f"{slug}.m4a"))
    n = len(orig)
    track = np.zeros(n, dtype=np.float32)
    active = np.zeros(n, dtype=np.float32)
    segs = parts(story["segments"], story["title"])
    first_line = next((s["start"] for s in segs if s["text"]), 0.0)
    # LORE rule: only the intro music is heard over the opening cards, so the
    # title, teller and synopsis are not read aloud unless --read-cards is given.
    opening = intro(story, card, lambda t: voice.say(t, voice.speed), first_line) if read_cards else []
    cursor = 0.0
    for it in opening:
        clip = voice.say(it["text"], voice.speed)
        a = int(it["at"] * SR)
        b = min(n, a + len(clip))
        track[a:b] += clip[: b - a]
        active[a:b] = 1.0
        cursor = b / SR
    # The first subtitle often repeats the title just read from the card.
    if opening and segs and segs[0]["text"] and segs[0].get("heading"):
        segs[0]["text"] = None
        if len(segs) > 1:
            segs[1]["pause"] = max(segs[1]["pause"], PAUSE["heading"])
    spoken = skipped = sped = 0
    worst_lag = 0.0
    for i, s in enumerate(segs):
        text = s["text"]
        if not text:
            skipped += 1
            continue
        nxt = next((x["start"] for x in segs[i + 1 :] if x["text"]), s["end"] + 2.0)
        behind = cursor + s["pause"] - s["start"]
        # Running behind the storyteller: shorter breaths and a little more pace, to catch up.
        pause = min(s["pause"], 0.2) if behind > 1.5 else s["pause"]
        cap = CATCH_UP_SPEED if behind > 1.5 else MAX_SPEED
        at = max(s["start"], cursor + pause)
        room = max(nxt, s["end"]) - at
        clip = voice.say(text, voice.speed)
        dur = len(clip) / SR
        if dur > room:
            speed = min(cap, voice.speed * dur / max(room, 0.1))
            if speed > voice.speed * 1.03:
                clip = voice.say(text, round(speed, 2))
                sped += 1
        a = int(at * SR)
        b = min(n, a + len(clip))
        if a >= n:
            break
        track[a:b] += clip[: b - a]
        active[a:b] = 1.0
        cursor = b / SR
        worst_lag = max(worst_lag, at - s["start"])
        spoken += 1

    # Level the voice, then dip the storyteller well under it with soft edges.
    rms = np.sqrt(np.mean(track[active > 0] ** 2)) if active.any() else 1.0
    track *= NARRATION_RMS / max(rms, 1e-6)
    # The recordings vary in loudness: measure the storyteller where the English is
    # spoken, and set the dip so they sit UNDER_DB below the voice on every story.
    def rms_of(a: np.ndarray) -> float:
        loud = a[np.abs(a) > 1e-4]
        return float(np.sqrt(np.mean(loud**2))) if len(loud) else 0.0

    orig_rms = rms_of(orig[active > 0]) or rms_of(orig) or 1.0
    full = float(np.clip(NARRATION_RMS * 0.8 / orig_rms, 0.3, 3.0))  # in songs and long pauses
    under = min(full, NARRATION_RMS * 10 ** (-UNDER_DB / 20) / orig_rms)
    # Keep it dipped through the short gaps between lines, so it doesn't jump back up.
    gap = int(BRIDGE * SR)
    idx = np.flatnonzero(np.diff(np.concatenate([[0], active, [0]])))
    starts, ends = idx[::2], idx[1::2]
    for e, s2 in zip(ends[:-1], starts[1:]):
        if s2 - e < gap:
            active[e:s2] = 1.0
    k = int(FADE * SR)
    kernel = np.ones(k, dtype=np.float32) / k
    env = np.convolve(active, kernel, mode="same")
    env = np.clip(env, 0, 1)
    gain = full - (full - under) * env
    mix = orig * gain + track
    peak = np.max(np.abs(mix))
    if peak > 0.97:
        mix *= 0.97 / peak

    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, f"{slug}.en.m4a")
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
         "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out],
        input=mix.astype(np.float32).tobytes(),
        check=True,
    )
    return {"slug": slug, "under_db": round(20 * np.log10(NARRATION_RMS / max(rms_of((orig * gain)[active > 0]), 1e-9)), 1), "intro": [it["text"][:40] for it in opening], "spoken": spoken, "skipped": skipped, "sped_up": sped, "worst_lag_s": round(worst_lag, 1)}


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("stories")
    p.add_argument("audio_dir")
    p.add_argument("out_dir")
    p.add_argument("--model", default="kokoro-v1.0.onnx")
    p.add_argument("--voices", default="voices-v1.0.bin")
    p.add_argument("--voice", default="bm_george")
    p.add_argument("--speed", type=float, default=1.0)
    p.add_argument("--cache", default=os.path.expanduser("~/.cache/lore-narration"))
    p.add_argument("--only", nargs="*")
    p.add_argument("--skip-existing", action="store_true")
    p.add_argument("--read-cards", action="store_true", help="read the title, teller and synopsis over the opening cards (off by default)")
    p.add_argument("--cards", help="output of cards.py: when the title and synopsis cards are on screen")
    a = p.parse_args()

    stories = json.load(open(a.stories))
    if a.only:
        stories = [s for s in stories if s["slug"] in a.only]
    voice = Voice(a.model, a.voices, a.voice, a.speed, a.cache)
    cards = {c["slug"]: c for c in json.load(open(a.cards))} if a.cards else {}
    for s in stories:
        if a.skip_existing and os.path.exists(os.path.join(a.out_dir, f"{s['slug']}.en.m4a")):
            continue
        print(json.dumps(narrate(s, voice, a.audio_dir, a.out_dir, cards.get(s["slug"]), a.read_cards)), flush=True)


if __name__ == "__main__":
    sys.exit(main())
