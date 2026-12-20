// 05 THE NAME TREE — camera: one take per beat, hard cuts on the phrases (Ricks Clips grammar).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'tree', why: 'HOOK: the whole street + the Name Tree, push in on it', keys: [
    K(R.tree, ['pos:-2,4.2,2.2,4.6'], 'EWS', 8, 14, 40, {push: 1.05, occOK: true})]},
  {name: 'family', why: 'the family walks past, each one a nickname', keys: [
    K(R.family, ['pos:-5.5,1.0,7.0,1.8'], 'FS', 24, 6, 42, {push: 1.05})]},
  {name: 'hero', why: 'the hero alone on the sidewalk', keys: [
    K(R.hero, ['pos:1.2,1.0,7.0,0.7'], 'MS', 14, 4, 45, {push: 1.06})]},
  {name: 'lonely', why: 'the other kids give him a wide berth', keys: [
    K(R.lonely, ['pos:1.2,1.0,6.6,2.2'], 'FS', 12, 6, 42, {push: 1.05})]},
  {name: 'grandpa', why: "grandpa's planted line", keys: [
    K(R.grandpa, ['pos:0.3,1.0,6.9,1.5'], 'FS', 18, 5, 42, {push: 1.05})]},
  {name: 'morning', why: 'the tree starts taking kids', keys: [
    K(R.morning, ['pos:2.0,1.0,5.6,2.6'], 'FS', 28, 8, 40, {push: 1.06})]},
  {name: 'vanish', why: 'one by one they go into the trunk', keys: [
    K(R.vanish, ['pos:-2.1,1.2,3.1,2.2'], 'MS', 12, 5, 42, {push: 1.08})]},
  {name: 'walkup', why: 'he walks up to the tree', keys: [
    K(R.walkup, ['pos:-0.4,1.0,5.4,2.4'], 'FS', 22, 6, 42, {push: 1.05})]},
  {name: 'say', why: 'the close-up: he says his own name', keys: [
    K(R.say, ['pos:-2.0,1.0,3.8,0.6'], 'CU', 18, 3, 45, {push: 1.06})]},
  {name: 'end', why: 'the tree is gone', keys: [
    K(R.end, ['pos:-2.0,1.2,4.0,1.8'], 'MS', 10, 5, 45, {push: 1.05})]},
];
export const KICKS: Kick[] = []; export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.say + 1.5, a: 0.85}];
