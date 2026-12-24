import Foundation
import Testing
@testable import Lutakko

private func day(_ text: String) -> Date {
    try! Date(text + "T12:00:00Z", strategy: .iso8601)
}

@MainActor
struct ContentTests {
    let store = ContentStore(cacheDirectory: .temporaryDirectory.appending(path: UUID().uuidString))

    @Test func bundledContentIsComplete() {
        #expect(store.content.venues.count == 30)
        #expect(store.content.stay.hotels.count == 8)
        for venue in store.content.venues {
            let photo = venue.image.split(separator: "/").suffix(2).joined(separator: "__")
            #expect(Bundle.main.url(forResource: photo, withExtension: nil) != nil, "\(venue.slug) has no bundled photo")
            #expect(venue.isEvent || store.placeGroups.contains { $0.id == venue.group }, "\(venue.slug) is in no tab")
        }
    }

    @Test func eventsAreSortedAndPastOnesDropped() {
        #expect(store.events(at: day("2026-12-19")).map(\.slug)
            == ["kansainvaliset-suurmarkkinat", "olutsatama", "suomipop", "secto-rally",
                "vauhti-kiihtyy", "finlandia-marathon", "wemmi", "little-italy"])
        #expect(store.events(at: day("2027-07-17")).first?.slug == "suomipop")
        #expect(store.events(at: day("2027-07-18")).first?.slug == "secto-rally")
    }

    @Test func linksToTheWebsite() throws {
        let venue = try #require(store.content.venues.first { $0.slug == "suomipop" })
        #expect(venue.webURL.absoluteString == "https://lutakko.info/venues/suomipop/")
    }

    @Test func rejectsBrokenOrNewerFeeds() throws {
        #expect(ContentStore.decode(Data("<html>".utf8)) == nil)
        let url = try #require(Bundle.main.url(forResource: "content", withExtension: "json"))
        let newer = try String(contentsOf: url, encoding: .utf8).replacing("\"schemaVersion\": 1", with: "\"schemaVersion\": 2")
        #expect(ContentStore.decode(Data(newer.utf8)) == nil)
    }

    @Test func favoritesPersist() throws {
        let defaults = try #require(UserDefaults(suiteName: UUID().uuidString))
        let venue = store.content.venues[0]
        Favorites(defaults: defaults).toggle(venue)
        let reloaded = Favorites(defaults: defaults)
        #expect(reloaded.contains(venue))
        reloaded.toggle(venue)
        #expect(!Favorites(defaults: defaults).contains(venue))
    }
}

struct EventDatesTests {
    let dates = EventDates(start: "2027-07-29", end: "2027-08-01")!

    @Test func countsDownInFinnishDays() {
        #expect(dates.daysUntilStart(from: day("2027-07-27")) == 2)
        // 22:30 UTC is already the next day in Finland.
        #expect(dates.daysUntilStart(from: try! Date("2027-07-27T22:30:00Z", strategy: .iso8601)) == 1)
        #expect(dates.countdown(.fi, from: day("2027-07-28")) == "Huomenna")
        #expect(dates.countdown(.en, from: day("2027-08-01")) == "On now")
        #expect(dates.countdown(.en, from: day("2027-08-02")) == nil)
    }

    @Test func formatsForBothLanguages() {
        #expect(dates.formatted(.fi).contains("29.7."))
        #expect(dates.formatted(.fi).contains("1.8.2027"))
        #expect(dates.formatted(.en).contains("Jul"))
    }

    @Test func rejectsReversedDates() {
        #expect(EventDates(start: "2027-08-01", end: "2027-07-29") == nil)
    }
}

/// The unlaunched features must stay off and leave no trace in the normal copy.
@MainActor
struct CommerceTests {
    let backend = Backend(url: URL(string: "https://example.test/rest/v1/")!, anonKey: "key")

    @Test func flagsAreOff() {
        #expect(!Features.sponsors)
        #expect(!Features.bookings)
        #expect(!Features.tickets)
    }

    @Test func visibleCopyHasNoSalesLines() {
        let content = ContentStore.bundled
        var lines = content.faq.flatMap { [$0.q.fi, $0.a.fi, $0.a.en] }
        // Reserved Gym rents by the hour and Morton takes groups: their own service, not ours.
        for venue in content.venues where !["reserved-gym", "morton"].contains(venue.slug) {
            lines += venue.highlights.fi + venue.facts.map(\.label.fi) + venue.faq.map(\.q.fi)
        }
        for line in lines {
            for word in ["liput", "varau", "booking", "sponsor"] {
                #expect(!line.localizedCaseInsensitiveContains(word), "\(line)")
            }
        }
    }

    @Test func ticketDataIsReady() throws {
        let venue = try #require(ContentStore.bundled.venues.first { $0.slug == "suomipop" })
        #expect(TicketSection.shopURL(venue)?.absoluteString == "https://suomipopfestivaali.fi/jyvaskyla/liput")
        #expect(!venue.commerce.ticketFaq.isEmpty)
    }

    @Test func bookingMatchesTheTable() throws {
        let start = day("2027-07-05")
        let booking = NewBooking(userId: UUID(), kind: .sauna, itemKey: "viilu", startsAt: start,
                                 endsAt: start.addingTimeInterval(7200), partySize: 4, notes: nil)
        let request = try BookingService.request(backend, booking, token: "user-token")
        let body = try #require(try JSONSerialization.jsonObject(with: request.httpBody ?? Data()) as? [String: Any])
        #expect(Set(body.keys) == ["user_id", "kind", "item_key", "starts_at", "ends_at", "party_size"])
        #expect(body["starts_at"] as? String == "2027-07-05T12:00:00Z")
        #expect(request.value(forHTTPHeaderField: "Authorization") == "Bearer user-token")
    }

    @Test func adRequestTargetsTheSlug() {
        let url = AdService.request(backend, placement: .eventTakeover, slug: "suomipop").url?.absoluteString ?? ""
        #expect(url.contains("placement=eq.event-takeover"))
        #expect(url.contains("target_slug.eq.suomipop"))
    }
}

struct LegalTests {
    /// App Review opens these, and both stores' forms use the same addresses.
    @Test func legalPages() {
        #expect(Site.privacy(.fi).absoluteString == "https://lutakko.info/tietosuoja/")
        #expect(Site.support(.en).absoluteString == "https://lutakko.info/tuki/#en")
        #expect(Site.appVersion.hasPrefix("1."))
    }
}
