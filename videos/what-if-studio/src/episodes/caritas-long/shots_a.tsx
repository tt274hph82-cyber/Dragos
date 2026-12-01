import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { Man, BigX, Car, Crowd, Ex } from '../exploding-whale/shots';
import { Bill, Stack, MoneyRain, Ghiseu, Train, Cow, Receipt } from '../caritas/shots';
import { Stamp, Smoke } from '../picasso-soba/shots';
import { Mascot } from '../mascot';
import { LW, PAL, Fill, WSky, WCity, WGround, WLamp, T, Head, Chapter, NV, Map, CLUJ, Dot, Paper, Cal, Count, Leaves, scr } from './kit';

// "Caritas" 16:9 documentary, shots L1-L90 (hook, chapters 1-3). Every shot is its own place, angle or object.
type S = React.FC<ShotProps>;
const N = PAL.night, G = PAL.grey, WM = PAL.warm;
const LEU = '#7AC86A', GOLD = '#FFD23F', RED = '#E0283A';

// ---------------------------------------------------------------- 0. hook
export const L1: S = ({ t }) => (   // an endless night queue down a Cluj boulevard under a CARITAS glow
  <g>
    <WSky id="l1" p={N} moon={[1560, 200]} stars t={t} />
    <WCity p={N} base={760} seed="l1" />
    <WGround p={N} y={800} />
    {[200, 760, 1320, 1820].map((x) => <WLamp key={x} x={x} base={820} t={t} />)}
    <Crowd mood="night" t={t} n={18} x0={600} x1={1500} feet={790} s={0.42} seed={1} />
    <Crowd mood="night" t={t} n={12} x0={-60} x1={1980} feet={930} s={0.8} seed={2} />
    <MoneyRain t={t} n={10} seed="h1" ground={1400} />
    <Head t={t + 6} text="DAI 1, IEI 8" c={LEU} y={270} s={130} kicker="CLUJ, 1993" />
  </g>
);
export const L2: S = ({ t }) => (   // "milioane de români": a map of Romania, dots streaming toward Cluj
  <g>
    <Fill c="#120E22" />
    <Map k={clamp(t / 20)}>
      {Array.from({ length: 40 }, (_, i) => { const sx = 340 + random(`m2x${i}`) * 1080, sy = 220 + random(`m2y${i}`) * 520, k = clamp((t - i * 0.6) / 40); return <circle key={i} cx={lerp(sx, CLUJ[0], easeOut(k))} cy={lerp(sy, CLUJ[1], easeOut(k))} r={9} fill={GOLD} opacity={0.9} />; })}
      <circle cx={CLUJ[0]} cy={CLUJ[1]} r={26} fill={RED} stroke="#FFF" strokeWidth={5} /><T x={CLUJ[0]} y={CLUJ[1] - 46} s={52}>CLUJ</T>
    </Map>
  </g>
);
export const L3: S = ({ t }) => (   // "coadă": side view of the queue at dawn, thermoses and folding stools
  <g>
    <WSky id="l3" p={G} sun={[1700, 640]} />
    <WGround p={G} y={820} />
    <Crowd mood="cold" t={t} n={9} x0={60} x1={1860} feet={900} s={1.05} seed={3} flip />
    {[300, 900, 1500].map((x, i) => <g key={i}><rect x={x + 60} y={760} width={30} height={60} rx={8} fill="#C8402E" stroke={INK} strokeWidth={4} /><Smoke x={x + 75} y={750} t={t + i * 20} s={0.5} c="#DDE" /></g>)}
  </g>
);
export const L4: S = ({ t }) => (   // "zile întregi la Cluj": calendar days tearing off one after another
  <g>
    <Fill c="#1E1A30" />
    {[0, 1, 2, 3].map((i) => { const k = clamp((t - i * 10) / 10); return <g key={i} transform={`translate(${960 + k * 700} ${480 - k * 300}) rotate(${k * 40})`} opacity={1 - k * 0.8}><Cal t={30} x={0} y={0} day={String(12 + i)} month="OCTOMBRIE" year="1993" rot={0} /></g>; }).reverse()}
    <T x={960} y={210} s={70} c={GOLD}>ZILE ÎNTREGI</T>
  </g>
);
export const L5: S = ({ t }) => (   // "toate economiile": a jar of savings tipped out onto a table
  <g>
    <Fill c="#2A1E1A" /><rect x={-400} y={700} width={2720} height={500} fill="#5A3A24" />
    <g transform={`translate(760 640) rotate(${lerp(0, 70, easeOut(clamp(t / 16)))})`}><rect x={-120} y={-200} width={240} height={260} rx={30} fill="#BFE0E8" opacity={0.5} stroke="#E8F4F0" strokeWidth={8} /><rect x={-130} y={-230} width={260} height={40} rx={8} fill="#8A6A40" stroke={INK} strokeWidth={5} /></g>
    {Array.from({ length: 9 }, (_, i) => <Bill key={i} x={lerp(820, 1000 + i * 70, easeOut(clamp((t - 8 - i) / 12)))} y={lerp(640, 690 - (i % 3) * 20, easeOut(clamp((t - 8 - i) / 12)))} s={0.6} rot={i * 23} />)}
    <T x={960} y={230} s={70} c={GOLD}>TOATE ECONOMIILE</T>
  </g>
);
export const L6: S = ({ t }) => (   // "unui joc": a game board / lottery ticket with CARITAS
  <g>
    <Fill c="#1A1430" />
    <g transform={`translate(960 500) rotate(-5) scale(${popIn(t, 7)})`}><rect x={-420} y={-230} width={840} height={460} rx={20} fill="#F2E6C8" stroke={INK} strokeWidth={8} /><rect x={-420} y={-230} width={840} height={110} rx={20} fill={RED} /><text y={-152} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={76} fill="#FFF">JOCUL CARITAS</text>
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${-330 + (i % 4) * 220} ${-30 + Math.floor(i / 4) * 150})`}><circle r={56} fill={i === 3 ? GOLD : '#FFF'} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={INK}>{i === 3 ? '8' : i + 1}</text></g>)}</g>
  </g>
);
export const L7: S = ({ t }) => (   // "promitea un singur lucru": a glowing promise poster on a wall
  <g>
    <Fill c="#2A2230" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-400} y={80 + i * 80} width={2720} height={4} fill="#000" opacity={0.2} />)}
    <circle cx={960} cy={480} r={420} fill={GOLD} opacity={0.18} filter="url(#gsB48)" style={scr} />
    <Paper x={960} y={480} w={620} h={700} rot={2} title="PROMISIUNE" tc={RED} lines={0}><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill={INK}>DAI 1.000</text><text y={170} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill={LEU} stroke={INK} strokeWidth={4} paintOrder="stroke">IEI 8.000</text></Paper>
  </g>
);
export const L8: S = ({ t }) => (   // "iei opt mii": an x8 starburst over flying bills
  <g>
    <Fill c="#0E2A16" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M 960 480 L ${960 + Math.cos(i / 16 * 6.28 + t * 0.01) * 1400} ${480 + Math.sin(i / 16 * 6.28 + t * 0.01) * 1400} L ${960 + Math.cos((i + 0.5) / 16 * 6.28 + t * 0.01) * 1400} ${480 + Math.sin((i + 0.5) / 16 * 6.28 + t * 0.01) * 1400} Z`} fill={i % 2 ? '#1E4A26' : '#143A1E'} />)}
    <MoneyRain t={t} n={18} seed="x8" ground={1400} />
    <T x={960} y={560} s={330} c={LEU} k={popIn(t, 6)}>x8</T>
  </g>
);
export const L9: S = ({ t }) => (   // "Aproape o țară întreagă a crezut": raised hands across the horizon at sunrise
  <g>
    <WSky id="l9" p={WM} sun={[960, 760]} />
    <rect x={-400} y={760} width={2720} height={600} fill="#2C1C14" />
    {Array.from({ length: 30 }, (_, i) => { const x = -40 + i * 68, h = 120 + random(`h9${i}`) * 80, up = clamp((t - i * 0.7) / 8); return <g key={i}><circle cx={x} cy={800 - h} r={22} fill="#140E20" /><rect x={x - 20} y={790 - h + 22} width={40} height={h} fill="#140E20" /><path d={`M ${x + 14} ${800 - h + 30} L ${x + 30} ${800 - h - 40 * up - 10}`} stroke="#140E20" strokeWidth={12} strokeLinecap="round" /></g>; })}
    <T x={960} y={230} s={72} c="#FFF2C8">O ȚARĂ ÎNTREAGĂ</T>
  </g>
);
export const L10: S = ({ t }) => <NV t={t} pose="smug" id="nv10" line="NEA VASILE" c={GOLD} />;   // "Eu sunt Nea Vasile"
export const L11: S = ({ t }) => (   // "povestea Caritas": an old storybook opening, the title on the page
  <g>
    <Fill c="#1E1428" /><circle cx={960} cy={500} r={500} fill="#FFC870" opacity={0.15} filter="url(#gsB48)" style={scr} />
    <g transform={`translate(960 520) scale(${popIn(t, 7)})`}><path d="M -560 -280 Q -280 -330 0 -280 L 0 320 Q -280 270 -560 320 Z" fill="#F2E6C8" stroke={INK} strokeWidth={8} /><path d="M 560 -280 Q 280 -330 0 -280 L 0 320 Q 280 270 560 320 Z" fill="#EADBB8" stroke={INK} strokeWidth={8} />
      <text x={-280} y={-120} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={58} fill={RED}>POVESTEA</text><text x={-280} y={-40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill={INK}>CARITAS</text>
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={60} y={-200 + i * 60} width={420 - (i % 3) * 80} height={14} fill="#B8A88A" />)}</g>
  </g>
);
export const L12: S = ({ t }) => (   // "Cea mai mare țeapă": a giant wooden stake planted in a field, a warning sign on it
  <g>
    <WSky id="l12" p={PAL.red} sun={[1500, 300]} />
    <rect x={-400} y={780} width={2720} height={600} fill="#2E1012" />
    <g transform={`translate(960 ${lerp(-400, 800, easeOut(clamp(t / 12)))})`}><path d="M -60 0 L -60 -620 L 0 -720 L 60 -620 L 60 0 Z" fill="#8A5A32" stroke={INK} strokeWidth={8} /><rect x={-260} y={-460} width={520} height={130} rx={10} fill={GOLD} stroke={INK} strokeWidth={8} /><text y={-370} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={84} fill={INK}>ȚEAPĂ</text></g>
  </g>
);
export const L13: S = ({ t }) => (   // "Și asta e pe bune": an archive folder stamped PE BUNE
  <g>
    <Fill c="#241A2E" />
    <Paper x={960} y={500} w={760} h={600} rot={-3} title="DOSAR: CARITAS 1992-1994" lines={8} />
    <Stamp t={t - 8} x={1080} y={560} text="PE BUNE" rot={-12} size={110} />
  </g>
);

// ---------------------------------------------------------------- 1. Romania, 1992
export const L14: S = ({ t }) => <Chapter t={t} n={1} title="ROMÂNIA, 1992" p={G} />;
export const L15: S = ({ t }) => (   // "Hai să ne întoarcem puțin": a clock spinning backwards over a VHS rewind
  <g>
    <Fill c="#1A1E28" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-400} y={((i * 140 + t * 18) % 1200) - 100} width={2720} height={10} fill="#FFF" opacity={0.07} />)}
    <g transform="translate(960 500)"><circle r={300} fill="#F4EEE2" stroke={INK} strokeWidth={14} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-6} y={-288} width={12} height={i % 3 ? 22 : 40} fill={INK} transform={`rotate(${i * 30})`} />)}<rect x={-8} y={-230} width={16} height={240} rx={8} fill={INK} transform={`rotate(${-t * 24})`} /><rect x={-10} y={-160} width={20} height={170} rx={10} fill={INK} transform={`rotate(${-t * 2})`} /></g>
    <T x={360} y={230} s={70} c="#FFF">◀◀ 1992</T>
  </g>
);
export const L16: S = ({ t }) => (   // "Comunismul căzuse de doar doi ani": a toppled statue in a grey square, a cracked red star
  <g>
    <WSky id="l16" p={G} />
    <rect x={-400} y={760} width={2720} height={600} fill="#3A3E48" />
    <rect x={820} y={600} width={300} height={160} fill="#8A8A90" stroke={INK} strokeWidth={8} />
    <g transform="translate(1140 760) rotate(84)"><rect x={-60} y={-520} width={120} height={420} fill="#6A6A72" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-580} r={80} fill="#6A6A72" stroke={INK} strokeWidth={8} /></g>
    <g transform={`translate(560 ${lerp(200, 740, easeOut(clamp(t / 16)))}) rotate(${t * 2})`}><path d="M 0 -110 L 30 -30 L 110 -30 L 46 18 L 70 100 L 0 50 L -70 100 L -46 18 L -110 -30 L -30 -30 Z" fill={RED} stroke={INK} strokeWidth={8} /><path d="M -20 -60 L 10 0 L -10 60" stroke={INK} strokeWidth={6} fill="none" /></g>
    <T x={960} y={230} s={66} c="#EAF2FF">DOI ANI DE LIBERTATE</T>
  </g>
);
export const L17: S = ({ t }) => (   // "Oamenii erau liberi": workers walking out of a factory gate under grey skies
  <g>
    <WSky id="l17" p={G} />
    <rect x={200} y={300} width={1520} height={500} fill="#5A6070" stroke={INK} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <rect key={i} x={360 + i * 330} y={130} width={60} height={200} fill="#4A5060" stroke={INK} strokeWidth={6} />)}
    <rect x={760} y={520} width={400} height={280} fill="#2A2E36" stroke={INK} strokeWidth={8} />
    <WGround p={G} y={800} />
    {Array.from({ length: 6 }, (_, i) => <Man key={i} x={lerp(960, 200 + i * 320, clamp(t / 40))} feet={880 + (i % 2) * 20} s={0.95} mood="cold" t={t + i * 6} g="stand" hat={(['cap', 'none', 'bowler'] as const)[i % 3]} e={(['neutral', 'happy', 'sad'] as Ex[])[i % 3]} flip={i % 2 === 0} />)}
  </g>
);
export const L18: S = ({ t }) => (   // "și săraci lipiți": empty shop shelves, one lonely jar
  <g>
    <Fill c="#3A3E44" />
    {[0, 1, 2, 3].map((r) => <rect key={r} x={160} y={200 + r * 170} width={1600} height={24} fill="#8A7A60" stroke={INK} strokeWidth={4} />)}
    <rect x={900} y={380} width={90} height={120} rx={14} fill="#C8D8A0" stroke={INK} strokeWidth={5} /><rect x={890} y={360} width={110} height={30} rx={6} fill="#8A6A40" />
    <T x={960} y={220} s={64} c="#FFF">RAFTURI GOALE</T>
  </g>
);
export const L19: S = ({ t }) => (   // "Prețurile creșteau": a price tag on a loaf of bread flipping higher and higher
  <g>
    <Fill c="#2A2620" />
    <g transform="translate(760 560)"><ellipse rx={260} ry={130} fill="#C8843A" stroke={INK} strokeWidth={8} />{[-1, 0, 1].map((i) => <path key={i} d={`M ${i * 90 - 30} -110 L ${i * 90 + 30} -20`} stroke="#8A5420" strokeWidth={10} />)}</g>
    <g transform="translate(1260 420) rotate(8)"><rect x={-170} y={-90} width={340} height={180} rx={14} fill="#FFF" stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={86} fill={RED}>{[50, 120, 300, 700][Math.min(3, Math.floor(t / 14))]} LEI</text></g>
    <path d="M 1450 640 L 1450 260" stroke={RED} strokeWidth={16} /><path d="M 1410 300 L 1450 240 L 1490 300 Z" fill={RED} />
  </g>
);
export const L20: S = ({ t }) => (   // "Inflația a fost uriașă": a balloon labelled INFLAȚIE swelling over the city
  <g>
    <WSky id="l20" p={G} /><WCity p={G} base={820} seed="l20" lit={0.15} />
    <g transform={`translate(960 400) scale(${lerp(0.4, 1.3, easeOut(clamp(t / 40)))})`}><ellipse rx={260} ry={300} fill={RED} stroke={INK} strokeWidth={8} /><ellipse cx={-90} cy={-120} rx={50} ry={80} fill="#FFF" opacity={0.3} /><path d="M 0 300 L -20 330 L 20 330 Z" fill={RED} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#FFF">INFLAȚIE</text></g>
  </g>
);
export const L21: S = ({ t }) => (   // "prețurile au crescut de peste trei ori": a chart line climbing to x3
  <g>
    <Fill c="#16202A" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 260 ${780 - i * 110} L 1680 ${780 - i * 110}`} stroke="#2E4050" strokeWidth={3} />)}
    <path d={`M 260 760 ${Array.from({ length: 12 }, (_, i) => `L ${260 + i * 118} ${760 - (Math.pow(1.11, i) - 1) * 210}`).join(' ')}`} stroke={RED} strokeWidth={12} fill="none" strokeDasharray="2000" strokeDashoffset={2000 * (1 - clamp(t / 30))} strokeLinejoin="round" />
    <T x={1500} y={240} s={130} c={RED} k={popIn(t - 28, 6)}>x3</T><T x={600} y={250} s={56} c="#EAF2FF">PREȚURI 1993</T>
  </g>
);
export const L22: S = ({ t }) => (   // "o sută de mii de lei valorau cam trei sute de dolari": lei on one pan of a scale, dollars on the other
  <g>
    <Fill c="#1E2A22" />
    <path d="M 960 200 L 960 700" stroke="#C8A040" strokeWidth={18} /><path d="M 560 300 L 1360 300" stroke="#C8A040" strokeWidth={14} /><path d="M 760 850 L 1160 850 L 960 700 Z" fill="#8A6A30" stroke={INK} strokeWidth={6} />
    {[[560, '100.000 LEI', LEU], [1360, '$300', '#9AD0A0']].map(([x, l, c], i) => <g key={i}><path d={`M ${x} 300 L ${(x as number) - 140} 520 M ${x} 300 L ${(x as number) + 140} 520`} stroke="#C8A040" strokeWidth={5} /><ellipse cx={x as number} cy={530} rx={170} ry={30} fill="#C8A040" stroke={INK} strokeWidth={5} /><Stack x={x as number} y={500} n={4} s={0.6} /><T x={x as number} y={640} s={56} c={c as string}>{l}</T></g>)}
    <T x={960} y={210} s={60} c="#FFF">PRIMĂVARA LUI '92</T>
  </g>
);
export const L23: S = ({ t }) => (   // "un an mai târziu ... o sută de dolari": a dollar tag shrinking from 300 to 100
  <g>
    <Fill c="#2A1E22" />
    <Cal t={t} x={420} y={480} day="15" month="SEPTEMBRIE" year="1993" rot={-6} />
    <g transform={`translate(1320 480) scale(${lerp(1.3, 0.6, easeOut(clamp(t / 30)))})`}><rect x={-260} y={-140} width={520} height={280} rx={20} fill="#9AD0A0" stroke={INK} strokeWidth={8} /><text y={45} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill={INK}>${Math.round(lerp(300, 100, easeOut(clamp(t / 30))))}</text></g>
  </g>
);
export const L24: S = ({ t }) => (   // "Banii din saltea se topeau ca înghețata la soare": banknotes melting off a mattress in the sun
  <g>
    <WSky id="l24" p={WM} sun={[1600, 200]} />
    <rect x={-400} y={760} width={2720} height={600} fill="#6A4A30" />
    <g transform="translate(960 700)"><rect x={-500} y={-90} width={1000} height={140} rx={40} fill="#E8D8F0" stroke={INK} strokeWidth={8} />{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-400 + i * 160} cy={-20} r={10} fill="#B8A8C8" />)}</g>
    {Array.from({ length: 6 }, (_, i) => { const m = clamp((t - i * 3) / 30); return <g key={i} transform={`translate(${560 + i * 160} 600) scale(1 ${1 - m * 0.7})`}><Bill x={0} y={0} s={0.7} rot={(i - 3) * 6} /><path d={`M -40 40 Q -30 ${40 + m * 120} -20 ${40 + m * 80} M 30 40 Q 40 ${40 + m * 90} 50 ${40 + m * 60}`} stroke={LEU} strokeWidth={14} strokeLinecap="round" fill="none" /></g>; })}
  </g>
);
export const L25: S = ({ t }) => (   // "Nimeni nu știa ce e o bursă, ce e o investiție": a puzzled man under a board of strange words
  <g>
    <Fill c="#232A36" />
    {['BURSĂ?', 'INVESTIȚIE?', 'ACȚIUNI?'].map((w, i) => <g key={i} transform={`translate(${460 + i * 500} 260) rotate(${(i - 1) * 6}) scale(${popIn(t - i * 10, 6)})`}><rect x={-210} y={-60} width={420} height={110} rx={14} fill="#F2EEE4" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={58} fill={INK}>{w}</text></g>)}
    <Man x={960} feet={960} s={1.25} mood="cold" t={t} g="shock" hat="cap" e="scared" />
  </g>
);
export const L177: S = ({ t }) => (   // "ce e o dobândă": a bank savings book, blank, with a big question mark
  <g>
    <Fill c="#1E2630" />
    <Paper x={820} y={500} w={560} h={680} rot={-6} title="CARNET CEC" tc="#3A5AC8" lines={4}><text y={160} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill={INK}>DOBÂNDĂ: ?</text></Paper>
    <T x={1400} y={600} s={380} c={GOLD} k={popIn(t - 6, 7)}>?</T>
  </g>
);
export const L26: S = ({ t }) => (   // "statul hotărâse totul": a giant hand moving people like chess pieces
  <g>
    <Fill c="#2A2030" />
    {Array.from({ length: 8 }, (_, r) => Array.from({ length: 14 }, (_, c) => <rect key={`${r}${c}`} x={100 + c * 125} y={420 + r * 60} width={125} height={60} fill={(r + c) % 2 ? '#4A3A2A' : '#C8B080'} opacity={0.8} />))}
    {Array.from({ length: 7 }, (_, i) => <Dot key={i} x={300 + i * 220} y={700} s={2} />)}
    <g transform={`translate(${lerp(1200, 860, easeOut(clamp(t / 30)))} ${lerp(-100, 380, easeOut(clamp(t / 30)))})`}><path d="M -120 -400 L -80 0 L 120 0 L 140 -400 Z" fill="#C8402E" stroke={INK} strokeWidth={8} /><ellipse cx={20} cy={30} rx={130} ry={90} fill="#E8B898" stroke={INK} strokeWidth={8} /></g>
    <T x={960} y={230} s={66} c="#FFF">STATUL HOTĂRA TOT</T>
  </g>
);
export const L27: S = ({ t }) => <NV t={t} pose="think_up" id="nv27" tint="#3A4A7A" x={760} line="DISPERAT" c="#9FE3FF" />;   // "când omul e disperat"
export const L28: S = ({ t }) => (   // "apare mereu cineva": a smiling figure in a doorway full of light, briefcase in hand
  <g>
    <Fill c="#0E0A16" />
    <rect x={760} y={160} width={400} height={700} fill="#FFE2A0" /><circle cx={960} cy={500} r={500} fill="#FFC870" opacity={0.25} filter="url(#gsB48)" style={scr} />
    <path d="M 760 860 L 400 1080 L 1520 1080 L 1160 860 Z" fill="#FFE2A0" opacity={0.15} />
    <Man x={960} feet={860} s={1.35} mood="warm" t={t} g="vote" hat="bowler" e="smug" />
    <rect x={1020} y={700} width={110} height={80} rx={8} fill="#3A2A20" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------- 2. how it started
export const L29: S = ({ t }) => <Chapter t={t} n={2} title="CUM A ÎNCEPUT" p={WM} />;
export const L30: S = ({ t }) => (   // "În aprilie 1992, la Brașov": the mountain over the old town, letters on the slope
  <g>
    <WSky id="l30" p={WM} sun={[1500, 260]} />
    <path d="M -400 800 L 300 300 L 700 180 L 1100 360 L 1500 500 L 2320 800 Z" fill="#4A6A3A" stroke={INK} strokeWidth={6} />
    <T x={760} y={360} s={84} c="#FFF" rot={-6}>BRAȘOV</T>
    <WCity p={WM} base={900} seed="l30" blocks={false} lit={0.2} />
    <T x={1560} y={220} s={58} c={GOLD}>APRILIE 1992</T>
  </g>
);
export const L31: S = ({ t }) => (   // "o firmă mică": a small office door with a brass plaque
  <g>
    <Fill c="#4A3A2E" />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-400} y={80 + i * 90} width={2720} height={5} fill="#000" opacity={0.15} />)}
    <rect x={760} y={180} width={400} height={720} fill="#6A4428" stroke={INK} strokeWidth={10} /><circle cx={1110} cy={560} r={16} fill={GOLD} />
    <g transform={`translate(1360 420) scale(${popIn(t - 4, 6)})`}><rect x={-160} y={-70} width={320} height={140} rx={10} fill="#D8B04A" stroke={INK} strokeWidth={6} /><text y={-6} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill={INK}>CARITAS</text><text y={44} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={32} fill={INK}>SRL</text></g>
  </g>
);
export const L32: S = ({ t }) => (   // "În latină înseamnă iubire, milă, caritate": a dictionary entry with a heart
  <g>
    <Fill c="#2A2420" />
    <Paper x={900} y={500} w={900} h={640} rot={2} lines={0} bg="#F4ECD8"><text x={-380} y={-180} fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={INK}>CARITAS</text><text x={-380} y={-100} fontFamily={FONT.title} fontWeight={700} fontSize={40} fill="#8A6A50">(latină)</text>
      {['iubire', 'milă', 'caritate'].map((w, i) => <text key={i} x={-380} y={20 + i * 90} fontFamily={FONT.title} fontWeight={700} fontSize={64} fill={INK} opacity={clamp((t - 6 - i * 8) / 6)}>{i + 1}. {w}</text>)}</Paper>
    <path d="M 1560 380 C 1500 300 1380 360 1460 460 L 1560 560 L 1660 460 C 1740 360 1620 300 1560 380 Z" fill={RED} stroke={INK} strokeWidth={6} transform={`scale(${popIn(t - 20, 6)})`} style={{ transformOrigin: '1560px 460px' }} />
  </g>
);
export const L33: S = ({ t }) => (   // "Regula era simplă": three numbered steps on a board
  <g>
    <Fill c="#1E2A24" />
    {[['1', 'DEPUI'], ['2', 'AȘTEPȚI'], ['3', 'IEI x8']].map(([n, w], i) => <g key={i} transform={`translate(${420 + i * 540} 500) scale(${popIn(t - i * 8, 6)})`}><circle cy={-140} r={90} fill={i === 2 ? LEU : GOLD} stroke={INK} strokeWidth={8} /><text y={-110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill={INK}>{n}</text><text y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#FFF" stroke={INK} strokeWidth={8} paintOrder="stroke">{w}</text></g>)}
    {[0, 1].map((i) => <path key={i} d={`M ${560 + i * 540} 360 L ${740 + i * 540} 360`} stroke="#FFF" strokeWidth={10} opacity={clamp((t - 10 - i * 8) / 6)} />)}
  </g>
);
export const L34: S = ({ t }) => (   // "intri pe o listă": a long paper list unrolling down a counter
  <g>
    <Fill c="#2A2630" />
    <rect x={500} y={120} width={920} height={60} rx={30} fill="#E8DCC0" stroke={INK} strokeWidth={6} />
    <rect x={560} y={150} width={800} height={lerp(40, 900, easeOut(clamp(t / 30)))} fill="#F4ECD8" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 16 }, (_, i) => (180 + i * 50 < lerp(40, 900, easeOut(clamp(t / 30))) + 150 ? <g key={i}><text x={600} y={210 + i * 50} fontFamily={FONT.title} fontWeight={700} fontSize={32} fill="#6A5A50">{i + 1}.</text><rect x={680} y={190 + i * 50} width={420 + (i * 37) % 200} height={14} fill="#B8A88A" /></g> : null))}
  </g>
);
export const L35: S = ({ t }) => (   // "după vreo trei luni": three month pages fanned with a stopwatch
  <g>
    <Fill c="#1E2232" />
    {['APRILIE', 'MAI', 'IUNIE'].map((m, i) => <Cal key={m} t={t - i * 6} x={560 + i * 400} y={500} day="1" month={m} year="1992" rot={(i - 1) * 8} />)}
    <T x={960} y={220} s={70} c={GOLD}>3 LUNI</T>
  </g>
);
export const L36: S = ({ t }) => (   // "Dai o mie de lei, iei opt mii": one bill becomes eight, fanned
  <g>
    <Fill c="#16261C" />
    <Bill x={460} y={500} s={1.6} />
    <path d="M 760 500 L 980 500" stroke="#FFF" strokeWidth={14} /><path d="M 960 460 L 1020 500 L 960 540 Z" fill="#FFF" />
    {Array.from({ length: 8 }, (_, i) => <Bill key={i} x={1340 + (i - 3.5) * 30} y={500 + Math.abs(i - 3.5) * 12} s={1.1} rot={(i - 3.5) * 9} />).slice(0, Math.max(1, Math.min(8, Math.floor(t / 3))))}
  </g>
);
export const L37: S = ({ t }) => (   // "Dai zece mii, iei optzeci de mii": a counter racing 10.000 -> 80.000
  <g>
    <Fill c="#102018" />{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={random(`c37${i}`) * 1920} cy={random(`d37${i}`) * 1080} r={4} fill={LEU} opacity={0.3} />)}
    <Count t={t} from={10000} to={80000} dur={40} y={520} s={230} c={LEU} post=" LEI" />
  </g>
);
export const L38: S = ({ t }) => (   // "Nicio fabrică, niciun magazin, nicio afacere": three icons crossed out one after another
  <g>
    <Fill c="#2A1E26" />
    {['FABRICĂ', 'MAGAZIN', 'AFACERE'].map((w, i) => <g key={i} transform={`translate(${420 + i * 540} 480)`}><rect x={-180} y={-180} width={360} height={300} rx={20} fill="#3A3048" stroke="#C9A2FF" strokeWidth={4} /><text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill="#FFF">{w}</text><BigX t={t - 6 - i * 10} x={0} y={-50} s={0.4} /></g>)}
  </g>
);
export const L39: S = ({ t }) => (   // "Doar o listă și o promisiune": a handshake glowing gold
  <g>
    <Fill c="#141020" /><circle cx={960} cy={480} r={360} fill={GOLD} opacity={0.2 + 0.05 * Math.sin(t * 0.2)} filter="url(#gsB48)" style={scr} />
    <path d="M 300 560 L 820 500 L 960 460" stroke="#E8B898" strokeWidth={90} strokeLinecap="round" /><path d="M 1620 560 L 1100 500 L 960 460" stroke="#C8946A" strokeWidth={90} strokeLinecap="round" />
    <path d="M 300 560 L 600 525" stroke="#3A5A8A" strokeWidth={110} /><path d="M 1620 560 L 1320 525" stroke="#3A3A44" strokeWidth={110} />
    <T x={960} y={250} s={70} c={GOLD}>O PROMISIUNE</T>
  </g>
);
export const L40: S = ({ t }) => (   // "au intrat câțiva curajoși": three nervous people at the very first window
  <g>
    <Fill c="#2A2030" /><Ghiseu t={t} x={1420} y={520} s={0.8} />
    {[0, 1, 2].map((i) => <Man key={i} x={360 + i * 230} feet={900} s={1.05} mood="warm" t={t + i * 7} g="stand" hat={(['cap', 'bowler', 'none'] as const)[i]} e="scared" />)}
  </g>
);
export const L41: S = ({ t }) => (   // "Și surpriză, au primit banii": a fat envelope torn open, a jaw drop
  <g>
    <Fill c="#2A2418" /><circle cx={960} cy={500} r={500} fill={GOLD} opacity={0.15} filter="url(#gsB48)" style={scr} />
    <Man x={560} feet={1100} s={1.6} mood="warm" t={t} g="shock" hat="cap" e="shock" />
    <g transform="translate(1260 520) rotate(-6)"><rect x={-260} y={-160} width={520} height={320} fill="#E8D8B0" stroke={INK} strokeWidth={8} /><path d="M -260 -160 L 0 30 L 260 -160" stroke={INK} strokeWidth={6} fill="none" /><Stack x={0} y={-150} n={Math.min(10, Math.floor(t / 2))} s={0.8} /></g>
  </g>
);
export const L176: S = ({ t }) => (   // "Fix cum li se promisese": a receipt and the cash side by side, PLĂTIT stamp
  <g>
    <Fill c="#1E2620" />
    <Receipt x={620} y={500} s={1.2} rot={-6} />
    <Stack x={1280} y={640} n={12} s={1.1} />
    <Stamp t={t - 10} x={620} y={420} text="PLĂTIT" rot={-14} size={90} c="#2AA05A" />
  </g>
);
export const L42: S = ({ t }) => (   // "omul ... nu tace": a man shouting from his balcony with a megaphone
  <g>
    <Fill c="#3A4458" />
    <rect x={300} y={100} width={1320} height={980} fill="#5A6474" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 4 }, (_, c) => <rect key={`${r}${c}`} x={380 + c * 320} y={160 + r * 300} width={200} height={140} fill="#2A303A" />))}
    <rect x={640} y={560} width={440} height={60} fill="#4A5464" stroke={INK} strokeWidth={6} />
    <Man x={860} feet={600} s={0.8} mood="warm" t={t} g="point" hat="none" e="happy" />
    <path d="M 920 420 L 1100 360 L 1100 480 Z" fill="#E8E0D0" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${1140 + i * 50} ${380 - i * 20} q 30 40 0 80`} stroke="#FFF" strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 0.5 + i)} />)}
    <T x={1440} y={260} s={80} c={LEU}>x8!!!</T>
  </g>
);
export const L43: S = ({ t }) => (   // "Îi spune vecinului, cumnatului, colegului": whispers passing along a chain of heads
  <g>
    <Fill c="#26202E" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><Man x={220 + i * 300} feet={980} s={1} mood="night" t={t + i * 4} g="stand" hat={(['cap', 'none', 'bowler'] as const)[i % 3]} e={i <= Math.floor(t / 8) ? 'happy' : 'neutral'} flip={i % 2 === 1} />{i < 5 && i <= Math.floor(t / 8) ? <path d={`M ${260 + i * 300} 520 q 70 -60 150 0`} stroke={GOLD} strokeWidth={8} fill="none" strokeDasharray="12 10" /> : null}</g>)}
  </g>
);
export const L44: S = ({ t }) => (   // "jocul se mută la Cluj": a moving truck with CARITAS boxes on a mountain road, CLUJ sign
  <g>
    <WSky id="l44" p={WM} sun={[300, 300]} />
    <path d="M -400 700 L 400 420 L 800 560 L 1300 380 L 2320 700 Z" fill="#6A7A4A" />
    <rect x={-400} y={760} width={2720} height={600} fill="#4A4038" /><path d="M -400 800 L 2320 800" stroke="#F2EEE4" strokeWidth={8} strokeDasharray="60 50" />
    <g transform={`translate(${lerp(-200, 1100, clamp(t / 60))} 760)`}><rect x={-300} y={-220} width={360} height={200} fill="#F2EEE4" stroke={INK} strokeWidth={8} /><text x={-120} y={-100} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={RED}>CARITAS</text><rect x={60} y={-160} width={150} height={140} rx={14} fill="#3A6AA8" stroke={INK} strokeWidth={8} />{[-220, 0, 150].map((x) => <circle key={x} cx={x} cy={-10} r={34} fill="#1A1A1E" stroke="#5A5A6A" strokeWidth={6} />)}</g>
    <g transform="translate(1640 780)"><rect x={-8} y={-260} width={16} height={260} fill="#9A9AA8" /><rect x={-170} y={-360} width={340} height={110} rx={8} fill="#1A5AB0" stroke="#FFF" strokeWidth={6} /><text y={-285} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#FFF">CLUJ</text></g>
  </g>
);
export const L45: S = ({ t }) => (   // "de acolo explodează": fireworks bursting over the Cluj skyline
  <g>
    <WSky id="l45" p={N} stars t={t} /><WCity p={N} base={860} seed="l45" />
    {[[500, 300, LEU], [1000, 220, GOLD], [1450, 320, '#FF6AD8']].map(([x, y, c], i) => { const k = clamp((t - i * 8) / 20); return k > 0 ? <g key={i}>{Array.from({ length: 16 }, (_, j) => { const a = j / 16 * 6.28; return <path key={j} d={`M ${x} ${y} L ${(x as number) + Math.cos(a) * 220 * easeOut(k)} ${(y as number) + Math.sin(a) * 220 * easeOut(k)}`} stroke={c as string} strokeWidth={6} opacity={1 - k * 0.7} />; })}<circle cx={x as number} cy={y as number} r={240 * k} fill={c as string} opacity={0.15} filter="url(#gsB24)" style={scr} /></g> : null; })}
  </g>
);
export const L46: S = ({ t }) => (   // "o familie obișnuită dintr-un bloc din Cluj": a cutaway of a block, one flat lit
  <g>
    <Fill c="#1E2230" />
    <rect x={460} y={60} width={1000} height={1020} fill="#5A6474" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => { const me = r === 2 && c === 1; return <g key={`${r}${c}`}><rect x={500 + c * 320} y={100 + r * 240} width={280} height={200} fill={me ? '#FFD27A' : '#2A303A'} stroke={INK} strokeWidth={4} />{me ? <g>{[0, 1, 2, 3].map((k) => <Dot key={k} x={560 + c * 320 + k * 55} y={280 + r * 240} s={1} c="#3A2A20" rim="#3A2A20" />)}</g> : null}</g>; }))}
    <circle cx={960} cy={680} r={240} fill="#FFC870" opacity={0.25} filter="url(#gsB24)" style={scr} />
  </g>
);
export const L47: S = ({ t }) => (   // "Tata strunjer": dad at a lathe in a factory, sparks flying
  <g>
    <Fill c="#2A2A30" /><rect x={-400} y={800} width={2720} height={400} fill="#1E1E24" />
    <rect x={700} y={560} width={700} height={180} fill="#4A6A7A" stroke={INK} strokeWidth={8} /><circle cx={1100} cy={650} r={60} fill="#8A8A90" stroke={INK} strokeWidth={6} transform={`rotate(${t * 20} 1100 650)`} />
    <Man x={560} feet={900} s={1.25} mood="cold" t={t} g="dig" hat="cap" e="neutral" />
    {Array.from({ length: 10 }, (_, i) => { const q = ((t * 0.1 + i / 10) % 1); return <circle key={i} cx={1100 + q * 200 * Math.cos(i)} cy={650 - q * 160} r={5} fill="#FFC23A" opacity={1 - q} />; })}
    <T x={960} y={240} s={64} c="#FFF">TATA: STRUNGAR</T>
  </g>
);
export const L48: S = ({ t }) => (   // "mama la croitorie": mum at a sewing machine under a lamp
  <g>
    <Fill c="#3A2A30" /><circle cx={960} cy={300} r={400} fill="#FFC870" opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={500} y={720} width={920} height={40} fill="#6A4428" stroke={INK} strokeWidth={6} />
    <g transform="translate(1100 720)"><path d="M -160 0 L -160 -200 L 140 -200 L 140 -120 L -60 -120 L -60 0 Z" fill="#2A2A30" stroke={INK} strokeWidth={6} /><rect x={110} y={-120} width={12} height={Math.abs(Math.sin(t * 0.8)) * 60 + 20} fill="#C8C8D0" /></g>
    <Man x={700} feet={1000} s={1.15} mood="warm" t={t} g="stand" hat="none" e="neutral" />
    <path d="M 860 720 Q 1000 700 1160 720 L 1180 760 L 860 760 Z" fill="#C8402E" />
    <T x={960} y={240} s={64} c="#FFF">MAMA: CROITOREASĂ</T>
  </g>
);
export const L49: S = ({ t }) => (   // "doi copii": two kids at the kitchen table doing homework
  <g>
    <Fill c="#3A3428" /><rect x={300} y={640} width={1320} height={40} fill="#8A6A40" stroke={INK} strokeWidth={6} />
    <Man x={700} feet={900} s={0.75} mood="warm" t={t} g="stand" hat="none" e="happy" /><Man x={1220} feet={900} s={0.7} mood="warm" t={t + 9} g="point" hat="cap" e="neutral" flip />
    <Paper x={960} y={600} w={260} h={70} lines={0} rot={-4} />
    <T x={960} y={240} s={64} c="#FFF">DOI COPII</T>
  </g>
);
export const L50: S = ({ t }) => (   // "un salariu care nu ajunge": an open, almost empty fridge
  <g>
    <Fill c="#2A2E36" />
    <g transform="translate(960 520)"><rect x={-260} y={-420} width={520} height={820} rx={24} fill="#E8EEF2" stroke={INK} strokeWidth={8} /><rect x={-230} y={-390} width={460} height={760} fill="#BFD8E8" />{[0, 1, 2].map((i) => <rect key={i} x={-230} y={-200 + i * 220} width={460} height={10} fill="#9AB8C8" />)}<rect x={-60} y={-90} width={120} height={70} rx={10} fill="#F2E6C8" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-300} r={300} fill="#DFF6FF" opacity={0.3} filter="url(#gsB24)" style={scr} /></g>
    <T x={1500} y={300} s={64} c={GOLD}>SALARIU: 0</T>
  </g>
);
export const L51: S = ({ t }) => (   // "Vecinul de la etajul patru vine într-o seară": the neighbour at the door with a thick wad
  <g>
    <Fill c="#2A2230" /><rect x={-400} y={880} width={2720} height={300} fill="#3A2E2A" />
    <rect x={560} y={140} width={520} height={760} fill="#FFE2A0" opacity={0.9} /><rect x={540} y={120} width={560} height={780} fill="none" stroke="#6A4428" strokeWidth={30} />
    <Man x={820} feet={900} s={1.4} mood="warm" t={t} g="vote" hat="bowler" e="smug" />
    <Stack x={960} y={460} n={8} s={0.6} />
    <T x={1460} y={240} s={60} c={GOLD}>ETAJUL 4</T>
  </g>
);
export const L52: S = ({ t }) => (   // "a băgat la Caritas și a primit de opt ori": he fans the money like a hand of cards
  <g>
    <Fill c="#1A2A1E" /><circle cx={960} cy={480} r={420} fill={LEU} opacity={0.15} filter="url(#gsB48)" style={scr} />
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(960 760) rotate(${(i - 3.5) * 14 * easeOut(clamp(t / 14))})`}><Bill x={0} y={-320} s={1.1} rot={90} /></g>)}
    <path d="M 820 760 L 1100 760 L 1060 1000 L 860 1000 Z" fill="#E8B898" stroke={INK} strokeWidth={6} />
  </g>
);
export const L53: S = ({ t }) => (   // "A doua zi dimineață ... banii puși deoparte pentru frigider": a jar labelled FRIGIDER emptied at sunrise
  <g>
    <WSky id="l53" p={WM} sun={[300, 520]} />
    <rect x={-400} y={700} width={2720} height={500} fill="#5A3A24" />
    <g transform={`translate(1000 600) rotate(${lerp(0, -40, clamp(t / 30))})`}><rect x={-140} y={-240} width={280} height={300} rx={30} fill="#BFE0E8" opacity={0.55} stroke="#E8F4F0" strokeWidth={8} /><rect x={-110} y={-140} width={220} height={70} fill="#F2EEE4" stroke={INK} strokeWidth={4} /><text y={-92} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={INK}>FRIGIDER</text><Stack x={0} y={20} n={Math.max(0, 6 - Math.floor(t / 6))} s={0.6} /></g>
    <path d="M 520 1080 L 820 700" stroke="#E8B898" strokeWidth={80} strokeLinecap="round" />
  </g>
);
export const L54: S = ({ t }) => (   // "se duce la coadă": the family joins the tail of the queue at dawn, from behind
  <g>
    <WSky id="l54" p={G} sun={[1500, 620]} />
    <WGround p={G} y={760} />
    <Crowd mood="cold" t={t} n={16} x0={800} x1={1800} feet={780} s={0.45} seed={8} />
    {[0, 1, 2, 3].map((i) => <Man key={i} x={lerp(160, 520, clamp(t / 50)) + i * 120} feet={980} s={[1.2, 1.15, 0.7, 0.65][i]} mood="cold" t={t + i * 5} g="stand" hat="none" e="neutral" flip />)}
  </g>
);

// ---------------------------------------------------------------- 3. the madness
export const L55: S = ({ t }) => <Chapter t={t} n={3} title="NEBUNIA" p={N} />;
export const L56: S = ({ t }) => (   // "Primăria Clujului de atunci": the city hall facade with flags at night
  <g>
    <WSky id="l56" p={N} stars t={t} />
    <g transform="translate(960 860)"><rect x={-700} y={-520} width={1400} height={520} fill="#3A2E4A" stroke="#C9A2FF" strokeWidth={4} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-640 + i * 150} y={-460} width={90} height={160} rx={44} fill="#FFD27A" opacity={0.75} />)}<path d="M -760 -520 L 0 -720 L 760 -520 Z" fill="#2A2040" stroke="#C9A2FF" strokeWidth={4} /><rect x={-120} y={-260} width={240} height={260} fill="#1A1424" />
      {[-500, 500].map((x) => <g key={x}><rect x={x - 4} y={-900} width={8} height={380} fill="#AAA" /><rect x={x} y={-900} width={140} height={90} fill="#2A55B8" /><rect x={x + 46} y={-900} width={48} height={90} fill="#FFD23F" /><rect x={x + 94} y={-900} width={46} height={90} fill={RED} /></g>)}</g>
    <T x={960} y={230} s={64} c="#FFF">PRIMĂRIA</T>
  </g>
);
export const L57: S = ({ t }) => (   // "i-a dat spațiu chiar în clădiri ale orașului": a CARITAS banner unrolling on an official building
  <g>
    <Fill c="#2A2440" /><rect x={260} y={100} width={1400} height={1000} fill="#4A3E5A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}${c}`} x={330 + c * 220} y={160 + r * 280} width={120} height={180} rx={60} fill="#2A2238" />))}
    <rect x={560} y={240} width={800} height={lerp(0, 520, easeOut(clamp(t / 16)))} fill={RED} stroke={INK} strokeWidth={6} />
    {t > 12 ? <text x={960} y={560} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={120} fill="#FFF">CARITAS</text> : null}
  </g>
);
export const L58: S = ({ t }) => (   // "ștampila de încredere": a giant official round seal pressing onto paper
  <g>
    <Fill c="#2A2420" /><Paper x={960} y={560} w={900} h={560} rot={-2} lines={7} />
    <g transform={`translate(960 ${lerp(-200, 520, easeIn3(clamp(t / 10)))})`}><circle r={190} fill="none" stroke="#3A5AC8" strokeWidth={18} opacity={0.9} /><circle r={150} fill="none" stroke="#3A5AC8" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#3A5AC8">DE ÎNCREDERE</text></g>
  </g>
);
const easeIn3 = (x: number) => x * x * x;
export const L59: S = ({ t }) => (   // "Din vara lui '93, oricine din țară": arrows from every region converge on Cluj
  <g>
    <Fill c="#141028" />
    <Map k={1}>
      {[[360, 600], [520, 760], [900, 780], [1200, 720], [1400, 520], [1260, 300], [980, 190], [700, 180]].map(([x, y], i) => { const k = easeOut(clamp((t - i * 3) / 20)); return <path key={i} d={`M ${x} ${y} L ${lerp(x, CLUJ[0], k)} ${lerp(y, CLUJ[1], k)}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />; })}
      <circle cx={CLUJ[0]} cy={CLUJ[1]} r={30} fill={RED} stroke="#FFF" strokeWidth={6} />
    </Map>
    <T x={1500} y={230} s={64} c={GOLD}>VARA LUI '93</T>
  </g>
);
export const L60: S = ({ t }) => (   // "Și a intrat oricine": double doors burst open, a crowd pours in
  <g>
    <Fill c="#1A1424" />
    <rect x={560} y={120} width={800} height={800} fill="#FFE2A0" /><circle cx={960} cy={500} r={500} fill="#FFC870" opacity={0.3} filter="url(#gsB48)" style={scr} />
    <g transform={`translate(560 120) scale(${1 - easeOut(clamp(t / 8))} 1)`}><rect width={400} height={800} fill="#6A4428" stroke={INK} strokeWidth={8} /></g>
    <g transform={`translate(1360 120) scale(${-(1 - easeOut(clamp(t / 8)))} 1)`}><rect width={400} height={800} fill="#6A4428" stroke={INK} strokeWidth={8} /></g>
    <Crowd mood="night" t={t} n={7} x0={300} x1={1620} feet={lerp(1300, 980, easeOut(clamp((t - 6) / 20)))} s={1.2} seed={11} flip={false} e="happy" />
  </g>
);
export const L61: S = ({ t }) => (   // "Cozi": bird's-eye, a queue of heads snaking around city blocks
  <g>
    <Fill c="#1A1A2E" />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}${c}`} x={60 + c * 310} y={60 + r * 260} width={230} height={180} rx={10} fill="#2A2A44" />))}
    {Array.from({ length: 120 }, (_, i) => { const q = i / 120; if (q > t / 50) return null; const x = 160 + Math.sin(q * 9) * 0 + q * 1600, y = 240 + Math.sin(q * 6.28 * 2) * 260 + 260; return <circle key={i} cx={x} cy={y} r={11} fill="#140E20" stroke="#C9A2FF" strokeWidth={2} />; })}
  </g>
);
export const L62: S = ({ t }) => (   // "de la Sala Sporturilor": the sports hall roof at night, floodlights, CARITAS letters
  <g>
    <WSky id="l62" p={N} stars t={t} />
    <path d="M 160 860 L 160 520 Q 960 240 1760 520 L 1760 860 Z" fill="#3A3058" stroke="#C9A2FF" strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={260 + i * 150} y={600} width={90} height={200} fill="#FFD27A" opacity={0.7} />)}
    {[300, 1620].map((x) => <g key={x}><rect x={x - 6} y={280} width={12} height={580} fill="#2A2A30" /><path d={`M ${x} 290 L ${x - 300} 860 L ${x + 300} 860 Z`} fill="#FFF2C8" opacity={0.1} filter="url(#gsB12)" style={scr} /></g>)}
    <T x={960} y={420} s={86} c={GOLD}>SALA SPORTURILOR</T>
    <WGround p={N} y={860} />
  </g>
);
export const L63: S = ({ t }) => (   // "Oameni care dormeau pe trotuar, pe cartoane": cardboard beds along a wall under a lamp
  <g>
    <Fill c="#1A1428" /><rect x={-400} y={200} width={2720} height={620} fill="#2E2440" />
    <WLamp x={960} base={820} t={t} />
    <rect x={-400} y={820} width={2720} height={400} fill="#3A3448" />
    {[260, 720, 1200, 1660].map((x, i) => <g key={i}><rect x={x - 200} y={830} width={400} height={30} fill="#B08A5A" stroke={INK} strokeWidth={4} /><path d={`M ${x - 180} 830 Q ${x - 160} ${760 - Math.sin(t * 0.1 + i) * 6} ${x} 770 Q ${x + 160} ${760 + Math.sin(t * 0.1 + i) * 6} ${x + 180} 830 Z`} fill={['#8A4A5A', '#4A6A8A', '#6A7A3A', '#7A5A3A'][i]} stroke={INK} strokeWidth={5} /><circle cx={x - 190} cy={800} r={30} fill="#140E20" stroke="#C9A2FF" strokeWidth={3} /></g>)}
    {[0, 1, 2].map((i) => <T key={i} x={400 + i * 560} y={650 - ((t + i * 20) % 60)} s={60} c="#EAF2FF">z</T>)}
  </g>
);
export const L64: S = ({ t }) => (   // "veneau trenuri întregi": a packed train crossing a bridge over a river
  <g>
    <WSky id="l64" p={PAL.warm} sun={[1700, 260]} />
    <rect x={-400} y={820} width={2720} height={400} fill="#3A6A8A" />
    <rect x={-400} y={740} width={2720} height={30} fill="#5A4A3A" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i * 240 - 100} 770 L ${i * 240 + 20} 900 L ${i * 240 + 140} 770`} stroke="#5A4A3A" strokeWidth={14} fill="none" />)}
    <Train x={lerp(1900, -1400, clamp(t / 120))} y={740} t={t} />
  </g>
);
export const L65: S = ({ t }) => (   // "din Moldova, din Oltenia, din Banat": region names pop on the map with lines to Cluj
  <g>
    <Fill c="#141028" />
    <Map k={1}>
      {[['MOLDOVA', 1240, 360, 'Moldova'], ['OLTENIA', 640, 720, 'Oltenia'], ['BANAT', 400, 560, 'Banat']].map(([n, x, y], i) => { const k = popIn(t - i * 12, 6); return k > 0 ? <g key={i}><path d={`M ${x} ${y} L ${CLUJ[0]} ${CLUJ[1]}`} stroke={GOLD} strokeWidth={6} strokeDasharray="14 10" /><T x={x as number} y={y as number} s={54} c={GOLD} k={k}>{n}</T></g> : null; })}
      <circle cx={CLUJ[0]} cy={CLUJ[1]} r={26} fill={RED} stroke="#FFF" strokeWidth={5} />
    </Map>
  </g>
);
export const L66: S = ({ t }) => (   // "cu banii cusuți în căptușeala hainei": a needle sewing a banknote into a coat lining
  <g>
    <Fill c="#2A2030" />
    <rect x={300} y={160} width={1320} height={800} rx={40} fill="#5A4A6A" stroke={INK} strokeWidth={8} /><rect x={420} y={260} width={1080} height={600} rx={20} fill="#8A3A4A" />
    <Bill x={960} y={560} s={2} rot={-4} />
    <path d={`M 700 480 ${Array.from({ length: 12 }, (_, i) => `L ${700 + i * 45} ${i % 2 ? 470 : 650}`).slice(0, Math.max(1, Math.floor(t / 3))).join(' ')}`} stroke="#F2EEE4" strokeWidth={6} fill="none" />
    <g transform={`translate(${700 + Math.min(11, Math.floor(t / 3)) * 45} 470) rotate(-40)`}><rect x={-6} y={-200} width={12} height={200} fill="#C8C8D0" /></g>
  </g>
);
export const L67: S = ({ t }) => (   // "Unii și-au vândut apartamentul": a VÂND sign hung on a block balcony
  <g>
    <WSky id="l67" p={G} />
    <rect x={460} y={80} width={1000} height={1000} fill="#5A6474" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 4 }, (_, r) => <rect key={r} x={520} y={180 + r * 220} width={880} height={50} fill="#4A5464" stroke={INK} strokeWidth={5} />)}
    <g transform={`translate(960 ${lerp(-100, 540, easeOut(clamp(t / 12)))}) rotate(${Math.sin(t * 0.2) * 3})`}><rect x={-260} y={-80} width={520} height={160} fill={GOLD} stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill={INK}>VÂND AP.</text></g>
  </g>
);
export const L68: S = ({ t }) => (   // "mașina": a little car with a FOR SALE paper on the windshield
  <g><WSky id="l68" p={G} /><WGround p={G} y={820} /><Car x={960} y={900} s={1.6} c="#C8402E" /><Paper x={960} y={640} w={300} h={120} lines={0} title="DE VÂNZARE" tc={RED} rot={-6} /></g>
);
export const L69: S = ({ t }) => (   // "pământul": a field with a stake sign
  <g>
    <WSky id="l69" p={WM} sun={[1600, 300]} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -400 ${700 + i * 60} L 2320 ${680 + i * 60}`} stroke="#6A4A2A" strokeWidth={30} />)}
    <rect x={-400} y={680} width={2720} height={20} fill="#8A6A3A" />
    <g transform="translate(960 760)"><rect x={-10} y={-300} width={20} height={300} fill="#6A4428" /><rect x={-200} y={-380} width={400} height={120} fill="#F2EEE4" stroke={INK} strokeWidth={6} /><text y={-300} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={RED}>VÂND TEREN</text></g>
  </g>
);
export const L70: S = ({ t }) => (   // "chiar vaca": the cow in a farmyard, DE VÂNZARE tag
  <g><WSky id="l70" p={WM} sun={[300, 260]} /><rect x={-400} y={780} width={2720} height={600} fill="#5A7A3A" /><Cow x={1060} y={860} s={1.25} tag /><T x={960} y={240} s={80} c={GOLD} k={popIn(t - 4, 6)}>ȘI VACA!</T></g>
);
export const L71: S = ({ t }) => (   // "Totul ca să bage mai mult în joc": hands stuffing bills into a slot in a wall
  <g>
    <Fill c="#241A30" /><rect x={-400} y={-400} width={2720} height={1880} fill="#3A2E4A" />
    <rect x={760} y={420} width={400} height={60} rx={20} fill="#0A0612" stroke="#C9A2FF" strokeWidth={6} />
    {Array.from({ length: 5 }, (_, i) => { const k = ((t * 0.04 + i / 5) % 1); return <g key={i} transform={`translate(${lerp(300 + i * 300, 960, k)} ${lerp(900, 450, k)}) rotate(${(1 - k) * 40})`} opacity={1 - k * 0.6}><Bill x={0} y={0} s={0.8} /></g>; })}
    <T x={960} y={220} s={70} c={GOLD}>MAI MULT!</T>
  </g>
);
export const L72: S = ({ t }) => (   // "o treime din toți banii României": a pie chart, one third glowing gold
  <g>
    <Fill c="#16141E" />
    <g transform="translate(760 500)"><circle r={330} fill="#3A3448" stroke={INK} strokeWidth={8} /><path d={`M 0 0 L 0 -330 A 330 330 0 0 1 ${330 * Math.sin(2.094 * easeOut(clamp(t / 20)))} ${-330 * Math.cos(2.094 * easeOut(clamp(t / 20)))} Z`} fill={GOLD} stroke={INK} strokeWidth={8} /></g>
    <T x={1440} y={460} s={150} c={GOLD}>1/3</T><T x={1440} y={580} s={48} c="#FFF">DIN BANII ȚĂRII</T>
  </g>
);
export const L73: S = ({ t }) => (   // "Ziarele scriau despre Caritas": a fan of newspaper front pages
  <g>
    <Fill c="#2A2620" />
    {['CARITAS!', 'COZI LA CLUJ', 'x8 ÎN 3 LUNI'].map((h, i) => <Paper key={i} x={560 + i * 400} y={520 + (i % 2) * 40} w={460} h={620} rot={(i - 1) * 9} title={h} tc={i === 0 ? RED : INK} lines={9} k={popIn(t - i * 6, 6)} />)}
  </g>
);
export const L74: S = ({ t }) => (   // "mai mult decât despre guvern": a tiny 'guvern' column next to a giant Caritas headline
  <g>
    <Fill c="#241E1A" />
    <Paper x={960} y={520} w={1100} h={800} rot={-1} lines={0}><text y={-200} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill={RED}>CARITAS</text>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-480} y={-90 + i * 40} width={700} height={14} fill="#B8A88A" />)}<rect x={300} y={160} width={200} height={130} fill="#E8E0D0" stroke={INK} strokeWidth={3} /><text x={400} y={200} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={22} fill={INK}>guvern</text></Paper>
  </g>
);
export const L75: S = ({ t }) => (   // "calcule pe șervețele": napkin maths in pen
  <g>
    <Fill c="#3A2A20" /><circle cx={960} cy={520} r={430} fill="#F4F0E8" stroke="#D8D0C0" strokeWidth={10} />
    {['1.000 x 8 = 8.000', '8.000 x 8 = 64.000', '64.000 x 8 = ???'].map((l, i) => <text key={i} x={960} y={420 + i * 110} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={64} fill="#3A5AC8" opacity={clamp((t - i * 10) / 6)}>{l}</text>)}
  </g>
);
export const L76: S = ({ t }) => (   // "la Crăciun sunt milionar": a Christmas tree hung with banknotes
  <g>
    <Fill c="#1A1430" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={random(`sn${i}`) * 1920} cy={((t * 3 + random(`sy${i}`) * 1100) % 1100)} r={4} fill="#FFF" opacity={0.6} />)}
    <path d="M 960 120 L 1260 500 L 1120 500 L 1380 860 L 540 860 L 800 500 L 660 500 Z" fill="#2A6A3A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 9 }, (_, i) => <Bill key={i} x={760 + (i % 3) * 200} y={420 + Math.floor(i / 3) * 150} s={0.4} rot={(i - 4) * 10} />)}
    <path d="M 960 70 l 20 40 l 44 4 l -34 28 l 10 44 l -40 -24 l -40 24 l 10 -44 l -34 -28 l 44 -4 Z" fill={GOLD} />
    <T x={1580} y={300} s={64} c={GOLD}>MILIONAR!</T>
  </g>
);
export const L77: S = ({ t }) => (   // "meserii noi: oameni care stăteau la coadă pentru alții": a man in the queue with a cardboard sign
  <g>
    <WSky id="l77" p={N} stars t={t} /><WGround p={N} y={860} />
    <Crowd mood="night" t={t} n={6} x0={1100} x1={1880} feet={900} s={0.9} seed={12} />
    <Man x={620} feet={960} s={1.3} mood="night" t={t} g="vote" hat="cap" e="smug" />
    <Paper x={620} y={330} w={560} h={190} rot={-4} lines={0} title="STAU LA COADĂ" tc={INK}><text y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={RED}>PENTRU TINE: 500 LEI</text></Paper>
  </g>
);
export const L78: S = ({ t }) => (   // "sau care vindeau locuri pe listă": a hand slipping a list ticket from under a coat
  <g>
    <Fill c="#1E1A28" />
    <path d="M 200 300 L 900 260 L 1000 900 L 300 900 Z" fill="#2A2238" stroke="#C9A2FF" strokeWidth={4} />
    <g transform={`translate(${lerp(800, 1100, easeOut(clamp(t / 16)))} 560) rotate(-8)`}><rect x={-160} y={-90} width={320} height={180} fill="#F2E6C8" stroke={INK} strokeWidth={6} /><text y={-10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={INK}>LOC Nr. 12</text><text y={50} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={32} fill={RED}>PE LISTĂ</text></g>
    <path d="M 1500 1080 L 1250 620" stroke="#E8B898" strokeWidth={80} strokeLinecap="round" />
  </g>
);
export const L79: S = ({ t }) => (   // "taximetriștii făceau curse non-stop": a row of taxis with lit roof signs at night
  <g>
    <WSky id="l79" p={N} /><WCity p={N} base={760} seed="l79" />
    <WGround p={N} y={820} />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${((i * 520 + t * 12) % 2600) - 300} 900)`}><Car x={0} y={0} s={1.1} c="#E8C23A" /><rect x={-50} y={-230} width={100} height={40} rx={8} fill="#FFF2A0" stroke={INK} strokeWidth={4} /><text y={-200} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={26} fill={INK}>TAXI</text></g>)}
  </g>
);
export const L80: S = ({ t }) => (   // "Hotelurile erau pline": a hotel entrance with a COMPLET sign
  <g>
    <Fill c="#241A2E" /><rect x={460} y={100} width={1000} height={980} fill="#4A3A5A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => <rect key={`${r}${c}`} x={520 + c * 190} y={180 + r * 170} width={120} height={110} fill="#FFD27A" opacity={0.9} />))}
    <rect x={560} y={60} width={800} height={100} rx={10} fill="#1A1424" stroke={GOLD} strokeWidth={6} /><text x={960} y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={64} fill={GOLD}>HOTEL</text>
    <Stamp t={t - 6} x={960} y={600} text="COMPLET" rot={-8} size={110} />
  </g>
);
export const L81: S = ({ t }) => (   // "Orașul trăia din joc": the whole skyline glowing money-green
  <g>
    <WSky id="l81" p={{ ...N, sky: ['#08140C', '#2A6A3A'] }} stars t={t} /><WCity p={{ ...N, far: '#1E4A2A', mid: '#163A20', near: '#0E2A16', win: '#9AF0A0' }} base={900} seed="l81" lit={0.55} />
    <circle cx={960} cy={700} r={700} fill={LEU} opacity={0.15} filter="url(#gsB48)" style={scr} />
    <MoneyRain t={t} n={12} seed="l81" ground={1400} />
  </g>
);
export const L82: S = ({ t }) => <NV t={t} pose="shrug2" id="nv82" tint="#6A3A7A" x={1200} line="CE FĂCEA LUMEA?" />;   // "Și știi ce făcea lumea?"
export const L83: S = ({ t }) => (   // "Verifica ceva? Întreba cineva?": a dusty magnifying glass and a closed rulebook nobody opened
  <g>
    <Fill c="#2A2420" /><rect x={-400} y={680} width={2720} height={500} fill="#5A3A24" />
    <Paper x={800} y={560} w={520} h={300} rot={-4} title="REGULAMENT" lines={3} />
    <g transform="translate(1300 560) rotate(30)"><circle r={130} fill="#CFE8F0" opacity={0.4} stroke="#8A6A40" strokeWidth={18} /><rect x={-14} y={130} width={28} height={200} fill="#6A4428" /></g>
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={600 + random(`du${i}`) * 900} cy={400 + random(`dv${i}`) * 300} r={3} fill="#D8C8A8" opacity={0.6} />)}
    <T x={960} y={240} s={64} c="#FFF">NIMENI NU VERIFICA</T>
  </g>
);
export const L84: S = ({ t }) => (   // "Nu, boule!": Nea Vasile points straight at you, in front of the queue
  <g>
    <WSky id="l84" p={N} stars t={t} /><WCity p={N} base={760} seed="l84" /><WGround p={N} y={800} />
    <Crowd mood="night" t={t} n={14} x0={-40} x1={1960} feet={800} s={0.42} seed={13} />
    <Mascot pose="point" t={t} x={960} bottom={1000} height={820} />
    <Head t={t + 2} text="NU, BOULE!" c={RED} y={240} s={110} />
  </g>
);
export const L85: S = ({ t }) => (   // "cât mai pot să bag?": a man smashing his piggy bank, coins flying
  <g>
    <Fill c="#2A1E2E" />
    <g transform="translate(960 640)">{t < 10 ? <g><ellipse rx={220} ry={160} fill="#F2A0B0" stroke={INK} strokeWidth={8} /><circle cx={160} cy={-40} r={14} fill={INK} /><rect x={-40} y={-170} width={80} height={14} fill={INK} /></g> : Array.from({ length: 8 }, (_, i) => <path key={i} d="M 0 0 L 80 -30 L 60 50 Z" fill="#F2A0B0" stroke={INK} strokeWidth={6} transform={`translate(${Math.cos(i) * (t - 10) * 14} ${Math.sin(i) * (t - 10) * 10}) rotate(${i * 45 + t * 5})`} />)}</g>
    {t >= 10 ? Array.from({ length: 12 }, (_, i) => <circle key={i} cx={960 + Math.cos(i * 0.6) * (t - 10) * 22} cy={640 - Math.sin(i * 0.5) * (t - 10) * 14 + (t - 10) * (t - 10) * 0.4} r={18} fill={GOLD} stroke={INK} strokeWidth={4} />) : null}
    <g transform={`translate(1300 ${t < 10 ? 360 - t * 20 : 600}) rotate(${t < 10 ? -30 : 20})`}><rect x={-20} y={-160} width={40} height={220} fill="#6A4428" /><rect x={-80} y={-220} width={160} height={80} rx={10} fill="#5A5A6A" stroke={INK} strokeWidth={6} /></g>
  </g>
);
