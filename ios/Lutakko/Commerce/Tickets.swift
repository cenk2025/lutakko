import SwiftUI

/// Ticket info for an event. Starts as a link to the organiser's own shop;
/// in-app sales would replace the link. Event tickets are physical-world
/// goods, so Apple Pay or a web checkout applies, not In-App Purchase.
struct TicketSection: View {
    @Environment(\.lang) private var lang
    let venue: Venue

    static func shopURL(_ venue: Venue) -> URL? {
        venue.commerce.ticketInfo.flatMap { URL(string: "https://\($0)") }
    }

    var body: some View {
        if let shop = Self.shopURL(venue) {
            VStack(alignment: .leading, spacing: 20) {
                SectionTitle(lang("Liput.", "Tickets."))
                FAQList(items: venue.commerce.ticketFaq)
                TextLink(lang("Siirry lippukauppaan", "Go to ticket shop"), shop)
                    .font(.body.weight(.semibold))
            }
        }
    }
}
