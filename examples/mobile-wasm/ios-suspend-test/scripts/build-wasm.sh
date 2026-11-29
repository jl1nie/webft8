#!/usr/bin/env bash
# Build mfsk-core's bench/wasm for the browser (wasm-bindgen --target web) into
# WVSuspendTest/Web/pkg, and copy its FT8 fixture next to the page.
# Requires: rustup target add wasm32-unknown-unknown ; wasm-pack
# MFSK_CORE: path of an mfsk-core checkout (default ~/src/mfsk-core).
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
CORE="${MFSK_CORE:-$HOME/src/mfsk-core}"
cd "$CORE/bench/wasm"
wasm-pack build --target web --release --out-dir "$HERE/WVSuspendTest/Web/pkg" --out-name mfsk_wasm_bench
rm -f "$HERE/WVSuspendTest/Web/pkg/.gitignore" "$HERE/WVSuspendTest/Web/pkg/package.json"
cp "$CORE/embedded-poc/assets/qso3_busy.wav" "$HERE/WVSuspendTest/Web/qso3_busy.wav"
ls -la "$HERE/WVSuspendTest/Web" "$HERE/WVSuspendTest/Web/pkg"
