import React from 'react';
import { random } from 'remotion';
import { FONT } from '../../engine';
import { popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { LW, LH, T, Head, scr } from '../caritas-long/kit';
import { PALETTE as P } from '../sober-kit';
import words from './words.json';

// The 16:9 kit for "Cine a inventat cimitirele?" (long version) in the v2 sober look: painterly layered backdrops
// drawn natively at 1920 x 1080 (captions sit at y ~930, so key content stays between y 110 and 840), haze, glows,
// long shadows; index.tsx grades every story shot (sober filter + LGrade). People are Sil silhouettes.

export { LW, LH, T, Head, scr, P };
export const GOLD = '#E8B04A', RED = '#C8402E', BONE = '#EDE4CF', OCHRE = '#C2452A', BLUE = '#2F6FD8', PURP = '#C9A2FF', GREEN = '#6AA06A';
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/** Frames since the n-th (0-based, whole script) time a word is said; f is the absolute frame. */
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
export const Fill: React.FC<{ c: string }> = ({ c }) => <rect x={-500} y={-500} width={LW + 1000} height={LH + 1000} fill={c} />;

/** A painterly backdrop: gradient sky, a light source with glow (sun or moon), stars, horizon haze, a ground that
 *  darkens toward the camera, and an optional far layer drawn between sky and ground. */
export const Back: React.FC<{ id: string; t: number; top?: string; mid?: string; hz?: number; ground?: string; lx?: number; ly?: number; lc?: string; moon?: boolean; sun?: boolean; stars?: boolean; far?: React.ReactNode; rays?: boolean }> = ({ id, t, top = P.navy, mid = P.plum, hz = 760, ground = '#221C2A', lx = 1400, ly = 260, lc = P.lamp, moon, sun, stars, far, rays }) => (
  <g>
    <defs>
      <linearGradient id={`sk${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={mid} /></linearGradient>
      <linearGradient id={`gr${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ground} /><stop offset="1" stopColor="#08080E" /></linearGradient>
    </defs>
    <rect x={-500} y={-500} width={LW + 1000} height={hz + 500} fill={`url(#sk${id})`} />
    {stars ? Array.from({ length: 60 }, (_, i) => <circle key={i} cx={random(`${id}sx${i}`) * LW} cy={random(`${id}sy${i}`) * (hz - 150)} r={1.2 + random(`${id}sr${i}`) * 2.2} fill="#FFF" opacity={0.25 + 0.4 * Math.abs(Math.sin(t * 0.06 + i))} />) : null}
    <circle cx={lx} cy={ly} r={moon ? 260 : 420} fill={lc} opacity={moon ? 0.16 : 0.3} filter="url(#gsB48)" style={scr} />
    {moon ? <g><circle cx={lx} cy={ly} r={64} fill="#F2EEDC" /><circle cx={lx - 20} cy={ly - 12} r={13} fill="#000" opacity={0.08} /><circle cx={lx + 18} cy={ly + 16} r={9} fill="#000" opacity={0.07} /></g> : null}
    {sun ? <circle cx={lx} cy={ly} r={90} fill="#FFF0C8" /> : null}
    {rays ? Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${lx} ${ly} L ${lx + Math.cos(1.2 + i * 0.22 + Math.sin(t * 0.01) * 0.03) * 2400} ${ly + Math.sin(1.2 + i * 0.22) * 2400} L ${lx + Math.cos(1.28 + i * 0.22) * 2400} ${ly + Math.sin(1.28 + i * 0.22) * 2400} Z`} fill={lc} opacity={0.06} style={scr} />) : null}
    {far}
    <rect x={-500} y={hz - 70} width={LW + 1000} height={140} fill={mid} opacity={0.55} filter="url(#gsB24)" />
    <rect x={-500} y={hz} width={LW + 1000} height={LH - hz + 600} fill={`url(#gr${id})`} />
    <path d={`M -500 ${hz} L ${LW + 500} ${hz}`} stroke={lc} strokeWidth={3} opacity={0.18} />
  </g>
);
/** Soft rolling hills (one or two layers). */
export const Hills: React.FC<{ base: number; c: string; seed: string; amp?: number; n?: number }> = ({ base, c, seed, amp = 80, n = 5 }) => {
  const pts = Array.from({ length: n + 1 }, (_, i) => [i * ((LW + 800) / n) - 400, base - random(`${seed}${i}`) * amp]);
  const d = pts.reduce((a, [x, y], i) => (i ? `${a} Q ${x - (LW + 800) / n / 2} ${y - amp * 0.6} ${x} ${y}` : `M ${x} ${y}`), '');
  return <path d={`${d} L ${LW + 500} ${base + 900} L -500 ${base + 900} Z`} fill={c} />;
};
/** A skyline silhouette for an era: 'neo' (flat mud-brick roofs), 'egypt' (pyramids, palms), 'greek' (temple hill),
 *  'rome' (arches, domes), 'medieval' (gables, a cathedral), 'paris' (mansards, chimneys, a dome), 'london' (gothic
 *  spires), 'modern' (tower blocks), 'ro' (wooden church, haystacks). Lit windows in `lit`. */
export const Skyline: React.FC<{ base: number; c: string; kind: 'neo' | 'egypt' | 'greek' | 'rome' | 'medieval' | 'paris' | 'london' | 'modern' | 'ro'; seed: string; lit?: string; s?: number }> = ({ base, c, kind, seed, lit = P.lamp, s = 1 }) => {
  const r = (k: string) => random(`${seed}${k}`);
  const win = (x: number, y: number, w: number, h: number, k: string, p = 0.3) => Array.from({ length: Math.floor(w / 34) * Math.floor(h / 48) }, (_, q) => {
    const cols = Math.floor(w / 34); return r(`${k}q${q}`) < p ? <rect key={q} x={x + 10 + (q % cols) * 34} y={y + 14 + Math.floor(q / cols) * 48} width={14} height={20} fill={lit} opacity={0.8} /> : null;
  });
  const items: React.ReactNode[] = [];
  const N = kind === 'modern' ? 16 : 13;
  for (let i = 0; i < N; i++) {
    const x = (i / N) * (LW + 400) - 200, w = (110 + r(`w${i}`) * 120) * s, h = (120 + r(`h${i}`) * 200) * s;
    if (kind === 'neo') items.push(<g key={i}><rect x={x} y={base - h * 0.5} width={w + 40} height={h} fill={c} />{r(`d${i}`) < 0.5 ? <rect x={x + w * 0.4} y={base - h * 0.5 - 8} width={30} height={8} fill="#000" /> : null}{r(`l${i}`) < 0.3 ? <path d={`M ${x + w * 0.5} ${base - h * 0.5 - 60} L ${x + w * 0.5 + 10} ${base - h * 0.5}`} stroke={c} strokeWidth={6} /> : null}</g>);
    if (kind === 'egypt') items.push(i % 4 === 1 ? <path key={i} d={`M ${x - h} ${base} L ${x + w / 2} ${base - h * 1.6} L ${x + w + h} ${base} Z`} fill={c} /> : <g key={i}><path d={`M ${x + 20} ${base} Q ${x + 30} ${base - h * 0.6} ${x + 40} ${base - h * 0.9}`} stroke={c} strokeWidth={8} fill="none" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${x + 40} ${base - h * 0.9} q ${(k - 2) * 30} -10 ${(k - 2) * 55} ${20 + Math.abs(k - 2) * 12}`} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />)}</g>);
    if (kind === 'greek' || kind === 'rome') items.push(<g key={i}><rect x={x} y={base - h * 0.7} width={w} height={h} fill={c} />{kind === 'rome' && i % 3 === 0 ? <path d={`M ${x - 10} ${base - h * 0.7} A ${w / 2 + 10} ${w / 2 + 10} 0 0 1 ${x + w + 10} ${base - h * 0.7} Z`} fill={c} /> : <path d={`M ${x - 10} ${base - h * 0.7} L ${x + w / 2} ${base - h * 0.7 - 40} L ${x + w + 10} ${base - h * 0.7} Z`} fill={c} />}{win(x, base - h * 0.7, w, h * 0.6, `${i}`, 0.15)}{kind === 'rome' && i % 4 === 2 ? Array.from({ length: 4 }, (_, k) => <path key={k} d={`M ${x + w + k * 70} ${base} L ${x + w + k * 70} ${base - 140} A 35 35 0 0 1 ${x + w + 70 + k * 70} ${base - 140} L ${x + w + 70 + k * 70} ${base} Z`} fill="none" stroke={c} strokeWidth={14} />) : null}</g>);
    if (kind === 'medieval' || kind === 'paris' || kind === 'london') items.push(<g key={i}><rect x={x} y={base - h} width={w} height={h} fill={c} />{kind === 'paris' ? <path d={`M ${x - 6} ${base - h} L ${x + 16} ${base - h - 50} L ${x + w - 16} ${base - h - 50} L ${x + w + 6} ${base - h} Z`} fill={c} /> : <path d={`M ${x - 6} ${base - h} L ${x + w / 2} ${base - h - (kind === 'london' ? 120 : 70)} L ${x + w + 6} ${base - h} Z`} fill={c} />}<rect x={x + w * 0.7} y={base - h - 70} width={18} height={40} fill={c} />{win(x, base - h, w, h - 20, `${i}`, 0.3)}</g>);
    if (kind === 'modern') items.push(<g key={i}><rect x={x} y={base - h * 2} width={w} height={h * 2} fill={c} />{win(x, base - h * 2, w, h * 2 - 10, `${i}`, 0.35)}</g>);
    if (kind === 'ro') items.push(i % 3 === 0 ? <g key={i}><path d={`M ${x} ${base} Q ${x + 40} ${base - 140} ${x + 80} ${base} Z`} fill={c} /><line x1={x + 40} y1={base - 150} x2={x + 40} y2={base - 100} stroke={c} strokeWidth={6} /></g> : <g key={i}><rect x={x} y={base - h * 0.5} width={w} height={h * 0.5} fill={c} /><path d={`M ${x - 20} ${base - h * 0.5} L ${x + w / 2} ${base - h * 0.9} L ${x + w + 20} ${base - h * 0.5} Z`} fill={c} />{win(x, base - h * 0.5, w, h * 0.4, `${i}`, 0.4)}</g>);
  }
  if (kind === 'medieval' || kind === 'paris') items.push(<g key="dome" transform={`translate(${LW * 0.62} ${base})`}><rect x={-90} y={-420} width={180} height={420} fill={c} />{kind === 'paris' ? <path d="M -110 -420 A 110 110 0 0 1 110 -420 Z" fill={c} /> : <path d="M -100 -420 L 0 -640 L 100 -420 Z" fill={c} />}<rect x={-40} y={-360} width={80} height={110} fill={lit} opacity={0.5} /></g>);
  if (kind === 'london') items.push(<g key="sp" transform={`translate(${LW * 0.3} ${base})`}><rect x={-50} y={-520} width={100} height={520} fill={c} /><path d="M -60 -520 L 0 -760 L 60 -520 Z" fill={c} /></g>);
  return <g>{items}</g>;
};
/** Ground fog drifting in two bands. */
export const Fog: React.FC<{ t: number; y: number; c?: string; o?: number }> = ({ t, y, c = '#B8AACC', o = 0.22 }) => (
  <g opacity={o}>{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={((i * 420 + t * (1 + i * 0.3)) % (LW + 800)) - 400} cy={y + (i % 2) * 50} rx={420} ry={60} fill={c} filter="url(#gsB24)" />)}</g>
);
/** A small boxed label (sober: bone on navy), for places, dates and names. */
export const Label: React.FC<{ t: number; x: number; y: number; text: string; c?: string; s?: number; bg?: string }> = ({ t, x, y, text, c = BONE, s = 40, bg = '#14182B' }) => {
  if (t < 0) return null;
  const w = text.length * s * 0.62 + 50, k = popIn(t, 6);
  return <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.45} rx={8} fill={bg} opacity={0.88} stroke={P.ochre} strokeWidth={3} /><text y={0} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c} letterSpacing={2}>{text}</text></g>;
};
/** A big number that counts up with a punch on landing. */
export const Count: React.FC<{ t: number; to: number; dur?: number; x?: number; y?: number; s?: number; c?: string; pre?: string; post?: string; sub?: string; loc?: string }> = ({ t, to, dur = 24, x = 960, y = 420, s = 190, c = GOLD, pre = '', post = '', sub, loc = 'ro-RO' }) => {
  if (t < 0) return null;
  const v = Math.round(to * easeOut(clamp(t / dur))), land = t - dur, k = land >= 0 && land < 8 ? 1 + 0.12 * Math.sin((land / 8) * Math.PI) : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${k * popIn(t, 6)})`}>
      <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c} stroke="#0B0B12" strokeWidth={s * 0.12} paintOrder="stroke">{pre}{v.toLocaleString(loc)}{post}</text>
      {sub ? <text y={s * 0.55} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s * 0.3} fill={BONE} stroke="#0B0B12" strokeWidth={8} paintOrder="stroke" letterSpacing={4}>{sub}</text> : null}
    </g>
  );
};
/** A carved stone slab with a date or words (instead of a paper calendar, for the ancient eras). */
export const Slab: React.FC<{ t: number; x?: number; y?: number; lines: string[]; c?: string; s?: number; rot?: number }> = ({ t, x = 960, y = 470, lines, c = '#8A8494', s = 1, rot = -2 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * popIn(t, 7)})`}>
    <rect x={-380} y={-200} width={760} height={400} rx={18} fill={c} stroke={INK} strokeWidth={8} />
    <rect x={-350} y={-170} width={700} height={340} rx={10} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={5} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-360 + random(`sl${i}`) * 720} cy={-190 + random(`sm${i}`) * 380} r={2 + random(`sn${i}`) * 5} fill="#000" opacity={0.15} />)}
    {lines.map((l, i) => <text key={i} y={(i - (lines.length - 1) / 2) * 110 + 36} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={lines.length > 1 ? 90 : 130} fill="#2A2632" opacity={0.85} letterSpacing={6}>{l}</text>)}
  </g>
);
/** A paper calendar page for the later eras. */
export const CalPage: React.FC<{ t: number; year: string; sub?: string; x?: number; y?: number }> = ({ t, year, sub, x = 960, y = 470 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${popIn(t, 7)})`}>
    <rect x={-300} y={-260} width={600} height={520} rx={14} fill="#F2EADA" stroke={INK} strokeWidth={8} />
    <rect x={-300} y={-260} width={600} height={120} rx={14} fill={RED} stroke={INK} strokeWidth={8} />
    {[-180, 180].map((k) => <rect key={k} x={k - 14} y={-290} width={28} height={70} rx={10} fill="#3A3440" stroke={INK} strokeWidth={5} />)}
    <text y={-178} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={58} fill="#FFF">{sub ?? 'ANUL'}</text>
    <text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={190} fill="#1E1A24">{year}</text>
  </g>
);
/** A simple region map: land shape, sea, a glowing pin and a name. */
export const PinMap: React.FC<{ t: number; land: string; px: number; py: number; name: string; sea?: string; landC?: string; extra?: React.ReactNode }> = ({ t, land, px, py, name, sea = '#16203A', landC = '#4A4058', extra }) => (
  <g>
    <Fill c={sea} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M -100 ${80 + i * 70} q 240 -20 480 0 t 480 0 t 480 0 t 480 0 t 480 0`} stroke="#2A3858" strokeWidth={2} fill="none" opacity={0.5} />)}
    <path d={land} fill={landC} stroke="#8A7A9A" strokeWidth={5} strokeLinejoin="round" />
    <path d={land} fill="none" stroke={P.ochre} strokeWidth={14} opacity={0.15} filter="url(#gsB6)" />
    {extra}
    {t >= 0 ? <g transform={`translate(${px} ${py - 60 * (1 - easeOut(clamp(t / 10)))})`}>
      <circle r={60 + 30 * Math.abs(Math.sin(t * 0.12))} fill={RED} opacity={0.25} filter="url(#gsB12)" style={scr} />
      <path d="M 0 0 C -40 -50 -40 -100 0 -100 C 40 -100 40 -50 0 0 Z" fill={RED} stroke={INK} strokeWidth={6} /><circle cy={-68} r={14} fill="#FFF" />
    </g> : null}
    <Label t={t - 6} x={px} y={py + 90} text={name} s={46} />
  </g>
);
/** The grade laid over each 16:9 story shot: navy-plum haze, multiply wash, drifting dust, a dark vignette. */
export const LGrade: React.FC<{ t: number }> = ({ t }) => (
  <g pointerEvents="none">
    <defs>
      <radialGradient id="lgVig" cx="50%" cy="45%" r="72%"><stop offset="55%" stopColor="#0B0B12" stopOpacity={0} /><stop offset="100%" stopColor="#0B0B12" stopOpacity={0.78} /></radialGradient>
      <linearGradient id="lgHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14182B" stopOpacity={0.35} /><stop offset="0.45" stopColor="#3E2F48" stopOpacity={0} /><stop offset="0.65" stopColor="#B8894E" stopOpacity={0.07} /><stop offset="1" stopColor="#0B0B12" stopOpacity={0.5} /></linearGradient>
    </defs>
    <rect x={-500} y={-500} width={LW + 1000} height={LH + 1000} fill="url(#lgHaze)" />
    <rect x={-500} y={-500} width={LW + 1000} height={LH + 1000} fill="#14182B" opacity={0.14} style={{ mixBlendMode: 'multiply' }} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(random(`lgd${i}`) * LW + t * (0.3 + random(`lgv${i}`) * 0.5)) % LW} cy={120 + ((random(`lgy${i}`) * 760 - t * 0.4) % 760 + 760) % 760} r={2 + random(`lgr${i}`) * 3} fill="#FFE2B0" opacity={0.2 + 0.25 * Math.abs(Math.sin(t * 0.05 + i))} />)}
    <rect x={-500} y={-500} width={LW + 1000} height={LH + 1000} fill="url(#lgVig)" />
  </g>
);
/** A glowing candle (for altars, graves, catacombs). */
export const Candle: React.FC<{ x: number; y: number; t: number; s?: number; ph?: number }> = ({ x, y, t, s = 1, ph = 0 }) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 0.8 + ph) * Math.sin(t * 0.31 + ph);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy={-70} r={110 * fl} fill="#FFB04A" opacity={0.28} filter="url(#gsB24)" style={scr} />
      <rect x={-12} y={-50} width={24} height={50} rx={4} fill="#F2E6C8" stroke={INK} strokeWidth={4} />
      <path d={`M 0 ${-50 - 40 * fl} Q 14 -62 0 -52 Q -14 -62 0 ${-50 - 40 * fl} Z`} fill="#FFD25A" stroke="#E0702A" strokeWidth={3} />
    </g>
  );
};
/** A speech bubble with a few words. */
export const Bubble: React.FC<{ t: number; x: number; y: number; text: string; s?: number; tail?: number; c?: string }> = ({ t, x, y, text, s = 46, tail = -1, c = INK }) => {
  if (t < 0) return null;
  const w = text.length * s * 0.6 + 70, h = s * 1.9;
  return <g transform={`translate(${x} ${y}) scale(${popIn(t, 6)})`}><path d={`M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2} ${h / 2} L ${tail * -30 + 20} ${h / 2} L ${tail * -60} ${h / 2 + 50} L ${tail * -30 - 20} ${h / 2} L ${-w / 2} ${h / 2} Z`} fill="#F2EADA" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><text y={s * 0.35} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c}>{text}</text></g>;
};
/** A red X that draws itself. */
export const XOut: React.FC<{ t: number; x: number; y: number; r?: number }> = ({ t, x, y, r = 200 }) => {
  const k = easeOut(clamp(t / 8)), k2 = easeOut(clamp((t - 5) / 8));
  return t < 0 ? null : <g stroke={RED} strokeWidth={34} strokeLinecap="round" opacity={0.95}><path d={`M ${x - r} ${y - r} L ${x - r + 2 * r * k} ${y - r + 2 * r * k}`} /><path d={`M ${x + r} ${y - r} L ${x + r - 2 * r * k2} ${y - r + 2 * r * k2}`} opacity={k2 > 0 ? 1 : 0} /></g>;
};
export { popIn, clamp, lerp, easeOut, INK };
