import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { blogSitemapEntries } from "@/lib/blog";
import { getAllStories } from "@/lib/stories";

/** Every public page, so search engines find each story. Placeholder (demo) stories are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    ["/explore", 0.9],
    ["/voices", 0.8],
    ["/map", 0.8],
    ["/podcast", 0.8],
    ["/about", 0.8],
    ["/principles", 0.7],
    ["/share", 0.7],
    ["/support", 0.7],
    ["/get-the-app", 0.5],
    ["/contact", 0.5],
    ["/privacy", 0.3],
  ];
  const stories = getAllStories().filter((s) => !s.demo);
  const newest = stories.map((s) => s.publicationDate).sort().at(-1);

  return [
    ...pages.map(([path, priority]) => ({
      url: `${SITE.url}${path === "/" ? "" : path}`,
      ...(path === "/" || path === "/explore" ? { lastModified: newest } : {}),
      priority,
    })),
    ...stories.map((s) => ({
      url: `${SITE.url}/stories/${s.slug}`,
      lastModified: s.publicationDate,
      priority: 0.9,
      images: s.thumbnail.src ? [`${SITE.url}${s.thumbnail.src}`] : undefined,
    })),
    ...blogSitemapEntries(SITE.url),
  ];
}
