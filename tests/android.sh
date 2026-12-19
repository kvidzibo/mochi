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
mkdir -p build/screens
node tests/android.mjs "$port"
adb forward --remove "tcp:$port"
adb shell am force-stop "$app"
start
node tests/android.mjs "$port" restart
adb forward --remove "tcp:$port"
