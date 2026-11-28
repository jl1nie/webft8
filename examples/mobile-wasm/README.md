<!-- SPDX-License-Identifier: Apache-2.0 -->
# Calling the WASM decoder from an existing mobile app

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
The initial scope is **FT8 reception while the host app is in the foreground**.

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
implements reception only.

## Assemble and host the GPL endpoint

From the repository root:

```sh
wasm-pack build --target web --release ft8-web
bash examples/mobile-wasm/build-web.sh
```

Publish **all files** in `examples/mobile-wasm/dist/` together on a controlled
HTTPS origin. Provide corresponding source, build information, licenses,
and notices as required by the GPL. Supply the resulting
`https://YOUR_HOST/native-decoder.html` URL to each native client.
The generated JS and WASM must come from the same build. The script only
assembles local files; it does not upload them or change the live PWA.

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

fun endDecoderSession() {
    decoder?.close()
    decoder = null
}
```

The listener is registered before navigation, restricted to the configured
HTTPS origin/main frame, and uses asynchronous string messages. It exposes
no general-purpose native API to the web endpoint.

## Protocol and limits

The endpoint sends `{"event":"ready","apiVersion":1,"modes":["FT8"]}`
after WASM initialization. A decode request is:

```json
{"id":"capture-123","op":"decode","mode":"FT8","sampleRateHz":12000,"channels":1,"format":"s16le","slotStartUnixMs":1795896000000,"pcmBase64":"..."}
```

Replies echo `id` and `slotStartUnixMs`, with `ok: true` and `messages`, or
`ok: false` and `error: {code, message}`. `initialize` reports the reference
protocol, and `dispose` terminates the Worker.

- Input is **raw signed PCM16 little endian, mono, 12000 Hz**, at most 17
  seconds. Strip WAV headers. Resample other rates with an anti-aliasing
  filter in the host audio pipeline. Timestamp capture, not completion.
  Decoding is Normal, single-pass FT8.
- One request may be in flight; concurrent requests receive `BUSY`.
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
