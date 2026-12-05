import React from 'react';
import { defineStory, Timeline, StoryWord, ShotProps } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as S from './shots';
import { FxDefs, Atmos } from '../great-stink/shots';

// "Who invented ice cream?": 2D remake of the 3D Short in the toilet-en look (George yt, toon silhouettes, rig v2,
// props with physics). Same cut times as ice-cream-3d, so its voice + music + effects mix is reused as the audio.
const shots = Object.fromEntries(Object.entries(S).filter(([k]) => /^V\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const Wrapped: React.FC<ShotProps> = (p) => <g><FxDefs /><Sh {...p} /></g>;
  return [k, Wrapped];
})) as Record<string, React.FC<any>>;
export const iceCreamEn = defineStory('IceCreamEn', { timeline: timeline as Timeline, shots, words: words as StoryWord[], overlay: Atmos });
