#!/usr/bin/env bash
# Regenera public/og-image.png y public/apple-touch-icon.png con Chrome headless.
# Uso: CHROME="/ruta/a/chrome" bash scripts/generate-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
ROOT="$(pwd -W 2>/dev/null || pwd)"

"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --virtual-time-budget=4000 --window-size=1200,630 \
  --screenshot="$ROOT/public/og-image.png" "file:///$ROOT/scripts/og-image.html"

"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=180,180 \
  --screenshot="$ROOT/public/apple-touch-icon.png" "file:///$ROOT/scripts/touch-icon.html"

echo "OK: public/og-image.png, public/apple-touch-icon.png"
