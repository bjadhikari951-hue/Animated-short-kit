#!/usr/bin/env bash
# Render the kit inside Ubuntu (proot). Usage: ./termux-render.sh [video] [look] [size] [job] [quality]
#   video:   folder in code/src/videos/  (default 03_roblox_10s)
#   look:    lite | full                 (default lite, Ricks Clips only)
#   size:    preview | full              (default preview)
#   job:     still | render | gates      (default still - test one frame first!)
#   quality: full | draft               (default full; draft = no ink/AO/bloom/DOF, much faster)
# Output lands in ~/animated-shorts-kit/code/out/ (visible in Termux home).
set -e
VIDEO="${1:-03_roblox_10s}"; LOOK="${2:-lite}"; SIZE="${3:-preview}"; JOB="${4:-still}"; QUALITY="${5:-full}"
termux-wake-lock 2>/dev/null || true
proot-distro login --termux-home ubuntu -- bash -s -- "$VIDEO" "$LOOK" "$SIZE" "$JOB" "$QUALITY" <<'EOF'
set -e
VIDEO="$1"; LOOK="$2"; SIZE="$3"; JOB="$4"; QUALITY="$5"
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
  F="out/${VIDEO}_${V}_${LOOK}_${SUF}_${QUALITY}.mp4"
  echo "Rendering $F (this can take a long time on a phone - keep it plugged in)..."
  PARGS=(--codec h264 --crf 18 --timeout=240000 --concurrency=1)
  if [ "$QUALITY" = "draft" ]; then
    echo "DRAFT: skipping ink / ambient occlusion / bloom / depth of field / grain"
    PARGS+=(--props '{"exp":"noink+ao=0+nobloom+nolens+nonoise+sms=1024+msaa=0+cookie=0+macro=0+ground=0"}')
  fi
  REMOTION_LOOK="$LOOK" npx remotion render src/index.ts "$COMP" "$F" "${PARGS[@]}"
fi
ls -lh out/
EOF
echo "Done. Files are in ~/animated-shorts-kit/code/out/"
