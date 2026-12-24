# Lutakko for Android

Native Kotlin and Jetpack Compose app, Android 8.0+, Finnish and English, light and dark.
It mirrors the iPhone app in `ios/`: same content, photos, colours and screens.

- Needs JDK 17 and the Android SDK. Put the SDK path in `local.properties` (`sdk.dir=...`).
- Build: `./gradlew assembleDebug`. Unit tests: `./gradlew testDebugUnitTest`.
- UI tests, with an emulator or phone connected: `./gradlew connectedDebugAndroidTest`.

## Content

The app reads `https://lutakko.info/app-content.json`, like the iPhone app, so text changes need no app
update. The copy and photos that ship inside the app are the iPhone app's own files in
`ios/Lutakko/Resources`. Refresh both with `ios/sync-content.sh` before a release build.

## What it does not do

No accounts, ads, analytics, sponsors, bookings or tickets, and no permissions beyond network access.
The map library asks for location; the manifest removes it. Saved places are kept out of Google backup
because https://lutakko.info/tietosuoja/ says they stay on the device. Adding any of these changes that
page and the Data safety answers in Google Play.

The map is MapLibre with OpenFreeMap tiles: no key and no cost, but the attribution must stay visible.

## Google Play

1. Once: run `android/create-upload-key.sh` in your own terminal and back up the two files it makes.
2. Raise `versionCode` (and `versionName`) in `app/build.gradle.kts` for every upload.
3. `./gradlew bundleRelease` makes `app/build/outputs/bundle/release/app-release.aab`.
4. Texts, images and form answers: [store/google-play.md](store/google-play.md) (in Turkish).
