import type { NextConfig } from "next";
import { HIDDEN } from "./src/data/curation";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The repo root holds an unrelated Expo app with its own lockfile; build from this folder.
  turbopack: { root: __dirname },
  // Stories taken off the site keep their records; their old addresses lead to the archive.
  // Temporary (307), because any of them can come back.
  async redirects() {
    return Object.keys(HIDDEN).map((slug) => ({ source: `/stories/${slug}`, destination: "/explore", permanent: false }));
  },
};

export default nextConfig;
