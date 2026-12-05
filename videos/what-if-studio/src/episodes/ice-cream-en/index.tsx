import React from 'react';
import { defineStory, Timeline, StoryWord, ShotProps } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as S from './shots';
import { FxDefs, Atmos } from '../great-stink/shots';

// "Who invented ice cream?": 2D remake of the 3D Short in the toilet-en look (George yt, toon silhouettes, rig v2,
// props with physics). Same cut times as ice-cream-3d, so its voice + music + effects mix is reused as the audio.
// The doctor reference's palette: dark teal-green shadows, navy at the bottom, warm amber/cream highlights,
// muted saturation (only gold, red and the key object keep their colour).
const Grade: React.FC = () => (
  <defs>
    <filter id="docGrade" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="saturate" values="0.72" />
      <feComponentTransfer>
        <feFuncR type="table" tableValues="0.03 0.10 0.27 0.56 0.92" />
        <feFuncG type="table" tableValues="0.06 0.16 0.32 0.55 0.86" />
        <feFuncB type="table" tableValues="0.09 0.17 0.28 0.45 0.72" />
      </feComponentTransfer>
    </filter>
    <linearGradient id="docFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0B1424" stopOpacity={0} /><stop offset="0.45" stopColor="#0B1424" stopOpacity={0.7} /><stop offset="1" stopColor="#070C18" stopOpacity={0.95} />
    </linearGradient>
  </defs>
);
const shots = Object.fromEntries(Object.entries(S).filter(([k]) => /^V\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const Wrapped: React.FC<ShotProps> = (p) => (
    <g><FxDefs /><Grade />
      <g filter="url(#docGrade)"><Sh {...p} /></g>
      <rect x={-300} y={1250} width={1680} height={900} fill="url(#docFloor)" />
    </g>
  );
  return [k, Wrapped];
})) as Record<string, React.FC<any>>;
export const iceCreamEn = defineStory('IceCreamEn', { timeline: timeline as Timeline, shots, words: words as StoryWord[], overlay: Atmos });
