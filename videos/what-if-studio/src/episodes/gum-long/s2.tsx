import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import {
  LW, T, Head, GOLD, RED, BONE, BLUE, GREEN, Fill, Back, Hills, Fog, Label, Count, Speech, PinMap, popIn, clamp, lerp, easeOut, INK,
  Flame, Rock, Bush, Germ, Coin, Man, pStand, pTalk, pPoint, pRaise, pShrug, pOffer, pHoldOut, pSit, pSitChew, pBend, pKneel, pCross, pScratch, pChop, pScrape, pKnead, pRead, pFacepalm, pHandsMouth, pCower, walkX, ease, backOut,
  PINK, TAR, SKY, SAP, CHICLE, Bg, Ground, Glow, Spot, Motes, Stamp, Tag, Arrow, Year, Ripple, Tree, Lump, Pack, Helix, Monitor, Paper, Card, Frame, Tooth, Chapter, Check, Cross, Lantern, Bricks, Shadow,
} from './kit';
import { sneak } from './rig';

// Shots G30-G79: the Stone Age (birch tar as glue, Neanderthals, the Finnish and Swedish finds, bored teenagers),
// ancient Greece (mastic on Chios, the word "masticate") and the Ottoman sultans.
type S = React.FC<ShotProps>;
const s = (t: number) => t / 30;

const Camp: React.FC<{ t: number; id: string; hz?: number; noon?: boolean }> = ({ t, id, hz = 640, noon = true }) => (
  <g>
    <Back id={id} t={t} top={noon ? '#4A7AA8' : '#2A2A4A'} mid={noon ? '#E8D8A8' : '#C88A6A'} hz={hz} lx={noon ? 1500 : 300} ly={noon ? 180 : hz - 80} lc={noon ? '#FFF4D0' : '#FFB070'} sun far={<Hills base={hz} c={noon ? '#6A7A5A' : '#3A3050'} seed={id} amp={80} />} />
    <rect x={-400} y={hz} width={2800} height={700} fill={noon ? '#6A6A40' : '#3A3024'} />
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={random(`${id}g${i}`) * 1920} cy={hz + 30 + random(`${id}h${i}`) * 300} rx={40} ry={8} fill="#000" opacity={0.1} />)}
  </g>
);
const Hut: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s: sc = 1 }) => (
  <g transform={`translate(${x} ${base}) scale(${sc})`}><path d="M -150 0 Q -150 -150 0 -200 Q 150 -150 150 0 Z" fill="#5A4430" stroke="#2A1E14" strokeWidth={5} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-140 + i * 40} ${-10 - Math.sin((i / 6) * Math.PI) * 120} l 30 -30`} stroke="#3A2A1A" strokeWidth={4} />)}<path d="M -40 0 Q -40 -80 0 -80 Q 40 -80 40 0 Z" fill="#1A120A" /></g>
);
const Blade: React.FC<{ x: number; y: number; s?: number; rot?: number; tar?: boolean }> = ({ x, y, s: sc = 1, rot = 0, tar }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}><rect x={-14} y={0} width={28} height={220} rx={8} fill="#7A5232" stroke={INK} strokeWidth={4} /><path d="M -50 10 L 0 -130 L 50 10 Z" fill="#8A8A96" stroke={INK} strokeWidth={4} /><path d="M -20 -40 L 0 -110 M 10 -30 L 20 -70" stroke="#C8C8D4" strokeWidth={3} />{tar ? <path d="M -36 0 Q 0 40 36 0 L 30 30 Q 0 50 -30 30 Z" fill={TAR} stroke="#000" strokeWidth={3} /> : null}</g>
);
const ClayPot: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s: sc = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${sc})`}><path d="M -120 -140 Q -150 40 0 60 Q 150 40 120 -140 Z" fill="#9A5A32" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-140} rx={120} ry={22} fill="#6A3A20" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((i) => { const k = ((t + i * 15) % 45) / 45; return <circle key={i} cx={-40 + i * 40} cy={-170 - k * 160} r={20 + k * 40} fill="#8A8A8A" opacity={(1 - k) * 0.35} filter="url(#gsB6)" />; })}</g>
);

export const G30: S = ({ t }) => <Chapter t={t} n="PART 1" title="THE STONE AGE" c="#FFB070" bg="#1A1410" sub="WHEN GUM WAS GLUE" />;
export const G31: S = ({ t }) => (   // "the oldest gum ain't candy": a candy jar gets a red X, a pot of black glue gets a tick
  <g>
    <Bg id="g31" a="#2A2030" b="#0E0A10" />
    <g transform="translate(620 560)"><path d="M -130 -200 Q -150 160 0 170 Q 150 160 130 -200 Z" fill="#CFE6EE" opacity={0.35} stroke="#E8F4F8" strokeWidth={5} />{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-90 + (i % 5) * 45} cy={100 - Math.floor(i / 5) * 50} r={22} fill={['#FF6FA8', '#5AD8A0', '#F4D03A', '#5AB0FF'][i % 4]} />)}<rect x={-110} y={-240} width={220} height={40} rx={10} fill="#C83A3A" /></g>
    <Cross t={t - 6} x={620} y={300} s={1.3} />
    <g transform="translate(1300 600)"><path d="M -140 -100 Q -160 100 0 110 Q 160 100 140 -100 Z" fill="#6A4A30" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-100} rx={140} ry={28} fill={TAR} stroke={INK} strokeWidth={5} /><path d="M 60 -96 Q 70 -40 62 20" stroke={TAR} strokeWidth={14} strokeLinecap="round" /></g>
    <Check t={t - 16} x={1300} y={340} s={1.3} />
  </g>
);
export const G32: S = ({ t }) => {   // "It's glue.": a stone blade dipped in black tar, a drip falls
  const dip = Math.sin(clamp(t / 30) * Math.PI);
  return (
    <g>
      <Bg id="g32" a="#3A2A1E" b="#100A06" />
      <Glow x={960} y={700} r={420} c="#FF9A4A" o={0.25} />
      <ellipse cx={960} cy={780} rx={300} ry={60} fill={TAR} stroke="#000" strokeWidth={6} />
      <Blade x={960} y={420 + dip * 240} s={1.5} rot={180} tar={t > 15} />
      {t > 30 ? <circle cx={960} cy={lerp(700, 770, clamp((t - 30) / 10))} r={12} fill={TAR} /> : null}
      <Head t={t - 4} text="GLUE." c={GOLD} y={300} s={120} />
    </g>
  );
};
export const G33: S = ({ t }) => {   // "Way back, people needed...": a Stone Age camp at noon, a man knapping flint
  return (
    <g>
      <Camp t={t} id="g33" />
      <Hut x={300} base={720} s={1.1} /><Hut x={1640} base={700} s={0.9} />
      <Tree x={1840} base={720} kind="birch" s={1.1} c="#5A7A4A" />
      <Rock x={980} base={860} s={0.8} />
      <Man who="hunter" x={900} floor={860} t={t} s={1.25} pose={pChop(s(t), 7)} face="neutral" look={[1, 0.8]} />
      {t % 14 < 3 ? Array.from({ length: 5 }, (_, i) => <circle key={i} cx={1060 + i * 10} cy={760 - i * 12} r={4} fill="#FFE8B0" />) : null}
      <Man who="stoneW" x={1350} floor={840} t={t} s={1.1} dir={-1} pose={pSit(s(t), 1, 90)} face="neutral" />
    </g>
  );
};
export const G34: S = ({ t }) => {   // "stick a stone blade onto a wooden handle": close, it slides off
  const slide = clamp((t - 30) / 20);
  return (
    <g>
      <Bg id="g34" a="#4A3A2A" b="#1A120A" />
      <rect x={-400} y={760} width={2800} height={500} fill="#3A2A1A" />
      <g transform="translate(960 600) rotate(70)"><rect x={-20} y={-300} width={40} height={600} rx={12} fill="#7A5232" stroke={INK} strokeWidth={5} /><path d="M -20 -300 L 0 -240 L 20 -300" fill="#1A120A" /></g>
      <g transform={`translate(${lerp(720, 660, slide)} ${lerp(520, 760, slide * slide)}) rotate(${-20 + slide * 90})`}><path d="M -60 20 L 0 -140 L 60 20 Z" fill="#8A8A96" stroke={INK} strokeWidth={5} /></g>
      {[[560, 640, 1], [1300, 560, -1]].map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y}) scale(${d} 1)`}><path d="M -200 0 Q -100 -30 0 -10 L 40 20 Q 0 60 -60 40 L -200 60 Z" fill={INK} stroke="#FFB070" strokeWidth={4} /></g>)}
      {slide > 0.9 ? <Speech t={t - 50} x={1200} y={300} text="UGH." s={50} /> : null}
    </g>
  );
};
export const G35: S = ({ t }) => (   // "So they took birch bark": a woman peels curling bark off a white birch
  <g>
    <Camp t={t} id="g35" hz={600} />
    <Tree x={1100} base={900} kind="birch" s={2.3} c="#5A8A4A" />
    <Man who="stoneW" x={820} floor={900} t={t} s={1.35} pose={pScrape(s(t), 4)} face="neutral" look={[1, -0.2]} />
    <path d={`M 1080 ${560 + Math.min(t, 40) * 2} q ${30 + t} 40 ${10 + t * 0.6} 120`} stroke="#E8E4D8" strokeWidth={22} fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${600 + i * 90} 880 q 40 -30 80 0`} stroke="#E8E4D8" strokeWidth={16} fill="none" strokeLinecap="round" />)}
  </g>
);
export const G36: S = ({ t }) => (   // "heated it up": bark rolls in a clay pot buried in embers, smoke
  <g>
    <Bg id="g36" a="#2A1A14" b="#0A0604" />
    <Glow x={960} y={760} r={420} c="#FF7A2A" o={0.45} />
    <ClayPot x={960} y={700} s={1.4} t={t} />
    <rect x={500} y={760} width={920} height={160} fill="#2A1A10" />
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={540 + random(`em${i}`) * 840} cy={780 + random(`en${i}`) * 100} r={10 + random(`eo${i}`) * 14} fill={i % 3 ? '#FF6A1A' : '#FFC84A'} opacity={0.6 + 0.4 * Math.sin(t * 0.3 + i)} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${860 + i * 70} 520 q 20 -30 50 -10`} stroke="#E8E4D8" strokeWidth={10} fill="none" />)}
  </g>
);
export const G37: S = ({ t }) => (   // "out comes this black, sticky tar": tar oozes from the pot's hole into a bowl
  <g>
    <Bg id="g37" a="#2A1A14" b="#0A0604" />
    <Glow x={960} y={400} r={300} c="#FF7A2A" o={0.3} />
    <path d="M 700 120 Q 680 380 960 400 Q 1240 380 1220 120 Z" fill="#9A5A32" stroke={INK} strokeWidth={6} />
    <path d={`M 960 400 L 960 ${lerp(410, 700, easeOut(clamp(t / 30)))}`} stroke={TAR} strokeWidth={26} strokeLinecap="round" />
    <path d="M 760 700 Q 760 820 960 830 Q 1160 820 1160 700 Z" fill="#5A3A24" stroke={INK} strokeWidth={6} />
    <ellipse cx={960} cy={700} rx={200} ry={30} fill={TAR} />
    <Tag t={t - 14} x={1440} y={560} text="STICKY!" c={GOLD} s={56} />
  </g>
);
export const G38: S = ({ t }) => (   // "The super glue of the Stone Age": he swings the finished axe and chops a log
  <g>
    <Camp t={t} id="g38" />
    <rect x={1000} y={790} width={300} height={70} rx={30} fill="#7A5232" stroke={INK} strokeWidth={5} />
    <Man who="hunter" x={860} floor={870} t={t} s={1.35} pose={pChop(s(t), 5)} face="grin" hold={<Blade x={0} y={-10} s={0.45} rot={100} tar />} />
    {Math.sin(s(t) * 5) > 0.9 ? <g>{Array.from({ length: 6 }, (_, i) => <rect key={i} x={1150 + i * 20} y={760 - i * 14} width={18} height={8} fill="#C8A070" />)}</g> : null}
    <Head t={t - 6} text="STONE AGE SUPER GLUE" c={GOLD} y={215} s={76} />
  </g>
);
export const G39: S = ({ t }) => (   // "even the Neanderthals knew the trick": at a cave mouth, holding up a tarred tool
  <g>
    <Bg id="g39" a="#5A6A7A" b="#2A2A30" />
    <path d="M -400 1200 L -400 -100 L 700 -100 Q 900 200 760 500 Q 700 800 900 1200 Z" fill="#3A3430" />
    <path d="M 2400 1200 L 2400 -100 L 1400 -100 Q 1200 300 1320 600 Q 1400 900 1250 1200 Z" fill="#3A3430" />
    <path d="M 760 500 Q 960 300 1320 600 L 1250 1200 L 900 1200 Z" fill="#0E0A08" />
    <Flame x={1100} y={900} t={t} s={0.9} />
    <Man who="neander" x={860} floor={880} t={t} s={1.45} pose={pRaise(s(t), clamp(t / 12))} face="happy" look={[0.5, -0.8]} hold={<Blade x={0} y={0} s={0.4} rot={0} tar />} />
    <Label t={t - 6} x={1500} y={250} text="NEANDERTHALS" s={50} />
  </g>
);
export const G40: S = ({ t }) => (   // "Scientists found birch tar on their tools": a museum drawer, a magnifier slides over
  <g>
    <Bg id="g40" a="#2A2A30" b="#0E0E12" />
    <rect x={260} y={300} width={1400} height={560} fill="#4A3A2A" stroke={INK} strokeWidth={8} />
    <rect x={290} y={330} width={1340} height={500} fill="#E8E0D0" />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${460 + i * 330} 580) rotate(${-10 + i * 7})`}><path d="M -70 60 L 0 -100 L 70 60 Z" fill="#7A7A86" stroke={INK} strokeWidth={4} /><path d="M -50 40 Q 0 70 50 40 L 40 70 Q 0 90 -40 70 Z" fill={TAR} /><rect x={-60} y={100} width={120} height={30} fill="#F4EEDC" stroke="#8A8070" strokeWidth={2} /></g>)}
    <g transform={`translate(${lerp(300, 1120, easeOut(clamp(t / 40)))} 560)`}><circle r={150} fill="#BFE6FF" opacity={0.25} stroke="#2A2A30" strokeWidth={20} /><rect x={100} y={100} width={40} height={240} rx={14} fill="#2A2A30" transform="rotate(-45 120 120)" /></g>
  </g>
);
export const G41: S = ({ t }) => (   // "about two hundred thousand years old": a counter over a cave wall
  <g>
    <Bg id="g41" a="#4A3A30" b="#1A120E" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${random(`cw${i}`) * 1920} ${random(`ch${i}`) * 1080} l ${40 + random(`cl${i}`) * 80} ${-20 + random(`cm${i}`) * 40}`} stroke="#2A1E18" strokeWidth={5} />)}
    {[[400, 700], [1500, 760], [1650, 320]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.6}><path d="M -60 0 Q -40 -40 0 -40 Q 40 -40 60 0 L 40 0 L 30 30 M -40 0 L -30 30 M -60 -10 L -90 -30" stroke="#9A4A2A" strokeWidth={6} fill="none" /></g>)}
    <Count t={t} to={200000} dur={40} x={960} y={480} s={170} c={GOLD} />
    <T x={960} y={620} s={70} c={BONE} k={popIn(t - 20, 6)}>YEARS OLD</T>
  </g>
);
export const G42: S = ({ t }) => {   // "when the tar cools down, it goes hard as a rock": a hammer bangs it, sparks
  const hit = (t % 20) / 20;
  return (
    <g>
      <Bg id="g42" a="#2A2A36" b="#0A0A10" />
      <Rock x={960} base={860} s={1.5} c="#5A5660" />
      <Lump x={960} y={640} s={1.2} c="#0E0A08" />
      <g transform={`translate(1060 ${lerp(300, 560, hit < 0.3 ? hit / 0.3 : 1 - (hit - 0.3) / 0.7)}) rotate(-30)`}><rect x={-20} y={0} width={40} height={300} rx={10} fill="#7A5232" stroke={INK} strokeWidth={4} /><rect x={-80} y={-60} width={160} height={70} rx={8} fill="#8A8A96" stroke={INK} strokeWidth={5} /></g>
      {hit > 0.28 && hit < 0.45 ? Array.from({ length: 8 }, (_, i) => <line key={i} x1={960} y1={600} x2={960 + Math.cos(i) * 140} y2={600 + Math.sin(i) * 80 - 60} stroke="#FFE08A" strokeWidth={5} />) : null}
      {hit > 0.28 && hit < 0.6 ? <T x={1360} y={420} s={80} c={GOLD}>CLANK!</T> : null}
      <Tag t={t - 30} x={560} y={330} text="HARD AS A ROCK" c={BONE} s={64} />
    </g>
  );
};
export const G43: S = ({ t }) => (   // "So how do you soften it up again?": a man scratches his head at the hard lump
  <g>
    <Camp t={t} id="g43" noon={false} />
    <Flame x={1240} y={870} t={t} s={1} />
    <Man who="hunter" x={860} floor={880} t={t} s={1.4} pose={pScratch(s(t))} face="worried" look={[0.8, 0.7]} />
    <Lump x={1060} y={860} s={0.4} />
    <T x={1300} y={340} s={110} c={GOLD} k={popIn(t - 6, 6)}>?</T>
  </g>
);
export const G44: S = ({ t }) => {   // "You chew it.": he pops it in his mouth, chews, eyes go wide
  const k = clamp(t / 14);
  return (
    <g>
      <Camp t={t} id="g44" noon={false} hz={700} />
      <Glow x={960} y={500} r={400} c="#FFB070" o={0.2} />
      <Man who="hunter" x={900} floor={1000} t={t} s={1.9} pose={k < 1 ? pHandsMouth(s(t)) : pStand(s(t))} face={t < 20 ? 'neutral' : t < 34 ? 'chew' : 'shock'} look={[0.7, 0]} />
      <Stamp t={t - 30} x={1450} y={360} text="CHEW IT!" c={PINK} s={90} />
    </g>
  );
};
export const G45: S = ({ t }) => (   // "And while you're chewin', hey, it kinda feels good": by the fire at night, leaning back, content
  <g>
    <Back id="g45" t={t} top="#0E1022" mid="#3A2A4A" hz={680} lx={1500} ly={200} lc="#DDE4FF" moon stars />
    <rect x={-400} y={680} width={2800} height={600} fill="#1A1410" />
    <Flame x={1100} y={860} t={t} s={1.4} />
    <Glow x={1100} y={800} r={400} c="#FF8A3A" o={0.4} />
    <rect x={560} y={800} width={360} height={60} rx={28} fill="#3A2818" />
    <Man who="hunter" x={760} floor={900} t={t} s={1.35} pose={(() => { const p = pSitChew(s(t), 120); p.lean = -0.18; p.head = -0.15; p.ar = [-0.6, 1.8]; p.al = [-0.5, 1.9]; return p; })()} face="chew" look={[0.6, -0.3]} rim="#FF9A4A" />
    <T x={1460} y={420} s={60} c={GOLD} k={popIn(t - 20, 6)}>MMM...</T>
  </g>
);
export const G46: S = ({ t }) => {   // "it even helped with a toothache": a swollen cheek, the throbbing tooth glow fades as he chews
  const hurt = 1 - clamp((t - 20) / 30);
  return (
    <g>
      <Bg id="g46" a="#2A2030" b="#0E0A10" />
      <Man who="hunter" x={660} floor={1000} t={t} s={1.8} pose={(() => { const p = pStand(s(t)); p.ar = [1.1, 2.4]; return p; })()} face={hurt > 0.5 ? 'worried' : 'chew'} look={[0.7, 0]} />
      <Tooth x={1340} y={480} s={1.6} hurt={hurt * (0.6 + 0.4 * Math.sin(t * 0.5))} />
      <Label t={t - 4} x={1340} y={220} text="TOOTHACHE" s={46} />
      {hurt < 0.5 ? <Check t={t - 40} x={1560} y={640} /> : null}
    </g>
  );
};
export const G47: S = ({ t }) => (   // "'cause birch tar fights germs": cartoon germs flee from a black blob
  <g>
    <Bg id="g47" a="#1A2A1E" b="#081008" />
    <Lump x={960} y={540} s={2.4} glow="#7AE08A" />
    {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2, d = 320 + t * 9; return <Germ key={i} x={960 + Math.cos(a) * d} y={540 + Math.sin(a) * d * 0.6} t={t + i * 5} s={0.9} />; })}
    <Tag t={t - 8} x={960} y={150} text="GERMS: RUN!" c="#7AE08A" s={56} />
  </g>
);
export const G48: S = ({ t }) => (   // "In Finland, in 2007": a map with a pin on Kierikki
  <PinMap t={t} land="M 860 120 Q 980 80 1060 160 Q 1100 300 1080 460 Q 1120 600 1060 760 Q 980 900 900 940 Q 840 880 860 760 Q 800 640 840 520 Q 800 380 860 280 Q 820 200 860 120 Z" px={990} py={360} name="FINLAND, 2007" sea="#14203A" landC="#4A5A48" />
);
export const G49: S = ({ t }) => {   // "a student digs up a lump of birch tar": a student in a trench, rain jacket, trowel
  const dig = Math.abs(Math.sin(t * 0.15));
  return (
    <g>
      <Back id="g49" t={t} top="#7A8A9A" mid="#C8C8C0" hz={420} lx={300} ly={160} lc="#F4F4F0" far={<Hills base={420} c="#5A6A5A" seed="g49" amp={40} />} />
      <rect x={-400} y={420} width={2800} height={900} fill="#5A4A38" />
      <path d="M 300 660 L 1620 660 L 1560 1100 L 360 1100 Z" fill="#3A2C20" stroke="#2A1E14" strokeWidth={8} />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={300} y={680 + i * 70} width={1320} height={4} fill="#2A2018" opacity={0.5} />)}
      <Man who="student" x={900} floor={960} t={t} s={1.3} pose={pDig2(s(t), dig)} face={t > 40 ? 'shock' : 'neutral'} look={[1, 0.8]} />
      {t > 40 ? <Lump x={1120} y={940} s={0.4} glow="#FFE08A" /> : null}
    </g>
  );
};
const pDig2 = (sec: number, k: number) => { const p = pBend(sec, 0.4 + 0.5 * k); p.ar = [p.ar[0] + 0.3, 0.2]; return p; };
export const G50: S = ({ t }) => (   // "about five thousand years old": the lump in a gloved hand, a tag
  <g>
    <Bg id="g50" a="#3A4050" b="#10121A" />
    <g transform="translate(960 640)"><path d="M -360 200 Q -380 40 -240 0 L 240 0 Q 380 40 360 200 Z" fill="#3A6AC8" stroke="#1A3A7A" strokeWidth={6} /><path d="M -240 0 Q -260 -80 -160 -90 M 240 0 Q 260 -80 160 -90" stroke="#3A6AC8" strokeWidth={60} strokeLinecap="round" fill="none" /></g>
    <Lump x={960} y={560} s={1.5} />
    <Count t={t - 6} to={5000} dur={24} x={960} y={250} s={120} c={GOLD} post=" YEARS" />
  </g>
);
export const G51: S = ({ t }) => (   // "a set of tooth marks": macro, a white outline traces the bite
  <g>
    <Fill c="#0A0806" />
    <Lump x={960} y={560} s={5.2} marks={false} />
    {[-160, -50, 60, 170].map((x, i) => { const k = clamp((t - 6 - i * 5) / 10); return <path key={i} d={`M ${960 + x - 40} ${500 + (i % 2) * 20} q 40 50 80 0`} stroke="#FFF" strokeWidth={8} fill="none" strokeDasharray={200} strokeDashoffset={200 * (1 - k)} />; })}
    <Tag t={t - 24} x={960} y={300} text="TOOTH MARKS" c={BONE} s={56} />
  </g>
);
export const G52: S = ({ t }) => {   // "Somebody chewed it, and left their bite behind": a jaw bites, the marks match
  const bite = Math.sin(clamp(t / 20) * Math.PI);
  return (
    <g>
      <Bg id="g52" a="#2A1E28" b="#0A060A" />
      <g transform={`translate(760 ${440 - bite * 40})`}><path d="M -260 0 Q -260 -160 0 -170 Q 260 -160 260 0 Z" fill="#C88A74" stroke={INK} strokeWidth={6} />{[-180, -90, 0, 90, 180].map((x) => <rect key={x} x={x - 34} y={-30} width={68} height={50} rx={14} fill="#F4F0E6" stroke={INK} strokeWidth={3} />)}</g>
      <g transform={`translate(760 ${740 + bite * 40})`}><path d="M -260 0 Q -260 160 0 170 Q 260 160 260 0 Z" fill="#C88A74" stroke={INK} strokeWidth={6} />{[-180, -90, 0, 90, 180].map((x) => <rect key={x} x={x - 34} y={-20} width={68} height={50} rx={14} fill="#F4F0E6" stroke={INK} strokeWidth={3} />)}</g>
      <Lump x={760} y={590} s={1.3} />
      <Lump x={1450} y={590} s={1.3} glow={t > 30 ? '#FFE08A' : undefined} />
      <T x={1100} y={600} s={90} c={GOLD} k={popIn(t - 26, 6)}>=</T>
    </g>
  );
};
export const G53: S = ({ t }) => (   // "And on the west coast of Sweden": grey rocks, sea, gulls
  <g>
    <Back id="g53" t={t} top="#5A6A80" mid="#B8C0C8" hz={560} lx={1400} ly={260} lc="#F4F4F0" />
    <rect x={-400} y={560} width={2800} height={300} fill="#4A5A6A" />
    <Ripple t={t} y={600} c="#9AAAB8" />
    {[[200, 900, 2.2], [700, 940, 1.6], [1500, 920, 2.6], [1150, 980, 1.2]].map(([x, b, sc], i) => <Rock key={i} x={x} base={b} s={sc} c={i % 2 ? '#5A5A62' : '#6A6A72'} />)}
    {[0, 1, 2].map((i) => { const x = (300 + i * 400 + t * 3) % 2200 - 100; return <path key={i} d={`M ${x} ${220 + i * 40} q 20 -16 40 0 q 20 -16 40 0`} stroke="#F4F4F0" strokeWidth={5} fill="none" />; })}
    <Label t={t - 6} x={960} y={290} text="WEST COAST OF SWEDEN" s={60} />
  </g>
);
export const G54: S = ({ t }) => (   // "there's lumps even older. About ten thousand years": three lumps on a lab tray, counter
  <g>
    <Bg id="g54" a="#20303A" b="#0A1014" />
    <rect x={460} y={560} width={1000} height={260} rx={20} fill="#B8C8D0" stroke="#6A7A84" strokeWidth={6} />
    {[700, 960, 1220].map((x, i) => <Lump key={x} x={x} y={680} s={0.9 - i * 0.1} rot={i * 20} />)}
    <Count t={t - 20} to={10000} dur={24} x={960} y={300} s={130} c={GOLD} post=" YEARS" />
  </g>
);
export const G55: S = ({ t }) => (   // "Scientists pulled DNA out of those too": a sequencer, a scientist slides a sample in
  <g>
    <Bg id="g55" a="#1A2A36" b="#080E12" />
    <rect x={-400} y={780} width={2800} height={500} fill="#2A3440" />
    <rect x={1000} y={360} width={560} height={420} rx={20} fill="#D8DEE4" stroke="#6A7A84" strokeWidth={6} />
    <rect x={1060} y={420} width={300} height={160} fill="#0A1420" />{Array.from({ length: 4 }, (_, r) => <rect key={r} x={1080} y={440 + r * 34} width={(80 + ((t * 7 + r * 50) % 180))} height={16} fill={r % 2 ? SKY : PINK} />)}
    <rect x={1100} y={640} width={260} height={30} rx={6} fill="#2A3440" />
    <Man who="sciW" x={lerp(600, 820, ease(clamp(t / 30)))} floor={800} t={t} s={1.25} pose={t < 30 ? walkX(s(t), 0, 220, 0, 1).pose : pHoldOut(s(t), clamp((t - 30) / 10))} face="neutral" hold={<rect x={-10} y={-30} width={20} height={50} fill="#E8F4FF" stroke="#6A7A84" strokeWidth={3} />} />
  </g>
);
export const G56: S = ({ t }) => (   // "Three different people": three helixes light up one by one, silhouettes beneath
  <g>
    <Bg id="g56" a="#0E1A2A" b="#04080E" />
    {[560, 960, 1360].map((x, i) => <g key={x} opacity={clamp((t - i * 10) / 8)}><Helix x={x} y={560} t={t} h={360} k={1} w={60} /><Man who="teen" x={x} floor={860} t={t} s={0.7} pose={pStand(s(t), `p${i}`)} face="neutral" hair={(['wild', 'long', 'braids'] as const)[i]} /></g>)}
    <T x={960} y={250} s={90} c={GOLD} k={popIn(t - 24, 6)}>3 PEOPLE</T>
  </g>
);
export const G57: S = ({ t }) => (   // "from the size of the bite marks": a ruler measures the small marks
  <g>
    <Bg id="g57" a="#2A2420" b="#0E0A08" />
    <Lump x={900} y={560} s={3.4} glow="#FFB060" />
    <g transform={`translate(${lerp(1500, 960, easeOut(clamp(t / 20)))} 420) rotate(-8)`}><rect x={-500} y={-40} width={1000} height={80} fill="#E8D070" stroke={INK} strokeWidth={5} />{Array.from({ length: 41 }, (_, i) => <line key={i} x1={-480 + i * 24} y1={-40} x2={-480 + i * 24} y2={i % 5 ? -20 : 0} stroke={INK} strokeWidth={3} />)}</g>
    <Tag t={t - 24} x={960} y={820} text="SMALL BITE" c={BONE} s={46} />
  </g>
);
export const G58: S = ({ t }) => (   // "Most likely, kids. Teenagers.": three teens slouched on a rock, chewing
  <g>
    <Camp t={t} id="g58" noon={false} hz={620} />
    <Rock x={960} base={900} s={2.6} c="#4A4450" />
    {[700, 960, 1220].map((x, i) => <Man key={x} who="teen" x={x} floor={840} t={t + i * 13} s={1.1} pose={(() => { const p = pSitChew(s(t + i * 13), 110); p.lean = 0.25 + i * 0.05; p.head = 0.2; return p; })()} face="chew" hair={(['wild', 'long', 'braids'] as const)[i]} dir={i === 2 ? -1 : 1} look={[0.4, 0.6]} />)}
    <Head t={t - 10} text="TEENAGERS" c={PINK} y={170} s={90} />
  </g>
);
export const G59: S = ({ t }) => (   // "So the first gum chewers in history?": close, one teen rolls her eyes and keeps chewing
  <g>
    <Camp t={t} id="g59" noon={false} hz={560} />
    <Man who="teen" x={960} floor={1270} t={t} s={2.3} hair="long" pose={pStand(s(t))} face="chew" look={[Math.sin(t * 0.12) * 0.6, -0.9]} />
  </g>
);
export const G60: S = ({ t }) => (   // "Bored teenagers": split screen, a Stone Age teen and a modern teen on a phone, same slouch
  <g>
    <Camp t={t} id="g60" noon={false} />
    <g><rect x={960} y={-100} width={1400} height={1400} fill="#2A2A3A" /><rect x={960} y={700} width={1400} height={600} fill="#3A3440" /><rect x={1500} y={200} width={300} height={360} fill="#4A5A7A" stroke="#1A1A22" strokeWidth={8} /></g>
    <line x1={960} y1={-100} x2={960} y2={1200} stroke="#FFF" strokeWidth={8} />
    <Man who="teen" x={560} floor={860} t={t} s={1.3} pose={(() => { const p = pStand(s(t)); p.lean = 0.12; p.head = 0.25; return p; })()} face="chew" look={[0.4, 0.8]} />
    <Man who="modern" x={1360} floor={860} t={t} s={1.3} hs={1.1} hair="wild" pose={(() => { const p = pRead(s(t)); p.lean = 0.12; return p; })()} face="chew" look={[0.4, 0.8]} hold={<rect x={-16} y={-34} width={32} height={56} rx={6} fill="#1A1A22" stroke="#9AD8FF" strokeWidth={3} />} />
    <Label t={t - 4} x={560} y={200} text="10,000 YEARS AGO" s={40} /><Label t={t - 4} x={1360} y={200} text="TODAY" s={40} />
  </g>
);
export const G61: S = ({ t }) => (   // "Some things never change.": both teens shrug at the same time
  <g>
    <Bg id="g61" a="#3A2A3A" b="#120A12" />
    <Spot x={660} base={860} w={500} o={0.14} /><Spot x={1260} base={860} w={500} o={0.14} />
    <Man who="teen" x={660} floor={860} t={t} s={1.4} pose={pShrug(s(t), clamp((t - 6) / 8))} face="sly" />
    <Man who="modern" x={1260} floor={860} t={t} s={1.4} hair="wild" pose={pShrug(s(t), clamp((t - 6) / 8))} face="sly" dir={-1} />
  </g>
);

// ---------------------------------------------------------------- ancient Greece
const Chios: React.FC<{ t: number; id: string; hz?: number }> = ({ t, id, hz = 560 }) => (
  <g>
    <Back id={id} t={t} top="#3A7AC8" mid="#E8F0F4" hz={hz} lx={1500} ly={170} lc="#FFF8E0" sun far={<Hills base={hz} c="#9AA890" seed={id} amp={120} />} />
    <rect x={-400} y={hz} width={2800} height={800} fill="#D8C8A0" />
  </g>
);
export const G62: S = ({ t }) => <Chapter t={t} n="PART 2" title="ANCIENT GREECE" c="#5AB0FF" bg="#0E1828" sub="TEARS OF A TREE" />;
export const G63: S = ({ t }) => (   // "On the island of Chios": from a boat, a white village on the hills, sea
  <g>
    <Back id="g63" t={t} top="#3A7AC8" mid="#E8F0F4" hz={520} lx={300} ly={160} lc="#FFF8E0" sun />
    <path d="M -400 520 Q 200 300 700 380 Q 1100 280 1500 400 Q 1900 340 2400 520 Z" fill="#9AA890" />
    {Array.from({ length: 16 }, (_, i) => <g key={i}><rect x={560 + (i % 8) * 70} y={400 + Math.floor(i / 8) * 50 - (i % 3) * 10} width={56} height={44} fill="#F4F4EE" stroke="#B8B8B0" strokeWidth={2} /><rect x={576 + (i % 8) * 70} y={414 + Math.floor(i / 8) * 50 - (i % 3) * 10} width={14} height={18} fill="#3A6AA8" /></g>)}
    <rect x={-400} y={520} width={2800} height={700} fill="#2A6AA8" />
    <Ripple t={t} y={600} c="#9AD0F0" o={0.5} />
    <path d={`M -100 ${880 + Math.sin(t * 0.08) * 8} Q 400 ${860 + Math.sin(t * 0.08) * 8} 700 ${900 + Math.sin(t * 0.08) * 8} L 600 1100 L -100 1100 Z`} fill="#6A4028" stroke={INK} strokeWidth={6} />
    <Label t={t - 6} x={1400} y={240} text="CHIOS, GREECE" s={50} />
  </g>
);
export const G64: S = ({ t }) => (   // "a little tree called the mastic tree": a grove in the sun
  <g>
    <Chios t={t} id="g64" />
    {[320, 1600].map((x) => <Tree key={x} x={x} base={760} kind="mastic" s={1.3} t={t} />)}
    <Tree x={960} base={880} kind="mastic" s={2.2} t={t} />
    <ellipse cx={960} cy={890} rx={300} ry={30} fill="#F4F0E6" />
    <Label t={t - 6} x={960} y={160} text="MASTIC TREE" s={52} />
  </g>
);
export const G65: S = ({ t }) => {   // "You cut the bark": a farmer cuts the trunk, a clear drop forms
  const k = clamp((t - 12) / 20);
  return (
    <g>
      <Chios t={t} id="g65" hz={500} />
      <Tree x={1150} base={960} kind="mastic" s={3.2} t={t} />
      <Man who="farmer" x={820} floor={960} t={t} s={1.4} pose={pScrape(s(t), 5)} face="neutral" look={[1, 0.3]} />
      {[0, 1, 2].map((i) => <line key={i} x1={1110} y1={700 - i * 50} x2={1180} y2={690 - i * 50} stroke="#F4E8C0" strokeWidth={6} opacity={clamp(k * 3 - i)} />)}
      <circle cx={1150} cy={720 + k * 30} r={10 + k * 6} fill="#F4F0D0" opacity={0.85} stroke="#FFF" strokeWidth={2} />
    </g>
  );
};
export const G66: S = ({ t }) => (   // "it cries these clear tears of resin": macro, tears run down the bark
  <g>
    <Fill c="#4A3A2C" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 150 - 50} -50 Q ${i * 150 + 30} 500 ${i * 150 - 20} 1200`} stroke="#3A2C20" strokeWidth={18} fill="none" />)}
    {Array.from({ length: 6 }, (_, i) => { const y = ((t * (2 + i * 0.4) + i * 150) % 900); return <g key={i}><path d={`M ${560 + i * 160} 100 L ${560 + i * 160} ${100 + y}`} stroke="#F4F0D0" strokeWidth={10} opacity={0.5} /><ellipse cx={560 + i * 160} cy={110 + y} rx={18} ry={26} fill="#F8F4DC" opacity={0.9} stroke="#FFF" strokeWidth={3} /><ellipse cx={554 + i * 160} cy={100 + y} rx={5} ry={8} fill="#FFF" /></g>; })}
    <Tag t={t - 8} x={960} y={160} text="TEARS OF RESIN" c={GOLD} s={54} />
  </g>
);
export const G67: S = ({ t }) => (   // "They dry in the sun like little crystals": tears on white dirt, sparkling
  <g>
    <Bg id="g67" a="#A88858" b="#3A2C18" />
    <Glow x={1500} y={160} r={400} c="#FFF8E0" o={0.6} />
    {Array.from({ length: 22 }, (_, i) => { const x = 200 + random(`cx${i}`) * 1520, y = 560 + random(`cy${i}`) * 360; return <g key={i}><path d={`M ${x - 36} ${y} L ${x} ${y - 52} L ${x + 36} ${y} L ${x} ${y + 28} Z`} fill="#FFF6D0" stroke="#5A4420" strokeWidth={6} />{(t + i * 7) % 30 < 4 ? <path d={`M ${x} ${y - 46} L ${x} ${y - 30} M ${x - 8} ${y - 38} L ${x + 8} ${y - 38}`} stroke="#FFF" strokeWidth={4} /> : null}</g>; })}
  </g>
);
export const G68: S = ({ t }) => (   // "The Greeks chewed that resin to clean their teeth": a man in a toga chews, smiles, teeth flash
  <g>
    <Chios t={t} id="g68" hz={600} />
    {[300, 560].map((x) => <g key={x}><rect x={x - 30} y={260} width={60} height={600} fill="#E8E0D0" stroke="#A8A090" strokeWidth={3} />{Array.from({ length: 5 }, (_, i) => <line key={i} x1={x - 20 + i * 10} y1={270} x2={x - 20 + i * 10} y2={850} stroke="#C8C0B0" strokeWidth={2} />)}</g>)}
    <rect x={200} y={220} width={460} height={50} fill="#E8E0D0" stroke="#A8A090" strokeWidth={3} />
    <Man who="greek" x={1060} floor={880} t={t} s={1.5} pose={pTalk(s(t))} face={t % 40 < 25 ? 'chew' : 'grin'} />
    {t % 40 >= 25 && t % 40 < 30 ? <path d="M 1150 410 l 20 -20 m -10 30 l 30 0" stroke="#FFF" strokeWidth={5} /> : null}
  </g>
);
export const G69: S = ({ t }) => (   // "and sweeten their breath": his friend sniffs his breath, nods approvingly
  <g>
    <Chios t={t} id="g69" hz={620} />
    <Man who="greek" x={760} floor={880} t={t} s={1.45} pose={pTalk(s(t))} face="talk" />
    <Man who="greek" x={1180} floor={880} t={t} s={1.45} hat="none" beard="moustache" hair="short" dir={-1} pose={(() => { const p = pStand(s(t)); p.lean = 0.15; p.head = 0.1 + 0.1 * Math.sin(t * 0.25); return p; })()} face="happy" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${880 + i * 40} ${430 + Math.sin(t * 0.2 + i) * 10} q 20 -10 40 0`} stroke="#9AF0C8" strokeWidth={5} fill="none" opacity={0.7} />)}
    <T x={1300} y={300} s={56} c={MINT2} k={popIn(t - 20, 6)}>FRESH!</T>
  </g>
);
const MINT2 = '#7AE8B0';
export const G70: S = ({ t }) => (   // "A famous Greek doctor even wrote it down as medicine": by lamplight, writing on a scroll
  <g>
    <Bg id="g70" a="#2A2018" b="#0A0806" />
    <Glow x={1180} y={480} r={360} c="#FFB060" o={0.35} />
    <rect x={-400} y={760} width={2800} height={500} fill="#2A1E16" />
    <rect x={560} y={660} width={900} height={30} fill="#5A3A24" stroke={INK} strokeWidth={4} />
    <path d="M 1180 640 Q 1170 610 1190 590 Q 1210 610 1200 640 Z" fill="#FFD27A" /><path d="M 1150 660 Q 1190 630 1230 660 Z" fill="#8A6038" />
    <rect x={800} y={600} width={300} height={60} fill="#EADFC4" stroke="#8A7A5A" strokeWidth={3} />
    <text x={950} y={640} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={20} fill="#3A2A1A">{'MASTIC = MEDICINE'.slice(0, Math.floor(clamp(t / 40) * 17))}</text>
    <Man who="doctor" x={700} floor={880} t={t} s={1.4} pose={(() => { const p = pSit(s(t), 1, 140); p.ar = [1.2 + 0.08 * Math.sin(t * 0.6), 0.7]; p.lean = 0.25; p.head = 0.3; return p; })()} face="read" />
  </g>
);
export const G71: S = ({ t }) => (   // "That resin": word card MASTIC with Greek letters
  <g>
    <Bg id="g71" a="#E8E0D0" b="#B8AE98" />
    <T x={960} y={420} s={200} c="#2A4A8A" k={popIn(t, 7)}>MASTIC</T>
    <T x={960} y={600} s={90} c="#8A6A3A" k={popIn(t - 8, 6)}>μαστίχη</T>
  </g>
);
export const G72: S = ({ t }) => (   // "the old Greek word for gnashin' your teeth": a man gnashing his teeth angrily
  <g>
    <Bg id="g72" a="#5A2A2A" b="#1A0A0A" />
    <Man who="greek" x={960} floor={1280} t={t} s={2.4} hat="none" pose={(() => { const p = pStand(s(t)); p.ar = [0.4, 1.9]; p.al = [0.35, 2.0]; p.head = 0.05 * Math.sin(t * 1.4); return p; })()} face="angry" />
    {t % 8 < 4 ? <T x={1400} y={420} s={70} c={GOLD}>GRRR</T> : null}
    <T x={1440} y={760} s={88} c={BONE} k={popIn(t - 10, 6)}>= GNASH</T>
  </g>
);
export const G73: S = ({ t }) => (   // "That's why today, chewin' your food is called masticating": MASTIC -> MASTICATE
  <g>
    <Bg id="g73" a="#E8E0D0" b="#B8AE98" />
    <T x={560} y={500} s={110} c="#2A4A8A" k={popIn(t, 6)}>MASTIC</T>
    <Arrow x1={900} y1={470} x2={1080} y2={470} t={t - 8} c={RED} />
    <T x={1440} y={500} s={110} c={RED} k={popIn(t - 14, 6)}>MASTICATE</T>
    <T x={1440} y={620} s={66} c="#3A2A1A" k={popIn(t - 20, 6)}>= TO CHEW</T>
  </g>
);
export const G74: S = ({ t }) => (   // "Yeah. You learned somethin'.": a chalkboard, MASTICATING underlined, a gold star
  <g>
    <Bg id="g74" a="#4A3A2A" b="#1A120A" />
    <rect x={260} y={160} width={1400} height={640} fill="#2A4A3A" stroke="#6A4A2A" strokeWidth={24} />
    <text x={960} y={480} textAnchor="middle" fontFamily="'Comic Sans MS', cursive" fontSize={120} fill="#F4F4EE" opacity={0.9}>masticating</text>
    <path d={`M 460 520 L ${460 + 1000 * easeOut(clamp((t - 6) / 10))} 520`} stroke="#F4F4EE" strokeWidth={8} strokeLinecap="round" />
    <g transform={`translate(1500 300) scale(${popIn(t - 18, 7)}) rotate(${t})`}><path d="M 0 -80 L 22 -26 L 80 -24 L 34 12 L 50 70 L 0 36 L -50 70 L -34 12 L -80 -24 L -22 -26 Z" fill={GOLD} stroke={INK} strokeWidth={5} /></g>
  </g>
);
export const G75: S = ({ t }) => (   // "Centuries later, the Ottoman sultans": a palace at night, domes, minarets, lanterns
  <g>
    <Back id="g75" t={t} top="#0E1030" mid="#4A2A5A" hz={760} lx={1550} ly={200} lc="#F4EEDC" moon stars />
    <g transform="translate(960 800)">
      <rect x={-700} y={-260} width={1400} height={260} fill="#1E1628" />
      <path d="M -300 -260 Q -300 -560 0 -580 Q 300 -560 300 -260 Z" fill="#241A30" />
      {[-560, -440, 440, 560].map((x) => <g key={x}><rect x={x - 22} y={-660} width={44} height={400} fill="#1E1628" /><path d={`M ${x - 30} -660 L ${x} -740 L ${x + 30} -660 Z`} fill="#241A30" /><rect x={x - 34} y={-560} width={68} height={14} fill="#2E2438" /></g>)}
      {[-500, -200, 200, 500].map((x) => <path key={x} d={`M ${x - 110} -260 Q ${x - 110} -380 ${x} -390 Q ${x + 110} -380 ${x + 110} -260 Z`} fill="#241A30" />)}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-630 + i * 110} -40 L ${-630 + i * 110} -150 Q ${-600 + i * 110} -200 ${-570 + i * 110} -150 L ${-570 + i * 110} -40 Z`} fill="#FFD27A" opacity={0.5 + 0.15 * Math.sin(t * 0.15 + i)} />)}
    </g>
    {[300, 700, 1200, 1600].map((x, i) => <Lantern key={x} x={x} y={820 + (i % 2) * 20} t={t + i * 9} s={0.8} />)}
    <Label t={t - 6} x={960} y={150} text="OTTOMAN EMPIRE" s={50} />
  </g>
);
export const G76: S = ({ t }) => (   // "loved mastic so much": a sultan chews on cushions, a servant fans him
  <g>
    <Bg id="g76" a="#4A1E2A" b="#1A0A10" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${200 + i * 380} 120 L ${200 + i * 380} 700 Q ${390 + i * 380} 760 ${580 + i * 380} 700 L ${580 + i * 380} 120 Q ${390 + i * 380} 40 ${200 + i * 380} 120 Z`} fill="#5A2A38" stroke={GOLD} strokeWidth={3} opacity={0.7} />)}
    <rect x={-400} y={800} width={2800} height={500} fill="#6A1A2A" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 180} y={820} width={90} height={300} fill="#8A2A3A" opacity={0.4} />)}
    <ellipse cx={900} cy={800} rx={360} ry={70} fill="#C83A5A" stroke={GOLD} strokeWidth={5} />
    <Man who="sultan" x={880} floor={830} t={t} s={1.5} pose={(() => { const p = pSitChew(s(t), 120); p.lean = -0.1; p.ar = [0.9, 1.6]; return p; })()} face="chew" look={[1, -0.1]} />
    <Man who="guard" x={1360} floor={860} t={t} s={1.35} dir={-1} pose={(() => { const p = pStand(s(t)); p.ar = [2.2 + 0.35 * Math.sin(t * 0.35), 0.2]; return p; })()} face="neutral" hold={<path d="M 0 0 L 0 -40 Q -70 -160 0 -200 Q 70 -160 0 -40" fill="#2AA878" stroke={GOLD} strokeWidth={3} transform="rotate(180)" />} />
  </g>
);
export const G77: S = ({ t }) => {   // "it was worth its weight in gold": a balance scale, mastic tears vs gold coins
  const tilt = Math.sin(t * 0.08) * 4 * (1 - clamp(t / 40));
  return (
    <g>
      <Bg id="g77" a="#3A2A1A" b="#120A06" />
      <Glow x={960} y={400} r={500} c={GOLD} o={0.18} />
      <rect x={940} y={300} width={40} height={520} fill="#B8862A" stroke={INK} strokeWidth={5} /><rect x={760} y={800} width={400} height={40} rx={10} fill="#B8862A" stroke={INK} strokeWidth={5} />
      <g transform={`translate(960 300) rotate(${tilt})`}>
        <rect x={-500} y={-14} width={1000} height={28} rx={10} fill="#D8A83A" stroke={INK} strokeWidth={5} />
        {[-460, 460].map((x, i) => <g key={x}><line x1={x} y1={0} x2={x - 120} y2={240} stroke="#B8862A" strokeWidth={5} /><line x1={x} y1={0} x2={x + 120} y2={240} stroke="#B8862A" strokeWidth={5} /><path d={`M ${x - 170} 240 Q ${x} 320 ${x + 170} 240 Z`} fill="#D8A83A" stroke={INK} strokeWidth={5} />
          {i === 0 ? Array.from({ length: 12 }, (_, q) => <path key={q} d={`M ${x - 100 + (q % 6) * 40} ${230 - Math.floor(q / 6) * 26} l 14 -24 l 14 24 l -14 10 Z`} fill="#F8F0C8" stroke="#C8B880" strokeWidth={2} />) : Array.from({ length: 10 }, (_, q) => <Coin key={q} x={x - 90 + (q % 5) * 44} y={226 - Math.floor(q / 5) * 24} s={0.55} />)}</g>)}
      </g>
      <T x={960} y={600} s={80} c={GOLD} k={popIn(t - 10, 6)}>= GOLD</T>
    </g>
  );
};
export const G78: S = ({ t }) => {   // "And stealin' it from the trees?": a thief at night sneaks to a mastic tree, a lantern swings into view
  const w = walkX(s(t), 300, 120, 0, 3, sneak);
  return (
    <g>
      <Back id="g78" t={t} top="#0A1020" mid="#2A2A4A" hz={700} lx={300} ly={180} lc="#CFE0FF" moon stars />
      <rect x={-400} y={700} width={2800} height={600} fill="#1A1A22" />
      <Tree x={1100} base={880} kind="mastic" s={2.2} c="#2A3A2A" />
      <Man who="farmer" hat="hood" x={w.x} floor={880} t={t} s={1.3} pose={w.pose} face="sly" look={[1, -0.3]} rim="#9AB8FF" />
      <g transform={`translate(${lerp(2100, 1560, easeOut(clamp((t - 30) / 20)))} 560) rotate(${Math.sin(t * 0.2) * 10})`}><line x1={0} y1={-200} x2={0} y2={0} stroke="#2A2A30" strokeWidth={4} /><Lantern x={0} y={40} t={t} s={1} /></g>
    </g>
  );
};
export const G79: S = ({ t }) => (   // "That could cost you a lot more than a fine": he freezes, the guard's shadow huge on the wall
  <g>
    <Bg id="g79" a="#1A1420" b="#08060A" />
    <rect x={-400} y={-200} width={2800} height={1000} fill="#3A2E28" />
    <Bricks x={-400} y={-200} w={2800} h={1000} c="#3A2E28" m="#2A201C" seed="g79" />
    <Glow x={1700} y={600} r={500} c="#FFC870" o={0.45} />
    <g opacity={0.85} transform={`translate(${lerp(1500, 900, easeOut(clamp(t / 20)))} 0)`}><path d="M -120 820 L -140 400 Q -150 180 0 170 Q 160 180 140 400 L 120 820 Z" fill="#0A0808" /><path d="M -100 200 Q -100 40 0 30 Q 100 40 100 200 Z" fill="#0A0808" /><path d="M 120 300 L 420 140" stroke="#0A0808" strokeWidth={50} strokeLinecap="round" /><path d="M 400 160 L 520 -100" stroke="#0A0808" strokeWidth={16} /></g>
    <Man who="farmer" hat="hood" x={560} floor={880} t={t} s={1.3} pose={pCower(s(t))} face="shock" look={[1, -0.5]} rim="#FFC870" />
    <T x={560} y={320} s={90} c={RED} k={popIn(t - 10, 6)}>UH-OH.</T>
  </g>
);
