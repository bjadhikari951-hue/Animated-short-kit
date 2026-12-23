// 07 BUS STOP: the suburb street + MAIN_01 and CRUSH_02, with lip sync on his lines.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox} from '../../engine/chars/roblox';
import {ROBLOX, type Stage} from './stage';
import {MOUTH} from './mouth';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '07_bus_stop/voice.mp3', bed: '07_bus_stop/bed.mp3'};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
/** mouth opening 0..1 while the hero is speaking (he has every line here) */
const talkAt = (t: number) => { const v = MOUTH[Math.round(t * 30)] ?? 0; return v * (0.75 + 0.25 * Math.sin(t * 31)); };
export const SetBefore: React.FC<P> = () => (<>
  <Suburb />
  <RCar p={[18, 0, 9.45]} ry={Math.PI} col="#2f4f6a" />
</>);
export const SetAfter: React.FC<P> = ({f}) => (<>
  {ROBLOX(f).map((c) => <Roblox key={c.who} c={c.who === 'MAIN_01' ? {...c, talk: talkAt(f / 30)} : c} />)}
</>);
