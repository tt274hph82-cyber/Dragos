import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Tree } from '../cimitire/shots';
import { Smoke, Stamp } from '../picasso-soba/shots';
import { T, Head, scr, P, GOLD, RED, BONE, BLUE, PURP, GREEN, Fill, Back, Hills, Skyline, Fog, Label, CalPage, PinMap, Bubble, XOut, popIn, clamp, lerp, easeOut, INK, Sil, WATER, MARBLE, BRICK, STINK, Num, WordCard, Step, PS, Latrine, Sponge, Pot, Castle, Ajax, SBend, Pump, Germ, VTunnel, GlassHall, ChainLoo, Toilet, Roll, Phone, Coin, Bush } from './kit';

// "Who invented the toilet?" 16:9, shots T178-T258: the S-bend today, Bramah, cholera and John Snow, the Great Stink,
// the sewers, the penny toilets of 1851, Thomas Crapper, toilet paper, smart and space toilets, the 3.5 billion,
// the doctors' vote, the recap and the sign-off.
type S = React.FC<ShotProps>;
const Thames: React.FC<{ t: number; id: string; c?: string; sky?: [string, string] }> = ({ t, id, c = '#4A5A3A', sky = ['#2A3048', '#B89A70'] }) => (
  <g>
    <Back id={id} t={t} top={sky[0]} mid={sky[1]} hz={560} lx={1500} ly={260} sun far={<Skyline base={560} c="#2A2830" kind="london" seed={id} />} />
    <rect x={-100} y={560} width={2200} height={600} fill={c} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${((i * 190 + t * 3) % 2300) - 200} ${600 + (i % 5) * 80} q 50 -12 100 0 t 100 0`} stroke="#8A9A6A" strokeWidth={4} fill="none" opacity={0.5} />)}
  </g>
);

// ---------------------------------------------------------------- the bend today
export const T178: S = ({ t }) => (   // @Look under any sink | a modern bathroom cabinet opened, the white trap under the basin
  <g>
    <Fill c="#D8DCE0" />
    <rect x={-100} y={-100} width={2200} height={420} fill="#E8ECF0" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i % 10) * 200} y={Math.floor(i / 10) * 140 - 100} width={196} height={136} fill="none" stroke="#C8CCD0" strokeWidth={3} />)}
    <rect x={480} y={320} width={960} height={80} rx={16} fill="#FFF" stroke={INK} strokeWidth={6} />
    <rect x={520} y={400} width={880} height={560} fill="#8A6A4A" stroke={INK} strokeWidth={8} />
    <rect x={560} y={430} width={800} height={500} fill="#2A2420" />
    <g transform={`rotate(${-lerp(0, 70, easeOut(clamp(t / 12)))} 1360 680)`}><rect x={960} y={430} width={400} height={500} fill="#9A7A5A" stroke={INK} strokeWidth={6} /></g>
    <g transform="translate(860 560) scale(0.55)"><SBend t={t} water={1} stink={0} /></g>
    <Label t={t - 8} x={960} y={1000} text="STILL THERE" s={44} c={GOLD} />
  </g>
);
export const T179: S = ({ t }) => <g><Fill c="#14181E" /><Num t={t - 2} to={250} dur={30} y={500} s={220} c={GOLD} sub="YEARS LATER" /></g>;   // @Two hundred and fifty
export const T180: S = ({ t }) => (   // @A few years after | a locksmith's workshop, keys and padlocks on the wall, a man filing a valve
  <g>
    <Fill c="#201A16" />
    <circle cx={960} cy={420} r={460} fill={P.lamp} opacity={0.18} filter="url(#gsB48)" style={scr} />
    {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${200 + (i % 7) * 260} ${160 + Math.floor(i / 7) * 160})`}><circle r={26} fill="none" stroke={GOLD} strokeWidth={8} /><rect x={20} y={-8} width={70} height={16} fill={GOLD} /></g>)}
    <rect x={300} y={720} width={1320} height={60} fill="#5A3A22" stroke={INK} strokeWidth={6} />
    <Sil x={960} feet={1000} s={1.3} kind="victorian" pose="dig" face="happy" t={t} rim={P.lamp} />
    <Label t={t - 6} x={960} y={420} text="A LOCKSMITH" s={50} c={GOLD} />
  </g>
);
export const T181: S = ({ t }) => (   // @and sells thousands | crates of toilets stacked onto carts, a sales tally
  <g>
    <Back id="t181" t={t} top="#2A3450" mid="#C8A880" hz={820} lx={300} ly={240} sun />
    <rect x={-100} y={820} width={2200} height={300} fill="#5A4A3A" />
    {Array.from({ length: Math.min(18, Math.floor(t / 2) + 1) }, (_, i) => <g key={i} transform={`translate(${200 + (i % 6) * 150} ${780 - Math.floor(i / 6) * 130})`}><rect x={-64} y={-120} width={128} height={120} fill="#8A6A44" stroke={INK} strokeWidth={5} /><line x1={-64} y1={-120} x2={64} y2={0} stroke={INK} strokeWidth={4} /></g>)}
    <Num t={t - 2} to={6000} dur={40} x={1450} y={460} s={150} c={GOLD} sub="SOLD" />
  </g>
);
export const T182: S = ({ t }) => (   // @Now the rich got | a Georgian lady in a gilded bathroom, a flush toilet behind her
  <g>
    <Fill c="#3A2A3A" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 260 - 40} y={-100} width={20} height={1000} fill={GOLD} opacity={0.4} />)}
    <rect x={-100} y={880} width={2200} height={300} fill="#5A4A3A" />
    <ChainLoo x={1300} base={900} s={0.9} t={t} gold />
    <Sil x={700} feet={960} s={1.4} kind="paris" pose="wave" face="happy" t={t} rim={GOLD} />
    <Label t={t - 4} x={960} y={140} text="THE RICH" s={56} c={GOLD} />
  </g>
);
export const T183: S = ({ t }) => <g><Fill c="#1A1418" /><Head t={t} text="BUT THERE'S A CATCH" c={RED} y={480} s={100} /></g>;   // @But there's a catch
export const T184: S = ({ t }) => (   // @All that water goes | a cut-away under a London street: pipes run into a brimming cesspit and on to the river
  <g>
    <Fill c="#14120E" />
    <rect x={-100} y={-100} width={2200} height={300} fill="#3A3448" /><Skyline base={200} c="#22202A" kind="london" seed="t184" s={0.6} />
    <rect x={-100} y={200} width={2200} height={1000} fill="#3A2C20" />
    {[300, 700, 1100].map((x, i) => <path key={i} d={`M ${x} 200 L ${x} ${400 + i * 40} L 1500 ${600 + i * 20}`} stroke="#6A6A70" strokeWidth={30} fill="none" />)}
    {[300, 700, 1100].map((x, i) => <circle key={i} cx={lerp(x, 1500, ((t * 0.02 + i * 0.3) % 1))} cy={lerp(420 + i * 40, 600 + i * 20, ((t * 0.02 + i * 0.3) % 1))} r={10} fill={STINK} />)}
    <rect x={1400} y={560} width={600} height={500} fill="#4A3A14" />
    <Label t={t - 6} x={960} y={900} text="…WHERE?" s={60} c={STINK} />
  </g>
);
export const T185: S = ({ t }) => (   // @And people drink | a woman fills a jug from the brown river, a boy sips
  <g>
    <Thames t={t} id="t185" c="#5A5A2E" />
    <path d="M -100 1100 L -100 700 Q 500 680 1300 740 L 1300 1100 Z" fill="#4A4030" />
    <Sil x={700} feet={720} s={1.1} kind="victorian" pose="carry" face="neutral" t={t} rim="#FFC890" />
    <Sil x={1100} feet={720} s={0.75} kind="peasant" pose="stand" face="happy" t={t} rim="#FFC890" flip />
    {Array.from({ length: 5 }, (_, i) => <Germ key={i} x={500 + i * 260} y={880 + (i % 2) * 80} t={t + i * 9} s={0.6} />)}
    <Head t={t - 4} text="AND PEOPLE DRINK FROM IT" c={STINK} y={150} s={64} />
  </g>
);
// ---------------------------------------------------------------- cholera and John Snow
export const T186: S = ({ t }) => (   // @In London, cholera | a giant germ looms over the rooftops like a moon
  <g>
    <Back id="t186" t={t} top="#0E1420" mid="#2A3A2A" hz={820} lx={960} ly={300} lc="#9AC040" far={<Skyline base={820} c="#101410" kind="london" seed="t186" />} />
    <Germ x={960} y={340} t={t} s={lerp(1.6, 3.2, clamp(t / 60))} />
    <Label t={t - 6} x={960} y={1000} text="CHOLERA" s={64} c={STINK} />
  </g>
);
export const T187: S = ({ t }) => (   // @kills tens of thousands | rows of small crosses filling a hillside, a count
  <g>
    <Back id="t187" t={t} top="#1A1E2E" mid="#5A5A68" hz={420} lx={300} ly={200} />
    <rect x={-100} y={420} width={2200} height={700} fill="#2A3024" />
    {Array.from({ length: Math.min(80, Math.floor(t * 1.4)) }, (_, i) => { const r = Math.floor(i / 16), c = i % 16, y = 480 + r * 90, sc = 0.5 + r * 0.15; return <g key={i} transform={`translate(${120 + c * 115 + (r % 2) * 50} ${y}) scale(${sc})`}><rect x={-6} y={-60} width={12} height={70} fill="#C8C0B0" /><rect x={-26} y={-44} width={52} height={10} fill="#C8C0B0" /></g>; })}
    <Num t={t - 4} to={10000} dur={40} y={240} s={130} c={BONE} post="+" sub="DEAD" />
  </g>
);
export const T188: S = ({ t }) => <g><Fill c="#16141C" /><CalPage t={t} year="1854" sub="SOHO, LONDON" /></g>;   // @In eighteen fifty-four
export const T189: S = ({ t }) => (   // @a doctor named John Snow | a doctor at his desk with a microscope and a candle
  <g>
    <Fill c="#1E1812" />
    <circle cx={960} cy={440} r={460} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={300} y={720} width={1320} height={60} fill="#5A3A22" stroke={INK} strokeWidth={6} />
    <Sil x={800} feet={1000} s={1.35} kind="victorian" pose="point" face="neutral" t={t} rim={P.lamp} />
    <g transform="translate(1260 720)"><rect x={-70} y={-20} width={140} height={20} fill="#3A3A40" /><path d="M -20 -20 L 10 -240 L 50 -240 L 30 -20 Z" fill="#3A3A40" stroke={INK} strokeWidth={5} /><circle cx={30} cy={-250} r={24} fill="#5A5A60" /></g>
    <Label t={t - 6} x={960} y={140} text="DR. JOHN SNOW" s={56} c={GOLD} />
  </g>
);
export const T190: S = ({ t }) => (   // @figures out the disease | his street map, deaths marked as black bars piling up around one spot
  <g>
    <Fill c="#E8DCC0" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-100} y1={100 + i * 120} x2={2100} y2={60 + i * 130} stroke="#B8A888" strokeWidth={30} />)}
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={150 + i * 230} y1={-100} x2={110 + i * 240} y2={1200} stroke="#B8A888" strokeWidth={30} />)}
    {Array.from({ length: 70 }, (_, i) => { const a = random(`sn${i}`) * Math.PI * 2, d = Math.pow(random(`sd${i}`), 1.6) * 520; return <rect key={i} x={960 + Math.cos(a) * d} y={480 + Math.sin(a) * d * 0.7} width={34} height={12} fill="#1A1410" opacity={clamp((t - i * 0.5) / 4)} />; })}
    <Label t={t - 4} x={960} y={110} text="DIRTY WATER" s={50} c={RED} />
  </g>
);
export const T191: S = ({ t }) => (   // @from one single pump | the pump on Broad Street, iris on it, handle removed
  <g>
    <Back id="t191" t={t} top="#202436" mid="#7A6A60" hz={860} lx={960} ly={300} />
    <rect x={-100} y={860} width={2200} height={300} fill="#3A3430" />
    <Pump x={960} base={900} s={1.3} handle={t < 24} glow={RED} />
    <circle cx={960} cy={560} r={lerp(700, 380, easeOut(clamp(t / 12)))} fill="none" stroke={RED} strokeWidth={10} />
    <Label t={t - 6} x={960} y={140} text="ONE SINGLE PUMP" s={56} c={RED} />
  </g>
);
export const T192: S = ({ t }) => (   // @And in the hot summer | a blazing sun, a thermometer climbing, heat shimmer
  <g>
    <Back id="t192" t={t} top="#E89A4A" mid="#F8D890" hz={900} lx={960} ly={300} sun rays />
    <g transform="translate(1500 560)"><rect x={-40} y={-360} width={80} height={460} rx={40} fill="#FFF" stroke={INK} strokeWidth={8} /><circle cy={130} r={80} fill={RED} stroke={INK} strokeWidth={8} /><rect x={-20} y={lerp(80, -320, easeOut(clamp(t / 30)))} width={40} height={lerp(0, 400, easeOut(clamp(t / 30)))} fill={RED} /></g>
    <CalPage t={t - 2} year="1858" sub="SUMMER" x={700} y={520} />
  </g>
);
export const T193: S = ({ t }) => (   // @the river Thames stinks | the brown Thames, thick green fumes rising off it
  <g>
    <Thames t={t} id="t193" sky={['#3A3A28', '#B8A860']} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${120 + i * 190} 900 q -40 -80 0 -160 t 0 -160 t 0 -160`} stroke={STINK} strokeWidth={18} fill="none" opacity={0.55} transform={`translate(0 ${-((t * 2 + i * 30) % 120)})`} />)}
    <Label t={t - 6} x={960} y={140} text="THE THAMES" s={56} />
  </g>
);
export const T194: S = ({ t }) => <g><Fill c="#1E2214" /><Head t={t} text="THE GREAT STINK" c={STINK} y={480} s={130} kicker="LONDON, 1858" /></g>;   // @they call it the Great
export const T195: S = ({ t }) => (   // @Parliament can't even | Parliament by the river, curtains soaked in lime flapping, MPs fleeing
  <g>
    <Thames t={t} id="t195" sky={['#2A2E2A', '#8A8A5A']} />
    <g transform="translate(960 560)"><rect x={-700} y={-260} width={1400} height={260} fill="#3A3428" stroke={INK} strokeWidth={6} />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={-660 + i * 96} y={-220} width={50} height={150} fill="#FFD890" opacity={0.6} />)}<rect x={480} y={-560} width={140} height={560} fill="#3A3428" stroke={INK} strokeWidth={6} /><circle cx={550} cy={-460} r={40} fill="#E8D8B0" /></g>
    {Array.from({ length: 4 }, (_, i) => <Sil key={i} x={lerp(500 + i * 140, -200 + i * 140, clamp((t - 6) / 40))} feet={900} s={0.9} kind="victorian" pose="nose" face="disgust" t={t + i * 9} rim="#C8C890" flip />)}
    <Label t={t - 4} x={960} y={150} text="PARLIAMENT CAN'T WORK" s={50} c={STINK} />
  </g>
);
export const T196: S = ({ t }) => (   // @So the city builds | navvies dig a vast trench in the street, bricks and cranes
  <g>
    <Back id="t196" t={t} top="#3A4458" mid="#C8A880" hz={500} lx={1500} ly={200} sun far={<Skyline base={500} c="#4A4048" kind="london" seed="t196" />} />
    <rect x={-100} y={500} width={2200} height={700} fill="#5A4A3A" />
    <path d="M 300 560 L 1620 560 L 1500 1100 L 420 1100 Z" fill="#2A1E16" />
    <path d="M 500 1100 L 500 820 A 460 260 0 0 1 1420 820 L 1420 1100" fill="none" stroke={BRICK} strokeWidth={50} />
    {Array.from({ length: 5 }, (_, i) => <Sil key={i} x={420 + i * 280} feet={560 + (i % 2) * 380} s={0.8} kind="digger" pose="dig" face="neutral" t={t + i * 11} rim="#FFC890" />)}
    <Label t={t - 4} x={960} y={140} text="BUILD THE SEWERS" s={56} c={GOLD} />
  </g>
);
export const T197: S = ({ t }) => (   // @a giant network | a map of London: sewer lines draw themselves along the river
  <g>
    <Fill c="#1A2030" />
    <path d="M -100 520 Q 400 420 800 560 Q 1200 700 1500 520 Q 1800 380 2100 460" stroke="#3A5A7A" strokeWidth={70} fill="none" />
    {[[-100, 360, 2100, 300], [-100, 700, 2100, 760], [-100, 200, 2100, 160]].map(([a, b, c, d], i) => <path key={i} d={`M ${a} ${b} Q 960 ${(b + d) / 2 + (i - 1) * 80} ${c} ${d}`} stroke={GOLD} strokeWidth={12} fill="none" strokeDasharray="2400" strokeDashoffset={2400 * (1 - clamp((t - i * 8) / 30))} />)}
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={100 + i * 130} y1={60} x2={100 + i * 130 + 40} y2={900} stroke={GOLD} strokeWidth={4} opacity={0.6 * clamp((t - 20 - i) / 10)} />)}
    <Label t={t - 4} x={960} y={110} text="A NETWORK OF SEWERS" s={50} c={GOLD} />
  </g>
);
export const T198: S = ({ t }) => <g><VTunnel t={t} water={1} men /><Num t={t - 4} to={1000} dur={30} x={1460} y={260} s={120} c={GOLD} post="+" sub="MILES OF TUNNELS" /></g>;   // @more than a thousand miles | inside the brick tunnel
export const T199: S = ({ t }) => <g><Fill c="#14161E" /><ChainLoo x={960} base={960} s={1.05} t={t} pull={clamp((t - 6) / 6)} /><Label t={t - 10} x={1450} y={300} text="NOW IT MAKES SENSE" s={44} c={GOLD} /></g>;   // @And that's when flush | the chain is pulled
// ---------------------------------------------------------------- the penny toilets
export const T200: S = ({ t }) => (   // @Oh, and seven years | VHS rewind: 1858 rolls back to 1851
  <g>
    <Fill c="#12101A" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-100} y={((i * 160 + t * 30) % 1200) - 60} width={2200} height={8} fill="#FFF" opacity={0.08} />)}
    <T x={960} y={600} s={260} c={BONE}>{String(Math.round(lerp(1858, 1851, clamp(t / 20))))}</T>
    <T x={300} y={160} s={60} c={GOLD}>◀◀ REWIND</T>
  </g>
);
export const T201: S = ({ t }) => <g><GlassHall t={t} id="t201" /><Label t={t - 4} x={960} y={110} text="THE GREAT EXHIBITION · 1851" s={48} c={GOLD} /></g>;   // @at the Great Exhibition | the glass palace
export const T202: S = ({ t }) => (   // @a plumber put public | inside under the glass vault: a row of mahogany cubicles
  <g>
    <Fill c="#C8D8E0" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-100 + i * 200} 0 Q 960 -300 ${2020 - i * 200} 0`} stroke="#E8F2F8" strokeWidth={4} fill="none" />)}
    {Array.from({ length: 20 }, (_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={500} stroke="#E8F2F8" strokeWidth={3} />)}
    <rect x={-100} y={500} width={2200} height={600} fill="#A88A6A" />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${260 + i * 280} 520)`}><rect x={-120} y={0} width={240} height={360} fill="#6A3A22" stroke={INK} strokeWidth={6} /><rect x={-90} y={40} width={180} height={280} fill="#4A2A18" /><circle cx={70} cy={180} r={10} fill={GOLD} /><rect x={-60} y={-40} width={120} height={36} fill={BONE} stroke={INK} strokeWidth={4} /></g>)}
    <Label t={t - 4} x={960} y={140} text="PUBLIC FLUSH TOILETS" s={52} />
  </g>
);
export const T203: S = ({ t }) => (   // @One penny per visit | a big copper penny flips onto a counter
  <g>
    <Fill c="#1E1610" />
    <circle cx={960} cy={480} r={420} fill="#D8884A" opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={-100} y={720} width={2200} height={400} fill="#4A2E1C" />
    <Coin x={960} y={lerp(-100, 600, easeOut(clamp(t / 12)))} s={2.2} spin={2} text="1d" />
    <Label t={t - 10} x={960} y={140} text="ONE PENNY" s={60} c={GOLD} />
  </g>
);
export const T204: S = ({ t }) => (   // @Hundreds of thousands | a queue of Victorians snakes to a little door marked 1d, the tally racing
  <g>
    <Fill c="#B8C8D0" />
    <rect x={-100} y={720} width={2200} height={400} fill="#9A8A70" />
    <g transform="translate(1660 720)"><rect x={-130} y={-420} width={260} height={420} fill="#6A3A22" stroke={INK} strokeWidth={8} /><rect x={-90} y={-360} width={180} height={360} fill="#2A1410" /><rect x={-100} y={-500} width={200} height={70} fill={BONE} stroke={INK} strokeWidth={5} /><T x={0} y={-448} s={44} c={INK}>WC · 1d</T></g>
    {Array.from({ length: 24 }, (_, i) => { const k = i / 23, x = 1500 - k * 1500, y = 760 + Math.sin(k * 7) * 60 + k * 120; return <Sil key={i} x={x} feet={y} s={0.55 + k * 0.25} kind="victorian" pose="stand" face="neutral" t={t + i * 5} rim="#FFE2A8" shadow={false} />; })}
    <Num t={t - 2} to={827000} dur={40} y={260} s={110} c={GOLD} sub="VISITS" />
  </g>
);
export const T205: S = ({ t }) => <WordCard t={t} a="1 PENNY" b="SPEND A PENNY" bg="#1E1A16" />;   // @That's where the British | the phrase
export const T206: S = ({ t }) => <PS t={t} pose="thumbs" id="p206" v={2} x={880} line="PAY TO PEE" />;   // @Pay to pee
export const T207: S = ({ t }) => (   // @Go to any train station | a modern station turnstile at a WC sign, a coin slot blinking
  <g>
    <Fill c="#20242C" />
    <rect x={-100} y={760} width={2200} height={400} fill="#3A3E48" />
    <g transform="translate(960 220)"><rect x={-160} y={-70} width={320} height={140} rx={14} fill={BLUE} stroke={INK} strokeWidth={6} /><T x={0} y={30} s={80} c="#FFF">WC</T></g>
    {[700, 1220].map((x) => <g key={x}><rect x={x - 50} y={480} width={100} height={300} fill="#8A8E98" stroke={INK} strokeWidth={6} /><rect x={x - 30} y={540} width={60} height={30} fill={t % 20 < 10 ? GOLD : '#4A4A4A'} /></g>)}
    <path d={`M 760 600 L ${lerp(1160, 900, Math.abs(Math.sin(t * 0.08)))} 600`} stroke="#B8BCC8" strokeWidth={16} />
    <Label t={t - 4} x={960} y={950} text="€1 · TODAY" s={50} c={GOLD} />
  </g>
);
// ---------------------------------------------------------------- Thomas Crapper
export const T208: S = ({ t }) => <g><Fill c="#1A1620" /><Head t={t} text="THOMAS CRAPPER" c={GOLD} y={480} s={124} kicker="THE NAME EVERYBODY KNOWS" /></g>;   // @And now, the name
export const T209: S = ({ t }) => (   // @a plumber from London | a Victorian plumber with a wrench in a gaslit street
  <g>
    <Back id="t209" t={t} top="#1A1E30" mid="#5A5060" hz={860} lx={500} ly={240} moon far={<Skyline base={860} c="#14141C" kind="london" seed="t209" />} />
    <rect x={-100} y={860} width={2200} height={300} fill="#2A2830" />
    <Sil x={960} feet={960} s={1.45} kind="victorian" pose="carry" face="happy" t={t} rim={P.lamp} />
    <Label t={t - 4} x={960} y={150} text="A PLUMBER" s={56} />
  </g>
);
export const T210: S = ({ t }) => (   // @Did he invent the toilet | the question with a big red NO stamped over
  <g>
    <Fill c="#1A1418" />
    <T x={960} y={420} s={80} c={BONE}>DID HE INVENT IT?</T>
    <Stamp t={t - 8} x={960} y={640} text="NO." size={180} />
  </g>
);
export const T211: S = ({ t }) => (   // @But he had a big shop | the shopfront at dusk, toilets displayed in the big windows
  <g>
    <Fill c="#1E1A24" />
    <rect x={160} y={160} width={1600} height={760} fill="#2A4A3A" stroke={INK} strokeWidth={10} />
    <rect x={200} y={180} width={1520} height={120} fill="#14281E" /><T x={960} y={268} s={70} c={GOLD}>T. CRAPPER & CO.</T>
    {[0, 1, 2].map((i) => <g key={i}><rect x={260 + i * 500} y={360} width={420} height={500} fill="#FFE2A8" opacity={0.85} stroke={INK} strokeWidth={8} /><Toilet x={470 + i * 500} base={820} s={0.6} t={t} /></g>)}
    <Label t={t - 6} x={960} y={1000} text="SANITARY ENGINEER" s={40} />
  </g>
);
export const T212: S = ({ t }) => (   // @he made 'em better | an improved float valve rises in its cistern, a gold sparkle
  <g>
    <Fill c="#16181E" />
    <rect x={560} y={200} width={800} height={600} fill="#3A4A3A" stroke={INK} strokeWidth={10} />
    <rect x={590} y={lerp(700, 380, easeOut(clamp(t / 20)))} width={740} height={lerp(70, 390, easeOut(clamp(t / 20)))} fill={WATER} opacity={0.8} />
    <line x1={1240} y1={260} x2={900} y2={lerp(680, 360, easeOut(clamp(t / 20)))} stroke="#B8862A" strokeWidth={14} />
    <circle cx={900} cy={lerp(680, 360, easeOut(clamp(t / 20)))} r={70} fill="#C8A060" stroke={INK} strokeWidth={6} />
    <Label t={t - 8} x={960} y={110} text="BETTER VALVES" s={52} c={GOLD} />
  </g>
);
export const T213: S = ({ t }) => (   // @he got patents | three patent documents with red wax seals fan out
  <g>
    <Fill c="#241C16" />
    {[-1, 0, 1].map((k, i) => <g key={i} transform={`translate(${960 + k * 420 * easeOut(clamp((t - i * 4) / 10))} 520) rotate(${k * 10})`}><rect x={-240} y={-320} width={480} height={640} fill="#E8DCC0" stroke={INK} strokeWidth={6} /><T x={0} y={-220} s={56} c="#3A1A10">PATENT</T>{Array.from({ length: 6 }, (_, j) => <rect key={j} x={-180} y={-150 + j * 60} width={360 - (j % 2) * 80} height={14} fill="#AAA" />)}<circle cx={120} cy={240} r={50} fill={RED} stroke={INK} strokeWidth={5} /></g>)}
  </g>
);
export const T214: S = ({ t }) => (   // @and he put toilets in royal | a royal crest above a polished throne-room loo
  <g>
    <Fill c="#2A1830" />
    <rect x={600} y={-100} width={720} height={1300} fill="#4A2A4A" />
    <g transform="translate(960 220)"><path d="M -120 60 L -100 -40 L -50 20 L 0 -70 L 50 20 L 100 -40 L 120 60 Z" fill={GOLD} stroke={INK} strokeWidth={6} /></g>
    <ChainLoo x={960} base={960} s={0.85} t={t} gold />
    <Label t={t - 6} x={960} y={1000} text="ROYAL PALACES" s={44} c={GOLD} />
  </g>
);
export const T215: S = ({ t }) => (   // @And everybody thinks | a crowd points at his name, a dotted line to the word CRAP
  <g>
    <Fill c="#1E1C24" />
    <T x={600} y={420} s={110} c={BONE}>CRAPPER</T>
    <path d={`M 960 400 L ${960 + 240 * clamp((t - 4) / 10)} 400`} stroke={GOLD} strokeWidth={16} strokeDasharray="20 14" />
    <T x={1480} y={420} s={110} c={STINK} k={popIn(t - 12, 6)}>CRAP</T>
    {Array.from({ length: 6 }, (_, i) => <Sil key={i} x={300 + i * 260} feet={1000} s={0.7} kind="modern" pose={i % 2 ? 'point' : 'stand'} face="happy" t={t + i * 7} rim={BONE} shadow={false} />)}
  </g>
);
export const T216: S = ({ t }) => <g><Fill c="#200E12" /><T x={960} y={600} s={300} c={RED} k={popIn(t, 6)}>WRONG!</T></g>;   // @Wrong | one huge word
export const T217: S = ({ t }) => (   // @The word was around | an old dictionary with the entry crappe, a date older than him
  <g>
    <Fill c="#2A2018" />
    <path d="M 240 900 L 960 840 L 1680 900 L 1680 220 L 960 160 L 240 220 Z" fill="#E8D8B0" stroke={INK} strokeWidth={8} />
    <line x1={960} y1={160} x2={960} y2={840} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={1020} y={300 + i * 60} width={560 - (i % 3) * 80} height={12} fill="#AAA" />)}
    <T x={600} y={420} s={80} c="#3A1A10" k={popIn(t - 4, 5)}>crappe</T>
    <T x={600} y={520} s={40} c="#5A3A2A">(n.) chaff, rubbish</T>
    <Stamp t={t - 12} x={600} y={700} text="BEFORE HE WAS BORN" size={44} c={GOLD} />
  </g>
);
export const T218: S = ({ t }) => (   // @The man just had | his shop sign gleams, a golden halo around the name
  <g>
    <Fill c="#141820" />
    <circle cx={960} cy={480} r={lerp(200, 560, clamp(t / 20))} fill={GOLD} opacity={0.18} filter="url(#gsB48)" style={scr} />
    <g transform="translate(960 480) rotate(-2)"><rect x={-560} y={-110} width={1120} height={220} rx={16} fill="#14281E" stroke={GOLD} strokeWidth={10} /><T x={0} y={30} s={100} c={GOLD}>T. CRAPPER</T></g>
    <Label t={t - 8} x={960} y={160} text="THE PERFECT NAME" s={56} c={GOLD} />
  </g>
);
export const T219: S = ({ t }) => (   // @Like a dentist named | a dentist's door plate, a tooth icon
  <g>
    <Fill c="#D8E4E8" />
    <rect x={560} y={160} width={800} height={800} fill="#E8EEF0" stroke={INK} strokeWidth={8} />
    <g transform="translate(960 420)"><rect x={-300} y={-110} width={600} height={220} rx={14} fill={GOLD} stroke={INK} strokeWidth={8} /><T x={0} y={30} s={84} c={INK}>DR. TOOTH</T></g>
    <g transform={`translate(960 740) scale(${popIn(t - 6, 6)})`}><path d="M -80 -80 Q -100 40 -60 120 Q -40 140 -20 60 Q 0 20 20 60 Q 40 140 60 120 Q 100 40 80 -80 Q 0 -120 -80 -80 Z" fill="#FFF" stroke={INK} strokeWidth={6} /></g>
  </g>
);
// ---------------------------------------------------------------- toilet paper
export const T220: S = ({ t }) => (   // @And toilet paper | a toilet roll spins in, unrolling across the frame
  <g>
    <Fill c="#2A3040" />
    <Roll x={lerp(-200, 700, easeOut(clamp(t / 12)))} y={360} s={1.3} un={clamp((t - 8) / 20)} rot={-90} />
    <Head t={t - 4} text="AND TOILET PAPER?" c={BONE} y={820} s={80} />
  </g>
);
export const T221: S = ({ t }) => (   // @In China, more than | a scholar's desk: brush, ink stone, a stack of paper sheets
  <g>
    <Fill c="#2A1E1E" />
    <circle cx={960} cy={460} r={440} fill="#FFC870" opacity={0.15} filter="url(#gsB48)" style={scr} />
    <rect x={200} y={700} width={1520} height={80} fill="#3A1E14" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={620 + i * 3} y={640 - i * 10} width={480} height={10} fill="#F2E8D0" stroke={INK} strokeWidth={2} />)}
    <rect x={1240} y={640} width={180} height={60} fill="#1A1A1A" /><line x1={1380} y1={640} x2={1500} y2={400} stroke="#6A4A2A" strokeWidth={14} />
    <Label t={t - 4} x={960} y={150} text="CHINA · 1,000+ YEARS AGO" s={50} c={GOLD} />
  </g>
);
export const T222: S = ({ t }) => (   // @For the emperor's court | a huge sheet unfurled beside a courtier's arm for scale
  <g>
    <Fill c="#3A1A1A" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={i * 420} y={-100} width={60} height={1300} fill="#6A1A1A" />)}
    <rect x={820} y={lerp(800, 200, easeOut(clamp(t / 14)))} width={540} height={lerp(0, 720, easeOut(clamp(t / 14)))} fill="#F8E8B0" stroke={GOLD} strokeWidth={8} />
    <Sil x={600} feet={960} s={1.4} kind="monk" pose="point" face="shock" t={t} rim={GOLD} />
    <Label t={t - 8} x={1090} y={110} text="BIGGER THAN YOUR ARM" s={44} c={GOLD} />
  </g>
);
const Use: React.FC<{ t: number; label: string; bg: string; children: React.ReactNode }> = ({ t, label, bg, children }) => (
  <g><Fill c={bg} /><g transform={`translate(960 500) scale(${popIn(t, 6)})`}>{children}</g><Label t={t - 2} x={960} y={140} text={label} s={64} /></g>
);
export const T223: S = ({ t }) => <Use t={t} label="LEAVES" bg="#1E2A1E">{Array.from({ length: 5 }, (_, i) => <g key={i} transform={`rotate(${-40 + i * 20}) translate(0 -60)`}><path d="M 0 0 Q 80 -160 0 -320 Q -80 -160 0 0 Z" fill={['#4A8A3A', '#5A9A4A', '#3A7A2A'][i % 3]} stroke={INK} strokeWidth={5} /><line x1={0} y1={0} x2={0} y2={-300} stroke="#2A4A1A" strokeWidth={4} /></g>)}</Use>;   // @In Europe and America? Leaves
export const T224: S = ({ t }) => <Use t={t} label="MOSS" bg="#16201A"><g>{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(random(`ms${i}`) - 0.5) * 500} cy={(random(`mt${i}`) - 0.5) * 260} r={30 + random(`mr${i}`) * 30} fill={['#5A8A3A', '#6A9A4A', '#4A7A2A'][i % 3]} stroke={INK} strokeWidth={3} />)}</g></Use>;   // @Moss
export const T225: S = ({ t }) => <Use t={t} label="OLD NEWSPAPERS" bg="#22201E"><g transform="rotate(-8)"><rect x={-320} y={-220} width={640} height={440} fill="#E8E0CC" stroke={INK} strokeWidth={6} /><T x={0} y={-140} s={60} c={INK}>THE DAILY NEWS</T>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={i % 2 ? 20 : -290} y={-90 + Math.floor(i / 2) * 60} width={270} height={12} fill="#888" />)}</g></Use>;   // @Old newspapers
export const T226: S = ({ t }) => <Use t={t} label="CORN COBS" bg="#2A2014"><g>{[-1, 1].map((k) => <g key={k} transform={`translate(${k * 140} 0) rotate(${k * 18})`}><ellipse rx={70} ry={240} fill="#C8A040" stroke={INK} strokeWidth={6} />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={((i % 3) - 1) * 36} cy={-200 + Math.floor(i / 3) * 56} r={12} fill="#8A6A2A" />)}</g>)}</g></Use>;   // @Corn cobs
export const T227: S = ({ t }) => (   // @A shell. Don't ask | a scallop shell; a little DON'T ASK tag
  <Use t={t} label="A SHELL" bg="#1E2430"><g><path d="M 0 140 L -240 -60 Q -120 -240 0 -240 Q 120 -240 240 -60 Z" fill="#E8C8A8" stroke={INK} strokeWidth={6} />{Array.from({ length: 7 }, (_, i) => <line key={i} x1={0} y1={140} x2={-200 + i * 66} y2={-150 - Math.sin((i / 6) * Math.PI) * 80} stroke="#B8987A" strokeWidth={6} />)}<rect x={-60} y={140} width={120} height={40} fill="#D8B898" stroke={INK} strokeWidth={5} /><g transform={`translate(300 120) rotate(8) scale(${popIn(t - 10, 5)})`}><rect x={-140} y={-40} width={280} height={80} fill={RED} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#FFF">DON'T ASK</text></g></g></Use>
);
export const T228: S = ({ t }) => (   // @The first toilet paper sold | an 1857 pack of flat sheets with a printed label
  <g>
    <Fill c="#1E1A20" />
    <CalPage t={t - 10} year="1857" sub="AMERICA" x={1450} y={480} />
    <g transform={`translate(640 520) rotate(-4) scale(${popIn(t, 6)})`}><rect x={-300} y={-260} width={600} height={520} fill="#E8D8B0" stroke={INK} strokeWidth={8} /><T x={0} y={-160} s={44} c="#3A1A10">MEDICATED</T><T x={0} y={-90} s={60} c="#3A1A10">PAPER</T><rect x={-200} y={-40} width={400} height={240} fill="#F8F2E4" stroke="#8A7A60" strokeWidth={4} />{Array.from({ length: 4 }, (_, i) => <line key={i} x1={-200} y1={0 + i * 50} x2={200} y2={0 + i * 50} stroke="#C8B898" strokeWidth={3} />)}</g>
  </g>
);
export const T229: S = ({ t }) => (   // @And the roll came | rolls stack up into a pyramid
  <g>
    <Fill c="#202A34" />
    {Array.from({ length: 10 }, (_, i) => { const r = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, c = i < 4 ? i : i < 7 ? i - 4 : i < 9 ? i - 7 : 0; return <g key={i} opacity={clamp((t - i * 2) / 3)}><Roll x={960 - (3 - r) * 110 + c * 220} y={lerp(-200, 840 - r * 190, easeOut(clamp((t - i * 2) / 8)))} s={0.9} /></g>; })}
    <Label t={t - 4} x={960} y={110} text="THE ROLL" s={56} c={GOLD} />
  </g>
);
export const T230: S = ({ t }) => <PS t={t} pose="spyglass" id="p230" v={3} x={900} line="THE FIRST ADS SAID…" c={BONE} />;   // @Some of the first toilet
export const T231: S = ({ t }) => (   // @no splinters | a vintage poster: a roll and NO SPLINTERS! in big letters
  <g>
    <Fill c="#3A2A20" />
    <g transform={`translate(960 520) rotate(2) scale(${popIn(t, 6)})`}><rect x={-420} y={-440} width={840} height={880} fill="#F0D8A0" stroke={INK} strokeWidth={10} /><rect x={-380} y={-400} width={760} height={800} fill="none" stroke={RED} strokeWidth={8} /><Roll x={0} y={-130} s={1.3} /><T x={0} y={170} s={110} c={RED}>NO</T><T x={0} y={300} s={100} c={RED}>SPLINTERS!</T></g>
  </g>
);
export const T232: S = ({ t }) => <PS t={t} pose="yell" id="p232" v={0} line="THAT WAS THE SELLIN' POINT" c={GOLD} />;   // @That was the sellin'
// ---------------------------------------------------------------- today
export const T233: S = ({ t }) => (   // @Today you got toilets | a sleek smart toilet in a dark tiled room, panel glowing, steam from the seat
  <g>
    <Fill c="#14181E" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i % 10) * 200} y={Math.floor(i / 10) * 300} width={196} height={296} fill="#1A2028" stroke="#20262E" strokeWidth={4} />)}
    <rect x={-100} y={900} width={2200} height={300} fill="#0E1216" />
    <Toilet x={960} base={920} s={1.1} t={t} smart />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${860 + i * 60} 460 q -20 -40 0 -80 t 0 -80`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.3} transform={`translate(0 ${-((t * 2 + i * 20) % 60)})`} />)}
    <Label t={t - 4} x={1500} y={240} text="HEATED SEAT" s={40} c="#5AC8FA" />
  </g>
);
export const T234: S = ({ t }) => (   // @play music and open | the lid lifts by itself as a figure walks in, music notes
  <g>
    <Fill c="#1A2028" />
    <Toilet x={1200} base={920} s={1} t={t} smart lid={easeOut(clamp((t - 6) / 10))} />
    <Sil x={lerp(200, 560, clamp(t / 20))} feet={960} s={1.2} kind="modern" pose="walk" face="shock" t={t} rim="#5AC8FA" />
    {Array.from({ length: 5 }, (_, i) => <T key={i} x={1100 + i * 80} y={400 - ((t * 3 + i * 30) % 200)} s={60} c="#5AC8FA">♪</T>)}
    <Label t={t - 4} x={960} y={130} text="IT OPENS FOR YOU" s={52} />
  </g>
);
export const T235: S = ({ t }) => (   // @And in space | the space station over the blue Earth
  <g>
    <Fill c="#05060E" />
    {Array.from({ length: 80 }, (_, i) => <circle key={i} cx={random(`st${i}`) * 1920} cy={random(`su${i}`) * 1080} r={1 + random(`sv${i}`) * 2} fill="#FFF" opacity={0.7} />)}
    <circle cx={960} cy={1700} r={1000} fill="#2A6AB8" /><circle cx={960} cy={1700} r={1000} fill="none" stroke="#8AC8FF" strokeWidth={20} opacity={0.5} />
    <g transform={`translate(${lerp(700, 1200, clamp(t / 80))} 360) rotate(-8)`}><rect x={-60} y={-40} width={120} height={80} fill="#C8C8D0" stroke={INK} strokeWidth={4} />{[-1, 1].map((k) => <rect key={k} x={k < 0 ? -380 : 80} y={-70} width={300} height={140} fill="#2A4A8A" stroke="#C8C8D0" strokeWidth={6} />)}</g>
    <Label t={t - 4} x={960} y={110} text="IN SPACE" s={56} />
  </g>
);
export const T236: S = ({ t }) => <g><Fill c="#0A0E1A" /><Num t={t - 2} to={23000000} dur={36} y={500} s={150} c={GOLD} pre="$" sub="ONE TOILET" /></g>;   // @cost about twenty-three
export const T237: S = ({ t }) => (   // @Most expensive throne | a golden toilet on a red carpet, a crown on top
  <g>
    <Fill c="#1E1018" />
    <path d="M 760 1100 L 900 600 L 1020 600 L 1160 1100 Z" fill={RED} />
    <Toilet x={960} base={920} s={1.05} t={t} gold />
    <g transform="translate(960 320)"><path d="M -100 40 L -80 -40 L -40 10 L 0 -60 L 40 10 L 80 -40 L 100 40 Z" fill={GOLD} stroke={INK} strokeWidth={6} /></g>
    <Label t={t - 6} x={960} y={130} text="MOST EXPENSIVE THRONE" s={50} c={GOLD} />
  </g>
);
export const T238: S = ({ t }) => <g><Fill c="#14141A" /><Head t={t} text="THE THING NOBODY TELLS YOU" c={BONE} y={480} s={88} /></g>;   // @But here's the thing
export const T239: S = ({ t }) => (   // @Even today, around | a globe of dots: half of them light up red
  <g>
    <Fill c="#0E1220" />
    <circle cx={960} cy={500} r={380} fill="#1A2A44" stroke="#3A5A8A" strokeWidth={6} />
    {Array.from({ length: 160 }, (_, i) => { const a = random(`gd${i}`) * Math.PI * 2, d = Math.sqrt(random(`ge${i}`)) * 350; return <circle key={i} cx={960 + Math.cos(a) * d} cy={500 + Math.sin(a) * d} r={9} fill={i % 9 < 4 && t > 10 + (i % 20) ? RED : '#8AA8C8'} />; })}
    <Num t={t - 4} to={3.5} dec={1} dur={30} x={1600} y={420} s={130} c={RED} sub="BILLION" />
  </g>
);
export const T240: S = ({ t }) => (   // @still don't have a safe | a child walks past an open ditch toward a shack
  <g>
    <Back id="t240" t={t} top="#3A4A68" mid="#D8B080" hz={760} lx={1500} ly={260} sun />
    <rect x={-100} y={760} width={2200} height={400} fill="#7A6040" />
    <path d="M -100 880 Q 600 860 1100 900 Q 1600 930 2100 900 L 2100 960 Q 1500 990 1000 960 Q 500 930 -100 940 Z" fill="#4A4A22" />
    <g transform="translate(1500 780)"><rect x={-120} y={-200} width={240} height={200} fill="#6A5A48" stroke={INK} strokeWidth={6} /><path d="M -150 -200 L 150 -230 L 140 -180 L -140 -160 Z" fill="#8A8A90" /></g>
    <Sil x={lerp(400, 800, clamp(t / 60))} feet={840} s={0.85} kind="peasant" pose="walk" face="sad" t={t} rim="#FFE2A8" />
    <Label t={t - 4} x={800} y={150} text="NO SAFE TOILET" s={56} c={RED} />
  </g>
);
export const T241: S = ({ t }) => (   // @And doctors once voted | a ballot box, doctors dropping votes in
  <g>
    <Fill c="#1E2430" />
    <rect x={760} y={560} width={400} height={340} fill="#5A6A8A" stroke={INK} strokeWidth={8} /><rect x={880} y={540} width={160} height={24} fill={INK} />
    {Array.from({ length: 6 }, (_, i) => { const k = ((t + i * 8) % 40) / 40; return <rect key={i} x={920 + (i % 2) * 20} y={lerp(160, 540, k)} width={80} height={110} fill="#FFF" stroke={INK} strokeWidth={4} opacity={1 - k * 0.3} />; })}
    {[360, 1560].map((x, i) => <Sil key={i} x={x} feet={960} s={1.2} kind="modern" pose="point" face="happy" t={t + i * 9} rim="#FFE2A8" flip={i === 1} />)}
    <Label t={t - 4} x={960} y={110} text="DOCTORS VOTED" s={52} />
  </g>
);
export const T242: S = ({ t }) => (   // @clean water and sewers | the podium: sewers on top, gold medal
  <g>
    <Fill c="#16141E" />
    {[[960, 520, 'SEWERS + CLEAN WATER', GOLD, 1], [520, 680, 'ANTIBIOTICS', '#B8B8C8', 2], [1400, 760, 'VACCINES', '#C88A4A', 3]].map(([x, y, n, c, r], i) => <g key={i}><rect x={(x as number) - 220} y={y as number} width={440} height={1100 - (y as number)} fill="#2A2632" stroke={c as string} strokeWidth={8} /><T x={x as number} y={(y as number) + 110} s={90} c={c as string}>{String(r)}</T><g transform={`translate(${x} ${(y as number) - 70}) scale(${popIn(t - (3 - i) * 6, 5)})`}><T x={0} y={0} s={i === 0 ? 46 : 40} c={BONE}>{n as string}</T></g></g>)}
    <Label t={t - 4} x={960} y={110} text="BIGGEST BREAKTHROUGH" s={50} c={GOLD} />
  </g>
);
export const T243: S = ({ t }) => (   // @Bigger than antibiotics | a pill bottle shrinks next to a toilet that grows
  <g>
    <Fill c="#1A1E26" />
    <g transform={`translate(560 820) scale(${lerp(1.4, 0.7, clamp(t / 20))})`}><rect x={-100} y={-300} width={200} height={300} rx={20} fill="#D88A3A" stroke={INK} strokeWidth={6} /><rect x={-110} y={-360} width={220} height={70} rx={10} fill="#FFF" stroke={INK} strokeWidth={6} /></g>
    <Toilet x={1300} base={900} s={lerp(0.6, 1.1, clamp(t / 20))} t={t} />
    <T x={960} y={160} s={70} c={BONE}>{'BIGGER THAN ANTIBIOTICS'}</T>
  </g>
);
export const T244: S = ({ t }) => (   // @Bigger than vaccines | a syringe bows down to a sewer grate
  <g>
    <Fill c="#141A20" />
    <g transform={`translate(600 560) rotate(${lerp(0, 50, easeOut(clamp(t / 16)))})`}><rect x={-40} y={-300} width={80} height={400} rx={10} fill="#C8E0F0" stroke={INK} strokeWidth={6} /><rect x={-60} y={-320} width={120} height={30} fill="#8AA0B0" /><line x1={0} y1={100} x2={0} y2={200} stroke="#8A8A90" strokeWidth={6} /></g>
    <g transform="translate(1300 620)"><rect x={-220} y={-140} width={440} height={280} rx={14} fill="#3A3E44" stroke={INK} strokeWidth={8} />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-190 + i * 56} y={-110} width={30} height={220} fill="#14161A" />)}</g>
    <T x={960} y={160} s={70} c={BONE}>BIGGER THAN VACCINES</T>
  </g>
);
export const T245: S = ({ t }) => (   // @The toilet saved more lives | a heartbeat line ends in a toilet silhouette, hearts rising
  <g>
    <Fill c="#14101A" />
    <path d={`M -100 540 L 500 540 L 560 420 L 620 660 L 680 540 L ${lerp(680, 1200, clamp(t / 20))} 540`} stroke={RED} strokeWidth={12} fill="none" />
    {t > 18 ? <Toilet x={1400} base={760} s={0.7} t={t} gold /> : null}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d="M 0 10 C -30 -20 -20 -40 0 -26 C 20 -40 30 -20 0 10 Z" fill={RED} transform={`translate(${1200 + (i % 4) * 80} ${700 - ((t * 3 + i * 40) % 500)}) scale(1.6)`} opacity={0.7} />)}
    <Head t={t - 4} text="MORE LIVES SAVED" c={GOLD} y={160} s={76} />
  </g>
);
export const T246: S = ({ t }) => <g><Fill c="#100E12" /><Stamp t={t} x={960} y={500} text="THAT'S REAL." size={150} c={GOLD} rot={-6} /></g>;   // @That's real
export const T247: S = ({ t }) => <PS t={t} pose="point" id="p247" v={1} x={1020} line="REAL QUICK, LET'S RECAP" />;   // @So, real quick
// ---------------------------------------------------------------- the recap
const Recap: React.FC<{ t: number; bg: string; d?: number; a: [number, string, React.ReactNode]; b: [number, string, React.ReactNode] }> = ({ t, bg, d = 40, a, b }) => (
  <g><Fill c={bg} /><Step t={t} n={a[0]} text={a[1]} x={620}>{a[2]}</Step><Step t={t - d} n={b[0]} text={b[1]} x={1300}>{b[2]}</Step></g>
);
const mini = (s: number, y: number, el: React.ReactNode) => <g transform={`translate(0 ${y}) scale(${s})`}>{el}</g>;
export const T248: S = ({ t }) => <Recap t={t} d={38} bg="#1E2A22" a={[1, 'THE BUSH', mini(0.55, 40, <Bush x={0} base={0} s={1} t={t} />)]} b={[2, 'THE DRAIN', mini(0.32, -20, <g><rect x={-300} y={-160} width={600} height={200} fill="#6A6258" /><rect x={-300} y={40} width={600} height={60} fill={WATER} /></g>)]} />;   // @First the bush
export const T249: S = ({ t }) => <Recap t={t} d={78} bg="#2A2220" a={[3, '20 NEIGHBORS', mini(0.32, -40, <g><rect x={-500} y={-30} width={1000} height={60} fill={MARBLE} />{[-300, 0, 300].map((x) => <circle key={x} cx={x} cy={-130} r={70} fill="#1A1418" stroke={P.lamp} strokeWidth={8} />)}</g>)]} b={[4, 'POT OUT THE WINDOW', mini(0.8, 0, <Pot x={0} y={0} s={1} rot={60} full />)]} />;   // @Then the bench
export const T250: S = ({ t }) => <Recap t={t} d={50} bg="#20222E" a={[5, 'CASTLE HOLE', mini(0.3, -60, <g><rect x={-300} y={-300} width={600} height={500} fill="#5A5460" /><rect x={200} y={-80} width={160} height={100} fill="#3A3440" /><path d="M 280 20 L 280 240" stroke="#4A4A22" strokeWidth={30} /><rect x={-400} y={200} width={800} height={100} fill="#3A5A3A" /></g>)]} b={[6, "THE POET'S FLUSH", mini(0.36, 40, <Ajax x={0} base={0} s={1} t={t} />)]} />;   // @Then the castle hole
export const T251: S = ({ t }) => <Recap t={t} d={30} bg="#161E26" a={[7, "WATCHMAKER'S BEND", mini(0.3, -90, <SBend t={t} x={0} y={0} />)]} b={[8, 'THE SEWERS', mini(0.3, -90, <g><ellipse rx={420} ry={300} fill="none" stroke={BRICK} strokeWidth={60} /><rect x={-400} y={120} width={800} height={120} fill="#2A3A34" /></g>)]} />;   // @the watchmaker's bend
export const T252: S = ({ t }) => (   // @And only then, your throne | one big final card, the modern toilet glowing gold
  <g><Fill c="#1A1420" /><circle cx={960} cy={500} r={500} fill={GOLD} opacity={0.15} filter="url(#gsB48)" style={scr} /><Step t={t} n={9} text="YOUR THRONE" x={960} c={GOLD}>{mini(0.42, 50, <Toilet x={0} base={0} s={1} t={t} />)}</Step></g>
);
export const T253: S = ({ t }) => (   // @So next time you're sittin' | top-down: a phone in two hands, thumb scrolling, tiled floor
  <g>
    <Fill c="#C8CCD0" />
    {Array.from({ length: 60 }, (_, i) => <rect key={i} x={(i % 10) * 200} y={Math.floor(i / 10) * 200 - 100} width={196} height={196} fill="#D8DCE0" />)}
    <Phone x={960} y={500} s={1.3} t={t} />
    {[-1, 1].map((k) => <path key={k} d={`M ${960 + k * 220} 1100 Q ${960 + k * 240} 700 ${960 + k * 170} 560`} stroke="#C88A64" strokeWidth={90} fill="none" strokeLinecap="round" />)}
  </g>
);
export const T254: S = ({ t }) => (   // @say thanks to a poet | three portraits light up in turn: poet, watchmaker, Crapper
  <g>
    <Fill c="#1A1620" />
    {[['A POET', 'victorian'], ['A WATCHMAKER', 'victorian'], ['CRAPPER', 'victorian']].map(([n, k], i) => <g key={i} opacity={t > i * 10 ? 1 : 0.25}><rect x={260 + i * 520} y={240} width={360} height={460} fill="#2A2432" stroke={GOLD} strokeWidth={t > i * 10 ? 12 : 4} /><Sil x={440 + i * 520} feet={700} s={0.9} kind={k as 'victorian'} pose="stand" face="happy" t={t + i * 9} rim={GOLD} shadow={false} /><Label t={t - i * 10} x={440 + i * 520} y={790} text={n} s={40} c={GOLD} /></g>)}
    <Head t={t - 2} text="SAY THANKS" c={BONE} y={150} s={70} />
  </g>
);
export const T255: S = ({ t }) => <PS t={t} pose="three_q" id="p255" v={2} x={760} line="THAT'S FOR REAL" />;   // @That's for real.
export const T256: S = ({ t }) => <PS t={t} pose="front" id="p256" v={0} x={1220} line="FOLLOW FOR MORE" kicker="CRAZY STORIES FROM HISTORY" />;   // @Follow for more
export const T257: S = ({ t }) => <PS t={t} pose="smug" id="p257" v={3} line="PEACE!" c={GOLD} />;   // @Peace
