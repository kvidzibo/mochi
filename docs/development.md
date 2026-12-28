# Development and tests

JDK 21, Android SDK 37.2, Gradle wrapper. Targets API 35, minimum API 28. Requires an up-to-date Android System WebView (tested with WebView 124). Designed for landscape phones; some artwork uses system emoji, so appearance and character support vary. All 200 room objects, 50 animals and 12 animated visitors have original vector illustrations. The activity engine, SVG scenes, voice and games are under `app/src/main/assets/`. The Android entry point is `app/src/main/java/app/mochi/MainActivity.java`.

```sh
android-local build assembleDebug assembleDebugAndroidTest lintDebug
node --test tests/content.cjs
android-local test bash tests/android.sh
android-local test bash tests/android.sh rooms
```

Without the local wrapper use `./gradlew assembleDebug assembleDebugAndroidTest lintDebug`. Output: `app/build/outputs/apk/debug/app-debug.apk`. The smoke test requires Node 22+, an isolated `android-local` emulator and both debug APKs. It checks fullscreen recovery after edge swipes and persistent system bar reveals. It drives Android and the WebView by touch, using its debug-only developer socket to inspect state. It checks legacy furniture, room interactions, gift exchange, photo replay, a multi-room wildlife clue, the fort interior, reduced motion, two-finger painting, an awakened drawing, story creation and replay, composing music, early phrases, decoration, drawing, a personalized word round, an animal habitat, a trip checkpoint, a three-step visitor interaction, the garden-to-cake path, muted family cues, assisted answers, pauses and cold-start persistence and writes local screenshots to `build/screens/`. The longer `rooms` run checks petting, chasing, throwing the ball and reduced motion, visits all 20 rooms and plays their first wand cards. It also checks buddy play, a two-finger encore, tap and drag combinations, wildlife, rides, hidden stops and resuming a rescue after a cold restart. The debug APK is for local testing, not store distribution.

Quicksand Bold is bundled under the SIL Open Font License; see `app/src/main/assets/Quicksand-LICENSE.txt`.
