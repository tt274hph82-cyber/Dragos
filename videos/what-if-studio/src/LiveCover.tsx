import React from 'react';
import { AbsoluteFill, useCurrentFrame, staticFile, random, interpolate, Easing } from 'remotion';

// "Bring a still to life" test (the user's Nano Banana Short cover, 768x1376): the picture itself stays untouched;
// motion is layered over it in the image's own coordinates. Cut-outs (public/live-cover): pirate.png (masked at his
// gold outline) and text.png (the headline). Everything is driven by the frame: a slow camera push, a hook punch,
// blinks and glances drawn in the silhouettes' own white-ellipse style, the pirate breathing and blinking his free
// eye (the patch never moves), the sponge's glow pulsing with sparkles, torch flicker, flowing water, dust and grain.

const IW = 768, IH = 1376;
const SIL = '#030303', SKIN = '#B07462';
// eyes measured on the picture: [x, y, rx, ry]
const PEOPLE: { eyes: [number, number, number, number][]; seed: string }[] = [
  { eyes: [[9, 678, 9, 10], [31, 678, 9, 10]], seed: 'p0' },
  { eyes: [[119, 666, 11, 11], [147, 667, 10, 11]], seed: 'p1' },
  { eyes: [[227, 658, 10, 10], [258, 657, 9, 10]], seed: 'p2' },
  { eyes: [[324, 648, 10, 10], [354, 644, 9, 10]], seed: 'p3' },
  { eyes: [[483, 646, 8, 8], [511, 653, 8, 9]], seed: 'p4' },
];
const SPONGE = { x: 430, y: 572 };
const TORCHES: [number, number, number][] = [[8, 405, 1], [757, 496, 0.9], [546, 498, 0.5]];

const blinkAt = (f: number, seed: string) => {
  const per = 55 + random(`${seed}p`) * 50, ph = random(`${seed}o`) * per;
  const d = (f + ph) % per;
  return d < 5 ? [0.5, 1, 1, 0.6, 0.2][d | 0] : 0;
};

export const LiveCover: React.FC = () => {
  const f = useCurrentFrame();
  // camera: a hook punch-in on frame 0, then a slow push toward the sponge and a gentle sway
  const hook = interpolate(f, [0, 10], [1.1, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const push = interpolate(f, [0, 180], [1.0, 1.07]);
  const cx = interpolate(f, [0, 180], [384, 420]), cy = interpolate(f, [0, 180], [690, 640]);
  const sway = Math.sin(f * 0.045) * 2.2, swayY = Math.cos(f * 0.037) * 1.6;
  const cam = `translate(${384 + sway} ${688 + swayY}) scale(${hook * push}) translate(${-cx} ${-cy})`;
  // text punches: on the hook, then a beat on 1 SPONGE
  const tp = 1 + 0.07 * Math.exp(-f / 5) + 0.035 * Math.max(0, Math.sin(Math.max(0, f - 75) * 0.35)) * Math.exp(-Math.max(0, f - 75) / 8);
  // the pirate breathes and leans (anchored at the frame's bottom-right)
  const pb = 1 + 0.009 * Math.sin(f * 0.11), pr = Math.sin(f * 0.07) * 0.6;
  const pirateBlink = blinkAt(f + 20, 'pir');
  const glow = 0.55 + 0.25 * Math.sin(f * 0.18) + 0.1 * Math.sin(f * 0.53);
  // the worried man glances at the sponge between frames 60 and 120; the soldier looks at the camera later
  const glance = (a: number, b: number) => interpolate(f, [a, a + 6, b - 6, b], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const looks: Record<string, [number, number, number]> = { p4: [-1, -0.8, glance(60, 125)], p1: [0.9, -0.2, glance(110, 170)] };
  return (
    <AbsoluteFill style={{ background: '#0B0806' }}>
      <svg viewBox={`0 0 ${IW} ${IH}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="lcB8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={8} /></filter>
          <filter id="lcB3"><feGaussianBlur stdDeviation={3} /></filter>
          <radialGradient id="lcTorch"><stop offset="0" stopColor="#FFC060" stopOpacity={0.9} /><stop offset="0.35" stopColor="#FF8A2A" stopOpacity={0.35} /><stop offset="1" stopColor="#FF6A10" stopOpacity={0} /></radialGradient>
          <radialGradient id="lcGold"><stop offset="0" stopColor="#FFE27A" stopOpacity={0.9} /><stop offset="0.4" stopColor="#FFC83A" stopOpacity={0.35} /><stop offset="1" stopColor="#FFB020" stopOpacity={0} /></radialGradient>
          <radialGradient id="lcVig" cx="0.5" cy="0.48" r="0.72"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient>
          <clipPath id="lcWater"><path d="M -10 1036 L 566 872 L 612 888 L -10 1146 Z" /></clipPath>
          <filter id="lcGrain"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={f % 50} /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues="0 0.07" /></feComponentTransfer></filter>
        </defs>
        <g transform={cam}>
          <image href={staticFile('live-cover/cover.jpg')} x={0} y={0} width={IW} height={IH} />
          {/* torch flicker: warm light breathing on the walls */}
          {TORCHES.map(([x, y, k], i) => { const fl = 0.75 + 0.25 * Math.sin(f * 0.9 + i * 2) * Math.sin(f * 0.37 + i) + 0.1 * (random(`fl${i}${f >> 1}`) - 0.5);
            return <g key={i} style={{ mixBlendMode: 'screen' }}><circle cx={x} cy={y} r={160 * k} fill="url(#lcTorch)" opacity={0.45 * fl} /><ellipse cx={x} cy={y - 6} rx={10 * k} ry={18 * k * fl} fill="#FFE6A0" opacity={0.5 * fl} filter="url(#lcB3)" /></g>; })}
          {/* water: highlights sliding down the channel */}
          <g clipPath="url(#lcWater)" style={{ mixBlendMode: 'screen' }}>
            {Array.from({ length: 16 }, (_, i) => { const k = ((f * 0.006 + random(`w${i}`)) % 1), x = 600 - k * 640, y = 882 + k * 222 + (random(`wy${i}`) - 0.5) * 40;
              return <line key={i} x1={x} y1={y} x2={x - 26} y2={y + 9} stroke="#CFEFFF" strokeWidth={2.4} strokeLinecap="round" opacity={0.55 * Math.sin(k * Math.PI)} />; })}
          </g>
          {/* the sponge: pulsing golden glow, twinkling sparkles, a few motes rising */}
          <g style={{ mixBlendMode: 'screen' }}>
            <circle cx={SPONGE.x} cy={SPONGE.y} r={120} fill="url(#lcGold)" opacity={glow} />
            {([[380, 540, 11, 0], [470, 527, 8, 1.7], [466, 595, 7, 3.1], [404, 500, 6, 4.4], [492, 560, 5, 5.2]] as const).map(([x, y, s, ph], i) => {
              const tw = Math.max(0, Math.sin(f * 0.22 + ph)), sz = s * (0.4 + tw);
              return <path key={i} d={`M ${x} ${y - sz * 2} Q ${x} ${y} ${x + sz * 2} ${y} Q ${x} ${y} ${x} ${y + sz * 2} Q ${x} ${y} ${x - sz * 2} ${y} Q ${x} ${y} ${x} ${y - sz * 2} Z`} fill="#FFF4C0" opacity={0.3 + 0.7 * tw} />;
            })}
            {Array.from({ length: 10 }, (_, i) => { const k = ((f * 0.012 + random(`m${i}`)) % 1); return <circle key={i} cx={SPONGE.x + (random(`mx${i}`) - 0.5) * 90 + Math.sin(f * 0.05 + i) * 6} cy={SPONGE.y + 30 - k * 150} r={1.6 + random(`mr${i}`) * 1.6} fill="#FFE8A0" opacity={Math.sin(k * Math.PI) * 0.9} />; })}
          </g>
          {/* blinks and glances, drawn in the silhouettes' own style */}
          {PEOPLE.map((p) => {
            const b = blinkAt(f, p.seed), lk = looks[p.seed];
            return p.eyes.map(([x, y, rx, ry], j) => (
              <g key={`${p.seed}${j}`}>
                {lk && lk[2] > 0 && b < 0.5 ? <g><ellipse cx={x} cy={y} rx={rx + 1.5} ry={ry + 1.5} fill="#FFFFFF" /><circle cx={x + lk[0] * rx * 0.45 * lk[2]} cy={y + lk[1] * ry * 0.45 * lk[2]} r={Math.min(rx, ry) * 0.55} fill={SIL} /></g> : null}
                {b > 0 ? <g><ellipse cx={x} cy={y - (1 - b) * ry} rx={rx + 2.5} ry={(ry + 2.5) * b} fill={SIL} />{b > 0.8 ? <path d={`M ${x - rx} ${y + 1} Q ${x} ${y + ry * 0.6} ${x + rx} ${y + 1}`} stroke="#FFFFFF" strokeWidth={2.4} fill="none" strokeLinecap="round" /> : null}</g> : null}
              </g>));
          })}
          {/* the headline punches */}
          <g transform={`translate(384 300) scale(${tp}) translate(-384 -300)`}><image href={staticFile('live-cover/text.png')} x={0} y={0} width={IW} height={IH} /></g>
          {/* the pirate breathes, leans, and blinks his free eye (the patch never moves) */}
          <g transform={`translate(768 1110) rotate(${pr}) scale(${pb}) translate(-768 -1110)`}>
            <image href={staticFile('live-cover/pirate.png')} x={0} y={0} width={IW} height={IH} />
            {pirateBlink > 0 ? <g><ellipse cx={699} cy={684 - (1 - pirateBlink) * 9} rx={16} ry={11 * pirateBlink} fill={SKIN} />{pirateBlink > 0.8 ? <path d="M 684 686 Q 699 692 714 685" stroke="#2A1208" strokeWidth={2.6} fill="none" strokeLinecap="round" /> : null}</g> : null}
          </g>
          {/* dust drifting through the light */}
          {Array.from({ length: 26 }, (_, i) => { const x = (random(`dx${i}`) * IW + f * (0.15 + random(`dv${i}`) * 0.3)) % IW, y = (random(`dy${i}`) * IH - f * 0.2 + IH * 4) % IH;
            return <circle key={i} cx={x} cy={y} r={0.8 + random(`dr${i}`) * 1.6} fill="#FFE6B8" opacity={0.15 + 0.25 * Math.abs(Math.sin(f * 0.05 + i))} />; })}
        </g>
        <rect width={IW} height={IH} fill="url(#lcVig)" />
        <rect width={IW} height={IH} filter="url(#lcGrain)" />
      </svg>
    </AbsoluteFill>
  );
};
