"use client";

import { useEffect, useRef, useState } from "react";
import type { Language, StoryImage, StoryMedia } from "@/data/types";
import { formatDuration } from "@/lib/stories";
import { sitePath } from "@/lib/preview";
import { Still } from "../Still";
import { lineFor, usePlayback } from "./Playback";
import styles from "./StoryPlayer.module.css";

/**
 * The film. Large, quiet, and uncluttered: a single play control, subtitles
 * set generously for reading, and an optional read-along transcript beside
 * (or, on phones, beneath) the picture.
 *
 * Every story can also be listened to: "Listen" swaps the film for its
 * soundtrack alone, shows the English of each line as it is spoken over a
 * still from the film, and keeps playing with the screen locked.
 *
 * Where a story has an English narration, "English voice" lets it be heard
 * in English instead of read: an AI voice speaks the translation over the
 * storyteller, whose own voice stays audible underneath. It is always
 * labelled as an AI voice.
 */
export function StoryPlayer({
  media,
  narration,
  poster,
  title,
  storyteller,
  language,
  subtitleLanguages,
  hasOriginalText,
  listenImage,
}: {
  media: StoryMedia;
  /** English narration track (AI voice), when there is one. */
  narration?: string;
  poster: StoryImage;
  /** Shown behind the words while listening. */
  listenImage?: StoryImage;
  title: string;
  storyteller: string;
  language: Language;
  subtitleLanguages: Language[];
  hasOriginalText: boolean;
}) {
  const pb = usePlayback();
  const [started, setStarted] = useState(false);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frame = useRef<HTMLDivElement>(null);

  const listening = pb.mode === "listen";
  const seg = pb.activeIndex >= 0 ? pb.segments[pb.activeIndex] : undefined;
  const caption = seg ? lineFor(seg, pb.captionLang) : undefined;
  // While listening, the words are the picture: always shown, in English unless another language is chosen.
  const spokenLang = pb.captionLang === "off" ? "en" : pb.captionLang;
  const spoken = seg ? (lineFor(seg, spokenLang) ?? seg.english) : undefined;

  // Lock-screen and headphone controls, with the story's title and thumbnail.
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || !started) return;
    const ms = navigator.mediaSession;
    try {
      ms.metadata = new MediaMetadata({
        title,
        artist: `Told by ${storyteller}`,
        album: "LORE · Living Oral Record Exchange",
        artwork: poster.src ? [{ src: new URL(sitePath(poster.src), window.location.href).href, sizes: "1280x720", type: "image/jpeg" }] : [],
      });
      ms.setActionHandler("play", () => pb.play());
      ms.setActionHandler("pause", () => pb.pause());
      ms.setActionHandler("seekbackward", () => pb.seek(pb.time - 10));
      ms.setActionHandler("seekforward", () => pb.seek(pb.time + 10));
      ms.setActionHandler("seekto", (d) => d.seekTime != null && pb.seek(d.seekTime));
    } catch {}
  }, [started, title, storyteller, poster.src, pb]);

  // Controls fade away while watching, and return on any movement.
  const wake = () => {
    setIdle(false);
    if (idleTimer.current) clearTimeout(idleTimer.current);
    if (pb.playing) idleTimer.current = setTimeout(() => setIdle(true), 2800);
  };
  useEffect(() => {
    if (!pb.playing) setIdle(false);
    else wake();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pb.playing]);

  const toggle = () => {
    setStarted(true);
    if (pb.playing) pb.pause();
    else pb.play();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;
    if (e.key === " " || e.key === "k") {
      e.preventDefault();
      toggle();
    } else if (e.key === "ArrowRight") pb.seek(pb.time + 5);
    else if (e.key === "ArrowLeft") pb.seek(pb.time - 5);
  };

  const fullscreen = () => {
    const el = frame.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.();
  };

  const captionOptions = [
    ...(hasOriginalText && language.code !== "en" ? [{ value: "original", label: `${language.endonym ?? language.name} (original)` }] : []),
    ...subtitleLanguages.map((l) => ({ value: l.code, label: l.name })),
    { value: "off", label: "Off" },
  ];

  const pct = (pb.time / pb.duration) * 100;

  return (
    <div className={`${styles.stage} ${pb.readAlong ? styles.withPanel : ""}`}>
      <div
        ref={frame}
        className={`${styles.frame} ${idle ? styles.idle : ""} ${listening ? styles.listening : ""}`}
        onPointerMove={wake}
        onKeyDown={onKey}
        role="region"
        aria-label={`${listening ? "Listening to" : "Film:"} ${title}, told by ${storyteller}`}
      >
        {pb.canListen && media.audio && (
          <audio ref={pb.registerAudio} src={sitePath(media.audio)} preload="none" suppressHydrationWarning />
        )}
        {pb.canEnglish && narration && (
          <audio ref={pb.registerNarration} src={sitePath(narration)} preload="none" suppressHydrationWarning />
        )}
        {media.src ? (
          <video
            ref={pb.registerVideo}
            className={styles.video}
            src={sitePath(media.src)}
            poster={media.poster && sitePath(media.poster)}
            suppressHydrationWarning
            playsInline
            preload="metadata"
            onClick={toggle}
          >
            {/* Native tracks remain available to assistive tech and fullscreen on iOS. */}
            {Object.entries(media.subtitles ?? {}).map(([code, src]) => (
              <track key={code} kind="subtitles" srcLang={code} src={src} label={code} />
            ))}
          </video>
        ) : (
          <button type="button" className={styles.posterBtn} onClick={toggle} aria-label={pb.playing ? "Pause" : "Play the story"} tabIndex={-1}>
            <Still image={poster} className={`${styles.poster} ${pb.playing ? styles.posterPlaying : ""}`} priority />
          </button>
        )}

        {listening && (
          <div className={styles.listenView} onClick={toggle}>
            {listenImage && <Still image={listenImage} className={`${styles.listenStill} ${pb.playing ? styles.listenDrift : ""}`} />}
            <div className={styles.listenWords} aria-live="off">
              {started && spoken ? (
                <p key={pb.activeIndex + spokenLang} className={styles.spoken} lang={spokenLang === "original" ? language.code : spokenLang}>
                  {spoken}
                </p>
              ) : (
                <div className={styles.listenTitle}>
                  <p className="label">{started ? (pb.playing ? "Listening" : "Paused") : "Listen to the story"}</p>
                  <p className={styles.listenName}>{title}</p>
                  <p className={styles.listenTeller}>Told by {storyteller}</p>
                  {pb.english && <p className={styles.listenAi}>Read in English by an AI voice</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {pb.canListen && (
          <div className={styles.modeSwitch} role="group" aria-label="Watch or listen">
            <button type="button" aria-pressed={!listening} onClick={() => pb.setMode("watch")}>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3" y="6" width="13" height="12" rx="1.5" />
                <path d="M16 10.5l5-3v9l-5-3z" />
              </svg>
              Watch
            </button>
            <button type="button" aria-pressed={listening} onClick={() => pb.setMode("listen")}>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
                <rect x="3" y="14" width="4" height="6" rx="1.2" />
                <rect x="17" y="14" width="4" height="6" rx="1.2" />
              </svg>
              Listen
            </button>
          </div>
        )}

        {pb.canEnglish && (
          <div className={styles.englishSwitch}>
            <button
              type="button"
              aria-pressed={pb.english}
              onClick={() => pb.setEnglish(!pb.english)}
              title="Hear the story read in English by an AI voice. The storyteller can still be heard underneath."
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
                <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
              </svg>
              English voice
              <span className={styles.aiTag}>AI</span>
            </button>
            {pb.english && <p className={styles.englishNote}>Read by an AI voice from LORE’s translation. The storyteller is heard underneath.</p>}
          </div>
        )}

        {!started && !listening && (
          <button type="button" className={styles.bigPlay} onClick={toggle} aria-label={`Play ${title}`}>
            <span className={styles.bigPlayIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span className={styles.bigPlayText}>
              {media.src ? "Watch" : "Listen"}
              {pb.english ? " in English" : ""}
              <small>{formatDuration(pb.duration)}</small>
            </span>
          </button>
        )}

        {!started && listening && (
          <button type="button" className={`${styles.bigPlay} ${styles.bigPlayListen}`} onClick={toggle} aria-label={`Listen to ${title}`}>
            <span className={styles.bigPlayIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span className={styles.bigPlayText}>
              Listen{pb.english ? " in English" : ""}
              <small>{formatDuration(pb.duration)}</small>
            </span>
          </button>
        )}

        {pb.simulated && started && (
          <p className={styles.demoNote}>
            Demo playback — no recording yet. Subtitles and transcript are simulated.
          </p>
        )}

        <div className={styles.captions} aria-live="off">
          {caption && !listening && (
            <p key={pb.activeIndex + pb.captionLang} className={styles.caption} lang={pb.captionLang === "original" ? language.code : pb.captionLang}>
              <span>{caption}</span>
            </p>
          )}
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.ctl} onClick={toggle} aria-label={pb.playing ? "Pause" : "Play"}>
            {pb.playing ? (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
              </svg>
            )}
          </button>
          <span className={styles.time}>{formatDuration(pb.time, "clock")}</span>
          <input
            type="range"
            className={styles.scrub}
            min={0}
            max={pb.duration}
            step={1}
            value={pb.time}
            onChange={(e) => pb.seek(Number(e.target.value))}
            aria-label="Position in the story"
            aria-valuetext={`${formatDuration(pb.time, "clock")} of ${formatDuration(pb.duration, "clock")}`}
            style={{ ["--pct" as string]: `${pct}%` }}
          />
          <span className={`${styles.time} ${styles.total}`}>{formatDuration(pb.duration, "clock")}</span>
          {pb.segments.length > 0 && (
            <>
          {!(listening && !(hasOriginalText && language.code !== "en")) && (
          <label className={styles.cc}>
            <span className="sr-only">Subtitles</span>
            <span aria-hidden="true" className={styles.ccIcon}>
              CC
            </span>
            <select value={pb.captionLang} onChange={(e) => pb.setCaptionLang(e.target.value)} aria-label="Subtitles">
              {captionOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          )}
          <button
            type="button"
            className={`${styles.ctl} ${styles.readBtn}`}
            aria-pressed={pb.readAlong}
            onClick={() => pb.setReadAlong(!pb.readAlong)}
          >
            Read along
          </button>
            </>
          )}
          {!listening && (
          <button type="button" className={`${styles.ctl} ${styles.fs}`} onClick={fullscreen} aria-label="Full screen">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
          </button>
          )}
        </div>
      </div>

      {pb.readAlong && <ReadAlong languageCode={language.code} />}
    </div>
  );
}

function ReadAlong({ languageCode }: { languageCode: string }) {
  const pb = usePlayback();
  const list = useRef<HTMLOListElement>(null);
  const showOriginal = pb.segments.some((s) => s.original) && languageCode !== "en";
  const secondary = pb.captionLang === "original" || pb.captionLang === "off" ? "en" : pb.captionLang;

  useEffect(() => {
    const el = list.current?.querySelector<HTMLElement>("[data-active='true']");
    const box = list.current;
    if (el && box) box.scrollTo({ top: el.offsetTop - box.clientHeight / 3, behavior: "smooth" });
  }, [pb.activeIndex]);

  return (
    <aside className={styles.panel} aria-label="Read along">
      <p className={`label ${styles.panelHead}`}>Read along</p>
      <ol ref={list} className={styles.lines}>
        {pb.segments.map((s, i) => (
          <li key={i} data-active={i === pb.activeIndex}>
            <button type="button" onClick={() => pb.seek(s.start + 0.01)} className={styles.line}>
              <span className={styles.lineTime}>{formatDuration(s.start, "clock")}</span>
              {showOriginal && s.original && (
                <span className={styles.lineOrig} lang={languageCode}>
                  {s.original}
                </span>
              )}
              <span className={styles.lineTrans}>{lineFor(s, secondary) ?? s.english}</span>
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
}
