import React from 'react';
import { random } from 'remotion';

// "Toon silhouettes" (the user's reference thumbnail, Dec 2026): solid black cartoon people with a big readable face:
// white eyes with black pupils that look somewhere, white eyebrows, a white mouth with teeth lines; real hands with
// fingers; clothes shown only by dark-grey fold lines; coloured accents only on gear (a Roman helmet's metal and red
// crest). Rim light in the scene's light colour and a soft contact shadow.
// Use: <Toon x feet t pose face kind hair hat look sit /> ; <ToonRow> for a seated or standing crowd with seeded variety.
// Feet are at (x, feet); a standing figure is about 470 px tall at s = 1, a seated one about 420 (seat at feet-130).
// Animate only from t (the frame): breathing, blinks, talking mouths and waves are deterministic.

export const INKB = '#09090D';
const FOLD = '#2E2E3A';
const WH = '#FFFFFF';

export type ToonPose = 'stand' | 'talk' | 'raise' | 'point' | 'shock' | 'shrug' | 'cover' | 'wave' | 'cross' | 'lap' | 'hold';
export type ToonFace = 'neutral' | 'happy' | 'laugh' | 'grin' | 'worried' | 'shock' | 'scared' | 'sad' | 'angry' | 'disgust' | 'talk' | 'smug' | 'sleep';
export type ToonKind = 'toga' | 'tunic' | 'robe' | 'dress' | 'coat' | 'modern' | 'worker';
export type ToonHair = 'bald' | 'short' | 'curly' | 'bun' | 'long' | 'spiky' | 'beard';
export type ToonHat = 'none' | 'helmet' | 'tricorn' | 'top' | 'cap' | 'hood' | 'wreath' | 'brim' | 'crown';

type P = { x: number; y: number };
const pt = (x: number, y: number): P => ({ x, y });

/** An open hand (palm + four fingers + thumb) or a fist, pointing along angle a (degrees, 0 = right). */
const Hand: React.FC<{ at: P; a: number; open?: boolean; fill: string; mirror?: boolean }> = ({ at, a, open = true, fill, mirror }) => (
  <g transform={`translate(${at.x} ${at.y}) rotate(${a}) scale(1 ${mirror ? -1 : 1})`} fill={fill} stroke={fill} strokeLinecap="round">
    <ellipse cx={4} cy={0} rx={19} ry={17} stroke="none" />
    {open ? (
      <g strokeWidth={9} fill="none">
        {[-13, -4, 5, 13].map((o, i) => <path key={i} d={`M 14 ${o * 0.8} L ${32 + (i === 1 || i === 2 ? 5 : 0)} ${o * 1.45}`} />)}
        <path d="M 2 -14 L 16 -30" />
      </g>
    ) : <path d="M 4 -16 L 16 -22" strokeWidth={9} fill="none" />}
  </g>
);

/** An arm from shoulder s to hand h, bent with the elbow pushed out by `bend`. */
const Arm: React.FC<{ s: P; h: P; bend: number; fill: string; w?: number }> = ({ s, h, bend, fill, w = 26 }) => {
  const mx = (s.x + h.x) / 2, my = (s.y + h.y) / 2, dx = h.x - s.x, dy = h.y - s.y, L = Math.hypot(dx, dy) || 1;
  const e = pt(mx - (dy / L) * bend, my + (dx / L) * bend);
  return <path d={`M ${s.x} ${s.y} Q ${e.x} ${e.y} ${h.x} ${h.y}`} stroke={fill} strokeWidth={w} fill="none" strokeLinecap="round" />;
};

/** Deterministic blink: 0 open, 1 shut. */
const blinkAt = (t: number, seed: string) => {
  const per = 70 + random(`${seed}p`) * 70, ph = random(`${seed}o`) * per;
  const d = (t + ph) % per;
  return d < 5 ? [0.5, 1, 1, 0.6, 0.2][d | 0] : 0;
};

export const Toon: React.FC<{
  x: number; feet: number; t: number; s?: number; flip?: boolean; seed?: string;
  pose?: ToonPose; face?: ToonFace; kind?: ToonKind; hair?: ToonHair; hat?: ToonHat;
  sit?: boolean; look?: [number, number]; rim?: string; shadow?: boolean; hold?: React.ReactNode; lean?: number; fat?: number;
}> = ({ x, feet, t, s = 1, flip, seed = 'tn', pose = 'stand', face = 'neutral', kind = 'tunic', hair = 'short', hat = 'none', sit, look = [0.3, 0.1], rim = '#FFC870', shadow = true, hold, lean = 0, fat = 1 }) => {
  const br = Math.sin(t * 0.09 + random(`${seed}b`) * 6) * 2.5;
  const H = sit ? -130 : -150;                 // hip height
  const sh = H - 165 + br;                     // shoulder line
  const hc = pt(lean, H - 248 + br);           // head centre
  const bw = 54 * fat;                         // half shoulder width
  const SL = pt(-bw + 6 + lean * 0.6, sh + 6), SR = pt(bw - 6 + lean * 0.6, sh + 6);
  const wv = Math.sin(t * 0.5 + random(`${seed}w`) * 6);
  const tk = Math.sin(t * 0.35 + random(`${seed}t`) * 6);
  // hands: [left, right] positions, angles, open?
  const hands: [P, number, boolean, P, number, boolean, number] = (() => {
    switch (pose) {
      case 'talk': return [pt(-92, H - 70 + tk * 6), 200, true, pt(96, H - 80 - tk * 6), -20, true, 22];
      case 'raise': return [pt(-66, H + (sit ? -10 : 20)), 100, true, pt(78, sh - 190), -80, false, -18];
      case 'hold': return [pt(-66, H + (sit ? -10 : 20)), 100, true, pt(92, H - 60), -10, false, 20];
      case 'point': return [pt(-66, H + 20), 100, true, pt(178, sh - 30), -8, true, -10];
      case 'shock': return [pt(-112, sh - 110), 240, true, pt(112, sh - 110), -60, true, -26];
      case 'shrug': return [pt(-118, H - 70), 190, true, pt(118, H - 70), -10, true, -20];
      case 'cover': return [pt(-66, H + 20), 100, true, pt(18, hc.y + 34), 200, true, 30];
      case 'wave': return [pt(-66, H + 20), 100, true, pt(110 + wv * 16, sh - 160), -80 + wv * 14, true, -16];
      case 'cross': return [pt(34, H - 70), 0, false, pt(-34, H - 60), 180, false, 34];
      case 'lap': return [pt(-30, H - 8), 20, false, pt(46, H - 10), -10, false, 18];
      default: return sit ? [pt(-40, H - 6), 40, false, pt(52, H - 8), -10, false, 18] : [pt(-64, H + 22), 100, false, pt(64, H + 22), 80, false, 10];
    }
  })();
  const [hL, aL, oL, hR, aR, oR, bend] = hands;
  const long = kind === 'toga' || kind === 'robe' || kind === 'dress';
  const hem = H + (kind === 'dress' || kind === 'robe' ? 140 : kind === 'toga' ? (sit ? 30 : 100) : kind === 'coat' ? 70 : 30);

  const body = (fill: string, extra = 0) => (
    <g fill={fill} stroke={fill} strokeLinejoin="round" strokeLinecap="round">
      {/* legs */}
      {sit ? (
        <g fill="none">
          {[0, 26].map((o) => <g key={o}><path d={`M ${-6 + o} ${H + 8} L ${96 + o} ${H + 10}`} strokeWidth={46 + extra} /><path d={`M ${96 + o} ${H + 10} Q ${104 + o} ${H / 2} ${100 + o} -14`} strokeWidth={36 + extra} /></g>)}
        </g>
      ) : (
        <g fill="none"><path d={`M -20 ${H} Q -24 ${H / 2} -24 -14`} strokeWidth={36 + extra} /><path d={`M 20 ${H} Q 24 ${H / 2} 24 -14`} strokeWidth={36 + extra} /></g>
      )}
      {sit ? <g stroke="none"><ellipse cx={112} cy={-9} rx={30 + extra / 2} ry={13 + extra / 2} /><ellipse cx={140} cy={-9} rx={30 + extra / 2} ry={13 + extra / 2} /></g>
        : <g stroke="none"><ellipse cx={-32} cy={-9} rx={30 + extra / 2} ry={13 + extra / 2} /><ellipse cx={32} cy={-9} rx={30 + extra / 2} ry={13 + extra / 2} /></g>}
      {/* torso */}
      <path strokeWidth={4 + extra} d={`M ${SL.x - 8} ${sh + 22} Q ${SL.x - 8} ${sh - 8} ${SL.x + 22} ${sh - 8} L ${SR.x - 22} ${sh - 8} Q ${SR.x + 8} ${sh - 8} ${SR.x + 8} ${sh + 22} C ${bw + 10} ${H - 70} ${bw * (long ? 1.1 : 0.98) + 4} ${(sit ? H + 20 : hem) - 40} ${bw * (long ? 1.1 : 0.96)} ${sit ? H + 24 : hem} Q 0 ${(sit ? H + 24 : hem) + 12} ${-bw * (long ? 1.1 : 0.96)} ${sit ? H + 24 : hem} C ${-bw * (long ? 1.1 : 0.98) - 4} ${(sit ? H + 20 : hem) - 40} ${-bw - 10} ${H - 70} ${SL.x - 8} ${sh + 22} Z`} />
      {sit ? <path strokeWidth={4 + extra} d={`M ${-bw * 0.9} ${H - 14} L 120 ${H - 16} Q 146 ${H - 14} 146 ${H + 14} L ${long ? 150 : 138} ${long ? Math.min(-40, hem + 40) : H + 34} L ${long ? 70 : -bw * 0.9} ${long ? Math.min(-40, hem + 40) : H + 34} Z`} /> : null}
      {/* neck + head + ears */}
      <rect x={-15 + lean * 0.5} y={hc.y + 30} width={30} height={sh - hc.y - 26} stroke="none" />
      <ellipse cx={hc.x} cy={hc.y} rx={54 + extra / 2} ry={58 + extra / 2} stroke="none" />
      <ellipse cx={hc.x - 52} cy={hc.y + 6} rx={10 + extra / 2} ry={15 + extra / 2} stroke="none" />
      <ellipse cx={hc.x + 52} cy={hc.y + 6} rx={10 + extra / 2} ry={15 + extra / 2} stroke="none" />
      {/* hair */}
      {hair === 'curly' ? [-44, -24, 0, 24, 44, -50, 50].map((k, i) => <circle key={i} cx={hc.x + k} cy={hc.y - 46 + Math.abs(k) * 0.35 + (i > 4 ? 26 : 0)} r={17 + extra / 2} stroke="none" />) : null}
      {hair === 'short' ? <path d={`M ${hc.x - 56} ${hc.y - 4} Q ${hc.x - 60} ${hc.y - 70} ${hc.x} ${hc.y - 66} Q ${hc.x + 60} ${hc.y - 70} ${hc.x + 56} ${hc.y - 4} L ${hc.x + 44} ${hc.y - 30} L ${hc.x - 44} ${hc.y - 30} Z`} strokeWidth={4 + extra} /> : null}
      {hair === 'spiky' ? <path d={`M ${hc.x - 54} ${hc.y - 16} L ${hc.x - 62} ${hc.y - 60} L ${hc.x - 30} ${hc.y - 56} L ${hc.x - 22} ${hc.y - 84} L ${hc.x + 4} ${hc.y - 62} L ${hc.x + 26} ${hc.y - 86} L ${hc.x + 32} ${hc.y - 56} L ${hc.x + 62} ${hc.y - 58} L ${hc.x + 54} ${hc.y - 16} Z`} strokeWidth={4 + extra} /> : null}
      {hair === 'bun' ? <g stroke="none"><circle cx={hc.x} cy={hc.y - 70} r={24 + extra / 2} /><path d={`M ${hc.x - 58} ${hc.y + 10} Q ${hc.x - 62} ${hc.y - 66} ${hc.x} ${hc.y - 64} Q ${hc.x + 62} ${hc.y - 66} ${hc.x + 58} ${hc.y + 10} Z`} /></g> : null}
      {hair === 'long' ? <path d={`M ${hc.x - 60} ${hc.y + 70} Q ${hc.x - 70} ${hc.y - 70} ${hc.x} ${hc.y - 66} Q ${hc.x + 70} ${hc.y - 70} ${hc.x + 60} ${hc.y + 70} Z`} strokeWidth={4 + extra} /> : null}
      {hair === 'beard' ? <path d={`M ${hc.x - 50} ${hc.y + 8} Q ${hc.x - 44} ${hc.y + 96} ${hc.x} ${hc.y + 100} Q ${hc.x + 44} ${hc.y + 96} ${hc.x + 50} ${hc.y + 8} Z`} strokeWidth={4 + extra} /> : null}
      {/* hats (silhouette parts; the helmet's colour is drawn separately) */}
      {hat === 'tricorn' ? <path d={`M ${hc.x - 92} ${hc.y - 34} Q ${hc.x} ${hc.y - 4} ${hc.x + 92} ${hc.y - 34} L ${hc.x + 50} ${hc.y - 104} Q ${hc.x} ${hc.y - 80} ${hc.x - 50} ${hc.y - 104} Z`} strokeWidth={6 + extra} /> : null}
      {hat === 'top' ? <g strokeWidth={4 + extra}><rect x={hc.x - 80} y={hc.y - 52} width={160} height={14} rx={6} /><rect x={hc.x - 44} y={hc.y - 170} width={88} height={124} rx={6} /></g> : null}
      {hat === 'brim' ? <g strokeWidth={4 + extra}><ellipse cx={hc.x} cy={hc.y - 44} rx={92} ry={14} /><path d={`M ${hc.x - 46} ${hc.y - 44} Q ${hc.x - 46} ${hc.y - 112} ${hc.x} ${hc.y - 112} Q ${hc.x + 46} ${hc.y - 112} ${hc.x + 46} ${hc.y - 44} Z`} /></g> : null}
      {hat === 'cap' ? <g strokeWidth={4 + extra}><path d={`M ${hc.x - 56} ${hc.y - 28} Q ${hc.x - 56} ${hc.y - 92} ${hc.x} ${hc.y - 92} Q ${hc.x + 56} ${hc.y - 92} ${hc.x + 56} ${hc.y - 28} Z`} /><path d={`M ${hc.x + 30} ${hc.y - 30} L ${hc.x + 112} ${hc.y - 20} L ${hc.x + 40} ${hc.y - 46} Z`} /></g> : null}
      {hat === 'hood' ? <path d={`M ${hc.x - 74} ${hc.y + 70} Q ${hc.x - 84} ${hc.y - 96} ${hc.x} ${hc.y - 98} Q ${hc.x + 84} ${hc.y - 96} ${hc.x + 74} ${hc.y + 70} Z`} strokeWidth={4 + extra} /> : null}
      {/* arms + hands (in front of the torso) */}
      <Arm s={SL} h={hL} bend={-bend} fill={fill} w={26 + extra} />
      <Arm s={SR} h={hR} bend={bend} fill={fill} w={26 + extra} />
      <Hand at={hL} a={aL} open={oL} fill={fill} mirror />
      <Hand at={hR} a={aR} open={oR} fill={fill} />
    </g>
  );

  // clothes as dark-grey fold lines on the black
  const folds = (
    <g stroke={FOLD} strokeWidth={4} fill="none" strokeLinecap="round">
      {kind === 'toga' ? <g><path d={`M ${SL.x + 6} ${sh + 6} Q ${10} ${H - 70} ${bw * 0.85} ${H + 10}`} strokeWidth={6} /><path d={`M ${SL.x + 20} ${sh + 30} Q ${20} ${H - 40} ${bw * 0.7} ${H + 30}`} /><path d={`M -20 ${H + 20} L -26 ${hem - 6}`} /><path d={`M 10 ${H + 30} L 14 ${hem - 6}`} /></g> : null}
      {kind === 'tunic' ? <g><path d={`M ${-bw * 0.85} ${H - 6} Q 0 ${H + 4} ${bw * 0.85} ${H - 6}`} strokeWidth={7} /><path d={`M -14 ${sh + 4} L 0 ${sh + 30} L 14 ${sh + 4}`} /><path d={`M -24 ${H + 10} L -28 ${hem - 4}`} /><path d={`M 22 ${H + 10} L 26 ${hem - 4}`} /></g> : null}
      {kind === 'robe' || kind === 'dress' ? <g><path d={`M -14 ${sh + 4} Q 0 ${sh + 22} 14 ${sh + 4}`} /><path d={`M -30 ${H} L -42 ${hem - 6}`} /><path d={`M 0 ${H + 10} L 0 ${hem - 6}`} /><path d={`M 30 ${H} L 42 ${hem - 6}`} /></g> : null}
      {kind === 'coat' || kind === 'modern' || kind === 'worker' ? <g><path d={`M -20 ${sh + 2} L 0 ${sh + 44} L 20 ${sh + 2}`} /><path d={`M 0 ${sh + 44} L 0 ${hem - 4}`} />{[0, 1, 2].map((k) => <circle key={k} cx={8} cy={sh + 70 + k * 34} r={3} fill={FOLD} />)}</g> : null}
      {kind === 'worker' ? <path d={`M ${-bw * 0.8} ${sh + 30} L ${bw * 0.8} ${H - 10}`} strokeWidth={8} /> : null}
    </g>
  );

  // the face
  const ey = hc.y - 4, ex = 21, b = blinkAt(t, seed);
  const big = face === 'shock' || face === 'scared';
  const [lx, ly] = look;
  const eye = (cx: number) => face === 'sleep' || b > 0.8
    ? <path key={cx} d={`M ${cx - 12} ${ey} Q ${cx} ${ey + 7} ${cx + 12} ${ey}`} stroke={WH} strokeWidth={5} fill="none" strokeLinecap="round" />
    : face === 'laugh' || face === 'smug' && cx < hc.x
      ? <path key={cx} d={`M ${cx - 12} ${ey + 4} Q ${cx} ${ey - 10} ${cx + 12} ${ey + 4}`} stroke={WH} strokeWidth={6} fill="none" strokeLinecap="round" />
      : <g key={cx}>
        <ellipse cx={cx} cy={ey} rx={big ? 15 : 12.5} ry={(big ? 18 : 15) * (1 - b * 0.9)} fill={WH} />
        <circle cx={cx + lx * 5} cy={ey + ly * 5} r={big ? 4.5 : 6.5} fill={INKB} />
      </g>;
  const brow = (() => {
    const L = hc.x - ex, R = hc.x + ex, y = ey - 26;
    switch (face) {
      case 'worried': case 'sad': case 'scared': return `M ${L - 14} ${y + 4} L ${L + 10} ${y - 6} M ${R + 14} ${y + 4} L ${R - 10} ${y - 6}`;
      case 'angry': return `M ${L - 14} ${y - 6} L ${L + 12} ${y + 6} M ${R + 14} ${y - 6} L ${R - 12} ${y + 6}`;
      case 'shock': return `M ${L - 12} ${y - 10} Q ${L} ${y - 18} ${L + 12} ${y - 10} M ${R - 12} ${y - 10} Q ${R} ${y - 18} ${R + 12} ${y - 10}`;
      case 'disgust': case 'smug': return `M ${L - 12} ${y + 2} L ${L + 12} ${y + 4} M ${R - 12} ${y - 10} Q ${R} ${y - 16} ${R + 12} ${y - 8}`;
      case 'sleep': return '';
      default: return `M ${L - 12} ${y - 2} Q ${L} ${y - 8} ${L + 12} ${y - 2} M ${R - 12} ${y - 2} Q ${R} ${y - 8} ${R + 12} ${y - 2}`;
    }
  })();
  const my = hc.y + 30, mx = hc.x;
  const mouth = (() => {
    switch (face) {
      case 'happy': return <g><path d={`M ${mx - 24} ${my - 4} Q ${mx} ${my + 26} ${mx + 24} ${my - 4} Z`} fill={WH} /><path d={`M ${mx - 20} ${my + 2} L ${mx + 20} ${my + 2}`} stroke={INKB} strokeWidth={2.5} /></g>;
      case 'laugh': return <g><path d={`M ${mx - 28} ${my - 6} Q ${mx} ${my + 40} ${mx + 28} ${my - 6} Z`} fill={WH} /><path d={`M ${mx - 24} ${my + 2} L ${mx + 24} ${my + 2}`} stroke={INKB} strokeWidth={3} /><path d={`M ${mx - 12} ${my + 18} Q ${mx} ${my + 10} ${mx + 12} ${my + 18}`} fill={INKB} /></g>;
      case 'grin': return <g><rect x={mx - 26} y={my - 6} width={52} height={20} rx={10} fill={WH} /><path d={`M ${mx - 24} ${my + 4} L ${mx + 24} ${my + 4} ${[-12, 0, 12].map((k) => `M ${mx + k} ${my - 4} L ${mx + k} ${my + 12}`).join(' ')}`} stroke={INKB} strokeWidth={2.5} /></g>;
      case 'worried': case 'angry': return <g><path d={face === 'worried' ? `M ${mx - 26} ${my + 10} Q ${mx} ${my - 8} ${mx + 26} ${my + 10} L ${mx + 22} ${my + 22} Q ${mx} ${my + 10} ${mx - 22} ${my + 22} Z` : `M ${mx - 24} ${my} L ${mx + 24} ${my} L ${mx + 20} ${my + 18} L ${mx - 20} ${my + 18} Z`} fill={WH} /><path d={`M ${mx - 22} ${my + (face === 'worried' ? 12 : 9)} L ${mx + 22} ${my + (face === 'worried' ? 12 : 9)} ${[-10, 0, 10].map((k) => `M ${mx + k} ${my + 2} L ${mx + k} ${my + 20}`).join(' ')}`} stroke={INKB} strokeWidth={2.5} /></g>;
      case 'shock': case 'scared': return <g><ellipse cx={mx} cy={my + 8} rx={face === 'shock' ? 15 : 12} ry={face === 'shock' ? 20 : 13} fill={WH} /><ellipse cx={mx} cy={my + 11} rx={face === 'shock' ? 9 : 7} ry={face === 'shock' ? 12 : 7} fill="#3A1014" /></g>;
      case 'sad': return <path d={`M ${mx - 18} ${my + 12} Q ${mx} ${my - 2} ${mx + 18} ${my + 12}`} stroke={WH} strokeWidth={5} fill="none" strokeLinecap="round" />;
      case 'disgust': return <g><path d={`M ${mx - 22} ${my + 6} q 7 -8 14 0 q 7 8 14 0 q 7 -8 14 0`} stroke={WH} strokeWidth={5} fill="none" strokeLinecap="round" /><path d={`M ${mx + 2} ${my + 8} q 6 16 14 4`} fill="#E07A86" /></g>;
      case 'smug': return <path d={`M ${mx - 18} ${my + 4} Q ${mx + 4} ${my + 14} ${mx + 22} ${my - 4}`} stroke={WH} strokeWidth={5} fill="none" strokeLinecap="round" />;
      case 'talk': { const o = Math.max(0, Math.sin(t * 0.9 + random(`${seed}m`) * 6)) * 14; return <g><ellipse cx={mx} cy={my + 6} rx={18} ry={3 + o} fill={WH} /><ellipse cx={mx} cy={my + 8} rx={12} ry={Math.max(0.5, o - 4)} fill="#3A1014" /></g>; }
      case 'sleep': return <ellipse cx={mx} cy={my + 6} rx={6} ry={4} fill={WH} />;
      default: return <path d={`M ${mx - 13} ${my + 6} L ${mx + 13} ${my + 6}`} stroke={WH} strokeWidth={5} strokeLinecap="round" />;
    }
  })();

  // coloured gear
  const gear = (
    <g>
      {hat === 'helmet' ? (
        <g>
          <path d={`M ${hc.x - 58} ${hc.y - 66} Q ${hc.x - 50} ${hc.y - 150} ${hc.x + 4} ${hc.y - 150} Q ${hc.x + 60} ${hc.y - 150} ${hc.x + 58} ${hc.y - 66} Q ${hc.x} ${hc.y - 98} ${hc.x - 58} ${hc.y - 66} Z`} fill="#D6283A" stroke="#7A0F1C" strokeWidth={3} />
          {[-40, -24, -8, 8, 24, 40].map((k) => <path key={k} d={`M ${hc.x + k * 0.9} ${hc.y - 86 - (40 - Math.abs(k)) * 0.3} L ${hc.x + k * 1.15} ${hc.y - 140 + Math.abs(k) * 0.7}`} stroke="#9C1626" strokeWidth={3} strokeLinecap="round" />)}
          <path d={`M ${hc.x - 62} ${hc.y + 6} Q ${hc.x - 66} ${hc.y - 76} ${hc.x} ${hc.y - 80} Q ${hc.x + 66} ${hc.y - 76} ${hc.x + 62} ${hc.y + 6} L ${hc.x + 50} ${hc.y - 24} L ${hc.x - 50} ${hc.y - 24} Z`} fill="#6E6F7A" stroke="#2A2A33" strokeWidth={4} />
          <path d={`M ${hc.x - 58} ${hc.y - 28} L ${hc.x + 58} ${hc.y - 28}`} stroke="#B9BAC4" strokeWidth={6} strokeLinecap="round" />
          <path d={`M ${hc.x - 40} ${hc.y - 66} Q ${hc.x} ${hc.y - 78} ${hc.x + 30} ${hc.y - 66}`} stroke="#B9BAC4" strokeWidth={4} fill="none" opacity={0.7} />
          <path d={`M ${hc.x - 60} ${hc.y - 20} Q ${hc.x - 70} ${hc.y + 30} ${hc.x - 48} ${hc.y + 52} L ${hc.x - 40} ${hc.y + 20} Z`} fill="#6E6F7A" stroke="#2A2A33" strokeWidth={3} />
          <path d={`M ${hc.x + 60} ${hc.y - 20} Q ${hc.x + 70} ${hc.y + 30} ${hc.x + 48} ${hc.y + 52} L ${hc.x + 40} ${hc.y + 20} Z`} fill="#6E6F7A" stroke="#2A2A33" strokeWidth={3} />
        </g>
      ) : null}
      {hat === 'wreath' ? [-48, -34, -20, 20, 34, 48].map((k) => <ellipse key={k} cx={hc.x + k} cy={hc.y - 50 + Math.abs(k) * 0.3} rx={12} ry={6} transform={`rotate(${k} ${hc.x + k} ${hc.y - 50})`} fill="#C9A23A" />) : null}
      {hat === 'crown' ? <path d={`M ${hc.x - 44} ${hc.y - 50} L ${hc.x - 48} ${hc.y - 100} L ${hc.x - 22} ${hc.y - 72} L ${hc.x} ${hc.y - 108} L ${hc.x + 22} ${hc.y - 72} L ${hc.x + 48} ${hc.y - 100} L ${hc.x + 44} ${hc.y - 50} Z`} fill="#E8B83A" stroke="#7A5A12" strokeWidth={3} /> : null}
    </g>
  );

  return (
    <g transform={`translate(${x} ${feet}) scale(${flip ? -s : s} ${s})`}>
      {shadow ? <ellipse cx={sit ? 50 : 0} cy={0} rx={sit ? 120 : 90} ry={15} fill="#000" opacity={0.5} filter="url(#gsB6)" /> : null}
      <g transform="translate(-4 -3)" opacity={0.6}>{body(rim, 1.5)}</g>
      <g filter="url(#gsB6)" opacity={0.18} style={{ mixBlendMode: 'screen' }}>{body(rim, 6)}</g>
      {body(INKB)}
      {folds}
      {/* arms again over the clothes, with a thin dark-grey edge so arms in front of the body read */}
      <Arm s={SL} h={hL} bend={-bend} fill={FOLD} w={32} /><Arm s={SR} h={hR} bend={bend} fill={FOLD} w={32} />
      <Arm s={SL} h={hL} bend={-bend} fill={INKB} w={26} /><Arm s={SR} h={hR} bend={bend} fill={INKB} w={26} />
      <Hand at={hL} a={aL} open={oL} fill={INKB} mirror /><Hand at={hR} a={aR} open={oR} fill={INKB} />
      {hold ? <g transform={`translate(${hR.x} ${hR.y})`}>{hold}</g> : null}
      <g transform={flip ? `translate(${hc.x * 2} 0) scale(-1 1)` : undefined}>
        {eye(hc.x - ex)}{eye(hc.x + ex)}
        {brow ? <path d={brow} stroke={WH} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
        {mouth}
      </g>
      {gear}
    </g>
  );
};

/** A row of toon people (seated on a bench or standing in a queue) with seeded variety in face, hair, hat and pose. */
export const ToonRow: React.FC<{
  n: number; x0: number; dx: number; feet: number; t: number; s?: number; ds?: number; dy?: number; sit?: boolean; seed?: string;
  kinds?: ToonKind[]; faces?: ToonFace[]; poses?: ToonPose[]; hats?: ToonHat[]; hairs?: ToonHair[]; rim?: string;
  each?: (i: number) => Partial<React.ComponentProps<typeof Toon>>;
}> = ({ n, x0, dx, feet, t, s = 1, ds = 0, dy = 0, sit, seed = 'row', kinds = ['tunic', 'toga'], faces = ['happy', 'talk', 'laugh', 'neutral', 'grin'], poses = ['talk', 'lap', 'stand', 'shrug'], hats = ['none', 'none', 'none', 'helmet'], hairs = ['short', 'curly', 'bald', 'beard'], rim, each }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const r = (k: string, a: unknown[]) => a[Math.floor(random(`${seed}${k}${i}`) * a.length)];
      const hat = r('h', hats) as ToonHat;
      return (
        <Toon key={i} x={x0 + i * dx} feet={feet + i * dy} s={s + i * ds} t={t} sit={sit} seed={`${seed}${i}`} rim={rim}
          kind={r('k', kinds) as ToonKind} face={r('f', faces) as ToonFace} pose={r('p', poses) as ToonPose}
          hat={hat} hair={hat === 'helmet' ? 'short' : r('r', hairs) as ToonHair} look={[random(`${seed}lx${i}`) > 0.5 ? 0.8 : -0.8, 0]} {...(each ? each(i) : {})} />
      );
    })}
  </g>
);
