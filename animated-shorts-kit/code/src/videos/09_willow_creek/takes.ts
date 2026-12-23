// 09 WILLOW CREEK camera: one setup per story beat, framed on the town map places.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'town', why: 'the whole street wakes up', keys: [K(R.town, ['pos:0,1.2,6.9,2.8'], 'FS', 8, 6, 45, {push: 1.04})]},
  {name: 'new', why: 'the new boy at his front door', keys: [K(R.new, ['pos:13.2,1.0,3.2,1.2'], 'MS', 28, 5, 45, {push: 1.05})]},
  {name: 'school', why: 'he tries to join the group', keys: [K(R.school, ['pos:-45.5,1.0,7.0,3.0'], 'FS', 16, 5, 42, {push: 1.05})]},
  {name: 'tree', why: 'alone under the tree', keys: [K(R.tree, ['pos:-2,1.0,4.4,1.3'], 'MS', 20, 4, 45, {push: 1.06})]},
  {name: 'hey', why: 'Leo walks over and says hi', keys: [K(R.hey, ['pos:0.1,1.0,6.9,1.9'], 'FS', 14, 5, 42, {push: 1.05})]},
  {name: 'football', why: '"Want to play football?"', keys: [K(R.football, ['pos:0.1,1.0,6.9,1.6'], 'FS', 12, 4, 42, {push: 1.06})]},
  {name: 'town2', why: 'Leo shows him around town', keys: [K(R.town2, ['pos:0,1.0,6.9,2.6'], 'FS', 24, 6, 42, {push: 1.05})]},
  {name: 'help', why: 'always helping people', keys: [K(R.help, ['pos:12.8,1.0,4.4,2.2'], 'FS', 20, 5, 42, {push: 1.05})]},
  {name: 'why', why: '"Why are you always helping everyone?"', keys: [K(R.why, ['pos:-20,1.0,6.9,1.5'], 'FS', 16, 4, 42, {push: 1.06})]},
  {name: 'absent', why: 'Leo is not at school', keys: [K(R.absent, ['pos:-47,1.0,6.9,2.6'], 'FS', 18, 5, 42, {push: 1.05})]},
  {name: 'job', why: 'the bad news outside his house', keys: [K(R.job, ['pos:12.8,1.0,3.2,2.2'], 'FS', 24, 5, 42, {push: 1.06})]},
  {name: 'idea', why: 'an idea under the tree', keys: [K(R.idea, ['pos:-2,1.0,4.4,1.1'], 'MS', 16, 4, 45, {push: 1.06})]},
  {name: 'visits', why: 'Noah tells the town', keys: [K(R.visits, ['pos:0,1.0,6.9,2.6'], 'FS', 14, 5, 42, {push: 1.05})]},
  {name: 'agree', why: 'everyone agrees to help', keys: [K(R.agree, ['pos:0.9,1.0,7.0,2.8'], 'FS', 12, 5, 42, {push: 1.05})]},
  {name: 'square', why: 'the square fills up', keys: [K(R.square, ['pos:-2,1.2,7.0,3.0'], 'FS', 10, 6, 45, {push: 1.04})]},
  {name: 'banner', why: 'the banner', keys: [K(R.banner, ['pos:0,1.2,7.0,3.0'], 'FS', 0, 6, 45, {push: 1.04})]},
  {name: 'didyou', why: '"Did you do all this?"', keys: [K(R.didyou, ['pos:0,1.0,7.0,2.6'], 'FS', 10, 4, 42, {push: 1.05})]},
  {name: 'reminded', why: '"I just reminded everyone..."', keys: [K(R.reminded, ['pos:0,1.0,7.0,1.5'], 'MCU', 8, 3, 45, {push: 1.06})]},
  {name: 'weeks', why: 'the town changes', keys: [K(R.weeks, ['pos:0,1.0,6.9,2.6'], 'FS', 12, 5, 42, {push: 1.05})]},
  {name: 'hill', why: 'the hill at sunset', keys: [K(R.hill, ['pos:-31.6,1.2,24.0,2.4'], 'FS', 178, 5, 42, {push: 1.05})]},
  {name: 'home', why: '"I found a new home"', keys: [K(R.home, ['pos:-31.6,1.2,24.0,1.8'], 'MS', 178, 4, 45, {push: 1.06})]},
  {name: 'narrator', why: 'pull back over the town', keys: [K(R.narrator, ['pos:0,1.5,6.9,2.2'], 'FS', 0, 12, 42, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
