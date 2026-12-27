import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/ExploreClient.module.css";
import { StoryCard } from "@/components/StoryCard";
import { getVoices } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Voices",
  description: "People speaking in their own languages about where they come from, the words they grew up with and what they hope to pass on.",
  alternates: { canonical: "/voices" },
};

export default function VoicesPage() {
  const voices = getVoices();
  const langs = new Set(voices.map((s) => s.language).filter(Boolean)).size;
  return (
    <div className={styles.explore}>
      <header className={`wrap ${styles.head}`}>
        <p className="label label-rule">Voices</p>
        <h1 className="display h1">In their own words</h1>
        <p className={styles.sub}>
          These aren’t stories handed down. They are people speaking for themselves, in {langs} languages, about a language, a home or a life. Many
          come from Wikitongues, which records every language in the world. For the stories passed between generations,{" "}
          <Link href="/explore" className="text-link">
            explore the archive <span aria-hidden="true">→</span>
          </Link>
        </p>
      </header>
      <div className="wrap">
        <ul className={styles.grid}>
          {voices.map((s, i) => (
            <li key={s.id} className={styles.item}>
              <StoryCard story={s} priority={i < 4} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
