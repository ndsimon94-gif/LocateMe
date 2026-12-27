"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ArchiveSlide } from "@/lib/stories";
import { Still } from "./Still";
import styles from "./ArchiveSlideshow.module.css";

const HOLD = 6000;

/**
 * A slow, silent slideshow of stills from the archive. Each frame dissolves
 * into the next with a gentle camera move, and the caption names the story
 * and links to it (the story page carries the full credit and licence).
 * It holds still for people who ask for reduced motion, pauses while it is
 * off screen, and can be paused or stepped through by hand.
 *
 * `variant="band"` is a full-width picture band with its caption below the
 * picture; `variant="backdrop"` fills its parent behind other content, with a
 * small caption in the corner.
 */
export function ArchiveSlideshow({
  slides,
  label,
  variant = "band",
}: {
  slides: ArchiveSlide[];
  /** What the slideshow shows, for screen readers: "Storytellers in the archive". */
  label: string;
  variant?: "band" | "backdrop";
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [seen, setSeen] = useState(false);
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!root) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(root);
    return () => io.disconnect();
  }, [root]);

  const running = !paused && !still && seen && slides.length > 1;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), HOLD);
    return () => clearTimeout(t);
  }, [i, running, slides.length]);

  if (!slides.length) return null;
  const prev = (i - 1 + slides.length) % slides.length;
  const s = slides[i];
  const teller = s.storyteller.startsWith("Archive speaker") ? null : s.storyteller;
  const step = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  return (
    <figure
      ref={setRoot}
      className={`${styles.show} ${styles[variant]}`}
      data-running={running}
      aria-roledescription="slideshow"
      aria-label={label}
    >
      <div className={styles.frames}>
        {slides.map((sl, n) => (
          <div key={sl.slug} className={styles.frame} data-on={n === i} data-prev={n === prev} data-dir={n % 3} aria-hidden={n !== i}>
            {/* Only the picture on screen, the one leaving and the next one are loaded. */}
            {(n === i || n === prev || n === (i + 1) % slides.length) && <Still image={sl.image} className={styles.still} />}
          </div>
        ))}
        {variant === "band" && <div className={styles.shade} aria-hidden="true" />}
      </div>

      <figcaption className={styles.caption}>
        <Link key={i} href={`/stories/${s.slug}`} className={styles.story}>
          <span className={styles.title}>{s.title}</span>
          <span className={styles.meta}>
            {teller ? `${teller} · ` : ""}
            {s.place}
          </span>
        </Link>
        {slides.length > 1 && (
          <span className={styles.controls}>
            <span className={styles.count} aria-hidden="true">
              {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => step(-1)} aria-label="Previous picture">
              ←
            </button>
            <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
              {paused ? "Play" : "Pause"}
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next picture">
              →
            </button>
          </span>
        )}
      </figcaption>
    </figure>
  );
}
