import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import {
  T, Head, GOLD, RED, BONE, Fill, Back, Hills, Label, Count, Speech, popIn, clamp, lerp, easeOut, INK, XOut, CalPage,
  Coin, Man, pStand, pTalk, pPoint, pRaise, pShrug, pOffer, pHoldOut, pSit, pBend, pCross, pScratch, pRead, pCheer, pWave, pFacepalm, pStir, pKnead, pThrow, walkX, ease,
  PINK, SAP, CHICLE, WAX, MINT, LEMON, Bg, Glow, Spot, Motes, Stamp, Tag, Arrow, Year, Ripple, Tree, Bottle, Crate, Counter2, Shelf, Window, Planks, Desk, Storefront, StreetLamp, Cobbles, Brownstones, Horse, Carriage, Train, Factory, Leg, Check, Cross, Shadow, Paper, Card, Frame, Ball, Block, Stick, Pack, Soap, Can, Envelope, Ledger, Clock, Chapter, Wrapper,
} from './kit';

// Shots G204-G266: Adams New York No. 1, the gum machine, Black Jack, Tutti-Frutti vending machines,
// American Chicle, Santa Anna's end, the dentist Semple, and William Wrigley Jr. (soap, baking powder, gum,
// advertising, the phone-book mailing, the Cubs, Catalina Island and Wrigley Field).
type S = React.FC<ShotProps>;
const s = (t: number) => t / 30;

const Kitchen: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#3A2A20" b="#100A06" />
    <Window x={1500} y={140} w={260} h={320} c="#1A2440" />
    <Glow x={960} y={300} r={420} c="#FFC870" o={0.3} />
    <rect x={-400} y={700} width={2800} height={600} fill="#2A1C12" />
    <rect x={300} y={680} width={1320} height={30} fill="#6A4428" stroke={INK} strokeWidth={4} />
  </g>
);
const Platform: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Back id={id} t={t} top="#7A8AA0" mid="#E0D8C8" hz={700} lx={300} ly={180} lc="#FFF" />
    <Brownstones base={700} t={t} c="#5A4A44" lit="#E8D8B0" seed={id} />
    <rect x={-400} y={540} width={2800} height={40} fill="#3A3A44" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 180} 580 L ${i * 180 + 90} 640 L ${i * 180 + 180} 580`} stroke="#3A3A44" strokeWidth={8} fill="none" />)}
    <rect x={-400} y={800} width={2800} height={60} fill="#6A5A4A" stroke={INK} strokeWidth={4} />
    <rect x={-400} y={860} width={2800} height={500} fill="#3A3030" />
    {[200, 900, 1600].map((x) => <rect key={x} x={x} y={300} width={24} height={500} fill="#3A3A44" />)}
    <rect x={-400} y={290} width={2800} height={30} fill="#3A3A44" />
  </g>
);
const Vending: React.FC<{ x: number; base: number; s?: number; t?: number; out?: number }> = ({ x, base, s: sc = 1, t = 0, out = 0 }) => (
  <g transform={`translate(${x} ${base}) scale(${sc})`}>
    <rect x={-90} y={-420} width={180} height={420} rx={14} fill="#8A2A2A" stroke={INK} strokeWidth={6} />
    <path d="M -90 -420 Q 0 -480 90 -420 Z" fill="#6A1A1A" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-380} width={120} height={150} fill="#F4E8C4" stroke={INK} strokeWidth={4} />
    <text y={-330} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={20} fill="#8A2A2A">TUTTI-</text>
    <text y={-300} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={20} fill="#8A2A2A">FRUTTI</text>
    <text y={-255} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={26} fill="#2A2A2A">1¢</text>
    <rect x={-20} y={-200} width={40} height={10} rx={4} fill="#1A1A1A" />
    <rect x={-50} y={-140} width={100} height={40} rx={6} fill="#2A1A1A" />
    {out > 0 ? <rect x={-26} y={-130 + out * 30} width={52} height={16} fill={PINK} stroke={INK} strokeWidth={2} /> : null}
    <circle cx={60} cy={-170} r={16} fill={GOLD} stroke={INK} strokeWidth={4} />
    <rect x={-70} y={-60} width={140} height={60} fill="#6A1A1A" />
  </g>
);
const Office: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#4A3A2C" b="#140E0A" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#4A3020" />
    <Window x={1400} y={140} w={360} h={400} c="#B8C8D8" />
    <rect x={-400} y={820} width={2800} height={500} fill="#2A1C12" />
  </g>
);
const Chicago: React.FC<{ t: number; id: string; night?: boolean }> = ({ t, id, night }) => (
  <g>
    <Back id={id} t={t} top={night ? '#0E1022' : '#7A8AA0'} mid={night ? '#3A2A4A' : '#E0D0B8'} hz={720} lx={1500} ly={200} lc={night ? '#DDE4FF' : '#FFF8E0'} sun={!night} moon={night} stars={night} />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 120 - 60} y={720 - 160 - (i * 47) % 200} width={110} height={160 + (i * 47) % 200} fill={night ? '#1A1624' : '#5A5050'} stroke={night ? '#0A080E' : '#3A3030'} strokeWidth={3} />)}
    {Array.from({ length: 5 }, (_, i) => { const k = ((t + i * 20) % 100) / 100; return <circle key={i} cx={200 + i * 380 + k * 80} cy={480 - k * 300} r={30 + k * 60} fill="#5A5050" opacity={(1 - k) * 0.3} filter="url(#gsB6)" />; })}
  </g>
);

export const G204: S = ({ t }) => (   // they wrap the balls in colored paper
  <g>
    <Kitchen t={t} id="g204" />
    {Array.from({ length: 12 }, (_, i) => { const k = clamp((t - i * 4) / 8); return <g key={i} transform={`translate(${500 + (i % 6) * 150} ${640 - Math.floor(i / 6) * 70})`}>{k < 1 ? <circle r={24} fill="#A8A498" stroke="#5A5650" strokeWidth={3} /> : <path d="M -30 -18 L 30 -18 L 30 18 L -30 18 Z M -30 -18 L -46 -30 M -30 18 L -46 30 M 30 -18 L 46 -30 M 30 18 L 46 30" fill={['#C83A3A', '#3A6AC8', '#E8C83A'][i % 3]} stroke={INK} strokeWidth={3} />}</g>; })}
    <Man who="adamsSon" x={1400} floor={900} t={t} s={1.3} dir={-1} pose={pKnead(s(t))} face="happy" />
  </g>
);
export const G205: S = ({ t }) => (   // the box label: ADAMS NEW YORK No. 1
  <g>
    <Bg id="g205" a="#2A2A3A" b="#0A0A12" />
    <g transform={`translate(960 520) rotate(-3) scale(${popIn(t, 8)})`}>
      <rect x={-540} y={-280} width={1080} height={560} rx={16} fill="#F0E4C4" stroke="#2A2A3A" strokeWidth={10} />
      <rect x={-500} y={-240} width={1000} height={480} rx={8} fill="none" stroke="#3A5A8A" strokeWidth={6} />
      <text y={-110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#3A5A8A">ADAMS</text>
      <text y={10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill="#8A2A2A">NEW YORK No. 1</text>
      <text y={110} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={44} fill="#2A2A3A">SNAPPING &amp; STRETCHING</text>
      <text y={180} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={36} fill="#5A5A6A">CHEWING GUM</text>
    </g>
  </g>
);
export const G206: S = ({ t }) => {   // a coin and a gum ball on a scale: 1 cent
  const tilt = 6 * Math.sin(t * 0.1) * (1 - clamp(t / 40));
  return (
    <g>
      <Bg id="g206" a="#3A2A1A" b="#120A06" />
      <rect x={940} y={340} width={40} height={460} fill="#B8862A" stroke={INK} strokeWidth={5} /><rect x={780} y={780} width={360} height={40} rx={10} fill="#B8862A" stroke={INK} strokeWidth={5} />
      <g transform={`translate(960 340) rotate(${tilt})`}><rect x={-420} y={-12} width={840} height={24} rx={10} fill="#D8A83A" stroke={INK} strokeWidth={5} />
        {[-380, 380].map((x, i) => <g key={x}><line x1={x} y1={0} x2={x - 100} y2={200} stroke="#B8862A" strokeWidth={4} /><line x1={x} y1={0} x2={x + 100} y2={200} stroke="#B8862A" strokeWidth={4} /><path d={`M ${x - 140} 200 Q ${x} 270 ${x + 140} 200 Z`} fill="#D8A83A" stroke={INK} strokeWidth={5} />{i ? <Coin x={x} y={180} s={0.9} /> : <Ball x={x} y={170} r={40} c="#C83A3A" />}</g>)}
      </g>
      <T x={430} y={480} s={120} c={GOLD} k={popIn(t - 10, 6)}>1¢</T>
    </g>
  );
};
export const G207: S = ({ t }) => (   // the drugstore shelf is empty, SOLD OUT
  <g>
    <Bg id="g207" a="#6A4A30" b="#2A1A10" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#5A3A24" />
    {[300, 560].map((y) => <rect key={y} x={300} y={y} width={1320} height={24} fill="#6A4428" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${360 + i * 220} ${540} l 30 -10 l 10 10`} stroke="#8A6A48" strokeWidth={3} fill="none" />)}
    <Stamp t={t - 6} x={960} y={420} text="SOLD OUT" c={RED} s={140} rot={-8} />
  </g>
);
export const G208: S = ({ t }) => (   // a patent paper with a gum machine drawing, 1871
  <g>
    <Bg id="g208" a="#2A3A4A" b="#0A1018" />
    <Paper x={960} y={520} w={900} h={680} rot={-2} title="PATENT: GUM MACHINE" lines={0}>
      {[-120, 120].map((x) => <circle key={x} cx={x} cy={-40} r={90} fill="none" stroke="#2A3A6A" strokeWidth={4} />)}
      <rect x={-320} y={60} width={640} height={30} fill="none" stroke="#2A3A6A" strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-300 + i * 80} y1={60} x2={-300 + i * 80} y2={90} stroke="#2A3A6A" strokeWidth={3} />)}
      <text x={-260} y={200} fontFamily="'Comic Sans MS', cursive" fontSize={30} fill="#2A3A6A">T. Adams</text>
    </Paper>
    <Stamp t={t - 10} x={1300} y={760} text="1871" c={RED} s={90} />
  </g>
);
export const G209: S = ({ t }) => (   // the machine works: rollers flatten a gum ribbon, a knife chops sticks
  <g>
    <Bg id="g209" a="#3A3430" b="#100E0C" />
    <rect x={-400} y={620} width={2800} height={40} fill="#5A5650" />
    <path d="M -100 600 L 2100 600" stroke="#C8B8A0" strokeWidth={30} strokeDasharray="1 0" />
    {[500, 800].map((x, i) => <g key={x}><g transform={`translate(${x} ${i ? 660 : 540}) rotate(${t * (i ? -6 : 6)})`}><circle r={90} fill="#8A8A96" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, q) => <line key={q} x1={0} y1={0} x2={Math.cos(q * 1.05) * 80} y2={Math.sin(q * 1.05) * 80} stroke="#5A5A66" strokeWidth={6} />)}</g></g>)}
    <path d="M 500 560 Q 400 480 200 500 L -100 500" stroke="#A8A498" strokeWidth={60} fill="none" />
    <g transform={`translate(1240 ${470 + 60 * Math.max(0, Math.sin(t * 0.5))})`}><rect x={-14} y={-200} width={28} height={130} fill="#8A8A96" stroke={INK} strokeWidth={4} /><path d="M -60 -70 L 60 -70 L 0 0 Z" fill="#C8C8D4" stroke={INK} strokeWidth={4} /></g>
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={((1300 + i * 110 + t * 4) % 900) + 1300} y={590} width={90} height={22} fill={PINK} stroke={INK} strokeWidth={3} />)}
  </g>
);
export const G210: S = ({ t }) => (   // black licorice roots and a black gum stick
  <g>
    <Bg id="g210" a="#2A1E1A" b="#0A0606" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${460 + i * 50} ${360 + i * 20} q 100 ${40 + i * 10} 300 ${10 - i * 8} q 80 -10 140 30`} stroke="#6A4A30" strokeWidth={22 - i * 2} fill="none" strokeLinecap="round" />)}
    <g transform={`translate(${lerp(1600, 1100, easeOut(clamp(t / 20)))} 720) rotate(-6)`}><rect x={-260} y={-40} width={520} height={80} rx={10} fill="#141414" stroke="#6A6A6A" strokeWidth={4} /></g>
    <Tag t={t - 6} x={600} y={220} text="LICORICE" c={GOLD} s={50} />
  </g>
);
export const G211: S = ({ t }) => (   // a vintage pack: BLACK JACK
  <g>
    <Bg id="g211" a="#6A7A90" b="#2A3040" />
    <Pack x={960} y={520} s={2.6} c="#1A1A1A" label="BLACK JACK" c2="#E8D8B0" rot={-6} />
    <Glow x={960} y={520} r={400} c="#5AB0FF" o={0.12} />
  </g>
);
export const G212: S = ({ t }) => (   // a modern store shelf with the same pack
  <g>
    <Bg id="g212" a="#D8E0E8" b="#9AA8B8" />
    {[260, 520].map((y) => <rect key={y} x={160} y={y} width={1600} height={20} fill="#B8C0C8" stroke="#6A7A8A" strokeWidth={3} />)}
    {Array.from({ length: 16 }, (_, i) => <Pack key={i} x={260 + (i % 8) * 200} y={200 + Math.floor(i / 8) * 260} s={0.7} c={['#3AA8E8', '#E83A6A', '#5AD870', '#F4D03A'][i % 4]} label="GUM" />)}
    <Pack x={960} y={720} s={1.3} c="#1A1A1A" label="BLACK JACK" c2="#E8D8B0" />
    <Tag t={t - 6} x={1420} y={640} text="STILL SOLD TODAY" c={GOLD} s={46} />
  </g>
);
export const G213: S = ({ t }) => (   // an elevated train platform in 1880s New York, steam train arriving
  <g>
    <Platform t={t} id="g213" />
    <Train x={lerp(2400, 900, easeOut(clamp(t / 50)))} base={540} s={0.9} t={t} cars={3} />
    <Label t={t - 6} x={480} y={180} text="NEW YORK, 1880s" s={46} />
  </g>
);
export const G214: S = ({ t }) => (   // a cast-iron gum vending machine on the platform
  <g>
    <Platform t={t} id="g214" />
    <Spot x={960} base={860} w={400} o={0.18} />
    <Vending x={960} base={860} s={1.3} t={t} />
    <Tag t={t - 6} x={1440} y={420} text="FIRST GUM MACHINES" c={GOLD} s={42} />
  </g>
);
export const G215: S = ({ t }) => (   // a coin drops into the slot, a stick slides out
  <g>
    <Bg id="g215" a="#5A3A30" b="#1A0E0A" />
    <Vending x={960} base={1200} s={2.4} t={t} out={clamp((t - 24) / 10)} />
    {t < 24 ? <Coin x={960} y={lerp(100, 700, (t / 24) ** 2)} s={0.7} /> : null}
    {t > 34 ? <T x={1380} y={400} s={62} c={PINK} k={popIn(t - 34, 6)}>TUTTI-FRUTTI!</T> : null}
  </g>
);
export const G216: S = ({ t }) => (   // commuters line up at the machine
  <g>
    <Platform t={t} id="g216" />
    <Vending x={360} base={860} s={1.0} t={t} />
    {Array.from({ length: 7 }, (_, i) => <Man key={i} who={i % 3 ? 'clerk' : 'girl'} hat={(['bowler', 'top', 'bow', 'cap', 'bowler', 'top', 'bow'] as const)[i]} wear={i % 3 ? 'coat' : 'dress'} x={540 + i * 190} floor={860} t={t + i * 7} s={1.05 + (i % 3 ? 0.15 : 0)} dir={-1} pose={i === 0 ? pHoldOut(s(t), 1) : pStand(s(t), `c${i}`)} face={i === 0 ? 'happy' : 'neutral'} />)}
  </g>
);
export const G217: S = ({ t }) => (   // Adams in a fine suit and top hat steps out of a carriage
  <g>
    <Back id="g217" t={t} top="#7AA0C8" mid="#F0E8D8" hz={760} lx={300} ly={180} lc="#FFF" sun />
    <Brownstones base={760} t={t} c="#6A4A44" seed="g217" />
    <Cobbles y={760} c="#7A7268" />
    <Horse x={1400} base={940} s={1.0} t={t} /><Carriage x={1060} base={940} s={1.1} c="#1A1A22" />
    <Man who="adams" hat="top" wear="coat" x={lerp(1000, 720, ease(clamp(t / 40)))} floor={960} t={t} s={1.3} dir={-1} pose={t < 40 ? walkX(s(t), 0, 80, 0, 99).pose : pWave(s(t))} face="grin" />
  </g>
);
export const G218: S = ({ t }) => (   // stacks of money on his desk
  <g>
    <Office t={t} id="g218" />
    <Desk x={960} y={760} w={1000} />
    {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${620 + (i % 5) * 170} ${720 - Math.floor(i / 5) * 60})`} opacity={clamp((t - i * 3) / 4)}><rect x={-70} y={-50} width={140} height={50} fill="#5A8A4A" stroke="#2A4A2A" strokeWidth={4} /><rect x={-20} y={-50} width={40} height={50} fill="#E8D8A8" /></g>)}
    {Array.from({ length: 6 }, (_, i) => <Coin key={i} x={700 + i * 100} y={780 - 10} s={0.5} />)}
    <T x={960} y={260} s={120} c={GOLD} k={popIn(t - 20, 6)}>$$$</T>
  </g>
);
export const G219: S = ({ t }) => (   // a huge factory sign AMERICAN CHICLE CO.
  <g>
    <Back id="g219" t={t} top="#6A7A90" mid="#E0D8C8" hz={840} lx={300} ly={200} lc="#FFF" />
    <Factory x={960} base={880} s={1.7} sign="AMERICAN CHICLE CO." t={t} />
    <rect x={-400} y={880} width={2800} height={400} fill="#7A7268" />
  </g>
);
export const G220: S = ({ t }) => (   // Mexico: an old adobe house at dusk
  <g>
    <Back id="g220" t={t} top="#3A2A5A" mid="#F09060" hz={760} lx={1500} ly={700} lc="#FFC890" sun far={<Hills base={760} c="#5A3A4A" seed="g220" amp={100} />} />
    <rect x={-400} y={760} width={2800} height={600} fill="#7A5A3A" />
    <g transform="translate(860 800)"><rect x={-360} y={-300} width={720} height={300} fill="#C89A6A" stroke="#7A5A3A" strokeWidth={6} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-340 + i * 130} y={-310} width={18} height={30} fill="#6A4A2A" />)}<rect x={-60} y={-180} width={120} height={180} fill="#3A2418" /><rect x={160} y={-220} width={110} height={100} fill="#FFC870" opacity={0.5} /></g>
    {[1500, 1700].map((x) => <g key={x}><rect x={x - 16} y={560} width={32} height={220} fill="#3A5A3A" />{[-1, 1].map((d) => <path key={d} d={`M ${x} 660 q ${d * 60} 0 ${d * 60} -80`} stroke="#3A5A3A" strokeWidth={24} fill="none" strokeLinecap="round" />)}</g>)}
    <Label t={t - 6} x={480} y={200} text="MEXICO CITY, 1876" s={44} />
  </g>
);
export const G221: S = ({ t }) => (   // Santa Anna, old, in a chair with a cane, squinting
  <g>
    <Bg id="g221" a="#3A2A20" b="#100A06" />
    <Glow x={1300} y={400} r={420} c="#FFB060" o={0.3} />
    <rect x={720} y={520} width={30} height={400} fill="#5A3A20" />
    <Man who="santaOld" x={900} floor={1150} t={t} s={1.85} peg pose={(() => { const p = pSit(s(t), 1, 200); p.lean = 0.12; p.head = 0.15; p.ar = [0.8, 0.3]; return p; })()} face="worried" look={[1, 0.1]} hold={<line x1={0} y1={0} x2={0} y2={300} stroke="#6A4428" strokeWidth={12} />} />
  </g>
);
export const G222: S = ({ t }) => (   // his empty purse on the table
  <g>
    <Bg id="g222" a="#3A2A20" b="#100A06" />
    <rect x={-400} y={640} width={2800} height={600} fill="#5A3A24" />
    <g transform="translate(960 600)"><path d="M -200 0 Q -220 -150 -120 -170 L 120 -170 Q 220 -150 200 0 Q 0 40 -200 0 Z" fill="#7A4A2A" stroke={INK} strokeWidth={6} transform={`scale(1 ${0.6 + 0.4 * (1 - clamp(t / 30))})`} /><path d="M -120 -170 Q 0 -240 120 -170" stroke="#3A2010" strokeWidth={8} fill="none" /></g>
    {t > 20 ? <g transform={`translate(960 ${640 + (t - 20) * 2})`} opacity={clamp(1 - (t - 20) / 30)}><circle r={6} fill="#8A8A86" /></g> : null}
    <T x={960} y={250} s={90} c={BONE} k={popIn(t - 10, 6)}>EMPTY.</T>
  </g>
);
export const G223: S = ({ t }) => {   // a candle goes out; 1876
  const out = t > 30;
  return (
    <g>
      <Fill c={out ? '#050404' : '#140E0A'} />
      {!out ? <Glow x={960} y={500} r={300} c="#FFB060" o={0.4} /> : null}
      <rect x={930} y={540} width={60} height={240} fill="#F4EEDC" />
      {!out ? <path d={`M 960 536 Q ${940 + 6 * Math.sin(t)} 500 960 ${460 + 4 * Math.sin(t * 1.3)} Q ${980 + 6 * Math.sin(t)} 500 960 536`} fill="#FFD27A" /> : <path d={`M 960 530 q ${10 * Math.sin(t * 0.2)} -60 0 -${(t - 30) * 6}`} stroke="#8A8A8A" strokeWidth={6} fill="none" opacity={0.6} />}
      {out ? <T x={960} y={300} s={130} c={BONE} k={popIn(t - 34, 7)}>1876</T> : null}
    </g>
  );
};
export const G224: S = ({ t }) => (   // a gum stick with his face crossed out: $0
  <g>
    <Bg id="g224" a="#2A1A1A" b="#0A0606" />
    <Stick x={960} y={520} s={3.2} c={CHICLE} label="SANTA ANNA" />
    <XOut t={t - 6} x={960} y={520} r={300} />
    <T x={960} y={850} s={120} c={RED} k={popIn(t - 16, 6)}>$0</T>
  </g>
);
export const G225: S = ({ t, len }) => (   // three things fade away: a crown (country), a leg, a gum stick
  <g>
    <Bg id="g225" a="#1A1A2A" b="#06060E" />
    {[0, 1, 2].map((i) => { const k = i === 2 ? 0 : clamp((t - len * 0.45 - i * 10) / 14); return <g key={i} opacity={1 - k} transform={`translate(${440 + i * 520} ${500 - k * 80}) scale(1.4)`}>
      {i === 0 ? <path d="M -140 60 L -140 -40 L -70 20 L 0 -80 L 70 20 L 140 -40 L 140 60 Z" fill={GOLD} stroke={INK} strokeWidth={6} /> : i === 1 ? <Leg x={0} y={0} s={0.9} rot={-90} /> : <Stick x={0} y={0} s={2} c={CHICLE} />}
      <text y={180} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={BONE}>{['COUNTRY', 'LEG', 'GUM'][i]}</text></g>; })}
    <XOut t={t - len * 0.75} x={1480} y={520} r={190} />
  </g>
);
export const G226: S = ({ t }) => (   // FUN FACT card
  <g>
    <Bg id="g226" a="#3A1A4A" b="#10061A" />
    <g transform={`translate(960 500) rotate(${-4 + 4 * easeOut(clamp(t / 10))}) scale(${popIn(t, 8)})`}><rect x={-460} y={-200} width={920} height={400} rx={40} fill={GOLD} stroke={INK} strokeWidth={10} /><text y={50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill={INK}>FUN FACT</text></g>
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={960 + Math.cos(i * 0.52) * (500 + t * 4)} cy={500 + Math.sin(i * 0.52) * (300 + t * 3)} r={12} fill={['#FF6FA8', '#5AD8A0', '#5AB0FF'][i % 3]} />)}
  </g>
);
export const G227: S = ({ t }) => (   // a patent document: W. F. SEMPLE, 1869
  <g>
    <Bg id="g227" a="#2A3A4A" b="#0A1018" />
    <Paper x={960} y={520} w={860} h={660} rot={2} title="UNITED STATES PATENT" lines={7}>
      <text x={0} y={-120} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#2A3A6A">W. F. SEMPLE</text>
      <text x={0} y={-50} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={36} fill="#5A5A6A">"IMPROVED CHEWING GUM"</text>
    </Paper>
    <Stamp t={t - 10} x={1300} y={780} text="1869" c={RED} s={90} />
  </g>
);
export const G228: S = ({ t }) => (   // an 1860s dentist's office in Ohio, the dentist smiling with pliers
  <g>
    <Office t={t} id="g228" />
    <g transform="translate(700 860)"><rect x={-160} y={-180} width={320} height={40} fill="#8A2A2A" stroke={INK} strokeWidth={4} /><rect x={-140} y={-140} width={40} height={140} fill="#5A3A20" /><rect x={100} y={-140} width={40} height={140} fill="#5A3A20" /><rect x={120} y={-420} width={40} height={280} fill="#8A2A2A" stroke={INK} strokeWidth={4} transform="rotate(-10 140 -140)" /></g>
    <Man who="semple" x={1160} floor={920} t={t} s={1.5} dir={-1} pose={pRaise(s(t), 0.6)} face="grin" hold={<path d="M 0 0 L -14 -60 M 0 0 L 14 -60" stroke="#C8C8D4" strokeWidth={8} />} />
    <Label t={t - 6} x={480} y={200} text="OHIO" s={50} />
  </g>
);
export const G228b: S = ({ t }) => (   // a brass door plaque: W. F. SEMPLE, DENTIST, a finger taps it
  <g>
    <Bg id="g228b" a="#5A3A24" b="#1A0E08" />
    <Planks x={-400} y={-200} w={2800} h={1500} c="#5A3A24" />
    <g transform="translate(960 480)"><rect x={-420} y={-160} width={840} height={320} rx={20} fill="#C8A048" stroke="#6A4A1A" strokeWidth={10} />{[-380, 380].map((x) => <circle key={x} cx={x} cy={-120} r={12} fill="#8A6A2A" />)}<text y={-10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#3A2410">W. F. SEMPLE</text><text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#3A2410">DENTIST</text></g>
    <g transform={`translate(1300 ${720 - 20 * Math.max(0, Math.sin(t * 0.5))})`}><path d="M -10 -80 Q 0 -100 10 -80 L 14 60 L 200 120 L 200 240 L -40 240 L -14 60 Z" fill={INK} stroke="#FFC870" strokeWidth={4} /></g>
  </g>
);
export const G229: S = ({ t }) => (   // a modern dentist holds floss and wags a finger
  <g>
    <Bg id="g229" a="#D8EEF4" b="#9AC0D0" />
    <Man who="doctor" wear="lab" hat="none" glasses x={960} floor={1200} t={t} s={2.0} pose={(() => { const p = pStand(s(t)); p.ar = [2.3 + 0.3 * Math.sin(t * 0.6), 0.2]; return p; })()} face="sly" hold={<path d="M 0 0 Q 40 60 80 0" stroke="#FFF" strokeWidth={4} fill="none" />} />
    <Tag t={t - 6} x={1400} y={300} text="DENTISTS LOVED IT" c={BONE} s={44} />
  </g>
);
export const G230: S = ({ t }) => (   // chapter card: THE SALESMAN on a shop sign
  <g>
    <Bg id="g230" a="#3A2A1E" b="#100A06" />
    <g transform={`translate(960 480) rotate(${3 * Math.sin(t * 0.08)})`}>
      <line x1={-300} y1={-400} x2={-300} y2={-160} stroke="#3A3A40" strokeWidth={8} /><line x1={300} y1={-400} x2={300} y2={-160} stroke="#3A3A40" strokeWidth={8} />
      <g transform={`scale(${popIn(t, 8)})`}><rect x={-620} y={-170} width={1240} height={340} rx={20} fill="#2A4A3A" stroke={GOLD} strokeWidth={12} />
      <text y={-50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={GOLD} letterSpacing={8}>PART 4</text>
      <text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={140} fill="#FFF4D8">THE SALESMAN</text></g>
    </g>
  </g>
);
export const G231: S = ({ t }) => (   // a crown hovers over an empty throne made of gum packs
  <g>
    <Bg id="g231" a="#3A1A3A" b="#10060E" />
    <Spot x={960} base={880} w={600} o={0.2} />
    {Array.from({ length: 14 }, (_, i) => { const col = i % 7, row = Math.floor(i / 7); return <Pack key={i} x={660 + col * 100} y={820 - row * 130} s={0.6} c={['#FF6FA8', '#5AD8A0', '#F4D03A', '#5AB0FF'][i % 4]} label="GUM" />; })}
    {Array.from({ length: 5 }, (_, i) => <Pack key={`b${i}`} x={760 + i * 100} y={560} s={0.6} rot={0} c={['#5AB0FF', '#FF6FA8', '#F4D03A'][i % 3]} label="GUM" />)}
    <g transform={`translate(960 ${300 + 12 * Math.sin(t * 0.12)})`}><path d="M -120 50 L -120 -30 L -60 20 L 0 -70 L 60 20 L 120 -30 L 120 50 Z" fill={GOLD} stroke={INK} strokeWidth={6} />{[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={30} r={12} fill={RED} />)}<Glow x={0} y={0} r={200} c={GOLD} o={0.25} /></g>
  </g>
);
export const G232: S = ({ t }) => (   // Chicago 1891 skyline from the lake, smoke, trains
  <g>
    <Chicago t={t} id="g232" />
    <rect x={-400} y={720} width={2800} height={600} fill="#3A5A7A" /><Ripple t={t} y={760} c="#9AB0C8" o={0.4} />
    <Train x={(t * 6) % 2600 - 200} base={720} s={0.5} t={t} cars={4} />
    <Year t={t} y="1891" x={480} yy={220} s={110} />
    <Label t={t - 6} x={480} y={430} text="CHICAGO" s={44} />
  </g>
);
export const G233: S = ({ t }) => (   // William Wrigley Jr. steps off a train with a suitcase; name card
  <g>
    <Platform t={t} id="g233" />
    <Train x={1500} base={800} s={1.0} t={t} cars={1} steam={false} />
    <Man who="wrigley" x={lerp(1100, 800, ease(clamp(t / 40)))} floor={860} t={t} s={1.45} dir={-1} pose={t < 40 ? walkX(s(t), 0, 80, 0, 99).pose : pStand(s(t))} face="grin" hold={<rect x={-50} y={0} width={100} height={70} rx={8} fill="#6A3A20" stroke={INK} strokeWidth={4} />} />
    <g transform={`translate(960 180) scale(${popIn(t - 10, 6)})`}><rect x={-420} y={-50} width={840} height={100} rx={12} fill="#F0E4C4" stroke="#3A2A1A" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill="#3A2A1A">WILLIAM WRIGLEY JR.</text></g>
  </g>
);
export const G234: S = ({ t }) => (   // his open wallet: $32
  <g>
    <Bg id="g234" a="#2A3A2A" b="#0A100A" />
    <g transform="translate(960 600)"><rect x={-360} y={-200} width={720} height={400} rx={30} fill="#5A3A20" stroke={INK} strokeWidth={8} /><rect x={-330} y={-170} width={660} height={60} fill="#4A2E18" />{[0, 1, 2].map((i) => <rect key={i} x={-260 + i * 40} y={-280 + i * 10} width={300} height={130} fill="#6A9A5A" stroke="#2A4A2A" strokeWidth={4} transform={`rotate(${-6 + i * 4})`} />)}</g>
    <Count t={t - 6} to={32} dur={20} x={960} y={260} s={150} c={GOLD} pre="$" />
  </g>
);
export const G235: S = ({ t }) => (   // he opens his suitcase: bars of soap
  <g>
    <Office t={t} id="g235" />
    <g transform="translate(960 700)"><rect x={-360} y={-40} width={720} height={160} fill="#6A3A20" stroke={INK} strokeWidth={6} /><g transform={`rotate(${-80 * clamp(t / 16)} -360 -40)`}><rect x={-360} y={-200} width={720} height={160} fill="#7A4A28" stroke={INK} strokeWidth={6} /></g>{Array.from({ length: 8 }, (_, i) => <Soap key={i} x={-260 + (i % 4) * 170} y={20 - Math.floor(i / 4) * 50} s={0.9} />)}</g>
    <Man who="wrigley" x={460} floor={940} t={t} s={1.45} pose={pOffer(s(t), clamp((t - 10) / 10))} face="grin" />
    <Tag t={t - 16} x={1440} y={300} text="SOAP" c={BONE} s={56} />
  </g>
);
export const G236: S = ({ t }) => (   // a woman scrubbing a pot with the soap; NOT EXCITING
  <g>
    <Kitchen t={t} id="g236" />
    <Man who="modernW" wear="apron" hat="scarf" x={760} floor={920} t={t} s={1.5} pose={pStir(s(t))} face="neutral" />
    <path d="M 960 640 Q 960 700 1060 700 Q 1160 700 1160 640 Z" fill="#2A2A30" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={980 + i * 40} cy={630 - ((t + i * 7) % 30)} r={12} fill="#FFF" opacity={0.6} />)}
    <Stamp t={t - 14} x={1440} y={340} text="NOT EXCITING" c="#8A8A96" s={70} />
  </g>
);
export const G237: S = ({ t }) => (   // Wrigley pitches to a bored store owner
  <g>
    <Bg id="g237" a="#5A3A24" b="#1A100A" />
    <Planks x={-400} y={-200} w={2800} h={900} c="#5A3A24" />
    <Counter2 y={760} w={1400} />
    <Soap x={900} y={720} s={1.0} />
    <Man who="wrigley" x={600} floor={980} t={t} s={1.45} pose={pPoint(s(t), 0.7 + 0.3 * Math.abs(Math.sin(t * 0.3)))} face="talk" />
    <Man who="owner" x={1260} floor={760} t={t} s={1.3} dir={-1} pose={(() => { const p = pStand(s(t)); p.ar = [1.4, 2.3]; p.head = 0.25; return p; })()} face="sleep" />
  </g>
);
export const G238: S = ({ t }) => (   // a FREE baking powder can pops onto the counter
  <g>
    <Bg id="g238" a="#5A3A24" b="#1A100A" />
    <Planks x={-400} y={-200} w={2800} h={900} c="#5A3A24" />
    <Counter2 y={760} w={1400} />
    <Soap x={760} y={720} s={1.0} />
    <g transform={`translate(1080 ${lerp(300, 680, Math.min(1, (t / 12) ** 2))})`}><Can x={0} y={0} s={1.1} /></g>
    <Stamp t={t - 14} x={1440} y={360} text="FREE!" c={GOLD} s={110} />
  </g>
);
export const G239: S = ({ t }) => (   // the owner grabs the can and ignores the soap
  <g>
    <Bg id="g239" a="#5A3A24" b="#1A100A" />
    <Planks x={-400} y={-200} w={2800} h={900} c="#5A3A24" />
    <Counter2 y={760} w={1400} />
    <Soap x={760} y={720} s={1.0} />
    <Man who="owner" x={1200} floor={760} t={t} s={1.3} dir={-1} pose={pHoldOut(s(t), clamp(t / 10))} face="happy" hold={<Can x={0} y={0} s={0.5} />} />
    <Arrow x1={560} y1={560} x2={720} y2={680} t={t - 12} c={RED} />
    <Tag t={t - 14} x={460} y={480} text="IGNORED" c={RED} s={44} />
  </g>
);
export const G240: S = ({ t }) => (   // a shelf: soap gathering dust, baking powder sold out
  <g>
    <Bg id="g240" a="#5A3A24" b="#1A100A" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#5A3A24" />
    {[400, 720].map((y) => <rect key={y} x={300} y={y} width={1320} height={24} fill="#6A4428" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 8 }, (_, i) => <Soap key={i} x={400 + i * 160} y={370} s={0.8} />)}
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={400 + random(`du${i}`) * 1200} cy={300 + random(`dv${i}`) * 80 + (t * 0.3) % 40} r={3} fill="#C8B890" opacity={0.6} />)}
    <Tag t={t - 6} x={960} y={250} text="SOAP: DUSTY" c={BONE} s={40} />
    <Tag t={t - 12} x={960} y={620} text="BAKING POWDER: SOLD OUT" c={GOLD} s={44} />
  </g>
);
export const G241: S = ({ t }) => (   // Wrigley shrugs: FINE
  <g>
    <Bg id="g241" a="#3A4A5A" b="#101820" />
    <Man who="wrigley" x={960} floor={1200} t={t} s={2.1} pose={pShrug(s(t), clamp((t - 4) / 8))} face="sly" />
    <T x={1460} y={360} s={110} c={GOLD} k={popIn(t - 10, 6)}>FINE.</T>
  </g>
);
export const G242: S = ({ t }) => (   // his new wagon: WRIGLEY BAKING POWDER
  <g>
    <Back id="g242" t={t} top="#7AA0C8" mid="#F0E8D8" hz={760} lx={300} ly={180} lc="#FFF" sun />
    <Chicago t={t} id="g242c" />
    <Cobbles y={760} c="#7A7268" />
    <g transform={`translate(${lerp(-300, 760, ease(clamp(t / 50)))} 0)`}>
      <Horse x={420} base={960} s={1.0} t={t} />
      <rect x={-260} y={640} width={520} height={240} fill="#E8D8A8" stroke={INK} strokeWidth={6} /><text x={0} y={740} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#8A2A2A">WRIGLEY</text><text x={0} y={800} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={32} fill="#3A2A1A">BAKING POWDER</text>
      {[-170, 170].map((x) => <circle key={x} cx={x} cy={900} r={60} fill="none" stroke={INK} strokeWidth={12} />)}
    </g>
  </g>
);
export const G243: S = ({ t }) => (   // two packs of gum pop on top of a can: FREE
  <g>
    <Bg id="g243" a="#3A2A3A" b="#100A10" />
    <Can x={960} y={640} s={2.0} label="WRIGLEY BAKING POWDER" />
    {[0, 1].map((i) => <g key={i} transform={`translate(${880 + i * 160} ${lerp(100, 360, Math.min(1, ((t - i * 8) / 12) ** 2))}) rotate(${i ? 8 : -8})`} opacity={t > i * 8 ? 1 : 0}><Pack x={0} y={0} s={1.0} c={PINK} label="GUM" /></g>)}
    <Stamp t={t - 24} x={1460} y={300} text="+2 FREE" c={GOLD} s={90} />
  </g>
);
export const G244: S = ({ t }) => (   // store owners rip the gum off the cans, toss the cans aside
  <g>
    <Bg id="g244" a="#5A3A24" b="#1A100A" />
    <Planks x={-400} y={-200} w={2800} h={900} c="#5A3A24" />
    <Counter2 y={760} w={1400} />
    <Man who="owner" x={900} floor={760} t={t} s={1.3} pose={pThrow(s(t), clamp((t - 10) / 10))} face="grin" hold={<Pack x={0} y={0} s={0.4} c={PINK} label="" />} />
    {t > 20 ? <g transform={`translate(${900 + (t - 20) * 18} ${500 - (t - 20) * 10 + (t - 20) * (t - 20) * 0.6}) rotate(${(t - 20) * 12})`}><Can x={0} y={0} s={0.6} /></g> : <Can x={1000} y={680} s={0.6} />}
  </g>
);
export const G245: S = ({ t }) => (   // a pile of discarded baking powder cans
  <g>
    <Bg id="g245" a="#3A3028" b="#100C08" />
    {Array.from({ length: 22 }, (_, i) => { const row = Math.floor(i / 6); return <Can key={i} x={560 + (i % 6) * 150 + row * 40 + random(`cn${i}`) * 30} y={840 - row * 110} s={0.6} rot={-20 + random(`co${i}`) * 40} />; })}
    <Tag t={t - 6} x={960} y={200} text="NOBODY WANTS THE CANS" c={BONE} s={46} />
  </g>
);
export const G246: S = ({ t }) => (   // he tears down BAKING POWDER, puts up GUM
  <g>
    <Back id="g246" t={t} top="#7AA0C8" mid="#F0E8D8" hz={800} lx={300} ly={180} lc="#FFF" sun />
    <rect x={300} y={200} width={1320} height={640} fill="#6A4A3A" stroke={INK} strokeWidth={6} />
    <g transform={`translate(960 330) rotate(${t > 14 ? Math.min(60, (t - 14) * 6) : 0} -500 0) translate(0 ${t > 14 ? (t - 14) * (t - 14) * 0.8 : 0})`} opacity={t < 40 ? 1 : 0}><rect x={-500} y={-70} width={1000} height={140} fill="#E8D8A8" stroke={INK} strokeWidth={6} /><text y={24} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#3A2A1A">BAKING POWDER</text></g>
    {t > 34 ? <g transform={`translate(960 330) scale(${popIn(t - 34, 7)})`}><rect x={-500} y={-70} width={1000} height={140} fill={PINK} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill="#FFF">WRIGLEY'S GUM</text></g> : null}
    <rect x={-400} y={840} width={2800} height={400} fill="#7A7268" />
    <Man who="wrigley" x={500} floor={940} t={t} s={1.3} pose={pPoint(s(t), 1, 0.5)} face="grin" />
  </g>
);
export const G247: S = ({ t }) => (   // 1893: two packs spin in, JUICY FRUIT and SPEARMINT
  <g>
    <Bg id="g247" a="#2A3A2A" b="#0A100A" />
    {[[600, LEMON, 'JUICY FRUIT'], [1320, MINT, 'SPEARMINT']].map(([x, c, l], i) => <g key={i} transform={`translate(${x} 520) rotate(${(1 - easeOut(clamp((t - i * 8) / 16))) * 360}) scale(${easeOut(clamp((t - i * 8) / 16))})`}><Pack x={0} y={0} s={2.2} c={c as string} label={l as string} /></g>)}
    <Year t={t - 20} y="1893" x={960} yy={180} s={100} />
  </g>
);
export const G247b: S = ({ t }) => (   // a yellow and a green pack bounce on a counter, sticks slide out
  <g>
    <Bg id="g247b" a="#5A3A24" b="#1A100A" />
    <rect x={-400} y={700} width={2800} height={500} fill="#6A4428" />
    {[[760, LEMON, 'JUICY FRUIT'], [1160, MINT, 'SPEARMINT']].map(([x, c, l], i) => { const b = Math.abs(Math.sin((t + i * 10) * 0.18)) * 60 * Math.max(0, 1 - t / 50); return <g key={i}><Pack x={x as number} y={600 - b} s={1.3} c={c as string} label={l as string} /><Stick x={(x as number) + 20 + Math.min(1, t / 40) * 120} y={500 - b} s={1} c={c as string} rot={-10} /></g>; })}
  </g>
);
export const G248: S = ({ t }) => (   // a modern checkout with the same flavors
  <g>
    <Bg id="g248" a="#D8E0E8" b="#9AA8B8" />
    <rect x={200} y={640} width={1520} height={60} fill="#3A3A44" />
    <rect x={200} y={700} width={1520} height={400} fill="#5A5A66" />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, i) => <Pack key={`${r}${i}`} x={500 + i * 180} y={280 + r * 100} s={0.6} c={[LEMON, MINT][(i + r) % 2]} label={(i + r) % 2 ? 'SPEARMINT' : 'JUICY FRUIT'} />))}
    <rect x={1500} y={420} width={160} height={220} rx={10} fill="#1A1A22" /><rect x={1520} y={440} width={120} height={80} fill="#5AB0FF" />
    <Tag t={t - 6} x={960} y={760} text="STILL SOLD TODAY" c={BONE} s={42} />
  </g>
);
export const G249: S = ({ t }) => (   // "But": a wall covered in posters
  <g>
    <Bg id="g249" a="#6A5A4A" b="#2A2018" />
    <Bricks2 />
    {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${260 + (i % 6) * 280} ${300 + Math.floor(i / 6) * 340}) rotate(${-4 + random(`pp${i}`) * 8})`}><rect x={-110} y={-140} width={220} height={280} fill={['#F4E8C4', '#F4D0A0', '#E8E8D8'][i % 3]} stroke="#3A2A1A" strokeWidth={4} /><text y={-60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={32} fill="#8A2A2A">WRIGLEY'S</text><rect x={-60} y={-30} width={120} height={70} fill={[LEMON, MINT, PINK][i % 3]} /><text y={100} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={26} fill="#3A2A1A">5¢</text></g>)}
  </g>
);
const Bricks2: React.FC = () => <g>{Array.from({ length: 30 }, (_, r) => <line key={r} x1={-400} y1={r * 40} x2={2400} y2={r * 40} stroke="#4A3A2A" strokeWidth={3} />)}</g>;
export const G250: S = ({ t }) => (   // a newspaper ad page, a billboard on a barn
  <g>
    <Back id="g250" t={t} top="#7AA0C8" mid="#F0E8D8" hz={700} lx={1500} ly={180} lc="#FFF" sun far={<Hills base={700} c="#7A9A5A" seed="g250" amp={80} />} />
    <rect x={-400} y={700} width={2800} height={600} fill="#8AA05A" />
    <g transform="translate(1200 840)"><rect x={-360} y={-320} width={720} height={320} fill="#8A2A2A" stroke={INK} strokeWidth={6} /><path d="M -400 -320 L 0 -480 L 400 -320 Z" fill="#5A1A1A" stroke={INK} strokeWidth={6} /><rect x={-320} y={-290} width={640} height={160} fill="#F4E8C4" /><text y={-210} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={58} fill="#8A2A2A">CHEW WRIGLEY'S</text><text y={-150} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={34} fill="#3A2A1A">SPEARMINT · 5¢</text></g>
    <g transform={`translate(500 ${480 + 10 * Math.sin(t * 0.1)}) rotate(-6)`}><Paper x={0} y={0} w={420} h={520} rot={0} title="DAILY NEWS" lines={4}><rect x={-160} y={60} width={320} height={160} fill={MINT} /><text y={160} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={36} fill="#1A3A2A">WRIGLEY'S</text></Paper></g>
  </g>
);
export const G250b: S = ({ t }) => (   // posters slapped up one by one, a newsboy waves a paper
  <g>
    <Bg id="g250b" a="#6A5A4A" b="#2A2018" />
    <Bricks2 />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${300 + (i % 3) * 360} ${300 + Math.floor(i / 3) * 360}) scale(${popIn(t - i * 7, 5)}) rotate(${-5 + i * 2})`}><rect x={-140} y={-160} width={280} height={320} fill="#F4E8C4" stroke="#3A2A1A" strokeWidth={4} /><text y={-80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#8A2A2A">WRIGLEY'S</text><rect x={-80} y={-40} width={160} height={90} fill={[LEMON, MINT][i % 2]} /></g>)}
    <Man who="kid" hat="cap" x={1560} floor={1040} t={t} s={1.4} dir={-1} pose={pRaise(s(t), 0.7 + 0.3 * Math.sin(t * 0.4))} face="talk" hold={<rect x={-50} y={-70} width={100} height={70} fill="#E8E8D8" stroke={INK} strokeWidth={3} />} />
  </g>
);
export const G251: S = ({ t }) => (   // Times Square at night, a giant electric sign blinks SPEARMINT
  <g>
    <Chicago t={t} id="g251" night />
    <rect x={360} y={120} width={1200} height={640} fill="#0A0A10" stroke="#2A2A30" strokeWidth={8} />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={380 + (i % 30) * 40} cy={i < 30 ? 140 : 740} r={7} fill={(i + Math.floor(t / 3)) % 3 ? '#FFD27A' : '#5A4A2A'} />)}
    <text x={960} y={360} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill={Math.floor(t / 10) % 2 ? MINT : '#3A6A4A'} stroke="#000" strokeWidth={4}>SPEARMINT</text>
    {Array.from({ length: 6 }, (_, i) => { const up = (Math.floor(t / 6) + i) % 2; return <g key={i} transform={`translate(${560 + i * 160} 560)`}><circle cx={0} cy={-60} r={22} fill={up ? '#FF6FA8' : '#5AB0FF'} /><line x1={0} y1={-40} x2={0} y2={30} stroke={up ? '#FF6FA8' : '#5AB0FF'} strokeWidth={10} /><line x1={0} y1={-20} x2={up ? 40 : -40} y2={up ? -60 : 10} stroke={up ? '#FF6FA8' : '#5AB0FF'} strokeWidth={8} /><line x1={0} y1={30} x2={up ? -30 : 30} y2={80} stroke={up ? '#FF6FA8' : '#5AB0FF'} strokeWidth={8} /></g>; })}
    <Glow x={960} y={400} r={600} c={MINT} o={0.15} />
    <Label t={t - 6} x={960} y={880 - 60} text="TIMES SQUARE" s={40} />
  </g>
);
export const G252: S = ({ t }) => (   // a stack of telephone books slams on a desk
  <g>
    <Office t={t} id="g252" />
    <Desk x={960} y={780} w={900} />
    {Array.from({ length: 5 }, (_, i) => { const k = Math.min(1, ((t - i * 3) / 8) ** 2); return t > i * 3 ? <g key={i} transform={`translate(960 ${lerp(-100, 740 - i * 60, k)})`}><rect x={-240} y={-60} width={480} height={60} fill={['#E8C83A', '#D8B830'][i % 2]} stroke={INK} strokeWidth={4} /><text y={-20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={28} fill="#3A2A1A">TELEPHONE DIRECTORY</text></g> : null; })}
    {t > 14 && t < 22 ? <T x={1400} y={400} s={80} c={GOLD}>THUD!</T> : null}
  </g>
);
export const G253: S = ({ t }) => (   // 1915: Wrigley flips through a phone book, finger on names
  <g>
    <Office t={t} id="g253" />
    <Desk x={960} y={760} w={1000} />
    <g transform="translate(1100 720)"><rect x={-260} y={-20} width={520} height={30} fill="#E8C83A" stroke={INK} strokeWidth={4} /><rect x={-250} y={-30} width={250} height={20} fill="#F4EEDC" transform={`rotate(${-4 + Math.sin(t * 0.4) * 4})`} /><rect x={0} y={-30} width={250} height={20} fill="#F4EEDC" /></g>
    <Man who="wrigley" x={760} floor={960} t={t} s={1.5} pose={(() => { const p = pSit(s(t), 1, 160); p.ar = [1.2, 0.5 + 0.2 * Math.sin(t * 0.3)]; p.lean = 0.3; p.head = 0.3; return p; })()} face="read" />
    <Year t={t} y="1915" x={1460} yy={240} s={100} />
  </g>
);
export const G254: S = ({ t }) => (   // a mail room: clerks stuff envelopes, mailbags pile up
  <g>
    <Office t={t} id="g254" />
    <rect x={300} y={680} width={1320} height={30} fill="#6A4428" stroke={INK} strokeWidth={4} />
    {[500, 800, 1100, 1400].map((x, i) => <Man key={x} who={i % 2 ? 'clerk' : 'girl'} hat={i % 2 ? 'none' : 'bow'} wear={i % 2 ? 'coat' : 'dress'} x={x} floor={900} t={t + i * 9} s={1.2} pose={pKnead(s(t + i * 9))} face="neutral" />)}
    {Array.from({ length: 10 }, (_, i) => <Envelope key={i} x={420 + i * 120} y={660} s={0.5} rot={i * 7} />)}
    {Array.from({ length: Math.min(6, 1 + Math.floor(t / 8)) }, (_, i) => <g key={i} transform={`translate(${1700 - (i % 3) * 90} ${900 - Math.floor(i / 3) * 90})`}><path d="M -50 0 Q -60 -90 0 -100 Q 60 -90 50 0 Z" fill="#B8A070" stroke={INK} strokeWidth={4} /><text y={-40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={20} fill="#3A2A1A">MAIL</text></g>)}
  </g>
);
export const G255: S = ({ t }) => {   // a mailman walks a street dropping envelopes at every door
  const w = walkX(s(t), 200, 140, 0, 99);
  return (
    <g>
      <Back id="g255" t={t} top="#7AA0C8" mid="#F0E8D8" hz={720} lx={1500} ly={180} lc="#FFF" sun />
      <Brownstones base={720} t={t} c="#7A4A3A" seed="g255" n={8} />
      <rect x={-400} y={720} width={2800} height={600} fill="#9A9288" />
      {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={80 + i * 240} y={600} width={60} height={120} fill="#3A2418" />{w.x > 110 + i * 240 ? <Envelope x={110 + i * 240} y={740} s={0.35} /> : null}</g>)}
      <Man who="clerk" hat="cap" wear="uniform" x={w.x} floor={900} t={t} s={1.3} pose={w.pose} face="happy" hold={<path d="M -40 0 Q -50 -80 0 -90 Q 50 -80 40 0 Z" fill="#B8A070" stroke={INK} strokeWidth={4} />} />
    </g>
  );
};
export const G256: S = ({ t }) => (   // counter: 1,500,000 HOMES
  <g>
    <Bg id="g256" a="#2A2A4A" b="#0A0A16" />
    {Array.from({ length: 60 }, (_, i) => <g key={i} transform={`translate(${120 + (i % 15) * 120} ${640 + Math.floor(i / 15) * 90})`} opacity={clamp((t - i * 0.5) / 4)}><path d="M -30 0 L -30 -40 L 0 -64 L 30 -40 L 30 0 Z" fill="#5A5A7A" stroke="#9A9AC8" strokeWidth={2} /><rect x={-8} y={-24} width={16} height={24} fill="#FFD27A" /></g>)}
    <Count t={t} to={1500000} dur={36} x={960} y={360} s={150} c={GOLD} sub="HOMES" />
  </g>
);
export const G257: S = ({ t }) => (   // an open envelope: four sticks of gum
  <g>
    <Bg id="g257" a="#3A2A3A" b="#100A10" />
    <Envelope x={960} y={560} s={2.4} open={clamp(t / 16)} sticks={t > 14 ? 4 : 0} />
    <T x={960} y={720} s={90} c={GOLD} k={popIn(t - 20, 6)}>4 FREE STICKS</T>
  </g>
);
export const G258: S = ({ t }) => (   // a train of mail cars
  <g>
    <Back id="g258" t={t} top="#7AA0C8" mid="#F0E8D8" hz={680} lx={1500} ly={180} lc="#FFF" sun far={<Hills base={680} c="#7A9A5A" seed="g258" amp={80} />} />
    <rect x={-400} y={680} width={2800} height={600} fill="#8AA05A" />
    <rect x={-400} y={820} width={2800} height={20} fill="#5A4A3A" />
    <Train x={lerp(2200, 400, clamp(t / 60))} base={820} s={1.0} t={t} cars={5} c="#2A3A6A" />
    <Tag t={t - 6} x={960} y={180} text="U.S. MAIL" c={GOLD} s={50} />
  </g>
);
export const G259: S = ({ t }) => (   // counter: 7,000,000
  <g>
    <Bg id="g259" a="#2A3A2A" b="#0A100A" />
    {Array.from({ length: 40 }, (_, i) => <g key={i} transform={`translate(${random(`ev${i}`) * 1920} ${random(`ew${i}`) * 1080 + (t * (2 + (i % 3))) % 200 - 100}) rotate(${i * 23})`} opacity={0.35}><Envelope x={0} y={0} s={0.35} /></g>)}
    <Count t={t} to={7000000} dur={36} x={960} y={520} s={190} c={GOLD} sub="STICKS... AND COUNTING" />
  </g>
);
export const G260: S = ({ t }) => (   // a toddler's birthday, cake with two candles, a gum envelope
  <g>
    <Kitchen t={t} id="g260" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${200 + i * 200} 120 q 100 40 200 0`} stroke={['#FF6FA8', '#5AB0FF', '#F4D03A'][i % 3]} strokeWidth={8} fill="none" />)}
    <g transform="translate(960 640)"><rect x={-140} y={-80} width={280} height={80} fill="#F4D0E0" stroke={INK} strokeWidth={5} /><rect x={-140} y={-100} width={280} height={30} fill="#FFF" />{[-40, 40].map((x) => <g key={x}><rect x={x - 8} y={-170} width={16} height={70} fill="#5AB0FF" /><path d={`M ${x} -176 Q ${x - 10} -200 ${x} -220 Q ${x + 10} -200 ${x} -176`} fill="#FFD27A" /></g>)}</g>
    <Man who="kidG" x={640} floor={900} t={t} s={1.0} hs={1.2} pose={pCheer(s(t))} face="happy" />
    <Envelope x={1260} y={660} s={0.9} open={clamp((t - 10) / 10)} sticks={t > 20 ? 4 : 0} />
    <T x={1260} y={460} s={56} c={GOLD} k={popIn(t - 20, 6)}>HAPPY 2nd!</T>
  </g>
);
export const G261: S = ({ t }) => (   // Wrigley winks
  <g>
    <Bg id="g261" a="#4A2A3A" b="#140A10" />
    <Man who="wrigley" x={960} floor={1330} t={t} s={2.6} pose={pStand(s(t))} face={t > 10 && t < 24 ? 'sly' : 'grin'} blinkT={10} />
    {t > 10 && t < 24 ? <g transform="translate(1180 260)">{[0, 1, 2].map((i) => <line key={i} x1={0} y1={0} x2={40 + i * 10} y2={-40 + i * 30} stroke={GOLD} strokeWidth={8} strokeLinecap="round" />)}</g> : null}
  </g>
);
export const G262: S = ({ t }) => (   // piles of money in a bank vault
  <g>
    <Bg id="g262" a="#3A3A30" b="#100E0A" />
    <circle cx={1600} cy={500} r={300} fill="#6A6A70" stroke="#3A3A40" strokeWidth={20} />{Array.from({ length: 8 }, (_, i) => <line key={i} x1={1600} y1={500} x2={1600 + Math.cos(i * 0.785) * 240} y2={500 + Math.sin(i * 0.785) * 240} stroke="#4A4A50" strokeWidth={10} />)}
    {Array.from({ length: 30 }, (_, i) => { const row = Math.floor(i / 8); return <g key={i} transform={`translate(${300 + (i % 8) * 120 + row * 60} ${880 - row * 60})`}><rect x={-60} y={-50} width={120} height={50} fill="#5A8A4A" stroke="#2A4A2A" strokeWidth={3} /><rect x={-16} y={-50} width={32} height={50} fill="#E8D8A8" /></g>; })}
    {Array.from({ length: 10 }, (_, i) => <Coin key={i} x={300 + random(`vc${i}`) * 1000} y={880 + random(`vd${i}`) * 60} s={0.5} />)}
    <Glow x={700} y={700} r={500} c={GOLD} o={0.15} />
  </g>
);
export const G263: S = ({ t }) => {   // a baseball game, a batter hits
  const swing = clamp((t - 12) / 6);
  return (
    <g>
      <Back id="g263" t={t} top="#5A9AD8" mid="#F0F0E0" hz={520} lx={1500} ly={180} lc="#FFF" sun />
      <rect x={-400} y={360} width={2800} height={160} fill="#3A4A6A" />{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={i * 34} cy={400 + (i % 3) * 30} r={10} fill={['#C83A3A', '#3A6AC8', '#F4F4EE'][i % 3]} />)}
      <rect x={-400} y={520} width={2800} height={800} fill="#4A9A4A" />
      <path d="M 960 1000 L 600 700 L 960 560 L 1320 700 Z" fill="#C8A070" opacity={0.6} />
      <Man who="kid" hat="cap" wear="uniform" x={860} floor={960} t={t} s={1.5} pose={(() => { const p = pStand(s(t)); p.ar = [lerp(2.6, -0.4, swing), lerp(1.2, 0.2, swing)]; p.al = [lerp(2.6, -0.4, swing), 1.2]; p.lean = lerp(-0.1, 0.2, swing); return p; })()} face="angry" hold={<line x1={0} y1={0} x2={0} y2={-160} stroke="#C8A070" strokeWidth={16} strokeLinecap="round" />} />
      {swing >= 1 ? <circle cx={1060 + (t - 18) * 30} cy={600 - (t - 18) * 14} r={14} fill="#FFF" stroke={INK} strokeWidth={3} /> : <circle cx={lerp(1500, 1060, clamp(t / 18))} cy={680} r={14} fill="#FFF" stroke={INK} strokeWidth={3} />}
      {swing >= 1 && t < 26 ? <T x={1200} y={500} s={70} c={GOLD}>CRACK!</T> : null}
      <Label t={t - 6} x={480} y={180} text="CHICAGO CUBS" s={44} />
    </g>
  );
};
export const G264: S = ({ t }) => (   // an island off California at sunset with a casino building
  <g>
    <Back id="g264" t={t} top="#3A3A7A" mid="#F09060" hz={620} lx={300} ly={560} lc="#FFC890" sun />
    <rect x={-400} y={620} width={2800} height={700} fill="#2A4A7A" /><Ripple t={t} y={660} c="#F0B080" o={0.4} />
    <path d="M 600 640 Q 800 380 1100 420 Q 1400 360 1700 520 Q 1800 600 1900 640 Z" fill="#4A5A3A" />
    <g transform="translate(1000 640)"><path d="M -140 0 L -140 -120 Q 0 -200 140 -120 L 140 0 Z" fill="#F4E8D8" stroke="#8A7A6A" strokeWidth={4} /><path d="M -150 -120 Q 0 -230 150 -120" fill="#C83A3A" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-120 + i * 44} y={-80} width={22} height={50} fill="#FFD27A" opacity={0.7} />)}</g>
    {[0, 1].map((i) => <path key={i} d={`M ${(t * 2 + i * 500) % 2200 - 100} ${720 + i * 60} l 40 0 l -10 -40 Z`} fill="#F4F4EE" />)}
    <Label t={t - 6} x={480} y={200} text="CATALINA ISLAND" s={44} />
  </g>
);
export const G265: S = ({ t }) => (   // a ballpark entrance sign: WRIGLEY FIELD
  <g>
    <Back id="g265" t={t} top="#5A9AD8" mid="#F0F0E0" hz={880} lx={1500} ly={180} lc="#FFF" sun />
    <rect x={200} y={460} width={1520} height={420} fill="#5A4A4A" stroke={INK} strokeWidth={6} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${260 + i * 145} 880 L ${260 + i * 145} 700 Q ${330 + i * 145} 620 ${400 + i * 145} 700 L ${400 + i * 145} 880 Z`} fill="#2A2020" />)}
    <g transform={`translate(960 330) scale(${popIn(t - 4, 8)})`}><rect x={-520} y={-110} width={1040} height={220} rx={14} fill="#2A2A6A" stroke="#C83A3A" strokeWidth={10} /><text y={-20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill="#F4F4EE">WRIGLEY FIELD</text><text y={70} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill={GOLD}>HOME OF CHICAGO CUBS</text></g>
  </g>
);
export const G266: S = ({ t }) => {   // a path: soap → can → gum → island, Wrigley walks along it
  const w = walkX(s(t), 160, 280, 0, 99);
  return (
    <g>
      <Bg id="g266" a="#2A3A4A" b="#0A1018" />
      <path d="M 100 860 L 1820 860" stroke="#F4EEDC" strokeWidth={8} strokeDasharray="30 20" />
      {[[400, 'SOAP'], [800, 'BAKING POWDER'], [1200, 'GUM'], [1600, 'ISLAND']].map(([x, l], i) => <g key={i} opacity={w.x > (x as number) - 200 ? 1 : 0.3}><g transform={`translate(${x} 520)`}>{i === 0 ? <Soap x={0} y={0} s={1.4} /> : i === 1 ? <Can x={0} y={0} s={0.9} /> : i === 2 ? <Pack x={0} y={0} s={1.2} c={MINT} label="GUM" /> : <path d="M -110 40 Q -60 -60 0 -40 Q 60 -80 110 40 Z" fill="#5A7A4A" stroke={INK} strokeWidth={4} />}</g><text x={x as number} y={660} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={34} fill={BONE}>{l}</text>{i < 3 ? <Arrow x1={(x as number) + 110} y1={520} x2={(x as number) + 290} y2={520} t={30} c={GOLD} w={8} /> : null}</g>)}
      <Man who="wrigley" x={w.x} floor={860} t={t} s={1.1} pose={w.pose} face="grin" />
    </g>
  );
};
