import React from 'react';
import { gait as gaitCycle, ik, GaitMode } from '../mech';
import { random } from 'remotion';
import { OL, W, clamp, lerp, eout, Halo, Person, SKIN } from '../rusalka/kit';

// Rule Tales #3 kit: the Japanese kappa. Flat vector storybook: summer river valley, rice terraces, a thatched minka,
// cedar slopes, a small red torii; cucumber green and the kappa's water dish are the key colours.
const rad = (d: number) => (d * Math.PI) / 180;
export const EVE = ['#2E3A6A', '#5A6AA0', '#C08AA0', '#F0B088', '#F8D8A0'];
export const DAY = ['#5E9AD8', '#9CC4E8', '#E8EED8'];
export const GOLD = ['#E89A5A', '#F4C080', '#F8E0B0'];
export const KG = '#5E9A4A', KG2 = '#3E7A34', BEAK = '#E8A83A', DISH = '#E8E4D8', CUKE = '#4E8E3A';

// ---------------------------------------------------------------- cast presets
type PP = React.ComponentProps<typeof Person>;
const HANA: Partial<PP> = { kind: 'mila', short: true, band: '#E8708A', pal: { hair: '#221E28', hair2: '#0E0A12', dress: '#E8708A', top: '#F6F2EA', trim: '#F2C14E' } };
const KENTA: Partial<PP> = { kind: 'petya', pal: { hair: '#221E28', hair2: '#0E0A12', top: '#F4F4F0', trim: '#3A7AB0', leg: '#3A5A8A' } };
const OBA: Partial<PP> = { kind: 'grandma', bare: true, pal: { hair: '#DCDCDC', hair2: '#A8A8A8', top: '#4A5A86', dress: '#34405E', trim: '#E8E0D0' } };
export const Hana: React.FC<Omit<PP, 'kind'>> = (p) => <Person {...(HANA as PP)} {...p} />;
export const Kenta: React.FC<Omit<PP, 'kind'>> = (p) => <Person {...(KENTA as PP)} {...p} />;
export const Oba: React.FC<Omit<PP, 'kind'>> = (p) => <Person {...(OBA as PP)} {...p} />;

// ---------------------------------------------------------------- the kappa
const Webbed: React.FC<{ x: number; y: number; a: number; s?: number; grip?: number }> = ({ x, y, a, s = 1, grip = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d={`M -14 0 L ${-34 + grip * 20} ${46 - grip * 16} L -10 ${40 - grip * 10} L 0 ${58 - grip * 30} L 10 ${40 - grip * 10} L ${34 - grip * 20} ${46 - grip * 16} L 14 0 Z`} fill={KG2} stroke={OL} strokeWidth={3} />
    {[-1, 0, 1].map((k) => <path key={k} d={`M 0 0 L ${k * (30 - grip * 20)} ${k === 0 ? 58 - grip * 30 : 46 - grip * 16}`} stroke={KG} strokeWidth={9} strokeLinecap="round" />)}
    {[-1, 0, 1].map((k) => <circle key={k} cx={k * (30 - grip * 20)} cy={(k === 0 ? 60 - grip * 30 : 48 - grip * 16)} r={4} fill="#E8E4C8" />)}
    <circle cx={0} cy={0} r={18} fill={KG} stroke={OL} strokeWidth={3} />
  </g>
);
type KP = { x: number; y: number; s?: number; t: number; flip?: boolean; bow?: number; face?: 'grin' | 'polite' | 'panic' | 'sly' | 'neutral'; water?: number; spill?: number; reach?: number; look?: [number, number]; sink?: number; wet?: boolean; slump?: number;
  /** Real mechanics: waddle / run cycle by distance (planted webbed feet, knee IK, arm swing, bob, lean). */
  gait?: { mode: GaitMode; dist: number } };
/** The kappa: child-sized, green, turtle shell, yellow beak, shaggy fringe and a water dish on its head. Faces right; feet at y. */
export const Kappa: React.FC<KP> = ({ x, y, s = 1, t, flip, bow = 0, face = 'neutral', water = 1, spill = 0, reach = 0, look = [0, 0], wet = true, slump = 0, gait }) => {
  const g = gait ? gaitCycle(gait.mode, gait.dist, 154) : null;
  // a bow: the upper body pivots at the hips, the hips go back over the planted feet and drop, the knees bend more
  const br = Math.sin(t * 0.08) * 3, ang = bow * 78 + (g ? (g.lean * 180) / Math.PI : 0);
  const hipH = (g ? g.hipH * 0.93 : 140) - bow * 14 - slump * 24, hipX = -bow * 34;
  const leg = (sd: number) => {
    const fo = g ? g.feet[sd > 0 ? 0 : 1] : [0, 0];
    const hip: [number, number] = [sd * 30 + hipX, -hipH], ft: [number, number] = [sd * 30 + 20 + fo[0], -10 - fo[1]], kn = ik(hip, ft, 82, 76, 1);
    const d = `M ${hip.join(' ')} L ${kn.join(' ')} L ${ft.join(' ')}`;
    return <g key={sd}><path d={d} stroke={OL} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={sd < 0 ? KG2 : KG} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Webbed x={ft[0] + 10} y={ft[1]} a={-90} s={0.9} /></g>;
  };
  const arm = (sd: number) => {
    const sh: [number, number] = [sd * 52, -268];
    const fwd = sd > 0 ? reach : 0, a = lerp(sd > 0 ? 20 : -14, 95, fwd) + (g ? (g.arms[sd > 0 ? 0 : 1][0] * 180) / Math.PI * 0.8 : 0) + (face === 'panic' ? 140 * (sd > 0 ? 1 : 0) : 0) + (face === 'polite' && bow < 0.2 ? 40 : 0);
    const el: [number, number] = [sh[0] + Math.sin(rad(a)) * 80, sh[1] + Math.cos(rad(a)) * 80], a2 = a + (face === 'polite' && bow < 0.2 ? 70 : lerp(30, 0, fwd));
    const hd: [number, number] = [el[0] + Math.sin(rad(a2)) * 76, el[1] + Math.cos(rad(a2)) * 76];
    const d = `M ${sh.join(' ')} L ${el.join(' ')} L ${hd.join(' ')}`;
    return <g key={sd}><path d={d} stroke={OL} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={sd < 0 ? KG2 : KG} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Webbed x={hd[0]} y={hd[1]} a={-a2} s={0.8} grip={fwd > 0.8 ? 0.5 : 0} /></g>;
  };
  const hx = 10 + look[0] * 6, hy = -372 + br;
  const eyes = [-1, 1].map((sd) => {
    const ex = hx + 18 + sd * 32, ey = hy - 18;
    if (face === 'polite') return <path key={sd} d={`M ${ex - 18} ${ey} Q ${ex} ${ey - 14} ${ex + 18} ${ey}`} stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" />;
    const pr = face === 'panic' ? 6 : face === 'sly' ? 10 : 12;
    return <g key={sd}><circle cx={ex} cy={ey} r={24} fill="#F4E87A" stroke={OL} strokeWidth={4} />
      <ellipse cx={ex + 4 + look[0] * 6} cy={ey + look[1] * 6} rx={pr * (face === 'sly' ? 0.5 : 1)} ry={pr * 1.3} fill="#0E0A06" />
      <circle cx={ex + 8} cy={ey - 8} r={4} fill="#FFFFFF" />
      {face === 'sly' || face === 'grin' ? <path d={`M ${ex - 26} ${ey - 10} L ${ex + 24} ${ey - 4 + sd * 4}`} stroke={OL} strokeWidth={5} strokeLinecap="round" /> : null}</g>;
  });
  const open = face === 'grin' ? 18 : face === 'panic' ? 26 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#000" opacity={0.22} />
      {leg(-1)}{leg(1)}
      <g transform={`translate(${hipX} ${140 - hipH + slump * 16}) rotate(${ang} 0 -140)`}>
        {/* shell */}
        <ellipse cx={-56} cy={-220} rx={96} ry={128} fill="#7A6A34" stroke={OL} strokeWidth={5} />
        <ellipse cx={-62} cy={-220} rx={76} ry={106} fill="#8E7E42" stroke={OL} strokeWidth={3} />
        {[[-62, -280], [-62, -220], [-62, -160], [-110, -250], [-110, -190], [-14, -250], [-14, -190]].map(([cx, cy], i) => <path key={i} d={`M ${cx - 22} ${cy} l 11 -20 l 22 0 l 11 20 l -11 20 l -22 0 Z`} fill="none" stroke="#5A4A24" strokeWidth={3} />)}
        {arm(-1)}
        {/* body + plastron */}
        <path d="M -48 -290 Q 0 -310 56 -288 Q 80 -210 60 -140 Q 0 -112 -50 -140 Q -70 -220 -48 -290 Z" fill={KG} stroke={OL} strokeWidth={4} />
        <path d="M -14 -282 Q 30 -290 54 -276 Q 66 -210 52 -150 Q 20 -136 -6 -146 Q -20 -220 -14 -282 Z" fill="#D8D88A" stroke={OL} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M -8 ${-262 + i * 30} Q 24 ${-270 + i * 30} 56 ${-262 + i * 30}`} stroke="#A8A85A" strokeWidth={3} fill="none" />)}
        {/* head */}
        <circle cx={hx} cy={hy} r={84} fill={KG} stroke={OL} strokeWidth={5} />
        <ellipse cx={hx - 20} cy={hy + 10} rx={50} ry={46} fill={KG2} opacity={0.35} />
        {[0, 1, 2].map((i) => <circle key={i} cx={hx - 40 + i * 24} cy={hy + 30 + (i % 2) * 10} r={5} fill={KG2} />)}
        {eyes}
        {/* beak */}
        <path d={`M ${hx + 50} ${hy + 4} Q ${hx + 120} ${hy + 6} ${hx + 140} ${hy + 30} Q ${hx + 110} ${hy + 34} ${hx + 56} ${hy + 30} Z`} fill={BEAK} stroke={OL} strokeWidth={4} />
        <path d={`M ${hx + 56} ${hy + 30 + open * 0.2} Q ${hx + 104} ${hy + 40 + open} ${hx + 128} ${hy + 36 + open * 0.5} Q ${hx + 100} ${hy + 56 + open} ${hx + 50} ${hy + 46 + open * 0.6} Z`} fill="#C8862A" stroke={OL} strokeWidth={4} />
        {open > 0 ? <path d={`M ${hx + 58} ${hy + 31} Q ${hx + 100} ${hy + 36 + open * 0.6} ${hx + 126} ${hy + 34}`} fill="#3A0E14" stroke={OL} strokeWidth={2} /> : null}
        <circle cx={hx + 120} cy={hy + 16} r={3} fill={OL} />
        {face === 'panic' ? [0, 1].map((i) => <path key={i} d={`M ${hx - 70 + i * 140} ${hy - 30} q -8 16 0 24 q 8 -8 0 -24`} fill="#BFE6FF" stroke={OL} strokeWidth={2} />) : null}
        {/* shaggy fringe */}
        {Array.from({ length: 15 }, (_, i) => { const a = 200 + i * 10, r = 80, px = hx + Math.cos(rad(a)) * r, py = hy - 30 + Math.sin(rad(a)) * r * 0.62;
          return <path key={i} d={`M ${px - 12} ${py} L ${px + Math.cos(rad(a)) * 22} ${py + 40 + (i % 3) * 10} L ${px + 12} ${py} Z`} fill="#1E2A1A" stroke={OL} strokeWidth={2} />; })}
        <path d={`M ${hx - 82} ${hy - 30} Q ${hx} ${hy - 100} ${hx + 82} ${hy - 30} Q ${hx} ${hy - 56} ${hx - 82} ${hy - 30} Z`} fill="#1E2A1A" stroke={OL} strokeWidth={3} />
        {/* the dish */}
        <ellipse cx={hx} cy={hy - 74} rx={62} ry={18} fill={DISH} stroke={OL} strokeWidth={4} />
        <ellipse cx={hx} cy={hy - 76} rx={54} ry={13} fill="#BDB8A8" />
        {water > 0 ? <g><ellipse cx={hx} cy={hy - 76} rx={52 * water} ry={11 * water} fill="#7CC4E4" />
          <ellipse cx={hx - 14} cy={hy - 79} rx={18 * water} ry={3} fill="#FFFFFF" opacity={0.7} /></g> : null}
        {spill > 0 ? Array.from({ length: 10 }, (_, i) => { const k = ((t * 0.05 + i / 10) % 1); return <ellipse key={i} cx={hx + 60 + k * 40} cy={hy - 70 + k * k * 380} rx={7} ry={11} fill="#7CC4E4" stroke={OL} strokeWidth={1.5} opacity={spill * (1 - k * 0.6)} />; }) : null}
        {spill > 0 ? <path d={`M ${hx + 58} ${hy - 72} Q ${hx + 90} ${hy - 40} ${hx + 96} ${hy + 60}`} stroke="#7CC4E4" strokeWidth={12 * spill} fill="none" strokeLinecap="round" opacity={0.8} /> : null}
        {arm(1)}
        {wet ? [0, 1, 2].map((i) => { const k = ((t * 0.03 + i / 3) % 1); return <circle key={i} cx={-30 + i * 40} cy={-150 + k * 140} r={4} fill="#CFEFFF" opacity={1 - k} />; }) : null}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- scenery
/** Soft green mountains layered with mist between them. */
export const Hills: React.FC<{ y: number; cols?: string[]; seed?: string; h?: number }> = ({ y, cols = ['#7E9AA8', '#5E8A78', '#3E6A54'], seed = 'jh', h = 380 }) => (
  <g>{cols.map((c, j) => {
    const n = 6, pts = Array.from({ length: n + 1 }, (_, i) => [-300 + i * (1680 / n), y + j * 110 - h * (0.35 + random(`${seed}${j}${i}`) * 0.65) * (1 - j * 0.25)]);
    const d = `M -300 2200 L -300 ${pts[0][1]} ${pts.slice(1).map(([a, b], i) => `Q ${(pts[i][0] + a) / 2} ${Math.min(b, pts[i][1]) - 70} ${a} ${b}`).join(' ')} L 1380 2200 Z`;
    return <g key={j}><path d={d} fill={c} stroke={OL} strokeWidth={3} />
      {j < cols.length - 1 ? <rect x={-300} y={y + j * 110 + 20} width={W + 600} height={60} fill="#FFFFFF" opacity={0.18} filter="url(#gsB48)" /> : null}</g>;
  })}</g>
);
/** Japanese cedar (sugi): tall dark cone with layered tiers. */
export const Sugi: React.FC<{ x: number; y: number; s?: number; c?: string; t?: number }> = ({ x, y, s = 1, c = '#2E5A44', t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 0.03 + x) * 1})`}>
    <rect x={-12} y={-80} width={24} height={80} fill="#7A4A30" stroke={OL} strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-120 + i * 20} ${-60 - i * 110} L 0 ${-260 - i * 110} L ${120 - i * 20} ${-60 - i * 110} Q 0 ${-90 - i * 110} ${-120 + i * 20} ${-60 - i * 110} Z`} fill={i % 2 ? c : '#3A6A50'} stroke={OL} strokeWidth={3} />)}
  </g>
);
/** Terraced rice paddies: water mirrors with green rows of seedlings. */
export const Paddies: React.FC<{ y: number; t: number; rows?: number; sky?: string; seed?: string }> = ({ y, t, rows = 4, sky = '#BFD8E8', seed = 'pd' }) => (
  <g>{Array.from({ length: rows }, (_, j) => { const top = y + j * (180 + j * 60), h = 170 + j * 60;
    return <g key={j}>
      <path d={`M -300 ${top} Q 540 ${top - 30 + (j % 2) * 40} 1380 ${top} L 1380 ${top + h} L -300 ${top + h} Z`} fill={j % 2 ? '#6E9A4E' : '#7EAA56'} stroke={OL} strokeWidth={3} />
      <path d={`M -300 ${top + 16} Q 540 ${top - 14 + (j % 2) * 40} 1380 ${top + 16} L 1380 ${top + h - 20} L -300 ${top + h - 20} Z`} fill={sky} opacity={0.75} />
      {Array.from({ length: 14 + j * 3 }, (_, i) => { const xx = -60 + i * (1200 / (14 + j * 3)), yy = top + 40 + ((i * 37) % (h - 70));
        return <path key={i} d={`M ${xx} ${yy} l -6 ${-14 - j * 4} M ${xx} ${yy} l 0 ${-18 - j * 5} M ${xx} ${yy} l 6 ${-14 - j * 4}`} stroke="#3E7A34" strokeWidth={3 + j} strokeLinecap="round" />; })}
      <path d={`M -300 ${top + h - 10} H 1380`} stroke="#5A7A3A" strokeWidth={14} />
    </g>; })}</g>
);
/** A thatched minka farmhouse with an engawa veranda and shoji screens. */
export const Minka: React.FC<{ x: number; y: number; s?: number; t: number; lit?: boolean; night?: boolean }> = ({ x, y, s = 1, t, lit, night }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={520} ry={30} fill="#000" opacity={0.2} />
    <rect x={-420} y={-330} width={840} height={330} fill={night ? '#4A3A30' : '#7A5638'} stroke={OL} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}>
      {lit ? <Halo x={-300 + i * 120} y={-170} r={110} c="#FFC870" o={0.4} /> : null}
      <rect x={-350 + i * 120} y={-290} width={100} height={230} fill={lit ? '#FFE6A8' : night ? '#3A3A50' : '#F4EEDC'} stroke={OL} strokeWidth={3} />
      {[1, 2, 3].map((k) => <line key={k} x1={-350 + i * 120} y1={-290 + k * 57} x2={-250 + i * 120} y2={-290 + k * 57} stroke="#8A6A48" strokeWidth={3} />)}
      <line x1={-300 + i * 120} y1={-290} x2={-300 + i * 120} y2={-60} stroke="#8A6A48" strokeWidth={3} />
    </g>)}
    <rect x={-460} y={-60} width={920} height={40} fill="#A87A4A" stroke={OL} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-460 + i * 80} y1={-60} x2={-460 + i * 80} y2={-20} stroke={OL} strokeWidth={2} opacity={0.5} />)}
    {[-430, -150, 150, 430].map((px) => <rect key={px} x={px - 10} y={-20} width={20} height={20} fill="#5A3A24" stroke={OL} strokeWidth={2} />)}
    <path d="M -560 -300 Q -480 -380 -300 -620 L 300 -620 Q 480 -380 560 -300 Q 0 -260 -560 -300 Z" fill={night ? '#6A5A3A' : '#B8984E'} stroke={OL} strokeWidth={5} />
    {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M ${-540 + i * 64} -300 Q ${-480 + i * 58} -460 ${-290 + i * 34} -620`} stroke={night ? '#5A4A30' : '#9A7A3A'} strokeWidth={3} fill="none" />)}
    <path d="M -300 -620 L -240 -720 L 240 -720 L 300 -620 Z" fill="#3A2A20" stroke={OL} strokeWidth={4} />
    <path d="M -260 -720 L 260 -720" stroke="#2A1A14" strokeWidth={22} strokeLinecap="round" />
    {[-160, 0, 160].map((cx) => <path key={cx} d={`M ${cx - 20} -740 L ${cx} -700 L ${cx + 20} -740`} stroke="#6A4A30" strokeWidth={8} fill="none" />)}
    <path d="M -560 -300 Q 0 -260 560 -300" stroke="#8A6A34" strokeWidth={14} fill="none" />
  </g>
);
/** A small red torii gate. */
export const Torii: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 150 - 18} y={-420} width={36} height={420} fill="#D0402E" stroke={OL} strokeWidth={4} />)}
    <rect x={-190} y={-350} width={380} height={30} fill="#D0402E" stroke={OL} strokeWidth={4} />
    <path d="M -240 -440 Q 0 -410 240 -440 L 230 -470 Q 0 -440 -230 -470 Z" fill="#2A2020" stroke={OL} strokeWidth={4} />
    <rect x={-220} y={-430} width={440} height={26} fill="#D0402E" stroke={OL} strokeWidth={4} />
    <rect x={-20} y={-404} width={40} height={54} fill="#2A2020" stroke={OL} strokeWidth={3} />
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 150 - 24} y={-20} width={48} height={20} fill="#2A2020" stroke={OL} strokeWidth={3} />)}
  </g>
);
/** A smooth river boulder. */
export const Boulder: React.FC<{ x: number; y: number; s?: number; moss?: boolean; c?: string }> = ({ x, y, s = 1, moss = true, c = '#7A7882' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 0 Q -250 -120 -150 -170 Q -20 -220 120 -180 Q 240 -140 230 0 Z" fill={c} stroke={OL} strokeWidth={5} />
    <path d="M -150 -150 Q -40 -190 90 -160" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.18} strokeLinecap="round" />
    <path d="M -60 -40 q 40 -30 90 -10 M 60 -90 q 30 -10 50 10" stroke={OL} strokeWidth={3} fill="none" opacity={0.4} />
    {moss ? <path d="M -180 -150 Q -80 -200 40 -190 Q -40 -170 -90 -150 Q -140 -130 -180 -150 Z" fill="#6A8A4A" stroke={OL} strokeWidth={2} /> : null}
  </g>
);
/** A cucumber with bumps; optional carved name, bite or scratches. */
export const Cucumber: React.FC<{ x: number; y: number; s?: number; r?: number; name?: string; bite?: number; scratched?: number; glow?: number }> = ({ x, y, s = 1, r = 0, name, bite = 0, scratched = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 ? <Halo x={0} y={0} r={260} c="#E8F8C8" o={0.5 * glow} /> : null}
    <defs><clipPath id={`ck${Math.round(bite * 10)}`}><path d={`M -300 -100 H ${bite > 0 ? 200 - bite * 70 : 260} V -56 q -20 20 -6 34 q -24 14 -4 34 q -24 14 0 32 V 100 H -300 Z`} /></clipPath></defs>
    <g clipPath={`url(#ck${Math.round(bite * 10)})`}>
      <path d="M -200 -10 Q -210 -50 -150 -56 L 150 -56 Q 210 -50 210 0 Q 210 50 150 56 L -150 56 Q -210 50 -200 -10 Z" fill={CUKE} stroke={OL} strokeWidth={5} />
      <path d="M -170 -30 Q 0 -46 170 -30" stroke="#7EBE5A" strokeWidth={12} fill="none" strokeLinecap="round" />
      {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={-160 + (i % 9) * 40} cy={i < 9 ? -16 : 22} r={4} fill="#2E6A26" />)}
      {name ? <text x={0} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#D8F0B8" stroke="#2E5A22" strokeWidth={3} letterSpacing={6}>{name}</text> : null}
      {scratched > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M ${-130 + i * 30} ${-40 + i * 4} L ${lerp(-130 + i * 30, 130 + i * 20, scratched)} ${lerp(-40 + i * 4, 30 + i * 6, scratched)}`} stroke="#1A2A12" strokeWidth={12} strokeLinecap="round" />) : null}
    </g>
    {bite > 0 ? <path d={`M ${200 - bite * 70} -56 q -20 20 -6 34 q -24 14 -4 34 q -24 14 0 32`} stroke={OL} strokeWidth={5} fill="#E8F4C8" /> : null}
    <path d="M -204 -6 l -26 -10" stroke="#6A4A2A" strokeWidth={8} strokeLinecap="round" />
  </g>
);
/** A yellow kappa warning sign on a post. */
export const KappaSign: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-360} width={28} height={360} fill="#8A8A90" stroke={OL} strokeWidth={4} />
    <path d="M 0 -660 L 190 -470 L 0 -280 L -190 -470 Z" fill="#F2C230" stroke={OL} strokeWidth={6} />
    <path d="M 0 -630 L 160 -470 L 0 -310 L -160 -470 Z" fill="none" stroke={OL} strokeWidth={5} />
    <g transform="translate(-10 -360) scale(0.34)"><Kappa x={0} y={0} t={t} face="grin" reach={1} wet={false} /></g>
    <path d="M -100 -370 q 50 -30 100 0 q 50 30 100 0" stroke="#3A7AB0" strokeWidth={8} fill="none" />
  </g>
);
/** A plate of kappa maki (cucumber rolls). */
export const Maki: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={420} ry={120} fill="#2A2A30" stroke={OL} strokeWidth={5} />
    <ellipse cx={0} cy={26} rx={400} ry={104} fill="#3A3A44" />
    {[-240, -80, 80, 240].map((mx, i) => <g key={i} transform={`translate(${mx} ${-10 + (i % 2) * 20})`}>
      <ellipse cx={0} cy={30} rx={74} ry={30} fill="#1A2A1A" />
      <rect x={-74} y={-30} width={148} height={60} fill="#1E2E22" stroke={OL} strokeWidth={4} />
      <ellipse cx={0} cy={-30} rx={74} ry={30} fill="#1E2E22" stroke={OL} strokeWidth={4} />
      <ellipse cx={0} cy={-30} rx={62} ry={24} fill="#F6F4EC" />
      {Array.from({ length: 10 }, (_, k) => <ellipse key={k} cx={-40 + (k % 5) * 20} cy={-38 + Math.floor(k / 5) * 14} rx={7} ry={4} fill="#E8E4D8" stroke="#C8C4B8" strokeWidth={1} />)}
      <ellipse cx={0} cy={-30} rx={22} ry={11} fill={CUKE} stroke={OL} strokeWidth={2} /><ellipse cx={0} cy={-30} rx={12} ry={6} fill="#C8E8A0" />
    </g>)}
    <g transform="translate(300 -60) rotate(-20)"><ellipse cx={0} cy={0} rx={60} ry={30} fill="#F2A8A0" stroke={OL} strokeWidth={3} /><path d="M -40 0 q 40 -20 80 0" stroke="#F8D0C8" strokeWidth={4} fill="none" /></g>
  </g>
);
export const SkinC = SKIN;
export { clamp, lerp, eout };
