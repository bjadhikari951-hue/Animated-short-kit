#!/usr/bin/env bash
# One-time setup: Ubuntu (proot-distro) + Node 22 + kit deps + render browser.
# Run this in Termux, from the folder that contains animated-shorts-kit/
# (i.e. your Termux home, after unzipping the kit there).
# Takes ~15-30 min and ~3-4 GB of downloads. Keep the phone plugged in.
set -e
pkg update -y
pkg install -y proot-distro git unzip
proot-distro install ubuntu || true   # already installed -> harmless error
proot-distro login --termux-home ubuntu -- bash -s <<'EOF'
set -e
apt-get update
apt-get install -y --no-install-recommends ca-certificates curl ffmpeg python3 python3-numpy git \
  libnss3 libnspr4 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 \
  libgbm1 libpango-1.0-0 libcairo2
# Ubuntu 24.04 renamed these with a t64 suffix; 22.04 uses the old names. Try both.
for p in libatk1.0-0t64 libatk-bridge2.0-0t64 libcups2t64 libasound2t64 libatspi2.0-0t64; do
  apt-get install -y --no-install-recommends "$p" 2>/dev/null || apt-get install -y --no-install-recommends "${p%t64}"
done
# Node.js 22 LTS (Ubuntu's own nodejs package is too old)
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
node -v && npm -v
cd ~/animated-shorts-kit/code
test -d src/videos || { echo "Kit not found at ~/animated-shorts-kit - unzip the kit zip in your Termux home first."; exit 1; }
npm install
npx remotion browser ensure
echo "SETUP DONE. Next: ./termux-render.sh 05_name_tree lite preview still"
EOF
