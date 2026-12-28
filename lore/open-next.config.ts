// OpenNext adapter settings for Cloudflare Workers.
// Every page on the site is prerendered and nothing is revalidated, so the
// prerendered pages are served from the Worker's static assets: no extra
// storage (R2/KV) is needed for the site itself.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
