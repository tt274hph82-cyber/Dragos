import React from 'react';
import { AbsoluteFill, random } from 'remotion';
import { FONT } from '../../engine';
import { Pirate, PiratePose } from '../pirate';
import { Toon } from '../sil-kit';
import { FxDefs } from '../great-stink/shots';
import { IceCone, Ship, Parchment, Stamp, PINK, CREAM, MINT } from '../ice-cream-en/kit';

// "Saltbeard's Stories" channel art in the doctor-reference palette: teal brick, navy falloff, amber lamps, red ribbon.
// ChannelBanner = YouTube 2560x1440 (everything important inside the 1546x423 safe band); ChannelLogo = 1024 round.
const TEAL = '#1E3A34', NAVY = '#0B1424', AMBER = '#F2B94A', CREAMY = '#EADBC0', RED = '#D8262E', INK = '#0A0E14';

const Ribbon: React.FC<{ x: number; y: number; text: string; size: number; rot?: number }> = ({ x, y, text, size, rot = -3 }) => {
  const w = text.length * size * 0.6 + size * 1.4, h = size * 1.25;
  const d = `M ${-w / 2 - h * 0.3} ${h / 2} L ${-w / 2} ${-h / 2} L ${w / 2 + h * 0.3} ${-h / 2 - 6} L ${w / 2} ${h / 2 - 6} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={d} fill="#000" opacity={0.4} transform="translate(10 12)" />
      <path d={d} fill={RED} stroke="#FFF" strokeWidth={size * 0.09} strokeLinejoin="round" />
      <text y={size * 0.36} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontStyle="italic" fontSize={size} fill="#FFF" stroke="#5A0A0E" strokeWidth={size * 0.1} paintOrder="stroke" transform="skewX(-8)">{text}</text>
    </g>
  );
};

const Bricks: React.FC<{ id: string; w: number; h: number }> = ({ id, w, h }) => (
  <g>
    <defs>
      <pattern id={`br${id}`} width={120} height={60} patternUnits="userSpaceOnUse">
        <rect width={120} height={60} fill={TEAL} />
        <path d="M0 0.5 H120 M0 30.5 H120 M60 0 V30 M0 30 V60 M120 30 V60" stroke="#122722" strokeWidth={4} />
        <rect x={6} y={6} width={48} height={20} fill="#244640" opacity={0.5} />
        <rect x={66} y={36} width={48} height={20} fill="#18322C" opacity={0.6} />
      </pattern>
    </defs>
    <rect width={w} height={h} fill={`url(#br${id})`} />
  </g>
);

const Glow: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = AMBER, o = 0.35 }) => (
  <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#gsB48)" style={{ mixBlendMode: 'screen' }} />
);

const Lamp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <line x1={x} y1={-20} x2={x} y2={y - 40} stroke="#0A1512" strokeWidth={6} />
    <Glow x={x} y={y + 10} r={260} o={0.32} />
    <Glow x={x} y={y + 10} r={90} c="#FFE6A8" o={0.6} />
    <path d={`M ${x - 34} ${y - 40} L ${x + 34} ${y - 40} L ${x + 26} ${y + 46} L ${x - 26} ${y + 46} Z`} fill="#FFD98A" stroke="#2A1A10" strokeWidth={7} />
    <path d={`M ${x - 44} ${y - 40} L ${x} ${y - 70} L ${x + 44} ${y - 40} Z M ${x - 30} ${y + 46} H ${x + 30} V ${y + 58} H ${x - 30} Z`} fill="#2A1A10" />
  </g>
);

const Shelf: React.FC<{ x0: number; x1: number; y: number; seed: string }> = ({ x0, x1, y, seed }) => {
  const items: React.ReactNode[] = []; let x = x0 + 20, i = 0;
  while (x < x1 - 60) {
    const r = random(`${seed}${i}`), w = 40 + r * 40, h = 60 + random(`${seed}h${i}`) * 70;
    const book = random(`${seed}b${i}`) < 0.45;
    const col = book ? ['#5A2A22', '#2E4A3A', '#6A5230', '#3A2E4A'][i % 4] : ['#7FD0A8', AMBER, '#9AC8E8', '#E89A5A'][i % 4];
    items.push(book
      ? <rect key={i} x={x} y={y - h} width={w * 0.45} height={h} fill={col} stroke="#0A1512" strokeWidth={4} />
      : <g key={i}><Glow x={x + w / 2} y={y - h / 2} r={w * 0.9} c={col} o={0.22} />
          <rect x={x} y={y - h} width={w} height={h} rx={10} fill={col} opacity={0.55} stroke="#0A1512" strokeWidth={4} />
          <rect x={x + 6} y={y - h - 14} width={w - 12} height={16} fill="#3A2A1A" stroke="#0A1512" strokeWidth={3} />
          <rect x={x + 8} y={y - h + 10} width={7} height={h - 24} fill="#FFF" opacity={0.35} /></g>);
    x += (book ? w * 0.45 : w) + 8 + random(`${seed}g${i}`) * 30; i++;
  }
  return <g>{items}<rect x={x0} y={y} width={x1 - x0} height={22} fill="#3A2716" stroke="#0A1512" strokeWidth={5} /></g>;
};

const Motes: React.FC<{ w: number; h: number; n: number }> = ({ w, h, n }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={random(`mx${i}`) * w} cy={random(`my${i}`) * h} r={1.5 + random(`mr${i}`) * 3} fill="#FFE6B0" opacity={0.15 + random(`mo${i}`) * 0.4} />)}</g>
);

const Finish: React.FC<{ id: string; w: number; h: number; round?: boolean }> = ({ id, w, h, round }) => (
  <g>
    <defs>
      <radialGradient id={`vg${id}`} cx="50%" cy="48%" r={round ? '55%' : '75%'}>
        <stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#02050A" stopOpacity={0.85} />
      </radialGradient>
      <filter id={`gr${id}`}><feTurbulence baseFrequency={0.9} numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.07 0" /></filter>
    </defs>
    <rect width={w} height={h} fill={`url(#vg${id})`} />
    <rect width={w} height={h} filter={`url(#gr${id})`} />
  </g>
);

export const ChannelBanner: React.FC<{ guides?: boolean }> = ({ guides }) => {
  const W = 2560, H = 1440;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <FxDefs />
        <Bricks id="b" w={W} h={H} />
        <Shelf x0={-20} x1={W + 20} y={300} seed="s1" />
        <Shelf x0={-20} x1={560} y={560} seed="s2" />
        <Shelf x0={2000} x1={W + 20} y={560} seed="s3" />
        <rect y={1130} width={W} height={H} fill="#2A1C12" />
        <path d={Array.from({ length: 22 }, (_, i) => `M ${i * 130} 1130 V ${H}`).join(' ')} stroke="#1A120C" strokeWidth={5} />
        <rect y={1124} width={W} height={12} fill="#120C08" />
        {[420, 1280, 2140].map((x) => <Lamp key={x} x={x} y={150} />)}
        {/* warm pool of light on the stage centre */}
        <Glow x={1280} y={720} r={760} o={0.12} />
        {/* audience of story people at the edges, peeking in */}
        <Toon x={130} feet={1260} s={1.45} t={0} seed="r" pose="shock" face="shock" kind="tunic" hat="helmet" look={[0.8, 0]} />
        <Toon x={370} feet={1300} s={1.25} t={0} seed="p" pose="cover" face="scared" kind="robe" hat="hood" look={[0.8, 0.1]} />
        <Toon x={2190} feet={1300} s={1.25} t={0} seed="v" flip pose="hold" face="grin" kind="worker" hat="cap" look={[-0.8, 0]} hold={<IceCone x={0} y={-40} s={0.55} scoops={[PINK, MINT]} />} />
        <Toon x={2430} feet={1260} s={1.45} t={0} seed="g" flip pose="raise" face="shock" kind="coat" hat="top" look={[-0.8, -0.1]} />
        {/* story objects floating in the top corners */}
        <g transform="rotate(-14 230 170)"><IceCone x={230} y={170} s={0.9} scoops={[PINK, CREAM]} /></g>
        <Ship x={2330} y={210} s={0.55} t={0} />
        <Parchment x={1960} y={150} w={170} h={200} rot={10}><Stamp t={30} x={0} y={30} text="TRUE" s={0.55} /></Parchment>
        <Motes w={W} h={H} n={140} />
        {/* the safe band: Saltbeard points at the title */}
        <Glow x={720} y={700} r={330} o={0.22} />
        <Pirate pose="point" x={720} bottom={938} height={440} t={0} enter={false} rim={AMBER} id="cb" />
        <g transform="translate(1480 0)">
          <text y={672} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={164} fill={CREAMY} stroke={INK} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>SALTBEARD'S</text>
          <text y={800} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill={AMBER} stroke={INK} strokeWidth={24} paintOrder="stroke" strokeLinejoin="round" letterSpacing={14}>STORIES</text>
        </g>
        <Ribbon x={1480} y={866} text="STRANGE HISTORY. ALL TRUE." size={44} />
        <rect y={1150} width={W} height={290} fill={NAVY} opacity={0.55} />
        <Finish id="b" w={W} h={H} />
        {guides ? <g fill="none" strokeWidth={4} strokeDasharray="20 12">
          <rect x={507} y={508} width={1546} height={423} stroke="#0F0" />
          <rect x={0} y={0} width={W} height={H} stroke="#F0F" />
        </g> : null}
      </svg>
    </AbsoluteFill>
  );
};

export const ChannelLogo: React.FC<{ text?: boolean; ring?: boolean }> = ({ text = true, ring }) => {
  const S = 1024;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`}>
        <FxDefs />
        <Bricks id="l" w={S} h={S} />
        <Lamp x={830} y={170} />
        <Glow x={500} y={430} r={420} o={0.3} />
        <Motes w={S} h={S} n={40} />
        <Pirate pose="smug" x={512} bottom={S + 30} height={830} t={0} enter={false} rim={AMBER} id="lg" />
        {text ? <Ribbon x={512} y={858} text="SALTBEARD'S STORIES" size={50} /> : null}
        <Finish id="l" w={S} h={S} round />
        {ring ? <circle cx={512} cy={512} r={510} fill="none" stroke="#F0F" strokeWidth={4} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
