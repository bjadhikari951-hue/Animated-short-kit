// 09 THE BOY EVERYONE FORGOT (Willow Creek) — staging for the full story.
// 22 shots over 186 s. Noah = MAIN_01, Leo = LEO. The rest of the town is the bible cast.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const face = (dx: number, dz: number) => Math.atan2(dx, dz);
const STEP: Record<string, number> = {MAIN_01: 0.5, LEO: 0.52, GRANDMA_07: 0.46, SHOPKEEPER_13: 0.52,
  SISTER_09: 0.42, FATHER_04: 0.56, NEIGHBOUR_06: 0.5, MOTHER_05: 0.5, TOPPER_11: 0.48,
  RIVAL_08: 0.52, RIVAL_FRIEND_12: 0.56, TEACHER_10: 0.54};
const step = (who: string) => STEP[who] ?? 0.5;

/** a person standing/walking. o.walk = metres travelled (the IK walk turns it into steps) */
const mk = (who: string, x: number, z: number, ry: number, o: Partial<RobloxP> = {}): RobloxP =>
  ({who: who as RobloxP['who'], p: [x, 0, z] as V3, ry, stepLen: step(who), idle: 1, t: 0, ...o});

/** distance travelled along a straight walk from x0 to x1 over [a,b] of the shot */
const walkX = (t: number, a: number, b: number, x0: number, x1: number) => {
  const k = sm(a, b, t), d = Math.abs(x1 - x0);
  return {x: x0 + (x1 - x0) * k, d};
};

export function stage(f: number): Stage {
  const K: CarP[] = [{p: [34, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-38, 0, 9.45], ry: Math.PI, col: '#a8443a'}];
  return {people: [], carts: [], extra: [], cars: K, meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}

const CROWD = ['NEIGHBOUR_06', 'MOTHER_05', 'TEACHER_10', 'TOPPER_11', 'RIVAL_08', 'RIVAL_FRIEND_12'];

export function ROBLOX(f: number): RobloxP[] {
  const s = shotAt(f), t = s.lf / 30, out: RobloxP[] = [];
  const P = (i: number) => (i % 2 ? 1 : -1);
  switch (s.name) {
    // ---- the town wakes up
    case 'town': {
      const a = walkX(t, 0, 11.48, -14, 6), b = walkX(t, 0, 11.48, 12, -2);
      out.push(mk('NEIGHBOUR_06', a.x, 6.9, face(1, 0), {walk: a.d / step('NEIGHBOUR_06'), expr: 'smile'}));
      out.push(mk('MOTHER_05', b.x, 7.4, face(-1, 0), {walk: b.d / step('MOTHER_05'), expr: 'smile'}));
      out.push(mk('SHOPKEEPER_13', -24, 6.9, 0, {wave: sm(2, 2.6, t) * (1 - sm(4.4, 5, t)), waveT: t, expr: 'grin'}));
      out.push(mk('SISTER_09', 6 + t * 0.8, 8.0, face(1, 0), {walk: t * 0.8 / step('SISTER_09'), expr: 'laugh'}));
      break;
    }
    // ---- the new boy arrives
    case 'new': {
      out.push(mk('MAIN_01', 12.5, 3.0, Math.PI / 2, {look: 0.3 * sm(2, 4, t) - 0.15, expr: 'worried'}));
      out.push(mk('FATHER_04', 14.6, 3.6, Math.PI / 2, {expr: 'neutral'}));
      break;
    }
    // ---- school: nobody has room for him
    case 'school': {
      out.push(mk('MAIN_01', -50, 6.9, Math.PI / 2, {expr: 'sad', look: 0.2}));
      out.push(mk('TOPPER_11', -45, 7.5, face(-1, 0), {expr: 'neutral'}));
      out.push(mk('RIVAL_FRIEND_12', -43.5, 6.5, face(-1, 0), {expr: 'grin'}));
      out.push(mk('RIVAL_08', -42, 8.0, face(-1, 0), {expr: 'grin', walk: t * 0.2 / step('RIVAL_08')}));
      break;
    }
    // ---- lunch alone under the tree; Leo notices
    case 'tree': {
      out.push(mk('MAIN_01', -2, 4.4, Math.PI, {expr: 'sad', nod: 0.25, look: -0.2}));
      out.push(mk('LEO', -9, 6.9, face(1, 0), {expr: 'neutral', look: 0.15}));
      break;
    }
    // ---- "Hey, you're the new kid, right?"
    case 'hey': {
      const a = walkX(t, 0, 1.4, -4.5, -1.2);
      out.push(mk('LEO', a.x, 6.9, face(1, 0), {walk: a.d / step('LEO'), expr: 'smile', wave: sm(0.8, 1.4, t) * (1 - sm(2.6, 3.2, t)), waveT: t}));
      out.push(mk('MAIN_01', 1.4, 6.9, face(-1, 0), {expr: 'neutral', nod: sm(2.4, 3.0, t) * 0.5}));
      break;
    }
    // ---- "Want to play football?" Noah smiles
    case 'football': {
      out.push(mk('LEO', -1.2, 6.9, face(1, 0), {expr: 'grin', armBend: 0.5, look: 0.1}));
      out.push(mk('MAIN_01', 1.4, 6.9, face(-1, 0), {expr: 'smile', nod: sm(0.6, 1.2, t) * 0.6}));
      break;
    }
    // ---- Leo shows him around town
    case 'town2': {
      const a = walkX(t, 0, 8.4, -8, 8);
      out.push(mk('LEO', a.x - 0.7, 6.9, face(1, 0), {walk: a.d / step('LEO'), expr: 'smile', look: 0.2}));
      out.push(mk('MAIN_01', a.x + 0.7, 7.3, face(1, 0), {walk: a.d / step('MAIN_01'), expr: 'smile'}));
      break;
    }
    // ---- always helping people
    case 'help': {
      out.push(mk('LEO', 12.0, 4.2, face(1, 0.4), {expr: 'smile', armBend: 0.6}));
      out.push(mk('GRANDMA_07', 13.6, 4.6, face(-1, 0), {expr: 'smile'}));
      out.push(mk('SISTER_09', -6, 6.9, face(0, 1), {expr: 'laugh', wave: sm(2, 2.6, t) * (1 - sm(4, 4.6, t)), waveT: t}));
      break;
    }
    // ---- "Why are you always helping everyone?"
    case 'why': {
      out.push(mk('LEO', -21.2, 6.9, face(1, 0), {expr: 'neutral', talk: 0}));
      out.push(mk('MAIN_01', -18.8, 6.9, face(-1, 0), {expr: 'worried', talk: 0}));
      break;
    }
    // ---- Leo doesn't come to school
    case 'absent': {
      const a = walkX(t, 0, 6.5, -50, -44);
      out.push(mk('MAIN_01', a.x, 6.9, face(1, 0), {walk: a.d / step('MAIN_01'), expr: 'worried'}));
      out.push(mk('TOPPER_11', -46, 7.5, face(-1, 0), {expr: 'neutral'}));
      break;
    }
    // ---- the bad news, outside Leo's house
    case 'job': {
      out.push(mk('LEO', 12.5, 3.0, Math.PI, {expr: 'sad', nod: 0.2}));
      out.push(mk('FATHER_04', 14.4, 3.4, Math.PI, {expr: 'worried'}));
      const a = walkX(t, 0, 2.2, 6.0, 10.4);
      out.push(mk('MAIN_01', a.x, 4.0, face(1, 0), {walk: a.d / step('MAIN_01'), expr: 'worried'}));
      break;
    }
    // ---- the idea under the tree
    case 'idea': {
      out.push(mk('MAIN_01', -2, 4.4, Math.PI, {expr: 'neutral', nod: -0.15, look: 0.3}));
      break;
    }
    // ---- Noah tells the town
    case 'visits': {
      out.push(mk('MAIN_01', 0, 6.9, face(1, 0), {expr: 'neutral', armBend: 0.4}));
      out.push(mk('GRANDMA_07', -2.2, 6.9, face(-1, 0), {expr: 'wow'}));
      out.push(mk('SHOPKEEPER_13', 2.4, 6.9, face(-1, 0), {expr: 'neutral'}));
      break;
    }
    // ---- everyone agrees to help
    case 'agree': {
      out.push(mk('SHOPKEEPER_13', -2.4, 6.9, face(1, 0), {expr: 'grin'}));
      out.push(mk('NEIGHBOUR_06', 0, 7.3, Math.PI, {expr: 'smile'}));
      out.push(mk('SISTER_09', 2.2, 6.9, face(-1, 0), {expr: 'laugh', nod: 0.4}));
      out.push(mk('GRANDMA_07', 4.2, 7.2, face(-1, 0), {expr: 'smile'}));
      break;
    }
    // ---- the square fills up
    case 'square': {
      CROWD.forEach((c, i) => out.push(mk(c, -8 + i * 2.6, 6.9 + P(i) * 0.6, face(1, 0), {expr: 'smile', walk: t * 0.4 / step(c)})));
      out.push(mk('LEO', -16 + t * 3.2, 8.0, face(1, 0), {walk: t * 3.2 / step('LEO'), expr: 'neutral'}));
      break;
    }
    // ---- the banner
    case 'banner': {
      CROWD.forEach((c, i) => out.push(mk(c, -8 + i * 2.6, 6.9 + P(i) * 0.6, 0, {expr: 'laugh'})));
      out.push(mk('LEO', 0, 7.4, 0, {expr: 'wow', nod: -0.2}));
      break;
    }
    // ---- "Did you do all this?"
    case 'didyou': {
      CROWD.forEach((c, i) => out.push(mk(c, -9 + i * 2.4, 6.9 + P(i) * 0.7, 0, {expr: 'smile'})));
      out.push(mk('LEO', -1.4, 7.0, face(1, 0), {expr: 'wow'}));
      out.push(mk('MAIN_01', 1.4, 7.0, face(-1, 0), {expr: 'smile'}));
      break;
    }
    // ---- "I just reminded everyone..."
    case 'reminded': {
      out.push(mk('LEO', -1.4, 7.0, face(1, 0), {expr: 'smile', nod: 0.3}));
      out.push(mk('MAIN_01', 1.4, 7.0, face(-1, 0), {expr: 'smile'}));
      break;
    }
    // ---- the town changes
    case 'weeks': {
      out.push(mk('NEIGHBOUR_06', -4, 6.9, face(1, 0), {expr: 'smile', armBend: 0.5}));
      out.push(mk('MOTHER_05', 4, 6.9, face(-1, 0), {expr: 'smile'}));
      out.push(mk('SISTER_09', 8, 7.2, face(-1, 0), {expr: 'laugh', wave: 1, waveT: t}));
      out.push(mk('TOPPER_11', -8, 6.9, face(1, 0), {expr: 'neutral'}));
      break;
    }
    // ---- the hill at sunset
    case 'hill':
    case 'home': {
      out.push(mk('LEO', -32.4, 24.0, face(1, 0.3), {expr: 'neutral', look: 0.2}));
      out.push(mk('MAIN_01', -30.8, 24.0, face(-1, 0.3), {expr: 'smile'}));
      break;
    }
    // ---- the narrator pulls back over the town
    case 'narrator': {
      CROWD.forEach((c, i) => out.push(mk(c, -10 + i * 3.2, 6.9 + P(i) * 0.8, 0, {expr: 'smile'})));
      out.push(mk('MAIN_01', -1.5, 6.9, 0, {expr: 'smile'}));
      out.push(mk('LEO', 1.5, 6.9, 0, {expr: 'smile'}));
      break;
    }
  }
  for (const c of out) c.t = t;
  return out;
}
