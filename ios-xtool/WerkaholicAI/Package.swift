// swift-tools-version: 5.9

import PackageDescription

let package = Package(
    name: "WerkaholicAI",
    platforms: [.iOS(.v17)],
    products: [
        .library(
            name: "WerkaholicAI",
            targets: ["WerkaholicAI"]
        ),
    ],
    targets: [
        .target(
            name: "WerkaholicAI",
            resources: [.copy("Web")]
        ),
    ]
)
