"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { sitePath } from "@/lib/preview";
import styles from "./PodcastPlayer.module.css";

export type PodcastTrack = {
  id: string;
  /** "Episode 1", "Trailer" */
  kicker: string;
  title: string;
  src: string;
  duration: number;
  cover: string;
};

type Ctx = {
  current?: PodcastTrack;
  playing: boolean;
  time: number;
  play: (id: string, at?: number) => void;
  toggle: (id: string) => void;
};

const PlayerContext = createContext<Ctx | null>(null);

function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer outside PodcastPlayer");
  return ctx;
}

export function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

/**
 * One audio element for the whole page. Episode buttons and chapter links play
 * through it, and a bar along the bottom of the screen shows what is playing.
 */
export function PodcastPlayer({ tracks, children }: { tracks: PodcastTrack[]; children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [currentId, setCurrentId] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const pendingSeek = useRef<number | null>(null);
  const current = tracks.find((t) => t.id === currentId);

  const play = useCallback(
    (id: string, at?: number) => {
      const el = audio.current;
      const track = tracks.find((t) => t.id === id);
      if (!el || !track) return;
      if (id !== currentId) {
        setCurrentId(id);
        setTime(at ?? 0);
        el.src = sitePath(track.src);
        pendingSeek.current = at ?? null;
        el.load();
      } else if (at !== undefined) {
        el.currentTime = at;
        setTime(at);
      }
      void el.play().catch(() => setPlaying(false));
    },
    [tracks, currentId],
  );

  const toggle = useCallback(
    (id: string) => {
      const el = audio.current;
      if (el && id === currentId && !el.paused) el.pause();
      else play(id);
    },
    [currentId, play],
  );

  // Media keys and the lock screen show the episode being played.
  useEffect(() => {
    if (!current || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.title,
      artist: "LORE",
      album: current.kicker,
      artwork: [{ src: current.cover, sizes: "800x800", type: "image/webp" }],
    });
  }, [current]);

  const value = useMemo(() => ({ current, playing, time, play, toggle }), [current, playing, time, play, toggle]);
  const duration = current?.duration ?? 0;

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audio}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          if (pendingSeek.current !== null) {
            e.currentTarget.currentTime = pendingSeek.current;
            pendingSeek.current = null;
          }
        }}
        suppressHydrationWarning
      />
      {current && <div className={styles.spacer} aria-hidden="true" />}
      {current && (
        <div className={`dark ${styles.bar}`} role="region" aria-label="Podcast player">
          <img src={current.cover} alt="" width={56} height={56} className={styles.barCover} />
          <button type="button" className={styles.barPlay} onClick={() => toggle(current.id)} aria-label={playing ? "Pause" : "Play"}>
            <PlayIcon playing={playing} />
          </button>
          <div className={styles.barInfo}>
            <p className={styles.barKicker}>{current.kicker}</p>
            <p className={styles.barTitle}>{current.title}</p>
          </div>
          <div className={styles.barSeek}>
            <span>{clock(time)}</span>
            <input
              type="range"
              min={0}
              max={duration}
              step={1}
              value={Math.min(time, duration)}
              onChange={(e) => play(current.id, Number(e.target.value))}
              aria-label="Position"
              aria-valuetext={`${clock(time)} of ${clock(duration)}`}
              style={{ ["--p" as string]: `${duration ? (Math.min(time, duration) / duration) * 100 : 0}%` }}
            />
            <span>{clock(duration)}</span>
          </div>
          <button type="button" className={styles.barSkip} onClick={() => play(current.id, Math.max(0, time - 15))} aria-label="Back 15 seconds">
            −15
          </button>
          <button type="button" className={styles.barSkip} onClick={() => play(current.id, Math.min(duration, time + 30))} aria-label="Forward 30 seconds">
            +30
          </button>
        </div>
      )}
    </PlayerContext.Provider>
  );
}

function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /> : <path d="M8 5.5v13l10-6.5z" fill="currentColor" />}
    </svg>
  );
}

/** The big "Play episode" button. */
export function PlayButton({ id, label, detail }: { id: string; label: string; detail?: string }) {
  const { current, playing, toggle } = usePlayer();
  const on = current?.id === id && playing;
  return (
    <button type="button" className={styles.play} onClick={() => toggle(id)} aria-pressed={on}>
      <span className={styles.playIcon}>
        <PlayIcon playing={on} />
      </span>
      <span>
        {on ? "Pause" : current?.id === id ? "Resume" : label}
        {detail && <small>{detail}</small>}
      </span>
    </button>
  );
}

/** A chapter's start time, as a button that plays the episode from there. */
export function ChapterTime({ id, start, title }: { id: string; start: number; title: string }) {
  const { current, time, play } = usePlayer();
  return (
    <button type="button" className={styles.chapterTime} onClick={() => play(id, start)} aria-label={`Play from ${clock(start)}: ${title}`} data-on={current?.id === id && time >= start ? "" : undefined}>
      {clock(start)}
    </button>
  );
}
