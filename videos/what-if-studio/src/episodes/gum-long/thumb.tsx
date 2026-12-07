import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../../engine';
import { FxDefs } from '../great-stink/shots';
import { Lagoon } from './s1';
import { Man, Lump, Helix, Glow, Motes, pPoint, PINK } from './kit';

// YouTube thumbnail for the long "Who invented chewing gum?" (1920x1080, no mascot):
// the Stone Age girl holds up the glowing lump of birch-tar gum, her DNA spirals out of it.
const Word: React.FC<{ x: number; y: number; size: number; color: string; children: string }> = ({ x, y, size, color, children }) => (
  <text x={x} y={y} fontFamily={FONT.title} fontWeight={900} fontSize={size} fill={color} stroke="#0A0608" strokeWidth={size * 0.17} paintOrder="stroke" strokeLinejoin="round" letterSpacing={-2}>{children}</text>
);
export const GumLongThumb: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#1A1220' }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <FxDefs />
      <Lagoon t={40} id="th" hz={640} boat={false} />
      <rect width={1920} height={1080} fill="url(#thv)" />
      <radialGradient id="thv" cx="0.7" cy="0.4" r="0.9"><stop offset="0.45" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient>
      <Glow x={1360} y={330} r={560} c="#5AE0FF" o={0.4} />
      <Helix x={1352} y={470} t={40} h={430} k={1} w={115} />
      <Man who="lola" x={1500} floor={1190} t={40} s={1.75} dir={-1} pose={pPoint(1.3, 1, 0.75)} face="happy" look={[0.8, -0.6]} rim="#FFC890" hold={<Lump x={0} y={-6} s={0.62} glow="#5AE0FF" />} />
      <Motes t={40} seed="th" c="#BFF4FF" />
      <g transform="translate(70 70)"><rect width={640} height={92} rx={14} fill="#C82828" /><text x={320} y={66} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={58} fill="#FFF">5,700 YEARS AGO</text></g>
      <Word x={64} y={330} size={160} color="#FFFFFF">SHE SPAT</Word>
      <Word x={64} y={490} size={160} color="#FFFFFF">OUT HER</Word>
      <Word x={64} y={680} size={200} color={PINK}>DNA.</Word>
    </svg>
  </AbsoluteFill>
);
