"use client";

import { useEffect, useState } from "react";
import { useStandalone } from "@/lib/offline";
import { useInstallPrompt } from "@/lib/install";
import p from "@/components/Page.module.css";
import styles from "./install.module.css";

type Platform = "ios" | "android" | "desktop";

function detect(): Platform {
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac, but has touch.
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/.test(ua)) return "android";
  return "desktop";
}

const SHARE = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-label="Share">
    <path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1" />
  </svg>
);
const DOTS = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-label="menu">
    <circle cx="12" cy="5" r="1.8" />
    <circle cx="12" cy="12" r="1.8" />
    <circle cx="12" cy="19" r="1.8" />
  </svg>
);

export function InstallGuide() {
  const [platform, setPlatform] = useState<Platform | null>(null);
  const standalone = useStandalone();
  const { state, install } = useInstallPrompt();
  useEffect(() => setPlatform(detect()), []);

  const done = standalone || state === "installed";

  const steps: Record<Platform, { title: string; steps: React.ReactNode[] }> = {
    ios: {
      title: "iPhone and iPad",
      steps: [
        <>Open lorestories.org in <strong>Safari</strong>.</>,
        <>Tap the Share button <span className={styles.glyph}>{SHARE}</span> at the bottom of the screen (at the top on iPad).</>,
        <>Scroll down and tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</>,
      ],
    },
    android: {
      title: "Android",
      steps: [
        <>Open lorestories.org in <strong>Chrome</strong>.</>,
        <>Tap the menu <span className={styles.glyph}>{DOTS}</span> in the top corner.</>,
        <>Tap <strong>Install app</strong> (or <strong>Add to Home screen</strong>), then <strong>Install</strong>.</>,
      ],
    },
    desktop: {
      title: "Computer",
      steps: [
        <>Open lorestories.org in <strong>Chrome</strong> or <strong>Edge</strong>.</>,
        <>Click the install icon at the right end of the address bar.</>,
        <>Click <strong>Install</strong>. LORE opens in its own window.</>,
      ],
    },
  };

  const order: Platform[] = platform ? [platform, ...(["ios", "android", "desktop"] as Platform[]).filter((x) => x !== platform)] : ["ios", "android", "desktop"];

  return (
    <div className={styles.guide}>
      {done ? (
        <div className={styles.callout}>
          <p className={styles.calloutText}>LORE is on this device. Open it from your home screen any time.</p>
        </div>
      ) : (
        state === "available" && (
          <div className={styles.callout}>
            <p className={styles.calloutText}>Your browser can add LORE in one step.</p>
            <button type="button" className="btn btn-solid" onClick={() => void install()}>
              Install LORE
            </button>
          </div>
        )
      )}

      <div className={p.split}>
        {order.map((key, i) => (
          <div key={key} className={`${p.panel} ${i === 0 && platform ? styles.mine : ""}`}>
            {i === 0 && platform && <p className="label">Your device</p>}
            <h3>{steps[key].title}</h3>
            <ol className={styles.steps}>
              {steps[key].steps.map((s, n) => (
                <li key={n}>{s}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className={styles.after}>
        <h2 className={styles.afterTitle}>Once it’s there</h2>
        <ul className={styles.afterList}>
          <li>
            <span>Listen offline.</span> On any story, choose <em>Save to listen offline</em>. Your saved stories are under
            the bookmark at the top of the screen.
          </li>
          <li>
            <span>Listen with the screen off.</span> Choose <em>Listen</em> on a story, and it keeps playing with your phone
            in your pocket, with controls on the lock screen.
          </li>
          <li>
            <span>Always current.</span> New stories appear as soon as they’re published. There’s nothing to update.
          </li>
        </ul>
      </div>
    </div>
  );
}
