import React from 'react';
import { random } from 'remotion';
import { defineStory, Timeline, StoryWord, ShotProps } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as A from './shots_a';
import * as B from './shots_b';
import * as C from './shots_c';
import { FxDefs } from '../great-stink/shots';
import { SoberDefs } from '../sober-kit';
import { LGrade } from './kit';

// "Cine a inventat cimitirele?" (long, 16:9, ~9:20): one continuous story, no chapters. 234 unique shots in the sober
// style; Nea Vasile's stage shots stay ungraded, every story shot gets the sober filter and the landscape grade.
const all = { ...A, ...B, ...C } as Record<string, unknown>;
const MASCOT = ['C13', 'C16', 'C27', 'C35', 'C45', 'C58', 'C76', 'C79', 'C91', 'C132', 'C154', 'C173', 'C187', 'C206', 'C221', 'C232', 'C233', 'C234'];
const shots = Object.fromEntries(Object.entries(all).filter(([k]) => /^C\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const W: React.FC<ShotProps> = (p) => MASCOT.includes(k) ? <g><FxDefs /><Sh {...p} /></g>
    : <g><FxDefs /><SoberDefs /><g filter="url(#sober)"><Sh {...p} /></g><LGrade t={p.t} /></g>;
  return [k, W];
})) as Record<string, React.FC<any>>;

const tl = timeline as Timeline;
/** Film look only: vignette, drifting dust and a thin progress bar. No chapter chip. */
const Hud: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs><radialGradient id="cmVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.5} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#cmVig)" />
    {Array.from({ length: 18 }, (_, i) => { const x = (random(`cx${i}`) * 1920 + f * (0.3 + random(`cv${i}`))) % 1920, y = (random(`cy${i}`) * 1080 - f * 0.25 + 1080 * 9) % 1080; return <circle key={i} cx={x} cy={y} r={2 + random(`cr${i}`) * 2} fill="#FFF2D0" opacity={0.12} />; })}
    <rect x={0} y={1074} width={1920} height={6} fill="#000" opacity={0.5} />
    <rect x={0} y={1074} width={1920 * Math.min(1, f / tl.total)} height={6} fill="#E8B04A" />
  </g>
);
export const cimitireLong = defineStory('CimitireLong', { timeline: tl, shots, words: words as StoryWord[], overlay: Hud, landscape: true });
