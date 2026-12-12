import React from 'react';
import { random } from 'remotion';
import { ShotProps } from '../../engine';
import { OL, W, clamp, lerp, eout, ein, SKIN, Sky, NIGHT, Halo, MoonD, Stars, Motes, Rings, Bubbles, Grass, P } from '../rusalka/kit';
import { LOCH, GREY, HIDE, HIDE2, WEED, WEED2, SILVER, Callum, Isla, Gran, Kelpie, Bens, Fog, Heather, Shingle, Pine, Croft, Hearth, Steel, Print, Loch } from './kit';
import words from './words.json';

// "Don't touch the horse" (Rule Tales #2): the Scottish kelpie. Flat vector storybook, misty teal-violet dusk,
// whitewashed croft and peat-fire interior; silver is the only bright colour (the bridle that saves them).

type S = React.FC<ShotProps>;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
export const since = (f: number, word: string, n = 0) => {
  const hits = (words as { w: string; s: number }[]).filter((x) => norm(x.w) === norm(word));
  const w = hits[Math.min(n, hits.length - 1)];
  return w ? f - Math.round(w.s * 30) : -999;
};
type KPr = React.ComponentProps<typeof Kelpie>;
/** The kelpie placed by the centre of its head. */
const KHead: React.FC<Omit<KPr, 'x' | 'y'> & { cx: number; cy: number }> = ({ cx, cy, s = 1, flip, ...p }) => (
  <Kelpie x={flip ? cx + 330 * s : cx - 330 * s} y={cy + 650 * s} s={s} flip={flip} {...p} />
);
const Glint: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : (
  <path transform={`translate(${x} ${y}) scale(${s * Math.sin(k * Math.PI)})`} d="M 0 -40 L 8 -8 L 40 0 L 8 8 L 0 40 L -8 8 L -40 0 L -8 -8 Z" fill="#FFFFFF" />
);
/** A child's hand (sleeve from the edge) reaching to a point. */
const Hand: React.FC<{ x: number; y: number; from: [number, number]; sleeve?: string; s?: number; open?: boolean }> = ({ x, y, from, sleeve = '#F4EEE2', s = 1, open = true }) => {
  const a = Math.atan2(y - from[1], x - from[0]) * 180 / Math.PI;
  return <g>
    <path d={`M ${from[0]} ${from[1]} L ${x} ${y}`} stroke={OL} strokeWidth={96 * s} strokeLinecap="round" /><path d={`M ${from[0]} ${from[1]} L ${x} ${y}`} stroke={sleeve} strokeWidth={86 * s} strokeLinecap="round" />
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <ellipse cx={30} cy={0} rx={56} ry={44} fill={SKIN} stroke={OL} strokeWidth={5} />
      {[-30, -10, 10, 30].map((fy, i) => <g key={i}><path d={`M 60 ${fy} l ${open ? 58 - Math.abs(fy) * 0.5 : 20} ${fy * 0.25}`} stroke={OL} strokeWidth={26} strokeLinecap="round" /><path d={`M 60 ${fy} l ${open ? 58 - Math.abs(fy) * 0.5 : 20} ${fy * 0.25}`} stroke={SKIN} strokeWidth={17} strokeLinecap="round" /></g>)}
      <path d="M 20 -40 q 30 -40 64 -40" stroke={OL} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M 20 -40 q 30 -40 64 -40" stroke={SKIN} strokeWidth={17} fill="none" strokeLinecap="round" />
    </g>
  </g>;
};
/** Weed tendrils curling round a point (the hand sticking). k grows them. */
const Tendrils: React.FC<{ x: number; y: number; k: number; t: number; s?: number }> = ({ x, y, k, t, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: 6 }, (_, i) => { const a = -150 + i * 50, L = 160 * eout(clamp(k * 1.4 - i * 0.08));
    const d = `M ${Math.cos(a * Math.PI / 180) * 120} ${Math.sin(a * Math.PI / 180) * 120 + 60} q ${Math.sin(t * 0.1 + i) * 30} ${-L * 0.6} ${-Math.cos(a * Math.PI / 180) * L * 0.6} ${-L * 0.4}`;
    return <g key={i}><path d={d} stroke={OL} strokeWidth={16} fill="none" strokeLinecap="round" /><path d={d} stroke={i % 2 ? WEED : WEED2} strokeWidth={10} fill="none" strokeLinecap="round" /></g>; })}</g>
);
const Splash: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
    {Array.from({ length: 9 }, (_, i) => { const a = -150 + i * 15, r = eout(k) * 220; return <ellipse key={i} cx={Math.cos(a * Math.PI / 180) * r} cy={Math.sin(a * Math.PI / 180) * r * 1.2 + k * k * 180} rx={12} ry={18} fill="#E8F2FF" stroke={OL} strokeWidth={2} />; })}
    <path d={`M -90 0 Q -60 ${-120 * Math.sin(k * Math.PI)} -20 -10 Q 0 ${-160 * Math.sin(k * Math.PI)} 20 -10 Q 60 ${-120 * Math.sin(k * Math.PI)} 90 0 Z`} fill="#D8E6F6" stroke={OL} strokeWidth={3} />
  </g>
);
const Shore: React.FC<{ t: number; id: string; loch?: number; shore?: number; fog?: number; bens?: boolean }> = ({ t, id, loch = 1000, shore = 1360, fog = 0.4, bens = true }) => <g>
  <Sky id={id} stops={LOCH} />
  {bens ? <Bens y={loch - 120} seed={id} /> : null}
  <Loch y={loch} t={t} seed={id} />
  <Fog t={t} y={loch - 40} o={fog} seed={id} />
  <Shingle y={shore} seed={id} />
</g>;

// ---------------------------------------------------------------- shots
// 1. Hook: the kelpie's head bows out of the fog toward you, bridle glinting. "Climb on, little one..."
export const S1: S = ({ t }) => <g>
  <Sky id="k1" stops={LOCH} />
  <Fog t={t} y={900} o={0.55} n={6} seed="k1" spread={900} />
  <Halo x={560} y={820} r={520} c="#BFD0E8" o={0.3} />
  <KHead cx={520} cy={860 + eout(clamp(t / 40)) * 60} s={2.4} t={t} nod={lerp(-6, 14, eout(clamp(t / 50)))} eye="kind" shine={0.4} />
  <Fog t={t} y={1500} o={0.5} n={4} seed="k1b" spread={300} />
</g>;
// 2. "I'll carry you home": side view on the shore, the horse kneels and offers its back.
export const S2: S = ({ t }) => <g>
  <Shore t={t} id="k2" />
  <Kelpie x={350} y={1560} s={0.9} t={t} kneel={eout(clamp(t / 30))} nod={20} />
  <Heather y={1720} t={t} n={9} seed="k2" />
</g>;
// 3. "If a black horse by the loch...": wide Highland loch at dusk, a tiny black horse at the water's edge.
export const S3: S = ({ t }) => <g>
  <Sky id="k3" stops={LOCH} />
  <Bens y={980} seed="k3" h={520} />
  <Loch y={1040} t={t} seed="k3" />
  <Fog t={t} y={1000} o={0.35} seed="k3" />
  <path d="M -300 1400 Q 300 1300 1380 1380 L 1380 2200 L -300 2200 Z" fill="#4A5A44" stroke={OL} strokeWidth={3} />
  <Pine x={120} y={1420} s={1.1} t={t} />
  <Pine x={250} y={1400} s={0.8} t={t} seed="p2" />
  <Kelpie x={700} y={1330} s={0.18} t={t} nod={15} />
  <Heather y={1600} t={t} n={12} s={1.3} seed="k3h" />
</g>;
// 4. "...ever says that": over a child's shoulder, the horse waits, kneeling.
export const S4: S = ({ t }) => <g>
  <Shore t={t} id="k4" fog={0.5} />
  <Kelpie x={640} y={1480} s={0.75} t={t} kneel={1} nod={24} flip />
  <g opacity={1}><Callum x={300} y={2400} s={2.2} t={t} face="neutral" pose={P.stand} /></g>
  <path d="M 300 1260 m -140 0 a 140 150 0 1 0 280 0 a 140 150 0 1 0 -280 0" fill="#C8642A" stroke={OL} strokeWidth={4} opacity={0} />
</g>;
// 5. "don't touch it": a small hand stops just short of black hide.
export const S5: S = ({ t }) => {
  const k = eout(clamp(t / 18));
  return <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={HIDE} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M -300 ${300 + i * 160} Q 540 ${250 + i * 160 + Math.sin(i) * 40} 1380 ${300 + i * 160}`} stroke={HIDE2} strokeWidth={30} fill="none" opacity={0.6} />)}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${200 + i * 200} ${500 + i * 120} q 6 20 0 36`} stroke="#CFEFFF" strokeWidth={5} fill="none" opacity={0.6} />)}
    <Hand x={lerp(-100, 470, k)} y={lerp(1300, 1000, k)} from={[-400, 1500]} s={1.6} sleeve="#36466A" />
    <path d="M 690 840 L 690 1160" stroke="#E04A4A" strokeWidth={8} strokeDasharray="20 14" opacity={k} />
  </g>;
};
// 6. "Not the mane.": the mane close: strands of black-green weed, dripping.
export const S6: S = ({ t }) => <g>
  <Sky id="k6" stops={['#2A2E4A', '#3E4468', '#5E5A7E']} />
  <KHead cx={700} cy={900} s={3.1} t={t} nod={-10} bridle={false} />
  <Motes t={t} n={10} c="#CFEFFF" />
</g>;
// 7. "Not once.": its eye opens, pale and glowing.
export const S7: S = ({ t }) => <g>
  <Sky id="k7" stops={['#141826', '#1C2030']} />
  <KHead cx={738} cy={1189} s={5.2} t={t} eye={t > 8 ? 'glow' : 'kind'} bridle={false} />
</g>;
// 8. "It's a kelpie.": it rears on the shore, weed mane flying, the loch behind.
export const S8: S = ({ t }) => <g>
  <Shore t={t} id="k8" fog={0.3} />
  <Halo x={540} y={900} r={600} c="#BFD0E8" o={0.25} />
  <Kelpie x={430} y={1580} s={1.05} t={t} rear={eout(clamp(t / 20))} mouth={0.6} eye="glow" />
  <Splash x={300} y={1560} k={(t - 4) / 30} s={1.2} />
</g>;
// 9. "Touch it, and your hand sticks fast.": weed curls round the fingers.
export const S9: S = ({ t, f }) => {
  const k = clamp(since(f, 'sticks') / 20);
  return <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={HIDE} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M -300 ${300 + i * 160} Q 540 ${250 + i * 160 + Math.cos(i) * 40} 1380 ${300 + i * 160}`} stroke={HIDE2} strokeWidth={30} fill="none" opacity={0.6} />)}
    <Hand x={500} y={960} from={[-300, 1400]} s={1.7} sleeve="#F4EEE2" />
    <Tendrils x={620} y={900} k={k} t={t} s={1.5} />
  </g>;
};
// 10. "Then it runs into the deep water.": it gallops into the loch, spray everywhere.
export const S10: S = ({ t }) => <g>
  <Sky id="k10" stops={LOCH} />
  <Bens y={860} seed="k10" />
  <Loch y={980} t={t} seed="k10" />
  <g><clipPath id="c10"><rect x={-300} y={-300} width={W + 600} height={1640 + Math.max(0, t - 30) * 3} /></clipPath>
    <g clipPath="url(#c10)"><Kelpie x={lerp(200, 760, t / 80)} y={1500 + Math.max(0, t - 30) * 4} s={0.8} t={t} walk={t * 0.45} eye="glow" /></g></g>
  <Splash x={lerp(200, 760, t / 80) + 120} y={1480} k={(t % 20) / 20} s={1.4} />
  <Shingle y={1600} seed="k10" />
</g>;
// 11. "Stay off the shore, Callum.": Gran at the croft door, finger up, grey day.
export const S11: S = ({ t }) => <g>
  <Sky id="k11" stops={GREY} />
  <Bens y={900} seed="k11" cols={['#9AA0B4', '#7E8AA0']} />
  <Croft x={600} y={1300} s={1.1} t={t} door={0.7} />
  <path d="M -300 1290 L 1380 1290 L 1380 2200 L -300 2200 Z" fill="#6E8A54" stroke={OL} strokeWidth={3} />
  <Gran x={330} y={1560} s={1.35} t={t} face="stern" pose={P.finger} look={[1, 0]} />
  <Callum x={790} y={1580} s={0.95} t={t} face="neutral" pose={P.stand} look={[-1, -0.5]} />
  <Heather y={1700} t={t} n={8} seed="k11" />
</g>;
// 12. "If he comes... grab the bridle.": Gran close by the window, her fist closing hard.
export const S12: S = ({ t }) => {
  const k = eout(clamp((t - 20) / 14));
  return <g>
    <Hearth t={t} bridle={false} y={1500} />
    <Gran x={480} y={2350} s={2.6} t={t} face="stern" pose={{ la: [8, 6], ra: [lerp(110, 120, k), lerp(60, 90, k)] }} look={[0.4, 0]} />
  </g>;
};
// 13. "Never the mane.": Callum nods, serious; freckles, rain-grey light.
export const S13: S = ({ t }) => <g>
  <Sky id="k13" stops={GREY} />
  <Croft x={540} y={1500} s={1.5} t={t} />
  <Callum x={540} y={2020 + Math.max(0, Math.sin(t * 0.25)) * 14} s={2.6} t={t} face="stern" pose={P.stand} look={[-0.5, 0]} />
</g>;
// 14. "But the fog came down fast...": a fog wall pours over the hills into the loch.
export const S14: S = ({ t }) => <g>
  <Sky id="k14" stops={['#5A5E7E', '#8A88A0', '#C4B4B4']} />
  <Bens y={1000} seed="k14" h={560} />
  <Loch y={1080} t={t} seed="k14" />
  {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-200 + i * 260} cy={lerp(500, 1050, clamp(t / 90)) + (i % 2) * 60} rx={340} ry={160} fill="#E8EAF0" opacity={0.6} filter="url(#gsB48)" />)}
  <Fog t={t} y={1150} o={0.6} n={6} seed="k14" spread={200} />
  <Pine x={940} y={1500} s={1.2} t={t} c="#3A5048" />
</g>;
// 15. "Callum and his little sister...": two small children on the shore, lost in white.
export const S15: S = ({ t }) => <g>
  <Shore t={t} id="k15" fog={0.7} />
  <Fog t={t} y={1300} o={0.6} n={6} seed="k15b" spread={500} />
  <Callum x={460} y={1520} s={0.7} t={t} face="scared" pose={{ la: [8, 6], ra: [40, 0] }} look={[-1, 0]} />
  <Isla x={580} y={1530} s={0.6} t={t} face="sad" pose={{ la: [40, 0], ra: [8, 6] }} look={[1, 0]} />
  <Fog t={t} y={1600} o={0.5} n={4} seed="k15c" spread={200} />
</g>;
// 16. "...Isla were lost on the shore.": behind them, holding hands, facing the grey loch.
export const S16: S = ({ t }) => <g>
  <Sky id="k16" stops={['#4A5070', '#7E7E9A', '#B4A8B0']} />
  <Loch y={980} t={t} seed="k16" />
  <Fog t={t} y={950} o={0.7} n={7} seed="k16" spread={400} />
  <Shingle y={1420} seed="k16" />
  <g transform="translate(400 1900) scale(1.9)"><path d="M -60 0 L -50 -300 Q 0 -340 50 -300 L 60 0 Z" fill="#36466A" stroke={OL} strokeWidth={3} /><circle cx={0} cy={-350} r={58} fill="#C8642A" stroke={OL} strokeWidth={3} /></g>
  <g transform="translate(660 1900) scale(1.6)"><path d="M -70 0 L -46 -280 Q 0 -310 46 -280 L 70 0 Z" fill="#2E6A4A" stroke={OL} strokeWidth={3} /><circle cx={0} cy={-330} r={58} fill="#D8783A" stroke={OL} strokeWidth={3} /></g>
  <path d="M 490 1540 Q 530 1580 580 1550" stroke={OL} strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M 490 1540 Q 530 1580 580 1550" stroke={SKIN} strokeWidth={22} fill="none" strokeLinecap="round" />
</g>;
// 17. "I'm so tired, Callum.": Isla close, cold and sad.
export const S17: S = ({ t }) => <g>
  <Sky id="k17" stops={['#5A5E7E', '#8A88A0', '#C4B4B4']} />
  <Fog t={t} y={900} o={0.6} n={6} seed="k17" spread={900} />
  <Isla x={540} y={2000} s={2.7} t={t} face="sad" pose={{ la: [20, 140], ra: [20, 140] }} look={[0.6, 0.4]} />
</g>;
// 18. "My feet hurt.": small wet shoes on sharp shingle.
export const S18: S = ({ t }) => <g>
  <Shingle y={300} seed="k18" n={80} />
  {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * 150} ${1150 + (sd > 0 ? Math.max(0, Math.sin(t * 0.12)) * -30 : 0)})`}>
    <path d="M -46 -700 L -40 -60 L 40 -60 L 46 -700 Z" fill={SKIN} stroke={OL} strokeWidth={5} />
    <path d="M -50 -700 L 50 -700 L 54 -560 L -54 -560 Z" fill="#2E6A4A" stroke={OL} strokeWidth={5} />
    <path d="M -60 -70 Q -70 30 0 40 Q 110 40 120 0 Q 110 -60 40 -70 Z" fill="#6A3A2A" stroke={OL} strokeWidth={5} />
    <path d="M -64 20 Q 30 50 120 4" stroke="#3A2016" strokeWidth={10} fill="none" />
  </g>)}
  {[0, 1, 2].map((i) => <ellipse key={i} cx={420 + i * 120} cy={1220} rx={30} ry={8} fill="#8ABCD0" opacity={0.5} />)}
</g>;
// 19. "Then they heard hooves.": both turn sharply toward the fog.
export const S19: S = ({ t }) => <g>
  <Shore t={t} id="k19" fog={0.6} />
  <Callum x={380} y={1700} s={1.35} t={t} face="scared" pose={{ la: [60, 40], ra: [8, 6] }} look={[-1, 0]} flip />
  <Isla x={660} y={1720} s={1.15} t={t} face="scared" pose={P.cheeks} look={[-1, 0]} flip />
  <Fog t={t} y={1100} o={0.5} n={4} seed="k19b" spread={300} />
</g>;
// 20. "Wet hooves.": a black hoof steps into the shallows, water ringing out.
export const S20: S = ({ t }) => {
  const k = eout(clamp(t / 14));
  return <g>
    <Sky id="k20" stops={['#3E4468', '#6E6A8A']} />
    <Loch y={800} t={t} seed="k20" top="#5A6088" />
    <g transform={`translate(560 ${lerp(860, 1280, k)})`}>
      <path d="M -60 -1400 L -50 -100 L 60 -100 L 70 -1400 Z" fill={HIDE} stroke={OL} strokeWidth={6} />
      <path d="M -70 -150 Q 0 -190 80 -150 L 70 -100 L -60 -100 Z" fill="#141826" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-40 + i * 40} -230 q ${Math.sin(t * 0.1 + i) * 10} 60 -6 120`} stroke={WEED2} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      <path d="M -90 -100 L 100 -100 L 110 0 L -100 0 Z" fill="#3A3A44" stroke={OL} strokeWidth={6} />
    </g>
    <Rings x={560} y={1290} t={Math.max(0, t - 12)} n={4} s={1.6} />
    <Splash x={560} y={1280} k={(t - 12) / 20} s={1.6} />
    <Loch y={1290} t={t} seed="k20b" top="#4A5078" ripples={6} />
  </g>;
};
// 21. "A black horse stood in the fog.": a dark shape, then the pale eyes.
export const S21: S = ({ t }) => <g>
  <Sky id="k21" stops={['#4A5070', '#7E7E9A', '#B4A8B0']} />
  <Loch y={1100} t={t} seed="k21" />
  <Kelpie x={430} y={1500} s={1.05} t={t} o={0.85} eye="glow" nod={6} />
  <Fog t={t} y={1100} o={0.65} n={8} seed="k21" spread={900} />
  <Shingle y={1520} seed="k21" />
</g>;
// 22. "Its mane was dripping.": low angle up its neck, drips falling toward us.
export const S22: S = ({ t }) => <g>
  <Sky id="k22" stops={['#3E4468', '#6E6A8A', '#9A8A9E']} />
  <g transform="rotate(-12 540 960)"><KHead cx={640} cy={520} s={2.2} t={t} nod={-24} eye="glow" bridle={false} /></g>
  {Array.from({ length: 8 }, (_, i) => { const k = ((t * 0.03 + i / 8) % 1); return <ellipse key={i} cx={200 + random(`dp${i}`) * 700} cy={700 + k * 1300} rx={9 + k * 10} ry={14 + k * 16} fill="#CFEFFF" stroke={OL} strokeWidth={2} opacity={1 - k * 0.5} />; })}
</g>;
// 23. "Weeds, not hair.": one strand close: pondweed, a tiny snail shell, a drop.
export const S23: S = ({ t }) => <g>
  <Sky id="k23" stops={['#1C2030', '#2E3A4E']} />
  <Halo x={540} y={900} r={500} c="#6AA088" o={0.25} />
  {Array.from({ length: 5 }, (_, i) => { const sw = Math.sin(t * 0.05 + i) * 30, x = 260 + i * 140, d = `M ${x} -100 C ${x + sw} 400 ${x - sw} 900 ${x + sw * 0.6} 1500`;
    return <g key={i}><path d={d} stroke={OL} strokeWidth={60} fill="none" strokeLinecap="round" /><path d={d} stroke={i % 2 ? WEED : WEED2} strokeWidth={48} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((j) => <ellipse key={j} cx={x + sw * 0.3 + (j % 2 ? 40 : -40)} cy={200 + j * 300 + i * 30} rx={44} ry={18} fill={WEED2} stroke={OL} strokeWidth={3} transform={`rotate(${j % 2 ? 30 : -30} ${x + sw * 0.3 + (j % 2 ? 40 : -40)} ${200 + j * 300 + i * 30})`} />)}</g>; })}
  <g transform="translate(560 860)"><circle cx={0} cy={0} r={40} fill="#C8B490" stroke={OL} strokeWidth={4} /><path d="M 0 0 m -24 0 a 24 24 0 1 1 24 24 a 14 14 0 1 1 -10 -14" stroke={OL} strokeWidth={3} fill="none" /></g>
  <ellipse cx={600} cy={1400 + ((t * 4) % 300)} rx={14} ry={22} fill="#CFEFFF" stroke={OL} strokeWidth={2} />
</g>;
// 24. "Climb on, little one...": it lowers its head gently to Isla.
export const S24: S = ({ t }) => <g>
  <Shore t={t} id="k24" fog={0.45} shore={1300} />
  <Kelpie x={580} y={1640} s={1.1} t={t} nod={lerp(0, 34, eout(clamp(t / 40)))} kneel={0.4} flip />
  <Isla x={210} y={1700} s={1.15} t={t} face="confused" pose={P.stand} look={[1, -0.5]} />
</g>;
// 25. "I'll carry you home.": Callum, suspicious, frowns at it.
export const S25: S = ({ t }) => <g>
  <Sky id="k25" stops={LOCH} />
  <Fog t={t} y={700} o={0.5} n={5} seed="k25" spread={800} />
  <Kelpie x={1240} y={1660} s={1.2} t={t} flip o={0.9} />
  <Callum x={400} y={2120} s={2.6} t={t} face="stern" pose={P.stand} look={[1, 0]} />
</g>;
// 26. "Oh... he's lovely!": Isla lights up, hands clasped.
export const S26: S = ({ t }) => <g>
  <Sky id="k26" stops={['#6E6A8A', '#B4949E', '#DCB8A8']} />
  <Halo x={540} y={800} r={600} c="#FFE0C0" o={0.4} />
  <Isla x={540} y={2030} s={2.7} t={t} face="smile" pose={{ la: [40, 110], ra: [40, 110] }} look={[0.8, -0.2]} />
  <Motes t={t} n={10} c="#FFE7C0" />
</g>;
// 27. "Isla touched his nose.": her hand on its velvet nose, close.
export const S27: S = ({ t }) => {
  const k = eout(clamp(t / 20));
  return <g>
    <Sky id="k27" stops={LOCH} />
    <Fog t={t} y={800} o={0.5} n={5} seed="k27" spread={800} />
    <KHead cx={720} cy={700} s={2.3} t={t} nod={30} flip />
    <Hand x={lerp(-60, 430, k)} y={lerp(1500, 1140, k)} from={[-300, 1700]} s={1.3} sleeve="#F4EEE2" />
  </g>;
};
// 28. "And her hand stuck.": weed grips her fingers; she pulls, it doesn't give.
export const S28: S = ({ t }) => {
  const k = clamp(t / 20), pull = Math.sin(t * 0.5) * 12;
  return <g>
    <Sky id="k28" stops={['#262A4A', '#3E4468', '#5E5A7E']} />
    <KHead cx={760} cy={740} s={2.3} t={t} nod={30} flip eye="glow" />
    <Hand x={440 + pull} y={1130} from={[-300 + pull, 1650]} s={1.3} sleeve="#F4EEE2" />
    <Tendrils x={480} y={1110} k={k} t={t} s={1.1} />
  </g>;
};
// 29. "Callum! I can't let go!": Isla screams, dragged, heels in the shingle.
export const S29: S = ({ t }) => <g>
  <Shore t={t} id="k29" fog={0.35} shore={1300} />
  <Kelpie x={660} y={1620} s={0.95} t={t} flip walk={t * 0.15} eye="glow" nod={14} />
  <Isla x={330} y={1660} s={1.2} t={t} face="shout" pose={{ la: [20, 30], ra: [80, 0], lean: -14 }} look={[1, 0]} />
  {[0, 1, 2].map((i) => <ellipse key={i} cx={280 + i * 30} cy={1680} rx={20} ry={8} fill="#5A565E" opacity={0.6} />)}
</g>;
// 30. "The horse turned to the water.": wide, from the water: the horse walks into the loch, a small girl beside its head.
export const S30: S = ({ t }) => <g>
  <Sky id="k30" stops={LOCH} />
  <Bens y={900} seed="k30" />
  <Shingle y={1100} seed="k30" />
  <Kelpie x={lerp(380, 520, t / 70)} y={1380} s={0.62} t={t} walk={t * 0.2} eye="glow" nod={10} />
  <Isla x={lerp(620, 760, t / 70)} y={1400} s={0.5} t={t} face="shout" pose={{ la: [20, 30], ra: [100, 0] }} flip run={t * 0.2} />
  <Loch y={1420} t={t} seed="k30" top="#3E4468" />
</g>;
// 31. "One step.": top-down on wet sand: hoof prints and small shoe prints dragged toward the water.
export const S31: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#8A8278" />
  {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={random(`ws${i}`) * 1080} cy={random(`wy${i}`) * 1920} rx={16 + random(`wr${i}`) * 20} ry={10} fill="#7A7268" />)}
  <path d={`M -300 ${300 + Math.sin(t * 0.08) * 30} Q 540 ${360 + Math.sin(t * 0.08) * 30} 1380 ${300 + Math.sin(t * 0.08) * 30} L 1380 -300 L -300 -300 Z`} fill="#4A5078" stroke="#E8EEF8" strokeWidth={8} />
  {Array.from({ length: 6 }, (_, i) => <Print key={i} x={460 + (i % 2) * 60} y={1700 - i * 230} s={1.5} r={180} o={clamp((t / 3) - (5 - i) * 0.6)} />)}
  {Array.from({ length: 7 }, (_, i) => <Print key={i} x={720 + (i % 2) * 34 + i * 8} y={1760 - i * 200} s={1.2} r={170} kind="shoe" o={clamp((t / 3) - (6 - i) * 0.5)} />)}
  <path d="M 720 1760 Q 760 1200 780 500" stroke="#6A6258" strokeWidth={16} fill="none" strokeDasharray="30 20" opacity={0.6} />
</g>;
// 32. "Two.": at water level, Isla's legs in the black water up to the knees.
export const S32: S = ({ t }) => <g>
  <Sky id="k32" stops={['#2A2E4A', '#4A4A70']} />
  <Fog t={t} y={700} o={0.4} n={5} seed="k32" spread={600} />
  <g transform="translate(540 1000)">{[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 90} 0)`}><path d="M -40 -600 L -36 400 L 36 400 L 40 -600 Z" fill={SKIN} stroke={OL} strokeWidth={5} /></g>)}
    <path d="M -230 -700 L 230 -700 L 260 -300 Q 0 -260 -260 -300 Z" fill="#2E6A4A" stroke={OL} strokeWidth={5} /></g>
  <Loch y={1180} t={t} seed="k32" top="#2A2E4E" bot="#0C0E1C" />
  <Rings x={450} y={1190} t={t} n={3} s={0.9} /><Rings x={630} y={1190} t={t + 20} n={3} s={0.9} />
</g>;
// 33. "The loch was black and cold.": under the surface, darkness, the girl's legs pale above, weed reaching.
export const S33: S = ({ t }) => <g>
  <Sky id="k33" stops={['#2A3E5A', '#16223A', '#080C18']} />
  <rect x={-300} y={-300} width={W + 600} height={500} fill="#6A7A98" />
  <path d="M -300 200 H 1380" stroke="#C8D8F0" strokeWidth={5} />
  {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 80} 200 L ${540 + sd * 80} ${520 + Math.sin(t * 0.1 + sd) * 10}`} stroke={OL} strokeWidth={66} strokeLinecap="round" />)}
  {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 80} 200 L ${540 + sd * 80} ${520 + Math.sin(t * 0.1 + sd) * 10}`} stroke={SKIN} strokeWidth={56} strokeLinecap="round" />)}
  {Array.from({ length: 9 }, (_, i) => { const x = 60 + i * 120, h = 600 + random(`uw${i}`) * 500, sw = Math.sin(t * 0.04 + i) * 40;
    return <path key={i} d={`M ${x} 2000 Q ${x + sw} ${2000 - h / 2} ${x + sw * 1.5 + (540 - x) * 0.3} ${2000 - h}`} stroke={i % 2 ? WEED : '#1E3A2E'} strokeWidth={22} fill="none" strokeLinecap="round" />; })}
  <Bubbles x={540} y={520} t={t} n={8} h={300} />
</g>;
// 34. Fact: "In Falkirk, in Scotland...": the two steel horse heads at dusk beside the canal.
export const S34: S = ({ t }) => <g>
  <Sky id="k34" stops={['#2A2E5A', '#5A5A8A', '#C88A8A', '#F2B888']} />
  <Stars t={t} n={20} y1={500} seed="k34" />
  <Steel x={330} y={1420} s={0.75} glow={0.6} />
  <Steel x={760} y={1420} s={0.62} down glow={0.6} />
  <rect x={-300} y={1420} width={W + 600} height={180} fill="#3E4468" stroke={OL} strokeWidth={3} />
  <path d="M -300 1440 H 1380" stroke="#F2B888" strokeWidth={6} opacity={0.5} />
  <path d="M -300 1600 L 1380 1600 L 1380 2200 L -300 2200 Z" fill="#3A4A3A" stroke={OL} strokeWidth={3} />
</g>;
// 35. "...two steel kelpie heads": close on the steel plates of one face, lights glinting.
export const S35: S = ({ t }) => <g>
  <Sky id="k35" stops={['#2A2E5A', '#5A5A8A', '#9A7A9A']} />
  <Steel x={260} y={2900} s={2.6} glow={0.4} />
  {[0, 1, 2].map((i) => <Glint key={i} x={420 + i * 140} y={900 + i * 160} k={((t + i * 12) % 40) / 20} s={1} />)}
</g>;
// 36. "...thirty metres tall.": a tiny person at the foot of a head, a height line.
export const S36: S = ({ t }) => <g>
  <Sky id="k36" stops={['#C88A8A', '#F2B888', '#F8D8B0']} />
  <Steel x={480} y={1560} s={1.0} />
  <path d="M 0 1560 L 1380 1560 L 1380 2200 L -300 2200 L -300 1560 Z" fill="#5A6A4A" stroke={OL} strokeWidth={3} />
  <Callum x={760} y={1560} s={0.12} t={t} face="neutral" pose={P.stand} />
  <g opacity={clamp(t / 10)}><path d={`M 880 1560 L 880 ${1560 - 1010 * eout(clamp(t / 30))}`} stroke="#FFFFFF" strokeWidth={6} /><path d="M 860 1560 H 900 M 860 550 H 900" stroke="#FFFFFF" strokeWidth={6} /></g>
</g>;
// 37. "People still tell children...": a mother pulls her child back from the shore.
export const S37: S = ({ t }) => <g>
  <Shore t={t} id="k37" fog={0.3} />
  <Gran x={360} y={1640} s={1.2} t={t} face="stern" pose={{ la: [8, 6], ra: [80, 20] }} look={[1, 0]} pal={{ top: '#6A4A5A', dress: '#4A3A4A', trim: '#D8CFBF' }} />
  <Callum x={600} y={1660} s={0.9} t={t} face="sad" pose={{ la: [80, 20], ra: [8, 6] }} look={[1, 0]} pal={{ hair: '#3A2A20', hair2: '#2A1A14', top: '#7A5A3A' }} freckles={false} flip />
</g>;
// 38. "...to keep off lonely shores.": an empty shore and one small shoe at the water's edge.
export const S38: S = ({ t }) => <g>
  <Shore t={t} id="k38" fog={0.55} shore={1250} />
  <Fog t={t} y={1200} o={0.4} n={4} seed="k38" spread={300} />
  <g transform="translate(560 1420) rotate(-10)"><path d="M -60 -10 Q -70 50 0 56 Q 110 56 120 20 Q 110 -40 40 -46 Z" fill="#6A3A2A" stroke={OL} strokeWidth={5} /><path d="M -64 40 Q 30 66 120 24" stroke="#3A2016" strokeWidth={10} fill="none" /></g>
  <Rings x={560} y={1290} t={t} n={2} s={1} />
</g>;
// 39. "Callum remembered.": Callum close, determined; Gran's warning glows in the fog behind him.
export const S39: S = ({ t }) => <g>
  <Sky id="k39" stops={['#2A2E4A', '#4A4A70', '#7A6A8A']} />
  <g opacity={0.35 * clamp(t / 20)}><Gran x={620} y={1580} s={1.5} t={t} face="stern" pose={P.finger} /></g>
  <Fog t={t} y={900} o={0.4} n={5} seed="k39" spread={700} />
  <Callum x={420} y={2080} s={2.7} t={t} face="stern" pose={P.stand} look={[1, 0]} />
</g>;
// 40. "Not the mane.": his hand passes over the weed mane without touching.
export const S40: S = ({ t }) => {
  const k = eout(clamp(t / 30));
  return <g>
    <Sky id="k40" stops={['#1C2030', '#2E3A4E']} />
    <KHead cx={480} cy={860} s={2.6} t={t} nod={8} eye="glow" bridle={false} />
    <Hand x={lerp(80, 620, k)} y={lerp(500, 420, k)} from={[-400, 300]} s={1.2} sleeve="#36466A" />
  </g>;
};
// 41. "The bridle.": the weed parts on its cheek, something silver underneath.
export const S41: S = ({ t }) => <g>
  <Sky id="k41" stops={['#1C2030', '#2E3A4E']} />
  <KHead cx={420} cy={980} s={3.4} t={t} nod={4} eye="glow" shine={clamp(t / 15)} />
</g>;
// 42. "A silver bridle,": the silver reflected in Callum's wide eyes.
export const S42: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill={SKIN} />
  {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * 230} 900)`}>
    <ellipse cx={0} cy={0} rx={170} ry={120} fill="#FFFFFF" stroke={OL} strokeWidth={8} />
    <circle cx={0} cy={0} r={92} fill="#4A6A8A" stroke={OL} strokeWidth={6} /><circle cx={0} cy={0} r={44} fill="#0A0C12" />
    <path d="M -30 -10 Q 0 -50 30 -10 Q 20 30 -10 24" stroke={SILVER} strokeWidth={8} fill="none" /><circle cx={30} cy={-32} r={14} fill="#FFFFFF" />
    <path d={`M -190 -170 L 190 -170`} stroke="#A04A1E" strokeWidth={26} strokeLinecap="round" transform={`rotate(${sd * -8})`} />
  </g>)}
  {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={300 + (i % 6) * 90} cy={1150 + Math.floor(i / 6) * 40} r={7} fill="#B0623A" opacity={0.6} />)}
</g>;
// 43. "...shining under the weeds.": the bridle ring close, glinting through the strands.
export const S43: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill={HIDE} />
  {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -300 ${200 + i * 220} Q 540 ${160 + i * 220} 1380 ${220 + i * 220}`} stroke={HIDE2} strokeWidth={40} fill="none" opacity={0.5} />)}
  <Halo x={540} y={950} r={460} c="#F2F6FF" o={0.6} />
  <path d="M 120 400 L 520 820" stroke={OL} strokeWidth={60} /><path d="M 120 400 L 520 820" stroke={SILVER} strokeWidth={42} />
  <circle cx={600} cy={920} r={130} fill="none" stroke={OL} strokeWidth={60} /><circle cx={600} cy={920} r={130} fill="none" stroke={SILVER} strokeWidth={42} />
  <path d="M 520 880 Q 560 830 640 840" stroke="#FFFFFF" strokeWidth={10} fill="none" />
  {Array.from({ length: 6 }, (_, i) => { const x = 300 + i * 110, sw = Math.sin(t * 0.06 + i) * 40; const d = `M ${x} 300 Q ${x + sw} 900 ${x - sw} 1500`; return <g key={i}><path d={d} stroke={OL} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={d} stroke={i % 2 ? WEED : WEED2} strokeWidth={24} fill="none" strokeLinecap="round" /></g>; })}
  <Glint x={700} y={830} k={(t % 30) / 18} s={1.6} />
</g>;
// 44. "Let her GO!": Callum leaps, shouting, arm out.
export const S44: S = ({ t }) => <g>
  <Sky id="k44" stops={LOCH} />
  <Loch y={1300} t={t} seed="k44" />
  {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-100 + i * 40} ${700 + i * 70} h -260`} stroke="#FFFFFF" strokeWidth={6} opacity={0.3} />)}
  <g transform={`translate(0 ${-Math.sin(clamp(t / 30) * Math.PI) * 120})`}><Callum x={540} y={1900} s={1.8} t={t} face="shout" pose={{ la: [40, 40], ra: [150, 0], ll: [40, 60], rl: [-20, 30], lean: 14 }} look={[1, -0.5]} /></g>
</g>;
// 45. "He grabbed it.": his fist closes round the silver ring.
export const S45: S = ({ t }) => {
  const k = eout(clamp(t / 10));
  return <g>
    <rect x={-300} y={-300} width={W + 600} height={2500} fill={HIDE} />
    <Halo x={600} y={920} r={560} c="#F2F6FF" o={0.55} />
    <circle cx={600} cy={920} r={130} fill="none" stroke={OL} strokeWidth={60} /><circle cx={600} cy={920} r={130} fill="none" stroke={SILVER} strokeWidth={42} />
    <g transform={`translate(${lerp(-200, 470, k)} ${lerp(1300, 1000, k)})`}>
      <path d="M -900 300 L 0 0" stroke={OL} strokeWidth={170} strokeLinecap="round" /><path d="M -900 300 L 0 0" stroke="#36466A" strokeWidth={156} strokeLinecap="round" />
      <ellipse cx={90} cy={-30} rx={140} ry={110} fill={SKIN} stroke={OL} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${140 + i * 4} ${-110 + i * 50} q 60 0 50 40`} stroke={OL} strokeWidth={44} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${140 + i * 4} ${-110 + i * 50} q 60 0 50 40`} stroke={SKIN} strokeWidth={32} fill="none" strokeLinecap="round" />)}
    </g>
    {t > 8 ? [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${600 + Math.cos(i) * 220} ${920 + Math.sin(i) * 220} l ${Math.cos(i) * 80} ${Math.sin(i) * 80}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={clamp(1 - (t - 8) / 20)} />) : null}
  </g>;
};
// 46. "The kelpie froze.": the horse stiff, eyes wide, the mane hanging limp; Callum holds the rein.
export const S46: S = ({ t }) => <g>
  <Shore t={t} id="k46" fog={0.3} />
  <Kelpie x={640} y={1560} s={1.0} t={0} flip eye="glow" shine={0.8} nod={-4} />
  <Callum x={270} y={1620} s={1.15} t={t} face="shout" pose={{ la: [8, 6], ra: [100, 0], lean: -10 }} look={[1, 0]} />
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#BFD0E8" opacity={0.12} />
</g>;
// 47. "Isla's hand came free.": she tumbles back onto the shingle.
export const S47: S = ({ t }) => <g>
  <Shingle y={200} seed="k47" n={70} />
  <Isla x={640} y={1560} s={1.6} t={t} face="scared" pose={{ la: [150, 30], ra: [150, 30], ll: [60, 20], rl: [40, 40] }} tilt={lerp(0, -32, eout(clamp(t / 16)))} />
  {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={380 + i * 90} cy={1530 - eout(clamp(t / 16)) * 40 * (i % 2)} rx={18} ry={11} fill="#9A96A0" stroke={OL} strokeWidth={2} />)}
</g>;
// 48. "Give it back...": its head close, pleading, eyes huge.
export const S48: S = ({ t }) => <g>
  <Sky id="k48" stops={['#141826', '#262A4A']} />
  <KHead cx={480} cy={900} s={2.8} t={t} nod={20} eye="glow" bridle={false} mouth={0.3} />
  <Fog t={t} y={1500} o={0.4} n={4} seed="k48" spread={300} />
</g>;
// 49. "...give it back to me...": it sinks backward into the loch, neck stretched toward them.
export const S49: S = ({ t }) => {
  const k = ein(clamp(t / 60));
  return <g>
    <Sky id="k49" stops={LOCH} />
    <Bens y={860} seed="k49" />
    <Loch y={980} t={t} seed="k49" />
    <g><clipPath id="c49"><rect x={-300} y={-300} width={W + 600} height={1500} /></clipPath>
      <g clipPath="url(#c49)"><Kelpie x={560} y={1640 + k * 700} s={1.05} t={t} flip nod={-20} eye="glow" bridle={false} /></g></g>
    <Rings x={540} y={1210} t={t} n={4} s={1.6} />
    <Fog t={t} y={1100} o={0.3} seed="k49" />
  </g>;
};
// 50. "Callum didn't.": brother and sister, the bridle clutched to his chest.
export const S50: S = ({ t }) => <g>
  <Sky id="k50" stops={['#2A2E4A', '#5E5A7E', '#B4949E']} />
  <Halo x={430} y={900} r={300} c="#F2F6FF" o={0.4} />
  <Callum x={420} y={1900} s={2.2} t={t} face="stern" pose={{ la: [40, 100], ra: [40, 100] }} look={[1, 0]} hold={null} />
  <g transform="translate(470 1190)"><circle cx={0} cy={0} r={34} fill="none" stroke={OL} strokeWidth={16} /><circle cx={0} cy={0} r={34} fill="none" stroke={SILVER} strokeWidth={10} /><path d="M -20 30 Q -90 120 -60 220" stroke={SILVER} strokeWidth={8} fill="none" /></g>
  <Isla x={800} y={1960} s={1.9} t={t} face="sad" pose={{ la: [90, 70], ra: [8, 6] }} look={[-1, 0]} flip />
</g>;
// 51. "He ran, and he never let go.": up the heather hill toward the croft's lit window.
export const S51: S = ({ t }) => <g>
  <Sky id="k51" stops={['#1E1E4A', '#3A3A6A', '#6E6A8A']} />
  <Stars t={t} n={30} y1={700} seed="k51" />
  <Croft x={760} y={900} s={0.5} t={t} lit night />
  <path d="M -300 900 Q 500 860 1380 920 L 1380 2200 L -300 2200 Z" fill="#3A4A3E" stroke={OL} strokeWidth={3} />
  <Heather y={1500} t={t} n={10} seed="k51" />
  <Callum x={lerp(300, 520, t / 90)} y={lerp(1520, 1400, t / 90)} s={0.75} t={t} face="scared" pose={{ la: [50, 60], ra: [140, 20], lean: 10 }} run={t * 0.5} />
  <Isla x={lerp(150, 380, t / 90)} y={lerp(1580, 1440, t / 90)} s={0.65} t={t} face="scared" pose={{ la: [50, 60], ra: [50, 60], lean: 10 }} run={t * 0.5 + 1} />
  <Heather y={1800} t={t} n={10} s={1.4} seed="k51b" />
</g>;
// 52. "The bridle hangs over their fireplace now.": the peat fire, the silver bridle on its nail.
export const S52: S = ({ t }) => <g>
  <Hearth t={t} y={1400} />
</g>;
// 53. "Wet. Every morning.": grey morning light, cold hearth, drips from the bridle into a puddle.
export const S53: S = ({ t }) => <g>
  <g transform="translate(-540 -1100) scale(2)"><Hearth t={t} y={1400} wet={1} fire={0} /></g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#A8B8D0" opacity={0.18} />
  <ellipse cx={580} cy={1820} rx={200} ry={40} fill="#8ABCD0" opacity={0.7} />
  <Rings x={580} y={1820} t={t} n={2} s={0.6} c="#E8FAFF" />
</g>;
// 54. "And some nights,": the croft at night, fog creeping up the hill.
export const S54: S = ({ t }) => <g>
  <Sky id="k54" stops={NIGHT} />
  <Stars t={t} n={50} y1={900} seed="k54" />
  <MoonD x={260} y={420} r={70} />
  <Croft x={540} y={1300} s={1.0} t={t} night lit />
  <path d="M -300 1290 L 1380 1290 L 1380 2200 L -300 2200 Z" fill="#2A3440" stroke={OL} strokeWidth={3} />
  <Fog t={t} y={1400} o={0.4} n={6} seed="k54" c="#AAB8D0" spread={200} />
</g>;
// 55. "hooves come up to the door.": wet hoof prints in the mud, leading to the door.
export const S55: S = ({ t }) => <g>
  <Sky id="k55" stops={NIGHT} />
  <g transform="translate(540 1000) scale(2.4) translate(-540 -1000)"><Croft x={540} y={1000} s={0.9} t={t} night /></g>
  <path d="M -300 1000 L 1380 1000 L 1380 2200 L -300 2200 Z" fill="#2E2A30" stroke={OL} strokeWidth={3} />
  {Array.from({ length: 6 }, (_, i) => <Print key={i} x={500 + (i % 2) * 80} y={1060 + i * 90 + i * i * 6} s={0.8 + i * 0.25} o={clamp(t / 6 - (5 - i) * 0.6)} />)}
  <Halo x={540} y={980} r={200} c="#FFC870" o={0.3} />
</g>;
// 56. Loop: through the gap of the door, a pale glowing eye. "Climb on, little one..."
export const S56: S = ({ t }) => <g>
  <rect x={-300} y={-300} width={W + 600} height={2500} fill="#2A2026" />
  <rect x={-300} y={-300} width={720} height={2500} fill="#4A6A4A" stroke={OL} strokeWidth={6} />
  <rect x={660} y={-300} width={1000} height={2500} fill="#4A6A4A" stroke={OL} strokeWidth={6} />
  {[0, 1, 2, 3].map((i) => <path key={i} d={`M -300 ${200 + i * 420} H 420 M 660 ${200 + i * 420} H 1380`} stroke={OL} strokeWidth={3} opacity={0.5} />)}
  <g><clipPath id="c56"><rect x={420} y={-300} width={240} height={2500} /></clipPath>
    <g clipPath="url(#c56)"><rect x={420} y={-300} width={240} height={2500} fill="#0C0E1C" />
      <KHead cx={662} cy={1100} s={3.2} t={t} eye="glow" bridle={false} o={clamp(t / 20)} /></g></g>
  <ellipse cx={540} cy={1760} rx={160} ry={30} fill="#8ABCD0" opacity={0.5} />
</g>;
