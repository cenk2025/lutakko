import SwiftUI

struct EventsView: View {
    @Environment(\.lang) private var lang
    @Environment(ContentStore.self) private var store

    var body: some View {
        NavigationStack {
            ScrollView {
                LazyVStack(spacing: 24) {
                    ForEach(store.events()) { venue in
                        NavigationLink(value: venue) { VenueCard(venue: venue, imageHeight: 220) }
                            .buttonStyle(.plain)
                    }
                }
                .padding(Theme.margin)
            }
            .background(.canvas)
            .navigationTitle(lang("Tapahtumat", "Events"))
            .venueDestinations()
        }
    }
}

struct PlacesView: View {
    @Environment(\.lang) private var lang
    @Environment(ContentStore.self) private var store
    @State private var group: String?
    @State private var query = ""

    private var results: [Venue] {
        store.places.filter { venue in
            (group == nil || venue.group == group)
                && (query.isEmpty || [lang(venue.title), lang(venue.eyebrow), lang(venue.about)]
                    .contains { $0.localizedStandardContains(query) })
        }
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 20) {
                    filters
                    LazyVStack(spacing: 14) {
                        ForEach(results) { venue in
                            NavigationLink(value: venue) { VenueRow(venue: venue) }
                                .buttonStyle(.plain)
                        }
                    }
                    .padding(.horizontal, Theme.margin)
                    if results.isEmpty { ContentUnavailableView.search(text: query) }
                }
                .padding(.vertical, 12)
            }
            .background(.canvas)
            .navigationTitle(lang("Paikat", "Places"))
            .searchable(text: $query, placement: .navigationBarDrawer(displayMode: .always), prompt: lang("Hae paikkoja", "Search places"))
            .venueDestinations()
        }
    }

    private var filters: some View {
        ScrollView(.horizontal) {
            HStack(spacing: 8) {
                chip(lang("Kaikki", "All"), nil)
                ForEach(store.placeGroups) { chip(lang($0.title), $0.id) }
            }
        }
        .contentMargins(.horizontal, Theme.margin, for: .scrollContent)
        .scrollIndicators(.hidden)
    }

    private func chip(_ title: String, _ id: String?) -> some View {
        let selected = group == id
        return Button { group = id } label: {
            Text(title)
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(selected ? Color.canvas : Color.textPrimary)
                .padding(.horizontal, 18)
                .frame(minHeight: 44)
                .background(selected ? Color.textPrimary : Color.surface, in: .capsule)
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(selected ? .isSelected : [])
    }
}
