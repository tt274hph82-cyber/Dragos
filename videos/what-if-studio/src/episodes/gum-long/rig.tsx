import React from 'react';
import { random, Easing } from 'remotion';

// Rig v2 for the toon silhouettes: a real skeleton (pelvis, spine, neck, head, shoulder-elbow-wrist, hip-knee-ankle)
// with two-bone IK legs whose feet stay planted on the ground, plus motion cycles (walk, sneak, run), bend, sit and
// stand-up with anticipation, overshoot and follow-through. Every limb gets its own rim outline so overlapping limbs
// read, the far limbs are a touch lighter, and the head lags the body. Side view, facing right (flip with `dir: -1`).
// Everything is a pure function of time (seconds).

export const INK = '#09090D', FAR = '#1A1A22';
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (x: number) => Easing.inOut(Easing.cubic)(clamp(x));
export const eout = (x: number) => Easing.out(Easing.cubic)(clamp(x));
export const backOut = (x: number, s = 1.7) => { x = clamp(x); return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
/** Damped spring settle from 0 to 1 with overshoot (k = time since start, seconds). */
export const settle = (k: number, f = 2.2, d = 5) => (k <= 0 ? 0 : 1 - Math.exp(-d * k) * Math.cos(f * Math.PI * 2 * k));

export const L = { thigh: 104, shin: 100, ankle: 16, torso: 128, neck: 16, head: 46, upper: 80, fore: 74 };
export const STAND_H = L.thigh + L.shin + L.ankle - 6; // pelvis height when standing (knees soft)

export type V = { x: number; y: number };
export type Pose = {
  px: number; py: number;           // pelvis offset from the root (x) and height above the floor
  lean: number;                     // spine angle (rad, + = forward)
  head: number;                     // head tilt relative to the spine (+ = nod down / forward)
  ar: [number, number]; al: [number, number];   // arms: shoulder angle from the torso (+ forward), elbow bend (+ forward)
  fr: V; fl: V;                     // feet (ankle) targets relative to the root, y = height above the floor
  tr: number; tl: number;           // foot angles (toe up / heel up)
};
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lv = (a: V, b: V, k: number): V => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) });
export const mix = (a: Pose, b: Pose, k: number): Pose => ({
  px: lerp(a.px, b.px, k), py: lerp(a.py, b.py, k), lean: lerp(a.lean, b.lean, k), head: lerp(a.head, b.head, k),
  ar: [lerp(a.ar[0], b.ar[0], k), lerp(a.ar[1], b.ar[1], k)], al: [lerp(a.al[0], b.al[0], k), lerp(a.al[1], b.al[1], k)],
  fr: lv(a.fr, b.fr, k), fl: lv(a.fl, b.fl, k), tr: lerp(a.tr, b.tr, k), tl: lerp(a.tl, b.tl, k),
});

// ------------------------------------------------------------------ poses and cycles
export const stand = (t: number, seed = 's'): Pose => {
  const br = Math.sin(t * 2.1 + random(seed) * 6);
  return { px: 0, py: STAND_H + br * 1.5, lean: 0.03 + br * 0.008, head: 0.02 - br * 0.01, ar: [0.08 + br * 0.02, 0.18], al: [0.02 - br * 0.02, 0.15], fr: { x: 14, y: 0 }, fl: { x: -12, y: 0 }, tr: 0, tl: 0 };
};
/** A gait cycle. dist = how far the root has travelled (px); D = feet travel per step; the stance foot stays put. */
const gait = (dist: number, o: { D: number; lift: number; bob: number; py: number; lean: number; arm: number; elbow: number; armFwd?: number; flight?: number; head?: number }): Pose => {
  const ph = dist / (2 * o.D);            // one cycle = two steps
  const foot = (p: number): [V, number] => {
    p = ((p % 1) + 1) % 1;
    if (p < 0.5) { const k = p / 0.5; return [{ x: o.D / 2 - o.D * k, y: 0 }, k > 0.8 ? (k - 0.8) * 2.2 : 0]; }      // stance: slides back under the body (world-fixed)
    const k = ease((p - 0.5) / 0.5);
    return [{ x: -o.D / 2 + o.D * k, y: o.lift * Math.sin(Math.PI * Math.min(1, ((p - 0.5) / 0.5) * 1.15)) }, k < 0.3 ? 0.5 - k : k > 0.85 ? -(k - 0.85) * 2 : 0];
  };
  const [fr, tr] = foot(ph), [fl, tl] = foot(ph + 0.5);
  const s = Math.sin(ph * Math.PI * 2), c2 = Math.cos(ph * Math.PI * 4);
  return {
    px: 0, py: o.py - o.bob * (0.5 + 0.5 * c2) + (o.flight ?? 0) * Math.max(0, -c2),
    lean: o.lean + 0.03 * c2, head: (o.head ?? 0) - 0.04 * c2 - o.lean * 0.6,
    ar: [(o.armFwd ?? 0) - o.arm * s, o.elbow + 0.25 * Math.max(0, -s)], al: [(o.armFwd ?? 0) + o.arm * s, o.elbow + 0.25 * Math.max(0, s)],
    fr, fl, tr, tl,
  };
};
export const walk = (dist: number) => gait(dist, { D: 74, lift: 22, bob: 7, py: STAND_H - 4, lean: 0.06, arm: 0.42, elbow: 0.35 });
export const sneak = (dist: number) => gait(dist, { D: 56, lift: 26, bob: 5, py: STAND_H - 46, lean: 0.38, arm: 0.12, elbow: 1.5, armFwd: 0.75, head: 0.1 });
export const run = (dist: number) => gait(dist, { D: 150, lift: 70, bob: 10, py: STAND_H - 18, lean: 0.3, arm: 0.95, elbow: 1.55, flight: 18 });
/** Bend down from the hips to pick something up at (reach px ahead); k 0..1. */
export const bend = (t: number, k: number, reach = 80): Pose => {
  const b = stand(t);
  const lean = 1.2 * k;
  return { ...b, px: -18 * k, py: STAND_H - 34 * k, lean, head: -0.55 * k, ar: [lean + 0.25 * k + (reach / 400) * k, 0.12], al: [lean * 0.85, 0.3], fr: { x: 26, y: 0 }, fl: { x: -24, y: 0 } };
};
/** Seated on a seat `seat` px high (pelvis back over it); k 0..1 from standing. Anticipation: leans forward on the way down. */
export const sitPose = (t: number, k: number, seat = 132): Pose => {
  const b = stand(t);
  const down = ease(k);
  const ant = Math.sin(Math.PI * clamp(k)) * 0.55;            // lean forward while lowering
  return { ...b, px: -38 * down, py: lerp(STAND_H, seat + 18, down), lean: lerp(0.03, -0.05, down) + ant, head: -ant * 0.5 + 0.04 * down,
    ar: [lerp(0.08, 0.5, down) + ant * 0.6, lerp(0.18, 0.9, down)], al: [lerp(0.02, 0.45, down) + ant * 0.6, lerp(0.15, 0.8, down)],
    fr: { x: lerp(14, 52, down), y: 0 }, fl: { x: lerp(-12, 34, down), y: 0 } };
};

// ------------------------------------------------------------------ drawing
const leg = (hip: V, foot: V, a: number, b: number): V => {   // two-bone IK, knee forward (+x)
  const dx = foot.x - hip.x, dy = foot.y - hip.y;
  const d = Math.min(Math.hypot(dx, dy), a + b - 0.5);
  const base = Math.atan2(dy, dx), cos = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const ang = base - Math.acos(cos);   // bend so the knee points forward
  return { x: hip.x + Math.cos(ang) * a, y: hip.y + Math.sin(ang) * a };
};
const dir = (theta: number): V => ({ x: Math.sin(theta), y: Math.cos(theta) });  // 0 = straight down, + = forward
const add = (p: V, d: V, l: number): V => ({ x: p.x + d.x * l, y: p.y + d.y * l });

// ------------------------------------------------------------------ the look (gum-long): costumes in black, colour on gear only
export type Face = 'neutral' | 'happy' | 'shock' | 'worried' | 'sly' | 'read' | 'angry' | 'sad' | 'grin' | 'talk' | 'chew' | 'sleep' | 'disgust';
export type Hat = 'none' | 'cap' | 'bowler' | 'top' | 'bicorne' | 'kepi' | 'brim' | 'straw' | 'helmet' | 'wreath' | 'turban' | 'feathers' | 'scarf' | 'bow' | 'band' | 'hood' | 'fur';
export type Hair = 'none' | 'short' | 'long' | 'bun' | 'pony' | 'curly' | 'braids' | 'wild';
export type Beard = 'none' | 'beard' | 'moustache' | 'sides' | 'goatee' | 'stubble' | 'white';
export type Wear = 'plain' | 'coat' | 'dress' | 'robe' | 'tunic' | 'apron' | 'lab' | 'uniform' | 'fur' | 'toga' | 'skirt';
export type Look = {
  face?: Face; look?: [number, number]; hat?: Hat; hair?: Hair; beard?: Beard; wear?: Wear; rim?: string; seed?: string;
  hold?: React.ReactNode; holdL?: React.ReactNode; blinkT?: number;
  medals?: boolean; sash?: string; epaulettes?: boolean; tie?: string; glasses?: boolean; peg?: boolean; hs?: number; gear?: string; badge?: string;
};
const GOLDG = '#E8B84A', FOLD = '#2E2E3A';

/** Draw a rigged silhouette. root = feet position on the floor (screen px), dir 1 = facing right, -1 = left. t in seconds. */
export const Rig: React.FC<{ x: number; floor: number; pose: Pose; s?: number; dir?: number; t: number; shadow?: boolean } & Look> = ({ x, floor, pose, s = 1, dir: facing = 1, t, shadow = true, ...o }) => {
  const rim = o.rim ?? '#FFC870';
  const hs = o.hs ?? 1;
  const P: V = { x: pose.px, y: -pose.py };
  const up = { x: Math.sin(pose.lean), y: -Math.cos(pose.lean) };
  const chest = add(P, up, L.torso), neck = add(chest, up, L.neck * 0.6);
  const ha = pose.lean + pose.head;
  const head = add(neck, { x: Math.sin(ha), y: -Math.cos(ha) }, L.head * 0.95 * hs);
  const sh = add(P, up, L.torso - 18);
  const arm = (a: [number, number], off: number) => {
    const s0 = { x: sh.x + off, y: sh.y };
    const th = -pose.lean + a[0];
    const el = add(s0, dir(th), L.upper), wr = add(el, dir(th + a[1]), L.fore);
    return { s0, el, wr, ang: th + a[1] };
  };
  const R = arm(pose.ar, 4), Lf = arm(pose.al, -6);
  const hipR = { x: P.x + 6, y: P.y }, hipL = { x: P.x - 6, y: P.y };
  const fR = { x: pose.fr.x, y: -pose.fr.y - L.ankle }, fL = { x: pose.fl.x, y: -pose.fl.y - L.ankle };
  const kR = leg(hipR, fR, L.thigh, L.shin), kL = leg(hipL, fL, L.thigh, L.shin);
  const limb = (pts: V[], w: number, c: string, key: string, r = rim) => {
    const d = `M ${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')}`;
    return <g key={key}><path d={d} stroke={r} strokeWidth={w + 6} strokeOpacity={0.9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
  };
  const foot = (a: V, ang: number, c: string, key: string) => (
    <g key={key} transform={`translate(${a.x} ${a.y + L.ankle - 8}) rotate(${(-Math.max(0, ang) * 32).toFixed(1)} 30 8)`}>
      <path d="M -12 -10 Q -16 6 -6 8 L 30 8 Q 36 6 32 -2 Q 22 -10 6 -12 Z" fill={c} stroke={rim} strokeWidth={3} />
    </g>
  );
  const hand = (w: V, ang: number, c: string, key: string, closed?: boolean) => (
    <g key={key} transform={`translate(${w.x} ${w.y}) rotate(${(-ang * 180) / Math.PI})`}>
      <ellipse cx={0} cy={8} rx={12} ry={14} fill={c} stroke={rim} strokeWidth={3} />
      {!closed ? [-7, -2, 3, 8].map((xx, i) => <path key={i} d={`M ${xx} 16 L ${xx * 1.1} ${28 + (i === 1 || i === 2 ? 4 : 0)}`} stroke={c} strokeWidth={5.5} strokeLinecap="round" />) : null}
    </g>
  );
  const nrm = { x: -up.y, y: up.x };
  const tq = (p: V, w: number, sgn: number) => ({ x: p.x + nrm.x * w * sgn, y: p.y + nrm.y * w * sgn });
  const belly = add(P, up, L.torso * 0.45);
  const torsoD = `M ${tq(P, 30, -1).x} ${tq(P, 30, -1).y} Q ${tq(belly, 40, -1).x} ${tq(belly, 40, -1).y} ${tq(chest, 30, -1).x} ${tq(chest, 30, -1).y} Q ${chest.x + up.x * 14} ${chest.y + up.y * 14} ${tq(chest, 30, 1).x} ${tq(chest, 30, 1).y} Q ${tq(belly, 36, 1).x} ${tq(belly, 36, 1).y} ${tq(P, 30, 1).x} ${tq(P, 30, 1).y} Q ${P.x - up.x * 16} ${P.y - up.y * 16} ${tq(P, 30, -1).x} ${tq(P, 30, -1).y} Z`;
  // clothes below the waist: a skirt / robe hangs from the pelvis and swings with the knees
  const wear = o.wear ?? 'plain';
  const skirtLen = wear === 'dress' || wear === 'robe' ? 190 : wear === 'toga' ? 170 : wear === 'tunic' || wear === 'fur' ? 110 : wear === 'skirt' ? 150 : wear === 'coat' || wear === 'lab' ? 120 : 0;
  const skirt = skirtLen ? (() => {
    const kx = (kR.x + kL.x) / 2, swing = clamp((kx - P.x) / 60, -1.2, 1.2);
    const bx = P.x + swing * 26, by = Math.min(0, P.y + skirtLen);
    const wB = wear === 'coat' || wear === 'lab' ? 40 : 58 + Math.abs(kR.x - kL.x) * 0.3;
    const front = wear === 'coat' || wear === 'lab' ? 0.35 : 1;  // coats open at the front: tails hang behind
    const d = `M ${P.x - 32} ${P.y - 6} L ${P.x + 32 * front} ${P.y - 6} Q ${bx + wB * front} ${(P.y + by) / 2} ${bx + wB * front + 6} ${by} L ${bx - wB - 10} ${by} Q ${bx - wB} ${(P.y + by) / 2} ${P.x - 32} ${P.y - 6} Z`;
    return <g><path d={d} fill={INK} stroke={rim} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${P.x + 4} ${P.y + 10} Q ${bx - 4} ${(P.y + by) / 2} ${bx - 8} ${by - 6}`} stroke={wear === 'lab' ? '#5A5A6A' : FOLD} strokeWidth={3} fill="none" />
      {wear === 'fur' ? Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${bx - wB + i * (wB * 2 / 5)} ${by} l 8 -16 l 8 16`} fill={INK} stroke={rim} strokeWidth={2} />) : null}</g>;
  })() : null;
  // face
  const per = 2.8 + random(`${o.seed}b`) * 2, bt = ((o.blinkT ?? t) + random(`${o.seed}o`) * per) % per;
  const face = o.face ?? 'neutral';
  const blink = face === 'read' ? 0.55 : face === 'sleep' ? 1 : bt < 0.12 ? Math.sin((bt / 0.12) * Math.PI) : 0;
  const wide = face === 'shock' ? 1.3 : 1;
  const lk = o.look ?? [0.6, 0];
  const eye = (ex: number, ey: number, r: number) => (
    <g>
      <ellipse cx={ex} cy={ey} rx={r * 0.85 * wide} ry={r * wide * (1 - blink * 0.92)} fill="#FFF" />
      {blink < 0.5 ? <circle cx={ex + lk[0] * r * 0.4} cy={ey + lk[1] * r * 0.4} r={r * (face === 'shock' ? 0.32 : 0.45)} fill={INK} /> : null}
    </g>
  );
  const brow = face === 'shock' ? -18 : face === 'worried' || face === 'sad' ? -12 : face === 'sly' || face === 'angry' ? -6 : -11;
  const browA = face === 'worried' || face === 'sad' ? -14 : face === 'sly' ? 16 : face === 'angry' ? 22 : face === 'shock' ? -6 : 0;
  const jaw = face === 'chew' ? 0.5 + 0.5 * Math.sin(t * 11) : face === 'talk' ? Math.abs(Math.sin(t * 13)) * (0.4 + 0.6 * Math.abs(Math.sin(t * 3.1))) : 0;
  const mouth = face === 'shock' ? <ellipse cx={26} cy={24} rx={7} ry={9} fill="#FFF" />
    : face === 'happy' ? <path d="M 14 20 Q 26 32 38 18" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" />
    : face === 'grin' ? <g><path d="M 12 18 Q 26 36 40 16 Z" fill="#FFF" /><path d="M 14 22 L 38 20 M 20 19 L 21 27 M 27 19 L 27 29 M 33 18 L 33 27" stroke={INK} strokeWidth={1.6} /></g>
    : face === 'sly' ? <path d="M 16 24 Q 28 28 38 18" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" />
    : face === 'angry' ? <path d="M 16 26 Q 27 20 38 25" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" />
    : face === 'sad' ? <path d="M 16 28 Q 27 20 38 27" stroke="#FFF" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    : face === 'disgust' ? <path d="M 16 25 L 22 21 L 28 26 L 34 21 L 39 24" stroke="#FFF" strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    : face === 'chew' || face === 'talk' ? <ellipse cx={27} cy={23 + jaw * 2} rx={9 - jaw * 2} ry={1.8 + jaw * 6} fill="#FFF" />
    : face === 'sleep' ? <path d="M 20 24 L 32 24" stroke="#FFF" strokeWidth={3} strokeLinecap="round" />
    : <path d="M 18 24 L 34 22" stroke="#FFF" strokeWidth={3.5} strokeLinecap="round" />;
  const hair = o.hair ?? 'none', beard = o.beard ?? 'none', hat = o.hat ?? 'none';
  const st = { stroke: rim, strokeWidth: 3 };
  const g = o.gear ?? GOLDG;
  const hairEl = hair === 'none' ? null
    : hair === 'short' ? <path d="M -40 -6 Q -44 -48 0 -50 Q 34 -50 40 -22 Q 20 -36 -6 -30 Q -30 -26 -40 -6 Z" fill={INK} {...st} />
    : hair === 'curly' ? <g>{[-30, -12, 6, 22, -38].map((xx, i) => <circle key={i} cx={xx} cy={-36 + (i === 4 ? 16 : 0)} r={16} fill={INK} {...st} />)}</g>
    : hair === 'wild' ? <path d="M -44 10 L -54 -10 L -40 -22 L -50 -44 L -24 -44 L -20 -64 L 2 -50 L 16 -66 L 22 -46 L 44 -48 L 36 -26 Z" fill={INK} {...st} />
    : hair === 'bun' ? <g><circle cx={-30} cy={-40} r={18} fill={INK} {...st} /><path d="M -40 -6 Q -44 -48 0 -50 Q 34 -50 40 -24 Q 10 -34 -40 -6 Z" fill={INK} {...st} /></g>
    : hair === 'pony' ? <g><path d="M -36 -26 Q -70 -10 -60 40 Q -50 10 -34 -6 Z" fill={INK} {...st} /><path d="M -40 -6 Q -44 -48 0 -50 Q 34 -50 40 -24 Q 10 -34 -40 -6 Z" fill={INK} {...st} /></g>
    : hair === 'braids' ? <g><path d="M -34 -10 Q -48 30 -40 76" stroke={rim} strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M -34 -10 Q -48 30 -40 76" stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M -40 -6 Q -44 -48 0 -50 Q 34 -50 40 -24 Q 10 -34 -40 -6 Z" fill={INK} {...st} /></g>
    : /* long */ <path d="M -40 -10 Q -44 -50 0 -50 Q 34 -50 40 -24 Q 6 -34 -20 -20 Q -30 30 -46 64 Q -60 20 -40 -10 Z" fill={INK} {...st} />;
  const beardEl = beard === 'none' ? null
    : beard === 'moustache' ? <path d="M 12 14 Q 26 8 40 14 Q 30 20 26 16 Q 22 20 12 14 Z" fill={INK} stroke="#3A3A48" strokeWidth={2} />
    : beard === 'stubble' ? <path d="M -10 10 Q 10 46 40 26" stroke="#2A2A36" strokeWidth={10} fill="none" opacity={0.8} />
    : beard === 'goatee' ? <path d="M 18 28 Q 26 50 34 28 Z" fill={INK} stroke={rim} strokeWidth={2} />
    : beard === 'sides' ? <path d="M -20 -4 Q -24 30 0 38 L 4 26 Q -8 20 -8 -4 Z" fill={INK} stroke="#3A3A48" strokeWidth={2} />
    : <path d="M -24 4 Q -26 54 14 60 Q 44 56 42 26 Q 30 34 14 30 Q -4 28 -10 4 Z" fill={beard === 'white' ? '#D8D4CC' : INK} stroke={beard === 'white' ? '#9A968E' : rim} strokeWidth={3} />;
  const hatEl = hat === 'none' ? null
    : hat === 'cap' ? <g><path d="M -40 -14 Q -36 -52 4 -50 Q 36 -46 40 -18 Z" fill="#26262E" {...st} /><path d="M 30 -20 L 66 -16 L 64 -10 L 28 -12 Z" fill="#26262E" /></g>
    : hat === 'bowler' ? <g><ellipse cx={0} cy={-26} rx={56} ry={9} fill="#14141A" {...st} /><path d="M -32 -28 Q -32 -74 0 -74 Q 32 -74 32 -28 Z" fill="#14141A" {...st} /><rect x={-32} y={-38} width={64} height={8} fill="#5A1E22" /></g>
    : hat === 'top' ? <g><ellipse cx={0} cy={-28} rx={54} ry={8} fill="#14141A" {...st} /><rect x={-30} y={-104} width={60} height={78} rx={4} fill="#14141A" {...st} /><rect x={-30} y={-42} width={60} height={10} fill={o.badge ?? '#5A1E22'} /></g>
    : hat === 'bicorne' ? <g><path d="M -78 -24 Q -40 -36 0 -86 Q 40 -36 78 -24 Q 0 -40 -78 -24 Z" fill="#14141A" {...st} /><circle cx={4} cy={-52} r={9} fill={o.badge ?? '#C83A3A'} /><path d="M -64 -26 Q 0 -44 64 -26" stroke={g} strokeWidth={4} fill="none" /></g>
    : hat === 'kepi' ? <g><path d="M -34 -20 L -30 -74 L 30 -70 L 36 -20 Z" fill="#14141A" {...st} /><path d="M 30 -22 L 66 -16 L 34 -12 Z" fill="#14141A" {...st} /><rect x={-34} y={-34} width={70} height={6} fill={o.badge ?? '#3A5A9A'} /></g>
    : hat === 'brim' ? <g><ellipse cx={0} cy={-26} rx={74} ry={11} fill="#14141A" {...st} /><path d="M -36 -28 Q -36 -78 0 -78 Q 36 -78 36 -28 Z" fill="#14141A" {...st} /><rect x={-36} y={-40} width={72} height={8} fill={o.badge ?? '#4A3A2A'} /></g>
    : hat === 'straw' ? <g><ellipse cx={0} cy={-26} rx={84} ry={13} fill="#C8A060" stroke="#7A5A2A" strokeWidth={3} /><path d="M -34 -28 Q -32 -70 0 -72 Q 32 -70 34 -28 Z" fill="#C8A060" stroke="#7A5A2A" strokeWidth={3} />{[-60, -30, 30, 60].map((xx) => <line key={xx} x1={xx} y1={-30} x2={xx * 1.1} y2={-20} stroke="#8A6A3A" strokeWidth={2} />)}<rect x={-34} y={-40} width={68} height={7} fill={o.badge ?? '#8A2A2A'} /></g>
    : hat === 'helmet' ? <g><path d="M -52 -10 Q -50 -78 4 -78 Q 54 -74 54 -10 Q 0 -22 -52 -10 Z" fill="#4A5A3A" stroke={rim} strokeWidth={3} /><path d="M -52 -10 Q 0 -22 54 -10" stroke="#2A3220" strokeWidth={5} fill="none" /><path d="M -30 -60 Q 0 -72 30 -60" stroke="#6A7A5A" strokeWidth={3} fill="none" /></g>
    : hat === 'wreath' ? <g>{Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.95 + i * 0.13); return <ellipse key={i} cx={Math.cos(a) * 42} cy={-14 + Math.sin(a) * 34} rx={11} ry={5} transform={`rotate(${(a * 180) / Math.PI + 60} ${Math.cos(a) * 42} ${-14 + Math.sin(a) * 34})`} fill={g} stroke="#8A6A1A" strokeWidth={1.5} />; })}</g>
    : hat === 'turban' ? <g><path d="M -44 -14 Q -50 -76 0 -80 Q 50 -76 44 -14 Q 0 -30 -44 -14 Z" fill="#EDE6D6" stroke="#9A9484" strokeWidth={3} />{[-50, -36, -22].map((yy) => <path key={yy} d={`M -44 ${yy + 18} Q 0 ${yy - 6} 44 ${yy + 18}`} stroke="#B8B0A0" strokeWidth={3} fill="none" />)}<circle cx={6} cy={-56} r={9} fill="#C83A5A" stroke={g} strokeWidth={3} /><path d="M 6 -64 Q 0 -100 -14 -110" stroke="#F4EEDC" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
    : hat === 'feathers' ? <g><rect x={-42} y={-34} width={84} height={14} rx={6} fill={g} stroke="#8A6A1A" strokeWidth={2} />{[['#2AA878', -30], ['#E84A3A', -14], ['#2A8AD8', 2], ['#E8B84A', 18], ['#2AA878', 32]].map(([c, xx], i) => <path key={i} d={`M ${xx} -34 Q ${(xx as number) - 10} -90 ${(xx as number) - 24 + i * 6} -${120 - Math.abs(i - 2) * 14}`} stroke={c as string} strokeWidth={12} fill="none" strokeLinecap="round" />)}</g>
    : hat === 'scarf' ? <path d="M -46 10 Q -54 -56 0 -58 Q 46 -56 46 -14 Q 30 -36 0 -36 Q -26 -34 -30 0 Q -30 40 -56 70 Q -64 30 -46 10 Z" fill="#1E1E28" {...st} />
    : hat === 'bow' ? <g><path d="M -36 -40 L -60 -60 L -58 -24 Z M -36 -40 L -12 -62 L -16 -26 Z" fill={o.badge ?? '#E85A8A'} stroke={INK} strokeWidth={2} /><circle cx={-36} cy={-40} r={7} fill={o.badge ?? '#E85A8A'} /></g>
    : hat === 'band' ? <g><rect x={-42} y={-30} width={84} height={10} rx={5} fill={o.badge ?? '#C83A3A'} transform="rotate(-6)" /></g>
    : hat === 'hood' ? <path d="M -50 30 Q -60 -64 4 -66 Q 54 -62 50 -6 Q 40 -40 4 -42 Q -30 -40 -32 10 Q -34 40 -50 30 Z" fill="#14141A" {...st} />
    : /* fur */ <path d="M -46 -10 Q -50 -70 0 -70 Q 48 -70 46 -14 L 40 -6 L 30 -16 L 20 -4 L 8 -16 L -6 -4 L -18 -16 L -30 -4 Z" fill={INK} {...st} />;
  const gearBits = (
    <g>
      {o.sash ? <path d={`M ${tq(chest, 26, -1).x} ${tq(chest, 26, -1).y} L ${tq(P, 28, 1).x} ${tq(P, 28, 1).y + 4}`} stroke={o.sash} strokeWidth={14} strokeLinecap="round" opacity={0.95} /> : null}
      {o.tie ? <path d={`M ${tq(chest, 14, 1).x} ${tq(chest, 14, 1).y + 4} l 6 40 l -8 12 l -8 -12 Z`} fill={o.tie} transform="translate(4 0)" /> : null}
      {o.medals ? [0, 1, 2].map((i) => { const p = add(tq(chest, 16, 1), up, -22 - i * 3); return <g key={i}><rect x={p.x - 8 + i * 9} y={p.y - 14} width={6} height={12} fill={['#C83A3A', '#3A6AC8', '#3AA85A'][i]} /><circle cx={p.x - 5 + i * 9} cy={p.y + 2} r={6} fill={g} stroke="#8A6A1A" strokeWidth={1.5} /></g>; }) : null}
      {o.epaulettes ? <g>{[sh].map((q, i) => <g key={i}><ellipse cx={q.x + 4} cy={q.y - 2} rx={26} ry={9} fill={g} stroke="#8A6A1A" strokeWidth={2} transform={`rotate(${(pose.lean * 180) / Math.PI} ${q.x} ${q.y})`} />{[-14, -6, 2, 10, 18].map((xx) => <line key={xx} x1={q.x + xx} y1={q.y + 4} x2={q.x + xx} y2={q.y + 18} stroke={g} strokeWidth={2.5} />)}</g>)}</g> : null}
      {wear === 'apron' ? <path d={`M ${tq(chest, 6, 1).x} ${tq(chest, 6, 1).y + 10} L ${tq(P, 26, 1).x + 4} ${tq(P, 26, 1).y + 70} L ${tq(P, 4, -1).x} ${tq(P, 4, -1).y + 74} Z`} fill="#D8D0BC" stroke="#8A8470" strokeWidth={2} opacity={0.92} /> : null}
      {wear === 'uniform' ? <g>{[0, 1, 2, 3].map((i) => { const p = add(tq(chest, 18, 1), up, -16 - i * 24); return <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={g} />; })}<path d={`M ${tq(P, 30, -1).x} ${tq(P, 30, -1).y - 6} L ${tq(P, 30, 1).x} ${tq(P, 30, 1).y - 6}`} stroke={o.sash ? g : '#6A5A3A'} strokeWidth={6} /></g> : null}
      {wear === 'toga' ? <path d={`M ${tq(chest, 28, -1).x} ${tq(chest, 28, -1).y} Q ${belly.x} ${belly.y} ${tq(P, 30, 1).x} ${tq(P, 30, 1).y}`} stroke={FOLD} strokeWidth={5} fill="none" /> : null}
    </g>
  );
  const peg = o.peg;
  return (
    <g transform={`translate(${x} ${floor}) scale(${s * facing} ${s})`}>
      {shadow ? <ellipse cx={P.x * 0.5} cy={2} rx={70} ry={11} fill="#000" opacity={0.35} /> : null}
      {/* far side */}
      {limb([Lf.s0, Lf.el, Lf.wr], 24, FAR, 'al')}
      {hand(Lf.wr, Lf.ang, FAR, 'hl', !!o.holdL)}
      {o.holdL ? <g transform={`translate(${Lf.wr.x} ${Lf.wr.y + 20})`}>{o.holdL}</g> : null}
      {limb([hipL, kL, fL], 34, FAR, 'll')}
      {foot(fL, pose.tl, FAR, 'fl')}
      {/* body */}
      {skirtLen && (wear === 'coat' || wear === 'lab') ? skirt : null}
      <path d={torsoD} fill={INK} stroke={rim} strokeWidth={4} />
      <path d={`M ${tq(chest, 18, 1).x} ${tq(chest, 18, 1).y} Q ${belly.x + nrm.x * 6} ${belly.y + nrm.y * 6} ${tq(P, 22, 1).x} ${tq(P, 22, 1).y}`} stroke={FOLD} strokeWidth={3} fill="none" />
      {peg ? <g>{limb([hipR, kR], 36, INK, 'lr')}<path d={`M ${kR.x} ${kR.y} L ${fR.x + 4} ${fR.y + L.ankle}`} stroke="#7A5232" strokeWidth={13} strokeLinecap="round" /><path d={`M ${kR.x - 9} ${kR.y + 4} l 18 0`} stroke="#4A3220" strokeWidth={6} /></g>
        : <g>{limb([hipR, kR, fR], 36, INK, 'lr')}{foot(fR, pose.tr, INK, 'fr')}</g>}
      {skirtLen && !(wear === 'coat' || wear === 'lab') ? skirt : null}
      {gearBits}
      {limb([neck, add(neck, up, 10)], 26, INK, 'nk')}
      <g transform={`translate(${head.x} ${head.y}) rotate(${(ha * 180) / Math.PI * 0.6}) scale(${hs})`}>
        {hair === 'long' || hair === 'pony' || hair === 'braids' ? hairEl : null}
        <ellipse cx={0} cy={0} rx={L.head * 0.86} ry={L.head} fill={INK} stroke={rim} strokeWidth={4} />
        <ellipse cx={-14} cy={4} rx={9} ry={12} fill={INK} stroke={FOLD} strokeWidth={2} />
        {hair !== 'long' && hair !== 'pony' && hair !== 'braids' ? hairEl : null}
        {beardEl}
        {eye(16, -6, 13)}{eye(34, -4, 10)}
        {o.glasses ? <g fill="none" stroke="#C8C4B8" strokeWidth={2.5}><circle cx={16} cy={-6} r={14} /><circle cx={35} cy={-4} r={11} /><path d="M 2 -8 L -20 -10" /></g> : null}
        <path d={`M 6 ${brow - 8} l 20 ${browA * 0.4}`} stroke="#FFF" strokeWidth={4} strokeLinecap="round" opacity={0.9} />
        {beard === 'moustache' || beard === 'beard' || beard === 'white' ? <g transform="translate(0 6)">{mouth}</g> : mouth}
        {hatEl}
      </g>
      {limb([R.s0, R.el, R.wr], 26, INK, 'ar')}
      {hand(R.wr, R.ang, INK, 'hr', !!o.hold)}
      {o.hold ? <g transform={`translate(${R.wr.x} ${R.wr.y + 22})`}>{o.hold}</g> : null}
    </g>
  );
};
