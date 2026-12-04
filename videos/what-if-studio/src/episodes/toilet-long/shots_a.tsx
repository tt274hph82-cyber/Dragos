import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Hut, Tree } from '../cimitire/shots';
import { Smoke, Stamp } from '../picasso-soba/shots';
import { LW, T, Head, scr, P, GOLD, RED, BONE, OCHRE, BLUE, PURP, GREEN, Fill, Back, Hills, Skyline, Fog, Label, Slab, PinMap, Bubble, XOut, popIn, clamp, lerp, easeOut, INK, Sil, Pirate, since, WATER, MARBLE, BRICK, STINK, Num, WordCard, PS, Latrine, Sponge, Bucket, RomanRoom, Bush, Rock, StoneHouse, GridCity, BrickLoo, Jar, MCol, LimeSeat, Pig, PigLoo, Cloaca, Goddess, Rat } from './kit';

// "Who invented the toilet?" 16:9, shots T1-T90: the Roman latrine hook, the pirate's intro, prehistory, Orkney,
// the Indus cities, Crete, Egypt, China's pig toilets, Rome's sewer and latrines. Each shot is its own place, angle
// or object. The cue on each line (// @cue) is the first words of the phrase the shot shows.
type S = React.FC<ShotProps>;
const Ripple: React.FC<{ t: number; y: number; c?: string }> = ({ t, y, c = WATER }) => <g>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${((i * 260 + t * 5) % 2200) - 200} ${y + (i % 3) * 30} q 50 -12 100 0 t 100 0`} stroke={c} strokeWidth={4} fill="none" opacity={0.5} />)}</g>;
const Stall: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-200} y={-260} width={400} height={400} fill="#3A3440" stroke={BONE} strokeWidth={8} /><rect x={-150} y={-220} width={300} height={360} fill="#2A2430" stroke={BONE} strokeWidth={6} /><circle cx={110} cy={-40} r={14} fill={BONE} /></g>
);

// ---------------------------------------------------------------- hook: Rome, 2,000 years ago
export const T1: S = ({ t }) => (   // @f:0 | HOOK: a packed Roman latrine, twenty men side by side, the headline over it
  <g>
    <RomanRoom t={t} id="t1" />
    <Latrine t={t} y={600} x0={120} n={10} dx={186} faces={['happy', 'shock', 'happy', 'neutral', 'happy', 'disgust', 'happy', 'neutral', 'shock', 'happy']} />
    <Head t={t + 6} text="20 STRANGERS. NO WALLS." c={BONE} y={180} s={84} kicker="ROME, 2,000 YEARS AGO" />
  </g>
);
export const T2: S = ({ t }) => (   // @You walk | a man steps through a bright archway into the dim latrine, seen from inside
  <g>
    <Fill c="#1A120E" />
    <path d="M 700 900 L 700 330 A 260 260 0 0 1 1220 330 L 1220 900 Z" fill="#FFE2A8" />
    <circle cx={960} cy={420} r={420} fill="#FFE2A8" opacity={0.3} filter="url(#gsB48)" style={scr} />
    <Sil x={lerp(1020, 900, clamp(t / 30))} feet={900} s={1.25} kind="roman" pose="walk" face="neutral" t={t * 1.5} rim="#FFE2A8" />
    <path d="M -100 900 L 2100 900 L 2100 1200 L -100 1200 Z" fill="#2A1E16" />
    <path d="M 700 900 L 300 1200 M 1220 900 L 1620 1200" stroke="#FFE2A8" strokeWidth={6} opacity={0.2} />
    <Label t={t - 6} x={960} y={190} text="PUBLIC TOILET" s={50} />
  </g>
);
export const T3: S = ({ t }) => (   // @there's twenty | bird's-eye: a long U of bench with twenty heads, counted
  <g>
    <Fill c="#3A3028" />
    <path d="M 160 120 L 1760 120 L 1760 900 L 1460 900 L 1460 360 L 460 360 L 460 900 L 160 900 Z" fill={MARBLE} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 20 }, (_, i) => { const p = i < 6 ? [310, 820 - i * 100] : i < 14 ? [360 + (i - 6) * 170, 240] : [1610, 240 + (i - 13) * 100]; return <g key={i} opacity={clamp((t - i * 1.2) / 3)}><circle cx={p[0]} cy={p[1]} r={46} fill="#1A1418" stroke={P.lamp} strokeWidth={4} /><circle cx={p[0] + 10} cy={p[1] - 6} r={6} fill="#FFF" /></g>; })}
    <Num t={t - 4} to={20} dur={24} y={650} s={220} c={GOLD} sub="GUYS ON THE BENCH" />
  </g>
);
export const T4: S = ({ t }) => (   // @Side by side | low close: three Romans shoulder to shoulder, eyes sliding sideways
  <g>
    <RomanRoom t={t} id="t4" c="#5A3A30" lamp={false} />
    <circle cx={960} cy={300} r={520} fill={P.lamp} opacity={0.18} filter="url(#gsB48)" style={scr} />
    <Latrine t={t} y={780} x0={560} n={3} dx={400} s={1.6} gutter={false} faces={['shock', 'neutral', 'disgust']} />
    <Label t={t - 8} x={960} y={140} text="SIDE BY SIDE" s={48} />
  </g>
);
export const T5: S = ({ t }) => (   // @No walls | a modern stall icon, crossed out
  <g>
    <Fill c="#16141E" />
    <Stall x={960} y={520} s={1.1} />
    <XOut t={t - 4} x={960} y={480} r={240} />
    <Head t={t - 2} text="NO WALLS" c={BONE} y={900} s={96} />
  </g>
);
export const T6: S = ({ t }) => (   // @No doors | an empty stone doorway, bare hinge pins, wind blowing through
  <g>
    <Back id="t6" t={t} top="#2A3048" mid="#7A5A4A" hz={860} lx={960} ly={500} lc="#FFE2A8" />
    <rect x={500} y={160} width={920} height={720} fill="#6A5A4C" stroke={INK} strokeWidth={10} />
    <path d="M 700 880 L 700 380 A 260 200 0 0 1 1220 380 L 1220 880 Z" fill="#FFE2A8" opacity={0.75} />
    {[460, 700].map((y) => <rect key={y} x={680} y={y} width={36} height={18} fill="#2A2420" />)}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${720 + ((t * 9 + i * 90) % 500)} ${430 + i * 60} q 40 -10 80 0`} stroke="#FFF" strokeWidth={4} fill="none" opacity={0.4} />)}
    <Head t={t - 2} text="NO DOORS" c={BONE} y={140} s={86} />
  </g>
);
export const T7: S = ({ t }) => (   // @They're chattin' | low three-quarter view: five men mid-laugh, a blurred column in the foreground, bubbles
  <g>
    <RomanRoom t={t} id="t7" c="#4A3030" />
    <Latrine t={t} y={700} x0={620} n={5} dx={250} s={1.2} faces={['happy', 'happy', 'shock', 'happy', 'happy']} />
    <rect x={40} y={-100} width={300} height={1300} fill="#1A1210" filter="url(#gsB12)" />
    <Bubble t={t - 2} x={760} y={240} text="…AND THEN" s={40} />
    <Bubble t={t - 8} x={1180} y={200} text="HA HA HA!" s={44} tail={0} />
    <Bubble t={t - 14} x={1620} y={260} text="NO WAY!" s={40} tail={1} />
  </g>
);
export const T8: S = ({ t }) => (   // @makin' deals | close: two hands clasp over the bench, a coin pouch between them
  <g>
    <Fill c="#2A1E18" />
    <circle cx={960} cy={420} r={500} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={-100} y={620} width={2200} height={80} fill={MARBLE} stroke={INK} strokeWidth={8} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${960 + sd * lerp(460, 70, easeOut(clamp(t / 14)))} 470) scale(${sd} 1)`}><path d="M -600 60 L -60 30 L -60 -40 L -600 -60 Z" fill="#C8B8A0" stroke={INK} strokeWidth={6} /><path d="M -70 -50 Q 20 -60 40 -10 Q 30 40 -60 40 Z" fill={SKINC} stroke={INK} strokeWidth={6} /></g>)}
    <g transform="translate(960 600)"><path d="M -60 0 Q -70 -80 0 -90 Q 70 -80 60 0 Z" fill="#6A4A2A" stroke={INK} strokeWidth={6} /><path d="M -30 -84 L 0 -110 L 30 -84" stroke={GOLD} strokeWidth={8} fill="none" /></g>
    <Label t={t - 10} x={960} y={160} text="DEAL!" s={60} c={GOLD} />
  </g>
);
const SKINC = '#C88A64';
export const T9: S = ({ t }) => (   // @And in the middle | the bench from the front, a spotlight finds a bucket on the floor
  <g>
    <RomanRoom t={t} id="t9" c="#3A2626" lamp={false} />
    <rect x={-200} y={-200} width={2400} height={1400} fill="#000" opacity={0.45} />
    <Latrine t={t} y={520} x0={260} n={8} dx={200} gutter={false} s={0.8} />
    <ellipse cx={960} cy={830} rx={260} ry={50} fill="#FFE2A8" opacity={0.4} filter="url(#gsB12)" />
    <path d="M 860 -100 L 700 830 L 1220 830 L 1060 -100 Z" fill="#FFE2A8" opacity={0.08} />
    <Bucket x={960} y={820} s={1.1} sponge t={t} />
  </g>
);
export const T10: S = ({ t }) => (   // @a sponge on | macro on the sponge on its stick, a label pops
  <g>
    <Fill c="#1E1A22" />
    <circle cx={960} cy={360} r={420} fill="#FFE08A" opacity={0.16} filter="url(#gsB48)" style={scr} />
    <Sponge x={960} y={940} s={2.2} rot={Math.sin(t * 0.05) * 4} glow wet={t} />
    <Label t={t - 6} x={1440} y={300} text="TERSORIUM" s={46} c={GOLD} />
    <T x={1440} y={380} s={34} c={BONE}>sponge on a stick</T>
  </g>
);
export const T11: S = ({ t }) => (   // @For wipin' | a Roman stares at the stick in his hand, disgusted
  <g>
    <RomanRoom t={t} id="t11" c="#5A3030" />
    <Sil x={800} feet={1000} s={1.45} kind="roman" pose="carry" face="disgust" t={t} rim={P.lamp} />
    <Sponge x={1080} y={760} s={1.1} rot={20} />
    <Head t={t - 4} text="FOR WIPIN'." c={BONE} y={170} s={84} />
  </g>
);
export const T12: S = ({ t }) => (   // @And that sponge | diagram: the sponge hops along a row of heads, arrows between them
  <g>
    <Fill c="#141822" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><circle cx={260 + i * 280} cy={640} r={80} fill="#1A1418" stroke={P.lamp} strokeWidth={5} /><circle cx={280 + i * 280} cy={630} r={10} fill="#FFF" /><rect x={200 + i * 280} y={720} width={120} height={120} fill="#1A1418" stroke={P.lamp} strokeWidth={5} /></g>)}
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${300 + i * 280} 520 Q ${400 + i * 280} 420 ${500 + i * 280} 520`} stroke={GOLD} strokeWidth={8} fill="none" strokeDasharray="16 12" opacity={clamp((t - i * 5) / 4)} />)}
    <Sponge x={lerp(260, 1660, clamp(t / 50))} y={560 - Math.abs(Math.sin((t / 50) * Math.PI * 5)) * 80} s={0.7} rot={-10} />
    <Label t={t - 2} x={960} y={200} text="NEXT!" s={60} c={GOLD} />
  </g>
);
export const T13: S = ({ t }) => (   // @Most likely | the next man takes the dripping sponge, face crumpling
  <g>
    <Back id="t13" t={t} top="#1E2434" mid="#5A3A3A" hz={900} lx={500} ly={300} lc={P.lamp} />
    <Sil x={1180} feet={1060} s={1.55} kind="roman" pose="point" face="disgust" t={t} rim={P.lamp} flip />
    <Sponge x={820} y={880} s={1.4} rot={-14} wet={t} />
    <Head t={t - 4} text="MOST LIKELY… SHARED" c={GOLD} y={160} s={70} />
  </g>
);
// ---------------------------------------------------------------- the pirate's intro
export const T14: S = ({ t }) => <PS t={t} pose="front" id="p14" v={0} line="WHO INVENTED THE TOILET?" />;   // @Today I'm | the host walks in
export const T15: S = ({ t }) => <PS t={t} pose="point" id="p15" v={1} x={860} line="TRUST ME, BUDDY" c={BONE} />;   // @And trust me
export const T16: S = ({ t }) => (   // @you're gonna wash | close: two hands scrubbing under a jug of water, a big x2
  <g>
    <Fill c="#1A1E26" />
    <circle cx={960} cy={420} r={460} fill="#8AD0F0" opacity={0.15} filter="url(#gsB48)" style={scr} />
    <path d={`M 860 120 Q 900 300 ${900 + Math.sin(t) * 6} 460`} stroke={WATER} strokeWidth={30} fill="none" opacity={0.8} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${960 + sd * (40 + Math.sin(t * 0.8) * 30)} 560) rotate(${sd * 30 + Math.sin(t * 0.8) * 10})`}><path d="M -50 -120 Q 50 -140 60 -20 Q 60 60 0 80 Q -60 60 -60 -20 Z" fill={SKINC} stroke={INK} strokeWidth={6} /></g>)}
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={760 + random(`b16${i}`) * 400} cy={500 - ((t * 3 + i * 30) % 260)} r={10 + (i % 3) * 6} fill="none" stroke="#E8F8FF" strokeWidth={3} />)}
    <Num t={t - 4} to={2} dur={10} x={1500} y={480} s={240} c={GOLD} pre="×" />
  </g>
);
export const T17: S = ({ t }) => <PS t={t} pose="smug" id="p17" v={2} line="THAT'S FOR REAL" />;   // @That's for real
// ---------------------------------------------------------------- prehistory
export const T18: S = ({ t }) => (   // @Let's start | time rewinds: rings rush outward, the years count back
  <g>
    <Fill c="#14121E" />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={960} cy={480} r={60 + ((i * 70 + t * 18) % 980)} fill="none" stroke={OCHRE} strokeWidth={3} opacity={0.3 * (1 - ((i * 70 + t * 18) % 980) / 980)} />)}
    <Num t={t} to={300000} dur={40} y={540} s={170} c={GOLD} pre="◀◀ " sub="YEARS BACK" />
  </g>
);
export const T19: S = ({ t }) => (   // @Like, way back | dawn over an empty grassland, a lone tree, mist
  <g>
    <Back id="t19" t={t} top="#2A3450" mid="#D8905A" hz={720} lx={1400} ly={520} sun rays far={<Hills base={720} c="#3A3040" seed="t19" amp={140} />} />
    <Hills base={860} c="#2A3024" seed="t19b" amp={60} />
    <Tree x={520} base={830} s={1.2} c="#1E2A1E" />
    <Fog t={t} y={760} c="#E8C8A8" o={0.25} />
  </g>
);
export const T20: S = ({ t }) => (   // @For hundreds | a band of hunters crosses the plain at noon, small under a big sky
  <g>
    <Back id="t20" t={t} top="#3A5878" mid="#D8C090" hz={740} lx={400} ly={200} sun far={<Hills base={740} c="#6A6A5A" seed="t20" amp={60} />} />
    {Array.from({ length: 6 }, (_, i) => <Sil key={i} x={lerp(300, 1500, clamp(t / 120)) + i * 110} feet={800 + (i % 2) * 20} s={0.5} kind="neo" pose="walk" face="neutral" t={t + i * 7} rim="#FFE2A8" />)}
    <Head t={t - 4} text="THE FIRST TOILET?" c={BONE} y={190} s={80} />
  </g>
);
export const T21: S = ({ t }) => (   // @A bush | a bush rustles, a caveman's head peeks over the top
  <g>
    <Back id="t21" t={t} top="#2A4048" mid="#A8B878" hz={780} lx={1600} ly={180} sun />
    <Sil x={960} feet={lerp(1260, 1180, easeOut(clamp((t - 10) / 10)))} s={1.4} kind="neo" pose="stand" face="happy" t={t} rim="#FFE2A8" shadow={false} />
    <Bush x={960} base={980} s={2.2} t={t} shake={t < 10 ? 8 : 0} />
    <Label t={t - 2} x={960} y={150} text="A BUSH" s={56} />
  </g>
);
export const T22: S = ({ t }) => (   // @A river | a river bend at dusk, a figure at the bank with his back turned
  <g>
    <Back id="t22" t={t} top="#24304A" mid="#C88A6A" hz={620} lx={1300} ly={420} sun far={<Hills base={620} c="#3A3448" seed="t22" amp={90} />} />
    <path d="M -100 1100 Q 600 760 1100 700 Q 1600 650 2100 680 L 2100 1100 Z" fill="#3A5A6A" />
    <Ripple t={t} y={800} c="#8AB8C8" />
    <path d="M -100 1100 Q 400 840 700 880 L 760 1100 Z" fill="#2A3024" />
    <Sil x={460} feet={930} s={1} kind="neo" pose="stand" face="neutral" t={t} rim="#FFC890" flip />
    <Label t={t - 2} x={1300} y={170} text="A RIVER" s={56} />
  </g>
);
export const T23: S = ({ t }) => (   // @Behind a rock | a huge boulder, two eyes and the top of a head over its edge
  <g>
    <Back id="t23" t={t} top="#30304A" mid="#B88A6A" hz={800} lx={300} ly={240} sun />
    <Sil x={1120} feet={1180} s={1.3} kind="neo" pose="stand" face="shock" t={t} rim="#FFE2A8" shadow={false} />
    <Rock x={960} base={980} s={2.6} />
    <Label t={t - 2} x={960} y={150} text="BEHIND A ROCK" s={56} />
  </g>
);
export const T24: S = ({ t }) => (   // @Wherever you were | a hunter mid-chase freezes, hand on his belly
  <g>
    <Back id="t24" t={t} top="#2A3A5A" mid="#D8A870" hz={780} lx={1600} ly={260} sun far={<Hills base={780} c="#5A5048" seed="t24" amp={70} />} />
    <Sil x={900} feet={980} s={1.5} kind="neo" pose="shock" face="scared" t={t} rim="#FFE2A8" />
    <Bubble t={t - 6} x={1320} y={300} text="UH-OH." s={56} tail={1} />
    <Head t={t - 14} text="NATURE CALLS" c={GOLD} y={150} s={70} />
  </g>
);
export const T25: S = ({ t }) => (   // @Then people settle | a village of round huts and fields, smoke rising
  <g>
    <Back id="t25" t={t} top="#28344C" mid="#C8986A" hz={700} lx={1500} ly={300} sun far={<Hills base={700} c="#4A4240" seed="t25" amp={80} />} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -100 ${720 + i * 50} L 2100 ${740 + i * 50}`} stroke={i % 2 ? '#5A6A3A' : '#6A5A3A'} strokeWidth={46} />)}
    {[300, 640, 980, 1320, 1660].map((x, i) => <Hut key={i} x={x} base={760 + (i % 2) * 40} s={0.9} t={t + i * 10} />)}
    <Label t={t - 4} x={960} y={150} text="VILLAGES" s={56} />
  </g>
);
export const T26: S = ({ t }) => (   // @and boom | a green stink cloud blooms over the huts, PROBLEM
  <g>
    <Back id="t26" t={t} top="#2A3038" mid="#7A8A4A" hz={760} lx={960} ly={300} lc="#B8D060" />
    {[400, 960, 1520].map((x, i) => <Hut key={i} x={x} base={860} s={1} t={t} lit={false} />)}
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={500 + i * 120} cy={520 - Math.sin(i) * 60} r={lerp(20, 140, easeOut(clamp(t / 14)))} fill={STINK} opacity={0.35} filter="url(#gsB24)" />)}
    <Stamp t={t - 6} x={960} y={300} text="PROBLEM!" size={110} />
  </g>
);
export const T27: S = ({ t }) => (   // @Same place, every | calendar days flip over the same muddy corner behind a hut
  <g>
    <Back id="t27" t={t} top="#2A2A3A" mid="#8A6A4A" hz={760} lx={1600} ly={260} />
    <Hut x={1500} base={880} s={1.2} t={t} />
    <ellipse cx={700} cy={900} rx={lerp(80, 320, clamp(t / 60))} ry={lerp(20, 60, clamp(t / 60))} fill="#4A3418" />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${600 + i * 60} 860 q -20 -30 0 -60 t 0 -60`} stroke={STINK} strokeWidth={8} fill="none" opacity={clamp(t / 40) * 0.8} />)}
    <g transform="translate(700 400) rotate(-4)"><rect x={-150} y={-150} width={300} height={280} rx={12} fill="#F2EADA" stroke={INK} strokeWidth={7} /><rect x={-150} y={-150} width={300} height={70} rx={12} fill={RED} stroke={INK} strokeWidth={7} /><text y={-100} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#FFF">DAY</text><text y={80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#1E1A24">{1 + Math.floor(t / 4)}</text></g>
  </g>
);
export const T28: S = ({ t }) => (   // @more and more | rows of villagers filling the frame, the count jumping
  <g>
    <Back id="t28" t={t} top="#202638" mid="#6A5060" hz={600} lx={960} ly={260} />
    {Array.from({ length: Math.min(60, Math.floor(t / 1.2) + 4) }, (_, i) => <Sil key={i} x={140 + (i % 12) * 150 + (Math.floor(i / 12) % 2) * 70} feet={620 + Math.floor(i / 12) * 90} s={0.36 + Math.floor(i / 12) * 0.05} kind="neo" pose="stand" face={i % 5 ? 'neutral' : 'disgust'} t={t + i * 3} rim="#FFC890" shadow={false} />)}
    <Num t={t} to={500} dur={50} y={220} s={150} c={GOLD} sub="PEOPLE" />
  </g>
);
export const T29: S = ({ t }) => (   // @You know where | flies circle a dark corner of the village, the camera keeps its distance
  <g>
    <Back id="t29" t={t} top="#1A1E28" mid="#4A5038" hz={780} lx={300} ly={300} lc="#B8D060" />
    <Hut x={500} base={880} s={1} t={t} lit={false} />
    <ellipse cx={1300} cy={900} rx={300} ry={60} fill="#3A2A14" />
    {Array.from({ length: 14 }, (_, i) => { const a = t * (0.15 + i * 0.01) + i; return <g key={i} transform={`translate(${1300 + Math.cos(a) * (80 + i * 12)} ${700 + Math.sin(a * 1.3) * 80})`}><circle r={6} fill="#0A0A0A" /><ellipse cx={-6} cy={-6} rx={7} ry={3} fill="#DDD" opacity={0.6} /></g>; })}
    <Head t={t - 4} text="YOU KNOW WHERE THIS IS GOIN'" c={BONE} y={170} s={60} />
  </g>
);
// ---------------------------------------------------------------- Orkney
export const T30: S = ({ t }) => <g><Fill c="#1A1820" /><Slab t={t} lines={['5,000', 'YEARS AGO']} /></g>;   // @About five | a carved slab
const ORK = 'M 760 160 L 860 120 L 980 150 L 1040 230 L 1000 320 L 1080 400 L 1040 520 L 960 600 L 900 760 L 800 880 L 720 820 L 680 700 L 740 600 L 700 500 L 760 400 L 700 300 Z';
export const T31: S = ({ t }) => <PinMap t={t - 4} land={ORK} px={940} py={190} name="ORKNEY, SCOTLAND" extra={<g>{Array.from({ length: 4 }, (_, i) => <circle key={i} cx={900 + i * 50} cy={140 - i * 20} r={18} fill="#4A4058" stroke="#8A7A9A" strokeWidth={4} />)}</g>} />;   // @on a cold
export const T32: S = ({ t }) => (   // @folks built stone | grass-roofed stone houses dug into a dune by the grey sea, smoke, wind
  <g>
    <Back id="t32" t={t} top="#2A3240" mid="#7A8A98" hz={560} lx={1500} ly={200} />
    <path d="M -100 560 L 2100 560 L 2100 680 L -100 680 Z" fill="#3A4A58" />
    <Ripple t={t * 2} y={600} c="#C8D8E8" />
    <path d="M -100 1100 L -100 700 Q 600 620 1200 680 Q 1700 640 2100 700 L 2100 1100 Z" fill="#4A5A38" />
    {[[500, 780], [960, 760], [1420, 790]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={220} ry={110} fill="#6A6258" stroke={INK} strokeWidth={7} /><path d={`M ${x - 230} ${y} Q ${x} ${y - 200} ${x + 230} ${y}`} fill="#3E5A2E" stroke={INK} strokeWidth={7} /><rect x={x - 30} y={y - 10} width={60} height={70} fill="#14100C" /><Smoke x={x + 40} y={y - 120} t={t + i * 20} s={0.8} c="#8A8A90" /></g>)}
    {Array.from({ length: 30 }, (_, i) => <line key={i} x1={((i * 97 + t * 30) % 2200) - 100} y1={(i * 53) % 900} x2={((i * 97 + t * 30) % 2200) - 60} y2={(i * 53) % 900 + 20} stroke="#C8D8E8" strokeWidth={3} opacity={0.5} />)}
    <Label t={t - 6} x={960} y={160} text="STONE HOUSES" s={52} />
  </g>
);
export const T33: S = ({ t }) => <g><StoneHouse t={t} drain={t > 10 ? 1 : 0} /><Label t={t - 10} x={1600} y={960} text="DRAIN" s={46} c={WATER} /></g>;   // @with little drains | cut-away: a cell in the wall, a drain lights up under the floor
export const T34: S = ({ t }) => (   // @Some experts | a modern archaeologist kneels in the ruin with a brush and a lamp
  <g>
    <Back id="t34" t={t} top="#3A4A5A" mid="#B8B0A0" hz={500} lx={1500} ly={200} />
    <path d="M -100 520 L 2100 520 L 2100 1100 L -100 1100 Z" fill="#6A6258" />
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={100 + (i % 10) * 180} y={560 + Math.floor(i / 10) * 110} width={170} height={70} rx={10} fill={['#7A7268', '#827A70', '#6E665C'][i % 3]} stroke="#3A342E" strokeWidth={4} />)}
    <rect x={1200} y={700} width={260} height={180} fill="#1A1612" stroke="#3A342E" strokeWidth={8} />
    <Sil x={900} feet={920} s={1.2} kind="modern" pose="point" face="happy" t={t} rim="#FFE2A8" />
    <Head t={t - 4} text="SOME EXPERTS THINK…" c={BONE} y={170} s={70} />
  </g>
);
export const T35: S = ({ t }) => (   // @those were the first | the wall cell framed by an iris, a question-mark label
  <g>
    <StoneHouse t={t} drain={1} fire={false} />
    <rect x={-200} y={-200} width={2400} height={1500} fill="#000" opacity={0.55} />
    <circle cx={1430} cy={700} r={lerp(600, 260, easeOut(clamp(t / 12)))} fill="none" stroke={GOLD} strokeWidth={10} />
    <Head t={t - 6} text="THE FIRST INDOOR TOILET?" c={GOLD} y={200} s={72} />
  </g>
);
export const T36: S = ({ t }) => <PS t={t} pose="think" id="p36" v={3} line="CAN YOU IMAGINE?" c={BONE} />;   // @Can you imagine
export const T37: S = ({ t }) => (   // @Freezin' wind | sideways rain, a hunched man in furs pushing against the wind
  <g>
    <Back id="t37" t={t} top="#1A222E" mid="#4A5A68" hz={820} lx={300} ly={200} />
    <path d="M -100 820 L 2100 820 L 2100 1100 L -100 1100 Z" fill="#2E3A2A" />
    {Array.from({ length: 80 }, (_, i) => <line key={i} x1={((i * 61 + t * 40) % 2400) - 200} y1={(i * 37) % 1000} x2={((i * 61 + t * 40) % 2400) - 120} y2={(i * 37) % 1000 + 14} stroke="#C8D8E8" strokeWidth={3} opacity={0.5} />)}
    <g transform={`rotate(14 900 1000)`}><Sil x={900} feet={1000} s={1.3} kind="neo" pose="walk" face="sad" t={t * 0.6} rim="#9AB0C8" /></g>
    <Label t={t - 4} x={1500} y={160} text="RAIN SIDEWAYS" s={48} />
  </g>
);
export const T38: S = ({ t }) => (   // @and you got | low by the hearth: fire in front, a grinning man points at the little toilet niche in the wall
  <g>
    <Fill c="#20160E" />
    <rect x={-100} y={-100} width={2200} height={900} fill="#5A4A3A" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i % 6) * 340 - 60 + (Math.floor(i / 6) % 2) * 170} y={Math.floor(i / 6) * 170 - 60} width={330} height={160} rx={12} fill="#6A5A48" stroke="#2A2018" strokeWidth={6} />)}
    <rect x={1240} y={420} width={300} height={260} fill="#140E0A" stroke="#2A2018" strokeWidth={10} />
    <rect x={1260} y={600} width={260} height={30} fill="#3A2C20" />
    <rect x={-100} y={800} width={2200} height={400} fill="#2E2218" />
    <circle cx={960} cy={700} r={520} fill="#FF9A3A" opacity={0.22 + 0.04 * Math.sin(t * 0.6)} filter="url(#gsB48)" style={scr} />
    <Sil x={820} feet={900} s={1.4} kind="neo" pose="point" face="happy" t={t} rim="#FFB45A" />
    <g transform="translate(400 1000)">{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-120 + i * 60} 0 Q ${-140 + i * 60 + Math.sin(t * 0.5 + i) * 20} -160 ${-100 + i * 60} ${-240 - (i % 2) * 60} Q ${-60 + i * 60} -140 ${-80 + i * 60} 0 Z`} fill={i % 2 ? '#FFC050' : '#FF7A2A'} />)}</g>
    <Label t={t - 4} x={1390} y={360} text="TOILET INSIDE!" s={44} c={GOLD} />
  </g>
);
export const T39: S = ({ t }) => <PS t={t} pose="thumbs" id="p39" v={1} x={1000} line="LUXURY, BABY" />;   // @That's luxury
// ---------------------------------------------------------------- the Indus valley
export const T40: S = ({ t }) => (   // @But the real pros | a brick city glowing at golden hour along a wide river
  <g>
    <Back id="t40" t={t} top="#3A3050" mid="#E8A060" hz={640} lx={1500} ly={420} sun rays far={<Skyline base={640} c="#6A3A2A" kind="neo" seed="t40" lit="#FFC870" />} />
    <path d="M -100 700 L 2100 680 L 2100 820 L -100 840 Z" fill="#4A6A7A" />
    <Ripple t={t} y={740} c="#FFE2A8" />
    <path d="M -100 840 L 2100 820 L 2100 1100 L -100 1100 Z" fill="#3A2A20" />
    <Head t={t - 4} text="THE REAL PROS" c={GOLD} y={180} s={84} />
  </g>
);
const IND = 'M 520 120 L 760 100 L 900 220 L 1060 260 L 1200 420 L 1260 600 L 1180 760 L 1000 880 L 820 900 L 700 780 L 600 620 L 540 460 L 480 300 Z';
export const T41: S = ({ t }) => <PinMap t={t - 4} land={IND} px={860} py={560} name="INDUS VALLEY" extra={<path d="M 700 160 Q 820 360 860 560 Q 900 720 980 880" stroke={WATER} strokeWidth={14} fill="none" />} />;   // @in the Indus
export const T42: S = ({ t }) => <g><Fill c="#2A1A14" /><Num t={t - 2} to={4000} dur={30} y={520} s={220} c={GOLD} post="+" sub="YEARS AGO" /></g>;   // @more than four
export const T43: S = ({ t }) => <GridCity t={t} k={clamp(t / 30)} />;   // @Whole cities | the grid draws itself block by block from above
export const T44: S = ({ t }) => (   // @Lots of houses | street level: a row of flat-roofed brick houses, a pipe from each lights up down to the drain
  <g>
    <Back id="t44" t={t} top="#3A3050" mid="#E0A070" hz={760} lx={960} ly={260} sun />
    {Array.from({ length: 5 }, (_, i) => { const x = 60 + i * 380; return <g key={i}><rect x={x} y={300 + (i % 2) * 60} width={340} height={460 - (i % 2) * 60} fill={['#9A5A3A', '#8A4A32', '#A0603E'][i % 3]} stroke={INK} strokeWidth={6} /><rect x={x + 130} y={600} width={80} height={160} fill="#2A140C" /><rect x={x + 40} y={400 + (i % 2) * 40} width={60} height={60} fill="#2A140C" /><path d={`M ${x + 280} 700 L ${x + 280} 840 L ${x + 380} 840`} stroke={t > 6 + i * 5 ? WATER : '#5A3A2A'} strokeWidth={18} fill="none" /></g>; })}
    <rect x={-100} y={820} width={2200} height={60} fill="#5A3020" stroke={INK} strokeWidth={6} />
    <rect x={-100} y={880} width={2200} height={300} fill="#7A4A30" />
    <Label t={t - 4} x={960} y={160} text="LOTS OF HOUSES" s={52} />
  </g>
);
export const T45: S = ({ t }) => <BrickLoo t={t} />;   // @their own brick | the brick seat in section, the chute down to the drain
export const T46: S = ({ t }) => (   // @covered drains | street level: brick paving, a lifted cover shows water running beneath
  <g>
    <Back id="t46" t={t} top="#3A3A50" mid="#D8A070" hz={420} lx={960} ly={260} sun />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${960 + sd * 120} 420 L ${960 + sd * 1100} 1100 L ${960 + sd * 2000} 1100 L ${960 + sd * 2000} 0 L ${960 + sd * 120} 120 Z`} fill="#8A4A32" stroke={INK} strokeWidth={6} />)}
    <path d="M 840 420 L 1080 420 L 1900 1100 L 20 1100 Z" fill="#B86A44" />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={960 - 120 - i * 90} y1={420 + i * 70} x2={960 + 120 + i * 90} y2={420 + i * 70} stroke="#6A3A22" strokeWidth={4} />)}
    <path d="M 900 760 L 1020 760 L 1100 1000 L 820 1000 Z" fill="#140A06" />
    <rect x={860} y={900} width={200} height={60} fill={WATER} opacity={0.8} />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={860 + ((t * 6 + i * 50) % 200)} y={920} width={30} height={6} fill="#E8F8FF" />)}
    <g transform={`translate(1200 ${760 - 40 * easeOut(clamp(t / 12))}) rotate(${-20 * easeOut(clamp(t / 12))})`}><rect x={-120} y={-30} width={240} height={60} fill="#9A5A3A" stroke={INK} strokeWidth={6} /></g>
    <Label t={t - 8} x={960} y={150} text="DRAINS UNDER THE STREET" s={48} />
  </g>
);
export const T47: S = ({ t }) => (   // @Four thousand years | the old brick seat on a museum plinth, 4,000 stamped
  <g>
    <Fill c="#16141C" />
    <path d="M 760 -100 L 600 840 L 1320 840 L 1160 -100 Z" fill="#FFE2A8" opacity={0.08} />
    <rect x={640} y={720} width={640} height={140} fill="#2A2632" stroke={INK} strokeWidth={8} />
    <rect x={760} y={560} width={400} height={160} fill="#B86A44" stroke={INK} strokeWidth={8} /><ellipse cx={960} cy={570} rx={70} ry={20} fill="#140A06" />
    <Stamp t={t - 6} x={960} y={300} text="4,000 YEARS AGO!" size={90} c={GOLD} />
  </g>
);
export const T48: S = ({ t }) => (   // @There's places today | today: a leaning wooden outhouse in the rain, a muddy path
  <g>
    <Back id="t48" t={t} top="#1E2430" mid="#4A5464" hz={800} lx={1500} ly={200} />
    <path d="M -100 800 L 2100 800 L 2100 1100 L -100 1100 Z" fill="#3A3428" />
    <g transform="translate(1100 840) rotate(4)"><rect x={-130} y={-360} width={260} height={360} fill="#5A4430" stroke={INK} strokeWidth={8} /><path d="M -160 -360 L 0 -420 L 160 -360 Z" fill="#3A2E24" stroke={INK} strokeWidth={8} /><path d="M -20 -300 l 20 -30 l 20 30 Z" fill={P.lamp} />{Array.from({ length: 4 }, (_, i) => <line key={i} x1={-130 + i * 65} y1={-360} x2={-130 + i * 65} y2={0} stroke="#2A2018" strokeWidth={4} />)}</g>
    {Array.from({ length: 60 }, (_, i) => <line key={i} x1={(i * 61) % 2000} y1={((i * 37 + t * 30) % 1100) - 50} x2={(i * 61) % 2000 - 6} y2={((i * 37 + t * 30) % 1100) - 20} stroke="#C8D8E8" strokeWidth={3} opacity={0.5} />)}
    <Label t={t - 4} x={600} y={200} text="TODAY" s={60} c={GOLD} />
  </g>
);
// ---------------------------------------------------------------- Crete and Egypt
export const T49: S = ({ t }) => (   // @On the island | a rocky island at sunset, a palace on its hill, wine-dark sea
  <g>
    <Back id="t49" t={t} top="#2A2848" mid="#E88A5A" hz={640} lx={600} ly={560} sun rays />
    <path d="M -100 640 L 2100 640 L 2100 1100 L -100 1100 Z" fill="#3A3058" />
    <Ripple t={t} y={760} c="#E8A07A" />
    <path d="M 700 660 Q 900 420 1200 440 Q 1500 460 1700 660 Z" fill="#4A3A3A" stroke={INK} strokeWidth={6} />
    <g transform="translate(1180 470)">{Array.from({ length: 5 }, (_, i) => <rect key={i} x={-200 + i * 80} y={-60 - (i % 2) * 30} width={78} height={60 + (i % 2) * 30} fill="#E8D8B8" stroke={INK} strokeWidth={4} />)}</g>
    <Label t={t - 4} x={960} y={160} text="CRETE" s={60} />
  </g>
);
export const T50: S = ({ t }) => (   // @in a palace | a palace hall of red tapering columns, a dolphin fresco
  <g>
    <Fill c="#E8D8B8" />
    <rect x={-100} y={100} width={2200} height={460} fill="#D8C8A8" />
    {Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${300 + i * 420} ${300 + Math.sin(t * 0.05 + i) * 10})`}><path d="M -80 0 Q 0 -60 80 0 Q 40 10 0 4 Q -40 10 -80 0 Z" fill="#3A7AA8" stroke={INK} strokeWidth={4} /><circle cx={50} cy={-6} r={5} fill={INK} /></g>)}
    {[200, 700, 1220, 1720].map((x) => <MCol key={x} x={x} base={900} h={620} />)}
    <rect x={-100} y={900} width={2200} height={200} fill="#B8A888" />
    <Label t={t - 4} x={960} y={140} text="A PALACE" s={52} />
  </g>
);
export const T51: S = ({ t }) => (   // @the toilet got washed | a servant tips a big jar into a stone seat
  <g>
    <Fill c="#2A2018" />
    <circle cx={900} cy={420} r={460} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={900} y={640} width={520} height={260} fill="#C8B898" stroke={INK} strokeWidth={8} /><ellipse cx={1160} cy={650} rx={90} ry={22} fill="#140E0A" />
    <Sil x={600} feet={940} s={1.3} kind="greek" pose="carry" face="neutral" t={t} rim={P.lamp} />
    <Jar x={880} y={460} s={1} tip={easeOut(clamp(t / 16))} t={t} />
    <Label t={t - 10} x={1500} y={200} text="WATER FROM A JAR" s={44} />
  </g>
);
export const T52: S = ({ t }) => (   // @Basically, a flush | macro: the water swirls down the hole, FLUSH BY HAND
  <g>
    <Fill c="#1A1812" />
    <ellipse cx={960} cy={560} rx={420} ry={180} fill="#C8B898" stroke={INK} strokeWidth={10} />
    <ellipse cx={960} cy={560} rx={200} ry={80} fill="#140E0A" />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={960} cy={560} rx={190 - i * 34} ry={74 - i * 13} fill="none" stroke={WATER} strokeWidth={8} strokeDasharray="40 30" strokeDashoffset={t * (6 + i * 2)} />)}
    <Head t={t - 4} text="A FLUSH… BY HAND" c={BONE} y={210} s={80} />
  </g>
);
export const T53: S = ({ t }) => (   // @In Egypt | the Nile at dusk, palms, pyramids on the far bank
  <g>
    <Back id="t53" t={t} top="#2A2A48" mid="#E8A060" hz={620} lx={1500} ly={480} sun far={<Skyline base={620} c="#5A3A3A" kind="egypt" seed="t53" />} />
    <path d="M -100 640 L 2100 640 L 2100 800 L -100 800 Z" fill="#3A5A6A" />
    <Ripple t={t} y={700} c="#FFC890" />
    <path d="M -100 800 L 2100 800 L 2100 1100 L -100 1100 Z" fill="#4A3A24" />
    <Label t={t - 4} x={960} y={160} text="EGYPT" s={60} />
  </g>
);
export const T54: S = ({ t }) => (   // @the rich | a rich man in a painted villa room, a servant fanning him
  <g>
    <Fill c="#C8A878" />
    <rect x={-100} y={120} width={2200} height={40} fill="#3A6A8A" /><rect x={-100} y={170} width={2200} height={20} fill="#B8402E" />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${200 + i * 320} 420)`}><path d="M 0 -160 Q 30 -100 0 0 Q -30 -100 0 -160 Z" fill="#3A7A4A" /><rect x={-6} y={0} width={12} height={160} fill="#3A7A4A" /></g>)}
    <rect x={-100} y={840} width={2200} height={300} fill="#8A6A44" />
    <Sil x={860} feet={900} s={1.3} kind="egypt" pose="arms" face="happy" t={t} rim={GOLD} />
    <Sil x={1240} feet={900} s={1.1} kind="egypt" pose="carry" face="neutral" t={t} rim={GOLD} flip />
    <path d={`M 1180 ${420 + Math.sin(t * 0.4) * 30} Q 1100 380 1060 ${330 + Math.sin(t * 0.4) * 30}`} stroke="#3A7A4A" strokeWidth={40} strokeLinecap="round" />
    <Label t={t - 4} x={960} y={1000} text="THE RICH" s={50} c={GOLD} />
  </g>
);
export const T55: S = ({ t }) => <g><Fill c="#2A2230" /><circle cx={960} cy={540} r={500} fill={GOLD} opacity={0.12} filter="url(#gsB48)" style={scr} /><LimeSeat x={960} base={860} s={2} glow /><Label t={t - 6} x={960} y={170} text="LIMESTONE SEAT" s={54} c={GOLD} /></g>;   // @a seat made
export const T56: S = ({ t }) => (   // @a pot of sand | cut-away under the seat: a clay pot, sand pouring in from a scoop
  <g>
    <Fill c="#1E1814" />
    <rect x={-100} y={-100} width={2200} height={340} fill="#E8E0C8" stroke={INK} strokeWidth={10} />
    <path d="M 900 240 L 1020 240 L 1000 300 L 920 300 Z" fill="#1A1410" />
    <g transform="translate(960 860)"><path d="M -260 -380 Q -340 -100 -220 0 L 220 0 Q 340 -100 260 -380 Z" fill="#8A5A2A" stroke={INK} strokeWidth={8} /><ellipse cy={-380} rx={262} ry={44} fill="#D8B878" stroke={INK} strokeWidth={8} /></g>
    <path d={`M 1300 360 Q 1200 400 1160 ${420 + 40 * clamp(t / 10)}`} stroke="#D8B878" strokeWidth={30} fill="none" opacity={clamp(t / 6)} />
    <Label t={t - 6} x={1500} y={600} text="SAND" s={60} c={GOLD} />
  </g>
);
export const T57: S = ({ t }) => (   // @Everybody else | a farmer stares down at a plain hole in the ground
  <g>
    <Back id="t57" t={t} top="#3A4060" mid="#E8B070" hz={700} lx={300} ly={300} sun far={<Skyline base={700} c="#8A6A4A" kind="egypt" seed="t57" />} />
    <path d="M -100 700 L 2100 700 L 2100 1100 L -100 1100 Z" fill="#B8925A" />
    <ellipse cx={1100} cy={900} rx={150} ry={46} fill="#2A1A0E" />
    <Sil x={760} feet={930} s={1.3} kind="egypt" pose="point" face="sad" t={t} rim="#FFE2A8" />
    <Head t={t - 6} text="A HOLE IN THE GROUND" c={BONE} y={180} s={72} />
  </g>
);
// ---------------------------------------------------------------- China
const Roofs: React.FC<{ base: number; c: string; seed: string }> = ({ base, c, seed }) => <g>{Array.from({ length: 7 }, (_, i) => { const x = i * 320 - 100, w = 240 + random(`${seed}${i}`) * 80, h = 140 + random(`${seed}h${i}`) * 80; return <g key={i}><rect x={x + 30} y={base - h} width={w - 60} height={h} fill={c} /><path d={`M ${x - 30} ${base - h + 20} Q ${x + w / 2} ${base - h - 70} ${x + w + 30} ${base - h + 20} L ${x + w} ${base - h + 30} Q ${x + w / 2} ${base - h - 30} ${x} ${base - h + 30} Z`} fill={c} /><rect x={x + w / 2 - 14} y={base - h + 50} width={28} height={36} fill={P.lamp} opacity={0.8} /></g>; })}</g>;
export const T58: S = ({ t }) => (   // @And in old China | curved roofs at dusk, mist in the valley, a pagoda
  <g>
    <Back id="t58" t={t} top="#28304A" mid="#C88A6A" hz={720} lx={1500} ly={300} sun far={<Hills base={640} c="#3A3A50" seed="t58" amp={260} n={6} />} />
    <Fog t={t} y={650} c="#E8C8B8" o={0.3} />
    <g transform="translate(1500 720)">{Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(0 ${-i * 90})`}><rect x={-80 + i * 10} y={-70} width={160 - i * 20} height={70} fill="#2A2028" /><path d={`M ${-140 + i * 12} -60 Q 0 -110 ${140 - i * 12} -60 L ${120 - i * 12} -50 Q 0 -80 ${-120 + i * 12} -50 Z`} fill="#2A2028" /></g>)}</g>
    <Roofs base={900} c="#1E1820" seed="t58" />
    <Label t={t - 4} x={700} y={170} text="OLD CHINA" s={58} />
  </g>
);
export const T59: S = ({ t }) => (   // @the toilet right on top | the little house on stilts over the walled pen, pigs below
  <g>
    <Back id="t59" t={t} top="#2A3448" mid="#B89A7A" hz={760} lx={400} ly={260} sun />
    <path d="M -100 760 L 2100 760 L 2100 1100 L -100 1100 Z" fill="#5A4A32" />
    <PigLoo t={t} x={960} base={900} s={1.25} />
    <Label t={t - 6} x={1500} y={170} text="ON TOP OF THE PIG PEN" s={44} />
  </g>
);
export const T60: S = ({ t }) => (   // @You do your business | the little toilet hut over the pen, close: a figure in its doorway, the chute below
  <g>
    <Back id="t60" t={t} top="#28304A" mid="#C89A7A" hz={900} lx={400} ly={240} sun />
    <rect x={-100} y={900} width={2200} height={300} fill="#4A3A26" />
    <rect x={660} y={300} width={600} height={460} fill="#5A4A3A" stroke={INK} strokeWidth={10} />
    <path d="M 580 320 L 960 120 L 1340 320 Z" fill="#3A2E26" stroke={INK} strokeWidth={10} />
    <rect x={860} y={460} width={200} height={300} fill="#1A1410" />
    <Sil x={960} feet={760} s={0.9} kind="peasant" pose="stand" face="happy" t={t} rim={P.lamp} shadow={false} />
    {[700, 1220].map((x) => <rect key={x} x={x - 20} y={760} width={40} height={160} fill="#3A2E26" />)}
    <path d="M 1100 760 L 1180 900" stroke="#3A2E26" strokeWidth={50} />
    <Bubble t={t - 8} x={1440} y={300} text="…" s={60} tail={1} />
  </g>
);
export const T61: S = ({ t }) => (   // @and the pigs | low in the pen: two pigs look up, snouts high, delighted
  <g>
    <Fill c="#2A2018" />
    <path d="M -100 -100 L 2100 -100 L 2100 260 L -100 260 Z" fill="#3A2E26" />
    <path d="M 1200 -100 L 1100 260" stroke="#1A1410" strokeWidth={80} />
    <path d="M -100 820 L 2100 820 L 2100 1100 L -100 1100 Z" fill="#4A3A22" />
    <Pig x={700} y={860} s={1.8} t={t} up rim={P.lamp} />
    <Pig x={1350} y={880} s={1.6} t={t + 20} up flip rim={P.lamp} />
    <Head t={t - 6} text="THE PIGS TAKE CARE OF IT" c={BONE} y={170} s={64} />
  </g>
);
export const T62: S = ({ t }) => <PS t={t} pose="arms_crossed" id="p62" v={2} x={1020} line="NOT MAKIN' THIS UP" c={BONE} />;   // @I'm not makin'
export const T63: S = ({ t }) => (   // @Clay models | a clay pig-toilet model under a museum spotlight, a little tag
  <g>
    <Fill c="#14121A" />
    <path d="M 760 -100 L 520 860 L 1400 860 L 1160 -100 Z" fill="#FFE2A8" opacity={0.08} />
    <rect x={520} y={820} width={880} height={160} fill="#2A2632" stroke={INK} strokeWidth={8} />
    <PigLoo t={t} x={960} base={830} s={0.85} clay />
    <g transform="translate(1500 760) rotate(6)"><rect x={-130} y={-40} width={260} height={80} fill="#F2EADA" stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill="#1E1A24">HAN DYNASTY</text></g>
    <Label t={t - 6} x={960} y={150} text="CLAY MODELS" s={56} />
  </g>
);
export const T64: S = ({ t }) => (   // @got found in tombs | an archaeologist's lamp in a tomb finds the model among jars
  <g>
    <Fill c="#100C0E" />
    <path d="M 200 1100 L 200 300 L 960 140 L 1720 300 L 1720 1100 Z" fill="#2A2028" stroke="#3A3038" strokeWidth={10} />
    {[400, 600, 1400, 1560].map((x, i) => <path key={i} d={`M ${x - 50} 860 Q ${x - 70} 760 ${x - 30} 700 L ${x + 30} 700 Q ${x + 70} 760 ${x + 50} 860 Z`} fill="#6A4A2A" stroke={INK} strokeWidth={5} />)}
    <PigLoo t={t} x={1000} base={860} s={0.5} clay />
    <circle cx={1000} cy={760} r={lerp(100, 360, clamp(t / 20))} fill="#FFC870" opacity={0.25} filter="url(#gsB24)" style={scr} />
    <Sil x={640} feet={900} s={1} kind="modern" pose="point" face="shock" t={t} rim="#FFC870" />
    <Label t={t - 8} x={960} y={150} text="FOUND IN TOMBS" s={52} />
  </g>
);
export const T65: S = ({ t }) => (   // @They took the pig | a ghostly soul floats up into the stars, hugging its pig toilet
  <g>
    <Back id="t65" t={t} top="#0E1022" mid="#3A2A5A" hz={1000} lx={960} ly={160} lc={PURP} stars />
    <g transform={`translate(960 ${lerp(820, 520, clamp(t / 60))})`} opacity={0.85}>
      <circle r={240} fill={PURP} opacity={0.2} filter="url(#gsB48)" />
      <PigLoo t={t} x={0} base={140} s={0.45} clay />
      <Sil x={-200} feet={160} s={0.9} kind="peasant" pose="carry" face="happy" t={t} rim={PURP} shadow={false} />
    </g>
    <Head t={t - 6} text="TO THE AFTERLIFE" c={PURP} y={170} s={72} />
  </g>
);
// ---------------------------------------------------------------- Rome
export const T66: S = ({ t }) => (   // @And now, the champions | Rome at sunrise: domes, arches, an aqueduct, the SPQR banner
  <g>
    <Back id="t66" t={t} top="#2A3458" mid="#F0A860" hz={760} lx={960} ly={560} sun rays far={<Skyline base={760} c="#5A3A30" kind="rome" seed="t66" />} />
    <g>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 240 - 100} 840 L ${i * 240 - 100} 700 A 120 120 0 0 1 ${i * 240 + 140} 700 L ${i * 240 + 140} 840`} fill="none" stroke="#3A2620" strokeWidth={30} />)}<rect x={-100} y={560} width={2200} height={40} fill="#3A2620" /></g>
    <g transform="translate(1600 300)"><line x1={0} y1={0} x2={0} y2={300} stroke="#3A2620" strokeWidth={10} /><rect x={0} y={0} width={180} height={220} fill={RED} stroke={INK} strokeWidth={5} /><text x={90} y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill={GOLD}>SPQR</text></g>
    <Head t={t - 2} text="THE CHAMPIONS" c={GOLD} y={180} s={86} />
  </g>
);
export const T67: S = ({ t }) => (   // @the Romans | ground level: a legion marching past, eagle standards against the sun
  <g>
    <Back id="t67" t={t} top="#3A3048" mid="#E89A5A" hz={860} lx={1500} ly={420} sun rays />
    {Array.from({ length: 9 }, (_, i) => <Sil key={i} x={((i * 230 + t * 4) % 2300) - 200} feet={960 - (i % 2) * 30} s={1.1} kind="roman" pose="walk" face="angry" t={t + i * 5} rim="#FFC890" />)}
    <g transform="translate(700 360)"><line x1={0} y1={0} x2={0} y2={480} stroke="#2A2020" strokeWidth={12} /><path d="M -70 -20 Q 0 -80 70 -20 L 40 0 Q 0 -40 -40 0 Z" fill={GOLD} stroke={INK} strokeWidth={5} /></g>
    <Label t={t - 4} x={1300} y={160} text="THE ROMANS" s={60} c={GOLD} />
  </g>
);
export const T68: S = ({ t }) => (   // @Rome had a giant | the city in cross-section: houses on top, a vast tunnel underneath
  <g>
    <Fill c="#1A1418" />
    <Back id="t68" t={t} top="#2A3050" mid="#B8806A" hz={300} lx={1500} ly={140} sun far={<Skyline base={300} c="#5A3A30" kind="rome" seed="t68" s={0.7} />} />
    <rect x={-100} y={300} width={2200} height={900} fill="#4A3A30" />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={random(`t68x${i}`) * 1900} y={340 + random(`t68y${i}`) * 700} width={60} height={30} fill="#3A2C24" rx={8} />)}
    <path d="M 200 1100 L 200 700 A 760 300 0 0 1 1720 700 L 1720 1100 Z" fill="#14100E" stroke="#6A5A4A" strokeWidth={24} />
    <rect x={200} y={880} width={1520} height={220} fill="#2A3A34" />
    <Ripple t={t} y={900} c="#6A8A7A" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${300 + i * 260} 300 L ${300 + i * 260} 600`} stroke="#6A5A4A" strokeWidth={14} />)}
    <Label t={t - 6} x={960} y={500} text="A GIANT SEWER" s={56} c={GOLD} />
  </g>
);
export const T69: S = ({ t }) => (   // @the Cloaca Maxima | the great arch spilling into the river, the name carved above
  <g>
    <Back id="t69" t={t} top="#28304A" mid="#C88A6A" hz={500} lx={300} ly={240} sun />
    <rect x={-100} y={140} width={2200} height={600} fill="#7A6A58" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 50 }, (_, i) => <rect key={i} x={(i % 10) * 200 - 20 + (Math.floor(i / 10) % 2) * 100} y={150 + Math.floor(i / 10) * 120} width={190} height={110} fill="none" stroke="#5A4A3A" strokeWidth={5} />)}
    <path d="M 640 740 L 640 460 A 320 320 0 0 1 1280 460 L 1280 740 Z" fill="#100C0A" stroke="#5A4A3A" strokeWidth={30} />
    <path d="M -100 740 L 2100 740 L 2100 1100 L -100 1100 Z" fill="#3A4A44" />
    <path d="M 680 740 Q 960 800 1240 740 L 1400 1100 L 520 1100 Z" fill="#4A4A30" opacity={0.7} />
    <T x={960} y={250} s={60} c="#2A2018">CLOACA · MAXIMA</T>
    <Label t={t - 4} x={960} y={1000} text="'THE GREATEST SEWER'" s={40} />
  </g>
);
export const T70: S = ({ t }) => <Cloaca t={t} boat={t} />;   // @big enough that | a little boat drifts through the torchlit tunnel
export const T71: S = ({ t }) => (   // @a goddess of the sewer | the goddess in her glowing niche, a name card
  <g>
    <Fill c="#16121A" />
    <Goddess x={960} base={980} s={1.25} t={t} glow={GREEN} />
    <Label t={t - 6} x={960} y={140} text="CLOACINA" s={64} c={GREEN} />
    <T x={960} y={220} s={34} c={BONE}>goddess of the sewer</T>
  </g>
);
export const T72: S = ({ t }) => (   // @In the city there | a map of the city, toilet pins popping up everywhere
  <g>
    <Fill c="#C8B08A" />
    <path d="M 200 120 Q 600 80 1000 140 Q 1500 100 1760 300 Q 1840 700 1500 960 Q 960 1040 400 940 Q 120 700 200 120 Z" fill="#B89A70" stroke={INK} strokeWidth={8} />
    <path d="M 1100 -100 Q 900 300 1100 600 Q 1300 900 1100 1200" stroke={WATER} strokeWidth={40} fill="none" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={260 + random(`t72a${i}`) * 1400} y={180 + random(`t72b${i}`) * 700} width={60 + random(`t72c${i}`) * 80} height={40} fill="#8A6A48" />)}
    {Array.from({ length: 28 }, (_, i) => { const x = 280 + random(`t72x${i}`) * 1380, y = 220 + random(`t72y${i}`) * 660, k = popIn(t - i * 1.4, 5); return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d="M 0 0 C -24 -30 -24 -60 0 -60 C 24 -60 24 -30 0 0 Z" fill={RED} stroke={INK} strokeWidth={4} /><circle cy={-40} r={8} fill="#FFF" /></g>; })}
    <Label t={t - 4} x={960} y={100} text="PUBLIC TOILETS EVERYWHERE" s={44} />
  </g>
);
export const T73: S = ({ t }) => (   // @Long stone benches | worm's-eye along an empty bench, sun beams through high windows
  <g>
    <Fill c="#3A2A22" />
    {[400, 900, 1400].map((x, i) => <path key={i} d={`M ${x} -100 L ${x - 260} 1100 L ${x + 60} 1100 L ${x + 160} -100 Z`} fill="#FFE2A8" opacity={0.1} />)}
    <path d="M -100 700 L 1900 380 L 1960 420 L -100 900 Z" fill={MARBLE} stroke={INK} strokeWidth={8} />
    <path d="M -100 900 L 1960 420 L 1960 560 L -100 1100 Z" fill="#A89E8C" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 9 }, (_, i) => { const k = i / 9; return <ellipse key={i} cx={lerp(100, 1800, k)} cy={lerp(780, 420, k)} rx={lerp(70, 20, k)} ry={lerp(22, 7, k)} fill="#140E0C" />; })}
    <Label t={t - 4} x={960} y={150} text="LONG STONE BENCHES" s={52} />
  </g>
);
export const T74: S = ({ t }) => (   // @a row of holes | top-down on the bench: keyhole holes in a row, a hand counts them
  <g>
    <Fill c="#2A2420" />
    <rect x={-100} y={340} width={2200} height={300} fill={MARBLE} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${200 + i * 220} 490) scale(${popIn(t - i * 2, 4)})`}><circle r={56} fill="#140E0C" /><rect x={-26} y={0} width={52} height={150} fill="#140E0C" /></g>)}
    <Label t={t - 4} x={960} y={200} text="A ROW OF HOLES" s={52} />
  </g>
);
export const T75: S = ({ t }) => (   // @and underneath | side section under the bench: a channel of water rushing past
  <g>
    <Fill c="#1A1412" />
    <rect x={-100} y={200} width={2200} height={80} fill={MARBLE} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={140 + i * 270} y={260} width={60} height={240} fill="#140E0C" />)}
    <rect x={-100} y={500} width={2200} height={300} fill="#3A3430" stroke={INK} strokeWidth={8} />
    <rect x={-100} y={560} width={2200} height={200} fill={WATER} opacity={0.75} />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${((i * 140 + t * 14) % 2300) - 200} ${580 + (i % 5) * 36} l 90 0`} stroke="#E8F8FF" strokeWidth={6} opacity={0.6} />)}
    <path d="M 1500 660 L 1700 660 M 1650 620 L 1720 660 L 1650 700" stroke={GOLD} strokeWidth={14} fill="none" />
    <Label t={t - 4} x={960} y={900} text="WATER RUNNIN' ALL DAY" s={48} />
  </g>
);
export const T76: S = ({ t }) => (   // @to wash everything away | the outflow pours from a wall into the river at dusk
  <g>
    <Back id="t76" t={t} top="#24304A" mid="#B87A6A" hz={560} lx={1500} ly={300} sun />
    <rect x={-100} y={300} width={900} height={500} fill="#6A5A4A" stroke={INK} strokeWidth={8} />
    <path d="M 640 520 L 640 460 A 80 80 0 0 1 800 460 L 800 520 Z" fill="#14100C" />
    <path d={`M 760 500 Q 900 520 ${960 + Math.sin(t * 0.3) * 6} 800`} stroke="#6A7A5A" strokeWidth={50} fill="none" opacity={0.85} />
    <path d="M -100 800 L 2100 760 L 2100 1100 L -100 1100 Z" fill="#3A4A50" />
    <Ripple t={t} y={860} c="#C8A888" />
    <Label t={t - 4} x={1300} y={170} text="…AND AWAY" s={56} />
  </g>
);
export const T77: S = ({ t }) => (   // @In front of your feet | ground level: sandals over the clear gutter, water sliding by
  <g>
    <Fill c="#2A2420" />
    <rect x={-100} y={-100} width={2200} height={500} fill="#A89E8C" stroke={INK} strokeWidth={8} />
    {[620, 1180].map((x, i) => <g key={i} transform={`translate(${x} 520)`}><path d="M -90 -160 L -60 60 L 120 60 Q 150 40 120 20 L 40 0 L 40 -160 Z" fill="#B8865A" stroke={INK} strokeWidth={6} />{[-120, -80, -40].map((k) => <line key={k} x1={-80} y1={k} x2={40} y2={k} stroke="#5A3A1A" strokeWidth={8} />)}</g>)}
    <rect x={-100} y={640} width={2200} height={200} fill="#6A6458" stroke={INK} strokeWidth={8} />
    <rect x={-100} y={680} width={2200} height={120} fill={WATER} opacity={0.8} />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={((i * 160 + t * 10) % 2300) - 200} y1={700 + (i % 3) * 36} x2={((i * 160 + t * 10) % 2300) - 120} y2={700 + (i % 3) * 36} stroke="#E8F8FF" strokeWidth={5} opacity={0.6} />)}
    <Label t={t - 4} x={960} y={960} text="CLEAN WATER CHANNEL" s={48} />
  </g>
);
export const T78: S = ({ t }) => (   // @That's where you rinsed | a hand dunks the sponge in the gutter, a swirl
  <g>
    <Fill c="#1E1A18" />
    <rect x={-100} y={620} width={2200} height={300} fill={WATER} opacity={0.75} />
    {Array.from({ length: 4 }, (_, i) => <ellipse key={i} cx={960} cy={680} rx={60 + ((t * 4 + i * 30) % 160)} ry={14 + ((t * 1 + i * 8) % 40)} fill="none" stroke="#E8F8FF" strokeWidth={4} opacity={0.6 - ((t * 4 + i * 30) % 160) / 300} />)}
    <Sponge x={960} y={lerp(560, 940, Math.abs(Math.sin(t * 0.12)))} s={1.4} rot={-6} wet={t} />
    <Label t={t - 4} x={960} y={160} text="RINSE…" s={56} />
  </g>
);
export const T79: S = ({ t }) => (   // @On a stick | slow motion: the dripping sponge rises into a shaft of light
  <g>
    <Fill c="#100E14" />
    <path d="M 860 -100 L 700 1100 L 1220 1100 L 1060 -100 Z" fill="#FFE2A8" opacity={0.1} />
    <Sponge x={960} y={lerp(1180, 960, easeOut(clamp(t / 30)))} s={2} rot={Math.sin(t * 0.05) * 6} glow wet={t} />
    <Head t={t - 6} text="ON A STICK." c={GOLD} y={170} s={80} />
  </g>
);
export const T80: S = ({ t }) => (   // @Remember the sponge | a framed wanted-poster of the sponge nailed to a wall
  <g>
    <Fill c="#3A2A20" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-100} y={i * 100} width={2200} height={6} fill="#2A1C14" />)}
    <g transform={`translate(960 500) rotate(${-3 + Math.sin(t * 0.08)}) scale(${popIn(t, 6)})`}>
      <rect x={-320} y={-400} width={640} height={800} fill="#E8D8B0" stroke={INK} strokeWidth={8} />
      <text y={-300} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill="#3A1A10">REMEMBER</text>
      <rect x={-240} y={-250} width={480} height={420} fill="#C8B890" stroke="#3A1A10" strokeWidth={5} />
      <Sponge x={0} y={140} s={1.05} />
      <text y={260} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#3A1A10">THE SPONGE</text>
      <circle cx={0} cy={-390} r={14} fill="#5A5A60" />
    </g>
  </g>
);
export const T81: S = ({ t }) => (   // @And the toilet was a social | seen from the street through a big archway: the bench inside packed and laughing
  <g>
    <RomanRoom t={t} id="t81" c="#3A2430" />
    <Latrine t={t} y={560} x0={560} n={6} dx={160} s={0.7} faces={['happy', 'happy', 'happy', 'happy', 'happy', 'happy']} rim="#FFB45A" />
    <path d="M -100 -100 L 2100 -100 L 2100 1200 L -100 1200 Z M 420 1000 L 420 420 A 540 360 0 0 1 1500 420 L 1500 1000 Z" fill="#7A6050" fillRule="evenodd" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-100} y1={i * 180} x2={420} y2={i * 180} stroke="#5A4A3A" strokeWidth={5} />)}
    <rect x={-100} y={1000} width={2200} height={200} fill="#4A3A2E" />
    <Head t={t - 4} text="A SOCIAL THING" c={GOLD} y={170} s={80} />
  </g>
);
export const T82: S = ({ t }) => (   // @You'd sit there half | a sundial: the shadow sweeps half an hour
  <g>
    <Back id="t82" t={t} top="#3A5070" mid="#E8C898" hz={760} lx={1600} ly={220} sun />
    <path d="M -100 760 L 2100 760 L 2100 1100 L -100 1100 Z" fill="#8A7A5A" />
    <g transform="translate(960 720)"><ellipse rx={420} ry={140} fill={MARBLE} stroke={INK} strokeWidth={8} />{Array.from({ length: 9 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(Math.PI + i * 0.39) * 380} y2={Math.sin(Math.PI + i * 0.39) * 120} stroke="#5A5040" strokeWidth={5} />)}<path d="M 0 0 L 0 -260 L 120 0 Z" fill="#3A3428" /><path d={`M 0 0 L ${Math.cos(Math.PI + 0.4 + t * 0.012) * 360} ${Math.sin(Math.PI + 0.4 + t * 0.012) * 110}`} stroke="#1A1410" strokeWidth={22} strokeLinecap="round" /></g>
    <Num t={t - 4} to={30} dur={30} y={300} s={170} c={GOLD} sub="MINUTES" />
  </g>
);
export const T83: S = ({ t }) => (   // @talk politics | a senator on the bench lecturing with a scroll, the others pointing
  <g>
    <RomanRoom t={t} id="t83" c="#4A2A2A" />
    <Latrine t={t} y={700} x0={500} n={5} dx={240} s={1.15} who={[1, 1, null, 1, 1]} faces={['angry', 'shock', '', 'happy', 'angry']} />
    <Sil x={980} feet={940} s={1.35} kind="roman" pose="point" face="angry" t={t} rim={GOLD} shadow={false} />
    <g transform="translate(1160 400) rotate(-12)"><rect x={-20} y={-100} width={40} height={200} fill="#E8D8B0" stroke={INK} strokeWidth={5} /></g>
    <Label t={t - 4} x={960} y={150} text="POLITICS" s={56} />
  </g>
);
export const T84: S = ({ t }) => (   // @get invited to dinner | a wax tablet invitation passed along, DINNER AT MINE?
  <g>
    <Fill c="#2A1E1A" />
    <circle cx={960} cy={480} r={500} fill={P.lamp} opacity={0.16} filter="url(#gsB48)" style={scr} />
    <g transform={`translate(${lerp(1500, 960, easeOut(clamp(t / 14)))} 500) rotate(${lerp(20, -4, easeOut(clamp(t / 14)))})`}>
      <rect x={-360} y={-220} width={720} height={440} rx={14} fill="#6A4A2A" stroke={INK} strokeWidth={8} />
      <rect x={-320} y={-180} width={640} height={360} fill="#2A2420" />
      <text y={-30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#D8C898">DINNER</text>
      <text y={70} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#D8C898">AT MINE?</text>
    </g>
  </g>
);
export const T85: S = ({ t }) => (   // @Like a group chat | a group-chat screen with toga avatars, messages popping in
  <g>
    <Fill c="#16181E" />
    <rect x={560} y={60} width={800} height={940} rx={50} fill="#22262E" stroke="#3A3E48" strokeWidth={10} />
    <rect x={560} y={60} width={800} height={110} rx={50} fill="#2E3440" /><T x={960} y={135} s={40} c={BONE}>LATRINE GANG (20)</T>
    {['ANYONE SEEN THE SPONGE?', 'NOT AGAIN…', 'DINNER LATER?', 'HA HA HA'].map((m, i) => <g key={i} transform={`translate(${i % 2 ? 1060 : 860} ${260 + i * 150}) scale(${popIn(t - i * 6, 5)})`}><circle cx={i % 2 ? 300 : -300} cy={0} r={34} fill="#1A1418" stroke={RED} strokeWidth={5} /><rect x={-250} y={-44} width={500} height={88} rx={40} fill={i % 2 ? '#3A8A5A' : '#3A5A8A'} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={34} fill="#FFF">{m}</text></g>)}
  </g>
);
export const T86: S = ({ t }) => <PS t={t} pose="scheming" id="p86" v={0} line="A BUSINESS DEAL?" />;   // @Imagine closin'
export const T87: S = ({ t }) => (   // @Shake on it | one hand held out to shake, the other still gripping the sponge stick
  <g>
    <Fill c="#1E1A20" />
    <circle cx={960} cy={500} r={460} fill={P.lamp} opacity={0.16} filter="url(#gsB48)" style={scr} />
    <g transform="translate(500 560)"><path d="M -600 40 L 0 20 L 0 -40 L -600 -60 Z" fill="#C8B8A0" stroke={INK} strokeWidth={6} /><path d="M -10 -50 Q 120 -60 140 -10 Q 120 40 -10 30 Z" fill={SKINC} stroke={INK} strokeWidth={6} /></g>
    <g transform="translate(1420 560) scale(-1 1)"><path d="M -600 40 L 0 20 L 0 -40 L -600 -60 Z" fill="#C8B8A0" stroke={INK} strokeWidth={6} /><path d="M -10 -50 Q 60 -60 70 -10 Q 60 40 -10 30 Z" fill={SKINC} stroke={INK} strokeWidth={6} /></g>
    <Sponge x={1360} y={520} s={0.9} rot={20} wet={t} />
    <Head t={t - 4} text="SHAKE ON IT?" c={BONE} y={190} s={76} />
  </g>
);
export const T88: S = ({ t }) => <PS t={t} pose="disgust" id="p88" v={3} line="NAH, BUDDY." c={RED} />;   // @Nah, buddy
export const T89: S = ({ t }) => (   // @But Roman toilets | the empty latrine at night, red light, long shadows
  <g>
    <RomanRoom t={t} id="t89" c="#2A1418" lamp={false} />
    <rect x={-100} y={-100} width={2200} height={1300} fill="#3A0A10" opacity={0.45} />
    <circle cx={960} cy={760} r={500} fill="#C8402E" opacity={0.2} filter="url(#gsB48)" style={scr} />
    <Latrine t={t} y={600} x0={200} n={9} dx={190} who={[null, null, null, null, null, null, null, null, null]} rim="#C8402E" />
    <Head t={t - 4} text="THE DARK SIDE" c={RED} y={180} s={84} />
  </g>
);
export const T90: S = ({ t }) => (   // @Rats crawlin' | close on a seat hole: a rat climbs out, eyes glowing
  <g>
    <Fill c="#1A1416" />
    <rect x={-100} y={360} width={2200} height={300} fill={MARBLE} stroke={INK} strokeWidth={10} />
    <ellipse cx={960} cy={500} rx={260} ry={110} fill="#0A0606" />
    <g transform={`translate(0 ${lerp(160, 0, easeOut(clamp(t / 16)))})`}><Rat x={960} y={500} s={2.2} t={t} /></g>
    <rect x={-100} y={560} width={2200} height={600} fill="#A89E8C" stroke={INK} strokeWidth={10} />
    <Label t={t - 6} x={960} y={160} text="RATS" s={60} c={RED} />
  </g>
);
