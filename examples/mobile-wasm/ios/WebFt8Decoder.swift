// SPDX-License-Identifier: Apache-2.0
// Reference transport client. No mfsk-core, generated WASM glue, or PWA GUI
// is linked into the native application. See ../README.md for limitations.
import Foundation
@preconcurrency import WebKit

@available(iOS 17.0, macOS 14.0, *)
@MainActor
public final class WebFt8Decoder: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
    public struct Message: Decodable {
        public let message: String
        public let freq_hz: Double
        public let dt_sec: Double
        public let snr_db: Double
        public let hard_errors: UInt32
        public let pass: UInt8
    }
    public struct DecodeResult {
        public let slotStartUnixMs: Int64
        public let messages: [Message]
    }
    public struct EncodedAudio {
        public let pcm16LE: Data
        public let sampleRateHz: Int
        public let sampleCount: Int
        public let signalOffsetSamples: Int
    }
    private struct Reply: Decodable {
        struct Failure: Decodable { let code: String; let message: String }
        let id: String?
        let event: String?
        let apiVersion: Int?
        let ok: Bool?
        let slotStartUnixMs: Int64?
        let messages: [Message]?
        let mode: String?
        let sampleRateHz: Int?
        let channels: Int?
        let format: String?
        let sampleCount: Int?
        let signalOffsetSamples: Int?
        let pcmBase64: String?
        let error: Failure?
    }
    public enum ClientError: Error {
        case invalidEndpoint, invalidAudio, notReady, busy, closed, timeout, invalidReply
        case backend(String)
    }
    public var onReady: (() -> Void)?
    public var onError: ((Error) -> Void)?
    private let endpoint: URL
    private let webView: WKWebView
    private var ready = false
    private var closed = false
    private var pending: (id: String, completion: (Result<Reply, Error>) -> Void)?
    private var readyTimeout: Task<Void, Never>?
    private var decodeTimeout: Task<Void, Never>?

    public init(endpoint: URL) throws {
        guard endpoint.scheme == "https", endpoint.host != nil, endpoint.user == nil else {
            throw ClientError.invalidEndpoint
        }
        self.endpoint = endpoint
        let configuration = WKWebViewConfiguration()
        configuration.preferences.inactiveSchedulingPolicy = .none
        webView = WKWebView(frame: .zero, configuration: configuration)
        super.init()
        webView.configuration.userContentController.add(WeakHandler(self), name: "webft8Native")
        webView.navigationDelegate = self
        webView.isHidden = true
        webView.load(URLRequest(url: endpoint))
        readyTimeout = Task { [weak self] in
            do { try await Task.sleep(nanoseconds: 30_000_000_000) } catch { return }
            guard let self, !self.ready, !self.closed else { return }
            self.onError?(ClientError.timeout)
        }
    }

    /// One UTC-aligned slot of raw mono 12000 Hz s16le PCM, not a WAV file.
    /// Retain this client in the existing view controller. Call on the main actor.
    public func decode(pcm16LE: Data, slotStartUnixMs: Int64,
                       completion: @escaping (Result<DecodeResult, Error>) -> Void) {
        guard !pcm16LE.isEmpty, pcm16LE.count % 2 == 0, pcm16LE.count <= 12_000 * 17 * 2,
              slotStartUnixMs >= 0, slotStartUnixMs <= 9_007_199_254_740_991 else {
            completion(.failure(ClientError.invalidAudio)); return
        }
        let request: [String: Any] = ["op": "decode", "mode": "FT8",
            "sampleRateHz": 12_000, "channels": 1, "format": "s16le",
            "slotStartUnixMs": slotStartUnixMs, "pcmBase64": pcm16LE.base64EncodedString()]
        send(request) { result in
            completion(result.flatMap { reply in
                guard reply.slotStartUnixMs == slotStartUnixMs, let messages = reply.messages else {
                    return .failure(ClientError.invalidReply)
                }
                return .success(DecodeResult(slotStartUnixMs: slotStartUnixMs, messages: messages))
            })
        }
    }

    /// Generate a full 15-second PCM slot. Does not play audio or operate PTT.
    public func encode(call1: String, call2: String, report: String, frequencyHz: Double = 1500,
                       completion: @escaping (Result<EncodedAudio, Error>) -> Void) {
        guard [call1, call2, report].allSatisfy({ $0.count <= 32 }),
              frequencyHz.isFinite, (100...2900).contains(frequencyHz) else {
            completion(.failure(ClientError.invalidAudio)); return
        }
        send(["op": "encode", "mode": "FT8", "call1": call1, "call2": call2,
              "report": report, "frequencyHz": frequencyHz]) { result in
            completion(result.flatMap { reply in
                guard reply.mode == "FT8", reply.sampleRateHz == 12_000, reply.channels == 1,
                      reply.format == "s16le", reply.sampleCount == 180_000, reply.signalOffsetSamples == 6000,
                      let base64 = reply.pcmBase64, base64.count <= 480_000,
                      let data = Data(base64Encoded: base64), data.count == 360_000 else {
                    return .failure(ClientError.invalidReply)
                }
                return .success(EncodedAudio(pcm16LE: data, sampleRateHz: 12_000,
                                            sampleCount: 180_000, signalOffsetSamples: 6000))
            })
        }
    }

    private func send(_ fields: [String: Any], completion: @escaping (Result<Reply, Error>) -> Void) {
        guard !closed else { completion(.failure(ClientError.closed)); return }
        guard ready else { completion(.failure(ClientError.notReady)); return }
        guard pending == nil else { completion(.failure(ClientError.busy)); return }
        let id = UUID().uuidString
        var request = fields
        request["id"] = id
        do {
            let data = try JSONSerialization.data(withJSONObject: request)
            let text = String(decoding: data, as: UTF8.self)
            pending = (id, completion)
            decodeTimeout = Task { [weak self] in
                do { try await Task.sleep(nanoseconds: 30_000_000_000) } catch { return }
                self?.finish(id: id, result: .failure(ClientError.timeout))
            }
            Task { [weak self] in
                guard let self, !self.closed, self.pending?.id == id else { return }
                do {
                    // Pass JSON as a string argument; never interpolate it into JS source.
                    _ = try await self.webView.callAsyncJavaScript(
                        "window.webft8Decoder.receive(message)", arguments: ["message": text],
                        in: nil, contentWorld: .page)
                } catch { self.finish(id: id, result: .failure(error)) }
            }
        } catch { completion(.failure(error)) }
    }

    private func finish(id: String, result: Result<Reply, Error>) {
        guard let current = pending, current.id == id else { return }
        pending = nil
        decodeTimeout?.cancel()
        decodeTimeout = nil
        current.completion(result)
    }

    public func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        let origin = message.frameInfo.securityOrigin
        guard !closed, message.frameInfo.isMainFrame, origin.`protocol` == "https",
              origin.host == endpoint.host, (origin.port == 0 ? 443 : origin.port) == (endpoint.port ?? 443),
              let text = message.body as? String else { return }
        do {
            let reply = try JSONDecoder().decode(Reply.self, from: Data(text.utf8))
            if reply.event == "ready" {
                guard reply.apiVersion == 1 else { throw ClientError.invalidReply }
                ready = true
                readyTimeout?.cancel()
                onReady?()
            } else if reply.event == "error" {
                ready = false
                readyTimeout?.cancel()
                let error = ClientError.backend(reply.error?.message ?? "Decoder initialization failed")
                if let id = pending?.id { finish(id: id, result: .failure(error)) }
                onError?(error)
            } else if let id = reply.id, pending?.id == id {
                if reply.ok == true {
                    finish(id: id, result: .success(reply))
                } else {
                    finish(id: id, result: .failure(ClientError.backend(reply.error?.message ?? "Invalid decoder reply")))
                }
            }
        } catch {
            if let id = pending?.id { finish(id: id, result: .failure(error)) }
            onError?(error)
        }
    }

    public func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction) async -> WKNavigationActionPolicy {
        if closed { return .cancel }
        guard let url = action.request.url, url.scheme == "https", url.host == endpoint.host,
              (url.port ?? 443) == (endpoint.port ?? 443), url.path == endpoint.path else { return .cancel }
        return .allow
    }
    public func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        readyTimeout?.cancel()
        ready = false
        if let id = pending?.id { finish(id: id, result: .failure(error)) }
        onError?(error)
    }
    public func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        readyTimeout?.cancel()
        ready = false
        if let id = pending?.id { finish(id: id, result: .failure(error)) }
        onError?(error)
    }
    public func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        ready = false
        if let id = pending?.id { finish(id: id, result: .failure(ClientError.closed)) }
        onError?(ClientError.closed) // Recreate the client to restart the engine.
    }
    public func close() {
        guard !closed else { return }
        closed = true
        ready = false
        readyTimeout?.cancel()
        if let id = pending?.id { finish(id: id, result: .failure(ClientError.closed)) }
        webView.configuration.userContentController.removeScriptMessageHandler(forName: "webft8Native")
        webView.navigationDelegate = nil
        webView.stopLoading()
        webView.loadHTMLString("", baseURL: nil) // Navigating away tears down the page's Worker.
        onReady = nil
        onError = nil
    }
    @MainActor private final class WeakHandler: NSObject, WKScriptMessageHandler {
        weak var target: WebFt8Decoder?
        init(_ target: WebFt8Decoder) { self.target = target }
        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            target?.userContentController(controller, didReceive: message)
        }
    }
}
