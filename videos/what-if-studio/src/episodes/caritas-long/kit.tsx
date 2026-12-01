import React from 'react';
import { random } from 'remotion';
import { FONT } from '../../engine';
import { popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { Mascot, MascotPose } from '../mascot';

// The 16:9 kit for the Caritas documentary: wide sets drawn natively in 1920 x 1080 (captions sit at y ~930, so key
// content stays between y 110 and 840), one colour palette per chapter, rim-lit silhouettes with white eyes.

export const LW = 1920, LH = 1080;
export const scr = { mixBlendMode: 'screen' as const };
export type Pal = { sky: [string, string]; far: string; mid: string; near: string; ground: string; rim: string; glow: string; win: string };
export const PAL: Record<string, Pal> = {
  night: { sky: ['#10102A', '#4A2C62'], far: '#3A2A52', mid: '#2A1E40', near: '#1C142C', ground: '#0E0A18', rim: '#C9A2FF', glow: '#FFC870', win: '#FFD27A' },
  grey: { sky: ['#3A4252', '#9AA6B6'], far: '#6A7484', mid: '#4E5868', near: '#363E4C', ground: '#22262E', rim: '#DCE6F2', glow: '#FFE2A8', win: '#FFE2A0' },
  warm: { sky: ['#C8703A', '#FBD9A0'], far: '#A8603A', mid: '#7E4A30', near: '#523020', ground: '#2C1C14', rim: '#FFD27A', glow: '#FFC870', win: '#FFE2A0' },
  red: { sky: ['#2A0A12', '#A8302A'], far: '#6A2222', mid: '#4A1818', near: '#2E1012', ground: '#1A080A', rim: '#FF8A5A', glow: '#FF7A3A', win: '#FFB070' },
  cold: { sky: ['#0A1626', '#4E7AA0'], far: '#2E4A64', mid: '#1E3448', near: '#122234', ground: '#0A121E', rim: '#9FE3FF', glow: '#BFEFFF', win: '#DFF6FF' },
  sepia: { sky: ['#3A2A1A', '#C8A070'], far: '#8A6A4A', mid: '#6A4E34', near: '#4A3624', ground: '#2A1E14', rim: '#FFE2B0', glow: '#FFD08A', win: '#FFE2A0' },
  neon: { sky: ['#06121E', '#103A4A'], far: '#14324A', mid: '#0E2236', near: '#081624', ground: '#040A12', rim: '#5AF0FF', glow: '#FF4AD8', win: '#7AF0FF' },
};

/** A full-bleed background colour (with margin for camera moves). */
export const Fill: React.FC<{ c: string }> = ({ c }) => <rect x={-400} y={-400} width={LW + 800} height={LH + 800} fill={c} />;
/** A sky gradient with a moon or sun and stars. */
export const WSky: React.FC<{ id: string; p: Pal; moon?: [number, number]; sun?: [number, number]; stars?: boolean; t?: number }> = ({ id, p, moon, sun, stars, t = 0 }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.sky[0]} /><stop offset="1" stopColor={p.sky[1]} /></linearGradient></defs>
    <rect x={-400} y={-400} width={LW + 800} height={LH + 800} fill={`url(#${id})`} />
    {stars ? Array.from({ length: 50 }, (_, i) => <circle key={i} cx={random(`s${id}${i}`) * LW} cy={random(`sy${id}${i}`) * 520} r={1.5 + random(`sr${i}`) * 2.5} fill="#FFF8EA" opacity={0.35 + 0.35 * Math.sin(t * 0.15 + i)} />) : null}
    {moon ? <g><circle cx={moon[0]} cy={moon[1]} r={170} fill="#E8E0FF" opacity={0.18} filter="url(#gsB24)" style={scr} /><circle cx={moon[0]} cy={moon[1]} r={62} fill="#F4EEDA" /><circle cx={moon[0] - 18} cy={moon[1] - 10} r={12} fill="#000" opacity={0.08} /></g> : null}
    {sun ? <g><circle cx={sun[0]} cy={sun[1]} r={260} fill={p.glow} opacity={0.3} filter="url(#gsB48)" style={scr} /><circle cx={sun[0]} cy={sun[1]} r={80} fill="#FFF2C8" /></g> : null}
  </g>
);
/** A wide skyline: three layers of buildings with lit windows, tower blocks and a church spire or two. */
export const WCity: React.FC<{ p: Pal; base?: number; seed?: string; blocks?: boolean; lit?: number }> = ({ p, base = 820, seed = 'c', blocks = true, lit = 0.35 }) => {
  const row = (n: number, c: string, h0: number, h1: number, y: number, k: number, win: boolean) => Array.from({ length: n }, (_, i) => {
    const w = 120 + random(`${seed}w${k}${i}`) * 140, x = (i / n) * (LW + 300) - 150, h = h0 + random(`${seed}h${k}${i}`) * (h1 - h0);
    const tall = blocks && random(`${seed}b${k}${i}`) < 0.3;
    const H = tall ? h * 1.6 : h;
    return <g key={`${k}${i}`}><rect x={x} y={y - H} width={w} height={H + 400} fill={c} />
      {!tall && random(`${seed}r${k}${i}`) < 0.5 ? <path d={`M ${x - 6} ${y - H} L ${x + w / 2} ${y - H - 50} L ${x + w + 6} ${y - H} Z`} fill={c} /> : null}
      {win ? Array.from({ length: Math.floor(H / 60) * Math.floor(w / 40) }, (_, q) => { const cols = Math.floor(w / 40), cx = x + 14 + (q % cols) * 40, cy = y - H + 20 + Math.floor(q / cols) * 60; const on = random(`${seed}q${k}${i}${q}`) < lit; return on ? <rect key={q} x={cx} y={cy} width={18} height={26} fill={p.win} opacity={0.85} /> : null; }) : null}</g>;
  });
  return <g>{row(14, p.far, 220, 420, base - 60, 0, false)}{row(12, p.mid, 160, 320, base - 10, 1, true)}{row(10, p.near, 90, 200, base + 40, 2, true)}</g>;
};
/** The ground strip with a rim line. */
export const WGround: React.FC<{ p: Pal; y?: number; c?: string }> = ({ p, y = 860, c }) => (
  <g><rect x={-400} y={y} width={LW + 800} height={LH + 400} fill={c ?? p.ground} /><path d={`M -400 ${y} L ${LW + 400} ${y}`} stroke={p.rim} strokeWidth={4} opacity={0.35} /></g>
);
/** A street lamp (wide-frame scale). */
export const WLamp: React.FC<{ x: number; base: number; s?: number; t: number; c?: string }> = ({ x, base, s = 1, t, c = '#FFC870' }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={200} ry={34} fill={c} opacity={0.25 + 0.03 * Math.sin(t * 0.7)} filter="url(#gsB24)" style={scr} />
    <rect x={-7} y={-360} width={14} height={360} fill="#0B0A10" />
    <path d="M -34 -360 L 34 -360 L 22 -430 L -22 -430 Z" fill="#FFE2A0" stroke="#0B0A10" strokeWidth={6} />
    <circle cx={0} cy={-395} r={130} fill={c} opacity={0.3} filter="url(#gsB24)" style={scr} />
  </g>
);
/** Big outlined text for labels on screen. */
export const T: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; a?: 'middle' | 'start' | 'end'; rot?: number; k?: number }> = ({ x, y, s, c = '#FFF8EA', children, a = 'middle', rot = 0, k = 1 }) => (k <= 0 ? null :
  <text x={x} y={y} textAnchor={a} transform={`rotate(${rot} ${x} ${y}) translate(${x * (1 - k)} ${y * (1 - k)}) scale(${k})`} fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c} stroke="#140A12" strokeWidth={s * 0.12} paintOrder="stroke" strokeLinejoin="round">{children}</text>
);
/** A headline that pops in, slanted, at the top of the frame (with an optional kicker box). */
export const Head: React.FC<{ t: number; text: string; c?: string; y?: number; s?: number; kicker?: string }> = ({ t, text, c = '#FFD23F', y = 250, s = 96, kicker }) => {
  if (t < 0) return null;
  const k = popIn(t, 6), kw = kicker ? kicker.length * 24 + 50 : 0;
  return (
    <g transform={`translate(${LW / 2} ${y})`}>
      {kicker ? <g transform={`translate(0 ${-s * 0.95}) scale(${popIn(t - 2, 6)}) rotate(-3)`}><rect x={-kw / 2} y={-38} width={kw} height={54} rx={8} fill="#FFD23F" stroke="#140A12" strokeWidth={5} /><text y={2} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={36} fill="#140A12">{kicker}</text></g> : null}
      <g transform={`scale(${k}) skewX(-8)`}><text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c} stroke="#140A12" strokeWidth={s * 0.14} paintOrder="stroke" strokeLinejoin="round">{text}</text></g>
    </g>
  );
};
/** A chapter card: dark page, big chapter number, title, a thin rule that draws in. */
export const Chapter: React.FC<{ t: number; n: number; title: string; p: Pal }> = ({ t, n, title, p }) => (
  <g>
    <Fill c={p.ground} />
    <circle cx={LW / 2} cy={480} r={700} fill={p.rim} opacity={0.08} filter="url(#gsB48)" style={scr} />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={random(`ch${n}${i}`) * LW} cy={random(`cy${n}${i}`) * LH} r={2 + random(`cr${i}`) * 3} fill={p.rim} opacity={0.15 + 0.2 * Math.sin(t * 0.1 + i)} />)}
    <text x={LW / 2} y={420} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={p.rim} letterSpacing={18} opacity={clamp(t / 8)}>CAPITOLUL {n}</text>
    <path d={`M ${LW / 2 - 340 * easeOut(clamp(t / 18))} 470 L ${LW / 2 + 340 * easeOut(clamp(t / 18))} 470`} stroke={p.rim} strokeWidth={4} />
    <g transform={`translate(${LW / 2} 600) scale(${popIn(t - 4, 8)})`}><text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#FFF8EA" stroke="#140A12" strokeWidth={16} paintOrder="stroke">{title}</text></g>
  </g>
);
/** Nea Vasile's stage, wide: plum backdrop, bokeh, wooden floor, a spotlight; the tint and spot position vary per visit. */
export const WStage: React.FC<{ t: number; id: string; tint?: string; spotX?: number; floor?: number; light?: number }> = ({ t, id, tint = '#7A3A5A', spotX = 960, floor = 860, light = 1 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24122A" /><stop offset="0.65" stopColor="#3A1E36" /><stop offset="1" stopColor="#180A16" /></linearGradient>
      <radialGradient id={`${id}s`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFB070" stopOpacity={0.55 * light} /><stop offset="1" stopColor="#FFB070" stopOpacity={0} /></radialGradient>
      <radialGradient id={`${id}h`} cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor={tint} stopOpacity={0.6} /><stop offset="1" stopColor={tint} stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-400} y={-400} width={LW + 800} height={LH + 800} fill={`url(#${id}g)`} />
    <ellipse cx={spotX} cy={480} rx={900} ry={520} fill={`url(#${id}h)`} />
    {Array.from({ length: 22 }, (_, i) => { const x = random(`${id}b${i}`) * (LW + 200) - 100, y = 120 + random(`${id}y${i}`) * 640, r = 30 + random(`${id}r${i}`) * 70; return <circle key={i} cx={x + Math.sin(t * 0.01 + i) * 16} cy={y} r={r} fill={['#E0904A', '#C77A9A', '#FFB070', '#9A6AAA'][i % 4]} opacity={0.16 + 0.1 * Math.sin(t * 0.04 + i)} filter="url(#gsB24)" />; })}
    <path d={`M ${spotX - 120} -100 L ${spotX - 420} ${floor} L ${spotX + 420} ${floor} L ${spotX + 120} -100 Z`} fill="#FFE2B0" opacity={0.06 * light} filter="url(#gsB24)" style={scr} />
    <rect x={-400} y={floor} width={LW + 800} height={600} fill="#3A2028" />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${spotX + (i - 11) * 90} ${floor} L ${spotX + (i - 11) * 300} ${floor + 500}`} stroke="#22121A" strokeWidth={4} opacity={0.6} />)}
    <ellipse cx={spotX} cy={floor + 26} rx={420} ry={70} fill={`url(#${id}s)`} />
  </g>
);
/** The mascot on his wide stage, with an optional headline. */
export const NV: React.FC<{ t: number; pose: MascotPose; id: string; line?: string; c?: string; x?: number; tint?: string; light?: number; extra?: React.ReactNode }> = ({ t, pose, id, line, c = '#FFD23F', x = 960, tint, light, extra }) => (
  <g>
    <WStage t={t} id={id} tint={tint} spotX={x} light={light} />
    {extra}
    <Mascot pose={pose} t={t} x={x} bottom={880} height={760} />
    {line ? <Head t={t - 3} text={line} c={c} y={230} s={90} /> : null}
  </g>
);
/** A simplified Romania outline (stylised, for maps). */
export const RO = 'M 300 330 L 420 250 L 560 220 L 700 160 L 860 150 L 980 190 L 1080 170 L 1180 230 L 1260 330 L 1330 360 L 1380 450 L 1440 500 L 1470 600 L 1420 660 L 1300 690 L 1200 760 L 1060 790 L 900 800 L 760 770 L 620 790 L 520 740 L 430 660 L 360 560 L 300 470 Z';
export const Map: React.FC<{ fill?: string; stroke?: string; k?: number; children?: React.ReactNode }> = ({ fill = '#2A2244', stroke = '#C9A2FF', k = 1, children }) => (
  <g transform={`translate(${LW / 2 - 880} 40)`}>
    <path d={RO} fill={fill} stroke={stroke} strokeWidth={8} strokeDasharray="5000" strokeDashoffset={5000 * (1 - k)} style={{ filter: `drop-shadow(0 0 14px ${stroke})` }} />
    {children}
  </g>
);
export const CLUJ: [number, number] = [640, 360];
/** A tiny silhouette person (for crowds seen from afar, maps, diagrams). */
export const Dot: React.FC<{ x: number; y: number; s?: number; c?: string; rim?: string }> = ({ x, y, s = 1, c = '#140E20', rim = '#C9A2FF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-46} r={14} fill={c} stroke={rim} strokeWidth={2.5} /><path d="M -16 -28 L 16 -28 L 18 8 L -18 8 Z" fill={c} stroke={rim} strokeWidth={2.5} /></g>
);
/** A paper card with lines of fake text and an optional title. */
export const Paper: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; title?: string; tc?: string; lines?: number; k?: number; children?: React.ReactNode; bg?: string }> = ({ x, y, w, h, rot = 0, title, tc = INK, lines = 6, k = 1, children, bg = '#F2EEE4' }) => (k <= 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} fill="#000" opacity={0.3} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={bg} stroke={INK} strokeWidth={6} />
    {title ? <text y={-h / 2 + 70} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={Math.min(64, w / (title.length * 0.62))} fill={tc}>{title}</text> : null}
    {Array.from({ length: lines }, (_, i) => <rect key={i} x={-w / 2 + 40} y={-h / 2 + (title ? 120 : 50) + i * 40} width={(w - 80) * (i % 3 === 2 ? 0.6 : 1)} height={14} fill="#B8B0A0" />)}
    {children}
  </g>
);
/** A wall calendar page. */
export const Cal: React.FC<{ t: number; x?: number; y?: number; day: string; month: string; year: string; c?: string; rot?: number }> = ({ t, x = 960, y = 480, day, month, year, c = '#C8402E', rot = -4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${popIn(t, 6) * 1.25})`}>
    <rect x={-170} y={-200} width={340} height={380} rx={24} fill="#FFF8EA" stroke={INK} strokeWidth={8} />
    <rect x={-170} y={-200} width={340} height={96} rx={24} fill={c} stroke={INK} strokeWidth={8} />
    <text y={-134} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill="#FFF">{month}</text>
    <text y={66} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={160} fill={INK}>{day}</text>
    <text y={140} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={52} fill="#6A5A50">{year}</text>
  </g>
);
/** A number counting up, big. */
export const Count: React.FC<{ t: number; from: number; to: number; dur?: number; x?: number; y?: number; s?: number; c?: string; pre?: string; post?: string; sub?: string }> = ({ t, from, to, dur = 24, x = 960, y = 420, s = 200, c = '#FFD23F', pre = '', post = '', sub }) => {
  if (t < 0) return null;
  const v = Math.round(lerp(from, to, easeOut(clamp(t / dur)))).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const land = t > dur ? 1 + 0.1 * Math.exp(-(t - dur) / 3) : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${popIn(t) * land})`}>
      <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s} fill={c} stroke="#140A12" strokeWidth={s * 0.12} paintOrder="stroke">{pre}{v}{post}</text>
      {sub ? <text y={s * 0.5} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={s * 0.3} fill="#FFF" stroke="#140A12" strokeWidth={8} paintOrder="stroke">{sub}</text> : null}
    </g>
  );
};
/** Rain streaks over the whole frame. */
export const WRain: React.FC<{ t: number; n?: number; c?: string }> = ({ t, n = 60, c = '#9FB8E8' }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = random(`wr${i}`) * (LW + 200) - 100, y = ((t * 34 + random(`wy${i}`) * 1300) % 1300) - 100; return <path key={i} d={`M ${x} ${y} l -10 46`} stroke={c} strokeWidth={3} opacity={0.45} />; })}</g>
);
/** Falling leaves (autumn). */
export const Leaves: React.FC<{ t: number; n?: number }> = ({ t, n = 26 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = random(`lf${i}`) * LW + Math.sin(t * 0.05 + i) * 60, y = ((t * 4 + random(`ly${i}`) * 1200) % 1200) - 80; return <ellipse key={i} cx={x} cy={y} rx={18} ry={9} fill={['#E07A2A', '#C8402E', '#E8B04A'][i % 3]} transform={`rotate(${t * 3 + i * 40} ${x} ${y})`} />; })}</g>
);
