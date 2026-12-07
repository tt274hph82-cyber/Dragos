import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import {
  T, Head, GOLD, RED, BONE, Fill, Back, Hills, Label, Count, Speech, popIn, clamp, lerp, easeOut, INK,
  Flame, Rock, Bush, Coin, Man, pStand, pTalk, pPoint, pRaise, pShrug, pOffer, pHoldOut, pSit, pSitChew, pBend, pKneel, pCross, pScratch, pScrape, pRead, pCheer, pSalute, pWave, pFacepalm, pCower, pStir, pChop, walkX, ease,
  PINK, TAR, SKY, SAP, CHICLE, WAX, MINT, Bg, Glow, Spot, Motes, Stamp, Tag, Arrow, Year, Ripple, Reeds, Tree, Snow, Kettle, Stick, Pack, Bottle, Crate, Counter2, Shelf, Window, Planks, Desk, Storefront, StreetLamp, Cobbles, Factory, Horse, Cannon, Ship, Leg, Coffin, Chapter, Check, Cross, Lantern, Shadow, Wrapper, Frame,
} from './kit';
import { run } from './rig';

// Shots G80-G135: the Maya and Aztecs (chicle, the chewing rules), New England spruce resin, John Curtis's spruce
// gum business in Maine, paraffin gum, and the entrance of Santa Anna (the Alamo, the Pastry War, the lost leg).
type S = React.FC<ShotProps>;
const s = (t: number) => t / 30;

const Jungle: React.FC<{ t: number; id: string; hz?: number; mist?: boolean }> = ({ t, id, hz = 640, mist = true }) => (
  <g>
    <Back id={id} t={t} top="#5A8A7A" mid="#D8E8C8" hz={hz} lx={1300} ly={160} lc="#FFF8D8" sun far={<Hills base={hz} c="#3A6A4A" seed={id} amp={140} />} />
    <rect x={-400} y={hz} width={2800} height={800} fill="#2A4A2A" />
    {Array.from({ length: 9 }, (_, i) => <Tree key={i} x={-100 + i * 260 + random(`${id}j${i}`) * 80} base={hz + 40} kind="jungle" s={0.9 + random(`${id}k${i}`) * 0.4} c={i % 2 ? '#2A5A34' : '#24502E'} />)}
    {mist ? <rect x={-400} y={hz - 140} width={2800} height={200} fill="#E8F4E8" opacity={0.25} filter="url(#gsB48)" /> : null}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${i * 380 - 60} ${hz + 400} q 60 -120 140 -160 q -30 80 -20 160 Z`} fill="#1A3A20" />)}
  </g>
);
const Pyramid: React.FC<{ x: number; base: number; s?: number; c?: string }> = ({ x, base, s: sc = 1, c = '#8A8268' }) => (
  <g transform={`translate(${x} ${base}) scale(${sc})`}>
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-300 + i * 44} y={-(i + 1) * 60} width={600 - i * 88} height={62} fill={c} stroke="#4A4636" strokeWidth={4} />)}
    <rect x={-40} y={-360} width={80} height={360} fill="#6A6450" stroke="#4A4636" strokeWidth={3} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-36} y1={-30 * i} x2={36} y2={-30 * i} stroke="#4A4636" strokeWidth={3} />)}
    <rect x={-70} y={-450} width={140} height={90} fill={c} stroke="#4A4636" strokeWidth={4} /><rect x={-24} y={-420} width={48} height={60} fill="#1A1410" />
  </g>
);
const Market: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Back id={id} t={t} top="#4A9AD8" mid="#F4E8C8" hz={560} lx={1500} ly={160} lc="#FFF8E0" sun far={<g><Pyramid x={1500} base={560} s={0.6} /><Pyramid x={300} base={560} s={0.4} /></g>} />
    <rect x={-400} y={560} width={2800} height={800} fill="#C8A878" />
    {[200, 760, 1340].map((x, i) => <g key={x}><rect x={x - 10} y={420} width={16} height={260} fill="#5A3A20" /><rect x={x + 330} y={420} width={16} height={260} fill="#5A3A20" /><path d={`M ${x - 40} 430 L ${x + 380} 430 L ${x + 340} 380 L ${x} 380 Z`} fill={['#C83A3A', '#3A8AC8', '#E8A83A'][i]} /><rect x={x} y={600} width={340} height={80} fill="#7A5232" stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, q) => <circle key={q} cx={x + 30 + q * 55} cy={590} r={20} fill={['#E8A83A', '#5AA83A', '#C83A3A'][(q + i) % 3]} />)}</g>)}
  </g>
);

export const G80: S = ({ t }) => {   // "Meanwhile": a globe spins from Greece to Mexico
  const rot = lerp(0, 1, ease(clamp(t / 40)));
  return (
    <g>
      <Bg id="g80" a="#0E1A30" b="#04060E" />
      <Glow x={960} y={520} r={460} c="#5AB0FF" o={0.25} />
      <defs><clipPath id="gl80"><circle cx={960} cy={520} r={340} /></clipPath></defs>
      <circle cx={960} cy={520} r={340} fill="#1E4A8A" />
      <g clipPath="url(#gl80)">
        <g transform={`translate(${lerp(-200, 700, rot)} 0)`}>
          <path d="M 1100 300 Q 1200 260 1260 330 Q 1240 400 1180 420 Q 1120 380 1100 300 Z M 1000 420 Q 1080 400 1100 470 Q 1040 520 1000 420 Z" fill="#6A9A5A" stroke="#2A4A2A" strokeWidth={4} />
          <path d="M 300 320 Q 420 280 480 380 Q 430 460 380 520 Q 330 600 300 560 Q 260 470 220 420 Q 220 360 300 320 Z" fill="#6A9A5A" stroke="#2A4A2A" strokeWidth={4} />
        </g>
        {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={960} cy={520} rx={340} ry={40 + i * 50} fill="none" stroke="#9AD0FF" strokeWidth={2} opacity={0.25} />)}
      </g>
      <circle cx={960} cy={520} r={340} fill="none" stroke="#9AD0FF" strokeWidth={6} />
      <path d="M 770 300 Q 760 220 820 200" stroke="#FFF" strokeWidth={16} opacity={0.3} fill="none" strokeLinecap="round" />
      <T x={960} y={960 - 80} s={60} c={BONE} k={popIn(t - 6, 6)}>{rot < 0.5 ? 'GREECE' : 'MEXICO'}</T>
    </g>
  );
};
export const G81: S = ({ t }) => (   // "jungles": a dense rainforest with a Maya pyramid peeking out of the mist
  <g>
    <Jungle t={t} id="g81" hz={700} />
    <Pyramid x={1100} base={720} s={1.1} />
    <rect x={-400} y={540} width={2800} height={200} fill="#E8F4E8" opacity={0.35} filter="url(#gsB48)" />
    {Array.from({ length: 5 }, (_, i) => { const x = (200 + i * 380 + t * 2) % 2200 - 100; return <path key={i} d={`M ${x} ${200 + (i % 3) * 50} q 15 -12 30 0 q 15 -12 30 0`} stroke="#1A2A1A" strokeWidth={4} fill="none" />; })}
    <Label t={t - 6} x={960} y={160} text="MEXICO & CENTRAL AMERICA" s={46} />
  </g>
);
export const G82: S = ({ t }) => (   // "Maya": a Maya man cuts zigzags into a sapodilla tree
  <g>
    <Jungle t={t} id="g82" hz={560} mist={false} />
    <Tree x={1200} base={960} kind="sapodilla" s={3} cuts={Math.min(6, Math.floor(t / 8))} />
    <Man who="maya" x={880} floor={960} t={t} s={1.5} pose={pChop(s(t), 6)} face="neutral" look={[1, -0.4]} />
    <Label t={t - 6} x={480} y={200} text="THE MAYA" s={50} />
  </g>
);
export const G83: S = ({ t }) => (   // "Out comes...": white sap runs down the zigzag into a pot
  <g>
    <Fill c="#4A3424" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 170} -50 Q ${i * 170 + 40} 500 ${i * 170 - 10} 1200`} stroke="#3A2618" strokeWidth={16} fill="none" />)}
    <path d="M 760 120 L 1160 260 L 760 400 L 1160 540 L 760 680" stroke="#2A1A10" strokeWidth={36} fill="none" />
    <path d={`M 760 120 L 1160 260 L 760 400 L 1160 540 L 760 680 L 960 800`} stroke={CHICLE} strokeWidth={20} fill="none" strokeLinecap="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - easeOut(clamp(t / 50)))} />
    <path d="M 820 800 Q 820 980 960 990 Q 1100 980 1100 800 Z" fill="#9A5A32" stroke={INK} strokeWidth={6} /><ellipse cx={960} cy={800} rx={140} ry={22} fill={CHICLE} stroke={INK} strokeWidth={5} />
    <Tag t={t - 10} x={1500} y={300} text="SAPODILLA SAP" c={BONE} s={46} />
  </g>
);
export const G84: S = ({ t }) => (   // "They boil it": sap in a pot over a fire, steam
  <g>
    <Jungle t={t} id="g84" hz={520} mist={false} />
    <rect x={-400} y={700} width={2800} height={600} fill="#3A2A1A" />
    <Kettle x={960} y={720} s={1.5} t={t} goo={CHICLE} />
    <Man who="mayaW" x={600} floor={900} t={t} s={1.4} pose={pStir(s(t))} face="neutral" look={[1, 0.4]} />
  </g>
);
export const G85: S = ({ t }) => (   // "chew": a Maya woman chews and smiles; CHICLE tag
  <g>
    <Jungle t={t} id="g85" hz={600} mist={false} />
    <Man who="mayaW" x={860} floor={1200} t={t} s={2.2} pose={pStand(s(t))} face={t % 50 < 36 ? 'chew' : 'happy'} look={[0.6, -0.2]} />
    <Stamp t={t - 12} x={1440} y={380} text="CHICLE" c={GOLD} s={90} rot={-6} />
  </g>
);
export const G86: S = ({ t }) => (   // "The Aztecs": a city on a lake, temples, canoes
  <g>
    <Back id="g86" t={t} top="#3A8AD0" mid="#F4E8C8" hz={540} lx={300} ly={170} lc="#FFF8E0" sun far={<Hills base={540} c="#7A8A9A" seed="g86" amp={180} />} />
    <rect x={-400} y={540} width={2800} height={800} fill="#3A7AA0" />
    <Ripple t={t} y={600} c="#9AD0F0" o={0.4} />
    <g transform="translate(0 -20)">
      <rect x={300} y={520} width={1320} height={60} fill="#C8B898" />
      <Pyramid x={960} base={540} s={0.7} c="#C8B088" />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={320 + i * 92} y={470 - (i % 3) * 12} width={70} height={60 + (i % 3) * 12} fill="#E8D8B8" stroke="#8A7A5A" strokeWidth={2} />)}
    </g>
    {[0, 1, 2].map((i) => { const x = (300 + i * 600 + t * (2 + i)) % 2200 - 100; return <g key={i} transform={`translate(${x} ${720 + i * 80})`}><path d="M -90 0 Q 0 30 90 0 L 70 16 Q 0 36 -70 16 Z" fill="#5A3A20" /><Man who="aztec" x={0} floor={6} t={t + i * 20} s={0.5} pose={pScrape(s(t + i * 20), 3)} face="neutral" /></g>; })}
    <Label t={t - 6} x={960} y={160} text="THE AZTECS" s={52} />
  </g>
);
export const G87: S = ({ t }) => (   // "with rules": a carved stone with RULES glyphs
  <g>
    <Bg id="g87" a="#4A4030" b="#1A140E" />
    <g transform={`translate(960 440) scale(${0.7 + 0.08 * easeOut(clamp(t / 20))})`}>
      <rect x={-380} y={-380} width={760} height={720} rx={30} fill="#8A8268" stroke="#4A4636" strokeWidth={10} />
      {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-240 + (i % 3) * 240} ${-200 + Math.floor(i / 3) * 200})`} opacity={clamp((t - 6 - i * 3) / 6)}><rect x={-80} y={-70} width={160} height={140} rx={30} fill="#7A725A" stroke="#4A4636" strokeWidth={5} /><circle cx={-24} cy={-14} r={18} fill="none" stroke="#3A3626" strokeWidth={6} /><path d="M 10 -30 q 30 20 0 50 M -40 30 L 40 30" stroke="#3A3626" strokeWidth={6} fill="none" /></g>)}
    </g>
    <Head t={t - 20} text="RULES" c={GOLD} y={820} s={90} />
  </g>
);
export const G88: S = ({ t }) => (   // "kids": kids running through the market chewing, a check mark
  <g>
    <Market t={t} id="g88" />
    {[0, 1, 2].map((i) => { const x = -100 + ((t * 9 + i * 260) % 2200); return <Man key={i} who="kid" x={x} floor={900 + i * 12} t={t} s={1.0} pose={run(s(t) * 1.4 + i * 0.3)} face="chew" hat="none" hair={(['short', 'braids', 'bun'] as const)[i]} wear="tunic" />; })}
    <Check t={t - 10} x={1600} y={280} s={1.3} />
  </g>
);
export const G89: S = ({ t }) => (   // "young women": two chew and laugh at a stall
  <g>
    <Market t={t} id="g89" />
    <Man who="mayaW" x={760} floor={900} t={t} s={1.4} pose={pTalk(s(t))} face={t % 30 < 15 ? 'chew' : 'grin'} />
    <Man who="mayaW" x={1120} floor={900} t={t + 11} s={1.4} hair="braids" dir={-1} pose={(() => { const p = pStand(s(t)); p.lean = -0.08 + 0.06 * Math.sin(t * 0.6); p.head = -0.1; return p; })()} face="happy" />
    <Check t={t - 16} x={1560} y={300} s={1.2} />
  </g>
);
export const G90: S = ({ t }) => (   // "Married women: at home, in private": a woman chews in a doorway, a curtain closes
  <g>
    <Bg id="g90" a="#C8A070" b="#6A4A2A" />
    <rect x={400} y={120} width={1120} height={800} fill="#D8B888" stroke="#8A6A40" strokeWidth={8} />
    <rect x={720} y={300} width={480} height={620} fill="#2A1A10" />
    <Man who="mayaW" x={960} floor={900} t={t} s={1.4} pose={pStand(s(t))} face="chew" look={[0.6, 0]} rim="#FFC870" />
    <path d={`M 720 300 L ${lerp(720, 950, ease(clamp((t - 30) / 20)))} 300 L ${lerp(720, 950, ease(clamp((t - 30) / 20)))} 920 L 720 920 Z`} fill="#C83A3A" stroke="#7A1A1A" strokeWidth={4} />
    <path d={`M 1200 300 L ${lerp(1200, 970, ease(clamp((t - 30) / 20)))} 300 L ${lerp(1200, 970, ease(clamp((t - 30) / 20)))} 920 L 1200 920 Z`} fill="#C83A3A" stroke="#7A1A1A" strokeWidth={4} />
    <Tag t={t - 4} x={960} y={230} text="AT HOME ONLY" c={BONE} s={44} />
  </g>
);
export const G91: S = ({ t }) => (   // "grown man": chewing loudly in the market, mouth wide
  <g>
    <Market t={t} id="g91" />
    <Man who="aztec" x={960} floor={1120} t={t} s={2.1} pose={pTalk(s(t))} face="chew" />
    {t % 12 < 6 ? <T x={1360} y={360} s={70} c={GOLD}>SMACK</T> : <T x={560} y={420} s={60} c={GOLD}>CHOMP</T>}
  </g>
);
export const G92: S = ({ t }) => (   // "People thought he was rude": the crowd turns and glares; RUDE stamp
  <g>
    <Market t={t} id="g92" />
    <Man who="aztec" x={960} floor={880} t={t} s={1.3} pose={pStand(s(t))} face={t > 20 ? 'worried' : 'chew'} />
    {[360, 600, 1320, 1560].map((x, i) => <Man key={x} who={i % 2 ? 'mayaW' : 'maya'} x={x} floor={900} t={t} s={1.2} dir={x < 960 ? 1 : -1} pose={(() => { const p = pCross(s(t)); p.head = 0.05; return p; })()} face="angry" />)}
    <Stamp t={t - 18} x={960} y={280} text="RUDE!" c={RED} s={110} />
  </g>
);
export const G93: S = ({ t }) => {   // "Picture it": from above, the chewer walks a path through staring people
  const y = lerp(1000, 300, clamp(t / 90));
  return (
    <g>
      <Fill c="#C8A878" />
      {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={random(`tp${i}`) * 1920} cy={random(`tq${i}`) * 1080} rx={60} ry={14} fill="#000" opacity={0.06} />)}
      {Array.from({ length: 26 }, (_, i) => { const x = i % 2 ? 660 - (Math.floor(i / 2) % 3) * 110 : 1260 + (Math.floor(i / 2) % 3) * 110; const yy = 120 + Math.floor(i / 6) * 200; const a = Math.atan2(y - yy, 960 - x); return <g key={i} transform={`translate(${x} ${yy})`}><circle r={44} fill="#1A1410" stroke="#FFC870" strokeWidth={3} /><circle cx={Math.cos(a) * 22} cy={Math.sin(a) * 22} r={12} fill="#FFF" /></g>; })}
      <g transform={`translate(960 ${y})`}><circle r={52} fill="#1A1410" stroke={PINK} strokeWidth={6} /><path d="M -30 -10 Q 0 30 30 -10" stroke={PINK} strokeWidth={6} fill="none" /></g>
    </g>
  );
};
export const G94: S = ({ t }) => (   // "whole town": close on rows of glaring faces
  <g>
    <Bg id="g94" a="#C8A878" b="#6A5434" />
    {Array.from({ length: 2 }, (_, r) => Array.from({ length: 5 }, (_, i) => <Man key={`${r}${i}`} who={(i + r) % 2 ? 'mayaW' : 'aztec'} x={260 + i * 350 + r * 175} floor={1100 + r * 300} t={t + i * 7} s={1.6 - r * 0.0} pose={pCross(s(t))} face="angry" look={[(960 - (260 + i * 350)) / 900, 0.2]} />))}
  </g>
);
export const G95: S = ({ t }) => (   // "burped at a funeral": a funeral procession turns to stare; BURP bubble
  <g>
    <Back id="g95" t={t} top="#6A7A8A" mid="#C8C0B0" hz={620} lx={1500} ly={200} lc="#E8E4D8" far={<Pyramid x={1500} base={620} s={0.5} c="#8A8670" />} />
    <rect x={-400} y={620} width={2800} height={700} fill="#8A7A60" />
    <rect x={540} y={760} width={420} height={70} fill="#3A2A1A" stroke={INK} strokeWidth={4} />
    {[300, 520, 760, 980, 1200, 1600].map((x, i) => <Man key={x} who={i % 2 ? 'mayaW' : 'maya'} x={x} floor={900} t={t} s={1.15} hat={i === 2 ? 'feathers' : 'band'} dir={t > 26 ? -1 : 1} pose={i === 2 || i === 3 ? (() => { const p = pStand(s(t)); p.ar = [1.8, 1]; p.al = [1.8, 1]; return p; })() : pStand(s(t), `f${i}`)} face={t > 26 ? 'angry' : 'sad'} />)}
    <Man who="aztec" x={1440} floor={900} t={t} s={1.15} dir={-1} pose={pStand(s(t))} face={t > 20 ? 'shock' : 'neutral'} />
    {t > 16 ? <Speech t={t - 16} x={1440} y={420} text="*BURP*" s={56} /> : null}
  </g>
);
export const G96: S = ({ t }) => (   // "Up north": snowy New England woods, tall spruce
  <g>
    <Back id="g96" t={t} top="#8AA0B8" mid="#E8EEF4" hz={640} lx={1500} ly={220} lc="#FFF" far={<Hills base={640} c="#9AAAB8" seed="g96" amp={100} />} />
    <rect x={-400} y={640} width={2800} height={700} fill="#F4F6F8" />
    {Array.from({ length: 10 }, (_, i) => <Tree key={i} x={i * 210 + random(`sp${i}`) * 60} base={700 + (i % 3) * 60} kind="spruce" s={1.1 + (i % 3) * 0.3} c="#2A4A3A" />)}
    <Snow t={t} />
    <Label t={t - 6} x={960} y={160} text="NEW ENGLAND" s={50} />
  </g>
);
export const G97: S = ({ t }) => (   // "native peoples": a woman scrapes amber resin off a spruce
  <g>
    <Back id="g97" t={t} top="#8AA0B8" mid="#E8EEF4" hz={600} lx={300} ly={220} lc="#FFF" />
    <rect x={-400} y={600} width={2800} height={700} fill="#F4F6F8" />
    <Tree x={1200} base={980} kind="spruce" s={2.8} c="#2A4A3A" />
    <Man who="native" x={880} floor={960} t={t} s={1.5} pose={pScrape(s(t), 5)} face="neutral" look={[1, -0.3]} />
    <circle cx={1150} cy={690} r={14} fill={SAP} stroke="#8A5A10" strokeWidth={3} /><circle cx={1170} cy={620} r={10} fill={SAP} stroke="#8A5A10" strokeWidth={3} />
    <Snow t={t} n={40} />
  </g>
);
export const G98: S = ({ t }) => (   // "resin": macro, an amber bead on bark
  <g>
    <Fill c="#3A2A1E" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i * 200 - 40} -50 Q ${i * 200 + 50} 560 ${i * 200} 1200`} stroke="#2A1C12" strokeWidth={30} fill="none" />)}
    <Glow x={960} y={540} r={300} c={SAP} o={0.35} />
    <ellipse cx={960} cy={540 + t * 0.6} rx={150} ry={190} fill={SAP} stroke="#8A5A10" strokeWidth={8} opacity={0.95} />
    <ellipse cx={900} cy={460 + t * 0.6} rx={36} ry={60} fill="#FFF4C0" opacity={0.7} />
    <Tag t={t - 8} x={960} y={160} text="SPRUCE RESIN" c={GOLD} s={50} />
  </g>
);
export const G99: S = ({ t }) => (   // "Europeans showed up": a tall ship offshore, a rowboat landing
  <g>
    <Back id="g99" t={t} top="#7A90A8" mid="#E0E6EC" hz={560} lx={1500} ly={220} lc="#FFF" />
    <rect x={-400} y={560} width={2800} height={300} fill="#4A6A88" />
    <Ripple t={t} y={600} c="#B8D0E8" o={0.4} />
    <Ship x={1300} base={620} s={1.1} t={t} />
    <path d="M -400 820 Q 400 740 1100 800 Q 1600 830 2400 780 L 2400 1300 L -400 1300 Z" fill="#F4F6F8" />
    {[0, 1, 2].map((i) => <Tree key={i} x={100 + i * 200} base={820} kind="spruce" s={1.2} c="#2A4A3A" />)}
    <g transform={`translate(${lerp(1100, 880, ease(clamp(t / 60)))} 790)`}><path d="M -110 0 Q 0 40 110 0 L 90 24 Q 0 50 -90 24 Z" fill="#5A3A20" stroke={INK} strokeWidth={3} />{[-50, 30].map((x) => <Man key={x} who="settler" x={x} floor={6} t={t} s={0.55} pose={pStand(s(t))} face="neutral" />)}</g>
  </g>
);
export const G100: S = ({ t }) => (   // "picked up the habit": a settler tries the resin, grimaces, keeps chewing
  <g>
    <Back id="g100" t={t} top="#8AA0B8" mid="#E8EEF4" hz={620} lx={1500} ly={220} lc="#FFF" />
    <rect x={-400} y={620} width={2800} height={700} fill="#F4F6F8" />
    <Tree x={420} base={980} kind="spruce" s={2.4} c="#2A4A3A" />
    <Man who="settler" x={960} floor={1080} t={t} s={1.9} pose={pStand(s(t))} face={t < 20 ? 'neutral' : t < 40 ? 'disgust' : 'chew'} />
    <Man who="native" x={1460} floor={980} t={t} s={1.4} dir={-1} pose={pStand(s(t))} face={t > 40 ? 'grin' : 'neutral'} />
  </g>
);
export const G101: S = ({ t }) => (   // chapter: AMERICA 1848 on a plank
  <g>
    <Bg id="g101" a="#3A2A1E" b="#100A06" />
    <g transform={`translate(960 520) rotate(${-3 + 3 * easeOut(clamp(t / 12))}) scale(${popIn(t, 8)})`}>
      <rect x={-640} y={-180} width={1280} height={360} rx={14} fill="#8A5A34" stroke={INK} strokeWidth={10} />
      {[-90, 0, 90].map((y) => <line key={y} x1={-620} y1={y} x2={620} y2={y} stroke="#6A4224" strokeWidth={4} />)}
      {[-600, 600].map((x) => <circle key={x} cx={x} cy={-140} r={14} fill="#3A3A40" />)}
      <text y={-20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#F4E0B0" letterSpacing={8}>PART 3</text>
      <text y={110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#FFF4D8" stroke="#3A2210" strokeWidth={10} paintOrder="stroke">AMERICA, 1848</text>
    </g>
  </g>
);
export const G102: S = ({ t }) => {   // "young John Curtis": Bangor, Maine; he walks out of a house
  const w = walkX(s(t), 560, 110, 0.6, 4);
  return (
    <g>
      <Back id="g102" t={t} top="#8AA0B8" mid="#E8EEF4" hz={600} lx={1600} ly={200} lc="#FFF" far={<Hills base={600} c="#8A9AA8" seed="g102" amp={80} />} />
      <rect x={-400} y={600} width={2800} height={300} fill="#5A7A98" />
      <path d="M -400 760 L 2400 760 L 2400 1300 L -400 1300 Z" fill="#E8ECEF" />
      <g><rect x={1300} y={440} width={420} height={200} fill="#6A4A30" stroke={INK} strokeWidth={5} /><path d="M 1280 440 L 1510 330 L 1740 440 Z" fill="#4A3A2A" /><rect x={1660} y={290} width={30} height={100} fill="#4A3A2A" />{[0, 1].map((i) => <circle key={i} cx={1675 + i * 20} cy={260 - ((t + i * 20) % 40) * 2} r={14 + ((t + i * 20) % 40) * 0.5} fill="#C8C8C8" opacity={0.5} />)}<circle cx={1400} cy={560} r={50} fill="#8A6A48" stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(380 760)"><rect x={-180} y={-300} width={360} height={300} fill="#E8E0D0" stroke={INK} strokeWidth={5} /><path d="M -210 -300 L 0 -420 L 210 -300 Z" fill="#5A3A2A" stroke={INK} strokeWidth={5} /><rect x={-40} y={-150} width={80} height={150} fill="#3A2A1A" /><Window x={-140} y={-240} w={70} h={80} /><Window x={70} y={-240} w={70} h={80} /></g>
      <Man who="curtis" x={w.x} floor={850} t={t} s={1.35} pose={w.pose} face="neutral" />
      <Label t={t - 6} x={960} y={160} text="BANGOR, MAINE" s={50} />
      <Snow t={t} n={30} />
    </g>
  );
};
export const G103: S = ({ t }) => (   // "has an idea": he stops and snaps his fingers, a spark
  <g>
    <Back id="g103" t={t} top="#8AA0B8" mid="#E8EEF4" hz={680} lx={1600} ly={200} lc="#FFF" />
    <rect x={-400} y={680} width={2800} height={700} fill="#E8ECEF" />
    <Man who="curtis" x={960} floor={1180} t={t} s={2.0} pose={t < 14 ? pScratch(s(t)) : pPoint(s(t), clamp((t - 14) / 6), 1)} face={t < 14 ? 'neutral' : 'grin'} />
    {t > 14 ? <g transform={`translate(1240 380) scale(${popIn(t - 14, 6)})`}>{Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.785) * 90} y2={Math.sin(i * 0.785) * 90} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />)}</g> : null}
    <Snow t={t} n={30} />
  </g>
);
export const G104: S = ({ t }) => (   // "He and his father": scraping sap off spruce trunks in the snow
  <g>
    <Back id="g104" t={t} top="#8AA0B8" mid="#E8EEF4" hz={600} lx={300} ly={200} lc="#FFF" />
    <rect x={-400} y={600} width={2800} height={700} fill="#F4F6F8" />
    <Tree x={700} base={960} kind="spruce" s={2.4} c="#2A4A3A" /><Tree x={1500} base={960} kind="spruce" s={2.6} c="#24443A" />
    <Man who="curtis" x={480} floor={980} t={t} s={1.2} pose={pScrape(s(t), 5)} face="neutral" look={[1, -0.4]} />
    <Man who="curtisDad" x={1260} floor={980} t={t + 9} s={1.25} pose={pScrape(s(t + 9), 4.5)} face="neutral" look={[1, -0.4]} />
    <rect x={900} y={900} width={120} height={60} rx={8} fill="#7A5232" stroke={INK} strokeWidth={4} /><ellipse cx={960} cy={904} rx={56} ry={10} fill={SAP} />
    <Snow t={t} n={40} />
  </g>
);
export const G105: S = ({ t }) => (   // "boil it": a big kettle on an iron stove, amber goo bubbling
  <g>
    <Bg id="g105" a="#3A2A20" b="#100A06" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#4A3020" />
    <rect x={-400} y={800} width={2800} height={500} fill="#2A1C12" />
    <rect x={640} y={640} width={640} height={200} fill="#2A2A30" stroke="#0A0A0E" strokeWidth={6} /><rect x={720} y={700} width={160} height={90} fill="#FF7A2A" opacity={0.6 + 0.3 * Math.sin(t * 0.5)} /><rect x={1180} y={160} width={60} height={480} fill="#2A2A30" />
    <Kettle x={900} y={640} s={1.5} t={t} goo={SAP} fire={false} />
    <Glow x={800} y={740} r={200} c="#FF7A2A" o={0.4} />
  </g>
);
export const G106: S = ({ t }) => {   // "cut it": a knife slices the cooled slab into sticks
  const n = Math.min(8, Math.floor(t / 7));
  return (
    <g>
      <Bg id="g106" a="#5A4030" b="#1A100A" />
      <rect x={360} y={480} width={1200} height={400} fill="#7A5232" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={460 + i * 112 + (i < n ? i * 4 : 0)} y={560} width={104} height={240} fill={SAP} stroke="#8A5A10" strokeWidth={3} />)}
      <g transform={`translate(${460 + n * 116 + 100} ${560 + 120 * Math.abs(Math.sin(t * 0.45))}) rotate(-10)`}><path d="M -10 -260 L 30 -260 L 30 60 L -10 30 Z" fill="#C8C8D4" stroke={INK} strokeWidth={4} /><rect x={-14} y={-400} width={48} height={150} rx={10} fill="#3A2A1A" /></g>
    </g>
  );
};
export const G107: S = ({ t }) => {   // "wrap": hands wrap a stick in paper
  const k = ease(clamp(t / 40));
  return (
    <g>
      <Bg id="g107" a="#5A4030" b="#1A100A" />
      <rect x={-400} y={620} width={2800} height={500} fill="#7A5232" />
      <rect x={760} y={480} width={400} height={110} rx={10} fill={SAP} stroke="#8A5A10" strokeWidth={4} />
      <path d={`M ${720} ${470 - 0} L ${720 + 480 * k} 470 L ${720 + 480 * k} 600 L 720 600 Z`} fill="#F4EEDC" stroke="#8A8070" strokeWidth={4} />
      {k > 0.9 ? <text x={960} y={550} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill="#3A2A1A">SPRUCE GUM</text> : null}
      {[[640, 1], [1280, -1]].map(([x, d], i) => <g key={i} transform={`translate(${x + (i ? 0 : 480 * k * 0.4)} 540) scale(${d} 1)`}><path d="M -300 60 Q -120 20 -20 -10 L 40 0 Q 60 30 20 50 L -300 140 Z" fill={INK} stroke="#FFC870" strokeWidth={4} /><path d="M 20 -10 q 40 -10 50 20 M 30 20 q 40 0 40 30" stroke="#FFC870" strokeWidth={4} fill="none" /></g>)}
    </g>
  );
};
export const G108: S = ({ t }) => (   // "sell": Curtis sells from a pushcart, a customer pays
  <g>
    <Back id="g108" t={t} top="#8AA0B8" mid="#E8E4D8" hz={760} lx={300} ly={200} lc="#FFF" />
    <Storefront x={400} base={760} w={700} sign="DRY GOODS" lit={false} />
    <Storefront x={1500} base={760} w={700} sign="BARBER" awn="#3A6AA8" lit={false} />
    <Cobbles y={760} c="#6A6260" />
    <g transform="translate(980 900)"><rect x={-160} y={-140} width={320} height={110} fill="#8A5A34" stroke={INK} strokeWidth={5} /><circle cx={-110} cy={-20} r={44} fill="none" stroke={INK} strokeWidth={10} /><circle cx={110} cy={-20} r={44} fill="none" stroke={INK} strokeWidth={10} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-140 + i * 48} y={-168} width={40} height={30} fill={SAP} stroke="#8A5A10" strokeWidth={2} />)}</g>
    <Man who="curtis" x={760} floor={900} t={t} s={1.35} pose={pOffer(s(t), clamp(t / 10))} face="happy" />
    <Man who="settler" hat="bowler" x={1280} floor={900} t={t} s={1.35} dir={-1} pose={pHoldOut(s(t), clamp((t - 14) / 10))} face="happy" hold={t > 14 ? <Coin x={0} y={0} s={0.4} /> : undefined} />
  </g>
);
export const G109: S = ({ t }) => (   // the label: STATE OF MAINE PURE SPRUCE GUM
  <g>
    <Bg id="g109" a="#2A3A2A" b="#0A100A" />
    <g transform={`translate(960 520) rotate(-2) scale(${popIn(t, 8)})`}>
      <rect x={-560} y={-260} width={1120} height={520} rx={20} fill="#F0E4C4" stroke="#3A2A1A" strokeWidth={10} />
      <rect x={-520} y={-220} width={1040} height={440} rx={10} fill="none" stroke="#8A3A2A" strokeWidth={5} />
      <text y={-110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={64} fill="#8A3A2A" letterSpacing={4}>STATE OF MAINE</text>
      <text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={88} fill="#2A4A2A">PURE SPRUCE GUM</text>
      <Tree x={-420} base={190} kind="spruce" s={0.5} c="#2A4A2A" /><Tree x={420} base={190} kind="spruce" s={0.5} c="#2A4A2A" />
      <text y={150} textAnchor="middle" fontFamily={FONT.title} fontWeight={700} fontSize={40} fill="#3A2A1A">CURTIS &amp; SON · BANGOR</text>
    </g>
  </g>
);
export const G110: S = ({ t }) => (   // "It's the first...": a general store counter with a jar; FIRST tag
  <g>
    <Bg id="g110" a="#5A3A24" b="#1A100A" />
    <Planks x={-400} y={-200} w={2800} h={900} c="#5A3A24" />
    <Shelf x={960} y={300} w={1500} items={<g>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={260 + i * 140} y={210} width={90} height={90} rx={10} fill={['#8A5A34', '#C8A060', '#5A7A4A'][i % 3]} stroke={INK} strokeWidth={3} />)}</g>} />
    <Counter2 y={760} />
    <g transform="translate(960 620)"><rect x={-110} y={-160} width={220} height={240} rx={20} fill="#CFE6EE" opacity={0.5} stroke="#E8F4F8" strokeWidth={5} />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-90 + (i % 4) * 44} y={20 - Math.floor(i / 4) * 40} width={36} height={24} fill={SAP} stroke="#8A5A10" strokeWidth={2} />)}<rect x={-110} y={-200} width={220} height={40} rx={8} fill="#6A4A2A" /><rect x={-90} y={-110} width={180} height={50} fill="#F0E4C4" /><text y={-76} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={26} fill="#2A4A2A">SPRUCE GUM</text></g>
    <Stamp t={t - 14} x={1400} y={420} text="FIRST!" c={GOLD} s={90} />
  </g>
);
export const G111: S = ({ t }) => (   // "people bought it": a queue of customers at the counter
  <g>
    <Bg id="g111" a="#5A3A24" b="#1A100A" />
    <Planks x={-400} y={-200} w={2800} h={900} c="#5A3A24" />
    <Counter2 x={300} y={800} w={500} />
    <Man who="curtis" x={260} floor={800} t={t} s={1.3} pose={pOffer(s(t), 1)} face="happy" />
    {[640, 880, 1120, 1360, 1600, 1840].map((x, i) => { const step = Math.max(0, Math.min(1, (t - i * 6) / 20)); return <Man key={x} who={i % 2 ? 'settler' : 'farmer'} hat={(['bowler', 'cap', 'top', 'brim', 'cap', 'bowler'] as const)[i]} x={x - step * 60} floor={900} t={t + i * 5} s={1.25} dir={-1} pose={step > 0 && step < 1 ? walkX(s(t), 0, 60, 0, 99).pose : pStand(s(t), `q${i}`)} face={i === 0 ? 'happy' : 'neutral'} />; })}
  </g>
);
export const G112: S = ({ t }) => (   // "Within a few years": a big brick factory, CURTIS & SON
  <g>
    <Back id="g112" t={t} top="#7A8AA0" mid="#E0D8C8" hz={820} lx={300} ly={200} lc="#FFF" />
    <Factory x={960} base={860} s={1.4} sign="CURTIS & SON" t={t} />
    <rect x={-400} y={860} width={2800} height={500} fill="#8A8278" />
    <Label t={t - 6} x={1580} y={180} text="PORTLAND, MAINE" s={44} />
  </g>
);
export const G113: S = ({ t }) => (   // "around two hundred workers": rows of workers wrapping gum
  <g>
    <Bg id="g113" a="#4A3A30" b="#1A120E" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={80 + i * 320} y={80} width={180} height={300} fill="#E8D8A8" opacity={0.25} />)}
    {[0, 1].map((r) => <g key={r}><rect x={-200} y={640 + r * 260} width={2400} height={30} fill="#6A4A30" stroke={INK} strokeWidth={4} />{Array.from({ length: 7 }, (_, i) => <Man key={i} who={(i + r) % 2 ? 'stoneW' : 'farmer'} wear={(i + r) % 2 ? 'apron' : 'apron'} hat={(i + r) % 2 ? 'scarf' : 'cap'} x={140 + i * 270 + r * 135} floor={640 + r * 260 + 60} t={t + i * 9} s={0.85 + r * 0.25} pose={pStir(s(t + i * 9))} face="neutral" />)}</g>)}
    <g transform="translate(960 230)"><rect x={-260} y={-90} width={520} height={160} rx={20} fill="#0E0A08" opacity={0.85} /><Count t={t - 6} to={200} dur={30} x={0} y={40} s={130} c={GOLD} pre="~" /></g>
  </g>
);
export const G114: S = ({ t }) => (   // "Problem": a man bites a spruce stick and grimaces
  <g>
    <Bg id="g114" a="#3A4A3A" b="#0E140E" />
    <Man who="settler" hat="bowler" x={1180} floor={1230} t={t} s={2.2} pose={(() => { const p = pStand(s(t)); p.ar = [1.4, 2.4]; return p; })()} face={t < 20 ? 'chew' : 'disgust'} hold={<Stick x={0} y={0} s={0.5} c={SAP} />} />
    <T x={600} y={420} s={100} c={RED} k={popIn(t - 20, 6)}>PROBLEM.</T>
  </g>
);
export const G115: S = ({ t }) => (   // "Bitter": tongue out in disgust, pine needles floating
  <g>
    <Bg id="g115" a="#2A4A2A" b="#0A140A" />
    <g transform={`translate(960 560) scale(2.4)`}><circle r={150} fill="#1A1A1A" stroke="#8AE08A" strokeWidth={4} /><circle cx={-50} cy={-30} r={30} fill="#FFF" /><circle cx={50} cy={-30} r={30} fill="#FFF" /><path d="M -60 -30 L -40 -40 M 40 -40 L 60 -30" stroke="#000" strokeWidth={6} /><path d="M -60 50 Q 0 30 60 50" stroke="#FFF" strokeWidth={8} fill="none" /><path d={`M -24 54 Q -26 ${110 + 10 * Math.sin(t * 0.4)} 0 ${116 + 10 * Math.sin(t * 0.4)} Q 26 ${110 + 10 * Math.sin(t * 0.4)} 24 54 Z`} fill="#E86A8A" stroke="#000" strokeWidth={3} /></g>
    {Array.from({ length: 16 }, (_, i) => { const a = i * 0.9 + t * 0.02, r = 420 + (i % 3) * 40; return <line key={i} x1={960 + Math.cos(a) * r} y1={560 + Math.sin(a) * r * 0.7} x2={960 + Math.cos(a) * r + 30} y2={560 + Math.sin(a) * r * 0.7 + 30} stroke="#4A8A4A" strokeWidth={6} strokeLinecap="round" />; })}
    <T x={960} y={180} s={90} c="#8AE08A" k={popIn(t - 4, 6)}>BITTER!</T>
  </g>
);
export const G116: S = ({ t }) => (   // "Like chewing a Christmas tree": chewing on a decorated branch
  <g>
    <Bg id="g116" a="#1A2A3A" b="#060A10" />
    <Man who="settler" hat="bowler" x={760} floor={1120} t={t} s={2.0} pose={(() => { const p = pStand(s(t)); p.ar = [1.6, 2.2]; return p; })()} face="chew" />
    <g transform={`translate(1080 ${440 + 8 * Math.sin(t * 0.6)}) rotate(-20)`}><path d="M -100 0 L 500 0" stroke="#4A3020" strokeWidth={18} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-60 + i * 48} 0 l 30 ${i % 2 ? 50 : -50}`} stroke="#2A6A3A" strokeWidth={14} />)}{[60, 220, 380].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? 50 : -48} r={22} fill={['#C83A3A', GOLD, '#3A8AC8'][i]} stroke={INK} strokeWidth={3} />)}<path d="M 0 0 Q 100 40 200 0 Q 300 40 400 0" stroke={GOLD} strokeWidth={5} fill="none" /></g>
  </g>
);
export const G117: S = ({ t }) => (   // "So": white paraffin wax drops into a pot with sugar
  <g>
    <Bg id="g117" a="#3A2A20" b="#100A06" />
    <Kettle x={960} y={760} s={1.6} t={t} goo={WAX} />
    <g transform={`translate(960 ${lerp(100, 600, Math.min(1, (t / 22) ** 2))})`}><rect x={-180} y={-60} width={360} height={120} rx={12} fill={WAX} stroke="#A8A8A0" strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#6A6A60">PARAFFIN</text></g>
    {t > 22 && t < 40 ? Array.from({ length: 8 }, (_, i) => <circle key={i} cx={960 + Math.cos(i) * (t - 22) * 12} cy={620 - Math.abs(Math.sin(i)) * (t - 22) * 10} r={10} fill={WAX} />) : null}
  </g>
);
export const G118: S = ({ t }) => (   // "sugar and flavors": bottles poured in: PEPPERMINT, VANILLA
  <g>
    <Bg id="g118" a="#3A2A20" b="#100A06" />
    <Kettle x={960} y={840} s={1.4} t={t} goo={WAX} />
    {[[640, MINT, 'PEPPERMINT', 25], [1280, '#E8D0A0', 'VANILLA', -25]].map(([x, c, l, r], i) => <g key={i} transform={`translate(${x} ${380}) rotate(${(r as number) * easeOut(clamp((t - i * 10) / 14)) * 4})`}><Bottle x={0} y={0} s={1.3} c={c as string} label={l as string} /></g>)}
    {t > 16 ? <path d="M 760 470 Q 860 520 900 700" stroke={MINT} strokeWidth={10} fill="none" /> : null}
    {t > 26 ? <path d="M 1160 470 Q 1060 520 1020 700" stroke="#E8D0A0" strokeWidth={10} fill="none" /> : null}
  </g>
);
export const G119: S = ({ t }) => (   // "Better": a kid chews wax gum, thumbs up
  <g>
    <Back id="g119" t={t} top="#8AA0B8" mid="#E8E4D8" hz={760} lx={300} ly={200} lc="#FFF" />
    <Storefront x={960} base={760} w={1100} sign="CANDY" awn="#C83A5A" />
    <Cobbles y={760} c="#6A6260" />
    <Man who="kid" x={960} floor={1110} t={t} s={1.6} pose={pRaise(s(t), clamp(t / 10))} face="chew" />
    <Check t={t - 14} x={1440} y={300} s={1.2} />
  </g>
);
export const G120: S = ({ t }) => (   // "Wax crumbles": pieces fall out of his mouth
  <g>
    <Bg id="g120" a="#3A3A4A" b="#10101A" />
    <Man who="kid" x={960} floor={1260} t={t} s={2.0} pose={pStand(s(t))} face={t < 12 ? 'chew' : 'shock'} />
    {t > 12 ? Array.from({ length: 10 }, (_, i) => { const k = (t - 12) / 30; return <rect key={i} x={980 + (i - 5) * 20 + Math.sin(i) * 60 * k} y={480 + k * k * 600 + i * 6} width={22} height={18} fill={WAX} stroke="#8A8A80" strokeWidth={2} transform={`rotate(${i * 30 + t * 4} ${990 + (i - 5) * 20} ${490 + k * k * 600})`} />; }) : null}
    <T x={1440} y={300} s={80} c={RED} k={popIn(t - 20, 6)}>CRUMBLE.</T>
  </g>
);
export const G121: S = ({ t }) => (   // "America needed something better": a map of America with a question mark
  <g>
    <Bg id="g121" a="#14203A" b="#060A14" />
    <path d="M 340 300 Q 600 220 900 260 Q 1200 220 1520 300 Q 1600 420 1520 520 Q 1400 600 1380 720 Q 1300 680 1200 720 Q 1000 760 860 700 Q 700 720 600 640 Q 460 580 380 480 Q 300 400 340 300 Z" fill="#4A5A48" stroke="#9AAA90" strokeWidth={6} />
    <T x={960} y={600} s={260} c={GOLD} k={popIn(t - 8, 7)}>?</T>
  </g>
);
export const G122: S = ({ t }) => (   // "strangest": a dark doorway, a silhouette in a bicorne steps into the light
  <g>
    <Fill c="#06060A" />
    <path d={`M 760 140 L 1160 140 L 1160 920 L 760 920 Z`} fill="#1A1410" />
    <Spot x={960} base={920} w={600} o={0.25 * clamp(t / 20)} />
    <Man who="santa" x={960} floor={940} t={t} s={1.45} pose={t < 40 ? walkX(s(t), 0, 20, 0, 1.3).pose : pStand(s(t))} face="sly" rim={t > 20 ? '#FFC870' : '#3A2A1A'} />
  </g>
);
export const G123: S = ({ t }) => (   // "Meet": portrait of Santa Anna with name card
  <g>
    <Bg id="g123" a="#3A1A1A" b="#100606" />
    <Frame x={650} y={110} w={620} h={600} id="g123" c="#C8A060">
      <rect x={650} y={110} width={620} height={600} fill="#2A3A2A" />
      <Glow x={960} y={400} r={300} c="#FFE0A0" o={0.25} />
      <Man who="santa" x={960} floor={1000} t={t} s={1.7} pose={(() => { const p = pStand(s(t)); p.ar = [0.3, 1.8]; return p; })()} face="sly" />
    </Frame>
    <g transform={`translate(960 800) scale(${popIn(t - 10, 6)})`}><rect x={-560} y={-50} width={1120} height={100} rx={12} fill="#F0E4C4" stroke="#3A2A1A" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill="#3A2A1A">ANTONIO LÓPEZ DE SANTA ANNA</text></g>
  </g>
);
export const G124: S = ({ t }) => (   // "Mexican general": he reviews a line of soldiers on horseback
  <g>
    <Back id="g124" t={t} top="#5A8AC0" mid="#F0E0C0" hz={620} lx={1500} ly={200} lc="#FFF8E0" sun far={<Hills base={620} c="#A89870" seed="g124" amp={60} />} />
    <rect x={-400} y={620} width={2800} height={700} fill="#B8A070" />
    {[1000, 1240, 1480, 1720].map((x, i) => <Man key={x} who="soldierMx" x={x} floor={880} t={t} s={1.15} pose={pSalute(s(t), clamp((t - 10 - i * 3) / 6))} face="neutral" dir={-1} />)}
    <Horse x={lerp(300, 620, ease(clamp(t / 60)))} base={900} s={1.1} t={t} />
    <Man who="santa" x={lerp(300, 620, ease(clamp(t / 60)))} floor={660} t={t} s={1.1} pose={pSit(s(t), 1, 0)} face="sly" />
  </g>
);
export const G125: S = ({ t }) => (   // "President": the palace balcony, he waves to a crowd
  <g>
    <Back id="g125" t={t} top="#4A8AD0" mid="#F4E8D0" hz={900} lx={300} ly={200} lc="#FFF8E0" sun />
    <rect x={300} y={160} width={1320} height={760} fill="#D8C8A8" stroke="#8A7A5A" strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <Window key={i} x={360 + i * 210} y={220} w={110} h={150} c="#5A6A7A" />)}
    <rect x={600} y={540} width={720} height={30} fill="#8A7A5A" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={612 + i * 60} y={570} width={14} height={80} fill="#8A7A5A" />)}
    <rect x={560} y={640} width={800} height={20} fill="#8A7A5A" />
    <Man who="santa" x={960} floor={640} t={t} s={1.1} pose={pWave(s(t))} face="happy" />
    {Array.from({ length: 22 }, (_, i) => <g key={i} transform={`translate(${60 + i * 88} ${1000 - (i % 2) * 30 + Math.sin(t * 0.3 + i) * 6})`}><circle r={34} fill="#1A1410" stroke="#FFC870" strokeWidth={2} /><path d={`M ${-20} 30 L ${-40} ${-30 - (i % 3) * 20}`} stroke="#1A1410" strokeWidth={10} strokeLinecap="round" /></g>)}
  </g>
);
export const G126: S = ({ t }) => {   // "eleven times": counter PRESIDENT x1..x11 flipping fast
  const n = Math.min(11, 1 + Math.floor(t / 4));
  return (
    <g>
      <Bg id="g126" a="#1A3A2A" b="#061008" />
      <g transform="translate(960 520)"><rect x={-500} y={-260} width={1000} height={520} rx={30} fill="#F0E4C4" stroke="#3A2A1A" strokeWidth={10} />
        <rect x={-500} y={-260} width={1000} height={140} rx={30} fill="#2A6A3A" />
        <text y={-170} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={64} fill="#FFF">PRESIDENT</text>
        <text y={140} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={260} fill={n === 11 ? RED : '#2A2A2A'} transform={`scale(${n === 11 ? 1 + 0.1 * Math.sin(clamp((t - 40) / 8) * Math.PI) : 1})`}>×{n}</text>
      </g>
    </g>
  );
};
export const G127: S = ({ t }) => (   // "Yeah, that guy": the Alamo at dawn, smoke
  <g>
    <Back id="g127" t={t} top="#3A4A7A" mid="#F0A870" hz={760} lx={1500} ly={700} lc="#FFD8A0" sun />
    <rect x={-400} y={760} width={2800} height={600} fill="#8A7050" />
    <g transform="translate(960 800)"><path d="M -460 0 L -460 -300 L -200 -300 Q -200 -400 -100 -420 Q 0 -500 100 -420 Q 200 -400 200 -300 L 460 -300 L 460 0 Z" fill="#D8C0A0" stroke="#7A6A50" strokeWidth={6} /><path d="M -80 0 L -80 -170 Q 0 -240 80 -170 L 80 0 Z" fill="#3A2A1A" />{[-320, 320].map((x) => <g key={x}><rect x={x - 40} y={-240} width={80} height={110} fill="#3A2A1A" /><rect x={x - 50} y={-130} width={100} height={20} fill="#B8A080" /></g>)}</g>
    {Array.from({ length: 5 }, (_, i) => { const k = ((t + i * 18) % 90) / 90; return <circle key={i} cx={500 + i * 240 + k * 100} cy={700 - k * 400} r={60 + k * 120} fill="#6A6A70" opacity={(1 - k) * 0.4} filter="url(#gsB6)" />; })}
    <Label t={t - 6} x={960} y={160} text="THE ALAMO" s={52} />
  </g>
);
export const G128: S = ({ t }) => (   // "In 1836": soldiers storm the walls with ladders, cannon fire
  <g>
    <Back id="g128" t={t} top="#5A4A6A" mid="#E89060" hz={720} lx={300} ly={500} lc="#FFC890" />
    <rect x={-400} y={720} width={2800} height={600} fill="#7A6040" />
    <rect x={1000} y={300} width={1400} height={440} fill="#C8B090" stroke="#7A6A50" strokeWidth={6} />
    {[1080, 1300].map((x, i) => <line key={x} x1={x - 160} y1={740} x2={x} y2={300} stroke="#5A3A20" strokeWidth={14} />)}
    {[0, 1, 2, 3, 4].map((i) => { const w = walkX(s(t) + i * 0.3, 100 + i * 140, 200, 0, 99, run); return <Man key={i} who="soldierMx" x={Math.min(w.x, 960 - i * 110)} floor={800 + (i % 2) * 20} t={t} s={1.0} pose={w.x < 960 - i * 110 ? w.pose : pRaise(s(t), 1)} face="angry" />; })}
    <Cannon x={300} base={860} s={1.1} fire={t % 40} />
    <Year t={t} y="1836" x={460} yy={240} s={120} />
  </g>
);
export const G129: S = ({ t }) => (   // "Now remember that leg": leaning on a desk, tapping his leg
  <g>
    <Bg id="g129" a="#3A2A20" b="#100A06" />
    <Planks x={-400} y={-200} w={2800} h={1000} c="#3A2A1A" />
    <Desk x={1100} y={760} w={600} />
    <Man who="santa" x={860} floor={980} t={t} s={1.7} pose={(() => { const p = pStand(s(t)); p.lean = 0.1; p.al = [0.2 + 0.25 * Math.abs(Math.sin(t * 0.35)), 1.4]; return p; })()} face="sly" look={[-0.2, 0.9]} />
    <Arrow x1={560} y1={560} x2={780} y2={820} t={t - 10} c={GOLD} />
    <Tag t={t - 12} x={460} y={480} text="REMEMBER THIS LEG" c={GOLD} s={42} />
  </g>
);
export const G130: S = ({ t }) => (   // "In 1838": Veracruz harbor, French warships firing
  <g>
    <Back id="g130" t={t} top="#4A6A9A" mid="#E8D8C0" hz={560} lx={1500} ly={200} lc="#FFF8E0" sun />
    <rect x={-400} y={560} width={2800} height={800} fill="#2A5A8A" />
    <Ripple t={t} y={620} c="#9AC0E0" o={0.4} />
    {[700, 1300].map((x, i) => <g key={x}><Ship x={x} base={680 + i * 60} s={0.9 + i * 0.2} t={t} />{(t + i * 15) % 30 < 6 ? <circle cx={x - 220} cy={640 + i * 60} r={40 + ((t + i * 15) % 30) * 10} fill="#E8E0D0" opacity={0.6} filter="url(#gsB6)" /> : null}<path d={`M ${x - 200} 20 l 30 -10 l 0 60 Z`} fill="none" /></g>)}
    {[1300].map((x) => <g key={x}><rect x={x + 10} y={260} width={90} height={60} fill="#3A5AA8" /><rect x={x + 40} y={260} width={30} height={60} fill="#FFF" /><rect x={x + 70} y={260} width={30} height={60} fill="#C83A3A" /></g>)}
    <Year t={t} y="1838" x={400} yy={240} s={110} />
    <Label t={t - 6} x={400} y={340} text="VERACRUZ" s={44} />
  </g>
);
export const G131: S = ({ t }) => (   // "Pastry War": a wrecked French bakery, a crying baker
  <g>
    <Back id="g131" t={t} top="#8AA0B8" mid="#E8E4D8" hz={820} lx={300} ly={200} lc="#FFF" />
    <Storefront x={960} base={820} w={1200} sign="PÂTISSERIE" awn="#3A5AA8" lit={false} />
    <Cobbles y={820} c="#7A7268" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${560 + random(`gl${i}`) * 800} ${860 + random(`gm${i}`) * 140} l 30 -20 l 10 30 Z`} fill="#CFE6EE" opacity={0.7} />)}
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={400 + random(`fl${i}`) * 1100} cy={500 + random(`fm${i}`) * 400 - t * 0.5} r={20 + random(`fn${i}`) * 30} fill="#FFF" opacity={0.3} filter="url(#gsB6)" />)}
    <Man who="druggist" wear="apron" hat="none" hair="short" beard="moustache" x={1400} floor={980} t={t} s={1.5} dir={-1} pose={pFacepalm(s(t))} face="sad" />
    {[0, 1].map((i) => <ellipse key={i} cx={1370 + i * 30} cy={460 + ((t * 3 + i * 20) % 60)} rx={6} ry={10} fill="#9AD0FF" />)}
  </g>
);
export const G132: S = ({ t }) => (   // "Real war": PASTRY WAR stamp over a croissant
  <g>
    <Bg id="g132" a="#5A3A1E" b="#1A0E06" />
    <g transform={`translate(960 560) scale(${2.2 + 0.1 * Math.sin(t * 0.1)})`}><path d="M -200 40 Q -230 -40 -150 -60 Q -100 -130 0 -120 Q 100 -130 150 -60 Q 230 -40 200 40 Q 100 0 0 10 Q -100 0 -200 40 Z" fill="#D8963A" stroke="#7A4A1A" strokeWidth={6} />{[-110, -40, 40, 110].map((x) => <path key={x} d={`M ${x} -110 Q ${x + 20} -40 ${x} 10`} stroke="#9A5A1A" strokeWidth={5} fill="none" />)}</g>
    <Stamp t={t - 8} x={960} y={560} text="THE PASTRY WAR" c={RED} s={130} rot={-8} />
  </g>
);
export const G133: S = ({ t }) => {   // "cannonball": slow motion toward camera
  const k = clamp(t / 45), r = lerp(30, 520, k * k);
  return (
    <g>
      <Back id="g133" t={t} top="#4A6A9A" mid="#E8D8C0" hz={620} lx={1500} ly={200} lc="#FFF8E0" />
      <rect x={-400} y={620} width={2800} height={800} fill="#2A5A8A" />
      <Ship x={1400} base={700} s={0.6} t={t} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={960 + Math.cos(i * 0.52) * r * 1.2} y1={500 + Math.sin(i * 0.52) * r * 1.2} x2={960 + Math.cos(i * 0.52) * r * 1.6} y2={500 + Math.sin(i * 0.52) * r * 1.6} stroke="#FFF" strokeWidth={4} opacity={0.4} />)}
      <circle cx={960} cy={500} r={r} fill="#1A1A20" stroke="#000" strokeWidth={6} />
      <circle cx={960 - r * 0.35} cy={500 - r * 0.35} r={r * 0.2} fill="#5A5A66" opacity={0.6} />
    </g>
  );
};
export const G134: S = ({ t }) => (   // "the doctors": a field hospital tent at night, lantern, a saw
  <g>
    <Bg id="g134" a="#2A2018" b="#0A0806" />
    <path d="M -100 1000 L 960 80 L 2020 1000 Z" fill="#C8B890" opacity={0.25} />
    <Glow x={1300} y={360} r={400} c="#FFC870" o={0.4} />
    <Lantern x={1300} y={340} t={t} s={1.3} />
    <rect x={400} y={720} width={1100} height={40} fill="#8A6A48" stroke={INK} strokeWidth={4} />
    <g transform="translate(1300 690) rotate(-8)"><path d="M -180 0 L 140 0 L 140 50 L -180 30 Z" fill="#C8C8D4" stroke={INK} strokeWidth={4} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-170 + i * 22} 30 l 11 14 l 11 -14`} fill="#C8C8D4" stroke={INK} strokeWidth={2} />)}<rect x={140} y={-10} width={80} height={70} rx={14} fill="#6A4428" stroke={INK} strokeWidth={4} /></g>
    <Man who="doctor" hat="none" wear="apron" x={700} floor={920} t={t} s={1.4} pose={pShrug(s(t), clamp((t - 10) / 10))} face="worried" rim="#FFC870" />
  </g>
);
export const G135: S = ({ t }) => (   // "And then": on crutches, one leg, staring at a small coffin
  <g>
    <Bg id="g135" a="#3A3A4A" b="#10101A" />
    <rect x={-400} y={800} width={2800} height={500} fill="#2A2A30" />
    <Coffin x={1260} y={760} s={1} leg />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1060 + i * 200} 640)`}><rect x={-6} y={0} width={12} height={160} fill="#2A2A30" /><path d="M 0 -20 Q -16 -50 0 -70 Q 16 -50 0 -20" fill="#FFD27A" /></g>)}
    <Man who="santa" x={640} floor={900} t={t} s={1.45} peg pose={(() => { const p = pStand(s(t)); p.ar = [0.3, 0.2]; p.al = [-0.3, 0.2]; p.head = 0.15; return p; })()} face="sad" look={[1, 0.3]} />
    {[580, 700].map((x) => <line key={x} x1={x} y1={560} x2={x + (x < 640 ? -30 : 30)} y2={900} stroke="#6A4428" strokeWidth={10} />)}
  </g>
);
