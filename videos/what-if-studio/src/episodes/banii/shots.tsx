import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { W, Punch, Burst, Counter, Calendar, popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { Rays } from '../great-stink/shots';
import { Txt, BigX } from '../exploding-whale/shots';
import { Smoke, Stamp } from '../picasso-soba/shots';
import { Mascot, Stage, NameCard, MascotPose } from '../mascot';
import { Sil, SIL, PALETTE as P } from '../sober-kit';
import words from './words.json';

// "Cine a inventat banii?": the first Nea Vasile Short in the v2 sober look (the user's brief): a muted navy / slate /
// plum / ochre palette, painterly layered backdrops with haze and long shadows, every person a black silhouette with
// white eyes and mouth dressed for the era (Sil), colour only on the money. index.tsx grades every story shot.

type S = React.FC<ShotProps>;
const scr = { mixBlendMode: 'screen' as const };
const GOLD = '#E8B04A', GOLD_D = '#9A6A1E', COPPER = '#C8743A', PAPER = '#E8DDC4', RED = '#C8402E', JADE = '#5A9A7A';
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
const BG: React.FC<{ c: string }> = ({ c }) => <rect x={-300} y={-300} width={W + 600} height={2600} fill={c} />;
export const MASCOT_SHOTS = ['B4', 'B6', 'B8', 'B26', 'B42', 'B51', 'B57', 'B58', 'B59'];

// ---------------------------------------------------------------- backdrop
/** A painterly layered backdrop: gradient sky, a light source with a glow, optional stars, a far layer, haze on the
 *  horizon and a textured ground that darkens toward the camera. */
const Back: React.FC<{ id: string; t: number; top?: string; mid?: string; hz?: number; ground?: string; lx?: number; ly?: number; lc?: string; moon?: boolean; stars?: boolean; far?: React.ReactNode; rays?: boolean }> = ({ id, t, top = P.navy, mid = P.plum, hz = 1000, ground = '#2A2230', lx = 760, ly = 520, lc = P.lamp, moon, stars, far, rays }) => (
  <g>
    <defs>
      <linearGradient id={`sk${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={mid} /></linearGradient>
      <linearGradient id={`gr${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ground} /><stop offset="1" stopColor="#0B0B12" /></linearGradient>
    </defs>
    <rect x={-300} y={-300} width={W + 600} height={hz + 300} fill={`url(#sk${id})`} />
    {stars ? Array.from({ length: 36 }, (_, i) => <circle key={i} cx={random(`${id}s${i}`) * W} cy={random(`${id}t${i}`) * hz * 0.7} r={1.4 + random(`${id}r${i}`) * 2} fill="#FFF" opacity={0.3 + 0.4 * Math.abs(Math.sin(t * 0.07 + i))} />) : null}
    <circle cx={lx} cy={ly} r={340} fill={lc} opacity={0.22} filter="url(#gsB48)" style={scr} />
    <circle cx={lx} cy={ly} r={moon ? 70 : 90} fill={moon ? '#EDE6D2' : lc} opacity={moon ? 0.95 : 0.85} />
    {rays ? <Rays x={lx} y={ly} t={t} o={0.14} n={9} spread={150} dir={90} color={lc} /> : null}
    {far}
    <rect x={-300} y={hz - 120} width={W + 600} height={200} fill={mid} opacity={0.45} filter="url(#gsB24)" />
    <rect x={-300} y={hz} width={W + 600} height={1400} fill={`url(#gr${id})`} />
    {Array.from({ length: 26 }, (_, i) => { const y = hz + 20 + random(`${id}g${i}`) * 420; return <ellipse key={i} cx={random(`${id}h${i}`) * W} cy={y} rx={8 + (y - hz) * 0.05} ry={3 + (y - hz) * 0.015} fill="#000" opacity={0.25} />; })}
  </g>
);
/** A row of far buildings / hills as a flat silhouette layer. */
const Skyline: React.FC<{ base: number; c: string; kind: 'swede' | 'china' | 'euro' | 'city' | 'hills' | 'desert' | 'ro'; seed: string; lit?: string }> = ({ base, c, kind, seed, lit = P.lamp }) => {
  if (kind === 'hills' || kind === 'desert') return <path d={`M -300 ${base} Q 100 ${base - 160} 400 ${base - 60} Q 700 ${base - 200} 1000 ${base - 80} Q 1200 ${base - 120} 1400 ${base} Z`} fill={c} />;
  const n = 9;
  return (
    <g>{Array.from({ length: n }, (_, i) => {
      const x = -120 + i * 150, w = 140, h = 180 + random(`${seed}h${i}`) * 220, y = base - h;
      return (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill={c} />
          {kind === 'swede' || kind === 'euro' ? <path d={`M ${x} ${y} L ${x + w / 2} ${y - 90} L ${x + w} ${y} Z`} fill={c} /> : null}
          {kind === 'china' ? <path d={`M ${x - 30} ${y + 10} Q ${x + w / 2} ${y - 40} ${x + w + 30} ${y + 10} L ${x + w + 40} ${y - 6} Q ${x + w / 2} ${y - 60} ${x - 40} ${y - 6} Z`} fill={c} /> : null}
          {kind === 'ro' && i === 4 ? <path d={`M ${x + 40} ${y} L ${x + 70} ${y - 160} L ${x + 100} ${y} Z`} fill={c} /> : null}
          {Array.from({ length: 4 }, (_, k) => random(`${seed}w${i}${k}`) < 0.45 ? <rect key={k} x={x + 22 + (k % 2) * 60} y={y + 30 + Math.floor(k / 2) * 70} width={34} height={44} fill={lit} opacity={0.75} /> : null)}
        </g>
      );
    })}</g>
  );
};

// ---------------------------------------------------------------- props
/** The Swedish copper plate money: a big square copper slab with five round stamps. */
const Plate: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-110} width={300} height={220} rx={10} fill={COPPER} stroke={INK} strokeWidth={7} />
    <rect x={-150} y={-110} width={300} height={36} rx={10} fill="#E09A5A" opacity={0.5} />
    {[[-110, -70], [110, -70], [-110, 70], [110, 70], [0, 0]].map(([cx, cy], i) => <g key={i}><circle cx={cx} cy={cy} r={i === 4 ? 46 : 30} fill="#A85A2A" stroke={INK} strokeWidth={4} /><text x={cx} y={cy + (i === 4 ? 14 : 9)} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={i === 4 ? 40 : 24} fill="#E8B07A">{i === 4 ? '10' : 'D'}</text></g>)}
  </g>
);
const Barrow: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, t, flip, children }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={60} rx={200} ry={20} fill="#000" opacity={0.45} filter="url(#gsB6)" />
    <g transform={`translate(-150 20) rotate(${t * 8})`}><circle r={44} fill={SIL} stroke="#6A5A4A" strokeWidth={6} /><path d="M -40 0 L 40 0 M 0 -40 L 0 40" stroke="#6A5A4A" strokeWidth={5} /></g>
    <path d="M -200 -120 L 120 -120 L 80 0 L -170 0 Z" fill="#4A3A30" stroke={INK} strokeWidth={6} />
    <g transform="translate(-40 -130)">{children}</g>
    <path d="M -150 20 L -110 0 M 80 0 L 120 50 M 100 -60 L 260 -30" stroke="#4A3A30" strokeWidth={14} strokeLinecap="round" />
  </g>
);
const Goat: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean; sad?: boolean }> = ({ x, y, s = 1, t, flip, sad }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={6} rx={110} ry={16} fill="#000" opacity={0.45} filter="url(#gsB6)" />
    {[-60, -30, 40, 70].map((k, i) => <rect key={k} x={k - 8} y={-90} width={16} height={92} rx={6} fill="#D8CCB4" stroke={INK} strokeWidth={4} transform={`rotate(${Math.sin(t * 0.2 + i) * 3} ${k} -90)`} />)}
    <ellipse cx={0} cy={-120} rx={110} ry={60} fill="#E8DDC4" stroke={INK} strokeWidth={6} />
    <path d="M -100 -130 q -30 -20 -20 -50" stroke={INK} strokeWidth={5} fill="#E8DDC4" />
    <g transform={`translate(100 -170) rotate(${sad ? 25 : Math.sin(t * 0.15) * 6})`}>
      <ellipse cx={30} cy={0} rx={50} ry={34} fill="#E8DDC4" stroke={INK} strokeWidth={6} />
      <path d="M 10 -30 Q -10 -90 -40 -100 M 30 -30 Q 20 -90 0 -110" stroke="#8A7A64" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M 60 26 L 54 60 L 70 30" fill="#E8DDC4" stroke={INK} strokeWidth={4} />
      <ellipse cx={40} cy={-8} rx={7} ry={sad ? 3 : 7} fill={INK} />
    </g>
  </g>
);
const Sack: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={90} ry={14} fill="#000" opacity={0.45} filter="url(#gsB6)" />
    <path d="M -80 0 Q -100 -120 -50 -170 L -30 -200 Q 0 -215 30 -200 L 50 -170 Q 100 -120 80 0 Z" fill="#C8A06A" stroke={INK} strokeWidth={6} />
    <path d="M -36 -190 Q 0 -170 36 -190" stroke="#6A4A2A" strokeWidth={8} fill="none" />
    {label ? <text y={-70} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={34} fill="#5A3A1A">{label}</text> : null}
  </g>
);
const Tablet: React.FC<{ x: number; y: number; s?: number; rot?: number; text?: string[] }> = ({ x, y, s = 1, rot = 0, text }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-230} y={-300} width={460} height={600} rx={60} fill="#B8895A" stroke={INK} strokeWidth={9} />
    <rect x={-230} y={-300} width={460} height={60} rx={30} fill="#D0A070" opacity={0.5} />
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 6 }, (_, c) => <path key={`${r}${c}`} d={`M ${-180 + c * 70} ${-230 + r * 74} l 20 0 l -10 22 z M ${-150 + c * 70} ${-224 + r * 74} l 14 10`} fill="#6A4A2A" stroke="#6A4A2A" strokeWidth={4} opacity={text ? 0.35 : 0.85} />))}
    {text ? text.map((l, i) => <text key={i} y={-60 + i * 70} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#2A1A0A">{l}</text>) : null}
  </g>
);
const Shell: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: boolean }> = ({ x, y, s = 1, rot = 0, glow }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow ? <ellipse rx={90} ry={70} fill={P.lamp} opacity={0.35} filter="url(#gsB12)" style={scr} /> : null}
    <ellipse rx={56} ry={40} fill="#EDE2C8" stroke={INK} strokeWidth={5} />
    <ellipse cx={-14} cy={-12} rx={26} ry={12} fill="#FFF8EA" opacity={0.8} />
    <path d="M -36 4 Q 0 -4 36 4" stroke="#6A5A44" strokeWidth={6} fill="none" />
    {[-24, -12, 0, 12, 24].map((k) => <line key={k} x1={k} y1={-2} x2={k} y2={10} stroke="#6A5A44" strokeWidth={3} />)}
  </g>
);
/** A coin: gold with a lion head (Lydia), a Dutch lion, a Chinese cash coin with a square hole, or "1 LEU". */
const Coin: React.FC<{ x: number; y: number; s?: number; rot?: number; kind?: 'lion' | 'dutch' | 'cash' | 'leu'; spin?: number }> = ({ x, y, s = 1, rot = 0, kind = 'lion', spin = 1 }) => {
  const c = kind === 'cash' ? '#6A6A60' : GOLD, d = kind === 'cash' ? '#3A3A34' : GOLD_D;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * spin} ${s})`}>
      <circle r={110} fill={d} stroke={INK} strokeWidth={7} /><circle r={94} fill={c} /><circle r={94} fill="none" stroke={d} strokeWidth={5} strokeDasharray="6 8" />
      <ellipse cx={-34} cy={-40} rx={40} ry={18} fill="#FFF" opacity={0.25} transform="rotate(-30)" />
      {kind === 'lion' ? <g><polygon points={Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 46 : 62; return `${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(' ')} fill={d} /><circle r={36} fill={c} stroke={d} strokeWidth={4} /><circle cx={-12} cy={-8} r={5} fill={d} /><circle cx={12} cy={-8} r={5} fill={d} /><path d="M -8 8 L 8 8 L 0 16 Z" fill={d} /><path d="M -14 24 Q 0 32 14 24" stroke={d} strokeWidth={4} fill="none" /><circle cx={-26} cy={-30} r={9} fill={d} /><circle cx={26} cy={-30} r={9} fill={d} /></g> : null}
      {kind === 'dutch' ? <g fill={d}><path d="M -20 60 L -10 0 L -40 -30 L -20 -60 L 10 -40 L 20 0 L 30 60 Z" /><path d="M -20 -60 Q -50 -80 -30 -90 M 10 -40 L 40 -70" stroke={d} strokeWidth={10} /></g> : null}
      {kind === 'cash' ? <g><rect x={-26} y={-26} width={52} height={52} fill="#14182B" stroke={d} strokeWidth={4} />{[[0, -60], [0, 60], [-60, 0], [60, 0]].map(([a, b], i) => <rect key={i} x={a - 10} y={b - 12} width={20} height={24} fill={d} />)}</g> : null}
      {kind === 'leu' ? <g><text y={10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill={d}>1</text><text y={56} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={32} fill={d}>LEU</text><text y={-44} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={24} fill={d}>1867</text></g> : null}
    </g>
  );
};
const CashString: React.FC<{ x: number; y: number; n?: number; s?: number; sway?: number }> = ({ x, y, n = 10, s = 0.32, sway = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway})`}>
    <line x1={0} y1={0} x2={0} y2={n * 38 * s * 2.3} stroke="#8A6A3A" strokeWidth={5} />
    {Array.from({ length: n }, (_, i) => <Coin key={i} x={0} y={30 + i * 38 * s * 2.3} s={s} kind="cash" />)}
  </g>
);
/** A paper banknote: Chinese (vertical, red seals), Swedish 1661 (cream, wax seals), or a modern one. */
const Note: React.FC<{ x: number; y: number; s?: number; rot?: number; kind?: 'china' | 'swede' | 'modern'; v?: string }> = ({ x, y, s = 1, rot = 0, kind = 'china', v = '100' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {kind === 'china' ? <g>
      <rect x={-120} y={-200} width={240} height={400} fill={PAPER} stroke={INK} strokeWidth={7} /><rect x={-104} y={-184} width={208} height={368} fill="none" stroke="#3A4A6A" strokeWidth={6} />
      {Array.from({ length: 4 }, (_, c) => Array.from({ length: 6 }, (_, r) => <rect key={`${c}${r}`} x={-80 + c * 44} y={-150 + r * 46} width={26} height={26} fill="#3A4A6A" opacity={0.7} />))}
      <rect x={-56} y={60} width={112} height={112} fill={RED} opacity={0.85} /><rect x={-40} y={76} width={80} height={80} fill="none" stroke={PAPER} strokeWidth={5} />
    </g> : kind === 'swede' ? <g>
      <rect x={-230} y={-150} width={460} height={300} fill={PAPER} stroke={INK} strokeWidth={7} />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-190} y={-110 + i * 40} width={300 - (i % 2) * 60} height={12} fill="#6A5A44" />)}
      {[-150, 0, 150].map((k) => <g key={k}><circle cx={k} cy={110} r={30} fill={RED} stroke={INK} strokeWidth={4} /><circle cx={k} cy={110} r={16} fill="#A82A1E" /></g>)}
      <text x={170} y={-80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#3A2A1A">{v}</text>
    </g> : <g>
      <rect x={-210} y={-100} width={420} height={200} rx={12} fill="#7A9A7A" stroke={INK} strokeWidth={7} /><ellipse cx={-80} cy={0} rx={50} ry={66} fill="#A8C0A0" />
      <text x={90} y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#2A4A2A">{v}</text>
    </g>}
  </g>
);
const Scale: React.FC<{ x: number; y: number; s?: number; tilt?: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, s = 1, tilt = 0, left, right }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-300} width={24} height={300} fill="#8A6A3A" stroke={INK} strokeWidth={5} /><rect x={-90} y={-10} width={180} height={24} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
    <g transform={`translate(0 -300) rotate(${tilt})`}>
      <rect x={-240} y={-8} width={480} height={16} fill="#8A6A3A" stroke={INK} strokeWidth={4} />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 230} 0) rotate(${-tilt})`}><path d="M 0 0 L -70 120 M 0 0 L 70 120" stroke="#6A5A44" strokeWidth={4} /><path d="M -90 120 Q 0 170 90 120 Z" fill="#B8895A" stroke={INK} strokeWidth={5} /><g transform="translate(0 110)">{d < 0 ? left : right}</g></g>)}
    </g>
  </g>
);
const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-190} y={-370} width={380} height={740} rx={50} fill="#14141C" stroke={INK} strokeWidth={8} />
    <rect x={-170} y={-340} width={340} height={680} rx={34} fill="#1E2A3A" />
    <circle cy={-310} r={10} fill="#2A2A34" />
    {children}
  </g>
);
const Panel: React.FC<{ x: number; y: number; t: number; label: string; c: string; w?: number; children: React.ReactNode }> = ({ x, y, t, label, c, w = 300, children }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6)}) rotate(${((x / 10) % 3) - 1.5})`}>
    <rect x={-w / 2} y={-170} width={w} height={340} rx={20} fill={c} stroke={INK} strokeWidth={8} />
    <g>{children}</g>
    <rect x={-w / 2 + 20} y={104} width={w - 40} height={50} rx={10} fill={INK} />
    <text y={142} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={36} fill={GOLD}>{label}</text>
  </g>
);
const Check: React.FC<{ t: number; x: number; y: number; s?: number }> = ({ t, x, y, s = 1 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 5) * s})`}><circle r={80} fill={JADE} stroke={INK} strokeWidth={8} /><path d="M -40 0 L -10 30 L 44 -34" stroke="#FFF" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Snow: React.FC<{ t: number; n?: number }> = ({ t, n = 50 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(random(`sn${i}`) * W + Math.sin(t * 0.05 + i) * 30)} cy={((random(`sm${i}`) * 1500 + t * (2 + random(`sv${i}`) * 2)) % 1500)} r={2 + random(`sr${i}`) * 4} fill="#FFF" opacity={0.6} />)}</g>
);

const MascotShot: React.FC<{ t: number; pose: MascotPose; line?: string; lineC?: string; name?: boolean; id: string; x?: number }> = ({ t, pose, line, lineC = '#FFD23F', name, id, x = 540 }) => (
  <g>
    <Stage t={t} id={id} />
    <Mascot pose={pose} t={t} x={x} />
    {name ? <NameCard t={t - 8} name="NEA VASILE" y={330} /> : null}
    {line ? <Punch t={t - 3} lines={[line]} y={210} size={92} color={lineC} /> : null}
  </g>
);

// ---------------------------------------------------------------- shots
export const B1: S = ({ t }) => (   // HOOK: a snowy Swedish street at night, a man straining behind a wheelbarrow with one giant copper coin
  <g>
    <Back id="b1" t={t} top="#0E1424" mid="#2A3045" ground="#3A4252" hz={1020} lx={820} ly={380} lc="#DDE6F0" moon stars far={<Skyline base={1020} c="#1A2030" kind="swede" seed="b1" />} />
    <Snow t={t} />
    <Barrow x={480} y={1130} s={1.15} t={t}><Plate x={0} y={-40} s={0.9} rot={-6} /></Barrow>
    <Sil x={830} feet={1160} s={1.05} kind="paris" pose="carry" face="scared" t={t} flip rim="#9FE3FF" />
    <Punch t={t + 6} lines={['O MONEDĂ', 'DE 20 KG']} y={270} size={112} color={GOLD} kicker="SUEDIA, ACUM 400 DE ANI" />
  </g>
);
export const B60: S = ({ t }) => (   // "Suedia": wide on a 1600s Swedish harbour town under snow, gables, lamps in windows
  <g>
    <Back id="b60" t={t} top="#121A2A" mid="#3A4A5A" ground="#C8D0D8" hz={980} lx={300} ly={520} lc="#E8EEF4" far={<g><Skyline base={980} c="#2A3446" kind="swede" seed="b60" /><path d="M 400 980 L 400 600 L 440 520 L 480 600 L 480 980 Z" fill="#2A3446" /></g>} />
    <Snow t={t} n={70} />
    <Txt x={540} y={380} s={110} c="#EAF2FF">SUEDIA</Txt>
  </g>
);
export const B2: S = ({ f, t }) => (   // "o singură monedă cântărea cam douăzeci de kilograme": the plate drops on a market scale, the needle swings to 20 KG
  <g>
    <Back id="b2" t={t} top="#1A1E2E" mid="#3E2F48" ground="#2A2230" hz={1080} lx={540} ly={420} rays />
    <g transform="translate(540 1080)">
      <rect x={-200} y={-40} width={400} height={40} fill="#4A3A30" stroke={INK} strokeWidth={6} /><rect x={-170} y={-300} width={340} height={260} rx={20} fill="#5A4A3E" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-170} r={110} fill={PAPER} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={Math.cos(Math.PI + i * Math.PI / 8) * 90} y1={-170 + Math.sin(Math.PI + i * Math.PI / 8) * 90} x2={Math.cos(Math.PI + i * Math.PI / 8) * 104} y2={-170 + Math.sin(Math.PI + i * Math.PI / 8) * 104} stroke={INK} strokeWidth={4} />)}
      <line x1={0} y1={-170} x2={Math.cos(Math.PI + lerp(0.1, 2.4, easeOut(clamp(since(f, 'cântărea') / 14)))) * 86} y2={-170 + Math.sin(Math.PI + lerp(0.1, 2.4, easeOut(clamp(since(f, 'cântărea') / 14)))) * 86} stroke={RED} strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(0 ${lerp(-700, -400, easeOut(clamp(since(f, 'monedă') / 8)))})`}><Plate x={0} y={0} s={1.05} /></g>
    </g>
    <Counter t={since(f, 'douăzeci')} from={0} to={20} dur={10} sub="KILOGRAME" y={420} color={COPPER} />
  </g>
);
export const B61: S = ({ t }) => (   // "mergeau cu ea la cumpărături": side view, the man pushing the barrow up a cobbled lane, steaming breath
  <g>
    <Back id="b61" t={t} top="#141A28" mid="#2A3045" ground="#4A4E58" hz={980} lx={200} ly={460} lc="#E8EEF4" far={<Skyline base={980} c="#202838" kind="swede" seed="b61" />} />
    <g transform="rotate(-6 540 1100)">
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={(i * 90 - t * 2) % 1300} cy={1150} rx={40} ry={14} fill="#2A2E38" />)}
      <Barrow x={lerp(380, 460, clamp(t / 30))} y={1110} s={0.9} t={t}><Plate x={0} y={-30} s={0.7} /></Barrow>
      <Sil x={lerp(650, 730, clamp(t / 30))} feet={1140} s={0.95} kind="paris" pose="carry" face="sad" t={t} flip rim="#9FE3FF" />
    </g>
    <Snow t={t} n={40} />
    <Txt x={540} y={380} s={86}>LA CUMPĂRĂTURI</Txt>
  </g>
);
export const B3: S = ({ t }) => (   // "la cumpărături!": the plate slams on a shop counter, the shopkeeper jumps
  <g>
    <Back id="b3" t={t} top="#2A1E1A" mid="#4A3428" ground="#2A1E18" hz={1000} lx={540} ly={420} lc={P.lamp} far={<g>{[0, 1, 2].map((r) => <rect key={r} x={60} y={480 + r * 150} width={960} height={14} fill="#3A2A20" />)}{Array.from({ length: 12 }, (_, i) => <rect key={i} x={90 + (i % 6) * 150} y={400 + Math.floor(i / 6) * 150} width={70} height={80} rx={10} fill={['#6A4A30', '#5A5A3A', '#7A3A2A'][i % 3]} />)}</g>} />
    <Sil x={720} feet={1000} s={1} kind="paris" pose="shock" face="shock" t={t} rim={P.lamp} shadow={false} />
    <rect x={-100} y={900} width={1300} height={60} fill="#5A3E2A" stroke={INK} strokeWidth={7} /><rect x={-100} y={960} width={1300} height={260} fill="#3A2A1E" />
    <g transform={`translate(380 ${lerp(500, 840, easeOut(clamp(t / 6)))})`}><Plate x={0} y={0} s={0.8} rot={-4} /></g>
    {t > 6 ? <path d="M 380 960 L 360 1040 L 400 1080 L 370 1160" stroke={INK} strokeWidth={6} fill="none" /> : null}
    <Burst t={t - 6} text="BUF!" x={360} y={360} size={90} color={COPPER} />
  </g>
);
export const B4: S = ({ t }) => <MascotShot t={t} pose="shock" id="m4" line="DA, FRATE!" />;
export const B5: S = ({ t }) => (   // "Portofelul era o roabă.": a wallet = a wheelbarrow, like a sign
  <g>
    <BG c={P.slate} />
    <circle cx={540} cy={760} r={520} fill={P.plum} opacity={0.6} filter="url(#gsB48)" />
    <g transform={`translate(260 760) scale(${popIn(t, 6)})`}><rect x={-120} y={-80} width={240} height={160} rx={20} fill="#6A4A30" stroke={INK} strokeWidth={8} /><path d="M -120 -20 L 120 -20" stroke="#4A3020" strokeWidth={6} /><circle cx={80} cy={10} r={14} fill={GOLD} /></g>
    <Txt x={540} y={790} s={140} c={GOLD}>=</Txt>
    <g transform={`translate(800 820) scale(${popIn(t - 6, 6) * 0.8})`}><Barrow x={0} y={0} t={0}><Plate x={0} y={-30} s={0.6} /></Barrow></g>
    <Punch t={t - 8} lines={['PORTOFELUL']} y={350} size={100} color={PAPER} />
  </g>
);
export const B6: S = ({ t }) => <MascotShot t={t} pose="smug" id="m6" name />;
export const B7: S = ({ t }) => (   // "Deci, cine a inventat banii?": coins, shells, notes and plates falling in the dark around the question
  <g>
    <BG c="#14182B" />
    <circle cx={540} cy={700} r={600} fill={P.plum} opacity={0.55} filter="url(#gsB48)" />
    {Array.from({ length: 14 }, (_, i) => { const x = random(`q${i}`) * W, y = -200 + ((random(`r${i}`) * 1600 + t * (10 + random(`v${i}`) * 6)) % 1700), k = i % 4; return k === 0 ? <Coin key={i} x={x} y={y} s={0.4} rot={t * 4 + i * 40} spin={Math.cos(t * 0.2 + i)} /> : k === 1 ? <Shell key={i} x={x} y={y} s={0.8} rot={t * 5 + i * 30} /> : k === 2 ? <Note key={i} x={x} y={y} s={0.35} rot={t * 3 + i * 50} kind="modern" /> : <Coin key={i} x={x} y={y} s={0.35} kind="cash" rot={t * 6} />; })}
    <Punch t={t - 2} lines={['CINE A INVENTAT', 'BANII?']} y={600} size={100} color={GOLD} />
  </g>
);
export const B8: S = ({ t }) => <MascotShot t={t} pose="detective" id="m8" line="HAI SĂ VEDEM" />;
export const B9: S = ({ t }) => (   // "La început n-aveai bani deloc.": a Neolithic man at dusk turning out an empty pouch
  <g>
    <Back id="b9" t={t} top="#2A2030" mid="#8A5A3A" ground="#3A2A1E" hz={1000} lx={300} ly={820} lc="#FFB060" rays far={<Skyline base={1000} c="#3A2A2A" kind="hills" seed="b9" />} />
    <Sil x={560} feet={1150} s={1.2} kind="neo" pose="shock" face="sad" t={t} rim="#FFB060" />
    <g transform="translate(700 620)"><path d="M -30 0 Q -40 60 0 70 Q 40 60 30 0 Z" fill="#6A4A30" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * 14} cy={90 + ((t * 2 + i * 12) % 40)} r={4} fill="#8A7A64" opacity={0.8} />)}</g>
    <Punch t={t - 4} lines={['0 BANI']} y={330} size={120} color={GOLD} />
  </g>
);
export const B10: S = ({ t }) => (   // "Dădeai o capră pe un sac de grâu.": two villagers swap a goat and a sack, arrows between them
  <g>
    <Back id="b10" t={t} top="#2A2A3A" mid="#A07A4A" ground="#4A3A22" hz={980} lx={540} ly={760} lc="#FFC870" far={<g><Skyline base={980} c="#4A3A30" kind="hills" seed="b10" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${i * 200} 1000 L ${i * 200 + 10} 940 L ${i * 200 + 20} 1000`} stroke="#8A6A3A" strokeWidth={6} />)}</g>} />
    <Sil x={200} feet={1160} s={1.05} kind="neo" pose="point" face="happy" t={t} rim="#FFC870" />
    <Goat x={380} y={1160} s={0.9} t={t} />
    <Sack x={720} y={1160} s={1} label="GRÂU" />
    <Sil x={900} feet={1160} s={1.05} kind="neo" pose="stand" face="neutral" t={t} flip rim="#FFC870" ph={2} />
    <g transform="translate(540 620)"><path d="M -160 -30 L 140 -30 L 120 -50 M 140 -30 L 120 -10" stroke={PAPER} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M 160 30 L -140 30 L -120 10 M -140 30 L -120 50" stroke={PAPER} strokeWidth={10} fill="none" strokeLinecap="round" /></g>
  </g>
);
export const B11: S = ({ t }) => (   // "Troc.": two villagers shake on it, goat and sack at their feet
  <g>
    <Back id="b11" t={t} top="#2A2030" mid="#9A6A44" ground="#3A2A1E" hz={1000} lx={540} ly={640} lc="#FFB060" rays />
    <Sil x={lerp(300, 380, easeOut(clamp(t / 8)))} feet={1200} s={1.3} kind="neo" pose="point" face="happy" t={t} rim="#FFB060" />
    <Sil x={lerp(780, 700, easeOut(clamp(t / 8)))} feet={1200} s={1.3} kind="neo" pose="point" face="happy" t={t} flip rim="#FFB060" ph={2} />
    <Goat x={160} y={1200} s={0.6} t={t} /><Sack x={930} y={1200} s={0.7} />
    <Burst t={t - 6} text="TROC!" x={540} y={360} size={110} color="#B8894E" />
  </g>
);
export const B12: S = ({ t }) => (   // "dacă tu voiai grâu și ăla nu voia capra ta": he shakes his head, a crossed-out goat in a bubble
  <g>
    <Back id="b12" t={t} top="#2A2A3A" mid="#7A5A44" ground="#3A2E22" hz={1000} lx={860} ly={700} lc="#FFC870" />
    <Sil x={300} feet={1170} s={1.2} kind="neo" pose="point" face="happy" t={t} rim="#FFC870" />
    <Goat x={520} y={1170} s={0.8} t={t} />
    <Sil x={840} feet={1170} s={1.2} kind="neo" pose="arms" face="angry" t={t} flip rim="#FFC870" ph={3} />
    <g transform={`translate(${760 + Math.sin(t * 0.8) * 8} 470) scale(${popIn(t - 6, 6)})`}><ellipse rx={190} ry={120} fill={PAPER} stroke={INK} strokeWidth={7} /><path d="M -40 110 L -80 170 L 10 115" fill={PAPER} stroke={INK} strokeWidth={7} /><g transform="scale(0.45) translate(-20 60)"><Goat x={0} y={0} t={0} /></g><path d="M -110 -80 L 110 80 M 110 -80 L -110 80" stroke={RED} strokeWidth={18} strokeLinecap="round" /></g>
  </g>
);
export const B13: S = ({ t }) => (   // "rămâneai cu capra.": alone in the rain at dusk, man and goat, both sad
  <g>
    <Back id="b13" t={t} top="#1A1E2A" mid="#3A3E4E" ground="#22242E" hz={1000} lx={540} ly={600} lc="#9FB0C8" />
    {Array.from({ length: 70 }, (_, i) => <line key={i} x1={random(`ra${i}`) * W} y1={((random(`rb${i}`) * 1600 + t * 40) % 1600)} x2={random(`ra${i}`) * W - 10} y2={((random(`rb${i}`) * 1600 + t * 40) % 1600) + 40} stroke="#9FB0C8" strokeWidth={3} opacity={0.5} />)}
    <Sil x={420} feet={1150} s={1.15} kind="neo" pose="stand" face="sad" t={t} rim="#9FB0C8" />
    <Goat x={680} y={1150} s={0.85} t={t} sad />
    <Txt x={540} y={380} s={92} c="#C8D4E8">RĂMÂI CU CAPRA</Txt>
  </g>
);
export const B14: S = ({ t }) => (   // "Mesopotamia": a ziggurat at sunset, palms and a river
  <g>
    <Back id="b14" t={t} top="#2A2030" mid="#B8794A" ground="#5A3E22" hz={1000} lx={780} ly={820} lc="#FFB060" rays far={<g>
      <g transform="translate(470 1000)" fill="#3A2820">{[0, 1, 2, 3].map((i) => <rect key={i} x={-300 + i * 70} y={-90 - i * 90} width={600 - i * 140} height={92} />)}<rect x={-30} y={-360} width={60} height={360} fill="#2A1C16" /></g>
      {[120, 960, 860].map((x, i) => <g key={x}><path d={`M ${x} 1000 Q ${x + 10} 880 ${x - 6} 780`} stroke="#2A1C16" strokeWidth={14} fill="none" />{[-60, -20, 20, 60].map((a) => <path key={a} d={`M ${x - 6} 780 q ${a} -30 ${a * 2} 10`} stroke="#2A1C16" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>)}</g>} />
    <path d="M -100 1100 Q 540 1060 1200 1120 L 1200 1160 Q 540 1110 -100 1150 Z" fill="#6A8AA0" opacity={0.6} />
    <Txt x={540} y={380} s={92} c={PAPER}>MESOPOTAMIA</Txt>
    <Txt x={540} y={470} s={54} c="#FFB060">ACUM 5.000 DE ANI</Txt>
  </g>
);
export const B15: S = ({ t }) => (   // "oamenii scriau datoriile pe tăblițe de lut": a scribe by lamplight pressing a reed into clay
  <g>
    <Back id="b15" t={t} top="#1A1416" mid="#3A2A22" ground="#2A1E16" hz={1060} lx={760} ly={700} lc={P.lamp} />
    <g transform="translate(760 1000)"><circle cy={-60} r={240} fill={P.lamp} opacity={0.3} filter="url(#gsB24)" style={scr} /><path d="M -40 0 Q 0 -40 40 0 Z" fill="#8A5A3A" stroke={INK} strokeWidth={4} /><path d={`M 30 -10 Q 40 ${-50 - Math.sin(t * 0.9) * 8} 50 -12 Z`} fill="#FFC23A" /></g>
    <rect x={160} y={1040} width={760} height={40} fill="#4A3424" stroke={INK} strokeWidth={6} />
    <Tablet x={560} y={960} s={0.3} rot={-70} />
    <Sil x={330} feet={1180} s={1.15} kind="greek" pose="dig" face="neutral" t={t * 0.4} rim={P.lamp} />
    <Txt x={540} y={380} s={86} c={PAPER}>TĂBLIȚE DE LUT</Txt>
  </g>
);
export const B16: S = ({ t }) => (   // "Îmi datorezi trei saci de orz.": the tablet close, the debt "translated"
  <g>
    <BG c="#1E1612" />
    <circle cx={540} cy={760} r={500} fill={P.lamp} opacity={0.25} filter="url(#gsB48)" />
    <g transform={`translate(540 760) scale(${popIn(t, 6)}) translate(-540 -760)`}><Tablet x={540} y={760} s={1.05} rot={-3} text={['ÎMI DATOREZI', '3 SACI', 'DE ORZ']} /></g>
  </g>
);
export const B17: S = ({ t }) => (   // "Semnat.": a cylinder seal rolled across wet clay, then SEMNAT stamped
  <g>
    <BG c="#2A1E16" />
    <rect x={40} y={620} width={1000} height={340} rx={40} fill="#B8895A" stroke={INK} strokeWidth={8} />
    <rect x={40} y={620} width={lerp(0, 1000, clamp(t / 20))} height={340} rx={40} fill="#A87A4A" />
    {Array.from({ length: Math.floor(clamp(t / 20) * 10) }, (_, i) => <g key={i} transform={`translate(${100 + i * 92} 790)`}><path d="M -20 -60 L 0 -90 L 20 -60 M -30 0 L 30 0 M 0 -50 L 0 60" stroke="#6A4A2A" strokeWidth={8} /></g>)}
    <g transform={`translate(${lerp(80, 1000, clamp(t / 20))} 790)`}><rect x={-60} y={-190} width={120} height={380} rx={50} fill="#4A5A6A" stroke={INK} strokeWidth={7} /><path d="M -60 -100 L 60 -100 M -60 0 L 60 0 M -60 100 L 60 100" stroke="#2A3440" strokeWidth={6} /></g>
    <Stamp t={t - 12} x={540} y={400} text="SEMNAT" size={110} />
  </g>
);
export const B18: S = ({ t }) => (   // "Iar prin Africa și China se plătea cu scoici.": a market under a baobab at golden hour, piles of shells
  <g>
    <Back id="b18" t={t} top="#2A2030" mid="#C88A4A" ground="#6A4424" hz={980} lx={300} ly={760} lc="#FFC060" rays far={<g transform="translate(760 980)" fill="#2A1C16"><path d="M -60 0 L -50 -300 Q -150 -340 -220 -300 Q -160 -360 -60 -360 L -60 -420 Q -10 -460 40 -420 L 40 -360 Q 160 -380 220 -310 Q 120 -340 50 -300 L 60 0 Z" /></g>} />
    {[[260, 1130], [500, 1150], [760, 1130]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={120} ry={30} fill="#3A2A1E" />{Array.from({ length: 9 }, (_, k) => <Shell key={k} x={x + (k % 3 - 1) * 50 + (Math.floor(k / 3) % 2) * 20} y={y - 10 - Math.floor(k / 3) * 26} s={0.42} rot={k * 37} />)}</g>)}
    <Sil x={120} feet={1180} s={1} kind="mourner" pose="point" face="happy" t={t} rim="#FFC060" />
    <Sil x={940} feet={1180} s={1} kind="greek" pose="stand" face="neutral" t={t} flip rim="#FFC060" ph={2} />
    <Txt x={540} y={380} s={88} c={PAPER}>AFRICA ȘI CHINA</Txt>
  </g>
);
export const B19: S = ({ t }) => (   // "Da, cu scoici de mare, mici și lucioase.": macro on a glossy cowrie in a hand, a sparkle
  <g>
    <BG c="#14182B" />
    <circle cx={540} cy={760} r={520} fill="#3A4A6A" opacity={0.6} filter="url(#gsB48)" />
    <path d="M -100 1300 Q 300 900 560 940 Q 760 960 820 860 Q 860 800 900 860 Q 920 940 820 1040 Q 700 1160 600 1200 L 300 1500 Z" fill={SIL} />
    <path d="M 300 1060 Q 560 900 820 860" stroke="#9FB0D0" strokeWidth={5} fill="none" opacity={0.8} />
    <Shell x={600} y={820} s={2.6} rot={-14} glow />
    <path d={`M 680 680 l 10 -40 l 10 40 l 40 10 l -40 10 l -10 40 l -10 -40 l -40 -10 Z`} fill="#FFF" opacity={0.5 + 0.5 * Math.sin(t * 0.4)} />
    <Burst t={t - 4} text="SCOICI?!" x={540} y={360} size={96} color="#5A7A9A" />
  </g>
);
export const B20: S = ({ t }) => (   // "Pe la 600 înainte de Hristos": the date carved on a stone with a laurel
  <g>
    <BG c="#2A2430" />
    <Rays x={540} y={760} t={t} o={0.14} n={10} spread={180} dir={90} color={GOLD} />
    <g transform={`translate(540 760) scale(${popIn(t, 7)})`}><rect x={-360} y={-200} width={720} height={400} rx={16} fill="#8A8278" stroke={INK} strokeWidth={9} /><rect x={-330} y={-170} width={660} height={340} rx={10} fill="#9A928A" />
      <text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={180} fill="#3A342E">600</text>
      <text y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#3A342E">Î.HR.</text></g>
  </g>
);
export const B21: S = ({ t }) => (   // "în Lidia, în Turcia de azi": a hilltop citadel with columns over a river at dusk
  <g>
    <Back id="b21" t={t} top="#1E1E30" mid="#9A6A4A" ground="#3A3024" hz={1000} lx={300} ly={700} lc="#FFC070" far={<g><path d="M 300 1000 Q 560 640 900 1000 Z" fill="#3A2C2A" />{[480, 560, 640, 720].map((x) => <rect key={x} x={x - 14} y={640} width={28} height={140} fill="#5A4A40" />)}<path d="M 440 640 L 600 580 L 760 640 Z" fill="#5A4A40" /></g>} />
    <path d="M -100 1080 Q 400 1040 1200 1100 L 1200 1130 Q 400 1080 -100 1110 Z" fill={GOLD} opacity={0.4} />
    <Txt x={540} y={380} s={110} c={GOLD}>LIDIA</Txt>
    <Txt x={540} y={470} s={54}>(TURCIA DE AZI)</Txt>
  </g>
);
export const B22: S = ({ t }) => (   // "apar primele monede": a hammer strikes a blank on an anvil, sparks fly
  <g>
    <Back id="b22" t={t} top="#1A1010" mid="#3A2016" ground="#1E1410" hz={1060} lx={540} ly={820} lc="#FF9A40" />
    <rect x={340} y={900} width={400} height={120} fill="#3A3A40" stroke={INK} strokeWidth={7} /><path d="M 380 1020 L 420 1120 L 660 1120 L 700 1020 Z" fill="#2A2A30" stroke={INK} strokeWidth={7} />
    <Coin x={540} y={880} s={0.5} kind="lion" spin={1} rot={0} />
    <g transform={`translate(600 ${lerp(500, 760, clamp((t % 18) / 6))}) rotate(-20)`}><rect x={-80} y={-50} width={160} height={100} rx={10} fill="#4A4A54" stroke={INK} strokeWidth={6} /><rect x={-12} y={-360} width={24} height={320} fill="#6A4A2A" stroke={INK} strokeWidth={5} /></g>
    {(t % 18) > 6 && (t % 18) < 14 ? Array.from({ length: 14 }, (_, i) => { const a = -Math.PI * random(`sp${i}`), r = ((t % 18) - 6) * 30 * (0.5 + random(`sq${i}`)); return <circle key={i} cx={540 + Math.cos(a) * r} cy={860 + Math.sin(a) * r} r={5} fill="#FFC23A" />; }) : null}
    <Sil x={880} feet={1180} s={1} kind="greek" pose="dig" face="angry" t={t} flip rim="#FF9A40" shadow={false} />
    <Txt x={540} y={380} s={76} c={GOLD}>PRIMELE MONEDE</Txt>
  </g>
);
export const B23: S = ({ t }) => (   // "cu un cap de leu": the gold coin huge, spinning in to show the lion
  <g>
    <BG c="#14182B" />
    <circle cx={540} cy={700} r={520} fill={GOLD} opacity={0.2} filter="url(#gsB48)" />
    <Coin x={540} y={640} s={2.7} kind="lion" spin={Math.cos(clamp(1 - t / 14) * Math.PI * 2)} />
    <Txt x={540} y={1000} s={86} c={GOLD}>CAP DE LEU</Txt>
  </g>
);
export const B24: S = ({ t }) => (   // "nu mai cântăreai nimic": the merchant's scale gets crossed out
  <g>
    <Back id="b24" t={t} top="#2A2030" mid="#6A4A3A" ground="#2A2018" hz={1040} lx={540} ly={520} lc={P.lamp} />
    <Scale x={540} y={1060} s={1.2} tilt={Math.sin(t * 0.3) * 8} left={<Coin x={0} y={-30} s={0.3} />} right={<Sack x={0} y={10} s={0.35} />} />
    <BigX t={t - 8} y={760} s={0.9} />
    <Txt x={540} y={340} s={80} c={PAPER}>NU MAI CÂNTĂREȘTI</Txt>
  </g>
);
export const B25: S = ({ t }) => (   // "Vedeai leul și știai cât valorează.": customer shows the coin, merchant nods, a green check
  <g>
    <Back id="b25" t={t} top="#2A2030" mid="#8A6040" ground="#3A2A1E" hz={1000} lx={540} ly={600} lc="#FFC070" far={<g><rect x={-100} y={700} width={1300} height={40} fill="#5A3A26" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${i * 170 - 40} 740 L ${i * 170 + 40} 740 L ${i * 170} 820 Z`} fill={i % 2 ? '#6A3A2A' : '#4A4A3A'} />)}</g>} />
    <Sil x={280} feet={1170} s={1.15} kind="greek" pose="point" face="happy" t={t} rim="#FFC070" />
    <Coin x={430} y={760} s={0.42} />
    <Sil x={820} feet={1170} s={1.15} kind="greek" pose="stand" face="happy" t={t} flip rim="#FFC070" ph={2} />
    <Check t={t - 10} x={820} y={480} />
  </g>
);
export const B26: S = ({ t }) => <MascotShot t={t} pose="think" id="m26" line="PROBLEMA?" />;
export const B27: S = ({ t }) => (   // "Metalul e greu.": a man buckling under a sack of coins
  <g>
    <Back id="b27" t={t} top="#2A2030" mid="#5A4A44" ground="#2A2420" hz={1040} lx={800} ly={500} lc={P.lamp} />
    <Sil x={520} feet={1170} s={1.2} kind="greek" pose="carry" face="scared" t={t} rim={P.lamp} />
    <g transform={`translate(520 ${560 + Math.sin(t * 0.6) * 8})`}><Sack x={0} y={0} s={1.3} /><Coin x={-40} y={-200} s={0.25} /><Coin x={30} y={-210} s={0.22} /></g>
    <Txt x={540} y={320} s={110} c={PAPER}>GREU!</Txt>
  </g>
);
export const B28: S = ({ t }) => (   // "În China": curved roofs, red lanterns, a pagoda at dusk
  <g>
    <Back id="b28" t={t} top="#1A1828" mid="#6A3A3A" ground="#2A1C1C" hz={1000} lx={540} ly={640} lc="#FFB070" far={<g><Skyline base={1000} c="#2A1C22" kind="china" seed="b28" lit="#E8704A" />{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(860 ${560 + i * 100})`} d={`M ${-120 + i * 10} 30 Q 0 -10 ${120 - i * 10} 30 L ${100 - i * 10} 0 Q 0 -30 ${-100 + i * 10} 0 Z`} fill="#2A1C22" />)}</g>} />
    {[200, 440, 680].map((x, i) => <g key={x} transform={`translate(${x} ${820 + Math.sin(t * 0.2 + i) * 6})`}><line x1={0} y1={-80} x2={0} y2={-30} stroke={SIL} strokeWidth={4} /><ellipse rx={34} ry={44} fill="#C8402E" /><ellipse rx={60} ry={70} fill="#FF7A4A" opacity={0.3} filter="url(#gsB12)" style={scr} /></g>)}
    <Txt x={540} y={380} s={120} c="#E8704A">CHINA</Txt>
  </g>
);
export const B29: S = ({ t }) => (   // "oamenii cărau mii de monede": a porter with a shoulder pole, strings of coins swinging from both ends
  <g>
    <Back id="b29" t={t} top="#1E1E2A" mid="#7A5A44" ground="#3A2E24" hz={1000} lx={300} ly={620} lc="#FFC070" far={<Skyline base={1000} c="#3A2A2A" kind="china" seed="b29" />} />
    <path d="M 160 640 Q 540 600 920 640" stroke="#6A4A2A" strokeWidth={18} strokeLinecap="round" fill="none" />
    {[200, 260, 820, 880].map((x, i) => <CashString key={x} x={x} y={636} n={9} s={0.28} sway={Math.sin(t * 0.3 + i) * 4} />)}
    <Sil x={540} feet={1170} s={1.15} kind="digger" pose="carry" face="scared" t={t} rim="#FFC070" />
    <Txt x={540} y={380} s={88} c={PAPER}>MII DE MONEDE</Txt>
  </g>
);
export const B62: S = ({ t }) => (   // "de fier înșirate pe sfoară": close on the strings, iron coins clinking, a counter
  <g>
    <BG c="#1E1A1A" />
    <circle cx={540} cy={700} r={520} fill="#6A5A4A" opacity={0.4} filter="url(#gsB48)" />
    {[180, 360, 540, 720, 900].map((x, i) => <CashString key={x} x={x} y={300} n={8} s={0.5} sway={Math.sin(t * 0.25 + i) * 3} />)}
    <rect x={-100} y={1090} width={1300} height={40} fill="#3A2A20" />
    <Txt x={540} y={1060} s={84} c={PAPER}>PE SFOARĂ</Txt>
  </g>
);
export const B30: S = ({ t }) => (   // "chinezii fac ceva genial": a printing workshop, woodblock pressed, sheets hanging to dry
  <g>
    <Back id="b30" t={t} top="#1E1814" mid="#3A2A22" ground="#2A1E16" hz={1080} lx={540} ly={600} lc={P.lamp} far={<g><line x1={-100} y1={420} x2={1200} y2={440} stroke="#6A4A2A" strokeWidth={5} />{Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${60 + i * 160} ${430 + i * 3}) rotate(${Math.sin(t * 0.1 + i) * 3})`}><rect x={-50} y={0} width={100} height={150} fill={PAPER} stroke={INK} strokeWidth={4} /><rect x={-20} y={90} width={40} height={40} fill={RED} opacity={0.8} /></g>)}</g>} />
    <rect x={240} y={940} width={600} height={60} fill="#5A3E2A" stroke={INK} strokeWidth={7} />
    <rect x={400} y={880} width={280} height={60} fill={PAPER} stroke={INK} strokeWidth={5} />
    <g transform={`translate(540 ${lerp(700, 860, clamp((t % 30) / 8))})`}><rect x={-120} y={-30} width={240} height={50} fill="#6A4A2A" stroke={INK} strokeWidth={6} /><rect x={-20} y={-120} width={40} height={90} fill="#6A4A2A" stroke={INK} strokeWidth={5} /></g>
    <Sil x={880} feet={1180} s={1} kind="greek" pose="point" face="happy" t={t} flip rim={P.lamp} />
    <Txt x={540} y={300} s={96} c={GOLD}>GENIAL!</Txt>
  </g>
);
export const B31: S = ({ t }) => (   // "bani de hârtie": the first paper note pops out of the light
  <g>
    <BG c="#14182B" />
    <Rays x={540} y={760} t={t} o={0.25} n={12} spread={360} dir={90} color="#FFE2B0" />
    <g transform={`translate(540 780) scale(${popIn(t, 7) * 1.5}) rotate(${-4 + Math.sin(t * 0.2) * 2})`}><Note x={0} y={0} kind="china" /></g>
    <Punch t={t - 4} lines={['BANI DE HÂRTIE']} y={300} size={96} color={PAPER} />
  </g>
);
export const B32: S = ({ t }) => (   // "Când a ajuns Marco Polo acolo": a caravan of camels on a dune at sunset, a Venetian silhouette leading
  <g>
    <Back id="b32" t={t} top="#2A1E30" mid="#C8844A" ground="#8A5A2E" hz={980} lx={540} ly={860} lc="#FFB060" rays far={<Skyline base={980} c="#6A3E2A" kind="desert" seed="b32" />} />
    <path d="M -100 1060 Q 400 960 1200 1080 L 1200 1700 L -100 1700 Z" fill="#6A4424" />
    {[720, 900].map((x, i) => <g key={x} transform={`translate(${x + t * 0.8} 1080) scale(${0.9 - i * 0.15})`} fill={SIL}><ellipse cx={0} cy={-170} rx={110} ry={60} /><circle cx={-20} cy={-230} r={40} /><path d="M 90 -180 Q 140 -260 160 -300 L 190 -290 L 170 -250 Q 140 -190 110 -150 Z" />{[-70, -40, 40, 70].map((k, j) => <rect key={k} x={k - 9} y={-130} width={18} height={130} transform={`rotate(${Math.sin(t * 0.3 + j * 1.6) * 8} ${k} -130)`} />)}</g>)}
    <Sil x={lerp(380, 420, clamp(t / 40))} feet={1090} s={1} kind="paris" pose="walk" face="happy" t={t} rim="#FFB060" />
    <Txt x={540} y={360} s={96} c={PAPER}>MARCO POLO</Txt>
  </g>
);
export const B33: S = ({ t }) => (   // "nu-i venea să creadă": Marco Polo's face close, eyes popping, a paper note in his hand
  <g>
    <BG c="#2A1E22" />
    <circle cx={540} cy={760} r={500} fill="#C8844A" opacity={0.35} filter="url(#gsB48)" />
    <Sil x={520} feet={1700} s={2.4} kind="paris" pose="shock" face="shock" t={t} rim="#FFB060" shadow={false} />
    <Burst t={t - 3} text="?!" x={860} y={380} size={110} color="#B8894E" />
  </g>
);
export const B34: S = ({ t }) => (   // "negustorii dădeau aur pe hârtii ștampilate de împărat": at a counter, gold bars go one way, notes the other
  <g>
    <Back id="b34" t={t} top="#1E1814" mid="#4A3024" ground="#2A1C14" hz={1000} lx={540} ly={500} lc={P.lamp} far={<g>{[0, 1, 2].map((i) => <rect key={i} x={-100} y={460 + i * 160} width={1300} height={12} fill="#3A2A1E" />)}</g>} />
    <rect x={-100} y={920} width={1300} height={60} fill="#5A3A26" stroke={INK} strokeWidth={7} />
    <Sil x={200} feet={1000} s={1} kind="greek" pose="point" face="happy" t={t} rim={P.lamp} shadow={false} />
    <Sil x={880} feet={1000} s={1} kind="paris" pose="point" face="happy" t={t} flip rim={P.lamp} shadow={false} ph={2} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${lerp(360, 700, clamp((t - i * 10) / 24))} ${880 - i * 30})`}><path d="M -50 0 L 50 0 L 36 -40 L -36 -40 Z" fill={GOLD} stroke={INK} strokeWidth={5} /></g>)}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${lerp(720, 380, clamp((t - i * 10 - 6) / 24))} ${780 - i * 40}) scale(0.32) rotate(${i * 10 - 10})`}><Note x={0} y={0} kind="china" /></g>)}
    <Txt x={540} y={360} s={84} c={GOLD}>AUR PE HÂRTIE</Txt>
  </g>
);
export const B35: S = ({ t }) => (   // "Și împăratul a descoperit un truc": the emperor on his throne, a sly grin
  <g>
    <Back id="b35" t={t} top="#1A1020" mid="#4A2028" ground="#2A1418" hz={1060} lx={540} ly={560} lc="#FFB070" far={<g>{[160, 920].map((x) => <rect key={x} x={x - 40} y={300} width={80} height={760} fill="#3A1A20" />)}<path d="M 340 1060 L 340 560 Q 540 400 740 560 L 740 1060 Z" fill="#5A2A2A" /></g>} />
    <rect x={380} y={860} width={320} height={200} fill="#6A3A24" stroke={INK} strokeWidth={7} />
    <Sil x={540} feet={1060} s={1.2} kind="greek" pose="arms" face="happy" t={t} rim="#FFB070" shadow={false} />
    <path d="M 480 538 L 500 500 L 520 530 L 540 490 L 560 530 L 580 500 L 600 538 Z" fill={GOLD} stroke={INK} strokeWidth={5} />
    <Txt x={540} y={340} s={92} c={GOLD}>ÎMPĂRATUL</Txt>
  </g>
);
export const B36: S = ({ t }) => (   // "tipărești": notes pour out of a press like a waterfall
  <g>
    <BG c="#1E1612" />
    <circle cx={540} cy={600} r={420} fill={P.lamp} opacity={0.3} filter="url(#gsB48)" />
    <g transform="translate(540 560)"><rect x={-220} y={-160} width={440} height={240} rx={14} fill="#4A3A30" stroke={INK} strokeWidth={8} /><rect x={-20} y={-320} width={40} height={160} fill="#6A4A2A" stroke={INK} strokeWidth={6} /><rect x={-160} y={-340} width={320} height={34} fill="#6A4A2A" stroke={INK} strokeWidth={6} transform={`rotate(${t * 6})`} /></g>
    {Array.from({ length: 22 }, (_, i) => { const k = ((t * 1.5 + i * 7) % 60) / 60; return <g key={i} transform={`translate(${540 + (random(`pn${i}`) - 0.5) * 900 * k} ${640 + k * 700}) rotate(${random(`pr${i}`) * 360 + t * 6}) scale(0.25)`}><Note x={0} y={0} kind="china" /></g>; })}
    <Burst t={t - 2} text="TIPĂREȘTI!" x={540} y={300} size={88} color={RED} />
  </g>
);
export const B37: S = ({ t }) => (   // "Până când hârtia nu mai valorează nimic.": a wheelbarrow of notes traded for one bread roll
  <g>
    <Back id="b37" t={t} top="#1E1E2A" mid="#4A4048" ground="#2A2426" hz={1020} lx={540} ly={560} lc="#C8B8A0" />
    <Barrow x={340} y={1120} s={1} t={0}>{Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${(i % 5 - 2) * 50} ${-Math.floor(i / 5) * 40}) rotate(${i * 23}) scale(0.24)`}><Note x={0} y={0} kind="china" /></g>)}</Barrow>
    <g transform="translate(820 980)"><ellipse cx={0} cy={0} rx={70} ry={44} fill="#B8834A" stroke={INK} strokeWidth={6} /><path d="M -40 -10 Q 0 -30 40 -10" stroke="#8A5A2A" strokeWidth={5} fill="none" /></g>
    <Txt x={820} y={880} s={60} c={PAPER}>= 1 PÂINE</Txt>
    <Txt x={540} y={360} s={92} c="#C8B8A0">NU MAI VALOREAZĂ</Txt>
  </g>
);
export const B38: S = ({ f, t }) => (   // "Asta e inflația.": a price chart shooting up off the top
  <g>
    <BG c="#14182B" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={120} y1={500 + i * 80} x2={980} y2={500 + i * 80} stroke="#FFF" strokeOpacity={0.08} strokeWidth={3} />)}
    <path d="M 120 1080 L 980 1080 M 120 1080 L 120 460" stroke={PAPER} strokeWidth={6} />
    <path d={`M 120 1060 ${Array.from({ length: 20 }, (_, i) => { const x = 120 + i * 45, k = clamp(t / 18), y = 1060 - Math.pow(i / 19, 3) * 640 * k - Math.sin(i) * 10; return `L ${x} ${y}`; }).join(' ')}`} stroke={RED} strokeWidth={12} fill="none" strokeLinejoin="round" />
    <Txt x={200} y={440} s={44} c={PAPER} a="start">PREȚURI</Txt>
    <Burst t={t - 6} text="INFLAȚIA" x={540} y={300} size={96} color={RED} />
  </g>
);
export const B39: S = ({ t }) => (   // "Europa? Mult mai târziu.": a 1600s European square, gabled houses, a clock tower, slow
  <g>
    <Back id="b39" t={t} top="#1A1E2A" mid="#5A5A64" ground="#3A3A40" hz={1000} lx={800} ly={560} lc="#E8DDC4" far={<g><Skyline base={1000} c="#2A2E3A" kind="euro" seed="b39" /><rect x={480} y={520} width={120} height={480} fill="#2A2E3A" /><circle cx={540} cy={600} r={40} fill={PAPER} opacity={0.8} /></g>} />
    <Sil x={300} feet={1160} s={0.9} kind="paris" pose="walk" face="neutral" t={t} rim="#E8DDC4" />
    <Txt x={540} y={360} s={92} c={PAPER}>EUROPA?</Txt>
    <Txt x={540} y={450} s={56} c="#9FB0C8">MULT MAI TÂRZIU</Txt>
  </g>
);
export const B40: S = ({ t }) => (   // "primele bancnote": a Swedish 1661 note with wax seals
  <g>
    <BG c="#1E1A16" />
    <circle cx={540} cy={760} r={480} fill={P.lamp} opacity={0.3} filter="url(#gsB48)" />
    <g transform={`translate(540 760) scale(${popIn(t, 6) * 1.6}) rotate(-3)`}><Note x={0} y={0} kind="swede" v="100" /></g>
    <Txt x={540} y={360} s={86} c={PAPER}>PRIMELE BANCNOTE</Txt>
  </g>
);
export const B41: S = ({ t }) => (
  <g><BG c="#1E2230" /><Rays x={540} y={300} t={t} o={0.14} n={8} spread={120} dir={90} color="#C8D4E8" /><Calendar t={t} day="16" month="IULIE" year="1661" x={540} y={700} /></g>
);
export const B42: S = ({ t }) => <MascotShot t={t} pose="confused" id="m42" line="ȘTII DE CE?" />;
export const B43: S = ({ t }) => (   // "plăci de cupru de douăzeci de kilograme": a stack of copper plates crushing a cart's axle
  <g>
    <Back id="b43" t={t} top="#1A1E2A" mid="#4A3A3A" ground="#2A2224" hz={1040} lx={540} ly={520} lc={COPPER} />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(0 ${-Math.max(0, 600 - t * 40 - i * 90 + i * 90) * 0})`}><Plate x={540 + (i % 2) * 20 - 10} y={1060 - i * 70 - Math.max(0, 500 - (t - i * 3) * 60)} s={0.9} rot={(i % 3 - 1) * 4} /></g>)}
    <Counter t={t - 20} from={0} to={20} dur={8} sub="KG FIECARE" y={470} color={COPPER} />
  </g>
);
export const B44: S = ({ t }) => (   // "Nimeni nu mai voia să care roaba după el!": a man drops his barrow on a hill and walks off
  <g>
    <Back id="b44" t={t} top="#1E2232" mid="#5A6070" ground="#C8D0D8" hz={960} lx={260} ly={520} lc="#E8EEF4" far={<Skyline base={960} c="#3A4252" kind="swede" seed="b44" />} />
    <Snow t={t} n={40} />
    <g transform="rotate(-10 540 1100)"><Barrow x={360} y={1110} s={0.9} t={0}><Plate x={0} y={-30} s={0.7} /></Barrow></g>
    <Sil x={lerp(720, 860, clamp(t / 50))} feet={1150} s={1} kind="paris" pose="walk" face="angry" t={t} rim="#9FE3FF" />
    <Punch t={t - 4} lines={['NU MAI CAR!']} y={330} size={104} color={COPPER} />
  </g>
);
export const B45: S = ({ t }) => (   // "Iar la noi": 1867 Bucharest street, a church, a horse cab, gas lamps
  <g>
    <Back id="b45" t={t} top="#1E1E2E" mid="#6A5040" ground="#3A2E26" hz={1000} lx={760} ly={560} lc={P.lamp} far={<Skyline base={1000} c="#2E2630" kind="ro" seed="b45" />} />
    <g transform={`translate(${lerp(-200, 300, clamp(t / 40))} 1130)`} fill={SIL}><rect x={-140} y={-160} width={200} height={110} rx={20} /><circle cx={-100} cy={-30} r={40} fill="none" stroke={SIL} strokeWidth={10} /><circle cx={30} cy={-30} r={40} fill="none" stroke={SIL} strokeWidth={10} /><ellipse cx={200} cy={-140} rx={90} ry={44} /><path d="M 260 -160 L 320 -230 L 340 -200 L 290 -130 Z" />{[150, 180, 240, 270].map((k) => <rect key={k} x={k} y={-110} width={14} height={110} />)}</g>
    <Txt x={540} y={360} s={110} c={GOLD}>LA NOI</Txt>
  </g>
);
export const B46: S = ({ t }) => (   // "leul apare în 1867": the 1 LEU coin rises over a dark tricolour-muted glow
  <g>
    <BG c="#14182B" />
    {['#2A3A6A', '#8A7A3A', '#6A2A2A'].map((c, i) => <rect key={i} x={i * 360} y={-300} width={360} height={2600} fill={c} opacity={0.35} />)}
    <Coin x={540} y={lerp(1000, 630, easeOut(clamp(t / 16)))} s={2.5} kind="leu" spin={Math.cos(clamp(1 - t / 16) * Math.PI * 3)} />
    <Txt x={540} y={1000} s={92} c={GOLD}>LEUL, 1867</Txt>
  </g>
);
export const B63: S = ({ t }) => (   // "Și se cheamă așa": a Dutch merchant ship arriving in a river port, windmill on the bank
  <g>
    <Back id="b63" t={t} top="#1E2232" mid="#6A6A70" ground="#2A3440" hz={980} lx={300} ly={560} lc="#E8DDC4" far={<g transform="translate(860 980)" fill="#2A2E3A"><path d="M -40 0 L -26 -260 L 26 -260 L 40 0 Z" />{[0, 90, 180, 270].map((a) => <rect key={a} x={-8} y={-480} width={16} height={220} transform={`rotate(${a + t * 2} 0 -260)`} />)}</g>} />
    <g transform={`translate(${lerp(-100, 380, clamp(t / 40))} ${1050 + Math.sin(t * 0.2) * 6})`} fill={SIL}><path d="M -200 0 L 220 0 L 180 70 L -160 70 Z" /><rect x={-6} y={-360} width={12} height={360} /><path d="M 10 -340 Q 140 -260 10 -80 Z" fill="#C8C0B0" /><path d="M -10 -300 Q -120 -230 -10 -100 Z" fill="#B8B0A0" /><rect x={-6} y={-380} width={60} height={24} fill="#C8402E" /></g>
    <Txt x={540} y={360} s={88} c={PAPER}>DE CE „LEU”?</Txt>
  </g>
);
export const B47: S = ({ t }) => (   // "după o monedă olandeză cu un leu pe ea": the Dutch lion thaler
  <g>
    <BG c="#1A1E2A" />
    <circle cx={540} cy={700} r={500} fill="#E8DDC4" opacity={0.2} filter="url(#gsB48)" />
    <Coin x={540} y={630} s={2.5} kind="dutch" rot={Math.sin(t * 0.1) * 4} />
    <Txt x={540} y={1000} s={74} c={PAPER}>LEUL OLANDEZ</Txt>
  </g>
);
export const B48: S = ({ t }) => (   // "Azi": a modern night skyline, lit windows, a silhouette on a phone
  <g>
    <Back id="b48" t={t} top="#0E1220" mid="#2A3045" ground="#1A1E28" hz={1000} lx={860} ly={420} lc="#9FB0D0" moon stars far={<Skyline base={1000} c="#141824" kind="city" seed="b48" lit="#9FC8E8" />} />
    <Sil x={420} feet={1160} s={1.1} kind="modern" pose="nose" face="neutral" t={t} rim="#9FC8E8" />
    <rect x={426} y={760} width={40} height={66} rx={6} fill="#9FE3FF" /><circle cx={446} cy={790} r={60} fill="#9FE3FF" opacity={0.3} filter="url(#gsB12)" style={scr} />
    <Txt x={540} y={360} s={120} c="#9FC8E8">AZI</Txt>
  </g>
);
export const B49: S = ({ t }) => (   // "nici nu există pe hârtie": an empty bank vault, spotlight on nothing
  <g>
    <BG c="#14161E" />
    <path d={`M 540 260 L ${300 + Math.sin(t * 0.1) * 20} 1100 L ${780 + Math.sin(t * 0.1) * 20} 1100 Z`} fill="#E8DDC4" opacity={0.15} filter="url(#gsB12)" />
    <circle cx={540} cy={760} r={380} fill="#3A3E4A" stroke={INK} strokeWidth={14} /><circle cx={540} cy={760} r={300} fill="#2A2E38" />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={540} y1={760} x2={540 + Math.cos(i * Math.PI / 3 + t * 0.02) * 240} y2={760 + Math.sin(i * Math.PI / 3 + t * 0.02) * 240} stroke="#4A4E5A" strokeWidth={22} strokeLinecap="round" />)}
    <circle cx={540} cy={760} r={60} fill="#4A4E5A" stroke={INK} strokeWidth={8} />
    <ellipse cx={lerp(540, 540, 1)} cy={1120} rx={240} ry={40} fill="#E8DDC4" opacity={0.12} />
    <Txt x={540} y={1100} s={90} c="#9FB0C8">GOL!</Txt>
  </g>
);
export const B50: S = ({ f, t }) => (   // "Sunt doar cifre pe un ecran.": a phone balance, digits raining behind it
  <g>
    <BG c="#0E1220" />
    {Array.from({ length: 40 }, (_, i) => <text key={i} x={random(`dg${i}`) * W} y={((random(`dh${i}`) * 1700 + t * (8 + random(`dv${i}`) * 6)) % 1700)} fontFamily={FONT.title} fontWeight={800} fontSize={30 + random(`ds${i}`) * 30} fill="#5A9A7A" opacity={0.35}>{Math.floor(random(`dn${i}`) * 10)}</text>)}
    <Phone x={540} y={800} s={0.85}><text y={-120} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={36} fill="#9FB0C8">SOLD</text><text y={-30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill="#FFF">{Math.round(lerp(0, 1250, easeOut(clamp(since(f, 'cifre') / 20)))).toLocaleString('ro-RO')} LEI</text>{[0, 1, 2].map((i) => <rect key={i} x={-130} y={60 + i * 70} width={260} height={46} rx={10} fill="#2A3A4E" />)}</Phone>
    <Txt x={540} y={380} s={84} c="#9FE3FF">DOAR CIFRE</Txt>
  </g>
);
export const B51: S = ({ t }) => <MascotShot t={t} pose="notes" id="m51" line="RECAPITULĂM" />;
export const B52: S = ({ f }) => (   // recap 1-3: capra, tăblița, scoica
  <g>
    <BG c="#241A30" />
    <Panel x={260} y={620} t={since(f, 'capra', 2)} label="CAPRA" c="#8A6A44" w={260}><g transform="scale(0.55) translate(-40 140)"><Goat x={0} y={0} t={f} /></g></Panel>
    <Panel x={540} y={800} t={since(f, 'tăblița')} label="TĂBLIȚA" c="#7A5A3A" w={260}><Tablet x={0} y={-20} s={0.3} /></Panel>
    <Panel x={820} y={620} t={since(f, 'scoica')} label="SCOICA" c="#4A5A7A" w={260}><Shell x={0} y={-20} s={1.4} /></Panel>
  </g>
);
export const B53: S = ({ f }) => (   // recap 4-5: moneda, hârtia
  <g>
    <BG c="#1E2230" />
    <Panel x={300} y={700} t={since(f, 'moneda')} label="MONEDA" c="#7A6A3A" w={360}><Coin x={0} y={-20} s={0.8} /></Panel>
    <Panel x={780} y={700} t={since(f, 'hârtia', 1)} label="HÂRTIA" c="#6A4A44" w={360}><Note x={0} y={-20} s={0.42} kind="china" /></Panel>
  </g>
);
export const B64: S = ({ f }) => (   // recap 6: the phone
  <g>
    <BG c="#14182B" />
    <Panel x={540} y={700} t={since(f, 'cifra')} label="CIFRA DIN TELEFON" c="#3A5A6A" w={520}><Phone x={0} y={-20} s={0.3}><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill="#FFF">1.250</text></Phone></Panel>
  </g>
);
export const B54: S = ({ t }) => (   // "Data viitoare când plătești cu cardul": a hand taps a card on a shop terminal, BIP
  <g>
    <Back id="b54" t={t} top="#141A28" mid="#2A3045" ground="#1E222C" hz={1080} lx={540} ly={500} lc="#C8D8E8" />
    <rect x={-100} y={980} width={1300} height={60} fill="#3A3E4A" stroke={INK} strokeWidth={7} />
    <g transform="translate(620 900)"><rect x={-90} y={-180} width={180} height={260} rx={20} fill="#2A2A34" stroke={INK} strokeWidth={7} /><rect x={-70} y={-160} width={140} height={90} rx={8} fill={t > 16 ? JADE : '#3A5A7A'} />{t > 16 ? <text y={-100} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#FFF">OK</text> : null}</g>
    <g transform={`translate(${lerp(-100, 560, easeOut(clamp(t / 16)))} ${lerp(700, 640, easeOut(clamp(t / 16)))}) rotate(-12)`}><path d="M -700 30 L -60 0 L -60 80 L -700 110 Z" fill={SIL} /><rect x={-60} y={-60} width={200} height={130} rx={12} fill="#C8A050" stroke={INK} strokeWidth={6} /><rect x={-40} y={-30} width={40} height={30} rx={4} fill="#8A6A2A" /><path d="M -80 -20 Q -20 -40 20 0 Q 30 40 -20 70 L -80 80 Z" fill={SIL} /></g>
    <Burst t={t - 16} text="BIP!" x={540} y={360} size={90} color={JADE} />
  </g>
);
export const B55: S = ({ t }) => (   // "gândește-te: e tot o scoică": the card dissolves into a glowing shell
  <g>
    <BG c="#14182B" />
    <circle cx={540} cy={760} r={480} fill="#9FE3FF" opacity={0.2} filter="url(#gsB48)" />
    <g opacity={1 - clamp(t / 20)} transform="translate(540 760) rotate(-8)"><rect x={-260} y={-160} width={520} height={320} rx={24} fill="#C8A050" stroke={INK} strokeWidth={8} /><rect x={-200} y={-80} width={90} height={70} rx={8} fill="#8A6A2A" /></g>
    <g opacity={clamp(t / 20)}><Shell x={540} y={760} s={3.4} glow /></g>
    <Txt x={540} y={330} s={92} c={PAPER}>TOT O SCOICĂ</Txt>
  </g>
);
export const B56: S = ({ t }) => (   // "Doar că digitală.": the shell rebuilt from glowing pixels
  <g>
    <BG c="#0E1220" />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 16 }, (_, c) => { const x = c - 7.5, y = (r - 5.5) * 1.4; if (x * x / 56 + y * y / 40 > 1) return null; return <rect key={`${r}${c}`} x={540 + (c - 8) * 44} y={760 + (r - 6) * 44} width={40} height={40} fill={(r === 6 || r === 7) && c > 3 && c < 12 ? '#2A6A8A' : '#9FE3FF'} opacity={popIn(t - (r + c) * 0.4, 4)} />; }))}
    <Burst t={t - 2} text="DIGITALĂ" x={540} y={320} size={96} color="#3A6A9A" />
  </g>
);
export const B57: S = ({ t }) => <MascotShot t={t} pose="thumbs2" id="m57" line="E PE BUNE!" />;
export const B58: S = ({ t }) => (
  <g>
    <Stage t={t} id="m58" />
    <Mascot pose="point" t={t} x={440} />
    <g transform={`translate(660 330) scale(${popIn(t - 4, 7) * (t > 22 && t < 28 ? 0.9 : 1)})`}><rect x={-200} y={-70} width={400} height={140} rx={70} fill={t > 24 ? '#4A4A5A' : '#E0283A'} stroke={INK} strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill="#FFF">{t > 24 ? 'URMĂREȘTI' : 'FOLLOW'}</text></g>
  </g>
);
export const B59: S = ({ t }) => <MascotShot t={t} pose="wave" id="m59" line="HAI, PA!" />;
