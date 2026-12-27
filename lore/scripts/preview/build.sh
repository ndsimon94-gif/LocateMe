#!/usr/bin/env bash
# Builds a static, self-contained copy of the site that works from any folder
# or sub-path (used for private previews). Forms are disabled in this build.
#   scripts/preview/build.sh <output-dir>
# Films are copied from public/media/ if present.
set -euo pipefail
here="$(cd "$(dirname "$0")/../.." && pwd)"
out="${1:?usage: build.sh <output-dir>}"
work="$(mktemp -d)"
tar -C "$here" --exclude=.next --exclude=node_modules --exclude=public/media -cf - . | tar -C "$work" -xf -
cp -r "$here/node_modules" "$work/node_modules"
rm -rf "$work/src/app/api"
cat > "$work/next.config.ts" <<'CFG'
import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  assetPrefix: "/assets",
  images: { unoptimized: true },
  turbopack: { root: __dirname, resolveAlias: { "next/link": "./scripts/preview/Link.tsx" } },
};
export default nextConfig;
CFG
rm -f "$work/.env.production"  # the preview serves its own copies of the films
# The artifact host refuses .m4a. Listen mode plays the preview film's own
# soundtrack (".mp4"), which keeps the preview small; set PREVIEW_AUDIO=separate
# to ship the audio-only copies as <slug>.audio.mp4 instead.
audio_suffix=.mp4; [ "${PREVIEW_AUDIO:-}" = separate ] && audio_suffix=.audio.mp4
echo "NEXT_PUBLIC_AUDIO_SUFFIX=$audio_suffix" > "$work/.env.production"
(cd "$work" && npx next build)
mkdir -p "$out"
mv "$work/out/_next" "$work/out/assets-next"
mkdir -p "$work/out/assets" && mv "$work/out/assets-next" "$work/out/assets/_next"
node "$here/scripts/preview/relativize.mjs" "$work/out"
tar -C "$work/out" --exclude='*.txt' --exclude='./_not-found' -cf - . | tar -C "$out" -xf -
if [ -d "$here/public/media" ]; then mkdir -p "$out/media" && cp "$here"/public/media/*.mp4 "$out/media/" 2>/dev/null || true; [ "$audio_suffix" = .audio.mp4 ] && for a in "$here"/public/media/*.m4a; do [ -e "$a" ] && cp "$a" "$out/media/$(basename "${a%.m4a}").audio.mp4"; done; fi
rm -rf "$work"
echo "preview written to $out"
