// 05 THE NAME TREE — set: the suburb street, the Name Tree (nickname leaves + two glow eyes) and the cast.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {Roblox} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import {ROBLOX, TREE_P, type Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_name_tree/voice.mp3', bed: '05_name_tree/bed.mp3'};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

const LEAF_COLS = ['#f2d27a', '#9cc6e0', '#f3b7a6', '#bfe0b8', '#e0a42e', '#9fe0d0', '#e8b4d8'];

/** the Name Tree: a big stylised tree, glowing eyes, and little nickname cards hanging from it */
const NameTree: React.FC<{scale: number}> = ({scale}) => {
  const g = useMemo(() => {
    const grp = new THREE.Group();
    const bark = new THREE.MeshStandardMaterial({color: '#6b4a2f', roughness: 0.95});
    const leaf = new THREE.MeshStandardMaterial({color: '#3f7d4a', roughness: 0.9, flatShading: true});
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 5.6, 12), bark);
    trunk.position.y = 2.8; trunk.castShadow = true; grp.add(trunk);
    for (const [x, y, z, r] of [[0, 6.3, 0, 3.3], [-2.3, 5.2, 0.7, 2.2], [2.3, 5.5, -0.5, 2.3], [0.5, 7.8, 0.4, 2.0]] as const) {
      const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), leaf);
      s.position.set(x, y, z); s.castShadow = true; grp.add(s);
    }
    const eyeM = new THREE.MeshStandardMaterial({color: '#fff3c0', emissive: '#ffcf5a', emissiveIntensity: 2.4});
    for (const dx of [-0.55, 0.55]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), eyeM); e.position.set(dx, 4.6, 2.7); grp.add(e); }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2, r = 2.4 + (i % 3) * 0.6;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.46),
        new THREE.MeshStandardMaterial({color: LEAF_COLS[i % LEAF_COLS.length], roughness: 0.75, side: THREE.DoubleSide}));
      m.position.set(Math.cos(a) * r, 4.4 + (i % 4) * 0.55, Math.sin(a) * r); m.rotation.y = -a; grp.add(m);
    }
    return grp;
  }, []);
  return <primitive object={g} position={TREE_P} scale={scale} />;
};

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f), t = s.lf / 30;
  const gone = s.name === 'end' ? 1 : s.name === 'say' ? sm(1.0, 2.2, t) : 0;   // he says the name -> the tree goes
  return (<>
    <Suburb />
    <NameTree scale={1 - gone} />
  </>);
};

export const SetAfter: React.FC<P> = ({f}) => (
  <>{ROBLOX(f).map((c, i) => (
    <group key={c.who + i} position={[c.p[0], 0, c.p[2]]} scale={c.sc ?? 1}>
      <Roblox c={{...c, p: [0, 0, 0]}} />
    </group>
  ))}</>
);
