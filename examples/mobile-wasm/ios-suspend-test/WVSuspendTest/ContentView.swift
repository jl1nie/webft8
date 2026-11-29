// SPDX-License-Identifier: Apache-2.0
import SwiftUI

struct ContentView: View {
    @EnvironmentObject var r: WebRunner
    @Environment(\.scenePhase) private var phase

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Picker("WebView", selection: $r.mode) {
                ForEach(AttachMode.allCases) { Text($0.rawValue).tag($0) }
            }
            .pickerStyle(.menu)
            .disabled(r.running)

            Toggle("Silent audio session (background audio)", isOn: $r.audioOn)
                .disabled(r.running)

            Toggle("inactiveSchedulingPolicy = .none (iOS 17+)", isOn: $r.noInactiveThrottle)
                .disabled(r.running)

            HStack {
                Button(r.running ? "Stop" : "Start") { r.running ? r.stop() : r.start() }
                    .buttonStyle(.borderedProminent)
                Button("Clear log") { r.clearLog() }.disabled(r.running)
                ShareLink(item: r.logURL) { Label("Log", systemImage: "square.and.arrow.up") }
            }

            if r.running, r.mode == .visible, let wv = r.webView {
                WebViewHost(webView: wv).frame(height: 120).border(.gray)
            }

            ScrollViewReader { proxy in
                ScrollView {
                    Text(r.lines.joined(separator: "\n"))
                        .font(.system(size: 10, design: .monospaced))
                        .frame(maxWidth: .infinity, alignment: .leading)
                    Color.clear.frame(height: 1).id("end")
                }
                .onChange(of: r.lines.count) { _ in proxy.scrollTo("end") }
            }
        }
        .padding()
        .onAppear {
            let a = CommandLine.arguments
            if a.contains("--autostart") {
                if a.contains("--hidden") { r.mode = .hidden }
                if a.contains("--visible") { r.mode = .visible }
                if a.contains("--audio") { r.audioOn = true }
                if a.contains("--nothrottle") { r.noInactiveThrottle = true }
                r.start()
            }
        }
        .onChange(of: phase) { new in r.log("scenePhase=\(String(describing: new))") }
    }
}
