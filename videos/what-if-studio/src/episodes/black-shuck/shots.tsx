import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import { Rig, walk, run, stand, bend } from '../rig-test/rig';
import { BlackShuckX, ShuckHead } from '../myth-kit';
import { Hand } from '../meat-shower/shots';
import { W, INK, EMBER, EMBER2, BONE, WOOD, WOOD2, scr, clamp, lerp, ease, eout, popIn, Bg, Stars, Moon, Glow, Title, Tag, Candle } from '../baba-yaga/kit';
import { Rays } from '../great-stink/shots';
import words from './words.json';

// "Black Shuck" (Grimfolk dark legends, part 7): Suffolk, 4 August 1577. The detailed creature from myth-kit
// (BlackShuckX, ShuckHead), detailed toons and the muscle rig. Storm-blue stone churches, candle amber, the dog
// a shaggy black shape whose only colour is the fire in its eyes.

type S = React.FC<ShotProps>;
const STONE = '#2A2E36', STONE2 = '#3A3F48', FLINT = '#4A4E56', STORM = '#9FC8E8', FIRE = '#FF5A1A', GOLD = '#F2C25A', CR = '#D0283A';
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type TP = React.ComponentProps<typeof Toon>;
const T: React.FC<TP> = (p) => <Toon detail iris="#5A4A3A" {...p} />;
/** A lightning flicker 0..1: bright on a few seeded frames. */
const bolt = (t: number, seed: string, every = 50) => { const k = t % every; return k < 2 ? 1 : k < 5 ? 0.5 * random(`${seed}${Math.floor(t / every)}`) : 0; };

// ---------------------------------------------------------------- sets
/** A Tudor church nave in one-point perspective: stone arcade, pointed windows lit by lightning, pews, candles. */
const Nave: React.FC<{ t: number; id: string; fl?: number; pews?: boolean; vy?: number }> = ({ t, id, fl = 0, pews = true, vy = 820 }) => (
  <g>
    <Bg id={id} top="#0A0C12" bot="#1A1C22" />
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={STONE} />
    {/* side walls converging to the far east window */}
    <path d={`M -300 -300 L 400 ${vy - 260} L 400 ${vy + 120} L -300 2200 Z`} fill={STONE2} />
    <path d={`M 1380 -300 L 680 ${vy - 260} L 680 ${vy + 120} L 1380 2200 Z`} fill={STONE2} />
    {/* far window */}
    <path d={`M 470 ${vy + 60} L 470 ${vy - 150} Q 540 ${vy - 260} 610 ${vy - 150} L 610 ${vy + 60} Z`} fill={fl > 0.3 ? '#E8F4FF' : '#1E2A3A'} />
    <path d={`M 540 ${vy - 220} V ${vy + 60} M 470 ${vy - 60} H 610`} stroke={STONE} strokeWidth={8} />
    {/* arcade of pointed arches on both sides */}
    {[0, 1, 2, 3].map((i) => { const k = 1 - i * 0.24, x0 = lerp(400, -260, k), x1 = lerp(680, 1340, k), top = lerp(vy - 260, -200, k), bot = lerp(vy + 120, 2000, k), w = 90 * k;
      return <g key={i}>
        {[x0, x1].map((x, j) => <g key={j}><rect x={x - w / 2} y={top} width={w} height={bot - top} fill={STONE} />
          <path d={`M ${x + (j ? -1 : 1) * w / 2} ${lerp(top, bot, 0.35)} Q ${x + (j ? -1 : 1) * w * 1.6} ${lerp(top, bot, 0.15)} ${x + (j ? -1 : 1) * w * 2.6} ${lerp(top, bot, 0.38)}`} stroke={STONE} strokeWidth={w * 0.5} fill="none" /></g>)}
        {/* tall window between columns, lit by lightning */}
        {[x0, x1].map((x, j) => { const wx = x + (j ? -1 : 1) * w * 1.6; return <path key={`w${j}`} d={`M ${wx - w * 0.5} ${lerp(top, bot, 0.28)} Q ${wx} ${lerp(top, bot, 0.18)} ${wx + w * 0.5} ${lerp(top, bot, 0.28)} L ${wx + w * 0.5} ${lerp(top, bot, 0.5)} L ${wx - w * 0.5} ${lerp(top, bot, 0.5)} Z`} fill={fl > 0.3 ? '#D8ECFF' : '#141C28'} />; })}
      </g>; })}
    {/* floor and aisle */}
    <path d={`M 400 ${vy + 120} L 680 ${vy + 120} L 1380 2200 L -300 2200 Z`} fill="#22252C" />
    <path d={`M 500 ${vy + 120} L 580 ${vy + 120} L 800 2200 L 280 2200 Z`} fill="#5A1E1E" opacity={0.6} />
    {Array.from({ length: 8 }, (_, i) => { const y = vy + 120 + Math.pow(i / 8, 2) * 1100; return <line key={i} x1={-300} y1={y} x2={1380} y2={y} stroke="#1A1C22" strokeWidth={2 + i} />; })}
    {pews ? [0, 1, 2, 3, 4].map((i) => { const k = Math.pow((i + 1) / 6, 1.6), y = vy + 120 + k * 1000, sc = 0.25 + k * 1.4, gap = lerp(60, 300, k);
      return [-1, 1].map((d) => <g key={`${i}${d}`}><rect x={d > 0 ? 540 + gap : 540 - gap - 900 * sc} y={y - 70 * sc} width={900 * sc} height={70 * sc} fill={WOOD2} stroke={INK} strokeWidth={2} /><rect x={d > 0 ? 540 + gap : 540 - gap - 900 * sc} y={y - 100 * sc} width={900 * sc} height={16 * sc} fill={WOOD} /></g>); }) : null}
    {/* candles on the altar */}
    {[480, 520, 560, 600].map((x, i) => <g key={i}><rect x={x - 3} y={vy + 60} width={6} height={30} fill={BONE} /><ellipse cx={x} cy={vy + 52} rx={3} ry={8} fill={EMBER2} /><Glow x={x} y={vy + 50} r={40} c={EMBER} o={0.4} /></g>)}
    {fl > 0 ? <rect x={-300} y={-300} width={W + 600} height={2500} fill="#C8E0FF" opacity={fl * 0.25} style={scr} /> : null}
  </g>
);
/** A Suffolk flint church outside in the storm: long nave, a tower, tall windows; optional falling steeple. */
const Church: React.FC<{ t: number; id: string; x?: number; base?: number; s?: number; fall?: number; lit?: boolean; spire?: boolean; day?: boolean }> = ({ t, id, x = 540, base = 1250, s = 1, fall = -1, lit = true, spire = true, day }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x={-420} y={-300} width={640} height={300} fill={day ? '#6A6A64' : FLINT} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 60 }, (_, i) => <ellipse key={i} cx={-410 + random(`fl${id}${i}`) * 620} cy={-290 + random(`fm${id}${i}`) * 280} rx={8} ry={6} fill={day ? '#5A5A54' : '#3A3E46'} />)}
    <path d="M -440 -300 L -100 -420 L 240 -300 Z" fill={day ? '#5A4A3A' : '#1A1C22'} stroke={INK} strokeWidth={5} />
    {[-340, -220, -100, 20, 140].map((wx) => <g key={wx}><path d={`M ${wx - 30} -60 L ${wx - 30} -210 Q ${wx} -260 ${wx + 30} -210 L ${wx + 30} -60 Z`} fill={lit ? (day ? '#8AA0B8' : EMBER) : '#141820'} opacity={lit ? 0.85 : 1} stroke={INK} strokeWidth={4} /><path d={`M ${wx} -250 V -60`} stroke={INK} strokeWidth={3} />{lit && !day ? <Glow x={wx} y={-140} r={70} c={EMBER} o={0.3} /> : null}</g>)}
    {/* tower */}
    <rect x={220} y={-560} width={180} height={560} fill={day ? '#6A6A64' : FLINT} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M 220 ${-180 - i * 140} H 400`} stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={226 + i * 36} y={-590} width={20} height={30} fill={day ? '#6A6A64' : FLINT} stroke={INK} strokeWidth={3} />)}
    <path d="M 290 -460 L 290 -400 Q 310 -430 330 -400 L 330 -460 Z" fill="#0A0C10" />
    {spire ? <g transform={fall >= 0 ? `translate(${-eout(fall) * 300} ${eout(fall) * 420}) rotate(${-eout(fall) * 70} 310 -560)` : undefined}>
      <path d="M 250 -560 L 310 -820 L 370 -560 Z" fill={day ? '#5A5A54' : '#2A2E36'} stroke={INK} strokeWidth={5} />
      <path d="M 310 -820 V -880 M 290 -860 H 330" stroke={GOLD} strokeWidth={6} />
    </g> : null}
    <path d="M -140 0 L -140 -110 Q -100 -160 -60 -110 L -60 0 Z" fill="#3A2414" stroke={INK} strokeWidth={5} />
  </g>
);
const Storm: React.FC<{ t: number; id: string; fl?: number; rain?: boolean; top?: string }> = ({ t, id, fl = 0, rain = true, top = '#06080E' }) => (
  <g>
    <Bg id={id} top={top} bot="#2A3444" />
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={((i * 220 + t * 1.5) % 1500) - 200} cy={300 + (i % 3) * 120} rx={340} ry={110} fill={i % 2 ? '#141A24' : '#1E2632'} opacity={0.95} />)}
    {fl > 0 ? <g><path d={`M ${700 + random(`bx${id}`) * 200} 150 L 680 420 L 740 440 L 650 760 L 720 780 L 600 1100`} stroke="#F0F8FF" strokeWidth={8} fill="none" opacity={fl} /><rect x={-300} y={-300} width={W + 600} height={2500} fill="#C8E0FF" opacity={fl * 0.3} style={scr} /></g> : null}
    {rain ? Array.from({ length: 90 }, (_, i) => { const x = random(`r${id}${i}`) * 1300 - 100, y = ((random(`ry${id}${i}`) * 2100 + t * 50) % 2100) - 100; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 50} stroke="#8AA8C8" strokeWidth={2} opacity={0.5} />; }) : null}
  </g>
);
/** A Tudor worshipper kneeling, seen from behind or side (detailed toon). */
const Kneel: React.FC<{ x: number; feet: number; s?: number; t: number; i: number; turn?: boolean; rim?: string }> = ({ x, feet, s = 1, t, i, turn, rim = GOLD }) => (
  <T x={x} feet={feet} s={s} t={t + i * 9} sit pose={turn ? 'shock' : 'cover'} face={turn ? 'scared' : 'sad'} kind={(['coat', 'dress', 'robe', 'dress', 'coat'] as const)[i % 5]} hair={(['short', 'bun', 'beard', 'long', 'curly'] as const)[i % 5]} hat={(['brim', 'hood', 'none', 'hood', 'cap'] as const)[i % 5]} accent={(['#8A2A2A', '#2A4A8A', GOLD, '#4A6A3A', CR] as const)[i % 5]} seed={`kn${i}`} rim={rim} look={turn ? [-1, -0.2] : [0, 0.6]} flip={i % 2 === 1} />
);
const Hat: React.FC<{ x: number; y: number; s?: number; rot?: number; kind?: 'brim' | 'cap' }> = ({ x, y, s = 1, rot = 0, kind = 'brim' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {kind === 'brim' ? <g><ellipse cx={0} cy={0} rx={90} ry={22} fill="#1A1410" stroke="#4A3A2A" strokeWidth={3} /><path d="M -50 0 Q -50 -60 0 -62 Q 50 -60 50 0 Z" fill="#241A12" stroke="#4A3A2A" strokeWidth={3} /><rect x={-50} y={-18} width={100} height={12} fill={CR} /></g>
      : <g><path d="M -50 0 Q -50 -50 0 -52 Q 50 -50 50 0 Z" fill="#3A2A4A" stroke="#1A1020" strokeWidth={3} /><ellipse cx={30} cy={0} rx={40} ry={10} fill="#2A1A3A" /></g>}
  </g>
);

// ---------------------------------------------------------------- hook
export const S1: S = ({ t }) => (   // the dog charges down the aisle at the camera, lightning in the windows
  <g>
    <Nave t={t} id="1" fl={bolt(t + 1, 'b1', 40)} />
    <ShuckHead x={540} y={lerp(900, 1000, eout(clamp(t / 60)))} s={lerp(0.9, 1.6, eout(clamp(t / 80)))} t={t} snarl={0.9} />
    {[0, 1].map((d) => <Kneel key={d} x={d ? 960 : 120} feet={1700} s={1.3} t={t} i={d} turn />)}
    <Title t={t + 8} lines={['A DEMON DOG', 'IN CHURCH']} y={410} size={104} color="#FFFFFF" kicker="AUGUST 1577" />
  </g>
);
export const S2: S = ({ t }) => (   // a full church at prayer, seen from behind the back pew
  <g>
    <Nave t={t} id="2" />
    {[0, 1, 2, 3].map((i) => <Kneel key={i} x={190 + i * 230} feet={1420} s={0.95} t={t} i={i + 2} />)}
    {[0, 1, 2, 3, 4].map((i) => <Kneel key={`f${i}`} x={140 + i * 200} feet={1150} s={0.6} t={t} i={i + 5} />)}
    <Tag t={t - 4} text="SUNDAY PRAYERS" x={540} y={420} c={GOLD} />
  </g>
);
export const S3: S = ({ t }) => {   // the west doors burst open on the storm: two burning eyes in the doorway
  const o = eout(clamp(t / 10));
  return (
    <g>
      <rect x={-300} y={-300} width={W + 600} height={2500} fill={STONE2} />
      <path d="M 220 1500 L 220 700 Q 540 360 860 700 L 860 1500 Z" fill="#0A0E16" />
      <Storm t={t} id="3" fl={bolt(t, 'b3', 30)} />
      <path d="M 220 1500 L 220 700 Q 540 360 860 700 L 860 1500 L 1380 1500 L 1380 -300 L -300 -300 L -300 1500 Z" fill={STONE2} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${200 - i * 30} 1500 L ${200 - i * 30} 700 Q 540 ${340 - i * 40} ${880 + i * 30} 700 L ${880 + i * 30} 1500`} stroke={STONE} strokeWidth={14} fill="none" />)}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d < 0 ? 220 : 860} 0) scale(${1 - o * 0.85} 1)`}><path d={`M 0 1500 L 0 700 Q ${d * -160} 520 ${d * -320} 460 L ${d * -320} 1500 Z`} fill="#4A2E18" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((i) => <rect key={i} x={d < 0 ? 10 : -310} y={800 + i * 220} width={300} height={16} fill="#2A1A0C" />)}</g>)}
      {[-1, 1].map((d) => <g key={d} opacity={clamp((t - 6) / 6)}><circle cx={540 + d * 40} cy={1000} r={16} fill={FIRE} /><Glow x={540 + d * 40} y={1000} r={70} c={FIRE} o={0.5} /></g>)}
      <rect x={-300} y={1500} width={W + 600} height={600} fill="#22252C" />
      <Tag t={t - 2} text="THE DOORS BURST OPEN" x={540} y={420} c={STORM} />
    </g>
  );
};
export const S4: S = ({ t }) => (   // it gallops down the aisle past the pews (side view)
  <g>
    <Bg id="4" top="#14161C" bot="#22252C" />
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={STONE} />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={((i * 280 - t * 8) % 1700) - 200} y={300} width={70} height={1000} fill={STONE2} /><path d={`M ${((i * 280 - t * 8) % 1700) - 130} 600 L ${((i * 280 - t * 8) % 1700) - 130} 380 Q ${((i * 280 - t * 8) % 1700) - 60} 280 ${((i * 280 - t * 8) % 1700) + 10} 380 L ${((i * 280 - t * 8) % 1700) + 10} 600 Z`} fill={bolt(t, 'b4', 36) > 0.3 ? '#D8ECFF' : '#141C28'} /></g>)}
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#22252C" />
    <BlackShuckX x={lerp(-200, 900, t / 100)} feet={1330} s={1.15} t={t} dist={t * 11} snarl={0.4} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((i * 480 - t * 14) % 1800) + 300} 0)`}><rect x={-200} y={1400} width={400} height={80} fill={WOOD2} stroke={INK} strokeWidth={4} /><rect x={-200} y={1380} width={400} height={20} fill={WOOD} /></g>)}
    <Tag t={t - 4} text="DOWN THE AISLE" x={540} y={420} c={STORM} />
  </g>
);
export const S5: S = ({ t }) => (   // close: the eyes burn
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#050507" />
    <ShuckHead x={540} y={950} s={2.3} t={t} snarl={0.2 + 0.3 * clamp(t / 30)} glow={clamp(0.4 + t / 20)} />
    <Tag t={t - 4} text="EYES LIKE FIRE" x={540} y={380} c={FIRE} s={56} />
  </g>
);
export const S6: S = ({ t }) => (   // between two kneeling men (the dog passes between them, toward camera-left)
  <g>
    <Nave t={t} id="6" pews={false} vy={760} />
    <Kneel x={240} feet={1400} s={1.15} t={t} i={0} turn />
    <BlackShuckX x={lerp(980, 260, clamp(t / 90))} feet={1440} s={0.85} t={t} dist={t * 8} flip snarl={0.6} />
    <Kneel x={840} feet={1400} s={1.15} t={t} i={4} turn />
    <Tag t={t - 4} text="TWO MEN ON THEIR KNEES" x={540} y={420} c={GOLD} s={44} />
  </g>
);
export const S7: S = ({ t }) => (   // both drop dead: two hats on the stone floor, the candles snuffed (nothing graphic)
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#16181E" />
    <path d="M -300 820 L 1380 820 L 1380 2200 L -300 2200 Z" fill="#22252C" />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-300} y1={820 + i * 90} x2={1380} y2={820 + i * 90} stroke="#1A1C22" strokeWidth={4} />)}
    <Hat x={360} y={960} s={1.3} rot={-14} />
    <Hat x={720} y={1040} s={1.1} rot={18} kind="cap" />
    {[180, 900].map((x, i) => <g key={i}><rect x={x - 6} y={720} width={12} height={90} fill={BONE} /><path d={`M ${x} 720 q ${Math.sin(t * 0.1 + i) * 20} -60 ${Math.sin(t * 0.07 + i) * 30} -150`} stroke="#8A8A94" strokeWidth={5} fill="none" opacity={0.6} /></g>)}
    <Title t={t - 2} lines={['BOTH DROPPED', 'DEAD']} y={410} size={104} color={CR} />
  </g>
);
export const S8: S = ({ t }) => (   // reveal: on a churchyard wall under a storm moon
  <g>
    <Storm t={t} id="8" fl={bolt(t, 'b8', 45)} rain={false} />
    <Moon x={540} y={760} r={300} c="#D8E4EC" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${100 + i * 220} 1380 L ${100 + i * 220} 1260 Q ${150 + i * 220} 1210 ${200 + i * 220} 1260 L ${200 + i * 220} 1380 Z`} fill="#1A1C22" />)}
    <rect x={-300} y={1250} width={W + 600} height={80} fill="#3A3E46" />
    <BlackShuckX x={480} feet={1250} s={1.05} t={t} snarl={0.3} />
    <rect x={-300} y={1330} width={W + 600} height={800} fill="#0A0C10" />
    <Title t={t - 4} lines={['BLACK SHUCK']} y={410} size={124} color={FIRE} kicker="PART 7" />
  </g>
);
export const S9: S = ({ t }) => (   // map: the east of England, the coast of Norfolk and Suffolk
  <g>
    <Bg id="9" top="#1A140C" bot="#3A2A18" />
    <g transform="translate(540 940) rotate(-2)">
      <rect x={-440} y={-500} width={880} height={1000} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <path d="M -440 -260 Q -200 -300 -40 -230 Q 120 -200 260 -120 Q 340 -20 300 120 Q 260 260 160 360 Q 60 440 -60 500 L -440 500 Z" fill="#C8B888" stroke="#6A5A3A" strokeWidth={5} />
      <path d="M -440 -260 Q -200 -300 -40 -230 Q 120 -200 260 -120 Q 340 -20 300 120 Q 260 260 160 360 Q 60 440 -60 500" fill="none" stroke="#4A7AA8" strokeWidth={10} opacity={0.6} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${320 + (i % 3) * 30} ${-200 + i * 50} q 14 -8 28 0`} stroke="#4A7AA8" strokeWidth={3} fill="none" />)}
      <text x={-160} y={-80} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill="#2A1E12">NORFOLK</text>
      <text x={-60} y={220} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill="#2A1E12">SUFFOLK</text>
      <path d="M -440 60 Q -200 90 20 60 Q 160 40 260 70" stroke="#6A5A3A" strokeWidth={4} strokeDasharray="12 10" fill="none" />
      <g transform={`translate(120 380) scale(${popIn(t - 20)})`}><path d="M -40 0 l 20 -40 l 40 0 l -20 40 z" fill={INK} /><circle cx={20} cy={-50} r={10} fill={FIRE} /></g>
    </g>
    <Tag t={t - 4} text="EAST OF ENGLAND" x={540} y={380} c={GOLD} />
  </g>
);
export const S10: S = ({ t }) => (   // an old storyteller by the fire, children listening
  <g>
    <Bg id="10" top="#1A0E08" bot="#3A2010" />
    <Glow x={540} y={1180} r={520} c={EMBER} o={0.45} />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#2A1A10" />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={540 + (i - 2) * 12} cy={1250 - Math.abs(Math.sin(t * 0.3 + i)) * 50} rx={20} ry={50} fill={i % 2 ? EMBER : EMBER2} opacity={0.9} />)}
    <path d="M 470 1290 L 610 1290 L 590 1310 L 490 1310 Z" fill="#3A2414" />
    <T x={230} feet={1330} t={t} s={1.15} sit pose="talk" face="talk" kind="robe" hair="beard" hat="hood" seed="old" rim={EMBER2} look={[1, 0]} />
    <T x={800} feet={1360} t={t} s={0.7} sit pose="cover" face="scared" kind="dress" hair="long" seed="c1" accent="#E87AA8" rim={EMBER2} look={[-1, 0]} flip />
    <T x={940} feet={1360} t={t + 6} s={0.66} sit pose="lap" face="worried" kind="tunic" hair="curly" seed="c2" rim={EMBER2} look={[-1, 0]} flip />
    <g opacity={0.35}><BlackShuckX x={600} feet={900} s={0.6} t={t} glow={1} /></g>
    <Tag t={t - 4} text="TOLD FOR CENTURIES" x={540} y={420} c={EMBER2} />
  </g>
);
export const S11: S = ({ t }) => (   // as big as a calf: the dog beside a calf and a man
  <g>
    <Bg id="11" top="#141A24" bot="#3A4A5A" />
    <rect x={-300} y={1260} width={W + 600} height={800} fill="#1A2218" />
    <g transform="translate(220 1260) scale(0.85)">
      <ellipse cx={0} cy={-170} rx={120} ry={70} fill="#8A6A4A" stroke={INK} strokeWidth={5} />
      {[-80, -40, 50, 90].map((x) => <rect key={x} x={x - 9} y={-120} width={18} height={120} fill="#6A4A2A" />)}
      <ellipse cx={130} cy={-220} rx={46} ry={34} fill="#8A6A4A" stroke={INK} strokeWidth={5} /><circle cx={140} cy={-228} r={5} fill={INK} />
      <ellipse cx={20} cy={-190} rx={40} ry={24} fill="#E8E0D0" />
    </g>
    <BlackShuckX x={700} feet={1260} s={0.9} t={t} />
    <Tag t={t - 4} text="AS BIG AS A CALF" x={540} y={420} c={STORM} s={52} />
  </g>
);
export const S12: S = ({ t }) => {   // two saucers on a table turn into burning eyes
  const k = eout(clamp((t - 10) / 30));
  return (
    <g>
      <Bg id="12" top="#0A0A0E" bot="#1A1410" />
      <rect x={-300} y={1150} width={W + 600} height={900} fill={WOOD2} />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 210} ${lerp(1120, 860, k)})`}>
        <ellipse cx={0} cy={0} rx={150} ry={lerp(40, 150, k)} fill={k < 0.5 ? '#E8E4DC' : FIRE} stroke={INK} strokeWidth={5} />
        <ellipse cx={0} cy={0} rx={lerp(100, 40, k)} ry={lerp(24, 130, k)} fill={k < 0.5 ? '#C8C4BC' : '#1A0400'} />
        <Glow x={0} y={0} r={200} c={FIRE} o={0.5 * k} />
      </g>)}
      <Tag t={t - 2} text="EYES THE SIZE OF SAUCERS" x={540} y={420} c={FIRE} s={44} />
    </g>
  );
};
export const S13: S = ({ t }) => (   // an old manuscript: scucca
  <g>
    <Bg id="13" top="#1A140C" bot="#3A2A18" />
    <g transform="translate(540 940) rotate(2)">
      <rect x={-420} y={-500} width={840} height={1000} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <rect x={-360} y={-440} width={120} height={120} fill={CR} /><text x={-300} y={-350} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={100} fill={GOLD}>S</text>
      {Array.from({ length: 12 }, (_, i) => i === 5 ? null : <rect key={i} x={i < 3 ? -220 : -360} y={-430 + i * 70} width={i < 3 ? 560 : 700 - (i % 3) * 90} height={14} rx={7} fill="#8A7A5A" opacity={0.5} />)}
      <rect x={-380} y={-100} width={760} height={110} fill={CR} opacity={0.15} />
      <text x={-340} y={-20} fontFamily="serif" fontStyle="italic" fontWeight={700} fontSize={84} fill="#2A1E12">scucca</text>
      <text x={60} y={-20} fontFamily="serif" fontSize={50} fill="#5A4A32">= demon</text>
    </g>
    <Tag t={t - 4} text="OLD ENGLISH" x={540} y={380} c={GOLD} />
  </g>
);
export const S14: S = ({ t }) => (   // a traveller with a lantern on a lonely road; eyes in the hedge
  <g>
    <Bg id="14" top="#04060C" bot="#14202A" />
    <Stars t={t} n={40} />
    <Moon x={830} y={460} r={70} />
    <path d="M -300 1240 Q 540 1180 1380 1240 L 1380 2200 L -300 2200 Z" fill="#0A100C" />
    <path d="M 300 2200 Q 520 1500 560 1240 L 620 1240 Q 640 1500 900 2200 Z" fill="#2A2620" />
    {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={i * 120 - 40} cy={1200 - (i % 2) * 20} rx={110} ry={80} fill="#060A08" />)}
    {[-1, 1].map((d) => <circle key={d} cx={180 + d * 16} cy={1170} r={6} fill={FIRE} opacity={clamp((t - 30) / 10)} />)}
    <Rig x={lerp(780, 600, clamp(t / 120))} floor={1460} s={1.0} t={t / 30} pose={walk(t * 1.6)} dir={-1} face="worried" look={[-1, 0]} rim={GOLD} seed="trav" muscle kind="coat" hair="short" hat="brim" hold={<g><line x1={0} y1={0} x2={0} y2={40} stroke="#3A3A3A" strokeWidth={3} /><rect x={-14} y={40} width={28} height={36} fill={EMBER2} stroke={INK} strokeWidth={3} /></g>} />
    <Glow x={lerp(780, 600, clamp(t / 120)) - 60} y={1300} r={140} c={EMBER} o={0.4} />
    <Tag t={t - 4} text="A LONELY ROAD" x={540} y={420} c={STORM} />
  </g>
);
export const S15: S = ({ t }) => (   // a gravestone: WITHIN A YEAR
  <g>
    <Bg id="15" top="#0A0E14" bot="#2A3440" />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#141A14" />
    <path d="M 320 1320 L 320 760 Q 540 600 760 760 L 760 1320 Z" fill="#5A5E66" stroke={INK} strokeWidth={6} />
    <path d="M 540 800 V 960 M 480 850 H 600" stroke="#3A3E46" strokeWidth={14} />
    <text x={540} y={1080} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={54} fill="#2A2E36">WITHIN</text>
    <text x={540} y={1150} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={54} fill="#2A2E36">A YEAR</text>
    <g transform="translate(200 1250)"><path d="M -40 -110 L 40 -110 L 4 -56 L 40 0 L -40 0 L -4 -56 Z" fill="none" stroke={GOLD} strokeWidth={5} /><path d={`M -24 -${100 - clamp(t / 60) * 40} L 24 -${100 - clamp(t / 60) * 40} L 0 -60 Z`} fill="#D8C090" /><path d={`M -30 -4 L 30 -4 L 0 -${4 + clamp(t / 60) * 40} Z`} fill="#D8C090" /></g>
    <Title t={t - 2} lines={['DEAD WITHIN', 'A YEAR']} y={410} size={100} color={CR} />
  </g>
);

// ---------------------------------------------------------------- Bungay, 4 August 1577
export const S16: S = ({ t }) => (   // St Mary's, Bungay, under a darkening sky
  <g>
    <Storm t={t} id="16" top="#2A3444" rain={false} />
    <Church t={t} id="16" x={520} base={1260} s={0.95} />
    <rect x={-300} y={1260} width={W + 600} height={800} fill="#1A2218" />
    <Title t={t - 4} lines={['BUNGAY']} y={410} size={130} color="#FFFFFF" kicker="SUNDAY, 4 AUGUST 1577" />
  </g>
);
export const S17: S = ({ t }) => (   // the storm swallows the sun: morning as dark as night
  <g>
    <Bg id="17" top="#3A4A5A" bot="#8A98A8" />
    <circle cx={540} cy={700} r={130} fill="#FFF4D0" opacity={1 - clamp(t / 40)} />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={lerp(-400 + i * 120, 300 + i * 120, clamp(t / 50))} cy={560 + i * 70} rx={420} ry={140} fill={['#0A0E14', '#141A24', '#1A222E'][i % 3]} />)}
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#000" opacity={0.5 * clamp(t / 50)} />
    <path d="M -300 1300 L 100 1180 L 400 1240 L 760 1160 L 1380 1260 L 1380 2200 L -300 2200 Z" fill="#0A0E0A" />
    <Tag t={t - 4} text="AS DARK AS NIGHT" x={540} y={420} c={STORM} />
  </g>
);
export const S18: S = ({ t }) => (   // thunder: lightning hits the tower, inside the candles shake
  <g>
    <Storm t={t} id="18" fl={bolt(t + 2, 'b18', 26)} />
    <Church t={t} id="18" x={380} base={1400} s={1.25} spire={false} />
    <rect x={-300} y={1400} width={W + 600} height={700} fill="#141A14" />
    <Title t={t - 2} lines={['THUNDER.']} y={410} size={124} color={STORM} />
  </g>
);
export const S19: S = ({ t }) => (   // then came the dog: a black shape at the end of the nave, lit by a flash
  <g>
    <Nave t={t} id="19" fl={bolt(t + 14, 'b19', 40)} pews />
    <BlackShuckX x={480} feet={1040} s={0.42} t={t} snarl={0.5} />
    {[0, 1, 2].map((i) => <Kneel key={i} x={240 + i * 300} feet={1600} s={1.1} t={t} i={i + 1} turn={t > 20} />)}
    <Tag t={t - 4} text="THEN CAME THE DOG" x={540} y={420} c={FIRE} />
  </g>
);
export const S20: S = ({ t }) => (   // one survivor, shrivelled and scorched, in a beam from the window
  <g>
    <Bg id="20" top="#14161C" bot="#22252C" />
    <path d="M 640 -100 L 900 -100 L 760 1500 L 300 1500 Z" fill="#C8E0FF" opacity={0.12} />
    <rect x={-300} y={1400} width={W + 600} height={700} fill="#22252C" />
    <g style={{ filter: 'sepia(0.6) brightness(0.8)' }}><T x={540} feet={1420} t={t} s={0.95} sit pose="cover" face="scared" kind="coat" hair="short" seed="surv" rim="#FFB070" look={[0, 0.4]} /></g>
    {Array.from({ length: 8 }, (_, i) => { const k = ((t * 0.02 + i / 8) % 1); return <path key={i} d={`M ${480 + i * 16} ${1200 - k * 300} q 8 -20 0 -40`} stroke="#8A8A94" strokeWidth={4} fill="none" opacity={(1 - k) * 0.6} />; })}
    <Tag t={t - 4} text="ONE MAN SURVIVED" x={540} y={420} c={GOLD} />
  </g>
);
export const S21: S = ({ t }) => (   // the 1577 pamphlet with its woodcut
  <g>
    <Bg id="21" top="#1A140C" bot="#3A2A18" />
    <g transform="translate(540 960) rotate(-3)">
      <rect x={-400} y={-540} width={800} height={1080} fill="#E8DCC0" stroke={INK} strokeWidth={8} />
      <text y={-440} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={58} fill="#1A1208">A Straunge and</text>
      <text y={-370} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={58} fill="#1A1208">terrible Wunder</text>
      <rect x={-300} y={-320} width={600} height={420} fill="#E8DCC0" stroke="#1A1208" strokeWidth={5} />
      <g transform="translate(40 60) scale(0.9)" style={{ filter: 'grayscale(1) contrast(1.6)' }}><BlackShuckX x={0} feet={0} t={0} snarl={0.6} rim="#1A1208" /></g>
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-290} y1={-300 + i * 40} x2={290} y2={-310 + i * 40} stroke="#1A1208" strokeWidth={1.5} opacity={0.3} />)}
      <text y={190} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={42} fill="#3A2A1A">"shrunk up, as it were</text>
      <text y={250} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={42} fill="#3A2A1A">a peece of lether"</text>
      <text y={460} textAnchor="middle" fontFamily="serif" fontSize={40} fill="#3A2A1A">1577</text>
    </g>
  </g>
);
export const S22: S = ({ t }) => (   // the road to Blythburgh: 12 miles, a running dotted line
  <g>
    <Bg id="22" top="#1A140C" bot="#3A2A18" />
    <g transform="translate(540 940)">
      <rect x={-440} y={-420} width={880} height={840} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <path d={`M -280 220 Q -60 120 60 -40 Q 160 -180 260 -260`} stroke={CR} strokeWidth={10} fill="none" strokeDasharray="24 16" strokeDashoffset={-t * 4} />
      {[[-280, 220, 'BUNGAY'], [260, -260, 'BLYTHBURGH']].map(([x, y, n]) => <g key={n as string}><circle cx={x as number} cy={y as number} r={20} fill={CR} stroke={INK} strokeWidth={4} /><text x={(x as number) + (n === 'BUNGAY' ? 30 : -30)} y={(y as number) + 70} textAnchor={n === 'BUNGAY' ? 'start' : 'end'} fontFamily="serif" fontWeight={700} fontSize={46} fill="#2A1E12">{n as string}</text></g>)}
      <g transform={`translate(${lerp(-280, 260, clamp(t / 50))} ${lerp(220, -260, clamp(t / 50))}) scale(0.18)`}><BlackShuckX x={0} feet={0} t={t} dist={t * 10} rim="#2A1E12" /></g>
    </g>
    <Tag t={t - 4} text="12 MILES AWAY" x={540} y={380} c={GOLD} s={52} />
  </g>
);
export const S23: S = ({ t }) => (   // Holy Trinity, Blythburgh, on the marsh in the storm
  <g>
    <Storm t={t} id="23" fl={bolt(t, 'b23', 34)} />
    <Church t={t} id="23" x={460} base={1200} s={0.85} />
    <rect x={-300} y={1200} width={W + 600} height={900} fill="#1A2420" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100 - 20} 1200 l 10 -40 l 10 40`} stroke="#3A4A3A" strokeWidth={4} fill="none" />)}
    <Title t={t - 4} lines={['BLYTHBURGH']} y={410} size={116} color="#FFFFFF" />
  </g>
);
export const S24: S = ({ t }) => (   // a man and a boy flee down the aisle; the dog leaps behind them (rig run)
  <g>
    <Nave t={t} id="24" fl={bolt(t, 'b24', 30)} pews={false} vy={700} />
    <Rig x={lerp(200, 980, clamp(t / 70))} floor={1500} s={1.1} t={t / 30} pose={run(t * 11)} face="scared" look={[1, 0]} rim={GOLD} seed="man" muscle kind="coat" hair="short" hat="brim" />
    <Rig x={lerp(80, 760, clamp(t / 70))} floor={1500} s={0.75} t={t / 30} pose={run(t * 10 + 40)} face="scared" look={[1, 0]} rim={GOLD} seed="boy" muscle kind="tunic" hair="short" />
    <BlackShuckX x={lerp(-400, 260, clamp(t / 70))} feet={1520} s={0.9} t={t} dist={t * 12} snarl={1} />
    <Tag t={t - 4} text="A MAN AND A BOY" x={540} y={420} c={CR} />
  </g>
);
export const S25: S = ({ t }) => (   // the steeple crashes through the roof
  <g>
    <Storm t={t} id="25" fl={bolt(t + 1, 'b25', 60)} />
    <Church t={t} id="25" x={420} base={1320} s={1.05} fall={clamp((t - 6) / 26)} />
    {t > 26 ? Array.from({ length: 14 }, (_, i) => { const k = clamp((t - 26 - i) / 24); return <rect key={i} x={250 + random(`d25${i}`) * 300} y={1000 - Math.sin(k * Math.PI) * 240 + k * 200} width={20} height={20} fill="#3A3E46" transform={`rotate(${k * 300} ${260 + i * 20} 1000)`} opacity={1 - k * 0.5} />; }) : null}
    <rect x={-300} y={1320} width={W + 600} height={800} fill="#141A14" />
    <Tag t={t - 4} text="THE STEEPLE FELL" x={540} y={420} c={STORM} />
  </g>
);
export const S26: S = ({ t }) => (   // on his way out: he bounds through the north door into the rain
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={FLINT} />
    {Array.from({ length: 80 }, (_, i) => <ellipse key={i} cx={random(`f26${i}`) * 1080} cy={random(`g26${i}`) * 1800} rx={16} ry={12} fill="#3A3E46" />)}
    <path d="M 260 1500 L 260 760 Q 540 540 820 760 L 820 1500 Z" fill="#0A0E16" />
    <Storm t={t} id="26" fl={bolt(t, 'b26', 28)} top="#0A0E16" />
    <path d="M 260 1500 L 260 760 Q 540 540 820 760 L 820 1500 L 1380 1500 L 1380 -300 L -300 -300 L -300 1500 Z" fill={FLINT} />
    <path d="M 260 1500 L 260 760 Q 540 540 820 760 L 820 1500" stroke="#2A2E36" strokeWidth={20} fill="none" />
    <BlackShuckX x={lerp(150, 1000, clamp(t / 75))} feet={1500} s={0.85} t={t} dist={t * 13} />
    <rect x={-300} y={1500} width={W + 600} height={600} fill="#22252C" />
    <Tag t={t - 4} text="THROUGH THE NORTH DOOR" x={540} y={420} c={STORM} s={44} />
  </g>
);
const Door: React.FC<{ t: number; burn: number; day?: boolean }> = ({ t, burn, day }) => (
  <g>
    <rect x={180} y={400} width={720} height={1200} fill={day ? '#7A5A3A' : '#4A2E18'} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={180 + i * 90} y1={400} x2={180 + i * 90} y2={1600} stroke={day ? '#5A3E24' : '#2A1A0C'} strokeWidth={4} />)}
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${200 + random(`gr${i}`) * 680} ${420 + random(`gs${i}`) * 1160} q 10 30 0 60`} stroke={day ? '#6A4A2E' : '#3A2210'} strokeWidth={2} fill="none" />)}
    {[600, 1300].map((y) => <rect key={y} x={180} y={y} width={720} height={26} fill="#2A2A2E" />)}
    {/* the scorch marks: four burned claw-streaks */}
    {[0, 1, 2, 3].map((i) => { const k = clamp(burn - i * 0.12); const x = 420 + i * 70, y0 = 760 - i * 10; return <g key={i}>
      <path d={`M ${x} ${y0} Q ${x + 30} ${y0 + 200} ${x + 10} ${y0 + 400 * k}`} stroke="#0A0604" strokeWidth={26} strokeLinecap="round" fill="none" />
      {!day && k > 0 && k < 1 ? <circle cx={x + 10} cy={y0 + 400 * k} r={24} fill={FIRE} opacity={0.8} /> : null}
      {!day ? <path d={`M ${x} ${y0} Q ${x + 30} ${y0 + 200} ${x + 10} ${y0 + 400 * k}`} stroke={FIRE} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6 * (1 - burn * 0.5)} /> : null}
    </g>; })}
  </g>
);
export const S27: S = ({ t }) => <g><Bg id="27" top="#0A0806" bot="#1A120A" /><Door t={t} burn={eout(clamp(t / 30))} /><Glow x={540} y={950} r={400} c={FIRE} o={0.25 * (1 - clamp(t / 60))} /><Tag t={t - 4} text="BLACK SCORCH MARKS" x={540} y={330} c={FIRE} /></g>;
export const S28: S = ({ t }) => <g><Bg id="28" top="#8AA0B8" bot="#D8E0E8" /><Rays x={1000} y={100} t={t} n={6} o={0.25} dir={130} /><Door t={t} burn={1} day /><Tag t={t - 4} text="STILL THERE TODAY" x={540} y={330} c="#FFFFFF" /></g>;
export const S29: S = ({ t }) => (   // a modern hand touches the marks
  <g>
    <Bg id="29" top="#5A3E24" bot="#7A5A3A" />
    <g transform="translate(-540 -400) scale(2)"><Door t={t} burn={1} day /></g>
    <Hand x={600} y={lerp(1700, 1260, eout(clamp(t / 30)))} s={1.5} rot={-12} cuff="#2A4A6A" />
    <Tag t={t - 4} text="YOU CAN TOUCH THEM" x={540} y={330} c="#FFFFFF" />
  </g>
);

// ---------------------------------------------------------------- what really happened
export const S30: S = ({ t }) => (   // WHAT REALLY HAPPENED? an empty church, one candle
  <g>
    <Nave t={t} id="30" pews />
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#000" opacity={0.45} />
    <Candle x={540} y={1250} t={t} s={1.2} />
    <Title t={t - 2} lines={['WHAT REALLY', 'HAPPENED?']} y={410} size={104} color="#FFFFFF" />
  </g>
);
export const S31: S = ({ t }) => {   // ball lightning rolling down the aisle
  const k = clamp(t / 80), x = 540 + Math.sin(t * 0.2) * 30, y = lerp(900, 1500, k), r = lerp(30, 90, k);
  return (
    <g>
      <Nave t={t} id="31" fl={0.15} />
      <Glow x={x} y={y} r={r * 5} c="#B8E0FF" o={0.5} />
      <circle cx={x} cy={y} r={r} fill="#F0F8FF" />
      {Array.from({ length: 8 }, (_, i) => { const a = i * 0.785 + t * 0.4; return <path key={i} d={`M ${x + Math.cos(a) * r} ${y + Math.sin(a) * r} l ${Math.cos(a) * r * 0.8 + Math.sin(t + i) * 10} ${Math.sin(a) * r * 0.8}`} stroke="#E8F4FF" strokeWidth={4} />; })}
      <Tag t={t - 4} text="BALL LIGHTNING?" x={540} y={420} c={STORM} s={52} />
    </g>
  );
};
export const S32: S = ({ t }) => (   // 2014: archaeologists dig a trench (rig bending)
  <g>
    <Bg id="32" top="#8AB0D0" bot="#D8E4E8" />
    <rect x={-300} y={1200} width={W + 600} height={900} fill="#6A5A3A" />
    <path d="M 200 1240 L 880 1240 L 840 1420 L 240 1420 Z" fill="#3A2E1E" stroke="#2A1E10" strokeWidth={4} />
    {[[180, 1240], [900, 1240]].map(([x, y], i) => <line key={i} x1={x} y1={y - 120} x2={x} y2={y} stroke="#D8C060" strokeWidth={6} />)}
    <path d="M 180 1130 L 900 1130" stroke="#E8D070" strokeWidth={4} strokeDasharray="20 12" />
    <Rig x={330} floor={1240} s={0.95} t={t / 30} pose={bend(t / 30, 0.6 + 0.3 * Math.abs(Math.sin(t * 0.07)), 90)} face="neutral" look={[1, 0.6]} rim="#FFFFFF" seed="arc1" muscle kind="tunic" hair="short" hat="cap" hold={<g><rect x={-4} y={0} width={8} height={40} fill="#4A3A2A" /><path d="M -12 40 L 12 40 L 0 64 Z" fill="#9AA0A8" /></g>} />
    <T x={800} feet={1240} t={t} s={0.95} flip pose="point" face="shock" kind="modern" hair="long" seed="arc2" accent="#E87AA8" rim="#FFFFFF" look={[-1, 0.6]} />
    <Title t={t - 2} lines={['2014']} y={410} size={130} color="#14202A" />
  </g>
);
const Skeleton: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number }> = ({ x, y, s = 1, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} stroke="#E8E0C8" strokeLinecap="round" fill="none">
    <path d="M -200 -20 Q 0 -60 180 -30" strokeWidth={10} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-120 + i * 16} -40 Q ${-130 + i * 16} 10 ${-110 + i * 18} 50`} strokeWidth={6} />)}
    <path d="M 180 -30 L 230 -70 Q 290 -80 330 -50 L 300 -20 Q 250 -10 220 -20 Z" strokeWidth={8} fill="#E8E0C8" fillOpacity={0.15} />
    <circle cx={260} cy={-55} r={10} strokeWidth={4} />
    <path d="M -200 -20 Q -260 0 -320 -10" strokeWidth={5} strokeDasharray="10 8" />
    {[[-160, -10], [-120, 0], [120, -20], [160, -24]].map(([lx, ly], i) => <path key={i} d={`M ${lx} ${ly} L ${lx + (i % 2 ? 30 : -20)} ${ly + 120} L ${lx + (i % 2 ? 10 : -40)} ${ly + 230}`} strokeWidth={8} />)}
    <ellipse cx={-170} cy={-10} rx={40} ry={26} strokeWidth={6} />
  </g>
);
export const S33: S = ({ t }) => (   // the bones of a huge dog in the trench, top-down
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#5A4A30" />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={random(`s33${i}`) * 1080} cy={300 + random(`t33${i}`) * 1500} r={3 + random(`u33${i}`) * 6} fill="#4A3A22" />)}
    <rect x={100} y={600} width={880} height={800} fill="#3A2E1E" stroke="#2A1E10" strokeWidth={6} />
    <Skeleton x={540} y={1000} s={1.1} rot={-6} o={clamp(t / 20)} />
    <g transform="translate(160 1360)"><rect x={0} y={0} width={300} height={20} fill="#E8E8E8" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 50} y={0} width={25} height={20} fill={CR} />)}</g>
    <Tag t={t - 4} text="THE BONES OF A HUGE DOG" x={540} y={420} c={GOLD} s={44} />
  </g>
);
export const S34: S = ({ t }) => (   // the ruined abbey nearby
  <g>
    <Bg id="34" top="#6A8AA8" bot="#C8D4DC" />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#4A6A3A" />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={120 + i * 230} y={620 + (i % 2) * 80} width={70} height={630 - (i % 2) * 80} fill="#8A8478" stroke={INK} strokeWidth={4} />{i < 3 ? <path d={`M ${190 + i * 230} ${760 + (i % 2) * 20} Q ${270 + i * 230} 600 ${350 + i * 230} ${760 - (i % 2) * 40}`} stroke="#8A8478" strokeWidth={50} fill="none" /> : null}</g>)}
    <path d="M 760 700 L 760 1250 L 1000 1250 L 1000 860 Z" fill="#7A7468" stroke={INK} strokeWidth={4} />
    <Tag t={t - 4} text="AN OLD ABBEY" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S35: S = ({ t }) => (   // 7 feet tall on its hind legs: the dog rears beside a ruler and a man
  <g>
    <Bg id="35" top="#14161C" bot="#2A2E36" />
    <rect x={-300} y={1400} width={W + 600} height={700} fill="#1A1C22" />
    <g transform="translate(210 1400)"><rect x={-20} y={-720} width={40} height={720} fill="#E8D8A0" stroke={INK} strokeWidth={4} />{Array.from({ length: 8 }, (_, i) => <g key={i}><line x1={-20} y1={-i * 100} x2={14} y2={-i * 100} stroke={INK} strokeWidth={4} /><text x={34} y={-i * 100 + 12} fontFamily={FONT.title} fontWeight={800} fontSize={30} fill="#E8D8A0">{i} FT</text></g>)}</g>
    <g transform={`translate(620 1400) rotate(${-lerp(0, 62, eout(clamp(t / 30)))} -120 0)`}><BlackShuckX x={0} feet={0} s={1.0} t={t} snarl={0.5} /></g>
    <T x={840} feet={1400} t={t} s={0.9} flip pose="shock" face="shock" kind="modern" hair="short" seed="ref" rim={STORM} look={[-1, -1]} />
    <Title t={t - 6} lines={['7 FEET TALL']} y={410} size={110} color={FIRE} />
  </g>
);
export const S36: S = ({ t }) => (   // today: Bungay's market place by day
  <g>
    <Bg id="36" top="#6AA8D8" bot="#D8E8F0" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={i * 190 - 30} y={820 - (i % 3) * 50} width={170} height={460 + (i % 3) * 50} fill={['#C8A07A', '#E8D8C0', '#B87A5A'][i % 3]} stroke={INK} strokeWidth={4} /><path d={`M ${i * 190 - 40} ${820 - (i % 3) * 50} L ${i * 190 + 55} ${740 - (i % 3) * 50} L ${i * 190 + 150} ${820 - (i % 3) * 50} Z`} fill="#6A3A2A" stroke={INK} strokeWidth={4} /><rect x={i * 190} y={900 - (i % 3) * 50} width={46} height={64} fill="#2A3A4A" /><rect x={i * 190 + 80} y={900 - (i % 3) * 50} width={46} height={64} fill="#2A3A4A" /></g>)}
    <rect x={-300} y={1280} width={W + 600} height={800} fill="#8A8A88" />
    <Rig x={100 + t * 2.4} floor={1340} s={0.8} t={t / 30} pose={walk(t * 2.4)} face="happy" look={[1, 0]} rim="#FFFFFF" seed="town" muscle kind="coat" hair="short" hat="cap" />
    <Title t={t - 4} lines={['BUNGAY TODAY']} y={410} size={104} color="#14202A" />
  </g>
);
export const S37: S = ({ t }) => (   // the town sign: the black dog on a lightning bolt
  <g>
    <Bg id="37" top="#7AB0D8" bot="#E0ECF0" />
    <rect x={530} y={1000} width={24} height={500} fill="#2A2A2A" />
    <rect x={-300} y={1480} width={W + 600} height={600} fill="#6A8A4A" />
    <g transform={`translate(540 860) rotate(${Math.sin(t * 0.06) * 3})`}>
      <path d="M -300 -300 L 300 -300 L 300 160 Q 0 300 -300 160 Z" fill="#E8D8A0" stroke="#2A2A2A" strokeWidth={12} />
      <path d="M 60 -280 L -40 -80 L 40 -80 L -60 150" stroke={GOLD} strokeWidth={30} fill="none" strokeLinejoin="miter" />
      <path d="M 60 -280 L -40 -80 L 40 -80 L -60 150" stroke="#5A3A10" strokeWidth={6} fill="none" />
      <g transform="translate(-30 80) scale(0.5)" style={{ filter: 'brightness(0.6)' }}><BlackShuckX x={0} feet={0} t={t} rim="#000" eye="#FF3020" /></g>
      <text y={-200} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={64} fill="#2A2A2A">BUNGAY</text>
    </g>
    <Tag t={t - 4} text="THE TOWN SIGN" x={540} y={380} c="#FFFFFF" />
  </g>
);
export const S38: S = ({ t }) => (   // walking home alone at night (rig, from behind on a lane)
  <g>
    <Bg id="38" top="#02040A" bot="#0E1824" />
    <Stars t={t} n={50} />
    <Moon x={260} y={460} r={60} />
    {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={i < 5 ? 80 - i * 10 : 1000 + (i - 5) * 10} cy={1300 - (i % 5) * 120} rx={180} ry={100} fill="#05080A" />)}
    <path d="M 120 2200 Q 480 1400 520 1180 L 560 1180 Q 600 1400 960 2200 Z" fill="#1A1E22" />
    <Rig x={540} floor={lerp(1560, 1420, clamp(t / 100))} s={lerp(1.1, 0.9, clamp(t / 100))} t={t / 30} pose={walk(t * 2)} face="worried" look={[0, 0]} rim={STORM} seed="walker" muscle kind="coat" hair="short" />
    <Tag t={t - 4} text="WALKING HOME ALONE" x={540} y={420} c={STORM} />
  </g>
);
export const S39: S = ({ t }) => (   // paw prints appearing in the mud, getting closer
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#3A3228" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={random(`m39${i}`) * 1080} cy={400 + random(`n39${i}`) * 1400} rx={30} ry={12} fill="#2E2820" />)}
    <Glow x={540} y={500} r={500} c={STORM} o={0.15} />
    {Array.from({ length: 6 }, (_, i) => { const y = 600 + i * 160, x = 540 + (i % 2 ? 80 : -80), o = clamp((t - i * 7) / 4), sc = 0.6 + i * 0.1;
      return <g key={i} opacity={o} transform={`translate(${x} ${y}) scale(${sc})`}><ellipse cx={0} cy={20} rx={40} ry={34} fill="#0A0806" />{[-1, -0.35, 0.35, 1].map((k, j) => <ellipse key={j} cx={k * 40} cy={-32 + Math.abs(k) * 12} rx={14} ry={18} fill="#0A0806" />)}{[-1, -0.35, 0.35, 1].map((k, j) => <path key={`c${j}`} d={`M ${k * 44} ${-48 + Math.abs(k) * 12} l ${k * 4} -14`} stroke="#060708" strokeWidth={4} />)}</g>; })}
    <Tag t={t - 2} text="PAWS BEHIND YOU" x={540} y={420} c={FIRE} />
  </g>
);
export const S40: S = ({ t }) => (   // DON'T LOOK BACK: the head looms out of the dark
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#020204" />
    <ShuckHead x={540} y={lerp(1150, 1000, eout(clamp(t / 30)))} s={lerp(1.6, 2.2, eout(clamp(t / 40)))} t={t} snarl={1} glow={clamp(t / 8)} />
    <Title t={t - 2} lines={["DON'T", 'LOOK BACK']} y={410} size={110} color="#FFFFFF" />
  </g>
);
export const S41: S = ({ t }) => (   // end card: the dog on the church tower roof, lightning, the moon
  <g>
    <Storm t={t} id="41" fl={bolt(t + 20, 'b41', 50)} rain={false} />
    <Moon x={540} y={780} r={260} c="#D8E4EC" />
    <Church t={t} id="41" x={300} base={1700} s={1.0} spire={false} />
    <BlackShuckX x={600} feet={1110} s={0.55} t={t} snarl={0.3} />
    <rect x={-300} y={1700} width={W + 600} height={500} fill="#0A0C10" />
    <Title t={t - 4} lines={['FOLLOW FOR', 'PART 8']} y={410} size={100} color={FIRE} />
  </g>
);
