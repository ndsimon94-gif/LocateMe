import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The repo root holds an unrelated Expo app with its own lockfile; build from this folder.
  turbopack: { root: __dirname },
};

export default nextConfig;
