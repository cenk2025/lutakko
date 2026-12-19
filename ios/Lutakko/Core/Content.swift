import CoreLocation
import Foundation

/// Mirrors lib/appContent.ts on the website (/app-content.json).
struct AppContent: Codable {
    static let supportedSchema = 1

    let schemaVersion: Int
    let groups: [VenueGroup]
    let venues: [Venue]
    let stay: Stay
    let faq: [FAQItem]
}

struct VenueGroup: Codable, Identifiable, Hashable {
    static let events = "events"

    let id: String
    let title: LocalizedText
}

struct FAQItem: Codable, Hashable {
    let q: LocalizedText
    let a: LocalizedText
}

struct Fact: Codable, Hashable {
    let label: LocalizedText
    let value: LocalizedText
}

struct Venue: Codable, Identifiable, Hashable {
    struct Highlights: Codable, Hashable {
        let fi: [String]
        let en: [String]
    }

    /// Shown only when the matching flag in `Features` is on.
    struct Commerce: Codable, Hashable {
        let ticketInfo: String?
        let ticketFaq: [FAQItem]
    }

    let slug: String
    let group: String
    let title: LocalizedText
    let eyebrow: LocalizedText
    let subtitle: LocalizedText
    let about: LocalizedText
    let highlights: Highlights
    let image: String
    let url: URL?
    let email: String?
    let phone: String?
    let address: String?
    let latitude: Double?
    let longitude: Double?
    let startDate: String?
    let endDate: String?
    let facts: [Fact]
    let lineup: [String]
    let faq: [FAQItem]
    let showsStay: Bool
    let commerce: Commerce

    var id: String { slug }
    var isEvent: Bool { group == VenueGroup.events }
    var webURL: URL { Site.url.appending(path: "venues/\(slug)", directoryHint: .isDirectory) }

    var coordinate: CLLocationCoordinate2D? {
        guard let latitude, let longitude else { return nil }
        return CLLocationCoordinate2D(latitude: latitude, longitude: longitude)
    }

    var dates: EventDates? {
        guard let startDate, let endDate else { return nil }
        return EventDates(start: startDate, end: endDate)
    }
}

struct Stay: Codable {
    struct Price: Codable, Hashable {
        let value: String
        let label: LocalizedText
        let note: LocalizedText
    }

    struct Place: Codable, Hashable {
        let name: String
        /// Missing for booking sites such as Airbnb.
        let address: String?
        let note: LocalizedText
        let url: URL
    }

    let prices: [Price]
    let hotels: [Place]
    let rentals: [Place]
}

enum Site {
    static let url = URL(string: "https://lutakko.info/")!
    static let content = URL(string: "https://lutakko.info/app-content.json")!
    static let email = "info@lutakko.info"

    /// Both languages live on one page, English further down at `#en`.
    static func support(_ lang: Lang) -> URL { page("tuki", lang) }
    static func privacy(_ lang: Lang) -> URL { page("tietosuoja", lang) }

    private static func page(_ path: String, _ lang: Lang) -> URL {
        URL(string: "\(path)/" + (lang == .en ? "#en" : ""), relativeTo: url)!.absoluteURL
    }

    /// "1.0.0 (1)", asked for in support mail.
    static var appVersion: String {
        let info = Bundle.main.infoDictionary
        return "\(info?["CFBundleShortVersionString"] ?? "") (\(info?["CFBundleVersion"] ?? ""))"
    }
}
