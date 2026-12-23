// Prints the total frame count of the selected video (used by the cloud render to split the job).
//   VIDEO=09_willow_creek npx tsx --tsconfig src/videos/09_willow_creek/tsconfig.json src/engine/tools/total.ts
import {TOTAL} from '../core/clock';

console.log(TOTAL);
