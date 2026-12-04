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

// "Who invented the toilet?" (English, 16:9, ~8:37): one continuous story, no chapters, 257 unique shots in the sober
// style. The pirate's cabin shots stay ungraded (his eye blinks, the patch never moves); every story shot gets the
// sober filter and the landscape grade.
const all = { ...A, ...B, ...C } as Record<string, unknown>;
const MASCOT = ['T14', 'T15', 'T17', 'T36', 'T39', 'T62', 'T86', 'T88', 'T105', 'T108', 'T122', 'T124', 'T140', 'T142', 'T166', 'T168', 'T206', 'T230', 'T232', 'T247', 'T255', 'T256', 'T257'];
const shots = Object.fromEntries(Object.entries(all).filter(([k]) => /^T\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const W: React.FC<ShotProps> = (p) => MASCOT.includes(k) ? <g><FxDefs /><Sh {...p} /></g>
    : <g><FxDefs /><SoberDefs /><g filter="url(#sober)"><Sh {...p} /></g><LGrade t={p.t} /></g>;
  return [k, W];
})) as Record<string, React.FC<any>>;

const tl = timeline as Timeline;
/** Film look only: vignette, drifting dust and a thin gold progress bar. */
const Hud: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs><radialGradient id="tlVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.5} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#tlVig)" />
    {Array.from({ length: 18 }, (_, i) => { const x = (random(`tx${i}`) * 1920 + f * (0.3 + random(`tv${i}`))) % 1920, y = (random(`ty${i}`) * 1080 - f * 0.25 + 1080 * 9) % 1080; return <circle key={i} cx={x} cy={y} r={2 + random(`tr${i}`) * 2} fill="#FFF2D0" opacity={0.12} />; })}
    <rect x={0} y={1074} width={1920} height={6} fill="#000" opacity={0.5} />
    <rect x={0} y={1074} width={1920 * Math.min(1, f / tl.total)} height={6} fill="#E8B04A" />
  </g>
);
export const toiletLong = defineStory('ToiletLong', { timeline: tl, shots, words: words as StoryWord[], overlay: Hud, landscape: true });
