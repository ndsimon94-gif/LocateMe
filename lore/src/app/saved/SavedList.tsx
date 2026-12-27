"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatBytes, offlineSupported, removeStory, useOnline, useSavedStories } from "@/lib/offline";
import { formatDuration } from "@/lib/stories";
import styles from "./saved.module.css";

export function SavedList() {
  const saved = useSavedStories();
  const online = useOnline();
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(true);
  useEffect(() => {
    setSupported(offlineSupported());
    setReady(true);
  }, []);

  if (!ready) return <div className={styles.placeholder} />;

  if (!supported) {
    return <p className={styles.empty}>This browser can’t keep stories for offline listening. Try Safari on iPhone, or Chrome on Android.</p>;
  }

  if (!saved.length) {
    return (
      <div className={styles.emptyBox}>
        <p className={styles.empty}>
          Nothing saved yet. On any story, choose <strong>Save to listen offline</strong> and it will be kept here, ready to
          hear on a plane, on the road, or wherever the signal doesn’t reach.
        </p>
        {online && (
          <Link href="/explore" className="btn">
            Explore the archive
          </Link>
        )}
      </div>
    );
  }

  const total = saved.reduce((n, s) => n + s.bytes, 0);

  return (
    <>
      {!online && <p className={styles.notice}>You’re offline. These stories will play without a connection.</p>}
      <ul className={styles.list}>
        {saved.map((s) => (
          <li key={s.slug} className={styles.item}>
            <Link href={`/stories/${s.slug}?listen`} className={styles.link}>
              <span className={styles.thumb}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {s.image && <img src={s.image} alt="" loading="lazy" />}
                <span className={styles.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16">
                    <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
                  </svg>
                </span>
              </span>
              <span className={styles.text}>
                <span className="label">{s.place}</span>
                <span className={styles.title}>{s.title}</span>
                <span className={styles.teller}>
                  Told by {s.storyteller} · {formatDuration(s.duration)}
                </span>
              </span>
            </Link>
            <button type="button" className={styles.remove} onClick={() => void removeStory(s.slug)} aria-label={`Remove ${s.title} from this device`}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.total}>
        {saved.length} {saved.length === 1 ? "story" : "stories"} · {formatBytes(total)} on this device
      </p>
    </>
  );
}
