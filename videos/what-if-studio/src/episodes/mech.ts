// Shared body mechanics for the flat storybook kits (Rule Tales): two-bone IK, a biped gait cycle driven by
// distance travelled (stance foot fixed in the world), and a four-beat quadruped walk / gallop.
// Ported from the approved motion rig v2 (rig-test/rig.tsx). Forward is +x; y grows downwards (SVG).

export type V = [number, number];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (k: number) => k * k * (3 - 2 * k);

/** Two-bone IK: returns the middle joint. bendDir +1 puts the joint forward (+x, a knee), -1 backward (an elbow or a hock). */
export const ik = (root: V, end: V, a: number, b: number, bendDir = 1): V => {
  const dx = end[0] - root[0], dy = end[1] - root[1];
  const d = Math.max(1, Math.min(Math.hypot(dx, dy), a + b - 0.5));
  const base = Math.atan2(dy, dx), c = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const ang = base - bendDir * Math.acos(c);
  return [root[0] + Math.cos(ang) * a, root[1] + Math.sin(ang) * a];
};

export type GaitMode = 'walk' | 'run' | 'sneak';
type GaitO = { D: number; lift: number; bob: number; py: number; lean: number; arm: number; elbow: number; armFwd?: number; flight?: number; head?: number };
/** Gait presets, as fractions of the leg length (thigh + shin). */
const PRE: Record<GaitMode, GaitO> = {
  walk: { D: 0.36, lift: 0.11, bob: 0.034, py: 0.975, lean: 0.06, arm: 0.42, elbow: 0.35 },
  run: { D: 0.74, lift: 0.34, bob: 0.05, py: 0.92, lean: 0.26, arm: 0.95, elbow: 1.5, flight: 0.09 },
  sneak: { D: 0.27, lift: 0.13, bob: 0.025, py: 0.8, lean: 0.36, arm: 0.12, elbow: 1.4, armFwd: 0.7, head: 0.1 },
};
export type GaitOut = {
  hipH: number;            // pelvis height above the floor
  lean: number;            // torso angle, rad (+ forward)
  head: number;            // head tilt relative to the torso, rad
  feet: [V, V];            // [near, far] ankle offsets: x forward of the pelvis, y = height above the floor
  arms: [[number, number], [number, number]];  // [near, far]: shoulder swing (rad, + forward), elbow bend (rad, + forward)
  sway: number;            // -1..1 vertical phase (for hair / cloth lag)
};
/** One cycle = two steps; dist = how far the body has moved (same units as leg). */
export const gait = (mode: GaitMode, dist: number, leg: number): GaitOut => {
  const p = PRE[mode], D = p.D * leg, lift = p.lift * leg;
  const ph = dist / (2 * D);
  const foot = (q: number): V => {
    q = ((q % 1) + 1) % 1;
    if (q < 0.5) return [D / 2 - D * (q / 0.5), 0];                                  // stance: slides back = fixed in the world
    const k = (q - 0.5) / 0.5;
    return [-D / 2 + D * ease(k), lift * Math.sin(Math.PI * Math.min(1, k * 1.15))]; // swing: lifted, eased forward
  };
  const s = Math.sin(ph * Math.PI * 2), c2 = Math.cos(ph * Math.PI * 4);
  return {
    hipH: p.py * leg - p.bob * leg * (0.5 + 0.5 * c2) + (p.flight ?? 0) * leg * Math.max(0, -c2),
    lean: p.lean + 0.03 * c2,
    head: (p.head ?? 0) - 0.04 * c2 - p.lean * 0.5,
    feet: [foot(ph), foot(ph + 0.5)],
    arms: [[(p.armFwd ?? 0) - p.arm * s, p.elbow + 0.25 * Math.max(0, -s)], [(p.armFwd ?? 0) + p.arm * s, p.elbow + 0.25 * Math.max(0, s)]],
    sway: c2,
  };
};

/** Quadruped legs. Returns per leg [hoof offset x from its shoulder/hip, hoof lift]. Order: LH, LF, RH, RF.
 * walk: four-beat lateral sequence (LH, LF, RH, RF a quarter cycle apart), stance 65 %;
 * gallop: transverse gallop (LH, RH, LF, RF), stance 35 %, with a suspension phase. */
export type QuadMode = 'walk' | 'trot' | 'gallop';
const QPH: Record<QuadMode, number[]> = { walk: [0, 0.25, 0.5, 0.75], trot: [0, 0.5, 0.5, 0], gallop: [0, 0.6, 0.12, 0.72] };
const QST: Record<QuadMode, number> = { walk: 0.65, trot: 0.5, gallop: 0.35 };
export const quad = (mode: QuadMode, dist: number, stride: number, lift: number) => {
  const st = QST[mode], ph = dist / stride, span = st * stride;   // the body moves st*stride while a hoof is down
  const legs = QPH[mode].map((o) => {
    const q = (((ph + o) % 1) + 1) % 1;
    if (q < st) return { x: span * (0.5 - q / st), y: 0, swing: 0 };                     // stance: hoof fixed in the world
    const k = (q - st) / (1 - st);
    return { x: span * (-0.5 + ease(k)), y: lift * Math.sin(Math.PI * Math.min(1, k * 1.1)), swing: Math.sin(Math.PI * k) };
  });
  const c = Math.cos(ph * Math.PI * (mode === 'gallop' ? 2 : 4));
  return { legs, bob: c, pitch: mode === 'gallop' ? Math.sin(ph * Math.PI * 2) : 0 };
};
