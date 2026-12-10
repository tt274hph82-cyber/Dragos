import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FxDefs } from './episodes/great-stink/shots';
import { KrampusX, MothmanX, BansheeX, LloronaX, BabaYagaX, LilithX, BlackShuckX, ShuckHead, JerseyDevilX, DevilHead } from './episodes/myth-kit';

// Preview of the detailed mythical creatures (myth-kit.tsx). page a: standing; b: alternate poses; c: head close-ups.
export const MythSheet: React.FC<{ page: 'a' | 'b' | 'c' | 'd' | 'e' }> = ({ page }) => {
  const t = useCurrentFrame() + 40;
  const names = ['KRAMPUS', 'MOTHMAN', 'BANSHEE', 'LA LLORONA', 'BABA YAGA', 'LILITH'];
  const b = page === 'b', c = page === 'c';
  const s = c ? 2.4 : b ? 0.62 : 0.8, feet = 1010, cf = [1880, 1890, 1680, 1680, 1700, 1760];
  const figs = [
    (x: number) => <KrampusX x={x} feet={c ? cf[0] : feet} s={s} t={t} pose={b ? 'raise' : 'stand'} />,
    (x: number) => <MothmanX x={x} feet={c ? cf[1] : feet} s={s} t={t} spread={b ? 1 : 0} />,
    (x: number) => <BansheeX x={x} feet={c ? cf[2] : feet} s={s} t={t} wail={b} comb={!b} />,
    (x: number) => <LloronaX x={x} feet={c ? cf[3] : feet} s={s} t={t} skull={b} pose={b ? 'weep' : 'reach'} />,
    (x: number) => <BabaYagaX x={x} feet={c ? cf[4] : feet} s={s} t={t} mortar={b} />,
    (x: number) => <LilithX x={x} feet={c ? cf[5] : feet} s={s} t={t} owls={b} open={b ? 1 : 0} />,
  ];
  return (
    <AbsoluteFill style={{ background: '#1A1A22' }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <FxDefs />
        <defs><radialGradient id="msBg" cx="50%" cy="40%" r="80%"><stop offset="0" stopColor="#3A4050" /><stop offset="1" stopColor="#0E1016" /></radialGradient></defs>
        <rect width={1920} height={1080} fill="url(#msBg)" />
        {page === 'd' ? <g><BlackShuckX x={420} feet={980} s={1.1} t={t} /><BlackShuckX x={1150} feet={980} s={1.1} t={t} dist={t * 9} snarl={1} /><ShuckHead x={1680} y={500} s={0.9} t={t} /></g> : null}
        {page === 'e' ? <g><JerseyDevilX x={380} feet={1000} s={1.1} t={t} /><JerseyDevilX x={1100} feet={1000} s={1.0} t={t} spread={1} scream={1} /><JerseyDevilX x={1560} feet={1000} s={0.7} t={t} fly /><DevilHead x={1700} y={320} s={0.6} t={t} scream={0.8} /></g> : null}
        {page !== 'd' && page !== 'e' && figs.map((F, i) => <g key={i}>
          {c ? <svg x={i * 320} y={0} width={320} height={1080} viewBox={`${i * 320} 0 320 1080`} overflow="hidden">{F(i * 320 + 160)}</svg> : F(160 + i * 320)}
          <text x={160 + i * 320} y={1062} fill="#FFF" fontSize={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900}>{names[i]}</text>
        </g>)}
      </svg>
    </AbsoluteFill>
  );
};
