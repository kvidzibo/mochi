# Mochi’s Little World

A landscape Android phone game for playing together. Version 0.11 starts in Mochi’s bedroom. Tap the kitten’s nose, ears or belly, stroke its head, or tap the teddy and then the ball. Watch where it rolls and tap the eyes under the bed to play catch with Mimi. No account, ads, purchases, Internet permission or server.

![Mochi greets you in the bedroom beside a teddy bear, a ball and an open book.](docs/screenshots/bedroom.webp)

## Play

- **Room**: Mochi watches your finger, chases the ball and reacts to pats. Every room has toys, furniture and visitors to try.
- **Four pictures** at the bottom centre: stories, music, games, trips and the magic wand.
- **Map**: visit 20 illustrated places across five islands.
- **Lock**: a grown-up arithmetic question opens settings, up to four player profiles and the optional family album. Sessions default to five minutes, and breaks survive restarting the game. To continue, use the lock, enter both digits and tap **New session**. This is a pause for co-play, not a device-wide parental-control lock.
- **Voices**: install an offline English voice in Android’s text-to-speech settings and restart the game. Spanish names need an offline Spanish voice. Play with a grown-up, particularly for spoken instructions.

<img src="docs/screenshots/forest.webp" width="49%" alt="Mochi with a reunited owl family in the snowy forest.">
<img src="docs/screenshots/my-little-band.webp" width="49%" alt="My little band: choose animal sounds and tap the keys to make a song.">

[How to play](docs/playing.md) covers everything:

- [New in 0.11](docs/playing.md#new-in-011)
- [Play with movement](docs/playing.md#play-with-movement)
- [Room play](docs/playing.md#more-room-play) and [milestones](docs/playing.md#other-room-play)
- [The magic wand](docs/playing.md#the-magic-wand)
- [Trips, stories, music, garden, settings and more](docs/playing.md#other-ways-to-play)

## Privacy and progress

The Android host serves only packaged files to a local WebView origin. Settings and progress live in local WebView storage. The game does not ask for a microphone until a grown-up presses Record for a family greeting. Pictures use the Android document picker and are stored as small cropped copies; recordings are up to four seconds. Delete them in Family, delete a profile in Settings, or clear app data to erase everything. There is no sync or recovery service.

The adaptive stage and per-concept level are simple heuristics. Only independent matches build confidence. Dense taps are debounced. Misses and requested help can reduce confidence. Automatic picture guides in the story reader and direction game count as helped without lowering confidence. These counts describe play, not developmental milestones. The level can also be set manually.

## Development

Requires JDK 21, Android SDK 37.2 and Node 22+ for the tests. The game needs an up-to-date Android System WebView.

```sh
android-local build assembleDebug assembleDebugAndroidTest lintDebug
node --test tests/content.cjs
android-local test bash tests/android.sh
```

The smoke test (`tests/android.sh`) runs only on an isolated `android-local` emulator, never a personal device, and needs both debug APKs from the build.

Output: `app/build/outputs/apk/debug/app-debug.apk`, for local testing, not store distribution. Without the `android-local` wrapper, build with `./gradlew` and the same tasks. See [Development and tests](docs/development.md) for supported versions, code layout and test coverage.

Quicksand Bold is bundled under the SIL Open Font License; see `app/src/main/assets/Quicksand-LICENSE.txt`.
