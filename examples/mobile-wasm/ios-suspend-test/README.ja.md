<!-- SPDX-License-Identifier: Apache-2.0 -->
# ios-suspend-test

[English](README.md)

**表示していない**`WKWebView`が、タイマーとWASM復号を動かし続けるかを確認するための使い捨ての
SwiftUIアプリです。[../README.ja.md](../README.ja.md#非表示webviewのサスペンド確認実機は未検証)と
Issue #14の未解決点を測るもので、SDKではありません。

## 動作

素の`WKWebView`（既定の`WKWebViewConfiguration`。サードパーティのアプリが持つ設定）が、
`app://`スキーム（WASMに正しいMIMEを付けるため）でアプリ内の`Web/index.html`を読みます。ページは
1秒ごとにティックを送り、15秒ごとにFT8の1スロット（`qso3_busy.wav`）を復号します。アプリ側にも
1秒の心拍があり、結果を画面・`Documents/log.txt`・標準出力に出します。

| ログ | 意味 |
|---|---|
| `JS GAP`のみ | WebViewだけがスロットリングされた（アプリは動いていた） |
| `NATIVE GAP`（通常は`JS GAP`も） | アプリ全体が停止した |
| `decode N ms, M station(s)` | 1スロットを復号した |
| `scenePhase=...`、`document.visibilityState=...` | 状態遷移の文脈 |

切り替え：WebViewの形（1 ウィンドウに属さない、2 ウィンドウ内1x1非表示、3 対照として表示）、
無音ループの音声セッション（バックグラウンド音声）、`WKPreferences.inactiveSchedulingPolicy = .none`
（iOS 17以降。`../ios/WebFt8Decoder.swift`と同じ）。起動引数は`--autostart`、`--hidden`、
`--visible`、`--audio`、`--nothrottle`です。

## ビルドと実行

```sh
rustup target add wasm32-unknown-unknown
MFSK_CORE=~/src/mfsk-core bash scripts/build-wasm.sh   # Web/pkgとWeb/qso3_busy.wav（コミットしない）
open WVSuspendTest.xcodeproj    # Teamを選び、bundle idを変えて実機で実行
```

サスペンドの検証は**Release**でビルドして入れ、Xcodeの実行を止めてから、iPhone上でアプリを起動して
ください（デバッガが付くとサスペンドされません）。低電力モードはオフにし、ホームへ戻る操作と画面
ロックは別々に試します。Simulatorは動作確認だけに使えます：
`xcrun simctl launch --console-pty booted <bundle id> --autostart --hidden`。

## 限界

- **実機ではまだ測っていません。**Simulatorの結果（2026-11-29、iPhone 17 Pro、iOS 26.5）：1x1非表示
  の形でWASMが読み込まれ、14局を復号。約15秒観測してギャップなし。サスペンドについては何も示しません。
- `UIBackgroundModes: audio`は常に宣言しています（`Info-extra.plist`）。宣言なしは別のビルドで試します。
- 復号は、このリポジトリのWorkerエンドポイントや固定したmfsk-coreではなく、チェックアウトしたmfsk-core
  の`bench/wasm`をページのメインスレッドで実行します。復号時間（実機では数百ms）だけティックが遅れる
  ことがあり、ギャップの閾値は2.5秒です。
