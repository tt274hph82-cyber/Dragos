import React from 'react';
import { random } from 'remotion';
import { FONT } from '../../engine';
import words from './words.json';

// Baba Yaga kit (Grimfolk / SagaTale dark-legend Shorts): night forest, the hut on chicken legs, the witch, bones,
// skulls with ember eyes, mortar and pestle, the clay oven. Toon-silhouette look: solid black shapes with big white
// eyes and a thin rim light; one accent colour, ember orange.

export const W = 1080;
export const INK = '#09090D';
export const EMBER = '#FF8A2A', EMBER2 = '#FFD08A', BONE = '#EFE4CC', BONE2 = '#B8AA8C', MOON = '#E9E6D2';
export const TEAL = '#9FE3FF', SCARF = '#8A2A24', IRON = '#9AA6B0', WOOD = '#5A3A22', WOOD2 = '#3A2416';
export const scr = { mixBlendMode: 'screen' as const };
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const eout = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const popIn = (t: number, d = 7) => (t <= 0 ? 0 : t >= d ? 1 : 1 + 2.7 * Math.pow(t / d - 1, 3) + 1.7 * Math.pow(t / d - 1, 2));
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
/** Frames since the n-th spoken `word` started (negative before it); f = the film's absolute frame. */
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};

// ---------------------------------------------------------------- night world
export const Bg: React.FC<{ id: string; top?: string; bot?: string }> = ({ id, top = '#04101A', bot = '#1D4656' }) => (
  <g>
    <defs><linearGradient id={`bg${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect x={-300} y={-300} width={W + 600} height={2520} fill={`url(#bg${id})`} />
  </g>
);
export const Stars: React.FC<{ t: number; n?: number; y1?: number }> = ({ t, n = 60, y1 = 900 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={random(`sx${i}`) * 1200 - 60} cy={random(`sy${i}`) * y1} r={1 + random(`sr${i}`) * 2.2} fill="#FFF" opacity={0.25 + 0.5 * Math.abs(Math.sin(t * 0.05 + i))} />)}</g>
);
export const Moon: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 130, c = MOON }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.6} fill={c} opacity={0.16} filter="url(#gsB48)" style={scr} />
    <circle cx={x} cy={y} r={r * 1.3} fill={c} opacity={0.3} filter="url(#gsB24)" style={scr} />
    <circle cx={x} cy={y} r={r} fill={c} />
    {[[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [-0.05, 0.4, 0.12], [0.35, -0.35, 0.1]].map(([a, b, rr], i) => <circle key={i} cx={x + a * r} cy={y + b * r} r={rr * r} fill="#CFCBB4" opacity={0.6} />)}
  </g>
);
export const Fog: React.FC<{ y: number; t: number; o?: number; c?: string; n?: number }> = ({ y, t, o = 0.35, c = '#A8D0DC', n = 6 }) => (
  <g opacity={o} filter="url(#gsB24)" style={scr}>
    {Array.from({ length: n }, (_, i) => <ellipse key={i} cx={((i * 260 + t * (0.8 + i * 0.2)) % 1600) - 260} cy={y + Math.sin(i * 1.7) * 40} rx={300} ry={60} fill={c} />)}
  </g>
);
/** A pine: tiers of jagged triangles. */
export const Pine: React.FC<{ x: number; base: number; h: number; c: string; rim?: string; sway?: number }> = ({ x, base, h, c, rim, sway = 0 }) => {
  const tiers = 5, w = h * 0.36;
  return (
    <g transform={`translate(${x} ${base}) skewX(${sway})`}>
      <rect x={-h * 0.02} y={-h * 0.18} width={h * 0.04} height={h * 0.2} fill={c} />
      {Array.from({ length: tiers }, (_, i) => {
        const y0 = -h * 0.12 - i * h * 0.17, ww = w * (1 - i * 0.17);
        return <path key={i} d={`M ${-ww} ${y0} L ${-ww * 0.55} ${y0 - h * 0.06} L ${-ww * 0.75} ${y0 - h * 0.05} L 0 ${y0 - h * 0.3} L ${ww * 0.75} ${y0 - h * 0.05} L ${ww * 0.55} ${y0 - h * 0.06} L ${ww} ${y0} Z`} fill={c} stroke={rim ?? 'none'} strokeWidth={rim ? 3 : 0} strokeOpacity={0.5} />;
      })}
    </g>
  );
};
/** A birch: pale trunk with dark marks, a few bare branches. */
export const Birch: React.FC<{ x: number; base: number; h: number; o?: number; seed?: number }> = ({ x, base, h, o = 1, seed = 0 }) => (
  <g transform={`translate(${x} ${base})`} opacity={o}>
    <path d={`M -14 0 L -9 ${-h} L 9 ${-h} L 14 0 Z`} fill="#BFC6C2" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-12 + random(`b${seed}${i}`) * 10} y={-h * (0.08 + i * 0.1)} width={8 + random(`bw${seed}${i}`) * 12} height={4} fill="#2A2E30" />)}
    {[0.55, 0.7, 0.82].map((k, i) => <path key={i} d={`M 0 ${-h * k} q ${(i % 2 ? 1 : -1) * 60} -40 ${(i % 2 ? 1 : -1) * 110} -70`} stroke="#8A9490" strokeWidth={5} fill="none" />)}
  </g>
);
/** Rows of forest: far (pale), mid and near (black) pine bands. */
export const Forest: React.FC<{ base: number; t: number; far?: string; mid?: string; near?: string; seed?: string; nearOn?: boolean; birch?: boolean }> = ({ base, t, far = '#1F4250', mid = '#10232E', near = '#050A0F', seed = 'f', nearOn = true, birch }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => <Pine key={`a${i}`} x={i * 100 - 40 + random(`${seed}a${i}`) * 40} base={base - 120} h={380 + random(`${seed}ah${i}`) * 200} c={far} />)}
    <Fog y={base - 150} t={t} o={0.25} />
    {birch ? [80, 330, 760, 990].map((x, i) => <Birch key={i} x={x} base={base - 40} h={720} o={0.6} seed={i} />) : null}
    {Array.from({ length: 8 }, (_, i) => <Pine key={`b${i}`} x={i * 150 - 30 + random(`${seed}b${i}`) * 60} base={base - 40} h={560 + random(`${seed}bh${i}`) * 260} c={mid} rim={TEAL} sway={Math.sin(t * 0.03 + i) * 0.8} />)}
    {nearOn ? [-40, 1120].map((x, i) => <Pine key={`c${i}`} x={x} base={base + 300} h={1500} c={near} />) : null}
    <rect x={-300} y={base} width={W + 600} height={1200} fill="#060C10" />
  </g>
);
export const Ground: React.FC<{ y: number; c?: string }> = ({ y, c = '#060C10' }) => (
  <g>
    <rect x={-300} y={y} width={W + 600} height={1200} fill={c} />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M ${i * 46 - 30} ${y + 4} l 6 -26 l 5 24 l 6 -18 l 4 20`} fill={c} />)}
  </g>
);
export const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.55 }) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#000" opacity={o} filter="url(#gsB6)" />;
export const Glow: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = EMBER, o = 0.6 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#gsB48)" style={scr} />;
export const Embers: React.FC<{ t: number; x: number; y: number; n?: number; spread?: number; h?: number; seed?: string }> = ({ t, x, y, n = 18, spread = 300, h = 700, seed = 'e' }) => (
  <g style={scr}>
    {Array.from({ length: n }, (_, i) => {
      const k = ((t * (0.006 + random(`${seed}v${i}`) * 0.01)) + random(`${seed}o${i}`)) % 1;
      return <circle key={i} cx={x + (random(`${seed}x${i}`) - 0.5) * spread + Math.sin(t * 0.08 + i) * 20} cy={y - k * h} r={2 + random(`${seed}r${i}`) * 4} fill={i % 3 ? EMBER : EMBER2} opacity={(1 - k) * 0.9} />;
    })}
  </g>
);

// ---------------------------------------------------------------- text
export const Title: React.FC<{ t: number; lines: string[]; y?: number; size?: number; color?: string; kicker?: string }> = ({ t, lines, y = 420, size = 120, color = EMBER, kicker }) => {
  if (t < 0) return null;
  const s = popIn(t, 6), ks = popIn(t - 3, 6), kw = kicker ? kicker.length * 25 + 60 : 0;
  return (
    <g transform={`translate(${W / 2} ${y})`}>
      {kicker ? <g transform={`translate(0 ${-size * 0.95}) scale(${ks})`}>
        <rect x={-kw / 2} y={-38} width={kw} height={54} rx={4} fill={INK} stroke={EMBER} strokeWidth={3} />
        <text y={2} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={36} letterSpacing={3} fill={BONE}>{kicker}</text>
      </g> : null}
      <g transform={`scale(${s})`}>
        {lines.map((l, i) => (
          <text key={i} y={i * size * 1.0} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={size} letterSpacing={2}
            fill={i === lines.length - 1 ? color : BONE} stroke="#000" strokeWidth={size * 0.13} strokeLinejoin="round" paintOrder="stroke">{l}</text>
        ))}
      </g>
    </g>
  );
};
export const Tag: React.FC<{ t: number; text: string; x: number; y: number; s?: number; c?: string }> = ({ t, text, x, y, s = 44, c = BONE }) => {
  if (t < 0) return null;
  const w = text.length * s * 0.6 + 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${popIn(t, 5)}) rotate(-3)`}>
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.3} rx={4} fill="#000" opacity={0.75} stroke={EMBER} strokeWidth={3} />
      <text y={s * 0.1} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} letterSpacing={2} fill={c}>{text}</text>
    </g>
  );
};

// ---------------------------------------------------------------- bones and skulls
export const Skull: React.FC<{ x: number; y: number; s?: number; fire?: number; t: number; rot?: number; jaw?: number; beam?: number }> = ({ x, y, s = 1, fire = 0, t, rot = 0, jaw = 0, beam = 0 }) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 0.9 + x) * Math.sin(t * 0.37);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {fire > 0 ? <circle cx={0} cy={-10} r={150} fill={EMBER} opacity={0.35 * fire * fl} filter="url(#gsB48)" style={scr} /> : null}
      {beam > 0 ? <g style={scr} opacity={beam} filter="url(#gsB12)">{[-34, 34].map((ex) => <path key={ex} d={`M ${ex} -10 L ${ex * 8 - 300} 900 L ${ex * 8 + 300} 900 Z`} fill={EMBER} opacity={0.35} />)}</g> : null}
      <path d="M -70 -10 Q -76 -96 0 -100 Q 76 -96 70 -10 Q 66 26 44 36 L 40 60 L -40 60 L -44 36 Q -66 26 -70 -10 Z" fill={BONE} stroke={INK} strokeWidth={6} />
      <path d="M -50 -70 Q -20 -88 20 -84" stroke="#FFF" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
      <path d="M 30 -40 Q 50 -10 40 20" stroke={BONE2} strokeWidth={6} fill="none" opacity={0.8} />
      <g transform={`translate(0 ${jaw})`}>
        <path d="M -40 56 L 40 56 L 34 86 Q 0 96 -34 86 Z" fill={BONE} stroke={INK} strokeWidth={6} />
        {[-24, -8, 8, 24].map((xx) => <line key={xx} x1={xx} y1={58} x2={xx} y2={76} stroke={INK} strokeWidth={4} />)}
      </g>
      {[-30, -10, 10, 30].map((xx) => <line key={xx} x1={xx} y1={40} x2={xx} y2={58} stroke={INK} strokeWidth={4} />)}
      {[-1, 1].map((d) => <ellipse key={d} cx={d * 30} cy={-18} rx={22} ry={24} fill={INK} />)}
      <path d="M 0 6 L -10 28 L 10 28 Z" fill={INK} />
      {fire > 0 ? [-1, 1].map((d) => <g key={d}>
        <ellipse cx={d * 30} cy={-18} rx={26 * fire} ry={28 * fire} fill={EMBER} opacity={0.9 * fl} filter="url(#gsB6)" style={scr} />
        <ellipse cx={d * 30} cy={-16} rx={11 * fire} ry={13 * fire} fill={EMBER2} />
        <path d={`M ${d * 30 - 8} -26 Q ${d * 30} ${-58 - 10 * fl} ${d * 30 + 8} -26`} fill={EMBER} opacity={0.8 * fire} />
      </g>) : null}
    </g>
  );
};
/** A long bone (femur): shaft with knobbed ends, from (x1,y1) to (x2,y2). */
export const Bone: React.FC<{ x1: number; y1: number; x2: number; y2: number; w?: number }> = ({ x1, y1, x2, y2, w = 26 }) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${(a * 180) / Math.PI})`}>
      <rect x={0} y={-w / 2} width={L} height={w} fill={BONE} stroke={INK} strokeWidth={5} />
      {[0, L].map((xx) => <g key={xx}><circle cx={xx} cy={-w * 0.55} r={w * 0.62} fill={BONE} stroke={INK} strokeWidth={5} /><circle cx={xx} cy={w * 0.55} r={w * 0.62} fill={BONE} stroke={INK} strokeWidth={5} /></g>)}
      <rect x={0} y={-w / 2 + 3} width={L} height={w - 6} fill={BONE} />
      <line x1={w} y1={-w * 0.2} x2={L - w} y2={-w * 0.2} stroke="#FFF" strokeWidth={4} opacity={0.6} />
    </g>
  );
};
export const BoneFence: React.FC<{ y: number; t: number; x0?: number; n?: number; dx?: number; s?: number; fire?: number; post?: number }> = ({ y, t, x0 = 40, n = 8, dx = 150, s = 1, fire = 0, post = 300 }) => (
  <g>
    <Bone x1={x0 - 60} y1={y - post * 0.35} x2={x0 + (n - 1) * dx + 60} y2={y - post * 0.35} w={20 * s} />
    <Bone x1={x0 - 60} y1={y - post * 0.75} x2={x0 + (n - 1) * dx + 60} y2={y - post * 0.72} w={20 * s} />
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + i * dx;
      return <g key={i}>
        <Bone x1={x} y1={y + 10} x2={x + Math.sin(i) * 6} y2={y - post} w={28 * s} />
        <Skull x={x + Math.sin(i) * 6} y={y - post - 70 * s} s={0.75 * s} fire={fire * clamp(1 - i * 0.04)} t={t + i * 7} rot={Math.sin(i * 2.3) * 8} />
      </g>;
    })}
  </g>
);

// ---------------------------------------------------------------- the hut on chicken legs
const ChickenLeg: React.FC<{ hip: [number, number]; foot: [number, number]; rim: string }> = ({ hip, foot, rim }) => {
  const [hx, hy] = hip, [fx, fy] = foot, a = 170, b = 250;
  const dx = fx - hx, dy = fy - hy, d = Math.min(Math.hypot(dx, dy), a + b - 1);
  const base = Math.atan2(dy, dx), ang = base + Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)); // the joint bends backward, like a bird's
  const kx = hx + Math.cos(ang) * a, ky = hy + Math.sin(ang) * a;
  const SH = '#C9A764', SH2 = '#8A6A34';
  const ta = (Math.atan2(ky - hy, kx - hx) * 180) / Math.PI;
  return (
    <g>
      {/* scaly shank */}
      <path d={`M ${kx} ${ky} L ${fx} ${fy - 14}`} stroke={INK} strokeWidth={50} strokeLinecap="round" />
      <path d={`M ${kx} ${ky} L ${fx} ${fy - 14}`} stroke={SH} strokeWidth={36} strokeLinecap="round" />
      <path d={`M ${kx + 8} ${ky} L ${fx + 8} ${fy - 14}`} stroke={SH2} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      {Array.from({ length: 9 }, (_, i) => { const k = 0.1 + i * 0.09, px = lerp(kx, fx, k), py = lerp(ky, fy - 14, k); return <path key={i} d={`M ${px - 17} ${py - 5} q 17 12 34 0`} stroke={SH2} strokeWidth={4} fill="none" />; })}
      {/* toes: three forward, one back, with black claws */}
      {[[-96, 18, -1], [-20, 30, -1], [70, 22, 1], [62, -18, 1]].map(([tx, ty, sg], i) => <g key={i}>
        <path d={`M ${fx} ${fy - 10} Q ${fx + tx * 0.5} ${fy - 14} ${fx + tx} ${fy + ty - 10}`} stroke={INK} strokeWidth={34} strokeLinecap="round" fill="none" />
        <path d={`M ${fx} ${fy - 10} Q ${fx + tx * 0.5} ${fy - 14} ${fx + tx} ${fy + ty - 10}`} stroke={SH} strokeWidth={22} strokeLinecap="round" fill="none" />
        <path d={`M ${fx + tx + sg * 6} ${fy + ty - 22} q ${sg * 30} 6 ${sg * 26} 26 q ${-sg * 10} -8 ${-sg * 30} -4 Z`} fill={INK} />
      </g>)}
      <circle cx={fx} cy={fy - 10} r={26} fill={SH} stroke={INK} strokeWidth={6} />
      {/* feathered drumstick thigh */}
      <g transform={`translate(${hx} ${hy}) rotate(${ta})`}>
        <ellipse cx={a * 0.5} cy={0} rx={a * 0.66 + 8} ry={62} fill={rim} opacity={0.75} />
        <ellipse cx={a * 0.5} cy={0} rx={a * 0.66} ry={56} fill={INK} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${a * 0.1 + i * 26} -40 q 16 40 0 80`} stroke="#262A34" strokeWidth={5} fill="none" />)}
        {[-1, 0, 1].map((i) => <path key={i} d={`M ${a * 1.02} ${i * 22} l 30 ${i * 12 + 6} l -26 ${-i * 4 + 10}`} fill={INK} />)}
      </g>
    </g>
  );
};
/** The izba on chicken legs. base = ground line, dist = how far it has walked (drives the gait), turn 0..1 (side to
 *  front squeeze), door 0..1 open, win = window glow. Origin: centre between the feet on the ground. */
export const Hut: React.FC<{ x: number; base: number; s?: number; t: number; dist?: number; door?: number; win?: number; rim?: string; crouch?: number; legs?: boolean }> = ({ x, base, s = 1, t, dist = 0, door = 0, win = 1, rim = TEAL, crouch = 0, legs = true }) => {
  const ph = (dist / 260) * Math.PI;
  const legY = -400 + crouch * 140;
  const step = (o: number): [number, number] => {
    const p = ph + o, sw = Math.sin(p), lift = Math.max(0, Math.cos(p));
    return [sw * 90 + (o ? 60 : -60), -lift * 70 * clamp(dist / 40)];
  };
  const bob = dist > 0 ? -Math.abs(Math.sin(ph)) * 18 : Math.sin(t * 0.08) * 4;
  const by = legY + bob, fl = 0.85 + 0.15 * Math.sin(t * 0.7) * Math.sin(t * 0.23);
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <Shadow x={0} y={6} w={320} o={0.65} />
      {legs ? <>
        <ChickenLeg hip={[-80, by + 10]} foot={step(0)} rim={rim} />
        <ChickenLeg hip={[80, by + 10]} foot={step(Math.PI)} rim={rim} />
      </> : null}
      <g transform={`translate(0 ${by}) rotate(${dist > 0 ? Math.sin(ph) * 2.5 : 0})`}>
        {/* log walls */}
        <rect x={-250} y={-330} width={500} height={340} fill={WOOD2} stroke={rim} strokeWidth={5} strokeOpacity={0.7} />
        {Array.from({ length: 7 }, (_, i) => <g key={i}>
          <rect x={-262} y={-322 + i * 48} width={524} height={42} rx={21} fill={WOOD} stroke={INK} strokeWidth={4} />
          <path d={`M -230 ${-310 + i * 48} L 230 ${-310 + i * 48}`} stroke="#7A5434" strokeWidth={3} opacity={0.6} />
          {[-262, 262].map((ex) => <g key={ex}><circle cx={ex} cy={-301 + i * 48} r={22} fill="#8A6440" stroke={INK} strokeWidth={4} /><circle cx={ex} cy={-301 + i * 48} r={10} fill="none" stroke="#5A3A22" strokeWidth={3} /></g>)}
        </g>)}
        {/* roof: shaggy moss thatch */}
        <path d="M -320 -320 L 0 -560 L 320 -320 Z" fill="#1E2A1E" stroke={rim} strokeWidth={5} strokeOpacity={0.7} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-300 + i * 44} -318 l 10 40 l 12 -36`} fill="#1E2A1E" />)}
        {Array.from({ length: 10 }, (_, i) => <path key={`s${i}`} d={`M ${-260 + i * 52} -340 L ${-120 + i * 26} ${-480 + Math.abs(i - 5) * 10}`} stroke="#2E3E2C" strokeWidth={5} />)}
        <path d="M -40 -560 L -30 -640 L -60 -600 Z M 40 -560 L 50 -630 L 20 -590 Z" fill={BONE} />
        {/* chimney smoke */}
        <rect x={140} y={-520} width={50} height={110} fill={WOOD2} stroke={INK} strokeWidth={4} />
        <g opacity={0.35} filter="url(#gsB12)">{[0, 1, 2, 3].map((i) => { const k = ((t * 0.012 + i / 4) % 1); return <circle key={i} cx={165 + Math.sin(k * 6 + i) * 40 + k * 60} cy={-540 - k * 400} r={30 + k * 60} fill="#8AA0A8" opacity={1 - k} />; })}</g>
        {/* window: the eye */}
        <rect x={-190} y={-240} width={130} height={110} fill={INK} stroke={INK} strokeWidth={8} />
        <rect x={-180} y={-230} width={110} height={90} fill={EMBER} opacity={win * fl} />
        <rect x={-180} y={-230} width={110} height={90} fill={EMBER2} opacity={win * 0.5 * fl} filter="url(#gsB6)" />
        <path d="M -125 -230 V -140 M -180 -185 H -70" stroke={INK} strokeWidth={8} />
        <circle cx={-125} cy={-185} r={160} fill={EMBER} opacity={0.25 * win * fl} filter="url(#gsB48)" style={scr} />
        <path d="M -200 -250 L -50 -250 L -60 -268 L -190 -268 Z" fill="#7A5434" stroke={INK} strokeWidth={4} />
        {/* door */}
        <rect x={40} y={-250} width={150} height={260} fill={INK} />
        {door > 0 ? <g><rect x={46} y={-244} width={138} height={250} fill={EMBER} opacity={0.9 * fl} /><rect x={46} y={-244} width={138} height={250} fill={EMBER2} opacity={0.5} filter="url(#gsB12)" />
          <path d={`M 46 10 L ${46 - 300 * door} 400 L ${184 + 260 * door} 400 L 184 10 Z`} fill={EMBER} opacity={0.25 * door} filter="url(#gsB12)" style={scr} /></g> : null}
        <g transform={`translate(46 0) scale(${1 - door * 0.85} 1)`}>
          <rect x={0} y={-244} width={138} height={250} fill="#4A2E1A" stroke={INK} strokeWidth={5} />
          {[30, 70, 110].map((xx) => <line key={xx} x1={xx} y1={-240} x2={xx} y2={4} stroke={INK} strokeWidth={4} />)}
          <circle cx={112} cy={-110} r={9} fill={IRON} />
        </g>
        <rect x={20} y={4} width={190} height={20} fill={WOOD} stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- the witch
export type BabaPose = 'stand' | 'point' | 'stir' | 'give' | 'claw' | 'cane' | 'ride';
export type BabaFace = 'grin' | 'angry' | 'smug' | 'neutral' | 'hungry';
/** Baba Yaga: hunched, kerchief, wild white hair, a long hooked nose, iron teeth, one bone leg. Faces right; feet at 0. */
export const Baba: React.FC<{ x: number; feet: number; s?: number; t: number; pose?: BabaPose; face?: BabaFace; flip?: boolean; look?: [number, number]; rim?: string; hold?: React.ReactNode; noLegs?: boolean; nose?: number }> = ({ x, feet, s = 1, t, pose = 'stand', face = 'grin', flip, look = [0.6, 0.1], rim = TEAL, hold, noLegs, nose = 0 }) => {
  const br = Math.sin(t * 0.08) * 3, sway = Math.sin(t * 0.05) * 2;
  const hx = 96, hy = -372 + br;                     // head centre
  const sh: [number, number] = [56, -318 + br];       // front shoulder
  const st = Math.sin(t * 0.25);
  const hand: [number, number] = pose === 'point' ? [250, -400] : pose === 'stir' ? [150 + st * 30, -230 + Math.cos(t * 0.25) * 12] : pose === 'give' ? [230, -290] : pose === 'claw' ? [200, -480 + br] : pose === 'ride' ? [170, -300] : [120, -180];
  const elbow: [number, number] = [(sh[0] + hand[0]) / 2 - 10, (sh[1] + hand[1]) / 2 + 40];
  const blink = ((t + 31) % 97) < 4;
  const body = (fill: string, sw: number, stroke?: string) => (
    <g fill={fill} stroke={stroke ?? fill} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
      {!noLegs ? <path d="M 40 -150 L 60 -4" strokeWidth={30 + sw} fill="none" /> : null}
      {/* ragged skirt */}
      {!noLegs ? <path d="M -90 -210 Q -130 -90 -140 -30 L -110 -44 L -96 -20 L -70 -40 L -50 -14 L -24 -36 L 0 -12 L 24 -34 L 50 -12 L 70 -36 L 96 -24 L 90 -120 Q 80 -200 40 -220 Z" /> : null}
      {/* hunched torso + hump */}
      <path d="M -90 -200 Q -120 -300 -70 -360 Q -10 -400 60 -340 Q 90 -300 80 -230 Q 40 -190 -90 -200 Z" />
      <path d={`M ${sh[0]} ${sh[1]} L ${elbow[0]} ${elbow[1]} L ${hand[0]} ${hand[1]}`} strokeWidth={30 + sw} fill="none" />
      <circle cx={hx} cy={hy} r={56} />
      {/* kerchief knot falling back */}
      <path d={`M ${hx - 50} ${hy - 20} Q ${hx - 100} ${hy + 10} ${hx - 120} ${hy + 70} L ${hx - 60} ${hy + 40} Z`} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${feet}) scale(${flip ? -s : s} ${s}) rotate(${sway})`}>
      {!noLegs ? <Shadow x={0} y={4} w={150} o={0.6} /> : null}
      {body(rim, 8)}{body(INK, 0)}
      {/* bone leg (the back one) */}
      {!noLegs ? <g>
        <path d="M -40 -150 L -50 -6" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d="M -40 -150 L -50 -6" stroke={BONE} strokeWidth={14} strokeLinecap="round" />
        <circle cx={-44} cy={-80} r={12} fill={BONE} stroke={INK} strokeWidth={4} />
        <path d="M -50 -6 l -30 6 M -50 -6 l -14 8 M -50 -6 l 4 9" stroke={BONE} strokeWidth={7} strokeLinecap="round" />
      </g> : null}
      {/* skirt fold lines + apron patch */}
      {!noLegs ? <path d="M -40 -190 L -60 -40 M 10 -200 L 10 -30 M 50 -190 L 70 -40" stroke="#2A2C34" strokeWidth={5} fill="none" /> : null}
      <path d="M -60 -330 Q -20 -350 20 -330" stroke="#2A2C34" strokeWidth={5} fill="none" />
      {/* kerchief: the only colour on her */}
      <path d={`M ${hx - 60} ${hy + 6} Q ${hx - 66} ${hy - 66} ${hx + 4} ${hy - 70} Q ${hx + 56} ${hy - 68} ${hx + 50} ${hy - 26} Q ${hx + 10} ${hy - 44} ${hx - 26} ${hy - 10} Q ${hx - 40} ${hy + 20} ${hx - 60} ${hy + 6} Z`} fill={SCARF} stroke={INK} strokeWidth={4} />
      <path d={`M ${hx - 56} ${hy + 4} Q ${hx - 100} ${hy + 20} ${hx - 116} ${hy + 64} L ${hx - 74} ${hy + 36} Z`} fill={SCARF} stroke={INK} strokeWidth={4} />
      {[[-30, -54], [-8, -60], [18, -58]].map(([dx, dy], i) => <circle key={i} cx={hx + dx} cy={hy + dy} r={4} fill="#D8A050" opacity={0.7} />)}
      {/* wild white hair */}
      {[-1, 0, 1, 2].map((i) => <path key={i} d={`M ${hx - 30 + i * 6} ${hy - 14} q ${-30 - i * 6} ${-10 + i * 12} ${-46 - i * 10} ${10 + i * 14}`} stroke={BONE} strokeWidth={4} fill="none" opacity={0.9} />)}
      {/* nose: long and hooked, with a wart */}
      <g transform={`rotate(${-38 * nose} ${hx + 40} ${hy}) translate(${hx + 40} ${hy}) scale(${1 + 1.6 * nose} 1) translate(${-hx - 40} ${-hy})`}>
      <path d={`M ${hx + 36} ${hy - 12} Q ${hx + 110} ${hy - 10} ${hx + 136} ${hy + 34} Q ${hx + 128} ${hy + 44} ${hx + 112} ${hy + 30} Q ${hx + 80} ${hy + 12} ${hx + 44} ${hy + 14} Z`} fill={INK} stroke={rim} strokeWidth={4} />
      <circle cx={hx + 94} cy={hy + 2} r={6} fill="#1E2028" stroke={rim} strokeWidth={2} />
      </g>
      {/* eyes + brows */}
      {[[hx + 14, hy - 16, 16], [hx + 44, hy - 20, 13]].map(([ex, ey, r], i) => <g key={i}>
        <ellipse cx={ex} cy={ey} rx={r * 0.9} ry={blink ? 2 : r} fill="#FFF" />
        {!blink ? <circle cx={ex + look[0] * r * 0.4} cy={ey + look[1] * r * 0.4} r={r * (face === 'hungry' ? 0.3 : 0.45)} fill={INK} /> : null}
      </g>)}
      <path d={face === 'angry' ? `M ${hx - 6} ${hy - 44} L ${hx + 30} ${hy - 30} M ${hx + 34} ${hy - 32} L ${hx + 62} ${hy - 44}` : `M ${hx - 4} ${hy - 38} Q ${hx + 14} ${hy - 50} ${hx + 30} ${hy - 40} M ${hx + 34} ${hy - 42} Q ${hx + 48} ${hy - 52} ${hx + 60} ${hy - 40}`} stroke={BONE} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* mouth: iron teeth */}
      {face === 'neutral' || face === 'smug'
        ? <path d={`M ${hx + 20} ${hy + 30} Q ${hx + 44} ${hy + (face === 'smug' ? 24 : 36)} ${hx + 62} ${hy + 26}`} stroke="#FFF" strokeWidth={5} fill="none" strokeLinecap="round" />
        : <g>
          <path d={`M ${hx + 8} ${hy + 22} Q ${hx + 40} ${hy + (face === 'angry' ? 30 : 58)} ${hx + 72} ${hy + 22} Z`} fill="#000" stroke={rim} strokeWidth={2} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={hx + 14 + i * 11} y={hy + 22} width={9} height={face === 'angry' ? 9 : 13} fill={IRON} stroke="#3A4248" strokeWidth={1.5} />)}
          {[0, 1, 2].map((i) => <rect key={`b${i}`} x={hx + 22 + i * 12} y={hy + (face === 'angry' ? 24 : 38)} width={9} height={9} fill={IRON} stroke="#3A4248" strokeWidth={1.5} />)}
          {face === 'hungry' ? <path d={`M ${hx + 50} ${hy + 40} q 14 10 4 22`} stroke="#C25A5A" strokeWidth={9} fill="none" strokeLinecap="round" /> : null}
        </g>}
      {/* bony hand with long fingers */}
      <g transform={`translate(${hand[0]} ${hand[1]})`}>
        <circle r={16} fill={INK} stroke={rim} strokeWidth={3} />
        {(pose === 'claw' ? [-60, -30, 0, 30] : pose === 'give' ? [-20, -5, 10, 25] : [-10, 5, 20, 35]).map((a, i) => (
          <path key={i} d={`M 0 0 l ${Math.cos(((a - (pose === 'give' ? 90 : 0)) * Math.PI) / 180) * 40} ${Math.sin(((a - (pose === 'give' ? 90 : 0)) * Math.PI) / 180) * 40} l ${Math.cos(((a + 25) * Math.PI) / 180) * 14} ${Math.sin(((a + 25) * Math.PI) / 180) * 14}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        ))}
        {hold ? <g>{hold}</g> : null}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- props
/** The mortar: a big wooden bowl, upright; she rides in it. Origin: bottom centre. */
export const Mortar: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {children}
    <path d="M -150 -260 L 150 -260 Q 140 -100 90 -40 L 70 0 L -70 0 L -90 -40 Q -140 -100 -150 -260 Z" fill={WOOD} stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={-260} rx={150} ry={26} fill={WOOD2} stroke={INK} strokeWidth={8} />
    {[-200, -140, -80].map((yy, i) => <path key={i} d={`M ${-140 + i * 18} ${yy} Q 0 ${yy + 18} ${140 - i * 18} ${yy}`} stroke="#3A2416" strokeWidth={6} fill="none" />)}
    <path d="M -110 -230 Q -100 -120 -60 -50" stroke="#8A6440" strokeWidth={8} fill="none" opacity={0.7} />
  </g>
);
export const Pestle: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={24} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8A6440" strokeWidth={14} strokeLinecap="round" />
    <circle cx={x2} cy={y2} r={30} fill="#8A6440" stroke={INK} strokeWidth={6} />
  </g>
);
export const Broom: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <line x1={0} y1={-320} x2={0} y2={0} stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <line x1={0} y1={-320} x2={0} y2={0} stroke="#8A6440" strokeWidth={10} />
    <path d="M -20 0 L -70 150 L 70 150 L 20 0 Z" fill="#6A5A30" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-14 + i * 3.5} y1={6} x2={-66 + i * 16} y2={150} stroke="#3A3018" strokeWidth={3} />)}
    <rect x={-24} y={6} width={48} height={14} fill="#3A2416" />
  </g>
);
/** The Russian clay oven (pech): whitewashed block, an arched glowing mouth. */
export const Oven: React.FC<{ x: number; base: number; s?: number; t: number; fire?: number }> = ({ x, base, s = 1, t, fire = 1 }) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 0.9) * Math.sin(t * 0.31);
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <path d="M -330 0 L -330 -520 Q -330 -560 -290 -560 L 290 -560 Q 330 -560 330 -520 L 330 0 Z" fill="#8E8778" stroke={INK} strokeWidth={8} />
      <rect x={-330} y={-560} width={660} height={40} fill="#A49C8A" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-300 + (i % 5) * 130} ${-500 + Math.floor(i / 5) * 120} q 30 -10 60 4`} stroke="#6E6858" strokeWidth={4} fill="none" />)}
      <path d="M -150 -100 L -150 -300 Q 0 -420 150 -300 L 150 -100 Z" fill="#000" stroke={INK} strokeWidth={10} />
      <path d="M -130 -110 L -130 -290 Q 0 -390 130 -290 L 130 -110 Z" fill={EMBER} opacity={0.85 * fire * fl} />
      <path d="M -130 -110 L -130 -290 Q 0 -390 130 -290 L 130 -110 Z" fill={EMBER2} opacity={0.5 * fire} filter="url(#gsB12)" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-90 + i * 36} -110 Q ${-100 + i * 36 + Math.sin(t * 0.5 + i) * 14} ${-190 - 40 * fl} ${-80 + i * 36} -260`} stroke={EMBER2} strokeWidth={10} fill="none" opacity={0.7 * fire} strokeLinecap="round" />)}
      <circle cx={0} cy={-200} r={340} fill={EMBER} opacity={0.3 * fire * fl} filter="url(#gsB48)" style={scr} />
      <rect x={-200} y={-100} width={400} height={30} fill="#A49C8A" stroke={INK} strokeWidth={6} />
    </g>
  );
};
/** A tiny peasant doll (motanka): kerchief, apron, glowing eyes when `glow`. */
export const Doll: React.FC<{ x: number; y: number; s?: number; glow?: number; t: number }> = ({ x, y, s = 1, glow = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 ? <circle cx={0} cy={-80} r={140} fill={EMBER2} opacity={0.4 * glow} filter="url(#gsB48)" style={scr} /> : null}
    <path d="M -60 0 L -40 -110 Q 0 -126 40 -110 L 60 0 Z" fill="#E8DCC2" stroke={INK} strokeWidth={6} />
    <path d="M -36 -80 L -30 0 L 30 0 L 36 -80 Z" fill="#8A2A24" stroke={INK} strokeWidth={4} />
    {[-50, -30, -10].map((yy) => <path key={yy} d={`M -30 ${yy} L 30 ${yy}`} stroke="#D8A050" strokeWidth={4} />)}
    <circle cx={0} cy={-150} r={40} fill="#E8DCC2" stroke={INK} strokeWidth={6} />
    <path d="M -46 -150 Q -50 -200 0 -200 Q 50 -200 46 -150 Q 30 -176 0 -176 Q -30 -176 -46 -150 Z" fill="#8A2A24" stroke={INK} strokeWidth={5} />
    {[-14, 14].map((ex) => <g key={ex}><circle cx={ex} cy={-150} r={7} fill={INK} />{glow > 0 ? <circle cx={ex} cy={-150} r={6 + 3 * Math.sin(t * 0.4)} fill={EMBER2} opacity={glow} /> : null}</g>)}
    <path d="M -10 -132 Q 0 -126 10 -132" stroke={INK} strokeWidth={3} fill="none" />
    {glow > 0 ? Array.from({ length: 8 }, (_, i) => { const a = i * 0.8 + t * 0.05, r = 110 + Math.sin(t * 0.2 + i) * 20; return <path key={i} d={`M ${Math.cos(a) * r} ${-90 + Math.sin(a) * r} l 0 -14 l 0 28 m -14 -14 l 28 0`} stroke={EMBER2} strokeWidth={4} opacity={glow * 0.8} />; }) : null}
  </g>
);
/** An old open book with a woodcut picture of the hut, by candlelight. */
export const Book: React.FC<{ x: number; y: number; s?: number; t: number; page?: number; text?: string }> = ({ x, y, s = 1, t, page = 0, text }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -420 40 L -420 -420 Q -210 -460 0 -420 Q 210 -460 420 -420 L 420 40 Q 210 0 0 40 Q -210 0 -420 40 Z" fill="#3A2416" stroke={INK} strokeWidth={8} />
    <path d="M -400 20 L -400 -400 Q -200 -436 -6 -400 L -6 20 Q -200 -14 -400 20 Z" fill="#D9C9A2" stroke={INK} strokeWidth={4} />
    <path d="M 400 20 L 400 -400 Q 200 -436 6 -400 L 6 20 Q 200 -14 400 20 Z" fill="#D9C9A2" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M 60 ${-330 + i * 36} Q 200 ${-340 + i * 36} 350 ${-330 + i * 36}`} stroke="#8A7A5A" strokeWidth={7} fill="none" opacity={0.7} />)}
    {/* woodcut: hut on legs */}
    <g transform="translate(-200 -110) scale(0.42)" stroke="#2A1E12" strokeWidth={10} fill="none">
      <path d="M -200 -300 L 200 -300 L 200 -40 L -200 -40 Z M -260 -300 L 0 -500 L 260 -300" />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-200} y1={-250 + i * 50} x2={200} y2={-250 + i * 50} />)}
      <path d="M -80 -40 L -120 120 L -40 260 M 80 -40 L 40 120 L 120 260 M -40 260 l -50 20 m 50 -20 l 40 20 M 120 260 l -40 20 m 40 -20 l 50 20" />
    </g>
    {text ? <text x={-200} y={-12} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={46} fill="#2A1E12">{text}</text> : null}
    {page > 0 ? <path d={`M 6 20 L 6 -400 Q ${200 - page * 400} -436 ${400 - page * 800} -400 L ${400 - page * 800} 20 Q ${200 - page * 400} -14 6 20 Z`} fill="#E6D8B4" stroke={INK} strokeWidth={4} /> : null}
  </g>
);
export const Candle: React.FC<{ x: number; y: number; t: number; s?: number; out?: number }> = ({ x, y, t, s = 1, out = 0 }) => {
  const fl = 1 + 0.12 * Math.sin(t * 1.3) * Math.sin(t * 0.47);
  const on = 1 - out;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {on > 0 ? <circle cx={0} cy={-150} r={220} fill={EMBER} opacity={0.35 * on * fl} filter="url(#gsB48)" style={scr} /> : null}
      <rect x={-24} y={-120} width={48} height={120} fill="#E8DCC2" stroke={INK} strokeWidth={5} />
      <path d="M -24 -120 q 10 20 0 40" stroke="#C8BCA2" strokeWidth={6} fill="none" />
      <line x1={0} y1={-120} x2={0} y2={-136} stroke={INK} strokeWidth={4} />
      {on > 0 ? <g transform={`translate(0 -140) scale(${on} ${on * fl})`}><path d="M 0 -60 Q 22 -20 12 0 Q 0 10 -12 0 Q -22 -20 0 -60 Z" fill={EMBER} /><path d="M 0 -36 Q 10 -12 5 -2 Q 0 2 -5 -2 Q -10 -12 0 -36 Z" fill={EMBER2} /></g> : null}
      {out > 0 ? <g opacity={out * (1 - clamp((out - 0.5) * 2))} filter="url(#gsB6)">{[0, 1, 2].map((i) => <path key={i} d={`M ${i * 6} -140 q ${-20 + i * 10} -60 ${10 - i * 4} ${-120 - out * 80}`} stroke="#8A9AA0" strokeWidth={8} fill="none" />)}</g> : null}
    </g>
  );
};
/** A crumbling silhouette: ash particles blowing off a shape, k 0..1. */
export const Ash: React.FC<{ x: number; y: number; k: number; t: number; seed?: string; w?: number; h?: number }> = ({ x, y, k, t, seed = 'a', w = 160, h = 460 }) => (
  <g style={scr}>
    {Array.from({ length: 70 }, (_, i) => {
      const px = x + (random(`${seed}x${i}`) - 0.5) * w, py = y - random(`${seed}y${i}`) * h;
      const d = clamp(k * 1.6 - (py - (y - h)) / h * 0.6) * 340;
      return <rect key={i} x={px + d * (0.6 + random(`${seed}d${i}`)) + Math.sin(t * 0.2 + i) * 6} y={py - d * 0.6} width={6} height={6} fill={i % 4 ? '#6A6A6A' : EMBER} opacity={k > 0 ? clamp(1 - d / 340) * 0.9 : 0} />;
    })}
  </g>
);
