// ENGINE kits/suburb/townMap: the town as a MAP.
// One file that describes the 400 m suburb street as named places + reusable camera setups,
// so any video can say "shoot at the Name Tree" instead of re-deriving coordinates every time.
// Coordinates match kits/suburb/suburb.tsx (road z 8.3-16.7, near walk z 4.25-8.3, far walk z 16.775-20.725,
// near house fronts z -1.2, far house fronts z 26.2, cross streets x -68 / 68, shops at house idx 12-13).

/** the street's fixed measurements (metres) */
export const STREET = {
  nearWalk: [4.25, 8.3] as [number, number],
  road: [8.3, 16.7] as [number, number],
  farWalk: [16.775, 20.725] as [number, number],
  nearHouseFront: -1.2,
  farHouseFront: 26.2,
  crossX: [-68, 68] as [number, number],
  lamps: [-34, -20, -9, 9, 20, 34],
  shopX: [43.5, 56],
};

/** a named place you can shoot at */
export type Place = {x: number; z: number; label: string; note?: string};
export const PLACES: Record<string, Place> = {
  nameTree: {x: -2, z: 2.2, label: 'The Name Tree', note: 'the big tree with nickname cards'},
  plaza: {x: 0, z: 6.25, label: 'Mid sidewalk', note: 'the default meeting spot'},
  lampWest: {x: -20, z: 6.25, label: 'West lamp'},
  lampEast: {x: 20, z: 6.25, label: 'East lamp'},
  crossWest: {x: -68, z: 6.25, label: 'West cross street', note: 'the street seems to start here'},
  crossEast: {x: 68, z: 6.25, label: 'East cross street'},
  shops: {x: 48, z: 24.0, label: 'Shop row', note: 'far side, two shop fronts'},
  busStop: {x: -9, z: 8.6, label: 'Bus stop', note: 'lamp + kerb, near side'},
  corner: {x: 9, z: 8.6, label: 'Street corner'},
  houseDoor: {x: 12.5, z: 2.6, label: 'A front door', note: 'near-side house, door at x 12.5'},
  farYard: {x: -31.5, z: 24.0, label: 'Far front yard'},
  school: {x: -48, z: 6.25, label: 'West end of the street', note: 'stand-in for any institution'},
};
export const place = (n: string): Place => PLACES[n] ?? PLACES.plaza;

/** a reusable camera setup: where the subject is + how the camera frames it */
export type ShotSetup = {place: string; subject: [number, number, number, number]; size: string; az: number; el: number; fov: number; why: string};
export const SHOTS: Record<string, ShotSetup> = {
  wide_meet: {place: 'plaza', subject: [0, 1.0, 6.9, 2.0], size: 'FS', az: 18, el: 6, fov: 42, why: 'two people meeting on the sidewalk'},
  wide_alone: {place: 'plaza', subject: [0, 1.0, 6.9, 0.7], size: 'MS', az: 12, el: 4, fov: 45, why: 'one person, alone'},
  push_tree: {place: 'nameTree', subject: [-2, 4.2, 2.2, 4.6], size: 'EWS', az: 8, el: 14, fov: 40, why: 'the tree looming over the street'},
  close_talk: {place: 'lampWest', subject: [-20, 1.0, 6.6, 0.6], size: 'CU', az: 20, el: 3, fov: 45, why: 'a whispered line under the lamp'},
  walk_past: {place: 'crossWest', subject: [-40, 1.0, 6.9, 2.2], size: 'FS', az: 25, el: 6, fov: 42, why: 'someone walks the whole street'},
  shop_front: {place: 'shops', subject: [48, 1.0, 24.0, 2.4], size: 'FS', az: -30, el: 6, fov: 42, why: 'the shop row across the road'},
  door_step: {place: 'houseDoor', subject: [12.5, 1.0, 2.6, 0.8], size: 'MS', az: 30, el: 5, fov: 45, why: 'a doorstep conversation'},
  bus_wait: {place: 'busStop', subject: [-9, 1.0, 7.0, 1.8], size: 'FS', az: 15, el: 6, fov: 42, why: 'waiting, then a bus that never comes'},
};
export const shot = (n: string): ShotSetup => SHOTS[n];

/** camera key for takes.ts from a named setup (subject is a literal pos: point) */
export const setupKey = (n: string, at: number, o: Partial<import('../../camera/takes_api').Setup> = {}) => {
  const s = SHOTS[n] ?? SHOTS.wide_meet;
  return {at, sub: [`pos:${s.subject[0]},${s.subject[1]},${s.subject[2]},${s.subject[3]}`], size: s.size as import('../../camera/takes_api').Size,
    az: s.az, el: s.el, fov: s.fov, why: s.why, ...o};
};
