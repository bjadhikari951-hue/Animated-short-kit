// 06 CAST PREVIEW camera: a slow pan across the line of 13, then a last look at the middle.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'line', why: 'pan along the cast so every character gets a clear close framing', keys: [
    K(0.0, ['pos:-7.7,1.3,6.2,3.0'], 'FS', 8, 4, 45, {push: 1.03}),
    K(3.6, ['pos:-2.4,1.3,6.2,3.0'], 'FS', 2, 4, 45, {move: 'pan', lead: 0.2, dur: 1.4}),
    K(7.2, ['pos:3.0,1.3,6.2,3.0'], 'FS', -3, 4, 45, {move: 'pan', lead: 0.2, dur: 1.4}),
    K(10.8, ['pos:8.2,1.3,6.2,3.0'], 'FS', -8, 4, 45, {move: 'pan', lead: 0.2, dur: 1.4}),
    K(13.2, ['pos:0,1.3,6.2,3.0'], 'FS', 0, 4, 45, {move: 'pan', lead: 0.2, dur: 1.2}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
