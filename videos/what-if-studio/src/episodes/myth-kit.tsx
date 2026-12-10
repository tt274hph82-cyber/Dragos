import React from 'react';
import { random } from 'remotion';

// Detailed mythical creatures for the Grimfolk series, drawn after their traditional sources (Dec 2026):
// - Krampus: an Alpine carved mask (long goat face, steinbock + ram horns, horsehair mane, fangs, long red tongue),
//   a goat-fur suit, a leather belt of brass cowbells, clawed hands, cloven hooves, birch rute and chain.
// - Mothman: the 1966 witness reports (6.5-7 ft, grey, muscular man shape, no distinct head, two red eyes ~2 in wide
//   and ~6 in apart set in the upper chest, wings folded on the back, ~10 ft span when open).
// - Banshee (bean sí): very long uncovered silver-grey hair, a grey cloak over a green dress, eyes red from weeping,
//   a silver comb, keening; her hem dissolves into mist.
// - La Llorona: a wet white wedding dress with lace and a long veil, long black hair over the face, reaching arms;
//   `skull` shows the skeletal face under the veil.
// - Baba Yaga: tall gaunt crone, huge hooked nose, iron teeth, one bony leg, kerchief, patched sarafan, pestle;
//   `mortar` stands her in her iron-banded mortar.
// - Lilith: after the Burney relief: a crown of four tiers of horns, long hanging wings painted red/black/white,
//   bird talons, the rod and ring in each hand, owls (`owls`); clothed in a pleated robe.
// All: feet at (x, feet), s = scale (~1 ≈ a 470 px adult), t = frame, `flip` mirrors, `rim` = edge light.

type P = { x: number; feet: number; s?: number; t: number; flip?: boolean; rim?: string };
const R = (seed: string, i: number) => random(`${seed}-${i}`);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const f1 = (n: number) => n.toFixed(1);
const Wrap: React.FC<P & { children: React.ReactNode }> = ({ x, feet, s = 1, flip, children }) => (
  <g transform={`translate(${x} ${feet}) scale(${flip ? -s : s} ${s})`}>{children}</g>
);
/** A jagged fur clump: an ellipse whose lower edge breaks into pointed tufts. */
const furClump = (cx: number, cy: number, w: number, h: number, seed: string, n = 7) => {
  const pts: string[] = [];
  for (let i = 0; i <= n * 2; i++) {
    const a = Math.PI + (i / (n * 2)) * Math.PI;           // top half: smooth arc
    pts.push(`${f1(cx + Math.cos(a) * w)} ${f1(cy + Math.sin(a) * h * 0.6)}`);
  }
  for (let i = 0; i <= n; i++) {                           // bottom: tufts
    const k = i / n, x = cx + w - k * 2 * w, tip = h * (0.7 + R(seed, i) * 0.7);
    pts.push(`${f1(x)} ${f1(cy + tip)}`);
    if (i < n) pts.push(`${f1(x - w / n)} ${f1(cy + h * 0.15)}`);
  }
  return `M ${pts.join(' L ')} Z`;
};
/** Strands of hair or fur: n quadratic curves from a root line, falling with sway. */
const Strands: React.FC<{ n: number; seed: string; root: (k: number) => [number, number]; len: (k: number) => number; sway?: number; bend?: number; c: string | string[]; w?: number; o?: number }> = ({ n, seed, root, len, sway = 0, bend = 0, c, w = 2, o = 1 }) => (
  <g opacity={o} fill="none" strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => {
      const k = n === 1 ? 0.5 : i / (n - 1), [x, y] = root(k), l = len(k) * (0.8 + R(seed, i) * 0.4);
      const dx = sway * l * 0.25 + (R(seed + 'b', i) - 0.5) * l * 0.12 + bend * l;
      const col = Array.isArray(c) ? c[i % c.length] : c;
      return <path key={i} d={`M ${f1(x)} ${f1(y)} Q ${f1(x + dx * 0.3 + (R(seed + 'c', i) - 0.5) * 14)} ${f1(y + l * 0.55)} ${f1(x + dx)} ${f1(y + l)}`} stroke={col} strokeWidth={w * (0.6 + R(seed + 'w', i) * 0.8)} />;
    })}
  </g>
);
const Defs: React.FC = () => (
  <defs>
    <linearGradient id="mkHorn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#2A1C10" /><stop offset="0.55" stopColor="#6A5034" /><stop offset="1" stopColor="#D8C8A4" /></linearGradient>
    <radialGradient id="mkBrass" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#FFF0B0" /><stop offset="0.35" stopColor="#D8A83A" /><stop offset="1" stopColor="#5A3A10" /></radialGradient>
    <linearGradient id="mkTongue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A0A14" /><stop offset="0.4" stopColor="#C8283A" /><stop offset="1" stopColor="#E8506A" /></linearGradient>
    <radialGradient id="mkRedEye" cx="40%" cy="40%" r="60%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.2" stopColor="#FFB0A0" /><stop offset="0.5" stopColor="#FF2020" /><stop offset="1" stopColor="#6A0000" /></radialGradient>
    <radialGradient id="mkGoatEye" cx="45%" cy="40%" r="60%"><stop offset="0" stopColor="#FFF4B0" /><stop offset="0.6" stopColor="#E8A820" /><stop offset="1" stopColor="#6A3A00" /></radialGradient>
    <linearGradient id="mkGrey" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1A1A20" /><stop offset="0.45" stopColor="#4E4E58" /><stop offset="1" stopColor="#202028" /></linearGradient>
    <linearGradient id="mkMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF" stopOpacity={1} /><stop offset="0.7" stopColor="#FFF" stopOpacity={0.6} /><stop offset="1" stopColor="#FFF" stopOpacity={0} /></linearGradient>
    <mask id="mkFade" maskContentUnits="objectBoundingBox"><rect x={0} y={0} width={1} height={1} fill="url(#mkMist)" /></mask>
    <linearGradient id="mkSilk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B8BCC4" /><stop offset="0.4" stopColor="#F4F4F0" /><stop offset="1" stopColor="#A8ACB4" /></linearGradient>
    <linearGradient id="mkGreen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0E2418" /><stop offset="0.5" stopColor="#24503A" /><stop offset="1" stopColor="#0E2418" /></linearGradient>
    <linearGradient id="mkCloak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2A2E34" /><stop offset="0.5" stopColor="#6A7078" /><stop offset="1" stopColor="#2A2E34" /></linearGradient>
    <linearGradient id="mkIron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C8CCD0" /><stop offset="0.5" stopColor="#6A7078" /><stop offset="1" stopColor="#3A3E44" /></linearGradient>
    <linearGradient id="mkWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3A2414" /><stop offset="0.5" stopColor="#7A5434" /><stop offset="1" stopColor="#3A2414" /></linearGradient>
    <linearGradient id="mkGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE8A0" /><stop offset="0.5" stopColor="#D8A030" /><stop offset="1" stopColor="#7A5010" /></linearGradient>
    <linearGradient id="mkRobe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0E0E24" /><stop offset="0.5" stopColor="#2A2A5A" /><stop offset="1" stopColor="#0E0E24" /></linearGradient>
  </defs>
);

// ================================================================ KRAMPUS
export const KrampusX: React.FC<P & { pose?: 'stand' | 'raise' | 'reach'; tongue?: number; bells?: boolean; birch?: boolean; chain?: boolean }> = (p) => {
  const { t, pose = 'stand', tongue = 1, bells = true, birch = true, chain = true, rim = '#9FD0FF' } = p;
  const br = Math.sin(t * 0.08) * 3, tw = Math.sin(t * 0.17) * 8;
  const FUR = ['#1A120C', '#2A1E14', '#3A2C1E', '#4E3E2C'];
  // arms: shoulder → elbow → hand, per pose (right = +x)
  const arm = (d: number) => {
    const sh = { x: d * 100, y: -455 + br };
    const up = (pose === 'raise' && d > 0) ? 1 : 0, re = (pose === 'reach') ? 1 : 0;
    const el = { x: d * lerp(lerp(132, 150, up), 150, re), y: lerp(lerp(-350, -520, up), -400, re) };
    const ha = { x: d * lerp(lerp(140, 120, up), 230, re), y: lerp(lerp(-250, -640, up), -430, re) };
    return { sh, el, ha };
  };
  const Arm: React.FC<{ d: number }> = ({ d }) => {
    const { sh, el, ha } = arm(d);
    return (
      <g>
        <path d={`M ${sh.x - 30} ${sh.y} Q ${el.x - 40} ${el.y} ${ha.x - 18} ${ha.y} L ${ha.x + 18} ${ha.y} Q ${el.x + 40} ${el.y} ${sh.x + 34} ${sh.y + 10} Z`} fill={FUR[1]} stroke={rim} strokeWidth={2} strokeOpacity={0.5} />
        {Array.from({ length: 5 }, (_, i) => { const k = (i + 0.5) / 5, cx = lerp(sh.x, ha.x, k), cy = lerp(sh.y, ha.y, k); return <path key={i} d={furClump(cx, cy - 10, 34, 26, `ka${d}${i}`, 5)} fill={FUR[(i + 2) % 4]} />; })}
        {/* hand: leathery, four long fingers with ivory claws */}
        <g transform={`translate(${ha.x} ${ha.y}) rotate(${d * (pose === 'reach' ? -80 : pose === 'raise' && d > 0 ? 180 : 0)})`}>
          <ellipse cx={0} cy={14} rx={22} ry={20} fill="#1E1A18" />
          {[-1.5, -0.5, 0.5, 1.5].map((k, i) => <g key={i}><path d={`M ${k * 10} 24 Q ${k * 13} 48 ${k * 12} 62`} stroke="#1E1A18" strokeWidth={9} strokeLinecap="round" fill="none" /><path d={`M ${k * 12 - 4} 60 Q ${k * 12 + 2} 80 ${k * 12 + 8} 84 Q ${k * 12 + 4} 72 ${k * 12 + 4} 60 Z`} fill="#E8DCC0" /></g>)}
          <path d="M -20 14 Q -32 30 -28 44" stroke="#1E1A18" strokeWidth={9} strokeLinecap="round" fill="none" />
        </g>
      </g>
    );
  };
  const Horn: React.FC<{ d: number; big: boolean }> = ({ d, big }) => {
    // steinbock: up, back and out in a long arc; ram: a tight spiral by the ear
    const pts = big ? [[d * 34, -598], [d * 60, -700], [d * 140, -770], [d * 200, -730]] : [[d * 50, -585], [d * 100, -600], [d * 112, -540], [d * 84, -530]];
    const w0 = big ? 22 : 16;
    const path = (o: number) => `M ${pts[0][0] - o} ${pts[0][1]} C ${pts[1][0] - o * 0.7} ${pts[1][1]} ${pts[2][0] - o * 0.3} ${pts[2][1] - o * 0.5} ${pts[3][0]} ${pts[3][1]}`;
    const edge = (o: number) => `C ${pts[2][0] + o * 0.3} ${pts[2][1] + o * 0.5} ${pts[1][0] + o * 0.7} ${pts[1][1]} ${pts[0][0] + o} ${pts[0][1]}`;
    return (
      <g>
        <path d={`${path(w0)} ${edge(w0)} Z`} fill="url(#mkHorn)" stroke="#120A04" strokeWidth={3} />
        {Array.from({ length: big ? 11 : 6 }, (_, i) => { const k = (i + 1) / (big ? 12 : 7), mt = 1 - k;
          const bx = mt * mt * mt * pts[0][0] + 3 * mt * mt * k * pts[1][0] + 3 * mt * k * k * pts[2][0] + k * k * k * pts[3][0];
          const by = mt * mt * mt * pts[0][1] + 3 * mt * mt * k * pts[1][1] + 3 * mt * k * k * pts[2][1] + k * k * k * pts[3][1];
          const ww = w0 * (1 - k) + 2; return <path key={i} d={`M ${bx - ww} ${by + 3} Q ${bx} ${by - 6} ${bx + ww} ${by + 3}`} stroke="#1A1008" strokeWidth={big ? 3 : 2} fill="none" opacity={0.7} />; })}
      </g>
    );
  };
  const tg = tongue;
  return (
    <Wrap {...p}>
      <Defs />
      <ellipse cx={0} cy={4} rx={150} ry={20} fill="#000" opacity={0.5} filter="url(#gsB6)" />
      {/* horsehair mane behind the head and down the back */}
      <Strands n={40} seed="kmane" root={(k) => [lerp(-90, 90, k), -600 + Math.abs(k - 0.5) * 60]} len={(k) => 200 + Math.abs(k - 0.5) * 140} sway={Math.sin(t * 0.06) * 0.3} c={['#5A544A', '#8A8476', '#3A362F', '#A8A294']} w={3} />
      {/* goat legs: thigh, reversed hock, cloven hooves; shaggy fur */}
      {[-1, 1].map((d) => <g key={d}>
        <path d={`M ${d * 30} -270 Q ${d * 90} -200 ${d * 70} -110 Q ${d * 56} -60 ${d * 50} -16 L ${d * 80} -16 Q ${d * 96} -80 ${d * 110} -130 Q ${d * 130} -230 ${d * 90} -290 Z`} fill={FUR[0]} />
        {Array.from({ length: 4 }, (_, i) => <path key={i} d={furClump(d * (68 + i * 2), -250 + i * 55, 44 - i * 6, 34, `kl${d}${i}`, 5)} fill={FUR[(i + 1) % 4]} />)}
        <g transform={`translate(${d * 66} -16)`}>
          <path d="M -24 0 L -20 16 L -2 16 L 0 4 L 2 16 L 22 16 L 26 0 Z" fill="#0A0806" stroke={rim} strokeWidth={1.5} strokeOpacity={0.5} />
          <path d="M -18 4 L -16 12 M 8 4 L 10 12" stroke="#3A3430" strokeWidth={2} />
        </g>
      </g>)}
      {/* torso: rows of shaggy goat-fur tufts */}
      <path d="M -110 -460 Q -140 -360 -110 -250 L 110 -250 Q 140 -360 110 -460 Q 0 -500 -110 -460 Z" fill={FUR[0]} stroke={rim} strokeWidth={2.5} strokeOpacity={0.6} />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 + (r % 2) }, (_, i) => {
        const n = 4 + (r % 2), cx = lerp(-90, 90, n === 1 ? 0.5 : i / (n - 1)) + Math.sin(t * 0.05 + r + i) * 2, cy = -455 + r * 44 + br * (1 - r / 5);
        return <path key={`${r}-${i}`} d={furClump(cx, cy, 34, 30, `kt${r}${i}`, 5)} fill={FUR[(r + i) % 4]} stroke="#0A0604" strokeWidth={1} />;
      }))}
      {Array.from({ length: 5 }, (_, r) => <Strands key={r} n={26} seed={`kr${r}`} root={(k) => [lerp(-112, 112, k), -462 + r * 44 + br]} len={() => 52} sway={Math.sin(t * 0.07 + r) * 0.25} c={['#4E3E2C', '#6A5440', '#2A1E14', '#8A7458']} w={2.6} o={0.9} />)}
      {[-1, 1].map((d) => <Strands key={d} n={22} seed={`kleg${d}`} root={(k) => [d * lerp(40, 110, k * 997 % 1), -270 + k * 220]} len={() => 44} sway={d * 0.2} c={['#3A2C1E', '#5A4632', '#1A120C']} w={2.4} />)}
      <Strands n={34} seed="kchest" root={(k) => [lerp(-100, 100, k), -440 + (k * 997 % 1) * 160]} len={() => 46} c={['#6A5A44', '#8A7860']} w={2} o={0.55} sway={Math.sin(t * 0.07) * 0.2} />
      {/* leather straps, belt and brass cowbells */}
      <path d="M -100 -450 L 90 -270 M 100 -450 L -90 -270" stroke="#3A2414" strokeWidth={16} />
      <path d="M -100 -450 L 90 -270 M 100 -450 L -90 -270" stroke="#5A3A22" strokeWidth={6} />
      <rect x={-118} y={-282} width={236} height={30} rx={6} fill="#3A2414" stroke="#120A04" strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-104 + i * 26} cy={-267} r={4} fill="#C8A060" />)}
      {bells ? [[-84, 1.15, 0], [0, 0.8, 1], [84, 1.15, 2]].map(([bx, bs, ph]) => (
        <g key={bx} transform={`translate(${bx} -255) rotate(${Math.sin(t * 0.4 + ph * 2) * 14}) scale(${bs})`}>
          <rect x={-8} y={-6} width={16} height={14} fill="#3A2414" />
          <path d="M -34 76 Q -40 6 0 4 Q 40 6 34 76 Q 0 86 -34 76 Z" fill="url(#mkBrass)" stroke="#2A1A08" strokeWidth={3} />
          <path d="M -24 20 Q -28 50 -24 70" stroke="#FFF4C0" strokeWidth={4} opacity={0.6} fill="none" />
          <ellipse cx={0} cy={77} rx={32} ry={7} fill="#1A1008" /><circle cx={Math.sin(t * 0.4 + ph * 2 + 1) * 10} cy={84} r={8} fill="#4A3A22" />
        </g>
      )) : null}
      {/* chain looped from the belt */}
      {chain ? <g>{Array.from({ length: 12 }, (_, i) => { const k = i / 11, cx = lerp(-118, -150, k) + Math.sin(k * Math.PI) * -30, cy = lerp(-262, -70, k) + Math.sin(t * 0.2 + i * 0.4) * 3; return <ellipse key={i} cx={cx} cy={cy} rx={i % 2 ? 6 : 11} ry={i % 2 ? 11 : 7} fill="none" stroke="#7A5A44" strokeWidth={5} />; })}</g> : null}
      {/* arms */}
      <Arm d={-1} />
      <Arm d={1} />
      {birch ? (() => { const { ha } = arm(1); const up = pose === 'raise'; return (
        <g transform={`translate(${ha.x} ${ha.y + 30}) rotate(${up ? -160 : 172})`}>
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${(i - 6) * 2} 20 Q ${(i - 6) * 6} -90 ${(i - 6) * 14} ${-200 - (i % 3) * 22}`} stroke={i % 3 ? '#5A3A22' : '#D8D0C0'} strokeWidth={4} fill="none" />)}
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${(i - 4) * 10} ${-100 - i * 10} l ${(i - 4) * 3} -18`} stroke="#3A2A1A" strokeWidth={2} />)}
          <rect x={-14} y={0} width={28} height={30} fill="#B0202A" stroke="#4A0A0E" strokeWidth={2} />
        </g>); })() : null}
      {/* head: the carved mask */}
      <g transform={`translate(0 ${br})`}>
        <Horn d={-1} big /><Horn d={1} big />
        {[-1, 1].map((d) => <path key={d} d={`M ${d * 60} -560 Q ${d * 120} -560 ${d * 136} -520 Q ${d * 110} -520 ${d * 62} -536 Z`} fill="#2A1A12" stroke="#120A06" strokeWidth={2} />)}
        <Horn d={-1} big={false} /><Horn d={1} big={false} />
        {/* long goat face */}
        <path d="M -66 -600 Q -80 -540 -54 -480 Q -40 -430 -26 -404 L 26 -404 Q 40 -430 54 -480 Q 80 -540 66 -600 Q 0 -630 -66 -600 Z" fill="#2E1E14" stroke={rim} strokeWidth={2.5} strokeOpacity={0.7} />
        {/* wood/leather wrinkles and brow ridge */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M -40 ${-604 + i * 9} Q 0 ${-614 + i * 9} 40 ${-604 + i * 9}`} stroke="#4A3424" strokeWidth={2} fill="none" />)}
        <path d="M -62 -560 Q -36 -588 -8 -566 M 62 -560 Q 36 -588 8 -566" stroke="#120A06" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M -12 -560 L -8 -470 M 12 -560 L 8 -470" stroke="#1A100A" strokeWidth={3} fill="none" />
        {[-1, 1].map((d) => <path key={d} d={`M ${d * 50} -520 Q ${d * 34} -500 ${d * 40} -470`} stroke="#4A3424" strokeWidth={2.5} fill="none" />)}
        {/* goat eyes: yellow with horizontal slit pupils */}
        {[-1, 1].map((d) => <g key={d}>
          <ellipse cx={d * 34} cy={-548} rx={17} ry={p.t % 90 < 3 ? 1.5 : 11} fill="url(#mkGoatEye)" stroke="#0A0604" strokeWidth={2.5} />
          {p.t % 90 >= 3 ? <rect x={d * 34 - 12} y={-551} width={24} height={6} rx={3} fill="#000" /> : null}
          <circle cx={d * 34 - 6} cy={-552} r={2.5} fill="#FFF" />
          <circle cx={d * 34} cy={-548} r={34} fill="#FFC040" opacity={0.15} filter="url(#gsB6)" />
        </g>)}
        {/* snout, flared nostrils */}
        <path d="M -30 -470 Q 0 -486 30 -470 Q 34 -448 22 -440 L -22 -440 Q -34 -448 -30 -470 Z" fill="#3A281A" />
        {[-1, 1].map((d) => <ellipse key={d} cx={d * 13} cy={-458} rx={8} ry={5} fill="#0A0604" transform={`rotate(${d * 25} ${d * 13} -458)`} />)}
        {/* open maw with fangs */}
        <path d="M -30 -440 Q 0 -432 30 -440 Q 26 -400 0 -392 Q -26 -400 -30 -440 Z" fill="#4A0A10" />
        {[-22, -10, 10, 22].map((x, i) => <path key={i} d={`M ${x - 4} -440 L ${x} ${-420 + (i % 3 === 0 ? 0 : 6)} L ${x + 4} -440 Z`} fill="#F0E6CC" />)}
        {[-18, 18].map((x) => <path key={x} d={`M ${x - 4} -396 L ${x} -416 L ${x + 4} -396 Z`} fill="#F0E6CC" />)}
        {/* the long red tongue */}
        {tg > 0 ? <g>
          <path d={`M -12 -414 Q ${-14 + tw * 0.4} ${-380} ${-6 + tw} ${-330 - 60 * (1 - tg)} Q ${tw * 1.6} ${-300 - 60 * (1 - tg)} ${10 + tw} ${-330 - 60 * (1 - tg)} Q ${14 + tw * 0.4} -380 12 -414 Z`} fill="url(#mkTongue)" stroke="#3A0408" strokeWidth={2} />
          <path d={`M 0 -410 Q ${tw * 0.5} -370 ${2 + tw} ${-336 - 60 * (1 - tg)}`} stroke="#7A0A18" strokeWidth={2} fill="none" />
        </g> : null}
        {/* horsehair beard */}
        <Strands n={16} seed="kbeard" root={(k) => [lerp(-24, 24, k), -398]} len={(k) => 50 + (1 - Math.abs(k - 0.5) * 2) * 50} sway={Math.sin(t * 0.08) * 0.3} c={['#8A8476', '#5A544A', '#B8B2A4']} w={2.4} />
        <Strands n={24} seed="kside" root={(k) => [k < 0.5 ? -66 - k * 20 : 66 + (k - 0.5) * 20, -590 + (k < 0.5 ? k : k - 0.5) * 300]} len={() => 90} sway={Math.sin(t * 0.06) * 0.2} c={['#8A8476', '#5A544A']} w={2.6} />
      </g>
    </Wrap>
  );
};

// ================================================================ MOTHMAN
export const MothmanX: React.FC<P & { spread?: number; eyes?: number; hover?: number }> = (p) => {
  const { t, spread = 0, eyes = 1, hover = 0, rim = '#7FD8E8' } = p;
  const sp = clamp(spread), glide = Math.sin(t * 0.07) * 0.04 * sp, by = -hover - (hover ? Math.sin(t * 0.09) * 6 : 0);
  const br = Math.sin(t * 0.08) * 2;
  // a moth-like wing: forewing (pointed) + hindwing (rounded), veins, mottled bands, fringed scalloped margin
  const Wing: React.FC<{ d: number }> = ({ d }) => {
    const root = { x: d * 60, y: -520 };
    const fx = d * lerp(150, 470, sp), fy = lerp(-640, -760 - glide * 600, sp);           // forewing apex
    const mx = d * lerp(165, 430, sp), my = lerp(-300, -470, sp);                         // margin bend
    const hx = d * lerp(120, 260, sp), hy = lerp(-150, -260, sp);                         // hindwing bottom
    const fore = `M ${root.x} ${root.y} Q ${d * lerp(120, 220, sp)} ${lerp(-650, -760, sp)} ${fx} ${fy} Q ${lerp(fx, mx, 0.5) + d * 30 * sp} ${lerp(fy, my, 0.5)} ${mx} ${my} Q ${d * lerp(110, 200, sp)} ${lerp(-380, -470, sp)} ${root.x} ${root.y + 40} Z`;
    const hind = `M ${root.x} ${root.y + 30} Q ${d * lerp(150, 360, sp)} ${lerp(-420, -470, sp)} ${d * lerp(160, 360, sp)} ${lerp(-300, -360, sp)} Q ${d * lerp(150, 330, sp)} ${hy + 40} ${hx} ${hy} Q ${d * lerp(70, 150, sp)} ${lerp(-200, -280, sp)} ${d * 40} ${-420} Z`;
    return (
      <g>
        <path d={hind} fill="#2A2824" stroke="#0A0A08" strokeWidth={3} />
        <path d={fore} fill="#3A3630" stroke="#0A0A08" strokeWidth={3} />
        {sp > 0.25 ? <g opacity={clamp((sp - 0.25) / 0.4)}>
          {/* mottled bands */}
          {[0.35, 0.55, 0.75].map((k, i) => <path key={i} d={`M ${lerp(root.x, fx, k) - d * 40} ${lerp(root.y, fy, k) + 10} Q ${lerp(root.x, mx, k)} ${lerp(root.y, my, k) - 40} ${lerp(root.x, mx, k) + d * 10} ${lerp(root.y + 40, my, k)}`} stroke={i % 2 ? '#6A645A' : '#1A1814'} strokeWidth={18 - i * 3} fill="none" opacity={0.6} />)}
          {/* veins */}
          {[0.15, 0.35, 0.55, 0.75, 0.92].map((k, i) => <path key={i} d={`M ${root.x} ${root.y + 10} L ${lerp(fx, mx, k)} ${lerp(fy, my, k)}`} stroke="#0E0C0A" strokeWidth={2.5} opacity={0.8} />)}
          {[0.3, 0.6, 0.9].map((k, i) => <path key={i} d={`M ${root.x} ${root.y + 40} L ${lerp(d * lerp(110, 360, sp), hx, k)} ${lerp(lerp(-300, -360, sp), hy, k)}`} stroke="#0E0C0A" strokeWidth={2} opacity={0.7} />)}
          {/* hindwing eyespot */}
          <circle cx={lerp(root.x, hx, 0.6) + d * 30} cy={lerp(root.y, hy, 0.6)} r={22} fill="#1A1A18" stroke="#8A8070" strokeWidth={4} />
          <circle cx={lerp(root.x, hx, 0.6) + d * 30} cy={lerp(root.y, hy, 0.6)} r={7} fill="#6A1A14" />
          {/* fringe */}
          {Array.from({ length: 14 }, (_, i) => { const k = i / 13, ex = lerp(fx, mx, k), ey = lerp(fy, my, k); return <path key={i} d={`M ${ex} ${ey} l ${d * 10} 4`} stroke="#8A8478" strokeWidth={2} />; })}
        </g> : <path d={`M ${root.x} ${root.y + 20} L ${fx} ${fy + 40} M ${root.x + d * 10} ${root.y + 60} L ${hx} ${hy}`} stroke="#14120E" strokeWidth={3} opacity={0.8} />}
        <path d={fore} fill="none" stroke={rim} strokeWidth={2} strokeOpacity={0.45} />
      </g>
    );
  };
  return (
    <Wrap {...p} feet={p.feet + by}>
      <Defs />
      {hover ? null : <ellipse cx={0} cy={4} rx={140} ry={20} fill="#000" opacity={0.5} filter="url(#gsB6)" />}
      <Wing d={-1} /><Wing d={1} />
      {/* legs: long, muscular, man-shaped; three-toed taloned feet */}
      {[-1, 1].map((d) => <g key={d}>
        <path d={`M ${d * 14} -300 Q ${d * 74} -250 ${d * 62} -160 Q ${d * 56} -120 ${d * 46} -70 Q ${d * 40} -30 ${d * 38} -10 L ${d * 62} -10 Q ${d * 70} -50 ${d * 76} -90 Q ${d * 96} -170 ${d * 96} -240 Q ${d * 90} -290 ${d * 70} -310 Z`} fill="url(#mkGrey)" stroke={rim} strokeWidth={2} strokeOpacity={0.5} />
        <path d={`M ${d * 40} -270 Q ${d * 70} -220 ${d * 64} -170`} stroke="#14141A" strokeWidth={3} fill="none" />
        <path d={`M ${d * 78} -130 Q ${d * 84} -100 ${d * 70} -60`} stroke="#14141A" strokeWidth={3} fill="none" />
        <ellipse cx={d * 70} cy={-158} rx={10} ry={7} fill="#5A5A64" opacity={0.6} />
        {[-1, 0, 1].map((k) => <path key={k} d={`M ${d * 50} -10 Q ${d * 50 + k * 20} -2 ${d * 50 + k * 30} 6 L ${d * 50 + k * 30 + 4} 10`} stroke="#14141A" strokeWidth={7} strokeLinecap="round" fill="none" />)}
        {[-1, 0, 1].map((k) => <path key={`c${k}`} d={`M ${d * 50 + k * 30} 4 l ${k * 6 + 2} 8`} stroke="#C8C0B0" strokeWidth={3} />)}
      </g>)}
      {/* torso: broad, no distinct head, the shoulders rise into a low hump */}
      <path d={`M -64 -300 Q -100 -380 -112 -470 Q -120 -540 -80 -590 Q -40 -${616 + br} 0 -${618 + br} Q 40 -${616 + br} 80 -590 Q 120 -540 112 -470 Q 100 -380 64 -300 Q 0 -280 -64 -300 Z`} fill="url(#mkGrey)" stroke={rim} strokeWidth={3} strokeOpacity={0.7} />
      {/* moth-like thorax fuzz on the hump */}
      <Strands n={30} seed="mfuzz" root={(k) => [lerp(-90, 90, k), -600 + Math.pow(k - 0.5, 2) * 120]} len={() => 30} sway={Math.sin(t * 0.06) * 0.3} c={['#6A6A74', '#8A8A94', '#3A3A44']} w={2} o={0.8} />
      {/* pectorals, deltoids and segmented abdomen */}
      {[-1, 1].map((d) => <g key={d}>
        <path d={`M ${d * 8} -468 Q ${d * 60} -478 ${d * 92} -440 Q ${d * 70} -416 ${d * 10} -424`} stroke="#14141A" strokeWidth={3} fill="none" />
        <path d={`M ${d * 92} -550 Q ${d * 126} -500 ${d * 110} -450`} stroke="#14141A" strokeWidth={3} fill="none" />
        <path d={`M ${d * 76} -420 Q ${d * 84} -380 ${d * 70} -330`} stroke="#14141A" strokeWidth={2} fill="none" />
      </g>)}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-46 + i * 3} ${-410 + i * 22} Q 0 ${-398 + i * 22} ${46 - i * 3} ${-410 + i * 22}`} stroke="#14141A" strokeWidth={2.5} fill="none" />)}
      <path d="M 0 -440 V -310" stroke="#14141A" strokeWidth={2} />
      {/* long thin arms with three-fingered hands */}
      {[-1, 1].map((d) => <g key={d}>
        <path d={`M ${d * 104} -530 Q ${d * 140} -430 ${d * 128} -330 Q ${d * 124} -280 ${d * 120} -250 L ${d * 104} -250 Q ${d * 106} -300 ${d * 108} -340 Q ${d * 112} -430 ${d * 88} -500 Z`} fill="url(#mkGrey)" stroke={rim} strokeWidth={2} strokeOpacity={0.5} />
        {[-1, 0, 1].map((k) => <path key={k} d={`M ${d * 112} -252 Q ${d * 112 + k * 12} -220 ${d * 112 + k * 16} -196`} stroke="#1A1A20" strokeWidth={6} strokeLinecap="round" fill="none" />)}
        {[-1, 0, 1].map((k) => <path key={`c${k}`} d={`M ${d * 112 + k * 16} -198 l ${k * 3} 12`} stroke="#C8C0B0" strokeWidth={2.5} />)}
      </g>)}
      {/* the eyes, set in the upper chest: ~2 in wide, ~6 in apart, glowing */}
      {eyes > 0 ? [-1, 1].map((d) => <g key={d} opacity={eyes}>
        <circle cx={d * 34} cy={-540} r={64} fill="#FF2020" opacity={0.35} filter="url(#gsB12)" />
        <ellipse cx={d * 34} cy={-540} rx={22} ry={t % 100 < 3 ? 2 : 19} fill="url(#mkRedEye)" stroke="#2A0000" strokeWidth={3} />
        <path d={`M ${d * 34 - 24} -556 Q ${d * 34} -570 ${d * 34 + 24} -556`} stroke="#14141A" strokeWidth={5} fill="none" />
      </g>) : null}
    </Wrap>
  );
};

// ================================================================ BANSHEE
export const BansheeX: React.FC<P & { wail?: boolean; comb?: boolean; wind?: number; fade?: boolean }> = (p) => {
  const { t, wail = false, comb = true, wind = 0.3, fade = true, rim = '#A8F0C8' } = p;
  const sw = Math.sin(t * 0.05) * 0.15 + wind, bob = Math.sin(t * 0.06) * 6;
  return (
    <Wrap {...p} feet={p.feet + bob}>
      <Defs />
      <circle cx={0} cy={-300} r={260} fill={rim} opacity={0.12} filter="url(#gsB48)" />
      {/* hair behind: very long, silver-grey, uncovered, blowing */}
      <Strands n={60} seed="bhair" root={(k) => [lerp(-44, 44, k), -440 + Math.abs(k - 0.5) * 30]} len={(k) => 340 + Math.abs(k - 0.5) * 120} sway={sw * 1.4} bend={sw * 0.5} c={['#C8CCD0', '#9AA0A8', '#E8ECEE', '#7A808A']} w={3} />
      <g mask={fade ? 'url(#mkFade)' : undefined}>
        {/* green dress */}
        <path d={`M -54 -330 Q -80 -200 -120 ${-10} Q 0 ${10} 120 -10 Q 80 -200 54 -330 Z`} fill="url(#mkGreen)" />
        {[-70, -35, 0, 35, 70].map((x, i) => <path key={i} d={`M ${x * 0.5} -300 Q ${x * 0.8 + Math.sin(t * 0.05 + i) * 8} -150 ${x * 1.5} -10`} stroke="#0A1A10" strokeWidth={3} fill="none" opacity={0.7} />)}
        {/* grey cloak over the shoulders, open at the front */}
        <path d={`M -60 -400 Q -130 -300 -150 -20 Q -120 0 -90 -20 Q -80 -200 -40 -330 Z`} fill="url(#mkCloak)" stroke="#1A1E22" strokeWidth={2} />
        <path d={`M 60 -400 Q 130 -300 ${150 + sw * 60} -20 Q 120 0 90 -20 Q 80 -200 40 -330 Z`} fill="url(#mkCloak)" stroke="#1A1E22" strokeWidth={2} />
        {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M ${d * (64 + i * 14)} -380 Q ${d * (100 + i * 14)} -200 ${d * (110 + i * 12)} -30`} stroke="#22262C" strokeWidth={2.5} fill="none" opacity={0.7} />))}
      </g>
      {/* thin arms: right combs the hair, left at the chest */}
      <path d="M -50 -390 Q -70 -330 -30 -300" stroke="#C8CCC8" strokeWidth={12} strokeLinecap="round" fill="none" />
      <path d={`M 50 -390 Q 100 -420 ${comb ? 74 : 90} ${comb ? -470 : -330}`} stroke="#C8CCC8" strokeWidth={12} strokeLinecap="round" fill="none" />
      {comb ? <g transform={`translate(78 ${-480 + Math.sin(t * 0.2) * 20}) rotate(-20)`}>
        <rect x={-22} y={-8} width={44} height={14} rx={4} fill="#E8ECF0" stroke="#6A7078" strokeWidth={2} />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-18 + i * 4.5} y1={6} x2={-18 + i * 4.5} y2={22} stroke="#C8CCD0" strokeWidth={2} />)}
      </g> : null}
      {/* neck and face: pale, gaunt, hollow cheeks, eyes red from weeping */}
      <path d="M -14 -400 L -14 -380 L 14 -380 L 14 -400 Z" fill="#B8BCB8" />
      <path d="M -36 -470 Q -40 -420 -18 -398 Q 0 -390 18 -398 Q 40 -420 36 -470 Q 30 -510 0 -512 Q -30 -510 -36 -470 Z" fill="#D8DCD6" stroke={rim} strokeWidth={2} strokeOpacity={0.6} />
      {[-1, 1].map((d) => <g key={d}>
        <path d={`M ${d * 30} -440 Q ${d * 22} -420 ${d * 26} -408`} stroke="#9AA09A" strokeWidth={3} fill="none" />
        <ellipse cx={d * 15} cy={-462} rx={10} ry={7} fill="#5A1A1E" />
        <ellipse cx={d * 15} cy={-462} rx={6} ry={4.5} fill="#E8E8E0" />
        <circle cx={d * 15 + 1} cy={-462} r={3} fill="#A81A22" />
        <path d={`M ${d * 6} -468 Q ${d * 15} -474 ${d * 25} -468`} stroke="#4A2A2A" strokeWidth={2} fill="none" />
        <path d={`M ${d * 15} -454 Q ${d * 17} -430 ${d * 14} -410`} stroke="#B8D8E8" strokeWidth={2} opacity={0.7} fill="none" />
      </g>)}
      <path d="M -2 -456 L -4 -438 L 2 -436" stroke="#9AA09A" strokeWidth={2} fill="none" />
      {wail ? <ellipse cx={0} cy={-418} rx={9} ry={14} fill="#1A0A0C" /> : <path d="M -8 -420 Q 0 -416 8 -420" stroke="#6A4A4A" strokeWidth={2.5} fill="none" />}
      {/* hair in front: a centre parting, locks over the shoulders */}
      <path d="M -38 -470 Q -40 -516 0 -516 Q 40 -516 38 -470 Q 26 -500 0 -502 Q -26 -500 -38 -470 Z" fill="#B8BCC4" />
      <Strands n={22} seed="bfront" root={(k) => [k < 0.5 ? -36 - k * 12 : 36 + (k - 0.5) * 12, -480 + (k < 0.5 ? k : k - 0.5) * 30]} len={() => 230} sway={sw} c={['#D8DCE0', '#A8AEB6']} w={2.6} />
    </Wrap>
  );
};

// ================================================================ LA LLORONA
export const LloronaX: React.FC<P & { pose?: 'reach' | 'weep'; skull?: boolean; wet?: boolean }> = (p) => {
  const { t, pose = 'reach', skull = false, wet = true, rim = '#9FE3FF' } = p;
  const sw = Math.sin(t * 0.05) * 0.12, bob = Math.sin(t * 0.06) * 5;
  const reach = pose === 'reach';
  return (
    <Wrap {...p} feet={p.feet + bob}>
      <Defs />
      <circle cx={0} cy={-300} r={260} fill={rim} opacity={0.1} filter="url(#gsB48)" />
      {/* veil, long behind her */}
      <path d={`M -40 -500 Q -120 -300 ${-170 + sw * 100} -30 Q 0 0 ${170 + sw * 100} -30 Q 120 -300 40 -500 Z`} fill="#F0F4F8" opacity={0.35} />
      {/* black hair, straight and wet, down the back */}
      <Strands n={40} seed="lhair" root={(k) => [lerp(-40, 40, k), -490]} len={() => 260} sway={sw} c={['#0A0A0E', '#1A1A22', '#2A2A34']} w={3.2} />
      {/* the wedding dress: bodice with lace, a wide skirt with folds, a torn wet hem */}
      <g mask="url(#mkFade)">
        <path d="M -110 -10 Q -80 -200 -46 -320 L 46 -320 Q 80 -200 110 -10 Q 90 4 70 -8 Q 50 8 30 -6 Q 10 10 -10 -6 Q -30 8 -50 -8 Q -70 6 -90 -6 Q -100 2 -110 -10 Z" fill="url(#mkSilk)" stroke="#8A9098" strokeWidth={2} />
        {[-60, -30, 0, 30, 60].map((x, i) => <path key={i} d={`M ${x * 0.6} -300 Q ${x + Math.sin(t * 0.04 + i) * 6} -150 ${x * 1.5} -10`} stroke="#9AA0AA" strokeWidth={3} fill="none" opacity={0.8} />)}
        {wet ? [[-50, -120, 40, 90], [40, -80, 30, 70]].map(([x, y, w, h], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={h} fill="#7A8A9A" opacity={0.25} />) : null}
        {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-100 + i * 9.5} cy={-30 + (i % 2) * 6} r={4.5} fill="none" stroke="#C8CCD0" strokeWidth={1.5} />)}
      </g>
      <path d="M -46 -320 Q -50 -380 -40 -410 L 40 -410 Q 50 -380 46 -320 Z" fill="url(#mkSilk)" stroke="#8A9098" strokeWidth={2} />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, i) => <path key={`${r}${i}`} d={`M ${-32 + i * 13} ${-400 + r * 16} q 6 -7 12 0`} stroke="#A8AEB8" strokeWidth={1.5} fill="none" />))}
      <path d="M -46 -320 Q 0 -310 46 -320" stroke="#A8AEB8" strokeWidth={4} fill="none" />
      {/* long lace sleeves: reaching forward, or hands over the face */}
      {[-1, 1].map((d) => reach
        ? <g key={d}><path d={`M ${d * 40} -400 Q ${d * 120} -400 ${d * 200} -380`} stroke="#E8ECF0" strokeWidth={22} strokeLinecap="round" fill="none" /><path d={`M ${d * 200} -380 l ${d * 30} -6 M ${d * 200} -380 l ${d * 32} 2 M ${d * 200} -380 l ${d * 30} 10 M ${d * 200} -380 l ${d * 24} 16`} stroke="#A8B4BC" strokeWidth={5} strokeLinecap="round" /></g>
        : <g key={d}><path d={`M ${d * 40} -400 Q ${d * 70} -380 ${d * 20} -450`} stroke="#E8ECF0" strokeWidth={20} strokeLinecap="round" fill="none" /><ellipse cx={d * 16} cy={-458} rx={18} ry={22} fill="#A8B4BC" /></g>)}
      {/* face: grey-blue skin, or a skull */}
      <path d="M -32 -470 Q -34 -430 -14 -414 Q 0 -408 14 -414 Q 34 -430 32 -470 Q 28 -506 0 -508 Q -28 -506 -32 -470 Z" fill={skull ? '#E0DCCC' : '#A8B4BC'} />
      {skull
        ? <g>{[-1, 1].map((d) => <ellipse key={d} cx={d * 13} cy={-466} rx={11} ry={12} fill="#0A0A0E" />)}<path d="M -4 -448 L 0 -438 L 4 -448 Z" fill="#0A0A0E" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-14 + i * 4} y={-430} width={3} height={10} fill="#3A3A3A" />)}</g>
        : <g>{[-1, 1].map((d) => <g key={d}><ellipse cx={d * 13} cy={-466} rx={9} ry={6} fill="#1A2028" /><circle cx={d * 13} cy={-466} r={2} fill="#E8F4FF" /><path d={`M ${d * 13} -460 Q ${d * 15} -436 ${d * 12} -412`} stroke="#E8F4FF" strokeWidth={2} opacity={0.8} fill="none" /></g>)}<ellipse cx={0} cy={-428} rx={8} ry={6} fill="#2A1A20" /></g>}
      {/* wet hair over the face */}
      <path d="M -34 -470 Q -36 -512 0 -514 Q 36 -512 34 -470 Q 20 -498 0 -500 Q -20 -498 -34 -470 Z" fill="#0E0E14" />
      <Strands n={14} seed="lface" root={(k) => [lerp(-30, 30, k), -500]} len={(k) => 90 + Math.abs(k - 0.5) * 140} sway={sw * 0.4} c={['#0A0A0E', '#1A1A22']} w={3} o={0.9} />
      {/* veil top on the head */}
      <path d="M -40 -500 Q 0 -540 40 -500 Q 46 -470 40 -440" stroke="#F4F8FC" strokeWidth={5} fill="none" opacity={0.7} />
      {wet ? Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.04 + i / 6) % 1); return <ellipse key={i} cx={-90 + i * 36} cy={-20 + k * 60} rx={3} ry={5} fill="#BFE0FF" opacity={1 - k} />; }) : null}
    </Wrap>
  );
};

// ================================================================ BABA YAGA
export const BabaYagaX: React.FC<P & { mortar?: boolean; grin?: boolean; pestle?: boolean }> = (p) => {
  const { t, mortar = false, grin = true, pestle = true, rim = '#9FE3FF' } = p;
  const br = Math.sin(t * 0.08) * 3, hunch = 0.22;
  return (
    <Wrap {...p}>
      <Defs />
      <ellipse cx={0} cy={4} rx={130} ry={18} fill="#000" opacity={0.5} filter="url(#gsB6)" />
      {/* legs: a bast shoe on the left; the right is bone */}
      {!mortar ? <g>
        <path d="M -40 -200 L -46 -30 L -20 -30 L -18 -200 Z" fill="#2A2420" />
        <path d="M -70 -36 Q -76 -6 -40 0 L 0 0 Q 4 -20 -16 -36 Z" fill="#B8A070" stroke="#4A3A20" strokeWidth={3} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-64 + i * 12} -30 l 10 26`} stroke="#6A5430" strokeWidth={2} />)}
        {/* the bony leg: femur stump, knee, tibia and fibula, skeletal foot */}
        <path d="M 28 -200 L 32 -112" stroke="#E8E0C8" strokeWidth={14} strokeLinecap="round" />
        <circle cx={32} cy={-110} r={13} fill="#E8E0C8" stroke="#8A8068" strokeWidth={2} />
        <path d="M 28 -100 L 34 -24 M 42 -100 L 44 -26" stroke="#E8E0C8" strokeWidth={8} strokeLinecap="round" />
        <ellipse cx={38} cy={-18} rx={14} ry={9} fill="#E8E0C8" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${40 + i * 4} -12 L ${58 + i * 8} ${-2 + i * 1}`} stroke="#E8E0C8" strokeWidth={4} strokeLinecap="round" />)}
        <path d="M 30 -80 L 40 -80 M 30 -60 L 42 -60" stroke="#8A8068" strokeWidth={1.5} />
      </g> : null}
      {/* hunched body: patched sarafan, apron, shawl */}
      <g transform={`rotate(${hunch * 40} 0 -200)`}>
        <path d="M -80 -120 Q -96 -260 -60 -380 Q 0 -420 60 -380 Q 96 -260 80 -120 Q 40 -104 0 -116 Q -40 -104 -80 -120 Z" fill="#3A2A30" stroke={rim} strokeWidth={2} strokeOpacity={0.6} />
        <rect x={-50} y={-180} width={46} height={40} fill="#5A3A2A" stroke="#1A1010" strokeWidth={2} strokeDasharray="5 4" transform="rotate(-6 -27 -160)" />
        <rect x={20} y={-200} width={40} height={36} fill="#2A3A4A" stroke="#1A1010" strokeWidth={2} strokeDasharray="5 4" transform="rotate(8 40 -92)" />
        <path d="M -40 -300 Q -50 -200 -44 -130 L 44 -130 Q 50 -200 40 -300 Z" fill="#8A7A62" opacity={0.85} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-40 + i * 11} -140 l 5 -8 l 5 8`} stroke="#A8202A" strokeWidth={2.5} fill="none" />)}
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-78 + i * 16} -124 l 8 -10 l 8 10`} stroke="#C8A040" strokeWidth={3} fill="none" />)}
        <path d="M -70 -380 Q -100 -300 -60 -260 L 60 -260 Q 100 -300 70 -380 Q 0 -400 -70 -380 Z" fill="#5A1A1E" />
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-60 + i * 11} cy={-276 + Math.sin(i) * 4} r={3} fill="#E8C060" />)}
        <Strands n={14} seed="bfringe" root={(k) => [lerp(-60, 60, k), -262]} len={() => 26} c="#3A0A0E" w={2} />
        {/* arms: knobby hands with long nails, the pestle */}
        {[-1, 1].map((d) => <g key={d}>
          <path d={`M ${d * 60} -360 Q ${d * 110} -280 ${d * 90} -200`} stroke="#3A2A30" strokeWidth={26} strokeLinecap="round" fill="none" />
          <g transform={`translate(${d * 90} -190)`}>
            <ellipse cx={0} cy={0} rx={14} ry={16} fill="#B8A890" />
            {[-1, 0, 1, 2].map((k) => <g key={k}><path d={`M ${k * 6 - 3} 10 Q ${k * 8} 30 ${k * 9} 44`} stroke="#B8A890" strokeWidth={5} strokeLinecap="round" fill="none" /><circle cx={k * 7} cy={26} r={3} fill="#9A8A70" /><path d={`M ${k * 9} 42 l ${k * 2 + 2} 12`} stroke="#4A3A28" strokeWidth={3} /></g>)}
          </g>
        </g>)}
        {pestle ? <g transform="translate(90 -190) rotate(14)"><rect x={-8} y={-260} width={16} height={330} rx={6} fill="url(#mkWood)" /><ellipse cx={0} cy={-264} rx={16} ry={24} fill="url(#mkWood)" /></g> : null}
        {/* head, pushed forward by the hunch */}
        <g transform={`translate(${30} ${br})`}>
          {/* wild grey hair escaping the kerchief */}
          <Strands n={26} seed="byhair" root={(k) => [lerp(-56, 56, k), -470]} len={(k) => 80 + Math.abs(k - 0.5) * 160} sway={Math.sin(t * 0.06) * 0.4} c={['#C8C4BC', '#8A867E', '#E8E4DC']} w={2.4} />
          <path d="M -46 -470 Q -50 -420 -30 -396 Q 0 -384 30 -396 Q 50 -420 46 -470 Q 40 -512 0 -514 Q -40 -512 -46 -470 Z" fill="#B8A890" stroke={rim} strokeWidth={2} strokeOpacity={0.6} />
          {/* wrinkles */}
          {[0, 1, 2].map((i) => <path key={i} d={`M -30 ${-494 + i * 7} Q 0 ${-500 + i * 7} 30 ${-494 + i * 7}`} stroke="#8A7A62" strokeWidth={1.8} fill="none" />)}
          {[-1, 1].map((d) => <g key={d}><path d={`M ${d * 40} -470 Q ${d * 30} -440 ${d * 36} -410`} stroke="#8A7A62" strokeWidth={2} fill="none" /><path d={`M ${d * 30} -470 l ${d * 10} -4 M ${d * 30} -464 l ${d * 12} 0 M ${d * 30} -458 l ${d * 10} 4`} stroke="#8A7A62" strokeWidth={1.5} /></g>)}
          {/* small deep-set glinting eyes under heavy lids */}
          {[-1, 1].map((d) => <g key={d}><ellipse cx={d * 17} cy={-466} rx={9} ry={5} fill="#1A1410" /><circle cx={d * 17 + 2} cy={-466} r={3} fill="#C8E040" /><path d={`M ${d * 6} -474 Q ${d * 17} -480 ${d * 28} -472`} stroke="#5A4A3A" strokeWidth={4} fill="none" /></g>)}
          {/* the huge hooked nose, with a wart */}
          <path d="M -6 -470 Q 10 -470 26 -440 Q 46 -400 40 -366 Q 30 -350 22 -362 Q 18 -400 0 -432 Z" fill="#C8B49A" stroke="#6A5A44" strokeWidth={2.5} />
          <circle cx={30} cy={-412} r={4} fill="#8A6A50" />
          <circle cx={-26} cy={-426} r={3} fill="#8A6A50" />
          {/* grin with iron teeth */}
          {grin ? <g><path d="M -26 -420 Q 0 -400 18 -414 Q 0 -394 -26 -420 Z" fill="#2A1010" />{[-20, -12, -4, 4, 12].map((x, i) => <rect key={i} x={x} y={-417 + Math.abs(x) * 0.15} width={6} height={8} fill="url(#mkIron)" stroke="#2A2E34" strokeWidth={1} />)}</g>
            : <path d="M -24 -414 Q 0 -404 16 -414" stroke="#4A2A20" strokeWidth={3} fill="none" />}
          <path d="M -12 -396 Q 0 -388 12 -396" stroke="#8A7A62" strokeWidth={2} fill="none" />
          {/* kerchief with a folk pattern, knotted under the chin */}
          <path d="M -56 -460 Q -60 -530 0 -536 Q 60 -530 56 -460 Q 46 -500 0 -504 Q -46 -500 -56 -460 Z" fill="#A8202A" stroke="#4A0A10" strokeWidth={2} />
          {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-40 + i * 16} cy={-518 + Math.abs(i - 2.5) * 4} r={4} fill="#F0E0C0" />)}
          <path d="M -50 -460 Q -40 -400 -10 -384 L 6 -376 L -4 -360 L -16 -372" fill="#A8202A" stroke="#4A0A10" strokeWidth={2} />
        </g>
      </g>
      {mortar ? <g>
        <path d="M -130 -200 L 130 -200 L 100 0 L -100 0 Z" fill="url(#mkWood)" stroke="#1A0E06" strokeWidth={5} />
        {[-160, -90, -30].map((y) => <path key={y} d={`M ${-130 + (y + 200) * -0.15} ${y} L ${130 - (y + 200) * -0.15} ${y}`} stroke="url(#mkIron)" strokeWidth={12} />)}
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-110 + i * 30} -190 Q ${-108 + i * 30} -100 ${-96 + i * 26} -10`} stroke="#2A1A0E" strokeWidth={2} fill="none" opacity={0.6} />)}
        <ellipse cx={0} cy={-200} rx={130} ry={16} fill="#1A0E06" />
      </g> : null}
    </Wrap>
  );
};

// ================================================================ LILITH
export const LilithX: React.FC<P & { owls?: boolean; open?: number }> = (p) => {
  const { t, owls = false, open = 0, rim = '#E0344E' } = p;
  const br = Math.sin(t * 0.07) * 3, op = clamp(open);
  const Wing: React.FC<{ d: number }> = ({ d }) => {
    const rx = d * 50, ry = -440;
    const tipx = d * lerp(150, 380, op), tipy = lerp(-60, -560, op);
    const rows: [string, number][] = [['#B8202A', 0.3], ['#14141A', 0.6], ['#F0ECE0', 1]];
    return (
      <g>
        {rows.slice().reverse().map(([c, k], ri) => {
          const n = 7, out: React.ReactNode[] = [];
          for (let i = 0; i < n; i++) {
            const a = i / (n - 1), bx = lerp(rx, tipx, a * k + (1 - k) * 0.1), by = lerp(ry, tipy, a * k);
            const fl = lerp(60, 160, k) * (1 - a * 0.3), ang = lerp(lerp(8, 30, a), lerp(-60, -10, a), op) * d;
            out.push(<path key={i} d={`M ${bx} ${by} q ${d * 10} ${fl * 0.5} 0 ${fl} q ${-d * 18} ${-fl * 0.5} 0 ${-fl} Z`} fill={c} stroke="#0A0A0E" strokeWidth={2} transform={`rotate(${ang} ${bx} ${by})`} />);
          }
          return <g key={ri}>{out}</g>;
        })}
        <path d={`M ${rx} ${ry} Q ${lerp(rx, tipx, 0.5)} ${lerp(ry, tipy, 0.5) - 30} ${tipx} ${tipy}`} stroke="#5A0A14" strokeWidth={16} strokeLinecap="round" fill="none" />
      </g>
    );
  };
  return (
    <Wrap {...p}>
      <Defs />
      <ellipse cx={0} cy={4} rx={140} ry={18} fill="#000" opacity={0.5} filter="url(#gsB6)" />
      <Wing d={-1} /><Wing d={1} />
      {/* bird legs below the robe: scaled shins, three forward talons and a hind toe */}
      {[-1, 1].map((d) => <g key={d}>
        <path d={`M ${d * 24} -110 L ${d * 26} -16`} stroke="#B89A5A" strokeWidth={14} strokeLinecap="round" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${d * 24 - 7} ${-100 + i * 14} q 7 5 14 0`} stroke="#6A5430" strokeWidth={2} fill="none" />)}
        {[-1, 0, 1].map((k) => <path key={k} d={`M ${d * 26} -14 Q ${d * 26 + k * 24} -8 ${d * 26 + k * 34} 2 l ${k * 4} 8`} stroke="#B89A5A" strokeWidth={7} strokeLinecap="round" fill="none" />)}
        {[-1, 0, 1].map((k) => <path key={`c${k}`} d={`M ${d * 26 + k * 34 + k * 4} 8 q ${k * 4} 6 ${k * 8 - 2} 6`} stroke="#1A1410" strokeWidth={4} fill="none" />)}
        <path d={`M ${d * 26} -14 l ${-d * 22} 10`} stroke="#B89A5A" strokeWidth={6} strokeLinecap="round" />
      </g>)}
      {/* pleated robe with a gold hem */}
      <path d="M -60 -380 Q -84 -250 -90 -100 L 90 -100 Q 84 -250 60 -380 Q 0 -400 -60 -380 Z" fill="url(#mkRobe)" stroke={rim} strokeWidth={2} strokeOpacity={0.6} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-50 + i * 12.5} -360 L ${-80 + i * 20} -104`} stroke="#3A3A6A" strokeWidth={2} />)}
      <rect x={-92} y={-112} width={184} height={14} fill="url(#mkGold)" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-88 + i * 15} -105 l 6 -6 l 6 6`} stroke="#5A3A10" strokeWidth={2} fill="none" />)}
      {/* broad bead collar */}
      {[0, 1, 2].map((r) => <path key={r} d={`M -50 ${-382 + r * 9} Q 0 ${-350 + r * 12} 50 ${-382 + r * 9}`} stroke={['#D8A030', '#2A6ABA', '#D8A030'][r]} strokeWidth={6} strokeDasharray="5 3" fill="none" />)}
      {/* arms raised at the elbow, holding the rod and ring */}
      {[-1, 1].map((d) => <g key={d}>
        <path d={`M ${d * 54} -380 Q ${d * 96} -330 ${d * 100} -300 Q ${d * 104} -360 ${d * 92} -430`} stroke="#C89A70" strokeWidth={16} strokeLinecap="round" fill="none" />
        <rect x={d * 100 - 10} y={-322} width={20} height={10} fill="url(#mkGold)" />
        <g transform={`translate(${d * 92} -440)`}>
          <ellipse cx={0} cy={0} rx={11} ry={13} fill="#C89A70" />
          <circle cx={0} cy={-36} r={22} fill="none" stroke="url(#mkGold)" strokeWidth={7} />
          <rect x={-4} y={-14} width={8} height={70} fill="url(#mkGold)" />
        </g>
      </g>)}
      {/* face and hair */}
      <g transform={`translate(0 ${br})`}>
        <Strands n={30} seed="lilh" root={(k) => [lerp(-40, 40, k), -470]} len={(k) => 130 + Math.abs(k - 0.5) * 60} sway={Math.sin(t * 0.05) * 0.2} c={['#14100E', '#2A1E18', '#3A2A20']} w={3} />
        <path d="M -14 -410 L -14 -388 L 14 -388 L 14 -410 Z" fill="#B88A60" />
        <path d="M -32 -470 Q -36 -432 -16 -412 Q 0 -404 16 -412 Q 36 -432 32 -470 Q 28 -506 0 -508 Q -28 -506 -32 -470 Z" fill="#C89A70" stroke={rim} strokeWidth={2} strokeOpacity={0.6} />
        {[-1, 1].map((d) => <g key={d}>
          <path d={`M ${d * 4} -472 Q ${d * 14} -480 ${d * 28} -472`} stroke="#14100E" strokeWidth={3.5} fill="none" />
          <path d={`M ${d * 5} -462 Q ${d * 14} -470 ${d * 26} -462 Q ${d * 14} -456 ${d * 5} -462 Z`} fill="#F4ECE0" stroke="#14100E" strokeWidth={2.5} />
          <circle cx={d * 15} cy={-462} r={4} fill="#3A2210" /><circle cx={d * 14} cy={-463} r={1.3} fill="#FFF" />
          <path d={`M ${d * 26} -462 l ${d * 8} -2`} stroke="#14100E" strokeWidth={2.5} />
        </g>)}
        <path d="M -2 -458 Q -6 -440 0 -436 Q 4 -438 6 -440" stroke="#8A6040" strokeWidth={2} fill="none" />
        <path d="M -9 -424 Q 0 -419 9 -424 Q 0 -428 -9 -424 Z" fill="#8A2A2A" />
        {/* thick locks on the chest */}
        {[-1, 1].map((d) => <path key={d} d={`M ${d * 30} -460 Q ${d * 40} -420 ${d * 34} -370 Q ${d * 30} -350 ${d * 38} -340`} stroke="#14100E" strokeWidth={14} strokeLinecap="round" fill="none" />)}
        {/* the horned crown: a low cap ringed by four tiers of horn pairs curving up around it */}
        <path d="M -36 -496 Q -38 -540 -28 -566 L 28 -566 Q 38 -540 36 -496 Z" fill="#3A2A14" stroke="#1A0E04" strokeWidth={2.5} />
        {[0, 1, 2, 3].map((i) => [-1, 1].map((d) => <path key={`${i}${d}`} d={`M ${d * 4} ${-500 - i * 18} Q ${d * (52 - i * 4)} ${-498 - i * 18} ${d * (40 - i * 5)} ${-530 - i * 18}`} stroke="url(#mkGold)" strokeWidth={9 - i * 1.4} strokeLinecap="round" fill="none" />))}
        <ellipse cx={0} cy={-568} rx={30} ry={8} fill="#E8C060" stroke="#5A3A10" strokeWidth={2} />
        <circle cx={0} cy={-572} r={7} fill="#2A6ABA" stroke="#E8C060" strokeWidth={2} />
      </g>
      {owls ? [-1, 1].map((d) => <g key={d} transform={`translate(${d * 180} -10)`}>
        <ellipse cx={0} cy={-70} rx={36} ry={56} fill="#5A4030" stroke="#1A0E06" strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-24 + (i % 3) * 18} ${-80 + Math.floor(i / 3) * 24} q 6 8 12 0`} stroke="#2A1A0E" strokeWidth={2} fill="none" />)}
        <circle cx={0} cy={-136} r={34} fill="#6A5038" stroke="#1A0E06" strokeWidth={3} />
        {[-1, 1].map((e) => <g key={e}><circle cx={e * 14} cy={-138} r={12} fill="#F2C25A" /><circle cx={e * 14} cy={-138} r={6} fill="#000" /><path d={`M ${e * 10} -168 l ${e * 12} -14`} stroke="#4A3020" strokeWidth={5} /></g>)}
        <path d="M -4 -126 L 0 -116 L 4 -126 Z" fill="#2A1A0E" />
        {[-1, 1].map((e) => <path key={e} d={`M ${e * 12} -16 l ${e * 6} 12 M ${e * 12} -16 l 0 14`} stroke="#B89A5A" strokeWidth={4} />)}
      </g>) : null}
    </Wrap>
  );
};

// ================================================================ BLACK SHUCK
// The East Anglian black dog (Fleming's 1577 pamphlet and later folklore): a huge shaggy black dog "as big as a
// calf", eyes burning like fire, "the size of saucers"; side view facing right. `dist` drives a gallop (or `walk`).
export const BlackShuckX: React.FC<P & { dist?: number; walk?: boolean; snarl?: number; eye?: string; glow?: number }> = (p) => {
  const { t, dist = 0, walk = false, snarl = 0, eye = '#FF5A1A', glow = 1, rim = '#9FD0FF' } = p;
  const stride = walk ? 170 : 300, ph = (dist / stride) * Math.PI * 2, amp = dist ? (walk ? 0.32 : 0.62) : 0;
  const bob = dist ? Math.abs(Math.sin(ph)) * (walk ? 5 : 16) : Math.sin(t * 0.08) * 2;
  const pitch = dist && !walk ? Math.sin(ph) * 3 : 0;
  const BLK = '#0A0A0D', FAR = '#050507';
  // a limb as three thick round-capped bones (upper, lower, foot) + a paw; angles from straight down, + = forward
  const limb = (x0: number, y0: number, off: number, hind: boolean, near: boolean) => {
    const s0 = Math.sin(ph + off), up = dist ? Math.max(0, Math.cos(ph + off)) : 0;
    const L = hind ? [112, 96, 70] : [96, 112, 46];
    const W0 = hind ? [64, 34, 20] : [52, 28, 18];
    const a = hind ? [0.25 + s0 * amp, -0.62 - up * 0.5 + s0 * amp * 0.4, 0.18 + up * 0.4] : [-0.18 + s0 * amp, 0.04 + s0 * amp * 0.6 - up * 0.9, 0.35 + up * 0.9];
    const pts = [{ x: x0, y: y0 }];
    a.forEach((ang, i) => { const q = pts[i]; pts.push({ x: q.x + Math.sin(ang) * L[i], y: q.y + Math.cos(ang) * L[i] }); });
    const drop = Math.max(0, pts[3].y) ; pts.forEach((q) => { q.y -= drop; });
    const c = near ? BLK : FAR;
    return (
      <g strokeLinecap="round" fill="none">
        {[0, 1, 2].map((i) => <line key={i} x1={pts[i].x} y1={pts[i].y} x2={pts[i + 1].x} y2={pts[i + 1].y} stroke={near ? rim : c} strokeOpacity={near ? 0.18 : 1} strokeWidth={W0[i] + (near ? 4 : 0)} />)}
        {[0, 1, 2].map((i) => <line key={`b${i}`} x1={pts[i].x} y1={pts[i].y} x2={pts[i + 1].x} y2={pts[i + 1].y} stroke={c} strokeWidth={W0[i]} />)}
        {near ? <Strands n={7} seed={`lf${hind}${x0}`} root={(k) => [lerp(pts[0].x, pts[1].x, k) - (hind ? 26 : 22), lerp(pts[0].y, pts[1].y, k)]} len={() => 30} sway={dist ? -0.8 : 0} c={['#24242A', '#34343C']} w={3} /> : null}
        <path d={`M ${pts[3].x - 16} ${pts[3].y} Q ${pts[3].x - 10} ${pts[3].y - 22} ${pts[3].x + 14} ${pts[3].y - 14} Q ${pts[3].x + 30} ${pts[3].y - 6} ${pts[3].x + 28} ${pts[3].y} Z`} fill={c} />
        {near ? [0, 1, 2].map((i) => <path key={i} d={`M ${pts[3].x + 16 + i * 5} ${pts[3].y - 3} l 9 3`} stroke="#C8C0B0" strokeWidth={2.5} />) : null}
      </g>
    );
  };
  const body = 'M 90 -338 C 20 -322 -100 -312 -170 -320 C -218 -322 -238 -282 -230 -232 C -224 -200 -200 -186 -160 -186 C -100 -180 -62 -194 -20 -180 C 30 -160 72 -144 122 -150 C 162 -156 186 -200 192 -250 C 200 -300 214 -334 236 -352 L 202 -404 C 160 -384 130 -352 90 -338 Z';
  const jaw = snarl;
  return (
    <Wrap {...p}>
      <Defs />
      <defs><radialGradient id="shkBody" cx="60%" cy="35%" r="70%"><stop offset="0" stopColor="#2A2A32" /><stop offset="0.6" stopColor="#101014" /><stop offset="1" stopColor="#060608" /></radialGradient></defs>
      <ellipse cx={0} cy={4} rx={270} ry={22} fill="#000" opacity={0.55} filter="url(#gsB6)" />
      <g transform={`translate(0 ${-bob}) rotate(${pitch} 0 -220)`}>
        {limb(120, -262, Math.PI + 0.4, false, false)}
        {limb(-176, -268, 0.9, true, false)}
        {/* tail: a heavy shaggy brush */}
        {(() => { const tx = -230, ty = -296, ex = dist ? -400 : -300, ey = dist ? -330 + Math.sin(t * 0.3) * 20 : -120 + Math.sin(t * 0.06) * 8;
          return <g><path d={`M ${tx} ${ty} Q ${(tx + ex) / 2 - 20} ${dist ? ty - 20 : ty + 40} ${ex} ${ey}`} stroke={BLK} strokeWidth={30} strokeLinecap="round" fill="none" />
            <Strands n={22} seed="stl" root={(k) => [lerp(tx, ex, k), lerp(ty, ey, k) + (dist ? 0 : -10)]} len={() => 40} sway={dist ? -1.6 : 0.4} bend={dist ? -0.2 : 0.1} c={['#18181C', '#2A2A30', BLK]} w={5} /></g>; })()}
        {limb(-170, -268, 0.9 + Math.PI, true, true)}
        {limb(112, -262, 0.4, false, true)}
        {/* body */}
        <path d={body} fill="url(#shkBody)" stroke={rim} strokeWidth={2.5} strokeOpacity={0.55} />
        {/* shaggy fur: along the back, the belly fringe, the flank */}
        <Strands n={36} seed="sbk" root={(k) => [lerp(-226, 190, k), k < 0.75 ? lerp(-318, -334, k) - Math.sin(k * Math.PI) * 6 : lerp(-334, -392, (k - 0.75) / 0.25)]} len={() => 34} sway={dist ? -1 : 0.2} bend={-0.15} c={['#24242A', '#34343C', '#18181C']} w={3.4} />
        <Strands n={26} seed="sbl" root={(k) => [lerp(-160, 120, k), k < 0.5 ? lerp(-188, -182, k * 2) : lerp(-182, -152, (k - 0.5) * 2)]} len={() => 30} sway={dist ? -0.9 : 0.1} c={['#0A0A0D', '#1A1A1E']} w={3.6} />
        {Array.from({ length: 3 }, (_, r) => <Strands key={r} n={16} seed={`sfl${r}`} root={(k) => [lerp(-190, 90, k), -300 + r * 34]} len={() => 32} sway={dist ? -0.9 : 0.1} c={['#20202A', '#2C2C34']} w={2.6} o={0.7} />)}
        {/* shoulder blade, ribs, haunch */}
        <path d="M 96 -320 Q 70 -260 100 -200 M -150 -300 Q -120 -240 -170 -200" stroke="#2E2E36" strokeWidth={4} fill="none" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-50 + i * 30} -290 Q ${-36 + i * 30} -240 ${-50 + i * 30} -196`} stroke="#1E1E24" strokeWidth={3} fill="none" />)}
        {/* neck ruff */}
        <Strands n={26} seed="sru" root={(k) => [lerp(150, 238, k), lerp(-330, -380, k)]} len={(k) => 56 - k * 26} sway={dist ? -1 : 0} bend={-0.25} c={['#18181C', '#2A2A30', '#0A0A0D']} w={4} />
        {/* head */}
        <g transform={`translate(232 -372) rotate(${(dist ? 10 : 4) - jaw * 6})`}>
          <path d="M -6 -52 Q -26 -100 -2 -112 Q 12 -80 30 -56 Z" fill={BLK} stroke={rim} strokeWidth={2} strokeOpacity={0.5} />
          <path d="M 2 -60 Q -10 -90 0 -100" stroke="#3A3A44" strokeWidth={3} fill="none" />
          <path d="M -46 -24 C -46 -70 30 -78 62 -52 C 78 -40 92 -32 130 -24 C 146 -20 148 -6 140 2 C 116 10 76 12 54 16 C 22 32 -22 32 -46 12 Z" fill={BLK} stroke={rim} strokeWidth={2.5} strokeOpacity={0.6} />
          <path d="M 56 -50 Q 70 -36 66 -18" stroke="#24242A" strokeWidth={3} fill="none" />
          <path d="M 70 -36 Q 100 -30 130 -24" stroke="#24242A" strokeWidth={2.5} fill="none" />
          <ellipse cx={138} cy={-12} rx={11} ry={9} fill="#020203" /><ellipse cx={134} cy={-16} rx={4} ry={2.5} fill="#5A5A66" />
          <g transform={`rotate(${jaw * 22} -20 16)`}>
            <path d="M -30 18 Q 40 26 112 12 L 108 28 Q 40 46 -24 34 Z" fill="#141418" />
            {jaw > 0 ? [30, 52, 74, 96].map((x, i) => <path key={i} d={`M ${x} 16 l 4 ${i === 3 ? -16 : -9} l 4 ${i === 3 ? 16 : 9}`} fill="#E8E0D0" />) : null}
          </g>
          {jaw > 0 ? <g><path d={`M -20 16 Q 50 ${20 + jaw * 26} 120 8`} stroke="#4A0A10" strokeWidth={8 * jaw} fill="none" />{[34, 56, 78, 100].map((x, i) => <path key={x} d={`M ${x} 10 l 4 ${i === 3 ? 20 : 12} l 4 ${i === 3 ? -20 : -12}`} fill="#F0E8D8" />)}{[0, 1, 2].map((i) => <path key={i} d={`M ${70 + i * 16} -30 q 6 -6 12 0`} stroke="#2E2E36" strokeWidth={2.5} fill="none" />)}</g> : null}
          <Strands n={10} seed="sch" root={(k) => [-40 + k * 24, -4 + k * 22]} len={() => 22} sway={dist ? -1 : 0} bend={-0.3} c={['#18181C', '#2A2A30']} w={3.4} />
          <circle cx={36} cy={-40} r={50} fill={eye} opacity={0.3 * glow} filter="url(#gsB12)" />
          <ellipse cx={36} cy={-40} rx={15} ry={t % 120 < 3 ? 2 : 11} fill={eye} opacity={glow} />
          <ellipse cx={33} cy={-43} rx={5} ry={4} fill="#FFF4C0" opacity={glow} />
          <path d="M 14 -56 Q 36 -62 58 -50" stroke="#020203" strokeWidth={6} fill="none" />
        </g>
      </g>
    </Wrap>
  );
};
/** Black Shuck's head, front view, for close-ups: saucer eyes, snarl, wet nose, ruff. Centre at (x, y). */
export const ShuckHead: React.FC<{ x: number; y: number; s?: number; t: number; snarl?: number; eye?: string; glow?: number; rim?: string }> = ({ x, y, s = 1, t, snarl = 0.6, eye = '#FF5A1A', glow = 1, rim = '#9FD0FF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Defs />
    <defs><radialGradient id="shkHead" cx="50%" cy="30%" r="70%"><stop offset="0" stopColor="#26262E" /><stop offset="0.7" stopColor="#0C0C10" /><stop offset="1" stopColor="#050507" /></radialGradient></defs>
    {/* the ruff, behind and around the head */}
    <Strands n={70} seed="hruf" root={(k) => { const a = Math.PI * (0.05 + k * 0.9); return [Math.cos(a) * -170, -40 + Math.sin(a) * 120]; }} len={() => 120} c={['#0A0A0D', '#1A1A1E', '#26262C']} w={6} />
    <ellipse cx={0} cy={60} rx={190} ry={140} fill="#0A0A0D" />
    {/* ears: broad-based, rounded tips, laid slightly back */}
    {[-1, 1].map((d) => <g key={d}><path d={`M ${d * 70} -120 Q ${d * 150} -220 ${d * 180} -200 Q ${d * 190} -130 ${d * 150} -60 Z`} fill="#0A0A0D" stroke={rim} strokeWidth={2} strokeOpacity={0.5} /><path d={`M ${d * 100} -120 Q ${d * 150} -180 ${d * 165} -170 Q ${d * 168} -130 ${d * 145} -90 Z`} fill="#1E1418" /></g>)}
    {/* skull: wide cheeks narrowing to the muzzle */}
    <path d="M -165 -20 Q -170 -140 0 -150 Q 170 -140 165 -20 Q 155 60 80 100 Q 60 170 0 180 Q -60 170 -80 100 Q -155 60 -165 -20 Z" fill="url(#shkHead)" stroke={rim} strokeWidth={2.5} strokeOpacity={0.6} />
    <Strands n={30} seed="hck" root={(k) => [k < 0.5 ? -160 + k * 40 : 160 - (k - 0.5) * 40, -40 + (k < 0.5 ? k : k - 0.5) * 160]} len={() => 46} c={['#1A1A1E', '#2A2A30']} w={3.6} />
    {[-1, 1].map((d) => <path key={d} d={`M ${d * 16} -66 Q ${d * 62} -96 ${d * 120} -60`} stroke="#2E2E36" strokeWidth={7} fill="none" strokeLinecap="round" />)}
    <path d="M -10 -130 L -6 -80 M 10 -130 L 6 -80 M 0 -60 L 0 60" stroke="#20202A" strokeWidth={3} />
    {/* saucer eyes */}
    {[-1, 1].map((d) => <g key={d}>
      <circle cx={d * 66} cy={-22} r={90} fill={eye} opacity={0.07 * glow} filter="url(#gsB24)" />
      <circle cx={d * 66} cy={-22} r={38} fill="#200400" />
      <circle cx={d * 66} cy={-22} r={34} fill={eye} opacity={glow} />
      <circle cx={d * 66} cy={-22} r={34} fill="url(#mkRedEye)" opacity={0.45 * glow} />
      <ellipse cx={d * 66} cy={-22} rx={7} ry={26} fill="#1A0400" opacity={glow} />
      <circle cx={d * 66 - 12} cy={-36} r={7} fill="#FFF8D0" opacity={glow} />
    </g>)}
    {/* muzzle bridge, nose, snarl */}
    <path d="M -46 40 Q -50 140 0 156 Q 50 140 46 40 Q 0 26 -46 40 Z" fill="#141418" />
    {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M ${d * (10 + i * 8)} ${40 + i * 10} q ${d * 8} 4 ${d * 14} 0`} stroke="#2A2A32" strokeWidth={2.5} fill="none" />))}
    <path d="M -32 60 Q 0 46 32 60 Q 28 84 0 88 Q -28 84 -32 60 Z" fill="#020203" />
    <ellipse cx={-10} cy={62} rx={7} ry={3} fill="#5A5A66" />
    {snarl > 0 ? <g>
      <path d={`M -60 118 Q 0 ${124 + snarl * 56} 60 118 Q 0 106 -60 118 Z`} fill="#4A0A10" />
      {[-44, -22, 0, 22, 44].map((xx, i) => <path key={i} d={`M ${xx - 6} 116 L ${xx} ${132 + (i % 4 === 0 ? 18 : 4)} L ${xx + 6} 116 Z`} fill="#F0E8D8" />)}
      {[-1, 1].map((d) => <path key={d} d={`M ${d * 52} 100 Q ${d * 34} 90 ${d * 22} 104`} stroke="#2A2A30" strokeWidth={4} fill="none" />)}
    </g> : null}
  </g>
);

// ================================================================ JERSEY DEVIL
// After the 1735 legend and the January 1909 newspaper descriptions: stands upright like a kangaroo on long
// digitigrade hind legs ending in cloven hooves; a long neck; a horse-like head with goat horns and red eyes;
// small clawed forearms; leathery bat wings with finger bones; a long tail ending in a forked (arrow) tip.
// Side view facing right. `spread` 0..1 opens the wings, `fly` lifts it and flaps (legs trail), `scream` opens the jaw.
export const JerseyDevilX: React.FC<P & { spread?: number; fly?: boolean; scream?: number; eye?: string; glow?: number }> = (p) => {
  const { t, fly = false, scream = 0, eye = '#FF2A1A', glow = 1, rim = '#FFB070' } = p;
  const sp = clamp(fly ? 1 : p.spread ?? 0);
  const flap = fly ? Math.sin(t * 0.32) : 0, br = Math.sin(t * 0.08) * 3;
  const SKIN = '#1E120E', SKIN2 = '#120A08', MEM = '#3A1E16';
  // a bat wing: root at the shoulder, an arm bone to the wrist, four fingers radiating, a scalloped membrane
  const Wing: React.FC<{ far?: boolean }> = ({ far }) => {
    const k = sp, o = far ? -1 : 0, fl = flap * (far ? 0.8 : 1);
    const root = { x: -10 + o * 20, y: -476 };
    const wr = { x: lerp(-40, -200, k) + o * 30, y: lerp(-640, -700 + fl * 120, k) };
    const tips = [0, 1, 2, 3].map((i) => {
      const a = lerp(4.42 + i * 0.1, 2.0 + i * 0.6, k) - fl * 0.3 * k;             // angle from the wrist (radians, 0 = right, y up)
      const L = lerp(300 - i * 24, 330 - i * 30, k);
      return { x: wr.x + Math.cos(a) * L, y: wr.y - Math.sin(a) * L };
    });
    const memb = `M ${root.x} ${root.y} L ${wr.x} ${wr.y} ` + tips.map((q, i) => { const prev = i === 0 ? wr : tips[i - 1]; const mx = lerp((prev.x + q.x) / 2, wr.x, 0.22), my = lerp((prev.y + q.y) / 2, wr.y, 0.22); return i === 0 ? `L ${q.x} ${q.y}` : `Q ${mx} ${my} ${q.x} ${q.y}`; }).join(' ') + ` Q ${lerp(tips[3].x, -70, 0.5)} ${lerp(tips[3].y, -400, 0.5) + 20} -70 -400 Z`;
    return (
      <g opacity={far ? 0.85 : 1}>
        <path d={memb} fill={far ? '#1A0E0A' : MEM} stroke={far ? '#0A0604' : rim} strokeWidth={far ? 2 : 2.5} strokeOpacity={far ? 1 : 0.5} />
        {!far ? <path d={memb} fill="#FF6A30" opacity={0.08} /> : null}
        {/* arm bone and fingers */}
        <path d={`M ${root.x} ${root.y} L ${wr.x} ${wr.y}`} stroke={far ? '#0A0604' : SKIN2} strokeWidth={16} strokeLinecap="round" />
        {tips.map((q, i) => <path key={i} d={`M ${wr.x} ${wr.y} Q ${lerp(wr.x, q.x, 0.5) + 10} ${lerp(wr.y, q.y, 0.5) - 8} ${q.x} ${q.y}`} stroke={far ? '#0A0604' : SKIN2} strokeWidth={7 - i} fill="none" strokeLinecap="round" />)}
        {/* membrane veins */}
        {!far ? tips.map((q, i) => i < 3 ? <path key={`v${i}`} d={`M ${lerp(wr.x, q.x, 0.4)} ${lerp(wr.y, q.y, 0.4)} Q ${lerp(q.x, tips[i + 1].x, 0.5)} ${lerp(q.y, tips[i + 1].y, 0.5) + 10} ${lerp(wr.x, tips[i + 1].x, 0.75)} ${lerp(wr.y, tips[i + 1].y, 0.75)}`} stroke="#1A0C08" strokeWidth={1.6} fill="none" opacity={0.6} /> : null) : null}
        {/* thumb claw */}
        <path d={`M ${wr.x} ${wr.y} l ${-8} ${-22} l 10 6`} stroke="#D8C8A8" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  // a hind leg: thigh forward, shin back, long metatarsal, cloven hoof; flying: trailing behind
  const leg = (near: boolean, off: number) => {
    const c = near ? SKIN : '#0A0604';
    const hip = { x: -50 + off, y: -300 };
    const kn = fly ? { x: -40 + off, y: -210 } : { x: 30 + off, y: -200 };
    const an = fly ? { x: -150 + off, y: -150 } : { x: -40 + off, y: -92 };
    const ft = fly ? { x: -200 + off, y: -100 } : { x: -6 + off, y: 0 };
    return (
      <g strokeLinecap="round" fill="none">
        <line x1={hip.x} y1={hip.y} x2={kn.x} y2={kn.y} stroke={near ? rim : c} strokeOpacity={near ? 0.35 : 1} strokeWidth={near ? 66 : 62} />
        <line x1={hip.x} y1={hip.y} x2={kn.x} y2={kn.y} stroke={c} strokeWidth={62} />
        <ellipse cx={lerp(hip.x, kn.x, 0.3)} cy={lerp(hip.y, kn.y, 0.3) - 6} rx={62} ry={46} transform={`rotate(${fly ? 70 : -40} ${lerp(hip.x, kn.x, 0.3)} ${lerp(hip.y, kn.y, 0.3)})`} fill={c} />
        {near ? <path d={`M ${hip.x - 30} ${hip.y - 30} Q ${hip.x + 50} ${hip.y - 40} ${kn.x + 10} ${kn.y - 14}`} stroke="#4A3020" strokeWidth={3} /> : null}
        <line x1={kn.x} y1={kn.y} x2={an.x} y2={an.y} stroke={c} strokeWidth={30} />
        <line x1={an.x} y1={an.y} x2={ft.x} y2={ft.y} stroke={c} strokeWidth={18} />
        {near ? <path d={`M ${kn.x - 4} ${kn.y + 10} Q ${lerp(kn.x, an.x, 0.5) + 14} ${lerp(kn.y, an.y, 0.5)} ${an.x + 8} ${an.y}`} stroke="#3A2418" strokeWidth={3} /> : null}
        {/* cloven hoof */}
        <g transform={`translate(${ft.x} ${ft.y}) rotate(${fly ? -50 : 0})`}>
          <path d="M -14 -16 L 24 -16 L 32 0 L -14 0 Z" fill={near ? '#0A0604' : '#050302'} />
          <path d="M 10 -14 L 12 0" stroke={near ? '#4A3A2A' : '#120A06'} strokeWidth={3} />
          {near ? <path d="M -14 -16 L 24 -16" stroke="#6A5A44" strokeWidth={2} /> : null}
        </g>
      </g>
    );
  };
  const jaw = scream;
  return (
    <Wrap {...p} feet={p.feet - (fly ? 160 + Math.sin(t * 0.32 - 1) * 18 : 0)}>
      <Defs />
      <defs><linearGradient id="jdSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3A2418" /><stop offset="0.5" stopColor="#1E120E" /><stop offset="1" stopColor="#0A0604" /></linearGradient></defs>
      {fly ? null : <ellipse cx={-20} cy={4} rx={170} ry={20} fill="#000" opacity={0.5} filter="url(#gsB6)" />}
      <Wing far />
      {leg(false, 26)}
      {/* tail: long and whip-like, ending in a forked arrow tip */}
      {(() => { const sw = Math.sin(t * 0.07) * 20, ex = fly ? -420 : -330, ey = fly ? -260 + sw : -30 + sw * 0.3;
        return <g>
          <path d={`M -90 -300 C -200 ${fly ? -330 : -260} ${-240} ${fly ? -200 : -120} ${ex} ${ey}`} stroke={SKIN} strokeWidth={24} fill="none" strokeLinecap="round" />
          <path d={`M -90 -300 C -200 ${fly ? -330 : -260} ${-240} ${fly ? -200 : -120} ${ex} ${ey}`} stroke="#3A2418" strokeWidth={5} fill="none" strokeDasharray="4 14" />
          <g transform={`translate(${ex} ${ey}) rotate(${fly ? 170 : 160})`}><path d="M 0 0 L 34 -26 L 22 0 L 34 26 Z" fill={SKIN2} stroke={rim} strokeWidth={2} strokeOpacity={0.4} /><path d="M 0 0 L 40 -6 M 0 0 L 40 6" stroke={SKIN2} strokeWidth={5} /></g>
        </g>; })()}
      {leg(true, 0)}
      {/* torso: leaning forward a little, like a kangaroo; ridged spine; ribs */}
      <path d={`M -110 -290 C -110 -360 -60 -${460 + br} 0 -${490 + br} C 50 -${500 + br} 90 -470 84 -420 C 78 -370 56 -320 20 -290 C -20 -264 -84 -256 -110 -290 Z`} fill="url(#jdSkin)" stroke={rim} strokeWidth={2.5} strokeOpacity={0.6} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-30 + i * 22} ${-430 + i * 10} Q ${-10 + i * 22} -380 ${-26 + i * 22} -320`} stroke="#120A06" strokeWidth={3} fill="none" opacity={0.7} />)}
      {Array.from({ length: 7 }, (_, i) => <path key={`sp${i}`} d={`M ${-104 + i * 16} ${-330 - i * 22} l ${-10} -12 l 14 4`} fill="#2A1A12" stroke="#120A06" strokeWidth={1.5} />)}
      <path d="M 40 -440 Q 74 -400 60 -330" stroke="#4A3020" strokeWidth={3} fill="none" opacity={0.6} />
      <Wing />
      {/* small clawed forearms */}
      {[0, 1].map((i) => <g key={i} opacity={i ? 1 : 0.7}>
        <path d={`M ${60 - i * 10} -430 Q ${110 - i * 10} -400 ${108 - i * 6} ${-360 + jaw * -30}`} stroke={i ? SKIN : '#0A0604'} strokeWidth={14} fill="none" strokeLinecap="round" />
        {[-1, 0, 1].map((k) => <path key={k} d={`M ${108 - i * 6} ${-360 + jaw * -30} q ${8 + k * 6} ${10 + k * 2} ${4 + k * 10} ${20}`} stroke="#D8C8A8" strokeWidth={3} fill="none" strokeLinecap="round" />)}
      </g>)}
      {/* long neck */}
      <path d={`M 20 -480 C 40 -540 70 -580 100 -610 L 138 -584 C 110 -560 84 -520 80 -440 Z`} fill={SKIN} stroke={rim} strokeWidth={2} strokeOpacity={0.5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${50 + i * 14} ${-470 - i * 30} q 18 -2 26 6`} stroke="#0A0604" strokeWidth={2} fill="none" />)}
      {/* head: long horse skull, goat horns sweeping back, pointed ears, red eye, screaming jaw */}
      <g transform={`translate(118 -612) rotate(${12 - jaw * 18})`}>
        {/* horns: ridged goat horns curving back and up */}
        {[0, 1].map((i) => <g key={i} opacity={i ? 1 : 0.7}>
          <path d={`M ${-6 + i * 10} -26 C -40 -90 -110 -110 -130 -70 C -110 -92 -60 -76 ${10 + i * 10} -18 Z`} fill="url(#mkHorn)" stroke="#120A06" strokeWidth={2} />
          {[0.2, 0.4, 0.6, 0.8].map((k, j) => <path key={j} d={`M ${lerp(-6, -120, k)} ${-26 - Math.sin(k * Math.PI) * 60} l 10 14`} stroke="#3A2A1A" strokeWidth={2} />)}
        </g>)}
        <path d="M -16 -30 L -30 -70 L 4 -40 Z" fill={SKIN2} stroke={rim} strokeWidth={1.5} strokeOpacity={0.5} />
        <path d="M -30 -10 C -30 -44 10 -50 40 -40 C 80 -30 120 -20 150 -6 C 164 2 160 18 148 22 C 110 26 60 26 20 28 C -10 30 -30 16 -30 -10 Z" fill="url(#jdSkin)" stroke={rim} strokeWidth={2.5} strokeOpacity={0.7} />
        <path d="M 30 -36 Q 80 -26 140 -6" stroke="#4A3020" strokeWidth={2.5} fill="none" />
        <ellipse cx={148} cy={2} rx={7} ry={5} fill="#020101" />
        {/* lower jaw */}
        <g transform={`rotate(${jaw * 30} 0 20)`}>
          <path d="M -10 20 Q 60 34 140 22 L 134 34 Q 60 52 0 40 Z" fill={SKIN2} stroke={rim} strokeWidth={1.5} strokeOpacity={0.4} />
          {jaw > 0 ? [30, 60, 90, 116].map((x) => <path key={x} d={`M ${x} 26 l 4 -10 l 4 10`} fill="#E8DCC4" />) : null}
        </g>
        {jaw > 0 ? <g><path d={`M -4 22 Q 70 ${30 + jaw * 40} 140 20`} stroke="#5A0A0A" strokeWidth={10 * jaw} fill="none" />{[36, 66, 96, 124].map((x, i) => <path key={x} d={`M ${x} 22 l 4 ${i === 0 ? 18 : 10} l 4 ${i === 0 ? -18 : -10}`} fill="#F0E4CC" />)}</g> : null}
        {/* eye */}
        <circle cx={34} cy={-20} r={40} fill={eye} opacity={0.3 * glow} filter="url(#gsB12)" />
        <ellipse cx={34} cy={-20} rx={12} ry={t % 110 < 3 ? 2 : 9} fill="url(#mkRedEye)" opacity={glow} />
        <path d="M 16 -32 Q 36 -40 54 -28" stroke="#0A0604" strokeWidth={5} fill="none" />
      </g>
    </Wrap>
  );
};
/** The Jersey Devil's head, front view, for close-ups: long horse face, goat horns, red eyes, screaming jaw. */
export const DevilHead: React.FC<{ x: number; y: number; s?: number; t: number; scream?: number; eye?: string; glow?: number; rim?: string }> = ({ x, y, s = 1, t, scream = 0.5, eye = '#FF2A1A', glow = 1, rim = '#FFB070' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Defs />
    <defs><radialGradient id="jdHead" cx="50%" cy="30%" r="75%"><stop offset="0" stopColor="#4A2E20" /><stop offset="0.6" stopColor="#1E120E" /><stop offset="1" stopColor="#0A0604" /></radialGradient></defs>
    {/* horns: goat horns rising out and back */}
    {[-1, 1].map((d) => <g key={d}>
      <path d={`M ${d * 40} -150 C ${d * 70} -260 ${d * 190} -300 ${d * 230} -220 C ${d * 180} -250 ${d * 110} -220 ${d * 80} -130 Z`} fill="url(#mkHorn)" stroke="#120A06" strokeWidth={3} />
      {[0.15, 0.3, 0.45, 0.6, 0.75].map((k, i) => <path key={i} d={`M ${d * lerp(50, 210, k)} ${-150 - Math.sin(k * Math.PI) * 110} l ${d * 14} 18`} stroke="#3A2A1A" strokeWidth={3} />)}
      {/* pointed ears */}
      <path d={`M ${d * 80} -90 L ${d * 190} -120 L ${d * 96} -50 Z`} fill="#1E120E" stroke={rim} strokeWidth={2} strokeOpacity={0.5} />
      <path d={`M ${d * 96} -86 L ${d * 160} -106 L ${d * 104} -64 Z`} fill="#4A2020" />
    </g>)}
    {/* long horse face */}
    <path d="M -100 -120 Q -110 -180 0 -186 Q 110 -180 100 -120 Q 96 -20 70 80 Q 60 190 0 200 Q -60 190 -70 80 Q -96 -20 -100 -120 Z" fill="url(#jdHead)" stroke={rim} strokeWidth={3} strokeOpacity={0.6} />
    <path d="M 0 -170 V 120 M -40 -60 Q -30 40 -40 120 M 40 -60 Q 30 40 40 120" stroke="#120A06" strokeWidth={2.5} fill="none" opacity={0.6} />
    {/* eyes: set wide, red, slit pupils, heavy brow */}
    {[-1, 1].map((d) => <g key={d}>
      <circle cx={d * 64} cy={-82} r={60} fill={eye} opacity={0.12 * glow} filter="url(#gsB24)" />
      <ellipse cx={d * 64} cy={-82} rx={26} ry={t % 110 < 3 ? 3 : 18} fill="url(#mkRedEye)" opacity={glow} />
      <ellipse cx={d * 64} cy={-82} rx={4} ry={t % 110 < 3 ? 2 : 14} fill="#200000" />
      <path d={`M ${d * 30} -100 Q ${d * 64} -${130 - scream * 10} ${d * 100} -96`} stroke="#0A0604" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>)}
    {/* nostrils */}
    {[-1, 1].map((d) => <ellipse key={d} cx={d * 24} cy={150} rx={10} ry={14} fill="#020101" transform={`rotate(${d * 20} ${d * 24} 150)`} />)}
    {/* screaming mouth below the muzzle */}
    <g transform="translate(0 176)">
      <path d={`M -64 0 Q -60 ${20 + scream * 110} 0 ${24 + scream * 116} Q 60 ${20 + scream * 110} 64 0 Q 0 -14 -64 0 Z`} fill="#1E120E" stroke={rim} strokeWidth={2} strokeOpacity={0.5} />
      <path d={`M -50 2 Q -46 ${10 + scream * 90} 0 ${12 + scream * 96} Q 46 ${10 + scream * 90} 50 2 Q 0 -8 -50 2 Z`} fill="#3A0606" />
      {[-38, -19, 0, 19, 38].map((xx, i) => <path key={i} d={`M ${xx - 6} 0 L ${xx} ${12 + (i % 4 === 0 ? 16 : 4)} L ${xx + 6} 0 Z`} fill="#F0E4CC" />)}
      {scream > 0.3 ? [-24, -8, 8, 24].map((xx, i) => <path key={`l${i}`} d={`M ${xx - 6} ${8 + scream * 92} L ${xx} ${scream * 92 - 6 - (i % 3 === 0 ? 10 : 0)} L ${xx + 6} ${8 + scream * 92} Z`} fill="#E8DCC4" />) : null}
    </g>
  </g>
);
