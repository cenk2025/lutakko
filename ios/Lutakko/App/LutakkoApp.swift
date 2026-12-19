import SwiftUI

@main
struct LutakkoApp: App {
    @State private var store = ContentStore()
    @State private var favorites = Favorites()
    @AppStorage(Lang.storageKey) private var lang = Lang.systemDefault

    var body: some Scene {
        WindowGroup {
            RootView()
                .environment(store)
                .environment(favorites)
                .environment(\.lang, lang)
                .environment(\.locale, lang.locale)
                .tint(.accentColor)
                .task { await store.refresh() }
        }
    }
}

struct RootView: View {
    @Environment(\.lang) private var lang

    var body: some View {
        TabView {
            HomeView()
                .tabItem { Label(lang("Etusivu", "Home"), systemImage: "house") }
            EventsView()
                .tabItem { Label(lang("Tapahtumat", "Events"), systemImage: "calendar") }
            PlacesView()
                .tabItem { Label(lang("Paikat", "Places"), systemImage: "fork.knife") }
            MapTab()
                .tabItem { Label(lang("Kartta", "Map"), systemImage: "map") }
            MoreView()
                .tabItem { Label(lang("Lisää", "More"), systemImage: "ellipsis") }
        }
    }
}
