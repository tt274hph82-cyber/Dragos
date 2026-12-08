import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Toon } from '../sil-kit';
import { Rig, walk, stand, mix } from '../rig-test/rig';
import {
  W, INK, EMBER, EMBER2, BONE, BONE2, TEAL, IRON, SCARF, WOOD, WOOD2, scr, clamp, lerp, ease, eout, popIn, since,
  Bg, Stars, Moon, Fog, Pine, Birch, Forest, Ground, Shadow, Glow, Embers, Title, Tag, Skull, Bone, BoneFence, Hut, Baba,
  Mortar, Pestle, Broom, Oven, Doll, Book, Candle, Ash,
} from './kit';

// "Baba Yaga" (Grimfolk dark legends): a native 9:16 story Short. Every shot shows what is being said; things appear on
// their spoken word with since(f, word). Night teal for the forest, ember orange for fire and skull eyes.

type S = React.FC<ShotProps>;
const GY = 1180;                       // ground line of the wide shots (captions sit on the dark ground below)
const gold = '#FFC870';

// ---------------------------------------------------------------- hook
export const S1: S = ({ t }) => (   // the hut on chicken legs strides at us through the night forest
  <g>
    <Bg id="1" />
    <Stars t={t} />
    <Moon x={760} y={560} r={150} />
    <Forest base={GY} t={t} seed="s1" />
    <Hut x={540 + Math.sin(t * 0.02) * 20} base={GY + 30} s={0.72 + t * 0.003} t={t} dist={t * 9} win={1} />
    <Fog y={GY - 20} t={t} o={0.45} />
    <Title t={t + 8} lines={['THE HOUSE', 'THAT WALKS']} y={330} size={112} kicker="SLAVIC LEGEND" />
  </g>
);
export const S2: S = ({ t }) => (   // worm's-eye: a giant chicken foot slams into the mud
  <g>
    <Bg id="2" top="#061826" bot="#2A5A6A" />
    <Moon x={300} y={420} r={90} />
    {[120, 420, 860].map((x, i) => <Pine key={i} x={x} base={1300} h={1100 + i * 80} c="#0C1C26" rim={TEAL} />)}
    <Ground y={1250} />
    <g transform={`translate(0 ${Math.max(0, 300 - t * 30)})`}>
      <Hut x={560} base={1290} s={1.55} t={t} dist={Math.min(t, 10) * 6 + 130} win={0.9} />
    </g>
    {t > 10 ? Array.from({ length: 12 }, (_, i) => { const a = Math.PI + (i / 11) * Math.PI, d = (t - 10) * 14; return <circle key={i} cx={560 + Math.cos(a) * d * 1.6} cy={1270 + Math.sin(a) * d * 0.6} r={Math.max(0, 12 - (t - 10) * 0.5)} fill="#2A2A22" />; }) : null}
  </g>
);
export const S3: S = ({ t, f }) => (   // side view: it steps over a fallen log, both legs clearly bird legs
  <g>
    <Bg id="3" top="#071622" bot="#244C5C" />
    <Stars t={t} n={40} />
    <Moon x={200} y={520} r={110} />
    <Forest base={GY} t={t} seed="s3" nearOn={false} birch />
    <rect x={180} y={GY - 40} width={720} height={60} rx={30} fill={WOOD2} stroke={INK} strokeWidth={6} />
    <Hut x={260 + t * 7} base={GY + 20} s={0.8} t={t} dist={t * 7 + 40} />
    <Tag t={since(f, 'chicken')} text="CHICKEN LEGS" x={540} y={560} />
  </g>
);
export const S4: S = ({ t, f }) => {   // over the shoulder of a lost traveller: the hut turns to face him
  const k = ease(clamp(since(f, 'turns') / 24));
  return (
    <g>
      <Bg id="4" top="#050E16" bot="#1A3A48" />
      <Moon x={820} y={420} r={80} />
      <Forest base={GY - 60} t={t} seed="s4" nearOn={false} />
      <g transform={`translate(560 ${GY - 40}) scale(${lerp(0.3, 1, k)} 1) translate(-560 ${-(GY - 40)})`}>
        <Hut x={560} base={GY - 40} s={0.62} t={t} win={k} />
      </g>
      <Toon x={250} feet={1560} t={t} s={1.6} flip={false} pose="cover" face="scared" kind="coat" hair="short" hat="cap" look={[0.9, -0.2]} rim={TEAL} />
    </g>
  );
};
export const S5: S = ({ t }) => (   // the door creaks open: firelight floods out
  <g>
    <Bg id="5" top="#050A10" bot="#14262E" />
    <g transform={`translate(540 ${GY + 200}) scale(${1.9 + t * 0.006}) translate(-650 ${-(GY + 200) + 140})`}>
      <Hut x={540} base={GY + 200} s={1} t={t} door={eout(t / 30)} legs={false} crouch={1} />
    </g>
    <Title t={t - 22} lines={['TOO LATE.']} y={430} size={120} />
  </g>
);

// ---------------------------------------------------------------- who she is
export const S6: S = ({ t }) => (   // reveal: Baba Yaga in her doorway, grinning
  <g>
    <Bg id="6" top="#120806" bot="#3A1A10" />
    <Glow x={540} y={760} r={520} o={0.5} />
    <rect x={240} y={330} width={600} height={1000} fill={EMBER} opacity={0.75} />
    <rect x={240} y={330} width={600} height={1000} fill={EMBER2} opacity={0.4} filter="url(#gsB24)" />
    <rect x={200} y={290} width={680} height={40} fill={WOOD} stroke={INK} strokeWidth={8} />
    {[200, 840].map((x) => <rect key={x} x={x} y={290} width={40} height={1100} fill={WOOD} stroke={INK} strokeWidth={8} />)}
    <rect x={-300} y={1300} width={1700} height={700} fill="#120806" />
    <Baba x={480} feet={1310 + Math.max(0, 30 - t * 2)} s={2.0} t={t} pose="claw" face="grin" rim={EMBER2} look={[0.2, 0.3]} />
    <Embers t={t} x={540} y={1300} n={22} spread={700} h={900} />
    <Title t={t - 18} lines={['BABA', 'YAGA']} y={300} size={130} />
  </g>
);
export const S7: S = ({ t }) => (   // low close: her skirt hem and the bone leg beside the good one
  <g>
    <Bg id="7" top="#0A0C10" bot="#22262C" />
    <Fog y={1200} t={t} o={0.35} />
    <rect x={-300} y={1300} width={1700} height={800} fill="#08080A" />
    <g transform={`translate(${560 - t * 1.5} 1330) scale(3.6)`}><Baba x={0} feet={0} t={t} face="grin" rim={TEAL} /></g>
    <Glow x={400} y={1100} r={260} c={TEAL} o={0.25} />
    <Tag t={t - 6} text="KOSTYANAYA NOGA" x={540} y={420} s={40} />
    <Tag t={t - 12} text="“BONE LEG”" x={540} y={510} s={52} c={EMBER2} />
  </g>
);
export const S8: S = ({ t }) => (   // a wooden village with an onion-dome church at dusk: Slavic lands
  <g>
    <Bg id="8" top="#1A1028" bot="#C86A3A" />
    <circle cx={540} cy={820} r={170} fill="#FFB060" opacity={0.85} />
    <Glow x={540} y={820} r={380} c="#FFB060" o={0.5} />
    {/* church */}
    <g transform="translate(540 1040)">
      <rect x={-90} y={-260} width={180} height={260} fill="#1C1018" />
      <rect x={-30} y={-380} width={60} height={130} fill="#1C1018" />
      <path d="M -50 -380 Q -60 -450 0 -500 Q 60 -450 50 -380 Z" fill="#1C1018" />
      <line x1={0} y1={-500} x2={0} y2={-560} stroke="#1C1018" strokeWidth={8} /><line x1={-20} y1={-540} x2={20} y2={-540} stroke="#1C1018" strokeWidth={8} />
      {[-1, 1].map((d) => <g key={d}><rect x={d * 140 - 30} y={-200} width={60} height={200} fill="#1C1018" /><path d={`M ${d * 140 - 40} -200 Q ${d * 140 - 46} -250 ${d * 140} -290 Q ${d * 140 + 46} -250 ${d * 140 + 40} -200 Z`} fill="#1C1018" /></g>)}
      {[-40, 40].map((x) => <rect key={x} x={x - 12} y={-200} width={24} height={40} fill={EMBER2} opacity={0.8} />)}
    </g>
    {[-60, 160, 820, 1020].map((x, i) => <g key={i} transform={`translate(${x} 1090)`}><rect x={-90} y={-130} width={180} height={130} fill="#140C12" /><path d="M -110 -130 L 0 -220 L 110 -130 Z" fill="#140C12" /><rect x={-30} y={-90} width={40} height={36} fill={EMBER2} opacity={0.7} /></g>)}
    <Fog y={1060} t={t} o={0.3} c="#FFC8A0" />
    <Ground y={1080} c="#0E080C" />
    <Title t={t - 4} lines={['SLAVIC', 'FOLKLORE']} y={400} size={104} kicker="EASTERN EUROPE" />
  </g>
);

// ---------------------------------------------------------------- her home
export const S9: S = ({ t, f }) => (   // ground level along the fence of bones
  <g>
    <Bg id="9" top="#04101A" bot="#1A4050" />
    <Moon x={820} y={480} r={100} />
    <Forest base={GY - 80} t={t} seed="s9" nearOn={false} />
    <g transform={`translate(${-t * 3} 0)`}>
      <BoneFence y={GY + 40} t={t} x0={60} n={9} dx={160} post={360} s={1.1} />
    </g>
    <Ground y={GY + 40} />
    <Tag t={since(f, 'bones')} text="HUMAN BONES" x={540} y={520} />
  </g>
);
export const S10: S = ({ t, f }) => {   // close on one skull on its post: the eyes ignite on "glowing"
  const g = clamp(since(f, 'glowing') / 10);
  return (
    <g>
      <Bg id="10" top="#030A10" bot="#0E2430" />
      <Fog y={900} t={t} o={0.3} />
      <Bone x1={540} y1={1700} x2={540} y2={940} w={60} />
      <Skull x={540} y={800} s={2.7 + t * 0.006} fire={g} t={t} rot={-4} />
      {g > 0 ? <Embers t={t} x={540} y={760} n={14} spread={260} h={500} /> : null}
    </g>
  );
};
export const S11: S = ({ t, f }) => (   // the classic witch on a broom, crossed out
  <g>
    <Bg id="11" top="#0E0A1E" bot="#3A2A5A" />
    <Moon x={540} y={760} r={260} />
    <g transform={`translate(${120 + t * 10} ${780 + Math.sin(t * 0.1) * 20}) rotate(-10)`}>
      <Broom x={0} y={40} rot={-80} s={1.1} />
      <Toon x={-10} feet={60} t={t} s={0.75} sit pose="hold" face="grin" kind="robe" hair="long" hat="tricorn" rim="#C9A2FF" />
      <path d="M -60 -330 L 0 -470 L 50 -330 Z" fill={INK} />
    </g>
    {since(f, 'broom') > 0 ? <g transform={`translate(540 780) scale(${popIn(since(f, 'broom'), 6)})`}>
      <path d="M -300 -300 L 300 300 M 300 -300 L -300 300" stroke="#000" strokeWidth={84} strokeLinecap="round" />
      <path d="M -300 -300 L 300 300 M 300 -300 L -300 300" stroke={EMBER} strokeWidth={60} strokeLinecap="round" />
    </g> : null}
    <Title t={t - 2} lines={['NO BROOM.']} y={330} size={100} />
  </g>
);
const Rider: React.FC<{ t: number; face?: 'grin' | 'angry' | 'hungry' }> = ({ t, face = 'grin' }) => (
  <Mortar x={0} y={0} s={1}>
    <Pestle x1={150} y1={-360} x2={300} y2={-40} />
    <g transform="translate(-50 -10)"><Baba x={0} feet={0} s={1.1} t={t} pose="ride" face={face} noLegs look={[0.8, 0]} /></g>
  </Mortar>
);
export const S12: S = ({ t }) => (   // she flies across the moon in her giant mortar
  <g>
    <Bg id="12" top="#030812" bot="#1A3448" />
    <Stars t={t} n={90} y1={1400} />
    <Moon x={540} y={760} r={330} />
    <g transform={`translate(${-220 + t * 19} ${980 - t * 4 + Math.sin(t * 0.12) * 16}) rotate(${-8 + Math.sin(t * 0.1) * 3}) scale(0.95)`}>
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -170 ${-200 + i * 40} l ${-140 - i * 30} ${10}`} stroke={TEAL} strokeWidth={5} opacity={0.5} strokeLinecap="round" />)}
      <Rider t={t} />
    </g>
    <Forest base={1400} t={t} seed="s12" nearOn={false} />
    <Tag t={t - 6} text="A GIANT MORTAR" x={540} y={420} />
  </g>
);
export const S13: S = ({ t }) => (   // low angle, close: she rows the sky with the pestle, wind streaks
  <g>
    <Bg id="13" top="#06121E" bot="#2A5468" />
    <Stars t={t} n={50} />
    {Array.from({ length: 22 }, (_, i) => { const y = random(`w13${i}`) * 1800, x = ((random(`wx${i}`) * 1400 - t * 60) % 1400 + 1400) % 1400 - 200; return <line key={i} x1={x} y1={y} x2={x + 220} y2={y} stroke="#BFE8F6" strokeWidth={3} opacity={0.4} />; })}
    <g transform={`translate(470 ${1120 + Math.sin(t * 0.15) * 14}) rotate(${-6 + Math.sin(t * 0.2) * 5}) scale(1.75)`}><Rider t={t} face="angry" /></g>
    <Tag t={t - 6} text="STEERS WITH THE PESTLE" x={540} y={420} s={40} />
  </g>
);
export const S14: S = ({ t }) => {   // behind the mortar: the broom sweeps the tracks out of the snow
  const sx = 200 + t * 10;
  return (
    <g>
      <Bg id="14" top="#0C1A26" bot="#6A8A9A" />
      <Forest base={980} t={t} seed="s14" nearOn={false} far="#4A6A7A" mid="#22404E" />
      <rect x={-300} y={980} width={1700} height={1000} fill="#C8D6DC" />
      {/* footprints in the snow that vanish behind the broom */}
      {Array.from({ length: 10 }, (_, i) => { const x = 60 + i * 110; return x > sx - 60 ? null : <g key={i} opacity={clamp((sx - 60 - x) / 200) > 0.5 ? 0 : 1}><ellipse cx={x} cy={1120 + (i % 2) * 40} rx={30} ry={14} fill="#8A9CA6" /></g>; })}
      {Array.from({ length: 10 }, (_, i) => { const x = 60 + i * 110; return x < sx ? <ellipse key={`p${i}`} cx={x} cy={1120 + (i % 2) * 40} rx={30} ry={14} fill="#8A9CA6" opacity={clamp(1 - (sx - x) / 180)} /> : null; })}
      <g transform={`translate(${sx} 1110) rotate(-60)`}><Broom x={0} y={0} s={1.2} rot={Math.sin(t * 0.6) * 12} /></g>
      <g opacity={0.6} filter="url(#gsB6)">{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={sx - 80 - i * 18 + Math.sin(t * 0.5 + i) * 10} cy={1150 - (i % 4) * 20} r={10 + i} fill="#FFF" />)}</g>
      <g transform={`translate(${Math.min(sx + 300, 820)} ${800 - Math.sin(t * 0.1) * 10}) scale(0.62)`}><Rider t={t} /></g>
      <Tag t={t - 10} text="NO TRACKS" x={540} y={460} />
    </g>
  );
};

// ---------------------------------------------------------------- what she is like
export const S15: S = ({ t }) => (   // extreme close on the grin: iron teeth glint
  <g>
    <Bg id="15" top="#0C0606" bot="#2A1010" />
    <Glow x={540} y={900} r={460} c={EMBER} o={0.3} />
    <g transform={`translate(540 860) scale(${5.6 + t * 0.012}) translate(-136 372)`}>
      <Baba x={0} feet={0} t={t} face="grin" rim={EMBER2} look={[0.3, 0.5]} />
    </g>
    {[0, 1].map((i) => { const k = ((t - 8 - i * 9) / 10); return k > 0 && k < 1 ? <g key={i} transform={`translate(${420 + i * 200} ${1010 + i * 20}) scale(${Math.sin(k * Math.PI)}) rotate(${k * 90})`} style={scr}><path d="M 0 -60 L 10 -10 L 60 0 L 10 10 L 0 60 L -10 10 L -60 0 L -10 -10 Z" fill="#FFF" /></g> : null; })}
    <Tag t={t - 4} text="IRON TEETH" x={540} y={420} c={IRON} />
  </g>
);
const Izba: React.FC<{ t: number; id: string }> = ({ t, id }) => (   // inside her hut: log walls, beams, firelight
  <g>
    <Bg id={id} top="#140A06" bot="#3A2010" />
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-300} y={i * 90} width={1700} height={80} rx={40} fill="#2A180C" stroke="#120A04" strokeWidth={6} />)}
    <rect x={-300} y={220} width={1700} height={70} fill="#1A0E06" stroke="#000" strokeWidth={6} />
    {[[90, 240], [920, 240]].map(([x, y], i) => <g key={i}><line x1={x} y1={y + 70} x2={x} y2={y + 160} stroke="#000" strokeWidth={3} /><path d={`M ${x - 20} ${y + 160} q 20 40 40 0 z`} fill="#3A2A1A" /></g>)}
    <rect x={-300} y={1250} width={1700} height={800} fill="#120A06" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-300 + i * 220} y1={1250} x2={-500 + i * 260} y2={2000} stroke="#000" strokeWidth={5} />)}
    <Glow x={200} y={1000} r={500} c={EMBER} o={0.25 + 0.05 * Math.sin(t * 0.7)} />
  </g>
);
export const S16: S = ({ t }) => {   // her nose grows until it scrapes the ceiling beam
  const k = eout(t / 22);
  return (
    <g>
      <Izba t={t} id="16" />
      <g transform="translate(330 1420) scale(2.5)"><Baba x={0} feet={0} t={t} face="smug" rim={EMBER2} look={[0.7, -0.9]} nose={k} /></g>
      {k > 0.9 ? Array.from({ length: 10 }, (_, i) => <circle key={i} cx={720 + Math.sin(t * 0.4 + i) * 50} cy={300 + ((t * 4 + i * 26) % 200)} r={5} fill="#8A7050" />) : null}
      <Tag t={t - 14} text="SCRAAAPE" x={760} y={440} s={40} />
    </g>
  );
};
export const S17: S = ({ t }) => (   // she stirs a cauldron and licks her lips: always hungry
  <g>
    <Izba t={t} id="17" />
    <g transform="translate(700 1240)">
      <Glow x={0} y={0} r={260} c={EMBER} o={0.5} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-100 + i * 34} 40 Q ${-110 + i * 34 + Math.sin(t * 0.5 + i) * 12} -20 ${-90 + i * 34} -60`} stroke={EMBER} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />)}
      <path d="M -190 -230 Q -200 -40 0 -20 Q 200 -40 190 -230 Z" fill="#1A1A1E" stroke={INK} strokeWidth={10} />
      <ellipse cx={0} cy={-230} rx={190} ry={36} fill="#3A4A2A" stroke={INK} strokeWidth={8} />
      <g opacity={0.5} filter="url(#gsB12)">{[0, 1, 2].map((i) => { const k = ((t * 0.015 + i / 3) % 1); return <circle key={i} cx={Math.sin(k * 6 + i) * 60} cy={-260 - k * 400} r={40 + k * 60} fill="#B8C4A8" opacity={1 - k} />; })}</g>
      {[0, 1, 2].map((i) => <circle key={`b${i}`} cx={-60 + i * 60} cy={-236} r={8 + 6 * Math.abs(Math.sin(t * 0.3 + i))} fill="#5A6A3A" />)}
    </g>
    <g transform="translate(260 1300) scale(1.9)"><Baba x={0} feet={0} t={t} pose="stir" face="hungry" rim={EMBER2} look={[0.9, 0.3]} /></g>
    <Tag t={t - 14} text="ALWAYS HUNGRY" x={540} y={430} />
  </g>
);
export const S18: S = ({ t }) => (   // the old tales: a book of folk tales opens by candlelight
  <g>
    <Bg id="18" top="#0A0604" bot="#24140A" />
    <rect x={-300} y={1050} width={1700} height={900} fill="#2A180C" />
    <Candle x={880} y={1010} t={t} s={1.1} />
    <Book x={500} y={1100} s={1.05 + t * 0.002} t={t} page={clamp(1 - t / 16)} text="Baba Yaga" />
    <Title t={t - 6} lines={['THE OLD', 'TALES']} y={400} size={100} />
  </g>
);
export const S19: S = ({ t }) => (   // two lost children in the dark woods, holding hands
  <g>
    <Bg id="19" top="#030A10" bot="#16303C" />
    <Forest base={GY} t={t} seed="s19" birch />
    <Fog y={GY - 30} t={t} o={0.5} />
    <Toon x={440 + t * 1.2} feet={GY + 60} t={t} s={1.0} pose="hold" face="scared" kind="tunic" hair="short" look={[-0.8, -0.3]} rim={TEAL} seed="k1" />
    <Toon x={600 + t * 1.2} feet={GY + 60} t={t} s={0.85} flip pose="cover" face="worried" kind="dress" hair="long" look={[0.8, -0.3]} rim={TEAL} seed="k2" />
    {/* eyes watching from the trees */}
    {[[150, 760], [930, 700], [860, 980]].map(([x, y], i) => ((t + i * 13) % 50) > 4 ? <g key={i}>{[-14, 14].map((d) => <ellipse key={d} cx={x + d} cy={y} rx={7} ry={5} fill={EMBER} />)}</g> : null)}
  </g>
);
export const S20: S = ({ t }) => {   // close: a small fist knocks on her door
  const knock = [6, 16, 26].some((k) => t >= k && t < k + 4);
  return (
    <g>
      <Bg id="20" top="#0A0806" bot="#1A140E" />
      <rect x={140} y={200} width={800} height={1500} fill="#4A2E1A" stroke={INK} strokeWidth={12} />
      {[300, 540, 780].map((x) => <line key={x} x1={x} y1={210} x2={x} y2={1700} stroke={INK} strokeWidth={8} />)}
      {[[300, 500], [780, 500], [300, 1200], [780, 1200]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={IRON} stroke={INK} strokeWidth={4} />)}
      <Skull x={540} y={430} s={0.9} t={t} fire={0.4} />
      <g transform={`translate(${knock ? 600 : 640} 880) rotate(-10)`}>
        <path d="M 0 0 L 500 40" stroke={TEAL} strokeWidth={96} strokeLinecap="round" opacity={0.6} />
        <path d="M 0 0 L 500 40" stroke={INK} strokeWidth={88} strokeLinecap="round" />
        <circle cx={0} cy={0} r={74} fill={INK} stroke={TEAL} strokeWidth={4} />
        {[-36, -12, 12, 36].map((y) => <path key={y} d={`M -40 ${y} q -26 0 -26 14`} stroke="#22262E" strokeWidth={6} fill="none" />)}
      </g>
      {knock ? <text x={330} y={760} fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={BONE} stroke="#000" strokeWidth={12} paintOrder="stroke" transform="rotate(-8 330 760)">KNOCK</text> : null}
    </g>
  );
};
export const S21: S = ({ t }) => (   // the oven's glowing mouth; a small shoe left on the floor
  <g>
    <Izba t={t} id="21" />
    <Oven x={540} base={1260} s={1.25 + t * 0.003} t={t} />
    <g transform="translate(250 1320) rotate(-12)">
      <path d="M -60 0 Q -64 -40 -30 -46 L 10 -46 Q 50 -30 70 -10 L 70 4 Z" fill="#5A3A22" stroke={INK} strokeWidth={6} />
      <path d="M -40 -30 L 30 -30" stroke="#3A2416" strokeWidth={4} />
    </g>
    <Embers t={t} x={540} y={1000} n={20} spread={300} h={700} />
    <Tag t={t - 10} text="THE OVEN" x={540} y={400} />
  </g>
);

// ---------------------------------------------------------------- the twist
export const S22: S = ({ t }) => (   // lightning crack over the hut: "here's the twist"
  <g>
    <Bg id="22" top="#020408" bot="#0E1A24" />
    {t < 8 ? <rect x={-300} y={-300} width={1700} height={2500} fill="#DDEEFF" opacity={0.6 * (1 - t / 8)} /> : null}
    <path d="M 700 0 L 620 300 L 690 320 L 560 640 L 640 650 L 480 980" stroke="#FFF" strokeWidth={14} fill="none" opacity={t < 14 ? 1 - t / 14 : 0} filter="url(#gsGlow)" />
    <Hut x={540} base={GY + 60} s={0.7} t={t} win={1} />
    <Ground y={GY + 60} />
    <Title t={t} lines={["BUT HERE'S", 'THE TWIST']} y={380} size={100} />
  </g>
);
export const S23: S = ({ t }) => {   // a small figure walks out of her gate toward the sunrise: alive
  const d = t * 3.2;
  return (
    <g>
      <Bg id="23" top="#1A2A4A" bot="#F2A65A" />
      <circle cx={760} cy={1080} r={200} fill="#FFD890" />
      <Glow x={760} y={1080} r={520} c="#FFC870" o={0.6} />
      <g opacity={0.9}>{Array.from({ length: 10 }, (_, i) => <Pine key={i} x={i * 120 - 40} base={1120} h={420 + (i % 3) * 120} c="#2A2030" />)}</g>
      <Ground y={1120} c="#120E14" />
      <BoneFence y={1150} t={t} x0={-40} n={3} dx={160} post={260} s={0.8} />
      <Rig t={t / 30} x={360 + d} floor={1200} pose={walk(d)} s={0.95} dir={1} face="neutral" look={[1, -0.3]} rim={gold} seed="v1" />
      <Title t={t - 6} lines={['ALIVE.']} y={400} size={120} color="#FFC870" />
    </g>
  );
};
const Vasi: React.FC<{ x: number; feet: number; t: number; s?: number; flip?: boolean; pose?: 'stand' | 'talk' | 'raise' | 'point' | 'shock' | 'cover' | 'hold' | 'lap'; face?: 'neutral' | 'happy' | 'worried' | 'scared' | 'sad' | 'sleep' | 'shock' | 'talk'; look?: [number, number]; rim?: string; hold?: React.ReactNode; sit?: boolean }> = (p) => (
  <Toon {...p} kind="dress" hair="long" seed="vasi" rim={p.rim ?? gold} />
);
export const S24: S = ({ t }) => (   // Vasilisa: portrait in her cottage window light
  <g>
    <Bg id="24" top="#1A1210" bot="#5A3A24" />
    <rect x={620} y={300} width={360} height={460} fill="#FFD890" opacity={0.75} />
    <path d="M 800 300 V 760 M 620 530 H 980" stroke="#2A1A10" strokeWidth={18} />
    <Glow x={800} y={530} r={420} c="#FFD890" o={0.45} />
    <rect x={-300} y={1300} width={1700} height={800} fill="#1A100A" />
    <Vasi x={500} feet={1520} t={t} s={2.1} pose="lap" face="neutral" look={[0.7, -0.2]} />
    <Tag t={t - 4} text="VASILISA" x={540} y={420} s={60} c={gold} />
  </g>
);
export const S25: S = ({ t }) => (   // the cruel stepmother points at the door; her two daughters smirk
  <g>
    <Bg id="25" top="#140A0A" bot="#3A1A16" />
    <rect x={-300} y={1250} width={1700} height={800} fill="#140A08" />
    <rect x={80} y={420} width={220} height={830} fill="#050304" stroke="#3A2416" strokeWidth={14} />
    <Toon x={720} feet={1300} t={t} s={1.35} flip pose="point" face="angry" kind="dress" hair="bun" rim={EMBER} seed="sm" look={[-0.9, 0]} />
    <Toon x={930} feet={1300} t={t} s={1.05} flip pose="cross" face="smug" kind="dress" hair="long" rim={EMBER} seed="d1" look={[-0.9, 0]} />
    <Toon x={1050} feet={1310} t={t} s={1.0} flip pose="cover" face="laugh" kind="dress" hair="bun" rim={EMBER} seed="d2" look={[-0.9, 0]} />
    <Vasi x={360} feet={1300} t={t} s={1.1} pose="hold" face="sad" look={[0.8, -0.2]} />
    <Tag t={t - 4} text="THE STEPMOTHER" x={720} y={420} />
  </g>
);
export const S26: S = ({ t, f }) => (   // every flame in the house is out: go fetch fire
  <g>
    <Bg id="26" top="#050406" bot="#140E10" />
    <rect x={-300} y={1150} width={1700} height={900} fill="#0A0606" />
    <Candle x={540} y={1150} t={t} s={2.4} out={clamp(since(f, 'fire') / 18 + 0.0)} />
    <Title t={since(f, 'fire') + 4} lines={['FETCH', 'FIRE']} y={380} size={110} />
  </g>
);
export const S27: S = ({ t }) => {   // she walks alone through the forest toward the glowing skulls
  const d = t * 2.6;
  return (
    <g>
      <Bg id="27" top="#030A12" bot="#183444" />
      <Moon x={260} y={480} r={90} />
      <Forest base={GY - 40} t={t} seed="s27" />
      <BoneFence y={GY - 20} t={t} x0={700} n={4} dx={120} post={250} s={0.7} fire={1} />
      <Glow x={880} y={GY - 260} r={300} c={EMBER} o={0.4} />
      <Rig t={t / 30} x={160 + d} floor={GY + 60} pose={walk(d)} s={1.15} dir={1} face="worried" look={[1, -0.2]} rim={gold} seed="v2" />
      <Fog y={GY} t={t} o={0.4} />
    </g>
  );
};

// ---------------------------------------------------------------- the chores
export const S28: S = ({ t }) => (   // the witch points: impossible chores
  <g>
    <Izba t={t} id="28" />
    <g transform="translate(230 1360) scale(2.0)"><Baba x={0} feet={0} t={t} pose="point" face="angry" rim={EMBER2} look={[1, 0]} /></g>
    <Vasi x={880} feet={1380} t={t} s={1.3} flip pose="shock" face="scared" look={[-0.9, -0.3]} />
    <Title t={t - 18} lines={['IMPOSSIBLE', 'CHORES']} y={380} size={96} />
  </g>
);
export const S29: S = ({ t }) => (   // top-down: poppy seeds picked out of a heap of dirt into a bowl
  <g>
    <rect x={-300} y={-300} width={1700} height={2500} fill="#3A2614" />
    {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-300} y1={i * 150} x2={1400} y2={i * 150 + 40} stroke="#2A1A0C" strokeWidth={8} />)}
    <ellipse cx={420} cy={860} rx={330} ry={250} fill="#4A3A26" />
    {Array.from({ length: 260 }, (_, i) => { const a = random(`p${i}`) * 6.28, r = Math.sqrt(random(`pr${i}`)) * 300; return <circle key={i} cx={420 + Math.cos(a) * r} cy={860 + Math.sin(a) * r * 0.75} r={i % 3 ? 5 : 3.5} fill={i % 3 ? '#2A1E14' : '#0A0A10'} />; })}
    <g transform="translate(800 1000)">
      <ellipse cx={0} cy={0} rx={190} ry={140} fill={WOOD} stroke={INK} strokeWidth={10} />
      <ellipse cx={0} cy={0} rx={150} ry={106} fill="#2A1A0C" />
      {Array.from({ length: Math.floor(t * 2.4) }, (_, i) => <circle key={i} cx={(random(`bs${i}`) - 0.5) * 220} cy={(random(`bt${i}`) - 0.5) * 150} r={4} fill="#0A0A10" />)}
    </g>
    {/* tweezing fingers */}
    <g transform={`translate(${560 + Math.sin(t * 0.35) * 120} ${900 + Math.cos(t * 0.35) * 40})`}>
      <path d="M 0 0 L 60 -360" stroke={gold} strokeWidth={66} strokeLinecap="round" opacity={0.6} />
      <path d="M 0 0 L 60 -360" stroke={INK} strokeWidth={58} strokeLinecap="round" />
      <path d="M -10 -10 q -20 20 0 34 M 12 -6 q 20 20 0 34" stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
    </g>
    <Tag t={t - 4} text="POPPY SEEDS ↔ DIRT" x={540} y={420} s={44} />
  </g>
);
export const S30: S = ({ t }) => (   // she sweeps the hut, a cloud of dust
  <g>
    <Izba t={t} id="30" />
    <Vasi x={500} feet={1340} t={t} s={1.5} pose="hold" face="worried" look={[0.6, 0.6]} />
    <g transform={`translate(${620 + Math.sin(t * 0.5) * 40} 1100) rotate(${-30 + Math.sin(t * 0.5) * 18})`}><Broom x={0} y={0} s={1.1} /></g>
    <g opacity={0.5} filter="url(#gsB12)">{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={720 + i * 30 + Math.sin(t * 0.2 + i) * 30} cy={1300 - (i % 5) * 40 - t * 1.2} r={30 + i * 3} fill="#9A8A70" />)}</g>
    <Tag t={t - 2} text="CLEAN IT ALL" x={540} y={420} />
  </g>
);
export const S31: S = ({ t }) => (   // a long table with ten steaming bowls: cook for ten men
  <g>
    <Izba t={t} id="31" />
    <path d="M -100 1050 L 1180 1050 L 1260 1250 L -180 1250 Z" fill={WOOD} stroke={INK} strokeWidth={10} />
    {Array.from({ length: 10 }, (_, i) => { const row = i % 2, x = 60 + Math.floor(i / 2) * 230 + row * 110, y = row ? 1180 : 1090, k = popIn(t - i * 2.4, 5); return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M -70 -20 Q -70 40 0 44 Q 70 40 70 -20 Z" fill="#8E8778" stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={-20} rx={70} ry={16} fill="#C89A5A" stroke={INK} strokeWidth={5} />
      <path d={`M -20 -40 q 10 -30 0 -60 M 20 -40 q 10 -30 0 -60`} stroke="#DDD" strokeWidth={6} fill="none" opacity={0.5} />
    </g>; })}
    <Title t={t - 6} lines={['FOR TEN', 'MEN']} y={400} size={104} />
  </g>
);
export const S32: S = ({ t }) => (   // all done: three checks, Vasilisa asleep at dawn
  <g>
    <Bg id="32" top="#2A2A44" bot="#C88A5A" />
    <rect x={-300} y={1200} width={1700} height={800} fill="#1A1210" />
    <Vasi x={540} feet={1260} t={t} s={1.5} sit pose="lap" face="sleep" />
    {['SEEDS', 'HUT', 'FOOD'].map((w, i) => { const k = popIn(t - 3 - i * 6, 5); return <g key={w} transform={`translate(${220 + i * 320} 470) scale(${k})`}>
      <circle r={70} fill={INK} stroke={gold} strokeWidth={6} />
      <path d="M -32 0 L -8 26 L 36 -26" stroke={gold} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text y={124} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={BONE} stroke="#000" strokeWidth={8} paintOrder="stroke">{w}</text>
    </g>; })}
  </g>
);
export const S33: S = ({ t }) => (   // the tiny magic doll in her palm, eyes glowing
  <g>
    <Bg id="33" top="#0A0812" bot="#2A1E34" />
    <g transform="translate(540 1250)">
      <path d="M -360 200 Q -380 -40 -200 -60 L 200 -60 Q 380 -40 360 200 Z" fill={INK} stroke={gold} strokeWidth={5} />
      {[-150, -60, 30, 120].map((x, i) => <path key={i} d={`M ${x} -50 q 20 -60 ${10 + i * 6} -110`} stroke={INK} strokeWidth={56} strokeLinecap="round" fill="none" />)}
    </g>
    <Doll x={540} y={1180} s={2.6} glow={clamp(t / 12)} t={t} />
    <Tag t={t - 8} text="A MAGIC DOLL" x={540} y={420} c={EMBER2} />
  </g>
);
export const S34: S = ({ t }) => (   // the ghost of her mother, a pale figure in the moonlight
  <g>
    <Bg id="34" top="#040A14" bot="#1E3448" />
    <Moon x={540} y={560} r={170} />
    <Forest base={1200} t={t} seed="s34" nearOn={false} birch />
    <g opacity={0.6 + 0.1 * Math.sin(t * 0.2)} style={{ filter: 'invert(0.9) blur(1.5px)' }}>
      <Toon x={540} feet={1180 - Math.sin(t * 0.08) * 16} t={t} s={1.5} pose="hold" face="happy" kind="dress" hair="long" hat="hood" rim="#DFF4FF" seed="ma" look={[0, 0.4]} hold={<Doll x={0} y={20} s={0.35} t={t} glow={1} />} />
    </g>
    <Glow x={540} y={900} r={360} c="#DFF4FF" o={0.25} />
    <path d="M 500 1240 L 500 1120 M 460 1160 L 540 1160" stroke="#2A3A48" strokeWidth={18} />
    <Tag t={t - 4} text="FROM HER DEAD MOTHER" x={540} y={400} s={40} />
  </g>
);

// ---------------------------------------------------------------- the skull lantern
export const S35: S = ({ t }) => (   // at the gate at dawn, the witch nods: a deal is a deal
  <g>
    <Bg id="35" top="#2A2440" bot="#D8906A" />
    <Glow x={540} y={1100} r={500} c="#FFC890" o={0.4} />
    <Ground y={1250} c="#140E14" />
    <BoneFence y={1260} t={t} x0={-20} n={8} dx={160} post={280} s={0.85} />
    <g transform={`translate(330 1300) scale(1.6) rotate(${Math.sin(t * 0.25) * 3})`}><Baba x={0} feet={0} t={t} face="smug" rim="#FFC890" look={[1, 0.1]} /></g>
    <Vasi x={820} feet={1300} t={t} s={1.2} flip pose="hold" face="worried" look={[-0.9, -0.2]} />
    <Tag t={t - 6} text="SHE KEPT HER WORD" x={540} y={420} />
  </g>
);
export const S36: S = ({ t, f }) => (   // she hands over a skull on a stick; its eyes ignite on "fire"
  <g>
    <Bg id="36" top="#08060C" bot="#24161C" />
    <g transform="translate(180 1450) scale(2.3)"><Baba x={0} feet={0} t={t} pose="give" face="grin" rim={EMBER2} look={[1, 0]} /></g>
    <line x1={720} y1={1500} x2={720} y2={900} stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <line x1={720} y1={1500} x2={720} y2={900} stroke="#6A4A2A" strokeWidth={18} />
    <Skull x={720} y={800} s={1.7} t={t} fire={clamp(since(f, 'fire') / 10)} />
    {since(f, 'fire') > 0 ? <Embers t={t} x={720} y={760} n={14} spread={200} h={500} /> : null}
  </g>
);
export const S37: S = ({ t }) => {   // she carries the burning skull home through the night forest
  const d = t * 3.0;
  return (
    <g>
      <Bg id="37" top="#03060C" bot="#10202A" />
      <Forest base={GY} t={t} seed="s37" />
      <Glow x={300 + d + 160} y={GY - 350} r={460} c={EMBER} o={0.45} />
      <path d={`M ${300 + d + 160} ${GY - 350} L ${300 + d + 560} ${GY + 40} L ${300 + d + 160} ${GY + 80} Z`} fill={EMBER} opacity={0.18} filter="url(#gsB24)" style={scr} />
      <Rig t={t / 30} x={300 + d} floor={GY + 60} pose={walk(d)} s={1.15} dir={1} face="neutral" look={[1, 0]} rim={EMBER2} seed="v3" />
      <line x1={300 + d + 60} y1={GY - 170} x2={300 + d + 150} y2={GY - 300} stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <line x1={300 + d + 60} y1={GY - 170} x2={300 + d + 150} y2={GY - 300} stroke="#6A4A2A" strokeWidth={9} />
      <Skull x={300 + d + 160} y={GY - 350} s={0.55} t={t} fire={1} />
    </g>
  );
};
export const S38: S = ({ t, f }) => (   // the skull's burning stare locks on the stepmother and her daughters
  <g>
    <Bg id="38" top="#0E0606" bot="#2A100C" />
    <rect x={-300} y={1250} width={1700} height={800} fill="#100606" />
    <Skull x={200} y={620} s={1.3} t={t} fire={1} beam={0} />
    <g style={scr} opacity={clamp(since(f, 'stared') / 8)} filter="url(#gsB12)">
      {[-1, 1].map((d) => <path key={d} d={`M ${200 + d * 30} ${600} L 1180 ${900 + d * 160} L 1180 ${1180 + d * 160} Z`} fill={EMBER} opacity={0.4} />)}
    </g>
    <Toon x={620} feet={1300} t={t} s={1.3} flip pose="shock" face="scared" kind="dress" hair="bun" rim={EMBER} seed="sm" look={[-1, -0.4]} />
    <Toon x={820} feet={1300} t={t} s={1.05} flip pose="cover" face="scared" kind="dress" hair="long" rim={EMBER} seed="d1" look={[-1, -0.4]} />
    <Toon x={980} feet={1310} t={t} s={1.0} flip pose="shock" face="shock" kind="dress" hair="bun" rim={EMBER} seed="d2" look={[-1, -0.4]} />
  </g>
);
export const S39: S = ({ t, f }) => {   // they crumble to ash and embers
  const k = clamp(since(f, 'burned') / 28);
  return (
    <g>
      <Bg id="39" top="#1A0604" bot="#5A1A0C" />
      <Glow x={540} y={900} r={600} c={EMBER} o={0.5} />
      <rect x={-300} y={1250} width={1700} height={800} fill="#100404" />
      <g opacity={1 - k}>
        <Toon x={360} feet={1300} t={t} s={1.3} flip pose="shock" face="scared" kind="dress" hair="bun" rim={EMBER} seed="sm" look={[-1, -0.4]} />
        <Toon x={580} feet={1300} t={t} s={1.05} flip pose="cover" face="scared" kind="dress" hair="long" rim={EMBER} seed="d1" look={[-1, -0.4]} />
        <Toon x={760} feet={1310} t={t} s={1.0} flip pose="shock" face="shock" kind="dress" hair="bun" rim={EMBER} seed="d2" look={[-1, -0.4]} />
      </g>
      {[360, 580, 760].map((x, i) => <Ash key={i} x={x} y={1300} k={k} t={t} seed={`a${i}`} w={200} h={600} />)}
      <Embers t={t} x={560} y={1300} n={30} spread={700} h={1000} />
      {k >= 1 ? <ellipse cx={560} cy={1300} rx={360} ry={30} fill="#3A3A3A" /> : null}
      <Title t={since(f, 'ash') + 2} lines={['ASH.']} y={400} size={130} />
    </g>
  );
};

// ---------------------------------------------------------------- the question and the ending
export const S40: S = ({ t, f }) => (   // half in hellfire, half in dawn light: evil, or a test?
  <g>
    <rect x={-300} y={-300} width={840} height={2500} fill="#3A0A06" />
    <rect x={540} y={-300} width={1000} height={2500} fill="#3A4A6A" />
    <Glow x={200} y={900} r={460} c={EMBER} o={0.5} />
    <Glow x={880} y={900} r={460} c="#FFE0A8" o={0.45} />
    <g transform="translate(400 1360) scale(2.3)"><Baba x={0} feet={0} t={t} face={since(f, 'test') > 0 ? 'smug' : 'angry'} rim={since(f, 'test') > 0 ? '#FFE0A8' : EMBER2} look={[0, 0.3]} /></g>
    <line x1={540} y1={-300} x2={540} y2={2300} stroke="#000" strokeWidth={10} />
    <Title t={since(f, 'evil') + 2} lines={['EVIL?']} y={360} size={110} color={EMBER} />
    {since(f, 'test') > -4 ? <Title t={since(f, 'test') + 4} lines={['OR A TEST?']} y={500} size={84} color="#FFE0A8" /> : null}
  </g>
);
export const S41: S = ({ t, f }) => (   // 1755: the first written mention, on an old printed page
  <g>
    <Bg id="41" top="#1A120A" bot="#3A2A16" />
    <g transform={`translate(540 980) rotate(-4) scale(${1 + t * 0.002})`}>
      <rect x={-380} y={-500} width={760} height={980} fill="#D9C9A2" stroke={INK} strokeWidth={8} />
      <text x={0} y={-380} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill="#2A1E12">RUSSIAN</text>
      <text x={0} y={-310} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill="#2A1E12">GRAMMAR</text>
      <path d="M -200 -270 H 200" stroke="#2A1E12" strokeWidth={4} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M -320 ${-200 + i * 52} H ${300 - (i % 3) * 60}`} stroke="#8A7A5A" strokeWidth={10} opacity={0.6} />)}
      <rect x={-330} y={52} width={380} height={56} fill={EMBER} opacity={0.35 * clamp(since(f, 'written') / 8)} />
      <text x={-140} y={96} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight={700} fontSize={44} fill="#2A1E12" opacity={clamp(since(f, 'written') / 8)}>Baba Yaga</text>
    </g>
    <Title t={since(f, 'seventeen') + 2} lines={['1755']} y={360} size={150} />
  </g>
);
export const S42: S = ({ t }) => (   // much older: a grandmother tells it by the fire to children
  <g>
    <Bg id="42" top="#0A0604" bot="#2A1408" />
    <rect x={-300} y={1250} width={1700} height={800} fill="#0E0804" />
    <g transform="translate(540 1270)">
      <Glow x={0} y={-100} r={420} c={EMBER} o={0.6} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-60 + i * 20} 0 Q ${-70 + i * 20 + Math.sin(t * 0.5 + i) * 14} -90 ${-50 + i * 20} -170`} stroke={i % 2 ? EMBER : EMBER2} strokeWidth={16} fill="none" strokeLinecap="round" />)}
      {[-60, 0, 60].map((x, i) => <rect key={i} x={x - 70} y={-10} width={140} height={22} rx={10} fill={WOOD2} transform={`rotate(${(i - 1) * 20} ${x} 0)`} />)}
    </g>
    <Toon x={250} feet={1320} t={t} s={1.3} sit pose="talk" face="talk" kind="robe" hair="bun" hat="hood" rim={EMBER2} seed="gm" look={[1, 0]} />
    <Toon x={780} feet={1320} t={t} s={0.8} sit flip pose="lap" face="worried" kind="tunic" hair="short" rim={EMBER2} seed="c1" look={[-1, -0.2]} />
    <Toon x={920} feet={1330} t={t} s={0.72} sit flip pose="cover" face="scared" kind="dress" hair="long" rim={EMBER2} seed="c2" look={[-1, -0.2]} />
    <Embers t={t} x={540} y={1200} n={16} spread={200} h={800} />
    <Title t={t - 6} lines={['MUCH', 'OLDER']} y={400} size={100} />
  </g>
);
export const S43: S = ({ t }) => (   // today: a hiker lost in the woods, flashlight beam in the fog
  <g>
    <Bg id="43" top="#02060A" bot="#0E1E28" />
    <Forest base={GY} t={t} seed="s43" />
    <Fog y={GY - 40} t={t} o={0.55} />
    <path d={`M 470 ${GY - 330} L 1180 ${GY - 520 + Math.sin(t * 0.1) * 40} L 1180 ${GY - 120 + Math.sin(t * 0.1) * 40} Z`} fill="#FFF4D0" opacity={0.25} filter="url(#gsB12)" style={scr} />
    <Toon x={380} feet={GY + 80} t={t} s={1.25} pose="hold" face="worried" kind="modern" hair="short" hat="cap" rim={TEAL} seed="hk" look={[1, 0]}
      hold={<g><rect x={-10} y={-18} width={60} height={26} rx={6} fill="#333" /><circle cx={52} cy={-5} r={12} fill="#FFF4D0" /></g>} />
    <Tag t={t - 4} text="LOST?" x={540} y={420} s={56} />
  </g>
);
export const S44: S = ({ t }) => (   // between the trees: a hut on chicken legs, one window glowing
  <g>
    <Bg id="44" top="#02060A" bot="#12242E" />
    <Forest base={GY - 60} t={t} seed="s44" nearOn={false} />
    <Hut x={560} base={GY - 40} s={0.5} t={t} win={1} />
    <Fog y={GY - 60} t={t} o={0.5} />
    {[-120, 1200].map((x, i) => <Pine key={i} x={x} base={GY + 400} h={1700} c="#020406" />)}
    <Ground y={GY + 40} c="#020406" />
  </g>
);
export const S45: S = ({ t, f }) => (   // he bows politely; the door opens warm
  <g>
    <Bg id="45" top="#040A10" bot="#1A2E38" />
    <Hut x={760} base={GY + 20} s={0.72} t={t} door={clamp(since(f, 'polite') / 16)} win={1} crouch={0.6} />
    <Ground y={GY + 20} />
    <g transform={`rotate(${since(f, 'polite') > 0 ? -18 * ease(since(f, 'polite') / 10) : 0} 320 ${GY + 80})`}>
      <Toon x={320} feet={GY + 80} t={t} s={1.2} pose="stand" face="worried" kind="modern" hair="short" hat="cap" rim={TEAL} seed="hk" look={[1, 0.2]} />
    </g>
    <Title t={since(f, 'polite')} lines={['BE POLITE.']} y={400} size={110} />
  </g>
);
export const S46: S = ({ t }) => (   // the hut walks off into the fog: part two
  <g>
    <Bg id="46" top="#02060C" bot="#1A3A4A" />
    <Stars t={t} />
    <Moon x={540} y={760} r={200} />
    <Forest base={GY} t={t} seed="s46" nearOn={false} />
    <Hut x={540 + t * 3} base={GY + 20} s={0.62 - t * 0.0015} t={t} dist={t * 6} win={1} />
    <Fog y={GY} t={t} o={0.6} />
    <Title t={t - 4} lines={['FOLLOW FOR', 'PART 2']} y={380} size={100} />
  </g>
);

// ---------------------------------------------------------------- extra beats (the slower narrator needs more cuts)
export const S47: S = ({ t }) => (   // worm's-eye up a row of bone posts, dark skulls against the moon
  <g>
    <Bg id="47" top="#020812" bot="#1A3A4E" />
    <Stars t={t} n={50} />
    <Moon x={560} y={520} r={180} />
    {[[180, 1900, 380, 0.9, -14], [430, 1900, 300, 0.75, -5], [700, 1900, 330, 0.8, 6], [960, 1900, 420, 0.95, 16]].map(([x, y, top, s, r], i) => (
      <g key={i}>
        <Bone x1={x} y1={y} x2={x + r * 3} y2={top + 120} w={70 * s} />
        <Skull x={x + r * 3} y={top} s={1.5 * s} t={t + i * 9} rot={r} fire={0} />
      </g>
    ))}
    <Fog y={1300} t={t} o={0.3} />
    <Tag t={t - 6} text="A SKULL ON EVERY POST" x={540} y={820} s={40} />
  </g>
);
export const S48: S = ({ t }) => (   // close on Vasilisa looking up at the witch, afraid to take the gift
  <g>
    <Bg id="48" top="#0A060C" bot="#2A161C" />
    <Glow x={900} y={500} r={400} c={EMBER} o={0.3} />
    <Vasi x={520} feet={1950} t={t} s={3.0} pose="hold" face="worried" look={[0.8, -0.9]} />
    <g transform="translate(980 300) scale(2.4) rotate(160)"><path d="M 0 0 L 120 30" stroke={INK} strokeWidth={30} strokeLinecap="round" />{[-20, 0, 20, 40].map((a, i) => <path key={i} d={`M 120 30 l ${40 * Math.cos((a * Math.PI) / 180)} ${40 * Math.sin((a * Math.PI) / 180)}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}</g>
  </g>
);
export const S49: S = ({ t }) => (   // a quill writes her name into a printed grammar by candlelight
  <g>
    <Bg id="49" top="#0E0804" bot="#2E1C0C" />
    <rect x={-300} y={1000} width={1700} height={1000} fill="#3A2614" />
    <Candle x={180} y={980} t={t} s={1.2} />
    <g transform="translate(560 900) rotate(-3)">
      <rect x={-420} y={-420} width={840} height={600} fill="#D9C9A2" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M -360 ${-340 + i * 60} H ${340 - (i % 3) * 80}`} stroke="#8A7A5A" strokeWidth={10} opacity={0.6} />)}
      <text x={-300} y={110} fontFamily="serif" fontStyle="italic" fontWeight={700} fontSize={70} fill="#2A1E12" style={{ clipPath: `inset(0 ${100 - clamp(t / 40) * 100}% 0 0)` }}>Baba Yaga</text>
    </g>
    <g transform={`translate(${260 + clamp(t / 40) * 380} ${1000 + Math.sin(t * 0.8) * 8}) rotate(-35)`}>
      <path d="M 0 0 L 0 -420" stroke="#2A1E12" strokeWidth={6} />
      <path d="M 0 -60 Q -70 -260 0 -440 Q 60 -260 0 -60 Z" fill="#EDE6D6" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M 0 ${-90 - i * 40} l -40 -20 M 0 ${-90 - i * 40} l 36 -20`} stroke="#B8AA8C" strokeWidth={3} />)}
    </g>
    <Tag t={t - 6} text="FIRST WRITTEN DOWN" x={540} y={420} />
  </g>
);
export const S50: S = ({ t }) => {   // an old balance: a burning skull against the glowing doll; it tips to the doll
  const k = ease(clamp((t - 10) / 30)), a = -14 + 22 * k;
  return (
    <g>
      <Bg id="50" top="#1A1424" bot="#4A3A4A" />
      <Glow x={540} y={800} r={500} c="#FFE0A8" o={0.25} />
      <g transform="translate(540 1200)">
        <rect x={-14} y={-620} width={28} height={620} fill={IRON} stroke={INK} strokeWidth={6} />
        <path d="M -120 0 L 120 0 L 60 -40 L -60 -40 Z" fill={IRON} stroke={INK} strokeWidth={6} />
        <g transform={`translate(0 -620) rotate(${a})`}>
          <rect x={-360} y={-10} width={720} height={20} fill={IRON} stroke={INK} strokeWidth={5} />
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 340} 0) rotate(${-a})`}>
            <path d="M 0 0 L -100 220 M 0 0 L 100 220" stroke={IRON} strokeWidth={4} />
            <path d="M -130 220 Q 0 290 130 220 Z" fill={IRON} stroke={INK} strokeWidth={5} />
            {d < 0 ? <Skull x={0} y={150} s={0.75} t={t} fire={1} /> : <Doll x={0} y={226} s={0.7} t={t} glow={1} />}
          </g>)}
        </g>
      </g>
      <Title t={t - 2} lines={['OR A TEST?']} y={380} size={100} color="#FFE0A8" />
    </g>
  );
};
export const S51: S = ({ t }) => (   // a child asleep; far through the window, one ember window between the trees
  <g>
    <Bg id="51" top="#06080E" bot="#141A24" />
    <rect x={560} y={360} width={420} height={520} fill="#0C2030" stroke="#2A1E14" strokeWidth={26} />
    <g>
      <svg x={560} y={360} width={420} height={520} viewBox="0 0 420 520">
        <rect width={420} height={520} fill="#0C2030" />
        <circle cx={300} cy={110} r={46} fill="#E9E6D2" />
        {Array.from({ length: 8 }, (_, i) => <Pine key={i} x={i * 60} base={520} h={240 + (i % 3) * 60} c="#050C12" />)}
        <rect x={190} y={410} width={22} height={18} fill={EMBER} opacity={0.6 + 0.4 * Math.sin(t * 0.15)} />
      </svg>
    </g>
    <path d="M 770 360 V 880 M 560 620 H 980" stroke="#2A1E14" strokeWidth={16} />
    <rect x={-300} y={1000} width={1700} height={1000} fill="#0A0A10" />
    <path d="M 60 1000 L 60 880 Q 60 820 120 820 L 860 820 L 860 1000 Z" fill="#2A1E14" stroke={INK} strokeWidth={8} />
    <ellipse cx={230} cy={860} rx={120} ry={52} fill="#D8D0C0" stroke={INK} strokeWidth={5} />
    <g transform="translate(250 840) rotate(-78)"><Toon x={0} feet={150} t={t} s={0.55} pose="stand" face="sleep" kind="tunic" hair="short" rim={TEAL} seed="kid" shadow={false} /></g>
    <path d={`M 190 ${872 + Math.sin(t * 0.08) * 3} Q 300 ${840 + Math.sin(t * 0.08) * 4} 900 860 L 900 1060 L 140 1060 Q 120 940 190 ${872 + Math.sin(t * 0.08) * 3} Z`} fill="#3A3A5A" stroke={INK} strokeWidth={6} />
    {[300, 480, 660].map((x) => <path key={x} d={`M ${x} 880 q 20 80 0 170`} stroke="#2A2A44" strokeWidth={5} fill="none" />)}
    <Title t={t - 4} lines={['SLEEP', 'TIGHT.']} y={330} size={100} />
  </g>
);
