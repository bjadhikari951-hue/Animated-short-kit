// 06 CAST PREVIEW: 15 s silent lineup of all 13 bible characters (no voice).
export const FPS = 30;
export const OLD_TOTAL = 450;
export const WORDS: [string, number, number][] = [['_', 0, 0.1]];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {line: 0};
export const SHOT_REAL: Record<string, number> = {line: 0};
export const WORDS_REAL = WORDS;
export const END_REAL = 15.0;
export const VOICE_END = 15.0;
export const WARP: [number, number][] = [[0, 0], [15, 15]];
export const warp = (t: number) => t;
