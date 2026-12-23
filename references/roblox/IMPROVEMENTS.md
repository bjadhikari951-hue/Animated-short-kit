# What changed in your kit

Four things you asked for: **faster rendering**, **Roblox only**, **replaceable characters**,
and a **reusable town map**.

---

## 1. Faster rendering — "draft" mode

A new `quality` choice in the GitHub render: **full** or **draft**.

Draft skips the expensive polish (ink outline, ambient occlusion, bloom, depth of field, grain).
Same 1080×1920, same audio, same cuts — just much faster. Use it to check a film, then render
`full` once at the end.

On GitHub: **Actions → Render Short → Run workflow** → set `quality: draft`.

On the phone: `./termux-render.sh 05_name_tree lite full render draft`

---

## 2. Roblox only

A new hard gate, **ROBLOX**, runs with every check. It fails if a video imports anything that is
not the Roblox rig or the suburb town kit.

```
VIDEO=05_name_tree npm run gates
→ ROBLOX GATE: PASS
```

Your videos already pass. Any future video is forced to stay Roblox.

---

## 3. Replace a character

Open **`code/src/engine/chars/custom.ts`**. Copy a block, change the name and the numbers, save.

```ts
export const CUSTOM: Record<string, CustomSpec> = {
  hero: {
    base: 'kid',            // copy the kid's body, clothes and face
    stud: 0.30, legH: 2.2,  // a bit taller
    skin: '#e0ac69',
    hair: {color: '#1f2937', front: 0.35, side: 0.12, back: -0.4, thick: 0.11, clumps: 20, clumpAmp: 0.07, lift: 0.06},
  },
};
```

Then use it like any built-in character:

```tsx
<Roblox c={{who: 'hero', p: [0, 0, 6.9], ry: 0, walk: 0}} />
```

The camera can frame them too: `K(at, ['char:hero'], 'MS', 14, 4, 45)`.

Two examples (`hero`, `boss`) are already in the file so you can see the shape.

---

## 4. A reusable town map

**`code/src/engine/kits/suburb/townMap.ts`** + the picture **`references/roblox/town-map.svg`**
and the table in **`references/roblox/TOWN_MAP.md`**.

It names the places (Name Tree, plaza, west lamp, shop row, bus stop, front door, ...) and gives
8 ready camera setups (`wide_meet`, `push_tree`, `close_talk`, `walk_past`, ...).

To shoot at a place, you write its name instead of coordinates.

### Making a new video from the map

1. Write a plan (copy `references/roblox/town-plan.example.json`):

```json
{
  "video": "06_town_day",
  "shots": [
    {"name": "meet", "at": 0.0,  "setup": "wide_meet", "why": "two friends meet"},
    {"name": "tree", "at": 8.5,  "setup": "push_tree", "why": "the Name Tree"},
    {"name": "talk", "at": 16.0, "setup": "close_talk", "why": "a whispered secret"}
  ]
}
```

2. Generate the camera file:

```
npx tsx src/engine/tools/shotplan.ts my-plan.json src/videos/06_town_day/takes.ts
```

That is the whole camera. Every place and framing is reused, so a new video can be planned in
minutes and still look like the same town.

---

## 5. Your own cast (the Character Bible)

All 13 characters from your bible are built in, with your permanent IDs
(`MAIN_01` … `SHOPKEEPER_13`). See **`references/roblox/CAST.md`** for the full table,
how to use them, and how to change any look.

A preview video is included: **`06_cast_preview`** — 15 s, silent, a slow pan across all 13.
Render it in draft to check everyone.

---

## Your 60-second video

Run #6 finished **success** (about 3 h 40 m — the 2-hour target was not met, the scene is heavy).
The mp4 is on the run page:

**https://github.com/bjadhikari951-hue/Animated-short-kit/actions/runs/50605479963**

Download the **rendered-video** artifact (top right, or "Artifacts" at the bottom) and copy it to
your phone. For the next one, render `draft` first to check it, then `full` overnight.
