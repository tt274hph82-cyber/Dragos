import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import { Rig, walk, run, stand, bend } from '../rig-test/rig';
import { W, INK, EMBER, EMBER2, BONE, WOOD, WOOD2, scr, clamp, lerp, ease, eout, popIn, Bg, Stars, Moon, Glow, Title, Tag, Candle } from '../baba-yaga/kit';
import { Rays } from '../great-stink/shots';
import words from './words.json';

// "Mothman" (Grimfolk dark legends, part 6): Point Pleasant, West Virginia, 1966-67. Detailed toons and the muscle
// rig; a cold 1960s night in teal and navy, car headlights in warm white, the Mothman a black winged shape whose
// only colour is two glowing red eyes.

type S = React.FC<ShotProps>;
const RED = '#FF2A2A', TEAL2 = '#7FD8E8', HEAD = '#FFF4D0', SILV = '#C8D0D8', GOLD = '#F2C25A', NAVY = '#0A1424';
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type TP = React.ComponentProps<typeof Toon>;
const T: React.FC<TP> = (p) => <Toon detail iris="#5A4A3A" {...p} />;

// ---------------------------------------------------------------- the Mothman
/** Tall, headless, broad-shouldered black shape; wings folded like a cloak (spread 0) or wide open (1); red eyes in the chest. */
const Moth: React.FC<{ x: number; feet: number; s?: number; t: number; spread?: number; step?: number; eyes?: number; rim?: string; hover?: number; flip?: boolean }> = ({ x, feet, s = 1, t, spread = 0, step = 0, eyes = 1, rim = TEAL2, hover = 0, flip }) => {
  const sp = clamp(spread), flap = Math.sin(t * 0.35) * 0.08 * sp, by = -hover - Math.sin(t * 0.1) * 4 * (hover ? 1 : 0.3);
  const wing = (d: number) => {
    const sx = d * 70, sy = -420;
    const tipX = d * lerp(110, 470, sp), tipY = lerp(-300, -640 - flap * 400, sp);
    const midX = d * lerp(120, 420, sp), midY = lerp(-120, -300, sp);
    const lowX = d * lerp(90, 200, sp), lowY = lerp(-60, -200, sp);
    return `M ${sx} ${sy} Q ${d * lerp(110, 300, sp)} ${lerp(-480, -700, sp)} ${tipX} ${tipY} L ${midX} ${midY} Q ${lerp(midX, lowX, 0.5)} ${midY + 20} ${lowX} ${lowY} Q ${d * 50} ${lerp(-60, -180, sp)} ${d * 30} -260 Z`;
  };
  const legA = Math.sin(step * Math.PI) * 0.35;
  const legP = (d: number) => { const a = d > 0 ? legA : -legA * 0.6, kx = Math.sin(a) * 110, fx = Math.sin(a * 1.4) * 210; return `M ${d * 30 - 26} -230 Q ${d * 30 + kx - 40} -120 ${d * 26 + fx - 18} 0 L ${d * 26 + fx + 30} 0 Q ${d * 30 + kx + 30} -120 ${d * 30 + 34} -230 Z`; };
  return (
    <g transform={`translate(${x} ${feet + by}) scale(${flip ? -s : s} ${s})`}>
      {hover ? null : <ellipse cx={0} cy={0} rx={130} ry={18} fill="#000" opacity={0.5} filter="url(#gsB6)" />}
      {[-1, 1].map((d) => <g key={d}>
        <path d={wing(d)} fill="#05060A" stroke={rim} strokeWidth={3} strokeOpacity={0.7} />
        {sp > 0.3 ? [0.3, 0.55, 0.8].map((k) => <path key={k} d={`M ${d * 70} -420 L ${d * lerp(120, 450, k * sp)} ${lerp(-480, -360 + k * 200, sp)}`} stroke="#1A1E2A" strokeWidth={5} />) : null}
      </g>)}
      {[-1, 1].map((d) => <path key={d} d={legP(d)} fill="#06070B" stroke={rim} strokeWidth={2} strokeOpacity={0.6} />)}
      <path d="M -70 -230 Q -96 -360 -86 -430 Q -60 -500 0 -505 Q 60 -500 86 -430 Q 96 -360 70 -230 Z" fill="#06070B" stroke={rim} strokeWidth={3} />
      <path d="M -40 -480 Q 0 -495 40 -480" stroke="#1E2230" strokeWidth={6} fill="none" />
      {[-1, 1].map((d) => <path key={d} d={`M ${d * 84} -420 Q ${d * 110} -330 ${d * 96} -250 L ${d * 80} -250 Q ${d * 90} -330 ${d * 70} -400 Z`} fill="#0A0C12" />)}
      {eyes > 0 ? [-1, 1].map((d) => <g key={d} opacity={eyes}>
        <circle cx={d * 36} cy={-400} r={70} fill={RED} opacity={0.35} filter="url(#gsB12)" style={scr} />
        <ellipse cx={d * 36} cy={-400} rx={26} ry={t % 80 < 3 ? 2 : 16} fill={RED} transform={`rotate(${d * -12} ${d * 36} -400)`} />
        <ellipse cx={d * 32} cy={-404} rx={9} ry={t % 80 < 3 ? 1 : 5} fill="#FFD0C0" />
      </g>) : null}
    </g>
  );
};
/** A 1960s sedan, side view; heads in the windows, headlight beam ahead. */
const Car: React.FC<{ x: number; y: number; s?: number; t: number; beam?: number; flip?: boolean; c?: string; heads?: boolean }> = ({ x, y, s = 1, t, beam = 1, flip, c = '#1A3A4A', heads = true }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {beam ? <path d="M 250 -70 L 1100 -220 L 1100 80 Z" fill={HEAD} opacity={0.22 * beam} filter="url(#gsB12)" style={scr} /> : null}
    <ellipse cx={0} cy={10} rx={300} ry={20} fill="#000" opacity={0.5} />
    <path d="M -290 -20 L -280 -90 Q -200 -110 -140 -110 L -90 -190 Q 0 -200 90 -190 L 150 -110 Q 240 -105 280 -80 L 290 -20 Z" fill={c} stroke={INK} strokeWidth={6} />
    <path d="M -80 -180 L -120 -112 L -10 -112 L -10 -182 Z M 10 -182 L 10 -112 L 130 -112 L 82 -180 Z" fill="#0A1018" stroke={SILV} strokeWidth={3} />
    {heads ? <g><circle cx={-60} cy={-140} r={24} fill="#000" /><circle cx={60} cy={-140} r={24} fill="#000" /></g> : null}
    <path d="M -290 -50 H 290" stroke={SILV} strokeWidth={5} />
    {[-180, 180].map((d) => <g key={d} transform={`translate(${d} -10) rotate(${t * 20})`}><circle r={46} fill="#0A0A0E" stroke={INK} strokeWidth={4} /><circle r={22} fill={SILV} /><path d="M -18 0 H 18 M 0 -18 V 18" stroke="#6A7280" strokeWidth={4} /></g>)}
    <ellipse cx={282} cy={-62} rx={10} ry={16} fill={HEAD} /><circle cx={282} cy={-62} r={40} fill={HEAD} opacity={0.5 * beam} filter="url(#gsB12)" />
    <rect x={-296} y={-66} width={10} height={20} fill={RED} />
  </g>
);
const Road: React.FC<{ t: number; id: string; hor?: number; trees?: boolean }> = ({ t, id, hor = 1000, trees = true }) => (
  <g>
    <Bg id={id} top="#02040A" bot={NAVY} />
    <Stars t={t} n={40} y1={hor - 200} />
    {trees ? Array.from({ length: 12 }, (_, i) => { const x = i * 100 - 40, h = 160 + random(`tr${id}${i}`) * 200; return <path key={i} d={`M ${x} ${hor - h} L ${x + 60} ${hor} L ${x - 60} ${hor} Z`} fill="#03060A" />; }) : null}
    <rect x={-300} y={hor} width={W + 600} height={1200} fill="#05080E" />
  </g>
);
const Gauge: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={300} fill="#0A0C10" stroke={SILV} strokeWidth={14} />
    {Array.from({ length: 13 }, (_, i) => { const a = (-210 + i * 20) * Math.PI / 180; return <g key={i}><line x1={Math.cos(a) * 250} y1={Math.sin(a) * 250} x2={Math.cos(a) * 285} y2={Math.sin(a) * 285} stroke={i > 9 ? RED : '#E8E8E8'} strokeWidth={8} /><text x={Math.cos(a) * 205} y={Math.sin(a) * 205 + 16} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={i > 9 ? RED : '#E8E8E8'}>{i * 10}</text></g>; })}
    {(() => { const a = (-210 + (v / 10) * 20) * Math.PI / 180; return <line x1={0} y1={0} x2={Math.cos(a) * 260} y2={Math.sin(a) * 260} stroke={RED} strokeWidth={12} strokeLinecap="round" />; })()}
    <circle r={26} fill={SILV} />
    <text y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#8A9098">MPH</text>
  </g>
);
/** The Silver Bridge: two towers, eyebar chains, deck with cars; `fall` 0..1 drops the deck into the river. */
const Bridge: React.FC<{ t: number; y?: number; fall?: number; cars?: boolean }> = ({ t, y = 1100, fall = 0, cars = true }) => {
  const f = eout(fall);
  return (
    <g>
      {[260, 820].map((x, i) => <g key={x} transform={`translate(${x} ${y + f * 300}) rotate(${(i ? 1 : -1) * f * 25})`}><rect x={-22} y={-420} width={44} height={520} fill={SILV} stroke={INK} strokeWidth={5} /><rect x={-40} y={-430} width={80} height={24} fill={SILV} stroke={INK} strokeWidth={4} /></g>)}
      {f < 0.2 ? <path d={`M -300 ${y - 80} Q 0 ${y - 40} 260 ${y - 420} Q 540 ${y - 60} 820 ${y - 420} Q 1100 ${y - 40} 1380 ${y - 80}`} stroke={SILV} strokeWidth={14} fill="none" /> : null}
      {f < 0.2 ? Array.from({ length: 16 }, (_, i) => { const x = 300 + i * 32, k = (x - 260) / 560, cy = y - 420 + (1 - Math.pow(2 * k - 1, 2)) * 360; return <line key={i} x1={x} y1={cy} x2={x} y2={y} stroke={SILV} strokeWidth={4} />; }) : null}
      {[-300, 260, 540, 820].map((x0, i) => <g key={i} transform={`translate(${x0 + 140} ${y + f * (500 + i * 120)}) rotate(${f * (i % 2 ? 30 : -24)})`}>
        <rect x={-140} y={0} width={280} height={30} fill={SILV} stroke={INK} strokeWidth={5} />
        {cars ? <g><rect x={-90} y={-36} width={70} height={36} rx={10} fill={['#8A2A2A', '#2A5A8A', '#D8C04A', '#3A6A3A'][i]} /><circle cx={-20} cy={-18} r={8} fill={HEAD} /><rect x={30} y={-36} width={70} height={36} rx={10} fill={['#3A6A3A', '#8A2A2A', '#2A5A8A', '#D8C04A'][i]} /></g> : null}
      </g>)}
    </g>
  );
};
const River: React.FC<{ y: number; t: number; c?: string }> = ({ y, t, c = '#0E2030' }) => (
  <g><rect x={-300} y={y} width={W + 600} height={1200} fill={c} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 140 + t * 2) % 1300) - 100} ${y + 40 + i * 50} h 80`} stroke={TEAL2} strokeWidth={4} opacity={0.3} />)}</g>
);
const Bunker: React.FC<{ x: number; base: number; s?: number; door?: boolean }> = ({ x, base, s = 1, door = true }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <path d="M -260 0 Q -240 -260 0 -270 Q 240 -260 260 0 Z" fill="#2A3A30" stroke={INK} strokeWidth={6} />
    <path d="M -200 -120 Q -100 -220 0 -230" stroke="#3A5040" strokeWidth={10} fill="none" />
    {door ? <g><rect x={-80} y={-170} width={160} height={170} fill="#5A6058" stroke={INK} strokeWidth={6} /><rect x={-60} y={-150} width={120} height={150} fill="#020304" /></g> : null}
  </g>
);
const Paper: React.FC<{ x: number; y: number; s?: number; rot?: number; head: string; sub?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, head, sub, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-400} y={-540} width={800} height={1080} fill="#E8E2D2" stroke={INK} strokeWidth={6} />
    <text y={-440} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={50} fill={INK}>THE REGISTER</text>
    <rect x={-360} y={-410} width={720} height={6} fill={INK} />
    <text y={-300} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={110} fill={INK}>{head}</text>
    {sub ? <text y={-210} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={46} fill="#3A3A3A">{sub}</text> : null}
    <rect x={-340} y={-170} width={330} height={260} fill="#2A2A30" />
    {children}
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i % 2 ? 20 : -340} y={(i % 2 ? -170 : 120) + Math.floor(i / 2) * 50} width={320} height={12} fill="#8A8A8A" />)}
  </g>
);

// ---------------------------------------------------------------- hook
export const S1: S = ({ t }) => (   // it fills the headlights, wings wide, red eyes, over the car's hood
  <g>
    <Road t={t} id="1" hor={1050} />
    <path d="M 160 1920 L 440 1050 L 640 1050 L 920 1920 Z" fill="#14161C" />
    <path d="M -200 1920 L 400 900 L 680 900 L 1280 1920 Z" fill={HEAD} opacity={0.16} filter="url(#gsB12)" style={scr} />
    <Moth x={540} feet={1250} t={t} s={1.55} spread={0.6 + 0.4 * eout(clamp(t / 12))} />
    <path d="M -300 1920 L -300 1620 Q 540 1520 1380 1620 L 1380 1920 Z" fill="#1A3A4A" stroke={SILV} strokeWidth={6} />
    {[200, 880].map((x) => <g key={x}><circle cx={x} cy={1640} r={40} fill={HEAD} /><Glow x={x} y={1640} r={160} c={HEAD} o={0.6} /></g>)}
    <Title t={t + 8} lines={['IT CHASED', 'THEIR CAR']} y={410} size={110} color="#FFFFFF" kicker="NOVEMBER 1966" />
  </g>
);
export const S2: S = ({ t }) => (   // two couples drive a lonely road at midnight
  <g>
    <Road t={t} id="2" hor={1100} />
    <Moon x={820} y={470} r={80} />
    <rect x={-300} y={1180} width={W + 600} height={60} fill="#14161C" />
    <Car x={200 + t * 3} y={1210} s={1.0} t={t} />
    <Tag t={t - 4} text="MIDNIGHT" x={540} y={420} c={TEAL2} />
  </g>
);
export const S3: S = ({ t }) => {   // something steps out of the trees into the beams
  const k = clamp(t / 40);
  return (
    <g>
      <Road t={t} id="3" hor={1080} />
      <path d="M 300 1920 L 500 1080 L 580 1080 L 780 1920 Z" fill="#14161C" />
      <path d="M -200 1920 L 460 1000 L 620 1000 L 1280 1920 Z" fill={HEAD} opacity={0.14} filter="url(#gsB12)" style={scr} />
      <Moth x={lerp(160, 520, ease(k))} feet={1220} t={t} s={0.9} step={k * 3} spread={0} />
      <Tag t={t - 4} text="7 FEET TALL" x={540} y={420} c={HEAD} />
    </g>
  );
};
export const S4: S = ({ t }) => (   // the wings unfold
  <g>
    <Bg id="4" top="#02040A" bot="#10202E" />
    <Glow x={540} y={900} r={540} c={HEAD} o={0.18} />
    <Moth x={540} feet={1450} t={t} s={1.35} spread={eout(clamp((t - 6) / 26))} />
    <Tag t={t - 2} text="WINGS" x={540} y={420} c={TEAL2} s={60} />
  </g>
);
export const S5: S = ({ t }) => (   // the red eyes, very close
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#010103" />
    <Moth x={540} feet={1900 + 0} t={t} s={3.4} spread={0} eyes={clamp(t / 10)} rim="#2A0A0A" />
    <Tag t={t - 4} text="GLOWING RED EYES" x={540} y={420} c={RED} />
  </g>
);
export const S6: S = ({ t }) => (   // a foot slams the gas pedal, the cabin lit by dash glow
  <g>
    <Bg id="6" top="#05080E" bot="#0E1824" />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#0A0C10" />
    <rect x={380} y={1080} width={260} height={60} rx={10} fill="#2A2A30" stroke={SILV} strokeWidth={4} transform={`rotate(${t > 8 ? 14 : 0} 380 1140)`} />
    <g transform={`translate(${520} ${lerp(720, t > 8 ? 1040 : 900, eout(clamp(t / 8)))})`}>
      <path d="M -40 -600 L -50 -40 Q -60 0 -20 4 L 150 10 Q 210 20 200 50 L -80 60 Q -110 40 -100 -40 L -120 -600 Z" fill="#3A3A48" stroke={TEAL2} strokeWidth={4} /><path d="M -80 -300 L -50 -300" stroke="#24242E" strokeWidth={6} />
      <rect x={-90} y={10} width={260} height={50} rx={10} fill="#05050A" />
    </g>
    <Glow x={540} y={1000} r={300} c={GOLD} o={0.15} />
    <Title t={t - 2} lines={['FLOOR IT.']} y={410} size={120} color="#FFFFFF" />
  </g>
);
export const S7: S = ({ t }) => (   // the speedometer needle past 100
  <g>
    <Bg id="7" top="#05080E" bot="#14202E" />
    <Gauge x={540} y={900} v={lerp(30, 105, eout(clamp(t / 30))) + Math.sin(t * 0.9) * 1.5} s={1.2} />
    <Glow x={540} y={900} r={420} c={RED} o={0.12} />
    <Tag t={t - 6} text="100+ MPH" x={540} y={420} c={RED} s={56} />
  </g>
);
export const S8: S = ({ t }) => (   // through the rear window: it flies right behind them
  <g>
    <Road t={t} id="8" hor={980} trees />
    <path d="M 440 980 L 640 980 L 1180 1920 L -100 1920 Z" fill="#14161C" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={530} y={1000 + ((i * 160 + t * 30) % 960)} width={20} height={60 + ((i * 160 + t * 30) % 960) * 0.1} fill="#C8C060" opacity={0.6} />)}
    <Moth x={540 + Math.sin(t * 0.15) * 40} feet={1150} t={t} s={1.0} spread={1} hover={60} />
    <path d="M -300 -300 H 1380 V 2200 H -300 Z M 140 560 Q 540 480 940 560 L 1000 1360 Q 540 1420 80 1360 Z" fill="#0A0C12" fillRule="evenodd" />
    <circle cx={540} cy={1680} r={0} />
    <Tag t={t - 4} text="IT KEPT UP" x={540} y={420} c={RED} s={56} />
  </g>
);
export const S9: S = ({ t }) => (   // reveal: MOTHMAN on a hilltop against a huge moon
  <g>
    <Bg id="9" top="#02040A" bot="#14283A" />
    <Moon x={540} y={820} r={330} c="#E8F0F4" />
    <path d="M -300 1350 Q 540 1150 1380 1350 L 1380 2000 L -300 2000 Z" fill="#05080E" />
    <Moth x={540} feet={1260} t={t} s={1.15} spread={1} rim={TEAL2} />
    <Title t={t - 4} lines={['MOTHMAN']} y={410} size={140} color={RED} kicker="PART 6" />
  </g>
);

// ---------------------------------------------------------------- Point Pleasant
export const S10: S = ({ t }) => (   // the town sign at the edge of Point Pleasant
  <g>
    <Bg id="10" top="#06101C" bot="#2A3A4A" />
    <Stars t={t} n={30} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={i * 200 - 40} y={1000 - (i % 3) * 60} width={150} height={240 + (i % 3) * 60} fill="#0A1220" /><rect x={i * 200} y={1060 - (i % 3) * 60} width={30} height={40} fill={GOLD} opacity={0.7} /></g>)}
    <rect x={-300} y={1240} width={W + 600} height={800} fill="#0A0E14" />
    <g transform="translate(540 1000)">
      <rect x={-12} y={60} width={24} height={200} fill="#6A7280" /><rect x={-380} y={-140} width={760} height={220} rx={14} fill="#1A5A3A" stroke="#E8E8E8" strokeWidth={8} />
      <text y={-50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={76} fill="#FFFFFF">POINT PLEASANT</text>
      <text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#FFFFFF">WEST VIRGINIA</text>
    </g>
  </g>
);
export const S11: S = ({ t }) => (   // the parked car by a fence: TNT AREA, KEEP OUT
  <g>
    <Road t={t} id="11" hor={1120} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 100} y1={980} x2={i * 100} y2={1140} stroke="#4A5058" strokeWidth={6} />)}
    {Array.from({ length: 4 }, (_, i) => <line key={i} x1={-50} y1={1000 + i * 40} x2={1130} y2={1000 + i * 40} stroke="#4A5058" strokeWidth={3} />)}
    <g transform="translate(300 1000)"><rect x={-130} y={-80} width={260} height={130} fill="#D8C8A0" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={48} fill="#8A1A1A">TNT AREA</text><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={32} fill={INK}>KEEP OUT</text></g>
    <Car x={680} y={1240} s={0.9} t={0} beam={0.4} flip />
    <Tag t={t - 4} text="AN OLD WWII PLANT" x={540} y={420} c={TEAL2} />
  </g>
);
export const S12: S = ({ t }) => (   // top-down map of the explosives plant, bunkers in rows
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#1A2A22" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={random(`m12x${i}`) * 1080} cy={500 + random(`m12y${i}`) * 900} r={30 + random(`m12r${i}`) * 30} fill="#102018" />)}
    {Array.from({ length: 24 }, (_, i) => { const x = 220 + (i % 4) * 210, y = 640 + Math.floor(i / 4) * 120; return <g key={i} opacity={popIn(t - i * 1.2)}><ellipse cx={x} cy={y} rx={60} ry={34} fill="#C8D0C0" stroke={INK} strokeWidth={4} /><rect x={x - 12} y={y + 20} width={24} height={14} fill={INK} /></g>; })}
    <path d="M 120 560 H 960 V 1380 H 120 Z" fill="none" stroke={RED} strokeWidth={6} strokeDasharray="20 14" />
    <Tag t={t - 4} text="EXPLOSIVES BUNKERS" x={540} y={420} c={RED} />
  </g>
);
export const S13: S = ({ t }) => (   // bunkers in the dark woods, ground level
  <g>
    <Bg id="13" top="#03060A" bot="#14202A" />
    <Moon x={260} y={500} r={70} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 140 - 30} y1={400} x2={i * 140 - 20} y2={1200} stroke="#03060A" strokeWidth={30 + (i % 3) * 10} />)}
    <rect x={-300} y={1200} width={W + 600} height={900} fill="#0A120E" />
    <Bunker x={260} base={1220} s={0.8} />
    <Bunker x={780} base={1260} s={1.1} />
    <rect x={-300} y={1150} width={W + 600} height={120} fill="#7FA8B8" opacity={0.15} filter="url(#gsB12)" />
    <Tag t={t - 4} text="BUNKERS IN THE WOODS" x={540} y={420} c={TEAL2} />
  </g>
);
export const S14: S = ({ t }) => (   // inside a bunker door: empty, two red dots at the far end
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#0A0C0A" />
    <path d="M 140 1500 L 140 760 Q 540 400 940 760 L 940 1500 Z" fill="#1A1E1A" />
    <path d="M 360 1300 L 360 940 Q 540 800 720 940 L 720 1300 Z" fill="#020302" />
    {[-1, 1].map((d) => <circle key={d} cx={540 + d * 16} cy={1060} r={5} fill={RED} opacity={clamp((t - 30) / 10)} />)}
    <rect x={-300} y={1500} width={W + 600} height={700} fill="#14180F" />
    <Title t={t - 2} lines={['EMPTY.', 'SILENT.']} y={410} size={110} color="#E8E8E8" />
  </g>
);
export const S15: S = ({ t }) => (   // morning at the sheriff's: the couples walk in (rig), the sheriff behind his desk
  <g>
    <Bg id="15" top="#3A3020" bot="#6A5A3A" />
    <rect x={620} y={420} width={300} height={360} fill="#BFD8E8" stroke="#3A2A1A" strokeWidth={14} />
    <Glow x={770} y={600} r={300} c="#FFF0C0" o={0.4} />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#3A2A1A" />
    <T x={800} feet={1310} t={t} s={1.05} flip pose="talk" face="worried" kind="coat" hair="short" hat="brim" seed="sher" rim={GOLD} look={[-1, 0]} />
    <rect x={620} y={1080} width={400} height={230} fill={WOOD} stroke={INK} strokeWidth={6} />
    <Rig x={60 + Math.min(t, 50) * 3.2} floor={1320} s={0.95} t={t / 30} pose={t < 50 ? walk(t * 3.2) : stand(t / 30, 'a')} face="scared" look={[1, 0]} rim={GOLD} seed="rog" muscle kind="tunic" hair="short" />
    <Rig x={-60 + Math.min(t, 50) * 3.2} floor={1320} s={0.88} t={t / 30} pose={t < 50 ? walk(t * 3.2 + 30) : stand(t / 30, 'b')} face="scared" look={[1, 0]} rim={GOLD} seed="lin" muscle kind="dress" hair="long" accent="#E87AA8" iris="#5A8A4A" />
    <Tag t={t - 4} text="THE SHERIFF" x={540} y={420} c={GOLD} />
  </g>
);
export const S16: S = ({ t }) => (   // NOT THE ONLY ONES: a wall of shocked faces
  <g>
    <Bg id="16" top="#06101C" bot="#1A2A3A" />
    {[[200, 1300, 'coat', 'short'], [420, 1340, 'dress', 'bun'], [660, 1320, 'worker', 'curly'], [880, 1360, 'modern', 'spiky']].map(([x, y, k, h], i) =>
      <T key={i} x={x as number} feet={y as number} t={t + i * 7} s={0.95} pose={i % 2 ? 'shock' : 'cover'} face={i % 2 ? 'shock' : 'scared'} kind={k as TP['kind']} hair={h as TP['hair']} seed={`w${i}`} rim={TEAL2} look={[0, -0.7]} />)}
    <Title t={t - 2} lines={['NOT THE', 'ONLY ONES']} y={410} size={110} color={RED} />
  </g>
);
export const S17: S = ({ t }) => (   // gravediggers at work in a cemetery (rig bending with a shovel)
  <g>
    <Bg id="17" top="#3A4A5A" bot="#8A9AA8" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={80 + i * 180} y={1080 - (i % 2) * 20} width={70} height={120} rx={30} fill="#5A6068" stroke={INK} strokeWidth={4} /></g>)}
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${i * 180 - 40} 1000 L ${i * 180 + 40} 600 L ${i * 180 + 120} 1000 Z`} fill="#2A3A34" />)}
    <rect x={-300} y={1200} width={W + 600} height={800} fill="#2A3A2A" />
    <path d="M 420 1240 H 760 V 1300 H 420 Z" fill="#14100A" />
    <path d="M 760 1240 Q 860 1160 940 1240 Z" fill="#4A3A22" />
    <Rig x={340} floor={1250} s={1.05} t={t / 30} pose={bend(t / 30, 0.5 + 0.4 * Math.abs(Math.sin(t * 0.08)), 90)} face="neutral" look={[1, 0.5]} rim="#E8E8E8" seed="gd1" muscle kind="tunic" hair="short" hat="cap"
      hold={<g><line x1={0} y1={-60} x2={0} y2={140} stroke={WOOD} strokeWidth={8} /><path d="M -24 140 L 24 140 L 20 190 L -20 190 Z" fill="#8A9098" /></g>} />
    <T x={860} feet={1250} t={t} s={1.0} flip pose="hold" face="neutral" kind="worker" hair="beard" seed="gd2" rim="#E8E8E8" look={[-1, 0.2]} />
    <Tag t={t - 4} text="GRAVEDIGGERS" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S18: S = ({ t }) => (   // a winged man rises out of the trees; the diggers look up
  <g>
    <Bg id="18" top="#5A6A7A" bot="#A8B4C0" />
    <Moth x={540} feet={lerp(1200, 820, eout(clamp(t / 30)))} t={t} s={0.8} spread={1} hover={1} rim="#E8E8E8" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 130 - 40} 1240 L ${i * 130 + 30} ${900 + (i % 3) * 50} L ${i * 130 + 100} 1240 Z`} fill="#1A2A24" />)}
    <rect x={-300} y={1240} width={W + 600} height={800} fill="#1A2A1A" />
    <T x={260} feet={1380} t={t} s={0.95} pose="point" face="shock" kind="worker" hair="beard" seed="gd2" rim="#E8E8E8" look={[1, -1]} />
    <Tag t={t - 4} text="A MAN WITH WINGS" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S19: S = ({ t }) => {   // the sheriff's map fills with red pins and a counter
  const n = Math.round(lerp(1, 36, eout(clamp(t / 60))));
  return (
    <g>
      <Bg id="19" top="#2A2218" bot="#4A3A22" />
      <g transform="translate(540 960) rotate(-2)">
        <rect x={-430} y={-460} width={860} height={920} fill="#E2D6B2" stroke={INK} strokeWidth={8} />
        <path d="M -300 -460 Q -100 -100 -260 200 Q -320 360 -200 460" stroke="#6A9ACA" strokeWidth={34} fill="none" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-430} ${-400 + i * 110} H 430`} stroke="#B8A880" strokeWidth={3} />)}
        {Array.from({ length: n }, (_, i) => <g key={i}><circle cx={-340 + random(`pin${i}`) * 700} cy={-400 + random(`pjn${i}`) * 800} r={14} fill={RED} stroke={INK} strokeWidth={3} /></g>)}
      </g>
      <Tag t={t - 2} text={`${n} REPORTS`} x={540} y={420} c={RED} s={56} />
    </g>
  );
};
export const S20: S = ({ t }) => (   // a firefighter points at the sky by his truck
  <g>
    <Bg id="20" top="#06101C" bot="#2A2A3A" />
    <rect x={480} y={900} width={600} height={320} rx={20} fill="#9A1A1A" stroke={INK} strokeWidth={6} />
    <rect x={500} y={920} width={160} height={120} fill="#0A1018" />
    {[600, 940].map((x) => <circle key={x} cx={x} cy={1220} r={60} fill="#0A0A0E" />)}
    <circle cx={560} cy={880} r={20} fill={RED} opacity={0.5 + 0.5 * Math.sin(t * 0.6)} /><Glow x={560} y={880} r={120} c={RED} o={0.3 + 0.2 * Math.sin(t * 0.6)} />
    <rect x={-300} y={1260} width={W + 600} height={800} fill="#0A0E14" />
    <T x={280} feet={1320} t={t} s={1.2} pose="point" face="shock" kind="coat" hair="short" hat="cap" seed="fire" rim={RED} look={[1, -1]} />
    <Tag t={t - 2} text="A FIREFIGHTER" x={540} y={420} c={RED} />
  </g>
);
export const S21: S = ({ t }) => (   // a small plane, and a dark shape matching its speed
  <g>
    <Bg id="21" top="#2A3A5A" bot="#8AA0B8" />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={((i * 300 - t * 4) % 1500) + 200} cy={1300 + i * 40} rx={260} ry={60} fill="#E8ECF0" opacity={0.5} />)}
    <g transform={`translate(${620} ${820 + Math.sin(t * 0.1) * 10})`}>
      <path d="M -220 0 Q -200 -40 120 -30 Q 200 -20 220 10 Q 200 30 -200 24 Z" fill="#D8D8D0" stroke={INK} strokeWidth={6} />
      <path d="M -40 0 L -120 -150 L -40 -150 L 60 0 Z M -200 -10 L -240 -80 L -190 -80 L -160 -10 Z" fill="#B8B8B0" stroke={INK} strokeWidth={5} />
      <circle cx={140} cy={-14} r={18} fill="#0A1018" /><path d="M 220 10 V -60 M 220 10 V 80" stroke={INK} strokeWidth={6} opacity={0.5} />
    </g>
    <Moth x={260} feet={880} t={t} s={0.42} spread={1} hover={1} eyes={1} rim="#E8E8E8" />
    <Tag t={t - 2} text="A PILOT" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S22: S = ({ t }) => (   // a family crowds a window at night
  <g>
    <Bg id="22" top="#2A1A10" bot="#4A2E18" />
    <Glow x={540} y={1000} r={500} c={GOLD} o={0.3} />
    <rect x={160} y={420} width={760} height={620} fill="#06101C" stroke="#3A2414" strokeWidth={26} />
    <path d="M 540 420 V 1040 M 160 730 H 920" stroke="#3A2414" strokeWidth={16} />
    <Moth x={700} feet={760} t={t} s={0.25} spread={1} hover={1} />
    <rect x={-300} y={1360} width={W + 600} height={700} fill="#2A1A10" />
    <T x={260} feet={1440} t={t} s={1.0} pose="point" face="shock" kind="coat" hair="short" seed="dad" rim={GOLD} look={[1, -1]} />
    <T x={520} feet={1440} t={t} s={0.95} pose="cover" face="scared" kind="dress" hair="bun" seed="mom" accent="#7AB8E8" rim={GOLD} look={[1, -1]} />
    <T x={760} feet={1440} t={t} s={0.65} pose="shock" face="shock" kind="tunic" hair="curly" seed="kid" rim={GOLD} look={[0, -1]} />
    <Tag t={t - 2} text="WHOLE FAMILIES" x={540} y={330} c={GOLD} />
  </g>
);
export const S23: S = ({ t }) => (   // the newspaper names it
  <g>
    <Bg id="23" top="#1A1A1A" bot="#3A3A3A" />
    <Paper x={540} y={960} s={0.9 + 0.1 * eout(clamp(t / 10))} rot={-3 + (1 - eout(clamp(t / 10))) * 20} head="MOTHMAN" sub="Couples see man-sized bird">
      <g transform="translate(-175 80) scale(0.32)"><Moth x={0} feet={0} t={t} spread={1} rim="#888" /></g>
    </Paper>
  </g>
);
export const S24: S = ({ t }) => (   // a 1966 TV set: a caped villain silhouette, POW! (no real characters)
  <g>
    <Bg id="24" top="#2A1E14" bot="#4A3420" />
    <g transform="translate(540 960)">
      <rect x={-400} y={-340} width={800} height={600} rx={40} fill={WOOD} stroke={INK} strokeWidth={8} />
      <rect x={-340} y={-290} width={560} height={480} rx={40} fill="#8A9AA0" />
      <rect x={-340} y={-290} width={560} height={480} rx={40} fill="#C8D8E0" opacity={0.3 + 0.1 * Math.sin(t * 1.3)} />
      <g transform="translate(-60 180) scale(0.55)"><T x={0} feet={0} t={t} pose="raise" face="grin" kind="coat" hair="spiky" seed="vil" rim="#FFF" /></g>
      <g transform={`translate(80 -150) scale(${popIn(t - 10, 6)}) rotate(-10)`}><path d="M 0 -90 L 30 -30 L 100 -50 L 60 10 L 110 60 L 40 50 L 20 110 L -10 50 L -80 70 L -40 10 L -100 -40 L -30 -30 Z" fill={GOLD} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill={RED}>POW!</text></g>
      {[290, 330].map((x, i) => <circle key={i} cx={x} cy={-120 + i * 80} r={22} fill="#3A2A1A" />)}
      {[-300, 300].map((x) => <rect key={x} x={x - 10} y={260} width={20} height={80} fill={WOOD2} />)}
    </g>
    <Tag t={t - 4} text="NAMED AFTER A TV VILLAIN" x={540} y={420} c={GOLD} s={42} />
  </g>
);
export const S25: S = ({ t }) => (   // a biologist with binoculars walks the riverbank (rig)
  <g>
    <Bg id="25" top="#5A7A8A" bot="#C8D8D0" />
    <River y={1150} t={t} c="#3A5A6A" />
    <rect x={-300} y={1150} width={W + 600} height={110} fill="#5A6A3A" />
    <Rig x={180 + t * 2.6} floor={1240} s={1.05} t={t / 30} pose={walk(t * 2.6)} face="neutral" look={[1, -0.3]} rim="#FFFFFF" seed="bio" muscle kind="coat" hair="short" hat="brim" iris="#4A6A8A"
      hold={<g><rect x={-20} y={-20} width={18} height={36} fill="#14141A" /><rect x={4} y={-20} width={18} height={36} fill="#14141A" /></g>} />
    <Tag t={t - 4} text="A BIOLOGIST" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S26: S = ({ t }) => (   // a sandhill crane, wings spread, red crown
  <g>
    <Bg id="26" top="#8AA0B0" bot="#E0E8E0" />
    <g transform={`translate(540 980) scale(1.3)`}>
      {[-1, 1].map((d) => <path key={d} d={`M ${d * 20} -40 Q ${d * 200} ${-200 + Math.sin(t * 0.3) * 40} ${d * 380} ${-120 + Math.sin(t * 0.3) * 60} Q ${d * 220} -40 ${d * 30} 0 Z`} fill="#9AA0A4" stroke={INK} strokeWidth={4} />)}
      <ellipse cx={0} cy={-10} rx={60} ry={40} fill="#A8AEB0" stroke={INK} strokeWidth={4} />
      <path d="M 40 -30 Q 120 -120 130 -230" stroke="#A8AEB0" strokeWidth={22} fill="none" strokeLinecap="round" />
      <circle cx={136} cy={-240} r={26} fill="#C8CCCC" stroke={INK} strokeWidth={3} />
      <circle cx={134} cy={-258} r={14} fill="#C8202A" />
      <path d="M 156 -240 L 230 -230 L 156 -230 Z" fill="#3A3A3A" />
      <circle cx={142} cy={-242} r={4} fill={GOLD} />
      {[-1, 1].map((d) => <line key={d} x1={d * 12} y1={20} x2={d * 30} y2={240} stroke="#3A3A3A" strokeWidth={6} />)}
    </g>
    <Tag t={t - 2} text="SANDHILL CRANE" x={540} y={420} c="#FFFFFF" s={56} />
  </g>
);
export const S27: S = ({ t }) => (   // NOBODY BELIEVED HIM: townsfolk wave it off
  <g>
    <Bg id="27" top="#1A2230" bot="#3A4A5A" />
    {[[220, 'cross', 'smug'], [540, 'shrug', 'laugh'], [860, 'cross', 'disgust']].map(([x, p, f], i) =>
      <T key={i} x={x as number} feet={1360} t={t + i * 5} s={1.0} pose={p as TP['pose']} face={f as TP['face']} kind={(['coat', 'dress', 'worker'] as const)[i]} hair={(['short', 'long', 'beard'] as const)[i]} seed={`n${i}`} rim={TEAL2} flip={i === 2} />)}
    <Title t={t - 2} lines={['NOBODY', 'BELIEVED HIM']} y={410} size={100} color={RED} />
  </g>
);

// ---------------------------------------------------------------- the bridge
export const S28: S = ({ t }) => (   // a calendar page: DECEMBER 15, 1967
  <g>
    <Bg id="28" top="#0A0E1A" bot="#2A2A3A" />
    <g transform="translate(540 960)">
      <rect x={-300} y={-360} width={600} height={720} rx={20} fill={BONE} stroke={INK} strokeWidth={10} />
      <rect x={-300} y={-360} width={600} height={170} rx={20} fill={RED} />
      <text y={-240} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#FFF">DECEMBER</text>
      <text y={160} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={340} fill={INK}>15</text>
      <text y={300} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#6A6A6A">1967</text>
    </g>
  </g>
);
export const S29: S = ({ t }) => (   // rush hour on the Silver Bridge at dusk
  <g>
    <Bg id="29" top="#1A1A3A" bot="#C86A4A" />
    <River y={1180} t={t} />
    <Bridge t={t} y={1100} />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={((i * 200 + t * 4) % 1300) - 100} cy={1080} r={8} fill={HEAD} opacity={0.9} />)}
    <Tag t={t - 2} text="RUSH HOUR" x={540} y={420} c={GOLD} />
  </g>
);
export const S30: S = ({ t }) => (   // the bridge collapses into the river (no people shown)
  <g>
    <Bg id="30" top="#1A1A2A" bot="#6A4A4A" />
    <River y={1180} t={t} />
    <Bridge t={t} y={1100} fall={clamp((t - 4) / 24)} />
    {t > 18 ? Array.from({ length: 10 }, (_, i) => { const k = clamp((t - 18 - i) / 20); return <circle key={i} cx={200 + i * 80} cy={1180 - Math.sin(k * Math.PI) * 200} r={20 * (1 - k)} fill="#C8D8E8" opacity={0.8} />; }) : null}
    <rect x={-300} y={1180} width={W + 600} height={1000} fill="#0E2030" opacity={0.85} />
    <Title t={t - 6} lines={['THE SILVER', 'BRIDGE']} y={410} size={100} color={SILV} />
  </g>
);
export const S31: S = ({ t }) => (   // 46 candles on the riverbank
  <g>
    <Bg id="31" top="#03050A" bot="#0E1824" />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#0A0E14" />
    {Array.from({ length: 46 }, (_, i) => { const r = Math.floor(i / 12), c = i % 12; return <g key={i} opacity={clamp((t - i * 0.6) / 4)}><Candle x={120 + c * 76 + (r % 2) * 38} y={1180 + r * 70} t={t + i * 3} s={0.4} /></g>; })}
    <Title t={t - 2} lines={['46']} y={500} size={240} color={GOLD} kicker="LIVES LOST" />
  </g>
);
export const S32: S = ({ t }) => (   // after: empty sky over the river at dawn, mist, the broken piers
  <g>
    <Bg id="32" top="#4A5A6A" bot="#C8B8A8" />
    <River y={1180} t={t} c="#4A5A6A" />
    {[260, 820].map((x) => <rect key={x} x={x - 24} y={1120} width={48} height={80} fill="#5A6068" />)}
    <rect x={-300} y={1080} width={W + 600} height={200} fill="#E8E8E8" opacity={0.3} filter="url(#gsB12)" />
    <Tag t={t - 4} text="THE SIGHTINGS STOPPED" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S33: S = ({ t }) => (   // THE CAUSE? it towers over the broken bridge, red
  <g>
    <Bg id="33" top="#140204" bot="#3A0A10" />
    <Glow x={540} y={900} r={540} c={RED} o={0.3} />
    <River y={1240} t={t} c="#14060A" />
    <Moth x={540} feet={1200} t={t} s={1.3} spread={1} rim={RED} />
    <Title t={t - 2} lines={['THE CAUSE?']} y={410} size={120} color={RED} />
  </g>
);
export const S34: S = ({ t }) => (   // OR A WARNING? perched on a rooftop, watching the town
  <g>
    <Bg id="34" top="#02040A" bot="#14283A" />
    <Moon x={820} y={520} r={100} />
    <path d="M 120 1180 L 540 940 L 960 1180 Z" fill="#0A1220" />
    {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={i * 170 - 40} y={1260 - (i % 2) * 40} width={140} height={400} fill="#0A1018" /><rect x={i * 170} y={1300 - (i % 2) * 40} width={26} height={34} fill={GOLD} opacity={0.7} /></g>)}
    <Moth x={540} feet={960} t={t} s={0.55} spread={0} />
    <rect x={-300} y={1500} width={W + 600} height={600} fill="#05080E" />
    <Title t={t - 2} lines={['OR A', 'WARNING?']} y={410} size={110} color={TEAL2} />
  </g>
);
export const S35: S = ({ t }) => (   // today: Main Street in daylight
  <g>
    <Bg id="35" top="#6AA8D8" bot="#D8E8F0" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={i * 190 - 30} y={860 - (i % 3) * 60} width={170} height={420 + (i % 3) * 60} fill={['#B86A4A', '#8A5A3A', '#C8A07A'][i % 3]} stroke={INK} strokeWidth={4} /><rect x={i * 190} y={940 - (i % 3) * 60} width={50} height={70} fill="#2A3A4A" /><rect x={i * 190 + 80} y={940 - (i % 3) * 60} width={50} height={70} fill="#2A3A4A" /></g>)}
    <rect x={-300} y={1280} width={W + 600} height={800} fill="#6A6A70" />
    <Rig x={100 + t * 2.2} floor={1320} s={0.8} t={t / 30} pose={walk(t * 2.2)} face="happy" look={[1, 0]} rim="#FFFFFF" seed="tour" muscle kind="coat" hair="short" hat="cap" />
    <Tag t={t - 2} text="POINT PLEASANT TODAY" x={540} y={420} c="#FFFFFF" s={46} />
  </g>
);
export const S36: S = ({ t }) => (   // the shiny steel statue in the square
  <g>
    <Bg id="36" top="#5A98C8" bot="#D0E0EA" />
    <Rays x={900} y={200} t={t} n={6} o={0.25} dir={120} />
    <rect x={-300} y={1340} width={W + 600} height={800} fill="#8A8A8A" />
    <rect x={380} y={1240} width={320} height={110} fill="#6A6A70" stroke={INK} strokeWidth={5} />
    <g style={{ filter: 'invert(0.75) sepia(0.2) brightness(1.1)' }}><Moth x={540} feet={1250} t={0} s={1.25} spread={0.85} eyes={0} rim="#FFFFFF" /></g>
    {[-1, 1].map((d) => <ellipse key={d} cx={540 + d * 45 * 1.25} cy={1250 - 400 * 1.25} rx={30} ry={20} fill={RED} />)}
    {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={420 + i * 60} cy={720 + (i % 2) * 220} r={6 + 4 * Math.abs(Math.sin(t * 0.2 + i))} fill="#FFFFFF" opacity={0.8} style={scr} />)}
    <Tag t={t - 2} text="A STEEL STATUE" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S37: S = ({ t }) => (   // the museum front with its sign
  <g>
    <Bg id="37" top="#7AB0D8" bot="#E0ECF0" />
    <rect x={140} y={720} width={800} height={600} fill="#A86A4A" stroke={INK} strokeWidth={6} />
    <rect x={180} y={780} width={720} height={110} fill="#0A0A0E" />
    <text x={540} y={856} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={62} fill={RED}>MOTHMAN MUSEUM</text>
    <rect x={460} y={1080} width={160} height={240} fill="#2A1A10" />
    {[230, 720].map((x) => <rect key={x} x={x} y={960} width={130} height={170} fill="#2A3A4A" />)}
    <rect x={-300} y={1320} width={W + 600} height={800} fill="#8A8A8A" />
    <T x={260} feet={1420} t={t} s={0.85} pose="point" face="happy" kind="modern" hair="long" seed="t1" rim="#FFFFFF" accent="#E87AA8" look={[1, -0.6]} />
    <Tag t={t - 2} text="A MUSEUM" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S38: S = ({ t }) => (   // the festival at dusk: string lights, crowd in costume wings
  <g>
    <Bg id="38" top="#2A1A3A" bot="#C8784A" />
    {Array.from({ length: 3 }, (_, r) => <path key={r} d={`M -40 ${560 + r * 120} Q 540 ${700 + r * 120} 1120 ${560 + r * 120}`} stroke="#2A2A2A" strokeWidth={3} fill="none" />)}
    {Array.from({ length: 36 }, (_, i) => { const r = Math.floor(i / 12), k = (i % 12) / 11, x = lerp(-40, 1120, k), y = 560 + r * 120 + Math.sin(k * Math.PI) * 140; return <circle key={i} cx={x} cy={y} r={10} fill={[GOLD, RED, TEAL2][i % 3]} opacity={0.6 + 0.4 * Math.sin(t * 0.3 + i)} style={scr} />; })}
    <rect x={-300} y={1330} width={W + 600} height={800} fill="#2A1A20" />
    {[160, 400, 660, 880].map((x, i) => <g key={i}>
      {i % 2 ? <g transform={`translate(${x} ${1360 - 300 * 0.9})`}>{[-1, 1].map((d) => <path key={d} d={`M 0 0 Q ${d * 120} -60 ${d * 160} 40 Q ${d * 100} 20 0 60 Z`} fill="#1A1A1A" />)}</g> : null}
      <T x={x} feet={1380 + (i % 2) * 20} t={t + i * 6} s={0.9} pose={(['wave', 'raise', 'point', 'raise'] as const)[i]} face={(['laugh', 'happy', 'grin', 'laugh'] as const)[i]} kind={(['modern', 'dress', 'coat', 'modern'] as const)[i]} hair={(['short', 'long', 'curly', 'bun'] as const)[i]} seed={`fe${i}`} rim={GOLD} accent={RED} look={[0, -0.5]} />
    </g>)}
    <Tag t={t - 2} text="A FESTIVAL EVERY SEPTEMBER" x={540} y={420} c="#FFFFFF" s={42} />
  </g>
);
export const S39: S = ({ t }) => (   // driver's view: a dark road, two red eyes far ahead
  <g>
    <Road t={t} id="39" hor={960} />
    <path d="M 500 960 L 580 960 L 1300 1920 L -220 1920 Z" fill="#14161C" />
    {Array.from({ length: 6 }, (_, i) => { const k = ((i / 6 + t * 0.02) % 1); return <rect key={i} x={536 - k * 8} y={970 + k * k * 950} width={8 + k * 20} height={10 + k * 80} fill="#C8C060" opacity={0.7} />; })}
    <path d="M -200 1920 L 480 940 L 600 940 L 1280 1920 Z" fill={HEAD} opacity={0.12} filter="url(#gsB12)" style={scr} />
    {[-1, 1].map((d) => <g key={d} opacity={clamp((t - 10) / 10)}><circle cx={540 + d * 14} cy={900} r={6} fill={RED} /><circle cx={540 + d * 14} cy={900} r={22} fill={RED} opacity={0.4} filter="url(#gsB6)" /></g>)}
    <path d="M -300 1920 L -300 1560 Q 540 1460 1380 1560 L 1380 1920 Z" fill="#0A0A10" />
    <Tag t={t - 2} text="RED EYES ON A DARK ROAD" x={540} y={420} c={RED} s={44} />
  </g>
);
export const S40: S = ({ t }) => (   // DON'T WAIT: the car speeds away, it swoops behind (rig-free, wide)
  <g>
    <Road t={t} id="40" hor={1100} />
    <rect x={-300} y={1180} width={W + 600} height={60} fill="#14161C" />
    <Car x={100 + t * 12} y={1210} s={0.8} t={t * 2} />
    <Moth x={-200 + t * 11} feet={1000} t={t} s={0.5} spread={1} hover={1} />
    <Title t={t - 2} lines={["DON'T WAIT", 'TO FIND OUT']} y={410} size={100} color={RED} />
  </g>
);
export const S41: S = ({ t }) => (   // end card: perched on the bridge tower, wings folded, the moon behind
  <g>
    <Bg id="41" top="#02040A" bot="#1A2A3A" />
    <Moon x={540} y={760} r={290} c="#E8F0F4" />
    <rect x={500} y={1080} width={80} height={900} fill={SILV} stroke={INK} strokeWidth={5} />
    <rect x={460} y={1070} width={160} height={30} fill={SILV} stroke={INK} strokeWidth={4} />
    <Moth x={540} feet={1072} t={t} s={0.85} spread={0.2} />
    <Title t={t - 4} lines={['FOLLOW FOR', 'PART 7']} y={410} size={100} color={RED} />
  </g>
);
export const S42: S = ({ t }) => (   // black: two red eyes, then they blink out
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#010102" />
    {[-1, 1].map((d) => <g key={d} opacity={clamp(1 - (t - 50) / 10)}><ellipse cx={540 + d * 70} cy={900} rx={46} ry={t % 50 < 3 ? 2 : 26} fill={RED} transform={`rotate(${d * -12} ${540 + d * 70} 900)`} /><Glow x={540 + d * 70} y={900} r={120} c={RED} o={0.35} /></g>)}
    <Title t={t - 2} lines={['DRIVE', 'SAFE.']} y={410} size={120} color="#FFFFFF" />
  </g>
);
