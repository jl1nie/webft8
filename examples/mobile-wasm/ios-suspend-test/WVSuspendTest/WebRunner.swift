// SPDX-License-Identifier: Apache-2.0
import AVFoundation
import SwiftUI
import UIKit
import WebKit

enum AttachMode: String, CaseIterable, Identifiable {
    case detached = "1 not in a window"
    case hidden = "2 in window, 1x1 hidden"
    case visible = "3 visible (control)"
    var id: String { rawValue }
}

/// Serves the bundled `Web/` folder as app://localhost/ so fetch() and
/// WebAssembly.instantiateStreaming get correct MIME types (file:// does not).
final class BundleSchemeHandler: NSObject, WKURLSchemeHandler {
    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url,
              let root = Bundle.main.url(forResource: "Web", withExtension: nil) else {
            task.didFailWithError(URLError(.badURL)); return
        }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let file = root.appendingPathComponent(String(path.dropFirst()))
        guard let data = try? Data(contentsOf: file) else {
            task.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        let mime: String
        switch file.pathExtension {
        case "html": mime = "text/html"
        case "js": mime = "text/javascript"
        case "wasm": mime = "application/wasm"
        case "wav": mime = "audio/wav"
        default: mime = "application/octet-stream"
        }
        let resp = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                   headerFields: ["Content-Type": mime,
                                                  "Content-Length": "\(data.count)"])!
        task.didReceive(resp)
        task.didReceive(data)
        task.didFinish()
    }
    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

private final class MessageProxy: NSObject, WKScriptMessageHandler {
    weak var owner: WebRunner?
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let body = m.body as? [String: Any] else { return }
        DispatchQueue.main.async { self.owner?.handle(body) }
    }
}

@MainActor
final class WebRunner: ObservableObject {
    @Published var lines: [String] = []
    @Published var running = false
    @Published var mode: AttachMode = .detached
    @Published var audioOn = false
    @Published var noInactiveThrottle = false  // WKPreferences.inactiveSchedulingPolicy = .none (iOS 17+)
    private(set) var webView: WKWebView?

    let logURL = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        .appendingPathComponent("log.txt")
    private var proxy = MessageProxy()
    private var heartbeat: Timer?
    private var lastNative = ProcessInfo.processInfo.systemUptime
    private var lastJS: TimeInterval?
    private var player: AVAudioPlayer?
    private let gapThreshold = 2.5

    // MARK: logging
    func log(_ s: String) {
        let up = String(format: "%9.2f", ProcessInfo.processInfo.systemUptime)
        let line = "\(up) \(s)"
        lines.append(line)
        print(line)
        if lines.count > 400 { lines.removeFirst(100) }
        if let d = (line + "\n").data(using: .utf8) {
            if let h = try? FileHandle(forWritingTo: logURL) {
                h.seekToEndOfFile(); h.write(d); try? h.close()
            } else {
                try? d.write(to: logURL)
            }
        }
    }

    func clearLog() {
        try? FileManager.default.removeItem(at: logURL)
        lines.removeAll()
    }

    // MARK: lifecycle
    func start() {
        guard !running else { return }
        running = true
        log("START mode=\(mode.rawValue) audio=\(audioOn) inactiveSchedulingPolicy.none=\(noInactiveThrottle)")
        if audioOn { startAudio() }

        proxy.owner = self
        let cfg = WKWebViewConfiguration()  // defaults on purpose: what a third-party app would have
        cfg.setURLSchemeHandler(BundleSchemeHandler(), forURLScheme: "app")
        cfg.userContentController.add(proxy, name: "wv")
        if noInactiveThrottle, #available(iOS 17.0, *) { cfg.preferences.inactiveSchedulingPolicy = .none }
        let size: CGRect = mode == .hidden ? CGRect(x: 0, y: 0, width: 1, height: 1)
                                           : CGRect(x: 0, y: 0, width: 320, height: 200)
        let wv = WKWebView(frame: size, configuration: cfg)
        webView = wv
        switch mode {
        case .detached: break
        case .hidden:
            wv.isHidden = true
            keyWindow()?.rootViewController?.view.addSubview(wv)
        case .visible: break  // ContentView embeds it
        }
        wv.load(URLRequest(url: URL(string: "app://localhost/index.html")!))

        lastNative = ProcessInfo.processInfo.systemUptime
        lastJS = nil
        heartbeat = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { [weak self] _ in
            Task { @MainActor in self?.beat() }
        }
    }

    func stop() {
        heartbeat?.invalidate(); heartbeat = nil
        webView?.configuration.userContentController.removeScriptMessageHandler(forName: "wv")
        webView?.removeFromSuperview()
        webView = nil
        player?.stop(); player = nil
        try? AVAudioSession.sharedInstance().setActive(false)
        running = false
        log("STOP")
    }

    private func keyWindow() -> UIWindow? {
        UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
            .flatMap(\.windows).first(where: \.isKeyWindow)
    }

    // MARK: heartbeat and messages
    private func beat() {
        let now = ProcessInfo.processInfo.systemUptime
        if now - lastNative > gapThreshold {
            log(String(format: "NATIVE GAP %.1fs (app was not running timers)", now - lastNative))
        }
        lastNative = now
    }

    func handle(_ b: [String: Any]) {
        let now = ProcessInfo.processInfo.systemUptime
        switch b["k"] as? String {
        case "tick":
            if let last = lastJS, now - last > gapThreshold {
                log(String(format: "JS GAP %.1fs (seq %@)", now - last, "\(b["seq"] ?? "?")"))
            }
            lastJS = now
            if let s = b["seq"] as? Int, s % 30 == 0 { log("js tick seq=\(s)") }
        case "decode":
            log(String(format: "decode %.0f ms, %@ station(s)",
                       b["ms"] as? Double ?? -1, "\(b["stations"] ?? "?")"))
        case "vis": log("document.visibilityState=\(b["state"] ?? "?")")
        case "info": log("page: \(b["msg"] ?? "")")
        default: break
        }
    }

    // MARK: silent audio keeps the app alive in the background
    private func startAudio() {
        do {
            let s = AVAudioSession.sharedInstance()
            try s.setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try s.setActive(true)
            let p = try AVAudioPlayer(data: Self.silentWAV())
            p.numberOfLoops = -1
            p.volume = 0
            p.play()
            player = p
            log("audio session active, silent loop playing")
        } catch {
            log("audio start failed: \(error)")
        }
    }

    private static func silentWAV() -> Data {
        let rate: UInt32 = 8000, n: UInt32 = 8000
        var d = Data()
        func u32(_ v: UInt32) { var x = v.littleEndian; d.append(Data(bytes: &x, count: 4)) }
        func u16(_ v: UInt16) { var x = v.littleEndian; d.append(Data(bytes: &x, count: 2)) }
        d.append("RIFF".data(using: .ascii)!); u32(36 + n * 2)
        d.append("WAVEfmt ".data(using: .ascii)!); u32(16); u16(1); u16(1)
        u32(rate); u32(rate * 2); u16(2); u16(16)
        d.append("data".data(using: .ascii)!); u32(n * 2)
        d.append(Data(count: Int(n) * 2))
        return d
    }
}

struct WebViewHost: UIViewRepresentable {
    let webView: WKWebView
    func makeUIView(context: Context) -> WKWebView { webView }
    func updateUIView(_ v: WKWebView, context: Context) {}
}
