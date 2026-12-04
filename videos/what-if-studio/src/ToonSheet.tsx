import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FxDefs } from './episodes/great-stink/shots';
import { Toon, ToonRow, ToonFace, ToonPose } from './episodes/sil-kit';

// Preview of the toon silhouettes (sil-kit.tsx): a Roman latrine bench scene, then every face and pose.
export const ToonSheet: React.FC<{ page: 'scene' | 'faces' | 'poses' }> = ({ page }) => {
  const t = useCurrentFrame() + 30;
  const faces: ToonFace[] = ['neutral', 'happy', 'laugh', 'grin', 'worried', 'shock', 'scared', 'sad', 'angry', 'disgust', 'talk', 'smug', 'sleep'];
  const poses: ToonPose[] = ['stand', 'talk', 'raise', 'point', 'shock', 'shrug', 'cover', 'wave', 'cross', 'hold'];
  return (
    <AbsoluteFill style={{ background: '#3A2E2A' }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <FxDefs />
        <defs><radialGradient id="tsBg" cx="50%" cy="30%" r="80%"><stop offset="0" stopColor="#8A6A52" /><stop offset="1" stopColor="#2A201C" /></radialGradient></defs>
        <rect width={1920} height={1080} fill="url(#tsBg)" />
        {page === 'scene' ? (
          <g>
            {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${120 + k * 380} 760 L ${120 + k * 380} 300 Q ${290 + k * 380} 150 ${460 + k * 380} 300 L ${460 + k * 380} 760`} fill="#5A463A" opacity={0.6} />)}
            <rect x={0} y={930} width={1920} height={150} fill="#8E8270" /><rect x={0} y={815} width={1920} height={30} fill="#E4DCCC" /><rect x={0} y={845} width={1920} height={85} fill="#BDB3A0" />
            {Array.from({ length: 10 }, (_, k) => <ellipse key={k} cx={150 + k * 190} cy={822} rx={34} ry={8} fill="#1A1410" />)}
            <ToonRow n={8} x0={110} dx={215} feet={930} t={t} s={0.82} sit seed="lat" rim="#FFC870"
              each={(i) => i === 5 ? { pose: 'raise', face: 'laugh', hold: <g><rect x={-5} y={-260} width={10} height={260} fill="#8A5A2A" /><ellipse cx={0} cy={-280} rx={34} ry={42} fill="#F2C94C" /></g> } : i === 6 ? { pose: 'shock', face: 'worried', look: [-1, -0.6] } : {}} />
          </g>
        ) : null}
        {page === 'faces' ? faces.map((f, i) => (
          <g key={f}>
            <Toon x={130 + (i % 7) * 270} feet={i < 7 ? 520 : 1040} t={t} s={0.95} face={f} pose="stand" seed={`f${i}`} hair={(['short', 'curly', 'bald', 'bun', 'spiky', 'beard', 'long'] as const)[i % 7]} hat={i === 3 ? 'helmet' : i === 9 ? 'tricorn' : 'none'} kind={i % 2 ? 'toga' : 'tunic'} />
            <text x={130 + (i % 7) * 270} y={i < 7 ? 70 : 590} fill="#FFF" fontSize={28} textAnchor="middle" fontFamily="Montserrat" fontWeight={900}>{f}</text>
          </g>
        )) : null}
        {page === 'poses' ? poses.map((p, i) => (
          <g key={p}>
            <Toon x={150 + (i % 5) * 400} feet={i < 5 ? 520 : 1040} t={t} s={0.9} face={p === 'shock' ? 'shock' : 'happy'} pose={p} seed={`p${i}`}
              kind={(['tunic', 'toga', 'robe', 'dress', 'coat', 'modern', 'worker', 'tunic', 'toga', 'coat'] as const)[i]} hat={(['none', 'wreath', 'hood', 'none', 'top', 'cap', 'brim', 'crown', 'helmet', 'tricorn'] as const)[i]} hair={i === 3 ? 'bun' : 'short'} />
            <text x={150 + (i % 5) * 400} y={i < 5 ? 60 : 580} fill="#FFF" fontSize={28} textAnchor="middle" fontFamily="Montserrat" fontWeight={900}>{p}</text>
          </g>
        )) : null}
      </svg>
    </AbsoluteFill>
  );
};
