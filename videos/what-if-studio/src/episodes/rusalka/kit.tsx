import React from 'react';
import { random } from 'remotion';
import { gait as gaitCycle, ik, GaitMode } from '../mech';

// Rule Tales kit: flat vector storybook look (after @someones_mystery): thin dark-violet outlines, flat fills with soft
// gradients, simple faces (dot eyes with a glint, blush), dusk palettes (violet, pink, amber), warm interiors.

export const OL = '#2A2140';                 // outline colour
export const W = 1080, H = 1920;
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const eout = (k: number) => 1 - Math.pow(1 - k, 3);
export const ein = (k: number) => k * k * k;
const rad = (d: number) => (d * Math.PI) / 180;
export const SKIN = '#F2CDB0', SKIN2 = '#E0A98C', PALE = '#D8E6E8', PALE2 = '#AFC6CC';

// ---------------------------------------------------------------- sky, light, weather
export const Sky: React.FC<{ id: string; stops: string[]; y0?: number; y1?: number }> = ({ id, stops, y0 = -300, y1 = 2200 }) => (
  <g><defs><linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">{stops.map((c, i) => <stop key={i} offset={i / (stops.length - 1)} stopColor={c} />)}</linearGradient></defs>
    <rect x={-300} y={y0} width={W + 600} height={y1 - y0} fill={`url(#sky${id})`} /></g>
);
export const DUSK = ['#2B1F4F', '#5B3B78', '#B4618A', '#F1A07A', '#F6C48A'];
export const NIGHT = ['#0E0F2A', '#1E1E4A', '#3A2E66', '#5A3F7A'];
export const NOON = ['#6FA8DC', '#A6CBE8', '#F3E2B4', '#F7D48A'];
export const Halo: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => (
  <g><defs><radialGradient id={`h${Math.round(x)}${Math.round(y)}${Math.round(r)}`}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#h${Math.round(x)}${Math.round(y)}${Math.round(r)})`} /></g>
);
export const MoonD: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 90 }) => (
  <g><Halo x={x} y={y} r={r * 3.2} c="#F6E8C8" o={0.35} />
    <circle cx={x} cy={y} r={r} fill="#F7EDCF" />
    {[[-0.3, -0.2, 0.18], [0.25, 0.15, 0.13], [-0.05, 0.35, 0.1], [0.35, -0.35, 0.08]].map(([a, b, c], i) => <circle key={i} cx={x + a * r} cy={y + b * r} r={c * r} fill="#E6D6AE" />)}
  </g>
);
export const Sun: React.FC<{ x: number; y: number; r?: number; t: number }> = ({ x, y, r = 110, t }) => (
  <g><Halo x={x} y={y} r={r * 4} c="#FFE6A0" o={0.6} />
    {Array.from({ length: 12 }, (_, i) => { const a = i * 30 + t * 0.2; return <path key={i} d={`M ${x + Math.cos(rad(a)) * r * 1.3} ${y + Math.sin(rad(a)) * r * 1.3} L ${x + Math.cos(rad(a + 4)) * r * 1.9} ${y + Math.sin(rad(a + 4)) * r * 1.9} L ${x + Math.cos(rad(a - 4)) * r * 1.9} ${y + Math.sin(rad(a - 4)) * r * 1.9} Z`} fill="#FFE9A8" opacity={0.7} />; })}
    <circle cx={x} cy={y} r={r} fill="#FFF1C2" /></g>
);
export const Stars: React.FC<{ t: number; n?: number; y1?: number; seed?: string }> = ({ t, n = 50, y1 = 900, seed = 's' }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={random(`${seed}x${i}`) * 1200 - 60} cy={random(`${seed}y${i}`) * y1} r={1.5 + random(`${seed}r${i}`) * 2.5} fill="#FFF6DC" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 0.05 + i))} />)}</g>
);
/** Fireflies / dust motes drifting. */
export const Motes: React.FC<{ t: number; n?: number; c?: string; y0?: number; y1?: number; seed?: string }> = ({ t, n = 20, c = '#FFE7A0', y0 = 600, y1 = 1500, seed = 'm' }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = random(`${seed}a${i}`) * 1080 + Math.sin(t * 0.03 + i) * 30, y = y0 + random(`${seed}b${i}`) * (y1 - y0) + Math.cos(t * 0.025 + i * 2) * 20;
    return <g key={i}><circle cx={x} cy={y} r={10} fill={c} opacity={0.15} /><circle cx={x} cy={y} r={3} fill={c} opacity={0.5 + 0.5 * Math.sin(t * 0.1 + i)} /></g>; })}</g>
);

// ---------------------------------------------------------------- land, water, plants
/** A ground band with a soft wavy top edge. */
export const Land: React.FC<{ y: number; c: string; c2?: string; amp?: number; seed?: string; y1?: number }> = ({ y, c, c2, amp = 30, seed = 'l', y1 = 2200 }) => {
  const pts = Array.from({ length: 9 }, (_, i) => [-300 + i * 210, y + Math.sin(i * 1.3 + random(seed) * 6) * amp]);
  const d = `M -300 ${y1} L ${pts.map((p) => p.join(' ')).join(' L ')} L 1380 ${y1} Z`;
  return <g><path d={d} fill={c} stroke={OL} strokeWidth={3} />{c2 ? <path d={d} fill={c2} opacity={0.5} transform={`translate(0 ${amp * 1.5})`} /> : null}</g>;
};
/** A river band: gradient water, a light streak, ripples and reflections of the sky colour. */
export const River: React.FC<{ y: number; t: number; top?: string; bot?: string; glint?: string; y1?: number; seed?: string; ripples?: number }> = ({ y, t, top = '#6A4F8A', bot = '#2A2450', glint = '#F6C48A', y1 = 2200, seed = 'r', ripples = 18 }) => (
  <g>
    <defs><linearGradient id={`rv${seed}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect x={-300} y={y} width={W + 600} height={y1 - y} fill={`url(#rv${seed})`} />
    <line x1={-300} y1={y} x2={1380} y2={y} stroke={OL} strokeWidth={3} />
    {Array.from({ length: ripples }, (_, i) => { const k = random(`${seed}k${i}`), yy = y + 20 + Math.pow(k, 1.6) * (y1 - y - 60), w = 40 + k * 160, x = (random(`${seed}x${i}`) * 1300 - 100 + t * (0.4 + k)) % 1300 - 100;
      return <path key={i} d={`M ${x} ${yy} q ${w / 2} ${-6 - k * 6} ${w} 0`} stroke={i % 3 ? '#FFFFFF' : glint} strokeWidth={2 + k * 3} fill="none" opacity={0.25 + 0.2 * Math.sin(t * 0.1 + i)} strokeLinecap="round" />; })}
  </g>
);
/** Expanding ring ripples at a point. */
export const Rings: React.FC<{ x: number; y: number; t: number; n?: number; c?: string; s?: number }> = ({ x, y, t, n = 3, c = '#FFFFFF', s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = ((t / 40 + i / n) % 1); return <ellipse key={i} cx={x} cy={y} rx={(30 + k * 220) * s} ry={(8 + k * 50) * s} fill="none" stroke={c} strokeWidth={4} opacity={(1 - k) * 0.6} />; })}</g>
);
export const Bubbles: React.FC<{ x: number; y: number; t: number; n?: number; spread?: number; h?: number }> = ({ x, y, t, n = 10, spread = 120, h = 500 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = ((t * 0.02 + random(`bb${i}`)) % 1), r = 5 + random(`br${i}`) * 12;
    return <circle key={i} cx={x + (random(`bx${i}`) - 0.5) * spread + Math.sin(t * 0.2 + i) * 8} cy={y - k * h} r={r} fill="none" stroke="#E8F6FF" strokeWidth={3} opacity={1 - k} />; })}</g>
);
/** A clump of reeds and cattails. */
export const Reeds: React.FC<{ x: number; y: number; s?: number; t: number; n?: number; c?: string; seed?: string; cat?: boolean }> = ({ x, y, s = 1, t, n = 7, c = '#3E5A3E', seed = 'rd', cat = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => { const h = 260 + random(`${seed}h${i}`) * 200, dx = (i - n / 2) * 22, sw = Math.sin(t * 0.04 + i) * 10;
    return <g key={i}><path d={`M ${dx} 0 Q ${dx + sw / 2} ${-h / 2} ${dx + sw} ${-h}`} stroke={OL} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M ${dx} 0 Q ${dx + sw / 2} ${-h / 2} ${dx + sw} ${-h}`} stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />
      {cat && i % 3 === 0 ? <rect x={dx + sw * 0.85 - 9} y={-h * 0.85 - 40} width={18} height={60} rx={9} fill="#6A4430" stroke={OL} strokeWidth={3} /> : null}
      {i % 2 ? <path d={`M ${dx} ${-h * 0.3} q ${30 + sw} ${-60} ${60 + sw} ${-150}`} stroke={c} strokeWidth={6} fill="none" /> : null}</g>; })}</g>
);
/** A birch: white trunk with dark dashes, flat leaf clusters. */
export const Birch: React.FC<{ x: number; y: number; s?: number; t: number; leaf?: string; seed?: string; h?: number }> = ({ x, y, s = 1, t, leaf = '#7FA04A', seed = 'b', h = 900 }) => {
  const sw = Math.sin(t * 0.03 + random(seed) * 6) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -22 0 L -14 ${-h} L 14 ${-h} L 22 0 Z`} fill="#F2EEE6" stroke={OL} strokeWidth={4} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${random(`${seed}d${i}`) > 0.5 ? -20 : 2} ${-40 - i * h / 15} h ${14 + random(`${seed}w${i}`) * 10}`} stroke="#2A2830" strokeWidth={5} strokeLinecap="round" />)}
      {[[-1, 0.55], [1, 0.7], [-1, 0.82]].map(([sd, k], i) => <path key={i} d={`M 0 ${-h * k} q ${sd * 60} -40 ${sd * 130} -30`} stroke="#3A3430" strokeWidth={6} fill="none" />)}
      {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2, r = 120 + random(`${seed}c${i}`) * 50, cx = Math.cos(a) * 140 + sw, cy = -h * 0.85 + Math.sin(a) * 160;
        return <g key={i}><ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill={leaf} stroke={OL} strokeWidth={3} /><ellipse cx={cx - r * 0.2} cy={cy - r * 0.25} rx={r * 0.5} ry={r * 0.35} fill="#FFFFFF" opacity={0.12} /></g>; })}
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-40 + random(`${seed}hx${i}`) * 80 + sw} ${-h * 0.62 + random(`${seed}hy${i}`) * 80} l 0 ${60 + random(`${seed}hl${i}`) * 80}`} stroke={leaf} strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};
/** A weeping willow over water. */
export const Willow: React.FC<{ x: number; y: number; s?: number; t: number; c?: string }> = ({ x, y, s = 1, t, c = '#5E7A4A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 0 Q -30 -300 -80 -520 Q 0 -560 60 -520 Q 20 -300 40 0 Z" fill="#4A3A34" stroke={OL} strokeWidth={4} />
    <path d="M -60 -480 Q -260 -560 -380 -470 M 40 -500 Q 240 -580 360 -460" stroke="#4A3A34" strokeWidth={20} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-560} rx={420} ry={180} fill={c} stroke={OL} strokeWidth={4} />
    {Array.from({ length: 22 }, (_, i) => { const xx = -400 + i * 38, L = 280 + random(`wl${i}`) * 220, sw = Math.sin(t * 0.05 + i * 0.7) * 16;
      return <path key={i} d={`M ${xx} -520 Q ${xx + sw} ${-520 + L / 2} ${xx + sw * 1.6} ${-520 + L}`} stroke={i % 2 ? c : '#7A9A5A'} strokeWidth={14} fill="none" strokeLinecap="round" />; })}
  </g>
);
/** A bunch of wormwood (silver-grey feathery leaves, tied with red thread) or parsley (bright green, curly). */
export const Herb: React.FC<{ x: number; y: number; s?: number; rot?: number; kind?: 'wormwood' | 'parsley'; glow?: number; t?: number; wilt?: number }> = ({ x, y, s = 1, rot = 0, kind = 'wormwood', glow = 0, t = 0, wilt = 0 }) => {
  const ww = kind === 'wormwood', c1 = ww ? '#B8C4BC' : '#4FA03A', c2 = ww ? '#8A9A92' : '#2E7A2A';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {glow > 0 ? <Halo x={0} y={-140} r={260} c={ww ? '#DDF0E4' : '#B8F0A0'} o={0.45 * glow * (0.85 + 0.15 * Math.sin(t * 0.2))} /> : null}
      {Array.from({ length: 7 }, (_, i) => { const a = -40 + i * 13 + wilt * 30 * (i - 3) / 3, L = 220 + (i % 3) * 30, ex = Math.sin(rad(a)) * L, ey = -Math.cos(rad(a)) * L * (1 - wilt * 0.4);
        return <g key={i}>
          <path d={`M 0 0 Q ${ex * 0.4} ${ey * 0.5} ${ex} ${ey}`} stroke={OL} strokeWidth={7} fill="none" /><path d={`M 0 0 Q ${ex * 0.4} ${ey * 0.5} ${ex} ${ey}`} stroke={c2} strokeWidth={4} fill="none" />
          {Array.from({ length: 5 }, (_, j) => { const k = 0.35 + j * 0.15, px = ex * k, py = ey * k;
            return ww ? [-1, 1].map((sd) => <path key={`${j}${sd}`} d={`M ${px} ${py} q ${sd * 22} -8 ${sd * 38} -30 q ${-sd * 6} 14 ${-sd * 18} 18 q ${sd * 10} 4 ${sd * 22} 16 q ${-sd * 20} 4 ${-sd * 42} -4 Z`} fill={j % 2 ? c1 : '#CAD4CE'} stroke={OL} strokeWidth={2} />)
              : <g key={j}><circle cx={px - 14} cy={py - 6} r={16} fill={c1} stroke={OL} strokeWidth={2} /><circle cx={px + 14} cy={py - 10} r={15} fill={j % 2 ? c1 : '#62B44A'} stroke={OL} strokeWidth={2} /><circle cx={px} cy={py - 24} r={14} fill="#62B44A" stroke={OL} strokeWidth={2} /></g>; })}
        </g>; })}
      <rect x={-22} y={-40} width={44} height={24} rx={6} fill="#C43A3A" stroke={OL} strokeWidth={3} />
      <path d="M 0 -16 q -20 30 -30 60 M 0 -16 q 16 34 30 54" stroke="#C43A3A" strokeWidth={5} fill="none" />
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1={-10 + i * 5} y1={-20} x2={-14 + i * 7} y2={60} stroke={c2} strokeWidth={5} />)}
    </g>
  );
};
/** Nettles: tall stalks with serrated leaves. */
export const Nettles: React.FC<{ x: number; y: number; s?: number; t: number; n?: number; seed?: string }> = ({ x, y, s = 1, t, n = 5, seed = 'nt' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => { const dx = (i - n / 2) * 70, h = 380 + random(`${seed}${i}`) * 160, sw = Math.sin(t * 0.06 + i) * 8;
    return <g key={i}><path d={`M ${dx} 0 L ${dx + sw} ${-h}`} stroke="#2E4A2A" strokeWidth={8} />
      {Array.from({ length: 5 }, (_, j) => { const yy = -h * (0.25 + j * 0.16), sd = j % 2 ? 1 : -1, L = 80 - j * 8;
        return <path key={j} d={`M ${dx + sw * (0.25 + j * 0.16)} ${yy} l ${sd * L * 0.3} -14 l ${sd * L * 0.2} 8 l ${sd * L * 0.2} -10 l ${sd * L * 0.2} 8 l ${sd * L * 0.2} -6 l ${-sd * L * 0.4} 30 Z`} fill={j % 2 ? '#4E7A3A' : '#5E8E44'} stroke={OL} strokeWidth={2} />; })}</g>; })}</g>
);
export const Grass: React.FC<{ y: number; t: number; n?: number; c?: string; h?: number; seed?: string; x0?: number; x1?: number }> = ({ y, t, n = 60, c = '#5E8A3A', h = 90, seed = 'g', x0 = -100, x1 = 1180 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = x0 + (i / n) * (x1 - x0) + random(`${seed}${i}`) * 20, hh = h * (0.6 + random(`${seed}h${i}`) * 0.8), sw = Math.sin(t * 0.05 + i * 0.5) * 8;
    return <path key={i} d={`M ${x - 6} ${y} Q ${x + sw / 2} ${y - hh / 2} ${x + sw} ${y - hh} Q ${x + 4} ${y - hh / 2} ${x + 6} ${y} Z`} fill={i % 3 ? c : '#7AA04A'} />; })}</g>
);
/** A Russian log house (izba) seen from the front: logs with round ends, carved painted window frames, steep roof. */
export const Izba: React.FC<{ x: number; y: number; s?: number; lit?: boolean; night?: boolean; herbs?: boolean; t?: number }> = ({ x, y, s = 1, lit = false, night = false, herbs = false, t = 0 }) => {
  const log = night ? '#5A4636' : '#9A6A42', log2 = night ? '#4A3A2E' : '#84583A';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={420} ry={30} fill="#000" opacity={0.2} />
      {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-330} y={-44 - i * 44} width={660} height={42} rx={21} fill={i % 2 ? log : log2} stroke={OL} strokeWidth={3} />
        {[-1, 1].map((sd) => <g key={sd}><circle cx={sd * 345} cy={-23 - i * 44} r={22} fill="#C8A070" stroke={OL} strokeWidth={3} /><circle cx={sd * 345} cy={-23 - i * 44} r={10} fill="none" stroke="#9A7448" strokeWidth={2} /></g>)}</g>)}
      <path d="M -390 -390 L 0 -700 L 390 -390 Z" fill={night ? '#3A3048' : '#6A5A70'} stroke={OL} strokeWidth={4} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-330 + i * 20} ${-400 - i * 50} L ${330 - i * 20} ${-400 - i * 50}`} stroke={OL} strokeWidth={2} opacity={0.4} />)}
      <path d="M -60 -470 L 60 -470 L 60 -380 L -60 -380 Z" fill={lit ? '#FFD27A' : '#2A2A44'} stroke={OL} strokeWidth={3} />
      <path d="M -400 -386 L 0 -706 L 400 -386" stroke="#E8DCC8" strokeWidth={16} fill="none" />
      <path d="M -400 -386 L 0 -706 L 400 -386" stroke="#3A7AB0" strokeWidth={6} fill="none" strokeDasharray="14 10" />
      <path d="M 0 -706 q 30 -40 70 -36 q -10 24 -40 30 q 20 10 10 30 q -30 -6 -40 -24 Z" fill="#E8DCC8" stroke={OL} strokeWidth={3} />
      <rect x={170} y={-760} width={50} height={110} fill="#7A4A3A" stroke={OL} strokeWidth={3} />
      {[-180, 180].map((wx) => <g key={wx}>
        {lit ? <Halo x={wx} y={-200} r={200} c="#FFC870" o={0.45} /> : null}
        <rect x={wx - 70} y={-280} width={140} height={160} fill={lit ? '#FFD88A' : night ? '#22264A' : '#5A7AA8'} stroke={OL} strokeWidth={3} />
        <path d={`M ${wx} -280 V -120 M ${wx - 70} -210 H ${wx + 70}`} stroke={OL} strokeWidth={4} />
        <path d={`M ${wx - 95} -290 L ${wx} -350 L ${wx + 95} -290 L ${wx + 80} -284 L ${wx} -330 L ${wx - 80} -284 Z`} fill="#F0E8DA" stroke={OL} strokeWidth={3} />
        <circle cx={wx} cy={-312} r={8} fill="#3A7AB0" />
        {[-1, 1].map((sd) => <path key={sd} d={`M ${wx + sd * 70} -290 L ${wx + sd * 92} -290 L ${wx + sd * 92} -110 q ${-sd * 10} 16 ${-sd * 22} 0 Z`} fill="#3A7AB0" stroke={OL} strokeWidth={3} />)}
        <path d={`M ${wx - 90} -110 L ${wx + 90} -110 L ${wx + 76} -86 L ${wx - 76} -86 Z`} fill="#F0E8DA" stroke={OL} strokeWidth={3} />
        {[0, 1, 2].map((k) => <circle key={k} cx={wx - 40 + k * 40} cy={-98} r={6} fill="#3A7AB0" />)}
        {herbs ? <Herb x={wx} y={-300} s={0.32} rot={180} glow={0.6} t={t} /> : null}
      </g>)}
      <rect x={-40} y={-110} width={80} height={110} fill="#5A3A28" stroke={OL} strokeWidth={3} opacity={0} />
    </g>
  );
};
/** A log interior wall (horizontal honey logs), a red-embroidered towel and a shelf. */
export const LogRoom: React.FC<{ floor?: number; night?: boolean; t?: number }> = ({ floor = 1500, night = false }) => (
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={night ? '#3A2A30' : '#B88050'} />
    {Array.from({ length: 30 }, (_, i) => <g key={i}><rect x={-300} y={floor - 62 - i * 62} width={W + 600} height={58} rx={29} fill={night ? (i % 2 ? '#4A3438' : '#44303A') : (i % 2 ? '#C89060' : '#BE8656')} stroke={OL} strokeWidth={2} />
      <path d={`M -300 ${floor - 40 - i * 62} H 1380`} stroke="#FFFFFF" strokeWidth={3} opacity={night ? 0.04 : 0.12} /></g>)}
    <rect x={-300} y={floor} width={W + 600} height={800} fill={night ? '#2A1E22' : '#8A5A38'} stroke={OL} strokeWidth={3} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${540 + (i - 5) * 80} ${floor} L ${540 + (i - 5) * 300} ${floor + 800}`} stroke={OL} strokeWidth={2} opacity={0.4} />)}
  </g>
);
export const Bed: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-170} width={720} height={150} rx={14} fill="#8A5A38" stroke={OL} strokeWidth={4} />
    <rect x={-380} y={-360} width={50} height={360} rx={12} fill="#7A4A30" stroke={OL} strokeWidth={4} />
    <path d="M -330 -230 Q -300 -290 -170 -280 Q -120 -270 -130 -210 Q -220 -196 -330 -210 Z" fill="#F6EFE2" stroke={OL} strokeWidth={4} />
    {children}
    <path d="M -180 -250 Q 0 -290 340 -240 L 350 -150 L -200 -150 Z" fill="#E8D8C0" stroke={OL} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-140 + i * 110} -260 l 0 100`} stroke="#C43A3A" strokeWidth={6} strokeDasharray="10 8" />)}
    <path d="M -200 -170 H 350" stroke="#C43A3A" strokeWidth={8} />
  </g>
);

// ---------------------------------------------------------------- people
export type Kind = 'mila' | 'petya' | 'grandma' | 'rusalka' | 'woman' | 'boy2';
export type Face = 'neutral' | 'smile' | 'laugh' | 'scared' | 'shout' | 'disgust' | 'sleep' | 'confused' | 'shriek' | 'sweet' | 'sad' | 'stern' | 'cough';
/** Arm and leg angles: [shoulder/hip angle from straight down, outward positive; elbow/knee extra bend]. */
export type Pose = { la: [number, number]; ra: [number, number]; ll?: [number, number]; rl?: [number, number]; lean?: number; bob?: number };
export const P: Record<string, Pose> = {
  stand: { la: [8, 6], ra: [8, 6] },
  wave: { la: [8, 6], ra: [150, 30] },
  finger: { la: [8, 6], ra: [130, 70] },
  reach: { la: [95, 10], ra: [95, 10] },
  up: { la: [160, 10], ra: [160, 10] },
  hold: { la: [8, 6], ra: [150, 0] },
  cheeks: { la: [30, 150], ra: [30, 150] },
  throw: { la: [30, 10], ra: [170, -20] },
  hips: { la: [40, -100], ra: [40, -100] },
  give: { la: [8, 6], ra: [60, 60] },
  sides: { la: [20, 40], ra: [20, 40] },
};
const DIM = {
  kid: { hr: 62, neck: 14, torso: 150, sh: 54, hip: 34, ua: 92, fa: 86, th: 118, sn: 116, lw: 26, aw: 22 },
  adult: { hr: 54, neck: 18, torso: 190, sh: 64, hip: 40, ua: 118, fa: 108, th: 150, sn: 150, lw: 30, aw: 24 },
};
const Limb: React.FC<{ pts: [number, number][]; w: number; c: string }> = ({ pts, w, c }) => {
  const d = 'M ' + pts.map((p) => p.join(' ')).join(' L ');
  return <g><path d={d} stroke={OL} strokeWidth={w + 6} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};
export const Person: React.FC<{ kind: Kind; x: number; y: number; s?: number; t: number; pose?: Pose; face?: Face; look?: [number, number]; run?: number; flip?: boolean; wet?: boolean; hold?: React.ReactNode; tilt?: number; pal?: Partial<Record<'top' | 'dress' | 'trim' | 'hair' | 'hair2' | 'skin' | 'leg', string>>; short?: boolean; band?: string | null; freckles?: boolean; tartan?: string; bare?: boolean;
  /** Real mechanics: a gait cycle by distance travelled (feet planted, knee IK, counter-swinging arms, bob, lean, head lag). Move x by the same dist (in px / s) so the feet don't slide. */
  gait?: { mode: GaitMode; dist: number; keepArms?: boolean };
  /** Bow / bend from the hips, 0..1 (hips go back, knees soften, feet stay planted, skirt hangs). */
  bend?: number }> = ({ kind, x, y, s = 1, t, pose = P.stand, face = 'neutral', look = [0, 0], run, flip, wet, hold, tilt = 0, pal, short, band = '#C43A3A', freckles, tartan, bare, gait, bend = 0 }) => {
  const adult = kind === 'grandma' || kind === 'rusalka' || kind === 'woman';
  const D = adult ? DIM.adult : DIM.kid;
  const breathe = Math.sin(t * 0.08) * 2;
  // legs
  let ll = pose.ll ?? [4, 0], rl = pose.rl ?? [4, 0], bob = pose.bob ?? 0;
  if (run !== undefined) { const ph = run; ll = [Math.sin(ph) * 30, Math.max(0, -Math.cos(ph)) * 60]; rl = [-Math.sin(ph) * 30, Math.max(0, Math.cos(ph)) * 60]; bob = -Math.abs(Math.sin(ph)) * 16; }
  const Lg = D.th + D.sn, mech = gait ? gaitCycle(gait.mode, gait.dist, Lg) : null, mOn = !!mech || bend > 0;
  const bk = eout(clamp(bend));
  const hipH = mech ? mech.hipH : Lg * (1 - 0.07 * bk), px = -0.13 * Lg * bk;
  const up = mech ? mech.lean : rad(78) * bk, headR = mech ? mech.head : 0.12 * bk;
  const hipY = mOn ? -hipH : -(D.th + D.sn) + bob, shY = hipY - D.torso + breathe, headY = shY - D.neck - D.hr * 0.95;
  const leg = (side: number, [a, b]: [number, number]): [number, number][] => { const hx = side * D.hip * 0.55, k = [hx + side * Math.sin(rad(a)) * D.th, hipY + Math.cos(rad(a)) * D.th] as [number, number]; const ang = a - b * (run !== undefined ? 1 : side > 0 ? 1 : 1); const f = [k[0] + side * Math.sin(rad(ang)) * D.sn, k[1] + Math.cos(rad(ang)) * D.sn] as [number, number]; return [[hx, hipY], k, f]; };
  const arm = (side: number, [a, b]: [number, number]): [number, number][] => { const sx = side * D.sh, e = [sx + side * Math.sin(rad(a)) * D.ua, shY + 10 - Math.cos(rad(a)) * -D.ua] as [number, number]; const a2 = a + b; const hnd = [e[0] + side * Math.sin(rad(a2)) * D.fa, e[1] + Math.cos(rad(a2)) * D.fa] as [number, number]; return [[sx, shY + 10], e, hnd]; };
  const legIK = (side: number, i: number): [number, number][] => {
    const hx = side * D.hip * 0.55, hip: [number, number] = [px + hx, hipY];
    const fo = mech ? mech.feet[side > 0 ? 0 : 1] : [8 + side * 4, 0];
    const ft: [number, number] = [hx * 0.8 + fo[0], -fo[1]];
    return [hip, ik(hip, ft, D.th, D.sn, 1), ft];
  };
  const armG = (side: number): [number, number][] => {
    const [sw, el] = mech!.arms[side > 0 ? 0 : 1], sh: [number, number] = [side * D.sh, shY + 10];
    // front-facing body: the part of the swing that would cross the chest is damped (it is foreshortened behind/in front of the torso)
    const dx = (v: number) => (side * v < 0 ? v * 0.3 : v) + side * 6;
    const e: [number, number] = [sh[0] + dx(Math.sin(sw) * D.ua), sh[1] + Math.cos(sw) * D.ua];
    return [sh, e, [e[0] + dx(Math.sin(sw + el) * D.fa), e[1] + Math.cos(sw + el) * D.fa]];
  };
  const gArms = !!mech && !gait?.keepArms;
  const L = mOn ? legIK(-1, 0) : leg(-1, ll), R = mOn ? legIK(1, 1) : leg(1, rl), LA = gArms ? armG(-1) : arm(-1, pose.la), RA = gArms ? armG(1) : arm(1, pose.ra);
  const C = {
    mila: { top: '#F4EEE2', dress: '#C9443E', trim: '#F2C14E', hair: '#E2B85A', hair2: '#C99A3A', skin: SKIN, leg: SKIN },
    petya: { top: '#EDE6D6', dress: '#6A7A9C', trim: '#C43A3A', hair: '#8A5A34', hair2: '#6A4024', skin: SKIN, leg: '#6A7A9C' },
    boy2: { top: '#D8C8A8', dress: '#5A6A54', trim: '#C43A3A', hair: '#3A2A20', hair2: '#2A1A14', skin: SKIN, leg: '#5A6A54' },
    grandma: { top: '#6A4A44', dress: '#5A4038', trim: '#D8CFBF', hair: '#C8C8C8', hair2: '#A8A8A8', skin: '#EBC4A6', leg: '#3A2A28' },
    woman: { top: '#E8E0D0', dress: '#3E6A8A', trim: '#E8C04E', hair: '#5A3A24', hair2: '#4A2A18', skin: SKIN, leg: '#3E6A8A' },
    rusalka: { top: '#E6EEF0', dress: '#DDE8EA', trim: '#9AB8BE', hair: '#1E3A3E', hair2: '#14282C', skin: PALE, leg: PALE },
  }[kind];
  if (pal) Object.assign(C, pal);
  const skin = C.skin, long = kind === 'mila' || adult;
  const hemY = kind === 'mila' ? hipY + D.th * 0.75 : adult ? -16 : hipY + 30;
  const hairSw = Math.sin(t * 0.05) * 6 + (mech ? -mech.lean * 60 - mech.sway * 5 : 0) + bk * 40;
  const hc = { x: look[0] * 4, y: headY };
  // face
  const eyeY = hc.y + 4, ex = 22, lx = look[0] * 5, ly = look[1] * 4;
  const mouth = (() => {
    const my = hc.y + 32;
    switch (face) {
      case 'smile': case 'sweet': return <path d={`M -16 ${my - 4} Q 0 ${my + 10} 16 ${my - 4}`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
      case 'laugh': return <path d={`M -20 ${my - 6} Q 0 ${my + 26} 20 ${my - 6} Z`} fill="#7A2A34" stroke={OL} strokeWidth={3} />;
      case 'scared': return <ellipse cx={0} cy={my + 2} rx={9} ry={12} fill="#5A1E2A" stroke={OL} strokeWidth={3} />;
      case 'shout': case 'cough': return <ellipse cx={0} cy={my + 2} rx={14} ry={16} fill="#5A1E2A" stroke={OL} strokeWidth={3} />;
      case 'shriek': return <g><path d={`M -24 ${my - 12} Q 0 ${my + 60} 24 ${my - 12} Q 0 ${my - 4} -24 ${my - 12} Z`} fill="#0E1A1E" stroke={OL} strokeWidth={3} />{[-14, -4, 6, 16].map((k) => <path key={k} d={`M ${k} ${my - 9} l 3 9 l 3 -9`} fill="#F0F4F4" />)}</g>;
      case 'disgust': return <path d={`M -16 ${my + 4} q 8 -8 16 0 q 8 8 16 -2`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
      case 'sad': return <path d={`M -14 ${my + 6} Q 0 ${my - 6} 14 ${my + 6}`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
      case 'confused': return <path d={`M -14 ${my + 2} q 14 -8 28 4`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
      case 'sleep': return <path d={`M -10 ${my} Q 0 ${my + 8} 10 ${my}`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
      case 'stern': return <path d={`M -14 ${my + 2} H 14`} stroke={OL} strokeWidth={4} strokeLinecap="round" />;
      default: return <path d={`M -10 ${my} Q 0 ${my + 5} 10 ${my}`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
    }
  })();
  const closed = face === 'sleep' || face === 'laugh' || face === 'disgust' || face === 'cough' || (t % 110 > 104);
  const rus = kind === 'rusalka';
  const eyes = [-1, 1].map((sd) => {
    const cx = sd * ex;
    if (closed) return <path key={sd} d={`M ${cx - 10} ${eyeY} Q ${cx} ${eyeY + (face === 'laugh' ? -8 : 7)} ${cx + 10} ${eyeY}`} stroke={OL} strokeWidth={4} fill="none" strokeLinecap="round" />;
    const big = face === 'scared' || face === 'shout' || rus;
    return <g key={sd}>
      {big ? <ellipse cx={cx} cy={eyeY} rx={rus ? 13 : 11} ry={rus ? 15 : 13} fill={rus ? '#0C1418' : '#FFFFFF'} stroke={OL} strokeWidth={2} /> : null}
      <ellipse cx={cx + lx} cy={eyeY + ly} rx={rus ? 9 : 7} ry={rus ? 11 : 9} fill={rus ? '#05090A' : OL} />
      <circle cx={cx + lx + 3} cy={eyeY + ly - 4} r={rus ? 3 : 2.5} fill="#FFFFFF" />
      {face === 'shriek' ? <ellipse cx={cx} cy={eyeY} rx={14} ry={16} fill="#05090A" /> : null}
    </g>;
  });
  const brows = (() => {
    const bY = eyeY - 26, k = face === 'scared' || face === 'sad' ? 1 : face === 'stern' || face === 'shout' || face === 'disgust' || face === 'shriek' ? -1 : 0;
    return [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 34} ${bY + k * 4 * -1 + (k < 0 ? -2 : 0)} L ${sd * 12} ${bY + k * 6}`} stroke={kind === 'grandma' ? '#8A8A8A' : rus ? '#2A4448' : C.hair2} strokeWidth={5} strokeLinecap="round" />);
  })();
  const hand = (p: [number, number], side: number) => <g><circle cx={p[0]} cy={p[1]} r={rus ? 12 : 14} fill={skin} stroke={OL} strokeWidth={3} />{rus ? [0, 1, 2].map((k) => <path key={k} d={`M ${p[0]} ${p[1]} l ${side * (6 + k * 4)} ${22 + k * 2}`} stroke={skin} strokeWidth={5} strokeLinecap="round" />) : <circle cx={p[0] + side * 10} cy={p[1] - 6} r={6} fill={skin} stroke={OL} strokeWidth={2} />}</g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${tilt + (pose.lean ?? 0)})`}>
      <ellipse cx={0} cy={4} rx={D.hip * 2.6} ry={12} fill="#000" opacity={0.2} />
      {/* long hair behind */}
      {kind === 'rusalka' ? <path d={`M ${hc.x - 70} ${hc.y - 10} Q ${-110 + hairSw} ${shY + 200} ${-90 + hairSw * 2} ${hipY + 120} Q ${-40 + hairSw} ${hipY + 160} 0 ${hipY + 110} Q ${40 + hairSw} ${hipY + 170} ${96 + hairSw * 2} ${hipY + 120} Q ${110 + hairSw} ${shY + 200} ${hc.x + 70} ${hc.y - 10} Z`} fill={C.hair} stroke={OL} strokeWidth={3} /> : null}
      {kind === 'woman' ? null : null}
      {/* legs */}
      {!adult || kind === 'woman' ? <g>{[L, R].map((lg, i) => <g key={i}><Limb pts={lg} w={D.lw} c={C.leg} /><ellipse cx={lg[2][0] + (mOn ? 12 : i ? 10 : -10)} cy={lg[2][1] + 2} rx={22} ry={11} fill={kind === 'mila' ? '#D8B878' : kind === 'petya' ? SKIN2 : '#3A2A22'} stroke={OL} strokeWidth={3} /></g>)}</g> : null}
      {mOn && kind === 'mila' ? <path d={`M ${px - D.sh * 1.05} ${hipY - 24} L ${px + D.sh * 1.05} ${hipY - 24} L ${px + D.sh * 1.6 + 10 * bk} ${hemY} Q ${px} ${hemY + 18} ${px - D.sh * 1.6 + 10 * bk} ${hemY} Z`} fill={C.dress} stroke={OL} strokeWidth={3} /> : null}
      {mOn && kind === 'mila' ? <path d={`M ${px - D.sh * 1.5} ${hemY - 18} Q ${px} ${hemY} ${px + D.sh * 1.5} ${hemY - 18}`} stroke={C.trim} strokeWidth={8} fill="none" /> : null}
      {mOn && adult ? <path d={`M ${px - D.sh * 1.1} ${hipY - 10} L ${px + D.sh * 1.1} ${hipY - 10} L ${px + D.sh * 1.3 + 14 * bk} ${-14} Q ${px} 0 ${px - D.sh * 1.3 + 14 * bk} ${-14} Z`} fill={C.dress} stroke={OL} strokeWidth={3} /> : null}
      {mOn && adult && kind !== 'rusalka' ? <g><path d={`M ${px - D.sh * 0.8} ${hipY - 6} L ${px + D.sh * 0.8} ${hipY - 6} L ${px + D.sh * 0.95 + 10 * bk} ${-30} L ${px - D.sh * 0.95 + 10 * bk} ${-30} Z`} fill={C.trim} stroke={OL} strokeWidth={3} />
        <path d={`M ${px - D.sh * 0.85 + 10 * bk} ${-60} H ${px + D.sh * 0.85 + 10 * bk}`} stroke="#C43A3A" strokeWidth={6} strokeDasharray="10 6" /></g> : null}
      <g transform={mOn ? `translate(${px} 0) rotate(${(up * 180) / Math.PI} 0 ${hipY})` : undefined}>
      {gArms ? <g><Limb pts={LA} w={D.aw} c={C.top} />{hand(LA[2], -1)}</g> : null}
      {/* body */}
      {kind === 'mila' ? <g>
        <path d={`M ${-D.sh + 6} ${shY + 6} Q 0 ${shY - 8} ${D.sh - 6} ${shY + 6} L ${D.sh + 8} ${hipY - 20} L ${-D.sh - 8} ${hipY - 20} Z`} fill={C.top} stroke={OL} strokeWidth={3} />
        <path d={mOn ? `M ${-D.sh * 0.6} ${shY + 30} L ${D.sh * 0.6} ${shY + 30} L ${D.sh * 1.0} ${hipY + 4} L ${-D.sh * 1.0} ${hipY + 4} Z` : `M ${-D.sh * 0.6} ${shY + 30} L ${D.sh * 0.6} ${shY + 30} L ${D.sh * 1.6} ${hemY} Q 0 ${hemY + 18} ${-D.sh * 1.6} ${hemY} Z`} fill={C.dress} stroke={OL} strokeWidth={3} />
        {tartan ? <g><defs><pattern id={`tt${tartan.slice(1)}`} width={36} height={36} patternUnits="userSpaceOnUse"><rect width={36} height={36} fill="none" /><rect x={0} y={12} width={36} height={8} fill={tartan} opacity={0.55} /><rect x={12} y={0} width={8} height={36} fill={tartan} opacity={0.55} /><path d="M 0 30 H 36 M 30 0 V 36" stroke="#F2E6C8" strokeWidth={2} opacity={0.6} /></pattern></defs>
          <path d={`M ${-D.sh * 0.6} ${shY + 30} L ${D.sh * 0.6} ${shY + 30} L ${D.sh * 1.6} ${hemY} Q 0 ${hemY + 18} ${-D.sh * 1.6} ${hemY} Z`} fill={`url(#tt${tartan.slice(1)})`} /></g> : null}
        {mOn ? null : <path d={`M ${-D.sh * 1.5} ${hemY - 18} Q 0 ${hemY} ${D.sh * 1.5} ${hemY - 18}`} stroke={C.trim} strokeWidth={8} fill="none" />}
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * D.sh * 0.45} ${shY + 30} L ${sd * D.sh * 0.5} ${shY - 2}`} stroke={C.dress} strokeWidth={8} />)}
        {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={0} cy={shY + 50 + i * 30} r={4} fill={C.trim} />)}
        <path d={`M -16 ${shY + 2} l 8 10 l 8 -10 l 8 10 l 8 -10`} stroke="#C43A3A" strokeWidth={3} fill="none" />
      </g> : null}
      {kind === 'petya' || kind === 'boy2' ? <g>
        <path d={`M ${-D.sh + 6} ${shY + 6} Q 0 ${shY - 8} ${D.sh - 6} ${shY + 6} L ${D.sh + 10} ${hipY + 30} Q 0 ${hipY + 40} ${-D.sh - 10} ${hipY + 30} Z`} fill={C.top} stroke={OL} strokeWidth={3} />
        <rect x={-D.sh - 6} y={hipY - 8} width={D.sh * 2 + 12} height={12} fill={C.trim} stroke={OL} strokeWidth={2} />
        <path d={`M 10 ${shY + 4} L 14 ${shY + 50}`} stroke={OL} strokeWidth={2} />{[0, 1, 2].map((i) => <circle key={i} cx={18} cy={shY + 14 + i * 14} r={3} fill={C.trim} />)}
      </g> : null}
      {adult ? <g>
        <path d={mOn ? `M ${-D.sh + 4} ${shY + 6} Q 0 ${shY - 10} ${D.sh - 4} ${shY + 6} L ${D.sh * 1.1} ${hipY + 6} L ${-D.sh * 1.1} ${hipY + 6} Z` : `M ${-D.sh + 4} ${shY + 6} Q 0 ${shY - 10} ${D.sh - 4} ${shY + 6} L ${D.sh * 1.3} ${-14} Q 0 ${0} ${-D.sh * 1.3} ${-14} Z`} fill={C.dress} stroke={OL} strokeWidth={3} />
        {kind === 'rusalka' ? <g>
          {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-D.sh * 0.8 + i * D.sh * 0.4} ${shY + 60} Q ${-D.sh + i * D.sh * 0.5 + hairSw} ${hipY} ${-D.sh * 1.2 + i * D.sh * 0.6} -20`} stroke={C.trim} strokeWidth={3} fill="none" opacity={0.7} />)}
          <path d={`M ${-D.sh * 1.3} -14 l 20 18 l 16 -14 l 18 20 l 20 -18 l 18 16 l 20 -18 l 18 18 l 20 -16 l 16 14`} fill="none" stroke={OL} strokeWidth={3} />
          {[0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 30} ${shY + 40} q ${10 + hairSw} 100 ${-6 + i * 6} 220`} stroke="#3A5A4A" strokeWidth={4} fill="none" opacity={0.6} />)}
        </g> : <g>
          {mOn ? <path d={`M ${-D.sh * 0.7} ${shY + 70} L ${D.sh * 0.7} ${shY + 70} L ${D.sh * 0.8} ${hipY + 4} L ${-D.sh * 0.8} ${hipY + 4} Z`} fill={C.trim} stroke={OL} strokeWidth={3} /> : <g>
          <path d={`M ${-D.sh * 0.7} ${shY + 70} L ${D.sh * 0.7} ${shY + 70} L ${D.sh * 0.95} ${-30} L ${-D.sh * 0.95} ${-30} Z`} fill={C.trim} stroke={OL} strokeWidth={3} />
          <path d={`M ${-D.sh * 0.85} ${-60} H ${D.sh * 0.85}`} stroke="#C43A3A" strokeWidth={6} strokeDasharray="10 6" /></g>}
        </g>}
      </g> : null}
      {/* arms */}
      {(gArms ? [[RA, 1]] : [[LA, -1], [RA, 1]]).map(([A, sd], i) => <g key={i}><Limb pts={A as [number, number][]} w={D.aw} c={kind === 'grandma' || kind === 'woman' ? C.top : kind === 'rusalka' ? C.top : C.top} />{hand((A as [number, number][])[2], sd as number)}</g>)}
      {hold ? <g transform={`translate(${RA[2][0]} ${RA[2][1]})`}>{hold}</g> : null}
      {/* neck + head */}
      <g transform={mOn ? `rotate(${(headR * 180) / Math.PI} 0 ${shY})` : undefined}>
      <rect x={-12} y={shY - D.neck - 6} width={24} height={D.neck + 14} fill={skin} stroke={OL} strokeWidth={3} />
      {kind === 'mila' && !short ? [-1, 1].map((sd) => <g key={sd}>
        <path d={`M ${hc.x + sd * 48} ${hc.y + 10} Q ${sd * 74 + hairSw} ${shY + 40} ${sd * 60 + hairSw * 1.5} ${shY + 130}`} stroke={OL} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d={`M ${hc.x + sd * 48} ${hc.y + 10} Q ${sd * 74 + hairSw} ${shY + 40} ${sd * 60 + hairSw * 1.5} ${shY + 130}`} stroke={C.hair} strokeWidth={24} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${sd * (58 + k * 2) - 10 + hairSw * k / 3} ${shY + 10 + k * 28} l 20 10`} stroke={C.hair2} strokeWidth={3} />)}
        <path d={`M ${sd * 60 + hairSw * 1.5 - 12} ${shY + 128} l 24 0 l -8 22 Z M ${sd * 60 + hairSw * 1.5} ${shY + 128} l 14 26`} fill="#C43A3A" stroke="#C43A3A" strokeWidth={4} />
      </g>) : null}
      <ellipse cx={hc.x - 56} cy={hc.y + 6} rx={12} ry={16} fill={skin} stroke={OL} strokeWidth={3} />
      <ellipse cx={hc.x + 56} cy={hc.y + 6} rx={12} ry={16} fill={skin} stroke={OL} strokeWidth={3} />
      <ellipse cx={hc.x} cy={hc.y} rx={D.hr * 0.92} ry={D.hr} fill={skin} stroke={OL} strokeWidth={3} />
      {rus ? <ellipse cx={hc.x} cy={hc.y + 30} rx={D.hr * 0.7} ry={D.hr * 0.5} fill={PALE2} opacity={0.35} /> : null}
      <g transform={`translate(${hc.x} 0)`}>
        {eyes}{brows}
        <path d={`M 2 ${eyeY + 6} q 6 10 -2 16`} stroke={rus ? '#8AA8AE' : SKIN2} strokeWidth={4} fill="none" strokeLinecap="round" />
        {!rus && kind !== 'grandma' ? [-1, 1].map((sd) => <ellipse key={sd} cx={sd * 34} cy={eyeY + 24} rx={12} ry={8} fill="#F08A8A" opacity={0.45} />) : null}
        {kind === 'grandma' ? <g stroke="#B08870" strokeWidth={2.5} fill="none">{[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 30} ${eyeY + 16} q ${sd * 10} 6 ${sd * 6} 16 M ${sd * 38} ${eyeY - 2} l ${sd * 10} -4 M ${sd * 38} ${eyeY + 6} l ${sd * 10} 2`} />)}<path d="M -20 -30 q 20 -6 40 0" transform={`translate(0 ${hc.y})`} /></g> : null}
        {mouth}
        {freckles ? [-1, 1].map((sd) => [0, 1, 2, 3].map((k) => <circle key={`${sd}${k}`} cx={sd * (26 + (k % 2) * 12 + k * 3)} cy={eyeY + 18 + (k > 1 ? 8 : 0)} r={2.6} fill="#B0623A" opacity={0.7} />)) : null}
        {face === 'cough' ? [0, 1, 2].map((k) => <circle key={k} cx={26 + k * 16} cy={hc.y + 30 - k * 10} r={6 - k} fill="#BFE6FF" stroke={OL} strokeWidth={2} />) : null}
      </g>
      {/* hair / headwear */}
      {kind === 'mila' ? <g><path d={`M ${hc.x - 58} ${hc.y + 6} Q ${hc.x - 64} ${hc.y - 70} ${hc.x} ${hc.y - 66} Q ${hc.x + 64} ${hc.y - 70} ${hc.x + 58} ${hc.y + 6} Q ${hc.x + 40} ${hc.y - 30} ${hc.x + 4} ${hc.y - 40} L ${hc.x} ${hc.y - 50} L ${hc.x - 4} ${hc.y - 40} Q ${hc.x - 40} ${hc.y - 30} ${hc.x - 58} ${hc.y + 6} Z`} fill={C.hair} stroke={OL} strokeWidth={3} />
        {short ? [-1, 1].map((sd) => <path key={sd} d={`M ${hc.x + sd * 56} ${hc.y - 20} Q ${hc.x + sd * 74} ${hc.y + 30} ${hc.x + sd * 66 + hairSw * 0.3} ${hc.y + 64} L ${hc.x + sd * 40} ${hc.y + 60} Q ${hc.x + sd * 50} ${hc.y + 20} ${hc.x + sd * 46} ${hc.y - 10} Z`} fill={C.hair} stroke={OL} strokeWidth={3} />) : null}
        {band ? <path d={`M ${hc.x - 60} ${hc.y - 34} Q ${hc.x} ${hc.y - 64} ${hc.x + 60} ${hc.y - 34}`} stroke={band} strokeWidth={7} fill="none" /> : null}</g> : null}
      {kind === 'petya' || kind === 'boy2' ? <path d={`M ${hc.x - 60} ${hc.y + 4} Q ${hc.x - 66} ${hc.y - 76} ${hc.x + 4} ${hc.y - 70} Q ${hc.x + 70} ${hc.y - 66} ${hc.x + 60} ${hc.y + 4} L ${hc.x + 50} ${hc.y - 22} L ${hc.x + 34} ${hc.y - 30} L ${hc.x + 20} ${hc.y - 18} L ${hc.x + 6} ${hc.y - 34} L ${hc.x - 10} ${hc.y - 22} L ${hc.x - 30} ${hc.y - 34} L ${hc.x - 50} ${hc.y - 20} Z`} fill={wet ? '#5A3A20' : C.hair} stroke={OL} strokeWidth={3} /> : null}
      {kind === 'grandma' || kind === 'woman' ? <g>
        {bare ? <g>
          <circle cx={hc.x + 4} cy={hc.y - 92} r={30} fill={C.hair} stroke={OL} strokeWidth={3} /><path d={`M ${hc.x - 20} ${hc.y - 96} H ${hc.x + 28}`} stroke={C.hair2} strokeWidth={3} />
          <path d={`M ${hc.x - 30} ${hc.y - 120} L ${hc.x + 40} ${hc.y - 70}`} stroke="#8A4A2A" strokeWidth={5} strokeLinecap="round" />
          <path d={`M ${hc.x - 56} ${hc.y + 4} Q ${hc.x - 62} ${hc.y - 72} ${hc.x} ${hc.y - 66} Q ${hc.x + 62} ${hc.y - 72} ${hc.x + 56} ${hc.y + 4} Q ${hc.x + 44} ${hc.y - 34} ${hc.x} ${hc.y - 38} Q ${hc.x - 44} ${hc.y - 34} ${hc.x - 56} ${hc.y + 4} Z`} fill={C.hair} stroke={OL} strokeWidth={3} />
          {[-30, -10, 10, 30].map((k) => <path key={k} d={`M ${hc.x + k} ${hc.y - 64} q ${k * 0.3} 14 ${k * 0.8} 26`} stroke={C.hair2} strokeWidth={2.5} fill="none" />)}
        </g> : <g>
        <path d={`M ${hc.x - 62} ${hc.y + 20} Q ${hc.x - 70} ${hc.y - 76} ${hc.x} ${hc.y - 72} Q ${hc.x + 70} ${hc.y - 76} ${hc.x + 62} ${hc.y + 20} Q ${hc.x + 54} ${hc.y + 60} ${hc.x + 30} ${hc.y + 70} L ${hc.x + 50} ${hc.y + 120} L ${hc.x + 10} ${hc.y + 74} Q ${hc.x} ${hc.y + 76} ${hc.x - 10} ${hc.y + 74} L ${hc.x - 50} ${hc.y + 120} L ${hc.x - 30} ${hc.y + 70} Q ${hc.x - 54} ${hc.y + 60} ${hc.x - 62} ${hc.y + 20} Z`} fill={kind === 'grandma' ? '#B03A3A' : '#3A5A9A'} stroke={OL} strokeWidth={3} />
        <ellipse cx={hc.x} cy={hc.y + 6} rx={D.hr * 0.78} ry={D.hr * 0.86} fill={skin} />
        <path d={`M ${hc.x - 40} ${hc.y - 40} Q ${hc.x} ${hc.y - 52} ${hc.x + 40} ${hc.y - 40}`} stroke={C.hair} strokeWidth={10} fill="none" />
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={hc.x - 54 + (i % 5) * 26 + (i > 4 ? 12 : 0)} cy={hc.y - 50 + (i > 4 ? 0 : -14) + Math.abs((i % 5) - 2) * 6} r={4} fill="#F4E8D0" />)}
        </g>}
        <g transform={`translate(${hc.x} 0)`}>{eyes}{brows}{mouth}<path d={`M 2 ${eyeY + 6} q 6 10 -2 16`} stroke={SKIN2} strokeWidth={4} fill="none" />{kind === 'grandma' ? [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 30} ${eyeY + 16} q ${sd * 10} 6 ${sd * 6} 16 M ${sd * 38} ${eyeY - 2} l ${sd * 10} -4`} stroke="#B08870" strokeWidth={2.5} fill="none" />) : null}</g>
      </g> : null}
      {rus ? <g>
        <path d={`M ${hc.x - 64} ${hc.y + 30} Q ${hc.x - 70} ${hc.y - 76} ${hc.x} ${hc.y - 70} Q ${hc.x + 70} ${hc.y - 76} ${hc.x + 64} ${hc.y + 30} Q ${hc.x + 30} ${hc.y - 40} ${hc.x + 6} ${hc.y - 46} Q ${hc.x - 40} ${hc.y - 30} ${hc.x - 64} ${hc.y + 30} Z`} fill={C.hair} stroke={OL} strokeWidth={3} />
        {[-1, 1].map((sd) => <path key={sd} d={`M ${hc.x + sd * 30} ${hc.y - 40} Q ${hc.x + sd * 50} ${hc.y + 10} ${hc.x + sd * 40} ${hc.y + 80}`} stroke={C.hair2} strokeWidth={10} fill="none" strokeLinecap="round" />)}
        {Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i / 8) * Math.PI, fx = hc.x + Math.cos(a) * 66, fy = hc.y - 34 + Math.sin(a) * 40;
          return <g key={i}>{i % 2 ? <path d={`M ${fx} ${fy} l -6 -30 l 6 4 l 6 -4 Z`} fill="#4A6A3A" stroke={OL} strokeWidth={2} /> : null}
            <circle cx={fx} cy={fy} r={12} fill={i % 3 === 0 ? '#F4F0E0' : i % 3 === 1 ? '#E8C85A' : '#B8A8D8'} stroke={OL} strokeWidth={2} /><circle cx={fx} cy={fy} r={4} fill="#E8B03A" /></g>; })}
        {wet !== false ? [0, 1, 2].map((k) => <circle key={k} cx={hc.x - 40 + k * 40} cy={hc.y + 70 + ((t * 2 + k * 30) % 90)} r={4} fill="#CFEFFF" opacity={0.8} />) : null}
      </g> : null}
      {wet && !rus ? [0, 1].map((k) => <circle key={k} cx={hc.x - 30 + k * 60} cy={hc.y + 40 + ((t * 2 + k * 40) % 80)} r={5} fill="#CFEFFF" stroke={OL} strokeWidth={1.5} />) : null}
      </g>
      </g>
    </g>
  );
};
