import React from 'react';
import { random } from 'remotion';
import { ShotProps, FONT } from '../../engine';
import { Skull, Bone, Bones, Skel, Cross, Tomb, Torch, Cypress, Tree, Church, Coffin, Zzz } from '../cimitire/shots';
import { Smoke, Stamp } from '../picasso-soba/shots';
import { Sil, SIL } from '../sober-kit';
import { NV } from '../caritas-long/kit';
import { Mascot } from '../mascot';
import { LW, T, Head, scr, P, GOLD, RED, BONE, OCHRE, PURP, GREEN, BLUE, since, Fill, Back, Hills, Skyline, Fog, Label, Count, CalPage, Candle, Bubble, XOut, popIn, clamp, lerp, easeOut, INK } from './kit';

// "Cine a inventat cimitirele?" 16:9, shots C155-C234: Père Lachaise and the garden cemeteries, body snatchers and
// safety coffins, Romania (Bellu, Săpânța's Merry Cemetery), today's cemeteries and the recap and sign-off.
type S = React.FC<ShotProps>;
const SAP = '#2F6FD8';   // Săpânța blue

/** A garden cemetery on a hill: winding paths, trees, chapel tombs, an angel (Père Lachaise and its heirs). */
const GV = ['', 'translate(1920 0) scale(-1 1)', 'translate(-520 -430) scale(1.55)', 'translate(1920 0) scale(-1.35 1.35) translate(-180 -300)', 'translate(-900 -330) scale(1.45)'];
const Garden: React.FC<{ t: number; id: string; day?: boolean; people?: number; full?: number; v?: number }> = ({ t, id, day = true, people = 0, full = 1, v = 0 }) => (
  <g transform={GV[v]}>
    <Back id={id} t={t} top={day ? '#3A4A6A' : P.navy} mid={day ? '#E0B080' : P.plum} hz={560} lx={1500} ly={300} sun={day} moon={!day} rays={day}
      far={<Skyline base={560} c="#5A5064" kind="paris" seed={`${id}s`} s={0.5} />} ground="#3A4A34" />
    <Hills base={620} c="#3E5038" seed={`${id}h`} amp={60} />
    <path d="M 200 1100 Q 700 800 960 700 Q 1300 600 1800 640" stroke="#B8A890" strokeWidth={40} fill="none" />
    <path d="M 1500 1100 Q 1200 900 1300 760" stroke="#B8A890" strokeWidth={30} fill="none" />
    {Array.from({ length: Math.round(16 * full) }, (_, i) => { const x = 150 + random(`${id}g${i}`) * 1620, b = 700 + random(`${id}b${i}`) * 260, k = 0.5 + (b - 700) / 520; return random(`${id}k${i}`) < 0.35 ? <g key={i} transform={`translate(${x} ${b}) scale(${k})`}><rect x={-60} y={-200} width={120} height={200} fill="#B8B0A8" stroke={INK} strokeWidth={6} /><path d="M -74 -200 L 0 -260 L 74 -200 Z" fill="#8A8494" stroke={INK} strokeWidth={6} /><rect x={-24} y={-120} width={48} height={120} fill="#2A2632" /></g> : <Tomb key={i} x={x} base={b} w={90 * k} h={130 * k} c="#9A94A4" />; })}
    {[[260, 720, 1.1], [1700, 700, 1.2], [880, 640, 0.8]].map(([x, b, s], i) => <Tree key={i} x={x} base={b} s={s} c="#2E4A30" />)}
    {Array.from({ length: people }, (_, i) => <Sil key={i} x={400 + i * 300} feet={900 + (i % 2) * 40} s={0.55} kind="victorian" pose="walk" t={t + i * 9} ph={i} rim="#FFE2B0" flip={i % 2 === 0} />)}
  </g>
);
/** A Săpânța cross: bright blue, a little roof, a painted scene and a rhyme panel. */
const SapCross: React.FC<{ x: number; base: number; s?: number; scene?: React.ReactNode; lines?: string[] }> = ({ x, base, s = 1, scene, lines }) => (
  <g transform={`translate(${x} ${base}) scale(${s})`}>
    <rect x={-30} y={-620} width={60} height={620} fill={SAP} stroke={INK} strokeWidth={6} />
    <path d="M -230 -640 L 0 -720 L 230 -640 Z" fill="#1E3A7A" stroke={INK} strokeWidth={6} />
    <rect x={-200} y={-640} width={400} height={520} fill={SAP} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-180 + i * 40} cy={-626} r={8} fill={['#E8C84A', '#C8402E', '#6AA06A'][i % 3]} />)}
    <rect x={-170} y={-600} width={340} height={210} fill="#F2E6C8" stroke={INK} strokeWidth={4} />
    <g transform="translate(0 -495)">{scene}</g>
    <rect x={-170} y={-370} width={340} height={220} fill="#E8DDC4" stroke={INK} strokeWidth={4} />
    {(lines ?? ['', '', '', '']).map((l, i) => l ? <text key={i} y={-325 + i * 46} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill="#1E2A5A">{l}</text> : <rect key={i} x={-140} y={-340 + i * 46} width={280 - (i % 2) * 60} height={12} fill="#1E2A5A" opacity={0.6} />)}
  </g>
);
/** A tiny painted folk figure for the cross scenes. */
const Folk: React.FC<{ x: number; y: number; c?: string; s?: number; jug?: boolean; pin?: boolean }> = ({ x, y, c = '#C8402E', s = 1, jug, pin }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-10} width={32} height={50} fill={c} /><rect x={-14} y={40} width={10} height={30} fill="#1A1A1A" /><rect x={4} y={40} width={10} height={30} fill="#1A1A1A" />
    <circle cy={-28} r={18} fill="#E8B898" /><path d="M -22 -40 Q 0 -60 22 -40 Z" fill="#1A1A1A" />
    {jug ? <g transform="translate(28 0)"><path d="M -10 -14 L 10 -14 L 14 20 L -14 20 Z" fill="#8A5A2A" /><circle cx={14} cy={0} r={8} fill="none" stroke="#8A5A2A" strokeWidth={4} /></g> : null}
    {pin ? <rect x={20} y={-40} width={10} height={70} rx={4} fill="#C8A070" transform="rotate(30 24 0)" /> : null}
  </g>
);
/** A phone with a social feed (the dead influencers joke). */
const Feed: React.FC<{ t: number }> = ({ t }) => (
  <g transform="translate(960 480)">
    <rect x={-260} y={-440} width={520} height={900} rx={50} fill="#14141C" stroke="#4A4458" strokeWidth={10} />
    <rect x={-230} y={-390} width={460} height={790} rx={20} fill="#F2EEE8" />
    {[0, 1].map((i) => <g key={i} transform={`translate(0 ${-230 + i * 380 - Math.min(t, 40) * 4})`}><circle cx={-170} cy={-110} r={34} fill="#D8D0C4" stroke={INK} strokeWidth={3} /><Skull x={-170} y={-110} s={0.6} /><text x={-120} y={-100} fontFamily={FONT.title} fontWeight={800} fontSize={30} fill={INK}>{i ? '@lafontaine' : '@moliere'}</text>
      <rect x={-210} y={-60} width={420} height={200} fill="#9AA0B8" /><Tomb x={0} base={120} w={120} h={160} c="#E8E4F0" /><text x={-200} y={180} fontFamily={FONT.title} fontWeight={800} fontSize={28} fill={RED}>♥ {Math.min(9999, Math.floor((t + i * 20) * 140))}</text><text x={-40} y={180} fontFamily={FONT.title} fontWeight={800} fontSize={26} fill={INK}>VINO ȘI TU!</text></g>)}
  </g>
);

// ---------------------------------------------------------------- Père Lachaise
export const C155: S = ({ t }) => (   // "Și atunci francezii inventează ceva nou": an architect unrolls a plan: CIMITIR NOU, trees and paths
  <g>
    <Fill c="#1E1A24" />
    <circle cx={960} cy={420} r={600} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={-200} y={760} width={2400} height={400} fill="#4A3020" />
    <g transform={`translate(1000 620) scale(${lerp(0.2, 1, easeOut(clamp(t / 14)))} 1)`}><rect x={-560} y={-380} width={1120} height={540} fill="#D8E0E8" stroke={INK} strokeWidth={6} />
      <path d="M -480 100 Q -200 -100 0 -60 Q 260 -20 480 -300" stroke="#8A8070" strokeWidth={20} fill="none" />{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-460 + random(`c155${i}`) * 920} cy={-320 + random(`c155y${i}`) * 420} r={30} fill="#6A9A6A" stroke={INK} strokeWidth={3} />)}
      <text y={-300} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={54} fill="#2A3A5A">CIMITIR NOU</text></g>
    <Sil x={320} feet={900} s={1} kind="paris" pose="point" face="happy" t={t} rim={P.lamp} />
  </g>
);
export const C156: S = ({ t }) => <g><Fill c="#1E1A22" /><CalPage t={t} year="1804" sub="PARIS" /></g>;   // "În 1804"
export const C157: S = ({ t }) => (   // "un cimitir mare, afară din oraș, pe un deal": the hill outside Paris, the city far away below
  <g>
    <Back id="c157" t={t} top="#34406A" mid="#E8B888" hz={760} lx={400} ly={380} sun rays far={<Skyline base={760} c="#6A6274" kind="paris" seed="c157" s={0.35} />} />
    <path d="M 700 1100 Q 1100 360 1600 420 Q 2000 460 2200 600 L 2200 1100 Z" fill="#4A5A3E" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => <Tree key={i} x={1000 + i * 110} base={600 + Math.abs(i - 5) * 50} s={0.5} c="#2E4A30" />)}
    {Array.from({ length: 8 }, (_, i) => <Tomb key={i} x={1060 + i * 120} base={700 + Math.abs(i - 4) * 40} w={50} h={70} c="#B8B0A8" />)}
    <Label t={t - 4} x={600} y={160} text="AFARĂ DIN ORAȘ" s={46} />
  </g>
);
export const C158: S = ({ t }) => (   // "Père Lachaise": the wrought-iron gate with its name, morning light through it
  <g>
    <Back id="c158" t={t} top="#3A4A6A" mid="#E8C090" hz={860} lx={960} ly={460} sun rays ground="#5A5048" />
    {[-1, 1].map((d) => <rect key={d} x={960 + d * 560 - 90} y={160} width={180} height={700} fill="#8A8478" stroke={INK} strokeWidth={8} />)}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={540 + i * 105} y={300} width={14} height={560} fill="#1A1820" />)}
    <path d="M 500 300 Q 960 160 1420 300" stroke="#1A1820" strokeWidth={20} fill="none" />
    <g transform={`translate(960 210) scale(${popIn(t - 4, 8)})`}><rect x={-330} y={-60} width={660} height={100} fill="#1A1820" stroke={GOLD} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={64} fill={GOLD}>PÈRE LACHAISE</text></g>
  </g>
);
export const C159: S = ({ t }) => <Garden t={t} id="c159" />;   // "Cu alei, copaci"
export const C160: S = ({ t }) => (   // "statui": low angle on a weeping angel statue against the sky
  <g>
    <Back id="c160" t={t} top="#2A3A60" mid="#E0B890" hz={1000} lx={1500} ly={300} sun rays />
    <g transform="translate(900 1000)">
      <rect x={-200} y={-200} width={400} height={200} fill="#8A8494" stroke={INK} strokeWidth={8} />
      <path d="M -90 -200 L -70 -620 L 70 -620 L 90 -200 Z" fill="#C8C0C8" stroke={INK} strokeWidth={8} />
      {[-1, 1].map((d) => <path key={d} d={`M ${d * 60} -560 Q ${d * 320} -760 ${d * 260} -380 Q ${d * 180} -460 ${d * 70} -460 Z`} fill="#B8B0BC" stroke={INK} strokeWidth={8} />)}
      <circle cy={-680} r={60} fill="#C8C0C8" stroke={INK} strokeWidth={8} /><path d="M -60 -640 Q 0 -560 60 -640 L 40 -580 L -40 -580 Z" fill="#C8C0C8" stroke={INK} strokeWidth={6} />
      <path d="M -20 -680 q 6 6 12 0 M 8 -680 q 6 6 12 0" stroke={INK} strokeWidth={5} fill="none" />
    </g>
  </g>
);
export const C161: S = ({ t }) => (   // "morminte ca niște căsuțe": a lane of little chapel tombs like a street of houses
  <g>
    <Back id="c161" t={t} top="#3A4868" mid="#D8B088" hz={600} lx={960} ly={420} sun />
    <path d="M 800 1100 L 940 600 L 980 600 L 1120 1100 Z" fill="#B8A890" />
    {[-1, 1].map((d) => Array.from({ length: 6 }, (_, i) => { const k = Math.pow(0.75, i), x = 960 + d * (420 * k + 60), b = 600 + 500 * k; return <g key={`${d}${i}`} transform={`translate(${x} ${b}) scale(${k})`}><rect x={-150} y={-420} width={300} height={420} fill={i % 2 ? '#B8B0A8' : '#A8A098'} stroke={INK} strokeWidth={8} /><path d="M -170 -420 L 0 -540 L 170 -420 Z" fill="#7A7484" stroke={INK} strokeWidth={8} /><path d="M -60 0 L -60 -200 Q 0 -260 60 -200 L 60 0 Z" fill="#2A2632" stroke={INK} strokeWidth={6} /><path d="M -20 -470 L 20 -470 M 0 -490 L 0 -440" stroke="#5A5462" strokeWidth={8} /></g>; }))}
  </g>
);
export const C162: S = ({ t }) => (   // "Practic, un parc cu morți": a park bench among the graves, a reader, a dog, pigeons
  <g>
    <Garden t={t} id="c162" full={0.6} v={2} />
    <g transform="translate(960 900)"><rect x={-220} y={-80} width={440} height={20} fill="#6A4A2A" stroke={INK} strokeWidth={4} /><rect x={-220} y={-140} width={440} height={16} fill="#6A4A2A" stroke={INK} strokeWidth={4} />{[-200, 200].map((k) => <rect key={k} x={k - 8} y={-140} width={16} height={140} fill="#2A2632" />)}</g>
    <Sil x={900} feet={900} s={0.7} kind="victorian" pose="carry" face="happy" t={t} rim="#FFE2B0" />
    <Head t={t - 4} text="PARC CU MORȚI" c={GOLD} y={200} s={110} />
  </g>
);
export const C163: S = ({ t }) => (   // "Doar că nimeni nu voia să fie îngropat acolo": the new cemetery empty, a crow, a tumbleweed rolling past
  <g>
    <Back id="c163" t={t} top="#3A3E52" mid="#A8A0A8" hz={700} lx={1500} ly={260} lc="#E8E4F0" far={<Hills base={680} c="#4A4E50" seed="c163" />} ground="#5A5A48" />
    {[500, 1400].map((x, i) => <Tomb key={x} x={x} base={800 + i * 20} w={120} h={170} c="#B8B0A8" />)}
    <g transform="translate(500 620)"><ellipse rx={36} ry={22} fill={SIL} /><circle cx={30} cy={-20} r={16} fill={SIL} /><path d="M 44 -20 L 64 -14 L 44 -10 Z" fill={SIL} /><circle cx={34} cy={-24} r={4} fill="#FFF" /></g>
    <g transform={`translate(${((t * 10) % 2400) - 200} ${880 - Math.abs(Math.sin(t * 0.25)) * 60}) rotate(${t * 8})`}>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M 0 0 Q ${Math.cos(i) * 60} ${Math.sin(i) * 60} ${Math.cos(i + 1) * 60} ${Math.sin(i + 1) * 60}`} stroke="#8A7A5A" strokeWidth={5} fill="none" />)}</g>
    <Label t={t - 4} x={960} y={160} text="0 CLIENȚI" s={50} c={RED} />
  </g>
);
export const C164: S = ({ t }) => (   // "Era prea departe": a tiny Parisian trudging a long road, the city a smudge behind
  <g>
    <Back id="c164" t={t} top="#3A4060" mid="#D8A880" hz={560} lx={1500} ly={340} sun far={<Skyline base={560} c="#7A6E80" kind="paris" seed="c164" s={0.25} />} />
    <path d="M 860 1100 L 950 560 L 970 560 L 1060 1100 Z" fill="#9A8A70" />
    <Sil x={960} feet={lerp(900, 820, clamp(t / 90))} s={lerp(0.6, 0.45, clamp(t / 90))} kind="paris" pose="walk" face="sad" t={t} rim="#FFE2B0" flip />
    <Label t={t - 4} x={960} y={150} text="DEPARTE…" s={46} />
  </g>
);
export const C165: S = ({ t }) => (   // "lumea zicea că e cimitir pentru săraci": two Parisians gossip in a salon, behind fans
  <g>
    <Fill c="#2A1E2A" />
    <rect x={160} y={100} width={1600} height={760} fill="#5A3A4A" stroke={INK} strokeWidth={10} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={240 + i * 260} y={140} width={8} height={700} fill="#C8A060" opacity={0.4} />)}
    <g transform="translate(960 240)"><line x1={0} y1={-140} x2={0} y2={0} stroke={GOLD} strokeWidth={4} />{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={Math.cos(i) * 80} cy={Math.sin(i) * 20} r={14} fill="#FFE2A0" />)}<circle r={200} fill={P.lamp} opacity={0.25} filter="url(#gsB24)" style={scr} /></g>
    <Sil x={720} feet={900} s={1} kind="mourner" pose="nose" face="disgust" t={t} rim={P.lamp} />
    <Sil x={1200} feet={900} s={1} kind="paris" pose="point" face="disgust" t={t + 8} rim={P.lamp} flip />
    <Bubble t={t - 6} x={1020} y={360} text="E PENTRU SĂRACI!" tail={1} />
  </g>
);
export const C166: S = ({ t }) => (   // "Așa că administrația face o mișcare genială": officials scheme over a candle, a lightbulb-like spark
  <g>
    <Fill c="#16121C" />
    <rect x={460} y={700} width={1000} height={60} fill="#5A3A26" stroke={INK} strokeWidth={6} />
    <circle cx={960} cy={600} r={420} fill={P.lamp} opacity={0.25} filter="url(#gsB48)" style={scr} />
    <Candle x={960} y={700} t={t} s={1.3} />
    {[620, 800, 1120, 1300].map((x, i) => <Sil key={x} x={x} feet={960} s={0.95} kind="paris" pose={i === 1 ? 'point' : 'arms'} face={i === 1 ? 'happy' : 'neutral'} t={t + i * 7} ph={i} rim={P.lamp} flip={i > 1} />)}
    {t > 14 ? <g transform={`translate(800 200) scale(${popIn(t - 14, 6)})`}><circle r={90} fill={GOLD} opacity={0.4} filter="url(#gsB12)" style={scr} />{Array.from({ length: 8 }, (_, i) => <line key={i} x1={Math.cos(i * 0.785) * 60} y1={Math.sin(i * 0.785) * 60} x2={Math.cos(i * 0.785) * 110} y2={Math.sin(i * 0.785) * 110} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />)}<text y={22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill={GOLD}>!</text></g> : null}
  </g>
);
export const C167: S = ({ t }) => <g><Fill c="#201A24" /><CalPage t={t} year="1817" sub="PARIS" /></g>;   // "în 1817"
export const C168: S = ({ t }) => (   // "rămășițele a doi scriitori celebri": two coffins with quills on the lids carried in under a spotlight
  <g>
    <Garden t={t} id="c168" day={false} full={0.5} v={1} />
    <path d="M 760 -100 L 400 1000 L 1520 1000 L 1160 -100 Z" fill="#FFF2D0" opacity={0.12} style={scr} />
    {[0, 1].map((i) => <g key={i} transform={`translate(${lerp(1700, 700 + i * 520, clamp(t / 60))} 0)`}><Coffin x={0} y={600} s={0.8} quill /><Sil x={-90} feet={900} s={0.6} kind="paris" pose="carry" t={t} ph={i} rim="#FFF2D0" /><Sil x={90} feet={900} s={0.6} kind="paris" pose="carry" t={t + 6} ph={i} rim="#FFF2D0" /></g>)}
  </g>
);
export const C169: S = ({ f, t }) => (   // "Molière și La Fontaine": two gilt frames with quill silhouettes, the names popping on their words
  <g>
    <Fill c="#2A1E26" />
    {[[640, 'Molière', 'MOLIÈRE'], [1280, 'Fontaine', 'LA FONTAINE']].map(([x, w, name]) => { const s0 = since(f, w as string); return <g key={x as number} transform={`translate(${x} 430) scale(${popIn(s0 + 2, 7)})`}><rect x={-230} y={-290} width={460} height={540} fill="#C8963A" stroke={INK} strokeWidth={8} /><rect x={-190} y={-250} width={380} height={460} fill="#3A2E3A" /><circle cy={-60} r={80} fill={SIL} /><path d="M -130 210 Q -120 30 0 20 Q 120 30 130 210 Z" fill={SIL} /><path d="M -80 -110 Q -120 -40 -100 40 M 80 -110 Q 120 -40 100 40" stroke={SIL} strokeWidth={40} fill="none" />{[-25, 25].map((k) => <ellipse key={k} cx={k} cy={-66} rx={10} ry={12} fill="#FFF" />)}<path d="M -14 -20 Q 0 -10 14 -20" stroke="#FFF" strokeWidth={5} fill="none" /><Label t={s0} x={0} y={330} text={name as string} s={44} c={GOLD} /></g>; })}
  </g>
);
export const C170: S = ({ t }) => (   // "toată lumea voia un loc lângă vedete": a crowd floods through the gate
  <g>
    <Garden t={t} id="c170" full={0.4} v={4} />
    {Array.from({ length: 16 }, (_, i) => <Sil key={i} x={lerp(-200, 1700, clamp((t - i * 2) / 70)) - (i % 4) * 90} feet={880 + (i % 3) * 50} s={0.55 + (i % 3) * 0.08} kind={(['paris', 'mourner', 'victorian'] as const)[i % 3]} pose="walk" face="happy" t={t + i * 5} ph={i} rim="#FFE2B0" />)}
    <Head t={t - 6} text="LÂNGĂ VEDETE!" c={GOLD} y={200} s={100} />
  </g>
);
export const C171: S = ({ t }) => (   // "peste un milion de oameni": aerial over a vast packed garden cemetery, the count
  <g>
    <Fill c="#3A4A34" />
    {Array.from({ length: 220 }, (_, i) => <rect key={i} x={(i % 22) * 90 + random(`c171${i}`) * 20} y={(Math.floor(i / 22)) * 110 + random(`c171y${i}`) * 20} width={50} height={70} fill="#A8A098" stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={random(`c171t${i}`) * 1920} cy={random(`c171u${i}`) * 1080} r={70} fill="#2E4A30" stroke={INK} strokeWidth={4} />)}
    <rect x={-200} y={-200} width={2400} height={1500} fill="#0B0B12" opacity={0.35} />
    <Count t={t} to={1000000} dur={36} y={540} s={190} c={GOLD} pre="+" sub="DE OAMENI ÎNGROPAȚI" />
  </g>
);
export const C172: S = ({ t }) => <g><Fill c="#1E1A28" /><circle cx={960} cy={480} r={500} fill={PURP} opacity={0.2} filter="url(#gsB48)" style={scr} /><Feed t={t} /></g>;   // "Prima campanie cu influenceri"
export const C173: S = ({ t }) => <NV t={t} pose="laugh" id="nv173" line="INFLUENCERI MORȚI" c={PURP} tint="#4A2A6A" x={1160} />;
export const C174: S = ({ t }) => (   // "în Anglia": a foggy Victorian London cemetery: gothic gate, spires, gas lamps
  <g>
    <Back id="c174" t={t} top="#1A1E2A" mid="#5A5A64" hz={800} lx={1500} ly={240} lc="#E8E4D8" far={<Skyline base={800} c="#2A2A34" kind="london" seed="c174" />} />
    <Fog t={t} y={760} c="#C8C8C0" o={0.4} />
    <g transform="translate(960 860)"><path d="M -300 0 L -300 -460 L 0 -620 L 300 -460 L 300 0 Z" fill="#4A4652" stroke={INK} strokeWidth={8} /><path d="M -140 0 L -140 -300 Q 0 -440 140 -300 L 140 0 Z" fill="#14121A" /></g>
    {[400, 1520].map((x) => <g key={x}><rect x={x - 6} y={520} width={12} height={340} fill="#1A1820" /><circle cx={x} cy={510} r={120} fill={P.lamp} opacity={0.3} filter="url(#gsB24)" style={scr} /><rect x={x - 22} y={490} width={44} height={44} fill="#FFE2A0" /></g>)}
    <Sil x={700} feet={900} s={0.8} kind="victorian" pose="walk" t={t} rim="#E8E4D8" />
    <Label t={t - 4} x={960} y={140} text="ANGLIA" s={52} />
  </g>
);
export const C175: S = ({ t }) => (   // "în America": a green hilly cemetery by a pond, autumn trees
  <g>
    <Back id="c175" t={t} top="#3A5070" mid="#E8C090" hz={600} lx={400} ly={320} sun rays far={<Hills base={600} c="#5A6A48" seed="c175" />} ground="#4A6040" />
    <ellipse cx={1200} cy={800} rx={460} ry={90} fill="#5A7AA0" stroke="#3A4A5A" strokeWidth={6} />
    {[[300, 760, '#C8702A'], [600, 700, '#A8502A'], [1600, 720, '#C8902A'], [1800, 780, '#8A6A2A']].map(([x, b, c], i) => <Tree key={i} x={x as number} base={b as number} s={0.9} c={c as string} />)}
    {Array.from({ length: 7 }, (_, i) => <Tomb key={i} x={300 + i * 200} base={900 + (i % 2) * 30} w={70} h={110} c="#C8C0B8" />)}
    <Label t={t - 4} x={960} y={140} text="AMERICA" s={52} />
  </g>
);
export const C176: S = ({ t }) => (   // "Lumea mergea duminica acolo la plimbare, la picnic": a family picnic on a blanket among the tombs
  <g>
    <Garden t={t} id="c176" full={0.5} v={3} />
    <path d="M 640 920 L 1280 920 L 1360 1020 L 560 1020 Z" fill="#C8402E" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${660 + i * 110} 920 L ${600 + i * 130} 1020`} stroke="#E8DDC4" strokeWidth={8} />)}
    <g transform="translate(960 930)"><path d="M -60 -10 L 60 -10 L 50 30 L -50 30 Z" fill="#8A5A2A" stroke={INK} strokeWidth={4} /><circle cx={-20} cy={-20} r={16} fill="#C8402E" /><circle cx={16} cy={-20} r={16} fill="#E8C84A" /></g>
    <Sil x={700} feet={980} s={0.7} kind="victorian" pose="arms" face="happy" t={t} rim="#FFE2B0" /><Sil x={1220} feet={980} s={0.7} kind="mourner" pose="wave" face="happy" t={t + 9} rim="#FFE2B0" flip />
  </g>
);
export const C177: S = ({ t }) => (   // "pentru că parcuri publice încă nu prea existau": a park sign reading PARC PUBLIC: ÎN CURÂND on an empty lot
  <g>
    <Back id="c177" t={t} top="#3A4664" mid="#D0A880" hz={760} lx={1500} ly={300} sun far={<Skyline base={760} c="#5A5262" kind="london" seed="c177" />} ground="#5A5040" />
    <g transform="translate(960 820)"><rect x={-10} y={-300} width={20} height={300} fill="#5A3A26" /><rect x={-300} y={-420} width={600} height={180} fill="#E8DDC4" stroke={INK} strokeWidth={8} /><text y={-340} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill={INK}>PARC PUBLIC</text><text y={-280} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={RED}>ÎN CURÂND…</text></g>
  </g>
);
// ---------------------------------------------------------------- fears: body snatchers and buried alive
export const C178: S = ({ t }) => (   // "hoții de cadavre": two body snatchers with a lantern and spade at a fresh grave in the fog
  <g>
    <Back id="c178" t={t} top="#0A0C18" mid="#26283A" hz={760} moon lx={1500} ly={160} stars far={<Church x={300} base={760} s={0.55} t={t} c="#2A2834" />} />
    <Fog t={t} y={780} o={0.4} />
    <path d="M 760 860 Q 960 780 1160 860 Z" fill="#3A2A24" />
    <Sil x={760} feet={900} s={1} kind="victorian" pose="dig" face="scared" t={t} rim="#C8C0F0" tool />
    <Sil x={1200} feet={900} s={1} kind="digger" pose="carry" face="scared" t={t + 8} rim="#C8C0F0" flip />
    <g transform="translate(1000 820)"><circle r={160} fill={P.lamp} opacity={0.35} filter="url(#gsB24)" style={scr} /><rect x={-22} y={-40} width={44} height={60} fill="#FFE2A0" stroke={INK} strokeWidth={4} /></g>
    <Label t={t - 4} x={960} y={140} text="HOȚII DE CADAVRE" s={52} c={RED} />
  </g>
);
export const C179: S = ({ t }) => (   // "Școlile de medicină aveau nevoie de corpuri": an anatomy theatre, tiers of students around a covered table
  <g>
    <Fill c="#16141C" />
    {[0, 1, 2].map((r) => <g key={r}><rect x={120 + r * 60} y={560 - r * 160} width={1680 - r * 120} height={34} fill="#5A4030" stroke={INK} strokeWidth={5} /><rect x={120 + r * 60} y={594 - r * 160} width={1680 - r * 120} height={126} fill="#2A2028" /></g>)}
    {Array.from({ length: 21 }, (_, i) => { const r = Math.floor(i / 7), c = i % 7, x = 260 + r * 50 + c * (1400 - r * 100) / 6; return Math.abs(x - 960) < 120 && r === 0 ? null : <Sil key={i} x={x} feet={560 - r * 160} s={0.42} kind="victorian" pose={i % 4 === 0 ? 'point' : 'stand'} face="shock" t={t + i * 3} ph={i} rim={P.lamp} shadow={false} />; })}
    <circle cx={960} cy={760} r={360} fill={P.lamp} opacity={0.3} filter="url(#gsB48)" style={scr} />
    <rect x={720} y={760} width={480} height={40} fill="#5A3A26" stroke={INK} strokeWidth={6} /><path d="M 740 760 Q 960 690 1180 760 Z" fill="#E8DDC4" stroke={INK} strokeWidth={5} />
    <Sil x={1300} feet={960} s={0.8} kind="victorian" pose="point" face="neutral" t={t} rim={P.lamp} flip />
  </g>
);
export const C180: S = ({ t }) => (   // "unii furau morții proaspăt îngropați, noaptea": a man runs across a moonlit field with a sack over his shoulder
  <g>
    <Back id="c180" t={t} top="#0A0E22" mid="#2A2C48" hz={800} moon lx={960} ly={300} stars far={<Hills base={780} c="#1A1A28" seed="c180" />} />
    <g transform={`translate(${lerp(1600, 300, clamp(t / 70))} 0)`}><Sil x={0} feet={900} s={1} kind="victorian" pose="carry" face="scared" t={t * 2} rim="#C8C0F0" flip /><path d="M -60 450 Q 0 360 100 440 Q 120 520 40 540 Q -40 540 -60 450 Z" fill="#6A5A44" stroke={INK} strokeWidth={6} /></g>
  </g>
);
export const C181: S = ({ t }) => (   // "În Scoția": a stone kirk in misty highlands
  <g>
    <Back id="c181" t={t} top="#202838" mid="#7A8490" hz={760} lc="#E8ECF0" lx={1500} ly={260} far={<g>{[[400, 300], [1100, 220], [1700, 320]].map(([x, y], i) => <path key={i} d={`M ${x - 600} 760 L ${x} ${y} L ${x + 600} 760 Z`} fill="#3A4450" />)}</g>} ground="#3A4A3A" />
    <Fog t={t} y={700} c="#DDE2E8" o={0.45} />
    <Church x={960} base={820} s={0.7} t={t} c="#6A6A72" />
    {Array.from({ length: 6 }, (_, i) => <Tomb key={i} x={300 + i * 280 + (i > 2 ? 260 : 0)} base={880} w={80} h={120} c="#8A8890" />)}
    <Label t={t - 4} x={960} y={140} text="SCOȚIA" s={52} />
  </g>
);
export const C182: S = ({ t }) => (   // "cuști de fier, ca să nu fie furați morții": an iron cage over a grave, a thief rattling it in vain
  <g>
    <Back id="c182" t={t} top="#141828" mid="#3A3E50" hz={760} moon lx={1600} ly={180} />
    <g transform="translate(960 860)"><rect x={-360} y={-20} width={720} height={40} fill="#3A2A24" />{Array.from({ length: 13 }, (_, i) => <rect key={i} x={-340 + i * 56} y={-360} width={14} height={360} fill="#2A2830" stroke="#6A6872" strokeWidth={3} />)}<path d="M -360 -360 L 360 -360 M -360 -200 L 360 -200" stroke="#2A2830" strokeWidth={20} /><path d="M -360 -360 Q 0 -460 360 -360" stroke="#2A2830" strokeWidth={14} fill="none" /></g>
    <g transform={`translate(${1480 + Math.sin(t * 2) * 8} 0)`}><Sil x={0} feet={900} s={0.95} kind="victorian" pose="shock" face="angry" t={t} rim="#C8C0F0" flip /></g>
    <Label t={t - 6} x={960} y={140} text="CUȘCĂ PENTRU MORȚI" s={46} c={GOLD} />
  </g>
);
export const C183: S = ({ t }) => (   // "să fii îngropat de viu": inside a coffin under the earth, pitch dark, two white eyes snap open
  <g>
    <Fill c="#2A1E18" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={random(`c183${i}`) * 1920} cy={random(`c183y${i}`) * 1080} r={6 + random(`c183r${i}`) * 14} fill="#1E1612" />)}
    <path d="M 300 380 L 500 300 L 1620 320 L 1620 700 L 500 720 L 300 640 Z" fill="#06050A" stroke="#5A3E26" strokeWidth={20} />
    {t > 10 ? [-40, 40].map((k) => <ellipse key={k} cx={760 + k} cy={500} rx={22} ry={t > 14 ? 28 : 4} fill="#FFF" />) : null}
    {t > 14 ? [-40, 40].map((k) => <circle key={k} cx={766 + k + Math.sin(t * 0.4) * 6} cy={502} r={8} fill={SIL} />) : null}
  </g>
);
export const C184: S = ({ t }) => (   // "s-au inventat sicrie cu clopoțel": cross-section: a cord from inside the coffin up to a bell on a post
  <g>
    <Back id="c184" t={t} top="#141A2E" mid="#3A3A52" hz={420} moon lx={1600} ly={140} ground="#3A2A22" />
    <path d="M 500 700 L 600 650 L 1300 660 L 1300 860 L 600 870 L 500 820 Z" fill="#5A3A26" stroke={INK} strokeWidth={8} />
    <path d={`M 700 760 L 700 380 L ${900 + Math.sin(t * 0.3) * 4} 300`} stroke="#C8B890" strokeWidth={6} fill="none" strokeDasharray="200 0" />
    <rect x={1000} y={160} width={16} height={260} fill="#3A2A24" /><path d="M 1008 160 L 900 160" stroke="#3A2A24" strokeWidth={14} />
    <g transform={`translate(900 160) rotate(${Math.sin(t * 0.3) * 10})`}><path d="M -40 80 Q -40 0 0 0 Q 40 0 40 80 Z" fill={GOLD} stroke={INK} strokeWidth={6} /><circle cy={90} r={10} fill={INK} /></g>
    <Label t={t - 6} x={1400} y={260} text="CLOPOȚEL" s={46} c={GOLD} />
  </g>
);
export const C185: S = ({ t }) => (   // "trăgeai de sfoară și sunai": the bell clangs, a night watchman leaps in fright
  <g>
    <Back id="c185" t={t} top="#0E1226" mid="#2E2C46" hz={800} moon lx={300} ly={160} stars />
    <g transform="translate(1100 820)"><rect x={-8} y={-460} width={16} height={460} fill="#3A2A24" /><g transform={`translate(-120 -460) rotate(${Math.sin(t * 1.4) * 30})`}><path d="M -60 120 Q -60 0 0 0 Q 60 0 60 120 Z" fill={GOLD} stroke={INK} strokeWidth={6} /></g><Tomb x={0} base={0} w={160} h={200} c="#7A7484" /></g>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${980 - 60 - i * 40} ${340 - i * 30} q -40 40 0 80`} stroke={GOLD} strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 1.4)} />)}
    <Sil x={560} feet={lerp(900, 820, Math.abs(Math.sin(t * 0.3)))} s={0.95} kind="digger" pose="shock" face="scared" t={t} rim="#C8C0F0" />
    <T x={1100} y={200} s={110} c={GOLD}>DING!</T>
  </g>
);
export const C186: S = ({ t }) => (   // "vine de la box": a boxing ring, the bell rings, a wobbling boxer saved
  <g>
    <Fill c="#14121A" />
    <path d="M 760 -100 L 300 1000 L 1620 1000 L 1160 -100 Z" fill="#FFF2D0" opacity={0.1} style={scr} />
    <path d="M 160 820 L 1760 820 L 1640 940 L 280 940 Z" fill="#3A4A7A" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M 160 ${560 + i * 80} L 1760 ${560 + i * 80}`} stroke={RED} strokeWidth={10} />)}
    {[160, 1760].map((x) => <rect key={x} x={x - 14} y={480} width={28} height={340} fill="#D8D0C4" />)}
    <g transform={`rotate(${Math.sin(t * 0.3) * 8} 760 880)`}><Sil x={760} feet={880} s={1} kind="modern" pose="shock" face="scared" t={t} rim="#FFE2B0" /></g>
    <Sil x={1220} feet={880} s={1} kind="modern" pose="arms" face="angry" t={t} rim="#FFE2B0" flip />
    <g transform="translate(1680 260)"><circle r={70} fill={GOLD} stroke={INK} strokeWidth={6} /><T x={-160} y={20} s={70} c={GOLD}>DING!</T></g>
  </g>
);
export const C187: S = ({ t }) => <NV t={t} pose="smug" id="nv187" line="SUNĂ BINE" c={GOLD} tint="#3A5A6A" x={780} />;
// ---------------------------------------------------------------- Romania
export const C188: S = ({ t }) => (   // "Și la noi?": a Romanian village at dusk, a wooden church on the hill, smoke from chimneys
  <g>
    <Back id="c188" t={t} top="#242A48" mid="#D08A60" hz={760} lx={460} ly={460} sun far={<g><Hills base={700} c="#3A3A44" seed="c188h" amp={120} /><Skyline base={760} c="#2E2A34" kind="ro" seed="c188" /></g>} />
    <Church x={1400} base={640} s={0.6} t={t} c="#5A3E2A" wood />
    <Smoke x={300} y={600} t={t} s={0.7} c="#8A7A8A" /><Smoke x={900} y={620} t={t + 20} s={0.6} c="#8A7A8A" />
    <Label t={t - 4} x={960} y={140} text="LA NOI" s={52} />
  </g>
);
export const C189: S = ({ t }) => (   // "cu cruce de lemn": a carved wooden cross with a little roof and an embroidered towel
  <g>
    <Back id="c189" t={t} top="#2A3050" mid="#B88A68" hz={820} lx={1500} ly={300} sun far={<Hills base={800} c="#4A4A48" seed="c189" />} ground="#3A4430" />
    <g transform="translate(960 880)"><rect x={-30} y={-640} width={60} height={640} fill="#6A4A30" stroke={INK} strokeWidth={6} /><rect x={-230} y={-500} width={460} height={60} fill="#6A4A30" stroke={INK} strokeWidth={6} /><path d="M -260 -620 L 0 -720 L 260 -620 L 230 -600 L 0 -680 L -230 -600 Z" fill="#4A3020" stroke={INK} strokeWidth={6} />
      <g transform="translate(-150 -440)"><rect x={-40} y={0} width={80} height={240} fill="#F2EADA" stroke={INK} strokeWidth={4} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -30 ${30 + i * 44} l 15 -15 l 15 15 l 15 -15 l 15 15`} stroke={RED} strokeWidth={5} fill="none" />)}</g>
      {[-80, 80].map((k) => <circle key={k} cx={k} cy={-470} r={14} fill="#8A6A4A" />)}</g>
  </g>
);
export const C190: S = ({ f, t }) => (   // "și cu pomană": a table with colivă, bread, candles and wine, villagers around it
  <g>
    <Fill c="#1E1820" />
    <circle cx={960} cy={560} r={560} fill={P.lamp} opacity={0.22} filter="url(#gsB48)" style={scr} />
    <rect x={360} y={660} width={1200} height={40} fill="#E8DDC4" stroke={INK} strokeWidth={6} /><rect x={360} y={700} width={1200} height={200} fill="#C8402E" opacity={0.6} />
    <g transform="translate(960 640)"><ellipse rx={200} ry={40} fill="#D8C8A0" stroke={INK} strokeWidth={6} /><path d="M -190 0 Q 0 -110 190 0" fill="#E8DDC4" stroke={INK} strokeWidth={6} /><path d="M -40 -50 L 40 -50 M 0 -80 L 0 -20" stroke="#3A2A1A" strokeWidth={8} />{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-140 + i * 40} cy={-20 - Math.sin((i / 7) * Math.PI) * 40} r={7} fill={RED} />)}</g>
    <g transform="translate(620 640)"><ellipse rx={110} ry={60} fill="#C8903A" stroke={INK} strokeWidth={6} />{[-50, 0, 50].map((k) => <path key={k} d={`M ${k - 20} -20 q 20 -20 40 0`} stroke="#8A5A2A" strokeWidth={5} fill="none" />)}</g>
    {[1240, 1340, 1440].map((x, i) => <Candle key={x} x={x} y={660} t={t} s={0.9} ph={i} />)}
    {[460, 1460].map((x, i) => <Sil key={x} x={x} feet={940} s={0.8} kind="peasant" pose="stand" face="sad" t={t + i * 8} rim={P.lamp} flip={i === 1} />)}
    <Label t={since(f, 'pomană')} x={960} y={150} text="POMANA" s={50} c={GOLD} />
  </g>
);
export const C191: S = ({ t }) => (   // "În București, în 1858": an old Bucharest street, domes and a horse cab, gas lamps
  <g>
    <Back id="c191" t={t} top="#22284A" mid="#C88A60" hz={820} lx={1600} ly={380} sun far={<Skyline base={800} c="#4A3E4A" kind="medieval" seed="c191" />} />
    <rect x={-200} y={820} width={2400} height={400} fill="#3A3238" />{Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i % 10) * 200 + (Math.floor(i / 10) % 2) * 100} cy={860 + Math.floor(i / 10) * 60} rx={70} ry={14} fill="#2E282E" />)}
    <g transform={`translate(${lerp(1600, 600, clamp(t / 120))} 880)`}><rect x={-160} y={-200} width={240} height={150} rx={20} fill={SIL} /><circle cx={-110} cy={-40} r={50} fill="none" stroke={SIL} strokeWidth={10} /><circle cx={40} cy={-40} r={50} fill="none" stroke={SIL} strokeWidth={10} /><ellipse cx={-300} cy={-130} rx={110} ry={56} fill={SIL} /><path d="M -380 -150 L -440 -260 L -400 -270 L -360 -170" fill={SIL} />{[-360, -330, -250, -220].map((k, i) => <line key={k} x1={k} y1={-90} x2={k + Math.sin(t * 0.4 + i) * 12} y2={0} stroke={SIL} strokeWidth={14} strokeLinecap="round" />)}</g>
    <CalPage t={t - 2} year="1858" sub="BUCUREȘTI" x={1500} y={330} />
  </g>
);
export const C192: S = ({ t }) => (   // "apare cimitirul Bellu": the chapel and tree-lined alleys of the new cemetery
  <g>
    <Back id="c192" t={t} top="#2A3454" mid="#D0A27A" hz={600} lx={960} ly={300} sun rays ground="#3E4A36" />
    <Church x={960} base={640} s={0.55} t={t} c="#C8B8A0" />
    {[-1, 1].map((d) => Array.from({ length: 5 }, (_, i) => { const k = Math.pow(0.8, i); return <g key={`${d}${i}`}><Tree x={960 + d * (700 * k + 40)} base={640 + 420 * k} s={k * 1.1} c="#2E4A30" /><Tomb x={960 + d * (450 * k + 30)} base={660 + 380 * k} w={80 * k} h={120 * k} c="#B8B0A8" /></g>; }))}
    <path d="M 860 1100 L 950 660 L 970 660 L 1060 1100 Z" fill="#B8A890" />
    <Label t={t - 4} x={960} y={140} text="CIMITIRUL BELLU" s={52} c={GOLD} />
  </g>
);
export const C193: S = ({ t }) => (   // "pe un teren donat de un boier": a boyar in a tall fur hat signs a deed with a quill
  <g>
    <Fill c="#201820" />
    <circle cx={960} cy={500} r={520} fill={P.lamp} opacity={0.22} filter="url(#gsB48)" style={scr} />
    <rect x={500} y={680} width={920} height={50} fill="#5A3A26" stroke={INK} strokeWidth={6} />
    <g transform="translate(1100 650) rotate(-4)"><rect x={-200} y={-30} width={400} height={50} fill="#E8DDC4" stroke={INK} strokeWidth={4} /><text y={8} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={30} fill={INK}>ACT DE DONAȚIE</text></g>
    <Candle x={600} y={680} t={t} s={1.1} />
    <Sil x={880} feet={960} s={1.05} kind="boyar" pose="point" face="happy" t={t} rim={P.lamp} />
    <Label t={t - 6} x={960} y={140} text="UN BOIER" s={46} />
  </g>
);
export const C194: S = ({ t }) => (   // "Acolo e îngropat și Eminescu": a simple grave under a linden tree, a quill and a star, fresh flowers
  <g>
    <Back id="c194" t={t} top="#141A34" mid="#4A3E5A" hz={780} moon stars lx={1500} ly={200} />
    <g transform="translate(700 800)"><rect x={-20} y={-480} width={40} height={480} fill="#3A2A20" />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={Math.cos(i) * 220} cy={-520 + Math.sin(i * 2) * 100} r={130} fill="#2A3A2A" />)}{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${(random(`c194${i}`) - 0.5) * 500} ${-600 + random(`c194y${i}`) * 300 + ((t * 2 + i * 30) % 400)} q 10 -10 20 0 q -10 10 -20 0`} fill="#8AA06A" />)}</g>
    <g transform="translate(1180 840)"><path d="M -150 0 L -150 -300 Q 0 -360 150 -300 L 150 0 Z" fill="#8A8494" stroke={INK} strokeWidth={8} /><g transform="translate(0 -200) rotate(-30)"><path d="M 0 60 Q 30 -40 10 -110 Q -20 -40 0 60 Z" fill="#E8DDC4" stroke={INK} strokeWidth={4} /></g><path d="M 60 -300 l 10 24 l 26 0 l -20 16 l 8 26 l -24 -14 l -24 14 l 8 -26 l -20 -16 l 26 0 Z" fill={GOLD} transform="translate(-20 0)" /></g>
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={1080 + i * 40} cy={850} r={18} fill={['#C8402E', '#E8DDC4', '#E8C84A'][i % 3]} />)}
    <Label t={t - 4} x={960} y={140} text="EMINESCU" s={52} c={GOLD} />
  </g>
);
export const C195: S = ({ t }) => (   // "Iar în Maramureș": green Maramureș hills, haystacks, a tall wooden church spire
  <g>
    <Back id="c195" t={t} top="#3A5070" mid="#E8C090" hz={720} lx={460} ly={300} sun rays far={<Hills base={640} c="#4A6040" seed="c195a" amp={140} />} ground="#3E5A34" />
    <Hills base={760} c="#4E6A3E" seed="c195b" amp={80} />
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${200 + i * 260} ${820 + (i % 2) * 50})`}><path d="M -50 0 Q -40 -140 0 -170 Q 40 -140 50 0 Z" fill="#B8A050" stroke={INK} strokeWidth={4} /><line x1={0} y1={-190} x2={0} y2={-150} stroke="#5A3A26" strokeWidth={6} /></g>)}
    <Church x={1500} base={720} s={0.55} t={t} c="#5A3E2A" wood />
    <Label t={t - 4} x={960} y={140} text="MARAMUREȘ" s={52} />
  </g>
);
export const C196: S = ({ t }) => (   // "la Săpânța": rows of bright blue painted crosses in the sun (the key colour)
  <g>
    <Back id="c196" t={t} top="#3A5478" mid="#E8D0A0" hz={520} lx={1500} ly={260} sun ground="#4A6A3A" />
    {[0, 1, 2].map((r) => Array.from({ length: 8 }, (_, i) => <SapCross key={`${r}${i}`} x={140 + i * 240 + r * 60} base={600 + r * 200} s={0.3 + r * 0.12} />))}
    <Label t={t - 4} x={960} y={140} text="SĂPÂNȚA" s={52} c={GOLD} />
  </g>
);
export const C197: S = ({ t }) => (   // "Cimitirul Vesel": the title punched over the field of blue crosses from above
  <g>
    <Fill c="#3E5A34" />
    {Array.from({ length: 48 }, (_, i) => <g key={i} transform={`translate(${60 + (i % 12) * 160} ${80 + Math.floor(i / 12) * 260})`}><rect x={-14} y={-90} width={28} height={180} fill={SAP} stroke={INK} strokeWidth={4} /><rect x={-60} y={-70} width={120} height={26} fill={SAP} stroke={INK} strokeWidth={4} /><rect x={-50} y={-30} width={100} height={60} fill="#F2E6C8" /></g>)}
    <rect x={-200} y={-200} width={2400} height={1500} fill="#0B0B12" opacity={0.3} />
    <Head t={t - 2} text="CIMITIRUL VESEL" c={GOLD} y={560} s={150} />
  </g>
);
export const C198: S = ({ t }) => <g><Fill c="#1E2A3A" /><CalPage t={t} year="1935" sub="SĂPÂNȚA" /></g>;   // "Prin 1935"
export const C199: S = ({ t }) => (   // "un meșter din sat, Stan Ioan Pătraș, începe să sculpteze cruci": the carver at his bench, chips flying
  <g>
    <Fill c="#241C18" />
    <rect x={160} y={140} width={1600} height={720} fill="#5A4030" stroke={INK} strokeWidth={10} />
    <rect x={1300} y={220} width={340} height={260} fill="#E8D0A0" opacity={0.6} stroke={INK} strokeWidth={6} /><path d="M 1300 220 L 600 900 L 1100 900 L 1640 480 Z" fill="#FFE8B0" opacity={0.1} style={scr} />
    <rect x={500} y={680} width={900} height={60} fill="#7A5A3A" stroke={INK} strokeWidth={6} />
    <g transform="translate(960 660) rotate(-90)"><rect x={-40} y={-300} width={80} height={600} fill="#B8905E" stroke={INK} strokeWidth={5} /></g>
    {Array.from({ length: 10 }, (_, i) => { const k = ((t * 1.5 + i * 7) % 30) / 30; return <rect key={i} x={1000 + Math.cos(i) * k * 200} y={620 - Math.sin(k * Math.PI) * 120} width={14} height={8} fill="#D8B078" transform={`rotate(${t * 20 + i * 40} ${1000 + Math.cos(i) * k * 200} 620)`} />; })}
    <Sil x={760} feet={940} s={1.05} kind="peasant" pose="dig" face="happy" t={t} rim="#FFE8B0" tool />
    <Label t={t - 6} x={960} y={140} text="STAN IOAN PĂTRAȘ" s={46} c={GOLD} />
  </g>
);
export const C200: S = ({ t }) => (   // "vopsite într-un albastru aprins": a brush sweeps bright blue over the raw wood
  <g>
    <Fill c="#2A2018" />
    <g transform="translate(960 520)"><rect x={-700} y={-180} width={1400} height={360} fill="#B8905E" stroke={INK} strokeWidth={8} />
      <rect x={-700} y={-180} width={1400 * easeOut(clamp(t / 30))} height={360} fill={SAP} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -680 ${-150 + i * 60} L ${-680 + 1360 * easeOut(clamp(t / 30))} ${-150 + i * 60}`} stroke="#4A8AF0" strokeWidth={6} opacity={0.4} />)}</g>
    <g transform={`translate(${-700 + 960 + 1400 * easeOut(clamp(t / 30))} 360) rotate(20)`}><rect x={-30} y={-40} width={60} height={100} fill={SAP} stroke={INK} strokeWidth={5} /><rect x={-24} y={60} width={48} height={30} fill="#8A8A90" /><rect x={-14} y={90} width={28} height={300} rx={10} fill="#8A5A2A" stroke={INK} strokeWidth={5} /></g>
    <Label t={t - 8} x={960} y={140} text="ALBASTRU DE SĂPÂNȚA" s={46} c="#8AB8FF" />
  </g>
);
export const C201: S = ({ t }) => (   // "cu poze pictate și versuri despre cel mort": close on one cross panel, scene and rhyme
  <g>
    <Back id="c201" t={t} top="#3A5478" mid="#E8D0A0" hz={980} lx={300} ly={200} sun />
    <SapCross x={960} base={1180} s={1.35} scene={<g><rect x={-150} y={-80} width={300} height={160} fill="#9AC0E0" /><rect x={-150} y={40} width={300} height={40} fill="#6AA06A" /><Folk x={-40} y={0} c="#C8402E" /><Folk x={60} y={0} c="#2A3A8A" s={0.9} /></g>} />
  </g>
);
export const C202: S = ({ t }) => (   // "Sunt amuzante. Despre cine bea prea mult": a panel: a man hugging a jug, his rhyme
  <g>
    <Back id="c202" t={t} top="#2A4A78" mid="#D8C8A0" hz={900} lx={1600} ly={200} sun ground="#3E5A34" />
    <Sil x={1480} feet={960} s={0.9} kind="peasant" pose="point" face="happy" t={t} rim="#FFE2B0" flip />
    <SapCross x={760} base={1200} s={1.3} scene={<g><rect x={-150} y={-80} width={300} height={160} fill="#E8D8B0" /><rect x={-60} y={-10} width={140} height={60} fill="#8A5A2A" /><Folk x={-60} y={0} c="#C8402E" jug /></g>} lines={['AICI ZACE VASILE,', 'IUBEA ȚUICA,', 'NU PE SOACRA.', 'ACUM BEA APĂ.']} />
  </g>
);
export const C203: S = ({ t }) => (   // "despre soacra rea": a panel: the mother-in-law with a rolling pin chasing someone
  <g>
    <Fill c="#2A3A5A" />
    <SapCross x={960} base={2064} s={3.2} scene={<g><rect x={-150} y={-80} width={300} height={160} fill="#E8D8B0" /><Folk x={-70 + Math.sin(t * 0.3) * 10} y={0} c="#6A3A8A" pin /><Folk x={70 + Math.sin(t * 0.3) * 14} y={0} c="#2A6A3A" s={0.9} /></g>} lines={['SOACRA MEA', 'CU FĂCĂLEȚUL…', '', '']} />
  </g>
);
export const C204: S = ({ t }) => (   // "despre cum a murit fiecare": a panel: a man tumbling off a haystack
  <g>
    <Back id="c204" t={t} top="#3A5478" mid="#E8D0A0" hz={820} lx={300} ly={240} sun ground="#4A6A3A" />
    <g transform="translate(520 900)"><path d="M -200 0 Q -170 -380 0 -440 Q 170 -380 200 0 Z" fill="#B8A050" stroke={INK} strokeWidth={6} /><line x1={0} y1={-470} x2={0} y2={-420} stroke="#5A3A26" strokeWidth={8} /></g>
    <g transform={`translate(${620 + clamp(t / 30) * 160} ${lerp(460, 860, clamp(t / 30) ** 2)}) rotate(${clamp(t / 30) * 120})`}><Sil x={0} feet={0} s={0.7} kind="peasant" pose="shock" face="scared" t={t} rim="#FFE2B0" shadow={false} /></g>
    <SapCross x={1380} base={1180} s={1.2} scene={<g><rect x={-150} y={-80} width={300} height={160} fill="#9AC0E0" /><path d="M -110 80 Q -100 -40 -50 -60 Q 0 -40 10 80 Z" fill="#C8A050" /><g transform={`translate(${30 + (t % 30) * 2} ${-40 + (t % 30) * 3}) rotate(${(t % 30) * 8})`}><Folk x={0} y={0} c="#C8402E" s={0.8} /></g></g>} lines={['CĂZU DIN CĂPIȚĂ', '', '', '']} />
  </g>
);
export const C205: S = ({ t }) => (   // "Singurul cimitir din lume unde mergi la mormânt și ieși râzând": visitors laughing between the blue crosses
  <g>
    <Back id="c205" t={t} top="#3A5478" mid="#E8D0A0" hz={560} lx={1500} ly={260} sun ground="#4A6A3A" />
    {Array.from({ length: 6 }, (_, i) => <SapCross key={i} x={160 + i * 330} base={760} s={0.42} />)}
    {[520, 900, 1360].map((x, i) => <Sil key={x} x={x} feet={960} s={0.85} kind={(['modern', 'peasant', 'mourner'] as const)[i]} pose={i === 1 ? 'point' : 'arms'} face="happy" t={t + i * 9} ph={i} rim="#FFE2B0" flip={i === 2} />)}
    {[0, 1, 2].map((i) => <T key={i} x={560 + i * 400 + Math.sin(t * 0.3 + i) * 10} y={360 - (t % 30)} s={60} c={GOLD}>HA HA</T>)}
  </g>
);
export const C206: S = ({ t }) => <NV t={t} pose="laugh_belly" id="nv206" line="ASTA-I ROMÂNIA!" c={GOLD} tint="#2A4A8A" x={1140} />;
// ---------------------------------------------------------------- today
export const C207: S = ({ t }) => (   // "Azi, problema de la Paris e înapoi": a packed city cemetery squeezed between tower blocks at night
  <g>
    <Back id="c207" t={t} top="#0C1022" mid="#2E2A46" hz={760} stars lx={1600} ly={180} lc="#FFB070" far={<Skyline base={760} c="#1E1C2C" kind="modern" seed="c207" />} />
    <rect x={460} y={700} width={1000} height={220} fill="#2A2830" />
    {Array.from({ length: 60 }, (_, i) => <rect key={i} x={480 + (i % 15) * 64} y={720 + Math.floor(i / 15) * 48} width={34} height={44} fill="#8A8494" stroke={INK} strokeWidth={3} />)}
    {[[300, 0.9], [1620, 1]].map(([x, s], i) => <g key={i}><rect x={(x as number) - 160} y={160} width={320} height={760} fill="#2A2638" stroke={INK} strokeWidth={6} />{Array.from({ length: 30 }, (_, q) => (random(`c207w${i}${q}`) < 0.45 ? <rect key={q} x={(x as number) - 130 + (q % 5) * 56} y={200 + Math.floor(q / 5) * 110} width={30} height={46} fill={P.lamp} opacity={0.8} /> : null))}</g>)}
  </g>
);
export const C208: S = ({ t }) => (   // "locurile de veci sunt scumpe ca un apartament": a real-estate listing card for a 2 m² grave
  <g>
    <Fill c="#1A1C26" />
    <g transform={`translate(960 470) scale(${popIn(t, 7)})`}>
      <rect x={-560} y={-330} width={1120} height={660} rx={20} fill="#F2EEE8" stroke={INK} strokeWidth={8} />
      <rect x={-520} y={-290} width={480} height={420} fill="#8A9AB8" /><Tomb x={-280} base={100} w={160} h={240} c="#C8C0D0" /><rect x={-520} y={100} width={480} height={30} fill="#4A6A3A" />
      <text x={20} y={-200} fontFamily={FONT.title} fontWeight={800} fontSize={46} fill={INK}>LOC DE VECI</text>
      <text x={20} y={-130} fontFamily={FONT.title} fontWeight={800} fontSize={38} fill="#5A5A6A">2 m² · VEDERE LA ALEE</text>
      <text x={20} y={-60} fontFamily={FONT.title} fontWeight={800} fontSize={38} fill="#5A5A6A">LINIȘTE GARANTATĂ</text>
      <text x={20} y={60} fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={RED}>PREȚ: CÂT</text>
      <text x={20} y={130} fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={RED}>UN APARTAMENT</text>
    </g>
  </g>
);
export const C209: S = ({ t }) => (   // "În Grecia": a whitewashed island chapel with a blue dome above the sea
  <g>
    <Back id="c209" t={t} top="#3A6AA0" mid="#E8E0D0" hz={700} lx={400} ly={240} sun ground="#2A5A8A" />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 200 + ((t * 2) % 200)} y={760 + (i % 3) * 60} width={100} height={5} fill="#FFF" opacity={0.4} />)}
    <path d="M 700 720 L 760 560 L 1600 520 L 1800 720 Z" fill="#B8A890" stroke={INK} strokeWidth={6} />
    <g transform="translate(1180 560)"><rect x={-180} y={-260} width={360} height={260} fill="#F4F0EA" stroke={INK} strokeWidth={6} /><path d="M -130 -260 A 130 130 0 0 1 130 -260 Z" fill="#2F6FD8" stroke={INK} strokeWidth={6} /><path d="M -10 -400 L 10 -400 M 0 -420 L 0 -380" stroke={INK} strokeWidth={6} /><path d="M -40 0 L -40 -110 Q 0 -150 40 -110 L 40 0 Z" fill="#2F6FD8" /></g>
    <Label t={t - 4} x={960} y={140} text="GRECIA" s={52} />
  </g>
);
export const C210: S = ({ t }) => (   // "mulți sunt dezgropați după câțiva ani": a grave with a calendar flipping years, then the digger arrives
  <g>
    <Back id="c210" t={t} top="#3A5A8A" mid="#E8DCC8" hz={640} lx={1500} ly={240} sun ground="#C8B898" />
    <Tomb x={700} base={860} w={200} h={280} c="#F4F0EA" />
    <path d="M 560 860 L 840 860 L 820 920 L 580 920 Z" fill="#8A7A60" />
    <CalPage t={t} year={`+${Math.min(3, 1 + Math.floor(t / 14))} ANI`} sub="DUPĂ" x={1320} y={420} />
    <Sil x={lerp(1900, 1000, clamp((t - 30) / 30))} feet={900} s={0.9} kind="digger" pose="walk" face="neutral" t={t} rim="#FFE2B0" tool flip />
  </g>
);
export const C211: S = ({ t }) => (   // "oasele sunt mutate într-un osuar": a wall of small metal boxes with names and photos
  <g>
    <Fill c="#EAE4DA" />
    {Array.from({ length: 48 }, (_, i) => <g key={i} transform={`translate(${80 + (i % 12) * 150} ${80 + Math.floor(i / 12) * 200})`}><rect x={0} y={0} width={130} height={170} fill="#B8B4BC" stroke={INK} strokeWidth={4} /><rect x={36} y={20} width={58} height={70} rx={29} fill="#D8D4DC" stroke={INK} strokeWidth={3} /><rect x={20} y={110} width={90} height={10} fill={INK} opacity={0.5} /><rect x={30} y={130} width={70} height={8} fill={INK} opacity={0.4} /></g>)}
    <rect x={-200} y={-200} width={2400} height={1500} fill="#14182B" opacity={0.25} />
    <Label t={t - 4} x={960} y={540} text="OSUAR" s={60} c={GOLD} />
  </g>
);
export const C212: S = ({ t }) => (   // "În Germania, mormântul e doar închiriat": a neat hedged cemetery, a DE ÎNCHIRIAT sign on one plot
  <g>
    <Back id="c212" t={t} top="#3A4660" mid="#C8C8C0" hz={640} lx={1500} ly={240} lc="#F0F0E8" ground="#3A5034" />
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 6 }, (_, i) => <g key={`${r}${i}`} transform={`translate(${260 + i * 280 + r * 40} ${720 + r * 120}) scale(${0.7 + r * 0.15})`}><rect x={-110} y={-20} width={220} height={40} fill="#2E4A2E" stroke={INK} strokeWidth={4} /><Tomb x={0} base={-20} w={100} h={130} c="#9A9AA0" /></g>))}
    <g transform="translate(1180 900)"><rect x={-8} y={-200} width={16} height={200} fill="#5A3A26" /><rect x={-200} y={-280} width={400} height={110} fill="#F2EEE8" stroke={INK} strokeWidth={6} /><text y={-208} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={46} fill={RED}>DE ÎNCHIRIAT</text></g>
    <Label t={t - 4} x={960} y={140} text="GERMANIA" s={52} />
  </g>
);
export const C213: S = ({ t }) => (   // "de obicei pe vreo douăzeci de ani": a rental contract, 20 ANI, a countdown ticking
  <g>
    <Fill c="#1E1C26" />
    <g transform="translate(760 480) rotate(-3)"><rect x={-360} y={-360} width={720} height={720} fill="#F2EEE8" stroke={INK} strokeWidth={8} /><text y={-260} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill={INK}>CONTRACT DE CHIRIE</text><text y={-190} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill="#5A5A6A">LOC DE VECI</text>{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-300} y={-130 + i * 50} width={600 - (i % 2) * 120} height={14} fill="#A8A4AC" />)}<text y={260} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={RED}>20 DE ANI</text></g>
    <g transform="translate(1480 480)"><circle r={200} fill="#F2EEE8" stroke={INK} strokeWidth={10} /><path d={`M 0 0 L ${Math.sin(t * 0.4) * 150} ${-Math.cos(t * 0.4) * 150}`} stroke={RED} strokeWidth={12} strokeLinecap="round" /><path d={`M 0 -200 A 200 200 0 ${(t * 0.4) % (Math.PI * 2) > Math.PI ? 1 : 0} 1 ${Math.sin(t * 0.4) * 200} ${-Math.cos(t * 0.4) * 200} L 0 0 Z`} fill={RED} opacity={0.2} /><circle r={14} fill={INK} /></g>
  </g>
);
export const C214: S = ({ t }) => (   // "Nu plătești? Locul trece la altul.": the name plate on the stone slides off, a new one slides on
  <g>
    <Fill c="#20222C" />
    <rect x={-200} y={820} width={2400} height={400} fill="#2E3A2A" />
    <g transform="translate(960 820)"><path d="M -320 0 L -320 -520 Q 0 -640 320 -520 L 320 0 Z" fill="#8A8A94" stroke={INK} strokeWidth={10} />
      <g transform={`translate(${-lerp(0, 1200, easeOut(clamp((t - 6) / 14)))} 0)`}><rect x={-240} y={-420} width={480} height={140} fill="#C8A060" stroke={INK} strokeWidth={6} /><text y={-330} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill={INK}>HANS</text></g>
      <g transform={`translate(${lerp(1200, 0, easeOut(clamp((t - 20) / 14)))} 0)`}><rect x={-240} y={-420} width={480} height={140} fill="#C8A060" stroke={INK} strokeWidth={6} /><text y={-330} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={56} fill={INK}>KLAUS</text></g></g>
    <Head t={t - 26} text="URMĂTORUL!" c={RED} y={200} s={100} />
  </g>
);
export const C215: S = ({ t }) => (   // "În Brazilia s-a construit un cimitir-bloc": a tall white tower of drawers among palms
  <g>
    <Back id="c215" t={t} top="#3A6AA0" mid="#F0D8A8" hz={860} lx={1600} ly={240} sun ground="#5A6A48" far={<Hills base={860} c="#3A6A4A" seed="c215" />} />
    <g transform="translate(960 880)"><rect x={-300} y={-800} width={600} height={800} fill="#F2EEE8" stroke={INK} strokeWidth={8} />{Array.from({ length: 13 }, (_, i) => <g key={i}><rect x={-300} y={-790 + i * 60} width={600} height={6} fill="#C8C4CC" />{Array.from({ length: 10 }, (_, q) => <rect key={q} x={-280 + q * 58} y={-780 + i * 60} width={44} height={40} fill="#DCD8E0" stroke="#A8A4B0" strokeWidth={2} />)}</g>)}</g>
    {[[300, 1], [1600, 1.2]].map(([x, s], i) => <g key={i} transform={`translate(${x} 880) scale(${s})`}><path d="M 0 0 Q 10 -200 30 -400" stroke="#5A4030" strokeWidth={22} fill="none" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M 30 -400 q ${(k - 2.5) * 70} -30 ${(k - 2.5) * 130} ${40 + Math.abs(k - 2.5) * 20}`} stroke="#2E5A3A" strokeWidth={26} fill="none" strokeLinecap="round" />)}</g>)}
    <Label t={t - 4} x={960} y={110} text="BRAZILIA" s={46} />
  </g>
);
export const C216: S = ({ t }) => (   // "cu peste zece etaje": an elevator panel, the floor number climbing past 10
  <g>
    <Fill c="#2A2A32" />
    <rect x={560} y={140} width={800} height={720} rx={20} fill="#8A8A94" stroke={INK} strokeWidth={8} />
    <rect x={660} y={200} width={600} height={200} rx={10} fill="#0A0A10" />
    <text x={960} y={350} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={150} fill="#FF6A3A">▲ {Math.min(14, 1 + Math.floor(t / 3))}</text>
    {Array.from({ length: 6 }, (_, i) => <g key={i}><circle cx={800 + (i % 2) * 320} cy={500 + Math.floor(i / 2) * 110} r={42} fill={i === 5 ? GOLD : '#D8D8E0'} stroke={INK} strokeWidth={5} /><text x={800 + (i % 2) * 320} y={516 + Math.floor(i / 2) * 110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={INK}>{[2, 4, 6, 8, 10, 14][i]}</text></g>)}
  </g>
);
export const C217: S = ({ t }) => (   // "Iar în Japonia sunt clădiri cu mii de urne": a dark hall of small glowing glass niches
  <g>
    <Fill c="#08080E" />
    {Array.from({ length: 160 }, (_, i) => { const c = i % 20, r = Math.floor(i / 20), on = random(`c217${i}`) < 0.15 + 0.1 * Math.sin(t * 0.1 + i); return <g key={i}><rect x={40 + c * 92} y={60 + r * 100} width={76} height={84} rx={6} fill={on ? '#5A8AFF' : '#1A1E34'} opacity={on ? 0.9 : 1} />{on ? <circle cx={78 + c * 92} cy={102 + r * 100} r={50} fill="#5A8AFF" opacity={0.3} filter="url(#gsB12)" style={scr} /> : null}</g>; })}
    <Label t={t - 4} x={960} y={1000 - 100} text="JAPONIA" s={50} />
  </g>
);
export const C218: S = ({ t }) => (   // "care se luminează când vii în vizită": a visitor taps a card, one niche lights up gold
  <g>
    <Fill c="#08080E" />
    {Array.from({ length: 60 }, (_, i) => <rect key={i} x={260 + (i % 12) * 120} y={80 + Math.floor(i / 12) * 120} width={100} height={100} rx={8} fill="#1A1E34" />)}
    {t > 14 ? <g><rect x={260 + 5 * 120} y={80 + 2 * 120} width={100} height={100} rx={8} fill={GOLD} /><circle cx={260 + 5 * 120 + 50} cy={80 + 2 * 120 + 50} r={160} fill={GOLD} opacity={0.4} filter="url(#gsB24)" style={scr} /></g> : null}
    <Sil x={1360} feet={1000} s={0.9} kind="modern" pose="point" face="happy" t={t} rim="#8AB4FF" flip />
    <g transform="translate(1180 640)"><rect x={-40} y={-26} width={80} height={52} rx={6} fill="#E8DDC4" stroke={INK} strokeWidth={4} />{t > 10 ? <circle r={60 + (t - 10) * 4} fill="none" stroke="#8AB4FF" strokeWidth={4} opacity={Math.max(0, 1 - (t - 10) / 20)} /> : null}</g>
  </g>
);
export const C219: S = ({ t }) => (   // "urna pusă la rădăcina unui copac": an urn in the soil, a sapling growing out of it
  <g>
    <Back id="c219" t={t} top="#3A5070" mid="#E8D0A0" hz={600} lx={1500} ly={260} sun rays ground="#4A3A2A" />
    <rect x={-200} y={600} width={2400} height={60} fill="#3E5A30" />
    <g transform="translate(960 820)"><path d="M -70 0 Q -90 -100 -40 -130 L 40 -130 Q 90 -100 70 0 Z" fill="#C8A070" stroke={INK} strokeWidth={6} /><rect x={-50} y={-150} width={100} height={20} fill="#A8804A" stroke={INK} strokeWidth={4} />
      <path d={`M 0 -150 Q 10 ${-200 - 200 * clamp(t / 40)} 0 ${-230 - 330 * clamp(t / 40)}`} stroke="#5A4030" strokeWidth={8 + 16 * clamp(t / 40)} fill="none" />
      {Array.from({ length: Math.floor(8 * clamp(t / 40)) }, (_, i) => <ellipse key={i} cx={(i % 2 ? 1 : -1) * 40} cy={-260 - i * 40} rx={40} ry={18} fill="#5A9A4A" transform={`rotate(${(i % 2 ? -1 : 1) * 30} ${(i % 2 ? 1 : -1) * 40} ${-260 - i * 40})`} />)}</g>
  </g>
);
export const C220: S = ({ t }) => (   // "Te faci pădure.": time-lapse, a forest spreads across the hill
  <g>
    <Back id="c220" t={t} top="#3A5878" mid="#F0D8A8" hz={760} lx={460} ly={300} sun rays far={<Hills base={720} c="#5A7050" seed="c220" />} ground="#3E5A30" />
    {Array.from({ length: 30 }, (_, i) => { const k = clamp((t - i * 1.2) / 14); return k > 0 ? <Tree key={i} x={80 + random(`c220${i}`) * 1760} base={760 + random(`c220y${i}`) * 260} s={k * (0.5 + random(`c220s${i}`) * 0.6)} c={['#2E5A30', '#3E6A34', '#2A4A2A'][i % 3]} /> : null; })}
    <Head t={t - 20} text="TE FACI PĂDURE" c={GOLD} y={200} s={100} />
  </g>
);
// ---------------------------------------------------------------- recap and sign-off
export const C221: S = ({ t }) => <NV t={t} pose="notes" id="nv221" line="RECAPITULĂM" c={GOLD} tint="#4A3A6A" x={760} />;
/** A recap strip: cards drop in on their spoken words. */
const Recap: React.FC<{ f: number; items: [string, string, number, React.ReactNode][]; bg: string; tilt?: number; sc?: number; deco?: React.ReactNode }> = ({ f, items, bg, tilt = 0, sc = 1.15, deco }) => (
  <g>
    <Fill c={bg} />
    <g opacity={0.35}>{deco}</g>
    {items.map(([title, w, n, g], i) => <g key={i} transform={`translate(${960 + (i - (items.length - 1) / 2) * 600} ${470 + (i % 2 ? 40 : -20) * Math.sign(tilt)}) rotate(${tilt * (i % 2 ? -1 : 1)}) scale(${sc})`}>{since(f, w, n) >= 0 ? <g transform={`scale(${popIn(since(f, w, n), 6)})`}><rect x={-230} y={-260} width={460} height={520} rx={16} fill="#24202E" stroke={P.ochre} strokeWidth={5} /><g transform="translate(0 -40)">{g}</g><text y={200} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={BONE}>{title}</text></g> : null}</g>)}
  </g>
);
export const C222: S = ({ f }) => <Recap f={f} bg="#2A1E18" tilt={-3} deco={<circle cx={960} cy={500} r={520} fill={P.lamp} filter="url(#gsB48)" style={scr} />} items={[['SUB PAT', 'pat', 3, <g><rect x={-150} y={-40} width={300} height={40} fill="#DDB482" /><Skel x={0} y={60} s={0.6} curl /></g>], ['ORAȘUL MORȚILOR', 'orașul', 2, <path d="M -160 100 L 0 -120 L 160 100 Z" fill="#D8B878" stroke={INK} strokeWidth={6} />]]} />;
export const C223: S = ({ f }) => <Recap f={f} bg="#1E2230" tilt={4} deco={<path d="M 860 1100 L 950 0 L 970 0 L 1060 1100 Z" fill="#8A8078" />} items={[['LÂNGĂ DRUM', 'drumului', 0, <g><path d="M -40 120 L -10 -120 L 10 -120 L 40 120 Z" fill="#8A8078" /><Cypress x={-100} base={100} h={200} /><Cypress x={100} base={100} h={200} /></g>], ['LÂNGĂ BISERICĂ', 'biserică', 3, <g transform="translate(0 110)"><Church x={0} base={0} s={0.2} t={0} /></g>]]} />;
export const C224: S = ({ f }) => <Recap f={f} bg="#14141C" tilt={-5} deco={<g>{Array.from({ length: 40 }, (_, i) => <Skull key={i} x={60 + (i % 10) * 200} y={120 + Math.floor(i / 10) * 260} s={1.4} />)}</g>} items={[['CATACOMBE', 'catacombe', 1, <g>{Array.from({ length: 6 }, (_, i) => <Skull key={i} x={-80 + (i % 3) * 80} y={-40 + Math.floor(i / 3) * 90} s={0.8} />)}</g>], ['ÎN PARC', 'parc', 1, <g><Tree x={-60} base={110} s={0.6} /><Tomb x={80} base={110} w={70} h={100} /></g>]]} />;
export const C225: S = ({ f, t }) => <Recap f={f} bg="#1A2232" sc={1.5} deco={<g>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170} y={300 - (i % 3) * 120} width={140} height={900} fill="#2E3A50" />)}</g>} items={[['ETAJUL 10', 'etajul', 0, <g><rect x={-90} y={-140} width={180} height={260} fill="#F2EEE8" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-80} y={-130 + i * 42} width={160} height={4} fill="#A8A4B0" />)}<text y={-160} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill={GOLD}>10</text></g>]]} />;
export const C226: S = ({ t }) => (   // "Nimeni anume.": an inventor's card with a blank silhouette, crossed out
  <g>
    <Fill c="#1A1822" />
    <g transform={`translate(960 470) scale(${popIn(t, 7)})`}><rect x={-330} y={-330} width={660} height={660} rx={20} fill="#E8DDC4" stroke={INK} strokeWidth={8} /><text y={-250} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={46} fill={INK}>INVENTATORUL:</text><circle cy={-60} r={110} fill="#B8AC98" /><path d="M -170 220 Q -150 60 0 60 Q 150 60 170 220 Z" fill="#B8AC98" /><text y={-40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={120} fill="#E8DDC4">?</text></g>
    <XOut t={t - 8} x={960} y={470} r={300} />
    <Head t={t - 16} text="NIMENI ANUME" c={GOLD} y={200} s={90} />
  </g>
);
export const C227: S = ({ t }) => (   // "L-am inventat toți, pas cu pas": a chain of silhouettes from every era holding hands along a hill at dusk
  <g>
    <Back id="c227" t={t} top="#202848" mid="#E89A68" hz={820} lx={960} ly={760} sun rays ground="#1E1820" />
    <path d="M -200 900 Q 960 760 2200 900 L 2200 1200 L -200 1200 Z" fill="#14101A" />
    {(['neo', 'egypt', 'greek', 'roman', 'monk', 'paris', 'victorian', 'peasant', 'modern'] as const).map((k, i) => <Sil key={k} x={160 + i * 200} feet={880 - Math.sin((i / 8) * Math.PI) * 60} s={0.75} kind={k} pose={i % 2 ? 'arms' : 'stand'} face="happy" t={t + i * 6} ph={i} rim="#FFB070" />)}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${218 + i * 200} ${720 - Math.sin(((i + 0.5) / 8) * Math.PI) * 60} L ${302 + i * 200} ${720 - Math.sin(((i + 0.5) / 8) * Math.PI) * 60}`} stroke={SIL} strokeWidth={16} strokeLinecap="round" />)}
  </g>
);
export const C228: S = ({ t }) => (   // "ca să nu uităm pe cine am iubit": a single candle on a grave with fresh flowers, warm
  <g>
    <Fill c="#14101A" />
    <circle cx={960} cy={560} r={560} fill={P.lamp} opacity={0.2} filter="url(#gsB48)" style={scr} />
    <rect x={-200} y={760} width={2400} height={400} fill="#2A2220" />
    <Tomb x={960} base={780} w={360} h={500} c="#6A6474" />
    <Candle x={760} y={820} t={t} s={1.6} />
    {Array.from({ length: 7 }, (_, i) => <g key={i}><path d={`M ${1080 + i * 30} 820 L ${1070 + i * 34} 700`} stroke="#3A6A3A" strokeWidth={5} /><circle cx={1070 + i * 34} cy={690} r={20} fill={['#C8402E', '#E8DDC4', '#E8C84A'][i % 3]} /></g>)}
  </g>
);
export const C229: S = ({ t }) => (   // "Data viitoare când treci pe lângă un cimitir": today, night, a guy with headphones walks past the railings
  <g>
    <Back id="c229" t={t} top="#0E1226" mid="#2E2A46" hz={780} moon stars lx={1600} ly={180} far={<Skyline base={780} c="#1E1C2C" kind="modern" seed="c229" s={0.7} />} />
    {Array.from({ length: 8 }, (_, i) => <Cross key={i} x={160 + i * 240} base={760} h={120} c="#2A2632" />)}
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-100 + i * 54} y={620} width={10} height={260} fill="#14121A" />)}<rect x={-200} y={640} width={2400} height={12} fill="#14121A" />
    <rect x={-200} y={880} width={2400} height={300} fill="#2A2830" />
    <Sil x={lerp(300, 1200, clamp(t / 90))} feet={960} s={1} kind="modern" pose="walk" face="neutral" t={t} rim="#8AB4FF" />
  </g>
);
export const C230: S = ({ t }) => (   // "un dormitor uriaș": the cemetery from above at night, every grave a little bed with a pillow and blanket
  <g>
    <Fill c="#1E2A22" />
    {Array.from({ length: 40 }, (_, i) => <g key={i} transform={`translate(${130 + (i % 10) * 184} ${120 + Math.floor(i / 10) * 230})`}><rect x={-60} y={-90} width={120} height={180} rx={8} fill="#5A3A2A" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-60} rx={44} ry={18} fill="#E8DDC4" /><rect x={-56} y={-30} width={112} height={116} rx={6} fill={['#3A4A7A', '#7A3A4A', '#4A6A4A', '#6A5A8A'][i % 4]} /></g>)}
    <rect x={-200} y={-200} width={2400} height={1500} fill="#0A0E22" opacity={0.35} />
    <circle cx={960} cy={480} r={700} fill="#C8C0F0" opacity={0.1} filter="url(#gsB48)" style={scr} />
    <Head t={t - 4} text="UN DORMITOR URIAȘ" c={GOLD} y={540} s={110} />
  </g>
);
export const C231: S = ({ t }) => (   // "Și să nu-i trezești.": a skeleton under a quilt opens one eye and holds a finger to its mouth: ȘȘȘT
  <g>
    <Fill c="#141828" />
    <circle cx={1500} cy={200} r={300} fill="#E8E4F0" opacity={0.12} filter="url(#gsB48)" style={scr} />
    <g transform="translate(960 640)"><rect x={-600} y={40} width={1200} height={80} fill="#5A3A2A" stroke={INK} strokeWidth={8} /><ellipse cx={-380} cy={10} rx={150} ry={56} fill="#E8DDC4" stroke={INK} strokeWidth={6} /><Skull x={-380} y={-40} s={2.2} /><path d="M -220 -40 Q 200 -110 600 -10 L 600 50 L -240 50 Z" fill="#3A4A7A" stroke={INK} strokeWidth={8} /><path d="M -300 60 L -320 -60 L -330 -120" stroke={BONE} strokeWidth={14} strokeLinecap="round" fill="none" /></g>
    <Head t={t - 6} text="ȘȘȘT!" c={BONE} y={260} s={130} />
  </g>
);
export const C232: S = ({ t }) => <NV t={t} pose="thumbs2" id="nv232" line="E PE BUNE!" c={GOLD} tint="#5A3A2A" x={820} />;
export const C233: S = ({ t }) => (   // "Dă follow": Nea Vasile points at a big FOLLOW button that gets pressed
  <NV t={t} pose="point" id="nv233" x={700} tint="#2A4A6A" extra={<g transform={`translate(1400 460) scale(${t > 20 ? 0.92 : popIn(t, 7)})`}><rect x={-260} y={-90} width={520} height={180} rx={90} fill={t > 20 ? '#8A2A2A' : RED} stroke={INK} strokeWidth={8} /><text y={26} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={t > 20 ? 56 : 80} fill="#FFF">{t > 20 ? '✓ URMĂREȘTI' : 'FOLLOW'}</text></g>} />
);
export const C234: S = ({ t }) => <NV t={t} pose="wave" id="nv234" line="HAI, PA!" c={GOLD} tint="#6A4A2A" x={1180} />;
