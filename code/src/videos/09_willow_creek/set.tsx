// 09 WILLOW CREEK: the suburb street + the bible cast, with lip sync on the dialogue beats.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox} from '../../engine/chars/roblox';
import {ROBLOX, type Stage} from './stage';
import {MOUTH} from './mouth';
import {SHOT_REAL as R} from './timeline';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '09_willow_creek/voice.mp3', bed: '09_willow_creek/bed.mp3'};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
/** the dialogue beats, where the leads' mouths should move */
const TALK: [number, number][] = [[R.hey, R.town2], [R.why, R.absent], [R.didyou, R.reminded], [R.hill, R.home]];
const inTalk = (t: number) => TALK.some(([a, b]) => t >= a && t < b);
const talkAt = (t: number) => { if (!inTalk(t)) return undefined; const v = MOUTH[Math.round(t * 30)] ?? 0; return v * (0.75 + 0.25 * Math.sin(t * 31)); };
export const SetBefore: React.FC<P> = () => (<>
  <Suburb />
  <RCar p={[34, 0, 9.45]} ry={Math.PI} col="#2f4f6a" /><RCar p={[-38, 0, 9.45]} ry={Math.PI} col="#a8443a" />
</>);
export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30;
  return <>{ROBLOX(f).map((c) => {
    const talk = c.who === 'MAIN_01' || c.who === 'LEO' ? talkAt(t) : undefined;
    return <Roblox key={c.who} c={talk === undefined ? c : {...c, talk}} />;
  })}</>;
};
