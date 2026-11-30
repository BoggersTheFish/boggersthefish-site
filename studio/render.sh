#!/usr/bin/env bash
set -euo pipefail

studio="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
engine="${RAEA_BIN:-raea}"
review="${1:-$studio/../../review/production}"
assets="$studio/../public/exhibits"
mkdir -p "$review" "$assets"

still() {
  local composition="$1" name="$2" frame="$3"
  "$engine" render "$studio/$composition.tsx" --at "$frame" -o "$review/$name.png" > "$review/$name-still.log" 2>&1
}

for pair in fish-impression:fish room-art:gallery world-art:world prime-introduction:prime; do
  name="${pair#*:}"
  still "${pair%%:*}" "$name" 72
  ffmpeg -hide_banner -loglevel error -y -i "$review/$name.png" -c:v libwebp -quality 87 "$assets/$name.webp"
done

still social social 0
ffmpeg -hide_banner -loglevel error -y -i "$review/social.png" -q:v 2 "$assets/social.jpg"

for composition in opening prime-introduction world-art; do
  check_log="$review/$composition-check.log"
  if ! "$engine" check "$studio/$composition.tsx" --quick > "$check_log" 2>&1; then
    if ! grep -q '^raea check: 0 errors,' "$check_log"; then
      cat "$check_log" >&2
      exit 1
    fi
  fi
  "$engine" render "$studio/$composition.tsx" --quality high -o "$review/$composition.mp4" > "$review/$composition-render.log" 2>&1
  ffmpeg -hide_banner -loglevel error -y -i "$review/$composition.mp4" -c:v libx264 -preset slow -crf 22 -an -pix_fmt yuv420p -movflags +faststart "$assets/$composition.mp4"
done
