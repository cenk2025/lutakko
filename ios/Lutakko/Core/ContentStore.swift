import Foundation
import Observation

/// Shows the newest content available: last download, else the bundled copy.
@MainActor
@Observable
final class ContentStore {
    private(set) var content: AppContent

    private let cacheURL: URL
    private let session: URLSession

    init(session: URLSession = .shared, cacheDirectory: URL = .cachesDirectory) {
        self.session = session
        // Per build, so an app update never falls back to content older than its own.
        let build = Bundle.main.object(forInfoDictionaryKey: "CFBundleVersion") as? String ?? "0"
        cacheURL = cacheDirectory.appending(path: "content-\(build).json")
        content = (try? Data(contentsOf: cacheURL)).flatMap(Self.decode) ?? Self.bundled
    }

    static let bundled: AppContent = {
        guard let url = Bundle.main.url(forResource: "content", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let content = decode(data)
        else { fatalError("content.json is missing or invalid, run ios/sync-content.sh") }
        return content
    }()

    /// Rejects broken or newer-format feeds so the app keeps its last good copy.
    nonisolated static func decode(_ data: Data) -> AppContent? {
        guard let content = try? JSONDecoder().decode(AppContent.self, from: data),
              content.schemaVersion == AppContent.supportedSchema,
              !content.venues.isEmpty
        else { return nil }
        return content
    }

    func refresh() async {
        var request = URLRequest(url: Site.content, cachePolicy: .reloadRevalidatingCacheData)
        request.timeoutInterval = 15
        guard let (data, response) = try? await session.data(for: request),
              (response as? HTTPURLResponse)?.statusCode == 200,
              let fresh = Self.decode(data)
        else { return }
        content = fresh
        try? data.write(to: cacheURL, options: .atomic)
    }

    // MARK: Queries

    /// Upcoming first by date, then events whose dates are not announced. Past ones are dropped.
    func events(at now: Date = .now) -> [Venue] {
        content.venues
            .filter { $0.isEvent && $0.dates?.isOver(at: now) != true }
            .sorted { ($0.dates?.start ?? .distantFuture) < ($1.dates?.start ?? .distantFuture) }
    }

    var places: [Venue] { content.venues.filter { !$0.isEvent } }
    var placeGroups: [VenueGroup] { content.groups.filter { $0.id != VenueGroup.events } }
    func places(in group: String) -> [Venue] { places.filter { $0.group == group } }
}

/// Places and events the user has saved, kept on the device only.
@MainActor
@Observable
final class Favorites {
    private static let key = "favorites"
    private let defaults: UserDefaults
    private(set) var slugs: [String]

    init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
        slugs = defaults.stringArray(forKey: Self.key) ?? []
    }

    func contains(_ venue: Venue) -> Bool { slugs.contains(venue.slug) }

    func toggle(_ venue: Venue) {
        if let index = slugs.firstIndex(of: venue.slug) {
            slugs.remove(at: index)
        } else {
            slugs.append(venue.slug)
        }
        defaults.set(slugs, forKey: Self.key)
    }
}
