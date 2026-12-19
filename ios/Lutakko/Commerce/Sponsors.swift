import SwiftUI

/// Row of the `ads` table (lib/ads.ts on the website).
struct Ad: Decodable, Identifiable {
    enum Placement: String {
        case categoryCard = "category-card"
        case eventTakeover = "event-takeover"
    }

    let id: UUID
    let title: String
    let sponsorName: String?
    let body: String?
    let imageUrl: String?
    let ctaLabel: String?
    let ctaHref: String?

    /// Only https links are opened, as on the website.
    var link: URL? {
        ctaHref.flatMap { URL(string: $0) }.flatMap { $0.scheme?.lowercased() == "https" ? $0 : nil }
    }
}

enum AdService {
    static func request(_ backend: Backend, placement: Ad.Placement, slug: String?, now: Date = .now) -> URLRequest {
        let time = now.ISO8601Format()
        var query = [
            URLQueryItem(name: "select", value: "id,title,sponsor_name,body,image_url,cta_label,cta_href"),
            URLQueryItem(name: "placement", value: "eq.\(placement.rawValue)"),
            URLQueryItem(name: "is_active", value: "eq.true"),
            URLQueryItem(name: "and", value: "(or(starts_at.is.null,starts_at.lte.\(time)),or(ends_at.is.null,ends_at.gt.\(time)))"),
            URLQueryItem(name: "order", value: "priority.desc,created_at.desc"),
            URLQueryItem(name: "limit", value: "1"),
        ]
        if let slug { query.append(URLQueryItem(name: "or", value: "(target_slug.eq.\(slug),target_slug.is.null)")) }
        return backend.request("ads", query: query)
    }

    static func liveAd(placement: Ad.Placement, slug: String?) async -> Ad? {
        guard Features.sponsors, let backend = Backend.shared,
              let (data, _) = try? await URLSession.shared.data(for: request(backend, placement: placement, slug: slug))
        else { return nil }
        let decoder = JSONDecoder()
        decoder.keyDecodingStrategy = .convertFromSnakeCase
        return (try? decoder.decode([Ad].self, from: data))?.first
    }
}

/// Takes no space until there is a live ad. Always labelled as advertising.
struct SponsorSlot: View {
    @Environment(\.lang) private var lang
    @State private var ad: Ad?
    let placement: Ad.Placement
    var slug: String?

    var body: some View {
        Group {
            if let ad {
                VStack(alignment: .leading, spacing: 8) {
                    Text([lang("Mainos", "Ad"), ad.sponsorName].compactMap(\.self).joined(separator: " · "))
                        .font(.footnote.weight(.semibold))
                        .foregroundStyle(.textSecondary)
                    if let image = ad.imageUrl {
                        Photo(path: image).frame(height: 180).clipShape(.rect(cornerRadius: 18, style: .continuous))
                    }
                    Text(ad.title).font(.title3.weight(.semibold)).foregroundStyle(.textPrimary)
                    if let body = ad.body { Text(body).foregroundStyle(.textSecondary) }
                    if let link = ad.link {
                        TextLink(ad.ctaLabel ?? lang("Lue lisää", "Learn more"), link)
                            .font(.body.weight(.semibold))
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(20)
                .card()
            } else {
                // Keeps the view alive so the task below runs.
                Color.clear.frame(height: 0)
            }
        }
        .task { ad = await AdService.liveAd(placement: placement, slug: slug) }
    }
}
