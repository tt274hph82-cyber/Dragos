import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import {
  T, GOLD, RED, BONE, Fill, Back, Hills, Label, Count, Speech, popIn, clamp, lerp, easeOut, INK, XOut, CalPage,
  Man, pStand, pTalk, pPoint, pRaise, pShrug, pOffer, pHoldOut, pSit, pBend, pCross, pScratch, pRead, pCheer, pWave, pFacepalm, pStir, pKnead, pBlow, pSpit, pThrow, pCower, pHandsMouth, pScrape, pChop, walkX, ease,
  PINK, CHICLE, SAP, MINT, TAR, Bg, Glow, Spot, Stamp, Tag, Arrow, Year, Ripple, Tree, Rain, Kettle, Bottle, Shelf, Window, Planks, Desk, Storefront, Cobbles, Brownstones, Truck, Train, Check, Cross, Shadow, Paper, Card, Ball, Block, Stick, Pack, PBubble, Chapter, Wrapper, Lump, Leg, Soap, Monitor, Frame, Helix, Lantern, Flame, Clock,
} from './kit';
import { run } from './rig';

// Shots G325-G378: "Got any gum, chum?", synthetic gum base, the 7-year myth, the gum mess (sidewalks, the
// Seattle gum wall, Singapore's 1992 ban, nicotine gum), and the ending gallery and callback.
type S = React.FC<ShotProps>;
const s = (t: number) => t / 30;

const Village: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Back id={id} t={t} top="#7A8AA0" mid="#E0D8C8" hz={720} lx={1500} ly={200} lc="#FFF" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={i * 340 - 40} y={420 - (i % 2) * 40} width={300} height={300 + (i % 2) * 40} fill={['#C8B898', '#B8A888', '#D8C8A8'][i % 3]} stroke="#7A6A5A" strokeWidth={4} /><path d={`M ${i * 340 - 60} ${420 - (i % 2) * 40} L ${i * 340 + 110} ${300 - (i % 2) * 40} L ${i * 340 + 280} ${420 - (i % 2) * 40} Z`} fill="#8A4A3A" />{[0, 1].map((q) => <rect key={q} x={i * 340 + 20 + q * 140} y={500} width={80} height={90} fill="#3A4A5A" />)}</g>)}
    <Cobbles y={720} c="#8A8278" seed={id} />
  </g>
);
const Lab50: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#D8E8E8" b="#8AA8A8" />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={(i % 10) * 200} y={Math.floor(i / 10) * 200 + 40} width={198} height={198} fill="none" stroke="#B8CCCC" strokeWidth={2} />)}
    <rect x={-400} y={780} width={2800} height={500} fill="#5A6A6A" />
    <rect x={200} y={700} width={1520} height={30} fill="#E8F0F0" stroke="#5A6A6A" strokeWidth={4} />
  </g>
);
const Flask: React.FC<{ x: number; y: number; s?: number; c?: string; t: number }> = ({ x, y, s: sc = 1, c = '#5AD8A0', t }) => (
  <g transform={`translate(${x} ${y}) scale(${sc})`}><path d="M -20 -120 L -20 -60 L -80 40 Q -90 60 -70 60 L 70 60 Q 90 60 80 40 L 20 -60 L 20 -120 Z" fill="#E8F4F8" opacity={0.6} stroke="#5A7A8A" strokeWidth={4} /><path d="M -60 10 L 60 10 L 80 40 Q 90 60 70 60 L -70 60 Q -90 60 -80 40 Z" fill={c} opacity={0.85} />{[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 30} cy={30 - ((t + i * 9) % 30)} r={6} fill="#FFF" opacity={0.6} />)}</g>
);
const Street: React.FC<{ t: number; id: string; night?: boolean }> = ({ t, id, night }) => (
  <g>
    <Back id={id} t={t} top={night ? '#0E1022' : '#7AA0C8'} mid={night ? '#3A2A4A' : '#E8E4DC'} hz={640} lx={1500} ly={180} lc={night ? '#DDE4FF' : '#FFF'} moon={night} sun={!night} stars={night} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 260 - 60} y={640 - 260 - (i * 61) % 160} width={240} height={260 + (i * 61) % 160} fill={night ? '#1E1A28' : '#9AA0A8'} stroke={night ? '#0A080E' : '#6A7078'} strokeWidth={3} />)}
    <rect x={-400} y={640} width={2800} height={700} fill={night ? '#2A2A30' : '#A8A8A0'} />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-200 + i * 260} y1={640} x2={-400 + i * 300} y2={1200} stroke={night ? '#1E1E24' : '#8A8A82'} strokeWidth={4} />)}
  </g>
);
const Spots: React.FC<{ n: number; seed: string; y0: number; y1: number; c?: string; r?: number }> = ({ n, seed, y0, y1, c = '#2A2A2A', r = 16 }) => (
  <g>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={random(`${seed}x${i}`) * 1920} cy={y0 + random(`${seed}y${i}`) * (y1 - y0)} rx={r * (0.6 + random(`${seed}r${i}`))} ry={r * 0.5 * (0.6 + random(`${seed}r${i}`))} fill={c} opacity={0.8} />)}</g>
);
const GumWall: React.FC<{ id: string; clean?: number }> = ({ id, clean = 0 }) => (
  <g>
    <rect x={-400} y={-200} width={2800} height={1100} fill="#8A4A3A" />
    {Array.from({ length: 28 }, (_, r) => <line key={r} x1={-400} y1={r * 40} x2={2400} y2={r * 40} stroke="#6A3A2A" strokeWidth={3} />)}
    {Array.from({ length: 700 }, (_, i) => { const x = random(`${id}a${i}`) * 1920, y = random(`${id}b${i}`) * 860; if (x < clean * 1920) return null; return <circle key={i} cx={x} cy={y} r={8 + random(`${id}c${i}`) * 12} fill={['#FF6FA8', '#5AD8A0', '#F4D03A', '#5AB0FF', '#FFF', '#C85AE8'][i % 6]} stroke="#3A1A1A" strokeWidth={1.5} />; })}
  </g>
);
const Singapore: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Back id={id} t={t} top="#0A0E2A" mid="#3A2A5A" hz={700} lx={1500} ly={180} lc="#DDE4FF" moon stars />
    {Array.from({ length: 16 }, (_, i) => { const h = 200 + ((i * 97) % 360); return <g key={i}><rect x={i * 130} y={700 - h} width={110} height={h} fill="#1A1A30" stroke="#0A0A18" strokeWidth={3} />{Array.from({ length: Math.floor(h / 50) }, (_, q) => <rect key={q} x={i * 130 + 14} y={720 - h + q * 50} width={82} height={10} fill="#FFD27A" opacity={(i + q) % 3 ? 0.6 : 0.15} />)}</g>; })}
    <rect x={-400} y={700} width={2800} height={600} fill="#101830" /><Ripple t={t} y={740} c="#5A6AAA" o={0.4} />
  </g>
);
const Metro: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#D8DEE4" b="#8A9AA8" />
    <rect x={-400} y={-200} width={2800} height={300} fill="#E8EEF4" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={100 + i * 320} y={40} width={200} height={20} rx={10} fill="#FFF" />)}
    <rect x={-400} y={180} width={2800} height={640} fill="#E8E8EC" stroke="#8A9AA8" strokeWidth={6} />
    <rect x={-400} y={260} width={2800} height={30} fill="#C83A3A" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={60 + i * 400} y={340} width={260} height={180} rx={14} fill="#3A4A5A" />)}
    <rect x={-400} y={820} width={2800} height={500} fill="#8A8A86" /><rect x={-400} y={820} width={2800} height={20} fill={GOLD} />
  </g>
);
const Gallery: React.FC<{ t: number; id: string; children: React.ReactNode; name: string; c?: string }> = ({ t, id, children, name, c = '#3A2A3A' }) => (
  <g>
    <Bg id={id} a={c} b="#0A060A" />
    <rect x={-400} y={820} width={2800} height={500} fill="#2A1E1A" />
    <Spot x={960} base={820} w={700} o={0.18} />
    <Frame x={620} y={130} w={680} h={560} id={id} c="#C8A060">{children}</Frame>
    <g transform={`translate(960 760) scale(${popIn(t - 6, 6)})`}><rect x={-260} y={-34} width={520} height={68} rx={8} fill="#E8D8B0" stroke="#5A4A30" strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#3A2A1A">{name}</text></g>
  </g>
);

export const G325: S = ({ t }) => (   // a kid shouts GOT ANY GUM, CHUM?
  <g>
    <Village t={t} id="g325" />
    <Man who="kid" hat="cap" x={860} floor={1150} t={t} s={1.7} pose={pRaise(s(t), 0.8 + 0.2 * Math.sin(t * 0.4))} face="talk" />
    <Speech t={t - 4} x={1340} y={330} text="GOT ANY GUM, CHUM?" s={72} />
  </g>
);
export const G326: S = ({ t }) => (   // a soldier tosses gum from the truck, kids catch it
  <g>
    <Village t={t} id="g326" />
    <Truck x={1300} base={940} s={1.3} t={t} />
    <Man who="gi" hat="helmet" x={1200} floor={720} t={t} s={1.1} dir={-1} pose={pThrow(s(t), clamp((t % 30) / 10))} face="grin" />
    {Array.from({ length: 4 }, (_, i) => { const k = ((t + i * 8) % 30) / 30; return <g key={i} transform={`translate(${lerp(1140, 600 - i * 60, k)} ${lerp(520, 760, k) - Math.sin(k * Math.PI) * 200}) rotate(${k * 360})`}><Pack x={0} y={0} s={0.35} c={MINT} label="" /></g>; })}
    {[460, 640, 820].map((x, i) => <Man key={x} who={i % 2 ? 'kidG' : 'kid'} hat={i === 0 ? 'cap' : undefined} x={x} floor={960} t={t + i * 7} s={1.1} pose={pCheer(s(t + i * 7))} face="happy" />)}
  </g>
);
export const G327: S = ({ t }) => (   // a kid unwraps and chews with a huge grin
  <g>
    <Village t={t} id="g327" />
    <Man who="kid" hat="cap" x={960} floor={1290} t={t} s={2.3} pose={t < 20 ? (() => { const p = pStand(s(t)); p.ar = [1.4, 1.2]; p.al = [1.4, 1.2]; return p; })() : pStand(s(t))} face={t < 20 ? 'happy' : t % 30 < 18 ? 'chew' : 'grin'} />
    {t < 20 ? <Wrapper x={960} y={560} s={0.8} label="GUM" c="#E8E0D0" /> : null}
  </g>
);
export const G328: S = ({ t }) => <Chapter t={t} n="PART 8" title="THE TWIST" c="#9AD0FF" bg="#0E1622" sub="WHAT YOU'RE REALLY CHEWING" />;
export const G329: S = ({ t }) => (   // an empty chicle warehouse
  <g>
    <Bg id="g329" a="#3A3430" b="#100E0C" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${i * 560 - 100} 0 L ${i * 560 + 100} 0 L ${i * 560 + 60} 1080 L ${i * 560 - 60} 1080 Z`} fill="#FFF" opacity={0.05} />)}
    <rect x={-400} y={800} width={2800} height={500} fill="#2A2420" />
    {[2, 1].map((n, i) => <g key={i}>{Array.from({ length: n }, (_, q) => <Block key={q} x={500 + i * 900 + q * 120} y={780} s={0.8} c={CHICLE} />)}</g>)}
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={random(`wd${i}`) * 1920} cy={200 + random(`we${i}`) * 500 + (t * 0.4) % 60} r={3} fill="#C8B890" opacity={0.5} />)}
    <T x={960} y={300} s={80} c={BONE} k={popIn(t - 10, 6)}>EMPTY.</T>
  </g>
);
export const G330: S = ({ t }) => (   // a 1950s lab, scientists with flasks
  <g>
    <Lab50 t={t} id="g330" />
    {[600, 900, 1200].map((x, i) => <Flask key={x} x={x} y={640} s={1} c={['#5AD8A0', '#9AAAB8', PINK][i]} t={t + i * 7} />)}
    <Man who="sci" x={420} floor={920} t={t} s={1.4} pose={pHoldOut(s(t), 0.8)} face="read" />
    <Man who="sciW" x={1500} floor={920} t={t + 9} s={1.35} dir={-1} pose={pStir(s(t + 9))} face="read" />
    <Label t={t - 6} x={960} y={160} text="1950s" s={50} />
  </g>
);
export const G331: S = ({ t }) => (   // a beaker of grey goo bubbling, GUM BASE label
  <g>
    <Lab50 t={t} id="g331" />
    <Flask x={960} y={540} s={3} c="#8A8A86" t={t} />
    <Tag t={t - 6} x={960} y={180} text="GUM BASE" c={GOLD} s={56} />
  </g>
);
export const G332: S = ({ t }) => (   // a cutaway of a gum stick: GUM BASE = SYNTHETIC RUBBER + PLASTIC
  <g>
    <Bg id="g332" a="#1A2A3A" b="#060A10" />
    <g transform="translate(960 420)"><rect x={-500} y={-100} width={1000} height={200} rx={20} fill={MINT} stroke={INK} strokeWidth={8} /><rect x={-500 + 1000 * (1 - clamp(t / 20))} y={-100} width={1000 * clamp(t / 20)} height={200} rx={20} fill="#8A8A86" stroke={INK} strokeWidth={8} opacity={0.9} /></g>
    {['SYNTHETIC RUBBER', '+', 'PLASTIC'].map((l, i) => <T key={l} x={[540, 960, 1380][i]} y={720} s={i === 1 ? 90 : 60} c={i === 1 ? BONE : GOLD} k={popIn(t - 20 - i * 6, 6)}>{l}</T>)}
  </g>
);
export const G332b: S = ({ t }) => (   // factory pipes pour grey polymer into a vat, a gauge needle swings
  <g>
    <Bg id="g332b" a="#3A4048" b="#101418" />
    {[300, 700, 1100].map((x, i) => <path key={x} d={`M ${x} -100 L ${x} 200 Q ${x} 300 ${x + 200} 300 L ${860 + i * 40} 300`} stroke="#8A8A96" strokeWidth={50} fill="none" />)}
    <path d={`M 960 320 L 960 ${lerp(330, 620, clamp(t / 10))}`} stroke="#8A8A86" strokeWidth={40} />
    <path d="M 640 600 L 1280 600 L 1240 960 L 680 960 Z" fill="#5A6068" stroke={INK} strokeWidth={8} /><ellipse cx={960} cy={600} rx={320} ry={40} fill="#8A8A86" stroke={INK} strokeWidth={6} />
    <g transform="translate(1560 400)"><circle r={130} fill="#E8E8E0" stroke={INK} strokeWidth={8} /><line x1={0} y1={0} x2={Math.cos(-2.6 + 2.2 * clamp(t / 30) + 0.1 * Math.sin(t * 0.8)) * 100} y2={Math.sin(-2.6 + 2.2 * clamp(t / 30) + 0.1 * Math.sin(t * 0.8)) * 100} stroke={RED} strokeWidth={8} /><circle r={14} fill={INK} /></g>
  </g>
);
export const G333: S = ({ t }) => (   // white glue and a bike inner tube next to gum
  <g>
    <Bg id="g333" a="#E8E0D0" b="#A8A090" />
    <g transform="translate(500 560)"><rect x={-90} y={-160} width={180} height={300} rx={20} fill="#F4F4F4" stroke={INK} strokeWidth={6} /><path d="M -30 -160 L 0 -240 L 30 -160 Z" fill="#E86A2A" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#3A3A3A">GLUE</text></g>
    <g transform="translate(960 560)"><circle r={180} fill="none" stroke="#1A1A1A" strokeWidth={50} /><rect x={-14} y={-210} width={28} height={40} fill="#8A8A96" /></g>
    <Stick x={1440} y={560} s={2.2} c={MINT} label="GUM" />
    {[[730, 560], [1200, 560]].map(([x, y], i) => <T key={i} x={x} y={y + 30} s={110} c={RED} k={popIn(t - 8 - i * 8, 6)}>≈</T>)}
  </g>
);
export const G334: S = ({ t }) => (   // Santa Anna's ghost looks at a tire, shrugs
  <g>
    <Bg id="g334" a="#1A2A3A" b="#060A10" />
    <g transform="translate(1300 600)"><circle r={200} fill="none" stroke="#1A1A1A" strokeWidth={60} /><circle r={160} fill="none" stroke="#8A8A96" strokeWidth={14} /></g>
    <g opacity={0.6}><Man who="santaOld" x={700} floor={960} t={t} s={1.7} peg pose={pShrug(s(t), clamp((t - 10) / 10))} face="sly" rim="#9AD0FF" /></g>
    <Glow x={700} y={600} r={300} c="#9AD0FF" o={0.2} />
    <T x={700} y={200} s={60} c="#9AD0FF" k={popIn(t - 20, 6)}>TOLD YA.</T>
  </g>
);
export const G335: S = ({ t }) => {   // a tire morphs into a gum stick
  const k = ease(clamp((t - 6) / 30));
  return (
    <g>
      <Bg id="g335" a="#2A2A3A" b="#0A0A12" />
      <g transform="translate(960 540)"><rect x={lerp(-180, -440, k)} y={lerp(-180, -90, k)} width={lerp(360, 880, k)} height={lerp(360, 180, k)} rx={lerp(180, 20, k)} fill="none" stroke={k < 0.5 ? '#1A1A1A' : MINT} strokeWidth={lerp(60, 0, k)} /><rect x={lerp(-180, -440, k)} y={lerp(-180, -90, k)} width={lerp(360, 880, k)} height={lerp(360, 180, k)} rx={lerp(180, 20, k)} fill={MINT} opacity={k} stroke={INK} strokeWidth={6 * k} /></g>
    </g>
  );
};
export const G336: S = ({ t }) => (   // MYTH card: 7 YEARS?
  <g>
    <Bg id="g336" a="#3A1A4A" b="#10061A" />
    <g transform={`translate(960 500) scale(${popIn(t, 8)})`}><rect x={-440} y={-220} width={880} height={440} rx={30} fill="#2A1A3A" stroke={GOLD} strokeWidth={10} /><text y={-80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill={GOLD}>MYTH:</text><text y={80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill="#FFF">7 YEARS?</text></g>
  </g>
);
export const G337: S = ({ t }) => (   // a kid gulps his gum, worried face
  <g>
    <Bg id="g337" a="#5A8AC0" b="#2A4A6A" />
    <Man who="kid" hat="cap" x={960} floor={1290} t={t} s={2.3} pose={t < 14 ? pStand(s(t)) : pHandsMouth(s(t))} face={t < 14 ? 'chew' : 'shock'} />
    {t > 10 && t < 22 ? <T x={1440} y={360} s={80} c={BONE}>GULP!</T> : null}
    {t >= 22 ? <T x={1440} y={360} s={110} c={GOLD} k={popIn(t - 22, 6)}>?!</T> : null}
  </g>
);
export const G338: S = ({ t }) => {   // a belly x-ray diagram, the gum passes through the gut path
  const k = clamp(t / 60);
  const path = 'M 960 160 L 960 380 Q 1100 420 1060 500 Q 820 540 860 620 Q 1100 660 1060 740 Q 880 800 960 900';
  return (
    <g>
      <Fill c="#0A1420" />
      <g opacity={0.5}><ellipse cx={960} cy={560} rx={340} ry={420} fill="none" stroke="#9AD0FF" strokeWidth={6} /><circle cx={960} cy={60} r={120} fill="none" stroke="#9AD0FF" strokeWidth={6} /></g>
      <path d={path} stroke="#5A8AAA" strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d={path} stroke={PINK} strokeWidth={14} fill="none" strokeDasharray={2000} strokeDashoffset={2000 * (1 - k)} strokeLinecap="round" />
      <Tag t={t - 50} x={1460} y={880 - 60} text="OUT IN A FEW DAYS" c="#5AD870" s={44} />
    </g>
  );
};
export const G339: S = ({ t }) => (   // a calendar: DAY 1, DAY 2, DAY 3, gone
  <g>
    <Bg id="g339" a="#2A3A2A" b="#0A100A" />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${560 + i * 400} 480) scale(${popIn(t - i * 10, 6)})`}><rect x={-150} y={-160} width={300} height={320} rx={12} fill="#F4EEDC" stroke={INK} strokeWidth={6} /><rect x={-150} y={-160} width={300} height={70} fill={RED} /><text y={-112} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#FFF">DAY</text><text y={80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={140} fill="#2A2A2A">{i + 1}</text></g>)}
    <T x={960} y={830} s={80} c="#5AD870" k={popIn(t - 34, 6)}>GONE.</T>
  </g>
);
export const G340: S = ({ t }) => (   // a whole pack with a NO sign
  <g>
    <Bg id="g340" a="#3A1A1A" b="#100606" />
    <Pack x={960} y={500} s={2.4} c={PINK} label="GUM" />
    <g transform={`translate(960 500) scale(${popIn(t - 6, 6)})`}><circle r={300} fill="none" stroke={RED} strokeWidth={34} /><line x1={-210} y1={-210} x2={210} y2={210} stroke={RED} strokeWidth={34} /></g>
    <Tag t={t - 14} x={960} y={130} text="DON'T SWALLOW A WHOLE PACK" c={BONE} s={40} />
  </g>
);
export const G341: S = ({ t }) => (   // a doctor points at an x-ray, kid looks sheepish
  <g>
    <Bg id="g341" a="#D8EEF4" b="#9AC0D0" />
    <rect x={1060} y={160} width={500} height={420} rx={10} fill="#0A1420" stroke="#5A6A7A" strokeWidth={10} /><ellipse cx={1310} cy={380} rx={160} ry={180} fill="none" stroke="#9AD0FF" strokeWidth={4} opacity={0.6} /><path d="M 1310 230 Q 1400 330 1300 380 Q 1220 440 1310 520" stroke="#9AD0FF" strokeWidth={10} fill="none" opacity={0.6} />
    <Man who="doctor" wear="lab" hat="none" glasses x={900} floor={960} t={t} s={1.5} pose={pPoint(s(t), 1, 0.4)} face="talk" />
    <Man who="kid" hat="cap" x={480} floor={960} t={t} s={1.2} pose={(() => { const p = pStand(s(t)); p.head = 0.3; p.ar = [0.5, 2.0]; return p; })()} face="worried" look={[0.3, 0.8]} />
  </g>
);
export const G342: S = ({ t }) => <Chapter t={t} n="PART 9" title="THE MESS" c="#C8C8C8" bg="#14141A" sub="WHERE GUM ENDS UP" />;
export const G343: S = ({ t }) => (   // a sidewalk covered in black gum spots
  <g>
    <Fill c="#A8A8A0" />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={i * 340} y1={0} x2={i * 340 - 200} y2={1080} stroke="#8A8A82" strokeWidth={6} />)}
    <Spots n={160} seed="g343" y0={0} y1={1080} r={18} />
    {(() => { const w = walkX(s(t), -100, 240, 0, 99); return <g transform="translate(0 -200)"><Man who="modern" x={w.x} floor={1100} t={t} s={1.3} pose={w.pose} face="neutral" /></g>; })()}
  </g>
);
export const G344: S = ({ t }) => (   // under a school desk: crusty gum blobs
  <g>
    <Bg id="g344" a="#2A2A30" b="#0A0A10" />
    <rect x={160} y={120} width={1600} height={120} fill="#B8905A" stroke={INK} strokeWidth={8} />
    {[260, 1660].map((x) => <rect key={x} x={x - 20} y={240} width={40} height={900} fill="#5A5A66" />)}
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${240 + random(`dk${i}`) * 1440} 240 q ${-20 + random(`dl${i}`) * 40} ${20 + random(`dm${i}`) * 40} ${20 + random(`dn${i}`) * 30} 0`} fill={['#FF6FA8', '#5AD8A0', '#C8C0B0', '#8A8A86'][i % 4]} stroke={INK} strokeWidth={3} />)}
    <Spot x={960} top={1100} base={240} w={400} o={0.12} />
    <Tag t={t - 6} x={960} y={700} text="UNDER EVERY SCHOOL DESK" c={BONE} s={46} />
  </g>
);
export const G345: S = ({ t }) => (   // under a theater seat: more blobs, a hand recoils
  <g>
    <Bg id="g345" a="#3A0E14" b="#100406" />
    <path d="M 300 300 Q 960 160 1620 300 L 1620 520 L 300 520 Z" fill="#8A1A2A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 18 }, (_, i) => <ellipse key={i} cx={360 + random(`th${i}`) * 1200} cy={530} rx={20 + random(`ti${i}`) * 20} ry={14} fill={['#FF6FA8', '#5AD8A0', '#C8C0B0'][i % 3]} stroke={INK} strokeWidth={3} />)}
    <g transform={`translate(${lerp(960, 1100, clamp((t - 20) / 6))} ${lerp(700, 820, clamp((t - 20) / 6))})`}><path d="M -40 300 L -30 0 Q 0 -40 30 0 L 40 300 Z" fill={INK} stroke="#FFC870" strokeWidth={4} />{[-24, -8, 8, 24].map((x) => <rect key={x} x={x - 6} y={-50} width={12} height={50} rx={6} fill={INK} stroke="#FFC870" strokeWidth={3} />)}</g>
    {t > 20 && t < 32 ? <T x={1460} y={720} s={70} c={RED}>EWW!</T> : null}
  </g>
);
export const G346: S = ({ t }) => (   // a city worker steam-cleans gum off a sidewalk at night
  <g>
    <Street t={t} id="g346" night />
    <Spots n={80} seed="g346" y0={700} y1={1080} r={14} c="#0E0E12" />
    <Man who="modern" hat="cap" wear="uniform" x={900} floor={960} t={t} s={1.45} pose={pBend(s(t), 0.4)} face="neutral" rim="#FFC870" />
    <path d="M 980 760 L 1080 920" stroke="#3A3A44" strokeWidth={14} />
    {Array.from({ length: 6 }, (_, i) => { const k = ((t + i * 5) % 30) / 30; return <circle key={i} cx={1100 + k * 120} cy={920 - k * 200} r={20 + k * 50} fill="#E8E8F0" opacity={(1 - k) * 0.4} filter="url(#gsB6)" />; })}
  </g>
);
export const G347: S = ({ t }) => (   // Seattle: a brick alley by a market, a wall covered in gum
  <g>
    <Back id="g347" t={t} top="#6A7A90" mid="#C8C8C8" hz={500} lx={1500} ly={180} lc="#FFF" />
    <g transform="translate(0 0)"><path d="M 0 -100 L 700 200 L 700 900 L 0 1200 Z" fill="#8A4A3A" /><path d="M 1920 -100 L 1220 200 L 1220 900 L 1920 1200 Z" fill="#7A3A2A" /></g>
    {Array.from({ length: 300 }, (_, i) => { const right = i % 2; const u = random(`sw${i}`), v = random(`sv${i}`); const x = right ? 1920 - u * 700 : u * 700; const y = lerp(-100 + u * 300, 1200 - u * 300, v); return <circle key={i} cx={x} cy={y} r={(1 - u) * 14 + 4} fill={['#FF6FA8', '#5AD8A0', '#F4D03A', '#5AB0FF', '#FFF'][i % 5]} />; })}
    <rect x={700} y={900} width={520} height={300} fill="#6A6A66" />
    <Label t={t - 6} x={960} y={160} text="THE GUM WALL, SEATTLE" s={46} />
  </g>
);
export const G348: S = ({ t }) => (   // close: millions of colorful pieces
  <g>
    <g transform={`scale(${1.4 + t * 0.004}) translate(${-200 - t} -150)`}><GumWall id="g348" /></g>
    <T x={960} y={520} s={100} c="#FFF" k={popIn(t - 10, 6)}>MILLIONS OF PIECES</T>
  </g>
);
export const G349: S = ({ t }) => (   // workers with steam cleaners blast the wall
  <g>
    <GumWall id="g349" clean={clamp(t / 90) * 0.6} />
    {[0, 1].map((i) => { const x = clamp(t / 90) * 0.6 * 1920 + 60 + i * 160; return <g key={i}><Man who="modern" hat="cap" wear="uniform" x={x} floor={1000} t={t + i * 9} s={1.3} dir={-1} pose={pHoldOut(s(t), 1)} face="neutral" />{Array.from({ length: 5 }, (_, q) => { const k = ((t + q * 6 + i * 3) % 30) / 30; return <circle key={q} cx={x - 120 - k * 120} cy={680 - k * 200} r={20 + k * 50} fill="#F4F4F4" opacity={(1 - k) * 0.5} filter="url(#gsB6)" />; })}</g>; })}
  </g>
);
export const G349b: S = ({ t }) => {   // a calendar flips from 1995 to 2015, the gum grows thicker
  const yr = Math.min(2015, 1995 + Math.floor(t / 3));
  return (
    <g>
      <g opacity={0.4 + 0.6 * (yr - 1995) / 20}><GumWall id="g349b" /></g>
      <g transform="translate(960 440)"><rect x={-220} y={-170} width={440} height={340} rx={12} fill="#F4EEDC" stroke={INK} strokeWidth={8} /><rect x={-220} y={-170} width={440} height={70} fill={RED} /><text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#2A2A2A">{yr}</text></g>
    </g>
  );
};
export const G350: S = ({ t }) => (   // a dumpster of gum on a scale: OVER A TON
  <g>
    <Bg id="g350" a="#3A4048" b="#101418" />
    <rect x={500} y={800} width={920} height={60} fill="#5A5A66" stroke={INK} strokeWidth={5} />
    <g transform={`translate(960 ${800 - 4 * Math.sin(clamp(t / 10) * Math.PI)})`}><path d="M -380 0 L -340 -320 L 340 -320 L 380 0 Z" fill="#2A6A4A" stroke={INK} strokeWidth={8} />{Array.from({ length: 80 }, (_, i) => <circle key={i} cx={-320 + random(`dp${i}`) * 640} cy={-330 - random(`dq${i}`) * 80} r={14} fill={['#FF6FA8', '#5AD8A0', '#F4D03A', '#5AB0FF'][i % 4]} />)}</g>
    <g transform="translate(1600 640)"><rect x={-110} y={-90} width={220} height={140} rx={14} fill="#1A1A1A" /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#5AD870">1+ TON</text></g>
    <Stamp t={t - 14} x={960} y={200} text="OVER A TON" c={GOLD} s={100} />
  </g>
);
export const G351: S = ({ t }) => (   // the next day: a tourist sticks a new piece on the clean wall
  <g>
    <rect x={-400} y={-200} width={2800} height={1500} fill="#8A4A3A" />
    {Array.from({ length: 28 }, (_, r) => <line key={r} x1={-400} y1={r * 40} x2={2400} y2={r * 40} stroke="#6A3A2A" strokeWidth={3} />)}
    <Man who="modernW" wear="coat" hat="none" hair="pony" x={760} floor={1080} t={t} s={1.6} pose={pPoint(s(t), clamp(t / 16), 0.3)} face="grin" />
    {t > 18 ? <circle cx={1180} cy={420} r={18} fill={PINK} stroke={INK} strokeWidth={3} /> : null}
    <Label t={t - 6} x={1500} y={200} text="THE NEXT DAY" s={46} />
  </g>
);
export const G352: S = ({ t }) => (   // Singapore skyline at night
  <g>
    <Singapore t={t} id="g352" />
    <Label t={t - 6} x={960} y={160} text="SINGAPORE" s={56} />
  </g>
);
export const G353: S = ({ t }) => (   // a stern official slams a desk: ENOUGH
  <g>
    <Bg id="g353" a="#2A2A3A" b="#0A0A12" />
    <rect x={260} y={140} width={300} height={200} fill="#C83A3A" /><rect x={260} y={240} width={300} height={100} fill="#FFF" /><circle cx={318} cy={190} r={32} fill="#FFF" /><circle cx={332} cy={190} r={30} fill="#C83A3A" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={362 + Math.cos(-1.57 + i * 1.2566) * 20} cy={190 + Math.sin(-1.57 + i * 1.2566) * 20} r={6} fill="#FFF" />)}
    <Desk x={960} y={760} w={900} />
    <Man who="official" x={960} floor={980} t={t} s={1.7} pose={(() => { const k = Math.abs(Math.sin(clamp(t / 12) * Math.PI)); const p = pStand(s(t)); p.ar = [lerp(2.2, 1.0, 1 - k), 0.3]; p.lean = 0.2; return p; })()} face="angry" />
    {t > 10 && t < 22 ? <T x={1400} y={600} s={70} c={GOLD}>BAM!</T> : null}
    <Stamp t={t - 12} x={960} y={200} text="ENOUGH!" c={RED} s={110} />
  </g>
);
export const G354: S = ({ t }) => (   // a hooded vandal sticks gum on the train door edge
  <g>
    <Metro t={t} id="g354" />
    <rect x={820} y={300} width={280} height={520} fill="#C8CCD4" stroke="#5A6A7A" strokeWidth={6} /><line x1={960} y1={300} x2={960} y2={820} stroke="#5A6A7A" strokeWidth={6} />
    <Man who="vandal" x={700} floor={1000} t={t} s={1.4} pose={pPoint(s(t), clamp(t / 16), 0)} face="sly" />
    {t > 18 ? <circle cx={960} cy={560} r={16} fill={PINK} stroke={INK} strokeWidth={3} /> : null}
  </g>
);
export const G355: S = ({ t }) => (   // close: door sensor blocked by gum, warning light
  <g>
    <Bg id="g355" a="#5A6A7A" b="#1A2228" />
    <rect x={760} y={-200} width={400} height={1500} fill="#C8CCD4" stroke="#5A6A7A" strokeWidth={8} /><line x1={960} y1={-200} x2={960} y2={1300} stroke="#5A6A7A" strokeWidth={10} />
    <rect x={920} y={460} width={80} height={60} rx={8} fill="#1A1A22" /><circle cx={960} cy={490} r={30} fill={PINK} stroke={INK} strokeWidth={4} />
    <g transform="translate(1400 300)"><circle r={70} fill={t % 10 < 5 ? RED : '#4A1A1A'} stroke={INK} strokeWidth={6} />{t % 10 < 5 ? <Glow x={0} y={0} r={160} c={RED} o={0.5} /> : null}</g>
    <Tag t={t - 6} x={960} y={160} text="DOOR SENSOR BLOCKED" c={RED} s={46} />
  </g>
);
export const G356: S = ({ t }) => (   // the train stuck, passengers annoyed
  <g>
    <Metro t={t} id="g356" />
    {[400, 700, 1220, 1520].map((x, i) => <Man key={x} who={i % 2 ? 'modernW' : 'modern'} x={x} floor={960} t={t + i * 7} s={1.35} dir={i > 1 ? -1 : 1} pose={i % 2 ? pCross(s(t)) : (() => { const p = pStand(s(t)); p.ar = [1.4, 1.6]; return p; })()} face="angry" />)}
    <Clock x={960} y={600} r={90} h={8} m={t * 2} />
    <T x={960} y={200} s={70} c={RED} k={popIn(t - 8, 6)}>DELAYED</T>
  </g>
);
export const G357: S = ({ t }) => (   // BANNED stamp on a gum pack, 1992
  <g>
    <Bg id="g357" a="#3A1A1A" b="#100606" />
    <Pack x={960} y={520} s={2.4} c={MINT} label="GUM" />
    <Stamp t={t - 6} x={960} y={520} text="BANNED" c={RED} s={150} rot={-12} />
    <Year t={t - 16} y="1992" x={960} yy={180} s={100} />
  </g>
);
export const G358: S = ({ t }) => (   // a shop shelf without gum, a sign NO GUM
  <g>
    <Bg id="g358" a="#E8E8E0" b="#A8A8A0" />
    {[260, 520].map((y) => <rect key={y} x={160} y={y} width={1600} height={20} fill="#B8B8B0" stroke="#6A6A62" strokeWidth={3} />)}
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={240 + i * 260} y={180} width={140} height={80} rx={8} fill={['#E83A6A', '#3AA8E8', '#F4D03A'][i % 3]} />)}
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={240 + i * 260} y={440} width={140} height={80} rx={8} fill={['#8A5A34', '#5AD870'][i % 2]} />)}
    <g transform={`translate(960 760) scale(${popIn(t - 6, 6)})`}><rect x={-260} y={-70} width={520} height={140} rx={14} fill="#FFF" stroke={RED} strokeWidth={10} /><text y={26} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill={RED}>NO GUM</text></g>
  </g>
);
export const G359: S = ({ t }) => (   // a pharmacist hands over nicotine gum, PHARMACY sign
  <g>
    <Bg id="g359" a="#D8EEE8" b="#9AC0B8" />
    <rect x={560} y={100} width={800} height={90} rx={10} fill="#2A8A5A" /><text x={960} y={164} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#FFF">PHARMACY</text>
    <rect x={-400} y={740} width={2800} height={600} fill="#E8E8E0" stroke="#8A8A80" strokeWidth={6} />
    <Man who="doctor" wear="lab" hat="none" x={1260} floor={810} t={t} s={1.25} dir={-1} pose={pOffer(s(t), clamp(t / 12))} face="neutral" hold={<rect x={-30} y={-20} width={60} height={40} fill="#FFF" stroke="#2A8A5A" strokeWidth={3} />} />
    <Man who="modern" x={660} floor={1000} t={t} s={1.45} pose={pHoldOut(s(t), clamp((t - 8) / 10))} face="neutral" />
  </g>
);
export const G359b: S = ({ t }) => (   // close: a box NICOTINE GUM, a receipt prints
  <g>
    <Bg id="g359b" a="#D8EEE8" b="#9AC0B8" />
    <rect x={-400} y={700} width={2800} height={600} fill="#E8E8E0" />
    <g transform="translate(760 560)"><rect x={-240} y={-160} width={480} height={300} rx={14} fill="#FFF" stroke={INK} strokeWidth={6} /><rect x={-240} y={-160} width={480} height={80} fill="#2A8A5A" /><text y={-108} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#FFF">NICOTINE</text><text y={10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill="#2A2A2A">GUM</text><text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={30} fill="#5A5A5A">PHARMACY ONLY</text></g>
    <g transform="translate(1340 400)"><rect x={-150} y={-100} width={300} height={140} rx={12} fill="#3A3A44" /><rect x={-110} y={40} width={220} height={lerp(0, 360, clamp(t / 40))} fill="#FFF" stroke="#A8A8A0" strokeWidth={2} />{Array.from({ length: Math.floor(clamp(t / 40) * 8) }, (_, i) => <rect key={i} x={-90} y={70 + i * 40} width={i % 2 ? 120 : 180} height={10} fill="#8A8A86" />)}</g>
  </g>
);
export const G360: S = ({ t }) => (   // Singapore map with a crossed-out gum icon
  <g>
    <Bg id="g360" a="#14203A" b="#060A14" />
    <path d="M 500 520 Q 600 380 900 400 Q 1200 360 1400 460 Q 1500 560 1380 640 Q 1100 700 800 680 Q 560 660 500 520 Z" fill="#4A5A48" stroke="#9AAA90" strokeWidth={6} />
    <g transform="translate(960 530)"><Stick x={0} y={0} s={1.6} c={PINK} label="GUM" /><g transform={`scale(${popIn(t - 6, 6)})`}><circle r={180} fill="none" stroke={RED} strokeWidth={24} /><line x1={-127} y1={-127} x2={127} y2={127} stroke={RED} strokeWidth={24} /></g></g>
    <Label t={t - 4} x={960} y={160} text="SINGAPORE" s={50} />
  </g>
);
export const G361: S = ({ t }) => (   // THAT'S FOR REAL stamp
  <g>
    <Singapore t={t} id="g361" />
    <rect x={-400} y={-200} width={2800} height={1500} fill="#000" opacity={0.4} />
    <Stamp t={t - 4} x={960} y={500} text="THAT'S FOR REAL" c={RED} s={130} rot={-8} />
  </g>
);
export const G362: S = ({ t }) => (   // ENDING: the pink bubble returns under a spotlight
  <g>
    <Fill c="#0A060A" />
    <Spot x={960} base={900} w={700} o={0.25} />
    <PBubble x={960} y={500} r={120 + 40 * easeOut(clamp(t / 30)) + 6 * Math.sin(t * 0.15)} c={PINK} />
    <Glow x={960} y={500} r={360} c={PINK} o={0.25} />
  </g>
);
export const G363: S = ({ t }) => (   // a crowd of silhouettes from all eras walks in
  <g>
    <Bg id="g363" a="#2A1A2A" b="#0A060A" />
    <rect x={-400} y={880} width={2800} height={400} fill="#1A1014" />
    {(['lola', 'greek', 'maya', 'curtis', 'santa', 'adams', 'wrigley', 'diemer', 'gi', 'modern'] as const).map((w, i) => { const tgt = 140 + i * 180; const x = lerp(tgt + (i % 2 ? 900 : -900), tgt, ease(clamp((t - i * 3) / 30))); const moving = t - i * 3 < 30; return <Man key={w} who={w} x={x} floor={900} t={t} s={1.0} dir={i % 2 ? -1 : 1} peg={w === 'santa'} pose={moving ? walkX(s(t) + i * 0.2, 0, 100, 0, 99).pose : pStand(s(t), `e${i}`)} face={moving ? 'neutral' : 'chew'} rim={PINK} />; })}
  </g>
);
export const G364: S = ({ t }) => (   // gallery: the girl by the water chewing
  <Gallery t={t} id="g364" name="LOLA · 5,700 YEARS AGO" c="#1A2A3A">
    <Bg id="g364i" a="#8ABAD8" b="#E8D8A8" />
    <rect x={620} y={480} width={680} height={220} fill="#4A7AA0" />
    <Man who="lola" x={960} floor={760} t={t} s={1.3} pose={pSit(s(t), 1, 120)} face="chew" />
  </Gallery>
);
export const G365: S = ({ t }) => (   // gallery: the Greek doctor
  <Gallery t={t} id="g365" name="THE GREEK DOCTOR" c="#1A2A4A">
    <Bg id="g365i" a="#3A7AC8" b="#E8E0D0" />
    <Man who="doctor" x={960} floor={780} t={t} s={1.3} pose={pRead(s(t))} face="read" />
  </Gallery>
);
export const G366: S = ({ t }) => (   // gallery: the Maya man at his tree
  <Gallery t={t} id="g366" name="THE MAYA" c="#1A3A2A">
    <Bg id="g366i" a="#5A8A6A" b="#2A4A34" />
    <Tree x={1140} base={760} kind="sapodilla" s={1.8} cuts={4} />
    <Man who="maya" x={880} floor={760} t={t} s={1.2} pose={pChop(s(t), 5)} face="neutral" />
  </Gallery>
);
export const G367: S = ({ t }) => (   // gallery: Curtis at his kettle
  <Gallery t={t} id="g367" name="JOHN CURTIS · 1848" c="#2A2A3A">
    <Bg id="g367i" a="#8AA0B8" b="#E8EEF4" />
    <Kettle x={1100} y={600} s={1.0} t={t} goo={SAP} />
    <Man who="curtis" x={820} floor={780} t={t} s={1.2} pose={pStir(s(t))} face="neutral" />
  </Gallery>
);
export const G368: S = ({ t }) => (   // gallery: Santa Anna with his peg leg
  <Gallery t={t} id="g368" name="SANTA ANNA" c="#3A1A1A">
    <Bg id="g368i" a="#2A3A2A" b="#4A3A2A" />
    <Man who="santa" x={960} floor={780} t={t} s={1.3} peg pose={(() => { const p = pStand(s(t)); p.ar = [0.3, 1.8]; return p; })()} face="sly" />
  </Gallery>
);
export const G369: S = ({ t }) => (   // gallery: Adams at the river
  <Gallery t={t} id="g369" name="THOMAS ADAMS" c="#1A1A3A">
    <Bg id="g369i" a="#0A1020" b="#2A2A4A" />
    <rect x={620} y={560} width={680} height={140} fill="#1A2030" />
    <Man who="adams" x={900} floor={670} t={t} s={0.92} pose={pRaise(s(t), 1)} face="grin" hold={<circle r={20} fill="#A8A498" stroke={INK} strokeWidth={3} />} rim="#9AB0FF" />
  </Gallery>
);
export const G370: S = ({ t }) => (   // gallery: Wrigley with soap
  <Gallery t={t} id="g370" name="WILLIAM WRIGLEY JR." c="#2A3A2A">
    <Bg id="g370i" a="#5A3A24" b="#2A1A10" />
    <Man who="wrigley" x={960} floor={780} t={t} s={1.25} pose={pOffer(s(t), 1)} face="grin" hold={<rect x={-30} y={-16} width={60} height={32} rx={6} fill="#F4EEDC" stroke={INK} strokeWidth={3} />} />
  </Gallery>
);
export const G371: S = ({ t }) => (   // gallery: Diemer with his bubble
  <Gallery t={t} id="g371" name="WALTER DIEMER · 1928" c="#3A1A2A">
    <Bg id="g371i" a="#5A6A68" b="#3A4A48" />
    <Man who="diemer" x={920} floor={800} t={t} s={1.3} pose={pBlow(s(t))} face="talk" />
    <PBubble x={975} y={480} r={60 + 10 * Math.sin(t * 0.15)} c={PINK} />
  </Gallery>
);
export const G372: S = ({ t }) => (   // a long line of people chewing through the ages, side by side
  <g>
    <Bg id="g372" a="#3A2A4A" b="#0E0A14" />
    <g transform={`translate(${-t * 4} 0)`}>
      {(['lola', 'teen', 'greek', 'sultan', 'maya', 'aztec', 'native', 'curtis', 'santa', 'adams', 'girl', 'wrigley', 'diemer', 'chiclero', 'gi', 'kid', 'modernW', 'modern'] as const).map((w, i) => <Man key={w} who={w} x={160 + i * 170} floor={880} t={t + i * 5} s={1.0} peg={w === 'santa'} pose={pStand(s(t), `l${i}`)} face="chew" rim={PINK} />)}
    </g>
    <T x={960} y={200} s={70} c={PINK} k={popIn(t - 6, 6)}>5,700 YEARS OF CHEWING</T>
  </g>
);
export const G373: S = ({ t }) => (   // a man about to bite a tree; FOOD? X
  <g>
    <Back id="g373" t={t} top="#8AA0B8" mid="#E8EEF4" hz={680} lx={300} ly={200} lc="#FFF" />
    <rect x={-400} y={680} width={2800} height={600} fill="#5A7A4A" />
    <Tree x={1200} base={1000} kind="spruce" s={2.6} c="#2A4A3A" />
    <Man who="modern" x={lerp(700, 900, clamp(t / 20))} floor={1000} t={t} s={1.6} pose={(() => { const p = pStand(s(t)); p.lean = 0.3 * clamp(t / 20); p.ar = [1.5, 0.5]; return p; })()} face="talk" />
    <XOut t={t - 20} x={1000} y={400} r={160} />
    <T x={500} y={260} s={70} c={BONE} k={popIn(t - 20, 6)}>FOOD? NO.</T>
  </g>
);
export const G374: S = ({ t }) => {   // a modern street: a kid spits gum into a bin, it lands
  const k = clamp((t - 10) / 16);
  return (
    <g>
      <Street t={t} id="g374" />
      <g transform="translate(1300 960)"><path d="M -80 -220 L 80 -220 L 70 0 L -70 0 Z" fill="#3A6A4A" stroke={INK} strokeWidth={6} /><rect x={-90} y={-240} width={180} height={30} rx={8} fill="#2A4A3A" stroke={INK} strokeWidth={5} /></g>
      <Man who="kid" hat="cap" x={760} floor={1070} t={t} s={1.6} pose={pSpit(s(t), clamp((t - 6) / 6))} face={k >= 1 ? 'grin' : 'talk'} />
      {t > 10 ? <circle cx={lerp(860, 1300, k)} cy={lerp(520, 740, k) - Math.sin(k * Math.PI) * 220} r={14} fill={PINK} stroke={INK} strokeWidth={3} /> : null}
      {k >= 1 ? <Check t={t - 26} x={1300} y={500} s={1.1} /> : null}
    </g>
  );
};
export const G375: S = ({ t }) => {   // the bin's contents layer into the ground: time-lapse
  const k = clamp(t / 60);
  return (
    <g>
      <Fill c="#2A1E14" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-400} y={200 + i * 110 - k * 600} width={2800} height={110} fill={['#5A4A30', '#4A3A24', '#6A5A3A', '#3A2A1A'][i % 4]} />)}
      <circle cx={960} cy={lerp(200, 720, k)} r={18} fill={PINK} stroke={INK} strokeWidth={3} />
      <Lump x={600} y={lerp(900, 300, k) + 300} s={0.5} />
      <T x={1400} y={240} s={90} c={GOLD}>{`${2025 + Math.floor(k * 4975)}`}</T>
    </g>
  );
};
export const G376: S = ({ t }) => (   // a future scientist (7000 AD) lifts the gum with tweezers
  <g>
    <Bg id="g376" a="#1A2A3A" b="#06101A" />
    {Array.from({ length: 10 }, (_, i) => <line key={i} x1={0} y1={100 + i * 100} x2={1920} y2={100 + i * 100} stroke="#5AB0FF" strokeWidth={1} opacity={0.2} />)}
    <rect x={-400} y={780} width={2800} height={500} fill="#2A3A4A" />
    <Man who="sciW" glasses x={760} floor={960} t={t} s={1.5} pose={pHoldOut(s(t), clamp(t / 16))} face="shock" rim="#5AB0FF" />
    <g transform={`translate(1020 ${lerp(760, 560, clamp(t / 16))})`}><path d="M 0 -120 L -8 0 M 0 -120 L 8 0" stroke="#C8C8D4" strokeWidth={6} /><circle cy={6} r={14} fill={PINK} stroke={INK} strokeWidth={3} /></g>
    <Label t={t - 6} x={1500} y={200} text="7000 AD" s={50} />
  </g>
);
export const G377: S = ({ t }) => (   // a hologram of the kid's life story rises from the gum
  <g>
    <Bg id="g377" a="#0A1A2A" b="#02060A" />
    <circle cx={960} cy={860} r={16} fill={PINK} stroke={INK} strokeWidth={3} />
    <path d={`M 960 860 L ${960 - 320 * clamp(t / 16)} 200 L ${960 + 320 * clamp(t / 16)} 200 Z`} fill="#5AB0FF" opacity={0.12} />
    <g opacity={clamp((t - 10) / 10) * (0.7 + 0.15 * Math.sin(t * 0.8))}>
      <Helix x={760} y={480} t={t} h={300} k={1} w={50} />
      <Man who="kid" hat="cap" x={1040} floor={760} t={t} s={1.1} pose={pWave(s(t))} face="happy" rim="#5AB0FF" />
      <T x={960} y={770} s={44} c="#9AD0FF">SUBJECT: KID · AGE 11 · LIKED PINK</T>
    </g>
  </g>
);
export const G378: S = ({ t, len }) => {   // end card: a pink bubble pops into FOLLOW; Lola waves
  const pop = t > 24 ? t - 24 : -1;
  return (
    <g>
      <Bg id="g378" a="#3A1A2A" b="#10060C" />
      <PBubble x={960} y={460} r={pop >= 0 ? 0 : 60 + t * 6} pop={pop} c={PINK} />
      {pop >= 0 ? <g transform={`translate(960 460) scale(${popIn(pop, 7)})`}><rect x={-300} y={-80} width={600} height={160} rx={80} fill={RED} stroke="#FFF" strokeWidth={8} /><text y={28} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={80} fill="#FFF">FOLLOW</text></g> : null}
      <Man who="lola" x={1480} floor={900} t={t} s={1.3} dir={-1} pose={pWave(s(t))} face="happy" />
      <Man who="wrigley" x={420} floor={900} t={t} s={1.2} pose={pWave(s(t + 7))} face="grin" />
    </g>
  );
};
