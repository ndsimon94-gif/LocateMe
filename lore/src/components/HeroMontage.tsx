"use client";

import { useEffect, useState } from "react";
import type { HeroSlide } from "@/data/hero";
import { Still } from "./Still";
import styles from "./HeroMontage.module.css";

const HOLD = 6500;

/**
 * The opening sequence: slow, silent portraits that drift and dissolve into
 * one another, with a quote about stories, credited to its author,. A thin bar
 * for each slide shows where the sequence is. It holds still for people who
 * ask for reduced motion, and can be paused.
 */
export function HeroMontage({ slides }: { slides: HeroSlide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), HOLD);
    return () => clearTimeout(t);
  }, [i, paused, still, slides.length]);

  const prev = (i - 1 + slides.length) % slides.length;

  return (
    <section className={`dark ${styles.hero}`} aria-label="Introduction" data-paused={paused || still}>
      <div className={styles.frames} aria-hidden="true">
        {slides.map((s, n) => (
          <div key={n} className={styles.frame} data-on={n === i} data-prev={n === prev} data-dir={n % 3}>
            <Still image={s.image} className={styles.still} priority={n === 0} />
          </div>
        ))}
        <div className={styles.shade} />
        <div className={styles.grain} />
      </div>

      <div className={styles.center}>
        <h1 className={styles.word}>
          L<span className={styles.o}>O</span>RE
        </h1>
        <p className={styles.expanded}>Living Oral Record Exchange</p>
        <p className={styles.tagline}>A home for the stories that outlive us.</p>
      </div>

      <div className={styles.foot}>
        <figure className={styles.line} aria-live="off">
          <div key={i} className={styles.lineText}>
            <blockquote className={styles.quote}>
              <p>“{slides[i].quote}”</p>
            </blockquote>
            <figcaption className={styles.cite}>
              <span className={styles.author}>{slides[i].author}</span>
              <cite>{slides[i].work}</cite>
            </figcaption>
          </div>
        </figure>
        <a href="#begin" className={styles.begin}>
          <span>Begin</span>
          <span className={styles.drop} aria-hidden="true" />
        </a>
        <div className={styles.controls}>
          <ol className={styles.bars} aria-hidden="true">
            {slides.map((_, n) => (
              <li key={n} data-state={n < i ? "done" : n === i ? "now" : "next"}>
                <span key={n === i ? `now-${i}` : n} style={{ animationDuration: `${HOLD}ms` }} />
              </li>
            ))}
          </ol>
          <button type="button" className={styles.pause} onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}
