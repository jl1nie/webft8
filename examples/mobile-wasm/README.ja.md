<!-- SPDX-License-Identifier: Apache-2.0 -->
# 既存モバイルアプリからWASMのエンコード・デコードを呼ぶ参考例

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
対象は、**アプリが前面にある間のFT8音声生成と復号**です。
エンコードはPCMを返し、音声再生・UTC送信時刻の制御・PTT操作はホスト側で扱います。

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
エンジン側へ移す必要があります。本サンプルはその境界を通したエンコードと復号を示します。

## Web側の組立とHTTPS配信

リポジトリ直下で実行します。

```sh
wasm-pack build --target web --release ft8-web
bash examples/mobile-wasm/build-web.sh --pages
```

`examples/mobile-wasm/dist/`の**全ファイル**を、管理するHTTPS配信元へまとめて配置します。
GPLに従って対応ソース・ビルド情報・ライセンス・著作権表記も提供してください。
ネイティブ側には、その配信先の`https://YOUR_HOST/native-decoder.html`を指定します。
JSとWASMは同じビルドの組を使います。組立にはNode.js 22以降が必要です。
`--pages`を省略すると、独立配信用の`dist/`だけを作ります。

### 自分のGitHub Pagesにエンドポイントを置く

我々のPagesにあるものは、参考用の便宜です。出荷するアプリは、自分のコピーを配信してください。
可用性と更新の時期を、アプリの開発者が管理できます。静的エンドポイントに必要なのは
HTTPSだけです。以下の方法で作ったコピーは、我々のものと同じダイジェストになります。

1. このリポジトリの`docs/mobile-wasm/v1-<hash>/`を、**変更せず、全ファイルをまとめて**
   取得します（`native-decoder.html`、`native-decoder.js`、`native-decoder-worker.js`、
   `ft8_web.js`、`ft8_web_bg.wasm`、`package.json`、`manifest.json`、`LICENSE`、`SOURCE.md`）。
   または、`build-web.sh`（`--pages`なし）で自分でビルドし、`dist/`を公開します。
2. 自分のPagesサイトの公開元（リポジトリの`docs/`フォルダ、またはPagesのブランチ）に、
   ハッシュを含むパスで置きます。
3. アプリには`https://<you>.github.io/<repo>/<path>/native-decoder.html`を固定し、
   そのディレクトリの`manifest.json`のダイジェストと合わせて使います。変更していない
   コピーなら、公開されているものと同じ値です。
4. 出荷前にコピーを確認します。`WEBFT8_REFERENCE_DIR=<そのディレクトリ>
   node --test tests/wasm/native-bridge.test.mjs`を実行します。
5. 上と同じく不変として扱います。新しい版は新しいディレクトリにし、アプリは
   アプリの更新で向け直します。

GPL-3.0-onlyのファイルを配布するのは、そのときは自分になります。`LICENSE`と
`SOURCE.md`を残し、対応するソースを入手可能に保ってください（`SOURCE.md`は、このリポジトリの
版とmfsk-coreのリリースを指します。変更したコピーは自分のソースが要ります）。
これは法的助言ではありません。

### 我々のgithub.ioからの配布

既存GitHub Pagesサイトから静的に配布できます。サーバーAPI、CORSの例外設定、
COOP／COEPヘッダー、PWAのインストールは不要です。`--pages`で
`docs/mobile-wasm/v1-<内容のハッシュ>/`へ一式を配置し、
`docs/mobile-wasm/index.json`に配布情報を出力します。
`endpointURL`、対応操作、mfsk-core版、JS／WASMのSHA-256、ソースとライセンスの
参照先を記録し、各配布物には`LICENSE`・`SOURCE.md`と一致するJS／WASMを含めます。

**変更が既存Pagesの公開ブランチへ取り込まれた後**の配布情報URLです。

```text
https://jl1nie.github.io/webft8/mobile-wasm/index.json
```

その`endpointURL`を確認し、完全なHTTPS URLをネイティブクライアントに固定して使います。
配布情報のJSON URL自体をWebViewへ渡すものではありません。古い配布ディレクトリは
保持し、新しいビルドには新しいURLを付けます。`deploy.sh`とコミットフックがPWAと
一緒に配布物を再生成・ステージします。組立だけではアップロードされず、
未マージのPRは公開されません。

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

// 参考用の往復確認。音声デバイス・無線機は使用しません。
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

// 参考用の往復確認。音声デバイスやPTTは操作しません。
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

リスナーはページ読込前に登録し、HTTPSの配信元とメインフレームを制限します。
通信は非同期で、任意のネイティブAPIはWeb側へ公開しません。

## 非表示WebViewのサスペンド確認（実機は未検証）

**表示していない**WebViewでタイマーやWASMの復号が動き続けるかは、この方式の中心的な未解決点です。
[ios-suspend-test](ios-suspend-test/)は、これを測る小さなSwiftUIアプリです。既定設定の素の
`WKWebView`を3つの形（どのウィンドウにも属さない／ウィンドウ内の1x1非表示／対照として表示）
で作り、1秒ごとのティックと15秒ごとのFT8 1スロット復号を行うページを読み込ませ、ギャップを
報告します（`JS GAP`だけならWebViewのスロットリング、`NATIVE GAP`も出ればアプリ自体の停止です）。

**確認済み（2026-11-29、iOS Simulatorのみ、iPhone 17 Pro / iOS 26.5）：** 1x1非表示の形の
`WKWebView`が、カスタムURLスキーム経由でWASMを読み込み、同梱スロットを復号しました
（14局、Nodeと同じ）。約15秒間の観測でギャップはありませんでした。**未確認：**サスペンドに
関することすべて。Simulatorはアプリのサスペンドやメモリ上限をiOSのようには適用せず、時間もMacの
値なので、この問いには答えられません。Xcodeから切り離して実行する実機が必要で、まだ測っていません。
このアプリはmfsk-coreの`bench/wasm`をメインスレッドで復号しており、このエンドポイントのWorker
経由ではないため、結果が示すのはWebViewのスケジューリングであって、このエンドポイントではありません。

## 入出力と制限

初期化後に`event: "ready"`、`apiVersion: 1`、`modes: ["FT8"]`を通知します。
復号要求は次の形式です。

```json
{"id":"capture-123","op":"decode","mode":"FT8","sampleRateHz":12000,"channels":1,"format":"s16le","slotStartUnixMs":1795896000000,"pcmBase64":"..."}
```

成功時は`id`・`slotStartUnixMs`・`ok: true`・`messages`、失敗時は`id`・`ok: false`・
`error: {code, message}`を返します。同じ非同期経路でエンコードも呼べます。

```json
{"id":"encode-123","op":"encode","mode":"FT8","call1":"CQ","call2":"K1ABC","report":"FN42","frequencyHz":1500}
```

結果は`pcmBase64`、`format: "s16le"`、`sampleRateHz: 12000`、`channels: 1`、
`sampleCount: 180000`、`signalOffsetSamples: 6000`を含みます。15秒のスロット全体を返し、
信号は先頭から0.5秒の位置にあります。WAVファイルではありません。
そのまま`decode`へ渡せます。さらに0.5秒の無音を加えないでください。
CQ・コールサインとグリッド・レポート・RR73など、既存の`encode_ft8`のメッセージ形式を
使います。自由文と他モードは対象外です。音声の基準周波数は100〜2900 Hzです。
`initialize`は対応操作とAPI版を返し、`dispose`はWorkerを終了します。

- 入力は**12000 Hz・モノラル・符号付き16bitリトルエンディアンの生PCM**で最大17秒です。
  WAVヘッダーは含めません。他のレートはホスト側でアンチエイリアスフィルターを用いて
  変換します。処理完了時刻ではなく、音声取得スロットの開始時刻を渡します。
  復号はNormalのFT8単一パスです。
- エンコードと復号を合わせて同時要求は1件で、重複要求には`BUSY`を返します。
  ネイティブ側は30秒でタイムアウトし、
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

テストには、**実WASMのエンコード→PCM16→復号のラウンドトリップ**が含まれます。
CQ・宛先付きグリッド・負のレポート・RR73を、iOS／Androidそれぞれのメッセージ入口から
往復させ、元のメッセージとUTCスロット時刻を確認します。CIでは、配布用の
`docs/mobile-wasm/v1-<ハッシュ>/`に対しても同じ往復テストを行い、SwiftとKotlinも
コンパイルします。無線経路や実機音声デバイスを使った試験ではありません。

## 公開済みスナップショットの保守

**スナップショット**とは、`docs/mobile-wasm/v1-<ハッシュ>/`の1ディレクトリ一式です
（`native-decoder.html`、`native-decoder.js`、`native-decoder-worker.js`、
`ft8_web.js`、`ft8_web_bg.wasm`、`package.json`、`manifest.json`、`LICENSE`、`SOURCE.md`）。
ネイティブアプリは、そのURLと各ファイルのSHA-256を固定して使います。
ハッシュ付きの配布は、最初のスナップショット（2026-11-28）からあります。
利用者向けの説明は前節の「我々のgithub.ioからの配布」にあり、この節はメンテナ向けです。

| 対象 | 性質 |
|---|---|
| `docs/mobile-wasm/v1-<ハッシュ>/` | アプリが固定する一式。公開したら**変更しない** |
| `v1-<ハッシュ>/manifest.json` | その一式の`buildId`・mfsk-core版・JS／WASMのSHA-256・ソース参照先 |
| `docs/mobile-wasm/index.json` | 最新のスナップショットの`manifest.json`に`endpoint`と`endpointURL`を足したもの。`--pages`の実行のたびに、その回のビルドへ**書き換わる** |

### スナップショットが新しくなる条件

- ディレクトリ名は、`manifest.json`を除く**全ファイル**（名前・サイズ・中身）のSHA-256の先頭16桁です。
  WASMとJSだけでなく、`LICENSE`、`SOURCE.md`、`native-decoder.*`を1文字直しても、新しいディレクトリになります。
  内容が同じなら名前も同じで、再実行しても増えません。
- `Cargo.lock`はコミットされていません（`.gitignore`）。同じソースを後日ビルドして、公開済みと同じバイト列に
  なるとは限りません。公開済みの版が必要なときは、再ビルドせず、公開済みのディレクトリをコピーします。
- `manifest.json`のmfsk-core版は、ルートの`Cargo.toml`の`mfsk-core`の`version`から取ります。

### 新しいスナップショットの出し方

ネイティブアプリが必要としたとき（新しいmfsk-coreやエンドポイントの修正）に作ります。
ライブラリを上げるたびには作りません。`docs/`のPWAは、新しいスナップショットなしで
新しいmfsk-coreへ移れます。

1. mfsk-coreを上げます。ルートの`Cargo.toml`の`[workspace.dependencies]`の`mfsk-core`の`version`と、
   `ft8-desktop/src-tauri/Cargo.toml`の同じ指定、READMEの「mfsk-core x.y.z」の記述を揃えます。
   ツールチェーンは`rust-toolchain.toml`が選びます（Rust 1.100.0以降。1.99.1ではビルドが終わりませんでした）。
2. `wasm-pack build --target web --release ft8-web`の後に
   `bash examples/mobile-wasm/build-web.sh --pages`を実行します。新しい
   `docs/mobile-wasm/v1-<ハッシュ>/`ができ、`docs/mobile-wasm/index.json`が書き換わります。
   `git status docs/mobile-wasm`で、増えたディレクトリを確認します。
3. 新しいスナップショットでテストを通します。`node --test tests/wasm/native-bridge.test.mjs`は
   既定では`examples/mobile-wasm/dist/`を対象にします。`WEBFT8_REFERENCE_DIR=docs/mobile-wasm/v1-<ハッシュ>`
   を付けて再実行すると、Pagesに載る形のディレクトリを対象にします。**`index.json`を公開する前に**行います。
4. スナップショットのディレクトリと`index.json`を、ビルド元のソースの版と同じコミットに入れます
   （`SOURCE.md`が`git log -- docs/mobile-wasm/v1-<hash>`でその版を指すためです）。
5. Pagesに載った後、取得して確かめます。公開された`ft8_web_bg.wasm`の`sha256sum`が、
   `manifest.json`の`wasmSha256`と一致することを見ます。
6. スナップショットをzipにしてGitHub Releaseに添付します（`webft8-mobile-wasm-v1-<hash>.zip`。
   `v1-<hash>/`ディレクトリと`index.json`を入れます。v0.10.2と同じ形です）。リリースノートには、
   どれが最新で、以前のものも配信し続けることを書きます。
7. ネイティブアプリの開発者へ、新しい`endpointURL`と、ファイルごとのSHA-256を伝えます
   （v4.20は、HTML・JS・WASMの5ファイルを照合します。`manifest.json`にあるのはJSとWASMの2つなので、
   ディレクトリで`sha256sum`を取れば全ファイルの値が出ます）。アプリ側はURLとハッシュを差し替え、
   アプリの更新として審査に出し直します（Issue #14）。それまでは、旧スナップショットが使われ続けます。

### 公開しないコミットでの扱い

コミットフックは`deploy.sh`を実行し、**コミットのたびに**スナップショットを作って`git add -f docs/mobile-wasm/`
でステージします。PWAだけを更新して、モバイル用は公開しないときは、pushする前に取り除きます。

```sh
git rm -r --cached docs/mobile-wasm/v1-<新しいハッシュ>
rm -rf docs/mobile-wasm/v1-<新しいハッシュ>
git checkout origin/main -- docs/mobile-wasm/index.json
git commit --amend --no-verify --no-edit    # フックを通すと、また作られます
git diff origin/main --stat -- docs/mobile-wasm   # 何も出なければ、モバイル用は変わっていません
```

以後、文書だけのコミットも`--no-verify`で行います（PWAの`docs/`は、フックが再生成するものなので、
PWAを変えたいコミットでは使いません）。

### 公開したスナップショットは変更も削除もしない

ネイティブクライアントは、完全なURLと各ファイルのSHA-256を固定し、不一致があれば
同梱のエンジンへ切り替えます。ディレクトリが変わったり無くなったりすると、固定している
すべてのアプリが外部エンジンを使えなくなります。ストア審査を通ったアプリを別のURLへ
向け直すには、アプリの新しいリリースが要ります。そのため、公開した
`docs/mobile-wasm/v1-<hash>/`は編集・上書き・削除をしません。修正は、新しいハッシュの
新しいスナップショットとして出し、古いディレクトリはそのまま残します。

`index.json`は、最新のスナップショットを知るための案内です。アプリが実行時に読んで
最新へ追従する用途ではありません。追従すると、審査を通っていない版を取り込むことになります
（Issue #14で懸念された点です）。`index.json`を新しいスナップショットへ動かすのは、
手順3のテストの後です。
