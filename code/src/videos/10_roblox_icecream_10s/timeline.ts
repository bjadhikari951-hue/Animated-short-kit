// 10 ROBLOX ICE-CREAM NIGHT — first 10 s test (approved story, premise 3: premise shots 1-3).
// PLACEHOLDER timings estimated for the 10 s preview (no voice recorded yet).
// After the ElevenLabs narration is generated + Roblox voice trick (pitch x1.36, speed x1.25),
// REGENERATE this file with engine/tools/timeline.py from Whisper word timings, then
// retrim CAPS to 1 word per caption (BloxDai match). Captions here: 1 word at a time.
export const FPS = 30;
export const OLD_TOTAL = 300;
export const WORDS: [string, number, number][] = [
  ["In", 0.0, 0.22], ["this", 0.22, 0.44], ["town,", 0.44, 0.7], ["if", 0.7, 0.86], ["the", 0.86, 1.02],
  ["ice", 1.02, 1.24], ["cream", 1.24, 1.52], ["truck", 1.52, 1.82], ["sings", 1.82, 2.1], ["at", 2.1, 2.28],
  ["night,", 2.28, 2.58], ["stay", 2.58, 2.92], ["inside.", 2.92, 3.5],
  ["One", 3.8, 4.02], ["foot", 4.02, 4.28], ["on", 4.28, 4.44], ["the", 4.44, 4.6], ["street,", 4.6, 4.95],
  ["and", 4.95, 5.15], ["it", 5.15, 5.31], ["follows", 5.31, 5.75], ["you", 5.75, 5.95], ["home.", 5.95, 6.5],
  ["Ding-a-ling,", 6.8, 7.35], ["right", 7.35, 7.6], ["behind", 7.6, 7.95], ["you,", 7.95, 8.15], ["all", 8.15, 8.32],
  ["the", 8.32, 8.48], ["way", 8.48, 8.75], ["to", 8.75, 8.92], ["your", 8.92, 9.12], ["door.", 9.12, 9.7],
];
export const CAPS: [number, number][] = [
  [0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 7], [8, 8], [9, 9], [10, 10], [11, 11], [12, 12],
  [13, 13], [14, 14], [15, 15], [16, 16], [17, 17], [18, 18], [19, 19], [20, 20], [21, 21], [22, 22],
  [23, 23], [24, 24], [25, 25], [26, 26], [27, 27], [28, 28], [29, 29], [30, 30], [31, 31], [32, 32],
];
export const SHOT_START: Record<string, number> = {rule: 0, price: 114, follow: 204};
export const SHOT_REAL: Record<string, number> = {rule: 0.0, price: 3.8, follow: 6.8};
export const WORDS_REAL = WORDS;
export const END_REAL = 10.0;
export const VOICE_END = 10.0;
export const WARP: [number, number][] = [[0, 0], [10, 10]];
export const warp = (t: number) => t;
