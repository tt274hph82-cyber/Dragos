import React from 'react';
import { random } from 'remotion';
import { defineStory, Timeline, StoryWord, ShotProps } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as A from './s1';
import * as B from './s2';
import * as C from './s3';
import * as D from './s4';
import * as E from './s5';
import * as F from './s6';
import * as G from './s7';
import * as H from './s8';
import { FxDefs } from '../great-stink/shots';
import { LGrade, PINK } from './kit';

// "Who invented chewing gum?" (English, 16:9, ~14:30): the long version of gum-en, no mascot, 388 unique shots with
// rigged silhouettes that walk, bend, sit and gesture with planted feet. Every shot gets the blur filters and the grade.
const all = { ...A, ...B, ...C, ...D, ...E, ...F, ...G, ...H } as Record<string, unknown>;
const shots = Object.fromEntries(Object.entries(all).filter(([k]) => /^G\d+[a-z]?$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const W: React.FC<ShotProps> = (p) => <g><FxDefs /><Sh {...p} /><LGrade t={p.t} /></g>;
  return [k, W];
})) as Record<string, React.FC<any>>;

const tl = timeline as Timeline;
/** Film look: drifting dust and a thin pink progress bar. */
const Hud: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {Array.from({ length: 16 }, (_, i) => { const x = (random(`gx${i}`) * 1920 + f * (0.3 + random(`gv${i}`))) % 1920, y = (random(`gy${i}`) * 1080 - f * 0.25 + 1080 * 9) % 1080; return <circle key={i} cx={x} cy={y} r={2 + random(`gr${i}`) * 2} fill="#FFF2D0" opacity={0.1} />; })}
    <rect x={0} y={1074} width={1920} height={6} fill="#000" opacity={0.5} />
    <rect x={0} y={1074} width={1920 * Math.min(1, f / tl.total)} height={6} fill={PINK} />
  </g>
);
export const gumLong = defineStory('GumLong', { timeline: tl, shots, words: words as StoryWord[], overlay: Hud, landscape: true });
