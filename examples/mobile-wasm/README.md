<!-- SPDX-License-Identifier: Apache-2.0 -->
# Calling the WASM encoder/decoder from an existing mobile app

[日本語](README.ja.md)

**Reference prototype, not a supported mobile SDK.** Keep the existing app's
GUI and audio input, and load a separately hosted, headless web endpoint in
a non-visible WebView. The endpoint runs the real WebFT8 WASM decoder.
No PWA screen or home-screen installation is required.

```text
Existing GUI / audio capture / result display
       ⇅ JSON: base64 PCM16 / decoded messages
Non-visible WebView → headless page → Worker → WebFT8 WASM
```

The supplied code processes audio locally; HTTP acquires the web assets.
The scope is **FT8 PCM generation and decoding while the host app is in the foreground**.
Encoding returns audio samples; playback, UTC scheduling and PTT belong to the host.

## License boundary and disclaimer

| Files | License |
|---|---|
| Swift client, Android library and its build files | Apache-2.0; original transport examples with no mfsk-core or generated WASM glue bundled |
| `web/`, `build-web.sh`, assembled web endpoint and decoder | GPL-3.0-only |

Retain the [Apache license](LICENSE-APACHE-2.0), [GPL](LICENSE-GPL-3.0), and
source notices when reusing files. This file-level licensing does **not**
establish that an integrated host app is exempt from GPL obligations.
Process separation or external downloading alone does not settle whether
programs form a combined work; see the [GNU FAQ](https://www.gnu.org/licenses/gpl-faq.html#MereAggregation).
This is not legal advice or Apple/Google approval. The complete integration
and applicable store rules need their own assessment
([Apple](https://developer.apple.com/app-store/review/guidelines/),
[Google Play](https://support.google.com/googleplay/android-developer/answer/16559646?hl=en)).

The existing PWA is not relicensed. Its main page still imports TX waveform
functions directly. An independently distributed frontend would need to
move those calls behind its chosen engine boundary too. This reference
demonstrates both encoding and decoding behind that boundary.

## Assemble and host the GPL endpoint

From the repository root:

```sh
wasm-pack build --target web --release ft8-web
bash examples/mobile-wasm/build-web.sh --pages
```

Publish **all files** in `examples/mobile-wasm/dist/` together on a controlled
HTTPS origin. Provide corresponding source, build information, licenses,
and notices as required by the GPL. Supply the resulting
`https://YOUR_HOST/native-decoder.html` URL to each native client.
The generated JS and WASM must come from the same build. Node.js 22+ is
needed for packaging. Without `--pages`, only the standalone `dist/` is assembled.

### Hosting the endpoint on your own GitHub Pages

The copy on our Pages is a reference and a convenience. An app that ships should
serve its own copy, so that its availability and its update timing are the app
developer's. The static endpoint needs nothing but HTTPS, and a copy made as
below carries the same digests as ours.

1. Take a complete snapshot directory, `docs/mobile-wasm/v1-<hash>/` of this
   repository, **unmodified and all files together** (`native-decoder.html`,
   `native-decoder.js`, `native-decoder-worker.js`, `ft8_web.js`,
   `ft8_web_bg.wasm`, `package.json`, `manifest.json`, `LICENSE`, `SOURCE.md`).
   Or build your own with `build-web.sh` (without `--pages`) and publish `dist/`.
2. Put it in the publishing source of your own Pages site (a repository's
   `docs/` folder or a Pages branch), under a path that carries the hash.
3. Pin `https://<you>.github.io/<repo>/<path>/native-decoder.html` in the app,
   with the digests from that directory's `manifest.json`. They equal the
   published ones for an unmodified copy.
4. Check the copy before shipping: `WEBFT8_REFERENCE_DIR=<the directory>
   node --test tests/wasm/native-bridge.test.mjs`.
5. Treat it as immutable, as above: a new version is a new directory, and the
   app is repointed by an app update.

You are then the one distributing the GPL-3.0-only files: keep `LICENSE` and
`SOURCE.md`, and keep the corresponding source reachable (`SOURCE.md` names this
repository's revision and the mfsk-core release; a modified copy needs its own).
This is not legal advice.

### Distribution from our github.io site

The same static endpoint can be served by the existing GitHub Pages site;
it needs no server API, CORS exception, COOP/COEP headers or installed PWA.
`--pages` also writes a complete snapshot to
`docs/mobile-wasm/v1-<content hash>/`, plus `docs/mobile-wasm/index.json`.
The manifest contains `endpointURL`, supported operations, the mfsk-core
version, JS/WASM SHA-256 digests and source/license links. Each snapshot
includes `LICENSE`, `SOURCE.md` and its own matching JS/WASM pair.

**After these changes reach the existing Pages publishing branch**, the catalog is:

```text
https://jl1nie.github.io/webft8/mobile-wasm/index.json
```

Read its `endpointURL` and pin that complete HTTPS URL in the native client.
Do not pass the catalog URL to the WebView. Existing snapshot directories
are retained; a new build gets a new URL. `deploy.sh` and the pre-commit
hook regenerate/stage this distribution with the PWA assets.
Preparing a snapshot does not upload it or publish an unmerged PR.

## Swift / iOS 17+

Copy [WebFt8Decoder.swift](ios/WebFt8Decoder.swift) and the Apache license
into the host app. Retain the client in its existing controller and use the
main actor. These are separate methods in the existing controller.
Call `decodeCapturedSlot` only after `onReady` enables the decode action.
`endpoint` is your hosted HTTPS URL:

```swift
private var decoder: WebFt8Decoder?

func startDecoder(endpoint: URL) throws {
    decoder = try WebFt8Decoder(endpoint: endpoint)
    decoder?.onReady = { /* Enable the existing decode action. */ }
    decoder?.onError = { error in print(error) }
}

func decodeCapturedSlot(pcm16LE: Data, slotStartUnixMs: Int64) {
    decoder?.decode(pcm16LE: pcm16LE, slotStartUnixMs: slotStartUnixMs) { result in
        switch result {
        case .success(let slot):
            print(slot.slotStartUnixMs, slot.messages.map(\.message)) // Existing GUI/log.
        case .failure(let error): print(error)
        }
    }
}

// Reference loopback only: no speaker, microphone or radio is used.
func roundTripForReference(slotStartUnixMs: Int64) {
    guard let decoder else { return }
    decoder.encode(call1: "CQ", call2: "K1ABC", report: "FN42") { [weak decoder] result in
        switch result {
        case .success(let audio):
            decoder?.decode(pcm16LE: audio.pcm16LE, slotStartUnixMs: slotStartUnixMs) { print($0) }
        case .failure(let error): print(error)
        }
    }
}

func endDecoderSession() {
    decoder?.close()
    decoder = nil
}
```

No additional view is presented. The client uses
`inactiveSchedulingPolicy = .none`, validates the HTTPS origin/main frame,
and passes JSON as a JavaScript **argument**, not source interpolation.
A weak script handler avoids a WebView/client reference cycle.

## Kotlin / Android

The [Android directory](android/) is an Apache-licensed **library**, with no
Activity or replacement GUI. It uses AndroidX WebKit 1.12.1, compileSdk 35,
minSdk 23, and requires a WebView supporting `WEB_MESSAGE_LISTENER` and the
decoder's WASM features. With JDK 17, Android SDK 35 and Gradle 8.11.1:

```sh
cd examples/mobile-wasm/android
gradle assembleDebug
```

Copy the Kotlin source into the existing app or use the built AAR. The host
needs `android.permission.INTERNET`; it handles its own capture permissions.
Use separate setup, decode and teardown methods on the UI thread.
Call `decodeCapturedSlot` only after `onReady`. `endpoint` is an HTTPS
`android.net.Uri`; the types below use their normal Android imports:

```kotlin
private var decoder: WebFt8Decoder? = null

fun startDecoder(context: Context, endpoint: Uri) {
    decoder = WebFt8Decoder(context, endpoint).also { client ->
        client.onReady = { /* Enable the existing decode action. */ }
        client.onError = { error -> android.util.Log.e("decoder", "Failed", error) }
    }
}

fun decodeCapturedSlot(pcm16LE: ByteArray, slotStartUnixMs: Long) {
    decoder?.decode(pcm16LE, slotStartUnixMs) { result ->
        result.onSuccess { slot ->
            android.util.Log.d("decoder", slot.messages.joinToString { it.text })
        }.onFailure { error -> android.util.Log.e("decoder", "Decode failed", error) }
    }
}

// Reference loopback only; no audio device or PTT is operated.
fun roundTripForReference(slotStartUnixMs: Long) {
    val client = decoder ?: return
    client.encode("CQ", "K1ABC", "FN42") { encoded ->
        encoded.onSuccess { audio ->
            client.decode(audio.pcm16LE, slotStartUnixMs) { result -> println(result) }
        }.onFailure { error -> android.util.Log.e("decoder", "Encode failed", error) }
    }
}

fun endDecoderSession() {
    decoder?.close()
    decoder = null
}
```

The listener is registered before navigation, restricted to the configured
HTTPS origin/main frame, and uses asynchronous string messages. It exposes
no general-purpose native API to the web endpoint.

## Hidden WebView suspension check (not yet verified on a device)

Whether a WebView that is **not shown** keeps running (timers, WASM decode)
is the central open question of this approach. [ios-suspend-test](ios-suspend-test/)
is a small SwiftUI app that measures it: a plain `WKWebView` with the default
configuration is created in one of three shapes (not in any window / in the
window at 1x1 hidden / visible as a control), loads a page that ticks every
second and decodes one FT8 slot every 15 seconds, and the app reports gaps
(`JS GAP` only = the WebView was throttled; `NATIVE GAP` too = the app was
suspended).

**Verified (2026-11-29, iOS Simulator only, iPhone 17 Pro / iOS 26.5):** a
`WKWebView` in the 1x1 hidden shape loads the WASM through a custom URL scheme
and decodes the bundled slot (14 stations, same as under Node); about 15
seconds were observed with no gap. **Not verified:** everything about
suspension. The Simulator does not suspend apps or enforce memory limits like
iOS does, and its timings are the Mac's, so it cannot answer the question. A
real iPhone, run detached from Xcode, is required; none has been measured yet.
The app decodes on the main thread with mfsk-core's `bench/wasm`, not through
this endpoint's Worker, so a result describes WebView scheduling, not this
endpoint.

## Protocol and limits

The endpoint sends `{"event":"ready","apiVersion":1,"modes":["FT8"]}`
after WASM initialization. A decode request is:

```json
{"id":"capture-123","op":"decode","mode":"FT8","sampleRateHz":12000,"channels":1,"format":"s16le","slotStartUnixMs":1795896000000,"pcmBase64":"..."}
```

Replies echo `id` and `slotStartUnixMs`, with `ok: true` and `messages`, or
`ok: false` and `error: {code, message}`. Encoding uses the same asynchronous bridge:

```json
{"id":"encode-123","op":"encode","mode":"FT8","call1":"CQ","call2":"K1ABC","report":"FN42","frequencyHz":1500}
```

The encode reply contains `pcmBase64`, `format: "s16le"`, `sampleRateHz: 12000`,
`channels: 1`, `sampleCount: 180000`, and `signalOffsetSamples: 6000`.
It is a full 15-second slot with the waveform at +0.5 seconds, not a WAV file.
Pass it unchanged to `decode`, without adding another timing offset.
Supported packed-message fields follow the existing `encode_ft8(call1, call2, report)`
binding, e.g. CQ, callsigns with a grid, reports and RR73. Free text/other
modes are outside this reference. Audio base frequency is 100–2900 Hz.
`initialize` reports operations/version, and `dispose` terminates the Worker.

- Input is **raw signed PCM16 little endian, mono, 12000 Hz**, at most 17
  seconds. Strip WAV headers. Resample other rates with an anti-aliasing
  filter in the host audio pipeline. Timestamp capture, not completion.
  Decoding is Normal, single-pass FT8.
- One encode or decode request may be in flight; concurrent requests receive `BUSY`.
  Native clients time out after 30 seconds and ignore late replies. A
  timeout does not interrupt a synchronous WASM call; close/recreate the
  client to restart it. State persists while the Worker lives.
- Base64 has encoding/copy overhead. This is not a transfer-performance
  benchmark or a zero-copy interface.
- Service-worker installation, offline cold start, background/locked-screen
  execution and automatic upgrades are not implemented. OS scheduling and
  termination still apply to hidden WebViews.
- CI exercises the page/Worker against generated WASM, typechecks the Swift
  WebKit code, and compiles the Android library. This does not constitute
  on-device iOS/Android testing or store approval.

After assembling the endpoint, run its transport tests with:

```sh
node --test tests/wasm/native-bridge.test.mjs
```

The tests include **real-WASM encode → PCM16 → decode round trips** for CQ,
directed grid, negative report and RR73, through both native message entry
paths, while preserving the UTC slot timestamp. CI repeats this suite on
the actual `docs/mobile-wasm/v1-<hash>/` distribution, as well as compiling
Swift for iOS and the Kotlin library. These are software loopbacks, not RF
or device audio tests.

## Maintaining the published snapshots

A **snapshot** is one directory, `docs/mobile-wasm/v1-<hash>/`, with all of its files
(`native-decoder.html`, `native-decoder.js`, `native-decoder-worker.js`, `ft8_web.js`,
`ft8_web_bg.wasm`, `package.json`, `manifest.json`, `LICENSE`, `SOURCE.md`). A native app
pins its URL and the SHA-256 of each file. Hash-addressed snapshots have existed since the
first one (2026-11-28). The user-facing description is in "Distribution from our github.io
site" above; this section is for maintainers.

| What | Nature |
|---|---|
| `docs/mobile-wasm/v1-<hash>/` | The set an app pins. Once published it is **never changed** |
| `v1-<hash>/manifest.json` | That set's `buildId`, mfsk-core version, JS/WASM SHA-256, source links |
| `docs/mobile-wasm/index.json` | The newest snapshot's `manifest.json` plus `endpoint` and `endpointURL`. **Rewritten** by every `--pages` run, to that run's build |

### What makes a snapshot new

- The directory name is the first 16 hex digits of a SHA-256 over **every file except
  `manifest.json`** (name, size and bytes). Editing `LICENSE`, `SOURCE.md` or `native-decoder.*` by
  one character gives a new directory, as a new WASM or JS does. The same content gives the same
  name, so a repeated run adds nothing.
- `Cargo.lock` is not committed (`.gitignore`), so building the same source later is not
  guaranteed to give the published bytes. To serve a published version, copy the published
  directory; do not rebuild it.
- The mfsk-core version in `manifest.json` is read from the `version` of `mfsk-core` in the root `Cargo.toml`.

### Releasing a new snapshot

Make one when a native app needs it (a newer mfsk-core, or a fix in the endpoint), not at every
library bump. The PWA in `docs/` can move to a new mfsk-core without a new snapshot.

1. Bump mfsk-core: the `version` of `mfsk-core` under `[workspace.dependencies]` in the root
   `Cargo.toml`, the same entry in `ft8-desktop/src-tauri/Cargo.toml`, and the "mfsk-core x.y.z"
   sentence in the README. `rust-toolchain.toml` selects the toolchain (Rust 1.100.0+; on 1.99.1 the build did not finish).
2. `wasm-pack build --target web --release ft8-web`, then
   `bash examples/mobile-wasm/build-web.sh --pages`. This writes the new
   `docs/mobile-wasm/v1-<hash>/` and rewrites `docs/mobile-wasm/index.json`.
   `git status docs/mobile-wasm` shows the added directory.
3. Run the tests on the new snapshot. `node --test tests/wasm/native-bridge.test.mjs` targets
   `examples/mobile-wasm/dist/` by default; with `WEBFT8_REFERENCE_DIR=docs/mobile-wasm/v1-<hash>`
   it targets the directory that Pages will serve. Do this **before `index.json` is published**.
4. Commit the snapshot directory and `index.json` together with the source revision they were
   built from (`SOURCE.md` points at it through `git log -- docs/mobile-wasm/v1-<hash>`).
5. Once it is on Pages, fetch it and check that the `sha256sum` of the served `ft8_web_bg.wasm`
   equals `wasmSha256` in `manifest.json`.
6. Attach the snapshot to the GitHub Release as a zip (`webft8-mobile-wasm-v1-<hash>.zip`: the
   `v1-<hash>/` directory and `index.json`, as in v0.10.2), and say in the release notes which
   snapshot is current and that the earlier ones stay hosted.
7. Tell the native app developers the new `endpointURL` and the SHA-256 of each file (v4.20
   checks five files: HTML, JS and WASM; `manifest.json` lists two of them, and `sha256sum`
   over the directory gives all). They swap the URL and hashes and submit an app update for
   review (Issue #14); until then the old snapshot keeps being used.

### A commit that must not publish a snapshot

The pre-commit hook runs `deploy.sh`, which builds a snapshot and stages `docs/mobile-wasm/`
(`git add -f`) on **every** commit. To update only the PWA, remove it before pushing:

```sh
git rm -r --cached docs/mobile-wasm/v1-<new hash>
rm -rf docs/mobile-wasm/v1-<new hash>
git checkout origin/main -- docs/mobile-wasm/index.json
git commit --amend --no-verify --no-edit    # the hook would make it again
git diff origin/main --stat -- docs/mobile-wasm   # empty: the mobile endpoint is unchanged
```

Commit docs-only changes with `--no-verify` afterwards (not a commit that is meant to change
the PWA's `docs/`, which the hook regenerates).

### Published snapshots are never changed or removed

A native client pins the full URL and the SHA-256 of each file, and falls back
to its bundled engine on any mismatch. A directory that changes, or goes away,
therefore turns every pinned app off its external engine, and a store-reviewed
app can only be repointed by a new app release. So a published
`docs/mobile-wasm/v1-<hash>/` is not edited, overwritten or deleted. A fix is a
new snapshot with a new hash; the older directories stay where they are.

`index.json` tells people which snapshot is the newest. It is not for an app to read at run
time and follow: that would take in a version that has not been reviewed (the concern of
Issue #14). `index.json` is moved to a new snapshot only after the tests of step 3.
