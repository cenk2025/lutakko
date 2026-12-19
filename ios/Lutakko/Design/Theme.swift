import SwiftUI

/// VOON IQ tokens: neutral canvas plus one accent gradient. Colours live in
/// Assets.xcassets so light and dark stay in one place. Type is the system
/// font (the brand's fallback for Inter), so Dynamic Type works everywhere.
enum Theme {
    /// Anything with small white text on it (at least 4.6:1).
    static let buttonGradient = LinearGradient(
        colors: [Color(red: 0.898, green: 0.098, blue: 0.169), Color(red: 0.851, green: 0.165, blue: 0.388)],
        startPoint: .leading, endPoint: .trailing
    )
    static let radius: CGFloat = 28
    static let margin: CGFloat = 20
}

extension View {
    /// White layer on the grey canvas. Depth comes from the layer, not a border.
    func card() -> some View {
        background(.surface, in: .rect(cornerRadius: Theme.radius, style: .continuous))
            .shadow(color: .black.opacity(0.05), radius: 16, y: 6)
    }
}

struct PrimaryButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.body.weight(.semibold))
            .foregroundStyle(.white)
            .padding(.horizontal, 22)
            .frame(maxWidth: .infinity, minHeight: 50)
            .background(Theme.buttonGradient, in: .capsule)
            .opacity(configuration.isPressed ? 0.8 : 1)
    }
}

/// Text link whose whole 44 pt high area can be tapped.
struct TextLink: View {
    let title: String
    let url: URL

    init(_ title: String, _ url: URL) {
        self.title = title
        self.url = url
    }

    var body: some View {
        Link(destination: url) {
            Text(title).foregroundStyle(.tint).frame(minWidth: 44, minHeight: 44).contentShape(.rect)
        }
    }
}

extension View {
    /// Photo runs under the bar where the system draws its buttons on glass
    /// (iOS 26+). Older systems get a solid bar so the buttons stay readable.
    @ViewBuilder func photoUnderNavigationBar() -> some View {
        if #available(iOS 26, *) {
            ignoresSafeArea(edges: .top)
        } else {
            toolbarBackground(.visible, for: .navigationBar)
        }
    }
}

extension Color {
    /// On iOS 26+ bar buttons sit on glass over the photo, where the accent is hard to see.
    static var barButton: Color {
        if #available(iOS 26, *) { .textPrimary } else { .accentColor }
    }
}

struct SectionTitle: View {
    let text: String
    init(_ text: String) { self.text = text }

    var body: some View {
        Text(text)
            .font(.title.weight(.semibold))
            .tracking(-0.6)
            .foregroundStyle(.textPrimary)
            .accessibilityAddTraits(.isHeader)
    }
}

/// Photo from the app bundle, else from the website (for photos added later).
struct Photo: View {
    let path: String

    private static let cache = NSCache<NSString, UIImage>()

    private var bundled: UIImage? {
        // "/images/featured/food-sauna/hero.jpg" -> "food-sauna__hero.jpg"
        let name = path.split(separator: "/").suffix(2).joined(separator: "__")
        if let hit = Self.cache.object(forKey: name as NSString) { return hit }
        guard let url = Bundle.main.url(forResource: name, withExtension: nil),
              let image = UIImage(contentsOfFile: url.path) else { return nil }
        Self.cache.setObject(image, forKey: name as NSString)
        return image
    }

    var body: some View {
        // The clear base takes the proposed size; the photo fills it without stretching.
        Color.clear
            .overlay {
                if let bundled {
                    Image(uiImage: bundled).resizable().scaledToFill()
                } else {
                    AsyncImage(url: URL(string: path, relativeTo: Site.url)) { image in
                        image.resizable().scaledToFill()
                    } placeholder: {
                        Color.surface
                    }
                }
            }
            .clipped()
            .contentShape(.rect)
            .accessibilityHidden(true)
    }
}
