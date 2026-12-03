import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Skull, Bone, Bones, Skel, Sleeper, Cross, Tomb, Torch, Cypress, Tree, Coffin, Hut, Zzz } from '../cimitire/shots';
import { Smoke, Stamp } from '../picasso-soba/shots';
import { Sil, SIL } from '../sober-kit';
import { NV } from '../caritas-long/kit';
import { LW, T, Head, scr, P, GOLD, RED, BONE, OCHRE, PURP, GREEN, since, Fill, Back, Hills, Skyline, Fog, Label, Count, Slab, PinMap, Candle, Bubble, XOut, popIn, clamp, lerp, easeOut, INK } from './kit';

// "Cine a inventat cimitirele?" 16:9, shots C1-C78: the Paris hook, the first graves, the first cemeteries, the
// town with the dead under the beds, Egypt's cities of the dead. Every shot is its own place, angle or object.
type S = React.FC<ShotProps>;

/** A stone cellar in section (Paris, 1780): vaulted ceiling, barrels, a back wall that can bulge, crack and burst. */
const Cellar: React.FC<{ t: number; crack?: number; burst?: number; lamp?: [number, number] }> = ({ t, crack = 0, burst = -1, lamp = [520, 430] }) => (
  <g>
    <Fill c="#1A1620" />
    <path d="M -200 120 Q 960 -120 2120 120 L 2120 -300 L -200 -300 Z" fill="#0E0C14" />
    {Array.from({ length: 60 }, (_, i) => { const x = (i % 12) * 170 - 40 + (Math.floor(i / 12) % 2) * 85, y = 160 + Math.floor(i / 12) * 130; return <rect key={i} x={x} y={y} width={160} height={120} rx={8} fill={i % 3 ? '#3A3240' : '#342C3A'} stroke="#17131C" strokeWidth={6} />; })}
    <circle cx={lamp[0]} cy={lamp[1]} r={420} fill={P.lamp} opacity={0.22} filter="url(#gsB48)" style={scr} />
    {[[260, 820], [420, 840], [1560, 830]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={0} cy={0} rx={110} ry={20} fill="#000" opacity={0.5} filter="url(#gsB6)" /><path d="M -90 0 Q -110 -120 -90 -240 L 90 -240 Q 110 -120 90 0 Z" fill="#5A3A26" stroke={INK} strokeWidth={6} />{[-180, -60].map((k) => <path key={k} d={`M -100 ${k} L 100 ${k}`} stroke="#2A1A12" strokeWidth={12} />)}</g>)}
    <rect x={-200} y={840} width={2400} height={400} fill="#14101A" />
    {crack > 0 ? <path d={`M 1180 ${300 - crack * 60} L 1140 400 L 1210 480 L 1150 600 L 1230 ${700 + crack * 80}`} stroke="#000" strokeWidth={10 + crack * 10} fill="none" strokeLinejoin="round" /> : null}
    {burst >= 0 ? <g>
      <circle cx={1200} cy={500} r={320 * easeOut(clamp(burst / 10))} fill="#0A080C" />
      {Array.from({ length: 26 }, (_, i) => { const a = random(`cb${i}`) * Math.PI * 2, d = burst * (8 + random(`cd${i}`) * 14); return random(`ck${i}`) < 0.45 ? <Skull key={i} x={1200 - Math.abs(Math.cos(a)) * d} y={500 + Math.sin(a) * d * 0.6 + burst * burst * 0.25} s={0.9} rot={burst * 8 + i * 20} /> : <Bone key={i} x={1200 - Math.abs(Math.cos(a)) * d} y={500 + Math.sin(a) * d * 0.6 + burst * burst * 0.25} s={0.9} rot={burst * 12 + i * 30} />; })}
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={1200 - burst * (4 + random(`bx${i}`) * 10)} y={420 + random(`by${i}`) * 180 + burst * burst * 0.3} width={80} height={56} rx={6} fill="#3A3240" stroke="#17131C" strokeWidth={5} transform={`rotate(${burst * 6 + i * 30} ${1200 - burst * 8} ${500})`} />)}
    </g> : null}
  </g>
);
/** A Çatalhöyük-style room in section: plastered walls, a ladder up to the roof hatch, a hearth, a sleeping platform
 *  with the dead under it (glowing when `glow`). */
const NeoRoom: React.FC<{ t: number; glow?: number; sleepers?: boolean; skulls?: number }> = ({ t, glow = 0, sleepers = true, skulls = 2 }) => (
  <g>
    <Fill c="#120E16" />
    <rect x={160} y={120} width={1600} height={720} fill="#C49A6C" stroke={INK} strokeWidth={10} />
    <rect x={200} y={160} width={1520} height={640} fill="#D2A878" />
    <path d="M 420 300 q 50 -70 100 0 q 50 -70 100 0 q 50 -70 100 0" stroke="#8A2A1A" strokeWidth={16} fill="none" />
    <g transform="translate(1180 300)"><path d="M -90 0 L -60 -50 L 60 -50 L 90 0 L 60 50 L -60 50 Z" fill="none" stroke="#8A2A1A" strokeWidth={10} /><circle r={18} fill="#8A2A1A" /></g>
    <rect x={1380} y={90} width={180} height={70} fill="#0A0810" />
    <g stroke="#6A4A2A" strokeWidth={14} strokeLinecap="round"><line x1={1390} y1={60} x2={1440} y2={800} /><line x1={1540} y1={60} x2={1590} y2={800} />{Array.from({ length: 8 }, (_, i) => <line key={i} x1={1396 + i * 6} y1={140 + i * 82} x2={1546 + i * 6} y2={140 + i * 82} />)}</g>
    <circle cx={1210} cy={760} r={70} fill="#FF8A2A" opacity={0.45 + 0.15 * Math.sin(t * 0.7)} filter="url(#gsB24)" style={scr} />
    <path d="M 1150 800 L 1270 800 L 1250 760 L 1170 760 Z" fill="#6A4A3A" stroke={INK} strokeWidth={5} /><path d={`M 1210 ${740 - 20 * Math.sin(t * 0.6)} Q 1240 760 1210 770 Q 1180 760 1210 ${740 - 20 * Math.sin(t * 0.6)} Z`} fill="#FFC23A" />
    <rect x={240} y={600} width={700} height={200} fill="#DDB482" stroke={INK} strokeWidth={8} />
    {sleepers ? <g><Sleeper x={500} y={604} s={0.9} t={t} c="#7A4A3A" /><Sleeper x={790} y={604} s={0.8} t={t + 20} c="#5A4A6A" flip /></g> : null}
    <rect x={160} y={840} width={1600} height={260} fill="#5A4030" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={200 + random(`nr${i}`) * 1500} cy={870 + random(`ns${i}`) * 200} r={4 + random(`nt${i}`) * 6} fill="#3A2A20" />)}
    <Skel x={560} y={930} s={0.85} curl glow={glow > 0 ? PURP : undefined} o={0.9} />
    {skulls > 1 ? <Skel x={1000} y={980} s={0.7} glow={glow > 0 ? PURP : undefined} o={0.8} /> : null}
  </g>
);
/** A cave mouth in a cliff, seen from outside (with an optional glow inside). */
const CaveMouth: React.FC<{ t: number; id: string; cliff?: string; inside?: string; day?: boolean }> = ({ t, id, cliff = '#4A3E48', inside = '#FF9A4A', day }) => (
  <g>
    <Back id={id} t={t} top={day ? '#3A4A6A' : P.navy} mid={day ? '#C8A070' : P.plum} hz={800} lx={1500} ly={day ? 300 : 220} sun={day} moon={!day} stars={!day} ground="#2A2228"
      far={<Hills base={740} c="#2E2A3A" seed={`${id}h`} amp={120} />} />
    <path d="M -200 1100 L -200 120 Q 300 40 700 160 Q 1000 60 1300 180 Q 1700 100 2200 220 L 2200 1100 Z" fill={cliff} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-100 + i * 240} ${200 + (i % 3) * 120} q 120 30 220 -10`} stroke="#000" strokeOpacity={0.25} strokeWidth={8} fill="none" />)}
    <path d="M 620 880 Q 600 420 960 380 Q 1320 420 1300 880 Z" fill="#0A080C" stroke={INK} strokeWidth={8} />
    <ellipse cx={960} cy={760} rx={260} ry={160} fill={inside} opacity={0.3 + 0.08 * Math.sin(t * 0.5)} filter="url(#gsB48)" style={scr} />
    <rect x={-200} y={880} width={2400} height={300} fill="#1E1A20" />
  </g>
);
/** A Neanderthal-ish silhouette (heavy, stooped) built from Sil. */
const Neo: React.FC<React.ComponentProps<typeof Sil>> = (p) => <Sil kind="neo" rim={P.ochre} {...p} />;

// ---------------------------------------------------------------- hook: Paris, 1780
export const C1: S = ({ t }) => (   // HOOK: the cellar wall bursts, skulls and bones avalanche toward the camera
  <g>
    <Cellar t={t} crack={1} burst={t + 4} />
    <Sil x={420} feet={880} s={1.05} kind="paris" pose="shock" face="scared" t={t} rim={P.lamp} />
    <Head t={t + 8} text="MORȚII AU INTRAT ÎN CASĂ" c={BONE} y={190} s={92} kicker="PARIS, 1780" />
  </g>
);
export const C2: S = ({ t }) => (   // "Într-o noapte": Paris rooftops in moonlight, one window lit, smoke from chimneys
  <g>
    <Back id="c2" t={t} hz={900} moon stars lx={1480} ly={200} far={<g><Skyline base={760} c="#262238" kind="paris" seed="c2a" /><Skyline base={900} c="#16141F" kind="paris" seed="c2b" s={1.3} /></g>} />
    <Smoke x={420} y={520} t={t} s={1.2} c="#5A5068" /><Smoke x={1300} y={480} t={t + 30} s={1} c="#5A5068" />
    <rect x={880} y={560} width={60} height={80} fill={P.lamp} opacity={0.9} /><circle cx={910} cy={600} r={120} fill={P.lamp} opacity={0.25} filter="url(#gsB24)" style={scr} />
    <Fog t={t} y={850} />
    <Label t={t - 4} x={960} y={160} text="PARIS · O NOAPTE DIN 1780" s={44} />
  </g>
);
export const C3: S = ({ t }) => (   // "peretele unei pivnițe": a man with a candle hears the back wall bulge and crack
  <g>
    <Cellar t={t} crack={clamp(t / 30)} lamp={[640, 500]} />
    <Sil x={640} feet={860} s={1} kind="paris" pose="point" face="scared" t={t} rim={P.lamp} flip />
    <Candle x={720} y={560} t={t} s={1.2} />
    <g transform={`translate(${Math.sin(t * 2.4) * 4} 0)`}><path d="M 1100 300 Q 1250 500 1100 760" stroke="#000" strokeWidth={8} fill="none" opacity={0.4} /></g>
    <T x={1400} y={260} s={70} c={BONE}>CRAC…</T>
  </g>
);
export const C4: S = ({ t }) => (   // "Și prin gaura din zid": macro on the crack: a skull peeks through the hole, eyes glowing
  <g>
    <Fill c="#2E2834" />
    {Array.from({ length: 24 }, (_, i) => <rect key={i} x={(i % 6) * 360 - 120 + (Math.floor(i / 6) % 2) * 180} y={Math.floor(i / 6) * 280 - 40} width={340} height={260} rx={14} fill={i % 2 ? '#3E3644' : '#463E4C'} stroke="#17131C" strokeWidth={10} />)}
    <path d="M 760 260 L 1160 220 L 1240 520 L 1120 800 L 740 760 L 680 500 Z" fill="#06050A" stroke="#17131C" strokeWidth={14} />
    <Skull x={960} y={lerp(700, 520, easeOut(clamp(t / 16)))} s={4.2} />
    {[-63, 63].map((k) => <circle key={k} cx={960 + k} cy={lerp(700, 520, easeOut(clamp(t / 16))) + 17} r={16} fill={PURP} opacity={0.7} filter="url(#gsB6)" style={scr} />)}
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={760 + random(`c4${i}`) * 400} cy={220 + ((t * (3 + i)) % 600)} r={4 + (i % 3) * 3} fill="#8A7E90" />)}
  </g>
);
export const C5: S = ({ t }) => (   // "intră în casă… morții": the man flees up the cellar stairs, a tide of bones behind him
  <g>
    <Fill c="#16121C" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={760 + i * 120} y={840 - i * 70} width={1400} height={70} fill="#3A3240" stroke="#17131C" strokeWidth={6} />)}
    <rect x={1700} y={-100} width={400} height={360} fill={P.lamp} opacity={0.4} /><circle cx={1860} cy={120} r={300} fill={P.lamp} opacity={0.3} filter="url(#gsB48)" style={scr} />
    <Sil x={lerp(1100, 1500, clamp(t / 40))} feet={lerp(780, 500, clamp(t / 40))} s={0.95} kind="paris" pose="walk" face="scared" t={t * 2} rim={P.lamp} />
    <Bones x={lerp(300, 700, clamp(t / 40))} y={900} w={1100} n={40} seed="c5" s={1.2} />
    <Head t={t - 10} text="AJUTOR!" c={RED} y={220} s={110} />
  </g>
);
export const C6: S = ({ f, t }) => (   // "Sute de cadavre": a mound of skulls rising, the count ticking
  <g>
    <Back id="c6" t={t} top="#0E0C18" mid="#2A2034" hz={860} lx={960} ly={360} lc={PURP} />
    <Bones x={960} y={900} w={1800} n={90} seed="c6" s={1.3} />
    <Count t={t - 2} to={300} dur={30} y={300} s={200} c={BONE} pre="~" sub="DE CADAVRE (SUTE)" />
  </g>
);
export const C7: S = ({ t }) => (   // "din cimitirul de alături": bird's-eye: the house wall to wall with a crammed cemetery
  <g>
    <Fill c="#1A1824" />
    <rect x={-100} y={-100} width={700} height={1300} fill="#3A3444" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-60 + (i % 3) * 220} y={-60 + Math.floor(i / 3) * 280} width={180} height={240} fill="#4A4254" stroke="#201C28" strokeWidth={6} />)}
    <Label t={t - 2} x={300} y={540} text="CASA" s={44} />
    <rect x={640} y={-100} width={1400} height={1300} fill="#3A3226" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 70 }, (_, i) => <g key={i} transform={`translate(${700 + (i % 10) * 132 + random(`c7${i}`) * 30} ${-40 + Math.floor(i / 10) * 160 + random(`c7y${i}`) * 30}) rotate(${(random(`c7r${i}`) - 0.5) * 50})`}><rect x={-14} y={-60} width={28} height={110} fill="#6A5A44" stroke={INK} strokeWidth={4} /><rect x={-40} y={-36} width={80} height={22} fill="#6A5A44" stroke={INK} strokeWidth={4} /></g>)}
    <Label t={t - 8} x={1340} y={540} text="CIMITIRUL" s={52} c={GOLD} />
  </g>
);
export const C8: S = ({ t }) => (   // "se umpluse până la refuz": the cemetery wall bulging, earth piled over it, a digger shrugs by a PLIN sign
  <g>
    <Back id="c8" t={t} hz={820} moon lx={300} ly={200} far={<Skyline base={700} c="#262238" kind="paris" seed="c8" />} />
    <path d={`M 200 820 L 200 560 Q 960 ${500 - Math.sin(t * 0.3) * 10} 1720 560 L 1720 820 Z`} fill="#4A4250" stroke={INK} strokeWidth={8} />
    <path d="M 160 580 Q 500 260 960 300 Q 1400 260 1760 580 Z" fill="#3A3024" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 22 }, (_, i) => <Cross key={i} x={300 + i * 62} base={560 - Math.sin((i / 21) * Math.PI) * 220} h={110} tilt={(random(`c8${i}`) - 0.5) * 40} c="#5A4A36" />)}
    <Sil x={1560} feet={900} s={0.9} kind="digger" pose="shock" face="sad" t={t} rim={P.lamp} tool />
    <g transform="translate(1260 760) rotate(-6)"><rect x={-110} y={-60} width={220} height={100} fill="#E8DDC4" stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={RED}>PLIN</text><rect x={-8} y={40} width={16} height={120} fill="#5A3A26" /></g>
  </g>
);
// ---------------------------------------------------------------- 9.000 years earlier
export const C9: S = ({ t }) => (   // "Iar cu nouă mii de ani înainte": a rewind through time, years spinning back
  <g>
    <Fill c="#14121E" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-200} y={((i * 130 + t * 26) % 1200) - 100} width={2400} height={8} fill="#FFF" opacity={0.06} />)}
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={960} cy={480} r={60 + ((i * 70 + t * 18) % 980)} fill="none" stroke={P.ochre} strokeWidth={3} opacity={0.3 * (1 - ((i * 70 + t * 18) % 980) / 980)} />)}
    <Count t={t} to={9000} dur={36} y={540} s={210} c={GOLD} pre="◀◀ " sub="DE ANI ÎNAPOI" />
  </g>
);
export const C10: S = ({ t }) => (   // "alți oameni": dusk over a Neolithic town of flat roofs, ladders, smoke, figures on the roofs
  <g>
    <Back id="c10" t={t} top="#24203A" mid="#C07A4A" hz={760} lx={460} ly={520} sun far={<Hills base={720} c="#4A3A40" seed="c10h" amp={60} />} />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={i * 230 - 80} y={600 - (i % 3) * 40} width={240} height={300} fill={['#9A7050', '#8A6448', '#A27A56'][i % 3]} stroke={INK} strokeWidth={6} /><rect x={i * 230} y={590 - (i % 3) * 40} width={50} height={14} fill="#1A1010" /><path d={`M ${i * 230 + 10} ${590 - (i % 3) * 40} L ${i * 230 + 20} ${520 - (i % 3) * 40}`} stroke="#5A3A22" strokeWidth={8} /></g>)}
    <Smoke x={380} y={540} t={t} s={0.8} c="#8A7A8A" /><Smoke x={1300} y={520} t={t + 20} s={0.7} c="#8A7A8A" />
    {[[300, 580], [760, 560], [1240, 600], [1640, 560]].map(([x, y], i) => <Neo key={i} x={x} feet={y} s={0.4} pose={i % 2 ? 'walk' : 'stand'} t={t + i * 9} ph={i} flip={i % 2 === 0} />)}
    <Label t={t - 4} x={960} y={160} text="ACUM ~9.000 DE ANI" s={46} />
  </g>
);
export const C11: S = ({ t }) => (   // "își îngropau morții": inside, a family digs a pit in the floor by firelight
  <g>
    <NeoRoom t={t} sleepers={false} skulls={1} />
    <path d="M 300 840 Q 560 1000 840 840 Z" fill="#1A1210" />
    <Neo x={380} feet={830} s={0.85} pose="dig" face="sad" t={t} tool />
    <Neo x={760} feet={830} s={0.85} pose="dig" face="sad" t={t + 14} tool flip />
  </g>
);
export const C12: S = ({ t }) => (   // "chiar sub patul în care dormeau": the family asleep on the platform, the dead glowing under it
  <g>
    <NeoRoom t={t} glow={1} />
    <Zzz x={620} y={520} t={t} />
    <path d={`M 590 ${360 + Math.sin(t * 0.3) * 10} L 590 ${560 + Math.sin(t * 0.3) * 10}`} stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
    <path d={`M 560 ${530 + Math.sin(t * 0.3) * 10} L 590 ${570 + Math.sin(t * 0.3) * 10} L 620 ${530 + Math.sin(t * 0.3) * 10}`} stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Label t={t - 6} x={590} y={330} text="SUB PAT" c={GOLD} s={48} />
  </g>
);
export const C13: S = ({ t }) => <NV t={t} pose="smug" id="nv13" line="NEA VASILE" c={GOLD} tint="#3A4A7A" x={760} />;   // "Eu sunt Nea Vasile"
export const C14: S = ({ t }) => (   // "cine a inventat cimitirele": the title over a moonlit graveyard of crosses and stones
  <g>
    <Back id="c14" t={t} hz={760} moon stars lx={960} ly={260} lc="#C8C0E8" far={<Hills base={720} c="#1E1C2E" seed="c14" amp={70} />} />
    {Array.from({ length: 12 }, (_, i) => i % 2 ? <Cross key={i} x={120 + i * 150} base={820 + (i % 3) * 20} h={150 + (i % 3) * 30} tilt={(random(`c14${i}`) - 0.5) * 14} c="#2A2432" /> : <Tomb key={i} x={120 + i * 150} base={820 + (i % 3) * 20} w={100} h={140} c="#3A3644" />)}
    <Cypress x={200} base={800} h={420} c="#151A1E" /><Cypress x={1720} base={800} h={460} c="#151A1E" />
    <Fog t={t} y={800} o={0.3} />
    <Head t={t - 4} text="CIMITIRELE?" c={BONE} y={520} s={150} kicker="CINE A INVENTAT" />
  </g>
);
export const C15: S = ({ t }) => (   // "cimitirul e un dormitor": a grave made up like a bed: pillow, quilt, a candle for a night light
  <g>
    <Back id="c15" t={t} top="#141A30" mid="#3A2E4A" hz={700} moon lx={1500} ly={200} stars />
    <g transform="translate(960 760)">
      <ellipse rx={560} ry={70} fill="#000" opacity={0.5} filter="url(#gsB12)" />
      <path d="M -480 -60 L 480 -60 L 520 40 L -520 40 Z" fill="#3A2E26" stroke={INK} strokeWidth={8} />
      <Tomb x={-520} base={-40} w={200} h={320} c="#6A6478" text="Zzz" />
      <ellipse cx={-300} cy={-90} rx={130} ry={50} fill="#E8DDC4" stroke={INK} strokeWidth={6} />
      <path d="M -180 -120 Q 140 -150 470 -80 L 490 -40 L -200 -40 Z" fill="#7A3A4A" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-140 + i * 120} -120 L ${-120 + i * 120} -40`} stroke="#5A2A3A" strokeWidth={6} />)}
      <Candle x={560} y={-40} t={t} s={1.1} />
    </g>
    <Head t={t - 6} text="DORMITOR?" c={GOLD} y={250} s={120} />
  </g>
);
export const C16: S = ({ t }) => <NV t={t} pose="thumbs" id="nv16" line="E PE BUNE" c={GOLD} tint="#5A3A2A" x={1160} />;
// ---------------------------------------------------------------- the first graves
export const C17: S = ({ t }) => (   // "Hai să începem cu începutul": dawn over an empty savanna, a lone acacia, the first light
  <g>
    <Back id="c17" t={t} top="#1E2440" mid="#E0985A" hz={720} lx={lerp(1300, 1260, clamp(t / 60))} ly={lerp(780, 640, clamp(t / 60))} sun rays ground="#2A2224"
      far={<Hills base={720} c="#3A2E36" seed="c17" amp={50} />} />
    <g transform="translate(560 760)"><path d="M -6 0 L -10 -200 M -10 -200 L -80 -260 M -10 -200 L 70 -270" stroke={SIL} strokeWidth={18} strokeLinecap="round" fill="none" /><ellipse cx={-10} cy={-300} rx={240} ry={50} fill={SIL} /></g>
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${200 + i * 300} 700 q 20 -10 40 0`} stroke={SIL} strokeWidth={5} fill="none" transform={`translate(${t * 2} ${-t * 0.5})`} />)}
    <Head t={t - 4} text="DE LA ÎNCEPUT" c={BONE} y={230} s={96} />
  </g>
);
export const C18: S = ({ t }) => (   // "Foarte de la început": a cliff of rock layers, a marker sliding far down to the oldest
  <g>
    <Fill c="#1C1822" />
    {['#6A5A4A', '#5A4E46', '#7A6A52', '#4E4446', '#665648', '#52464A', '#3E3640'].map((c, i) => <path key={i} d={`M -200 ${i * 150 + 60} Q 960 ${i * 150 + 20 + Math.sin(i) * 30} 2200 ${i * 150 + 80} L 2200 ${i * 150 + 230} L -200 ${i * 150 + 230} Z`} fill={c} stroke="#00000055" strokeWidth={6} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <text key={i} x={1640} y={i * 150 + 150} fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={BONE} opacity={0.7}>{['AZI', '1.000', '5.000', '10.000', '50.000', '100.000'][i]}</text>)}
    <g transform={`translate(900 ${lerp(140, 860, easeOut(clamp(t / 40)))})`}><circle r={40} fill={GOLD} opacity={0.5} filter="url(#gsB12)" style={scr} /><path d="M -500 0 L 700 0" stroke={GOLD} strokeWidth={6} strokeDasharray="20 14" /><circle r={18} fill={GOLD} /></g>
  </g>
);
export const C19: S = ({ t }) => (   // "Acum mai bine de o sută de mii de ani": the count over a dark cave wall with hand prints
  <g>
    <Fill c="#2A2026" />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${200 + i * 200} ${200 + (i % 3) * 180}) rotate(${(random(`c19${i}`) - 0.5) * 40})`} opacity={0.35}><circle r={40} fill={OCHRE} />{[-40, -20, 0, 20, 40].map((k, j) => <rect key={k} x={k - 8} y={-100 + Math.abs(k) * 0.6} width={16} height={60} rx={8} fill={OCHRE} transform={`rotate(${(j - 2) * 12})`} />)}</g>)}
    <Count t={t - 2} to={100000} dur={36} y={520} s={200} c={BONE} pre="+" sub="DE ANI" />
  </g>
);
export const C20: S = ({ t }) => (   // "în peșterile din Israelul de azi": limestone caves over a green valley, a fire in one mouth
  <g>
    <CaveMouth t={t} id="c20" cliff="#6A5E5A" day />
    <Label t={t - 4} x={960} y={160} text="ISRAELUL DE AZI" s={48} />
  </g>
);
export const C21: S = ({ t }) => (   // "oamenii nu-și mai lăsau morții pur și simplu în urmă": a band walks off; one stops and turns back to the body
  <g>
    <Back id="c21" t={t} top="#2A2640" mid="#B87A52" hz={720} lx={1500} ly={560} sun far={<Hills base={700} c="#3A3036" seed="c21" />} />
    <g transform="translate(560 790)"><ellipse rx={150} ry={20} fill="#000" opacity={0.5} filter="url(#gsB6)" /><path d="M -130 -10 Q -60 -40 60 -30 Q 130 -24 140 -6 L -130 0 Z" fill={SIL} /><circle cx={-140} cy={-24} r={28} fill={SIL} /></g>
    {[0, 1, 2].map((i) => <Neo key={i} x={lerp(900, 1500, clamp(t / 70)) + i * 160} feet={780} s={0.62} pose="walk" t={t + i * 10} ph={i} />)}
    <Neo x={820} feet={790} s={0.66} pose="stand" face="sad" t={t} flip />
  </g>
);
export const C22: S = ({ t }) => (   // "în urmă": close, low: a hand reaches down to the dead man's shoulder
  <g>
    <Back id="c22" t={t} top="#22203A" mid="#9A5E46" hz={700} lx={1600} ly={420} sun />
    <path d="M -200 1100 Q 960 760 2200 1100 Z" fill="#1A1418" />
    <g transform="translate(900 820)"><path d="M -500 0 Q -200 -100 200 -80 Q 420 -60 520 0 Z" fill={SIL} /><circle cx={-520} cy={-40} r={80} fill={SIL} /></g>
    <path d={`M 1600 -100 Q 1300 ${200 + 40 * clamp(t / 30)} ${lerp(1250, 1060, easeOut(clamp(t / 30)))} ${lerp(500, 690, easeOut(clamp(t / 30)))}`} stroke={SIL} strokeWidth={70} strokeLinecap="round" fill="none" />
    <path d={`M 1600 -100 Q 1300 ${200 + 40 * clamp(t / 30)} ${lerp(1250, 1060, easeOut(clamp(t / 30)))} ${lerp(500, 690, easeOut(clamp(t / 30)))}`} stroke={P.ochre} strokeWidth={4} fill="none" transform="translate(6 -6)" opacity={0.7} />
  </g>
);
export const C23: S = ({ t }) => (   // "Îi puneau într-o groapă, ghemuiți": top-down into the pit: a curled skeleton
  <g>
    <Fill c="#4A3A2E" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={random(`c23${i}`) * 1920} cy={random(`c23y${i}`) * 1080} r={6 + random(`c23r${i}`) * 16} fill="#3A2C22" />)}
    <ellipse cx={960} cy={500} rx={560} ry={330} fill="#2A1E18" stroke="#1A120E" strokeWidth={14} />
    <ellipse cx={960} cy={520} rx={500} ry={280} fill="#3A2A20" />
    <Skel x={980} y={500} s={1.9} curl />
    {[[640, 360], [1300, 640], [1320, 360]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={50} ry={34} fill="#6A6470" stroke={INK} strokeWidth={5} />)}
  </g>
);
export const C24: S = ({ t }) => (   // "ca pe cineva care doarme": the same pose as a sleeping person, side by side, matched
  <g>
    <Fill c="#1E1A28" />
    <circle cx={960} cy={480} r={600} fill={P.plum} opacity={0.4} filter="url(#gsB48)" />
    <g transform="translate(560 560)"><rect x={-320} y={20} width={640} height={60} rx={12} fill="#4A3A30" stroke={INK} strokeWidth={6} /><Skel x={20} y={-30} s={1.2} curl /></g>
    <g transform="translate(1380 560)"><rect x={-320} y={20} width={640} height={60} rx={12} fill="#4A3A30" stroke={INK} strokeWidth={6} /><Sleeper x={60} y={20} s={1.2} t={t} c="#6A4A5A" /><Zzz x={-110} y={-80} t={t} /></g>
    <T x={960} y={600} s={110} c={GOLD}>=</T>
  </g>
);
export const C25: S = ({ t }) => (   // "presărați cu praf roșu de ocru": a hand scatters red ochre that drifts down over the grave
  <g>
    <Fill c="#241C22" />
    <ellipse cx={960} cy={860} rx={760} ry={200} fill="#3A2A22" />
    <Skel x={980} y={820} s={1.4} curl />
    {Array.from({ length: 80 }, (_, i) => { const k = ((t * 1.4 + i * 9) % 90) / 90; return <circle key={i} cx={1180 + (random(`c25${i}`) - 0.5) * 260 * (0.4 + k) - k * 160} cy={260 + k * 560} r={3 + random(`c25r${i}`) * 5} fill={OCHRE} opacity={0.9 - k * 0.4} />; })}
    <g transform="translate(1260 220) rotate(150)"><path d="M -60 -20 Q 0 -70 60 -20 L 70 60 Q 0 90 -70 60 Z" fill={SIL} /><path d="M 60 0 L 200 -40" stroke={SIL} strokeWidth={70} strokeLinecap="round" /></g>
    <Label t={t - 6} x={600} y={300} text="OCRU" c={OCHRE} s={60} />
  </g>
);
export const C26: S = ({ t }) => (   // "alții aveau lângă ei coarne de cerb": antlers laid on a grave; a deer watches from the ridge
  <g>
    <Back id="c26" t={t} top="#1A1E34" mid="#6A4E5A" hz={680} moon lx={1500} ly={180} stars far={<Hills base={660} c="#26222E" seed="c26" amp={90} />} />
    <g transform="translate(1480 610)"><path d="M -60 0 L -40 -90 L 50 -90 L 70 0 M -30 -90 L -60 -170 L -40 -170 L -10 -100 M 40 -90 L 30 -160 M -50 -170 L -90 -230 M -50 -170 L -20 -240 M 30 -160 L 10 -230 M 30 -160 L 70 -220" stroke={SIL} strokeWidth={14} fill="none" strokeLinecap="round" /><ellipse cx={0} cy={-90} rx={80} ry={36} fill={SIL} /></g>
    <ellipse cx={860} cy={840} rx={600} ry={110} fill="#2E2220" />
    <Skel x={860} y={830} s={1.2} curl />
    <g transform={`translate(860 ${lerp(500, 770, easeOut(clamp(t / 18)))}) rotate(-12)`} stroke="#D8C8A0" strokeWidth={16} fill="none" strokeLinecap="round"><path d="M 0 0 Q 120 -40 220 -150 M 100 -40 L 120 -150 M 170 -90 L 250 -90" /><path d="M 0 0 Q -120 -40 -220 -150 M -100 -40 L -120 -150 M -170 -90 L -250 -90" /></g>
  </g>
);
export const C27: S = ({ t }) => <NV t={t} pose="confused" id="nv27" line="CE ÎNSEAMNĂ?" c={BONE} tint="#2A5A5A" x={1180} />;
export const C28: S = ({ t }) => (   // "Că cineva i-a iubit": two mourners kneel at a fresh grave by firelight, one hand on the other's shoulder
  <g>
    <Back id="c28" t={t} top="#141828" mid="#3A2A3A" hz={760} stars lx={420} ly={640} lc="#FF9A4A" />
    <g transform="translate(420 780)"><circle cy={-60} r={240} fill="#FF8A3A" opacity={0.3 + 0.06 * Math.sin(t * 0.6)} filter="url(#gsB48)" style={scr} />{[0, 1, 2].map((i) => <path key={i} d={`M ${-40 + i * 40} 0 Q ${-30 + i * 40} ${-80 - 20 * Math.sin(t * 0.7 + i)} ${-10 + i * 40} ${-130 - 10 * Math.sin(t * 0.5 + i)} Q ${10 + i * 40} -60 ${-40 + i * 40} 0 Z`} fill="#FFB04A" />)}</g>
    <path d="M 900 820 Q 1200 700 1500 820 Z" fill="#3A2A24" stroke={INK} strokeWidth={6} />
    {[1000, 1140, 1280, 1400].map((x, i) => <ellipse key={i} cx={x} cy={790 - (i % 2) * 20} rx={46} ry={30} fill="#5A5460" stroke={INK} strokeWidth={4} />)}
    <Neo x={1000} feet={860} s={0.9} pose="stand" face="sad" t={t} rim="#FF9A4A" flip />
    <Neo x={1180} feet={860} s={0.8} pose="arms" face="sad" t={t + 8} rim="#FF9A4A" flip />
  </g>
);
export const C29: S = ({ t }) => (   // "drumul nu se termină aici": a path of stars climbing from the grave into the night sky
  <g>
    <Back id="c29" t={t} top="#0A0E22" mid="#2A2244" hz={820} stars lx={1600} ly={160} lc={PURP} />
    <path d="M 300 880 Q 520 760 760 820 Z" fill="#2A2026" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 26 }, (_, i) => { const k = i / 25, x = lerp(520, 1650, k), y = lerp(780, 140, k) - Math.sin(k * Math.PI) * 160; return t > i * 1.6 ? <g key={i}><circle cx={x} cy={y} r={24} fill={GOLD} opacity={0.3} filter="url(#gsB12)" style={scr} /><circle cx={x} cy={y} r={5 + 3 * Math.sin(t * 0.3 + i)} fill="#FFF4D0" /></g> : null; })}
  </g>
);
export const C30: S = ({ t }) => (   // "într-o peșteră din Irak": snowy Zagros peaks, a cave halfway up, smoke
  <g>
    <Back id="c30" t={t} top="#1A2238" mid="#8A7A8A" hz={820} lx={1500} ly={240} sun far={<g>{[[300, 260], [800, 140], [1300, 220], [1800, 180]].map(([x, y], i) => <g key={i}><path d={`M ${x - 520} 820 L ${x} ${y} L ${x + 520} 820 Z`} fill="#3A3646" /><path d={`M ${x - 90} ${y + 150} L ${x} ${y} L ${x + 90} ${y + 150} L ${x + 30} ${y + 120} L ${x - 20} ${y + 160} Z`} fill="#E8E4F0" /></g>)}</g>} />
    <path d="M 600 1100 L 760 560 L 1100 520 L 1300 1100 Z" fill="#4A4250" stroke={INK} strokeWidth={8} />
    <path d="M 880 700 Q 900 600 960 590 Q 1020 600 1030 700 Z" fill="#0A080C" /><circle cx={955} cy={680} r={80} fill="#FF9A4A" opacity={0.3} filter="url(#gsB24)" style={scr} />
    <Smoke x={960} y={580} t={t} s={0.8} c="#9A8AA0" />
    <Label t={t - 4} x={960} y={150} text="IRAK" s={52} />
  </g>
);
export const C31: S = ({ t }) => (   // "un om de Neanderthal": a heavyset silhouette kneels at a grave, laying something down
  <g>
    <Fill c="#1E1820" />
    <circle cx={960} cy={420} r={520} fill="#FF9A4A" opacity={0.14} filter="url(#gsB48)" style={scr} />
    <Torch x={1500} y={440} t={t} s={1.1} />
    <path d="M 200 900 Q 960 760 1720 900 L 1720 1100 L 200 1100 Z" fill="#2E2420" />
    <Skel x={900} y={850} s={1.1} curl />
    <Sil x={640} feet={880} s={1.25} kind="neo" pose="carry" face="sad" t={t} rim="#FF9A4A" />
    <Label t={t - 6} x={960} y={160} text="NEANDERTHAL" s={48} />
  </g>
);
export const C32: S = ({ t }) => (   // "pe un pat de flori": the grave blooms: small bright flowers pop around the body (the colour)
  <g>
    <Fill c="#1A1620" />
    <ellipse cx={960} cy={640} rx={720} ry={260} fill="#2E2420" />
    <Skel x={980} y={620} s={1.6} curl />
    {Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * Math.PI * 2, r = 420 + random(`c32${i}`) * 180, x = 960 + Math.cos(a) * r, y = 630 + Math.sin(a) * r * 0.42, k = popIn(t - i * 0.6, 6); return k > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>{[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cx={0} cy={-14} rx={9} ry={16} fill={['#E8C84A', '#C86A9A', '#E0E0F0', '#6A8AE0'][i % 4]} transform={`rotate(${d})`} />)}<circle r={7} fill="#FFE07A" /></g> : null; })}
  </g>
);
export const C33: S = ({ t }) => (   // "Savanții încă se ceartă": two modern scientists at the dig argue, speech bubbles
  <g>
    <Back id="c33" t={t} top="#1E2236" mid="#4A3E4E" hz={760} lx={960} ly={300} lc="#FFF2C8" />
    <rect x={500} y={780} width={920} height={160} fill="#3A2C24" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 5 }, (_, i) => <line key={i} x1={500 + i * 230} y1={780} x2={500 + i * 230} y2={940} stroke="#E8DDC4" strokeWidth={3} opacity={0.5} />)}
    <Sil x={520} feet={860} s={1} kind="modern" pose="point" face="angry" t={t} rim="#BFD8FF" />
    <Sil x={1400} feet={860} s={1} kind="modern" pose="point" face="angry" t={t + 8} rim="#BFD8FF" flip />
    <Bubble t={t - 4} x={560} y={250} text="OAMENII!" tail={-1} />
    <Bubble t={t - 14} x={1360} y={250} text="ROZĂTOARELE!" tail={1} />
  </g>
);
export const C34: S = ({ t }) => (   // "sau aduse de rozătoare": a jird drags a flower into its burrow next to the grave
  <g>
    <Fill c="#2A2020" />
    <path d="M -200 540 L 2200 540 L 2200 1200 L -200 1200 Z" fill="#3A2C24" />
    <path d="M 1100 540 Q 1180 620 1300 640 Q 1500 660 1600 820 Q 1640 900 1800 920" stroke="#140E0C" strokeWidth={90} fill="none" strokeLinecap="round" />
    <g transform={`translate(${lerp(700, 1120, clamp(t / 50))} 520)`}>
      <ellipse cx={0} cy={-50} rx={90} ry={60} fill="#B89A6A" stroke={INK} strokeWidth={6} /><circle cx={80} cy={-80} r={44} fill="#B89A6A" stroke={INK} strokeWidth={6} /><ellipse cx={74} cy={-128} rx={16} ry={24} fill="#C8A87A" stroke={INK} strokeWidth={5} /><circle cx={96} cy={-86} r={7} fill={INK} /><path d="M -90 -40 Q -200 -60 -230 -120" stroke="#B89A6A" strokeWidth={10} fill="none" strokeLinecap="round" />
      <g transform="translate(130 -70) rotate(-20)"><line x1={0} y1={0} x2={70} y2={-40} stroke="#4A7A3A" strokeWidth={6} />{[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cx={80} cy={-60} rx={8} ry={14} fill="#E8C84A" transform={`rotate(${d} 80 -46)`} />)}</g>
    </g>
    <Skull x={300} y={520} s={1.3} rot={-10} />
  </g>
);
export const C35: S = ({ t }) => <NV t={t} pose="laugh" id="nv35" line="PRIMUL BUCHET?" c={GOLD} tint="#6A3A5A" x={820} />;
export const C36: S = ({ t }) => (   // "ori un șoarece cu simț artistic": a mouse in a beret arranges flowers with a palette
  <g>
    <Fill c="#241E2A" />
    <circle cx={960} cy={460} r={420} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={-200} y={760} width={2400} height={400} fill="#3A2C26" />
    <g transform={`translate(960 760) rotate(${Math.sin(t * 0.2) * 3})`}>
      <ellipse cx={0} cy={-120} rx={140} ry={120} fill="#9A9AA8" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-300} r={100} fill="#9A9AA8" stroke={INK} strokeWidth={8} />
      {[-80, 80].map((k) => <circle key={k} cx={k} cy={-390} r={50} fill="#C89AA8" stroke={INK} strokeWidth={7} />)}
      <path d="M -110 -380 Q 0 -460 110 -380 Q 0 -400 -110 -380 Z" fill={RED} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-445} r={12} fill={RED} />
      {[-34, 34].map((k) => <circle key={k} cx={k} cy={-310} r={12} fill={INK} />)}<circle cx={0} cy={-268} r={14} fill="#E07A9A" />
      <path d="M -20 -250 L -120 -260 M -20 -244 L -120 -230 M 20 -250 L 120 -260 M 20 -244 L 120 -230" stroke={INK} strokeWidth={3} />
      <g transform="translate(-200 -160) rotate(-20)"><ellipse rx={90} ry={60} fill="#C8A070" stroke={INK} strokeWidth={6} />{['#C8402E', '#2F6FD8', '#E8C84A', '#6AA06A'].map((c, i) => <circle key={c} cx={-40 + i * 26} cy={-14 + (i % 2) * 24} r={12} fill={c} />)}</g>
      <path d="M 140 -150 L 260 -240" stroke="#5A3A26" strokeWidth={10} /><circle cx={260} cy={-240} r={14} fill="#E8C84A" />
    </g>
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${520 + i * 140} 820)`}>{[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cx={0} cy={-14} rx={9} ry={16} fill={['#E8C84A', '#C86A9A', '#6A8AE0'][i % 3]} transform={`rotate(${d})`} />)}</g>)}
    <Label t={t - 4} x={960} y={150} text="ȘOARECELE ARTIST" s={46} />
  </g>
);
export const C37: S = ({ t }) => (   // "Alege tu.": a voting card with two boxes, BUCHET and ȘOARECE, a cursor hovering
  <g>
    <Fill c="#1C1A26" />
    <g transform={`translate(960 470) scale(${popIn(t, 7)})`}>
      <rect x={-600} y={-300} width={1200} height={600} rx={20} fill="#F2EADA" stroke={INK} strokeWidth={8} />
      <text y={-190} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={66} fill={INK}>ALEGE TU:</text>
      {[['BUCHET', -300], ['ȘOARECE', 300]].map(([l, x]) => <g key={l as string} transform={`translate(${x} 40)`}><rect x={-230} y={-130} width={460} height={260} rx={16} fill="#E8DDC4" stroke={INK} strokeWidth={6} /><rect x={-170} y={-60} width={70} height={70} rx={8} fill="#FFF" stroke={INK} strokeWidth={6} /><text x={-70} y={0} fontFamily={FONT.title} fontWeight={800} fontSize={58} fill={INK}>{l}</text></g>)}
    </g>
    <path d={`M ${lerp(1500, 700, clamp(t / 40))} ${lerp(900, 520, clamp(t / 40))} l 0 70 l 18 -16 l 16 34 l 14 -6 l -16 -34 l 26 -2 Z`} fill="#FFF" stroke={INK} strokeWidth={4} />
  </g>
);
// ---------------------------------------------------------------- the first real cemetery
export const C38: S = ({ t }) => (   // "Un mormânt nu e încă un cimitir": one lone cairn on a windy hill under clouds
  <g>
    <Back id="c38" t={t} top="#2A3046" mid="#8A8094" hz={740} lx={500} ly={260} lc="#E8E0F0" far={<Hills base={720} c="#3A3E4A" seed="c38" amp={60} />} />
    {Array.from({ length: 4 }, (_, i) => <ellipse key={i} cx={((i * 600 + t * 2) % 2600) - 300} cy={180 + i * 60} rx={260} ry={50} fill="#B8B0C8" opacity={0.25} filter="url(#gsB12)" />)}
    <g transform="translate(960 760)">{[[0, 0, 90], [-90, 0, 70], [90, 0, 70], [-40, -90, 70], [50, -90, 66], [0, -170, 56]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y - 30} rx={r} ry={r * 0.7} fill="#7A7484" stroke={INK} strokeWidth={6} />)}</g>
    <T x={960} y={300} s={140} c={BONE}>1</T>
  </g>
);
export const C39: S = ({ t }) => (   // "Cimitirul înseamnă mulți morți la un loc": graves fill a field row by row, a counter
  <g>
    <Back id="c39" t={t} top="#1A2034" mid="#5A4A5E" hz={420} lx={960} ly={260} lc="#E8E0F0" />
    {Array.from({ length: 40 }, (_, i) => { const r = Math.floor(i / 10), c = i % 10, k = popIn(t - i * 0.9, 6); return k > 0 ? <g key={i} transform={`translate(${210 + c * 166 + r * 20} ${520 + r * 110}) scale(${k * (0.7 + r * 0.12)})`}>{[[0, 0, 40], [-40, 0, 30], [40, 0, 30], [0, -40, 30]].map(([x, y, rr], q) => <ellipse key={q} cx={x} cy={y} rx={rr} ry={rr * 0.7} fill="#7A7484" stroke={INK} strokeWidth={4} />)}</g> : null; })}
    <Count t={t} to={40} dur={36} y={300} s={130} c={GOLD} sub="MORMINTE" />
  </g>
);
export const C40: S = ({ t }) => (   // "ani la rând, în același loc": a time-lapse: suns and moons arc over the same graves
  <g>
    <Fill c={`rgb(${Math.round(40 + 60 * Math.max(0, Math.sin(t * 0.25)))},${Math.round(40 + 50 * Math.max(0, Math.sin(t * 0.25)))},${Math.round(70 + 50 * Math.max(0, Math.sin(t * 0.25)))})`} />
    <circle cx={960 + Math.cos(t * 0.25 + Math.PI) * 900} cy={760 - Math.abs(Math.sin(t * 0.25)) * 600} r={60} fill={Math.sin(t * 0.25) > 0 ? '#FFF0C8' : '#E8E4F0'} />
    <Hills base={760} c="#2A2632" seed="c40" amp={40} />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${300 + i * 170} 800)`}>{[[0, 0, 36], [-34, 0, 26], [34, 0, 26], [0, -34, 26]].map(([x, y, r], q) => <ellipse key={q} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#6A6474" stroke={INK} strokeWidth={4} />)}</g>)}
    <Label t={t} x={960} y={150} text={`ANUL ${Math.min(500, Math.floor(t * 4))}`} s={46} />
  </g>
);
export const C41: S = ({ t }) => (   // "în Maroc": a map of NW Africa, the pin on the north-east of Morocco
  <PinMap t={t - 2} name="MAROC" px={1090} py={360} land="M 520 120 L 1500 100 L 1560 240 L 1500 400 L 1320 470 L 1200 620 L 1000 760 L 760 820 L 560 840 L 540 700 L 660 560 L 760 440 L 800 300 L 620 220 Z"
    extra={<path d="M 760 120 L 1500 110 L 1560 240" stroke="#8A7A9A" strokeWidth={3} fill="none" strokeDasharray="12 10" />} />
);
export const C42: S = ({ t }) => (   // "Peștera Porumbeilor": a huge cave mouth at sunset, pigeons bursting out
  <g>
    <CaveMouth t={t} id="c42" cliff="#7A5A48" inside="#FFC87A" day />
    {Array.from({ length: 18 }, (_, i) => { const k = ((t * 1.2 + i * 7) % 60) / 60, x = 960 + (random(`c42${i}`) - 0.5) * 300 + k * (random(`c42d${i}`) - 0.5) * 1800, y = 620 - k * 600; return <path key={i} d={`M ${x - 26} ${y} Q ${x - 12} ${y - 18 * Math.sin(t + i)} ${x} ${y} Q ${x + 12} ${y - 18 * Math.sin(t + i)} ${x + 26} ${y}`} stroke={SIL} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
    <Label t={t - 4} x={960} y={150} text="PEȘTERA PORUMBEILOR" s={50} />
  </g>
);
export const C43: S = ({ t }) => (   // "Acum vreo cincisprezece mii de ani": an hourglass of red sand pouring, the count
  <g>
    <Fill c="#1E1824" />
    <g transform="translate(560 480)">
      <path d="M -170 -320 L 170 -320 L 20 0 L 170 320 L -170 320 L -20 0 Z" fill="#E8E4F0" opacity={0.15} stroke={BONE} strokeWidth={8} />
      <path d={`M ${-150 + 120 * clamp(t / 60)} ${-300 + 280 * clamp(t / 60)} L ${150 - 120 * clamp(t / 60)} ${-300 + 280 * clamp(t / 60)} L 20 -10 L -20 -10 Z`} fill={OCHRE} />
      <path d={`M -150 300 L 150 300 L ${150 - 100 * clamp(t / 60)} ${300 - 200 * clamp(t / 60)} L ${-150 + 100 * clamp(t / 60)} ${300 - 200 * clamp(t / 60)} Z`} fill={OCHRE} />
      <line x1={0} y1={0} x2={0} y2={300} stroke={OCHRE} strokeWidth={6} />
      <rect x={-200} y={-350} width={400} height={30} rx={8} fill="#5A3A26" /><rect x={-200} y={320} width={400} height={30} rx={8} fill="#5A3A26" />
    </g>
    <Count t={t - 2} to={15000} dur={34} x={1260} y={500} s={170} c={GOLD} sub="DE ANI" />
  </g>
);
export const C44: S = ({ t }) => (   // "acolo au fost îngropați zeci de oameni": torchlit cave interior, rows of burials
  <g>
    <Fill c="#120E14" />
    <path d="M -200 -100 Q 960 300 2200 -100 L 2200 1300 L -200 1300 Z" fill="#2A2026" />
    <path d="M -200 560 Q 960 480 2200 560 L 2200 1300 L -200 1300 Z" fill="#3A2C28" />
    <Torch x={300} y={420} t={t} s={1.2} /><Torch x={1640} y={400} t={t + 7} s={1.2} />
    {Array.from({ length: 18 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return <g key={i} transform={`translate(${380 + c * 240 + r * 30} ${620 + r * 120}) scale(${0.45 + r * 0.15})`}><ellipse rx={240} ry={70} fill="#1A1210" /><Skel x={0} y={0} s={0.9} curl /></g>; })}
    <Label t={t - 4} x={960} y={170} text="ZECI DE OAMENI" c={GOLD} s={50} />
  </g>
);
export const C45: S = ({ t }) => <NV t={t} pose="think" id="nv45" line="DE CE ATUNCI?" c={BONE} tint="#3A5A3A" x={760} />;
export const C46: S = ({ t }) => (   // "oamenii începeau să stea mai mult într-un loc": nomads drop their bundles around a fire at dusk
  <g>
    <Back id="c46" t={t} top="#1E2038" mid="#A0603E" hz={760} lx={1500} ly={620} sun far={<Hills base={740} c="#3A2C34" seed="c46" amp={60} />} />
    <g transform="translate(960 820)"><circle cy={-60} r={260} fill="#FF8A3A" opacity={0.3} filter="url(#gsB48)" style={scr} />{[0, 1, 2].map((i) => <path key={i} d={`M ${-40 + i * 40} 0 Q ${-30 + i * 40} ${-90 - 20 * Math.sin(t * 0.7 + i)} ${-10 + i * 40} ${-140} Q ${10 + i * 40} -60 ${-40 + i * 40} 0 Z`} fill="#FFB04A" />)}</g>
    {[[520, false], [760, false], [1180, true], [1420, true]].map(([x, fl], i) => <g key={i}><Neo x={x as number} feet={860} s={0.85} pose={i % 2 ? 'stand' : 'carry'} face="happy" t={t + i * 7} ph={i} flip={fl as boolean} rim="#FF9A4A" /><ellipse cx={(x as number) + (fl ? -70 : 70)} cy={lerp(620, 840, easeOut(clamp((t - i * 5) / 14)))} rx={50} ry={34} fill="#6A4A30" stroke={INK} strokeWidth={5} /></g>)}
  </g>
);
export const C47: S = ({ t }) => (   // "îți îngropi morții lângă tine": a hut with a small stone grave right beside the door, smoke rising
  <g>
    <Back id="c47" t={t} top="#202640" mid="#6A5A6E" hz={780} lx={400} ly={260} moon stars far={<Hills base={760} c="#2A2834" seed="c47" />} />
    <Hut x={820} base={820} s={1.6} t={t} />
    <g transform="translate(1300 820)">{[[0, 0, 60], [-60, 0, 46], [60, 0, 46], [0, -60, 46]].map(([x, y, r], q) => <ellipse key={q} cx={x} cy={y - 20} rx={r} ry={r * 0.7} fill="#7A7484" stroke={INK} strokeWidth={5} />)}<Candle x={0} y={-90} t={t} /></g>
    <Neo x={1080} feet={840} s={0.8} pose="point" t={t} rim={P.lamp} />
  </g>
);
export const C48: S = ({ t }) => (   // "Acum vreo nouă mii de ani, în Turcia de azi": a map of Anatolia with the pin
  <PinMap t={t - 2} name="TURCIA DE AZI · ~9.000 ANI" px={980} py={520} land="M 280 360 L 520 300 L 780 320 L 1040 260 L 1320 280 L 1600 240 L 1720 360 L 1640 520 L 1460 640 L 1200 700 L 900 680 L 640 720 L 420 640 L 300 520 Z" />
);
export const C49: S = ({ t }) => (   // "exista un oraș fără străzi": bird's-eye of a honeycomb of flat roofs with hatches, people on the roofs
  <g>
    <Fill c="#3A2C24" />
    {Array.from({ length: 48 }, (_, i) => { const c = i % 8, r = Math.floor(i / 8), w = 220 + random(`c49w${i}`) * 30; return <g key={i}><rect x={c * 250 - 40 + (r % 2) * 20} y={r * 190 - 60} width={w} height={180} fill={['#B8906A', '#A88460', '#C49C74'][i % 3]} stroke="#5A4030" strokeWidth={8} /><rect x={c * 250 + 60} y={r * 190 - 10} width={50} height={30} fill="#140E0C" /></g>; })}
    {[[300, 300], [820, 500], [1340, 220], [1560, 640]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(t * 0.05 + i) * 30} ${y})`}><circle r={26} fill={SIL} /><ellipse cx={0} cy={36} rx={30} ry={20} fill={SIL} /></g>)}
    <Label t={t - 4} x={960} y={150} text="UN ORAȘ FĂRĂ STRĂZI" s={50} />
  </g>
);
export const C50: S = ({ t }) => (   // "intrai pe acoperiș, cu scara": ground-level, a woman climbs out of a roof hatch on a ladder
  <g>
    <Back id="c50" t={t} top="#283050" mid="#D09A6A" hz={500} lx={1500} ly={300} sun />
    <rect x={-200} y={500} width={2400} height={700} fill="#B8906A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 180 - 100} y={500} width={6} height={600} fill="#8A6448" opacity={0.5} />)}
    <rect x={880} y={480} width={200} height={50} fill="#140E0C" />
    <g stroke="#6A4A2A" strokeWidth={16} strokeLinecap="round"><line x1={910} y1={300} x2={910} y2={560} /><line x1={1050} y1={300} x2={1050} y2={560} />{[340, 400, 460].map((y) => <line key={y} x1={910} y1={y} x2={1050} y2={y} />)}</g>
    <Neo x={980} feet={lerp(780, 520, easeOut(clamp(t / 30)))} s={0.8} kind="mourner" pose="carry" face="happy" t={t} />
    <rect x={-200} y={520} width={2400} height={700} fill="#B8906A" />
    <Neo x={1500} feet={500} s={0.6} pose="walk" t={t} ph={2} flip />
  </g>
);
export const C51: S = ({ t }) => (   // "Iar morții?": the room empty, question marks floating over the floor
  <g>
    <NeoRoom t={t} sleepers={false} skulls={0} />
    <rect x={160} y={840} width={1600} height={260} fill="#5A4030" />
    {[[500, 700], [960, 640], [1400, 720]].map(([x, y], i) => <T key={i} x={x} y={y - 20 * Math.sin(t * 0.2 + i)} s={150} c={GOLD} k={popIn(t - i * 4, 6)}>?</T>)}
  </g>
);
export const C52: S = ({ t }) => (   // "Sub podea.": the camera sinks below the floor line: the dead lie in the earth
  <g transform={`translate(0 ${-lerp(0, 360, easeOut(clamp(t / 24)))})`}>
    <NeoRoom t={t} sleepers={false} glow={1} />
    <rect x={160} y={1100} width={1600} height={500} fill="#4A3426" />
    <Skel x={960} y={1220} s={1} curl glow={PURP} />
  </g>
);
export const C53: S = ({ t }) => (   // "Fix sub platforma pe care dormea familia": the platform close, family asleep, a dotted line down to the dead
  <g>
    <Fill c="#1A1410" />
    <rect x={160} y={380} width={1600} height={200} fill="#DDB482" stroke={INK} strokeWidth={10} />
    <Sleeper x={600} y={384} s={1.4} t={t} c="#7A4A3A" /><Sleeper x={1240} y={384} s={1.3} t={t + 20} c="#5A4A6A" flip />
    <Zzz x={420} y={240} t={t} s={1.2} />
    <rect x={-200} y={580} width={2400} height={700} fill="#4A3426" />
    <Skel x={600} y={820} s={1.3} curl glow={PURP} /><Skel x={1260} y={840} s={1.2} glow={PURP} />
    {[600, 1260].map((x) => <path key={x} d={`M ${x} 590 L ${x} 760`} stroke={GOLD} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 2} />)}
  </g>
);
export const C54: S = ({ t }) => (   // "Bunicul, părinții": layers of graves stacked under the floor, labelled by the generation
  <g>
    <Fill c="#2A1E16" />
    <rect x={-200} y={80} width={2400} height={90} fill="#DDB482" stroke={INK} strokeWidth={8} />
    {['#4A3426', '#42301F', '#3A2A1C'].map((c, i) => <rect key={i} x={-200} y={170 + i * 240} width={2400} height={240} fill={c} />)}
    {[['BUNICUL', 400, 300], ['PĂRINȚII', 1200, 520], ['STRĂBUNICII', 700, 760]].map(([l, x, y], i) => <g key={i} opacity={clamp((t - i * 8) / 6)}><Skel x={x as number} y={y as number} s={1} curl={i !== 1} glow={PURP} /><Label t={t - i * 8} x={(x as number) + 420} y={(y as number) + 10} text={l as string} s={44} /></g>)}
    <path d="M 300 290 Q 340 250 380 290" stroke="#4A6A9A" strokeWidth={20} fill="none" opacity={clamp(t / 6)} />
  </g>
);
export const C55: S = ({ t }) => (   // "Iar unii mai scoteau din când în când craniul": hands lift a skull out of the floor
  <g>
    <Fill c="#1E1612" />
    <circle cx={960} cy={420} r={460} fill="#FF9A4A" opacity={0.18} filter="url(#gsB48)" style={scr} />
    <rect x={-200} y={720} width={2400} height={500} fill="#4A3426" />
    <ellipse cx={960} cy={740} rx={300} ry={60} fill="#140E0C" />
    <Skull x={960} y={lerp(760, 460, easeOut(clamp(t / 24)))} s={3} />
    {[-1, 1].map((d) => <path key={d} d={`M ${960 + d * 700} 1100 Q ${960 + d * 400} 800 ${960 + d * 170} ${lerp(800, 500, easeOut(clamp(t / 24)))}`} stroke={SIL} strokeWidth={90} strokeLinecap="round" fill="none" />)}
  </g>
);
export const C56: S = ({ t }) => (   // "îl tencuiau": a hand smooths white plaster over the skull, shell eyes pressed in
  <g>
    <Fill c="#2A2026" />
    <circle cx={960} cy={480} r={420} fill={P.lamp} opacity={0.15} filter="url(#gsB48)" style={scr} />
    <Skull x={960} y={480} s={4.4} />
    <g opacity={clamp(t / 30)}><path d="M 800 300 Q 960 200 1120 300 Q 1160 480 1080 640 L 840 640 Q 760 480 800 300 Z" fill="#E8E0D4" stroke={INK} strokeWidth={8} />
      {[-70, 70].map((k) => <g key={k}><ellipse cx={960 + k} cy={470} rx={46} ry={22} fill="#F4EEE4" stroke={INK} strokeWidth={5} /><path d={`M ${960 + k - 40} 470 L ${960 + k + 40} 470`} stroke={INK} strokeWidth={4} /></g>)}
      <path d="M 960 500 L 940 560 L 980 560 Z" fill="#C8BCAC" /><path d="M 900 600 Q 960 620 1020 600" stroke="#8A2A1A" strokeWidth={8} fill="none" /></g>
    <g transform={`translate(${1200 + Math.sin(t * 0.4) * 80} ${380 + Math.cos(t * 0.4) * 60})`}><path d="M -60 -20 Q 0 -60 60 -20 L 80 40 L -80 40 Z" fill={SIL} /><path d="M 60 0 L 300 -100" stroke={SIL} strokeWidth={60} strokeLinecap="round" /></g>
  </g>
);
export const C57: S = ({ t }) => (   // "și îl puneau la loc de cinste": the plastered head on a wall niche, lamp-lit, the family looking up
  <g>
    <Fill c="#1A1214" />
    <rect x={460} y={100} width={1000} height={700} fill="#C49A6C" stroke={INK} strokeWidth={10} />
    <path d="M 800 260 L 800 560 L 1120 560 L 1120 260 Q 960 160 800 260 Z" fill="#8A6448" stroke={INK} strokeWidth={8} />
    <circle cx={960} cy={420} r={220} fill={P.lamp} opacity={0.35} filter="url(#gsB24)" style={scr} />
    <g transform="translate(960 450) scale(1.6)"><path d="M -60 -90 Q 0 -130 60 -90 Q 80 0 50 70 L -50 70 Q -80 0 -60 -90 Z" fill="#E8E0D4" stroke={INK} strokeWidth={5} />{[-24, 24].map((k) => <ellipse key={k} cx={k} cy={-20} rx={16} ry={8} fill="#F4EEE4" stroke={INK} strokeWidth={3} />)}<path d="M -20 40 Q 0 50 20 40" stroke="#8A2A1A" strokeWidth={5} fill="none" /></g>
    {[640, 1280].map((x, i) => <Neo key={x} x={x} feet={980} s={0.95} pose="stand" face="happy" t={t + i * 9} flip={i === 1} />)}
    <Label t={t - 6} x={960} y={150} text="LA LOC DE CINSTE" s={46} c={GOLD} />
  </g>
);
export const C58: S = ({ t }) => <NV t={t} pose="scheming" id="nv58" line="IMAGINEAZĂ-ȚI" c={PURP} tint="#4A2A6A" x={1160} />;
export const C59: S = ({ t }) => (   // "vine soacra în vizită": the mother-in-law climbs down the ladder with a bundle, eyebrows down
  <g>
    <NeoRoom t={t} sleepers={false} skulls={1} />
    <Sil x={1470} feet={lerp(360, 800, easeOut(clamp(t / 30)))} s={0.95} kind="mourner" pose="carry" face="angry" t={t} rim={P.lamp} />
    <Neo x={760} feet={820} s={0.95} pose="wave" face="happy" t={t} />
    <Label t={t - 6} x={1480} y={110} text="SOACRA" c={RED} s={48} />
  </g>
);
export const C60: S = ({ t }) => (   // "bunicul e sub pat, n-are cum să deranjeze": the skeleton under the platform waves and gives a thumbs up
  <g>
    <NeoRoom t={t} glow={1} sleepers={false} skulls={0} />
    <Sil x={1180} feet={590} s={0.75} kind="mourner" pose="shock" face="scared" t={t} rim={P.lamp} />
    <g transform={`translate(560 950) rotate(${Math.sin(t * 0.4) * 6})`}><Skull x={-180} y={-20} s={1.4} rot={-10} /><path d="M -110 0 L 180 0" stroke={BONE} strokeWidth={12} strokeLinecap="round" /><path d={`M -40 -10 L 0 -90 L ${10 + Math.sin(t * 0.6) * 20} -150`} stroke={BONE} strokeWidth={10} strokeLinecap="round" fill="none" /><circle cx={10} cy={-160} r={16} fill={BONE} /></g>
    <Bubble t={t - 8} x={560} y={700} text="SALUT!" tail={-1} s={42} />
  </g>
);
// ---------------------------------------------------------------- Egypt: cities of the dead
export const C61: S = ({ t }) => (   // "Apoi vin egiptenii": the Nile at sunset, pyramids, palms, a felucca
  <g>
    <Back id="c61" t={t} top="#28264A" mid="#E0985A" hz={640} lx={1180} ly={420} sun rays far={<Skyline base={640} c="#5A3E40" kind="egypt" seed="c61" />} />
    <rect x={-200} y={660} width={2400} height={140} fill="#4A6A8A" opacity={0.6} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={1180 - 200 + i * 20 - (i % 2) * 40} y={680 + i * 14} width={140 - i * 10} height={5} fill="#FFE0A0" opacity={0.6} />)}
    <g transform={`translate(${lerp(400, 700, t / 200)} 720)`}><path d="M -100 0 L 100 0 L 70 30 L -70 30 Z" fill={SIL} /><path d="M 0 0 L 0 -160 L 90 -20 Z" fill={SIL} /></g>
    <Label t={t - 4} x={960} y={150} text="EGIPT" s={54} />
  </g>
);
export const C62: S = ({ t }) => (   // "Mai în serios decât viața": a scale: a tiny mud house on one side, a huge tomb on the other, tipped
  <g>
    <Fill c="#2A1E2A" />
    <g transform="translate(960 380)">
      <rect x={-12} y={0} width={24} height={460} fill="#8A6A3A" /><path d="M -140 460 L 140 460 L 100 420 L -100 420 Z" fill="#8A6A3A" />
      <g transform={`rotate(${-14 * easeOut(clamp(t / 20))})`}><rect x={-560} y={-10} width={1120} height={20} fill={GOLD} stroke={INK} strokeWidth={5} />
        <g transform="translate(-480 0)"><path d="M -110 0 L -90 120 L 90 120 L 110 0" stroke={GOLD} strokeWidth={4} fill="none" /><rect x={-60} y={60} width={120} height={60} fill="#9A7050" stroke={INK} strokeWidth={5} /><Label t={t - 8} x={0} y={210} text="VIAȚA" s={40} /></g>
        <g transform="translate(480 0)"><path d="M -160 0 L -140 220 L 140 220 L 160 0" stroke={GOLD} strokeWidth={4} fill="none" /><path d="M -160 220 L 0 -10 L 160 220 Z" fill="#D8B878" stroke={INK} strokeWidth={6} /><Label t={t - 12} x={0} y={310} text="MOARTEA" s={40} c={GOLD} /></g></g>
    </g>
  </g>
);
export const C63: S = ({ t }) => (   // "Faraonii": a pharaoh silhouette on the palace terrace, the pyramid going up behind
  <g>
    <Back id="c63" t={t} top="#202848" mid="#C8885A" hz={720} lx={460} ly={360} sun far={<Skyline base={720} c="#5A4044" kind="egypt" seed="c63" />} />
    <rect x={1000} y={520} width={1100} height={60} fill="#C8A070" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, i) => <rect key={i} x={1040 + i * 210} y={580} width={60} height={400} fill="#B8905E" stroke={INK} strokeWidth={6} />)}
    <Sil x={1360} feet={520} s={0.85} kind="egypt" pose="point" t={t} rim={GOLD} flip />
    <Label t={t - 6} x={1360} y={130} text="FARAONUL" c={GOLD} s={46} />
  </g>
);
export const C64: S = ({ t }) => (   // "morminte cât un munte: piramidele": workers drag a block up a ramp, the pyramid rising
  <g>
    <Back id="c64" t={t} top="#3A4A6A" mid="#E8B47A" hz={820} lx={1600} ly={220} sun ground="#6A4E36" />
    <path d={`M 360 820 L 960 ${lerp(420, 200, clamp(t / 80))} L 1560 820 Z`} fill="#D8B878" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${400 + i * 70} ${780 - i * 60} L ${1520 - i * 70} ${780 - i * 60}`} stroke="#A88858" strokeWidth={4} />)}
    <path d="M 120 880 L 760 500 L 820 520 L 200 900 Z" fill="#B89868" stroke={INK} strokeWidth={6} />
    <g transform={`translate(${lerp(360, 520, clamp(t / 60))} ${lerp(720, 620, clamp(t / 60))}) rotate(-31)`}><rect x={-80} y={-80} width={160} height={90} fill="#E0C080" stroke={INK} strokeWidth={6} /></g>
    {[0, 1, 2, 3].map((i) => <Sil key={i} x={lerp(500, 660, clamp(t / 60)) + i * 70} feet={lerp(700, 600, clamp(t / 60)) - i * 40} s={0.4} kind="egypt" pose="walk" t={t + i * 6} ph={i} rim={GOLD} />)}
  </g>
);
export const C65: S = ({ t }) => (   // "străzi întregi de morminte": bird's-eye: a grid of mastaba tombs like city blocks
  <g>
    <Fill c="#C8A070" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={random(`c65${i}`) * 1920} cy={random(`c65y${i}`) * 1080} r={20 + random(`c65r${i}`) * 40} fill="#B8905E" opacity={0.5} />)}
    {Array.from({ length: 30 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6); return <g key={i} transform={`translate(${160 + c * 290} ${60 + r * 210})`}><rect x={0} y={0} width={210} height={140} fill="#E0C48C" stroke={INK} strokeWidth={6} /><rect x={20} y={20} width={170} height={100} fill="#D0B07A" /><rect x={14} y={140} width={210} height={20} fill="#000" opacity={0.25} /><rect x={90} y={50} width={30} height={40} fill="#3A2A1A" /></g>; })}
    <Label t={t - 4} x={960} y={540} text="STRĂZI DE MORMINTE" c={GOLD} s={56} />
  </g>
);
export const C66: S = ({ t }) => (   // "pentru nobili și slujitori": a noble's tomb with rows of little servant statuettes in front
  <g>
    <Fill c="#1E1620" />
    <circle cx={960} cy={420} r={520} fill={GOLD} opacity={0.12} filter="url(#gsB48)" style={scr} />
    <rect x={620} y={200} width={680} height={520} fill="#C8A070" stroke={INK} strokeWidth={8} /><rect x={860} y={420} width={200} height={300} fill="#2A1A12" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={660} y={240 + i * 40} width={600} height={12} fill="#8A6A3A" opacity={0.6} />)}
    {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${300 + (i % 6) * 264} ${820 + Math.floor(i / 6) * 90}) scale(${popIn(t - i, 6) * 0.5})`}><Sil x={0} feet={0} s={1} kind="egypt" pose="arms" t={t} rim={GOLD} shadow={false} /></g>)}
    <Label t={t - 6} x={960} y={140} text="NOBILI ȘI SLUJITORI" s={46} />
  </g>
);
export const C67: S = ({ t }) => (   // "Grecii au și un cuvânt": a Greek scholar writes on a scroll under a colonnade at night
  <g>
    <Back id="c67" t={t} top="#141A32" mid="#3A3050" hz={800} moon lx={1600} ly={180} stars />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={160 + i * 300} y={160} width={70} height={640} fill="#C8C0D0" stroke={INK} strokeWidth={6} /><rect x={140 + i * 300} y={140} width={110} height={30} fill="#C8C0D0" stroke={INK} strokeWidth={5} /></g>)}
    <rect x={-200} y={120} width={2400} height={30} fill="#C8C0D0" stroke={INK} strokeWidth={5} />
    <Candle x={1180} y={700} t={t} s={1.1} />
    <rect x={700} y={700} width={620} height={30} fill="#5A3A26" stroke={INK} strokeWidth={5} />
    <Sil x={860} feet={860} s={1} kind="greek" pose="point" t={t} rim={P.lamp} />
    <path d="M 920 690 L 1120 690 L 1120 650 Q 1020 670 920 650 Z" fill="#E8DDC4" stroke={INK} strokeWidth={4} />
  </g>
);
export const C68: S = ({ t }) => (   // "necropolă": the word splits into NEKROS (morți) + POLIS (oraș)
  <g>
    <Fill c="#1C1A28" />
    <T x={960} y={380} s={150} c={BONE} k={popIn(t, 6)}>NECROPOLĂ</T>
    <g opacity={clamp((t - 14) / 8)}><T x={600} y={640} s={100} c={PURP}>NEKROS</T><T x={600} y={730} s={50} c={BONE}>= MORȚI</T><T x={960} y={650} s={90} c={GOLD}>+</T><T x={1320} y={640} s={100} c={GOLD}>POLIS</T><T x={1320} y={730} s={50} c={BONE}>= ORAȘ</T></g>
  </g>
);
export const C69: S = ({ t }) => (   // "orașul morților": a ghost town of tombs under the moon, ghostly residents strolling
  <g>
    <Back id="c69" t={t} top="#0E1428" mid="#2E2A4A" hz={760} moon lx={960} ly={220} stars lc="#C8C0F0" />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={i * 230 - 60} y={560 - (i % 3) * 60} width={180} height={260 + (i % 3) * 60} fill="#4A4660" stroke={INK} strokeWidth={6} /><path d={`M ${i * 230 - 70} ${560 - (i % 3) * 60} L ${i * 230 + 30} ${500 - (i % 3) * 60} L ${i * 230 + 130} ${560 - (i % 3) * 60}`} fill="#3A3650" stroke={INK} strokeWidth={6} /><rect x={i * 230} y={720} width={60} height={100} fill="#1A1626" /></g>)}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t * 2 + i * 600) % 2200) - 200} ${740 + Math.sin(t * 0.2 + i) * 10})`} opacity={0.6}><path d="M -40 0 Q -50 -120 0 -140 Q 50 -120 40 0 L 26 -16 L 12 0 L 0 -16 L -14 0 L -26 -16 Z" fill="#E8E4FF" filter="url(#gsB6)" /><circle cx={-12} cy={-100} r={6} fill={INK} /><circle cx={12} cy={-100} r={6} fill={INK} /></g>)}
    <Fog t={t} y={820} o={0.35} />
  </g>
);
export const C70: S = ({ t }) => (   // "Cu străzi, cu case, cu provizii": a street of tomb-houses, one door creaking open with light
  <g>
    <Fill c="#18141E" />
    <path d="M -200 900 L 960 520 L 2200 900 Z" fill="#2A2430" />
    {[-1, 1].map((d) => Array.from({ length: 5 }, (_, i) => { const k = 1 - i * 0.17, x = 960 + d * (860 - i * 150) * 1, y = 900 - i * 70; return <g key={`${d}${i}`} transform={`translate(${x} ${y}) scale(${k})`}><rect x={-140} y={-420} width={280} height={420} fill="#C8A070" stroke={INK} strokeWidth={8} /><path d="M -160 -420 L 0 -500 L 160 -420 Z" fill="#B8905E" stroke={INK} strokeWidth={8} /><rect x={-50} y={-200} width={100} height={200} fill={i === 1 && d === 1 ? P.lamp : '#2A1A12'} opacity={i === 1 && d === 1 ? 0.4 + 0.5 * clamp(t / 20) : 1} stroke={INK} strokeWidth={6} /></g>; }))}
  </g>
);
export const C71: S = ({ f, t }) => (   // "Mâncare, mobilă, bijuterii": a burial chamber, the goods popping in on their words
  <g>
    <Fill c="#1A1210" />
    <rect x={120} y={120} width={1680} height={720} fill="#3A2A20" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={160} y={160 + i * 40} width={1600} height={10} fill={GOLD} opacity={0.15} />)}
    <circle cx={960} cy={480} r={520} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <g transform={`translate(420 760) scale(${popIn(since(f, 'Mâncare'), 6)})`}>{[[-100, 0], [0, -10], [100, 0]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M -40 0 Q -70 -90 -30 -150 L 30 -150 Q 70 -90 40 0 Z" fill="#B86A3A" stroke={INK} strokeWidth={5} /><rect x={-30} y={-170} width={60} height={20} fill="#9A5A30" stroke={INK} strokeWidth={4} /></g>)}<Label t={1} x={0} y={70} text="MÂNCARE" s={36} /></g>
    <g transform={`translate(960 760) scale(${popIn(since(f, 'mobilă'), 6)})`}><rect x={-160} y={-160} width={320} height={40} fill="#C8903A" stroke={INK} strokeWidth={5} /><rect x={-150} y={-120} width={20} height={120} fill="#C8903A" /><rect x={130} y={-120} width={20} height={120} fill="#C8903A" /><path d="M -170 -160 L -170 -300 Q -180 -320 -150 -320" stroke="#C8903A" strokeWidth={20} fill="none" /><Label t={1} x={0} y={70} text="MOBILĂ" s={36} /></g>
    <g transform={`translate(1500 760) scale(${popIn(since(f, 'bijuterii'), 6)})`}><rect x={-130} y={-140} width={260} height={140} fill="#8A5A2A" stroke={INK} strokeWidth={6} /><path d="M -130 -140 Q 0 -230 130 -140" fill="#9A6A3A" stroke={INK} strokeWidth={6} /><circle cy={-150} r={120} fill={GOLD} opacity={0.4} filter="url(#gsB24)" style={scr} />{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-90 + i * 30} cy={-150 - (i % 2) * 20} r={14} fill={i % 3 ? GOLD : '#4AA0C8'} stroke={INK} strokeWidth={3} />)}<Label t={1} x={0} y={70} text="BIJUTERII" s={36} c={GOLD} /></g>
  </g>
);
export const C72: S = ({ t }) => (   // "totul pentru viața de după": a soul's boat sails into a golden horizon
  <g>
    <Back id="c72" t={t} top="#1A1638" mid="#E8A060" hz={620} lx={960} ly={600} sun rays />
    <rect x={-200} y={620} width={2400} height={600} fill="#2A3048" />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={960 - 200 + (i % 3) * 60 - i * 6} y={650 + i * 30} width={200 + i * 30} height={6} fill="#FFE0A0" opacity={0.5 - i * 0.04} />)}
    <g transform={`translate(${lerp(500, 820, t / 150)} 700) scale(${lerp(1, 0.8, t / 150)})`}><path d="M -220 0 Q 0 60 220 0 L 260 -60 Q 0 0 -260 -60 Z" fill={SIL} stroke={GOLD} strokeWidth={3} /><Sil x={0} feet={-10} s={0.45} kind="egypt" pose="stand" t={t} rim={GOLD} shadow={false} /></g>
  </g>
);
export const C73: S = ({ t }) => (   // "unde e comoară": a gold sarcophagus glowing in the dark
  <g>
    <Fill c="#0E0A0C" />
    <circle cx={960} cy={480} r={600} fill={GOLD} opacity={0.18 + 0.05 * Math.sin(t * 0.2)} filter="url(#gsB48)" style={scr} />
    <g transform="translate(960 500)"><path d="M -160 -340 Q 0 -400 160 -340 L 180 300 Q 0 360 -180 300 Z" fill="#D8A83A" stroke={INK} strokeWidth={10} /><path d="M -120 -280 Q 0 -320 120 -280 L 110 -120 L -110 -120 Z" fill="#2F4A8A" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-200} rx={70} ry={80} fill="#E8C060" stroke={INK} strokeWidth={6} />{[-26, 26].map((k) => <ellipse key={k} cx={k} cy={-210} rx={14} ry={8} fill={INK} />)}<path d="M -130 -40 L 130 -40 M -140 60 L 140 60 M -150 160 L 150 160" stroke="#8A5A1A" strokeWidth={10} /></g>
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={960 + Math.cos(t * 0.05 + i) * 300} cy={480 + Math.sin(t * 0.07 + i) * 320} r={4} fill="#FFF4C0" opacity={0.5 + 0.5 * Math.sin(t * 0.3 + i)} />)}
  </g>
);
export const C74: S = ({ t }) => (   // "apar și hoții": tomb robbers creep down a sloping passage with torches
  <g>
    <Fill c="#14100E" />
    <path d="M -200 200 L 2200 700 L 2200 1300 L -200 1300 Z" fill="#3A2C22" /><path d="M -200 -200 L 2200 300 L 2200 -400 L -200 -400 Z" fill="#2A2018" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 200 - 200} ${-120 + i * 42} L ${i * 200} ${-80 + i * 42}`} stroke="#4A3A2E" strokeWidth={6} />)}
    {[0, 1, 2].map((i) => <g key={i}><Sil x={lerp(200, 900, clamp(t / 90)) + i * 220} feet={380 + (lerp(200, 900, clamp(t / 90)) + i * 220) * 0.208 + 120} s={0.85} kind="egypt" pose={i === 0 ? 'point' : 'walk'} face="scared" t={t + i * 6} ph={i} rim="#FF9A4A" /><Torch x={lerp(200, 900, clamp(t / 90)) + i * 220 + 70} y={300 + (lerp(200, 900, clamp(t / 90)) + i * 220) * 0.208 + 10} t={t + i * 5} s={0.7} /></g>)}
    <Label t={t - 4} x={1400} y={170} text="HOȚII" c={RED} s={56} />
  </g>
);
export const C75: S = ({ t }) => (   // "au fost jefuite": an empty chamber, the lid smashed, footprints, a JEFUIT stamp
  <g>
    <Fill c="#1A1412" />
    <rect x={160} y={140} width={1600} height={680} fill="#3A2C22" stroke={INK} strokeWidth={10} />
    <rect x={600} y={540} width={720} height={220} fill="#7A6A5A" stroke={INK} strokeWidth={8} />
    <g transform="translate(1360 760) rotate(-16)"><rect x={-360} y={-60} width={360} height={60} fill="#8A7A6A" stroke={INK} strokeWidth={6} /></g>
    <g transform="translate(560 760) rotate(20)"><rect x={0} y={-60} width={300} height={60} fill="#8A7A6A" stroke={INK} strokeWidth={6} /></g>
    {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={300 + i * 140} cy={800 + (i % 2) * 20} rx={20} ry={12} fill="#000" opacity={0.4} />)}
    <Stamp t={t - 10} x={960} y={380} text="JEFUIT" rot={-10} size={150} />
  </g>
);
export const C76: S = ({ t }) => <NV t={t} pose="facepalm" id="nv76" line="20 DE ANI DE MUNCĂ…" c={RED} tint="#6A4A2A" x={800} />;
export const C77: S = ({ t }) => (   // "vine unul cu o lopată într-o noapte": a tiny thief with a shovel at the foot of a moonlit pyramid
  <g>
    <Back id="c77" t={t} top="#0C1022" mid="#2A2A4A" hz={820} moon stars lx={1500} ly={180} ground="#3A3040" />
    <path d="M 160 820 L 960 160 L 1760 820 Z" fill="#6A6070" stroke={INK} strokeWidth={8} /><path d="M 960 160 L 1760 820 L 1200 820 Z" fill="#000" opacity={0.2} />
    <path d="M 900 820 Q 960 740 1020 820 Z" fill="#0A080C" />
    <Sil x={1080} feet={840} s={0.4} kind="egypt" pose="dig" face="happy" t={t} rim="#C8C0F0" tool />
    <Bubble t={t - 8} x={1260} y={640} text="PSST…" tail={1} s={38} />
  </g>
);
export const C78: S = ({ t }) => (   // "Asta da investiție.": a chart of the pharaoh's 'investment' plunging to zero
  <g>
    <Fill c="#1A1822" />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={300} y1={200 + i * 120} x2={1620} y2={200 + i * 120} stroke="#3A3650" strokeWidth={3} />)}
    <path d={`M 300 800 L 600 600 L 900 360 L 1100 260 ${t > 20 ? `L ${lerp(1100, 1600, clamp((t - 20) / 16))} ${lerp(260, 820, clamp((t - 20) / 16))}` : ''}`} stroke={t > 20 ? RED : GREEN} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M 1000 280 L 1100 180 L 1200 280 Z" fill="#D8B878" stroke={INK} strokeWidth={5} />
    <Head t={t - 22} text="ASTA DA INVESTIȚIE" c={RED} y={180} s={80} />
  </g>
);
