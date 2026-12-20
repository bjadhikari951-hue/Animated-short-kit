#!/usr/bin/env bash
# Render the kit inside Ubuntu (proot). Usage: ./termux-render.sh [video] [look] [size] [job]
#   video: folder in code/src/videos/  (default 03_roblox_10s)
#   look:  lite | full                 (default lite, Ricks Clips only)
#   size:  preview | full              (default preview)
#   job:   still | render | gates      (default still - test one frame first!)
# Output lands in ~/animated-shorts-kit/code/out/ (visible in Termux home).
set -e
VIDEO="${1:-03_roblox_10s}"; LOOK="${2:-lite}"; SIZE="${3:-preview}"; JOB="${4:-still}"
termux-wake-lock 2>/dev/null || true
proot-distro login --termux-home ubuntu -- bash -s -- "$VIDEO" "$LOOK" "$SIZE" "$JOB" <<'EOF'
set -e
VIDEO="$1"; LOOK="$2"; SIZE="$3"; JOB="$4"
cd ~/animated-shorts-kit/code
export VIDEO
if [[ "$VIDEO" == *roblox* ]]; then LOOK=lite; fi
echo "== quality gates =="
npm run gates
if [ "$JOB" = still ]; then
  mkdir -p out
  npx remotion still src/index.ts Preview "out/still_${VIDEO}.png" --frame=60
elif [ "$JOB" = render ]; then
  if [ "$SIZE" = full ]; then COMP=Video; SUF=full; else COMP=Preview; SUF=preview; fi
  V=$(cat "src/videos/${VIDEO}/VERSION" 2>/dev/null || echo v1)
  mkdir -p out
  F="out/${VIDEO}_${V}_${LOOK}_${SUF}.mp4"
  echo "Rendering $F (this can take a long time on a phone - keep it plugged in)..."
  REMOTION_LOOK="$LOOK" npx remotion render src/index.ts "$COMP" "$F" --codec h264 --crf 18 --timeout=240000 --concurrency=1
fi
ls -lh out/
EOF
echo "Done. Files are in ~/animated-shorts-kit/code/out/"
