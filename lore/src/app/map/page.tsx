import type { Metadata } from "next";
import { WorldMap } from "@/components/WorldMap";
import { getKinGroups, getStorySummaries } from "@/lib/stories";
import styles from "./map.module.css";

export const metadata: Metadata = {
  title: "Map",
  description: "Every story in the LORE archive, placed on a map of the world where it comes from. Find the stories told near you, or far away, and follow the threads between tales told by peoples far apart.",
  alternates: { canonical: "/map" },
};

export default function MapPage() {
  const stories = getStorySummaries();
  return (
    <div className={styles.page}>
      <WorldMap stories={stories} threads={getKinGroups()} variant="full" />
    </div>
  );
}
