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


def sentences(segs: list[dict]) -> list[dict]:
    """Join subtitle lines that split one sentence, so each sentence is read in one breath."""
    out: list[dict] = []
    for s in segs:
        text = clean(s["english"])
        if not text:
            out.append({"start": s["start"], "end": s["end"], "text": None})
            continue
        prev = out[-1] if out else None
        if (
            prev
            and prev["text"]
            and not SENTENCE_END.search(prev["text"])
            and s["start"] - prev["end"] < JOIN_GAP
            and len(prev["text"]) + len(text) < 320
        ):
            prev["text"] += " " + text
            prev["end"] = s["end"]
        else:
            out.append({"start": s["start"], "end": s["end"], "text": text})
    return out


def decode(path: str) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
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


def narrate(story: dict, voice: Voice, audio_dir: str, out_dir: str) -> dict:
    slug = story["slug"]
    orig = decode(os.path.join(audio_dir, f"{slug}.m4a"))
    n = len(orig)
    track = np.zeros(n, dtype=np.float32)
    active = np.zeros(n, dtype=np.float32)
    segs = sentences(story["segments"])
    cursor = 0.0
    spoken = skipped = sped = 0
    worst_lag = 0.0
    for i, s in enumerate(segs):
        text = s["text"]
        if not text:
            skipped += 1
            continue
        nxt = segs[i + 1]["start"] if i + 1 < len(segs) else s["end"] + 2.0
        at = max(s["start"], cursor + 0.12)
        room = max(nxt, s["end"]) - at
        clip = voice.say(text, voice.speed)
        dur = len(clip) / SR
        if dur > room > 0:
            speed = min(MAX_SPEED, voice.speed * dur / room)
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
    return {"slug": slug, "under_db": round(20 * np.log10(NARRATION_RMS / max(rms_of((orig * gain)[active > 0]), 1e-9)), 1), "spoken": spoken, "skipped": skipped, "sped_up": sped, "worst_lag_s": round(worst_lag, 1)}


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
    a = p.parse_args()

    stories = json.load(open(a.stories))
    if a.only:
        stories = [s for s in stories if s["slug"] in a.only]
    voice = Voice(a.model, a.voices, a.voice, a.speed, a.cache)
    for s in stories:
        if a.skip_existing and os.path.exists(os.path.join(a.out_dir, f"{s['slug']}.en.m4a")):
            continue
        print(json.dumps(narrate(s, voice, a.audio_dir, a.out_dir)), flush=True)


if __name__ == "__main__":
    sys.exit(main())
