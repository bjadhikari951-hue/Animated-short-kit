# The Town Map (Roblox)

A top-down map of the 400 m suburb street, with **named places** and **reusable camera setups**.
Use it to plan shots and to reuse the same locations across different videos.

![town map](town-map.svg)

## The street (fixed measurements)

| Zone | z (metres) | Notes |
|---|---|---|
| Far houses | 26.2 – 33.7 | fronts at z = 26.2, face the street |
| Far sidewalk | 16.775 – 20.725 | |
| Road | 8.3 – 16.7 | two lanes, dashed centre line |
| Near sidewalk | 4.25 – 8.3 | **most shots happen here** |
| Near houses | -8.7 – -1.2 | fronts at z = -1.2 |
| Cross streets | x = -68 and x = 68 | the street never just ends |
| Street lamps | x = -34, -20, -9, 9, 20, 34 | at z = 8.0 (near) and z = 17.0 (far) |
| Shop row | x ≈ 43.5 and 56, far side | two shop fronts |

`code/src/engine/kits/suburb/townMap.ts` holds all of this as code.

## Named places

| Name | x | z | What it is |
|---|---|---|---|
| `nameTree` | -2 | 2.2 | the big tree with nickname cards |
| `plaza` | 0 | 6.25 | mid sidewalk — the default meeting spot |
| `lampWest` / `lampEast` | -20 / 20 | 6.25 | under a street lamp |
| `crossWest` / `crossEast` | -68 / 68 | 6.25 | the ends of the street |
| `shops` | 48 | 24.0 | the shop row across the road |
| `busStop` | -9 | 8.6 | lamp + kerb, near side |
| `corner` | 9 | 8.6 | street corner |
| `houseDoor` | 12.5 | 2.6 | a near-side front door |
| `farYard` | -31.5 | 24.0 | a far front yard |
| `school` | -48 | 6.25 | west end — stand-in for any institution |

## Reusable camera setups

`SHOTS` in `townMap.ts` — each one is a proven framing at a place:

| Setup | Place | Size | Use it for |
|---|---|---|---|
| `wide_meet` | plaza | FS | two people meeting on the sidewalk |
| `wide_alone` | plaza | MS | one person, alone |
| `push_tree` | nameTree | EWS | the tree looming over the street |
| `close_talk` | lampWest | CU | a whispered line under the lamp |
| `walk_past` | crossWest | FS | someone walks the whole street |
| `shop_front` | shops | FS | the shop row across the road |
| `door_step` | houseDoor | MS | a doorstep conversation |
| `bus_wait` | busStop | FS | waiting for a bus that never comes |

### How to use one

```ts
// takes.ts
import {setupKey} from '../../engine/kits/suburb/townMap';
const R = SHOT_REAL;                       // from ./timeline
export const TAKES: Take[] = [
  {name: 'meet', why: 'two people meet on the sidewalk', keys: [setupKey('wide_meet', R.meet)]},
];
```

The camera then frames that place automatically — you only write the story's blocking in `stage.ts`.

## Adding a place

1. Add it to `PLACES` with its x/z (read them off `suburb.tsx` / the map above).
2. Add a `SHOTS` entry if it needs a framing.
3. Use it from any video — places are shared by the whole town, so a new video can reuse
   every location, lamp and doorway an older video used.
