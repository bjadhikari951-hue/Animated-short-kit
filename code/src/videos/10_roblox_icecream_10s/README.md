# 10 — Roblox Ice-Cream Night (first 10 seconds, v3 — voice added)

Approved story: premise 3 ("In this town, if the ice-cream truck sings at night…").
Reference match: **@BloxDai** (13 frames from the one video "Truck Ko Pachhadi Love Letter"):
bright readable faces at night, saturated colours, fast hard cuts, exaggerated expressions,
1-word bold captions. Night stays night — the story's rule needs it.

| Shot | Time | Narration | Picture |
|---|---|---|---|
| `rule` | 0.0–3.24 s | In this town, if the ice-cream truck sings at night, stay inside. | Wide down-street push-in: truck face/headlights creep toward camera down the lamplit street; song notes above the truck (v2: replaced the v1 extreme close-up, which was inside the truck's blur by frame 60) |
| `price` | 3.24–5.5 s | One foot on the street, and it follows you home. | Samir ('kid') steps off the curb toward the road; his expression turns scared as the truck starts rolling behind him |
| `follow` | 5.5–7.9 s | Ding-a-ling, right behind you, all the way to your door. | The truck crawls behind Samir along the curb, homeward, notes trailing |

## Render on GitHub
Actions → **Render Short** → Run workflow:
- video: `10_roblox_icecream_10s`
- job: `still` first (frame 60), then `render`
- size: `preview`, quality: `draft`, chunks: `4`

With `voice.mp3` present, the workflow join step mixes the narration into the final MP4.
Chunks render muted, so there is no double voice.

## Voice (done in v3)
Generated in-app with an AI narrator voice (chosen by the user from an audition pair) — shots 1–3
only, 7.9 s total after processing.
1. Roblox trick applied: `bash src/engine/tools/voice_roblox.sh narrator_raw.wav voice.wav` (pitch ×1.36, speed ×1.25)
2. Whisper (base.en) word timings → `words.json` in this folder
3. `timeline.py` regenerated `timeline.ts` from the real voice; `CAPS` retrimmed to 1 word per caption (BloxDai match)
4. Encoded as `code/public/10_roblox_icecream_10s/voice.mp3`; `AUDIO.voice` set in `set.tsx`
5. Lip sync: none — these lines are voice-over narration, Samir does not speak on screen.

`timeline.ts` uses the **real voice timings** (generated, identity timeline). Staging times in
`stage.ts`/`set.tsx` are retimed to match: rule 0–3.24 s, price 3.24–5.5 s, follow 5.5–7.9 s.

## Deferred to the full build (R6, after the first 10 s is approved)
Shots 4–24 of the approved story, plus the planned new work: Mina variant, Samir/Mom/Dad/Rocky
casting from the kit's 10 characters, dog + moths + lamp click-off effect, painted truck rear,
hills/prayer-flag dressing. Nothing in the approved story needs a school/forest/shop interior.
