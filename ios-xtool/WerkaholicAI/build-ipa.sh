#!/usr/bin/env bash
# Werkaholic AI -> IPA (xtool, kein Mac noetig)
# Voraussetzungen: Swift-Toolchain, xtool, Darwin-SDK und Apple-ID-Login.
set -euo pipefail
cd "$(dirname "$0")"

XTOOL="${XTOOL:-/home/frank/tools/xtool-appimage/xtool.AppImage}"
BACKEND="${BACKEND:-$(cd ../.. && pwd)}"

export PATH="$HOME/.local/share/swiftly/bin:$PATH"

# Web-App frisch bauen (relative Pfade, damit sie aus dem Bundle laedt)
echo "Baue Web-App ..."
(cd "$BACKEND" && npx vite build --base ./ --outDir dist-ios --emptyOutDir >/dev/null)

# In das Bundle uebernehmen
rsync -a --delete "$BACKEND/dist-ios/" Sources/WerkaholicAI/Web/

echo "Baue Release-IPA ..."
# xtool braucht ein Pseudo-TTY (SwiftNIO/epoll-Bug, xtool-org/xtool#268)
script -qec "\"$XTOOL\" dev build --configuration release --sign --ipa" /dev/null

IPA=$(find . -type f -name '*.ipa' -print -quit)
if [ -z "$IPA" ]; then
  echo "Keine IPA erzeugt." >&2
  exit 1
fi
cp -f "$IPA" /home/frank/Schreibtisch/Werkaholic-AI.ipa
echo "Fertig: /home/frank/Schreibtisch/Werkaholic-AI.ipa"
