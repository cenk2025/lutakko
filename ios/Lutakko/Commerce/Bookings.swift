import SwiftUI

/// Insert into the `bookings` table (lib/bookings.ts on the website).
struct NewBooking: Encodable, Equatable {
    enum Kind: String, Encodable { case activity, sauna }

    var userId: UUID
    var kind: Kind
    var itemKey: String
    var startsAt: Date
    var endsAt: Date
    var partySize: Int
    var notes: String?
}

/// Signed-in user. Comes from Supabase Auth once sign-in is added to the app.
struct BookingSession {
    let userId: UUID
    let accessToken: String
}

enum BookingError: Error { case unavailable, notSignedIn, rejected }

enum BookingService {
    /// No sign-in in the app yet, so nothing can be booked.
    static var session: BookingSession? { nil }

    static func request(_ backend: Backend, _ booking: NewBooking, token: String) throws -> URLRequest {
        let encoder = JSONEncoder()
        encoder.keyEncodingStrategy = .convertToSnakeCase
        encoder.dateEncodingStrategy = .iso8601
        var request = backend.request("bookings", token: token)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("return=minimal", forHTTPHeaderField: "Prefer")
        request.httpBody = try encoder.encode(booking)
        return request
    }

    static func create(slug: String, startsAt: Date, hours: Int, partySize: Int, notes: String) async throws {
        guard Features.bookings, let backend = Backend.shared else { throw BookingError.unavailable }
        guard let session else { throw BookingError.notSignedIn }
        let booking = NewBooking(
            userId: session.userId, kind: .activity, itemKey: slug,
            startsAt: startsAt, endsAt: startsAt.addingTimeInterval(Double(hours) * 3600),
            partySize: partySize, notes: notes.isEmpty ? nil : notes
        )
        let (_, response) = try await URLSession.shared.data(for: request(backend, booking, token: session.accessToken))
        guard (response as? HTTPURLResponse)?.statusCode == 201 else { throw BookingError.rejected }
    }
}

struct BookingSheet: View {
    @Environment(\.lang) private var lang
    @Environment(\.dismiss) private var dismiss
    @State private var startsAt = Date.now.addingTimeInterval(24 * 3600)
    @State private var hours = 2
    @State private var partySize = 2
    @State private var notes = ""
    @State private var isSending = false
    @State private var error: BookingError?

    let venue: Venue

    var body: some View {
        NavigationStack {
            Form {
                DatePicker(lang("Aika", "Time"), selection: $startsAt, in: Date.now...)
                Stepper(lang("Kesto: \(hours) h", "Duration: \(hours) h"), value: $hours, in: 1...8)
                Stepper(lang("Henkilöitä: \(partySize)", "Guests: \(partySize)"), value: $partySize, in: 1...30)
                TextField(lang("Lisätiedot", "Notes"), text: $notes, axis: .vertical)
                if let error { Text(message(error)).foregroundStyle(.tint) }
                Section {
                    Button(lang("Varaa", "Book")) { Task { await send() } }
                        .buttonStyle(PrimaryButtonStyle())
                        .disabled(isSending)
                        .listRowInsets(.init())
                        .listRowBackground(Color.clear)
                }
            }
            .navigationTitle(lang(venue.title))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button(lang("Peruuta", "Cancel")) { dismiss() } }
            }
        }
    }

    private func message(_ error: BookingError) -> String {
        switch error {
        case .unavailable: lang("Varaukset eivät ole vielä käytössä.", "Bookings are not available yet.")
        case .notSignedIn: lang("Kirjaudu sisään varataksesi.", "Sign in to book.")
        case .rejected: lang("Varaus ei onnistunut. Yritä uudelleen.", "The booking failed. Please try again.")
        }
    }

    private func send() async {
        isSending = true
        defer { isSending = false }
        do {
            try await BookingService.create(slug: venue.slug, startsAt: startsAt, hours: hours, partySize: partySize, notes: notes)
            dismiss()
        } catch {
            self.error = error as? BookingError ?? .rejected
        }
    }
}
