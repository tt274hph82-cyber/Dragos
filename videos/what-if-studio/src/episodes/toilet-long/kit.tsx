import React from 'react';
import { random } from 'remotion';
import { FONT } from '../../engine';
import { Sil } from '../sober-kit';
import { LW, LH, T, Head, scr, P, GOLD, RED, BONE, OCHRE, BLUE, PURP, GREEN, Fill, Back, Hills, Skyline, Fog, Label, Count, Slab, CalPage, PinMap, Candle, Bubble, XOut, popIn, clamp, lerp, easeOut, INK, LGrade } from '../cimitire-long/kit';
import { Pirate, Cabin, PiratePose } from '../pirate';
import words from './words.json';

// The 16:9 kit for "Who invented the toilet?" (English long version) in the sober look of cimitire-long: painterly
// backdrops at 1920 x 1080 (captions at y ~930, key content between y 110 and 840), black silhouettes with eyes and a
// rim light, one colour accent per scene. The host is the old pirate (pirate.tsx), with a blinking free eye.

export { LW, LH, T, Head, scr, P, GOLD, RED, BONE, OCHRE, BLUE, PURP, GREEN, Fill, Back, Hills, Skyline, Fog, Label, Count, Slab, CalPage, PinMap, Candle, Bubble, XOut, popIn, clamp, lerp, easeOut, INK, LGrade, Sil, Pirate, Cabin };
export type { PiratePose };
export const WATER = '#5AA8C8', MARBLE = '#D8D0C0', BRICK = '#8A4A32', STINK = '#9AB040', SKIN = '#C88A64';
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/** Frames since the n-th (0-based, whole script) time a word is said; f is the absolute frame. */
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};

/** A big number counting up (English thousands separators), punching on landing. */
export const Num: React.FC<{ t: number; to: number; dur?: number; x?: number; y?: number; s?: number; c?: string; pre?: string; post?: string; sub?: string; dec?: number }> = ({ t, to, dur = 24, x = 960, y = 420, s = 190, c = GOLD, pre = '', post = '', sub, dec = 0 }) => {
  if (t < 0) return null;
  const v = to * easeOut(clamp(t / dur)), land = t - dur, k = land >= 0 && land < 8 ? 1 + 0.12 * Math.sin((land / 8) * Math.PI) : 1;
  const txt = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
  return (
    <g transform={`translate(${x} ${y}) scale(${k * popIn(t, 6)})`}>
      <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c} stroke="#0B0B12" strokeWidth={s * 0.12} paintOrder="stroke">{pre}{txt}{post}</text>
      {sub ? <text y={s * 0.55} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s * 0.3} fill={BONE} stroke="#0B0B12" strokeWidth={8} paintOrder="stroke" letterSpacing={4}>{sub}</text> : null}
    </g>
  );
};
/** Two words joined by an arrow, the second one popping in (word origins). */
export const WordCard: React.FC<{ t: number; a: string; b: string; q?: boolean; y?: number; bg?: string }> = ({ t, a, b, q, y = 470, bg = '#1A1620' }) => (
  <g>
    <Fill c={bg} />
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-100} y1={i * 80} x2={2100} y2={i * 80 + 40} stroke="#FFF" opacity={0.03} strokeWidth={30} />)}
    <g transform={`translate(560 ${y}) scale(${popIn(t, 6)})`}><rect x={-330} y={-110} width={660} height={190} rx={18} fill="#F2EADA" stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={Math.min(100, 1100 / a.length)} fill="#1E1A24">{a}</text></g>
    <path d={`M 920 ${y - 10} L ${920 + 120 * easeOut(clamp((t - 6) / 8))} ${y - 10}`} stroke={GOLD} strokeWidth={24} strokeLinecap="round" />
    {t > 12 ? <path d={`M 1050 ${y - 50} L 1100 ${y - 10} L 1050 ${y + 30}`} stroke={GOLD} strokeWidth={22} fill="none" strokeLinejoin="round" /> : null}
    <g transform={`translate(1430 ${y}) scale(${popIn(t - 12, 6)}) rotate(-3)`}><rect x={-300} y={-110} width={600} height={190} rx={18} fill={GOLD} stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={Math.min(110, 1000 / b.length)} fill="#1E1A24">{b}{q ? '?' : ''}</text></g>
  </g>
);
/** A recap card: a numbered step with a small scene drawn by `children`, on its own colour. */
export const Step: React.FC<{ t: number; n: number; text: string; x: number; y?: number; c?: string; children?: React.ReactNode }> = ({ t, n, text, x, y = 470, c = GOLD, children }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6)}) rotate(${n % 2 ? -2 : 2})`}>
    <rect x={-210} y={-260} width={420} height={480} rx={20} fill="#F2EADA" stroke={INK} strokeWidth={8} />
    <rect x={-190} y={-240} width={380} height={300} rx={10} fill="#2A2432" />
    <g>{children}</g>
    <circle cx={-170} cy={-240} r={44} fill={c} stroke={INK} strokeWidth={6} /><text x={-170} y={-224} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={48} fill={INK}>{n}</text>
    <text y={150} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={Math.min(56, 560 / text.length)} fill="#1E1A24">{text}</text>
  </g>
);

// ---------------------------------------------------------------- the host
/** The pirate on his cabin stage, with an optional headline. `v` changes the cabin set-up; busts sit lower. */
export const PS: React.FC<{ t: number; pose: PiratePose; id: string; v?: number; line?: string; c?: string; x?: number; flip?: boolean; extra?: React.ReactNode; kicker?: string }> = ({ t, pose, id, v = 0, line, c = '#FFD23F', x = 960, flip, extra, kicker }) => {
  const bust = ['neutral', 'yell', 'disgust', 'smug', 'think', 'scheming'].includes(pose);
  return (
    <g>
      <g filter={bust ? 'url(#gsB6)' : undefined}><Cabin t={t} id={id} v={v} spotX={x} /></g>
      {bust ? <rect x={-200} y={-200} width={2400} height={1500} fill="#0A0604" opacity={0.35} /> : null}
      {extra}
      <Pirate pose={pose} t={t} x={x} bottom={bust ? 1080 : 900} height={bust ? 800 : 780} flip={flip} id={id} />
      {bust ? <CaptTable t={t} v={v} x={x} /> : null}
      {line ? <Head t={t - 3} text={line} c={c} y={bust ? 150 : 200} s={bust ? 80 : 88} kicker={kicker} /> : null}
    </g>
  );
};

/** The captain's table in front of the pirate's bust shots, so he sits at it instead of floating: a thick plank top in
 *  perspective with a lit front edge, and props that change with `v` (candle, chart, mug, coins, compass). */
const CaptTable: React.FC<{ t: number; v: number; x: number }> = ({ t, v, x }) => (
  <g transform="translate(0 150)">
    <ellipse cx={x} cy={800} rx={760} ry={70} fill="#000" opacity={0.45} filter="url(#gsB24)" />
    <path d="M -100 820 L 2020 820 L 2100 900 L -180 900 Z" fill="#5A3820" stroke="#1A0E08" strokeWidth={6} />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-100} y1={832 + i * 11} x2={2060} y2={832 + i * 11} stroke="#3A2414" strokeWidth={2} opacity={0.6} />)}
    <rect x={-200} y={900} width={2320} height={300} fill="#3A2214" stroke="#1A0E08" strokeWidth={6} />
    <rect x={-200} y={900} width={2320} height={10} fill="#8A5A30" opacity={0.7} />
    {v % 4 === 0 ? <g transform="translate(560 860) rotate(-4)"><path d="M -190 -40 L 190 -46 L 200 30 L -200 36 Z" fill="#D8C090" stroke="#5A3A20" strokeWidth={4} /><path d="M -120 0 Q -40 -30 30 0 T 150 -10" stroke="#8A3A20" strokeWidth={4} fill="none" strokeDasharray="10 8" /><path d="M 140 -24 l 16 16 m 0 -16 l -16 16" stroke="#C8402E" strokeWidth={5} /></g> : null}
    {v % 4 === 1 ? <g transform="translate(1440 860)">{Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={(i % 4) * 34 - 50} cy={-Math.floor(i / 4) * 12} rx={22} ry={8} fill="#E8B04A" stroke="#6A4A10" strokeWidth={3} />)}</g> : null}
    {v % 4 === 2 ? <g transform="translate(1400 860)"><circle r={60} fill="#C8A060" stroke="#3A2414" strokeWidth={6} /><circle r={46} fill="#E8DCC0" /><path d={`M 0 -40 L 8 0 L 0 40 L -8 0 Z`} fill="#C8402E" transform={`rotate(${Math.sin(t * 0.05) * 20})`} /></g> : null}
    {v % 4 === 3 ? <g transform="translate(600 870)"><path d="M -50 -110 L 50 -110 L 44 0 L -44 0 Z" fill="#6A4428" stroke="#1A0E08" strokeWidth={5} /><path d="M 50 -90 Q 90 -60 46 -30" stroke="#6A4428" strokeWidth={14} fill="none" /><rect x={-50} y={-110} width={100} height={16} fill="#E8E0C8" /></g> : null}
    <g transform={`translate(${v % 2 ? 420 : 1520} 850)`}><rect x={-22} y={-120} width={44} height={120} fill="#EDE4CF" stroke="#5A4A30" strokeWidth={3} /><path d={`M 0 -170 Q ${12 + Math.sin(t * 0.7) * 4} -140 0 -122 Q -12 -140 0 -170 Z`} fill="#FFC870" /><circle cy={-140} r={70} fill="#FFC870" opacity={0.25} filter="url(#gsB12)" /><ellipse rx={40} ry={10} fill="#2A1A10" /></g>
  </g>
);

// ---------------------------------------------------------------- Rome
/** A Roman latrine: a long marble bench with keyhole holes, people seated behind it (only their top halves show),
 *  a flowing gutter in front. `n` holes from x0 with spacing `dx`. */
export const Latrine: React.FC<{ t: number; y?: number; x0?: number; n?: number; dx?: number; s?: number; who?: (number | null)[]; faces?: string[]; rim?: string; gutter?: boolean; sponge?: number }> = ({ t, y = 640, x0 = 160, n = 9, dx = 200, s = 1, who, faces, rim = P.lamp, gutter = true, sponge = -1 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const on = who ? who[i] !== null && who[i] !== undefined : random(`lt${i}`) < 0.75;
      return on ? <Sil key={i} x={x0 + i * dx} feet={y + 210 * s} s={0.92 * s} kind="roman" pose={i % 3 === 1 ? 'point' : 'stand'} face={(faces?.[i] ?? ['happy', 'neutral', 'happy', 'shock'][i % 4]) as any} t={t + i * 13} rim={rim} ph={i} flip={i % 2 === 1} shadow={false} /> : null;
    })}
    <rect x={x0 - dx * 0.6} y={y - 26 * s} width={dx * n + 40} height={40 * s} fill={MARBLE} stroke={INK} strokeWidth={6} />
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${x0 + i * dx} ${y - 6 * s})`}><circle r={18 * s} fill="#140E0C" /><rect x={-9 * s} y={0} width={18 * s} height={22 * s} fill="#140E0C" /></g>)}
    <rect x={x0 - dx * 0.6} y={y + 14 * s} width={dx * n + 40} height={170 * s} fill="#B8AE9C" stroke={INK} strokeWidth={6} />
    {Array.from({ length: n }, (_, i) => <path key={i} d={`M ${x0 + i * dx - 40 * s} ${y + 184 * s} L ${x0 + i * dx - 40 * s} ${y + 70 * s} A ${40 * s} ${40 * s} 0 0 1 ${x0 + i * dx + 40 * s} ${y + 70 * s} L ${x0 + i * dx + 40 * s} ${y + 184 * s} Z`} fill="#16100C" />)}
    {Array.from({ length: n }, (_, i) => <path key={i} d={`M ${x0 + i * dx - 36 * s} ${y + 160 * s + Math.sin(t * 0.3 + i) * 4} q ${18 * s} -8 ${36 * s} 0 t ${36 * s} 0`} stroke={WATER} strokeWidth={4} fill="none" opacity={0.6} />)}
    {gutter ? <g>
      <rect x={x0 - dx * 0.6} y={y + 184 * s} width={dx * n + 40} height={40 * s} fill="#6A6458" stroke={INK} strokeWidth={5} />
      <rect x={x0 - dx * 0.6 + 6} y={y + 192 * s} width={dx * n + 28} height={22 * s} fill={WATER} opacity={0.75} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={x0 - dx * 0.6 + ((i * 160 + t * 6) % (dx * n))} y={y + 198 * s} width={40} height={4} fill="#E8F8FF" opacity={0.6} />)}
    </g> : null}
    {sponge >= 0 ? <Sponge x={x0 + sponge * dx + dx / 2} y={y + 200 * s} s={s} rot={-30} /> : null}
  </g>
);
/** The tersorium: a sponge on a stick. */
export const Sponge: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: boolean; wet?: number }> = ({ x, y, s = 1, rot = 0, glow, wet = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow ? <circle cy={-300} r={120} fill="#FFE08A" opacity={0.3} filter="url(#gsB24)" style={scr} /> : null}
    <rect x={-8} y={-260} width={16} height={300} rx={6} fill="#7A5232" stroke={INK} strokeWidth={4} />
    <path d="M -46 -270 Q -60 -330 -20 -350 Q 10 -372 40 -346 Q 66 -320 46 -276 Q 20 -250 -10 -256 Q -40 -250 -46 -270 Z" fill="#D8B44A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-30 + (i % 3) * 26 + (Math.floor(i / 3) % 2) * 10} cy={-330 + Math.floor(i / 3) * 24} r={5} fill="#8A6A1A" />)}
    {wet > 0 ? Array.from({ length: 4 }, (_, i) => <circle key={i} cx={-20 + i * 14} cy={-250 + ((wet * 3 + i * 17) % 60)} r={5} fill={WATER} />) : null}
  </g>
);
/** A wooden bucket (with water and an optional sponge stuck in it). */
export const Bucket: React.FC<{ x: number; y: number; s?: number; sponge?: boolean; t?: number }> = ({ x, y, s = 1, sponge, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {sponge ? <Sponge x={10} y={-60} rot={12} /> : null}
    <path d="M -90 -120 L 90 -120 L 72 40 L -72 40 Z" fill="#7A5232" stroke={INK} strokeWidth={6} />
    {[-80, -10].map((k) => <rect key={k} x={-92} y={k} width={184} height={14} fill="#3A2A1A" />)}
    <ellipse cy={-120} rx={90} ry={20} fill={WATER} stroke={INK} strokeWidth={5} />
    <ellipse cy={-120} rx={60 + Math.sin(t * 0.2) * 6} ry={10} fill="none" stroke="#E8F8FF" strokeWidth={3} opacity={0.6} />
  </g>
);
/** An arched Roman interior wall (frescoes, a niche, oil lamps). */
export const RomanRoom: React.FC<{ t: number; id: string; c?: string; lamp?: boolean }> = ({ t, id, c = '#6A3A2A', lamp = true }) => (
  <g>
    <Fill c="#2A1A14" />
    <rect x={-200} y={60} width={2400} height={700} fill={c} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${i * 380 - 60} 760 L ${i * 380 - 60} 300 A 150 150 0 0 1 ${i * 380 + 240} 300 L ${i * 380 + 240} 760 Z`} fill="#000" opacity={0.18} />)}
    <rect x={-200} y={60} width={2400} height={40} fill="#C8A060" opacity={0.5} />
    {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M ${i * 120} 120 q 30 30 60 0 t 60 0`} stroke="#C8A060" strokeWidth={5} fill="none" opacity={0.5} />)}
    {lamp ? [380, 1540].map((x, i) => <g key={i}><circle cx={x} cy={300} r={170} fill={P.lamp} opacity={0.22} filter="url(#gsB48)" style={scr} /><path d={`M ${x - 30} 320 Q ${x} 300 ${x + 40} 316 L ${x + 20} 330 Z`} fill="#8A6A3A" stroke={INK} strokeWidth={4} /><path d={`M ${x + 34} ${312 - 18 - Math.sin(t * 0.7 + i) * 4} Q ${x + 44} 300 ${x + 34} 306 Q ${x + 24} 300 ${x + 34} ${312 - 18 - Math.sin(t * 0.7 + i) * 4} Z`} fill="#FFD25A" /></g>) : null}
  </g>
);
/** A gold coin with a laurel profile. */
export const Coin: React.FC<{ x: number; y: number; s?: number; rot?: number; spin?: number; text?: string }> = ({ x, y, s = 1, rot = 0, spin = 1, text }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * spin} ${s})`}>
    <circle r={120} fill="#FFD25A" opacity={0.25} filter="url(#gsB24)" style={scr} />
    <circle r={100} fill={GOLD} stroke="#6A4A10" strokeWidth={8} />
    <circle r={84} fill="none" stroke="#8A6A20" strokeWidth={4} strokeDasharray="6 6" />
    <path d="M -30 50 Q -40 0 -20 -36 Q 0 -60 26 -46 Q 40 -30 30 -10 L 40 6 L 28 12 Q 30 34 10 40 L 6 56 Z" fill="#B8862A" stroke="#6A4A10" strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-30 + i * 9} cy={-48 + Math.abs(i - 2.5) * 4} rx={6} ry={12} fill="#7A5A16" transform={`rotate(${-40 + i * 16} ${-30 + i * 9} ${-48})`} />)}
    {text ? <text y={-62} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={18} fill="#6A4A10" letterSpacing={2}>{text}</text> : null}
  </g>
);
/** A rat (silhouette with a glowing eye). */
export const Rat: React.FC<{ x: number; y: number; s?: number; flip?: boolean; t?: number }> = ({ x, y, s = 1, flip, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d={`M -60 0 Q -110 ${-10 + Math.sin(t * 0.4) * 10} -150 ${10 + Math.sin(t * 0.4) * 14}`} stroke="#0B0B12" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M -70 0 Q -70 -50 -10 -54 Q 40 -54 60 -30 L 84 -16 Q 70 0 40 2 Z" fill="#0B0B12" stroke="#7A6A80" strokeWidth={3} />
    <circle cx={18} cy={-52} r={14} fill="#0B0B12" stroke="#7A6A80" strokeWidth={3} />
    <circle cx={52} cy={-30} r={5} fill="#FF4A3A" /><circle cx={52} cy={-30} r={12} fill="#FF4A3A" opacity={0.35} filter="url(#gsB6)" />
  </g>
);
/** A flame burst (sewer gas catching fire). */
export const Flame: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const f = 0.85 + 0.15 * Math.sin(t * 0.9);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy={-100} r={200 * f} fill="#FF8A2A" opacity={0.35} filter="url(#gsB48)" style={scr} />
      <path d={`M -80 0 Q -110 -120 -40 -160 Q -30 -220 0 ${-280 * f} Q 30 -220 40 -160 Q 110 -120 80 0 Z`} fill="#FF7A2A" />
      <path d={`M -40 0 Q -60 -90 -10 -120 Q 0 -170 10 ${-190 * f} Q 30 -120 50 -90 Q 60 -40 40 0 Z`} fill="#FFD25A" />
    </g>
  );
};

// ---------------------------------------------------------------- prehistory and ancient
export const Bush: React.FC<{ x: number; base: number; s?: number; c?: string; t?: number; shake?: number }> = ({ x, base, s = 1, c = '#2E4A2E', t = 0, shake = 0 }) => (
  <g transform={`translate(${x + Math.sin(t * 1.4) * shake} ${base}) scale(${s})`}>
    {[[-120, -60, 90], [-40, -130, 110], [60, -110, 100], [130, -50, 80], [0, -40, 120]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r} fill={c} stroke={INK} strokeWidth={6} />)}
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-140 + random(`bu${i}`) * 280} cy={-180 + random(`bv${i}`) * 150} r={8} fill="#4A6A3A" />)}
  </g>
);
export const Rock: React.FC<{ x: number; base: number; s?: number; c?: string }> = ({ x, base, s = 1, c = '#4A4450' }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}><path d="M -200 0 Q -220 -120 -120 -200 Q -20 -260 90 -220 Q 200 -170 210 -40 L 200 0 Z" fill={c} stroke={INK} strokeWidth={8} /><path d="M -120 -150 Q -40 -200 60 -180" stroke="#FFF" strokeOpacity={0.12} strokeWidth={14} fill="none" /></g>
);
/** A round Stone Age house in section (Orkney): drystone walls, a turf roof, a stone dresser, a box bed, and a
 *  cell in the wall with a drain running out under the floor (lit when `drain`). */
export const StoneHouse: React.FC<{ t: number; drain?: number; fire?: boolean }> = ({ t, drain = 0, fire = true }) => (
  <g>
    <Fill c="#141820" />
    <path d="M 160 820 L 160 360 Q 960 120 1760 360 L 1760 820 Z" fill="#6A6258" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 90 }, (_, i) => <rect key={i} x={180 + (i % 15) * 106 + (Math.floor(i / 15) % 2) * 50} y={360 + Math.floor(i / 15) * 76} width={100} height={68} rx={10} fill={['#7A7268', '#6E665C', '#827A70'][i % 3]} stroke="#3A342E" strokeWidth={4} />)}
    <path d="M 260 360 Q 960 160 1660 360 L 1660 820 L 260 820 Z" fill="#3A3028" opacity={0.92} />
    <path d="M 120 380 Q 960 60 1800 380 L 1800 300 Q 960 -40 120 300 Z" fill="#3E5A2E" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${150 + i * 55} ${330 - Math.sin((i / 29) * Math.PI) * 240} l -8 -30 m 16 30 l 6 -26`} stroke="#5A7A3A" strokeWidth={5} />)}
    <g transform="translate(960 820)"><rect x={-160} y={-260} width={320} height={260} fill="none" stroke="#8A8278" strokeWidth={22} /><rect x={-160} y={-140} width={320} height={16} fill="#8A8278" /><rect x={-80} y={-250} width={70} height={100} fill="#5A5048" /></g>
    {fire ? <g transform="translate(700 800)"><circle cy={-40} r={150} fill="#FF8A2A" opacity={0.3 + 0.08 * Math.sin(t * 0.6)} filter="url(#gsB48)" style={scr} /><rect x={-80} y={-14} width={160} height={14} fill="#5A5048" /><path d={`M -30 -14 Q -40 -70 0 ${-100 - 10 * Math.sin(t * 0.7)} Q 40 -70 30 -14 Z`} fill="#FFB43A" /></g> : null}
    <g transform="translate(1430 820)"><path d="M -110 0 L -110 -200 L 110 -200 L 110 0" fill="#2A2420" stroke="#8A8278" strokeWidth={14} /><circle cy={-30} r={34} fill="#0A0808" /></g>
    <rect x={140} y={820} width={1640} height={260} fill="#3A3028" stroke={INK} strokeWidth={8} />
    <path d="M 1430 850 L 1430 900 L 1900 900" stroke={drain > 0 ? WATER : '#1A1410'} strokeWidth={34} fill="none" opacity={drain > 0 ? 0.9 : 1} />
    {drain > 0 ? Array.from({ length: 6 }, (_, i) => <rect key={i} x={1430 + ((i * 90 + t * 8) % 470)} y={896} width={36} height={8} fill="#E8F8FF" opacity={0.6} />) : null}
  </g>
);
/** A planned brick city seen from above (Indus): blocks with courtyards, straight streets, covered drains with
 *  little flowing marks, and toilet chutes from houses (glowing when `glow`). */
export const GridCity: React.FC<{ t: number; glow?: number; k?: number }> = ({ t, glow = 0, k = 1 }) => (
  <g>
    <Fill c="#C8A070" />
    {Array.from({ length: 6 }, (_, c) => Array.from({ length: 4 }, (_, r) => {
      const x = 60 + c * 320, y = 40 + r * 270, on = (c * 4 + r) / 24 < k;
      return on ? <g key={`${c}${r}`}>
        <rect x={x} y={y} width={260} height={210} fill="#9A5A3A" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 4 }, (_, q) => <rect key={q} x={x + 14 + (q % 2) * 124} y={y + 14 + Math.floor(q / 2) * 98} width={110} height={84} fill="#B86A44" stroke="#5A2A1A" strokeWidth={4} />)}
        <rect x={x + 100} y={y + 70} width={60} height={70} fill="#E8C898" />
        <circle cx={x + 236} cy={y + 196} r={10} fill={glow ? WATER : '#3A1A10'} />
        {glow ? <circle cx={x + 236} cy={y + 196} r={26} fill={WATER} opacity={0.4} filter="url(#gsB6)" /> : null}
      </g> : null;
    }))}
    {Array.from({ length: 6 }, (_, c) => <rect key={c} x={48 + c * 320 + 272} y={0} width={14} height={1080} fill="#6A4A30" />)}
    {Array.from({ length: 4 }, (_, r) => <rect key={r} x={0} y={40 + r * 270 + 222} width={1920} height={14} fill="#6A4A30" />)}
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={((i * 260 + t * 5) % 1920)} y={40 + (i % 4) * 270 + 225} width={30} height={8} fill={WATER} opacity={0.7} />)}
  </g>
);
/** A brick toilet in section: a seat, a chute down to a covered street drain with water running. */
export const BrickLoo: React.FC<{ t: number; flow?: number }> = ({ t, flow = 1 }) => (
  <g>
    <Fill c="#2A1A14" />
    {Array.from({ length: 70 }, (_, i) => <rect key={i} x={(i % 10) * 200 - 40 + (Math.floor(i / 10) % 2) * 100} y={60 + Math.floor(i / 10) * 100} width={190} height={90} fill={i % 3 ? '#9A5A3A' : '#8A4A32'} stroke="#3A1A10" strokeWidth={5} />)}
    <rect x={-100} y={560} width={2200} height={600} fill="#4A2A1C" />
    <rect x={600} y={420} width={420} height={140} fill="#B86A44" stroke={INK} strokeWidth={8} />
    <ellipse cx={810} cy={430} rx={70} ry={20} fill="#140A06" />
    <path d="M 770 560 L 770 760 L 850 760 L 850 560" fill="#140A06" />
    <path d="M -100 740 L 2100 740 L 2100 900 L -100 900 Z" fill="#6A3A26" stroke={INK} strokeWidth={8} />
    <path d="M -100 770 L 2100 770 L 2100 870 L -100 870 Z" fill="#140A06" />
    <rect x={-100} y={830} width={2200} height={40} fill={WATER} opacity={0.6 * flow} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={((i * 230 + t * 10) % 2200) - 100} y={840} width={60} height={6} fill="#E8F8FF" opacity={0.5 * flow} />)}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-100 + i * 190} y={730} width={180} height={24} fill="#8A4A32" stroke="#3A1A10" strokeWidth={4} />)}
    <T x={1400} y={680} s={46} c={BONE}>COVERED DRAIN</T>
  </g>
);
/** A clay jar tipping water (Crete). */
export const Jar: React.FC<{ x: number; y: number; s?: number; tip?: number; t?: number }> = ({ x, y, s = 1, tip = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${-tip * 70})`}>
      <path d="M -60 -200 Q -120 -120 -90 -20 Q -60 40 0 40 Q 60 40 90 -20 Q 120 -120 60 -200 L 40 -230 L -40 -230 Z" fill="#B86A3A" stroke={INK} strokeWidth={7} />
      {[-150, -90].map((k) => <path key={k} d={`M -96 ${k} Q 0 ${k + 30} 96 ${k}`} stroke="#3A1A10" strokeWidth={8} fill="none" />)}
      <path d="M -70 -60 q 20 -30 40 0 t 40 0 t 40 0" stroke="#3A1A10" strokeWidth={6} fill="none" />
    </g>
    {tip > 0.5 ? <path d={`M ${-200 * tip} ${-200} Q ${-260 * tip} -60 ${-240 * tip} ${120 + Math.sin(t) * 4}`} stroke={WATER} strokeWidth={30} fill="none" opacity={0.85} strokeLinecap="round" /> : null}
  </g>
);
/** A Minoan column: red, tapering downward, black cushion capital. */
export const MCol: React.FC<{ x: number; base: number; h?: number }> = ({ x, base, h = 560 }) => (
  <g><path d={`M ${x - 34} ${base} L ${x - 50} ${base - h} L ${x + 50} ${base - h} L ${x + 34} ${base} Z`} fill="#A8342A" stroke={INK} strokeWidth={6} /><ellipse cx={x} cy={base - h - 20} rx={70} ry={28} fill="#1A1414" stroke={INK} strokeWidth={5} /><rect x={x - 76} y={base - h - 62} width={152} height={26} fill="#1A1414" /></g>
);
/** An Egyptian limestone toilet seat over a pot of sand. */
export const LimeSeat: React.FC<{ x: number; base: number; s?: number; glow?: boolean }> = ({ x, base, s = 1, glow }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    {glow ? <circle cy={-160} r={300} fill={GOLD} opacity={0.18} filter="url(#gsB48)" style={scr} /> : null}
    {[-180, 120].map((k) => <rect key={k} x={k} y={-150} width={60} height={150} fill="#C8B898" stroke={INK} strokeWidth={6} />)}
    <path d="M 0 -60 Q -70 -60 -80 -20 L -70 0 L 70 0 L 80 -20 Q 70 -60 0 -60 Z" fill="#8A5A2A" stroke={INK} strokeWidth={6} />
    <ellipse cy={-60} rx={70} ry={14} fill="#D8B878" />
    <rect x={-220} y={-200} width={440} height={56} rx={10} fill="#E8E0C8" stroke={INK} strokeWidth={7} />
    <path d="M -30 -176 Q 0 -196 30 -176 L 14 -150 L -14 -150 Z" fill="#1A1410" />
  </g>
);
/** A pig (sober: dark body with a rim light, a pink snout, a shiny eye). */
export const Pig: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean; up?: boolean; rim?: string }> = ({ x, y, s = 1, t, flip, up, rim = P.lamp }) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 0.15)) * -4}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <ellipse cy={8} rx={110} ry={16} fill="#000" opacity={0.4} filter="url(#gsB6)" />
    {[-60, -20, 30, 70].map((k, i) => <rect key={k} x={k - 12} y={-50} width={24} height={56} rx={8} fill="#1A1218" transform={`rotate(${Math.sin(t * 0.3 + i) * 6} ${k} -50)`} />)}
    <ellipse cy={-90} rx={120} ry={74} fill="#1A1218" stroke={rim} strokeWidth={4} />
    <path d="M -120 -110 q -30 -20 -16 -46 q 20 10 10 40" fill="none" stroke="#1A1218" strokeWidth={8} strokeLinecap="round" />
    <g transform={`translate(110 ${up ? -150 : -110}) rotate(${up ? -24 : 0})`}>
      <circle r={58} fill="#1A1218" stroke={rim} strokeWidth={4} />
      <path d="M -10 -50 L 10 -96 L 34 -44 Z" fill="#1A1218" stroke={rim} strokeWidth={3} />
      <ellipse cx={58} cy={10} rx={22} ry={28} fill="#D88A8A" stroke={INK} strokeWidth={4} /><circle cx={54} cy={2} r={4} fill={INK} /><circle cx={62} cy={18} r={4} fill={INK} />
      <circle cx={16} cy={-16} r={9} fill="#FFF" /><circle cx={19} cy={-16} r={5} fill={INK} />
    </g>
  </g>
);
/** A small clay house raised over a walled pig pen, with a chute down into it (Han-dynasty "pig toilet"). */
export const PigLoo: React.FC<{ t: number; x?: number; base?: number; s?: number; clay?: boolean; drop?: number }> = ({ t, x = 960, base = 820, s = 1, clay, drop = -1 }) => {
  const c = clay ? '#A87A4A' : '#5A4A3A', c2 = clay ? '#8A5A32' : '#3A2E26';
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <rect x={-460} y={-200} width={920} height={200} fill={c2} stroke={INK} strokeWidth={8} />
      <rect x={-430} y={-180} width={860} height={170} fill="#2A2018" />
      {!clay ? <Pig x={-120} y={-14} s={0.8} t={t} up={drop > 0} /> : <g transform="translate(-120 -20)"><ellipse rx={90} ry={50} cy={-50} fill="#B88A5A" stroke={INK} strokeWidth={5} /><circle cx={80} cy={-70} r={40} fill="#B88A5A" stroke={INK} strokeWidth={5} /></g>}
      <g transform="translate(210 -200)">
        <rect x={-150} y={-260} width={300} height={260} fill={c} stroke={INK} strokeWidth={8} />
        <path d="M -200 -250 L 0 -380 L 200 -250 Z" fill={c2} stroke={INK} strokeWidth={8} />
        <rect x={-50} y={-160} width={100} height={160} fill="#1A1410" />
        <rect x={-120} y={-30} width={240} height={30} fill={c2} />
      </g>
      <path d="M 170 -200 L 120 -120 L 60 -60" stroke={c2} strokeWidth={40} fill="none" />
      {drop > 0 && drop < 20 ? <circle cx={lerp(160, 60, drop / 20)} cy={lerp(-190, -60, drop / 20)} r={14} fill="#5A3A1A" /> : null}
      {[-460, 460].map((k) => <rect key={k} x={k - 14} y={-230} width={28} height={230} fill={c2} />)}
    </g>
  );
};

// ---------------------------------------------------------------- sewers and gods
/** A big stone sewer arch with dark water and an optional little boat. */
export const Cloaca: React.FC<{ t: number; boat?: number; light?: string; rats?: boolean }> = ({ t, boat = -1, light = P.lamp, rats }) => (
  <g>
    <Fill c="#0E0C10" />
    {Array.from({ length: 5 }, (_, i) => { const k = 1 - i * 0.17; return <path key={i} d={`M ${960 - 880 * k} ${1080} L ${960 - 880 * k} ${560 - 120 * k} A ${880 * k} ${560 * k} 0 0 1 ${960 + 880 * k} ${560 - 120 * k} L ${960 + 880 * k} 1080`} fill="none" stroke={['#4A4048', '#40383E', '#363036', '#2C282E', '#24202A'][i]} strokeWidth={90 * k} />; })}
    {Array.from({ length: 30 }, (_, i) => { const a = Math.PI + (i / 29) * Math.PI; return <line key={i} x1={960 + Math.cos(a) * 840} y1={460 + Math.sin(a) * 500} x2={960 + Math.cos(a) * 920} y2={460 + Math.sin(a) * 560} stroke="#1A161C" strokeWidth={6} />; })}
    <circle cx={960} cy={440} r={160} fill={light} opacity={0.28} filter="url(#gsB48)" style={scr} />
    <rect x={-200} y={720} width={2400} height={400} fill="#1E2A26" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${((i * 170 + t * 4) % 2200) - 200} ${760 + (i % 4) * 60} q 40 -10 80 0`} stroke="#5A7A6A" strokeWidth={4} fill="none" opacity={0.6} />)}
    {boat >= 0 ? <g transform={`translate(${lerp(1500, 700, clamp(boat / 90))} ${770 + Math.sin(t * 0.2) * 6})`}><path d="M -160 0 L 160 0 L 120 50 L -120 50 Z" fill="#3A2418" stroke={light} strokeWidth={4} /><Sil x={0} feet={10} s={0.55} kind="roman" pose="carry" face="happy" t={t} rim={light} shadow={false} /></g> : null}
    {rats ? <g><Rat x={300} y={740} s={0.9} t={t} /><Rat x={1600} y={730} s={0.8} t={t + 20} flip /></g> : null}
  </g>
);
/** A goddess statue in a niche (Cloacina, or Fortuna with her wheel). */
export const Goddess: React.FC<{ x: number; base: number; s?: number; wheel?: boolean; glow?: string; t?: number }> = ({ x, base, s = 1, wheel, glow = GOLD, t = 0 }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <path d="M -170 0 L -170 -520 A 170 170 0 0 1 170 -520 L 170 0 Z" fill="#2A2028" stroke={INK} strokeWidth={8} />
    <circle cy={-420} r={240} fill={glow} opacity={0.2 + 0.05 * Math.sin(t * 0.1)} filter="url(#gsB48)" style={scr} />
    <rect x={-130} y={-40} width={260} height={40} fill={MARBLE} stroke={INK} strokeWidth={6} />
    <path d="M -70 -40 L -50 -360 L 50 -360 L 70 -40 Q 0 -20 -70 -40 Z" fill={MARBLE} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-40 + i * 20} -340 L ${-50 + i * 25} -50`} stroke="#9A9080" strokeWidth={4} />)}
    <circle cy={-410} r={48} fill={MARBLE} stroke={INK} strokeWidth={6} />
    <path d="M -50 -430 Q 0 -490 50 -430" fill="#B8AE9C" stroke={INK} strokeWidth={5} />
    {wheel ? <g transform="translate(110 -200)"><circle r={70} fill="none" stroke={MARBLE} strokeWidth={14} />{Array.from({ length: 6 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i + t * 0.02) * 70} y2={Math.sin(i + t * 0.02) * 70} stroke={MARBLE} strokeWidth={8} />)}</g>
      : <path d="M 50 -300 Q 140 -260 120 -180" stroke={MARBLE} strokeWidth={22} fill="none" strokeLinecap="round" />}
  </g>
);
/** A fuller treading wool in a vat (silhouette knee-deep in a big round tub). */
export const Vat: React.FC<{ x: number; base: number; t: number; s?: number; rim?: string }> = ({ x, base, t, s = 1, rim = P.lamp }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <Sil x={0} feet={60 + Math.abs(Math.sin(t * 0.25)) * -16} s={0.9} kind="roman" pose="arms" face="disgust" t={t} rim={rim} shadow={false} />
    <path d="M -170 -180 L 170 -180 L 150 0 L -150 0 Z" fill="#7A6A5A" stroke={INK} strokeWidth={8} />
    <ellipse cy={-180} rx={170} ry={28} fill="#C8B840" opacity={0.85} stroke={INK} strokeWidth={6} />
    {[-120, -60].map((k) => <rect key={k} x={-168} y={k} width={330} height={12} fill="#3A2E24" />)}
  </g>
);

// ---------------------------------------------------------------- Middle Ages
/** A chamber pot (with an optional brown fill and stink). */
export const Pot: React.FC<{ x: number; y: number; s?: number; rot?: number; full?: boolean; t?: number }> = ({ x, y, s = 1, rot = 0, full, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -100 -110 Q -120 -20 -80 20 L 80 20 Q 120 -20 100 -110 Z" fill="#D8D0C0" stroke={INK} strokeWidth={7} />
    <ellipse cy={-110} rx={112} ry={22} fill={full ? '#5A3A1A' : '#8A8270'} stroke={INK} strokeWidth={7} />
    <path d="M 100 -80 Q 160 -70 140 -20 Q 130 0 96 -10" fill="none" stroke={INK} strokeWidth={12} />
    <path d="M -80 -60 Q 0 -40 80 -60" stroke={BLUE} strokeWidth={6} fill="none" opacity={0.7} />
    {full ? Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${-40 + i * 40} -140 q -20 -30 0 -60 t 0 -60`} stroke={STINK} strokeWidth={8} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 0.2 + i)} transform={`translate(0 ${-((t * 2 + i * 20) % 40)})`} />) : null}
  </g>
);
/** A medieval street canyon: leaning half-timbered houses, a muddy channel down the middle, upper windows. */
export const MedStreet: React.FC<{ t: number; id: string; dawn?: boolean }> = ({ t, id, dawn }) => (
  <g>
    <Back id={id} t={t} top={dawn ? '#3A4A6A' : P.navy} mid={dawn ? '#C88A5A' : P.plum} hz={700} lx={960} ly={160} sun={dawn} moon={!dawn} />
    {[-1, 1].map((sd) => <g key={sd}>
      {Array.from({ length: 4 }, (_, i) => { const x = sd < 0 ? -60 + i * 140 : 1980 - i * 140, w = 300 - i * 40, top = 60 + i * 90; return (
        <g key={i}>
          <path d={`M ${x} 1100 L ${x} ${top + 80} L ${x + sd * w * 0.5} ${top} L ${x + sd * w} ${top + 80} L ${x + sd * w} 1100 Z`} fill={['#3A2E28', '#43352C', '#4A3A30', '#52423A'][i]} stroke={INK} strokeWidth={6} />
          {Array.from({ length: 4 }, (_, k) => <line key={k} x1={x} y1={top + 160 + k * 190} x2={x + sd * w} y2={top + 160 + k * 190} stroke="#1A120E" strokeWidth={10} />)}
          <line x1={x + sd * w * 0.3} y1={top + 100} x2={x + sd * w * 0.7} y2={top + 500} stroke="#1A120E" strokeWidth={8} />
          <rect x={x + sd * w * 0.5 - (sd < 0 ? 40 : 40)} y={top + 220} width={80} height={90} fill={random(`${id}w${sd}${i}`) < 0.6 ? P.lamp : '#14101A'} opacity={0.85} stroke={INK} strokeWidth={5} />
        </g>); })}
    </g>)}
    <path d="M 300 1100 L 900 700 L 1020 700 L 1620 1100 Z" fill="#3A3024" />
    <path d="M 880 1100 L 950 700 L 970 700 L 1040 1100 Z" fill="#4A3A1A" />
    {Array.from({ length: 20 }, (_, i) => <ellipse key={i} cx={lerp(600, 940, random(`${id}c${i}`))} cy={720 + random(`${id}d${i}`) * 360} rx={20} ry={8} fill="#2A2018" />)}
  </g>
);
/** A brown splash arc (out of a window). */
export const Splash: React.FC<{ x: number; y: number; t: number; dir?: number; len?: number }> = ({ x, y, t, dir = 1, len = 400 }) => {
  const k = clamp(t / 12);
  return t < 0 ? null : (
    <g>
      <path d={`M ${x} ${y} Q ${x + dir * 160} ${y - 60} ${x + dir * 220} ${y + len * k}`} stroke="#6A4A1A" strokeWidth={36} fill="none" strokeLinecap="round" opacity={0.9} />
      {k > 0.95 ? Array.from({ length: 10 }, (_, i) => <circle key={i} cx={x + dir * 220 + (random(`sp${i}`) - 0.5) * 200 * clamp((t - 12) / 8)} cy={y + len - random(`sq${i}`) * 80 * Math.sin(clamp((t - 12) / 10) * Math.PI)} r={8 + random(`sr${i}`) * 10} fill="#6A4A1A" />) : null}
    </g>
  );
};
/** A castle on a hill with a garderobe bay corbelled out of the wall over the moat (`chute` shows the drop). */
export const Castle: React.FC<{ t: number; id: string; x?: number; base?: number; s?: number; chute?: number; dusk?: boolean; siege?: number }> = ({ t, id, x = 960, base = 800, s = 1, chute = 0, dusk, siege = 0 }) => (
  <g>
    <Back id={id} t={t} top={dusk ? '#2A2038' : P.navy} mid={dusk ? '#B8603A' : P.plum} hz={760} lx={x + 520} ly={220} moon={!dusk} sun={dusk} stars={!dusk} rays={dusk} far={<Hills base={720} c="#2A2434" seed={`${id}h`} amp={90} />} />
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <path d="M -700 60 Q 0 -40 700 60 L 700 300 L -700 300 Z" fill="#1E2A30" />
      <path d="M -700 60 Q 0 -40 700 60" stroke={WATER} strokeWidth={6} opacity={0.4} fill="none" />
      <rect x={-420} y={-420} width={840} height={440} fill="#5A5460" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={-420 + i * 80} y={-470} width={50} height={50} fill="#5A5460" stroke={INK} strokeWidth={6} />)}
      {[-520, 520].map((k) => <g key={k}><rect x={k - 110} y={-620} width={220} height={640} fill="#4E4854" stroke={INK} strokeWidth={8} />{Array.from({ length: 4 }, (_, i) => <rect key={i} x={k - 110 + i * 60} y={-660} width={40} height={40} fill="#4E4854" stroke={INK} strokeWidth={6} />)}<rect x={k - 16} y={-480} width={32} height={70} fill={P.lamp} opacity={0.8} /></g>)}
      <path d="M -80 20 L -80 -160 A 80 80 0 0 1 80 -160 L 80 20 Z" fill="#1A1418" />
      <g transform="translate(300 -300)">
        <rect x={-60} y={-110} width={120} height={110} fill="#6A6470" stroke={INK} strokeWidth={6} />
        <path d="M -60 0 L -40 30 L 40 30 L 60 0 Z" fill="#6A6470" stroke={INK} strokeWidth={6} />
        <rect x={-20} y={-80} width={40} height={50} fill="#14101A" />
        {chute > 0 ? <path d={`M 0 30 L 0 ${30 + 330 * clamp(chute)}`} stroke="#5A3A1A" strokeWidth={22} strokeLinecap="round" opacity={0.85} /> : null}
      </g>
      <path d="M 300 -270 L 300 20" stroke="#3A2A1A" strokeWidth={6} strokeDasharray="10 14" opacity={0.6} />
      {siege > 0 ? Array.from({ length: 6 }, (_, i) => <Sil key={i} x={-600 + i * 70} feet={80} s={0.32} kind="digger" pose="walk" face="angry" t={t + i * 9} rim={RED} shadow={false} />) : null}
    </g>
  </g>
);
/** A row of hanging robes on a rail (the garderobe's wardrobe), with moths that flee. */
export const Robes: React.FC<{ t: number; x?: number; y?: number; moths?: number }> = ({ t, x = 960, y = 260, moths = -1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={-520} y1={0} x2={520} y2={0} stroke="#6A4A2A" strokeWidth={16} strokeLinecap="round" />
    {Array.from({ length: 5 }, (_, i) => { const cx = -400 + i * 200, c = ['#5A2A3A', '#2A3A5A', '#4A4A2A', '#5A3A2A', '#3A2A4A'][i]; return (
      <g key={i} transform={`rotate(${Math.sin(t * 0.04 + i) * 2} ${cx} 0)`}>
        <path d={`M ${cx} 0 L ${cx} 30`} stroke="#3A2A1A" strokeWidth={6} />
        <path d={`M ${cx - 60} 40 L ${cx + 60} 40 L ${cx + 90} 500 L ${cx - 90} 500 Z`} fill={c} stroke={INK} strokeWidth={6} />
        <path d={`M ${cx - 60} 40 L ${cx - 110} 220 L ${cx - 80} 230 L ${cx - 50} 110`} fill={c} stroke={INK} strokeWidth={5} />
        <path d={`M ${cx + 60} 40 L ${cx + 110} 220 L ${cx + 80} 230 L ${cx + 50} 110`} fill={c} stroke={INK} strokeWidth={5} />
      </g>); })}
    {moths >= 0 ? Array.from({ length: 7 }, (_, i) => { const d = moths * (6 + i); return <g key={i} transform={`translate(${-200 + i * 80 + d * (i % 2 ? 1 : -1)} ${200 - d * 1.2})`}><path d={`M 0 0 L -16 ${-10 + Math.sin(t * 2 + i) * 8} L -6 8 Z M 0 0 L 16 ${-10 + Math.sin(t * 2 + i) * 8} L 6 8 Z`} fill="#B8A88A" /></g>; }) : null}
  </g>
);
/** A lantern on a pole or in a hand. */
export const Lantern: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={180 + 10 * Math.sin(t * 0.5)} fill="#FFB45A" opacity={0.3} filter="url(#gsB48)" style={scr} />
    <path d="M -30 -50 L 30 -50 L 38 40 L -38 40 Z" fill="#FFC870" opacity={0.9} stroke={INK} strokeWidth={6} />
    <path d="M -40 -50 L 40 -50 M -40 40 L 40 40 M 0 -50 L 0 -80" stroke={INK} strokeWidth={7} />
  </g>
);

// ---------------------------------------------------------------- the flush
/** Harington's flush toilet in section: a raised cistern, a valve under the seat, a pipe to a pit; `flush` 0..1
 *  runs the water down. */
export const Ajax: React.FC<{ x?: number; base?: number; s?: number; flush?: number; t: number; glow?: boolean; label?: boolean }> = ({ x = 960, base = 820, s = 1, flush = 0, t, glow, label }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    {glow ? <circle cy={-300} r={420} fill={GOLD} opacity={0.15} filter="url(#gsB48)" style={scr} /> : null}
    <rect x={-120} y={-640} width={240} height={170} fill="#5A6A7A" stroke={INK} strokeWidth={8} />
    <rect x={-104} y={-624 + 140 * clamp(flush * 1.4)} width={208} height={Math.max(0, 140 - 140 * clamp(flush * 1.4))} fill={WATER} opacity={0.85} />
    <path d="M 80 -470 L 80 -170" stroke="#5A6A7A" strokeWidth={30} />
    {flush > 0 && flush < 0.9 ? <path d={`M 80 -470 L 80 ${-470 + 300 * clamp(flush * 2)}`} stroke={WATER} strokeWidth={18} /> : null}
    <rect x={-200} y={-200} width={400} height={200} fill="#7A5232" stroke={INK} strokeWidth={8} />
    <rect x={-220} y={-220} width={440} height={30} rx={8} fill="#8A6242" stroke={INK} strokeWidth={6} />
    <ellipse cy={-206} rx={80} ry={14} fill="#1A1410" />
    <path d="M -40 -190 L -40 0 L 40 0 L 40 -190" fill="#3A3A40" stroke={INK} strokeWidth={6} />
    {flush > 0.3 && flush < 1 ? <rect x={-30} y={-190} width={60} height={190 * clamp((flush - 0.3) * 2)} fill={WATER} opacity={0.85} /> : null}
    <rect x={-60} y={-110} width={120} height={18} fill="#B8862A" stroke={INK} strokeWidth={4} transform={`rotate(${flush > 0.2 ? 30 : 0} -60 -100)`} />
    <g transform="translate(150 -230)"><line x1={0} y1={0} x2={0} y2={-120 + (flush > 0.05 ? 30 : 0)} stroke="#B8862A" strokeWidth={8} /><circle cy={-126 + (flush > 0.05 ? 30 : 0)} r={14} fill="#B8862A" stroke={INK} strokeWidth={4} /></g>
    {label ? <g><Label t={20} x={-330} y={-560} text="WATER TANK" s={34} /><Label t={20} x={330} y={-90} text="VALVE" s={34} /></g> : null}
  </g>
);
/** The S-bend in section: a white pipe that bends down and up, water sitting in the U, stink arrows stopped. */
export const SBend: React.FC<{ t: number; x?: number; y?: number; s?: number; water?: number; stink?: number; straight?: boolean }> = ({ t, x = 960, y = 470, s = 1, water = 1, stink = 1, straight }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {straight ? <g>
      <path d="M -80 -400 L -80 400 M 80 -400 L 80 400" stroke="#D8D0C0" strokeWidth={30} />
      {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${-30 + i * 20} ${380 - ((t * 6 + i * 90) % 760)} q -20 -30 0 -60 t 0 -60`} stroke={STINK} strokeWidth={10} fill="none" opacity={0.8 * stink} />)}
    </g> : <g>
      <path d="M -260 -380 L -260 40 A 160 160 0 0 0 60 40 L 60 -120 A 100 100 0 0 1 260 -120 L 260 400" stroke="#D8D0C0" strokeWidth={180} fill="none" />
      <path d="M -260 -380 L -260 40 A 160 160 0 0 0 60 40 L 60 -120 A 100 100 0 0 1 260 -120 L 260 400" stroke="#1A1E24" strokeWidth={130} fill="none" />
      <clipPath id="sbw"><path d={`M -400 ${-60 + (1 - water) * 300} L 160 ${-60 + (1 - water) * 300} L 160 300 L -400 300 Z`} /></clipPath>
      <path d="M -260 -380 L -260 40 A 160 160 0 0 0 60 40 L 60 -120" stroke={WATER} strokeWidth={130} fill="none" clipPath="url(#sbw)" opacity={0.9} />
      {Array.from({ length: 3 }, (_, i) => { const yy = 380 - ((t * 5 + i * 120) % 360); return <path key={i} d={`M ${240 + (i - 1) * 20} ${yy} q -20 -30 0 -60 t 0 -60`} stroke={STINK} strokeWidth={10} fill="none" opacity={0.8 * stink} />; })}
      {water > 0.8 ? <g><path d="M 200 -260 l 120 -120 m 0 120 l -120 -120" stroke={RED} strokeWidth={20} opacity={0.6} transform="translate(-20 300)" /></g> : null}
    </g>}
  </g>
);
/** A pump on a street corner with a long handle (optionally without its handle). */
export const Pump: React.FC<{ x: number; base: number; s?: number; handle?: boolean; glow?: string }> = ({ x, base, s = 1, handle = true, glow }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    {glow ? <circle cy={-250} r={260} fill={glow} opacity={0.2} filter="url(#gsB48)" style={scr} /> : null}
    <rect x={-50} y={-440} width={100} height={440} fill="#2A2E34" stroke={INK} strokeWidth={7} />
    <path d="M -64 -440 L 64 -440 L 50 -500 L -50 -500 Z" fill="#2A2E34" stroke={INK} strokeWidth={6} /><circle cy={-520} r={30} fill="#2A2E34" stroke={INK} strokeWidth={6} />
    <path d="M 50 -300 L 110 -300 L 110 -260" stroke="#2A2E34" strokeWidth={26} fill="none" />
    {handle ? <path d="M -50 -360 L -230 -280" stroke="#2A2E34" strokeWidth={22} strokeLinecap="round" /> : null}
    <rect x={-90} y={-30} width={180} height={30} fill="#3A3E44" />
  </g>
);
/** A germ: a green blob with legs and a mean face. */
export const Germ: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 0.3 + x) * 8}) scale(${s}) rotate(${Math.sin(t * 0.2 + y) * 10})`}>
    <circle r={60} fill="#6A9A2A" opacity={0.4} filter="url(#gsB12)" />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.63) * 64} y2={Math.sin(i * 0.63) * 64} stroke="#4A7A1A" strokeWidth={6} strokeLinecap="round" />)}
    <circle r={46} fill="#7AAA3A" stroke={INK} strokeWidth={5} />
    <path d="M -22 -10 L -6 -4 M 22 -10 L 6 -4" stroke={INK} strokeWidth={5} /><circle cx={-14} cy={2} r={6} fill="#FFF" /><circle cx={14} cy={2} r={6} fill="#FFF" />
    <path d="M -16 22 Q 0 12 16 22" stroke={INK} strokeWidth={5} fill="none" />
  </g>
);
/** A brick Victorian sewer tunnel receding to a vanishing point, with gas lamps and flowing water. */
export const VTunnel: React.FC<{ t: number; water?: number; men?: boolean; light?: string }> = ({ t, water = 1, men, light = P.lamp }) => (
  <g>
    <Fill c="#120C0A" />
    {Array.from({ length: 9 }, (_, i) => { const k = 1 - i * 0.1; return <ellipse key={i} cx={960} cy={480} rx={900 * k} ry={620 * k} fill="none" stroke={['#7A4A32', '#6E4230', '#623A2A', '#563426', '#4A2E22', '#40281E', '#36221A', '#2C1C16', '#221612'][i]} strokeWidth={70 * k} />; })}
    {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <line key={i} x1={960 + Math.cos(a) * 120} y1={480 + Math.sin(a) * 82} x2={960 + Math.cos(a) * 900} y2={480 + Math.sin(a) * 620} stroke="#1A100C" strokeWidth={3} opacity={0.6} />; })}
    <ellipse cx={960} cy={480} rx={110} ry={76} fill={light} opacity={0.55} />
    <ellipse cx={960} cy={480} rx={300} ry={200} fill={light} opacity={0.2} filter="url(#gsB48)" style={scr} />
    {water > 0 ? <path d="M 120 1080 L 860 560 L 1060 560 L 1800 1080 Z" fill="#2A3A34" opacity={0.95} /> : null}
    {water > 0 ? Array.from({ length: 16 }, (_, i) => { const d = ((i * 60 + t * 3) % 500) / 500; return <line key={i} x1={960 - 60 - d * 700} y1={560 + d * 520} x2={960 - 20 - d * 500} y2={560 + d * 520} stroke="#8AB0A0" strokeWidth={3} opacity={0.5} />; }) : null}
    {men ? <g><Sil x={620} feet={980} s={0.95} kind="victorian" pose="point" face="happy" t={t} rim={light} /><Lantern x={760} y={700} t={t} s={0.6} /></g> : null}
  </g>
);
/** A glass-and-iron exhibition hall (wide), with flags and crowds. */
export const GlassHall: React.FC<{ t: number; id: string; inside?: boolean }> = ({ t, id, inside }) => (
  <g>
    <Back id={id} t={t} top="#3A5070" mid="#C8B898" hz={780} lx={1500} ly={200} sun rays />
    {inside ? null : <g>
      <path d="M 100 780 L 100 460 L 600 460 L 600 360 A 360 260 0 0 1 1320 360 L 1320 460 L 1820 460 L 1820 780 Z" fill="#A8C8D8" opacity={0.55} stroke="#E8F2F8" strokeWidth={8} />
      {Array.from({ length: 34 }, (_, i) => <line key={i} x1={100 + i * 50} y1={460} x2={100 + i * 50} y2={780} stroke="#E8F2F8" strokeWidth={3} opacity={0.7} />)}
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={100} y1={500 + i * 50} x2={1820} y2={500 + i * 50} stroke="#E8F2F8" strokeWidth={3} opacity={0.6} />)}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${640 + i * 58} 360 Q ${960} ${100 - Math.abs(i - 5.5) * 6} ${1280 - i * 58} 360`} stroke="#E8F2F8" strokeWidth={3} fill="none" opacity={0.5} />)}
      {[300, 960, 1620].map((x, i) => <g key={i}><line x1={x} y1={i === 1 ? 100 : 460} x2={x} y2={i === 1 ? 20 : 380} stroke="#3A3A40" strokeWidth={6} /><path d={`M ${x} ${i === 1 ? 20 : 380} l ${70 + Math.sin(t * 0.2 + i) * 8} 18 l ${-70 - Math.sin(t * 0.2 + i) * 8} 18 Z`} fill={RED} /></g>)}
    </g>}
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={60 + i * 47} cy={830 + (i % 3) * 20} r={22} fill="#1A1820" stroke="#C8B898" strokeWidth={2} />)}
  </g>
);
/** A Victorian high-tank pull-chain toilet. */
export const ChainLoo: React.FC<{ x: number; base: number; s?: number; t: number; pull?: number; gold?: boolean }> = ({ x, base, s = 1, t, pull = 0, gold }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x={-150} y={-820} width={300} height={140} rx={10} fill={gold ? GOLD : '#3A4A3A'} stroke={INK} strokeWidth={7} />
    <path d="M -150 -700 Q 0 -670 150 -700" stroke="#B8862A" strokeWidth={10} fill="none" />
    <path d="M 100 -680 L 100 -260" stroke="#8A8A90" strokeWidth={22} />
    <line x1={-120} y1={-680} x2={-120} y2={-400 + pull * 40} stroke="#B8B0A0" strokeWidth={5} strokeDasharray="8 6" />
    <rect x={-136} y={-404 + pull * 40} width={32} height={60} rx={14} fill="#E8E0D0" stroke={INK} strokeWidth={5} />
    <path d="M -110 -250 Q -120 -140 -70 -80 L -50 0 L 50 0 L 70 -80 Q 120 -140 110 -250 Z" fill="#EDE8E0" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-80 + i * 40} -220 q 10 40 0 80`} stroke={BLUE} strokeWidth={5} fill="none" opacity={0.6} />)}
    <rect x={-140} y={-270} width={280} height={36} rx={14} fill="#6A4428" stroke={INK} strokeWidth={6} />
    {pull > 0.5 ? <path d={`M 100 -260 Q 40 -240 0 -230`} stroke={WATER} strokeWidth={18} fill="none" opacity={0.85} /> : null}
  </g>
);
/** A modern toilet, front three-quarter (white, with an optional glowing control panel and heated seat). */
export const Toilet: React.FC<{ x: number; base: number; s?: number; t: number; smart?: boolean; gold?: boolean; lid?: number }> = ({ x, base, s = 1, t, smart, gold, lid = 0 }) => {
  const c = gold ? GOLD : '#EDEAE4';
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      {gold ? <circle cy={-260} r={360} fill={GOLD} opacity={0.25} filter="url(#gsB48)" style={scr} /> : null}
      <ellipse cy={6} rx={170} ry={26} fill="#000" opacity={0.45} filter="url(#gsB6)" />
      <rect x={-150} y={-600} width={300} height={220} rx={24} fill={c} stroke={INK} strokeWidth={7} />
      <path d="M -170 -380 L 170 -380 Q 180 -250 110 -160 L 80 0 L -80 0 L -110 -160 Q -180 -250 -170 -380 Z" fill={c} stroke={INK} strokeWidth={7} />
      <ellipse cy={-380} rx={190} ry={60} fill={c} stroke={INK} strokeWidth={7} />
      <ellipse cy={-380} rx={130} ry={36} fill="#2A3A44" />
      <g transform={`translate(0 -400) rotate(${-lid * 80} 0 -40)`}><ellipse rx={190} ry={60} fill={c} stroke={INK} strokeWidth={7} opacity={lid > 0 ? 1 : 0} /></g>
      {smart ? <g><rect x={190} y={-420} width={110} height={170} rx={16} fill="#1A2028" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={220 + (i % 2) * 50} cy={-390 + Math.floor(i / 2) * 50} r={14} fill={['#5AC8FA', '#FF8A5A', '#8AE85A'][i % 3]} opacity={0.6 + 0.4 * Math.sin(t * 0.2 + i)} />)}{Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${-60 + i * 60} -440 q -14 -24 0 -48 t 0 -48`} stroke="#FF8A5A" strokeWidth={6} fill="none" opacity={0.5} transform={`translate(0 ${-((t * 2 + i * 20) % 40)})`} />)}</g> : null}
    </g>
  );
};
/** A roll of toilet paper (optionally unrolling). */
export const Roll: React.FC<{ x: number; y: number; s?: number; un?: number; rot?: number }> = ({ x, y, s = 1, un = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {un > 0 ? <path d={`M 0 90 L 0 ${90 + un * 500}`} stroke="#F2EEE4" strokeWidth={200} /> : null}
    {un > 0 ? Array.from({ length: Math.floor(un * 5) }, (_, i) => <line key={i} x1={-100} y1={190 + i * 100} x2={100} y2={190 + i * 100} stroke="#B8B0A0" strokeWidth={3} strokeDasharray="8 8" />) : null}
    <rect x={-100} y={-90} width={200} height={180} fill="#F2EEE4" stroke={INK} strokeWidth={6} />
    <ellipse cx={-100} cy={0} rx={30} ry={90} fill="#E2DCD0" stroke={INK} strokeWidth={6} />
    <ellipse cx={-100} cy={0} rx={10} ry={30} fill="#8A7A60" />
    <ellipse cx={100} cy={0} rx={30} ry={90} fill="#F2EEE4" stroke={INK} strokeWidth={6} />
  </g>
);
/** An old phone screen with a feed scrolling. */
export const Phone: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number }> = ({ x, y, s = 1, t, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle r={300} fill="#5AC8FA" opacity={0.15} filter="url(#gsB48)" style={scr} />
    <rect x={-150} y={-300} width={300} height={600} rx={40} fill="#14161C" stroke={INK} strokeWidth={8} />
    <rect x={-130} y={-270} width={260} height={540} rx={20} fill="#2A3240" />
    <clipPath id="phc"><rect x={-130} y={-270} width={260} height={540} rx={20} /></clipPath>
    <g clipPath="url(#phc)">{Array.from({ length: 8 }, (_, i) => { const yy = -270 + ((i * 160 - t * 8) % 1280 + 1280) % 1280 - 160; return <g key={i}><rect x={-110} y={yy} width={220} height={120} rx={12} fill={['#5A6A8A', '#8A5A6A', '#5A8A6A', '#8A7A5A'][i % 4]} /><rect x={-110} y={yy + 128} width={150} height={12} rx={6} fill="#8A92A0" /></g>; })}</g>
  </g>
);
