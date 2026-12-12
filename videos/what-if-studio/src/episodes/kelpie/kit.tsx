import React from 'react';
import { random } from 'remotion';
import { OL, W, clamp, lerp, eout, Halo, Sky, Person } from '../rusalka/kit';
import { quad, ik, QuadMode } from '../mech';

// Rule Tales #2 kit: the Scottish kelpie. Flat vector storybook, thin dark outlines, misty teal-violet dusk.
const rad = (d: number) => (d * Math.PI) / 180;
export const LOCH = ['#262A4A', '#3E4468', '#6E6A8A', '#B4949E', '#DCB8A8'];
export const GREY = ['#7C8CA4', '#A8B4C0', '#D6D2C8'];
export const HIDE = '#1C2030', HIDE2 = '#2E3A4E', WEED = '#2E5A3E', WEED2 = '#4E7E4A', SILVER = '#DDE3EC';

// ---------------------------------------------------------------- people presets
type PP = React.ComponentProps<typeof Person>;
export const CALLUM: Partial<PP> = { kind: 'petya', freckles: true, pal: { hair: '#C8642A', hair2: '#A04A1E', top: '#36466A', trim: '#E8E0C8', leg: '#5A4A3A' } };
export const ISLA: Partial<PP> = { kind: 'mila', short: true, band: null, freckles: true, tartan: '#C43A3A', pal: { hair: '#D8783A', hair2: '#B05A24', dress: '#2E6A4A', top: '#F4EEE2', trim: '#E8C04E' } };
export const GRAN: Partial<PP> = { kind: 'grandma', pal: { top: '#4A5A6A', dress: '#3A4050', trim: '#D8CFBF' } };
export const Callum: React.FC<Omit<PP, 'kind'>> = (p) => <Person {...(CALLUM as PP)} {...p} />;
export const Isla: React.FC<Omit<PP, 'kind'>> = (p) => <Person {...(ISLA as PP)} {...p} />;
export const Gran: React.FC<Omit<PP, 'kind'>> = (p) => <Person {...(GRAN as PP)} {...p} />;

// ---------------------------------------------------------------- the kelpie
/** One strand of water weed (the kelpie's mane and tail), hanging and swaying, with a drip. */
const Strand: React.FC<{ x: number; y: number; len: number; t: number; i: number; drip?: boolean; dx?: number }> = ({ x, y, len, t, i, drip = true, dx = -10 }) => {
  const sw = Math.sin(t * 0.06 + i * 0.9) * 14;
  const d = `M ${x} ${y} q ${dx + sw * 0.5} ${len * 0.5} ${dx * 1.6 + sw} ${len}`;
  const k = ((t * 0.025 + random(`dr${i}`)) % 1);
  return <g>
    <path d={d} stroke={OL} strokeWidth={17} fill="none" strokeLinecap="round" />
    <path d={d} stroke={i % 2 ? WEED : WEED2} strokeWidth={11} fill="none" strokeLinecap="round" />
    {i % 3 === 0 ? <ellipse cx={x + dx * 0.8 + sw * 0.5} cy={y + len * 0.5} rx={9} ry={5} fill={WEED2} stroke={OL} strokeWidth={2} /> : null}
    {drip ? <ellipse cx={x + dx * 1.6 + sw} cy={y + len + 10 + k * 120} rx={5} ry={8} fill="#CFEFFF" opacity={1 - k} /> : null}
  </g>;
};
type KP = { x: number; y: number; s?: number; t: number; flip?: boolean; walk?: number; kneel?: number; rear?: number; nod?: number; eye?: 'kind' | 'glow'; shine?: number; mouth?: number; bridle?: boolean; legs?: boolean; o?: number;
  /** Real quadruped gait by distance: four-beat walk, trot or gallop with planted hooves, knee/hock IK, body bob and pitch. */
  gait?: { mode: QuadMode; dist: number } };
/** The kelpie: a black horse with a mane and tail of dripping water weed, a silver bridle, pale eyes. Faces right; hooves at y. */
export const Kelpie: React.FC<KP> = ({ x, y, s = 1, t, flip, walk, kneel = 0, rear = 0, nod = 0, eye = 'kind', shine = 0, mouth = 0, bridle = true, legs = true, o = 1, gait }) => {
  const G = gait ? quad(gait.mode, gait.dist, gait.mode === 'gallop' ? 980 : gait.mode === 'trot' ? 620 : 420, gait.mode === 'gallop' ? 120 : 70) : null;
  const bobY = G ? G.bob * (gait!.mode === 'gallop' ? 14 : 6) : 0;
  const rot = -rear * 32 + kneel * 10 + (G ? G.pitch * 4 : 0);
  const legIdx: Record<string, number> = { l1b: 0, l2b: 1, l3: 2, l4: 3 };
  const leg = (hx: number, hy: number, ph: number | undefined, front: boolean, key: string) => {
    let a = 0, b = 0;
    if (ph !== undefined) { a = Math.sin(ph) * 26; b = Math.max(0, Math.cos(ph)) * 50; }
    if (front && kneel > 0) { a = lerp(a, 55, kneel); b = lerp(b, 150, kneel); }
    if (front && rear > 0) { a = lerp(a, 60, rear); b = lerp(b, 120, rear); }
    let k = [hx + Math.sin(rad(a)) * 160, hy + Math.cos(rad(a)) * 160], aa = a - b, h = [k[0] + Math.sin(rad(aa)) * 170, k[1] + Math.cos(rad(aa)) * 170];
    if (G && !(front && (kneel > 0 || rear > 0))) {
      // planted hoof + IK: the front knee (carpus) folds forward, the hind hock points back
      const L = G.legs[legIdx[key]], hip: [number, number] = [hx, hy + 12], hoof: [number, number] = [hx + (front ? 10 : -10) + L.x, -L.y - bobY];
      k = ik(hip, hoof, 160, 170, front ? 1 : -1); h = hoof; aa = (Math.atan2(h[0] - k[0], h[1] - k[1]) * 180) / Math.PI;
    }
    const d = `M ${hx} ${hy} L ${k[0]} ${k[1]} L ${h[0]} ${h[1]}`;
    return <g key={key}>
      <path d={d} stroke={OL} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={key.endsWith('b') ? '#141826' : HIDE} strokeWidth={42} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${h[0] - 26} ${h[1] - 8} L ${h[0] + 26} ${h[1] - 8} L ${h[0] + 30} ${h[1] + 16} L ${h[0] - 30} ${h[1] + 16} Z`} fill="#3A3A44" stroke={OL} strokeWidth={4} transform={`rotate(${-aa * 0.5} ${h[0]} ${h[1]})`} />
      {[0, 1].map((j) => <path key={j} d={`M ${h[0] - 20 + j * 24} ${h[1] - 30} q 4 10 0 18`} stroke={WEED2} strokeWidth={5} fill="none" />)}
    </g>;
  };
  const wph = walk;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <ellipse cx={0} cy={10} rx={330} ry={26} fill="#000" opacity={0.22} />
      <g transform={`rotate(${rot} -180 0)`}>
        <g transform={`translate(0 ${bobY})`}>
        {legs ? <g>{leg(-150, -330, wph === undefined ? undefined : wph + Math.PI, false, 'l1b')}{leg(190, -330, wph === undefined ? undefined : wph + Math.PI * 0.5, true, 'l2b')}</g> : null}
        {/* tail of weed */}
        {Array.from({ length: 7 }, (_, i) => <Strand key={i} x={-268 + i * 4} y={-450 + i * 8} len={220 + (i % 3) * 50} t={t} i={i + 20} dx={-30 - i * 4} />)}
        {/* body */}
        <path d="M -260 -470 Q -310 -420 -275 -330 Q -200 -268 0 -282 Q 180 -268 235 -330 Q 275 -420 205 -486 Q 0 -526 -260 -470 Z" fill={HIDE} stroke={OL} strokeWidth={5} />
        <path d="M -220 -470 Q 0 -510 180 -470" stroke={HIDE2} strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.9} />
        <path d="M -230 -330 Q -150 -300 -60 -300" stroke="#0E1018" strokeWidth={8} fill="none" opacity={0.6} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${-120 + i * 110} -300 q 6 ${12 + i * 4} 0 ${24 + i * 6}`} stroke="#CFEFFF" strokeWidth={4} fill="none" opacity={0.5 + 0.4 * Math.sin(t * 0.2 + i)} />)}
        {legs ? <g>{leg(-200, -340, wph, false, 'l3')}{leg(150, -340, wph === undefined ? undefined : wph - Math.PI * 0.5, true, 'l4')}</g> : null}
        {/* neck + head */}
        <g transform={`rotate(${nod} 170 -440)`}>
          <path d="M 100 -490 Q 150 -580 222 -700 L 306 -660 Q 262 -540 240 -400 Q 170 -380 100 -490 Z" fill={HIDE} stroke={OL} strokeWidth={5} />
          <path d="M 250 -650 Q 226 -540 222 -430" stroke={HIDE2} strokeWidth={14} fill="none" strokeLinecap="round" />
          {[0, 1].map((i) => <path key={i} d={`M ${236 + i * 22} ${-736} l ${-8 + i * 6} -56 l ${26 + i * 4} 44 Z`} fill={HIDE} stroke={OL} strokeWidth={4} />)}
          <path d="M 222 -712 Q 258 -770 320 -742 L 436 -606 Q 452 -572 420 -550 L 380 -544 Q 340 -556 316 -596 L 246 -640 Z" fill={HIDE} stroke={OL} strokeWidth={5} />
          <path d="M 300 -736 Q 380 -680 422 -604" stroke={HIDE2} strokeWidth={12} fill="none" strokeLinecap="round" />
          <ellipse cx={420} cy={-578} rx={9} ry={6} fill="#05060A" transform="rotate(40 420 -578)" />
          {mouth > 0 ? <g><path d={`M 360 -556 L 430 -560 L ${420 - mouth * 10} ${-540 + mouth * 40} L 356 ${-548 + mouth * 20} Z`} fill="#2A0A12" stroke={OL} strokeWidth={4} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${372 + i * 14} -558 l 5 ${10 + mouth * 8} l 5 ${-10 - mouth * 8}`} fill="#E8E4D8" stroke={OL} strokeWidth={1.5} />)}</g>
            : <path d="M 362 -553 Q 396 -546 426 -560" stroke={OL} strokeWidth={4} fill="none" />}
          {/* eye */}
          {eye === 'glow' ? <g><Halo x={292} y={-694} r={70} c="#BFF4F0" o={0.8} /><ellipse cx={292} cy={-694} rx={20} ry={14} fill="#E8FFFC" stroke={OL} strokeWidth={3} transform="rotate(30 292 -694)" /><ellipse cx={294} cy={-693} rx={4} ry={11} fill="#0A2A2A" transform="rotate(30 294 -693)" /></g>
            : <g><ellipse cx={292} cy={-694} rx={17} ry={13} fill="#0A0C12" stroke="#3A4258" strokeWidth={3} transform="rotate(30 292 -694)" /><circle cx={297} cy={-699} r={5} fill="#FFFFFF" /></g>}
          {/* bridle */}
          {bridle ? <g>
            {shine > 0 ? <Halo x={360} y={-640} r={170} c="#F2F6FF" o={0.7 * shine} /> : null}
            <path d="M 246 -742 L 352 -596" stroke={OL} strokeWidth={13} /><path d="M 246 -742 L 352 -596" stroke={SILVER} strokeWidth={8} />
            <path d="M 236 -716 Q 280 -760 318 -740" stroke={OL} strokeWidth={12} fill="none" /><path d="M 236 -716 Q 280 -760 318 -740" stroke={SILVER} strokeWidth={7} fill="none" />
            <path d="M 366 -626 Q 400 -650 418 -620 Q 412 -580 380 -590" stroke={OL} strokeWidth={12} fill="none" /><path d="M 366 -626 Q 400 -650 418 -620 Q 412 -580 380 -590" stroke={SILVER} strokeWidth={7} fill="none" />
            <circle cx={356} cy={-594} r={15} fill="none" stroke={OL} strokeWidth={10} /><circle cx={356} cy={-594} r={15} fill="none" stroke={SILVER} strokeWidth={6} />
            <path d={`M 356 -580 Q ${290 + Math.sin(t * 0.06) * 10} -470 210 -480`} stroke={OL} strokeWidth={11} fill="none" /><path d={`M 356 -580 Q ${290 + Math.sin(t * 0.06) * 10} -470 210 -480`} stroke={SILVER} strokeWidth={6} fill="none" />
            {[0, 1, 2].map((i) => <circle key={i} cx={270 + i * 30} cy={-726 + i * 42} r={5} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 0.15 + i)} />)}
          </g> : null}
          {/* mane of weed along the neck */}
          {Array.from({ length: 9 }, (_, i) => { const k = i / 8; return <Strand key={i} x={lerp(110, 226, k)} y={lerp(-490, -706, k)} len={200 - k * 60} t={t} i={i} dx={-20 - (1 - k) * 20} />; })}
          {Array.from({ length: 4 }, (_, i) => <Strand key={i} x={226 + i * 6} y={-712 - i * 4} len={90} t={t} i={i + 10} dx={30} />)}
        </g>
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- land
/** Layered flat mountains (Highland bens) with outlines and soft snow-free tops. */
export const Bens: React.FC<{ y: number; cols?: string[]; seed?: string; h?: number }> = ({ y, cols = ['#7A6E92', '#5E5A7E', '#44466A'], seed = 'bn', h = 420 }) => (
  <g>{cols.map((c, j) => {
    const n = 7, pts = Array.from({ length: n + 1 }, (_, i) => [-300 + i * (1680 / n), y + j * 90 - (i % 2 ? h * (0.45 + random(`${seed}${j}${i}`) * 0.55) * (1 - j * 0.22) : h * 0.12 * random(`${seed}v${j}${i}`))]);
    const d = `M -300 2200 L ${pts.map(([a, b], i) => i ? `Q ${(pts[i - 1][0] + a) / 2} ${Math.min(b, pts[i - 1][1]) - 30} ${a} ${b}` : `${a} ${b}`).join(' ')} L 1380 2200 Z`;
    return <path key={j} d={d} fill={c} stroke={OL} strokeWidth={3} />;
  })}</g>
);
/** Drifting fog banks. Needs FxDefs (gsB48). */
export const Fog: React.FC<{ t: number; y: number; n?: number; o?: number; c?: string; seed?: string; spread?: number }> = ({ t, y, n = 5, o = 0.5, c = '#E6E8F0', seed = 'fg', spread = 400 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const w = 500 + random(`${seed}w${i}`) * 500, yy = y + (random(`${seed}y${i}`) - 0.5) * spread, xx = ((random(`${seed}x${i}`) * 1600 + t * (0.6 + i * 0.2)) % 1900) - 500;
    return <ellipse key={i} cx={xx} cy={yy} rx={w} ry={70 + random(`${seed}h${i}`) * 60} fill={c} opacity={o} filter="url(#gsB48)" />; })}</g>
);
/** Purple heather tufts along a line. */
export const Heather: React.FC<{ y: number; t: number; n?: number; s?: number; seed?: string; x0?: number; x1?: number }> = ({ y, t, n = 14, s = 1, seed = 'ht', x0 = -60, x1 = 1140 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = lerp(x0, x1, i / (n - 1)) + (random(`${seed}${i}`) - 0.5) * 50, yy = y + random(`${seed}y${i}`) * 30, sw = Math.sin(t * 0.04 + i) * 4;
    return <g key={i} transform={`translate(${x} ${yy}) scale(${s * (0.8 + random(`${seed}s${i}`) * 0.4)})`}>
      <path d="M -50 0 Q -40 -60 0 -70 Q 40 -60 50 0 Z" fill="#4A6A3E" stroke={OL} strokeWidth={3} />
      {Array.from({ length: 9 }, (_, j) => <circle key={j} cx={-34 + (j % 5) * 17 + sw} cy={-50 - (j > 4 ? 22 : 0) + Math.abs((j % 5) - 2) * 6} r={9} fill={j % 2 ? '#B06AB0' : '#C88AC8'} stroke={OL} strokeWidth={1.5} />)}
    </g>; })}</g>
);
/** A shingle shore band: grey stones of different sizes. */
export const Shingle: React.FC<{ y: number; seed?: string; c?: string; n?: number }> = ({ y, seed = 'sh', c = '#6E6A72', n = 46 }) => (
  <g>
    <path d={`M -300 ${y} Q 540 ${y - 30} 1380 ${y} L 1380 2200 L -300 2200 Z`} fill={c} stroke={OL} strokeWidth={3} />
    {Array.from({ length: n }, (_, i) => { const yy = y + 20 + Math.pow(random(`${seed}y${i}`), 1.4) * 700, r = 10 + random(`${seed}r${i}`) * 26 * (1 + (yy - y) / 600);
      return <ellipse key={i} cx={random(`${seed}x${i}`) * 1200 - 60} cy={yy} rx={r} ry={r * 0.6} fill={['#8A8690', '#9A96A0', '#7A7680', '#A8A4AA'][i % 4]} stroke={OL} strokeWidth={2} />; })}
  </g>
);
/** A Scots pine: tall bare red trunk, flat dark crown pads. */
export const Pine: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: string }> = ({ x, y, s = 1, t, c = '#2E4A3E', seed = 'pn' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -18 0 Q -10 -400 -30 -700 L 0 -700 Q 14 -400 18 0 Z" fill="#9A5A3A" stroke={OL} strokeWidth={4} />
    {[[-1, -520], [1, -600]].map(([sd, yy], i) => <path key={i} d={`M 0 ${yy} q ${sd * 60} -30 ${sd * 120} -20`} stroke="#6A3A2A" strokeWidth={12} fill="none" />)}
    {[[-150, -560, 150], [130, -640, 130], [-20, -740, 170], [-130, -700, 110]].map(([cx, cy, r], i) => <g key={i} transform={`translate(${Math.sin(t * 0.03 + i) * 4} 0)`}><ellipse cx={cx} cy={cy} rx={r} ry={r * 0.38} fill={c} stroke={OL} strokeWidth={3} /><ellipse cx={cx - r * 0.2} cy={cy - r * 0.12} rx={r * 0.55} ry={r * 0.15} fill="#FFFFFF" opacity={0.1} /></g>)}
  </g>
);
/** A Highland croft: whitewashed stone walls, a heavy thatched roof held with ropes and stones, a chimney at each gable. */
export const Croft: React.FC<{ x: number; y: number; s?: number; t: number; lit?: boolean; night?: boolean; door?: number }> = ({ x, y, s = 1, t, lit, night, door = 0 }) => {
  const wall = night ? '#8E94A8' : '#EEEAE0';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={480} ry={30} fill="#000" opacity={0.2} />
      <rect x={-400} y={-300} width={800} height={300} fill={wall} stroke={OL} strokeWidth={5} />
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={-360 + random(`cs${i}`) * 720} cy={-260 + random(`cy${i}`) * 240} rx={20} ry={11} fill="none" stroke={OL} strokeWidth={2} opacity={0.25} />)}
      {[-1, 1].map((sd) => <g key={sd}><rect x={sd * 380 - 40} y={-620} width={80} height={220} fill={wall} stroke={OL} strokeWidth={4} />
        <rect x={sd * 380 - 46} y={-640} width={92} height={24} fill="#9A9AA4" stroke={OL} strokeWidth={4} /></g>)}
      <path d="M 340 -640 q 30 -60 -10 -120 q -40 -60 10 -120" stroke="#D8D8E0" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.5} transform={`translate(${Math.sin(t * 0.03) * 20} 0)`} />
      <path d="M -440 -290 Q -420 -560 0 -580 Q 420 -560 440 -290 Q 0 -250 -440 -290 Z" fill={night ? '#6A5A40' : '#B8964E'} stroke={OL} strokeWidth={5} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-420 + i * 56} -290 Q ${-400 + i * 54} -430 ${-300 + i * 38} -560`} stroke={night ? '#5A4A34' : '#9A7A3A'} strokeWidth={3} fill="none" />)}
      {[-240, -80, 80, 240].map((rx, i) => <g key={i}><path d={`M ${rx * 0.6} -575 Q ${rx * 1.02} -420 ${rx} -270`} stroke="#6A5A44" strokeWidth={5} fill="none" /><ellipse cx={rx} cy={-262} rx={22} ry={16} fill="#8A8690" stroke={OL} strokeWidth={3} /></g>)}
      {[-250, 250].map((wx) => <g key={wx}>
        {lit ? <Halo x={wx} y={-150} r={190} c="#FFC870" o={0.5} /> : null}
        <rect x={wx - 60} y={-210} width={120} height={110} fill={lit ? '#FFD88A' : night ? '#22264A' : '#5A6A88'} stroke={OL} strokeWidth={5} />
        <path d={`M ${wx} -210 V -100 M ${wx - 60} -155 H ${wx + 60}`} stroke={OL} strokeWidth={4} />
        <rect x={wx - 72} y={-104} width={144} height={16} fill="#B0AAA4" stroke={OL} strokeWidth={3} />
      </g>)}
      <rect x={-65} y={-230} width={130} height={230} fill="#3A2A20" stroke={OL} strokeWidth={5} />
      <path d={`M -65 -230 L ${-65 + 130 * (1 - door)} ${-230 + door * 10} L ${-65 + 130 * (1 - door)} ${-door * 10} L -65 0 Z`} fill="#4A6A4A" stroke={OL} strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-55} ${-180 + i * 70} H ${-65 + 120 * (1 - door)}`} stroke={OL} strokeWidth={2} opacity={0.5} />)}
      <circle cx={45 - 110 * door} cy={-110} r={7} fill="#D8C070" stroke={OL} strokeWidth={2} />
    </g>
  );
};
/** A stone hearth inside the croft: fire, mantel, the silver bridle hanging from a nail. */
export const Hearth: React.FC<{ t: number; bridle?: boolean; wet?: number; fire?: number; y?: number }> = ({ t, bridle = true, wet = 0, fire = 1, y = 1300 }) => (
  <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#5A4A44" />
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-300 + (i % 8) * 220 + (Math.floor(i / 8) % 2) * 110} y={y - 1400 + Math.floor(i / 8) * 150} width={210} height={142} rx={30} fill={i % 3 ? '#6A5A54' : '#625048'} stroke={OL} strokeWidth={2} opacity={0.9} />)}
    <rect x={140} y={y - 620} width={800} height={720} fill="#8A8690" stroke={OL} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={150 + (i % 4) * 196} y={y - 610 + Math.floor(i / 4) * 120} width={186} height={110} rx={14} fill={i % 2 ? '#9A96A0' : '#8E8A94'} stroke={OL} strokeWidth={2} />)}
    <path d={`M 260 ${y + 100} L 260 ${y - 250} Q 540 ${y - 400} 820 ${y - 250} L 820 ${y + 100} Z`} fill="#1A1210" stroke={OL} strokeWidth={5} />
    {fire > 0 ? <g opacity={fire}><Halo x={540} y={y} r={420} c="#FFA040" o={0.55} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${400 + i * 70} ${y + 90} q ${-30 + Math.sin(t * 0.3 + i) * 16} -80 ${4} ${-150 - (i % 2) * 50} q 30 70 40 150 Z`} fill={i % 2 ? '#FFB040' : '#FF7A28'} stroke={OL} strokeWidth={2} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${450 + i * 70} ${y + 90} q -14 -50 4 -90 q 16 40 20 90 Z`} fill="#FFE08A" />)}</g> : null}
    <rect x={380} y={y + 70} width={320} height={34} rx={16} fill="#5A3A24" stroke={OL} strokeWidth={3} />
    <rect x={100} y={y - 660} width={880} height={56} fill="#6A4A30" stroke={OL} strokeWidth={5} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${180 + i * 60} ${y - 660})`}><rect x={-16} y={-60} width={32} height={60} fill={['#C8B890', '#8AA0C0', '#B07A5A'][i]} stroke={OL} strokeWidth={3} /></g>)}
    <rect x={820} y={y - 740} width={70} height={80} rx={8} fill="#D8D0C0" stroke={OL} strokeWidth={3} />
    <rect x={-300} y={y + 100} width={W + 600} height={800} fill="#4A3A34" stroke={OL} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-200 + i * 180} y={y + 120} width={170} height={90} rx={12} fill="#7A7680" stroke={OL} strokeWidth={2} />)}
    {bridle ? <g transform={`translate(560 ${y - 600})`}>
      <circle cx={0} cy={0} r={8} fill="#3A3A44" />
      <Halo x={0} y={140} r={200} c="#F2F6FF" o={0.25} />
      <path d="M 0 0 Q -90 120 -40 240 Q 0 290 40 240 Q 90 120 0 0" stroke={OL} strokeWidth={14} fill="none" /><path d="M 0 0 Q -90 120 -40 240 Q 0 290 40 240 Q 90 120 0 0" stroke={SILVER} strokeWidth={8} fill="none" />
      <circle cx={0} cy={262} r={22} fill="none" stroke={OL} strokeWidth={12} /><circle cx={0} cy={262} r={22} fill="none" stroke={SILVER} strokeWidth={7} />
      <path d="M -60 140 H 60" stroke={OL} strokeWidth={12} /><path d="M -60 140 H 60" stroke={SILVER} strokeWidth={7} />
      {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${-30 + i * 20} 250 q ${Math.sin(t * 0.05 + i) * 6} 40 ${-4} 80`} stroke={WEED2} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {wet > 0 ? [0, 1, 2].map((i) => { const k = ((t * 0.03 + i / 3) % 1); return <ellipse key={i} cx={-20 + i * 20} cy={340 + k * 260} rx={7} ry={11} fill="#CFEFFF" stroke={OL} strokeWidth={1.5} opacity={wet * (1 - k * 0.5)} />; }) : null}
    </g> : null}
  </g>
);
/** The Kelpies at Falkirk (2013): two 30 m steel horse heads made of plates, one rearing, one bowed. */
export const Steel: React.FC<{ x: number; y: number; s?: number; down?: boolean; glow?: number }> = ({ x, y, s = 1, down, glow = 0 }) => {
  const plates = Array.from({ length: 40 }, (_, i) => i);
  return (
    <g transform={`translate(${x} ${y}) scale(${down ? -s : s} ${s}) rotate(${down ? 18 : 0})`}>
      {glow > 0 ? <Halo x={60} y={-520} r={500} c="#9AC8FF" o={glow * 0.5} /> : null}
      <defs><linearGradient id={`stl${down ? 1 : 0}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D8DEE6" /><stop offset="0.6" stopColor="#8A94A2" /><stop offset="1" stopColor="#4A525E" /></linearGradient></defs>
      <path d="M -160 0 L -120 -500 Q -100 -760 40 -900 L 70 -1010 L 110 -890 Q 260 -820 340 -620 L 400 -470 Q 410 -420 360 -400 L 260 -430 Q 160 -470 120 -380 L 140 0 Z" fill={`url(#stl${down ? 1 : 0})`} stroke={OL} strokeWidth={5} />
      {plates.map((i) => { const px = -120 + (i % 5) * 60 + (Math.floor(i / 5) % 2) * 30, py = -60 - Math.floor(i / 5) * 110;
        return <path key={i} d={`M ${px} ${py} l 50 -10 l 6 -90 l -50 10 Z`} fill="none" stroke={OL} strokeWidth={2} opacity={0.35} />; })}
      <path d="M 40 -900 Q -60 -700 -100 -420 M 70 -870 Q -20 -660 -60 -380" stroke="#5A6270" strokeWidth={10} fill="none" />
      <ellipse cx={210} cy={-720} rx={26} ry={16} fill="#2A3038" stroke={OL} strokeWidth={3} transform="rotate(30 210 -720)" />
      <ellipse cx={370} cy={-450} rx={10} ry={7} fill="#2A3038" />
    </g>
  );
};
/** A hoof print or a child's shoe print in wet sand. */
export const Print: React.FC<{ x: number; y: number; s?: number; r?: number; kind?: 'hoof' | 'shoe'; o?: number }> = ({ x, y, s = 1, r = 0, kind = 'hoof', o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {kind === 'hoof' ? <path d="M -34 20 Q -40 -36 0 -40 Q 40 -36 34 20 L 16 20 Q 16 -10 0 -12 Q -16 -10 -16 20 Z" fill="#4A4038" stroke={OL} strokeWidth={2} />
      : <g><ellipse cx={0} cy={-14} rx={16} ry={24} fill="#4A4038" stroke={OL} strokeWidth={2} /><ellipse cx={0} cy={22} rx={12} ry={13} fill="#4A4038" stroke={OL} strokeWidth={2} /></g>}
    <ellipse cx={0} cy={0} rx={kind === 'hoof' ? 28 : 14} ry={kind === 'hoof' ? 26 : 18} fill="#8ABCD0" opacity={0.35} />
  </g>
);
/** A loch surface band with a dull silver streak. */
export const Loch: React.FC<{ y: number; t: number; top?: string; bot?: string; seed?: string; ripples?: number; y1?: number }> = ({ y, t, top = '#4A5078', bot = '#1A1E36', seed = 'lc', ripples = 16, y1 = 2200 }) => (
  <g>
    <defs><linearGradient id={`lc${seed}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect x={-300} y={y} width={W + 600} height={y1 - y} fill={`url(#lc${seed})`} />
    <line x1={-300} y1={y} x2={1380} y2={y} stroke={OL} strokeWidth={3} />
    {Array.from({ length: ripples }, (_, i) => { const k = random(`${seed}k${i}`), yy = y + 14 + Math.pow(k, 1.5) * (y1 - y - 40), w = 50 + k * 170, xx = (random(`${seed}x${i}`) * 1300 + t * (0.3 + k * 0.6)) % 1400 - 160;
      return <path key={i} d={`M ${xx} ${yy} q ${w / 2} ${-5 - k * 6} ${w} 0`} stroke="#DCE4F0" strokeWidth={2 + k * 3} fill="none" opacity={0.22 + 0.15 * Math.sin(t * 0.08 + i)} strokeLinecap="round" />; })}
  </g>
);
export const Dusk: React.FC<{ t: number; id: string }> = ({ id }) => <Sky id={id} stops={LOCH} />;
export { clamp, lerp, eout };
