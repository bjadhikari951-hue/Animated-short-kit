// 10 ROBLOX ICE-CREAM NIGHT — first 10 s staging (shots 1-3 of the approved story).
// Shot 1 'rule': the truck creeps down the night street toward camera (02_roblox_midnight geometry).
// Shot 2 'price': Samir ('kid') steps off the curb — one foot on the street — as the truck's
//   headlights find him and it starts rolling.
// Shot 3 'follow': the truck crawls behind Samir along the curb, homeward, notes trailing.
// Roblox characters live in ROBLOX(f) (engine/chars/roblox); the truck pose lives in TRUCK(f).
// Times retimed to the real voice (v3): rule 0-3.24 s, price 3.24-5.5 s, follow 5.5-7.9 s.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const K: CarP[] = [{p: [12.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-13.5, 0, 9.45], ry: Math.PI, col: '#a8443a'}, {p: [-3, 0, 16.95], ry: 0, col: '#d8b45a'}];
  return {people: [], carts: [], extra: [], cars: K, meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };

// ---- the ice-cream truck: faces -x (front at -x), lane z=10.6 (as in 02_roblox_midnight) ----
export type TruckPose = {p: [number, number, number]; ry: number; roll: number};
export function TRUCK(f: number): TruckPose {
  const t = f / 30;
  let x: number, d: number; // d = metres travelled (wheel roll = d / wheel radius 0.5)
  if (t < 3.24) { x = 40 - 2.0 * t; d = 2.0 * t; }                       // rule: creeping in from down the street
  else if (t < 5.5) { const u = Math.max(0, t - 4.6); x = 8 - 1.5 * u; d = 14 + 1.5 * u; }   // price: starts rolling as the foot lands
  else { const u = t - 5.5; x = 5.6 - 1.25 * u; d = 15.35 + 1.25 * u; }  // follow: crawling right behind Samir (front looming in frame)
  return {p: [x, 0, 10.6], ry: Math.PI, roll: d / 0.5};
}

// ---- Samir ('kid' in the kit cast): stepLen 0.5 m/step per SPECS.kid ----
export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30, name = shotAt(f).name;
  if (name === 'price') {
    const step = sm((t - 3.5) / 1.5);                    // one slow step toward the road, 3.5..5.0 s
    const z = 7.55 + 0.8 * step;                         // curb line is z=8.3: his foot crosses it at the end
    const turn = sm((t - 4.7) / 0.6);                    // he freezes and turns back toward camera/house, scared face to camera
    return [{who: 'kid', p: [0, 0, z], ry: -0.85 * turn, walk: (z - 7.55) / 0.5, stepLen: 0.5, stride: 1 - turn, expr: turn > 0.4 ? 'scared' : 'worried', look: 0.45 * step * (1 - turn), t, blink: true}];
  }
  if (name === 'follow') {
    const d = 1.18 * Math.max(0, t - 5.5);               // walking homeward (-x) along the curb
    return [{who: 'kid', p: [1.8 - d, 0, 8.0], ry: -Math.PI / 2, walk: d / 0.5, stepLen: 0.5, expr: 'scared', sway: 1.1, t, blink: true}];
  }
  return [];                                             // rule shot: nobody out — that is the point
}
