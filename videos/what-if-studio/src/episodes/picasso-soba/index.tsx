import React from 'react';
import { defineStory, Timeline, StoryWord, ShotProps } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as S from './shots';
import { FxDefs, Atmos } from '../great-stink/shots';

// "Picasso în sobă": a Romanian story Short (Rotterdam 2012 -> Carcaliu 2013) in the style of the user's BNR-heist
// reference; narrator George yt [angry]. Every shot mounts the shared blur/glow filters; Atmos lays the film look.
const shots = Object.fromEntries(Object.entries(S).filter(([k]) => /^S\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const Wrapped: React.FC<ShotProps> = (p) => <g><FxDefs /><Sh {...p} /></g>;
  return [k, Wrapped];
})) as Record<string, React.FC<any>>;
export const picassoSoba = defineStory('PicassoSoba', { timeline: timeline as Timeline, shots, words: words as StoryWord[], overlay: Atmos });
