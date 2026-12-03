import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { W, Mood, MOODS, Sky, City, Street, Punch, Burst, Counter, Calendar, popIn, clamp, lerp, easeOut, Glow, INK } from '../molasses/kit';
import { Rays, Clouds, Lamp, Shadow } from '../great-stink/shots';
import { Man, Txt, BigX, Crowd, Ex } from '../exploding-whale/shots';
import { Smoke, Stamp } from '../picasso-soba/shots';
import { Mascot, Stage, NameCard, MascotPose } from '../mascot';
import words from './words.json';

// "Cine a inventat cimitirul?": a Romanian story Short in the Caritas style (purple night moods, rim-lit
// silhouettes, colour only on the key thing), narrated by George yt [angry], with Nea Vasile on his neon stage.
// Things appear on their spoken word: since(f, 'word', n) = frames since the n-th (0-based) time it is said.

type S = React.FC<ShotProps>;
const scr = { mixBlendMode: 'screen' as const };
const GOLD = '#FFD23F', RED = '#E0283A', BONE = '#EDE4CF', BONE_D = '#B8AC90', OCHRE = '#D2452A', BLUE = '#2F6FD8', PURP = '#C9A2FF';
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
const BG: React.FC<{ c: string }> = ({ c }) => <rect x={-300} y={-300} width={W + 600} height={2600} fill={c} />;
const Ground: React.FC<{ y: number; c: string }> = ({ y, c }) => <rect x={-300} y={y} width={W + 600} height={1400} fill={c} />;
const Stars: React.FC<{ t: number; n?: number; seed?: string; y1?: number }> = ({ t, n = 40, seed = 'st', y1 = 900 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={random(`${seed}x${i}`) * W} cy={random(`${seed}y${i}`) * y1} r={1.5 + random(`${seed}r${i}`) * 2.5} fill="#FFF" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 0.08 + i))} />)}</g>
);
export const Zzz: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g>{[0, 1, 2].map((i) => { const k = ((t + i * 14) % 42) / 42; return <text key={i} x={x + k * 60 * s + i * 10} y={y - k * 140 * s} fontFamily={FONT.title} fontWeight={800} fontSize={(40 + i * 14) * s} fill="#FFF8EA" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={1 - k}>Z</text>; })}</g>
);

// ---------------------------------------------------------------- props
/** A cartoon skull. */
export const Skull: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: string }> = ({ x, y, s = 1, rot = 0, glow }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow ? <circle r={70} fill={glow} opacity={0.4} filter="url(#gsB12)" style={scr} /> : null}
    <path d="M -38 6 C -44 -44 44 -44 38 6 C 38 18 30 22 26 28 L 26 42 L -26 42 L -26 28 C -30 22 -38 18 -38 6 Z" fill={BONE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={-15} cy={4} rx={10} ry={12} fill={INK} /><ellipse cx={15} cy={4} rx={10} ry={12} fill={INK} />
    <path d="M 0 16 L -5 26 L 5 26 Z" fill={INK} />
    {[-14, -5, 4, 13].map((k) => <line key={k} x1={k} y1={32} x2={k} y2={42} stroke={INK} strokeWidth={3} />)}
  </g>
);
/** One long bone. */
export const Bone: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-50} y={-8} width={100} height={16} fill={BONE} stroke={INK} strokeWidth={4} />
    {[-1, 1].map((d) => <g key={d}><circle cx={d * 52} cy={-9} r={11} fill={BONE} stroke={INK} strokeWidth={4} /><circle cx={d * 52} cy={9} r={11} fill={BONE} stroke={INK} strokeWidth={4} /></g>)}
    <rect x={-46} y={-5} width={92} height={10} fill={BONE} />
  </g>
);
/** A heap of bones and skulls. */
export const Bones: React.FC<{ x: number; y: number; w: number; n: number; seed: string; s?: number }> = ({ x, y, w, n, seed, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const px = x + (random(`${seed}x${i}`) - 0.5) * w, h = (1 - Math.abs(px - x) / (w / 2)) * w * 0.35, py = y - random(`${seed}y${i}`) * h;
    return random(`${seed}k${i}`) < 0.35 ? <Skull key={i} x={px} y={py} s={0.7 * s} rot={(random(`${seed}r${i}`) - 0.5) * 60} /> : <Bone key={i} x={px} y={py} s={0.8 * s} rot={random(`${seed}r${i}`) * 180} />;
  })}</g>
);
/** A lying skeleton (curled like the oldest burials when curl). */
export const Skel: React.FC<{ x: number; y: number; s?: number; rot?: number; curl?: boolean; glow?: string; o?: number }> = ({ x, y, s = 1, rot = 0, curl, glow, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {glow ? <ellipse rx={230} ry={90} fill={glow} opacity={0.35} filter="url(#gsB24)" style={scr} /> : null}
    <g stroke={BONE} strokeLinecap="round" fill="none">
      <path d="M -120 0 L 40 0" strokeWidth={10} />
      {[-90, -70, -50, -30].map((k) => <path key={k} d={`M ${k} -32 Q ${k + 10} 0 ${k} 32`} strokeWidth={7} />)}
      <path d={curl ? 'M -90 -10 L -40 50 L -110 70' : 'M -90 -10 L -20 30 L 40 40'} strokeWidth={8} />
      <path d={curl ? 'M 40 0 L 110 -50 L 60 -110' : 'M 40 0 L 130 -10 L 210 0'} strokeWidth={10} />
      <path d={curl ? 'M 40 10 L 120 -30 L 80 -100' : 'M 40 10 L 130 20 L 210 30'} strokeWidth={10} />
    </g>
    <ellipse cx={40} cy={5} rx={28} ry={22} fill={BONE} stroke={INK} strokeWidth={4} />
    <Skull x={-165} y={0} s={0.9} rot={-90} />
  </g>
);
/** A sleeping person under a blanket. */
export const Sleeper: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; skin?: string; flip?: boolean; cap?: boolean }> = ({ x, y, s = 1, t, c = '#8A4A3A', skin = '#E8B898', flip, cap }) => {
  const b = Math.sin(t * 0.12) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <circle cx={-170} cy={-36} r={44} fill={skin} stroke={INK} strokeWidth={6} />
      <path d="M -192 -36 q 10 8 20 0 M -162 -36 q 10 8 20 0" stroke={INK} strokeWidth={5} fill="none" />
      {cap ? <path d="M -214 -50 Q -170 -110 -126 -50 Z" fill="#4A6A9A" stroke={INK} strokeWidth={5} /> : null}
      <path d={`M -130 ${-60 - b} Q 0 ${-110 - b} 170 -50 L 190 0 L -140 0 Z`} fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M -100 ${-50 - b} Q 0 ${-80 - b} 150 -40`} stroke="#000" strokeOpacity={0.2} strokeWidth={8} fill="none" />
    </g>
  );
};
/** A wooden cross, or Săpânța's painted blue one. */
export const Cross: React.FC<{ x: number; base: number; h?: number; c?: string; tilt?: number; panel?: boolean }> = ({ x, base, h = 220, c = '#5A3A2A', tilt = 0, panel }) => (
  <g transform={`translate(${x} ${base}) rotate(${tilt})`}>
    <rect x={-14} y={-h} width={28} height={h} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-h * 0.32} y={-h * 0.78} width={h * 0.64} height={26} fill={c} stroke={INK} strokeWidth={5} />
    {panel ? <g><path d={`M ${-h * 0.3} ${-h - 10} L 0 ${-h - 60} L ${h * 0.3} ${-h - 10} Z`} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={-h * 0.26} y={-h * 0.62} width={h * 0.52} height={h * 0.3} fill="#F2E6C8" stroke={INK} strokeWidth={4} />
      <circle cx={-h * 0.08} cy={-h * 0.5} r={h * 0.06} fill="#E8B898" /><rect x={-h * 0.14} y={-h * 0.44} width={h * 0.12} height={h * 0.1} fill={RED} />
      <rect x={h * 0.04} y={-h * 0.5} width={h * 0.14} height={h * 0.12} fill="#3A8A3A" />
      {[0, 1, 2].map((i) => <rect key={i} x={-h * 0.22} y={-h * 0.28 + i * 16} width={h * 0.44} height={6} fill="#F2E6C8" opacity={0.85} />)}</g> : null}
  </g>
);
/** A rounded headstone. */
export const Tomb: React.FC<{ x: number; base: number; w?: number; h?: number; c?: string; text?: string; tilt?: number }> = ({ x, base, w = 160, h = 220, c = '#8A8698', text, tilt = 0 }) => (
  <g transform={`translate(${x} ${base}) rotate(${tilt})`}>
    <path d={`M ${-w / 2} 0 L ${-w / 2} ${-h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-h + w / 2} L ${w / 2} 0 Z`} fill={c} stroke={INK} strokeWidth={6} />
    <path d={`M ${w / 2 - 14} -4 L ${w / 2 - 14} ${-h + w / 2}`} stroke="#000" strokeOpacity={0.2} strokeWidth={12} />
    {text ? <text y={-h * 0.45} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={w * 0.22} fill={INK} opacity={0.75}>{text}</text> : <g>{[0, 1].map((i) => <rect key={i} x={-w * 0.3} y={-h * 0.55 + i * 26} width={w * 0.6} height={8} fill={INK} opacity={0.35} />)}</g>}
  </g>
);
export const Torch: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 0.9) * Math.sin(t * 0.37);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy={-40} r={200 * fl} fill="#FFB04A" opacity={0.3} filter="url(#gsB24)" style={scr} />
      <rect x={-8} y={-20} width={16} height={110} fill="#5A3A2A" stroke={INK} strokeWidth={4} />
      <path d={`M 0 ${-80 * fl} Q 26 -30 0 -14 Q -26 -30 0 ${-80 * fl} Z`} fill="#FFC23A" stroke="#E0602A" strokeWidth={5} />
    </g>
  );
};
export const Cypress: React.FC<{ x: number; base: number; h?: number; c?: string }> = ({ x, base, h = 380, c = '#1E3A2A' }) => (
  <g><path d={`M ${x} ${base - h} Q ${x + h * 0.16} ${base - h * 0.5} ${x + h * 0.1} ${base} L ${x - h * 0.1} ${base} Q ${x - h * 0.16} ${base - h * 0.5} ${x} ${base - h} Z`} fill={c} stroke={INK} strokeWidth={5} /><rect x={x - 8} y={base - 10} width={16} height={20} fill="#3A2A1A" /></g>
);
export const Tree: React.FC<{ x: number; base: number; s?: number; c?: string }> = ({ x, base, s = 1, c = '#2E5A3A' }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}><rect x={-14} y={-160} width={28} height={160} fill="#4A3020" stroke={INK} strokeWidth={5} />
    {[[-60, -200, 80], [50, -210, 85], [0, -270, 95], [-20, -170, 70], [40, -160, 60]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r} fill={c} stroke={INK} strokeWidth={5} />)}
    {[[-60, -200, 80], [50, -210, 85], [0, -270, 95]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r - 8} fill={c} />)}</g>
);
/** A church with a spire and lit windows. */
export const Church: React.FC<{ x: number; base: number; s?: number; c?: string; t: number; wood?: boolean }> = ({ x, base, s = 1, c = '#5A5268', t, wood }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x={-200} y={-300} width={400} height={300} fill={c} stroke={INK} strokeWidth={7} />
    <path d="M -230 -300 L 0 -460 L 230 -300 Z" fill={wood ? '#4A2E1E' : '#3E3850'} stroke={INK} strokeWidth={7} />
    <rect x={-60} y={-640} width={120} height={340} fill={c} stroke={INK} strokeWidth={7} />
    <path d={wood ? 'M -70 -640 L 0 -1000 L 70 -640 Z' : 'M -70 -640 L 0 -840 L 70 -640 Z'} fill={wood ? '#4A2E1E' : '#3E3850'} stroke={INK} strokeWidth={7} />
    <rect x={-6} y={wood ? -1080 : -920} width={12} height={90} fill={GOLD} /><rect x={-30} y={wood ? -1060 : -900} width={60} height={12} fill={GOLD} />
    {wood ? Array.from({ length: 8 }, (_, i) => <line key={i} x1={-200} y1={-280 + i * 36} x2={200} y2={-280 + i * 36} stroke="#000" strokeOpacity={0.25} strokeWidth={4} />) : null}
    {[-120, 120].map((wx) => <path key={wx} d={`M ${wx - 30} -80 L ${wx - 30} -190 Q ${wx} -230 ${wx + 30} -190 L ${wx + 30} -80 Z`} fill="#FFD27A" opacity={0.75 + 0.2 * Math.sin(t * 0.2 + wx)} stroke={INK} strokeWidth={5} />)}
    <path d="M -40 0 L -40 -120 Q 0 -160 40 -120 L 40 0 Z" fill="#2A1A14" stroke={INK} strokeWidth={6} />
    <circle cy={-560} r={34} fill="#FFD27A" opacity={0.8} stroke={INK} strokeWidth={5} />
  </g>
);
export const Coffin: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string; quill?: boolean }> = ({ x, y, s = 1, rot = 0, c = '#6A3E26', quill }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -180 -40 L -120 -70 L 180 -60 L 180 60 L -120 70 L -180 40 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -60 -10 L 60 -10 M 0 -40 L 0 30" stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
    {quill ? <g transform="translate(110 -70) rotate(-30)"><path d="M 0 0 Q 30 -80 10 -160 Q -20 -80 0 0 Z" fill="#FFF8EA" stroke={INK} strokeWidth={4} /><line x1={0} y1={0} x2={6} y2={-150} stroke={INK} strokeWidth={3} /></g> : null}
  </g>
);
/** A Neolithic mud-brick house in section: walls, a roof hatch with a ladder, a sleeping platform. */
const MudRoom: React.FC<{ t: number; floor?: number }> = ({ t, floor = 980 }) => (
  <g>
    <rect x={60} y={340} width={960} height={floor - 340} fill="#B88A5A" stroke={INK} strokeWidth={10} />
    <rect x={100} y={380} width={880} height={floor - 380} fill="#C99A68" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={100 + (i % 6) * 147} y={400 + Math.floor(i / 6) * 120 + (i % 2) * 30} width={120} height={8} fill="#A87A4A" opacity={0.5} />)}
    <rect x={620} y={300} width={180} height={60} fill="#1A1030" />
    <g stroke="#6A4A2A" strokeWidth={14} strokeLinecap="round"><line x1={640} y1={260} x2={700} y2={floor} /><line x1={780} y1={260} x2={840} y2={floor} />{Array.from({ length: 7 }, (_, i) => <line key={i} x1={646 + i * 8.4} y1={340 + i * 90} x2={786 + i * 8.4} y2={340 + i * 90} />)}</g>
    <path d="M 240 560 q 40 -60 80 0 q 40 -60 80 0" stroke="#7A2A1A" strokeWidth={14} fill="none" />
    <circle cx={310} cy={500} r={34} fill="#F2E6C8" stroke={INK} strokeWidth={5} /><path d="M 280 470 l -30 -40 M 340 470 l 30 -40" stroke="#F2E6C8" strokeWidth={10} strokeLinecap="round" />
    <rect x={120} y={floor - 120} width={460} height={120} fill="#D8AA72" stroke={INK} strokeWidth={7} />
    <circle cx={900} cy={floor - 40} r={40} fill="#FF8A2A" opacity={0.5 + 0.2 * Math.sin(t * 0.7)} filter="url(#gsB12)" style={scr} />
  </g>
);
/** A man in a short tunic or toga (a simple stick-limbed figure), for Greeks and Romans. */
const Ancient: React.FC<{ x: number; feet: number; s?: number; c?: string; helm?: boolean; arm?: number; flip?: boolean; skin?: string; carry?: boolean }> = ({ x, feet, s = 1, c = '#F2EEE4', helm, arm = 0, flip, skin = '#E0A880', carry }) => (
  <g transform={`translate(${x} ${feet}) scale(${flip ? -s : s} ${s})`}>
    <Shadow x={0} y={0} w={60} />
    <path d="M -14 0 L -10 -110 M 14 0 L 10 -110" stroke={skin} strokeWidth={18} strokeLinecap="round" />
    <path d="M -44 -100 L -30 -240 L 30 -240 L 44 -100 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {helm ? <rect x={-36} y={-200} width={72} height={20} fill="#A8382A" stroke={INK} strokeWidth={4} /> : <path d="M -30 -240 L 44 -110" stroke={INK} strokeOpacity={0.25} strokeWidth={8} />}
    <path d={carry ? 'M 28 -220 L 70 -280 M -28 -220 L -60 -280' : `M 28 -220 L ${60 + arm * 40} ${-160 - arm * 120}`} stroke={skin} strokeWidth={16} strokeLinecap="round" />
    {!carry ? <path d="M -28 -220 L -50 -140" stroke={skin} strokeWidth={16} strokeLinecap="round" /> : null}
    <circle cy={-290} r={48} fill={skin} stroke={INK} strokeWidth={6} />
    <circle cx={16} cy={-296} r={6} fill={INK} />
    {helm ? <g><path d="M -52 -290 Q 0 -370 52 -290 Z" fill="#C8A040" stroke={INK} strokeWidth={6} /><path d="M -30 -340 Q 0 -400 40 -360" stroke={RED} strokeWidth={22} fill="none" strokeLinecap="round" /></g> : <path d="M -48 -300 Q -20 -350 40 -320" stroke="#3A2A1A" strokeWidth={18} fill="none" strokeLinecap="round" />}
  </g>
);
/** A Greek or Roman temple front. */
export const Temple: React.FC<{ x: number; base: number; s?: number; c?: string; n?: number; label?: string }> = ({ x, base, s = 1, c = '#E8E0D0', n = 6, label }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <path d="M -380 -520 L 0 -690 L 380 -520 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-380} y={-520} width={760} height={46} fill={c} stroke={INK} strokeWidth={6} />
    {Array.from({ length: n }, (_, i) => <g key={i}><rect x={-340 + i * (680 / (n - 1)) - 26} y={-474} width={52} height={420} fill={c} stroke={INK} strokeWidth={6} />{[0, 1].map((k) => <line key={k} x1={-340 + i * (680 / (n - 1)) - 8 + k * 16} y1={-470} x2={-340 + i * (680 / (n - 1)) - 8 + k * 16} y2={-60} stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}</g>)}
    <rect x={-420} y={-54} width={840} height={54} fill={c} stroke={INK} strokeWidth={6} />
    {label ? <text y={-588} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={INK}>{label}</text> : null}
  </g>
);
/** A cart with a horse, piled with bones, lit by a lantern. */
export const Cart: React.FC<{ x: number; y: number; s?: number; t: number; seed: string }> = ({ x, y, s = 1, t, seed }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Bones x={0} y={-90} w={300} n={14} seed={seed} s={0.8} />
    <path d="M -170 -90 L 170 -90 L 150 -10 L -150 -10 Z" fill="#5A3A22" stroke={INK} strokeWidth={7} />
    {[-90, 90].map((k) => <g key={k} transform={`translate(${k} 0) rotate(${t * 6})`}><circle r={56} fill="none" stroke={INK} strokeWidth={12} /><circle r={56} fill="none" stroke="#6A4A2A" strokeWidth={6} />{[0, 60, 120].map((a) => <line key={a} x1={-52} y1={0} x2={52} y2={0} transform={`rotate(${a})`} stroke="#6A4A2A" strokeWidth={6} />)}</g>)}
    <path d="M 170 -60 L 300 -70" stroke="#5A3A22" strokeWidth={10} />
    <g transform="translate(360 -60)"><ellipse cx={0} cy={-40} rx={90} ry={50} fill="#2A2030" stroke={PURP} strokeWidth={4} /><path d="M 60 -70 L 120 -150 L 150 -130 L 100 -50 Z" fill="#2A2030" stroke={PURP} strokeWidth={4} />{[-60, -30, 40, 70].map((k, i) => <line key={k} x1={k} y1={-10} x2={k + Math.sin(t * 0.4 + i) * 14} y2={70} stroke="#2A2030" strokeWidth={16} strokeLinecap="round" />)}</g>
    <g transform="translate(-180 -130)"><circle r={90} fill="#FFC870" opacity={0.4} filter="url(#gsB24)" style={scr} /><rect x={-16} y={-24} width={32} height={44} fill="#FFE2A0" stroke={INK} strokeWidth={4} /></g>
  </g>
);
/** A round Neolithic hut with smoke. */
export const Hut: React.FC<{ x: number; base: number; s?: number; t: number; lit?: boolean }> = ({ x, base, s = 1, t, lit = true }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <Smoke x={0} y={-260} t={t} s={0.7} c="#9A8AA0" />
    <path d="M -150 0 L -150 -110 L 150 -110 L 150 0 Z" fill="#9A6A42" stroke={INK} strokeWidth={6} />
    <path d="M -180 -100 L 0 -270 L 180 -100 Z" fill="#C8A050" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-150 + i * 30} y1={-110 + i * 2} x2={-10 + i * 6} y2={-250} stroke="#8A6A30" strokeWidth={4} />)}
    <path d="M -30 0 L -30 -70 Q 0 -96 30 -70 L 30 0 Z" fill={lit ? '#FFB04A' : '#2A1A10'} stroke={INK} strokeWidth={5} />
  </g>
);
/** A clean stylised NW-Africa map with Morocco highlighted and a pin. */
const MapMaroc: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <BG c="#1C3A5A" />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-100} y1={300 + i * 120} x2={1200} y2={300 + i * 120} stroke="#FFF" strokeOpacity={0.05} strokeWidth={3} />)}
    <path d="M 420 260 L 1180 230 L 1180 1500 L 200 1500 L 240 1200 L 330 1000 L 380 760 L 470 560 Z" fill="#C8A878" stroke={INK} strokeWidth={8} />
    <path d="M 470 560 L 380 760 L 330 1000 L 520 1010 L 560 880 L 700 820 L 760 560 L 640 440 L 560 380 Z" fill={OCHRE} stroke={INK} strokeWidth={8} />
    <path d="M 120 220 L 520 160 L 560 230 L 380 250 Z" fill="#B8A07A" stroke={INK} strokeWidth={6} />
    <Txt x={560} y={720} s={86}>MAROC</Txt>
    <g transform={`translate(690 470) scale(${popIn(t, 8)})`}><circle r={60} fill={GOLD} opacity={0.4} filter="url(#gsB12)" style={scr} /><path d="M 0 0 L -28 -60 A 32 32 0 1 1 28 -60 Z" fill={RED} stroke={INK} strokeWidth={6} /><circle cy={-72} r={12} fill="#FFF" /></g>
    <Txt x={690} y={380} s={44} c={GOLD}>PEȘTERA</Txt>
  </g>
);
/** One panel of the recap strip. */
const Panel: React.FC<{ x: number; y: number; t: number; label: string; c: string; children: React.ReactNode }> = ({ x, y, t, label, c, children }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6) * 0.9}) rotate(${(x % 3) - 1.5})`}>
    <rect x={-230} y={-200} width={460} height={400} rx={22} fill={c} stroke={INK} strokeWidth={10} />
    <g>{children}</g>
    <rect x={-200} y={130} width={400} height={56} rx={12} fill={INK} />
    <text y={174} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={42} fill={GOLD}>{label}</text>
  </g>
);

/** Nea Vasile on his neon plum stage, with an optional shouted line. */
const MascotShot: React.FC<{ t: number; pose: MascotPose; line?: string; lineC?: string; name?: boolean; id: string; x?: number }> = ({ t, pose, line, lineC = GOLD, name, id, x = 540 }) => (
  <g>
    <Stage t={t} id={id} />
    <Mascot pose={pose} t={t} x={x} />
    {name ? <NameCard t={t - 8} name="NEA VASILE" y={330} /> : null}
    {line ? <Punch t={t - 3} lines={[line]} y={210} size={92} color={lineC} /> : null}
  </g>
);

// ---------------------------------------------------------------- shots
export const S1: S = ({ t }) => (   // HOOK: a Neolithic house in section: a man asleep on his bed, grandpa's skeleton glowing in the floor under it
  <g>
    <Sky id="h1" mood="night" moon sunX={860} sunY={220} />
    <Stars t={t} n={30} seed="h1" y1={330} />
    <MudRoom t={t} floor={960} />
    <Sleeper x={360} y={840} s={0.95} t={t} />
    <Zzz x={180} y={760} t={t} />
    <Ground y={960} c="#4A2E1E" />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={random(`e${i}`) * W} cy={1000 + random(`f${i}`) * 260} r={6 + random(`g${i}`) * 10} fill="#3A2214" />)}
    <path d="M 120 990 L 620 990 L 600 1150 L 140 1150 Z" fill="#2A180E" />
    <Skel x={380} y={1060} s={1.25} curl glow={PURP} />
    <path d="M 360 900 L 360 960" stroke={GOLD} strokeWidth={10} strokeDasharray="14 10" />
    <Punch t={t + 6} lines={['BUNICUL', 'SUB PAT']} y={200} size={116} color={GOLD} kicker="ACUM 9.000 DE ANI" />
  </g>
);
export const S3: S = ({ t }) => (   // "îngropau": top-down, two pairs of hands dig a pit in a house floor with bone and antler tools
  <g>
    <BG c="#B88A5A" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={random(`a${i}`) * W} cy={250 + random(`b${i}`) * 1100} rx={10 + random(`c${i}`) * 20} ry={6} fill="#9A6A42" opacity={0.6} />)}
    <ellipse cx={540} cy={760} rx={320} ry={220} fill="#3A2214" stroke={INK} strokeWidth={10} />
    <ellipse cx={540} cy={770} rx={260} ry={170} fill="#2A160C" />
    {[[-1, 0], [1, 1]].map(([d, k]) => { const dig = Math.sin(t * 0.4 + k * 2) * 30; return (
      <g key={d} transform={`translate(${540 + d * 330} ${740 + dig}) scale(${d} 1)`}>
        <path d="M 200 -40 L 40 0" stroke="#C88A60" strokeWidth={70} strokeLinecap="round" />
        <path d="M 40 0 L -100 30" stroke="#EDE4CF" strokeWidth={16} strokeLinecap="round" />
      </g>); })}
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={540 + Math.sin(i * 2 + t * 0.3) * 200} cy={760 - ((t * 6 + i * 30) % 120)} r={10} fill="#6A4A2A" />)}
    <Txt x={540} y={360} s={100} c={GOLD}>ÎN CASĂ</Txt>
  </g>
);
export const S4: S = ({ t }) => (   // "podeaua": the floor is plastered back over: a trowel smooths fresh white clay over the grave
  <g>
    <BG c="#7A5232" />
    <rect x={-100} y={520} width={1300} height={560} fill="#C99A68" stroke={INK} strokeWidth={8} />
    <rect x={-100} y={520} width={lerp(0, 1300, easeOut(clamp(t / 26)))} height={560} fill="#F2E6CC" />
    <Skel x={540} y={800} s={1.1} curl o={1 - clamp(t / 22)} />
    <g transform={`translate(${lerp(-80, 1000, easeOut(clamp(t / 26)))} 760) rotate(-20)`}><path d="M -110 0 L 110 0 L 70 -36 L -70 -36 Z" fill="#9AA0AA" stroke={INK} strokeWidth={6} /><path d="M 0 -36 L 0 -120" stroke="#5A3A22" strokeWidth={22} strokeLinecap="round" /><circle cy={-150} r={46} fill="#C88A60" stroke={INK} strokeWidth={5} /></g>
    <Txt x={540} y={400} s={100}>PODEAUA</Txt>
  </g>
);
export const S5: S = ({ f, t }) => (   // "Fix sub patul": close on the bed, an arrow plunging down through it to the skull
  <g>
    <BG c="#2A1A2E" />
    <Glow x={540} y={600} r={520} kind="warm" o={0.3} />
    <rect x={120} y={560} width={840} height={120} rx={10} fill="#D8AA72" stroke={INK} strokeWidth={8} />
    <path d="M 140 560 Q 540 470 940 560" fill="#8A6A4A" stroke={INK} strokeWidth={7} />
    <Sleeper x={560} y={560} s={1.1} t={t} c="#7A4A6A" />
    <Zzz x={300} y={430} t={t} s={1.2} />
    <rect x={-100} y={680} width={1300} height={700} fill="#3A2214" />
    <Skull x={540} y={960} s={2.2} glow={PURP} />
    {since(f, 'Fix') >= 0 ? <g transform={`translate(860 ${lerp(620, 900, easeOut(clamp(since(f, 'Fix') / 12)))})`}><path d="M -30 -200 L 30 -200 L 30 -40 L 70 -40 L 0 40 L -70 -40 L -30 -40 Z" fill={GOLD} stroke={INK} strokeWidth={7} /></g> : null}
    <Txt x={540} y={360} s={110} c={GOLD}>SUB PAT</Txt>
  </g>
);
export const S7: S = ({ t }) => <MascotShot t={t} pose="shock" id="m7" line="DA, FRATE!" />;   // "Da, frate."
export const S8: S = ({ t }) => (   // "Dormeai cu bunicul": comic bedroom: you in bed, grandpa's skeleton with his cap tucked in beside you
  <g>
    <BG c="#241A38" />
    <rect x={700} y={330} width={220} height={260} fill="#1A1430" stroke="#6A5A8A" strokeWidth={10} /><circle cx={810} cy={420} r={50} fill="#F2EEDC" opacity={0.9} />
    <rect x={80} y={820} width={920} height={130} rx={16} fill="#6A4A3A" stroke={INK} strokeWidth={8} />
    <rect x={80} y={640} width={60} height={310} fill="#6A4A3A" stroke={INK} strokeWidth={8} />
    <ellipse cx={240} cy={790} rx={120} ry={50} fill="#F2EEE4" stroke={INK} strokeWidth={6} />
    <Sleeper x={520} y={830} s={1} t={t} c="#4A6AAA" />
    <g transform="translate(250 700)"><Skull x={0} y={0} s={1.6} rot={-12} /><path d="M -60 -40 Q 0 -110 60 -40 Z" fill="#4A6A9A" stroke={INK} strokeWidth={6} /><rect x={-70} y={-48} width={150} height={16} rx={8} fill="#3A5A8A" stroke={INK} strokeWidth={4} /></g>
    <path d="M 160 800 Q 360 740 520 800" stroke={BONE} strokeWidth={14} strokeLinecap="round" fill="none" />
    <Zzz x={600} y={680} t={t} />
    <Punch t={t - 4} lines={['CU BUNICUL']} y={250} size={100} color={GOLD} />
  </g>
);
export const S9: S = ({ t }) => <MascotShot t={t} pose="smug" id="m9" name />;   // "Asta e pe bune!"
export const S10: S = ({ t }) => (   // "Deci, cine a inventat cimitirul?": a moonlit graveyard of crosses and stones
  <g>
    <Sky id="q10" mood="night" moon sunX={540} sunY={560} />
    <Stars t={t} seed="q10" y1={700} />
    <Clouds mood="night" t={t} y={620} o={0.6} />
    <path d="M -100 1000 Q 300 900 540 960 Q 800 1010 1200 930 L 1200 1600 L -100 1600 Z" fill="#1C142C" />
    {[[120, 1010, 0.8], [300, 960, 1], [480, 990, 0.7], [680, 1000, 0.9], [880, 960, 1.1], [1000, 1010, 0.7]].map(([x, b, s], i) => i % 2 ? <Tomb key={i} x={x} base={b} w={120 * s} h={170 * s} c="#3A3050" /> : <Cross key={i} x={x} base={b} h={200 * s} c="#2A2040" />)}
    <path d="M -100 1060 L 1200 1060" stroke="#2A2040" strokeWidth={10} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-60 + i * 90} y={990} width={14} height={90} fill="#2A2040" />)}
    <Punch t={t - 2} lines={['CINE A INVENTAT', 'CIMITIRUL?']} y={320} size={88} color={GOLD} />
  </g>
);
export const S11: S = ({ t }) => <MascotShot t={t} pose="think_up" id="m11" line="RĂSPUNSUL?" />;   // "Răspunsul scurt"
export const S12: S = ({ t }) => (   // "nimeni anume": an inventor card with no face, crossed out
  <g>
    <BG c="#2A0E1A" />
    <g transform={`translate(540 760) rotate(-4) scale(${popIn(t, 6)})`}>
      <rect x={-300} y={-360} width={600} height={720} rx={20} fill="#F2E6C8" stroke={INK} strokeWidth={10} />
      <text y={-280} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={58} fill={INK}>INVENTATOR</text>
      <rect x={-160} y={-230} width={320} height={320} fill="#C8BCA0" stroke={INK} strokeWidth={6} />
      <text y={-10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={240} fill="#8A7E6A">?</text>
      {[0, 1, 2].map((i) => <rect key={i} x={-220} y={140 + i * 50} width={440 - i * 80} height={18} fill="#B8AC90" />)}
    </g>
    <BigX t={t - 6} y={760} s={1} />
    <Burst t={t - 10} text="NIMENI!" x={540} y={300} size={100} color={RED} />
  </g>
);
export const S13: S = ({ t }) => (   // "Primele morminte": dawn on an open hill, a lone grave of piled stones
  <g>
    <Sky id="p13" mood="cold" sunX={760} sunY={760} />
    <Rays x={760} y={760} t={t} o={0.18} n={9} spread={150} dir={-90} color="#9FE3FF" />
    <path d="M -100 900 Q 200 820 500 880 Q 800 940 1200 860 L 1200 1700 L -100 1700 Z" fill="#203A52" />
    <path d="M -100 1060 Q 400 980 1200 1060 L 1200 1700 L -100 1700 Z" fill="#14263A" />
    <Shadow x={540} y={1080} w={220} o={0.5} />
    {Array.from({ length: 16 }, (_, i) => { const row = i < 7 ? 0 : i < 12 ? 1 : 2; const k = row === 0 ? i : row === 1 ? i - 7 : i - 12; const n = [7, 5, 4][row]; return <ellipse key={i} cx={540 + (k - (n - 1) / 2) * 62} cy={1060 - row * 46} rx={38} ry={28} fill={['#6A7A8A', '#7A8A9A', '#5A6A7A'][i % 3]} stroke={INK} strokeWidth={5} />; })}
    <Txt x={540} y={400} s={84} c="#EAF2FF">PRIMELE</Txt><Txt x={540} y={500} s={84} c="#9FE3FF">MORMINTE</Txt>
  </g>
);
export const S14: S = ({ f }) => (   // "cam o sută de mii de ani": rock layers, the count ticking up
  <g>
    <BG c="#2A1E1A" />
    {['#6A4A32', '#7A5A3A', '#5A3E2A', '#8A6A44', '#4E3424', '#6E5034'].map((c, i) => <path key={i} d={`M -100 ${700 + i * 140} Q 300 ${660 + i * 140 + (i % 2) * 40} 540 ${700 + i * 140} T 1200 ${690 + i * 140} L 1200 2000 L -100 2000 Z`} fill={c} stroke={INK} strokeWidth={4} />)}
    <Bone x={300} y={1180} s={0.9} rot={20} /><Skull x={760} y={1300} s={0.9} rot={-30} />
    <Counter t={since(f, 'cam')} from={0} to={100000} dur={22} sub="DE ANI" y={480} color={GOLD} sep="." />
  </g>
);
export const S15: S = ({ t }) => (   // "Oameni puși frumos în groapă": people lower a body wrapped in hide into a pit, low angle at the edge
  <g>
    <Sky id="g15" mood="warm" sunX={540} sunY={700} />
    <path d="M -100 1000 L 1200 1000 L 1200 1700 L -100 1700 Z" fill="#4A2E1E" />
    <path d="M 260 1000 Q 540 1240 820 1000 Z" fill="#1E120A" />
    <g transform={`translate(540 ${lerp(940, 1060, easeOut(clamp(t / 30)))})`}><ellipse rx={200} ry={46} fill="#A0784A" stroke={INK} strokeWidth={6} />{[-120, -40, 40, 120].map((k) => <line key={k} x1={k} y1={-40} x2={k} y2={40} stroke="#5A3A22" strokeWidth={6} />)}</g>
    {[[180, 1, false], [900, 1, true]].map(([x, s, fl], i) => <Man key={i} x={x as number} feet={1010} s={1.25} mood="warm" t={t + i * 5} g="dig" hat="none" flip={fl as boolean} ph={i} e="sad" />)}
    <Txt x={540} y={380} s={86}>CU GRIJĂ</Txt>
  </g>
);
export const S16: S = ({ t }) => (   // "presărați cu praf roșu de ocru": a hand scatters red ochre that drifts down over the grave
  <g>
    <BG c="#1E120E" />
    <Glow x={540} y={900} r={500} kind="red" o={0.35} />
    <ellipse cx={540} cy={1120} rx={380} ry={110} fill="#3A2214" />
    <ellipse cx={540} cy={1110} rx={300} ry={70} fill="#A0784A" stroke={INK} strokeWidth={6} />
    <ellipse cx={540} cy={1100} rx={lerp(40, 280, clamp(t / 40))} ry={lerp(10, 60, clamp(t / 40))} fill={OCHRE} opacity={0.85} />
    <g transform="translate(560 520) rotate(18)"><path d="M -260 -40 L -40 -10" stroke="#C88A60" strokeWidth={110} strokeLinecap="round" /><ellipse cx={20} cy={10} rx={80} ry={56} fill="#C88A60" stroke={INK} strokeWidth={6} /></g>
    {Array.from({ length: 70 }, (_, i) => { const k = ((t * 2.4 + i * 9) % 60) / 60; return <circle key={i} cx={560 + (random(`o${i}`) - 0.5) * 80 + (random(`p${i}`) - 0.5) * k * 520} cy={590 + k * 520} r={3 + random(`q${i}`) * 6} fill={i % 3 ? OCHRE : '#FF7A4A'} opacity={1 - k * 0.5} />; })}
    <Txt x={540} y={360} s={110} c={OCHRE}>OCRU</Txt>
  </g>
);
export const S17: S = ({ t }) => (   // "Dar un cimitir adevărat": inside a big cave, torchlit, many little graves in rows
  <g>
    <BG c="#120A0C" />
    <path d="M -100 200 Q 200 120 540 260 Q 880 120 1200 220 L 1200 380 Q 900 320 540 420 Q 200 320 -100 380 Z" fill="#2A1A1A" />
    <path d="M -100 -100 L 1200 -100 L 1200 300 Q 900 180 540 330 Q 200 180 -100 300 Z" fill="#3A2420" />
    <path d="M -100 860 Q 540 780 1200 860 L 1200 1700 L -100 1700 Z" fill="#4A3024" />
    <Torch x={150} y={620} t={t} s={1.2} /><Torch x={930} y={600} t={t + 9} s={1.2} />
    {Array.from({ length: 18 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return <ellipse key={i} cx={130 + c * 165 + r * 30} cy={930 + r * 110} rx={60 + r * 10} ry={22 + r * 4} fill="#2A180E" stroke="#C9A06A" strokeWidth={3} />; })}
    {Array.from({ length: 18 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return <ellipse key={i} cx={130 + c * 165 + r * 30} cy={916 + r * 110} rx={16} ry={12} fill={BONE} />; })}
    <Txt x={540} y={520} s={88} c={GOLD}>UN CIMITIR</Txt>
  </g>
);
export const S18: S = ({ f }) => (   // "cu zeci de morți la un loc": a grid of skulls popping in one by one
  <g>
    <BG c="#1A1028" />
    <Glow x={540} y={760} r={520} kind="cool" o={0.3} />
    {Array.from({ length: 30 }, (_, i) => { const t = since(f, 'zeci') - i * 1.2; return t < 0 ? null : <g key={i} transform={`translate(${170 + (i % 6) * 148} ${470 + Math.floor(i / 6) * 150}) scale(${popIn(t, 5)})`}><Skull x={0} y={0} s={1.3} rot={(random(`z${i}`) - 0.5) * 20} /></g>; })}
    <Punch t={since(f, 'zeci') - 2} lines={['ZECI DE MORȚI']} y={300} size={100} color={GOLD} />
  </g>
);
export const S19: S = ({ f }) => (   // "cincisprezece mii de ani": an hourglass of sand counting
  <g>
    <BG c="#2A2030" />
    <Rays x={540} y={850} t={f} o={0.12} n={10} spread={180} dir={90} color="#FFD27A" />
    <g transform="translate(540 880)"><path d="M -160 -300 L 160 -300 L 20 0 L 160 300 L -160 300 L -20 0 Z" fill="#C8E0F0" opacity={0.25} stroke={INK} strokeWidth={8} /><path d="M -120 -260 L 120 -260 L 20 -30 L -20 -30 Z" fill="#E8C070" /><path d="M -130 280 L 130 280 L 60 160 L -60 160 Z" fill="#E8C070" /><line x1={0} y1={-30} x2={0} y2={180} stroke="#E8C070" strokeWidth={8} /><rect x={-190} y={-330} width={380} height={30} fill="#6A4A2A" stroke={INK} strokeWidth={6} /><rect x={-190} y={300} width={380} height={30} fill="#6A4A2A" stroke={INK} strokeWidth={6} /></g>
    <Counter t={since(f, 'cincisprezece')} from={0} to={15000} dur={18} sub="DE ANI" y={420} color={GOLD} sep="." />
  </g>
);
export const S20: S = ({ t }) => <MapMaroc t={t - 4} />;   // "într-o peșteră din Maroc"
export const S21: S = ({ t }) => <MascotShot t={t} pose="confused" id="m21" line="DE CE ATUNCI?" />;
export const S22: S = ({ t }) => (   // "s-au așezat": a band of nomads drops their bundles around a fire at dusk
  <g>
    <Sky id="n22" mood="outback" sunX={300} sunY={880} />
    <path d="M -100 1000 Q 500 940 1200 1000 L 1200 1700 L -100 1700 Z" fill="#6E2E1A" />
    <g transform="translate(540 1060)"><circle cy={-60} r={200} fill="#FFB04A" opacity={0.35} filter="url(#gsB24)" style={scr} />{[-30, 0, 30].map((k, i) => <path key={k} d={`M ${k - 30} 0 Q ${k} ${-120 - Math.sin(t * 0.8 + i) * 20} ${k + 30} 0 Z`} fill={i === 1 ? '#FFD23F' : '#FF8A1A'} stroke="#C8401A" strokeWidth={4} />)}<path d="M -70 10 L 70 -10 M -70 -10 L 70 10" stroke="#4A2A1A" strokeWidth={16} strokeLinecap="round" /></g>
    {[160, 360, 760, 940].map((x, i) => <g key={x}><Man x={x} feet={1080} s={1} mood="outback" t={t + i * 4} g={i % 2 ? 'stand' : 'point'} hat="none" flip={x > 540} ph={i} e="happy" /><ellipse cx={x + (x > 540 ? -70 : 70)} cy={1070} rx={50} ry={30} fill="#8A6A3A" stroke={INK} strokeWidth={5} /></g>)}
    <Txt x={540} y={400} s={100}>S-AU AȘEZAT</Txt>
  </g>
);
export const S23: S = ({ t }) => (   // "Au făcut sate": a village of round huts with fields and smoke
  <g>
    <Sky id="v23" mood="warm" sunX={820} sunY={560} />
    <Clouds mood="warm" t={t} y={520} o={0.7} />
    <path d="M -100 900 Q 540 840 1200 900 L 1200 1700 L -100 1700 Z" fill="#8A7A3A" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -100 ${930 + i * 40} L 1200 ${910 + i * 40}`} stroke="#A89A4A" strokeWidth={8} />)}
    <Hut x={200} base={980} s={0.7} t={t} /><Hut x={860} base={970} s={0.75} t={t + 20} /><Hut x={520} base={1100} s={1.05} t={t + 8} />
    <Hut x={680} base={930} s={0.5} t={t + 30} lit={false} />
    <Txt x={540} y={400} s={110}>SATE</Txt>
  </g>
);
export const S24: S = ({ t }) => (   // "ăștia sunt ai noștri": a family stands at a stone circle of graves at the edge of the village, pointing
  <g>
    <Sky id="f24" mood="warm" sunX={540} sunY={660} />
    <Rays x={540} y={660} t={t} o={0.18} n={8} spread={160} dir={90} color="#FFD27A" />
    <path d="M -100 960 L 1200 960 L 1200 1700 L -100 1700 Z" fill="#5A4A2A" />
    {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return <ellipse key={i} cx={620 + Math.cos(a) * 200} cy={1080 + Math.sin(a) * 60} rx={36} ry={30} fill="#8A8A8A" stroke={INK} strokeWidth={5} />; })}
    <ellipse cx={620} cy={1080} rx={120} ry={30} fill="#3A2A1A" />
    <Man x={200} feet={1120} s={1.3} mood="warm" t={t} g="point" hat="none" e="smug" />
    <Man x={330} feet={1120} s={0.9} mood="warm" t={t + 6} g="stand" hat="none" ph={1} e="neutral" />
    <Punch t={t - 3} lines={['AI NOȘTRI']} y={330} size={104} color={GOLD} />
  </g>
);
export const S25: S = ({ t }) => (   // "aici rămân!": worm's-eye: a standing stone hauled upright on ropes
  <g>
    <Sky id="r25" mood="outback" sunX={540} sunY={420} />
    <Rays x={540} y={420} t={t} o={0.22} n={10} spread={180} dir={90} color="#FFC46A" />
    <g transform={`translate(540 1300) rotate(${lerp(-38, 0, easeOut(clamp(t / 26)))})`}><path d="M -110 0 L -90 -700 Q 0 -780 90 -700 L 110 0 Z" fill="#8A7A6A" stroke={INK} strokeWidth={10} />{[0, 1, 2].map((i) => <path key={i} d={`M -60 ${-200 - i * 160} q 40 30 100 0`} stroke="#5A4A3A" strokeWidth={8} fill="none" />)}</g>
    <path d={`M 560 ${lerp(820, 640, easeOut(clamp(t / 26)))} L 1100 1100 M 520 ${lerp(820, 640, easeOut(clamp(t / 26)))} L -40 1100`} stroke="#C8A060" strokeWidth={10} />
    <Ground y={1300} c="#5A2414" />
    <Punch t={t - 6} lines={['AICI RĂMÂN!']} y={230} size={104} color={GOLD} />
  </g>
);
export const S26: S = ({ f, t }) => (   // "Și cuvântul? Cimitir vine din greacă": an open old dictionary with CIMITIR underlined
  <g>
    <BG c="#2A1E30" />
    <Glow x={540} y={780} r={560} kind="warm" o={0.35} />
    <g transform="translate(540 800) rotate(-3)">
      <path d="M -470 -330 Q -240 -380 0 -320 Q 240 -380 470 -330 L 470 330 Q 240 280 0 340 Q -240 280 -470 330 Z" fill="#F2E6C8" stroke={INK} strokeWidth={10} />
      <path d="M 0 -320 L 0 340" stroke="#B8A880" strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-430} y={-260 + i * 60} width={360 - (i % 3) * 40} height={14} fill="#B8AC90" />)}
      {Array.from({ length: 9 }, (_, i) => i === 3 || i === 4 ? null : <rect key={i} x={60} y={-260 + i * 60} width={360 - (i % 2) * 60} height={14} fill="#B8AC90" />)}
      <text x={240} y={-50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill={INK}>CIMITIR</text>
      <rect x={80} y={-30} width={lerp(0, 320, clamp(since(f, 'Cimitir') / 10))} height={12} fill={RED} />
    </g>
    <Txt x={540} y={360} s={96} c={GOLD}>DE UNDE VINE?</Txt>
    <circle cx={540 + Math.sin(t * 0.2) * 20} cy={300} r={0} />
  </g>
);
export const S27: S = ({ t }) => (   // "din greacă": a Greek temple on a hill at golden hour, the old word above it
  <g>
    <Sky id="g27" mood="warm" sunX={880} sunY={640} />
    <path d="M -100 1000 Q 540 900 1200 1000 L 1200 1700 L -100 1700 Z" fill="#8A6A3A" />
    <Temple x={540} base={1020} s={0.95} />
    <Cypress x={90} base={1030} h={420} /><Cypress x={990} base={1030} h={380} />
    <Txt x={540} y={340} s={74} c={GOLD}>KOIMETERION</Txt>
    <Txt x={540} y={430} s={52} c="#FFF8EA">(GREACĂ)</Txt>
  </g>
);
export const S28: S = ({ t }) => (   // "înseamnă: dormitor!": a giant bed with the word bursting above
  <g>
    <BG c="#1E1438" />
    <Rays x={540} y={760} t={t} o={0.22} n={12} spread={360} dir={90} color={PURP} />
    <g transform={`translate(540 960) scale(${popIn(t, 7)})`}>
      <rect x={-380} y={-60} width={760} height={140} rx={14} fill="#8A5A3A" stroke={INK} strokeWidth={9} />
      <rect x={-400} y={-260} width={70} height={340} rx={10} fill="#8A5A3A" stroke={INK} strokeWidth={9} />
      <path d="M -330 -60 L 360 -60 L 360 -140 Q 0 -180 -330 -140 Z" fill="#6A8ADA" stroke={INK} strokeWidth={8} />
      <ellipse cx={-230} cy={-160} rx={100} ry={44} fill="#F2EEE4" stroke={INK} strokeWidth={7} />
    </g>
    <Burst t={t - 2} text="DORMITOR" x={540} y={500} size={104} color="#8A4ADA" />
  </g>
);
export const S29: S = ({ t }) => (   // "Locul unde dormi": an ancient Greek asleep on a couch under a moonlit colonnade
  <g>
    <Sky id="l29" mood="night" moon sunX={780} sunY={420} />
    <Stars t={t} seed="l29" y1={600} />
    {[120, 380, 700, 960].map((x) => <rect key={x} x={x - 30} y={420} width={60} height={680} fill="#3A2E52" stroke={PURP} strokeWidth={4} />)}
    <rect x={-100} y={380} width={1300} height={50} fill="#3A2E52" stroke={PURP} strokeWidth={4} />
    <Ground y={1100} c="#1C142C" />
    <rect x={260} y={940} width={560} height={70} rx={20} fill="#C8A060" stroke={INK} strokeWidth={7} /><path d="M 260 940 Q 240 860 300 860 L 300 940 Z" fill="#C8A060" stroke={INK} strokeWidth={7} />
    {[300, 780].map((x) => <rect key={x} x={x - 12} y={1010} width={24} height={90} fill="#8A6A3A" stroke={INK} strokeWidth={5} />)}
    <Sleeper x={560} y={950} s={1} t={t} c="#F2EEE4" skin="#E0A880" />
    <Zzz x={380} y={840} t={t} />
    <Txt x={540} y={340} s={80} c="#EAF2FF">LOCUL UNDE DORMI</Txt>
  </g>
);
export const S30: S = ({ t }) => (   // "Grecii ziceau că morții doar dorm": a carved grave stele, a sleeping soul rising softly from it
  <g>
    <BG c="#16122A" />
    <Glow x={540} y={760} r={560} kind="cool" o={0.35} />
    <g transform="translate(540 1180)"><path d="M -230 0 L -200 -720 L 200 -720 L 230 0 Z" fill="#D8D0C0" stroke={INK} strokeWidth={10} /><path d="M -240 -720 L 0 -830 L 240 -720 Z" fill="#D8D0C0" stroke={INK} strokeWidth={10} />
      <rect x={-160} y={-620} width={320} height={420} fill="#C0B8A8" stroke={INK} strokeWidth={6} />
      <g transform="translate(0 -400) scale(0.55)"><Sleeper x={20} y={60} s={1} t={0} c="#D8D0C0" skin="#D8D0C0" /></g>
      {[0, 1, 2].map((i) => <rect key={i} x={-140} y={-160 + i * 40} width={280 - i * 50} height={14} fill="#9A9284" />)}</g>
    <g opacity={0.55 + 0.2 * Math.sin(t * 0.2)} transform={`translate(560 ${560 - t * 1.4})`} filter="url(#gsB6)"><Sleeper x={0} y={0} s={0.8} t={t} c="#C9E8FF" skin="#C9E8FF" /></g>
    <Txt x={540} y={300} s={86} c="#9FE3FF">DOAR DORM</Txt>
  </g>
);
export const S31: S = ({ t }) => <MascotShot t={t} pose="thumbs" id="m31" line="FRUMOS, NU?" />;
export const S32: S = ({ t }) => (   // "Romanii erau mai practici": Rome skyline: arches, an aqueduct, red roofs, an SPQR banner
  <g>
    <Sky id="r32" mood="noon" sunX={240} sunY={460} />
    <Clouds mood="noon" t={t} y={480} o={0.7} />
    <g fill="#C89A6A" stroke={INK} strokeWidth={6}>{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-60 + i * 180} 860 L ${-60 + i * 180} 700 L ${120 + i * 180} 700 L ${120 + i * 180} 860 L ${90 + i * 180} 860 L ${90 + i * 180} 780 Q ${30 + i * 180} 720 ${-30 + i * 180} 780 L ${-30 + i * 180} 860 Z`} />)}</g>
    <rect x={-100} y={660} width={1300} height={40} fill="#B88A5A" stroke={INK} strokeWidth={6} />
    <Temple x={300} base={1080} s={0.5} c="#EDE6D6" /><Temple x={800} base={1100} s={0.45} c="#EDE6D6" n={5} />
    {[[540, 1060, 140], [960, 1120, 120], [80, 1120, 130]].map(([x, b, w], i) => <g key={i}><rect x={x - w / 2} y={b - 160} width={w} height={160} fill="#E8C8A0" stroke={INK} strokeWidth={5} /><path d={`M ${x - w / 2 - 14} ${b - 160} L ${x} ${b - 210} L ${x + w / 2 + 14} ${b - 160} Z`} fill="#B8482A" stroke={INK} strokeWidth={5} /></g>)}
    <Ground y={1100} c="#7A5A3A" />
    <g transform={`translate(540 500) rotate(${Math.sin(t * 0.15) * 3})`}><rect x={-120} y={-80} width={240} height={150} fill="#A8282A" stroke={INK} strokeWidth={7} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill={GOLD}>SPQR</text><line x1={0} y1={-80} x2={0} y2={-160} stroke="#C8A040" strokeWidth={10} /></g>
    <Txt x={540} y={300} s={100}>ROMANII</Txt>
  </g>
);
export const S33: S = ({ t }) => (   // "Lege:": a bronze law tablet, NICIUN MORT ÎN ORAȘ stamped
  <g>
    <BG c="#2A1A10" />
    <Glow x={540} y={760} r={520} kind="warm" o={0.35} />
    <g transform={`translate(540 780) rotate(-2) scale(${popIn(t, 6)})`}>
      <rect x={-360} y={-380} width={720} height={760} rx={16} fill="#B07A3A" stroke={INK} strokeWidth={10} />
      <rect x={-330} y={-350} width={660} height={700} rx={10} fill="#C88E48" />
      {[[-300, -320], [300, -320], [-300, 320], [300, 320]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#6A4A22" />)}
      <text y={-230} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={86} fill="#4A2A12">LEX</text>
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-260} y={-160 + i * 56} width={520 - (i % 2) * 90} height={16} fill="#8A5A2A" />)}
    </g>
    <Stamp t={t - 6} x={540} y={900} text="NICIUN MORT ÎN ORAȘ" size={58} rot={-8} />
    <Txt x={540} y={300} s={100} c={GOLD}>LEGE</Txt>
  </g>
);
export const S34: S = ({ t }) => (   // "niciun mort în oraș!": at the city gate a legionary blocks a funeral bier
  <g>
    <Sky id="b34" mood="noon" sunX={860} sunY={420} />
    <g fill="#C8A878" stroke={INK} strokeWidth={8}><rect x={-100} y={420} width={420} height={760} /><rect x={760} y={420} width={440} height={760} /><rect x={-100} y={380} width={1300} height={120} /></g>
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-90 + i * 110} y={340} width={60} height={50} fill="#C8A878" stroke={INK} strokeWidth={6} />)}
    <path d="M 320 1180 L 320 640 Q 540 470 760 640 L 760 1180 Z" fill="#3A2A20" />
    <Ground y={1180} c="#8A6A44" />
    <Ancient x={560} feet={1200} s={1.05} c="#B83A2A" helm arm={0.4} />
    <line x1={640} y1={1200} x2={700} y2={600} stroke="#6A4A2A" strokeWidth={12} /><path d="M 700 600 L 685 560 L 720 600 Z" fill="#AAA" stroke={INK} strokeWidth={4} />
    <g transform="translate(220 1000)"><rect x={-200} y={-30} width={400} height={30} fill="#6A4A2A" stroke={INK} strokeWidth={5} /><path d="M -160 -30 Q 0 -110 160 -30 Z" fill="#E8E0D0" stroke={INK} strokeWidth={5} /></g>
    <Ancient x={60} feet={1200} s={0.85} c="#8A7A6A" carry /><Ancient x={380} feet={1200} s={0.85} c="#8A7A6A" carry flip />
    <Burst t={t - 4} text="STOP!" x={600} y={330} size={90} color={RED} />
  </g>
);
export const S35: S = ({ t }) => (   // "Toți afară": seen from outside, the bier carried out through the gate, the walls behind
  <g>
    <Sky id="o35" mood="warm" sunX={260} sunY={520} />
    <g fill="#B8946A" stroke={INK} strokeWidth={6}><rect x={-100} y={620} width={1300} height={400} /></g>
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-80 + i * 90} y={580} width={50} height={46} fill="#B8946A" stroke={INK} strokeWidth={5} />)}
    <path d="M 440 1020 L 440 800 Q 540 720 640 800 L 640 1020 Z" fill="#2A1E16" />
    <Ground y={1020} c="#6A5232" />
    <path d="M 540 1020 L 200 1700 L 880 1700 Z" fill="#7A6242" />
    <g transform={`translate(${lerp(540, 600, clamp(t / 40))} ${lerp(1060, 1200, clamp(t / 40))}) scale(${lerp(0.6, 1.1, clamp(t / 40))})`}>
      <Ancient x={-180} feet={0} s={0.9} c="#7A6A5A" carry /><Ancient x={180} feet={0} s={0.9} c="#7A6A5A" carry flip />
      <rect x={-260} y={-280} width={520} height={30} fill="#6A4A2A" stroke={INK} strokeWidth={5} /><path d="M -200 -280 Q 0 -360 200 -280 Z" fill="#E8E0D0" stroke={INK} strokeWidth={5} />
    </g>
    <Txt x={540} y={400} s={110}>AFARĂ!</Txt>
  </g>
);
export const S36: S = ({ t }) => (   // "pe marginea drumului": the old road running to the horizon, tombs and cypresses on both sides
  <g>
    <Sky id="a36" mood="outback" sunX={540} sunY={760} />
    <Rays x={540} y={760} t={t} o={0.2} n={9} spread={160} dir={-90} color="#FFC46A" />
    <Ground y={800} c="#8A5A34" />
    <path d="M 520 800 L 560 800 L 980 1700 L 100 1700 Z" fill="#A89A8A" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${540 - (20 + i * 50)} ${820 + i * 90} L ${540 + 20 + i * 50} ${820 + i * 90}`} stroke="#7A6E62" strokeWidth={4 + i} />)}
    {[0, 1, 2, 3, 4].map((i) => { const k = (i + 1) / 5, y = 800 + k * k * 500, dx = 40 + k * 380; return <g key={i}><Tomb x={540 - dx - 40} base={y} w={60 + k * 120} h={80 + k * 180} c="#D8C8B0" /><Tomb x={540 + dx + 40} base={y} w={60 + k * 120} h={80 + k * 180} c="#D8C8B0" /><Cypress x={540 - dx - 150 * k - 60} base={y} h={160 + k * 300} /><Cypress x={540 + dx + 150 * k + 60} base={y} h={160 + k * 300} /></g>; })}
    <Txt x={540} y={380} s={62}>PE MARGINEA DRUMULUI</Txt>
  </g>
);
export const S37: S = ({ t }) => (   // "Intrai în Roma printre morminte": a chariot races past the tombs, ground level, motion streaks
  <g>
    <Sky id="c37" mood="warm" sunX={900} sunY={600} />
    <Ground y={1040} c="#8A6A44" />
    {[0, 1, 2, 3].map((i) => { const x = ((1200 - t * 22 + i * 340) % 1500) - 200; return <g key={i}><Tomb x={x} base={1040} w={180} h={300} c="#D8C8B0" text="D·M" /><Cypress x={x + 140} base={1040} h={420} /></g>; })}
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={980 + i * 30} x2={1080} y2={980 + i * 30} stroke="#FFF" strokeOpacity={0.15} strokeWidth={4} strokeDasharray="120 200" strokeDashoffset={t * 40 + i * 50} />)}
    <g transform="translate(540 1120)">
      <g transform={`rotate(${t * 20})`}><circle r={80} fill="none" stroke={INK} strokeWidth={14} /><circle r={80} fill="none" stroke="#C8A040" strokeWidth={8} />{[0, 45, 90, 135].map((a) => <line key={a} x1={-76} x2={76} transform={`rotate(${a})`} stroke="#C8A040" strokeWidth={6} />)}</g>
      <path d="M -40 -40 L -40 -170 Q 60 -170 120 -60 L 120 -40 Z" fill="#A8282A" stroke={INK} strokeWidth={7} />
      <Ancient x={20} feet={-60} s={0.8} c="#E8E0D0" helm arm={0.3} />
      <g transform="translate(330 -60)"><ellipse cx={0} cy={-80} rx={130} ry={60} fill="#5A3A2A" stroke={INK} strokeWidth={6} /><path d="M 90 -110 L 170 -220 L 200 -190 L 140 -80 Z" fill="#5A3A2A" stroke={INK} strokeWidth={6} />{[-80, -40, 60, 100].map((k, i) => <line key={k} x1={k} y1={-40} x2={k + Math.sin(t * 0.9 + i * 1.6) * 40} y2={60} stroke="#5A3A2A" strokeWidth={18} strokeLinecap="round" />)}</g>
    </g>
    <Txt x={540} y={380} s={110} c={GOLD}>ROMA →</Txt>
  </g>
);
export const S38: S = ({ t }) => (   // "ca pe autostradă printre panouri publicitare": a modern night highway, billboards selling tombs
  <g>
    <Sky id="h38" mood="night" sunX={540} sunY={760} />
    <City mood="night" />
    <Ground y={980} c="#1A1626" />
    <path d="M 500 980 L 580 980 L 1100 1700 L -20 1700 Z" fill="#2A2638" />
    {Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.04 + i / 6) % 1); return <rect key={i} x={536 - k * 10} y={990 + k * k * 700} width={8 + k * 20} height={20 + k * 80} fill="#FFE2A0" />; })}
    {[[290, 860, 0.85, 'MORMÂNT', '-50%'], [800, 900, 0.7, 'CRIPTĂ LUX', 'NOU!']].map(([x, y, s, a, b], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-10} y={0} width={20} height={260} fill="#4A4A5A" /><rect x={-200} y={-240} width={400} height={240} rx={8} fill="#F2EEE4" stroke={INK} strokeWidth={8} />
        <circle cx={0} cy={-120} r={180} fill="#FFE2A0" opacity={0.25} filter="url(#gsB24)" style={scr} />
        <Tomb x={-110} base={-40} w={90} h={130} c="#8A8698" /><text x={60} y={-140} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={INK}>{a}</text><text x={60} y={-80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={48} fill={RED}>{b}</text></g>))}
    <Txt x={540} y={360} s={90} c={GOLD}>AUTOSTRADĂ</Txt>
  </g>
);
export const S39: S = ({ t }) => (   // "Apoi vine creștinismul": a church on a hill, sunrise rays fanning behind the cross
  <g>
    <Sky id="c39" mood="warm" sunX={540} sunY={620} />
    <Rays x={540} y={620} t={t} o={0.3} n={12} spread={220} dir={-90} color="#FFE2A0" />
    <path d="M -100 1060 Q 540 960 1200 1060 L 1200 1700 L -100 1700 Z" fill="#3A2A20" />
    <Church x={540} base={1040} s={0.95} t={t} c="#6A5A50" />
    <Txt x={540} y={300} s={86}>CREȘTINISMUL</Txt>
  </g>
);
export const S40: S = ({ t }) => (   // "lângă biserică": bird's-eye: the church roof in the middle, graves packed all around inside a wall
  <g>
    <BG c="#2E3A2A" />
    <rect x={80} y={380} width={920} height={860} rx={20} fill="#3E4A36" stroke="#8A8A7A" strokeWidth={20} />
    <g transform="translate(540 800)"><path d="M -160 -260 L 160 -260 L 160 260 L -160 260 Z" fill="#6A4A3A" stroke={INK} strokeWidth={8} /><path d="M 0 -260 L 0 260" stroke={INK} strokeWidth={6} /><path d="M -160 -260 L 0 -320 L 160 -260" fill="#5A3A2A" stroke={INK} strokeWidth={6} /><rect x={-50} y={-430} width={100} height={110} fill="#5A3A2A" stroke={INK} strokeWidth={6} /><path d="M -20 -380 L 20 -380 M 0 -400 L 0 -360" stroke={GOLD} strokeWidth={10} /></g>
    {Array.from({ length: 34 }, (_, i) => { const x = 140 + (i % 6) * 156 + (Math.floor(i / 6) % 2) * 20, y = 430 + Math.floor(i / 6) * 140; if (x > 330 && x < 750 && y > 330 && y < 1100) return null; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-34} y={-50} width={68} height={100} rx={6} fill="#5A6A4A" stroke={INK} strokeWidth={4} /><path d="M 0 -40 L 0 0 M -16 -26 L 16 -26" stroke="#E8E0D0" strokeWidth={8} /></g>; })}
    <Txt x={540} y={320} s={92} c={GOLD}>LÂNGĂ BISERICĂ</Txt>
  </g>
);
export const S41: S = ({ t }) => (   // "cât mai aproape de altar": inside, candlelit, ghosts jostling in line toward the altar
  <g>
    <BG c="#1E1418" />
    <path d="M 240 300 L 240 1200 L 840 1200 L 840 300 Q 540 120 240 300 Z" fill="#3A2A26" />
    <g transform="translate(540 760)"><rect x={-140} y={0} width={280} height={160} fill="#C8A060" stroke={INK} strokeWidth={7} /><path d="M 0 -300 L 0 -60 M -80 -220 L 80 -220" stroke={GOLD} strokeWidth={22} strokeLinecap="round" /><circle cy={-200} r={180} fill="#FFD27A" opacity={0.3} filter="url(#gsB24)" style={scr} /></g>
    {[-110, 110].map((k) => <g key={k} transform={`translate(${540 + k} 740)`}><rect x={-10} y={0} width={20} height={60} fill="#F2EEE4" /><path d={`M 0 ${-30 - Math.sin(t * 0.8 + k) * 6} Q 10 -10 0 0 Q -10 -10 0 ${-30 - Math.sin(t * 0.8 + k) * 6} Z`} fill="#FFC23A" /></g>)}
    {Array.from({ length: 7 }, (_, i) => { const x = i % 2 ? 540 + 120 + i * 40 : 540 - 120 - i * 40, y = 1000 + i * 40, s = 0.6 + i * 0.08; return (
      <g key={i} transform={`translate(${x + Math.sin(t * 0.5 + i) * 10} ${y}) scale(${s})`} opacity={0.75}><path d="M -70 0 L -70 -170 Q 0 -260 70 -170 L 70 0 L 40 -20 L 10 0 L -20 -20 L -50 0 Z" fill="#E8F0FF" stroke="#9FB0D0" strokeWidth={5} /><circle cx={-22} cy={-160} r={9} fill={INK} /><circle cx={22} cy={-160} r={9} fill={INK} /><ellipse cx={0} cy={-120} rx={12} ry={16} fill={INK} /></g>); })}
    <Punch t={t - 3} lines={['CÂT MAI APROAPE']} y={230} size={84} color={GOLD} />
  </g>
);
export const S42: S = ({ t }) => <MascotShot t={t} pose="facepalm" id="m42" line="PROBLEMA..." lineC={RED} />;
export const S43: S = ({ t }) => (   // "locul se termină!": crosses crammed in on top of each other, a gravedigger shrugs, sign LOCURI: 0
  <g>
    <Sky id="p43" mood="cold" sunX={300} sunY={420} />
    <Ground y={960} c="#2A3020" />
    {Array.from({ length: 26 }, (_, i) => <Cross key={i} x={40 + (i % 13) * 82 + (i > 12 ? 40 : 0)} base={i > 12 ? 1120 : 980} h={150 + random(`x${i}`) * 90} c={i % 2 ? '#4A3A2A' : '#5A4A3A'} tilt={(random(`t${i}`) - 0.5) * 30} />)}
    <Man x={800} feet={1240} s={1.2} mood="cold" t={t} g="shock" hat="cap" e="shock" />
    <g transform="translate(260 1140) rotate(-6)"><rect x={-8} y={-40} width={16} height={160} fill="#5A3A22" /><rect x={-150} y={-150} width={300} height={120} fill="#F2EEE4" stroke={INK} strokeWidth={7} /><text y={-72} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill={RED}>LOCURI: 0</text></g>
    <Txt x={540} y={360} s={100} c="#EAF2FF">PLIN!</Txt>
  </g>
);
export const S44: S = ({ t }) => (   // "La Paris": 1780 rooftops at night: mansard roofs, chimneys, smoke, a church tower
  <g>
    <Sky id="p44" mood="night" moon sunX={820} sunY={380} />
    <Stars t={t} seed="p44" y1={600} />
    {[[-40, 860, 260], [200, 820, 240], [420, 880, 220], [620, 800, 260], [860, 850, 260]].map(([x, y, w], i) => (
      <g key={i}><rect x={x} y={y} width={w} height={1300 - y} fill={['#3A2E52', '#2E2444', '#34284A', '#2A2040', '#3A2E52'][i]} stroke={PURP} strokeWidth={3} />
        <path d={`M ${x - 10} ${y} L ${x + 30} ${y - 90} L ${x + w - 30} ${y - 90} L ${x + w + 10} ${y} Z`} fill="#22183A" stroke={PURP} strokeWidth={3} />
        {[0, 1].map((k) => <rect key={k} x={x + 40 + k * (w - 120)} y={y - 70} width={40} height={50} fill="#FFD27A" opacity={0.85} />)}
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={x + 30 + (k % 3) * (w / 3)} y={y + 50 + Math.floor(k / 3) * 140} width={w / 3 - 40} height={80} fill={random(`pw${i}${k}`) < 0.5 ? '#FFD27A' : '#1A1430'} />)}
        <rect x={x + w / 2} y={y - 150} width={40} height={70} fill="#2A2040" stroke={PURP} strokeWidth={3} /><Smoke x={x + w / 2 + 20} y={y - 160} t={t + i * 9} s={0.5} c="#6A5A7A" /></g>))}
    <Txt x={540} y={360} s={120} c={GOLD}>PARIS</Txt>
  </g>
);
export const S45: S = ({ t }) => (   // "atât de plin": a heap of bones and crosses spilling higher than the cemetery wall
  <g>
    <Sky id="i45" mood="danger" sunX={540} sunY={500} />
    <rect x={-100} y={880} width={1300} height={240} fill="#6A4A3A" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-100 + i * 100} y={880} width={100} height={40} fill="none" stroke={INK} strokeWidth={3} />)}
    <Bones x={540} y={900} w={900} n={46} seed="h45" s={1.1} />
    {[300, 520, 760].map((x, i) => <Cross key={x} x={x} base={720 - i * 20} h={160} tilt={(i - 1) * 18} />)}
    <Ground y={1120} c="#2A1010" />
    <Txt x={540} y={340} s={100} c="#FFE0C0">PREA PLIN</Txt>
  </g>
);
export const S46: S = ({ t }) => (
  <g><BG c="#2A1018" /><Rays x={540} y={300} t={t} o={0.16} n={8} spread={120} dir={90} color="#FF5A4A" /><Calendar t={t} day="30" month="MAI" year="1780" x={540} y={700} /></g>
);
export const S47: S = ({ t }) => (   // "peretele unei pivnițe": a cellar with barrels, the back wall bulging and cracking
  <g>
    <BG c="#1E1612" />
    <Glow x={300} y={800} r={400} kind="warm" o={0.4} />
    <g transform={`translate(540 760) scale(${1 + Math.sin(t * 1.3) * 0.004})`}>
      {Array.from({ length: 48 }, (_, i) => <rect key={i} x={-480 + (i % 8) * 120 + (Math.floor(i / 8) % 2) * 60} y={-420 + Math.floor(i / 8) * 90} width={112} height={82} fill={['#6A4A3A', '#5E4232', '#72503E'][i % 3]} stroke={INK} strokeWidth={4} />)}
      <path d={`M 40 -380 L ${10 + t} -200 L 80 -60 L 20 120 L ${60 + t * 0.5} 300`} stroke={INK} strokeWidth={8 + t * 0.3} fill="none" />
      <path d="M 80 -60 L 200 -10 M 20 120 L -120 180" stroke={INK} strokeWidth={6} fill="none" />
    </g>
    {[200, 380].map((x, i) => <g key={x} transform={`translate(${x} 1100)`}><ellipse rx={90} ry={120} fill="#7A4A2A" stroke={INK} strokeWidth={7} /><path d="M -90 -40 L 90 -40 M -90 40 L 90 40" stroke="#4A3A2A" strokeWidth={10} /></g>)}
    <g transform="translate(860 960)"><rect x={-20} y={-30} width={40} height={60} fill="#F2EEE4" /><path d={`M 0 ${-60 - Math.sin(t * 0.8) * 6} Q 12 -40 0 -30 Q -12 -40 0 ${-60 - Math.sin(t * 0.8) * 6} Z`} fill="#FFC23A" /><circle cy={-40} r={120} fill="#FFC870" opacity={0.3} filter="url(#gsB24)" style={scr} /></g>
    <Txt x={540} y={300} s={92} c="#FFE0C0">PIVNIȚA</Txt>
  </g>
);
export const S48: S = ({ t }) => (   // "s-a dărâmat de la greutatea morților": the wall bursts, bricks and bones avalanche in
  <g>
    <BG c="#140C0A" />
    {Array.from({ length: 22 }, (_, i) => { const k = clamp(t / 20), a = random(`ba${i}`) * Math.PI - Math.PI, sp = 200 + random(`bs${i}`) * 500; return <rect key={i} x={540 + Math.cos(a) * sp * k - 50} y={700 + Math.sin(a) * sp * k * 0.6 + k * k * 400} width={100} height={70} fill="#6A4A3A" stroke={INK} strokeWidth={4} transform={`rotate(${t * 8 + i * 40} ${540 + Math.cos(a) * sp * k} ${700 + k * k * 400})`} />; })}
    <g transform={`translate(0 ${lerp(-300, 0, easeOut(clamp(t / 14)))})`}><Bones x={540} y={1250} w={1200} n={60} seed="w48" s={1.2} /></g>
    <Burst t={t - 2} text="BUUM!" x={540} y={360} size={120} color={RED} />
  </g>
);
export const S49: S = ({ t }) => (   // "Așa că francezii": townsfolk in the street pinching their noses, green stink drifting
  <g>
    <Sky id="f49" mood="noon" sunX={760} sunY={420} />
    <City mood="noon" />
    <Street mood="noon" y={1240} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${100 + i * 180} 1000 q 30 -60 0 -120 q -30 -60 0 -120`} stroke="#7AC86A" strokeWidth={10} fill="none" opacity={0.6} transform={`translate(0 ${-((t * 3 + i * 30) % 120)})`} />)}
    <Crowd mood="noon" t={t} n={5} x0={100} x1={980} feet={1250} s={1.05} g="nose" seed={4} e="disgust" />
    <Txt x={540} y={380} s={96}>FRANCEZII</Txt>
  </g>
);
export const S50: S = ({ t }) => (   // "au mutat oasele noaptea, cu căruțele": a night procession of bone carts by torchlight
  <g>
    <Sky id="c50" mood="night" moon sunX={240} sunY={360} />
    <Stars t={t} seed="c50" y1={600} />
    <City mood="night" shift={60} />
    <Ground y={1040} c="#140E20" />
    <Cart x={lerp(300, 380, clamp(t / 50))} y={1120} s={1.3} t={t} seed="c1" />
    <Cart x={lerp(-260, -140, clamp(t / 50))} y={1040} s={0.6} t={t} seed="c2" />
    <Torch x={980} y={1060} t={t} s={1.1} />
    <Txt x={540} y={380} s={96} c={PURP}>NOAPTEA</Txt>
  </g>
);
export const S51: S = ({ t }) => (   // "sub oraș": cross-section: the street on top, tunnels underneath, bones tipped down a shaft
  <g>
    <BG c="#2A2030" />
    <Sky id="u51" mood="night" sunX={900} sunY={200} />
    {[[-20, 300], [300, 260], [640, 320]].map(([x, h], i) => <rect key={i} x={x} y={560 - h} width={300} height={h} fill="#3A2E52" stroke={PURP} strokeWidth={3} />)}
    <rect x={-100} y={560} width={1300} height={1200} fill="#5A4432" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M -100 ${620 + i * 70} Q 540 ${600 + i * 70} 1200 ${630 + i * 70}`} stroke="#4A3626" strokeWidth={6} fill="none" />)}
    <rect x={480} y={560} width={120} height={360} fill="#1A120C" />
    <path d="M 60 940 L 1020 940 L 1020 1180 L 60 1180 Z" fill="#1A120C" />
    <path d="M 60 940 Q 540 860 1020 940" fill="#1A120C" />
    {Array.from({ length: 10 }, (_, i) => { const k = ((t * 3 + i * 14) % 90) / 90; return <Bone key={i} x={540 + Math.sin(i * 3) * 30} y={600 + k * 420} s={0.6} rot={t * 10 + i * 40} />; })}
    <Bones x={540} y={1170} w={700} n={20} seed="u51" s={0.8} />
    <Txt x={540} y={340} s={100} c={GOLD}>SUB ORAȘ</Txt>
  </g>
);
export const S52: S = ({ t }) => (   // "Catacombele!": a torchlit tunnel whose walls are stacked skulls and bones in patterns
  <g>
    <BG c="#120C0A" />
    {Array.from({ length: 7 }, (_, row) => Array.from({ length: 9 }, (_, c) => (row % 3 === 1 ? <Skull key={`${row}${c}`} x={60 + c * 120} y={420 + row * 130} s={1.1} /> : <Bone key={`${row}${c}`} x={60 + c * 120} y={420 + row * 130} s={1.05} rot={90} />)))}
    <path d="M 340 1400 L 340 760 Q 540 560 740 760 L 740 1400 Z" fill="#0A0606" />
    <Torch x={540} y={900} t={t} s={1.3} />
    <rect x={-100} y={-100} width={1300} height={2000} fill="#000" opacity={0.25} />
    <Txt x={540} y={300} s={96} c={GOLD}>CATACOMBELE</Txt>
  </g>
);
export const S53: S = ({ t }) => (   // "Milioane de schelete.": skulls raining down a dark purple screen
  <g>
    <BG c="#1E0E24" />
    {Array.from({ length: 26 }, (_, i) => { const x = random(`m${i}`) * W, y = -200 - random(`n${i}`) * 900 + t * (14 + random(`v${i}`) * 8); return <Skull key={i} x={x} y={Math.min(1500, y)} s={0.9 + random(`s${i}`) * 0.6} rot={t * 5 + i * 30} />; })}
    <Burst t={t - 2} text="MILIOANE" x={540} y={620} size={100} color="#8A4ADA" />
  </g>
);
export const S54: S = ({ t }) => (
  <g><BG c="#1E2A1A" /><Rays x={540} y={300} t={t} o={0.16} n={8} spread={120} dir={90} color="#B8F0A0" /><Calendar t={t} day="21" month="MAI" year="1804" x={540} y={700} /></g>
);
export const S55: S = ({ t }) => (   // "cimitirul modern": a garden cemetery on a green hill at sunrise: trees, winding paths, tombs, a chapel
  <g>
    <Sky id="m55" mood="warm" sunX={820} sunY={540} />
    <Clouds mood="warm" t={t} y={480} o={0.7} />
    <path d="M -100 860 Q 540 720 1200 860 L 1200 1700 L -100 1700 Z" fill="#4A7A3A" />
    <path d="M 540 760 C 300 880 800 960 460 1080 C 200 1180 700 1260 540 1400" stroke="#D8C8A0" strokeWidth={40} fill="none" />
    <g transform="translate(560 780) scale(0.35)"><Church x={0} base={0} t={t} c="#C8C0B0" /></g>
    <Tree x={140} base={1000} s={0.9} /><Tree x={940} base={980} s={1} /><Tree x={760} base={880} s={0.6} c="#3A6A3A" /><Tree x={300} base={880} s={0.55} c="#3A6A3A" />
    {[[260, 1080], [380, 1000], [700, 1060], [820, 1140], [240, 1220], [860, 1260]].map(([x, b], i) => <Tomb key={i} x={x} base={b} w={70} h={100} c="#D8D0C0" />)}
    <Txt x={540} y={360} s={76} c={GOLD}>CIMITIRUL MODERN</Txt>
  </g>
);
export const S56: S = ({ t }) => (   // "și statui": low angle on a weeping angel statue against the sky
  <g>
    <Sky id="s56" mood="warm" sunX={760} sunY={400} />
    <Rays x={760} y={400} t={t} o={0.2} n={8} spread={140} dir={90} color="#FFE2A8" />
    <g transform="translate(540 1300)" fill="#BDB6AA" stroke={INK} strokeWidth={8}>
      <rect x={-200} y={-200} width={400} height={200} /><path d="M -120 -200 L -90 -620 L 90 -620 L 120 -200 Z" />
      <path d="M -90 -560 Q -380 -760 -300 -400 Q -200 -480 -90 -480 Z" /><path d="M 90 -560 Q 380 -760 300 -400 Q 200 -480 90 -480 Z" />
      <circle cy={-690} r={70} /><path d="M -30 -650 Q 0 -640 30 -650" fill="none" /><ellipse cy={-790} rx={80} ry={20} fill="none" stroke={GOLD} strokeWidth={8} />
    </g>
    <Txt x={540} y={300} s={100}>STATUI</Txt>
  </g>
);
export const S57: S = ({ t }) => (   // "Père Lachaise": the wrought-iron gate with its name, morning light through it
  <g>
    <Sky id="g57" mood="noon" sunX={540} sunY={720} />
    <Rays x={540} y={720} t={t} o={0.25} n={10} spread={160} dir={-90} color="#FFE2A8" />
    <Ground y={1120} c="#5A6A4A" />
    <rect x={80} y={420} width={140} height={720} fill="#B8B0A0" stroke={INK} strokeWidth={8} /><rect x={860} y={420} width={140} height={720} fill="#B8B0A0" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, i) => <g key={i}><line x1={240 + i * 54} y1={1120} x2={240 + i * 54} y2={i < 6 ? 640 - i * 20 : 640 - (11 - i) * 20} stroke="#1A1A22" strokeWidth={10} /><path d={`M ${232 + i * 54} ${i < 6 ? 640 - i * 20 : 640 - (11 - i) * 20} l 8 -24 l 8 24`} fill="#1A1A22" /></g>)}
    <path d="M 220 560 Q 540 380 860 560" stroke="#1A1A22" strokeWidth={12} fill="none" />
    <g transform={`translate(540 500) scale(${popIn(t - 4, 7)})`}><rect x={-330} y={-70} width={660} height={120} rx={12} fill="#1A1A22" stroke={GOLD} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={68} fill={GOLD}>PÈRE LACHAISE</text></g>
    <Txt x={540} y={300} s={66}>PARIS, 1804</Txt>
  </g>
);
export const S58: S = ({ t }) => (   // "Nimeni nu voia": the brand-new cemetery empty, a crow on a tomb, a tumbleweed rolling past
  <g>
    <Sky id="e58" mood="noon" sunX={300} sunY={460} />
    <Ground y={1000} c="#6A7A4A" />
    <path d="M 540 1000 L 300 1700 L 780 1700 Z" fill="#C8B890" />
    <Tomb x={300} base={1080} w={140} h={200} c="#E8E0D0" /><Tomb x={800} base={1060} w={120} h={180} c="#E8E0D0" />
    <g transform="translate(800 880)"><ellipse cx={0} cy={0} rx={40} ry={26} fill="#1A1A1A" /><circle cx={34} cy={-20} r={18} fill="#1A1A1A" /><path d="M 50 -20 L 72 -14 L 50 -10 Z" fill="#E8A030" /><circle cx={38} cy={-24} r={4} fill="#FFF" /></g>
    <g transform={`translate(${lerp(-150, 1250, clamp(t / 70))} 1110) rotate(${t * 12})`}><circle r={60} fill="none" stroke="#A08A5A" strokeWidth={8} strokeDasharray="20 10" /><circle r={36} fill="none" stroke="#A08A5A" strokeWidth={6} strokeDasharray="14 8" /></g>
    <Punch t={t - 3} lines={['0 CLIENȚI']} y={330} size={110} color={RED} />
  </g>
);
export const S59: S = ({ t }) => (   // "Era prea departe!": a tiny man trudging a long road; the city far on the horizon behind
  <g>
    <Sky id="d59" mood="outback" sunX={540} sunY={760} />
    <g opacity={0.6}><City mood="outback" shift={0} /></g>
    <Ground y={880} c="#8A6A3A" />
    <path d="M 530 880 L 550 880 L 760 1700 L 320 1700 Z" fill="#C8A878" />
    <Man x={560} feet={1260} s={0.9} mood="outback" t={t} g="run" hat="bowler" e="sad" />
    {[0, 1, 2].map((i) => <circle key={i} cx={600 + i * 10} cy={980 - ((t * 2 + i * 10) % 30)} r={6} fill="#9FE3FF" />)}
    <g transform="translate(220 1060)"><rect x={-8} y={0} width={16} height={180} fill="#5A3A22" /><path d="M -140 -30 L 100 -30 L 140 20 L 100 70 L -140 70 Z" fill="#F2EEE4" stroke={INK} strokeWidth={6} /><text x={-10} y={36} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={INK}>PARIS 5 KM</text></g>
    <Txt x={540} y={380} s={100}>PREA DEPARTE!</Txt>
  </g>
);
export const S60: S = ({ t }) => <MascotShot t={t} pose="scheming" id="m60" line="CE-AU FĂCUT?" />;
export const S61: S = ({ t }) => (   // "doi scriitori celebri": two coffins carried in under a spotlight, quills on the lids, stars
  <g>
    <BG c="#1A1228" />
    <path d="M 540 -100 L 160 1300 L 920 1300 Z" fill="#FFF2C8" opacity={0.18} filter="url(#gsB12)" />
    <Coffin x={330} y={860} s={1} rot={-6} quill /><Coffin x={760} y={940} s={1} rot={5} c="#5A3220" quill />
    {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + t * 0.03; return <path key={i} transform={`translate(${540 + Math.cos(a) * 420} ${880 + Math.sin(a) * 280}) scale(${0.6 + 0.3 * Math.sin(t * 0.3 + i)})`} d="M 0 -30 L 9 -9 L 30 -9 L 13 5 L 19 28 L 0 14 L -19 28 L -13 5 L -30 -9 L -9 -9 Z" fill={GOLD} />; })}
    <Punch t={t - 3} lines={['2 SCRIITORI', 'CELEBRI']} y={260} size={90} color={GOLD} />
  </g>
);
export const S62: S = ({ t }) => (   // "ca reclamă": a pasted-up street poster: VINO LÂNGĂ VEDETE!
  <g>
    <BG c="#3A2A20" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i % 5) * 230 - 60} y={300 + Math.floor(i / 5) * 200} width={220} height={190} fill="#4A362A" stroke="#2A1E16" strokeWidth={4} />)}
    <g transform={`translate(540 800) rotate(-3) scale(${popIn(t, 6)})`}>
      <rect x={-380} y={-460} width={760} height={920} fill="#F2E2B8" stroke={INK} strokeWidth={10} />
      <text y={-330} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={88} fill={RED}>VINO</text>
      <text y={-230} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={72} fill={INK}>LÂNGĂ VEDETE!</text>
      <Tomb x={-150} base={200} w={170} h={250} c="#C8C0B0" /><Tomb x={150} base={200} w={170} h={250} c="#C8C0B0" />
      {[-150, 150].map((x) => <path key={x} transform={`translate(${x} -60)`} d="M 0 -40 L 12 -12 L 40 -12 L 17 6 L 25 38 L 0 18 L -25 38 L -17 6 L -40 -12 L -12 -12 Z" fill={GOLD} stroke={INK} strokeWidth={4} />)}
      <text y={330} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={INK}>LOCURI LIMITATE</text>
    </g>
  </g>
);
export const S63: S = ({ t }) => (   // "toată lumea voia un loc": a crowd surging through the gate with coffins over their heads
  <g>
    <Sky id="r63" mood="warm" sunX={540} sunY={600} />
    <Ground y={1000} c="#5A6A3A" />
    <rect x={60} y={500} width={100} height={540} fill="#B8B0A0" stroke={INK} strokeWidth={6} /><rect x={920} y={500} width={100} height={540} fill="#B8B0A0" stroke={INK} strokeWidth={6} />
    <Crowd mood="warm" t={t} n={9} x0={-60} x1={1140} feet={1230} s={0.95} g="run" seed={7} e="happy" />
    {[200, 540, 880].map((x, i) => <Coffin key={x} x={x + Math.sin(t * 0.3 + i) * 20} y={720 + Math.sin(t * 0.5 + i) * 16} s={0.6} rot={(i - 1) * 6} />)}
    <Punch t={t - 3} lines={['TOATĂ LUMEA!']} y={300} size={100} color={GOLD} />
  </g>
);
export const S64: S = ({ t }) => (   // "Iar la noi, la Săpânța": a tall wooden church among green Maramureș hills, haystacks
  <g>
    <Sky id="s64" mood="noon" sunX={240} sunY={420} />
    <Clouds mood="noon" t={t} y={460} o={0.8} />
    <path d="M -100 880 Q 300 760 700 860 Q 950 920 1200 820 L 1200 1700 L -100 1700 Z" fill="#5A8A3A" />
    <path d="M -100 1040 Q 540 960 1200 1040 L 1200 1700 L -100 1700 Z" fill="#4A7A30" />
    <Church x={580} base={1060} s={0.75} t={t} c="#7A5236" wood />
    {[180, 920].map((x) => <g key={x}><path d={`M ${x - 70} 1080 Q ${x} 900 ${x + 70} 1080 Z`} fill="#C8A848" stroke={INK} strokeWidth={5} /><line x1={x} y1={900} x2={x} y2={860} stroke="#5A3A22" strokeWidth={8} /></g>)}
    <Txt x={540} y={300} s={100} c={GOLD}>SĂPÂNȚA</Txt>
    <Txt x={540} y={390} s={54}>MARAMUREȘ</Txt>
  </g>
);
export const S65: S = ({ t }) => (   // "crucile": rows of bright blue painted crosses in the sun
  <g>
    <Sky id="b65" mood="noon" sunX={800} sunY={380} />
    <Ground y={960} c="#5A8A3A" />
    {[0, 1].map((r) => Array.from({ length: 5 }, (_, i) => <Cross key={`${r}${i}`} x={140 + i * 200 + r * 100} base={r ? 1260 : 1020} h={r ? 380 : 260} c={BLUE} panel />))}
    <Txt x={540} y={340} s={100} c={GOLD}>CRUCI ALBASTRE</Txt>
  </g>
);
export const S66: S = ({ t }) => (   // "fac mișto de morți": close on one painted cross: a little man with a jug and a carved funny rhyme
  <g>
    <BG c="#7AB8E8" />
    <Ground y={1300} c="#5A8A3A" />
    <g transform={`translate(540 1340)`}>
      <rect x={-60} y={-1000} width={120} height={1000} fill={BLUE} stroke={INK} strokeWidth={10} />
      <path d="M -330 -1000 L 0 -1120 L 330 -1000 Z" fill={BLUE} stroke={INK} strokeWidth={10} />
      <rect x={-300} y={-1000} width={600} height={560} fill={BLUE} stroke={INK} strokeWidth={10} />
      <rect x={-260} y={-970} width={520} height={290} fill="#F2E6C8" stroke={INK} strokeWidth={6} />
      <g transform="translate(-60 -730)"><Man x={0} feet={0} s={0.55} mood="noon" t={t} g="point" hat="cap" e="happy" /></g>
      <g transform="translate(120 -790) rotate(-20)"><path d="M -30 0 Q -40 -70 0 -80 Q 40 -70 30 0 Z" fill="#C8742A" stroke={INK} strokeWidth={5} /><rect x={-10} y={-104} width={20} height={26} fill="#C8742A" stroke={INK} strokeWidth={4} /></g>
      {['AICI ZAC EU, NEA ION,', 'AM IUBIT UN PIC', 'PREA MULT PAHARUL...'].map((l, i) => <text key={i} y={-620 + i * 54} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#F2E6C8">{l}</text>)}
      {[-240, 240].map((x) => <circle key={x} cx={x} cy={-470} r={22} fill="#E0283A" stroke={INK} strokeWidth={4} />)}
    </g>
    <Burst t={t - 6} text="HA-HA!" x={540} y={260} size={80} color={GOLD} />
  </g>
);
export const S67: S = ({ t }) => (   // "Cimitirul Vesel!": the title punched over a field of blue crosses from above
  <g>
    <BG c="#5A8A3A" />
    {Array.from({ length: 30 }, (_, i) => <g key={i} transform={`translate(${80 + (i % 6) * 184} ${400 + Math.floor(i / 6) * 220}) scale(0.5)`}><Cross x={0} base={0} h={300} c={BLUE} panel /></g>)}
    <rect x={-100} y={-100} width={1300} height={2000} fill="#000" opacity={0.25} />
    <Punch t={t - 2} lines={['CIMITIRUL', 'VESEL']} y={600} size={140} color="#5AB0FF" />
  </g>
);
export const S68: S = ({ t }) => <MascotShot t={t} pose="notes" id="m68" line="RECAPITULĂM" />;
export const S69: S = ({ f }) => (   // recap 1-2: SUB PAT, LÂNGĂ DRUM
  <g>
    <BG c="#241A38" />
    <Panel x={540} y={540} t={since(f, 'pat')} label="1. SUB PAT" c="#C99A68"><rect x={-150} y={-70} width={300} height={50} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><Sleeper x={20} y={-70} s={0.5} t={f} /><rect x={-150} y={-10} width={300} height={110} fill="#3A2214" /><Skull x={0} y={40} s={0.8} glow={PURP} /></Panel>
    <Panel x={540} y={940} t={since(f, 'drumului', 1)} label="2. LÂNGĂ DRUM" c="#E8B060"><path d="M -20 -160 L 20 -160 L 140 110 L -140 110 Z" fill="#A89A8A" /><Tomb x={-140} base={60} w={70} h={110} c="#D8C8B0" /><Tomb x={140} base={60} w={70} h={110} c="#D8C8B0" /><Cypress x={-190} base={80} h={200} /><Cypress x={190} base={80} h={200} /></Panel>
  </g>
);
export const S74: S = ({ f }) => (   // recap 3-4: LÂNGĂ BISERICĂ, ÎN PARC
  <g>
    <BG c="#1E2A38" />
    <Panel x={540} y={540} t={since(f, 'biserică', 1)} label="3. LA BISERICĂ" c="#8A9AB8"><g transform="translate(0 80) scale(0.32)"><Church x={0} base={0} t={f} /></g>{[-170, -110, 110, 170].map((x) => <Cross key={x} x={x} base={90} h={80} />)}</Panel>
    <Panel x={540} y={940} t={since(f, 'parc')} label="4. ÎN PARC" c="#8AC870"><Tree x={-120} base={100} s={0.5} /><Tree x={130} base={90} s={0.45} /><Tomb x={0} base={100} w={70} h={100} c="#F2EEE4" /><path d="M -200 110 Q 0 60 200 110" stroke="#D8C8A0" strokeWidth={20} fill="none" /></Panel>
  </g>
);
export const S70: S = ({ t }) => (   // "Data viitoare când treci pe lângă un cimitir": today, night, a guy with headphones walks past the railings
  <g>
    <Sky id="d70" mood="night" sunX={860} sunY={360} moon />
    <City mood="night" />
    <rect x={-100} y={760} width={1300} height={300} fill="#1A1430" />
    {[100, 280, 620, 860].map((x, i) => i % 2 ? <Cross key={x} x={x} base={900} h={180} c="#2A2040" /> : <Tomb key={x} x={x} base={900} w={110} h={160} c="#2E2646" />)}
    {Array.from({ length: 24 }, (_, i) => <line key={i} x1={-40 + i * 50} y1={1020} x2={-40 + i * 50} y2={780} stroke="#0E0A18" strokeWidth={10} />)}
    <rect x={-100} y={790} width={1300} height={10} fill="#0E0A18" />
    <Lamp x={900} base={1260} s={0.9} t={t} />
    <Street mood="night" y={1240} />
    <g transform={`translate(${lerp(200, 520, clamp(t / 60))} 0)`}><Man x={0} feet={1250} s={1.35} mood="night" t={t} g="run" hat="cap" e="neutral" /><path d="M -46 -10 Q 0 -60 46 -10" transform="translate(0 830)" stroke={RED} strokeWidth={12} fill="none" /></g>
    <Txt x={540} y={360} s={80} c={GOLD}>DATA VIITOARE...</Txt>
  </g>
);
export const S75: S = ({ t }) => (   // "gândește-te": close on his face over the railings, a thought bubble with a bed
  <g>
    <BG c="#1A1430" />
    <Glow x={540} y={800} r={500} kind="cool" o={0.3} />
    <Man x={400} feet={1320} s={2.3} mood="night" t={t} g="stand" hat="cap" e="shock" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={700 + i * 60} y1={1500} x2={700 + i * 60} y2={700} stroke="#0E0A18" strokeWidth={14} />)}
    <g transform={`translate(790 450) scale(${popIn(t - 6, 7)})`}>
      {[[-170, 230, 20], [-120, 180, 34]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#FFF8EA" stroke={INK} strokeWidth={5} />)}
      <ellipse rx={230} ry={150} fill="#FFF8EA" stroke={INK} strokeWidth={7} />
      <rect x={-150} y={0} width={300} height={50} fill="#8A5A3A" stroke={INK} strokeWidth={5} /><path d="M -140 0 Q 0 -60 150 0 Z" fill="#6A8ADA" stroke={INK} strokeWidth={5} /><ellipse cx={-100} cy={-20} rx={40} ry={18} fill="#F2EEE4" stroke={INK} strokeWidth={4} />
      <Zzz x={60} y={-30} t={t} s={0.6} />
    </g>
  </g>
);
export const S71: S = ({ t }) => (   // "un dormitor uriaș": the cemetery from above at night, every grave a little bed with a pillow and blanket
  <g>
    <BG c="#1A2418" />
    {Array.from({ length: 20 }, (_, i) => { const x = 160 + (i % 4) * 250, y = 540 + Math.floor(i / 4) * 160; return (
      <g key={i} transform={`translate(${x} ${y})`}><rect x={-90} y={-60} width={180} height={120} rx={10} fill="#6A5A48" stroke={INK} strokeWidth={5} /><ellipse cx={-50} cy={0} rx={28} ry={40} fill="#F2EEE4" stroke={INK} strokeWidth={4} /><rect x={-20} y={-56} width={106} height={112} rx={8} fill={['#6A8ADA', '#C86A8A', '#7AC86A', '#E8B060'][i % 4]} stroke={INK} strokeWidth={4} /><rect x={-104} y={-64} width={20} height={128} rx={6} fill="#8A8698" stroke={INK} strokeWidth={4} /></g>); })}
    <circle cx={900} cy={300} r={60} fill="#F2EEDC" opacity={0.9} /><circle cx={900} cy={300} r={160} fill="#F2EEDC" opacity={0.2} filter="url(#gsB24)" style={scr} />
    <Punch t={t - 2} lines={['UN DORMITOR', 'URIAȘ']} y={250} size={86} color={PURP} />
  </g>
);
export const S72: S = ({ t }) => <MascotShot t={t} pose="thumbs2" id="m72" line="E PE BUNE!" />;
export const S76: S = ({ t }) => (   // "Dă follow": Nea Vasile points at a big FOLLOW button that gets pressed
  <g>
    <Stage t={t} id="m76" />
    <Mascot pose="point" t={t} x={440} />
    <g transform={`translate(660 330) scale(${popIn(t - 4, 7) * (t > 22 && t < 28 ? 0.9 : 1)})`}><rect x={-200} y={-70} width={400} height={140} rx={70} fill={t > 24 ? '#4A4A5A' : RED} stroke={INK} strokeWidth={8} /><text y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill="#FFF">{t > 24 ? 'URMĂREȘTI' : 'FOLLOW'}</text></g>
  </g>
);
export const S73: S = ({ t }) => <MascotShot t={t} pose="wave" id="m73" line="HAI, PA!" />;
