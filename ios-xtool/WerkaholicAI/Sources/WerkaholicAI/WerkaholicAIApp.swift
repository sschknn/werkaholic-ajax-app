import SwiftUI

@main
struct WerkaholicAIApp: App {
    var body: some Scene {
        WindowGroup {
            WerkaholicWebView()
                .ignoresSafeArea()
        }
    }
}
