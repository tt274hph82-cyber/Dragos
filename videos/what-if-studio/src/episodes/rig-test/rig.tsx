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

type Look = { face?: 'neutral' | 'happy' | 'shock' | 'worried' | 'sly' | 'read' | 'sad' | 'angry' | 'scared'; look?: [number, number]; hat?: 'none' | 'cap' | 'bowler' | 'top' | 'brim' | 'hood' | 'horns' | 'mitre'; rim?: string; seed?: string; hold?: React.ReactNode; holdL?: React.ReactNode; blinkT?: number;
  /** Muscles: tapered limbs with thigh, calf, biceps and forearm bulges that swell as the joints bend and the foot takes weight. */
  muscle?: boolean;
  /** Clothes that move with the skeleton: a skirt whose hem follows the knees, coat tails, a short tunic. */
  kind?: 'none' | 'dress' | 'coat' | 'tunic' | 'fur';
  /** Hair that hangs by gravity and lags the head. */
  hair?: 'none' | 'long' | 'short' | 'bun' | 'beard';
  /** Detail colours: trim (sash, embroidery), iris. `veil` (with hat 'hood') trails a long veil behind. */
  accent?: string; iris?: string; veil?: boolean };

const FOLD = '#2E2E3A', FOLD2 = '#44445A';
/** A tapered limb segment a→b: widths w0 at a and w1 at b, a front bulge wf and back bulge wb (half-widths) at 38 %. */
const seg = (a: V, b: V, w0: number, wf: number, wb: number, w1: number) => {
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, n = { x: -dy / l, y: dx / l };
  const m = { x: a.x + dx * 0.38, y: a.y + dy * 0.38 };
  const at = (p: V, w: number) => ({ x: p.x + n.x * w, y: p.y + n.y * w });
  const f = (p: V) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  const ctrl = (w: number, ws: number, we: number) => { const bm = at(m, w), s0 = at(a, ws), e0 = at(b, we); return { x: 2 * bm.x - (s0.x + e0.x) / 2, y: 2 * bm.y - (s0.y + e0.y) / 2 }; };
  return `M ${f(at(a, w0))} Q ${f(ctrl(wb, w0, w1))} ${f(at(b, w1))} L ${f(at(b, -w1))} Q ${f(ctrl(-wf, -w0, -w1))} ${f(at(a, -w0))} Z`;
};
const bendOf = (a: V, b: V, c: V) => { const u = { x: b.x - a.x, y: b.y - a.y }, v = { x: c.x - b.x, y: c.y - b.y }; const d = (u.x * v.x + u.y * v.y) / ((Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y)) || 1); return Math.acos(clamp(d, -1, 1)); };

/** Draw a rigged silhouette. root = feet position on the floor (screen px), dir 1 = facing right, -1 = left. */
export const Rig: React.FC<{ x: number; floor: number; pose: Pose; s?: number; dir?: number; t: number } & Look> = ({ x, floor, pose, s = 1, dir: facing = 1, t, ...o }) => {
  const rim = o.rim ?? '#FFC870';
  const P: V = { x: pose.px, y: -pose.py };
  const up = { x: Math.sin(pose.lean), y: -Math.cos(pose.lean) };
  const chest = add(P, up, L.torso), neck = add(chest, up, L.neck * 0.6);
  const ha = pose.lean + pose.head;
  const head = add(neck, { x: Math.sin(ha), y: -Math.cos(ha) }, L.head * 0.95);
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
  const limb = (pts: V[], w: number, c: string, key: string) => {
    const d = `M ${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')}`;
    return <g key={key}><path d={d} stroke={rim} strokeWidth={w + 6} strokeOpacity={0.9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
  };
  const legM = (hip: V, knee: V, ank: V, c: string, load: number, key: string) => {
    const k = bendOf(hip, knee, ank);
    const th = seg(hip, knee, 21, 22 + 5 * k, 19, 14), sn = seg(knee, ank, 14, 11, 15 + 5 * load + 2 * k, 8);
    return <g key={key}>
      <path d={th} fill={rim} stroke={rim} strokeWidth={6} strokeLinejoin="round" /><path d={sn} fill={rim} stroke={rim} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={knee.x} cy={knee.y} r={17} fill={rim} />
      <path d={th} fill={c} /><path d={sn} fill={c} /><circle cx={knee.x} cy={knee.y} r={14} fill={c} />
      <path d={`M ${lerp(hip.x, knee.x, 0.25) + 10} ${lerp(hip.y, knee.y, 0.25)} Q ${lerp(hip.x, knee.x, 0.6) + 18 + 4 * k} ${lerp(hip.y, knee.y, 0.6)} ${knee.x + 8} ${knee.y - 10}`} stroke={FOLD} strokeWidth={3} fill="none" />
      <path d={`M ${knee.x - 8} ${knee.y + 14} Q ${lerp(knee.x, ank.x, 0.35) - 16 - 4 * load} ${lerp(knee.y, ank.y, 0.35)} ${lerp(knee.x, ank.x, 0.7) - 4} ${lerp(knee.y, ank.y, 0.7)}`} stroke={FOLD} strokeWidth={3} fill="none" />
    </g>;
  };
  const armM = (a: { s0: V; el: V; wr: V }, c: string, key: string) => {
    const k = bendOf(a.s0, a.el, a.wr);
    const up = seg(a.s0, a.el, 14, 12 + 6 * k, 13, 10), lo = seg(a.el, a.wr, 11, 11 + 2 * k, 10, 7);
    return <g key={key}>
      <path d={up} fill={rim} stroke={rim} strokeWidth={6} strokeLinejoin="round" /><path d={lo} fill={rim} stroke={rim} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={a.s0.x} cy={a.s0.y} r={17} fill={rim} /><circle cx={a.el.x} cy={a.el.y} r={13} fill={rim} />
      <path d={up} fill={c} /><path d={lo} fill={c} /><circle cx={a.s0.x} cy={a.s0.y} r={14} fill={c} /><circle cx={a.el.x} cy={a.el.y} r={10} fill={c} />
      {k > 0.5 ? <path d={`M ${lerp(a.s0.x, a.el.x, 0.3) + 6} ${lerp(a.s0.y, a.el.y, 0.3)} q 8 14 2 28`} stroke={FOLD} strokeWidth={3} fill="none" /> : null}
    </g>;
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
  // torso: a tapered shape between the pelvis and the chest
  const nrm = { x: -up.y, y: up.x };
  const tq = (p: V, w: number, sgn: number) => ({ x: p.x + nrm.x * w * sgn, y: p.y + nrm.y * w * sgn });
  const belly = add(P, up, L.torso * 0.45);
  const torsoD = `M ${tq(P, 30, -1).x} ${tq(P, 30, -1).y} Q ${tq(belly, 40, -1).x} ${tq(belly, 40, -1).y} ${tq(chest, 30, -1).x} ${tq(chest, 30, -1).y} Q ${chest.x + up.x * 14} ${chest.y + up.y * 14} ${tq(chest, 30, 1).x} ${tq(chest, 30, 1).y} Q ${tq(belly, 36, 1).x} ${tq(belly, 36, 1).y} ${tq(P, 30, 1).x} ${tq(P, 30, 1).y} Q ${P.x - up.x * 16} ${P.y - up.y * 16} ${tq(P, 30, -1).x} ${tq(P, 30, -1).y} Z`;
  // face
  const per = 2.8 + random(`${o.seed}b`) * 2, bt = ((o.blinkT ?? t) + random(`${o.seed}o`) * per) % per;
  const blink = o.face === 'read' ? 0.55 : bt < 0.12 ? Math.sin((bt / 0.12) * Math.PI) : 0;
  const wide = o.face === 'shock' || o.face === 'scared' ? 1.3 : 1;
  const lk = o.look ?? [0.6, 0];
  const eye = (ex: number, ey: number, r: number) => (
    <g>
      <ellipse cx={ex} cy={ey} rx={r * 0.85 * wide} ry={r * wide * (1 - blink * 0.92)} fill="#FFF" />
      {blink < 0.5 && o.iris ? <circle cx={ex + lk[0] * r * 0.32} cy={ey + lk[1] * r * 0.32} r={r * 0.6} fill={o.iris} /> : null}
      {blink < 0.5 ? <circle cx={ex + lk[0] * r * 0.4} cy={ey + lk[1] * r * 0.4} r={r * (o.face === 'shock' || o.face === 'scared' ? 0.28 : o.iris ? 0.3 : 0.45)} fill={INK} /> : null}
      {blink < 0.5 && o.iris ? <circle cx={ex + lk[0] * r * 0.4 - r * 0.2} cy={ey + lk[1] * r * 0.4 - r * 0.25} r={r * 0.14} fill="#FFF" /> : null}
    </g>
  );
  const brow = o.face === 'shock' || o.face === 'scared' ? -18 : o.face === 'worried' || o.face === 'sad' ? -12 : o.face === 'sly' ? -6 : o.face === 'angry' ? -8 : -11;
  const browA = o.face === 'worried' || o.face === 'sad' || o.face === 'scared' ? -14 : o.face === 'sly' ? 16 : o.face === 'angry' ? 22 : o.face === 'shock' ? -6 : 0;
  const acc = o.accent ?? rim;
  const sway = Math.sin(t * 2.4 + random(`${o.seed}h`) * 6);
  // clothes: the hem follows the knees with a little lag
  const waist = add(P, up, 26);
  const clothes = (() => {
    if (!o.kind || o.kind === 'none') return null;
    const kx = (kR.x + kL.x) / 2, spread = Math.abs(kR.x - kL.x) + Math.abs(fR.x - fL.x) * 0.3;
    if (o.kind === 'dress') {
      const hy = -34, hx = kx * 0.55 + P.x * 0.2 - sway * 4, hw = 58 + spread * 0.45;
      const wl = tq(waist, 31, -1), wr = tq(waist, 31, 1);
      const sc = Array.from({ length: 6 }, (_, i) => { const x0 = hx - hw + (i + 1) * (hw * 2 / 6); return `Q ${(x0 - hw / 6).toFixed(1)} ${(hy + 10 + Math.sin(t * 3 + i) * 3).toFixed(1)} ${x0.toFixed(1)} ${hy}`; }).join(' ');
      const d = `M ${wl.x} ${wl.y} Q ${hx - hw * 0.7} ${P.y + 60} ${hx - hw} ${hy} ${sc} Q ${hx + hw * 0.75} ${P.y + 60} ${wr.x} ${wr.y} Z`;
      return <g>
        <path d={d} fill={INK} stroke={rim} strokeWidth={4} strokeLinejoin="round" />
        {[-0.5, 0, 0.5].map((k) => <path key={k} d={`M ${waist.x + k * 20} ${waist.y + 10} Q ${hx + k * hw * 0.6 + sway * 3} ${(waist.y + hy) / 2} ${hx + k * hw * 0.9} ${hy - 6}`} stroke={FOLD} strokeWidth={3} fill="none" />)}
        <path d={`M ${hx - hw + 6} ${hy - 12} L ${hx + hw - 6} ${hy - 12}`} stroke={acc} strokeWidth={4} strokeDasharray="4 10" opacity={0.85} />
        <path d={`M ${wl.x} ${wl.y} L ${wr.x} ${wr.y}`} stroke={acc} strokeWidth={12} strokeLinecap="round" />
        <path d={`M ${waist.x - 18} ${waist.y + 2} q -16 30 -8 52 M ${waist.x - 18} ${waist.y + 2} q -4 34 8 48`} stroke={acc} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>;
    }
    if (o.kind === 'fur') {
      // a shaggy pelt from the shoulders to mid-shin: jagged sides and hem that swing with the knees
      const hy = -70, hx = kx * 0.5 + P.x * 0.3 - sway * 5, hw = 54 + spread * 0.4;
      const top = add(P, up, L.torso + 4);
      const side = (sg: number) => Array.from({ length: 7 }, (_, i) => { const k = i / 6, c = { x: lerp(top.x, hx, k), y: lerp(top.y, hy, k) }, w = lerp(36, hw, k) + (i % 2 ? 14 : 0); return `${(c.x + nrm.x * w * sg).toFixed(1)} ${(c.y + nrm.y * w * sg).toFixed(1)}`; });
      const hem = Array.from({ length: 9 }, (_, i) => `${(hx - hw + (i / 8) * hw * 2).toFixed(1)} ${(hy + (i % 2 ? 24 : 0) + Math.sin(t * 3 + i) * 3).toFixed(1)}`);
      const d = `M ${side(-1).join(' L ')} L ${hem.join(' L ')} L ${side(1).reverse().join(' L ')} Z`;
      return <g>
        <path d={d} fill={INK} stroke={rim} strokeWidth={4} strokeLinejoin="round" />
        {Array.from({ length: 14 }, (_, i) => { const k = 0.1 + (i / 14) * 0.85, c = { x: lerp(top.x, hx, k) + (random(`${o.seed}f${i}`) - 0.5) * 60, y: lerp(top.y, hy, k) }; return <path key={i} d={`M ${c.x} ${c.y} q ${-6 - sway * 3} 16 ${-2} 30`} stroke={FOLD2} strokeWidth={3} fill="none" />; })}
      </g>;
    }
    if (o.kind === 'coat') {
      const tail = { x: P.x - 44 - sway * 6 - spread * 0.2, y: P.y + 96 };
      return <g>
        <path d={`M ${tq(P, 32, -1).x} ${tq(P, 32, -1).y - 10} L ${tail.x} ${tail.y} L ${P.x - 4} ${P.y + 70} L ${P.x + 26} ${P.y + 60} L ${tq(P, 32, 1).x} ${tq(P, 32, 1).y - 10} Z`} fill={INK} stroke={rim} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M ${P.x - 4} ${P.y + 66} L ${P.x - 10} ${P.y - 10}`} stroke={FOLD} strokeWidth={3} />
        <path d={`M ${chest.x + 10} ${chest.y + 10} L ${belly.x + 14} ${belly.y} M ${chest.x + 22} ${chest.y + 14} L ${chest.x + 4} ${chest.y + 46}`} stroke={FOLD2} strokeWidth={4} fill="none" />
        <path d={`M ${belly.x + 10} ${belly.y - 6} q 14 14 26 0`} stroke="#C9A23A" strokeWidth={3} fill="none" />
      </g>;
    }
    return <g>
      <path d={`M ${tq(P, 32, -1).x} ${tq(P, 32, -1).y - 20} L ${P.x - 40 - spread * 0.15} ${P.y + 46} Q ${P.x} ${P.y + 56} ${P.x + 40 + spread * 0.15} ${P.y + 46} L ${tq(P, 32, 1).x} ${tq(P, 32, 1).y - 20} Z`} fill={INK} stroke={rim} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${tq(P, 33, -1).x} ${tq(P, 33, -1).y - 16} L ${tq(P, 33, 1).x} ${tq(P, 33, 1).y - 16}`} stroke="#3A2A1A" strokeWidth={10} />
      <rect x={P.x + 8} y={P.y - 24} width={14} height={14} rx={2} fill="none" stroke="#C9A23A" strokeWidth={3} />
    </g>;
  })();
  // long hair / veil: hangs from the back of the head by gravity, lags and flutters
  const hairBack = (() => {
    const hb = { x: head.x - 30, y: head.y - 30 };
    if (o.veil) {
      const tip = { x: P.x - 90 - sway * 14, y: P.y + 110 };
      return <g>
        <path d={`M ${hb.x + 20} ${hb.y - 12} Q ${head.x - 110 - sway * 8} ${head.y + 80} ${tip.x} ${tip.y} Q ${tip.x + 30} ${tip.y + 12 + sway * 6} ${P.x - 30} ${P.y + 60} Q ${head.x - 30} ${head.y + 90} ${head.x - 6} ${head.y + 30} Z`} fill={INK} stroke={rim} strokeWidth={4} strokeLinejoin="round" />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${head.x - 20 - k * 12} ${head.y + 10} Q ${head.x - 60 - k * 16 - sway * 6} ${head.y + 90} ${tip.x + 30 + k * 18} ${tip.y - 6}`} stroke={FOLD2} strokeWidth={3} fill="none" />)}
        <path d={`M ${tip.x} ${tip.y} Q ${tip.x + 30} ${tip.y + 12 + sway * 6} ${P.x - 30} ${P.y + 60}`} stroke={acc} strokeWidth={4} strokeDasharray="3 8" fill="none" />
      </g>;
    }
    const tip = { x: head.x - 46 - sway * 6, y: head.y + 116 };
    return <g>
      <path d={`M ${hb.x + 34} ${hb.y - 12} Q ${head.x - 70} ${head.y} ${tip.x} ${tip.y} Q ${tip.x + 18} ${tip.y + 6} ${head.x - 14} ${head.y + 96} Q ${head.x - 20} ${head.y + 40} ${head.x} ${head.y + 20} Z`} fill={INK} stroke={rim} strokeWidth={4} strokeLinejoin="round" />
      {[0, 1].map((k) => <path key={k} d={`M ${head.x - 20 - k * 12} ${head.y - 20} Q ${head.x - 52 - k * 10} ${head.y + 40} ${tip.x + 10 + k * 8} ${tip.y - 4}`} stroke={FOLD2} strokeWidth={3} fill="none" />)}
    </g>;
  })();
  return (
    <g transform={`translate(${x} ${floor}) scale(${s * facing} ${s})`}>
      <ellipse cx={P.x * 0.5} cy={2} rx={70} ry={11} fill="#000" opacity={0.35} />
      {/* far side */}
      {o.veil || o.hair === 'long' ? hairBack : null}
      {o.muscle ? armM(Lf, FAR, 'al') : limb([Lf.s0, Lf.el, Lf.wr], 24, FAR, 'al')}
      {hand(Lf.wr, Lf.ang, FAR, 'hl', !!o.holdL)}
      {o.holdL ? <g transform={`translate(${Lf.wr.x} ${Lf.wr.y + 20})`}>{o.holdL}</g> : null}
      {o.muscle ? legM(hipL, kL, fL, FAR, pose.fl.y < 2 ? 1 : 0.3, 'll') : limb([hipL, kL, fL], 34, FAR, 'll')}
      {foot(fL, pose.tl, FAR, 'fl')}
      {/* body */}
      <path d={torsoD} fill={INK} stroke={rim} strokeWidth={4} />
      <path d={`M ${tq(chest, 18, 1).x} ${tq(chest, 18, 1).y} Q ${belly.x + nrm.x * 6} ${belly.y + nrm.y * 6} ${tq(P, 22, 1).x} ${tq(P, 22, 1).y}`} stroke="#2E2E3A" strokeWidth={3} fill="none" />
      {o.muscle ? legM(hipR, kR, fR, INK, pose.fr.y < 2 ? 1 : 0.3, 'lr') : limb([hipR, kR, fR], 36, INK, 'lr')}
      {foot(fR, pose.tr, INK, 'fr')}
      {clothes}
      {limb([neck, add(neck, up, 10)], 26, INK, 'nk')}
      <g transform={`translate(${head.x} ${head.y}) rotate(${(ha * 180) / Math.PI * 0.6})`}>
        {o.iris ? <ellipse cx={40} cy={8} rx={8} ry={7} fill={INK} stroke={rim} strokeWidth={3} /> : null}
        <ellipse cx={0} cy={0} rx={L.head * 0.86} ry={L.head} fill={INK} stroke={rim} strokeWidth={4} />
        {o.hair === 'short' || o.hair === 'bun' ? <path d="M -40 -6 Q -42 -48 2 -47 Q 32 -44 38 -24 Q 8 -32 -12 -18 Q -26 -10 -40 -6 Z" fill={INK} stroke={FOLD2} strokeWidth={3} /> : null}
        {o.hair === 'bun' ? <g><circle cx={-30} cy={-38} r={17} fill={INK} stroke={rim} strokeWidth={3} /><path d="M -48 -50 L -12 -26" stroke={acc} strokeWidth={4} /></g> : null}
        {o.hair === 'long' ? <path d="M -40 10 Q -46 -48 4 -48 Q 34 -46 40 -22 Q 10 -30 -8 -16 Q -20 -4 -40 10 Z" fill={INK} stroke={FOLD2} strokeWidth={3} /> : null}
        <ellipse cx={-14} cy={4} rx={9} ry={12} fill={INK} stroke="#2E2E3A" strokeWidth={2} />
        {eye(16, -6, 13)}{eye(34, -4, 10)}
        {(o.hair === 'long' || o.hair === 'bun' || o.veil) && blink < 0.5 ? <path d="M 8 -18 l -6 -7 M 12 -20 l -3 -8" stroke="#FFF" strokeWidth={2.5} strokeLinecap="round" /> : null}
        <path d={`M 6 ${brow - 8} l 20 ${browA * 0.4}`} stroke="#FFF" strokeWidth={4} strokeLinecap="round" opacity={0.9} />
        {o.face === 'sad' ? <path d="M 16 26 Q 26 18 36 25" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" /> : o.face === 'angry' ? <path d="M 14 24 L 36 20 L 34 28 L 16 30 Z" fill="#FFF" /> : o.face === 'scared' ? <ellipse cx={26} cy={24} rx={5} ry={7} fill="#FFF" /> : o.face === 'shock' ? <ellipse cx={26} cy={24} rx={7} ry={9} fill="#FFF" /> : o.face === 'happy' ? <path d="M 14 20 Q 26 32 38 18" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" /> : o.face === 'sly' ? <path d="M 16 24 Q 28 28 38 18" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" /> : <path d="M 18 24 L 34 22" stroke="#FFF" strokeWidth={3.5} strokeLinecap="round" />}
        {o.hat === 'cap' ? <g><path d="M -40 -14 Q -36 -52 4 -50 Q 36 -46 40 -18 Z" fill="#26262E" stroke={rim} strokeWidth={3} /><path d="M 30 -20 L 66 -16 L 64 -10 L 28 -12 Z" fill="#26262E" /></g> : null}
        {o.hat === 'brim' ? <g><ellipse cx={4} cy={-28} rx={66} ry={9} fill="#14141A" stroke={rim} strokeWidth={3} /><path d="M -30 -30 Q -30 -78 2 -78 Q 34 -78 34 -30 Z" fill="#14141A" stroke={rim} strokeWidth={3} /><rect x={-30} y={-42} width={64} height={9} fill="#3A2A1A" /></g> : null}
        {o.hair === 'beard' ? <path d={`M -14 10 Q -12 70 ${18 + Math.sin(t * 2) * 3} 84 Q 46 60 42 18 Q 26 34 4 28 Z`} fill="#E8E4DC" stroke="#8A8478" strokeWidth={3} /> : null}
        {o.hat === 'mitre' ? <g><path d="M -38 -30 L -32 -100 Q 0 -150 30 -100 L 38 -30 Z" fill="#F0E8D8" stroke="#7A5A12" strokeWidth={3} /><path d="M -38 -42 L 38 -42" stroke="#C9A23A" strokeWidth={9} /><path d="M 0 -56 L 0 -118 M -16 -96 L 16 -96" stroke="#C8283A" strokeWidth={7} /></g> : null}
        {o.hat === 'horns' ? <g>
          <path d="M -20 -36 Q -70 -70 -96 -150 Q -60 -96 -6 -40 Z" fill="#3A322C" stroke="#14100C" strokeWidth={3} />
          <path d="M 4 -40 Q -30 -96 -48 -176 Q -10 -110 22 -40 Z" fill="#4A4038" stroke="#14100C" strokeWidth={3} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${-6 - k * 10} ${-60 - k * 26} l -16 4`} stroke="#2A221C" strokeWidth={3} />)}
          <path d={`M 24 22 Q ${36 + Math.sin(t * 5) * 6} 70 ${30 + Math.sin(t * 5) * 10} 110 Q 20 70 16 24 Z`} fill="#D0283A" stroke="#6A0E18" strokeWidth={2} />
          <path d="M 44 6 L 62 18 L 44 22 Z" fill={INK} stroke={rim} strokeWidth={2} />
        </g> : null}
        {o.hat === 'hood' ? <g><path d="M 40 -34 Q 4 -72 -44 -36 Q -64 10 -52 62 L -8 66 Q -26 22 -12 -12 Q 10 -34 40 -34 Z" fill={INK} stroke={rim} strokeWidth={4} strokeLinejoin="round" /><path d="M 36 -36 Q 2 -60 -32 -36 Q -48 0 -40 50" stroke={acc} strokeWidth={3} strokeDasharray="3 8" fill="none" /></g> : null}
        {o.hat === 'bowler' ? <g><ellipse cx={0} cy={-26} rx={56} ry={9} fill="#14141A" stroke={rim} strokeWidth={3} /><path d="M -32 -28 Q -32 -74 0 -74 Q 32 -74 32 -28 Z" fill="#14141A" stroke={rim} strokeWidth={3} /><rect x={-32} y={-38} width={64} height={8} fill="#5A1E22" /></g> : null}
      </g>
      {o.muscle ? armM(R, INK, 'ar') : limb([R.s0, R.el, R.wr], 26, INK, 'ar')}
      {hand(R.wr, R.ang, INK, 'hr', !!o.hold)}
      {o.hold ? <g transform={`translate(${R.wr.x} ${R.wr.y + 22})`}>{o.hold}</g> : null}
    </g>
  );
};
