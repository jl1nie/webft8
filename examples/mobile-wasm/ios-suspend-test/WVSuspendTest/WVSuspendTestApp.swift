// SPDX-License-Identifier: Apache-2.0
import SwiftUI

@main
struct WVSuspendTestApp: App {
    @StateObject private var runner = WebRunner()
    var body: some Scene {
        WindowGroup { ContentView().environmentObject(runner) }
    }
}
