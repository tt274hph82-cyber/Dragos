import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import {
  LW, T, Head, GOLD, RED, BONE, BLUE, Fill, Back, Hills, Fog, Label, Count, Speech, XOut, popIn, clamp, lerp, easeOut, INK,
  Flame, Rock, Bush, Man, pStand, pTalk, pPoint, pRaise, pShrug, pOffer, pHoldOut, pSit, pSitChew, pSpit, pBend, pKneel, pThrow, pWave, pCheer, pCross, pRead, pPush, walkX, ease, eout, settle, backOut,
  PINK, PINK_D, TAR, SKY, CHICLE, Bg, Ground, Glow, Spot, Shadow, Motes, Stamp, Tag, Arrow, Year, Ripple, Reeds, Tree, Lump, Stick, Pack, PBubble, Helix, Monitor, Paper, Card, Frame, Coffin, Leg, Soap, Brownstones, StreetLamp, Cobbles, Ship, seg, since, Chapter, Check, Cross, Wheel,
} from './kit';

// Shots G1-G29: the cold open (Lola, the girl whose DNA was read from a lump of birch tar), the title and the line-up.
type S = React.FC<ShotProps>;
const s = (t: number) => t / 30;

/** The Danish lagoon at dusk, 5,700 years ago (shared look for the hook). */
const Lagoon: React.FC<{ t: number; id: string; hz?: number; boat?: boolean }> = ({ t, id, hz = 600, boat = true }) => (
  <g>
    <Back id={id} t={t} top="#2A2A4A" mid="#E89A6A" hz={hz} lx={1450} ly={hz - 60} lc="#FFB070" sun far={<Hills base={hz} c="#3A3050" seed={id} amp={70} />} />
    <rect x={-400} y={hz} width={2800} height={260} fill="#4A4A6A" />
    <rect x={-400} y={hz} width={2800} height={260} fill="#FFB070" opacity={0.12} />
    <path d={`M 1200 ${hz + 4} L 1700 ${hz + 4} L 1600 ${hz + 200} L 1300 ${hz + 200} Z`} fill="#FFD0A0" opacity={0.25} filter="url(#gsB12)" />
    <Ripple t={t} y={hz + 40} c="#C8B0B8" o={0.35} />
    {boat ? <g transform={`translate(${380 + Math.sin(t * 0.03) * 10} ${hz + 70})`}><path d="M -140 0 Q 0 30 140 0 L 120 18 Q 0 40 -120 18 Z" fill="#1A1218" /><line x1={-20} y1={0} x2={60} y2={-90} stroke="#1A1218" strokeWidth={6} /></g> : null}
    <path d={`M -400 ${hz + 230} Q 400 ${hz + 160} 900 ${hz + 200} Q 1500 ${hz + 240} 2400 ${hz + 190} L 2400 1300 L -400 1300 Z`} fill="#2A2018" />
    <Reeds x={160} base={hz + 230} t={t} n={12} s={1.2} />
    <Reeds x={1780} base={hz + 220} t={t} n={10} s={1.1} />
  </g>
);

export const G1: S = ({ t }) => {   // HOOK: the girl holds up the lump, a DNA helix rises out of it, headline
  const k = easeOut(clamp((t - 10) / 40));
  return (
    <g>
      <Lagoon t={t} id="g1" />
      <Flame x={1240} y={880} t={t} s={1.1} />
      <Glow x={1240} y={820} r={260} c="#FF9A4A" o={0.35} />
      <Man who="lola" x={820} floor={880} t={t} s={1.2} pose={pRaise(s(t), 1)} face="happy" look={[0.6, -0.8]} hold={<Lump x={0} y={-6} s={0.45} glow={t > 10 ? '#5AE0FF' : '#FFB060'} />} />
      <Helix x={950} y={430} t={t} h={240} k={k} w={80} />
      <Head t={t - 4} text="SHE SPAT OUT HER DNA" c={PINK} y={230} s={86} kicker="5,700 YEARS AGO" />
      <Motes t={t} seed="g1" c="#FFD0A0" />
    </g>
  );
};
export const G2: S = ({ t }) => (   // "Five thousand seven hundred years ago": the lagoon, wide, a fire on the bank
  <g>
    <Lagoon t={t} id="g2" hz={560} />
    <Flame x={1500} y={850} t={t} s={0.8} />
    <g transform="translate(1340 840)"><path d="M -90 0 L 0 -150 L 90 0 Z" fill="#1A1218" stroke="#FFB070" strokeWidth={2} /><path d="M -12 0 L 0 -40 L 12 0 Z" fill="#FF9A4A" opacity={0.6} /></g>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${300 + i * 60} ${250 + i * 20} q 20 -14 40 0 q 20 -14 40 0`} stroke="#2A2030" strokeWidth={4} fill="none" transform={`translate(${t * 1.5} 0)`} />)}
    <Year t={t - 4} y="3700 BC" yy={240} c="#FFD0A0" s={110} />
    <Label t={t - 14} x={960} y={330} text="DENMARK" s={46} />
  </g>
);
export const G3: S = ({ t }) => (   // "A girl sits by the water, chewin'": close on her on a log, jaw working
  <g>
    <Lagoon t={t} id="g3" hz={520} boat={false} />
    <rect x={560} y={760} width={760} height={60} rx={30} fill="#3A2818" stroke="#1A1008" strokeWidth={5} />
    <Man who="lola" x={900} floor={900} t={t} s={1.5} pose={pSitChew(s(t), 138)} face="chew" look={[1, 0.1]} />
    <Glow x={1500} y={480} r={300} c="#FFB070" o={0.25} />
  </g>
);
export const G4: S = ({ t }) => (   // "a black lump of birch tar": macro, the lump turning in her fingers, tooth marks catch the light
  <g>
    <Bg id="g4" a="#3A2430" b="#120A0E" />
    <Glow x={960} y={480} r={500} c="#FF9A4A" o={0.25} />
    <g transform={`translate(960 520) rotate(${Math.sin(t * 0.05) * 8})`}>
      <path d="M -330 120 Q -300 40 -200 30 L -120 50 Q -90 80 -130 110 L -260 180 Z" fill="#14100E" stroke="#FFB070" strokeWidth={4} />
      <path d="M 330 120 Q 300 40 200 30 L 120 50 Q 90 80 130 110 L 260 180 Z" fill="#14100E" stroke="#FFB070" strokeWidth={4} />
      <Lump x={0} y={10} s={2.6} glow={t > 12 ? '#FFC870' : undefined} />
    </g>
    <Tag t={t - 6} x={960} y={190} text="BIRCH TAR" c={GOLD} s={60} />
  </g>
);
export const G5: S = ({ t }) => {   // "She's done with it. She spits it out": she stands, leans back, spits; the lump arcs out
  const sp = clamp((t - 18) / 18), fly = clamp((t - 30) / 22);
  return (
    <g>
      <Lagoon t={t} id="g5" hz={560} boat={false} />
      <Man who="lola" x={620} floor={880} t={t} s={1.3} pose={t < 18 ? pStand(s(t)) : pSpit(s(t), sp)} face={t < 26 ? 'chew' : 'happy'} look={[1, 0]} />
      {fly > 0 ? <Lump x={lerp(720, 1340, fly)} y={500 - Math.sin(fly * Math.PI) * 220 + fly * 330} s={0.35} rot={fly * 400} /> : null}
    </g>
  );
};
export const G6: S = ({ t }) => (   // "in the mud": the lump plops in, mud ripples close over it
  <g>
    <Bg id="g6" a="#4A3A40" b="#1A120E" />
    <path d="M -400 560 Q 960 500 2400 560 L 2400 1300 L -400 1300 Z" fill="#3A2A1E" />
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={random(`m${i}`) * 1920} cy={600 + random(`n${i}`) * 400} rx={30} ry={8} fill="#000" opacity={0.15} />)}
    <Lump x={960} y={lerp(300, 640, easeOut(clamp(t / 6))) + Math.max(0, t - 6) * 2.5} s={0.6} />
    {t > 6 ? [0, 1, 2].map((i) => <ellipse key={i} cx={960} cy={650} rx={60 + (t - 6) * 9 + i * 40} ry={16 + (t - 6) * 2 + i * 10} fill="none" stroke="#6A5440" strokeWidth={6} opacity={clamp(1 - (t - 6) / 24)} />) : null}
    {t > 5 && t < 22 ? Array.from({ length: 8 }, (_, i) => { const a = Math.PI + (i / 7) * Math.PI, k = (t - 5) / 17; return <circle key={i} cx={960 + Math.cos(a) * 160 * k} cy={640 + Math.sin(a) * 140 * k + 200 * k * k} r={12} fill="#4A3826" />; }) : null}
    <rect x={-400} y={650} width={2800} height={600} fill="#3A2A1E" opacity={clamp((t - 10) / 10)} />
  </g>
);
export const G7: S = ({ t }) => {   // "Thousands of years later": a cut-away of the ground, layers stack up over the lump, years race
  const k = easeOut(clamp(t / 60));
  const cols = ['#3A2A1E', '#4A3624', '#2E2218', '#5A4430', '#3A2C20', '#4A3A2A', '#2A2018'];
  return (
    <g>
      <Bg id="g7" a="#1A1A2A" b="#0A0A12" />
      {cols.map((c, i) => <rect key={i} x={-400} y={880 - (i + 1) * 70 * clamp(k * 7 - i)} width={2800} height={70 * clamp(k * 7 - i) + 2} fill={c} stroke="#00000040" strokeWidth={2} />)}
      <Lump x={960} y={920} s={0.5} glow="#FFB060" />
      <Count t={t} to={5700} dur={60} x={960} y={260} s={130} c={GOLD} post=" YEARS" />
    </g>
  );
};
export const G8: S = ({ t }) => {   // "scientists pull that same lump out of the ground": a modern dig, one lifts it with tweezers
  const lift = easeOut(clamp((t - 20) / 30));
  return (
    <g>
      <Back id="g8" t={t} top="#8AA0B0" mid="#D8D0C0" hz={460} lx={400} ly={200} lc="#FFF4E0" far={<Hills base={460} c="#7A8A7A" seed="g8" amp={50} />} />
      <rect x={-400} y={460} width={2800} height={800} fill="#6A5440" />
      <rect x={420} y={620} width={1100} height={400} fill="#4A3826" stroke="#2A1E14" strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={420 + (i + 1) * 220} y1={620} x2={420 + (i + 1) * 220} y2={1020} stroke="#F4EEDC" strokeWidth={3} />)}
      <line x1={420} y1={800} x2={1520} y2={800} stroke="#F4EEDC" strokeWidth={3} />
      {[[420, 620], [1520, 620]].map(([x, y], i) => <rect key={i} x={x - 8} y={y - 60} width={16} height={70} fill="#E8D8A0" />)}
      <Man who="sci" x={760} floor={880} t={t} s={1.1} pose={pKneel(s(t), 1)} face="happy" look={[1, 0.6]} dir={1} />
      <Man who="sciW" x={1260} floor={880} t={t} s={1.1} pose={pBend(s(t), 0.55 + 0.1 * Math.sin(t * 0.08))} face="shock" look={[-1, 0.6]} dir={-1} />
      <Lump x={1000} y={lerp(880, 760, lift)} s={0.35} glow={lift > 0.5 ? '#FFE08A' : undefined} />
      <line x1={1000} y1={lerp(860, 740, lift)} x2={900} y2={lerp(760, 690, lift)} stroke="#C8C8D0" strokeWidth={5} />
    </g>
  );
};
export const G9: S = ({ t }) => (   // "And in 2019": a lab bench, the lump in a glass dish under a lamp, a pipette lowers
  <g>
    <Bg id="g9" a="#1E2A38" b="#0A1018" />
    <rect x={-400} y={700} width={2800} height={600} fill="#2A3440" />
    <rect x={-400} y={700} width={2800} height={14} fill="#4A5A6A" />
    <Glow x={960} y={600} r={380} c="#BFE6FF" o={0.25} />
    <path d="M 760 360 L 820 300 L 1100 300 L 1160 360 Z" fill="#3A4450" stroke="#9AB0C0" strokeWidth={3} />
    <path d="M 800 360 L 1120 360 L 1240 700 L 680 700 Z" fill="#BFE6FF" opacity={0.08} />
    <ellipse cx={960} cy={690} rx={170} ry={26} fill="#BFE6FF" opacity={0.25} stroke="#E8F4FF" strokeWidth={4} />
    <Lump x={960} y={672} s={0.5} />
    <g transform={`translate(1060 ${lerp(380, 560, easeOut(clamp(t / 30)))})`}><rect x={-12} y={-160} width={24} height={150} fill="#E8F4FF" opacity={0.7} stroke="#9AB0C0" strokeWidth={3} /><path d="M -12 -10 L 0 30 L 12 -10 Z" fill="#E8F4FF" /><rect x={-20} y={-200} width={40} height={50} rx={10} fill="#3A6AC8" /></g>
    <CalPageMini t={t - 4} x={360} y={360} text="2019" />
  </g>
);
const CalPageMini: React.FC<{ t: number; x: number; y: number; text: string }> = ({ t, x, y, text }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(-4) scale(${popIn(t, 7)})`}><rect x={-150} y={-120} width={300} height={260} rx={10} fill="#F2EADA" stroke={INK} strokeWidth={6} /><rect x={-150} y={-120} width={300} height={70} rx={10} fill={RED} stroke={INK} strokeWidth={6} /><text y={70} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={96} fill={INK}>{text}</text></g>);
export const G10: S = ({ t }) => (   // "from that one little piece of gum": a monitor, DNA letters scrolling
  <g>
    <Bg id="g10" a="#0A141E" b="#04080C" />
    <Monitor x={960} y={460} s={1.35}>
      {Array.from({ length: 9 }, (_, r) => <text key={r} x={-250} y={-130 + r * 36} fontFamily="monospace" fontSize={28} fill={r === 4 ? PINK : SKY} opacity={0.85}>{Array.from({ length: 28 }, (_, i) => 'ACGT'[Math.floor(random(`d${r}${i}${Math.floor(t / 2)}`) * 4)]).join('')}</text>)}
    </Monitor>
    <Glow x={960} y={460} r={500} c={SKY} o={0.15} />
  </g>
);
export const G11: S = ({ t }) => (   // "they read her whole DNA": the helix spins up out of the lump in the dark
  <g>
    <Bg id="g11" a="#0E1A2A" b="#04080E" />
    <Glow x={960} y={500} r={460} c={SKY} o={0.22} />
    <Lump x={960} y={800} s={2.0} />
    <Helix x={960} y={720} t={t} h={600} k={easeOut(clamp(t / 24))} w={110} />
    <Motes t={t} seed="g11" c="#9AF0FF" />
  </g>
);
export const G12: S = ({ t }) => (   // "Every gene": the helix unspools into a wall of letters, stamp
  <g>
    <Fill c="#04080E" />
    {Array.from({ length: 22 }, (_, r) => <text key={r} x={-40 + ((t * (r % 2 ? 4 : -4)) % 120)} y={40 + r * 50} fontFamily="monospace" fontSize={38} fill={r % 5 === 2 ? PINK : SKY} opacity={0.18 + 0.4 * clamp(t / 10 - r * 0.03)}>{Array.from({ length: 60 }, (_, i) => 'ACGT'[Math.floor(random(`e${r}${i}`) * 4)]).join(' ')}</text>)}
    <Stamp t={t - 10} x={960} y={500} text="EVERY GENE" c={PINK} s={120} />
  </g>
);
export const G13: S = ({ t }) => (   // "Blue eyes": her portrait builds, the eyes fill in blue
  <g>
    <Bg id="g13" a="#1A2030" b="#0A0C14" />
    <Frame x={660} y={140} w={600} h={680} id="g13" c="#3A4A5A">
      <rect x={660} y={140} width={600} height={680} fill="#C8B8A8" />
      <path d="M 790 820 Q 800 600 960 580 Q 1120 600 1130 820 Z" fill="#5A4030" />
      <ellipse cx={960} cy={430} rx={150} ry={180} fill="#6A4A36" />
      <path d="M 800 400 Q 800 220 960 220 Q 1120 220 1120 400 Q 1140 560 1110 700 L 1080 450 Q 960 300 840 450 L 810 700 Q 780 560 800 400 Z" fill="#1E1410" />
      {[900, 1020].map((x) => <g key={x}><ellipse cx={x} cy={440} rx={30} ry={18} fill="#F4EEDC" /><circle cx={x} cy={440} r={14 * popIn(t - 6, 8)} fill="#3A8AE8" /><circle cx={x} cy={440} r={6} fill="#0A0A10" /></g>)}
      <path d="M 920 540 Q 960 556 1000 540" stroke="#3A2418" strokeWidth={6} fill="none" />
    </Frame>
    <Tag t={t - 8} x={1520} y={420} text="BLUE EYES" c="#5AB0FF" s={56} />
    <Arrow x1={1400} y1={430} x2={1060} y2={440} t={t - 10} c="#5AB0FF" />
  </g>
);
export const G14: S = ({ t }) => (   // "Dark skin. Dark hair": tags pin onto the printed portrait as it rolls out of a printer
  <g>
    <Bg id="g14" a="#20242E" b="#0C0E14" />
    <rect x={560} y={680} width={800} height={160} rx={20} fill="#D8D8DC" stroke={INK} strokeWidth={6} />
    <rect x={620} y={700} width={680} height={20} fill="#2A2A30" />
    <g transform={`translate(0 ${-lerp(0, 460, easeOut(clamp(t / 30)))})`}>
      <rect x={660} y={700} width={600} height={460} fill="#F2EADA" stroke="#8A8070" strokeWidth={3} />
      <ellipse cx={960} cy={900} rx={110} ry={130} fill="#6A4A36" />
      <path d="M 840 880 Q 840 740 960 740 Q 1080 740 1080 880 L 1070 1100 L 1040 920 Q 960 820 880 920 L 850 1100 Z" fill="#1E1410" />
    </g>
    <Tag t={t - 14} x={400} y={360} text="DARK SKIN" c="#D8A070" s={52} />
    <Tag t={t - 26} x={1520} y={300} text="DARK HAIR" c="#C8A890" s={52} />
  </g>
);
export const G15: S = ({ t }) => (   // "her last meal: duck and hazelnuts": a still life on a leaf
  <g>
    <Bg id="g15" a="#2A2A1E" b="#0E0E0A" />
    <Glow x={960} y={560} r={420} c="#FFD890" o={0.25} />
    <ellipse cx={960} cy={700} rx={520} ry={90} fill="#2A4A24" stroke="#1A2A14" strokeWidth={6} />
    <path d="M 450 700 L 1470 700" stroke="#1A2A14" strokeWidth={5} />
    <g transform={`translate(800 600) rotate(-14) scale(${popIn(t - 2, 7)})`}><path d="M -120 40 Q -140 -60 -40 -80 Q 80 -90 110 0 Q 110 60 20 70 Z" fill="#B8642A" stroke={INK} strokeWidth={5} /><rect x={90} y={-12} width={110} height={24} rx={12} fill="#F4EEDC" stroke={INK} strokeWidth={4} /><circle cx={204} cy={-10} r={16} fill="#F4EEDC" stroke={INK} strokeWidth={4} /><circle cx={204} cy={12} r={16} fill="#F4EEDC" stroke={INK} strokeWidth={4} /></g>
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${1120 + (i % 4) * 60} ${640 + Math.floor(i / 4) * 50}) scale(${popIn(t - 10 - i * 2, 6)})`}><ellipse rx={26} ry={22} fill="#8A5A2A" stroke={INK} strokeWidth={4} /><path d="M -22 -6 Q 0 -30 22 -6" fill="#5A3A1A" /></g>)}
    <Head t={t - 6} text="LAST MEAL" c={GOLD} y={200} s={84} />
    <Tag t={t - 4} x={740} y={420} text="DUCK" c={BONE} s={44} />
    <Tag t={t - 12} x={1220} y={420} text="HAZELNUTS" c={BONE} s={44} />
  </g>
);
export const G16: S = ({ t }) => (   // "They gave her a name. Lola.": a museum case, a name card slides in under the glass
  <g>
    <Bg id="g16" a="#1A1420" b="#08060A" />
    <Spot x={960} base={760} w={700} />
    <rect x={560} y={760} width={800} height={300} fill="#2A2430" stroke="#4A4050" strokeWidth={6} />
    <rect x={620} y={360} width={680} height={400} fill="#BFE6FF" opacity={0.08} stroke="#D8EEF8" strokeWidth={4} />
    <Lump x={960} y={640} s={1.1} glow="#FFD890" />
    <g transform={`translate(${lerp(1600, 960, easeOut(clamp((t - 6) / 16)))} 820)`}><rect x={-220} y={-50} width={440} height={110} rx={8} fill="#F2EADA" stroke={INK} strokeWidth={5} /><text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={80} fill={INK}>LOLA</text></g>
  </g>
);
export const G17: S = ({ t }) => (   // "No grave. No bones.": an empty hillside at dawn, wind in the grass
  <g>
    <Back id="g17" t={t} top="#3A4A6A" mid="#E8B890" hz={620} lx={1500} ly={560} lc="#FFD0A0" sun />
    <path d="M -400 700 Q 600 520 1200 600 Q 1700 660 2400 600 L 2400 1300 L -400 1300 Z" fill="#3A4A30" />
    {Array.from({ length: 60 }, (_, i) => { const x = random(`gr${i}`) * 1920, y = 640 + random(`gy${i}`) * 300; return <path key={i} d={`M ${x} ${y} q ${6 + Math.sin(t * 0.08 + i) * 8} -30 ${12 + Math.sin(t * 0.08 + i) * 14} -50`} stroke="#5A6A40" strokeWidth={4} fill="none" />; })}
    <Cross t={t - 8} x={700} y={420} s={0.9} /><Cross t={t - 18} x={1220} y={420} s={0.9} />
    <Label t={t - 8} x={700} y={300} text="NO GRAVE" s={40} /><Label t={t - 18} x={1220} y={300} text="NO BONES" s={40} />
  </g>
);
export const G18: S = ({ t }) => (   // "Nobody ever wrote her name down": a blank scroll unrolls, a quill hovers, nothing written
  <g>
    <Bg id="g18" a="#2A2018" b="#0E0A08" />
    <Glow x={960} y={500} r={460} c="#FFD890" o={0.2} />
    <rect x={460} y={360} width={1000 * easeOut(clamp(t / 18))} height={300} fill="#EADFC4" stroke="#8A7A5A" strokeWidth={4} />
    <rect x={430} y={340} width={50} height={340} rx={20} fill="#8A6038" stroke={INK} strokeWidth={4} />
    <g transform={`translate(${1100 + Math.sin(t * 0.1) * 30} ${380 + Math.cos(t * 0.13) * 14}) rotate(-35)`}><path d="M 0 0 Q 30 -160 10 -260 Q -40 -150 0 0 Z" fill="#F4EEDC" stroke={INK} strokeWidth={4} /><line x1={0} y1={0} x2={8} y2={-240} stroke={INK} strokeWidth={3} /></g>
    <Label t={t - 20} x={960} y={250} text="NAME: ?" s={44} />
  </g>
);
export const G19: S = ({ t }) => (   // "Just a piece of gum": the lump alone on black velvet, a spotlight
  <g>
    <Fill c="#06050A" />
    <Spot x={960} base={700} w={560} c="#FFF0D0" o={0.25} />
    <ellipse cx={960} cy={720} rx={300} ry={40} fill="#14101A" />
    <Lump x={960} y={660} s={1.3 + 0.1 * easeOut(clamp(t / 40))} glow="#FFC870" />
  </g>
);
export const G20: S = ({ t }) => (   // "That's for real!": a file photo of the lump, a stamp slams
  <g>
    <Bg id="g20" a="#2A2430" b="#0E0C12" />
    <g transform="translate(960 470) rotate(3)"><rect x={-420} y={-280} width={840} height={560} fill="#E8E0D0" stroke={INK} strokeWidth={6} /><rect x={-380} y={-240} width={500} height={420} fill="#3A3440" /><Lump x={-130} y={-30} s={1.6} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={160} y1={-200 + i * 60} x2={380} y2={-200 + i * 60} stroke="#8A8070" strokeWidth={8} />)}</g>
    <Stamp t={t - 4} x={960} y={500} text="THAT'S FOR REAL" c={RED} s={100} rot={-12} />
  </g>
);

// ---------------------------------------------------------------- the title and the line-up
export const G21: S = ({ t }) => (   // "So who invented chewing gum?": a giant pink bubble swells under a spotlight
  <g>
    <Bg id="g21" a="#2A1A2A" b="#0A060A" />
    <Spot x={960} base={860} w={700} />
    <rect x={740} y={820} width={440} height={50} rx={10} fill="#3A2A30" stroke={INK} strokeWidth={6} />
    <Pack x={960} y={770} s={1.1} />
    <PBubble x={960} y={520 - 40 * easeOut(clamp(t / 40))} r={60 + 210 * easeOut(clamp(t / 40))} />
    <Head t={t - 6} text="WHO INVENTED CHEWING GUM?" c={PINK} y={140} s={90} />
  </g>
);
export const G22: S = ({ t }) => {   // "Buddy, buckle up": red curtains part on a dark stage
  const k = easeOut(clamp(t / 30));
  return (
    <g>
      <Fill c="#0A0608" />
      <Spot x={960} base={860} w={800} o={0.15} />
      <rect x={-100} y={840} width={2120} height={300} fill="#2A1A14" />
      <rect x={760} y={800} width={400} height={44} rx={10} fill="#3A2A30" stroke={INK} strokeWidth={6} />
      <PBubble x={960} y={620} r={70 + 90 * easeOut(clamp((t - 14) / 30))} />
      <text x={960} y={650} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={130} fill="#FFF" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={clamp((t - 24) / 8)}>?</text>
      {[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * 1000 * k} 0)`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={d < 0 ? -1000 + i * 125 : i * 125} y={-20} width={125} height={880} fill={i % 2 ? '#8A1A22' : '#A82A30'} />)}</g>)}
      <rect x={-100} y={-20} width={2120} height={110} fill="#6A1018" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${i * 128} 90 q 64 50 128 0`} fill="#6A1018" />)}
    </g>
  );
};
/** A line-up card: a spotlit vignette with a number. */
const Lineup: React.FC<{ t: number; n: number; title: string; c?: string; children: React.ReactNode; id: string }> = ({ t, n, title, c = PINK, children, id }) => (
  <g>
    <Bg id={id} a="#1E1424" b="#08060A" />
    <Spot x={960} base={820} w={900} o={0.16} />
    {children}
    <g transform={`translate(300 260) scale(${popIn(t, 6)})`}><circle r={90} fill={c} stroke={INK} strokeWidth={8} /><text y={34} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={100} fill="#FFF">{n}</text></g>
    <T x={960} y={250} s={70} c={BONE} k={popIn(t - 3, 6)}>{title}</T>
  </g>
);
export const G23: S = ({ t }) => (   // "a Stone Age girl"
  <Lineup t={t} n={1} title="A STONE AGE GIRL" id="g23">
    <Man who="lola" x={960} floor={840} t={t} s={1.2} pose={pWave(s(t))} face="happy" />
    <Lump x={1200} y={760} s={0.4} />
  </Lineup>
);
export const G24: S = ({ t }) => (   // "a sultan's palace": domes and minarets at night, lanterns
  <Lineup t={t} n={2} title="A SULTAN'S PALACE" id="g24" c={GOLD}>
    <g transform="translate(960 820)">
      <rect x={-420} y={-260} width={840} height={260} fill="#2A1E30" stroke="#FFD27A" strokeWidth={3} />
      <path d="M -200 -260 Q -200 -480 0 -500 Q 200 -480 200 -260 Z" fill="#33243A" stroke="#FFD27A" strokeWidth={3} />
      <path d="M 0 -500 L 0 -560" stroke="#FFD27A" strokeWidth={6} /><circle cx={0} cy={-570} r={12} fill="#FFD27A" />
      {[-380, 380].map((x) => <g key={x}><rect x={x - 20} y={-560} width={40} height={300} fill="#2A1E30" stroke="#FFD27A" strokeWidth={3} /><path d={`M ${x - 26} -560 L ${x} -620 L ${x + 26} -560 Z`} fill="#33243A" /></g>)}
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-330 + i * 110} -40 L ${-330 + i * 110} -150 Q ${-300 + i * 110} -200 ${-270 + i * 110} -150 L ${-270 + i * 110} -40 Z`} fill="#FFD27A" opacity={0.55 + 0.1 * Math.sin(t * 0.2 + i)} />)}
    </g>
  </Lineup>
);
export const G25: S = ({ t }) => (   // "a general who threw a funeral for his own leg": he salutes a tiny coffin with a leg in it
  <Lineup t={t} n={3} title="A GENERAL AND HIS LEG" id="g25" c={GOLD}>
    <Man who="santa" x={760} floor={840} t={t} s={1.15} pose={pSalute2(s(t), clamp(t / 10))} face="sad" peg look={[1, 0.4]} />
    <Coffin x={1220} y={780} s={1.1} open={0.6} leg />
  </Lineup>
);
const pSalute2 = (sec: number, k: number) => { const p = pStand(sec); const e = backOut(k); p.ar = [lerp(0.08, 2.1, e), lerp(0.18, 2.4, e)]; return p; };
export const G26: S = ({ t }) => (   // "a guy who almost dumped the whole thing in a river": a man tips a wheelbarrow at the bank
  <Lineup t={t} n={4} title="A GUY AT THE RIVER" id="g26" c={SKY}>
    <rect x={1200} y={780} width={900} height={300} fill="#1A2A3A" />
    <Ripple t={t} y={800} c="#5A8AA8" />
    <Man who="adams" x={760} floor={840} t={t} s={1.15} pose={pPush(0)} face="worried" />
    <g transform={`translate(1000 790) rotate(${-10 * Math.sin(t * 0.08) - 10})`}><path d="M -120 -80 L 140 -80 L 110 0 L -90 0 Z" fill="#5A3A24" stroke={INK} strokeWidth={5} /><Wheel x={80} y={20} r={34} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-60 + i * 60} -100) scale(0.5)`}><path d="M -70 -40 L 50 -50 L 74 -26 L 70 40 L -60 46 Z" fill={CHICLE} stroke={INK} strokeWidth={4} /></g>)}</g>
  </Lineup>
);
export const G27: S = ({ t }) => (   // "a soap salesman": he pops open a case of soap bars
  <Lineup t={t} n={5} title="A SOAP SALESMAN" id="g27" c="#B8A8FF">
    <Man who="wrigley" x={720} floor={840} t={t} s={1.15} pose={pOffer(s(t), clamp(t / 10))} face="grin" />
    <g transform="translate(1100 700)"><rect x={-180} y={-60} width={360} height={120} rx={12} fill="#4A2E1C" stroke={INK} strokeWidth={6} /><rect x={-180} y={-60} width={360} height={30} fill="#6A4028" transform={`rotate(${-40 * easeOut(clamp(t / 12))} -180 -60)`} />{[0, 1, 2].map((i) => <Soap key={i} x={-110 + i * 110} y={-10 - 20 * popIn(t - 8 - i * 3, 6)} s={0.7} />)}</g>
  </Lineup>
);
export const G28: S = ({ t }) => (   // "an accountant who blew the first bubble": a bubble grows in front of him
  <Lineup t={t} n={6} title="AN ACCOUNTANT" id="g28" c={PINK}>
    <Man who="diemer" x={860} floor={840} t={t} s={1.15} pose={pStand(s(t))} face="neutral" look={[1, 0]} />
    <PBubble x={1000} y={480} r={30 + 120 * easeOut(clamp(t / 40))} />
  </Lineup>
);
export const G29: S = ({ t }) => (   // "Let's go.": a wooden START sign in a pine forest, the camera rushes past
  <g>
    <Back id="g29" t={t} top="#3A5A7A" mid="#E8D0A0" hz={640} lx={960} ly={500} lc="#FFE8B0" sun rays />
    {[120, 420, 1500, 1800].map((x, i) => <Tree key={x} x={x} base={900} s={1.3 + (i % 2) * 0.2} kind="pine" c="#1E3A24" />)}
    <path d="M 760 1100 L 900 640 L 1020 640 L 1160 1100 Z" fill="#6A5040" />
    <g transform={`translate(960 700) scale(${1 + t * 0.03})`}><rect x={-10} y={-20} width={20} height={200} fill="#5A3A20" /><rect x={-190} y={-150} width={380} height={130} rx={10} fill="#8A6038" stroke={INK} strokeWidth={6} /><text y={-62} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={72} fill="#F4EEDC">START</text></g>
  </g>
);
