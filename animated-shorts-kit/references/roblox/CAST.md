# Your cast — 13 characters

From your "Complete Character Bible". All 13 are built into the kit and use your
permanent IDs. File: `code/src/engine/chars/custom.ts`.
Clothes come from `code/src/engine/chars/wardrobe.ts`.

| ID | Character | Base body | Hair | Top | Bottom | Shoes |
|---|---|---|---|---|---|---|
| `MAIN_01` | Main character | kid | messy spiky black | black hoodie, white geo logo | dark-blue cargo jeans | black/white |
| `CRUSH_02` | His crush | maya | long wavy dark brown, pink clip | pink top, white bow | light-blue jeans | pink/white |
| `FRIEND_03` | Best friend | kid | messy brown spiky | green hoodie, white smiley | black trousers | white/black |
| `FATHER_04` | Father | dad | short dark brown + beard | black button-up | black trousers, black belt | black |
| `MOTHER_05` | Mother | mom | long dark brown | purple cardigan over white | white skirt | purple |
| `NEIGHBOUR_06` | Helpful old neighbour | dad | short grey, white moustache | brown vest over cream | brown trousers | brown + cane |
| `GRANDMA_07` | Kind grandma | mom | silver-grey bun | purple cardigan over white | white skirt | purple |
| `RIVAL_08` | Rival boy | kid | messy black spiky | red/black hoodie, white R | black trousers | black |
| `SISTER_09` | Younger sister | maya | blonde high ponytail | blue jacket, pink star | pink trousers | white |
| `TEACHER_10` | School teacher | dad | short black, rectangular glasses | light-blue shirt, dark-blue tie | black trousers | black |
| `TOPPER_11` | Class topper | kid | neat dark brown, round glasses | blue jacket over white | dark trousers | white + backpack |
| `RIVAL_FRIEND_12` | Rival's best friend | kid | short brown spiky | black sports jacket, yellow lightning | black trousers | black |
| `SHOPKEEPER_13` | Local shopkeeper | dad | short black, black moustache | beige shirt, green apron | brown trousers | dark brown |

## Use them

```tsx
// stage.ts / set.tsx
<Roblox c={{who: 'MAIN_01', p: [0, 0, 6.9], ry: 0, walk: 0, expr: 'smile'}} />
```

```ts
// takes.ts — the camera can frame any of them
K(0, ['char:CRUSH_02'], 'MS', 14, 4, 45)
```

## See all 13 at once

A ready-made preview video is included: `06_cast_preview` (15 s, silent, a slow pan across
the whole line-up).

- GitHub: run **Render Short** with `video: 06_cast_preview`, `quality: draft`, `size: preview`
  (fast) — or `job: still` to get one frame in about a minute.
- Phone: `./termux-render.sh 06_cast_preview lite preview render draft`

## Change a look

Edit the block in `custom.ts`. The useful knobs:

- `stud` — overall size (0.28 is a normal kid)
- `legH` / `torsoH` / `torsoW` — height, torso length, build
- `skin` — skin colour
- `hair.color` — hair colour
- `outfit.topColor`, `outfit.pantsColor`, `outfit.shoe` — clothing colours
- `outfit.top` — `tee` `hoodie` `shirt` `buttonup` `jacket` `cardigan` `sport` `apron` `dress`
- `outfit.bottom` — `jeans` `trousers` `cargo` `shorts` `sport` `skirt`
- `outfit.logo` — `none` `smiley` `letter` `star` `bow` `lightning` `geo`
- `outfit.glasses` / `outfit.cap` / `outfit.hairExtra` / `outfit.cane` / `outfit.backpack`

Then re-run the preview to check.
