// 07 BUS STOP staging: she waits at the bus stop; he walks up from the west, stops,
// says her name, and she turns to face him. 10 s, 3 shots (walk / there / turn).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export const HER_X = -19, HER_STOP = -10.4, HER_Z = 6.9;
export const HER_STEP = 0.5;                       // MAIN_01 stepLen
export const SHE_X = -13.5, SHE_Z = 6.9;
const T_WALK = 3.52;                               // shot 1 end (from timeline)

const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

export function stage(f: number): Stage {
  const K: CarP[] = [{p: [18, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}];
  return {people: [], carts: [], extra: [], cars: K, meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const k = sm(0, T_WALK, t);                        // 0 -> 1 over the walk shot
  const dist = (HER_STOP - HER_X) * k;               // metres travelled
  const x = HER_X + dist;
  // he walks +x, then turns to face her (she is at -x from him)
  const face = Math.PI / 2 - Math.PI * sm(T_WALK, T_WALK + 0.9, t);
  // she looks down the street, then turns toward him on "turned around"
  const sheRy = Math.PI / 2 * sm(7.5, 8.4, t);
  const herSmile = sm(7.6, 8.2, t);
  return [
    {who: 'MAIN_01', p: [x, 0, HER_Z] as V3, ry: face, walk: dist / HER_STEP, stepLen: HER_STEP,
      stride: 1 - sm(T_WALK - 0.3, T_WALK + 0.4, t), look: -0.25 * sm(T_WALK, T_WALK + 0.8, t),
      expr: t < T_WALK ? 'neutral' : (herSmile > 0.4 ? 'smile' : 'worried'), t, idle: 1, blink: true},
    {who: 'CRUSH_02', p: [SHE_X, 0, SHE_Z] as V3, ry: sheRy, look: 0.15 * (1 - sm(7.5, 8.4, t)),
      expr: herSmile > 0.4 ? 'wow' : 'neutral', t, idle: 1, blink: true},
  ];
}
