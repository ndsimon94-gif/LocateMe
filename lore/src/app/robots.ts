import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

/** Open to search engines, apart from pages that only make sense on one person's device, and points them at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/saved", "/offline"] },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
