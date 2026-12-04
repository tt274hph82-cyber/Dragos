import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Tree } from '../cimitire/shots';
import { Smoke, Stamp } from '../picasso-soba/shots';
import { T, Head, scr, P, GOLD, RED, BONE, PURP, GREEN, Fill, Back, Hills, Skyline, Fog, Label, Slab, CalPage, PinMap, Candle, Bubble, XOut, popIn, clamp, lerp, easeOut, INK, Sil, WATER, MARBLE, STINK, SKIN, Num, WordCard, PS, Latrine, Sponge, RomanRoom, Coin, Rat, Flame, Goddess, Vat, Pot, MedStreet, Splash, Castle, Robes, Lantern, Ajax, SBend } from './kit';

// "Who invented the toilet?" 16:9, shots T91-T177: the dark side of Roman latrines, Vespasian's urine tax, the fall
// of Rome, chamber pots and gardyloo, castle garderobes, Chateau Gaillard, gong farmers, Harington's Ajax, Cumming's bend.
type S = React.FC<ShotProps>;
const Stones: React.FC<{ c?: string; seed: string }> = ({ c = '#3A3038', seed }) => <g>{Array.from({ length: 48 }, (_, i) => <rect key={i} x={(i % 8) * 260 - 60 + (Math.floor(i / 8) % 2) * 130} y={Math.floor(i / 8) * 190 - 40} width={250} height={180} rx={14} fill={c} opacity={0.6 + random(`${seed}${i}`) * 0.4} stroke="#14101A" strokeWidth={6} />)}</g>;

// ---------------------------------------------------------------- the dark side
export const T91: S = ({ t }) => (   // @Bad gas | a blue-orange flame bursts out of a seat hole, a man leaps back
  <g>
    <Fill c="#120E12" />
    <rect x={-100} y={560} width={2200} height={120} fill={MARBLE} stroke={INK} strokeWidth={8} />
    <ellipse cx={900} cy={600} rx={150} ry={40} fill="#0A0606" />
    {t > 6 ? <Flame x={900} y={600} t={t} s={2.4} /> : <path d={`M 860 590 q 20 -40 40 -${t * 6}`} stroke={STINK} strokeWidth={8} fill="none" opacity={0.6} />}
    <circle cx={900} cy={420} r={t > 6 ? 360 : 0} fill="#FF8A3A" opacity={0.22} filter="url(#gsB48)" style={scr} />
    <Sil x={1360} feet={1000} s={1.4} kind="roman" pose="shock" face="scared" t={t} rim="#FF8A3A" flip />
    <rect x={-100} y={680} width={2200} height={600} fill="#8A8070" stroke={INK} strokeWidth={8} />
    <Label t={t - 8} x={960} y={140} text="GAS THAT CAUGHT FIRE" s={52} c="#FF8A3A" />
  </g>
);
export const T92: S = ({ t }) => (   // @And people believed demons | looking down a hole: red eyes and claws in the dark
  <g>
    <Fill c="#060406" />
    <ellipse cx={960} cy={540} rx={700} ry={420} fill="#000" stroke="#5A5048" strokeWidth={40} />
    <circle cx={960} cy={560} r={360} fill="#8A1010" opacity={0.25 + 0.1 * Math.sin(t * 0.2)} filter="url(#gsB48)" />
    {[[-90, 0], [90, 0]].map(([dx], i) => <ellipse key={i} cx={960 + dx} cy={520} rx={36} ry={t % 70 > 64 ? 4 : 22} fill="#FF3A2A" />)}
    {[-1, 1].map((sd) => <path key={sd} d={`M ${960 + sd * 300} ${900 - easeOut(clamp(t / 20)) * 220} l ${sd * -20} -60 l ${sd * -20} 50 l ${sd * -20} -60 l ${sd * -20} 50`} stroke="#3A0A0A" strokeWidth={16} fill="none" />)}
    <Head t={t - 6} text="DEMONS IN THE HOLE" c={RED} y={130} s={70} />
  </g>
);
export const T93: S = ({ t }) => (   // @That's why folks painted | a painter brushes Fortuna with her wheel onto the latrine wall
  <g>
    <Fill c="#C8A878" />
    <rect x={-100} y={-100} width={2200} height={1300} fill="#B89868" />
    <g opacity={clamp(t / 30)}><Goddess x={1100} base={860} s={1.05} wheel t={t} glow={GOLD} /></g>
    <Sil x={520} feet={1000} s={1.35} kind="roman" pose="point" face="happy" t={t} rim={GOLD} />
    <Label t={t - 8} x={1100} y={150} text="FORTUNA · LUCK" s={50} c={GOLD} />
  </g>
);
export const T94: S = ({ t }) => (   // @You go in, say | a nervous man at the doorway, eyes closed, hands together, a candle
  <g>
    <Fill c="#1A1214" />
    <circle cx={960} cy={440} r={420} fill={P.lamp} opacity={0.18} filter="url(#gsB48)" style={scr} />
    <Sil x={960} feet={1000} s={1.5} kind="roman" pose="arms" face="scared" t={t} rim={P.lamp} />
    <Candle x={1360} y={760} t={t} s={1.4} />
    <Bubble t={t - 6} x={1380} y={300} text="PLEASE, PLEASE…" s={46} tail={0} />
  </g>
);
export const T95: S = ({ t }) => (   // @and hope you come out | the man bursts out into daylight, relieved, a sparkle
  <g>
    <Back id="t95" t={t} top="#3A6088" mid="#F0D8A0" hz={820} lx={960} ly={300} sun rays />
    <rect x={-100} y={820} width={2200} height={300} fill="#8A7A5A" />
    <rect x={1160} y={160} width={900} height={700} fill="#8A6A4A" stroke={INK} strokeWidth={8} /><rect x={1300} y={420} width={280} height={440} fill="#140C0A" />
    <Sil x={lerp(1440, 980, easeOut(clamp(t / 14)))} feet={960} s={1.3} kind="roman" pose="wave" face="happy" t={t} rim="#FFE2A8" />
    <Head t={t - 10} text="IN ONE PIECE!" c={GOLD} y={180} s={84} />
  </g>
);
// ---------------------------------------------------------------- Vespasian
export const T96: S = ({ t }) => (   // @And the emperor | the emperor's marble bust on a column, laurel, a purple banner
  <g>
    <Fill c="#2A1A2E" />
    <rect x={600} y={-100} width={720} height={1300} fill="#5A2A5A" />
    <circle cx={960} cy={380} r={420} fill={GOLD} opacity={0.14} filter="url(#gsB48)" style={scr} />
    <rect x={820} y={640} width={280} height={400} fill={MARBLE} stroke={INK} strokeWidth={8} />
    <g transform="translate(960 640)"><path d="M -180 0 Q -170 -120 -90 -150 L 90 -150 Q 170 -120 180 0 Z" fill={MARBLE} stroke={INK} strokeWidth={8} /><ellipse cy={-280} rx={110} ry={140} fill={MARBLE} stroke={INK} strokeWidth={8} /><path d="M -110 -330 Q 0 -440 110 -330" stroke={GREEN} strokeWidth={22} fill="none" strokeDasharray="20 10" /><path d="M -40 -270 l 20 0 M 30 -270 l 20 0 M -20 -200 q 20 10 40 0" stroke="#8A8270" strokeWidth={8} fill="none" /></g>
    <Label t={t - 6} x={960} y={140} text="EMPEROR VESPASIAN" s={52} c={GOLD} />
  </g>
);
export const T97: S = ({ t }) => (   // @He put a tax on | a decree scroll unrolls, TAX ON PEE, a seal slams
  <g>
    <Fill c="#2A2018" />
    <g transform="translate(960 480)"><rect x={-420} y={lerp(-40, -320, easeOut(clamp(t / 12)))} width={840} height={lerp(80, 640, easeOut(clamp(t / 12)))} fill="#E8D8B0" stroke={INK} strokeWidth={8} />{[-1, 1].map((s) => <rect key={s} x={-460} y={s < 0 ? lerp(-60, -340, easeOut(clamp(t / 12))) : lerp(20, 300, easeOut(clamp(t / 12)))} width={920} height={40} rx={20} fill="#8A5A2A" stroke={INK} strokeWidth={6} />)}</g>
    {t > 10 ? <><T x={960} y={420} s={90} c="#3A1A10">TAX</T><T x={960} y={540} s={90} c="#3A1A10">ON PEE</T></> : null}
    <Stamp t={t - 16} x={1300} y={660} text="SPQR" size={70} />
  </g>
);
export const T98: S = ({ t }) => (   // @For real | a tax collector with a wax tablet counts jugs outside a latrine
  <g>
    <Back id="t98" t={t} top="#3A4A68" mid="#D8B080" hz={800} lx={300} ly={240} sun />
    <rect x={-100} y={800} width={2200} height={300} fill="#8A6A4A" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${1000 + i * 140} 900 Q ${980 + i * 140} 800 ${1020 + i * 140} 760 L ${1060 + i * 140} 760 Q ${1100 + i * 140} 800 ${1080 + i * 140} 900 Z`} fill="#A86A3A" stroke={INK} strokeWidth={6} />)}
    <Sil x={640} feet={940} s={1.35} kind="roman" pose="carry" face="neutral" t={t} rim="#FFE2A8" />
    <Num t={t - 4} to={6} dur={20} x={1350} y={420} s={150} c={GOLD} sub="JUGS · TAXED" />
  </g>
);
export const T99: S = ({ t }) => (   // @The urine from | a cart of sloshing jugs rolls down a street of shops
  <g>
    <Back id="t99" t={t} top="#2A3450" mid="#C89A70" hz={760} lx={1500} ly={300} sun far={<Skyline base={760} c="#5A3A30" kind="rome" seed="t99" />} />
    <rect x={-100} y={760} width={2200} height={340} fill="#6A5848" />
    <g transform={`translate(${lerp(300, 1300, clamp(t / 90))} 860)`}><rect x={-220} y={-120} width={440} height={100} fill="#6A4428" stroke={INK} strokeWidth={6} />{[-150, -50, 50, 150].map((k) => <path key={k} d={`M ${k - 40} -120 Q ${k - 50} -200 ${k - 20} -230 L ${k + 20} -230 Q ${k + 50} -200 ${k + 40} -120 Z`} fill="#A86A3A" stroke={INK} strokeWidth={5} />)}{[-140, 140].map((k) => <g key={k} transform={`translate(${k} 0) rotate(${t * 4})`}><circle r={50} fill="none" stroke={INK} strokeWidth={12} /><line x1={-50} y1={0} x2={50} y2={0} stroke={INK} strokeWidth={8} /></g>)}</g>
    <Label t={t - 6} x={960} y={160} text="SOLD!" s={60} c={GOLD} />
  </g>
);
export const T100: S = ({ t }) => (   // @to the guys who washed | a fuller stomps wool in a steaming vat
  <g>
    <Fill c="#2A2420" />
    <circle cx={960} cy={420} r={460} fill={P.lamp} opacity={0.18} filter="url(#gsB48)" style={scr} />
    <Vat x={960} base={960} t={t} s={1.35} />
    <Label t={t - 6} x={960} y={140} text="IT CLEANED WOOL" s={52} />
  </g>
);
export const T101: S = ({ t }) => (   // @His son told him | the son points at his father across a palace room, disgusted
  <g>
    <Fill c="#3A2A3A" />
    {[300, 1620].map((x) => <rect key={x} x={x - 60} y={-100} width={120} height={1100} fill="#5A4A5A" stroke={INK} strokeWidth={6} />)}
    <rect x={-100} y={900} width={2200} height={300} fill="#2A1E2A" />
    <Sil x={1300} feet={960} s={1.45} kind="roman" pose="point" face="disgust" t={t} rim={PURP} flip />
    <Sil x={620} feet={960} s={1.5} kind="roman" pose="arms" face="neutral" t={t} rim={PURP} />
    <Bubble t={t - 4} x={1300} y={240} text="DAD, THAT'S GROSS!" s={46} tail={1} />
  </g>
);
export const T102: S = ({ t }) => (   // @Vespasian held up a coin | a hand raises a gold coin into the light
  <g>
    <Fill c="#14101A" />
    <circle cx={960} cy={420} r={lerp(100, 460, clamp(t / 16))} fill={GOLD} opacity={0.22} filter="url(#gsB48)" style={scr} />
    <path d={`M 1100 1200 L 1060 ${lerp(900, 640, easeOut(clamp(t / 14)))}`} stroke="#6A3A6A" strokeWidth={120} />
    <Coin x={1000} y={lerp(720, 420, easeOut(clamp(t / 14)))} s={1.6} spin={1} />
  </g>
);
export const T103: S = ({ t }) => (   // @and asked him | close: the coin under the son's nose, sniffing
  <g>
    <Fill c="#2A1E2A" />
    <Sil x={760} feet={1500} s={2.6} kind="roman" pose="nose" face="neutral" t={t} rim={PURP} />
    <Coin x={1160} y={470} s={1.1} spin={0.3} />
    {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${1100 - i * 30} ${430 + i * 30} q -30 -10 -60 0`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.5 * clamp((t - i * 4) / 4)} />)}
    <Bubble t={t - 6} x={1450} y={220} text="DOES IT SMELL?" s={50} tail={0} />
  </g>
);
export const T104: S = ({ t }) => <WordCard t={t} a="MONEY" b="DON'T STINK" bg="#1A1222" />;   // @Money don't stink | the famous line on a card
export const T105: S = ({ t }) => <PS t={t} pose="sitting" id="p105" v={3} x={900} line="2,000 YEARS LATER…" kicker="TAXES" />;   // @Two thousand years
export const T106: S = ({ t }) => (   // @If it moves | a modern taxman stamps a bicycle, a car and a dog
  <g>
    <Fill c="#20242E" />
    {['BIKE', 'CAR', 'DOG'].map((e, i) => <g key={i} transform={`translate(${460 + i * 500} 560)`}><rect x={-200} y={-200} width={400} height={400} rx={20} fill="#2E3440" stroke={BONE} strokeWidth={5} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={BONE}>{e}</text>{t > 6 + i * 6 ? <Stamp t={t - 6 - i * 6} x={0} y={120} text="TAX" size={70} /> : null}</g>)}
    <Head t={t - 2} text="IF IT MOVES, TAX IT" c={BONE} y={170} s={70} />
  </g>
);
export const T107: S = ({ t }) => (   // @If it smells | a stinking sock gets a receipt pinned on it
  <g>
    <Fill c="#1E2420" />
    <g transform="translate(860 560) rotate(-8)"><path d="M -100 -280 L 100 -280 L 100 80 Q 100 180 -20 200 L -220 200 Q -280 180 -260 120 Q -240 60 -100 60 Z" fill="#D8D0B8" stroke={INK} strokeWidth={8} /><rect x={-100} y={-280} width={200} height={60} fill={RED} /></g>
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${700 + i * 90} 360 q -20 -40 0 -80 t 0 -80`} stroke={STINK} strokeWidth={10} fill="none" opacity={0.7} />)}
    <g transform={`translate(1300 ${lerp(200, 500, easeOut(clamp(t / 10)))}) rotate(6)`}><rect x={-160} y={-200} width={320} height={400} fill="#FFF" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-120} y={-150 + i * 50} width={240 - (i % 3) * 50} height={14} fill="#AAA" />)}<T x={0} y={170} s={44} c={RED}>TAX DUE</T></g>
    <Head t={t - 2} text="IF IT SMELLS, TAX IT TOO" c={STINK} y={150} s={66} />
  </g>
);
export const T108: S = ({ t }) => <PS t={t} pose="facepalm" id="p108" v={0} x={1000} />;   // @tax it too | the host facepalms
// ---------------------------------------------------------------- the fall of Rome, chamber pots
export const T109: S = ({ t }) => (   // @Then Rome falls | columns topple in a dust storm, red sky
  <g>
    <Back id="t109" t={t} top="#3A1A1A" mid="#C85A3A" hz={860} lx={960} ly={600} sun />
    {[300, 640, 980, 1320, 1660].map((x, i) => <g key={i} transform={`rotate(${i % 2 ? lerp(0, 70, easeOut(clamp((t - i * 4) / 20))) : 0} ${x} 860)`}><rect x={x - 50} y={300} width={100} height={560} fill="#3A2420" stroke={INK} strokeWidth={6} /></g>)}
    <Fog t={t} y={760} c="#D8906A" o={0.5} />
    <Head t={t - 4} text="ROME FALLS" c={RED} y={160} s={96} />
  </g>
);
export const T110: S = ({ t }) => (   // @And the toilets fall | the marble latrine cracked, overgrown with weeds and ivy
  <g>
    <Back id="t110" t={t} top="#2A3040" mid="#8A8A7A" hz={600} lx={1500} ly={200} />
    <rect x={-100} y={600} width={2200} height={500} fill="#4A5038" />
    <g transform="rotate(4 960 640)"><Latrine t={0} y={600} x0={260} n={8} dx={200} who={[null, null, null, null, null, null, null, null]} gutter={false} /></g>
    <path d="M 700 560 l 60 120 l -40 60 l 80 80" stroke={INK} strokeWidth={8} fill="none" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${200 + i * 55} 820 q ${-10 + (i % 3) * 10} -60 ${(i % 2 ? 20 : -20)} -${80 + (i % 4) * 30}`} stroke="#3A6A2A" strokeWidth={8} fill="none" />)}
    <Label t={t - 6} x={960} y={150} text="…AND THE TOILETS TOO" s={50} />
  </g>
);
export const T111: S = ({ t }) => <g><Fill c="#1A1620" /><Num t={t} to={1000} dur={24} y={500} s={200} c={GOLD} sub="YEARS · IN EUROPE" /></g>;   // @For about a thousand
export const T112: S = ({ t }) => (   // @the toilet is a pot | the chamber pot alone on a wooden floor, spotlight
  <g>
    <Fill c="#18120E" />
    <path d="M 860 -100 L 640 900 L 1280 900 L 1060 -100 Z" fill="#FFE2A8" opacity={0.08} />
    <rect x={-100} y={880} width={2200} height={300} fill="#3A2818" />
    <Pot x={960} y={880} s={2.2} />
    <Label t={t - 6} x={960} y={140} text="THE CHAMBER POT" s={56} c={GOLD} />
  </g>
);
export const T113: S = ({ t }) => (   // @You keep it under | a bedroom at night, the pot peeking from under the bed
  <g>
    <Fill c="#141828" />
    <rect x={1500} y={200} width={260} height={320} fill="#2A3A6A" stroke={INK} strokeWidth={8} /><circle cx={1630} cy={300} r={40} fill="#F2EEDC" />
    <rect x={200} y={560} width={1100} height={160} fill="#5A3A2A" stroke={INK} strokeWidth={8} /><rect x={200} y={480} width={1100} height={100} fill="#D8D0C0" stroke={INK} strokeWidth={6} /><rect x={180} y={380} width={60} height={500} fill="#3A2418" /><rect x={1280} y={460} width={60} height={420} fill="#3A2418" />
    <rect x={-100} y={880} width={2200} height={300} fill="#2A1E16" />
    <Pot x={lerp(760, 900, easeOut(clamp(t / 12)))} y={880} s={0.9} />
    <Label t={t - 6} x={1500} y={700} text="UNDER THE BED" s={44} />
  </g>
);
export const T114: S = ({ t }) => (   // @and in the mornin' | dawn light through the shutters, a rooster silhouette
  <g>
    <Back id="t114" t={t} top="#3A4A70" mid="#F0B070" hz={840} lx={960} ly={760} sun rays />
    <Skyline base={860} c="#2A2028" kind="medieval" seed="t114" />
    <g transform="translate(400 700)"><path d="M 0 0 Q -60 -40 -40 -120 Q 0 -160 30 -120 L 60 -150 L 50 -110 Q 90 -60 40 0 Z" fill="#14101A" /><line x1={0} y1={0} x2={-10} y2={60} stroke="#14101A" strokeWidth={8} /></g>
    <Bubble t={t - 4} x={600} y={420} text="COCK-A-DOODLE!" s={42} tail={0} />
  </g>
);
export const T115: S = ({ t }) => (   // @Out the window | from the street looking up: a pot tips out of an upper window
  <g>
    <MedStreet t={t} id="t115" dawn />
    <g transform="translate(1180 300)"><rect x={-110} y={-90} width={220} height={180} fill="#FFC870" stroke={INK} strokeWidth={8} /><Pot x={0} y={60} s={0.8} rot={lerp(0, 120, easeOut(clamp(t / 10)))} full /></g>
    {t > 8 ? <Splash x={1220} y={360} t={t - 8} dir={1} len={520} /> : null}
    <Head t={t - 4} text="OUT THE WINDOW!" c={GOLD} y={130} s={80} />
  </g>
);
export const T116: S = ({ t }) => (   // @Straight into the street | ground level: the splash lands on the cobbles, droplets fly
  <g>
    <Fill c="#2A221C" />
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i % 10) * 210 + (Math.floor(i / 10) % 2) * 100} cy={760 + Math.floor(i / 10) * 110} rx={100} ry={40} fill="#4A3E34" stroke="#1A140E" strokeWidth={5} />)}
    <ellipse cx={960} cy={800} rx={lerp(40, 520, easeOut(clamp(t / 8)))} ry={lerp(10, 120, easeOut(clamp(t / 8)))} fill="#5A4A22" opacity={0.85} />
    {Array.from({ length: 16 }, (_, i) => { const a = Math.PI + (i / 15) * Math.PI, k = clamp(t / 14); return <circle key={i} cx={960 + Math.cos(a) * 500 * k} cy={780 + Math.sin(a) * 400 * k + 600 * k * k} r={14} fill="#6A5A2A" opacity={1 - k} />; })}
    <Label t={t - 4} x={960} y={160} text="SPLAT" s={70} c={STINK} />
  </g>
);
export const T117: S = ({ t }) => (   // @In some cities | Edinburgh: tall stone tenements on a steep hill at night
  <g>
    <Back id="t117" t={t} top="#141A2E" mid="#4A4A68" hz={900} lx={1500} ly={200} moon stars />
    {Array.from({ length: 7 }, (_, i) => { const x = i * 300 - 80, h = 560 + (i % 3) * 120 - i * 30; return <g key={i}><rect x={x} y={900 - h} width={280} height={h} fill="#22202E" stroke="#0E0C14" strokeWidth={6} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={x + 40 + (j % 2) * 140} y={940 - h + Math.floor(j / 2) * 120} width={60} height={70} fill={random(`t117${i}${j}`) < 0.6 ? P.lamp : '#14121A'} opacity={0.8} />)}</g>; })}
    <Label t={t - 4} x={960} y={150} text="EDINBURGH" s={56} />
  </g>
);
export const T118: S = ({ t }) => (   // @they'd yell a warning | a woman leans out shouting GARDYLOO
  <g>
    <Fill c="#1A1824" />
    <rect x={500} y={-100} width={1000} height={1300} fill="#3A3442" stroke={INK} strokeWidth={8} />
    <rect x={760} y={300} width={400} height={420} fill="#FFC870" stroke={INK} strokeWidth={10} />
    <Sil x={960} feet={900} s={1.25} kind="peasant" pose="wave" face="angry" t={t} rim={P.lamp} shadow={false} />
    <rect x={500} y={740} width={1000} height={500} fill="#3A3442" /><rect x={720} y={700} width={480} height={50} fill="#4A3A2A" stroke={INK} strokeWidth={6} />
    <Head t={t - 4} text="“GARDYLOO!”" c={GOLD} y={200} s={110} />
  </g>
);
export const T119: S = ({ t }) => <WordCard t={t} a="GARDEZ L'EAU" b="WATCH OUT, WATER!" bg="#1E1A26" />;   // @watch out for the water | the French phrase translated
export const T120: S = ({ t }) => (   // @Some folks say | the word GARDYLOO shrinks letter by letter to LOO
  <g>
    <Fill c="#16141E" />
    {'GARDYLOO'.split('').map((ch, i) => { const keep = i >= 5, k = clamp((t - 8) / 14), x = keep ? lerp(420 + i * 150, 810 + (i - 5) * 150, k) : 420 + i * 150; return <text key={i} x={x} y={600} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={180} fill={keep ? GOLD : BONE} opacity={keep ? 1 : 1 - k}>{ch}</text>; })}
    <Label t={t - 24} x={960} y={820} text="WHERE 'LOO' COMES FROM?" s={44} />
  </g>
);
export const T121: S = ({ t }) => (   // @Others say no | two scholars arguing over a book, a big question mark
  <g>
    <Fill c="#2A2230" />
    <circle cx={960} cy={480} r={460} fill={P.lamp} opacity={0.16} filter="url(#gsB48)" style={scr} />
    <Sil x={600} feet={980} s={1.35} kind="monk" pose="point" face="angry" t={t} rim={P.lamp} />
    <Sil x={1320} feet={980} s={1.35} kind="monk" pose="arms" face="neutral" t={t} rim={P.lamp} flip />
    <T x={960} y={520} s={300} c={GOLD} k={popIn(t - 8, 6)}>?</T>
    <Label t={t - 14} x={960} y={140} text="NOBODY KNOWS FOR SURE" s={48} />
  </g>
);
export const T122: S = ({ t }) => <PS t={t} pose="three_q" id="p122" v={1} x={1080} line="WALKIN' TO WORK…" c={BONE} />;   // @So you're walkin'
export const T123: S = ({ t }) => (   // @all dressed up, and splash | a dandy in a feathered hat gets drenched mid-stride
  <g>
    <MedStreet t={t} id="t123" />
    <Sil x={900} feet={960} s={1.4} kind="paris" pose={t > 8 ? 'shock' : 'walk'} face={t > 8 ? 'disgust' : 'happy'} t={t} rim={P.lamp} />
    {t > 4 ? <path d={`M 860 -100 Q 900 ${lerp(-100, 600, clamp((t - 4) / 6))} 900 ${lerp(-100, 660, clamp((t - 4) / 6))}`} stroke="#6A5A2A" strokeWidth={70} fill="none" opacity={0.8} /> : null}
    <Head t={t - 8} text="SPLASH." c={STINK} y={140} s={96} />
  </g>
);
export const T124: S = ({ t }) => <PS t={t} pose="yell" id="p124" v={2} line="WELCOME TO THE MIDDLE AGES" c={RED} />;   // @Welcome to the Middle
// ---------------------------------------------------------------- castles
export const T125: S = ({ t }) => <Castle t={t} id="t125" dusk />;   // @In the castles | a castle at dusk over its moat
export const T126: S = ({ t }) => (   // @The toilet was a little | side profile of the wall: the stone box jutting out on corbels, a hole in its floor
  <g>
    <Back id="t126" t={t} top="#28304A" mid="#B88A6A" hz={1000} lx={1500} ly={240} sun />
    <rect x={-100} y={-100} width={760} height={1300} fill="#5A5460" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-100} y1={i * 100} x2={660} y2={i * 100} stroke="#3A3440" strokeWidth={5} />)}
    <rect x={660} y={300} width={360} height={320} fill="#6A6270" stroke={INK} strokeWidth={10} />
    <path d="M 680 300 L 840 200 L 1000 300 Z" fill="#3A3440" stroke={INK} strokeWidth={8} />
    {[700, 800, 900].map((x) => <path key={x} d={`M ${x} 620 L ${x + 60} 620 L ${x + 40} 700 L ${x + 20} 700 Z`} fill="#4A4450" stroke={INK} strokeWidth={6} />)}
    <rect x={950} y={620} width={50} height={10} fill="#0A0808" />
    <path d={`M 975 630 L 975 ${630 + 400 * clamp((t - 10) / 20)}`} stroke="#5A5A2A" strokeWidth={14} strokeDasharray="10 16" />
    <Label t={t - 4} x={1400} y={420} text="A LITTLE STONE ROOM" s={44} />
  </g>
);
export const T127: S = ({ t }) => (   // @with a hole that dropped | inside the garderobe: a plank seat, light from the hole below
  <g>
    <Fill c="#1A161C" />
    <Stones seed="t127" />
    <rect x={500} y={560} width={920} height={120} fill="#5A4430" stroke={INK} strokeWidth={8} />
    <ellipse cx={960} cy={600} rx={120} ry={34} fill="#0A0808" />
    <path d="M 900 680 L 860 1100 L 1060 1100 L 1020 680 Z" fill="#6A8AA8" opacity={0.35} />
    <rect x={880} y={160} width={160} height={260} rx={80} fill="#8AA0C8" stroke={INK} strokeWidth={8} />
    <Label t={t - 6} x={960} y={900} text="STRAIGHT DOWN" s={48} />
  </g>
);
export const T128: S = ({ t }) => (   // @into the moat | below the wall: a stain runs into green water, a fish swims away fast
  <g>
    <Back id="t128" t={t} top="#24304A" mid="#7A7A6A" hz={520} lx={300} ly={200} />
    <rect x={500} y={-100} width={900} height={720} fill="#5A5460" stroke={INK} strokeWidth={8} />
    <path d="M 900 -100 L 900 640" stroke="#4A4A22" strokeWidth={40} opacity={0.7} />
    <rect x={-100} y={620} width={2200} height={500} fill="#3A5A3A" />
    <circle cx={900} cy={680} r={lerp(20, 260, clamp(t / 30))} fill={STINK} opacity={0.4} />
    <g transform={`translate(${lerp(1000, 1900, clamp(t / 30))} 860)`}><path d="M 0 0 Q 60 -40 120 0 Q 60 40 0 0 Z M 120 0 L 160 -30 L 160 30 Z" fill="#8AA878" stroke={INK} strokeWidth={4} /></g>
    <Label t={t - 6} x={960} y={150} text="THE MOAT" s={56} />
  </g>
);
export const T129: S = ({ t }) => <Robes t={t} moths={t} />;   // @They even hung | robes on pegs in the garderobe, moths fleeing
export const T130: S = ({ t }) => (   // @'cause they figured | a moth sniffs the stink, turns green and flaps away
  <g>
    <Fill c="#1E1A22" />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${400 + i * 90} 900 q -30 -60 0 -120 t 0 -120 t 0 -120`} stroke={STINK} strokeWidth={14} fill="none" opacity={0.6} />)}
    <g transform={`translate(${lerp(900, 1700, clamp((t - 10) / 20))} ${lerp(500, 200, clamp((t - 10) / 20))}) scale(2.4)`}>{[-1, 1].map((s) => <path key={s} d={`M 0 0 Q ${s * 80} ${-40 - Math.abs(Math.sin(t * 0.8)) * 40} ${s * 90} 20 Q ${s * 40} 30 0 0 Z`} fill={t > 8 ? '#9AB040' : '#C8B8A0'} stroke={INK} strokeWidth={3} />)}<ellipse rx={10} ry={30} fill="#5A4A3A" /></g>
    <Label t={t - 6} x={1300} y={800} text="NO MOTHS!" s={52} c={GOLD} />
  </g>
);
export const T131: S = ({ t }) => <WordCard t={t} a="GARDEROBE" b="WARDROBE" bg="#221A1E" />;   // @That little room | the word turning into wardrobe
export const T132: S = ({ t }) => <g><Fill c="#1A1418" /><Slab t={t} lines={['1204']} s={1.2} /></g>;   // @And here's the best | the year carved
const FR = 'M 640 160 L 900 120 L 1120 200 L 1300 180 L 1320 380 L 1260 560 L 1300 760 L 1060 900 L 800 860 L 620 900 L 580 700 L 660 540 L 560 380 Z';
export const T133: S = ({ t }) => <PinMap t={t - 4} land={FR} px={900} py={260} name="NORMANDY, FRANCE" />;   // @in France
export const T134: S = ({ t }) => (   // @there's a castle that | the fortress high on a white cliff over a river bend, an army's tents below
  <g>
    <Back id="t134" t={t} top="#2A2A48" mid="#C88A6A" hz={900} lx={1600} ly={300} sun />
    <path d="M 300 1100 L 560 520 L 760 420 L 1240 400 L 1400 520 L 1640 1100 Z" fill="#C8C0B0" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${600 + i * 100} ${440 + (i % 3) * 20} l -40 ${300 + (i % 2) * 120}`} stroke="#9A9280" strokeWidth={6} />)}
    <g transform="translate(1000 410)"><rect x={-260} y={-160} width={520} height={160} fill="#4A4658" stroke={INK} strokeWidth={8} /><rect x={-60} y={-300} width={140} height={300} fill="#4A4658" stroke={INK} strokeWidth={8} />{[-260, 200].map((x) => <rect key={x} x={x} y={-230} width={70} height={230} fill="#4A4658" stroke={INK} strokeWidth={8} />)}{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-260 + i * 60} y={-190} width={30} height={30} fill="#4A4658" />)}</g>
    <path d="M -100 1000 Q 300 900 700 1050 L -100 1100 Z" fill="#3A5A6A" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${1500 + i * 70} 1000 l 30 -60 l 30 60 Z`} fill="#D8C8A8" stroke={INK} strokeWidth={4} opacity={clamp((t - i * 3) / 6)} />)}
    <Label t={t - 6} x={960} y={150} text="THE CASTLE NOBODY CAN TAKE" s={48} />
  </g>
);
export const T135: S = ({ t }) => (   // @Big walls, deep moat | worm's-eye up the sheer wall, arrows bouncing off
  <g>
    <Fill c="#20243A" />
    <path d="M 400 1100 L 760 -100 L 1160 -100 L 1520 1100 Z" fill="#4A4658" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={lerp(420, 760, i / 10)} y1={1100 - i * 120} x2={lerp(1500, 1160, i / 10)} y2={1100 - i * 120} stroke="#2A2838" strokeWidth={5} />)}
    {Array.from({ length: 4 }, (_, i) => { const k = clamp((t - i * 6) / 10); return <g key={i} transform={`translate(${lerp(1900, 1300, k)} ${lerp(900, 500 - i * 60, k)}) rotate(${k < 1 ? -160 : 60})`} opacity={k < 1 ? 1 : 0.5}><line x1={0} y1={0} x2={90} y2={0} stroke={BONE} strokeWidth={5} /></g>; })}
    <Head t={t - 4} text="BIG WALLS. DEEP MOAT." c={BONE} y={160} s={70} />
  </g>
);
export const T136: S = ({ t }) => (   // @And the story goes | a chronicler writes by candlelight, the quill moving
  <g>
    <Fill c="#18120E" />
    <rect x={300} y={600} width={1320} height={500} fill="#3A2818" />
    <rect x={600} y={500} width={720} height={240} fill="#E8D8B0" stroke={INK} strokeWidth={6} transform="rotate(-3 960 620)" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={640} y={540 + i * 36} width={clamp((t - i * 6) / 6) * (560 - (i % 2) * 80)} height={10} fill="#5A4030" transform="rotate(-3 960 620)" />)}
    <Candle x={460} y={600} t={t} s={1.6} />
    <path d={`M ${1100 + Math.sin(t * 0.6) * 20} 600 L ${1260 + Math.sin(t * 0.6) * 20} 300`} stroke={BONE} strokeWidth={10} />
    <Label t={t - 4} x={960} y={160} text="THE STORY GOES…" s={52} />
  </g>
);
export const T137: S = ({ t }) => (   // @the attackers got in | a cutaway diagram of the tower: a dashed arrow climbs up the chute to the toilet room
  <g>
    <Fill c="#1A2030" />
    <rect x={600} y={140} width={700} height={820} fill="#2E3448" stroke={BONE} strokeWidth={6} />
    {[400, 680].map((y) => <line key={y} x1={600} y1={y} x2={1300} y2={y} stroke={BONE} strokeWidth={4} />)}
    <rect x={1300} y={240} width={220} height={160} fill="#2E3448" stroke={BONE} strokeWidth={6} />
    <path d="M 1410 400 L 1410 960" stroke={BONE} strokeWidth={4} strokeDasharray="12 10" />
    <path d={`M 1410 960 L 1410 ${lerp(960, 420, easeOut(clamp(t / 24)))}`} stroke={RED} strokeWidth={14} />
    <path d={`M 1380 ${lerp(990, 450, easeOut(clamp(t / 24)))} l 30 -40 l 30 40`} stroke={RED} strokeWidth={12} fill="none" />
    <rect x={-100} y={960} width={2200} height={200} fill="#2A4A3A" />
    <Label t={t - 4} x={1410} y={180} text="THE CHUTE" s={40} c={RED} />
    <Head t={t - 10} text="IN THROUGH THE TOILET CHUTE" c={BONE} y={1030} s={44} />
  </g>
);
export const T138: S = ({ t }) => (   // @They climbed up the hole | inside the dark chute, a soldier climbs toward a square of light
  <g>
    <Fill c="#0E0C0A" />
    <path d="M 560 1100 L 760 -100 L 1160 -100 L 1360 1100 Z" fill="#2A2420" stroke="#3A3430" strokeWidth={10} />
    <rect x={860} y={-40} width={200} height={140} fill="#FFE2A8" />
    <circle cx={960} cy={30} r={200} fill="#FFE2A8" opacity={0.3} filter="url(#gsB24)" style={scr} />
    <Sil x={960} feet={lerp(1300, 900, clamp(t / 40))} s={1.2} kind="digger" pose="dig" face="angry" t={t} rim="#FFE2A8" shadow={false} />
    <Label t={t - 4} x={1500} y={600} text="UP THE HOLE" s={46} />
  </g>
);
export const T139: S = ({ t }) => (   // @right into the castle | soldiers pour out of the garderobe into the hall
  <g>
    <Fill c="#2A2028" />
    <Stones seed="t139" c="#4A4050" />
    <rect x={160} y={300} width={300} height={580} fill="#0A0808" />
    {Array.from({ length: 4 }, (_, i) => <Sil key={i} x={lerp(310, 760 + i * 280, easeOut(clamp((t - i * 5) / 12)))} feet={960} s={1.2} kind="digger" pose="walk" face="angry" t={t + i * 9} rim={RED} />)}
    <rect x={-100} y={940} width={2200} height={200} fill="#1A1418" />
    <Head t={t - 6} text="IN THROUGH THE TOILET" c={RED} y={160} s={72} />
  </g>
);
export const T140: S = ({ t }) => <PS t={t} pose="scheming" id="p140" v={3} line="IMAGINE YOU'RE THE GUARD" c={BONE} />;   // @Imagine you're the guard
export const T141: S = ({ t }) => (   // @sittin' there peaceful | the guard reading on the seat, a helmet pops up underneath
  <g>
    <Fill c="#1E1A22" />
    <Stones seed="t141" />
    <rect x={500} y={620} width={920} height={110} fill="#5A4430" stroke={INK} strokeWidth={8} />
    <Sil x={960} feet={760} s={1.25} kind="peasant" pose={t > 14 ? 'shock' : 'stand'} face={t > 14 ? 'scared' : 'happy'} t={t} rim={P.lamp} shadow={false} />
    <rect x={500} y={730} width={920} height={500} fill="#3A2C24" />
    <g transform={`translate(1200 ${lerp(960, 820, easeOut(clamp((t - 10) / 8)))})`}><path d="M -70 0 Q -70 -90 0 -100 Q 70 -90 70 0 Z" fill="#8A8A9A" stroke={INK} strokeWidth={6} /><line x1={60} y1={-40} x2={200} y2={-160} stroke={BONE} strokeWidth={10} /></g>
    <Label t={t - 14} x={1500} y={260} text="SURPRISE!" s={54} c={RED} />
  </g>
);
export const T142: S = ({ t }) => <PS t={t} pose="disgust" id="p142" v={1} line="WORST DAY OF HIS LIFE" c={RED} />;   // @Worst day
// ---------------------------------------------------------------- gong farmers
export const T143: S = ({ t }) => (   // @Meanwhile, in London | London rooftops at midnight, church spires, fog
  <g>
    <Back id="t143" t={t} top="#0E1224" mid="#2A3048" hz={760} lx={1500} ly={180} moon stars far={<Skyline base={760} c="#14141E" kind="london" seed="t143" />} />
    <Fog t={t} y={700} c="#8A90A8" o={0.35} />
    <Label t={t - 4} x={960} y={150} text="LONDON" s={60} />
  </g>
);
export const T144: S = ({ t }) => <g><Fill c="#14121C" /><Head t={t} text="GONG FARMERS" c={GOLD} y={480} s={120} kicker="THE JOB" /></g>;   // @They were called | the job title
export const T145: S = ({ t }) => (   // @They dug out the cesspits | a man shovels in a brick pit, a bucket hauled up on a rope
  <g>
    <Fill c="#100E0C" />
    <rect x={400} y={-100} width={1120} height={1300} fill="#3A2A20" />
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={400 + (i % 5) * 224 + (Math.floor(i / 5) % 2) * 112} y={Math.floor(i / 5) * 140 - 40} width={220} height={130} fill="none" stroke="#2A1C14" strokeWidth={6} />)}
    <rect x={400} y={800} width={1120} height={400} fill="#3A3014" />
    <Sil x={860} feet={980} s={1.3} kind="digger" pose="dig" face="disgust" t={t} rim={P.lamp} />
    <line x1={1260} y1={-100} x2={1260} y2={lerp(800, 300, clamp(t / 60))} stroke="#8A6A4A" strokeWidth={6} />
    <g transform={`translate(1260 ${lerp(800, 300, clamp(t / 60))})`}><path d="M -60 0 L 60 0 L 50 120 L -50 120 Z" fill="#5A3A22" stroke={INK} strokeWidth={6} /></g>
    <Label t={t - 6} x={960} y={150} text="CESSPITS" s={56} />
  </g>
);
export const T146: S = ({ t }) => (   // @at night, by lantern | a lantern on the pit's edge, the only light
  <g>
    <Fill c="#08070A" />
    <circle cx={960} cy={500} r={520} fill="#FFB45A" opacity={0.16 + 0.03 * Math.sin(t * 0.5)} filter="url(#gsB48)" style={scr} />
    <rect x={-100} y={640} width={2200} height={60} fill="#2A1E16" />
    <Lantern x={960} y={640} t={t} s={2} />
    <Label t={t - 6} x={960} y={160} text="BY LANTERN" s={52} />
  </g>
);
export const T147: S = ({ t }) => (   // @up to their knees | cross-section: legs sunk in the muck, a level line at the knees
  <g>
    <Fill c="#1A1410" />
    <rect x={-100} y={600} width={2200} height={600} fill="#4A3A14" />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={300 + i * 200} cy={620 + Math.sin(t * 0.2 + i) * 10} r={10} fill="#6A5A2A" />)}
    {[-1, 1].map((s) => <rect key={s} x={960 + s * 70 - 40} y={260} width={80} height={600} fill="#1A1418" stroke={P.lamp} strokeWidth={4} />)}
    <rect x={840} y={-100} width={240} height={380} fill="#1A1418" stroke={P.lamp} strokeWidth={4} />
    <line x1={1100} y1={600} x2={1500} y2={600} stroke={GOLD} strokeWidth={6} strokeDasharray="20 12" />
    <Label t={t - 4} x={1500} y={540} text="KNEE DEEP" s={46} c={GOLD} />
  </g>
);
export const T148: S = ({ t }) => (   // @They got paid real good | coins pour into a filthy glove
  <g>
    <Fill c="#16120E" />
    <circle cx={960} cy={520} r={460} fill={GOLD} opacity={0.15} filter="url(#gsB48)" style={scr} />
    <path d="M 700 900 Q 680 640 760 600 L 1160 600 Q 1240 640 1220 900 Z" fill="#4A3A1A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 10 }, (_, i) => { const k = clamp((t - i * 3) / 10); return <Coin key={i} x={900 + (i % 3) * 60} y={lerp(-100, 600 - Math.floor(i / 3) * 30, k)} s={0.5} spin={1} />; })}
    <Head t={t - 4} text="PAID REAL GOOD" c={GOLD} y={160} s={76} />
  </g>
);
export const T149: S = ({ t }) => (   // @Because nobody | a long empty line on a job board, a NOBODY? sign
  <g>
    <Fill c="#2A2420" />
    <g transform="translate(960 480)"><rect x={-500} y={-320} width={1000} height={640} fill="#6A4A2A" stroke={INK} strokeWidth={8} /><rect x={-450} y={-280} width={900} height={560} fill="#E8D8B0" /><T x={0} y={-170} s={70} c="#3A1A10">HELP WANTED</T><T x={0} y={-80} s={44} c="#3A1A10">GONG FARMER</T>{Array.from({ length: 4 }, (_, i) => <line key={i} x1={-380} y1={20 + i * 60} x2={380} y2={20 + i * 60} stroke="#AAA" strokeWidth={4} />)}<T x={0} y={250} s={50} c={RED} k={popIn(t - 10, 5)}>SIGN-UPS: 0</T></g>
  </g>
);
// ---------------------------------------------------------------- Harington
export const T150: S = ({ t }) => (   // @And now, the man | a velvet curtain parts on a spotlight
  <g>
    <Fill c="#100C14" />
    <circle cx={960} cy={520} r={400} fill="#FFE2A8" opacity={0.25} filter="url(#gsB48)" style={scr} />
    {[-1, 1].map((s) => <rect key={s} x={s < 0 ? -100 - 900 * easeOut(clamp(t / 20)) : 960 + 900 * easeOut(clamp(t / 20))} y={-100} width={1080} height={1300} fill="#6A1A2A" stroke="#3A0A14" strokeWidth={10} />)}
    <Head t={t - 10} text="AND NOW, THE MAN" c={GOLD} y={480} s={90} />
  </g>
);
export const T151: S = ({ t }) => <g><Fill c="#1A1620" /><CalPage t={t} year="1596" sub="ENGLAND" /></g>;   // @Fifteen ninety-six
export const T152: S = ({ t }) => (   // @An English poet | an Elizabethan gentleman with a ruff and quill in a garden
  <g>
    <Back id="t152" t={t} top="#3A5A7A" mid="#C8D0A0" hz={780} lx={1500} ly={240} sun />
    <rect x={-100} y={780} width={2200} height={300} fill="#4A6A3A" />
    {[300, 1700].map((x) => <Tree key={x} x={x} base={800} s={1.2} c="#2A4A2A" />)}
    <Sil x={960} feet={960} s={1.45} kind="victorian" pose="point" face="happy" t={t} rim="#FFE2A8" />
    <Label t={t - 6} x={960} y={150} text="JOHN HARINGTON · POET" s={50} c={GOLD} />
  </g>
);
export const T153: S = ({ t }) => (   // @the godson of Queen | a crown and a royal portrait frame with an empty silhouette
  <g>
    <Fill c="#1E1424" />
    <g transform="translate(960 500)"><rect x={-300} y={-360} width={600} height={720} fill="#2A1A30" stroke={GOLD} strokeWidth={22} /><ellipse cy={-60} rx={140} ry={170} fill="#14101A" /><path d="M -260 360 Q -200 100 0 100 Q 200 100 260 360 Z" fill="#14101A" /><path d="M -110 -230 L -80 -300 L -40 -250 L 0 -320 L 40 -250 L 80 -300 L 110 -230 Z" fill={GOLD} stroke={INK} strokeWidth={5} /></g>
    <Label t={t - 6} x={960} y={110} text="THE QUEEN'S GODSON" s={46} c={GOLD} />
  </g>
);
export const T154: S = ({ t }) => (   // @He builds a toilet | blueprint drawing of the Ajax, lines drawing on
  <g>
    <Fill c="#1A3A6A" />
    {Array.from({ length: 24 }, (_, i) => <line key={i} x1={i * 90} y1={0} x2={i * 90} y2={1080} stroke="#3A5A8A" strokeWidth={2} />)}
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={0} y1={i * 90} x2={1920} y2={i * 90} stroke="#3A5A8A" strokeWidth={2} />)}
    <g opacity={clamp(t / 20)} style={{ filter: 'grayscale(1) brightness(2.4)' }}><Ajax x={960} base={900} s={1} t={t} /></g>
    <Label t={t - 4} x={960} y={110} text="THE PLAN" s={46} />
  </g>
);
export const T155: S = ({ t }) => <g><Fill c="#2A2220" /><Ajax x={960} base={940} s={1.15} t={t} label glow /></g>;   // @with a water tank | the tank and valve, labelled
export const T156: S = ({ t }) => <g><Fill c="#1A1E26" /><Ajax x={960} base={940} s={1.15} t={t} flush={t} /><Head t={t - 6} text="WHOOSH" c={WATER} y={160} s={90} /></g>;   // @You pull, and whoosh | the flush
export const T157: S = ({ t }) => <g><Fill c="#14101C" /><circle cx={960} cy={540} r={520} fill={GOLD} opacity={0.15} filter="url(#gsB48)" style={scr} /><Head t={t} text="THE FIRST FLUSH TOILET" c={GOLD} y={480} s={100} kicker="1596" /></g>;   // @The first flush
export const T158: S = ({ t }) => (   // @He puts one in for himself | a manor house in the country, smoke from the chimneys
  <g>
    <Back id="t158" t={t} top="#3A4A6A" mid="#D8B890" hz={760} lx={400} ly={260} sun />
    <rect x={-100} y={760} width={2200} height={340} fill="#4A6A3A" />
    <g transform="translate(1100 780)"><rect x={-420} y={-360} width={840} height={360} fill="#B8A080" stroke={INK} strokeWidth={8} /><path d="M -460 -360 L -300 -500 L 300 -500 L 460 -360 Z" fill="#5A4A4A" stroke={INK} strokeWidth={8} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-360 + (i % 4) * 200} y={-310 + Math.floor(i / 4) * 160} width={80} height={110} fill={P.lamp} stroke={INK} strokeWidth={5} />)}<Smoke x={-250} y={-520} t={t} /><Smoke x={250} y={-520} t={t + 30} /></g>
    <Label t={t - 4} x={500} y={160} text="HIS HOUSE" s={52} />
  </g>
);
export const T159: S = ({ t }) => (   // @and one for the Queen | a palace with flags, a gilded throne-toilet in a lit window
  <g>
    <Back id="t159" t={t} top="#2A2A50" mid="#C8906A" hz={780} lx={1500} ly={320} sun rays />
    <rect x={200} y={300} width={1520} height={480} fill="#8A7A6A" stroke={INK} strokeWidth={8} />
    {[200, 760, 1160, 1720].map((x) => <g key={x}><rect x={x - 60} y={160} width={120} height={620} fill="#7A6A5A" stroke={INK} strokeWidth={8} /><line x1={x} y1={160} x2={x} y2={60} stroke={INK} strokeWidth={6} /><path d={`M ${x} 60 l ${60 + Math.sin(t * 0.3) * 10} 20 l -${60 + Math.sin(t * 0.3) * 10} 20 Z`} fill={RED} /></g>)}
    <rect x={860} y={420} width={200} height={240} fill="#FFD890" stroke={INK} strokeWidth={8} /><circle cx={960} cy={540} r={160} fill={GOLD} opacity={0.3} filter="url(#gsB24)" style={scr} />
    <Label t={t - 4} x={960} y={110} text="THE QUEEN'S PALACE" s={46} c={GOLD} />
  </g>
);
export const T160: S = ({ t }) => (   // @And then he writes | a leather book falls open, THE METAMORPHOSIS OF AJAX
  <g>
    <Fill c="#2A1E16" />
    <g transform={`translate(960 520) rotate(-2) scale(${popIn(t, 6)})`}><rect x={-420} y={-300} width={840} height={600} rx={12} fill="#6A2A1A" stroke={INK} strokeWidth={8} /><rect x={-390} y={-270} width={780} height={540} fill="none" stroke={GOLD} strokeWidth={6} /><T x={0} y={-120} s={46} c={GOLD}>THE</T><T x={0} y={-30} s={70} c={GOLD}>METAMORPHOSIS</T><T x={0} y={60} s={46} c={GOLD}>OF</T><T x={0} y={170} s={90} c={GOLD}>AJAX</T></g>
  </g>
);
export const T161: S = ({ t }) => (   // @full of toilet jokes | open pages with doodles; HA! HA! bursting out
  <g>
    <Fill c="#1E1814" />
    <path d="M 200 860 L 960 800 L 1720 860 L 1720 260 L 960 200 L 200 260 Z" fill="#E8D8B0" stroke={INK} strokeWidth={8} /><line x1={960} y1={200} x2={960} y2={800} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i < 4 ? 280 : 1040} y={320 + (i % 4) * 110} width={560} height={14} fill="#AAA" />)}
    {['HA!', 'HA!', 'HEH', 'LOL'].map((w, i) => <T key={i} x={500 + i * 300} y={lerp(560, 160 - (i % 2) * 40, easeOut(clamp((t - i * 5) / 10)))} s={60} c={GOLD} k={popIn(t - i * 5, 4)}>{w}</T>)}
  </g>
);
export const T162: S = ({ t }) => (   // @And what does everybody | a crowd of courtiers turns to look, unimpressed
  <g>
    <Fill c="#2A2030" />
    <circle cx={960} cy={400} r={500} fill={P.lamp} opacity={0.15} filter="url(#gsB48)" style={scr} />
    {Array.from({ length: 7 }, (_, i) => <Sil key={i} x={260 + i * 235} feet={960 + (i % 2) * 30} s={1.05} kind="victorian" pose={i % 3 ? 'arms' : 'stand'} face="neutral" t={t + i * 7} rim={P.lamp} flip={i > 3} />)}
    <Head t={t - 4} text="AND EVERYBODY SAYS…" c={BONE} y={170} s={70} />
  </g>
);
export const T163: S = ({ t }) => <g><Fill c="#1A1618" /><T x={960} y={600} s={300} c={RED} k={popIn(t, 6)}>NAH.</T></g>;   // @Nah | one huge word
export const T164: S = ({ t }) => (   // @Too complicated. Too | a price tag and a knot of pipes, both stamped
  <g>
    <Fill c="#20242A" />
    <g transform="translate(560 520)"><path d="M -260 -100 Q -100 -260 0 -100 T 260 -100 Q 200 80 0 40 T -260 120 Q -300 0 -260 -100 Z" fill="none" stroke="#8A8A9A" strokeWidth={36} /></g>
    <g transform="translate(1360 520) rotate(-10)"><path d="M -200 -120 L 160 -120 L 240 0 L 160 120 L -200 120 Z" fill={BONE} stroke={INK} strokeWidth={8} /><circle cx={170} cy={0} r={20} fill={INK} /><T x={-30} y={30} s={64} c={INK}>PRICE</T></g>
    <Stamp t={t - 2} x={560} y={300} text="TOO COMPLICATED" size={54} />
    <Stamp t={t - 12} x={1360} y={300} text="TOO EXPENSIVE" size={54} />
  </g>
);
export const T165: S = ({ t }) => (   // @Give me my pot back | a nobleman hugs his chamber pot like a teddy bear
  <g>
    <Fill c="#2A2028" />
    <circle cx={960} cy={500} r={440} fill={P.lamp} opacity={0.18} filter="url(#gsB48)" style={scr} />
    <Sil x={960} feet={1000} s={1.5} kind="victorian" pose="carry" face="happy" t={t} rim={P.lamp} />
    <Pot x={1000} y={700} s={1} />
    <Bubble t={t - 4} x={1400} y={260} text="MY POT!" s={52} tail={0} />
  </g>
);
export const T166: S = ({ t }) => <PS t={t} pose="arms_crossed" id="p166" v={0} x={880} line="THE WORLD SAYS NO THANKS" c={BONE} />;   // @The man invents
export const T167: S = ({ t }) => (   // @For almost two hundred | dust covers the Ajax in an attic, years tick
  <g>
    <Fill c="#16141A" />
    <path d="M -100 200 L 960 -100 L 2020 200" fill="#2A2228" stroke="#120E10" strokeWidth={20} />
    <g style={{ filter: 'saturate(0.3) brightness(0.7)' }}><Ajax x={760} base={940} s={0.85} t={0} /></g>
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${560 + i * 70} ${300 + i * 20} q 30 30 0 60`} stroke="#DDD" strokeWidth={2} fill="none" opacity={0.4} />)}
    <Num t={t} to={200} dur={50} x={1400} y={500} s={180} c={GOLD} sub="YEARS" />
  </g>
);
export const T168: S = ({ t }) => <PS t={t} pose="smug" id="p168" v={1} line="TALK ABOUT BAD TIMIN'" />;   // @Talk about bad timin'
// ---------------------------------------------------------------- the smell and the S-bend
export const T169: S = ({ t }) => <g><Fill c="#14181A" /><SBend t={t} straight water={0} stink={1} /><Label t={t - 4} x={960} y={110} text="THE REAL PROBLEM" s={50} c={STINK} /></g>;   // @The real problem | a straight pipe, the stink rising
export const T170: S = ({ t }) => (   // @and the stink came straight | a family at table holding their noses, green fumes from the floor
  <g>
    <Fill c="#2A2430" />
    <circle cx={960} cy={400} r={460} fill={P.lamp} opacity={0.15} filter="url(#gsB48)" style={scr} />
    <rect x={500} y={700} width={920} height={60} fill="#5A3A2A" stroke={INK} strokeWidth={6} />
    {[640, 960, 1280].map((x, i) => <Sil key={i} x={x} feet={1000} s={1.15} kind="victorian" pose="nose" face="disgust" t={t + i * 9} rim={P.lamp} flip={i === 2} />)}
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${300 + i * 220} 1100 q -40 -100 0 -200 t 0 -200 t 0 -200`} stroke={STINK} strokeWidth={14} fill="none" opacity={0.5 * clamp(t / 20)} />)}
    <Label t={t - 6} x={960} y={140} text="RIGHT BACK INTO YOUR HOUSE" s={46} c={STINK} />
  </g>
);
export const T171: S = ({ t }) => <g><Fill c="#161420" /><CalPage t={t} year="1775" sub="LONDON" /></g>;   // @Then in seventeen
export const T172: S = ({ t }) => (   // @a Scottish watchmaker | a watchmaker's bench, open pocket watch, gears turning
  <g>
    <Fill c="#1E1812" />
    <circle cx={960} cy={480} r={460} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    {[[760, 480, 140, 1], [1060, 420, 100, -1.4], [980, 640, 80, 1.8], [1240, 560, 120, -1.1]].map(([x, y, r, sp], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * sp * 2})`}><circle r={r} fill="none" stroke={GOLD} strokeWidth={14} strokeDasharray="18 10" /><circle r={r * 0.7} fill="none" stroke={GOLD} strokeWidth={8} /><circle r={14} fill={GOLD} /></g>)}
    <Label t={t - 6} x={960} y={140} text="ALEXANDER CUMMING · WATCHMAKER" s={44} c={GOLD} />
  </g>
);
export const T173: S = ({ t }) => (   // @does somethin' genius | a lightbulb-bright flash above his head
  <g>
    <Fill c="#1A1620" />
    <circle cx={960} cy={300} r={lerp(0, 300, popIn(t - 6, 6))} fill="#FFF4C0" opacity={0.35} filter="url(#gsB24)" style={scr} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={960 + Math.cos(i * 0.52) * 160} y1={300 + Math.sin(i * 0.52) * 160} x2={960 + Math.cos(i * 0.52) * 240} y2={300 + Math.sin(i * 0.52) * 240} stroke={GOLD} strokeWidth={10} opacity={clamp((t - 6) / 4)} />)}
    <Sil x={960} feet={1040} s={1.4} kind="victorian" pose="point" face="happy" t={t} rim={GOLD} />
    <Label t={t - 8} x={1500} y={200} text="GENIUS" s={56} c={GOLD} />
  </g>
);
export const T174: S = ({ t }) => (   // @He bends the pipe | two hands bend a straight pipe into an S
  <g>
    <Fill c="#1A1E22" />
    {(() => { const k = easeOut(clamp(t / 20)); return <path d={`M 560 ${300} L 860 300 Q ${lerp(960, 1060, k)} ${lerp(300, 300, k)} ${lerp(1060, 1060, k)} ${lerp(300, 460, k)} Q ${lerp(1160, 1060, k)} ${lerp(300, 620, k)} ${lerp(1360, 900, k)} ${lerp(300, 620, k)} L ${lerp(1360, 900, k)} ${lerp(300, 900, k)}`} stroke="#9A9AA8" strokeWidth={70} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })()}
    <Head t={t - 4} text="HE BENDS THE PIPE." c={GOLD} y={150} s={76} />
  </g>
);
export const T175: S = ({ t }) => <g><Fill c="#14181E" /><SBend t={t} water={0} stink={0} /><Label t={t - 4} x={960} y={110} text="THE S-BEND" s={56} c={GOLD} /></g>;   // @That's it. An S-shaped
export const T176: S = ({ t }) => (   // @A little water stays | a jug pours water into the bend; it settles in the U
  <g>
    <Fill c="#121A20" />
    <SBend t={t} x={1100} y={560} s={0.8} water={clamp((t - 8) / 20)} stink={0} />
    <g transform="translate(720 160) rotate(60)"><path d="M -70 -90 Q -90 60 -50 100 L 50 100 Q 90 60 70 -90 Z" fill="#A86A3A" stroke={INK} strokeWidth={6} /></g>
    <path d={`M 820 220 Q 880 240 ${890} ${lerp(240, 420, clamp(t / 8))}`} stroke={WATER} strokeWidth={22} fill="none" opacity={t < 26 ? 0.9 : 0} />
    <Label t={t - 10} x={500} y={800} text="A LITTLE WATER STAYS" s={44} c={WATER} />
  </g>
);
export const T177: S = ({ t }) => (   // @and that water blocks | the stink climbs, hits the water plug and turns back, a shield icon
  <g>
    <Fill c="#141A1E" />
    <SBend t={t} x={760} y={560} s={0.8} water={1} stink={1} />
    <g transform={`translate(1460 520) scale(${popIn(t - 10, 6) * 1.6})`}><path d="M 0 -120 L 100 -80 Q 100 60 0 130 Q -100 60 -100 -80 Z" fill={WATER} stroke={INK} strokeWidth={8} /><path d="M -40 0 L -10 30 L 50 -40" stroke="#FFF" strokeWidth={16} fill="none" /></g>
    <Head t={t - 4} text="SIMPLE AS THAT" c={BONE} y={130} s={66} />
  </g>
);
