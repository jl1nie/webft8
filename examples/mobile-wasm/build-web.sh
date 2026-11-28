#!/usr/bin/env bash
# SPDX-License-Identifier: GPL-3.0-only
# Assemble a separately hostable GPL reference endpoint; no upload is done.
set -euo pipefail
if [ "$#" -gt 1 ] || { [ "$#" -eq 1 ] && [ "$1" != "--pages" ]; }; then
  echo "Usage: bash examples/mobile-wasm/build-web.sh [--pages]" >&2
  exit 2
fi
EXAMPLE_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(cd "$EXAMPLE_DIR/../.." && pwd)"
EXAMPLE_DIST="$EXAMPLE_DIR/dist"
for asset in ft8_web.js ft8_web_bg.wasm; do
  if [ ! -f "$PROJECT_DIR/ft8-web/pkg/$asset" ]; then
    echo "Build the decoder first: wasm-pack build --target web --release ft8-web" >&2
    exit 1
  fi
done
mkdir -p "$EXAMPLE_DIST"
cp "$EXAMPLE_DIR/web/native-decoder.html" "$EXAMPLE_DIR/web/native-decoder.js" "$EXAMPLE_DIR/web/native-decoder-worker.js" "$EXAMPLE_DIST/"
cp "$PROJECT_DIR/ft8-web/pkg/ft8_web.js" "$PROJECT_DIR/ft8-web/pkg/ft8_web_bg.wasm" "$EXAMPLE_DIST/"
cp "$PROJECT_DIR/LICENSE" "$EXAMPLE_DIST/LICENSE"
cp "$EXAMPLE_DIR/SOURCE.md" "$EXAMPLE_DIST/SOURCE.md"
cat > "$EXAMPLE_DIST/package.json" <<'JSON'
{"type":"module","private":true,"license":"GPL-3.0-only"}
JSON
node "$EXAMPLE_DIR/package-web.mjs" "$@"
echo "Reference endpoint assembled in $EXAMPLE_DIST (publish these files together over HTTPS)."
