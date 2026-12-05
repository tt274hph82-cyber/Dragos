import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { W, Punch, Burst, Counter, BigNumber, popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { Toon, ToonRow, INKB } from '../sil-kit';
import { Coin, Flame, GOLD, RED, BONE, WATER, STINK, BLUE } from '../toilet-long/kit';
import { Pirate, Cabin, PiratePose } from '../pirate';
import words from './words.json';

// "Who invented chewing gum?" as a 9:16 English story Short (~1:55) in the toilet-en style: George yt [angry],
// the toon silhouettes (sil-kit.tsx) for every person and the pirate as host. Content sits between y 280 and
// 1150 (captions at y 1200). Things appear on their spoken word: since(f, 'word', n).

type S = React.FC<ShotProps>;
const scr = { mixBlendMode: 'screen' as const };
const MARBLE = '#E4DCCC', MARBLE_D = '#B8AE98', BRICK = '#9A5A3A', MOSS = '#6A7A3A';
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};

// ---------------------------------------------------------------- helpers
const Bg: React.FC<{ id: string; a: string; b: string }> = ({ id, a, b }) => (
  <g><defs><linearGradient id={`bg${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill={`url(#bg${id})`} /></g>
);
const Floor: React.FC<{ y: number; c: string }> = ({ y, c }) => <rect x={-300} y={y} width={W + 600} height={1500} fill={c} />;
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.35 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#gsB48)" style={scr} />;
const Stink: React.FC<{ x: number; y: number; t: number; n?: number; s?: number }> = ({ x, y, t, n = 3, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = ((t * 2 + i * 23) % 60) / 60; return <path key={i} d={`M ${x + (i - (n - 1) / 2) * 50 * s} ${y - k * 160 * s} q ${-20 * s} ${-30 * s} 0 ${-60 * s} t 0 ${-60 * s}`} stroke={STINK} strokeWidth={10 * s} fill="none" strokeLinecap="round" opacity={0.85 * Math.sin(k * Math.PI)} />; })}</g>
);
const Txt: React.FC<{ x?: number; y: number; s: number; c?: string; rot?: number; children: React.ReactNode }> = ({ x = 540, y, s, c = '#FFF8EA', rot = 0, children }) => (
  <text x={x} y={y} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.14} paintOrder="stroke" strokeLinejoin="round">{children}</text>
);
const Tag: React.FC<{ t: number; x: number; y: number; text: string; c?: string; s?: number }> = ({ t, x, y, text, c = GOLD, s = 44 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6)}) rotate(-3)`}>
    <rect x={-text.length * s * 0.34 - 24} y={-s * 0.85} width={text.length * s * 0.68 + 48} height={s * 1.3} rx={10} fill={c} stroke={INK} strokeWidth={6} />
    <text y={s * 0.12} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={INK}>{text}</text>
  </g>
);
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; t: number; c?: string; w?: number }> = ({ x1, y1, x2, y2, t, c = GOLD, w = 16 }) => {
  if (t < 0) return null;
  const k = easeOut(clamp(t / 10)), x = lerp(x1, x2, k), y = lerp(y1, y2, k), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return <g><path d={`M ${x1} ${y1} L ${x} ${y}`} stroke={c} strokeWidth={w} strokeLinecap="round" /><path d="M -30 -26 L 10 0 L -30 26" transform={`translate(${x} ${y}) rotate(${a})`} stroke={c} strokeWidth={w} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>;
};
const BigX: React.FC<{ t: number; x: number; y: number; r?: number }> = ({ t, x, y, r = 200 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 5)})`} stroke={RED} strokeWidth={r * 0.2} strokeLinecap="round"><path d={`M ${-r} ${-r} L ${r} ${r} M ${r} ${-r} L ${-r} ${r}`} /></g>
);
/** Roman arches along a wall. */
const Arches: React.FC<{ y: number; c: string; d?: string; n?: number; w?: number }> = ({ y, c, d = '#00000030', n = 4, w = 300 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = -60 + i * (w + 40); return <g key={i}><path d={`M ${x} ${y} L ${x} ${y - 380} Q ${x + w / 2} ${y - 560} ${x + w} ${y - 380} L ${x + w} ${y} Z`} fill={d} /><rect x={x + w + 4} y={y - 520} width={32} height={520} fill={c} /></g>; })}</g>
);
/** A marble latrine bench seen from the front: top slab with holes, a front with keyhole slots, the gutter. */
const Bench: React.FC<{ y: number; holes: number[]; t: number; gutter?: boolean }> = ({ y, holes, t, gutter = true }) => (
  <g>
    <rect x={-300} y={y} width={W + 600} height={30} fill={MARBLE} stroke={INK} strokeWidth={5} />
    {holes.map((x, i) => <ellipse key={i} cx={x} cy={y + 8} rx={34} ry={8} fill="#140E0C" />)}
    <rect x={-300} y={y + 30} width={W + 600} height={150} fill={MARBLE_D} stroke={INK} strokeWidth={5} />
    {holes.map((x, i) => <path key={i} d={`M ${x - 26} ${y + 180} L ${x - 26} ${y + 80} A 26 26 0 0 1 ${x + 26} ${y + 80} L ${x + 26} ${y + 180} Z`} fill="#2A2220" />)}
    {gutter ? <g><rect x={-300} y={y + 180} width={W + 600} height={46} fill="#6A6458" /><rect x={-300} y={y + 190} width={W + 600} height={24} fill={WATER} opacity={0.8} />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={((i * 150 + t * 7) % 1500) - 200} y={y + 198} width={50} height={5} rx={2} fill="#E8F8FF" opacity={0.7} />)}</g> : null}
  </g>
);
/** A brick wall texture. */
const Bricks: React.FC<{ x: number; y: number; w: number; h: number; c?: string; m?: string }> = ({ x, y, w, h, c = BRICK, m = '#5A321E' }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} />
    {Array.from({ length: Math.ceil(h / 40) }, (_, r) => <g key={r}><line x1={x} y1={y + r * 40} x2={x + w} y2={y + r * 40} stroke={m} strokeWidth={4} />
      {Array.from({ length: Math.ceil(w / 90) + 1 }, (_, k) => <line key={k} x1={x + k * 90 + (r % 2) * 45} y1={y + r * 40} x2={x + k * 90 + (r % 2) * 45} y2={y + r * 40 + 40} stroke={m} strokeWidth={4} />)}</g>)}</g>
);
const Stone: React.FC<{ x: number; y: number; w: number; h: number; c?: string }> = ({ x, y, w, h, c = '#5A5660' }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} />
    {Array.from({ length: Math.ceil(h / 70) }, (_, r) => <g key={r}><line x1={x} y1={y + r * 70} x2={x + w} y2={y + r * 70} stroke="#2A2830" strokeWidth={4} />
      {Array.from({ length: Math.ceil(w / 120) + 1 }, (_, k) => <line key={k} x1={x + k * 120 + (r % 2) * 60} y1={y + r * 70} x2={x + k * 120 + (r % 2) * 60} y2={y + r * 70 + 70} stroke="#2A2830" strokeWidth={4} />)}</g>)}</g>
);
const Speech: React.FC<{ t: number; x: number; y: number; text: string; s?: number; flip?: boolean }> = ({ t, x, y, text, s = 40, flip }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 5)})`}>
    <rect x={-text.length * s * 0.33 - 24} y={-s * 0.9} width={text.length * s * 0.66 + 48} height={s * 1.5} rx={s * 0.6} fill="#FFF8EA" stroke={INK} strokeWidth={5} />
    <path d={`M ${flip ? 20 : -20} ${s * 0.56} L ${flip ? 40 : -40} ${s * 1.3} L ${flip ? -10 : 10} ${s * 0.56} Z`} fill="#FFF8EA" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-text.length * s * 0.33 - 20} y={s * 0.3} width={text.length * s * 0.66 + 40} height={s * 0.3} fill="#FFF8EA" />
    <text y={s * 0.15} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={INK}>{text}</text>
  </g>
);
const Window: React.FC<{ x: number; y: number; w: number; h: number; c?: string; frame?: string }> = ({ x, y, w, h, c = '#FFD890', frame = '#3A2414' }) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} stroke={frame} strokeWidth={10} /><line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={frame} strokeWidth={8} /><line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={frame} strokeWidth={8} /></g>
);
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => <g><Glow x={x} y={y} r={r * 3} c="#F2EEDC" o={0.25} /><circle cx={x} cy={y} r={r} fill="#F2EEDC" /></g>;
const Stars: React.FC<{ t: number; n?: number; y1?: number; seed?: string }> = ({ t, n = 30, y1 = 700, seed = 'st' }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={random(`${seed}x${i}`) * W} cy={random(`${seed}y${i}`) * y1} r={1.5 + random(`${seed}r${i}`) * 2.5} fill="#FFF" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 0.08 + i))} />)}</g>
);

// ---------------------------------------------------------------- the host (vertical)
/** The pirate in his cabin, 9:16: busts sit at the captain's table, full poses stand in the lamp light. */
const Host: React.FC<{ t: number; pose: PiratePose; id: string; v?: number; line?: string; c?: string; kicker?: string }> = ({ t, pose, id, v = 0, line, c = GOLD, kicker }) => {
  const bust = ['neutral', 'yell', 'disgust', 'smug', 'think', 'scheming'].includes(pose);
  return (
    <g>
      <g transform="translate(540 960) scale(1.8) translate(-960 -560)" filter={bust ? 'url(#gsB6)' : undefined}><Cabin t={t} id={id} v={v} spotX={960} /></g>
      {bust ? <rect x={-300} y={-300} width={1700} height={2600} fill="#0A0604" opacity={0.3} /> : null}
      <Pirate pose={pose} t={t} x={540} bottom={bust ? 1380 : 1190} height={bust ? 960 : 900} id={id} />
      {bust ? <g>
        <ellipse cx={540} cy={1150} rx={600} ry={60} fill="#000" opacity={0.45} filter="url(#gsB24)" />
        <path d="M -60 1110 L 1140 1110 L 1220 1190 L -140 1190 Z" fill="#5A3820" stroke="#1A0E08" strokeWidth={6} />
        {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-60} y1={1122 + i * 11} x2={1180} y2={1122 + i * 11} stroke="#3A2414" strokeWidth={2} opacity={0.6} />)}
        <rect x={-200} y={1190} width={1500} height={800} fill="#3A2214" /><rect x={-200} y={1190} width={1500} height={10} fill="#8A5A30" opacity={0.7} />
        <g transform={`translate(${v % 2 ? 150 : 930} 1140)`}><rect x={-20} y={-110} width={40} height={110} fill="#EDE4CF" stroke="#5A4A30" strokeWidth={3} /><path d={`M 0 -156 Q ${12 + Math.sin(t * 0.7) * 4} -128 0 -112 Q -12 -128 0 -156 Z`} fill="#FFC870" /><circle cy={-130} r={70} fill="#FFC870" opacity={0.3} filter="url(#gsB24)" style={scr} /></g>
        {v % 3 === 0 ? <g transform="translate(260 1150)">{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={(i % 3) * 36} cy={-Math.floor(i / 3) * 12} rx={22} ry={8} fill="#E8B04A" stroke="#6A4A10" strokeWidth={3} />)}</g> : null}
        {v % 3 === 1 ? <g transform="translate(800 1150)"><path d="M -40 -90 L 40 -90 L 36 0 L -36 0 Z" fill="#6A4428" stroke="#1A0E08" strokeWidth={5} /><path d="M 40 -74 Q 76 -50 38 -24" stroke="#6A4428" strokeWidth={12} fill="none" /></g> : null}
      </g> : null}
      {line ? <Punch t={t - 3} lines={[line]} y={230} size={104} color={c} kicker={kicker} /> : null}
    </g>
  );
};


// ---------------------------------------------------------------- gum kit
const PINK = '#FF6FA8', PINK_D = '#C83A78', TAR = '#1A120E', CHICLE = '#C8BFA8', SAP = '#E8B040';
const ease = (t: number, d: number) => easeOut(clamp(t / d));
/** A chewed lump: tar black or chicle grey, with tooth marks; glows when it matters. */
const Lump: React.FC<{ x: number; y: number; s?: number; c?: string; glow?: string; marks?: boolean }> = ({ x, y, s = 1, c = TAR, glow, marks = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow ? <Glow x={0} y={0} r={170} c={glow} o={0.45} /> : null}
    <path d="M -90 10 Q -100 -60 -30 -70 Q 40 -90 85 -40 Q 110 20 60 55 Q 0 85 -60 60 Q -95 45 -90 10 Z" fill={c} stroke={INK} strokeWidth={6} />
    <path d="M -60 -40 Q -20 -60 30 -55" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.25} strokeLinecap="round" />
    {marks ? [-40, -10, 20, 50].map((k, i) => <path key={i} d={`M ${k} 30 q 10 -18 20 0`} stroke="#00000080" strokeWidth={7} fill="none" strokeLinecap="round" />) : null}
  </g>
);
/** A stick of gum in its wrapper, or a whole pack. */
const Stick: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string; label?: string }> = ({ x, y, s = 1, rot = 0, c = PINK, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-120} y={-34} width={240} height={68} rx={10} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-34} width={60} height={68} rx={10} fill="#FFF8EA" stroke={INK} strokeWidth={6} />
    <rect x={60} y={-34} width={60} height={68} rx={10} fill="#FFF8EA" stroke={INK} strokeWidth={6} />
    {label ? <text y={12} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill="#FFF8EA" stroke={INK} strokeWidth={5} paintOrder="stroke">{label}</text> : null}
  </g>
);
const Pack: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string; label?: string }> = ({ x, y, s = 1, rot = 0, c = PINK, label = 'GUM' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-70} width={300} height={140} rx={16} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={-150} y={-70} width={300} height={36} rx={14} fill="#FFFFFF55" />
    <rect x={-150} y={20} width={300} height={14} fill="#FFF8EA" opacity={0.8} />
    <text y={8} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill="#FFF8EA" stroke={INK} strokeWidth={7} paintOrder="stroke">{label}</text>
  </g>
);
/** A pink bubble that grows (k 0..1) and can pop. */
const Bubble: React.FC<{ x: number; y: number; r: number; pop?: number }> = ({ x, y, r, pop = -1 }) => pop >= 0 ? (
  <g>{Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2, d = r * (0.6 + pop * 0.08); return <ellipse key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} rx={30} ry={14} fill={PINK} stroke={INK} strokeWidth={4} transform={`rotate(${a * 57} ${x + Math.cos(a) * d} ${y + Math.sin(a) * d})`} opacity={clamp(1 - pop / 10)} />; })}</g>
) : (
  <g><circle cx={x} cy={y} r={r} fill={PINK} stroke={PINK_D} strokeWidth={6} opacity={0.95} />
    <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.22} ry={r * 0.12} fill="#FFFFFF" opacity={0.7} transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} /></g>
);
/** A spotlight cone from above. */
const Spot: React.FC<{ x: number; top?: number; base: number; w?: number; c?: string; o?: number }> = ({ x, top = 0, base, w = 360, c = '#FFE8B0', o = 0.22 }) => (
  <g><path d={`M ${x - 60} ${top} L ${x + 60} ${top} L ${x + w} ${base} L ${x - w} ${base} Z`} fill={c} opacity={o} filter="url(#gsB24)" style={scr} />
    <ellipse cx={x} cy={base} rx={w} ry={w * 0.16} fill={c} opacity={o * 1.3} filter="url(#gsB24)" style={scr} /></g>
);
const Tree: React.FC<{ x: number; base: number; s?: number; c?: string; trunk?: string; kind?: 'pine' | 'round' | 'birch' | 'palm' }> = ({ x, base, s = 1, c = '#2E5A2E', trunk = '#4A3020', kind = 'round' }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    {kind === 'pine' ? <g><rect x={-14} y={-90} width={28} height={90} fill={trunk} />{[0, 1, 2].map((i) => <path key={i} d={`M ${-130 + i * 25} ${-80 - i * 110} L 0 ${-260 - i * 110} L ${130 - i * 25} ${-80 - i * 110} Z`} fill={c} stroke={INK} strokeWidth={5} />)}</g>
      : kind === 'palm' ? <g><path d="M -10 0 Q -30 -200 20 -380 L 40 -380 Q 0 -200 14 0 Z" fill={trunk} stroke={INK} strokeWidth={5} />{[-60, -20, 20, 60, 100].map((a, i) => <path key={i} d={`M 30 -380 q ${Math.cos((a - 90) * 0.0174) * 120} ${Math.sin((a - 90) * 0.0174) * 60 - 40} ${Math.cos((a - 90) * 0.0174) * 220} ${Math.sin((a - 90) * 0.0174) * 120 + 60}`} stroke={c} strokeWidth={34} fill="none" strokeLinecap="round" />)}</g>
      : <g><rect x={-18} y={-260} width={36} height={260} fill={kind === 'birch' ? '#EDE8DC' : trunk} stroke={INK} strokeWidth={5} />
        {kind === 'birch' ? [40, 90, 150, 210].map((y, i) => <rect key={i} x={i % 2 ? -18 : -4} y={-y} width={20} height={8} fill={INK} />) : null}
        <circle cx={0} cy={-300} r={140} fill={c} stroke={INK} strokeWidth={5} /><circle cx={-90} cy={-250} r={90} fill={c} stroke={INK} strokeWidth={5} /><circle cx={90} cy={-250} r={90} fill={c} stroke={INK} strokeWidth={5} /></g>}
  </g>
);
const Year: React.FC<{ t: number; y: string; sub?: string; c?: string }> = ({ t, y, sub, c = GOLD }) => <BigNumber t={t} text={y} sub={sub} y={640} color={c} />;
const Stamp: React.FC<{ t: number; x: number; y: number; text: string; c?: string; s?: number; rot?: number }> = ({ t, x, y, text, c = RED, s = 90, rot = -12 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + 1.5 * (1 - ease(t, 6))})`} opacity={clamp(t / 4)}>
    <rect x={-text.length * s * 0.36 - 30} y={-s * 0.85} width={text.length * s * 0.72 + 60} height={s * 1.25} rx={14} fill="none" stroke={c} strokeWidth={12} />
    <text y={s * 0.2} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c}>{text}</text>
  </g>
);
/** A night or dusk sky with a far skyline. */
const City: React.FC<{ a: string; b: string; id: string; c?: string; lit?: string; y?: number; t: number }> = ({ a, b, id, c = '#1A1A2A', lit = '#FFD890', y = 900, t }) => (
  <g><Bg id={id} a={a} b={b} />
    {Array.from({ length: 12 }, (_, i) => { const w = 90 + random(`${id}w${i}`) * 60, h = 180 + random(`${id}h${i}`) * 300, x = -80 + i * 105; return <g key={i}><rect x={x} y={y - h} width={w} height={h} fill={c} />
      {Array.from({ length: 8 }, (_, k) => random(`${id}l${i}${k}`) < 0.45 ? <rect key={k} x={x + 14 + (k % 2) * (w / 2 - 6)} y={y - h + 24 + Math.floor(k / 2) * 50} width={18} height={26} fill={lit} opacity={0.8} /> : null)}</g>; })}</g>
);
const Ground: React.FC<{ y: number; c: string; d?: string }> = ({ y, c, d }) => <g><rect x={-300} y={y} width={W + 600} height={1500} fill={c} />{d ? <rect x={-300} y={y} width={W + 600} height={14} fill={d} /> : null}</g>;
/** A shop counter with jars. */
const Counter2: React.FC<{ y: number; c?: string; jars?: string[] }> = ({ y, c = '#7A4A2A', jars = [] }) => (
  <g><rect x={-300} y={y} width={W + 600} height={60} fill={c} stroke={INK} strokeWidth={6} /><rect x={-300} y={y + 60} width={W + 600} height={500} fill="#4A2C18" />
    {jars.map((lab, i) => <g key={i} transform={`translate(${200 + i * 340} ${y})`}><rect x={-80} y={-200} width={160} height={200} rx={20} fill="#BCE0E8" opacity={0.55} stroke={INK} strokeWidth={6} /><rect x={-90} y={-224} width={180} height={30} rx={8} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-60 + (k % 3) * 40} y={-60 - Math.floor(k / 3) * 40} width={36} height={22} rx={4} fill={SAP} stroke={INK} strokeWidth={3} />)}
      <rect x={-70} y={-150} width={140} height={44} fill="#FFF8EA" stroke={INK} strokeWidth={4} /><text y={-118} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={24} fill={INK}>{lab}</text></g>)}</g>
);
const Carriage: React.FC<{ x: number; base: number; s?: number; spin?: number }> = ({ x, base, s = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <path d="M -200 -120 L 160 -120 Q 200 -200 150 -300 L -150 -300 Q -210 -220 -200 -120 Z" fill="#3A2A20" stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-270} width={100} height={90} rx={10} fill="#FFD890" stroke={INK} strokeWidth={5} />
    {[-130, 130].map((wx) => <g key={wx} transform={`translate(${wx} -70) rotate(${spin})`}><circle r={70} fill="none" stroke={INK} strokeWidth={14} />{[0, 45, 90, 135].map((a) => <line key={a} x1={-66} y1={0} x2={66} y2={0} stroke="#5A3A22" strokeWidth={6} transform={`rotate(${a})`} />)}</g>)}
  </g>
);
const Bulb: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6)})`}><Glow x={0} y={0} r={150} c="#FFF2A0" o={0.6} /><circle r={60} fill="#FFF6B0" stroke={INK} strokeWidth={6} /><rect x={-28} y={52} width={56} height={40} rx={6} fill="#9A9AA8" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={-90} x2={0} y2={-130} stroke="#FFE070" strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</g>
);
const Can: React.FC<{ x: number; y: number; s?: number; label?: string; c?: string }> = ({ x, y, s = 1, label = 'BAKING POWDER', c = '#E8D8A8' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={190} rx={10} fill={c} stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-150} rx={80} ry={18} fill="#B8A878" stroke={INK} strokeWidth={6} />
    <rect x={-80} y={-100} width={160} height={70} fill={RED} /><text y={-74} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={22} fill="#FFF8EA">{label.split(' ')[0]}</text><text y={-48} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={22} fill="#FFF8EA">{label.split(' ')[1] ?? ''}</text>
  </g>
);
const Soap: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-90} y={-46} width={180} height={92} rx={22} fill="#BFE6F2" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#3A7A9A">SOAP</text>
    <circle cx={70} cy={-60} r={18} fill="#FFFFFF" opacity={0.7} stroke="#9AD0E8" strokeWidth={3} /><circle cx={100} cy={-90} r={10} fill="#FFFFFF" opacity={0.7} stroke="#9AD0E8" strokeWidth={3} /></g>
);
const Card: React.FC<{ t: number; x: number; y: number; title: string; children: React.ReactNode; c?: string }> = ({ t, x, y, title, children, c = '#E8D8B0' }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6) * 0.78}) rotate(${(x % 7) - 3})`}>
    <rect x={-150} y={-200} width={300} height={380} rx={12} fill={c} stroke="#5A3A1A" strokeWidth={14} /><rect x={-130} y={-180} width={260} height={270} fill="#3A2A24" />
    <g transform="translate(0 80)">{children}</g>
    <text y={150} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill={INK}>{title}</text></g>
);

// ---------------------------------------------------------------- HOOK: Stone Age Sweden
export const V1: S = ({ t }) => (   // HOOK: a fjord at dusk, a teen holds up a black tar lump with glowing tooth marks, the hook on frame 0
  <g>
    <Bg id="v1" a="#3A2A4A" b="#1A1020" />
    <Glow x={540} y={760} r={500} c="#FF8A3A" o={0.3} />
    <path d="M -300 760 L 120 520 L 380 700 L 640 480 L 980 720 L 1380 560 L 1380 900 L -300 900 Z" fill="#20182A" />
    <rect x={-300} y={780} width={1700} height={120} fill="#2A3A5A" opacity={0.8} />
    <Ground y={900} c="#2A2018" d="#3A2C1E" />
    <Tree x={120} base={920} s={1.1} kind="pine" c="#1A2A1E" /><Tree x={980} base={930} s={1.2} kind="birch" c="#2A3A24" />
    <Flame x={540} y={1060} t={t} s={1.3} />
    <ToonRow hats={['none']} n={3} x0={230} dx={300} feet={1080} t={t} s={0.95} seed="v1" kinds={['robe']} hairs={['long', 'spiky', 'curly']} rim="#FF9A4A"
      each={(i) => i === 1 ? { pose: 'raise', face: 'grin', hold: <Lump x={0} y={-10} s={0.7} glow="#FFB060" /> } : { face: i ? 'shock' : 'laugh', pose: 'talk' }} />
    <Punch t={t + 8} lines={['10,000-YEAR-OLD', 'GUM.']} y={270} size={104} color={PINK} kicker="SWEDEN, STONE AGE" />
  </g>
);
export const V2: S = ({ t }) => (   // "a bunch of teenagers chewed": three teens on a log, jaws working, close
  <g>
    <Bg id="v2" a="#4A2A3A" b="#1A1014" />
    <Glow x={540} y={900} r={600} c="#FF8A3A" o={0.35} />
    <rect x={60} y={1020} width={960} height={70} rx={35} fill="#4A3020" stroke={INK} strokeWidth={6} />
    <ToonRow hats={['none']} n={3} x0={230} dx={310} feet={1060} t={t} s={1.15} sit seed="v2" kinds={['robe']} hairs={['spiky', 'long', 'curly']} rim="#FF9A4A"
      each={(i) => ({ face: Math.floor(t / 4 + i) % 2 ? 'talk' : 'grin', pose: 'lap' })} />
    <Txt y={480} s={92} c={PINK}>CHEW. CHEW. CHEW.</Txt>
  </g>
);
export const V3: S = ({ t }) => (   // "a lump of tree tar": birch bark cooking in a clay pot over embers, black tar bubbling
  <g>
    <Bg id="v3" a="#2A2030" b="#100A0E" />
    <Tree x={160} base={1000} s={1.4} kind="birch" c="#2A3A24" /><Tree x={940} base={1000} s={1.2} kind="birch" c="#2A3A24" />
    <Ground y={1000} c="#2A2018" />
    <Flame x={540} y={1060} t={t} s={1.6} />
    <path d="M 380 820 Q 380 1000 540 1000 Q 700 1000 700 820 Z" fill="#8A4A2A" stroke={INK} strokeWidth={8} />
    <ellipse cx={540} cy={822} rx={160} ry={34} fill={TAR} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => { const k = ((t + i * 9) % 36) / 36; return <circle key={i} cx={470 + i * 45} cy={815 - k * 30} r={10 + k * 12} fill="none" stroke="#5A4A40" strokeWidth={5} opacity={1 - k} />; })}
    <Tag t={t - 8} x={540} y={600} text="TREE TAR" c={GOLD} s={60} />
  </g>
);
export const V4: S = ({ t }) => (   // "Then they spat it out": side view, a teen spits, the lump flies in an arc and plops in the mud
  <g>
    <Bg id="v4" a="#5A3A4A" b="#2A1A20" />
    <Ground y={1000} c="#3A2C20" d="#4A3826" />
    <Toon x={260} feet={1000} t={t} s={1.3} pose="stand" face={t < 10 ? 'talk' : 'grin'} kind="robe" hair="spiky" look={[1, 0]} lean={t < 10 ? -0.1 : 0.15} seed="v4" rim="#FF9A4A" />
    {(() => { const k = clamp((t - 8) / 18); if (k <= 0) return null; const x = lerp(360, 840, k), y = 620 - Math.sin(k * Math.PI) * 220 + k * 360; return <Lump x={x} y={k >= 1 ? 990 : y} s={k >= 1 ? 0.5 : 0.4} />; })()}
    {t > 26 ? <Burst t={t - 26} text="PLOP!" x={820} y={820} size={70} color={PINK} /> : null}
  </g>
);
export const V5: S = ({ t }) => (   // "Scientists dug it up": a dig pit with grid strings, a scientist brushes, the lump appears in a spotlight
  <g>
    <Bg id="v5" a="#C89A6A" b="#7A5A3A" />
    <rect x={-300} y={560} width={1700} height={1400} fill="#8A6A44" />
    <rect x={160} y={700} width={760} height={420} fill="#6A4A2C" stroke="#4A321C" strokeWidth={10} />
    {[0, 1, 2].map((i) => <line key={i} x1={160 + (i + 1) * 190} y1={700} x2={160 + (i + 1) * 190} y2={1120} stroke="#F4EEDC" strokeWidth={3} />)}
    <line x1={160} y1={910} x2={920} y2={910} stroke="#F4EEDC" strokeWidth={3} />
    <Lump x={540} y={990} s={0.55} glow={t > 14 ? '#FFE08A' : undefined} />
    <Toon x={300} feet={1100} t={t} s={1.0} pose="hold" face="happy" kind="modern" hair="short" hat="brim" look={[1, 0.6]} seed="v5" hold={<rect x={-6} y={-60} width={12} height={70} fill="#C8A060" />} />
    <Toon x={820} feet={1100} t={t} s={1.0} pose="point" face="shock" kind="modern" hair="bun" flip look={[-1, 0.7]} seed="v5b" />
    <Tag t={t - 14} x={540} y={300} text="FOUND!" c={GOLD} s={64} />
  </g>
);
export const V6: S = ({ t }) => (   // "and found their DNA inside": the lump, huge, a glowing DNA helix rises out of it
  <g>
    <Bg id="v6" a="#0E1A2A" b="#04080E" />
    <Glow x={540} y={760} r={420} c="#5AE0FF" o={0.25} />
    <Lump x={540} y={900} s={2.4} c={TAR} />
    {Array.from({ length: 14 }, (_, i) => { const y = 840 - i * 34 * ease(t, 14), ph = i * 0.6 + t * 0.12, a = Math.sin(ph) * 90; return <g key={i} opacity={clamp(t / 6)}>
      <line x1={540 - a} y1={y} x2={540 + a} y2={y} stroke="#9AF0FF" strokeWidth={5} opacity={0.6} /><circle cx={540 - a} cy={y} r={14} fill="#5AE0FF" /><circle cx={540 + a} cy={y} r={14} fill={PINK} /></g>; })}
    <Tag t={t - 6} x={540} y={320} text="DNA INSIDE" c="#5AE0FF" s={70} />
  </g>
);
export const V7: S = ({ t }) => <Host t={t} pose="yell" id="h7" v={0} line="FOR REAL!" />;   // "That's for real!"

// ---------------------------------------------------------------- the question
export const V8: S = ({ t }) => (   // "So who invented chewing gum?": a giant pink bubble swells under a spotlight, the title
  <g>
    <Bg id="v8" a="#2A1A2A" b="#0A060A" />
    <Spot x={540} base={1080} w={420} />
    <rect x={340} y={1060} width={400} height={50} rx={10} fill="#3A2A30" stroke={INK} strokeWidth={6} />
    <Pack x={540} y={1000} s={1.1} />
    <Bubble x={540} y={780} r={60 + 170 * ease(t, 30)} />
    <Punch t={t - 4} lines={['WHO INVENTED', 'CHEWING GUM?']} y={300} size={100} color={PINK} />
  </g>
);
export const V9: S = ({ t }) => (   // "a broke general": a general turns out his empty pockets, a moth flies out
  <g>
    <Bg id="v9" a="#4A3A2A" b="#1A120A" />
    <Spot x={540} base={1060} />
    <Toon x={540} feet={1060} t={t} s={1.5} pose="shrug" face="sad" kind="coat" hair="bald" hat="tricorn" seed="v9" rim="#FFC870" />
    {t > 6 ? <path d={`M ${640 + (t - 6) * 6} ${880 - (t - 6) * 8} l -24 -14 l 24 6 l 24 -6 z`} fill="#C8B89A" stroke={INK} strokeWidth={3} /> : null}
    <Tag t={t - 2} x={540} y={300} text="BROKE GENERAL" c={GOLD} s={58} />
  </g>
);
export const V10: S = ({ t }) => (   // "a failed inventor": an inventor beside a smoking contraption, soot on his face
  <g>
    <Bg id="v10" a="#3A3A44" b="#14141A" />
    <rect x={560} y={820} width={300} height={240} rx={20} fill="#6A6A78" stroke={INK} strokeWidth={8} />
    <circle cx={640} cy={900} r={40} fill="#9A9AA8" stroke={INK} strokeWidth={6} /><circle cx={780} cy={930} r={30} fill="#9A9AA8" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => { const k = ((t + i * 12) % 36) / 36; return <circle key={i} cx={700 + i * 30} cy={800 - k * 300} r={40 + k * 60} fill="#2A2A30" opacity={0.7 * (1 - k)} />; })}
    <Toon x={330} feet={1060} t={t} s={1.4} pose="cover" face="sad" kind="coat" hair="beard" hat="top" seed="v10" />
    <Tag t={t - 2} x={540} y={300} text="FAILED INVENTOR" c={GOLD} s={58} />
  </g>
);
export const V11: S = ({ t }) => (   // "a guy sellin' soap": a grinning salesman opens a case of soap bars
  <g>
    <Bg id="v11" a="#3A6A8A" b="#1A3044" />
    <Glow x={540} y={760} r={500} c="#BFE6F2" o={0.2} />
    <Toon x={380} feet={1060} t={t} s={1.4} pose="point" face="grin" kind="coat" hair="short" hat="brim" seed="v11" look={[1, 0.3]} />
    <rect x={600} y={880} width={360} height={180} rx={14} fill="#6A4428" stroke={INK} strokeWidth={8} />
    {[0, 1, 2].map((i) => <Soap key={i} x={680 + i * 100} y={860 - (t > 6 ? 30 * ease(t - 6 - i * 3, 8) : 0)} s={0.5} rot={-8 + i * 8} />)}
    <Tag t={t - 2} x={540} y={300} text="SOAP SALESMAN" c={GOLD} s={58} />
  </g>
);

// ---------------------------------------------------------------- ancient chewers
export const V12: S = ({ t }) => (   // "The ancient Greeks chewed resin from the mastic tree": a temple, a man in a toga chews beside a dripping tree
  <g>
    <Bg id="v12" a="#7AB0D8" b="#E8D8B0" />
    <path d="M 520 520 L 1100 520 L 810 400 Z" fill="#E8E0D0" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={560 + i * 110} y={530} width={50} height={380} fill="#F0EAD8" stroke={INK} strokeWidth={4} />)}
    <rect x={520} y={900} width={600} height={30} fill="#D8D0C0" stroke={INK} strokeWidth={4} />
    <Ground y={920} c="#C8B070" d="#B09858" />
    <Tree x={220} base={940} s={1.1} c="#5A7A3A" trunk="#6A5038" />
    {[0, 1].map((i) => { const k = ((t + i * 15) % 30) / 30; return <ellipse key={i} cx={190 + i * 50} cy={720 + k * 180} rx={9} ry={13} fill={SAP} opacity={1 - k * 0.5} />; })}
    <Toon x={600} feet={1060} t={t} s={1.3} pose="talk" face={Math.floor(t / 5) % 2 ? 'talk' : 'grin'} kind="toga" hair="curly" hat="wreath" seed="v12" look={[-1, 0]} />
    <Tag t={t - 6} x={300} y={300} text="MASTIC" c={GOLD} s={56} />
  </g>
);
export const V13: S = ({ t }) => (   // "The Maya chewed chicle, the sap of a jungle tree": a man cuts zigzags into a tree, white sap runs into a pot
  <g>
    <Bg id="v13" a="#2A5A3A" b="#0E2A18" />
    {[-60, 980, 1180].map((x, i) => <Tree key={i} x={x} base={1000} s={1.4} kind="palm" c="#2E6A3A" trunk="#4A3820" />)}
    <rect x={460} y={300} width={160} height={760} fill="#6A5038" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 470 ${420 + i * 90} L 610 ${460 + i * 90} L 470 ${500 + i * 90}`} stroke="#3A2414" strokeWidth={8} fill="none" />)}
    <path d={`M 540 470 L 540 ${470 + 520 * ease(t, 30)}`} stroke="#F4EEDC" strokeWidth={12} strokeLinecap="round" />
    <path d="M 480 1000 Q 480 1060 540 1060 Q 600 1060 600 1000 Z" fill="#8A5A3A" stroke={INK} strokeWidth={6} />
    <Ground y={1060} c="#1E3A22" />
    <Toon x={790} feet={1060} t={t} s={1.2} pose="raise" face="smug" kind="tunic" hair="long" flip seed="v13" look={[-1, -0.3]} />
    <Tag t={t - 10} x={540} y={250 + 40} text="CHICLE" c={GOLD} s={60} />
  </g>
);
export const V14: S = ({ t }) => (   // "And the Aztecs?": a stepped pyramid at dusk, seen from below
  <g>
    <Bg id="v14" a="#E87A3A" b="#5A2A3A" />
    <Glow x={540} y={500} r={400} c="#FFC870" o={0.35} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={140 + i * 70} y={1000 - (i + 1) * 110} width={800 - i * 140} height={112} fill={i % 2 ? '#7A4A3A' : '#8A5A44'} stroke={INK} strokeWidth={6} />)}
    <rect x={480} y={330} width={120} height={120} fill="#5A3020" stroke={INK} strokeWidth={6} />
    <rect x={470} y={450} width={140} height={550} fill="#6A3A2A" opacity={0.5} />
    <Ground y={1000} c="#3A2018" />
  </g>
);
export const V15: S = ({ t }) => (   // "Chewin' in public was for kids": market stalls, kids chewing and grinning
  <g>
    <Bg id="v15" a="#F0C890" b="#C88A50" />
    {[0, 1].map((i) => <g key={i} transform={`translate(${i * 640} 0)`}><path d="M 20 560 L 480 560 L 440 640 L 60 640 Z" fill={i ? '#3AA8A0' : '#D8463A'} stroke={INK} strokeWidth={6} /><rect x={60} y={640} width={20} height={360} fill="#5A3A22" /><rect x={420} y={640} width={20} height={360} fill="#5A3A22" />
      <rect x={40} y={860} width={420} height={40} fill="#7A4A2A" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={110 + k * 90} cy={840} r={30} fill={['#E8A030', '#5AA040', '#C83A3A', '#E8D040'][k]} stroke={INK} strokeWidth={4} />)}</g>)}
    <Ground y={1000} c="#B88A5A" />
    <ToonRow hats={['none']} n={3} x0={250} dx={290} feet={1080} t={t} s={0.8} seed="v15" kinds={['tunic']} faces={['grin', 'laugh', 'grin']} poses={['wave', 'talk', 'raise']} hairs={['short', 'long', 'spiky']} />
    <Tag t={t - 6} x={540} y={440} text="KIDS ONLY" c={GOLD} s={60} />
  </g>
);
export const V16: S = ({ t }) => (   // "A grown man doin' it? Real rude.": an adult chews loudly, the crowd around gasps, RUDE! stamp
  <g>
    <Bg id="v16" a="#E8B070" b="#9A5A30" />
    <ToonRow hats={['none']} n={4} x0={170} dx={250} feet={1060} t={t} s={1.0} seed="v16" kinds={['tunic', 'robe']} faces={['disgust', 'shock', 'angry', 'disgust']} poses={['cover', 'shock', 'point', 'cross']}
      each={(i) => i === 1 ? { face: 'talk', pose: 'stand', hair: 'beard', s: 1.2, rim: PINK } : {}} />
    <Bubble x={420} y={680} r={30 + 40 * ease(t, 20)} />
    <Stamp t={t - 16} x={540} y={300} text="RUDE!" />
  </g>
);

// ---------------------------------------------------------------- America: spruce gum
export const V17: S = ({ t }) => (   // "In America, folks chewed spruce sap": a snowy pine forest, a logger scrapes amber sap off a trunk
  <g>
    <Bg id="v17" a="#8AA8C8" b="#D8E4EE" />
    {[-40, 160, 900, 1080].map((x, i) => <Tree key={i} x={x} base={1000} s={1.3 - i * 0.05} kind="pine" c="#1E4A32" />)}
    <rect x={480} y={280} width={130} height={760} fill="#5A3A24" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={545 + (i - 1) * 30} cy={620 + i * 60} rx={18} ry={26} fill={SAP} stroke="#8A5A10" strokeWidth={4} />)}
    <Glow x={545} y={680} r={120} c={SAP} o={0.35} />
    <Ground y={1000} c="#F0F4F8" />
    <Toon x={780} feet={1060} t={t} s={1.25} pose="point" face="happy" kind="worker" hair="beard" hat="cap" flip seed="v17" look={[-1, -0.4]} />
    <Tag t={t - 8} x={540} y={300} text="SPRUCE SAP" c={GOLD} s={58} />
  </g>
);
export const V18: S = ({ t }) => (   // "In 1848": a year over a log cabin at dawn
  <g>
    <Bg id="v18" a="#F0B880" b="#6A5A7A" />
    <path d="M 280 1000 L 280 820 L 540 680 L 800 820 L 800 1000 Z" fill="#6A4428" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={280} y1={850 + i * 40} x2={800} y2={850 + i * 40} stroke="#4A2C18" strokeWidth={6} />)}
    <rect x={500} y={880} width={80} height={120} fill="#3A2214" /><Window x={330} y={860} w={100} h={80} />
    <Ground y={1000} c="#4A5A3A" />
    <Year t={t} y="1848" sub="MAINE, USA" />
  </g>
);
export const V19: S = ({ t }) => (   // "a guy named John Curtis boiled it down": he stirs a big kettle of amber goo over a fire
  <g>
    <Bg id="v19" a="#5A3A2A" b="#1A100A" />
    <Glow x={540} y={900} r={460} c="#FF9A3A" o={0.35} />
    <Flame x={600} y={1080} t={t} s={1.5} />
    <path d="M 420 860 Q 420 1040 600 1040 Q 780 1040 780 860 Z" fill="#2A2A30" stroke={INK} strokeWidth={8} />
    <ellipse cx={600} cy={862} rx={180} ry={36} fill={SAP} stroke={INK} strokeWidth={6} />
    <line x1={600 + Math.sin(t * 0.2) * 60} y1={860} x2={460} y2={640} stroke="#6A4A2A" strokeWidth={16} strokeLinecap="round" />
    <Toon x={300} feet={1060} t={t} s={1.3} pose="hold" face="happy" kind="worker" hair="beard" seed="v19" look={[1, 0.6]} />
    <Tag t={t - 4} x={540} y={300} text="JOHN CURTIS" c={GOLD} s={60} />
  </g>
);
export const V20: S = ({ t }) => (   // "sold the first gum you could buy in a store": a general store, jars of SPRUCE GUM, a customer pays a coin
  <g>
    <Bg id="v20" a="#8A6A44" b="#4A3420" />
    {[0, 1, 2].map((i) => <rect key={i} x={-300} y={420 + i * 130} width={1700} height={16} fill="#5A3A22" />)}
    <Toon x={760} feet={1000} t={t} s={1.05} pose="hold" face="grin" kind="worker" hair="beard" seed="v20" flip />
    <Counter2 y={940} jars={['SPRUCE GUM', 'SPRUCE GUM', 'SPRUCE GUM']} />
    {t > 12 ? <Coin x={lerp(200, 540, ease(t - 12, 10))} y={920} s={0.35} /> : null}
    <Punch t={t - 6} lines={['FIRST GUM', 'IN A STORE']} y={300} size={90} color={GOLD} />
  </g>
);

// ---------------------------------------------------------------- Santa Anna
export const V21: S = ({ t }) => <Host t={t} pose="scheming" id="h21" v={1} line="GETS WEIRD" c={PINK} />;   // "Now here's where it gets weird."
export const V22: S = ({ t }) => (   // "An old Mexican general, Santa Anna": an old general with medals under a spotlight, his name on a tag
  <g>
    <Bg id="v22" a="#2A3A2A" b="#0E140E" />
    <Spot x={540} base={1080} w={380} />
    <Toon x={540} feet={1080} t={t} s={1.7} pose="cross" face="smug" kind="coat" hair="bald" hat="tricorn" seed="v22" rim={GOLD} />
    {[0, 1, 2].map((i) => <circle key={i} cx={500 + i * 36} cy={820} r={14} fill={GOLD} stroke={INK} strokeWidth={4} />)}
    <Tag t={t - 14} x={540} y={300} text="SANTA ANNA" c={GOLD} s={66} />
  </g>
);
export const V23: S = ({ t }) => (   // "the guy from the Alamo": the old mission front at sunset, smoke drifting
  <g>
    <Bg id="v23" a="#E86A3A" b="#4A1A2A" />
    <Glow x={540} y={700} r={500} c="#FFB060" o={0.35} />
    <path d="M 160 1000 L 160 700 L 400 700 Q 440 560 540 540 Q 640 560 680 700 L 920 700 L 920 1000 Z" fill="#C8A878" stroke={INK} strokeWidth={8} />
    <path d="M 490 1000 L 490 840 Q 540 790 590 840 L 590 1000 Z" fill="#3A2418" />
    {[300, 780].map((x) => <path key={x} d={`M ${x - 40} 900 L ${x - 40} 800 Q ${x} 760 ${x + 40} 800 L ${x + 40} 900 Z`} fill="#3A2418" />)}
    {[0, 1, 2].map((i) => { const k = ((t + i * 14) % 42) / 42; return <circle key={i} cx={300 + i * 250 + k * 80} cy={680 - k * 300} r={60 + k * 80} fill="#3A2A30" opacity={0.45 * (1 - k)} />; })}
    <Ground y={1000} c="#7A5A3A" />
  </g>
);
export const V24: S = ({ t }) => (   // "is livin' in New York": a night street of brownstones, his silhouette in a lit window
  <g>
    <City a="#1A2440" b="#0A0E1A" id="v24" t={t} y={760} />
    <rect x={-300} y={560} width={1700} height={500} fill="#5A3428" />
    {[0, 1, 2].map((i) => <g key={i}><Window x={120 + i * 320} y={620} w={160} h={170} c={i === 1 ? '#FFD890' : '#3A3044'} /></g>)}
    <g transform="translate(520 790) scale(0.5)" opacity={0.95}><Toon x={0} feet={0} t={t} s={1} pose="cross" face="sad" kind="coat" hair="bald" hat="tricorn" seed="v24" rim="#FFD890" shadow={false} /></g>
    <Ground y={1060} c="#2A2A34" d="#4A4A54" />
    <Tag t={t - 6} x={540} y={300} text="NEW YORK" c={GOLD} s={60} />
  </g>
);
export const V25: S = ({ t }) => (   // "Broke.": an empty wallet falls open, one moth flutters out
  <g>
    <Bg id="v25" a="#2A2A30" b="#0A0A0E" />
    <Spot x={540} base={940} w={300} />
    <path d="M 340 760 L 740 760 L 740 960 L 340 960 Z" fill="#6A4428" stroke={INK} strokeWidth={8} /><path d="M 340 760 L 540 680 L 740 760" fill="#5A3820" stroke={INK} strokeWidth={8} />
    <path d={`M ${540 + Math.sin(t * 0.4) * 60} ${700 - t * 6} l -30 -18 l 30 8 l 30 -8 z`} fill="#C8B89A" stroke={INK} strokeWidth={3} />
    <Burst t={t - 2} text="BROKE." x={540} y={460} size={100} color={RED} />
  </g>
);
export const V26: S = ({ t }) => (   // "sittin' on a pile of chicle": he sits on a mountain of grey chicle blocks, arms crossed
  <g>
    <Bg id="v26" a="#3A3A4A" b="#14141C" />
    {Array.from({ length: 15 }, (_, i) => { const row = Math.floor(i / 5), col = i % 5; return <rect key={i} x={200 + col * 140 + row * 70 - (row ? 0 : 0)} y={1000 - row * 90} width={130} height={86} rx={10} fill={CHICLE} stroke={INK} strokeWidth={5} opacity={row === 2 && col > 2 ? 0 : 1} />; })}
    <Toon x={540} feet={830} t={t} s={1.1} sit pose="cross" face="smug" kind="coat" hair="bald" hat="tricorn" seed="v26" />
    <Tag t={t - 10} x={540} y={400} text="TONS OF CHICLE" c={GOLD} s={56} />
  </g>
);
export const V27: S = ({ t }) => (   // "His plan? Turn it into rubber for carriage tires": a carriage with the wheels glowing, an arrow from a chicle block
  <g>
    <Bg id="v27" a="#4A5A6A" b="#1A2028" />
    <Ground y={1000} c="#3A3428" />
    <Carriage x={640} base={1000} s={1.2} spin={t * 3} />
    <Glow x={484} y={916} r={120} c={GOLD} o={0.4} /><Glow x={796} y={916} r={120} c={GOLD} o={0.4} />
    <rect x={60} y={780} width={180} height={110} rx={12} fill={CHICLE} stroke={INK} strokeWidth={6} />
    <Arrow x1={260} y1={830} x2={410} y2={900} t={t - 16} />
    <Punch t={t - 2} lines={['RUBBER', 'TIRES!']} y={320} size={96} color={GOLD} kicker="HIS PLAN" />
  </g>
);
export const V28: S = ({ t }) => (   // "and get rich": the general under raining coins, dreaming
  <g>
    <Bg id="v28" a="#5A4A1A" b="#1A1408" />
    <Glow x={540} y={700} r={500} c={GOLD} o={0.3} />
    {Array.from({ length: 14 }, (_, i) => <Coin key={i} x={80 + random(`c28${i}`) * 920} y={((t * 14 + random(`d28${i}`) * 1200) % 1300) - 200} s={0.3} spin={Math.cos(t * 0.3 + i)} />)}
    <Toon x={540} feet={1080} t={t} s={1.5} pose="raise" face="laugh" kind="coat" hair="bald" hat="tricorn" seed="v28" rim={GOLD} />
    <Txt y={330} s={110} c={GOLD}>$$$</Txt>
  </g>
);
export const V29: S = ({ t }) => (   // "He hands it to an inventor named Thomas Adams": the general hands a chicle block across to Adams
  <g>
    <Bg id="v29" a="#5A4A3A" b="#1A140E" />
    <Glow x={540} y={760} r={420} c="#FFC870" o={0.25} />
    <Toon x={260} feet={1080} t={t} s={1.35} pose="hold" face="smug" kind="coat" hair="bald" hat="tricorn" seed="v29" look={[1, 0]} />
    <Toon x={820} feet={1080} t={t} s={1.35} pose="hold" face="worried" kind="coat" hair="beard" hat="top" seed="v29b" flip look={[-1, 0]} />
    <rect x={lerp(380, 600, ease(t - 4, 18))} y={800} width={140} height={90} rx={10} fill={CHICLE} stroke={INK} strokeWidth={6} />
    <Tag t={t - 30} x={540} y={300} text="THOMAS ADAMS" c={GOLD} s={60} />
  </g>
);

// ---------------------------------------------------------------- Adams
export const V30: S = ({ t }) => (   // "Adams tries for a whole year": his workshop, a calendar ripping pages
  <g>
    <Bg id="v30" a="#4A3A2A" b="#14100A" />
    <rect x={620} y={360} width={300} height={340} rx={10} fill="#F4EEDC" stroke={INK} strokeWidth={8} />
    <rect x={620} y={360} width={300} height={80} fill={RED} stroke={INK} strokeWidth={8} />
    <text x={770} y={630} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill={INK}>{['JAN', 'MAR', 'MAY', 'JUL', 'SEP', 'NOV', 'DEC'][Math.min(6, Math.floor(t / 5))].slice(0, 3)}</text>
    {t % 5 < 3 ? <path d={`M 620 440 L 920 440 L ${900 - (t % 5) * 40} ${700 + (t % 5) * 60} L ${640 - (t % 5) * 30} ${700 + (t % 5) * 50} Z`} fill="#E8E0CC" stroke={INK} strokeWidth={4} opacity={0.8} /> : null}
    <rect x={-300} y={960} width={1700} height={40} fill="#6A4428" stroke={INK} strokeWidth={6} />
    <Toon x={300} feet={1080} t={t} s={1.3} pose="cross" face="worried" kind="coat" hair="beard" seed="v30" look={[1, -0.4]} />
    <Tag t={t - 6} x={540} y={300} text="1 WHOLE YEAR" c={GOLD} s={56} />
  </g>
);
export const V31: S = ({ f, t }) => {   // "Tires, toys, boots.": three failures on the bench, each crossed out on its word
  const a = since(f, 'tires', 1), b = since(f, 'toys'), c = since(f, 'boots');
  return (
    <g>
      <Bg id="v31" a="#3A3A44" b="#14141A" />
      <rect x={-300} y={900} width={1700} height={50} fill="#6A4428" stroke={INK} strokeWidth={6} />
      <g transform={`translate(260 860) scale(${popIn(a, 6)})`}><circle r={110} fill="none" stroke={CHICLE} strokeWidth={40} /><circle r={110} fill="none" stroke={INK} strokeWidth={4} /></g>
      <g transform={`translate(540 860) scale(${popIn(b, 6)})`}><circle cx={0} cy={-60} r={50} fill={CHICLE} stroke={INK} strokeWidth={5} /><rect x={-60} y={-20} width={120} height={110} rx={30} fill={CHICLE} stroke={INK} strokeWidth={5} /><circle cx={-16} cy={-66} r={6} fill={INK} /><circle cx={16} cy={-66} r={6} fill={INK} /></g>
      <g transform={`translate(820 860) scale(${popIn(c, 6)})`}><path d="M -50 -160 L 30 -160 L 30 -30 L 110 0 L 110 40 L -50 40 Z" fill={CHICLE} stroke={INK} strokeWidth={6} /></g>
      <BigX t={a - 8} x={260} y={860} r={110} /><BigX t={b - 8} x={540} y={820} r={110} /><BigX t={c - 8} x={820} y={800} r={110} />
      <Txt y={520} s={80} c={GOLD}>TIRES. TOYS. BOOTS.</Txt>
    </g>
  );
};
export const V32: S = ({ t }) => (   // "Nothin' works.": Adams slumps over the bench, head in hands, smoke rising
  <g>
    <Bg id="v32" a="#2A2A30" b="#0A0A0E" />
    <Spot x={540} base={1000} w={340} c="#C8D0E8" o={0.18} />
    <rect x={-300} y={960} width={1700} height={40} fill="#5A3A22" stroke={INK} strokeWidth={6} />
    <Toon x={540} feet={1000} t={t} s={1.4} sit pose="cover" face="sad" kind="coat" hair="beard" seed="v32" rim="#9AA8D8" />
    <Burst t={t - 4} text="NOTHIN'!" x={540} y={330} size={96} color={RED} />
  </g>
);
export const V33: S = ({ t }) => (   // "he was about to dump the whole pile in the river": a dark riverbank, he tips a wheelbarrow of chicle toward the water
  <g>
    <Bg id="v33" a="#1A2440" b="#060A14" />
    <Moon x={860} y={420} r={60} />
    <City a="#00000000" b="#00000000" id="v33c" t={t} y={760} c="#0E1424" lit="#C8A860" />
    <rect x={-300} y={760} width={1700} height={300} fill="#1A3050" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 170 + t * 4) % 1400) - 200} y={800 + (i % 4) * 50} width={90} height={6} rx={3} fill="#8AB0D8" opacity={0.4} />)}
    <Ground y={1000} c="#2A2420" />
    <g transform={`translate(560 990) rotate(${-25 * ease(t - 6, 20)})`}><path d="M -160 -110 L 120 -110 L 90 0 L -130 0 Z" fill="#5A3A22" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <rect key={i} x={-130 + i * 80} y={-170} width={74} height={56} rx={8} fill={CHICLE} stroke={INK} strokeWidth={4} />)}</g>
    <Toon x={300} feet={1060} t={t} s={1.25} pose="hold" face="angry" kind="coat" hair="beard" hat="top" seed="v33" look={[1, 0.4]} rim="#8AA8E8" />
    <Tag t={t - 4} x={540} y={300} text="INTO THE RIVER?" c={GOLD} s={56} />
  </g>
);
export const V34: S = ({ t }) => (   // "Then he sees a little girl buyin' gum at a drugstore": inside the drugstore, a girl buys gum at the counter, Adams at the door
  <g>
    <Bg id="v34" a="#E8C890" b="#8A6A44" />
    {[0, 1, 2].map((i) => <g key={i}>{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={80 + k * 160} y={380 + i * 130} width={60} height={90} rx={10} fill={['#C83A3A', '#3A8AC8', '#5AA040', '#E8A030'][(k + i) % 4]} opacity={0.75} stroke={INK} strokeWidth={4} />)}<rect x={-300} y={470 + i * 130} width={1700} height={14} fill="#5A3A22" /></g>)}
    <Toon x={660} feet={940} t={t} s={1.0} pose="hold" face="happy" kind="worker" hair="short" seed="v34" flip />
    <Counter2 y={900} jars={['']} />
    <Toon x={340} feet={1080} t={t} s={0.75} pose="raise" face="happy" kind="dress" hair="long" seed="v34g" hold={<Stick x={0} y={0} s={0.35} rot={-30} />} />
    <Toon x={950} feet={1080} t={t} s={1.15} pose="stand" face="shock" kind="coat" hair="beard" hat="top" seed="v34a" flip look={[-1, 0]} />
  </g>
);
export const V35: S = ({ t }) => (   // "And it hits him.": a lightbulb pops over Adams's head, close
  <g>
    <Bg id="v35" a="#2A1A30" b="#0A060E" />
    <Glow x={540} y={500} r={420} c="#FFF2A0" o={clamp((t - 6) / 6) * 0.4} />
    <Toon x={540} feet={1320} t={t} s={2.1} pose="stand" face={t > 6 ? 'shock' : 'neutral'} kind="coat" hair="beard" hat="top" seed="v35" look={[0, -1]} rim="#FFF2A0" />
    <Bulb t={t - 6} x={540} y={330} />
  </g>
);
export const V36: S = ({ t }) => (   // "Don't drive on it.": a carriage wheel made of gum gets a red X
  <g>
    <Bg id="v36" a="#3A3A44" b="#14141A" />
    <Carriage x={540} base={1020} s={1.4} />
    <BigX t={t - 6} x={540} y={760} r={260} />
    <Txt y={420} s={88} c={GOLD}>DON'T DRIVE ON IT.</Txt>
  </g>
);
export const V37: S = ({ t }) => <Host t={t} pose="point" id="h37" v={2} line="CHEW IT!" c={PINK} />;   // "Chew it!"
export const V38: S = ({ t }) => (   // "In 1871, he patents a gum machine": a machine with gears rolls out a ribbon of gum, a PATENT stamp
  <g>
    <Bg id="v38" a="#3A4A5A" b="#101820" />
    <rect x={260} y={640} width={420} height={360} rx={20} fill="#6A6A78" stroke={INK} strokeWidth={8} />
    {[[360, 740, 60], [520, 720, 80], [440, 880, 50]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * (i % 2 ? -6 : 6)})`}><circle r={r} fill="#9A9AA8" stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-10} y={-r - 16} width={20} height={20} fill="#9A9AA8" stroke={INK} strokeWidth={4} transform={`rotate(${k * 45})`} />)}</g>)}
    <rect x={680} y={900} width={Math.min(420, t * 14)} height={40} fill={CHICLE} stroke={INK} strokeWidth={5} />
    <Ground y={1000} c="#2A2A34" />
    <BigNumber t={t} text="1871" y={430} color={GOLD} />
    <Stamp t={t - 30} x={780} y={760} text="PATENT" s={70} />
  </g>
);
export const V39: S = ({ t }) => (   // "and his gum sells out": an empty shop shelf, a SOLD OUT sign slams, a queue out the door
  <g>
    <Bg id="v39" a="#E8C890" b="#8A6A44" />
    {[0, 1, 2].map((i) => <rect key={i} x={-300} y={470 + i * 130} width={1700} height={14} fill="#5A3A22" />)}
    <ToonRow n={5} x0={160} dx={190} feet={1080} t={t} s={0.8} seed="v39" kinds={['coat', 'dress', 'worker']} faces={['happy', 'talk', 'grin', 'laugh', 'happy']} poses={['raise', 'wave', 'hold', 'raise', 'talk']} hats={['top', 'none', 'cap', 'brim']} />
    <Stamp t={t - 10} x={540} y={560} text="SOLD OUT" s={100} />
  </g>
);
export const V40: S = ({ t }) => (   // "Santa Anna? Never saw a dime.": the general alone in the dark, a single coin rolls past him and away
  <g>
    <Bg id="v40" a="#1A1A24" b="#06060A" />
    <Spot x={540} base={1080} w={300} c="#C8D0E8" o={0.16} />
    <Toon x={540} feet={1080} t={t} s={1.5} pose="shrug" face="sad" kind="coat" hair="bald" hat="tricorn" seed="v40" rim="#9AA8D8" look={[1, 0.5]} />
    <Coin x={lerp(200, 1200, ease(t - 10, 36))} y={1040} s={0.3} rot={t * 12} />
    <Txt y={320} s={84} c={GOLD}>NOT A DIME.</Txt>
  </g>
);

// ---------------------------------------------------------------- Wrigley
export const V41: S = ({ t }) => (   // "Then comes William Wrigley": a young salesman in a bowler steps off a train platform with a suitcase
  <g>
    <City a="#C8A878" b="#6A5A4A" id="v41" t={t} y={820} c="#5A4A44" lit="#FFE8B0" />
    <rect x={-300} y={880} width={1700} height={30} fill="#3A3434" />
    <Ground y={910} c="#6A5A4A" d="#4A3C30" />
    <Toon x={lerp(1200, 560, ease(t, 20))} feet={1080} t={t} s={1.5} pose="hold" face="grin" kind="coat" hair="short" hat="brim" seed="v41" flip hold={<rect x={-50} y={-10} width={100} height={70} rx={8} fill="#6A4428" stroke={INK} strokeWidth={5} />} />
    <Tag t={t - 10} x={540} y={300} text="WILLIAM WRIGLEY" c={GOLD} s={56} />
  </g>
);
export const V42: S = ({ t }) => (   // "He sells soap.": soap bars stacked into a tower, bubbles floating
  <g>
    <Bg id="v42" a="#5A9AB8" b="#1A3A4A" />
    {Array.from({ length: 6 }, (_, i) => <Soap key={i} x={540 + (i % 2 ? 40 : -40)} y={1040 - i * 90 * ease(t - i * 2, 6)} s={1.1} rot={(i % 3 - 1) * 4} />)}
    {Array.from({ length: 10 }, (_, i) => { const y = ((t * 6 + i * 130) % 1000); return <circle key={i} cx={120 + random(`b42${i}`) * 840} cy={1000 - y} r={14 + random(`r42${i}`) * 24} fill="#FFFFFF" opacity={0.35} stroke="#BFE6F2" strokeWidth={3} />; })}
    <Txt y={400} s={100}>SOAP.</Txt>
  </g>
);
export const V43: S = ({ t }) => (   // "throws in free baking powder": a store owner gets a soap crate, a FREE can drops on top
  <g>
    <Bg id="v43" a="#C89A6A" b="#6A4A2A" />
    <Toon x={300} feet={1060} t={t} s={1.25} pose="raise" face="grin" kind="coat" hair="short" hat="brim" seed="v43" />
    <Toon x={820} feet={1060} t={t} s={1.25} pose="hold" face="happy" kind="worker" hair="beard" seed="v43b" flip />
    <rect x={460} y={900} width={240} height={160} rx={10} fill="#6A4428" stroke={INK} strokeWidth={7} />
    <Soap x={580} y={890} s={0.6} />
    <Can x={580} y={lerp(300, 840, ease(t - 10, 10))} s={0.7} />
    <Tag t={t - 18} x={820} y={600} text="FREE!" c={GOLD} s={60} />
  </g>
);
export const V44: S = ({ t }) => (   // "Folks want the baking powder more": shoppers grab the cans, the soap is left behind
  <g>
    <Bg id="v44" a="#E8C890" b="#8A6A44" />
    <Counter2 y={980} />
    {[0, 1, 2].map((i) => <Soap key={i} x={240 + i * 120} y={940} s={0.55} />)}
    <ToonRow hats={['none']} n={3} x0={520} dx={190} feet={960} t={t} s={0.9} seed="v44" kinds={['dress', 'coat']} faces={['laugh', 'grin', 'happy']} poses={['raise', 'raise', 'hold']}
      each={() => ({ hold: <Can x={0} y={30} s={0.4} /> })} />
    <Punch t={t - 6} lines={['THEY WANT', 'THE POWDER']} y={320} size={88} color={GOLD} />
  </g>
);
export const V45: S = ({ t }) => (   // "So he sells baking powder, and throws in two packs of gum": a can, then two gum packs pop beside it
  <g>
    <Bg id="v45" a="#4A2A3A" b="#1A0E14" />
    <Spot x={540} base={1040} w={420} />
    <Can x={540} y={1020} s={1.4} />
    {[0, 1].map((i) => <g key={i} transform={`translate(${i ? 860 : 220} 960) scale(${popIn(t - 16 - i * 5, 6)})`}><Pack x={0} y={0} s={0.8} rot={i ? 8 : -8} /></g>)}
    <Tag t={t - 16} x={540} y={300} text="+ 2 PACKS OF GUM" c={PINK} s={56} />
  </g>
);
export const V46: S = ({ t }) => <Host t={t} pose="think" id="h46" v={3} line="GUESS WHAT?" c={PINK} />;   // "Guess what folks wanted?"
export const V47: S = ({ t }) => (   // "The gum. So he sells the gum.": gum packs rain on Wrigley, who grins with his arms up
  <g>
    <Bg id="v47" a="#5A2A4A" b="#1A0A16" />
    <Glow x={540} y={700} r={520} c={PINK} o={0.3} />
    {Array.from({ length: 12 }, (_, i) => <Pack key={i} x={60 + random(`p47${i}`) * 960} y={((t * 16 + random(`q47${i}`) * 1400) % 1500) - 200} s={0.4} rot={random(`r47${i}`) * 60 - 30} />)}
    <Toon x={540} feet={1100} t={t} s={1.25} pose="raise" face="laugh" kind="coat" hair="short" hat="brim" seed="v47" rim={PINK} />
    <Punch t={t - 2} lines={['THE GUM.']} y={250} size={120} color={PINK} />
  </g>
);
export const V48: S = ({ t }) => (   // "mails free gum to every address in the phone book": a phone book flips open, envelopes fly out
  <g>
    <Bg id="v48" a="#3A4A6A" b="#101828" />
    <path d="M 240 1000 L 540 1040 L 840 1000 L 840 720 L 540 760 L 240 720 Z" fill="#F4EEDC" stroke={INK} strokeWidth={8} />
    <line x1={540} y1={760} x2={540} y2={1040} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={280} y1={780 + i * 34} x2={500} y2={810 + i * 34} stroke="#9A9488" strokeWidth={5} />)}
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={580} y1={810 + i * 34} x2={800} y2={780 + i * 34} stroke="#9A9488" strokeWidth={5} />)}
    {Array.from({ length: 10 }, (_, i) => { const k = ((t * 2 + i * 9) % 50) / 50; const a = -1.3 + random(`e48${i}`) * 2.6; return <g key={i} transform={`translate(${540 + Math.sin(a) * k * 600} ${760 - k * 600}) rotate(${a * 40})`} opacity={1 - k * 0.6}>
      <rect x={-50} y={-32} width={100} height={64} fill="#FFF8EA" stroke={INK} strokeWidth={4} /><path d="M -50 -32 L 0 6 L 50 -32" stroke={INK} strokeWidth={4} fill="none" /><rect x={20} y={-26} width={20} height={20} fill={PINK} /></g>; })}
    <Tag t={t - 8} x={540} y={300} text="FREE GUM FOR ALL" c={PINK} s={56} />
  </g>
);
export const V49: S = ({ t }) => (   // "Millions of 'em": a sea of mailboxes, each with a pink pack, MILLIONS
  <g>
    <Bg id="v49" a="#6A8AB0" b="#2A3A50" />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => { const s = 0.5 + r * 0.18, x = 120 + c * 170 + (r % 2) * 80, y = 620 + r * 140; return <g key={`${r}${c}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-8} y={0} width={16} height={140} fill="#4A3A2A" /><path d="M -60 0 L -60 -70 Q 0 -120 60 -70 L 60 0 Z" fill="#3A5A8A" stroke={INK} strokeWidth={6} /><rect x={50} y={-110} width={10} height={60} fill={RED} />
      <rect x={-40} y={-40} width={70} height={30} fill={PINK} stroke={INK} strokeWidth={4} opacity={popIn(t - (r * 6 + c) * 1.2, 5)} /></g>; }))}
    <Burst t={t - 2} text="MILLIONS!" x={540} y={400} size={96} color={PINK} />
  </g>
);

// ---------------------------------------------------------------- war, Singapore, the end
export const V50: S = ({ f, t }) => (   // "In World War Two, soldiers got gum in their rations": soldiers in a trench at dusk open ration boxes, gum inside
  <g>
    <Bg id="v50" a="#6A5A3A" b="#2A2418" />
    <Glow x={540} y={500} r={500} c="#FFB060" o={0.2} />
    <path d="M -300 860 Q 200 820 540 860 Q 900 900 1400 850 L 1400 1100 L -300 1100 Z" fill="#4A3C26" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-200 + i * 260} y={840 + (i % 2) * 10} width={180} height={70} rx={30} fill="#8A7A50" stroke={INK} strokeWidth={5} />)}
    <ToonRow n={3} x0={230} dx={310} feet={1080} t={t} s={1.05} seed="v50" kinds={['worker']} hats={['cap']} faces={['grin', 'happy', 'laugh']} poses={['hold', 'raise', 'hold']}
      each={(i) => ({ hold: <Stick x={0} y={0} s={0.3} rot={-20 + i * 10} /> })} />
    <Txt y={420} s={84} c={GOLD}>WORLD WAR II</Txt>
    <Tag t={since(f, 'rations') - 2} x={540} y={540} text="GUM IN THE RATIONS" c={PINK} s={50} />
  </g>
);
export const V51: S = ({ t }) => <Host t={t} pose="smug" id="h51" v={4} line="GET THIS" />;   // "And get this:"
export const V52: S = ({ t }) => (   // "in Singapore": a modern skyline at night over the water, a train gliding
  <g>
    <Bg id="v52" a="#1A1A4A" b="#0A0A1A" />
    {[[100, 420, 120], [260, 300, 110], [420, 360, 100], [580, 260, 140], [760, 380, 110], [920, 320, 120]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={900 - y} fill="#1E2450" stroke="#3A4A8A" strokeWidth={4} />
      {Array.from({ length: 12 }, (_, k) => <rect key={k} x={x + 14 + (k % 3) * (w / 3 - 4)} y={y + 30 + Math.floor(k / 3) * 70} width={w / 3 - 24} height={30} fill="#8AD0FF" opacity={random(`s52${i}${k}`) < 0.6 ? 0.7 : 0.1} />)}</g>)}
    <rect x={-300} y={900} width={1700} height={300} fill="#0E1838" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 170 + t * 3) % 1400) - 200} y={940 + (i % 3) * 50} width={120} height={6} fill="#8AD0FF" opacity={0.35} />)}
    <g transform={`translate(${lerp(1300, -500, clamp(t / 90))} 860)`}><rect x={0} y={-60} width={700} height={70} rx={30} fill="#E8ECF4" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={40 + k * 110} y={-46} width={70} height={30} rx={6} fill="#5AA8E8" />)}</g>
    <Tag t={t - 4} x={540} y={300} text="SINGAPORE" c={GOLD} s={60} />
  </g>
);
export const V53: S = ({ t }) => (   // "sellin' gum has been banned since 1992": a gum pack under a red no-sign, the year
  <g>
    <Bg id="v53" a="#3A1A1A" b="#140808" />
    <Pack x={540} y={800} s={1.5} />
    <g transform={`translate(540 800) scale(${popIn(t - 8, 6)})`}><circle r={260} fill="none" stroke={RED} strokeWidth={44} /><line x1={-184} y1={-184} x2={184} y2={184} stroke={RED} strokeWidth={44} /></g>
    <Punch t={t - 14} lines={['BANNED', 'SINCE 1992']} y={320} size={96} color={RED} />
  </g>
);
export const V54: S = ({ t }) => (   // "'cause folks stuck it on the train doors": close on train doors gummed shut, a red light blinking
  <g>
    <Bg id="v54" a="#C8D0DC" b="#8A94A4" />
    <rect x={140} y={360} width={800} height={760} rx={20} fill="#E8ECF4" stroke={INK} strokeWidth={8} />
    <rect x={190} y={420} width={340} height={660} rx={10} fill="#B8C4D4" stroke={INK} strokeWidth={6} /><rect x={550} y={420} width={340} height={660} rx={10} fill="#B8C4D4" stroke={INK} strokeWidth={6} />
    <rect x={230} y={480} width={260} height={300} rx={8} fill="#5A7A9A" /><rect x={590} y={480} width={260} height={300} rx={8} fill="#5A7A9A" />
    {[[540, 640], [540, 900], [530, 760]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t - 6 - i * 5, 5)})`}><path d="M -40 -20 Q -50 -50 -10 -46 Q 30 -60 46 -20 Q 60 20 20 30 Q -30 40 -40 -20 Z" fill={PINK} stroke={INK} strokeWidth={4} /></g>)}
    <circle cx={540} cy={330} r={30} fill={Math.floor(t / 6) % 2 ? RED : '#5A1A1A'} stroke={INK} strokeWidth={5} />
    {Math.floor(t / 6) % 2 ? <Glow x={540} y={330} r={90} c={RED} o={0.5} /> : null}
    <Tag t={t - 20} x={540} y={1000} text="STUCK!" c={PINK} s={64} />
  </g>
);
export const V55: S = ({ t }) => <Host t={t} pose="yell" id="h55" v={5} line="FOR REAL." c={RED} />;   // "That's for real."
export const V56: S = ({ t }) => (   // "So next time you chew": a modern kid blows a bubble in a bedroom, it pops
  <g>
    <Bg id="v56" a="#5A6A9A" b="#2A3050" />
    <Window x={700} y={380} w={260} h={300} c="#9AC8F0" />
    <rect x={-300} y={1000} width={1700} height={700} fill="#4A3A5A" />
    <Toon x={480} feet={1100} t={t} s={1.7} pose="stand" face="happy" kind="modern" hair="spiky" seed="v56" />
    {t < 34 ? <Bubble x={560} y={720} r={20 + 150 * ease(t, 30)} /> : <Bubble x={560} y={720} r={170} pop={t - 34} />}
  </g>
);
export const V57: S = ({ f, t }) => (   // "thank a broke general, a failed inventor, and a soap salesman": three framed portraits pop on their words
  <g>
    <Bg id="v57" a="#5A3A2A" b="#1A100A" />
    <Glow x={540} y={700} r={520} c="#FFC870" o={0.2} />
    <Card t={since(f, 'general', 1)} x={290} y={720} title="THE GENERAL"><Toon x={0} feet={60} t={t} s={0.55} pose="shrug" face="sad" kind="coat" hair="bald" hat="tricorn" seed="c1" shadow={false} /></Card>
    <Card t={since(f, 'inventor', 2)} x={540} y={900} title="THE INVENTOR"><Toon x={0} feet={60} t={t} s={0.55} pose="raise" face="happy" kind="coat" hair="beard" hat="top" seed="c2" shadow={false} /></Card>
    <Card t={since(f, 'salesman')} x={790} y={720} title="THE SALESMAN"><Toon x={0} feet={60} t={t} s={0.55} pose="point" face="grin" kind="coat" hair="short" hat="brim" seed="c3" shadow={false} /></Card>
    <Txt y={380} s={88} c={GOLD}>THANK YOU!</Txt>
  </g>
);
export const V58: S = ({ t }) => (   // "And don't stick it under the desk": the underside of a school desk, crusted with gum, a hand reaching up with one more piece; a red X
  <g>
    <Bg id="v58" a="#2A2A34" b="#0A0A10" />
    <rect x={60} y={360} width={960} height={140} fill="#8A6A44" stroke={INK} strokeWidth={8} />
    <rect x={60} y={500} width={960} height={40} fill="#6A4A2C" />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={120 + random(`g58${i}`) * 840} cy={520 + random(`h58${i}`) * 30} rx={26 + random(`i58${i}`) * 16} ry={14} fill={['#FF6FA8', '#7AD0E8', '#9AE07A', '#E8D86A'][i % 4]} stroke={INK} strokeWidth={4} />)}
    <rect x={120} y={540} width={30} height={600} fill="#5A5A64" /><rect x={930} y={540} width={30} height={600} fill="#5A5A64" />
    <g transform={`translate(560 ${lerp(1150, 640, ease(t, 18))})`}><rect x={-40} y={0} width={80} height={400} rx={30} fill="#1A1A22" /><circle cx={0} cy={-10} r={50} fill="#1A1A22" /><ellipse cx={0} cy={-58} rx={24} ry={12} fill={PINK} stroke={INK} strokeWidth={4} /></g>
    <BigX t={t - 22} x={560} y={760} r={200} />
    <Txt y={300} s={74} c={GOLD}>NOT UNDER THE DESK!</Txt>
  </g>
);
export const V59: S = ({ f, t }) => (   // "Follow for more crazy stories from history.": the pirate points at a big FOLLOW button that gets pressed
  <g>
    <Host t={t} pose="point" id="h59" v={6} />
    <g transform={`translate(540 380) scale(${popIn(t - 4, 6) * (t > 26 && t < 32 ? 0.9 : 1)})`}>
      <rect x={-260} y={-80} width={520} height={160} rx={80} fill={t > 26 ? '#5A5A64' : RED} stroke="#FFF" strokeWidth={8} />
      <text y={26} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#FFF">{t > 26 ? 'FOLLOWING' : 'FOLLOW'}</text>
    </g>
  </g>
);
export const V60: S = ({ t }) => <Host t={t} pose="thumbs" id="h60" v={7} line="PEACE!" />;   // "Peace!"
