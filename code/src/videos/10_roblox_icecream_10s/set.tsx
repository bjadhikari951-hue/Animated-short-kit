// 10 ROBLOX ICE-CREAM NIGHT — first 10 s set: night suburb street + creeping ice-cream truck.
// Voice: generated AI narrator (shots 1-3), Roblox pitch/speed trick, Whisper-timed (v3).
// Chunks render muted on GitHub; the workflow join step mixes public/.../voice.mp3 in.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, SUBURB} from '../../engine/kits/suburb/suburb';
import {IceCreamTruck} from '../../engine/kits/suburb/icecream';
import {Notes} from '../../engine/kits/suburb/bedroom';
import {Roblox} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import {ROBLOX, TRUCK, type Stage} from './stage';
import {TAKES} from './takes';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '10_roblox_icecream_10s/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
/** face key (from 02_roblox_midnight): a warm light 45 deg off the camera axis, a little above the subject,
 *  so faces stay bright and readable at night (the BloxDai-bright part of the match). Subject = take pos:. */
const SUBJ: Record<string, THREE.Vector3> = Object.fromEntries(TAKES.map((tk) => { const m = /pos:([-\\d.]+),([-\\d.]+),([-\\d.]+)/.exec(tk.keys[0].sub[0]);
  return [tk.name, m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3()]; }));
const FaceKey: React.FC<{n: string; cam: THREE.Vector3; i?: number}> = ({n, cam, i = 3.2}) => {
  const s = SUBJ[n]; if (!s) return null;
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.8);
  return <pointLight position={[s.x + d.x * 1.1, s.y + 0.55, s.z + d.z * 1.1]} intensity={i} distance={3.4} decay={1.8} color={'#ffe2c4'} />;
};
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const n = shotAt(f).name, t = f / 30;
  const tr = TRUCK(f);
  const notesOn = n === 'rule' ? 0.65 : n === 'price' ? sm((t - 3.9) / 0.8) : 1;
  const headI = n === 'rule' ? 3 : n === 'price' ? 2.5 + 4 * sm((t - 4.6) / 0.8) : 4.5;
  return (<>
    <Suburb night />
    <IceCreamTruck t={{p: tr.p, ry: tr.ry, lights: 1, wheelRot: tr.roll, doors: 0, inner: 0}} />
    {ROBLOX(f).map((c) => <Roblox key={c.who} c={c} />)}
    <Notes p={[tr.p[0] - 1.2, 3.85, tr.p[2]]} t={t} on={notesOn} />
    {SUBURB.lampsX.map((x) => <pointLight key={x} position={[x, 3.9, 7.3]} intensity={26} distance={16} decay={1.6} color={'#ffcf88'} />)}
    <pointLight position={[tr.p[0] - 5.0, 0.9, tr.p[2]]} intensity={headI} distance={9} decay={1.6} color={'#ffd9a8'} />
    {n !== 'rule' && <FaceKey n={n} cam={cam} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
