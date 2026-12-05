import React from 'react';
import { ShotProps, FONT } from '../../engine';
import { W, Punch, Burst, Counter, BigNumber, popIn, clamp, lerp, easeOut, INK } from '../molasses/kit';
import { Toon, ToonRow } from '../sil-kit';
import { Rays, Shadow } from '../great-stink/shots';
import { Gull } from '../exploding-whale/shots';
import { Rig, stand, walk, run, bend, sitPose, mix, ease } from '../rig-test/rig';
import {
  R, scr, GOLD, RED, PINK, CREAM, MINT, CHOC, ICE, BERRY, G, since, bounceH, toss, kick, Drips, Bg, Floor, Glow, Txt, Tag, BigX, Stars, Moon, Sun, Heat, Speech,
  Scoop, Cone, IceCone, Bowl, IceBlock, Yakhchal, Dunes, Palm, Peaks, Snow, Frost, Basket, Honey, Column, Lantern, Ship, Sea, Parchment, Stamp, SaltSack, Thermo,
  Freezer, Crown, Coin, Candle, Waffle, Wheel, Firework, Scale, Host,
} from './kit';

// "Who invented ice cream?" in the 2D toilet-en look: 61 shots on the cut times of the 3D version (same voice and
// mix). People: Toon silhouettes when they pose, Rig v2 when they move. Props move with real physics (gravity,
// bounces, springs). Content stays between y 280 and 1150 (captions at y 1200). t = shot frames, ts = seconds.

type S = React.FC<ShotProps>;
const sec = (t: number) => t / 30;
const SAND = '#E8B068', SKY_D = '#FFB45A';

// ================================================================ HOOK: the desert
export const V1: S = ({ t }) => {   // HOOK: a Persian holds up a glowing bowl in the blazing desert; a drip falls and hits the sand
  const ts = sec(t);
  return (
    <g>
      <Bg id="v1" a="#FF9A3A" b="#FFD890" />
      <Sun x={820} y={420} r={100} t={t} />
      <Dunes y={1020} />
      <Heat t={t} y={1000} />
      <Toon x={420} feet={1150} t={t} s={1.45} pose="hold" face="happy" kind="robe" hair="beard" hat="hood" rim="#FFF0B0" seed="v1"
        hold={<g transform="translate(0 -20)"><Glow x={0} y={-60} r={170} c="#E8F8FF" o={0.55} /><Bowl x={0} y={0} s={0.62} mound={[PINK, CREAM]} c="#2A6AB8" /></g>} />
      <Drips ts={ts + 0.4} x={555} y={770} fy={1150} c={PINK} seed="v1" every={0.8} />
      <Punch t={t + 8} lines={['ICE CREAM', 'IN THE DESERT?']} y={250} size={104} color={GOLD} kicker="2,400 YEARS AGO" />
    </g>
  );
};
export const V2: S = ({ t }) => {   // "hot as an oven": an egg drops on a rock and fries; the thermometer climbs into the red
  const ts = sec(t), h = bounceH(ts, 520, 0, 0);
  const fried = clamp((ts - Math.sqrt((2 * 520) / G)) / 0.25);
  return (
    <g>
      <Bg id="v2" a="#E8702A" b="#FFB45A" />
      <Glow x={540} y={300} r={700} c="#FFE080" o={0.4} />
      <Heat t={t} y={1000} n={8} />
      <path d="M 120 1080 Q 200 900 420 880 Q 700 870 860 960 Q 960 1020 980 1100 Z" fill="#9A6A4A" stroke={INK} strokeWidth={8} />
      <path d="M 260 910 Q 500 880 760 930" stroke="#C89070" strokeWidth={8} fill="none" />
      {fried <= 0 ? <ellipse cx={520} cy={880 - h - 40} rx={32} ry={42} fill="#FFF8EC" stroke={INK} strokeWidth={5} /> :
        <g transform="translate(520 884)"><path d={`M ${-110 * fried} 0 Q ${-90 * fried} ${-40 * fried} ${-20} ${-38 * fried} Q ${60 * fried} ${-50 * fried} ${100 * fried} ${-10 * fried} Q ${90 * fried} ${20} 0 ${12} Q ${-80 * fried} ${20} ${-110 * fried} 0 Z`} fill="#FFFDF4" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-22 * fried} r={30} fill="#FFB020" stroke={INK} strokeWidth={4} /><circle cx={-8} cy={-30 * fried} r={8} fill="#FFF" opacity={0.7} />
          {Array.from({ length: 6 }, (_, i) => { const k = ((t + i * 9) % 30) / 30; return <circle key={i} cx={-90 + i * 36} cy={-20 - k * 120} r={6 * (1 - k) + 2} fill="#FFF" opacity={0.6 * (1 - k)} />; })}</g>}
      <Thermo x={880} y={760} v={lerp(10, 30, easeOut(clamp(ts / 1)))} s={0.9} />
      <Txt y={420} s={110} c={GOLD}>HOT AS</Txt><Txt y={540} s={130}>AN OVEN</Txt>
    </g>
  );
};
export const V3: S = ({ f, t }) => {   // "no fridge, no power": an old fridge half-buried in sand, a dead plug: both get crossed out
  const ts = sec(t);
  return (
    <g>
      <Bg id="v3" a="#FFB45A" b="#FFE2A0" />
      <path d="M -300 1000 Q 300 940 1400 1010 L 1400 2000 L -300 2000 Z" fill={SAND} />
      <g transform={`translate(330 1020) rotate(${-12 + kick(ts, 0.46, 3, 4, 4)})`}>
        <rect x={-120} y={-420} width={240} height={420} rx={30} fill="#E8EEF4" stroke={INK} strokeWidth={8} />
        <line x1={-120} y1={-280} x2={120} y2={-280} stroke={INK} strokeWidth={6} /><rect x={80} y={-400} width={16} height={90} rx={6} fill="#9AA" /><rect x={80} y={-250} width={16} height={120} rx={6} fill="#9AA" />
        <path d="M -40 -330 q 30 20 60 0" stroke="#C8A070" strokeWidth={6} fill="none" />
      </g>
      <path d="M 150 1010 Q 330 960 520 1020 L 520 1100 L 150 1100 Z" fill={SAND} />
      <g transform="translate(760 900)">
        <path d="M -200 120 Q -100 60 -40 80 Q 0 90 20 40" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
        <rect x={10} y={-30} width={90} height={70} rx={12} fill="#3A3A44" stroke={INK} strokeWidth={6} />
        {[-12, 12].map((d) => <rect key={d} x={98} y={2 + d - 6} width={44} height={12} rx={3} fill="#C8C8D4" stroke={INK} strokeWidth={3} />)}
      </g>
      <Txt x={380} y={460} s={84}>NO FRIDGE</Txt><Txt x={760} y={720} s={84}>NO POWER</Txt>
      <BigX t={since(f, 'fridge')} x={330} y={830} r={130} /><BigX t={since(f, 'power')} x={790} y={920} r={110} />
    </g>
  );
};
export const V4: S = ({ t }) => {   // "these folks are eating ice-cold dessert": wide, a striped awning, a row of people with bowls, a kid licking
  return (
    <g>
      <Bg id="v4" a="#FFA048" b="#FFE0A8" />
      <Sun x={180} y={330} r={70} t={t} />
      <Dunes y={880} />
      <Palm x={980} base={980} s={1.1} t={t} />
      <path d="M -40 520 L 1120 520 L 1080 600 L -20 600 Z" fill="#E8443A" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-40 + i * 145} 520 L ${30 + i * 145} 520 L ${48 + i * 140} 600 L ${-20 + i * 140} 600 Z`} fill="#FFF4E0" />)}
      {Array.from({ length: 8 }, (_, i) => <path key={`s${i}`} d={`M ${-20 + i * 140} 600 q 35 34 70 0`} fill={i % 2 ? '#FFF4E0' : '#E8443A'} stroke={INK} strokeWidth={4} />)}
      {[40, 1040].map((x) => <rect key={x} x={x - 8} y={600} width={16} height={480} fill="#6A4A2A" stroke={INK} strokeWidth={4} />)}
      <rect x={-300} y={600} width={1700} height={480} fill="#000" opacity={0.12} />
      <ToonRow n={4} x0={170} dx={250} feet={1100} t={t} s={1.0} sit seed="v4" rim="#FFE0A0" kinds={['robe', 'tunic']} hats={['hood', 'none', 'none']} hairs={['beard', 'short', 'curly', 'bun']}
        each={(i) => ({ pose: 'hold', face: (['happy', 'laugh', 'grin', 'happy'] as const)[i], hold: <Bowl x={0} y={0} s={0.3} mound={[[PINK, MINT, CREAM, BERRY][i]]} c={['#2A6AB8', '#E8A030', '#3A9A6A', '#B83A6A'][i]} /> })} />
      <rect x={-300} y={1090} width={1700} height={40} fill="#B88A50" />
      <Txt y={420} s={92} c={GOLD}>ICE-COLD DESSERT</Txt>
    </g>
  );
};
export const V5: S = ({ f, t }) => {   // "in summer": close on one happy eater; the spoon goes in on the beat; a JULY tag
  const k = since(f, 'summer'), bite = clamp((k + 8) / 8);
  return (
    <g>
      <Bg id="v5" a="#FFC070" b="#FF8A40" />
      <Glow x={540} y={700} r={500} c="#FFF0C0" o={0.4} />
      <Toon x={540} feet={1500} t={t} s={2.4} pose="hold" face={bite > 0.6 ? 'laugh' : 'happy'} kind="robe" hair="curly" hat="hood" rim="#FFF4D0" seed="v5" look={[0.6, 0.6]}
        hold={<g transform={`translate(0 ${-40 * bite})`}><Bowl x={0} y={0} s={0.45} mound={[MINT]} c="#2A6AB8" spoon t={t} /></g>} />
      <Tag t={k} x={540} y={420} text="IN SUMMER!" s={70} />
    </g>
  );
};
export const V6: S = ({ f, t }) => {   // "How? Giant mud domes": low angle, the yakhchal towers over the dunes; HOW?
  const ts = sec(t);
  return (
    <g>
      <Bg id="v6" a="#FF8A3A" b="#FFD090" />
      <Sun x={900} y={360} r={80} t={t} />
      <Dunes y={1060} />
      <g transform={`translate(0 ${kick(ts, 1.15, 6, 8, 5)})`}>
        <Yakhchal x={470} base={1120} s={1.45} />
        <path d="M 760 1120 L 760 760 Q 900 700 1100 720 L 1100 1120 Z" fill="#B88048" stroke={INK} strokeWidth={7} />
        {Array.from({ length: 5 }, (_, i) => <line key={i} x1={760} y1={800 + i * 64} x2={1100} y2={790 + i * 64} stroke="#8A5A2E" strokeWidth={4} />)}
      </g>
      <Burst t={since(f, 'How?')} text="HOW?" y={420} size={120} color={RED} />
      <Tag t={since(f, 'domes')} x={470} y={560} text="GIANT MUD DOMES" s={52} />
    </g>
  );
};
export const V7: S = ({ f, t }) => {   // "called yakhchals": cutaway diagram: the dome above, the deep pit of ice below, arrows of cold air
  const ts = sec(t);
  return (
    <g>
      <Bg id="v7" a="#2A1E3A" b="#120C1E" />
      <path d="M -300 800 L 1400 800 L 1400 2000 L -300 2000 Z" fill="#6A4A30" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={R(`v7x${i}`) * W} cy={820 + R(`v7y${i}`) * 400} r={4 + R(`v7r${i}`) * 6} fill="#4A3220" />)}
      <path d="M 300 800 L 780 800 L 720 1120 L 360 1120 Z" fill="#1E3048" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 8 }, (_, i) => <IceBlock key={i} x={420 + (i % 4) * 82} y={1080 - Math.floor(i / 4) * 70} w={78} h={64} seed={`v7${i}`} crack={0.2} />)}
      <Yakhchal x={540} base={800} s={0.95} />
      {[0, 1, 2].map((i) => { const k = ((ts * 0.8 + i * 0.33) % 1); return <path key={i} d={`M ${300 + i * 20} ${500 + k * 400} q 60 30 0 60`} stroke="#9AD8FF" strokeWidth={8} fill="none" opacity={Math.sin(k * Math.PI)} />; })}
      <Tag t={since(f, 'yakhchals')} x={540} y={300} text="YAKHCHAL" s={84} c={ICE} />
      <Txt x={880} y={980} s={44} c={ICE}>ICE PIT</Txt>
    </g>
  );
};
export const V8: S = ({ t }) => {   // "froze ice on winter nights": night, a shallow pool behind a shade wall freezes over; a worker bends and taps it
  const ts = sec(t), fr = clamp((ts - 0.9) / 1.0);
  return (
    <g>
      <Bg id="v8" a="#0A1430" b="#1A2A50" />
      <Stars t={t} n={60} y1={700} seed="v8" />
      <Moon x={820} y={360} r={64} />
      <path d="M -300 760 L 1400 760 L 1400 820 L -300 820 Z" fill="#4A3A5A" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-300 + i * 140} y1={762} x2={-300 + i * 140} y2={818} stroke="#2A2040" strokeWidth={4} />)}
      <Floor y={820} c="#2C2844" />
      <path d="M -100 900 L 1180 900 L 1240 1060 L -160 1060 Z" fill={lerp(0, 1, fr) > 0.5 ? '#9AC8E8' : '#2A4A7A'} stroke={INK} strokeWidth={6} />
      <path d="M -100 900 L 1180 900 L 1240 1060 L -160 1060 Z" fill="#CFEFFF" opacity={fr * 0.7} />
      {fr > 0 ? <g><Frost x={300} y={980} k={fr} seed="v8a" r={300} /><Frost x={820} y={970} k={clamp(fr * 1.2 - 0.1)} seed="v8b" r={260} /></g> : null}
      {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={100 + i * 220} cy={980} rx={60} ry={8} fill="#FFF" opacity={0.25 * (1 - fr)} />)}
      <Rig t={ts} x={720} floor={900} s={0.9} dir={-1} pose={bend(ts, 0.55 + 0.25 * Math.sin(ts * 3))} face="neutral" hat="cap" rim="#9AC8FF" seed="v8" />
      <Snow t={t} n={30} seed="v8s" c="#E8F4FF" speed={0.6} />
      <Txt y={420} s={96} c={ICE}>WINTER NIGHTS</Txt>
    </g>
  );
};
export const V9: S = ({ t }) => {   // "kept it cold all summer long": blocks slide down a ramp into the pit, bounce and stack; one cracks
  const ts = sec(t);
  return (
    <g>
      <Bg id="v9" a="#14223A" b="#0A1020" />
      <Glow x={300} y={300} r={300} c="#FFB060" o={0.35} />
      <path d="M -300 560 L 1400 560 L 1400 2000 L -300 2000 Z" fill="#3A2A20" />
      <path d="M 120 560 L 960 560 L 900 1140 L 180 1140 Z" fill="#162838" stroke={INK} strokeWidth={8} />
      <path d="M -100 420 L 400 640" stroke="#7A5A3A" strokeWidth={22} strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => <IceBlock key={i} x={290 + (i % 5) * 120} y={1090 - Math.floor(i / 5) * 92} w={112} h={86} seed={`v9${i}`} crack={0.15} />)}
      {[0, 1, 2].map((i) => { const t0 = 0.15 + i * 0.55, a = ts - t0; if (a < 0) return <IceBlock key={i} x={-40} y={380} w={112} h={86} rot={24} seed={`v9m${i}`} />;
        const slide = Math.min(a, 0.35); const sx = -40 + 1200 * slide * slide, sy = 380 + 520 * slide * slide;
        if (a < 0.35) return <IceBlock key={i} x={sx} y={sy} w={112} h={86} rot={24} seed={`v9m${i}`} />;
        const p = toss(a - 0.35, 520 - i * 90, 200, 1090 - 184 - i * 0 - (sy + 0), 0.25, 8, 220);
        return <IceBlock key={i} x={sx + p.x} y={sy + p.y} w={112} h={86} rot={24 + p.a} seed={`v9m${i}`} crack={i === 1 ? clamp((ts - 0.77) * 3) : 0.1} />; })}
      <Thermo x={960} y={760} v={-6} s={0.7} />
      <Txt y={400} s={88} c={ICE}>ALL SUMMER LONG</Txt>
    </g>
  );
};
// ================================================================ the question (host)
export const V10: S = ({ t }) => <Host t={t} pose="think" id="v10" v={0} lines={['WHO INVENTED', 'ICE CREAM?']} prop={<IceCone x={880} y={1060} s={0.5} scoops={[PINK]} />} />;
export const V11: S = ({ t }) => <Host t={t} pose="smug" id="v11" v={1} lines={['BUCKLE UP.']} c={RED} prop={<Bowl x={220} y={1090} s={0.45} mound={[MINT, PINK]} />} />;
// ================================================================ Persia
const Tent: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Bg id="tent" a="#5A2A3A" b="#2A1420" />
    <path d="M -300 260 Q 540 120 1400 260 L 1400 360 Q 540 230 -300 360 Z" fill="#B83A4A" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-60 + i * 140} 300 L ${-30 + i * 140} 360 L ${0 + i * 140} 300`} fill={GOLD} />)}
    <Glow x={540} y={500} r={500} c="#FFB060" o={0.35} />
    {[150, 930].map((x) => <Lantern key={x} x={x} y={520} t={t} c="#E8A030" s={0.8} />)}
    <Floor y={1050} c="#6A2A3A" />
    <path d="M -300 1050 L 1400 1050 L 1400 1100 L -300 1100 Z" fill="#E8B04A" opacity={0.6} />
  </g>
);
export const V12: S = ({ t }) => {   // "mixed that ice with rose water": a cook tips a flask; the stream arcs and pours into the bowl; petals flutter down
  const ts = sec(t), pour = ts > 1.7;
  return (
    <g>
      <Tent t={t} />
      <rect x={300} y={960} width={560} height={30} rx={6} fill="#8A5A30" stroke={INK} strokeWidth={6} />
      <Bowl x={640} y={880} s={0.8} mound={[ICE]} c="#2A6AB8" />
      <Toon x={330} feet={1080} t={t} s={1.3} pose="hold" face="happy" kind="robe" hair="beard" hat="hood" rim="#FFC890" seed="v12" look={[1, 0.6]}
        hold={<g transform={`rotate(${pour ? 70 : lerp(0, 70, ease(ts / 1.7))})`}><path d="M -20 -60 L 20 -60 L 26 -10 Q 40 30 0 40 Q -40 30 -26 -10 Z" fill="#F8C8D8" stroke={INK} strokeWidth={4} opacity={0.9} /><rect x={-10} y={-80} width={20} height={22} fill="#C8A070" stroke={INK} strokeWidth={3} /></g>} />
      {pour ? Array.from({ length: 14 }, (_, i) => { const a = ((ts - 1.7) * 3 + i / 14) % 1, x = 500 + 240 * a, y = 740 + 0.5 * G * (a * 0.32) ** 2; return <circle key={i} cx={x} cy={y} r={7} fill="#F8B8D0" opacity={0.9} />; }) : null}
      {Array.from({ length: 10 }, (_, i) => { const y = ((ts * (60 + i * 6) + R(`v12p${i}`) * 900) % 900) + 260, x = R(`v12x${i}`) * W + Math.sin(ts * 2 + i) * 40; const r = Math.sin(ts * 3 + i) * 60;
        return <path key={i} d="M 0 0 q 14 -16 26 0 q -12 14 -26 0" fill="#F48AA8" stroke={INK} strokeWidth={2} transform={`translate(${x} ${y}) rotate(${r}) scale(${Math.cos(ts * 4 + i)} 1)`} />; })}
      <Tag t={t - 4} x={540} y={430} text="+ ROSE WATER" s={66} c={PINK} />
    </g>
  );
};
export const V13: S = ({ t }) => {   // "fruit,": close: cherries drop into the bowl one by one, bounce on the mound and settle
  const ts = sec(t);
  return (
    <g>
      <Bg id="v13" a="#7A2A3A" b="#3A1420" />
      <Glow x={540} y={760} r={420} c="#FFC0D0" o={0.4} />
      <Bowl x={540} y={980} s={1.6} mound={[ICE, PINK]} c="#2A6AB8" />
      {[0, 1, 2].map((i) => { const h = bounceH(ts - i * 0.18, 560, 0, 0.45); const x = 440 + i * 100;
        return <g key={i} transform={`translate(${x} ${820 - h})`}><path d="M 0 -26 q 10 -40 40 -50" stroke="#3A6A2A" strokeWidth={5} fill="none" /><circle r={30} fill="#C8203A" stroke={INK} strokeWidth={5} /><circle cx={-9} cy={-9} r={8} fill="#FFF" opacity={0.6} /></g>; })}
      <Txt y={420} s={120} c={RED}>FRUIT</Txt>
    </g>
  );
};
export const V14: S = ({ f, t }) => {   // "and noodles.": top-down: thin rice noodles drop and curl on the ice
  const k = clamp((since(f, 'noodles') + 2) / 12);
  return (
    <g>
      <Bg id="v14" a="#2A1A30" b="#140A18" />
      <circle cx={540} cy={780} r={380} fill="#2A6AB8" stroke={INK} strokeWidth={10} />
      <circle cx={540} cy={780} r={330} fill={ICE} />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={540 + (R(`v14x${i}`) - 0.5) * 520} cy={780 + (R(`v14y${i}`) - 0.5) * 520} r={6} fill="#FFF" opacity={0.7} />)}
      {Array.from({ length: 12 }, (_, i) => { const a = R(`v14a${i}`) * 6.28, d = R(`v14d${i}`) * 200, kk = clamp(k * 1.6 - i * 0.05); const x = 540 + Math.cos(a) * d, y = 780 + Math.sin(a) * d;
        return kk > 0 ? <path key={i} d={`M ${x - 120 * kk} ${y} q ${40 * kk} ${-50} ${80 * kk} 0 t ${80 * kk} 0 t ${80 * kk} 0`} stroke="#FFFBF0" strokeWidth={9} fill="none" strokeLinecap="round" transform={`rotate(${a * 57} ${x} ${y})`} /> : null; })}
      <circle cx={420} cy={700} r={26} fill="#C8203A" stroke={INK} strokeWidth={4} /><circle cx={660} cy={860} r={26} fill="#C8203A" stroke={INK} strokeWidth={4} />
      <Burst t={since(f, 'noodles')} text="NOODLES?!" y={330} size={96} color={GOLD} />
    </g>
  );
};
export const V15: S = ({ f, t }) => {   // "Yeah, noodles.": a guest jumps back in disgust (gasp), his bowl wobbles on the table
  const ts = sec(t);
  return (
    <g>
      <Bg id="v15" a="#4A2A4A" b="#1E1020" />
      <Glow x={540} y={600} r={460} c="#C9A2FF" o={0.25} />
      <rect x={-300} y={990} width={1700} height={30} fill="#8A5A30" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${kick(ts, 0.2, 7, 3, 4)} 300 990)`}><Bowl x={300} y={930} s={0.6} mound={[ICE]} noodles c="#2A6AB8" /></g>
      <Toon x={700} feet={1200} t={t} s={1.7} pose="shock" face="disgust" kind="robe" hair="beard" hat="hood" rim="#E0C0FF" seed="v15" look={[-1, 0.3]} lean={-18 * clamp(ts / 0.3)} />
      <Speech t={since(f, 'Yeah')} x={380} y={500} text="NOODLES?!" s={56} flip />
    </g>
  );
};
export const V16: S = ({ f, t }) => {   // "It's called faloodeh": the hero bowl on a pedestal, spinning sparkles, the name in gold
  const ts = sec(t);
  return (
    <g>
      <Bg id="v16" a="#3A1A4A" b="#12081A" />
      <Rays x={540} y={300} t={t} n={9} o={0.25} />
      <path d="M 380 1150 L 420 980 L 660 980 L 700 1150 Z" fill="#C8A050" stroke={INK} strokeWidth={7} />
      <Glow x={540} y={830} r={320} c="#FFD8E8" o={0.5} />
      <g transform={`translate(540 900) scale(${1.25 + 0.03 * Math.sin(ts * 4)}) translate(-540 -900)`}><Bowl x={540} y={900} s={1} mound={[ICE, PINK]} noodles fruit c="#2A6AB8" /></g>
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.28 + ts * 1.2, r = 260 + 30 * Math.sin(ts * 3 + i); return <path key={i} d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z" fill="#FFF" transform={`translate(${540 + Math.cos(a) * r} ${820 + Math.sin(a) * r * 0.5}) scale(${0.6 + 0.5 * Math.abs(Math.sin(ts * 5 + i))})`} style={scr} />; })}
      <Tag t={since(f, 'faloodeh')} x={540} y={420} text="FALOODEH" s={96} />
    </g>
  );
};
export const V17: S = ({ t }) => {   // "folks still eat it today": a modern cafe at night, neon sign flickers on, a man walks in and sits at a table
  const ts = sec(t), on = ts > 0.7 ? (ts < 0.9 ? (Math.floor(ts * 30) % 2) : 1) : 0;
  const d = 140 * Math.min(ts, 1.1), sitting = clamp((ts - 1.15) / 0.5);
  return (
    <g>
      <Bg id="v17" a="#14102A" b="#0A0818" />
      <rect x={60} y={320} width={960} height={760} rx={16} fill="#1E1A3A" stroke={INK} strokeWidth={8} />
      <rect x={100} y={480} width={880} height={480} fill="#FFC870" opacity={0.25} />
      {on ? <Glow x={540} y={400} r={300} c="#FF5AA8" o={0.5} /> : null}
      <text x={540} y={430} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={88} fill={on ? '#FFE0F0' : '#4A3A5A'} stroke={on ? '#FF5AA8' : '#2A1A3A'} strokeWidth={8} paintOrder="stroke">FALOODEH</text>
      <Floor y={1080} c="#2A2440" line="#4A3A6A" />
      <rect x={560} y={950} width={260} height={20} rx={6} fill="#C8C8D8" stroke={INK} strokeWidth={5} /><rect x={680} y={970} width={20} height={110} fill="#8A8A9A" />
      <Bowl x={740} y={930} s={0.3} mound={[PINK]} noodles c="#E8E8F0" />
      <rect x={430} y={950} width={90} height={14} rx={4} fill="#6A4A2A" /><rect x={430} y={964} width={10} height={116} fill="#4A3220" /><rect x={510} y={964} width={10} height={116} fill="#4A3220" />
      <Rig t={ts} x={sitting > 0 ? 480 : 180 + d} floor={1080} s={0.95} dir={1} pose={sitting > 0 ? sitPose(ts, sitting, 128) : mix(walk(d), stand(ts), clamp((ts - 0.95) / 0.2))} face="happy" hat="cap" rim="#FF8AC8" seed="v17" />
      <Txt y={300} s={70} c={GOLD}>STILL TODAY</Txt>
    </g>
  );
};
// ================================================================ Rome
export const V18: S = ({ t }) => (   // "Then Rome.": the forum at sunset: columns, a red banner, a marble statue
  <g>
    <Bg id="v18" a="#E8803A" b="#5A2A3A" />
    <Sun x={540} y={680} r={150} t={t} c="#FFD070" />
    <path d="M 60 760 L 540 520 L 1020 760 Z" fill="#E8DCC8" stroke={INK} strokeWidth={8} />
    <rect x={60} y={760} width={960} height={40} fill="#E8DCC8" stroke={INK} strokeWidth={6} />
    {[140, 320, 500, 680, 860].map((x) => <Column key={x} x={x + 40} base={1120} h={300} />)}
    <rect x={-300} y={1120} width={1700} height={500} fill="#8A6A5A" />
    {Array.from({ length: 2 }, (_, i) => <path key={i} d={`M ${250 + i * 520} 820 L ${330 + i * 520} 820 L ${330 + i * 520} ${1000 + Math.sin(t * 0.1 + i) * 8} L ${290 + i * 520} ${970 + Math.sin(t * 0.1 + i) * 8} L ${250 + i * 520} ${1000 + Math.sin(t * 0.1 + i) * 8} Z`} fill="#B8203A" stroke={INK} strokeWidth={4} />)}
    <Punch t={t + 6} lines={['ROME']} y={220} size={170} color={GOLD} />
  </g>
);
export const V19: S = ({ f, t }) => (   // "Emperor Nero": Nero reclines on a couch, wreath on, a servant fans him
  <g>
    <Bg id="v19" a="#5A2A3A" b="#2A1420" />
    <Glow x={540} y={600} r={500} c="#FFB060" o={0.3} />
    {[120, 960].map((x) => <Column key={x} x={x} base={1100} h={640} c="#D8C8B0" />)}
    <path d="M 220 1000 L 860 1000 L 880 1080 L 200 1080 Z" fill="#8A2A3A" stroke={INK} strokeWidth={7} />
    <path d="M 220 1000 Q 200 900 260 880 L 300 1000 Z" fill="#A83A4A" stroke={INK} strokeWidth={6} />
    <Toon x={500} feet={1130} t={t} s={1.45} sit pose="hold" face="smug" kind="toga" hair="curly" hat="wreath" rim="#FFC890" seed="v19" look={[1, 0]} hold={<g><path d="M -30 -30 Q 0 10 30 -30 Z" fill={GOLD} stroke={INK} strokeWidth={4} /><circle cx={-10} cy={-36} r={10} fill="#6A2A8A" /><circle cx={8} cy={-38} r={10} fill="#6A2A8A" /></g>} />
    <Toon x={840} feet={1100} t={t} s={1.2} pose="raise" face="worried" kind="tunic" hair="short" seed="v19b" flip rim="#FFC890" hold={<path d={`M 0 0 L ${-50 + Math.sin(t * 0.3) * 40} -160 Q ${-120 + Math.sin(t * 0.3) * 40} -200 ${-80 + Math.sin(t * 0.3) * 40} -120 Z`} fill="#3A8A4A" stroke={INK} strokeWidth={4} />} />
    <Tag t={since(f, 'Nero')} x={540} y={420} text="EMPEROR NERO" s={68} />
  </g>
);
export const V20: S = ({ t }) => {   // "sent runners up the mountains for snow": three runners sprint up a slope toward the white peaks
  const ts = sec(t);
  const slope = (x: number) => 1180 - (x - 40) * 0.42;
  return (
    <g>
      <Bg id="v20" a="#5A8ACC" b="#C8E0F4" />
      <Peaks y={900} />
      <path d={`M -300 ${slope(-300)} L 1400 ${slope(1400)} L 1400 2000 L -300 2000 Z`} fill="#6A7A4A" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100} ${slope(i * 100) + 30} l 10 -20 l 10 20`} stroke="#4A5A2A" strokeWidth={5} fill="none" />)}
      {[0, 1, 2].map((i) => { const d = 330 * ts + i * 70; const x = 100 + d - i * 230; const p = run(d * 1.2); p.lean += 0.25;
        return <Rig key={i} t={ts} x={x} floor={slope(x)} s={0.75} dir={1} pose={p} face="worried" hat="none" rim="#FFF4D0" seed={`v20${i}`} hold={<Basket x={0} y={0} s={0.6} snow={false} />} />; })}
      <Txt y={420} s={84} c="#FFF">UP THE MOUNTAINS</Txt><Txt y={520} s={84} c={ICE}>FOR SNOW</Txt>
    </g>
  );
};
export const V21: S = ({ t }) => {   // "mixed it with honey and fruit": honey drips off a dipper onto a bowl of snow, figs roll beside it
  const ts = sec(t);
  return (
    <g>
      <Bg id="v21" a="#6A3A20" b="#2A1408" />
      <Glow x={540} y={700} r={480} c="#FFC060" o={0.35} />
      <rect x={-300} y={1020} width={1700} height={40} fill="#8A5A30" stroke={INK} strokeWidth={6} />
      <Honey x={830} y={1010} s={1.0} />
      <Bowl x={420} y={960} s={1.1} mound={['#F4F8FF']} c="#B8642A" />
      <g transform={`rotate(${-20 + Math.sin(ts * 2) * 3} 560 520)`}><rect x={440} y={500} width={240} height={16} rx={8} fill="#8A5A30" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={460 + i * 14} cy={508} rx={6} ry={20} fill="#C8843A" stroke={INK} strokeWidth={3} />)}</g>
      <Drips ts={ts} x={440} y={540} fy={850} c="#FFB020" seed="v21" every={0.45} r={11} />
      {[0, 1].map((i) => { const p = toss(ts - 0.2 - i * 0.3, -180 - i * 60, -200, 140, 0.3, 4, -500); return <g key={i} transform={`translate(${720 + p.x} ${880 + p.y}) rotate(${p.a})`}><circle r={28} fill="#7A3A6A" stroke={INK} strokeWidth={4} /><path d="M 0 -28 l 6 -12" stroke="#3A6A2A" strokeWidth={5} /></g>; })}
      <Txt y={420} s={86} c={GOLD}>+ HONEY + FRUIT</Txt>
    </g>
  );
};
export const V22: S = ({ f, t }) => {   // "Maybe.": a runner stops on a dusk ridge, shrugs; MAYBE? wobbles in
  const ts = sec(t);
  return (
    <g>
      <Bg id="v22" a="#3A2A5A" b="#E8806A" />
      <Peaks y={1000} dusk />
      <path d="M -300 1080 Q 540 980 1400 1080 L 1400 2000 L -300 2000 Z" fill="#2A2040" />
      <Rig t={ts} x={540} floor={1040} s={1.1} dir={1} pose={(() => { const p = stand(ts); p.ar = [1.4, 1.6]; p.al = [1.4, 1.6]; p.head = -0.1 + 0.15 * Math.sin(ts * 6) * Math.exp(-ts * 2); return p; })()} face="worried" rim="#FFB890" seed="v22" />
      <Basket x={680} y={1000} s={0.9} />
      <Burst t={since(f, 'Maybe')} text="MAYBE?" y={440} size={110} color="#C9A2FF" />
    </g>
  );
};
export const V23: S = ({ t }) => {   // "Historians ain't sure.": a scholar reaches for a book; three books tip off the shelf and tumble down
  const ts = sec(t);
  return (
    <g>
      <Bg id="v23" a="#3A2A1A" b="#1A1008" />
      <Glow x={300} y={600} r={400} c="#FFC070" o={0.3} />
      {[480, 680, 880].map((y, r) => <g key={y}><rect x={-100} y={y} width={1300} height={22} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 14 }, (_, i) => (r === 0 && i >= 6 && i <= 8) ? null : <rect key={i} x={-60 + i * 82} y={y - 120 + (i % 3) * 10} width={60} height={120 - (i % 3) * 10} fill={['#7A2A2A', '#2A4A6A', '#3A5A2A', '#8A6A2A'][(i + r) % 4]} stroke={INK} strokeWidth={4} />)}</g>)}
      {[6, 7, 8].map((i, k) => { const p = toss(ts - 0.2 - k * 0.12, 80 + k * 50, -120, 1120 - 420, 0.3, 6, 300 + k * 120);
        return <rect key={i} x={-60 + i * 82 + p.x} y={360 + p.y} width={60} height={110} fill={['#7A2A2A', '#2A4A6A', '#3A5A2A'][k]} stroke={INK} strokeWidth={4} transform={`rotate(${p.a} ${-30 + i * 82 + p.x} ${415 + p.y})`} />; })}
      <Floor y={1120} c="#2A1A0E" />
      <Toon x={300} feet={1150} t={t} s={1.35} pose="shrug" face="worried" kind="robe" hair="beard" seed="v23" rim="#FFC870" look={[1, -0.6]} />
      <Txt x={540} y={330} s={80} c={GOLD}>HISTORIANS: ???</Txt>
    </g>
  );
};
// ================================================================ China
const Pagoda: React.FC<{ x: number; base: number; s?: number }> = ({ x, base, s = 1 }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    {[0, 1, 2, 3].map((i) => { const w = 260 - i * 50, y = -i * 150;
      return <g key={i}><rect x={-w / 2 + 20} y={y - 120} width={w - 40} height={120} fill="#E8D8B8" stroke={INK} strokeWidth={6} />
        <rect x={-20} y={y - 90} width={40} height={60} fill="#3A1A10" />
        <path d={`M ${-w / 2 - 50} ${y - 110} Q ${-w / 2} ${y - 150} ${-w / 2 + 10} ${y - 160} L ${w / 2 - 10} ${y - 160} Q ${w / 2} ${y - 150} ${w / 2 + 50} ${y - 110} Q ${w / 2} ${y - 128} ${w / 2 - 10} ${y - 124} L ${-w / 2 + 10} ${y - 124} Q ${-w / 2} ${y - 128} ${-w / 2 - 50} ${y - 110} Z`} fill="#B8302A" stroke={INK} strokeWidth={6} /></g>; })}
    <path d="M 0 -760 L 0 -640" stroke={GOLD} strokeWidth={10} />
  </g>
);
export const V24: S = ({ f, t }) => {   // "Over in China": a pagoda against a pink sky, lanterns swing, a gong struck (rings out)
  const ts = sec(t), hit = since(f, 'China') / 30;
  return (
    <g>
      <Bg id="v24" a="#E87A8A" b="#FFD0A0" />
      <Glow x={540} y={500} r={500} c="#FFF0D0" o={0.4} />
      <path d="M -300 900 Q 200 760 600 880 Q 900 800 1400 900 L 1400 2000 L -300 2000 Z" fill="#6A8A6A" />
      <Pagoda x={420} base={1120} s={1.0} />
      {[200, 680, 900].map((x, i) => <Lantern key={x} x={x} y={560 + i * 40} t={t + i * 20} s={0.7} />)}
      <g transform={`translate(860 960) rotate(${kick(ts, Math.max(0, hit), 6, 2, 2.5)})`}>
        <rect x={-110} y={-200} width={220} height={16} fill="#5A2A14" /><rect x={-110} y={-200} width={14} height={260} fill="#5A2A14" /><rect x={96} y={-200} width={14} height={260} fill="#5A2A14" />
        <circle cx={0} cy={-60} r={80} fill="#D8A030" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-60} r={30} fill="#B88020" />
        {hit > 0 && hit < 1 ? [1, 2].map((k) => <circle key={k} cx={0} cy={-60} r={80 + (hit * 200 + k * 40)} fill="none" stroke="#FFF4D0" strokeWidth={5} opacity={1 - hit} />) : null}
      </g>
      <Floor y={1120} c="#4A5A3A" />
      <Punch t={t + 4} lines={['CHINA']} y={200} size={150} color={RED} />
    </g>
  );
};
export const V25: S = ({ f, t }) => {   // "frozen milk treats ... a thousand years ago": a cook stirs milk in a bowl sunk in ice; frost crawls up
  const ts = sec(t), fr = clamp(ts / 2.2);
  return (
    <g>
      <Bg id="v25" a="#3A1A1A" b="#1A0A0A" />
      <Glow x={540} y={760} r={440} c="#9AD8FF" o={0.3} />
      <rect x={-300} y={1040} width={1700} height={40} fill="#6A3A20" stroke={INK} strokeWidth={6} />
      <path d="M 300 1040 L 330 880 L 750 880 L 780 1040 Z" fill="#7A5A3A" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 10 }, (_, i) => <IceBlock key={i} x={340 + i * 44} y={880} w={40} h={34} rot={(R(`v25${i}`) - 0.5) * 40} seed={`v25${i}`} />)}
      <Bowl x={540} y={820} s={0.85} mound={[lerp(0, 1, fr) > 0.5 ? '#F4F8FF' : '#FFF8E8']} c="#E8E8F0" />
      <Frost x={540} y={850} k={fr} seed="v25f" r={240} />
      <Toon x={810} feet={1150} t={t} s={1.3} pose="hold" face="happy" kind="robe" hair="bun" seed="v25c" flip rim="#9AD8FF" hold={<rect x={-6} y={-140} width={12} height={150} rx={6} fill="#C8A070" stroke={INK} strokeWidth={3} transform={`rotate(${Math.sin(ts * 6) * 14})`} />} />
      <Counter t={since(f, 'thousand')} from={0} to={1000} dur={16} y={430} sub="+ YEARS AGO" />
    </g>
  );
};
// ================================================================ Marco Polo
export const V26: S = ({ f, t }) => {   // "Marco Polo": his ship on a bright sea, gulls wheel over
  const ts = sec(t);
  return (
    <g>
      <Bg id="v26" a="#6AB8F0" b="#D8F0FF" />
      <Sun x={180} y={360} r={70} t={t} c="#FFF0A0" />
      <Sea y={940} t={t} />
      <Ship x={560} y={930} s={1.05} t={t} />
      {[0, 1, 2].map((i) => <Gull key={i} x={200 + ((ts * 120 + i * 300) % 900)} y={420 + i * 60 + Math.sin(ts * 2 + i) * 20} s={0.8} flap={Math.sin(ts * 12 + i)} />)}
      <Tag t={since(f, 'Marco')} x={540} y={300} text="MARCO POLO?" s={72} />
    </g>
  );
};
export const V27: S = ({ f, t }) => {   // "brought ice cream back to Italy?": an old map, a dotted route draws itself from China to Italy
  const k = easeOut(clamp(since(f, 'brought') / 40));
  const pts: [number, number][] = [[860, 760], [740, 700], [600, 740], [470, 690], [330, 720], [230, 680]];
  const n = Math.max(1, Math.floor(k * 40));
  return (
    <g>
      <Bg id="v27" a="#3A2A1A" b="#1A1008" />
      <Parchment x={540} y={760} w={920} h={620} rot={-2}>
        <path d="M -400 -40 Q -300 -160 -160 -100 Q -60 -60 -20 -140 Q 120 -200 260 -120 Q 380 -60 420 -100 L 420 260 L -400 260 Z" fill="#C8B080" opacity={0.6} />
        <path d="M -330 -30 l 30 20 l -10 60 l 30 50" stroke="#8A6A3A" strokeWidth={6} fill="none" />
        <text x={-310} y={-140} fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#5A3A1A">ITALY</text><text x={240} y={70} fontFamily={FONT.title} fontWeight={800} fontSize={44} fill="#5A3A1A">CHINA</text>
      </Parchment>
      {Array.from({ length: n }, (_, i) => { const u = (i / 40) * (pts.length - 1), a = Math.floor(u), b = Math.min(a + 1, pts.length - 1), m = u - a;
        return <circle key={i} cx={lerp(pts[a][0], pts[b][0], m)} cy={lerp(pts[a][1], pts[b][1], m)} r={7} fill={RED} />; })}
      {k > 0.95 ? <IceCone x={230} y={600} s={0.4} /> : null}
      <Txt y={380} s={70} c={GOLD}>ICE CREAM TO ITALY?</Txt>
    </g>
  );
};
export const V28: S = ({ f, t }) => (   // "Wrong.": the pirate, arms crossed; WRONG! starburst
  <g>
    <Host t={t} pose="arms_crossed" id="v28" v={2} />
    <Burst t={since(f, 'Wrong')} text="WRONG!" y={420} size={130} color={RED} />
  </g>
);
export const V29: S = ({ f, t }) => (   // "a tall tale ... cooked up way later": a printed book of travels opens on his portrait; MYTH stamp slams
  <g>
    <Bg id="v29" a="#2A1A1A" b="#120808" />
    <Glow x={540} y={760} r={460} c="#FFC870" o={0.3} />
    <g transform="translate(540 790)">
      <path d="M -440 -300 L 0 -270 L 440 -300 L 440 300 L 0 330 L -440 300 Z" fill="#6A2A1A" stroke={INK} strokeWidth={8} />
      <path d="M -410 -280 L 0 -250 L 0 310 L -410 280 Z" fill="#F0E4C4" stroke={INK} strokeWidth={4} /><path d="M 410 -280 L 0 -250 L 0 310 L 410 280 Z" fill="#E8DCB8" stroke={INK} strokeWidth={4} />
      <Toon x={-200} feet={240} t={t} s={0.95} pose="point" face="grin" kind="coat" hair="beard" hat="brim" rim="#C8A070" shadow={false} seed="v29" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={60} y={-200 + i * 50} width={300 - (i % 3) * 40} height={10} fill="#9A8A6A" />)}
      <text x={210} y={-220} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#5A2A1A">TRAVELS</text>
    </g>
    <Stamp t={since(f, 'tall')} x={540} y={760} text="MYTH" s={1.4} />
    <Txt y={380} s={78} c={GOLD}>A TALL TALE</Txt>
  </g>
);
// ================================================================ salt
const Lab: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#14283A" b="#0A1420" />
    <Glow x={540} y={420} r={500} c="#7AD8FF" o={0.25} />
    {[380, 560].map((y) => <g key={y}><rect x={-100} y={y} width={1300} height={16} fill="#3A4A5A" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${40 + i * 120} ${y} L ${40 + i * 120} ${y - 50} Q ${60 + i * 120} ${y - 70} ${80 + i * 120} ${y - 50} L ${80 + i * 120} ${y} Z`} fill={['#7AD8FF', '#FF8AC8', '#B8F08A'][i % 3]} opacity={0.75} stroke={INK} strokeWidth={3} />)}</g>)}
    <rect x={-300} y={1020} width={1700} height={30} fill="#5A6A7A" stroke={INK} strokeWidth={6} />
    <rect x={-300} y={1050} width={1700} height={900} fill="#2A3440" />
    {Array.from({ length: 3 }, (_, i) => { const k = ((t * 0.7 + i * 30) % 90) / 90; return <circle key={i} cx={900 + i * 30} cy={960 - k * 200} r={10 * (1 - k) + 3} fill="#FFF" opacity={0.4 * (1 - k)} />; })}
  </g>
);
export const V30: S = ({ t }) => {   // "The real game changer?": a scientist walks into the lab carrying a covered tray, stops, lifts the cover
  const ts = sec(t), d = Math.min(ts, 1.2) * 260, stop = clamp((ts - 1.2) / 0.3);
  return (
    <g>
      <Lab t={t} id="v30" />
      <path d="M 860 1020 L 860 920 L 980 920 L 980 1020" fill="#B8E8FF" opacity={0.7} stroke={INK} strokeWidth={4} />
      <Rig t={ts} x={60 + d} floor={1020} s={1.0} dir={1} pose={mix(walk(d), stand(ts), ease(stop))} face="sly" hat="none" rim="#7AD8FF" seed="v30"
        hold={<g><rect x={-60} y={-4} width={120} height={12} rx={4} fill="#C8C8D8" stroke={INK} strokeWidth={3} /><path d={`M -50 -4 Q 0 -70 50 -4`} fill="#E8E8F0" stroke={INK} strokeWidth={4} transform={`translate(0 ${-60 * stop}) rotate(${-30 * stop})`} /></g>} />
      <Punch t={t + 4} lines={['THE REAL', 'GAME CHANGER?']} y={190} size={96} color={GOLD} />
    </g>
  );
};
export const V31: S = ({ f, t }) => {   // "Salt.": a sack tips; grains stream out under gravity and heap up
  const ts = sec(t), tip = ease(clamp(ts / 0.3));
  return (
    <g>
      <Bg id="v31" a="#2A3A4A" b="#101A24" />
      <Glow x={540} y={700} r={440} c="#FFFFFF" o={0.25} />
      <Floor y={1100} c="#3A4450" line="#5A6A7A" />
      <SaltSack x={300} y={620} s={1.3} tilt={lerp(0, 110, tip)} />
      {ts > 0.25 ? Array.from({ length: 60 }, (_, i) => { const a = ((ts - 0.25) * 2 + i / 60) % 1; const x = 430 + 110 * a + Math.sin(i) * 10, y = 560 + 0.5 * G * (a * 0.48) ** 2;
        return y < 1080 ? <rect key={i} x={x} y={y} width={6} height={6} fill="#FFF" transform={`rotate(${i * 30} ${x + 3} ${y + 3})`} /> : null; }) : null}
      <path d={`M ${560 - 160 * clamp(ts / 0.8)} 1100 Q 560 ${1100 - 90 * clamp(ts / 0.8)} ${560 + 160 * clamp(ts / 0.8)} 1100 Z`} fill="#F4F8FF" stroke="#B8C8D8" strokeWidth={3} />
      <Burst t={since(f, 'Salt')} text="SALT." y={380} size={140} color="#FFFFFF" />
    </g>
  );
};
export const V32: S = ({ f, t }) => {   // "Throw salt on ice ... way colder": salt grains hit an ice block and bounce; the thermometer drops from 0 to -21
  const ts = sec(t), k = easeOut(clamp(since(f, 'colder') / 25));
  return (
    <g>
      <Lab t={t} id="v32" />
      <IceBlock x={420} y={900} w={300} h={220} crack={clamp(ts / 3)} seed="v32" />
      {Array.from({ length: 18 }, (_, i) => { const t0 = 0.3 + i * 0.06; const p = toss(ts - t0, (R(`v32x${i}`) - 0.3) * 260, 0, 380 - R(`v32h${i}`) * 30, 0.4, 5, 600);
        return ts > t0 ? <rect key={i} x={360 + R(`v32s${i}`) * 120 + p.x} y={400 + p.y} width={9} height={9} fill="#FFF" stroke="#9AB" strokeWidth={1} /> : null; })}
      <Frost x={420} y={800} k={k} seed="v32f" r={180} />
      <Thermo x={820} y={940} v={lerp(0, -21, k)} s={1.05} />
      <Txt x={820} y={460} s={72} c={k > 0.5 ? '#9AD8FF' : '#FFF'}>{`${Math.round(lerp(0, -21, k))}°C`}</Txt>
      <Txt y={360} s={72} c={GOLD}>SALT + ICE = COLDER</Txt>
    </g>
  );
};
export const V33: S = ({ f, t }) => {   // "Cold enough to freeze cream": top-down into the can: liquid cream swirls, then sets; frost cracks across
  const ts = sec(t), k = clamp(since(f, 'freeze') / 20);
  return (
    <g>
      <Bg id="v33" a="#0A1830" b="#060C1A" />
      <circle cx={540} cy={760} r={420} fill="#9A6234" stroke={INK} strokeWidth={10} />
      {Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 6.28; return <g key={i} transform={`translate(${540 + Math.cos(a) * 360} ${760 + Math.sin(a) * 360}) rotate(${a * 57})`}><rect x={-24} y={-20} width={48} height={40} rx={6} fill={ICE} stroke="#7AB8D8" strokeWidth={3} /></g>; })}
      <circle cx={540} cy={760} r={300} fill="#C8C8D4" stroke={INK} strokeWidth={8} />
      <circle cx={540} cy={760} r={270} fill={k > 0.6 ? '#FFF8EE' : '#FFF4E0'} />
      {k < 1 ? Array.from({ length: 5 }, (_, i) => <path key={i} d={`M 540 760 m ${-200 + i * 20} 0 a ${200 - i * 30} ${200 - i * 30} 0 0 1 ${400 - i * 60} 0`} stroke="#E8D8B8" strokeWidth={8} fill="none" transform={`rotate(${ts * 200 * (1 - k) + i * 40} 540 760)`} opacity={1 - k} />) : null}
      <Frost x={540} y={760} k={k} seed="v33" r={270} />
      <Txt y={330} s={84} c={ICE}>FREEZE THE CREAM</Txt>
    </g>
  );
};
export const V34: S = ({ f, t }) => {   // "Boom.": the lid pops off the can, flies, lands and spins; frost dust bursts; the room shakes
  const ts = sec(t), hit = Math.max(0, since(f, 'Boom') / 30);
  const p = toss(hit, 260, -1500, 1080 - 680, 0.35, 5, 900);
  return (
    <g transform={`translate(${kick(ts, hit > 0 ? ts - hit : 99, 14, 9, 7)} 0)`}>
      <Lab t={t} id="v34" />
      <Glow x={540} y={760} r={380} c="#E8F8FF" o={0.6 * Math.exp(-hit * 3)} />
      <rect x={400} y={720} width={280} height={300} rx={10} fill="#C8C8D4" stroke={INK} strokeWidth={8} />
      <ellipse cx={540} cy={720} rx={140} ry={26} fill="#FFF8EE" stroke={INK} strokeWidth={5} />
      <Scoop x={540} y={720} r={110} c={CREAM} seed="v34" />
      {hit > 0 ? Array.from({ length: 24 }, (_, i) => { const a = -Math.PI * (0.1 + 0.8 * R(`v34a${i}`)), v = 300 + R(`v34v${i}`) * 500; return <circle key={i} cx={540 + Math.cos(a) * v * hit} cy={700 + Math.sin(a) * v * hit + 0.5 * 900 * hit * hit} r={8} fill="#F4FBFF" opacity={clamp(1 - hit)} />; }) : null}
      <g transform={`translate(${540 + p.x} ${680 + p.y}) rotate(${p.a})`}><rect x={-150} y={-18} width={300} height={36} rx={10} fill="#7A7A88" stroke={INK} strokeWidth={6} /></g>
      <Burst t={since(f, 'Boom')} text="BOOM!" y={380} size={140} color={RED} />
    </g>
  );
};
export const V35: S = ({ f, t }) => (   // "Science.": the scientist in goggles holds up the first scoop, triumphant
  <g>
    <Bg id="v35" a="#1A3A5A" b="#0A1828" />
    <Rays x={540} y={420} t={t} n={10} o={0.25} />
    <Toon x={540} feet={1250} t={t} s={2.0} pose="raise" face="laugh" kind="coat" hair="spiky" seed="v35" rim="#7AD8FF" hold={<IceCone x={0} y={40} s={0.7} scoops={[CREAM]} />} />
        <Tag t={since(f, 'Science')} x={540} y={380} text="SCIENCE." s={96} c={ICE} />
  </g>
);
// ================================================================ kings and George Washington
export const V36: S = ({ t }) => (   // "For a long time,": outside the palace gates at sunset: poor folks look through the bars
  <g>
    <Bg id="v36" a="#6A3A5A" b="#E8904A" />
    <path d="M 200 760 L 200 460 L 300 380 L 400 460 L 400 760 Z M 680 760 L 680 460 L 780 380 L 880 460 L 880 760 Z" fill="#C8A878" stroke={INK} strokeWidth={7} />
    <rect x={150} y={600} width={780} height={220} fill="#D8B888" stroke={INK} strokeWidth={7} />
    {[230, 330, 710, 810].map((x) => <rect key={x} x={x} y={640} width={40} height={60} fill="#FFD870" stroke={INK} strokeWidth={4} />)}
    <Floor y={1080} c="#4A3A3A" />
    {Array.from({ length: 13 }, (_, i) => <g key={i}><rect x={20 + i * 82} y={800} width={14} height={290} fill="#1A1A22" /><path d={`M ${20 + i * 82 - 6} 800 l 13 -26 l 13 26 Z`} fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={0} y={860} width={1080} height={12} fill="#1A1A22" />
    <ToonRow n={4} x0={150} dx={260} feet={1170} t={t} s={1.15} seed="v36" rim="#FFC890" faces={['sad', 'worried', 'sad', 'sad']} poses={['stand', 'point', 'stand', 'cover']} kinds={['tunic', 'worker']} />
    <Txt y={400} s={88} c="#FFF">FOR A LONG TIME...</Txt>
  </g>
);
export const V37: S = ({ t }) => (   // "only kings and rich folks": the king on his throne eats from a golden bowl; a courtier bows with a second
  <g>
    <Bg id="v37" a="#4A1A2A" b="#1E0A12" />
    <Rays x={540} y={240} t={t} n={7} o={0.2} />
    <path d="M -300 1080 L 1400 1080 L 1400 2000 L -300 2000 Z" fill="#6A1A2A" />
    <path d="M 340 1080 L 340 560 Q 540 420 740 560 L 740 1080 Z" fill="#B88A2A" stroke={INK} strokeWidth={8} />
    <path d="M 380 1080 L 380 600 Q 540 500 700 600 L 700 1080 Z" fill="#8A1A3A" />
    <Toon x={540} feet={1150} t={t} s={1.45} sit pose="hold" face="smug" kind="robe" hair="beard" hat="crown" rim="#FFD870" seed="v37" look={[0, 0.5]} hold={<Bowl x={0} y={0} s={0.3} c={GOLD} mound={[PINK]} />} />
    <Toon x={880} feet={1150} t={t} s={1.15} pose="hold" face="worried" kind="coat" hair="short" flip seed="v37b" rim="#FFD870" lean={14} hold={<Bowl x={0} y={0} s={0.26} c={GOLD} mound={[MINT]} />} />
    <Punch t={t - 4} lines={['ONLY KINGS']} y={190} size={110} color={GOLD} />
  </g>
);
export const V38: S = ({ f, t }) => (   // "George Washington spent about": a 1790 dining room, a tall man in a powdered wig at the table, bowls of ice cream
  <g>
    <Bg id="v38" a="#3A2A3A" b="#1A1018" />
    <rect x={-300} y={260} width={1700} height={820} fill="#2A4A3A" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-60 + i * 140} y={260} width={10} height={820} fill="#1A3A2A" />)}
    <rect x={380} y={360} width={320} height={260} fill="#C8A050" stroke={INK} strokeWidth={8} /><rect x={400} y={380} width={280} height={220} fill="#3A5A7A" />
    <path d="M 400 600 L 480 480 L 560 560 L 620 500 L 680 600 Z" fill="#2A3A2A" />
    <Candle x={220} base={980} t={t} /><Candle x={860} base={980} t={t + 7} />
    <Toon x={540} feet={1200} t={t} s={1.5} sit pose="hold" face="happy" kind="coat" hair="bun" hat="tricorn" rim="#FFC880" seed="v38" look={[0, 0.6]} hold={<rect x={-4} y={-90} width={8} height={90} fill="#D8D8E0" />} />
    <rect x={-300} y={980} width={1700} height={40} fill="#5A3A20" stroke={INK} strokeWidth={6} />
    {[330, 540, 750].map((x, i) => <Bowl key={x} x={x} y={950} s={0.28} c="#F4F0E8" mound={[[PINK, CREAM, MINT][i]]} />)}
    <Tag t={since(f, 'George')} x={540} y={300} text="GEORGE WASHINGTON" s={58} />
  </g>
);
export const V39: S = ({ f, t }) => {   // "$200 on ice cream in one summer": coins rain onto the table, bounce and spin; a counter rolls to $200
  const ts = sec(t);
  return (
    <g>
      <Bg id="v39" a="#2A1A10" b="#120A06" />
      <Glow x={540} y={760} r={460} c="#FFD070" o={0.35} />
      <rect x={-300} y={1040} width={1700} height={40} fill="#5A3A20" stroke={INK} strokeWidth={6} />
      <rect x={-300} y={1080} width={1700} height={900} fill="#3A2414" />
      {Array.from({ length: 22 }, (_, i) => { const t0 = 0.1 + i * 0.08; const p = toss(ts - t0, (R(`v39x${i}`) - 0.5) * 300, 0, 760 - R(`v39h${i}`) * 200, 0.4, 4, 700);
        return ts > t0 ? <Coin key={i} x={150 + R(`v39s${i}`) * 780 + p.x} y={260 + R(`v39h${i}`) * 200 + p.y} r={34} a={p.a} /> : null; })}
      <Counter t={since(f, '200')} from={0} to={200} dur={24} y={480} sub="BUCKS ON ICE CREAM" />
      <text x={540} y={480} textAnchor="middle" dx={-260} fontFamily={FONT.title} fontWeight={800} fontSize={150} fill={GOLD} stroke={INK} strokeWidth={20} paintOrder="stroke" opacity={since(f, '200') > 0 ? 1 : 0}>$</text>
    </g>
  );
};
export const V40: S = ({ f, t }) => (   // "back in 1790": by candlelight, a quill writes the ledger entry; the year stamps in
  <g>
    <Bg id="v40" a="#1A1008" b="#0A0604" />
    <Candle x={860} base={980} t={t} s={1.3} />
    <Parchment x={470} y={820} w={700} h={460} rot={-4}>
      {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-300} y={-160 + i * 60} width={360} height={8} fill="#9A8A6A" /><rect x={160} y={-160 + i * 60} width={110} height={8} fill="#9A8A6A" /></g>)}
      <text x={-300} y={150} fontFamily="Georgia, serif" fontStyle="italic" fontSize={46} fill="#2A1A0A">{'Ice Cream ........ $200'.slice(0, Math.max(0, Math.floor(t * 0.9)))}</text>
    </Parchment>
    <g transform={`translate(${400 + Math.min(t * 0.9, 22) * 18} ${930 - Math.abs(Math.sin(t * 0.6)) * 20}) rotate(-35)`}><path d="M 0 0 L 8 -30 Q 30 -200 120 -300 Q 60 -160 18 -26 Z" fill="#F4F0E8" stroke={INK} strokeWidth={4} /></g>
    <Stamp t={since(f, '1790')} x={540} y={440} text="1790" c={GOLD} rot={-6} s={1.3} />
  </g>
);
// ================================================================ Nancy Johnson
const Kitchen: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <Bg id={id} a="#5A3A2A" b="#2A1A10" />
    <rect x={-300} y={260} width={1700} height={820} fill="#C8A878" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300} y={260 + i * 60} width={1700} height={3} fill="#A88858" />)}
    <rect x={720} y={500} width={300} height={580} fill="#4A3A30" stroke={INK} strokeWidth={8} />
    <path d="M 760 1080 L 760 820 Q 870 740 980 820 L 980 1080 Z" fill="#1A0A04" />
    <Glow x={870} y={1000} r={200} c="#FF8A30" o={0.6} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${800 + i * 34} 1080 Q ${790 + i * 34 + Math.sin(t * 0.5 + i) * 12} ${1000 - (i % 2) * 30} ${820 + i * 34} ${950 + Math.sin(t * 0.4 + i) * 14} Q ${830 + i * 34} 1010 ${840 + i * 34} 1080 Z`} fill={i % 2 ? '#FFB030' : '#FF6A20'} />)}
    {[120, 260, 400].map((x, i) => <g key={x}><line x1={x} y1={260} x2={x} y2={380} stroke={INK} strokeWidth={3} /><path d={`M ${x - 40} 380 L ${x + 40} 380 L ${x + 30} 440 L ${x - 30} 440 Z`} fill={['#B87A3A', '#8A8A9A', '#B87A3A'][i]} stroke={INK} strokeWidth={4} transform={`rotate(${Math.sin(t * 0.05 + i) * 3} ${x} 260)`} /></g>)}
    <Floor y={1080} c="#6A4A30" line="#3A2414" />
  </g>
);
export const V41: S = ({ f, t }) => (   // "Then 1843": a farmhouse kitchen, the fire crackling, 1843 slams in
  <g>
    <Kitchen t={t} id="v41" />
    <rect x={80} y={900} width={460} height={30} rx={6} fill="#8A5A30" stroke={INK} strokeWidth={6} /><rect x={110} y={930} width={20} height={150} fill="#6A4020" /><rect x={490} y={930} width={20} height={150} fill="#6A4020" />
    <g transform="translate(200 900)"><path d="M -50 0 L -40 -70 L 40 -70 L 50 0 Z" fill="#E8E0D0" stroke={INK} strokeWidth={4} /></g>
    <BigNumber t={since(f, '1843')} text="1843" y={560} />
  </g>
);
export const V42: S = ({ f, t }) => (   // "a woman named Nancy Johnson": close on Nancy in her bonnet, warm smile, name tag
  <g>
    <Bg id="v42" a="#E8A870" b="#8A4A2A" />
    <Glow x={540} y={640} r={520} c="#FFE0B0" o={0.45} />
    <rect x={720} y={380} width={240} height={320} fill="#9AC8E8" stroke="#5A3A20" strokeWidth={12} /><line x1={840} y1={380} x2={840} y2={700} stroke="#5A3A20" strokeWidth={8} />
    <Toon x={500} feet={1520} t={t} s={2.4} pose="talk" face="happy" kind="dress" hair="bun" hat="brim" rim="#FFF0D0" seed="v42" look={[0.6, 0]} />
    <Tag t={since(f, 'Nancy')} x={540} y={330} text="NANCY JOHNSON" s={70} c={PINK} />
  </g>
);
export const V43: S = ({ f, t }) => (   // "patents a hand crank freezer": the patent drawing, PATENT stamp slams, little gears turn
  <g>
    <Bg id="v43" a="#1A2A3A" b="#0A121A" />
    <Parchment x={540} y={780} w={760} h={720} rot={2}>
      <text x={0} y={-290} textAnchor="middle" fontFamily="Georgia, serif" fontSize={44} fill="#2A1A0A">ARTIFICIAL FREEZER</text>
      <g transform="translate(0 220) scale(0.95)" opacity={0.85}><Freezer x={0} base={0} s={1} turn={t * 0.05} /></g>
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-300} y={-230 + i * 34} width={600 - i * 90} height={8} fill="#9A8A6A" />)}
    </Parchment>
    {[[180, 420, 60], [900, 1080, 46], [130, 1060, 40]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * (i % 2 ? -4 : 4)})`}>
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-r * 0.18} y={-r - 14} width={r * 0.36} height={28} fill={GOLD} stroke={INK} strokeWidth={3} transform={`rotate(${k * 45})`} />)}
      <circle r={r} fill={GOLD} stroke={INK} strokeWidth={5} /><circle r={r * 0.35} fill="#1A2A3A" /></g>)}
    <Stamp t={since(f, 'patents')} x={560} y={540} text="PATENT 1843" c={RED} s={0.9} />
  </g>
);
export const V44: S = ({ f, t }) => {   // "A bucket, a crank, some salt and ice": Nancy cranks; labels pop on each word; ice and salt tumble in
  const ts = sec(t), turn = ts * 7;
  const p = stand(ts); p.ar = [1.35 + 0.35 * Math.sin(turn), 0.9 + 0.5 * Math.cos(turn)]; p.lean = 0.12 + 0.04 * Math.sin(turn); p.al = [1.1, 1.2];
  const ice = since(f, 'ice', 6) / 30, salt = since(f, 'salt', 2) / 30;
  return (
    <g>
      <Kitchen t={t} id="v44" />
      <Freezer x={600} base={1080} s={1.15} turn={turn} />
      <Rig t={ts} x={360} floor={1080} s={1.05} dir={1} pose={p} face="happy" hat="none" rim="#FFD8A0" seed="v44" />
      {[0, 1, 2, 3].map((i) => { const a = ice - i * 0.1; if (a < 0) return null; const h = bounceH(a, 420, 0, 0.3); return <IceBlock key={i} x={540 + i * 40} y={680 - h + 420 - 420} w={46} h={40} rot={a * 300} seed={`v44${i}`} />; })}
      {salt > 0 ? Array.from({ length: 30 }, (_, i) => { const a = (salt * 1.4 + i / 30) % 1; return salt < 1.2 ? <rect key={i} x={680 + Math.sin(i) * 30} y={420 + 0.5 * G * (a * 0.35) ** 2} width={6} height={6} fill="#FFF" /> : null; }) : null}
      <Tag t={since(f, 'bucket')} x={260} y={480} text="BUCKET" s={50} />
      <Tag t={since(f, 'crank', 1)} x={800} y={420} text="CRANK" s={50} c={PINK} />
      <Tag t={since(f, 'salt', 2)} x={300} y={600} text="SALT" s={50} c="#FFF" />
      <Tag t={since(f, 'ice', 6)} x={820} y={560} text="ICE" s={50} c={ICE} />
    </g>
  );
};
export const V45: S = ({ t }) => {   // "Now anybody can make it.": a busy 1850s street: folks walk by licking cones, a vendor's cart, a kid runs
  const ts = sec(t);
  return (
    <g>
      <Bg id="v45" a="#8AB8E0" b="#E8D8C0" />
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-40 + i * 290} y={360 + (i % 2) * 60} width={270} height={720} fill={['#B86A4A', '#C8A878', '#8A5A4A', '#D8B888'][i]} stroke={INK} strokeWidth={6} />
        {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={-10 + i * 290 + c * 130} y={420 + (i % 2) * 60 + r * 150} width={80} height={100} fill="#FFE0A0" stroke={INK} strokeWidth={4} />))}</g>)}
      <Floor y={1080} c="#7A6A5A" line="#4A3A30" />
      <g transform="translate(760 1080)"><rect x={-130} y={-180} width={260} height={130} rx={8} fill="#FFF4E0" stroke={INK} strokeWidth={6} /><path d="M -150 -180 L 150 -180 L 130 -240 L -130 -240 Z" fill={RED} stroke={INK} strokeWidth={5} />
        {[-90, 90].map((x) => <circle key={x} cx={x} cy={-30} r={34} fill="none" stroke={INK} strokeWidth={8} />)}<text y={-100} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={RED}>ICE CREAM</text></g>
      {[0, 1].map((i) => { const d = 150 * ts + i * 400; return <Rig key={i} t={ts} x={-80 + d} floor={1080} s={0.8} dir={1} pose={walk(d)} face="happy" hat={i ? 'top' : 'bowler'} rim="#FFF4D0" seed={`v45${i}`} hold={<IceCone x={0} y={-20} s={0.22} scoops={[[PINK, MINT][i]]} />} />; })}
      {(() => { const d = 420 * ts; return <Rig t={ts} x={1100 - d} floor={1090} s={0.55} dir={-1} pose={run(d)} face="happy" hat="cap" rim="#FFF4D0" seed="v45k" hold={<IceCone x={0} y={-20} s={0.18} scoops={[BERRY]} />} />; })()}
      <Txt y={330} s={82} c={GOLD}>NOW ANYBODY!</Txt>
    </g>
  );
};
// ================================================================ the cone
export const V46: S = ({ t }) => {   // "And the cone?": one empty cone spins in a spotlight
  const ts = sec(t);
  return (
    <g>
      <Bg id="v46" a="#1A1030" b="#08060E" />
      <path d="M 440 0 L 640 0 L 900 1150 L 180 1150 Z" fill="#FFF4D0" opacity={0.12} />
      <ellipse cx={540} cy={1130} rx={300} ry={40} fill="#FFF4D0" opacity={0.2} />
      <g transform={`translate(540 640) scale(${Math.cos(ts * 3)} 1)`}><Cone x={0} y={0} w={260} h={440} /></g>
      <Txt y={420} s={130} c={GOLD}>THE CONE?</Txt>
    </g>
  );
};
export const V47: S = ({ t }) => {   // "It blew up at the 1904 World's Fair": the fair at night: Ferris wheel, lit domes, fireworks fall
  const ts = sec(t);
  return (
    <g>
      <Bg id="v47" a="#0A0820" b="#2A1A40" />
      <Stars t={t} n={40} y1={700} seed="v47" />
      <Wheel x={760} y={720} r={260} t={t} />
      <path d="M 40 1080 L 40 820 Q 220 640 400 820 L 400 1080 Z" fill="#E8DCC8" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={60 + i * 36} cy={820 - Math.sin((i / 9) * Math.PI) * 140} r={7} fill="#FFE89A" />)}
      {[0.9, 1.25, 1.7, 2.2].map((t0, i) => <Firework key={i} ts={ts} ts0={t0} x={[300, 820, 520, 180][i]} y={[420, 380, 300, 460][i]} c={['#FF5A8A', GOLD, '#5AC8FF', '#8AF08A'][i]} seed={`v47${i}`} />)}
      <Floor y={1080} c="#2A2040" />
      <ToonRow n={6} x0={60} dx={190} feet={1180} t={t} s={0.75} seed="v47r" rim="#FFB0E0" kinds={['coat', 'dress', 'modern']} hats={['top', 'brim', 'none']} faces={['happy', 'laugh', 'grin']} poses={['wave', 'stand', 'point']} />
      <Punch t={t + 4} lines={['1904', "WORLD'S FAIR"]} y={250} size={96} color={GOLD} />
    </g>
  );
};
export const V48: S = ({ f, t }) => {   // "ran out of cups": the vendor flips his last cup stack over: empty; one cup falls, bounces and rolls away
  const ts = sec(t), p = toss(ts - 0.6, 260, -300, 300, 0.4, 2.5, 600);
  return (
    <g>
      <Bg id="v48" a="#2A1A40" b="#120A20" />
      <Glow x={540} y={500} r={500} c="#FFB0E0" o={0.25} />
      <path d="M -40 520 L 1120 520 L 1080 600 L -20 600 Z" fill="#E86AA8" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-20 + i * 140} 600 q 35 34 70 0`} fill={i % 2 ? '#FFF4E0' : '#E86AA8'} stroke={INK} strokeWidth={4} />)}
      <rect x={-300} y={880} width={1700} height={40} fill="#8A5A30" stroke={INK} strokeWidth={6} /><rect x={-300} y={920} width={1700} height={900} fill="#5A3A20" />
      <Toon x={400} feet={1150} t={t} s={1.45} pose="shrug" face="scared" kind="coat" hair="short" hat="cap" rim="#FFB0E0" seed="v48" look={[1, 0.6]} />
      <g transform={`translate(${720 + p.x} ${580 + p.y}) rotate(${p.a})`}><path d="M -36 -40 L 36 -40 L 26 40 L -26 40 Z" fill="#FFF4E0" stroke={INK} strokeWidth={5} /></g>
      <Speech t={since(f, 'cups')} x={620} y={420} text="NO CUPS!" s={60} flip />
    </g>
  );
};
export const V49: S = ({ f, t }) => {   // "so the waffle guy next door": steam from his waffle iron, he lifts a fresh waffle, smug
  const ts = sec(t);
  return (
    <g>
      <Bg id="v49" a="#4A2A1A" b="#1A0E08" />
      <Glow x={600} y={700} r={460} c="#FFC070" o={0.35} />
      <rect x={-300} y={940} width={1700} height={40} fill="#8A5A30" stroke={INK} strokeWidth={6} /><rect x={-300} y={980} width={1700} height={900} fill="#5A3A20" />
      <g transform="translate(680 940)"><rect x={-150} y={-60} width={300} height={60} rx={10} fill="#3A3A44" stroke={INK} strokeWidth={6} />
        <g transform={`rotate(${-50 * ease(clamp(ts / 0.6))} -150 -60)`}><rect x={-150} y={-110} width={300} height={50} rx={10} fill="#4A4A54" stroke={INK} strokeWidth={6} /><rect x={150} y={-96} width={90} height={20} rx={8} fill="#8A5A30" /></g>
        {Array.from({ length: 6 }, (_, i) => { const k = ((t * 1.4 + i * 15) % 60) / 60; return <path key={i} d={`M ${-100 + i * 40} ${-80 - k * 300} q 20 -30 0 -60`} stroke="#FFF" strokeWidth={8} fill="none" opacity={0.5 * Math.sin(k * Math.PI)} />; })}
        <Waffle x={0} y={-90 - 60 * ease(clamp((ts - 0.6) / 0.5))} k={0} s={0.9} /></g>
      <Toon x={280} feet={1150} t={t} s={1.4} pose="point" face="smug" kind="worker" hair="spiky" hat="cap" rim="#FFC870" seed="v49" look={[1, 0.3]} />
      <Tag t={since(f, 'waffle')} x={540} y={360} text="THE WAFFLE GUY" s={64} />
    </g>
  );
};
export const V50: S = ({ f, t }) => {   // "rolled him some cones.": hands roll the waffle into a cone; a scoop drops in and bounces
  const ts = sec(t), k = ease(clamp(ts / 0.75)), h = bounceH(ts - 0.75, 420, 0, 0.3);
  return (
    <g>
      <Bg id="v50" a="#E8A060" b="#8A4A2A" />
      <Rays x={540} y={600} t={t} n={10} o={0.25} />
      <Waffle x={540} y={800} k={k} s={1.5} />
      {ts > 0.75 ? <Scoop x={540} y={630 - h} r={95} c={PINK} seed="v50" sprinkles /> : null}
      <Burst t={since(f, 'cones')} text="CONES!" y={360} size={110} color={GOLD} />
    </g>
  );
};
// ================================================================ recap
const Card: React.FC<{ t: number; x: number; y: number; title: string; c: string; children: React.ReactNode; s?: number }> = ({ t, x, y, title, c, children, s = 1 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6) * s}) rotate(${(x % 3) - 1.5})`}>
    <rect x={-210} y={-230} width={420} height={460} rx={26} fill="#1A1424" stroke={c} strokeWidth={10} />
    <g>{children}</g>
    <rect x={-210} y={150} width={420} height={80} rx={0} fill={c} /><rect x={-210} y={190} width={420} height={40} rx={26} fill={c} />
    <text y={210} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={48} fill={INK}>{title}</text>
  </g>
);
const CardA = () => <g><Yakhchal x={0} base={120} s={0.42} /><IceBlock x={110} y={90} w={70} h={56} /></g>;
const CardB = () => <g><Bowl x={0} y={40} s={0.6} c="#E8E8F0" mound={['#F4F8FF']} /><Frost x={0} y={30} k={1} r={120} seed="cb" /></g>;
const CardC = () => <g><SaltSack x={-60} y={60} s={0.6} /><Thermo x={110} y={110} v={-20} s={0.5} /></g>;
const CardD = () => <g><Freezer x={0} base={130} s={0.55} turn={1} /></g>;
export const V51: S = ({ t }) => (   // "So who invented it?": four empty card slots with question marks
  <g>
    <Bg id="v51" a="#1E1430" b="#0A0614" />
    {[[300, 620], [780, 620], [300, 1000], [780, 1000]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t - i * 3, 6) * 0.72})`}><rect x={-210} y={-230} width={420} height={460} rx={26} fill="none" stroke="#5A4A7A" strokeWidth={8} strokeDasharray="30 20" /><text y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={200} fill="#5A4A7A">?</text></g>)}
    <Punch t={t + 4} lines={['SO WHO', 'INVENTED IT?']} y={130} size={96} color={GOLD} />
  </g>
);
export const V52: S = ({ t }) => <g><Bg id="v52" a="#3A2210" b="#1A0E06" /><Sun x={900} y={360} r={60} t={t} /><Card t={t} x={540} y={780} title="PERSIA: ICE" c={SKY_D} s={1.5}><CardA /></Card></g>;
export const V53: S = ({ t }) => <g><Bg id="v53" a="#3A1018" b="#14060A" /><Lantern x={160} y={500} t={t} s={0.8} /><Card t={t} x={560} y={780} title="CHINA: MILK" c={RED} s={1.5}><CardB /></Card></g>;
export const V54: S = ({ t }) => <g><Bg id="v54" a="#10283A" b="#06121C" /><Snow t={t} n={30} seed="v54" /><Card t={t} x={520} y={780} title="SALT: SCIENCE" c={ICE} s={1.5}><CardC /></Card></g>;
export const V55: S = ({ t }) => (   // "Nancy Johnson gave it to everybody": all four cards together, Nancy's lands last
  <g>
    <Bg id="v55" a="#2A1430" b="#0E0614" />
    <Card t={99} x={300} y={600} title="PERSIA" c={SKY_D} s={0.72}><CardA /></Card>
    <Card t={99} x={780} y={600} title="CHINA" c={RED} s={0.72}><CardB /></Card>
    <Card t={99} x={300} y={960} title="SALT" c={ICE} s={0.72}><CardC /></Card>
    <Card t={t - 4} x={780} y={960} title="NANCY" c={PINK} s={0.72}><CardD /></Card>
    <Txt y={330} s={76} c={GOLD}>...FOR EVERYBODY</Txt>
  </g>
);
// ================================================================ today
export const V56: S = ({ t }) => {   // "Today, the average American eats around": a supermarket freezer aisle, a shopper walks along the glowing doors
  const ts = sec(t), d = 130 * ts;
  return (
    <g>
      <Bg id="v56" a="#E8F0F4" b="#B8C8D4" />
      {Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={-40 + i * 230} y={380} width={220} height={700} rx={8} fill="#1A2A3A" stroke="#8A9AAA" strokeWidth={8} />
        <rect x={-30 + i * 230} y={390} width={200} height={680} fill="#9AD8FF" opacity={0.25} />
        {[0, 1, 2, 3].map((r) => Array.from({ length: 3 }, (_, k) => <rect key={`${r}${k}`} x={-20 + i * 230 + k * 64} y={430 + r * 160} width={56} height={90} rx={6} fill={[PINK, CREAM, MINT, CHOC, BERRY][(i + r + k) % 5]} stroke={INK} strokeWidth={3} />))}
        <rect x={150 + i * 230} y={650} width={10} height={100} rx={4} fill="#C8D0D8" /></g>)}
      <rect x={-300} y={300} width={1700} height={70} fill="#2A6AB8" /><text x={540} y={352} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={48} fill="#FFF">TODAY: THE FROZEN AISLE</text>
      <Floor y={1080} c="#D8DCE0" line="#A8B0B8" />
      <Rig t={ts} x={120 + d} floor={1080} s={0.95} dir={1} pose={walk(d)} face="happy" hat="none" rim="#FFFFFF" seed="v56" hold={<Basket x={0} y={20} s={0.6} snow={false} />} />
      
    </g>
  );
};
export const V57: S = ({ f, t }) => {   // "20 pounds ... a year": tubs drop one by one on a scale; it jolts each time; the counter lands on 20 LB
  const ts = sec(t); const n = 5;
  const lands = Array.from({ length: n }, (_, i) => 0.3 + i * 0.4 + Math.sqrt((2 * (560 - i * 60)) / G));
  const wob = lands.reduce((s, l) => s + kick(ts, l, 1, 4, 6), 0);
  const lb = lands.filter((l) => ts > l).length * 4;
  return (
    <g>
      <Bg id="v57" a="#2A5A8A" b="#0A2A4A" />
      <Glow x={540} y={800} r={460} c="#FFF" o={0.25} />
      <Floor y={1100} c="#1A3A5A" />
      <Scale x={540} base={1100} lb={lb} wob={wob} />
      {Array.from({ length: n }, (_, i) => { const top = 1100 - 84 - i * 66; const h = bounceH(ts - 0.3 - i * 0.4, 560 - i * 60, 0, 0.25);
        return ts > 0.3 + i * 0.4 ? <g key={i} transform={`translate(${540 + (i % 2 ? 14 : -10)} ${top - h + wob * 8})`}><path d="M -110 -66 L 110 -66 L 96 0 L -96 0 Z" fill={[PINK, CREAM, CHOC, MINT, BERRY][i]} stroke={INK} strokeWidth={5} /><rect x={-116} y={-78} width={232} height={18} rx={6} fill="#FFF" stroke={INK} strokeWidth={4} /></g> : null; })}
      <Counter t={since(f, '20')} from={0} to={20} dur={20} y={430} sub="POUNDS A YEAR" />
    </g>
  );
};
export const V58: S = ({ t }) => <Host t={t} pose="thumbs" id="v58" v={3} lines={["THAT'S", 'FOR REAL!']} />;
const HandCone: React.FC<{ ts: number }> = ({ ts }) => (
  <g>
    <IceCone x={560} y={560} s={1.6} scoops={[PINK, CREAM]} melt={0.4 + 0.2 * Math.sin(ts)} seed="hc" />
    <path d="M 420 760 Q 400 700 460 680 L 640 680 Q 700 690 690 740 L 690 820 Q 700 880 640 900 L 470 900 Q 410 890 420 830 Z" fill="#E8B898" stroke={INK} strokeWidth={6} />
    {[700, 740, 780, 820].map((y) => <path key={y} d={`M 430 ${y} Q 520 ${y - 10} 600 ${y}`} stroke="#B88870" strokeWidth={4} fill="none" />)}
    <path d="M 600 690 Q 650 640 660 700 Q 660 740 620 740" fill="#E8B898" stroke={INK} strokeWidth={5} />
    <path d="M 420 900 L 380 1300 L 720 1300 L 690 900 Z" fill="#4A7AC8" stroke={INK} strokeWidth={6} />
    <path d={`M 470 700 Q 468 ${740 + 30 * Math.min(1, ts / 2)} 474 ${760 + 60 * Math.min(1, ts / 2)}`} stroke={PINK} strokeWidth={14} strokeLinecap="round" fill="none" />
  </g>
);
export const V59: S = ({ t }) => {   // "your cone drips all over your hand": a boardwalk, a real hand holds a melting cone; drips run and fall
  const ts = sec(t);
  return (
    <g>
      <Bg id="v59" a="#5AB8F0" b="#D8F0FF" />
      <Sun x={880} y={320} r={70} t={t} c="#FFF0A0" />
      <Sea y={820} t={t} />
      <rect x={-300} y={1100} width={1700} height={900} fill="#B88A5A" />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-300 + i * 180} y1={1100} x2={-300 + i * 180} y2={2000} stroke="#8A6A3A" strokeWidth={5} />)}
      <HandCone ts={ts} />
      <Drips ts={ts} x={474} y={830} fy={1110} c={PINK} seed="v59" every={0.6} r={10} />
      <Drips ts={ts + 0.3} x={652} y={880} fy={1110} c={CREAM} seed="v59b" every={0.8} r={9} />
    </g>
  );
};
export const V60: S = ({ t }) => {   // "somebody ran up a mountain for that": worm's-eye: the runner reaches the summit at dusk and lifts his basket of snow
  const ts = sec(t), up = ease(clamp((ts - 1.0) / 0.5));
  const p = mix(run(380 * Math.min(ts, 1.0)), stand(ts), ease(clamp((ts - 0.8) / 0.3)));
  p.ar = [lerp(p.ar[0], 2.9, up), lerp(p.ar[1], 0.1, up)]; p.al = [lerp(p.al[0], 2.8, up), lerp(p.al[1], 0.15, up)];
  return (
    <g>
      <Bg id="v60" a="#2A2050" b="#E88A6A" />
      <Rays x={540} y={900} t={t} n={8} o={0.2} />
      <Snow t={t} n={40} seed="v60" speed={1.5} />
      <path d="M -300 1300 L 540 860 L 1400 1300 Z" fill="#3A3A5A" stroke={INK} strokeWidth={8} />
      <path d="M 400 935 L 540 860 L 680 935 L 620 920 L 560 950 L 500 920 Z" fill="#F4F8FF" />
      <Rig t={ts} x={300 + 240 * Math.min(1, ts)} floor={1000 - 140 * Math.min(1, ts)} s={1.05} dir={1} pose={p} face={up > 0.5 ? 'happy' : 'worried'} rim="#FFB890" seed="v60" hold={<Basket x={0} y={-10} s={0.7} />} />
      <Txt y={380} s={84} c="#FFF">UP A MOUNTAIN</Txt><Txt y={480} s={84} c={GOLD}>FOR THAT!</Txt>
    </g>
  );
};
export const V61: S = ({ t }) => (   // "Follow for more": the pirate points at the viewer; a cone sits on his table
  <g>
    <Host t={t} pose="point" id="v61" v={4} lines={['FOLLOW', 'FOR MORE!']} />
  </g>
);
