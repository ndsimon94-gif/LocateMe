"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatBytes, offlineSupported, removeStory, saveStory, useSavedStories, type SaveInput } from "@/lib/offline";
import styles from "./SaveOffline.module.css";

/** "Save to listen offline": keeps this story's soundtrack, page and pictures on the device. */
export function SaveOffline(props: SaveInput) {
  const saved = useSavedStories().find((s) => s.slug === props.slug);
  const [supported, setSupported] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setSupported(offlineSupported()), []);
  if (!supported) return null;

  const save = async () => {
    setError(null);
    setProgress(0);
    try {
      await saveStory(props, setProgress);
    } catch {
      setError(navigator.onLine ? "It couldn’t be saved just now. Please try again." : "You’re offline. Connect to save this story.");
    } finally {
      setProgress(null);
    }
  };

  if (progress !== null) {
    const pct = Math.round(progress * 100);
    return (
      <div className={styles.wrap}>
        <span className={`${styles.btn} ${styles.busy}`} role="status" style={{ ["--pct" as string]: `${pct}%` }}>
          <Icon kind="down" />
          Saving… {pct}%
        </span>
      </div>
    );
  }

  if (saved) {
    return (
      <div className={styles.wrap}>
        <Link href="/saved" className={`${styles.btn} ${styles.done}`}>
          <Icon kind="check" />
          Saved to listen offline
        </Link>
        <span className={styles.meta}>{formatBytes(saved.bytes)}</span>
        <button type="button" className={styles.remove} onClick={() => void removeStory(props.slug)}>
          Remove
        </button>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <button type="button" className={styles.btn} onClick={() => void save()}>
        <Icon kind="down" />
        Save to listen offline
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Icon({ kind }: { kind: "down" | "check" }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "down" ? <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" /> : <path d="M5 12.5 10 17.5 19 7" />}
    </svg>
  );
}
