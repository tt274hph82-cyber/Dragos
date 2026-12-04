import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { W, Punch, Burst, Counter, BigNumber, popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { Toon, ToonRow, INKB } from '../sil-kit';
import { Sponge, Pot, Ajax, SBend, ChainLoo, Toilet, Coin, Rat, Flame, GOLD, RED, BONE, WATER, STINK, BLUE } from '../toilet-long/kit';
import { Pirate, Cabin, PiratePose } from '../pirate';
import words from './words.json';

// "Who invented the toilet?" as a 9:16 English story Short (2:15), narrated by George yt [angry], with the user's
// new toon silhouettes (sil-kit.tsx) for every person and the old pirate as host. Content sits between y 280 and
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

// ---------------------------------------------------------------- HOOK: Rome
export const V1: S = ({ t }) => (   // HOOK: the latrine bench, packed, one man holds up the glowing sponge, the hook text on frame 0
  <g>
    <Bg id="v1" a="#5A3A2A" b="#2A1A14" />
    <Glow x={540} y={500} r={600} c="#FFB060" o={0.25} />
    <Arches y={1000} c="#7A5A44" />
    <ToonRow n={5} x0={30} dx={225} feet={1000} t={t} s={0.95} sit seed="v1" rim="#FFC870"
      each={(i) => i === 2 ? { pose: 'raise', face: 'laugh', hold: <Sponge x={0} y={110} s={1.05} glow /> } : i === 3 ? { pose: 'shock', face: 'worried', look: [-1, -0.7] } : i === 1 ? { face: 'disgust', pose: 'cover' } : {}} />
    <Bench y={995} holes={[140, 365, 590, 815, 1040]} t={t} />
    <Punch t={t + 8} lines={['20 STRANGERS.', '1 SPONGE.']} y={270} size={110} color={GOLD} kicker="ROME, 2,000 YEARS AGO" />
  </g>
);
export const V2: S = ({ t }) => (   // "you'd sit down": side view, a man in a toga lowers himself onto a hole, uneasy
  <g>
    <Bg id="v2" a="#7A5240" b="#3A2418" />
    <Glow x={300} y={420} r={400} c="#FFC870" o={0.3} />
    <path d="M 80 1000 L 80 420 Q 300 240 520 420 L 520 1000 Z" fill="#00000030" />
    <rect x={-300} y={930} width={1700} height={60} fill={MARBLE} stroke={INK} strokeWidth={6} />
    <rect x={-300} y={990} width={1700} height={300} fill={MARBLE_D} />
    <ellipse cx={560} cy={940} rx={70} ry={12} fill="#140E0C" />
    <Toon x={470} feet={lerp(990, 1070, easeOut(clamp(t / 16)))} t={t} s={1.35} sit={t > 12} pose={t > 12 ? 'lap' : 'stand'} face="worried" kind="toga" hair="curly" look={[1, 0.4]} seed="v2" />
    <Txt y={490} s={96}>SIT DOWN...</Txt>
  </g>
);
export const V3: S = ({ f, t }) => (   // "right next to twenty strangers": wide shot down the long bench, heads counted to 20
  <g>
    <Bg id="v3" a="#4A3428" b="#20140E" />
    <Arches y={880} c="#6A4A38" n={5} w={220} />
    <ToonRow n={10} x0={30} dx={112} feet={880} t={t} s={0.5} sit seed="v3a" rim="#FFC870" />
    <rect x={-300} y={872} width={1700} height={20} fill={MARBLE} stroke={INK} strokeWidth={4} />
    <rect x={-300} y={892} width={1700} height={70} fill={MARBLE_D} />
    <ToonRow n={10} x0={0} dx={118} feet={1170} t={t} s={0.6} sit seed="v3b" rim="#FFC870" />
    <rect x={-300} y={1160} width={1700} height={24} fill={MARBLE} stroke={INK} strokeWidth={4} />
    <rect x={-300} y={1184} width={1700} height={200} fill={MARBLE_D} />
    <Counter t={since(f, 'twenty')} from={1} to={20} dur={18} y={480} sub="STRANGERS" />
  </g>
);
export const V4: S = ({ f, t }) => (   // "No walls.": three men on the bench, dashed walls between them pop and get crossed out
  <g>
    <Bg id="v4" a="#6A4836" b="#2A1A12" />
    <ToonRow n={3} x0={170} dx={330} feet={1000} t={t} s={1.0} sit seed="v4" rim="#FFC870" faces={['happy', 'neutral', 'grin']} />
    <Bench y={995} holes={[230, 560, 890]} t={t} />
    {[390, 720].map((x, i) => <rect key={i} x={x - 8} y={500} width={16} height={490} fill="none" stroke="#FFF8EA" strokeWidth={6} strokeDasharray="20 14" opacity={0.8} />)}
    <BigX t={since(f, 'walls')} x={390} y={740} r={90} /><BigX t={since(f, 'walls') - 4} x={720} y={740} r={90} />
    <Txt y={470} s={120} c={GOLD}>NO WALLS.</Txt>
  </g>
);
export const V5: S = ({ t }) => (   // "No doors.": an empty doorway in the latrine wall, a passer-by peeks in, the man inside covers his face
  <g>
    <Bg id="v5" a="#8A6A52" b="#4A3424" />
    <Stone x={-300} y={300} w={1700} h={900} c="#8A7A68" />
    <path d="M 300 1100 L 300 560 Q 540 420 780 560 L 780 1100 Z" fill="#2A1A12" stroke={INK} strokeWidth={8} />
    <Glow x={540} y={820} r={260} c="#FFC870" o={0.2} />
    <rect x={330} y={980} width={420} height={40} fill={MARBLE} />
    <Toon x={480} feet={1020} t={t} s={0.85} sit pose="cover" face="worried" kind="toga" hair="bald" seed="v5a" look={[1, 0]} />
    <Toon x={920} feet={1180} t={t} s={1.05} pose="wave" face="happy" kind="tunic" hair="curly" flip seed="v5b" />
    <Floor y={1100} c="#5A4A3A" />
    <Txt y={490} s={120} c={GOLD}>NO DOORS.</Txt>
  </g>
);
export const V6: S = ({ t }) => (   // "Nothin'!": a shrugging Roman on the bench, the burst word
  <g>
    <Bg id="v6" a="#3A2A44" b="#1A1220" />
    <Glow x={540} y={760} r={500} c="#C9A2FF" o={0.25} />
    <Toon x={500} feet={1080} t={t} s={1.45} sit pose="shrug" face="grin" kind="toga" hair="beard" seed="v6" rim="#C9A2FF" />
    <rect x={-300} y={1076} width={1700} height={30} fill={MARBLE} stroke={INK} strokeWidth={5} /><rect x={-300} y={1106} width={1700} height={400} fill={MARBLE_D} />
    <Burst t={t - 2} text="NOTHIN'!" y={420} size={110} />
  </g>
);
export const V7: S = ({ f, t }) => (   // "wipe with a sponge on a stick": close: a big hand lifts the sponge on its stick out of a bucket, golden glow
  <g>
    <Bg id="v7" a="#2A1E18" b="#120C08" />
    <Glow x={540} y={560} r={520} c="#FFD890" o={0.35} />
    <path d="M 270 1250 L 330 1000 L 750 1000 L 810 1250 Z" fill="#7A5232" stroke={INK} strokeWidth={8} />
    <ellipse cx={540} cy={1000} rx={210} ry={40} fill={WATER} stroke={INK} strokeWidth={7} />
    <g transform={`translate(0 ${lerp(200, 0, easeOut(clamp(since(f, 'sponge') / 12)))})`}>
      <Sponge x={540} y={1000} s={1.35} glow />
      <Toon x={760} feet={1700} t={t} s={1.5} pose="raise" face="happy" shadow={false} seed="v7" hair="short" kind="tunic" />
    </g>
    <Txt y={340} s={92} c={GOLD}>A SPONGE</Txt><Txt y={430} s={72}>ON A STICK</Txt>
  </g>
);
export const V8: S = ({ t }) => (   // "And that sponge?": the sponge alone in a spotlight, slowly turning, a big question mark
  <g>
    <Bg id="v8" a="#1A1420" b="#0A080E" />
    <path d="M 440 200 L 640 200 L 900 1150 L 180 1150 Z" fill="#FFE8B0" opacity={0.12} />
    <ellipse cx={540} cy={1140} rx={260} ry={40} fill="#FFE8B0" opacity={0.18} />
    <g transform={`rotate(${Math.sin(t * 0.08) * 8} 540 1100)`}><Sponge x={540} y={1100} s={2.1} glow /></g>
    <Txt x={830} y={560} s={260} c={GOLD} rot={10}>?</Txt>
  </g>
);
export const V9: S = ({ t }) => (   // "Most likely, it wasn't just yours.": the sponge passes down the bench from hand to hand, faces turning green
  <g>
    <Bg id="v9" a="#5A4030" b="#2A1A12" />
    <Arches y={1000} c="#7A5A44" />
    {[0, 1, 2, 3].map((i) => <Toon key={i} x={130 + i * 270} feet={1000} t={t} s={0.92} sit seed={`v9${i}`} pose={i === Math.min(3, Math.floor(t / 12)) ? 'raise' : 'lap'}
      face={i < Math.floor(t / 12) ? 'disgust' : i === Math.min(3, Math.floor(t / 12)) ? 'grin' : 'worried'} kind={i % 2 ? 'toga' : 'tunic'} hair={(['curly', 'bald', 'beard', 'short'] as const)[i]} look={[-1, -0.4]}
      hold={i === Math.min(3, Math.floor(t / 12)) ? <Sponge x={0} y={100} s={0.8} glow /> : undefined} />)}
    <Bench y={995} holes={[200, 470, 740, 1010]} t={t} />
    <Arrow x1={160} y1={440} x2={920} y2={440} t={t - 2} />
    <Txt y={430} s={84}>NOT JUST YOURS</Txt>
  </g>
);
export const V10: S = ({ t }) => <Host t={t} pose="disgust" id="h10" v={0} line="FOR REAL!" />;   // "That's for real!"
export const V11: S = ({ t }) => (   // "So who invented the toilet?": a golden throne-toilet under a spotlight, title
  <g>
    <Bg id="v11" a="#241A30" b="#0E0A12" />
    <path d="M 400 200 L 680 200 L 960 1200 L 120 1200 Z" fill="#FFE8B0" opacity={0.1} />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={540} y1={860} x2={540 + Math.cos(i / 16 * Math.PI * 2 + t * 0.01) * 900} y2={860 + Math.sin(i / 16 * Math.PI * 2 + t * 0.01) * 900} stroke={GOLD} strokeWidth={30} opacity={0.06} />)}
    <Toilet x={540} base={1160} s={1.05} t={t} gold />
    <Punch t={t - 2} lines={['WHO INVENTED', 'THE TOILET?']} y={250} size={112} color={GOLD} />
  </g>
);
export const V12: S = ({ t }) => (   // "a whole lotta people": a line-up of people from every era, Roman to modern
  <g>
    <Bg id="v12" a="#3A4A5A" b="#1A222A" />
    <Floor y={1120} c="#2A3038" />
    {([['toga', 'wreath', 'beard'], ['robe', 'hood', 'short'], ['dress', 'none', 'bun'], ['coat', 'tricorn', 'short'], ['coat', 'top', 'beard'], ['modern', 'cap', 'short']] as const).map(([k, h, hr], i) => (
      <Toon key={i} x={110 + i * 172} feet={1120 - (i % 2) * 40} t={t - i * 2} s={0.78} kind={k} hat={h} hair={hr} pose={i % 2 ? 'wave' : 'stand'} face={(['happy', 'grin', 'laugh', 'smug', 'happy', 'grin'] as const)[i]} seed={`v12${i}`} rim="#9AC8FF" />))}
    <Punch t={t - 2} lines={['A WHOLE LOTTA', 'PEOPLE']} y={230} size={104} color={GOLD} />
  </g>
);
export const V13: S = ({ t }) => (   // "every one of 'em had a nose": three faces close up holding their noses, stink rising
  <g>
    <Bg id="v13" a="#4A5A2A" b="#1A220E" />
    <Glow x={540} y={900} r={500} c={STINK} o={0.3} />
    {[0, 1, 2].map((i) => <Toon key={i} x={200 + i * 340} feet={1500 - (i === 1 ? 60 : 0)} t={t} s={1.55} pose="cover" face="disgust" kind="tunic" hair={(['curly', 'bald', 'bun'] as const)[i]} seed={`v13${i}`} shadow={false} rim="#C8E070" />)}
    <Stink x={540} y={680} t={t} n={5} s={1.4} />
    <Txt y={470} s={104} c="#C8E070">EVERY NOSE</Txt>
  </g>
);

// ---------------------------------------------------------------- Indus Valley
export const V14: S = ({ f }) => (   // "Way back, over four thousand years ago": a counter on desert dusk
  <g>
    <Bg id="v14" a="#E8A060" b="#6A3A2A" />
    <circle cx={540} cy={980} r={260} fill="#FFE0A0" opacity={0.8} />
    <path d="M -300 1050 Q 200 960 540 1040 T 1400 1000 L 1400 2000 L -300 2000 Z" fill="#8A5A3A" />
    <path d="M -300 1140 Q 300 1080 700 1140 T 1400 1110 L 1400 2000 L -300 2000 Z" fill="#5A3A26" />
    <Counter t={since(f, 'four')} from={0} to={4000} dur={22} y={560} sub="YEARS AGO" color="#FFF2C8" />
  </g>
);
export const V15: S = ({ t }) => (   // "in the Indus Valley": a planned brick city on a river at dusk, seen from a hill
  <g>
    <Bg id="v15" a="#F0B070" b="#B86A40" />
    <circle cx={820} cy={420} r={90} fill="#FFF0C0" />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, c) => { const x = 40 + c * 180 + (r % 2) * 40, y = 640 + r * 90, h = 70 + random(`h${r}${c}`) * 50; return (
      <g key={`${r}${c}`}><rect x={x} y={y - h} width={140} height={h} fill={r % 2 ? '#B8704A' : '#C8804E'} stroke="#5A321E" strokeWidth={4} /><rect x={x + 50} y={y - h + 20} width={30} height={24} fill="#3A2214" /></g>); }))}
    <path d="M -300 1120 Q 300 1060 600 1120 T 1400 1090 L 1400 1250 L -300 1250 Z" fill="#5A9AB0" />
    {[0, 1].map((i) => <Toon key={i} x={300 + i * 420} feet={1150} t={t} s={0.6} kind="robe" pose={i ? 'talk' : 'stand'} face="happy" hair={i ? 'bun' : 'short'} seed={`v15${i}`} />)}
    <Tag t={t - 4} x={540} y={420} text="INDUS VALLEY" s={60} />
  </g>
);
export const V16: S = ({ t }) => (   // "houses already had a toilet": a house cut open: a man sits on a brick toilet in a small room, proud
  <g>
    <Bg id="v16" a="#D8985A" b="#8A5232" />
    <Bricks x={60} y={380} w={960} h={780} c="#B8704A" />
    <rect x={140} y={460} width={800} height={620} fill="#E8C898" stroke="#5A321E" strokeWidth={10} />
    <Window x={700} y={540} w={160} h={160} c="#FFE8B0" />
    <rect x={330} y={890} width={360} height={190} fill={BRICK} stroke="#5A321E" strokeWidth={6} />
    <Toon x={420} feet={1080} t={t} s={1.05} sit pose="talk" face="smug" kind="robe" hair="short" seed="v16" />
    <Txt y={400} s={100} c={GOLD}>OWN TOILET!</Txt>
  </g>
);
export const V17: S = ({ t }) => (   // "hooked up to drains under the street": cross-section: street on top with a walker, covered drain underneath
  <g>
    <Bg id="v17" a="#E8A868" b="#B87040" />
    <Bricks x={-300} y={300} w={500} h={560} c="#C07A4A" /><Bricks x={880} y={300} w={500} h={560} c="#C07A4A" />
    <rect x={-300} y={860} width={1700} height={50} fill="#9A6A42" stroke={INK} strokeWidth={6} />
    <Toon x={lerp(300, 700, t / 90)} feet={860} t={t} s={0.95} pose="stand" face="happy" kind="robe" hair="bun" seed="v17" />
    <rect x={-300} y={910} width={1700} height={700} fill="#5A3A26" />
    <rect x={-300} y={980} width={1700} height={150} fill="#2A1A12" stroke="#8A5A3A" strokeWidth={10} />
    <rect x={-300} y={1040} width={1700} height={80} fill={WATER} opacity={0.75} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 190 + t * 9) % 1600) - 300} y={1070} width={70} height={6} rx={3} fill="#E8F8FF" opacity={0.7} />)}
    <path d="M 150 860 L 150 980" stroke="#8A5A3A" strokeWidth={30} />
    <Arrow x1={300} y1={1000} x2={800} y2={1000} t={t - 4} c="#E8F8FF" w={12} />
    <Tag t={t - 6} x={540} y={1260} text="DRAINS" c="#E8F8FF" />
    <Txt y={470} s={96}>UNDER THE STREET</Txt>
  </g>
);
export const V18: S = ({ t }) => <Host t={t} pose="thumbs" id="h18" v={1} line="FANCY!" />;   // "Fancy, right?"

// ---------------------------------------------------------------- the Romans
export const V19: S = ({ t }) => (   // "Then come the Romans.": soldiers march in under a red banner at sunset, ground-level
  <g>
    <Bg id="v19" a="#E0603A" b="#5A1A1A" />
    <circle cx={540} cy={820} r={240} fill="#FFC070" opacity={0.85} />
    <rect x={410} y={300} width={260} height={360} fill={RED} stroke="#5A0A10" strokeWidth={8} /><text x={540} y={500} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={84} fill={GOLD}>SPQR</text>
    <line x1={540} y1={260} x2={540} y2={1100} stroke="#3A2414" strokeWidth={14} />
    {[0, 1, 2, 3, 4].map((i) => <Toon key={i} x={-60 + i * 260 + (t * 3) % 260} feet={1140 + (i % 2) * 20} t={t} s={0.95} kind="tunic" hat="helmet" hair="short" face={i % 2 ? 'angry' : 'grin'} pose="stand" seed={`v19${i}`} rim="#FFC070" />)}
    <Floor y={1150} c="#3A1A12" />
    <Txt y={320} s={110} c={GOLD}>THE ROMANS</Txt>
  </g>
);
export const V20: S = ({ t }) => (   // "Big public toilets": the latrine building from outside, columns, sign LATRINA, people walking in
  <g>
    <Bg id="v20" a="#9AC0E0" b="#E8D8B8" />
    <path d="M 60 560 L 540 360 L 1020 560 Z" fill={MARBLE} stroke={INK} strokeWidth={8} />
    <rect x={60} y={560} width={960} height={70} fill={MARBLE_D} stroke={INK} strokeWidth={6} />
    <text x={540} y={612} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill={INK} letterSpacing={10}>LATRINA</text>
    {[120, 300, 780, 960].map((x) => <g key={x}><rect x={x - 30} y={630} width={60} height={480} fill={MARBLE} stroke={INK} strokeWidth={5} />{[0, 1, 2].map((k) => <line key={k} x1={x - 15 + k * 15} y1={640} x2={x - 15 + k * 15} y2={1100} stroke={MARBLE_D} strokeWidth={3} />)}</g>)}
    <rect x={380} y={680} width={320} height={430} fill="#2A1A12" />
    <Floor y={1110} c="#C8B898" />
    {[0, 1, 2].map((i) => <Toon key={i} x={lerp(-100 + i * 180, 420 + i * 60, clamp(t / 80))} feet={1150 + i * 10} t={t} s={0.7} kind={i % 2 ? 'toga' : 'tunic'} face="happy" pose="stand" hair={(['curly', 'bald', 'beard'] as const)[i]} seed={`v20${i}`} />)}
    <Txt y={370} s={96}>PUBLIC TOILETS</Txt>
  </g>
);
export const V21: S = ({ t }) => (   // "long stone benches full of holes": bird's-eye: an empty marble bench running diagonally, holes popping one by one
  <g>
    <Bg id="v21" a="#8A7A68" b="#4A4034" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-300} y1={i * 180} x2={1400} y2={i * 180 - 400} stroke="#00000020" strokeWidth={4} />)}
    <g transform="rotate(-28 540 760)">
      <rect x={-200} y={640} width={1500} height={220} fill={MARBLE} stroke={INK} strokeWidth={8} />
      <rect x={-200} y={860} width={1500} height={60} fill={WATER} opacity={0.8} />
      {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${-60 + i * 200} 740) scale(${popIn(t - i * 4, 5)})`}><ellipse rx={56} ry={40} fill="#140E0C" /><rect x={-16} y={30} width={32} height={60} fill="#140E0C" /></g>)}
    </g>
    <Txt y={430} s={96}>FULL OF HOLES</Txt>
  </g>
);
export const V22: S = ({ t }) => (   // "water runnin' underneath": section under the bench: a rushing channel, arrows
  <g>
    <Bg id="v22" a="#3A3A44" b="#1A1A22" />
    <rect x={-300} y={420} width={1700} height={60} fill={MARBLE} stroke={INK} strokeWidth={6} />
    {[200, 540, 880].map((x) => <g key={x}><ellipse cx={x} cy={430} rx={60} ry={14} fill="#140E0C" /><rect x={x - 30} y={480} width={60} height={300} fill="#140E0C" opacity={0.5} /></g>)}
    <Stone x={-300} y={480} w={1700} h={300} c="#5A5660" />
    <rect x={-300} y={780} width={1700} height={330} fill="#24323A" />
    <rect x={-300} y={830} width={1700} height={260} fill={WATER} opacity={0.85} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${((i * 140 + t * 14) % 1700) - 300} ${850 + (i % 5) * 50} q 30 -14 60 0 t 60 0`} stroke="#E8F8FF" strokeWidth={6} fill="none" opacity={0.8} />)}
    <Arrow x1={180} y1={960} x2={900} y2={960} t={t - 2} c="#FFF" w={20} />
    <Txt y={370} s={92}>WATER UNDERNEATH</Txt>
  </g>
);
export const V23: S = ({ t }) => (   // "Folks sat there and chatted": three on the bench, talking, speech bubbles
  <g>
    <Bg id="v23" a="#6A4A36" b="#2A1A12" />
    <Arches y={1000} c="#7A5A44" n={3} w={320} />
    <ToonRow n={3} x0={170} dx={340} feet={1000} t={t} s={1.0} sit seed="v23" rim="#FFC870" faces={['talk', 'laugh', 'talk']} poses={['talk', 'lap', 'talk']} hats={['none']} />
    <Bench y={995} holes={[230, 570, 910]} t={t} />
    <Speech t={t - 2} x={250} y={420} text="HOW'S THE WIFE?" s={36} />
    <Speech t={t - 10} x={800} y={340} text="HA HA HA!" s={40} flip />
  </g>
);
export const V24: S = ({ t }) => (   // "made deals": two men on the bench shake hands, a coin pile between them
  <g>
    <Bg id="v24" a="#4A3A2A" b="#1A120C" />
    <Glow x={540} y={760} r={340} c={GOLD} o={0.3} />
    <Toon x={290} feet={1000} t={t} s={1.2} sit pose="hold" face="grin" kind="toga" hair="beard" seed="v24a" look={[1, 0]} />
    <Toon x={810} feet={1000} t={t} s={1.2} sit pose="hold" face="grin" kind="toga" hair="curly" flip seed="v24b" look={[1, 0]} />
    <circle cx={540} cy={830} r={34} fill={INKB} />
    <Bench y={995} holes={[340, 760]} t={t} />
    {[0, 1, 2, 3].map((i) => <Coin key={i} x={480 + i * 40} y={980 - (i % 2) * 14} s={0.5} spin={t * 0.2 + i} />)}
    <Txt y={470} s={120} c={GOLD}>DEAL!</Txt>
  </g>
);
export const V25: S = ({ t }) => (   // "gossiped": close: one whispers into the other's ear, the listener's eyes go wide
  <g>
    <Bg id="v25" a="#3A2A3A" b="#140E14" />
    <Toon x={360} feet={1550} t={t} s={1.9} pose="cover" face="grin" kind="toga" hair="bald" seed="v25a" shadow={false} look={[1, 0]} />
    <Toon x={760} feet={1560} t={t} s={1.9} pose="stand" face={t > 14 ? 'shock' : 'neutral'} kind="tunic" hair="curly" flip seed="v25b" shadow={false} look={[1, 0]} />
    {t > 14 ? <Txt x={900} y={440} s={110} c={GOLD}>!!</Txt> : null}
    <Txt y={400} s={96}>PSST...</Txt>
  </g>
);
export const V26: S = ({ t }) => (   // "Like a group chat, but with your pants down": a phone screen, a group chat of men on the bench
  <g>
    <Bg id="v26" a="#2A3A5A" b="#0E1424" />
    <rect x={190} y={280} width={700} height={920} rx={60} fill="#14161C" stroke={INK} strokeWidth={10} />
    <rect x={220} y={330} width={640} height={820} rx={30} fill="#E8ECF2" />
    <rect x={220} y={330} width={640} height={110} rx={30} fill="#2A6AD8" /><text x={540} y={400} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#FFF">LATRINA BOYS (20)</text>
    {[['GOT THE SPONGE?', 0], ['NO U', 1], ['DINNER AT MINE', 0], ['HA HA', 1]].map(([m, side], i) => (t > i * 8 ? (
      <g key={i} transform={`translate(0 ${480 + i * 150})`}>
        <circle cx={side ? 800 : 280} cy={30} r={36} fill={INKB} /><circle cx={(side ? 800 : 280) - 10} cy={24} r={7} fill="#FFF" /><circle cx={(side ? 800 : 280) + 10} cy={24} r={7} fill="#FFF" />
        <rect x={side ? 420 : 330} y={0} width={340} height={70} rx={30} fill={side ? '#2A6AD8' : '#FFF'} stroke="#C8CCD4" strokeWidth={2} />
        <text x={side ? 590 : 500} y={46} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={28} fill={side ? '#FFF' : INK}>{m}</text>
      </g>) : null))}
    <Tag t={t - 26} x={540} y={1100} text="PANTS DOWN" c={RED} />
  </g>
);

// ---------------------------------------------------------------- the Middle Ages
export const V27: S = ({ t }) => (   // "Then Rome falls": a column topples, people run
  <g>
    <Bg id="v27" a="#5A3A3A" b="#1A0E0E" />
    <Glow x={540} y={900} r={500} c="#FF7040" o={0.3} />
    <g transform={`rotate(${lerp(0, 70, easeOut(clamp(t / 30)))} 700 1100)`}><rect x={640} y={380} width={120} height={720} fill={MARBLE} stroke={INK} strokeWidth={6} /><rect x={610} y={350} width={180} height={40} fill={MARBLE} stroke={INK} strokeWidth={6} /></g>
    <rect x={160} y={500} width={120} height={600} fill={MARBLE} stroke={INK} strokeWidth={6} /><path d="M 160 500 L 200 470 L 240 520 L 280 480 L 280 500 Z" fill="#5A3A3A" />
    {[0, 1].map((i) => <Toon key={i} x={300 + i * 200 - t * 3} feet={1150} t={t} s={0.85} pose="shock" face="scared" kind="toga" hair={i ? 'curly' : 'bald'} seed={`v27${i}`} flip rim="#FF9060" />)}
    <Floor y={1150} c="#2A1410" />
    <Txt y={400} s={110} c={GOLD}>ROME FALLS</Txt>
  </g>
);
export const V28: S = ({ t }) => (   // "and so do the toilets": the marble bench cracks in two and sags, water stops
  <g>
    <Bg id="v28" a="#4A4048" b="#1A161C" />
    {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * lerp(0, 10, easeOut(clamp((t - 6) / 12)))} ${540 + d * 20} 900)`}>
      <rect x={d < 0 ? 20 : 560} y={800} width={500} height={40} fill={MARBLE} stroke={INK} strokeWidth={6} />
      <rect x={d < 0 ? 20 : 560} y={840} width={500} height={220} fill={MARBLE_D} stroke={INK} strokeWidth={6} />
      <ellipse cx={d < 0 ? 270 : 810} cy={812} rx={50} ry={10} fill="#140E0C" />
    </g>)}
    {t > 6 ? <path d="M 540 790 L 520 860 L 560 920 L 530 1060" stroke={INK} strokeWidth={10} fill="none" /> : null}
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={500 + i * 16} cy={1060 + ((t * 5 + i * 30) % 120)} r={10} fill={MARBLE_D} />)}
    <Txt y={490} s={92}>SO DO THE TOILETS</Txt>
  </g>
);
export const V29: S = ({ f }) => (   // "For about a thousand years": a counter in the dark
  <g>
    <Bg id="v29" a="#1E1A2A" b="#0A080E" />
    <Stars t={f} n={40} y1={1100} seed="v29" />
    <Counter t={since(f, 'thousand', 1)} from={0} to={1000} dur={20} y={760} sub="YEARS" color="#C9A2FF" />
  </g>
);
export const V30: S = ({ t }) => (   // "the pot under the bed": a night bedroom, a man asleep, the chamber pot glowing under the bed
  <g>
    <Bg id="v30" a="#1E2440" b="#0C0E1A" />
    <Window x={700} y={340} w={220} h={260} c="#2A3460" /><Moon x={810} y={430} r={50} />
    <rect x={60} y={760} width={960} height={140} rx={16} fill="#5A3A2A" stroke={INK} strokeWidth={8} />
    <rect x={60} y={600} width={70} height={460} fill="#5A3A2A" stroke={INK} strokeWidth={8} />
    <rect x={950} y={680} width={70} height={380} fill="#5A3A2A" stroke={INK} strokeWidth={8} />
    <Toon x={300} feet={770} t={t} s={0.8} sit pose="lap" face="sleep" kind="robe" hair="bald" hat="hood" seed="v30" shadow={false} />
    <path d="M 160 760 Q 560 650 960 740 L 960 800 L 160 800 Z" fill="#8A6A9A" stroke={INK} strokeWidth={6} />
    <Glow x={560} y={1020} r={200} c={GOLD} o={0.45} />
    <Pot x={560} y={1080} s={0.85} full t={t} />
    <Floor y={1100} c="#2A2018" />
    <Txt y={410} s={92} c={GOLD}>POT UNDER</Txt><Txt y={440} s={92} c={GOLD}>THE BED</Txt>
  </g>
);
export const V31: S = ({ t }) => (   // "And in the mornin'?": dawn window, he wakes and lifts the pot, wrinkling his nose
  <g>
    <Bg id="v31" a="#F0B080" b="#8A5A4A" />
    <Window x={120} y={340} w={300} h={360} c="#FFE8B0" />
    <Glow x={270} y={520} r={300} c="#FFE0A0" o={0.4} />
    <Toon x={600} feet={1150} t={t} s={1.35} pose="hold" face="disgust" kind="robe" hair="spiky" seed="v31" hold={<Pot x={30} y={70} s={0.55} full t={t} />} rim="#FFE0A0" />
    <Floor y={1150} c="#5A3A2A" />
    <Txt y={370} s={96}>MORNIN'</Txt>
  </g>
);
export const V32: S = ({ t }) => (   // "Out the window": the house front, he tips the pot out of the upper window, an arc of slop
  <g>
    <Bg id="v32" a="#A8C8E0" b="#E8D8C0" />
    <rect x={160} y={280} width={760} height={1000} fill="#E8D8B8" stroke={INK} strokeWidth={8} />
    {[[160, 280, 920, 280], [160, 600, 920, 600], [160, 280, 160, 1280], [920, 280, 920, 1280], [160, 280, 540, 600], [920, 280, 540, 600]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#5A3A22" strokeWidth={22} />)}
    <rect x={390} y={360} width={300} height={230} fill="#2A1A12" stroke="#5A3A22" strokeWidth={12} />
    <Toon x={500} feet={760} t={t} s={0.75} pose="hold" face="grin" kind="robe" hair="spiky" seed="v32" shadow={false} hold={<Pot x={40} y={0} s={0.45} rot={lerp(0, 120, clamp(t / 10))} full t={t} />} />
    <rect x={380} y={580} width={320} height={30} fill="#5A3A22" />
    {t > 8 ? <path d={`M 640 520 Q 900 ${560 + (t - 8) * 4} 980 ${lerp(560, 1250, clamp((t - 8) / 16))}`} stroke="#6A4A1A" strokeWidth={34} fill="none" strokeLinecap="round" /> : null}
    <Txt y={310} s={92}>OUT THE WINDOW!</Txt>
  </g>
);
export const V33: S = ({ t }) => (   // "straight into the street": street level, the splash lands in the mud, people jump back
  <g>
    <Bg id="v33" a="#7A8AA0" b="#4A4A50" />
    <path d="M -300 380 L 280 380 L 300 1150 L -300 1150 Z" fill="#8A7A64" /><path d="M 1380 380 L 800 380 L 780 1150 L 1380 1150 Z" fill="#7A6A56" />
    {[0, 1].map((i) => <Window key={i} x={i ? 860 : 60} y={460} w={140} h={160} c="#FFD890" />)}
    <Floor y={1100} c="#4A3A26" />
    <ellipse cx={540} cy={1110} rx={lerp(20, 260, easeOut(clamp(t / 10)))} ry={40} fill="#5A3A14" />
    {Array.from({ length: 10 }, (_, i) => { const a = Math.PI + (i / 9) * Math.PI, k = easeOut(clamp(t / 14)); return <circle key={i} cx={540 + Math.cos(a) * 280 * k} cy={1100 + Math.sin(a) * 260 * k + k * k * 120} r={14} fill="#6A4A1A" />; })}
    <Toon x={210} feet={1140} t={t} s={1.0} pose="shock" face="scared" kind="tunic" hair="curly" seed="v33a" />
    <Toon x={880} feet={1140} t={t} s={1.0} pose="cover" face="disgust" kind="dress" hair="bun" hat="hood" seed="v33b" flip />
    <Burst t={t - 2} text="SPLAT!" y={560} size={100} color="#8A6A2A" />
  </g>
);
export const V34: S = ({ t }) => (   // "You better watch your head, buddy!": worm's-eye up at the window, a man below looks up in horror
  <g>
    <Bg id="v34" a="#B8D0E8" b="#7A90A8" />
    <path d="M 100 -100 L 300 1000 L 780 1000 L 980 -100 Z" fill="#E8D8B8" stroke={INK} strokeWidth={8} />
    <path d="M 420 160 L 660 160 L 640 360 L 440 360 Z" fill="#2A1A12" stroke="#5A3A22" strokeWidth={12} />
    <ellipse cx={540} cy={lerp(360, 900, clamp(t / 18))} rx={70} ry={60} fill="#6A4A1A" />
    <Toon x={560} feet={1600} t={t} s={2.0} pose="shock" face="scared" kind="tunic" hair="short" hat="cap" look={[0, -1]} seed="v34" shadow={false} />
    <Burst t={t - 6} text="WATCH OUT!" y={560} size={90} color={RED} />
  </g>
);
export const V35: S = ({ t }) => (   // "In castles": a castle tower at dusk over its moat, flags
  <g>
    <Bg id="v35" a="#4A3A6A" b="#E08A5A" />
    <Moon x={830} y={360} r={60} />
    <rect x={260} y={380} width={560} height={760} fill="#4A4652" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={260 + i * 86} y={340} width={50} height={50} fill="#4A4652" />)}
    <Stone x={260} y={400} w={560} h={740} c="#4A4652" />
    {[400, 640].map((x) => <path key={x} d={`M ${x} 640 L ${x} 560 Q ${x + 30} 520 ${x + 60} 560 L ${x + 60} 640 Z`} fill="#FFD890" />)}
    <line x1={540} y1={340} x2={540} y2={200} stroke="#2A2830" strokeWidth={8} /><path d={`M 540 200 L ${640 + Math.sin(t * 0.3) * 10} 225 L 540 250 Z`} fill={RED} />
    <rect x={-300} y={1140} width={1700} height={200} fill="#4A5A2A" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${((i * 160 + t * 3) % 1600) - 300} ${1170 + (i % 3) * 30} q 30 -10 60 0`} stroke="#8A9A4A" strokeWidth={6} fill="none" />)}
    <Txt y={330} s={110} c={GOLD}>CASTLES</Txt>
  </g>
);
export const V36: S = ({ t }) => (   // "a hole in the wall hangin' over the moat": close on the garderobe box jutting from the wall, chute to the green moat
  <g>
    <Bg id="v36" a="#6A6A80" b="#3A3A4A" />
    <Stone x={-300} y={-300} w={760} h={1700} c="#5A5662" />
    <path d="M 460 420 L 780 420 L 780 680 L 700 760 L 540 760 L 460 680 Z" fill="#6A6672" stroke={INK} strokeWidth={8} />
    <rect x={540} y={480} width={160} height={140} fill="#2A2228" /><Toon x={600} feet={640} t={t} s={0.42} sit face="smug" pose="lap" kind="robe" hat="hood" hair="short" seed="v36" shadow={false} />
    <path d="M 590 760 L 650 760 L 650 1120 L 590 1120 Z" fill="#2A2228" opacity={0.7} />
    {t > 10 ? <circle cx={620} cy={lerp(780, 1120, clamp((t - 10) / 14))} r={18} fill="#5A3A14" /> : null}
    <rect x={-300} y={1120} width={1700} height={300} fill="#5A6A2A" />
    <Stink x={620} y={1120} t={t} n={4} />
    <Arrow x1={950} y1={480} x2={790} y2={560} t={t - 4} />
    <Tag t={t - 6} x={860} y={420} text="TOILET" s={44} />
    <Txt y={370} s={88}>OVER THE MOAT</Txt>
  </g>
);
export const V37: S = ({ t }) => (   // "Wanna attack that castle?": soldiers with a ladder at the moat's edge, eager
  <g>
    <Bg id="v37" a="#5A4A70" b="#2A2234" />
    <Stone x={600} y={-100} w={800} h={1060} c="#4A4652" />
    <rect x={-300} y={960} width={1700} height={140} fill="#4A5A2A" />
    <Floor y={1100} c="#3A3020" />
    <g transform="rotate(-24 300 1100)"><rect x={280} y={500} width={18} height={620} fill="#7A5232" /><rect x={380} y={500} width={18} height={620} fill="#7A5232" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={280} y={520 + i * 72} width={118} height={12} fill="#7A5232" />)}</g>
    {[0, 1, 2].map((i) => <Toon key={i} x={80 + i * 170} feet={1150} t={t} s={0.82} kind="tunic" hat="helmet" hair="short" pose={i === 0 ? 'point' : 'stand'} face="grin" seed={`v37${i}`} rim="#C9A2FF" />)}
    <Txt y={370} s={92}>ATTACK?</Txt>
  </g>
);
export const V38: S = ({ t }) => (   // "Good luck swimmin' in that.": a soldier waist-deep in the brown-green moat, flies around
  <g>
    <Bg id="v38" a="#5A6A3A" b="#2A3018" />
    <Toon x={540} feet={1400} t={t} s={1.6} pose="shock" face="disgust" kind="tunic" hat="helmet" hair="short" seed="v38" shadow={false} />
    <rect x={-300} y={980} width={1700} height={600} fill="#5A5A1E" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 140 + t * 4) % 1500) - 200} ${1000 + (i % 4) * 40} q 30 -12 60 0`} stroke="#8A8A3A" strokeWidth={6} fill="none" />)}
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={540 + Math.cos(t * 0.3 + i) * (200 + i * 20)} cy={520 + Math.sin(t * 0.4 + i * 2) * 120} r={8} fill={INKB} />)}
    <Stink x={540} y={980} t={t} n={5} s={1.2} />
    <Txt y={370} s={92} c="#C8E070">GOOD LUCK!</Txt>
  </g>
);
export const V39: S = ({ t }) => (   // "they hung their clothes right next to it": inside the stone garderobe: robes on pegs beside the seat
  <g>
    <Bg id="v39" a="#4A4452" b="#1E1A22" />
    <Stone x={-300} y={-300} w={1700} h={1500} c="#4E4A56" />
    <rect x={560} y={860} width={440} height={240} fill="#6A6672" stroke={INK} strokeWidth={8} /><ellipse cx={780} cy={870} rx={80} ry={16} fill="#140E0C" />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${140 + i * 150} 420) rotate(${Math.sin(t * 0.08 + i) * 3})`}><circle r={12} fill="#3A2A1A" /><path d="M -60 10 L 60 10 L 80 420 L -80 420 Z" fill={(['#8A2A3A', '#2A4A7A', '#5A7A2A'] as const)[i]} stroke={INK} strokeWidth={6} /></g>)}
    <Stink x={780} y={850} t={t} n={3} />
    <Arrow x1={700} y1={700} x2={480} y2={640} t={t - 6} />
    <Txt y={370} s={92}>CLOTHES HERE</Txt>
  </g>
);
export const V40: S = ({ t }) => (   // "the stink kept the moths away": moths fly toward the robes, hit the green stink and turn back
  <g>
    <Bg id="v40" a="#2A2A3A" b="#0E0E16" />
    <Glow x={540} y={760} r={420} c={STINK} o={0.35} />
    <path d="M 400 520 L 680 520 L 720 1100 L 360 1100 Z" fill="#2A4A7A" stroke={INK} strokeWidth={6} />
    <Stink x={540} y={1000} t={t} n={5} s={1.6} />
    {Array.from({ length: 6 }, (_, i) => { const k = (t * 0.03 + i / 6) % 1, d = i % 2 ? 1 : -1, x = 540 + d * (500 - Math.sin(k * Math.PI) * 260), y = 400 + i * 110; return (
      <g key={i} transform={`translate(${x} ${y}) scale(${d * (k < 0.5 ? -1 : 1)} 1)`}><ellipse cx={-14} cy={0} rx={22} ry={14 + Math.sin(t * 1.2 + i) * 6} fill="#C8B8A0" /><ellipse cx={14} cy={0} rx={22} ry={14 + Math.sin(t * 1.2 + i) * 6} fill="#C8B8A0" /><ellipse rx={6} ry={16} fill="#5A4A3A" /></g>); })}
    <Txt y={390} s={92} c="#C8E070">NO MOTHS!</Txt>
  </g>
);
export const V41: S = ({ f }) => (   // "the word wardrobe": GARDEROBE turns into WARDROBE
  <g>
    <Bg id="v41" a="#3A2A44" b="#140E18" />
    <g transform={`translate(540 560) scale(${popIn(since(f, 'word', 0) + 4, 6)})`}><rect x={-380} y={-100} width={760} height={170} rx={18} fill="#F2EADA" stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill={INK}>GARDEROBE</text></g>
    <Arrow x1={540} y1={680} x2={540} y2={790} t={since(f, 'wardrobe') + 2} />
    <g transform={`translate(540 920) scale(${popIn(since(f, 'wardrobe'), 6)}) rotate(-3)`}><rect x={-380} y={-100} width={760} height={170} rx={18} fill={GOLD} stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill={INK}>WARDROBE</text></g>
  </g>
);

// ---------------------------------------------------------------- the flush
export const V42: S = ({ t }) => (   // "Then in 1596": a big year over Tudor beams
  <g>
    <Bg id="v42" a="#2A1E14" b="#100A06" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-300 + i * 340} y={-300} width={40} height={2600} fill="#4A3020" />)}
    <Glow x={540} y={760} r={500} c={GOLD} o={0.3} />
    <BigNumber t={t} text="1596" y={800} />
  </g>
);
export const V43: S = ({ t }) => (   // "an English poet, the Queen's godson": a poet with a quill, the Queen with her crown behind, proud
  <g>
    <Bg id="v43" a="#5A2A3A" b="#1E0E14" />
    <path d="M -300 1150 L 1400 1150 L 1400 2000 L -300 2000 Z" fill="#3A1A20" />
    <rect x={100} y={300} width={880} height={50} fill={GOLD} opacity={0.5} />
    <Toon x={760} feet={1150} t={t} s={1.2} kind="dress" hat="crown" hair="bun" pose="point" face="happy" seed="v43q" flip rim="#FFD890" />
    <Toon x={330} feet={1150} t={t} s={1.15} kind="coat" hair="short" pose="hold" face="smug" seed="v43p" rim="#FFD890" hold={<g><path d="M 0 0 Q 40 -80 20 -170 Q 0 -90 -10 0 Z" fill="#F2EEE4" stroke={INK} strokeWidth={4} /></g>} />
    <Tag t={t - 2} x={330} y={480} text="POET" />
    <Tag t={t - 14} x={760} y={420} text="QUEEN" c="#C9A2FF" />
  </g>
);
export const V44: S = ({ t }) => (   // "builds the first flushin' toilet": he hammers the wooden flush toilet together, sparks
  <g>
    <Bg id="v44" a="#4A3426" b="#1A100A" />
    <Glow x={540} y={700} r={460} c="#FFC870" o={0.3} />
    <Ajax x={420} base={1150} s={0.95} t={t} />
    <Toon x={850} feet={1150} t={t} s={0.95} kind="coat" hair="short" pose="raise" face="grin" seed="v44" flip hold={<g transform={`rotate(${Math.sin(t * 0.8) * 30})`}><rect x={-8} y={-120} width={16} height={120} fill="#7A5232" /><rect x={-40} y={-150} width={80} height={36} fill="#5A5A60" /></g>} />
    {Math.sin(t * 0.8) > 0.8 ? <Burst t={6} text="BANG" x={640} y={560} size={50} color={GOLD} /> : null}
    <Floor y={1150} c="#2A1A10" />
    <Txt y={370} s={88} c={GOLD}>FIRST FLUSH</Txt>
  </g>
);
export const V45: S = ({ t }) => (   // "A water tank, a valve": the toilet diagram with labels
  <g>
    <Bg id="v45" a="#1A2A3A" b="#0A1018" />
    {Array.from({ length: 20 }, (_, i) => <line key={i} x1={i * 60} y1={0} x2={i * 60} y2={1920} stroke="#FFF" opacity={0.05} />)}
    <Ajax x={540} base={1160} s={1.05} t={t} glow />
    <Tag t={t} x={300} y={420} text="TANK" c="#9AD0FF" />
    <Arrow x1={380} y1={450} x2={430} y2={520} t={t} c="#9AD0FF" w={12} />
    <Tag t={t - 12} x={820} y={1000} text="VALVE" />
  </g>
);
export const V46: S = ({ t }) => (   // "whoosh!": water bursting down through the toilet, spray, the burst word
  <g>
    <Bg id="v46" a="#2A6A9A" b="#0E2A44" />
    <Ajax x={540} base={1160} s={1.05} t={t} flush={clamp(t / 20)} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={540 + Math.cos(i) * (80 + t * 8)} cy={960 + Math.sin(i * 2) * 60 - t * 4} r={10} fill="#E8F8FF" opacity={1 - clamp(t / 30)} />)}
    <Burst t={t} text="WHOOSH!" y={420} size={110} color="#2A9AD8" />
  </g>
);
export const V47: S = ({ t }) => (   // "He even put one in for the Queen.": the Queen sits on a gilded flush toilet, delighted
  <g>
    <Bg id="v47" a="#6A2A4A" b="#2A0E1A" />
    <Glow x={540} y={760} r={500} c={GOLD} o={0.35} />
    {[160, 920].map((x) => <rect key={x} x={x - 40} y={300} width={80} height={850} fill="#8A3A5A" />)}
    <ChainLoo x={540} base={1150} s={1.05} t={t} gold />
    <Toon x={500} feet={1100} t={t} s={1.0} sit kind="dress" hat="crown" hair="bun" pose="wave" face="laugh" seed="v47" />
    <Floor y={1150} c="#3A1020" />
    <Txt y={360} s={92} c={GOLD}>THE QUEEN'S</Txt>
  </g>
);
export const V48: S = ({ f, t }) => (   // "what everybody else said? Nah.": a crowd with crossed arms shaking their heads
  <g>
    <Bg id="v48" a="#4A4A5A" b="#1A1A24" />
    {Array.from({ length: 5 }, (_, i) => <Toon key={i} x={60 + i * 240} feet={1180 - (i % 2) * 50} t={t} s={0.95} kind={(['coat', 'dress', 'robe', 'coat', 'dress'] as const)[i]} hat={(['brim', 'none', 'hood', 'top', 'none'] as const)[i]} hair={(['short', 'bun', 'beard', 'short', 'long'] as const)[i]}
      pose="cross" face={i % 2 ? 'angry' : 'smug'} seed={`v48${i}`} look={[Math.sin(t * 0.5 + i), 0]} />)}
    <Floor y={1180} c="#14141C" />
    <Burst t={since(f, 'Nah')} text="NAH." y={420} size={130} color={RED} />
  </g>
);
export const V49: S = ({ t }) => (   // "Too complicated.": a man scratching his head at a tangle of pipes, question marks
  <g>
    <Bg id="v49" a="#3A4A44" b="#141C18" />
    <path d="M 300 300 C 600 200 900 500 600 600 S 200 800 500 900 S 900 1000 800 700 S 400 400 300 600" stroke="#8A8A90" strokeWidth={34} fill="none" />
    <path d="M 300 300 C 600 200 900 500 600 600 S 200 800 500 900 S 900 1000 800 700 S 400 400 300 600" stroke="#B8B8C0" strokeWidth={10} fill="none" />
    <Toon x={300} feet={1160} t={t} s={1.05} kind="coat" hair="spiky" pose="shrug" face="worried" seed="v49" look={[1, -1]} />
    {[0, 1, 2].map((i) => <Txt key={i} x={500 + i * 160} y={460 + Math.sin(t * 0.2 + i) * 20} s={100 + i * 20} c={GOLD}>?</Txt>)}
    <Floor y={1160} c="#141C18" />
    <Txt y={350} s={80}>TOO COMPLICATED</Txt>
  </g>
);

// ---------------------------------------------------------------- the S-bend
export const V50: S = ({ t }) => <Host t={t} pose="think" id="h50" v={2} line="THE SMELL." c="#C8E070" />;   // "Real problem was the smell."
export const V51: S = ({ t }) => (   // "The pipe went straight down to the sewer": a house cut-away, a straight pipe from the toilet down into a sewer
  <g>
    <Bg id="v51" a="#E8D8C0" b="#C8B8A0" />
    <rect x={120} y={320} width={840} height={560} fill="#F2E8D8" stroke={INK} strokeWidth={8} />
    <ChainLoo x={540} base={860} s={0.6} t={t} />
    <rect x={-300} y={880} width={1700} height={700} fill="#6A5038" />
    <rect x={518} y={860} width={44} height={lerp(0, 220, clamp(t / 12))} fill="#B8B0A0" stroke={INK} strokeWidth={4} />
    <rect x={-300} y={1080} width={1700} height={100} fill="#2A2018" />
    <rect x={-300} y={1120} width={1700} height={50} fill="#5A4A1A" />
    <Arrow x1={620} y1={880} x2={620} y2={1050} t={t - 4} c={GOLD} w={14} />
    <Tag t={t - 8} x={800} y={1140} text="SEWER" c="#C8B080" />
  </g>
);
export const V52: S = ({ t }) => (   // "the stink came right back up into the house": green stink rising up the pipe into the room, the family gags
  <g>
    <Bg id="v52" a="#B8C890" b="#7A8A5A" />
    <rect x={60} y={300} width={960} height={820} fill="#D8DCC0" stroke={INK} strokeWidth={8} />
    <Glow x={540} y={800} r={500} c={STINK} o={0.45} />
    <ChainLoo x={760} base={1100} s={0.55} t={t} />
    <Stink x={760} y={900} t={t} n={4} s={1.4} />
    <Toon x={240} feet={1110} t={t} s={0.95} pose="cover" face="disgust" kind="dress" hair="bun" seed="v52a" rim="#C8E070" />
    <Toon x={470} feet={1110} t={t} s={0.75} pose="shock" face="scared" kind="tunic" hair="curly" seed="v52b" rim="#C8E070" />
    <Floor y={1120} c="#4A5030" />
    <Txt y={360} s={92} c="#E8FF90">IT CAME BACK!</Txt>
  </g>
);
export const V53: S = ({ t }) => (   // "In 1775": year card over a clockface
  <g>
    <Bg id="v53" a="#1A2A3A" b="#0A1018" />
    <g transform="translate(540 760)"><circle r={360} fill="#E8DCC0" opacity={0.15} stroke={GOLD} strokeWidth={8} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-320} x2={0} y2={-280} stroke={GOLD} strokeWidth={10} transform={`rotate(${i * 30})`} opacity={0.6} />)}
      <line x1={0} y1={0} x2={0} y2={-240} stroke={GOLD} strokeWidth={12} transform={`rotate(${t * 6})`} opacity={0.6} /></g>
    <BigNumber t={t} text="1775" y={840} />
  </g>
);
export const V54: S = ({ t }) => (   // "a Scottish watchmaker": a watchmaker at his bench with a loupe and gears
  <g>
    <Bg id="v54" a="#3A3426" b="#14100A" />
    <Glow x={600} y={720} r={340} c="#FFC870" o={0.4} />
    <Toon x={420} feet={1160} t={t} s={1.15} kind="worker" hat="cap" hair="beard" pose="hold" face="smug" seed="v54" look={[1, 0.5]} hold={<g><circle r={36} fill="#9AD0FF" opacity={0.6} stroke={INK} strokeWidth={6} /></g>} />
    <rect x={-300} y={980} width={1700} height={40} fill="#6A4428" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${720 + i * 100} ${930 - (i % 2) * 30}) rotate(${t * (i % 2 ? -3 : 3)})`}><circle r={40 - i * 6} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray="10 8" /><circle r={10} fill={GOLD} /></g>)}
    <Floor y={1160} c="#14100A" />
    <Tag t={t - 2} x={540} y={420} text="WATCHMAKER" />
  </g>
);
export const V55: S = ({ t }) => (   // "bends the pipe": two black hands bend a straight pipe into an S
  <g>
    <Bg id="v55" a="#2A3A4A" b="#0E141C" />
    {(() => { const k = easeOut(clamp(t / 16)); const d = `M ${lerp(540, 300, k)} 380 L ${lerp(540, 300, k)} ${lerp(700, 760, k)} Q ${lerp(540, 300, k)} ${lerp(800, 960, k)} ${lerp(540, 440, k)} ${lerp(820, 960, k)} Q ${lerp(540, 580, k)} ${lerp(840, 960, k)} ${lerp(540, 580, k)} ${lerp(900, 820, k)} Q ${lerp(540, 580, k)} ${lerp(960, 700, k)} ${lerp(540, 740, k)} ${lerp(1000, 720, k)} L ${lerp(540, 740, k)} 1140`;
      return <g><path d={d} stroke="#D8D0C0" strokeWidth={90} fill="none" strokeLinejoin="round" /><path d={d} stroke="#F2EEE4" strokeWidth={30} fill="none" opacity={0.5} strokeLinejoin="round" /></g>; })()}
    <Toon x={180} feet={1300} t={t} s={1.2} pose="talk" face="grin" kind="worker" hat="cap" hair="beard" seed="v55" shadow={false} />
    <Txt y={370} s={110} c={GOLD}>BEND IT!</Txt>
  </g>
);
export const V56: S = ({ t }) => <Host t={t} pose="point" id="h56" v={3} line="THAT'S IT!" />;   // "That's it!"
export const V57: S = ({ t }) => (   // "A little water stays in the bend and blocks the smell.": the S-bend in section, water in the U, stink blocked
  <g>
    <Bg id="v57" a="#1A2028" b="#0A0C10" />
    <SBend t={t} x={520} y={800} s={0.95} water={clamp(t / 16)} />
    <Tag t={t - 6} x={330} y={1130} text="WATER" c="#9AD0FF" />
    <Txt y={370} s={88} c="#9AD0FF">BLOCKS THE SMELL</Txt>
  </g>
);
export const V58: S = ({ t }) => (   // "That bend is still in your bathroom right now.": a modern bathroom, the bend under the sink glowing, a guy brushing his teeth
  <g>
    <Bg id="v58" a="#D8E8F0" b="#9AB0C0" />
    {Array.from({ length: 12 }, (_, r) => <line key={r} x1={-300} y1={300 + r * 80} x2={1400} y2={300 + r * 80} stroke="#B8CCD8" strokeWidth={3} />)}
    <rect x={540} y={360} width={360} height={260} rx={20} fill="#C8E0F0" stroke={INK} strokeWidth={6} />
    <rect x={500} y={700} width={440} height={60} rx={14} fill="#F2F4F6" stroke={INK} strokeWidth={6} />
    <Glow x={720} y={900} r={160} c={GOLD} o={0.6} />
    <path d="M 720 760 L 720 860 A 50 50 0 0 0 820 860 L 820 820 A 40 40 0 0 1 900 820 L 900 1000" stroke={GOLD} strokeWidth={30} fill="none" />
    <Toon x={300} feet={1150} t={t} s={1.05} kind="modern" hair="spiky" pose="cover" face="grin" seed="v58" />
    <Floor y={1150} c="#7A8A98" />
    <Txt y={360} s={86}>STILL THERE!</Txt>
  </g>
);

// ---------------------------------------------------------------- Crapper
export const V59: S = ({ t }) => (   // "Thomas Crapper, the London plumber": a Victorian shop front with his name on the sign, he stands at the door
  <g>
    <Bg id="v59" a="#3A4A5A" b="#1A2028" />
    <rect x={60} y={340} width={960} height={820} fill="#2A4A3A" stroke={INK} strokeWidth={8} />
    <rect x={100} y={380} width={880} height={120} fill="#14281E" stroke={GOLD} strokeWidth={6} />
    <text x={540} y={465} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={66} fill={GOLD} letterSpacing={4}>T. CRAPPER & CO</text>
    <Window x={120} y={560} w={300} h={400} c="#FFD890" /><Window x={660} y={560} w={300} h={400} c="#FFD890" />
    <Toon x={540} feet={1160} t={t} s={1.05} kind="coat" hat="top" hair="beard" pose="hold" face="smug" seed="v59" hold={<g transform="rotate(-30)"><rect x={-8} y={-120} width={16} height={120} fill="#8A8A90" /><path d="M -30 -150 L 30 -150 L 30 -110 L 10 -110 L 10 -130 L -10 -130 L -10 -110 L -30 -110 Z" fill="#8A8A90" /></g>} />
    <Floor y={1160} c="#2A2A30" />
    <Tag t={t - 6} x={540} y={300} text="LONDON PLUMBER" c="#9AD0FF" />
  </g>
);
export const V60: S = ({ t }) => (   // "Everybody thinks the word crap comes from him": a crowd points at him, CRAP? in a speech bubble
  <g>
    <Bg id="v60" a="#4A3A4A" b="#1A121A" />
    <Toon x={820} feet={1140} t={t} s={1.0} kind="coat" hat="top" hair="beard" pose="shrug" face="worried" seed="v60c" flip />
    {[0, 1, 2].map((i) => <Toon key={i} x={100 + i * 170} feet={1160 + (i % 2) * 20} t={t} s={0.85} kind={(['dress', 'coat', 'modern'] as const)[i]} hat={(['none', 'brim', 'cap'] as const)[i]} hair={(['bun', 'short', 'curly'] as const)[i]} pose="point" face="laugh" seed={`v60${i}`} />)}
    <Speech t={t - 4} x={300} y={420} text="CRAP?!" s={64} />
    <Floor y={1160} c="#140E14" />
  </g>
);
export const V61: S = ({ t }) => (   // "Wrong!": a red buzzer slams, the word stamped
  <g>
    <Bg id="v61" a="#5A0E14" b="#1A0406" />
    <Glow x={540} y={760} r={500} c={RED} o={0.4} />
    <ellipse cx={540} cy={1000} rx={240} ry={60} fill="#3A0A0E" />
    <path d={`M 340 1000 L 340 ${900 + (t < 4 ? 30 : 0)} Q 540 ${780 + (t < 4 ? 30 : 0)} 740 ${900 + (t < 4 ? 30 : 0)} L 740 1000 Z`} fill={RED} stroke={INK} strokeWidth={8} />
    <Burst t={t} text="WRONG!" y={520} size={130} color={RED} />
  </g>
);
export const V62: S = ({ t }) => (   // "The word was around way before him.": an old dictionary page, the word underlined in ink, an older date
  <g>
    <Bg id="v62" a="#3A2A1A" b="#140E08" />
    <g transform="rotate(-4 540 760)"><rect x={140} y={340} width={800} height={800} fill="#E8DCC0" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={200} y1={420 + i * 56} x2={880} y2={420 + i * 56} stroke="#B8AC90" strokeWidth={8} opacity={i === 5 ? 0 : 1} />)}
      <text x={220} y={720} fontFamily={FONT.title} fontWeight={800} fontSize={70} fill={INK}>crap (n.)</text>
      <path d={`M 220 740 L ${220 + 300 * clamp(t / 10)} 740`} stroke={RED} strokeWidth={10} /></g>
    <Tag t={t - 10} x={700} y={1140} text="WAY BEFORE HIM" c={GOLD} />
  </g>
);
export const V63: S = ({ t }) => (   // "perfect last name for the job": Crapper beams under a spotlight, his nameplate sparkling
  <g>
    <Bg id="v63" a="#2A2A40" b="#0E0E18" />
    <path d="M 440 200 L 640 200 L 900 1160 L 180 1160 Z" fill="#FFE8B0" opacity={0.12} />
    <Toon x={540} feet={1160} t={t} s={1.3} kind="coat" hat="top" hair="beard" pose="wave" face="laugh" seed="v63" rim="#FFE8B0" />
    <g transform={`translate(540 1060) scale(${popIn(t - 6, 6)})`}><rect x={-260} y={-50} width={520} height={90} rx={10} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={INK}>MR. CRAPPER</text></g>
    {Array.from({ length: 6 }, (_, i) => <text key={i} x={300 + i * 90} y={980 + Math.sin(t * 0.3 + i) * 20} fontSize={40} fill={GOLD} opacity={0.5 + 0.5 * Math.sin(t * 0.4 + i)}>✦</text>)}
    <Txt y={370} s={84} c={GOLD}>PERFECT NAME</Txt>
  </g>
);

// ---------------------------------------------------------------- recap and ending
export const V64: S = ({ t }) => <Host t={t} pose="arms_crossed" id="h64" v={4} line="REAL QUICK" />;   // "So, real quick:"
const Card: React.FC<{ t: number; y: number; n: number; text: string; c?: string; children?: React.ReactNode }> = ({ t, y, n, text, c = GOLD, children }) => (t < 0 ? null :
  <g transform={`translate(540 ${y}) scale(${popIn(t, 6) * 0.84}) rotate(${n % 2 ? -2 : 2})`}>
    <rect x={-420} y={-140} width={840} height={260} rx={20} fill="#F2EADA" stroke={INK} strokeWidth={8} />
    <rect x={-400} y={-120} width={260} height={220} rx={12} fill="#2A2432" />
    <g transform="translate(-270 -10)">{children}</g>
    <circle cx={-400} cy={-130} r={40} fill={c} stroke={INK} strokeWidth={6} /><text x={-400} y={-116} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={INK}>{n}</text>
    <text x={120} y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={Math.min(64, 900 / text.length)} fill="#1E1A24">{text}</text>
  </g>
);
export const V65: S = ({ f, t }) => (   // recap 1-2: a hole by the house, the bench with the neighbours
  <g>
    <Bg id="v65" a="#2A2432" b="#100C14" />
    <Card t={since(f, 'hole', 0)} y={520} n={1} text="A HOLE BY THE HOUSE"><rect x={-90} y={-30} width={180} height={110} fill="#B8704A" /><ellipse cy={80} rx={60} ry={14} fill="#140E0C" /></Card>
    <Card t={since(f, 'bench', 0)} y={860} n={2} text="A BENCH WITH NEIGHBORS" c="#9AD0FF"><rect x={-110} y={50} width={220} height={20} fill={MARBLE} /><circle cx={-50} cy={20} r={26} fill={INKB} /><circle cx={50} cy={20} r={26} fill={INKB} /><circle cx={-58} cy={14} r={6} fill="#FFF" /><circle cx={42} cy={14} r={6} fill="#FFF" /></Card>
  </g>
);
export const V66: S = ({ f, t }) => (   // recap 3-4: the window, the moat
  <g>
    <Bg id="v66" a="#2A2432" b="#100C14" />
    <Card t={since(f, 'window', 1)} y={520} n={3} text="OUT THE WINDOW" c="#C8E070"><rect x={-60} y={-60} width={120} height={120} fill="#FFD890" stroke="#3A2414" strokeWidth={8} /><path d="M 60 0 Q 100 30 110 90" stroke="#6A4A1A" strokeWidth={16} fill="none" /></Card>
    <Card t={since(f, 'moat', 1)} y={860} n={4} text="OVER THE MOAT" c="#C9A2FF"><rect x={-80} y={-80} width={100} height={150} fill="#5A5662" /><rect x={-120} y={70} width={240} height={30} fill="#5A6A2A" /></Card>
  </g>
);
export const V67: S = ({ t }) => (   // "and only then a throne with a flush": the golden modern toilet on a pedestal, crowned
  <g>
    <Bg id="v67" a="#3A2A10" b="#140E04" />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={540} y1={800} x2={540 + Math.cos(i / 16 * Math.PI * 2) * 1000} y2={800 + Math.sin(i / 16 * Math.PI * 2) * 1000} stroke={GOLD} strokeWidth={40} opacity={0.08} />)}
    <rect x={240} y={1100} width={600} height={80} fill="#5A4A30" stroke={INK} strokeWidth={6} />
    <Toilet x={540} base={1100} s={0.95} t={t} gold />
    <path d="M 450 370 L 430 270 L 490 320 L 540 240 L 590 320 L 650 270 L 630 370 Z" fill={GOLD} stroke={INK} strokeWidth={6} />
    <Txt y={480} s={92} c={GOLD}>THE THRONE</Txt>
  </g>
);
export const V68: S = ({ t }) => <Host t={t} pose="scheming" id="h68" v={5} line="GET THIS" />;   // "And get this:"
export const V69: S = ({ f, t }) => (   // "around three and a half billion people": the number over a sea of tiny people
  <g>
    <Bg id="v69" a="#1A2A44" b="#0A1020" />
    {Array.from({ length: 4 }, (_, r) => <ToonRow key={r} n={9} x0={-10 + (r % 2) * 60} dx={135} feet={900 + r * 90} t={t} s={0.3 + r * 0.06} seed={`v69${r}`} poses={['stand']} faces={['neutral', 'sad', 'worried']} kinds={['tunic', 'dress', 'modern', 'worker']} hats={['none']} rim="#9AC8FF" />)}
    <g transform={`translate(540 520) scale(${popIn(since(f, 'three', 1), 6)})`}><text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={200} fill={GOLD} stroke={INK} strokeWidth={24} paintOrder="stroke">3.5</text>
      <text y={100} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#FFF" stroke={INK} strokeWidth={14} paintOrder="stroke">BILLION</text></g>
  </g>
);
export const V70: S = ({ t }) => (   // "still don't have a safe toilet": a woman walking with a water jar at dawn past a field, the words over it
  <g>
    <Bg id="v70" a="#E8A870" b="#7A5A4A" />
    <circle cx={800} cy={760} r={120} fill="#FFE8B0" />
    <path d="M -300 1000 Q 300 920 700 1000 T 1400 980 L 1400 2000 L -300 2000 Z" fill="#8A6A3A" />
    <Toon x={lerp(200, 560, t / 100)} feet={1150} t={t} s={1.05} kind="dress" hair="bun" pose="raise" face="sad" seed="v70" hold={<g><path d="M -40 0 Q -50 -90 0 -100 Q 50 -90 40 0 Z" fill="#B8704A" stroke={INK} strokeWidth={4} /></g>} rim="#FFE0A0" />
    <Floor y={1150} c="#5A4028" />
    <Txt y={400} s={84}>NO SAFE TOILET</Txt>
  </g>
);
export const V71: S = ({ t }) => <Host t={t} pose="yell" id="h71" v={6} line="FOR REAL." c={RED} />;   // "That's for real."
export const V72: S = ({ t }) => (   // "So next time you flush": a modern bathroom, a hand presses the flush button
  <g>
    <Bg id="v72" a="#E8F0F4" b="#B8C8D0" />
    <Toilet x={420} base={1150} s={0.9} t={t} />
    <rect x={300} y={540} width={240} height={60} rx={10} fill="#F2F4F6" stroke={INK} strokeWidth={5} /><circle cx={420} cy={570} r={22} fill="#C8D0D8" stroke={INK} strokeWidth={4} />
    <Toon x={800} feet={1150} t={t} s={1.1} kind="modern" hair="spiky" pose="point" face="smug" seed="v72" flip />
    {t > 12 ? <Burst t={t - 12} text="FLUSH!" x={420} y={420} size={70} color="#2A9AD8" /> : null}
    <Floor y={1150} c="#8A9AA4" />
  </g>
);
export const V73: S = ({ f, t }) => (   // "say thanks to a poet, a watchmaker and a guy named Crapper": three portraits on the wall pop in on their words
  <g>
    <Bg id="v73" a="#4A3A2A" b="#1A120C" />
    {([['poet', 'coat', 'none', 'short', 'POET'], ['watchmaker', 'worker', 'cap', 'beard', 'WATCHMAKER'], ['Crapper', 'coat', 'top', 'beard', 'CRAPPER']] as const).map(([w, k, h, hr, lab], i) => {
      const st = since(f, w, w === 'Crapper' ? 1 : w === 'poet' ? 1 : 1);
      return st < 0 ? null : (
        <g key={i} transform={`translate(${200 + i * 340} ${620 + (i % 2) * 120}) scale(${popIn(st, 6)}) rotate(${(i - 1) * 3})`}>
          <rect x={-150} y={-220} width={300} height={380} fill="#8A6A3A" stroke={INK} strokeWidth={8} /><rect x={-126} y={-196} width={252} height={300} fill="#E8D8B8" />
          <clipPath id={`pf${i}`}><rect x={-126} y={-196} width={252} height={300} /></clipPath>
          <g clipPath={`url(#pf${i})`}><Toon x={0} feet={300} t={t} s={0.95} kind={k} hat={h} hair={hr} face="happy" pose="stand" seed={`v73${i}`} shadow={false} /></g>
          <text y={140} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={Math.min(40, 360 / lab.length)} fill="#FFF8EA">{lab}</text>
        </g>);
    })}
    <Txt y={390} s={96} c={GOLD}>SAY THANKS</Txt>
  </g>
);
export const V74: S = ({ t }) => (   // "Follow for more crazy stories from history.": the pirate points at a big FOLLOW button that gets pressed
  <g>
    <Host t={t} pose="point" id="h74" v={7} />
    <g transform={`translate(800 ${t > 30 ? 668 : 660}) scale(${popIn(t - 4, 6) * 0.8})`}><rect x={-240} y={-70} width={480} height={140} rx={70} fill={t > 30 ? '#8A1A24' : RED} stroke={INK} strokeWidth={8} /><text y={26} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill="#FFF">FOLLOW</text></g>
  </g>
);
export const V75: S = ({ t }) => <Host t={t} pose="thumbs" id="h75" v={8} line="PEACE!" />;   // "Peace!"
