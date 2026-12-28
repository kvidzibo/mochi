# Development and tests

JDK 21, Android SDK 37.2, Gradle wrapper. Targets API 35, minimum API 28. Requires an up-to-date Android System WebView (tested with WebView 124). Designed for landscape phones; some artwork uses system emoji, so appearance and character support vary. All 200 room objects, 50 animals and 12 animated visitors have original vector illustrations. The activity engine, SVG scenes, voice and games are under `app/src/main/assets/`. The Android entry point is `app/src/main/java/app/mochi/MainActivity.java`.

```sh
android-local build assembleDebug assembleDebugAndroidTest lintDebug
node --test tests/content.cjs
tests/android.sh              # everything
tests/android.sh home touch   # only the named parts
tests/android.sh rooms        # touch, both room groups and fullscreen
```

Without the local wrapper use `./gradlew assembleDebug assembleDebugAndroidTest lintDebug`. Output: `app/build/outputs/apk/debug/app-debug.apk`. The Android test requires Node 22+, `android-local` and both debug APKs. Up to five disposable emulators share its parts, each of which starts with the app’s data cleared. `fullscreen` checks recovery after edge swipes and persistent system bar reveals. The test drives Android and the WebView by touch, using its debug-only developer socket to inspect state. `home`, `make` and `day` check legacy furniture, room interactions, gift exchange, photo replay, a multi-room wildlife clue, the fort interior, reduced motion, two-finger painting, an awakened drawing, story creation and replay, composing music, early phrases, decoration, drawing, a personalized word round, an animal habitat, a trip checkpoint, a three-step visitor interaction, the garden-to-cake path, muted family cues, assisted answers, pauses and cold-start persistence and write local screenshots to `build/screens/PART/`. `touch` checks petting, chasing, throwing the ball, reduced motion, buddy play, a two-finger encore and tap and drag combinations. `rooms-near` and `rooms-far` visit ten rooms each and play their first wand cards. They also check wildlife, rides, hidden stops and resuming a rescue after a cold restart. The debug APK is for local testing, not store distribution.

Quicksand Bold is bundled under the SIL Open Font License; see `app/src/main/assets/Quicksand-LICENSE.txt`.
