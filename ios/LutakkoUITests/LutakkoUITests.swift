import XCTest

/// Walks the whole app. Run with the `LutakkoUI` scheme.
@MainActor
class AppWalk: XCTestCase {
    override func setUp() { continueAfterFailure = true }

    func launch(_ lang: String, textSize: String = "UICTContentSizeCategoryL") -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-lang", lang, "-AppleLanguages", "(\(lang))",
                               "-UIPreferredContentSizeCategoryName", textSize]
        app.launch()
        return app
    }

    /// Tabs by position, so the walk is the same in both languages.
    func open(tab index: Int, in app: XCUIApplication) {
        app.tabBars.buttons.element(boundBy: index).tap()
        sleep(1)
    }

    func openVenue(_ title: String, in app: XCUIApplication) {
        let card = app.buttons.matching(NSPredicate(format: "label CONTAINS[c] %@", title)).firstMatch
        XCTAssertTrue(card.waitForExistence(timeout: 5), title)
        card.tap()
        sleep(1)
    }
}

/// App Store screenshots, see `ios/screenshots.sh`.
final class Screenshots: AppWalk {
    func testFinnish() { shoot("fi") }
    func testEnglish() { shoot("en") }

    private func shoot(_ lang: String) {
        let app = launch(lang)
        sleep(3)
        keep("\(lang)-01")
        open(tab: 1, in: app)
        keep("\(lang)-02")
        openVenue("SuomiPop", in: app)
        keep("\(lang)-03")
        open(tab: 2, in: app)
        keep("\(lang)-04")
        openVenue("Viilu", in: app)
        keep("\(lang)-05")
        open(tab: 3, in: app)
        sleep(5)
        keep("\(lang)-06")
    }

    private func keep(_ name: String) {
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot(), quality: .original)
        shot.name = name
        shot.lifetime = .keepAlways
        add(shot)
    }
}

/// Apple's own accessibility audit on every kind of screen.
final class Accessibility: AppWalk {
    func testAudit() throws {
        let app = launch("fi")
        sleep(2)
        try audit(app, "Etusivu")
        open(tab: 1, in: app)
        try audit(app, "Tapahtumat")
        openVenue("SuomiPop", in: app)
        try audit(app, "Tapahtuma")
        open(tab: 2, in: app)
        try audit(app, "Paikat")
        open(tab: 4, in: app)
        try audit(app, "Lisää")
    }

    /// Nothing may crash or lose its buttons at the largest text size.
    func testLargestText() {
        let app = launch("fi", textSize: "UICTContentSizeCategoryAccessibilityXXXL")
        sleep(2)
        for (index, name) in ["Etusivu", "Tapahtumat", "Paikat", "Kartta", "Lisää"].enumerated() {
            open(tab: index, in: app)
            keep("xxxl-\(name)")
        }
        open(tab: 1, in: app)
        openVenue("SuomiPop", in: app)
        keep("xxxl-Tapahtuma")
        XCTAssertTrue(app.buttons["Lisää kalenteriin"].exists)
    }

    func testLandscape() {
        XCUIDevice.shared.orientation = .landscapeLeft
        defer { XCUIDevice.shared.orientation = .portrait }
        let app = launch("fi")
        sleep(2)
        for (index, name) in ["Etusivu", "Tapahtumat", "Paikat", "Kartta", "Lisää"].enumerated() {
            open(tab: index, in: app)
            keep("wide-\(name)")
        }
    }

    private func audit(_ app: XCUIApplication, _ screen: String) throws {
        try app.performAccessibilityAudit { issue in
            let element = issue.element.map { "\($0.elementType.rawValue) '\($0.label.prefix(60))' \($0.frame)" } ?? "-"
            print("AUDIT \(screen) | \(issue.compactDescription) | \(element)")
            return true
        }
    }

    private func keep(_ name: String) {
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        shot.name = name
        shot.lifetime = .keepAlways
        add(shot)
    }
}
