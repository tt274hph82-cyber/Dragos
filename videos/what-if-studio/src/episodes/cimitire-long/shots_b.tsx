import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Skull, Bone, Bones, Skel, Sleeper, Cross, Tomb, Torch, Cypress, Tree, Church, Coffin, Temple, Cart, Zzz } from '../cimitire/shots';
import { Smoke, Stamp } from '../picasso-soba/shots';
import { Sil, SIL } from '../sober-kit';
import { NV } from '../caritas-long/kit';
import { LW, T, Head, scr, P, GOLD, RED, BONE, OCHRE, PURP, GREEN, BLUE, since, Fill, Back, Hills, Skyline, Fog, Label, Count, Slab, CalPage, PinMap, Candle, Bubble, XOut, popIn, clamp, lerp, easeOut, INK } from './kit';

// "Cine a inventat cimitirele?" 16:9, shots C79-C154: the word (koimeterion = dormitor), the Romans and their roads
// of tombs, the catacombs, the churchyards, ossuaries and the plague, the Innocents of Paris and the Catacombs.
type S = React.FC<ShotProps>;

/** A dark stone tunnel in one-point perspective, lit by lamps, walls optionally lined with niches or skulls. */
const Tunnel: React.FC<{ t: number; wall?: 'niche' | 'skulls' | 'rock'; lamp?: string; lamps?: boolean }> = ({ t, wall = 'rock', lamp = P.lamp, lamps = true }) => (
  <g>
    <Fill c="#0C0A10" />
    {Array.from({ length: 7 }, (_, i) => { const k = Math.pow(0.72, i), w = 1500 * k, h = 900 * k; return <path key={i} d={`M ${960 - w / 2} ${520 + h / 2} L ${960 - w / 2} ${520 - h / 2 + w * 0.18} Q 960 ${520 - h / 2 - w * 0.1} ${960 + w / 2} ${520 - h / 2 + w * 0.18} L ${960 + w / 2} ${520 + h / 2}`} fill="none" stroke={['#4A3E46', '#40363E', '#383036', '#302A30', '#28232A', '#221E24', '#1C181E'][i]} strokeWidth={180 * k} />; })}
    <path d="M 210 970 L 900 600 L 1020 600 L 1710 970 Z" fill="#2A2228" />
    {wall === 'skulls' ? [-1, 1].map((d) => Array.from({ length: 40 }, (_, i) => { const r = i % 5, c = Math.floor(i / 5), k = Math.pow(0.8, c), x = 960 + d * (720 * k + 20), y = 520 + (r - 2) * 110 * k; return <Skull key={`${d}${i}`} x={x} y={y} s={0.9 * k} />; })) : null}
    {wall === 'niche' ? [-1, 1].map((d) => Array.from({ length: 18 }, (_, i) => { const r = i % 3, c = Math.floor(i / 3), k = Math.pow(0.78, c), x = 960 + d * (700 * k), y = 400 + r * 150 * k; return <rect key={`${d}${i}`} x={x - (d > 0 ? 0 : 180 * k)} y={y} width={180 * k} height={80 * k} rx={30 * k} fill="#0A080A" stroke="#4A3E46" strokeWidth={6 * k} />; })) : null}
    {lamps ? [[420, 380], [1500, 380], [760, 470], [1160, 470]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={180 - (i > 1 ? 80 : 0)} fill={lamp} opacity={0.25 + 0.05 * Math.sin(t * 0.7 + i)} filter="url(#gsB24)" style={scr} /><circle cx={x} cy={y} r={10 - (i > 1 ? 4 : 0)} fill="#FFE2A0" /></g>) : null}
  </g>
);
/** A medieval church interior: nave, pillars, stained-glass light, an altar with candles. */
const Nave: React.FC<{ t: number; slabs?: boolean }> = ({ t, slabs }) => (
  <g>
    <Fill c="#14121C" />
    <path d="M 760 120 Q 960 20 1160 120 L 1160 520 L 760 520 Z" fill="#2E2A3E" />
    {[-1, 1].map((d) => [0, 1, 2].map((i) => { const k = 1 - i * 0.22, x = 960 + d * (720 - i * 170); return <g key={`${d}${i}`}><rect x={x - 50 * k} y={100 + i * 50} width={100 * k} height={(780 - i * 90)} fill="#3A3448" stroke={INK} strokeWidth={6} /><path d={`M ${x} ${100 + i * 50} Q ${x - d * 200 * k} ${20 + i * 40} ${x - d * 380 * k} ${120 + i * 50}`} stroke="#3A3448" strokeWidth={40 * k} fill="none" /></g>; }))}
    <path d="M 900 160 Q 960 100 1020 160 L 1020 360 L 900 360 Z" fill="#6A3A7A" /><path d="M 900 160 Q 960 100 1020 160 L 1020 360 L 900 360 Z" fill="none" stroke="#2A1A30" strokeWidth={8} />
    {[[920, 200, '#C8402E'], [980, 220, '#2F6FD8'], [940, 290, '#E8B04A'], [990, 300, '#6AA06A']].map(([x, y, c], i) => <rect key={i} x={x as number} y={y as number} width={26} height={40} fill={c as string} opacity={0.8} />)}
    <path d="M 900 360 L 600 980 L 1320 980 L 1020 360 Z" fill="#E8C8FF" opacity={0.07} style={scr} />
    <path d="M -200 880 L 2200 880 L 2200 1200 L -200 1200 Z" fill="#221E2A" />
    {slabs ? Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${260 + i * 200} ${920 + (i % 2) * 40})`}><rect x={-80} y={-20} width={160} height={50} fill="#4A4458" stroke={INK} strokeWidth={4} /><path d="M -20 0 L 20 0 M 0 -14 L 0 20" stroke="#8A84A0" strokeWidth={4} /></g>) : null}
    <rect x={820} y={680} width={280} height={200} fill="#5A4A3A" stroke={INK} strokeWidth={6} />
    {[860, 960, 1060].map((x, i) => <Candle key={x} x={x} y={680} t={t} s={0.8} ph={i} />)}
  </g>
);
/** A modern night highway with billboards (the Roman roadside comparison). */
const Highway: React.FC<{ t: number; board: (i: number) => React.ReactNode }> = ({ t, board }) => (
  <g>
    <Back id="hw" t={t} top="#0C1022" mid="#3A2E4A" hz={640} stars lx={1600} ly={200} lc="#FFB070" />
    <path d="M -200 1100 L 900 640 L 1020 640 L 2200 1100 Z" fill="#1E1C26" />
    {Array.from({ length: 8 }, (_, i) => { const k = ((i * 0.13 + t * 0.012) % 1), y = lerp(650, 1100, k * k); return <rect key={i} x={958 - k * 14} y={y} width={4 + k * 26} height={10 + k * 60} fill="#E8DDC4" opacity={0.8} />; })}
    {[0, 1].map((i) => <g key={i} transform={`translate(${i ? 1500 : 420} 480) scale(${i ? 1 : 0.8})`}><rect x={-12} y={0} width={24} height={300} fill="#2A2632" /><rect x={-300} y={-200} width={600} height={220} fill="#1A1820" stroke="#4A4458" strokeWidth={8} /><circle cy={-90} r={300} fill="#FFE2A0" opacity={0.08} filter="url(#gsB24)" style={scr} />{board(i)}</g>)}
    {[0, 1].map((i) => <g key={i} transform={`translate(${((t * 18 + i * 900) % 2400) - 200} 980)`}><rect x={-120} y={-50} width={240} height={60} rx={20} fill="#2A2632" /><circle cx={110} cy={-20} r={30} fill="#FFE2A0" opacity={0.6} filter="url(#gsB6)" /></g>)}
  </g>
);
/** A boxed recap-style placard with a title and a big glyph. */
const Card: React.FC<{ t: number; x: number; y: number; title: string; c?: string; children?: React.ReactNode; w?: number }> = ({ t, x, y, title, c = BONE, children, w = 420 }) => (t < 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${popIn(t, 6)})`}>
    <rect x={-w / 2} y={-220} width={w} height={440} rx={16} fill="#1E1A28" stroke={P.ochre} strokeWidth={5} />
    <g transform="translate(0 -30)">{children}</g>
    <text y={180} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={c}>{title}</text>
  </g>
);

// ---------------------------------------------------------------- the word
export const C79: S = ({ t }) => <NV t={t} pose="notes" id="nv79" line="PARTEA MEA PREFERATĂ" c={GOLD} tint="#2A4A6A" x={1140} />;
export const C80: S = ({ t }) => (   // "cuvântul": an old dictionary falls open on a desk under a lamp
  <g>
    <Fill c="#1E1622" />
    <circle cx={960} cy={420} r={600} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={-200} y={760} width={2400} height={400} fill="#3A2620" />
    <g transform={`translate(960 560) scale(${popIn(t, 8)})`}>
      <path d="M -620 -260 Q -310 -320 0 -260 L 0 280 Q -310 220 -620 280 Z" fill="#E8DDC4" stroke={INK} strokeWidth={8} />
      <path d="M 620 -260 Q 310 -320 0 -260 L 0 280 Q 310 220 620 280 Z" fill="#DED2B6" stroke={INK} strokeWidth={8} />
      <text x={-310} y={-130} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill={INK}>CIMITIR</text>
      <path d={`M -520 -100 L ${-520 + 420 * easeOut(clamp((t - 10) / 12))} -100`} stroke={RED} strokeWidth={10} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-540} y={-50 + i * 50} width={440 - (i % 3) * 80} height={14} fill="#A89A7E" />)}
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={80} y={-200 + i * 50} width={440 - (i % 4) * 70} height={14} fill="#A89A7E" />)}
    </g>
  </g>
);
export const C81: S = ({ t }) => (   // "Cimitir vine din grecescul koimeterion": a chisel carves the Greek word into marble
  <g>
    <Fill c="#2A2632" />
    <rect x={160} y={240} width={1600} height={480} fill="#D8D0C4" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${200 + random(`c81${i}`) * 1500} ${280 + random(`c81y${i}`) * 400} q 40 ${random(`c81q${i}`) * 30} 80 0`} stroke="#B8B0A4" strokeWidth={3} fill="none" />)}
    <defs><clipPath id="c81c"><rect x={200} y={300} width={1520 * clamp(t / 40)} height={300} /></clipPath></defs>
    <text x={960} y={530} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={190} fill="#5A5262" letterSpacing={10} clipPath="url(#c81c)">ΚΟΙΜΗΤΗΡΙΟΝ</text>
    <g transform={`translate(${200 + 1520 * clamp(t / 40)} 380) rotate(-30)`}><rect x={-14} y={-200} width={28} height={200} fill="#8A8A90" stroke={INK} strokeWidth={4} /><rect x={-30} y={-300} width={60} height={110} rx={8} fill="#6A4A2A" stroke={INK} strokeWidth={5} /></g>
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={200 + 1520 * clamp(t / 40) + Math.cos(i) * (t % 10) * 8} cy={480 - (t % 10) * 6 + i * 6} r={4} fill="#E8E0D4" />)}
    <Label t={t - 6} x={960} y={850} text="KOIMETERION" s={50} c={GOLD} />
  </g>
);
export const C82: S = ({ t }) => (   // "Și știi ce înseamnă?": the Greek letters shuffle and spin in the dark
  <g>
    <Fill c="#16141E" />
    {'ΚΟΙΜΗΤΗΡΙΟΝ'.split('').map((ch, i) => <text key={i} x={300 + i * 120 + Math.sin(t * 0.2 + i) * 40} y={480 + Math.cos(t * 0.17 + i * 2) * 120} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={140} fill={BONE} opacity={0.6} transform={`rotate(${Math.sin(t * 0.1 + i) * 30} ${300 + i * 120} 480)`}>{ch}</text>)}
    <T x={960} y={830} s={110} c={GOLD}>?</T>
  </g>
);
export const C83: S = ({ t }) => (   // "Dormitor.": the word lands over a big quiet bed in moonlight
  <g>
    <Back id="c83" t={t} top="#141A32" mid="#2E2A48" hz={740} moon lx={1500} ly={220} stars />
    <g transform="translate(960 800)"><rect x={-520} y={-120} width={1040} height={120} fill="#5A3A2A" stroke={INK} strokeWidth={8} /><rect x={-560} y={-360} width={60} height={360} fill="#5A3A2A" stroke={INK} strokeWidth={8} /><ellipse cx={-380} cy={-150} rx={110} ry={46} fill="#E8DDC4" stroke={INK} strokeWidth={6} /><path d="M -260 -170 Q 100 -220 520 -140 L 520 -100 L -280 -100 Z" fill="#3A4A7A" stroke={INK} strokeWidth={7} /></g>
    <Head t={t - 2} text="DORMITOR" c={GOLD} y={330} s={170} />
  </g>
);
export const C84: S = ({ t }) => (   // "Locul unde dormi": an ancient Greek asleep on a couch under a moonlit colonnade
  <g>
    <Back id="c84" t={t} top="#101630" mid="#3A3254" hz={780} moon lx={480} ly={200} stars />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={760 + i * 260} y={140} width={70} height={640} fill="#B8B0C8" stroke={INK} strokeWidth={6} />)}
    <rect x={700} y={110} width={1400} height={40} fill="#B8B0C8" stroke={INK} strokeWidth={6} />
    <path d="M 500 780 L 1300 780 L 1300 720 L 1240 640 L 560 700 Z" fill="#6A4A3A" stroke={INK} strokeWidth={6} />
    <g transform="translate(900 680)"><path d="M -300 20 Q -100 -60 260 -20 L 300 30 L -320 40 Z" fill={SIL} /><circle cx={-330} cy={-10} r={50} fill={SIL} />{[-345, -315].map((k) => <path key={k} d={`M ${k - 10} -14 L ${k + 10} -14`} stroke="#FFF" strokeWidth={5} strokeLinecap="round" />)}</g>
    <Zzz x={560} y={540} t={t} />
  </g>
);
export const C85: S = ({ t }) => (   // "Primii creștini": a lamplit house room, a Chi-Rho on the wall, people gathered
  <g>
    <Fill c="#18121A" />
    <rect x={160} y={120} width={1600} height={740} fill="#5A4436" stroke={INK} strokeWidth={10} />
    <g transform="translate(960 300)" stroke="#C8A050" strokeWidth={18} fill="none" strokeLinecap="round"><path d="M 0 -110 L 0 110" /><path d="M -80 -70 L 80 70 M 80 -70 L -80 70" /><path d="M 0 -110 Q 70 -110 70 -60 Q 70 -10 0 -10" /></g>
    <circle cx={960} cy={640} r={420} fill={P.lamp} opacity={0.25} filter="url(#gsB48)" style={scr} />
    <Candle x={960} y={700} t={t} s={1.3} />
    {[560, 760, 1160, 1360].map((x, i) => <Sil key={x} x={x} feet={900} s={0.85} kind="roman" pose={i === 1 ? 'arms' : 'stand'} face="neutral" t={t + i * 9} ph={i} rim={P.lamp} flip={i > 1} />)}
  </g>
);
export const C86: S = ({ t }) => (   // "morții doar dorm": a row of graves with soft Z's rising from each, like a dormitory
  <g>
    <Back id="c86" t={t} top="#101430" mid="#2A2A4A" hz={680} moon lx={960} ly={200} stars />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><Tomb x={240 + i * 290} base={820} w={150} h={210} c="#5A5668" /><Zzz x={240 + i * 290} y={560} t={t + i * 7} s={0.8} /></g>)}
    <Fog t={t} y={820} />
  </g>
);
export const C87: S = ({ t }) => (   // "până la învierea de la sfârșitul lumii": dawn bursting over the hill of graves
  <g>
    <Back id="c87" t={t} top="#2A2446" mid="#F0B070" hz={720} lx={960} ly={lerp(800, 600, clamp(t / 50))} sun rays far={<Hills base={720} c="#3A2E3E" seed="c87" />} />
    {Array.from({ length: 9 }, (_, i) => <Cross key={i} x={200 + i * 190} base={820 + (i % 2) * 30} h={150} c="#2A2030" />)}
  </g>
);
export const C88: S = ({ t }) => (   // "odihnească-se în pace": a modern gravestone with the words carved, flowers and a candle
  <g>
    <Fill c="#1A1A24" />
    <circle cx={960} cy={440} r={520} fill="#C8C0F0" opacity={0.1} filter="url(#gsB48)" style={scr} />
    <rect x={-200} y={820} width={2400} height={400} fill="#2A2830" />
    <g transform="translate(960 820)"><path d="M -360 0 L -360 -500 Q 0 -640 360 -500 L 360 0 Z" fill="#5A5868" stroke={INK} strokeWidth={10} /><path d="M -300 -40 L -300 -470 Q 0 -580 300 -470 L 300 -40" fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={6} />
      <text y={-380} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill="#D8D0E0">ODIHNEASCĂ-SE</text><text y={-300} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill="#D8D0E0">ÎN PACE</text>
      <path d="M -40 -200 L 40 -200 M 0 -240 L 0 -140" stroke="#D8D0E0" strokeWidth={10} /></g>
    <Candle x={720} y={820} t={t} s={1.1} />
    <g transform="translate(1220 820)">{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M ${i * 26 - 40} 0 L ${i * 30 - 50} -110`} stroke="#3A6A3A" strokeWidth={5} /><circle cx={i * 30 - 50} cy={-118} r={18} fill={['#C8402E', '#E8DDC4', '#C8402E', '#E8C84A'][i]} /></g>)}</g>
  </g>
);
export const C89: S = ({ t }) => (   // "Nu «s-a terminat», ci «doarme»": an END card crossed out, DOARME written in
  <g>
    <Fill c="#141218" />
    <rect x={460} y={250} width={1000} height={420} fill="#0A0A0E" stroke="#3A3640" strokeWidth={6} />
    <text x={960} y={510} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize={140} fill="#E8E4F0">S-A TERMINAT</text>
    <XOut t={t - 6} x={960} y={460} r={240} />
    <Head t={t - 16} text="DOARME" c={GOLD} y={820} s={130} />
  </g>
);
export const C90: S = ({ t }) => (   // "dormi ca un mort": today, a guy out cold on a sofa, a friend pointing and laughing
  <g>
    <Fill c="#1C1E2C" />
    <rect x={160} y={120} width={1600} height={700} fill="#2A2E42" />
    <rect x={1240} y={200} width={360} height={240} fill="#3A5A8A" opacity={0.5} stroke={INK} strokeWidth={6} />
    <path d="M 360 760 L 360 560 Q 360 520 400 520 L 1000 520 Q 1040 520 1040 560 L 1040 760 Z" fill="#5A3A4A" stroke={INK} strokeWidth={8} />
    <g transform="translate(700 600)"><path d="M -280 0 Q -100 -60 280 -20 L 300 20 L -300 30 Z" fill={SIL} /><circle cx={-300} cy={-20} r={50} fill={SIL} />{[-315, -285].map((k) => <path key={k} d={`M ${k - 10} -24 L ${k + 10} -24`} stroke="#FFF" strokeWidth={5} strokeLinecap="round" />)}<ellipse cx={-300} cy={6} rx={12} ry={8} fill="#FFF" /></g>
    <Zzz x={420} y={440} t={t} s={1.2} />
    <Sil x={1400} feet={880} s={1} kind="modern" pose="point" face="happy" t={t} rim="#8AB4FF" flip />
  </g>
);
export const C91: S = ({ t }) => <NV t={t} pose="thumbs2" id="nv91" line="E UN COMPLIMENT" c={GOLD} tint="#5A2A4A" x={780} />;
// ---------------------------------------------------------------- Rome
export const C92: S = ({ t }) => (   // "Romanii erau mai practici": Rome at golden hour: aqueduct, domes, an SPQR banner
  <g>
    <Back id="c92" t={t} top="#2A3050" mid="#E0A068" hz={760} lx={1500} ly={360} sun far={<Skyline base={740} c="#6A4A44" kind="rome" seed="c92" />} />
    <g>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 230 - 100} 820 L ${i * 230 - 100} 600 A 85 85 0 0 1 ${i * 230 + 70} 600 L ${i * 230 + 70} 820`} fill="none" stroke="#8A6650" strokeWidth={40} />)}<rect x={-200} y={480} width={2400} height={50} fill="#8A6650" /></g>
    <g transform="translate(960 300)"><rect x={-6} y={-200} width={12} height={320} fill="#5A3A26" /><rect x={-150} y={-200} width={300} height={190} fill={RED} stroke={INK} strokeWidth={6} /><text y={-80} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={70} fill={GOLD}>SPQR</text></g>
  </g>
);
export const C93: S = ({ t }) => <g><Fill c="#1E1A24" /><Slab t={t} lines={['~450', 'ÎNAINTE DE HRISTOS']} /></g>;   // "Pe la 450 înainte de Hristos"
export const C94: S = ({ t }) => (   // "au scris o lege clară": twelve bronze tablets hung in the Forum, one glowing
  <g>
    <Back id="c94" t={t} top="#2A2E48" mid="#B88A5A" hz={820} lx={300} ly={300} sun far={<Skyline base={800} c="#5A4440" kind="rome" seed="c94" />} />
    {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${330 + (i % 6) * 250} ${300 + Math.floor(i / 6) * 260})`}><rect x={-90} y={-110} width={180} height={220} rx={8} fill={i === 9 ? '#E0A848' : '#9A6A3A'} stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-70} y={-90 + k * 32} width={140 - (k % 2) * 30} height={8} fill="#3A2A1A" opacity={0.6} />)}{i === 9 ? <circle r={200} fill={GOLD} opacity={0.25} filter="url(#gsB24)" style={scr} /> : null}<text y={-124} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={30} fill={BONE}>{['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i]}</text></g>)}
    <Label t={t - 6} x={960} y={140} text="LEGEA CELOR 12 TABLE" s={46} />
  </g>
);
export const C95: S = ({ t }) => (   // "niciun mort nu se îngroapă în oraș": a legionary blocks a funeral bier at the gate
  <g>
    <Back id="c95" t={t} top="#22284A" mid="#A0705A" hz={840} lx={1600} ly={300} sun />
    <rect x={-200} y={160} width={700} height={700} fill="#8A7060" stroke={INK} strokeWidth={8} /><path d="M 240 860 L 240 520 A 140 140 0 0 1 520 520 L 520 860 Z" fill="#1A1418" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-200 + i * 120} y={120} width={80} height={60} fill="#8A7060" stroke={INK} strokeWidth={6} />)}
    <Sil x={380} feet={880} s={1.05} kind="roman" pose="point" face="angry" t={t} rim={P.lamp} />
    <g transform="translate(1180 700)"><rect x={-260} y={-20} width={520} height={30} fill="#5A3A26" /><path d="M -220 -20 Q 0 -90 220 -20 Z" fill="#E8DDC4" /></g>
    {[900, 1460].map((x, i) => <Sil key={x} x={x} feet={880} s={0.95} kind="greek" pose="carry" face="shock" t={t} ph={i} rim={P.lamp} flip />)}
    <Bubble t={t - 6} x={560} y={260} text="NU AICI!" tail={-1} />
  </g>
);
export const C96: S = ({ t }) => (   // "Pentru igienă": a hot Roman alley, flies buzzing over a covered body, people holding noses
  <g>
    <Back id="c96" t={t} top="#3A4060" mid="#D0A070" hz={860} lx={960} ly={140} sun />
    <rect x={-200} y={200} width={760} height={680} fill="#A88060" stroke={INK} strokeWidth={8} /><rect x={1360} y={180} width={760} height={700} fill="#9A7458" stroke={INK} strokeWidth={8} />
    <path d="M 760 840 Q 960 790 1160 840 Z" fill="#E8DDC4" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={960 + Math.sin(t * 0.5 + i * 2) * 160} cy={740 + Math.cos(t * 0.6 + i) * 70} r={6} fill={SIL} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${880 + i * 80} 800 q 20 -60 0 -120 q -20 -60 0 -120`} stroke={GREEN} strokeWidth={8} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 0.3 + i)} />)}
    <Sil x={520} feet={900} s={0.9} kind="roman" pose="nose" face="disgust" t={t} rim={P.lamp} />
    <Sil x={1420} feet={900} s={0.9} kind="greek" pose="nose" face="disgust" t={t + 7} rim={P.lamp} flip />
    <Label t={t - 4} x={960} y={150} text="IGIENĂ" s={52} c={GREEN} />
  </g>
);
export const C97: S = ({ t }) => (   // "pentru foc": a funeral pyre burns too close to wooden roofs, sparks drifting onto them
  <g>
    <Back id="c97" t={t} top="#1A1020" mid="#6A2A2A" hz={820} lx={960} ly={620} lc="#FF7A3A" />
    {Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={i * 440 - 200} y={420 + (i % 2) * 60} width={360} height={420} fill="#5A3A2E" stroke={INK} strokeWidth={6} /><path d={`M ${i * 440 - 220} ${420 + (i % 2) * 60} L ${i * 440 - 20} ${320 + (i % 2) * 60} L ${i * 440 + 180} ${420 + (i % 2) * 60} Z`} fill="#7A4A2A" stroke={INK} strokeWidth={6} /></g>)}
    <g transform="translate(960 840)">{Array.from({ length: 5 }, (_, i) => <rect key={i} x={-200} y={-30 - i * 30} width={400} height={26} fill="#5A3A22" stroke={INK} strokeWidth={4} />)}<circle cy={-260} r={340} fill="#FF7A2A" opacity={0.35} filter="url(#gsB48)" style={scr} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-150 + i * 50} -150 Q ${-140 + i * 50} ${-340 - 60 * Math.sin(t * 0.6 + i)} ${-110 + i * 50} ${-420 - 40 * Math.sin(t * 0.4 + i)} Q ${-80 + i * 50} -300 ${-100 + i * 50} -150 Z`} fill={i % 2 ? '#FFB03A' : '#FF7A2A'} />)}</g>
    {Array.from({ length: 24 }, (_, i) => { const k = ((t * 1.2 + i * 11) % 80) / 80; return <circle key={i} cx={960 + (random(`c97${i}`) - 0.5) * 1400 * k} cy={600 - k * 400} r={4} fill="#FFD070" opacity={1 - k} />; })}
    <Label t={t - 4} x={960} y={150} text="FOC" s={52} c="#FF9A4A" />
  </g>
);
export const C98: S = ({ t }) => (   // "lumea se temea de morți": Romans cower behind a column as a pale ghost rises
  <g>
    <Back id="c98" t={t} top="#0E1228" mid="#2A2A48" hz={840} moon lx={1500} ly={180} stars />
    <rect x={500} y={120} width={140} height={740} fill="#B8B0C0" stroke={INK} strokeWidth={8} />
    <Sil x={420} feet={880} s={0.95} kind="roman" pose="shock" face="scared" t={t} rim="#C8C0F0" />
    <Sil x={260} feet={880} s={0.85} kind="greek" pose="shock" face="scared" t={t + 5} rim="#C8C0F0" />
    <g transform={`translate(1240 ${lerp(900, 560, easeOut(clamp(t / 30)))})`} opacity={0.75}><path d="M -110 200 Q -140 -160 0 -200 Q 140 -160 110 200 L 70 150 L 36 200 L 0 150 L -36 200 L -70 150 Z" fill="#E8E4FF" filter="url(#gsB6)" /><ellipse cx={-36} cy={-90} rx={18} ry={24} fill={INK} /><ellipse cx={36} cy={-90} rx={18} ry={24} fill={INK} /><ellipse cx={0} cy={-10} rx={24} ry={30} fill={INK} /></g>
    <Label t={t - 4} x={960} y={150} text="FRICĂ" s={52} c={PURP} />
  </g>
);
export const C99: S = ({ t }) => (   // "toate mormintele s-au mutat afară": a funeral procession leaves through the city gate at dusk
  <g>
    <Back id="c99" t={t} top="#202440" mid="#B8785A" hz={820} lx={300} ly={420} sun />
    <rect x={1100} y={160} width={1100} height={700} fill="#7A6050" stroke={INK} strokeWidth={8} /><path d="M 1400 860 L 1400 520 A 160 160 0 0 1 1720 520 L 1720 860 Z" fill="#1A1418" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={1100 + i * 140} y={120} width={90} height={60} fill="#7A6050" stroke={INK} strokeWidth={6} />)}
    {[0, 1, 2, 3, 4].map((i) => <Sil key={i} x={lerp(1500, 500, clamp(t / 90)) + i * 150} feet={880} s={0.8} kind={i === 2 ? 'mourner' : 'greek'} pose={i === 1 || i === 3 ? 'carry' : 'walk'} face="sad" t={t + i * 6} ph={i} rim="#FFB070" flip />)}
    <g transform={`translate(${lerp(1500, 500, clamp(t / 90)) + 300} 720)`}><rect x={-200} y={-14} width={400} height={24} fill="#5A3A26" /><path d="M -170 -14 Q 0 -70 170 -14 Z" fill="#E8DDC4" /></g>
  </g>
);
export const C100: S = ({ t }) => (   // "pe marginea drumurilor": the paved road out of the city, tombs and cypresses on both sides
  <g>
    <Back id="c100" t={t} top="#2A3050" mid="#E0A870" hz={560} lx={960} ly={480} sun rays far={<Hills base={560} c="#5A4A50" seed="c100" amp={40} />} />
    <path d="M 600 1100 L 940 560 L 980 560 L 1320 1100 Z" fill="#6A6068" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${640 + i * 3} ${1080 - i * 38} L ${1280 - i * 3} ${1080 - i * 38}`} stroke="#4A4048" strokeWidth={3} />)}
    {[-1, 1].map((d) => Array.from({ length: 6 }, (_, i) => { const k = Math.pow(0.72, i), x = 960 + d * (560 * k + 90), b = 560 + 540 * k; return <g key={`${d}${i}`}><rect x={x - 90 * k} y={b - 260 * k} width={180 * k} height={260 * k} fill={i % 2 ? '#C8B8A0' : '#B8A890'} stroke={INK} strokeWidth={5 * k} /><path d={`M ${x - 100 * k} ${b - 260 * k} L ${x} ${b - 330 * k} L ${x + 100 * k} ${b - 260 * k} Z`} fill="#A89880" stroke={INK} strokeWidth={5 * k} /><Cypress x={x + d * 150 * k} base={b} h={420 * k} c="#1E3226" /></g>; }))}
  </g>
);
export const C101: S = ({ t }) => (   // "Cea mai celebră, Via Appia": a carved milestone by the road: VIA APPIA
  <g>
    <Back id="c101" t={t} top="#2E3454" mid="#D89A68" hz={700} lx={1500} ly={420} sun far={<Hills base={700} c="#5A4650" seed="c101" />} />
    <path d="M -200 1100 L 1200 700 L 2200 760 L 2200 1100 Z" fill="#6A6068" />
    <g transform={`translate(700 820) scale(${popIn(t, 8)})`}><path d="M -120 0 L -110 -460 Q 0 -500 110 -460 L 120 0 Z" fill="#D8D0C0" stroke={INK} strokeWidth={8} /><text y={-330} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={54} fill="#4A4250">VIA</text><text y={-260} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={54} fill="#4A4250">APPIA</text><text y={-160} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={70} fill="#4A4250">III</text></g>
    <Cypress x={1300} base={760} h={400} c="#1E3226" /><Cypress x={1460} base={770} h={460} c="#1E3226" />
  </g>
);
export const C102: S = ({ t }) => (   // "era plină de morminte, kilometri întregi": aerial: the road to the horizon lined with tombs, a km counter
  <g>
    <Fill c="#6A7050" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={random(`c102${i}`) * 1920} cy={random(`c102y${i}`) * 1080} r={30 + random(`c102r${i}`) * 50} fill="#5A6044" opacity={0.6} />)}
    <path d="M 860 -100 L 1060 -100 L 1060 1200 L 860 1200 Z" fill="#8A8078" transform="rotate(-20 960 540)" />
    <g transform="rotate(-20 960 540)">{Array.from({ length: 22 }, (_, i) => [-1, 1].map((d) => <g key={`${i}${d}`} transform={`translate(${960 + d * 160} ${-80 + i * 60 + ((t * 2) % 60)})`}><rect x={-50} y={-22} width={100} height={44} fill="#D8C8B0" stroke={INK} strokeWidth={4} /><circle cx={d * 90} cy={0} r={16} fill="#1E3226" /></g>))}</g>
    <Count t={t - 2} to={16} dur={30} x={1460} y={300} s={140} c={GOLD} post=" KM" sub="DE MORMINTE" />
  </g>
);
export const C103: S = ({ t }) => (   // "Și pe pietre scria": close on a marble tomb front, carved lettering catching the light
  <g>
    <Fill c="#2A2630" />
    <rect x={200} y={140} width={1520} height={700} fill="#D8D0C4" stroke={INK} strokeWidth={10} />
    <rect x={260} y={200} width={1400} height={580} fill="none" stroke="#A8A094" strokeWidth={8} />
    {['D · M', 'MARCVS · VALERIVS', 'VIXIT · ANNOS · LXII', 'STA · VIATOR · ET · LEGE'].map((l, i) => <text key={i} x={960} y={330 + i * 130} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={i === 3 ? 76 : 70} fill={i === 3 ? '#7A4A2A' : '#5A5262'} opacity={clamp((t - i * 6) / 6)} letterSpacing={6}>{l}</text>)}
    <path d={`M 200 140 L ${200 + 400 * Math.sin(t * 0.02) + 400} 140 L ${200 + 400 * Math.sin(t * 0.02)} 840 L 200 840 Z`} fill="#FFF" opacity={0.06} style={scr} />
  </g>
);
export const C104: S = ({ t }) => (   // "Oprește-te, călătorule": a traveller on the road stops, the tomb 'speaks' in a bubble
  <g>
    <Back id="c104" t={t} top="#2A3052" mid="#D8A070" hz={780} lx={300} ly={440} sun far={<Hills base={760} c="#5A4650" seed="c104" />} />
    <path d="M -200 1100 L 400 780 L 1600 780 L 2200 1100 Z" fill="#6A6068" />
    <g transform="translate(1340 840)"><rect x={-180} y={-420} width={360} height={420} fill="#D0C4B0" stroke={INK} strokeWidth={8} /><path d="M -200 -420 L 0 -520 L 200 -420 Z" fill="#B8AC98" stroke={INK} strokeWidth={8} />{Array.from({ length: 4 }, (_, i) => <rect key={i} x={-130} y={-340 + i * 50} width={260} height={12} fill="#7A7068" />)}</g>
    <Sil x={lerp(400, 820, clamp(t / 30))} feet={900} s={0.95} kind="greek" pose={t < 30 ? 'walk' : 'stand'} face="shock" t={t} rim="#FFB070" />
    <Bubble t={t - 10} x={1340} y={260} text="OPREȘTE-TE, CĂLĂTORULE!" tail={1} s={40} />
  </g>
);
export const C105: S = ({ t }) => <Highway t={t} board={(i) => <text y={-70} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={i ? 64 : 56} fill={i ? '#FFD23F' : '#8AE0FF'}>{i ? 'CREDIT RAPID' : 'PIZZA 24/7'}</text>} />;   // "Ca panourile publicitare de pe autostradă"
export const C106: S = ({ f, t }) => (   // "aici zace Marcus, un om bun": the CREDIT RAPID board flips to a tomb inscription
  <g>
    <Fill c="#0E0E18" />
    <g transform="translate(960 440)">
      <rect x={-12} y={180} width={24} height={600} fill="#2A2632" />
      <rect x={-640} y={-260} width={1280} height={460} fill="#1A1820" stroke="#4A4458" strokeWidth={10} />
      <circle r={700} fill="#FFE2A0" opacity={0.08} filter="url(#gsB48)" style={scr} />
      {since(f, 'aici', 1) < 0 ? <text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill="#FFD23F">CREDIT RAPID</text>
        : <g transform={`scale(1 ${clamp(since(f, 'aici', 1) / 6)})`}><rect x={-620} y={-240} width={1240} height={420} fill="#D8D0C4" /><text y={-40} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={110} fill="#4A4250">AICI ZACE MARCUS</text><text y={100} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={80} fill="#7A4A2A">UN OM BUN</text></g>}
    </g>
  </g>
);
export const C107: S = ({ t }) => (   // "Primii creștini din Roma au săpat": diggers with picks hack a tunnel by oil lamp
  <g>
    <Tunnel t={t} wall="rock" />
    {[700, 1220].map((x, i) => <Sil key={x} x={x} feet={920} s={1.05} kind="roman" pose="dig" face="angry" t={t + i * 10} rim={P.lamp} tool flip={i === 1} />)}
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={960 + Math.cos(i) * (t % 12) * 10} cy={560 + (t % 12) * 8 - i * 4} r={6} fill="#8A7A6A" />)}
  </g>
);
export const C108: S = ({ t }) => (   // "catacombe": a gallery lined with burial niches, lamps flickering
  <g>
    <Tunnel t={t} wall="niche" />
    <Label t={t - 4} x={960} y={150} text="CATACOMBE" s={56} c={GOLD} />
  </g>
);
export const C109: S = ({ t }) => (   // "pe mai multe etaje": a cutaway of the hillside showing galleries on four levels
  <g>
    <Back id="c109" t={t} top="#22284A" mid="#C08A5A" hz={260} lx={1500} ly={140} sun ground="#5A4434" />
    {Array.from({ length: 4 }, (_, i) => <g key={i} opacity={clamp((t - i * 6) / 6)}><path d={`M 200 ${360 + i * 170} L 1720 ${360 + i * 170}`} stroke="#140E0C" strokeWidth={70} strokeLinecap="round" />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={260 + k * 120} y={322 + i * 170} width={60} height={22} rx={8} fill="#2A1E18" />)}<circle cx={300 + ((t * 6 + i * 300) % 1400)} cy={360 + i * 170} r={30} fill={P.lamp} opacity={0.5} filter="url(#gsB12)" style={scr} /></g>)}
    {[[400, 360, 530], [1500, 530, 700], [900, 700, 870]].map(([x, a, b], i) => <path key={i} d={`M ${x} ${a} L ${x} ${b}`} stroke="#140E0C" strokeWidth={50} />)}
    {[0, 1, 2, 3].map((i) => <text key={i} x={140} y={374 + i * 170} textAnchor="end" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={BONE}>-{i + 1}</text>)}
  </g>
);
export const C110: S = ({ t }) => (   // "sute de kilometri în total": a map of Rome, tunnels spreading out under the countryside
  <g>
    <Fill c="#2A2E26" />
    <circle cx={960} cy={520} r={220} fill="#6A5A4A" stroke={BONE} strokeWidth={8} /><Label t={0} x={960} y={540} text="ROMA" s={50} />
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <g key={i}><path d={`M ${960 + Math.cos(a) * 220} ${520 + Math.sin(a) * 220} L ${960 + Math.cos(a) * 900} ${520 + Math.sin(a) * 900}`} stroke="#8A8070" strokeWidth={10} /><path d={`M ${960 + Math.cos(a) * 300} ${520 + Math.sin(a) * 300} ${Array.from({ length: 6 }, (_, k) => `L ${960 + Math.cos(a + Math.sin(k + i) * 0.2) * (300 + k * 90 * clamp(t / 40))} ${520 + Math.sin(a + Math.sin(k + i) * 0.2) * (300 + k * 90 * clamp(t / 40))}`).join(' ')}`} stroke={GOLD} strokeWidth={6} fill="none" opacity={0.8} /></g>; })}
    <Count t={t - 4} to={150} dur={30} x={1500} y={180} s={110} c={GOLD} pre="~" post=" KM" sub="DE TUNELURI" />
  </g>
);
export const C111: S = ({ t }) => (   // "Se zice că se ascundeau acolo de persecuții": a family hides in the dark while soldiers' torches pass above, MIT?
  <g>
    <Fill c="#0C0A10" />
    <rect x={-200} y={-200} width={2400} height={500} fill="#2A2228" />
    <rect x={-200} y={300} width={2400} height={80} fill="#4A3E3A" />
    {[0, 1].map((i) => <g key={i}><Sil x={((t * 6 + i * 400) % 2400) - 200} feet={300} s={0.55} kind="roman" pose="walk" t={t} ph={i} rim="#FF9A4A" /><Torch x={((t * 6 + i * 400) % 2400) - 160} y={170} t={t} s={0.6} /></g>)}
    <path d="M 300 760 Q 960 600 1620 760 L 1620 1100 L 300 1100 Z" fill="#1A1418" />
    {[760, 900, 1060].map((x, i) => <Sil key={x} x={x} feet={900} s={0.8} kind="greek" pose="arms" face="scared" t={t + i * 6} rim="#8A7AA0" />)}
    <Stamp t={t - 16} x={1500} y={600} text="MIT?" rot={-10} size={110} c={PURP} />
  </g>
);
export const C112: S = ({ t }) => (   // "acolo își îngropau morții și țineau slujbe de pomenire": a memorial meal in a frescoed chamber
  <g>
    <Fill c="#16101A" />
    <path d="M 160 860 L 160 260 Q 960 20 1760 260 L 1760 860 Z" fill="#5A4436" stroke={INK} strokeWidth={10} />
    {[[400, 360], [1520, 360]].map(([x, y], i) => <g key={i}><rect x={x - 120} y={y - 90} width={240} height={180} fill="#8A6A4A" stroke={INK} strokeWidth={5} /><path d={`M ${x - 60} ${y + 40} Q ${x} ${y - 60} ${x + 60} ${y + 40}`} stroke="#3A6A5A" strokeWidth={8} fill="none" /><circle cx={x} cy={y - 30} r={20} fill="#C8402E" /></g>)}
    <rect x={560} y={680} width={800} height={60} fill="#6A4A30" stroke={INK} strokeWidth={6} />
    <circle cx={960} cy={620} r={360} fill={P.lamp} opacity={0.3} filter="url(#gsB48)" style={scr} />
    {[780, 960, 1140].map((x, i) => <Candle key={x} x={x} y={680} t={t} s={0.9} ph={i} />)}
    {[600, 760, 1160, 1320].map((x, i) => <Sil key={x} x={x} feet={880} s={0.75} kind="greek" pose={i === 2 ? 'carry' : 'stand'} face="sad" t={t + i * 7} rim={P.lamp} flip={i > 1} />)}
  </g>
);
export const C113: S = ({ t }) => (   // "Să locuiască acolo? Nu prea.": a cosy bed and a kitchen jammed in a niche, crossed out
  <g>
    <Tunnel t={t} wall="niche" />
    <g transform="translate(960 640)"><rect x={-260} y={-40} width={520} height={100} fill="#6A4A3A" stroke={INK} strokeWidth={6} /><ellipse cx={-160} cy={-50} rx={80} ry={30} fill="#E8DDC4" stroke={INK} strokeWidth={5} /><path d="M -80 -60 Q 100 -90 260 -40 L 260 -20 L -80 -20 Z" fill="#7A3A4A" stroke={INK} strokeWidth={5} /></g>
    <XOut t={t - 10} x={960} y={600} r={260} />
    <Head t={t - 18} text="NU PREA" c={RED} y={230} s={100} />
  </g>
);
// ---------------------------------------------------------------- churchyards
export const C114: S = ({ t }) => (   // "Apoi creștinismul câștigă": a medieval town at sunrise, the cathedral towering
  <g>
    <Back id="c114" t={t} top="#2A2C4E" mid="#E0A070" hz={800} lx={1000} ly={560} sun rays far={<Skyline base={780} c="#4A3A4A" kind="medieval" seed="c114" />} />
    <Fog t={t} y={780} c="#E8C8B0" o={0.2} />
  </g>
);
export const C115: S = ({ t }) => (   // "Morții se mută înapoi în oraș": coffins carried back in through the town gate
  <g>
    <Back id="c115" t={t} top="#2A2C4A" mid="#9A7A8A" hz={820} lx={1600} ly={300} lc="#E8E0F0" far={<Skyline base={600} c="#3A3448" kind="medieval" seed="c115" />} />
    <rect x={460} y={260} width={1000} height={600} fill="#6A6070" stroke={INK} strokeWidth={8} /><path d="M 800 860 L 800 520 A 160 160 0 0 1 1120 520 L 1120 860 Z" fill="#1A1620" />
    {[-1, 1].map((d) => <g key={d}><rect x={960 + d * 560 - 110} y={140} width={220} height={720} fill="#5A5262" stroke={INK} strokeWidth={8} /><path d={`M ${960 + d * 560 - 130} 140 L ${960 + d * 560} 20 L ${960 + d * 560 + 130} 140 Z`} fill="#3E3850" stroke={INK} strokeWidth={8} /></g>)}
    {[0, 1].map((i) => <g key={i} transform={`translate(${lerp(1700, 1000, clamp((t - i * 20) / 70)) } 800)`}><Coffin x={0} y={-160} s={0.55} /><Sil x={-60} feet={80} s={0.55} kind="monk" pose="carry" t={t} ph={i} rim="#E8E0F0" /><Sil x={60} feet={80} s={0.55} kind="monk" pose="carry" t={t + 6} ph={i} rim="#E8E0F0" /></g>)}
  </g>
);
export const C116: S = ({ t }) => (   // "Lângă biserică": bird's-eye: a church roof with graves packed around it inside a wall
  <g>
    <Fill c="#3A4A34" />
    <rect x={260} y={60} width={1400} height={880} rx={30} fill="#4A5A3E" stroke="#6A6070" strokeWidth={24} />
    <g transform="translate(960 500)"><path d="M -420 -140 L 420 -140 L 420 140 L -420 140 Z" fill="#6A4A3A" stroke={INK} strokeWidth={8} /><path d="M -420 0 L 420 0" stroke={INK} strokeWidth={8} /><rect x={420} y={-90} width={180} height={180} fill="#5A4A3A" stroke={INK} strokeWidth={8} /><path d="M 460 0 L 560 0 M 510 -50 L 510 50" stroke={GOLD} strokeWidth={12} /></g>
    {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2, r = 1 + random(`c116${i}`) * 0.25, x = 960 + Math.cos(a) * 600 * r, y = 500 + Math.sin(a) * 340 * r; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-18} y={-30} width={36} height={60} fill="#8A8478" stroke={INK} strokeWidth={4} /></g>; })}
  </g>
);
export const C117: S = ({ t }) => (   // "cât mai aproape de sfinți și de altar": ghosts jostling in a queue toward the altar
  <g>
    <Nave t={t} />
    {Array.from({ length: 6 }, (_, i) => { const k = i / 5; return <g key={i} transform={`translate(${lerp(960, 300, k) + Math.sin(t * 0.3 + i) * 10} ${lerp(820, 980, k)}) scale(${lerp(0.6, 1.1, k)})`} opacity={0.7}><path d="M -60 0 Q -70 -170 0 -190 Q 70 -170 60 0 L 40 -20 L 20 0 L 0 -20 L -20 0 L -40 -20 Z" fill="#E8E4FF" filter="url(#gsB6)" /><circle cx={-16} cy={-130} r={8} fill={INK} /><circle cx={16} cy={-130} r={8} fill={INK} /><ellipse cx={0} cy={-96} rx={9} ry={11} fill={INK} /></g>; })}
  </g>
);
export const C118: S = ({ t }) => (   // "Cu cât mai aproape, cu atât mai bine": a price board: next to the altar = $$$, by the wall = $
  <g>
    <Fill c="#1A1620" />
    <g transform={`translate(960 470) scale(${popIn(t, 7)})`}>
      <rect x={-560} y={-330} width={1120} height={660} rx={14} fill="#3A2A20" stroke={INK} strokeWidth={10} />
      <rect x={-520} y={-290} width={1040} height={580} fill="#1E2A22" />
      <text y={-180} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={62} fill={BONE}>PREȚURI LOCURI</text>
      {[['LÂNGĂ ALTAR', '¤¤¤¤¤'], ['ÎN BISERICĂ', '¤¤¤'], ['ÎN CURTE', '¤'], ['LÂNGĂ GARD', '—']].map(([a, b], i) => <g key={i} opacity={clamp((t - 6 - i * 5) / 5)}><text x={-440} y={-70 + i * 100} fontFamily={FONT.title} fontWeight={800} fontSize={52} fill="#E8E4D8">{a}</text><text x={440} y={-70 + i * 100} textAnchor="end" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={GOLD}>{b}</text></g>)}
    </g>
  </g>
);
export const C119: S = ({ t }) => (   // "Cei bogați își cumpărau loc chiar în biserică, sub podea": a rich man in furs stands on his engraved slab
  <g>
    <Nave t={t} slabs />
    <Sil x={720} feet={960} s={1.05} kind="boyar" pose="arms" face="happy" t={t} rim={P.lamp} />
    <g transform="translate(720 990)"><rect x={-160} y={-20} width={320} height={60} fill="#8A7A9A" stroke={GOLD} strokeWidth={5} /></g>
  </g>
);
export const C120: S = ({ t }) => (   // "Cei săraci, în curte": rain on a muddy yard of crooked wooden crosses
  <g>
    <Back id="c120" t={t} top="#1E2232" mid="#4A4A5A" hz={700} lc="#B8C0D8" lx={960} ly={140} far={<Church x={1500} base={700} s={0.6} t={t} c="#3A3648" />} />
    {Array.from({ length: 14 }, (_, i) => <Cross key={i} x={120 + i * 130} base={760 + (i % 3) * 70} h={140} tilt={(random(`c120${i}`) - 0.5) * 30} c="#4A3A2A" />)}
    {Array.from({ length: 80 }, (_, i) => { const x = (random(`c120r${i}`) * 2200 + t * 4) % 2200 - 140, y = ((random(`c120y${i}`) * 1100 + t * 30) % 1100); return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 40} stroke="#B8C0D8" strokeWidth={2} opacity={0.4} />; })}
    <Sil x={900} feet={940} s={0.9} kind="peasant" pose="stand" face="sad" t={t} rim="#B8C0D8" />
  </g>
);
export const C121: S = ({ t }) => (   // "Și curtea se umplea": time-lapse, crosses multiplying until there is no ground left
  <g>
    <Back id="c121" t={t} top="#22263A" mid="#5A5068" hz={620} lx={300} ly={200} lc="#E8E0F0" far={<Church x={300} base={620} s={0.55} t={t} />} />
    {Array.from({ length: 90 }, (_, i) => i < t * 1.6 ? <Cross key={i} x={80 + random(`c121${i}`) * 1760} base={680 + random(`c121y${i}`) * 300} h={80 + random(`c121h${i}`) * 50} tilt={(random(`c121t${i}`) - 0.5) * 30} c="#5A4A38" /> : null)}
  </g>
);
export const C122: S = ({ t }) => (   // "groparii scoteau oasele vechi": a gravedigger lifts old bones out with his shovel at dusk
  <g>
    <Back id="c122" t={t} top="#1E203A" mid="#8A5A4A" hz={760} lx={1500} ly={520} sun far={<Church x={1500} base={760} s={0.5} t={t} />} />
    <path d="M 500 860 Q 760 1000 1020 860 Z" fill="#140E0C" />
    <Bones x={1300} y={880} w={500} n={20} seed="c122" />
    <Sil x={760} feet={880} s={1.05} kind="digger" pose="dig" face="neutral" t={t} rim="#FFB070" tool />
    {t % 40 > 20 ? <Skull x={900 + (t % 40 - 20) * 14} y={700 - Math.sin(((t % 40 - 20) / 20) * Math.PI) * 200} s={1} rot={t * 10} /> : null}
  </g>
);
export const C123: S = ({ t }) => (   // "le puneau în case speciale: osuare": a charnel house window, skulls stacked behind a grille
  <g>
    <Back id="c123" t={t} top="#202436" mid="#5A4A58" hz={900} lx={300} ly={200} moon lc="#E8E0F0" />
    <rect x={260} y={160} width={1400} height={740} fill="#8A8278" stroke={INK} strokeWidth={10} />
    <path d="M 160 160 L 960 20 L 1760 160 Z" fill="#5A4A40" stroke={INK} strokeWidth={10} />
    <path d="M 520 860 L 520 420 Q 960 260 1400 420 L 1400 860 Z" fill="#14101A" />
    {Array.from({ length: 50 }, (_, i) => <Skull key={i} x={580 + (i % 10) * 84} y={460 + Math.floor(i / 10) * 80} s={0.75} />)}
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={560 + i * 100} y1={340} x2={560 + i * 100} y2={860} stroke="#1A1620" strokeWidth={14} />)}
    <Label t={t - 4} x={960} y={140} text="OSUAR" s={52} c={GOLD} />
  </g>
);
export const C124: S = ({ t }) => (   // "În Cehia": a small Gothic chapel in a snowy Bohemian graveyard
  <g>
    <Back id="c124" t={t} top="#1A2238" mid="#7A7E98" hz={780} lx={1500} ly={240} lc="#E8E4F0" moon far={<Hills base={760} c="#3A3E52" seed="c124" />} ground="#C8CCD8" />
    <Church x={960} base={820} s={0.85} t={t} c="#8A8494" />
    {Array.from({ length: 10 }, (_, i) => <Cross key={i} x={200 + i * 170 + (i > 4 ? 300 : 0)} base={860 + (i % 2) * 30} h={110} c="#3A3440" />)}
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(random(`c124${i}`) * 2000 + Math.sin(t * 0.05 + i) * 30) % 2000} cy={(random(`c124y${i}`) * 1100 + t * 2) % 1100} r={3 + random(`c124r${i}`) * 3} fill="#FFF" opacity={0.7} />)}
    <Label t={t - 4} x={960} y={140} text="CEHIA" s={52} />
  </g>
);
export const C125: S = ({ t }) => (   // "o capelă decorată cu oasele a zeci de mii de oameni": garlands of skulls and bones over an arch
  <g>
    <Fill c="#16121A" />
    <circle cx={960} cy={500} r={600} fill={P.lamp} opacity={0.16} filter="url(#gsB48)" style={scr} />
    <path d="M 360 1000 L 360 460 Q 960 40 1560 460 L 1560 1000" stroke="#3A3040" strokeWidth={120} fill="none" />
    {Array.from({ length: 28 }, (_, i) => { const a = Math.PI + (i / 27) * Math.PI, x = 960 + Math.cos(a) * 600, y = 520 + Math.sin(a) * 440; return <Skull key={i} x={x} y={y} s={0.9} rot={(a - Math.PI * 1.5) * 57} />; })}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${520 + i * 180} 300 Q ${610 + i * 180} ${400 + Math.sin(t * 0.1 + i) * 6} ${700 + i * 180} 300`} stroke={BONE} strokeWidth={14} fill="none" strokeDasharray="30 10" />)}
    <Count t={t - 6} to={40000} dur={30} y={760} s={110} c={GOLD} pre="~" sub="DE OAMENI" />
  </g>
);
export const C126: S = ({ t }) => (   // "Cu un candelabru făcut din oase": the bone chandelier, candles lit, slowly turning
  <g>
    <Fill c="#100C12" />
    <line x1={960} y1={-100} x2={960} y2={260} stroke="#3A3040" strokeWidth={10} />
    <g transform={`translate(960 420) scale(${Math.cos(t * 0.03)} 1)`}>
      <Skull x={0} y={-140} s={1.4} />
      {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <g key={i}><Bone x={Math.cos(a) * 200} y={-60 + Math.sin(a) * 40} s={1.6} rot={a * 57} /><Skull x={Math.cos(a) * 360} y={Math.sin(a) * 60} s={0.8} /></g>; })}
    </g>
    {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + t * 0.03; return <Candle key={i} x={960 + Math.cos(a) * 420} y={440 + Math.sin(a) * 70} t={t} s={0.7} ph={i} />; })}
    <Label t={t - 8} x={960} y={820} text="CANDELABRU DIN OASE" s={46} c={GOLD} />
  </g>
);
export const C127: S = ({ t }) => (   // "Iar în 1347": a calendar page, rats scurrying across the bottom
  <g>
    <Fill c="#1A1416" />
    <CalPage t={t} year="1347" />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${((t * 14 + i * 380) % 2400) - 200} ${900 + (i % 2) * 40})`}><ellipse rx={50} ry={26} fill={SIL} /><circle cx={50} cy={-6} r={20} fill={SIL} /><path d="M -50 0 Q -110 -10 -140 20" stroke={SIL} strokeWidth={6} fill="none" /><circle cx={58} cy={-10} r={4} fill={RED} /></g>)}
  </g>
);
export const C128: S = ({ t }) => (   // "vine ciuma neagră": a plague doctor in a beaked mask walks a foggy street
  <g>
    <Back id="c128" t={t} top="#141618" mid="#3A4038" hz={860} lx={960} ly={160} lc="#A8C0A0" far={<Skyline base={760} c="#262A26" kind="medieval" seed="c128" />} />
    <Fog t={t} y={760} c="#8AA088" o={0.4} />
    <Sil x={lerp(600, 1100, clamp(t / 90))} feet={920} s={1.2} kind="plague" pose="walk" face="neutral" t={t} rim="#A8C0A0" />
    <Fog t={t + 40} y={900} c="#8AA088" o={0.35} />
    <Label t={t - 4} x={960} y={140} text="CIUMA NEAGRĂ" s={52} c={RED} />
  </g>
);
export const C129: S = ({ t }) => (   // "moare cam o treime din Europa": a map of Europe, a third of it shaded dark
  <g>
    <PinMap t={-99} name="" px={0} py={0} land="M 300 860 L 260 620 L 380 480 L 360 300 L 520 160 L 760 120 L 980 180 L 1240 120 L 1500 200 L 1660 380 L 1620 600 L 1460 760 L 1200 860 L 960 820 L 700 900 L 480 940 Z" />
    <defs><clipPath id="c129c"><path d="M 300 860 L 260 620 L 380 480 L 360 300 L 520 160 L 760 120 L 980 180 L 1240 120 L 1500 200 L 1660 380 L 1620 600 L 1460 760 L 1200 860 L 960 820 L 700 900 L 480 940 Z" /></clipPath></defs>
    <rect x={200} y={0} width={480 * easeOut(clamp(t / 30))} height={1080} fill="#0B0B12" opacity={0.8} clipPath="url(#c129c)" />
    <Count t={t - 4} to={33} dur={30} x={1180} y={540} s={200} c={RED} pre="~" post="%" sub="DIN EUROPA" />
  </g>
);
export const C130: S = ({ t }) => (   // "Cimitirele nu mai fac față": a churchyard gate with a FULL sign, a cart waiting outside
  <g>
    <Back id="c130" t={t} top="#16181C" mid="#4A4A44" hz={860} lc="#C8C8A8" lx={1600} ly={200} far={<Church x={600} base={860} s={0.7} t={t} c="#3A3A40" />} />
    <rect x={160} y={640} width={1600} height={220} fill="#4A4448" stroke={INK} strokeWidth={8} />
    <rect x={860} y={560} width={200} height={300} fill="#1A1820" stroke={INK} strokeWidth={6} />{Array.from({ length: 5 }, (_, i) => <line key={i} x1={880 + i * 40} y1={570} x2={880 + i * 40} y2={850} stroke="#5A5460" strokeWidth={8} />)}
    <g transform="translate(960 520) rotate(-4)"><rect x={-180} y={-60} width={360} height={110} fill="#E8DDC4" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={64} fill={RED}>PLIN</text></g>
    <Cart x={1460} y={960} s={0.8} t={t} seed="c130" />
  </g>
);
export const C131: S = ({ t }) => (   // "Se sapă gropi comune, uriașe": a huge pit at the city edge at dusk, tiny diggers around it
  <g>
    <Back id="c131" t={t} top="#1A1820" mid="#7A4A3A" hz={560} lx={1600} ly={440} sun lc="#FF9A5A" far={<Skyline base={540} c="#2E2830" kind="medieval" seed="c131" s={0.6} />} />
    <ellipse cx={960} cy={800} rx={700} ry={180} fill="#100C0C" stroke="#4A3A30" strokeWidth={20} />
    {Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2; return <Sil key={i} x={960 + Math.cos(a) * 760} feet={800 + Math.sin(a) * 200} s={0.4} kind="digger" pose="dig" t={t + i * 7} ph={i} rim="#FF9A5A" tool flip={Math.cos(a) > 0} />; })}
    <Label t={t - 4} x={960} y={140} text="GROPI COMUNE" s={52} />
  </g>
);
export const C132: S = ({ t }) => <NV t={t} pose="angry" id="nv132" line="MAREA PROBLEMĂ" c={RED} tint="#6A2A2A" x={1140} />;
export const C133: S = ({ t }) => (   // "oamenii mor în fiecare zi, dar pământul nu crește": a counter of the dead climbing beside a fixed square of land
  <g>
    <Fill c="#1A1822" />
    <rect x={260} y={300} width={500} height={500} fill="#4A5A3E" stroke={BONE} strokeWidth={8} />
    {Array.from({ length: 100 }, (_, i) => i < t * 2 ? <rect key={i} x={280 + (i % 10) * 48} y={320 + Math.floor(i / 10) * 48} width={34} height={34} fill="#8A8478" stroke={INK} strokeWidth={3} /> : null)}
    <Label t={0} x={510} y={880} text="PĂMÂNTUL: LA FEL" s={40} />
    <path d={`M 1000 800 ${Array.from({ length: 12 }, (_, i) => `L ${1000 + i * 66} ${800 - Math.pow(i / 11, 1.6) * 520 * clamp(t / 40)}`).join(' ')}`} stroke={RED} strokeWidth={12} fill="none" strokeLinejoin="round" />
    <Label t={4} x={1360} y={880} text="MORȚII: TOT MAI MULȚI" s={40} c={RED} />
  </g>
);
// ---------------------------------------------------------------- Paris
export const C134: S = ({ t }) => (   // "Să ne întoarcem la Paris": medieval Paris by night, the Seine, the cathedral towers
  <g>
    <Back id="c134" t={t} top="#0E1228" mid="#3A2E4A" hz={700} moon stars lx={400} ly={200} far={<g><Skyline base={700} c="#262238" kind="paris" seed="c134" /><g transform="translate(1300 700)"><rect x={-260} y={-300} width={520} height={300} fill="#2E2A40" />{[-1, 1].map((d) => <rect key={d} x={d * 200 - 70} y={-480} width={140} height={480} fill="#2E2A40" />)}<circle cy={-200} r={60} fill={P.lamp} opacity={0.5} /></g></g>} />
    <rect x={-200} y={700} width={2400} height={180} fill="#1E2440" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170} y={720 + (i % 3) * 40} width={80 + (i % 2) * 40} height={4} fill="#FFE2A0" opacity={0.4} />)}
    <Label t={t - 4} x={960} y={140} text="PARIS" s={56} />
  </g>
);
export const C135: S = ({ t }) => (   // "Cimitirul Inocenților": the cemetery boxed in by houses and arcaded charnel galleries, a market by it
  <g>
    <Fill c="#26222C" />
    {[-1, 1].map((d) => <g key={d}>{Array.from({ length: 4 }, (_, i) => <rect key={i} x={d < 0 ? -200 + i * 100 : 1720 - i * 100} y={100 + i * 50} width={300} height={700} fill={['#4A4254', '#3E3848', '#544C5E', '#463E50'][i]} stroke={INK} strokeWidth={6} />)}</g>)}
    <rect x={260} y={420} width={1400} height={460} fill="#3A3024" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${300 + i * 136} 520 L ${300 + i * 136} 440 A 60 60 0 0 1 ${420 + i * 136} 440 L ${420 + i * 136} 520`} stroke="#6A6070" strokeWidth={16} fill="#14101A" />)}
    {Array.from({ length: 30 }, (_, i) => <Cross key={i} x={320 + (i % 10) * 132} base={640 + Math.floor(i / 10) * 100} h={80} tilt={(random(`c135${i}`) - 0.5) * 30} c="#5A4A38" />)}
    <Label t={t - 4} x={960} y={160} text="CIMITIRUL INOCENȚILOR" s={50} c={GOLD} />
  </g>
);
export const C136: S = ({ t }) => <g><Fill c="#1C1822" /><Count t={t} to={800} dur={30} y={500} s={240} c={BONE} pre="~" sub="DE ANI DE ÎNMORMÂNTĂRI" /></g>;   // "de vreo opt sute de ani"
export const C137: S = ({ t }) => (   // "Pământul se ridicase cu câțiva metri peste stradă": cross-section: the cemetery ground above the street, a measuring rod
  <g>
    <Back id="c137" t={t} top="#202438" mid="#5A4E60" hz={300} lx={1600} ly={140} lc="#E8E0F0" />
    <rect x={-200} y={760} width={2400} height={400} fill="#3A3240" />
    <rect x={-200} y={740} width={760} height={30} fill="#6A6070" /><Sil x={300} feet={740} s={0.8} kind="paris" pose="shock" face="shock" t={t} rim="#E8E0F0" />
    <path d={`M 560 ${lerp(740, 420, easeOut(clamp(t / 30)))} L 2200 ${lerp(740, 420, easeOut(clamp(t / 30)))} L 2200 1200 L 560 1200 Z`} fill="#4A3A2C" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 560 ${lerp(740, 420, easeOut(clamp(t / 30))) + 40 + i * 60} L 2200 ${lerp(740, 420, easeOut(clamp(t / 30))) + 40 + i * 60}`} stroke="#5A4434" strokeWidth={6} />)}
    {Array.from({ length: 6 }, (_, i) => <Cross key={i} x={720 + i * 210} base={lerp(740, 420, easeOut(clamp(t / 30)))} h={120} c="#5A4A38" />)}
    <g transform="translate(540 0)"><rect x={-14} y={lerp(740, 420, easeOut(clamp(t / 30)))} width={28} height={740 - lerp(740, 420, easeOut(clamp(t / 30)))} fill={GOLD} /><Label t={t - 30} x={-180} y={560} text="+2 METRI" s={44} c={GOLD} /></g>
  </g>
);
export const C138: S = ({ t }) => (   // "Iar vecinii se plângeau": neighbours lean out of windows pinching their noses, green stink rising
  <g>
    <Fill c="#2A2632" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={160 + (i % 3) * 560} y={100 + Math.floor(i / 3) * 400} width={360} height={300} fill="#14101A" stroke="#4A4254" strokeWidth={20} /><circle cx={340 + (i % 3) * 560} cy={250 + Math.floor(i / 3) * 400} r={200} fill={P.lamp} opacity={0.15} filter="url(#gsB24)" style={scr} /><Sil x={340 + (i % 3) * 560} feet={560 + Math.floor(i / 3) * 400} s={0.6} kind="paris" pose="nose" face="disgust" t={t + i * 7} ph={i} rim={P.lamp} shadow={false} flip={i % 2 === 1} /></g>)}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${100 + i * 250} 1100 q 40 -100 0 -200 q -40 -100 0 -200 q 40 -100 0 -200`} stroke={GREEN} strokeWidth={10} fill="none" opacity={0.35 + 0.2 * Math.sin(t * 0.3 + i)} transform={`translate(0 ${-((t * 3 + i * 40) % 200)})`} />)}
  </g>
);
export const C139: S = ({ t }) => (   // "mirosul strica vinul și laptele": a jug of milk curdles and a wine glass turns murky, stink curling
  <g>
    <Fill c="#1E1A20" />
    <rect x={-200} y={760} width={2400} height={400} fill="#4A3426" />
    <g transform="translate(700 760)"><path d="M -140 0 L -160 -360 L 160 -360 L 140 0 Z" fill="#D8D0C4" stroke={INK} strokeWidth={8} /><path d="M 160 -300 Q 260 -260 160 -160" stroke="#D8D0C4" strokeWidth={30} fill="none" /><ellipse cx={0} cy={-360} rx={160} ry={30} fill={t > 16 ? '#B8C890' : '#F4F0E8'} stroke={INK} strokeWidth={6} /></g>
    <g transform="translate(1240 760)"><path d="M -100 -420 Q -110 -260 0 -230 Q 110 -260 100 -420 Z" fill={t > 16 ? '#4A4A30' : '#8A1A3A'} stroke={INK} strokeWidth={6} opacity={0.9} /><rect x={-8} y={-230} width={16} height={200} fill="#C8C8D8" /><ellipse cx={0} cy={-20} rx={90} ry={20} fill="#C8C8D8" stroke={INK} strokeWidth={5} /></g>
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${500 + i * 230} 340 q 40 -60 0 -120 q -40 -60 0 -120`} stroke={GREEN} strokeWidth={10} fill="none" opacity={clamp((t - 8) / 10) * 0.6} />)}
    <Label t={t - 4} x={960} y={140} text="VINUL ȘI LAPTELE" s={46} />
  </g>
);
export const C140: S = ({ t }) => <g><Fill c="#1E1820" /><CalPage t={t} year="1780" sub="PARIS" /></g>;   // "Și în 1780"
export const C141: S = ({ t }) => (   // "zidul cedează sub greutatea morților": from the street, the house front cracks and bones spill out of the cellar window
  <g>
    <Back id="c141" t={t} top="#0E1226" mid="#2E2A44" hz={860} moon lx={1500} ly={180} stars />
    <rect x={400} y={160} width={1120} height={700} fill="#5A5262" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={480 + (i % 3) * 360} y={240 + Math.floor(i / 3) * 260} width={160} height={200} fill={i === 4 ? P.lamp : '#14101A'} opacity={i === 4 ? 0.8 : 1} stroke={INK} strokeWidth={6} />)}
    <path d={`M 960 860 L ${960 - 30 * clamp(t / 10)} 700 L ${960 + 20 * clamp(t / 10)} 600 L 940 ${600 - 200 * clamp(t / 16)}`} stroke="#0A080C" strokeWidth={12} fill="none" />
    <rect x={760} y={800} width={400} height={60} fill="#0A080C" />
    {t > 8 ? <Bones x={960} y={960} w={600 + (t - 8) * 20} n={30} seed="c141" /> : null}
    <g transform={`translate(${Math.sin(t * 3) * (t < 20 ? 6 : 0)} 0)`} />
  </g>
);
export const C142: S = ({ t }) => (   // "Gata, cimitirul se închide": the gate slams, a chain and a padlock snap shut, ÎNCHIS
  <g>
    <Fill c="#1A1820" />
    <g transform="translate(960 480)">{Array.from({ length: 11 }, (_, i) => <g key={i}><rect x={-500 + i * 100 - 8} y={-360} width={16} height={720} fill="#2A2632" stroke="#5A5464" strokeWidth={3} /><path d={`M ${-500 + i * 100 - 20} -360 L ${-500 + i * 100} -410 L ${-500 + i * 100 + 20} -360 Z`} fill="#2A2632" /></g>)}<rect x={-520} y={-200} width={1040} height={20} fill="#2A2632" /><rect x={-520} y={200} width={1040} height={20} fill="#2A2632" />
      <path d={`M -360 ${-40 + 20 * Math.sin(Math.min(t, 12) * 0.5)} Q 0 60 360 -40`} stroke="#8A8494" strokeWidth={22} fill="none" strokeDasharray="34 12" />
      <g transform={`translate(0 ${lerp(-300, 40, easeOut(clamp(t / 10)))})`}><path d="M -50 -60 L -50 -120 Q 0 -180 50 -120 L 50 -60" stroke="#8A8494" strokeWidth={18} fill="none" /><rect x={-80} y={-70} width={160} height={140} rx={16} fill={GOLD} stroke={INK} strokeWidth={6} /><circle r={14} fill={INK} /></g></g>
    <Stamp t={t - 14} x={1400} y={260} text="ÎNCHIS" rot={-10} size={110} />
  </g>
);
export const C143: S = ({ t }) => (   // "Dar ce faci cu milioane de oase?": a tiny official scratches his head before a mountain of bones
  <g>
    <Back id="c143" t={t} top="#1A1A2E" mid="#4A3E50" hz={880} lx={960} ly={300} lc="#E8E0F0" />
    <Bones x={960} y={900} w={2200} n={140} seed="c143" s={1.4} />
    <Sil x={300} feet={940} s={0.7} kind="paris" pose="nose" face="shock" t={t} rim="#E8E0F0" />
    <T x={1200} y={200} s={130} c={GOLD} k={popIn(t - 6, 6)}>?</T>
  </g>
);
export const C144: S = ({ t }) => (   // "Sub Paris erau vechile cariere de piatră": quarrymen cutting limestone blocks underground
  <g>
    <Tunnel t={t} wall="rock" lamp="#FFD08A" />
    <rect x={560} y={760} width={260} height={160} fill="#D8CCAA" stroke={INK} strokeWidth={6} /><rect x={1120} y={780} width={220} height={140} fill="#D8CCAA" stroke={INK} strokeWidth={6} />
    <Sil x={480} feet={920} s={0.95} kind="digger" pose="dig" t={t} rim="#FFD08A" tool />
    <Sil x={1440} feet={920} s={0.95} kind="digger" pose="carry" t={t + 9} rim="#FFD08A" flip />
    <Label t={t - 4} x={960} y={150} text="VECHILE CARIERE" s={50} />
  </g>
);
export const C145: S = ({ t }) => (   // "Kilometri de tuneluri goale": cross-section: Paris on top, a maze of tunnels under it
  <g>
    <Back id="c145" t={t} top="#141834" mid="#3A3050" hz={360} moon lx={1600} ly={120} far={<Skyline base={360} c="#2A2640" kind="paris" seed="c145" s={0.6} />} ground="#4A3E36" />
    {Array.from({ length: 14 }, (_, i) => { const y = 460 + (i % 5) * 120, x = 100 + random(`c145${i}`) * 1600, w = 200 + random(`c145w${i}`) * 400; return <g key={i} opacity={clamp((t - i * 2) / 6)}><rect x={x} y={y} width={w} height={50} rx={25} fill="#140E0C" />{i % 3 === 0 ? <rect x={x + w / 2 - 25} y={y - 120} width={50} height={140} fill="#140E0C" /> : null}</g>; })}
    <Label t={t - 6} x={960} y={1000 - 80} text="KILOMETRI DE TUNELURI" s={46} c={GOLD} />
  </g>
);
export const C146: S = ({ t }) => (   // "timp de mai mulți ani, noapte de noapte": a clock over the roofs spinning nights past, moons flicking by
  <g>
    <Back id="c146" t={t} top="#0C1024" mid="#2A2844" hz={820} stars lx={960} ly={300} lc="#C8C0F0" far={<Skyline base={820} c="#1E1A2E" kind="paris" seed="c146" />} />
    {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={300 + i * 330} cy={260 + Math.sin(i) * 40} r={44} fill="#F2EEDC" opacity={clamp((t - i * 5) / 5)} />)}
    <Count t={t} to={3} dur={30} x={960} y={620} s={150} c={GOLD} post=" ANI" sub="NOAPTE DE NOAPTE" />
  </g>
);
export const C147: S = ({ t }) => (   // "căruțe acoperite cu pânză neagră au cărat oasele": a night procession of carts under black cloth, torches
  <g>
    <Back id="c147" t={t} top="#0A0C1C" mid="#2A2438" hz={760} moon lx={300} ly={160} stars far={<Skyline base={760} c="#1A1828" kind="paris" seed="c147" />} />
    <rect x={-200} y={760} width={2400} height={400} fill="#26222C" />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${lerp(1900, 300, clamp((t + i * 30) / 160)) - i * 0} 0)`}><Cart x={0} y={940} s={0.8} t={t} seed={`c147${i}`} /><path d="M -150 870 Q 0 780 150 870 Z" fill="#0A0A0E" /></g>)}
    <Fog t={t} y={940} o={0.25} />
  </g>
);
export const C148: S = ({ t }) => (   // "În spatele lor, preoți care cântau": priests with candles walk behind, singing (music notes drift)
  <g>
    <Back id="c148" t={t} top="#0A0C1C" mid="#262236" hz={800} stars lx={1500} ly={200} lc="#C8C0F0" />
    {[0, 1, 2, 3].map((i) => <g key={i}><Sil x={lerp(1700, 700, clamp(t / 120)) + i * 220} feet={900} s={0.95} kind="monk" pose="carry" face="neutral" t={t + i * 8} ph={i} rim={P.lamp} flip /><Candle x={lerp(1700, 700, clamp(t / 120)) + i * 220 - 50} y={500} t={t} s={0.8} ph={i} /></g>)}
    {Array.from({ length: 8 }, (_, i) => { const k = ((t + i * 12) % 60) / 60; return <text key={i} x={lerp(1700, 700, clamp(t / 120)) + (i % 4) * 220 + Math.sin(t * 0.1 + i) * 40} y={420 - k * 300} fontSize={60} fill={BONE} opacity={1 - k}>♪</text>; })}
  </g>
);
export const C149: S = ({ t }) => (   // "Așa s-au născut Catacombele Parisului": the entrance lintel: STAI! AICI E IMPERIUL MORȚII
  <g>
    <Tunnel t={t} wall="skulls" />
    <g transform="translate(960 200)"><rect x={-560} y={-90} width={1120} height={180} fill="#2A2430" stroke="#5A5262" strokeWidth={8} /><text y={-10} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill={BONE}>STAI! AICI ÎNCEPE</text><text y={60} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill={BONE}>IMPERIUL MORȚII</text></g>
  </g>
);
export const C150: S = ({ t }) => (   // "șase milioane de oameni": the count over a sea of skulls receding into the dark
  <g>
    <Fill c="#0C0A10" />
    {Array.from({ length: 120 }, (_, i) => { const r = Math.floor(i / 15), c = i % 15, k = 0.4 + r * 0.12; return <Skull key={i} x={(c - 7) * 140 * k * 1.4 + 960} y={480 + r * 70} s={k} />; })}
    <rect x={-200} y={-200} width={2400} height={700} fill="#0C0A10" opacity={0.7} />
    <Count t={t} to={6000000} dur={40} y={340} s={170} c={GOLD} pre="~" sub="DE OAMENI" />
  </g>
);
export const C151: S = ({ t }) => (   // "aranjate în ziduri de cranii și tibii": a wall of bones with a row of skulls forming a heart
  <g>
    <Fill c="#14101A" />
    <circle cx={960} cy={460} r={600} fill={P.lamp} opacity={0.15} filter="url(#gsB48)" style={scr} />
    {Array.from({ length: 13 }, (_, r) => Array.from({ length: 13 }, (_, c) => <Bone key={`${r}${c}`} x={100 + c * 150} y={80 + r * 66} s={1.2} rot={0} />))}
    {Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, x = 16 * Math.pow(Math.sin(a), 3), y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); return i < t ? <Skull key={i} x={960 + x * 22} y={440 + y * 22} s={0.85} /> : null; })}
  </g>
);
export const C152: S = ({ f, t }) => (   // "Și azi plătești bilet": a ticket torn at the turnstile
  <g>
    <Fill c="#1A1820" />
    <g transform={`translate(960 470) rotate(-4) scale(${popIn(t, 7)})`}>
      <rect x={-520} y={-220} width={1040} height={440} rx={20} fill="#E8DDC4" stroke={INK} strokeWidth={8} />
      <path d="M 260 -220 L 260 220" stroke={INK} strokeWidth={4} strokeDasharray="16 12" />
      <text x={-130} y={-80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill={INK}>CATACOMBE</text>
      <text x={-130} y={10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill={RED}>BILET DE INTRARE</text>
      <Skull x={-130} y={120} s={1} /><text x={390} y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={INK} transform="rotate(-90 390 30)">ADMIT</text>
    </g>
  </g>
);
export const C153: S = ({ t }) => (   // "atracție turistică": tourists in the bone tunnel, phone flashes popping
  <g>
    <Tunnel t={t} wall="skulls" lamp="#FFE8C0" />
    {[600, 840, 1100, 1320].map((x, i) => <g key={x}><Sil x={x} feet={960} s={0.9} kind="modern" pose={i % 2 ? 'point' : 'stand'} face="happy" t={t + i * 7} ph={i} rim="#8AB4FF" /><rect x={x + 70} y={600} width={40} height={70} rx={8} fill="#1A1A22" stroke="#8AB4FF" strokeWidth={3} />{(t + i * 13) % 40 < 3 ? <circle cx={x + 90} cy={620} r={220} fill="#FFF" opacity={0.5} filter="url(#gsB24)" style={scr} /> : null}</g>)}
    <Label t={t - 4} x={960} y={140} text="ATRACȚIE TURISTICĂ" s={50} c={GOLD} />
  </g>
);
export const C154: S = ({ t }) => <NV t={t} pose="laugh_belly" id="nv154" line="ĂSTA DA MARKETING" c={GOLD} tint="#2A3A6A" x={820} />;
