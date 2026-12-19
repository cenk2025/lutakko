import Foundation

/// Whole-day event window in Finnish time, whatever the phone's time zone is.
struct EventDates: Hashable {
    let start: Date
    /// First moment of the last event day.
    let end: Date

    static let timeZone = TimeZone(identifier: "Europe/Helsinki")!
    static var calendar: Calendar {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = timeZone
        return calendar
    }

    init?(start: String, end: String) {
        let parser = DateFormatter()
        parser.locale = Locale(identifier: "en_US_POSIX")
        parser.timeZone = Self.timeZone
        parser.dateFormat = "yyyy-MM-dd"
        guard let start = parser.date(from: start), let end = parser.date(from: end), end >= start else { return nil }
        self.start = start
        self.end = end
    }

    /// "15.–17.7.2027" / "15–17 Jul 2027"
    func formatted(_ lang: Lang) -> String {
        let formatter = DateIntervalFormatter()
        formatter.locale = lang.locale
        formatter.timeZone = Self.timeZone
        formatter.dateTemplate = lang == .fi ? "dMyyyy" : "dMMMyyyy"
        return formatter.string(from: start, to: end)
    }

    /// Days from `now` until the event starts; 0 or less once it has begun.
    func daysUntilStart(from now: Date = .now) -> Int {
        let calendar = Self.calendar
        return calendar.dateComponents([.day], from: calendar.startOfDay(for: now), to: start).day ?? 0
    }

    func isOver(at now: Date = .now) -> Bool {
        Self.calendar.startOfDay(for: now) > end
    }

    func countdown(_ lang: Lang, from now: Date = .now) -> String? {
        if isOver(at: now) { return nil }
        switch daysUntilStart(from: now) {
        case ...0: return lang("Käynnissä nyt", "On now")
        case 1: return lang("Huomenna", "Tomorrow")
        case let days: return lang("\(days) päivän päästä", "In \(days) days")
        }
    }
}
