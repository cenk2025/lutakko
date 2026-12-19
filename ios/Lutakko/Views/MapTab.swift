import MapKit
import SwiftUI

struct MapTab: View {
    /// Several places share a building, so one pin can hold more than one.
    struct Pin: Identifiable {
        let coordinate: CLLocationCoordinate2D
        var venues: [Venue]
        var id: String { venues.map(\.slug).joined(separator: "+") }
    }

    private static let harbour = MapCameraPosition.region(MKCoordinateRegion(
        center: CLLocationCoordinate2D(latitude: 62.2384, longitude: 25.7558),
        span: MKCoordinateSpan(latitudeDelta: 0.009, longitudeDelta: 0.012)
    ))

    @Environment(\.lang) private var lang
    @Environment(ContentStore.self) private var store
    @State private var camera = MapTab.harbour
    @State private var selection: String?
    @State private var path: [Venue] = []

    private var pins: [Pin] {
        store.places.reduce(into: [Pin]()) { pins, venue in
            guard let at = venue.coordinate else { return }
            if let i = pins.firstIndex(where: { $0.coordinate.latitude == at.latitude && $0.coordinate.longitude == at.longitude }) {
                pins[i].venues.append(venue)
            } else {
                pins.append(Pin(coordinate: at, venues: [venue]))
            }
        }
    }

    var body: some View {
        NavigationStack(path: $path) {
            Map(position: $camera, selection: $selection) {
                ForEach(pins) { pin in
                    Marker(pin.venues.map { lang($0.title) }.joined(separator: " · "),
                           systemImage: symbol(pin.venues[0].group), coordinate: pin.coordinate)
                        .tint(Color.accentColor)
                        .tag(pin.id)
                }
            }
            .mapStyle(.standard(pointsOfInterest: .excludingAll))
            .safeAreaInset(edge: .bottom) {
                if let pin = pins.first(where: { $0.id == selection }) {
                    VStack(spacing: 10) {
                        ForEach(pin.venues) { venue in
                            Button { path.append(venue) } label: { VenueRow(venue: venue) }
                                .buttonStyle(.plain)
                        }
                    }
                    .padding(Theme.margin)
                }
            }
            .navigationTitle(lang("Kartta", "Map"))
            .navigationBarTitleDisplayMode(.inline)
            .venueDestinations()
        }
    }

    private func symbol(_ group: String) -> String {
        switch group {
        case "food-sauna": "fork.knife"
        case "culture-sports": "music.mic"
        default: "building.2"
        }
    }
}
