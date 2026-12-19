import SwiftUI

struct HomeView: View {
    @Environment(\.lang) private var lang
    @Environment(ContentStore.self) private var store
    @Environment(\.verticalSizeClass) private var height

    @State private var heroIsGone = false

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 56) {
                    hero
                    let events = store.events()
                    if let next = events.first(where: { $0.dates != nil }) {
                        nextEvent(next)
                        shelf(lang("Tulossa Lutakkoon.", "Coming up in Lutakko."),
                              events.filter { $0.slug != next.slug })
                    }
                    if Features.sponsors { SponsorSlot(placement: .categoryCard).padding(.horizontal, Theme.margin) }
                    ForEach(store.placeGroups) { group in
                        shelf(lang(group.title) + ".", store.places(in: group.id))
                    }
                }
                .padding(.bottom, 40)
            }
            .background(.canvas)
            .ignoresSafeArea(edges: .top)
            .overlay(alignment: .top) {
                // Keeps the clock readable once text scrolls under it.
                Color.clear
                    .frame(height: 0)
                    .background(.bar, ignoresSafeAreaEdges: .top)
                    .opacity(heroIsGone ? 1 : 0)
            }
            .toolbar(.hidden, for: .navigationBar)
            .venueDestinations()
        }
    }

    private var hero: some View {
        Photo(path: "/images/featured/marina-recreation/hero.jpg")
            .frame(height: height == .compact ? 300 : 520)
            .overlay {
                LinearGradient(colors: [.black.opacity(0.25), .clear, .black.opacity(0.75)], startPoint: .top, endPoint: .bottom)
            }
            .overlay(alignment: .bottomLeading) {
                VStack(alignment: .leading, spacing: 10) {
                    Text("Lutakko.")
                        .font(.system(size: 60, weight: .semibold))
                        .tracking(-2)
                        .minimumScaleFactor(0.6)
                        .accessibilityAddTraits(.isHeader)
                    Text(lang("Tapahtumat, ravintolat ja saunat Jyväskylän satamassa.",
                              "Events, restaurants and saunas at Jyväskylä harbour."))
                        .font(.title3)
                }
                .foregroundStyle(.white)
                .padding(Theme.margin)
                .padding(.bottom, 12)
            }
            .onGeometryChange(for: Bool.self) { $0.frame(in: .global).maxY < 60 } action: { heroIsGone = $0 }
    }

    private func nextEvent(_ venue: Venue) -> some View {
        VStack(alignment: .leading, spacing: 20) {
            VStack(alignment: .leading, spacing: 4) {
                if let countdown = venue.dates?.countdown(lang) {
                    Text(countdown).font(.headline).foregroundStyle(.tint)
                }
                SectionTitle(lang("Seuraava tapahtuma.", "Next event."))
            }
            NavigationLink(value: venue) { VenueCard(venue: venue, imageHeight: 240) }
                .buttonStyle(.plain)
        }
        .padding(.horizontal, Theme.margin)
    }

    private func shelf(_ title: String, _ venues: [Venue]) -> some View {
        VStack(alignment: .leading, spacing: 20) {
            SectionTitle(title).padding(.horizontal, Theme.margin)
            ScrollView(.horizontal) {
                HStack(alignment: .top, spacing: 16) {
                    ForEach(venues) { venue in
                        NavigationLink(value: venue) {
                            VenueCard(venue: venue, imageHeight: 170)
                                .frame(width: 280)
                                .frame(maxHeight: .infinity)
                        }
                        .buttonStyle(.plain)
                    }
                }
                .fixedSize(horizontal: false, vertical: true)
                .scrollTargetLayout()
                .padding(.vertical, 4)
            }
            .contentMargins(.horizontal, Theme.margin, for: .scrollContent)
            .scrollTargetBehavior(.viewAligned)
            .scrollIndicators(.hidden)
            .scrollClipDisabled()
        }
    }
}
