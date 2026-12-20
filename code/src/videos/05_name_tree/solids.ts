// 05 solids: suburb houses + lamps + the Name Tree trunk (characters must not walk through it).
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const TREE_P: [number, number, number] = [-2, 0, 2.2];
const TR = 0.75;   // trunk half-width for the gate box
export const SOLIDS: Box[] = [...suburbSolids(),
  [TREE_P[0] - TR, TREE_P[0] + TR, 0, 8, TREE_P[2] - TR, TREE_P[2] + TR, 'name tree']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // hook shot: the subject IS the Name Tree, so its own trunk solid reads as an "occluder" — it is the thing we look at.
  {key: 'tree0', kind: 'OCCL', why: 'the hook frames the Name Tree itself; the tree solid is the subject, not something in front of it'},
];
