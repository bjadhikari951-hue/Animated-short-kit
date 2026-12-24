// 10 ROBLOX ICE-CREAM NIGHT — first 10 s light: night street only (rbxnight).
// BloxDai-bright at night: faces get a strong warm key in set.tsx (FaceKey), lamps + truck stay saturated.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'rbxnight']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
