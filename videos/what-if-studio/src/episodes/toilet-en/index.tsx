import React from 'react';
import { defineStory, Timeline, StoryWord, ShotProps } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as S from './shots';
import { FxDefs, Atmos } from '../great-stink/shots';

// "Who invented the toilet?": English 9:16 story Short (2:15), George yt [angry], the new toon silhouettes, the pirate host.
const shots = Object.fromEntries(Object.entries(S).filter(([k]) => /^V\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const Wrapped: React.FC<ShotProps> = (p) => <g><FxDefs /><Sh {...p} /></g>;
  return [k, Wrapped];
})) as Record<string, React.FC<any>>;
export const toiletEn = defineStory('ToiletEn', { timeline: timeline as Timeline, shots, words: words as StoryWord[], overlay: Atmos });
