#!/usr/bin/env bash
# Run only inside an isolated android-local test emulator, never a personal device.
set -euo pipefail
[[ ${ANDROID_SERIAL:-} == emulator-* && $(adb shell getprop ro.boot.qemu.avd_name) == android-local.* ]] || exit 2
apk=app/build/outputs/apk/debug/app-debug.apk
adb install -r "$apk"
app=app.mochi.littleworld
start() {
  adb shell am start -W -n "$app/app.mochi.MainActivity"
  sleep 3
  pid=$(adb shell pidof "$app" | tr -d '\r')
  port=$(adb forward tcp:0 "localabstract:webview_devtools_remote_$pid")
}
start
# The system immersive-mode prompt appears asynchronously, outside the WebView.
# Only touch it if the window really exists on this isolated AVD.
size=$(adb shell wm size | awk '/Physical size/{print $3}')
for _ in {1..12}; do
  windows=$(adb shell dumpsys window windows)
  if grep -qi 'ImmersiveModeConfirmation' <<< "$windows"; then
    sleep .7
    adb shell input tap "$(( ${size#*x} * 71 / 100 ))" "$(( ${size%x*} * 46 / 100 ))"
    sleep .6
    break
  fi
  sleep .5
done
# A swipe must still reveal both system bars, then return to fullscreen without a tap.
wait_for_bars() {
  local display
  for _ in {1..25}; do
    display=$(adb shell dumpsys window displays)
    if grep -q "type=statusBars .*visible=$1" <<< "$display" &&
       grep -q "type=navigationBars .*visible=$1" <<< "$display"; then return 0; fi
    sleep .2
  done
  echo "Expected status and navigation bars visible=$1" >&2
  return 1
}
wait_for_bars false
adb shell input swipe 500 0 500 200 180
wait_for_bars true
wait_for_bars false
mkdir -p build/screens
node tests/android.mjs "$port" "$@"
adb forward --remove "tcp:$port"
if [[ ${1:-} == rooms ]]; then
  # The extended run ends on arrival. Model leaving for Home before the
  # cold start; the original smoke run still tests an immediate force-stop.
  adb shell input keyevent KEYCODE_HOME
  sleep 4
fi
adb shell am force-stop "$app"
start
node tests/android.mjs "$port" "$@" restart
adb forward --remove "tcp:$port"

# Test persistent reveals in the app process, not just Android's transient swipe overlay.
adb install -r app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk
timeout 60 adb shell am instrument -w "$app.test/androidx.test.runner.AndroidJUnitRunner" | tee build/instrumentation.log
grep -Eq '^OK \([1-9][0-9]* tests?\)' build/instrumentation.log
