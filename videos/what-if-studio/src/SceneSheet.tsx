import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Mountains, Cloud, Hills, Oak, Fir, BareTree, House, Crate, Carton, Barrel, Rock, Fence } from './episodes/scene-kit';

// Preview of the detailed scenery kit (scene-kit.tsx). page a: day landscape; b: winter night; c: props.
export const SceneSheet: React.FC<{ page: 'a' | 'b' | 'c' }> = ({ page }) => {
  const t = useCurrentFrame() + 40;
  const night = page === 'b';
  return (
    <AbsoluteFill style={{ background: '#1A1A22' }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs><linearGradient id="ssSky" x1="0" y1="0" x2="0" y2="1">{night ? <><stop offset="0" stopColor="#060A18" /><stop offset="1" stopColor="#2A3A5A" /></> : <><stop offset="0" stopColor="#5A9AD8" /><stop offset="1" stopColor="#CDE4F4" /></>}</linearGradient></defs>
        <rect width={1080} height={1920} fill={page === 'c' ? '#8A9AA8' : 'url(#ssSky)'} />
        {page === 'a' ? <g>
          <circle cx={830} cy={330} r={90} fill="#FFF4C8" /><circle cx={830} cy={330} r={160} fill="#FFF4C8" opacity={0.25} />
          <Cloud x={240} y={300} s={0.9} seed="c1" t={t} /><Cloud x={760} y={520} s={0.6} seed="c2" t={t} />
          <Mountains id="ma" y={1100} h={620} layers={3} sky="#CDE4F4" far="#7A90B0" near="#4A5A4A" snow={0.3} />
          <Hills id="ha" y={1180} c="#6A9A3A" amp={40} tufts={30} />
          <Fir x={90} y={1290} s={0.7} seed="f1" t={t} /><Fir x={170} y={1320} s={0.55} seed="f2" t={t} />
          <House x={420} y={1420} s={0.95} seed="h1" t={t} />
          <Hills id="hb" y={1500} c="#5A8A2E" amp={30} tufts={60} flowers path />
          <Oak x={900} y={1640} s={0.95} seed="o1" t={t} />
          <Fence x0={80} x1={560} y={1700} />
          <Rock x={700} y={1760} s={0.6} seed="r1" moss />
        </g> : null}
        {page === 'b' ? <g>
          <circle cx={780} cy={360} r={80} fill="#E8EEF4" /><circle cx={780} cy={360} r={170} fill="#E8EEF4" opacity={0.15} />
          <Mountains id="mb" y={1080} h={640} layers={4} sky="#2A3A5A" far="#3A4A6A" near="#1A2232" snow={0.45} />
          <Hills id="hc" y={1200} amp={30} snow tufts={30} />
          <BareTree x={140} y={1300} s={1.1} seed="bt" t={t} snow />
          <House x={440} y={1440} s={1.0} seed="h2" t={t} snow night lit />
          <Fir x={920} y={1520} s={0.9} seed="f3" t={t} snow night />
          <Hills id="hd" y={1580} amp={20} snow tufts={40} />
          <Fence x0={60} x1={620} y={1700} snow night />
          <Rock x={820} y={1780} s={0.6} seed="r2" snow night />
        </g> : null}
        {page === 'c' ? <g>
          <rect y={1000} width={1080} height={920} fill="#6A6460" />
          <Crate x={200} y={760} size={240} seed="k1" label="FRAGILE" />
          <Carton x={620} y={760} size={230} seed="k2" />
          <Carton x={260} y={1240} size={200} seed="k3" open={1} />
          <Barrel x={720} y={1260} s={1.0} />
          <Rock x={240} y={1700} s={0.9} seed="r3" moss />
          <Oak x={800} y={1820} s={0.7} seed="o2" t={t} />
        </g> : null}
      </svg>
    </AbsoluteFill>
  );
};
