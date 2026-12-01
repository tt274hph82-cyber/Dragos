import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT, LEG_LEN, HEAD } from '../../engine';
import { W, Mood, MOODS, Sky, City, Street, Punch, Burst, Counter, Calendar, popIn, clamp, lerp, easeOut, Glow, INK } from '../molasses/kit';
import { Rays, Clouds, Lamp } from '../great-stink/shots';
import { Man, Txt, BigX, Car, Ex, Crowd } from '../exploding-whale/shots';
import { Stamp, Smoke } from '../picasso-soba/shots';
import { Mascot, Stage, NameCard, MascotPose } from '../mascot';
import words from './words.json';

// "Caritas: dai 1, iei 8" (Cluj, 1992-1994): a Romanian story Short in the style of the user's BNR-heist reference
// (purple night mood, rim-lit silhouettes with white eyes, colour only on the key thing: the lei, the x8), narrated by
// George yt [angry], with the mascot Nea Vasile cutting in on his own neon-lit stage. Things appear on their spoken
// word: since(f, 'word', n) = frames since the n-th (0-based, whole script) time it is said.

type S = React.FC<ShotProps>;
const scr = { mixBlendMode: 'screen' as const };
const N: Mood = 'night', LEU = '#7AC86A', LEU_D = '#3E7A3A', GOLD = '#FFD23F', RED = '#E0283A';
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
const on = (t: number) => t >= 0;
const BG: React.FC<{ c: string }> = ({ c }) => <rect x={-300} y={-300} width={W + 600} height={2600} fill={c} />;

// ---------------------------------------------------------------- props
/** A 1990s Romanian lei banknote (generic, no real design): green paper, a big number, a portrait oval. */
export const Bill: React.FC<{ x: number; y: number; s?: number; rot?: number; v?: string }> = ({ x, y, s = 1, rot = 0, v = '1000' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-120} y={-60} width={240} height={120} rx={8} fill={LEU} stroke={INK} strokeWidth={5} />
    <rect x={-108} y={-48} width={216} height={96} rx={4} fill="none" stroke={LEU_D} strokeWidth={4} />
    <ellipse cx={-50} cy={0} rx={30} ry={38} fill="#A8DA90" stroke={LEU_D} strokeWidth={4} />
    <text x={50} y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={LEU_D}>{v}</text>
  </g>
);
export const Stack: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => <Bill key={i} x={x + (random(`sk${i}`) - 0.5) * 16} y={y - i * 14 * s} s={s} rot={(random(`sr${i}`) - 0.5) * 8} />)}</g>
);
export const MoneyRain: React.FC<{ t: number; n?: number; seed?: string; ground?: number }> = ({ t, n = 16, seed = 'm', ground = 1500 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = random(`${seed}x${i}`) * 1080, y0 = -200 - random(`${seed}y${i}`) * 1200, y = Math.min(ground, y0 + t * (8 + random(`${seed}v${i}`) * 6)); return <Bill key={i} x={x + Math.sin(t * 0.1 + i) * 30} y={y} s={0.45} rot={t * 4 + i * 47} />; })}</g>
);
/** A Caritas counter window: a wall, a small window with a ledge, the sign above, optional shutter. */
export const Ghiseu: React.FC<{ x?: number; y?: number; s?: number; shut?: number; t: number; glow?: boolean }> = ({ x = 540, y = 760, s = 1, shut = 0, t, glow = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-420} width={840} height={760} fill="#4A3A5A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-420} y={-400 + i * 80} width={840} height={4} fill="#000" opacity={0.18} />)}
    <rect x={-300} y={-380} width={600} height={110} rx={12} fill="#1A1424" stroke={INK} strokeWidth={6} />
    <text y={-302} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={84} fill="#FFD23F" style={glow ? { filter: 'drop-shadow(0 0 14px #FFB03A)' } : undefined} opacity={glow ? 0.85 + 0.15 * Math.sin(t * 0.7) : 0.5}>CARITAS</text>
    <rect x={-220} y={-200} width={440} height={300} fill="#FFE2A0" stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={-50} r={260} fill="#FFC870" opacity={0.25} filter="url(#gsB24)" style={scr} />
    <rect x={-260} y={100} width={520} height={40} fill="#6A4A3A" stroke={INK} strokeWidth={6} />
    <rect x={-220} y={-200} width={440} height={300 * shut} fill="#7A7A86" stroke={INK} strokeWidth={6} />
    {shut > 0 ? Array.from({ length: Math.floor(shut * 10) }, (_, i) => <rect key={i} x={-220} y={-200 + i * 30} width={440} height={4} fill="#4A4A54" />) : null}
  </g>
);
/** Grey communist apartment blocks at dusk with a few lit windows. */
const Blocks: React.FC<{ id: string; t: number; mood?: Mood }> = ({ id, t, mood = 'cold' }) => (
  <g>
    <Sky id={id} mood={mood} sunX={800} sunY={500} />
    <Clouds mood={mood} t={t} y={440} o={0.5} />
    {[[-60, 520, 300], [260, 420, 280], [560, 560, 260], [840, 460, 300]].map(([x, h, w], i) => (
      <g key={i}><rect x={x} y={1150 - h} width={w} height={h} fill={['#5A6474', '#4E5868', '#566070', '#4A5464'][i]} stroke={INK} strokeWidth={5} />
        {Array.from({ length: Math.floor(h / 70) * 4 }, (_, k) => { const lit = random(`bw${id}${i}${k}`) < 0.3; return <rect key={k} x={x + 20 + (k % 4) * (w - 40) / 4} y={1150 - h + 20 + Math.floor(k / 4) * 70} width={(w - 40) / 4 - 14} height={40} fill={lit ? '#FFD27A' : '#2A303A'} opacity={lit ? 0.9 : 0.8} />; })}
        {Array.from({ length: Math.floor(h / 70) }, (_, k) => <rect key={'b' + k} x={x + 10} y={1150 - h + 64 + k * 70} width={w - 20} height={8} fill="#3A4250" />)}</g>))}
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#22262E" />
  </g>
);
/** A long queue of people along a night street, from the back of the frame to the front. */
const Queue: React.FC<{ t: number; n?: number; feet?: number; s?: number; x0?: number; x1?: number; seed?: number; e?: Ex }> = ({ t, n = 9, feet = 1250, s = 1, x0 = 40, x1 = 1040, seed = 0, e }) => (
  <Crowd mood={N} t={t} n={n} x0={x0} x1={x1} feet={feet} s={s} seed={seed} e={e} />
);
/** A packed 1990s train carriage, people hanging out of the doors and windows. */
export const Train: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1].map((c) => (
      <g key={c} transform={`translate(${c * 760} 0)`}>
        <rect x={0} y={-300} width={740} height={300} rx={20} fill="#3A5A8A" stroke={INK} strokeWidth={8} />
        <rect x={0} y={-180} width={740} height={30} fill="#C8D8E8" />
        {Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={40 + i * 140} y={-270} width={110} height={80} rx={8} fill="#FFE2A0" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((k) => <circle key={k} cx={60 + i * 140 + k * 34} cy={-226} r={18} fill="#140E20" />)}</g>)}
        {[120, 620].map((dx, i) => <g key={i}><circle cx={dx} cy={-120} r={26} fill="#140E20" /><path d={`M ${dx} -96 L ${dx + 40} -40`} stroke="#140E20" strokeWidth={16} /></g>)}
        {[160, 580].map((dx) => <circle key={dx} cx={dx} cy={10} r={36} fill="#1A1A1E" stroke="#5A5A6A" strokeWidth={6} />)}
      </g>))}
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={100 + i * 240} cy={-330} r={22} fill="#140E20" />)}
  </g>
);
export const Cow: React.FC<{ x: number; y: number; s?: number; tag?: boolean }> = ({ x, y, s = 1, tag }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-200} rx={230} ry={130} fill="#F4EEE2" stroke={INK} strokeWidth={8} />
    {[[-90, -230, 60], [60, -170, 50], [140, -250, 40]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.7} fill="#2A2228" />)}
    {[-150, -70, 80, 160].map((dx) => <rect key={dx} x={dx - 18} y={-100} width={36} height={100} fill="#F4EEE2" stroke={INK} strokeWidth={6} />)}
    <g transform="translate(-260 -260)"><ellipse cx={0} cy={0} rx={90} ry={80} fill="#F4EEE2" stroke={INK} strokeWidth={8} /><ellipse cx={-10} cy={50} rx={60} ry={36} fill="#E8A0A8" stroke={INK} strokeWidth={6} /><circle cx={-30} cy={-14} r={12} fill={INK} /><circle cx={26} cy={-14} r={12} fill={INK} /><path d="M -70 -60 L -110 -100 M 70 -60 L 110 -100" stroke="#C8B080" strokeWidth={14} strokeLinecap="round" /></g>
    <path d="M 225 -230 Q 270 -180 255 -120" stroke={INK} strokeWidth={8} fill="none" />
    {tag ? <g transform="translate(-200 -150) rotate(-8)"><rect x={-110} y={0} width={220} height={70} rx={8} fill="#FFD23F" stroke={INK} strokeWidth={5} /><text x={0} y={48} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={INK}>DE VÂNZARE</text></g> : null}
  </g>
);
/** The pyramid: rows of tiny figures, each row twice the last; money (green dots) climbing to the top. */
export const Pyramid: React.FC<{ t: number; rows?: number; y?: number; flow?: number; crumble?: number; empty?: number }> = ({ t, rows = 6, y = 1100, flow = 1, crumble = 0, empty = 0 }) => (
  <g>
    {Array.from({ length: rows }, (_, r) => { const n = 2 * r + 1, ry = y - (rows - 1 - r) * 120, w = 82;
      return Array.from({ length: n }, (_, i) => { const x = 540 + (i - (n - 1) / 2) * w; const gone = r >= rows - empty; const fall = crumble * (random(`pf${r}${i}`) * 400 + r * 60);
        return <g key={`${r}-${i}`} transform={`translate(${x + crumble * (random(`px${r}${i}`) - 0.5) * 200} ${ry + fall}) rotate(${crumble * (random(`pr${r}${i}`) - 0.5) * 120})`} opacity={gone ? 0.25 : 1}>
          <circle cy={-70} r={20} fill={r === 0 ? GOLD : '#140E20'} stroke="#C9A2FF" strokeWidth={3} /><path d="M -22 -40 L 22 -40 L 26 10 L -26 10 Z" fill={r === 0 ? GOLD : '#140E20'} stroke="#C9A2FF" strokeWidth={3} />
          {gone ? <text y={-20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#FFF">?</text> : null}</g>; }); })}
    {flow > 0 ? Array.from({ length: 14 }, (_, i) => { const q = ((t * 0.02 + i / 14) % 1); const r = (1 - q) * (rows - 1); return <circle key={i} cx={540 + Math.sin(i * 2.3) * (r * 60)} cy={y - (rows - 1) * 120 * q - 30} r={11} fill={LEU} stroke={INK} strokeWidth={3} opacity={flow * (1 - crumble)} />; }) : null}
  </g>
);
export const Phone: React.FC<{ t: number; x?: number; y?: number; s?: number; lines?: string[] }> = ({ t, x = 540, y = 740, s = 1, lines = [] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-420} width={460} height={840} rx={56} fill="#14141A" stroke="#5A5A6A" strokeWidth={10} />
    <rect x={-200} y={-370} width={400} height={740} rx={20} fill="#E8EEF2" />
    <rect x={-200} y={-370} width={400} height={90} rx={20} fill="#2A8A5A" /><circle cx={-150} cy={-325} r={26} fill="#F2EEE4" /><text x={-110} y={-312} fontFamily={FONT.title} fontWeight={800} fontSize={36} fill="#FFF">Nelu Bloc 4</text>
    {lines.map((l, i) => { const k = popIn(t - 6 - i * 10, 6); return k > 0 ? <g key={i} transform={`translate(-170 ${-230 + i * 120}) scale(${k})`}><rect x={0} y={-50} width={340} height={96} rx={20} fill="#FFFFFF" stroke="#C8D0D8" strokeWidth={3} /><text x={20} y={10} fontFamily={FONT.title} fontWeight={700} fontSize={34} fill={INK}>{l}</text></g> : null; })}
  </g>
);
export const Receipt: React.FC<{ x: number; y: number; s?: number; rot?: number; shake?: number; t?: number }> = ({ x, y, s = 1, rot = 0, shake = 0, t = 0 }) => (
  <g transform={`translate(${x + Math.sin(t * 2.3) * shake} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -170 -260 L 170 -260 L 170 250 L 140 270 L 110 250 L 80 270 L 50 250 L 20 270 L -10 250 L -40 270 L -70 250 L -100 270 L -130 250 L -170 270 Z" fill="#F2EEE4" stroke={INK} strokeWidth={6} />
    <text y={-190} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill={INK}>CARITAS</text>
    <text y={-130} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={30} fill="#6A5A50">CHITANȚĂ Nr. 1993</text>
    {[0, 1, 2].map((i) => <rect key={i} x={-130} y={-90 + i * 40} width={260 - i * 40} height={14} fill="#B8B0A0" />)}
    <text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={72} fill={RED}>8.000 LEI</text>
    <text y={170} textAnchor="middle" fontFamily={FONT.hand} fontWeight={700} fontSize={40} fill="#3A5AC8">semnat</text>
  </g>
);
/** The mascot's corner: his own neon plum stage, with an optional shouted line. */
const MascotShot: React.FC<{ t: number; pose: MascotPose; line?: string; lineC?: string; name?: boolean; id: string; x?: number; light?: number }> = ({ t, pose, line, lineC = GOLD, name, id, x = 540, light = 1 }) => (
  <g>
    <Stage t={t} id={id} light={light} />
    <Mascot pose={pose} t={t} x={x} />
    {name ? <NameCard t={t - 8} name="NEA VASILE" y={330} /> : null}
    {line ? <Punch t={t - 3} lines={[line]} y={210} size={96} color={lineC} /> : null}
  </g>
);

// ---------------------------------------------------------------- shots
export const S1: S = ({ t }) => (   // HOOK: an endless night queue on a Cluj boulevard, under "DAI 1, IEI 8"
  <g>
    <Sky id="c1" mood={N} moon sunX={820} sunY={380} />
    <City mood={N} />
    <Street mood={N} y={1270} />
    <Lamp x={120} base={1290} s={1} t={t} /><Lamp x={960} base={1290} s={1} t={t} />
    <Queue t={t} n={14} feet={1080} s={0.55} x0={300} x1={780} seed={1} />
    <Queue t={t} n={9} feet={1200} s={0.85} x0={-40} x1={1120} seed={2} />
    <MoneyRain t={t} n={10} seed="h" ground={2000} />
    <Punch t={t + 6} lines={['DAI 1,', 'IEI 8']} y={250} size={140} color={LEU} kicker="CLUJ, 1993" />
  </g>
);
export const S2: S = ({ t }) => (   // "milioane de români": close on faces in the queue, envelopes of cash
  <g>
    <BG c="#241A38" />
    <Glow x={540} y={700} r={600} kind="warm" o={0.25} />
    {[[200, 1600, 1.9, 'neutral'], [540, 1650, 2.2, 'happy'], [880, 1600, 1.9, 'smug']].map(([x, f, s, e], i) => <Man key={i} x={x as number} feet={f as number} s={s as number} mood={N} t={t + i * 9} g="vote" hat={(['cap', 'none', 'bowler'] as const)[i]} e={e as Ex} ph={i} />)}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${250 + i * 340} 640) rotate(${(i - 1) * 8})`}><rect x={-90} y={-60} width={180} height={120} fill="#E8D8B0" stroke={INK} strokeWidth={6} /><path d="M -90 -60 L 0 10 L 90 -60" stroke={INK} strokeWidth={5} fill="none" /><Bill x={0} y={-70} s={0.5} /></g>)}
  </g>
);
export const S3: S = ({ t }) => (   // "la Cluj": a gothic church tower and the square at night, CLUJ
  <g>
    <Sky id="c3" mood={N} moon sunX={260} sunY={360} />
    <Clouds mood={N} t={t} y={400} o={0.6} />
    <g transform="translate(560 1150)"><rect x={-110} y={-760} width={220} height={760} fill="#2A2040" stroke="#C9A2FF" strokeWidth={4} /><path d="M -110 -760 L 0 -1000 L 110 -760 Z" fill="#2A2040" stroke="#C9A2FF" strokeWidth={4} />{[0, 1, 2].map((i) => <path key={i} d={`M -50 ${-680 + i * 200} L -50 ${-600 + i * 200} Q 0 ${-660 + i * 200} 50 ${-600 + i * 200} L 50 ${-680 + i * 200} Q 0 ${-740 + i * 200} -50 ${-680 + i * 200} Z`} fill="#FFD27A" opacity={0.8} />)}<rect x={-420} y={-300} width={840} height={300} fill="#241A38" stroke="#C9A2FF" strokeWidth={3} /></g>
    <rect x={-300} y={1150} width={W + 600} height={900} fill={MOODS[N].ground} />
    <Txt x={540} y={1060} s={140} c={GOLD}>CLUJ</Txt>
  </g>
);
export const S4: S = ({ t }) => (   // "să-și dea banii unui necunoscut": hands pushing cash through a window to a shadowy hand
  <g>
    <BG c="#1E1630" />
    <rect x={240} y={420} width={600} height={460} fill="#0A0612" stroke="#6A5A8A" strokeWidth={14} />
    <path d={`M 840 640 Q ${760 - Math.min(t, 20) * 4} 640 ${700 - Math.min(t, 20) * 6} 660`} stroke="#140E20" strokeWidth={60} strokeLinecap="round" />
    <g transform={`translate(${lerp(120, 480, easeOut(clamp(t / 24)))} 820) rotate(-8)`}><path d="M -300 60 L -40 30" stroke="#E8B898" strokeWidth={70} strokeLinecap="round" /><Stack x={40} y={30} n={5} s={0.8} /></g>
    <Txt x={540} y={360} s={78} c="#FF7A5A">UNUI NECUNOSCUT</Txt>
  </g>
);
export const S5: S = ({ t }) => (   // "nu era o bancă": a proper bank with columns, crossed out
  <g>
    <Sky id="c5" mood="cold" sunX={800} sunY={420} />
    <g transform="translate(540 1150)"><path d="M -400 -520 L 0 -700 L 400 -520 Z" fill="#C8C0B0" stroke={INK} strokeWidth={8} /><rect x={-400} y={-520} width={800} height={40} fill="#B8B0A0" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-360 + i * 136} y={-480} width={50} height={440} fill="#D8D0C0" stroke={INK} strokeWidth={6} />)}<rect x={-440} y={-40} width={880} height={40} fill="#B8B0A0" stroke={INK} strokeWidth={6} /><text y={-560} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={INK}>BANCĂ</text></g>
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#2A2E36" />
    <BigX t={t - 8} y={820} s={1.1} />
  </g>
);
export const S6: S = ({ t }) => (   // "Era Caritas.": the neon CARITAS sign over a door
  <g>
    <BG c="#160E22" />
    <Ghiseu t={t} y={820} />
    <Rays x={540} y={460} t={t} o={0.2} n={10} spread={160} dir={90} color="#FFB03A" />
  </g>
);
export const S7: S = ({ t }) => <MascotShot t={t} pose="smug" id="m7" name />;   // "Asta e pe bune": Nea Vasile, intro
export const S8: S = ({ t }) => (   // "România": grey blocks at dusk
  <g><Blocks id="c8" t={t} /><Txt x={540} y={380} s={110} c="#EAF2FF">ROMÂNIA</Txt></g>
);
export const S9: S = ({ t }) => (   // "1992": the calendar
  <g><BG c="#2A2E3A" /><Rays x={540} y={300} t={t} o={0.14} n={8} spread={120} dir={90} color="#9FE3FF" /><Calendar t={t} day="1" month="IANUARIE" year="1992" x={540} y={700} /></g>
);
export const S10: S = ({ t }) => (   // "Comunismul abia picase": a toppled statue with a cracked red star
  <g>
    <Sky id="c10" mood="cold" sunX={300} sunY={500} />
    <rect x={-300} y={1080} width={W + 600} height={900} fill="#3A3E48" />
    <rect x={380} y={880} width={320} height={200} fill="#8A8A90" stroke={INK} strokeWidth={8} />
    <g transform="translate(650 1060) rotate(80)"><rect x={-60} y={-520} width={120} height={420} fill="#6A6A72" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-580} r={80} fill="#6A6A72" stroke={INK} strokeWidth={8} /></g>
    <g transform={`translate(260 ${lerp(500, 1000, easeOut(clamp(t / 16)))}) rotate(${t * 2})`}><path d="M 0 -110 L 30 -30 L 110 -30 L 46 18 L 70 100 L 0 50 L -70 100 L -46 18 L -110 -30 L -30 -30 Z" fill={RED} stroke={INK} strokeWidth={8} /><path d="M -20 -60 L 10 0 L -10 60" stroke={INK} strokeWidth={6} fill="none" /></g>
  </g>
);
export const S11: S = ({ t }) => (   // "salariul abia ajungea": a pay slip shrinking, a calendar sliding to mid-month
  <g>
    <BG c="#262A36" />
    <g transform={`translate(540 680) scale(${lerp(1, 0.55, clamp(t / 60))})`}><rect x={-280} y={-200} width={560} height={400} fill="#F2EEE4" stroke={INK} strokeWidth={8} /><text y={-110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={INK}>SALARIU</text>{[0, 1, 2].map((i) => <rect key={i} x={-220} y={-60 + i * 40} width={440 - i * 80} height={16} fill="#B8B0A0" />)}<text y={160} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill={RED}>15.000 LEI</text></g>
    <g transform="translate(540 1080)"><rect x={-360} y={-20} width={720} height={40} rx={20} fill="#3A3E4A" /><rect x={-360} y={-20} width={720 * clamp(t / 70) * 0.5} height={40} rx={20} fill={LEU} /><text x={0} y={-40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#FFF">1 ............... 15 ............... 30</text></g>
  </g>
);
export const S12: S = ({ t }) => (   // "apare un nene cu o ofertă de nerefuzat": a man in a suit under a spotlight, smiling
  <g>
    <BG c="#140C1E" />
    <path d="M 540 160 L 200 1200 L 880 1200 Z" fill="#FFE2A0" opacity={0.16} filter="url(#gsB12)" style={scr} />
    <rect x={180} y={1060} width={720} height={60} fill="#3A2A20" stroke={INK} strokeWidth={6} />
    <Man x={540} feet={1100} s={1.9} mood="warm" t={t} g="vote" hat="none" e="smug" />
    <Stack x={300} y={1040} n={6} s={0.7} /><Stack x={780} y={1040} n={8} s={0.7} />
    <Txt x={540} y={400} s={68} c={GOLD}>OFERTĂ DE NEREFUZAT</Txt>
  </g>
);
export const S13: S = ({ t, f }) => (   // "Dai o mie de lei": one bill, 1.000 LEI
  <g>
    <BG c="#1E1A2E" />
    <Bill x={540} y={900} s={2.2 * popIn(t, 6)} rot={-4} />
    <Counter t={since(f, 'mie', 0)} from={0} to={1000} dur={14} sub="LEI" y={430} color="#FFF" sep="." />
  </g>
);
export const S14: S = ({ t, f }) => (   // "iei înapoi opt mii": the pile explodes to 8.000 LEI
  <g>
    <BG c="#1A2A1E" />
    <Rays x={540} y={760} t={t} o={0.25} n={14} spread={360} dir={0} color={LEU} />
    {Array.from({ length: 8 }, (_, i) => <Stack key={i} x={160 + (i % 4) * 250} y={1080 - Math.floor(i / 4) * 200} n={Math.min(8, Math.max(0, Math.floor((t - i * 2) / 2)))} s={0.75} />)}
    <Counter t={since(f, 'opt', 0)} from={1000} to={8000} dur={14} sub="LEI" y={430} color={LEU} sep="." />
  </g>
);
export const S15: S = ({ t }) => (   // "De opt ori, frate!": a giant x8 burst
  <g><BG c="#2A0E1A" /><Burst t={t} text="x8" x={540} y={720} size={230} color={LEU} /><MoneyRain t={t} n={14} seed="x8" ground={2000} /></g>
);
export const S16: S = ({ t }) => (   // "Fără muncă, fără nimic": a man in a hammock under money rain
  <g>
    <Sky id="c16" mood="warm" sunX={800} sunY={400} />
    <rect x={-300} y={1150} width={W + 600} height={900} fill="#4A7A3A" />
    {[160, 920].map((x) => <rect key={x} x={x - 14} y={700} width={28} height={460} fill="#5A3A20" />)}
    <path d="M 160 760 Q 540 1060 920 760" stroke="#E8D8B0" strokeWidth={60} fill="none" />
    <g transform="translate(540 900) rotate(-90)"><Man x={0} feet={0} s={1.2} mood="warm" t={t} g="stand" hat="none" e="happy" /></g>
    <MoneyRain t={t} n={14} seed="hm" ground={1100} />
    <Txt x={540} y={360} s={74} c={GOLD}>FĂRĂ MUNCĂ</Txt>
  </g>
);
export const S17: S = ({ t }) => <MascotShot t={t} pose="shrug2" id="m17" line="CE-AU FĂCUT?" />;   // "Și știi ce-au făcut oamenii?"
export const S18: S = ({ t, f }) => (   // "Au verificat? Au întrebat cum?": a contract with question marks nobody reads
  <g>
    <BG c="#2A2240" />
    <g transform="translate(540 760) rotate(-3)"><rect x={-300} y={-380} width={600} height={760} fill="#F2EEE4" stroke={INK} strokeWidth={8} /><text y={-290} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={INK}>CONTRACT</text>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-250} y={-220 + i * 44} width={500 - (i % 3) * 80} height={14} fill="#B8B0A0" />)}</g>
    {on(since(f, 'verificat', 0)) ? <Stamp t={since(f, 'verificat', 0)} x={540} y={600} text="VERIFICAT? NU" rot={-8} size={70} /> : null}
    {on(since(f, 'cum', 0)) ? <Txt x={540} y={1060} s={110} c={GOLD}>CUM?</Txt> : null}
  </g>
);
export const S19: S = ({ t }) => (   // "Nu, boule!": Nea Vasile points at you, in the street of the queue
  <g>
    <Sky id="c19" mood={N} moon sunX={820} sunY={380} />
    <City mood={N} /><Street mood={N} y={1270} />
    <Queue t={t} n={8} feet={1060} s={0.5} x0={60} x1={1020} seed={3} />
    <Mascot pose="point" t={t} x={540} bottom={1260} height={900} />
    <Burst t={t + 2} text="NU, BOULE!" x={540} y={330} size={96} color={RED} />
  </g>
);
export const S20: S = ({ t }) => (   // "Au fugit la Cluj cu toate economiile": people running with suitcases toward the sign
  <g>
    <Sky id="c20" mood={N} moon sunX={200} sunY={360} />
    <path d="M -200 1000 Q 500 940 1280 1000 L 1280 2000 L -200 2000 Z" fill={MOODS[N].layers[1]} />
    <g transform="translate(880 1000)"><rect x={-8} y={-220} width={16} height={220} fill="#9A9AA8" /><rect x={-170} y={-320} width={340} height={110} rx={8} fill="#1A5AB0" stroke="#FFF" strokeWidth={6} /><text y={-245} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#FFF">CLUJ →</text></g>
    {Array.from({ length: 5 }, (_, i) => { const x = ((t * 6 + i * 220) % 1300) - 200; return <g key={i}><Man x={x} feet={1200 + (i % 2) * 40} s={1.1} mood={N} t={t + i * 5} g="run" hat={(['cap', 'none', 'bowler'] as const)[i % 3]} e="happy" ph={i} /><rect x={x + 40} y={1060 + (i % 2) * 40} width={90} height={70} rx={8} fill="#8A4A2A" stroke={INK} strokeWidth={5} /></g>; })}
  </g>
);
export const S21: S = ({ t }) => (   // "Cozi de la gară până în centru": bird's-eye of a queue snaking across the town
  <g>
    <BG c="#1A1A2E" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 5 }, (_, c) => <rect key={`${r}${c}`} x={-40 + c * 230} y={200 + r * 230} width={180} height={180} rx={10} fill="#2A2A44" />))}
    <path d="M 60 1150 Q 300 1000 220 760 Q 140 520 420 480 Q 760 440 720 720 Q 680 980 980 900" stroke="#140E20" strokeWidth={46} fill="none" strokeDasharray={`${Math.min(1, t / 50) * 2400} 2400`} />
    <path d="M 60 1150 Q 300 1000 220 760 Q 140 520 420 480 Q 760 440 720 720 Q 680 980 980 900" stroke="#C9A2FF" strokeWidth={6} fill="none" opacity={0.5} strokeDasharray="4 18" />
    <g transform="translate(60 1150)"><rect x={-60} y={-40} width={160} height={80} fill="#5A4A6A" stroke="#FFF" strokeWidth={4} /><text x={20} y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={36} fill="#FFF">GARĂ</text></g>
    <g transform="translate(980 900)"><circle r={60} fill={GOLD} stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill={INK}>CENTRU</text></g>
  </g>
);
export const S22: S = ({ t }) => (   // "Oamenii dormeau pe trotuar": sleepers in blankets along a wall at night
  <g>
    <BG c="#1A1428" />
    <rect x={-300} y={300} width={W + 600} height={820} fill="#2E2440" />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-300} y={340 + i * 80} width={W + 600} height={4} fill="#000" opacity={0.2} />)}
    <Lamp x={540} base={1130} s={1.1} t={t} />
    <rect x={-300} y={1120} width={W + 600} height={900} fill="#3A3448" />
    {[160, 480, 820].map((x, i) => <g key={i}><path d={`M ${x - 150} 1120 Q ${x - 140} ${1030 - Math.sin(t * 0.1 + i) * 6} ${x} 1040 Q ${x + 140} ${1030 + Math.sin(t * 0.1 + i) * 6} ${x + 150} 1120 Z`} fill={['#8A4A5A', '#4A6A8A', '#6A7A3A'][i]} stroke={INK} strokeWidth={6} /><circle cx={x - 150} cy={1080} r={34} fill="#140E20" stroke="#C9A2FF" strokeWidth={3} /></g>)}
    {[0, 1].map((i) => <Txt key={i} x={260 + i * 400} y={900 - ((t * 0.8 + i * 30) % 60)} s={56} c="#EAF2FF">z</Txt>)}
  </g>
);
export const S23: S = ({ t }) => (   // "Trenuri pline de lume, din toată țara": a packed train rushing past
  <g>
    <Sky id="c23" mood="noon" sunX={800} sunY={400} />
    <rect x={-300} y={1080} width={W + 600} height={900} fill="#5A5048" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300 + ((i * 120 - t * 30) % 1700 + 1700) % 1700} y={1110} width={60} height={16} fill="#3A3028" />)}
    <Train x={lerp(1100, -900, clamp(t / 90))} y={1080} t={t} />
    <Txt x={540} y={380} s={72} c={GOLD}>DIN TOATĂ ȚARA</Txt>
  </g>
);
export const S24: S = ({ t, f }) => (   // "Unii și-au vândut casa, mașina": a house and a car with VÂND signs popping on the words
  <g>
    <Blocks id="c24" t={t} mood="noon" />
    {on(since(f, 'casa', 0)) ? <g transform={`translate(300 820) scale(${popIn(since(f, 'casa', 0), 6)})`}><rect x={-130} y={-130} width={260} height={90} rx={8} fill="#FFD23F" stroke={INK} strokeWidth={6} /><text y={-68} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={INK}>VÂND CASA</text></g> : null}
    {on(since(f, 'mașina', 0)) ? <g><Car x={760} y={1240} s={1} c="#C8402E" /><g transform={`translate(760 1000) scale(${popIn(since(f, 'mașina', 0), 6)})`}><rect x={-150} y={-60} width={300} height={90} rx={8} fill="#FFD23F" stroke={INK} strokeWidth={6} /><text y={2} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill={INK}>VÂND MAȘINA</text></g></g> : null}
  </g>
);
export const S25: S = ({ t }) => (   // "vaca": the cow, for sale
  <g>
    <Sky id="c25" mood="warm" sunX={820} sunY={420} />
    <rect x={-300} y={1100} width={W + 600} height={900} fill="#5A7A3A" />
    <Cow x={600} y={1150} s={1.2} tag />
    <Burst t={t - 4} text="ȘI VACA!" x={540} y={360} size={90} color="#FF8A1A" />
  </g>
);
export const S26: S = ({ t }) => (   // "la început chiar mergea": a man counting a big stack at his kitchen table, delighted
  <g>
    <BG c="#3A2A2A" />
    <rect x={80} y={330} width={260} height={300} rx={8} fill="#1A2040" stroke="#6A4A3A" strokeWidth={14} />
    <Glow x={700} y={500} r={400} kind="warm" o={0.4} />
    <rect x={-300} y={1050} width={W + 600} height={60} fill="#6A4A2A" stroke={INK} strokeWidth={6} /><rect x={-300} y={1110} width={W + 600} height={900} fill="#2A1A1A" />
    <Man x={540} feet={1400} s={2} mood="warm" t={t} g="vote" hat="none" e="happy" />
    <Stack x={300} y={1040} n={10} s={0.8} /><Stack x={800} y={1040} n={12} s={0.8} />
    <Txt x={540} y={300} s={80} c={LEU}>CHIAR MERGEA!</Txt>
  </g>
);
export const S27: S = ({ t, f }) => (   // "le spuneau tuturor vecinilor": balconies of a block, neighbours leaning out, speech bubbles
  <g>
    <BG c="#2A2E3A" />
    <rect x={60} y={200} width={960} height={1000} fill="#5A6474" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => { const x = 140 + c * 310, y = 300 + r * 230; const k = clamp((t - (r * 3 + c) * 2) / 8);
      return <g key={`${r}${c}`}><rect x={x - 100} y={y} width={200} height={140} fill="#FFD27A" opacity={0.8} /><rect x={x - 120} y={y + 120} width={240} height={60} fill="#4A5464" stroke={INK} strokeWidth={5} />
        {k > 0 ? <g transform={`translate(${x} ${y + 120})`}><circle cy={-40} r={34 * k} fill="#140E20" stroke="#C9A2FF" strokeWidth={3} />{(r + c) % 2 ? <g transform={`translate(70 -110) scale(${k})`}><rect x={-60} y={-36} width={120} height={60} rx={16} fill="#FFF" stroke={INK} strokeWidth={4} /><text y={6} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill={LEU_D}>x8!</text></g> : null}</g> : null}</g>; }))}
  </g>
);
export const S28: S = ({ t }) => <MascotShot t={t} pose="notes" id="m28" line="DE UNDE?" lineC="#FF7A5A" />;   // "Dar de unde veneau banii ăia, mă?"
export const S29: S = ({ t }) => (   // "Din buzunarul celor care veneau după ei": a hand taking cash from the next man's pocket
  <g>
    <BG c="#1E1830" />
    <Man x={700} feet={1700} s={2.6} mood={N} t={t} g="stand" hat="cap" e="happy" />
    <rect x={560} y={1000} width={160} height={140} rx={10} fill="#2A2238" stroke="#C9A2FF" strokeWidth={4} />
    <g transform={`translate(${lerp(-100, 540, easeOut(clamp(t / 20)))} ${lerp(1000, 1020, clamp(t / 30))})`}><path d="M -400 30 L 0 0" stroke="#140E20" strokeWidth={60} strokeLinecap="round" />{t > 22 ? <Bill x={-60} y={-30} s={0.6} rot={-20} /> : null}</g>
    <Txt x={540} y={360} s={66} c="#FF7A5A">BANII CELOR NOI</Txt>
  </g>
);
export const S30: S = ({ t, f }) => (   // "Banii noilor plăteau banii vechilor": the pyramid, money flowing up
  <g>
    <BG c="#1A1430" />
    <Pyramid t={t} rows={6} y={1120} />
    <Txt x={260} y={460} s={48} c={GOLD}>VECHII ↑</Txt><Txt x={540} y={1220} s={48} c="#EAF2FF">NOII PLĂTESC</Txt>
  </g>
);
export const S31: S = ({ t }) => (   // "Asta se cheamă piramidă": Nea Vasile twirling his moustache before a glowing pyramid
  <g>
    <Stage t={t} id="m31" light={0.9} />
    <g opacity={0.5} transform="translate(0 -120)"><Pyramid t={t} rows={5} y={900} flow={0} /></g>
    <Mascot pose="mustache" t={t} x={540} />
    <Punch t={t - 3} lines={['PIRAMIDĂ']} y={210} size={110} color={GOLD} />
  </g>
);
export const S32: S = ({ t }) => (   // "Merge perfect... până nu mai vine nimeni": the pyramid needs more rows, the bottom thins out
  <g>
    <BG c="#1A1430" />
    <g transform={`translate(540 0) scale(${lerp(1, 0.75, clamp(t / 50))}) translate(-540 0)`}><Pyramid t={t} rows={8} y={1250} empty={Math.floor(clamp(t / 50) * 2)} /></g>
    <Txt x={540} y={320} s={60} c="#FFF">TREBUIE TOT MAI MULȚI</Txt>
  </g>
);
export const S33: S = ({ t }) => (   // "nimeni": the pyramid crumbles
  <g><BG c="#2A0E1A" /><Pyramid t={t} rows={7} y={1150} crumble={easeOut(clamp(t / 24))} /><Txt x={540} y={340} s={90} c={RED}>NIMENI!</Txt></g>
);
export const S34: S = ({ t }) => (   // "Și în 1994": the calendar, red
  <g><BG c="#2A1018" /><Rays x={540} y={300} t={t} o={0.16} n={8} spread={120} dir={90} color="#FF5A4A" /><Calendar t={t} day="1" month="APRILIE" year="1994" x={540} y={700} /></g>
);
export const S35: S = ({ t }) => (   // "gata. Plățile se opresc": the payment ledger stamped STOP
  <g>
    <BG c="#241A30" />
    <g transform="translate(540 740) rotate(2)"><rect x={-320} y={-400} width={640} height={800} fill="#F2EEE4" stroke={INK} strokeWidth={8} /><text y={-320} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={INK}>PLĂȚI</text>{Array.from({ length: 10 }, (_, i) => <g key={i}><rect x={-270} y={-250 + i * 56} width={300} height={14} fill="#B8B0A0" /><text x={240} y={-236 + i * 56} textAnchor="end" fontFamily={FONT.ui} fontSize={30} fill={i < 6 ? LEU_D : '#B8B0A0'}>{i < 6 ? '8.000' : '—'}</text></g>)}</g>
    <Stamp t={t - 6} x={540} y={780} text="STOP" rot={-14} size={150} />
  </g>
);
export const S36: S = ({ t }) => (   // "Ghișeele se închid": the shutter slams down
  <g><BG c="#160E22" /><Ghiseu t={t} y={820} shut={easeOut(clamp((t - 4) / 10))} glow={t < 14} /></g>
);
export const S37: S = ({ t }) => (   // "Oamenii stau ... în fața unei uși încuiate": a crowd before a chained door, rain
  <g>
    <BG c="#1E1A2A" />
    <rect x={300} y={360} width={480} height={760} fill="#4A4A5A" stroke={INK} strokeWidth={10} />
    <path d="M 300 700 L 780 760 M 300 760 L 780 700" stroke="#9A9AA8" strokeWidth={16} /><rect x={500} y={690} width={80} height={90} rx={10} fill="#C8A040" stroke={INK} strokeWidth={6} />
    <rect x={-300} y={1120} width={W + 600} height={900} fill="#2A2638" />
    <Crowd mood={N} t={t} n={7} x0={40} x1={1040} feet={1500} s={1.1} seed={5} e="sad" flip />
    {Array.from({ length: 30 }, (_, i) => { const x = random(`rn${i}`) * 1080, y = ((t * 30 + random(`ry${i}`) * 1900) % 1900); return <path key={i} d={`M ${x} ${y} l -8 40`} stroke="#9FB8E8" strokeWidth={3} opacity={0.5} />; })}
  </g>
);
export const S38: S = ({ t }) => (   // "cu chitanța în mână": the receipt in a trembling hand
  <g><BG c="#1A1428" /><Glow x={540} y={700} r={500} kind="cool" o={0.3} /><Receipt x={540} y={720} s={1.4} rot={-4} shake={4} t={t} /><path d="M 380 1200 L 470 900" stroke="#E8B898" strokeWidth={90} strokeLinecap="round" /></g>
);
export const S39: S = ({ t }) => <MascotShot t={t} pose="facepalm" id="m39" light={0.6} line="AU PIERDUT TOT" lineC="#FF7A5A" />;   // "Milioane de oameni au pierdut tot"
export const S40: S = ({ t }) => (   // "s-au evaporat sute de milioane de dolari": bills turning to smoke
  <g>
    <BG c="#1E1A2A" />
    {Array.from({ length: 10 }, (_, i) => { const k = clamp((t - i * 3) / 30); const x = 200 + (i % 5) * 170, y = 820 + Math.floor(i / 5) * 200 - k * 400; return <g key={i} opacity={1 - k}><Bill x={x} y={y} s={0.8} rot={i * 20 + k * 90} /></g>; })}
    {Array.from({ length: 8 }, (_, i) => <Smoke key={i} x={200 + (i % 4) * 230} y={900} t={t + i * 30} s={1.3} c="#8A8A9A" />)}
    <Txt x={540} y={360} s={64} c={GOLD}>SUTE DE MILIOANE $</Txt>
  </g>
);
export const S41: S = ({ t }) => (   // "șeful jocului a luat câțiva ani de pușcărie": a suited silhouette behind bars
  <g>
    <BG c="#1A1626" />
    <Man x={540} feet={1250} s={1.7} mood={N} t={t} g="stand" hat="none" e="sad" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={20 + i * 125} y={-100} width={26} height={1400} fill="#5A5A6A" stroke={INK} strokeWidth={4} />)}
    <rect x={-100} y={300} width={1300} height={30} fill="#5A5A6A" />
    <Txt x={540} y={420} s={74} c={GOLD}>CÂȚIVA ANI</Txt>
  </g>
);
const Card: React.FC<{ t: number; label: string; children: React.ReactNode }> = ({ t, label, children }) => (
  <g transform={`translate(540 720) scale(${popIn(t, 6)})`}>
    <rect x={-260} y={-280} width={520} height={560} rx={40} fill="#2A2240" stroke={GOLD} strokeWidth={8} />
    {children}
    <text y={220} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#FFF">{label}</text>
  </g>
);
export const S42: S = ({ t }) => (   // recap 1: the too-good promise
  <g><BG c="#1E1830" /><Txt x={540} y={330} s={80} c={GOLD}>RECAPITULĂM</Txt><Card t={t} label="PREA FRUMOS"><text y={40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={220} fill={LEU} stroke={INK} strokeWidth={10} paintOrder="stroke">x8</text></Card></g>
);
export const S43: S = ({ t }) => (   // recap 2: queues for kilometres
  <g><BG c="#241A36" /><Card t={t} label="COZI DE KM">{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-200 + i * 50} ${-20 + Math.sin(i) * 20})`}><circle cy={-50} r={18} fill="#140E20" stroke="#C9A2FF" strokeWidth={3} /><rect x={-18} y={-30} width={36} height={60} rx={10} fill="#140E20" stroke="#C9A2FF" strokeWidth={3} /></g>)}</Card></g>
);
export const S44: S = ({ t }) => (   // recap 3: a paper pyramid that folds
  <g><BG c="#2A1220" /><Card t={t} label="PIRAMIDĂ DE HÂRTIE"><g transform={`translate(0 ${60 + clamp((t - 20) / 20) * 40}) scale(1 ${1 - clamp((t - 20) / 20) * 0.6})`}><path d="M -180 80 L 0 -200 L 180 80 Z" fill="#F2EEE4" stroke={INK} strokeWidth={6} /><path d="M 0 -200 L 0 80 M -90 -60 L 90 -60" stroke="#B8B0A0" strokeWidth={4} /></g></Card></g>
);
export const S45: S = ({ t }) => (   // "Data viitoare când un cunoscut îți zice": a phone, a chat message arrives
  <g><BG c="#2A2E3A" /><Glow x={540} y={740} r={500} kind="cool" o={0.4} /><Phone t={t} lines={['Frate, am o afacere!', 'Intri cu 1000...']} /></g>
);
export const S50: S = ({ t }) => (   // "că-ți dublezi banii în trei luni": the third message, glowing red
  <g><BG c="#2A1018" /><Phone t={t + 30} lines={['Frate, am o afacere!', 'Intri cu 1000...', 'Dublezi în 3 luni!!']} s={1.05} /><Glow x={540} y={740} r={500} kind="red" o={0.35} /></g>
);
export const S46: S = ({ t }) => (   // "fugi": a man runs out of frame, the phone left behind
  <g>
    <Blocks id="c46" t={t} mood={N} />
    <Man x={lerp(540, 1300, clamp(t / 22))} feet={1250} s={1.4} mood={N} t={t} g="run" hat="none" e="scared" />
    <Burst t={t} text="FUGI!" x={540} y={420} size={130} color={RED} />
  </g>
);
export const S47: S = ({ t }) => <MascotShot t={t} pose="thumbs2" id="m47" line="ASTA E PE BUNE" />;   // "Asta e pe bune."
export const S48: S = ({ t }) => (   // "Dă follow pentru mai multe povești nebune": a follow button over the night queue
  <g>
    <Sky id="c48" mood="warm" sunX={540} sunY={520} />
    <City mood="warm" />
    <g transform={`translate(540 760) scale(${popIn(t, 6) * (1 + 0.04 * Math.sin(t * 0.3))})`}><rect x={-260} y={-80} width={520} height={160} rx={80} fill={RED} stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#FFF">FOLLOW</text></g>
    <Txt x={540} y={1000} s={58} c="#FFF">POVEȘTI NEBUNE DIN ISTORIE</Txt>
  </g>
);
export const S49: S = ({ t }) => <MascotShot t={t} pose="wave" id="m49" line="HAI, PA!" />;   // "Hai, pa!"
