// 06 CAST PREVIEW staging: all 13 bible characters in one line across the near sidewalk,
// facing the camera, with a small idle sway and a wave on the last beat.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP, RExpr} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export const CAST: {id: string; expr: RExpr}[] = [
  {id: 'MAIN_01', expr: 'neutral'},
  {id: 'CRUSH_02', expr: 'smile'},
  {id: 'FRIEND_03', expr: 'grin'},
  {id: 'FATHER_04', expr: 'neutral'},
  {id: 'MOTHER_05', expr: 'smile'},
  {id: 'NEIGHBOUR_06', expr: 'smile'},
  {id: 'GRANDMA_07', expr: 'smile'},
  {id: 'RIVAL_08', expr: 'angry'},
  {id: 'SISTER_09', expr: 'laugh'},
  {id: 'TEACHER_10', expr: 'neutral'},
  {id: 'TOPPER_11', expr: 'worried'},
  {id: 'RIVAL_FRIEND_12', expr: 'grin'},
  {id: 'SHOPKEEPER_13', expr: 'smile'},
];
export const X0 = -13.2, DX = 2.2, Z_LINE = 6.2;

export function stage(f: number): Stage {
  const K: CarP[] = [{p: [24, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-26, 0, 9.45], ry: Math.PI, col: '#a8443a'}];
  return {people: [], carts: [], extra: [], cars: K, meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}

const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const wave = sm(11.5, 12.2, t) * (1 - sm(14.0, 14.6, t));   // a farewell wave at the end
  return CAST.map((c, i) => ({
    who: c.id as RobloxP['who'],
    p: [X0 + i * DX, 0, Z_LINE] as V3,
    ry: 0,
    expr: c.expr,
    wave: wave * (i % 2),
    waveT: t + i * 0.12,
    look: Math.sin(t * 0.5 + i) * 0.12,
    idle: 1,
    t,
  }));
}
