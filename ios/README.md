# Lutakko for iPhone

Native SwiftUI app, iOS 17+, Finnish and English, light and dark. No third-party packages.

- Open `ios/Lutakko.xcodeproj` and run the `Lutakko` scheme. Tests: `Cmd-U`.
- Files added under `Lutakko/` or `LutakkoTests/` join the target automatically.

## Content

The website is the only source of content. `lib/appContent.ts` builds
`https://lutakko.info/app-content.json` on every deploy. The app ships with a copy and
replaces it with the live version on launch, so text changes need no app update.

Before an App Store build, refresh the shipped copy and photos with `ios/sync-content.sh`.
If the shape of the JSON changes in a breaking way, raise `schemaVersion` in both places:
older apps then keep the last copy they understood.

## Not launched yet

Built, but off in `Lutakko/Commerce/Features.swift`. The flags are compile-time because
Apple reviews what ships, so turning one on is a new app version.

| Flag | Ready | Still needed |
|---|---|---|
| `sponsors` | `ads` table query, labelled ad card on Home and event pages | Supabase values, App Store privacy answers |
| `bookings` | Form and insert into the `bookings` table | Supabase values, sign-in (with in-app account deletion), list of own bookings |
| `tickets` | Ticket FAQ and link to the organiser's shop | Nothing for links. Own sales need a payment provider |

Supabase values: build settings `SUPABASE_HOST` (host only, no `https://`) and
`SUPABASE_ANON_KEY` (the public anon key, never the service role key).

## App Store

- [MOBIL-UYGULAMA-REHBERI.md](MOBIL-UYGULAMA-REHBERI.md): every step to the App Store, and what is still open (in Turkish)
- [store/app-store.md](store/app-store.md): texts and answers for App Store Connect
- `ios/screenshots.sh`: makes the App Store screenshots from the running app
- `LutakkoUI` scheme: screenshots, accessibility audit, largest text size and landscape

The app collects no data. Turning on a feature above changes the privacy answers and
https://lutakko.info/tietosuoja/.
