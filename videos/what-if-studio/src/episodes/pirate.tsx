import React from 'react';
import { delayRender, continueRender, staticFile, random } from 'remotion';
import { clamp, easeOut } from '../engine';
import eyes from '../../public/mascot-en/eyes.json';

// The English channel's mascot: an old pirate storyteller (the user's Nano Banana sheets in public/mascot-en/src/,
// cut by scripts/cut_mascot.py --rows 3). Only the eyepatch poses are used (the others are in public/mascot-en/nopatch/).
// He rises in over 7 frames, breathes, sways a little and blinks his free eye (the patch never moves): an eyelid of
// his skin colour slides down over the eye for 4 frames every 2-4 s, sometimes twice. Eye boxes: public/mascot-en/eyes.json.

export type PiratePose = 'front' | 'three_q' | 'side' | 'back' | 'point' | 'arms_crossed' | 'facepalm' | 'sitting' | 'thumbs' | 'spyglass'
  | 'neutral' | 'yell' | 'disgust' | 'smug' | 'think' | 'scheming';
const PX: Record<PiratePose, [number, number]> = {
  front: [479, 709], three_q: [428, 715], side: [284, 709], back: [479, 703], point: [424, 482], arms_crossed: [237, 494],
  facepalm: [303, 461], sitting: [360, 525], thumbs: [323, 498], spyglass: [361, 504],
  neutral: [428, 450], yell: [429, 461], disgust: [482, 451], smug: [425, 456], think: [438, 465], scheming: [486, 469],
};
export const PIRATE_BUSTS: PiratePose[] = ['neutral', 'yell', 'disgust', 'smug', 'think', 'scheming'];
type Eye = { x: number; y: number; rx: number; ry: number; skin: string };
const EYES = eyes as unknown as Record<string, { eye: Eye }>;

if (typeof window !== 'undefined' && !(window as any).__pirateLoaded) {
  (window as any).__pirateLoaded = true;
  const h = delayRender('pirate sprites');
  Promise.all(Object.keys(PX).map((k) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = staticFile(`mascot-en/${k}.png`); })))
    .then(() => continueRender(h));
}

/** How closed the eye is (0 open, 1 shut) at frame t: deterministic blinks every 60-120 frames, some doubled. */
export const blink = (t: number, seed = 'pb') => {
  let at = 18 + random(`${seed}0`) * 30, k = 0;
  while (at < t + 10 && k < 400) {
    const d = t - at;
    if (d >= 0 && d < 5) return [0.5, 1, 1, 0.6, 0.2][d | 0];
    if (random(`${seed}d${k}`) < 0.22) { const d2 = t - at - 9; if (d2 >= 0 && d2 < 5) return [0.5, 1, 1, 0.6, 0.2][d2 | 0]; }
    at += 60 + random(`${seed}${++k}`) * 60;
  }
  return 0;
};

/** The pirate at (x, bottom), `height` px tall. */
export const Pirate: React.FC<{ pose: PiratePose; x?: number; bottom?: number; height?: number; t: number; flip?: boolean; enter?: boolean; shake?: number; rim?: string; id?: string }> = ({ pose, x = 960, bottom = 1000, height, t, flip, enter = true, shake = 0, rim = '#FFB45A', id = 'pr' }) => {
  const bust = PIRATE_BUSTS.includes(pose);
  const hh = height ?? (bust ? 760 : 860);
  const [pw, ph] = PX[pose];
  const w = (pw / ph) * hh;
  const k = enter ? clamp(t / 7) : 1;
  const rise = (1 - easeOut(k)) * 70;
  const breathe = 1 + 0.012 * Math.sin(t * 0.12);
  const sway = Math.sin(t * 0.05) * 1.2;
  const jx = shake ? (random(`px${Math.floor(t)}`) - 0.5) * shake : 0, jy = shake ? (random(`py${Math.floor(t)}`) - 0.5) * shake : 0;
  const e = EYES[pose]?.eye, c = e ? blink(t, `${id}${pose}`) : 0;
  const ex = e ? -w / 2 + e.x * w : 0, ey = e ? -hh + e.y * hh : 0, erx = e ? e.rx * w * 1.15 : 0, ery = e ? e.ry * hh * 1.35 : 0;
  const lid = ey - ery + 2 * ery * c;
  const cid = `${id}${pose}eye`;
  return (
    <g opacity={k} transform={`translate(${x + jx} ${bottom + rise + jy}) rotate(${sway}) scale(${flip ? -1 : 1} ${breathe})`}>
      <defs>
        <filter id={`${id}rim`} x="-20%" y="-10%" width="140%" height="120%">
          <feMorphology in="SourceAlpha" operator="dilate" radius={3} result="fat" />
          <feFlood floodColor={rim} result="c" />
          <feComposite in="c" in2="fat" operator="in" result="r" />
          <feGaussianBlur in="r" stdDeviation={9} result="glow" />
          <feMerge><feMergeNode in="glow" /><feMergeNode in="r" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        {e ? <clipPath id={cid}><ellipse cx={ex} cy={ey} rx={erx} ry={ery} /></clipPath> : null}
      </defs>
      <g style={{ filter: 'drop-shadow(0 14px 22px rgba(0,0,0,0.55))' }}>
        <g filter={`url(#${id}rim)`}>
          <image href={staticFile(`mascot-en/${pose}.png`)} x={-w / 2} y={-hh} width={w} height={hh} />
          {e && c > 0 ? <g clipPath={`url(#${cid})`}>
            <rect x={ex - erx - 2} y={ey - ery - 2} width={erx * 2 + 4} height={lid - (ey - ery) + 2} fill={e.skin} />
            <path d={`M ${ex - erx} ${lid - ery * 0.25} Q ${ex} ${lid + ery * 0.35} ${ex + erx} ${lid - ery * 0.25}`} stroke="#3A2218" strokeWidth={Math.max(2, ery * 0.28)} fill="none" strokeLinecap="round" />
          </g> : null}
        </g>
      </g>
    </g>
  );
};

/** His stage: a captain's cabin at night. Plank walls, a round porthole with the moon and the sea, a swinging
 *  lantern, a chart on the wall, a wooden floor; `v` picks one of four set-ups so no two visits look the same. */
export const Cabin: React.FC<{ t: number; id: string; v?: number; spotX?: number }> = ({ t, id, v = 0, spotX = 960 }) => {
  const sw = Math.sin(t * 0.06) * 6, lx = [1500, 380, 1560, 420][v % 4], px = [420, 1500, 300, 1480][v % 4];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24160F" /><stop offset="0.7" stopColor="#3A2418" /><stop offset="1" stopColor="#1A0F0A" /></linearGradient>
        <radialGradient id={`${id}l`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFB45A" stopOpacity={0.55} /><stop offset="1" stopColor="#FFB45A" stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}s`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFC870" stopOpacity={0.45} /><stop offset="1" stopColor="#FFC870" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-400} y={-400} width={2720} height={1880} fill={`url(#${id}w)`} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-200} y={-60 + i * 62} width={2400} height={4} fill="#120A06" opacity={0.7} />)}
      {Array.from({ length: 40 }, (_, i) => <rect key={i} x={(random(`${id}n${i}`) * 2200 - 140) | 0} y={-60 + Math.floor(random(`${id}m${i}`) * 15) * 62 + 2} width={4} height={58} fill="#120A06" opacity={0.5} />)}
      {[200, 1720].map((x, i) => <rect key={i} x={x - 30} y={-100} width={60} height={1000} fill="#2A1A10" stroke="#120A06" strokeWidth={6} />)}
      <g transform={`translate(${px} 330)`}>
        <circle r={150} fill="#4A3A2A" stroke="#120A06" strokeWidth={10} />
        <circle r={124} fill="#16243A" />
        <circle cx={40} cy={-40} r={34} fill="#F2EEDC" /><circle cx={40} cy={-40} r={90} fill="#F2EEDC" opacity={0.15} />
        <path d={`M -124 ${30 + Math.sin(t * 0.08) * 8} Q -60 ${10 + Math.sin(t * 0.08 + 1) * 8} 0 ${30 + Math.sin(t * 0.08) * 8} T 124 ${30 + Math.sin(t * 0.08) * 8} L 124 130 L -124 130 Z`} fill="#0E1A2C" />
        <circle r={124} fill="none" stroke="#C8A060" strokeWidth={14} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <circle key={k} cx={Math.cos(k * 0.785) * 137} cy={Math.sin(k * 0.785) * 137} r={6} fill="#E8C070" />)}
      </g>
      {v % 2 === 0 ? <g transform={`translate(${(lx + px) / 2 + 40} 300) rotate(-3)`}>
        <rect x={-170} y={-120} width={340} height={240} fill="#D8C090" stroke="#5A3A20" strokeWidth={6} />
        <path d="M -120 40 Q -60 -60 10 0 T 130 -40" stroke="#8A3A20" strokeWidth={5} fill="none" strokeDasharray="14 10" /><path d="M 112 -58 l 26 26 m 0 -26 l -26 26" stroke="#C8402E" strokeWidth={8} />
      </g> : <g transform={`translate(${(lx + px) / 2 + 40} 330)`}>
        {[-1, 1].map((s) => <path key={s} d={`M ${s * 20} 0 L ${s * 120} 0`} stroke="#5A3A20" strokeWidth={14} />)}
        <circle r={110} fill="none" stroke="#6A4428" strokeWidth={22} /><circle r={30} fill="#6A4428" />
        {Array.from({ length: 8 }, (_, k) => <line key={k} x1={0} y1={0} x2={Math.cos(k * 0.785 + t * 0.002) * 150} y2={Math.sin(k * 0.785 + t * 0.002) * 150} stroke="#6A4428" strokeWidth={14} strokeLinecap="round" />)}
      </g>}
      <g transform={`translate(${lx} 0) rotate(${sw})`}>
        <line x1={0} y1={0} x2={0} y2={250} stroke="#2A1A10" strokeWidth={6} />
        <circle cy={330} r={260} fill={`url(#${id}l)`} />
        <path d="M -44 250 L 44 250 L 54 300 L 40 400 L -40 400 L -54 300 Z" fill="#FFC870" opacity={0.85} stroke="#2A1A10" strokeWidth={8} />
        <path d="M -54 250 L 54 250 M -54 400 L 54 400 M 0 250 L 0 400" stroke="#2A1A10" strokeWidth={8} />
        <path d={`M 0 ${300 + Math.sin(t * 0.7) * 3} Q 14 330 0 350 Q -14 330 0 ${300 + Math.sin(t * 0.7) * 3} Z`} fill="#FFF0B0" />
      </g>
      <rect x={-400} y={880} width={2720} height={600} fill="#2E1C12" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${spotX + (i - 11) * 90} 880 L ${spotX + (i - 11) * 300} 1400`} stroke="#160C08" strokeWidth={5} opacity={0.7} />)}
      <ellipse cx={spotX} cy={910} rx={460} ry={80} fill={`url(#${id}s)`} />
      {v === 3 ? <g transform="translate(1660 880)"><path d="M -90 0 L -100 -190 L 100 -190 L 90 0 Z" fill="#5A3A22" stroke="#120A06" strokeWidth={6} />{[-150, -70].map((k) => <rect key={k} x={-104} y={k} width={208} height={14} fill="#2A1A10" />)}</g> : null}
    </g>
  );
};
