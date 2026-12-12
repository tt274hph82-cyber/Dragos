import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Person } from './episodes/rusalka/kit';
import { Kelpie } from './episodes/kelpie/kit';
import { Kappa } from './episodes/kappa/kit';

/** Mechanics preview: 6 phases per row. page a = horse walk + gallop, b = kid walk + run + bows. */
export const MechSheet: React.FC<{ page: 'a' | 'b' }> = ({ page }) => {
  const ph = [0, 1, 2, 3, 4, 5];
  const row = (y: number, h: number, draw: (i: number) => React.ReactNode) => <g>
    <rect x={0} y={y} width={1080} height={h} fill={y % 2 ? '#E8E0D0' : '#D8E4E8'} /><path d={`M 0 ${y + h - 40} H 1080`} stroke="#555" strokeWidth={3} />
    {ph.map((i) => <g key={i} transform={`translate(${90 + i * 180} ${y + h - 40})`}>{draw(i)}</g>)}</g>;
  return (
    <AbsoluteFill style={{ background: '#222' }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {page === 'a' ? <g>
          {row(0, 480, (i) => <Kelpie x={0} y={0} s={0.22} t={i * 6} gait={{ mode: 'walk', dist: i * 70 }} />)}
          {row(480, 480, (i) => <Kelpie x={0} y={0} s={0.22} t={i * 6} gait={{ mode: 'gallop', dist: i * 163 }} />)}
          {row(960, 480, (i) => <Kelpie x={0} y={0} s={0.22} t={i * 6} gait={{ mode: 'trot', dist: i * 103 }} />)}
          {row(1440, 480, (i) => <Kappa x={0} y={0} s={0.55} t={i * 6} gait={{ mode: 'walk', dist: i * 18 }} face="grin" />)}
        </g> : <g>
          {row(0, 480, (i) => <Person kind="petya" x={0} y={0} s={0.55} t={i * 6} gait={{ mode: 'walk', dist: i * 28 }} />)}
          {row(480, 480, (i) => <Person kind="mila" x={0} y={0} s={0.55} t={i * 6} gait={{ mode: 'run', dist: i * 58 }} />)}
          {row(960, 480, (i) => <Person kind="grandma" x={0} y={0} s={0.5} t={i * 6} bend={i / 5} />)}
          {row(1440, 480, (i) => <Kappa x={0} y={0} s={0.55} t={i * 6} bow={i / 5} face="polite" />)}
        </g>}
      </svg>
    </AbsoluteFill>
  );
};
