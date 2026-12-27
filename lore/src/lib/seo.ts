/**
 * How LORE introduces itself to search engines and link previews: the shared
 * Open Graph defaults, and the structured data (schema.org JSON-LD) that lets
 * Google show the site's name, logo and story videos properly.
 */
import type { Metadata } from "next";
import { SITE } from "@/data/site";
import type { Story } from "@/data/types";

export const SITE_NAME = "LORE";
export const SITE_FULL_NAME = "LORE — Living Oral Record Exchange";
export const SITE_DESCRIPTION =
  "A home for the stories that outlive us. Stories passed between generations, told by the people who carry them.";

/**
 * Open Graph fields every page shares. Titles and descriptions are left out on
 * purpose: Next fills them from each page's own title and description.
 */
export const SHARE_DEFAULTS = {
  type: "website",
  siteName: SITE_NAME,
  locale: "en_US",
} satisfies Metadata["openGraph"];

/** Absolute URL on the live site. */
export const absolute = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE.url}${path.startsWith("/") ? "" : "/"}${path}`);

/** Serialise JSON-LD for a <script> tag without letting "<" close it early. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

const sameAs = [SITE.social.youtube, SITE.social.instagram].filter((u): u is string => !!u && u.startsWith("http"));

/** Who LORE is, and the site's name, so search results show "LORE" with its logo. */
export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE_NAME,
      alternateName: "Living Oral Record Exchange",
      url: SITE.url,
      logo: absolute("/app/icon-512.png"),
      description: SITE_DESCRIPTION,
      email: SITE.email,
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE_NAME,
      alternateName: SITE_FULL_NAME,
      url: SITE.url,
      inLanguage: "en",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

/** Seconds as an ISO 8601 duration, e.g. 754 → "PT12M34S". */
const isoDuration = (seconds: number) => {
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s % 60}S`;
};

/** A story's film, described so it can appear in Google's video results. Undefined until the film is published. */
export function storyVideoLd(story: Story) {
  if (!story.video.src) return undefined;
  const thumb = story.thumbnail.src ?? story.video.poster ?? story.still?.src;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${story.title} — told by ${story.storyteller}`,
    description: story.description,
    ...(thumb ? { thumbnailUrl: [absolute(thumb)] } : {}),
    uploadDate: story.publicationDate,
    duration: isoDuration(story.duration),
    contentUrl: absolute(story.video.src),
    inLanguage: story.language.code,
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

/** Home › Explore › story, so search results show where a story sits in the archive. */
export function storyBreadcrumbLd(story: Story) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Explore", item: absolute("/explore") },
      { "@type": "ListItem", position: 3, name: story.title, item: absolute(`/stories/${story.slug}`) },
    ],
  };
}
