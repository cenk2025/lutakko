#!/bin/bash
# App Store screenshots in Finnish and English, straight from the app:
#   ios/screenshots.sh   ->  ios/store/screenshots/<fi|en>/<size>/01.jpg ...
# 1206x2622 is the iPhone size Apple requires, 1320x2868 is for large iPhones.
set -euo pipefail
cd "$(dirname "$0")"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

xcodebuild build-for-testing -quiet -project Lutakko.xcodeproj -scheme LutakkoUI \
  -destination 'generic/platform=iOS Simulator' -derivedDataPath "$work/dd"

shoot() { # <simulator name> <folder> <expected pixel width>
  xcrun simctl bootstatus "$1" -b >/dev/null
  xcrun simctl ui "$1" appearance light
  xcrun simctl status_bar "$1" override --time 9:41 --batteryState charged --batteryLevel 100 \
    --wifiBars 3 --cellularMode active --cellularBars 4
  xcodebuild test-without-building -project Lutakko.xcodeproj -scheme LutakkoUI \
    -destination "platform=iOS Simulator,name=$1" -derivedDataPath "$work/dd" \
    -only-testing:LutakkoUITests/Screenshots -resultBundlePath "$work/$2.xcresult" >"$work/$2.log" 2>&1 || { tail -40 "$work/$2.log"; return 1; }
  xcrun simctl status_bar "$1" clear
  xcrun xcresulttool export attachments --path "$work/$2.xcresult" --output-path "$work/$2" >/dev/null
  python3 - "$work/$2" "$2" "$3" <<'PY'
import json, pathlib, re, struct, subprocess, sys
source, size, width = pathlib.Path(sys.argv[1]), sys.argv[2], int(sys.argv[3])
for test in json.loads((source / "manifest.json").read_text()):
    for shot in test["attachments"]:
        name = re.match(r"(fi|en)-(\d\d)", shot["suggestedHumanReadableName"])
        if not name: continue
        data = (source / shot["exportedFileName"]).read_bytes()
        # PNG header: width, height, bit depth, colour type (2 = RGB without alpha)
        w, _, _, colour = struct.unpack(">IIBB", data[16:26])
        assert w == width and colour == 2, f"{name[0]}: {w} px, colour type {colour}"
        target = pathlib.Path("store/screenshots", name[1], size, f"{name[2]}.jpg")
        target.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "92",
                        str(source / shot["exportedFileName"]), "--out", str(target)],
                       check=True, stdout=subprocess.DEVNULL)
PY
}

shoot "iPhone 18 Pro" iphone-6.3 1206 &
medium=$!
shoot "iPhone 18 Pro Max" iphone-6.9 1320 &
large=$!
wait $medium
wait $large
find store/screenshots -name '*.jpg' | sort
