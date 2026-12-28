import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreClient } from "@/components/ExploreClient";
import styles from "@/components/ExploreClient.module.css";
import { StoryCard } from "@/components/StoryCard";
import { getKinGroups, getTraditionalStories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Explore",
  description: "Wander the LORE archive by place, community, language, theme or kind of story, or set the same kind of tale from different peoples side by side.",
  alternates: { canonical: "/explore" },
};

export default function ExplorePage() {
  const stories = getTraditionalStories();
  return (
    // The filters read the address bar, so they only run in the browser. Until they do,
    // and for search engines, the page is the whole archive as a plain list of links.
    <Suspense
      fallback={
        <div className={styles.explore}>
          <header className={`wrap ${styles.head}`}>
            <p className="label label-rule">The archive</p>
            <h1 className="display h1">Explore the stories</h1>
          </header>
          <div className="wrap">
            <ul className={styles.grid}>
              {stories.map((s, i) => (
                <li key={s.id} className={styles.item}>
                  <StoryCard story={s} priority={i < 4} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      }
    >
      <ExploreClient stories={stories} kin={getKinGroups()} />
    </Suspense>
  );
}
