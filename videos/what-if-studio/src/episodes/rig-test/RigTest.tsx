import React from 'react';
import { AbsoluteFill, useCurrentFrame, random } from 'remotion';
import { FLOOR, world, jarFall, shard, slosh, quake, JAR0, CHAIR0, LAMP } from './phys';
import { Book2, Jar2, Chair2, Lamp, Table, Moth, Motes, Puff } from './objects';
import { Rig, Pose, stand, walk, sneak, run, bend, sitPose, mix, ease, eout, clamp, settle, lerp, backOut } from './rig';

// Rig v2 test (12 s, 9:16): an original night scene in an old apothecary. A man walks in, stops, bends down for a
// dropped book, walks to a chair, turns, sits and reads; a thief sneaks in behind him, reaches up for a glowing jar,
// freezes when the man jumps, turns and runs; the man stands up, turns and points.

const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

type St = { x: number; face: number; pose: Pose; f?: any; hold?: React.ReactNode; holdL?: React.ReactNode; look?: [number, number] };

const A = (t: number): St => {
  // walk in
  if (t < 2.8) return { x: 60 + 150 * t, face: 1, pose: walk(150 * t), f: 'neutral' };
  if (t < 3.25) { const k = ease(seg(t, 2.8, 3.25)); const p = mix(walk(420), stand(t), k); p.lean += 0.12 * Math.sin(seg(t, 2.8, 3.25) * Math.PI); return { x: 480 + 8 * eout(seg(t, 2.8, 3.25)), face: 1, pose: p, f: 'neutral', look: [0.4, 0.6] }; }
  // bend down for the book, come back up with it
  if (t < 4.9) {
    const k = t < 3.9 ? ease(seg(t, 3.25, 3.85)) : 1 - ease(seg(t, 4.0, 4.75));
    const p = bend(t, k);
    if (t > 4.75) p.lean += 0.06 * (1 - settle(t - 4.75));
    return { x: 488, face: 1, pose: p, f: 'neutral', look: [0.5, 0.9], hold: t > 3.9 ? <Book2 r={-10} /> : undefined };
  }
  // walk to the chair
  if (t < 5.75) { const d = 150 * (t - 4.9); const k = Math.min(seg(t, 4.9, 5.1), 1 - seg(t, 5.55, 5.75)); return { x: 488 + d, face: 1, pose: mix(stand(t), walk(d), ease(k)), f: 'neutral', hold: <Book2 r={-10} /> }; }
  // turn around
  if (t < 6.0) { const k = seg(t, 5.75, 6.0); return { x: 615, face: Math.cos(k * Math.PI) || 0.01, pose: stand(t), f: 'neutral', hold: <Book2 r={-10} /> }; }
  // sit down (anticipation, lower, settle)
  if (t < 7.1) { const k = seg(t, 6.0, 6.85); const p = sitPose(t, k); if (t > 6.85) p.py -= 6 * Math.sin((t - 6.85) * 18) * Math.exp(-(t - 6.85) * 10); return { x: 615, face: -1, pose: p, f: 'neutral', hold: <Book2 r={-10} /> }; }
  // reading
  const read = (p: Pose, tt: number) => { p.ar = [1.05, 1.0]; p.al = [0.95, 1.1]; p.head = 0.28 + 0.03 * Math.sin(tt * 2.5); return p; };
  if (t < 8.7) { const k = ease(seg(t, 7.1, 7.5)); const p = sitPose(t, 1); const r = read(sitPose(t, 1), t); return { x: 615, face: -1, pose: mix(p, r, k), f: 'read', hold: <Book2 open={0.5 + k / 2} r={-80} /> }; }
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
    return { x: sx(7.4), face: -1, pose: p, f: 'sly', look: [0.4, -0.9], hold: t > 8.05 ? 'jar' : undefined };
  }
  // freeze when the man jumps
  if (t < 9.05) { const p = stand(t); p.ar = [1.6, 0.9]; p.lean = -0.08; p.py += 6; return { x: sx(7.4), face: -1, pose: p, f: 'shock', look: [1, 0], hold: 'jar' }; }
  if (t < 9.2) { const k = seg(t, 9.05, 9.2); const p = stand(t); p.ar = [1.6, 0.9]; return { x: sx(7.4), face: -Math.cos(k * Math.PI) || 0.01, pose: p, f: 'shock', hold: 'jar' }; }
  // run away, accelerating
  const dt = t - 9.2, d = 620 * dt - 120 * (1 - Math.exp(-dt / 0.19));
  if (sx(7.4) + d > 1400) return null;
  const p = mix(stand(t), run(d), ease(dt / 0.15)); p.ar = [1.4, 1.6];
  return { x: sx(7.4) + d, face: 1, pose: p, f: 'shock', look: [1, 0], hold: 'jar' };
};

const Room: React.FC<{ t: number; W: ReturnType<typeof world>; q: number }> = ({ t, W, q }) => {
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
      {/* shelves with jars: they rattle when a jar is grabbed and when the shelf is bumped */}
      {[560, 760].map((y, r) => (
        <g key={y} transform={`translate(0 ${r === 0 ? 2 * Math.max(0, Math.exp(-8 * (t - JAR0.tTip))) * Math.sin(60 * (t - JAR0.tTip)) * (t > JAR0.tTip ? 1 : 0) : 0})`}>
          <rect x={640} y={y} width={440} height={16} fill="#5A3A20" /><rect x={640} y={y + 16} width={440} height={6} fill="#2A1A0C" />
          <path d={`M 660 ${y + 22} L 676 ${y + 60} L 676 ${y + 22} Z M 1040 ${y + 22} L 1056 ${y + 22} L 1056 ${y + 60} Z`} fill="#3A2412" />
          {Array.from({ length: 7 }, (_, i) => { const c = jars[(i + r * 2) % 5], h = 44 + random(`jh${r}${i}`) * 34, w = 38 + random(`jw${r}${i}`) * 8, x = 670 + i * 58 + 20;
            if (r === 0 && i === 4 && t > 8.05) return null;
            if (r === 0 && i === 5 && t >= JAR0.tTip) return null;
            const kick = (t0: number, amp: number) => (t > t0 ? amp * Math.exp(-5 * (t - t0)) * Math.sin(2 * Math.PI * 3.2 * (t - t0)) : 0);
            const wob = (r === 0 && (i === 3 || i === 5) ? kick(8.05, i === 3 ? -5 : 6) : 0) + kick(JAR0.tTip, (r === 0 ? 7 : 3) * (random(`jk${r}${i}`) - 0.3)) + 2.5 * q * (random(`jq${r}${i}`) - 0.5);
            return <g key={i} transform={`rotate(${wob} ${x + (wob > 0 ? w / 2 : -w / 2)} ${y}) translate(${x} ${y - h / 2})`}><Jar2 id={`s${r}${i}`} c={c} t={t} w={w} h={h} level={0.5 + random(`jl${r}${i}`) * 0.3} slosh={(-wob * Math.PI) / 180 * 1.6} glow={0.7} /></g>; })}
        </g>
      ))}
      <Lamp th={W.lamp} fl={fl} t={t} />
      <Moth bx={LAMP.px + Math.sin(W.lamp) * (LAMP.len + 30)} by={LAMP.py + Math.cos(W.lamp) * (LAMP.len + 30)} t={t} />
      {/* floor */}
      <rect x={-200} y={FLOOR} width={1480} height={620} fill="url(#rtBoard)" />
      <rect x={-200} y={FLOOR} width={1480} height={620} fill="#000" opacity={0.35} />
      <ellipse cx={540 + Math.sin(W.lamp) * 1100} cy={FLOOR + 40} rx={420} ry={60} fill="#FFC870" opacity={0.08 * fl} filter="url(#rtB20)" />
      <rect x={-200} y={FLOOR - 6} width={1480} height={10} fill="#2A1A0C" />
    </g>
  );
};
export const RigTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30;
  const a = A(t), b = B(t);
  const cam = 1 + 0.05 * (t / 13), cx = 540 + 40 * Math.sin(t * 0.2);
  const W = world(t), E = world(12.99).ev;
  const big = E.filter((e) => e.kind !== 'chairFront');
  const jarH = 44 + random('jh05') * 34, jarW = 38 + random('jw05') * 8;
  const jf = jarFall(t, 560, jarH), tLand = jarFall(20, 560, jarH).tLand as number;
  const crash = [...big, { t: tLand, kind: 'jar', x: 0, y: 0, v: 900 }];
  const q = quake(t, crash);
  // footsteps shake the floor a little too (the scale pans feel them)
  const steps = [...Array.from({ length: 6 }, (_, i) => 0.3 + 0.49 * i), 3.1, 5.15, 5.64].map((st) => ({ t: st, v: 900 * Math.exp(-Math.abs(A(st).x - 340) / 260) }));
  const beam = 0.025 + 0.16 * quake(t, [...steps, ...crash.map((e) => ({ ...e, v: e.v * 1.6 }))], 1.3, 1.4);
  const lean = t < 3 ? Math.exp(-(((a.x - 280) / 110) ** 2)) : 0;
  const shake = 7 * q;
  const jarSl = b && b.hold === 'jar' ? slosh(t, (tt) => { const s = B(tt); return s ? s.x : null; }, 8.05) * b.face : 0;
  const bookE = E.find((e) => e.kind === 'book'), chairE = E.find((e) => e.kind === 'chair');
  const jc = '#FFB84A';
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <g transform={`translate(${540 + shake * Math.sin(f * 2.3)} ${1050 + shake * Math.cos(f * 3.1)}) scale(${cam}) translate(${-cx} -1050)`}>
          <Room t={t} W={W} q={q} />
          <Table x={250} t={t} beam={beam} lean={lean} />
          <Motes t={t} th={W.lamp} />
          {/* the book on the floor before he picks it up */}
          {t < 3.9 ? <g transform={`translate(${488 + 92} ${FLOOR - 17})`}><Book2 /></g> : null}
          {/* the knocked jar: tips, falls (liquid stays level), shatters */}
          {jf.phase === 'tip' || jf.phase === 'fall' ? <g transform={`translate(${jf.x} ${jf.y}) rotate(${jf.a})`}><Jar2 id="fall" c={jc} t={t} w={jarW} h={jarH} slosh={(-jf.a * Math.PI) / 180 + 0.2 * Math.sin(t * 20)} /></g> : null}
          {jf.phase === 'broken' ? (() => { const k = t - tLand;
            return <g>
              <ellipse cx={jf.x} cy={FLOOR + 6} rx={24 + 110 * (1 - Math.exp(-k * 4))} ry={6 + 12 * (1 - Math.exp(-k * 4))} fill={jc} opacity={0.75} />
              <ellipse cx={jf.x} cy={FLOOR} rx={80 + 120 * (1 - Math.exp(-k * 4))} ry={50} fill={jc} opacity={0.22 * (0.7 + 0.3 * Math.sin(t * 4))} filter="url(#rtB20)" />
              {Array.from({ length: 16 }, (_, i) => { const d = shard(k, (random(`dx${i}`) - 0.5) * 760, -(220 + random(`dy${i}`) * 640), 0, 0, 30);
                return d.bounces === 0 && d.y < -1 ? <circle key={i} cx={jf.x + d.x} cy={FLOOR - 4 + d.y} r={3 + random(`dr${i}`) * 4} fill={jc} opacity={0.9} /> : null; })}
              {Array.from({ length: 11 }, (_, i) => { const sz = 6 + random(`ss${i}`) * 12; const d = shard(k, (random(`sx${i}`) - 0.5) * 980, -(180 + random(`sy${i}`) * 560), (random(`sw${i}`) - 0.5) * 1600);
                return <g key={i} transform={`translate(${jf.x + d.x} ${FLOOR - 3 + d.y}) rotate(${d.a})`}><path d={`M ${-sz} 0 L ${sz * 0.3} ${-sz * 0.8} L ${sz * 0.8} ${sz * 0.3} Z`} fill="#BFE8E0" opacity={0.55} stroke="#FFF" strokeOpacity={0.5 + 0.5 * Math.sin(t * 9 + i)} strokeWidth={1.5} /></g>; })}
              {k < 0.5 ? <path d={`M ${jf.x - 30 - 80 * k} ${FLOOR} q ${20} ${-60 * (1 - 2 * k)} ${60 + 160 * k} 0`} stroke={jc} strokeWidth={6 * (1 - 2 * k)} fill="none" opacity={0.8} /> : null}
            </g>; })() : null}
          <g transform={`translate(${CHAIR0.x + CHAIR0.pivot + W.chairDx} ${FLOOR}) rotate(${(W.chair * 180) / Math.PI})`}><Chair2 /></g>
          {chairE ? <Puff x={CHAIR0.x + 200} k={t - chairE.t} size={1.4} seed="pc" /> : null}
          {b ? <Rig t={t} x={b.x} floor={FLOOR} pose={b.pose} dir={b.face} face={b.f} hold={b.hold === 'jar' ? <Jar2 id="held" c={jc} t={t} slosh={jarSl} /> : b.hold} look={b.look} hat="cap" rim="#7AE8C0" seed="b" /> : null}
          <Rig t={t} x={a.x} floor={FLOOR} pose={a.pose} dir={a.face} face={a.f} hold={a.hold} look={a.look} hat="bowler" seed="a" />
          {/* the flung book: up into the lamp, down, bounce, slide */}
          {W.book ? <g>
            <ellipse cx={W.book.x} cy={FLOOR + 2} rx={40 * (1 - Math.min(0.7, (FLOOR - W.book.y) / 900))} ry={5} fill="#000" opacity={0.35 * (1 - Math.min(0.8, (FLOOR - W.book.y) / 800))} />
            <g transform={`translate(${W.book.x} ${W.book.y}) rotate(${W.book.a})`}><Book2 open={1} flap={W.book.air ? 1.5 + 1.4 * Math.sin(t * 34) : undefined} /></g>
          </g> : null}
          {bookE ? <Puff x={bookE.x} k={t - bookE.t} size={0.7} seed="pb" /> : null}
          {jf.phase === 'broken' ? <Puff x={jf.x} k={t - tLand} size={0.6} seed="pj" /> : null}
        </g>
        <rect width={1080} height={1920} fill="url(#rtVig)" />
      </svg>
    </AbsoluteFill>
  );
};
