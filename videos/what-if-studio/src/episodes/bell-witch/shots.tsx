import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import { Rig, walk } from '../rig-test/rig';
import { W, INK, EMBER, EMBER2, BONE, scr, clamp, lerp, eout, popIn, Bg, Stars, Moon, Glow, Title, Tag, Candle } from '../baba-yaga/kit';
import { Rays } from '../great-stink/shots';
import { Mountains, Cloud, Hills, Oak, Fir, BareTree, House, Crate, Barrel, Rock, Fence } from '../scene-kit';
import words from './words.json';

// "The Bell Witch" (Grimfolk dark legends, part 9): Adams, Tennessee, 1817-1821. Built on the detailed scenery kit
// (scene-kit: hills, oaks, firs, the Bell farmhouse, fences, rocks, barrels). Night = indigo and moon blue, the witch
// "Kate" a pale spectral mist with glowing eyes, candle amber indoors, red only on danger.

type S = React.FC<ShotProps>;
const SPEC = '#BFE6FF', SPEC2 = '#7FB8E0', RED = '#D0283A', GOLD = '#F2C25A', MOONC = '#E8F0F8', LOG = '#5A3A22', LOG2 = '#6E4A2C';
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type TP = React.ComponentProps<typeof Toon>;
const T: React.FC<TP> = (p) => <Toon detail iris="#5A4A3A" {...p} />;
const JOHN: Partial<TP> = { kind: 'coat', hair: 'beard', accent: '#6A4A2A', seed: 'john' };
const BETSY: Partial<TP> = { kind: 'dress', hair: 'long', accent: '#4A6A9A', seed: 'betsy' };

// ---------------------------------------------------------------- kit
/** A curling strand of mist. */
const Wisp: React.FC<{ x: number; y: number; t: number; s?: number; c?: string; o?: number; seed: string; len?: number }> = ({ x, y, t, s = 1, c = SPEC, o = 0.5, seed, len = 300 }) => {
  const ph = random(seed) * 6;
  const d = `M 0 0 C ${60 + Math.sin(t * 0.07 + ph) * 40} ${-len * 0.3} ${-60 + Math.cos(t * 0.06 + ph) * 50} ${-len * 0.6} ${Math.sin(t * 0.05 + ph) * 40} ${-len}`;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d={d} stroke={c} strokeWidth={40} fill="none" strokeLinecap="round" filter="url(#gsB6)" opacity={0.5} />
    <path d={d} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>;
};
/** "Kate", the Bell Witch: a hooded spectral hag of mist, hollow face with glowing eyes, bony hands, trailing wisps. */
const Kate: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; reach?: number; eye?: string; mouth?: number }> = ({ x, y, s = 1, t, o = 1, reach = 0, eye = SPEC, mouth = 0 }) => {
  const bob = Math.sin(t * 0.08) * 12, sw = Math.sin(t * 0.05) * 20;
  const hand = (side: number) => {
    const ax = side * lerp(150, 260, reach), ay = lerp(-240, -380, reach);
    return <g transform={`translate(${ax} ${ay}) rotate(${side * lerp(20, -30, reach)}) scale(${side} 1)`}>
      <path d="M -20 0 Q 0 -30 30 -20 L 34 10 Q 10 20 -16 14 Z" fill="#DDEFFA" opacity={0.85} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${26 - i * 4} ${-14 + i * 8} q 40 ${-20 + i * 8} 70 ${-6 + i * 12}`} stroke="#DDEFFA" strokeWidth={7 - i} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={96 - i * 4} cy={-20 + i * 14} r={3} fill="#FFFFFF" />)}
    </g>;
  };
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={-300} rx={330} ry={420} fill={SPEC} opacity={0.12} filter="url(#gsB48)" style={scr} />
      {/* robe of mist, ending in tattered wisps */}
      <path d={`M -90 -560 Q -170 -520 -190 -360 Q -220 -150 -260 40 Q -200 10 -170 70 Q -120 0 -80 90 Q -40 10 0 100 Q 40 10 80 90 Q 120 0 170 70 Q 200 10 ${260 + sw} 40 Q 220 -150 190 -360 Q 170 -520 90 -560 Z`}
        fill={SPEC} opacity={0.28} />
      <path d={`M -90 -560 Q -170 -520 -190 -360 Q -220 -150 -260 40 Q -200 10 -170 70 Q -120 0 -80 90 Q -40 10 0 100 Q 40 10 80 90 Q 120 0 170 70 Q 200 10 ${260 + sw} 40 Q 220 -150 190 -360 Q 170 -520 90 -560 Z`}
        fill="none" stroke="#E8F6FF" strokeWidth={5} opacity={0.7} />
      {[-120, -40, 40, 120].map((k, i) => <path key={i} d={`M ${k} -420 Q ${k * 1.3 + Math.sin(t * 0.06 + i) * 20} -150 ${k * 1.5} 60`} stroke="#E8F6FF" strokeWidth={3} fill="none" opacity={0.35} />)}
      {[0, 1, 2, 3, 4].map((i) => <Wisp key={i} x={-200 + i * 100} y={120} t={t} s={0.6} seed={`kw${i}`} o={0.35} len={-200} />)}
      {/* hood */}
      <path d="M -150 -560 Q -160 -760 0 -790 Q 160 -760 150 -560 Q 120 -470 0 -460 Q -120 -470 -150 -560 Z" fill={SPEC} opacity={0.4} stroke="#E8F6FF" strokeWidth={5} />
      <path d="M -100 -580 Q -100 -720 0 -730 Q 100 -720 100 -580 Q 80 -500 0 -496 Q -80 -500 -100 -580 Z" fill="#0A1420" opacity={0.85} />
      {/* face: sunken cheeks, glowing eyes, open mouth */}
      <path d="M -62 -640 Q -40 -664 -16 -640 M 16 -640 Q 40 -664 62 -640" stroke="#C8E4F4" strokeWidth={4} fill="none" opacity={0.6} />
      {[-38, 38].map((ex) => <g key={ex}><circle cx={ex} cy={-622} r={30} fill={eye} opacity={0.35} filter="url(#gsB6)" /><ellipse cx={ex} cy={-622} rx={15} ry={11} fill={eye} /><circle cx={ex} cy={-622} r={5} fill="#FFFFFF" /></g>)}
      <path d="M -20 -590 Q 0 -570 20 -590" stroke="#C8E4F4" strokeWidth={3} fill="none" opacity={0.6} />
      <ellipse cx={0} cy={-548} rx={22} ry={8 + mouth * 26} fill="#02060A" stroke="#C8E4F4" strokeWidth={3} opacity={0.9} />
      {/* long silver hair spilling from the hood */}
      {[-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`${sd}${i}`} d={`M ${sd * (80 + i * 12)} -600 Q ${sd * (120 + i * 16) + Math.sin(t * 0.07 + i) * 10} -470 ${sd * (100 + i * 20)} -330`} stroke="#DDEFFA" strokeWidth={4} fill="none" opacity={0.6} />))}
      {hand(-1)}{hand(1)}
    </g>
  );
};
/** Two glowing eyes in the dark. */
const Eyes: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; t: number }> = ({ x, y, s = 1, c = SPEC, o = 1, t }) => {
  const bl = (t % 90) > 84 ? 0.15 : 1;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[-50, 50].map((ex) => <g key={ex}><circle cx={ex} cy={0} r={46} fill={c} opacity={0.35} filter="url(#gsB6)" /><ellipse cx={ex} cy={0} rx={24} ry={17 * bl} fill={c} /><ellipse cx={ex} cy={0} rx={6} ry={12 * bl} fill="#0A1420" /></g>)}
  </g>;
};
/** A rounded log wall (each log a cylinder with a highlight, mud chinking between, round end cuts at a corner). */
const LogWall: React.FC<{ t: number; floor?: number; dark?: number; fire?: number; corner?: number }> = ({ t, floor = 1300, dark = 0, fire = 0, corner }) => (
  <g>
    <defs><linearGradient id="bwLog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A6240" /><stop offset="0.35" stopColor={LOG2} /><stop offset="1" stopColor="#2E1C10" /></linearGradient></defs>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#3A2A1C" />
    {Array.from({ length: 22 }, (_, i) => { const y = floor - 80 - i * 74; return <g key={i}>
      <rect x={-300} y={y - 6} width={W + 600} height={14} fill="#8A7A60" opacity={0.7} />
      <rect x={-300} y={y} width={W + 600} height={66} rx={33} fill="url(#bwLog)" />
      {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M ${-200 + k * 380 + random(`lg${i}${k}`) * 120} ${y + 24 + random(`lh${i}${k}`) * 20} q 60 -6 120 2`} stroke="#2E1C10" strokeWidth={2} fill="none" opacity={0.6} />)}
      {random(`kn${i}`) > 0.6 ? <ellipse cx={random(`kx${i}`) * 1080} cy={y + 34} rx={10} ry={7} fill="#3A2414" /> : null}
    </g>; })}
    {corner !== undefined ? Array.from({ length: 22 }, (_, i) => <g key={i}><circle cx={corner} cy={floor - 47 - i * 74} r={34} fill="#9A7A52" stroke="#3A2414" strokeWidth={3} /><circle cx={corner} cy={floor - 47 - i * 74} r={20} fill="none" stroke="#7A5A38" strokeWidth={2} /><circle cx={corner} cy={floor - 47 - i * 74} r={8} fill="none" stroke="#7A5A38" strokeWidth={2} /></g>) : null}
    {/* plank floor */}
    <rect x={-300} y={floor} width={W + 600} height={900} fill="#4A3220" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${540 + (i - 6) * 70} ${floor} L ${540 + (i - 6) * 260} ${floor + 900}`} stroke="#2E1E12" strokeWidth={3} />)}
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-300} y1={floor + 40 + i * i * 40} x2={1380} y2={floor + 40 + i * i * 40} stroke="#3A2618" strokeWidth={2} opacity={0.5} />)}
    {fire > 0 ? <Glow x={540} y={floor - 300} r={700} c={EMBER} o={0.18 * fire + Math.sin(t * 0.4) * 0.03} /> : null}
    {dark > 0 ? <rect x={-300} y={-300} width={W + 600} height={2500} fill="#04081A" opacity={dark} /> : null}
  </g>
);
/** A rope bed with turned posts, a patchwork quilt and a pillow; `quilt` (0..1) lifts the quilt off. */
const Bed: React.FC<{ x: number; y: number; s?: number; quilt?: number; t?: number; children?: React.ReactNode }> = ({ x, y, s = 1, quilt = 0, t = 0, children }) => {
  const post = (px: number, h: number) => <g><rect x={px - 14} y={-h} width={28} height={h} rx={10} fill="#6A4428" stroke={INK} strokeWidth={4} />
    {[0.25, 0.55, 0.85].map((k) => <ellipse key={k} cx={px} cy={-h * k} rx={20} ry={10} fill="#7A5434" stroke={INK} strokeWidth={3} />)}<circle cx={px} cy={-h - 12} r={18} fill="#7A5434" stroke={INK} strokeWidth={4} /></g>;
  const qy = -lerp(0, 520, eout(quilt)), qr = lerp(0, -18, quilt) + Math.sin(t * 0.3) * 6 * quilt;
  const cols = ['#9A3A3A', '#3A5A8A', '#C8A050', '#4A7A4A', '#8A5A8A', '#D8C8A8'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {post(-340, 330)}
      <rect x={-340} y={-170} width={680} height={70} rx={10} fill="#6A4428" stroke={INK} strokeWidth={5} />
      <rect x={-330} y={-230} width={660} height={70} rx={30} fill="#E8DCC4" stroke={INK} strokeWidth={4} />
      <path d="M -320 -250 Q -330 -300 -260 -300 L -150 -296 Q -110 -290 -120 -244 Q -200 -230 -320 -250 Z" fill="#F4ECDC" stroke={INK} strokeWidth={4} />
      {children}
      <g transform={`translate(60 ${qy}) rotate(${qr})`}>
        <rect x={-300} y={-250} width={600} height={150} rx={20} fill="#D8C8A8" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-290 + (i % 6) * 97} y={-242 + Math.floor(i / 6) * 68} width={92} height={64} fill={cols[(i * 5) % 6]} stroke="#F4ECDC" strokeWidth={3} strokeDasharray="6 5" />)}
        <path d="M -300 -110 Q -310 -40 -290 -20 M 300 -110 Q 312 -40 290 -20" stroke="#D8C8A8" strokeWidth={14} fill="none" />
      </g>
      {post(340, 260)}
      {[-340, 340].map((px) => <ellipse key={px} cx={px} cy={4} rx={40} ry={10} fill="#000" opacity={0.3} />)}
    </g>
  );
};
/** A small glass vial with a cork, dark liquid, a highlight and a faint sick glow. */
const Bottle: React.FC<{ x: number; y: number; s?: number; t: number; glow?: number; tilt?: number }> = ({ x, y, s = 1, t, glow = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    {glow > 0 ? <circle cx={0} cy={-80} r={120} fill="#6AE08A" opacity={0.18 * glow + Math.sin(t * 0.2) * 0.04} filter="url(#gsB48)" style={scr} /> : null}
    <path d="M -22 -170 L 22 -170 L 22 -130 Q 60 -110 60 -60 L 60 -14 Q 60 0 46 0 L -46 0 Q -60 0 -60 -14 L -60 -60 Q -60 -110 -22 -130 Z" fill="#C8E4E8" opacity={0.35} stroke="#E8F4F8" strokeWidth={5} />
    <path d="M -56 -64 Q -40 -76 0 -70 Q 40 -64 56 -74 L 56 -14 Q 56 -4 44 -4 L -44 -4 Q -56 -4 -56 -14 Z" fill="#1A2A18" />
    <path d="M -56 -64 Q -40 -76 0 -70 Q 40 -64 56 -74" stroke="#5A8A5A" strokeWidth={3} fill="none" />
    <rect x={-26} y={-210} width={52} height={46} rx={8} fill="#B08A5A" stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((i) => <line key={i} x1={-20} y1={-200 + i * 14} x2={20} y2={-200 + i * 14} stroke="#8A6A40" strokeWidth={2} />)}
    <path d="M -40 -100 Q -46 -60 -40 -20" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={70} ry={10} fill="#000" opacity={0.3} />
  </g>
);
/** A bedside table with turned legs and a drawer. */
const Stand: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-110, 110].map((lx) => <g key={lx}><rect x={lx - 12} y={-260} width={24} height={260} rx={8} fill="#5A3A22" stroke={INK} strokeWidth={4} /><ellipse cx={lx} cy={-150} rx={18} ry={9} fill="#6A4428" stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-150} y={-330} width={300} height={90} rx={6} fill="#6A4428" stroke={INK} strokeWidth={5} />
    <rect x={-110} y={-312} width={220} height={54} rx={4} fill="#5A3A22" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-285} r={8} fill={GOLD} stroke={INK} strokeWidth={2} />
    <rect x={-170} y={-350} width={340} height={26} rx={8} fill="#7A5434" stroke={INK} strokeWidth={5} />
  </g>
);
/** A rocking chair: curved rockers, spindle back, top rail; `rock` in degrees. */
const Rocker: React.FC<{ x: number; y: number; s?: number; rock?: number }> = ({ x, y, s = 1, rock = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rock} 0 0) scale(${s})`}>
    <path d="M -200 -20 Q 0 40 200 -20" stroke="#4A2E18" strokeWidth={18} fill="none" strokeLinecap="round" />
    {[-130, 110].map((lx) => <rect key={lx} x={lx - 10} y={-190} width={20} height={180} rx={6} fill="#5A3A22" stroke={INK} strokeWidth={3} />)}
    <rect x={-150} y={-210} width={290} height={34} rx={12} fill="#6A4428" stroke={INK} strokeWidth={4} />
    <rect x={-150} y={-520} width={22} height={330} rx={8} fill="#5A3A22" stroke={INK} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-120 + i * 18} y={-500} width={10} height={300} rx={4} fill="#6A4428" stroke={INK} strokeWidth={2} transform={`rotate(${-8 + i * 0} -120 -200)`} />)}
    <path d="M -170 -540 Q -110 -580 -40 -530" stroke="#6A4428" strokeWidth={26} fill="none" strokeLinecap="round" />
  </g>
);
/** A row of corn stalks with leaves, tassels and ears. */
const Corn: React.FC<{ y: number; t: number; s?: number; n?: number; id: string; c?: string; x0?: number; dx?: number }> = ({ y, t, s = 1, n = 9, id, c = '#5A7A2A', x0 = -60, dx = 140 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = x0 + i * dx + random(`cx${id}${i}`) * 30, h = (420 + random(`ch${id}${i}`) * 120) * s, sw = Math.sin(t * 0.06 + i) * 8;
    return <g key={i} transform={`translate(${x} ${y})`}>
      <path d={`M 0 0 Q ${sw / 2} ${-h / 2} ${sw} ${-h}`} stroke={c} strokeWidth={12 * s} fill="none" strokeLinecap="round" />
      {[0.25, 0.45, 0.65, 0.8].map((k, j) => { const sd = j % 2 ? 1 : -1; return <path key={j} d={`M ${sw * k} ${-h * k} q ${sd * 80 * s} ${-40 * s} ${sd * 150 * s} ${30 * s} q ${-sd * 60 * s} ${-30 * s} ${-sd * 150 * s} ${-26 * s}`} fill={j % 2 ? c : '#6A8A34'} stroke="#2A3A12" strokeWidth={2} />; })}
      <g transform={`translate(${sw * 0.55} ${-h * 0.55}) rotate(20)`}><ellipse cx={14} cy={0} rx={14 * s} ry={44 * s} fill="#D8B848" stroke="#6A5A1A" strokeWidth={2} /><path d={`M 0 ${-40 * s} q 10 -20 30 -10`} stroke="#C8A070" strokeWidth={3} fill="none" /><path d={`M -4 ${44 * s} q 14 -50 34 -80`} fill="#7A9A3A" /></g>
      {[-1, 0, 1].map((k) => <path key={k} d={`M ${sw} ${-h} q ${k * 20} -30 ${k * 30} -50`} stroke="#C8A848" strokeWidth={4} fill="none" />)}
    </g>; })}</g>
);
/** The strange beast of 1817: the body of a dark hound with the head of a rabbit (long ears, red eyes). */
const Beast: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean; o?: number; head?: boolean }> = ({ x, y, s = 1, t, flip, o = 1, head = true }) => {
  const st = Math.sin(t * 0.2) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={220} ry={20} fill="#000" opacity={0.3} />
      {/* legs */}
      {[[-140, 1], [-90, -1], [110, 1], [150, -1]].map(([lx, k], i) => <path key={i} d={`M ${lx} -150 Q ${lx + 10} -80 ${lx + st * k} -30 L ${lx + 4 + st * k} 0 L ${lx + 34 + st * k} 0`} stroke="#14100E" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      {/* body: deep chest, tucked belly, ribs */}
      <path d="M -190 -220 Q -230 -170 -180 -120 Q -60 -90 60 -120 Q 140 -110 180 -150 Q 210 -230 150 -260 Q 40 -280 -80 -260 Q -160 -250 -190 -220 Z" fill="#1A1410" stroke="#3A3028" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${60 + i * 24} -250 Q ${70 + i * 24} -200 ${56 + i * 24} -150`} stroke="#2E2620" strokeWidth={3} fill="none" />)}
      <path d="M -190 -220 Q -260 -260 -300 -200 Q -270 -230 -240 -190" fill="#1A1410" stroke="#3A3028" strokeWidth={3} />
      {head ? <g transform="translate(190 -250)">
        {/* neck and rabbit head */}
        <path d="M -40 10 Q 0 -60 40 -70 L 70 -30 Q 30 20 -10 40 Z" fill="#1A1410" />
        <ellipse cx={70} cy={-70} rx={62} ry={46} fill="#5A4A3C" stroke="#2A2018" strokeWidth={4} />
        <ellipse cx={120} cy={-56} rx={26} ry={22} fill="#6A5A4A" />
        <circle cx={142} cy={-62} r={7} fill="#E0A0A0" />
        <path d="M 120 -42 Q 126 -32 134 -40 M 120 -42 Q 114 -30 106 -38" stroke="#2A2018" strokeWidth={3} fill="none" />
        {[-1, 0, 1].map((k) => <line key={k} x1={132} y1={-50 + k * 6} x2={180} y2={-56 + k * 12} stroke="#D8D0C8" strokeWidth={2} />)}
        <circle cx={82} cy={-86} r={14} fill={RED} /><circle cx={82} cy={-86} r={30} fill={RED} opacity={0.3} filter="url(#gsB6)" /><circle cx={86} cy={-90} r={4} fill="#FFF" />
        {/* long ears */}
        <path d={`M 40 -100 Q ${20 + st} -260 ${50 + st} -280 Q 80 -260 66 -110 Z`} fill="#5A4A3C" stroke="#2A2018" strokeWidth={4} />
        <path d={`M 46 -110 Q ${36 + st} -240 ${52 + st} -260 Q 66 -240 60 -116 Z`} fill="#C89090" />
        <path d={`M 66 -104 Q ${80 + st} -240 ${116 + st} -250 Q 130 -220 86 -100 Z`} fill="#4A3C30" stroke="#2A2018" strokeWidth={4} />
      </g> : null}
    </g>
  );
};
/** A flintlock musket (for `hold`). */
const Musket: React.FC<{ fire?: number }> = ({ fire = 0 }) => (
  <g transform="rotate(-8)">
    <path d="M -90 10 L -10 -6 L 200 -14 L 200 -4 L 0 10 L -80 36 Z" fill="#5A3A22" stroke={INK} strokeWidth={3} />
    <rect x={0} y={-18} width={260} height={9} fill="#5A5A60" stroke={INK} strokeWidth={2} />
    {fire > 0 ? <g transform="translate(270 -14)" opacity={fire}><circle r={50} fill="#FFE8A0" filter="url(#gsB6)" /><path d="M 0 0 L 90 -30 L 60 0 L 100 26 Z" fill="#FFC860" /><circle cx={60} cy={-10} r={60} fill="#C8C0B8" opacity={0.6} /></g> : null}
  </g>
);
/** A heavy iron chain lying in an S-curve; each link a rounded ring. */
const Chain: React.FC<{ x: number; y: number; s?: number; n?: number; t: number; drag?: number }> = ({ x, y, s = 1, n = 14, t, drag = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => { const px = i * 56 - drag, py = Math.sin(i * 0.6 + t * 0.05) * 26; const vert = i % 2 === 1;
      return <g key={i} transform={`translate(${px} ${py})`}>{vert ? <rect x={-30} y={-6} width={60} height={12} rx={6} fill="#2A2A30" stroke="#8A8A94" strokeWidth={4} />
        : <g><ellipse cx={0} cy={0} rx={36} ry={20} fill="none" stroke="#2A2A30" strokeWidth={14} /><ellipse cx={0} cy={0} rx={36} ry={20} fill="none" stroke="#9A9AA4" strokeWidth={5} /><path d="M -24 -12 Q 0 -20 24 -12" stroke="#E0E0E8" strokeWidth={3} fill="none" /></g>}</g>; })}
  </g>
);
/** Speech bubble with rounded corners. */
const Bubble: React.FC<{ t: number; x: number; y: number; lines: string[]; size?: number; c?: string; ghost?: boolean; tail?: number }> = ({ t, x, y, lines, size = 64, c = INK, ghost, tail = -1 }) => {
  if (t < 0) return null;
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + 90, h = lines.length * size * 1.1 + 60;
  return <g transform={`translate(${x} ${y}) scale(${popIn(t)})`}>
    {ghost ? <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={60} fill={SPEC} opacity={0.3} filter="url(#gsB6)" /> : null}
    <path d={`M ${tail * 40} ${h / 2 - 2} L ${tail * 120} ${h / 2 + 90} L ${tail * 110} ${h / 2 - 2} Z`} fill={ghost ? '#E8F6FF' : '#FFFFFF'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={50} fill={ghost ? '#E8F6FF' : '#FFFFFF'} stroke={INK} strokeWidth={6} />
    <path d={`M ${tail * 46} ${h / 2 - 4} L ${tail * 104} ${h / 2 - 4}`} stroke={ghost ? '#E8F6FF' : '#FFFFFF'} strokeWidth={8} />
    {lines.map((l, i) => <text key={i} y={-h / 2 + 30 + size * 0.9 + i * size * 1.1} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={size} fill={c}>{l}</text>)}
  </g>;
};
/** Knock rings: arcs pulsing out from a point, with a word. */
const Knock: React.FC<{ x: number; y: number; t: number; every?: number; c?: string; word?: string; s?: number }> = ({ x, y, t, every = 14, c = '#FFFFFF', word = 'KNOCK', s = 1 }) => {
  const k = (t % every) / every, n = Math.floor(t / every);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {t >= 0 ? [0, 1, 2].map((i) => { const r = 40 + (k + i * 0.3) % 1 * 220; return <circle key={i} r={r} fill="none" stroke={c} strokeWidth={8} opacity={(1 - ((k + i * 0.3) % 1)) * 0.7} />; }) : null}
    {t >= 0 ? <text y={-60 - (n % 2) * 30} x={(n % 2 ? 1 : -1) * 120} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={80} fill={c} stroke={INK} strokeWidth={10} paintOrder="stroke" transform={`rotate(${n % 2 ? 8 : -8})`} opacity={k < 0.6 ? 1 : 0}>{word}</text> : null}
  </g>;
};
/** Musical notes drifting up. */
const Notes: React.FC<{ x: number; y: number; t: number; n?: number; c?: string; spread?: number }> = ({ x, y, t, n = 7, c = SPEC, spread = 400 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = ((t * 0.012 + i / n) % 1), nx = x + (random(`nx${i}`) - 0.5) * spread + Math.sin(t * 0.08 + i) * 30, ny = y - k * 700;
    return <g key={i} transform={`translate(${nx} ${ny}) rotate(${Math.sin(t * 0.1 + i) * 14}) scale(${1.2 + random(`ns${i}`) * 0.8})`} opacity={Math.sin(k * Math.PI)}>
      <circle cx={0} cy={0} r={30} fill={c} opacity={0.3} filter="url(#gsB6)" />
      <ellipse cx={0} cy={0} rx={16} ry={12} fill={c} transform="rotate(-20)" /><rect x={12} y={-70} width={6} height={70} fill={c} />
      {i % 2 ? <path d="M 18 -70 q 30 10 24 40" stroke={c} strokeWidth={6} fill="none" /> : <g><ellipse cx={50} cy={-10} rx={16} ry={12} fill={c} transform="rotate(-20 50 -10)" /><rect x={62} y={-80} width={6} height={70} fill={c} /><rect x={12} y={-80} width={56} height={12} fill={c} /></g>}
    </g>; })}</g>
);
/** A rounded gravestone with an engraved name, moss and grass at the foot. */
const Grave: React.FC<{ x: number; y: number; s?: number; name?: string[]; fresh?: boolean }> = ({ x, y, s = 1, name, fresh }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {fresh ? <path d="M -200 0 Q -180 -50 0 -56 Q 180 -50 200 0 Z" fill="#4A3424" stroke={INK} strokeWidth={4} /> : null}
    <path d="M -130 0 L -130 -300 Q -130 -420 0 -420 Q 130 -420 130 -300 L 130 0 Z" fill="#8A8A86" stroke={INK} strokeWidth={6} />
    <path d="M -130 -300 Q -130 -420 0 -420 Q 40 -420 70 -406 Q -60 -380 -90 -260 L -100 0 L -130 0 Z" fill="#A8A8A2" opacity={0.6} />
    <path d="M 100 -380 Q 130 -300 130 0 L 108 0 L 108 -300 Z" fill="#5A5A58" opacity={0.6} />
    <path d="M -40 -330 H 40 M 0 -370 V -260" stroke="#5A5A56" strokeWidth={10} strokeLinecap="round" />
    {name ? name.map((l, i) => <text key={i} y={-200 + i * 50} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={42} fill="#3A3A38">{l}</text>) : null}
    <path d="M -130 -60 Q -100 -90 -80 -50 Q -110 -30 -130 -40 Z" fill="#4A6A3A" opacity={0.8} />
    <path d="M 60 -120 q 20 -30 40 -10" stroke="#3A3A38" strokeWidth={3} fill="none" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-150 + i * 20} 4 q ${4 - (i % 3) * 4} -30 ${(i % 2 ? 8 : -6)} -44`} stroke="#3A5A2A" strokeWidth={5} fill="none" strokeLinecap="round" />)}
  </g>
);
/** A tabby cat sitting (or lying still when `down`). */
const Cat: React.FC<{ x: number; y: number; s?: number; t: number; down?: number; flip?: boolean }> = ({ x, y, s = 1, t, down = 0, flip }) => {
  const tail = Math.sin(t * 0.12) * 14 * (1 - down);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={150} ry={16} fill="#000" opacity={0.3} />
      <g transform={`rotate(${lerp(0, -82, eout(down))} 60 0)`}>
        <path d={`M 70 -10 Q 170 -10 ${170 + tail} -90 Q ${176 + tail} -120 ${160 + tail} -110`} stroke="#B8702E" strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M -70 0 Q -90 -120 -40 -190 Q 0 -230 50 -190 Q 100 -120 80 0 Z" fill="#C8803A" stroke="#5A3414" strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-60 + i * 4} ${-150 + i * 34} q 50 -14 ${120 - i * 6} 0`} stroke="#8A4A1A" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        <path d="M -40 0 L -40 -60 M 40 0 L 40 -60" stroke="#5A3414" strokeWidth={4} />
        <ellipse cx={-40} cy={-6} rx={26} ry={12} fill="#E8D0B0" stroke="#5A3414" strokeWidth={3} /><ellipse cx={40} cy={-6} rx={26} ry={12} fill="#E8D0B0" stroke="#5A3414" strokeWidth={3} />
        <g transform="translate(6 -230)">
          <path d="M -70 -10 L -76 -96 L -26 -60 Z M 70 -10 L 76 -96 L 26 -60 Z" fill="#C8803A" stroke="#5A3414" strokeWidth={5} strokeLinejoin="round" />
          <path d="M -62 -30 L -66 -78 L -38 -58 Z M 62 -30 L 66 -78 L 38 -58 Z" fill="#E8A8A0" />
          <ellipse cx={0} cy={0} rx={82} ry={70} fill="#C8803A" stroke="#5A3414" strokeWidth={5} />
          <path d="M -20 -64 L -14 -40 M 0 -68 L 0 -42 M 20 -64 L 14 -40" stroke="#8A4A1A" strokeWidth={6} strokeLinecap="round" />
          <ellipse cx={0} cy={26} rx={40} ry={26} fill="#F0E0C8" />
          {down > 0.5 ? <g stroke="#3A1A08" strokeWidth={6} strokeLinecap="round">{[-30, 30].map((ex) => <path key={ex} d={`M ${ex - 12} -12 L ${ex + 12} 12 M ${ex + 12} -12 L ${ex - 12} 12`} />)}</g>
            : [-30, 30].map((ex) => <g key={ex}><ellipse cx={ex} cy={0} rx={18} ry={20} fill="#9ACA4A" stroke="#3A1A08" strokeWidth={3} /><ellipse cx={ex} cy={0} rx={5} ry={16} fill="#1A1A0A" /><circle cx={ex - 5} cy={-7} r={4} fill="#FFF" /></g>)}
          <path d="M -8 18 L 8 18 L 0 28 Z" fill="#D87A7A" />
          <path d="M 0 28 Q -12 42 -22 34 M 0 28 Q 12 42 22 34" stroke="#3A1A08" strokeWidth={3} fill="none" />
          {[-1, 1].map((sd) => [0, 1, 2].map((i) => <line key={`${sd}${i}`} x1={sd * 30} y1={26 + i * 6} x2={sd * 110} y2={14 + i * 14} stroke="#F8F0E0" strokeWidth={2} />))}
        </g>
      </g>
    </g>
  );
};
/** A covered wagon with spoked wheels (`spin` turns them) and a horse team. */
const Wagon: React.FC<{ x: number; y: number; s?: number; t: number; spin?: number; strain?: number }> = ({ x, y, s = 1, t, spin = 0, strain = 0 }) => {
  const wheel = (wx: number, r: number) => <g transform={`translate(${wx} ${-r})`}>
    <circle r={r} fill="none" stroke="#3A2414" strokeWidth={16} /><circle r={r - 8} fill="none" stroke="#6A4428" strokeWidth={6} />
    <g transform={`rotate(${spin})`}>{Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * Math.PI / 6) * (r - 10)} y2={Math.sin(i * Math.PI / 6) * (r - 10)} stroke="#5A3A22" strokeWidth={7} />)}</g>
    <circle r={18} fill="#4A3020" stroke={INK} strokeWidth={4} /><circle r={6} fill="#8A8A90" />
  </g>;
  const horse = (hx: number, k: number) => { const lf = Math.sin(t * 0.5 + k) * 12 * strain;
    return <g transform={`translate(${hx} 0)`}>
      {[-70, -40, 60, 90].map((lx, i) => <path key={i} d={`M ${lx} -150 L ${lx + (i % 2 ? lf : -lf)} -20 L ${lx + 6 + (i % 2 ? lf : -lf)} 0`} stroke="#3A2416" strokeWidth={18} strokeLinecap="round" fill="none" />)}
      <path d="M -100 -200 Q -110 -130 -60 -130 L 90 -130 Q 130 -140 120 -200 Q 110 -250 40 -250 L -60 -250 Q -100 -240 -100 -200 Z" fill="#5A3A26" stroke={INK} strokeWidth={4} />
      <path d={`M 100 -230 Q 150 -${300 - strain * 30} 170 -${330 - strain * 40} L 230 -${300 - strain * 40} Q 240 -${280 - strain * 40} 220 -${270 - strain * 40} L 170 -${270 - strain * 30} Q 150 -220 130 -190 Z`} fill="#5A3A26" stroke={INK} strokeWidth={4} />
      <path d={`M 150 -${300 - strain * 30} Q 120 -${250 - strain * 20} 110 -220`} stroke="#2A1A10" strokeWidth={12} fill="none" />
      <circle cx={200} cy={-304 + strain * 40} r={5} fill="#FFF" />
      <path d="M -100 -220 Q -150 -200 -140 -120" stroke="#2A1A10" strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>; };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={100} cy={8} rx={560} ry={24} fill="#000" opacity={0.25} />
      {horse(380, 0)}{horse(560, 2)}
      <path d="M 260 -150 L 400 -160" stroke="#2A1A10" strokeWidth={6} />
      <rect x={-320} y={-250} width={560} height={110} rx={10} fill="#7A5434" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-320} y1={-230 + i * 18} x2={240} y2={-230 + i * 18} stroke="#5A3A22" strokeWidth={2} />)}
      <path d="M -320 -250 Q -330 -470 -60 -480 Q 230 -470 240 -250 Z" fill="#E8DEC8" stroke={INK} strokeWidth={5} />
      {[-200, -60, 80, 190].map((hx, i) => <path key={i} d={`M ${hx} -250 Q ${hx + (i - 1.5) * 10} -380 ${hx + (i - 1.5) * 20} -470`} stroke="#B8AA90" strokeWidth={5} fill="none" />)}
      {wheel(-200, 130)}{wheel(150, 110)}
    </g>
  );
};
/** An old leather book; `title` lines on the cover. */
const Book: React.FC<{ x: number; y: number; s?: number; rot?: number; title: string[]; sub?: string }> = ({ x, y, s = 1, rot = 0, title, sub }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-400} width={620} height={820} rx={20} fill="#2A1810" />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={300} y1={-380 + i * 4} x2={318} y2={-380 + i * 4} stroke="#E8DCC4" strokeWidth={1} />)}
    <rect x={300} y={-390} width={16} height={800} fill="#E8DCC4" />
    <rect x={-320} y={-410} width={620} height={820} rx={20} fill="#6A2A20" stroke={INK} strokeWidth={6} />
    <rect x={-320} y={-410} width={70} height={820} rx={20} fill="#4A1C16" />
    {[-300, -150, 150, 300].map((by) => <rect key={by} x={-320} y={by} width={70} height={16} fill={GOLD} opacity={0.8} />)}
    <rect x={-220} y={-340} width={460} height={680} rx={10} fill="none" stroke={GOLD} strokeWidth={5} />
    <rect x={-206} y={-326} width={432} height={652} rx={8} fill="none" stroke={GOLD} strokeWidth={2} />
    {title.map((l, i) => <text key={i} x={10} y={-200 + i * 70} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={i === title.length - 1 ? 64 : 40} fill={GOLD}>{l}</text>)}
    {sub ? <text x={10} y={260} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={40} fill={GOLD}>{sub}</text> : null}
    <path d="M -120 160 Q 10 100 140 160" stroke={GOLD} strokeWidth={4} fill="none" />
    <path d="M -300 -380 Q -100 -300 280 -400" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.08} />
  </g>
);
/** A calendar page; `year` big, `month` above. */
const Cal: React.FC<{ x: number; y: number; s?: number; month: string; day?: string; year?: string; rot?: number; c?: string }> = ({ x, y, s = 1, month, day, year, rot = 0, c = RED }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-200} y={-240} width={400} height={480} rx={20} fill="#000" opacity={0.3} transform="translate(12 14)" />
    <rect x={-200} y={-240} width={400} height={480} rx={20} fill="#F4ECDC" stroke={INK} strokeWidth={6} />
    <path d="M -200 -150 L -200 -220 Q -200 -240 -180 -240 L 180 -240 Q 200 -240 200 -220 L 200 -150 Z" fill={c} stroke={INK} strokeWidth={6} />
    {[-120, 0, 120].map((rx) => <rect key={rx} x={rx - 10} y={-270} width={20} height={60} rx={10} fill="#8A8A90" stroke={INK} strokeWidth={4} />)}
    <text y={-174} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={54} fill="#FFFFFF">{month}</text>
    {day ? <text y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={190} fill={INK}>{day}</text> : null}
    {year ? <text y={day ? 190 : 80} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={day ? 64 : 140} fill={day ? '#5A4A3A' : INK}>{year}</text> : null}
  </g>
);
/** A spectral hand reaching out of the dark. */
const GhostHand: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; open?: number }> = ({ x, y, s = 1, rot = 0, o = 0.85, open = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -40 300 Q -50 120 -40 40 L 50 40 Q 56 140 50 300" fill={SPEC} opacity={0.3} />
    <circle cx={0} cy={0} r={150} fill={SPEC} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <path d="M -60 60 Q -70 -20 -40 -40 L 50 -40 Q 76 -10 66 60 Q 0 80 -60 60 Z" fill="#DDEFFA" stroke="#FFFFFF" strokeWidth={4} />
    {[-40, -12, 16, 42].map((fx, i) => { const L = [120, 140, 132, 104][i] * (0.6 + 0.4 * open); return <g key={i}><path d={`M ${fx} -36 Q ${fx + (i - 1.5) * 8} ${-36 - L * 0.5} ${fx + (i - 1.5) * 14} ${-36 - L}`} stroke="#DDEFFA" strokeWidth={22 - i * 2} fill="none" strokeLinecap="round" />
      <path d={`M ${fx - 6} ${-36 - L * 0.45} h 12 M ${fx - 4 + (i - 1.5) * 8} ${-36 - L * 0.75} h 10`} stroke="#9AC0D8" strokeWidth={2} /><circle cx={fx + (i - 1.5) * 14} cy={-36 - L} r={6} fill="#FFFFFF" /></g>; })}
    <path d="M -60 30 Q -120 0 -130 -60" stroke="#DDEFFA" strokeWidth={24} fill="none" strokeLinecap="round" />
  </g>
);
/** The Bell farm in daylight (or dusk/night): hills, oaks, the farmhouse, a split-rail fence and a corn patch. */
const Farm: React.FC<{ t: number; night?: boolean; dusk?: boolean; snow?: boolean; houseX?: number; houseY?: number; hs?: number; corn?: boolean }> = ({ t, night, dusk, snow, houseX = 420, houseY = 1240, hs = 0.9, corn = true }) => {
  const sky = night ? ['#060A1C', '#1C2A4A'] : dusk ? ['#2A2A5A', '#F0A060'] : snow ? ['#8AA0BC', '#E8ECF2'] : ['#5A9AD8', '#CDE4F4'];
  return (
    <g>
      <Bg id={`farm${night ? 'n' : dusk ? 'd' : snow ? 's' : 'a'}`} top={sky[0]} bot={sky[1]} />
      {night ? <g><Stars t={t} n={70} /><Moon x={800} y={520} r={110} c={MOONC} /></g> : null}
      {dusk ? <Glow x={760} y={1000} r={420} c="#FFB060" o={0.5} /> : null}
      {!night ? <g><Cloud x={260} y={460} s={0.9} seed="fc1" t={t} dark={dusk ? 0.3 : snow ? 0.2 : 0} /><Cloud x={820} y={380} s={0.7} seed="fc2" t={t} dark={dusk ? 0.3 : snow ? 0.2 : 0} /></g> : null}
      <Mountains id="farmM" y={1000} h={340} layers={2} sky={sky[1]} far={night ? '#2A3A5A' : dusk ? '#6A5A7A' : '#7A9AB0'} near={night ? '#141C2E' : dusk ? '#3A3048' : '#4A6A5A'} snow={snow ? 0.5 : 0} trees />
      <Hills id="farmH1" y={1080} c={night ? '#1A2A2A' : snow ? '#E8EEF4' : dusk ? '#5A6A3A' : '#6A9A3A'} amp={40} tufts={snow ? 0 : 30} snow={snow} />
      <Oak x={140} y={1160} s={0.8} seed="fo1" t={t} night={night} snow={snow} leaf={dusk ? '#5A7A2A' : undefined} />
      <House x={houseX} y={houseY} s={hs} seed="bell" t={t} wall="#B8A488" roof="#5A3A2E" night={night} lit={night || dusk} snow={snow} />
      {corn && !snow ? <Corn y={1340} t={t} s={0.5} n={7} id="fcorn" x0={720} dx={60} c={dusk ? '#6A7A2A' : night ? '#1E2A18' : '#5A7A2A'} /> : null}
      <Hills id="farmH2" y={1330} c={night ? '#121E1E' : snow ? '#F0F4F8' : dusk ? '#4A5A2A' : '#5A8A2E'} amp={24} tufts={snow ? 0 : 50} flowers={!night && !snow && !dusk} snow={snow} />
      <Fence x0={-40} x1={640} y={1420} night={night} snow={snow} />
    </g>
  );
};
const Night: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g><Bg id={id} top="#03050E" bot="#121C36" /><Stars t={t} n={60} /></g>
);

// ---------------------------------------------------------------- hook: Tennessee, 1820
export const S1: S = ({ t }) => (   // frame 0: the dying farmer in bed, the witch looming over him, the bottle glowing
  <g>
    <LogWall t={t} floor={1150} dark={0.45} />
    <Glow x={300} y={1000} r={360} c={EMBER} o={0.25} />
    <Bed x={600} y={1130} s={0.8} t={t}>
      <g transform="translate(170 -262) rotate(-90)"><T x={0} feet={0} t={t} s={0.95} pose="stand" face="scared" {...JOHN} rim={EMBER2} look={[0, -1]} shadow={false} /></g>
    </Bed>
    <Stand x={150} y={1140} s={0.7} />
    <Bottle x={190} y={895} s={0.6} t={t} />
    <Candle x={95} y={895} t={t} s={0.7} />
    <Kate x={640} y={900} s={0.5} t={t + 20} reach={0.6} mouth={0.6} o={clamp((t + 10) / 10)} />
    <Title t={t + 8} lines={['A GHOST', 'KILLED HIM']} y={400} size={104} color={SPEC} kicker="TENNESSEE 1820" />
  </g>
);
export const S2: S = ({ t }) => (   // a farmer found dying: the Bell farmhouse at night, one window lit
  <g>
    <Farm t={t} night houseX={420} houseY={1260} hs={1.0} />
    <Fir x={960} y={1460} s={0.8} seed="2f" t={t} night />
    <Tag t={t - 4} text="A FARMER IS DYING" x={540} y={420} c={SPEC} s={50} />
  </g>
);
export const S3: S = ({ t }) => (   // close: a little bottle of dark liquid beside a candle
  <g>
    <LogWall t={t} floor={1500} dark={0.35} fire={0.4} />
    <rect x={-300} y={1180} width={W + 600} height={60} rx={8} fill="#6A4428" stroke={INK} strokeWidth={6} />
    <rect x={-300} y={1240} width={W + 600} height={500} fill="#3A2416" />
    <Bottle x={540} y={1190} s={1.9} t={t} />
    <Candle x={200} y={1190} t={t} s={1.6} />
    <Tag t={t - 6} text="A LITTLE BOTTLE" x={540} y={420} c="#9AE0A8" s={54} />
  </g>
);
export const S4: S = ({ t }) => (   // an empty room: the rocking chair rocks by itself, mist curls, a laugh
  <g>
    <LogWall t={t} floor={1400} dark={0.5} corner={980} />
    <g opacity={0.9}><Rays x={760} y={300} t={t} n={5} o={0.18} dir={120} /></g>
    <Rocker x={420} y={1440} s={1.2} rock={Math.sin(t * 0.18) * 9} />
    {[0, 1, 2].map((i) => <Wisp key={i} x={300 + i * 180} y={1380} t={t} s={1.2} seed={`w4${i}`} o={0.4} len={500} />)}
    <Bubble t={t - 10} x={620} y={640} lines={['HA HA HA!']} size={84} ghost c="#2A4A6A" tail={-1} />
  </g>
);
export const S5: S = ({ t }) => (   // the voice: "I GAVE HIM THAT." eyes in the dark
  <g>
    <Night id="5" t={t} />
    <Eyes x={540} y={1060} s={1.8} t={t} o={clamp(t / 8)} />
    <Glow x={540} y={1060} r={400} c={SPEC2} o={0.2} />
    <Bubble t={t - 4} x={540} y={620} lines={['I GAVE', 'HIM THAT.']} size={88} ghost c={INK} tail={0} />
  </g>
);
export const S6: S = ({ t }) => (   // title: the witch rising over the moonlit farm
  <g>
    <Bg id="6" top="#03050E" bot="#1A2440" />
    <Stars t={t} n={70} />
    <Moon x={540} y={1000} r={260} c={MOONC} />
    <Kate x={540} y={lerp(1500, 1320, eout(clamp(t / 30)))} s={0.95} t={t} reach={0.3} />
    <Hills id="6h" y={1420} c="#0C1418" amp={30} tufts={30} />
    <BareTree x={140} y={1480} s={1.0} seed="6b" t={t} />
    <Title t={t - 4} lines={['THE BELL', 'WITCH']} y={400} size={120} color={SPEC} kicker="PART 9" />
  </g>
);
export const S7: S = ({ t }) => (   // "the only ghost in America": a map of the young United States, one ghost glowing on it
  <g>
    <Bg id="7m" top="#1A140C" bot="#3A2A18" />
    <g transform="translate(540 960)">
      <rect x={-460} y={-330} width={920} height={640} rx={12} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <path d="M -400 -200 Q -200 -250 0 -230 Q 200 -250 330 -240 L 380 -120 Q 340 -60 400 20 L 300 120 Q 320 200 260 250 L 120 180 Q 0 220 -100 170 Q -250 200 -330 120 Q -420 60 -400 -60 Z" fill="#C8B888" stroke="#6A5A3A" strokeWidth={6} />
      {[[-260, -60], [-100, 40], [120, -100], [240, 60], [-20, -160]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} q 20 -30 40 0 v 30 l -10 -8 l -10 8 l -10 -8 l -10 8 Z`} fill="#8A7A5A" opacity={0.35} />)}
      <g transform={`translate(160 10) scale(${popIn(t - 8) * 2.2})`}><circle r={40} fill={SPEC} opacity={0.5} filter="url(#gsB6)" /><path d="M -22 30 Q -24 -30 0 -32 Q 24 -30 22 30 l -8 -8 l -7 8 l -7 -8 l -7 8 l -7 -8 Z" fill="#F4FAFF" stroke={INK} strokeWidth={3} /><circle cx={-8} cy={-8} r={4} fill={INK} /><circle cx={8} cy={-8} r={4} fill={INK} /></g>
      <text x={0} y={280} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={48} fill="#2A1E12">AMERICA</text>
    </g>
    <Tag t={t - 4} text="THE ONLY GHOST" x={540} y={420} c={SPEC} s={56} />
  </g>
);
export const S63: S = ({ t }) => (   // "ever blamed for a man's death": a grave with a spirit over it
  <g>
    <Bg id="7" top="#0A0E1A" bot="#2A3448" />
    <Moon x={820} y={560} r={90} c={MOONC} />
    <Hills id="7h" y={1250} c="#1A2420" amp={30} tufts={40} />
    <Grave x={540} y={1440} s={1.2} name={['JOHN BELL', '1750 – 1820']} fresh />
    <Kate x={830} y={1250} s={0.5} t={t} o={0.8} />
    <g transform={`translate(540 860) scale(${popIn(t - 20)})`}><rect x={-260} y={-60} width={520} height={110} rx={14} fill={RED} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={60} fill="#FFF">ONLY ONE</text></g>
    <Tag t={t - 4} text="BLAMED FOR A DEATH" x={540} y={420} c="#FFFFFF" s={50} />
  </g>
);

// ---------------------------------------------------------------- 1817: the farm and the beast
export const S8: S = ({ t }) => (   // 1817: the Bell farm in daylight
  <g>
    <Farm t={t} />
    <Barrel x={760} y={1480} s={0.6} />
    <T x={880} feet={1560} t={t} s={0.6} pose="wave" face="happy" {...JOHN} hat="brim" rim="#FFF4D8" look={[-1, 0]} flip />
    <Title t={t - 2} lines={['1817']} y={400} size={150} color={GOLD} kicker="IT STARTS HERE" />
  </g>
);
export const S9: S = ({ t }) => (   // map: Tennessee, a pin near Adams on the Red River
  <g>
    <Bg id="9" top="#1A140C" bot="#3A2A18" />
    <g transform="translate(540 960)">
      <rect x={-440} y={-400} width={880} height={720} rx={10} fill="#E2D2AA" stroke={INK} strokeWidth={8} />
      <path d="M -380 -160 L 380 -200 L 360 -120 L 400 120 L -340 160 L -330 40 L -380 -40 Z" fill="#C8B888" stroke="#6A5A3A" strokeWidth={6} />
      <path d="M -300 -180 Q -200 -120 -120 -150 Q -40 -170 0 -100 Q 60 0 160 -20" stroke="#4A7AA8" strokeWidth={6} fill="none" />
      <path d="M -330 -170 Q -320 0 -340 150" stroke="#4A7AA8" strokeWidth={8} fill="none" />
      <text x={0} y={240} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill="#2A1E12">TENNESSEE</text>
      <text x={-150} y={-90} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={30} fill="#2A4A6A">Red River</text>
      <g transform={`translate(-60 -170) scale(${popIn(t - 6)})`}><path d="M 0 0 Q -40 -50 -40 -80 A 40 40 0 1 1 40 -80 Q 40 -50 0 0 Z" fill={RED} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-80} r={14} fill="#FFF" /></g>
      <text x={-60} y={-280} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={48} fill={INK} opacity={clamp((t - 10) / 6)}>ADAMS</text>
    </g>
    <Tag t={t - 4} text="ADAMS, TENNESSEE" x={540} y={420} c={GOLD} />
  </g>
);
export const S10: S = ({ t }) => (   // one evening: John walks his cornfield at sunset with his musket
  <g>
    <Bg id="10" top="#2A2A5A" bot="#F0A060" />
    <Glow x={800} y={1000} r={460} c="#FFB060" o={0.55} />
    <circle cx={800} cy={1010} r={110} fill="#FFD890" />
    <Hills id="10h" y={1080} c="#4A3A3A" amp={30} tufts={0} />
    <Corn y={1180} t={t} s={0.7} n={14} id="10a" c="#3A3A1E" x0={-60} dx={90} />
    <Rig x={lerp(160, 520, clamp(t / 90))} floor={1400} s={0.85} t={t / 30} pose={walk(t * 2)} face="neutral" look={[1, 0]} rim="#FFC890" seed="john" muscle kind="coat" hair="beard" hat="brim" hold={<Musket />} />
    <Corn y={1460} t={t} s={1.0} n={7} id="10b" c="#2A2A14" x0={-80} dx={190} />
    <Tag t={t - 4} text="ONE EVENING" x={540} y={420} c={GOLD} />
  </g>
);
export const S11: S = ({ t }) => (   // something strange moves among the stalks: red eyes
  <g>
    <Bg id="11" top="#1A1A3A" bot="#8A5A4A" />
    <Corn y={1200} t={t * 2} s={1.1} n={9} id="11a" c="#2A2A14" x0={-80} dx={150} />
    <g opacity={clamp((t - 10) / 10)}><circle cx={600} cy={1060} r={14} fill={RED} /><circle cx={600} cy={1060} r={40} fill={RED} opacity={0.3} filter="url(#gsB6)" /></g>
    <path d={`M 560 900 q ${10 + Math.sin(t * 0.8) * 20} -40 30 -80`} stroke="#5A4A3C" strokeWidth={22} strokeLinecap="round" opacity={clamp((t - 10) / 10)} />
    <Corn y={1500} t={t * 2} s={1.6} n={5} id="11b" c="#141408" x0={-100} dx={280} />
    <Tag t={t - 4} text="A STRANGE ANIMAL" x={540} y={420} c="#FFFFFF" s={50} />
  </g>
);
export const S12: S = ({ t }) => (   // the body of a dog
  <g>
    <Bg id="12" top="#2A2A4A" bot="#C07A50" />
    <Hills id="12h" y={1100} c="#3A2E2A" amp={20} tufts={0} />
    <Corn y={1120} t={t} s={0.6} n={14} id="12a" c="#2A2A14" x0={-60} dx={90} />
    <Beast x={lerp(420, 500, clamp(t / 60))} y={1380} s={1.3} t={t} head={false} />
    <Corn y={1560} t={t} s={1.3} n={6} id="12b" c="#141408" x0={-120} dx={260} />
    <Tag t={t - 4} text="THE BODY OF A DOG" x={540} y={420} c="#FFFFFF" s={50} />
  </g>
);
export const S13: S = ({ t }) => (   // the head of a rabbit: close on the long ears and red eye
  <g>
    <Bg id="13" top="#1A1A3A" bot="#7A4A40" />
    <Beast x={160} y={1700} s={2.6} t={t} />
    <Tag t={t - 4} text="THE HEAD OF A RABBIT" x={540} y={420} c={RED} s={48} />
  </g>
);
export const S14: S = ({ t }) => (   // he shoots: musket flash in the corn
  <g>
    <Bg id="14" top="#1A1A3A" bot="#7A4A40" />
    <Corn y={1200} t={t} s={0.9} n={10} id="14a" c="#2A2A14" x0={-60} dx={120} />
    <T x={330} feet={1520} t={t} s={1.05} pose="hold" face="angry" {...JOHN} hat="brim" rim="#FFC890" look={[1, 0]} hold={<Musket fire={t > 6 && t < 14 ? 1 - (t - 6) / 8 : 0} />} />
    {t > 6 && t < 10 ? <rect x={-300} y={-300} width={W + 600} height={2500} fill="#FFE8C0" opacity={0.35} style={scr} /> : null}
    <Tag t={t - 6} text="BANG!" x={760} y={760} c={GOLD} s={80} />
  </g>
);
export const S15: S = ({ t }) => (   // it vanishes: only smoke where the beast stood
  <g>
    <Bg id="15" top="#1A1A3A" bot="#7A4A40" />
    <Corn y={1200} t={t} s={0.9} n={10} id="15a" c="#2A2A14" x0={-60} dx={120} />
    <Beast x={560} y={1400} s={1.0} t={t} o={clamp(1 - t / 12)} />
    {[0, 1, 2, 3, 4].map((i) => <Wisp key={i} x={420 + i * 70} y={1400} t={t + i * 9} s={1} seed={`w15${i}`} o={clamp(t / 10) * 0.5} c="#C8C0B8" len={400} />)}
    <Title t={t - 14} lines={['GONE']} y={420} size={140} color={SPEC} />
  </g>
);

// ---------------------------------------------------------------- the haunting
export const S16: S = ({ t }) => (   // then the noises begin: the house at night throbbing with sound rings
  <g>
    <Farm t={t} night houseX={420} houseY={1300} hs={1.05} corn={false} />
    <Knock x={500} y={1040} t={t} every={16} c={SPEC} word="" s={1.4} />
    <Title t={t - 2} lines={['THE NOISES', 'BEGIN']} y={400} size={104} color={SPEC} />
  </g>
);
export const S17: S = ({ t }) => (   // knocking on the walls
  <g>
    <LogWall t={t} floor={1500} dark={0.4} />
    <Knock x={540} y={900} t={t - 4} every={12} c="#FFFFFF" />
    <Candle x={860} y={1500} t={t} s={1.2} />
    <Tag t={t - 4} text="KNOCKING ON THE WALLS" x={540} y={420} c="#FFFFFF" s={46} />
  </g>
);
export const S18: S = ({ t }) => (   // scratching: claw marks tearing down the logs
  <g>
    <LogWall t={t} floor={1600} dark={0.3} />
    {[0, 1, 2, 3].map((i) => { const k = clamp((t - 4 - i * 2) / 14); return <g key={i}>
      <path d={`M ${380 + i * 70} 640 Q ${400 + i * 74} ${640 + 300 * k} ${390 + i * 80} ${640 + 600 * k}`} stroke="#1A0E06" strokeWidth={20} fill="none" strokeLinecap="round" />
      <path d={`M ${384 + i * 70} 640 Q ${404 + i * 74} ${640 + 300 * k} ${394 + i * 80} ${640 + 600 * k}`} stroke="#E8C8A0" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={400 + random(`sc${i}`) * 300} cy={700 + ((t * 8 + random(`sd${i}`) * 600) % 700)} r={5} fill="#C8A070" />)}
    <Tag t={t - 4} text="SCRATCHING" x={540} y={420} c={RED} s={56} />
  </g>
);
export const S19: S = ({ t }) => (   // chains dragging across the floor, nobody holding them
  <g>
    <LogWall t={t} floor={1000} dark={0.4} />
    <Chain x={-80} y={1060} s={1.3} n={20} t={t} drag={t * 4} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${1000 - i * 60} ${1260 + i * 30} h -${120 + i * 40}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.5} strokeLinecap="round" />)}
    <Tag t={t - 4} text="CHAINS DRAGGING" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S20: S = ({ t }) => (   // something gnawing on the bedposts: teeth marks and chips
  <g>
    <LogWall t={t} floor={1700} dark={0.5} />
    <g transform="translate(540 1700)">
      <rect x={-70} y={-1300} width={140} height={1300} rx={40} fill="#7A5434" stroke={INK} strokeWidth={6} />
      {[-1100, -820, -520, -260].map((by) => <ellipse key={by} cx={0} cy={by} rx={96} ry={40} fill="#8A6440" stroke={INK} strokeWidth={5} />)}
      <path d="M -40 -1280 Q -50 -700 -40 -40" stroke="#A88058" strokeWidth={14} fill="none" opacity={0.6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 70 ${-700 + i * 22} q -36 8 -46 ${clamp((t - i * 3) / 6) * 16}`} stroke="#2A1A0E" strokeWidth={10} fill="none" opacity={clamp((t - i * 3) / 6)} strokeLinecap="round" />)}
    </g>
    {Array.from({ length: 12 }, (_, i) => { const k = ((t * 0.04 + i / 12) % 1); return <rect key={i} x={640 + k * 200 + random(`ch${i}`) * 60} y={980 + k * k * 600} width={14} height={8} fill="#C8A070" transform={`rotate(${k * 400 + i * 40} ${640 + k * 200} ${980 + k * k * 600})`} />; })}
    <Tag t={t - 4} text="GNAWING" x={540} y={420} c={RED} s={56} />
  </g>
);
export const S21: S = ({ t }) => (   // blankets ripped off the children at night
  <g>
    <LogWall t={t} floor={1500} dark={0.45} />
    <Bed x={540} y={1300} s={1.0} t={t} quilt={clamp((t - 4) / 14)}>
      {[-150, 40].map((kx, i) => <g key={i} transform={`translate(${kx} -230)`}><T x={0} feet={130} t={t + i * 8} s={0.42} pose="shock" face="scared" kind="tunic" hair={i ? 'long' : 'short'} seed={`kid${i}`} rim={SPEC} look={[0.3, -1]} shadow={false} /></g>)}
    </Bed>
    <GhostHand x={760} y={lerp(800, 560, clamp((t - 4) / 14))} s={0.9} rot={10} o={0.6} />
    <Tag t={t - 4} text="BLANKETS RIPPED OFF" x={540} y={420} c={SPEC} s={48} />
  </g>
);
export const S22: S = ({ t }) => (   // his daughter Betsy
  <g>
    <Bg id="22" top="#1A2A3A" bot="#4A5A6A" />
    <Glow x={540} y={1000} r={500} c={SPEC2} o={0.2} />
    <LogWall t={t} floor={1700} dark={0.55} />
    <T x={540} feet={1560} t={t} s={1.35} pose="hold" face="worried" {...BETSY} rim={SPEC} look={[-0.5, 0]} hold={<Candle x={0} y={0} t={t} s={0.7} />} />
    <Tag t={t - 4} text="BETSY BELL" x={540} y={420} c={SPEC} s={60} />
  </g>
);
export const S23: S = ({ t }) => (   // slapped: an unseen hand, a red handprint, her head snaps
  <g>
    <LogWall t={t} floor={1700} dark={0.5} />
    <g transform={`rotate(${t > 3 && t < 12 ? -8 * (1 - (t - 3) / 9) : 0} 540 1200)`}>
      <T x={540} feet={1780} t={t} s={1.9} pose="shock" face="shock" {...BETSY} rim={SPEC} look={[1, 0]} />
      <g opacity={clamp((t - 3) / 3)}><path d="M 610 1000 l 16 -40 l 10 40 l 12 -44 l 8 44 l 14 -36 l 4 40 q 10 40 -30 50 q -40 6 -34 -54 Z" fill={RED} opacity={0.6} /></g>
    </g>
    <GhostHand x={lerp(980, 780, clamp(t / 4))} y={980} s={0.8} rot={-80} o={clamp(1 - (t - 6) / 8) * 0.8} />
    <Tag t={t - 3} text="SLAP!" x={300} y={700} c={RED} s={80} />
  </g>
);
export const S24: S = ({ t }) => (   // pinched, her hair pulled up by nothing
  <g>
    <LogWall t={t} floor={1700} dark={0.5} />
    <g transform={`translate(0 ${-clamp(t / 10) * 30})`}>
      <T x={540} feet={1760} t={t} s={1.7} pose="cover" face="scared" {...BETSY} rim={SPEC} look={[0, -1]} />
      {[-30, 0, 30].map((k, i) => <path key={i} d={`M ${540 + k} 920 Q ${540 + k * 2 + Math.sin(t * 0.5 + i) * 10} 760 ${560 + k * 3} 620`} stroke="#0A0A0A" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    </g>
    <GhostHand x={580} y={560} s={0.9} rot={180} o={0.7} open={0.3} />
    <Tag t={t - 4} text="HAIR PULLED" x={540} y={420} c={SPEC} s={56} />
  </g>
);
export const S25: S = ({ t }) => (   // by hands no one can see: ghost hands reach from every dark corner
  <g>
    <Night id="25" t={t} />
    {[[200, 1200, 30], [880, 1150, -30], [360, 900, 10], [720, 860, -12], [540, 1300, 0]].map(([x, y, r], i) =>
      <GhostHand key={i} x={x} y={y + (1 - eout(clamp((t - i * 4) / 14))) * 300} s={0.9} rot={r} o={clamp((t - i * 4) / 10) * 0.7} />)}
    <Tag t={t - 4} text="HANDS NO ONE CAN SEE" x={540} y={420} c={SPEC} s={46} />
  </g>
);

// ---------------------------------------------------------------- it talks
export const S26: S = ({ t }) => (   // then it starts to talk: the witch's mouth opens in the dark room
  <g>
    <LogWall t={t} floor={1600} dark={0.7} />
    <Kate x={540} y={1500} s={1.15} t={t} mouth={0.5 + Math.sin(t * 0.5) * 0.4} reach={0.2} />
    <Title t={t - 2} lines={['THEN IT', 'TALKS']} y={400} size={110} color={SPEC} />
  </g>
);
export const S27: S = ({ t }) => (   // it sings hymns: notes drift around the family huddled by the fire
  <g>
    <LogWall t={t} floor={1450} dark={0.3} fire={0.8} corner={60} />
    <g transform="translate(820 1450)"><rect x={-180} y={-420} width={360} height={420} fill="#5A5048" stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-180 + (i % 3) * 120} y={-420 + Math.floor(i / 3) * 70} width={118} height={68} fill="none" stroke="#3A322C" strokeWidth={3} />)}<rect x={-110} y={-260} width={220} height={260} rx={10} fill="#100806" />{[0, 1, 2].map((i) => <ellipse key={i} cx={-30 + i * 30} cy={-50 - Math.abs(Math.sin(t * 0.3 + i)) * 40} rx={18} ry={50} fill={i % 2 ? EMBER : EMBER2} />)}<Glow x={0} y={-60} r={200} c={EMBER} o={0.5} /></g>
    {[0, 1, 2].map((i) => <T key={i} x={160 + i * 170} feet={1360 + (i % 2) * 20} t={t + i * 6} s={0.6} pose="cover" face={i === 1 ? 'shock' : 'scared'} kind={(['coat', 'dress', 'tunic'] as const)[i]} hair={(['beard', 'long', 'short'] as const)[i]} seed={`fam${i}`} rim={EMBER2} look={[0, -1]} />)}
    <Notes x={500} y={1000} t={t} n={8} spread={700} />
    <Tag t={t - 4} text="IT SINGS HYMNS" x={540} y={420} c={SPEC} />
  </g>
);
export const S28: S = ({ t }) => (   // it repeats whole sermons: a preacher at the pulpit, the same words echo in the cabin
  <g>
    <Bg id="28" top="#3A2A20" bot="#6A4A30" />
    <Rays x={800} y={200} t={t} n={6} o={0.2} dir={120} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${120 + i * 320} 1500 L ${120 + i * 320} 700 Q ${280 + i * 320} 520 ${440 + i * 320} 700 L ${440 + i * 320} 1500`} fill="none" stroke="#8A6A4A" strokeWidth={10} opacity={0.4} />)}
    <g transform="translate(540 1520)"><path d="M -200 0 L -170 -300 L 170 -300 L 200 0 Z" fill="#6A4428" stroke={INK} strokeWidth={6} /><rect x={-230} y={-340} width={460} height={50} rx={10} fill="#7A5434" stroke={INK} strokeWidth={5} /><path d="M -60 -200 h 120 M 0 -250 v 140" stroke={GOLD} strokeWidth={14} /></g>
    <T x={540} feet={1260} t={t} s={0.9} pose="raise" face="talk" kind="robe" hair="short" seed="preach" rim={GOLD} look={[0, 0]} />
    <Bubble t={t - 6} x={540} y={680} lines={['AND THE LORD', 'SAID…']} size={56} tail={0} />
    <Tag t={t - 4} text="WHOLE SERMONS" x={540} y={420} c={GOLD} />
  </g>
);
export const S29: S = ({ t }) => (   // word for word: two identical bubbles, preacher and ghost
  <g>
    <rect x={-300} y={-300} width={840} height={2500} fill="#5A3A24" />
    <rect x={540} y={-300} width={840} height={2500} fill="#0A1020" />
    <line x1={540} y1={-300} x2={540} y2={2200} stroke="#FFFFFF" strokeWidth={8} />
    <T x={280} feet={1500} t={t} s={1.0} pose="talk" face="talk" kind="robe" hair="short" seed="preach" rim={GOLD} look={[1, 0]} />
    <Kate x={800} y={1500} s={0.75} t={t} mouth={0.4 + Math.sin(t * 0.5) * 0.3} />
    <Bubble t={t - 2} x={280} y={760} lines={['AND THE', 'LORD SAID']} size={44} tail={0} />
    <Bubble t={t - 8} x={800} y={760} lines={['AND THE', 'LORD SAID']} size={44} ghost tail={0} />
    <Tag t={t - 4} text="WORD FOR WORD" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S30: S = ({ t }) => (   // it calls itself Kate: the name written in mist
  <g>
    <Night id="30" t={t} />
    <Glow x={540} y={960} r={500} c={SPEC2} o={0.25} />
    <g filter="url(#gsB6)" opacity={0.6}><text x={540} y={1060} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight={700} fontSize={300} fill={SPEC}>Kate</text></g>
    <text x={540} y={1060} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight={700} fontSize={300} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="2400" strokeDashoffset={2400 * (1 - clamp(t / 24))}>Kate</text>
    {[0, 1, 2, 3].map((i) => <Wisp key={i} x={250 + i * 190} y={1200} t={t} s={0.8} seed={`w30${i}`} o={0.4} len={300} />)}
    <Tag t={t - 4} text="IT CALLS ITSELF" x={540} y={420} c={SPEC} />
  </g>
);
export const S31: S = ({ t }) => (   // old Kate Batts, the neighbour, scowling outside her cabin
  <g>
    <Bg id="31" top="#6A7A9A" bot="#D8C8A8" />
    <Hills id="31h" y={1100} c="#7A8A4A" amp={30} tufts={30} />
    <House x={680} y={1240} s={0.75} seed="batts" t={t} wall="#8A7A68" roof="#4A3A3A" />
    <Oak x={960} y={1300} s={0.7} seed="31o" t={t} />
    <Hills id="31h2" y={1300} c="#5A6A2A" amp={20} tufts={40} />
    <T x={320} feet={1560} t={t} s={1.15} pose="point" face="angry" kind="dress" hair="bun" hat="hood" accent="#6A3A3A" seed="batts" rim="#FFF0D8" look={[1, 0]} hold={<rect x={-6} y={-10} width={12} height={240} rx={6} fill="#5A3A22" />} />
    <Tag t={t - 4} text="OLD KATE BATTS" x={540} y={420} c={GOLD} s={54} />
  </g>
);
export const S32: S = ({ t }) => (   // who swore John Bell cheated her: she points, he shrugs, a deed torn
  <g>
    <Bg id="32" top="#5A4A3A" bot="#C8A880" />
    <T x={260} feet={1540} t={t} s={1.0} pose="point" face="angry" kind="dress" hair="bun" hat="hood" accent="#6A3A3A" seed="batts" rim="#FFF0D8" look={[1, 0]} />
    <T x={780} feet={1520} t={t} s={1.0} pose="shrug" face="smug" {...JOHN} hat="brim" rim="#FFF0D8" look={[-1, 0]} flip />
    <g transform={`translate(520 ${lerp(700, 980, eout(clamp(t / 16)))}) rotate(${-10 + t * 0.4})`}><rect x={-120} y={-150} width={240} height={300} fill="#E8DCC4" stroke={INK} strokeWidth={5} /><text y={-90} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={40} fill="#3A2A1A">DEED</text>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-90} y={-50 + i * 34} width={180} height={10} fill="#8A7A5A" />)}<path d="M -120 40 L -40 20 L 10 60 L 120 30" stroke={RED} strokeWidth={6} fill="none" /></g>
    <Tag t={t - 6} text="CHEATED!" x={540} y={420} c={RED} s={70} />
  </g>
);
export const S33: S = ({ t }) => (   // the story spreads: wagons and riders coming up the road to the farm
  <g>
    <Farm t={t} houseX={760} houseY={1180} hs={0.7} corn={false} />
    {[0, 1, 2].map((i) => <Rig key={i} x={lerp(60, 460, clamp((t - i * 12) / 90)) - i * 150} floor={1500 + i * 20} s={0.75} t={t / 30 + i * 0.4} pose={walk((t + i * 9) * 2)} face="happy" look={[1, -0.2]} rim="#FFF4D8" seed={`vis${i}`} muscle kind={i === 1 ? 'dress' : 'coat'} hair={i === 1 ? 'long' : 'short'} hat={i === 1 ? 'hood' : 'brim'} />)}
    <Tag t={t - 4} text="THE STORY SPREADS" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S34: S = ({ t }) => (   // legend says even Andrew Jackson came
  <g>
    <Bg id="34" top="#3A2A1A" bot="#8A6A4A" />
    <Rays x={540} y={200} t={t} n={6} o={0.25} dir={90} />
    <g transform="translate(540 1000)"><rect x={-330} y={-420} width={660} height={760} rx={20} fill="#C8A060" stroke={INK} strokeWidth={10} /><rect x={-300} y={-390} width={600} height={700} fill="#3A2A20" /></g>
    <T x={540} feet={1520} t={t} s={1.45} pose="cross" face="smug" kind="coat" hair="curly" accent={GOLD} seed="jackson" rim={GOLD} look={[0.3, 0]} />
    <Title t={t - 4} lines={['ANDREW', 'JACKSON']} y={400} size={100} color={GOLD} kicker="LEGEND SAYS" />
  </g>
);
export const S35: S = ({ t }) => (   // his wagon froze on the road: horses straining, wheels locked
  <g>
    <Bg id="35" top="#5A6A8A" bot="#E0C8A0" />
    <Hills id="35h" y={1060} c="#6A7A4A" amp={30} tufts={30} />
    <Oak x={120} y={1160} s={0.7} seed="35o" t={t} />
    <path d="M -300 1400 Q 540 1300 1380 1420 L 1380 1700 L -300 1700 Z" fill="#B89870" />
    <Wagon x={300} y={1460} s={0.85} t={t} strain={1} />
    {[0, 1, 2].map((i) => <circle key={i} cx={560 + i * 50 + Math.sin(t * 0.3 + i) * 10} cy={1440 - i * 20} r={20 + i * 8} fill="#D8C0A0" opacity={0.5} />)}
    <Tag t={t - 4} text="THE WAGON WON'T MOVE" x={540} y={420} c="#FFFFFF" s={48} />
  </g>
);
export const S36: S = ({ t }) => (   // until a voice let it go: the wheels turn, a wisp drifts away
  <g>
    <Bg id="36" top="#5A6A8A" bot="#E0C8A0" />
    <path d="M -300 1400 Q 540 1300 1380 1420 L 1380 1700 L -300 1700 Z" fill="#B89870" />
    <g transform={`translate(${-120 - t * 3} 0)`}><Wagon x={540} y={1460} s={1.1} t={t} spin={t * 8} /></g>
    <Wisp x={820} y={900} t={t} s={1.4} seed="w36" o={0.6} len={400} />
    <Bubble t={t - 4} x={600} y={720} lines={['GO ON,', 'GENERAL.']} size={64} ghost c="#2A4A6A" tail={1} />
  </g>
);

// ---------------------------------------------------------------- she torments John Bell
export const S37: S = ({ t }) => (   // but the witch hates one man: huge glowing eyes over him
  <g>
    <Night id="37" t={t} />
    <Eyes x={540} y={820} s={2.6} c={RED} t={t} o={clamp(t / 8)} />
    <Glow x={540} y={820} r={500} c={RED} o={0.15} />
    <T x={540} feet={1500} t={t} s={1.0} pose="cover" face="scared" {...JOHN} rim={RED} look={[0, -1]} />
    <Title t={t - 2} lines={['SHE HATES', 'ONE MAN']} y={400} size={100} color={RED} />
  </g>
);
export const S38: S = ({ t }) => (   // John Bell, portrait
  <g>
    <Bg id="38" top="#3A2A1A" bot="#7A5A3A" />
    <g transform="translate(540 1000)"><rect x={-330} y={-420} width={660} height={760} rx={20} fill="#8A6A3A" stroke={INK} strokeWidth={10} /><rect x={-300} y={-390} width={600} height={700} fill="#2A2420" /></g>
    <T x={540} feet={1520} t={t} s={1.45} pose="stand" face="worried" {...JOHN} rim={GOLD} look={[0.2, 0]} />
    <Tag t={t - 4} text="JOHN BELL" x={540} y={420} c={GOLD} s={64} />
  </g>
);
export const S39: S = ({ t }) => (   // his tongue swells: he clutches his throat
  <g>
    <LogWall t={t} floor={1800} dark={0.5} />
    <Glow x={540} y={1000} r={400} c={RED} o={0.18} />
    <g transform={`translate(${Math.sin(t * 1.3) * 4} 0)`}><T x={540} feet={1900} t={t} s={2.1} pose="cover" face="disgust" {...JOHN} rim={RED} look={[0, 0]} /></g>
    <Tag t={t - 4} text="HIS TONGUE SWELLS" x={540} y={420} c={RED} s={52} />
  </g>
);
export const S40: S = ({ t }) => (   // his face twitches: jittering close-up with tremor lines
  <g>
    <Bg id="40" top="#1A1010" bot="#3A2020" />
    <g transform={`translate(${(t % 6 < 2 ? 12 : -8)} ${(t % 4 < 2 ? 6 : -4)}) rotate(${t % 8 < 3 ? 3 : -2} 540 1100)`}><T x={540} feet={2200} t={t} s={2.7} pose="stand" face={t % 10 < 5 ? 'scared' : 'disgust'} {...JOHN} rim={RED} look={[t % 7 < 3 ? -1 : 1, 0]} /></g>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${180 - i * 30} ${900 + i * 60} q 20 -16 0 -32 q -20 -16 0 -32`} stroke={RED} strokeWidth={6} fill="none" opacity={t % 6 < 3 ? 0.8 : 0.3} />)}
    <Tag t={t - 4} text="HIS FACE TWITCHES" x={540} y={420} c={RED} s={50} />
  </g>
);
export const S41: S = ({ t }) => (   // for three years: calendar pages fly 1817, 1818, 1819, 1820
  <g>
    <LogWall t={t} floor={1700} dark={0.5} />
    {['1817', '1818', '1819', '1820'].map((y, i) => { const k = clamp((t - i * 12) / 12); return i < 3 ?
      <g key={y} opacity={1 - clamp((t - i * 12 - 10) / 4)}><Cal x={540 + k * 600} y={1000 - k * 300} rot={k * 40} month="YEAR" year={y} s={1.2} /></g>
      : <Cal key={y} x={540} y={1000} month="YEAR" year={y} s={1.2} />; }).reverse()}
    <Tag t={t - 4} text="THREE YEARS" x={540} y={420} c={RED} s={60} />
  </g>
);
export const S42: S = ({ t }) => (   // one December morning: the farm under snow
  <g>
    <Farm t={t} snow houseX={460} houseY={1260} hs={1.0} />
    <BareTree x={940} y={1400} s={0.9} seed="42b" t={t} snow />
    <Cal x={830} y={820} s={0.6} month="DECEMBER" day="20" year="1820" rot={6} />
    <Tag t={t - 4} text="ONE DECEMBER MORNING" x={540} y={420} c="#FFFFFF" s={46} />
  </g>
);
export const S43: S = ({ t }) => (   // he won't wake up: the family by the bed, grey morning light
  <g>
    <LogWall t={t} floor={1450} dark={0.2} />
    <Rays x={900} y={300} t={t} n={5} o={0.2} dir={130} />
    <Bed x={600} y={1160} s={0.9} t={t}>
      <g transform="translate(170 -262) rotate(-90)"><T x={0} feet={0} t={t} s={0.95} pose="stand" face="sleep" {...JOHN} rim="#C8D8E8" look={[0, 0]} shadow={false} /></g>
    </Bed>
    <T x={180} feet={1560} t={t} s={0.85} pose="cover" face="sad" kind="dress" hair="bun" hat="hood" accent="#3A3A5A" seed="lucy" rim="#C8D8E8" look={[1, 0]} />
    <Tag t={t - 4} text="HE WON'T WAKE UP" x={540} y={420} c="#C8D8E8" s={52} />
  </g>
);
export const S44: S = ({ t }) => (   // his son finds the bottle in the cupboard and holds it up
  <g>
    <LogWall t={t} floor={1600} dark={0.3} />
    <g transform="translate(260 1600)"><rect x={-200} y={-900} width={400} height={900} fill="#5A3A22" stroke={INK} strokeWidth={6} />{[-700, -450, -200].map((sy) => <rect key={sy} x={-190} y={sy} width={380} height={20} fill="#3A2414" />)}
      {[[-120, -700], [0, -700], [100, -450], [-80, -450]].map(([jx, jy], i) => <g key={i}><rect x={jx - 30} y={jy - 110} width={60} height={110} rx={16} fill={['#8A6A3A', '#5A7A8A', '#A88A5A', '#6A5A4A'][i]} stroke={INK} strokeWidth={3} /><rect x={jx - 20} y={jy - 124} width={40} height={18} fill="#B08A5A" /></g>)}</g>
    <T x={680} feet={1620} t={t} s={1.2} pose="raise" face="shock" kind="coat" hair="short" accent="#3A4A6A" seed="son" rim={EMBER2} look={[0.5, -1]} hold={<g transform="translate(0 -30) scale(0.45)"><Bottle x={0} y={0} t={t} /></g>} />
    <Tag t={t - 4} text="HIS SON FINDS IT" x={540} y={420} c="#9AE0A8" s={52} />
  </g>
);
export const S45: S = ({ t }) => (   // they test a drop on the cat
  <g>
    <LogWall t={t} floor={1350} dark={0.3} />
    <Cat x={520} y={1520} s={1.3} t={t} />
    <g transform={`translate(700 ${lerp(820, 900, clamp(t / 20))}) rotate(-140)`}><Bottle x={0} y={0} t={t} s={0.9} glow={0.6} /></g>
    {t > 16 ? <circle cx={660} cy={1000 + (t - 16) * 20} r={14} fill="#2A4A22" opacity={(t - 16) * 20 < 400 ? 1 : 0} /> : null}
    <Tag t={t - 4} text="A DROP ON THE CAT" x={540} y={420} c="#9AE0A8" s={50} />
  </g>
);
export const S46: S = ({ t }) => (   // the cat dies
  <g>
    <LogWall t={t} floor={1350} dark={0.5} />
    <Cat x={520} y={1520} s={1.3} t={t} down={clamp((t - 6) / 14)} />
    <Title t={t - 18} lines={['THE CAT DIES']} y={420} size={100} color={RED} />
  </g>
);
export const S47: S = ({ t }) => (   // at his funeral: mourners at the grave under bare trees
  <g>
    <Bg id="47" top="#5A6478" bot="#B8BCC4" />
    <Hills id="47h" y={1100} c="#5A6058" amp={30} tufts={0} />
    <BareTree x={160} y={1220} s={1.0} seed="47a" t={t} />
    <BareTree x={940} y={1200} s={0.8} seed="47b" t={t} />
    <Grave x={540} y={1340} s={0.9} name={['JOHN', 'BELL']} fresh />
    {[0, 1, 2, 3].map((i) => <T key={i} x={160 + i * 250} feet={1560 + (i % 2) * 20} t={t + i * 6} s={0.72} pose={i === 1 ? 'cover' : 'stand'} face="sad" kind={(['coat', 'dress', 'coat', 'dress'] as const)[i]} hair={(['beard', 'bun', 'short', 'long'] as const)[i]} hat={(['top', 'hood', 'brim', 'hood'] as const)[i]} seed={`mo${i}`} rim="#E8ECF4" look={[i < 2 ? 1 : -1, 0.3]} flip={i > 1} />)}
    <Tag t={t - 4} text="THE FUNERAL" x={540} y={420} c="#FFFFFF" />
  </g>
);
export const S48: S = ({ t }) => (   // the voice sings over the grave, loud and happy; mourners recoil
  <g>
    <Bg id="48" top="#3A4458" bot="#8A90A0" />
    <Grave x={540} y={1360} s={1.1} name={['JOHN', 'BELL']} fresh />
    <Kate x={540} y={1100} s={0.7} t={t} mouth={0.7} o={0.8} />
    <Notes x={540} y={900} t={t} n={9} spread={800} />
    {[0, 1].map((i) => <T key={i} x={i ? 900 : 170} feet={1580} t={t + i * 5} s={0.8} pose="shock" face="shock" kind={i ? 'dress' : 'coat'} hair={i ? 'bun' : 'beard'} hat={i ? 'hood' : 'top'} seed={`mo${i}`} rim="#E8ECF4" look={[i ? -1 : 1, -0.5]} flip={!!i} />)}
    <Tag t={t - 4} text="SINGING OVER HIS GRAVE" x={540} y={420} c={SPEC} s={46} />
  </g>
);

// ---------------------------------------------------------------- she leaves
export const S49: S = ({ t }) => (   // 1821: the witch drifts out of the window into the night
  <g>
    <LogWall t={t} floor={1700} dark={0.6} />
    <g transform="translate(540 960)"><rect x={-260} y={-330} width={520} height={660} fill="#0A1430" stroke="#2A1A0E" strokeWidth={20} /><Moon x={120} y={-150} r={80} c={MOONC} /><path d="M 0 -330 V 330 M -260 0 H 260" stroke="#2A1A0E" strokeWidth={14} /></g>
    <Kate x={lerp(540, 700, clamp(t / 60))} y={lerp(1400, 1200, clamp(t / 60))} s={lerp(0.8, 0.3, clamp(t / 60))} t={t} o={1 - clamp((t - 40) / 30) * 0.6} />
    <Title t={t - 2} lines={['1821']} y={400} size={150} color={SPEC} kicker="KATE SAYS GOODBYE" />
  </g>
);
export const S50: S = ({ t }) => (   // she promises to come back in seven years
  <g>
    <Night id="50" t={t} />
    <Glow x={540} y={1000} r={450} c={SPEC2} o={0.2} />
    <g transform={`translate(540 1000) scale(${popIn(t - 4)})`}>
      <circle r={300} fill="none" stroke={SPEC} strokeWidth={12} />
      {Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; return <circle key={i} cx={Math.cos(a) * 300} cy={Math.sin(a) * 300} r={26} fill={i < Math.floor(t / 6) ? SPEC : '#1A2A3A'} stroke={SPEC} strokeWidth={5} />; })}
      <text y={70} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={240} fill={SPEC}>7</text>
    </g>
    <Bubble t={t - 10} x={540} y={600} lines={['SEE YOU IN', 'SEVEN YEARS']} size={54} ghost c={INK} tail={0} />
  </g>
);
export const S51: S = ({ t }) => (   // and some say she did: 1828, eyes at the window again
  <g>
    <Farm t={t} night houseX={420} houseY={1300} hs={1.05} corn={false} />
    <Eyes x={470} y={1120} s={0.5} t={t} o={clamp((t - 10) / 10)} />
    <Cal x={830} y={780} s={0.55} month="1828" rot={6} c="#2A4A7A" />
    <Tag t={t - 4} text="AND SOME SAY SHE DID" x={540} y={420} c={SPEC} s={48} />
  </g>
);

// ---------------------------------------------------------------- what was it?
export const S52: S = ({ t }) => (   // so what was it? a big question mark over the farm at dusk
  <g>
    <Farm t={t} dusk houseX={420} houseY={1300} hs={0.9} />
    <text x={540} y={1060} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={360} fill={SPEC} stroke={INK} strokeWidth={14} paintOrder="stroke" transform={`scale(${popIn(t - 4)})`} style={{ transformOrigin: '540px 960px' }}>?</text>
    <Title t={t - 2} lines={['SO WHAT', 'WAS IT?']} y={400} size={104} color={SPEC} />
  </g>
);
export const S53: S = ({ t }) => (   // most of the story comes from a book written 70+ years later (Ingram, 1894)
  <g>
    <Bg id="53" top="#2A1A10" bot="#5A3A20" />
    <Glow x={540} y={1000} r={500} c={EMBER} o={0.25} />
    <Book x={540} y={1080} s={0.95} rot={-3} title={['AN AUTHENTICATED', 'HISTORY OF THE', 'BELL WITCH']} sub="M. V. Ingram, 1894" />
    <g transform={`translate(800 720) scale(${popIn(t - 14)}) rotate(8)`}><rect x={-150} y={-56} width={300} height={100} rx={12} fill={RED} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={56} fill="#FFF">70+ YRS</text></g>
    <Tag t={t - 4} text="WRITTEN 70 YEARS LATER" x={540} y={420} c={GOLD} s={46} />
  </g>
);
export const S54: S = ({ t }) => (   // some blame Betsy's teacher: a schoolroom, chalkboard
  <g>
    <LogWall t={t} floor={1500} dark={0.1} />
    <g transform="translate(540 900)"><rect x={-420} y={-260} width={840} height={440} rx={10} fill="#2A3A30" stroke="#6A4428" strokeWidth={22} />
      <text y={-120} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={64} fill="#E8E8E0" opacity={0.85}>A trick?</text>
      <path d="M -260 -20 q 60 -40 120 0 t 120 0 t 120 0" stroke="#E8E8E0" strokeWidth={5} fill="none" opacity={0.7} /></g>
    <T x={760} feet={1580} t={t} s={1.0} pose="point" face="smug" kind="coat" hair="short" accent="#3A5A3A" seed="powell" rim="#FFF4D8" look={[-0.6, -0.4]} flip />
    <T x={260} feet={1600} t={t} s={0.8} pose="stand" face="worried" {...BETSY} rim="#FFF4D8" look={[1, -0.2]} />
    <Tag t={t - 4} text="BETSY'S TEACHER" x={540} y={420} c={GOLD} s={54} />
  </g>
);
export const S55: S = ({ t }) => (   // who later married her: a wedding under an arch of flowers
  <g>
    <Bg id="55" top="#8AB0D8" bot="#F0E0C8" />
    <Hills id="55h" y={1160} c="#7AAA4A" amp={30} tufts={40} flowers />
    <Oak x={140} y={1280} s={0.75} seed="55o" t={t} />
    <path d="M 290 1520 L 290 900 Q 540 640 790 900 L 790 1520" stroke="#8A6A4A" strokeWidth={22} fill="none" />
    {Array.from({ length: 16 }, (_, i) => { const a = Math.PI * (1 - i / 15), r = 250; return <circle key={i} cx={540 + Math.cos(a) * r} cy={900 - Math.sin(a) * (r * 0.95) + 10} r={26} fill={['#F0A0B0', '#FFFFFF', '#F8D070'][i % 3]} stroke={INK} strokeWidth={3} />; })}
    <T x={430} feet={1540} t={t} s={1.0} pose="stand" face="happy" kind="dress" hair="long" hat="hood" accent="#FFFFFF" seed="betsy" rim="#FFF4D8" look={[1, 0]} />
    <T x={650} feet={1540} t={t} s={1.05} pose="stand" face="smug" kind="coat" hair="short" accent="#3A5A3A" seed="powell" rim="#FFF4D8" look={[-1, 0]} flip />
    <Tag t={t - 4} text="MARRIED HER IN 1824" x={540} y={420} c="#FFFFFF" s={48} />
  </g>
);
export const S56: S = ({ t }) => (   // others say the whole town scared itself: a lantern crowd spooked by its own shadows
  <g>
    <Night id="56" t={t} />
    <Hills id="56h" y={1300} c="#0C1418" amp={20} tufts={30} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M ${140 + i * 200} 1380 L ${80 + i * 200} 700 L ${200 + i * 200} 700 Z`} fill="#000" opacity={0.25} />
      <T x={140 + i * 200} feet={1400 + (i % 2) * 30} t={t + i * 7} s={0.68} pose={(['shock', 'cover', 'point', 'shock', 'cover'] as const)[i]} face="scared" kind={(['coat', 'dress', 'coat', 'worker', 'dress'] as const)[i]} hair={(['beard', 'bun', 'short', 'short', 'long'] as const)[i]} hat={(['brim', 'hood', 'top', 'cap', 'none'] as const)[i] as TP['hat']} seed={`town${i}`} rim={EMBER2} look={[i % 2 ? -1 : 1, 0]} flip={i % 2 === 1} /></g>)}
    <Glow x={540} y={1300} r={400} c={EMBER} o={0.2} />
    <Tag t={t - 4} text="THE TOWN SCARED ITSELF" x={540} y={420} c={EMBER2} s={46} />
  </g>
);

// ---------------------------------------------------------------- today
export const S57: S = ({ t }) => (   // the cave on that land today
  <g>
    <Bg id="57" top="#5A7AA0" bot="#C8D8C8" />
    <Hills id="57h" y={900} c="#5A7A3A" amp={40} tufts={30} />
    <defs><linearGradient id="bwCave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9A9284" /><stop offset="1" stopColor="#4A463E" /></linearGradient></defs>
    <path d="M -300 1600 L -300 760 Q 100 640 540 700 Q 980 640 1380 760 L 1380 1600 Z" fill="url(#bwCave)" />
    {Array.from({ length: 7 }, (_, i) => <path key={`st${i}`} d={`M -300 ${820 + i * 100} Q 200 ${790 + i * 100 + (i % 2) * 30} 540 ${810 + i * 100} T 1380 ${820 + i * 100}`} stroke="#3A362E" strokeWidth={4} fill="none" opacity={0.45} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={`ms${i}`} d={`M ${-100 + i * 240} ${740 + (i % 2) * 20} q 40 30 90 6 q 20 40 -10 60 q -50 -10 -80 -66 Z`} fill="#4A6A3A" opacity={0.8} />)}
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-200 + i * 160} ${760 + (i % 3) * 30} q 60 ${80 + (i % 2) * 40} ${20} ${200 + (i % 3) * 60}`} stroke="#5A564C" strokeWidth={6} fill="none" />)}
    <path d="M 260 1500 Q 240 1000 540 980 Q 840 1000 820 1500 Z" fill="#0A0806" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${340 + i * 90} ${1000 + (i % 2) * 10} l 20 ${60 + (i % 3) * 30} l 20 ${-60 - (i % 3) * 30}`} fill="#5A564C" />)}
    <Fir x={100} y={840} s={0.6} seed="57f" t={t} /><Oak x={980} y={900} s={0.6} seed="57o" t={t} />
    <Rock x={200} y={1560} s={0.9} seed="57r" moss /><Rock x={880} y={1540} s={0.7} seed="57s" moss />
    <path d="M 120 1600 Q 540 1480 960 1600" stroke="#8A6A4A" strokeWidth={14} fill="none" />
    <Tag t={t - 4} text="THE BELL WITCH CAVE" x={540} y={420} c="#FFFFFF" s={50} />
  </g>
);
export const S58: S = ({ t }) => (   // visitors with flashlights inside; knocks in the dark
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#0A0806" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-100 + i * 150} 500 l 30 ${100 + (i % 3) * 60} l 30 ${-100 - (i % 3) * 60}`} fill="#2A2620" />)}
    <path d="M -300 1450 Q 540 1380 1380 1460 L 1380 2200 L -300 2200 Z" fill="#2A2620" />
    {[0, 1].map((i) => <g key={i}><path d={`M ${300 + i * 420} 1060 L ${700 - i * 400} 760 L ${780 - i * 360} 900 Z`} fill="#FFF4C8" opacity={0.18} />
      <T x={300 + i * 420} feet={1500} t={t + i * 9} s={0.9} pose="hold" face="scared" kind="modern" hair={i ? 'long' : 'short'} hat={i ? 'none' : 'cap'} seed={`tour${i}`} rim="#FFF4C8" look={[i ? -1 : 1, -0.6]} flip={!!i} hold={<rect x={-8} y={-30} width={16} height={50} rx={6} fill="#3A3A40" />} /></g>)}
    <Knock x={540} y={700} t={t - 6} every={14} c="#FFFFFF" s={0.8} />
    <Tag t={t - 4} text="VISITORS HEAR KNOCKING" x={540} y={420} c="#FFFFFF" s={46} />
  </g>
);
export const S59: S = ({ t }) => (   // a woman's voice whispers a visitor's name
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#06080C" />
    <T x={360} feet={1900} t={t} s={2.2} pose="stand" face="scared" kind="modern" hair="short" seed="tour0" rim={SPEC} look={[1, 0]} />
    <Kate x={860} y={1500} s={0.9} t={t} o={0.6} mouth={0.3} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${720 - i * 40} ${880 + i * 20} q -60 -20 -120 0`} stroke={SPEC} strokeWidth={6} fill="none" opacity={((t * 0.05 + i * 0.3) % 1)} />)}
    <text x={720} y={760} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={56} fill={SPEC} opacity={clamp((t - 8) / 10)}>…your name…</text>
    <Tag t={t - 4} text="A WOMAN'S VOICE" x={540} y={420} c={SPEC} s={52} />
  </g>
);
export const S60: S = ({ t }) => (   // tonight: your bedroom, a knock from inside the wall
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#1A2034" />
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-300 + i * 120} y1={-300} x2={-300 + i * 120} y2={1400} stroke="#222A40" strokeWidth={6} />)}
    <rect x={-300} y={1400} width={W + 600} height={800} fill="#2A2420" />
    <g transform="translate(820 760)"><rect x={-130} y={-170} width={260} height={340} fill="#0A1430" stroke="#3A3A4A" strokeWidth={14} /><Moon x={40} y={-60} r={50} c={MOONC} /><path d="M 0 -170 V 170 M -130 0 H 130" stroke="#3A3A4A" strokeWidth={8} /></g>
    <Bed x={460} y={1150} s={0.85} t={t}>
      <g transform="translate(170 -262) rotate(-90)"><T x={0} feet={0} t={t} s={0.95} pose="stand" face="scared" kind="modern" hair="short" seed="you" rim={SPEC} look={[0, -1]} shadow={false} /></g>
    </Bed>
    <Knock x={200} y={900} t={t - 6} every={16} c={SPEC} />
    <Title t={t - 2} lines={['TONIGHT']} y={400} size={120} color={SPEC} />
  </g>
);
export const S61: S = ({ t }) => (   // don't knock back: a hand stops an inch from the wall
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#1A2034" />
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-300 + i * 120} y1={-300} x2={-300 + i * 120} y2={2200} stroke="#222A40" strokeWidth={6} />)}
    <rect x={540} y={-300} width={900} height={2500} fill="#141A2C" />
    <g transform={`translate(${lerp(140, 380, eout(clamp(t / 12)))} 1000)`}>
      <rect x={-500} y={-60} width={520} height={120} rx={50} fill="#1A1A22" />
      <path d="M 0 -70 Q 80 -90 120 -50 Q 150 0 120 50 Q 70 80 0 70 Z" fill="#0A0A10" stroke={SPEC} strokeWidth={4} />
      {[-40, -10, 20].map((fy, i) => <rect key={i} x={110} y={fy} width={50} height={26} rx={13} fill="#0A0A10" stroke={SPEC} strokeWidth={3} />)}
    </g>
    <Eyes x={760} y={1000} s={0.9} c={RED} t={t} o={clamp((t - 10) / 10)} />
    <Title t={t - 4} lines={["DON'T", 'KNOCK BACK']} y={400} size={110} color={RED} />
  </g>
);
export const S62: S = ({ t }) => (   // follow for part ten: the witch's eyes in the dark
  <g>
    <Night id="62" t={t} />
    <Kate x={540} y={1500} s={1.0} t={t} o={0.6} reach={0.8} />
    <Title t={t - 2} lines={['FOLLOW', 'FOR PART 10']} y={400} size={100} color={SPEC} kicker="GRIMFOLK" />
  </g>
);
