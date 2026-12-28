import { getBlogPosts } from "@/data/blog";
export { getBlogPosts, getBlogPost, authorOf, readingMinutes } from "@/data/blog";
export type { BlogPost } from "@/data/blog";

/** "27 December 2026", read as a calendar date (no time zone shift). */
export function formatPostDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Shown on the journal and under every article while the authors are pen names. */
export const PEN_NAME_NOTE = "The LORE Journal is written by the LORE team. Articles appear under pen names.";

/** Sitemap entries for the journal, for src/app/sitemap.ts: the index and every article. */
export function blogSitemapEntries(siteUrl: string) {
  const posts = getBlogPosts();
  return [
    { url: `${siteUrl}/blog`, lastModified: posts[0]?.date, changeFrequency: "weekly" as const, priority: 0.6 },
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
