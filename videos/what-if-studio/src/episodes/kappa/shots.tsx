import React from 'react';
import { random } from 'remotion';
import { ShotProps } from '../../engine';
import { OL, W, clamp, lerp, eout, ein, SKIN, Sky, NIGHT, Halo, MoonD, Stars, Motes, River, Rings, Bubbles, Grass, Reeds, P } from '../rusalka/kit';
import { EVE, DAY, GOLD, KG, KG2, BEAK, DISH, CUKE, Hana, Kenta, Oba, Kappa, Hills, Sugi, Paddies, Minka, Torii, Boulder, Cucumber, KappaSign, Maki } from './kit';
import words from './words.json';
import { ik } from '../mech';

// "Bow to it" (Rule Tales #3): the Japanese kappa. Flat vector storybook: a summer river valley at golden hour,
// rice terraces, a thatched minka; cucumber green and the kappa's water dish carry the story.

type S = React.FC<ShotProps>;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type KPr = React.ComponentProps<typeof Kappa>;
/** The kappa placed by the centre of its head. */
const KHead: React.FC<Omit<KPr, 'x' | 'y'> & { cx: number; cy: number }> = ({ cx, cy, s = 1, flip, ...p }) => <Kappa x={flip ? cx + 10 * s : cx - 10 * s} y={cy + 372 * s} s={s} flip={flip} {...p} />;
const Water: React.FC<{ y: number; t: number; seed: string; top?: string; bot?: string }> = ({ y, t, seed, top = '#5A8AA8', bot = '#1E3A50' }) => <River y={y} t={t} seed={seed} top={top} bot={bot} glint="#F8D8A0" />;
/** A side-view child bowing from the hips (angle a in degrees, 0 = upright). Real mechanics: the hips shift back over the
 * planted feet to keep balance, the knees soften (two-bone IK), the hands slide down the front of the thighs to the knees,
 * the head follows the spine and drops a little further, and a skirt keeps hanging straight down. */
const Bower: React.FC<{ x: number; y: number; s?: number; a: number; who: 'hana' | 'kenta'; flip?: boolean }> = ({ x, y, s = 1, a, who, flip }) => {
  const top = who === 'hana' ? '#F6F2EA' : '#F4F4F0', low = who === 'hana' ? '#E8708A' : '#3A5A8A', hair = '#221E28';
  const r = (a * Math.PI) / 180, sr = Math.sin(r);
  const hip: [number, number] = [-62 * sr, -232 + 18 * sr];
  const fwd = (o: [number, number], ang: number, l: number): [number, number] => [o[0] + Math.sin(ang) * l, o[1] - Math.cos(ang) * l];
  const sh = fwd(hip, r, 150), hd = fwd(hip, r + 0.1 * sr, 232);
  const foot: [number, number] = [6, -10], knee = ik(hip, foot, 118, 116, 1);
  const slide = clamp(a / 80), onThigh: [number, number] = [lerp(hip[0], knee[0], 0.25 + 0.7 * slide) + 16, lerp(hip[1], knee[1], 0.25 + 0.7 * slide) - 4];
  const hand: [number, number] = a < 4 ? [sh[0] + 4, sh[1] + 130] : onThigh, elbow = ik(sh, hand, 74, 70, -1);
  const L = (pts: [number, number][], w: number, c: string) => { const d = 'M ' + pts.map((p) => p.join(' ')).join(' L '); return <g><path d={d} stroke={OL} strokeWidth={w + 6} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; };
  const legC = who === 'hana' ? SKIN : low;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={90} ry={10} fill="#000" opacity={0.2} />
    {L([[hip[0] - 8, hip[1]], ik([hip[0] - 8, hip[1]], [foot[0] - 10, foot[1]], 118, 116, 1), [foot[0] - 10, foot[1]]], 26, legC)}
    <ellipse cx={foot[0]} cy={-4} rx={30} ry={12} fill="#2A2024" stroke={OL} strokeWidth={3} />
    {L([hip, knee, foot], 26, legC)}
    <ellipse cx={foot[0] + 12} cy={-4} rx={30} ry={12} fill="#3A2A24" stroke={OL} strokeWidth={3} />
    {who === 'hana' ? <path d={`M ${hip[0] - 46} ${hip[1] - 10} L ${hip[0] + 40} ${hip[1] - 10} L ${hip[0] + 56} ${hip[1] + 96} Q ${hip[0]} ${hip[1] + 106} ${hip[0] - 62} ${hip[1] + 96} Z`} fill={low} stroke={OL} strokeWidth={3} /> : null}
    {L([hip, sh], 84, who === 'hana' ? low : top)}
    {who === 'kenta' ? L([hip, fwd(hip, r, 6)], 86, low) : null}
    {L([sh, elbow, hand], 20, top)}<circle cx={hand[0]} cy={hand[1]} r={13} fill={SKIN} stroke={OL} strokeWidth={3} />
    <circle cx={hd[0]} cy={hd[1]} r={62} fill={SKIN} stroke={OL} strokeWidth={3} />
    <path d={`M ${hd[0]} ${hd[1]} m ${-Math.cos(r) * 62} ${-Math.sin(r) * 62} a 62 62 0 0 1 ${Math.cos(r) * 124} ${Math.sin(r) * 124}`} fill={hair} stroke={OL} strokeWidth={3} transform={`rotate(${-90 + a} ${hd[0]} ${hd[1]})`} />
    <circle cx={hd[0] + Math.cos(r) * 30 + Math.sin(r) * 10} cy={hd[1] + Math.sin(r) * 30 + Math.cos(r) * 6} r={6} fill={OL} />
  </g>;
};
const Glint: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : (
  <path transform={`translate(${x} ${y}) scale(${s * Math.sin(k * Math.PI)})`} d="M 0 -40 L 8 -8 L 40 0 L 8 8 L 0 40 L -8 8 L -40 0 L -8 -8 Z" fill="#FFFFFF" />
);
const Splash: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
    {Array.from({ length: 9 }, (_, i) => { const a = -150 + i * 15, rr = eout(k) * 200; return <ellipse key={i} cx={Math.cos(a * Math.PI / 180) * rr} cy={Math.sin(a * Math.PI / 180) * rr * 1.2 + k * k * 160} rx={11} ry={16} fill="#E8F6FF" stroke={OL} strokeWidth={2} />; })}
  </g>
);
const Valley: React.FC<{ t: number; id: string; sky?: string[]; water?: number; bank?: boolean }> = ({ t, id, sky = EVE, water = 1150, bank = true }) => <g>
  <Sky id={id} stops={sky} />
  <Hills y={water - 120} seed={id} />
  {Array.from({ length: 5 }, (_, i) => <Sugi key={i} x={-40 + i * 90} y={water - 40 + (i % 2) * 20} s={0.5 + (i % 3) * 0.1} t={t} />)}
  <Water y={water} t={t} seed={id} />
  {bank ? <path d={`M -300 ${water + 460} Q 540 ${water + 400} 1380 ${water + 470} L 1380 2200 L -300 2200 Z`} fill="#6E8A4A" stroke={OL} strokeWidth={3} /> : null}
</g>;
/** The riverbed seen underwater. */
const Under: React.FC<{ t: number; dark?: number; surf?: number }> = ({ t, dark = 0, surf = 200 }) => <g>
  <Sky id={`ku${surf}`} stops={['#4A9AA0', '#2A6A7A', '#163A4E', '#0A1A2A']} />
  {Array.from({ length: 6 }, (_, i) => { const x = 100 + i * 180 + Math.sin(t * 0.02 + i) * 30; return <path key={i} d={`M ${x - 30} ${surf} L ${x + 30} ${surf} L ${x + 220} 2000 L ${x + 60} 2000 Z`} fill="#BFF4F0" opacity={0.08} />; })}
  <rect x={-300} y={-300} width={W + 600} height={surf + 300} fill="#9ADCD0" />
  <path d={`M -300 ${surf} H 1380`} stroke="#E8FFFC" strokeWidth={6} />
  <path d="M -300 1700 Q 540 1640 1380 1700 L 1380 2200 L -300 2200 Z" fill="#3A4A3A" stroke={OL} strokeWidth={3} />
  {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={random(`pb${i}`) * 1080} cy={1720 + random(`pc${i}`) * 200} rx={30 + random(`pr${i}`) * 40} ry={18} fill="#5A6A5A" stroke={OL} strokeWidth={2} />)}
  {dark > 0 ? <rect x={-300} y={-300} width={W + 600} height={2500} fill="#050A18" opacity={dark} /> : null}
</g>;

// ---------------------------------------------------------------- shots
// 1. Hook: the kappa on a rock in the golden-hour river, grinning. "You didn't send me your name..."
export const S1: S = ({ t }) => <g>
  <Valley t={t} id="j1" water={1000} bank={false} />
  <Halo x={760} y={700} r={500} c="#F8D8A0" o={0.35} />
  <Boulder x={480} y={1700} s={1.7} />
  <Kappa x={520} y={1500 - eout(clamp(t / 20)) * 20} s={1.85} t={t} face="grin" look={[0.3, 0.3]} />
  <Water y={1640} t={t} seed="j1b" top="#4A7A98" />
</g>;
// 2. "If something small and green...": eyes and dish just above the still water.
export const S2: S = ({ t }) => <g>
  <Valley t={t} id="j2" water={900} bank={false} />
  <KHead cx={540} cy={1330 - eout(clamp(t / 50)) * 60} s={1.4} t={t} face="sly" look={[0.4, 0]} />
  <Water y={1440} t={t} seed="j2w" top="#4E7E9C" />
  <Rings x={540} y={1480} t={t} n={3} s={1.4} />
  <Reeds x={120} y={1500} s={1.6} t={t} c="#3E6A3E" />
  <Reeds x={960} y={1520} s={1.5} t={t} c="#3E6A3E" seed="j2r" />
</g>;
// 3. "...ever climbs out of the river": a webbed hand grips the wet bank.
export const S3: S = ({ t }) => {
  const k = eout(clamp(t / 30));
  return <g>
    <Sky id="j3" stops={GOLD} />
    <path d="M -300 1060 Q 540 1000 1380 1060 L 1380 2200 L -300 2200 Z" fill="#7A6A48" stroke={OL} strokeWidth={4} />
    <Grass y={1080} t={t} n={40} h={140} c="#5E8A3A" />
    <Water y={1300} t={t} seed="j3" top="#4A7A98" />
    <g transform={`translate(560 ${lerp(1500, 1240, k)}) scale(2.2)`}>
      <path d="M -30 300 L -24 30 L 24 30 L 30 300 Z" fill={KG} stroke={OL} strokeWidth={3} />
      {[-1, 0, 1].map((i) => <g key={i}><path d={`M 0 20 L ${i * 50} ${-40 + Math.abs(i) * 10}`} stroke={OL} strokeWidth={20} strokeLinecap="round" /><path d={`M 0 20 L ${i * 50} ${-40 + Math.abs(i) * 10}`} stroke={KG} strokeWidth={13} strokeLinecap="round" /><circle cx={i * 50} cy={-40 + Math.abs(i) * 10} r={4} fill="#E8E4C8" /></g>)}
      <path d="M -50 -30 L 0 20 L 50 -30 Q 0 -10 -50 -30 Z" fill={KG2} opacity={0.8} />
      <circle cx={0} cy={20} r={26} fill={KG} stroke={OL} strokeWidth={3} />
    </g>
    <Water y={1420} t={t} seed="j3b" top="#3E6E8C" />
  </g>;
};
// 4. "bow. Bow deep.": Hana demonstrates a deep bow before a little red torii by the river.
export const S4: S = ({ t, f }) => <g>
  <Sky id="j4" stops={EVE} />
  <Hills y={1000} seed="j4" />
  <Torii x={720} y={1500} s={1.2} />
  <path d="M -300 1490 L 1380 1490 L 1380 2200 L -300 2200 Z" fill="#B8A078" stroke={OL} strokeWidth={3} />
  {Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={random(`g4${i}`) * 1080} cy={1520 + random(`h4${i}`) * 300} rx={18} ry={8} fill="#A8906A" />)}
  <Bower x={330} y={1560} s={1.5} a={lerp(0, 70, eout(clamp(since(f, 'bow') / 14)))} who="hana" />
</g>;
// 5. "It's a kappa.": full figure on the bank, shell and dish, the river behind.
export const S5: S = ({ t }) => <g>
  <Valley t={t} id="j5" water={1050} />
  <Halo x={540} y={1100} r={460} c="#F8D8A0" o={0.3} />
  <Kappa x={500} y={1640} s={2.1} t={t} face="sly" look={[0.6, 0.2]} />
  <Reeds x={970} y={1600} s={1.4} t={t} c="#3E6A3E" />
</g>;
// 6. "On its head is a dish of water.": top-down on the dish, the sky shining in its water.
export const S6: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill={KG2} />
  {Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2; return <path key={i} d={`M ${540 + Math.cos(a) * 380} ${960 + Math.sin(a) * 380} L ${540 + Math.cos(a) * 560} ${960 + Math.sin(a) * 560}`} stroke="#1E2A1A" strokeWidth={40} strokeLinecap="round" />; })}
  <circle cx={540} cy={960} r={400} fill={DISH} stroke={OL} strokeWidth={8} />
  <circle cx={540} cy={960} r={350} fill="#BDB8A8" />
  <circle cx={540} cy={960} r={330} fill="#7CC4E4" />
  {[0, 1, 2].map((i) => <circle key={i} cx={540} cy={960} r={((t * 2 + i * 70) % 300) + 10} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.5 * (1 - ((t * 2 + i * 70) % 300) / 300)} />)}
  <ellipse cx={460} cy={860} rx={120} ry={40} fill="#FFFFFF" opacity={0.5} transform="rotate(-30 460 860)" />
  <circle cx={640} cy={1040} r={50} fill="#F8D8A0" opacity={0.6} />
</g>;
// 7. "Spill it, and it's weak as a baby.": the dish tips, water pours, its knees wobble.
export const S7: S = ({ t, f }) => {
  const k = clamp(since(f, 'spill') / 20);
  return <g>
    <Sky id="j7" stops={DAY} />
    <path d="M -300 1500 L 1380 1500 L 1380 2200 L -300 2200 Z" fill="#8AAA5A" stroke={OL} strokeWidth={3} />
    <g transform={`rotate(${k * 12} 540 1600)`}><Kappa x={520} y={1600} s={2} t={t} face={k > 0.5 ? 'panic' : 'neutral'} water={1 - k * 0.8} spill={k > 0.1 && k < 1 ? 1 : 0} slump={k} bow={k * 0.25} /></g>
  </g>;
};
// 8. "Keep it full... and it drags children under.": underwater, small legs pulled down into the dark.
export const S8: S = ({ t }) => <g>
  <Under t={t} dark={0.3} />
  {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * 70} ${200 + t * 1.5})`}><path d="M -26 -300 L -22 200 L 22 200 L 26 -300 Z" fill={SKIN} stroke={OL} strokeWidth={4} /></g>)}
  <path d={`M 440 ${200 + t * 1.5 - 300} L 640 ${200 + t * 1.5 - 300} L 660 ${200 + t * 1.5 - 120} L 420 ${200 + t * 1.5 - 120} Z`} fill="#3A5A8A" stroke={OL} strokeWidth={4} />
  <g transform={`translate(0 ${t * 1.5})`}><Kappa x={600} y={1100} s={1.4} t={t} face="grin" reach={1} flip look={[0, -1]} /></g>
  <Bubbles x={540} y={500 + t * 1.5} t={t} n={12} h={400} spread={160} />
</g>;
// 9. "Hana, carve your name on this cucumber.": Obaa-chan on the veranda hands Hana a cucumber.
export const S9: S = ({ t }) => <g>
  <Sky id="j9" stops={DAY} />
  <Hills y={900} seed="j9" />
  <Minka x={540} y={1300} s={1.0} t={t} />
  <path d="M -300 1290 L 1380 1290 L 1380 2200 L -300 2200 Z" fill="#B8A078" stroke={OL} strokeWidth={3} />
  <Oba x={360} y={1620} s={1.3} t={t} face="smile" pose={P.give} look={[1, 0]} hold={<Cucumber x={30} y={0} s={0.32} r={-20} />} />
  <Hana x={760} y={1640} s={1.05} t={t} face="neutral" pose={{ la: [8, 6], ra: [8, 6] }} look={[-1, -0.4]} flip />
</g>;
// 10. "Throw it in the river.": cucumbers bob down the river, names carved on them.
export const S10: S = ({ t }) => <g>
  <Sky id="j10" stops={GOLD} />
  <Water y={500} t={t} seed="j10" top="#6A9AB8" bot="#2A5A70" />
  {['YUKI', 'SORA', 'TARO', 'MEI'].map((n, i) => <Cucumber key={n} x={((i * 320 + t * (2 + i * 0.4)) % 1500) - 200} y={800 + i * 260 + Math.sin(t * 0.1 + i) * 10} s={0.9 - i * 0.05} r={Math.sin(t * 0.05 + i) * 8} name={n} />)}
  {['a', 'b', 'c', 'd'].map((n, i) => <Rings key={n} x={((i * 320 + t * (2 + i * 0.4)) % 1500) - 200} y={850 + i * 260} t={t + i * 20} n={2} s={1} />)}
</g>;
// 11. "Then he won't touch you.": Obaa-chan close, gentle and serious.
export const S11: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#F4EEDC" />
  {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-300 + i * 220} y1={-300} x2={-300 + i * 220} y2={2200} stroke="#8A6A48" strokeWidth={8} />)}
  {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-300} y1={i * 220} x2={1380} y2={i * 220} stroke="#8A6A48" strokeWidth={5} />)}
  <Halo x={700} y={700} r={500} c="#FFE6A8" o={0.5} />
  <Oba x={540} y={2280} s={2.7} t={t} face="stern" pose={P.stand} look={[0.3, 0]} />
</g>;
// 12. "Hana carved her name.": a small knife carving H A N A into the green skin.
export const S12: S = ({ t, f }) => {
  const k = clamp(since(f, 'carved') / 30);
  return <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill="#C89A68" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -300 ${i * 280} q 700 30 1700 0`} stroke="#A87A48" strokeWidth={4} fill="none" />)}
    <Cucumber x={540} y={960} s={2.4} name={'HANA'.slice(0, Math.ceil(k * 4))} />
    <g transform={`translate(${380 + k * 330} ${900 + Math.sin(t * 0.8) * 8}) rotate(-50)`}><rect x={-12} y={-180} width={24} height={150} fill="#D8DCE4" stroke={OL} strokeWidth={4} /><rect x={-20} y={-30} width={40} height={160} rx={10} fill="#6A4A30" stroke={OL} strokeWidth={4} /></g>
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${300 + i * 90} ${1140 + (i % 2) * 30} q 10 -10 22 0`} stroke="#7EBE5A" strokeWidth={6} fill="none" opacity={k} />)}
  </g>;
};
// 13. "Her brother Kenta laughed.": Kenta on the veranda, laughing and pointing.
export const S13: S = ({ t }) => <g>
  <Sky id="j13" stops={DAY} />
  <g transform="translate(540 1900) scale(2.2) translate(-540 -1300)"><Minka x={540} y={1300} s={1} t={t} /></g>
  <Kenta x={560} y={1700} s={1.5} t={t} face="laugh" pose={{ la: [20, 60], ra: [100, 0] }} look={[1, 0]} />
</g>;
// 14. "Cucumbers? That's for babies.": Kenta close, smirking, waving his own cucumber.
export const S14: S = ({ t }) => <g>
  <Sky id="j14" stops={['#9CC4E8', '#E8EED8']} />
  <Sugi x={900} y={1500} s={1.4} t={t} />
  <Kenta x={480} y={2030} s={2.6} t={t} face="smile" pose={{ la: [8, 6], ra: [120, 40] }} look={[0.5, 0]} hold={<Cucumber x={20} y={-20} s={0.35} r={60 + Math.sin(t * 0.3) * 15} />} />
</g>;
// 15. "He ate his cucumber.": a big crunchy bite.
export const S15: S = ({ t }) => {
  const b = clamp(t / 20);
  return <g>
    <Sky id="j15" stops={['#E8EED8', '#F8D8A0']} />
    <Kenta x={420} y={2080} s={2.7} t={t} face={b < 0.5 ? 'shout' : 'smile'} pose={{ la: [8, 6], ra: [60, 120] }} look={[1, 0]} />
    <Cucumber x={700} y={950} s={1.1} r={-10} bite={b} />
    {b > 0.3 ? [0, 1, 2, 3].map((i) => <ellipse key={i} cx={760 + i * 30} cy={900 - (t % 20) * 3 + i * 10} rx={8} ry={6} fill="#C8E8A0" stroke={OL} strokeWidth={1.5} />) : null}
  </g>;
};
// 16. "And went down to the river alone.": a small boy on the path through rice terraces at golden hour.
export const S16: S = ({ t }) => <g>
  <Sky id="j16" stops={GOLD} />
  <Hills y={760} seed="j16" />
  <Water y={820} t={t} seed="j16" />
  <Paddies y={940} t={t} sky="#F8D8A0" />
  <path d="M 360 2200 Q 480 1400 560 940 L 600 940 Q 600 1400 640 2200 Z" fill="#C8A878" stroke={OL} strokeWidth={3} />
  <Kenta x={lerp(470, 610, t / 60)} y={lerp(1330, 1250, t / 60)} s={lerp(0.45, 0.42, t / 60)} t={t} face="smile" pose={P.stand} gait={{ mode: 'walk', dist: t * 5.6 }} />
</g>;
// 17. "The water was still.": a mirror river, the boy on a rock, cicada evening.
export const S17: S = ({ t }) => <g>
  <Valley t={t} id="j17" water={1000} bank={false} />
  <Boulder x={560} y={1360} s={0.9} />
  <Kenta x={560} y={1220} s={0.55} t={t} face="neutral" pose={{ la: [8, 6], ra: [8, 6], ll: [70, -90], rl: [60, -80] }} />
  <g opacity={0.35} transform="translate(0 2720) scale(1 -1)"><Boulder x={560} y={1360} s={0.9} moss={false} /></g>
  <Motes t={t} n={10} c="#FFF2B0" y0={700} y1={1300} />
</g>;
// 18. "Then it bubbled.": close on the surface, bubbles breaking.
export const S18: S = ({ t }) => <g>
  <Sky id="j18" stops={['#4A7A98', '#2A5A70']} />
  <rect x={-300} y={600} width={W + 600} height={1600} fill="#2E5A70" />
  {Array.from({ length: 8 }, (_, i) => { const k = ((t * 0.04 + i / 8) % 1), x = 400 + random(`bx${i}`) * 300, y = 1100 + random(`by${i}`) * 300;
    return <g key={i}><circle cx={x} cy={y} r={14 + k * 40} fill="#BFE6F0" stroke={OL} strokeWidth={3} opacity={1 - k} /><circle cx={x - 6} cy={y - 6} r={5} fill="#FFFFFF" opacity={1 - k} /></g>; })}
  <Rings x={540} y={1250} t={t} n={4} s={1.6} />
</g>;
// 19. "A small green creature climbed onto the rock.": it hauls itself up, dripping.
export const S19: S = ({ t }) => {
  const k = eout(clamp(t / 45));
  return <g>
    <Valley t={t} id="j19" water={950} bank={false} />
    <Boulder x={540} y={1560} s={1.6} />
    <g><clipPath id="kpc19"><rect x={-300} y={-300} width={W + 600} height={1440 + k * 200} /></clipPath>
      <g clipPath="url(#kpc19)"><Kappa x={480} y={lerp(1780, 1380, k)} s={1.5} t={t} face="sly" reach={1 - k} look={[0.5, 0]} /></g></g>
    <Water y={1500} t={t} seed="j19b" top="#3E6E8C" />
  </g>;
};
// 20. "A beak.": the yellow beak close, opening slowly.
export const S20: S = ({ t }) => <g>
  <Sky id="j20" stops={EVE} />
  <KHead cx={120} cy={760} s={4.4} t={t} face={t > 20 ? 'grin' : 'neutral'} look={[0.5, 0.3]} />
</g>;
// 21. "A shell.": from behind: the hexagon shell, wet and mossy.
export const S21: S = ({ t }) => <g>
  <Sky id="j21" stops={EVE} />
  <Water y={1200} t={t} seed="j21" />
  <Kappa x={640} y={2000} s={2.8} t={t} flip face="neutral" />
  <g transform="translate(870 1380)">{[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 40} -40 q 6 14 0 24`} stroke="#6A8A4A" strokeWidth={10} fill="none" />)}</g>
</g>;
// 22. "A dish of water on its head.": silhouette against the setting sun, the dish shining.
export const S22: S = ({ t }) => <g>
  <Sky id="j22" stops={['#2E3A6A', '#C08AA0', '#F8C080', '#FCE8B8']} />
  <circle cx={540} cy={1060} r={260} fill="#FFE8B0" />
  <Halo x={540} y={1060} r={700} c="#FFE0A0" o={0.6} />
  <Water y={1300} t={t} seed="j22" top="#6A5A80" bot="#2A2A4A" />
  <g style={{ filter: "brightness(0)" }}><Kappa x={520} y={1320} s={1.8} t={t} face="neutral" wet={false} /></g>
  <ellipse cx={538} cy={1320 - 448 * 1.8} rx={100} ry={26} fill="#FFFFFF" opacity={0.6 + 0.3 * Math.sin(t * 0.2)} />
  <Glint x={600} y={1320 - 450 * 1.8} k={(t % 40) / 24} s={1.4} />
</g>;
// 23. "Kenta... you didn't send me your name.": its face close, grin, yellow eyes.
export const S23: S = ({ t }) => <g>
  <Sky id="j23" stops={['#1E2A4A', '#3A4A6A']} />
  <Halo x={540} y={900} r={500} c="#8AE0A0" o={0.25} />
  <KHead cx={480} cy={1000} s={3.4} t={t} face="grin" look={[0.6, 0.3]} />
</g>;
// 24. "How do you know my name?": Kenta frozen on the rock, terrified.
export const S24: S = ({ t }) => <g>
  <Sky id="j24" stops={EVE} />
  <Water y={1350} t={t} seed="j24" />
  <Kenta x={540} y={2080} s={2.6} t={t} face="scared" pose={P.cheeks} look={[-1, 0.3]} />
</g>;
// 25. "The ones who forget... I keep.": the riverbed: lost sandals, a straw hat, a toy boat, a pale cucumber.
export const S25: S = ({ t }) => <g>
  <Under t={t} dark={0.25} />
  {[[260, 1680, -20], [400, 1740, 30], [760, 1700, 10]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-60} y={-24} width={120} height={48} rx={22} fill="#C8A060" stroke={OL} strokeWidth={4} /><path d="M -20 -20 L 0 10 L 20 -20" stroke="#C43A3A" strokeWidth={6} fill="none" /></g>)}
  <g transform="translate(600 1620) rotate(-14)"><ellipse cx={0} cy={0} rx={150} ry={40} fill="#D8B870" stroke={OL} strokeWidth={4} /><ellipse cx={0} cy={-20} rx={70} ry={40} fill="#E8C880" stroke={OL} strokeWidth={4} /><path d="M -70 -10 H 70" stroke="#C43A3A" strokeWidth={8} /></g>
  <g transform="translate(860 1640) rotate(20)"><path d="M -70 0 L 70 0 L 50 30 L -50 30 Z" fill="#E8E0D0" stroke={OL} strokeWidth={3} /><path d="M 0 0 V -80 L 50 -20 Z" fill="#F6F2EA" stroke={OL} strokeWidth={3} /></g>
  <Cucumber x={180} y={1600} s={0.6} r={40} scratched={1} />
  <Halo x={540} y={1100} r={300} c="#8AE0A0" o={0.15} />
  <g opacity={0.8}><KHead cx={620} cy={1060} s={1.4} t={t} face="sly" look={[-0.6, 0.6]} flip /></g>
</g>;
// 26. "A webbed hand closed around his ankle.": close, green fingers wrap a small ankle.
export const S26: S = ({ t, f }) => {
  const k = eout(clamp(since(f, 'closed') / 12));
  return <g>
    <Sky id="j26" stops={['#3E6E8C', '#1E3A50']} />
    <path d="M 480 -300 L 470 1100 Q 470 1200 560 1210 L 760 1220 Q 800 1180 760 1130 L 600 1090 L 610 -300 Z" fill={SKIN} stroke={OL} strokeWidth={6} />
    <g transform={`translate(540 ${lerp(1500, 1020, k)}) scale(2.6)`}>
      <path d="M -24 300 L -18 30 L 18 30 L 24 300 Z" fill={KG} stroke={OL} strokeWidth={3} />
      <circle cx={0} cy={20} r={30} fill={KG} stroke={OL} strokeWidth={3} />
      {[-1, 0, 1].map((i) => { const d = `M ${i * 14} 0 Q ${i * 50 - k * 30 * i} -40 ${i * 30 - k * 60 * (i === 0 ? 0.6 : i)} ${-60 + k * 20}`; return <g key={i}><path d={d} stroke={OL} strokeWidth={20} fill="none" strokeLinecap="round" /><path d={d} stroke={KG} strokeWidth={13} fill="none" strokeLinecap="round" /></g>; })}
    </g>
    <River y={1380} t={t} seed="j26" top="#3E6E8C" bot="#1E3A50" glint="#F8D8A0" />
  </g>;
};
// 27. "Cold.": Kenta's face, eyes wide, the river light on him.
export const S27: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#2E4A60" />
  {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -300 ${300 + i * 260 + Math.sin(t * 0.1 + i) * 20} q 400 40 800 0 t 800 0`} stroke="#8ACDE0" strokeWidth={10} fill="none" opacity={0.25} />)}
  <Kenta x={540} y={2060} s={2.7} t={t} face="scared" pose={P.stand} look={[0, 1]} />
</g>;
// 28. "Strong as a grown man.": the tug of war: Kenta clings to the rock, the kappa hauls on his leg.
export const S28: S = ({ t }) => <g>
  <Valley t={t} id="j28" water={1000} bank={false} />
  <Boulder x={300} y={1460} s={1.2} />
  <Kenta x={720} y={1380} s={1.0} t={t} face="shout" pose={{ la: [100, 10], ra: [110, 10], ll: [80, 0], rl: [90, 0] }} tilt={-80 + Math.sin(t * 0.6) * 4} />
  <Kappa x={900 + Math.sin(t * 0.6) * 10} y={1600} s={1.2} t={t} flip face="grin" reach={1} bow={0.15} />
  <Water y={1440} t={t} seed="j28b" top="#3E6E8C" />
  <Splash x={700} y={1440} k={(t % 24) / 24} s={1} />
</g>;
// 29. Fact: "In Japan, the cucumber sushi roll...": a lantern-lit sushi counter.
export const S29: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#3A2A24" />
  {[180, 540, 900].map((x, i) => <g key={i}><path d={`M ${x} 300 V 420`} stroke={OL} strokeWidth={4} /><Halo x={x} y={540} r={240} c="#FFB060" o={0.5} /><ellipse cx={x} cy={540} rx={90} ry={120} fill="#E8503A" stroke={OL} strokeWidth={5} />{[0, 1, 2].map((k) => <path key={k} d={`M ${x - 86} ${480 + k * 60} Q ${x} ${470 + k * 60} ${x + 86} ${480 + k * 60}`} stroke="#B8302A" strokeWidth={4} fill="none" />)}<rect x={x - 40} y={410} width={80} height={20} fill="#2A2020" /><rect x={x - 40} y={650} width={80} height={20} fill="#2A2020" /></g>)}
  <rect x={-300} y={1150} width={W + 600} height={1100} fill="#C8986A" stroke={OL} strokeWidth={5} />
  <Maki x={540} y={1320} s={1.15} />
  <g transform="translate(860 1240) rotate(-30)"><rect x={-8} y={-260} width={14} height={300} fill="#E8D8B0" stroke={OL} strokeWidth={3} /><rect x={14} y={-250} width={14} height={300} fill="#E8D8B0" stroke={OL} strokeWidth={3} /></g>
</g>;
// 30. "...is still called kappa maki.": one roll close: the cucumber heart.
export const S30: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#2A2A30" />
  <Halo x={540} y={960} r={560} c="#E8F8C8" o={0.25} />
  <g transform={`translate(540 960) scale(${3.6 + t * 0.004})`}>
    <ellipse cx={0} cy={30} rx={74} ry={30} fill="#1A2A1A" /><rect x={-74} y={-30} width={148} height={60} fill="#1E2E22" stroke={OL} strokeWidth={3} />
    <ellipse cx={0} cy={-30} rx={74} ry={30} fill="#1E2E22" stroke={OL} strokeWidth={3} /><ellipse cx={0} cy={-30} rx={62} ry={24} fill="#F6F4EC" />
    {Array.from({ length: 14 }, (_, k) => <ellipse key={k} cx={-48 + (k % 7) * 16} cy={-40 + Math.floor(k / 7) * 18} rx={6} ry={3.5} fill="#E8E4D8" stroke="#C8C4B8" strokeWidth={0.8} />)}
    <ellipse cx={0} cy={-30} rx={22} ry={11} fill={CUKE} stroke={OL} strokeWidth={2} /><ellipse cx={0} cy={-30} rx={12} ry={6} fill="#C8E8A0" />
  </g>
</g>;
// 31. "Some rivers still have signs warning of kappa.": a yellow kappa sign on a modern riverbank.
export const S31: S = ({ t }) => <g>
  <Sky id="j31" stops={DAY} />
  <Hills y={1000} seed="j31" cols={['#8AA0B0', '#6A9A80']} />
  <Water y={1100} t={t} seed="j31" />
  <path d="M -300 1450 Q 540 1420 1380 1460 L 1380 2200 L -300 2200 Z" fill="#7E9A54" stroke={OL} strokeWidth={3} />
  <rect x={-300} y={1440} width={W + 600} height={20} fill="#A8A8B0" stroke={OL} strokeWidth={3} />
  {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-60 + i * 150} y={1380} width={12} height={70} fill="#A8A8B0" stroke={OL} strokeWidth={2} />)}
  <KappaSign x={440} y={1640} s={1.3} t={t} />
  <Grass y={1700} t={t} n={40} />
</g>;
// 32. "Hana ran down the bank.": she sprints down the terrace edge toward the river.
export const S32: S = ({ t }) => <g>
  <Sky id="j32" stops={EVE} />
  <Water y={820} t={t} seed="j32" />
  <Paddies y={940} t={t} rows={3} sky="#C08AA0" />
  <Hana x={lerp(860, 300, t / 70)} y={lerp(1400, 1560, t / 70)} s={1.0} t={t} face="scared" pose={P.stand} gait={{ mode: 'run', dist: t * 8.3 }} flip />
</g>;
// 33. "Kenta! Bow! Bow to him!": Hana shouting from the bank, hands cupped.
export const S33: S = ({ t }) => <g>
  <Valley t={t} id="j33" water={1100} bank={false} />
  <path d="M -300 1500 Q 540 1440 1380 1520 L 1380 2200 L -300 2200 Z" fill="#6E8A4A" stroke={OL} strokeWidth={3} />
  <Hana x={500} y={2060} s={2.4} t={t} face="shout" pose={{ la: [60, 140], ra: [60, 140] }} look={[1, 0]} />
</g>;
// 34. "Kenta bowed.": side view on the rock: the boy bows to the kappa holding his ankle.
export const S34: S = ({ t, f }) => <g>
  <Valley t={t} id="j34" water={1000} bank={false} />
  <Boulder x={420} y={1520} s={1.4} />
  <Bower x={380} y={1300} s={1.1} a={lerp(0, 60, eout(clamp(since(f, 'bowed') / 16)))} who="kenta" />
  <Kappa x={780} y={1560} s={1.3} t={t} flip face="sly" reach={0.9} />
  <Water y={1460} t={t} seed="j34b" top="#3E6E8C" />
</g>;
// 35. "Low.": ground level, his bow sinks lower, face to the stone.
export const S35: S = ({ t }) => <g>
  <Sky id="j35" stops={EVE} />
  <path d="M -300 1300 Q 540 1260 1380 1300 L 1380 2200 L -300 2200 Z" fill="#7A7882" stroke={OL} strokeWidth={5} />
  <Bower x={300} y={1320} s={2.2} a={lerp(60, 82, eout(clamp(t / 20)))} who="kenta" />
</g>;
// 36. "Right down to the mud.": his forehead touches the wet mud.
export const S36: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#5A4A38" />
  {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={random(`md${i}`) * 1080} cy={1100 + random(`me${i}`) * 900} rx={60} ry={20} fill="#6A5A44" />)}
  <g transform="translate(540 1100) rotate(160)"><circle cx={0} cy={0} r={300} fill={SKIN} stroke={OL} strokeWidth={8} />
    <path d="M -300 0 A 300 300 0 0 1 300 0 Q 0 -80 -300 0 Z" fill="#221E28" stroke={OL} strokeWidth={6} transform="rotate(180)" /></g>
  <ellipse cx={540} cy={1380} rx={260} ry={40} fill="#4A3A2A" />
  {[0, 1, 2].map((i) => <ellipse key={i} cx={400 + i * 140} cy={1400 + (i % 2) * 20} rx={14} ry={8} fill="#8ABCD0" opacity={0.6} />)}
</g>;
// 37. "And the kappa... was polite.": it hesitates, eyes closing, hands pressed together.
export const S37: S = ({ t }) => <g>
  <Sky id="j37" stops={EVE} />
  <Water y={1200} t={t} seed="j37" />
  <Halo x={540} y={1000} r={400} c="#F8D8A0" o={0.3} />
  <KHead cx={520} cy={900} s={2.3} t={t} face={t > 15 ? 'polite' : 'sly'} />
</g>;
// 38. "It bowed back.": side by side in silhouette against the gold: both bowing.
export const S38: S = ({ t, f }) => {
  const k = eout(clamp(since(f, 'bowed', 1) / 16));
  return <g>
    <Sky id="j38" stops={['#C08AA0', '#F8C080', '#FCE8B8']} />
    <Water y={1350} t={t} seed="j38" top="#C08A80" bot="#5A4A6A" />
    <g style={{ filter: "brightness(0.15)" }}><Bower x={330} y={1360} s={1.2} a={78} who="kenta" /><Kappa x={760} y={1360} s={1.3} t={t} flip face="polite" bow={k} spill={k > 0.6 ? 1 : 0} water={1 - k * 0.5} /></g>
  </g>;
};
// 39. "The water spilled from its head.": the dish tips and a silver stream pours out.
export const S39: S = ({ t }) => <g>
  <Sky id="j39" stops={['#2E3A6A', '#5A6AA0']} />
  <g transform="rotate(-50 540 960)"><KHead cx={540} cy={1180} s={2.4} t={t} face="polite" water={Math.max(0, 1 - t / 40)} /></g>
  {Array.from({ length: 16 }, (_, i) => { const k = ((t * 0.04 + i / 16) % 1); return <ellipse key={i} cx={760 + k * 60 + Math.sin(i) * 20} cy={560 + k * 1300} rx={10} ry={16} fill="#9AD8F0" stroke={OL} strokeWidth={2} opacity={1 - k * 0.5} />; })}
  <path d={`M 740 520 Q 800 700 790 1100`} stroke="#9AD8F0" strokeWidth={26 * Math.max(0, 1 - t / 60)} fill="none" strokeLinecap="round" opacity={0.8} />
</g>;
// 40. "No... no, no, no...": weak, it clutches its empty dish, knees buckling.
export const S40: S = ({ t }) => <g>
  <Valley t={t} id="j40" water={1000} bank={false} />
  <Boulder x={540} y={1640} s={1.6} />
  <Kappa x={520} y={1500} s={1.9} t={t} face="panic" water={0} slump={clamp(t / 40)} />
</g>;
// 41. "Its grip went soft.": the webbed fingers slide off the ankle.
export const S41: S = ({ t }) => {
  const k = eout(clamp(t / 30));
  return <g>
    <Sky id="j41" stops={['#3E6E8C', '#1E3A50']} />
    <path d="M 480 -300 L 470 1100 Q 470 1200 560 1210 L 760 1220 Q 800 1180 760 1130 L 600 1090 L 610 -300 Z" fill={SKIN} stroke={OL} strokeWidth={6} transform={`translate(0 ${-k * 200})`} />
    <g transform={`translate(540 ${lerp(1020, 1400, k)}) scale(2.6)`}>
      <path d="M -24 300 L -18 30 L 18 30 L 24 300 Z" fill={KG} stroke={OL} strokeWidth={3} /><circle cx={0} cy={20} r={30} fill={KG} stroke={OL} strokeWidth={3} />
      {[-1, 0, 1].map((i) => { const d = `M ${i * 14} 0 L ${i * 40} -60`; return <g key={i}><path d={d} stroke={OL} strokeWidth={20} fill="none" strokeLinecap="round" /><path d={d} stroke={KG} strokeWidth={13} fill="none" strokeLinecap="round" /></g>; })}
    </g>
    <River y={1380} t={t} seed="j41" top="#3E6E8C" bot="#1E3A50" glint="#F8D8A0" />
  </g>;
};
// 42. "Kenta pulled free.": he tumbles back onto the grass; Hana catches him.
export const S42: S = ({ t }) => <g>
  <Valley t={t} id="j42" water={1000} bank={false} />
  <path d="M -300 1400 Q 540 1340 1380 1420 L 1380 2200 L -300 2200 Z" fill="#6E8A4A" stroke={OL} strokeWidth={3} />
  <Hana x={300} y={1700} s={1.3} t={t} face="shout" pose={{ la: [100, 20], ra: [100, 20] }} look={[1, 0]} />
  <Kenta x={lerp(700, 520, eout(clamp(t / 20)))} y={1660} s={1.3} t={t} face="scared" pose={{ la: [150, 20], ra: [150, 20] }} tilt={lerp(0, -30, eout(clamp(t / 20)))} wet />
</g>;
const throwKeys: [number, number, number, number][] = [[-6, 30, 10, 0], [0, 150, -40, -8], [5, 165, -70, -10], [9, 95, 10, 9], [14, 55, 25, 5], [24, 25, 15, 0]];
const throwAt = (t: number) => { let i = 0; while (i < throwKeys.length - 2 && t > throwKeys[i + 1][0]) i++; const [a, b] = [throwKeys[i], throwKeys[i + 1]]; const k = clamp((t - a[0]) / (b[0] - a[0])), e = k * k * (3 - 2 * k); return [lerp(a[1], b[1], e), lerp(a[2], b[2], e), lerp(a[3], b[3], e)]; };
/** Throw mechanics: wind the arm back and up, weight back; snap it through on the release (t 5..9), weight forward; follow through. */
const throwPose = (t: number) => { const [a, b] = throwAt(t); return { la: [lerp(20, 40, clamp(t / 9)), 30] as [number, number], ra: [a, b] as [number, number] }; };
const throwTilt = (t: number) => throwAt(t)[2];
// 43. "Now Kenta throws a cucumber in the river every summer.": summer again, he throws it, the family behind.
export const S43: S = ({ t }) => {
  const k = clamp((t - 8) / 22), cx = lerp(560, 860, k), cy = lerp(1300, 1500, k * k) - Math.sin(k * Math.PI) * 300;
  return <g>
    <Valley t={t} id="j43" sky={GOLD} water={1100} />
    <Oba x={160} y={1720} s={1.1} t={t} face="smile" pose={P.stand} look={[1, 0]} />
    <Hana x={300} y={1740} s={0.95} t={t} face="smile" pose={P.stand} look={[1, 0]} />
    <Kenta x={480} y={1740} s={1.05} t={t} face="neutral" pose={throwPose(t)} tilt={throwTilt(t)} look={[1, -0.5]} hold={t < 8 ? <Cucumber x={0} y={0} s={0.3} r={-40} /> : null} />
    {k > 0 && k < 1 ? <Cucumber x={cx} y={cy} s={0.35} r={k * 500} /> : null}
    <Splash x={860} y={1500} k={(t - 30) / 20} s={0.8} />
  </g>;
};
// 44. "His name, carved deep.": the cucumber floats, KENTA carved into it.
export const S44: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#4A7A98" />
  {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-300 + ((t * 2 + i * 200) % 1700)} ${300 + i * 220} q 60 -10 120 0`} stroke="#F8D8A0" strokeWidth={6} fill="none" opacity={0.5} />)}
  <Cucumber x={540} y={960 + Math.sin(t * 0.1) * 10} s={2.2} r={Math.sin(t * 0.05) * 4} name="KENTA" />
  <Rings x={540} y={1060} t={t} n={2} s={1.6} />
</g>;
// 45. "But this summer, his cucumber floated back.": at dusk it bumps against the bank, drifting upstream.
export const S45: S = ({ t }) => <g>
  <Sky id="j45" stops={['#1E2A4A', '#3A4A6A', '#7A6A8A']} />
  <Stars t={t} n={20} y1={600} seed="j45" />
  <Water y={900} t={t} seed="j45" top="#2E4A6A" bot="#0E1A2A" />
  <path d="M -300 1500 Q 540 1460 1380 1520 L 1380 2200 L -300 2200 Z" fill="#3A4A34" stroke={OL} strokeWidth={3} />
  <Reeds x={150} y={1520} s={1.5} t={t} c="#22303A" />
  <Cucumber x={lerp(1100, 560, eout(clamp(t / 60)))} y={1450} s={0.8} r={8} />
  <Rings x={lerp(1100, 560, eout(clamp(t / 60)))} y={1470} t={t} n={2} s={0.8} />
  <Motes t={t} n={12} c="#CFF06A" y0={1100} y1={1500} />
</g>;
// 46. "His name was scratched out.": claw marks across KENTA.
export const S46: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#1E2A3A" />
  <Halo x={540} y={960} r={500} c="#8AE0A0" o={0.2} />
  <Cucumber x={540} y={960} s={2.4} name="KENTA" scratched={eout(clamp(t / 20))} />
</g>;
// 47. Loop: only its eyes and dish above the black water, watching the house. "You didn't send me your name..."
export const S47: S = ({ t }) => <g>
  <Sky id="j47" stops={NIGHT} />
  <Stars t={t} n={40} y1={800} seed="j47" />
  <MoonD x={820} y={380} r={60} />
  <Minka x={760} y={900} s={0.3} t={t} lit night />
  <Water y={900} t={t} seed="j47" top="#1E2A4A" bot="#060A14" />
  <KHead cx={420} cy={1360} s={1.6} t={t} face="sly" look={[0.8, -0.4]} />
  <Water y={1480} t={t} seed="j47w" top="#16203A" bot="#060A14" />
  <Rings x={430} y={1490} t={t} n={3} s={1.2} />
</g>;
