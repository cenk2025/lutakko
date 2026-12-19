#!/bin/sh
# Refresh the copy of the website content and photos that ships inside the app.
# Run from anywhere before an App Store build: ios/sync-content.sh
set -eu
cd "$(dirname "$0")/.."

npm run build
git checkout -q next-env.d.ts 2>/dev/null || true
python3 -m json.tool --no-ensure-ascii out/app-content.json > ios/Lutakko/Resources/content.json

PHOTOS=ios/Lutakko/Resources/Photos
for f in public/images/featured/*/*.jpg; do
  name="$(basename "$(dirname "$f")")__$(basename "$f")"
  grep -q "/${f#public/}" ios/Lutakko/Resources/content.json || [ "$name" = marina-recreation__hero.jpg ] || continue
  [ "$PHOTOS/$name" -nt "$f" ] || sips -Z 1600 -s formatOptions 75 "$f" --out "$PHOTOS/$name" >/dev/null
done
echo "Synced: $(ls "$PHOTOS" | wc -l | tr -d ' ') photos, $(du -sh ios/Lutakko/Resources | cut -f1) total"
