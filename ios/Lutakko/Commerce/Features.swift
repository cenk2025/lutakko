/// Commercial features that are built but not launched. While a flag is off
/// its UI is never created and no request is made.
///
/// These are compile-time on purpose: Apple reviews what ships (guideline
/// 2.3.1), so turning one on means a new app version, not a remote switch.
/// ios/README.md lists what each one still needs.
enum Features {
    static let sponsors = false
    static let bookings = false
    static let tickets = false
}
