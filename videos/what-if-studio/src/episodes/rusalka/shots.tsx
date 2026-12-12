import React from 'react';
import { random } from 'remotion';
import { ShotProps } from '../../engine';
import {
  OL, W, clamp, lerp, eout, ein, SKIN, PALE, PALE2, Sky, DUSK, NIGHT, NOON, Halo, MoonD, Sun, Stars, Motes, Land, River, Rings, Bubbles,
  Reeds, Birch, Willow, Herb, Nettles, Grass, Izba, LogRoom, Bed, Person, P,
} from './kit';
import words from './words.json';

// "Wormwood or parsley?" (Rule Tales #1): the Slavic rusalka. Flat vector storybook look (after @someones_mystery):
// thin dark outlines, violet/pink dusk, warm interiors, nearly static shots with slow pushes. Nothing from Grimfolk.

type S = React.FC<ShotProps>;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
/** Frames since the n-th time `word` is spoken (f = absolute frame). */
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
const rad = (d: number) => (d * Math.PI) / 180;
const pop = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + Math.sin(k * Math.PI) * 0.25 * (1 - k) + (eout(k) - 1) * 0 - (1 - eout(k)));
const WW = (p: { s?: number; rot?: number; glow?: number; t?: number }) => <Herb x={0} y={0} kind="wormwood" {...p} />;

// ---------------------------------------------------------------- local kit
const UNDER = ['#3E8A92', '#2A5C74', '#1A3656', '#0E1A34'];
/** Under the river: a gradient, the silvery surface seen from below, god rays, specks. */
const Under: React.FC<{ t: number; surf?: number; dark?: number }> = ({ t, surf = 180, dark = 0 }) => (
  <g>
    <Sky id={`u${surf}`} stops={UNDER} />
    {Array.from({ length: 7 }, (_, i) => { const x = 80 + i * 160 + Math.sin(t * 0.02 + i) * 30;
      return <path key={i} d={`M ${x - 30} ${surf} L ${x + 30} ${surf} L ${x + 220} 2000 L ${x + 60} 2000 Z`} fill="#BFF4F0" opacity={0.07 + 0.04 * Math.sin(t * 0.05 + i * 2)} />; })}
    <rect x={-300} y={-300} width={W + 600} height={surf + 300} fill="#8ED0CC" />
    <path d={`M -300 ${surf} ${Array.from({ length: 30 }, (_, i) => `Q ${-300 + i * 60 + 30} ${surf + 14 * Math.sin(t * 0.1 + i)} ${-240 + i * 60} ${surf}`).join(' ')}`} stroke="#E8FFFC" strokeWidth={5} fill="none" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={random(`sp${i}`) * 1080} cy={surf + random(`sq${i}`) * 1600 - ((t * 0.6 * (1 + random(`sv${i}`))) % 200)} r={2 + random(`sr${i}`) * 3} fill="#D8FFF8" opacity={0.35} />)}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${100 + i * 230} 2000 q ${Math.sin(t * 0.04 + i) * 40} -200 ${-10 + Math.sin(t * 0.03 + i) * 60} -${360 + i * 40}`} stroke="#1E4A3A" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    {dark > 0 ? <rect x={-300} y={-300} width={W + 600} height={2500} fill="#050A18" opacity={dark} /> : null}
  </g>
);
/** A pale drowned hand with long fingers, reaching up (angle in degrees, 0 = up). */
const PaleHand: React.FC<{ x: number; y: number; s?: number; a?: number; t: number; arm?: number }> = ({ x, y, s = 1, a = 0, t, arm = 500 }) => {
  const curl = Math.sin(t * 0.15) * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d={`M -34 ${arm} L -30 40 L 30 40 L 34 ${arm} Z`} fill={PALE} stroke={OL} strokeWidth={4} />
      <path d={`M -10 ${arm} L -6 60`} stroke={PALE2} strokeWidth={8} opacity={0.6} />
      <path d="M -44 50 Q -50 -10 -30 -30 L 34 -30 Q 50 -10 44 50 Z" fill={PALE} stroke={OL} strokeWidth={4} />
      {[-30, -10, 10, 30].map((fx, i) => { const L = [70, 92, 88, 66][i]; return <g key={i}>
        <path d={`M ${fx} -24 q ${curl * (i - 1.5) * 0.4} ${-L / 2} ${fx * 0.15 + curl} ${-L}`} stroke={OL} strokeWidth={20} fill="none" strokeLinecap="round" />
        <path d={`M ${fx} -24 q ${curl * (i - 1.5) * 0.4} ${-L / 2} ${fx * 0.15 + curl} ${-L}`} stroke={PALE} strokeWidth={13} fill="none" strokeLinecap="round" />
        <circle cx={fx + fx * 0.15 + curl} cy={-24 - L + 4} r={3.5} fill="#5A7A80" /></g>; })}
      <path d="M -44 30 q -40 -10 -56 -50" stroke={OL} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M -44 30 q -40 -10 -56 -50" stroke={PALE} strokeWidth={15} fill="none" strokeLinecap="round" />
      {[0, 1].map((k) => <path key={k} d={`M ${-20 + k * 30} 0 q 6 14 0 24`} stroke={PALE2} strokeWidth={3} fill="none" />)}
    </g>
  );
};
/** A wooden footbridge out over the water. */
const Bridge: React.FC<{ x: number; y: number; s?: number; len?: number }> = ({ x, y, s = 1, len = 600 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <rect key={i} x={40 + i * (len / 3)} y={0} width={22} height={260} fill="#5A3E2A" stroke={OL} strokeWidth={3} />)}
    <rect x={0} y={-30} width={len} height={40} fill="#A87A50" stroke={OL} strokeWidth={4} />
    {Array.from({ length: Math.floor(len / 46) }, (_, i) => <line key={i} x1={i * 46} y1={-30} x2={i * 46} y2={10} stroke={OL} strokeWidth={2} opacity={0.6} />)}
    <rect x={0} y={10} width={len} height={14} fill="#7A5434" stroke={OL} strokeWidth={3} />
  </g>
);
/** A wheat field band with stalks. */
const Wheat: React.FC<{ y: number; t: number; n?: number; c?: string }> = ({ y, t, n = 70, c = '#E8B85A' }) => (
  <g>
    <rect x={-300} y={y} width={W + 600} height={2200 - y} fill="#D89A48" />
    {Array.from({ length: n }, (_, i) => { const x = -100 + i * 19 + random(`wx${i}`) * 10, h = 120 + random(`wh${i}`) * 80, yy = y + 30 + random(`wy${i}`) * 40, sw = Math.sin(t * 0.05 + i * 0.4) * 8;
      return <g key={i}><path d={`M ${x} ${yy} q ${sw / 2} ${-h / 2} ${sw} ${-h}`} stroke="#B07A30" strokeWidth={4} fill="none" />
        <ellipse cx={x + sw} cy={yy - h - 14} rx={8} ry={22} fill={c} stroke={OL} strokeWidth={2} transform={`rotate(${sw * 2} ${x + sw} ${yy - h - 14})`} /></g>; })}
  </g>
);
/** A woven wattle fence (pleten) with posts. */
const Wattle: React.FC<{ y: number; x0?: number; x1?: number; h?: number }> = ({ y, x0 = -200, x1 = 1280, h = 200 }) => (
  <g>
    {Array.from({ length: Math.ceil((x1 - x0) / 110) + 1 }, (_, i) => <rect key={i} x={x0 + i * 110 - 9} y={y - h - 30} width={18} height={h + 40} rx={8} fill="#6A4A30" stroke={OL} strokeWidth={3} />)}
    {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M ${x0} ${y - 20 - j * (h / 6)} ${Array.from({ length: Math.ceil((x1 - x0) / 55) }, (_, i) => `q 27 ${i % 2 ? -12 : 12} 55 0`).join(' ')}`} stroke={j % 2 ? '#9A7448' : '#8A643C'} strokeWidth={h / 7} fill="none" />)}
    {Array.from({ length: 6 }, (_, j) => <path key={j} d={`M ${x0} ${y - 20 - j * (h / 6) - h / 14} H ${x1}`} stroke={OL} strokeWidth={2} opacity={0.5} />)}
  </g>
);
/** A splash crown of drops. */
const Splash: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
    {Array.from({ length: 9 }, (_, i) => { const a = -150 + i * 15, r = eout(k) * 220; return <g key={i}>
      <ellipse cx={Math.cos(rad(a)) * r} cy={Math.sin(rad(a)) * r * 1.2 + k * k * 180} rx={12} ry={18} fill="#E8FAFF" stroke={OL} strokeWidth={2} /></g>; })}
    <path d={`M -90 0 Q -60 ${-120 * Math.sin(k * Math.PI)} -20 -10 Q 0 ${-160 * Math.sin(k * Math.PI)} 20 -10 Q 60 ${-120 * Math.sin(k * Math.PI)} 90 0 Z`} fill="#CFF2FF" stroke={OL} strokeWidth={3} />
  </g>
);
/** Wavy smell lines. */
const Stink: React.FC<{ x: number; y: number; t: number; c?: string; n?: number }> = ({ x, y, t, c = '#9AC07A', n = 3 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = ((t * 0.02 + i / n) % 1); return <path key={i} d={`M ${x + (i - 1) * 50} ${y - k * 200} q 20 -20 0 -40 q -20 -20 0 -40 q 20 -20 0 -40`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(k * Math.PI)} />; })}</g>
);
/** A cottage window from inside at night: frame, moonlit glass, embroidered curtains. */
const Window: React.FC<{ x: number; y: number; s?: number; t: number; herbs?: number; hand?: number; face?: number }> = ({ x, y, s = 1, t, herbs = 0, hand = 0, face = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-300} width={460} height={560} fill="#1A1E44" stroke={OL} strokeWidth={6} />
    <g><clipPath id={`wc${x}`}><rect x={-230} y={-300} width={460} height={560} /></clipPath>
      <g clipPath={`url(#wc${x})`}>
        <Sky id={`wn${x}`} stops={NIGHT} y0={-300} y1={260} /><Stars t={t} n={14} seed="wst" y1={-100} />
        <MoonD x={120} y={-180} r={50} />
        <path d="M -230 160 Q -100 110 0 150 Q 120 190 230 130 L 230 260 L -230 260 Z" fill="#1E2A3A" />
        {face > 0 ? <g opacity={face}><ellipse cx={-40} cy={60} rx={80} ry={96} fill={PALE} stroke={OL} strokeWidth={4} />
          <path d="M -120 70 Q -126 -60 -40 -50 Q 46 -60 40 70 Q 10 -10 -40 -16 Q -90 -10 -120 70 Z" fill="#1E3A3E" />
          {[-1, 1].map((sd) => <ellipse key={sd} cx={-40 + sd * 28} cy={58} rx={14} ry={18} fill="#05090A" />)}
          {[-1, 1].map((sd) => <circle key={sd} cx={-40 + sd * 28 + 4} cy={52} r={4} fill="#FFFFFF" />)}
          <path d="M -58 110 Q -40 122 -22 110" stroke={OL} strokeWidth={4} fill="none" /></g> : null}
        {hand > 0 ? <g opacity={hand}><PaleHand x={90} y={160} s={1.1} a={-8} t={0} arm={300} />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${60 + k * 30} 180 q 4 ${20 + ((t * 2 + k * 30) % 60)} 0 ${40 + ((t * 2 + k * 30) % 60)}`} stroke="#CFEFFF" strokeWidth={4} fill="none" />)}</g> : null}
        <path d="M -200 -260 L -60 -300 M 40 -300 L 200 -200" stroke="#FFFFFF" strokeWidth={10} opacity={0.08} />
      </g></g>
    <path d="M 0 -300 V 260 M -230 -20 H 230" stroke="#6A4A30" strokeWidth={18} />
    <rect x={-250} y={-320} width={500} height={600} fill="none" stroke="#7A5434" strokeWidth={30} />
    <rect x={-250} y={-320} width={500} height={600} fill="none" stroke={OL} strokeWidth={4} />
    {[-1, 1].map((sd) => <g key={sd}>
      <path d={`M ${sd * 250} -330 Q ${sd * 200} 0 ${sd * 250} 300 L ${sd * 330} 300 L ${sd * 330} -330 Z`} fill="#F2EBDD" stroke={OL} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${sd * 262} ${-280 + k * 120} l ${sd * 50} 0`} stroke="#C43A3A" strokeWidth={8} strokeDasharray="8 6" />)}
    </g>)}
    <rect x={-290} y={280} width={580} height={36} fill="#8A5A38" stroke={OL} strokeWidth={4} />
    {herbs > 0 ? <g transform={`translate(0 ${-300 + (1 - eout(herbs)) * -40})`} opacity={clamp(herbs * 3)}><path d="M 0 -30 V 0" stroke="#C43A3A" strokeWidth={4} /><Herb x={0} y={0} s={0.42} rot={180} glow={0.8} t={t} /></g> : null}
  </g>
);
/** A wreath of flowers floating (Rusalka Week custom). */
const Wreath: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * 0.45})`}>
    <circle cx={0} cy={0} r={90} fill="none" stroke="#4A7A3A" strokeWidth={26} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <g key={i}><circle cx={Math.cos(a) * 90} cy={Math.sin(a) * 90} r={20} fill={['#F4F0E0', '#E8C85A', '#B8A8D8', '#E88A8A'][i % 4]} stroke={OL} strokeWidth={2} /><circle cx={Math.cos(a) * 90} cy={Math.sin(a) * 90} r={6} fill="#E8B03A" /></g>; })}
  </g>
);
const Ribbon: React.FC<{ x: number; y: number; t: number; c: string; i: number }> = ({ x, y, t, c, i }) => {
  const sw = Math.sin(t * 0.08 + i) * 24;
  return <path d={`M ${x} ${y} q ${10 + sw} 60 ${sw * 0.6} 120 q ${-10 + sw} 60 ${sw * 1.2} 130`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" />;
};
/** A table top seen from above: planks with grain. */
const Planks: React.FC<{ c?: string }> = ({ c = '#B07A4A' }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={-300} y={-300 + i * 320} width={W + 600} height={316} fill={i % 2 ? c : '#A87244'} stroke={OL} strokeWidth={3} />
      {[0, 1, 2].map((k) => <path key={k} d={`M -300 ${-220 + i * 320 + k * 80} q 400 ${random(`pg${i}${k}`) * 40 - 20} 800 0 t 800 0`} stroke="#8A5A30" strokeWidth={3} fill="none" opacity={0.5} />)}</g>)}
  </g>
);
const Glint: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : (
  <path transform={`translate(${x} ${y}) scale(${s * Math.sin(k * Math.PI)})`} d="M 0 -40 L 8 -8 L 40 0 L 8 8 L 0 40 L -8 8 L -40 0 L -8 -8 Z" fill="#FFFFFF" />
);
const Dusk: React.FC<{ t: number; id: string; moon?: boolean }> = ({ t, id, moon = true }) => <g><Sky id={id} stops={DUSK} />{moon ? <MoonD x={800} y={420} r={70} /> : null}<Stars t={t} n={24} y1={600} seed={id} /></g>;
const Night: React.FC<{ t: number; id: string; mx?: number; my?: number }> = ({ t, id, mx = 780, my = 430 }) => <g><Sky id={id} stops={NIGHT} /><Stars t={t} n={60} y1={1100} seed={id} /><MoonD x={mx} y={my} r={80} /></g>;
const Bank: React.FC<{ y: number; c?: string; seed?: string }> = ({ y, c = '#4A6A4A', seed = 'bk' }) => <Land y={y} c={c} c2="#3A5A3E" seed={seed} amp={24} />;
/** The village far off: small izbas, a church dome, smoke. */
const Village: React.FC<{ y: number; t: number; s?: number; night?: boolean }> = ({ y, t, s = 0.22, night }) => (
  <g>
    {[[120, 1], [330, 0.85], [560, 1.05], [800, 0.9], [990, 1]].map(([x, k], i) => <Izba key={i} x={x} y={y} s={s * k} lit={night} night={night} t={t} />)}
    <g transform={`translate(680 ${y - 10})`}><rect x={-30} y={-220} width={60} height={220} fill="#E8E0D0" stroke={OL} strokeWidth={3} /><path d="M -46 -220 Q -50 -300 0 -320 Q 50 -300 46 -220 Z" fill="#3A7AB0" stroke={OL} strokeWidth={3} /><path d="M 0 -320 V -370 M -16 -350 H 16" stroke="#E8C04E" strokeWidth={6} /></g>
  </g>
);

// ---------------------------------------------------------------- shots
// 1. Hook: the rusalka rises out of the dusk river with a bunch in each hand.
export const S1: S = ({ t }) => {
  const k = eout(clamp(t / 30));
  return <g>
    <Dusk t={t} id="s1" />
    <Willow x={-60} y={980} s={1.2} t={t} />
    <River y={1060} t={t} seed="s1" />
    <Halo x={540} y={1000} r={520} c="#F6C48A" o={0.3} />
    <Person kind="rusalka" x={450} y={2140 + (1 - k) * 260} s={2.3} t={t} face="sweet" pose={{ la: [8, 6], ra: [40, 70] }} look={[0, 0.3]} hold={<WW s={0.55} rot={-10} t={t} glow={0.6} />} />
    <River y={1640} t={t} seed="s1b" top="#4E3A72" />
    <Rings x={540} y={1650} t={t} n={3} s={1.6} />
    <Reeds x={980} y={1640} s={1.4} t={t} />
  </g>;
};
// 2. Her two pale hands, wormwood in one and parsley in the other.
export const S2: S = ({ t }) => <g>
  <Sky id="s2" stops={['#3A2A5E', '#7A4A84', '#C47A8A']} />
  <Halo x={540} y={900} r={600} c="#F6C48A" o={0.35} />
  <River y={1300} t={t} seed="s2" />
  <PaleHand x={330} y={1260} s={1.7} a={-8} t={t} />
  <PaleHand x={750} y={1260} s={1.7} a={8} t={t + 20} />
  <Herb x={300} y={1080} s={1.05} rot={-12} glow={0.7} t={t} />
  <Herb x={780} y={1080} s={1.05} rot={12} kind="parsley" />
  <Motes t={t} n={14} />
</g>;
// 3. Wide: a pale girl sits on a willow branch over the river at dusk.
export const S3: S = ({ t }) => <g>
  <Dusk t={t} id="s3" />
  <Village y={1010} t={t} s={0.15} />
  <Land y={1000} c="#5A5A7A" seed="s3h" amp={14} />
  <River y={1080} t={t} seed="s3" />
  <Willow x={300} y={1180} s={1.25} t={t} />
  <path d="M 260 640 Q 520 600 760 700" stroke="#4A3A34" strokeWidth={30} fill="none" strokeLinecap="round" />
  <path d="M 260 640 Q 520 600 760 700" stroke={OL} strokeWidth={3} fill="none" />
  <Person kind="rusalka" x={620} y={830} s={0.55} t={t} face="sweet" pose={{ la: [30, 20], ra: [30, 20], ll: [70, -80], rl: [60, -70] }} />
  <Halo x={620} y={600} r={160} c="#D8F0F4" o={0.35} />
  <Rings x={640} y={1220} t={t} n={3} s={0.6} />
  <Reeds x={880} y={1300} s={1.3} t={t} />
  <Reeds x={100} y={1350} s={1.5} t={t} seed="s3r" />
</g>;
// 4. "say wormwood": the wormwood bunch glows, safe.
export const S4: S = ({ t }) => <g>
  <Sky id="s4" stops={['#24324A', '#3E5A6A', '#7AA0A0']} />
  <Halo x={540} y={900} r={700} c="#DDF0E4" o={0.4} />
  <Motes t={t} n={24} c="#E8FFF0" />
  <Herb x={540} y={1380} s={2.4} glow={1} t={t} />
  <path d="M 500 1380 Q 540 1340 580 1380 L 570 1420 L 510 1420 Z" fill="#C43A3A" stroke={OL} strokeWidth={4} />
</g>;
// 5. "Never parsley": the parsley wilts and goes dark.
export const S5: S = ({ t }) => {
  const k = clamp(t / 40);
  return <g>
    <Sky id="s5" stops={['#1A0E1E', '#3A1A2E', '#5A2A3A']} />
    <Halo x={540} y={1000} r={500} c="#D0283A" o={0.25} />
    <Herb x={540} y={1380} s={2.4} kind="parsley" wilt={k} />
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#1A0E1E" opacity={k * 0.35} />
  </g>;
};
// 6. "They call her the rusalka": full figure in the reeds under the moon.
export const S6: S = ({ t }) => <g>
  <Night t={t} id="s6" mx={540} my={520} />
  <Halo x={540} y={520} r={500} c="#C8D8F0" o={0.25} />
  <River y={1100} t={t} seed="s6" top="#2E2A5A" bot="#14142E" glint="#F7EDCF" />
  <path d="M 470 1110 L 610 1110 L 680 1700 L 400 1700 Z" fill="#F7EDCF" opacity={0.12} />
  <Person kind="rusalka" x={540} y={1330} s={1.25} t={t} face="neutral" pose={P.sides} />
  <River y={1300} t={t} seed="s6b" top="#2A2652" bot="#14142E" glint="#F7EDCF" ripples={10} />
  <Rings x={540} y={1310} t={t} n={3} s={1} />
  <Reeds x={150} y={1420} s={1.6} t={t} c="#22303A" />
  <Reeds x={920} y={1380} s={1.5} t={t} c="#22303A" seed="s6r" />
</g>;
// 7. Grandma at the cottage in the afternoon, finger up: "This week nobody swims."
export const S7: S = ({ t }) => <g>
  <Sky id="s7" stops={['#7AA8D8', '#B8D0E0', '#F2DDB0']} />
  <Izba x={600} y={1250} s={1.15} t={t} />
  <Land y={1240} c="#7A9A4A" seed="s7" amp={8} />
  <Birch x={60} y={1300} s={0.9} t={t} />
  <Person kind="grandma" x={380} y={1500} s={1.35} t={t} face="stern" pose={P.finger} look={[1, 0]} />
  <Person kind="mila" x={760} y={1520} s={0.95} t={t} face="neutral" pose={P.stand} look={[-1, -0.5]} flip />
  <Grass y={1600} t={t} n={40} />
</g>;
// 8. Grandma's hands tuck the wormwood into Mila's apron pocket.
export const S8: S = ({ t }) => {
  const k = eout(clamp(t / 40));
  return <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#C9443E" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-200 + i * 120} -300 q 30 1200 -10 2400`} stroke="#A8322E" strokeWidth={6} fill="none" opacity={0.5} />)}
    <path d="M -300 1560 Q 540 1600 1380 1560" stroke="#F2C14E" strokeWidth={40} fill="none" />
    <path d="M -300 1600 Q 540 1640 1380 1600" stroke="#C43A3A" strokeWidth={10} fill="none" strokeDasharray="20 12" />
    <Herb x={560} y={lerp(900, 1180, k)} s={1.4} rot={4} t={t} />
    <path d="M 260 1000 Q 540 1060 820 1000 L 800 1440 Q 540 1480 280 1440 Z" fill="#B23A36" stroke={OL} strokeWidth={5} />
    <path d="M 270 1020 Q 540 1080 810 1020" stroke="#F2C14E" strokeWidth={14} fill="none" />
    <path d="M 300 1060 Q 540 1110 790 1060" stroke={OL} strokeWidth={3} fill="none" strokeDasharray="12 10" />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * (330 - k * 60)} ${lerp(860, 1000, k)}) rotate(${sd * -30}) scale(${sd} 1)`}>
      <path d="M 300 120 L 60 40 L 70 -30 L 320 30 Z" fill="#6A4A44" stroke={OL} strokeWidth={4} />
      <path d="M 70 -40 Q -10 -50 -40 -10 Q -60 30 -20 50 L 70 40 Z" fill="#EBC4A6" stroke={OL} strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 6} ${-30 + i * 22} q -40 0 -60 14`} stroke={OL} strokeWidth={20} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 6} ${-30 + i * 22} q -40 0 -60 14`} stroke="#EBC4A6" strokeWidth={13} fill="none" strokeLinecap="round" />)}
      {[0, 1].map((i) => <path key={i} d={`M ${10 + i * 20} -20 q 6 20 0 40`} stroke="#B08870" strokeWidth={3} fill="none" />)}
    </g>)}
  </g>;
};
// 9. "Always." Grandma close, stern, by the lit stove.
export const S9: S = ({ t }) => <g>
  <LogRoom floor={1700} />
  <g transform="translate(860 1100)"><rect x={-220} y={-500} width={440} height={700} rx={20} fill="#F2EBDD" stroke={OL} strokeWidth={5} />
    <path d="M -120 -40 Q -120 -160 0 -160 Q 120 -160 120 -40 V 100 H -120 Z" fill="#2A1A14" stroke={OL} strokeWidth={5} />
    <Halo x={0} y={40} r={260} c="#FFA040" o={0.6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 60} 100 q ${-20 + Math.sin(t * 0.3 + i) * 14} -60 0 ${-110 - i * 10} q 20 50 30 110 Z`} fill={i === 1 ? '#FFD060' : '#FF8A30'} />)}</g>
  <Person kind="grandma" x={430} y={2280} s={2.75} t={t} face="stern" pose={P.stand} look={[0.6, 0]} />
</g>;
// 10. The bunch on the table: grey, bitter, tied with red thread.
export const S10: S = ({ t }) => <g>
  <Planks />
  <Halo x={540} y={900} r={700} c="#FFE2A0" o={0.35} />
  <ellipse cx={560} cy={1420} rx={260} ry={60} fill="#000" opacity={0.2} />
  <Herb x={540} y={1420} s={2.1} rot={-60} t={t} />
  <path d="M 520 1370 q 40 -20 50 40" stroke="#C43A3A" strokeWidth={10} fill="none" />
  {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={240 + i * 190} cy={1560 + (i % 2) * 40} rx={18} ry={9} fill="#9AA89E" stroke={OL} strokeWidth={2} />)}
</g>;
// 11. "Bitter. Grey." Mila sniffs and pulls a face.
export const S11: S = ({ t }) => <g>
  <LogRoom floor={1700} />
  <g transform="translate(860 700)"><rect x={-150} y={-160} width={300} height={320} fill="#9AC0E0" stroke={OL} strokeWidth={6} /><path d="M 0 -160 V 160 M -150 0 H 150" stroke="#6A4A30" strokeWidth={14} /><rect x={-170} y={-180} width={340} height={360} fill="none" stroke="#3A7AB0" strokeWidth={18} /></g>
  <Person kind="mila" x={480} y={1990} s={2.6} t={t} face="disgust" pose={{ la: [8, 6], ra: [60, 100] }} hold={<g transform="rotate(-40)"><WW s={0.3} /></g>} look={[0.5, 0]} />
  <Stink x={720} y={820} t={t} />
</g>;
// 12. "It smelled awful": Mila on the path, the bunch held at arm's length.
export const S12: S = ({ t }) => <g>
  <Sky id="s12" stops={NOON} />
  <Village y={1050} t={t} s={0.2} />
  <Land y={1040} c="#8AAA54" seed="s12" amp={10} />
  <path d="M 380 1960 Q 480 1400 560 1060 L 620 1060 Q 640 1400 820 1960 Z" fill="#D8BE8A" stroke={OL} strokeWidth={3} />
  <Person kind="mila" x={560} y={1560} s={1.25} t={t} face="disgust" pose={{ la: [8, 6], ra: [100, 0] }} hold={<g transform="rotate(90)"><WW s={0.3} /></g>} look={[1, 0]} />
  <Stink x={820} y={1080} t={t} n={4} />
  <Grass y={1700} t={t} n={44} c="#6A9A3A" />
</g>;
// 13. The hottest day of June: blazing sun over the wheat and the village.
export const S13: S = ({ t }) => <g>
  <Sky id="s13" stops={['#F0B060', '#F8D088', '#FCE8B0']} />
  <Sun x={540} y={560} r={130} t={t} />
  <Village y={1120} t={t} s={0.2} />
  <Wheat y={1100} t={t} />
  {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${120 + i * 260} ${1300 - ((t * 2 + i * 40) % 200)} q 20 -20 0 -40 q -20 -20 0 -40`} stroke="#FFF2C8" strokeWidth={6} fill="none" opacity={0.5} />)}
</g>;
// 14. "Mila threw it in the grass": the bunch tumbles into tall grass.
export const S14: S = ({ t }) => {
  const k = clamp(t / 22), x = lerp(-60, 560, k), y = lerp(700, 1350, ein(k)) - Math.sin(k * Math.PI) * 280;
  return <g>
    <Sky id="s14" stops={['#9CC4E0', '#D8E4D0']} />
    <Land y={1050} c="#7A9A48" seed="s14" />
    <Grass y={1500} t={t} n={50} h={300} c="#5E8A3A" />
    <Herb x={x} y={y} s={0.8} rot={k * 400} t={t} />
    <Grass y={1620} t={t} n={56} h={340} c="#4E7A32" seed="g2" />
    <Glint x={600} y={1250} k={(t - 24) / 14} s={1.2} />
  </g>;
};
// 15. "Just for one swim": Mila runs barefoot to the bank and the footbridge.
export const S15: S = ({ t }) => <g>
  <Sky id="s15" stops={NOON} />
  <Land y={1000} c="#6A8A4A" seed="s15" amp={10} />
  <River y={1060} t={t} seed="s15" top="#5A9AB8" bot="#2A5A7A" glint="#FFFFFF" />
  <Bridge x={360} y={1150} s={1.1} len={760} />
  <Bank y={1350} c="#7A9A48" seed="s15b" />
  <Person kind="mila" x={lerp(120, 560, t / 60)} y={1560} s={1.05} t={t} face="smile" pose={{ la: [40, 30], ra: [40, 30], lean: 8 }} run={t * 0.35} />
  <Reeds x={930} y={1380} s={1.3} t={t} c="#4A7A44" />
  <Grass y={1700} t={t} n={40} />
</g>;
// 16. Petya waves from the water: "Mila, come on! The water's warm!"
export const S16: S = ({ t }) => <g>
  <Sky id="s16" stops={['#8ABCE0', '#C8DCE4', '#F2DDB0']} />
  <Willow x={940} y={980} s={1} t={t} />
  <River y={1000} t={t} seed="s16" top="#5A9AB8" bot="#2A5A7A" glint="#FFFFFF" />
  <Person kind="petya" x={480} y={1900} s={1.7} t={t} face="laugh" pose={P.wave} wet look={[0, -0.3]} />
  <River y={1460} t={t} seed="s16b" top="#4E8EAE" bot="#2A5A7A" glint="#FFFFFF" ripples={10} />
  <Rings x={480} y={1470} t={t} n={3} s={1.3} />
  {[0, 1, 2, 3].map((i) => <circle key={i} cx={720 + Math.sin(t * 0.3 + i) * 30} cy={1380 - ((t * 3 + i * 20) % 80)} r={8} fill="#E8FAFF" stroke={OL} strokeWidth={2} />)}
</g>;
// 17. "Her brother Petya was already in": wide from the footbridge, Petya far out.
export const S17: S = ({ t }) => <g>
  <Sky id="s17" stops={NOON} />
  <Birch x={980} y={1000} s={0.8} t={t} />
  <Land y={960} c="#6A8A4A" seed="s17" amp={8} />
  <River y={1000} t={t} seed="s17" top="#5A9AB8" bot="#2A5A7A" glint="#FFFFFF" />
  <g transform="translate(560 1070)"><Person kind="petya" x={0} y={170} s={0.35} t={t} face="laugh" pose={P.wave} /><rect x={-60} y={40} width={120} height={200} fill="#4E8EAE" /><Rings x={0} y={44} t={t} n={2} s={0.5} /></g>
  <Bridge x={-120} y={1400} s={1.3} len={620} />
  <Person kind="mila" x={260} y={1365} s={1.25} t={t} face="smile" pose={P.stand} look={[1, -0.3]} />
</g>;
// 18. Under the water: their legs dangle in the warm green light.
export const S18: S = ({ t }) => <g>
  <Under t={t} surf={260} />
  <g transform="translate(0 -200)"><Person kind="mila" x={360} y={1150} s={1.3} t={t} pose={{ la: [40, 20], ra: [40, 20], ll: [10, 30], rl: [-14, 40] }} /></g>
  <g transform="translate(0 -160)"><Person kind="petya" x={760} y={1180} s={1.3} t={t} pose={{ la: [60, 20], ra: [60, 20], ll: [Math.sin(t * 0.2) * 20, 30], rl: [-Math.sin(t * 0.2) * 20, 40] }} /></g>
  <rect x={-300} y={-300} width={W + 600} height={560} fill="#8ED0CC" />
  <path d="M -300 260 H 1380" stroke="#E8FFFC" strokeWidth={6} />
  <Bubbles x={760} y={1100} t={t} n={6} />
</g>;
// 19. "Too warm": something pale waits far below.
export const S19: S = ({ t }) => <g>
  <Under t={t} surf={-200} dark={0.25} />
  <Halo x={540} y={1500} r={380} c="#D8F0F4" o={0.3} />
  <g opacity={0.75}><ellipse cx={540} cy={1500} rx={120} ry={140} fill={PALE} stroke={OL} strokeWidth={4} />
    {[-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 42} cy={1490} rx={20} ry={26} fill="#05090A" />)}
    <path d="M 410 1480 Q 400 1320 540 1330 Q 680 1320 670 1480 Q 640 1400 540 1390 Q 440 1400 410 1480 Z" fill="#1E3A3E" />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 120} 1420 q ${sd * 80} 200 ${sd * 40 + Math.sin(t * 0.05) * 30} 420`} stroke="#1E3A3E" strokeWidth={40} fill="none" strokeLinecap="round" />)}</g>
  <Bubbles x={540} y={1360} t={t} n={12} spread={160} h={900} />
</g>;
// 20. "Then the laughing started": Petya stops, looks down at rings on the water.
export const S20: S = ({ t }) => <g>
  <Sky id="s20" stops={['#7AA8C8', '#B8C8D0', '#E8C8A8']} />
  <River y={900} t={t} seed="s20" top="#4E7E9A" bot="#1E3A5A" glint="#FFFFFF" />
  <Person kind="petya" x={480} y={2060} s={2.2} t={t} face="confused" pose={P.sides} wet look={[0.6, 1]} />
  <River y={1500} t={t} seed="s20b" top="#3E6E8A" bot="#1E3A5A" glint="#FFFFFF" ripples={10} />
  <Rings x={760} y={1560} t={t} n={4} s={1.2} />
  <Bubbles x={780} y={1600} t={t} n={6} h={60} spread={80} />
</g>;
// 21. Under the water: her face below his feet, eyes open, looking up.
export const S21: S = ({ t }) => <g>
  <Under t={t} surf={180} dark={0.15} />
  <g transform="translate(0 -360)"><Person kind="petya" x={560} y={1050} s={1.1} t={t} pose={{ la: [60, 20], ra: [60, 20], ll: [Math.sin(t * 0.2) * 16, 30], rl: [-Math.sin(t * 0.2) * 16, 40] }} /></g>
  <rect x={-300} y={-300} width={W + 600} height={480} fill="#8ED0CC" />
  <g transform={`translate(0 ${-eout(clamp(t / 60)) * 120})`}>
    <Person kind="rusalka" x={500} y={2650} s={2.4} t={t} face="sweet" pose={P.up} look={[0.3, -1]} />
  </g>
  <Bubbles x={520} y={1300} t={t} n={8} />
</g>;
// 22. "Wormwood or parsley?": her head rises right behind Petya.
export const S22: S = ({ t }) => {
  const k = eout(clamp(t / 30));
  return <g>
    <Sky id="s22" stops={['#5A6A9A', '#9A8AA8', '#D8A898']} />
    <River y={900} t={t} seed="s22" top="#4A5E86" bot="#1E2A4A" />
    <Person kind="petya" x={720} y={2100} s={2.1} t={t} face="scared" pose={P.sides} wet look={[1, 0]} />
    <River y={1560} t={t} seed="s22b" top="#3E5078" bot="#1E2A4A" ripples={8} />
    <g><clipPath id="c22"><rect x={-300} y={-300} width={W + 600} height={1880} /></clipPath>
      <g clipPath="url(#c22)"><Person kind="rusalka" x={300} y={2380 + (1 - k) * 400} s={2.3} t={t} face="sweet" pose={P.stand} look={[1, 0]} /></g></g>
    <Rings x={300} y={1580} t={t} n={3} s={1.4} />
  </g>;
};
// 23. "Parsley?" Petya, confused, whispers the wrong word.
export const S23: S = ({ t }) => <g>
  <Sky id="s23" stops={['#4A5A8A', '#8A7AA0', '#C89898']} />
  <River y={1300} t={t} seed="s23" top="#3E5078" bot="#1E2A4A" />
  <Person kind="petya" x={540} y={2280} s={2.9} t={t} face="confused" pose={P.stand} wet look={[-1, 0]} />
  <River y={1640} t={t} seed="s23b" top="#3E5078" bot="#1E2A4A" ripples={6} />
  <Herb x={860} y={1100} s={0.6} kind="parsley" />
</g>;
// 24. "Oh, my darling": her sweet smile, very close.
export const S24: S = ({ t }) => <g>
  <Sky id="s24" stops={['#2A2A4E', '#5A3A6A', '#9A5A7A']} />
  <Halo x={540} y={820} r={520} c="#C8E8F0" o={0.3} />
  <Person kind="rusalka" x={540} y={2420 - t * 0.6} s={3.0} t={t} face="sweet" pose={P.stand} look={[0, 0.2]} />
  <Motes t={t} n={12} c="#CFEFFF" />
</g>;
// 25. "Cold, wet hands": pale hands rise from the dark toward small feet.
export const S25: S = ({ t }) => {
  const k = eout(clamp(t / 50));
  return <g>
    <Under t={t} surf={-200} dark={0.35} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * 90} ${260})`}><path d={`M 0 -500 L 0 0`} stroke={OL} strokeWidth={46} strokeLinecap="round" /><path d={`M 0 -500 L 0 0`} stroke="#6A7A9C" strokeWidth={38} strokeLinecap="round" />
      <path d="M -40 0 Q -40 40 0 40 L 50 40 Q 60 20 30 0 Z" fill={SKIN} stroke={OL} strokeWidth={4} transform={`rotate(${Math.sin(t * 0.2 + sd) * 8})`} /></g>)}
    <PaleHand x={380} y={lerp(1900, 760, k)} s={1.5} a={10} t={t} arm={900} />
    <PaleHand x={700} y={lerp(2000, 820, k)} s={1.5} a={-10} t={t + 30} arm={900} />
    <Bubbles x={540} y={900} t={t} n={8} />
  </g>;
};
// 26. "They tickled him": Petya laughs, helpless.
export const S26: S = ({ t }) => <g>
  <Sky id="s26" stops={['#5A6A9A', '#9A8AA8', '#D8A898']} />
  <River y={1200} t={t} seed="s26" top="#4A5E86" bot="#1E2A4A" />
  <g transform={`translate(${Math.sin(t * 0.9) * 8} 0)`}><Person kind="petya" x={540} y={2150} s={2.7} t={t} face="laugh" pose={P.up} wet /></g>
  <River y={1620} t={t} seed="s26b" top="#3E5078" bot="#1E2A4A" ripples={6} />
  <Splash x={540} y={1620} k={(t % 30) / 30} s={1.4} />
</g>;
// 27. "He couldn't stop laughing": Mila, horrified on the footbridge.
export const S27: S = ({ t }) => <g>
  <Sky id="s27" stops={['#6A7AA8', '#A898B0', '#E0B0A0']} />
  <River y={1000} t={t} seed="s27" top="#4A5E86" bot="#1E2A4A" />
  <Bridge x={-200} y={1600} s={1.6} len={1600} />
  <Person kind="mila" x={480} y={1560} s={1.85} t={t} face="scared" pose={P.cheeks} look={[1, 0.6]} />
</g>;
// 28. "He couldn't breathe": only a small hand above the water, bubbles.
export const S28: S = ({ t }) => {
  const k = clamp(t / 50);
  return <g>
    <Sky id="s28" stops={['#3A4A6A', '#6A6A88', '#9A8A98']} />
    <River y={1060} t={t} seed="s28" top="#3A4A6E" bot="#141A34" />
    <g><clipPath id="c28"><rect x={-300} y={-300} width={W + 600} height={1590} /></clipPath>
      <g clipPath="url(#c28)" transform={`translate(0 ${k * 260})`}>
        <path d="M 540 1700 L 540 1200" stroke={OL} strokeWidth={44} strokeLinecap="round" /><path d="M 540 1700 L 540 1200" stroke="#EDE6D6" strokeWidth={36} strokeLinecap="round" />
        <circle cx={540} cy={1170} r={40} fill={SKIN} stroke={OL} strokeWidth={4} />
        {[-30, -10, 10, 30].map((fx, i) => <path key={i} d={`M ${540 + fx} 1150 l ${fx * 0.3} ${-50 + Math.abs(fx) * 0.6}`} stroke={OL} strokeWidth={18} strokeLinecap="round" />)}
        {[-30, -10, 10, 30].map((fx, i) => <path key={i} d={`M ${540 + fx} 1150 l ${fx * 0.3} ${-50 + Math.abs(fx) * 0.6}`} stroke={SKIN} strokeWidth={11} strokeLinecap="round" />)}
      </g></g>
    <Rings x={540} y={1290} t={t} n={4} s={1.2} />
    <Bubbles x={540} y={1290} t={t} n={10} h={120} spread={200} />
  </g>;
};
// 29. Fact: in old Slavic villages... mothers lead children home from the river.
export const S29: S = ({ t }) => <g>
  <Sky id="s29" stops={['#E8B888', '#F2D2A8', '#F8E8C8']} />
  <Village y={1020} t={t} s={0.24} />
  <Land y={1010} c="#8A9A5A" seed="s29" amp={10} />
  <River y={1700} t={t} seed="s29" top="#7A9AB8" bot="#4A6A8A" glint="#FFFFFF" />
  <Person kind="woman" x={lerp(520, 420, t / 110)} y={1480} s={1.05} t={t} face="stern" pose={{ la: [30, 20], ra: [8, 6] }} run={t * 0.2} flip />
  <Person kind="boy2" x={lerp(700, 600, t / 110)} y={1510} s={0.8} t={t} face="sad" pose={{ la: [60, 10], ra: [8, 6] }} run={t * 0.2 + 1} flip look={[1, 0]} />
  <Person kind="mila" x={lerp(250, 150, t / 110)} y={1500} s={0.75} t={t} face="neutral" pose={P.stand} run={t * 0.2 + 2} flip />
</g>;
// 30. "during Rusalka Week": a young birch dressed with ribbons, wreaths floated on the water.
export const S30: S = ({ t }) => <g>
  <Sky id="s30" stops={['#C88AA0', '#E8B0A0', '#F6D4A8']} />
  <River y={1300} t={t} seed="s30" top="#8A6A9A" bot="#4A3A6A" />
  <Birch x={460} y={1320} s={1.05} t={t} leaf="#8AB050" />
  {['#C43A3A', '#F2C14E', '#3A7AB0', '#F4EEE2', '#C43A3A', '#7AB050'].map((c, i) => <Ribbon key={i} x={300 + i * 60} y={540 + (i % 2) * 30} t={t} c={c} i={i} />)}
  <Wreath x={300 + t * 0.8} y={1480} s={0.9} />
  <Wreath x={760 + t * 0.5} y={1640} s={0.7} r={6} />
  <Bank y={1820} c="#5A7A4A" seed="s30b" />
</g>;
// 31. "children were kept away from rivers": a wattle fence, the river behind it.
export const S31: S = ({ t }) => <g>
  <Sky id="s31" stops={['#9A7AA8', '#D898A0', '#F2C0A0']} />
  <River y={1000} t={t} seed="s31" top="#7A5E92" bot="#3A2E5E" />
  <Wattle y={1520} />
  <Person kind="boy2" x={340} y={1700} s={1.1} t={t} face="sad" pose={{ la: [60, 60], ra: [60, 60] }} look={[1, -1]} />
  <Person kind="petya" x={640} y={1720} s={1.05} t={t} face="sad" pose={{ la: [60, 60], ra: [60, 60] }} look={[1, -1]} />
  <Land y={1680} c="#5A7A4A" seed="s31" amp={6} />
</g>;
// 32. "A laugh in the water...": dark river, a single ring spreading, the reeds still.
export const S32: S = ({ t }) => <g>
  <Night t={t} id="s32" mx={260} my={380} />
  <River y={820} t={t} seed="s32" top="#2E2A5A" bot="#0E0E24" glint="#F7EDCF" />
  <Rings x={560} y={1200} t={t} n={4} s={1.5} />
  <Reeds x={110} y={1300} s={2} t={t} c="#1A2430" />
  <Reeds x={960} y={1360} s={2.2} t={t} c="#1A2430" seed="s32r" />
</g>;
// 33. "...meant someone was drowning": a last breath of bubbles in the dark.
export const S33: S = ({ t }) => <g>
  <Under t={t} surf={-300} dark={0.6} />
  <Bubbles x={540} y={1500} t={t} n={16} spread={120} h={1300} />
  <Halo x={540} y={1500} r={300} c="#BFF4F0" o={0.18} />
</g>;
// 34. "Mila ran": she races through the dusk meadow toward home.
export const S34: S = ({ t }) => <g>
  <Dusk t={t} id="s34" moon={false} />
  <Village y={1040} t={t} s={0.2} />
  <Land y={1030} c="#5A5A7A" seed="s34" amp={10} />
  <Land y={1300} c="#4A6A4A" seed="s34b" amp={20} />
  <Person kind="mila" x={lerp(860, 260, t / 45)} y={1560} s={1.15} t={t} face="scared" pose={{ la: [50, 60], ra: [50, 60], lean: -10 }} run={t * 0.5} flip />
  <Grass y={1680} t={t} n={50} c="#3E5A3E" h={140} />
</g>;
// 35. "Grass.": low, her bare feet thrash through tall grass.
export const S35: S = ({ t }) => <g>
  <Dusk t={t} id="s35" moon={false} />
  <Grass y={1700} t={t} n={50} h={500} c="#3E5A3E" seed="g35" />
  <g transform="translate(0 0)"><Person kind="mila" x={lerp(900, 200, t / 33)} y={1650} s={2.6} t={t} face="scared" pose={{ la: [50, 60], ra: [50, 60], lean: -10 }} run={t * 0.6} flip /></g>
  <Grass y={1820} t={t} n={56} h={600} c="#2E4A32" seed="g35b" />
</g>;
// 36. "Nettles.": a sting on the leg, she winces.
export const S36: S = ({ t }) => <g>
  <Dusk t={t} id="s36" moon={false} />
  <Nettles x={540} y={1800} s={2.4} t={t} n={7} />
  <Person kind="mila" x={540} y={2050} s={2.4} t={t} face="disgust" pose={{ la: [30, 20], ra: [30, 20] }} flip />
  <Nettles x={300} y={1960} s={2.8} t={t} n={4} seed="n36" />
  {[0, 1, 2].map((i) => <Glint key={i} x={520 + i * 60} y={1520 + i * 30} k={(t - i * 4) / 16} s={0.8} />)}
</g>;
// 37. "The bitter grey smell": the thrown bunch glows in the grass; her hand grabs it.
export const S37: S = ({ t }) => {
  const k = eout(clamp((t - 30) / 20));
  return <g>
    <Dusk t={t} id="s37" moon={false} />
    <Grass y={1700} t={t} n={50} h={320} c="#3E5A3E" seed="g37" />
    <Herb x={540} y={1460} s={1.4} rot={-70} glow={1} t={t} />
    <Stink x={540} y={1200} t={t} c="#C8D8CC" />
    <g transform={`translate(${lerp(1300, 620, k)} ${lerp(800, 1330, k)}) rotate(-30)`}><path d="M 60 -30 L 600 -300" stroke={OL} strokeWidth={98} strokeLinecap="round" /><path d="M 60 -30 L 600 -300" stroke="#F4EEE2" strokeWidth={88} strokeLinecap="round" />
      <path d="M 70 -80 L 110 10" stroke="#C43A3A" strokeWidth={14} />
      <ellipse cx={0} cy={0} rx={70} ry={52} fill={SKIN} stroke={OL} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-40} ${-36 + i * 24} q -50 4 -70 30`} stroke={OL} strokeWidth={28} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-40} ${-36 + i * 24} q -50 4 -70 30`} stroke={SKIN} strokeWidth={19} fill="none" strokeLinecap="round" />)}</g>
    <Grass y={1820} t={t} n={56} h={260} c="#2E4A32" seed="g37b" />
  </g>;
};
// 38. "Wormwood! I have wormwood!": Mila on the bank, the bunch held high.
export const S38: S = ({ t }) => <g>
  <Dusk t={t} id="s38" />
  <River y={1100} t={t} seed="s38" />
  <Bank y={1450} seed="s38" />
  <Person kind="mila" x={520} y={1700} s={1.85} t={t} face="shout" pose={{ la: [20, 30], ra: [165, 0] }} hold={<WW s={0.5} glow={1} t={t} />} look={[1, 0]} />
  <Motes t={t} n={10} c="#E8FFF0" y0={300} y1={900} />
</g>;
// 39. "She threw it in the river": the bunch spins out over the water and splashes down.
export const S39: S = ({ t }) => {
  const k = clamp(t / 24), x = lerp(120, 640, k), y = lerp(900, 1360, ein(k)) - Math.sin(k * Math.PI) * 360;
  return <g>
    <Dusk t={t} id="s39" />
    <River y={1060} t={t} seed="s39" />
    {k < 1 ? <Herb x={x} y={y} s={0.9} rot={k * 540} glow={0.8} t={t} /> : null}
    <Splash x={640} y={1380} k={(t - 24) / 26} s={1.6} />
    {t > 24 ? <Rings x={640} y={1390} t={t - 24} n={4} s={1.6} /> : null}
    <Reeds x={100} y={1400} s={1.6} t={t} />
  </g>;
};
// 40. "The rusalka shrieked": her face splits open.
export const S40: S = ({ t }) => <g>
  <Sky id="s40" stops={['#1A0E2E', '#3A1A4A', '#6A2A5A']} />
  <Halo x={540} y={820} r={600} c="#9AE0D0" o={0.3} />
  <g transform={`translate(${Math.sin(t * 1.3) * 10} ${Math.cos(t * 1.1) * 6})`}><Person kind="rusalka" x={540} y={2140} s={2.6} t={t} face="shriek" pose={P.up} /></g>
  <River y={1500} t={t} seed="s40" top="#3A2A5A" bot="#14102A" />
  <Splash x={540} y={1500} k={(t % 24) / 24} s={1.6} />
</g>;
// 41. "...and sank like a stone": seen from below, she drops into the dark, the wormwood floating above.
export const S41: S = ({ t }) => {
  const k = ein(clamp(t / 50));
  return <g>
    <Under t={t} surf={200} dark={0.2 + k * 0.4} />
    <Herb x={700} y={230} s={0.6} rot={100} glow={1} t={t} />
    <g transform={`translate(540 ${lerp(700, 1500, k)}) scale(${lerp(1, 0.55, k)}) translate(-540 -1100)`}>
      <Person kind="rusalka" x={540} y={1400} s={1.1} t={t} face="shriek" pose={P.up} />
    </g>
    <Bubbles x={540} y={1300} t={t} n={14} spread={220} h={1000} />
  </g>;
};
// 42. "Petya came up coughing": Mila hauls him onto the bank.
export const S42: S = ({ t }) => <g>
  <Dusk t={t} id="s42" />
  <River y={1000} t={t} seed="s42" />
  <Bank y={1300} seed="s42" />
  <Person kind="petya" x={640} y={1830} s={1.5} t={t} face="cough" pose={{ la: [100, 30], ra: [60, 20], lean: 30 }} wet />
  <River y={1640} t={t} seed="s42b" ripples={6} />
  <Person kind="mila" x={340} y={1600} s={1.5} t={t} face="shout" pose={{ la: [100, -20], ra: [110, -20], lean: 14 }} look={[1, 0.5]} />
</g>;
// 43. "Alive.": the two hug on the bank under the first stars.
export const S43: S = ({ t }) => <g>
  <Dusk t={t} id="s43" />
  <River y={1050} t={t} seed="s43" />
  <Bank y={1350} seed="s43" />
  <Halo x={540} y={1200} r={380} c="#F6C48A" o={0.35} />
  <Person kind="mila" x={460} y={1640} s={1.6} t={t} face="sad" pose={{ la: [8, 6], ra: [90, 80] }} look={[1, 0]} />
  <Person kind="petya" x={620} y={1650} s={1.6} t={t} face="sleep" pose={{ la: [90, 80], ra: [8, 6] }} wet flip />
</g>;
// 44. "That night": the cottage under the moon, one window lit.
export const S44: S = ({ t }) => <g>
  <Night t={t} id="s44" mx={820} my={420} />
  <Birch x={100} y={1300} s={0.95} t={t} leaf="#3A5A3A" />
  <Izba x={560} y={1350} s={1.1} night lit t={t} />
  <Land y={1340} c="#22304A" seed="s44" amp={8} />
  <Motes t={t} n={14} c="#CFF06A" y0={1100} y1={1600} />
</g>;
// 45. "Mila hung wormwood...": inside, she ties a bunch above the window.
export const S45: S = ({ t }) => <g>
  <LogRoom floor={1800} night />
  <Halo x={200} y={1100} r={500} c="#FFB060" o={0.4} />
  <Window x={600} y={820} s={1} t={t} herbs={clamp(t / 20)} />
  <Person kind="mila" x={340} y={2000} s={1.9} t={t} face="neutral" pose={{ la: [8, 6], ra: [150, 30] }} look={[1, -1]} />
</g>;
// 46. "...over every window": outside, every window wears a glowing bunch.
export const S46: S = ({ t }) => <g>
  <Night t={t} id="s46" mx={200} my={380} />
  <Izba x={540} y={1480} s={1.55} night lit herbs t={t} />
  <Land y={1470} c="#22304A" seed="s46" amp={6} />
</g>;
// 47. "But Petya still laughs": asleep, smiling.
export const S47: S = ({ t }) => <g>
  <LogRoom floor={1800} night />
  <Halo x={540} y={900} r={600} c="#8AA8E0" o={0.25} />
  <Bed x={540} y={1500} s={1.3}>
    <g transform="translate(-210 -300) scale(0.8)"><ellipse cx={0} cy={0} rx={68} ry={74} fill={SKIN} stroke={OL} strokeWidth={4} />
    <path d="M -66 -4 Q -72 -84 4 -78 Q 74 -74 66 -4 L 54 -30 L 36 -38 L 20 -24 L 4 -40 L -16 -26 L -34 -40 L -50 -22 Z" fill="#8A5A34" stroke={OL} strokeWidth={4} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 24 - 12} 6 Q ${sd * 24} 14 ${sd * 24 + 12} 6`} stroke={OL} strokeWidth={4} fill="none" />)}
    <path d={`M -20 32 Q 0 ${52 + Math.sin(t * 0.4) * 6} 20 32 Z`} fill="#7A2A34" stroke={OL} strokeWidth={3} />
    {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 38} cy={28} rx={12} ry={8} fill="#F08A8A" opacity={0.5} />)}</g>
  </Bed>
</g>;
// 48. "...in his sleep": a drip of river water lands on his pillow; a wet print beside him.
export const S48: S = ({ t }) => {
  const d = (t * 3) % 90;
  return <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#2A2438" />
    <path d="M -300 900 Q 540 820 1380 900 L 1380 2200 L -300 2200 Z" fill="#E8E0D4" stroke={OL} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-100 + i * 260} 900 q 60 300 0 1300`} stroke="#CFC4B4" strokeWidth={4} fill="none" />)}
    <ellipse cx={640} cy={1360} rx={140} ry={60} fill="#9AB8C8" opacity={0.6} />
    <g transform="translate(560 1300) rotate(-20) scale(0.9)" opacity={0.55}><PaleHand x={0} y={0} s={1} t={0} arm={0} /></g>
    <path d={`M 640 ${400 + d * 10} q -14 22 0 30 q 14 -8 0 -30 Z`} fill="#CFEFFF" stroke={OL} strokeWidth={2} />
    <Rings x={640} y={1360} t={t} n={2} s={0.5} c="#E8FAFF" />
  </g>;
};
// 49. Loop: her pale hand on the window glass at night, her face behind it.
export const S49: S = ({ t }) => <g>
  <LogRoom floor={1800} night />
  <Window x={540} y={900} s={1.6} t={t} herbs={0} hand={clamp(t / 20)} face={clamp((t - 20) / 30)} />
</g>;
