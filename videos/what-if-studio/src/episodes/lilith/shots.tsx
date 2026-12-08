import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import {
  W, INK, EMBER, EMBER2, BONE, BONE2, TEAL, IRON, WOOD, WOOD2, scr, clamp, lerp, ease, eout, popIn,
  Bg, Stars, Moon, Fog, Pine, Glow, Embers, Title, Tag, Candle,
} from '../baba-yaga/kit';
import words from './words.json';

// "Lilith" (Grimfolk dark legends, part 2): a native 9:16 story Short in toon silhouettes. Lilith is a black silhouette
// with a crimson rim and night wings; the angels are white silhouettes; the one accent is crimson, gold for amulets.

type S = React.FC<ShotProps>;
const CR = '#E0344E', CR2 = '#FF8A9A', GOLD = '#F2C25A', SAND = '#C89A5A', VIO = '#B89AFF';
const GY = 1180;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
/** Frames since the n-th spoken `word` started (negative before it). */
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};

// ---------------------------------------------------------------- characters
/** Night wings: feathered, behind the shoulders; open 0..1, flap phase. Origin: between the shoulders. */
const Wings: React.FC<{ open: number; t: number; s?: number; c?: string; rim?: string; flap?: number }> = ({ open, t, s = 1, c = INK, rim = CR, flap = 0 }) => {
  const f = Math.sin(t * 0.25) * 8 * flap;
  const wing = (d: number) => {
    const a = (lerp(70, -10, open) + f) * d;
    return (
      <g transform={`scale(${d} 1) rotate(${-a * d})`}>
        <path d="M 0 0 Q 120 -160 330 -230 Q 300 -150 340 -120 Q 290 -100 320 -40 Q 260 -40 280 20 Q 210 0 220 70 Q 150 30 120 110 Q 80 50 0 40 Z" fill={c} stroke={rim} strokeWidth={5} strokeLinejoin="round" />
        {[[60, -40, 300, -200], [60, -10, 310, -110], [50, 10, 270, -20], [40, 30, 200, 50]].map(([x1, y1, x2, y2], i) => <path key={i} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 - 30} ${x2} ${y2}`} stroke="#2A2230" strokeWidth={5} fill="none" />)}
      </g>
    );
  };
  return <g transform={`scale(${s})`}>{wing(-1)}{wing(1)}</g>;
};
type TP = React.ComponentProps<typeof Toon>;
/** Lilith: long hair, a dress, a crimson rim; wings and glowing eyes optional. */
const Lil: React.FC<Omit<TP, 'kind' | 'hair'> & { wings?: number; flap?: number; eyes?: number }> = ({ wings = 0, flap = 0, eyes = 0, ...p }) => {
  const s = p.s ?? 1;
  return (
    <g>
      {wings > 0 ? <g transform={`translate(${p.x} ${p.feet - 320 * s})`}><Wings open={wings} t={p.t} s={s * 1.1} flap={flap} rim={p.rim ?? CR} /></g> : null}
      <Toon kind="dress" hair="long" seed="lil" rim={CR} {...p} />
      {eyes > 0 ? <g transform={`translate(${p.x} ${p.feet - 398 * s}) scale(${s})`} style={scr}>
        {[-18, 18].map((d) => <circle key={d} cx={d + (p.flip ? -6 : 6)} cy={0} r={16} fill={CR} opacity={eyes} filter="url(#gsB6)" />)}
      </g> : null}
    </g>
  );
};
const Adam: React.FC<Omit<TP, 'kind' | 'hair'>> = (p) => <Toon kind="tunic" hair="beard" seed="adam" rim={GOLD} {...p} />;
/** An angel: a white silhouette with white wings and a halo. */
const Angel: React.FC<{ x: number; feet: number; s?: number; t: number; flip?: boolean; pose?: TP['pose']; face?: TP['face']; seed?: string; o?: number }> = ({ x, feet, s = 1, t, flip, pose = 'stand', face = 'neutral', seed = 'an', o = 1 }) => (
  <g opacity={o}>
    <g transform={`translate(${x} ${feet - 400 * s})`}><Wings open={0.7} t={t} s={s * 0.9} c="#EEF4FF" rim="#FFFFFF" flap={1} /></g>
    <ellipse cx={x} cy={feet - 560 * s} rx={60 * s} ry={14 * s} fill="none" stroke={GOLD} strokeWidth={8 * s} />
    <circle cx={x} cy={feet - 560 * s} r={90 * s} fill={GOLD} opacity={0.25} filter="url(#gsB24)" style={scr} />
    <g style={{ filter: 'invert(0.93)' }}><Toon x={x} feet={feet} t={t} s={s} flip={flip} pose={pose} face={face} kind="robe" hair="long" seed={seed} rim="#3A2A10" shadow={false} /></g>
  </g>
);

// ---------------------------------------------------------------- places and props
const Garden: React.FC<{ t: number; id: string; moon?: boolean; tint?: string }> = ({ t, id, moon = true, tint = '#3A1A40' }) => (
  <g>
    <Bg id={id} top="#07040E" bot={tint} />
    <Stars t={t} n={50} />
    {moon ? <Moon x={760} y={520} r={140} c="#F0C8CC" /> : null}
    {Array.from({ length: 9 }, (_, i) => { const x = i * 140 - 40, h = 520 + random(`gt${id}${i}`) * 300; return <g key={i}>
      <rect x={x - 12} y={GY - h} width={24} height={h} fill="#120A1A" />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={x + (k - 1) * 70} cy={GY - h + k * 40} rx={110} ry={70} fill={k === 1 ? '#1E1028' : '#160C20'} />)}
      {random(`gf${id}${i}`) > 0.5 ? <circle cx={x + 40} cy={GY - h + 60} r={16} fill={CR} /> : null}
    </g>; })}
    <Fog y={GY - 60} t={t} o={0.3} c="#D8A8C8" />
    <rect x={-300} y={GY} width={W + 600} height={1000} fill="#0A060E" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${i * 40 - 20} ${GY + 4} q 6 -40 14 -4 q 4 -30 10 2`} fill="#0A060E" />)}
  </g>
);
const Desert: React.FC<{ t: number; id: string; night?: boolean }> = ({ t, id, night }) => (
  <g>
    <Bg id={id} top={night ? '#04060E' : '#2A1A3A'} bot={night ? '#1A2440' : '#E89A5A'} />
    {night ? <Stars t={t} n={70} /> : <circle cx={720} cy={860} r={150} fill="#FFD08A" />}
    {!night ? <Glow x={720} y={860} r={420} c="#FFC070" o={0.5} /> : <Moon x={300} y={480} r={90} />}
    {/* ziggurat */}
    <g transform="translate(560 1100)" fill={night ? '#0E1222' : '#5A3020'}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-300 + i * 60} y={-90 - i * 90} width={600 - i * 120} height={92} />)}
      <rect x={-30} y={-460} width={60} height={110} />
      <path d="M -20 -10 L 20 -10 L 14 -380 L -14 -380 Z" fill={night ? '#16182A' : '#7A4428'} />
    </g>
    {[90, 980, 1060].map((x, i) => <g key={i} transform={`translate(${x} 1120)`} fill={night ? '#060810' : '#2A1410'}>
      <path d="M -6 0 Q 4 -160 -10 -320 L 6 -320 Q 20 -160 10 0 Z" />
      {[-60, -20, 20, 60, 100].map((a, k) => <path key={k} d={`M 0 -320 Q ${Math.cos((a * Math.PI) / 180) * 80} ${-360 + Math.sin(t * 0.04 + k) * 6} ${Math.cos((a * Math.PI) / 180) * 160} ${-300 + Math.abs(a) * 0.8}`} stroke={night ? '#060810' : '#2A1410'} strokeWidth={18} fill="none" strokeLinecap="round" />)}
    </g>)}
    <rect x={-300} y={1100} width={W + 600} height={1000} fill={night ? '#0A0C16' : '#3A2014'} />
    <path d="M -300 1140 Q 300 1110 1400 1150 L 1400 1180 L -300 1180 Z" fill={night ? '#1A2A4A' : '#6A90A8'} opacity={0.6} />
  </g>
);
const Scroll: React.FC<{ x: number; y: number; s?: number; open?: number; lines?: number; hl?: number; label?: string }> = ({ x, y, s = 1, open = 1, lines = 8, hl = -1, label }) => {
  const w = 760 * open;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-300} width={w} height={600} fill="#E2D2AA" stroke={INK} strokeWidth={6} />
      {Array.from({ length: lines }, (_, i) => { const lw = (w - 120) * (0.7 + 0.3 * random(`sl${i}`)); return <rect key={i} x={-w / 2 + 60} y={-240 + i * 60} width={Math.max(0, lw)} height={14} rx={7} fill={i === hl ? CR : '#8A7A5A'} opacity={i === hl ? 1 : 0.6} />; })}
      {hl >= 0 ? <rect x={-w / 2 + 40} y={-262 + hl * 60} width={w - 80} height={58} fill={CR} opacity={0.18} /> : null}
      {[-1, 1].map((d) => <g key={d}><rect x={d * w / 2 - 30} y={-330} width={60} height={660} rx={30} fill={WOOD} stroke={INK} strokeWidth={6} /><circle cx={d * w / 2} cy={-340} r={22} fill={WOOD2} stroke={INK} strokeWidth={5} /><circle cx={d * w / 2} cy={340} r={22} fill={WOOD2} stroke={INK} strokeWidth={5} /></g>)}
      {label ? <text y={260} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={46} fill="#2A1E12">{label}</text> : null}
    </g>
  );
};
/** A childbirth amulet: a gold plaque with the three angels' names. */
const Amulet: React.FC<{ x: number; y: number; s?: number; glow?: number; t: number; swing?: number }> = ({ x, y, s = 1, glow = 0, t, swing = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 0.12) * swing}) scale(${s})`}>
    <line x1={0} y1={-400} x2={0} y2={-150} stroke="#6A5A3A" strokeWidth={5} />
    {glow > 0 ? <circle cx={0} cy={0} r={260} fill={GOLD} opacity={0.35 * glow} filter="url(#gsB48)" style={scr} /> : null}
    <path d="M 0 -150 L 120 -80 L 120 80 L 0 150 L -120 80 L -120 -80 Z" fill={GOLD} stroke={INK} strokeWidth={8} />
    <path d="M 0 -120 L 96 -64 L 96 64 L 0 120 L -96 64 L -96 -64 Z" fill="none" stroke="#8A6A1A" strokeWidth={4} />
    {['SENOY', 'SANSENOY', 'SEMANGELOF'].map((n, i) => <text key={n} y={-26 + i * 34} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={n.length > 8 ? 22 : 26} fill="#4A3410">{n}</text>)}
    <circle cx={0} cy={-136} r={10} fill="#8A6A1A" />
  </g>
);
const Cradle: React.FC<{ x: number; base: number; s?: number; t: number; modern?: boolean }> = ({ x, base, s = 1, t, modern }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    {modern ? <g>
      <rect x={-240} y={-300} width={480} height={260} fill="#2A2A3A" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={-220 + i * 44} y={-290} width={12} height={240} fill="#4A4A62" />)}
      <rect x={-260} y={-320} width={520} height={30} rx={8} fill="#3A3A52" stroke={INK} strokeWidth={6} />
      {[-240, 240].map((xx) => <rect key={xx} x={xx - 14} y={-340} width={28} height={340} fill="#3A3A52" stroke={INK} strokeWidth={6} />)}
    </g> : <g transform={`rotate(${Math.sin(t * 0.07) * 3} 0 0)`}>
      <path d="M -260 -60 Q 0 30 260 -60" stroke={WOOD} strokeWidth={24} fill="none" />
      <path d="M -230 -280 L 230 -280 L 210 -80 L -210 -80 Z" fill={WOOD} stroke={INK} strokeWidth={8} />
      <path d="M -230 -280 Q -260 -380 -150 -400 L -150 -280 Z" fill={WOOD2} stroke={INK} strokeWidth={6} />
    </g>}
    <ellipse cx={0} cy={-290} rx={120} ry={40} fill="#D8D0C0" stroke={INK} strokeWidth={5} />
    <circle cx={-90} cy={-310} r={34} fill="#D8D0C0" stroke={INK} strokeWidth={5} />
    <path d="M -102 -312 q 6 -4 12 0 M -84 -312 q 6 -4 12 0" stroke={INK} strokeWidth={3} fill="none" />
  </g>
);
/** An Aramaic-style incantation bowl: spiral script around a bound figure; `up` shows the inside. */
const Bowl: React.FC<{ x: number; y: number; s?: number; t: number; inside?: boolean; glow?: number; rot?: number }> = ({ x, y, s = 1, t, inside, glow = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {inside ? <g>
      <circle r={300} fill="#C89A6A" stroke={INK} strokeWidth={10} />
      <circle r={270} fill="#D8AE7E" />
      <path d={Array.from({ length: 120 }, (_, i) => { const a = i * 0.21, r = 250 - i * 1.6; return `${i ? 'L' : 'M'} ${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join(' ')} stroke="#3A2010" strokeWidth={6} fill="none" strokeDasharray="14 6 4 6" />
      {glow > 0 ? <circle r={120} fill={CR} opacity={0.3 * glow} filter="url(#gsB24)" style={scr} /> : null}
      <g transform="scale(0.32) translate(0 200)"><Toon x={0} feet={0} t={t} pose="cross" face="angry" kind="dress" hair="long" seed="bwl" rim={CR} /></g>
      {[-1, 1].map((d) => <path key={d} d={`M ${d * 60} -40 L ${d * 20} -30 M ${d * 60} 0 L ${d * 20} 10`} stroke="#3A2010" strokeWidth={6} />)}
    </g> : <g>
      <path d="M -300 0 Q -280 200 0 210 Q 280 200 300 0 Z" fill="#C89A6A" stroke={INK} strokeWidth={10} />
      <ellipse cx={0} cy={0} rx={300} ry={50} fill="#A87A4A" stroke={INK} strokeWidth={8} />
      <path d="M -220 80 Q 0 140 220 80" stroke="#8A6030" strokeWidth={6} fill="none" />
    </g>}
  </g>
);

// ---------------------------------------------------------------- hook and who
export const S1: S = ({ t }) => (   // Lilith, wings wide, before a blood moon in the garden
  <g>
    <Garden t={t} id="1" moon={false} />
    <Moon x={540} y={700} r={300} c="#E05060" />
    <Lil x={540} feet={GY + 40} t={t} s={1.5} pose="stand" face="smug" look={[0, 0.2]} wings={0.4 + 0.6 * eout(t / 20)} flap={1} eyes={0.8} />
    <Title t={t + 8} lines={['BEFORE', 'EVE']} y={330} size={124} color={CR} kicker="THE FIRST WOMAN" />
  </g>
);
export const S2: S = ({ t }) => (   // a lone woman in the moonlit garden, her back to us, hair stirring
  <g>
    <Garden t={t} id="2" />
    <Lil x={420 + t * 0.6} feet={GY + 160} t={t} s={1.9} pose="stand" face="neutral" look={[1, -0.4]} />
    <Tag t={t - 6} text="ANOTHER WOMAN" x={540} y={420} />
  </g>
);
export const S3: S = ({ t, f }) => (   // close on her face: "no"
  <g>
    <Bg id="3" top="#0A040E" bot="#2A0E1C" />
    <Glow x={540} y={760} r={420} c={CR} o={0.25} />
    <Lil x={540} feet={2050} t={t} s={3.4} pose="cross" face={since(f, 'no') > 0 ? 'angry' : 'neutral'} look={[0, 0]} />
    <Title t={since(f, 'no') + 2} lines={['NO.']} y={360} size={170} color={CR} />
  </g>
);
export const S4: S = ({ t }) => (   // full figure reveal under a crimson moon: LILITH
  <g>
    <Bg id="4" top="#0A0410" bot="#3A0E1E" />
    <Moon x={540} y={740} r={330} c="#C83448" />
    <Fog y={1200} t={t} o={0.35} c="#FF8A9A" />
    <rect x={-300} y={1240} width={W + 600} height={800} fill="#0A040A" />
    <Lil x={540} feet={1300} t={t} s={1.6} pose="stand" face="smug" look={[0, 0.3]} wings={0.25} eyes={0.6} />
    <Title t={t - 6} lines={['LILITH']} y={330} size={150} color={CR} kicker="PART 2" />
  </g>
);
export const S5: S = ({ t }) => (   // the wings open wide in close-up, feathers drifting
  <g>
    <Bg id="5" top="#06020A" bot="#1E0A18" />
    <g transform="translate(540 980)"><Wings open={eout(t / 18)} t={t} s={1.9} flap={1} /></g>
    <Lil x={540} feet={1760} t={t} s={2.2} pose="stand" face="smug" look={[0, -0.2]} eyes={1} />
    {Array.from({ length: 10 }, (_, i) => { const k = ((t * 0.01 + i / 10) % 1); return <path key={i} d="M 0 0 q 20 -30 0 -70 q -20 40 0 70" fill={INK} stroke={CR} strokeWidth={2} transform={`translate(${random(`fx${i}`) * 1080} ${300 + k * 1200}) rotate(${k * 360 + i * 40})`} />; })}
    <Tag t={t - 8} text="THE FIRST REBEL" x={540} y={420} />
  </g>
);

// ---------------------------------------------------------------- where she comes from
export const S6: S = ({ t }) => (   // Mesopotamia at sunset: the ziggurat, palms, the river
  <g>
    <Desert t={t} id="6" />
    <Title t={t - 10} lines={['MESOPOTAMIA']} y={360} size={96} color={SAND} kicker="ANCIENT" />
  </g>
);
export const S7: S = ({ t }) => (   // a clay tablet, wedge marks pressed in one by one
  <g>
    <Bg id="7" top="#1A0E08" bot="#4A2A14" />
    <Glow x={540} y={860} r={460} c="#FFC070" o={0.25} />
    <g transform="translate(540 880) rotate(-4)">
      <rect x={-330} y={-420} width={660} height={840} rx={50} fill="#B07A4A" stroke={INK} strokeWidth={10} />
      <rect x={-300} y={-390} width={600} height={780} rx={40} fill="#C08A58" />
      {Array.from({ length: Math.min(84, Math.floor(t * 1.6)) }, (_, i) => { const r = Math.floor(i / 7), c = i % 7; return <path key={i} d={`M ${-250 + c * 80} ${-340 + r * 64} l 24 0 l -12 26 Z M ${-226 + c * 80 + (i % 3) * 10} ${-326 + r * 64} l 26 6`} fill="#6A4020" stroke="#6A4020" strokeWidth={4} />; })}
    </g>
    <Tag t={t - 6} text="THOUSANDS OF YEARS AGO" x={540} y={380} s={40} />
  </g>
);
export const S8: S = ({ t }) => (   // night over the mud-brick town: shadow demons with red eyes swirl over the roofs
  <g>
    <Desert t={t} id="8" night />
    {Array.from({ length: 5 }, (_, i) => { const a = t * 0.03 + i * 1.26, x = 540 + Math.cos(a) * 360, y = 680 + Math.sin(a * 1.3) * 180; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.cos(a) * 20})`}>
      <path d="M -90 0 Q -40 -110 0 -90 Q 40 -110 90 0 Q 60 60 0 150 Q -60 60 -90 0 Z" fill="#05060C" opacity={0.92} filter="url(#gsB3)" />
      {[-22, 22].map((d) => <ellipse key={d} cx={d} cy={-30} rx={10} ry={7} fill={CR} />)}
    </g>; })}
    <Tag t={t - 6} text="LILITU" x={540} y={400} s={60} c={CR2} />
  </g>
);
export const S9: S = ({ t }) => (   // a spirit made of wind sweeps through the palms
  <g>
    <Bg id="9" top="#030610" bot="#1A2A44" />
    <Stars t={t} n={60} />
    {Array.from({ length: 26 }, (_, i) => { const y = 300 + random(`w9${i}`) * 1000, x = ((random(`wx9${i}`) * 1500 + t * 40) % 1500) - 300; return <path key={i} d={`M ${x} ${y} q 120 -30 240 0`} stroke="#C8D8F0" strokeWidth={4} fill="none" opacity={0.35} />; })}
    {[120, 900].map((x, i) => <g key={i} transform={`translate(${x} 1200) skewX(${-10 + Math.sin(t * 0.2) * 8})`} fill="#04060C">
      <path d="M -8 0 Q 6 -240 -12 -480 L 8 -480 Q 24 -240 12 0 Z" />
      {[-70, -30, 10, 50, 90].map((a, k) => <path key={k} d={`M 0 -480 Q ${Math.cos((a * Math.PI) / 180) * 110 + 30} -520 ${Math.cos((a * Math.PI) / 180) * 220 + 60} ${-440 + Math.abs(a)}`} stroke="#04060C" strokeWidth={22} fill="none" strokeLinecap="round" />)}
    </g>)}
    <g transform={`translate(${200 + t * 9} 720)`} opacity={0.85} filter="url(#gsB6)">
      <path d="M -260 60 Q -100 -60 0 -150 Q 60 -200 90 -150 Q 70 -60 160 10 Q 40 40 -260 60 Z" fill="#B8C8E8" opacity={0.55} />
      {[-30, 10].map((d) => <circle key={d} cx={40 + d} cy={-150} r={9} fill={CR} />)}
    </g>
    <rect x={-300} y={1200} width={W + 600} height={800} fill="#05070E" />
    <Tag t={t - 6} text="WIND & NIGHT" x={540} y={420} />
  </g>
);
export const S10: S = ({ t }) => (   // a great old Bible opens on a lectern by candlelight
  <g>
    <Bg id="10" top="#0E0806" bot="#2A1A10" />
    <Candle x={170} y={1040} t={t} s={1.3} />
    <path d="M 300 1300 L 780 1300 L 700 1050 L 380 1050 Z" fill={WOOD2} stroke={INK} strokeWidth={8} />
    <g transform={`translate(540 1010) rotate(-6)`}>
      <path d="M -330 0 L -330 -420 Q -160 -450 0 -420 Q 160 -450 330 -420 L 330 0 Q 160 -30 0 0 Q -160 -30 -330 0 Z" fill="#3A1A10" stroke={INK} strokeWidth={8} />
      <g transform={`scale(${eout(t / 16)} 1)`}>
        <path d="M -310 -14 L -310 -404 Q -160 -432 -6 -404 L -6 -14 Q -160 -40 -310 -14 Z" fill="#E2D2AA" stroke={INK} strokeWidth={4} />
        <path d="M 310 -14 L 310 -404 Q 160 -432 6 -404 L 6 -14 Q 160 -40 310 -14 Z" fill="#E2D2AA" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i < 8 ? -280 : 40} y={-370 + (i % 8) * 42} width={240} height={10} fill="#8A7A5A" opacity={0.6} />)}
      </g>
    </g>
    <Tag t={t - 4} text="THE BIBLE" x={540} y={420} s={56} />
  </g>
);
export const S11: S = ({ t }) => (   // one line glows in red among the grey lines: only once
  <g>
    <Bg id="11" top="#100A06" bot="#2A1A10" />
    <rect x={60} y={260} width={960} height={1300} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={130} y={330 + i * 62} width={820 - (i % 4) * 60} height={16} rx={8} fill={i === 9 ? CR : '#8A7A5A'} opacity={i === 9 ? 1 : 0.5} />)}
    <rect x={100} y={300 + 9 * 62} width={880} height={56} fill={CR} opacity={0.18 + 0.1 * Math.sin(t * 0.3)} />
    <g transform={`translate(860 560) scale(${popIn(t - 10)})`}>
      <circle r={110} fill={CR} stroke="#000" strokeWidth={10} />
      <text y={56} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={160} fill="#FFF">1</text>
    </g>
  </g>
);
export const S12: S = ({ t }) => (   // the scroll of Isaiah unrolls
  <g>
    <Bg id="12" top="#0C0806" bot="#241608" />
    <Glow x={540} y={900} r={500} c="#FFC070" o={0.2} />
    <Scroll x={540} y={900} s={1.1} open={eout(t / 14)} lines={9} hl={4} />
    <Tag t={t - 8} text="ISAIAH 34:14" x={540} y={420} s={56} c={CR2} />
  </g>
);
export const S13: S = ({ t }) => (   // a creature of the night: an owl on a dead branch before the moon
  <g>
    <Bg id="13" top="#03040A" bot="#14182A" />
    <Moon x={560} y={760} r={340} c="#D8D0E0" />
    <path d="M -100 1120 Q 300 1080 700 1060 L 900 1000 M 500 1070 L 620 980" stroke="#06060A" strokeWidth={36} fill="none" strokeLinecap="round" />
    <g transform={`translate(560 1060) rotate(${Math.sin(t * 0.06) * 2})`}>
      <path d="M -110 0 Q -140 -200 -80 -300 Q 0 -350 80 -300 Q 140 -200 110 0 Z" fill="#06060A" stroke={VIO} strokeWidth={4} />
      <path d="M -80 -300 L -100 -360 L -40 -320 M 80 -300 L 100 -360 L 40 -320" fill="#06060A" stroke={VIO} strokeWidth={4} />
      {[-40, 40].map((d) => <g key={d}><circle cx={d} cy={-240} r={30} fill="#FFF" /><circle cx={d + Math.sin(t * 0.05) * 6} cy={-238} r={14} fill={INK} /></g>)}
      <path d="M -10 -210 L 10 -210 L 0 -186 Z" fill={GOLD} />
      {[-50, -20, 10, 40].map((d) => <path key={d} d={`M ${d} -10 l 6 20 l 6 -20`} stroke={GOLD} strokeWidth={4} fill="none" />)}
    </g>
    <Tag t={t - 8} text="A CREATURE OF THE NIGHT" x={540} y={380} s={40} />
  </g>
);
export const S14: S = ({ t }) => (   // the Middle Ages: a walled town at night, one candlelit window
  <g>
    <Bg id="14" top="#04060E" bot="#1E2A40" />
    <Moon x={820} y={460} r={90} />
    {Array.from({ length: 7 }, (_, i) => { const x = i * 170 - 40, h = 380 + (i % 3) * 140; return <g key={i}>
      <rect x={x - 80} y={1150 - h} width={160} height={h} fill="#0A0C16" />
      <path d={`M ${x - 100} ${1150 - h} L ${x} ${1150 - h - 130} L ${x + 100} ${1150 - h} Z`} fill="#0A0C16" />
      {i === 3 ? <rect x={x - 26} y={1150 - h + 80} width={52} height={70} fill={EMBER} opacity={0.9} /> : null}
    </g>; })}
    <Glow x={470} y={1150 - 520 + 120} r={200} c={EMBER} o={0.4} />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#06080E" />
    <Title t={t - 6} lines={['THE MIDDLE', 'AGES']} y={330} size={104} color={EMBER2} />
  </g>
);
export const S15: S = ({ t }) => (   // a strange locked book glowing on a table
  <g>
    <Bg id="15" top="#08040A" bot="#20101A" />
    <Candle x={860} y={1100} t={t} s={1.1} />
    <g transform={`translate(500 1000) rotate(-8) scale(${1 + t * 0.002})`}>
      <rect x={-300} y={-380} width={600} height={720} rx={20} fill="#2A0E14" stroke={INK} strokeWidth={10} />
      <rect x={-260} y={-340} width={520} height={640} rx={10} fill="none" stroke={GOLD} strokeWidth={6} />
      <circle r={90} fill="none" stroke={GOLD} strokeWidth={8} />
      <path d="M -60 -30 L 0 -90 L 60 -30 L 0 90 Z" fill="none" stroke={GOLD} strokeWidth={6} />
      <rect x={270} y={-60} width={70} height={120} rx={10} fill={GOLD} stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={0} r={200} fill={CR} opacity={0.15 + 0.08 * Math.sin(t * 0.3)} filter="url(#gsB24)" style={scr} />
    </g>
    <Tag t={t - 8} text="THE ALPHABET OF BEN SIRA" x={540} y={400} s={40} />
  </g>
);
export const S16: S = ({ t }) => (   // the book opens and two figures rise out of it like smoke
  <g>
    <Bg id="16" top="#08040A" bot="#20101A" />
    <g transform="translate(540 1200)">
      <path d="M -420 0 L -420 -60 Q -210 -110 0 -60 Q 210 -110 420 -60 L 420 0 Q 210 -40 0 0 Q -210 -40 -420 0 Z" fill="#E2D2AA" stroke={INK} strokeWidth={6} />
      <Glow x={0} y={-80} r={300} c={GOLD} o={0.5} />
    </g>
    <g opacity={clamp(t / 20)} transform={`translate(0 ${-clamp(t / 30) * 60})`}>
      <g filter="url(#gsB3)"><Adam x={400} feet={1160} t={t} s={1.1} pose="stand" face="neutral" look={[1, 0]} /></g>
      <g filter="url(#gsB3)"><Lil x={680} feet={1160} t={t} s={1.05} flip pose="stand" face="neutral" look={[-1, 0]} /></g>
    </g>
    {Array.from({ length: 12 }, (_, i) => { const k = ((t * 0.012 + i / 12) % 1); return <circle key={i} cx={540 + (random(`sm${i}`) - 0.5) * 600} cy={1150 - k * 800} r={10 + k * 30} fill="#C8B0D8" opacity={(1 - k) * 0.25} filter="url(#gsB12)" />; })}
  </g>
);

// ---------------------------------------------------------------- Eden
const Creation: React.FC<{ t: number; id: string; who: 'adam' | 'lilith'; x?: number }> = ({ t, id, who, x = 540 }) => {
  const k = ease(clamp(t / 40));
  return (
    <g>
      <Bg id={id} top="#0A0614" bot="#3A2234" />
      <path d={`M ${x - 140} -100 L ${x + 140} -100 L ${x + 300} 1200 L ${x - 300} 1200 Z`} fill="#FFF0D0" opacity={0.25} filter="url(#gsB24)" style={scr} />
      <Glow x={x} y={1100} r={360} c="#FFE0A8" o={0.5} />
      <rect x={-300} y={1200} width={W + 600} height={800} fill="#1A100C" />
      <path d={`M ${x - 360} 1210 Q ${x} ${1210 - 260 * (1 - k)} ${x + 360} 1210 Z`} fill="#5A3A22" stroke={INK} strokeWidth={6} />
      <g style={{ clipPath: `inset(${(1 - k) * 100}% 0 0 0)` }}>
        {who === 'adam' ? <Adam x={x} feet={1210} t={t} s={1.5} pose="stand" face={k > 0.95 ? 'neutral' : 'sleep'} look={[0, 0]} /> : <Lil x={x} feet={1210} t={t} s={1.45} pose="stand" face={k > 0.95 ? 'neutral' : 'sleep'} look={[0, 0]} />}
      </g>
      {Array.from({ length: 14 }, (_, i) => { const kk = ((t * 0.02 + i / 14) % 1); return <circle key={i} cx={x + (random(`cr${id}${i}`) - 0.5) * 500} cy={1200 - kk * 700} r={4} fill="#FFE0A8" opacity={1 - kk} />; })}
    </g>
  );
};
export const S17: S = ({ t }) => <g><Creation t={t} id="17" who="adam" /><Tag t={t - 8} text="FROM THE EARTH" x={540} y={400} /></g>;
export const S18: S = ({ t }) => (   // low, from the side: a second figure rises from the same earth beside him
  <g>
    <Creation t={t} id="18" who="lilith" x={660} />
    <Adam x={260} feet={1210} t={t} s={1.3} pose="stand" face="shock" look={[1, -0.2]} />
    <Tag t={t - 10} text="THE SAME EARTH" x={540} y={400} c={CR2} />
  </g>
);
export const S19: S = ({ t, f }) => (   // face to face, the same height: "equal"
  <g>
    <Garden t={t} id="19" />
    <Adam x={330} feet={GY + 120} t={t} s={1.6} pose="stand" face="neutral" look={[1, 0]} />
    <Lil x={750} feet={GY + 120} t={t} s={1.6} flip pose="talk" face="talk" look={[-1, 0]} />
    <line x1={200} y1={GY + 120 - 760} x2={880} y2={GY + 120 - 760} stroke={GOLD} strokeWidth={6} strokeDasharray="20 14" opacity={clamp(since(f, 'equal') / 8)} />
    <Title t={since(f, 'equal') + 2} lines={['EQUAL.']} y={330} size={130} color={GOLD} />
  </g>
);
export const S20: S = ({ t }) => (   // close: arms crossed, she won't kneel
  <g>
    <Bg id="20" top="#0A0410" bot="#30102A" />
    <Glow x={540} y={760} r={460} c={CR} o={0.3} />
    <Lil x={540} feet={1900} t={t} s={2.9} pose="cross" face="angry" look={[-0.5, 0]} />
    <Title t={t - 4} lines={["I WON'T."]} y={330} size={120} color={CR} />
  </g>
);
export const S21: S = ({ t }) => (   // Adam refuses, pointing, furious
  <g>
    <Garden t={t} id="21" tint="#2A1A20" />
    <Adam x={560} feet={GY + 520} t={t} s={2.6} pose="point" face="angry" look={[1, 0]} />
    <Tag t={t - 4} text="ADAM REFUSED" x={540} y={400} c={GOLD} />
  </g>
);
export const S22: S = ({ t }) => (   // she speaks the secret name: glowing glyphs pour from her into the wind
  <g>
    <Bg id="22" top="#06020C" bot="#28103A" />
    {Array.from({ length: 16 }, (_, i) => { const k = ((t * 0.02 + i / 16) % 1), a = i * 2.4; return <g key={i} transform={`translate(${560 + Math.cos(a) * k * 600} ${620 - k * 300 + Math.sin(a) * k * 300}) scale(${0.6 + k}) rotate(${a * 40})`} opacity={(1 - k) * 0.9} style={scr}>
      <path d="M -20 -20 L 20 -20 L 20 0 L -10 0 L -10 20 M 0 -30 L 0 30" stroke={GOLD} strokeWidth={6} fill="none" filter="url(#gsGlow)" />
    </g>; })}
    <Glow x={560} y={620} r={360} c={GOLD} o={0.35} />
    <Lil x={540} feet={1500} t={t} s={2.1} pose="raise" face="talk" look={[0, -1]} eyes={0.5} />
    <Tag t={t - 6} text="THE SECRET NAME" x={540} y={400} c={GOLD} />
  </g>
);
export const S23: S = ({ t }) => (   // wings burst from her back, feathers everywhere
  <g>
    <Bg id="23" top="#08020A" bot="#3A0E20" />
    {t < 8 ? <rect x={-300} y={-300} width={1700} height={2500} fill={CR} opacity={0.3 * (1 - t / 8)} /> : null}
    <Lil x={540} feet={1500} t={t} s={2.0} pose="shock" face="angry" look={[0, -0.5]} wings={backK(t)} flap={1} eyes={1} />
    {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, d = t * 22; return <path key={i} d="M 0 0 q 16 -24 0 -56 q -16 32 0 56" fill={INK} stroke={CR} strokeWidth={2} transform={`translate(${540 + Math.cos(a) * d} ${800 + Math.sin(a) * d}) rotate(${a * 57 + t * 8})`} opacity={clamp(1 - t / 50)} />; })}
    <Title t={t - 4} lines={['WINGS.']} y={330} size={120} color={CR} />
  </g>
);
const backK = (t: number) => { const k = clamp(t / 12); return k < 1 ? 1 - Math.pow(1 - k, 3) * Math.cos(k * 6) : 1; };
export const S24: S = ({ t }) => (   // low angle: she flies up out of the garden, Adam small below
  <g>
    <Garden t={t} id="24" />
    <Lil x={560 + t * 3} feet={1100 - t * 14} t={t} s={1.0} pose="raise" face="smug" look={[0.3, -0.8]} wings={1} flap={2} />
    <Adam x={300} feet={GY + 60} t={t} s={0.9} pose="shock" face="shock" look={[1, -1]} />
  </g>
);
export const S25: S = ({ t }) => (   // the Red Sea at dusk: she lands on a black rock above the waves
  <g>
    <Bg id="25" top="#1A0410" bot="#C83448" />
    <circle cx={760} cy={900} r={160} fill="#FFB0A0" />
    <Glow x={760} y={900} r={460} c="#FF7080" o={0.45} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M -100 ${1000 + i * 70} ${Array.from({ length: 12 }, (_, k) => `Q ${k * 110 - 50} ${1000 + i * 70 - 20 + Math.sin(t * 0.1 + k + i) * 10} ${k * 110} ${1000 + i * 70}`).join(' ')} L 1300 2000 L -100 2000 Z`} fill={['#7A1626', '#6A1222', '#5A0E1C', '#4A0A16', '#3A0812', '#2A060E', '#1E040A'][i]} />)}
    <path d="M 140 1300 L 220 1060 L 380 1000 L 470 1080 L 520 1300 Z" fill="#0A0406" />
    <Lil x={340} feet={1020 + Math.max(0, 40 - t * 4)} t={t} s={1.0} pose="stand" face="smug" look={[1, 0]} wings={lerp(1, 0.3, clamp(t / 30))} />
    <Title t={t - 6} lines={['THE RED SEA']} y={330} size={104} color={CR2} />
  </g>
);

// ---------------------------------------------------------------- the three angels
export const S26: S = ({ t }) => (   // three angels descend on beams of light
  <g>
    <Bg id="26" top="#0A0C1E" bot="#3A3A5A" />
    {[260, 540, 820].map((x, i) => <path key={i} d={`M ${x - 60} -100 L ${x + 60} -100 L ${x + 160} 1400 L ${x - 160} 1400 Z`} fill="#FFF4D8" opacity={0.2} filter="url(#gsB12)" style={scr} />)}
    {[260, 540, 820].map((x, i) => <Angel key={i} x={x} feet={1100 + i % 2 * 60 - Math.max(0, 300 - t * 8) * -1 - 300 + Math.min(300, t * 8)} t={t + i * 9} s={0.85} seed={`an${i}`} pose="stand" />)}
    <Tag t={t - 6} text="THREE ANGELS" x={540} y={380} c={GOLD} />
  </g>
);
const AngelClose: React.FC<{ t: number; name: string; id: string; pose?: TP['pose']; flip?: boolean }> = ({ t, name, id, pose = 'stand', flip }) => (
  <g>
    <Bg id={id} top="#0C0E22" bot="#4A4A6A" />
    <Glow x={540} y={700} r={520} c="#FFF4D8" o={0.35} />
    <Angel x={flip ? 600 : 480} feet={1800} t={t} s={2.1} seed={id} pose={pose} flip={flip} />
    <Tag t={t - 2} text={name} x={540} y={420} s={64} c={GOLD} />
  </g>
);
export const S27: S = ({ t }) => <AngelClose t={t} name="SENOY" id="27" />;
export const S28: S = ({ t }) => <AngelClose t={t} name="SANSENOY" id="28" pose="raise" flip />;
export const S29: S = ({ t }) => <AngelClose t={t} name="SEMANGELOF" id="29" pose="point" />;
export const S30: S = ({ t }) => (   // over the sea, the angels face her on the rock: "come back"
  <g>
    <Bg id="30" top="#14040C" bot="#7A1626" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-300} y={1150 + i * 90} width={1700} height={90} fill={['#5A0E1C', '#4A0A16', '#3A0812', '#2A060E', '#1E040A'][i]} />)}
    <path d="M 700 1400 L 760 1160 L 900 1120 L 980 1180 L 1040 1400 Z" fill="#0A0406" />
    <Lil x={880} feet={1140} t={t} s={1.1} flip pose="cross" face="smug" look={[-1, -0.3]} wings={0.3} />
    {[160, 360, 560].map((x, i) => <Angel key={i} x={x} feet={1000 + Math.sin(t * 0.08 + i) * 16 - i * 40} t={t + i * 7} s={0.7} seed={`a3${i}`} pose={i === 1 ? 'point' : 'stand'} />)}
    <Title t={t - 4} lines={['COME BACK.']} y={330} size={110} color="#FFF4D8" />
  </g>
);
export const S31: S = ({ t, f }) => (   // the threat: a counter runs to 100
  <g>
    <Bg id="31" top="#08020A" bot="#2A0610" />
    <Glow x={540} y={900} r={460} c={CR} o={0.3} />
    {(() => { const k = eout(clamp(since(f, 'hundred') / 26)); const n = Math.round(k * 100); return since(f, 'hundred') < 0 ? null : (
      <g transform={`translate(540 940) scale(${popIn(since(f, 'hundred'))})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={300} fill={CR} stroke="#000" strokeWidth={28} paintOrder="stroke">{n}</text>
        <text y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={64} fill={BONE} stroke="#000" strokeWidth={10} paintOrder="stroke">EVERY DAY</text>
      </g>
    ); })()}
  </g>
);
export const S32: S = ({ t }) => (   // close on Lilith: a slow smile
  <g>
    <Bg id="32" top="#0A0410" bot="#30102A" />
    <Glow x={540} y={760} r={460} c={CR} o={0.25} />
    <Lil x={540} feet={2000} t={t} s={3.2} pose="stand" face={t > 20 ? 'smug' : 'neutral'} look={[0.6, 0]} />
  </g>
);
export const S33: S = ({ t }) => (   // NO: her wings flare, the angels recoil
  <g>
    <Bg id="33" top="#1A0410" bot="#5A0E1C" />
    {t < 6 ? <rect x={-300} y={-300} width={1700} height={2500} fill="#FFF" opacity={0.6 * (1 - t / 6)} /> : null}
    <Lil x={540} feet={1450} t={t} s={1.7} pose="shock" face="angry" look={[0, 0]} wings={1} flap={1} eyes={1} />
    {[120, 960].map((x, i) => <Angel key={i} x={x + (i ? 1 : -1) * Math.min(80, t * 6)} feet={1150} t={t} s={0.6} seed={`r${i}`} pose="shock" face="shock" flip={i === 1} o={0.9} />)}
    <g transform={`translate(540 400) rotate(-6) scale(${popIn(t, 5)})`}>
      <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={220} fill={CR} stroke="#000" strokeWidth={26} paintOrder="stroke">NO!</text>
    </g>
  </g>
);

// ---------------------------------------------------------------- the deal and the amulets
export const S34: S = ({ t }) => (   // the deal: a scroll with a crimson seal
  <g>
    <Bg id="34" top="#0C0608" bot="#2A1410" />
    <Scroll x={540} y={900} s={1.05} open={eout(t / 12)} lines={7} />
    <g transform={`translate(700 1100) scale(${popIn(t - 14, 6)})`}>
      <circle r={80} fill={CR} stroke="#5A0E1C" strokeWidth={10} />
      <path d="M -30 -30 L 30 30 M 30 -30 L -30 30" stroke="#5A0E1C" strokeWidth={10} />
    </g>
    <Title t={t - 4} lines={['THE DEAL']} y={330} size={110} color={CR} />
  </g>
);
const Nursery: React.FC<{ t: number; id: string; shadow?: number; amulet?: number; modern?: boolean }> = ({ t, id, shadow = 0, amulet = 0, modern }) => (
  <g>
    <Bg id={id} top="#06060E" bot="#161A2A" />
    <rect x={560} y={300} width={420} height={560} fill="#0C1A30" stroke="#2A1E14" strokeWidth={24} />
    <circle cx={850} cy={430} r={60} fill="#D8D0E0" />
    <path d="M 770 300 V 860 M 560 580 H 980" stroke="#2A1E14" strokeWidth={14} />
    {shadow > 0 ? <g opacity={shadow} transform={`translate(${770 - shadow * 60} 560)`}>
      <g transform="scale(0.55)"><Wings open={0.9} t={t} flap={1} c="#000" rim="#000" /></g>
      <path d="M -40 -40 Q 0 -100 40 -40 L 50 160 L -50 160 Z" fill="#000" />
      {[-14, 14].map((d) => <circle key={d} cx={d} cy={-50} r={6} fill={CR} />)}
    </g> : null}
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#0A0A12" />
    <Cradle x={420} base={1300} s={1.1} t={t} modern={modern} />
    {amulet > 0 ? <Amulet x={420} y={700} s={0.7} glow={amulet} t={t} swing={4} /> : null}
  </g>
);
export const S35: S = ({ t }) => <g><Nursery t={t} id="35" shadow={clamp(t / 20)} /><Tag t={t - 8} text="AT NIGHT" x={540} y={400} /></g>;
export const S36: S = ({ t }) => (   // the amulet close: the three names engraved in gold
  <g>
    <Bg id="36" top="#0A0806" bot="#2A2010" />
    <Amulet x={540} y={880} s={2.4} glow={clamp(t / 14)} t={t} swing={2} />
    <Tag t={t - 8} text="THE AMULET" x={540} y={330} c={GOLD} />
  </g>
);
export const S37: S = ({ t }) => (   // the shadow at the window recoils from the glowing amulet; the baby sleeps
  <g>
    <Nursery t={t} id="37" shadow={1 - clamp(t / 30)} amulet={1} />
    <Tag t={t - 10} text="SAFE" x={420} y={400} c={GOLD} s={56} />
  </g>
);
export const S38: S = ({ t }) => (   // a village street at night, a charm glinting in every window
  <g>
    <Bg id="38" top="#04060C" bot="#1A1E30" />
    <Moon x={800} y={460} r={80} />
    {Array.from({ length: 5 }, (_, i) => { const x = 110 + i * 215; return <g key={i}>
      <rect x={x - 100} y={760} width={200} height={420} fill="#0E1018" />
      <path d={`M ${x - 120} 760 L ${x} 640 L ${x + 120} 760 Z`} fill="#0E1018" />
      <rect x={x - 40} y={860} width={80} height={90} fill={EMBER} opacity={0.8} />
      <path d={`M ${x} 860 L ${x} 892`} stroke="#3A2A10" strokeWidth={3} />
      <path d={`M ${x} 892 l 12 7 l 0 14 l -12 7 l -12 -7 l 0 -14 Z`} fill={GOLD} stroke={INK} strokeWidth={2} />
    </g>; })}
    <rect x={-300} y={1180} width={W + 600} height={900} fill="#06070C" />
    <Tag t={t - 6} text="THEY BELIEVED IT" x={540} y={400} />
  </g>
);
export const S39: S = ({ t }) => (   // a mother lifts an amulet over the cradle
  <g>
    <Bg id="39" top="#120A06" bot="#3A2414" />
    <Glow x={300} y={900} r={420} c={EMBER} o={0.3} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#140C08" />
    <Cradle x={640} base={1300} s={1.0} t={t} />
    <Toon x={300} feet={1300} t={t} s={1.35} pose="raise" face="worried" kind="dress" hair="bun" hat="hood" rim={EMBER2} seed="mom" look={[1, -0.6]} />
    <Amulet x={430 + Math.min(1, t / 30) * 160} y={720 - Math.min(1, t / 30) * 40} s={0.5} glow={0.6} t={t} swing={6} />
    <Tag t={t - 6} text="FOR CENTURIES" x={540} y={380} />
  </g>
);
export const S40: S = ({ t }) => (   // Babylonia at night: flat mud-brick houses
  <g>
    <Desert t={t} id="40" night />
    <Tag t={t - 4} text="BABYLONIA" x={540} y={400} s={60} c={SAND} />
  </g>
);
export const S41: S = ({ t }) => (   // 1500 YEARS AGO
  <g>
    <Bg id="41" top="#14100A" bot="#3A2A16" />
    <Glow x={540} y={860} r={420} c={SAND} o={0.3} />
    <Title t={t - 2} lines={['1,500', 'YEARS AGO']} y={720} size={140} color={SAND} />
  </g>
);
export const S42: S = ({ t }) => {   // cutaway under a house floor: a bowl lowered upside down into a pit
  const k = ease(clamp(t / 40));
  return (
    <g>
      <Bg id="42" top="#0A0C16" bot="#1A1E30" />
      <rect x={-300} y={620} width={W + 600} height={1400} fill="#5A3A22" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={random(`d42${i}`) * 1080} cy={700 + random(`e42${i}`) * 900} r={4 + random(`f42${i}`) * 8} fill="#4A2E18" />)}
      <rect x={-300} y={560} width={W + 600} height={70} fill="#8A6A44" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 150 - 40} y={480} width={140} height={80} fill="#6A4A2A" stroke={INK} strokeWidth={5} />)}
      <path d="M 300 1260 L 300 920 L 780 920 L 780 1260 Z" fill="#2A1A0C" />
      <g transform={`translate(540 ${lerp(700, 1080, k)})`}><Bowl x={0} y={0} s={0.7} t={t} rot={180} /></g>
      <Tag t={t - 6} text="UPSIDE DOWN" x={540} y={360} />
    </g>
  );
};
export const S43: S = ({ t }) => (   // top-down into the bowl: spiral spells around a bound figure
  <g>
    <Bg id="43" top="#1A120A" bot="#3A2414" />
    <Bowl x={540} y={900} s={1.5 + t * 0.003} t={t} inside glow={0.5 + 0.5 * Math.sin(t * 0.2)} rot={t * 0.6} />
    <Tag t={t - 6} text="SPELLS INSIDE" x={540} y={330} />
  </g>
);
export const S44: S = ({ t }) => {   // the bowl slams down over a wisp of shadow: trapped
  const k = clamp(t / 6);
  return (
    <g>
      <Bg id="44" top="#0C0806" bot="#2A1A10" />
      <rect x={-300} y={1200} width={W + 600} height={800} fill="#3A2414" />
      <g opacity={1 - clamp((t - 10) / 10)} filter="url(#gsB6)">{[0, 1, 2].map((i) => <path key={i} d={`M ${500 + i * 30} 1200 Q ${460 + i * 40 + Math.sin(t * 0.3 + i) * 40} 1000 ${540 + i * 20} ${820 + i * 30}`} stroke="#000" strokeWidth={50} fill="none" strokeLinecap="round" opacity={0.8} />)}</g>
      <g transform={`translate(540 ${lerp(200, 1200, k * k)})`}><Bowl x={0} y={0} s={0.9} t={t} rot={180} /></g>
      {t > 6 && t < 18 ? Array.from({ length: 10 }, (_, i) => { const a = Math.PI + (i / 9) * Math.PI, d = (t - 6) * 18; return <circle key={i} cx={540 + Math.cos(a) * d * 1.5} cy={1200 + Math.sin(a) * d * 0.5} r={10} fill="#6A4A2A" />; }) : null}
      <Title t={t - 6} lines={['TRAPPED.']} y={360} size={120} color={CR} />
    </g>
  );
};
export const S45: S = ({ t, f }) => (   // an archaeologist brushes the dirt off a bowl: 2,000+
  <g>
    <Bg id="45" top="#E8B070" bot="#F4D4A0" />
    <rect x={-300} y={1000} width={W + 600} height={1000} fill="#B07A4A" />
    <path d="M 200 1250 L 300 1020 L 880 1020 L 960 1250 Z" fill="#8A5A30" />
    <Bowl x={600} y={1180} s={0.55} t={t} />
    <g opacity={1 - clamp(t / 30)}>{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={460 + random(`ar${i}`) * 300} cy={1150 + random(`as${i}`) * 60} r={10} fill="#8A5A30" />)}</g>
    <Toon x={300} feet={1260} t={t} s={1.3} pose="hold" face="happy" kind="worker" hair="short" hat="brim" rim="#FFF0C0" seed="arc" look={[1, 0.6]} hold={<g><line x1={0} y1={0} x2={60} y2={60} stroke={WOOD} strokeWidth={10} /><rect x={50} y={56} width={30} height={30} fill="#C8B08A" /></g>} />
    {since(f, 'two') > -6 ? <g transform={`translate(540 520) scale(${popIn(since(f, 'two') + 6)})`}>
      <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={200} fill={CR} stroke="#000" strokeWidth={22} paintOrder="stroke">2,000+</text>
    </g> : null}
  </g>
);

// ---------------------------------------------------------------- the question and the ending
export const S46: S = ({ t }) => (   // the demon: red eyes, shadow horns on the wall behind her
  <g>
    <Bg id="46" top="#08020A" bot="#3A0612" />
    <g opacity={0.6} transform="translate(560 0)"><path d="M -200 1400 L -260 300 L -120 520 L 0 380 L 120 520 L 260 300 L 200 1400 Z" fill="#000" filter="url(#gsB12)" /></g>
    <Lil x={540} feet={1500} t={t} s={2.1} pose="stand" face="angry" look={[0, 0.2]} wings={0.9} eyes={1} />
    <Title t={t - 2} lines={['DEMON?']} y={330} size={130} color={CR} />
  </g>
);
export const S47: S = ({ t }) => (   // at dawn on a cliff, wings folded: the first rebel
  <g>
    <Bg id="47" top="#2A2A50" bot="#F0A070" />
    <circle cx={540} cy={1080} r={190} fill="#FFE0A8" />
    <Glow x={540} y={1080} r={520} c="#FFD090" o={0.5} />
    <path d="M -300 1200 L 300 1180 L 400 1120 L 700 1130 L 1400 1200 L 1400 2000 L -300 2000 Z" fill="#14101C" />
    <Lil x={540} feet={1130} t={t} s={1.4} pose="stand" face="neutral" look={[0, -0.3]} rim="#FFE0A8" />
    <Title t={t - 2} lines={['OR A', 'REBEL?']} y={330} size={120} color="#FFE0A8" />
  </g>
);
export const S48: S = ({ t }) => (   // an old woodcut broadsheet of a monster
  <g>
    <Bg id="48" top="#1A120A" bot="#3A2A16" />
    <g transform="translate(540 940) rotate(3)">
      <rect x={-400} y={-560} width={800} height={1100} fill="#D9C9A2" stroke={INK} strokeWidth={8} />
      <text y={-440} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={80} fill="#2A1E12">MONSTER</text>
      <g transform="translate(0 120) scale(0.9)" style={{ filter: 'grayscale(1) contrast(1.4)' }}>
        <g transform="translate(0 -420)"><Wings open={1} t={0} s={1.0} c="#2A1E12" rim="#2A1E12" /></g>
        <Toon x={0} feet={0} t={0} s={1.0} pose="shock" face="angry" kind="dress" hair="long" seed="wc" rim="#2A1E12" shadow={false} />
      </g>
      {Array.from({ length: 30 }, (_, i) => <line key={i} x1={-360} y1={-380 + i * 30} x2={-300} y2={-380 + i * 30} stroke="#2A1E12" strokeWidth={3} opacity={0.4} />)}
    </g>
  </g>
);
export const S49: S = ({ t }) => (   // she flies free over the sunrise sea, birds with her
  <g>
    <Bg id="49" top="#3A3A6A" bot="#FFB070" />
    <circle cx={540} cy={1150} r={220} fill="#FFE8B0" />
    <Glow x={540} y={1150} r={600} c="#FFD090" o={0.5} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-300} y={1200 + i * 60} width={1700} height={60} fill={['#C87A6A', '#A86A6A', '#886070', '#685068', '#4A4060', '#2E2A48'][i]} />)}
    <Lil x={420 + t * 4} feet={900 - t * 2 + Math.sin(t * 0.1) * 20} t={t} s={0.9} pose="raise" face="happy" look={[1, -0.5]} wings={1} flap={2} rim="#FFE8B0" />
    {Array.from({ length: 5 }, (_, i) => { const x = 700 + i * 70 + t * 5, y = 500 + i * 30 + Math.sin(t * 0.2 + i) * 10, fl = Math.sin(t * 0.4 + i) * 10; return <path key={i} d={`M ${x - 20} ${y - fl} Q ${x - 8} ${y - 8} ${x} ${y} Q ${x + 8} ${y - 8} ${x + 20} ${y - fl}`} stroke="#2A2030" strokeWidth={5} fill="none" />; })}
    <Tag t={t - 6} text="FREEDOM" x={540} y={400} c="#FFE8B0" s={56} />
  </g>
);
export const S50: S = ({ t }) => (   // today: a crib with a little charm hanging over it
  <g>
    <Nursery t={t} id="50" modern />
    <Amulet x={420} y={720} s={0.45} glow={0.3} t={t} swing={10} />
    <Tag t={t - 6} text="TODAY" x={540} y={400} />
  </g>
);
export const S51: S = ({ t }) => (   // the charm swings; a winged shadow slides past outside the window
  <g>
    <Bg id="51" top="#06060E" bot="#161A2A" />
    <rect x={160} y={260} width={760} height={900} fill="#0C1A30" stroke="#2A1E14" strokeWidth={30} />
    <circle cx={720} cy={460} r={90} fill="#D8D0E0" />
    <g transform={`translate(${1100 - t * 14} 700) scale(0.8)`}><Wings open={1} t={t} flap={2} c="#000" rim="#000" /><path d="M -40 -40 Q 0 -100 40 -40 L 50 160 L -50 160 Z" fill="#000" />{[-14, 14].map((d) => <circle key={d} cx={d} cy={-50} r={7} fill={CR} />)}</g>
    <path d="M 540 260 V 1160 M 160 700 H 920" stroke="#2A1E14" strokeWidth={20} />
    <Amulet x={540} y={1060} s={0.7} glow={0.8} t={t} swing={14} />
  </g>
);
export const S52: S = ({ t }) => (   // Lilith perched on a dead tree before the moon, looking at us
  <g>
    <Bg id="52" top="#04020A" bot="#2A0E24" />
    <Stars t={t} />
    <Moon x={540} y={700} r={280} c="#E8C8D0" />
    <path d="M 540 1600 L 520 1100 Q 400 1000 260 980 M 528 1180 Q 680 1080 860 1060 M 520 1100 L 500 900" stroke="#06040A" strokeWidth={40} fill="none" strokeLinecap="round" />
    <Lil x={520} feet={920} t={t} s={1.0} pose="stand" face="smug" look={[0, 0.3]} wings={0.6} eyes={0.8} />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#06040A" />
    <Title t={t - 4} lines={['FOLLOW FOR', 'PART 3']} y={330} size={100} color={CR} />
  </g>
);
export const S53: S = ({ t }) => (   // only her eyes, in the dark
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#020104" />
    {[-90, 90].map((d) => <g key={d}>
      <ellipse cx={540 + d} cy={820} rx={60} ry={t % 70 < 4 ? 4 : 46} fill="#FFF" />
      {t % 70 >= 4 ? <circle cx={540 + d} cy={826} r={24} fill={CR} /> : null}
    </g>)}
    <Glow x={540} y={820} r={260} c={CR} o={0.25} />
    <Title t={t - 2} lines={['SLEEP', 'TIGHT.']} y={330} size={110} color={CR} />
  </g>
);
