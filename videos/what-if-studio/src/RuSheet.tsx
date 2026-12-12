import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Sky, DUSK, Person, P, Herb, Izba, River, Reeds, Birch, Willow, MoonD, Nettles, Grass, Land } from './episodes/rusalka/kit';

/** Preview of the Rule Tales flat-vector kit (rusalka episode). */
export const RuSheet: React.FC<{ page: 'a' | 'b' }> = ({ page }) => {
  const t = 20;
  return (
    <AbsoluteFill style={{ background: '#222' }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {page === 'a' ? <g>
          <Sky id="a" stops={DUSK} />
          <MoonD x={820} y={420} r={80} />
          <Birch x={120} y={1200} s={0.8} t={t} />
          <Izba x={620} y={1150} s={0.7} lit />
          <Land y={1150} c="#5A7A4A" />
          <Person kind="mila" x={200} y={1500} t={t} face="smile" pose={P.hold} hold={<Herb x={0} y={0} s={0.35} />} />
          <Person kind="petya" x={460} y={1500} t={t} face="laugh" pose={P.wave} />
          <Person kind="grandma" x={720} y={1520} t={t} face="stern" pose={P.finger} />
          <Person kind="rusalka" x={540} y={1900} s={0.8} t={t} face="sweet" pose={P.reach} />
        </g> : <g>
          <Sky id="b" stops={DUSK} />
          <River y={900} t={t} />
          <Willow x={300} y={900} s={0.8} t={t} />
          <Reeds x={900} y={1000} t={t} />
          <Herb x={300} y={1400} s={1} glow={1} />
          <Herb x={760} y={1400} s={1} kind="parsley" />
          <Nettles x={540} y={1900} t={t} />
          <Grass y={1900} t={t} />
          <g transform="translate(0 -500)"><Person kind="mila" x={250} y={1900} s={1.6} t={t} face="scared" pose={P.cheeks} /><Person kind="rusalka" x={760} y={1900} s={1.5} t={t} face="shriek" pose={P.up} /></g>
        </g>}
      </svg>
    </AbsoluteFill>
  );
};
