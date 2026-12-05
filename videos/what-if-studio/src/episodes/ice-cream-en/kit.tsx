import React from 'react';
import { random } from 'remotion';
import { FONT } from '../../engine';
import { W, popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { Pirate, Cabin, PiratePose } from '../pirate';
import { Punch } from '../molasses/kit';
import words from './words.json';

// Kit for the 2D "Who invented ice cream?" Short (toilet-en look). Every prop is drawn around its own anchor so the
// physics helpers below can move it. t = shot frames unless a name ends in S (seconds).

export const R = (s: string) => random(s);
export const scr = { mixBlendMode: 'screen' as const };
export const GOLD = '#FFD23F', RED = '#E8443A', PINK = '#F8B8CC', CREAM = '#FFF2D8', MINT = '#B8F0D8', CHOC = '#6A3A22', ICE = '#CFEFFF', BERRY = '#E05A7A';
export const G = 2600; // px/s²

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/** Frames since the n-th (0-based) spoken `word`, from the absolute frame f. */
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};

// ---------------------------------------------------------------- physics (closed form or fixed-step, deterministic)
/** A body dropped (or thrown) at time 0 from height h above the floor: returns its height, bouncing with restitution e. */
export const bounceH = (ts: number, h: number, v0 = 0, e = 0.42) => {
  if (ts <= 0) return h;
  let y = h, v = v0, tt = ts;
  for (let k = 0; k < 8; k++) {
    // time to hit the floor: y + v t - g t²/2 = 0  (v up positive)
    const th = (v + Math.sqrt(v * v + 2 * G * y)) / G;
    if (tt < th) return y + v * tt - 0.5 * G * tt * tt;
    tt -= th; v = e * (G * th - v); y = 0;
    if (v < 60) return 0;
  }
  return 0;
};
/** Projectile with bounces and sliding friction (dx, dy from launch; dy is down-positive, floor at fy below the start). */
export const toss = (ts: number, vx: number, vy: number, fy: number, e = 0.35, mu = 6, spin = 0) => {
  let x = 0, y = 0, sx = vx, sy = vy, a = 0, w = spin; const dt = 1 / 240;
  for (let i = 0; i < Math.round(Math.max(0, ts) / dt); i++) {
    sy += G * dt; x += sx * dt; y += sy * dt; a += w * dt;
    if (y > fy && sy > 0) { y = fy; if (sy > 160) { sy = -e * sy; sx *= 0.6; w *= 0.5; } else sy = 0; }
    if (y >= fy - 0.5 && sy === 0) { sx *= Math.exp(-mu * dt); w *= Math.exp(-mu * dt); }
  }
  return { x, y, a, down: y >= fy - 0.5 };
};
/** Damped spring kick at time t0 (seconds): amplitude, frequency Hz, decay. */
export const kick = (ts: number, t0: number, amp: number, f = 3, d = 5) => (ts > t0 ? amp * Math.exp(-d * (ts - t0)) * Math.sin(2 * Math.PI * f * (ts - t0)) : 0);
/** A stream of drips: each drop swells at (x, y), lets go, falls under gravity to the floor fy and splats. */
export const Drips: React.FC<{ ts: number; x: number; y: number; fy: number; c: string; every?: number; seed: string; r?: number; t0?: number }> = ({ ts, x, y, fy, c, every = 0.9, seed, r = 9, t0 = 0 }) => {
  const out: React.ReactNode[] = [];
  for (let k = 0; k < 6; k++) {
    const born = t0 + k * every + R(`${seed}${k}`) * 0.25; const a = ts - born; if (a < 0) continue;
    const swell = 0.55, fall = Math.sqrt((2 * (fy - y)) / G);
    if (a < swell) { const s = a / swell; out.push(<path key={k} d={`M ${x - r * 0.6} ${y} Q ${x} ${y + r * 2.6 * s} ${x + r * 0.6} ${y} Z`} fill={c} />); continue; }
    const b = a - swell;
    if (b < fall) { const yy = y + r + 0.5 * G * b * b; out.push(<ellipse key={k} cx={x} cy={yy} rx={r * 0.8} ry={r * (1 + Math.min(0.6, b * 2))} fill={c} />); continue; }
    const s = b - fall; if (s > 1.4) { out.push(<ellipse key={k} cx={x} cy={fy + 2} rx={r * 2.4} ry={r * 0.5} fill={c} opacity={0.8} />); continue; }
    out.push(<g key={k}><ellipse cx={x} cy={fy + 2} rx={r * (1 + 1.4 * easeOut(clamp(s / 0.2)))} ry={r * 0.5} fill={c} opacity={0.85} />
      {[-1, 1].map((d) => { const p = toss(s, d * (120 + R(`${seed}s${k}${d}`) * 120), -260, 0, 0); return p.down && s > 0.05 ? null : <circle key={d} cx={x + p.x} cy={fy + p.y} r={r * 0.32} fill={c} />; })}</g>);
  }
  return <g>{out}</g>;
};

// ---------------------------------------------------------------- backgrounds and type
export const Bg: React.FC<{ id: string; a: string; b: string }> = ({ id, a, b }) => (
  <g><defs><linearGradient id={`bg${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-300} y={-300} width={W + 600} height={2600} fill={`url(#bg${id})`} /></g>
);
export const Floor: React.FC<{ y: number; c: string; line?: string }> = ({ y, c, line }) => <g><rect x={-300} y={y} width={W + 600} height={1500} fill={c} />{line ? <rect x={-300} y={y} width={W + 600} height={8} fill={line} /> : null}</g>;
export const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.35 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#gsB48)" style={scr} />;
export const Txt: React.FC<{ x?: number; y: number; s: number; c?: string; rot?: number; children: React.ReactNode }> = ({ x = 540, y, s, c = '#FFF8EA', rot = 0, children }) => (
  <text x={x} y={y} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.14} paintOrder="stroke" strokeLinejoin="round">{children}</text>
);
export const Tag: React.FC<{ t: number; x: number; y: number; text: string; c?: string; s?: number; rot?: number }> = ({ t, x, y, text, c = GOLD, s = 44, rot = -3 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6)}) rotate(${rot})`}>
    <rect x={-text.length * s * 0.34 - 24} y={-s * 0.85} width={text.length * s * 0.68 + 48} height={s * 1.3} rx={10} fill={c} stroke={INK} strokeWidth={6} />
    <text y={s * 0.12} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={INK}>{text}</text>
  </g>
);
export const BigX: React.FC<{ t: number; x: number; y: number; r?: number }> = ({ t, x, y, r = 200 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 5)})`} stroke={RED} strokeWidth={r * 0.2} strokeLinecap="round"><path d={`M ${-r} ${-r} L ${r} ${r} M ${r} ${-r} L ${-r} ${r}`} /></g>
);
export const Stars: React.FC<{ t: number; n?: number; y1?: number; seed?: string }> = ({ t, n = 40, y1 = 800, seed = 'st' }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={R(`${seed}x${i}`) * W} cy={R(`${seed}y${i}`) * y1} r={1.5 + R(`${seed}r${i}`) * 2.5} fill="#FFF" opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 0.08 + i))} />)}</g>
);
export const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => <g><Glow x={x} y={y} r={r * 3} c="#E8F0FF" o={0.25} /><circle cx={x} cy={y} r={r} fill="#F2EEDC" /><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#DCD6C0" /><circle cx={x + r * 0.35} cy={y + r * 0.25} r={r * 0.12} fill="#DCD6C0" /></g>;
export const Sun: React.FC<{ x: number; y: number; r?: number; t: number; c?: string }> = ({ x, y, r = 110, t, c = '#FFE27A' }) => (
  <g>
    <Glow x={x} y={y} r={r * 4} c="#FFC040" o={0.4} />
    {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + t * 0.004; return <path key={i} d={`M ${x + Math.cos(a) * r * 1.25} ${y + Math.sin(a) * r * 1.25} L ${x + Math.cos(a + 0.08) * r * (1.7 + 0.15 * Math.sin(t * 0.2 + i))} ${y + Math.sin(a + 0.08) * r * (1.7 + 0.15 * Math.sin(t * 0.2 + i))} L ${x + Math.cos(a + 0.16) * r * 1.25} ${y + Math.sin(a + 0.16) * r * 1.25} Z`} fill={c} opacity={0.75} />; })}
    <circle cx={x} cy={y} r={r} fill={c} stroke="#FFB020" strokeWidth={8} />
  </g>
);
/** Heat shimmer: wavy transparent lines rising. */
export const Heat: React.FC<{ t: number; y: number; n?: number }> = ({ t, y, n = 7 }) => (
  <g opacity={0.35}>{Array.from({ length: n }, (_, i) => { const k = ((t * 1.4 + i * 37) % 120) / 120; const x = 80 + i * 150;
    return <path key={i} d={`M ${x} ${y - k * 300} q 20 -30 0 -60 t 0 -60`} stroke="#FFF4D0" strokeWidth={5} fill="none" opacity={Math.sin(k * Math.PI)} />; })}</g>
);
export const Speech: React.FC<{ t: number; x: number; y: number; text: string; s?: number; flip?: boolean }> = ({ t, x, y, text, s = 40, flip }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 5)})`}>
    <rect x={-text.length * s * 0.33 - 24} y={-s * 0.9} width={text.length * s * 0.66 + 48} height={s * 1.5} rx={s * 0.6} fill="#FFF8EA" stroke={INK} strokeWidth={5} />
    <path d={`M ${flip ? 20 : -20} ${s * 0.56} L ${flip ? 40 : -40} ${s * 1.3} L ${flip ? -10 : 10} ${s * 0.56} Z`} fill="#FFF8EA" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-text.length * s * 0.33 - 20} y={s * 0.3} width={text.length * s * 0.66 + 40} height={s * 0.3} fill="#FFF8EA" />
    <text y={s * 0.15} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={INK}>{text}</text>
  </g>
);

// ---------------------------------------------------------------- ice cream
/** A scoop: a soft lumpy ball with a rim of melt, highlight and sprinkles. */
export const Scoop: React.FC<{ x: number; y: number; r: number; c: string; seed?: string; sprinkles?: boolean; melt?: number }> = ({ x, y, r, c, seed = 'sc', sprinkles, melt = 0 }) => {
  const lumps = Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i / 8) * Math.PI; return `${x + Math.cos(a) * r * (1 + 0.06 * R(`${seed}l${i}`))},${y + Math.sin(a) * r * (1 + 0.08 * R(`${seed}m${i}`))}`; }).join(' L ');
  return (
    <g>
      <path d={`M ${lumps} L ${x + r * 1.08} ${y + r * 0.2} Q ${x + r * 0.8} ${y + r * 0.5} ${x + r * 0.55} ${y + r * 0.32} Q ${x + r * 0.35} ${y + r * (0.6 + melt)} ${x + r * 0.1} ${y + r * 0.35} Q ${x - r * 0.25} ${y + r * (0.5 + melt * 0.6)} ${x - r * 0.5} ${y + r * 0.3} Q ${x - r * 0.85} ${y + r * 0.5} ${x - r * 1.08} ${y + r * 0.2} Z`} fill={c} stroke={INK} strokeWidth={Math.max(3, r * 0.07)} strokeLinejoin="round" />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.45} rx={r * 0.28} ry={r * 0.16} fill="#FFF" opacity={0.6} transform={`rotate(-25 ${x - r * 0.35} ${y - r * 0.45})`} />
      <path d={`M ${x - r * 0.9} ${y + r * 0.1} Q ${x} ${y + r * 0.35} ${x + r * 0.9} ${y + r * 0.1}`} stroke="#000" strokeOpacity={0.15} strokeWidth={r * 0.12} fill="none" />
      {sprinkles ? Array.from({ length: 12 }, (_, i) => { const a = Math.PI * (1.08 + R(`${seed}a${i}`) * 0.84), d = r * (0.3 + R(`${seed}d${i}`) * 0.55);
        return <rect key={i} x={x + Math.cos(a) * d - 6} y={y + Math.sin(a) * d - 2} width={12} height={4} rx={2} fill={['#FF5A8A', '#5AC8FF', '#FFE04A', '#7AE87A'][i % 4]} transform={`rotate(${R(`${seed}r${i}`) * 180} ${x + Math.cos(a) * d} ${y + Math.sin(a) * d})`} />; }) : null}
    </g>
  );
};
/** A waffle cone, point down, top at (x, y). */
export const Cone: React.FC<{ x: number; y: number; w: number; h: number; rot?: number }> = ({ x, y, w, h, rot = 0 }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <defs><clipPath id={`cone${x | 0}${y | 0}`}><path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x} ${y + h} Z`} /></clipPath></defs>
    <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x} ${y + h} Z`} fill="#D89A4A" stroke={INK} strokeWidth={Math.max(3, w * 0.05)} strokeLinejoin="round" />
    <g clipPath={`url(#cone${x | 0}${y | 0})`} stroke="#9A6224" strokeWidth={Math.max(2, w * 0.035)}>
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={x - w + i * w * 0.28} y1={y} x2={x - w + i * w * 0.28 + h * 0.7} y2={y + h} />)}
      {Array.from({ length: 9 }, (_, i) => <line key={`b${i}`} x1={x + w - i * w * 0.28} y1={y} x2={x + w - i * w * 0.28 - h * 0.7} y2={y + h} />)}
    </g>
    <rect x={x - w / 2 - 4} y={y - 4} width={w + 8} height={Math.max(8, w * 0.12)} rx={4} fill="#E8AE5A" stroke={INK} strokeWidth={Math.max(3, w * 0.04)} />
  </g>
);
/** Ice cream cone with up to three scoops. */
export const IceCone: React.FC<{ x: number; y: number; s?: number; scoops?: string[]; rot?: number; melt?: number; seed?: string }> = ({ x, y, s = 1, scoops = [PINK, CREAM], rot = 0, melt = 0, seed = 'ic' }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <Cone x={x} y={y} w={110 * s} h={190 * s} />
    {scoops.map((c, i) => <Scoop key={i} x={x + (i % 2 ? 6 : -4) * s} y={y - 18 * s - i * 62 * s} r={62 * s - i * 6 * s} c={c} seed={`${seed}${i}`} sprinkles={i === scoops.length - 1} melt={i === 0 ? melt : 0} />)}
  </g>
);
/** A bowl with a mound of ice, side view. */
export const Bowl: React.FC<{ x: number; y: number; s?: number; c?: string; mound?: string[]; noodles?: boolean; fruit?: boolean; spoon?: boolean; t?: number; fill?: number }> = ({ x, y, s = 1, c = '#3A7AC8', mound = [CREAM], noodles, fruit, spoon, t = 0, fill = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={86} rx={150} ry={18} fill="#000" opacity={0.3} filter="url(#gsB6)" />
    {fill > 0 ? <g>{mound.map((m, i) => <Scoop key={i} x={(i - (mound.length - 1) / 2) * 70} y={-14 - (mound.length > 1 && i === 1 ? 20 : 0)} r={72 * Math.min(1, fill)} c={m} seed={`bw${i}`} />)}</g> : null}
    {noodles && fill > 0 ? Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-80 + i * 20} ${-30 - (i % 3) * 12} q 12 ${-20 - (i % 2) * 10} 24 0 t 24 0`} stroke="#FFF8E8" strokeWidth={6} fill="none" strokeLinecap="round" />) : null}
    {fruit && fill > 0 ? <g>{[[-60, -70], [10, -84], [64, -60]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={13} fill={i === 1 ? '#C8203A' : '#E04A5A'} stroke={INK} strokeWidth={3} /><circle cx={a - 4} cy={b - 4} r={3} fill="#FFF" opacity={0.7} /></g>)}
      {[-30, 40].map((a, i) => <path key={i} d={`M ${a} -40 q 10 -18 22 -4 q -10 14 -22 4`} fill="#F4A0B8" stroke={INK} strokeWidth={2} />)}</g> : null}
    <path d="M -140 0 L 140 0 Q 128 82 0 86 Q -128 82 -140 0 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -112 22 Q 0 34 112 22" stroke="#FFF" strokeWidth={5} fill="none" opacity={0.5} />
    {[-80, -40, 0, 40, 80].map((a) => <circle key={a} cx={a} cy={46} r={8} fill="#FFF" opacity={0.6} />)}
    <ellipse cx={0} cy={0} rx={140} ry={14} fill="#000" opacity={0.15} />
    {spoon ? <g transform={`rotate(${-30 + Math.sin(t * 0.1) * 3})`}><rect x={60} y={-170} width={12} height={150} rx={6} fill="#D8D8E0" stroke={INK} strokeWidth={3} /><ellipse cx={66} cy={-20} rx={22} ry={14} fill="#D8D8E0" stroke={INK} strokeWidth={3} /></g> : null}
  </g>
);
/** A block of clear ice with frosty edges, cracks and a highlight; `crack` 0..1 grows the fracture lines. */
export const IceBlock: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; crack?: number; seed?: string }> = ({ x, y, w, h, rot = 0, crack = 0.3, seed = 'ib' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={ICE} opacity={0.92} stroke="#7AB8D8" strokeWidth={5} />
    <path d={`M ${-w / 2} ${-h / 2 + 10} L ${-w / 2 + 14} ${-h / 2} L ${w / 2 - 10} ${-h / 2} L ${w / 2} ${-h / 2 + 12}`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.8} />
    <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w * 0.12} height={h * 0.6} rx={6} fill="#FFF" opacity={0.55} />
    {Array.from({ length: 3 }, (_, i) => { const sx = (R(`${seed}c${i}`) - 0.5) * w * 0.6, sy = -h / 2 + 4; const k = clamp(crack * 3 - i);
      return k > 0 ? <path key={i} d={`M ${sx} ${sy} l ${10 * k} ${h * 0.25 * k} l ${-14 * k} ${h * 0.2 * k} l ${12 * k} ${h * 0.25 * k}`} stroke="#FFF" strokeWidth={3} fill="none" opacity={0.85} /> : null; })}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
  </g>
);
/** Yakhchal: a stepped mud cone with a vent at the top, a shade wall beside it. `night` turns it blue. */
export const Yakhchal: React.FC<{ x: number; base: number; s?: number; night?: boolean; seed?: string }> = ({ x, base, s = 1, night, seed = 'yk' }) => {
  const c1 = night ? '#4A4A6A' : '#C8925A', c2 = night ? '#34344E' : '#A8743E', ln = night ? '#2A2A40' : '#8A5A2E';
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={300} ry={30} fill="#000" opacity={0.3} filter="url(#gsB12)" />
      <path d="M -260 0 Q -200 -120 -70 -400 Q -30 -470 0 -476 Q 30 -470 70 -400 Q 200 -120 260 0 Z" fill={c1} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M 0 -476 Q 30 -470 70 -400 Q 200 -120 260 0 L 60 0 Q 50 -260 0 -476 Z" fill={c2} />
      {Array.from({ length: 8 }, (_, i) => { const yy = -40 - i * 52, hw = 250 - i * 27; return <path key={i} d={`M ${-hw} ${yy} Q 0 ${yy + 14} ${hw} ${yy}`} stroke={ln} strokeWidth={5} fill="none" />; })}
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(R(`${seed}x${i}`) - 0.5) * 380 * (1 - R(`${seed}y${i}`) * 0.8)} cy={-R(`${seed}y${i}`) * 420} r={3 + R(`${seed}r${i}`) * 4} fill={ln} opacity={0.7} />)}
      <rect x={-22} y={-500} width={44} height={30} rx={8} fill={c2} stroke={INK} strokeWidth={6} />
      <path d="M -60 0 L -60 -110 Q 0 -160 60 -110 L 60 0 Z" fill="#1A0E08" stroke={INK} strokeWidth={6} />
    </g>
  );
};
/** Rolling dunes in two layers. */
export const Dunes: React.FC<{ y: number; night?: boolean }> = ({ y, night }) => (
  <g>
    <path d={`M -300 ${y} Q 120 ${y - 140} 420 ${y - 40} Q 760 ${y - 170} 1400 ${y - 30} L 1400 2000 L -300 2000 Z`} fill={night ? '#3A3456' : '#E8B068'} />
    <path d={`M -300 ${y + 90} Q 260 ${y - 10} 640 ${y + 70} Q 940 ${y + 10} 1400 ${y + 100} L 1400 2000 L -300 2000 Z`} fill={night ? '#2C2844' : '#D89A50'} />
    <path d={`M -300 ${y + 90} Q 260 ${y - 10} 640 ${y + 70}`} stroke={night ? '#4A4468' : '#F4C888'} strokeWidth={6} fill="none" />
  </g>
);
export const Palm: React.FC<{ x: number; base: number; s?: number; t: number; c?: string }> = ({ x, base, s = 1, t, c = '#2A4A22' }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <path d="M -10 0 Q -30 -200 10 -380 L 26 -378 Q -8 -200 14 0 Z" fill="#6A4A2A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => { const a = -170 + i * 28 + Math.sin(t * 0.06 + i) * 4; return <path key={i} d="M 0 0 Q 80 -40 170 20 Q 90 -12 0 8 Z" fill={c} stroke={INK} strokeWidth={4} transform={`translate(18 -378) rotate(${a + 180})`} />; })}
  </g>
);
/** A snowy mountain range. */
export const Peaks: React.FC<{ y: number; c?: string; snow?: string; dusk?: boolean }> = ({ y, c = '#5A6A8A', snow = '#F4F8FF', dusk }) => (
  <g>
    <path d={`M -300 ${y} L 100 ${y - 520} L 300 ${y - 300} L 560 ${y - 720} L 860 ${y - 340} L 1040 ${y - 480} L 1400 ${y} Z`} fill={dusk ? '#4A3A5A' : c} />
    <path d={`M 560 ${y - 720} L 640 ${y - 600} L 600 ${y - 610} L 560 ${y - 560} L 520 ${y - 615} L 480 ${y - 600} Z M 100 ${y - 520} L 160 ${y - 430} L 120 ${y - 440} L 100 ${y - 410} L 70 ${y - 440} L 40 ${y - 430} Z M 1040 ${y - 480} L 1090 ${y - 400} L 1040 ${y - 410} L 1000 ${y - 400} Z`} fill={snow} />
    <path d={`M 560 ${y - 720} L 860 ${y - 340} L 1040 ${y - 480} L 1400 ${y} L 700 ${y} Z`} fill="#000" opacity={0.15} />
  </g>
);
/** Falling snow or ice crystals. */
export const Snow: React.FC<{ t: number; n?: number; seed?: string; c?: string; speed?: number }> = ({ t, n = 50, seed = 'sn', c = '#FFF', speed = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const y = ((R(`${seed}y${i}`) * 2000 + t * (3 + R(`${seed}v${i}`) * 4) * speed) % 2000) - 100; const x = R(`${seed}x${i}`) * W + Math.sin(t * 0.05 + i) * 30;
    return <circle key={i} cx={x} cy={y} r={2 + R(`${seed}r${i}`) * 5} fill={c} opacity={0.8} />; })}</g>
);
/** Frost creeping across a surface: crystals grow with k. */
export const Frost: React.FC<{ x: number; y: number; k: number; seed?: string; r?: number }> = ({ x, y, k, seed = 'fr', r = 200 }) => (
  <g stroke="#E8F8FF" strokeWidth={4} strokeLinecap="round" opacity={0.85}>
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + R(`${seed}${i}`), L = r * k * (0.6 + R(`${seed}l${i}`) * 0.5);
      const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L;
      return <g key={i}><line x1={x} y1={y} x2={ex} y2={ey} />{[0.4, 0.7].map((p) => <g key={p}><line x1={x + Math.cos(a) * L * p} y1={y + Math.sin(a) * L * p} x2={x + Math.cos(a) * L * p + Math.cos(a + 0.7) * L * 0.2} y2={y + Math.sin(a) * L * p + Math.sin(a + 0.7) * L * 0.2} /><line x1={x + Math.cos(a) * L * p} y1={y + Math.sin(a) * L * p} x2={x + Math.cos(a) * L * p + Math.cos(a - 0.7) * L * 0.2} y2={y + Math.sin(a) * L * p + Math.sin(a - 0.7) * L * 0.2} /></g>)}</g>; })}
  </g>
);
export const Basket: React.FC<{ x: number; y: number; s?: number; snow?: boolean }> = ({ x, y, s = 1, snow = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {snow ? <path d="M -46 -6 Q -40 -40 -10 -36 Q 0 -56 22 -40 Q 46 -44 46 -6 Z" fill="#F4F8FF" stroke={INK} strokeWidth={4} /> : null}
    <path d="M -50 -8 L 50 -8 L 40 50 L -40 50 Z" fill="#B88A4A" stroke={INK} strokeWidth={5} />
    {[-28, -8, 12, 32].map((a) => <line key={a} x1={a} y1={-6} x2={a * 0.8} y2={48} stroke="#7A5A2A" strokeWidth={3} />)}
    {[10, 28].map((b) => <line key={b} x1={-46} y1={b} x2={46} y2={b} stroke="#7A5A2A" strokeWidth={3} />)}
  </g>
);
/** Honey pot with a dipper; honey drips run down. */
export const Honey: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 -90 Q -80 -40 -64 10 Q -50 40 0 40 Q 50 40 64 10 Q 80 -40 60 -90 Z" fill="#C8843A" stroke={INK} strokeWidth={6} />
    <path d="M -60 -90 Q 0 -70 60 -90 L 56 -70 Q 30 -60 20 -50 Q 14 -30 8 -50 Q -10 -60 -30 -56 Q -36 -40 -40 -58 Q -52 -66 -58 -70 Z" fill="#FFB020" stroke={INK} strokeWidth={4} />
    <rect x={-70} y={-104} width={140} height={20} rx={8} fill="#A8642A" stroke={INK} strokeWidth={5} />
    <rect x={-40} y={-30} width={80} height={36} rx={4} fill="#F0E0C0" stroke={INK} strokeWidth={3} />
    <ellipse cx={-34} cy={-50} rx={8} ry={22} fill="#FFF" opacity={0.3} />
  </g>
);
/** Roman column. */
export const Column: React.FC<{ x: number; base: number; h: number; c?: string }> = ({ x, base, h, c = '#E8DCC8' }) => (
  <g>
    <rect x={x - 40} y={base - h} width={80} height={h} fill={c} stroke={INK} strokeWidth={5} />
    {[-24, -8, 8, 24].map((d) => <line key={d} x1={x + d} y1={base - h + 30} x2={x + d} y2={base - 20} stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}
    <rect x={x - 56} y={base - h - 26} width={112} height={30} rx={4} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={x - 52} y={base - 22} width={104} height={22} fill={c} stroke={INK} strokeWidth={5} />
  </g>
);
/** Paper lantern, swinging gently on its string. */
export const Lantern: React.FC<{ x: number; y: number; t: number; c?: string; s?: number }> = ({ x, y, t, c = '#E8443A', s = 1 }) => {
  const a = Math.sin(t * 0.07 + x) * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <line x1={0} y1={-200} x2={0} y2={-46} stroke={INK} strokeWidth={3} />
      <Glow x={0} y={0} r={110} c="#FFB060" o={0.45} />
      <ellipse cx={0} cy={0} rx={44} ry={52} fill={c} stroke={INK} strokeWidth={5} />
      {[-26, 0, 26].map((d) => <path key={d} d={`M ${d * 0.3} -50 Q ${d * 1.6} 0 ${d * 0.3} 50`} stroke="#7A1A14" strokeWidth={3} fill="none" />)}
      <rect x={-22} y={-58} width={44} height={10} fill="#3A2A1A" /><rect x={-22} y={48} width={44} height={10} fill="#3A2A1A" />
      <line x1={0} y1={58} x2={0} y2={92} stroke="#FFD23F" strokeWidth={4} />
    </g>
  );
};
/** Sailing ship, side view, bobbing. */
export const Ship: React.FC<{ x: number; y: number; s?: number; t: number; flag?: string }> = ({ x, y, s = 1, t, flag = RED }) => {
  const bob = Math.sin(t * 0.08) * 8, roll = Math.sin(t * 0.06) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${roll}) scale(${s})`}>
      <path d="M -260 -40 L 260 -40 L 210 50 L -210 50 Z" fill="#6A3A1E" stroke={INK} strokeWidth={8} />
      <path d="M -260 -40 L -300 -90 L -220 -40 Z M 260 -40 L 290 -100 L 220 -40 Z" fill="#6A3A1E" stroke={INK} strokeWidth={6} />
      {[-150, -60, 30, 120].map((a) => <circle key={a} cx={a} cy={0} r={12} fill="#2A1A0E" stroke="#C8A050" strokeWidth={3} />)}
      <rect x={-260} y={-48} width={520} height={12} fill="#C8A050" />
      {[-90, 70].map((m, i) => <g key={m}><rect x={m - 8} y={-420 + i * 60} width={16} height={380 - i * 60} fill="#4A2A14" />
        <path d={`M ${m - 110} ${-380 + i * 60} Q ${m + (10 + Math.sin(t * 0.1) * 8)} ${-300 + i * 60} ${m - 110} ${-150 + i * 40} L ${m + 110} ${-150 + i * 40} Q ${m + (130 + Math.sin(t * 0.1) * 8)} ${-300 + i * 60} ${m + 110} ${-380 + i * 60} Z`} fill="#F4E8D0" stroke={INK} strokeWidth={5} /></g>)}
      <path d={`M -90 -420 L -30 ${-404 + Math.sin(t * 0.3) * 6} L -90 -390 Z`} fill={flag} stroke={INK} strokeWidth={3} />
    </g>
  );
};
export const Sea: React.FC<{ y: number; t: number; c?: string; c2?: string }> = ({ y, t, c = '#2A5A8A', c2 = '#1A3A5A' }) => (
  <g>
    <rect x={-300} y={y} width={W + 600} height={1500} fill={c} />
    {Array.from({ length: 7 }, (_, r) => <path key={r} d={Array.from({ length: 14 }, (_, i) => `${i ? 'L' : 'M'} ${-300 + i * 130 + ((t * (2 + r)) % 130)} ${y + 30 + r * 60 + Math.sin(i + t * 0.08 + r) * 8}`).join(' ')} stroke={r % 2 ? '#FFF' : c2} strokeOpacity={r % 2 ? 0.25 : 0.6} strokeWidth={5} fill="none" />)}
  </g>
);
/** Aged parchment card. */
export const Parchment: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="#000" opacity={0.35} filter="url(#gsB12)" />
    <path d={`M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2 + 6} L ${w / 2 - 6} ${h / 2} L ${-w / 2 + 4} ${h / 2 - 4} Z`} fill="#EAD8A8" stroke="#7A5A2A" strokeWidth={5} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#gsWater)" opacity={0.15} />
    {children}
  </g>
);
export const Stamp: React.FC<{ t: number; x: number; y: number; text: string; c?: string; rot?: number; s?: number }> = ({ t, x, y, text, c = RED, rot = -12, s = 1 }) => {
  if (t < 0) return null;
  const k = t < 4 ? 2.2 - 1.2 * (t / 4) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s})`} opacity={t < 4 ? t / 4 : 1}>
      <rect x={-text.length * 34 - 30} y={-62} width={text.length * 68 + 60} height={110} rx={14} fill="none" stroke={c} strokeWidth={12} />
      <text y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={88} fill={c}>{text}</text>
    </g>
  );
};
/** Salt sack. */
export const SaltSack: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M -80 -120 Q -100 -40 -84 40 Q -40 60 0 60 Q 40 60 84 40 Q 100 -40 80 -120 Q 40 -100 0 -110 Q -40 -100 -80 -120 Z" fill="#E8DCC0" stroke={INK} strokeWidth={6} />
    <path d="M -80 -120 Q -60 -150 -40 -128 Q -20 -150 0 -126 Q 20 -150 40 -128 Q 60 -150 80 -120" fill="#F8F8FF" stroke={INK} strokeWidth={4} />
    <text y={0} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={INK}>SALT</text>
    <path d="M -60 30 Q 0 44 60 30" stroke="#B8A880" strokeWidth={4} fill="none" />
  </g>
);
/** Thermometer with a coloured column; v in °C from -30 to +30. */
export const Thermo: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => {
  const h = 360, k = clamp((v + 30) / 60), col = v < -10 ? '#5AB8FF' : v < 5 ? '#8AD8FF' : RED;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-40} y={-h - 30} width={80} height={h + 60} rx={40} fill="#F4F8FF" stroke={INK} strokeWidth={7} />
      <rect x={-12} y={-h} width={24} height={h} rx={12} fill="#DDE" />
      <rect x={-12} y={-h * k} width={24} height={h * k} rx={12} fill={col} />
      <circle cx={0} cy={22} r={36} fill={col} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={18} y1={-h + i * (h / 6)} x2={34} y2={-h + i * (h / 6)} stroke={INK} strokeWidth={4} />)}
      <text x={56} y={-h * (30 / 60) + 12} fontFamily={FONT.title} fontWeight={800} fontSize={34} fill="#FFF" stroke={INK} strokeWidth={5} paintOrder="stroke">0°</text>
    </g>
  );
};
/** The hand-crank freezer: a wooden bucket with hoops, a metal can inside, the crank on top turning by `turn` (rad). */
export const Freezer: React.FC<{ x: number; base: number; s?: number; turn: number; open?: number }> = ({ x, base, s = 1, turn, open = 0 }) => {
  const cx = Math.cos(turn) * 70, cy = Math.sin(turn) * 22;
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={150} ry={22} fill="#000" opacity={0.35} filter="url(#gsB6)" />
      <path d="M -120 -260 L 120 -260 L 100 0 L -100 0 Z" fill="#9A6234" stroke={INK} strokeWidth={7} />
      {[-70, -24, 24, 70].map((a) => <line key={a} x1={a * 1.15} y1={-256} x2={a} y2={-4} stroke="#6A3E1E" strokeWidth={4} />)}
      {[-220, -60].map((b) => <rect key={b} x={-122 + (b + 260) * 0.08} y={b} width={244 - (b + 260) * 0.16} height={18} fill="#5A5A64" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-104 + i * 26} -262 l 10 -16 l 12 14 Z`} fill={ICE} stroke="#7AB8D8" strokeWidth={2} />)}
      <rect x={-64} y={-300} width={128} height={44} rx={6} fill="#C8C8D4" stroke={INK} strokeWidth={6} />
      <g transform={`translate(0 ${-300 - open * 120}) rotate(${open * -40})`}>
        <rect x={-130} y={-56} width={260} height={30} rx={8} fill="#7A7A88" stroke={INK} strokeWidth={6} />
        <rect x={-10} y={-90} width={20} height={40} fill="#5A5A64" stroke={INK} strokeWidth={4} />
        <line x1={0} y1={-80} x2={cx} y2={-80 + cy} stroke="#5A5A64" strokeWidth={14} strokeLinecap="round" />
        <rect x={cx - 9} y={-80 + cy - 60} width={18} height={60} rx={8} fill="#8A5A30" stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};
export const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 L -56 -50 L -26 -24 L 0 -64 L 26 -24 L 56 -50 L 50 0 Z" fill={GOLD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-30, 0, 30].map((a) => <circle key={a} cx={a} cy={-10} r={7} fill={a ? '#E8443A' : '#4A9AFF'} />)}
  </g>
);
export const Coin: React.FC<{ x: number; y: number; r?: number; a?: number }> = ({ x, y, r = 30, a = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${Math.max(0.2, Math.abs(Math.cos((a * Math.PI) / 360)))} 1)`}>
    <circle r={r} fill="#E8B030" stroke={INK} strokeWidth={4} /><circle r={r * 0.72} fill="none" stroke="#B88010" strokeWidth={3} />
    <text y={r * 0.32} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={r} fill="#8A5A08">$</text>
  </g>
);
export const Candle: React.FC<{ x: number; base: number; t: number; s?: number; h?: number }> = ({ x, base, t, s = 1, h = 120 }) => {
  const tip = 3 * Math.sin(t * 0.37) + 2 * Math.sin(t * 0.9), fl = 1 + 0.1 * Math.sin(t * 0.55) * Math.sin(t * 0.23);
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <Glow x={0} y={-h - 30} r={150} c="#FFB050" o={0.4} />
      <rect x={-16} y={-h} width={32} height={h} rx={4} fill="#F4ECD8" stroke={INK} strokeWidth={4} />
      <path d={`M 16 ${-h + 6} q 6 14 2 30 q -6 -8 -2 -30`} fill="#FFF8E8" />
      <rect x={-2} y={-h - 12} width={4} height={14} fill="#2A2018" />
      <path d={`M -10 ${-h - 10} Q -12 ${-h - 30} ${tip} ${-h - 56 * fl} Q 12 ${-h - 30} 10 ${-h - 10} Q 0 ${-h - 2} -10 ${-h - 10} Z`} fill="#FFC860" />
      <path d={`M -5 ${-h - 10} Q -5 ${-h - 24} ${tip * 0.6} ${-h - 38 * fl} Q 5 ${-h - 24} 5 ${-h - 10} Z`} fill="#FFF6D8" />
    </g>
  );
};
/** Waffle: a flat round waffle that rolls into a cone as k goes 0 → 1. */
export const Waffle: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => {
  if (k < 0.5) { const sq = 1 - k * 1.2;
    return <g transform={`translate(${x} ${y}) scale(${s * sq} ${s})`}>
      <circle r={120} fill="#D89A4A" stroke={INK} strokeWidth={7} />
      <g stroke="#9A6224" strokeWidth={5}>{Array.from({ length: 7 }, (_, i) => <g key={i}><line x1={-110 + i * 36} y1={-100} x2={-110 + i * 36} y2={100} /><line x1={-100} y1={-110 + i * 36} x2={100} y2={-110 + i * 36} /></g>)}</g>
      <circle r={120} fill="none" stroke={INK} strokeWidth={7} />
    </g>; }
  const c = (k - 0.5) * 2;
  return <g transform={`translate(${x} ${y}) rotate(${(1 - c) * 60}) scale(${s})`}><Cone x={0} y={-100} w={lerp(220, 120, c)} h={lerp(120, 220, c)} /></g>;
};
/** Ferris wheel turning. */
export const Wheel: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => {
  const a = t * 0.006;
  return (
    <g>
      <path d={`M ${x} ${y} L ${x - r * 0.6} ${y + r * 1.25} M ${x} ${y} L ${x + r * 0.6} ${y + r * 1.25}`} stroke="#3A2A44" strokeWidth={14} />
      <circle cx={x} cy={y} r={r} fill="none" stroke="#FFF4D8" strokeWidth={8} />
      {Array.from({ length: 12 }, (_, i) => { const b = a + (i / 12) * Math.PI * 2, px = x + Math.cos(b) * r, py = y + Math.sin(b) * r;
        return <g key={i}><line x1={x} y1={y} x2={px} y2={py} stroke="#FFF4D8" strokeWidth={3} opacity={0.8} /><circle cx={px} cy={py} r={8} fill="#FFE89A" /><rect x={px - 22} y={py + 6} width={44} height={30} rx={6} fill={['#E8443A', '#4AA8FF', '#FFD23F'][i % 3]} stroke={INK} strokeWidth={3} /></g>; })}
      <circle cx={x} cy={y} r={20} fill={GOLD} stroke={INK} strokeWidth={5} />
    </g>
  );
};
/** A firework launched at ts0 (seconds): a trail, a burst whose sparks fall under gravity and fade. */
export const Firework: React.FC<{ ts: number; ts0: number; x: number; y: number; c: string; seed: string }> = ({ ts, ts0, x, y, c, seed }) => {
  const a = ts - ts0; if (a < 0 || a > 2.6) return null;
  if (a < 0.5) { const yy = lerp(y + 500, y, easeOut(a / 0.5)); return <g><line x1={x} y1={yy} x2={x} y2={yy + 60} stroke="#FFF4D0" strokeWidth={5} opacity={0.8} /><circle cx={x} cy={yy} r={6} fill="#FFF" /></g>; }
  const b = a - 0.5;
  return <g opacity={clamp(1 - b / 2.1)} style={scr}>
    <Glow x={x} y={y} r={160} c={c} o={0.4 * clamp(1 - b * 2)} />
    {Array.from({ length: 22 }, (_, i) => { const ang = (i / 22) * Math.PI * 2, v = 380 + R(`${seed}${i}`) * 120; const px = x + Math.cos(ang) * v * b * Math.exp(-b * 0.9), py = y + Math.sin(ang) * v * b * Math.exp(-b * 0.9) + 0.5 * 420 * b * b;
      return <circle key={i} cx={px} cy={py} r={5} fill={i % 2 ? c : '#FFF'} />; })}
  </g>;
};
/** A bathroom-style scale with a dial; `kg` sets the needle (springs with `wob`). */
export const Scale: React.FC<{ x: number; base: number; lb: number; wob?: number }> = ({ x, base, lb, wob = 0 }) => (
  <g transform={`translate(${x} ${base})`}>
    <rect x={-190} y={-70} width={380} height={70} rx={18} fill="#E8E8F0" stroke={INK} strokeWidth={7} />
    <rect x={-170} y={-84 + wob * 10} width={340} height={20} rx={8} fill="#C8C8D4" stroke={INK} strokeWidth={5} />
    <g transform="translate(0 -36)">
      <circle r={30} fill="#FFF" stroke={INK} strokeWidth={4} />
      <line x1={0} y1={0} x2={Math.sin((lb / 30) * 2.6 - 1.3 + wob * 0.4) * 24} y2={-Math.cos((lb / 30) * 2.6 - 1.3 + wob * 0.4) * 24} stroke={RED} strokeWidth={4} strokeLinecap="round" />
    </g>
  </g>
);

// ---------------------------------------------------------------- the host (pirate) in his cabin, as in toilet-en
export const Host: React.FC<{ t: number; pose: PiratePose; id: string; v?: number; lines?: string[]; c?: string; kicker?: string; prop?: React.ReactNode }> = ({ t, pose, id, v = 0, lines, c = GOLD, kicker, prop }) => {
  const bust = ['neutral', 'yell', 'disgust', 'smug', 'think', 'scheming'].includes(pose);
  return (
    <g>
      <g transform="translate(540 960) scale(1.8) translate(-960 -560)" filter={bust ? 'url(#gsB6)' : undefined}><Cabin t={t} id={id} v={v} spotX={960} /></g>
      {bust ? <rect x={-300} y={-300} width={1700} height={2600} fill="#0A0604" opacity={0.3} /> : null}
      <Pirate pose={pose} t={t} x={540} bottom={bust ? 1380 : 1190} height={bust ? 960 : 900} id={id} />
      {bust ? <g>
        <ellipse cx={540} cy={1150} rx={600} ry={60} fill="#000" opacity={0.45} filter="url(#gsB24)" />
        <path d="M -60 1110 L 1140 1110 L 1220 1190 L -140 1190 Z" fill="#5A3820" stroke="#1A0E08" strokeWidth={6} />
        {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-60} y1={1122 + i * 11} x2={1180} y2={1122 + i * 11} stroke="#3A2414" strokeWidth={2} opacity={0.6} />)}
        <rect x={-200} y={1190} width={1500} height={800} fill="#3A2214" /><rect x={-200} y={1190} width={1500} height={10} fill="#8A5A30" opacity={0.7} />
        {prop}
      </g> : null}
      {lines ? <Punch t={t - 3} lines={lines} y={210} size={104} color={c} kicker={kicker} /> : null}
    </g>
  );
};

/** The reference's key-fact banner: a red slanted ribbon with white bold italic text, popping in near the top. */
export const Ribbon: React.FC<{ t: number; text: string; y?: number; c?: string; s?: number }> = ({ t, text, y = 330, c = '#D8262E', s = 1 }) => {
  if (t < 0) return null;
  const k = popIn(t, 5), w = text.length * 40 + 90;
  return (
    <g transform={`translate(540 ${y}) rotate(-3) scale(${k * s})`}>
      <path d={`M ${-w / 2 - 18} 8 L ${-w / 2} -52 L ${w / 2 + 18} -58 L ${w / 2} 4 Z`} fill="#000" opacity={0.35} transform="translate(8 10)" />
      <path d={`M ${-w / 2 - 18} 8 L ${-w / 2} -52 L ${w / 2 + 18} -58 L ${w / 2} 4 Z`} fill={c} stroke="#FFF" strokeWidth={5} strokeLinejoin="round" />
      <text y={-8} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontStyle="italic" fontSize={64} fill="#FFF" stroke="#5A0A0E" strokeWidth={6} paintOrder="stroke" transform="skewX(-8)">{text}</text>
    </g>
  );
};
