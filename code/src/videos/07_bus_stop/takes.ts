// 07 BUS STOP camera: hold on the sidewalk as he walks up, then on the two of them.
// (Roblox videos use literal pos: points - see 05_name_tree. char: needs the old rig staging.)
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'walk', why: 'he walks the sidewalk toward the bus stop', keys: [
    K(R.walk, ['pos:-15,1.2,6.9,2.0'], 'FS', -14, 5, 42, {push: 1.05}),
  ]},
  {name: 'there', why: 'she is there; he stops and says her name', keys: [
    K(R.there, ['pos:-11.95,1.2,6.9,1.6'], 'FS', -10, 5, 42, {push: 1.06}),
  ]},
  {name: 'turn', why: 'she turns around', keys: [
    K(R.turn, ['pos:-11.95,1.2,6.9,1.2'], 'MCU', -6, 3, 45, {push: 1.07}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
