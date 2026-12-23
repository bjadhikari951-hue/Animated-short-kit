// ENGINE check/check_roblox: the kit is Roblox-only. This is a hard rule.
// A video fails if it renders a non-Roblox character or a non-suburb kit.
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/check_roblox.ts
// `npm run gates` runs it too.
import fs from 'fs';
import path from 'path';

// Modules any Roblox video may use.
const ALLOWED = [
  /engine\/chars\/roblox/,
  /engine\/kits\/suburb/,
  /engine\/core\//,
  /engine\/look\//,
  /engine\/camera\//,
  /engine\/check\//,
  /engine\/render\//,
  /engine\/tools\//,
  /engine\/fonts\//,
  /engine\/kits\/downtown\/townData/,   // pure block data (no meshes) - shared by Roblox videos
  /three/,
  /remotion/,
  /react/,
];

// Shared helpers that live in other folders but are art-direction neutral.
const SHARED: Record<string, RegExp> = {
  'engine/kits/grocery/store': /^(useMats|Mats|CartP)$/,
  'engine/chars/rig': /^(PersonP|Rig|RobloxP)$/,
  'engine/kits/downtown/street': /^(CarP|MeterP|Things)$/,
};

const FILES = ['set.tsx', 'stage.ts', 'solids.ts', 'look.ts', 'takes.ts'];

/** returns a list of problems (empty = pass) */
export function robloxCheck(videoDir: string): string[] {
  const bad: string[] = [];
  const files = FILES.map((f) => path.join(videoDir, f)).filter((p) => fs.existsSync(p));
  if (files.length === 0) return ['no set/stage/solids/look/takes files found in the video folder'];
  let all = '';
  for (const p of files) {
    const src = fs.readFileSync(p, 'utf8');
    all += src + '\n';
    // import ... from '...'   /   import type ... from '...'
    for (const m of src.matchAll(/import\s+(type\s+)?([^;]*?)\s+from\s+'([^']+)'/g)) {
      const isType = !!m[1];
      const clause = m[2];
      const spec = m[3];
      if (spec.startsWith('.')) continue;                    // the video's own files
      if (ALLOWED.some((re) => re.test(spec))) continue;
      if (isType) continue;                                  // a type is never rendered
      const shared = Object.entries(SHARED).find(([k]) => spec.includes(k));
      if (spec.includes('engine/kits/downtown/townData')) continue;
      if (shared) {
        const names = clause.match(/\{([^}]*)\}/);
        if (names) {
          for (const raw of names[1].split(',')) {
            const n = raw.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim();
            if (n && !shared[1].test(n)) bad.push(`${path.basename(p)}: ${n} from ${spec} is not Roblox`);
          }
        }
        continue;
      }
      bad.push(`${path.basename(p)} imports ${spec} (not Roblox)`);
    }
  }
  if (!/engine\/chars\/roblox/.test(all)) bad.push('no file uses the Roblox rig (engine/chars/roblox)');
  return bad;
}

if (require.main === module) {
  const videoDir = path.join(process.cwd(), 'src/videos', process.env.VIDEO || '');
  const bad = robloxCheck(videoDir);
  if (bad.length) {
    console.log(`ROBLOX GATE: FAIL  ${bad.length} issue(s)`);
    for (const b of bad) console.log('  - ' + b);
    process.exit(1);
  }
  console.log('ROBLOX GATE: PASS  (Roblox characters + suburb kit only)');
}
