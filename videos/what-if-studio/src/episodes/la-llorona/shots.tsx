import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import { W, INK, EMBER, EMBER2, BONE, WOOD, WOOD2, scr, clamp, lerp, ease, eout, popIn, Bg, Stars, Moon, Fog, Glow, Title, Tag, Candle } from '../baba-yaga/kit';
import words from './words.json';

// "La Llorona" (Grimfolk dark legends, part 3): native 9:16 story Short in toon silhouettes. She is a white
// inverted silhouette in a veil that fades into river mist; the accent is moonlit teal, marigold orange for warmth.

type S = React.FC<ShotProps>;
const GHOST = '#DFF4FF', TEAL = '#7FD8E8', MARI = '#FF9A2A', GOLD = '#F2C25A', CR = '#E0344E', ADOBE = '#B8764A';
const GY = 1180;
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type TP = React.ComponentProps<typeof Toon>;

// ---------------------------------------------------------------- characters
/** La Llorona: a white silhouette in a hooded veil, her hem dissolving into mist, with glowing tear lines. */
const Llorona: React.FC<Omit<TP, 'kind' | 'hair' | 'hat'> & { o?: number; tears?: number; mist?: boolean }> = ({ o = 1, tears = 1, mist = true, ...p }) => {
  const s = p.s ?? 1;
  return (
    <g opacity={o}>
      <circle cx={p.x} cy={p.feet - 300 * s} r={340 * s} fill={GHOST} opacity={0.18} filter="url(#gsB48)" style={scr} />
      <g style={{ filter: 'invert(0.92) drop-shadow(0 0 14px rgba(160,230,255,0.8))', clipPath: mist ? `inset(0 0 ${0} 0)` : undefined }}>
        <Toon kind="dress" hair="long" hat="hood" seed="llo" rim="#3A1A10" shadow={false} {...p} />
      </g>
      {tears > 0 ? <g transform={`translate(${p.x} ${p.feet - 392 * s}) scale(${s})`} opacity={tears}>
        {[-18, 18].map((d) => <path key={d} d={`M ${d + (p.flip ? -6 : 6)} 14 q 4 40 -2 80`} stroke={TEAL} strokeWidth={6} fill="none" strokeLinecap="round" filter="url(#gsGlow)" />)}
      </g> : null}
      {mist ? <g filter="url(#gsB12)" opacity={0.85}>{[0, 1, 2].map((k) => <ellipse key={k} cx={p.x + (k - 1) * 70 * s + Math.sin(p.t * 0.05 + k) * 20} cy={p.feet - 30 * s} rx={170 * s} ry={50 * s} fill={GHOST} opacity={0.55} />)}</g> : null}
    </g>
  );
};
const Maria: React.FC<Omit<TP, 'kind' | 'hair'>> = (p) => <Toon kind="dress" hair="long" seed="maria" rim={MARI} {...p} />;
const Rich: React.FC<Omit<TP, 'kind' | 'hair' | 'hat'>> = (p) => <Toon kind="coat" hair="short" hat="brim" seed="rich" rim={GOLD} {...p} />;
const Kid: React.FC<{ x: number; feet: number; t: number; s?: number; girl?: boolean; flip?: boolean; pose?: TP['pose']; face?: TP['face']; look?: [number, number]; rim?: string }> = ({ girl, s = 0.6, rim = MARI, ...p }) => (
  <Toon kind={girl ? 'dress' : 'tunic'} hair={girl ? 'long' : 'short'} seed={girl ? 'kg' : 'kb'} rim={rim} s={s} {...p} />
);

// ---------------------------------------------------------------- places
/** A moonlit river: far bank, trees, reeds, water with a moon path. */
const River: React.FC<{ t: number; id: string; moon?: [number, number, number]; top?: string; bot?: string; water?: string; horizon?: number; reeds?: boolean }> = ({ t, id, moon = [760, 520, 120], top = '#030812', bot = '#163248', water = '#0A1E2E', horizon = 1040, reeds = true }) => (
  <g>
    <Bg id={id} top={top} bot={bot} />
    <Stars t={t} n={60} />
    <Moon x={moon[0]} y={moon[1]} r={moon[2]} />
    {Array.from({ length: 14 }, (_, i) => { const x = i * 90 - 40, h = 120 + random(`rt${id}${i}`) * 200; return <ellipse key={i} cx={x} cy={horizon - h / 2} rx={70} ry={h / 2 + 20} fill="#06101A" />; })}
    <rect x={-300} y={horizon} width={W + 600} height={1200} fill={water} />
    {Array.from({ length: 16 }, (_, i) => { const y = horizon + 20 + i * 26, w = 40 + i * 14; return <rect key={i} x={moon[0] - w / 2 + Math.sin(t * 0.1 + i) * 14} y={y} width={w} height={5} rx={3} fill="#C8E8F8" opacity={0.5 - i * 0.025} />; })}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -100 ${horizon + 60 + i * 70} q 300 ${-14 + Math.sin(t * 0.06 + i) * 8} 640 0 t 640 0`} stroke="#2A4A60" strokeWidth={3} fill="none" opacity={0.5} />)}
    <Fog y={horizon - 20} t={t} o={0.35} c="#A8D8E8" />
    {reeds ? Array.from({ length: 22 }, (_, i) => { const x = i * 52 - 30 + random(`rd${id}${i}`) * 20, h = 160 + random(`rh${id}${i}`) * 180, sw = Math.sin(t * 0.05 + i) * 8; return <g key={i}><path d={`M ${x} 1700 Q ${x + sw} ${1700 - h / 2} ${x + sw * 2} ${1700 - h}`} stroke="#04080C" strokeWidth={8} fill="none" />{i % 3 === 0 ? <ellipse cx={x + sw * 2} cy={1700 - h} rx={8} ry={26} fill="#04080C" /> : null}</g>; }) : null}
  </g>
);
/** A Mexican village at night: adobe houses, a church with a bell tower, a cactus, lit windows. */
const Village: React.FC<{ t: number; id: string; dusk?: boolean; base?: number }> = ({ t, id, dusk, base = 1180 }) => (
  <g>
    <Bg id={id} top={dusk ? '#2A1A40' : '#050814'} bot={dusk ? '#E8885A' : '#1A2A48'} />
    {dusk ? <circle cx={300} cy={base - 120} r={130} fill="#FFC890" /> : <><Stars t={t} n={50} /><Moon x={820} y={440} r={80} /></>}
    <g transform={`translate(700 ${base})`} fill={dusk ? '#3A1E1A' : '#0E1220'}>
      <rect x={-160} y={-360} width={320} height={360} />
      <rect x={60} y={-620} width={120} height={300} />
      <path d="M 50 -620 Q 120 -720 190 -620 Z" />
      <rect x={110} y={-780} width={20} height={120} /><rect x={80} y={-740} width={80} height={16} />
      <path d="M -60 0 L -60 -140 Q 0 -220 60 -140 L 60 0 Z" fill={dusk ? '#1A0E0C' : '#05070E'} />
      <circle cx={120} cy={-540} r={26} fill={dusk ? '#1A0E0C' : '#05070E'} />
    </g>
    {[[80, 260, 220], [330, 220, 180], [960, 240, 200]].map(([x, w, h], i) => <g key={i}>
      <rect x={x - w / 2} y={base - h} width={w} height={h} fill={dusk ? '#4A2A20' : '#121628'} />
      <rect x={x - w / 2 - 10} y={base - h - 16} width={w + 20} height={20} fill={dusk ? '#3A2018' : '#0C1020'} />
      {Array.from({ length: 4 }, (_, k) => <rect key={k} x={x - w / 2 + 10 + k * (w / 4)} y={base - h + 4} width={14} height={14} fill={dusk ? '#2A1610' : '#080A14'} />)}
      <rect x={x - 26} y={base - h + 60} width={52} height={60} fill={EMBER} opacity={0.85} />
      <Glow x={x} y={base - h + 90} r={110} c={EMBER} o={0.3} />
    </g>)}
    <g transform={`translate(520 ${base})`} fill={dusk ? '#2A1410' : '#060810'}>
      <rect x={-20} y={-260} width={40} height={260} rx={20} />
      <rect x={-80} y={-200} width={30} height={110} rx={15} /><rect x={-80} y={-110} width={70} height={30} rx={15} />
      <rect x={50} y={-230} width={30} height={110} rx={15} /><rect x={10} y={-140} width={70} height={30} rx={15} />
    </g>
    <rect x={-300} y={base} width={W + 600} height={900} fill={dusk ? '#2A1410' : '#080A12'} />
  </g>
);
/** A stepped Aztec pyramid with twin shrines on top. */
const Temple: React.FC<{ x?: number; base?: number; s?: number; c?: string; fire?: number; t: number }> = ({ x = 540, base = 1180, s = 1, c = '#2E2438', fire = 0, t }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`} fill={c}>
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-380 + i * 50} y={-80 - i * 80} width={760 - i * 100} height={82} />)}
    <path d="M -70 0 L -50 -400 L 50 -400 L 70 0 Z" fill="#2A1E2A" />
    {[-110, 110].map((d) => <g key={d}>
      <rect x={d - 70} y={-560} width={140} height={160} />
      <path d={`M ${d - 80} -560 L ${d} -620 L ${d + 80} -560 Z`} />
      {fire > 0 ? <g style={scr}><ellipse cx={d} cy={-480} rx={34} ry={50 + Math.sin(t * 0.5 + d) * 8} fill={EMBER} opacity={fire} /><Glow x={d} y={-480} r={160} c={EMBER} o={0.4 * fire} /></g> : null}
    </g>)}
  </g>
);
/** A codex page: cream amate paper with painted glyphs; `n` glyphs drawn so far. */
const Codex: React.FC<{ x: number; y: number; s?: number; n?: number; weep?: boolean; rot?: number }> = ({ x, y, s = 1, n = 12, weep, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-380} y={-480} width={760} height={960} fill="#E8D8B0" stroke={INK} strokeWidth={8} />
    <rect x={-350} y={-450} width={700} height={900} fill="none" stroke={CR} strokeWidth={5} />
    {Array.from({ length: Math.min(n, 12) }, (_, i) => { const cx = -230 + (i % 3) * 230, cy = -330 + Math.floor(i / 3) * 220; return <g key={i} transform={`translate(${cx} ${cy})`}>
      <rect x={-70} y={-70} width={140} height={140} rx={20} fill={['#D84A3A', '#3A8AB0', '#E8A83A', '#4A9A5A'][i % 4]} opacity={0.75} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-10} r={30} fill="#E8D8B0" stroke={INK} strokeWidth={5} /><circle cx={8} cy={-14} r={6} fill={INK} />
      <path d="M -40 40 L 40 40 M -30 52 L 30 52" stroke={INK} strokeWidth={5} />
    </g>; })}
    {weep ? <g transform="translate(0 280)">
      <rect x={-300} y={-110} width={600} height={240} fill="#F4E8C8" stroke={CR} strokeWidth={6} />
      <g transform="scale(0.5) translate(-80 220)"><Toon x={0} feet={0} t={0} pose="cover" face="sad" kind="dress" hair="long" seed="cdx" rim={CR} shadow={false} /></g>
      {[0, 1, 2].map((k) => <path key={k} d={`M ${60 + k * 70} -60 q 10 30 0 60`} stroke="#3A8AB0" strokeWidth={8} fill="none" />)}
    </g> : null}
  </g>
);
const Bedroom: React.FC<{ t: number; id: string; far?: number; near?: number }> = ({ t, id, far = 0, near = 0 }) => (
  <g>
    <Bg id={id} top="#060A14" bot="#101A2A" />
    <rect x={480} y={300} width={460} height={560} fill="#0C1E30" stroke="#2A1E14" strokeWidth={26} />
    <Moon x={800} y={420} r={60} />
    <rect x={480} y={700} width={460} height={160} fill="#0A1622" />
    {far > 0 ? <g transform="translate(640 760) scale(0.16)" opacity={far}><Llorona x={0} feet={0} t={t} s={1} tears={0} /></g> : null}
    <path d="M 710 300 V 860 M 480 580 H 940" stroke="#2A1E14" strokeWidth={14} />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#0A0E16" />
    <rect x={40} y={1040} width={620} height={200} rx={20} fill="#2A3A5A" stroke={INK} strokeWidth={8} />
    <rect x={40} y={1000} width={150} height={240} rx={20} fill={WOOD} stroke={INK} strokeWidth={8} />
    <rect x={60} y={1010} width={140} height={60} rx={24} fill="#D8D0C0" stroke={INK} strokeWidth={5} />
    <path d="M 200 1040 Q 420 990 660 1050 L 660 1240 L 200 1240 Z" fill="#4A5A8A" stroke={INK} strokeWidth={6} />
    <Kid x={170} feet={1110} t={t} s={0.42} pose="cover" face="scared" look={[1, 0]} rim={TEAL} />
    {near > 0 ? <Llorona x={860} feet={1560} t={t} s={1.6} flip o={near} pose="hold" face="sad" look={[-1, 0.4]} /> : null}
  </g>
);
const Waves: React.FC<{ x: number; y: number; amp: number; t: number; c?: string }> = ({ x, y, amp, t, c = TEAL }) => (
  <g transform={`translate(${x} ${y})`} style={scr}>
    {[0, 1, 2, 3].map((k) => { const r = 60 + ((t * 3 + k * 40) % 160); return <path key={k} d={`M ${r * 0.7} ${-r} A ${r} ${r} 0 0 1 ${r * 0.7} ${r}`} stroke={c} strokeWidth={6 * amp + 2} fill="none" opacity={(1 - (r - 60) / 160) * amp} />; })}
  </g>
);

// ---------------------------------------------------------------- hook
export const S1: S = ({ t }) => (   // she stands in the river mist under the moon, title on frame 0
  <g>
    <River t={t} id="1" moon={[540, 640, 220]} />
    <Llorona x={540} feet={1240} t={t} s={1.35} pose="hold" face="sad" look={[0, 0.2]} />
    <Title t={t + 8} lines={['DON\'T LOOK', 'FOR HER']} y={330} size={110} color={GHOST} kicker="IF YOU HEAR CRYING" />
  </g>
);
export const S2: S = ({ t }) => (   // through the reeds: a tiny white figure far across the water
  <g>
    <River t={t} id="2" moon={[260, 460, 80]} horizon={980} />
    <g transform={`translate(${720 + Math.sin(t * 0.04) * 10} 990) scale(0.22)`}><Llorona x={0} feet={0} t={t} s={1} tears={0} /></g>
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 140 - 40} 2000 Q ${i * 140} 1200 ${i * 140 + 30 + Math.sin(t * 0.06 + i) * 14} ${500 + (i % 3) * 120}`} stroke="#020406" strokeWidth={14} fill="none" filter="url(#gsB3)" />)}
    <Tag t={t - 4} text="DON'T GO LOOKING" x={540} y={420} />
  </g>
);
export const S3: S = ({ t }) => (   // a kid on the bank, and right behind him, her
  <g>
    <River t={t} id="3" moon={[820, 480, 90]} reeds={false} />
    <Llorona x={360} feet={1400} t={t} s={1.6} pose="hold" face="sad" look={[1, 0.6]} o={clamp(t / 14)} />
    <Kid x={680} feet={1300} t={t} s={1.0} pose="stand" face="worried" look={[1, 0]} rim={TEAL} />
    <Title t={t - 4} lines={['SHE\'S LOOKING', 'FOR YOU']} y={330} size={96} color={GHOST} />
  </g>
);
export const S4: S = ({ t }) => (   // name reveal over a huge moon
  <g>
    <Bg id="4" top="#020610" bot="#0E2A3E" />
    <Moon x={540} y={760} r={340} c="#D8F0F8" />
    <Fog y={1150} t={t} o={0.45} c="#C8F0FF" />
    <rect x={-300} y={1240} width={W + 600} height={800} fill="#050A10" />
    <Llorona x={540} feet={1290} t={t} s={1.5} pose="stand" face="sad" look={[0, 0.3]} />
    <Title t={t - 6} lines={['LA LLORONA']} y={330} size={130} color={GHOST} kicker="PART 3" />
  </g>
);
export const S5: S = ({ t }) => (   // close on the veiled face, tears glowing
  <g>
    <Bg id="5" top="#030810" bot="#0E2030" />
    <Glow x={540} y={820} r={480} c={TEAL} o={0.25} />
    <Llorona x={540} feet={2050} t={t} s={3.3} pose="stand" face="sad" look={[0, 0.3]} mist={false} />
    <Tag t={t - 6} text="THE WEEPING WOMAN" x={540} y={400} s={54} c={TEAL} />
  </g>
);

// ---------------------------------------------------------------- roots
export const S6: S = ({ t }) => <g><Village t={t} id="6" /><Title t={t - 6} lines={['MEXICO']} y={340} size={130} color={MARI} /></g>;
export const S7: S = ({ t }) => (   // a carved sun stone turning slowly
  <g>
    <Bg id="7" top="#140C08" bot="#3A2414" />
    <Glow x={540} y={880} r={480} c={GOLD} o={0.25} />
    <g transform={`translate(540 880) rotate(${t * 0.4})`}>
      <circle r={400} fill="#6A5A48" stroke={INK} strokeWidth={10} />
      {[340, 270, 190].map((r, i) => <circle key={i} r={r} fill="none" stroke="#3A3028" strokeWidth={10} />)}
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-14} y={-340} width={28} height={60} fill="#4A3E32" transform={`rotate(${i * 18})`} />)}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d="M -30 -190 L 0 -260 L 30 -190 Z" fill="#4A3E32" transform={`rotate(${i * 45 + 22})`} />)}
    </g>
    <g transform="translate(540 880)"><circle r={110} fill="#7A6A56" stroke={INK} strokeWidth={8} /><circle cx={-34} cy={-20} r={14} fill={INK} /><circle cx={34} cy={-20} r={14} fill={INK} /><path d="M -40 40 L 40 40 L 0 70 Z" fill={CR} /></g>
    <Tag t={t - 4} text="OLDER THAN YOU THINK" x={540} y={380} />
  </g>
);
export const S8: S = ({ t }) => (   // 1500s: a Spanish galleon on a dark sea
  <g>
    <Bg id="8" top="#0A0E1C" bot="#3A4A6A" />
    <Moon x={300} y={520} r={90} />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-300} y={1150 + i * 80} width={1700} height={80} fill={['#1A2A40', '#142236', '#0E1A2C', '#0A1422', '#060E18'][i]} />)}
    <g transform={`translate(${600 - t * 1.2} ${1150 + Math.sin(t * 0.1) * 8}) rotate(${Math.sin(t * 0.08) * 2})`} fill="#06080E">
      <path d="M -300 -40 L 320 -40 L 260 60 L -240 60 Z" />
      <path d="M 200 -40 L 240 -140 L 330 -140 L 320 -40 Z" />
      {[-140, 40, 200].map((x, i) => <g key={i}><rect x={x - 6} y={-460 + i * 60} width={12} height={420 - i * 60} />
        {[0, 1].map((k) => <path key={k} d={`M ${x - 110 + k * 20} ${-420 + i * 60 + k * 150} Q ${x} ${-380 + i * 60 + k * 150} ${x + 110 - k * 20} ${-420 + i * 60 + k * 150} L ${x + 100 - k * 20} ${-300 + i * 60 + k * 150} Q ${x} ${-270 + i * 60 + k * 150} ${x - 100 + k * 20} ${-300 + i * 60 + k * 150} Z`} fill="#C8B898" stroke="#06080E" strokeWidth={5} />)}
        <path d={`M ${x - 18} ${-320 + i * 60} L ${x + 18} ${-320 + i * 60} M ${x} ${-338 + i * 60} L ${x} ${-302 + i * 60}`} stroke={CR} strokeWidth={8} />
      </g>)}
    </g>
    <Title t={t - 4} lines={['THE 1500s']} y={340} size={120} color={BONE} />
  </g>
);
export const S9: S = ({ t }) => (   // the friar writes by candlelight
  <g>
    <Bg id="9" top="#0C0806" bot="#2A1A10" />
    <Glow x={760} y={940} r={420} c={EMBER} o={0.35} />
    <rect x={-300} y={1130} width={W + 600} height={900} fill="#120C08" />
    <rect x={240} y={1020} width={760} height={50} fill={WOOD} stroke={INK} strokeWidth={8} />
    <rect x={300} y={1070} width={30} height={200} fill={WOOD2} /><rect x={900} y={1070} width={30} height={200} fill={WOOD2} />
    <Candle x={860} y={1020} t={t} s={1.0} />
    <rect x={480} y={990} width={260} height={30} fill="#E8D8B0" stroke={INK} strokeWidth={4} />
    <Toon x={300} feet={1280} t={t} s={1.35} pose="hold" face="neutral" kind="robe" hair="bald" hat="hood" seed="fr" rim={EMBER2} look={[1, 0.6]} hold={<path d={`M 0 0 L ${40 + Math.sin(t * 0.6) * 10} -60`} stroke="#F0E8D8" strokeWidth={6} />} />
    <Tag t={t - 6} text="BERNARDINO DE SAHAGÚN" x={540} y={400} s={46} />
  </g>
);
export const S10: S = ({ t }) => (   // the codex fills up with painted omens
  <g>
    <Bg id="10" top="#140E08" bot="#3A2414" />
    <Codex x={540} y={920} s={0.95} n={Math.floor(t / 4) + 1} rot={-3} />
    <Tag t={t - 4} text="THE OMENS" x={540} y={330} c={CR} s={54} />
  </g>
);
export const S11: S = ({ t }) => (   // the great temple under a comet
  <g>
    <Bg id="11" top="#04040E" bot="#2A1A38" />
    <Stars t={t} n={60} />
    <g transform={`translate(${780 - t * 2} ${380 + t})`} style={scr}><path d="M 0 0 L 420 -160" stroke="#FFE8C8" strokeWidth={30} opacity={0.3} filter="url(#gsB12)" /><path d="M 0 0 L 360 -130" stroke="#FFF" strokeWidth={6} opacity={0.6} /><circle r={18} fill="#FFF" /><Glow x={0} y={0} r={80} c="#FFE8C8" o={0.6} /></g>
    <Temple t={t} fire={1} />
    <rect x={-300} y={1180} width={W + 600} height={800} fill="#0A0810" />
    <path d="M -300 1200 L 1400 1200 L 1400 1260 L -300 1260 Z" fill="#1A2A4A" opacity={0.7} />
    <Tag t={t - 6} text="BEFORE THE CONQUEST" x={540} y={400} c={EMBER2} />
  </g>
);
export const S12: S = ({ t }) => (   // Tenochtitlan's causeway at night: a white figure drifts along it
  <g>
    <Bg id="12" top="#030612" bot="#14203A" />
    <Stars t={t} n={40} />
    <Temple x={760} base={900} s={0.5} t={t} c="#1E2236" fire={0.8} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 200 - 60} y={820 - (i % 2) * 30} width={150} height={100 + (i % 2) * 30} fill="#0C1020" />)}
    <rect x={-300} y={920} width={W + 600} height={1100} fill="#0A1A2C" />
    <path d="M 340 920 L 740 920 L 1100 1800 L -20 1800 Z" fill="#1A1A24" />
    <Llorona x={540 + Math.sin(t * 0.03) * 30} feet={1300 - t * 1.2} t={t} s={0.8 - t * 0.002} pose="cover" face="sad" look={[0, 0.3]} />
  </g>
);
export const S13: S = ({ t }) => (   // the codex page that shows her: a weeping woman painted in the margin
  <g>
    <Bg id="13" top="#140E08" bot="#3A2414" />
    <Codex x={540} y={860 + t * 0.6} s={1.15} n={12} weep rot={2} />
    <Tag t={t - 6} text="WEEPING AT NIGHT" x={540} y={330} c={TEAL} />
  </g>
);
export const S14: S = ({ t }) => (   // her mouth open in the dark; the omen's words
  <g>
    <Bg id="14" top="#020408" bot="#0E1A28" />
    <Llorona x={540} feet={1980} t={t} s={3.0} pose="stand" face="sad" look={[0, -0.3]} mist={false} />
    <Title t={t - 2} lines={['"MY CHILDREN,', 'WE MUST GO', 'FAR AWAY."']} y={300} size={74} color={GHOST} />
  </g>
);
export const S15: S = ({ t }) => (   // the goddess Cihuacoatl before temple fire: feather crown, skull-white face
  <g>
    <Bg id="15" top="#0A0404" bot="#4A140C" />
    <Glow x={540} y={900} r={520} c={EMBER} o={0.4} />
    {Array.from({ length: 9 }, (_, i) => { const a = -80 + i * 20; return <path key={i} d="M 0 0 Q -30 -200 0 -380 Q 30 -200 0 0" fill={['#2A8A6A', '#3AA07A', '#E8A83A'][i % 3]} stroke={INK} strokeWidth={5} transform={`translate(540 ${560}) rotate(${a})`} />; })}
    <g style={{ filter: 'invert(0.9)' }}><Toon x={540} feet={1700} t={t} s={2.4} pose="raise" face="sad" kind="robe" hair="long" seed="cih" rim="#1A6A7A" shadow={false} look={[0, -0.4]} /></g>
    <Tag t={t - 4} text="CIHUACOATL" x={540} y={330} s={60} c={MARI} />
  </g>
);
export const S16: S = ({ t }) => (   // her tears fall on the lake city below
  <g>
    <Bg id="16" top="#06040E" bot="#2A1A3A" />
    <Moon x={540} y={420} r={140} c="#E8D8F0" />
    {Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.02 + i / 6) % 1); return <path key={i} d="M 0 -24 Q 14 0 0 14 Q -14 0 0 -24 Z" fill={TEAL} transform={`translate(${380 + i * 64} ${560 + k * 600})`} opacity={1 - k} filter="url(#gsGlow)" />; })}
    <rect x={-300} y={1160} width={W + 600} height={900} fill="#0A1628" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 140} y={1080 + (i % 3) * 20} width={110} height={100 - (i % 3) * 20} fill="#0A0C18" />)}
    <Temple x={540} base={1180} s={0.4} t={t} c="#0A0C18" fire={1} />
    {[0, 1, 2].map((k) => { const r = 40 + ((t * 2 + k * 60) % 180); return <ellipse key={k} cx={540} cy={1260} rx={r * 2} ry={r * 0.4} fill="none" stroke={TEAL} strokeWidth={3} opacity={1 - r / 220} />; })}
    <Tag t={t - 6} text="FOR HER PEOPLE" x={540} y={680} />
  </g>
);

// ---------------------------------------------------------------- Maria's story
export const S17: S = ({ t }) => (   // a candle snuffs out: darker
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#050302" />
    {t < 14 ? <><Glow x={540} y={880} r={420} c={EMBER} o={0.4 * (1 - t / 14)} /><Candle x={540} y={1200} t={t} s={2.0} /></> : <g><rect x={505} y={1000} width={70} height={200} fill="#D8D0C0" opacity={0.25} /><path d={`M 540 ${990 - (t - 14) * 4} q 20 -40 0 -80 q -20 -40 0 -80`} stroke="#888" strokeWidth={6} fill="none" opacity={clamp(1 - (t - 14) / 40)} /></g>}
    <Title t={t - 18} lines={['DARKER.']} y={380} size={130} color={CR} />
  </g>
);
export const S18: S = ({ t }) => (   // Maria in the sunny plaza, a flower in her hair
  <g>
    <Village t={t} id="18" dusk />
    <Glow x={300} y={1060} r={500} c="#FFC890" o={0.35} />
    <Maria x={420} feet={1380} t={t} s={1.6} pose="wave" face="happy" look={[1, 0]} />
    <g transform="translate(470 680)"><circle r={26} fill={MARI} stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k * 1.26) * 22} cy={Math.sin(k * 1.26) * 22} r={14} fill={MARI} stroke={INK} strokeWidth={3} />)}</g>
    <Tag t={t - 6} text="MARIA" x={540} y={400} c={MARI} s={60} />
  </g>
);
export const S19: S = ({ t }) => (   // the wedding under the church arch, petals falling
  <g>
    <Bg id="19" top="#3A2A40" bot="#E8B07A" />
    <path d="M 120 1300 L 120 700 Q 540 300 960 700 L 960 1300 Z" fill="none" stroke="#5A3020" strokeWidth={60} />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#4A2A1A" />
    <Maria x={420} feet={1320} t={t} s={1.35} pose="stand" face="happy" look={[1, -0.2]} />
    <Rich x={680} feet={1320} t={t} s={1.45} flip pose="stand" face="smug" look={[-1, 0]} />
    {Array.from({ length: 16 }, (_, i) => { const k = ((t * 0.015 + i / 16) % 1); return <circle key={i} cx={100 + random(`p19${i}`) * 900 + Math.sin(t * 0.1 + i) * 30} cy={300 + k * 1000} r={10} fill={i % 2 ? MARI : '#FFE0E8'} />; })}
    <Tag t={t - 6} text="A RICH MAN" x={540} y={400} c={GOLD} />
  </g>
);
export const S20: S = ({ t }) => (   // the family portrait: two children
  <g>
    <Bg id="20" top="#2A1A10" bot="#5A3A20" />
    <rect x={130} y={420} width={820} height={1000} fill="#E8C890" stroke={WOOD2} strokeWidth={50} />
    <rect x={180} y={470} width={720} height={900} fill="#C89A60" />
    <g transform="translate(0 40)">
      <Rich x={680} feet={1340} t={t} s={1.05} pose="stand" face="neutral" look={[0, 0]} />
      <Maria x={400} feet={1340} t={t} s={1.0} pose="stand" face="happy" look={[0, 0]} />
      <Kid x={300} feet={1340} t={t} girl s={0.55} />
      <Kid x={540} feet={1340} t={t} s={0.6} face="happy" />
    </g>
    <Tag t={t - 4} text="TWO CHILDREN" x={540} y={330} c={MARI} />
  </g>
);
export const S21: S = ({ t }) => (   // he walks away down the road; Maria and the kids at the door
  <g>
    <Village t={t} id="21" dusk base={1150} />
    <Rich x={760 + t * 3} feet={1240 - t * 0.6} t={t} s={1.0} pose="stand" face="smug" look={[1, 0]} />
    <Maria x={260} feet={1340} t={t} s={1.4} pose="cover" face="sad" look={[1, 0]} />
    <Kid x={420} feet={1340} t={t} s={0.6} face="sad" look={[1, -0.3]} />
    <Kid x={110} feet={1340} t={t} girl s={0.55} face="sad" look={[1, -0.3]} />
    <Tag t={t - 4} text="HE LEFT HER" x={540} y={400} c={CR} />
  </g>
);
export const S22: S = ({ t }) => (   // a hacienda ball: he dances with a lady in a gown
  <g>
    <Bg id="22" top="#1A1008" bot="#4A2E14" />
    {[200, 540, 880].map((x, i) => <g key={i}><Glow x={x} y={420} r={160} c={GOLD} o={0.5} /><circle cx={x} cy={420} r={30} fill="#FFE8A8" /></g>)}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${60 + i * 290} 1300 L ${60 + i * 290} 640 Q ${200 + i * 290} 520 ${340 + i * 290} 640 L ${340 + i * 290} 1300`} fill="none" stroke="#2A1A0C" strokeWidth={30} />)}
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#2A1A0C" />
    <g transform={`rotate(${Math.sin(t * 0.08) * 3} 540 1300)`}>
      <Rich x={460} feet={1300} t={t} s={1.4} pose="hold" face="happy" look={[1, 0]} />
      <Toon x={640} feet={1300} t={t} s={1.35} flip pose="hold" face="smug" kind="dress" hair="bun" hat="crown" seed="lady" rim={GOLD} look={[-1, 0]} />
    </g>
    <Tag t={t - 4} text="HIS OWN CLASS" x={540} y={400} c={GOLD} />
  </g>
);
export const S23: S = ({ t }) => (   // rage: Maria in red light
  <g>
    <Bg id="23" top="#1A0204" bot="#5A0A10" />
    {t < 6 ? <rect x={-300} y={-300} width={1700} height={2500} fill={CR} opacity={0.5 * (1 - t / 6)} /> : null}
    <Glow x={540} y={760} r={520} c={CR} o={0.4} />
    <Maria x={540} feet={1980} t={t} s={3.0} pose="stand" face="angry" look={[0, 0]} rim={CR} />
    <Title t={t - 4} lines={['RAGE.']} y={340} size={150} color={CR} />
  </g>
);
export const S24: S = ({ t }) => (   // from behind: she leads the two small figures down to the river (no more is shown)
  <g>
    <River t={t} id="24" moon={[540, 560, 150]} reeds={false} />
    <g transform={`translate(0 ${-t * 0.8})`}>
      <Maria x={540} feet={1500} t={t} s={1.1} pose="hold" face="neutral" look={[0, -1]} rim="#C8E8F8" />
      <Kid x={400} feet={1500} t={t} s={0.55} look={[0, -1]} rim="#C8E8F8" />
      <Kid x={680} feet={1500} t={t} girl s={0.5} look={[0, -1]} rim="#C8E8F8" />
    </g>
    <rect x={-300} y={1500} width={W + 600} height={600} fill="#04080C" opacity={0.7} />
  </g>
);
export const S25: S = ({ t }) => (   // she walks back along the bank, alone
  <g>
    <River t={t} id="25" moon={[200, 480, 90]} />
    <Maria x={300 + t * 2} feet={1220} t={t} s={0.9} pose="stand" face="neutral" look={[1, 0]} rim="#C8E8F8" />
    <Tag t={t - 8} text="ALONE" x={540} y={400} s={64} c={GHOST} />
  </g>
);
export const S26: S = ({ t }) => (   // close: she understands
  <g>
    <Bg id="26" top="#040810" bot="#14243A" />
    <Glow x={540} y={760} r={480} c={TEAL} o={0.2} />
    <Maria x={540} feet={1950} t={t} s={2.9} pose={t > 18 ? 'cover' : 'stand'} face={t > 18 ? 'shock' : 'neutral'} look={[0, 0]} rim={TEAL} />
  </g>
);
export const S27: S = ({ t }) => (   // waist-deep with a lantern, searching the black water
  <g>
    <Bg id="27" top="#020408" bot="#0C1A28" />
    <Stars t={t} n={30} />
    <Glow x={600} y={980} r={360} c={EMBER} o={0.45} />
    <Maria x={540} feet={1400} t={t} s={1.5} pose="hold" face="scared" look={[1, 0.8]} rim={EMBER2} hold={<g><line x1={0} y1={0} x2={0} y2={40} stroke="#333" strokeWidth={4} /><rect x={-24} y={40} width={48} height={60} rx={8} fill={EMBER} stroke={INK} strokeWidth={4} /></g>} />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#06121E" opacity={0.92} />
    {[0, 1, 2].map((k) => { const r = 40 + ((t * 2 + k * 50) % 150); return <ellipse key={k} cx={540} cy={1160} rx={r * 2} ry={r * 0.3} fill="none" stroke={EMBER2} strokeWidth={3} opacity={1 - r / 190} />; })}
    <Tag t={t - 6} text="ALL NIGHT" x={540} y={400} c={EMBER2} />
  </g>
);
export const S28: S = ({ t }) => (   // dawn on the empty river: only her shawl drifting
  <g>
    <Bg id="28" top="#3A3A5A" bot="#F0B080" />
    <circle cx={540} cy={1120} r={170} fill="#FFE0B0" />
    <Glow x={540} y={1120} r={480} c="#FFD0A0" o={0.45} />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#5A5A70" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={340 + Math.sin(t * 0.1 + i) * 20} y={1170 + i * 40} width={400 - i * 50} height={6} fill="#FFE0B0" opacity={0.5} />)}
    <g transform={`translate(${380 + t * 2} 1400) rotate(${Math.sin(t * 0.1) * 6})`}><path d="M -120 0 Q -60 -40 0 -10 Q 60 -40 120 0 Q 60 30 0 10 Q -60 30 -120 0 Z" fill={GHOST} stroke="#8AA0B0" strokeWidth={4} /></g>
    <Tag t={t - 6} text="AT DAWN" x={540} y={400} c="#FFE0B0" />
  </g>
);
export const S29: S = ({ t }) => (   // the gates of the afterlife in the clouds; she is small before them
  <g>
    <Bg id="29" top="#E8E8FF" bot="#8A8AB0" />
    <Glow x={540} y={760} r={520} c="#FFFFFF" o={0.6} />
    {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={i * 140 - 40} cy={1220 + (i % 2) * 30} rx={180} ry={70} fill="#F4F4FF" />)}
    <g transform="translate(540 1200)">
      {[-1, 1].map((d) => <rect key={d} x={d > 0 ? 210 : -290} y={-820} width={80} height={820} fill="#C8C0A0" stroke="#6A6050" strokeWidth={8} />)}
      {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) translate(${-10 - clamp(1 - t / 20) * 0} 0)`}>{Array.from({ length: 5 }, (_, k) => <rect key={k} x={20 + k * 40} y={-700} width={12} height={700} fill={GOLD} stroke="#8A6A1A" strokeWidth={3} />)}<path d="M 0 -700 Q 110 -800 210 -700" stroke={GOLD} strokeWidth={14} fill="none" /></g>)}
    </g>
    <Maria x={540} feet={1290} t={t} s={0.55} pose="raise" face="sad" look={[0, -1]} rim={TEAL} />
    <Title t={t - 4} lines={['THE AFTERLIFE']} y={300} size={96} color="#4A3A6A" />
  </g>
);
export const S30: S = ({ t }) => (   // NOT UNTIL YOU FIND YOUR CHILDREN: gate slams, she falls back
  <g>
    <Bg id="30" top="#C8C8E8" bot="#5A5A80" />
    <g transform="translate(540 1400)">
      {Array.from({ length: 11 }, (_, k) => <rect key={k} x={-250 + k * 48} y={-1100} width={16} height={1100} fill={GOLD} stroke="#8A6A1A" strokeWidth={3} />)}
      <rect x={-260} y={-620} width={520} height={20} fill={GOLD} />
    </g>
    <Maria x={540} feet={1700} t={t} s={1.6} pose="shock" face="sad" look={[0, -0.6]} rim={TEAL} />
    <Title t={t - 2} lines={['"NOT UNTIL', 'YOU FIND YOUR', 'CHILDREN."']} y={300} size={80} color="#3A2A5A" />
  </g>
);

// ---------------------------------------------------------------- the ghost now
export const S31: S = ({ t }) => (   // she walks the river forever, mist trailing
  <g>
    <River t={t} id="31" moon={[860, 460, 100]} />
    <Llorona x={200 + t * 3} feet={1250} t={t} s={1.0} pose="cover" face="sad" look={[1, 0.2]} />
    <Tag t={t - 6} text="SHE WALKS THE RIVERS" x={540} y={400} c={GHOST} s={46} />
  </g>
);
export const S32: S = ({ t }) => (   // close at the hem: water dripping from the white dress
  <g>
    <Bg id="32" top="#04080E" bot="#0E2030" />
    <rect x={-300} y={1250} width={W + 600} height={800} fill="#081826" />
    <path d="M 240 300 Q 300 900 200 1250 L 880 1250 Q 780 900 840 300 Z" fill="#E8F4FF" opacity={0.95} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${280 + i * 75} 500 Q ${290 + i * 75} 900 ${260 + i * 80} 1240`} stroke="#A8C0D0" strokeWidth={5} fill="none" opacity={0.6} />)}
    {Array.from({ length: 8 }, (_, i) => { const k = ((t * 0.04 + i / 8) % 1); return <ellipse key={i} cx={240 + i * 85} cy={1250 + k * 260} rx={8} ry={14} fill={TEAL} opacity={1 - k} />; })}
    {[0, 1, 2].map((k) => { const r = 30 + ((t * 3 + k * 50) % 150); return <ellipse key={k} cx={540} cy={1400} rx={r * 3} ry={r * 0.4} fill="none" stroke={TEAL} strokeWidth={3} opacity={1 - r / 180} />; })}
    <Tag t={t - 4} text="SOAKED WITH WATER" x={540} y={380} c={TEAL} />
  </g>
);
export const S33: S = ({ t }) => (   // the wail: ¡AY, MIS HIJOS!
  <g>
    <Bg id="33" top="#020408" bot="#102838" />
    <Glow x={540} y={900} r={520} c={TEAL} o={0.35} />
    <Waves x={760} y={860} amp={1} t={t} c={GHOST} />
    <g transform="translate(1080 0) scale(-1 1)"><Waves x={760} y={860} amp={1} t={t} c={GHOST} /></g>
    <Llorona x={540} feet={1900} t={t} s={2.6} pose="raise" face="scared" look={[0, -1]} mist={false} />
    <g transform={`translate(540 380) rotate(-4) scale(${popIn(t - 2, 5)})`}>
      <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={120} fill={GHOST} stroke="#000" strokeWidth={16} paintOrder="stroke">¡AY, MIS HIJOS!</text>
    </g>
  </g>
);
export const S34: S = ({ t }) => (   // two marigolds drifting on the black water
  <g>
    <Bg id="34" top="#02060C" bot="#0A1A28" />
    <rect x={-300} y={760} width={W + 600} height={1400} fill="#061420" />
    {[[400, 1000], [660, 1100]].map(([x, y], i) => <g key={i} transform={`translate(${x + t * 1.5} ${y + Math.sin(t * 0.1 + i) * 8})`}>
      <ellipse cx={0} cy={10} rx={70} ry={14} fill="#000" opacity={0.4} />
      {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={Math.cos(k * 0.63) * 30} cy={Math.sin(k * 0.63) * 14} r={18} fill={MARI} stroke="#8A4A0A" strokeWidth={3} />)}
      <circle r={16} fill="#E86A0A" />
      <Glow x={0} y={0} r={90} c={MARI} o={0.3} />
    </g>)}
    <Tag t={t - 6} text="OH, MY CHILDREN" x={540} y={460} c={MARI} />
  </g>
);
export const S35: S = ({ t }) => (   // THE CREEPY PART: a sound meter
  <g>
    <Bg id="35" top="#04060C" bot="#101A28" />
    {Array.from({ length: 24 }, (_, i) => { const h = 40 + Math.abs(Math.sin(t * 0.3 + i * 0.7)) * 300 * (1 - Math.abs(i - 12) / 14); return <rect key={i} x={110 + i * 36} y={940 - h / 2} width={22} height={h} rx={11} fill={i % 2 ? TEAL : GHOST} opacity={0.85} />; })}
    <Title t={t - 2} lines={['THE CREEPY', 'PART']} y={360} size={120} color={GHOST} />
  </g>
);
export const S36: S = ({ t }) => (   // loud cry = far: she is a speck beyond the window
  <g>
    <Bedroom t={t} id="36" far={1} />
    <Waves x={440} y={560} amp={1} t={t} c={GHOST} />
    <Tag t={t - 6} text="LOUD = FAR" x={540} y={420} c={TEAL} s={60} />
  </g>
);
export const S37: S = ({ t }) => (   // faint cry = close: she is beside the bed
  <g>
    <Bedroom t={t} id="37" near={clamp(t / 20)} />
    <Waves x={440} y={560} amp={0.25} t={t} c={GHOST} />
    <Tag t={t - 6} text="FAINT = CLOSE" x={540} y={420} c={CR} s={60} />
  </g>
);
export const S38: S = ({ t }) => (   // parchment map: Mexico and the Southwest light up along the rivers
  <g>
    <Bg id="38" top="#140E08" bot="#3A2414" />
    <g transform="translate(540 900) rotate(-2)">
      <rect x={-440} y={-520} width={880} height={1040} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <path d="M -380 -420 L 380 -420 L 380 -160 L 200 -120 L 120 -40 L 60 120 L 120 260 L 260 300 L 300 420 L 120 440 L -40 300 L -160 120 L -260 -60 L -380 -140 Z" fill="#C8B890" stroke="#6A5A3A" strokeWidth={5} />
      <path d="M -380 -160 L 120 -170" stroke="#8A3A2A" strokeWidth={5} strokeDasharray="16 10" />
      <path d="M -300 -380 Q -200 -280 -120 -190 Q -40 -100 60 -60" stroke="#3A8AB0" strokeWidth={8} fill="none" />
      <path d="M -40 -400 Q 20 -300 60 -170 Q 80 -100 120 -50" stroke="#3A8AB0" strokeWidth={8} fill="none" />
      <circle cx={0} cy={-280} r={230 * eout(clamp(t / 20))} fill={CR} opacity={0.25} />
      <circle cx={40} cy={160} r={260 * eout(clamp(t / 20))} fill={CR} opacity={0.25} />
      <text x={-20} y={-260} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={52} fill="#2A1E12">SOUTHWEST</text>
      <text x={60} y={180} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={60} fill="#2A1E12">MEXICO</text>
    </g>
    <Tag t={t - 4} text="FOR GENERATIONS" x={540} y={320} />
  </g>
);
export const S39: S = ({ t }) => (   // desert canyon river of the Southwest at dusk
  <g>
    <Bg id="39" top="#2A1A3A" bot="#E8885A" />
    <circle cx={760} cy={880} r={120} fill="#FFC890" />
    <path d="M -300 1100 L -300 700 L 100 700 L 120 820 L 340 820 L 360 1100 Z" fill="#6A2A1A" />
    <path d="M 1400 1100 L 1400 640 L 900 640 L 880 760 L 700 760 L 680 1100 Z" fill="#5A2216" />
    <rect x={-300} y={1100} width={W + 600} height={900} fill="#3A1A10" />
    <path d="M 360 1100 Q 520 1300 400 1700 L 900 1700 Q 760 1300 680 1100 Z" fill="#3A5A7A" />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${460 + i * 30} ${1180 + i * 100} q 40 ${-10 + Math.sin(t * 0.1 + i) * 6} 80 0`} stroke="#A8C8E0" strokeWidth={4} fill="none" />)}
    <g transform="translate(200 1100)" fill="#2A1008"><rect x={-18} y={-200} width={36} height={200} rx={18} /><rect x={-70} y={-150} width={28} height={90} rx={14} /><rect x={-70} y={-80} width={60} height={26} rx={13} /></g>
    <Tag t={t - 4} text="THE AMERICAN SOUTHWEST" x={540} y={400} s={44} />
  </g>
);
export const S40: S = ({ t }) => (   // a mother at the door warns her kids, pointing to the river
  <g>
    <Bg id="40" top="#1A1028" bot="#5A3A3A" />
    <rect x={40} y={500} width={420} height={800} fill="#3A2418" stroke={INK} strokeWidth={10} />
    <rect x={80} y={540} width={340} height={760} fill={EMBER} opacity={0.75} />
    <Glow x={250} y={900} r={300} c={EMBER} o={0.4} />
    <rect x={-300} y={1300} width={W + 600} height={800} fill="#1A1010" />
    <Toon x={250} feet={1300} t={t} s={1.45} pose="point" face="angry" kind="dress" hair="bun" seed="mama" rim={EMBER2} look={[1, 0]} />
    <Kid x={640} feet={1300} t={t} s={0.75} flip face="worried" look={[-1, -0.4]} />
    <Kid x={820} feet={1300} t={t} girl s={0.7} flip face="scared" look={[-1, -0.4]} />
    <Tag t={t - 4} text="THEY TOLD THEIR KIDS" x={540} y={400} s={46} />
  </g>
);
export const S41: S = ({ t }) => (   // kids running home from the river at dusk
  <g>
    <River t={t} id="41" moon={[300, 500, 80]} top="#1A1030" bot="#6A3A4A" water="#1A1A30" reeds={false} />
    {[0, 1].map((i) => <Kid key={i} x={300 + i * 200 + t * 6} feet={1400 + i * 40} t={t} s={0.95} girl={i === 1} pose="shock" face="scared" look={[-1, 0]} />)}
    <Tag t={t - 4} text="NOT AFTER DARK" x={540} y={400} c={CR} />
  </g>
);
export const S42: S = ({ t }) => (   // a white hand reaches out of the mist toward a child
  <g>
    <Bg id="42" top="#02060C" bot="#0E1E2E" />
    <Fog y={1200} t={t} o={0.6} c="#C8E8F8" />
    <Kid x={780} feet={1500} t={t} s={1.3} flip face="scared" look={[-1, 0]} rim={TEAL} />
    <g transform={`translate(${-200 + eout(clamp(t / 30)) * 520} 1000)`} filter="url(#gsGlow)">
      <path d="M -500 30 L 0 0 L 0 50 L -500 80 Z" fill={GHOST} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={0} y={-6 + k * 18} width={110 - Math.abs(k - 1.5) * 20} height={14} rx={7} fill={GHOST} />)}
      <rect x={-20} y={44} width={70} height={16} rx={8} fill={GHOST} transform="rotate(30 -20 50)" />
    </g>
    <Title t={t - 2} lines={['LA LLORONA', 'WILL TAKE YOU']} y={330} size={84} color={GHOST} />
  </g>
);
export const S43: S = ({ t }) => (   // she kneels, cradling a child she thinks is hers
  <g>
    <River t={t} id="43" moon={[540, 520, 160]} reeds={false} />
    <Llorona x={460} feet={1350} t={t} s={1.3} pose="hold" face="happy" look={[1, 0.5]} />
    <Kid x={680} feet={1350} t={t} s={0.85} flip face="scared" look={[-1, -0.5]} rim={TEAL} />
    <Tag t={t - 4} text="THINKING YOU'RE HERS" x={540} y={400} s={46} c={TEAL} />
  </g>
);
export const S44: S = ({ t }) => (   // A GODDESS? the stone statue
  <g>
    <Bg id="44" top="#0A0806" bot="#3A2A1A" />
    <Glow x={540} y={900} r={460} c={GOLD} o={0.3} />
    <g style={{ filter: 'invert(0.72) sepia(0.7)' }}><Toon x={540} feet={1500} t={0} s={1.9} pose="stand" face="neutral" kind="robe" hair="long" hat="crown" seed="stat" rim="#3A3020" shadow={false} /></g>
    <rect x={220} y={1500} width={640} height={120} fill="#5A5040" stroke={INK} strokeWidth={8} />
    <Title t={t - 2} lines={['A GODDESS?']} y={330} size={120} color={GOLD} />
  </g>
);
export const S45: S = ({ t }) => (   // A WARNING? a church bell swinging at dusk
  <g>
    <Bg id="45" top="#2A1A3A" bot="#C86A4A" />
    <rect x={300} y={500} width={480} height={1500} fill="#2A1410" />
    <path d="M 380 600 Q 540 460 700 600 L 700 1000 L 380 1000 Z" fill="#140806" />
    <g transform={`translate(540 640) rotate(${Math.sin(t * 0.25) * 22})`}>
      <line x1={0} y1={0} x2={0} y2={60} stroke="#000" strokeWidth={8} />
      <path d="M -100 280 Q -100 60 0 60 Q 100 60 100 280 L 120 300 L -120 300 Z" fill={GOLD} stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={310} r={24} fill="#8A6A1A" />
    </g>
    <Title t={t - 2} lines={['A WARNING?']} y={330} size={120} color="#FFE0B0" />
  </g>
);
export const S46: S = ({ t }) => (   // OR A MOTHER: she sits on the bank with the lantern, still looking
  <g>
    <River t={t} id="46" moon={[820, 460, 100]} reeds={false} />
    <Glow x={460} y={1150} r={260} c={EMBER} o={0.35} />
    <Llorona x={380} feet={1260} t={t} s={1.2} pose="lap" face="sad" look={[1, 0.6]} sit mist />
    <rect x={500} y={1160} width={48} height={64} rx={8} fill={EMBER} stroke={INK} strokeWidth={4} />
    <Title t={t - 2} lines={['OR A', 'MOTHER?']} y={330} size={110} color={GHOST} />
  </g>
);
export const S47: S = ({ t }) => (   // today: a tent by a river, a kid hears something
  <g>
    <River t={t} id="47" moon={[760, 460, 90]} reeds={false} />
    <Glow x={300} y={1300} r={300} c={EMBER} o={0.4} />
    <path d="M 120 1400 L 360 1080 L 600 1400 Z" fill="#3A5A3A" stroke={INK} strokeWidth={8} />
    <path d="M 300 1400 L 360 1160 L 420 1400 Z" fill={EMBER} opacity={0.6} />
    <Kid x={760} feet={1420} t={t} s={1.0} flip pose="cover" face="worried" look={[1, -0.3]} rim={TEAL} />
    <Waves x={940} y={1000} amp={0.4} t={t} c={GHOST} />
    <Tag t={t - 4} text="NEXT TIME" x={540} y={400} />
  </g>
);
export const S48: S = ({ t }) => (   // inside the tent: the kid clamps a hand over his mouth, flashlight off
  <g>
    <Bg id="48" top="#0A140A" bot="#1A2A1A" />
    <path d="M -300 1700 L 540 260 L 1380 1700 Z" fill="#1E361E" stroke="#0A140A" strokeWidth={20} />
    <path d="M 540 260 L 540 1700" stroke="#0A140A" strokeWidth={10} />
    <Glow x={540} y={1100} r={420} c="#FFF0C0" o={t < 30 ? 0.35 : 0.05} />
    <g transform="translate(860 300)" opacity={0.5}><Waves x={0} y={0} amp={0.3} t={t} c={GHOST} /></g>
    <Kid x={540} feet={1650} t={t} s={1.9} pose="cover" face="scared" look={[1, -0.2]} rim={TEAL} />
    <Title t={t - 2} lines={["DON'T", 'ANSWER.']} y={360} size={130} color={GHOST} />
  </g>
);
export const S49: S = ({ t }) => (   // end card over the misty river
  <g>
    <River t={t} id="49" moon={[540, 680, 260]} />
    <Llorona x={540} feet={1240} t={t} s={1.1} pose="stand" face="sad" look={[0, 0.3]} />
    <Title t={t - 4} lines={['FOLLOW FOR', 'PART 4']} y={330} size={100} color={GHOST} />
  </g>
);
export const S50: S = ({ t }) => (   // dark; a white veil drifts away
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#020306" />
    <g transform={`translate(${540 + t * 2} ${900 - t * 2}) rotate(${Math.sin(t * 0.08) * 10})`} opacity={clamp(1 - t / 80)} filter="url(#gsB3)">
      <path d="M -160 -200 Q 0 -300 160 -200 Q 200 0 140 260 Q 60 200 0 280 Q -60 200 -140 260 Q -200 0 -160 -200 Z" fill={GHOST} opacity={0.75} />
    </g>
    <Glow x={540} y={900} r={300} c={TEAL} o={0.2} />
    <Title t={t - 2} lines={['SLEEP', 'TIGHT.']} y={330} size={110} color={GHOST} />
  </g>
);
