# Render inside Termux (Ubuntu via proot-distro) — on your phone

This runs the kit's render **directly on your Android phone**: a real Ubuntu
inside Termux (proot-distro) provides the glibc environment, Node 22, and the
headless Chrome that Remotion needs — the three things native Termux lacks.

## ⚠️ Set expectations first

- **It works, but it is slow.** A phone CPU rendering 3D scenes frame by frame
  is far slower than a computer. Rough guide: a 10-second preview can take
  ~10 minutes to over an hour; a full 1–2 minute short can take **hours**.
  Full HD (1080×1920) is ~4× slower than preview (540×960).
- **Needs:** Android 8+, **6 GB RAM recommended**, ~10 GB free storage,
  phone **plugged in** and kept cool. Close other apps while rendering.
- **Always test with a `still` first** (one frame, ~1 minute) before a full
  render, so you don't discover a problem an hour in.
- If phone rendering turns out too slow, the **GitHub Actions** setup in this
  same folder (`GITHUB_ACTIONS.md`) is the reliable fallback — same code,
  free cloud computer.

## Step 0 — Install Termux (important)

Use the **F-Droid** version of Termux, **not** the Play Store one (the Play
Store version is outdated and broken). From F-Droid: install Termux, open it,
and run `pkg update`.

## Step 1 — Put the kit in your Termux home

Download `animated-shorts-kit-github.zip` to your phone, then in Termux:

```bash
pkg install unzip -y        # once
cd ~                        # Termux home
unzip /storage/emulated/0/Download/animated-shorts-kit-github.zip
cd animated-shorts-kit
```

(Adjust the path if you saved the zip elsewhere.)

## Step 2 — One-time setup (~15–30 min, ~3–4 GB download)

```bash
chmod +x termux-setup.sh termux-render.sh
./termux-setup.sh
```

This installs Ubuntu in proot-distro, then inside it: ffmpeg, Python 3,
Node.js 22, the kit's JS dependencies, and the render browser
(Chrome Headless Shell). Keep the phone plugged in.

## Step 3 — Test with one frame

```bash
./termux-render.sh 03_roblox_10s lite preview still
```

This runs the quality gates, then renders frame 60 to
`~/animated-shorts-kit/code/out/still_03_roblox_10s.png`. Open it to check
the look. If this works, the whole pipeline works.

## Step 4 — Render a video

```bash
./termux-render.sh 03_roblox_10s lite preview render   # 540x960 preview
./termux-render.sh 03_roblox_10s lite full render      # 1080x1920 (much slower)
```

The MP4 lands in `~/animated-shorts-kit/code/out/`. Copy it to your gallery
with `cp` to `/storage/emulated/0/Movies/` or open it from Termux home.

## Tips

- The script takes a **wake lock** so Android doesn't kill Termux mid-render.
  Keep Termux in the foreground and the phone plugged in.
- Rendering heats the phone; Android may throttle. A cool phone renders faster.
- `--concurrency=1` is set for phone safety (less RAM use). Don't raise it.
- **Your own story:** copy a video folder to `code/src/videos/05_my_story`,
  edit it, then `./termux-render.sh 05_my_story lite preview still`.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `Kit not found at ~/animated-shorts-kit` | Unzip the kit zip in Termux home (`cd ~` first), check the folder name |
| Chrome crashes: `Creating shared memory in /dev/shm ... failed` | Update proot-distro (`pkg upgrade -y`) — modern versions bind `/dev/shm` automatically. If it persists, the phone's SELinux may block the custom bind; try the GitHub Actions route |
| `npm install` fails on `typescript` | Confirm Node 22: inside Ubuntu run `node -v`. If not 22, re-run the NodeSource step from `termux-setup.sh` |
| Render is extremely slow / phone gets hot | Normal on a phone. Use `preview` size + `still` checks; save `full` for finals, or use GitHub Actions |
| Termux gets killed mid-render | Keep Termux in foreground, phone plugged in, battery optimization off for Termux (Android Settings → Apps → Termux → Battery → Unrestricted) |
