<!-- SPDX-License-Identifier: Apache-2.0 -->
# ios-suspend-test

[日本語](README.ja.md)

A throwaway SwiftUI app that checks whether a `WKWebView` **that is not shown**
keeps running timers and a WASM decode, the open question behind
[../README.md](../README.md#hidden-webview-suspension-check-not-yet-verified-on-a-device)
and issue #14. It is a measurement tool, not an SDK.

## What it does

A plain `WKWebView` (default `WKWebViewConfiguration`, what a third-party app
would have) loads `Web/index.html` from the app bundle through an `app://`
URL scheme (correct MIME types for WASM). The page posts a tick every second
and decodes one FT8 slot (`qso3_busy.wav`) every 15 seconds. The app has its
own 1-second heartbeat and prints, to the screen, `Documents/log.txt` and
stdout:

| log line | meaning |
|---|---|
| `JS GAP` only | the WebView was throttled; the app kept running |
| `NATIVE GAP` (usually with `JS GAP`) | the whole app was suspended |
| `decode N ms, M station(s)` | a slot was decoded |
| `scenePhase=...`, `document.visibilityState=...` | lifecycle context |

Switches: WebView shape (1 not in a window, 2 in window 1x1 hidden, 3 visible
control), a silent looping audio session (background audio), and
`WKPreferences.inactiveSchedulingPolicy = .none` (iOS 17+, as
`../ios/WebFt8Decoder.swift` sets). Launch arguments: `--autostart`,
`--hidden`, `--visible`, `--audio`, `--nothrottle`.

## Build and run

```sh
rustup target add wasm32-unknown-unknown
MFSK_CORE=~/src/mfsk-core bash scripts/build-wasm.sh   # Web/pkg and Web/qso3_busy.wav (not committed)
open WVSuspendTest.xcodeproj    # pick a Team, change the bundle id, run on a device
```

For the suspension question build **Release**, install, stop the Xcode
session, and launch the app on the phone (a debugger prevents suspension).
Keep Low Power Mode off, and try the home gesture and the screen lock
separately. The Simulator works for a smoke test only:
`xcrun simctl launch --console-pty booted <bundle id> --autostart --hidden`.

## Limits

- Measured with **no device so far**. Simulator result (2026-11-29, iPhone 17
  Pro, iOS 26.5): the WASM loads in the 1x1 hidden shape and decodes 14
  stations; about 15 s observed, no gap. That says nothing about suspension.
- `UIBackgroundModes: audio` is always declared (`Info-extra.plist`); a build
  without it is a separate run.
- Decoding runs on the page's main thread using mfsk-core's `bench/wasm`
  (whatever the checkout provides), not this repository's Worker endpoint or
  its pinned mfsk-core. A tick can be late by the decode time (hundreds of ms
  on a phone); the gap threshold is 2.5 s.
