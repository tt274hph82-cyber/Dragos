import React from 'react';
import { AbsoluteFill, useCurrentFrame, random } from 'remotion';
import { Rig, Pose, stand, walk, sneak, run, bend, sitPose, mix, ease, eout, clamp, settle, lerp, backOut } from './rig';

// Rig v2 test (12 s, 9:16): an original night scene in an old apothecary. A man walks in, stops, bends down for a
// dropped book, walks to a chair, turns, sits and reads; a thief sneaks in behind him, reaches up for a glowing jar,
// freezes when the man jumps, turns and runs; the man stands up, turns and points.

const FLOOR = 1300;
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

type St = { x: number; face: number; pose: Pose; f?: any; hold?: React.ReactNode; holdL?: React.ReactNode; look?: [number, number] };

const Book: React.FC<{ open?: number; r?: number }> = ({ open = 0, r = 0 }) => (
  <g transform={`rotate(${r})`}>
    <rect x={-22} y={-14} width={44} height={30} rx={3} fill="#7A2A2A" stroke="#2A0A0A" strokeWidth={3} />
    {open > 0 ? <rect x={-20} y={-12} width={40 * open} height={26} fill="#EADFC4" /> : <rect x={-18} y={10} width={38} height={5} fill="#EADFC4" />}
  </g>
);
const Jar: React.FC<{ c?: string; glow?: number }> = ({ c = '#6AF0A0', glow = 1 }) => (
  <g>
    <circle cx={0} cy={0} r={46} fill={c} opacity={0.18 * glow} filter="url(#rtB8)" />
    <rect x={-14} y={-26} width={28} height={8} rx={2} fill="#8A6A3A" />
    <path d="M -16 -18 Q -20 -6 -18 16 Q -16 22 0 22 Q 16 22 18 16 Q 20 -6 16 -18 Z" fill={c} opacity={0.85} stroke="#0A2A1A" strokeWidth={2} />
    <ellipse cx={-6} cy={-4} rx={4} ry={9} fill="#FFF" opacity={0.5} />
  </g>
);

const A = (t: number): St => {
  // walk in
  if (t < 2.8) return { x: 60 + 150 * t, face: 1, pose: walk(150 * t), f: 'neutral' };
  if (t < 3.25) { const k = ease(seg(t, 2.8, 3.25)); const p = mix(walk(420), stand(t), k); p.lean += 0.12 * Math.sin(seg(t, 2.8, 3.25) * Math.PI); return { x: 480 + 8 * eout(seg(t, 2.8, 3.25)), face: 1, pose: p, f: 'neutral', look: [0.4, 0.6] }; }
  // bend down for the book, come back up with it
  if (t < 4.9) {
    const k = t < 3.9 ? ease(seg(t, 3.25, 3.85)) : 1 - ease(seg(t, 4.0, 4.75));
    const p = bend(t, k);
    if (t > 4.75) p.lean += 0.06 * (1 - settle(t - 4.75));
    return { x: 488, face: 1, pose: p, f: 'neutral', look: [0.5, 0.9], hold: t > 3.9 ? <Book r={-10} /> : undefined };
  }
  // walk to the chair
  if (t < 5.75) { const d = 150 * (t - 4.9); const k = Math.min(seg(t, 4.9, 5.1), 1 - seg(t, 5.55, 5.75)); return { x: 488 + d, face: 1, pose: mix(stand(t), walk(d), ease(k)), f: 'neutral', hold: <Book r={-10} /> }; }
  // turn around
  if (t < 6.0) { const k = seg(t, 5.75, 6.0); return { x: 615, face: Math.cos(k * Math.PI) || 0.01, pose: stand(t), f: 'neutral', hold: <Book r={-10} /> }; }
  // sit down (anticipation, lower, settle)
  if (t < 7.1) { const k = seg(t, 6.0, 6.85); const p = sitPose(t, k); if (t > 6.85) p.py -= 6 * Math.sin((t - 6.85) * 18) * Math.exp(-(t - 6.85) * 10); return { x: 615, face: -1, pose: p, f: 'neutral', hold: <Book r={-10} /> }; }
  // reading
  const read = (p: Pose, tt: number) => { p.ar = [1.05, 1.0]; p.al = [0.95, 1.1]; p.head = 0.28 + 0.03 * Math.sin(tt * 2.5); return p; };
  if (t < 8.7) { const k = ease(seg(t, 7.1, 7.5)); const p = sitPose(t, 1); const r = read(sitPose(t, 1), t); return { x: 615, face: -1, pose: mix(p, r, k), f: 'read', hold: <Book open={k} r={-80} /> }; }
  // startle: jumps in the seat, book flies
  if (t < 9.3) { const k = t - 8.7; const p = read(sitPose(t, 1), t); p.py += 34 * Math.exp(-k * 7) * Math.abs(Math.cos(k * 14)); p.head = lerp(0.28, -0.25, eout(k / 0.15)); p.ar = [lerp(1.05, 2.2, eout(k / 0.12)), 0.6]; p.al = [lerp(0.95, 1.9, eout(k / 0.12)), 0.7]; return { x: 615, face: -1, pose: p, f: 'shock', look: [-0.8, -0.2] }; }
  // stand up (lean forward first), turn, point
  if (t < 10.15) { const k = 1 - seg(t, 9.3, 10.1); const p = sitPose(t, k); return { x: 615, face: -1, pose: p, f: 'shock', look: [-0.8, 0] }; }
  if (t < 10.4) { const k = seg(t, 10.15, 10.4); return { x: 615, face: Math.cos(k * Math.PI) || -0.01, pose: stand(t), f: 'shock' }; }
  const k = t - 10.4; const p = stand(t);
  p.ar = [lerp(0.08, 1.55, backOut(k / 0.35)), 0.04]; p.lean = 0.03 + 0.12 * (1 - settle(k)); p.head = -0.08;
  return { x: 615 + 10 * eout(k / 0.3), face: 1, pose: p, f: 'shock', look: [1, -0.1] };
};

const B = (t: number): St | null => {
  if (t < 2.6) return null;
  const sx = (tt: number) => 1180 - 55 * (tt - 2.6);
  if (t < 7.4) return { x: sx(t), face: -1, pose: sneak(55 * (t - 2.6)), f: 'sly', look: [0.6, -0.3] };
  // reach up for the jar on the shelf
  if (t < 8.75) {
    const k = t < 8.1 ? ease(seg(t, 7.4, 8.0)) : 1 - 0.45 * ease(seg(t, 8.1, 8.5));
    const p = mix(mix(sneak(264), stand(t), ease(seg(t, 7.4, 7.7))), stand(t), 0);
    p.ar = [lerp(0.6, 2.75, k), lerp(1.2, 0.15, k)]; p.lean = lerp(0.3, -0.12, k); p.head = -0.35 * k;
    if (t > 7.8) { p.fr = { x: 22, y: 8 * Math.min(1, k) }; p.tr = 0.6 * k; p.py += 8 * k; }
    return { x: sx(7.4), face: -1, pose: p, f: 'sly', look: [0.4, -0.9], hold: t > 8.05 ? <Jar /> : undefined };
  }
  // freeze when the man jumps
  if (t < 9.05) { const p = stand(t); p.ar = [1.6, 0.9]; p.lean = -0.08; p.py += 6; return { x: sx(7.4), face: -1, pose: p, f: 'shock', look: [1, 0], hold: <Jar /> }; }
  if (t < 9.2) { const k = seg(t, 9.05, 9.2); const p = stand(t); p.ar = [1.6, 0.9]; return { x: sx(7.4), face: -Math.cos(k * Math.PI) || 0.01, pose: p, f: 'shock', hold: <Jar /> }; }
  // run away, accelerating
  const dt = t - 9.2, d = 620 * dt - 120 * (1 - Math.exp(-dt / 0.19));
  if (sx(7.4) + d > 1400) return null;
  const p = mix(stand(t), run(d), ease(dt / 0.15)); p.ar = [1.4, 1.6];
  return { x: sx(7.4) + d, face: 1, pose: p, f: 'shock', look: [1, 0], hold: <Jar /> };
};

const Room: React.FC<{ t: number }> = ({ t }) => {
  const fl = 0.9 + 0.1 * Math.sin(t * 13) * Math.sin(t * 5.1);
  const jars = ['#6AF0A0', '#FFB84A', '#7AB8FF', '#FF7A8A', '#D8E86A'];
  return (
    <g>
      <defs>
        <pattern id="rtBrick" width={120} height={56} patternUnits="userSpaceOnUse">
          <rect width={120} height={56} fill="#1D3B3A" />
          <rect x={2} y={2} width={56} height={24} rx={3} fill="#24504C" /><rect x={62} y={2} width={56} height={24} rx={3} fill="#21483F" />
          <rect x={-28} y={30} width={56} height={24} rx={3} fill="#214A45" /><rect x={32} y={30} width={56} height={24} rx={3} fill="#26544F" /><rect x={92} y={30} width={56} height={24} rx={3} fill="#1F4642" />
        </pattern>
        <pattern id="rtBoard" width={240} height={40} patternUnits="userSpaceOnUse"><rect width={240} height={40} fill="#3A2416" /><rect y={0} width={240} height={3} fill="#24160C" /><rect x={160} y={0} width={3} height={40} fill="#24160C" /></pattern>
        <radialGradient id="rtLamp"><stop offset="0" stopColor="#FFD890" stopOpacity={0.7} /><stop offset="0.5" stopColor="#FFB050" stopOpacity={0.18} /><stop offset="1" stopColor="#FFB050" stopOpacity={0} /></radialGradient>
        <linearGradient id="rtCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD890" stopOpacity={0.35} /><stop offset="1" stopColor="#FFD890" stopOpacity={0} /></linearGradient>
        <radialGradient id="rtVig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.75} /></radialGradient>
        <filter id="rtB8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={8} /></filter>
        <filter id="rtB20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={20} /></filter>
      </defs>
      <rect width={1080} height={1920} fill="#0C1416" />
      <rect x={-200} y={200} width={1480} height={FLOOR - 200} fill="url(#rtBrick)" />
      <rect x={-200} y={200} width={1480} height={FLOOR - 200} fill="#000" opacity={0.25} />
      {/* window with the moon */}
      <g transform="translate(170 470)">
        <path d="M -110 160 L -110 -40 Q -110 -130 0 -130 Q 110 -130 110 -40 L 110 160 Z" fill="#0E2238" stroke="#3A2A1A" strokeWidth={14} />
        <circle cx={40} cy={-50} r={32} fill="#F2EED8" /><circle cx={40} cy={-50} r={90} fill="#BFD8FF" opacity={0.12} filter="url(#rtB20)" />
        {[[-80, 120, 40, 70], [-30, 100, 34, 90], [30, 120, 50, 60]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y - h + 40} width={w} height={h} fill="#08121E" />)}
        <path d="M 0 -130 L 0 160 M -110 30 L 110 30" stroke="#3A2A1A" strokeWidth={10} />
      </g>
      {/* shelves with jars */}
      {[560, 760].map((y, r) => (
        <g key={y}>
          <rect x={640} y={y} width={440} height={16} fill="#5A3A20" /><rect x={640} y={y + 16} width={440} height={6} fill="#2A1A0C" />
          {Array.from({ length: 7 }, (_, i) => { const c = jars[(i + r * 2) % 5], h = 40 + random(`jh${r}${i}`) * 40, x = 670 + i * 58; const gone = r === 0 && i === 4 && t > 8.05;
            return gone ? null : <g key={i}><rect x={x} y={y - h} width={40} height={h} rx={6} fill={c} opacity={0.75} /><rect x={x + 4} y={y - h - 8} width={32} height={10} rx={2} fill="#7A5A30" /><rect x={x + 8} y={y - h + 8} width={6} height={h - 16} fill="#FFF" opacity={0.3} /><circle cx={x + 20} cy={y - h / 2} r={30} fill={c} opacity={0.12} filter="url(#rtB8)" /></g>; })}
        </g>
      ))}
      {/* the hanging lamp and its light */}
      <path d="M 540 200 L 540 360" stroke="#1A1A1A" strokeWidth={4} />
      <path d="M 500 360 L 580 360 L 600 400 L 480 400 Z" fill="#2A2A30" />
      <circle cx={540} cy={402} r={14} fill="#FFF0C8" />
      <path d="M 480 400 L 600 400 L 900 1300 L 180 1300 Z" fill="url(#rtCone)" opacity={fl} />
      <circle cx={540} cy={420} r={260} fill="url(#rtLamp)" opacity={fl} />
      {/* floor */}
      <rect x={-200} y={FLOOR} width={1480} height={620} fill="url(#rtBoard)" />
      <rect x={-200} y={FLOOR} width={1480} height={620} fill="#000" opacity={0.35} />
      <ellipse cx={540} cy={FLOOR + 40} rx={420} ry={60} fill="#FFC870" opacity={0.08 * fl} filter="url(#rtB20)" />
      <rect x={-200} y={FLOOR - 6} width={1480} height={10} fill="#2A1A0C" />
    </g>
  );
};
const Chair: React.FC = () => (
  <g transform={`translate(655 ${FLOOR})`}>
    <rect x={-50} y={-136} width={100} height={14} rx={4} fill="#4A2E18" stroke="#FFC870" strokeWidth={2} strokeOpacity={0.5} />
    <rect x={-46} y={-124} width={10} height={124} fill="#3A2210" /><rect x={36} y={-124} width={10} height={124} fill="#3A2210" />
    <rect x={38} y={-300} width={12} height={176} fill="#3A2210" stroke="#FFC870" strokeWidth={2} strokeOpacity={0.4} />
    {[-270, -230, -190].map((y) => <rect key={y} x={30} y={y} width={22} height={8} fill="#4A2E18" />)}
  </g>
);

export const RigTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30;
  const a = A(t), b = B(t);
  const cam = 1 + 0.06 * (t / 12), cx = 540 + 40 * Math.sin(t * 0.2);
  const bookFly = t >= 8.7 && t < 9.6 ? t - 8.7 : -1;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <g transform={`translate(540 1050) scale(${cam}) translate(${-cx} -1050)`}>
          <Room t={t} />
          {/* the book on the floor before he picks it up */}
          {t < 3.9 ? <g transform={`translate(${488 + 92} ${FLOOR - 8})`}><Book /></g> : null}
          {t >= 9.6 || bookFly >= 0 ? (() => { const k = Math.min(bookFly >= 0 ? bookFly : 0.9, 0.9); return <g transform={`translate(${560 - 260 * k} ${FLOOR - 230 - 520 * k + 820 * k * k * 0.9 + (t >= 9.6 ? 0 : 0)}) rotate(${-k * 540})`}><Book open={1} /></g>; })() : null}
          <Chair />
          {b ? <Rig t={t} x={b.x} floor={FLOOR} pose={b.pose} dir={b.face} face={b.f} hold={b.hold} look={b.look} hat="cap" rim="#7AE8C0" seed="b" /> : null}
          <Rig t={t} x={a.x} floor={FLOOR} pose={a.pose} dir={a.face} face={a.f} hold={a.hold} look={a.look} hat="bowler" seed="a" />
        </g>
        <rect width={1080} height={1920} fill="url(#rtVig)" />
      </svg>
    </AbsoluteFill>
  );
};
