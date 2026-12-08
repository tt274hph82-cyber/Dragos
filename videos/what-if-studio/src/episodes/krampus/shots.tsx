import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import { Rig, walk, run, stand, bend } from '../rig-test/rig';
import { W, INK, EMBER, EMBER2, BONE, WOOD, WOOD2, scr, clamp, lerp, ease, eout, popIn, Bg, Stars, Moon, Fog, Glow, Title, Tag, Candle } from '../baba-yaga/kit';
import words from './words.json';

// "Krampus" (Grimfolk dark legends, part 5): detailed toons and the muscle rig. Snowy Alpine night in blue, warm
// windows in amber; Krampus is a black shaggy silhouette with goat horns, yellow goat eyes and a long red tongue.

type S = React.FC<ShotProps>;
const ICE = '#9FD0FF', SNOW = '#E8F0FA', CR = '#D0283A', GOLD = '#F2C25A', GOAT = '#F2C25A', PINE = '#0A1A1A';
const GY = 1200;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type TP = React.ComponentProps<typeof Toon>;
const T: React.FC<TP> = (p) => <Toon detail iris="#6A4A2A" {...p} />;
type Pose = ReturnType<typeof stand>;

// ---------------------------------------------------------------- characters
const Kram: React.FC<Omit<TP, 'kind' | 'hat'>> = (p) => <T kind="fur" hat="horns" hair="spiky" seed="kr" rim={ICE} iris={GOAT} face="grin" {...p} />;
const Nick: React.FC<Omit<TP, 'kind' | 'hat' | 'hair'>> = (p) => (
  <T kind="robe" hat="mitre" hair="beard" seed="nick" rim={GOLD} accent={GOLD} iris="#4A6A8A" hold={<g><line x1={0} y1={-200} x2={0} y2={160} stroke={GOLD} strokeWidth={10} /><path d="M 0 -200 Q 0 -260 50 -250 Q 70 -220 40 -210" stroke={GOLD} strokeWidth={10} fill="none" /></g>} {...p} />
);
/** Krampus on the muscle rig: shaggy pelt, horns, tongue; optional birch bundle, bells and a basket on his back. */
const KramRig: React.FC<{ x: number; floor: number; s?: number; t: number; pose: Pose; dir?: number; face?: 'angry' | 'sly' | 'neutral' | 'happy'; basket?: boolean; birch?: boolean; rim?: string }> = ({ x, floor, s = 1, t, pose, dir = 1, face = 'sly', basket, birch = true, rim = ICE }) => (
  <g>
    {basket ? <g transform={`translate(${x - 58 * s * dir} ${floor - 300 * s - Math.abs(Math.sin(t * 0.25)) * 5 * s}) scale(${s})`}>
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 22} ${-90}) rotate(${d * 14 + Math.sin(t * 0.6 + d) * 18})`}><rect x={-9} y={-70} width={18} height={70} rx={8} fill="#2A3A5A" /><ellipse cx={4} cy={-74} rx={16} ry={10} fill="#3A2414" /></g>)}
      <path d="M -70 -100 L 70 -100 L 56 80 L -56 80 Z" fill="#6A4A22" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -66 ${-80 + i * 30} L 66 ${-80 + i * 30}`} stroke="#3A2A12" strokeWidth={4} />)}
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-48 + i * 24} -100 L ${-40 + i * 20} 80`} stroke="#4A3418" strokeWidth={3} />)}
    </g> : null}
    <Rig x={x} floor={floor} s={s} t={t / 30} pose={pose} dir={dir} face={face} look={[1, 0.1]} rim={rim} seed="krR" muscle kind="fur" hat="horns" iris={GOAT}
      hold={birch ? <g transform="rotate(-20)">{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M 0 0 L ${(i - 3) * 12} ${-170 - (i % 2) * 20}`} stroke="#5A3A22" strokeWidth={4} />)}<rect x={-12} y={-12} width={24} height={30} fill={CR} /></g> : undefined}
      holdL={<g>{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={0} cy={i * 14} r={7} fill="none" stroke="#7A6A5A" strokeWidth={4} />)}<path d="M -14 70 L 14 70 L 20 100 L -20 100 Z" fill={GOLD} stroke={INK} strokeWidth={3} /></g>} />
  </g>
);

// ---------------------------------------------------------------- places
const Snow: React.FC<{ t: number; n?: number; seed?: string; fast?: number }> = ({ t, n = 70, seed = 'sn', fast = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const sp = (0.8 + random(`${seed}s${i}`)) * fast, y = ((random(`${seed}y${i}`) * 2100 + t * 4 * sp) % 2100) - 100, x = random(`${seed}x${i}`) * 1200 - 60 + Math.sin(t * 0.04 + i) * 30; return <circle key={i} cx={x} cy={y} r={2 + random(`${seed}r${i}`) * 5} fill={SNOW} opacity={0.75} />; })}</g>
);
/** An Alpine village street: timbered houses with snowy roofs and lit windows. */
const Alps: React.FC<{ t: number; id: string; base?: number; moon?: boolean; peaks?: boolean }> = ({ t, id, base = GY, moon = true, peaks = true }) => (
  <g>
    <Bg id={id} top="#040814" bot="#1A2A4A" />
    <Stars t={t} n={50} />
    {moon ? <Moon x={820} y={430} r={90} /> : null}
    {peaks ? <path d={`M -300 ${base - 300} L 60 ${base - 700} L 260 ${base - 480} L 520 ${base - 820} L 760 ${base - 500} L 980 ${base - 680} L 1400 ${base - 320} Z`} fill="#1A2A44" /> : null}
    {peaks ? <path d={`M 60 ${base - 700} L 120 ${base - 620} L 20 ${base - 640} Z M 520 ${base - 820} L 600 ${base - 700} L 460 ${base - 720} Z M 980 ${base - 680} L 1040 ${base - 600} L 920 ${base - 610} Z`} fill={SNOW} opacity={0.85} /> : null}
    {[[100, 300, 360], [400, 260, 300], [700, 320, 400], [1000, 280, 340]].map(([x, w, h], i) => <g key={i}>
      <rect x={x - w / 2} y={base - h} width={w} height={h} fill="#141A26" />
      <path d={`M ${x - w / 2 - 30} ${base - h} L ${x} ${base - h - 150} L ${x + w / 2 + 30} ${base - h} Z`} fill="#0E1420" />
      <path d={`M ${x - w / 2 - 30} ${base - h} L ${x} ${base - h - 150} L ${x + w / 2 + 30} ${base - h} L ${x + w / 2 + 16} ${base - h + 16} L ${x} ${base - h - 126} L ${x - w / 2 - 16} ${base - h + 16} Z`} fill={SNOW} opacity={0.9} />
      <path d={`M ${x - w / 2} ${base - h + 100} H ${x + w / 2} M ${x - w / 2 + 20} ${base - h} L ${x + w / 2 - 20} ${base - h + 100} M ${x + w / 2 - 20} ${base - h} L ${x - w / 2 + 20} ${base - h + 100}`} stroke="#2A2018" strokeWidth={8} />
      {[0, 1].map((k) => <g key={k}><rect x={x - w / 2 + 30 + k * (w - 110)} y={base - h + 140} width={50} height={64} fill={EMBER} opacity={0.85} /><Glow x={x - w / 2 + 55 + k * (w - 110)} y={base - h + 172} r={90} c={EMBER} o={0.25} /></g>)}
    </g>)}
    <rect x={-300} y={base} width={W + 600} height={900} fill="#C8D4E8" />
    <rect x={-300} y={base} width={W + 600} height={30} fill={SNOW} />
    <rect x={-300} y={base + 30} width={W + 600} height={900} fill="#5A6A8A" opacity={0.5} />
    <Snow t={t} seed={id} />
  </g>
);
const Pines: React.FC<{ base: number; seed: string; n?: number; c?: string }> = ({ base, seed, n = 8, c = PINE }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = (i / (n - 1)) * 1240 - 80, h = 260 + random(`${seed}${i}`) * 220; return <g key={i}><path d={`M ${x} ${base - h} L ${x + 90} ${base} L ${x - 90} ${base} Z`} fill={c} /><path d={`M ${x} ${base - h} L ${x + 30} ${base - h + 80} L ${x - 30} ${base - h + 80} Z`} fill={SNOW} opacity={0.8} /></g>; })}</g>
);
const Waves: React.FC<{ x: number; y: number; amp: number; t: number; c?: string }> = ({ x, y, amp, t, c = GOLD }) => (
  <g transform={`translate(${x} ${y})`} style={scr}>
    {[0, 1, 2, 3].map((k) => { const r = 60 + ((t * 3 + k * 40) % 160); return <g key={k}>{[-1, 1].map((d) => <path key={d} d={`M ${d * r * 0.7} ${-r} A ${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${d * r * 0.7} ${r}`} stroke={c} strokeWidth={6 * amp + 2} fill="none" opacity={(1 - (r - 60) / 160) * amp} />)}</g>; })}
  </g>
);
const Bell: React.FC<{ x: number; y: number; s?: number; t: number; ph?: number }> = ({ x, y, s = 1, t, ph = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 0.5 + ph) * 25}) scale(${s})`}>
    <rect x={-8} y={-40} width={16} height={30} fill="#4A3A2A" />
    <path d="M -60 120 Q -66 -10 0 -14 Q 66 -10 60 120 Z" fill={GOLD} stroke={INK} strokeWidth={6} />
    <path d="M -40 10 Q -44 80 -34 110" stroke="#FFF0B0" strokeWidth={8} fill="none" opacity={0.6} />
    <circle cx={Math.sin(t * 0.5 + ph + 1) * 20} cy={130} r={18} fill="#6A5A3A" stroke={INK} strokeWidth={4} />
  </g>
);
const Card: React.FC<{ x: number; y: number; s?: number; rot?: number; title: string; t: number; basket?: boolean }> = ({ x, y, s = 1, rot = 0, title, t, basket }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-340} y={-460} width={680} height={920} rx={16} fill="#E8D8B0" stroke="#5A3A1A" strokeWidth={10} />
    <rect x={-310} y={-430} width={620} height={860} rx={10} fill="none" stroke={CR} strokeWidth={6} />
    <rect x={-280} y={-300} width={560} height={560} fill="#2A3A5A" />
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={-260 + random(`cd${title}${i}`) * 520} cy={-280 + random(`ce${title}${i}`) * 520} r={4} fill={SNOW} />)}
    <rect x={-280} y={160} width={560} height={100} fill={SNOW} />
    <g transform="translate(-60 200) scale(0.62)"><Kram x={0} feet={0} t={t} pose={basket ? 'hold' : 'point'} look={[1, 0.3]} shadow={false} /></g>
    {!basket ? <g transform="translate(140 200) scale(0.4)"><T x={0} feet={0} t={t} pose="shock" face="scared" kind="tunic" hair="short" seed="ck" rim="#FFE0A8" shadow={false} /></g> : <g transform="translate(-140 0) scale(0.5)"><rect x={-70} y={-60} width={140} height={160} fill="#6A4A22" stroke={INK} strokeWidth={6} /></g>}
    <text y={-350} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight={700} fontSize={64} fill={CR}>{title}</text>
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 280} 360)`}><path d="M 0 -30 L 20 0 L 0 30 L -20 0 Z" fill={GOLD} /></g>)}
  </g>
);

// ---------------------------------------------------------------- hook and who
export const S1: S = ({ t }) => (   // he looms in a snowy alley under a lamp
  <g>
    <Bg id="1" top="#030610" bot="#14203A" />
    <rect x={-300} y={-300} width={360} height={2600} fill="#0C1220" /><rect x={1020} y={-300} width={360} height={2600} fill="#0C1220" />
    <Glow x={540} y={600} r={460} c={EMBER} o={0.3} />
    <path d="M 540 300 L 540 560" stroke="#1A1A20" strokeWidth={10} /><rect x={510} y={560} width={60} height={80} rx={10} fill={EMBER} stroke={INK} strokeWidth={6} />
    <rect x={-300} y={1500} width={W + 600} height={600} fill="#C8D4E8" />
    <Kram x={540} feet={1560} t={t} s={2.0} pose="hold" look={[0, 0.3]} hold={<g transform="rotate(-20)">{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M 0 0 L ${(i - 3) * 14} ${-200 - (i % 2) * 20}`} stroke="#5A3A22" strokeWidth={5} />)}</g>} />
    <Snow t={t} seed="s1" fast={1.4} />
    <Title t={t + 8} lines={['HE HUNTS', 'BAD KIDS']} y={420} size={116} color={SNOW} kicker="DECEMBER 5TH" />
  </g>
);
export const S2: S = ({ t }) => (   // he walks the snowy street, bells swinging
  <g>
    <Alps t={t} id="2" />
    <KramRig x={80 + t * 4.4} floor={GY + 60} s={1.25} t={t} pose={walk(t * 4)} face="sly" />
    <Tag t={t - 4} text="THE ALPS" x={540} y={400} c={ICE} />
  </g>
);
export const S3: S = ({ t }) => (   // a kid peeks out of a frosted window
  <g>
    <Bg id="3" top="#140C08" bot="#3A2414" />
    <Glow x={540} y={900} r={460} c={EMBER} o={0.35} />
    <rect x={200} y={400} width={680} height={760} fill="#0C1830" stroke="#3A2414" strokeWidth={34} />
    <Snow t={t} n={30} seed="s3" />
    <path d="M 540 400 V 1160 M 200 780 H 880" stroke="#3A2414" strokeWidth={20} />
    <path d="M 200 1100 Q 400 1060 600 1100 Q 760 1130 880 1100 L 880 1160 L 200 1160 Z" fill={SNOW} opacity={0.8} />
    <rect x={-300} y={1160} width={W + 600} height={900} fill="#2A1A10" />
    <T x={540} feet={1700} t={t} s={1.8} pose="cover" face="scared" kind="tunic" hair="short" seed="kid" rim={EMBER2} look={[0.6, -0.5]} />
    <Tag t={t - 4} text="LOOKING FOR BAD CHILDREN" x={540} y={370} s={42} c={EMBER2} />
  </g>
);
export const S4: S = ({ t }) => (   // the reveal under a full moon
  <g>
    <Bg id="4" top="#030610" bot="#1A2A4A" />
    <Moon x={540} y={760} r={320} c="#E8F0F8" />
    <Pines base={1250} seed="p4" />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#C8D4E8" />
    <Kram x={540} feet={1320} t={t} s={1.6} pose="shrug" look={[0, 0.2]} />
    <Snow t={t} seed="s4" />
    <Title t={t - 6} lines={['KRAMPUS']} y={410} size={140} color={CR} kicker="PART 5" />
  </g>
);
export const S5: S = ({ t }) => (   // close: yellow goat eyes, the tongue
  <g>
    <Bg id="5" top="#040810" bot="#141C2E" />
    <Glow x={540} y={800} r={480} c={GOAT} o={0.18} />
    <Kram x={540} feet={2080} t={t} s={3.1} pose="stand" look={[0, 0.2]} />
    <Tag t={t - 4} text="HALF GOAT, HALF DEMON" x={540} y={370} c={GOAT} s={48} />
  </g>
);
export const S6: S = ({ t }) => (   // an old German dictionary: krampen
  <g>
    <Bg id="6" top="#140E08" bot="#3A2414" />
    <g transform="translate(540 900) rotate(-3)">
      <rect x={-420} y={-520} width={840} height={1040} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 14 }, (_, i) => i === 6 ? null : <rect key={i} x={-360} y={-460 + i * 66} width={620 - (i % 3) * 80} height={14} rx={7} fill="#8A7A5A" opacity={0.5} />)}
      <rect x={-380} y={-80} width={760} height={110} fill={CR} opacity={0.15} />
      <text x={-350} y={-10} fontFamily="serif" fontWeight={700} fontSize={74} fill="#2A1E12">krampen</text>
      <text x={60} y={-10} fontFamily="serif" fontStyle="italic" fontSize={46} fill="#5A4A32">(Old German)</text>
    </g>
    <Tag t={t - 4} text="THE NAME" x={540} y={370} />
  </g>
);
export const S7: S = ({ t }) => (   // a clawed hand scrapes down frosted glass
  <g>
    <Bg id="7" top="#0A1220" bot="#1A2A44" />
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#B8C8E0" opacity={0.25} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${380 + k * 60} 500 L ${360 + k * 64} ${500 + Math.min(1, t / 20) * 700}`} stroke="#E8F4FF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
    <g transform={`translate(${460} ${520 + Math.min(1, t / 20) * 700}) scale(2)`}>
      <ellipse cx={30} cy={-60} rx={70} ry={60} fill={INK} stroke={ICE} strokeWidth={3} />
      {[0, 1, 2, 3].map((k) => <g key={k}><path d={`M ${-10 + k * 30} -20 L ${-14 + k * 32} 60`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M ${-14 + k * 32} 60 L ${-10 + k * 32} 100 L ${-4 + k * 32} 62 Z`} fill="#D8D0C0" /></g>)}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-30 + i * 14} -110 l -6 -20`} stroke={INK} strokeWidth={6} />)}
    </g>
    <Title t={t - 2} lines={['CLAW.']} y={410} size={150} color={CR} />
  </g>
);
export const S8: S = ({ t }) => (   // ancient mountain bonfire, horned dancers circling
  <g>
    <Bg id="8" top="#0A0406" bot="#3A1A10" />
    <path d="M -300 900 L 100 500 L 400 760 L 700 420 L 1000 700 L 1400 520 L 1400 1200 L -300 1200 Z" fill="#141018" />
    <Glow x={540} y={1100} r={500} c={EMBER} o={0.55} />
    <rect x={-300} y={1200} width={W + 600} height={900} fill="#2A1A14" />
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={540 + (i - 3) * 14} cy={1150 - Math.abs(Math.sin(t * 0.3 + i)) * 60 - (3 - Math.abs(i - 3)) * 20} rx={22} ry={60} fill={i % 2 ? EMBER : EMBER2} opacity={0.9} />)}
    {Array.from({ length: 6 }, (_, i) => { const a = t * 0.03 + i * 1.047, x = 540 + Math.cos(a) * 340, z = Math.sin(a); return <g key={i} opacity={0.6 + 0.4 * z}><Kram x={x} feet={1230 + z * 60} t={t + i * 9} s={0.55 + z * 0.1} pose={i % 2 ? 'raise' : 'wave'} flip={Math.cos(a) > 0} rim={EMBER2} /></g>; })}
    <Tag t={t - 4} text="OLDER THAN CHRISTMAS?" x={540} y={400} c={EMBER2} />
  </g>
);
export const S9: S = ({ t }) => (   // a blizzard on the peak: a giant horned shadow in the snow
  <g>
    <Bg id="9" top="#1A2A44" bot="#8A9AB8" />
    <g opacity={0.5} filter="url(#gsB12)"><path d="M 540 300 Q 300 260 260 120 Q 380 220 470 240 Q 520 140 540 260 Q 560 140 610 240 Q 700 220 820 120 Q 780 260 540 300 Z M 380 300 L 700 300 L 820 1300 L 260 1300 Z" fill="#0A1020" /></g>
    <path d="M -300 1300 L 200 700 L 540 1000 L 900 600 L 1400 1300 Z" fill="#E8F0FA" />
    <Snow t={t} n={140} seed="s9" fast={3} />
    <Tag t={t - 4} text="A WINTER SPIRIT" x={540} y={420} c={SNOW} />
  </g>
);
export const S10: S = ({ t }) => (   // the village church in the snow
  <g>
    <Bg id="10" top="#060A18" bot="#2A3A5A" />
    <Pines base={1240} seed="p10" n={6} />
    <g transform="translate(540 1240)" fill="#141A26">
      <rect x={-200} y={-360} width={400} height={360} />
      <rect x={-70} y={-760} width={140} height={420} />
      <path d="M -90 -760 Q 0 -900 90 -760 Z" fill="#0E1420" />
      <path d="M 0 -900 L 0 -980 M -24 -950 L 24 -950" stroke={GOLD} strokeWidth={8} />
      <path d="M -40 -660 Q 0 -720 40 -660 L 40 -580 L -40 -580 Z" fill={EMBER} opacity={0.85} />
      <path d="M -60 0 L -60 -160 Q 0 -220 60 -160 L 60 0 Z" fill={EMBER} opacity={0.7} />
      <path d="M -220 -360 L 0 -500 L 220 -360 Z" fill="#0E1420" />
    </g>
    <rect x={-300} y={1240} width={W + 600} height={800} fill="#C8D4E8" />
    <Snow t={t} seed="s10" />
    <Tag t={t - 4} text="THE CHURCH" x={540} y={360} c={GOLD} />
  </g>
);
export const S11: S = ({ t }) => (   // Saint Nicholas and Krampus side by side
  <g>
    <Bg id="11" top="#100A14" bot="#3A2A3A" />
    <Glow x={330} y={800} r={380} c={GOLD} o={0.3} />
    <Glow x={760} y={800} r={380} c={CR} o={0.2} />
    <rect x={-300} y={1360} width={W + 600} height={700} fill="#C8D4E8" />
    <Nick x={330} feet={1420} t={t} s={1.45} pose="hold" face="happy" look={[1, 0]} />
    <Kram x={770} feet={1420} t={t} s={1.5} flip pose="shrug" look={[-1, 0]} />
    <Snow t={t} seed="s11" />
    <Tag t={t - 4} text="SAINT NICHOLAS & KRAMPUS" x={540} y={330} s={42} c={GOLD} />
  </g>
);
export const S12: S = ({ t }) => (   // a calendar page tears to DEC 5
  <g>
    <Bg id="12" top="#0A0E1A" bot="#2A2A3A" />
    <g transform="translate(540 900)">
      <rect x={-300} y={-360} width={600} height={720} rx={20} fill={BONE} stroke={INK} strokeWidth={10} />
      <rect x={-300} y={-360} width={600} height={170} rx={20} fill={CR} />
      <text y={-240} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#FFF">DECEMBER</text>
      <text y={180} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={360} fill={INK}>5</text>
      {t < 10 ? <g transform={`translate(0 ${t * 40}) rotate(${t * 4})`}><rect x={-300} y={-190} width={600} height={550} fill={BONE} stroke={INK} strokeWidth={6} /><text y={180} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={360} fill={INK}>4</text></g> : null}
    </g>
    <Title t={t - 6} lines={['KRAMPUSNACHT']} y={410} size={96} color={CR} />
  </g>
);
export const S13: S = ({ t }) => (   // they walk together to a house
  <g>
    <Alps t={t} id="13" moon={false} />
    <Rig x={60 + t * 3.6} floor={GY + 70} s={1.05} t={t / 30} pose={walk(t * 3.6)} face="happy" look={[1, 0]} rim={GOLD} seed="nickR" muscle kind="dress" hair="beard" hat="mitre" accent={GOLD} iris="#4A6A8A" hold={<line x1={0} y1={-120} x2={0} y2={180} stroke={GOLD} strokeWidth={9} />} />
    <KramRig x={-140 + t * 3.6} floor={GY + 70} s={1.1} t={t + 9} pose={walk(t * 3.6 + 40)} face="sly" />
    <Tag t={t - 4} text="THEY VISIT HOMES" x={540} y={400} c={GOLD} />
  </g>
);
export const S14: S = ({ t }) => (   // good kids: oranges, nuts and sweets on the table
  <g>
    <Bg id="14" top="#2A1A10" bot="#6A3A1A" />
    <Glow x={540} y={900} r={520} c={GOLD} o={0.35} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#3A2414" />
    <rect x={140} y={1080} width={800} height={40} fill={WOOD} stroke={INK} strokeWidth={6} />
    {[[300, 1040], [380, 1030], [340, 990]].map(([x, y], i) => <g key={i} transform={`scale(${popIn(since(0, '') + t - i * 4)})`} style={{ transformOrigin: `${x}px ${y}px` }}><circle cx={x} cy={y} r={40} fill="#F08A20" stroke={INK} strokeWidth={5} /><path d={`M ${x} ${y - 40} l 8 -14`} stroke="#3A6A2A" strokeWidth={6} /></g>)}
    {[[520, 1060], [560, 1060], [540, 1036]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={22} ry={18} fill="#8A5A2A" stroke={INK} strokeWidth={4} />)}
    {[[700, 1050, CR], [770, 1050, '#3A8A4A'], [740, 1010, GOLD]].map(([x, y, c], i) => <g key={i}><rect x={(x as number) - 30} y={(y as number) - 18} width={60} height={36} rx={18} fill={c as string} stroke={INK} strokeWidth={4} /><path d={`M ${(x as number) - 30} ${y} l -20 -14 l 0 28 Z M ${(x as number) + 30} ${y} l 20 -14 l 0 28 Z`} fill={c as string} stroke={INK} strokeWidth={3} /></g>)}
    <T x={180} feet={1300} t={t} s={1.0} pose="raise" face="laugh" kind="dress" hair="long" seed="g1" rim={GOLD} accent="#E87AA8" iris="#5A8A4A" look={[1, 0.4]} />
    <T x={920} feet={1300} t={t} s={0.95} flip pose="wave" face="happy" kind="tunic" hair="curly" seed="g2" rim={GOLD} look={[-1, 0.4]} />
    <Tag t={t - 4} text="GOOD CHILDREN" x={540} y={400} c={GOLD} />
  </g>
);
export const S15: S = ({ t }) => (   // a bad kid under the table as the door bursts open
  <g>
    <Bg id="15" top="#1A0A08" bot="#3A1A10" />
    <rect x={620} y={360} width={360} height={900} fill="#0A1020" />
    <Snow t={t} n={20} seed="s15" />
    <Kram x={800} feet={1300} t={t} s={1.35} flip pose="point" look={[-1, 0.4]} rim={ICE} />
    <path d={`M 620 360 L ${620 + 360 * (1 - eout(clamp(t / 8)))} ${380} L ${620 + 360 * (1 - eout(clamp(t / 8)))} 1240 L 620 1260 Z`} fill="#3A2414" stroke={INK} strokeWidth={6} />
    <rect x={-300} y={1260} width={W + 600} height={800} fill="#2A1A10" />
    <rect x={40} y={1060} width={500} height={30} fill={WOOD} stroke={INK} strokeWidth={6} />
    {[70, 500].map((x) => <rect key={x} x={x} y={1090} width={24} height={170} fill={WOOD2} />)}
    <T x={280} feet={1270} t={t} s={0.75} sit pose="cover" face="scared" kind="tunic" hair="spiky" seed="bad" rim={EMBER2} look={[1, 0]} />
    <Tag t={t - 4} text="BAD CHILDREN" x={540} y={370} c={CR} />
  </g>
);
export const S16: S = ({ t }) => (   // close on the horns, ridged and curling
  <g>
    <Bg id="16" top="#060A14" bot="#1A2234" />
    <g transform="translate(540 2500) scale(3.6)"><Kram x={0} feet={0} t={t} pose="stand" look={[0, -1]} shadow={false} /></g>
    <Tag t={t - 2} text="HORNS" x={540} y={370} c={GOAT} s={60} />
  </g>
);
export const S17: S = ({ t }) => (   // the long red tongue and shaggy black fur
  <g>
    <Bg id="17" top="#100408" bot="#2A0A10" />
    <Glow x={540} y={1000} r={460} c={CR} o={0.25} />
    <g transform="translate(540 2400) scale(5)"><Kram x={0} feet={0} t={t} pose="stand" look={[0, 0.4]} shadow={false} /></g>
    <Tag t={t - 2} text="A LONG RED TONGUE" x={540} y={370} c={CR} />
  </g>
);
export const S18: S = ({ t }) => (   // rusty chains rattling and cowbells swinging
  <g>
    <Bg id="18" top="#0A0806" bot="#2A1E14" />
    {[0, 1, 2].map((r) => <g key={r}>{Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={-40 + i * 90 + Math.sin(t * 0.4 + r) * 20} cy={500 + r * 260 + Math.sin(t * 0.3 + i * 0.5 + r) * 26} rx={46} ry={24} fill="none" stroke={['#8A5A3A', '#6A4A3A', '#7A6A5A'][r]} strokeWidth={14} transform={`rotate(${i % 2 ? 80 : 0} ${-40 + i * 90} ${500 + r * 260})`} />)}</g>)}
    <Bell x={300} y={1040} t={t} s={1.3} />
    <Bell x={760} y={1000} t={t} s={1.1} ph={2} />
    <Waves x={540} y={1050} amp={0.6} t={t} />
    <Tag t={t - 2} text="CHAINS & BELLS" x={540} y={330} c={GOLD} />
  </g>
);
export const S19: S = ({ t }) => (   // a bundle of birch sticks tied with red cloth
  <g>
    <Bg id="19" top="#0A0E14" bot="#20283A" />
    <g transform={`translate(540 980) rotate(${-14 + Math.sin(t * 0.1) * 4})`}>
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M ${(i - 7) * 6} 360 Q ${(i - 7) * 14} 0 ${(i - 7) * 34} ${-560 - (i % 3) * 40}`} stroke={i % 2 ? '#6A4A2A' : '#D8D0C0'} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M ${(i - 7) * 20} ${-200 - i * 10} l ${(i - 7) * 4} -24`} stroke="#3A2A1A" strokeWidth={5} />)}
      <rect x={-70} y={120} width={140} height={90} fill={CR} stroke={INK} strokeWidth={6} />
    </g>
    <Tag t={t - 2} text="BIRCH STICKS" x={540} y={330} c={SNOW} />
  </g>
);
export const S20: S = ({ t }) => {   // he swings the birch (the rig arm winds up and swats)
  const k = (t % 30) / 30, sw = k < 0.6 ? ease(k / 0.6) * 0.3 : 0.3 + eout((k - 0.6) / 0.4) * 0.7;
  const p = stand(t / 30, 'sw');
  const pose = { ...p, lean: 0.15 + sw * 0.25, ar: [lerp(2.9, 0.7, sw), lerp(0.3, 0.1, sw)] as [number, number], fr: { x: 40, y: 0 }, fl: { x: -40, y: 0 } };
  return (
    <g>
      <Alps t={t} id="20" peaks={false} />
      <KramRig x={420} floor={GY + 110} s={1.6} t={t} pose={pose} face="angry" />
      <Tag t={t - 2} text="FOR THE NAUGHTY ONES" x={540} y={400} c={CR} />
    </g>
  );
};
export const S21: S = ({ t }) => (   // THE WORST KIDS? (a kid kicks a snowman)
  <g>
    <Bg id="21" top="#0A1020" bot="#3A4A6A" />
    <rect x={-300} y={1240} width={W + 600} height={800} fill="#C8D4E8" />
    <g transform={`translate(720 1240) rotate(${Math.min(30, t * 2)})`}><circle cx={0} cy={-100} r={100} fill={SNOW} stroke="#8A9AB0" strokeWidth={4} /><circle cx={0} cy={-250} r={70} fill={SNOW} stroke="#8A9AB0" strokeWidth={4} /><path d="M 0 -250 l 50 10 l -50 10 Z" fill="#F08A20" /></g>
    <T x={360} feet={1280} t={t} s={1.3} pose="point" face="laugh" kind="tunic" hair="spiky" seed="bad" rim={ICE} look={[1, 0]} />
    <Title t={t - 2} lines={['THE WORST', 'KIDS?']} y={410} size={110} color={CR} />
  </g>
);
export const S22: S = ({ t }) => (   // he walks off with a kicking kid in the basket on his back
  <g>
    <Alps t={t} id="22" moon />
    <KramRig x={1040 - t * 4} floor={GY + 70} s={1.15} t={t} pose={walk(t * 4)} dir={-1} face="happy" basket />
    <Tag t={t - 4} text="A BASKET ON HIS BACK" x={540} y={400} c={GOLD} />
  </g>
);
export const S23: S = ({ t }) => (   // a tiny figure climbs a moonlit mountain path
  <g>
    <Bg id="23" top="#040814" bot="#2A3A5A" />
    <Moon x={300} y={460} r={120} />
    <path d="M -300 1400 L 300 900 L 600 1000 L 1000 500 L 1400 700 L 1400 2000 L -300 2000 Z" fill="#C8D4E8" />
    <path d="M 100 1500 Q 400 1200 520 1080 Q 700 900 880 640" stroke="#8A9AB0" strokeWidth={10} fill="none" strokeDasharray="20 14" />
    <Pines base={1600} seed="p23" n={7} />
    {(() => { const k = clamp(t / 90), x = lerp(260, 820, k), y = lerp(1330, 730, k); return <KramRig x={x} floor={y} s={0.35} t={t} pose={walk(t * 3)} basket birch={false} />; })()}
    <Snow t={t} seed="s23" />
    <Tag t={t - 4} text="CARRIED AWAY" x={540} y={330} c={ICE} />
  </g>
);
export const S24: S = ({ t }) => (   // his lair: a cave in the cliff, eyes in the dark
  <g>
    <Bg id="24" top="#060A14" bot="#1A2234" />
    <path d="M -300 2000 L -300 500 Q 540 300 1400 500 L 1400 2000 Z" fill="#2A3040" />
    <path d="M 240 1400 Q 240 760 540 720 Q 840 760 840 1400 Z" fill="#020306" />
    {[[460, 1000], [620, 1000]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={22} ry={t % 60 < 4 ? 2 : 16} fill={GOAT} /><Glow x={x} y={y} r={60} c={GOAT} o={0.4} /></g>)}
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${260 + i * 66} 760 l 16 ${60 + (i % 3) * 30} l 16 ${-60 - (i % 3) * 30}`} fill="#2A3040" />)}
    <rect x={-300} y={1400} width={W + 600} height={700} fill="#C8D4E8" />
    <Snow t={t} seed="s24" />
    <Tag t={t - 4} text="HIS LAIR" x={540} y={400} c={GOAT} s={60} />
  </g>
);
export const S25: S = ({ t }) => (   // straight to hell: the snow cracks open on fire
  <g>
    <Bg id="25" top="#1A0404" bot="#6A0E0A" />
    <rect x={-300} y={1000} width={W + 600} height={1100} fill="#C8D4E8" />
    <path d={`M 540 ${1000} L ${400} 1300 L 480 1500 L 380 1900 L 700 1900 L 620 1500 L 700 1300 Z`} fill="#1A0404" transform={`scale(${0.3 + eout(clamp(t / 14)) * 0.7} 1)`} style={{ transformOrigin: '540px 1000px' }} />
    <Glow x={540} y={1400} r={460} c={EMBER} o={0.7} />
    {Array.from({ length: 12 }, (_, i) => { const k = ((t * 0.03 + i / 12) % 1); return <circle key={i} cx={540 + (random(`f25${i}`) - 0.5) * 300} cy={1600 - k * 900} r={6} fill={EMBER2} opacity={1 - k} style={scr} />; })}
    <Title t={t - 2} lines={['STRAIGHT', 'TO HELL']} y={410} size={110} color={EMBER2} />
  </g>
);

// ---------------------------------------------------------------- the ban and the run
export const S26: S = ({ t }) => (   // 1930s newspaper: KRAMPUS BANNED
  <g>
    <Bg id="26" top="#1A1A1A" bot="#3A3A3A" />
    <g transform={`translate(540 940) rotate(${-4 + (1 - eout(clamp(t / 10))) * 30}) scale(${0.6 + 0.4 * eout(clamp(t / 10))})`}>
      <rect x={-420} y={-560} width={840} height={1120} fill="#E8E0D0" stroke={INK} strokeWidth={6} />
      <rect x={-420} y={-560} width={840} height={40} fill={CR} /><rect x={-420} y={-520} width={840} height={40} fill="#FFF" /><rect x={-420} y={-480} width={840} height={40} fill={CR} />
      <text y={-360} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={110} fill={INK}>KRAMPUS</text>
      <text y={-240} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={110} fill={CR}>BANNED</text>
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i % 2 ? 20 : -380} y={-160 + Math.floor(i / 2) * 60} width={360} height={14} fill="#8A8A8A" />)}
    </g>
    <Title t={t - 4} lines={['THE 1930s']} y={410} size={96} color="#FFFFFF" />
  </g>
);
export const S27: S = ({ t }) => (   // a red DEVIL'S WORK stamp slams on a Krampus poster
  <g>
    <Bg id="27" top="#100808" bot="#2A1414" />
    <rect x={240} y={420} width={600} height={900} fill="#D8C8A8" stroke={INK} strokeWidth={8} />
    <g transform="translate(540 1200) scale(1.0)"><Kram x={0} feet={0} t={t} pose="shrug" look={[0, 0.3]} shadow={false} /></g>
    <g transform={`translate(540 880) rotate(-16) scale(${t < 10 ? 2.4 - t * 0.14 : 1})`} opacity={t < 4 ? 0 : 1}>
      <rect x={-320} y={-80} width={640} height={160} rx={12} fill="none" stroke={CR} strokeWidth={14} />
      <text y={36} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={96} fill={CR}>DEVIL'S WORK</text>
    </g>
  </g>
);
export const S28: S = ({ t }) => (   // IT DIDN'T WORK: he tears through the poster, grinning
  <g>
    <Bg id="28" top="#06080E" bot="#1A2234" />
    <Kram x={540} feet={1500} t={t} s={1.9} pose="shock" look={[0, 0.2]} />
    {[-1, 1].map((d) => <path key={d} d={`M ${540 + d * (20 + t * 12)} 300 L ${540 + d * (60 + t * 14)} 700 L ${540 + d * (10 + t * 12)} 1000 L ${540 + d * (70 + t * 14)} 1500 L ${d * 1400} 1500 L ${d * 1400} 300 Z`} fill="#D8C8A8" stroke="#8A7A5A" strokeWidth={4} />)}
    <Title t={t - 2} lines={["IT DIDN'T", 'WORK.']} y={410} size={120} color={GOAT} />
  </g>
);
export const S29: S = ({ t }) => (   // today: a parade of Krampus costumes with torches
  <g>
    <Alps t={t} id="29" moon={false} />
    {Array.from({ length: 5 }, (_, i) => <g key={i}><Glow x={120 + i * 220} y={GY - 300} r={120} c={EMBER} o={0.4} /></g>)}
    {Array.from({ length: 5 }, (_, i) => <Kram key={i} x={((i * 240 + t * 3) % 1300) - 100} feet={GY + 60 + (i % 2) * 30} t={t + i * 11} s={0.85} pose={i % 2 ? 'raise' : 'hold'} rim={EMBER2} look={[1, 0]} hold={<g><line x1={0} y1={0} x2={0} y2={-120} stroke={WOOD} strokeWidth={8} /><ellipse cx={0} cy={-140} rx={14} ry={26} fill={EMBER} /></g>} />)}
    <Tag t={t - 4} text="TODAY" x={540} y={400} c={EMBER2} />
  </g>
);
export const S30: S = ({ t }) => (   // map of the Alps: Austria, Bavaria, northern Italy
  <g>
    <Bg id="30" top="#140E08" bot="#3A2414" />
    <g transform="translate(540 900) rotate(-2)">
      <rect x={-440} y={-480} width={880} height={960} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <path d="M -380 -200 L -100 -260 L 120 -200 L 360 -240 L 380 -40 L 100 20 L -200 -10 L -380 -60 Z" fill={CR} opacity={0.35 * clamp(t / 8)} stroke="#6A5A3A" strokeWidth={4} />
      <path d="M -380 -420 L -60 -420 L -100 -260 L -380 -200 Z" fill={GOLD} opacity={0.35 * clamp((t - 10) / 8)} stroke="#6A5A3A" strokeWidth={4} />
      <path d="M -300 -10 L 100 20 L 160 320 L -160 380 Z" fill="#3A8A4A" opacity={0.35 * clamp((t - 22) / 8)} stroke="#6A5A3A" strokeWidth={4} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-320 + i * 66} -40 l 30 -60 l 30 60`} fill="none" stroke="#5A4A32" strokeWidth={4} />)}
      <text x={60} y={-110} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill="#2A1E12">AUSTRIA</text>
      <text x={-230} y={-310} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={48} fill="#2A1E12">BAVARIA</text>
      <text x={-20} y={220} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={44} fill="#2A1E12">N. ITALY</text>
    </g>
  </g>
);
export const S31: S = ({ t }) => (   // the Krampus run: rigged runners pound through the snow
  <g>
    <Bg id="31" top="#0A0406" bot="#2A1414" />
    <Glow x={540} y={900} r={560} c={EMBER} o={0.3} />
    <Pines base={1180} seed="p31" c="#140808" />
    <rect x={-300} y={1180} width={W + 600} height={900} fill="#C8D4E8" />
    {[0, 1, 2].map((i) => <KramRig key={i} x={-200 + i * 260 + t * 9} floor={1280 + i * 40} s={0.9 + i * 0.08} t={t + i * 7} pose={run(t * 9 + i * 60)} face="angry" rim={EMBER2} />)}
    <Snow t={t} seed="s31" fast={2} />
    <Title t={t - 2} lines={['THE KRAMPUS', 'RUN']} y={410} size={100} color={EMBER2} />
  </g>
);
export const S32: S = ({ t }) => (   // a carver chisels a wooden mask at his bench
  <g>
    <Bg id="32" top="#1A1008" bot="#4A2E14" />
    <Glow x={600} y={900} r={460} c={GOLD} o={0.3} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#2A1A0C" />
    <rect x={380} y={1080} width={640} height={40} fill={WOOD} stroke={INK} strokeWidth={6} />
    <g transform="translate(720 1000)">
      <path d="M -110 -60 Q -120 80 0 110 Q 120 80 110 -60 Q 0 -110 -110 -60 Z" fill="#B07A4A" stroke={INK} strokeWidth={6} />
      {[-1, 1].map((d) => <path key={d} d={`M ${d * 60} -70 Q ${d * 150} -140 ${d * 130} -230 Q ${d * 110} -160 ${d * 40} -90 Z`} fill="#8A5A30" stroke={INK} strokeWidth={5} />)}
      {[-1, 1].map((d) => <ellipse key={d} cx={d * 40} cy={-10} rx={22} ry={14} fill="#2A1A0C" />)}
      <path d="M -40 50 L 40 50 L 30 70 L -30 70 Z" fill="#2A1A0C" />
    </g>
    {Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.05 + i / 6) % 1); return <path key={i} d="M 0 0 q 6 -8 12 0" stroke="#D8A86A" strokeWidth={4} fill="none" transform={`translate(${640 + k * 80} ${960 - k * 120 + i * 6}) rotate(${k * 200})`} opacity={1 - k} />; })}
    <T x={330} feet={1300} t={t} s={1.35} pose="hold" face="neutral" kind="worker" hair="beard" seed="carv" rim={GOLD} look={[1, 0.6]} hold={<g transform={`rotate(${Math.sin(t * 0.8) * 12})`}><rect x={0} y={-8} width={90} height={16} fill="#8A8A90" /><rect x={-40} y={-12} width={40} height={24} fill={WOOD2} /></g>} />
    <Tag t={t - 4} text="CARVED BY HAND" x={540} y={400} c={GOLD} />
  </g>
);
export const S33: S = ({ t }) => (   // AND THE BELLS?
  <g>
    <Bg id="33" top="#0A0806" bot="#2A1E14" />
    <Bell x={540} y={760} t={t} s={2.6} />
    <Waves x={540} y={980} amp={1} t={t} />
    <Title t={t - 2} lines={['THE BELLS?']} y={410} size={120} color={GOLD} />
  </g>
);
export const S34: S = ({ t }) => (   // an empty snowy corner, bell sounds ringing around it
  <g>
    <Alps t={t} id="34" peaks={false} />
    <rect x={760} y={400} width={600} height={900} fill="#0A0E18" />
    <Waves x={760} y={900} amp={1} t={t} />
    <T x={260} feet={GY + 140} t={t} s={1.1} pose="cover" face="scared" kind="dress" hair="long" seed="girl" rim={ICE} accent="#E87AA8" iris="#5A8A4A" look={[1, 0]} />
    <Tag t={t - 4} text="BEFORE YOU SEE HIM" x={540} y={330} c={GOLD} />
  </g>
);
export const S35: S = ({ t }) => (   // 1800s: a card sealed in an envelope with a stamp
  <g>
    <Bg id="35" top="#2A1A10" bot="#5A3A1A" />
    <Glow x={540} y={900} r={460} c={GOLD} o={0.3} />
    <g transform="translate(540 960) rotate(-4)">
      <rect x={-400} y={-260} width={800} height={520} fill="#E8D8B0" stroke={INK} strokeWidth={8} />
      <path d="M -400 -260 L 0 40 L 400 -260" fill="none" stroke="#8A7A5A" strokeWidth={6} />
      <rect x={260} y={-220} width={100} height={120} fill={CR} stroke="#FFF" strokeWidth={6} strokeDasharray="8 6" />
      <circle cx={0} cy={40} r={50 * popIn(t - 10, 6)} fill={CR} />
      {[0, 1, 2].map((i) => <rect key={i} x={-300} y={100 + i * 40} width={360 - i * 60} height={14} fill="#5A4A32" opacity={0.6} />)}
    </g>
    <Title t={t - 2} lines={['THE 1800s']} y={410} size={110} color={GOLD} />
  </g>
);
export const S36: S = ({ t }) => <g><Bg id="36" top="#1A1008" bot="#3A2414" /><Card x={540} y={900} s={0.95} rot={-3 + Math.sin(t * 0.05) * 1} title="Gruß vom Krampus!" t={t} /></g>;
export const S37: S = ({ t }) => <g><Bg id="37" top="#14080A" bot="#3A1418" /><Card x={540} y={940} s={0.9} rot={4} title="Greetings!" t={t} basket /><Tag t={t - 2} text="GREETINGS FROM KRAMPUS" x={540} y={330} c={GOLD} s={46} /></g>;

// ---------------------------------------------------------------- ending
export const S38: S = ({ t }) => (   // A DEMON?
  <g>
    <Bg id="38" top="#140206" bot="#4A0A14" />
    <Glow x={540} y={900} r={540} c={CR} o={0.4} />
    <Kram x={540} feet={1700} t={t} s={2.3} pose="shock" look={[0, 0.3]} rim={CR} />
    <Title t={t - 2} lines={['A DEMON?']} y={410} size={130} color={CR} />
  </g>
);
export const S39: S = ({ t }) => (   // OR THE OLDEST TRICK? a mum points at a Krampus picture, the kid behaves
  <g>
    <Bg id="39" top="#2A1A10" bot="#5A3A1A" />
    <Glow x={540} y={900} r={460} c={GOLD} o={0.35} />
    <rect x={430} y={440} width={220} height={280} fill="#D8C8A8" stroke={GOLD} strokeWidth={14} />
    <g transform="translate(540 700) scale(0.4)"><Kram x={0} feet={0} t={t} pose="stand" shadow={false} /></g>
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#3A2414" />
    <T x={260} feet={1350} t={t} s={1.35} pose="point" face="smug" kind="dress" hair="bun" seed="mum" rim={GOLD} accent={CR} look={[1, -0.6]} />
    <T x={800} feet={1350} t={t} s={0.85} flip sit pose="lap" face="worried" kind="tunic" hair="spiky" seed="bad" rim={GOLD} look={[-1, -0.6]} />
    <ellipse cx={800} cy={1350 - 420 * 0.85 - 70} rx={50} ry={10} fill="none" stroke={GOLD} strokeWidth={6} opacity={clamp((t - 20) / 10)} />
    <Title t={t - 2} lines={['OR A TRICK?']} y={410} size={110} color={GOLD} />
  </g>
);
export const S40: S = ({ t }) => (   // this December: a modern house with Christmas lights
  <g>
    <Bg id="40" top="#040814" bot="#1A2A4A" />
    <Moon x={820} y={420} r={80} />
    <g transform="translate(540 1220)">
      <rect x={-300} y={-400} width={600} height={400} fill="#1A2030" />
      <path d="M -350 -400 L 0 -640 L 350 -400 Z" fill="#141A26" />
      <path d="M -350 -400 L 0 -640 L 350 -400 L 330 -384 L 0 -610 L -330 -384 Z" fill={SNOW} />
      {Array.from({ length: 14 }, (_, i) => { const k = i / 13, x = lerp(-350, 350, k), y = -400 - (1 - Math.abs(k - 0.5) * 2) * 240; return <circle key={i} cx={x} cy={y + 10} r={10} fill={[CR, GOLD, '#3A8AFF', '#3ACA6A'][i % 4]} opacity={0.5 + 0.5 * Math.sin(t * 0.3 + i)} />; })}
      {[-180, 180].map((x) => <rect key={x} x={x - 60} y={-320} width={120} height={120} fill={EMBER} opacity={0.85} />)}
      <rect x={-50} y={-180} width={100} height={180} fill="#5A1A1A" />
      <circle cx={0} cy={-210} r={34} fill="none" stroke="#2A6A3A" strokeWidth={14} />
    </g>
    <rect x={-300} y={1220} width={W + 600} height={800} fill="#C8D4E8" />
    <Snow t={t} seed="s40" />
    <Tag t={t - 4} text="THIS DECEMBER" x={540} y={400} c={GOLD} />
  </g>
);
export const S41: S = ({ t }) => (   // inside, by the front door: a horned shadow in the crack under it
  <g>
    <Bg id="41" top="#140C08" bot="#2A1A10" />
    <rect x={300} y={360} width={480} height={940} fill="#4A2A1A" stroke={INK} strokeWidth={10} />
    <circle cx={720} cy={860} r={18} fill={GOLD} />
    <rect x={300} y={1300} width={480} height={18} fill="#9FD0FF" opacity={0.5} />
    <g opacity={0.9}><rect x={380 + Math.sin(t * 0.1) * 20} y={1300} width={60} height={18} fill="#000" /><rect x={600 + Math.sin(t * 0.1) * 20} y={1300} width={60} height={18} fill="#000" /></g>
    <rect x={-300} y={1318} width={W + 600} height={800} fill="#2A1A10" />
    <Waves x={540} y={800} amp={0.8} t={t} c={GOLD} />
    <Tag t={t - 4} text="CHAINS AND BELLS" x={540} y={370} c={GOLD} />
  </g>
);
export const S42: S = ({ t }) => (   // HOPE YOU'VE BEEN GOOD: his face at the frosty window
  <g>
    <Bg id="42" top="#040814" bot="#14203A" />
    <rect x={180} y={420} width={720} height={900} fill="#0C1830" />
    <g transform={`translate(0 ${Math.max(0, 300 - t * 20)})`}><Kram x={540} feet={1900} t={t} s={2.4} pose="stand" look={[0, 0.2]} /></g>
    <path d="M 180 420 H 900 V 1320 H 180 Z M 540 420 V 1320 M 180 870 H 900" stroke="#3A2414" strokeWidth={30} fill="none" />
    <rect x={180} y={420} width={720} height={900} fill="#C8E0F8" opacity={0.12} />
    <rect x={-300} y={1320} width={W + 600} height={800} fill="#2A1A10" />
    <Title t={t - 2} lines={["HOPE YOU'VE", 'BEEN GOOD']} y={410} size={96} color={SNOW} />
  </g>
);
export const S43: S = ({ t }) => (   // end card: on the rooftop under the moon
  <g>
    <Bg id="43" top="#030610" bot="#1A2A4A" />
    <Moon x={540} y={680} r={280} c="#E8F0F8" />
    <path d="M -300 1400 L 200 1100 L 880 1100 L 1380 1400 Z" fill="#141A26" />
    <path d="M 200 1100 L 880 1100 L 880 1120 L 200 1120 Z" fill={SNOW} />
    <KramRig x={540} floor={1100} s={1.0} t={t} pose={stand(t / 30, 'roof')} face="sly" />
    <rect x={-300} y={1400} width={W + 600} height={700} fill="#0A0E18" />
    <Snow t={t} seed="s43" />
    <Title t={t - 4} lines={['FOLLOW FOR', 'PART 6']} y={410} size={100} color={CR} />
  </g>
);
export const S44: S = ({ t }) => (   // only yellow goat eyes and the curve of horns in the dark
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#010204" />
    <g opacity={clamp(1 - (t - 60) / 20)}>
      {[-1, 1].map((d) => <path key={d} d={`M ${540 + d * 70} 760 Q ${540 + d * 260} 640 ${540 + d * 220} 420`} stroke="#14161C" strokeWidth={30} fill="none" strokeLinecap="round" />)}
      {[-90, 90].map((d) => <g key={d}><ellipse cx={540 + d} cy={860} rx={44} ry={t % 70 < 4 ? 3 : 30} fill={GOAT} />{t % 70 >= 4 ? <rect x={540 + d - 22} y={852} width={44} height={14} rx={6} fill="#000" /> : null}</g>)}
    </g>
    <Glow x={540} y={860} r={260} c={GOAT} o={0.15} />
    <Title t={t - 2} lines={['SLEEP', 'TIGHT.']} y={410} size={110} color={SNOW} />
  </g>
);
