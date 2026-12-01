import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { Man, BigX, Car, Crowd, Ex } from '../exploding-whale/shots';
import { Bill, Stack, MoneyRain, Ghiseu, Pyramid, Phone, Receipt } from '../caritas/shots';
import { Stamp, Smoke, Siren } from '../picasso-soba/shots';
import { LW, PAL, Fill, WSky, WCity, WGround, WLamp, T, Head, Chapter, NV, Map, CLUJ, Dot, Paper, Cal, Count, WRain, Leaves, scr } from './kit';

// "Caritas" 16:9 documentary, shots L86-L180 (chapters 4-8). Every shot is its own place, angle or object.
type S = React.FC<ShotProps>;
const N = PAL.night, R = PAL.red, C = PAL.cold, SP = PAL.sepia, NE = PAL.neon;
const LEU = '#7AC86A', GOLD = '#FFD23F', RED = '#E0283A', CHALK = '#F4F4EA', BOARD = '#1E3A2A';

// ---------------------------------------------------------------- 4. the warnings
export const L86: S = ({ t }) => <Chapter t={t} n={4} title="AVERTISMENTELE" p={R} />;
export const L87: S = ({ t }) => (   // "au tras semnalul de alarmă": an old alarm bell ringing on a red wall
  <g>
    <Fill c="#3A0E14" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 960 480 L ${960 + Math.cos(i * 0.52) * 1400} ${480 + Math.sin(i * 0.52) * 1400}`} stroke="#FF5A4A" strokeWidth={30} opacity={0.08} />)}
    <g transform={`translate(960 480) rotate(${Math.sin(t * 2) * 12})`}><path d="M -200 120 Q -210 -200 0 -220 Q 210 -200 200 120 Z" fill={GOLD} stroke={INK} strokeWidth={10} /><rect x={-230} y={110} width={460} height={40} rx={20} fill="#C8962E" stroke={INK} strokeWidth={8} /><circle cy={180} r={40} fill="#8A6A2A" stroke={INK} strokeWidth={8} /></g>
    {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M ${960 + s * (300 + i * 60)} ${380 - i * 20} q ${s * 30} 100 0 200`} stroke="#FFF" strokeWidth={10} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 1.5 + i)} />))}
  </g>
);
export const L88: S = ({ t }) => (   // "Economiști, jurnaliști, bancheri": three experts at a TV desk with charts
  <g>
    <Fill c="#14203A" /><rect x={-400} y={-400} width={2720} height={1000} fill="#1E3054" />
    {[0, 1, 2].map((i) => <rect key={i} x={260 + i * 500} y={160} width={400} height={260} rx={10} fill="#0A1426" stroke="#5A8AC8" strokeWidth={6} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${290 + i * 500} 380 L ${390 + i * 500} 300 L ${490 + i * 500} 340 L ${620 + i * 500} 200`} stroke={RED} strokeWidth={8} fill="none" />)}
    <rect x={160} y={760} width={1600} height={80} fill="#2A3A5A" stroke={INK} strokeWidth={6} />
    {['ECONOMIST', 'JURNALIST', 'BANCHER'].map((n, i) => <g key={i}><Man x={460 + i * 500} feet={900} s={0.9} mood="cold" t={t + i * 7} g="point" hat={(['none', 'cap', 'bowler'] as const)[i]} e="angry" /><rect x={340 + i * 500} y={770} width={240} height={50} fill="#F2EEE4" /><text x={460 + i * 500} y={808} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill={INK}>{n}</text></g>)}
  </g>
);
export const L89: S = ({ t }) => (   // "Chiar și președintele de atunci a spus": an old TV set with a podium and microphones (silhouette)
  <g>
    <Fill c="#2A2420" /><rect x={-400} y={760} width={2720} height={500} fill="#5A3A24" />
    <g transform="translate(960 470)"><rect x={-480} y={-340} width={960} height={680} rx={60} fill="#3A3030" stroke={INK} strokeWidth={10} /><rect x={-420} y={-290} width={720} height={560} rx={40} fill="#BFD0D8" /><g transform="translate(-60 0)"><rect x={-360} y={-290} width={720} height={560} rx={40} fill="#3A4A6A" /><rect x={-120} y={60} width={240} height={200} fill="#5A4A3A" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-80} r={70} fill="#140E20" /><path d="M -110 60 Q 0 -40 110 60 Z" fill="#140E20" />{[-60, 0, 60].map((x) => <rect key={x} x={x - 6} y={10} width={12} height={60} fill="#2A2A2A" />)}<rect x={-360} y={-290} width={720} height={560} rx={40} fill="#FFF" opacity={0.06 + 0.04 * Math.sin(t * 2)} /></g>{[0, 1].map((i) => <circle key={i} cx={390} cy={-200 + i * 110} r={30} fill="#8A7A70" stroke={INK} strokeWidth={5} />)}</g>
    <T x={960} y={180} s={56} c="#FFF">TOAMNA LUI 1993</T>
  </g>
);
export const L90: S = ({ t }) => (   // "matematică de clasa a patra": a school chalkboard: x8 în 3 luni = IMPOSIBIL
  <g>
    <Fill c="#5A3A24" /><rect x={160} y={110} width={1600} height={760} rx={16} fill={BOARD} stroke="#8A6A40" strokeWidth={24} />
    {['1.000 → 8.000', 'ÎN 3 LUNI', '= IMPOSIBIL'].map((l, i) => <text key={i} x={960} y={330 + i * 170} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill={i === 2 ? '#FF8A7A' : CHALK} opacity={clamp((t - i * 10) / 5)}>{l}</text>)}
    <T x={330} y={210} s={40} c={CHALK}>CLASA A IV-A</T>
  </g>
);
export const L91: S = ({ t }) => (   // "Dar cine îi asculta?": people walking past with their hands over their ears
  <g>
    <WSky id="l91" p={R} /><WCity p={R} base={780} seed="l91" lit={0.2} /><WGround p={R} y={820} />
    {Array.from({ length: 5 }, (_, i) => <Man key={i} x={((i * 420 + t * 6) % 2200) - 140} feet={920} s={1.05} mood="danger" t={t + i * 5} g="nose" hat={(['cap', 'none', 'bowler'] as const)[i % 3]} e="smug" />)}
    <T x={960} y={230} s={70} c="#FFF">NU ASCULTA NIMENI</T>
  </g>
);
export const L92: S = ({ t }) => (   // "Vecinul de la etajul trei": the neighbour washing a shiny new car, soap bubbles
  <g>
    <WSky id="l92" p={PAL.warm} sun={[1600, 240]} />
    <rect x={-400} y={820} width={2720} height={500} fill="#5A5048" />
    <Car x={1100} y={920} s={2} c="#2F8FA0" />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={900 + Math.sin(t * 0.2 + i) * 300} cy={760 - ((t * 3 + i * 40) % 300)} r={10 + i % 3 * 6} fill="#FFF" opacity={0.6} stroke="#BFE0F0" strokeWidth={2} />)}
    <Man x={520} feet={960} s={1.25} mood="warm" t={t} g="vote" hat="cap" e="happy" />
  </g>
);
export const L178: S = ({ t }) => (   // "mașină nouă din banii de la Caritas": the car's keys dangling with a CARITAS keyring
  <g>
    <Fill c="#2A2230" /><circle cx={960} cy={420} r={320} fill={GOLD} opacity={0.15} filter="url(#gsB48)" style={scr} />
    <g transform={`translate(960 160) rotate(${Math.sin(t * 0.15) * 12})`}><circle r={30} fill="none" stroke="#C8C8D0" strokeWidth={10} /><path d="M 0 30 L 0 160" stroke="#C8C8D0" strokeWidth={12} /><rect x={-24} y={160} width={48} height={200} rx={10} fill="#C8C8D0" stroke={INK} strokeWidth={5} /><rect x={-160} y={60} width={140} height={90} rx={14} fill={RED} stroke={INK} strokeWidth={5} /><text x={-90} y={118} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={24} fill="#FFF">CARITAS</text></g>
    <T x={960} y={820} s={70} c="#FFF" k={popIn(t - 6, 6)}>MAȘINĂ NOUĂ</T>
  </g>
);
export const L93: S = ({ t }) => (   // "Iar dacă cineva spunea că e țeapă": a lone man raises a sign E ȚEAPĂ in the crowd
  <g>
    <WSky id="l93" p={N} stars t={t} /><WGround p={N} y={820} />
    <Crowd mood="night" t={t} n={10} x0={-40} x1={1960} feet={940} s={0.95} seed={21} e="angry" />
    <g transform="translate(960 300) rotate(-4)"><rect x={-10} y={0} width={20} height={460} fill="#6A4428" /><rect x={-230} y={-110} width={460} height={150} fill="#F2EEE4" stroke={INK} strokeWidth={6} /><text y={-10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={76} fill={RED}>E ȚEAPĂ!</text></g>
  </g>
);
export const L94: S = ({ t }) => (   // "ăștia nu vor să se îmbogățească poporul": the crowd shouts back, speech bubbles
  <g>
    <Fill c="#2A1430" />
    <Crowd mood="danger" t={t} n={7} x0={160} x1={1760} feet={1100} s={1.4} seed={22} g="point" e="angry" />
    {['NU VOR SĂ NE ÎMBOGĂȚIM!', 'LASĂ-NE!'].map((l, i) => <g key={i} transform={`translate(${560 + i * 800} ${200 + i * 60}) scale(${popIn(t - i * 10, 6)})`}><rect x={-l.length * 17} y={-60} width={l.length * 34} height={110} rx={30} fill="#FFF" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={48} fill={INK}>{l}</text></g>)}
  </g>
);
export const L95: S = ({ t }) => <NV t={t} pose="angry" id="nv95" tint="#8A2A3A" x={760} line="CEA MAI PERICULOASĂ PROPOZIȚIE" c="#FF7A5A" />;   // "Asta e cea mai periculoasă propoziție"
export const L96: S = ({ t }) => (   // "Lasă, că la vecinu' a mers": the phrase written across a block wall like graffiti
  <g>
    <Fill c="#3A4050" /><rect x={-400} y={100} width={2720} height={800} fill="#6A7080" />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-400} y={100 + i * 80} width={2720} height={4} fill="#000" opacity={0.15} />)}
    <text x={960} y={420} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill={GOLD} stroke={INK} strokeWidth={10} paintOrder="stroke" transform="rotate(-4 960 420)" opacity={clamp(t / 10)}>„LASĂ, CĂ LA</text>
    <text x={960} y={560} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill={GOLD} stroke={INK} strokeWidth={10} paintOrder="stroke" transform="rotate(-4 960 560)" opacity={clamp((t - 8) / 10)}>VECINU' A MERS!”</text>
  </g>
);

// ---------------------------------------------------------------- 5. the pyramid, on the board
export const L97: S = ({ t }) => <Chapter t={t} n={5} title="PIRAMIDA" p={{ ...C, ground: '#0E1E16', rim: '#9AF0B0' }} />;
export const L98: S = ({ t }) => <NV t={t} pose="notes" id="nv98" tint="#2A6A4A" x={1300} extra={<g><rect x={180} y={160} width={760} height={560} rx={12} fill={BOARD} stroke="#8A6A40" strokeWidth={18} /><text x={560} y={460} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={CHALK}>PIRAMIDA</text></g>} />;   // "Hai să-ți explic pe tablă"
const Board: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g><Fill c="#4A3020" /><rect x={100} y={70} width={1720} height={800} rx={16} fill={BOARD} stroke="#8A6A40" strokeWidth={24} />{children}</g>
);
const CDot: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = CHALK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-40} r={14} fill="none" stroke={c} strokeWidth={5} /><path d="M -16 -20 L 16 -20 L 18 14 L -18 14 Z" fill="none" stroke={c} strokeWidth={5} /></g>
);
export const L99: S = ({ t }) => (   // "Primul om dă o mie": one chalk figure and +1.000
  <Board><CDot x={960} y={520} s={2.4} c={GOLD} /><text x={960} y={720} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={CHALK}>1 OM: 1.000 LEI</text></Board>
);
export const L100: S = ({ t }) => (   // "Ca să primească opt mii": eight figures appear under him, chalk arrows up
  <Board><CDot x={960} y={260} s={1.8} c={GOLD} />{Array.from({ length: 8 }, (_, i) => i < t / 3 ? <g key={i}><CDot x={360 + i * 170} y={640} s={1.4} /><path d={`M ${360 + i * 170} 560 L 960 330`} stroke={CHALK} strokeWidth={3} opacity={0.5} /></g> : null)}<text x={960} y={800} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={CHALK}>8 OAMENI NOI</text></Board>
);
export const L101: S = ({ t }) => (   // "Dar și cei opt vor câte opt mii": the eight each holding a chalk x8 bubble
  <Board>{Array.from({ length: 8 }, (_, i) => <g key={i}><CDot x={260 + i * 200} y={560} s={1.4} /><g transform={`translate(${260 + i * 200} 300) scale(${popIn(t - i * 2, 5)})`}><circle r={60} fill="none" stroke={GOLD} strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill={GOLD}>x8</text></g></g>)}</Board>
);
export const L102: S = ({ t }) => (   // "șaizeci și patru de oameni": an 8x8 grid of chalk figures
  <Board>{Array.from({ length: 64 }, (_, i) => i < t * 3 ? <CDot key={i} x={540 + (i % 8) * 110} y={170 + Math.floor(i / 8) * 85} s={0.7} /> : null)}<text x={260} y={480} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={120} fill={GOLD}>64</text></Board>
);
export const L103: S = ({ t }) => (   // "cinci sute doisprezece": the board fills with tiny dots
  <Board>{Array.from({ length: 512 }, (_, i) => i < t * 20 ? <circle key={i} cx={160 + (i % 32) * 50} cy={130 + Math.floor(i / 32) * 44} r={8} fill={CHALK} /> : null)}<T x={960} y={480} s={200} c={GOLD}>512</T></Board>
);
export const L104: S = ({ t }) => (   // "Apoi patru mii": the dots shrink to dust, a counter
  <Board>{Array.from({ length: 900 }, (_, i) => <circle key={i} cx={130 + random(`d104${i}`) * 1660} cy={100 + random(`e104${i}`) * 740} r={3} fill={CHALK} opacity={0.8} />)}<Count t={t} from={512} to={4096} dur={20} y={520} s={200} c={GOLD} /></Board>
);
export const L105: S = ({ t }) => (   // "Apoi treizeci și două de mii": the chalk dust overflows the board onto the wall
  <g><Board>{Array.from({ length: 300 }, (_, i) => <circle key={i} cx={130 + random(`d105${i}`) * 1660} cy={100 + random(`e105${i}`) * 740} r={3} fill={CHALK} />)}</Board>{Array.from({ length: 200 }, (_, i) => <circle key={i} cx={random(`o105${i}`) * 1920} cy={random(`p105${i}`) * 1080} r={3} fill={CHALK} opacity={clamp(t / 30)} />)}<Count t={t} from={4096} to={32768} dur={24} y={540} s={200} c={GOLD} /></g>
);
export const L106: S = ({ t }) => (   // "ai nevoie de mai mulți oameni decât are toată România": the map overflowing with dots
  <g><Fill c="#0E1E16" /><Map k={1} fill="#163A26" stroke="#9AF0B0">{Array.from({ length: 260 }, (_, i) => <circle key={i} cx={300 + random(`m106${i}`) * 1200 + (i > 180 ? (random(`n106${i}`) - 0.5) * 600 * clamp(t / 40) : 0)} cy={170 + random(`q106${i}`) * 640} r={6} fill={GOLD} opacity={0.85} />)}</Map><T x={960} y={1010} s={56} c="#FFF">NU MAI SUNT OAMENI</T></g>
);
export const L107: S = ({ t }) => (   // "Banii nu erau făcuți din nimic": a money printer, switched OFF, cold
  <g>
    <Fill c="#1A2028" /><rect x={-400} y={780} width={2720} height={500} fill="#2A2E36" />
    <rect x={560} y={300} width={800} height={480} rx={20} fill="#4A5060" stroke={INK} strokeWidth={10} /><rect x={640} y={380} width={300} height={140} fill="#0A1426" /><text x={790} y={470} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={RED}>OFF</text><rect x={1100} y={560} width={200} height={20} fill="#1A1A1E" />
    <BigX t={t - 6} x={960} y={540} s={0.7} />
    <T x={960} y={240} s={60} c="#FFF">NICIO TIPOGRAFIE DE BANI</T>
  </g>
);
export const L108: S = ({ t }) => (   // "Erau banii celor noi care plăteau promisiunile făcute celor vechi": a conveyor carrying coins from new people up to old
  <g>
    <Fill c="#16141E" />
    <path d="M 200 860 L 1700 260" stroke="#4A4A5A" strokeWidth={60} strokeLinecap="round" />
    {Array.from({ length: 10 }, (_, i) => { const q = ((t * 0.02 + i / 10) % 1); return <circle key={i} cx={lerp(240, 1660, q)} cy={lerp(840, 280, q)} r={20} fill={GOLD} stroke={INK} strokeWidth={4} />; })}
    <Crowd mood="night" t={t} n={4} x0={80} x1={480} feet={1040} s={0.9} seed={31} e="happy" /><Man x={1720} feet={280} s={0.9} mood="warm" t={t} g="vote" hat="bowler" e="happy" />
    <T x={360} y={700} s={48} c={LEU}>CEI NOI</T><T x={1500} y={230} s={48} c={GOLD}>CEI VECHI</T>
  </g>
);
export const L109: S = ({ t }) => (   // "schemă piramidală": a stone pyramid at dusk, built of tiny people
  <g><WSky id="l109" p={PAL.warm} sun={[1600, 300]} /><rect x={-400} y={880} width={2720} height={400} fill="#C8A060" /><g transform="translate(420 -230) scale(1.2)"><Pyramid t={t} rows={7} y={900} flow={0} /></g><T x={1560} y={230} s={60} c="#FFF">SCHEMĂ PIRAMIDALĂ</T></g>
);
export const L110: S = ({ t }) => (   // "schemă Ponzi, după un escroc italian din America": a sepia 1920s photo of a hat-and-cane con man
  <g>
    <Fill c="#2A1E14" />
    <g transform={`translate(960 500) rotate(-3) scale(${popIn(t, 7)})`}><rect x={-330} y={-400} width={660} height={760} fill="#F2E6C8" stroke={INK} strokeWidth={8} /><rect x={-290} y={-360} width={580} height={600} fill="#8A6A4A" /><Man x={0} feet={200} s={1.05} mood="brown" t={t} g="vote" hat="bowler" e="smug" /><text y={320} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={INK}>BOSTON, 1920</text></g>
    <T x={1550} y={300} s={66} c={GOLD}>„PONZI”</T>
  </g>
);
export const L111: S = ({ t }) => (   // "Merge perfect cât timp vin oameni noi": a queue walking into the pyramid's base, all lights green
  <g><Fill c="#101A14" /><g transform="translate(0 -60)"><Pyramid t={t} rows={6} y={900} /></g>{Array.from({ length: 6 }, (_, i) => <Dot key={i} x={((i * 160 + t * 6) % 900) - 60} y={980} s={1.6} c="#140E20" rim={LEU} />)}<circle cx={1700} cy={200} r={50} fill={LEU} style={{ filter: `drop-shadow(0 0 20px ${LEU})` }} /></g>
);
export const L112: S = ({ t }) => (   // "Și se prăbușește": the pyramid collapses, dust
  <g><Fill c="#2A0E14" /><g transform="translate(0 -60)"><Pyramid t={t} rows={7} y={960} crumble={easeOut(clamp(t / 24))} flow={0} /></g>{Array.from({ length: 6 }, (_, i) => <Smoke key={i} x={500 + i * 180} y={900} t={t + i * 20} s={1.6} c="#8A6A6A" />)}</g>
);
export const L113: S = ({ t }) => (   // "în ziua în care nu mai vine nimeni": an empty queue barrier at an empty window, wind
  <g>
    <WSky id="l113" p={C} /><WGround p={C} y={820} />
    {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={200 + i * 200} y={700} width={14} height={140} fill="#C8C8D0" /><path d={`M ${207 + i * 200} 720 L ${407 + i * 200} 720`} stroke={RED} strokeWidth={8} /></g>)}
    <Ghiseu t={t} x={1700} y={560} s={0.6} glow={false} />
    <Paper x={760} y={900} w={140} h={80} lines={0} rot={t * 2} />
    <T x={960} y={240} s={70} c="#FFF">NU MAI VINE NIMENI</T>
  </g>
);
export const L179: S = ({ t }) => <NV t={t} pose="grumpy" id="nv179" tint="#3A3A6A" x={1300} line="NU „DACĂ”. „CÂND”." c="#9FE3FF" />;   // "Iar ziua aia vine mereu"

// ---------------------------------------------------------------- 6. the collapse
export const L114: S = ({ t }) => <Chapter t={t} n={6} title="PRĂBUȘIREA" p={C} />;
export const L115: S = ({ t }) => (   // "Din toamna lui 1993": autumn leaves blowing past a fading CARITAS sign
  <g><WSky id="l115" p={{ ...C, sky: ['#3A2A1A', '#A86A3A'] }} /><Ghiseu t={t} x={960} y={600} s={0.9} glow={Math.floor(t / 5) % 3 !== 0} /><Leaves t={t} n={34} /></g>
);
export const L116: S = ({ t }) => (   // "plățile încep să se împotmolească": two big gears jamming, sparks
  <g>
    <Fill c="#1A2030" />
    {[[760, 520, 1], [1120, 520, -1]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(d as number) * Math.min(t, 20) * 4 + (t > 20 ? Math.sin(t * 3) * 2 : 0)})`}><circle r={180} fill="#5A6070" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-24} y={-220} width={48} height={60} fill="#5A6070" stroke={INK} strokeWidth={6} transform={`rotate(${k * 30})`} />)}<circle r={50} fill="#2A2E36" /></g>)}
    {t > 20 ? Array.from({ length: 8 }, (_, i) => <circle key={i} cx={940 + Math.cos(i) * (t - 20) * 6} cy={520 - Math.abs(Math.sin(i)) * (t - 20) * 8} r={5} fill="#FFC23A" />) : null}
    <T x={960} y={230} s={66} c="#FFF">PLĂȚILE SE ÎMPOTMOLESC</T>
  </g>
);
export const L117: S = ({ t }) => (   // "Listele se mișcă tot mai greu": a departures-style board with frozen numbers
  <g>
    <Fill c="#0E1218" /><rect x={260} y={160} width={1400} height={680} rx={12} fill="#14181E" stroke="#3A4050" strokeWidth={10} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><text x={340} y={280 + i * 100} fontFamily={FONT.title} fontWeight={800} fontSize={52} fill="#FFD27A">LISTA {1200 + i * 37}</text><text x={1580} y={280 + i * 100} textAnchor="end" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill={i < 2 ? LEU : RED}>{i < 2 ? 'PLĂTIT' : 'ÎN AȘTEPTARE'}</text></g>)}
  </g>
);
export const L118: S = ({ t }) => (   // "Oamenii așteaptă o săptămână, două, o lună": a waiting room, the wall clock racing
  <g>
    <Fill c="#2A3038" /><rect x={-400} y={780} width={2720} height={400} fill="#3A3E46" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={260 + i * 240} y={700} width={200} height={30} fill="#6A4A3A" stroke={INK} strokeWidth={4} />)}
    <Crowd mood="cold" t={t} n={6} x0={360} x1={1560} feet={860} s={0.75} seed={41} e="sad" />
    <g transform="translate(1600 280)"><circle r={110} fill="#F4EEE2" stroke={INK} strokeWidth={8} /><rect x={-5} y={-90} width={10} height={95} fill={INK} transform={`rotate(${t * 40})`} /><rect x={-7} y={-60} width={14} height={65} fill={INK} transform={`rotate(${t * 4})`} /></g>
  </g>
);
export const L119: S = ({ t }) => (   // "Și tot speră. Poate e doar o întârziere": a candle burning on a windowsill at night
  <g>
    <Fill c="#0E0A18" /><rect x={560} y={160} width={800} height={600} fill="#1A2040" stroke="#4A3A5A" strokeWidth={20} /><path d="M 960 160 L 960 760 M 560 460 L 1360 460" stroke="#4A3A5A" strokeWidth={14} />
    <rect x={460} y={760} width={1000} height={40} fill="#5A4A3A" />
    <g transform="translate(960 760)"><circle cy={-180} r={260} fill="#FFB060" opacity={0.25 + 0.05 * Math.sin(t)} filter="url(#gsB48)" style={scr} /><rect x={-26} y={-150} width={52} height={150} fill="#F4ECD8" stroke={INK} strokeWidth={4} /><path d={`M 0 ${-230 + Math.sin(t * 0.8) * 6} Q 22 -180 0 -158 Q -22 -180 0 ${-230 + Math.sin(t * 0.8) * 6}`} fill="#FFD35A" /></g>
    <T x={960} y={180} s={56} c="#FFE2B0">POATE E DOAR O ÎNTÂRZIERE...</T>
  </g>
);
export const L120: S = ({ t }) => (   // "Pe 19 mai 1994": the calendar page
  <g><Fill c="#14202E" /><Cal t={t} day="19" month="MAI" year="1994" c="#2A55B8" /></g>
);
export const L121: S = ({ t }) => (   // "vine anunțul: jocul se oprește": a loudspeaker on a lamp post over the empty square
  <g>
    <WSky id="l121" p={C} /><WCity p={C} base={800} seed="l121" lit={0.1} /><WGround p={C} y={840} />
    <rect x={1300} y={220} width={16} height={640} fill="#2A2A30" />
    <g transform="translate(1308 260)"><path d="M 0 0 L -220 -80 L -220 80 Z" fill="#C8C8D0" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M ${-260 - i * 50} -60 q -40 60 0 120`} stroke="#FFF" strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(t + i)} />)}</g>
    <g transform={`translate(560 380) scale(${popIn(t - 6, 6)})`}><rect x={-330} y={-80} width={660} height={140} rx={20} fill="#FFF" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={RED}>JOCUL SE OPREȘTE</text></g>
  </g>
);
export const L122: S = ({ t }) => (   // "Ghișeele se închid": a row of windows with shutters slamming down one after another
  <g>
    <Fill c="#1A1A24" />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${300 + i * 440} 500)`}><rect x={-180} y={-260} width={360} height={420} fill="#4A3A5A" stroke={INK} strokeWidth={6} /><rect x={-140} y={-170} width={280} height={230} fill="#FFE2A0" /><rect x={-140} y={-170} width={280} height={230 * easeOut(clamp((t - i * 6) / 8))} fill="#7A7A86" stroke={INK} strokeWidth={4} /></g>)}
  </g>
);
export const L123: S = ({ t }) => (   // "Pe uși apar lacăte": a padlock and chain snap onto a door, close up
  <g>
    <Fill c="#2A2E3A" /><rect x={400} y={60} width={1120} height={1000} fill="#5A5A6A" stroke={INK} strokeWidth={10} />
    <path d="M 400 460 L 1520 560 M 400 560 L 1520 460" stroke="#9A9AA8" strokeWidth={30} />
    <g transform={`translate(960 ${lerp(200, 520, easeOut(clamp(t / 8)))})`}><path d="M -80 -40 L -80 -120 Q 0 -220 80 -120 L 80 -40" stroke="#C8C8D0" strokeWidth={26} fill="none" /><rect x={-130} y={-50} width={260} height={220} rx={24} fill="#D8A840" stroke={INK} strokeWidth={8} /><circle cy={50} r={22} fill={INK} /></g>
  </g>
);
export const L124: S = ({ t }) => (   // "Iar în fața lor rămân oameni cu chitanța în mână": from behind the bars, people holding receipts up
  <g>
    <Fill c="#141A26" />
    <Crowd mood="cold" t={t} n={8} x0={100} x1={1820} feet={1100} s={1.3} seed={42} g="shock" e="sad" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={140 + i * 225} y={300 + (i % 2) * 30} width={70} height={100} fill="#F2EEE4" stroke={INK} strokeWidth={3} transform={`rotate(${(i - 4) * 5} ${175 + i * 225} 350)`} />)}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170} y={-100} width={22} height={1300} fill="#3A3E48" stroke={INK} strokeWidth={3} />)}
  </g>
);
export const L125: S = ({ t }) => (   // "Patronul jocului a spus atunci": a silhouette at a press table with microphones, flashes
  <g>
    <Fill c="#1A1424" /><rect x={460} y={620} width={1000} height={80} fill="#3A2A20" stroke={INK} strokeWidth={6} />
    <Man x={960} feet={900} s={1.3} mood="night" t={t} g="stand" hat="none" e="neutral" />
    {[-200, -60, 80, 220].map((x) => <rect key={x} x={960 + x - 8} y={520} width={16} height={110} fill="#2A2A2A" />)}
    {t % 14 < 2 ? <rect x={-400} y={-400} width={2720} height={1880} fill="#FFF" opacity={0.35} /> : null}
    <T x={960} y={220} s={60} c="#FFF">„ÎNCERCĂM SĂ DĂM BANII ÎNAPOI”</T>
  </g>
);
export const L126: S = ({ t }) => (   // "măcar unora dintre depunători": a few small envelopes handed out, many empty hands
  <g>
    <Fill c="#242030" />
    {Array.from({ length: 10 }, (_, i) => <g key={i}><path d={`M ${180 + i * 170} 1080 L ${200 + i * 170} 640`} stroke="#E8B898" strokeWidth={50} strokeLinecap="round" />{i % 4 === 1 ? <rect x={150 + i * 170} y={560} width={110} height={70} fill="#E8D8B0" stroke={INK} strokeWidth={4} /> : null}</g>)}
    <T x={960} y={220} s={64} c="#FFF">DOAR UNORA</T>
  </g>
);
export const L127: S = ({ t }) => (   // "mulți chiar au crezut că jocul o să repornească": a man with his nose against the locked glass door
  <g>
    <Fill c="#14141E" /><rect x={560} y={80} width={800} height={900} fill="#1A2030" stroke="#4A4A5A" strokeWidth={14} /><rect x={600} y={120} width={720} height={820} fill="#3A4A6A" opacity={0.5} /><path d="M 640 200 L 900 140 M 700 300 L 1000 220" stroke="#FFF" strokeWidth={6} opacity={0.2} />
    <Man x={960} feet={1200} s={1.6} mood="cold" t={t} g="stand" hat="cap" e="sad" />
    <Paper x={1500} y={300} w={260} h={120} lines={0} title="ÎNCHIS" tc={RED} />
  </g>
);
export const L128: S = ({ t }) => (   // "Au mai stat săptămâni întregi": a time-lapse of the same doorstep, sun and moon racing over, a beard growing
  <g>
    <WSky id="l128" p={Math.floor(t / 12) % 2 ? N : C} moon={Math.floor(t / 12) % 2 ? [300 + (t % 12) * 120, 200] : undefined} sun={Math.floor(t / 12) % 2 ? undefined : [300 + (t % 12) * 120, 200]} />
    <WGround p={C} y={820} /><rect x={1300} y={320} width={360} height={500} fill="#5A5A6A" stroke={INK} strokeWidth={8} />
    <Man x={900} feet={920} s={1.3} mood="cold" t={t} g="stand" hat="cap" e="sad" />
    <path d={`M 860 ${560} Q 900 ${560 + clamp(t / 60) * 140} 940 560`} fill="#6A6A72" />
    <T x={960} y={190} s={60} c="#FFF">ZIUA {1 + Math.floor(t / 6)}</T>
  </g>
);
export const L129: S = ({ t }) => (   // "Chitanțe pe care scria opt mii, zece mii, un milion": a fan of receipts with growing sums
  <g><Fill c="#1E1A28" />{['8.000', '10.000', '1.000.000'].map((v, i) => <g key={i} transform={`translate(${520 + i * 440} ${500 + (i % 2) * 30}) rotate(${(i - 1) * 10}) scale(${popIn(t - i * 8, 6)})`}><rect x={-170} y={-240} width={340} height={480} fill="#F2EEE4" stroke={INK} strokeWidth={6} /><text y={-160} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={INK}>CARITAS</text><text y={40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={58} fill={RED}>{v}</text><text y={100} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={INK}>LEI</text></g>)}</g>
);
export const L130: S = ({ t }) => (   // "Hârtii care nu mai valorau nimic": receipts blowing away down an empty street
  <g><WSky id="l130" p={C} /><WGround p={C} y={800} />{Array.from({ length: 12 }, (_, i) => { const q = ((t * 0.015 + i / 12) % 1); return <rect key={i} x={lerp(-100, 2000, q)} y={700 - Math.sin(q * 9 + i) * 200 - i * 20} width={70} height={100} fill="#F2EEE4" stroke={INK} strokeWidth={3} transform={`rotate(${q * 720 + i * 30} ${lerp(-100, 2000, q) + 35} ${750 - i * 20})`} />; })}<T x={960} y={240} s={66} c="#FFF">NIMIC</T></g>
);
export const L131: S = ({ t }) => (   // "În august 1994, falimentul e oficial": a court document stamped FALIMENT
  <g><Fill c="#2A2420" /><Cal t={t} x={460} y={480} day="14" month="AUGUST" year="1994" c="#5A4A3A" rot={-8} /><Paper x={1300} y={520} w={620} h={760} rot={3} title="SENTINȚĂ" lines={10} /><Stamp t={t - 10} x={1300} y={600} text="FALIMENT" rot={-14} size={100} /></g>
);
export const L132: S = ({ t }) => (   // "datorii de sute de milioane de dolari, cam patru sute cincizeci": a debt counter
  <g><Fill c="#200E12" />{Array.from({ length: 30 }, (_, i) => <text key={i} x={random(`x132${i}`) * 1920} y={random(`y132${i}`) * 1080} fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={RED} opacity={0.15}>$</text>)}<Count t={t} from={0} to={450} dur={30} y={520} s={250} c={RED} pre="$" post=" MIL." sub="DATORII (ESTIMARE)" /></g>
);
export const L133: S = ({ t }) => (   // "către peste trei sute de mii de oameni rămași pe liste": a wall of tiny names
  <g><Fill c="#14121E" />{Array.from({ length: 22 }, (_, r) => <text key={r} x={-40 + (r % 2) * 40} y={60 + r * 48} fontFamily={FONT.title} fontWeight={700} fontSize={30} fill="#8A8AA8" opacity={0.6}>{Array.from({ length: 18 }, (_, k) => ['Ion', 'Maria', 'Gheorghe', 'Elena', 'Vasile', 'Ana'][(r * 3 + k) % 6]).join(' · ')}</text>)}<Count t={t} from={0} to={300000} dur={30} y={560} s={190} c={GOLD} post="+" sub="OAMENI PE LISTE" /></g>
);
export const L134: S = ({ t }) => (   // "Unii pierduseră economiile de o viață": an old woman turns out an empty purse
  <g><Fill c="#2A2230" /><circle cx={960} cy={420} r={420} fill="#9FB8E8" opacity={0.12} filter="url(#gsB48)" style={scr} /><Man x={960} feet={1000} s={1.6} mood="cold" t={t} g="vote" hat="none" e="sad" /><path d="M 1020 380 L 1180 380 L 1160 520 L 1040 520 Z" fill="#8A3A4A" stroke={INK} strokeWidth={6} />{t > 10 ? <circle cx={1100} cy={560 + (t - 10) * 6} r={10} fill="#C8C8D0" /> : null}<path d="M 900 330 Q 960 290 1020 330 L 1010 360 Q 960 330 910 360 Z" fill="#3A2A5A" /></g>
);
export const L135: S = ({ t }) => (   // "Alții rămăseseră fără casă": a family with suitcases outside their old block, keys handed over
  <g><WSky id="l135" p={C} /><rect x={1000} y={120} width={800} height={700} fill="#4E5868" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={1060 + (i % 4) * 190} y={180 + Math.floor(i / 4) * 200} width={120} height={120} fill="#2A303A" />)}<WGround p={C} y={820} />{[0, 1, 2].map((i) => <g key={i}><Man x={340 + i * 200} feet={920} s={[1.2, 1.1, 0.7][i]} mood="cold" t={t + i * 5} g="stand" hat="none" e="sad" /><rect x={380 + i * 200} y={820} width={90} height={80} rx={8} fill="#6A4A3A" stroke={INK} strokeWidth={4} /></g>)}</g>
);
export const L136: S = ({ t }) => (   // "Și n-aveai la cine să te plângi": a complaints office window marked ÎNCHIS, a long empty corridor
  <g><Fill c="#1E2028" /><path d="M 0 0 L 700 340 L 1220 340 L 1920 0 L 1920 1080 L 1220 740 L 700 740 L 0 1080 Z" fill="#2E3240" /><rect x={700} y={340} width={520} height={400} fill="#3A3E4A" stroke={INK} strokeWidth={6} /><rect x={820} y={420} width={280} height={180} fill="#7A7A86" stroke={INK} strokeWidth={4} /><text x={960} y={530} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={RED}>RECLAMAȚII</text><Stamp t={t - 8} x={960} y={660} text="ÎNCHIS" rot={-6} size={70} /></g>
);
export const L137: S = ({ t }) => <NV t={t} pose="belly_sad" id="nv137" tint="#2A3A5A" x={960} light={0.5} line="NU E AMUZANT" c="#9FE3FF" />;   // "Asta e partea care nu e amuzantă deloc"
export const L138: S = ({ t }) => (   // "au rămas cu o hârtie": a single receipt on a wet pavement, rain, a puddle reflection
  <g><Fill c="#0E1420" /><rect x={-400} y={560} width={2720} height={800} fill="#1A2230" /><Receipt x={960} y={720} s={0.9} rot={-78} /><ellipse cx={960} cy={760} rx={600} ry={80} fill="#9FB8E8" opacity={0.08} /><WRain t={t} n={70} /></g>
);

// ---------------------------------------------------------------- 7. what came after
export const L139: S = ({ t }) => <Chapter t={t} n={7} title="CE A URMAT" p={SP} />;
export const L140: S = ({ t }) => (   // "Fondatorul jocului a fost arestat": police car lights, a silhouette in handcuffs from behind
  <g><WSky id="l140" p={SP} /><WGround p={SP} y={820} /><Car x={1400} y={920} s={1.6} c="#EAF2FF" /><Man x={760} feet={940} s={1.3} mood="brown" t={t} g="stand" hat="none" e="neutral" flip /><Siren t={t} o={0.45} /></g>
);
export const L141: S = ({ t }) => (   // "și condamnat pentru înșelăciune": a judge's gavel striking
  <g><Fill c="#2A1E14" /><rect x={-400} y={700} width={2720} height={600} fill="#5A3A20" /><g transform={`translate(1000 ${700 - Math.abs(Math.sin(t * 0.3)) * 160}) rotate(${-30 + Math.abs(Math.sin(t * 0.3)) * 30})`}><rect x={-160} y={-60} width={320} height={120} rx={20} fill="#8A5A30" stroke={INK} strokeWidth={8} /><rect x={-14} y={60} width={28} height={300} fill="#6A4428" stroke={INK} strokeWidth={6} /></g><ellipse cx={1000} cy={760} rx={200} ry={40} fill="#3A2614" stroke={INK} strokeWidth={6} /><T x={960} y={240} s={66} c={GOLD}>ÎNȘELĂCIUNE</T></g>
);
export const L142: S = ({ t }) => (   // "Pedeapsa a fost redusă în apel": a sentence sheet, the years crossed out and rewritten smaller
  <g><Fill c="#2A2418" /><Paper x={960} y={520} w={760} h={720} rot={-2} title="PEDEAPSĂ" lines={0}><text y={0} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={140} fill={INK}>7 ANI</text>{t > 12 ? <path d="M -200 -30 L 200 -10" stroke={RED} strokeWidth={14} /> : null}{t > 18 ? <text y={180} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={RED}>REDUSĂ</text> : null}</Paper></g>
);
export const L143: S = ({ t }) => (   // "iar în 1996 era deja liber": a prison gate opening onto daylight
  <g><Fill c="#1A1410" /><rect x={560} y={100} width={800} height={900} fill="#FFF2C8" /><circle cx={960} cy={500} r={500} fill="#FFE2A0" opacity={0.3} filter="url(#gsB48)" style={scr} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={580 + i * 140 + (i < 3 ? -1 : 1) * easeOut(clamp(t / 20)) * 300} y={100} width={30} height={900} fill="#3A3E48" stroke={INK} strokeWidth={4} />)}<Man x={960} feet={1000} s={1.3} mood="brown" t={t} g="stand" hat="none" e="neutral" flip /><T x={960} y={200} s={64} c={INK}>1996</T></g>
);
export const L144: S = ({ t }) => (   // "Banii celor mai mulți nu s-au mai întors niciodată": an open, empty wallet with a moth flying out
  <g><Fill c="#241E1A" /><g transform="translate(960 560)"><path d="M -360 -200 L 360 -200 L 360 200 L -360 200 Z" fill="#6A4A30" stroke={INK} strokeWidth={8} /><path d="M -340 -180 L 340 -180 L 340 -40 L -340 -40 Z" fill="#3A2614" /></g><g transform={`translate(${960 + Math.sin(t * 0.2) * 200} ${360 - t * 3})`}><ellipse rx={50} ry={20} fill="#B8A890" transform="rotate(-20)" /><ellipse rx={50} ry={20} fill="#B8A890" transform="rotate(20)" /></g><T x={960} y={230} s={66} c="#FFF">NICIODATĂ</T></g>
);
export const L145: S = ({ t }) => (   // "statul a interzis jocurile de tip piramidă": a thick law book, a big INTERZIS stamp
  <g><Fill c="#1E1A14" /><g transform="translate(960 560) rotate(-4)"><rect x={-420} y={-300} width={840} height={600} rx={20} fill="#3A2A5A" stroke={INK} strokeWidth={10} /><rect x={-380} y={-260} width={760} height={520} fill="#F2EEE4" /><text y={-140} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={58} fill={INK}>LEGE</text><text y={-60} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={42} fill={INK}>JOCURI DE TIP PIRAMIDĂ</text></g><Stamp t={t - 8} x={960} y={660} text="INTERZIS" rot={-10} size={120} /></g>
);
export const L146: S = ({ t }) => <NV t={t} pose="scratch" id="nv146" tint="#6A5A2A" x={700} line="GHICI CE?" />;   // "Dar ghici ce?"
export const L147: S = ({ t }) => (   // "Lecția n-a ținut mult": a school slate wiped clean by a sponge
  <g><Fill c="#5A3A24" /><rect x={460} y={200} width={1000} height={640} rx={20} fill="#2A2E2A" stroke="#8A6A40" strokeWidth={24} /><text x={960} y={560} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill={CHALK} opacity={1 - clamp(t / 30)}>LECȚIA</text><g transform={`translate(${lerp(560, 1360, clamp(t / 30))} 520)`}><rect x={-90} y={-60} width={180} height={120} rx={20} fill="#E8C23A" stroke={INK} strokeWidth={6} /></g></g>
);
export const L148: S = ({ t }) => (   // "alte jocuri, cu alte nume": a carousel of shop signs with new game names
  <g><WSky id="l148" p={SP} /><WCity p={SP} base={800} seed="l148" />{['SUPER PROFIT', 'BANI RAPIZI', 'NOUL JOC'].map((n, i) => <g key={i} transform={`translate(${380 + i * 580} ${360 + (i % 2) * 60}) rotate(${(i - 1) * 4}) scale(${popIn(t - i * 8, 6)})`}><rect x={-240} y={-70} width={480} height={130} rx={14} fill="#1A1424" stroke={GOLD} strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill={GOLD}>{n}</text></g>)}</g>
);
export const L149: S = ({ t }) => (   // "Iar în 2000": the calendar flips to the year 2000
  <g><Fill c="#1E2A3A" /><Cal t={t} day="25" month="MAI" year="2000" c="#2A8A8A" /></g>
);
export const L150: S = ({ t }) => (   // "s-a prăbușit și FNI, un fond de investiții": a glass office tower with a crashing chart on its screen
  <g><WSky id="l150" p={{ ...C, sky: ['#14202E', '#5A7A9A'] }} /><rect x={660} y={100} width={600} height={760} fill="#3A5A7A" stroke={INK} strokeWidth={8} />{Array.from({ length: 30 }, (_, i) => <rect key={i} x={690 + (i % 5) * 112} y={130 + Math.floor(i / 5) * 120} width={90} height={90} fill="#BFE0F0" opacity={0.4} />)}<rect x={720} y={760} width={480} height={100} fill="#1A2A3A" /><text x={960} y={830} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={GOLD}>FOND</text><path d={`M 1320 300 L 1460 260 L 1600 340 L 1740 ${lerp(320, 820, easeOut(clamp(t / 20)))}`} stroke={RED} strokeWidth={14} fill="none" /><WGround p={C} y={860} /></g>
);
export const L151: S = ({ t }) => (   // "peste o sută de mii de oameni": protesters with placards in front of a building
  <g><WSky id="l151" p={SP} /><WGround p={SP} y={820} /><Crowd mood="brown" t={t} n={9} x0={60} x1={1860} feet={940} s={1.05} seed={51} g="point" e="angry" />{Array.from({ length: 4 }, (_, i) => <g key={i}><rect x={260 + i * 440} y={300} width={260} height={120} fill="#F2EEE4" stroke={INK} strokeWidth={5} /><text x={390 + i * 440} y={375} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={RED}>{['VREM BANII!', 'HOȚII!', 'FNI', 'DREPTATE'][i]}</text></g>)}</g>
);
export const L152: S = ({ t }) => (   // "randamente prea frumoase ca să fie adevărate": a glossy brochure with a chart shooting to the sky, sparkles
  <g><Fill c="#1A1424" /><Paper x={960} y={520} w={760} h={760} rot={4} title="RANDAMENT 300%" tc={LEU} lines={0}><path d="M -300 260 L -100 200 L 100 100 L 300 -200" stroke={LEU} strokeWidth={16} fill="none" />{[0, 1, 2].map((i) => <path key={i} d={`M ${220 - i * 160} ${-160 + i * 120} l 10 30 l 30 10 l -30 10 l -10 30 l -10 -30 l -30 -10 l 30 -10 Z`} fill={GOLD} opacity={0.5 + 0.5 * Math.sin(t * 0.5 + i)} />)}</Paper></g>
);
export const L180: S = ({ t }) => (   // "Și nu doar la noi": a globe turning
  <g><Fill c="#0A1426" /><circle cx={960} cy={500} r={340} fill="#1E4A7A" stroke="#9FE3FF" strokeWidth={8} />{Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={960 + Math.sin(t * 0.03 + i * 1.3) * 200} cy={360 + i * 70} rx={80 + i * 10} ry={40} fill="#3A8A4A" opacity={Math.cos(t * 0.03 + i * 1.3) > 0 ? 0.9 : 0.2} />)}<T x={960} y={180} s={60} c="#9FE3FF">NU DOAR LA NOI</T></g>
);
export const L153: S = ({ t }) => (   // "în Albania, schemele piramidale": a coastline map with ALBANIA 1997 pinned
  <g><Fill c="#0E2A3E" /><path d="M 700 80 L 900 120 L 980 300 L 940 500 L 1020 700 L 960 980 L 820 1000 L 760 800 L 720 560 L 680 300 Z" fill="#C8A060" stroke={INK} strokeWidth={8} /><circle cx={880} cy={520} r={30} fill={RED} stroke="#FFF" strokeWidth={6} /><T x={1340} y={480} s={110} c={GOLD}>ALBANIA</T><T x={1340} y={600} s={80} c="#FFF">1997</T></g>
);
export const L154: S = ({ t }) => (   // "au dus la revolte de stradă": a protest march with flags and smoke (no violence shown)
  <g><WSky id="l154" p={R} /><WCity p={R} base={780} seed="l154" lit={0.1} /><WGround p={R} y={820} />{Array.from({ length: 5 }, (_, i) => <Smoke key={i} x={300 + i * 340} y={760} t={t + i * 20} s={1.8} c="#6A5A5A" />)}<Crowd mood="danger" t={t} n={10} x0={-40} x1={1960} feet={960} s={1} seed={52} g="point" e="angry" />{[0, 1].map((i) => <g key={i}><rect x={500 + i * 900} y={300} width={10} height={420} fill="#2A2A2A" /><rect x={510 + i * 900} y={300} width={180} height={110} fill={RED} /></g>)}</g>
);
export const L155: S = ({ t }) => (   // "Peste tot în lume, aceeași rețetă": a recipe card with the ingredients
  <g><Fill c="#3A2A1E" /><Paper x={960} y={520} w={820} h={760} rot={-3} title="REȚETA" tc={RED} lines={0} bg="#FFF8EA">{['SĂRĂCIE', '+ FRICĂ', '+ O MINUNE', '= PIRAMIDĂ'].map((l, i) => <text key={i} y={-90 + i * 110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill={i === 3 ? RED : INK} opacity={clamp((t - i * 8) / 6)}>{l}</text>)}</Paper></g>
);
export const L156: S = ({ t }) => (   // "cineva care le vinde o minune": a showman on a cart holding up a glowing bottle
  <g><WSky id="l156" p={SP} sun={[300, 240]} /><WGround p={SP} y={820} /><rect x={760} y={620} width={560} height={200} fill="#8A3A2A" stroke={INK} strokeWidth={8} /><text x={1040} y={740} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill={GOLD}>MINUNI!</text>{[860, 1220].map((x) => <circle key={x} cx={x} cy={840} r={60} fill="#5A3A20" stroke={INK} strokeWidth={8} />)}<Man x={1040} feet={620} s={1} mood="brown" t={t} g="vote" hat="bowler" e="smug" /><g transform="translate(1160 280)"><circle r={100} fill={GOLD} opacity={0.35} filter="url(#gsB24)" style={scr} /><rect x={-30} y={-60} width={60} height={110} rx={14} fill="#7AF0C0" stroke={INK} strokeWidth={5} /></g><Crowd mood="brown" t={t} n={4} x0={140} x1={560} feet={960} s={0.9} seed={53} e="happy" /></g>
);

// ---------------------------------------------------------------- 8. today
export const L157: S = ({ t }) => <Chapter t={t} n={8} title="AZI" p={NE} />;
export const L158: S = ({ t }) => (   // "Și dacă crezi că asta e doar istorie": a museum vitrine with an old Caritas receipt under glass
  <g><Fill c="#0E141E" /><path d="M 960 0 L 600 860 L 1320 860 Z" fill="#DFF6FF" opacity={0.08} filter="url(#gsB24)" style={scr} /><rect x={660} y={520} width={600} height={340} fill="#1A2A3A" stroke="#5AF0FF" strokeWidth={4} /><rect x={680} y={300} width={560} height={240} fill="#9FE3FF" opacity={0.12} stroke="#DFF6FF" strokeWidth={4} /><Receipt x={960} y={420} s={0.45} rot={-80} /><rect x={820} y={600} width={280} height={60} fill="#F2EEE4" /><text x={960} y={642} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={34} fill={INK}>CARITAS, 1993</text></g>
);
export const L159: S = ({ t }) => (   // "uită-te pe telefon": a phone lighting up in a dark room
  <g><Fill c="#04080E" /><circle cx={960} cy={500} r={500} fill="#5AF0FF" opacity={0.1 + 0.05 * Math.sin(t * 0.3)} filter="url(#gsB48)" style={scr} /><Phone t={t} x={960} y={520} s={0.95} lines={[]} /></g>
);
export const L160: S = ({ t }) => (   // "Azi nu mai stai la coadă la Cluj": the same kind of boulevard today, modern, empty, neon
  <g><WSky id="l160" p={NE} stars t={t} /><WCity p={NE} base={800} seed="l160" lit={0.5} /><WGround p={NE} y={840} />{[300, 960, 1620].map((x) => <WLamp key={x} x={x} base={860} t={t} c="#5AF0FF" />)}<T x={960} y={240} s={66} c="#5AF0FF">CLUJ, AZI: NICIO COADĂ</T></g>
);
export const L161: S = ({ t }) => (   // "Primești un mesaj": a notification banner drops onto a phone lock screen
  <g><Fill c="#0A1420" /><Phone t={t + 6} x={960} y={540} s={1} lines={['Frate, am o investiție!']} /><circle cx={1180} cy={200} r={34} fill={RED} transform={`scale(${popIn(t - 2, 5)})`} style={{ transformOrigin: '1180px 200px' }} /></g>
);
export const L162: S = ({ t }) => (   // "Crypto, garantat": a glowing generic coin spinning
  <g><Fill c="#06121E" /><g transform={`translate(960 500) scale(${Math.abs(Math.cos(t * 0.1))} 1)`}><circle r={260} fill={GOLD} stroke={INK} strokeWidth={10} /><circle r={200} fill="none" stroke="#C8962E" strokeWidth={10} /><text y={50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={160} fill="#C8962E">₵</text></g><circle cx={960} cy={500} r={420} fill={GOLD} opacity={0.15} filter="url(#gsB48)" style={scr} /><T x={960} y={210} s={64} c="#5AF0FF">„GARANTAT”</T></g>
);
export const L163: S = ({ t }) => (   // "Îți dublezi banii într-o lună": a candlestick chart rocketing, x2 in neon
  <g><Fill c="#040A12" />{Array.from({ length: 14 }, (_, i) => { const h = 30 + i * i * 3.2; const up = i < t / 2; return up ? <g key={i}><rect x={240 + i * 100} y={860 - h - 40} width={50} height={h} fill={i % 3 === 2 ? RED : LEU} /><rect x={262 + i * 100} y={860 - h - 80} width={6} height={h + 80} fill={i % 3 === 2 ? RED : LEU} /></g> : null; })}<T x={1560} y={260} s={200} c="#FF4AD8" k={popIn(t - 20, 6)}>x2</T></g>
);
export const L164: S = ({ t }) => (   // "Recapitulăm: o promisiune prea frumoasă": recap card 1 in neon
  <g><Fill c="#06121E" /><T x={960} y={220} s={70} c="#5AF0FF">RECAPITULĂM</T><g transform={`translate(960 540) scale(${popIn(t, 6)})`}><rect x={-300} y={-280} width={600} height={560} rx={40} fill="#0E2236" stroke="#5AF0FF" strokeWidth={8} /><text y={40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={200} fill={LEU}>x8</text><text y={210} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill="#FFF">PREA FRUMOS</text></g></g>
);
export const L165: S = ({ t }) => (   // "oameni care intră pentru că a mers la vecinu'": recap card 2, two neighbours' doors
  <g><Fill c="#0A0E1E" /><g transform={`translate(960 520) scale(${popIn(t, 6)})`}><rect x={-300} y={-300} width={600} height={600} rx={40} fill="#0E2236" stroke="#FF4AD8" strokeWidth={8} />{[-110, 110].map((x) => <rect key={x} x={x - 80} y={-200} width={160} height={280} fill="#3A2A4A" stroke="#FF4AD8" strokeWidth={4} />)}<path d="M -20 -60 L 20 -60" stroke="#FFF" strokeWidth={8} /><text y={220} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={48} fill="#FFF">„LA VECINU' A MERS”</text></g></g>
);
export const L166: S = ({ t }) => (   // "bani noi care plătesc bani vechi": recap card 3, a loop of coins
  <g><Fill c="#060E14" /><g transform={`translate(960 520) scale(${popIn(t, 6)})`}><rect x={-300} y={-300} width={600} height={600} rx={40} fill="#0E2236" stroke={GOLD} strokeWidth={8} /><circle r={160} fill="none" stroke={GOLD} strokeWidth={6} strokeDasharray="20 14" />{Array.from({ length: 6 }, (_, i) => { const a = i / 6 * 6.28 + t * 0.05; return <circle key={i} cx={Math.cos(a) * 160} cy={Math.sin(a) * 160} r={26} fill={GOLD} stroke={INK} strokeWidth={4} />; })}<text y={250} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#FFF">NOI PLĂTESC VECHI</text></g></g>
);
export const L167: S = ({ t }) => <NV t={t} pose="hips" id="nv167" tint="#1A5A6A" x={1300} line="„GARANTAT”?" c="#5AF0FF" />;   // "Dacă cineva îți garantează"
export const L168: S = ({ t }) => (   // "fără muncă și fără risc": a balance labelled RISC: 0 tipping over
  <g><Fill c="#0A121E" /><g transform={`translate(960 500) rotate(${lerp(0, -25, easeOut(clamp(t / 20)))})`}><rect x={-500} y={-12} width={1000} height={24} fill="#C8C8D0" /><g transform="translate(-460 0)"><path d="M 0 0 L -100 140 L 100 140 Z" fill="none" stroke="#C8C8D0" strokeWidth={4} /><rect x={-110} y={140} width={220} height={30} fill="#C8C8D0" /><text y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={LEU}>PROFIT</text></g><g transform="translate(460 0)"><path d="M 0 0 L -100 140 L 100 140 Z" fill="none" stroke="#C8C8D0" strokeWidth={4} /><rect x={-110} y={140} width={220} height={30} fill="#C8C8D0" /><text y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={RED}>RISC: 0?</text></g></g><path d="M 960 500 L 960 860" stroke="#C8C8D0" strokeWidth={18} /></g>
);
export const L169: S = ({ t }) => (   // "E Caritas cu internet": a laptop whose web page is the old CARITAS sign, with a wifi icon
  <g><Fill c="#06101A" /><g transform="translate(960 560)"><rect x={-480} y={-320} width={960} height={600} rx={20} fill="#1A1E26" stroke="#5AF0FF" strokeWidth={6} /><rect x={-440} y={-280} width={880} height={520} fill="#0E2236" /><rect x={-560} y={280} width={1120} height={50} rx={20} fill="#2A2E36" /><text y={-30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill={GOLD} style={{ filter: 'drop-shadow(0 0 14px #FFB03A)' }}>CARITAS</text><text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#5AF0FF">.COM</text></g>{[0, 1, 2].map((i) => <path key={i} d={`M ${1460 - 40 - i * 30} ${180 - i * 10} a ${40 + i * 30} ${40 + i * 30} 0 0 1 ${80 + i * 60} 0`} stroke="#5AF0FF" strokeWidth={10} fill="none" opacity={0.4 + 0.6 * ((Math.floor(t / 6) % 3) >= i ? 1 : 0)} />)}</g>
);
export const L170: S = ({ t }) => (   // "Data viitoare când primești un mesaj din ăsta": a hand holding the phone, a thumb hovering over 'Investește'
  <g><Fill c="#0A0E18" /><Phone t={t + 40} x={900} y={520} s={0.9} lines={['Frate, am o investiție!', 'Crypto, garantat', 'Dublezi în 3 luni!!']} /><rect x={760} y={820} width={280} height={70} rx={20} fill={LEU} stroke={INK} strokeWidth={4} /><text x={900} y={868} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={36} fill={INK}>INVESTEȘTE</text><path d={`M 1300 1100 L ${lerp(1200, 1000, clamp(t / 30))} ${lerp(900, 860, clamp(t / 30))}`} stroke="#E8B898" strokeWidth={70} strokeLinecap="round" /></g>
);
export const L171: S = ({ t }) => (   // "pune o întrebare": a giant question mark lights up in neon
  <g><Fill c="#04080E" /><T x={960} y={760} s={700} c="#FF4AD8" k={popIn(t, 8)}>?</T><circle cx={960} cy={500} r={500} fill="#FF4AD8" opacity={0.12} filter="url(#gsB48)" style={scr} /></g>
);
export const L172: S = ({ t }) => <NV t={t} pose="mustache" id="nv172" tint="#5A2A6A" x={760} line="DE UNDE VIN BANII?" c="#FF4AD8" />;   // "De unde vin banii?"
export const L173: S = ({ t }) => <NV t={t} pose="thumbs2" id="nv173" tint="#6A5A2A" x={1200} line="ASTA E PE BUNE" />;   // "Asta e pe bune."
export const L174: S = ({ t }) => (   // "Dă follow pentru mai multe povești nebune": a follow button over the old Cluj boulevard at dawn
  <g><WSky id="l174" p={PAL.warm} sun={[960, 640]} /><WCity p={PAL.warm} base={820} seed="l174" /><g transform={`translate(960 460) scale(${popIn(t, 6) * (1 + 0.04 * Math.sin(t * 0.3))})`}><rect x={-300} y={-90} width={600} height={180} rx={90} fill={RED} stroke={INK} strokeWidth={8} /><text y={34} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={96} fill="#FFF">FOLLOW</text></g><T x={960} y={700} s={56} c="#FFF">POVEȘTI NEBUNE DIN ISTORIA ROMÂNIEI</T></g>
);
export const L175: S = ({ t }) => <NV t={t} pose="wave" id="nv175" tint="#7A3A5A" x={960} line="HAI, PA!" />;   // "Hai, pa!"
