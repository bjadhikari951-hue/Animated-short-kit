# Render on GitHub Actions (free) — Android-friendly setup

Your phone can't run the render directly (Remotion needs a desktop browser +
native binaries), but GitHub gives you a free Linux computer for it. You push
the code, press one button, and download the finished MP4.

## What you got

- `.github/workflows/render.yml` — the "Render Short" workflow: installs
  Node 22, ffmpeg, Python 3, runs the kit's quality gates, renders the video,
  and uploads the MP4 as a downloadable artifact.
- `render-cloud.sh` — optional helper for Termux: triggers a render and
  downloads the result with one command.

## Step 1 — Put the kit on your phone

Download `animated-shorts-kit-github.zip` (or copy the `animated-shorts-kit`
folder) to your phone, then unzip it in Termux:

```bash
pkg install git -y        # once
cd ~/storage/shared/Download   # adjust to where you saved it
unzip animated-shorts-kit-github.zip
cd animated-shorts-kit
```

## Step 2 — Create the GitHub repo and push

Easiest with the GitHub CLI in Termux:

```bash
pkg install gh -y         # once
gh auth login             # follow the prompts (choose HTTPS, login with browser)
gh repo create animated-shorts-kit --public --source=. --push
```

No `gh`? Do it manually:

1. On github.com → **New repository** → name it `animated-shorts-kit` →
   **Public** → Create.
2. In Termux:

```bash
git init -b main
git add .
git commit -m "animated-shorts-kit v3"
git remote add origin https://github.com/YOURNAME/animated-shorts-kit.git
git push -u origin main
```

> **Make the repo Public.** Public repos get unlimited Actions minutes.
> Private repos on the free plan get 2,000 minutes/month. The kit contains
> no secrets, so publishing is safe.

## Step 3 — Render

**Option A — GitHub app / website (no terminal needed):**

1. Open your repo → **Actions** tab → **Render Short** → **Run workflow**
2. Pick:
   - **video**: `03_roblox_10s` (start here), `02_roblox_midnight`,
     `04_roblox_day_house`, `01_example`, or your own folder later
   - **look**: `lite` or `full` (Ricks Clips only; Roblox ignores it)
   - **size**: `preview` (540×960, fast) or `full` (1080×1920, slow)
   - **job**: `still` (one frame — fastest way to check the look),
     `render` (whole video), or `gates` (checks only)
   - **quality**: `full` (ink, AO, bloom, depth of field, grain) or
     `draft` (all of that switched off, 1024 shadow map, no MSAA — usually
     3-5× faster per frame). Use `draft` while you are still checking a film.
   - **chunks**: how many parallel runners split the video. `4` is a good
     default; the wall clock is roughly divided by that number. `1` renders
     everything in one job (slowest).
3. Press **Run workflow** and wait for the green checkmark.

**Option B — from Termux:**

```bash
./render-cloud.sh 03_roblox_10s lite preview still          # quick frame check
./render-cloud.sh 03_roblox_10s lite preview render          # full preview video
./render-cloud.sh 09_willow_creek lite full render draft 4   # fast full-HD feature
```

## Step 4 — Download your video

- **App/website:** Actions → click the finished run → scroll to **Artifacts**
  → download `rendered-video` → unzip → the MP4 is on your phone.
- **Termux:** the script saves it to `./downloads/`.

## Tips

- **Start with `still`**, then `render` at preview size, then full HD.
  Full HD (1080×1920) takes much longer than preview.
- **Speed, biggest first:** `chunks` (parallel runners) → `quality: draft`
  (cheaper frames) → `size: preview` (4× fewer pixels). A 3-minute full-HD
  film that would take ~11 h in one job lands around 30-60 min with
  `chunks=4` + `draft`.
- Rendering happens on GitHub's free 4-core Linux runners with **no GPU**, so
  Chrome draws every frame in software. That is why the shadow map size and
  MSAA matter so much in `draft`.
- If a run fails at the **gates** step, the kit found a real problem
  (character clipping through something, camera inside geometry, etc.) —
  open the log to see which gate failed.
- **Your own story:** copy a video folder to `code/src/videos/05_my_story`,
  edit it, `git push`, then type `05_my_story` as the video name.
- The voice tools (Whisper captions, lip sync) need extra setup and are not
  part of this workflow — rendering doesn't need them.
- Artifacts are kept 30 days. Download your MP4s before they expire.
