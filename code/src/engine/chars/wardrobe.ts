/**
 * wardrobe - a parametric outfit builder for your own characters.
 *
 * Instead of writing a bespoke `build` for every person, describe the clothes:
 * a top, a bottom, shoes, and the extras (logo, belt, glasses, cap, ...).
 * custom.ts passes one of these to buildOutfit() and headExtras().
 *
 * This is the same blocky Roblox construction the built-in cast uses.
 */
import * as THREE from 'three';
import {mesh, rb, mat, fab, decal, dressLimbs, loft, capsRings, type Builder, type HeadB} from './roblox';

export type Top = 'tee' | 'hoodie' | 'shirt' | 'buttonup' | 'jacket' | 'cardigan' | 'sport' | 'apron' | 'dress';
export type Bottom = 'jeans' | 'trousers' | 'cargo' | 'shorts' | 'sport' | 'skirt';
export type Logo = 'none' | 'smiley' | 'letter' | 'star' | 'bow' | 'lightning' | 'geo';

export type Outfit = {
  top: Top; topColor: string; sleeve?: string;   // sleeve defaults to topColor
  bottom: Bottom; pantsColor: string;
  shoe: string; shoe2?: string;                  // shoe2 = sole / toe cap
  logo?: Logo; logoColor?: string; letter?: string;
  belt?: string; tie?: string; collar?: string;
  glasses?: 'round' | 'rect'; glassesColor?: string;
  cap?: string;                                   // flat cap colour
  hairExtra?: 'bun' | 'ponytail' | 'clip' | 'spiky'; extraColor?: string;
  sleeveL?: number;                               // 0..1 short sleeves (skin below)
  apron?: string;                                 // apron panel colour (top = 'apron')
  cane?: string;                                  // walking cane in the right hand
  backpack?: string;                              // backpack colour (worn on the back)
};

const WEAVE: Record<Top, 'cotton' | 'twill' | 'cable' | 'rib'> = {
  tee: 'cotton', hoodie: 'cotton', shirt: 'cotton', buttonup: 'cotton',
  jacket: 'twill', cardigan: 'cable', sport: 'twill', apron: 'cotton', dress: 'cotton',
};

/** torso + legs + shoes */
export function buildOutfit(b: Builder, o: Outfit): void {
  const {chest, hips, s} = b, W = s.torsoW, D = s.depth, upH = s.torsoH - s.lowH;
  const topM = fab(o.topColor, WEAVE[o.top], 2, 0.015);
  const slM = fab(o.sleeve ?? o.topColor, WEAVE[o.top], 2, 0.015);
  const pantM = fab(o.pantsColor, o.bottom === 'jeans' || o.bottom === 'cargo' ? 'denim' : 'twill', 2, 0.014);
  const skinM = fab(s.skin, 'skin', 1, 0.002, 0.55);

  // ---- torso base ----
  const innerM = o.top === 'jacket' || o.top === 'cardigan' || o.top === 'apron'
    ? fab(o.collar ?? '#f2ece0', 'cotton', 2, 0.01) : topM;
  chest.add(mesh(rb(W * 0.97, upH + 0.08, D * 0.95, 0.1), innerM, 0, upH / 2 - 0.04, 0));
  const open = o.top === 'jacket' || o.top === 'cardigan' || o.top === 'apron';
  if (!open) {
    chest.add(mesh(rb(W, upH + 0.1, D * 0.9, 0.1), topM, 0, upH / 2 - 0.05, -0.05));
  } else {
    // back + sides, then two open front panels
    chest.add(mesh(rb(W, upH + 0.1, D * 0.9, 0.1), topM, 0, upH / 2 - 0.05, -0.06));
    for (const sx of [-1, 1]) {
      chest.add(mesh(rb(W * 0.3, upH + 0.1, 0.13, 0.05), topM, sx * W * 0.35, upH / 2 - 0.05, D / 2 - 0.04));
      chest.add(mesh(rb(0.07, upH + 0.1, 0.14, 0.03), slM, sx * W * 0.2, upH / 2 - 0.05, D / 2 - 0.03));
    }
  }

  // ---- top-specific details ----
  if (o.top === 'hoodie') {
    chest.add(mesh(rb(W * 0.86, 0.3, D * 0.5, 0.1), topM, 0, upH + 0.0, -D * 0.32, -0.35));   // hood lump
    for (const sx of [-1, 1]) chest.add(mesh(rb(0.07, 0.4, 0.05, 0.02), mat('#f4f4f4', 0.5), sx * W * 0.14, upH * 0.82, D / 2 + 0.05, 0, 0, sx * 0.12));  // drawstrings
    chest.add(mesh(rb(W * 0.6, 0.34, 0.1, 0.05), topM, 0, upH * 0.2, D / 2 + 0.02));           // kangaroo pocket
  }
  if (o.top === 'buttonup') {
    chest.add(mesh(rb(0.16, upH * 0.95, 0.06, 0.02), mat('#f6f6f6', 0.7), 0, upH * 0.47, D / 2 + 0.03));
    for (let i = 0; i < 4; i++) chest.add(mesh(cachedBtn(), mat('#2b2b2b', 0.4), 0, upH * (0.78 - i * 0.24), D / 2 + 0.07));
  }
  if (o.top === 'jacket' || o.top === 'sport') {
    chest.add(mesh(rb(0.12, upH * 0.95, 0.05, 0.02), mat(o.shoe, 0.5), 0, upH * 0.47, D / 2 + 0.02));   // zip
    if (o.top === 'sport') for (const sx of [-1, 1]) chest.add(mesh(rb(0.1, upH * 0.9, 0.05, 0.02), mat('#f2c22e', 0.5), sx * W * 0.26, upH * 0.47, D / 2 + 0.03));
  }
  if (o.top === 'cardigan') {
    for (let i = 0; i < 3; i++) chest.add(mesh(cachedBtn(), mat('#f6ecd4', 0.35), W * 0.2, upH * (0.78 - i * 0.26), D / 2 + 0.08));
  }
  if (o.top === 'apron') {
    const apM = mat(o.apron ?? o.pantsColor, 0.7);
    chest.add(mesh(rb(W * 0.82, upH * 0.92, 0.1, 0.05), apM, 0, upH * 0.42, D / 2 + 0.02));
    for (const sx of [-1, 1]) chest.add(mesh(rb(0.12, upH * 0.5, 0.06, 0.02), apM, sx * W * 0.28, upH * 0.78, D / 2 + 0.03));
    chest.add(mesh(rb(W * 0.7, 0.22, 0.06, 0.02), apM, 0, upH * 0.18, D / 2 + 0.05));   // pocket
  }
  if (o.top === 'dress') {
    chest.add(mesh(rb(W * 0.9, 0.12, D * 0.9, 0.04), mat(o.shoe, 0.6), 0, upH * 0.02, 0));   // waist band
  }
  if (o.collar) chest.add(mesh(rb(W * 0.5, 0.16, 0.12, 0.04), mat(o.collar, 0.7), 0, upH + 0.0, D / 2 - 0.02));
  if (o.tie) {
    chest.add(mesh(rb(0.2, 0.24, 0.08, 0.02), mat(o.tie, 0.5), 0, upH * 0.85, D / 2 + 0.05));
    chest.add(mesh(rb(0.16, upH * 0.6, 0.05, 0.02), mat(o.tie, 0.5), 0, upH * 0.5, D / 2 + 0.04));
  }

  // ---- hips / bottom ----
  if (o.bottom === 'skirt' || o.top === 'dress') {
    const R = [] as {y: number; rx: number; rz: number}[];
    const sk = o.bottom === 'skirt' ? s.lowH + 0.9 : s.lowH + 0.8;
    for (let i = 0; i <= 8; i++) { const t = i / 8; R.push({y: -t * sk, rx: W / 2 + 0.03 + t * 0.16, rz: D / 2 + 0.04 + t * 0.16}); }
    R.unshift({y: 0, rx: 0, rz: 0});
    R.push({y: -sk - 0.01, rx: W / 2 + 0.17, rz: D / 2 + 0.18}, {y: -sk + 0.06, rx: W / 2 - 0.1, rz: D / 2 - 0.1});
    R.reverse();
    hips.add(mesh(loftSkirt(R), pantM, 0, 0.02, 0));
  } else {
    hips.add(mesh(rb(W * 0.98, s.lowH + 0.06, D * 0.96, 0.06), pantM, 0, s.lowH / 2 - 0.03, 0));
  }
  if (o.belt) {
    hips.add(mesh(rb(W * 1.0, 0.14, D * 0.98, 0.04), mat(o.belt, 0.4), 0, s.lowH - 0.02, 0));
    hips.add(mesh(rb(0.22, 0.14, 0.05, 0.02), mat('#c9a24e', 0.3), 0, s.lowH - 0.02, D * 0.49 + 0.02));
  }
  if (o.bottom === 'cargo') for (const sx of [-1, 1]) for (const t of b.thigh) {
    t.add(mesh(rb(0.3, 0.26, 0.08, 0.03), pantM, sx * (W / 2 - 0.02), -0.5, D * 0.42));
    t.add(mesh(rb(0.3, 0.06, 0.09, 0.02), mat(shade(o.pantsColor, -0.08), 0.8), sx * (W / 2 - 0.02), -0.42, D * 0.42));
  }

  // ---- logo ----
  if (o.logo && o.logo !== 'none') {
    const col = o.logoColor ?? '#ffffff';
    chest.add(decal('logo' + o.logo + (o.letter ?? '') + col, 0.6, 0.6, (g, w, h) => paintLogo(g, w, h, o, col),
      o.letter ? -W * 0.2 : 0, upH * 0.62, D / 2 + 0.07));
  }

  // ---- cane (right hand) ----
  if (o.cane) {
    const cm = mat(o.cane, 0.5);
    b.hand[1].add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 12), cm, 0, -0.85, 0.06));
    b.hand[1].add(mesh(new THREE.TorusGeometry(0.12, 0.045, 8, 18, Math.PI), cm, 0, -0.16, 0.06, 0, 0, 0));
  }
  // ---- backpack ----
  if (o.backpack) {
    const bp = fab(o.backpack, 'twill', 2, 0.02);
    chest.add(mesh(rb(W * 0.72, upH * 0.72, 0.3, 0.09), bp, 0, upH * 0.5, -D / 2 - 0.16));
    for (const sx of [-1, 1]) chest.add(mesh(rb(0.14, upH * 0.8, 0.06, 0.03), mat(shade(o.backpack, -0.12), 0.8), sx * W * 0.26, upH * 0.48, -D / 2 - 0.02));
  }

  // ---- limbs ----
  dressLimbs(b, {
    sleeve: slM, cuff: topM, cuffH: 0.14,
    pants: pantM, hem: pantM,
    shoe: fab(o.shoe, 'leather', 1, 0.008), sole: o.shoe2 ?? '#f2f2f2', shoeToe: o.shoe2,
    sleeveL: o.sleeveL,
    shortsL: o.bottom === 'shorts' ? 0.5 : undefined,
    shortsHem: o.bottom === 'shorts' ? pantM : undefined,
  });
}

/** head extras: glasses, flat cap, bun, ponytail, hair clip */
export function headExtras(h: HeadB, o: Outfit): void {
  const {head, hairM, s, Hh} = h;
  const hx = s.headW / 2, hd = s.headD / 2;
  if (o.glasses) {
    const gm = mat(o.glassesColor ?? '#1a1a1a', 0.35);
    for (const sx of [-1, 1]) {
      const g = o.glasses === 'round'
        ? new THREE.TorusGeometry(0.17, 0.025, 8, 20)
        : rb(0.34, 0.26, 0.05, 0.03);
      head.add(mesh(g, gm, sx * s.headW * 0.2, Hh * 0.62, hd + 0.01));
      if (o.glasses === 'rect') head.add(mesh(rb(0.3, 0.22, 0.02, 0.01), mat('#0e0e0e', 0.1), sx * s.headW * 0.2, Hh * 0.62, hd + 0.04));
    }
    head.add(mesh(rb(s.headW * 0.2, 0.03, 0.03, 0.01), gm, 0, Hh * 0.62, hd + 0.02));   // bridge
    for (const sx of [-1, 1]) head.add(mesh(rb(0.03, 0.03, hd * 0.9, 0.01), gm, sx * hx * 0.95, Hh * 0.62, hd * 0.4, 0, sx * 0.2, 0));  // temples
  }
  if (o.cap) {
    head.add(mesh(loftCap(o.cap), fab(o.cap, 'twill', 2, 0.02), 0, Hh * 0.78, 0, -0.12));
    head.add(mesh(rb(s.headW * 0.6, 0.06, 0.3, 0.02), fab(o.cap, 'twill', 2, 0.02), 0, Hh * 0.72, hd * 0.8, 0.12));
  }
  if (o.hairExtra === 'bun') {
    head.add(mesh(loftBun(), hairM, 0, Hh + 0.1, -hd * 0.3, -0.5));
    head.add(mesh(new THREE.TorusGeometry(0.2, 0.05, 8, 20), mat(o.extraColor ?? '#f0c24a', 0.4), 0, Hh + 0.02, -hd * 0.28, -0.5 - Math.PI / 2));
  }
  if (o.hairExtra === 'ponytail') {
    head.add(mesh(loftPonytail(), hairM, 0, Hh * 0.75, -hd * 0.75, 0.5));
    head.add(mesh(new THREE.TorusGeometry(0.11, 0.04, 8, 18), mat(o.extraColor ?? '#e2557a', 0.4), 0, Hh * 0.9, -hd * 0.6, 0));
  }
  if (o.hairExtra === 'spiky') {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + (i % 3) * 0.25, r = 0.16 + (i % 4) * 0.07;
      head.add(mesh(new THREE.ConeGeometry(0.09, 0.3 + (i % 3) * 0.1, 8), hairM,
        Math.sin(a) * r, Hh + 0.02 + (i % 2) * 0.05, Math.cos(a) * r * 0.8 - 0.02,
        Math.sin(a) * 0.8, 0, Math.cos(a) * 0.8));
    }
  }
  if (o.hairExtra === 'clip') {
    head.add(mesh(rb(0.16, 0.06, 0.05, 0.02), mat(o.extraColor ?? '#f26d9a', 0.35), -s.headW * 0.28, Hh * 0.7, hd * 0.85, 0.2, 0, 0.2));
  }
}

// ---------------------------------------------------------------- internals
const loftSkirt = (R: {y: number; rx: number; rz: number}[]) => loft(R, 3.2, 64);
const loftCap = (c: string) => { void c; return loft(capsRings(0.42, 0.4, 0.3, 0.06, 0.5, 8, 4).slice(2), 2.6, 64); };
const loftBun = () => loft(capsRings(0.3, 0.28, 0.42, 0.12, 0.18, 8, 4), 2.2, 40);
const loftPonytail = () => loft(capsRings(0.18, 0.16, 0.9, 0.16, 0.06, 8, 4), 2.2, 40);
const cachedBtn = () => { const g = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 14); g.rotateX(Math.PI / 2); return g; };
const shade = (hex: string, k: number) => { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return '#' + c.getHexString(); };

function paintLogo(g: CanvasRenderingContext2D, w: number, h: number, o: Outfit, col: string) {
  g.clearRect(0, 0, w, h); g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round';
  const cx = w / 2, cy = h / 2;
  if (o.logo === 'smiley') {
    g.beginPath(); g.arc(cx, cy, 40, 0, 7); g.fill();
    g.fillStyle = o.topColor; g.beginPath(); g.arc(cx - 14, cy - 12, 7, 0, 7); g.arc(cx + 14, cy - 12, 7, 0, 7); g.fill();
    g.strokeStyle = o.topColor; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy + 6, 22, 0.3, Math.PI - 0.3); g.stroke();
  } else if (o.logo === 'letter') {
    g.font = 'bold 84px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.letter ?? 'R', cx, cy + 4);
  } else if (o.logo === 'star') {
    g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 18 : 44; g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fill();
  } else if (o.logo === 'bow') {
    for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(cx + sx * 26, cy, 24, 16, sx * 0.3, 0, 7); g.fill(); }
    g.beginPath(); g.arc(cx, cy, 10, 0, 7); g.fillStyle = shade(col, -0.15); g.fill();
  } else if (o.logo === 'lightning') {
    g.beginPath(); g.moveTo(cx + 8, cy - 46); g.lineTo(cx - 20, cy + 4); g.lineTo(cx - 2, cy + 4); g.lineTo(cx - 8, cy + 46); g.lineTo(cx + 20, cy - 6); g.lineTo(cx + 2, cy - 6); g.closePath(); g.fill();
  } else {
    g.beginPath(); g.moveTo(cx, cy - 40); g.lineTo(cx + 38, cy); g.lineTo(cx, cy + 40); g.lineTo(cx - 38, cy); g.closePath(); g.fill();
  }
}
