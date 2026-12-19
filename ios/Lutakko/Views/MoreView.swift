import SwiftUI

struct MoreView: View {
    @Environment(\.lang) private var lang
    @Environment(ContentStore.self) private var store
    @Environment(Favorites.self) private var favorites
    @AppStorage(Lang.storageKey) private var selectedLang = Lang.systemDefault

    private var saved: [Venue] {
        favorites.slugs.compactMap { slug in store.content.venues.first { $0.slug == slug } }
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 48) {
                    section(lang("Tallennetut.", "Saved.")) {
                        if saved.isEmpty {
                            Text(lang("Tallenna paikka tai tapahtuma sydämellä, niin löydät sen täältä.",
                                      "Save a place or event with the heart and find it here."))
                                .foregroundStyle(.textSecondary)
                        }
                        ForEach(saved) { venue in
                            NavigationLink(value: venue) { VenueRow(venue: venue) }.buttonStyle(.plain)
                        }
                    }
                    section(lang("Kieli.", "Language.")) {
                        Picker(lang("Kieli", "Language"), selection: $selectedLang) {
                            ForEach(Lang.allCases) { Text($0.name).tag($0) }
                        }
                        .pickerStyle(.segmented)
                        .controlSize(.large)
                    }
                    section(lang("Lutakko lyhyesti.", "Lutakko in brief.")) { FAQList(items: store.content.faq) }
                    section(lang("Tuki ja tietosuoja.", "Support and privacy.")) { support }
                    about
                }
                .padding(Theme.margin)
                .padding(.bottom, 20)
            }
            .background(.canvas)
            .navigationTitle(lang("Lisää", "More"))
            .venueDestinations()
        }
    }

    private func section(_ title: String, @ViewBuilder content: () -> some View) -> some View {
        VStack(alignment: .leading, spacing: 16) {
            SectionTitle(title)
            content()
        }
    }

    private var support: some View {
        VStack(alignment: .leading, spacing: 4) {
            TextLink(lang("Tuki", "Support"), Site.support(lang))
            TextLink(lang("Tietosuojaseloste", "Privacy policy"), Site.privacy(lang))
            TextLink(Site.email, URL(string: "mailto:\(Site.email)")!)
        }
        .tint(.accentColor)
    }

    private var about: some View {
        VStack(alignment: .leading, spacing: 4) {
            Image(.voonLogo)
                .resizable()
                .scaledToFit()
                .frame(height: 32)
                .accessibilityLabel("VOON IQ")
                .padding(.bottom, 12)
            Text(lang("Sovelluksen on tehnyt VOON IQ Jyväskylässä.", "Made in Jyväskylä by VOON IQ."))
            Text(lang("Kuvat: Cenk Yakinlar", "Photos: Cenk Yakinlar"))
            Text(lang("Versio \(Site.appVersion)", "Version \(Site.appVersion)"))
            TextLink("lutakko.info", Site.url)
        }
        .font(.subheadline)
        .foregroundStyle(.textSecondary)
        .tint(.accentColor)
    }
}
