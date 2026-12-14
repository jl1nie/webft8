<!-- SPDX-License-Identifier: GPL-3.0-only -->
# WebFT8 headless WASM reference: source and licensing

This bundle is GPL-3.0-only. See the accompanying LICENSE. The native
Swift/Kotlin transport examples have their own Apache-2.0 notices; this does
not establish a GPL exemption for a combined host application.

- Corresponding wrapper source, build scripts and notices:
  https://github.com/jl1nie/webft8 . Use the repository revision publishing
  this `docs/mobile-wasm/v1-<hash>/` directory; the directory and its source
  changes are committed together. `git log -- docs/mobile-wasm/v1-<hash>`
  identifies that revision. The page and Worker JS are also included here
  as readable, unminified source.
- Core source: https://github.com/jl1nie/mfsk-core/releases . The exact
  released core version and source URL are recorded in manifest.json. The
  dependency requirements are in the Cargo.toml files of that revision;
  Cargo.lock is not committed, so the resolved versions of the other
  dependencies are not recorded there, and a rebuild is not guaranteed to
  reproduce the published bytes (serve the published directory itself).
- Build: Rust 1.100.0+, wasm32-unknown-unknown, wasm-pack 0.15.1, Node.js 22+.
  From that source revision:

  ```sh
  wasm-pack build --target web --release ft8-web
  bash examples/mobile-wasm/build-web.sh --pages
  node --test tests/wasm/native-bridge.test.mjs
  ```

The manifest records SHA-256 digests of the generated JS/WASM pair and the
bundle identifier. The endpoint generates/decodes PCM locally. It does not
capture/play audio, operate PTT, upload audio, or install a PWA UI.
Mobile device execution and store acceptance are not established by the
reference tests. External download/process isolation alone does not settle
GPL independence; this document is not legal advice.

日本語の導入手順・制限・免責事項:
https://github.com/jl1nie/webft8/tree/main/examples/mobile-wasm/README.ja.md

この配布物はGPL-3.0-onlyです。同梱LICENSEとmanifest.jsonを参照してください。
対応するソースと配布物は同じリポジトリのコミットに含まれます。ハッシュ付きの
配布ディレクトリのGit履歴から、当該ソース版を特定できます。
ラウンドトリップテストは実機動作・ストア承認・GPL適用除外を保証しません。
