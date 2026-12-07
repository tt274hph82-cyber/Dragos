import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import {
  T, Head, GOLD, RED, BONE, Fill, Back, Hills, Label, Count, Speech, PinMap, popIn, clamp, lerp, easeOut, INK, XOut,
  Flame, Rock, Coin, Man, pStand, pTalk, pPoint, pRaise, pShrug, pOffer, pHoldOut, pSit, pSlump, pBend, pCross, pScratch, pRead, pCheer, pSalute, pWave, pFacepalm, pCower, pStir, pKnead, pPush, pDrag, walkX, ease,
  PINK, SAP, CHICLE, WAX, Bg, Glow, Spot, Motes, Stamp, Tag, Arrow, Year, Ripple, Tree, Rain, Kettle, Bottle, Crate, Counter2, Shelf, Window, Planks, Desk, Storefront, StreetLamp, Cobbles, Brownstones, Horse, Cannon, Ship, Carriage, Leg, Coffin, Check, Cross, Lantern, Shadow, Paper, Card, Frame, Ball, Lump, Clock,
} from './kit';
import { run } from './rig';

// Shots G136-G203: the leg's funeral and capture, the Illinois museum, Santa Anna's exile on Staten Island,
// his chicle-rubber plan with Thomas Adams, the failed experiments, the drugstore and the "chew it" idea.
type S = React.FC<ShotProps>;
const s = (t: number) => t / 30;

const Plaza: React.FC<{ t: number; id: string; night?: boolean }> = ({ t, id, night }) => (
  <g>
    <Back id={id} t={t} top={night ? '#0E1022' : '#4A8AD0'} mid={night ? '#3A2A4A' : '#F4E8D0'} hz={700} lx={1500} ly={180} lc={night ? '#DDE4FF' : '#FFF8E0'} moon={night} sun={!night} stars={night} />
    <g>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-100 + i * 560} y={360} width={480} height={340} fill={night ? '#2A2030' : '#D8C0A0'} stroke={night ? '#120E16' : '#8A7A5A'} strokeWidth={4} />{Array.from({ length: 4 }, (_, q) => <rect key={q} x={-60 + i * 560 + q * 110} y={420} width={60} height={100} fill={night ? '#FFD27A' : '#5A6A7A'} opacity={night ? 0.6 : 1} />)}</g>)}</g>
    <rect x={-400} y={700} width={2800} height={600} fill={night ? '#2A2228' : '#B8A890'} />
    <Cobbles y={700} c={night ? '#1E1820' : '#9A8A78'} seed={id} />
  </g>
);
const Monument: React.FC<{ x: number; base: number; s?: number; open?: number; c?: string }> = ({ x, base, s: sc = 1, open = 0, c = '#D8D0C0' }) => (
  <g transform={`translate(${x} ${base}) scale(${sc})`}>
    <rect x={-160} y={-80} width={320} height={80} fill={c} stroke="#5A5448" strokeWidth={5} />
    <rect x={-60} y={-560} width={120} height={480} fill={c} stroke="#5A5448" strokeWidth={5} />
    {Array.from({ length: 5 }, (_, i) => <line key={i} x1={-40 + i * 20} y1={-550} x2={-40 + i * 20} y2={-90} stroke="#A8A090" strokeWidth={3} />)}
    <rect x={-90} y={-590} width={180} height={30} fill={c} stroke="#5A5448" strokeWidth={5} />
    <g transform={`translate(0 -590) rotate(${-open * 40}) translate(${open * -60} ${-open * 40})`}><path d="M -50 0 Q -70 -80 -30 -100 L 30 -100 Q 70 -80 50 0 Z" fill="#B8A070" stroke="#5A4A30" strokeWidth={5} /><rect x={-30} y={-130} width={60} height={30} fill="#B8A070" stroke="#5A4A30" strokeWidth={4} /></g>
  </g>
);
const Camp: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Back id={id} t={t} top="#5A8AC0" mid="#F0E0C0" hz={640} lx={1500} ly={180} lc="#FFF8E0" sun far={<Hills base={640} c="#7A8A5A" seed={id} amp={180} />} />
    <rect x={-400} y={640} width={2800} height={700} fill="#8A8A5A" />
  </g>
);
const Tent: React.FC<{ x: number; base: number; s?: number; c?: string }> = ({ x, base, s: sc = 1, c = '#E8E0C8' }) => (
  <g transform={`translate(${x} ${base}) scale(${sc})`}><path d="M -160 0 L 0 -200 L 160 0 Z" fill={c} stroke="#6A6450" strokeWidth={5} /><path d="M -20 0 L 0 -200 L 30 0 Z" fill="#5A5448" /><line x1={0} y1={-200} x2={0} y2={-240} stroke="#4A3A2A" strokeWidth={6} /></g>
);
const Harbor: React.FC<{ t: number; id: string; rain?: boolean; dusk?: boolean }> = ({ t, id, rain, dusk }) => (
  <g>
    <Back id={id} t={t} top={rain ? '#3A4250' : dusk ? '#3A3A6A' : '#6A8AB0'} mid={rain ? '#7A8290' : dusk ? '#F0A070' : '#E0E4E8'} hz={600} lx={1500} ly={dusk ? 560 : 200} lc={dusk ? '#FFC890' : '#FFF'} sun={dusk} />
    <rect x={-400} y={600} width={2800} height={800} fill={rain ? '#2A3440' : '#3A5A7A'} />
    <Ripple t={t} y={640} c={dusk ? '#F0B080' : '#9AB0C8'} o={0.4} />
    {rain ? <Rain t={t} /> : null}
  </g>
);
const Lab: React.FC<{ t: number; id: string; dim?: boolean }> = ({ t, id, dim }) => (
  <g>
    <Bg id={id} a={dim ? '#2A241E' : '#4A3A2C'} b="#100A06" />
    <Planks x={-400} y={-200} w={2800} h={1000} c={dim ? '#2E2218' : '#4A3424'} />
    <Window x={1400} y={140} w={300} h={360} c={dim ? '#3A4A6A' : '#D8E8F0'} />
    <Shelf x={600} y={300} w={800} items={<g>{Array.from({ length: 7 }, (_, i) => <Bottle key={i} x={260 + i * 110} y={250} s={0.45} c={['#8A5A34', '#5A7A4A', '#C8A060', '#6A6AA8'][i % 4]} />)}</g>} />
    <rect x={-400} y={800} width={2800} height={500} fill="#2A1C12" />
  </g>
);
const Bench: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 1000 }) => (
  <g><rect x={x - w / 2} y={y} width={w} height={36} fill="#6A4428" stroke={INK} strokeWidth={5} /><rect x={x - w / 2 + 30} y={y + 36} width={26} height={200} fill="#4A2E1C" /><rect x={x + w / 2 - 56} y={y + 36} width={26} height={200} fill="#4A2E1C" /></g>
);
const Drugstore: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#6A4A30" b="#2A1A10" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#5A3A24" />
    <Shelf x={960} y={260} w={1700} items={<g>{Array.from({ length: 13 }, (_, i) => <Bottle key={i} x={190 + i * 128} y={210} s={0.5} c={['#3A6AA8', '#8A3A2A', '#5A8A4A', '#C8A060'][i % 4]} />)}</g>} />
    <Shelf x={960} y={480} w={1700} items={<g>{Array.from({ length: 11 }, (_, i) => <rect key={i} x={180 + i * 150} y={400} width={100} height={80} rx={8} fill={['#E8D0A0', '#C8A060', '#A86A3A'][i % 3]} stroke={INK} strokeWidth={3} />)}</g>} />
  </g>
);

export const G136: S = ({ t }) => (   // "state funeral": a procession carries a tiny coffin, drums
  <g>
    <Plaza t={t} id="g136" />
    {[0, 1, 2, 3, 4, 5].map((i) => { const w = walkX(s(t) + i * 0.17, -200 + i * 230, 60, 0, 99); return <Man key={i} who={i === 2 || i === 3 ? 'soldierMx' : i === 5 ? 'santa' : 'soldierMx'} x={w.x} floor={900} t={t} s={1.2} pose={i === 2 || i === 3 ? (() => { const p = w.pose; p.ar = [1.6, 1.0]; p.al = [1.6, 1.0]; return p; })() : w.pose} face="sad" />; })}
    <g transform={`translate(${-200 + 2.5 * 230 + s(t) * 60} 590)`}><Coffin x={0} y={0} s={0.45} leg /></g>
    {Array.from({ length: 2 }, (_, i) => <g key={i} transform={`translate(${-200 + i * 230 + s(t) * 60 + 30} 720)`}><ellipse rx={36} ry={16} fill="#C83A3A" stroke={INK} strokeWidth={3} /><rect x={-36} y={0} width={72} height={36} fill="#C83A3A" stroke={INK} strokeWidth={3} /></g>)}
    <T x={1500} y={260} s={60} c={GOLD} k={popIn(t - 10, 6)}>BOOM... BOOM...</T>
  </g>
);
export const G137: S = ({ t }) => (   // "Speeches": a man gives a speech from a stand with flags
  <g>
    <Plaza t={t} id="g137" />
    <rect x={760} y={620} width={400} height={240} fill="#6A3A2A" stroke={INK} strokeWidth={5} />
    {[700, 1220].map((x) => <g key={x}><line x1={x} y1={300} x2={x} y2={860} stroke="#4A3A2A" strokeWidth={8} /><g transform={`translate(${x} 300) skewY(${Math.sin(t * 0.15) * 4})`}><rect x={0} y={0} width={60} height={100} fill="#2A8A4A" /><rect x={60} y={0} width={60} height={100} fill="#FFF" /><circle cx={90} cy={50} r={15} fill="#9A6A2A" /><path d="M 78 58 Q 90 70 102 58" stroke="#2A8A4A" strokeWidth={4} fill="none" /><rect x={120} y={0} width={60} height={100} fill="#C83A3A" /></g></g>)}
    <Man who="official" x={960} floor={700} t={t} s={1.05} pose={pTalk(s(t))} face="talk" />
    {[300, 480, 1440, 1620].map((x, i) => <Man key={x} who="soldierMx" x={x} floor={920} t={t} s={1.1} dir={x < 960 ? 1 : -1} pose={pStand(s(t), `sp${i}`)} face="sad" />)}
  </g>
);
export const G138: S = ({ t }) => (   // "Cannons": a cannon salute fires
  <g>
    <Plaza t={t} id="g138" />
    {[500, 960, 1420].map((x, i) => { const f = (t - i * 8) % 30; return <g key={x}><Cannon x={x} base={900} s={1.1} fire={f} />{f >= 0 && f < 10 ? <g><circle cx={x + 200} cy={720} r={40 + f * 14} fill="#E8E0D0" opacity={0.6 - f * 0.05} filter="url(#gsB6)" /><circle cx={x + 180} cy={730} r={30} fill="#FFD27A" opacity={1 - f / 6} /></g> : null}</g>; })}
    {t % 30 < 6 ? <T x={960} y={300} s={130} c={GOLD}>BOOM!</T> : null}
  </g>
);
export const G139: S = ({ t }) => (   // "fancy monument": a column in Mexico City with an urn on top
  <g>
    <Plaza t={t} id="g139" />
    <Monument x={960} base={880} s={1.1} />
    <Label t={t - 6} x={1520} y={220} text="MEXICO CITY" s={46} />
  </g>
);
export const G140: S = ({ t }) => (   // "For a leg": close on the urn with a carved leg
  <g>
    <Bg id="g140" a="#4A6A9A" b="#1A2A40" />
    <g transform="translate(960 600) scale(3.2)"><path d="M -60 60 Q -90 -60 -40 -100 L 40 -100 Q 90 -60 60 60 Z" fill="#B8A070" stroke="#5A4A30" strokeWidth={3} /><rect x={-40} y={-130} width={80} height={30} fill="#B8A070" stroke="#5A4A30" strokeWidth={3} /><g transform="translate(0 -20) scale(0.28)"><Leg x={0} y={0} s={1} rot={-90} /></g></g>
    <Stamp t={t - 12} x={1460} y={300} text="FOR A LEG." c={RED} s={80} rot={-4} />
  </g>
);
export const G141: S = ({ t }) => (   // "couple years later": an angry crowd with torches at night
  <g>
    <Plaza t={t} id="g141" night />
    <Monument x={1500} base={760} s={0.8} c="#8A8478" />
    {Array.from({ length: 8 }, (_, i) => <Man key={i} who={i % 3 ? 'farmer' : 'soldierMx'} hat={(['cap', 'brim', 'none', 'straw'] as const)[i % 4]} x={120 + i * 150} floor={900 + (i % 2) * 30} t={t + i * 7} s={1.15} pose={pRaise(s(t + i * 7), 0.8 + 0.2 * Math.sin(t * 0.3 + i))} face="angry" rim="#FF9A4A" hold={i % 2 ? <g><rect x={-6} y={-60} width={12} height={80} fill="#5A3A20" /><Flame x={0} y={-60} t={t + i * 5} s={0.4} /></g> : undefined} />)}
    <Glow x={600} y={500} r={600} c="#FF8A3A" o={0.3} />
  </g>
);
export const G142: S = ({ t }) => (   // "angry": they pry open the monument
  <g>
    <Plaza t={t} id="g142" night />
    <Monument x={960} base={920} s={1.2} c="#8A8478" open={clamp((t - 20) / 15)} />
    {[700, 1220].map((x, i) => <Man key={x} who="farmer" hat="cap" x={x} floor={920} t={t} s={1.3} dir={i ? -1 : 1} pose={pPush(s(t) * 0.2)} face="angry" rim="#FF9A4A" />)}
    <Glow x={960} y={400} r={500} c="#FF8A3A" o={0.25} />
  </g>
);
export const G143: S = ({ t }) => {   // "drags it": a boy drags the leg on a rope through the street, crowd cheers
  const w = walkX(s(t), 300, 180, 0, 99);
  return (
    <g>
      <Plaza t={t} id="g143" night />
      {[200, 420, 1500, 1720].map((x, i) => <Man key={x} who="farmer" hat="straw" x={x} floor={760} t={t + i * 5} s={0.8} pose={pCheer(s(t + i * 5))} face="happy" rim="#FF9A4A" />)}
      <Man who="kid" x={w.x} floor={920} t={t} s={1.3} pose={(() => { const p = w.pose; p.al = [-1.6, 0.2]; p.lean = 0.15; return p; })()} face="grin" rim="#FF9A4A" />
      <path d={`M ${w.x - 60} 720 Q ${w.x - 200} 880 ${w.x - 360} 880`} stroke="#C8A070" strokeWidth={5} fill="none" />
      <g transform={`translate(${w.x - 440} 860) rotate(${Math.sin(t * 0.4) * 5})`}><Leg x={0} y={0} s={0.7} rot={-90} /></g>
    </g>
  );
};
export const G144: S = ({ t }) => (   // "And the fake one": a cork-and-wood leg on a stand
  <g>
    <Bg id="g144" a="#3A2A20" b="#100A06" />
    <Spot x={960} base={880} w={500} o={0.2} />
    <rect x={860} y={840} width={200} height={40} fill="#4A2E1C" />
    <Leg x={960} y={500} s={1.6} glow />
    <Tag t={t - 6} x={520} y={380} text="CORK" c={GOLD} s={48} /><Tag t={t - 12} x={1420} y={560} text="WOOD" c={GOLD} s={48} />
    <Arrow x1={620} y1={420} x2={880} y2={460} t={t - 8} c={GOLD} /><Arrow x1={1300} y1={580} x2={1040} y2={620} t={t - 14} c={GOLD} />
  </g>
);
export const G145: S = ({ t }) => (   // "1847": a camp at Cerro Gordo
  <g>
    <Camp t={t} id="g145" />
    {[300, 640, 1300, 1640].map((x, i) => <Tent key={x} x={x} base={820 + (i % 2) * 30} s={1.1} />)}
    <line x1={960} y1={340} x2={960} y2={800} stroke="#4A3A2A" strokeWidth={8} /><g transform={`translate(960 340) skewY(${Math.sin(t * 0.15) * 4})`}><rect width={60} height={100} fill="#2A8A4A" /><rect x={60} width={60} height={100} fill="#FFF" /><circle cx={90} cy={50} r={15} fill="#9A6A2A" /><path d="M 78 58 Q 90 70 102 58" stroke="#2A8A4A" strokeWidth={4} fill="none" /><rect x={120} width={60} height={100} fill="#C83A3A" /></g>
    <Year t={t} y="1847" x={480} yy={240} s={110} />
    <Label t={t - 6} x={480} y={430} text="CERRO GORDO" s={44} />
  </g>
);
export const G146: S = ({ t }) => (   // "roast chicken": Santa Anna eats at a table, his fake leg beside him
  <g>
    <Bg id="g146" a="#E8D8B0" b="#8A7A5A" />
    <path d="M -100 1000 L 960 60 L 2020 1000 Z" fill="#E8E0C8" opacity={0.5} />
    <rect x={540} y={700} width={840} height={30} fill="#7A5232" stroke={INK} strokeWidth={4} /><rect x={580} y={730} width={20} height={200} fill="#5A3A20" /><rect x={1320} y={730} width={20} height={200} fill="#5A3A20" />
    <g transform="translate(1080 670)"><ellipse rx={130} ry={24} fill="#F4F4EE" stroke="#A8A8A0" strokeWidth={4} /><path d="M -80 -10 Q -90 -90 0 -96 Q 90 -90 80 -10 Z" fill="#C8782A" stroke="#7A4A1A" strokeWidth={4} /><path d="M 70 -40 L 120 -80" stroke="#E8D0A0" strokeWidth={14} strokeLinecap="round" /></g>
    <Man who="santa" x={760} floor={920} t={t} s={1.5} peg pose={(() => { const p = pSit(s(t), 1, 140); p.ar = [1.3 + 0.2 * Math.sin(t * 0.4), 1.6]; return p; })()} face="chew" />
    <g transform="translate(420 760) rotate(-10)"><Leg x={0} y={0} s={0.7} /></g>
  </g>
);
export const G147: S = ({ t }) => (   // "American soldiers": Illinois soldiers charge over the hill
  <g>
    <Camp t={t} id="g147" />
    <path d="M -400 700 Q 400 560 960 620 Q 1500 680 2400 600 L 2400 1300 L -400 1300 Z" fill="#7A7A4A" />
    {Array.from({ length: 6 }, (_, i) => { const w = walkX(s(t) + i * 0.2, 1900 + i * 120, -260, 0, 99, run); return <Man key={i} who="soldierUs" x={w.x} floor={700 + (i % 2) * 40} t={t} s={1.0} dir={-1} pose={w.pose} face="angry" />; })}
    <Label t={t - 6} x={480} y={200} text="ILLINOIS VOLUNTEERS" s={44} />
  </g>
);
export const G148: S = ({ t }) => {   // "He jumps on a horse": gallops off, chicken leg in hand
  const x = lerp(1400, 200, clamp(t / 90));
  return (
    <g>
      <Camp t={t} id="g148" />
      <Tent x={1600} base={820} s={1.2} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={x + 300 + i * 60} cy={880 - i * 6} r={30 + i * 8} fill="#C8B890" opacity={0.5 - i * 0.05} filter="url(#gsB6)" />)}
      <g transform={`translate(${x} 0) scale(-1 1) translate(${-x} 0)`}><Horse x={x} base={900} s={1.2} t={t} run /></g>
      <Man who="santa" x={x} floor={640} t={t} s={1.1} dir={-1} peg pose={(() => { const p = pSit(s(t), 1, 0); p.ar = [2.4, 0.3]; p.lean = -0.2; return p; })()} face="shock" hold={<path d="M 0 0 L 20 -30" stroke="#C8782A" strokeWidth={16} strokeLinecap="round" />} />
    </g>
  );
};
export const G149: S = ({ t }) => (   // "leaves the leg": the fake leg alone on the chair, dust settling
  <g>
    <Bg id="g149" a="#E8D8B0" b="#8A7A5A" />
    <g transform="translate(960 900)"><rect x={-110} y={-200} width={220} height={20} fill="#7A5232" stroke={INK} strokeWidth={4} /><rect x={-100} y={-180} width={16} height={180} fill="#5A3A20" /><rect x={84} y={-180} width={16} height={180} fill="#5A3A20" /><rect x={84} y={-460} width={16} height={280} fill="#5A3A20" /></g>
    <Leg x={960} y={600} s={1.1} rot={-15} />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={400 + random(`ds${i}`) * 1100} cy={300 + random(`dt${i}`) * 500 + t * 0.6} r={4 + random(`du${i}`) * 6} fill="#C8B890" opacity={0.5} />)}
  </g>
);
export const G150: S = ({ t }) => (   // "soldiers": they cheer and hold up the leg like a trophy
  <g>
    <Camp t={t} id="g150" />
    {[560, 800, 1120, 1360].map((x, i) => <Man key={x} who="soldierUs" x={x} floor={900} t={t + i * 6} s={1.3} pose={i === 1 ? pRaise(s(t), 1) : pCheer(s(t + i * 6))} face="grin" hold={i === 1 ? <g transform="translate(0 -70) scale(0.4)"><Leg x={0} y={0} s={1} rot={-90} /></g> : undefined} />)}
    <T x={960} y={300} s={90} c={GOLD} k={popIn(t - 8, 6)}>TROPHY!</T>
  </g>
);
export const G151: S = ({ t }) => (   // "still there": a museum glass case with the leg, ILLINOIS label
  <g>
    <Bg id="g151" a="#2A2A30" b="#0A0A10" />
    <Spot x={960} base={860} w={600} o={0.22} />
    <rect x={640} y={760} width={640} height={140} fill="#3A2A20" stroke={INK} strokeWidth={5} />
    <rect x={680} y={260} width={560} height={500} fill="#BFE6FF" opacity={0.12} stroke="#DDEEF8" strokeWidth={5} />
    <path d="M 700 280 L 780 280 L 700 400 Z" fill="#FFF" opacity={0.2} />
    <Leg x={960} y={480} s={1.2} rot={-90} glow />
    <rect x={800} y={800} width={320} height={60} fill="#C8A060" /><text x={960} y={842} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill="#2A1A10">ILLINOIS</text>
    <Label t={t - 8} x={960} y={160} text="STILL ON DISPLAY TODAY" s={46} />
  </g>
);
export const G152: S = ({ t }) => (   // "People asked": a letter PLEASE RETURN THE LEG
  <g>
    <Bg id="g152" a="#2A3A2A" b="#0A100A" />
    <Paper x={960} y={520} w={760} h={600} rot={-3} title="DEAR ILLINOIS," lines={4}>
      <text x={0} y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#8A2A1A">PLEASE RETURN</text>
      <text x={0} y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#8A2A1A">THE LEG.</text>
    </Paper>
  </g>
);
export const G153: S = ({ t }) => (   // "Illinois said": NOPE stamp
  <g>
    <Bg id="g153" a="#2A3A2A" b="#0A100A" />
    <Paper x={960} y={520} w={760} h={600} rot={-3} title="DEAR ILLINOIS," lines={4}>
      <text x={0} y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#8A2A1A">PLEASE RETURN</text>
      <text x={0} y={130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#8A2A1A">THE LEG.</text>
    </Paper>
    <Stamp t={t - 4} x={960} y={520} text="NOPE." c={RED} s={200} rot={-14} />
  </g>
);
export const G154: S = ({ t }) => (   // "You can't make this up": THIS IS REAL over the leg photo
  <g>
    <Bg id="g154" a="#1A1A22" b="#06060A" />
    <g transform="translate(960 500) rotate(3)"><rect x={-360} y={-300} width={720} height={560} fill="#F4EEDC" stroke="#8A8070" strokeWidth={4} /><rect x={-320} y={-260} width={640} height={420} fill="#8A7A5A" /><g transform="translate(0 -50)"><Leg x={0} y={0} s={1} rot={-90} /></g></g>
    <Stamp t={t - 8} x={960} y={520} text="THIS IS REAL" c={RED} s={110} rot={-10} />
  </g>
);
export const G155: S = ({ t }) => (   // "So he lost": scoreboard of losses
  <g>
    <Bg id="g155" a="#2A1A1A" b="#0A0606" />
    <rect x={460} y={140} width={1000} height={700} rx={20} fill="#1A1A1A" stroke="#6A6A6A" strokeWidth={8} />
    <text x={960} y={230} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={GOLD}>LOSSES</text>
    {['WARS', 'TEXAS', 'HIS JOB'].map((l, i) => <g key={l} opacity={clamp((t - 6 - i * 10) / 6)}><text x={560} y={360 + i * 140} fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#F4F4EE">{l}</text><line x1={540} y1={340 + i * 140} x2={1380} y2={340 + i * 140} stroke={RED} strokeWidth={10} opacity={clamp((t - 12 - i * 10) / 4)} /></g>)}
  </g>
);
export const G155b: S = ({ t }) => (   // "twice": two leg icons side by side, both crossed out
  <g>
    <Bg id="g155b" a="#2A1A1A" b="#0A0606" />
    {[660, 1260].map((x, i) => <g key={x}><Leg x={x} y={500} s={1.1} rot={-90} /><Cross t={t - 8 - i * 8} x={x} y={500} s={1.6} /></g>)}
    <T x={960} y={800} s={110} c="#FF5A4A" k={popIn(t - 20, 6)}>LEG ×2</T>
  </g>
);
export const G156: S = ({ t }) => {   // "kicked out": walking up a ship gangplank in the rain
  const k = clamp(t / 70);
  return (
    <g>
      <Harbor t={t} id="g156" rain />
      <Ship x={1500} base={700} s={1.4} t={t} c="#1A1A22" />
      <rect x={-400} y={760} width={1200} height={500} fill="#3A2E24" />
      <line x1={760} y1={780} x2={1200} y2={560} stroke="#5A3A20" strokeWidth={22} />
      <Man who="santaOld" x={lerp(500, 1150, k)} floor={lerp(780, 590, clamp((k - 0.4) / 0.6))} t={t} s={1.2} peg pose={walkX(s(t), 0, 30, 0, 99).pose} face="sad" rim="#9AB0C8" />
      <Label t={t - 6} x={480} y={200} text="EXILE" s={50} />
    </g>
  );
};
export const G157: S = ({ t }) => (   // "where?": the ship arrives at New York harbor
  <g>
    <Harbor t={t} id="g157" />
    <g>{Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 130} y={460 - (i % 4) * 40} width={110} height={140 + (i % 4) * 40} fill="#5A6A7A" stroke="#3A4A5A" strokeWidth={3} />)}{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${100 + i * 340} 600 L ${100 + i * 340} 360 L ${120 + i * 340} 360 L ${120 + i * 340} 600`} fill="#3A4A5A" />)}</g>
    <Ship x={lerp(1900, 1200, ease(clamp(t / 60)))} base={780} s={1.2} t={t} />
    <Label t={t - 6} x={960} y={180} text="NEW YORK, 1860s" s={50} />
  </g>
);
export const G158: S = ({ t }) => (   // "Staten Island": a wooden house, his silhouette in the window
  <g>
    <Back id="g158" t={t} top="#3A3A5A" mid="#C8A0A0" hz={760} lx={300} ly={300} lc="#FFD8B0" />
    <rect x={-400} y={760} width={2800} height={600} fill="#4A5A3A" />
    <g transform="translate(960 800)"><rect x={-360} y={-380} width={720} height={380} fill="#C8B898" stroke="#5A4A38" strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={-360} y1={-380 + i * 32} x2={360} y2={-380 + i * 32} stroke="#A89878" strokeWidth={3} />)}<path d="M -400 -380 L 0 -560 L 400 -380 Z" fill="#5A3A2A" stroke="#3A2A1A" strokeWidth={6} /><rect x={-300} y={-140} width={600} height={30} fill="#8A7A5A" /><rect x={-60} y={-160} width={120} height={160} fill="#3A2A1A" />
      <rect x={140} y={-320} width={160} height={150} fill="#FFD27A" /><g transform="translate(220 -170)"><path d="M -40 0 L -30 -80 Q 0 -100 30 -80 L 40 0 Z" fill="#1A1410" /><circle cx={0} cy={-100} r={26} fill="#1A1410" /><path d="M -40 -118 L 40 -118 L 0 -140 Z" fill="#1A1410" /></g>
      <rect x={-300} y={-320} width={160} height={150} fill="#FFD27A" opacity={0.7} /></g>
    {[200, 1720].map((x) => <Tree key={x} x={x} base={800} kind="round" s={1.4} c="#3A4A2A" />)}
    <Label t={t - 6} x={960} y={160} text="STATEN ISLAND" s={50} />
  </g>
);
export const G159: S = ({ t }) => (   // "Old and broke": counting a few coins by candlelight
  <g>
    <Bg id="g159" a="#2A2018" b="#0A0806" />
    <Glow x={1180} y={560} r={360} c="#FFB060" o={0.4} />
    <rect x={500} y={700} width={1000} height={30} fill="#5A3A24" stroke={INK} strokeWidth={4} />
    <g transform="translate(1180 700)"><rect x={-14} y={-90} width={28} height={90} fill="#F4EEDC" /><path d="M 0 -96 Q -12 -120 0 -140 Q 12 -120 0 -96" fill="#FFD27A" /></g>
    {[0, 1, 2].map((i) => <Coin key={i} x={900 + i * 60} y={680} s={0.5} />)}
    <Man who="santaOld" x={680} floor={920} t={t} s={1.5} peg pose={(() => { const p = pSit(s(t), 1, 150); p.ar = [1.3, 0.9 + 0.2 * Math.sin(t * 0.3)]; p.lean = 0.3; p.head = 0.3; return p; })()} face="sad" look={[1, 0.8]} rim="#FFB060" />
  </g>
);
export const G160: S = ({ t }) => (   // "plannin'": a war map on the wall, pins, MEXICO circled
  <g>
    <Bg id="g160" a="#3A2A20" b="#100A06" />
    <rect x={360} y={120} width={1200} height={680} fill="#E8D8B0" stroke="#5A4A30" strokeWidth={10} />
    <path d="M 500 220 Q 800 180 1100 240 Q 1300 300 1300 420 Q 1200 520 1100 600 Q 1000 700 900 720 Q 800 640 760 560 Q 640 480 560 400 Q 480 320 500 220 Z" fill="#C8B888" stroke="#7A6A4A" strokeWidth={5} />
    <ellipse cx={980} cy={560} rx={200} ry={140} fill="none" stroke={RED} strokeWidth={10} strokeDasharray={1100} strokeDashoffset={1100 * (1 - clamp((t - 8) / 20))} />
    {[[700, 360], [880, 500], [1060, 620], [1180, 420]].map(([x, y], i) => <g key={i} opacity={clamp((t - i * 4) / 4)}><line x1={x} y1={y} x2={x} y2={y - 40} stroke="#3A3A3A" strokeWidth={4} /><circle cx={x} cy={y - 40} r={12} fill={RED} /></g>)}
    <text x={980} y={580} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#5A3A20">MEXICO</text>
  </g>
);
export const G161: S = ({ t }) => (   // "wants money": he lectures two bored businessmen
  <g>
    <Bg id="g161" a="#4A3A2C" b="#140E0A" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#3E2C20" />
    <Man who="santaOld" x={600} floor={920} t={t} s={1.5} peg pose={pPoint(s(t), 0.6 + 0.4 * Math.abs(Math.sin(t * 0.2)), 0.3)} face="talk" />
    {[1200, 1480].map((x, i) => <Man key={x} who="clerk" hat={i ? 'top' : 'bowler'} x={x} floor={920} t={t} s={1.45} dir={-1} pose={i ? pCross(s(t)) : (() => { const p = pStand(s(t)); p.ar = [1.4, 2.2]; p.head = 0.25; return p; })()} face={i ? 'neutral' : 'sleep'} />)}
    {t > 30 ? <T x={1340} y={300} s={60} c={BONE}>ZZZ</T> : null}
  </g>
);
export const G162: S = ({ t }) => (   // "And": crates unloaded from a ship
  <g>
    <Harbor t={t} id="g162" />
    <Ship x={1400} base={720} s={1.3} t={t} />
    <rect x={-400} y={760} width={1500} height={500} fill="#5A4A38" />
    <line x1={1100} y1={200} x2={1100} y2={lerp(300, 640, Math.abs(Math.sin(t * 0.04)))} stroke="#2A2A2A" strokeWidth={5} />
    <Crate x={1100} y={lerp(340, 680, Math.abs(Math.sin(t * 0.04)))} s={0.8} text="MEXICO" />
    {[300, 480].map((x, i) => <Crate key={x} x={x} y={720 - i * 0} s={0.9} text="MEXICO" />)}
    <Man who="farmer" hat="cap" wear="apron" x={700} floor={900} t={t} s={1.25} pose={pBend(s(t), 0.6)} face="neutral" />
  </g>
);
export const G162b: S = ({ t }) => {   // "story goes": a horse cart creaks along a dock with tarp-covered lumps
  const x = lerp(-200, 1100, clamp(t / 80));
  return (
    <g>
      <Harbor t={t} id="g162b" />
      <rect x={-400} y={740} width={2800} height={500} fill="#6A5440" />{Array.from({ length: 20 }, (_, i) => <line key={i} x1={i * 110} y1={740} x2={i * 110} y2={1100} stroke="#4A3A2A" strokeWidth={4} />)}
      <Horse x={x + 360} base={900} s={1.0} t={t} />
      <g transform={`translate(${x} 900)`}><rect x={-220} y={-160} width={440} height={90} fill="#7A5232" stroke={INK} strokeWidth={5} /><path d="M -210 -160 Q -150 -300 0 -310 Q 150 -300 210 -160 Z" fill="#5A6A4A" stroke={INK} strokeWidth={5} /><circle cx={-140} cy={-40} r={50} fill="none" stroke={INK} strokeWidth={10} transform={`rotate(${t * 6} -140 -40)`} /><circle cx={140} cy={-40} r={50} fill="none" stroke={INK} strokeWidth={10} /></g>
      <T x={1500} y={260} s={56} c={BONE} k={popIn(t - 20, 6)}>CREAK...</T>
    </g>
  );
};
export const G163: S = ({ t }) => (   // "chicle": a crate pried open, grey blocks
  <g>
    <Bg id="g163" a="#3A3028" b="#100C08" />
    <Crate x={960} y={640} s={1.8} text="CHICLE" open={clamp(t / 20)} />
    {t > 14 ? Array.from({ length: 6 }, (_, i) => <rect key={i} x={760 + (i % 3) * 140} y={460 - Math.floor(i / 3) * 60} width={120} height={70} rx={10} fill="#A8A498" stroke="#5A5650" strokeWidth={4} />) : null}
    <Label t={t - 16} x={960} y={180} text="CHICLE" s={56} />
  </g>
);
export const G164: S = ({ t }) => (   // "His idea: rubber": a busy 1860s New York street
  <g>
    <Back id="g164" t={t} top="#7A8AA0" mid="#E0D8C8" hz={720} lx={300} ly={200} lc="#FFF" />
    <Brownstones base={720} t={t} />
    <Cobbles y={720} c="#5A5250" />
    <g transform={`translate(${(t * 6) % 2400 - 300} 0)`}><Horse x={0} base={900} s={0.9} t={t} /><Carriage x={-260} base={900} s={0.9} spin={t * 6} /></g>
    {[300, 900, 1500].map((x, i) => <Man key={x} who="clerk" hat={(['top', 'bowler', 'top'] as const)[i]} x={x + (i % 2 ? -1 : 1) * s(t) * 50} floor={980} t={t} s={1.0} dir={i % 2 ? -1 : 1} pose={walkX(s(t) + i, 0, 50, 0, 99).pose} face="neutral" />)}
    <StreetLamp x={1200} base={1000} t={t} />
  </g>
);
export const G165: S = ({ t }) => (   // "Everybody wants rubber": close on a carriage wheel with a rubber tire
  <g>
    <Bg id="g165" a="#5A5250" b="#1A1616" />
    <g transform={`translate(960 540) rotate(${t * 4})`}><circle r={360} fill="none" stroke="#1A1A1A" strokeWidth={60} /><circle r={320} fill="none" stroke="#7A5232" strokeWidth={30} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.52) * 310} y2={Math.sin(i * 0.52) * 310} stroke="#7A5232" strokeWidth={20} />)}<circle r={60} fill="#5A3A20" stroke={INK} strokeWidth={6} /></g>
    <Tag t={t - 6} x={1500} y={200} text="RUBBER" c={GOLD} s={56} />
  </g>
);
export const G166: S = ({ t }) => (   // "Real money": price tags, rubber $$$ vs chicle ¢
  <g>
    <Bg id="g166" a="#1A3A2A" b="#061008" />
    {[[600, 'RUBBER', '$$$', '#4A4A56'], [1320, 'CHICLE', '¢', '#A8A498']].map(([x, l, p, c], i) => <g key={i} transform={`translate(${x} 520)`}><rect x={-200} y={-80} width={400} height={240} rx={30} fill={c as string} stroke={INK} strokeWidth={6} /><g transform={`translate(160 -100) rotate(${10 + Math.sin(t * 0.2 + i) * 6}) scale(${popIn(t - 6 - i * 10, 6)})`}><path d="M -100 -60 L 100 -60 L 140 0 L 100 60 L -100 60 Z" fill="#F4E8C4" stroke={INK} strokeWidth={5} /><text y={24} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill={i ? '#8A3A2A' : '#2A6A3A'}>{p}</text></g><text y={260} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={BONE}>{l}</text></g>)}
  </g>
);
export const G167: S = ({ t }) => (   // "Turn chicle into rubber": a flow chart CHICLE → RUBBER → $$$ → ARMY
  <g>
    <Bg id="g167" a="#E8D8B0" b="#A89870" />
    <g transform="translate(144 74) scale(0.85)">{['CHICLE', 'RUBBER', '$$$', 'ARMY'].map((l, i) => <g key={l} opacity={clamp((t - i * 10) / 6)}><rect x={160 + i * 440} y={420} width={320} height={140} rx={20} fill="#F4EEDC" stroke="#3A2A1A" strokeWidth={6} /><text x={320 + i * 440} y={510} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={i === 3 ? RED : '#3A2A1A'}>{l}</text>{i < 3 ? <Arrow x1={490 + i * 440} y1={490} x2={590 + i * 440} y2={490} t={t - i * 10 - 6} c="#3A2A1A" w={10} /> : null}</g>)}
    <g transform={`translate(${320 + Math.min(3, t / 10) * 440} ${640})`}><path d="M 0 0 L -20 120 L 30 140 Z" fill={INK} stroke="#FFC870" strokeWidth={4} /></g></g>
  </g>
);
export const G168: S = ({ t }) => (   // "So he looks for": a newspaper ad WANTED: INVENTOR
  <g>
    <Bg id="g168" a="#3A3A3A" b="#101010" />
    <Paper x={960} y={520} w={900} h={640} rot={2} title="THE NEW YORK DAILY" lines={0}>
      <rect x={-380} y={-200} width={360} height={400} fill="none" stroke="#3A3A3A" strokeWidth={3} />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-360} y={-180 + i * 36} width={320} height={10} fill="#8A8070" />)}
      <rect x={20} y={-200} width={360} height={400} fill="#F8F0DC" stroke="#3A3A3A" strokeWidth={6} />
      <text x={200} y={-110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#8A2A1A">WANTED:</text>
      <text x={200} y={-30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill="#2A2A2A">INVENTOR</text>
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={60} y={30 + i * 36} width={280} height={10} fill="#8A8070" />)}
    </Paper>
    <g transform={`translate(1180 ${520 + 40 * Math.sin(t * 0.1)}) scale(${popIn(t - 6, 6)})`}><circle r={170} fill="none" stroke={RED} strokeWidth={10} /></g>
  </g>
);
export const G169: S = ({ t }) => (   // "photographer": Thomas Adams under a camera cloth
  <g>
    <Bg id="g169" a="#3A3028" b="#100C08" />
    <rect x={360} y={160} width={500} height={620} fill="#6A5A4A" />
    <rect x={460} y={500} width={300} height={40} fill="#8A6A48" />
    <g transform="translate(1180 520)"><rect x={-120} y={-100} width={240} height={180} fill="#3A2A1A" stroke={INK} strokeWidth={5} /><rect x={-170} y={-50} width={70} height={80} fill="#1A1A1A" /><circle cx={-170} cy={-10} r={40} fill="#2A2A30" stroke="#8A8A96" strokeWidth={6} />{[-80, 0, 80].map((x) => <line key={x} x1={x * 0.4} y1={80} x2={x} y2={380} stroke="#5A3A20" strokeWidth={10} />)}</g>
    <Man who="adams" x={1420} floor={900} t={t} s={1.4} dir={-1} pose={pBend(s(t), 0.45)} face="neutral" />
    <path d={`M 1240 400 Q 1380 ${380 + 6 * Math.sin(t * 0.3)} 1460 520 L 1460 700 Q 1380 720 1300 680 Z`} fill="#1A1A1A" />
    {t > 40 && t < 46 ? <rect x={-400} y={-200} width={2800} height={1600} fill="#FFF" opacity={0.6} /> : null}
  </g>
);
export const G170: S = ({ t }) => (   // "tinkerer": a cluttered workbench, name card THOMAS ADAMS
  <g>
    <Lab t={t} id="g170" />
    <Bench x={960} y={700} w={1300} />
    {[[500, '#5A7A4A'], [700, '#8A5A34']].map(([x, c], i) => <Bottle key={i} x={x as number} y={640} s={0.8} c={c as string} />)}
    {[1300, 1420].map((x, i) => <g key={x} transform={`translate(${x} 640) rotate(${t * (i ? -3 : 3)})`}>{Array.from({ length: 8 }, (_, q) => <rect key={q} x={-8} y={-50} width={16} height={20} fill="#8A8A96" transform={`rotate(${q * 45})`} />)}<circle r={36} fill="#8A8A96" stroke={INK} strokeWidth={4} /></g>)}
    <Man who="adams" x={960} floor={880} t={t} s={1.45} pose={pStir(s(t))} face="read" look={[0, 0.8]} />
    <g transform={`translate(960 140) scale(${popIn(t - 8, 6)})`}><rect x={-300} y={-50} width={600} height={100} rx={12} fill="#F0E4C4" stroke="#3A2A1A" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#3A2A1A">THOMAS ADAMS</text></g>
  </g>
);
export const G171: S = ({ t }) => (   // "Adams": Santa Anna and Adams shake hands over a chicle block
  <g>
    <Bg id="g171" a="#4A3A2C" b="#140E0A" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#3E2C20" />
    <Desk x={960} y={760} w={600} />
    <rect x={880} y={700} width={160} height={70} rx={10} fill="#A8A498" stroke="#5A5650" strokeWidth={4} />
    <Man who="santaOld" x={700} floor={920} t={t} s={1.5} peg pose={pOffer(s(t), clamp(t / 10))} face="grin" />
    <Man who="adams" x={1220} floor={920} t={t} s={1.5} dir={-1} pose={pOffer(s(t), clamp(t / 10))} face="happy" />
    {t > 12 ? <g transform={`translate(960 ${560 + 10 * Math.sin(t * 0.6)})`}><ellipse rx={50} ry={30} fill={INK} stroke="#FFC870" strokeWidth={4} /></g> : null}
    <T x={960} y={200} s={70} c={GOLD} k={popIn(t - 16, 6)}>DEAL!</T>
  </g>
);
export const G172: S = ({ t }) => (   // "a ton": a mountain of chicle blocks in a warehouse, 1 TON tag
  <g>
    <Bg id="g172" a="#3A3430" b="#100E0C" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${i * 560 - 100} 0 L ${i * 560 + 100} 0 L ${i * 560 + 60} 1080 L ${i * 560 - 60} 1080 Z`} fill="#FFF" opacity={0.04} />)}
    {Array.from({ length: 36 }, (_, r) => { const row = Math.floor(r / 9), i = r % 9; const w = 9 - row * 2; if (i >= w) return null; return <rect key={r} x={960 - (w * 130) / 2 + i * 130} y={800 - row * 80} width={124} height={76} rx={8} fill={['#A8A498', '#9A968A', '#B4B0A4'][(r + row) % 3]} stroke="#5A5650" strokeWidth={4} opacity={clamp((t - r) / 4)} />; })}
    <Stamp t={t - 30} x={960} y={240} text="1 TON" c={GOLD} s={110} rot={-4} />
  </g>
);
export const G173: S = ({ t }) => (   // "gets to work": rolls up his sleeves, lights a burner
  <g>
    <Lab t={t} id="g173" />
    <Bench x={960} y={720} w={1100} />
    <g transform="translate(1180 700)"><rect x={-40} y={-50} width={80} height={50} fill="#8A8A96" stroke={INK} strokeWidth={4} />{t > 30 ? <path d={`M -20 -50 Q -10 ${-110 - 10 * Math.sin(t)} 0 -130 Q 10 ${-110 + 10 * Math.sin(t)} 20 -50 Z`} fill="#5AB0FF" /> : null}</g>
    {t > 30 ? <Glow x={1180} y={600} r={160} c="#5AB0FF" o={0.4} /> : null}
    <Man who="adams" x={860} floor={900} t={t} s={1.5} pose={t < 30 ? (() => { const p = pStand(s(t)); p.ar = [0.9, 2.2 - 0.6 * Math.abs(Math.sin(t * 0.3))]; p.al = [0.6, 2.2]; return p; })() : pPoint(s(t), 1)} face={t < 30 ? 'neutral' : 'grin'} />
  </g>
);
export const G174: S = ({ t }) => (   // "He mixes": chicle into rubber in a big vat
  <g>
    <Lab t={t} id="g174" />
    <Kettle x={1100} y={720} s={1.8} t={t} goo="#5A5650" />
    <Man who="adams" x={720} floor={920} t={t} s={1.5} pose={pStir(s(t))} face="neutral" look={[1, 0.6]} hold={<line x1={0} y1={0} x2={200} y2={180} stroke="#6A4428" strokeWidth={14} />} />
    <Tag t={t - 6} x={1100} y={300} text="CHICLE + RUBBER" c={GOLD} s={46} />
  </g>
);
export const G175: S = ({ t }) => (   // "boils, bakes, stretches": three panels
  <g>
    <Fill c="#0E0A08" />
    {[0, 1, 2].map((i) => <g key={i} opacity={clamp((t - i * 14) / 6)}><rect x={60 + i * 620} y={140} width={560} height={660} rx={20} fill={['#4A2A1E', '#3A2A20', '#2A3030'][i]} stroke="#F4EEDC" strokeWidth={6} />
      {i === 0 ? <Kettle x={340} y={520} s={1.1} t={t} goo="#5A5650" /> : null}
      {i === 1 ? <g><rect x={760} y={340} width={360} height={340} fill="#2A2A30" stroke={INK} strokeWidth={6} /><rect x={790} y={420} width={300} height={200} fill="#FF7A2A" opacity={0.5 + 0.3 * Math.sin(t * 0.4)} /><rect x={820} y={520} width={240} height={30} fill="#5A5650" /></g> : null}
      {i === 2 ? <g><rect x={1320} y={300} width={20} height={400} fill="#6A4428" /><rect x={1660} y={300} width={20} height={400} fill="#6A4428" /><path d={`M 1340 480 Q 1510 ${480 + 60 * Math.sin(t * 0.2)} 1660 480`} stroke="#5A5650" strokeWidth={30} fill="none" /></g> : null}
      <text x={340 + i * 620} y={760} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={48} fill="#F4EEDC">{['BOIL', 'BAKE', 'STRETCH'][i]}</text></g>)}
  </g>
);
export const G176: S = ({ t }) => (   // "carriage tires": a test carriage with grey tires
  <g>
    <Lab t={t} id="g176" />
    <Carriage x={960} base={900} s={1.3} spin={t * 3} tire="#7A7670" />
    <Tag t={t - 6} x={960} y={200} text="TEST #1: TIRES" c={BONE} s={46} />
  </g>
);
export const G177: S = ({ t }) => (   // "Toys": a toy ball on the bench
  <g>
    <Lab t={t} id="g177" />
    <Bench x={960} y={720} w={900} />
    <Ball x={960} y={640} r={80} c="#7A7670" />
    <Tag t={t - 6} x={960} y={200} text="TEST #2: TOYS" c={BONE} s={46} />
  </g>
);
export const G178: S = ({ t }) => (   // "Masks": a rubber mask on a stand
  <g>
    <Lab t={t} id="g178" />
    <Bench x={960} y={760} w={900} />
    <rect x={950} y={580} width={20} height={180} fill="#4A2E1C" />
    <g transform="translate(960 460)"><ellipse rx={130} ry={160} fill="#7A7670" stroke={INK} strokeWidth={6} /><ellipse cx={-50} cy={-30} rx={30} ry={20} fill="#1A1410" /><ellipse cx={50} cy={-30} rx={30} ry={20} fill="#1A1410" /><path d="M -50 70 Q 0 100 50 70" stroke="#1A1410" strokeWidth={10} fill="none" /></g>
    <Tag t={t - 6} x={960} y={160} text="TEST #3: MASKS" c={BONE} s={46} />
  </g>
);
export const G179: S = ({ t }) => (   // "Rain boots"
  <g>
    <Lab t={t} id="g179" />
    <Bench x={960} y={760} w={900} />
    {[860, 1060].map((x) => <path key={x} d={`M ${x - 50} 460 L ${x + 30} 460 L ${x + 30} 680 L ${x + 100} 700 L ${x + 100} 760 L ${x - 50} 760 Z`} fill="#7A7670" stroke={INK} strokeWidth={6} />)}
    <Tag t={t - 6} x={960} y={200} text="TEST #4: BOOTS" c={BONE} s={46} />
  </g>
);
export const G180: S = ({ t }) => {   // "every time": the tire melts and sags
  const m = clamp(t / 40);
  return (
    <g>
      <Lab t={t} id="g180" />
      <g transform={`translate(960 600) scale(1 ${1 - m * 0.4})`}><circle r={220} fill="none" stroke="#7A7670" strokeWidth={50} /><circle r={180} fill="none" stroke="#7A5232" strokeWidth={20} /></g>
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${820 + i * 70} ${700 + m * 20} q 6 ${m * 140} 0 ${m * 160}`} stroke="#7A7670" strokeWidth={20} strokeLinecap="round" fill="none" />)}
      <Cross t={t - 30} x={1460} y={300} s={1.3} />
    </g>
  );
};
export const G181: S = ({ t }) => {   // "won't bounce": the ball splats
  const k = clamp(t / 14);
  return (
    <g>
      <Lab t={t} id="g181" />
      <rect x={-400} y={800} width={2800} height={500} fill="#2A1C12" />
      {k < 1 ? <Ball x={960} y={lerp(200, 740, k * k)} r={70} c="#7A7670" /> : <ellipse cx={960} cy={790} rx={150} ry={26} fill="#7A7670" stroke={INK} strokeWidth={5} />}
      {k >= 1 ? <T x={960} y={600} s={90} c={RED} k={popIn(t - 14, 6)}>SPLAT.</T> : null}
    </g>
  );
};
export const G182: S = ({ t }) => {   // "cracks": the mask cracks in half
  const k = clamp((t - 10) / 20);
  return (
    <g>
      <Lab t={t} id="g182" dim />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * k * 80} ${520 + k * k * 120}) rotate(${d * k * 18})`}><clipPath id={`mk${d}`}><path d={d < 0 ? 'M -200 -200 L 10 -200 L -20 -60 L 20 40 L -10 200 L -200 200 Z' : 'M 200 -200 L 10 -200 L -20 -60 L 20 40 L -10 200 L 200 200 Z'} /></clipPath><g clipPath={`url(#mk${d})`}><ellipse rx={130} ry={160} fill="#7A7670" stroke={INK} strokeWidth={6} /><ellipse cx={-50} cy={-30} rx={30} ry={20} fill="#1A1410" /><ellipse cx={50} cy={-30} rx={30} ry={20} fill="#1A1410" /></g></g>)}
      <T x={960} y={200} s={80} c={RED} k={popIn(t - 14, 6)}>CRACK!</T>
    </g>
  );
};
export const G183: S = ({ t }) => (   // "stinks": the boots stink, flies buzz
  <g>
    <Lab t={t} id="g183" dim />
    {[860, 1060].map((x) => <path key={x} d={`M ${x - 50} 480 L ${x + 30} 480 L ${x + 30} 700 L ${x + 100} 720 L ${x + 100} 780 L ${x - 50} 780 Z`} fill="#7A7670" stroke={INK} strokeWidth={6} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${880 + i * 80} 460 q ${20 * Math.sin(t * 0.2 + i)} -60 0 -120 q -20 -60 0 -120`} stroke="#8AC84A" strokeWidth={8} fill="none" opacity={0.7} />)}
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={960 + Math.cos(t * 0.3 + i) * 220} cy={420 + Math.sin(t * 0.4 + i * 2) * 120} r={8} fill={INK} />)}
    <Man who="adams" x={460} floor={940} t={t} s={1.45} pose={pHandsMouth2(s(t))} face="disgust" />
  </g>
);
const pHandsMouth2 = (sec: number) => { const p = pStand(sec); p.ar = [1.3, 2.4]; p.lean = -0.12; return p; };
export const G184: S = ({ t }) => (   // "whole year": a calendar flips 12 months over the messy bench
  <g>
    <Lab t={t} id="g184" dim />
    <Bench x={960} y={760} w={1200} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={460 + i * 120} y={700 - (i % 3) * 30} width={90} height={60 + (i % 3) * 30} rx={6} fill="#7A7670" stroke={INK} strokeWidth={3} />)}
    <g transform="translate(960 320)"><rect x={-180} y={-150} width={360} height={300} fill="#F4EEDC" stroke={INK} strokeWidth={6} /><rect x={-180} y={-150} width={360} height={70} fill={RED} /><text y={-100} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#FFF">{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][Math.min(11, Math.floor(t / 4))]}</text><text y={80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={120} fill="#2A2A2A">1</text></g>
  </g>
);
export const G185: S = ({ t }) => (   // "Nothin'": Adams slumps over the bench
  <g>
    <Lab t={t} id="g185" dim />
    <Bench x={960} y={760} w={1200} />
    <Man who="adams" x={960} floor={980} t={t} s={1.5} pose={pFacepalm(s(t))} face="sad" />
    <T x={1500} y={300} s={80} c={BONE} k={popIn(t - 10, 6)}>NOTHIN'.</T>
  </g>
);
export const G186: S = ({ t }) => {   // "Santa Anna packs a trunk and leaves"
  const w = walkX(s(t), 800, -110, 1.2, 99);
  return (
    <g>
      <Bg id="g186" a="#3A2E24" b="#100A06" />
      <Planks x={-400} y={-200} w={2800} h={1000} c="#3E2C20" />
      <rect x={160} y={260} width={240} height={560} fill="#1A1410" stroke="#5A3A20" strokeWidth={10} />
      <Man who="santaOld" x={w.x} floor={900} t={t} s={1.45} peg dir={-1} pose={w.pose} face="sly" hold={<rect x={-70} y={0} width={140} height={90} rx={8} fill="#6A3A20" stroke={INK} strokeWidth={4} />} />
      <Man who="adams" x={1500} floor={900} t={t} s={1.45} dir={-1} pose={pShrug(s(t), clamp((t - 20) / 10))} face="shock" />
    </g>
  );
};
export const G187: S = ({ t }) => (   // "heads home": a ship sails away south at sunset
  <g>
    <Harbor t={t} id="g187" dusk />
    <Ship x={lerp(900, 1300, clamp(t / 90))} base={640} s={lerp(1, 0.6, clamp(t / 90))} t={t} />
    <Label t={t - 6} x={480} y={200} text="BACK TO MEXICO" s={46} />
  </g>
);
export const G188: S = ({ t }) => (   // "stuck": Adams alone in a dim warehouse full of chicle
  <g>
    <Bg id="g188" a="#1E1A18" b="#080606" />
    <Spot x={960} base={920} w={500} o={0.18} />
    {Array.from({ length: 40 }, (_, r) => <rect key={r} x={100 + (r % 10) * 175 + (Math.floor(r / 10) % 2) * 80} y={620 - Math.floor(r / 10) * 70} width={160} height={66} rx={8} fill="#5A5650" stroke="#2A2826" strokeWidth={3} opacity={Math.abs((r % 10) - 4.5) > 1.5 ? 1 : 0} />)}
    <Man who="adams" x={960} floor={920} t={t} s={1.45} pose={pSlump2(s(t))} face="sad" />
  </g>
);
const pSlump2 = (sec: number) => { const p = pStand(sec); p.lean = 0.18; p.head = 0.35; p.ar = [0.1, 0.2]; p.al = [-0.1, 0.2]; return p; };
export const G189: S = ({ t }) => {   // "The plan: dump it": night riverbank, a wheelbarrow of chicle
  const w = walkX(s(t), 300, 120, 0, 4.5);
  return (
    <g>
      <Back id="g189" t={t} top="#0A1020" mid="#2A2A4A" hz={620} lx={1500} ly={180} lc="#CFE0FF" moon stars />
      <rect x={-400} y={620} width={2800} height={300} fill="#1A2030" /><Ripple t={t} y={660} c="#5A6A9A" o={0.4} />
      <path d="M -400 860 L 1200 860 L 1300 1300 L -400 1300 Z" fill="#2A2420" />
      <Man who="adams" x={w.x} floor={880} t={t} s={1.35} pose={pPush(s(t) * 0.3)} face="sad" rim="#9AB0FF" />
      <g transform={`translate(${w.x + 180} 880)`}><path d="M -100 -80 L 100 -80 L 80 -10 L -80 -10 Z" fill="#5A3A20" stroke={INK} strokeWidth={4} /><circle cx={80} cy={-10} r={30} fill="none" stroke={INK} strokeWidth={8} />{[0, 1, 2].map((i) => <rect key={i} x={-80 + i * 55} y={-130} width={50} height={50} rx={6} fill="#5A5650" />)}</g>
    </g>
  );
};
export const G190: S = ({ t }) => (   // "dump it in the river": the barrow tips, a block hangs over black water
  <g>
    <Back id="g190" t={t} top="#0A1020" mid="#2A2A4A" hz={560} lx={300} ly={180} lc="#CFE0FF" moon stars />
    <rect x={-400} y={560} width={2800} height={700} fill="#141A28" /><Ripple t={t} y={620} c="#5A6A9A" o={0.4} />
    <path d="M -400 760 L 1000 760 L 1000 1300 L -400 1300 Z" fill="#2A2420" />
    <g transform={`translate(980 740) rotate(${-25 * clamp(t / 20)})`}><path d="M -200 -80 L 0 -80 L -20 -10 L -180 -10 Z" fill="#5A3A20" stroke={INK} strokeWidth={4} /></g>
    <rect x={1000} y={630 + 4 * Math.sin(t * 0.3)} width={80} height={60} rx={8} fill="#5A5650" stroke="#2A2826" strokeWidth={3} transform={`rotate(${20 + 3 * Math.sin(t * 0.2)} 1040 660)`} />
    <Man who="adams" x={700} floor={800} t={t} s={1.2} pose={pBend(s(t), 0.3)} face="sad" rim="#9AB0FF" />
  </g>
);
export const G191: S = ({ t }) => (   // "And then": daytime street, a drugstore with striped awning
  <g>
    <Back id="g191" t={t} top="#7AA0C8" mid="#F0E8D8" hz={780} lx={300} ly={180} lc="#FFF" sun />
    <Storefront x={960} base={800} w={1100} sign="DRUGSTORE" awn="#3A8A5A" />
    <Cobbles y={800} c="#8A8278" />
    <StreetLamp x={300} base={960} t={t} />
    <Label t={t - 6} x={1600} y={200} text="NEW YORK, 1869" s={44} />
  </g>
);
export const G192: S = ({ t }) => (   // "walks in": Adams pushes open the door, a bell rings
  <g>
    <Drugstore t={t} id="g192" />
    <rect x={1300} y={260} width={320} height={620} fill="#E8F0F8" opacity={0.25} stroke="#5A3A20" strokeWidth={10} />
    <g transform={`translate(1460 240) rotate(${t < 20 ? 18 * Math.sin(t * 0.9) : 0})`}><line x1={0} y1={0} x2={0} y2={40} stroke="#8A6A2A" strokeWidth={4} /><path d="M -24 70 Q -24 36 0 36 Q 24 36 24 70 Z" fill={GOLD} stroke={INK} strokeWidth={3} /></g>
    {t < 20 ? <T x={1600} y={200} s={50} c={GOLD}>DING!</T> : null}
    <Man who="adams" x={lerp(1500, 1200, ease(clamp(t / 40)))} floor={900} t={t} s={1.45} dir={-1} pose={walkX(s(t), 0, 60, 0, 1.3).pose} face="neutral" />
  </g>
);
export const G193: S = ({ t }) => (   // "counter": a little girl on tiptoe, a coin on the glass
  <g>
    <Drugstore t={t} id="g193" />
    <Counter2 y={760} w={1500} />
    <Man who="girl" x={700} floor={1000} t={t} s={1.3} pose={(() => { const p = pStand(s(t)); p.py = -14 - 6 * Math.sin(t * 0.2); p.ar = [1.6, 0.4]; return p; })()} face="happy" look={[1, -0.3]} />
    <Coin x={880} y={690} s={0.5} />
    <Man who="druggist" x={1240} floor={760} t={t} s={1.3} dir={-1} pose={pStand(s(t))} face="happy" />
  </g>
);
export const G194: S = ({ t }) => (   // "penny's worth": the druggist hands her a piece of wax gum
  <g>
    <Drugstore t={t} id="g194" />
    <Counter2 y={760} w={1500} />
    <Man who="girl" x={760} floor={1000} t={t} s={1.3} pose={pHoldOut(s(t), clamp((t - 10) / 10))} face="happy" />
    <Man who="druggist" x={1140} floor={760} t={t} s={1.3} dir={-1} pose={pOffer(s(t), clamp(t / 12))} face="happy" hold={<rect x={-20} y={-10} width={40} height={18} fill={WAX} stroke="#8A8A80" strokeWidth={2} />} />
  </g>
);
export const G195: S = ({ t }) => (   // "wax": close on the wax gum in her small hand
  <g>
    <Bg id="g195" a="#6A4A30" b="#2A1A10" />
    <g transform="translate(960 640) scale(1.6)"><path d="M -200 100 Q -220 0 -140 -20 L 140 -20 Q 220 0 200 100 Z" fill={INK} stroke="#FFC870" strokeWidth={3} />{[-120, -60, 0, 60].map((x) => <path key={x} d={`M ${x} -20 Q ${x + 10} -80 ${x + 40} -70 Q ${x + 50} -40 ${x + 40} -20`} fill={INK} stroke="#FFC870" strokeWidth={3} />)}</g>
    <rect x={880} y={560} width={160} height={70} rx={8} fill={WAX} stroke="#8A8A80" strokeWidth={4} />
    <Tag t={t - 6} x={960} y={220} text="PARAFFIN WAX GUM" c={BONE} s={46} />
  </g>
);
export const G196: S = ({ t }) => (   // "Adams' eyes go wide"
  <g>
    <Drugstore t={t} id="g196" />
    <Man who="adams" x={960} floor={1310} t={t} s={2.4} pose={pStand(s(t))} face={t < 10 ? 'neutral' : 'shock'} look={[-0.6, 0.3]} />
    {t > 10 ? Array.from({ length: 10 }, (_, i) => <line key={i} x1={960 + Math.cos(i * 0.63) * 420} y1={360 + Math.sin(i * 0.63) * 300} x2={960 + Math.cos(i * 0.63) * 520} y2={360 + Math.sin(i * 0.63) * 370} stroke={GOLD} strokeWidth={8} opacity={clamp((t - 10) / 6)} />) : null}
  </g>
);
const Sepia: React.FC<{ children: React.ReactNode; id: string; t: number }> = ({ children, id, t }) => (
  <g><defs><filter id={`sep${id}`}><feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0" /></filter><radialGradient id={`vg${id}`}><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#1A0E06" stopOpacity={0.85} /></radialGradient></defs><g filter={`url(#sep${id})`}>{children}</g><rect x={-400} y={-200} width={2800} height={1600} fill={`url(#vg${id})`} />{Array.from({ length: 6 }, (_, i) => <line key={i} x1={random(`sc${id}${i}${Math.floor(t / 3)}`) * 1920} y1={0} x2={random(`sc${id}${i}${Math.floor(t / 3)}`) * 1920 + 10} y2={1080} stroke="#FFF" strokeWidth={2} opacity={0.15} />)}</g>
);
export const G197: S = ({ t }) => (   // memory: Santa Anna on a porch chewing
  <Sepia id="g197" t={t}>
    <Bg id="g197" a="#A8B8C8" b="#6A7A8A" />
    <rect x={-400} y={760} width={2800} height={500} fill="#8A7A5A" />
    <rect x={300} y={300} width={1320} height={480} fill="#C8B898" stroke="#5A4A38" strokeWidth={6} /><rect x={240} y={260} width={1440} height={50} fill="#5A3A2A" />{[360, 760, 1160, 1560].map((x) => <rect key={x} x={x} y={310} width={24} height={460} fill="#8A7A5A" />)}
    <Man who="santaOld" x={960} floor={880} t={t} s={1.6} peg pose={pSitChew2(s(t))} face="chew" />
    <rect x={820} y={760} width={280} height={20} fill="#6A4428" />
  </Sepia>
);
const pSitChew2 = (sec: number) => { const p = pSit(sec, 1, 120); p.lean = -0.1; return p; };
export const G198: S = ({ t }) => (   // memory: the Maya man chewing in the jungle
  <Sepia id="g198" t={t}>
    <Bg id="g198" a="#5A8A6A" b="#2A4A34" />
    {Array.from({ length: 7 }, (_, i) => <Tree key={i} x={i * 300} base={760} kind="jungle" s={1.2} c="#2A5A34" />)}
    <rect x={-400} y={760} width={2800} height={500} fill="#2A4A2A" />
    <Man who="maya" x={960} floor={1130} t={t} s={1.8} pose={pStand(s(t))} face="chew" />
  </Sepia>
);
export const G199: S = ({ t }) => {   // "hits him": a brick falls on his head, stars, a light bulb
  const k = clamp(t / 10);
  return (
    <g>
      <Drugstore t={t} id="g199" />
      <Man who="adams" x={960} floor={1170} t={t} s={1.9} pose={pStand(s(t))} face={t < 10 ? 'neutral' : 'shock'} />
      <g transform={`translate(${960 + (t > 10 ? (t - 10) * 8 : 0)} ${k < 1 ? lerp(-100, 240, k * k) : 240 + (t - 10) * (t - 10) * 0.8}) rotate(${t > 10 ? (t - 10) * 6 : 0})`}><rect x={-70} y={-34} width={140} height={68} fill="#A8462A" stroke={INK} strokeWidth={5} /></g>
      {t > 10 ? Array.from({ length: 5 }, (_, i) => { const a = i * 1.26 + t * 0.15; return <path key={i} transform={`translate(${960 + Math.cos(a) * 150} ${220 + Math.sin(a) * 40}) scale(0.4)`} d="M 0 -40 L 10 -12 L 40 -12 L 16 6 L 26 36 L 0 18 L -26 36 L -16 6 L -40 -12 L -10 -12 Z" fill={GOLD} />; }) : null}
      {t > 24 ? <g transform={`translate(1300 200) scale(${popIn(t - 24, 6)})`}><circle r={70} fill="#FFF4A0" stroke={INK} strokeWidth={5} /><rect x={-30} y={60} width={60} height={50} fill="#8A8A96" stroke={INK} strokeWidth={4} /><Glow x={0} y={0} r={160} c="#FFF4A0" o={0.5} /></g> : null}
    </g>
  );
};
export const G200: S = ({ t }) => (   // "Don't drive on it": a carriage wheel with a red X
  <g>
    <Bg id="g200" a="#3A3430" b="#100E0C" />
    <g transform="translate(960 520)"><circle r={300} fill="none" stroke="#7A7670" strokeWidth={50} /><circle r={260} fill="none" stroke="#7A5232" strokeWidth={24} />{Array.from({ length: 10 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.63) * 250} y2={Math.sin(i * 0.63) * 250} stroke="#7A5232" strokeWidth={16} />)}</g>
    <XOut t={t - 4} x={960} y={520} r={340} />
    <T x={960} y={160} s={70} c={BONE} k={popIn(t - 6, 6)}>DON'T DRIVE ON IT...</T>
  </g>
);
export const G201: S = ({ t }) => (   // "Chew it!": Adams holds up a chicle ball
  <g>
    <Lab t={t} id="g201" />
    <Glow x={960} y={300} r={400} c={GOLD} o={0.25} />
    <Man who="adams" x={900} floor={1040} t={t} s={1.55} pose={pRaise(s(t), clamp(t / 10))} face="grin" hold={<circle r={30} fill="#A8A498" stroke={INK} strokeWidth={4} />} />
    <Stamp t={t - 10} x={1440} y={360} text="CHEW IT!" c={PINK} s={110} />
  </g>
);
export const G202: S = ({ t }) => (   // "So": his kitchen at night, Adams and his son roll chicle balls
  <g>
    <Bg id="g202" a="#3A2A20" b="#100A06" />
    <Window x={1500} y={140} w={260} h={320} c="#1A2440" />
    <Glow x={960} y={300} r={420} c="#FFC870" o={0.3} />
    <Lantern x={960} y={200} t={t} s={1.1} />
    <rect x={460} y={700} width={1000} height={30} fill="#6A4428" stroke={INK} strokeWidth={4} />
    {Array.from({ length: Math.min(12, Math.floor(t / 5)) }, (_, i) => <circle key={i} cx={720 + (i % 6) * 80} cy={680 - Math.floor(i / 6) * 40} r={22} fill="#A8A498" stroke="#5A5650" strokeWidth={3} />)}
    <Man who="adams" x={560} floor={900} t={t} s={1.4} pose={pKnead(s(t))} face="neutral" />
    <Man who="adamsSon" x={1360} floor={900} t={t + 11} s={1.3} dir={-1} pose={pKnead(s(t + 11))} face="happy" />
  </g>
);
export const G203: S = ({ t }) => (   // "No flavor, no sugar": close on plain grey balls
  <g>
    <Bg id="g203" a="#3A2A20" b="#100A06" />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><circle cx={560 + (i % 5) * 200 + (Math.floor(i / 5) * 100)} cy={600 - Math.floor(i / 5) * 140} r={74} fill="#A8A498" stroke="#5A5650" strokeWidth={5} /><ellipse cx={530 + (i % 5) * 200 + (Math.floor(i / 5) * 100)} cy={570 - Math.floor(i / 5) * 140} rx={20} ry={14} fill="#FFF" opacity={0.3} /></g>)}
    <Tag t={t - 4} x={600} y={240} text="NO FLAVOR" c={RED} s={56} /><Tag t={t - 12} x={1320} y={240} text="NO SUGAR" c={RED} s={56} />
  </g>
);
