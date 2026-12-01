import React from 'react';
import { delayRender, continueRender, staticFile, random } from 'remotion';
import { clamp, easeOut, FONT } from '../engine';

// "Nea Vasile", the story Reels' mascot (the user's own character, made with Nano Banana Pro from our prompt in
// videos/prompts/nano-banana-mascota-nea-vasile.md). Each pose is a transparent PNG cut from public/mascot/sheet_a.jpg and sheet_b.jpg
// (v2: grey shorts, small-pattern shirt; v1 is archived in public/mascot/v1/) by scripts/cut_mascot.py --grid. He appears on his own dark plum stage (spotlight, bokeh, wooden floor), or inside a scene,
// rises in over 7 frames, then breathes and sways a little, like the host in the reference Reels.

export type MascotPose = 'shrug' | 'angry' | 'think' | 'laugh' | 'sleepy' | 'detective' | 'cry' | 'yawn' | 'confused' | 'arms_crossed' | 'shock' | 'think_up' | 'sad' | 'thumbs';
const PX: Record<MascotPose, [number, number]> = {
  shrug: [658, 825], angry: [568, 822], think: [458, 822], laugh: [538, 822], sleepy: [455, 822], detective: [548, 825], cry: [478, 828], yawn: [580, 880], confused: [542, 828], arms_crossed: [410, 825], shock: [658, 822], think_up: [458, 822], sad: [455, 822], thumbs: [562, 825],
};
/** the head-and-shoulders poses (cut as busts) */
export const BUSTS: MascotPose[] = [];   // v2 sheets are all full body

if (typeof window !== 'undefined' && !(window as any).__mascotLoaded) {
  (window as any).__mascotLoaded = true;
  const h = delayRender('mascot sprites');
  Promise.all(Object.keys(PX).map((k) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = staticFile(`mascot/${k}.png`); })))
    .then(() => continueRender(h));
}

/** The mascot at (x, bottom), `height` px tall: rises in over 7 frames, then breathes and sways. */
export const Mascot: React.FC<{ pose: MascotPose; x?: number; bottom?: number; height?: number; t: number; flip?: boolean; enter?: boolean; shake?: number }> = ({ pose, x = 540, bottom = 1240, height, t, flip, enter = true, shake = 0 }) => {
  const bust = BUSTS.includes(pose);
  const hh = height ?? (bust ? 640 : 860);
  const [pw, ph] = PX[pose];
  const w = (pw / ph) * hh;
  const k = enter ? clamp(t / 7) : 1;
  const rise = (1 - easeOut(k)) * 70;
  const breathe = 1 + 0.012 * Math.sin(t * 0.12);
  const sway = Math.sin(t * 0.05) * 1.2;
  const jx = shake ? (random(`mx${Math.floor(t)}`) - 0.5) * shake : 0, jy = shake ? (random(`my${Math.floor(t)}`) - 0.5) * shake : 0;
  return (
    <g opacity={k} transform={`translate(${x + jx} ${bottom + rise + jy}) rotate(${sway}) scale(${flip ? -1 : 1} ${breathe})`} style={{ filter: 'drop-shadow(0 12px 22px rgba(0,0,0,0.5))' }}>
      <image href={staticFile(`mascot/${pose}.png`)} x={-w / 2} y={-hh} width={w} height={hh} />
    </g>
  );
};

/** His stage, like the reference: a dark plum backdrop with warm and mauve bokeh, a spotlight pool on a wooden floor. */
export const Stage: React.FC<{ t: number; id?: string; floor?: number; light?: number }> = ({ t, id = 'st', floor = 1250, light = 1 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1428" /><stop offset="0.6" stopColor="#3E2036" /><stop offset="1" stopColor="#1A0C18" /></linearGradient>
      <radialGradient id={`${id}spot`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFB070" stopOpacity={0.55 * light} /><stop offset="1" stopColor="#FFB070" stopOpacity={0} /></radialGradient>
      <radialGradient id={`${id}glow`} cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#7A3A5A" stopOpacity={0.55} /><stop offset="1" stopColor="#2A1428" stopOpacity={0} /></radialGradient>
      <filter id={`${id}blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2600} fill={`url(#${id}bg)`} />
    <ellipse cx={540} cy={820} rx={760} ry={700} fill={`url(#${id}glow)`} />
    {Array.from({ length: 16 }, (_, i) => {
      const x = random(`bk${i}`) * 1180 - 50, y = 300 + random(`bky${i}`) * 820, r = 40 + random(`bkr${i}`) * 70;
      const c = ['#E0904A', '#C77A9A', '#FFB070', '#9A6AAA'][i % 4];
      return <circle key={i} cx={x + Math.sin(t * 0.01 + i) * 14} cy={y + Math.cos(t * 0.012 + i) * 10} r={r} fill={c} opacity={0.18 + 0.1 * Math.sin(t * 0.04 + i)} filter={`url(#${id}blur)`} />;
    })}
    <rect x={-300} y={floor} width={1680} height={1000} fill="#3A2028" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${540 + (i - 7) * 70} ${floor} L ${540 + (i - 7) * 260} ${floor + 700}`} stroke="#22121A" strokeWidth={4} opacity={0.6} />)}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-300} y={floor + 40 + i * i * 40} width={1680} height={3} fill="#22121A" opacity={0.5} />)}
    <ellipse cx={540} cy={floor + 30} rx={420} ry={90} fill={`url(#${id}spot)`} />
    <rect x={-300} y={-300} width={1680} height={2600} fill="url(#gsVig)" opacity={0} />
  </g>
);

/** A quick name card under him the first time he appears. */
export const NameCard: React.FC<{ t: number; name?: string; y?: number }> = ({ t, name = 'NEA VASILE', y = 300 }) => {
  if (t < 0) return null;
  const k = clamp(t / 6), w = name.length * 34 + 80;
  return (
    <g transform={`translate(540 ${y}) scale(${0.6 + 0.4 * easeOut(k)})`} opacity={k}>
      <rect x={-w / 2} y={-46} width={w} height={84} rx={14} fill="#E2B04A" stroke="#140A12" strokeWidth={6} />
      <text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill="#140A12">{name}</text>
    </g>
  );
};
