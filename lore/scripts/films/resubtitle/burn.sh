#!/usr/bin/env bash
# burn.sh film.mp4 list.txt out.mp4 "comment"
set -euo pipefail
ffmpeg -v error -y -i "$1" -f concat -safe 0 -i "$2" \
  -filter_complex "[1:v]format=rgba,fps=25[o];[0:v][o]overlay=0:0:eof_action=pass:format=auto,format=yuv420p[v]" \
  -map "[v]" -map 0:a -c:v libx264 -profile:v high -preset medium -b:v 3500k -maxrate 5000k -bufsize 10000k \
  -c:a copy -map_metadata 0 -metadata comment="$4" -movflags +faststart "$3"
