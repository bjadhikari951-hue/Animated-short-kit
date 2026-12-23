#!/usr/bin/env bash
# Trigger a render on GitHub Actions and download the result.
# Usage: ./render-cloud.sh [video] [look] [size] [job] [quality] [chunks]
#   video:   folder in code/src/videos/   (default 03_roblox_10s)
#   look:    lite | full                  (default lite, Ricks Clips only)
#   size:    preview | full               (default preview)
#   job:     render | still | gates       (default render)
#   quality: full | draft                 (default full; draft is much faster)
#   chunks:  1 | 2 | 4 | 6 | 8            (default 4; splits the render over N
#             parallel runners and joins them - the biggest speed win)
# Needs the GitHub CLI logged in:  gh auth login
set -euo pipefail
VIDEO="${1:-03_roblox_10s}"; LOOK="${2:-lite}"; SIZE="${3:-preview}"; JOB="${4:-render}"
QUALITY="${5:-full}"; CHUNKS="${6:-4}"
gh workflow run render.yml -f video="$VIDEO" -f look="$LOOK" -f size="$SIZE" -f job="$JOB" \
  -f quality="$QUALITY" -f chunks="$CHUNKS"
echo "Triggered ($VIDEO, $SIZE, $QUALITY, $CHUNKS chunk(s)). Waiting for the run to appear..."
sleep 8
RUN_ID=$(gh run list --workflow=render.yml --limit 1 --json databaseId --jq '.[0].databaseId')
echo "Watching run $RUN_ID (Ctrl+C stops watching; the render keeps going)..."
if ! gh run watch "$RUN_ID" --exit-status; then
  echo "Run failed. Failed-step logs:"
  gh run view "$RUN_ID" --log-failed || true
  exit 1
fi
mkdir -p downloads
gh run download "$RUN_ID" --name rendered-video --dir downloads
echo "Done. File(s) in ./downloads/"
