import React from 'react';
import { random } from 'remotion';
import { W } from './molasses/kit';

// Shared "sober" look for Nea Vasile story Reels (v2 style, from the user's brief): a muted navy-plum-ochre grade,
// black silhouettes with white eyes and mouth dressed for their era, rim light, contact and long cast shadows.
// Mount <SoberDefs/> and wrap a shot in <g filter="url(#sober)">, then lay <Grade t={t}/> on top. Needs FxDefs (gsB6).
const scr = { mixBlendMode: 'screen' as const };
const RED = '#E0283A';
export const PALETTE = { navy: '#14182B', slate: '#2A3045', plum: '#3E2F48', ochre: '#B8894E', bone: '#E8DDC4', lamp: '#FFC870', neon: '#C77DFF' };
// ---------------------------------------------------------------- v2 look: sober grade, black silhouettes with eyes and mouth
export const SIL = '#0B0B12';
type Kind = 'neo' | 'greek' | 'roman' | 'paris' | 'digger' | 'modern' | 'mourner' | 'egypt' | 'monk' | 'plague' | 'victorian' | 'peasant' | 'boyar';
type Pose = 'stand' | 'point' | 'carry' | 'dig' | 'nose' | 'walk' | 'shock' | 'arms' | 'wave';
type Face = 'neutral' | 'happy' | 'shock' | 'sad' | 'disgust' | 'scared' | 'angry';
/** A black silhouette with white eyes and mouth, dressed for its era, rim-lit in the scene's light, with a contact and a long cast shadow. */
export const Sil: React.FC<{ x: number; feet: number; s?: number; kind?: Kind; pose?: Pose; face?: Face; t: number; flip?: boolean; rim?: string; ph?: number; shadow?: boolean; tool?: boolean }> = ({ x, feet, s = 1, kind = 'neo', pose = 'stand', face = 'neutral', t, flip, rim = '#C9A2FF', ph = 0, shadow = true, tool }) => {
  const sw = pose === 'walk' ? Math.sin(t * 0.32 + ph) : 0, br = Math.sin(t * 0.1 + ph) * 3;
  const dig = pose === 'dig' ? Math.sin(t * 0.35 + ph) : 0;
  const L = 26, A = 20;
  const arms: [number, number, number, number][] = (() => {
    switch (pose) {
      case 'point': return [[-40, -300, -60, -170], [40, -300, 150, -340]];
      case 'carry': return [[-40, -300, -66, -430], [40, -300, 66, -430]];
      case 'dig': return [[-40, -300, 40 + dig * 20, -190 + dig * 30], [40, -300, 110 + dig * 20, -210 + dig * 30]];
      case 'nose': return [[-40, -300, -60, -170], [40, -300, 8, -365]];
      case 'shock': return [[-40, -300, -120, -440], [40, -300, 120, -440]];
      case 'arms': return [[-40, -300, 30, -250], [40, -300, -30, -240]];
      case 'wave': return [[-40, -300, -60, -170], [40, -300, 110 + Math.sin(t * 0.6) * 20, -450]];
      case 'walk': return [[-40, -300, -50 - sw * 40, -175], [40, -300, 50 + sw * 40, -175]];
      default: return [[-40, -300, -58, -170], [40, -300, 58, -170]];
    }
  })();
  const long = kind === 'greek' || kind === 'mourner' || kind === 'monk' || kind === 'plague' || kind === 'boyar', coat = kind === 'paris' || kind === 'victorian';
  const body = (fill: string) => (
    <g fill={fill} stroke={fill} strokeLinecap="round" strokeLinejoin="round">
      {!long ? <g fill="none"><path d={`M -14 -150 L ${-20 - sw * 34} 0`} strokeWidth={L} /><path d={`M 14 -150 L ${20 + sw * 34} 0`} strokeWidth={L} /></g> : null}
      <ellipse cx={-22 - sw * 34} cy={-4} rx={26} ry={12} stroke="none" /><ellipse cx={24 + sw * 34} cy={-4} rx={26} ry={12} stroke="none" />
      {kind === 'neo' ? <path d={`M -52 ${-150 + br} L -40 -320 L 40 -320 L 52 ${-150 + br} L 34 -130 L 18 -150 L 0 -126 L -18 -150 L -34 -130 Z`} strokeWidth={4} /> : null}
      {kind === 'greek' ? <path d="M -46 -20 L -38 -322 L 38 -322 L 46 -20 Q 0 -6 -46 -20 Z" strokeWidth={4} /> : null}
      {kind === 'monk' || kind === 'plague' || kind === 'boyar' ? <path d="M -62 -10 L -40 -322 L 40 -322 L 62 -10 Q 0 4 -62 -10 Z" strokeWidth={4} /> : null}
      {kind === 'egypt' ? <g strokeWidth={4}><path d="M -40 -320 L 40 -320 L 44 -170 L -44 -170 Z" /><path d="M -50 -175 L 50 -175 L 60 -96 L -60 -96 Z" /></g> : null}
      {kind === 'peasant' ? <path d="M -46 -322 L 46 -322 L 58 -110 L -58 -110 Z" strokeWidth={4} /> : null}
      {kind === 'mourner' ? <path d="M -70 -10 L -34 -320 L 34 -320 L 70 -10 Q 0 6 -70 -10 Z" strokeWidth={4} /> : null}
      {kind === 'roman' ? <g strokeWidth={4}><path d="M -44 -320 L 44 -320 L 48 -170 L -48 -170 Z" />{[-40, -20, 0, 20, 40].map((k) => <rect key={k} x={k - 8} y={-175} width={16} height={46} rx={4} />)}</g> : null}
      {coat ? <path d={`M -42 -320 L 42 -320 L 54 -80 L 30 ${-60 + sw * 6} L 10 -150 L -10 -150 L -30 ${-60 - sw * 6} L -54 -80 Z`} strokeWidth={4} /> : null}
      {kind === 'digger' || kind === 'modern' ? <path d={`M -46 -150 L -42 -322 L 42 -322 L 46 -150 Z`} strokeWidth={4} /> : null}
      <g fill="none">{arms.map(([a, b, c, d], i) => <path key={i} d={`M ${a} ${b + br} Q ${(a + c) / 2 + (i ? 10 : -10)} ${(b + d) / 2 + 10} ${c} ${d}`} strokeWidth={A} />)}</g>
      {arms.map(([, , c, d], i) => <circle key={i} cx={c} cy={d} r={13} stroke="none" />)}
      <rect x={-14} y={-350 + br} width={28} height={36} stroke="none" />
      <circle cx={0} cy={-385 + br} r={50} stroke="none" />
      {kind === 'neo' ? <path d={`M -50 ${-395 + br} L -66 ${-430 + br} L -36 ${-420 + br} L -30 ${-452 + br} L -6 ${-428 + br} L 10 ${-458 + br} L 22 ${-426 + br} L 50 ${-444 + br} L 46 ${-400 + br} Z`} strokeWidth={4} /> : null}
      {kind === 'greek' ? <g><path d={`M -40 ${-350 + br} Q 0 ${-300 + br} 40 ${-350 + br} L 30 ${-330 + br} Q 0 ${-290 + br} -30 ${-330 + br} Z`} strokeWidth={6} />{[-44, -26, 26, 44].map((k) => <ellipse key={k} cx={k} cy={-420 + br + Math.abs(k) * 0.3} rx={12} ry={7} transform={`rotate(${k} ${k} ${-420 + br})`} stroke="none" />)}</g> : null}
      {kind === 'roman' ? <g><path d={`M -56 ${-390 + br} Q 0 ${-470 + br} 56 ${-390 + br} Z`} strokeWidth={6} /><path d={`M -40 ${-440 + br} Q 0 ${-510 + br} 50 ${-460 + br} L 46 ${-440 + br} Q 0 ${-480 + br} -36 ${-430 + br} Z`} fill={RED} stroke={RED} strokeWidth={6} /></g> : null}
      {kind === 'paris' ? <path d={`M -80 ${-412 + br} Q 0 ${-380 + br} 80 ${-412 + br} L 46 ${-470 + br} Q 0 ${-500 + br} -46 ${-470 + br} Z`} strokeWidth={6} /> : null}
      {kind === 'digger' ? <path d={`M -54 ${-410 + br} Q 0 ${-470 + br} 54 ${-410 + br} L 84 ${-404 + br} L 54 ${-398 + br} Z`} strokeWidth={6} /> : null}
      {kind === 'modern' ? <g><path d={`M -54 ${-408 + br} Q 0 ${-470 + br} 54 ${-408 + br} Z`} strokeWidth={6} /><path d={`M -56 ${-370 + br} Q -60 ${-450 + br} 0 ${-452 + br} Q 60 ${-450 + br} 56 ${-370 + br}`} fill="none" strokeWidth={10} /><rect x={-66} y={-392 + br} width={20} height={40} rx={8} stroke="none" /><rect x={46} y={-392 + br} width={20} height={40} rx={8} stroke="none" /></g> : null}
      {kind === 'egypt' ? <path d={`M -54 ${-400 + br} Q 0 ${-470 + br} 54 ${-400 + br} L 70 ${-300 + br} L 40 ${-300 + br} L 40 ${-360 + br} L -40 ${-360 + br} L -40 ${-300 + br} L -70 ${-300 + br} Z`} strokeWidth={6} /> : null}
      {kind === 'monk' ? <path d={`M -58 ${-360 + br} Q -62 ${-452 + br} 0 ${-454 + br} Q 62 ${-452 + br} 58 ${-360 + br} L 66 ${-310 + br} L -66 ${-310 + br} Z`} strokeWidth={4} /> : null}
      {kind === 'plague' ? <g><path d={`M -96 ${-420 + br} Q 0 ${-400 + br} 96 ${-420 + br} L 50 ${-436 + br} L 40 ${-500 + br} L -40 ${-500 + br} L -50 ${-436 + br} Z`} strokeWidth={6} /><path d={`M 30 ${-388 + br} Q 110 ${-360 + br} 120 ${-320 + br} Q 70 ${-340 + br} 20 ${-350 + br} Z`} strokeWidth={4} /></g> : null}
      {kind === 'victorian' ? <g><path d={`M -70 ${-418 + br} L 70 ${-418 + br}`} strokeWidth={12} /><rect x={-40} y={-530 + br} width={80} height={116} rx={4} strokeWidth={4} /></g> : null}
      {kind === 'peasant' ? <g><path d={`M -76 ${-414 + br} Q 0 ${-398 + br} 76 ${-414 + br}`} strokeWidth={12} fill="none" /><path d={`M -42 ${-414 + br} Q -44 ${-470 + br} 0 ${-472 + br} Q 44 ${-470 + br} 42 ${-414 + br} Z`} strokeWidth={4} /></g> : null}
      {kind === 'boyar' ? <g><path d={`M -50 ${-410 + br} Q -56 ${-560 + br} 0 ${-570 + br} Q 56 ${-560 + br} 50 ${-410 + br} Z`} strokeWidth={4} /><path d={`M -36 ${-310 + br} Q 0 ${-250 + br} 36 ${-310 + br}`} strokeWidth={16} fill="none" /></g> : null}
      {kind === 'mourner' ? <path d={`M -60 ${-360 + br} Q -64 ${-450 + br} 0 ${-450 + br} Q 64 ${-450 + br} 60 ${-360 + br} L 74 ${-300 + br} L -74 ${-300 + br} Z`} strokeWidth={4} /> : null}
      {pose === 'dig' || tool ? <g transform={`translate(${110 + dig * 20} ${-210 + dig * 30}) rotate(${30 + dig * 10})`}><rect x={-6} y={-140} width={12} height={240} rx={4} stroke="none" /><path d="M -30 100 L 30 100 L 24 170 L -24 170 Z" stroke="none" /></g> : null}
      {kind === 'roman' && pose !== 'carry' ? <g><line x1={-70} y1={20} x2={-90} y2={-560} strokeWidth={10} /><path d="M -90 -560 L -104 -520 L -76 -520 Z" stroke="none" /></g> : null}
    </g>
  );
  const blink = ((t + ph * 37) % 96) < 4;
  const ey = -390 + br, big = face === 'shock' || face === 'scared';
  return (
    <g transform={`translate(${x} ${feet}) scale(${flip ? -s : s} ${s})`}>
      {shadow ? <g><ellipse cx={0} cy={0} rx={90} ry={16} fill="#000" opacity={0.55} filter="url(#gsB6)" /><path d="M -40 0 L 40 0 L 300 70 L 200 80 Z" fill="#000" opacity={0.25} filter="url(#gsB6)" /></g> : null}
      <g transform="translate(7 -6)" opacity={0.95}>{body(rim)}</g>
      <g filter="url(#gsB6)" opacity={0.35} style={scr}>{body(rim)}</g>
      {body(SIL)}
      {face === 'angry' || face === 'sad' ? <path d={face === 'angry' ? `M -34 ${ey - 22} L -8 ${ey - 12} M 34 ${ey - 22} L 8 ${ey - 12}` : `M -34 ${ey - 12} L -8 ${ey - 22} M 34 ${ey - 12} L 8 ${ey - 22}`} stroke="#FFF" strokeWidth={6} strokeLinecap="round" /> : null}
      {blink ? <path d={`M -28 ${ey} L -8 ${ey} M 8 ${ey} L 28 ${ey}`} stroke="#FFF" strokeWidth={5} strokeLinecap="round" /> : [-17, 17].map((ex) => <g key={ex}><ellipse cx={ex} cy={ey} rx={big ? 13 : 10} ry={big ? 16 : 12} fill="#FFF" /><circle cx={ex + (flip ? -2 : 2)} cy={ey + 1} r={big ? 3.5 : 5} fill={SIL} /></g>)}
      {face === 'happy' ? <path d={`M -20 ${ey + 28} Q 0 ${ey + 50} 20 ${ey + 28} Z`} fill="#FFF" /> : null}
      {face === 'shock' || face === 'scared' ? <ellipse cx={0} cy={ey + 38} rx={face === 'shock' ? 13 : 9} ry={face === 'shock' ? 17 : 11} fill="#FFF" /> : null}
      {face === 'sad' ? <path d={`M -16 ${ey + 40} Q 0 ${ey + 26} 16 ${ey + 40}`} stroke="#FFF" strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
      {face === 'disgust' ? <path d={`M -18 ${ey + 34} q 6 -8 12 0 q 6 8 12 0 q 6 -8 12 0`} stroke="#FFF" strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
      {face === 'neutral' ? <path d={`M -12 ${ey + 34} L 12 ${ey + 34}`} stroke="#FFF" strokeWidth={5} strokeLinecap="round" /> : null}
      {face === 'angry' ? <path d={`M -16 ${ey + 38} Q 0 ${ey + 30} 16 ${ey + 38}`} stroke="#FFF" strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
    </g>
  );
};
/** Defs for the sober grade (mounted by index.tsx in every story shot). */
export const SoberDefs: React.FC = () => (
  <defs>
    <filter id="sober" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="saturate" values="0.62" />
      <feComponentTransfer><feFuncR type="gamma" amplitude={1} exponent={1.12} offset={0.01} /><feFuncG type="gamma" amplitude={1} exponent={1.12} offset={0.012} /><feFuncB type="gamma" amplitude={1} exponent={1.05} offset={0.03} /></feComponentTransfer>
    </filter>
    <radialGradient id="soberVig" cx="50%" cy="42%" r="70%"><stop offset="55%" stopColor="#0B0B12" stopOpacity={0} /><stop offset="100%" stopColor="#0B0B12" stopOpacity={0.75} /></radialGradient>
    <linearGradient id="soberHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14182B" stopOpacity={0.35} /><stop offset="0.45" stopColor="#3E2F48" stopOpacity={0} /><stop offset="0.62" stopColor="#B8894E" stopOpacity={0.08} /><stop offset="1" stopColor="#0B0B12" stopOpacity={0.5} /></linearGradient>
  </defs>
);
/** The grade laid over each story shot: a navy-plum haze, a dark vignette, drifting dust in the light. */
export const Grade: React.FC<{ t: number }> = ({ t }) => (
  <g pointerEvents="none">
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="url(#soberHaze)" />
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="#14182B" opacity={0.14} style={{ mixBlendMode: 'multiply' }} />
    {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={(random(`gd${i}`) * W + t * (0.3 + random(`gv${i}`) * 0.5)) % W} cy={300 + ((random(`gy${i}`) * 900 - t * 0.4) % 900 + 900) % 900} r={2 + random(`gr${i}`) * 3} fill="#FFE2B0" opacity={0.25 + 0.25 * Math.abs(Math.sin(t * 0.05 + i))} />)}
    <rect x={-300} y={-300} width={W + 600} height={2600} fill="url(#soberVig)" />
  </g>
);

