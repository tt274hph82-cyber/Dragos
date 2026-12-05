import React from 'react';
import { random } from 'remotion';
import { FLOOR, LAMP } from './phys';

// Detailed props for the rig test. Each is drawn around its own centre so physics can move and spin it.

const R = (s: string) => random(s);

/** Leather-bound book. open 0..1 opens it; flap > 0 flips a loose page (radians of the flip). */
export const Book2: React.FC<{ open?: number; flap?: number; r?: number }> = ({ open = 0, flap, r = 0 }) => {
  const lines = (x0: number, w: number) => Array.from({ length: 7 }, (_, i) => <rect key={i} x={x0} y={-11 + i * 4} width={w * (i === 6 ? 0.5 : 0.85 + 0.15 * R(`bl${x0}${i}`))} height={1.6} fill="#8A8070" />);
  if (open < 0.5) return (
    <g transform={`rotate(${r})`}>
      <rect x={-21} y={-15} width={44} height={31} rx={2} fill="#EDE2C6" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={21} y={-13 + i * 5} width={3} height={1} fill="#B8A888" />)}
      <rect x={-24} y={-17} width={44} height={34} rx={3} fill="#6E2222" stroke="#1E0606" strokeWidth={2.5} />
      <rect x={-24} y={-17} width={8} height={34} rx={2} fill="#4A1414" />
      {[-9, 0, 9].map((y) => <rect key={y} x={-24} y={y - 1.5} width={8} height={3} fill="#2E0A0A" />)}
      <rect x={-12} y={-12} width={28} height={24} fill="none" stroke="#D8B060" strokeWidth={1.4} opacity={0.85} />
      <rect x={-6} y={-6} width={16} height={2.5} fill="#E8C070" /><rect x={-4} y={-1} width={12} height={2} fill="#E8C070" opacity={0.8} />
      <path d="M 12 -17 L 20 -17 L 20 -9 Z M 12 17 L 20 17 L 20 9 Z" fill="#2E0A0A" />
      <path d="M 6 17 Q 4 24 8 30" stroke="#C83A3A" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
  const k = Math.min(1, (open - 0.5) * 2 + 0.5);
  const fl = flap ?? 0;
  return (
    <g transform={`rotate(${r})`}>
      <path d={`M ${-48 * k} -15 L 0 -12 L ${48 * k} -15 L ${48 * k} 18 L 0 20 L ${-48 * k} 18 Z`} fill="#6E2222" stroke="#1E0606" strokeWidth={2} />
      <path d={`M ${-45 * k} -13 Q ${-22 * k} -17 0 -10 L 0 16 Q ${-22 * k} 12 ${-45 * k} 15 Z`} fill="#F1E7CD" />
      <path d={`M ${45 * k} -13 Q ${22 * k} -17 0 -10 L 0 16 Q ${22 * k} 12 ${45 * k} 15 Z`} fill="#EADFC2" />
      <g transform={`scale(${k} 1)`}>{lines(-40, 34)}{lines(6, 34)}</g>
      <rect x={-2} y={-11} width={4} height={27} fill="#000" opacity={0.18} />
      {fl ? <path d={`M 0 -10 Q ${22 * Math.cos(fl) * k} ${-16 - 8 * Math.sin(fl)} ${44 * Math.cos(fl) * k} ${-13 - 10 * Math.sin(fl)} L ${44 * Math.cos(fl) * k} ${15 - 10 * Math.sin(fl)} Q ${22 * Math.cos(fl) * k} ${13 - 8 * Math.sin(fl)} 0 16 Z`} fill="#FFF8E4" stroke="#C8B890" strokeWidth={1} /> : null}
      <path d="M 2 16 Q 0 24 5 32" stroke="#C83A3A" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Apothecary jar: thick glass, cork, twine, paper label, glowing liquid that tilts with `slosh` (rad). */
export const Jar2: React.FC<{ id: string; c?: string; slosh?: number; t: number; w?: number; h?: number; level?: number; glow?: number }> = ({ id, c = '#6AF0A0', slosh = 0, t, w = 40, h = 56, level = 0.62, glow = 1 }) => {
  const hw = w / 2, top = -h / 2, bot = h / 2, neck = hw * 0.62;
  const body = `M ${-neck} ${top + 8} L ${-neck} ${top + 13} Q ${-hw} ${top + 15} ${-hw} ${top + 24} L ${-hw} ${bot - 6} Q ${-hw} ${bot} ${-hw + 6} ${bot} L ${hw - 6} ${bot} Q ${hw} ${bot} ${hw} ${bot - 6} L ${hw} ${top + 24} Q ${hw} ${top + 15} ${neck} ${top + 13} L ${neck} ${top + 8} Z`;
  const ly = bot - (h - 10) * level;
  return (
    <g>
      <defs><clipPath id={`jc${id}`}><path d={body} /></clipPath></defs>
      <circle r={w * 1.25} fill={c} opacity={0.16 * glow} filter="url(#rtB8)" />
      <path d={body} fill="#9CC8C0" opacity={0.22} />
      <g clipPath={`url(#jc${id})`}>
        <g transform={`rotate(${(slosh * 180) / Math.PI} 0 ${ly})`}>
          <rect x={-w} y={ly} width={w * 2} height={h} fill={c} opacity={0.82} />
          <rect x={-w} y={ly - 1.5} width={w * 2} height={3} fill="#FFF" opacity={0.55} />
        </g>
        {Array.from({ length: 5 }, (_, i) => { const ph = (t * (0.5 + R(`bb${id}${i}`) * 0.6) + R(`bp${id}${i}`)) % 1; const by = bot - 4 - ph * (bot - ly - 6);
          return <circle key={i} cx={-hw + 6 + R(`bx${id}${i}`) * (w - 12) + Math.sin(t * 6 + i) * 1.5} cy={by} r={1 + R(`br${id}${i}`) * 1.6} fill="#FFF" opacity={0.6 * (1 - ph)} />; })}
        <rect x={-hw + 3} y={top + 26} width={w - 6} height={h * 0.34} rx={2} fill="#E8DAB4" />
        <rect x={-hw + 7} y={top + 30} width={w - 14} height={2.5} fill="#5A3A20" /><rect x={-hw + 9} y={top + 35} width={w - 18} height={1.6} fill="#8A6A48" />
        <rect x={-hw + 3} y={top + 26} width={w - 6} height={h * 0.34} rx={2} fill="none" stroke="#9A8058" strokeWidth={1} />
      </g>
      <path d={body} fill="none" stroke="#DFF" strokeOpacity={0.55} strokeWidth={2.2} />
      <path d={`M ${-hw + 4} ${top + 26} L ${-hw + 4} ${bot - 8}`} stroke="#FFF" strokeOpacity={0.6} strokeWidth={3} strokeLinecap="round" />
      <path d={`M ${hw - 6} ${top + 30} L ${hw - 6} ${top + 40}`} stroke="#FFF" strokeOpacity={0.4} strokeWidth={2} strokeLinecap="round" />
      <ellipse cx={0} cy={bot - 2} rx={hw - 4} ry={2.5} fill="#FFF" opacity={0.25} />
      <rect x={-neck - 2} y={top} width={neck * 2 + 4} height={10} rx={2} fill="#9A7448" stroke="#4A3018" strokeWidth={1.5} />
      {[-0.5, 0, 0.5].map((k) => <rect key={k} x={k * neck - 0.6} y={top + 1} width={1.2} height={8} fill="#6A4A28" />)}
      <path d={`M ${-neck} ${top + 11} L ${neck} ${top + 11}`} stroke="#C8A870" strokeWidth={2.4} />
      <path d={`M ${neck - 1} ${top + 11} q 5 5 2 11`} stroke="#C8A870" strokeWidth={1.6} fill="none" />
    </g>
  );
};

/** Turned-wood chair, drawn with its back foot at (0,0) so it can rock and fall about it. */
export const Chair2: React.FC = () => {
  const leg = (x: number) => <path d={`M ${x - 5} -124 L ${x + 5} -124 L ${x + 4} -96 Q ${x + 8} -86 ${x + 4} -76 L ${x + 4} -40 Q ${x + 7} -32 ${x + 4} -24 L ${x + 4} 0 L ${x - 4} 0 L ${x - 4} -24 Q ${x - 7} -32 ${x - 4} -40 L ${x - 4} -76 Q ${x - 8} -86 ${x - 4} -96 Z`} fill="#3A2210" stroke="#FFC870" strokeOpacity={0.35} strokeWidth={1.5} />;
  return (
    <g transform="translate(-46 0)">
      {leg(-40)}{leg(40)}
      <rect x={-40} y={-56} width={80} height={6} fill="#2E1A0A" />
      <path d="M -54 -138 L 54 -138 L 52 -124 L -52 -124 Z" fill="#5A3818" stroke="#FFC870" strokeOpacity={0.5} strokeWidth={2} />
      <rect x={-52} y={-126} width={104} height={4} fill="#2A1608" />
      {[-30, -8, 14, 36].map((x) => <path key={x} d={`M ${x} -136 q 6 2 12 0`} stroke="#7A5028" strokeWidth={1.2} fill="none" />)}
      <path d="M 36 -138 L 38 -296 Q 44 -308 52 -296 L 52 -138 Z" fill="#3A2210" stroke="#FFC870" strokeOpacity={0.4} strokeWidth={2} />
      <path d="M 26 -292 Q 44 -312 60 -292 L 60 -276 L 26 -276 Z" fill="#4A2E18" stroke="#FFC870" strokeOpacity={0.45} strokeWidth={1.5} />
      {[-250, -214, -178].map((y) => <rect key={y} x={30} y={y} width={26} height={7} rx={3} fill="#4A2E18" />)}
      <path d="M 44 -290 L 44 -150" stroke="#6A4420" strokeWidth={1.2} opacity={0.6} />
    </g>
  );
};

/** Hanging lamp on a chain: shade, bulb, filament glow and its light cone, all swinging by `th`. */
export const Lamp: React.FC<{ th: number; fl: number; t: number }> = ({ th, fl }) => {
  const { px, py, len } = LAMP;
  const links = Math.floor((len - 30) / 16);
  return (
    <g transform={`rotate(${(-th * 180) / Math.PI} ${px} ${py})`}>
      <path d={`M ${px - 150} ${py + len + 30} L ${px + 150} ${py + len + 30} L ${px + 560} ${py + len + 760} L ${px - 560} ${py + len + 760} Z`} fill="url(#rtCone)" opacity={fl} />
      <circle cx={px} cy={py + len + 24} r={270} fill="url(#rtLamp)" opacity={fl} />
      {Array.from({ length: links }, (_, i) => <ellipse key={i} cx={px} cy={py + 8 + i * 16} rx={i % 2 ? 2.5 : 5} ry={9} fill="none" stroke="#2A2A2A" strokeWidth={3} />)}
      <rect x={px - 10} y={py + len - 34} width={20} height={14} rx={3} fill="#5A4A30" />
      <path d={`M ${px - 22} ${py + len - 22} L ${px + 22} ${py + len - 22} L ${px + 70} ${py + len + 20} L ${px - 70} ${py + len + 20} Z`} fill="#2E3A2E" stroke="#C8A050" strokeWidth={3} />
      <path d={`M ${px - 16} ${py + len - 18} L ${px - 52} ${py + len + 14}`} stroke="#5A7058" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      <ellipse cx={px} cy={py + len + 20} rx={70} ry={8} fill="#C8A050" />
      <ellipse cx={px} cy={py + len + 22} rx={64} ry={5} fill="#FFE6A8" opacity={0.9 * fl} />
      <circle cx={px} cy={py + len + 30} r={15} fill="#FFF4D0" />
      <path d={`M ${px - 5} ${py + len + 31} l 3 -5 l 4 5 l 3 -5`} stroke="#FFB040" strokeWidth={1.5} fill="none" />
      <circle cx={px} cy={py + len + 30} r={40} fill="#FFE0A0" opacity={0.45 * fl} filter="url(#rtB8)" />
    </g>
  );
};

/** Side table with a candle, mortar and pestle and a brass balance whose pans swing with `beam` (rad). */
export const Table: React.FC<{ x: number; t: number; beam: number; lean: number }> = ({ x, t, beam, lean }) => {
  const top = FLOOR - 210;
  const fl = 1 + 0.12 * Math.sin(t * 17) * Math.sin(t * 7.3);
  const tip = lean * 22 + 2.5 * Math.sin(t * 11) + 1.5 * Math.sin(t * 23);
  const bx = x + 90, by = top - 96, arm = 60;
  const pan = (s: number) => { const ex = bx + s * arm * Math.cos(beam), ey = by + s * arm * Math.sin(beam), sw = -beam * 0.6 + 0.08 * Math.sin(t * 3 + s);
    return <g key={s} transform={`rotate(${(sw * 180) / Math.PI} ${ex} ${ey})`}><path d={`M ${ex} ${ey} L ${ex - 20} ${ey + 46} M ${ex} ${ey} L ${ex + 20} ${ey + 46}`} stroke="#C8A050" strokeWidth={1.5} /><path d={`M ${ex - 26} ${ey + 46} Q ${ex} ${ey + 60} ${ex + 26} ${ey + 46} Z`} fill="#B88A38" stroke="#5A3A10" strokeWidth={2} /></g>; };
  return (
    <g>
      <rect x={x - 90} y={top} width={240} height={14} rx={3} fill="#4A2E18" stroke="#FFC870" strokeOpacity={0.35} strokeWidth={2} />
      <rect x={x - 84} y={top + 14} width={228} height={22} fill="#3A2210" />
      <rect x={x - 6} y={top + 20} width={16} height={6} rx={3} fill="#C8A050" />
      {[-80, 130].map((lx) => <rect key={lx} x={x + lx} y={top + 36} width={12} height={FLOOR - top - 36} fill="#2E1A0A" />)}
      {/* mortar and pestle */}
      <path d={`M ${x - 70} ${top - 30} L ${x - 14} ${top - 30} Q ${x - 18} ${top - 2} ${x - 42} ${top} Q ${x - 66} ${top - 2} ${x - 70} ${top - 30} Z`} fill="#8A8A90" stroke="#2A2A30" strokeWidth={2} />
      <rect x={x - 46} y={top - 64} width={9} height={44} rx={4} transform={`rotate(24 ${x - 42} ${top - 30})`} fill="#B0B0B8" stroke="#2A2A30" strokeWidth={1.5} />
      {/* balance */}
      <rect x={bx - 22} y={top - 8} width={44} height={8} rx={2} fill="#7A5A28" />
      <rect x={bx - 3} y={by} width={6} height={top - by - 8} fill="#C8A050" />
      <path d={`M ${bx - arm * Math.cos(beam)} ${by - arm * Math.sin(beam)} L ${bx + arm * Math.cos(beam)} ${by + arm * Math.sin(beam)}`} stroke="#D8B060" strokeWidth={4} strokeLinecap="round" />
      <circle cx={bx} cy={by} r={5} fill="#E8C070" />
      {pan(-1)}{pan(1)}
      {/* candle */}
      <g transform={`translate(${x + 30} ${top})`}>
        <ellipse cx={0} cy={-2} rx={20} ry={5} fill="#8A6A30" />
        <rect x={-9} y={-64} width={18} height={62} rx={3} fill="#EFE6CC" />
        <path d="M 9 -60 q 4 10 1 22 q -3 -6 -1 -22" fill="#F8F0DC" />
        <rect x={-1} y={-72} width={2} height={9} fill="#2A2018" />
        <circle cx={tip * 0.4} cy={-84} r={40 * fl} fill="#FFB050" opacity={0.25} filter="url(#rtB8)" />
        <path d={`M -6 -68 Q -7 -80 ${tip} ${-96 * fl + 4} Q 7 -80 6 -68 Q 0 -62 -6 -68 Z`} fill="#FFC860" />
        <path d={`M -3 -68 Q -3 -76 ${tip * 0.6} ${-84 * fl + 2} Q 3 -76 3 -68 Q 0 -65 -3 -68 Z`} fill="#FFF6D8" />
      </g>
    </g>
  );
};

/** A moth circling the bulb, wings beating. */
export const Moth: React.FC<{ bx: number; by: number; t: number }> = ({ bx, by, t }) => {
  const x = bx + 70 * Math.sin(t * 2.7) + 24 * Math.sin(t * 7.9), y = by + 20 + 34 * Math.sin(t * 3.9 + 1) + 12 * Math.cos(t * 11);
  const vx = 70 * 2.7 * Math.cos(t * 2.7), wing = Math.abs(Math.sin(t * 55));
  return (
    <g transform={`translate(${x} ${y}) scale(${vx > 0 ? 1 : -1} 1)`}>
      <ellipse rx={6} ry={2.5} fill="#3A3028" />
      <path d={`M -2 0 L -10 ${-12 * wing - 2} L 6 ${-10 * wing - 1} Z`} fill="#C8B898" opacity={0.85} />
      <path d={`M -2 0 L -8 ${10 * wing + 2} L 4 ${8 * wing + 1} Z`} fill="#A89878" opacity={0.7} />
    </g>
  );
};

/** Dust motes drifting through the lamp light. */
export const Motes: React.FC<{ t: number; th: number }> = ({ t, th }) => (
  <g>
    {Array.from({ length: 46 }, (_, i) => {
      const y = 680 + ((R(`my${i}`) * 640 - t * (6 + R(`ms${i}`) * 10)) % 640 + 640) % 640;
      const x = LAMP.px + Math.sin(th) * (y - LAMP.py) + (R(`mx${i}`) - 0.5) * (100 + (y - 640) * 1.4) + 14 * Math.sin(t * 0.7 + i);
      return <circle key={i} cx={x} cy={y} r={1 + R(`mr${i}`) * 1.8} fill="#FFE8B8" opacity={(0.25 + 0.4 * R(`mo${i}`)) * (0.6 + 0.4 * Math.sin(t * 2 + i))} />;
    })}
  </g>
);

/** Dust puff kicked up where something hits the floor. */
export const Puff: React.FC<{ x: number; k: number; size?: number; seed: string }> = ({ x, k, size = 1, seed }) => {
  if (k <= 0 || k > 1.2) return null;
  return (
    <g opacity={Math.max(0, 1 - k / 1.2) * 0.7}>
      {Array.from({ length: 9 }, (_, i) => { const s = (R(`${seed}${i}`) - 0.5) * 2; const e = 1 - Math.exp(-k * 5);
        return <circle key={i} cx={x + s * 90 * size * e} cy={FLOOR - 6 - (18 + R(`${seed}y${i}`) * 34) * size * e} r={(10 + 18 * e) * size * (0.6 + R(`${seed}r${i}`) * 0.6)} fill="#8A7A66" opacity={0.5} filter="url(#rtB8)" />; })}
    </g>
  );
};
