import type { MetadataRoute } from "next";

/**
 * Lets LORE be added to a phone's home screen and open like an app: its own
 * icon, full screen, no browser bar. The same manifest is what a Google Play
 * listing would wrap later (a Trusted Web Activity), so keep `id` stable.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "LORE — Living Oral Record Exchange",
    short_name: "LORE",
    description: "A home for the stories that outlive us. Watch or listen to stories passed between generations, and save them to hear offline.",
    start_url: "/?source=app",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#13100d",
    theme_color: "#13100d",
    lang: "en",
    dir: "ltr",
    categories: ["education", "books", "entertainment"],
    icons: [
      { src: "/app/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/app/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/app/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/app/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Saved stories", short_name: "Saved", url: "/saved", icons: [{ src: "/app/icon-192.png", sizes: "192x192" }] },
      { name: "Explore the archive", short_name: "Explore", url: "/explore", icons: [{ src: "/app/icon-192.png", sizes: "192x192" }] },
      { name: "The map", short_name: "Map", url: "/map", icons: [{ src: "/app/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
