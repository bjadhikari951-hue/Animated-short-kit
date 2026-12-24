// 10 ROBLOX ICE-CREAM NIGHT — first 10 s camera: one take per sentence (hard cuts on phrases).
// BloxDai match: fast cuts, mostly locked setups, push-ins only on the rule and the price.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'rule', why: 'HOOK/rule object big: truck face + headlights creep at us, then pull back to reveal the lamplit town', keys: [
    K(R.rule, ['pos:35.6,1.35,10.6,1.0'], 'CU', -90, 4, 40, {push: 1.06}),
    K(R.rule + 2.6, ['pos:34,1.6,10.6,3.5'], 'WS', -95, 12, 40, {move: 'dolly', lead: 0.2, dur: 1.6, push: 1.08}),
  ]},
  {name: 'price', why: 'PRICE close: Samir\'s foot crosses the curb onto the street; the truck\'s headlights find him behind/right of frame', keys: [
    K(R.price, ['pos:0,0.72,7.9,0.85'], 'MS', -55, 4, 42, {push: 1.14}),
  ]},
  {name: 'follow', why: 'PRICE continues: locked down-street shot — Samir walks homeward toward camera-left while the truck crawls behind him, notes trailing', keys: [
    K(R.follow, ['pos:-1.2,1.0,8.6,1.55'], 'MS', -62, 5, 42, {push: 1.05}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
