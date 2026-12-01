import React from 'react';
import { random } from 'remotion';
import { defineStory, Timeline, StoryWord, ShotProps, FONT } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as A from './shots_a';
import * as B from './shots_b';
import { FxDefs } from '../great-stink/shots';

// "Caritas" (1992-1994): the 9-minute 16:9 documentary version of the Short. 180 unique shots, 8 chapters, the mascot
// Nea Vasile on his neon stage, narrator George yt [angry]. Every shot mounts the shared blur/glow filters.
const all = { ...A, ...B } as Record<string, unknown>;
const shots = Object.fromEntries(Object.entries(all).filter(([k]) => /^L\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const Wrapped: React.FC<ShotProps> = (p) => <g><FxDefs /><Sh {...p} /></g>;
  return [k, Wrapped];
})) as Record<string, React.FC<any>>;

const tl = timeline as Timeline;
const CH = ['', 'ROMÂNIA, 1992', 'CUM A ÎNCEPUT', 'NEBUNIA', 'AVERTISMENTELE', 'PIRAMIDA', 'PRĂBUȘIREA', 'CE A URMAT', 'AZI'];
const CH_SHOT = ['L14', 'L29', 'L55', 'L86', 'L97', 'L114', 'L139', 'L157'];
const chStart = CH_SHOT.map((s) => (tl.segments.find((g) => g.shot === s) as any)?.a ?? 1e9);
/** The film look and the long-form HUD: grade, vignette, grain, a progress bar and the current chapter chip. */
const Hud: React.FC<{ f: number }> = ({ f }) => {
  const ch = chStart.filter((a) => f >= a).length;
  return (
    <g>
      <defs><radialGradient id="clVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></radialGradient></defs>
      <rect width={1920} height={1080} fill="url(#clVig)" />
      {Array.from({ length: 22 }, (_, i) => { const x = (random(`hx${i}`) * 1920 + f * (0.4 + random(`hv${i}`))) % 1920, y = (random(`hy${i}`) * 1080 - f * 0.3 + 1080 * 9) % 1080; return <circle key={i} cx={x} cy={y} r={2 + random(`hr${i}`) * 2} fill="#FFF2D0" opacity={0.15} />; })}
      <rect x={0} y={1072} width={1920} height={8} fill="#000" opacity={0.5} />
      <rect x={0} y={1072} width={1920 * Math.min(1, f / tl.total)} height={8} fill="#FFD23F" />
      {ch > 0 ? <g transform="translate(40 40)"><rect width={CH[ch].length * 20 + 110} height={54} rx={27} fill="#140A12" opacity={0.75} stroke="#FFD23F" strokeWidth={3} /><text x={24} y={37} fontFamily={FONT.title} fontWeight={800} fontSize={28} fill="#FFD23F">{ch}</text><text x={58} y={37} fontFamily={FONT.title} fontWeight={800} fontSize={26} fill="#FFF">{CH[ch]}</text></g> : null}
    </g>
  );
};
export const caritasLong = defineStory('CaritasLong', { timeline: tl, shots, words: words as StoryWord[], overlay: Hud, landscape: true });
