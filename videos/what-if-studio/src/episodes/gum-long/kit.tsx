import React from 'react';
import { random } from 'remotion';
import { FONT } from '../../engine';
import { LW, LH, T, Head as HeadRo, scr, P, GOLD, RED, BONE, BLUE, GREEN, Fill, Back, Hills, Skyline, Fog, Label as LabelRo, Count as CountRo, Slab, CalPage, PinMap, Candle, Bubble as Speech, XOut, popIn, clamp, lerp, easeOut, INK, LGrade } from '../cimitire-long/kit';
import { Coin, Flame, Pot, Jar, Germ, Lantern, Bush, Rock } from '../toilet-long/kit';
import { Toon, ToonRow } from '../sil-kit';
import { Rig, Pose, Look, stand, walk, run, sneak, bend, sitPose, mix, ease, eout, settle, backOut, STAND_H } from './rig';
import words from './words.json';

// The 16:9 kit for "Who invented chewing gum?" (long, ~14:30): the gum-en look redrawn at 1920 x 1080 (captions at
// y ~930, key content between y 110 and 840), rigged silhouettes (rig.tsx) that walk, bend, sit and gesture with
// planted feet, colour only on gear and on the gum (pink). Shots get `t` in frames; the rig wants seconds (t / 30).

export { LW, LH, T, scr, P, GOLD, RED, BONE, BLUE, GREEN, Fill, Back, Hills, Skyline, Fog, Slab, CalPage, PinMap, Candle, Speech, XOut, popIn, clamp, lerp, easeOut, INK, LGrade };
export { Coin, Flame, Pot, Jar, Germ, Lantern, Bush, Rock, Toon, ToonRow, Rig, stand, walk, run, sneak, bend, sitPose, mix, ease, eout, settle, backOut, STAND_H };
export type { Pose, Look };

export const PINK = '#FF6FA8', PINK_D = '#C83A78', TAR = '#1A120E', CHICLE = '#C8BFA8', SAP = '#E8B040', MINT = '#5AD8A0', LEMON = '#F4D03A', SKY = '#5AE0FF', WAX = '#EDE8DA';
export const scrn = scr;
/** Safe-area wrappers: the camera push crops the top ~200 px late in a shot, so titles and labels never sit above it, and labels stay readable. */
export const Head: React.FC<React.ComponentProps<typeof HeadRo>> = (p) => { const s = p.s ?? 96; return <HeadRo {...p} y={Math.max(p.y ?? 250, p.kicker ? 240 + s * 0.95 : 240)} />; };
export const Label: React.FC<React.ComponentProps<typeof LabelRo>> = (p) => {
  const s = Math.max(p.s ?? 40, 50), w = p.text.length * s * 0.62 + 50;
  return <LabelRo {...p} s={s} y={Math.max(p.y, 280)} x={clamp(p.x, 220 + w / 2, LW - 220 - w / 2)} />;
};
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/** Frames since the n-th (0-based, whole script) time a word is said; f is the absolute frame. */
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
/** progress of t (frames) between a and b (frames) */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

// ---------------------------------------------------------------- motion helpers (s = seconds)
const cp = (p: Pose): Pose => ({ ...p, ar: [...p.ar] as [number, number], al: [...p.al] as [number, number], fr: { ...p.fr }, fl: { ...p.fl } });
export const pStand = (s: number, seed = 's') => cp(stand(s, seed));
export const pTalk = (s: number, seed = 't') => { const p = cp(stand(s, seed)); const g = Math.sin(s * 3.1 + random(seed) * 5); p.ar = [0.55 + 0.25 * g, 1.0 + 0.2 * Math.sin(s * 4.3)]; p.al = [0.15 + 0.1 * Math.max(0, -g), 0.4]; p.head = 0.03 * Math.sin(s * 2.6); return p; };
export const pPoint = (s: number, k = 1, up = 0) => { const p = cp(stand(s)); const e = backOut(k); p.ar = [lerp(0.08, 1.5 + up, e), lerp(0.18, 0.04, e)]; p.lean = 0.03 + 0.06 * k; return p; };
export const pRaise = (s: number, k = 1) => { const p = cp(stand(s)); const e = backOut(k); p.ar = [lerp(0.08, 2.85, e), lerp(0.18, 0.15, e)]; p.lean = -0.04 * k; p.head = -0.12 * k; return p; };
export const pCheer = (s: number, k = 1) => { const p = cp(stand(s)); const e = backOut(k), b = Math.sin(s * 9) * 0.12 * k; p.ar = [lerp(0.08, 2.7, e) + b, 0.3]; p.al = [lerp(0.02, 2.6, e) - b, 0.3]; p.py += 10 * Math.abs(Math.sin(s * 9)) * k; p.head = -0.15 * k; return p; };
export const pShrug = (s: number, k = 1) => { const p = cp(stand(s)); const e = backOut(k); p.ar = [lerp(0.08, 0.35, e), lerp(0.18, 1.75, e)]; p.al = [lerp(0.02, 0.3, e), lerp(0.15, 1.7, e)]; p.head = lerp(0.02, -0.1, e); p.py += 6 * e; return p; };
export const pOffer = (s: number, k = 1) => { const p = cp(stand(s)); const e = backOut(k); p.ar = [lerp(0.08, 1.15, e), lerp(0.18, 0.3, e)]; p.al = [lerp(0.02, 1.05, e), lerp(0.15, 0.35, e)]; p.lean = 0.03 + 0.08 * e; return p; };
export const pHoldOut = (s: number, k = 1) => { const p = cp(stand(s)); const e = backOut(k); p.ar = [lerp(0.08, 1.35, e), lerp(0.18, 0.2, e)]; return p; };
export const pCross = (s: number) => { const p = cp(stand(s)); p.ar = [0.85, 1.95]; p.al = [0.75, 2.05]; p.lean = -0.02; return p; };
export const pScratch = (s: number) => { const p = cp(stand(s)); p.ar = [2.55, 2.2 + 0.15 * Math.sin(s * 14)]; p.head = 0.12; return p; };
export const pFacepalm = (s: number) => { const p = cp(stand(s)); p.ar = [1.45, 2.5]; p.head = 0.25; p.lean = 0.12; return p; };
export const pSalute = (s: number, k = 1) => { const p = cp(stand(s)); const e = backOut(k); p.ar = [lerp(0.08, 2.1, e), lerp(0.18, 2.4, e)]; p.lean = -0.03; return p; };
export const pWave = (s: number) => { const p = cp(stand(s)); p.ar = [2.5, 0.5 + 0.45 * Math.sin(s * 10)]; return p; };
export const pHandsMouth = (s: number) => { const p = cp(stand(s)); p.ar = [1.35, 2.35]; p.al = [1.3, 2.4]; p.head = 0.06; return p; };
export const pStir = (s: number, sp = 4) => { const p = cp(stand(s)); p.ar = [1.05 + 0.25 * Math.sin(s * sp), 0.55 + 0.35 * Math.cos(s * sp)]; p.al = [0.85 + 0.2 * Math.sin(s * sp + 0.4), 0.6 + 0.3 * Math.cos(s * sp + 0.4)]; p.lean = 0.16 + 0.04 * Math.sin(s * sp); p.head = 0.18; return p; };
export const pScrape = (s: number, sp = 6) => { const p = cp(stand(s)); const c = Math.sin(s * sp); p.ar = [1.35 + 0.35 * c, 0.35 + 0.2 * c]; p.al = [1.2 + 0.1 * c, 0.5]; p.lean = 0.12 + 0.05 * c; p.head = 0.05; return p; };
export const pChop = (s: number, sp = 5) => { const p = cp(stand(s)); const c = Math.abs(Math.sin(s * sp)); p.ar = [lerp(2.7, 1.1, c), 0.15]; p.al = [lerp(2.5, 1.0, c), 0.2]; p.lean = lerp(-0.05, 0.25, c); return p; };
export const pKnead = (s: number) => { const p = cp(bend(s, 0.55)); const c = Math.sin(s * 7); p.ar = [p.ar[0] + 0.15 * c, 0.4 + 0.2 * c]; p.al = [p.al[0] - 0.15 * c, 0.5 - 0.2 * c]; return p; };
export const pBend = (s: number, k = 1) => cp(bend(s, clamp(k)));
export const pSit = (s: number, k = 1, seat = 132) => cp(sitPose(s, clamp(k), seat));
export const pSitChew = (s: number, seat = 132) => { const p = cp(sitPose(s, 1, seat)); p.ar = [0.7, 1.2]; p.al = [0.6, 1.1]; p.head = 0.04 + 0.03 * Math.sin(s * 11); return p; };
export const pSlump = (s: number, seat = 132) => { const p = cp(sitPose(s, 1, seat)); p.lean = 0.55; p.head = 0.5; p.ar = [1.55, 2.45]; p.al = [1.5, 2.5]; p.py -= 6 + 2 * Math.sin(s * 2); return p; };
export const pKneel = (s: number, k = 1) => { const p = cp(sitPose(s, clamp(k), 60)); p.lean = 0.3 * k; p.ar = [1.2, 0.6]; p.al = [1.0, 0.7]; p.fr = { x: 40, y: 0 }; p.fl = { x: -60, y: 0 }; return p; };
export const pSpit = (s: number, k: number) => { const p = cp(stand(s)); const a = clamp(k / 0.5), b = clamp((k - 0.5) / 0.5); p.lean = lerp(0.03, -0.2, a) + 0.38 * backOut(b); p.head = lerp(0.02, -0.3, a) + 0.45 * backOut(b); p.ar = [0.08, 0.18]; return p; };
export const pThrow = (s: number, k: number) => { const p = cp(stand(s)); const a = clamp(k / 0.45), b = clamp((k - 0.45) / 0.55); p.ar = [lerp(0.08, -1.2, ease(a)) + 3.0 * backOut(b), lerp(0.18, 1.4, a) - 1.3 * b]; p.lean = lerp(0, -0.15, a) + 0.3 * b; p.fr = { x: 14 + 30 * b, y: 0 }; return p; };
export const pPush = (d: number) => { const p = cp(walk(d)); p.ar = [0.75, 0.2]; p.al = [0.7, 0.25]; p.lean = 0.28; p.head = -0.1; return p; };
export const pClimb = (s: number) => { const p = cp(stand(s)); const c = Math.sin(s * 3); p.ar = [2.75 + 0.15 * c, 0.5]; p.al = [2.55 - 0.15 * c, 0.6]; p.fr = { x: 40, y: 50 + 30 * c }; p.fl = { x: 30, y: 20 - 20 * c }; p.tr = 0.6; p.tl = 0.4; p.lean = 0.1; p.head = -0.25; return p; };
export const pBlow = (s: number) => { const p = cp(stand(s)); p.ar = [1.3, 2.2]; p.al = [0.2, 0.3]; p.head = -0.05; return p; };
export const pRead = (s: number) => { const p = cp(stand(s)); p.ar = [1.05, 1.1]; p.al = [0.95, 1.2]; p.head = 0.25 + 0.02 * Math.sin(s * 2); return p; };
export const pCower = (s: number) => { const p = cp(stand(s)); p.py -= 30; p.lean = 0.35; p.head = 0.3; p.ar = [1.8, 2.3]; p.al = [1.7, 2.4]; return p; };
export const pJump = (s: number, k: number) => { const p = cp(stand(s)); const h = Math.sin(Math.PI * clamp(k)) * 60; p.fr = { x: 14, y: h }; p.fl = { x: -12, y: h }; p.py += h; p.ar = [2.6, 0.3]; p.al = [2.5, 0.4]; return p; };
export const pDrag = (d: number) => { const p = cp(walk(d)); p.ar = [-0.6, 0.2]; p.lean = 0.25; return p; };
export const pDig = (s: number, sp = 3) => { const k = 0.5 + 0.5 * Math.sin(s * sp); const p = cp(bend(s, 0.35 + 0.45 * k)); p.ar = [p.ar[0] + 0.2, 0.3]; p.al = [p.al[0], 0.35]; return p; };
/** Walk from x0 at `speed` px/s between s0 and s1 (seconds), easing in and out of the gait; stands before and after. */
export const walkX = (s: number, x0: number, speed: number, s0: number, s1: number, gait: (d: number) => Pose = walk) => {
  const tt = clamp(s, s0, s1) - s0, d = speed * tt;
  const k = Math.min(clamp((s - s0) / 0.25), 1 - clamp((s - s1 + 0.25) / 0.25));
  const p = mix(stand(s), gait(Math.abs(d)), ease(k));
  return { x: x0 + d, pose: p, moving: s > s0 && s < s1 };
};

// ---------------------------------------------------------------- the cast (looks)
export const CAST: Record<string, Look> = {
  lola: { hair: 'long', wear: 'fur', rim: '#FFB070', seed: 'lola' },
  hunter: { hair: 'wild', beard: 'beard', wear: 'fur', rim: '#FFB070', seed: 'hun' },
  stoneW: { hair: 'braids', wear: 'fur', rim: '#FFB070', seed: 'stw' },
  teen: { hair: 'wild', wear: 'fur', rim: '#FFB070', hs: 1.1, seed: 'teen' },
  neander: { hair: 'wild', beard: 'beard', wear: 'fur', rim: '#FFA060', hs: 1.12, seed: 'nea' },
  sci: { hair: 'short', wear: 'lab', glasses: true, rim: '#BFE6FF', seed: 'sci' },
  sciW: { hair: 'pony', wear: 'lab', rim: '#BFE6FF', seed: 'sciw' },
  student: { hair: 'curly', hat: 'hood', rim: '#CFE0FF', seed: 'stu' },
  greek: { hair: 'curly', beard: 'beard', wear: 'toga', hat: 'wreath', rim: '#FFE2A8', seed: 'gr' },
  doctor: { hair: 'curly', beard: 'white', wear: 'robe', rim: '#FFD890', seed: 'doc' },
  farmer: { hat: 'brim', wear: 'tunic', beard: 'moustache', rim: '#FFE2A8', seed: 'far', badge: '#6A4A2A' },
  sultan: { hat: 'turban', beard: 'beard', wear: 'robe', sash: '#C83A5A', medals: false, rim: '#FFC870', seed: 'sul' },
  guard: { hat: 'turban', wear: 'tunic', beard: 'moustache', rim: '#FFC870', seed: 'gua' },
  maya: { hat: 'feathers', wear: 'tunic', hair: 'long', rim: '#FFD27A', seed: 'may' },
  mayaW: { hat: 'band', badge: '#2AA878', hair: 'braids', wear: 'dress', rim: '#FFD27A', seed: 'myw' },
  aztec: { hat: 'band', badge: '#E84A3A', wear: 'tunic', hair: 'long', rim: '#FFD27A', seed: 'azt' },
  native: { hair: 'braids', hat: 'band', badge: '#C83A3A', wear: 'dress', rim: '#CFE0FF', seed: 'nat' },
  settler: { hat: 'brim', wear: 'coat', beard: 'beard', rim: '#CFE0FF', seed: 'set' },
  curtis: { hat: 'cap', wear: 'apron', rim: '#FFD8A0', seed: 'cur' },
  curtisDad: { hat: 'brim', wear: 'coat', beard: 'white', rim: '#FFD8A0', seed: 'cud' },
  santa: { hat: 'bicorne', wear: 'uniform', epaulettes: true, medals: true, sash: '#2A8A4A', beard: 'sides', rim: '#FFC870', seed: 'san' },
  santaOld: { wear: 'coat', beard: 'white', hair: 'short', rim: '#FFD890', seed: 'sao' },
  soldierMx: { hat: 'kepi', badge: '#C83A3A', wear: 'uniform', rim: '#FFC870', seed: 'smx' },
  soldierUs: { hat: 'kepi', badge: '#3A5A9A', wear: 'uniform', beard: 'beard', rim: '#CFE0FF', seed: 'sus' },
  adams: { hat: 'bowler', beard: 'moustache', wear: 'coat', tie: '#8A2A2A', rim: '#FFD890', seed: 'ada' },
  adamsSon: { hair: 'short', wear: 'apron', rim: '#FFD890', hs: 1.08, seed: 'ads' },
  girl: { hair: 'braids', hat: 'bow', wear: 'dress', hs: 1.3, rim: '#FFE2A8', seed: 'girl' },
  druggist: { hair: 'short', beard: 'moustache', wear: 'apron', glasses: true, rim: '#FFE2A8', seed: 'dru' },
  semple: { hair: 'short', beard: 'sides', wear: 'coat', glasses: true, rim: '#FFE2A8', seed: 'sem' },
  wrigley: { hat: 'bowler', wear: 'coat', tie: '#C83A3A', beard: 'none', rim: '#FFD890', seed: 'wri' },
  owner: { hair: 'short', beard: 'moustache', wear: 'apron', rim: '#FFD890', seed: 'own' },
  clerk: { hair: 'short', tie: '#3A6AC8', rim: '#FFD890', seed: 'clk' },
  fleer: { hat: 'top', beard: 'moustache', wear: 'coat', rim: '#FFD890', seed: 'fle' },
  diemer: { hair: 'short', glasses: true, tie: PINK, rim: '#FFC8E0', seed: 'die' },
  salesman: { hat: 'brim', wear: 'coat', tie: '#3A6AC8', rim: '#FFD890', seed: 'sal' },
  chiclero: { hat: 'straw', badge: '#8A2A2A', beard: 'moustache', rim: '#D8F0A0', seed: 'chi' },
  gi: { hat: 'helmet', wear: 'uniform', rim: '#E8D8A8', seed: 'gi' },
  kid: { hat: 'cap', hs: 1.3, rim: '#FFE2A8', seed: 'kid' },
  kidG: { hair: 'pony', hs: 1.3, wear: 'skirt', rim: '#FFE2A8', seed: 'kidg' },
  modern: { hair: 'short', rim: '#FFE2A8', seed: 'mod' },
  modernW: { hair: 'bun', rim: '#FFE2A8', seed: 'modw' },
  vandal: { hat: 'hood', rim: '#9AD8FF', seed: 'van' },
  official: { hair: 'short', tie: '#C83A3A', wear: 'coat', glasses: true, rim: '#9AD8FF', seed: 'off' },
};
/** A rigged person: t in frames, everything else like Rig. */
export const Man: React.FC<{ who?: keyof typeof CAST | string; x: number; floor: number; t: number; pose: Pose; s?: number; dir?: number; shadow?: boolean } & Look> = ({ who, t, ...p }) => (
  <Rig {...(CAST[who ?? ''] ?? {})} {...p} t={t / 30} />
);

// ---------------------------------------------------------------- frame helpers
export const Bg: React.FC<{ id: string; a: string; b: string }> = ({ id, a, b }) => (
  <g><defs><linearGradient id={`bg${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-400} y={-400} width={LW + 800} height={LH + 800} fill={`url(#bg${id})`} /></g>
);
export const Ground: React.FC<{ y: number; c: string; d?: string }> = ({ y, c, d }) => <g><rect x={-400} y={y} width={LW + 800} height={900} fill={c} />{d ? <rect x={-400} y={y} width={LW + 800} height={12} fill={d} /> : null}</g>;
export const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.35 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#gsB48)" style={scr} />;
export const Spot: React.FC<{ x: number; top?: number; base: number; w?: number; c?: string; o?: number }> = ({ x, top = -40, base, w = 420, c = '#FFE8B0', o = 0.2 }) => (
  <g style={scr}><path d={`M ${x - 40} ${top} L ${x + 40} ${top} L ${x + w / 2} ${base} L ${x - w / 2} ${base} Z`} fill={c} opacity={o} filter="url(#gsB12)" /><ellipse cx={x} cy={base} rx={w / 2} ry={36} fill={c} opacity={o * 1.4} filter="url(#gsB12)" /></g>
);
export const Shadow: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 160, o = 0.4 }) => <ellipse cx={x} cy={y} rx={w / 2} ry={w / 12} fill="#000" opacity={o} filter="url(#gsB6)" />;
export const Motes: React.FC<{ t: number; n?: number; c?: string; seed?: string; y0?: number; y1?: number }> = ({ t, n = 26, c = '#FFF2D0', seed = 'm', y0 = 0, y1 = LH }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = (random(`${seed}x${i}`) * LW + t * (0.3 + random(`${seed}v${i}`) * 0.8)) % LW; const y = y0 + ((random(`${seed}y${i}`) * (y1 - y0) - t * 0.2 + (y1 - y0) * 9) % (y1 - y0)); return <circle key={i} cx={x} cy={y} r={1.5 + random(`${seed}r${i}`) * 2.5} fill={c} opacity={0.25} />; })}</g>
);
export const Rain: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 90, o = 0.35 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = (random(`rx${i}`) * (LW + 300) - 150 + t * 4) % (LW + 300) - 150; const y = (random(`ry${i}`) * LH + t * 46) % (LH + 100) - 100; return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="#CFE0FF" strokeWidth={2} />; })}</g>
);
export const Snow: React.FC<{ t: number; n?: number }> = ({ t, n = 70 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = (random(`sx${i}`) * LW + Math.sin(t * 0.05 + i) * 30) % LW; const y = (random(`sy${i}`) * LH + t * (1 + random(`sv${i}`) * 2)) % LH; return <circle key={i} cx={x} cy={y} r={2 + random(`sr${i}`) * 3} fill="#FFF" opacity={0.7} />; })}</g>
);
/** A chapter card: a wide band, the chapter number and title stamped in. */
export const Chapter: React.FC<{ t: number; n: string; title: string; c?: string; bg?: string; sub?: string }> = ({ t, n, title, c = PINK, bg = '#14101C', sub }) => (
  <g>
    <Fill c={bg} />
    <Glow x={960} y={470} r={700} c={c} o={0.18} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-100 + i * 200 + (t * 2) % 200} y1={0} x2={-300 + i * 200 + (t * 2) % 200} y2={1080} stroke="#FFF" strokeWidth={2} opacity={0.04} />)}
    <rect x={-50} y={330} width={2100} height={300} fill="#000" opacity={0.35} transform={`scale(${easeOut(clamp(t / 8))} 1)`} />
    <T x={960} y={300} s={44} c={c} k={popIn(t, 6)}>{n}</T>
    <T x={960} y={520} s={150} c={BONE} k={popIn(t - 3, 7)}>{title}</T>
    {sub ? <T x={960} y={650} s={46} c={c} k={popIn(t - 8, 6)}>{sub}</T> : null}
  </g>
);
/** Stamp slammed in at an angle. */
export const Stamp: React.FC<{ t: number; x: number; y: number; text: string; c?: string; s?: number; rot?: number }> = ({ t, x, y, text, c = RED, s = 90, rot = -10 }) => {
  if (t < 0) return null;
  const k = t < 5 ? lerp(2.2, 1, easeOut(t / 5)) : 1, w = text.length * s * 0.64 + 60;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp(t / 3)}>
    <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.25} rx={10} fill="none" stroke={c} strokeWidth={10} />
    <text y={s * 0.2} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={s} fill={c} letterSpacing={2}>{text}</text></g>;
};
export const Tag: React.FC<{ t: number; x: number; y: number; text: string; c?: string; s?: number }> = ({ t, x, y, text, c = GOLD, s = 46 }) => <Label t={t} x={x} y={y} text={text} c={c} s={s} />;
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; t: number; c?: string; w?: number }> = ({ x1, y1, x2, y2, t, c = GOLD, w = 14 }) => {
  const k = easeOut(clamp(t / 10)); if (k <= 0) return null;
  const x = lerp(x1, x2, k), y = lerp(y1, y2, k), a = Math.atan2(y2 - y1, x2 - x1);
  return <g stroke={c} strokeWidth={w} strokeLinecap="round" fill="none"><line x1={x1} y1={y1} x2={x} y2={y} /><path d={`M ${x - Math.cos(a - 0.5) * 40} ${y - Math.sin(a - 0.5) * 40} L ${x} ${y} L ${x - Math.cos(a + 0.5) * 40} ${y - Math.sin(a + 0.5) * 40}`} /></g>;
};
export const Check: React.FC<{ t: number; x: number; y: number; s?: number; c?: string }> = ({ t, x, y, s = 1, c = '#5AD870' }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${s * popIn(t, 6)})`}><circle r={54} fill="#0E1A12" stroke={c} strokeWidth={8} /><path d="M -26 2 L -6 22 L 28 -20" stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>);
export const Cross: React.FC<{ t: number; x: number; y: number; s?: number }> = ({ t, x, y, s = 1 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${s * popIn(t, 6)})`}><circle r={54} fill="#1A0E0E" stroke={RED} strokeWidth={8} /><path d="M -24 -24 L 24 24 M 24 -24 L -24 24" stroke={RED} strokeWidth={14} strokeLinecap="round" /></g>);
export const Year: React.FC<{ t: number; y: string; x?: number; yy?: number; c?: string; s?: number }> = ({ t, y, x = 960, yy = 250, c = GOLD, s = 150 }) => <T x={x} y={Math.max(yy, 240 + s * 0.75)} s={s} c={c} k={popIn(t, 7)}>{y}</T>;
export const Count: React.FC<React.ComponentProps<typeof CountRo>> = (p) => <CountRo loc="en-US" {...p} />;
export const Ticker: React.FC<{ t: number; to: number; dur?: number; x?: number; y?: number; s?: number; c?: string; pre?: string; post?: string; sub?: string }> = (p) => <Count {...p} />;
export const Ripple: React.FC<{ t: number; y: number; c?: string; o?: number; w?: number }> = ({ t, y, c = '#8AB8C8', o = 0.45, w = 4 }) => <g opacity={o}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${((i * 260 + t * 3) % 2400) - 300} ${y + (i % 3) * 26} q 50 -10 100 0 t 100 0`} stroke={c} strokeWidth={w} fill="none" />)}</g>;
export const Reeds: React.FC<{ x: number; base: number; n?: number; s?: number; t: number; c?: string }> = ({ x, base, n = 9, s = 1, t, c = '#1E2A1E' }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>{Array.from({ length: n }, (_, i) => { const h = 150 + random(`rd${x}${i}`) * 120, sw = Math.sin(t * 0.05 + i) * 10; return <g key={i}><path d={`M ${i * 18 - n * 9} 0 Q ${i * 18 - n * 9 + sw / 2} ${-h / 2} ${i * 18 - n * 9 + sw} ${-h}`} stroke={c} strokeWidth={6} fill="none" />{i % 3 === 0 ? <ellipse cx={i * 18 - n * 9 + sw} cy={-h + 10} rx={6} ry={22} fill="#3A2A1A" /> : null}</g>; })}</g>
);

// ---------------------------------------------------------------- trees
export type TreeKind = 'pine' | 'round' | 'birch' | 'palm' | 'sapodilla' | 'mastic' | 'spruce' | 'jungle';
export const Tree: React.FC<{ x: number; base: number; s?: number; c?: string; trunk?: string; kind?: TreeKind; t?: number; cuts?: number; seed?: string }> = ({ x, base, s = 1, c = '#2E5A2E', trunk = '#4A3020', kind = 'round', t = 0, cuts = 0, seed = 'tr' }) => {
  const sw = Math.sin(t * 0.04 + x) * 3;
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      {kind === 'pine' || kind === 'spruce' ? <g><rect x={-14} y={-90} width={28} height={90} fill={trunk} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-130 + i * 24} ${-60 - i * 90} L ${sw} ${-230 - i * 90} L ${130 - i * 24} ${-60 - i * 90} Z`} fill={c} stroke="#0E1A10" strokeWidth={3} />)}{kind === 'spruce' ? [0, 1, 2].map((i) => <ellipse key={i} cx={-6 + i * 5} cy={-40 - i * 22} rx={6} ry={9} fill={SAP} opacity={0.9} />) : null}</g> : null}
      {kind === 'round' ? <g><path d="M -16 0 L -12 -170 L 12 -170 L 16 0 Z" fill={trunk} /><circle cx={sw} cy={-240} r={120} fill={c} /><circle cx={-70 + sw} cy={-200} r={80} fill={c} /><circle cx={80 + sw} cy={-210} r={84} fill={c} /></g> : null}
      {kind === 'birch' ? <g><path d="M -14 0 L -10 -330 L 10 -330 L 14 0 Z" fill="#E8E4D8" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-12 + (i % 2) * 8} y={-30 - i * 34} width={10 + (i % 3) * 4} height={5} fill="#2A2A2A" />)}<ellipse cx={sw} cy={-360} rx={110} ry={90} fill={c} opacity={0.95} /><ellipse cx={-60 + sw} cy={-300} rx={70} ry={50} fill={c} /></g> : null}
      {kind === 'palm' ? <g><path d="M -10 0 Q 10 -150 30 -300 L 44 -300 Q 26 -150 10 0 Z" fill={trunk} />{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M 38 -300 Q ${38 + i * 70} ${-360 + Math.abs(i) * 30} ${38 + i * 130} ${-280 + Math.abs(i) * 50}`} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />)}</g> : null}
      {kind === 'sapodilla' || kind === 'jungle' ? <g>
        <path d="M -40 0 Q -30 -200 -22 -420 L 22 -420 Q 30 -200 40 0 Z" fill={trunk} stroke="#1A1008" strokeWidth={3} />
        {Array.from({ length: cuts }, (_, i) => <path key={i} d={`M -26 ${-120 - i * 40} L 22 ${-100 - i * 40} M 22 ${-100 - i * 40} L -26 ${-80 - i * 40}`} stroke="#F4EEDC" strokeWidth={4} opacity={0.9} />)}
        {[[-120, -460, 140], [80, -500, 150], [0, -560, 130], [-200, -400, 100], [190, -420, 110]].map(([xx, yy, r], i) => <circle key={i} cx={xx + sw} cy={yy} r={r} fill={i % 2 ? c : '#1E4A2A'} />)}</g> : null}
      {kind === 'mastic' ? <g><path d="M -26 0 Q -50 -60 -20 -110 Q -60 -150 -40 -200 L -10 -190 Q 0 -140 20 -120 Q 50 -160 70 -190 L 90 -180 Q 60 -110 26 -70 Q 20 -30 26 0 Z" fill="#5A4A3A" stroke="#2A2018" strokeWidth={3} />{[[-70, -240, 80], [60, -240, 90], [-10, -290, 90], [120, -200, 60]].map(([xx, yy, r], i) => <ellipse key={i} cx={xx + sw} cy={yy} rx={r} ry={r * 0.6} fill={i % 2 ? '#5A7A4A' : '#4A6A3E'} />)}</g> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the gum and friends
export const Lump: React.FC<{ x: number; y: number; s?: number; c?: string; glow?: string; marks?: boolean; rot?: number }> = ({ x, y, s = 1, c = TAR, glow, marks = true, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow ? <circle r={120} fill={glow} opacity={0.35} filter="url(#gsB24)" style={scr} /> : null}
    <path d="M -70 10 Q -80 -40 -30 -52 Q 10 -70 50 -44 Q 86 -20 70 20 Q 56 54 0 52 Q -60 50 -70 10 Z" fill={c} stroke="#000" strokeWidth={4} />
    <path d="M -46 -30 Q -20 -46 10 -40" stroke="#FFF" strokeWidth={5} opacity={0.25} fill="none" strokeLinecap="round" />
    {marks ? [-30, -10, 10, 30].map((xx, i) => <path key={i} d={`M ${xx - 8} ${-12 + (i % 2) * 4} q 8 10 16 0`} stroke={glow ?? '#6A5A50'} strokeWidth={4} fill="none" opacity={0.9} />) : null}
  </g>
);
export const Stick: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string; label?: string; wrap?: string }> = ({ x, y, s = 1, rot = 0, c = PINK, label, wrap = '#F4EEDC' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={-20} width={160} height={40} rx={6} fill={wrap} stroke={INK} strokeWidth={4} />
    <rect x={-80} y={-20} width={56} height={40} rx={6} fill={c} stroke={INK} strokeWidth={4} />
    {label ? <text x={22} y={9} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={Math.min(22, 98 / (label.length * 0.66))} fill={INK}>{label}</text> : null}
  </g>
);
export const Pack: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string; label?: string; c2?: string }> = ({ x, y, s = 1, rot = 0, c = PINK, label = 'GUM', c2 = '#FFF' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-110} y={-50} width={220} height={100} rx={10} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-110} y={-50} width={220} height={22} rx={8} fill="#000" opacity={0.15} />
    <text y={18} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={label.length > 8 ? 26 : 40} fill={c2} stroke={INK} strokeWidth={3} paintOrder="stroke">{label}</text>
  </g>
);
export const Ball: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 30, c = CHICLE }) => <g><circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={4} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#FFF" opacity={0.35} /></g>;
/** A pink bubble with a shine; pop >= 0 bursts it into shreds. */
export const PBubble: React.FC<{ x: number; y: number; r: number; pop?: number; c?: string }> = ({ x, y, r, pop = -1, c = PINK }) => pop >= 0 ? (
  <g>{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, d = r * (1 + easeOut(clamp(pop / 8)) * 0.6); return <path key={i} d={`M ${x + Math.cos(a) * d} ${y + Math.sin(a) * d} q 14 10 4 26`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" opacity={1 - clamp(pop / 20)} />; })}</g>
) : (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={PINK_D} strokeWidth={6} opacity={0.94} /><ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.25} ry={r * 0.14} fill="#FFF" opacity={0.6} transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} /><circle cx={x + r * 0.3} cy={y + r * 0.35} r={r * 0.06} fill="#FFF" opacity={0.4} /></g>
);
export const Block: React.FC<{ x: number; y: number; s?: number; c?: string; stamp?: string; rot?: number }> = ({ x, y, s = 1, c = CHICLE, stamp, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 -40 L 50 -50 L 74 -26 L 70 40 L -60 46 L -76 22 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M -70 -40 L 50 -50 L 74 -26 L -50 -18 Z" fill="#FFF" opacity={0.2} />
    {stamp ? <text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={22} fill="#6A5A40" transform="rotate(-4)">{stamp}</text> : null}
  </g>
);
export const Helix: React.FC<{ x: number; y: number; t: number; h?: number; k?: number; w?: number }> = ({ x, y, t, h = 520, k = 1, w = 90 }) => (
  <g opacity={clamp(k * 2)}>{Array.from({ length: 18 }, (_, i) => { const yy = y - i * (h / 18) * k, ph = i * 0.6 + t * 0.12, a = Math.sin(ph) * w; return <g key={i}>
    <line x1={x - a} y1={yy} x2={x + a} y2={yy} stroke="#9AF0FF" strokeWidth={5} opacity={0.6} /><circle cx={x - a} cy={yy} r={14} fill={SKY} /><circle cx={x + a} cy={yy} r={14} fill={PINK} /></g>; })}
    <circle cx={x} cy={y - h * k / 2} r={h * 0.6} fill={SKY} opacity={0.12} filter="url(#gsB48)" style={scr} /></g>
);
export const Kettle: React.FC<{ x: number; y: number; s?: number; t: number; goo?: string; fire?: boolean }> = ({ x, y, s = 1, t, goo = SAP, fire = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {fire ? <g><rect x={-120} y={150} width={240} height={26} rx={12} fill="#4A2E1C" transform="rotate(8)" /><rect x={-120} y={150} width={240} height={26} rx={12} fill="#5A3A22" transform="rotate(-8)" /><Flame x={0} y={160} t={t} s={0.75} /></g> : null}
    <path d="M -150 -60 Q -160 60 -100 80 L 100 80 Q 160 60 150 -60 Z" fill="#2A2A30" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-60} rx={150} ry={30} fill={goo} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => { const k = ((t + i * 9) % 36) / 36; return <circle key={i} cx={-70 + i * 46} cy={-62 - k * 26} r={8 + k * 10} fill="none" stroke="#FFF" strokeWidth={3} opacity={(1 - k) * 0.6} />; })}
    {[0, 1, 2].map((i) => { const k = ((t * 0.7 + i * 20) % 60) / 60; return <path key={i} d={`M ${-50 + i * 50} ${-90 - k * 160} q 20 -30 0 -60`} stroke="#FFF" strokeWidth={10} fill="none" opacity={(1 - k) * 0.25} filter="url(#gsB6)" />; })}
    <path d="M -170 -60 Q -200 -140 -150 -150" stroke="#3A3A44" strokeWidth={8} fill="none" />
  </g>
);
export const Wheel: React.FC<{ x: number; y: number; r?: number; spin?: number; tire?: string }> = ({ x, y, r = 80, spin = 0, tire = '#14141A' }) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}><circle r={r} fill="none" stroke={tire} strokeWidth={16} /><circle r={r - 10} fill="none" stroke="#7A5232" strokeWidth={6} />{Array.from({ length: 10 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i / 10) * Math.PI * 2) * (r - 10)} y2={Math.sin((i / 10) * Math.PI * 2) * (r - 10)} stroke="#7A5232" strokeWidth={6} />)}<circle r={12} fill="#4A3220" /></g>
);
export const Carriage: React.FC<{ x: number; base: number; s?: number; spin?: number; c?: string; tire?: string }> = ({ x, base, s = 1, spin = 0, c = '#1A1A22', tire }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <path d="M -200 -110 L 170 -110 Q 210 -110 210 -150 L 210 -300 Q 120 -330 -120 -310 L -200 -200 Z" fill={c} stroke={BONE} strokeWidth={3} />
    <rect x={-60} y={-280} width={110} height={90} rx={8} fill="#FFD890" opacity={0.6} />
    <Wheel x={-130} y={-80} r={80} spin={spin} tire={tire} /><Wheel x={140} y={-70} r={70} spin={spin} tire={tire} />
  </g>
);
export const Horse: React.FC<{ x: number; base: number; s?: number; t?: number; run?: boolean; rim?: string }> = ({ x, base, s = 1, t = 0, run: r, rim = '#FFC870' }) => {
  const ph = t * (r ? 0.5 : 0.25), l = (o: number) => Math.sin(ph + o) * (r ? 0.6 : 0.25);
  const bob = Math.sin(ph * 2) * (r ? 4 : 1.5), nod = Math.sin(ph * 2 + 0.6) * (r ? 5 : 2), sw = Math.sin(ph * 0.7) * (r ? 10 : 5);
  // two-bone leg: thigh, cannon bone, hoof; front legs bend forward at the knee, hind legs backward at the hock
  const leg = (lx: number, o: number, hind: boolean) => {
    const a1 = l(o), a2 = a1 + (hind ? -0.35 : 0.35) * (r ? 1.4 : 0.6) + (hind ? 0.15 : 0);
    const kx = lx + Math.sin(a1) * 72, ky = -150 + Math.cos(a1) * 72, fx = kx + Math.sin(a2) * 66, fy = ky + Math.cos(a2) * 66;
    return { d: `M ${lx} -175 L ${lx} -150 L ${kx} ${ky} L ${fx} ${fy}`, fx, fy, a2 };
  };
  const legs = [leg(-110, 0, true), leg(90, 2, false), leg(-80, 3, true), leg(120, 1, false)];
  const body = 'M -190 -232 Q -205 -160 -130 -142 Q -10 -128 100 -140 Q 165 -150 170 -205 Q 172 -262 110 -274 Q 0 -262 -120 -278 Q -182 -272 -190 -232 Z';
  const neck = 'M 92 -262 Q 128 -318 168 -372 Q 196 -400 228 -388 Q 232 -340 206 -300 Q 186 -258 170 -208 Z';
  const head = 'M 172 -380 Q 192 -412 226 -404 Q 252 -392 300 -338 Q 318 -316 304 -300 Q 286 -288 262 -300 Q 236 -312 208 -334 Q 180 -352 172 -380 Z';
  const ear = 'M 194 -396 L 198 -436 L 218 -400 Z';
  const tail = `M -186 -246 Q ${-236 + sw * 0.3} -240 ${-250 + sw} -170 Q ${-258 + sw} -120 ${-236 + sw} -96 Q ${-226 + sw * 0.6} -150 -204 -196 Z`;
  const draw = (fill: string, stroke?: string) => (
    <g fill={fill} stroke={stroke ?? 'none'} strokeWidth={stroke ? 9 : 0} strokeLinejoin="round">
      <path d={tail} />
      {legs.map((g, i) => <path key={i} d={g.d} fill="none" stroke={stroke ?? fill} strokeWidth={(stroke ? 9 : 0) + (i % 2 ? 19 : 22)} strokeLinecap="round" strokeLinejoin="round" />)}
      {legs.map((g, i) => <path key={`h${i}`} transform={`translate(${g.fx} ${g.fy}) rotate(${-g.a2 * 20})`} d="M -14 -6 L 14 -6 L 17 10 L -15 10 Z" />)}
      <path d={body} />
      <g transform={`rotate(${nod} 120 -250)`}><path d={neck} /><path d={head} /><path d={ear} /></g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <ellipse cx={-10} cy={4} rx={230} ry={16} fill="#000" opacity={0.35} filter="url(#gsB6)" />
      <g transform={`translate(0 ${-Math.abs(bob)})`}>
        {draw(INK, rim)}{draw(INK)}
        {/* tail strands */}
        {[0, 1, 2].map((i) => <path key={i} d={`M -196 -230 Q ${-232 + sw * 0.4 - i * 6} -200 ${-244 + sw - i * 4} ${-118 + i * 10}`} stroke="#3A3A44" strokeWidth={3} fill="none" />)}
        {/* belly/shoulder/hip fold lines */}
        <path d="M 70 -250 Q 96 -200 80 -150" stroke="#3A3A44" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M -120 -262 Q -86 -214 -112 -156" stroke="#3A3A44" strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* saddle blanket + saddle */}
        <path d="M -60 -272 Q -10 -266 40 -270 L 46 -196 Q -8 -186 -64 -198 Z" fill="#8A2A22" stroke="#C8A050" strokeWidth={3} />
        <path d="M -48 -286 Q -8 -262 34 -284 L 30 -262 Q -8 -250 -44 -262 Z" fill="#4A2A18" />
        <line x1={-6} y1={-196} x2={-6} y2={-142} stroke="#4A2A18" strokeWidth={5} />
        <g transform={`rotate(${nod} 120 -250)`}>
          {/* mane */}
          {Array.from({ length: 8 }, (_, i) => { const k = i / 7, mx = 190 - k * 92, my = -392 + k * 126; return <path key={i} d={`M ${mx} ${my} q ${-26 - sw * 0.2} ${4} ${-34 - sw * 0.3} ${22}`} stroke={INK} strokeWidth={11} strokeLinecap="round" fill="none" />; })}
          {Array.from({ length: 8 }, (_, i) => { const k = i / 7, mx = 190 - k * 92, my = -392 + k * 126; return <path key={`m${i}`} d={`M ${mx} ${my} q ${-22 - sw * 0.2} ${4} ${-28 - sw * 0.3} ${18}`} stroke="#3A3A44" strokeWidth={2.5} fill="none" />; })}
          {/* jaw line, nostril, mouth */}
          <path d="M 214 -344 Q 238 -312 268 -304" stroke="#3A3A44" strokeWidth={4} fill="none" strokeLinecap="round" />
          <ellipse cx={296} cy={-320} rx={6} ry={4} fill="#55555F" transform="rotate(40 296 -320)" />
          <path d="M 288 -301 Q 296 -298 304 -303" stroke="#55555F" strokeWidth={3} fill="none" />
          {/* bridle */}
          <path d="M 200 -398 L 214 -340 M 214 -340 L 282 -318 M 206 -372 L 260 -352" stroke="#9A5A2A" strokeWidth={5} fill="none" strokeLinecap="round" />
          <circle cx={214} cy={-340} r={5} fill="#C8A050" />
          <path d={`M 282 -318 Q 200 -260 ${30} -268`} stroke="#9A5A2A" strokeWidth={3} fill="none" opacity={0.9} />
          {/* eye + brow */}
          <ellipse cx={226} cy={-372} rx={11} ry={9} fill="#FFF" />
          <circle cx={230} cy={-371} r={5} fill="#000" />
          <path d="M 212 -388 Q 226 -394 240 -384" stroke="#FFF" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};
export const Cannon: React.FC<{ x: number; base: number; s?: number; fire?: number; dir?: number }> = ({ x, base, s = 1, fire = -1, dir = 1 }) => (
  <g transform={`translate(${x} ${base}) scale(${s * dir} ${s})`}>
    <path d="M -60 -90 L 170 -130 L 176 -100 L -50 -50 Z" fill="#2A2A30" stroke={BONE} strokeWidth={3} />
    <Wheel x={-20} y={-50} r={50} />
    {fire >= 0 && fire < 16 ? <g><circle cx={200} cy={-118} r={30 + fire * 8} fill="#FFD27A" opacity={1 - fire / 16} filter="url(#gsB6)" /><circle cx={240 + fire * 8} cy={-130 - fire * 3} r={40 + fire * 6} fill="#BBB" opacity={(1 - fire / 16) * 0.6} filter="url(#gsB12)" /></g> : null}
  </g>
);
export const Ship: React.FC<{ x: number; base: number; s?: number; c?: string; t?: number; sails?: boolean }> = ({ x, base, s = 1, c = '#1A1A22', t = 0, sails = true }) => (
  <g transform={`translate(${x} ${base + Math.sin(t * 0.08) * 6}) rotate(${Math.sin(t * 0.06) * 1.5}) scale(${s})`}>
    <path d="M -300 -60 L 300 -60 L 250 20 L -260 20 Z" fill={c} stroke={BONE} strokeWidth={3} />
    {[-150, 0, 150].map((xx) => <g key={xx}><line x1={xx} y1={-60} x2={xx} y2={-380} stroke={c} strokeWidth={10} />{sails ? <path d={`M ${xx - 90} -340 Q ${xx} -300 ${xx + 90} -340 L ${xx + 80} -120 Q ${xx} -90 ${xx - 80} -120 Z`} fill="#D8D0BC" stroke="#8A8470" strokeWidth={3} opacity={0.92} /> : null}</g>)}
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-230 + i * 70} y={-44} width={22} height={18} fill="#FFD890" opacity={0.6} />)}
  </g>
);
export const Crate: React.FC<{ x: number; y: number; s?: number; text?: string; open?: number }> = ({ x, y, s = 1, text, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-100} width={240} height={200} fill="#8A6038" stroke={INK} strokeWidth={5} />
    {[-60, 0, 60].map((yy) => <line key={yy} x1={-120} y1={yy} x2={120} y2={yy} stroke="#5A3A20" strokeWidth={4} />)}
    <path d="M -120 -100 L 120 100 M 120 -100 L -120 100" stroke="#5A3A20" strokeWidth={6} opacity={0.5} />
    {text ? <text y={10} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={34} fill="#2A1A0A" opacity={0.75}>{text}</text> : null}
    {open > 0 ? <rect x={-124} y={-118} width={248} height={22} fill="#9A7048" stroke={INK} strokeWidth={4} transform={`rotate(${-50 * open} -124 -100)`} /> : <rect x={-124} y={-118} width={248} height={22} fill="#9A7048" stroke={INK} strokeWidth={4} />}
  </g>
);
export const Leg: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: boolean }> = ({ x, y, s = 1, rot = 0, glow }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow ? <circle cx={0} cy={60} r={160} fill={GOLD} opacity={0.25} filter="url(#gsB24)" style={scr} /> : null}
    <path d="M -34 -110 Q -40 -140 0 -142 Q 40 -140 34 -110 L 26 90 Q 22 120 0 122 Q -22 120 -26 90 Z" fill="#C8A070" stroke="#5A3A20" strokeWidth={5} />
    <path d="M -36 -100 L 36 -100 M -30 -60 L 30 -60" stroke="#7A5232" strokeWidth={6} />
    <path d="M -24 110 L -26 150 Q -30 170 0 172 L 70 172 Q 80 160 66 148 L 22 140 L 24 110 Z" fill="#2A1A10" stroke="#000" strokeWidth={4} />
    {[[-12, -20], [10, 20], [-8, 50]].map(([xx, yy], i) => <circle key={i} cx={xx} cy={yy} r={4} fill="#8A6038" opacity={0.6} />)}
  </g>
);
export const Coffin: React.FC<{ x: number; y: number; s?: number; open?: number; leg?: boolean }> = ({ x, y, s = 1, open = 0, leg }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 -40 L -120 -70 L 160 -60 L 180 -20 L 160 20 L -120 30 Z" fill="#3A2418" stroke={INK} strokeWidth={5} />
    {leg ? <g transform="rotate(-88) scale(0.42)"><Leg x={0} y={0} /></g> : null}
    <path d="M -160 -40 L -120 -70 L 160 -60 L 180 -20 Z" fill="#5A3A24" stroke={GOLD} strokeWidth={3} transform={`rotate(${-open * 30} -160 -40)`} opacity={1 - open * 0.2} />
  </g>
);
export const Soap: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-70} y={-34} width={140} height={68} rx={16} fill="#E8E0F4" stroke={INK} strokeWidth={4} /><rect x={-56} y={-22} width={112} height={44} rx={10} fill="none" stroke="#A8A0C0" strokeWidth={3} /><text y={8} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={20} fill="#6A6090">SOAP</text></g>
);
export const Can: React.FC<{ x: number; y: number; s?: number; label?: string; c?: string; rot?: number }> = ({ x, y, s = 1, label = 'BAKING POWDER', c = '#E8D8A8', rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-90} width={120} height={180} rx={10} fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-90} rx={60} ry={14} fill="#B8A878" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-30} width={120} height={60} fill={RED} />
    <text y={-6} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={label.length > 9 ? 15 : 22} fill="#FFF">{label.split(' ')[0]}</text>
    <text y={18} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={15} fill="#FFF">{label.split(' ').slice(1).join(' ')}</text>
  </g>
);
export const Envelope: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number; sticks?: number }> = ({ x, y, s = 1, rot = 0, open = 0, sticks = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {Array.from({ length: sticks }, (_, i) => <g key={i} transform={`translate(${-60 + i * 40} ${-70 - open * 70}) rotate(${-8 + i * 6}) scale(0.5)`}><Stick x={0} y={0} rot={90} c={i % 2 ? MINT : LEMON} /></g>)}
    <rect x={-140} y={-80} width={280} height={160} rx={8} fill="#F2EADA" stroke={INK} strokeWidth={5} />
    <path d={`M -140 -80 L 0 ${open > 0 ? -150 : 10} L 140 -80`} fill={open > 0 ? '#E4D8C0' : 'none'} stroke={INK} strokeWidth={5} />
    <rect x={70} y={-60} width={46} height={52} fill={RED} opacity={0.8} />
    {[0, 1, 2].map((i) => <line key={i} x1={-90} y1={20 + i * 18} x2={30} y2={20 + i * 18} stroke="#8A8070" strokeWidth={4} />)}
  </g>
);
export const Bottle: React.FC<{ x: number; y: number; s?: number; c?: string; label?: string }> = ({ x, y, s = 1, c = PINK, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 -40 L -40 90 Q -40 110 -20 110 L 20 110 Q 40 110 40 90 L 40 -40 Q 40 -60 16 -70 L 16 -110 L -16 -110 L -16 -70 Q -40 -60 -40 -40 Z" fill={c} stroke={INK} strokeWidth={5} opacity={0.95} />
    <rect x={-20} y={-130} width={40} height={24} fill="#5A3A20" stroke={INK} strokeWidth={4} />
    <rect x={-34} y={0} width={68} height={60} fill="#F4EEDC" stroke={INK} strokeWidth={3} />
    {label ? <text y={38} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={label.length > 5 ? 13 : 18} fill={INK}>{label}</text> : null}
    <path d="M -28 -30 L -28 80" stroke="#FFF" strokeWidth={6} opacity={0.3} />
  </g>
);
export const Ledger: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -220 -20 L 0 0 L 220 -20 L 220 120 L 0 140 L -220 120 Z" fill="#F2EADA" stroke={INK} strokeWidth={5} />
    <line x1={0} y1={0} x2={0} y2={140} stroke="#8A8070" strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><text x={-196} y={22 + i * 18} fontFamily="monospace" fontSize={13} fill="#4A4A6A">{(1234 + i * 837 + Math.floor(t)) % 9999}.00</text><text x={30} y={20 + i * 18} fontFamily="monospace" fontSize={13} fill="#4A4A6A">{(412 + i * 317) % 999}.50</text></g>)}
  </g>
);
export const Clock: React.FC<{ x: number; y: number; r?: number; h?: number; m?: number }> = ({ x, y, r = 70, h = 12, m = 0 }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#F2EADA" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={Math.cos((i / 12) * Math.PI * 2) * r * 0.8} y1={Math.sin((i / 12) * Math.PI * 2) * r * 0.8} x2={Math.cos((i / 12) * Math.PI * 2) * r * 0.92} y2={Math.sin((i / 12) * Math.PI * 2) * r * 0.92} stroke={INK} strokeWidth={4} />)}
    <line x1={0} y1={0} x2={Math.sin(((h % 12) / 12 + m / 720) * Math.PI * 2) * r * 0.5} y2={-Math.cos(((h % 12) / 12 + m / 720) * Math.PI * 2) * r * 0.5} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin((m / 60) * Math.PI * 2) * r * 0.75} y2={-Math.cos((m / 60) * Math.PI * 2) * r * 0.75} stroke={RED} strokeWidth={5} strokeLinecap="round" /></g>
);
/** A glass shop counter with jars; children sit on it. */
export const Counter2: React.FC<{ x?: number; y: number; w?: number; c?: string; jars?: string[] }> = ({ x = 960, y, w = 1300, c = '#6A3E22', jars = [] }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={300} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={x - w / 2 + 20} y={y + 30} width={w - 40} height={120} fill="#AEC8D0" opacity={0.25} stroke="#D8E8F0" strokeWidth={3} />
    <rect x={x - w / 2 - 20} y={y - 16} width={w + 40} height={22} fill="#8A5A34" stroke={INK} strokeWidth={5} />
    {jars.map((j, i) => <g key={i} transform={`translate(${x - w / 2 + 120 + i * ((w - 240) / Math.max(1, jars.length - 1))} ${y - 16})`}><path d="M -46 0 L -46 -110 Q -46 -130 -30 -134 L 30 -134 Q 46 -130 46 -110 L 46 0 Z" fill="#CFE6EE" opacity={0.45} stroke="#E8F4F8" strokeWidth={3} /><rect x={-38} y={-70} width={76} height={68} fill={j} opacity={0.8} /><rect x={-34} y={-150} width={68} height={18} fill="#5A3A20" /></g>)}
  </g>
);
export const Shelf: React.FC<{ x: number; y: number; w: number; items?: React.ReactNode; c?: string }> = ({ x, y, w, items, c = '#6A4428' }) => (
  <g><rect x={x} y={y} width={w} height={18} fill={c} stroke={INK} strokeWidth={4} /><path d={`M ${x + 20} ${y + 18} l 0 30 l 30 -30 M ${x + w - 20} ${y + 18} l 0 30 l -30 -30`} stroke={c} strokeWidth={8} fill="none" />{items}</g>
);
export const Window: React.FC<{ x: number; y: number; w: number; h: number; c?: string; frame?: string; panes?: number }> = ({ x, y, w, h, c = '#FFD890', frame = '#2A1A10', panes = 2 }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} stroke={frame} strokeWidth={10} />{Array.from({ length: panes - 1 }, (_, i) => <line key={i} x1={x + (w * (i + 1)) / panes} y1={y} x2={x + (w * (i + 1)) / panes} y2={y + h} stroke={frame} strokeWidth={6} />)}<line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={frame} strokeWidth={6} /><rect x={x} y={y} width={w} height={h} fill="#FFF" opacity={0.05} /></g>
);
/** A brick or wood wall band. */
export const Bricks: React.FC<{ x: number; y: number; w: number; h: number; c?: string; m?: string; seed?: string }> = ({ x, y, w, h, c = '#8A4A32', m = '#4A2418', seed = 'b' }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} />{Array.from({ length: Math.ceil(h / 34) }, (_, r) => <g key={r}><line x1={x} y1={y + r * 34} x2={x + w} y2={y + r * 34} stroke={m} strokeWidth={3} />{Array.from({ length: Math.ceil(w / 80) + 1 }, (_, i) => <line key={i} x1={x + i * 80 + (r % 2) * 40} y1={y + r * 34} x2={x + i * 80 + (r % 2) * 40} y2={y + r * 34 + 34} stroke={m} strokeWidth={3} />)}{Array.from({ length: 3 }, (_, i) => <rect key={`s${i}`} x={x + random(`${seed}${r}${i}`) * w} y={y + r * 34 + 4} width={60} height={26} fill="#000" opacity={0.08} />)}</g>)}</g>
);
export const Planks: React.FC<{ x: number; y: number; w: number; h: number; c?: string }> = ({ x, y, w, h, c = '#5A3A24' }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} />{Array.from({ length: Math.ceil(w / 70) }, (_, i) => <line key={i} x1={x + i * 70} y1={y} x2={x + i * 70} y2={y + h} stroke="#2A1A10" strokeWidth={4} opacity={0.6} />)}</g>
);
export const Lamp: React.FC<{ x: number; y: number; t: number; c?: string; s?: number }> = ({ x, y, t, c = '#FFD890', s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><line x1={0} y1={-400} x2={0} y2={-30} stroke="#2A2A30" strokeWidth={4} /><path d="M -50 0 L -30 -40 L 30 -40 L 50 0 Z" fill="#2A2A30" stroke={c} strokeWidth={2} /><circle cx={0} cy={6} r={14} fill={c} /><circle cx={0} cy={40} r={220} fill={c} opacity={0.18 + 0.02 * Math.sin(t * 0.3)} filter="url(#gsB48)" style={scr} /></g>
);
export const Desk: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 700, c = '#4A2E1C' }) => (
  <g><rect x={x - w / 2} y={y} width={w} height={26} fill={c} stroke={INK} strokeWidth={5} /><rect x={x - w / 2 + 20} y={y + 26} width={30} height={260} fill={c} stroke={INK} strokeWidth={4} /><rect x={x + w / 2 - 50} y={y + 26} width={30} height={260} fill={c} stroke={INK} strokeWidth={4} /></g>
);
/** A 1880s-1920s street front: shops with awnings and signs, lit windows. */
export const Storefront: React.FC<{ x: number; base: number; w?: number; sign: string; awn?: string; c?: string; lit?: boolean; door?: number }> = ({ x, base, w = 700, sign, awn = '#C83A3A', c = '#3A2A2A', lit = true, door = 0 }) => (
  <g>
    <rect x={x - w / 2} y={base - 520} width={w} height={520} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={x - w / 2 + 30} y={base - 500} width={w - 60} height={70} fill="#1A1410" stroke={GOLD} strokeWidth={3} />
    <text x={x} y={base - 452} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={42} fill={GOLD}>{sign}</text>
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${x - w / 2 + 10 + i * ((w - 20) / 6)} ${base - 420} l ${(w - 20) / 6} 0 l -10 70 l ${-(w - 20) / 6 + 20} 0 Z`} fill={i % 2 ? awn : '#F4EEDC'} stroke={INK} strokeWidth={3} />)}
    <Window x={x - w / 2 + 40} y={base - 330} w={w * 0.45} h={260} c={lit ? '#FFD890' : '#3A4A5A'} panes={3} />
    <rect x={x + w * 0.12} y={base - 330} width={w * 0.28} height={330} fill="#1A120C" stroke={INK} strokeWidth={6} />
    <rect x={x + w * 0.12} y={base - 330} width={w * 0.28 * (1 - door * 0.7)} height={330} fill="#4A2E1C" stroke={INK} strokeWidth={6} />
    {lit ? <rect x={x + w * 0.12} y={base - 330} width={w * 0.28 * door * 0.7} height={330} fill="#FFD890" opacity={0.25} transform={`translate(${w * 0.28 * (1 - door * 0.7)} 0)`} /> : null}
  </g>
);
export const Brownstones: React.FC<{ base: number; t: number; c?: string; lit?: string; n?: number; seed?: string }> = ({ base, t, c = '#2A1E24', lit = '#FFD890', n = 6, seed = 'bs' }) => (
  <g>{Array.from({ length: n }, (_, i) => { const w = LW / n + 20, x = i * (LW / n) - 10, h = 500 + random(`${seed}h${i}`) * 140; return <g key={i}>
    <rect x={x} y={base - h} width={w} height={h} fill={i % 2 ? c : '#33242A'} stroke="#140E12" strokeWidth={4} />
    <rect x={x - 6} y={base - h - 18} width={w + 12} height={22} fill="#1A1216" />
    {Array.from({ length: 6 }, (_, q) => { const on = random(`${seed}w${i}${q}`) < 0.55; return <rect key={q} x={x + 30 + (q % 3) * (w - 60) / 3} y={base - h + 50 + Math.floor(q / 3) * 130} width={(w - 120) / 3} height={90} fill={on ? lit : '#14101A'} opacity={on ? 0.8 + 0.1 * Math.sin(t * 0.05 + q) : 1} />; })}
    <path d={`M ${x + w / 2 - 60} ${base} L ${x + w / 2 - 40} ${base - 70} L ${x + w / 2 + 40} ${base - 70} L ${x + w / 2 + 60} ${base} Z`} fill="#1A1216" /></g>; })}</g>
);
export const StreetLamp: React.FC<{ x: number; base: number; t: number; h?: number; c?: string }> = ({ x, base, t, h = 420, c = '#FFD890' }) => (
  <g><rect x={x - 7} y={base - h} width={14} height={h} fill="#14141A" /><path d={`M ${x - 26} ${base - h} L ${x + 26} ${base - h} L ${x + 18} ${base - h - 50} L ${x - 18} ${base - h - 50} Z`} fill={c} stroke="#14141A" strokeWidth={4} /><circle cx={x} cy={base - h - 24} r={160} fill={c} opacity={0.22 + 0.03 * Math.sin(t * 0.2)} filter="url(#gsB48)" style={scr} /><ellipse cx={x} cy={base + 4} rx={150} ry={24} fill={c} opacity={0.18} filter="url(#gsB12)" /></g>
);
export const Cobbles: React.FC<{ y: number; c?: string; seed?: string }> = ({ y, c = '#2A2228', seed = 'cb' }) => (
  <g><rect x={-400} y={y} width={LW + 800} height={600} fill={c} />{Array.from({ length: 90 }, (_, i) => <ellipse key={i} cx={random(`${seed}x${i}`) * LW} cy={y + 20 + random(`${seed}y${i}`) * 200} rx={26} ry={9} fill="#000" opacity={0.18} />)}</g>
);
export const Factory: React.FC<{ x: number; base: number; s?: number; sign?: string; t: number; c?: string }> = ({ x, base, s = 1, sign, t, c = '#4A2A22' }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    {[-250, -60].map((cx, i) => <g key={i}><rect x={cx} y={-640} width={60} height={300} fill="#3A221C" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((q) => { const k = ((t * 0.6 + q * 25 + i * 10) % 75) / 75; return <circle key={q} cx={cx + 30 + k * 60} cy={-660 - k * 220} r={30 + k * 50} fill="#6A6A72" opacity={(1 - k) * 0.4} filter="url(#gsB12)" />; })}</g>)}
    <path d="M -420 0 L -420 -360 L -300 -440 L -180 -360 L -60 -440 L 60 -360 L 180 -440 L 300 -360 L 420 -360 L 420 0 Z" fill={c} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-380 + (i % 6) * 128} y={-300 + Math.floor(i / 6) * 130} width={80} height={90} fill="#FFD890" opacity={0.75} stroke={INK} strokeWidth={4} />)}
    {sign ? <g><rect x={-300} y={-420} width={600} height={60} fill="#1A1410" stroke={GOLD} strokeWidth={3} /><text y={-378} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={36} fill={GOLD}>{sign}</text></g> : null}
  </g>
);
export const Truck: React.FC<{ x: number; base: number; s?: number; t?: number; c?: string; star?: boolean; dir?: number }> = ({ x, base, s = 1, t = 0, c = '#3A4A2A', star = true, dir = 1 }) => (
  <g transform={`translate(${x} ${base}) scale(${s * dir} ${s})`}>
    <path d="M -360 -60 L -360 -300 L 120 -300 L 120 -60 Z" fill={c} stroke={INK} strokeWidth={6} />
    <path d="M -360 -300 Q -120 -360 120 -300" fill="#4A5A3A" stroke={INK} strokeWidth={6} />
    <path d="M 120 -60 L 120 -240 L 260 -240 L 320 -150 L 330 -60 Z" fill={c} stroke={INK} strokeWidth={6} />
    <rect x={150} y={-220} width={90} height={70} fill="#8AA0A8" opacity={0.5} />
    {star ? <path d="M -120 -220 l 14 40 h 42 l -34 26 l 13 41 l -35 -25 l -35 25 l 13 -41 l -34 -26 h 42 Z" fill="#F4EEDC" /> : null}
    {[-260, 200].map((wx) => <Wheel key={wx} x={wx} y={-30} r={56} spin={t * 8} />)}
  </g>
);
export const Train: React.FC<{ x: number; base: number; s?: number; t?: number; cars?: number; steam?: boolean; c?: string }> = ({ x, base, s = 1, t = 0, cars = 2, steam = true, c = '#1E1E26' }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <path d="M 0 -60 L 0 -260 L 160 -260 L 160 -330 L 260 -330 L 260 -200 L 420 -200 L 460 -60 Z" fill={c} stroke={BONE} strokeWidth={3} />
    <rect x={300} y={-300} width={40} height={100} fill={c} stroke={BONE} strokeWidth={3} />
    {steam ? [0, 1, 2, 3].map((q) => { const k = ((t + q * 12) % 48) / 48; return <circle key={q} cx={320 - k * 260} cy={-320 - k * 150} r={30 + k * 70} fill="#D8D8DC" opacity={(1 - k) * 0.5} filter="url(#gsB12)" />; }) : null}
    {Array.from({ length: cars }, (_, i) => <g key={i}><rect x={-20 - (i + 1) * 420} y={-280} width={400} height={220} rx={10} fill={c} stroke={BONE} strokeWidth={3} />{[0, 1, 2, 3].map((q) => <rect key={q} x={-(i + 1) * 420 + 20 + q * 92} y={-250} width={60} height={70} fill="#FFD890" opacity={0.7} />)}</g>)}
    {Array.from({ length: cars * 2 + 3 }, (_, i) => <circle key={i} cx={420 - i * 210} cy={-40} r={40} fill="#14141A" stroke={BONE} strokeWidth={3} />)}
  </g>
);
export const Monitor: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; c?: string }> = ({ x, y, s = 1, children, c = '#0A1420' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-300} y={-190} width={600} height={380} rx={16} fill="#1A1A22" stroke="#4A4A5A" strokeWidth={6} /><rect x={-276} y={-166} width={552} height={332} fill={c} />{children}<rect x={-40} y={190} width={80} height={60} fill="#2A2A32" /><rect x={-120} y={246} width={240} height={16} rx={6} fill="#2A2A32" /></g>
);
export const Paper: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; title?: string; lines?: number; c?: string; children?: React.ReactNode; s?: number }> = ({ x, y, w = 520, h = 640, rot = -3, title, lines = 8, c = '#F2EADA', children, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} fill="#000" opacity={0.3} filter="url(#gsB6)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={c} stroke="#8A8070" strokeWidth={3} />
    {title ? <text y={-h / 2 + 70} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={title.length > 16 ? 30 : 42} fill={INK}>{title}</text> : null}
    {Array.from({ length: lines }, (_, i) => <line key={i} x1={-w / 2 + 50} y1={-h / 2 + 130 + i * 44} x2={w / 2 - 50 - (i % 3) * 40} y2={-h / 2 + 130 + i * 44} stroke="#A89E88" strokeWidth={6} />)}
    {children}
  </g>
);
export const Card: React.FC<{ t: number; x: number; y: number; w?: number; h?: number; title?: string; c?: string; children?: React.ReactNode; rot?: number }> = ({ t, x, y, w = 560, h = 400, title, c = '#E8D8B0', children, rot = -2 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${popIn(t, 7)})`}>
    <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} rx={16} fill="#000" opacity={0.35} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={c} stroke={INK} strokeWidth={6} />
    {title ? <text y={-h / 2 + 60} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={40} fill={INK}>{title}</text> : null}
    {children}
  </g>
);
export const Frame: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; c?: string; id: string }> = ({ x, y, w, h, children, c = '#C8A060', id }) => (
  <g><defs><clipPath id={`fr${id}`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs><rect x={x - 18} y={y - 18} width={w + 36} height={h + 36} fill={c} stroke={INK} strokeWidth={6} /><g clipPath={`url(#fr${id})`}>{children}</g></g>
);
/** Tooth: a cartoon molar (for toothache, dentists). */
export const Tooth: React.FC<{ x: number; y: number; s?: number; hurt?: number }> = ({ x, y, s = 1, hurt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {hurt > 0 ? <circle r={140} fill={RED} opacity={0.3 * hurt} filter="url(#gsB24)" style={scr} /> : null}
    <path d="M -70 -60 Q -80 -110 -30 -100 Q 0 -90 30 -100 Q 80 -110 70 -60 Q 66 0 50 60 Q 40 100 26 60 Q 12 20 0 22 Q -12 20 -26 60 Q -40 100 -50 60 Q -66 0 -70 -60 Z" fill="#F4F0E6" stroke={INK} strokeWidth={6} />
  </g>
);
export const Wrapper: React.FC<{ x: number; y: number; s?: number; rot?: number; label?: string; c?: string }> = ({ x, y, s = 1, rot = 0, label = 'GUM', c = '#E8E0D0' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M -140 -40 L 140 -46 L 136 44 L -136 40 Z" fill={c} stroke={INK} strokeWidth={4} /><path d="M -140 -40 L -120 -20 L -136 0 L -118 20 L -136 40" fill="none" stroke="#8A8070" strokeWidth={3} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={36} fill="#8A8070" opacity={0.7}>{label}</text></g>
);
