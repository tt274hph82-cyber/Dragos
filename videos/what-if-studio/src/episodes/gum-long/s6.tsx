import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import {
  T, GOLD, RED, BONE, Fill, Back, Hills, Label, Count, Speech, popIn, clamp, lerp, easeOut, INK,
  Coin, Man, pStand, pTalk, pPoint, pRaise, pShrug, pOffer, pHoldOut, pSit, pBend, pCross, pScratch, pRead, pCheer, pWave, pFacepalm, pStir, pKnead, pBlow, pClimb, pCower, walkX, ease,
  PINK, PINK_D, CHICLE, SAP, MINT, Bg, Glow, Spot, Stamp, Tag, Arrow, Year, Ripple, Tree, Rain, Kettle, Bottle, Shelf, Window, Planks, Desk, Storefront, Cobbles, Brownstones, Ship, Truck, Check, Cross, Shadow, Paper, Card, Ball, Block, Stick, Pack, PBubble, Ledger, Clock, Chapter, Wrapper, Lantern, Flame,
} from './kit';
import { run } from './rig';

// Shots G267-G324: Wrigley bows out; Fleer's Blibber-Blubber and Walter Diemer's pink Dubble Bubble;
// the chicleros of the jungle and their dangers; gum in the two world wars.
type S = React.FC<ShotProps>;
const s = (t: number) => t / 30;

const Shop: React.FC<{ t: number; id: string; sign?: string }> = ({ t, id, sign = 'FLEER CANDY' }) => (
  <g>
    <Bg id={id} a="#6A4A3A" b="#2A1A14" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#5A3A2A" />
    {[0, 1, 2].map((r) => <g key={r}><rect x={200} y={220 + r * 170} width={1520} height={20} fill="#6A4428" stroke={INK} strokeWidth={4} />{Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${280 + i * 150} ${220 + r * 170})`}><path d="M -40 0 Q -50 -100 0 -110 Q 50 -100 40 0 Z" fill="#CFE6EE" opacity={0.5} stroke="#E8F4F8" strokeWidth={3} />{Array.from({ length: 4 }, (_, q) => <circle key={q} cx={-20 + (q % 2) * 40} cy={-20 - Math.floor(q / 2) * 30} r={14} fill={['#FF6FA8', '#5AD8A0', '#F4D03A', '#5AB0FF'][(i + q + r) % 4]} />)}</g>)}</g>)}
    <rect x={560} y={100} width={800} height={80} rx={10} fill="#2A4A3A" stroke={GOLD} strokeWidth={5} /><text x={960} y={158} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill={GOLD}>{sign}</text>
    <rect x={-400} y={800} width={2800} height={500} fill="#2A1C12" />
  </g>
);
const Office28: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#5A5A4A" b="#1A1A14" />
    <rect x={-400} y={-200} width={2800} height={1000} fill="#7A7A62" />
    {Array.from({ length: 4 }, (_, i) => <Window key={i} x={140 + i * 460} y={140} w={260} h={360} c="#C8D8E0" />)}
    <rect x={-400} y={800} width={2800} height={500} fill="#4A3A2A" />
  </g>
);
const LabRoom: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#4A5A5A" b="#141A1A" />
    <rect x={-400} y={-200} width={2800} height={1000} fill="#5A6A68" />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={(i % 10) * 200} y={Math.floor(i / 10) * 200 + 40} width={198} height={198} fill="none" stroke="#4A5A58" strokeWidth={2} />)}
    <Shelf x={1400} y={300} w={600} items={<g>{Array.from({ length: 4 }, (_, i) => <Bottle key={i} x={1180 + i * 140} y={250} s={0.5} c={['#8A5A34', '#5A7A4A', '#C8A060', '#6A6AA8'][i]} />)}</g>} />
    <rect x={-400} y={800} width={2800} height={500} fill="#2A2A28" />
    <rect x={300} y={700} width={1200} height={30} fill="#8A8A86" stroke={INK} strokeWidth={4} />
  </g>
);
const JungleCamp: React.FC<{ t: number; id: string; rain?: boolean; hz?: number }> = ({ t, id, rain, hz = 620 }) => (
  <g>
    <Back id={id} t={t} top={rain ? '#3A4A44' : '#5A8A7A'} mid={rain ? '#7A8A80' : '#D8E8C8'} hz={hz} lx={1300} ly={160} lc="#FFF8D8" sun={!rain} far={<Hills base={hz} c="#2A5A3A" seed={id} amp={120} />} />
    <rect x={-400} y={hz} width={2800} height={800} fill="#2A3A22" />
    {Array.from({ length: 8 }, (_, i) => <Tree key={i} x={-100 + i * 300 + random(`${id}j${i}`) * 80} base={hz + 40} kind="jungle" s={1 + random(`${id}k${i}`) * 0.4} c={i % 2 ? '#1E4A28' : '#24502E'} />)}
    {rain ? <Rain t={t} n={140} o={0.45} /> : null}
  </g>
);
const Hut: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s: sc = 1 }) => (
  <g transform={`translate(${x} ${base}) scale(${sc})`}><rect x={-160} y={-160} width={320} height={160} fill="#5A4A30" stroke={INK} strokeWidth={4} />{Array.from({ length: 8 }, (_, i) => <line key={i} x1={-150 + i * 42} y1={-160} x2={-150 + i * 42} y2={0} stroke="#3A2A1A" strokeWidth={4} />)}<path d="M -220 -150 L 0 -300 L 220 -150 Z" fill="#7A8A3A" stroke="#3A4A1A" strokeWidth={5} />{Array.from({ length: 9 }, (_, i) => <line key={i} x1={-200 + i * 50} y1={-150} x2={-180 + i * 45} y2={-130} stroke="#5A6A2A" strokeWidth={4} />)}</g>
);
const Trench: React.FC<{ t: number; id: string; night?: boolean }> = ({ t, id, night }) => (
  <g>
    <Back id={id} t={t} top={night ? '#0A0E1A' : '#6A6A6A'} mid={night ? '#2A2A3A' : '#B8B0A0'} hz={560} lx={1500} ly={200} lc={night ? '#CFE0FF' : '#E8E4D8'} moon={night} stars={night} />
    <rect x={-400} y={560} width={2800} height={800} fill="#4A3A2A" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 180 - 40} y={600 + (i % 2) * 6} width={170} height={90} rx={30} fill="#8A7A5A" stroke="#4A3A2A" strokeWidth={4} />)}
    <rect x={-400} y={680} width={2800} height={600} fill="#3A2A1C" />
    {Array.from({ length: 20 }, (_, i) => <line key={i} x1={i * 100} y1={680} x2={i * 100} y2={1080} stroke="#2A1C12" strokeWidth={6} />)}
  </g>
);
const Flash: React.FC<{ t: number; x: number; y: number; every?: number; off?: number }> = ({ t, x, y, every = 40, off = 0 }) => {
  const k = (t + off) % every;
  return k < 8 ? <g><circle cx={x} cy={y} r={30 + k * 20} fill="#FFC870" opacity={(1 - k / 8) * 0.6} filter="url(#gsB6)" /><circle cx={x} cy={y} r={20} fill="#FFF4C0" opacity={1 - k / 8} /></g> : null;
};

export const G267: S = ({ t }) => (   // Wrigley tips his bowler
  <g>
    <Bg id="g267" a="#2A4A3A" b="#0A140E" />
    <Spot x={960} base={1000} w={600} o={0.2} />
    <Man who="wrigley" x={960} floor={1170} t={t} s={2.0} pose={(() => { const k = Math.sin(clamp(t / 30) * Math.PI); const p = pStand(s(t)); p.ar = [lerp(0.1, 2.7, k), lerp(0.2, 1.2, k)]; p.head = 0.15 * k; p.lean = 0.08 * k; return p; })()} face="grin" hat={t > 6 && t < 26 ? 'none' : 'bowler'} />
  </g>
);
export const G268: S = ({ t }) => <Chapter t={t} n="PART 5" title="THE BUBBLE" c={PINK} bg="#2A0E1C" sub="POP!" />;
export const G269: S = ({ t }) => (   // a kid tries to blow a bubble with stick gum, nothing
  <g>
    <Back id="g269" t={t} top="#7AA0C8" mid="#F0E8D8" hz={720} lx={1500} ly={180} lc="#FFF" sun />
    <Brownstones base={720} t={t} c="#7A4A3A" seed="g269" />
    <Cobbles y={720} c="#9A9288" />
    <Man who="kid" hat="cap" x={960} floor={1200} t={t} s={2.1} pose={pBlow(s(t))} face="talk" />
    <circle cx={1010} cy={410} r={8 + 4 * Math.abs(Math.sin(t * 0.3))} fill={CHICLE} />
    <T x={1440} y={360} s={70} c={BONE} k={popIn(t - 24, 6)}>...nothing.</T>
  </g>
);
export const G270: S = ({ t }) => (   // 1906: Frank Fleer in his candy shop in Philadelphia
  <g>
    <Shop t={t} id="g270" />
    <rect x={500} y={760} width={920} height={40} fill="#6A4428" stroke={INK} strokeWidth={4} />
    <Man who="fleer" x={960} floor={940} t={t} s={1.35} pose={pTalk(s(t))} face="happy" />
    <Year t={t} y="1906" x={360} yy={330} s={90} />
    <Label t={t - 6} x={1600} y={860} text="PHILADELPHIA" s={40} />
  </g>
);
export const G271: S = ({ t }) => (   // a box: BLIBBER-BLUBBER
  <g>
    <Bg id="g271" a="#4A1A3A" b="#14060E" />
    <g transform={`translate(960 520) rotate(-5) scale(${popIn(t, 8)})`}>
      <rect x={-460} y={-240} width={920} height={480} rx={20} fill="#F4D0E0" stroke={INK} strokeWidth={10} />
      <text y={-40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill="#8A1A4A">BLIBBER-</text>
      <text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill="#8A1A4A">BLUBBER</text>
      {[-360, 360].map((x) => <circle key={x} cx={x} cy={-160} r={40} fill={PINK} stroke={INK} strokeWidth={4} />)}
    </g>
  </g>
);
export const G272: S = ({ t }) => {   // a bubble pops all over a kid's face
  const pop = t > 26 ? t - 26 : -1;
  return (
    <g>
      <Bg id="g272" a="#5A8AC0" b="#2A4A6A" />
      <Man who="kid" hat="cap" x={960} floor={1260} t={t} s={2.2} pose={pBlow(s(t))} face={pop >= 0 ? 'shock' : 'talk'} />
      <PBubble x={1050} y={420} r={pop >= 0 ? 0 : 20 + t * 6} pop={pop} c="#C8B8C0" />
      {pop >= 0 ? <g opacity={1}>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${930 + (i % 5) * 40} ${300 + Math.floor(i / 5) * 140} q 10 30 0 ${40 + i * 4}`} stroke="#C8B8C0" strokeWidth={18} strokeLinecap="round" fill="none" />)}</g> : null}
      {pop >= 0 && pop < 10 ? <T x={1460} y={300} s={90} c={PINK}>SPLAT!</T> : null}
    </g>
  );
};
export const G273: S = ({ t }) => (   // mom peels it off his face, hair stuck
  <g>
    <Bg id="g273" a="#6A5A4A" b="#2A201A" />
    <Window x={1500} y={140} w={260} h={320} c="#C8D8E0" />
    <Man who="kid" hat="none" hair="wild" x={760} floor={1080} t={t} s={1.7} pose={pStand(s(t))} face="worried" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${700 + (i % 4) * 40} ${380 + Math.floor(i / 4) * 80} q 10 20 0 40`} stroke="#C8B8C0" strokeWidth={14} strokeLinecap="round" fill="none" />)}
    <Man who="modernW" wear="dress" hat="none" hair="bun" x={1120} floor={1080} t={t} s={1.8} dir={-1} pose={(() => { const p = pStand(s(t)); p.ar = [1.5, 0.3 + 0.2 * Math.sin(t * 0.5)]; p.lean = 0.15; return p; })()} face="disgust" />
    <path d={`M 880 400 Q 960 ${380 + 20 * Math.sin(t * 0.5)} 1020 410`} stroke="#C8B8C0" strokeWidth={6} fill="none" />
  </g>
);
export const G274: S = ({ t }) => (   // 1928: the Fleer company office, rows of desks
  <g>
    <Office28 t={t} id="g274" />
    {[0, 1].map((r) => Array.from({ length: 4 }, (_, i) => <g key={`${r}${i}`}><rect x={180 + i * 420 + r * 100} y={700 + r * 160} width={300} height={24} fill="#5A3A24" stroke={INK} strokeWidth={4} /><Man who="clerk" hat="none" wear="coat" x={330 + i * 420 + r * 100} floor={720 + r * 160} t={t + i * 7 + r * 13} s={0.75 + r * 0.25} pose={(() => { const p = pSit(s(t + i * 7), 1, 100); p.ar = [1.3, 0.6 + 0.2 * Math.sin(t * 0.5 + i)]; p.lean = 0.25; return p; })()} face="read" /></g>))}
    <Year t={t} y="1928" x={960} yy={140 + 70} s={100} />
  </g>
);
export const G275: S = ({ t }) => (   // Walter Diemer at a desk with a ledger; name card
  <g>
    <Office28 t={t} id="g275" />
    <Desk x={1060} y={760} w={700} />
    <Ledger x={1060} y={720} s={1.0} t={t} />
    <Man who="diemer" x={760} floor={960} t={t} s={1.55} pose={(() => { const p = pSit(s(t), 1, 160); p.ar = [1.3, 0.6 + 0.15 * Math.sin(t * 0.5)]; p.lean = 0.2; return p; })()} face="read" look={[1, 0.6]} />
    <g transform={`translate(960 150) scale(${popIn(t - 8, 6)})`}><rect x={-340} y={-50} width={680} height={100} rx={12} fill="#F0E4C4" stroke="#3A2A1A" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#3A2A1A">WALTER DIEMER</text></g>
  </g>
);
export const G276: S = ({ t }) => (   // in a little lab room he stirs a pot of gum
  <g>
    <LabRoom t={t} id="g276" />
    <Kettle x={1000} y={640} s={1.2} t={t} goo="#D8C8C8" fire={false} />
    <Man who="diemer" x={700} floor={900} t={t} s={1.45} pose={pStir(s(t))} face="read" look={[1, 0.6]} />
  </g>
);
export const G277: S = ({ t }) => (   // a clock shows 12:00, his sandwich sits uneaten
  <g>
    <LabRoom t={t} id="g277" />
    <Clock x={960} y={330} r={150} h={12} m={0} />
    <g transform="translate(1200 680)"><ellipse rx={120} ry={20} fill="#F4F4EE" stroke="#A8A8A0" strokeWidth={4} /><path d="M -90 -10 L 90 -10 L 70 -50 L -70 -50 Z" fill="#E8C890" stroke="#8A6A3A" strokeWidth={4} /><rect x={-80} y={-36} width={160} height={10} fill="#7AC85A" /></g>
    <Man who="diemer" x={600} floor={900} t={t} s={1.4} pose={pStir(s(t))} face="read" />
    <Tag t={t - 10} x={1200} y={560} text="LUNCH? LATER." c={BONE} s={36} />
  </g>
);
export const G278: S = ({ t }) => (   // ledger and calculator; ACCOUNTANT, not CHEMIST
  <g>
    <Bg id="g278" a="#3A3A30" b="#10100C" />
    <Ledger x={760} y={560} s={2.0} t={t} />
    <g transform="translate(1300 560)"><rect x={-160} y={-200} width={320} height={400} rx={20} fill="#2A2A30" stroke={INK} strokeWidth={6} /><rect x={-130} y={-170} width={260} height={80} fill="#9AC89A" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-120 + (i % 3) * 85} y={-60 + Math.floor(i / 3) * 62} width={70} height={50} rx={8} fill="#5A5A66" />)}</g>
    <Stamp t={t - 6} x={760} y={220} text="ACCOUNTANT" c={GOLD} s={70} rot={-4} />
    <g opacity={clamp((t - 18) / 6)}><T x={1300} y={240} s={60} c="#8A8A96">CHEMIST</T><line x1={1100} y1={226} x2={1500} y2={226} stroke={RED} strokeWidth={10} /></g>
  </g>
);
export const G279: S = ({ t }) => (   // numbers float around his head
  <g>
    <Bg id="g279" a="#2A2A3A" b="#0A0A12" />
    <Man who="diemer" x={960} floor={1200} t={t} s={2.2} pose={pScratch(s(t))} face="read" />
    {Array.from({ length: 14 }, (_, i) => { const a = i * 0.45 + t * 0.03; return <text key={i} x={960 + Math.cos(a) * 440} y={400 + Math.sin(a) * 220} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={['#5AB0FF', GOLD, '#5AD8A0'][i % 3]} opacity={0.8}>{['+', '7', '$', '3.14', '%', '÷', '12', '=', '0.5', '×', '99', '-', '1', '∑'][i]}</text>; })}
  </g>
);
export const G280: S = ({ t }) => (   // he pulls a batch: it stretches and stretches
  <g>
    <LabRoom t={t} id="g280" />
    <Man who="diemer" x={960} floor={980} t={t} s={1.6} pose={(() => { const k = clamp(t / 40); const p = pStand(s(t)); p.ar = [lerp(1.2, 1.6, k), lerp(0.6, 0.1, k)]; p.al = [lerp(1.2, 1.6, k), lerp(0.6, 0.1, k)]; return p; })()} face="shock" />
    <path d={`M ${960 - lerp(80, 320, clamp(t / 40))} 600 Q 960 ${640 + 40 * clamp(t / 40)} ${960 + lerp(80, 320, clamp(t / 40))} 600`} stroke="#D8C8C8" strokeWidth={lerp(40, 14, clamp(t / 40))} fill="none" strokeLinecap="round" />
    <T x={960} y={200} s={70} c={GOLD} k={popIn(t - 20, 6)}>STRREEETCH</T>
  </g>
);
export const G281: S = ({ t }) => (   // he pokes it: it doesn't stick
  <g>
    <Bg id="g281" a="#4A5A5A" b="#141A1A" />
    <ellipse cx={960} cy={640} rx={300} ry={110} fill="#D8C8C8" stroke={INK} strokeWidth={6} />
    <g transform={`translate(960 ${lerp(300, 520, Math.abs(Math.sin(t * 0.12)))})`}><path d="M -30 -400 L -30 0 Q 0 30 30 0 L 30 -400 Z" fill={INK} stroke="#FFC870" strokeWidth={4} /></g>
    <Check t={t - 20} x={1400} y={320} s={1.2} />
    <Tag t={t - 22} x={1400} y={480} text="NOT STICKY" c="#5AD870" s={44} />
  </g>
);
export const G282: S = ({ t }) => (   // he blows a bubble, it grows
  <g>
    <LabRoom t={t} id="g282" />
    <Man who="diemer" x={860} floor={1170} t={t} s={2.0} pose={pBlow(s(t))} face="talk" />
    <PBubble x={1020} y={400} r={20 + clamp(t / 40) * 170} c="#D8C8C8" />
  </g>
);
export const G283: S = ({ t }) => (   // the bubble holds, he grins behind it
  <g>
    <LabRoom t={t} id="g283" />
    <Man who="diemer" x={960} floor={1290} t={t} s={2.4} pose={pStand(s(t))} face="grin" />
    <PBubble x={1040} y={440} r={200 + 6 * Math.sin(t * 0.2)} c="#D8C8C8" />
    <Glow x={1040} y={440} r={300} c={GOLD} o={0.2} />
  </g>
);
export const G284: S = ({ t }) => (   // WHY PINK? card
  <g>
    <Bg id="g284" a={PINK} b={PINK_D} />
    <T x={960} y={560} s={220} c="#FFF" k={popIn(t, 8)}>WHY PINK?</T>
  </g>
);
export const G285: S = ({ t }) => (   // a shelf with one bottle: PINK food color
  <g>
    <LabRoom t={t} id="g285" />
    <rect x={560} y={540} width={800} height={24} fill="#6A4428" stroke={INK} strokeWidth={4} />
    <Spot x={960} base={540} w={300} o={0.3} />
    <Bottle x={960} y={470} s={1.4} c={PINK} label="PINK" />
    <Tag t={t - 6} x={960} y={200} text="THE ONLY COLOR HE HAD" c={BONE} s={46} />
  </g>
);
export const G286: S = ({ t }) => (   // he shrugs and pours pink
  <g>
    <LabRoom t={t} id="g286" />
    <Kettle x={1100} y={680} s={1.2} t={t} goo={t > 30 ? PINK : '#D8C8C8'} fire={false} />
    <Man who="diemer" x={760} floor={920} t={t} s={1.5} pose={t < 16 ? pShrug(s(t), clamp(t / 8)) : pHoldOut(s(t), 1)} face="sly" hold={t >= 16 ? <g transform="rotate(100)"><Bottle x={0} y={0} s={0.5} c={PINK} /></g> : undefined} />
    {t > 20 ? <path d={`M 990 520 Q 1040 560 1080 ${lerp(560, 620, clamp((t - 20) / 6))}`} stroke={PINK} strokeWidth={10} fill="none" /> : null}
  </g>
);
export const G287: S = ({ t }) => (   // pink gum everywhere, a pink world
  <g>
    <Bg id="g287" a="#FFB0D0" b={PINK} />
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={random(`pk${i}`) * 1920} cy={random(`pl${i}`) * 1080} r={30 + random(`pm${i}`) * 80} fill="#FFF" opacity={0.2 + 0.1 * Math.sin(t * 0.1 + i)} stroke="#FFF" strokeWidth={4} />)}
    {[600, 960, 1320].map((x, i) => <Man key={x} who={(['kid', 'kidG', 'modernW'] as const)[i]} x={x} floor={980} t={t + i * 9} s={1.4} pose={pBlow(s(t + i * 9))} face="happy" />)}
    {[600, 960, 1320].map((x, i) => <PBubble key={x} x={x + 50} y={600 - 20} r={40 + 30 * Math.abs(Math.sin(t * 0.06 + i))} c={PINK} />)}
  </g>
);
export const G288: S = ({ t }) => (   // the wrapper: DUBBLE BUBBLE
  <g>
    <Bg id="g288" a="#3A1A2A" b="#10060C" />
    <g transform={`translate(960 520) rotate(-4) scale(${popIn(t, 8)})`}>
      <path d="M -460 -160 L 460 -160 L 520 -200 L 520 200 L 460 160 L -460 160 L -520 200 L -520 -200 Z" fill="#F4F4EE" stroke={INK} strokeWidth={8} />
      <rect x={-440} y={-140} width={880} height={280} fill="#F4F4EE" />
      <text y={-10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#C83A5A">DUBBLE</text>
      <text y={120} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#3A6AC8">BUBBLE</text>
    </g>
  </g>
);
export const G289: S = ({ t }) => (   // Diemer teaches salesmen to blow bubbles in a meeting room
  <g>
    <Office28 t={t} id="g289" />
    <Man who="diemer" x={400} floor={920} t={t} s={1.45} pose={pBlow(s(t))} face="talk" />
    <PBubble x={490} y={384} r={50} c={PINK} />
    {[860, 1120, 1380, 1640].map((x, i) => <g key={x}><Man who="salesman" x={x} floor={920} t={t + i * 11} s={1.35} dir={-1} pose={pBlow(s(t + i * 11))} face="talk" /><PBubble x={x - 66 - Math.max(4, 44 * Math.sin(clamp((t - i * 10) / 50) * Math.PI))} y={404} r={Math.max(4, 44 * Math.sin(clamp((t - i * 10) / 50) * Math.PI))} pop={i === 2 && t > 40 ? t - 40 : -1} c={PINK} /></g>)}
  </g>
);
export const G290: S = ({ t }) => (   // a salesman blows a bubble for a shop owner, who gapes
  <g>
    <Shop t={t} id="g290" sign="CANDY SHOP" />
    <rect x={1000} y={760} width={800} height={40} fill="#6A4428" stroke={INK} strokeWidth={4} />
    <Man who="salesman" x={700} floor={1020} t={t} s={1.5} pose={pBlow(s(t))} face="talk" />
    <PBubble x={770} y={540} r={20 + clamp(t / 40) * 120} c={PINK} />
    <Man who="owner" x={1360} floor={760} t={t} s={1.3} dir={-1} pose={pStand(s(t))} face={t > 20 ? 'shock' : 'neutral'} />
  </g>
);
export const G291: S = ({ t }) => (   // a candy store window with SOLD OUT
  <g>
    <Back id="g291" t={t} top="#7AA0C8" mid="#F0E8D8" hz={820} lx={300} ly={180} lc="#FFF" sun />
    <Storefront x={960} base={840} w={1200} sign="CANDY" awn={PINK} />
    <Cobbles y={840} c="#9A9288" />
    <Stamp t={t - 6} x={960} y={600} text="SOLD OUT" c={RED} s={110} rot={-8} />
  </g>
);
export const G292: S = ({ t }) => (   // money counter racing to millions
  <g>
    <Bg id="g292" a="#1A3A2A" b="#061008" />
    {Array.from({ length: 16 }, (_, i) => <PBubble key={i} x={random(`mb${i}`) * 1920} y={1100 - ((t * (3 + i % 4) + i * 90) % 1300)} r={20 + (i % 4) * 14} c={PINK} />)}
    <Count t={t} to={1500000} dur={40} x={960} y={540} s={180} c={GOLD} pre="$" sub="IN THE FIRST YEAR" />
  </g>
);
export const G293: S = ({ t }) => (   // old Diemer on a porch smiling, kids around him blowing bubbles
  <g>
    <Back id="g293" t={t} top="#7AA0C8" mid="#F0E8D8" hz={760} lx={1500} ly={180} lc="#FFF" sun />
    <rect x={-400} y={760} width={2800} height={500} fill="#7A9A5A" />
    <rect x={200} y={300} width={900} height={480} fill="#E8E0D0" stroke="#8A7A6A" strokeWidth={5} /><rect x={160} y={260} width={980} height={50} fill="#6A4A3A" />{[260, 600, 1000].map((x) => <rect key={x} x={x} y={310} width={20} height={460} fill="#C8C0B0" />)}
    <Man who="diemer" hair="short" beard="none" glasses x={640} floor={880} t={t} s={1.4} pose={(() => { const p = pSit(s(t), 1, 130); p.lean = -0.05; return p; })()} face="happy" />
    <rect x={500} y={750} width={280} height={20} fill="#6A4428" />
    {[1100, 1300, 1500].map((x, i) => <g key={x}><Man who={i % 2 ? 'kidG' : 'kid'} x={x} floor={940} t={t + i * 9} s={1.0} dir={-1} pose={pBlow(s(t + i * 9))} face="happy" /><PBubble x={x - 40} y={760} r={20 + 20 * Math.abs(Math.sin(t * 0.07 + i))} c={PINK} /></g>)}
  </g>
);
export const G294: S = ({ t }) => (   // he blows a bubble with the kids
  <g>
    <Back id="g294" t={t} top="#7AA0C8" mid="#F0E8D8" hz={760} lx={1500} ly={180} lc="#FFF" sun />
    <rect x={-400} y={760} width={2800} height={500} fill="#7A9A5A" />
    <Man who="diemer" glasses x={960} floor={1120} t={t} s={2.0} pose={pBlow(s(t))} face="talk" />
    <PBubble x={1030} y={420} r={30 + clamp(t / 40) * 130} c={PINK} />
    {[500, 1440].map((x, i) => <g key={x}><Man who={i ? 'kidG' : 'kid'} x={x} floor={1040} t={t} s={1.3} dir={i ? -1 : 1} pose={pBlow(s(t + i * 7))} face="talk" /><PBubble x={x + (i ? -40 : 40)} y={680} r={20 + clamp(t / 40) * 60} c={PINK} /></g>)}
  </g>
);
export const G295: S = ({ t }) => <Chapter t={t} n="PART 6" title="THE JUNGLE" c="#5AD870" bg="#0A1A10" sub="WHERE CHICLE COMES FROM" />;
export const G296: S = ({ t }) => (   // a ship loading tons of chicle blocks
  <g>
    <Back id="g296" t={t} top="#5A9AC8" mid="#F0E8D0" hz={600} lx={1500} ly={180} lc="#FFF8E0" sun />
    <rect x={-400} y={600} width={2800} height={700} fill="#2A6A8A" /><Ripple t={t} y={640} c="#9AD0F0" o={0.4} />
    <g transform="translate(1300 720)"><path d="M -500 0 L 500 0 L 420 140 L -420 140 Z" fill="#3A3A44" stroke={INK} strokeWidth={6} /><rect x={-200} y={-160} width={260} height={160} fill="#E8E0D0" stroke={INK} strokeWidth={5} /><rect x={120} y={-260} width={50} height={260} fill="#C83A3A" /></g>
    <rect x={-400} y={760} width={1300} height={500} fill="#6A5A4A" />
    {Array.from({ length: 12 }, (_, i) => <Block key={i} x={200 + (i % 4) * 140} y={720 - Math.floor(i / 4) * 70} s={0.8} c={CHICLE} />)}
    <line x1={900} y1={200} x2={900} y2={lerp(400, 620, Math.abs(Math.sin(t * 0.04)))} stroke="#2A2A2A" strokeWidth={5} />
    <Block x={900} y={lerp(430, 650, Math.abs(Math.sin(t * 0.04)))} s={0.9} c={CHICLE} />
  </g>
);
export const G297: S = ({ t }) => (   // a jungle path disappearing into green darkness
  <g>
    <Bg id="g297" a="#2A5A3A" b="#04100A" />
    {Array.from({ length: 10 }, (_, i) => { const d = 1 - i / 10; return <g key={i} opacity={0.3 + d * 0.7}><Tree x={960 - 300 - i * 60 + Math.sin(i) * 40} base={1080 - i * 50} kind="jungle" s={d * 1.4} c={`rgb(${20 + d * 20}, ${60 + d * 30}, ${30 + d * 10})`} /><Tree x={960 + 300 + i * 60} base={1080 - i * 50} kind="jungle" s={d * 1.4} c={`rgb(${20 + d * 20}, ${60 + d * 30}, ${30 + d * 10})`} /></g>; })}
    <path d="M 760 1100 Q 900 800 940 600 L 980 600 Q 1020 800 1160 1100 Z" fill="#5A4A30" opacity={0.7} />
    <circle cx={960} cy={560} r={80} fill="#04100A" />
  </g>
);
export const G298: S = ({ t }) => {   // a chiclero walks into the jungle with a machete, straw hat, rope
  const w = walkX(s(t), 300, 150, 0, 99);
  return (
    <g>
      <JungleCamp t={t} id="g298" hz={560} />
      <Man who="chiclero" x={w.x} floor={940} t={t} s={1.45} pose={w.pose} face="neutral" />
      <Label t={t - 6} x={1500} y={200} text="CHICLEROS" s={50} />
    </g>
  );
};
export const G299: S = ({ t }) => (   // map: Mexico, Guatemala, Belize highlighted
  <g>
    <Bg id="g299" a="#14203A" b="#060A14" />
    <path d="M 200 200 Q 500 160 760 260 Q 900 340 980 480 Q 1100 560 1240 540 Q 1300 600 1200 680 Q 1100 760 1000 740 Q 820 700 700 600 Q 560 480 420 420 Q 260 340 200 200 Z" fill="#4A5A48" stroke="#9AAA90" strokeWidth={5} />
    <path d="M 1100 560 Q 1240 540 1300 600 Q 1340 700 1260 800 Q 1160 840 1080 780 Q 1040 700 1100 560 Z" fill="#5AD870" opacity={0.5 + 0.2 * Math.sin(t * 0.2)} stroke="#5AD870" strokeWidth={5} />
    {[['MEXICO', 700, 420], ['BELIZE', 1340, 560], ['GUATEMALA', 1000, 820]].map(([l, x, y], i) => <T key={i} x={x as number} y={y as number} s={44} c={BONE} k={popIn(t - i * 8, 6)}>{l as string}</T>)}
  </g>
);
export const G299b: S = ({ t }) => (   // a hammock in a jungle hut, a calendar whose months tear off
  <g>
    <Bg id="g299b" a="#3A3A22" b="#10100A" />
    <rect x={-400} y={-200} width={2800} height={1000} fill="#4A3A22" />{Array.from({ length: 20 }, (_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={800} stroke="#2A2012" strokeWidth={6} />)}
    <rect x={-400} y={800} width={2800} height={500} fill="#2A2012" />
    <path d={`M 300 400 Q 700 ${700 + 10 * Math.sin(t * 0.1)} 1100 400`} stroke="#C8B080" strokeWidth={30} fill="none" />
    <rect x={1400} y={260} width={20} height={600} fill="#5A3A20" />
    <g transform="translate(1410 400)"><rect x={-110} y={-90} width={220} height={200} fill="#F4EEDC" stroke={INK} strokeWidth={4} /><rect x={-110} y={-90} width={220} height={50} fill={RED} /><text y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#2A2A2A">{['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB'][Math.min(7, Math.floor(t / 7))]}</text></g>
    {Array.from({ length: Math.min(7, Math.floor(t / 7)) }, (_, i) => { const k = (t - (i + 1) * 7) / 20; return <rect key={i} x={1300 + k * 600} y={310 - k * 200 + k * k * 300} width={220} height={200} fill="#F4EEDC" stroke={INK} strokeWidth={3} transform={`rotate(${k * 90} ${1410 + k * 600} ${410})`} opacity={clamp(1 - k)} />; })}
    <Tag t={t - 6} x={600} y={200} text="MONTHS AWAY FROM HOME" c={BONE} s={44} />
  </g>
);
export const G300: S = ({ t }) => (   // rain pours on the jungle camp, palm-leaf huts
  <g>
    <JungleCamp t={t} id="g300" rain hz={640} />
    <Hut x={600} base={900} s={1.2} /><Hut x={1300} base={880} s={1.0} />
    <Flame x={960} y={920} t={t} s={0.6} />
  </g>
);
export const G301: S = ({ t }) => {   // a chiclero climbs a sapodilla with a rope, machete in teeth
  const y = lerp(1000, 640, clamp(t / 80));
  return (
    <g>
      <JungleCamp t={t} id="g301" hz={560} />
      <Tree x={1000} base={1100} kind="sapodilla" s={3.5} />
      <Man who="chiclero" x={920} floor={y} t={t} s={1.3} pose={pClimb(s(t))} face="neutral" look={[1, -0.8]} />
      <ellipse cx={1000} cy={y - 120} rx={110} ry={20} fill="none" stroke="#C8A070" strokeWidth={8} />
    </g>
  );
};
export const G302: S = ({ t }) => (   // close: machete cuts zigzags down the trunk
  <g>
    <Fill c="#4A3424" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 170} -50 Q ${i * 170 + 40} 500 ${i * 170 - 10} 1200`} stroke="#3A2618" strokeWidth={16} fill="none" />)}
    <path d={`M 760 120 L 1160 260 L 760 400 L 1160 540 L 760 680`} stroke="#F4F0E0" strokeWidth={18} fill="none" strokeDasharray={1800} strokeDashoffset={1800 * (1 - clamp(t / 40))} />
    {(() => { const k = clamp(t / 40) * 4; const seg = Math.min(3, Math.floor(k)), f = k - seg; const pts = [[760, 120], [1160, 260], [760, 400], [1160, 540], [760, 680]]; const x = lerp(pts[seg][0], pts[seg + 1][0], f), y = lerp(pts[seg][1], pts[seg + 1][1], f); return <g transform={`translate(${x} ${y}) rotate(-30)`}><path d="M 0 0 L 300 -40 Q 340 -20 300 20 Z" fill="#C8C8D4" stroke={INK} strokeWidth={5} /><rect x={-140} y={-16} width={140} height={32} rx={10} fill="#5A3A20" stroke={INK} strokeWidth={4} /></g>; })()}
  </g>
);
export const G303: S = ({ t }) => (   // sap runs down into a canvas bag at the bottom
  <g>
    <Fill c="#4A3424" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 170} -50 Q ${i * 170 + 40} 500 ${i * 170 - 10} 1200`} stroke="#3A2618" strokeWidth={16} fill="none" />)}
    <path d="M 860 -20 L 1060 80 L 860 180 L 1060 280 L 860 380 L 960 520" stroke={CHICLE} strokeWidth={16} fill="none" />
    <path d={`M 960 520 L 960 ${lerp(520, 680, clamp(t / 20))}`} stroke={CHICLE} strokeWidth={12} />
    <path d="M 800 680 Q 780 900 960 920 Q 1140 900 1120 680 Z" fill="#C8B890" stroke="#6A5A3A" strokeWidth={6} />
    <ellipse cx={960} cy={680} rx={160} ry={26} fill="#E8E0C8" stroke="#6A5A3A" strokeWidth={5} />
  </g>
);
export const G304: S = ({ t }) => (   // a big pot over a fire, men stirring sap, steam
  <g>
    <JungleCamp t={t} id="g304" hz={520} />
    <Kettle x={960} y={760} s={1.7} t={t} goo={CHICLE} />
    {[600, 1320].map((x, i) => <Man key={x} who="chiclero" x={x} floor={960} t={t + i * 13} s={1.35} dir={i ? -1 : 1} pose={pStir(s(t + i * 13))} face="neutral" />)}
  </g>
);
export const G305: S = ({ t }) => (   // blocks of chicle stamped and stacked
  <g>
    <JungleCamp t={t} id="g305" hz={480} />
    {Array.from({ length: 15 }, (_, i) => { const row = Math.floor(i / 5); return <Block key={i} x={600 + (i % 5) * 170 + row * 30} y={880 - row * 90} s={1.0} c={CHICLE} stamp={i % 2 ? 'CHICLE' : undefined} />; })}
    <g transform={`translate(1420 ${lerp(600, 720, Math.abs(Math.sin(t * 0.2)))})`}><rect x={-50} y={-120} width={100} height={60} fill="#5A3A20" /><rect x={-70} y={-60} width={140} height={50} fill="#3A3A3A" /></g>
  </g>
);
export const G306: S = ({ t }) => (   // DANGER card
  <g>
    <Bg id="g306" a="#5A1A1A" b="#1A0606" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 200 + ((t * 4) % 200)} y={860} width={100} height={80} fill={GOLD} transform={`skewX(-30)`} />)}
    <T x={960} y={560} s={240} c={GOLD} k={popIn(t, 8)}>DANGER</T>
  </g>
);
export const G307: S = ({ t }) => {   // a rope snaps, a man slips (catches a branch)
  const fall = t > 10 ? Math.min(140, (t - 10) * (t - 10) * 0.8) : 0;
  return (
    <g>
      <JungleCamp t={t} id="g307" hz={480} />
      <Tree x={1000} base={1200} kind="sapodilla" s={3.6} />
      <rect x={1000} y={440} width={340} height={30} rx={14} fill="#5A3A20" transform="rotate(-12 1000 440)" />
      <Man who="chiclero" x={1180} floor={720 + fall} t={t} s={1.25} pose={(() => { const p = pStand(s(t)); p.ar = [2.9, 0.1]; p.al = [2.7, 0.2]; return p; })()} face={fall > 0 ? 'shock' : 'neutral'} />
      {t > 8 && t < 16 ? <T x={1500} y={300} s={70} c={RED}>SNAP!</T> : null}
      <path d={`M 960 520 q 30 ${60 + fall * 0.5} 20 ${180 + fall}`} stroke="#C8A070" strokeWidth={6} fill="none" />
    </g>
  );
};
export const G308: S = ({ t }) => (   // a snake on a branch near his hand
  <g>
    <JungleCamp t={t} id="g308" hz={480} />
    <rect x={200} y={560} width={1500} height={50} rx={25} fill="#5A3A20" stroke={INK} strokeWidth={4} />
    <path d={`M 1700 580 Q 1500 ${520 + 20 * Math.sin(t * 0.2)} 1360 580 Q 1240 640 ${1140 - clamp(t / 30) * 100} 560`} stroke="#5A8A2A" strokeWidth={34} fill="none" strokeLinecap="round" />
    <g transform={`translate(${1140 - clamp(t / 30) * 100} 556)`}><ellipse rx={44} ry={30} fill="#5A8A2A" stroke={INK} strokeWidth={4} /><circle cx={-14} cy={-10} r={7} fill={GOLD} /><path d={`M -44 4 l -30 ${Math.sin(t) * 6} m 0 0 l -10 -8 m 10 8 l -10 8`} stroke={RED} strokeWidth={4} /></g>
    <path d="M 560 560 Q 600 520 680 540 L 720 600 L 560 620 Z" fill={INK} stroke="#FFC870" strokeWidth={4} />
    <Tag t={t - 10} x={700} y={300} text="SNAKES" c={RED} s={50} />
  </g>
);
export const G309: S = ({ t }) => (   // a man shivering in a hammock
  <g>
    <Bg id="g309" a="#2A3A2A" b="#0A100A" />
    <rect x={-400} y={-200} width={2800} height={1000} fill="#3A3A22" />{Array.from({ length: 20 }, (_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={800} stroke="#2A2012" strokeWidth={6} />)}
    <g transform={`translate(${Math.sin(t * 1.8) * 4} 0)`}><path d="M 400 400 Q 960 760 1520 400" stroke="#C8B080" strokeWidth={30} fill="none" />
      <Man who="chiclero" hat="none" x={960} floor={700} t={t} s={1.1} pose={(() => { const p = pStand(s(t)); p.ar = [0.8, 2.2]; p.al = [0.8, 2.2]; return p; })()} face="worried" /></g>
    {[0, 1].map((i) => <ellipse key={i} cx={1020 + i * 30} cy={320 + ((t * 2 + i * 15) % 40)} rx={6} ry={10} fill="#9AD0FF" />)}
    <Tag t={t - 6} x={1500} y={200} text="FEVER" c={RED} s={50} />
  </g>
);
export const G310: S = ({ t }) => (   // a sandfly lands near an ear, red warning ring
  <g>
    <Bg id="g310" a="#3A2A20" b="#100A06" />
    <circle cx={760} cy={520} r={360} fill={INK} stroke="#FFC870" strokeWidth={6} />
    <path d="M 1100 420 Q 1200 520 1100 640 Q 1060 520 1100 420 Z" fill={INK} stroke="#FFC870" strokeWidth={6} />
    <g transform={`translate(${lerp(1600, 1180, easeOut(clamp(t / 30)))} ${lerp(200, 500, easeOut(clamp(t / 30))) + Math.sin(t * 0.8) * 10})`}><ellipse rx={20} ry={10} fill="#8A6A3A" /><ellipse cx={-6} cy={-12} rx={18} ry={8} fill="#E8F0F8" opacity={0.7} transform={`rotate(${Math.sin(t * 3) * 30})`} /><circle cx={18} r={6} fill="#5A3A20" /></g>
    {t > 30 ? <circle cx={1180} cy={500} r={60 + ((t - 30) % 20) * 4} fill="none" stroke={RED} strokeWidth={8} opacity={1 - ((t - 30) % 20) / 20} /> : null}
    <Tag t={t - 30} x={1460} y={760} text="SANDFLY" c={RED} s={46} />
  </g>
);
export const G311: S = ({ t }) => (   // CHICLERO'S ULCER label
  <g>
    <Bg id="g311" a="#3A1A1A" b="#100606" />
    <Stamp t={t} x={960} y={500} text="CHICLERO'S ULCER" c={RED} s={110} rot={-4} />
    <T x={960} y={700} s={44} c={BONE} k={popIn(t - 10, 6)}>A SKIN DISEASE THAT CAN EAT THE EAR</T>
  </g>
);
export const G312: S = ({ t }) => {   // a gum stick, then the camera pans to the chiclero far away
  const k = ease(clamp((t - 16) / 40));
  return (
    <g>
      <g transform={`translate(${-k * 1500} 0)`}>
        <Bg id="g312" a="#E8E0D0" b="#B8B0A0" />
        <Stick x={960} y={520} s={3.2} c={MINT} label="GUM" />
        <rect x={1700} y={-200} width={1800} height={1600} fill="#2A5A3A" />
        <g transform="translate(1500 0)"><Tree x={1000} base={1100} kind="sapodilla" s={3.2} /><Man who="chiclero" x={920} floor={700} t={t} s={1.2} pose={pClimb(s(t))} face="neutral" /></g>
      </g>
    </g>
  );
};
export const G313: S = ({ t }) => (   // the chiclero waves from the tree, machete in his teeth
  <g>
    <JungleCamp t={t} id="g313" hz={480} />
    <Tree x={1000} base={1200} kind="sapodilla" s={3.6} />
    <Man who="chiclero" x={920} floor={760} t={t} s={1.5} pose={(() => { const p = pClimb(0); p.ar = [2.6 + 0.3 * Math.sin(t * 0.5), 0.6]; return p; })()} face="happy" hold={undefined} />
    <path d="M 900 440 L 1060 430" stroke="#C8C8D4" strokeWidth={8} />
  </g>
);
export const G314: S = ({ t }) => <Chapter t={t} n="PART 7" title="THE WARS" c="#A8B870" bg="#14160E" sub="GUM GOES TO WAR" />;
export const G315: S = ({ t }) => (   // WWI trench, soldiers with helmets
  <g>
    <Trench t={t} id="g315" />
    {[500, 860, 1220].map((x, i) => <Man key={x} who="gi" hat="helmet" x={x} floor={940} t={t + i * 9} s={1.4} pose={(() => { const p = pStand(s(t + i * 9), `w${i}`); p.lean = 0.1; return p; })()} face="worried" />)}
    <Flash t={t} x={1600} y={420} every={30} />
    <Label t={t - 6} x={480} y={200} text="WORLD WAR I" s={50} />
  </g>
);
export const G316: S = ({ t }) => (   // WWII: a convoy, soldiers in helmets
  <g>
    <Back id="g316" t={t} top="#6A7A6A" mid="#C8C0A8" hz={640} lx={1500} ly={200} lc="#F0E8D0" far={<Hills base={640} c="#6A7A5A" seed="g316" amp={80} />} />
    <rect x={-400} y={640} width={2800} height={700} fill="#7A6A4A" />
    {[0, 1, 2].map((i) => <Truck key={i} x={(t * 5 + i * 700) % 2600 - 400} base={880} s={1.0} t={t} />)}
    <Label t={t - 6} x={480} y={200} text="WORLD WAR II" s={50} />
  </g>
);
export const G317: S = ({ t }) => (   // a ration box opens: cans, crackers, GUM
  <g>
    <Bg id="g317" a="#4A4A30" b="#14140A" />
    <g transform="translate(960 640)"><rect x={-420} y={-60} width={840} height={240} fill="#8A7A4A" stroke={INK} strokeWidth={6} /><g transform={`rotate(${-80 * clamp(t / 14)} -420 -60)`}><rect x={-420} y={-140} width={840} height={80} fill="#9A8A5A" stroke={INK} strokeWidth={6} /><text x={0} y={-86} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#2A2A1A">U.S. ARMY RATION</text></g>
      {t > 10 ? <g><rect x={-360} y={-40} width={180} height={140} rx={10} fill="#5A6A4A" stroke={INK} strokeWidth={4} /><rect x={-150} y={-20} width={200} height={110} fill="#E8D8A8" stroke={INK} strokeWidth={4} /><g transform={`translate(220 ${-30 - 60 * popIn(t - 20, 6)})`}><Pack x={0} y={0} s={1.0} c={MINT} label="GUM" /></g></g> : null}</g>
    {t > 24 ? <Check t={t - 24} x={1400} y={300} s={1.2} /> : null}
  </g>
);
export const G318: S = ({ t }) => (   // a soldier chews calmly while shells flash in the distance
  <g>
    <Trench t={t} id="g318" />
    <Flash t={t} x={500} y={420} every={26} /><Flash t={t} x={1500} y={380} every={34} off={12} />
    <Man who="gi" hat="helmet" x={960} floor={1190} t={t} s={2.0} pose={pStand(s(t))} face="chew" look={[0.4, -0.3]} />
    <Tag t={t - 6} x={1500} y={700} text="CALMS THE NERVES" c={GOLD} s={40} />
  </g>
);
export const G319: S = ({ t }) => (   // a night-watch soldier chews, eyes open
  <g>
    <Trench t={t} id="g319" night />
    <Man who="gi" hat="helmet" x={900} floor={1150} t={t} s={1.9} pose={(() => { const p = pStand(s(t)); p.ar = [1.4, 1.2]; return p; })()} face="chew" look={[Math.sin(t * 0.05), -0.2]} rim="#9AB0FF" />
    <Tag t={t - 6} x={1440} y={300} text="STAYS AWAKE" c="#9AB0FF" s={44} />
  </g>
);
export const G320: S = ({ t }) => (   // a canteen with a few drops
  <g>
    <Bg id="g320" a="#6A5A3A" b="#201A10" />
    <g transform={`translate(960 520) rotate(${130 + 8 * Math.sin(t * 0.1)})`}><ellipse rx={180} ry={220} fill="#5A6A4A" stroke={INK} strokeWidth={8} /><rect x={-40} y={-280} width={80} height={80} fill="#3A3A30" stroke={INK} strokeWidth={6} /></g>
    {[0, 1, 2].map((i) => { const k = ((t + i * 15) % 45) / 45; return <ellipse key={i} cx={1180} cy={300 + k * 500} rx={10} ry={16} fill="#9AD0FF" opacity={1 - k} />; })}
    <Tag t={t - 6} x={960} y={160} text="NO WATER? CHEW." c={BONE} s={44} />
  </g>
);
export const G321: S = ({ t }) => (   // a soldier in a foxhole chews instead of brushing, toothbrush crossed out
  <g>
    <Trench t={t} id="g321" />
    <ellipse cx={760} cy={960} rx={380} ry={120} fill="#2A1C12" />
    <Man who="gi" hat="helmet" x={760} floor={1080} t={t} s={1.6} pose={pStand(s(t))} face="chew" />
    <g transform="translate(1400 420) rotate(-30)"><rect x={-200} y={-16} width={340} height={32} rx={14} fill="#5AB0FF" stroke={INK} strokeWidth={4} /><rect x={140} y={-30} width={90} height={60} rx={10} fill="#F4F4EE" stroke={INK} strokeWidth={4} /></g>
    <Cross t={t - 10} x={1400} y={420} s={1.6} />
  </g>
);
export const G322: S = ({ t }) => (   // Wrigley factory trucks marked U.S. ARMY
  <g>
    <Back id="g322" t={t} top="#6A7A90" mid="#E0D8C8" hz={760} lx={300} ly={200} lc="#FFF" />
    <rect x={300} y={320} width={1320} height={440} fill="#6A4A3A" stroke={INK} strokeWidth={6} /><rect x={560} y={260} width={800} height={80} fill="#F4E8C4" stroke={INK} strokeWidth={5} /><text x={960} y={316} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#8A2A2A">WRIGLEY</text>
    <rect x={-400} y={760} width={2800} height={500} fill="#7A7268" />
    {[0, 1].map((i) => <Truck key={i} x={lerp(700 + i * 600, 1400 + i * 600, clamp(t / 80))} base={940} s={1.1} t={t} />)}
    <Tag t={t - 6} x={960} y={440} text="ALL GUM TO THE ARMY" c={GOLD} s={46} />
  </g>
);
export const G323: S = ({ t }) => (   // a magazine ad: an empty wrapper: REMEMBER THIS WRAPPER
  <g>
    <Bg id="g323" a="#2A2A3A" b="#0A0A12" />
    <Paper x={960} y={520} w={760} h={720} rot={-2} title="" lines={0}>
      <rect x={-340} y={-320} width={680} height={640} fill="#F4EEDC" />
      <text x={0} y={-220} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#8A2A2A">REMEMBER</text>
      <text x={0} y={-150} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#8A2A2A">THIS WRAPPER</text>
      <g transform="translate(0 60)"><Wrapper x={0} y={0} s={1.6} label="" c="#E8E0D0" /></g>
    </Paper>
  </g>
);
export const G323b: S = ({ t }) => (   // an empty gum wrapper on a kitchen table, a mother looks at it
  <g>
    <Bg id="g323b" a="#5A4A3A" b="#1A140E" />
    <Window x={1500} y={140} w={260} h={320} c="#C8D8E0" />
    <rect x={-400} y={720} width={2800} height={600} fill="#6A4428" />
    <Wrapper x={1060} y={700} s={1.0} label="" c="#E8E0D0" />
    <Man who="modernW" wear="dress" hat="none" hair="bun" x={700} floor={1060} t={t} s={1.7} pose={(() => { const p = pStand(s(t)); p.head = 0.25; p.lean = 0.08; p.ar = [0.6, 1.8]; return p; })()} face="sad" look={[1, 0.8]} />
  </g>
);
export const G324: S = ({ t }) => (   // a village street in Europe 1944, kids run behind a truck
  <g>
    <Back id="g324" t={t} top="#7A8AA0" mid="#E0D8C8" hz={720} lx={1500} ly={200} lc="#FFF" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={i * 340 - 40} y={420 - (i % 2) * 40} width={300} height={300 + (i % 2) * 40} fill={['#C8B898', '#B8A888', '#D8C8A8'][i % 3]} stroke="#7A6A5A" strokeWidth={4} /><path d={`M ${i * 340 - 60} ${420 - (i % 2) * 40} L ${i * 340 + 110} ${300 - (i % 2) * 40} L ${i * 340 + 280} ${420 - (i % 2) * 40} Z`} fill="#8A4A3A" />{[0, 1].map((q) => <rect key={q} x={i * 340 + 20 + q * 140} y={500} width={80} height={90} fill="#3A4A5A" />)}</g>)}
    <Cobbles y={720} c="#8A8278" />
    <Truck x={lerp(600, 1400, clamp(t / 80))} base={920} s={1.1} t={t} />
    {[0, 1, 2].map((i) => { const w = walkX(s(t) + i * 0.2, 100 + i * 150, 300, 0, 99); return <Man key={i} who={i % 2 ? 'kidG' : 'kid'} hat={i === 0 ? 'cap' : undefined} x={Math.min(w.x, lerp(600, 1400, clamp(t / 80)) - 300 - i * 120)} floor={960 + i * 10} t={t} s={1.0} pose={run(s(t) * 1.4 + i * 0.3)} face="happy" />; })}
    <Label t={t - 6} x={480} y={200} text="EUROPE, 1944" s={46} />
  </g>
);
