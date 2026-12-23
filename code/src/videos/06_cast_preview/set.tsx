// 06 CAST PREVIEW: the suburb street + all 13 bible characters (Roblox rig, wardrobe.ts clothes).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox} from '../../engine/chars/roblox';
import {ROBLOX, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = () => (<>
  <Suburb />
  <RCar p={[24, 0, 9.45]} ry={Math.PI} col="#2f4f6a" /><RCar p={[-26, 0, 9.45]} ry={Math.PI} col="#a8443a" />
</>);
export const SetAfter: React.FC<P> = ({f}) => (<>{ROBLOX(f).map((c) => <Roblox key={c.who} c={c} />)}</>);
