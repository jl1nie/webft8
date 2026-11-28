<!-- SPDX-License-Identifier: Apache-2.0 -->
# 既存モバイルアプリからWASMデコーダーを呼ぶ参考例

[English](README.md)

**検討用の参照実装です。サポート済みのモバイルSDKではありません。**
既存アプリのGUI・音声入力を使い、外部HTTPS配信元から取得する画面なしの入口を
非表示WebViewで動かして、実際のWebFT8 WASMデコーダーを呼びます。
PWAの画面やホーム画面へのインストールは不要です。

```text
既存アプリ：GUI・音声取得・結果表示
       ⇅ PCM16のBase64を含むJSON／復号結果
非表示WebView → 画面なしの入口 → Worker → WebFT8 WASM
```

このコードは音声を端末内で復号し、HTTPはWeb側ファイルの取得に使います。
最初の対象は、**アプリが前面にある間のFT8受信**です。

## ライセンス区分と免責

| 対象 | ライセンス |
|---|---|
| Swiftクライアント、Androidライブラリとビルド設定 | Apache-2.0。mfsk-coreや生成WASMグルーを同梱しない、新規の通信サンプル |
| `web/`、`build-web.sh`、組み立てるWeb入口・デコーダー | GPL-3.0-only |

再利用時は[Apacheライセンス](LICENSE-APACHE-2.0)、[GPL](LICENSE-GPL-3.0)と
各ファイルの表記を保持してください。この区分は、**統合したアプリがGPLの適用を
受けないことの保証ではありません**。プロセス分離や外部取得だけでは結合物かどうかは
確定しません。[GNU FAQ](https://www.gnu.org/licenses/gpl-faq.html#MereAggregation)も参照してください。
法的助言やApple／Googleの承認を示すものではなく、実際の統合方法と
[Apple](https://developer.apple.com/app-store/review/guidelines/)・
[Google Play](https://support.google.com/googleplay/android-developer/answer/16559646?hl=en)の
審査条件は別途確認が必要です。

既存PWA全体のライセンスは変更しません。現在のPWAのメイン画面は送信用WASMも
直接importするため、独立したフロントエンドとして配布する案では、その呼び出しも
エンジン側へ移す必要があります。本サンプルは受信側のみを実装します。

## Web側の組立とHTTPS配信

リポジトリ直下で実行します。

```sh
wasm-pack build --target web --release ft8-web
bash examples/mobile-wasm/build-web.sh
```

`examples/mobile-wasm/dist/`の**全ファイル**を、管理するHTTPS配信元へまとめて配置します。
GPLに従って対応ソース・ビルド情報・ライセンス・著作権表記も提供してください。
ネイティブ側には、その配信先の`https://YOUR_HOST/native-decoder.html`を指定します。
JSとWASMは同じビルドの組を使います。スクリプトはローカルで組み立てるだけで、
アップロードや公開中PWAの変更は行いません。

## iOS 17以降／Swift

[WebFt8Decoder.swift](ios/WebFt8Decoder.swift)とApacheライセンスを既存アプリに追加します。
既存のコントローラーにクライアントを保持し、メインアクターから呼びます。
以下は既存コントローラー内の個別のメソッドです。`onReady`で復号操作を有効にした後に
`decodeCapturedSlot`を呼びます。`endpoint`は自身で配信するHTTPS URLです。

```swift
private var decoder: WebFt8Decoder?

func startDecoder(endpoint: URL) throws {
    decoder = try WebFt8Decoder(endpoint: endpoint)
    decoder?.onReady = { /* 既存GUIの復号操作を有効にする */ }
    decoder?.onError = { error in print(error) }
}

func decodeCapturedSlot(pcm16LE: Data, slotStartUnixMs: Int64) {
    decoder?.decode(pcm16LE: pcm16LE, slotStartUnixMs: slotStartUnixMs) { result in
        switch result {
        case .success(let slot):
            print(slot.slotStartUnixMs, slot.messages.map(\.message)) // 既存GUI・ログへ
        case .failure(let error): print(error)
        }
    }
}

func endDecoderSession() {
    decoder?.close()
    decoder = nil
}
```

追加の画面は表示しません。`inactiveSchedulingPolicy = .none`を使い、HTTPSの配信元と
メインフレームを検証します。JSONはJavaScriptの引数として渡し、ソースへ埋め込みません。
メッセージハンドラーは弱参照として循環参照を避けています。

## Android／Kotlin

[Android側](android/)はActivityやGUIを持たないApacheライセンスのライブラリです。
AndroidX WebKit 1.12.1、compileSdk 35、minSdk 23を使用します。
端末のWebViewは`WEB_MESSAGE_LISTENER`とデコーダーのWASM機能に対応する必要があります。
JDK 17、Android SDK 35、Gradle 8.11.1でビルドします。

```sh
cd examples/mobile-wasm/android
gradle assembleDebug
```

Kotlinソースを既存アプリへ追加するか、生成したAARを使います。
ホストには`android.permission.INTERNET`が必要で、音声取得の権限は既存アプリ側で扱います。
UIスレッドから、初期化・復号・終了をそれぞれ呼びます。`decodeCapturedSlot`は`onReady`の後に
呼びます。`endpoint`はHTTPSの`android.net.Uri`で、型は通常のAndroidのimportを使います。

```kotlin
private var decoder: WebFt8Decoder? = null

fun startDecoder(context: Context, endpoint: Uri) {
    decoder = WebFt8Decoder(context, endpoint).also { client ->
        client.onReady = { /* 既存GUIの復号操作を有効にする */ }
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

リスナーはページ読込前に登録し、HTTPSの配信元とメインフレームを制限します。
通信は非同期で、任意のネイティブAPIはWeb側へ公開しません。

## 入出力と制限

初期化後に`event: "ready"`、`apiVersion: 1`、`modes: ["FT8"]`を通知します。
復号要求は次の形式です。

```json
{"id":"capture-123","op":"decode","mode":"FT8","sampleRateHz":12000,"channels":1,"format":"s16le","slotStartUnixMs":1795896000000,"pcmBase64":"..."}
```

成功時は`id`・`slotStartUnixMs`・`ok: true`・`messages`、失敗時は`id`・`ok: false`・
`error: {code, message}`を返します。`initialize`で参照プロトコルを確認でき、
`dispose`でWorkerを終了します。

- 入力は**12000 Hz・モノラル・符号付き16bitリトルエンディアンの生PCM**で最大17秒です。
  WAVヘッダーは含めません。他のレートはホスト側でアンチエイリアスフィルターを用いて
  変換します。処理完了時刻ではなく、音声取得スロットの開始時刻を渡します。
  復号はNormalのFT8単一パスです。
- 同時要求は1件で、重複要求には`BUSY`を返します。ネイティブ側は30秒でタイムアウトし、
  遅れた結果を無視します。タイムアウト自体は同期WASM呼び出しを中断しません。
  再起動はクライアントをcloseして作り直します。Worker存続中はデコーダー状態を保持します。
- Base64の符号化・コピーのコストがあります。ゼロコピーや転送性能を検証済みの
  インタフェースではありません。
- Service Worker、取得後のオフライン再起動、バックグラウンド／ロック画面での継続実行、
  自動更新は実装していません。非表示WebViewもOSの停止・終了の対象になります。
- CIは生成WASMでの入口・Workerの通信、SwiftのWebKitコードの型検査、
  Androidライブラリのコンパイルを行います。スマホ実機や審査の確認ではありません。

Web側の組立後、Nodeで通信経路を検証できます。

```sh
node --test tests/wasm/native-bridge.test.mjs
```
