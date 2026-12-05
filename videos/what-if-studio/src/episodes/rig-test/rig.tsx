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

type Look = { face?: 'neutral' | 'happy' | 'shock' | 'worried' | 'sly' | 'read'; look?: [number, number]; hat?: 'none' | 'cap' | 'bowler' | 'top'; rim?: string; seed?: string; hold?: React.ReactNode; holdL?: React.ReactNode; blinkT?: number };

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
  const wide = o.face === 'shock' ? 1.3 : 1;
  const lk = o.look ?? [0.6, 0];
  const eye = (ex: number, ey: number, r: number) => (
    <g>
      <ellipse cx={ex} cy={ey} rx={r * 0.85 * wide} ry={r * wide * (1 - blink * 0.92)} fill="#FFF" />
      {blink < 0.5 ? <circle cx={ex + lk[0] * r * 0.4} cy={ey + lk[1] * r * 0.4} r={r * (o.face === 'shock' ? 0.32 : 0.45)} fill={INK} /> : null}
    </g>
  );
  const brow = o.face === 'shock' ? -18 : o.face === 'worried' ? -12 : o.face === 'sly' ? -6 : -11;
  const browA = o.face === 'worried' ? -14 : o.face === 'sly' ? 16 : o.face === 'shock' ? -6 : 0;
  return (
    <g transform={`translate(${x} ${floor}) scale(${s * facing} ${s})`}>
      <ellipse cx={P.x * 0.5} cy={2} rx={70} ry={11} fill="#000" opacity={0.35} />
      {/* far side */}
      {limb([Lf.s0, Lf.el, Lf.wr], 24, FAR, 'al')}
      {hand(Lf.wr, Lf.ang, FAR, 'hl', !!o.holdL)}
      {o.holdL ? <g transform={`translate(${Lf.wr.x} ${Lf.wr.y + 20})`}>{o.holdL}</g> : null}
      {limb([hipL, kL, fL], 34, FAR, 'll')}
      {foot(fL, pose.tl, FAR, 'fl')}
      {/* body */}
      <path d={torsoD} fill={INK} stroke={rim} strokeWidth={4} />
      <path d={`M ${tq(chest, 18, 1).x} ${tq(chest, 18, 1).y} Q ${belly.x + nrm.x * 6} ${belly.y + nrm.y * 6} ${tq(P, 22, 1).x} ${tq(P, 22, 1).y}`} stroke="#2E2E3A" strokeWidth={3} fill="none" />
      {limb([hipR, kR, fR], 36, INK, 'lr')}
      {foot(fR, pose.tr, INK, 'fr')}
      {limb([neck, add(neck, up, 10)], 26, INK, 'nk')}
      <g transform={`translate(${head.x} ${head.y}) rotate(${(ha * 180) / Math.PI * 0.6})`}>
        <ellipse cx={0} cy={0} rx={L.head * 0.86} ry={L.head} fill={INK} stroke={rim} strokeWidth={4} />
        <ellipse cx={-14} cy={4} rx={9} ry={12} fill={INK} stroke="#2E2E3A" strokeWidth={2} />
        {eye(16, -6, 13)}{eye(34, -4, 10)}
        <path d={`M 6 ${brow - 8} l 20 ${browA * 0.4}`} stroke="#FFF" strokeWidth={4} strokeLinecap="round" opacity={0.9} />
        {o.face === 'shock' ? <ellipse cx={26} cy={24} rx={7} ry={9} fill="#FFF" /> : o.face === 'happy' ? <path d="M 14 20 Q 26 32 38 18" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" /> : o.face === 'sly' ? <path d="M 16 24 Q 28 28 38 18" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" /> : <path d="M 18 24 L 34 22" stroke="#FFF" strokeWidth={3.5} strokeLinecap="round" />}
        {o.hat === 'cap' ? <g><path d="M -40 -14 Q -36 -52 4 -50 Q 36 -46 40 -18 Z" fill="#26262E" stroke={rim} strokeWidth={3} /><path d="M 30 -20 L 66 -16 L 64 -10 L 28 -12 Z" fill="#26262E" /></g> : null}
        {o.hat === 'bowler' ? <g><ellipse cx={0} cy={-26} rx={56} ry={9} fill="#14141A" stroke={rim} strokeWidth={3} /><path d="M -32 -28 Q -32 -74 0 -74 Q 32 -74 32 -28 Z" fill="#14141A" stroke={rim} strokeWidth={3} /><rect x={-32} y={-38} width={64} height={8} fill="#5A1E22" /></g> : null}
      </g>
      {limb([R.s0, R.el, R.wr], 26, INK, 'ar')}
      {hand(R.wr, R.ang, INK, 'hr', !!o.hold)}
      {o.hold ? <g transform={`translate(${R.wr.x} ${R.wr.y + 22})`}>{o.hold}</g> : null}
    </g>
  );
};
