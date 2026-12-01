import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT, LEG_LEN, HEAD } from '../../engine';
import { W, Mood, MOODS, Sky, City, Street, Punch, Burst, Counter, Calendar, Clock, popIn, clamp, lerp, easeOut, Glow, INK } from '../molasses/kit';
import { Rays, Clouds, Lamp, Shadow } from '../great-stink/shots';
import { Man, Txt, Speech, BigX, Car, Ex } from '../exploding-whale/shots';
import { Canal } from '../tulip-mania/shots';
import words from './words.json';

// "Picasso în sobă" (Rotterdam 2012 -> Carcaliu 2013): a Romanian story Short in the style of the user's BNR-heist reference:
// purple dusk mood, dark silhouettes with a glowing rim and white eyes, red masks on the thieves, colour only on the key
// thing (the paintings, the fire). Things appear on their spoken word: since(f, 'word', n) = frames since the n-th time
// (0-based, whole script) that word is said. Key content sits between y 280 and 1150 (captions at y 1200).

type S = React.FC<ShotProps>;
const scr = { mixBlendMode: 'screen' as const };
const GOLD = '#E2B04A', FIRE = '#FF7A2A', MASK = '#D8322A', NIGHT: Mood = 'night';
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
const on = (t: number) => t >= 0;

// ---------------------------------------------------------------- the paintings (pastiches drawn in code, not copies)
type Art = 'picasso' | 'monet' | 'matisse' | 'gauguin' | 'freud' | 'haan' | 'monet2';
const ArtBody: React.FC<{ k: Art; w: number; h: number }> = ({ k, w, h }) => {
  const x0 = -w / 2, y0 = -h / 2;
  if (k === 'picasso') return (<g>
    <rect x={x0} y={y0} width={w} height={h} fill="#2A4A8A" />
    <path d={`M ${x0} ${y0} L 0 ${y0 + h * 0.5} L ${x0} ${y0 + h} Z`} fill="#E8C23A" />
    <path d={`M ${-w * 0.2} ${-h * 0.3} L ${w * 0.25} ${-h * 0.35} L ${w * 0.3} ${h * 0.15} L ${-w * 0.15} ${h * 0.2} Z`} fill="#F2DCC0" stroke={INK} strokeWidth={4} />
    <path d={`M ${-w * 0.2} ${-h * 0.3} L ${w * 0.05} ${-h * 0.32} L ${0} ${h * 0.18} L ${-w * 0.15} ${h * 0.2} Z`} fill="#D8402E" />
    <circle cx={w * 0.12} cy={-h * 0.12} r={w * 0.05} fill={INK} /><path d={`M ${-w * 0.1} ${-h * 0.15} l ${w * 0.08} ${h * 0.04}`} stroke={INK} strokeWidth={6} />
    <path d={`M ${-w * 0.25} ${-h * 0.33} L 0 ${-h * 0.48} L ${w * 0.3} ${-h * 0.36}`} fill="#1A1A1A" stroke={INK} strokeWidth={4} />
    <path d={`M ${-w * 0.3} ${h * 0.25} L ${w * 0.35} ${h * 0.22} L ${w * 0.4} ${h * 0.5} L ${-w * 0.35} ${h * 0.5} Z`} fill="#3AA06A" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-w * 0.25 + i * w * 0.2} ${h * 0.25} l ${w * 0.1} ${h * 0.12} l ${w * 0.1} ${-h * 0.12}`} fill="#E8C23A" stroke={INK} strokeWidth={3} />)}
  </g>);
  if (k === 'monet' || k === 'monet2') return (<g>
    <rect x={x0} y={y0} width={w} height={h} fill={k === 'monet' ? '#8A8AB8' : '#9AA0A8'} />
    <rect x={x0} y={y0 + h * 0.55} width={w} height={h * 0.45} fill={k === 'monet' ? '#6A6A9A' : '#7A8890'} />
    <circle cx={w * 0.15} cy={-h * 0.18} r={w * 0.11} fill="#F2A23A" opacity={0.9} />
    <path d={`M ${x0} ${h * 0.05} ${Array.from({ length: 5 }, (_, i) => `Q ${x0 + (i + 0.5) * w / 5} ${-h * 0.12} ${x0 + (i + 1) * w / 5} ${h * 0.05}`).join(' ')} L ${-x0} ${h * 0.12} L ${x0} ${h * 0.12} Z`} fill="#4A4A70" opacity={0.85} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${x0 + (i % 7) * w / 7 + 10} ${h * (0.2 + Math.floor(i / 7) * 0.12)} l ${w * 0.08} 0`} stroke="#F2A23A" strokeWidth={5} opacity={0.7} />)}
    <rect x={x0} y={y0} width={w} height={h} fill="#C8C8E8" opacity={0.25} />
  </g>);
  if (k === 'matisse') return (<g>
    <rect x={x0} y={y0} width={w} height={h} fill="#E8C23A" />
    <rect x={x0} y={y0} width={w * 0.45} height={h} fill="#D8503A" />
    <circle cx={-w * 0.05} cy={-h * 0.18} r={w * 0.13} fill="#F2DCC0" stroke={INK} strokeWidth={4} />
    <path d={`M ${-w * 0.05} ${-h * 0.32} q ${w * 0.18} 0 ${w * 0.16} ${h * 0.12}`} fill="#2A2A2A" />
    <path d={`M ${-w * 0.25} ${h * 0.45} Q ${-w * 0.3} ${-h * 0.02} ${-w * 0.05} ${-h * 0.04} Q ${w * 0.2} ${-h * 0.02} ${w * 0.2} ${h * 0.45} Z`} fill="#F8F4EC" stroke={INK} strokeWidth={4} />
    <rect x={w * 0.02} y={h * 0.08} width={w * 0.2} height={h * 0.12} fill="#3A6AA0" stroke={INK} strokeWidth={3} transform={`rotate(-12 ${w * 0.1} ${h * 0.14})`} />
  </g>);
  if (k === 'gauguin') return (<g>
    <rect x={x0} y={y0} width={w} height={h} fill="#3A8A5A" />
    <rect x={-w * 0.3} y={-h * 0.4} width={w * 0.6} height={h * 0.45} fill="#7AC8D8" stroke="#6A3A1A" strokeWidth={10} />
    <path d={`M ${-w * 0.3} ${h * 0.5} Q ${-w * 0.2} ${-h * 0.05} 0 ${-h * 0.05} Q ${w * 0.2} ${-h * 0.05} ${w * 0.3} ${h * 0.5} Z`} fill="#E87A3A" />
    <circle cx={0} cy={-h * 0.12} r={w * 0.1} fill="#B8703A" stroke={INK} strokeWidth={3} />
  </g>);
  if (k === 'freud') return (<g>
    <rect x={x0} y={y0} width={w} height={h} fill="#5A4A3A" />
    <ellipse cx={0} cy={0} rx={w * 0.3} ry={h * 0.36} fill="#E8C8B0" stroke={INK} strokeWidth={4} />
    <path d={`M ${-w * 0.14} ${-h * 0.04} q ${w * 0.06} ${h * 0.03} ${w * 0.1} 0 M ${w * 0.04} ${-h * 0.04} q ${w * 0.06} ${h * 0.03} ${w * 0.1} 0`} stroke={INK} strokeWidth={4} fill="none" />
    <path d={`M ${-w * 0.3} ${-h * 0.1} Q ${-w * 0.3} ${-h * 0.45} 0 ${-h * 0.42} Q ${w * 0.3} ${-h * 0.45} ${w * 0.3} ${-h * 0.1}`} fill="#8A5A2A" />
  </g>);
  return (<g>
    <rect x={x0} y={y0} width={w} height={h} fill="#3A2A1A" />
    <ellipse cx={0} cy={-h * 0.05} rx={w * 0.25} ry={h * 0.3} fill="#C89A6A" stroke={INK} strokeWidth={4} />
    <path d={`M ${-w * 0.22} ${h * 0.12} Q 0 ${h * 0.35} ${w * 0.22} ${h * 0.12} L ${w * 0.3} ${h * 0.5} L ${-w * 0.3} ${h * 0.5} Z`} fill="#6A3A1A" />
  </g>);
};
/** A framed painting; burn 0..1 chars it from the bottom with flames; glow haloes it. */
const Painting: React.FC<{ k: Art; x: number; y: number; w?: number; h?: number; rot?: number; s?: number; burn?: number; glow?: number; t?: number }> = ({ k, x, y, w = 300, h = 380, rot = 0, s = 1, burn = 0, glow = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 ? <rect x={-w / 2 - 60} y={-h / 2 - 60} width={w + 120} height={h + 120} rx={40} fill="#FFD27A" opacity={0.35 * glow} filter="url(#gsB24)" style={scr} /> : null}
    <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={6} fill={GOLD} stroke={INK} strokeWidth={8} />
    <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} fill="none" stroke="#9A6A1A" strokeWidth={8} />
    <g><ArtBody k={k} w={w} h={h} /></g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={5} />
    {burn > 0 ? <g>
      <rect x={-w / 2 - 30} y={h / 2 + 30 - (h + 60) * burn} width={w + 60} height={(h + 60) * burn} fill="#1A0E0A" opacity={0.92} />
      {Array.from({ length: 7 }, (_, i) => { const fx = -w / 2 + (i + 0.5) * w / 7, fy = h / 2 + 30 - (h + 60) * burn, fh = 60 + 40 * Math.sin(t * 0.6 + i * 2); return <path key={i} d={`M ${fx - 26} ${fy + 10} Q ${fx - 20} ${fy - fh * 0.6} ${fx} ${fy - fh} Q ${fx + 20} ${fy - fh * 0.6} ${fx + 26} ${fy + 10} Z`} fill={i % 2 ? '#FFC23A' : FIRE} />; })}
    </g> : null}
  </g>
);

// ---------------------------------------------------------------- people
/** A thief: the story silhouette with a cap and a red scarf over the mouth (like the reference's robbers). */
export const Thief: React.FC<{ x: number; feet: number; s: number; mood?: Mood; t: number; g?: 'stand' | 'run' | 'point' | 'shock' | 'vote' | 'dig'; flip?: boolean; ph?: number; e?: Ex; bag?: boolean }> = ({ x, feet, s, mood = NIGHT, t, g = 'stand', flip, ph = 0, e = 'smug', bag }) => {
  const hop = g === 'run' ? Math.abs(Math.sin(t * 0.5 + ph)) * 18 : 0;
  const hy = feet - hop - LEG_LEN * s + HEAD.y * s, r = HEAD.r * s;
  return (
    <g>
      <Man x={x} feet={feet} s={s} mood={mood} t={t} g={g} hat="cap" flip={flip} ph={ph} e={e} />
      <path d={`M ${x - r * 0.95} ${hy + r * 0.2} Q ${x} ${hy + r * 0.05} ${x + r * 0.95} ${hy + r * 0.2} L ${x + r * 0.8} ${hy + r * 0.85} Q ${x} ${hy + r * 1.1} ${x - r * 0.8} ${hy + r * 0.85} Z`} fill={MASK} stroke={INK} strokeWidth={3 * s} />
      {bag ? <Bag x={x + (flip ? -70 : 70) * s} y={feet - 120 * s} s={0.5 * s} /> : null}
    </g>
  );
};
/** A village woman in a headscarf (basma) and a long skirt. */
export const Mama: React.FC<{ x: number; feet: number; s: number; mood?: Mood; t: number; g?: 'stand' | 'run' | 'point' | 'shock' | 'vote' | 'dig'; flip?: boolean; e?: Ex }> = ({ x, feet, s, mood = NIGHT, t, g = 'stand', flip, e = 'scared' }) => {
  const hy = feet - LEG_LEN * s + HEAD.y * s, r = HEAD.r * s, rim = MOODS[mood].rim;
  return (
    <g>
      <Man x={x} feet={feet} s={s} mood={mood} t={t} g={g} hat="none" flip={flip} e={e} />
      <path d={`M ${x - 46 * s} ${hy + 160 * s} L ${x + 46 * s} ${hy + 160 * s} L ${x + 120 * s} ${feet - 10 * s} L ${x - 120 * s} ${feet - 10 * s} Z`} fill="#5A2A4A" stroke={rim} strokeWidth={3} />
      {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={x - 60 * s + i * 40 * s} cy={feet - 60 * s} r={8 * s} fill="#E8B04A" opacity={0.8} />)}
      <path d={`M ${x - r * 1.15} ${hy + r * 0.35} Q ${x - r * 1.25} ${hy - r * 1.2} ${x} ${hy - r * 1.25} Q ${x + r * 1.25} ${hy - r * 1.2} ${x + r * 1.15} ${hy + r * 0.35} Q ${x + r * 0.6} ${hy - r * 0.6} ${x} ${hy - r * 0.62} Q ${x - r * 0.6} ${hy - r * 0.6} ${x - r * 1.15} ${hy + r * 0.35} Z`} fill="#3A2A5A" stroke={rim} strokeWidth={3} />
      <path d={`M ${x - r * 0.3} ${hy + r * 0.95} L ${x} ${hy + r * 1.5} L ${x + r * 0.3} ${hy + r * 0.95}`} fill="#3A2A5A" />
    </g>
  );
};
export const Cop: React.FC<{ x: number; feet: number; s: number; t: number; flip?: boolean; g?: 'stand' | 'point' | 'run'; e?: Ex }> = ({ x, feet, s, t, flip, g = 'stand', e = 'angry' }) => {
  const hy = feet - LEG_LEN * s + HEAD.y * s, r = HEAD.r * s;
  return (
    <g>
      <Man x={x} feet={feet} s={s} mood="cold" t={t} g={g} hat="none" flip={flip} e={e} />
      <path d={`M ${x - r * 1.05} ${hy - r * 0.55} L ${x + r * 1.05} ${hy - r * 0.55} L ${x + r * 0.8} ${hy - r * 1.25} L ${x - r * 0.8} ${hy - r * 1.25} Z`} fill="#1A2A4A" stroke="#9FE3FF" strokeWidth={3} />
      <rect x={x - r * 1.25} y={hy - r * 0.62} width={r * 2.5} height={r * 0.18} fill="#0A1426" />
      <circle cx={x} cy={hy - r * 0.9} r={r * 0.14} fill="#FFD23F" />
    </g>
  );
};

// ---------------------------------------------------------------- props
/** A striped raffia market bag (sacoșă de rafie). */
export const Bag: React.FC<{ x: number; y: number; s?: number; rot?: number; full?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, full }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {full}
    <path d="M -160 -120 L 160 -120 L 140 160 L -140 160 Z" fill="#F2EEE4" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-152 + i * 2} y={-90 + i * 62} width={300 - i * 4} height={24} fill={i % 2 ? '#2A5AC8' : '#D8322A'} />)}
    <path d="M -100 -120 Q -100 -220 0 -220 Q 100 -220 100 -120" stroke={INK} strokeWidth={14} fill="none" />
  </g>
);
/** A tall tiled Romanian stove (sobă de teracotă) with an iron door; `open` 0..1, `fire` 0..1. */
const Soba: React.FC<{ x: number; base: number; s?: number; t: number; open?: number; fire?: number; inside?: React.ReactNode }> = ({ x, base, s = 1, t, open = 0, fire = 1, inside }) => {
  const fl = 1 + 0.1 * Math.sin(t * 0.9) + 0.05 * Math.sin(t * 2.3);
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      {fire > 0 ? <circle cx={0} cy={-260} r={520 * fl} fill={FIRE} opacity={0.3 * fire} filter="url(#gsB48)" style={scr} /> : null}
      <rect x={-230} y={-900} width={460} height={900} rx={16} fill="#C8B49A" stroke={INK} strokeWidth={10} />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 3 }, (_, c) => <rect key={`${r}${c}`} x={-210 + c * 140} y={-880 + r * 140} width={130} height={130} rx={10} fill={(r + c) % 2 ? '#D8C8AE' : '#CDB898'} stroke="#8A7A60" strokeWidth={4} />))}
      <rect x={-250} y={-940} width={500} height={60} rx={10} fill="#A8947A" stroke={INK} strokeWidth={8} />
      <rect x={-130} y={-380} width={260} height={220} rx={12} fill="#1A0E0A" stroke={INK} strokeWidth={8} />
      {fire > 0 ? <g>{Array.from({ length: 6 }, (_, i) => { const h = (90 + (i % 3) * 40) * fl * fire * (1 + 0.25 * Math.sin(t * 0.8 + i)); return <path key={i} d={`M ${-110 + i * 44} -170 Q ${-100 + i * 44} ${-170 - h * 0.6} ${-88 + i * 44} ${-170 - h} Q ${-70 + i * 44} ${-170 - h * 0.6} ${-66 + i * 44} -170 Z`} fill={i % 2 ? '#FFC23A' : FIRE} />; })}
        <rect x={-130} y={-380} width={260} height={220} fill="#FF9A3A" opacity={0.25} filter="url(#gsB12)" style={scr} /></g> : null}
      {inside}
      <g transform={`translate(-130 -380) scale(${1 - open * 1.8} 1)`}><rect x={0} y={0} width={260} height={220} rx={12} fill="#2A2A2E" stroke={INK} strokeWidth={8} />{[0, 1, 2].map((i) => <rect key={i} x={40 + i * 70} y={60} width={30} height={100} rx={8} fill="#121216" />)}<circle cx={230} cy={110} r={14} fill="#8A8A8A" /></g>
    </g>
  );
};
export const Smoke: React.FC<{ x: number; y: number; t: number; s?: number; c?: string }> = ({ x, y, t, s = 1, c = '#8A7A9A' }) => (
  <g>{Array.from({ length: 6 }, (_, i) => { const q = ((t * 0.012 + i / 6) % 1); return <circle key={i} cx={x + Math.sin(q * 6 + i) * 30 * s + q * 60 * s} cy={y - q * 420 * s} r={(18 + q * 60) * s} fill={c} opacity={0.5 * (1 - q)} />; })}</g>
);
const Stopwatch: React.FC<{ t: number; secs: number; x?: number; y?: number; s?: number }> = ({ t, secs, x = 540, y = 640, s = 1 }) => {
  const m = Math.floor(secs / 60), ss = Math.floor(secs % 60);
  return (
    <g transform={`translate(${x} ${y}) scale(${popIn(t) * s})`}>
      <rect x={-40} y={-300} width={80} height={60} rx={10} fill="#C8C8D0" stroke={INK} strokeWidth={8} />
      <circle r={250} fill="#F4EEE2" stroke={INK} strokeWidth={14} /><circle r={225} fill="none" stroke="#D8322A" strokeWidth={10} strokeDasharray={`${(secs / 180) * 1414} 1414`} transform="rotate(-90)" />
      <rect x={-6} y={-200} width={12} height={200} rx={6} fill={INK} transform={`rotate(${secs * 6})`} />
      <text y={120} textAnchor="middle" fontFamily={FONT.ui} fontSize={92} fill={INK}>{`${m}:${String(ss).padStart(2, '0')}`}</text>
    </g>
  );
};
export const Stamp: React.FC<{ t: number; x: number; y: number; text: string; rot?: number; size?: number; c?: string }> = ({ t, x, y, text, rot = -10, size = 96, c = '#E0283A' }) => {
  if (t < 0) return null;
  const k = t < 4 ? 1.8 - 0.8 * (t / 4) : 1, w = text.length * size * 0.62 + 80;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp(t / 2)}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.4} rx={14} fill="#00000055" stroke={c} strokeWidth={14} />
      <text y={size * 0.28} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={size} fill={c} stroke="#140A12" strokeWidth={size * 0.06} paintOrder="stroke">{text}</text>
    </g>
  );
};
export const Siren: React.FC<{ t: number; o?: number }> = ({ t, o = 0.5 }) => (
  <g style={scr}>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill={Math.floor(t / 6) % 2 ? '#2A4AFF' : '#FF2A3A'} opacity={o * 0.35} />
    <circle cx={Math.floor(t / 6) % 2 ? 150 : 930} cy={400} r={500} fill={Math.floor(t / 6) % 2 ? '#2A4AFF' : '#FF2A3A'} opacity={o} filter="url(#gsB48)" />
  </g>
);

// ---------------------------------------------------------------- sets
/** A night street in a small Romanian town: blocks, houses with lit windows, lamps, a sign. */
export const Town: React.FC<{ id: string; t: number; sign?: string }> = ({ id, t, sign }) => (
  <g>
    <Sky id={id} mood={NIGHT} moon sunX={800} sunY={380} />
    <Clouds mood={NIGHT} t={t} y={420} o={0.6} />
    <City mood={NIGHT} />
    <Street mood={NIGHT} y={1270} />
    <Lamp x={140} base={1290} s={1} t={t} /><Lamp x={940} base={1290} s={1} t={t} />
    {sign ? <g transform="translate(540 330)"><rect x={-180} y={-54} width={360} height={90} rx={10} fill="#1A5AB0" stroke="#FFF" strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#FFF">{sign}</text></g> : null}
  </g>
);
/** The museum: a flat modern glass-and-concrete box at night, its name on the side, trees, a ramp. */
const Museum: React.FC<{ id: string; t: number; lit?: number }> = ({ id, t, lit = 1 }) => {
  const m = MOODS[NIGHT];
  return (
    <g>
      <Sky id={id} mood={NIGHT} moon sunX={820} sunY={360} />
      <Clouds mood={NIGHT} t={t} y={400} o={0.6} />
      <rect x={-300} y={900} width={W + 600} height={300} fill={m.layers[1]} />
      <rect x={60} y={640} width={960} height={460} fill="#2A2440" stroke={m.rim} strokeWidth={4} />
      <rect x={60} y={620} width={960} height={40} fill="#3A3458" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={90 + i * 116} y={700} width={96} height={240} fill="#FFE2A0" opacity={0.15 + 0.3 * lit * (i % 3 === 1 ? 1 : 0.4)} />)}
      <rect x={60} y={960} width={960} height={140} fill="#1A1630" />
      <rect x={660} y={500} width={300} height={140} fill="#2A2440" stroke={m.rim} strokeWidth={4} />
      <text x={810} y={598} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={66} fill="#FF5A4A" style={{ filter: 'drop-shadow(0 0 12px #FF5A4A)' }}>KUNSTHAL</text>
      <path d="M -100 1150 L 1180 1150 L 1180 2000 L -100 2000 Z" fill={m.ground} />
      <path d="M 100 1150 L 500 1000 L 560 1000 L 200 1150 Z" fill="#3A3458" />
      {[[-20, 1160, 1.1], [1060, 1170, 1]].map(([x, b, s], i) => <g key={i} transform={`translate(${x} ${b}) scale(${s})`}><rect x={-14} y={-180} width={28} height={180} fill="#140E20" /><circle cx={0} cy={-260} r={120} fill="#1E1630" /></g>)}
    </g>
  );
};
/** A gallery room: white-ish walls in night light, spotlight cones and framed paintings. */
const Gallery: React.FC<{ t: number; arts?: (Art | null)[]; dark?: number; spots?: boolean }> = ({ t, arts = ['picasso', 'monet', 'matisse'], dark = 0.3, spots = true }) => (
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#3A3050" />
    <rect x={-300} y={1080} width={W + 600} height={1000} fill="#1E1830" />
    <path d="M -300 1080 L 1380 1080" stroke="#C9A2FF" strokeWidth={4} opacity={0.4} />
    {arts.map((a, i) => { const x = 540 + (i - (arts.length - 1) / 2) * 330; return (
      <g key={i}>
        {spots ? <path d={`M ${x - 30} 300 L ${x - 220} 1080 L ${x + 220} 1080 L ${x + 30} 300 Z`} fill="#FFF2C8" opacity={0.12} filter="url(#gsB12)" style={scr} /> : null}
        <rect x={x - 40} y={280} width={80} height={24} rx={8} fill="#1A1424" />
        {a ? <Painting k={a} x={x} y={700} w={200} h={260} /> : <rect x={x - 130} y={540} width={260} height={320} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="18 14" opacity={0.5} />}
        <rect x={x - 50} y={900} width={100} height={30} rx={4} fill="#F2EEE4" opacity={0.7} />
      </g>); })}
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#0A0614" opacity={dark} />
  </g>
);
/** Carcaliu at night: a village lane, low houses with lit windows and chimney smoke, a fence, a dog, a well. */
const Village: React.FC<{ id: string; t: number; sign?: boolean; house?: boolean }> = ({ id, t, sign, house = true }) => {
  const m = MOODS[NIGHT];
  return (
    <g>
      <Sky id={id} mood={NIGHT} moon sunX={260} sunY={360} />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={random(`st${i}`) * 1080} cy={random(`sy${i}`) * 600 + 80} r={2 + random(`sr${i}`) * 3} fill="#FFF8EA" opacity={0.4 + 0.4 * Math.sin(t * 0.2 + i)} />)}
      <path d="M -200 960 Q 300 900 700 940 Q 1000 970 1280 920 L 1280 2000 L -200 2000 Z" fill={m.layers[0]} />
      {house ? [[200, 1060, 0.8], [880, 1040, 0.7]].map(([x, b, s], i) => (
        <g key={i} transform={`translate(${x} ${b}) scale(${s})`}>
          <rect x={-200} y={-200} width={400} height={200} fill="#4A3A5A" stroke={m.rim} strokeWidth={3} />
          <path d="M -240 -200 L 0 -360 L 240 -200 Z" fill="#2A1E3A" stroke={m.rim} strokeWidth={3} />
          <rect x={90} y={-380} width={40} height={110} fill="#2A1E3A" /><Smoke x={110} y={-390} t={t + i * 40} s={1} />
          <rect x={-140} y={-150} width={80} height={80} fill="#FFD27A" /><circle cx={-100} cy={-110} r={90} fill="#FFC870" opacity={0.35} filter="url(#gsB12)" style={scr} />
          <rect x={40} y={-150} width={80} height={80} fill="#FFD27A" opacity={0.8} />
        </g>)) : null}
      <path d="M -200 1100 Q 400 1060 1280 1110 L 1280 2000 L -200 2000 Z" fill={m.ground} />
      <g fill="#2A1E3A" stroke={m.rim} strokeWidth={2}>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-40 + i * 100} y={1010} width={16} height={110} />)}<rect x={-60} y={1030} width={1200} height={12} /><rect x={-60} y={1070} width={1200} height={12} /></g>
      {sign ? <g transform="translate(760 1100) scale(0.85)"><rect x={-8} y={-220} width={16} height={220} fill="#9A9AA8" /><rect x={-190} y={-320} width={380} height={110} rx={8} fill="#F4F4F4" stroke="#1A1A1A" strokeWidth={8} /><rect x={-178} y={-308} width={356} height={86} rx={4} fill="none" stroke="#1A1A1A" strokeWidth={4} /><text y={-245} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#1A1A1A">CARCALIU</text></g> : null}
    </g>
  );
};
/** A village kitchen at night: a lamp, a window with the moon, the stove. */
const Kitchen: React.FC<{ t: number; fire?: number; open?: number; inside?: React.ReactNode; sobaX?: number }> = ({ t, fire = 1, open = 0, inside, sobaX = 700 }) => (
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#3A2440" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-300 + (i % 10) * 180} y={200 + Math.floor(i / 10) * 300} width={170} height={4} fill="#000" opacity={0.15} />)}
    <rect x={60} y={360} width={260} height={300} rx={8} fill="#121230" stroke="#6A4A3A" strokeWidth={14} /><circle cx={230} cy={450} r={40} fill="#F4EEDA" /><path d="M 190 360 L 190 660 M 60 510 L 320 510" stroke="#6A4A3A" strokeWidth={10} />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#2A1A20" />
    <Soba x={sobaX} base={1160} s={0.95} t={t} open={open} fire={fire} inside={inside} />
    <Glow x={sobaX} y={850} r={600} kind="warm" o={0.4 * fire} />
  </g>
);

// ---------------------------------------------------------------- shots
export const S1: S = ({ t }) => (   // HOOK: the stove at night, a gold frame burning in the open door
  <g>
    <Kitchen t={t} open={1} sobaX={540} inside={<g transform="translate(0 -270)"><Painting k="picasso" x={0} y={0} w={150} h={190} burn={clamp(0.25 + t / 60)} t={t} /></g>} />
    {Array.from({ length: 14 }, (_, i) => { const q = ((t * 0.02 + i / 14) % 1); return <circle key={i} cx={540 + Math.sin(i * 7 + t * 0.1) * 160} cy={820 - q * 560} r={6} fill="#FFC23A" opacity={1 - q} style={scr} />; })}
    <Punch t={t + 6} lines={['PICASSO', 'ÎN SOBĂ']} y={280} size={130} color="#FF9A3A" kicker="CARCALIU, 2013" />
  </g>
);
export const S2: S = ({ t, f }) => (   // "niște băieți din Tulcea": three masked guys on a night street, TULCEA sign
  <g>
    <Town id="p2" t={t} sign="TULCEA" />
    <Thief x={330} feet={1240} s={1.25} t={t} flip={false} e="smug" />
    <Thief x={540} feet={1260} s={1.35} t={t + 9} e="happy" ph={1} />
    <Thief x={760} feet={1240} s={1.25} t={t + 17} flip e="smug" ph={2} />
  </g>
);
export const S3: S = ({ t, f }) => (   // "Picasso, Monet și Matisse": three paintings slam in on their names
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A1E40" />
    <Rays x={540} y={200} t={t} o={0.18} n={9} spread={140} dir={90} color="#C9A2FF" />
    {([['picasso', 'Picasso', 220, 560, -6], ['monet', 'Monet', 820, 640, 5], ['matisse', 'Matisse', 520, 900, -3]] as [Art, string, number, number, number][]).map(([k, wd, x, y, r]) => { const q = since(f, wd, 0); return on(q) ? <g key={k}><Painting k={k} x={x} y={y} w={230} h={290} rot={r} s={popIn(q, 6) * 0.95} glow={1} /><Txt x={x} y={y + 230} s={52} c="#FFD23F">{wd.toUpperCase()}</Txt></g> : null; })}
  </g>
);
export const S4: S = ({ t }) => (   // "terminat în sobă": close on the stove mouth, flames swallow a frame
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1A0A0C" />
    <g transform="translate(540 1500) scale(2.1)"><Soba x={0} base={0} t={t} open={1} fire={1} inside={<g transform="translate(0 -270)"><Painting k="monet" x={0} y={0} w={150} h={180} rot={8} burn={clamp(t / 40)} t={t} /></g>} /></g>
    <Glow x={540} y={900} r={800} kind="red" o={0.6} />
  </g>
);
export const S5: S = ({ t, f }) => (   // "Nu glumesc... pe bune": a newspaper front page lands with a stamp
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A1E40" />
    <g transform={`translate(540 720) rotate(-4) scale(${popIn(t, 6)})`}>
      <rect x={-380} y={-460} width={760} height={920} fill="#F2EEE4" stroke={INK} strokeWidth={8} />
      <text y={-370} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill={INK}>ZIARUL</text>
      <rect x={-340} y={-340} width={680} height={8} fill={INK} />
      <text y={-240} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill="#D8322A">PICASSO ARS</text>
      <text y={-160} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill="#D8322A">ÎN SOBĂ?!</text>
      <g transform="translate(-150 60)"><Painting k="picasso" x={0} y={0} w={180} h={220} /></g>
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={20} y={-60 + i * 40} width={300 - (i % 3) * 40} height={14} fill="#9A9488" />)}
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-320} y={260 + i * 40} width={640 - (i % 2) * 120} height={14} fill="#9A9488" />)}
    </g>
    <Stamp t={since(f, 'bune', 0)} x={600} y={1000} text="PE BUNE" />
  </g>
);
export const S6: S = ({ t }) => (   // "Rotterdam, Olanda": the canal at night, gabled houses, a label
  <g>
    <Canal id="p6" mood={NIGHT} t={t} moon sunX={820} sunY={380} />
    <Txt x={540} y={360} s={100} c="#FFD23F">ROTTERDAM</Txt>
    <Txt x={540} y={440} s={52}>OLANDA</Txt>
  </g>
);
export const S7: S = ({ t }) => (   // "Octombrie 2012": a calendar against the night canal light
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#241A3A" />
    <Rays x={540} y={300} t={t} o={0.16} n={8} spread={120} dir={90} color="#C9A2FF" />
    <Calendar t={t} day="16" month="OCTOMBRIE" year="2012" x={540} y={680} />
  </g>
);
export const S8: S = ({ t }) => (   // "Trei dimineața": a clock on a dark wall hits 3:00
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1A1430" />
    <rect x={720} y={300} width={240} height={300} fill="#0E0A20" stroke="#4A3A6A" strokeWidth={10} /><circle cx={860} cy={380} r={36} fill="#F4EEDA" />
    <Clock t={t} h={3} m={0} x={480} y={700} tick={Math.min(0, t - 20) * 0.2} />
  </g>
);
export const S9: S = ({ t }) => (   // "Un muzeu fițos, Kunsthal": the museum at night
  <g>
    <Museum id="p9" t={t} />
    <Txt x={540} y={360} s={78} c="#FFD23F">MUZEU FIȚOS</Txt>
  </g>
);
export const S10: S = ({ t, f }) => (   // "plin de tablouri de zeci de milioane": the gallery, a euro counter
  <g>
    <Gallery t={t} arts={['gauguin', 'picasso', 'monet']} dark={0.15} />
    <Counter t={since(f, 'zeci', 0)} from={0} to={50} dur={24} sub="MILIOANE €" y={430} color="#7AE07A" />
  </g>
);
export const S11: S = ({ t, f }) => (   // "Și pază? Zero.": the guard's empty chair, a cap on it, monitors; PAZĂ: 0
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#221A36" />
    <rect x={-300} y={1080} width={W + 600} height={900} fill="#140E22" />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={560 + (i % 2) * 230} y={360 + Math.floor(i / 2) * 180} width={210} height={160} rx={10} fill="#0A1A1A" stroke="#4A4A5A" strokeWidth={8} /><rect x={575 + (i % 2) * 230} y={375 + Math.floor(i / 2) * 180} width={180} height={130} fill="#3AA08A" opacity={0.25 + 0.1 * Math.sin(t * 0.3 + i)} /></g>)}
    <rect x={480} y={760} width={560} height={40} fill="#3A2A20" stroke={INK} strokeWidth={6} />
    <g transform="translate(330 1090)"><rect x={-110} y={-300} width={220} height={40} rx={10} fill="#2A2A3A" stroke="#C9A2FF" strokeWidth={3} /><rect x={-100} y={-560} width={200} height={260} rx={20} fill="#2A2A3A" stroke="#C9A2FF" strokeWidth={3} /><rect x={-10} y={-260} width={20} height={200} fill="#1A1A24" /><path d="M -80 -60 L 0 -20 L 80 -60" stroke="#1A1A24" strokeWidth={14} fill="none" />
      <path d="M -70 -300 Q -70 -360 0 -366 Q 70 -360 70 -300 Z" fill="#1A2A4A" /><rect x={-90} y={-310} width={180} height={18} rx={8} fill="#0A1426" /></g>
    <Glow x={330} y={900} r={300} kind="cool" o={0.3} />
    <Stamp t={since(f, 'Zero', 0)} x={540} y={1010} text="PAZĂ: 0" size={110} />
  </g>
);
export const S12: S = ({ t }) => (   // "Vin băieții noștri": bird's-eye of a car behind the museum, three get out
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1E1A2A" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-100 + i * 180} y={300} width={12} height={1600} fill="#F2EEE4" opacity={0.2} />)}
    <rect x={-300} y={-300} width={W + 600} height={520} fill="#2A2440" /><rect x={-300} y={200} width={W + 600} height={20} fill="#C9A2FF" opacity={0.4} />
    <g transform={`translate(${lerp(1300, 560, easeOut(clamp(t / 20)))} 760)`}><rect x={-260} y={-120} width={520} height={240} rx={70} fill="#3A3A50" stroke={INK} strokeWidth={8} /><rect x={-150} y={-100} width={300} height={200} rx={40} fill="#14141E" /><rect x={-250} y={-60} width={20} height={120} fill="#FFE2A0" opacity={0.6} /></g>
    {[0, 1, 2].map((i) => { const k = clamp((t - 16 - i * 4) / 10); return k > 0 ? <g key={i} transform={`translate(${380 + i * 160} ${lerp(900, 1050, k)})`}><circle r={46} fill="#140E20" stroke="#C9A2FF" strokeWidth={4} /><circle r={26} fill="#2A1E3A" /><path d="M -46 10 L 46 10" stroke={MASK} strokeWidth={14} /></g> : null; })}
    <Txt x={540} y={420} s={60} c="#FFD23F">BĂIEȚII NOȘTRI</Txt>
  </g>
);
export const S13: S = ({ t }) => (   // "găsesc ușa din spate": ground-level emergency exit door, a crowbar, it pops
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A2238" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300} y={200 + i * 70} width={W + 600} height={4} fill="#000" opacity={0.2} />)}
    <rect x={300} y={360} width={480} height={790} fill="#4A4A5A" stroke={INK} strokeWidth={10} />
    <g transform={`translate(300 360) skewY(${t > 26 ? -6 : 0})`}><rect x={0} y={0} width={480} height={790} fill="#5A5A6A" stroke={INK} strokeWidth={10} /><rect x={340} y={400} width={110} height={24} rx={8} fill="#9A9AA8" /></g>
    <rect x={400} y={260} width={280} height={80} rx={8} fill="#1A8A3A" /><text x={540} y={318} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#EFFFEF" style={{ filter: 'drop-shadow(0 0 10px #3AFF6A)' }}>IEȘIRE</text>
    <path d={`M ${880 - Math.min(t, 26) * 4} 900 L 760 760`} stroke="#B8B8C8" strokeWidth={22} strokeLinecap="round" />
    <Thief x={980} feet={1500} s={1.6} t={t} flip e="smug" />
  </g>
);
export const S14: S = ({ t }) => (   // "intră ca la ei în sufragerie": strolling in, one in house slippers, hands in pockets
  <g>
    <Gallery t={t} arts={['freud', 'haan', 'matisse']} dark={0.35} />
    <Thief x={lerp(180, 320, clamp(t / 30))} feet={1260} s={1.3} t={t} e="happy" />
    <Thief x={lerp(420, 560, clamp(t / 30))} feet={1270} s={1.35} t={t + 5} e="smug" ph={1} />
    <Thief x={lerp(680, 800, clamp(t / 30))} feet={1260} s={1.3} t={t + 9} e="happy" flip ph={2} />
    {[280, 520, 760].map((x, i) => <ellipse key={i} cx={lerp(x - 100, x + 40, clamp(t / 30)) + 60} cy={1262} rx={36} ry={14} fill="#E8A0C8" stroke={INK} strokeWidth={4} />)}
  </g>
);
export const S15: S = ({ t, f }) => (   // "În vreo trei minute, gata.": a stopwatch races to 2:59
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A1E40" />
    <Rays x={540} y={640} t={t} o={0.18} n={12} spread={360} dir={0} color="#FF5A4A" />
    <Stopwatch t={t} secs={Math.min(179, Math.max(0, t) * 2.2)} x={540} y={680} s={1.15} />
    <Stamp t={since(f, 'gata', 0)} x={540} y={1020} text="GATA!" rot={-6} />
  </g>
);
export const S16: S = ({ t, f }) => (   // "Șapte tablouri smulse de pe perete": an empty wall with 7 ghost outlines, a counter
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#3A3050" />
    {Array.from({ length: 7 }, (_, i) => { const x = 140 + (i % 4) * 270 + (i >= 4 ? 135 : 0), y = 560 + Math.floor(i / 4) * 340; const k = clamp((t - i * 4) / 6); return (
      <g key={i}><rect x={x - 90} y={y - 120} width={180} height={230} fill="none" stroke="#FFF" strokeWidth={5} strokeDasharray="14 10" opacity={0.6} /><path d={`M ${x} ${y - 160} L ${x - 50} ${y - 120} M ${x} ${y - 160} L ${x + 50} ${y - 120}`} stroke="#FFF" strokeWidth={3} opacity={0.5} />
        {k < 1 ? <g transform={`translate(${x} ${y - k * 900}) rotate(${k * 30})`}><Painting k={(['picasso', 'monet', 'matisse', 'gauguin', 'freud', 'haan', 'monet2'] as Art[])[i]} x={0} y={0} w={150} h={200} /></g> : null}</g>); })}
    <Counter t={since(f, 'Șapte', 0)} from={0} to={7} dur={18} sub="TABLOURI" y={330} color="#FFD23F" />
  </g>
);
export const S17: S = ({ t }) => (   // "Și știi cum au ales?": a thief scratching his head between paintings
  <g>
    <Gallery t={t} arts={['monet2', null, 'gauguin']} dark={0.3} />
    <Thief x={540} feet={1300} s={1.7} t={t} g="point" e="neutral" />
    {[0, 1, 2].map((i) => <Txt key={i} x={380 + i * 160} y={380 - Math.sin(t * 0.2 + i) * 20} s={110 + i * 10} c="#FFD23F" rot={(i - 1) * 12}>?</Txt>)}
  </g>
);
export const S18: S = ({ t, f }) => (   // "După artist? După valoare?": two museum placards with question marks
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2E2646" />
    {[['ARTIST?', 'artist', 280, -5], ['VALOARE?', 'valoare', 800, 6]].map(([lab, wd, x, r], i) => { const q = since(f, wd as string, 0); return on(q) ? <g key={i} transform={`translate(${x} 700) rotate(${r}) scale(${popIn(q, 6)})`}><rect x={-230} y={-160} width={460} height={320} rx={16} fill="#F2EEE4" stroke={INK} strokeWidth={8} /><text y={-50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={72} fill={INK}>{lab}</text>{Array.from({ length: 3 }, (_, k) => <rect key={k} x={-180} y={10 + k * 40} width={360 - k * 60} height={16} fill="#9A9488" />)}</g> : null; })}
  </g>
);
export const S19: S = ({ t }) => (   // "Nu, boule!": a big red X and a shouted burst
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#3A0E1A" />
    <Rays x={540} y={760} t={t} o={0.3} n={14} spread={360} dir={0} color="#FF3A3A" />
    <BigX t={t} y={760} s={1.1} />
    <Burst t={t + 2} text="NU, BOULE!" x={540} y={760} size={110} color="#E0283A" />
  </g>
);
export const S20: S = ({ t }) => (   // "Zice-se că au luat ce era mai aproape de ușă": a top-down floor plan, arrows to the nearest frames
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1A2A4A" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${i * 60 - 300} -300 L ${i * 60 - 300} 2300`} stroke="#3A5A8A" strokeWidth={2} />)}
    <rect x={120} y={340} width={840} height={760} fill="none" stroke="#EAF2FF" strokeWidth={12} />
    {[[200, 400], [400, 400], [600, 400], [880, 520], [880, 760], [200, 1040], [520, 1040]].map(([x, y], i) => <rect key={i} x={x - 40} y={y - 18} width={80} height={36} fill={i >= 5 ? '#FFD23F' : '#EAF2FF'} opacity={0.9} />)}
    <rect x={790} y={1080} width={140} height={40} fill="#1A8A3A" /><Txt x={860} y={1170} s={44} c="#7AFF9A">UȘĂ</Txt>
    {[[200, 1040], [520, 1040]].map(([x, y], i) => { const k = clamp((t - 10 - i * 10) / 14); return <g key={i}><path d={`M 860 1080 Q ${(860 + x) / 2} ${y - 160} ${x} ${y + 20}`} stroke="#FF5A4A" strokeWidth={10} fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - k)} />{k >= 1 ? <circle cx={x} cy={y} r={70} fill="none" stroke="#FF5A4A" strokeWidth={8} /> : null}</g>; })}
    <Txt x={540} y={300} s={56} c="#FFD23F">CE ERA MAI APROAPE</Txt>
  </g>
);
export const S21: S = ({ t, f }) => (   // "Picasso, Monet, Matisse, Gauguin": the four drop into a raffia bag, one per name
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A2240" />
    <Glow x={540} y={900} r={500} kind="cool" o={0.4} />
    {([['picasso', 'Picasso', 1], ['monet', 'Monet', 1], ['matisse', 'Matisse', 1], ['gauguin', 'Gauguin', 0]] as [Art, string, number][]).map(([k, wd, n], i) => { const q = since(f, wd, n); if (!on(q)) return null; const d = clamp(q / 14); return <Painting key={k} k={k} x={300 + i * 160} y={lerp(300, 820, easeOut(d))} w={170} h={210} rot={(i - 1.5) * 10} glow={1 - d} />; })}
    <Bag x={540} y={1000} s={1.3} />
  </g>
);
export const S47: S = ({ t }) => (   // "toate în sacoșe, ca la piață": over the shoulder, a thief with two stuffed bags
  <g>
    <Gallery t={t} arts={[null, null, null]} dark={0.4} />
    <Bag x={330} y={1060} s={0.9} rot={-6} full={<g><Painting k="picasso" x={-60} y={-160} w={120} h={150} rot={-12} /><Painting k="monet" x={70} y={-170} w={120} h={150} rot={10} /></g>} />
    <Bag x={760} y={1070} s={0.9} rot={6} full={<g><Painting k="matisse" x={-50} y={-160} w={120} h={150} rot={-8} /><Painting k="gauguin" x={60} y={-150} w={120} h={150} rot={12} /></g>} />
    <Thief x={540} feet={1320} s={1.5} t={t} g="vote" e="happy" />
  </g>
);
export const S22: S = ({ t }) => (   // "ca la piață": a Romanian market stall gag, the bags next to cabbages
  <g>
    <Sky id="p22" mood="warm" sunX={820} sunY={380} />
    <rect x={-300} y={1050} width={W + 600} height={900} fill="#5A3A24" />
    <path d="M 60 560 L 1020 560 L 960 460 L 120 460 Z" fill="#D8322A" stroke={INK} strokeWidth={8} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${120 + i * 150} 460 L ${200 + i * 150} 460 L ${200 + i * 150} 560`} fill="#F2EEE4" />)}
    <rect x={80} y={560} width={20} height={500} fill="#6A4428" /><rect x={980} y={560} width={20} height={500} fill="#6A4428" />
    <rect x={60} y={860} width={960} height={60} fill="#8A5A32" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={160 + i * 70} cy={820} r={40} fill="#6AB04A" stroke={INK} strokeWidth={5} />)}
    <Bag x={760} y={760} s={0.6} full={<Painting k="picasso" x={0} y={-150} w={130} h={160} />} />
    <g transform="translate(560 640) rotate(-6)"><rect x={-120} y={-50} width={240} height={90} rx={8} fill="#F2EEE4" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT.hand} fontWeight={700} fontSize={50} fill="#D8322A">PICASSO 5 LEI</text></g>
    <Txt x={540} y={340} s={80} c="#FFD23F">CA LA PIAȚĂ</Txt>
  </g>
);
export const S23: S = ({ t }) => (   // "Și acum, marea problemă": a thief on a bed in a dark room, a Picasso on his lap
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1E1630" />
    <rect x={700} y={330} width={260} height={300} fill="#0E0A20" stroke="#4A3A6A" strokeWidth={10} /><circle cx={860} cy={420} r={34} fill="#F4EEDA" />
    <rect x={80} y={1000} width={760} height={140} rx={20} fill="#4A3A5A" stroke="#C9A2FF" strokeWidth={3} /><rect x={80} y={940} width={180} height={80} rx={30} fill="#E8E0F0" />
    <Thief x={460} feet={1150} s={1.6} t={t} g="shock" e="sad" />
    <Painting k="picasso" x={600} y={920} w={150} h={190} rot={10} />
    <Txt x={540} y={360} s={84} c="#FF7A5A">MAREA PROBLEMĂ</Txt>
  </g>
);
export const S48: S = ({ t }) => (   // "cui vinzi un Picasso furat, mă?": a tiny ad board, nobody calls
  <g>
    <Town id="p48" t={t} />
    <g transform="translate(540 760) rotate(-3)"><rect x={-340} y={-300} width={680} height={560} fill="#F2EEE4" stroke={INK} strokeWidth={8} />
      <text y={-200} textAnchor="middle" fontFamily={FONT.hand} fontWeight={700} fontSize={78} fill="#D8322A">VÂND PICASSO</text>
      <text y={-110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill={INK}>preț negociabil</text>
      <g transform="translate(0 40)"><Painting k="picasso" x={0} y={0} w={140} h={170} /></g>
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${-300 + i * 85} 200)`}><rect x={-30} y={0} width={60} height={110} fill="#F2EEE4" stroke={INK} strokeWidth={3} /><text x={8} y={20} transform="rotate(90 8 20)" fontFamily={FONT.ui} fontSize={22} fill={INK}>07xx</text></g>)}
    </g>
    <Txt x={540} y={330} s={90} c="#FFD23F">CUI ÎL VINZI?</Txt>
  </g>
);
export const S24: S = ({ t }) => (   // "Toată poliția din Europa îl caută": police cars and a WANTED poster of the paintings
  <g>
    <Town id="p24" t={t} />
    <g transform="translate(540 680) rotate(3)"><rect x={-320} y={-330} width={640} height={620} fill="#F2E2B8" stroke={INK} strokeWidth={8} />
      <text y={-240} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill="#D8322A">CĂUTATE</text>
      <text y={-170} textAnchor="middle" fontFamily={FONT.ui} fontSize={40} fill={INK}>INTERPOL · EUROPOL</text>
      {(['picasso', 'monet', 'matisse', 'gauguin', 'freud', 'haan'] as Art[]).map((k, i) => <Painting key={k} k={k} x={-200 + (i % 3) * 200} y={-30 + Math.floor(i / 3) * 190} w={110} h={130} />)}
    </g>
    <Car x={240} y={1180} s={0.8} c="#EAF2FF" /><Car x={860} y={1200} s={0.85} c="#EAF2FF" flip />
    <Siren t={t} o={0.4} />
  </g>
);
export const S25: S = ({ t, f }) => (   // "Niciun cumpărător nu se atinge de el": a shady buyer backs off, hands up
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1A1430" />
    <path d="M 540 260 L 260 1150 L 820 1150 Z" fill="#FFF2C8" opacity={0.14} filter="url(#gsB12)" style={scr} /><rect x={500} y={240} width={80} height={30} rx={8} fill="#2A2238" />
    <Man x={lerp(560, 760, clamp(t / 30))} feet={1180} s={1.7} mood={NIGHT} t={t} g="shock" hat="bowler" e="scared" flip />
    <Painting k="picasso" x={300} y={880} w={170} h={210} rot={-6} />
    {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${860 + i * 40} ${700 + i * 50} q 30 -20 60 0`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.6} />)}
    <Txt x={540} y={360} s={70} c="#FFD23F">NICIUN CUMPĂRĂTOR</Txt>
  </g>
);
export const S26: S = ({ t }) => (   // "Așa că tablourile ajung... în Carcaliu": a car on a long country road, the village sign
  <g>
    <Village id="p26" t={t} sign house={false} />
    <path d="M 440 1110 L 640 1110 L 1200 2000 L -100 2000 Z" fill="#3A3048" />
    <g transform={`translate(${lerp(-200, 380, clamp(t / 60))} 1150) scale(0.7)`}><Car x={0} y={0} s={1} c="#6A6A8A" /><path d="M 220 -60 L 900 -140 L 900 40 Z" fill="#FFE2A0" opacity={0.25} style={scr} /></g>
  </g>
);
export const S27: S = ({ t }) => (   // "la mama unuia": the village house at night, the mother at the door
  <g>
    <Village id="p27" t={t} />
    <Mama x={540} feet={1250} s={1.5} t={t} e="neutral" />
    <Glow x={540} y={900} r={300} kind="warm" o={0.3} />
  </g>
);
export const S28: S = ({ t }) => (   // "Când poliția începe să-i strângă": cops cuff the masked guys under sirens
  <g>
    <Town id="p28" t={t} />
    <Thief x={320} feet={1250} s={1.35} t={t} g="shock" e="scared" />
    <Thief x={620} feet={1260} s={1.35} t={t + 4} g="shock" e="scared" ph={1} flip />
    <Cop x={170} feet={1260} s={1.35} t={t} g="point" />
    <Cop x={820} feet={1250} s={1.4} t={t} g="point" flip />
    <Siren t={t} o={0.5} />
  </g>
);
export const S29: S = ({ t }) => (   // "mama intră în panică": close on her face, sweat
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A1A3A" />
    <Glow x={540} y={700} r={500} kind="warm" o={0.35} />
    <Mama x={540} feet={2100} s={3.2} t={t} e="scared" />
    {[0, 1].map((i) => { const q = ((t * 0.03 + i * 0.5) % 1); return <path key={i} d={`M ${720 + i * 50} ${560 + q * 120} q 14 22 0 34 q -14 -12 0 -34 Z`} fill="#9FE3FF" opacity={1 - q} />; })}
    <Burst t={t - 10} text="VAI!" x={830} y={420} size={70} color="#FF8A1A" />
  </g>
);
export const S30: S = ({ t }) => (   // "zice ea că le-a îndesat în sobă": in the kitchen, she pushes frames into the stove
  <g>
    <Kitchen t={t} open={clamp(t / 10)} sobaX={720} fire={clamp(t / 30)} />
    <Mama x={360} feet={1280} s={1.6} t={t} g="point" e="angry" />
    <g transform={`translate(${lerp(440, 620, clamp(t / 50))} 880) rotate(${-20 + t * 0.3})`}><Painting k="matisse" x={0} y={0} w={130} h={160} /></g>
  </g>
);
export const S31: S = ({ t }) => (   // "foc": the fire roars up
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1A0606" />
    {Array.from({ length: 9 }, (_, i) => { const h = (500 + (i % 3) * 200) * (1 + 0.2 * Math.sin(t * 0.7 + i)) * clamp(t / 6 + 0.3); return <path key={i} d={`M ${-60 + i * 140} 1300 Q ${-20 + i * 140} ${1300 - h * 0.6} ${40 + i * 140} ${1300 - h} Q ${100 + i * 140} ${1300 - h * 0.6} ${140 + i * 140} 1300 Z`} fill={['#FF5A1A', '#FFC23A', '#FF8A2A'][i % 3]} />; })}
    <Glow x={540} y={900} r={900} kind="red" o={0.8} />
    <Txt x={540} y={560} s={180} c="#FFE07A">FOC!</Txt>
  </g>
);
export const S32: S = ({ t, f }) => (   // "Picasso. Monet.": inside the stove looking out, frames among the logs
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#140808" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-100 + i * 260} y={1000 + (i % 2) * 40} width={260} height={70} rx={30} fill="#5A3A24" stroke={INK} strokeWidth={6} transform={`rotate(${(i - 2) * 6} ${30 + i * 260} 1030)`} />)}
    {([['picasso', 'Picasso', 3, 340], ['monet', 'Monet', 2, 740]] as [Art, string, number, number][]).map(([k, wd, n, x]) => { const q = since(f, wd, n); return on(q) ? <Painting key={k} k={k} x={x} y={lerp(300, 780, easeOut(clamp(q / 10)))} w={240} h={300} rot={x < 540 ? -10 : 12} burn={clamp(q / 60)} t={t} /> : null; })}
    {Array.from({ length: 8 }, (_, i) => { const h = 240 * (1 + 0.3 * Math.sin(t * 0.8 + i)); return <path key={i} d={`M ${-40 + i * 150} 1100 Q ${-20 + i * 150} ${1100 - h * 0.6} ${20 + i * 150} ${1100 - h} Q ${60 + i * 150} ${1100 - h * 0.6} ${80 + i * 150} 1100 Z`} fill={i % 2 ? '#FFC23A' : FIRE} opacity={0.9} />; })}
    <Glow x={540} y={900} r={700} kind="red" o={0.6} />
  </g>
);
export const S46: S = ({ t, f }) => (   // "Pac, în sobă, lângă lemne și coji de cartofi": PAC burst, logs and potato peels
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A1010" />
    <g transform="translate(540 1500) scale(1.5)"><Soba x={0} base={0} t={t} open={1} fire={1} inside={<g transform="translate(0 -250)"><Painting k="monet2" x={0} y={0} w={130} h={150} rot={-20} burn={clamp(t / 40)} t={t} /></g>} /></g>
    {on(since(f, 'lemne', 0)) ? <g transform={`translate(230 1050) scale(${popIn(since(f, 'lemne', 0), 5)})`}>{[0, 1, 2].map((i) => <rect key={i} x={-120} y={-i * 50} width={240} height={46} rx={20} fill="#7A4A2A" stroke={INK} strokeWidth={5} />)}</g> : null}
    {on(since(f, 'coji', 0)) ? <g transform={`translate(860 1060) scale(${popIn(since(f, 'coji', 0), 5)})`}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-80 + i * 30} ${-20 - (i % 2) * 30} q 30 -40 60 0`} stroke="#C8A45A" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g> : null}
    <Burst t={since(f, 'Pac', 0)} text="PAC!" x={540} y={460} size={130} color="#FF5A1A" />
  </g>
);
export const S33: S = ({ t, f }) => (   // "a zis că n-a ars nimic. Apoi iar că da.": a flip sign spins A ARS / N-A ARS / A ARS
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A1E40" />
    {(() => { const a = since(f, 'nimic', 0), b = since(f, 'da', 0); const txt = on(b) ? 'A ARS!' : on(a) ? "N-A ARS!" : 'A ARS?'; const flip = Math.abs(Math.cos(Math.min(1, Math.max(on(b) ? b : on(a) ? a : 10, 0) / 8) * Math.PI)); const c = on(b) || !on(a) ? '#E0283A' : '#2AA05A';
      return <g transform={`translate(540 720) scale(1 ${Math.max(0.05, flip)})`}><rect x={-380} y={-200} width={760} height={400} rx={30} fill="#F2EEE4" stroke={INK} strokeWidth={10} /><text y={50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={128} fill={c}>{txt}</text></g>; })()}
    <Mama x={200} feet={1260} s={1.3} t={t} g="shock" e="smug" />
  </g>
);
export const S34: S = ({ t }) => (   // "experții de la muzeu": a lab at night, white-coat silhouettes, a microscope
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#0E1E30" />
    {Array.from({ length: 3 }, (_, r) => <g key={r}><rect x={-100} y={320 + r * 220} width={1300} height={14} fill="#2E4E6A" />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-40 + k * 120} y={320 + r * 220 - 80} width={50} height={80} rx={8} fill={['#4AC8B0', '#3A8AD8', '#8ADAFF'][(k + r) % 3]} opacity={0.5} />)}</g>)}
    <rect x={-100} y={1060} width={1300} height={80} fill="#2E4E6A" stroke={INK} strokeWidth={6} />
    <g transform="translate(540 1060)"><rect x={-80} y={-24} width={160} height={24} fill="#C8C8D0" stroke={INK} strokeWidth={5} /><path d="M -10 -24 L -30 -220 L 14 -230 L 34 -24 Z" fill="#C8C8D0" stroke={INK} strokeWidth={5} /><rect x={-40} y={-320} width={40} height={120} fill="#E8E8F0" stroke={INK} strokeWidth={5} transform="rotate(-14 -20 -260)" /></g>
    {[260, 820].map((x, i) => <g key={i}><Man x={x} feet={1260} s={1.3} mood="cold" t={t + i * 7} g="point" hat="none" flip={i === 1} e="neutral" /><path d={`M ${x - 70} 1060 L ${x + 70} 1060 L ${x + 90} 1250 L ${x - 90} 1250 Z`} fill="#EAF2FF" opacity={0.85} /></g>)}
    <Txt x={540} y={300} s={70} c="#9FE3FF">EXPERȚII</Txt>
  </g>
);
export const S35: S = ({ t, f }) => (   // "în cenușă urme de vopsea și cuie": under the lens, ash with paint flakes and nails, labelled
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#06101A" />
    <circle cx={540} cy={720} r={430} fill="#4A4A50" stroke="#9FE3FF" strokeWidth={18} />
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={540 + (random(`a${i}`) - 0.5) * 760} cy={720 + (random(`b${i}`) - 0.5) * 760} r={6 + random(`c${i}`) * 16} fill={['#2A2A2E', '#6A6A70', '#8A8A90'][i % 3]} />)}
    {on(since(f, 'vopsea', 0)) ? <g>{[['#2A4A8A', 380, 600], ['#E8C23A', 450, 840], ['#D8402E', 600, 520]].map(([c, x, y], i) => <path key={i} d={`M ${x} ${y} l 40 -14 l 30 24 l -20 30 l -46 -6 Z`} fill={c as string} stroke="#000" strokeWidth={3} transform={`scale(${popIn(since(f, 'vopsea', 0) - i * 3, 5)})`} style={{ transformOrigin: `${x}px ${y}px` }} />)}<Txt x={380} y={430} s={54} c="#FFD23F">VOPSEA</Txt></g> : null}
    {on(since(f, 'cuie', 0)) ? <g>{[[680, 760, 30], [740, 640, -20], [620, 900, 60]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${popIn(since(f, 'cuie', 0) - i * 3, 5)})`}><rect x={-6} y={-60} width={12} height={110} fill="#8A6A5A" /><rect x={-18} y={-66} width={36} height={12} rx={4} fill="#8A6A5A" /></g>)}<Txt x={720} y={1050} s={54} c="#FFD23F">CUIE</Txt></g> : null}
    <circle cx={540} cy={720} r={430} fill="none" stroke="#06101A" strokeWidth={40} />
  </g>
);
export const S36: S = ({ t }) => (   // "Băieții au luat ani grei de pușcărie": behind bars, tally marks
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1A1626" />
    {Array.from({ length: 4 }, (_, g) => <g key={g} transform={`translate(${120 + g * 110} 420)`}>{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 16} y={0} width={6} height={90} fill="#C9A2FF" opacity={0.7} />)}<path d="M -6 70 L 66 16" stroke="#C9A2FF" strokeWidth={6} opacity={0.7} /></g>)}
    <Thief x={360} feet={1240} s={1.4} t={t} g="shock" e="sad" />
    <Thief x={700} feet={1250} s={1.4} t={t + 6} g="stand" e="sad" flip ph={1} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={20 + i * 125} y={-100} width={26} height={1400} fill="#5A5A6A" stroke={INK} strokeWidth={4} />)}
    <rect x={-100} y={300} width={1300} height={30} fill="#5A5A6A" /><rect x={-100} y={1100} width={1300} height={30} fill="#5A5A6A" />
  </g>
);
export const S37: S = ({ t }) => (   // "iar tablourile nu le-a mai văzut nimeni": the museum wall, empty frames lit, LIPSĂ labels
  <g>
    <Gallery t={t} arts={[null, null, null]} dark={0.1} />
    {[210, 540, 870].map((x, i) => <g key={i} transform={`translate(${x} 960) rotate(${(i - 1) * 4})`}><rect x={-80} y={-26} width={160} height={52} rx={6} fill="#E0283A" /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={38} fill="#FFF">LIPSĂ</text></g>)}
    <Txt x={540} y={360} s={70} c="#FFD23F">NICIODATĂ GĂSITE</Txt>
  </g>
);
const RecapCard: React.FC<{ t: number; x: number; y: number; label: string; children: React.ReactNode }> = ({ t, x, y, label, children }) => (
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6)})`}>
    <rect x={-220} y={-240} width={440} height={480} rx={36} fill="#2A2240" stroke="#FFD23F" strokeWidth={8} />
    {children}
    <text y={190} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#FFF">{label}</text>
  </g>
);
export const S38: S = ({ t, f }) => (   // recap 1: "muzeu fără pază" — the empty chair
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#1E1830" />
    <Txt x={540} y={340} s={80} c="#FFD23F">RECAPITULĂM</Txt>
    <RecapCard t={since(f, 'muzeu', 2)} x={540} y={760} label="FĂRĂ PAZĂ"><g transform="translate(0 20) scale(0.8)"><rect x={-110} y={-40} width={220} height={40} rx={10} fill="#4A4A5A" /><rect x={-100} y={-300} width={200} height={260} rx={20} fill="#4A4A5A" /><rect x={-10} y={0} width={20} height={150} fill="#3A3A44" /></g></RecapCard>
  </g>
);
export const S43: S = ({ t }) => (   // recap 2: "hoți care aleg după ușă" — a door with an arrow to a frame
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A1E36" />
    <RecapCard t={t} x={540} y={720} label="ALEG DUPĂ UȘĂ"><rect x={-160} y={-190} width={130} height={260} fill="#5A5A6A" stroke={INK} strokeWidth={6} /><path d="M -20 -60 L 70 -60" stroke="#FF5A4A" strokeWidth={10} /><path d="M 70 -80 L 100 -60 L 70 -40 Z" fill="#FF5A4A" /><Painting k="haan" x={150} y={-60} w={70} h={90} /></RecapCard>
  </g>
);
export const S44: S = ({ t }) => (   // recap 3: "o sobă încălzită cu zeci de milioane" — the stove with euro notes in the fire
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A1218" />
    <RecapCard t={t} x={540} y={720} label="SOBĂ DE MILIOANE"><g transform="translate(0 120) scale(0.32)"><Soba x={0} base={0} t={t} open={1} fire={1} /></g>{Array.from({ length: 5 }, (_, i) => { const q = ((t * 0.03 + i / 5) % 1); return <rect key={i} x={-60 + i * 30} y={-60 - q * 120} width={60} height={30} rx={4} fill="#7AE07A" stroke={INK} strokeWidth={3} opacity={1 - q} transform={`rotate(${q * 90 + i * 20} ${-30 + i * 30} ${-45 - q * 120})`} />; })}</RecapCard>
  </g>
);
export const S39: S = ({ t }) => (   // "Data viitoare când îți arde mâncarea": a modern kitchen, a smoking pan
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#E8D8C0" />
    <rect x={-300} y={1000} width={W + 600} height={900} fill="#8A6A4A" />
    <rect x={-300} y={950} width={W + 600} height={60} fill="#C8B49A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-100 + i * 160} y={300} width={140} height={140} fill="#F4EEE2" stroke="#C8B49A" strokeWidth={4} />)}
    <g transform="translate(560 940)"><ellipse cx={0} cy={0} rx={220} ry={50} fill="#2A2A2E" stroke={INK} strokeWidth={8} /><rect x={200} y={-16} width={240} height={30} rx={14} fill="#2A2A2E" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-6} rx={170} ry={30} fill="#1A0E0A" /></g>
    <Smoke x={540} y={880} t={t} s={1.6} c="#4A4A4A" />
    <Man x={220} feet={1300} s={1.5} mood="noon" t={t} g="shock" hat="none" e="disgust" />
  </g>
);
export const S40: S = ({ t }) => (   // "tu n-ai ars un Monet": the Monet glowing safe, a gold stamp
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#2A2240" />
    <Rays x={540} y={700} t={t} o={0.3} n={14} spread={360} dir={0} color="#FFD23F" />
    <Painting k="monet" x={540} y={700} w={420} h={340} glow={1} s={popIn(t, 6)} />
    <Stamp t={t - 10} x={540} y={1050} text="SALVAT" rot={-8} c="#2AA05A" />
  </g>
);
export const S41: S = ({ t }) => (   // "Asta e pe bune.": the village at night, the chimney still smoking
  <g>
    <Village id="p41" t={t} />
    <Punch t={t} lines={['ASTA E', 'PE BUNE']} y={330} size={120} color="#FFD23F" />
  </g>
);
export const S45: S = ({ t }) => (   // "Dă follow pentru mai multe povești nebune": a follow button pops over the canal
  <g>
    <Canal id="p45" mood="warm" t={t} sunX={540} sunY={520} />
    <g transform={`translate(540 760) scale(${popIn(t, 6) * (1 + 0.04 * Math.sin(t * 0.3))})`}><rect x={-260} y={-80} width={520} height={160} rx={80} fill="#E0283A" stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#FFF">FOLLOW</text></g>
    <Txt x={540} y={1000} s={58} c="#FFF">POVEȘTI NEBUNE DIN ISTORIE</Txt>
  </g>
);
export const S42: S = ({ t }) => (   // "Hai, pa!": the three masked guys wave goodbye from behind bars... in a museum frame
  <g>
    <Gallery t={t} arts={[null, null, null]} dark={0.2} spots={false} />
    <rect x={150} y={420} width={780} height={620} fill={GOLD} stroke={INK} strokeWidth={10} /><rect x={190} y={460} width={700} height={540} fill="#3A3050" />
    <Thief x={360} feet={1000} s={0.95} t={t} g="vote" e="happy" />
    <Thief x={540} feet={1000} s={1} t={t + 4} g="vote" e="happy" ph={1} />
    <Thief x={720} feet={1000} s={0.95} t={t + 8} g="vote" e="happy" ph={2} flip />
    <Txt x={540} y={340} s={110} c="#FFD23F">HAI, PA!</Txt>
  </g>
);
