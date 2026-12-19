# Mochi’s Little World

A landscape Android phone game for playing together. Version 0.2 starts in Mochi’s bedroom. Tap the kitten’s nose, ears or belly, stroke its head, or tap the teddy and then the ball. No account, ads, purchases, Internet permission or server.

## Play

- **Map**: visit 20 locations. **Magnifying glass**: hear an object to find among the toys. Tap the speech bubble to repeat the prompt. The sun cycles through day, night, rain and snow.
- **Visitors**: tap the animal peeking into the room, or the gamepad → Visit friends. Each of the 20 places has its own short, three-step activity. Tap the requested picture or drag it to a friend. A different choice names the object and highlights the requested one. The picture cues work without audio.
- **Bedroom**: tap the bed to decorate. Change the walls, bedding, rug, or which side the bed is on. Your choices are saved for this player.
- **Toy box**: rotate through the room’s 10 objects. The last tray contains a visitor and a gift that opens a related game. Tap two objects in succession or drag one to another to discover combinations. Hold a toy or drag it to the backpack to bring it along. The bag holds the eight most recently packed toys. Replay the animated pair scenes in the gamepad → Discoveries album. Before the first discovery it shows an example.
- **Garden**: tap the plant pot in the garden, or choose My little garden on the gamepad. Pick a seed, tap the soil, water it, give it sunshine and pick the crop. All three plots are saved, and there are no time requirements. Carrots, sunflowers and strawberries go into the backpack. Choose Bake together after harvesting strawberries.
- **Book, gamepad, music**: 30 interactive stories, 35 minigames, 20 musical rhymes, 15 off-screen co-play prompts, animals and the word garden. Grow strawberries, then open the backpack to bake and share a cake. The 502 illustrated words include optional Spanish names, not a complete translation of the game.
- **Lock**: answer a grown-up arithmetic question for settings, up to four local player profiles, observations and the optional family album. Sessions default to five minutes. Breaks survive restarting the game; use the lock, enter both digits and tap New session to continue. An incorrect answer has a 15-second cooldown. This is a pause for co-play, not a device-wide parental-control lock. Android Back exits from a room or a break.
- **Focus and sound**: in Settings, choose which six games appear first, change the narration and sound volumes independently, and enable optional room ambience. The app waits for a touch before playing sound. Weather and place change the ambience. Animal calls are synthesized imitations.
- **Speech**: install an offline English voice in Android’s text-to-speech settings and restart the game. Spanish names require an offline Spanish voice. The game shows the text if the requested voice is unavailable. Audio is synthesized, not prerecorded narration. Play with a grown-up, particularly for spoken instructions.

## Privacy and progress

The Android host serves only packaged files to a local WebView origin. Settings and progress live in local WebView storage. The game does not ask for a microphone until a grown-up presses Record for a family greeting. Pictures use the Android document picker and are stored as small cropped copies; recordings are up to four seconds. Delete them in Family, delete a profile in Settings, or clear app data to erase everything. There is no sync or recovery service.

The adaptive stage and per-concept level are simple heuristics. Only independent matches build confidence. Dense taps are debounced, and hints/misses reduce confidence. These counts describe play, not developmental milestones. The level can also be set manually.

## Development

JDK 21, Android SDK 37.2, Gradle wrapper. Targets API 35, minimum API 28. Requires an up-to-date Android System WebView (tested with WebView 124). Designed for landscape phones; some artwork uses system emoji, so appearance and character support vary. All 200 room objects and 12 animated visitors have original vector illustrations. The activity engine, SVG scenes, voice and games are under `app/src/main/assets/`. The Android entry point is `app/src/main/java/app/mochi/MainActivity.java`.

```sh
android-local build assembleDebug lintDebug
node --test tests/content.cjs
android-local test bash tests/android.sh
```

Without the local wrapper use `./gradlew assembleDebug lintDebug`. Output: `app/build/outputs/apk/debug/app-debug.apk`. The smoke test requires Node 22+, an isolated `android-local` emulator and a debug build. It drives Android and the WebView by touch, using its debug-only developer socket to inspect state. It checks decoration, a three-step visitor interaction, the garden-to-cake path, assisted answers, pauses and cold-start persistence and writes local screenshots to `build/screens/`. The debug APK is for local testing, not store distribution.

Quicksand Bold is bundled under the SIL Open Font License; see `app/src/main/assets/Quicksand-LICENSE.txt`.
