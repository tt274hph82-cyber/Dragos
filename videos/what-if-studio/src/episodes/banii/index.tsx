import React from 'react';
import { defineStory, Timeline, StoryWord, ShotProps } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as S from './shots';
import { FxDefs, Atmos } from '../great-stink/shots';
import { SoberDefs, Grade } from '../sober-kit';

// "Cine a inventat banii?": Nea Vasile Short in the v2 sober look. Story shots get the muted grade (filter + haze,
// vignette, dust); Nea Vasile's own stage shots keep their colour.
const shots = Object.fromEntries(Object.entries(S).filter(([k]) => /^B\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const mascot = S.MASCOT_SHOTS.includes(k);
  const Wrapped: React.FC<ShotProps> = (p) => mascot ? <g><FxDefs /><Sh {...p} /></g> : (
    <g><FxDefs /><SoberDefs /><g filter="url(#sober)"><Sh {...p} /></g><Grade t={p.t} /></g>
  );
  return [k, Wrapped];
})) as Record<string, React.FC<any>>;
export const banii = defineStory('Banii', { timeline: timeline as Timeline, shots, words: words as StoryWord[], overlay: Atmos });
