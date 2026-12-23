/**
 * YOUR CAST — from "ROBLOX ANIMATION STUDIO — COMPLETE CHARACTER BIBLE".
 *
 * 13 characters, using the permanent IDs from the bible. Each one copies a built-in
 * body (`base`) and then sets its own measurements, skin, hair, face and clothes.
 *
 *   base: 'kid' | 'dad' | 'mom' | 'maya' | 'sam' | 'nina' | 'leo' | 'ollie' | ...
 *
 * To change a look, edit the numbers/colours here and re-render. Nothing else to wire up:
 *   <Roblox c={{who: 'MAIN_01', p: [0, 0, 6.9], ry: 0}} />
 *   K(at, ['char:CRUSH_02'], 'MS', 14, 4, 45)
 */
import type {Spec} from './roblox';
import type {Outfit} from './wardrobe';

export type CastDef = {base: string; spec: Partial<Spec>; outfit: Outfit};

export const CUSTOM: Record<string, CastDef> = {

  // 1 ---------------------------------------------------------------- MAIN CHARACTER
  MAIN_01: {
    base: 'kid',
    spec: {
      stud: 0.285, legH: 2.15, torsoH: 1.7, torsoW: 1.92, depth: 1.0, arm: 0.98,
      headW: 1.36, headD: 1.2, headH: 1.36, lowH: 0.26, hipSway: 1.1,
      skin: '#f1c7a4', stepLen: 0.5,
      face: {brow: '#141414', browW: 1.2},
      hair: {color: '#141414', front: 0.42, side: 0.14, back: -0.5, thick: 0.12, clumps: 26, clumpAmp: 0.09, lift: 0.12},
    },
    outfit: {top: 'hoodie', topColor: '#16181d', sleeve: '#16181d', logo: 'geo', logoColor: '#f4f4f4',
      bottom: 'cargo', pantsColor: '#1e2c4a', shoe: '#141414', shoe2: '#f2f2f2', hairExtra: 'spiky'},
  },

  // 2 ---------------------------------------------------------------- HIS CRUSH
  CRUSH_02: {
    base: 'maya',
    spec: {
      stud: 0.272, legH: 1.95, torsoH: 1.6, torsoW: 1.86, depth: 0.98, arm: 0.94,
      headW: 1.34, headD: 1.2, headH: 1.34, lowH: 0.26, hipSway: 1.4,
      skin: '#f6cfa8', stepLen: 0.46,
      face: {lashes: true, blush: true, lip: '#c04a5a', brow: '#4a2c1a'},
      hair: {color: '#3a2416', front: 0.5, side: -0.7, back: -1.0, thick: 0.14, clumps: 24, clumpAmp: 0.06, part: -0.35, fringe: 1},
    },
    outfit: {top: 'tee', topColor: '#f2a7bd', sleeve: '#f2a7bd', logo: 'bow', logoColor: '#ffffff',
      bottom: 'jeans', pantsColor: '#a8c8e8', shoe: '#f2a7bd', shoe2: '#ffffff', hairExtra: 'clip', extraColor: '#f26d9a'},
  },

  // 3 ---------------------------------------------------------------- BEST FRIEND
  FRIEND_03: {
    base: 'kid',
    spec: {
      stud: 0.288, legH: 2.2, torsoH: 1.72, torsoW: 1.95, depth: 1.0, arm: 1.0,
      headW: 1.36, headD: 1.2, headH: 1.36, lowH: 0.26, hipSway: 1.2,
      skin: '#f1c7a4', stepLen: 0.52,
      face: {brow: '#3a2412'},
      hair: {color: '#5a3a1e', front: 0.4, side: 0.16, back: -0.45, thick: 0.12, clumps: 24, clumpAmp: 0.09, lift: 0.12},
    },
    outfit: {top: 'hoodie', topColor: '#2e8b4f', sleeve: '#2e8b4f', logo: 'smiley', logoColor: '#ffffff',
      bottom: 'trousers', pantsColor: '#16181d', shoe: '#f2f2f2', shoe2: '#141414', hairExtra: 'spiky'},
  },

  // 4 ---------------------------------------------------------------- FATHER
  FATHER_04: {
    base: 'dad',
    spec: {
      stud: 0.345, legH: 1.95, torsoH: 2.05, torsoW: 2.15, depth: 1.1, arm: 1.05,
      headW: 1.26, headD: 1.16, headH: 1.3, lowH: 0.26, hipSway: 0.7,
      skin: '#e8b98f', stepLen: 0.56,
      face: {mustache: '#2a1a10', beard: '#2a1a10', brow: '#2a1a10', browW: 1.2},
      hair: {color: '#2a1a10', front: 0.68, side: 0.48, back: -0.3, thick: 0.03, clumps: 46, clumpAmp: 0.025, lift: 0.16, part: 0.55},
    },
    outfit: {top: 'buttonup', topColor: '#16181d', sleeve: '#16181d', collar: '#f2f2f2',
      bottom: 'trousers', pantsColor: '#16181d', belt: '#0e0e0e', shoe: '#141414', shoe2: '#0e0e0e'},
  },

  // 5 ---------------------------------------------------------------- MOTHER
  MOTHER_05: {
    base: 'mom',
    spec: {
      stud: 0.33, legH: 1.9, torsoH: 1.85, torsoW: 1.9, depth: 0.95, arm: 0.9,
      headW: 1.24, headD: 1.14, headH: 1.28, lowH: 0.3, hipSway: 1.6,
      skin: '#e8b98f', stepLen: 0.5,
      face: {lashes: true, blush: true, brow: '#3a2412', lip: '#b04a5a'},
      hair: {color: '#3a2412', front: 0.55, side: -0.6, back: -0.95, thick: 0.13, clumps: 22, clumpAmp: 0.05, part: -0.4, fringe: 1},
    },
    outfit: {top: 'cardigan', topColor: '#7a4a9a', sleeve: '#7a4a9a', collar: '#f2ead8',
      bottom: 'skirt', pantsColor: '#f2ead8', shoe: '#7a4a9a', shoe2: '#f2ead8'},
  },

  // 6 ---------------------------------------------------------------- HELPFUL OLD NEIGHBOUR
  NEIGHBOUR_06: {
    base: 'dad',
    spec: {
      stud: 0.335, legH: 1.9, torsoH: 2.0, torsoW: 2.0, depth: 1.02, arm: 1.0,
      headW: 1.26, headD: 1.16, headH: 1.3, lowH: 0.26, hipSway: 0.6,
      skin: '#e8b98f', stepLen: 0.5,
      face: {mustache: '#e8e8e8', brow: '#cfcfcf', wrinkles: true},
      hair: {color: '#cfcfcf', front: 0.62, side: 0.42, back: -0.28, thick: 0.03, clumps: 44, clumpAmp: 0.02, lift: 0.14, part: 0.5},
    },
    outfit: {top: 'jacket', topColor: '#6b4a2f', sleeve: '#6b4a2f', collar: '#f0e6cc',
      bottom: 'trousers', pantsColor: '#6b4a2f', shoe: '#4a3220', shoe2: '#2e1f14',
      glasses: 'round', glassesColor: '#2a2a2a', cap: '#6b4a2f', cane: '#7a5a3a'},
  },

  // 7 ---------------------------------------------------------------- KIND GRANDMA NEIGHBOUR
  GRANDMA_07: {
    base: 'mom',
    spec: {
      stud: 0.32, legH: 1.85, torsoH: 1.8, torsoW: 1.92, depth: 0.95, arm: 0.9,
      headW: 1.24, headD: 1.14, headH: 1.28, lowH: 0.3, hipSway: 1.5,
      skin: '#eec39a', stepLen: 0.46,
      face: {lashes: true, blush: true, brow: '#cfcfcf', lip: '#a84a55', wrinkles: true},
      hair: {color: '#d8d8d8', front: 0.5, side: -0.5, back: -0.7, thick: 0.12, clumps: 20, clumpAmp: 0.04, part: -0.4},
    },
    outfit: {top: 'cardigan', topColor: '#7a4a9a', sleeve: '#7a4a9a', collar: '#f2ead8',
      bottom: 'skirt', pantsColor: '#f2ead8', shoe: '#7a4a9a', shoe2: '#f2ead8',
      glasses: 'round', glassesColor: '#3a3a3a', hairExtra: 'bun', extraColor: '#f0c24a'},
  },

  // 8 ---------------------------------------------------------------- RIVAL BOY
  RIVAL_08: {
    base: 'kid',
    spec: {
      stud: 0.29, legH: 2.18, torsoH: 1.72, torsoW: 1.94, depth: 1.0, arm: 1.0,
      headW: 1.36, headD: 1.2, headH: 1.36, lowH: 0.26, hipSway: 1.1,
      skin: '#f1c7a4', stepLen: 0.52,
      face: {brow: '#0a0a0a', browW: 1.25},
      hair: {color: '#0a0a0a', front: 0.44, side: 0.15, back: -0.48, thick: 0.12, clumps: 26, clumpAmp: 0.1, lift: 0.13},
    },
    outfit: {top: 'hoodie', topColor: '#c02828', sleeve: '#16181d', logo: 'letter', letter: 'R', logoColor: '#ffffff',
      bottom: 'trousers', pantsColor: '#16181d', shoe: '#141414', shoe2: '#0e0e0e', hairExtra: 'spiky'},
  },

  // 9 ---------------------------------------------------------------- YOUNGER SISTER
  SISTER_09: {
    base: 'maya',
    spec: {
      stud: 0.245, legH: 1.8, torsoH: 1.5, torsoW: 1.8, depth: 0.95, arm: 0.9,
      headW: 1.36, headD: 1.22, headH: 1.38, lowH: 0.25, hipSway: 1.5,
      skin: '#f8d4ae', stepLen: 0.42,
      face: {lashes: true, blush: true, brow: '#c8a24a'},
      hair: {color: '#f2d24a', front: 0.45, side: 0.05, back: -0.2, thick: 0.1, clumps: 20, clumpAmp: 0.05, part: 0.4},
    },
    outfit: {top: 'jacket', topColor: '#3a6ea8', sleeve: '#3a6ea8', collar: '#f4f4f4', logo: 'star', logoColor: '#f2a7bd',
      bottom: 'trousers', pantsColor: '#f2a7bd', shoe: '#f2f2f2', shoe2: '#d8d8d8',
      hairExtra: 'ponytail', extraColor: '#e2557a'},
  },

  // 10 ---------------------------------------------------------------- SCHOOL TEACHER
  TEACHER_10: {
    base: 'dad',
    spec: {
      stud: 0.34, legH: 1.95, torsoH: 2.05, torsoW: 2.05, depth: 1.05, arm: 1.0,
      headW: 1.26, headD: 1.16, headH: 1.3, lowH: 0.26, hipSway: 0.7,
      skin: '#eec39a', stepLen: 0.54,
      face: {brow: '#0a0a0a', browW: 1.2},
      hair: {color: '#0a0a0a', front: 0.6, side: 0.4, back: -0.25, thick: 0.04, clumps: 42, clumpAmp: 0.03, lift: 0.12, part: 0.6},
    },
    outfit: {top: 'buttonup', topColor: '#a8c8e8', sleeve: '#a8c8e8', collar: '#f4f4f4', tie: '#1e2c4a',
      bottom: 'trousers', pantsColor: '#16181d', shoe: '#141414', shoe2: '#0e0e0e',
      glasses: 'rect', glassesColor: '#0a0a0a'},
  },

  // 11 ---------------------------------------------------------------- CLASS TOPPER
  TOPPER_11: {
    base: 'kid',
    spec: {
      stud: 0.275, legH: 2.05, torsoH: 1.65, torsoW: 1.88, depth: 0.98, arm: 0.95,
      headW: 1.34, headD: 1.2, headH: 1.34, lowH: 0.26, hipSway: 1.0,
      skin: '#f1c7a4', stepLen: 0.48,
      face: {brow: '#3a2412', eyeK: 0.95},
      hair: {color: '#3a2412', front: 0.5, side: 0.2, back: -0.2, thick: 0.08, clumps: 18, clumpAmp: 0.03, part: 0.5, lift: 0.08},
    },
    outfit: {top: 'jacket', topColor: '#2a4a8a', sleeve: '#2a4a8a', collar: '#f4f4f4',
      bottom: 'trousers', pantsColor: '#2a2f3a', shoe: '#f2f2f2', shoe2: '#d8d8d8',
      glasses: 'round', glassesColor: '#0a0a0a', backpack: '#2a4a8a'},
  },

  // 12 ---------------------------------------------------------------- RIVAL'S BEST FRIEND
  RIVAL_FRIEND_12: {
    base: 'kid',
    spec: {
      stud: 0.305, legH: 2.3, torsoH: 1.8, torsoW: 2.05, depth: 1.05, arm: 1.05,
      headW: 1.36, headD: 1.2, headH: 1.36, lowH: 0.26, hipSway: 1.0,
      skin: '#e8b98f', stepLen: 0.56,
      face: {brow: '#2a1a10', browW: 1.2},
      hair: {color: '#4a2c14', front: 0.4, side: 0.12, back: -0.4, thick: 0.11, clumps: 24, clumpAmp: 0.09, lift: 0.12},
    },
    outfit: {top: 'sport', topColor: '#16181d', sleeve: '#16181d', logo: 'lightning', logoColor: '#f2c22e',
      bottom: 'trousers', pantsColor: '#16181d', shoe: '#141414', shoe2: '#f2c22e', hairExtra: 'spiky'},
  },

  // 13 ---------------------------------------------------------------- LOCAL SHOPKEEPER
  SHOPKEEPER_13: {
    base: 'dad',
    spec: {
      stud: 0.33, legH: 1.92, torsoH: 2.0, torsoW: 2.1, depth: 1.08, arm: 1.0,
      headW: 1.26, headD: 1.16, headH: 1.3, lowH: 0.26, hipSway: 0.8,
      skin: '#eec39a', stepLen: 0.52,
      face: {mustache: '#141414', brow: '#141414', browW: 1.2},
      hair: {color: '#141414', front: 0.6, side: 0.42, back: -0.26, thick: 0.04, clumps: 42, clumpAmp: 0.03, lift: 0.12, part: 0.55},
    },
    outfit: {top: 'apron', topColor: '#e8dcc0', sleeve: '#e8dcc0', apron: '#2e6b4f',
      bottom: 'trousers', pantsColor: '#6b4a2f', shoe: '#3a2416', shoe2: '#241810'},
  },

  // ---------------------------------------------------------------- LEO
  // From "The Boy Everyone Forgot": the kind friend who is always helping people.
  // (Not in the original 13 - added for this story. Swap to FRIEND_03 if you prefer.)
  LEO: {
    base: 'kid',
    spec: {
      stud: 0.29, legH: 2.2, torsoH: 1.74, torsoW: 1.96, depth: 1.0, arm: 1.0,
      headW: 1.38, headD: 1.22, headH: 1.38, lowH: 0.26, hipSway: 1.15,
      skin: '#e8b98f', stepLen: 0.52,
      face: {blush: true, brow: '#3a2412'},
      hair: {color: '#7a4a22', front: 0.35, side: 0.1, back: -0.35, thick: 0.11, clumps: 22, clumpAmp: 0.07, lift: 0.08, part: 0.3},
    },
    outfit: {top: 'hoodie', topColor: '#2a8f8f', sleeve: '#2a8f8f', logo: 'geo', logoColor: '#f2ead8',
      bottom: 'jeans', pantsColor: '#3a4a6a', shoe: '#f2f2f2', shoe2: '#2a8f8f'},
  },
};
