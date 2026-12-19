import SwiftUI

/// App language. Finnish first, English as the second locale (VOON IQ rule).
enum Lang: String, CaseIterable, Identifiable {
    case fi, en

    static let storageKey = "lang"
    static var systemDefault: Lang {
        Locale.preferredLanguages.first?.hasPrefix("en") == true ? .en : .fi
    }

    var id: String { rawValue }
    var name: String { self == .fi ? "Suomi" : "English" }
    var locale: Locale { Locale(identifier: self == .fi ? "fi_FI" : "en_GB") }

    /// `lang("Etusivu", "Home")`
    func callAsFunction(_ fi: String, _ en: String) -> String { self == .fi ? fi : en }
    func callAsFunction(_ text: LocalizedText) -> String { self(text.fi, text.en) }
}

struct LocalizedText: Codable, Hashable {
    let fi: String
    let en: String
}

extension EnvironmentValues {
    @Entry var lang: Lang = .fi
}
