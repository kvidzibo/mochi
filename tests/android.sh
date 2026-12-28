#!/usr/bin/env bash
# Runs the parts on up to five of android-local's disposable emulators, which share them. Build first.
# Usage: tests/android.sh [PART...], e.g. tests/android.sh home touch (default: everything)
set -euo pipefail
cd "$(dirname "$0")/.."

# The longest first, so none of them starts last.
all='touch day make rooms-far rooms-near home fullscreen'
if [[ -z ${PARTS:-} ]]; then
  (( $# )) || set -- $all
  if [[ $# == 1 && $1 == rooms ]]; then set -- touch rooms-near rooms-far fullscreen; fi
  out=$(mktemp -d /tmp/mochi-check.XXXXXXXX)
  export OUT=$out PARTS=$out/parts
  mkdir "$PARTS"
  for part; do
    [[ $part != *" "* && " $all " == *" $part "* ]] || { echo "No part called $part. Parts: $all" >&2; exit 2; }
    touch "$PARTS/$part"
  done
  count=$(find "$PARTS" -type f | wc -l)
  echo "Running $count parts. Logs: $out"
  declare -A log
  trap 'kill "${!log[@]}" 2>/dev/null || :; wait' EXIT
  for (( i = 1; i <= 5 && i <= count; i++ )); do
    android-local test tests/android.sh > "$out/emulator-$i.txt" 2>&1 &
    log[$!]=$out/emulator-$i.txt
  done
  failed=
  while (( ${#log[@]} )); do
    status=0
    wait -n -p pid "${!log[@]}" || status=$?
    if (( status )); then failed=1; echo "Failed: ${log[$pid]}" >&2; tail -20 "${log[$pid]}" >&2; fi
    unset "log[$pid]"
    # Nothing is left for one that is still waiting for an emulator.
    [[ $(ls "$PARTS") ]] || for pid in "${!log[@]}"; do
      grep -q '^Started' "${log[$pid]}" || { kill "$pid" 2>/dev/null || :; wait "$pid" || :; unset "log[$pid]"; }
    done
  done
  [[ ! $failed && ! $(ls "$PARTS") ]] || exit 1
  echo Passed
  exit
fi

# Run only inside an isolated android-local test emulator, never a personal device.
[[ ${ANDROID_SERIAL:-} == emulator-* && $(adb shell getprop ro.boot.qemu.avd_name) == android-local.* ]] || exit 2
echo "Started $ANDROID_SERIAL"
[[ $(ls "$PARTS") ]] || exit 0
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
adb forward --remove "tcp:$port"

play() {
  mkdir -p "build/screens/$1"
  adb shell pm clear "$app"
  start
  node tests/android.mjs "$port" "$1"
  adb forward --remove "tcp:$port"
  if [[ $1 == touch || $1 == rooms-* ]]; then
    # These end on arrival. Model leaving for Home before the cold start; the
    # other parts still test an immediate force-stop.
    adb shell input keyevent KEYCODE_HOME
    sleep 4
  fi
  adb shell am force-stop "$app"
  start
  node tests/android.mjs "$port" "$1" restart
  adb forward --remove "tcp:$port"
}
# Test persistent reveals in the app process, not just Android's transient swipe overlay.
fullscreen() {
  adb shell pm clear "$app"
  start
  wait_for_bars false
  adb shell input swipe 500 0 500 200 180
  wait_for_bars true
  wait_for_bars false
  adb forward --remove "tcp:$port"
  adb install -r app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk
  timeout 60 adb shell am instrument -w "$app.test/androidx.test.runner.AndroidJUnitRunner" | tee build/instrumentation.log
  grep -Eq '^OK \([1-9][0-9]* tests?\)' build/instrumentation.log
}

for part in $all; do
  # Unless another emulator has it.
  mv "$PARTS/$part" "$OUT/.$ANDROID_SERIAL" 2>/dev/null || continue
  echo "$(date +%T) $part"
  if [[ $part == fullscreen ]]; then fullscreen; else play "$part"; fi
done
echo "$(date +%T) done"
