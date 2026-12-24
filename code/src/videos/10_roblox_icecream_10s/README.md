# 10 — Roblox Ice-Cream Night (first 10 seconds, v1)

Approved story: premise 3 ("In this town, if the ice-cream truck sings at night…").
Reference match: **@BloxDai** (13 frames from the one video "Truck Ko Pachhadi Love Letter"):
bright readable faces at night, saturated colours, fast hard cuts, exaggerated expressions,
1-word bold captions. Night stays night — the story's rule needs it.

| Shot | Time | Narration | Picture |
|---|---|---|---|
| `rule` | 0.0–3.8 s | In this town, if the ice-cream truck sings at night, stay inside. | Wide down-street push-in: truck face/headlights creep toward camera down the lamplit street; song notes above the truck (v2: replaced the v1 extreme close-up, which was inside the truck's blur by frame 60) |
| `price` | 3.8–6.8 s | One foot on the street, and it follows you home. | Samir ('kid') steps off the curb toward the road; his expression turns scared as the truck starts rolling behind him |
| `follow` | 6.8–10 s | Ding-a-ling, right behind you, all the way to your door. | The truck crawls behind Samir along the curb, homeward, notes trailing |

## Render on GitHub
Actions → **Render Short** → Run workflow:
- video: `10_roblox_icecream_10s`
- job: `still` first (frame 60), then `render`
- size: `preview`, quality: `draft`, chunks: `4`

## Voice (next, after this look is approved)
1. Generate shots 1–3 with ElevenLabs (calm, clear) → `narrator.wav`
2. Roblox trick: `bash src/engine/tools/voice_roblox.sh narrator.wav <out>` (pitch ×1.36, speed ×1.25)
3. Whisper word timings → `words.json`
4. `python3 src/engine/tools/timeline.py script.txt words.json <voice.wav> timeline.ts`
   in this folder, then retrim `CAPS` to 1 word per caption (BloxDai match)
5. Save as `code/public/10_roblox_icecream_10s/voice.mp3` and set `AUDIO.voice` in `set.tsx`
   (the workflow join step mixes it in automatically)
6. Lip sync: `python3 src/engine/tools/mouth.py <voice.wav> mouth.ts` — only for on-screen dialogue;
   Samir's lines here are voice-over narration, so no mouth sync in the first 10 s.

`timeline.ts` currently uses **estimated placeholder timings** for the silent 10 s test.

## Deferred to the full build (R6, after the first 10 s is approved)
Shots 4–24 of the approved story, plus the planned new work: Mina variant, Samir/Mom/Dad/Rocky
casting from the kit's 10 characters, dog + moths + lamp click-off effect, painted truck rear,
hills/prayer-flag dressing. Nothing in the approved story needs a school/forest/shop interior.
