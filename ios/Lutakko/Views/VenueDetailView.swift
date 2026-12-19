import EventKit
import EventKitUI
import SwiftUI

struct VenueDetailView: View {
    @Environment(\.lang) private var lang
    @Environment(\.openURL) private var openURL
    @Environment(\.verticalSizeClass) private var height
    @Environment(ContentStore.self) private var store
    @Environment(Favorites.self) private var favorites
    @State private var addsToCalendar = false
    @State private var isBooking = false

    let venue: Venue

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 44) {
                VStack(alignment: .leading, spacing: 28) {
                    Photo(path: venue.image).frame(height: height == .compact ? 240 : 360)
                    header
                    actions
                }
                Group {
                    if !venue.facts.isEmpty { facts }
                    if !venue.lineup.isEmpty { lineup }
                    about
                    if Features.sponsors { SponsorSlot(placement: .eventTakeover, slug: venue.slug) }
                    if Features.tickets { TicketSection(venue: venue) }
                    if venue.showsStay { StaySection(stay: store.content.stay) }
                    if !venue.faq.isEmpty {
                        VStack(alignment: .leading, spacing: 20) {
                            SectionTitle(lang("Hyvä tietää.", "Good to know."))
                            FAQList(items: venue.faq)
                        }
                    }
                }
                .padding(.horizontal, Theme.margin)
            }
            .padding(.bottom, 40)
        }
        .background(.canvas)
        .photoUnderNavigationBar()
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItemGroup(placement: .topBarTrailing) {
                Button { favorites.toggle(venue) } label: {
                    Label(favorites.contains(venue) ? lang("Poista tallennetuista", "Remove from saved") : lang("Tallenna", "Save"),
                          systemImage: favorites.contains(venue) ? "heart.fill" : "heart")
                }
                .tint(.barButton)
                ShareLink(item: venue.webURL).tint(.barButton)
            }
        }
        .sheet(isPresented: $addsToCalendar) {
            CalendarSheet(venue: venue, lang: lang).ignoresSafeArea()
        }
        .sheet(isPresented: $isBooking) { BookingSheet(venue: venue) }
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(venue.dates?.formatted(lang) ?? lang(venue.eyebrow))
                .font(.headline)
                .foregroundStyle(.tint)
            Text(lang(venue.title))
                .font(.largeTitle.weight(.semibold))
                .tracking(-1)
                .foregroundStyle(.textPrimary)
                .accessibilityAddTraits(.isHeader)
            Text(lang(venue.subtitle))
                .font(.title3)
                .foregroundStyle(.textSecondary)
        }
        .padding(.horizontal, Theme.margin)
    }

    // MARK: Actions

    private var actions: some View {
        VStack(spacing: 8) {
            // One primary action per view.
            if Features.bookings && !venue.isEvent {
                Button(lang("Varaa", "Book")) { isBooking = true }
                    .buttonStyle(PrimaryButtonStyle())
            } else if venue.dates != nil {
                Button(lang("Lisää kalenteriin", "Add to calendar")) { addsToCalendar = true }
                    .buttonStyle(PrimaryButtonStyle())
            } else if let mapsURL {
                Button(lang("Reittiohjeet", "Directions")) { openURL(mapsURL) }
                    .buttonStyle(PrimaryButtonStyle())
            }
            ViewThatFits(in: .horizontal) {
                HStack(spacing: 24) { secondaryActions }
                VStack(spacing: 0) { secondaryActions }
            }
            .font(.body.weight(.semibold))
        }
        .padding(.horizontal, Theme.margin)
    }

    @ViewBuilder private var secondaryActions: some View {
        if venue.dates != nil, let mapsURL {
            link(lang("Reittiohjeet", "Directions"), mapsURL)
        }
        if let url = venue.url { link(lang("Verkkosivu", "Website"), url) }
        if let phone = venue.phone, let url = URL(string: "tel:" + phone.filter { !$0.isWhitespace }) {
            link(lang("Soita", "Call"), url)
        }
        if let email = venue.email, let url = URL(string: "mailto:\(email)") {
            link(lang("Sähköposti", "Email"), url)
        }
    }

    private func link(_ title: String, _ url: URL) -> some View {
        TextLink(title, url).lineLimit(1).fixedSize()
    }

    private var mapsURL: URL? {
        var items = [URLQueryItem(name: "dirflg", value: "w")]
        if let at = venue.coordinate {
            items.append(URLQueryItem(name: "daddr", value: "\(at.latitude),\(at.longitude)"))
        } else if let address = venue.address {
            items.append(URLQueryItem(name: "daddr", value: address))
        } else {
            return nil
        }
        return URL(string: "https://maps.apple.com/")?.appending(queryItems: items)
    }

    // MARK: Content

    private var facts: some View {
        VStack(alignment: .leading, spacing: 18) {
            ForEach(venue.facts, id: \.self) { fact in
                VStack(alignment: .leading, spacing: 2) {
                    Text(lang(fact.label)).font(.subheadline).foregroundStyle(.textSecondary)
                    Text(lang(fact.value)).font(.body).foregroundStyle(.textPrimary)
                }
                .accessibilityElement(children: .combine)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(24)
        .card()
    }

    private var lineup: some View {
        VStack(alignment: .leading, spacing: 16) {
            SectionTitle(lang("Esiintyjät.", "Line-up."))
            Text(venue.lineup.joined(separator: "\n"))
                .font(.title3.weight(.semibold))
                .lineSpacing(8)
                .foregroundStyle(.textPrimary)
            Text(lang("Tähän mennessä julkistetut artistit.", "Artists announced so far."))
                .font(.subheadline)
                .foregroundStyle(.textSecondary)
        }
    }

    private var about: some View {
        VStack(alignment: .leading, spacing: 16) {
            SectionTitle(lang("Tietoa.", "About."))
            Text(lang(venue.about)).font(.body).foregroundStyle(.textPrimary)
            let highlights = lang == .fi ? venue.highlights.fi : venue.highlights.en
            VStack(alignment: .leading, spacing: 12) {
                ForEach(highlights, id: \.self) { line in
                    HStack(alignment: .firstTextBaseline, spacing: 12) {
                        Image(systemName: "checkmark")
                            .font(.footnote.weight(.semibold))
                            .foregroundStyle(.tint)
                            .accessibilityHidden(true)
                        Text(line).foregroundStyle(.textPrimary)
                    }
                }
            }
        }
    }
}

struct StaySection: View {
    @Environment(\.lang) private var lang
    let stay: Stay

    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            SectionTitle(lang("Majoitus.", "Where to stay."))
            ForEach(stay.prices, id: \.self) { price in
                VStack(alignment: .leading, spacing: 4) {
                    Text(lang("noin \(price.value)", "about \(price.value)"))
                        .font(.largeTitle.weight(.semibold))
                        .tracking(-1)
                        .foregroundStyle(.tint)
                    Text(lang(price.label)).font(.headline).foregroundStyle(.textPrimary)
                    Text(lang(price.note)).font(.subheadline).foregroundStyle(.textSecondary)
                }
                .accessibilityElement(children: .combine)
            }
            Text(lang("Tapahtumaviikonloppuna hinnat voivat olla selvästi korkeampia.",
                      "Prices can be clearly higher on an event weekend."))
                .font(.subheadline)
                .foregroundStyle(.textSecondary)
            VStack(spacing: 12) {
                ForEach(stay.hotels + stay.rentals, id: \.self) { place in
                    Link(destination: place.url) {
                        HStack {
                            VStack(alignment: .leading, spacing: 3) {
                                Text(place.name).font(.headline).foregroundStyle(.textPrimary)
                                Text([place.address, lang(place.note)].compactMap(\.self).joined(separator: " · "))
                                    .font(.subheadline)
                                    .foregroundStyle(.textSecondary)
                            }
                            .multilineTextAlignment(.leading)
                            Spacer()
                            Image(systemName: "arrow.up.right").font(.footnote.weight(.semibold)).accessibilityHidden(true)
                        }
                        .padding(20)
                        .card()
                    }
                }
            }
        }
    }
}

/// System "new event" sheet. It runs out of process, so no calendar permission is needed.
private struct CalendarSheet: UIViewControllerRepresentable {
    @Environment(\.dismiss) private var dismiss
    let venue: Venue
    let lang: Lang

    func makeCoordinator() -> Coordinator { Coordinator { dismiss() } }

    func makeUIViewController(context: Context) -> EKEventEditViewController {
        let eventStore = EKEventStore()
        let event = EKEvent(eventStore: eventStore)
        event.title = lang(venue.title)
        event.location = venue.address
        event.url = venue.webURL
        event.isAllDay = true
        if let dates = venue.dates {
            // Whole days are read in the phone's time zone, so rebuild them there.
            event.startDate = Self.localDay(dates.start)
            event.endDate = Self.localDay(dates.end)
        }
        let controller = EKEventEditViewController()
        controller.eventStore = eventStore
        controller.event = event
        controller.editViewDelegate = context.coordinator
        return controller
    }

    func updateUIViewController(_: EKEventEditViewController, context _: Context) {}

    private static func localDay(_ date: Date) -> Date {
        let parts = EventDates.calendar.dateComponents([.year, .month, .day], from: date)
        return Calendar.current.date(from: parts) ?? date
    }

    final class Coordinator: NSObject, EKEventEditViewDelegate {
        let onDone: () -> Void
        init(onDone: @escaping () -> Void) { self.onDone = onDone }

        func eventEditViewController(_: EKEventEditViewController, didCompleteWith _: EKEventEditViewAction) { onDone() }
    }
}
