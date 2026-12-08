import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import { Rig, walk, run, bend, stand, mix } from '../rig-test/rig';
import { W, INK, EMBER, EMBER2, BONE, WOOD, WOOD2, scr, clamp, lerp, ease, eout, popIn, Bg, Stars, Moon, Fog, Glow, Title, Tag, Candle } from '../baba-yaga/kit';
import words from './words.json';

// "The Banshee" (Grimfolk dark legends, part 4). First episode with the detailed toons (`detail`) and the muscle rig
// (`Rig` with `muscle`, clothes, hair and veil) for every walk, bend and run. The banshee is a black silhouette with a
// spectral green-silver rim and red eyes; Ireland is moonlit green, the accent crimson.

type S = React.FC<ShotProps>;
const SPEC = '#A8F0C8', SILV = '#D8E4EC', CR = '#E0344E', GRN = '#2A5A3A', MOSS = '#16301E', GOLD = '#F2C25A', TEAL = '#7FD8E8';
const GY = 1180;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type TP = React.ComponentProps<typeof Toon>;
/** The detailed toon (Grimfolk default from part 4 on). */
const T: React.FC<TP> = (p) => <Toon detail iris="#6A4A2A" {...p} />;
const glowF = (c: string, r = 14) => ({ filter: `drop-shadow(0 0 ${r}px ${c})` });

// ---------------------------------------------------------------- characters
/** The banshee as a detailed toon: long hair, hooded cloak, red eyes, a spectral glow. */
const Ban: React.FC<Omit<TP, 'kind' | 'hair' | 'hat'> & { hood?: boolean; o?: number }> = ({ hood = true, o = 1, ...p }) => (
  <g opacity={o} style={glowF('rgba(168,240,200,0.75)')}>
    <T kind="dress" hair="long" hat={hood ? 'hood' : 'none'} seed="ban" rim={SPEC} accent={SILV} iris={CR} {...p} />
  </g>
);
/** The banshee on the muscle rig: dress, hood and a trailing veil, long hair; glides with mist at the feet. */
const BanRig: React.FC<{ x: number; floor: number; s?: number; t: number; pose: ReturnType<typeof stand>; dir?: number; face?: 'sad' | 'shock' | 'scared' | 'neutral' | 'angry'; mist?: boolean; o?: number }> = ({ x, floor, s = 1, t, pose, dir = 1, face = 'sad', mist = true, o = 1 }) => (
  <g opacity={o}>
    <g style={glowF('rgba(168,240,200,0.75)')}><Rig x={x} floor={floor} s={s} t={t / 30} pose={pose} dir={dir} face={face} look={[1, 0.2]} rim={SPEC} seed="banR" muscle kind="dress" hair="long" hat="hood" veil accent={SILV} iris={CR} /></g>
    {mist ? <g filter="url(#gsB12)" opacity={0.7}>{[0, 1, 2].map((k) => <ellipse key={k} cx={x + (k - 1) * 80 * s + Math.sin(t * 0.05 + k) * 20} cy={floor - 20 * s} rx={150 * s} ry={40 * s} fill={SPEC} opacity={0.35} />)}</g> : null}
  </g>
);
/** A ghost in white with red hair (Lady Fanshawe's apparition): an inverted toon plus a red hair mask around the face. */
const RedGhost: React.FC<{ x: number; feet: number; s?: number; t: number; face?: TP['face']; pose?: TP['pose'] }> = ({ x, feet, s = 1, t, face = 'scared', pose = 'stand' }) => {
  const hy = feet - 398 * s, sw = Math.sin(t * 0.07) * 6 * s;
  const L = (d: number) => `M ${x + d * 60 * s} ${hy + 10 * s} Q ${x + d * (86 * s) + sw} ${hy + 120 * s} ${x + d * 74 * s + sw * 1.4} ${hy + 205 * s} Q ${x + d * 56 * s + sw} ${hy + 190 * s} ${x + d * 44 * s + sw} ${hy + 200 * s} Q ${x + d * 40 * s} ${hy + 110 * s} ${x + d * 34 * s} ${hy + 50 * s} Z`;
  return (
    <g>
      <circle cx={x} cy={feet - 260 * s} r={320 * s} fill="#FFFFFF" opacity={0.15} filter="url(#gsB48)" style={scr} />
      <g style={{ filter: 'invert(0.93) drop-shadow(0 0 16px rgba(255,255,255,0.8))' }}><Toon detail kind="dress" hair="long" seed="fan" rim="#202020" iris="#1FE0E0" shadow={false} x={x} feet={feet} t={t} s={s} pose={pose} face={face} look={[0, 0.2]} /></g>
      <path fillRule="evenodd" d={`M ${x - 62 * s} ${hy + 72 * s} Q ${x - 72 * s} ${hy - 72 * s} ${x} ${hy - 68 * s} Q ${x + 72 * s} ${hy - 72 * s} ${x + 62 * s} ${hy + 72 * s} L ${x + 50 * s} ${hy + 40 * s} Q ${x + 54 * s} ${hy - 52 * s} ${x} ${hy - 52 * s} Q ${x - 54 * s} ${hy - 52 * s} ${x - 50 * s} ${hy + 40 * s} Z`} fill="#C8362A" />
      <path d={`${L(-1)} ${L(1)}`} fill="#C8362A" />
      {[-1, 1].map((d) => <path key={d} d={`M ${x + d * 30 * s} ${hy - 60 * s} Q ${x + d * 70 * s} ${hy} ${x + d * 64 * s + sw} ${hy + 180 * s}`} stroke="#7A1A14" strokeWidth={3 * s} fill="none" />)}
    </g>
  );
};

// ---------------------------------------------------------------- places
const Hills: React.FC<{ t: number; id: string; top?: string; bot?: string; moon?: [number, number, number]; base?: number; day?: boolean }> = ({ t, id, top = '#040A10', bot = '#1A3A3A', moon = [780, 480, 110], base = GY, day }) => (
  <g>
    <Bg id={id} top={top} bot={bot} />
    {!day ? <Stars t={t} n={60} /> : null}
    {moon[2] > 0 ? <Moon x={moon[0]} y={moon[1]} r={moon[2]} c={day ? '#FFE8C0' : undefined} /> : null}
    <path d={`M -300 ${base - 220} Q 100 ${base - 380} 420 ${base - 250} Q 700 ${base - 140} 1000 ${base - 300} Q 1200 ${base - 360} 1400 ${base - 260} L 1400 ${base} L -300 ${base} Z`} fill={day ? '#5A7A5A' : '#0E2018'} />
    <path d={`M -300 ${base - 90} Q 300 ${base - 200} 700 ${base - 110} Q 1000 ${base - 50} 1400 ${base - 140} L 1400 ${base} L -300 ${base} Z`} fill={day ? '#3A5A3A' : '#0A1810'} />
    <Fog y={base - 120} t={t} o={0.3} c={day ? '#FFFFFF' : '#A8D8C8'} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-100 + i * 300} ${base - 60 - (i % 2) * 30} l 600 ${20 - (i % 3) * 10}`} stroke={day ? '#4A3A2A' : '#05100A'} strokeWidth={5} strokeDasharray="30 8" opacity={0.6} />)}
    <rect x={-300} y={base} width={W + 600} height={900} fill={day ? '#2A4A2A' : '#060E0A'} />
  </g>
);
/** A thatched cottage; `win` 0..1 lights its window. */
const Cottage: React.FC<{ x: number; base: number; s?: number; t: number; win?: number; smoke?: boolean }> = ({ x, base, s = 1, t, win = 1, smoke = true }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    {smoke ? Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.01 + i / 6) % 1); return <circle key={i} cx={150 + k * 60 + Math.sin(t * 0.05 + i) * 10} cy={-420 - k * 260} r={18 + k * 40} fill="#8A9AA0" opacity={(1 - k) * 0.35} filter="url(#gsB6)" />; }) : null}
    <rect x={-240} y={-240} width={480} height={240} fill="#C8C0B0" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-230 + (i % 4) * 118} y={-226 + Math.floor(i / 4) * 74} width={60} height={30} rx={8} fill="#B0A898" />)}
    <path d="M -290 -230 Q -250 -430 0 -450 Q 250 -430 290 -230 Q 0 -200 -290 -230 Z" fill="#8A6A3A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-260 + i * 40} -232 L ${-240 + i * 34} -400`} stroke="#6A4A22" strokeWidth={4} />)}
    <rect x={120} y={-470} width={60} height={110} fill="#8A8070" stroke={INK} strokeWidth={6} />
    <rect x={-50} y={-150} width={100} height={150} fill="#3A2414" stroke={INK} strokeWidth={6} />
    <rect x={-190} y={-170} width={90} height={80} fill={win > 0 ? EMBER : '#14181E'} opacity={0.4 + 0.6 * win} stroke={INK} strokeWidth={6} />
    <path d="M -145 -170 V -90 M -190 -130 H -100" stroke={INK} strokeWidth={5} />
    {win > 0 ? <Glow x={-145} y={-130} r={160} c={EMBER} o={0.35 * win} /> : null}
  </g>
);
const Castle: React.FC<{ x: number; base: number; s?: number; c?: string; win?: boolean }> = ({ x, base, s = 1, c = '#0C1418', win = true }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`} fill={c}>
    <rect x={-260} y={-480} width={520} height={480} />
    <rect x={-120} y={-720} width={240} height={260} />
    {[-260, 160].map((xx) => <g key={xx}><rect x={xx} y={-620} width={100} height={620} />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={xx + k * 26} y={-650} width={16} height={34} />)}</g>)}
    {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-120 + k * 32} y={-752} width={18} height={36} />)}
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-260 + k * 46} y={-510} width={26} height={34} />)}
    <path d="M -50 0 L -50 -130 Q 0 -190 50 -130 L 50 0 Z" fill="#05080A" />
    {win ? [[-30, -620], [190, -440], [-200, -300]].map(([xx, yy], i) => <g key={i}><rect x={xx} y={yy} width={30} height={50} rx={15} fill={i === 0 ? '#D8E8F0' : EMBER} opacity={0.9} /></g>) : null}
  </g>
);
const Graves: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} top="#06080E" bot="#22303A" />
    <Moon x={540} y={560} r={180} />
    <Fog y={1080} t={t} o={0.5} c="#C8D8E0" />
    {[[180, 1150, 1], [420, 1100, 0.8], [700, 1130, 0.9], [940, 1170, 1.1], [300, 1280, 1.3], [820, 1300, 1.2]].map(([x, y, sc], i) => <g key={i} transform={`translate(${x} ${y}) scale(${sc})`} fill="#0A1014" stroke="#3A4A50" strokeWidth={3}>
      <rect x={-22} y={-260} width={44} height={260} /><rect x={-80} y={-200} width={160} height={40} />
      <circle cx={0} cy={-180} r={50} fill="none" strokeWidth={14} stroke="#0A1014" />
      <circle cx={0} cy={-180} r={50} fill="none" strokeWidth={2} />
    </g>)}
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#060A0C" />
  </g>
);
const Waves: React.FC<{ x: number; y: number; amp: number; t: number; c?: string }> = ({ x, y, amp, t, c = SPEC }) => (
  <g transform={`translate(${x} ${y})`} style={scr}>
    {[0, 1, 2, 3].map((k) => { const r = 60 + ((t * 3 + k * 40) % 160); return <g key={k}>{[-1, 1].map((d) => <path key={d} d={`M ${d * r * 0.7} ${-r} A ${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${d * r * 0.7} ${r}`} stroke={c} strokeWidth={6 * amp + 2} fill="none" opacity={(1 - (r - 60) / 160) * amp} />)}</g>; })}
  </g>
);
const Crest: React.FC<{ x: number; y: number; name: string; c: string; t: number; s?: number }> = ({ x, y, name, c, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * popIn(t, 6)})`}>
    <path d="M -110 -130 L 110 -130 L 110 20 Q 110 110 0 150 Q -110 110 -110 20 Z" fill={c} stroke={INK} strokeWidth={8} />
    <path d="M -110 -40 L 110 -40" stroke={GOLD} strokeWidth={10} />
    <path d="M 0 -110 L 20 -70 L 0 -30 L -20 -70 Z" fill={GOLD} />
    <path d="M -40 10 Q 0 -20 40 10 Q 0 60 -40 10 Z" fill={GOLD} />
    <rect x={-150} y={160} width={300} height={56} rx={8} fill={BONE} stroke={INK} strokeWidth={5} />
    <text y={200} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={36} fill={INK}>{name}</text>
  </g>
);
const Bed: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s = 1 }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x={-300} y={-160} width={600} height={140} rx={12} fill="#5A3A5A" stroke={INK} strokeWidth={8} />
    <rect x={-330} y={-340} width={40} height={340} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={290} y={-260} width={40} height={260} fill={WOOD} stroke={INK} strokeWidth={6} />
    <rect x={-300} y={-200} width={140} height={60} rx={24} fill="#E8E0D0" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------- hook and who
export const S1: S = ({ t }) => (   // inside a dark cottage: at the window, the banshee screams
  <g>
    <Bg id="1" top="#04080C" bot="#10201E" />
    <g>
      <rect x={160} y={300} width={760} height={900} fill="#0C2020" />
      <Moon x={760} y={460} r={110} c="#E0F0E8" />
      <Fog y={1000} t={t} o={0.4} c={SPEC} />
      <Ban x={540} feet={1500} t={t} s={1.7} pose="shock" face="scared" look={[0, 0]} />
      <Waves x={540} y={780} amp={1} t={t} />
      <path d="M 160 300 H 920 V 1200 H 160 Z M 540 300 V 1200 M 160 750 H 920" stroke="#2A1A10" strokeWidth={34} fill="none" />
    </g>
    <rect x={-300} y={1200} width={W + 600} height={900} fill="#0A0806" />
    <Candle x={860} y={1280} t={t} s={1.0} />
    <Title t={t + 8} lines={['SOMEONE', 'WILL DIE']} y={400} size={120} color={SPEC} kicker="IF YOU HEAR HER SCREAM" />
  </g>
);
export const S2: S = ({ t }) => (   // the family asleep around the dying fire
  <g>
    <Bg id="2" top="#120A06" bot="#2A1A10" />
    <Glow x={540} y={1150} r={520} c={EMBER} o={0.35} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#140C08" />
    <path d="M 420 1250 L 420 1050 L 660 1050 L 660 1250" fill="#2A1A10" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={500 + i * 22} cy={1230 - Math.abs(Math.sin(t * 0.2 + i)) * 30} rx={14} ry={30} fill={i % 2 ? EMBER : EMBER2} opacity={0.85} />)}
    <T x={190} feet={1340} t={t} s={1.15} sit pose="lap" face="sleep" kind="tunic" hair="beard" seed="pa" rim={EMBER2} />
    <T x={860} feet={1340} t={t} s={1.05} sit flip pose="lap" face="sleep" kind="dress" hair="bun" seed="ma" rim={EMBER2} accent={CR} />
    <T x={620} feet={1420} t={t} s={0.65} sit pose="lap" face="sleep" kind="tunic" hair="short" seed="kid" rim={EMBER2} />
    <Tag t={t - 4} text="YOUR FAMILY" x={540} y={400} c={EMBER2} />
  </g>
);
export const S3: S = ({ t }) => (   // the name: she stands on a sea cliff, hair and veil streaming
  <g>
    <Bg id="3" top="#030810" bot="#16303A" />
    <Moon x={540} y={760} r={330} c="#D8F0E8" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -300 ${1250 + i * 60} q 300 ${-20 + Math.sin(t * 0.1 + i) * 8} 600 0 t 600 0 t 600 0`} stroke="#2A4A50" strokeWidth={4} fill="none" />)}
    <path d="M -300 1300 L 300 1240 L 520 1270 L 700 1400 L 700 2000 L -300 2000 Z" fill="#050A0C" />
    <BanRig x={420} floor={1262} s={1.5} t={t} pose={stand(t / 30, 'b3')} face="sad" mist={false} />
    <Title t={t - 6} lines={['THE BANSHEE']} y={330} size={124} color={SPEC} kicker="PART 4" />
  </g>
);
export const S4: S = ({ t }) => (   // close on her face: sorrow, not a monster
  <g>
    <Bg id="4" top="#030810" bot="#10242A" />
    <Glow x={540} y={760} r={480} c={SPEC} o={0.22} />
    <Ban x={540} feet={2020} t={t} s={3.2} pose="stand" face="sad" look={[0.2, 0.3]} />
    <Tag t={t - 6} text="NOT A MONSTER" x={540} y={400} s={56} c={SPEC} />
  </g>
);
export const S5: S = ({ t }) => (   // Ireland: green hills under the moon
  <g>
    <Hills t={t} id="5" />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={240 + i * 160} y={GY - 270 + (i % 2) * 20} width={50} height={120 + (i % 2) * 30} fill="#08120C" />)}
    <Title t={t - 4} lines={['IRELAND']} y={340} size={130} color={SPEC} />
  </g>
);
export const S6: S = ({ t }) => (   // the fairy mound: a grassy hill with a glowing stone door
  <g>
    <Bg id="6" top="#03060A" bot="#14302A" />
    <Stars t={t} n={70} />
    <path d="M -100 1200 Q 540 600 1180 1200 Z" fill="#12301E" stroke="#2A5A3A" strokeWidth={6} />
    <path d="M 450 1200 L 450 1000 L 630 1000 L 630 1200" fill="#06100A" stroke="#6A6A5A" strokeWidth={14} />
    <Glow x={540} y={1080} r={260} c={SPEC} o={0.6 + 0.2 * Math.sin(t * 0.2)} />
    {Array.from({ length: 14 }, (_, i) => { const k = ((t * 0.01 + i / 14) % 1); return <circle key={i} cx={540 + Math.sin(i * 2.4 + t * 0.03) * (60 + k * 300)} cy={1120 - k * 600} r={5} fill={SPEC} opacity={1 - k} style={scr} />; })}
    <rect x={-300} y={1200} width={W + 600} height={800} fill="#060E0A" />
    <Tag t={t - 4} text="BEAN SÍ = WOMAN OF THE FAIRY MOUND" x={540} y={400} s={38} c={SPEC} />
  </g>
);
export const S7: S = ({ t }) => (   // a village of thatched cottages, centuries ago
  <g>
    <Hills t={t} id="7" moon={[200, 440, 80]} />
    <Cottage x={250} base={GY + 40} s={0.7} t={t} />
    <Cottage x={780} base={GY + 10} s={0.55} t={t + 40} />
    <Cottage x={560} base={GY + 120} s={0.85} t={t + 20} />
    <Tag t={t - 4} text="FOR CENTURIES" x={540} y={400} />
  </g>
);
export const S8: S = ({ t }) => (   // an old storyteller by the hearth, a child listening
  <g>
    <Bg id="8" top="#120A06" bot="#3A2414" />
    <Glow x={300} y={1000} r={460} c={EMBER} o={0.4} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#180E08" />
    <T x={380} feet={1360} t={t} s={1.4} sit pose="talk" face="talk" kind="robe" hair="beard" seed="sto" rim={EMBER2} accent="#8A6A3A" look={[1, 0]} />
    <T x={800} feet={1360} t={t} s={0.85} sit flip pose="lap" face="worried" kind="tunic" hair="short" seed="lis" rim={EMBER2} look={[-1, -0.4]} />
    <Tag t={t - 4} text="THE SAME STORY" x={540} y={400} c={EMBER2} />
  </g>
);
export const S9: S = ({ t }) => (   // before a death: an old man in bed, the family keeps watch by candlelight
  <g>
    <Bg id="9" top="#0A0806" bot="#241810" />
    <Glow x={820} y={1000} r={360} c={EMBER} o={0.35} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#120C08" />
    <Bed x={460} base={1290} s={0.9} />
    <ellipse cx={270} cy={1090} rx={40} ry={34} fill={INK} stroke={EMBER2} strokeWidth={3} />
    <T x={780} feet={1300} t={t} s={1.25} pose="cover" face="sad" kind="dress" hair="bun" seed="dau" rim={EMBER2} accent={CR} look={[-1, 0.4]} />
    <Candle x={950} y={1180} t={t} s={1.0} />
    <Tag t={t - 4} text="BEFORE A DEATH" x={540} y={400} c={EMBER2} />
  </g>
);
export const S10: S = ({ t }) => (   // outside the cottage she walks past the lit window, weeping
  <g>
    <Hills t={t} id="10" moon={[820, 440, 90]} base={1300} />
    <Cottage x={640} base={1300} s={1.0} t={t} />
    <BanRig x={80 + t * 4.2} floor={1330} s={1.15} t={t} pose={walk(t * 3.6)} face="sad" />
    <Tag t={t - 4} text="A WOMAN WOULD CRY" x={540} y={400} c={SPEC} />
  </g>
);
export const S11: S = ({ t }) => (   // a pale young girl in a white shift
  <g>
    <Bg id="11" top="#04080E" bot="#14282A" />
    <Glow x={540} y={900} r={460} c={SPEC} o={0.3} />
    <Ban x={540} feet={1560} t={t} s={2.0} hood={false} pose="hold" face="sad" look={[0, 0.2]} />
    <Tag t={t - 4} text="A PALE YOUNG GIRL" x={540} y={400} c={SPEC} />
  </g>
);
export const S12: S = ({ t }) => (   // an old woman in a grey cloak shuffles across the moor
  <g>
    <Hills t={t} id="12" moon={[300, 460, 100]} top="#060A10" bot="#2A3A40" />
    <BanRig x={980 - t * 2.4} floor={GY + 120} s={1.3} t={t} pose={mix(walk(t * 2.2), { ...walk(t * 2.2), lean: 0.4, head: 0.1 }, 0.6)} dir={-1} face="sad" />
    <Tag t={t - 4} text="AN OLD WOMAN IN GREY" x={540} y={400} s={46} c={SILV} />
  </g>
);
export const S13: S = ({ t }) => (   // her long silver hair lifts in the wind
  <g>
    <Bg id="13" top="#04080E" bot="#1A2A30" />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-100 + i * 10} ${300 + i * 40} C ${300 + Math.sin(t * 0.08 + i) * 60} ${200 + i * 50} ${600 + Math.sin(t * 0.06 + i * 0.5) * 80} ${500 + i * 40} ${1200} ${300 + i * 45 + Math.sin(t * 0.1 + i) * 30}`} stroke={i % 3 ? SILV : '#FFFFFF'} strokeWidth={3 + (i % 4)} fill="none" opacity={0.55} />)}
    <Ban x={260} feet={2000} t={t} s={3.0} hood={false} pose="stand" face="sad" look={[1, -0.1]} />
    <Tag t={t - 4} text="LONG SILVER HAIR" x={600} y={420} c={SILV} />
  </g>
);
export const S14: S = ({ t }) => (   // eyes red from crying
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#020406" />
    {[-120, 120].map((d) => <g key={d}>
      <ellipse cx={540 + d} cy={860} rx={90} ry={t % 80 < 4 ? 6 : 64} fill="#F4E8E8" />
      {t % 80 >= 4 ? <><circle cx={540 + d} cy={866} r={40} fill={CR} /><circle cx={540 + d} cy={866} r={18} fill="#000" /><circle cx={528 + d} cy={850} r={8} fill="#FFF" /></> : null}
      <path d={`M ${540 + d - 80} ${880} Q ${540 + d} ${940} ${540 + d + 80} ${880}`} stroke={CR} strokeWidth={8} fill="none" opacity={0.6} />
      <path d={`M ${540 + d + 40} 930 q 6 ${40 + (t % 60)} -4 ${120 + (t % 60) * 2}`} stroke={TEAL} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>)}
    <Glow x={540} y={860} r={360} c={CR} o={0.2} />
    <Tag t={t - 4} text="RED FROM CRYING" x={540} y={460} c={CR} />
  </g>
);
export const S15: S = ({ t }) => (   // she passes a row of doors and stops at only one
  <g>
    <Bg id="15" top="#04080E" bot="#1A2A30" />
    <Moon x={860} y={420} r={80} />
    {Array.from({ length: 4 }, (_, i) => <g key={i}>
      <rect x={-20 + i * 290} y={760} width={270} height={460} fill="#141C20" stroke={INK} strokeWidth={6} />
      <rect x={60 + i * 290} y={960} width={110} height={260} fill={i === 3 ? '#3A1A14' : '#0A1014'} stroke={INK} strokeWidth={6} />
      <rect x={30 + i * 290} y={820} width={70} height={70} fill={i === 3 ? EMBER : '#0A1014'} opacity={0.9} />
    </g>)}
    <rect x={-300} y={1220} width={W + 600} height={900} fill="#06090C" />
    <BanRig x={Math.min(900, 60 + t * 6)} floor={1300} s={1.0} t={t} pose={t * 6 < 840 ? walk(t * 5) : stand(t / 30, 'st')} face="sad" />
    <Tag t={t - 4} text="NOT FOR EVERYONE" x={540} y={400} c={SPEC} />
  </g>
);
export const S16: S = ({ t }) => (   // an old family tree on parchment
  <g>
    <Bg id="16" top="#140E08" bot="#3A2414" />
    <g transform="translate(540 900) rotate(-2)">
      <rect x={-420} y={-520} width={840} height={1040} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <path d="M 0 440 L 0 -100 M 0 100 Q -200 40 -260 -120 M 0 100 Q 200 40 260 -120 M 0 -100 Q -100 -200 -150 -340 M 0 -100 Q 100 -200 150 -340" stroke="#5A3A1A" strokeWidth={14} fill="none" strokeLinecap="round" />
      {[[-260, -140], [260, -140], [-150, -360], [150, -360], [0, -120]].map(([x, y], i) => <g key={i} transform={`scale(${popIn(t - i * 4)})`}><circle cx={x} cy={y} r={50} fill="#C8B890" stroke="#5A3A1A" strokeWidth={6} /><path d={`M ${x - 18} ${y + 14} q 18 -30 36 0`} stroke="#5A3A1A" strokeWidth={5} fill="none" /><circle cx={x} cy={y - 10} r={12} fill="#5A3A1A" /></g>)}
    </g>
    <Tag t={t - 4} text="THE OLD FAMILIES" x={540} y={320} />
  </g>
);
export const S17: S = ({ t, f }) => (   // the crests: O'Neill, O'Brien
  <g>
    <Bg id="17" top="#0A0E10" bot="#1A2A24" />
    <Crest x={290} y={700} name="O'NEILL" c="#2A6A3A" t={t} />
    <Crest x={790} y={760} name="O'BRIEN" c={CR} t={since(f, "O'Briens")} />
  </g>
);
export const S18: S = ({ t, f }) => (   // the crests: O'Connor, O'Grady
  <g>
    <Bg id="18" top="#0A0E10" bot="#1A2A24" />
    <Crest x={290} y={820} name="O'CONNOR" c="#2A4A8A" t={t} />
    <Crest x={790} y={760} name="O'GRADY" c="#6A2A6A" t={since(f, "O'Gradys")} />
    <g opacity={0.8}><BanRig x={540} floor={560} s={0.6} t={t} pose={stand(t / 30, 'cr')} face="sad" mist /></g>
  </g>
);

// ---------------------------------------------------------------- Lady Fanshawe
export const S19: S = ({ t }) => (   // 1650s: a carriage crosses into Ireland
  <g>
    <Hills t={t} id="19" moon={[0, 0, 0]} day top="#6A7A9A" bot="#D8C8A8" />
    <g transform={`translate(${100 + t * 5} ${GY + 30})`}>
      <rect x={-140} y={-220} width={280} height={170} rx={20} fill="#1A1410" stroke={INK} strokeWidth={6} />
      <rect x={-90} y={-190} width={70} height={70} fill="#E8D8B0" />
      {[-90, 90].map((d) => <g key={d} transform={`translate(${d} -40) rotate(${t * 6})`}><circle r={46} fill="none" stroke={INK} strokeWidth={10} />{[0, 45, 90, 135].map((a) => <line key={a} x1={-44} y1={0} x2={44} y2={0} stroke={INK} strokeWidth={5} transform={`rotate(${a})`} />)}</g>)}
    </g>
    <Title t={t - 4} lines={['THE 1650s']} y={340} size={120} color="#FFFFFF" />
  </g>
);
export const S20: S = ({ t }) => (   // Lady Ann Fanshawe
  <g>
    <Bg id="20" top="#2A1A20" bot="#6A3A3A" />
    <Glow x={540} y={900} r={480} c={GOLD} o={0.3} />
    <rect x={160} y={360} width={760} height={1000} fill="none" stroke={GOLD} strokeWidth={30} />
    <T x={540} feet={1480} t={t} s={2.0} pose="hold" face="smug" kind="dress" hair="bun" seed="ann" rim={GOLD} accent={CR} iris="#4A6A8A" look={[0.4, 0]} />
    <Tag t={t - 4} text="LADY ANN FANSHAWE" x={540} y={300} c={GOLD} s={50} />
  </g>
);
export const S21: S = ({ t }) => (   // she walks up to an Irish castle at dusk
  <g>
    <Hills t={t} id="21" moon={[820, 440, 70]} top="#1A1A3A" bot="#8A5A5A" base={1300} />
    <Castle x={640} base={1300} s={0.85} />
    <Rig x={120 + t * 3.4} floor={1360} s={0.75} t={t / 30} pose={walk(t * 4.5)} face="neutral" rim={GOLD} seed="annR" muscle kind="dress" hair="bun" accent={CR} iris="#4A6A8A" />
    <Tag t={t - 4} text="AN IRISH CASTLE" x={540} y={400} />
  </g>
);
export const S22: S = ({ t }) => (   // midnight: she sits up in bed
  <g>
    <Bg id="22" top="#04060C" bot="#101828" />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#080A10" />
    <Bed x={540} base={1300} s={1.1} />
    <T x={300} feet={1150} t={t} s={1.15} sit pose={t > 12 ? 'shock' : 'lap'} face={t > 12 ? 'shock' : 'sleep'} kind="dress" hair="bun" seed="ann" rim={TEAL} accent={CR} iris="#4A6A8A" look={[1, -0.4]} />
    <path d="M 200 1170 Q 540 1120 860 1180 L 860 1250 L 200 1250 Z" fill="#4A5A8A" stroke={INK} strokeWidth={6} />
    <Tag t={t - 4} text="MIDNIGHT" x={540} y={400} s={60} c={TEAL} />
  </g>
);
export const S23: S = ({ t }) => (   // at the window: a woman in white with red hair
  <g>
    <Bg id="23" top="#04060C" bot="#101828" />
    <rect x={200} y={300} width={680} height={980} fill="#0A1830" />
    <Moon x={760} y={440} r={70} />
    <RedGhost x={540} feet={1380} s={1.6} t={t} face="sad" />
    <path d="M 200 300 H 880 V 1280 H 200 Z M 540 300 V 1280 M 200 760 H 880" stroke="#2A1E14" strokeWidth={30} fill="none" />
    <rect x={-300} y={1280} width={W + 600} height={800} fill="#080A10" />
    <Tag t={t - 4} text="A WOMAN IN WHITE" x={540} y={250} c="#FFFFFF" />
  </g>
);
export const S24: S = ({ t }) => (   // close: pale as death, wailing
  <g>
    <Bg id="24" top="#020408" bot="#0E1A28" />
    <Waves x={540} y={760} amp={1} t={t} c="#FFFFFF" />
    <RedGhost x={540} feet={2050} s={3.2} t={t} face="shock" pose="raise" />
    <Title t={t - 2} lines={['WAILING.']} y={330} size={120} color="#FFFFFF" />
  </g>
);
export const S25: S = ({ t }) => (   // morning: the host tells her at the table
  <g>
    <Bg id="25" top="#E8D0A8" bot="#B08A6A" />
    <rect x={640} y={300} width={300} height={460} fill="#FFF0C8" stroke="#6A4A2A" strokeWidth={20} />
    <Glow x={790} y={520} r={360} c="#FFE8B0" o={0.5} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#5A3A22" />
    <rect x={240} y={1060} width={600} height={40} fill={WOOD} stroke={INK} strokeWidth={6} />
    <T x={250} feet={1300} t={t} s={1.3} pose="talk" face="worried" kind="coat" hair="short" seed="host" rim="#FFE0A8" accent={CR} look={[1, 0]} />
    <T x={820} feet={1300} t={t} s={1.25} flip pose="cover" face="shock" kind="dress" hair="bun" seed="ann" rim="#FFE0A8" accent={CR} iris="#4A6A8A" look={[-1, 0]} />
    <Tag t={t - 4} text="IN THE MORNING" x={540} y={400} c="#5A3A22" />
  </g>
);
export const S26: S = ({ t }) => (   // a portrait draped in a black ribbon, a candle out
  <g>
    <Bg id="26" top="#0C0808" bot="#241818" />
    <rect x={240} y={420} width={600} height={760} fill="#3A2A1A" stroke={GOLD} strokeWidth={24} />
    <g transform="translate(0 -40)"><T x={540} feet={1240} t={0} s={1.3} pose="stand" face="neutral" kind="coat" hair="beard" seed="dead" rim={GOLD} shadow={false} /></g>
    <path d="M 240 420 L 360 420 L 240 540 Z M 840 420 L 720 420 L 840 540 Z" fill="#000" />
    <Candle x={540} y={1360} t={t} s={1.0} />
    <Tag t={t - 4} text="DIED IN THE NIGHT" x={540} y={330} c={CR} />
  </g>
);
export const S27: S = ({ t }) => (   // EVERY TIME: the same figure in window after window
  <g>
    <Bg id="27" top="#04060C" bot="#101828" />
    {Array.from({ length: 6 }, (_, i) => { const x = 220 + (i % 2) * 640 - (i % 2) * 0 + (i % 2 ? -340 : 0), y = 560 + Math.floor(i / 2) * 330; return <g key={i} opacity={clamp((t - i * 5) / 6)}>
      <rect x={x - 130} y={y - 130} width={260} height={280} fill="#0A1830" stroke="#2A1E14" strokeWidth={14} />
      <g transform={`translate(${x} ${y + 150}) scale(0.32)`}><RedGhost x={0} feet={0} t={t} face="sad" /></g>
    </g>; })}
    <Title t={t - 18} lines={['EVERY TIME.']} y={330} size={110} color="#FFFFFF" />
  </g>
);

// ---------------------------------------------------------------- keening, the washer, the comb
export const S28: S = ({ t }) => <g><Graves t={t} id="28" /><Tag t={t - 4} text="SOMETHING REAL" x={540} y={400} /></g>;
export const S29: S = ({ t }) => (   // a wake: women in shawls around the coffin
  <g>
    <Bg id="29" top="#0E0806" bot="#2A1810" />
    <Glow x={540} y={900} r={500} c={EMBER} o={0.3} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#140C08" />
    <path d="M 300 1250 L 340 1130 L 740 1130 L 780 1250 Z" fill={WOOD2} stroke={INK} strokeWidth={8} />
    {[[150, 1.1, false], [380, 1.0, false], [700, 1.0, true], [930, 1.1, true]].map(([x, sc, fl], i) => <T key={i} x={x as number} feet={1300} t={t + i * 13} s={sc as number} flip={fl as boolean} pose={i % 2 ? 'raise' : 'cover'} face={i % 2 ? 'shock' : 'sad'} kind="dress" hair="long" hat="hood" seed={`kw${i}`} rim={EMBER2} accent="#5A3A2A" look={[fl ? -1 : 1, 0.4]} />)}
    {[300, 640].map((x) => <Candle key={x} x={x} y={1130} t={t} s={0.8} />)}
    <Tag t={t - 4} text="WAILING OVER THE DEAD" x={540} y={380} c={EMBER2} />
  </g>
);
export const S30: S = ({ t }) => (   // close: a keening woman, sound rising from her
  <g>
    <Bg id="30" top="#0E0806" bot="#3A1E10" />
    <Waves x={540} y={720} amp={1} t={t} c={EMBER2} />
    <T x={540} feet={2000} t={t} s={3.0} pose="raise" face="shock" kind="dress" hair="long" hat="hood" seed="kw1" rim={EMBER2} accent="#5A3A2A" look={[0, -0.8]} />
  </g>
);
export const S31: S = ({ t }) => (   // KEENING
  <g>
    <Graves t={t} id="31" />
    {[[260, 1], [820, -1]].map(([x, d], i) => <T key={i} x={x} feet={1400} t={t} s={1.1} flip={d < 0} pose="cover" face="sad" kind="dress" hair="long" hat="hood" seed={`k3${i}`} rim="#C8D8E0" accent="#5A6A70" look={[d, 0.3]} />)}
    <Title t={t - 2} lines={['KEENING.']} y={330} size={130} color={SILV} />
  </g>
);
export const S32: S = ({ t }) => (   // Scotland: a loch between dark mountains
  <g>
    <Bg id="32" top="#0A1020" bot="#4A5A7A" />
    <path d="M -300 1100 L 100 600 L 340 900 L 600 500 L 900 880 L 1400 620 L 1400 1100 Z" fill="#141C2A" />
    <path d="M -300 1100 L 200 820 L 500 1000 L 800 760 L 1400 1100 Z" fill="#0E1420" />
    <rect x={-300} y={1100} width={W + 600} height={200} fill="#2A3A5A" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={200 + Math.sin(t * 0.1 + i) * 30} y={1120 + i * 28} width={680 - i * 60} height={4} fill="#8AA0C0" opacity={0.5} />)}
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#0A1018" />
    <Fog y={1080} t={t} o={0.4} c="#C8D8E8" />
    <Title t={t - 4} lines={['SCOTLAND']} y={340} size={120} color={SILV} />
  </g>
);
const Ford: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} top="#04080E" bot="#14242E" />
    <Moon x={820} y={440} r={90} />
    <path d="M -300 1000 Q 300 940 1400 1010 L 1400 1100 L -300 1100 Z" fill="#0A1418" />
    <rect x={-300} y={1100} width={W + 600} height={260} fill="#1A3A4A" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M -100 ${1120 + i * 34} q 200 ${-8 + Math.sin(t * 0.15 + i) * 6} 400 0 t 400 0 t 400 0`} stroke="#6A9AB0" strokeWidth={3} fill="none" opacity={0.5} />)}
    {[[160, 1120], [420, 1150], [860, 1130]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70} ry={26} fill="#2A3440" stroke={INK} strokeWidth={4} />)}
    <rect x={-300} y={1360} width={W + 600} height={800} fill="#060A0C" />
  </g>
);
export const S33: S = ({ t }) => (   // the washer at the ford walks down to the stream
  <g>
    <Ford t={t} id="33" />
    <BanRig x={140 + t * 3} floor={1140} s={1.15} t={t} pose={walk(t * 3)} face="neutral" mist={false} />
    <Title t={t - 4} lines={['THE WASHER', 'AT THE FORD']} y={330} size={96} color={SPEC} />
  </g>
);
export const S34: S = ({ t }) => {   // she kneels at the water (the rig bends down with anticipation)
  const k = ease(clamp(t / 24));
  return (
    <g>
      <Ford t={t} id="34" />
      <BanRig x={480} floor={1150} s={1.35} t={t} pose={bend(t / 30, k, 140)} face="sad" mist={false} />
      <g transform={`translate(${640 + Math.sin(t * 0.2) * 20} 1150)`}><path d="M -60 0 Q 0 -30 60 0 Q 40 30 0 20 Q -40 30 -60 0 Z" fill="#8A8A90" stroke={INK} strokeWidth={4} /></g>
      <Tag t={t - 4} text="SHE KNEELS BY A STREAM" x={540} y={400} c={SPEC} s={46} />
    </g>
  );
};
export const S35: S = ({ t }) => (   // close on the hands scrubbing shirts in the cold water
  <g>
    <Bg id="35" top="#08141A" bot="#1A3A4A" />
    <rect x={-300} y={900} width={W + 600} height={1200} fill="#1A3A4A" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -100 ${940 + i * 60} q 200 ${-8 + Math.sin(t * 0.15 + i) * 8} 400 0 t 400 0 t 400 0`} stroke="#6A9AB0" strokeWidth={4} fill="none" opacity={0.5} />)}
    <g transform={`translate(540 ${1000 + Math.sin(t * 0.3) * 20})`}>
      <path d="M -260 -40 L 260 -60 L 280 120 L -240 140 Z" fill="#B8B8C0" stroke={INK} strokeWidth={6} />
      <path d="M -160 -40 L -170 130 M 0 -50 L 10 130 M 150 -56 L 160 126" stroke="#8A8A94" strokeWidth={4} />
    </g>
    {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 140 + Math.sin(t * 0.3 + d) * 30} ${960 + Math.cos(t * 0.3) * 20}) rotate(${d * 20})`}>
      <path d="M -200 -300 Q -60 -160 -20 -20" stroke={INK} strokeWidth={60} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={50} ry={40} fill={INK} stroke={SPEC} strokeWidth={4} />
      {[-24, -8, 8, 24].map((xx) => <rect key={xx} x={xx - 7} y={10} width={14} height={50} rx={7} fill={INK} stroke={SPEC} strokeWidth={3} />)}
    </g>)}
    {Array.from({ length: 8 }, (_, i) => { const k = ((t * 0.04 + i / 8) % 1); return <circle key={i} cx={540 + (random(`sp${i}`) - 0.5) * 500} cy={960 - k * 200} r={6} fill="#C8E8F8" opacity={1 - k} />; })}
    <Tag t={t - 4} text="THE CLOTHES OF THE DYING" x={540} y={400} s={44} c={SPEC} />
  </g>
);
export const S36: S = ({ t }) => (   // a silver comb glinting on a dark road
  <g>
    <Bg id="36" top="#04060C" bot="#14202A" />
    <path d="M 440 700 L 640 700 L 1100 2000 L -20 2000 Z" fill="#1A1C22" />
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={300 + random(`st${i}`) * 500} cy={800 + random(`sy${i}`) * 800} r={6 + random(`sr${i}`) * 8} fill="#2A2C34" />)}
    <g transform={`translate(540 1180) rotate(-12) scale(${1.2 + t * 0.002})`}>
      <rect x={-120} y={-30} width={240} height={40} rx={12} fill={SILV} stroke="#5A6A74" strokeWidth={4} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-112 + i * 14.5} y={8} width={7} height={60} rx={3} fill={SILV} stroke="#5A6A74" strokeWidth={2} />)}
      <path d="M -60 -12 q 20 -12 40 0 q 20 12 40 0" stroke="#8A9AA4" strokeWidth={3} fill="none" />
    </g>
    <g style={scr}><path d={`M ${500} 1150 l 40 0 M 520 1130 l 0 40`} stroke="#FFF" strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(t * 0.4)} /><Glow x={520} y={1150} r={80} c={SILV} o={0.4} /></g>
    <Tag t={t - 4} text="A SILVER COMB" x={540} y={400} c={SILV} />
  </g>
);
export const S37: S = ({ t }) => {   // a man walks up, slows, and bends to pick it up — DON'T
  const stopAt = 30, k = ease(clamp((t - stopAt) / 18));
  const d = Math.min(t, stopAt) * 4.2;
  return (
    <g>
      <Bg id="37" top="#04060C" bot="#14202A" />
      <Moon x={820} y={480} r={80} />
      <path d="M -300 1240 L 1400 1240 L 1400 1340 L -300 1340 Z" fill="#1A1C22" />
      <rect x={-300} y={1340} width={W + 600} height={800} fill="#080A0C" />
      <g transform="translate(700 1250) rotate(-8)"><rect x={-40} y={-8} width={80} height={14} rx={5} fill={SILV} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-36 + i * 10} y={4} width={4} height={18} fill={SILV} />)}</g>
      <Glow x={700} y={1250} r={70} c={SILV} o={0.5} />
      <Rig x={180 + d} floor={1262} s={1.2} t={t / 30} pose={mix(walk(d), bend(t / 30, 1, 120), k)} face={k > 0.5 ? 'neutral' : 'happy'} look={[1, 0.6]} rim={TEAL} seed="man" muscle kind="coat" hair="short" hat="cap" accent={CR} iris="#4A3A2A" />
      <Title t={t - 2} lines={["DON'T PICK", 'IT UP.']} y={330} size={104} color={CR} />
    </g>
  );
};
export const S38: S = ({ t }) => (   // the banshee combing her hair on a rock by the sea
  <g>
    <Bg id="38" top="#04080E" bot="#1A303A" />
    <Moon x={760} y={520} r={150} />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-300} y={1150 + i * 70} width={1700} height={70} fill={['#14303A', '#102830', '#0C2028', '#081820', '#061218'][i]} />)}
    <path d="M 100 1400 L 180 1160 L 420 1120 L 560 1200 L 620 1400 Z" fill="#05080A" />
    <Ban x={340} feet={1180} t={t} s={1.2} hood={false} sit pose="hold" face="smug" look={[0.4, 0]} hold={<g transform={`rotate(${-40 + Math.sin(t * 0.25) * 25})`}><rect x={0} y={-60} width={20} height={70} rx={5} fill={SILV} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={18} y={-56 + i * 11} width={18} height={4} fill={SILV} />)}</g>} />
    <Tag t={t - 4} text="IT'S HERS" x={540} y={400} c={SILV} s={60} />
  </g>
);
export const S39: S = ({ t }) => (   // she walks up to his door in the night
  <g>
    <Hills t={t} id="39" moon={[200, 440, 80]} base={1300} />
    <Cottage x={760} base={1300} s={1.0} t={t} win={0.8} />
    <BanRig x={60 + Math.min(t, 60) * 8} floor={1320} s={1.1} t={t} pose={t < 60 ? walk(t * 7) : stand(t / 30, 'dr')} face="angry" />
    <Tag t={t - 4} text="SHE'LL COME BACK" x={540} y={400} c={CR} />
  </g>
);

// ---------------------------------------------------------------- ending
export const S40: S = ({ t }) => (   // A CURSE? she rises huge and red over the hills
  <g>
    <Bg id="40" top="#120206" bot="#4A0A14" />
    <Glow x={540} y={900} r={560} c={CR} o={0.35} />
    <Ban x={540} feet={1700} t={t} s={2.4} pose="shock" face="angry" look={[0, 0.3]} />
    <Title t={t - 2} lines={['A CURSE?']} y={330} size={130} color={CR} />
  </g>
);
export const S41: S = ({ t }) => (   // OR A FRIEND? she sits on the roof above the warm window, crying softly
  <g>
    <Hills t={t} id="41" moon={[820, 460, 110]} base={1300} />
    <Cottage x={540} base={1300} s={1.15} t={t} />
    <Ban x={460} feet={830} t={t} s={0.8} sit pose="cover" face="sad" look={[0, 0.6]} />
    <Title t={t - 2} lines={['OR A FRIEND?']} y={330} size={110} color={SPEC} />
  </g>
);
export const S42: S = ({ t }) => (   // a single tear falls onto the thatch
  <g>
    <Bg id="42" top="#020406" bot="#0A1418" />
    <Ban x={540} feet={2100} t={t} s={3.4} hood pose="stand" face="sad" look={[0, 0.5]} />
    <path d="M 0 -30 Q 22 0 0 22 Q -22 0 0 -30 Z" fill={TEAL} transform={`translate(600 ${900 + (t % 70) * 12})`} filter="url(#gsGlow)" />
    <Tag t={t - 4} text="BEFORE ANYONE ELSE KNOWS" x={540} y={400} s={42} c={SPEC} />
  </g>
);
export const S43: S = ({ t }) => (   // today: wind bends the trees around a modern house
  <g>
    <Bg id="43" top="#04060C" bot="#18242E" />
    <Moon x={820} y={440} r={90} />
    {Array.from({ length: 24 }, (_, i) => { const y = 300 + random(`w43${i}`) * 1000, x = ((random(`x43${i}`) * 1500 + t * 30) % 1500) - 300; return <path key={i} d={`M ${x} ${y} q 120 -30 240 0`} stroke="#C8D8E8" strokeWidth={3} fill="none" opacity={0.3} />; })}
    <rect x={380} y={820} width={400} height={380} fill="#141A22" stroke={INK} strokeWidth={6} />
    <path d="M 340 830 L 580 660 L 820 830 Z" fill="#0E1218" />
    <rect x={440} y={900} width={100} height={100} fill={EMBER} opacity={0.8} />
    {[150, 960].map((x, i) => <g key={i} transform={`translate(${x} 1200) skewX(${-14 + Math.sin(t * 0.2 + i) * 10})`}><rect x={-12} y={-420} width={24} height={420} fill="#060A0C" />{[0, 1, 2].map((k) => <ellipse key={k} cx={(k - 1) * 60} cy={-420 + k * 50} rx={120} ry={80} fill="#081014" />)}</g>)}
    <rect x={-300} y={1200} width={W + 600} height={900} fill="#06090C" />
    <Tag t={t - 4} text="NEXT TIME THE WIND HOWLS" x={540} y={400} s={44} />
  </g>
);
export const S44: S = ({ t }) => (   // a girl in bed, listening
  <g>
    <Bg id="44" top="#04080E" bot="#101C28" />
    <rect x={560} y={300} width={400} height={520} fill="#0C1A30" stroke="#2A1E14" strokeWidth={24} />
    <path d="M 760 300 V 820 M 560 560 H 960" stroke="#2A1E14" strokeWidth={14} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#0A0E16" />
    <Bed x={420} base={1300} s={1.0} />
    <T x={210} feet={1170} t={t} s={1.0} sit pose="cover" face="worried" kind="dress" hair="long" seed="girl" rim={TEAL} accent="#E87AA8" iris="#5A8A4A" look={[1, -0.6]} />
    <path d="M 180 1180 Q 460 1130 720 1190 L 720 1250 L 180 1250 Z" fill="#5A4A8A" stroke={INK} strokeWidth={6} />
    <Waves x={760} y={560} amp={0.4} t={t} />
    <Tag t={t - 4} text="LISTEN CLOSELY" x={540} y={400} c={TEAL} />
  </g>
);
export const S45: S = ({ t }) => (   // three wailing ghosts in the dark: COUNT THE VOICES
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#020406" />
    {[[260, 0.75], [540, 1.0], [820, 0.75]].map(([x, sc], i) => <g key={i} opacity={clamp((t - i * 8) / 10)}><Ban x={x} feet={1350} t={t + i * 11} s={sc} pose="raise" face="shock" look={[0, -0.5]} /><Waves x={x} y={1350 - 420 * sc} amp={0.6} t={t + i * 9} /></g>)}
    <Title t={t - 2} lines={['COUNT THE', 'VOICES.']} y={330} size={110} color={SPEC} />
  </g>
);
export const S46: S = ({ t }) => (   // end card: the banshee on the cliff, veil streaming
  <g>
    <Bg id="46" top="#030810" bot="#16303A" />
    <Moon x={540} y={700} r={280} c="#D8F0E8" />
    <path d="M -300 1300 L 400 1220 L 700 1300 L 1400 1340 L 1400 2000 L -300 2000 Z" fill="#050A0C" />
    <BanRig x={540} floor={1240} s={1.25} t={t} pose={stand(t / 30, 'end')} face="sad" mist />
    <Title t={t - 4} lines={['FOLLOW FOR', 'PART 5']} y={330} size={100} color={SPEC} />
  </g>
);
export const S47: S = ({ t }) => (   // only two red eyes, then gone
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#010203" />
    {[-90, 90].map((d) => <g key={d} opacity={clamp(1 - (t - 50) / 20)}>
      <ellipse cx={540 + d} cy={860} rx={50} ry={t % 70 < 4 ? 4 : 38} fill="#F4E8E8" />
      {t % 70 >= 4 ? <circle cx={540 + d} cy={866} r={22} fill={CR} /> : null}
    </g>)}
    <Glow x={540} y={860} r={260} c={SPEC} o={0.15} />
    <Title t={t - 2} lines={['SLEEP', 'TIGHT.']} y={330} size={110} color={SPEC} />
  </g>
);
