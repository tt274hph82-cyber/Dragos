import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import { Rig, walk, run } from '../rig-test/rig';
import { JerseyDevilX, DevilHead } from '../myth-kit';
import { W, INK, EMBER, EMBER2, BONE, WOOD, WOOD2, scr, clamp, lerp, eout, popIn, Bg, Stars, Moon, Glow, Title, Tag, Candle } from '../baba-yaga/kit';
import { Rays } from '../great-stink/shots';
import words from './words.json';

// "The Jersey Devil" (Grimfolk dark legends, part 8): the Pine Barrens, 1735, and the week of January 1909.
// Snow-blue nights, lamp amber, the devil (myth-kit JerseyDevilX / DevilHead) a dark-brown shape with red eyes.

type S = React.FC<ShotProps>;
const SNOW = '#DCE8F4', SNOW2 = '#A8BCD4', NAVY = '#0A1020', PINE = '#0E1A16', RED = '#D0283A', GOLD = '#F2C25A', ICE = '#9FC8E8';
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type TP = React.ComponentProps<typeof Toon>;
const T: React.FC<TP> = (p) => <Toon detail iris="#5A4A3A" {...p} />;
const bolt = (t: number, seed: string, every = 50) => { const k = t % every; return k < 2 ? 1 : k < 5 ? 0.5 * random(`${seed}${Math.floor(t / every)}`) : 0; };

// ---------------------------------------------------------------- kit
const Snow: React.FC<{ t: number; id: string; n?: number; o?: number }> = ({ t, id, n = 70, o = 0.8 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = (random(`sx${id}${i}`) * 1300 + Math.sin(t * 0.03 + i) * 30) % 1300 - 100, y = ((random(`sy${id}${i}`) * 2100 + t * (2 + random(`sv${i}`) * 3)) % 2100) - 100; return <circle key={i} cx={x} cy={y} r={2 + random(`sr${i}`) * 4} fill="#FFFFFF" />; })}</g>
);
/** One cloven hoof print (two half-ovals), pointing up. */
const Hoof: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; c?: string }> = ({ x, y, s = 1, rot = 0, o = 1, c = '#5A6A84' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -3 -26 Q -22 -24 -22 2 Q -20 22 -4 22 Z" fill={c} />
    <path d="M 3 -26 Q 22 -24 22 2 Q 20 22 4 22 Z" fill={c} />
  </g>
);
/** A trail of hoof prints from (x0,y0) to (x1,y1), appearing one by one from `start` frames. */
const Trail: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; s?: number; s1?: number; start?: number; every?: number; c?: string }> = ({ t, x0, y0, x1, y1, n = 8, s = 1, s1, start = 0, every = 5, c }) => {
  const rot = Math.atan2(x1 - x0, -(y1 - y0)) * 180 / Math.PI;
  return <g>{Array.from({ length: n }, (_, i) => { const k = i / (n - 1), sd = i % 2 ? 1 : -1, nx = Math.cos(rot * Math.PI / 180) * 26 * sd, ny = Math.sin(rot * Math.PI / 180) * 26 * sd;
    return <Hoof key={i} x={lerp(x0, x1, k) + nx} y={lerp(y0, y1, k) + ny} s={lerp(s, s1 ?? s, k)} rot={rot} o={clamp((t - start - i * every) / 3)} c={c} />; })}</g>;
};
/** A snowy clapboard house with a lit window and a snow-capped roof; base at (x, y). */
const House: React.FC<{ x: number; y: number; s?: number; c?: string; lit?: boolean; id: string; chim?: boolean }> = ({ x, y, s = 1, c = '#3A4458', lit = true, id, chim = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {chim ? <rect x={50} y={-330} width={36} height={90} fill="#4A2E26" stroke={INK} strokeWidth={4} /> : null}
    <rect x={-130} y={-200} width={260} height={200} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-130} y1={-180 + i * 28} x2={130} y2={-180 + i * 28} stroke="#00000033" strokeWidth={3} />)}
    <path d="M -160 -196 L 0 -320 L 160 -196 Z" fill="#2A2430" stroke={INK} strokeWidth={5} />
    <path d="M -168 -192 L 0 -326 L 168 -192 L 150 -186 Q 80 -230 0 -300 Q -80 -230 -150 -186 Z" fill={SNOW} />
    {[-70, 60].map((wx) => <g key={wx}><rect x={wx - 26} y={-150} width={52} height={60} fill={lit ? '#FFC870' : '#1A2030'} stroke={INK} strokeWidth={4} /><path d={`M ${wx} -150 V -90 M ${wx - 26} -120 H ${wx + 26}`} stroke={INK} strokeWidth={3} />{lit ? <Glow x={wx} y={-120} r={70} c={EMBER} o={0.3} /> : null}</g>)}
    <rect x={-20} y={-80} width={44} height={80} fill="#3A2418" stroke={INK} strokeWidth={4} />
    <path d="M -140 0 Q 0 -14 140 0" stroke={SNOW} strokeWidth={10} />
  </g>
);
const Ground: React.FC<{ y: number; c?: string; id: string }> = ({ y, c = SNOW, id }) => (
  <g><path d={`M -300 ${y} Q 300 ${y - 30} 700 ${y + 10} T 1380 ${y} L 1380 2200 L -300 2200 Z`} fill={c} />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={random(`gd${id}${i}`) * 1080} cy={y + 60 + random(`ge${id}${i}`) * 700} rx={60 + random(`gf${i}`) * 80} ry={8} fill={SNOW2} opacity={0.5} />)}</g>
);
const Pine: React.FC<{ x: number; y: number; h?: number; c?: string; snow?: boolean }> = ({ x, y, h = 400, c = PINE, snow }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-8} y={-h * 0.15} width={16} height={h * 0.15} fill="#1A120C" />
    {[0, 1, 2, 3].map((i) => { const w = h * (0.32 - i * 0.06), yy = -h * (0.12 + i * 0.22); return <g key={i}><path d={`M ${-w} ${yy} L 0 ${yy - h * 0.34} L ${w} ${yy} Z`} fill={c} />{snow ? <path d={`M ${-w * 0.8} ${yy - 4} Q 0 ${yy - 30} ${w * 0.8} ${yy - 4}`} stroke={SNOW} strokeWidth={8} fill="none" opacity={0.8} /> : null}</g>; })}
  </g>
);
const Pines: React.FC<{ y: number; id: string; n?: number; h?: number; c?: string; snow?: boolean }> = ({ y, id, n = 9, h = 420, c = PINE, snow }) => (
  <g>{Array.from({ length: n }, (_, i) => <Pine key={i} x={-60 + i * (1200 / n) + random(`px${id}${i}`) * 60} y={y + random(`py${id}${i}`) * 30} h={h * (0.75 + random(`ph${id}${i}`) * 0.5)} c={c} snow={snow} />)}</g>
);
const Paper: React.FC<{ x: number; y: number; rot?: number; s?: number; head: string[]; sub?: string; date?: string }> = ({ x, y, rot = 0, s = 1, head, sub, date = 'JANUARY 1909' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-380} y={-500} width={760} height={1000} fill="#E8E0CC" stroke={INK} strokeWidth={6} />
    <text y={-420} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={60} fill="#1A1208">THE EVENING BULLETIN</text>
    <line x1={-350} y1={-396} x2={350} y2={-396} stroke="#1A1208" strokeWidth={4} /><text y={-366} textAnchor="middle" fontFamily="serif" fontSize={26} fill="#3A2A1A">{date}</text>
    {head.map((h, i) => <text key={i} y={-280 + i * 84} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={78} fill="#140C06">{h}</text>)}
    {sub ? <text y={-300 + head.length * 84} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={34} fill="#3A2A1A">{sub}</text> : null}
    <rect x={-330} y={-180 + head.length * 40} width={360} height={300} fill="#D8D0BC" stroke="#3A2A1A" strokeWidth={3} />
    <g transform={`translate(-150 ${110 + head.length * 40}) scale(0.42)`} style={{ filter: 'grayscale(1) contrast(1.4)' }}><JerseyDevilX x={0} feet={0} t={0} spread={0.9} scream={0.5} rim="#1A1208" /></g>
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i < 6 ? 60 : -330} y={-170 + head.length * 40 + (i < 6 ? i : i - 6 + 6) * 46} width={i < 6 ? 270 : 660} height={12} rx={6} fill="#8A7A5A" opacity={0.5} />)}
  </g>
);
/** A log cabin interior wall with a hearth. */
const CabinIn: React.FC<{ t: number; id: string; fire?: number; fl?: number }> = ({ t, id, fire = 1, fl = 0 }) => (
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#2A1A10" />
    {Array.from({ length: 16 }, (_, i) => <g key={i}><rect x={-300} y={200 + i * 70} width={W + 600} height={62} rx={30} fill={i % 2 ? '#3A2414' : '#42281A'} /><path d={`M -300 ${232 + i * 70} H 1380`} stroke="#2A160C" strokeWidth={2} opacity={0.5} /></g>)}
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#22160E" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-300} y1={1300 + i * 60} x2={1380} y2={1300 + i * 60} stroke="#1A100A" strokeWidth={3} />)}
    {fire > 0 ? <Glow x={540} y={900} r={700} c={EMBER} o={0.22 * fire + Math.sin(t * 0.4) * 0.03} /> : null}
    {fl > 0 ? <rect x={-300} y={-300} width={W + 600} height={2500} fill="#C8E0FF" opacity={fl * 0.3} style={scr} /> : null}
  </g>
);
const Window: React.FC<{ x: number; y: number; t: number; fl?: number }> = ({ x, y, t, fl = 0 }) => (
  <g><rect x={x - 90} y={y - 110} width={180} height={220} fill={fl > 0.3 ? '#E0F0FF' : '#0A1428'} stroke="#1A100A" strokeWidth={12} /><path d={`M ${x} ${y - 110} V ${y + 110} M ${x - 90} ${y} H ${x + 90}`} stroke="#1A100A" strokeWidth={8} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={x - 80 + random(`wr${i}`) * 160} y1={y - 100 + ((random(`ws${i}`) * 200 + t * 20) % 200)} x2={x - 86 + random(`wr${i}`) * 160} y2={y - 80 + ((random(`ws${i}`) * 200 + t * 20) % 200)} stroke="#6A8AB8" strokeWidth={2} opacity={0.6} />)}</g>
);
const Cradle: React.FC<{ x: number; y: number; s?: number; rock?: number }> = ({ x, y, s = 1, rock = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rock}) scale(${s})`}>
    <path d="M -200 -40 Q 0 80 200 -40" stroke="#4A2E18" strokeWidth={22} fill="none" />
    <path d="M -180 -160 L 180 -160 L 160 -20 L -160 -20 Z" fill="#6A4428" stroke={INK} strokeWidth={6} />
    <path d="M -180 -160 L -180 -260 Q -140 -300 -110 -260 L -110 -160" fill="#5A3A20" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-140 + i * 56} y1={-150} x2={-140 + i * 56} y2={-30} stroke="#3A2414" strokeWidth={5} />)}
  </g>
);
const Baby: React.FC<{ x: number; y: number; s?: number; t: number; cry?: boolean }> = ({ x, y, s = 1, t, cry }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -140 0 Q -150 -70 -60 -80 L 120 -70 Q 160 -40 140 0 Z" fill="#E8DCC4" stroke="#8A7A5A" strokeWidth={4} />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${-100 + i * 50} -70 Q ${-90 + i * 50} -30 ${-100 + i * 50} 0`} stroke="#C8B898" strokeWidth={3} fill="none" />)}
    <circle cx={-110} cy={-90} r={58} fill="#F0C8A8" stroke="#8A5A3A" strokeWidth={4} />
    <path d="M -150 -130 Q -110 -160 -70 -130" stroke="#5A3A20" strokeWidth={6} fill="none" />
    {cry ? <g><path d="M -134 -96 q 8 -6 16 0 M -100 -96 q 8 -6 16 0" stroke="#3A2010" strokeWidth={4} fill="none" /><ellipse cx={-110} cy={-60} rx={14} ry={10 + Math.abs(Math.sin(t * 0.4)) * 6} fill="#8A2020" /></g>
      : <g><circle cx={-126} cy={-96} r={5} fill="#2A1A10" /><circle cx={-94} cy={-96} r={5} fill="#2A1A10" /><path d="M -122 -70 Q -110 -62 -98 -70" stroke="#8A3A2A" strokeWidth={4} fill="none" /><circle cx={-140} cy={-78} r={10} fill="#F0A0A0" opacity={0.5} /><circle cx={-80} cy={-78} r={10} fill="#F0A0A0" opacity={0.5} /></g>}
  </g>
);
const Crowd: React.FC<{ t: number; y: number; s?: number; n?: number; seed: string; look?: [number, number]; face?: TP['face']; rim?: string }> = ({ t, y, s = 0.7, n = 5, seed, look = [0, -1], face = 'shock', rim = GOLD }) => (
  <g>{Array.from({ length: n }, (_, i) => <T key={i} x={100 + i * (760 / Math.max(1, n - 1))} feet={y + (i % 2) * 30} s={s * (0.9 + (i % 3) * 0.06)} t={t + i * 7} pose={(['point', 'shock', 'raise', 'cover', 'shock'] as const)[i % 5]} face={face} kind={(['coat', 'dress', 'coat', 'worker', 'dress'] as const)[i % 5]} hair={(['short', 'bun', 'beard', 'short', 'long'] as const)[i % 5]} hat={(['brim', 'hood', 'top', 'cap', 'none'] as const)[i % 5] as TP['hat']} accent={(['#8A2A2A', '#2A4A8A', GOLD, '#4A6A3A', RED] as const)[i % 5]} seed={`${seed}${i}`} rim={rim} look={look} flip={i % 2 === 1} />)}</g>
);

// ---------------------------------------------------------------- hook: January 1909
export const S1: S = ({ t }) => (   // hoof prints across a snowy rooftop at night; the devil leaps over the moon
  <g>
    <Bg id="1" top="#04060E" bot="#1A2840" />
    <Stars t={t} n={50} />
    <Moon x={700} y={760} r={190} c="#E8F0F8" />
    <JerseyDevilX x={lerp(500, 820, clamp(t / 80))} feet={lerp(1200, 1120, clamp(t / 80))} s={0.55} t={t} fly />
    <path d="M -300 1500 L 540 1020 L 1380 1500 Z" fill="#2A2430" stroke={INK} strokeWidth={6} />
    <path d="M -300 1490 L 540 1012 L 1380 1490 L 1380 1530 L 540 1060 L -300 1530 Z" fill={SNOW} />
    <path d="M -100 1600 L 540 1050 L 1180 1600 Z" fill={SNOW} opacity={0.9} />
    <Trail t={t} x0={240} y0={1560} x1={520} y1={1080} n={8} s={1.2} s1={0.7} every={4} />
    <rect x={-300} y={1530} width={W + 600} height={700} fill="#0A0E18" />
    <Snow t={t} id="1" />
    <Title t={t + 8} lines={['HOOF PRINTS', 'ON THE ROOFS']} y={410} size={100} color="#FFFFFF" kicker="JANUARY 1909" />
  </g>
);
export const S2: S = ({ t }) => (   // a whole state wakes up: a snowy street at dawn, people in doorways
  <g>
    <Bg id="2" top="#5A6A8A" bot="#E8C8A8" />
    <Glow x={540} y={1000} r={500} c="#FFB070" o={0.3} />
    {[0, 1, 2, 3].map((i) => <House key={i} id={`2${i}`} x={60 + i * 320} y={1180} s={0.8} c={['#4A5A78', '#6A4A48', '#3A5048', '#5A5068'][i]} lit={i % 2 === 0} />)}
    <Ground y={1180} id="2" />
    <T x={200} feet={1360} t={t} s={0.75} pose="point" face="shock" kind="coat" hair="beard" hat="brim" seed="w1" rim={GOLD} look={[0.4, 1]} />
    <T x={480} feet={1390} t={t + 5} s={0.72} pose="cover" face="scared" kind="dress" hair="bun" hat="hood" accent="#8A2A2A" seed="w2" rim={GOLD} look={[0, 1]} />
    <T x={760} feet={1360} t={t + 9} s={0.6} pose="shock" face="worried" kind="tunic" hair="short" hat="cap" seed="w3" rim={GOLD} look={[-0.3, 1]} flip />
    <Trail t={t} x0={60} y0={1500} x1={900} y1={1430} n={10} s={0.7} start={4} every={3} />
    <Snow t={t} id="2" n={30} o={0.5} />
    <Tag t={t - 4} text="A WHOLE STATE WAKES UP" x={540} y={420} c="#FFFFFF" s={46} />
  </g>
);
export const S3: S = ({ t }) => (   // top-down: a single line of strange prints in fresh snow
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={SNOW} />
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={random(`s3${i}`) * 1080} cy={random(`t3${i}`) * 1900} rx={80} ry={14} fill={SNOW2} opacity={0.35} />)}
    <Trail t={t} x0={540} y0={1700} x1={540} y1={300} n={10} s={1.8} every={4} c="#4A5A78" />
    <Tag t={t - 4} text="STRANGE HOOF PRINTS" x={540} y={420} c="#FFFFFF" s={52} />
  </g>
);
export const S4: S = ({ t }) => (   // on rooftops: a row of snowy roofs, prints running along the ridges
  <g>
    <Bg id="4" top="#0A1020" bot="#3A4A68" />
    <Moon x={200} y={520} r={70} />
    {[0, 1, 2].map((i) => <House key={i} id={`4${i}`} x={180 + i * 360} y={1350 - i * 40} s={1.05} lit={i !== 1} />)}
    <Trail t={t} x0={60} y0={1030} x1={180} y1={940} n={3} s={0.8} every={4} />
    <Trail t={t} x0={420} y0={960} x1={600} y1={900} n={3} s={0.8} start={14} every={4} />
    <Trail t={t} x0={760} y0={920} x1={900} y1={860} n={3} s={0.8} start={26} every={4} />
    <Ground y={1360} id="4" />
    <Snow t={t} id="4" />
    <Tag t={t - 2} text="ON ROOFTOPS" x={540} y={420} c={ICE} />
  </g>
);
export const S5: S = ({ t }) => (   // over a tall fence: prints stop, start again on the far side; a farmer scratches his head
  <g>
    <Bg id="5" top="#7A8AA8" bot="#D8E0EC" />
    <Ground y={1100} id="5" />
    {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={20 + i * 90} y={700} width={40} height={460} fill="#6A5040" stroke={INK} strokeWidth={4} /><path d={`M ${20 + i * 90} 700 l 20 -30 l 20 30`} fill="#6A5040" stroke={INK} strokeWidth={4} /><rect x={20 + i * 90} y={690} width={40} height={12} fill={SNOW} /></g>)}
    <rect x={-300} y={820} width={W + 600} height={24} fill="#5A4030" /><rect x={-300} y={1020} width={W + 600} height={24} fill="#5A4030" />
    <Trail t={t} x0={300} y0={1560} x1={420} y1={1200} n={5} s={1.1} every={4} />
    <Trail t={t} x0={560} y0={640} x1={700} y1={460} n={3} s={0.6} start={24} every={4} c="#6A7A94" />
    <T x={830} feet={1500} t={t} s={0.85} flip pose="shrug" face="worried" kind="worker" hair="beard" hat="brim" seed="farm" rim="#FFFFFF" look={[-1, -0.6]} />
    <Tag t={t - 4} text="OVER 8-FOOT FENCES" x={540} y={420} c="#FFFFFF" s={48} />
  </g>
);
export const S6: S = ({ t }) => (   // places no animal could go: prints end in the middle of an open field
  <g>
    <Bg id="6" top="#2A3A58" bot="#A8B8D0" />
    <Pines y={900} id="6" n={10} h={260} snow />
    <Ground y={900} id="6" />
    <Trail t={t} x0={540} y0={1700} x1={540} y1={1050} n={7} s={1.4} s1={0.9} every={5} />
    <g opacity={clamp((t - 44) / 8)}><text x={540} y={1000} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={110} fill={RED}>?</text></g>
    <Snow t={t} id="6" n={40} />
    <Title t={t - 30} lines={['THEN NOTHING']} y={410} size={104} color="#FFFFFF" />
  </g>
);
export const S7: S = ({ t }) => (   // schools close: a one-room schoolhouse, a CLOSED board nailed on the door
  <g>
    <Bg id="7" top="#8AA8C8" bot="#E0E8F0" />
    <g transform="translate(540 1200)">
      <rect x={-300} y={-360} width={600} height={360} fill="#A83A2A" stroke={INK} strokeWidth={6} />
      <path d="M -340 -350 L 0 -560 L 340 -350 Z" fill="#3A2A2A" stroke={INK} strokeWidth={6} /><path d="M -350 -346 L 0 -566 L 350 -346 L 320 -336 L 0 -530 L -320 -336 Z" fill={SNOW} />
      <rect x={-30} y={-680} width={60} height={110} fill="#E8E0CC" stroke={INK} strokeWidth={5} /><path d="M -40 -680 L 0 -740 L 40 -680 Z" fill="#3A2A2A" /><circle cx={0} cy={-620} r={20} fill={GOLD} stroke={INK} strokeWidth={4} />
      {[-200, 200].map((x) => <g key={x}><rect x={x - 50} y={-280} width={100} height={130} fill="#1A2030" stroke="#E8E0CC" strokeWidth={8} /><path d={`M ${x} -280 V -150 M ${x - 50} -215 H ${x + 50}`} stroke="#E8E0CC" strokeWidth={5} /></g>)}
      <rect x={-60} y={-200} width={120} height={200} fill="#4A2E18" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 -140) rotate(-8) scale(${popIn(t - 8)})`}><rect x={-140} y={-44} width={280} height={88} fill="#E8D8A0" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={60} fill={RED}>CLOSED</text><circle cx={-120} cy={-26} r={6} fill="#3A3A3A" /><circle cx={120} cy={-26} r={6} fill="#3A3A3A" /></g>
    </g>
    <Ground y={1200} id="7" />
    <Tag t={t - 4} text="SCHOOLS CLOSE" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S8: S = ({ t }) => (   // factories shut down: cold smokestacks, gates chained
  <g>
    <Bg id="8" top="#4A5A70" bot="#A8B4C4" />
    {[220, 400, 820].map((x, i) => <g key={x}><rect x={x - 30} y={420 + i * 60} width={60} height={600} fill="#5A3A30" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((r) => <rect key={r} x={x - 34} y={480 + i * 60 + r * 160} width={68} height={14} fill="#3A2420" />)}</g>)}
    <rect x={60} y={820} width={960} height={380} fill="#6A4438" stroke={INK} strokeWidth={6} />
    <path d="M 60 820 L 220 700 L 380 820 L 540 700 L 700 820 L 860 700 L 1020 820" fill="#3A2A2A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={110 + i * 150} y={900} width={90} height={110} fill="#1A2030" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(540 1200)">{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-260 + i * 60} y={-180} width={14} height={180} fill="#2A2A30" />)}<rect x={-270} y={-180} width={540} height={14} fill="#2A2A30" />
      <g transform={`scale(${popIn(t - 10)})`}><path d="M -60 -100 Q 0 -60 60 -100" stroke="#8A8A94" strokeWidth={10} fill="none" /><rect x={-24} y={-90} width={48} height={40} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /></g></g>
    <Ground y={1200} id="8" />
    <Tag t={t - 4} text="MILLS SHUT DOWN" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S9: S = ({ t }) => (   // men patrol the streets with guns and lanterns (rig walk)
  <g>
    <Bg id="9" top="#04060E" bot="#18223A" />
    {[0, 1, 2].map((i) => <House key={i} id={`9${i}`} x={140 + i * 400} y={1150} s={0.75} lit={i !== 2} />)}
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#C8D4E4" />
    <Glow x={300} y={1100} r={500} c={EMBER} o={0.15} />
    {[0, 1, 2].map((i) => <Rig key={i} x={lerp(-80, 700, clamp(t / 110)) + i * 150 - i * i * 10} floor={1440 + i * 20} s={0.82 - i * 0.04} t={t / 30 + i * 0.3} pose={walk((t + i * 11) * 2.2)} face="angry" look={[1, 0]} rim={GOLD} seed={`pos${i}`} muscle kind="coat" hair={i === 1 ? 'beard' : 'short'} hat={i === 2 ? 'hood' : 'brim'} hold={i === 0 ? <g><rect x={-3} y={-60} width={6} height={120} fill="#2A1A10" transform="rotate(-50)" /></g> : <g><line x1={0} y1={0} x2={0} y2={30} stroke="#3A3A3A" strokeWidth={3} /><rect x={-12} y={30} width={24} height={30} fill={EMBER2} stroke={INK} strokeWidth={3} /></g>} />)}
    <Snow t={t} id="9" n={50} />
    <Tag t={t - 4} text="ARMED PATROLS" x={540} y={420} c={GOLD} />
  </g>
);
export const S10: S = ({ t }) => (   // everyone hunting the same thing: a crowd stares up into the night sky
  <g>
    <Bg id="10" top="#02040A" bot="#1A2438" />
    <Stars t={t} n={70} />
    <g opacity={0.9}><JerseyDevilX x={lerp(1100, 700, clamp(t / 80))} feet={800} s={0.26} t={t} fly rim="#000" /></g>
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#0A0E18" />
    <Crowd t={t} y={1420} s={0.72} n={5} seed="c10" look={[0.5, -1]} />
    <Tag t={t - 4} text="EVERYONE IS HUNTING IT" x={540} y={420} c={ICE} s={46} />
  </g>
);
export const S11: S = ({ t }) => (   // title reveal: the devil on a pine bough under the moon
  <g>
    <Bg id="11" top="#04060E" bot="#1A2438" />
    <Moon x={540} y={820} r={300} c="#E8EEF4" />
    <Pines y={1500} id="11" n={7} h={700} c="#05080A" />
    <path d="M -100 1180 Q 300 1150 700 1170" stroke="#140C08" strokeWidth={30} strokeLinecap="round" />
    <JerseyDevilX x={430} feet={1170} s={0.95} t={t} spread={clamp(t / 20)} scream={t > 30 ? 0.6 : 0} />
    <Title t={t - 4} lines={['THE JERSEY', 'DEVIL']} y={410} size={116} color={RED} kicker="PART 8" />
  </g>
);

// ---------------------------------------------------------------- 1735: Mother Leeds
export const S12: S = ({ t }) => (   // 1735: deep in the pines
  <g>
    <Bg id="12" top="#1A2A20" bot="#3A4A30" />
    <Rays x={760} y={0} t={t} n={6} o={0.2} dir={110} />
    <Pines y={1000} id="12a" n={9} h={500} c="#1E2E22" />
    <Pines y={1300} id="12b" n={7} h={700} c="#0E1A12" />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#2A2418" />
    {Array.from({ length: 20 }, (_, i) => <ellipse key={i} cx={random(`n12${i}`) * 1080} cy={1320 + random(`o12${i}`) * 300} rx={30} ry={6} fill="#C8A870" opacity={0.4} />)}
    <Title t={t - 2} lines={['1735']} y={410} size={150} color={GOLD} kicker="THE LEGEND STARTS" />
  </g>
);
export const S13: S = ({ t }) => (   // map: New Jersey with the Pine Barrens in green
  <g>
    <Bg id="13" top="#1A140C" bot="#3A2A18" />
    <g transform="translate(540 960)">
      <rect x={-420} y={-540} width={840} height={1080} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <path d="M -120 -480 L 120 -470 L 160 -300 L 220 -200 L 260 40 L 240 260 L 120 440 L 20 480 L -60 360 L -200 260 L -260 80 L -200 -100 L -240 -260 L -180 -380 Z" fill="#C8B888" stroke="#6A5A3A" strokeWidth={5} />
      <path d="M -150 20 Q -40 -60 140 20 Q 220 140 120 300 Q -20 360 -110 260 Q -200 140 -150 20 Z" fill="#3A6A3A" opacity={clamp(t / 20) * 0.8} />
      {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M ${-120 + (i % 6) * 46} ${40 + Math.floor(i / 6) * 70} l 12 -26 l 12 26 Z`} fill="#1E3A1E" opacity={clamp(t / 20)} />)}
      <text x={0} y={-380} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={50} fill="#2A1E12">NEW JERSEY</text>
      <text x={-10} y={410} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight={700} fontSize={44} fill="#1E3A1E" opacity={clamp((t - 10) / 10)}>Pine Barrens</text>
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${280 + (i % 2) * 30} ${-300 + i * 70} q 14 -8 28 0`} stroke="#4A7AA8" strokeWidth={3} fill="none" />)}
    </g>
    <Tag t={t - 4} text="THE PINE BARRENS" x={540} y={360} c={GOLD} />
  </g>
);
export const S14: S = ({ t }) => (   // Mother Leeds, pregnant, in her cabin by the hearth
  <g>
    <CabinIn t={t} id="14" />
    <g transform="translate(760 1320)"><rect x={-180} y={-420} width={360} height={420} fill="#4A4038" stroke={INK} strokeWidth={6} /><rect x={-110} y={-260} width={220} height={260} fill="#100806" />{Array.from({ length: 4 }, (_, i) => <ellipse key={i} cx={-40 + i * 26} cy={-40 - Math.abs(Math.sin(t * 0.3 + i)) * 40} rx={16} ry={44} fill={i % 2 ? EMBER : EMBER2} />)}<Glow x={0} y={-60} r={200} c={EMBER} o={0.5} /></g>
    <T x={360} feet={1400} t={t} s={1.05} pose="hold" face="worried" kind="dress" hair="bun" hat="hood" accent="#6A4A6A" seed="leeds" rim={EMBER2} look={[0.4, 0.2]} />
    <ellipse cx={420} cy={1150} rx={70} ry={80} fill="#0E0A0A" />
    <Tag t={t - 4} text="MOTHER LEEDS" x={540} y={420} c={EMBER2} s={56} />
  </g>
);
export const S15: S = ({ t }) => (   // twelve children in a row, and an empty place for the 13th
  <g>
    <CabinIn t={t} id="15" fire={0.6} />
    {Array.from({ length: 12 }, (_, i) => { const row = i < 6 ? 0 : 1, k = i % 6; return <g key={i} opacity={clamp((t - i * 2) / 4)}><T x={110 + k * 140 + row * 70} feet={1140 + row * 240} s={0.42 + row * 0.06} t={t + i * 5} pose="stand" face={(['neutral', 'happy', 'worried', 'sad'] as const)[i % 4]} kind={i % 2 ? 'dress' : 'tunic'} hair={(['short', 'long', 'curly', 'bun'] as const)[i % 4]} seed={`kid${i}`} rim={EMBER2} /></g>; })}
    <g transform={`translate(540 1520) scale(${popIn(t - 30)})`}><rect x={-150} y={-60} width={300} height={110} rx={20} fill={RED} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={80} fill="#FFF">13TH</text></g>
    <Tag t={t - 4} text="HER 13TH CHILD" x={540} y={420} c={EMBER2} />
  </g>
);
export const S16: S = ({ t }) => (   // poor and worn out: she slumps in a rocking chair, children's chores everywhere
  <g>
    <CabinIn t={t} id="16" fire={0.4} />
    <Window x={760} y={700} t={t} />
    <g transform={`translate(420 1400) rotate(${Math.sin(t * 0.08) * 3} 0 0)`}>
      <path d="M -170 10 Q 0 50 170 10" stroke="#3A2414" strokeWidth={16} fill="none" />
      <rect x={-120} y={-160} width={20} height={170} fill="#4A2E18" /><rect x={100} y={-160} width={20} height={170} fill="#4A2E18" />
      <rect x={-130} y={-430} width={24} height={300} fill="#4A2E18" />
    </g>
    <T x={440} feet={1400} t={t} s={1.0} sit pose="lap" face="sad" kind="dress" hair="bun" hat="hood" accent="#6A4A6A" seed="leeds" rim={EMBER2} look={[0, 0.5]} />
    {[[150, 1450], [760, 1480], [880, 1420]].map(([x, y], i) => <g key={i}><rect x={x - 40} y={y - 50} width={80} height={50} fill="#6A5038" stroke={INK} strokeWidth={4} /><rect x={x - 34} y={y - 60} width={68} height={14} fill="#E8DCC4" /></g>)}
    <Tag t={t - 4} text="POOR AND WORN OUT" x={540} y={420} c={EMBER2} />
  </g>
);
export const S17: S = ({ t }) => (   // the curse: "LET THIS ONE BE THE DEVIL!"
  <g>
    <CabinIn t={t} id="17" fire={1} />
    <Glow x={400} y={1100} r={400} c={RED} o={0.25} />
    <T x={380} feet={1500} t={t} s={1.2} pose="raise" face="angry" kind="dress" hair="bun" hat="hood" accent="#6A4A6A" seed="leeds" rim={RED} look={[0.6, -0.8]} />
    <g transform={`translate(640 760) scale(${popIn(t - 2)})`}>
      <path d="M -300 -170 L 300 -170 L 300 140 L 0 140 L -120 260 L -100 140 L -300 140 Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <text y={-60} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={62} fill={INK}>LET THIS ONE</text>
      <text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={72} fill={RED}>BE THE</text>
      <text y={110} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={72} fill={RED}>DEVIL!</text>
    </g>
  </g>
);
export const S18: S = ({ t }) => (   // a stormy night over the cabin in the pines
  <g>
    <Bg id="18" top="#04060C" bot="#1A2430" />
    {bolt(t, 'b18', 40) > 0 ? <g><path d="M 820 150 L 760 420 L 820 440 L 730 760" stroke="#F0F8FF" strokeWidth={8} fill="none" opacity={bolt(t, 'b18', 40)} /><rect x={-300} y={-300} width={W + 600} height={2500} fill="#C8E0FF" opacity={bolt(t, 'b18', 40) * 0.3} style={scr} /></g> : null}
    <Pines y={1260} id="18" n={8} h={600} c="#05080A" />
    <g transform="translate(480 1280)">
      <rect x={60} y={-380} width={70} height={160} fill="#3A2A20" stroke={INK} strokeWidth={5} />
      <rect x={-240} y={-240} width={480} height={240} fill="#3A2414" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-240} y1={-220 + i * 38} x2={240} y2={-220 + i * 38} stroke="#1A100A" strokeWidth={5} />)}
      <path d="M -280 -230 L 0 -400 L 280 -230 Z" fill="#1A120C" stroke={INK} strokeWidth={5} />
      <rect x={-160} y={-170} width={90} height={90} fill="#FFC870" stroke={INK} strokeWidth={5} /><Glow x={-115} y={-125} r={120} c={EMBER} o={0.5} />
      {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={95 + Math.sin(t * 0.1 + i) * 16} cy={-400 - ((t * 2 + i * 30) % 120)} r={14 + i * 3} fill="#5A5A64" opacity={0.4} />)}
    </g>
    <rect x={-300} y={1280} width={W + 600} height={800} fill="#0A100C" />
    {Array.from({ length: 80 }, (_, i) => { const x = random(`r18${i}`) * 1300 - 100, y = ((random(`q18${i}`) * 2100 + t * 50) % 2100) - 100; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 50} stroke="#8AA8C8" strokeWidth={2} opacity={0.5} />; })}
    <Tag t={t - 4} text="A STORMY NIGHT" x={540} y={420} c={ICE} />
  </g>
);
export const S19: S = ({ t }) => (   // the baby looks normal: in the cradle, the midwives smile
  <g>
    <CabinIn t={t} id="19" />
    <Candle x={160} y={1000} t={t} s={1.2} />
    <T x={180} feet={1400} t={t} s={0.9} pose="hold" face="happy" kind="dress" hair="bun" hat="hood" accent="#4A6A8A" seed="mw1" rim={EMBER2} look={[1, 0.6]} />
    <T x={880} feet={1400} t={t + 6} s={0.88} flip pose="talk" face="smug" kind="robe" hair="long" hat="hood" accent="#6A4A3A" seed="mw2" rim={EMBER2} look={[-1, 0.6]} />
    <Cradle x={520} y={1420} s={1.0} />
    <Baby x={560} y={1290} s={0.9} t={t} />
    <Tag t={t - 4} text="IT LOOKS NORMAL" x={540} y={420} c={EMBER2} />
  </g>
);
export const S20: S = ({ t }) => {   // then it changes: the cradle rocks; on the wall, the shadow grows horns and wings
  const k = eout(clamp(t / 50));
  return (
    <g>
      <CabinIn t={t} id="20" fire={0.6} />
      <g opacity={0.85} transform={`translate(560 ${lerp(1240, 1100, k)}) scale(${lerp(0.3, 1.0, k)})`} style={{ filter: 'blur(3px)' }}><JerseyDevilX x={0} feet={0} t={t} spread={k} rim="#000" eye="#000" glow={0} /></g>
      <Cradle x={520} y={1460} s={1.0} rock={Math.sin(t * 0.6) * 8 * k} />
      <Tag t={t - 4} text="THEN IT CHANGES" x={540} y={420} c={RED} />
    </g>
  );
};
export const S21: S = ({ t }) => (   // close: a cloven hoof kicks out of the blanket
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#1A100A" />
    <Glow x={540} y={1000} r={600} c={EMBER} o={0.2} />
    <path d="M -100 1500 Q 200 1100 700 1180 Q 1000 1240 1200 1500 Z" fill="#E8DCC4" stroke="#8A7A5A" strokeWidth={6} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${100 + i * 180} 1500 Q ${150 + i * 180} 1300 ${120 + i * 180} 1200`} stroke="#C8B898" strokeWidth={5} fill="none" />)}
    <g transform={`translate(520 ${lerp(1300, 1000, eout(clamp((t - 6) / 14)))}) rotate(${-20 + Math.sin(t * 0.5) * 6}) scale(2)`}>
      <path d="M -40 200 Q -46 60 -30 0 L 30 0 Q 46 60 40 200 Z" fill="#2A1A12" stroke="#FFB070" strokeWidth={3} strokeOpacity={0.5} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-34 + (i % 4) * 22} ${30 + Math.floor(i / 4) * 40} l -8 16`} stroke="#4A3020" strokeWidth={3} />)}
      <path d="M -46 0 L -40 -70 L -4 -76 L -6 0 Z" fill="#0A0604" /><path d="M 6 0 L 4 -76 L 40 -70 L 46 0 Z" fill="#0A0604" /><path d="M -40 -70 L 40 -70" stroke="#6A5A44" strokeWidth={3} />
    </g>
    <Tag t={t - 2} text="HOOVES" x={540} y={420} c={RED} s={64} />
  </g>
);
export const S22: S = ({ t }) => (   // a long forked tail slides out of the cradle
  <g>
    <CabinIn t={t} id="22" fire={0.5} />
    <Cradle x={420} y={1460} s={1.0} rock={Math.sin(t * 0.5) * 5} />
    {(() => { const k = eout(clamp(t / 30)), ex = lerp(600, 860, k), ey = lerp(1300, 1060, k) - Math.sin(t * 0.2) * 20;
      return <g><path d={`M 540 1300 C 640 1260 ${lerp(600, 800, k)} 1560 ${ex} ${ey}`} stroke="#FFB070" strokeOpacity={0.4} strokeWidth={40} fill="none" strokeLinecap="round" /><path d={`M 540 1300 C 640 1260 ${lerp(600, 800, k)} 1560 ${ex} ${ey}`} stroke="#2A1810" strokeWidth={30} fill="none" strokeLinecap="round" />
        <g transform={`translate(${ex} ${ey}) rotate(${-20 + Math.sin(t * 0.2) * 10})`}><path d="M 0 0 L -34 -26 L -22 0 L -34 26 Z" transform="scale(-2 2)" fill="#3A2418" stroke="#FFB070" strokeWidth={2} strokeOpacity={0.5} /></g></g>; })()}
    <Tag t={t - 4} text="A FORKED TAIL" x={540} y={420} c={RED} />
  </g>
);
export const S23: S = ({ t }) => (   // the head of a horse, with horns, rising into the firelight
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#0A0604" />
    <Glow x={540} y={1200} r={700} c={EMBER} o={0.25} />
    <DevilHead x={540} y={lerp(1100, 920, eout(clamp(t / 30)))} s={1.5} t={t} scream={0} glow={clamp(t / 20)} />
    <Tag t={t - 4} text="THE HEAD OF A HORSE" x={540} y={360} c={GOLD} s={50} />
  </g>
);
export const S24: S = ({ t }) => (   // huge bat wings unfold, filling the cabin
  <g>
    <CabinIn t={t} id="24" fire={0.8} />
    <JerseyDevilX x={560} feet={1480} s={1.25} t={t} spread={eout(clamp(t / 26))} />
    <Tag t={t - 4} text="HUGE BAT WINGS" x={540} y={420} c={RED} />
  </g>
);
export const S25: S = ({ t }) => (   // it screams; the midwives cover their ears
  <g>
    <CabinIn t={t} id="25" fire={1} />
    <T x={170} feet={1500} t={t} s={1.0} pose="cover" face="scared" kind="dress" hair="bun" hat="hood" accent="#4A6A8A" seed="mw1" rim={EMBER2} look={[1, -0.6]} />
    <DevilHead x={640} y={880} s={1.2} t={t} scream={0.6 + 0.4 * Math.abs(Math.sin(t * 0.3))} />
    {[0, 1, 2].map((i) => { const k = ((t * 0.04 + i / 3) % 1); return <circle key={i} cx={640} cy={1090} r={80 + k * 500} fill="none" stroke={RED} strokeWidth={8} opacity={(1 - k) * 0.5} />; })}
    <Tag t={t - 4} text="IT SCREAMS" x={540} y={420} c={RED} s={60} />
  </g>
);
export const S26: S = ({ t }) => (   // up the chimney: it bursts out of the cabin roof in a shower of sparks
  <g>
    <Bg id="26" top="#04060C" bot="#1A2430" />
    <Stars t={t} n={30} />
    <Pines y={1500} id="26" n={8} h={700} c="#05080A" />
    <g transform="translate(400 1500) scale(1.3)">
      <rect x={60} y={-380} width={70} height={160} fill="#3A2A20" stroke={INK} strokeWidth={5} />
      <rect x={-240} y={-240} width={480} height={240} fill="#3A2414" stroke={INK} strokeWidth={5} />
      <path d="M -280 -230 L 0 -400 L 280 -230 Z" fill="#1A120C" stroke={INK} strokeWidth={5} />
      <rect x={-160} y={-170} width={90} height={90} fill="#FFC870" stroke={INK} strokeWidth={5} />
    </g>
    {Array.from({ length: 24 }, (_, i) => { const k = clamp((t - i * 0.6) / 40); return <circle key={i} cx={524 + (random(`sp${i}`) - 0.5) * 300 * k} cy={1006 - k * (300 + random(`sq${i}`) * 400)} r={5} fill={EMBER2} opacity={(1 - k)} />; })}
    <Glow x={524} y={1000} r={200} c={EMBER} o={0.5} />
    <JerseyDevilX x={lerp(500, 760, clamp(t / 40))} feet={lerp(1150, 1040, eout(clamp(t / 30)))} s={0.55} t={t} fly scream={0.6} />
    <Tag t={t - 4} text="UP THE CHIMNEY" x={540} y={420} c={EMBER2} />
  </g>
);
export const S27: S = ({ t }) => (   // into the pines: flying low over an endless dark forest
  <g>
    <Bg id="27" top="#02040A" bot="#14202E" />
    <Moon x={820} y={560} r={110} />
    <Pines y={1000} id="27a" n={12} h={240} c="#0A140E" />
    <g transform={`translate(${-(t * 6) % 120} 0)`}><Pines y={1300} id="27b" n={9} h={500} c="#05080A" /></g>
    <JerseyDevilX x={lerp(200, 700, clamp(t / 45))} feet={lerp(1060, 1000, clamp(t / 45))} s={0.6} t={t} fly />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#020304" />
    <Tag t={t - 4} text="INTO THE PINES" x={540} y={420} c={ICE} />
  </g>
);
export const S28: S = ({ t }) => {   // almost 200 years: a calendar counter 1735 → 1909 over the pines
  const yr = Math.round(lerp(1735, 1909, eout(clamp(t / 50))));
  return (
    <g>
      <Bg id="28" top="#1A2A20" bot="#0A140E" />
      <Pines y={1500} id="28" n={8} h={800} c="#05080A" />
      <g transform="translate(540 960)"><rect x={-260} y={-180} width={520} height={360} rx={30} fill="#E8E0CC" stroke={INK} strokeWidth={8} /><rect x={-260} y={-180} width={520} height={90} rx={30} fill={RED} /><text y={-112} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={50} fill="#FFF">YEAR</text><text y={110} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={170} fill={INK}>{yr}</text></g>
      <Tag t={t - 4} text="ALMOST 200 YEARS" x={540} y={420} c={GOLD} />
    </g>
  );
};
export const S29: S = ({ t }) => (   // hunters at a campfire in the woods freeze at a scream
  <g>
    <Bg id="29" top="#02040A" bot="#0E1810" />
    <Pines y={1150} id="29" n={9} h={600} c="#05080A" />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#0E120C" />
    <Glow x={480} y={1300} r={420} c={EMBER} o={0.45} />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={480 + (i - 2) * 12} cy={1310 - Math.abs(Math.sin(t * 0.3 + i)) * 40} rx={18} ry={44} fill={i % 2 ? EMBER : EMBER2} />)}
    <T x={220} feet={1360} t={t} s={0.82} sit pose="shock" face="scared" kind="coat" hair="beard" hat="brim" seed="hun1" rim={EMBER2} look={[0.6, -1]} />
    <T x={720} feet={1380} t={t + 5} s={0.8} sit flip pose="cover" face="scared" kind="worker" hair="short" hat="cap" seed="hun2" rim={EMBER2} look={[-0.4, -1]} />
    <g opacity={clamp((t - 20) / 6)}>{[-1, 1].map((d) => <circle key={d} cx={860 + d * 14} cy={760} r={6} fill={RED} />)}</g>
    <Title t={t - 18} lines={['SCREAMING', 'IN THE WOODS']} y={410} size={90} color="#FFFFFF" />
  </g>
);
export const S30: S = ({ t }) => (   // cattle went missing: a broken pen at dawn, one hoof print too many
  <g>
    <Bg id="30" top="#5A6A8A" bot="#D8C0A0" />
    <Ground y={1150} id="30" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={80 + i * 140} y={940} width={26} height={260} fill="#5A4030" stroke={INK} strokeWidth={4} transform={i === 3 ? 'rotate(40 450 1200)' : undefined} />)}
    <rect x={80} y={990} width={360} height={20} fill="#5A4030" /><rect x={600} y={990} width={360} height={20} fill="#5A4030" /><rect x={600} y={1080} width={360} height={20} fill="#5A4030" />
    <path d="M 440 1000 L 520 1120" stroke="#5A4030" strokeWidth={20} />
    <Trail t={t} x0={500} y0={1700} x1={540} y1={1250} n={6} s={1.1} every={4} />
    <g transform={`translate(760 860) scale(${popIn(t - 20)})`}><rect x={-130} y={-50} width={260} height={90} rx={14} fill={RED} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={50} fill="#FFF">MISSING</text></g>
    <Tag t={t - 4} text="CATTLE WENT MISSING" x={540} y={420} c="#FFFFFF" s={48} />
  </g>
);
export const S31: S = ({ t }) => (   // a ship off the coast; on the dunes, a winged shape
  <g>
    <Bg id="31" top="#1A2A48" bot="#8AA0C0" />
    <Moon x={260} y={560} r={80} />
    <rect x={-300} y={900} width={W + 600} height={500} fill="#1A2A40" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-200 + i * 140 + (t * 1.5) % 140} ${960 + (i % 3) * 60} q 30 -12 60 0`} stroke="#4A6A8A" strokeWidth={3} fill="none" />)}
    <g transform={`translate(300 ${980 + Math.sin(t * 0.1) * 6}) rotate(${Math.sin(t * 0.08) * 2})`}>
      <path d="M -160 0 L 160 0 L 120 60 L -130 60 Z" fill="#2A1A10" stroke={INK} strokeWidth={4} />
      <line x1={-30} y1={0} x2={-30} y2={-260} stroke="#2A1A10" strokeWidth={8} /><line x1={60} y1={0} x2={60} y2={-200} stroke="#2A1A10" strokeWidth={6} />
      <path d="M -26 -250 Q 40 -180 -26 -60 Z" fill="#D8D0C0" /><path d="M 64 -190 Q 110 -130 64 -50 Z" fill="#D8D0C0" />
      <circle cx={-100} cy={30} r={6} fill={EMBER2} />
    </g>
    <path d="M -300 1400 Q 300 1250 700 1300 Q 1000 1340 1380 1250 L 1380 2200 L -300 2200 Z" fill="#C8B080" />
    <JerseyDevilX x={760} feet={1300} s={0.45} t={t} spread={0.7} scream={0.3} />
    <rect x={-300} y={1500} width={W + 600} height={700} fill="#8A7450" />
    <Tag t={t - 4} text="SEEN FROM SHIPS" x={540} y={420} c="#FFFFFF" />
  </g>
);

// ---------------------------------------------------------------- the week of January 1909
export const S32: S = ({ t }) => <g><Bg id="32" top="#1A140C" bot="#3A2A18" /><Paper x={540} y={940} rot={-3} s={lerp(1.05, 0.95, clamp(t / 60))} head={['JERSEY DEVIL', 'SEEN AGAIN!']} sub="Hoof prints found in a dozen towns" /></g>;
export const S33: S = ({ t }) => {   // over a thousand reports: dots pop all over the map
  const n = Math.round(lerp(0, 1000, clamp(t / 50)));
  return (
    <g>
      <Bg id="33" top="#1A140C" bot="#3A2A18" />
      <g transform="translate(540 980)">
        <rect x={-420} y={-480} width={840} height={960} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
        <path d="M -120 -420 L 120 -410 L 160 -260 L 220 -170 L 260 40 L 240 230 L 120 390 L 20 430 L -60 320 L -200 230 L -260 70 L -200 -90 L -240 -230 L -180 -340 Z" fill="#C8B888" stroke="#6A5A3A" strokeWidth={5} />
        <path d="M -420 -100 Q -300 -60 -240 -40 L -200 100 Q -300 180 -420 200 Z" fill="#B8A878" opacity={0.6} />
        {Array.from({ length: 70 }, (_, i) => { const x = -280 + random(`d33${i}`) * 500, y = -380 + random(`e33${i}`) * 760; return <circle key={i} cx={x} cy={y} r={9} fill={RED} stroke={INK} strokeWidth={2} transform={`scale(1)`} opacity={clamp((t - i * 0.6) / 3)} />; })}
      </g>
      <g transform="translate(540 380)"><rect x={-230} y={-60} width={460} height={110} rx={20} fill={RED} stroke={INK} strokeWidth={6} /><text y={28} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={76} fill="#FFF">{n >= 1000 ? '1,000+' : n}</text></g>
    </g>
  );
};
export const S34: S = ({ t }) => (   // it attacked a trolley car (a winged shape on the roof)
  <g>
    <Bg id="34" top="#04060E" bot="#1A2438" />
    {[0, 1].map((i) => <House key={i} id={`34${i}`} x={160 + i * 760} y={1100} s={0.8} lit />)}
    <line x1={-300} y1={720} x2={1380} y2={700} stroke="#2A2A30" strokeWidth={4} />
    <g transform={`translate(${lerp(560, 460, clamp(t / 80))} 1340) rotate(${Math.sin(t * 0.5) * 1.5})`}>
      <line x1={0} y1={-300} x2={60} y2={-620} stroke="#2A2A30" strokeWidth={5} />
      <rect x={-380} y={-300} width={760} height={300} rx={30} fill="#A8382A" stroke={INK} strokeWidth={6} />
      <rect x={-380} y={-320} width={760} height={30} rx={12} fill="#6A2018" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-340 + i * 116} y={-250} width={90} height={110} fill="#FFD890" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 6 }, (_, i) => <Glow key={`g${i}`} x={-295 + i * 116} y={-195} r={60} c={EMBER} o={0.25} />)}
      <text x={0} y={-50} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={40} fill={GOLD}>HADDON HEIGHTS</text>
      {[-260, 260].map((x) => <circle key={x} cx={x} cy={10} r={40} fill="#1A1A1E" stroke="#6A6A74" strokeWidth={6} />)}
    </g>
    <JerseyDevilX x={480} feet={1020} s={0.5} t={t} spread={0.8} scream={0.8} />
    <rect x={-300} y={1380} width={W + 600} height={700} fill="#C8D4E4" />
    <path d="M -300 1400 H 1380 M -300 1450 H 1380" stroke="#6A6A74" strokeWidth={8} />
    <Tag t={t - 4} text="IT ATTACKED A TROLLEY" x={540} y={420} c={GOLD} s={48} />
  </g>
);
export const S35: S = ({ t }) => (   // firemen spray it with a hose on a rooftop
  <g>
    <Bg id="35" top="#04060E" bot="#1A2438" />
    <g transform="translate(620 1250) scale(1.3)"><House x={0} y={0} id="35" lit={false} /></g>
    <JerseyDevilX x={720} feet={830} s={0.45} t={t} spread={0.9} scream={0.6} flip />
    {Array.from({ length: 30 }, (_, i) => { const k = ((t * 0.05 + i / 30) % 1); return <circle key={i} cx={lerp(260, 700, k)} cy={lerp(1260, 820, k) - Math.sin(k * Math.PI) * 120} r={6 + k * 10} fill="#B8D8F0" opacity={0.8 * (1 - k * 0.6)} />; })}
    <T x={190} feet={1500} t={t} s={0.85} pose="hold" face="angry" kind="worker" hair="beard" hat="cap" accent={RED} seed="fire1" rim={GOLD} look={[1, -0.8]} />
    <path d="M 240 1290 Q 200 1380 120 1500" stroke="#3A3A3A" strokeWidth={14} fill="none" />
    <rect x={-300} y={1500} width={W + 600} height={700} fill="#C8D4E4" />
    <Tag t={t - 4} text="FIREMEN HOSED IT" x={540} y={420} c={ICE} />
  </g>
);
export const S36: S = ({ t }) => (   // a zoo offers $10,000: a reward poster nailed to a post
  <g>
    <Bg id="36" top="#3A2A18" bot="#1A140C" />
    <g transform={`translate(540 960) rotate(2) scale(${lerp(0.94, 1, eout(clamp(t / 10)))})`}>
      <rect x={-380} y={-520} width={760} height={1040} fill="#E8DCC0" stroke={INK} strokeWidth={8} />
      <text y={-400} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={110} fill="#2A1A0C">REWARD</text>
      <text y={-320} textAnchor="middle" fontFamily="serif" fontSize={40} fill="#3A2A1A">FOR THE CAPTURE OF</text>
      <text y={-250} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={60} fill={RED}>THE JERSEY DEVIL</text>
      <rect x={-260} y={-210} width={520} height={360} fill="#D8CCB0" stroke="#3A2A1A" strokeWidth={3} />
      <g transform="translate(30 130) scale(0.34)" style={{ filter: 'grayscale(1) contrast(1.4) sepia(0.4)' }}><JerseyDevilX x={0} feet={0} t={t} spread={1} rim="#1A1208" /></g>
      <g transform={`scale(${popIn(t - 6)})`}><text y={300} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={130} fill="#2A1A0C">$10,000</text></g>
      <text y={400} textAnchor="middle" fontFamily="serif" fontSize={36} fill="#3A2A1A">— THE ZOO —</text>
      <circle cx={0} cy={-490} r={14} fill="#3A3A3A" />
    </g>
  </g>
);
export const S37: S = ({ t }) => (   // two showmen pull a curtain open on a stage
  <g>
    <Bg id="37" top="#1A0A0A" bot="#3A1414" />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#3A2214" />
    <rect x={60} y={500} width={960} height={800} fill="#100606" />
    <Glow x={540} y={900} r={500} c={GOLD} o={0.2} />
    {[-1, 1].map((d) => <path key={d} d={`M ${540 + d * 480} 480 L ${540 + d * lerp(40, 380, eout(clamp(t / 30)))} 480 Q ${540 + d * lerp(60, 400, eout(clamp(t / 30)))} 900 ${540 + d * lerp(20, 360, eout(clamp(t / 30)))} 1300 L ${540 + d * 480} 1300 Z`} fill="#8A1A1A" stroke={INK} strokeWidth={5} />)}
    <path d="M 60 480 Q 540 560 1020 480 L 1020 440 L 60 440 Z" fill="#6A1010" stroke={GOLD} strokeWidth={5} />
    <T x={160} feet={1460} t={t} s={0.85} pose="point" face="grin" kind="coat" hair="short" hat="top" accent={GOLD} seed="show1" rim={GOLD} look={[1, 0]} />
    <T x={880} feet={1460} t={t + 6} s={0.82} flip pose="wave" face="grin" kind="coat" hair="beard" hat="top" accent={RED} seed="show2" rim={GOLD} look={[-1, 0]} />
    <Tag t={t - 4} text="TWO SHOWMEN" x={540} y={400} c={GOLD} />
  </g>
);
const Roo: React.FC<{ x: number; y: number; s?: number; t: number; stripes?: number; wings?: number }> = ({ x, y, s = 1, t, stripes = 0, wings = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {wings > 0 ? <g opacity={wings}>{[-1, 1].map((d) => <path key={d} d={`M ${-20 + d * 10} -360 L ${-200 + d * 30} -560 L ${-180 + d * 30} -420 L ${-260 + d * 30} -460 L ${-200 + d * 30} -330 Z`} fill="#4A3A30" stroke="#1A100A" strokeWidth={4} opacity={d < 0 ? 0.7 : 1} />)}<path d="M -30 -350 l 30 10" stroke="#E8E0CC" strokeWidth={6} /></g> : null}
    <path d="M -120 -40 Q -300 -20 -360 40 Q -280 10 -120 0 Z" fill="#8A6A4A" stroke={INK} strokeWidth={4} />
    <ellipse cx={-30} cy={-200} rx={120} ry={170} fill="#9A7A56" stroke={INK} strokeWidth={5} transform="rotate(-14 -30 -200)" />
    <ellipse cx={-70} cy={-60} rx={90} ry={60} fill="#8A6A4A" stroke={INK} strokeWidth={4} />
    <path d="M -40 -20 L 120 0 L 130 16 L -40 10 Z" fill="#6A4A30" stroke={INK} strokeWidth={4} />
    <path d="M 40 -300 Q 70 -260 80 -220 M 50 -290 Q 90 -270 100 -240" stroke="#6A4A30" strokeWidth={14} strokeLinecap="round" fill="none" />
    <path d="M 10 -340 Q 20 -400 60 -420 Q 120 -420 150 -390 Q 130 -370 80 -360 Q 40 -330 10 -340 Z" fill="#9A7A56" stroke={INK} strokeWidth={5} />
    <path d="M 40 -410 L 30 -480 L 66 -420 Z M 64 -416 L 66 -486 L 88 -416 Z" fill="#8A6A4A" stroke={INK} strokeWidth={4} />
    <circle cx={86} cy={-398} r={7} fill={INK} /><circle cx={148} cy={-392} r={5} fill={INK} />
    {stripes > 0 ? <g opacity={stripes}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${-130 + i * 30} ${-330 + i * 40} Q ${-40 + i * 10} ${-300 + i * 40} ${60 - i * 8} ${-340 + i * 44}`} stroke="#2E8A3A" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g> : null}
  </g>
);
export const S38: S = ({ t }) => (   // it was a kangaroo, in a cage on the stage
  <g>
    <Bg id="38" top="#1A0A0A" bot="#3A1414" />
    <rect x={-300} y={1350} width={W + 600} height={800} fill="#3A2214" />
    <Glow x={540} y={1000} r={500} c={GOLD} o={0.25} />
    <Roo x={560} y={1340} s={1.2} t={t} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={140 + i * 100} y={520} width={12} height={840} fill="#2A2A30" />)}
    <rect x={130} y={510} width={820} height={20} fill="#2A2A30" />
    <Title t={t - 4} lines={['A KANGAROO']} y={410} size={112} color={GOLD} />
  </g>
);
export const S39: S = ({ t }) => (   // painted with green stripes, wings glued on
  <g>
    <Bg id="39" top="#1A0A0A" bot="#3A1414" />
    <rect x={-300} y={1350} width={W + 600} height={800} fill="#3A2214" />
    <Roo x={500} y={1340} s={1.15} t={t} stripes={clamp(t / 30)} wings={clamp((t - 40) / 15)} />
    <g transform={`translate(${lerp(860, 760, clamp(t / 30))} 960) rotate(-40)`}><rect x={-10} y={0} width={20} height={160} fill="#8A6A4A" /><path d="M -16 -50 L 16 -50 L 12 0 L -12 0 Z" fill="#2E8A3A" /></g>
    <g transform="translate(860 1340)"><rect x={-60} y={-90} width={120} height={90} fill="#2E8A3A" stroke={INK} strokeWidth={4} /><text y={-30} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={28} fill="#FFF">PAINT</text></g>
    <Tag t={t - 2} text="GREEN STRIPES + FAKE WINGS" x={540} y={420} c="#6ADA7A" s={44} />
  </g>
);

// ---------------------------------------------------------------- so what was it?
export const S40: S = ({ t }) => (   // SO WHAT WAS IT? a lone pine under fog
  <g>
    <Bg id="40" top="#04060E" bot="#1A2438" />
    <Pine x={540} y={1400} h={900} c="#05080A" />
    <ellipse cx={540} cy={1400} rx={800} ry={120} fill="#8AA0C0" opacity={0.2} filter="url(#gsB12)" />
    <Title t={t - 2} lines={['SO WHAT', 'WAS IT?']} y={410} size={110} color="#FFFFFF" />
  </g>
);
export const S41: S = ({ t }) => (   // an insult: the Leeds name on an almanac, stamped INSULT
  <g>
    <Bg id="41" top="#1A140C" bot="#3A2A18" />
    <g transform="translate(540 980) rotate(-2)">
      <rect x={-360} y={-480} width={720} height={960} fill="#E8DCC0" stroke={INK} strokeWidth={8} />
      <text y={-380} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={64} fill="#2A1A0C">THE AMERICAN</text>
      <text y={-300} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={64} fill="#2A1A0C">ALMANACK</text>
      <text y={-200} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={46} fill="#3A2A1A">by Daniel Leeds</text>
      <circle cx={0} cy={40} r={150} fill="none" stroke="#3A2A1A" strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={Math.cos(i * 0.52) * 150} y1={40 + Math.sin(i * 0.52) * 150} x2={Math.cos(i * 0.52) * 190} y2={40 + Math.sin(i * 0.52) * 190} stroke="#3A2A1A" strokeWidth={4} />)}
      <circle cx={0} cy={40} r={60} fill={GOLD} stroke="#3A2A1A" strokeWidth={4} />
      <text y={380} textAnchor="middle" fontFamily="serif" fontSize={40} fill="#3A2A1A">New Jersey</text>
      <g transform={`rotate(-14) scale(${popIn(t - 16)})`}><rect x={-260} y={160} width={520} height={130} fill="none" stroke={RED} strokeWidth={12} /><text y={260} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={100} fill={RED}>INSULT?</text></g>
    </g>
  </g>
);
export const S42: S = ({ t }) => (   // a way to mock the family: neighbours laugh at a "LEEDS DEVIL" caricature
  <g>
    <Bg id="42" top="#6A7A90" bot="#C8D0D8" />
    <g transform="translate(540 820) rotate(3)"><rect x={-250} y={-260} width={500} height={420} fill="#E8DCC0" stroke={INK} strokeWidth={6} /><text y={-200} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill={RED}>THE LEEDS DEVIL</text>
      <g transform="translate(-20 130) scale(0.5)" style={{ filter: 'grayscale(1) contrast(1.6)' }}><JerseyDevilX x={0} feet={0} t={t} spread={0.6} scream={1} rim="#1A1208" /></g></g>
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#8A8478" />
    <T x={180} feet={1460} t={t} s={0.85} pose="point" face="laugh" kind="coat" hair="short" hat="tricorn" accent={GOLD} seed="mock1" rim="#FFFFFF" look={[1, -0.6]} />
    <T x={860} feet={1460} t={t + 5} s={0.82} flip pose="cover" face="laugh" kind="dress" hair="bun" hat="hood" accent="#4A6A8A" seed="mock2" rim="#FFFFFF" look={[-1, -0.6]} />
    <Tag t={t - 4} text="TO MOCK THE LEEDS FAMILY" x={540} y={380} c="#FFFFFF" s={44} />
  </g>
);
export const S43: S = ({ t }) => (   // a crane in the marsh at dusk
  <g>
    <Bg id="43" top="#2A3A58" bot="#E8A878" />
    <circle cx={760} cy={900} r={120} fill="#FFD8A0" opacity={0.8} />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#3A4A50" />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${i * 60 - 40} 1180 l ${6} -80`} stroke="#2A3A20" strokeWidth={5} />)}
    <g transform={`translate(440 1260) scale(1.4)`}>
      <path d="M -10 -10 L -20 120 M 10 -10 L 24 120" stroke="#2A2A2A" strokeWidth={6} />
      <ellipse cx={0} cy={-60} rx={90} ry={50} fill="#8A8A90" stroke={INK} strokeWidth={4} />
      <path d="M -70 -60 Q -120 -40 -110 -10 Q -60 -30 -40 -50 Z" fill="#6A6A70" />
      <path d="M 60 -80 Q 90 -200 60 -260" stroke="#8A8A90" strokeWidth={20} fill="none" strokeLinecap="round" />
      <ellipse cx={70} cy={-270} rx={26} ry={20} fill="#8A8A90" stroke={INK} strokeWidth={3} /><ellipse cx={76} cy={-280} rx={14} ry={8} fill={RED} />
      <path d={`M 90 -270 L ${150 + Math.sin(t * 0.3) * 4} ${-262 - Math.abs(Math.sin(t * 0.3)) * 10} M 90 -266 L 150 -256`} stroke="#3A3A3A" strokeWidth={5} />
    </g>
    <Tag t={t - 4} text="CRANES?" x={540} y={420} c="#FFFFFF" s={60} />
  </g>
);
export const S44: S = ({ t }) => (   // an owl screaming in the dark (a barn owl on a branch)
  <g>
    <Bg id="44" top="#02040A" bot="#0E1420" />
    <Moon x={760} y={620} r={160} />
    <path d="M -100 1100 Q 400 1060 900 1120" stroke="#140C08" strokeWidth={36} strokeLinecap="round" />
    <g transform="translate(460 1070) scale(1.6)">
      <ellipse cx={0} cy={-90} rx={70} ry={100} fill="#C8A070" stroke={INK} strokeWidth={4} />
      <path d="M -60 -150 Q 0 -230 60 -150 Q 70 -90 0 -60 Q -70 -90 -60 -150 Z" fill="#F4ECE0" stroke="#8A6A4A" strokeWidth={4} />
      {[-1, 1].map((d) => <circle key={d} cx={d * 26} cy={-130} r={12} fill={INK} />)}
      <path d={`M -6 ${-110} L 0 ${-96 + Math.abs(Math.sin(t * 0.5)) * 8} L 6 -110 Z`} fill="#C89040" />
      <ellipse cx={0} cy={-98} rx={8} ry={Math.abs(Math.sin(t * 0.5)) * 8} fill="#4A1010" />
      {[-30, 0, 30].map((x) => <path key={x} d={`M ${x} -10 l -6 14 M ${x} -10 l 6 14`} stroke="#3A3A3A" strokeWidth={3} />)}
    </g>
    {[0, 1, 2].map((i) => { const k = ((t * 0.05 + i / 3) % 1); return <path key={i} d={`M ${560 + k * 200} ${820 - k * 60} q 30 ${-40 - k * 40} 0 ${-80 - k * 80}`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={(1 - k) * 0.7} />; })}
    <Tag t={t - 4} text="OR SCREAMING OWLS?" x={540} y={420} c={ICE} s={52} />
  </g>
);
export const S45: S = ({ t }) => (   // the hoof prints were never explained: a print in the snow, stamped UNSOLVED
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={SNOW} />
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={random(`s45${i}`) * 1080} cy={random(`t45${i}`) * 1900} rx={80} ry={14} fill={SNOW2} opacity={0.35} />)}
    <Hoof x={540} y={980} s={6} c="#4A5A78" />
    <g transform={`translate(540 1060) rotate(-12) scale(${popIn(t - 14)})`}><rect x={-330} y={-80} width={660} height={160} fill="none" stroke={RED} strokeWidth={14} /><text y={44} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={110} fill={RED}>UNSOLVED</text></g>
    <Tag t={t - 4} text="NEVER EXPLAINED" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S46: S = ({ t }) => (   // today: the state's hockey team is named after him (a generic arena, no logos)
  <g>
    <Bg id="46" top="#0A0A14" bot="#2A2A3A" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 14 }, (_, i) => <circle key={`${r}${i}`} cx={i * 80 + (r % 2) * 40} cy={480 + r * 50} r={18} fill={(i + r) % 3 ? '#6A1A1A' : '#1A1A1A'} />))}
    {Array.from({ length: 5 }, (_, i) => <Glow key={i} x={100 + i * 220} y={380} r={160} c="#FFFFFF" o={0.15} />)}
    <path d="M -300 900 L 1380 900 L 1380 2200 L -300 2200 Z" fill="#E8F0F8" />
    <path d="M -300 900 L 1380 900" stroke="#E8E8E8" strokeWidth={30} /><path d="M 540 900 V 2200" stroke={RED} strokeWidth={10} opacity={0.6} /><circle cx={540} cy={1300} r={160} fill="none" stroke="#3A5AA8" strokeWidth={8} opacity={0.6} />
    {[[260, 1360, 1], [800, 1300, -1]].map(([x, y, d], i) => <Rig key={i} x={x + Math.sin(t * 0.1 + i) * 30} floor={y} s={0.85} t={t / 30} pose={run(t * 6 + i * 30)} dir={d as number} face="angry" look={[d as number, 0]} rim="#FFFFFF" seed={`hk${i}`} muscle kind="tunic" hair="short" hat="cap" />)}
    <circle cx={540 + Math.sin(t * 0.2) * 100} cy={1420} r={14} fill="#111" />
    <g transform={`translate(540 730) scale(${popIn(t - 4)})`}><rect x={-300} y={-60} width={600} height={120} rx={20} fill={RED} stroke="#111" strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={78} fill="#FFF">"DEVILS"</text></g>
    <Tag t={t - 4} text="THE STATE'S HOCKEY TEAM" x={540} y={400} c="#FFFFFF" s={44} />
  </g>
);
export const S47: S = ({ t }) => (   // camping in the Pine Barrens tonight: a tent, a fire, you
  <g>
    <Bg id="47" top="#02040A" bot="#0E1810" />
    <Stars t={t} n={60} />
    <Pines y={1180} id="47" n={10} h={640} c="#05080A" />
    <rect x={-300} y={1180} width={W + 600} height={900} fill="#0E120C" />
    <path d="M 640 1420 L 860 1100 L 1000 1420 Z" fill="#3A5A3A" stroke={INK} strokeWidth={5} /><path d="M 820 1420 L 860 1180 L 900 1420 Z" fill="#1A2A1A" />
    <Glow x={460} y={1400} r={380} c={EMBER} o={0.45} />
    {Array.from({ length: 4 }, (_, i) => <ellipse key={i} cx={460 + (i - 1.5) * 12} cy={1410 - Math.abs(Math.sin(t * 0.3 + i)) * 40} rx={16} ry={40} fill={i % 2 ? EMBER : EMBER2} />)}
    <T x={240} feet={1460} t={t} s={0.85} sit pose="lap" face="neutral" kind="modern" hair="short" hat="cap" accent="#3A6A9A" seed="you" rim={EMBER2} look={[1, 0]} />
    <Tag t={t - 4} text="CAMPING IN THE PINES" x={540} y={420} c={EMBER2} />
  </g>
);
export const S48: S = ({ t }) => (   // you hear a scream above the trees: you look up; something crosses the moon
  <g>
    <Bg id="48" top="#02040A" bot="#14202E" />
    <Moon x={600} y={640} r={220} c="#E8EEF4" />
    <Pines y={1500} id="48" n={7} h={700} c="#020304" />
    <JerseyDevilX x={lerp(380, 860, clamp(t / 50))} feet={980} s={0.4} t={t} fly scream={0.8} rim="#000" />
    <g transform="translate(540 1420)"><T x={0} feet={160} t={t} s={1.3} pose="shock" face="scared" kind="modern" hair="short" hat="cap" accent="#3A6A9A" seed="you" rim={ICE} look={[0.3, -1]} /></g>
    <Title t={t - 4} lines={['A SCREAM', 'ABOVE THE TREES']} y={410} size={86} color="#FFFFFF" />
  </g>
);
export const S49: S = ({ t }) => (   // DON'T LOOK UP: the devil's head looms down from above
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#020204" />
    <g transform="rotate(180 540 900)"><Pines y={300} id="49" n={6} h={500} c="#0A1010" /></g>
    <DevilHead x={540} y={lerp(700, 980, eout(clamp(t / 24)))} s={lerp(1.4, 1.9, eout(clamp(t / 30)))} t={t} scream={1} glow={clamp(t / 8)} />
    <Title t={t - 2} lines={["DON'T", 'LOOK UP']} y={410} size={116} color="#FFFFFF" />
  </g>
);
export const S50: S = ({ t }) => (   // end card: the devil on a dead pine under the moon
  <g>
    <Bg id="50" top="#04060E" bot="#1A2438" />
    <Moon x={540} y={860} r={280} c="#E8EEF4" />
    <path d="M 520 1700 L 540 900 L 560 1700 Z M 540 1150 L 360 1000 M 540 1200 L 720 1080" stroke="#05080A" strokeWidth={26} fill="#05080A" strokeLinecap="round" />
    <JerseyDevilX x={600} feet={1088} s={0.5} t={t} spread={0.4} flip />
    <rect x={-300} y={1600} width={W + 600} height={600} fill="#020304" />
    <Title t={t - 4} lines={['FOLLOW FOR', 'PART 9']} y={410} size={100} color={RED} />
  </g>
);
