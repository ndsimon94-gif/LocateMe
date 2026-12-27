"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { TranscriptSegment } from "@/data/types";

/**
 * Shared playback state for a story page, so the player, its subtitles,
 * the read-along panel and the full transcript all move together.
 *
 * When a story has a real video, the <video> element drives `time`; in
 * "listen" mode its soundtrack (a separate, much smaller audio file) does,
 * so a story can be heard with the screen off or the phone in a pocket.
 * Until then (demo records) a gentle simulated clock does, so subtitles
 * and transcript sync can be experienced.
 */
interface PlaybackState {
  time: number;
  duration: number;
  playing: boolean;
  simulated: boolean;
  segments: TranscriptSegment[];
  activeIndex: number;
  captionLang: string; // "off" | "original" | "en" | other code
  setCaptionLang: (l: string) => void;
  play: () => void;
  pause: () => void;
  seek: (t: number) => void;
  registerVideo: (v: HTMLVideoElement | null) => void;
  registerAudio: (a: HTMLAudioElement | null) => void;
  /** Watch the film, or listen to its soundtrack alone. */
  mode: PlayMode;
  setMode: (m: PlayMode) => void;
  canListen: boolean;
  readAlong: boolean;
  setReadAlong: (v: boolean) => void;
}

export type PlayMode = "watch" | "listen";
const MODE_KEY = "lore-play-mode";

const Ctx = createContext<PlaybackState | null>(null);

export function usePlayback() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePlayback must be used inside <PlaybackProvider>");
  return c;
}

export function lineFor(seg: TranscriptSegment, lang: string): string | undefined {
  if (lang === "off") return undefined;
  if (lang === "original") return seg.original;
  if (lang === "en") return seg.english;
  return seg.translations?.[lang];
}

export function PlaybackProvider({
  segments,
  duration,
  hasVideo,
  hasAudio = false,
  initialCaptions = "en",
  children,
}: {
  segments: TranscriptSegment[];
  duration: number;
  hasVideo: boolean;
  hasAudio?: boolean;
  /** "off" for films whose subtitles are already in the picture. */
  initialCaptions?: string;
  children: ReactNode;
}) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [captionLang, setCaptionLang] = useState(initialCaptions);
  const [readAlong, setReadAlong] = useState(false);
  const [dur, setDur] = useState(duration);
  const video = useRef<HTMLVideoElement | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const [mode, setModeState] = useState<PlayMode>("watch");
  const modeRef = useRef<PlayMode>("watch");
  /** The element that is playing now: the soundtrack when listening, else the film. */
  const media = useCallback(
    (): HTMLMediaElement | null => (modeRef.current === "listen" && audio.current ? audio.current : video.current),
    [],
  );

  // A listener who chose to listen keeps listening from story to story; ?listen opens a story that way.
  useEffect(() => {
    if (!hasAudio) return;
    let m: PlayMode | null = null;
    try {
      const q = new URLSearchParams(window.location.search);
      // With no connection the film can't play, but a saved soundtrack can.
      if (q.has("listen") || !navigator.onLine) m = "listen";
      else if (q.has("watch")) m = "watch";
      else m = window.localStorage.getItem(MODE_KEY) === "listen" ? "listen" : null;
    } catch {}
    if (m) {
      modeRef.current = m;
      setModeState(m);
    }
  }, [hasAudio]);

  // Simulated clock for records without a recording.
  useEffect(() => {
    if (hasVideo || !playing) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setTime((t) => {
        const n = t + dt;
        if (n >= dur) {
          setPlaying(false);
          return dur;
        }
        return n;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hasVideo, playing, dur]);

  // Both elements report in, but only the one in use moves the shared clock.
  const listen = useCallback((el: HTMLMediaElement) => {
    const mine = () => media() === el;
    el.addEventListener("timeupdate", () => mine() && setTime(el.currentTime));
    el.addEventListener("play", () => mine() && setPlaying(true));
    el.addEventListener("pause", () => mine() && setPlaying(false));
    el.addEventListener("ended", () => mine() && setPlaying(false));
    el.addEventListener("loadedmetadata", () => mine() && Number.isFinite(el.duration) && setDur(el.duration));
  }, [media]);
  const registerVideo = useCallback(
    (v: HTMLVideoElement | null) => {
      video.current = v;
      if (v) listen(v);
    },
    [listen],
  );
  const registerAudio = useCallback(
    (a: HTMLAudioElement | null) => {
      audio.current = a;
      if (a) listen(a);
    },
    [listen],
  );

  // Switching carries on from the same moment, still playing if it was.
  const setMode = useCallback(
    (m: PlayMode) => {
      if (m === modeRef.current || (m === "listen" && !audio.current)) return;
      const from = media();
      const wasPlaying = !!from && !from.paused;
      const at = from ? from.currentTime : 0;
      from?.pause();
      modeRef.current = m;
      setModeState(m);
      const to = media();
      if (to) {
        to.currentTime = at;
        if (wasPlaying) void to.play();
      }
      setPlaying(wasPlaying);
      try {
        window.localStorage.setItem(MODE_KEY, m);
      } catch {}
    },
    [media],
  );

  const play = useCallback(() => {
    const el = media();
    if (el) void el.play();
    else setPlaying(true);
    setTime((t) => (t >= dur ? 0 : t));
  }, [dur, media]);
  const pause = useCallback(() => {
    const el = media();
    if (el) el.pause();
    else setPlaying(false);
  }, [media]);
  const seek = useCallback(
    (t: number) => {
      const c = Math.max(0, Math.min(dur, t));
      const el = media();
      if (el) el.currentTime = c;
      setTime(c);
    },
    [dur, media],
  );

  const activeIndex = useMemo(() => segments.findIndex((s) => time >= s.start && time < s.end), [segments, time]);

  const value = useMemo<PlaybackState>(
    () => ({
      time,
      duration: dur,
      playing,
      simulated: !hasVideo,
      segments,
      activeIndex,
      captionLang,
      setCaptionLang,
      play,
      pause,
      seek,
      registerVideo,
      registerAudio,
      mode,
      setMode,
      canListen: hasAudio,
      readAlong,
      setReadAlong,
    }),
    [time, dur, playing, hasVideo, hasAudio, segments, activeIndex, captionLang, play, pause, seek, registerVideo, registerAudio, mode, setMode, readAlong],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
