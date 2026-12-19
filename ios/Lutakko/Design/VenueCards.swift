import SwiftUI

/// Photo on top, text below, on a white layer.
struct VenueCard: View {
    @Environment(\.lang) private var lang
    @Environment(\.dynamicTypeSize) private var textSize
    let venue: Venue
    var imageHeight: CGFloat = 200

    private var eyebrow: String {
        if let dates = venue.dates { return dates.formatted(lang) }
        return venue.isEvent ? lang("Päivät vahvistuvat", "Dates to be confirmed") : lang(venue.eyebrow)
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Photo(path: venue.image).frame(height: imageHeight)
            VStack(alignment: .leading, spacing: 6) {
                Text(eyebrow)
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(.tint)
                Text(lang(venue.title))
                    .font(.title3.weight(.semibold))
                    .tracking(-0.4)
                    .foregroundStyle(.textPrimary)
                Text(lang(venue.subtitle))
                    .font(.subheadline)
                    .foregroundStyle(.textSecondary)
                    .lineLimit(textSize.isAccessibilitySize ? nil : 3)
            }
            .multilineTextAlignment(.leading)
            .padding(20)
            Spacer(minLength: 0)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .clipShape(.rect(cornerRadius: Theme.radius, style: .continuous))
        .card()
        .accessibilityElement(children: .combine)
    }
}

struct VenueRow: View {
    @Environment(\.lang) private var lang
    @Environment(\.dynamicTypeSize) private var textSize
    let venue: Venue

    /// The largest text sizes need the full width, so the photo moves above.
    private var layout: AnyLayout {
        textSize.isAccessibilitySize
            ? AnyLayout(VStackLayout(alignment: .leading, spacing: 12))
            : AnyLayout(HStackLayout(spacing: 16))
    }

    var body: some View {
        layout {
            Photo(path: venue.image)
                .frame(width: 84, height: 84)
                .clipShape(.rect(cornerRadius: 18, style: .continuous))
            VStack(alignment: .leading, spacing: 4) {
                Text(lang(venue.title))
                    .font(.headline)
                    .foregroundStyle(.textPrimary)
                Text(venue.dates?.formatted(lang) ?? lang(venue.eyebrow))
                    .font(.subheadline)
                    .foregroundStyle(.textSecondary)
            }
            .multilineTextAlignment(.leading)
            .frame(maxWidth: .infinity, alignment: .leading)
            if !textSize.isAccessibilitySize {
                Image(systemName: "chevron.right")
                    .font(.footnote.weight(.semibold))
                    .foregroundStyle(.textSecondary)
                    .accessibilityHidden(true)
            }
        }
        .padding(textSize.isAccessibilitySize ? 20 : 12)
        .card()
        .accessibilityElement(children: .combine)
    }
}

struct FAQList: View {
    @Environment(\.lang) private var lang
    let items: [FAQItem]

    var body: some View {
        VStack(spacing: 12) {
            ForEach(items, id: \.self) { item in
                DisclosureGroup {
                    Text(lang(item.a))
                        .font(.body)
                        .foregroundStyle(.textSecondary)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(.bottom, 12)
                } label: {
                    Text(lang(item.q))
                        .font(.headline)
                        .foregroundStyle(.textPrimary)
                        .multilineTextAlignment(.leading)
                        .frame(maxWidth: .infinity, minHeight: 56, alignment: .leading)
                }
                .padding(.horizontal, 20)
                .padding(.vertical, 4)
                .card()
            }
        }
    }
}

/// Every stack opens venues the same way.
extension View {
    func venueDestinations() -> some View {
        navigationDestination(for: Venue.self) { VenueDetailView(venue: $0) }
    }
}
