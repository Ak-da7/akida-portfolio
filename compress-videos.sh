#!/usr/bin/env bash
set -euo pipefail

PYTHON_BIN="${PYTHON_BIN:-python3}"
TOOL_DIR=".codex-tools/python"

if [ ! -d "$TOOL_DIR/imageio_ffmpeg" ]; then
  "$PYTHON_BIN" -m pip install imageio-ffmpeg -t "$TOOL_DIR"
fi

FFMPEG=$("$PYTHON_BIN" - <<'PY'
import sys
sys.path.insert(0, ".codex-tools/python")
import imageio_ffmpeg
print(imageio_ffmpeg.get_ffmpeg_exe())
PY
)

mkdir -p public/assets/portfolio/videos-web
mkdir -p public/assets/portfolio/art-design-slides/muqam/media-web

compress_video() {
  local input="$1"
  local output="$2"
  echo "Compressing $input -> $output"
  "$FFMPEG" -y -hide_banner -i "$input" \
    -vf "scale='min(1280,iw)':-2" \
    -c:v libx264 -preset veryfast -crf 31 -pix_fmt yuv420p \
    -c:a aac -b:a 96k \
    -movflags +faststart "$output"
}

copy_or_compress() {
  local input="$1"
  local output="$2"
  local size
  size=$(stat -f%z "$input")
  if [ "$size" -lt 90000000 ]; then
    echo "Copying $input -> $output"
    cp "$input" "$output"
  else
    compress_video "$input" "$output"
  fi
}

copy_or_compress public/assets/portfolio/videos/drip.mov public/assets/portfolio/videos-web/drip.mp4
copy_or_compress public/assets/portfolio/videos/break-up.mp4 public/assets/portfolio/videos-web/break-up.mp4
copy_or_compress public/assets/portfolio/videos/national-treasure-taoyong.mp4 public/assets/portfolio/videos-web/national-treasure-taoyong.mp4
copy_or_compress public/assets/portfolio/videos/national-treasure-dragon.mp4 public/assets/portfolio/videos-web/national-treasure-dragon.mp4
copy_or_compress public/assets/portfolio/videos/green-light.mp4 public/assets/portfolio/videos-web/green-light.mp4
copy_or_compress public/assets/portfolio/videos/jump-up-main.mp4 public/assets/portfolio/videos-web/jump-up-main.mp4
copy_or_compress public/assets/portfolio/videos/jump-up-remittance.mp4 public/assets/portfolio/videos-web/jump-up-remittance.mp4
copy_or_compress public/assets/portfolio/videos/jump-up-01.mp4 public/assets/portfolio/videos-web/jump-up-01.mp4
copy_or_compress public/assets/portfolio/videos/jump-up-02.mp4 public/assets/portfolio/videos-web/jump-up-02.mp4
copy_or_compress public/assets/portfolio/videos/jump-up-03.mp4 public/assets/portfolio/videos-web/jump-up-03.mp4
copy_or_compress public/assets/portfolio/videos/jump-up-04.mp4 public/assets/portfolio/videos-web/jump-up-04.mp4
copy_or_compress public/assets/portfolio/videos/choose-your-virson.mp4 public/assets/portfolio/videos-web/choose-your-virson.mp4
copy_or_compress public/assets/portfolio/videos/kiosk.mp4 public/assets/portfolio/videos-web/kiosk.mp4
copy_or_compress public/assets/portfolio/art-design-slides/muqam/media/media1.mp4 public/assets/portfolio/art-design-slides/muqam/media-web/media1.mp4
