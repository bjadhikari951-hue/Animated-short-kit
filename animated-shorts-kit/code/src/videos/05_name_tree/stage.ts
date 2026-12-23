// 05 THE NAME TREE — staging: the street, the family, the hero (the kid whose nickname IS his real name),
// grandpa, and the three kids the tree takes. Roblox characters are rendered in set.tsx from ROBLOX(f).
import {TOTAL, shotAt} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP, RWho} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export type RP = RobloxP & {sc?: number};   // sc = extra scale (the tree takes them: they shrink into it)

const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** smooth position along [time, value] keys */
const path = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const [a, x0] = k[i - 1], [b, x1] = k[i]; return x0 + (x1 - x0) * sm(a, b, t); }
  return k[k.length - 1][1];
};
/** total distance travelled along a 1-D path up to t (for walk = distance / stepLen) */
const travel = (t: number, k: [number, number][]) => { let d = 0, p = path(0, k); for (let s = 1 / 60; s <= t + 1e-6; s += 1 / 60) { const v = path(s, k); d += Math.abs(v - p); p = v; } return d; };
const STEP: Record<string, number> = {kid: 0.5, mom: 0.5, dad: 0.56, leo: 0.34, maya: 0.5, sam: 0.52, nina: 0.48, ollie: 0.5};
const walkOf = (who: string, t: number, k: [number, number][]) => travel(t, k) / (STEP[who] ?? 0.5);
const face = (dx: number, dz: number) => Math.atan2(dx, dz);   // ry so the character faces (dx,dz)

export const TREE_P: [number, number, number] = [-2, 0, 2.2];
const Z = 6.9;   // the near sidewalk

export function ROBLOX(f: number): RP[] {
  const s = shotAt(f), t = s.lf / 30, out: RP[] = [];
  switch (s.name) {
    // ---- the hook: three kids walk the street, one points at the tree
    case 'tree': {
      const kx: [number, number][] = [[0, -14], [9, -5.5]];
      const mk = (who: RWho, off: number, z: number) => ({who, p: [path(t, kx) + off, 0, z] as [number, number, number], ry: face(1, 0),
        walk: walkOf(who, t, kx), stepLen: STEP[who] ?? 0.5, expr: 'smile' as const});
      out.push({...mk('maya', 0, Z - 0.4), expr: 'smile'});
      out.push({...mk('sam', -0.95, Z + 0.55), expr: 'grin'});
      out.push({...mk('nina', 0.95, Z + 0.2), wave: sm(4.6, 5.1, t) * (1 - sm(7.4, 7.9, t)), waveT: t, expr: 'laugh'});
      break;
    }
    // ---- the family, each with a nickname
    case 'family': {
      const kx: [number, number][] = [[0, -9], [4.6, -2.5]];
      const mk = (who: RWho, off: number, z: number, ex: RobloxP['expr']) => ({who, p: [path(t, kx) + off, 0, z] as [number, number, number], ry: face(1, 0),
        walk: walkOf(who, t, kx), stepLen: STEP[who] ?? 0.5, expr: ex} as RP);
      out.push(mk('mom', 0, Z - 0.3, 'smile'));
      out.push(mk('dad', -1.0, Z + 0.6, 'grin'));
      out.push(mk('leo', 0.9, Z + 0.15, 'laugh'));
      break;
    }
    // ---- the hero, alone: his nickname is his real name
    case 'hero': {
      out.push({who: 'kid', p: [1.2, 0, 7.0], ry: 0, expr: 'neutral', blink: true, t});
      out.push({who: 'mom', p: [-9.5, 0, Z - 0.3], ry: Math.PI / 2, expr: 'neutral'});
      out.push({who: 'dad', p: [-10.4, 0, Z + 0.6], ry: Math.PI / 2, expr: 'neutral'});
      break;
    }
    // ---- nobody says anything to him: the other kids give him a wide berth
    case 'lonely': {
      const kx: [number, number][] = [[0, 6.5], [6, -4]];
      const mk = (who: RWho, off: number, z: number) => ({who, p: [path(t, kx) + off, 0, z] as [number, number, number], ry: face(-1, 0),
        walk: walkOf(who, t, kx), stepLen: STEP[who] ?? 0.5, expr: 'neutral' as const, look: 0.5});
      out.push({who: 'kid', p: [1.2, 0, 7.0], ry: 0, expr: 'sad', blink: true, t});
      out.push(mk('maya', 0, Z - 1.7));
      out.push(mk('sam', -0.9, Z - 1.4));
      out.push(mk('nina', 0.9, Z - 1.9));
      break;
    }
    // ---- grandpa's planted line
    case 'grandpa': {
      const ko: [number, number][] = [[0, -5.5], [1.6, -0.7]];
      out.push({who: 'ollie', p: [path(t, ko), 0, Z - 0.35], ry: face(1, 0) * sm(0, 1.6, t), walk: walkOf('ollie', t, ko), stepLen: STEP.ollie, expr: 'neutral', blink: true, t});
      out.push({who: 'kid', p: [1.2, 0, 7.0], ry: -0.25, expr: 'wow', blink: true, t});
      break;
    }
    // ---- one morning the tree starts taking kids
    case 'morning': {
      const mk = (who: RWho, x0: number, z0: number, x1: number, z1: number, ex: RobloxP['expr']) => {
        const k = sm(0, 6.6, t), x = lerp(x0, x1, k), z = lerp(z0, z1, k);
        return {who, p: [x, 0, z] as [number, number, number], ry: face(x1 - x0, z1 - z0), walk: walkOf(who, t, [[0, x0], [6.6, x1]]), stepLen: STEP[who] ?? 0.5, expr: ex} as RP;
      };
      out.push(mk('maya', 6.5, 7.3, -2.7, 3.4, 'worried'));
      out.push(mk('sam', 7.4, 6.9, -1.5, 3.2, 'scared'));
      out.push(mk('nina', 5.6, 6.6, -2.1, 3.0, 'scared'));
      break;
    }
    // ---- one by one, even the quiet ones: they shrink into the trunk
    case 'vanish': {
      const at: [number, number, number][] = [[-2.7, 0, 3.35], [-1.5, 0, 3.15], [-2.1, 0, 2.95]];
      const t0 = [0.7, 2.3, 3.9];
      const whos: RWho[] = ['maya', 'sam', 'nina'];
      whos.forEach((who, i) => {
        const k = sm(t0[i], t0[i] + 0.7, t);
        out.push({who, p: at[i], ry: Math.PI, expr: 'scared', sc: 1 - k * 0.985, blink: true, t});
      });
      break;
    }
    // ---- he walks up to the tree and says his own name
    case 'walkup': {
      const k = sm(0, 4.4, t), x = lerp(1.2, -2.0, k), z = lerp(7.0, 3.8, k);
      out.push({who: 'kid', p: [x, 0, z], ry: face(-2.0 - 1.2, 3.8 - 7.0), walk: walkOf('kid', t, [[0, 1.2], [4.4, -2.0]]), stepLen: STEP.kid, expr: 'wow', blink: true, t});
      break;
    }
    // ---- the close-up: the one name the tree never got
    case 'say': {
      out.push({who: 'kid', p: [-2.0, 0, 3.8], ry: 0, expr: 'wow', blink: true, t, lean: 0.06});
      break;
    }
    // ---- the tree is gone
    case 'end': {
      out.push({who: 'kid', p: [-2.0, 0, 3.8], ry: 0, expr: 'smile', blink: true, t});
      break;
    }
  }
  return out;
}

export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
