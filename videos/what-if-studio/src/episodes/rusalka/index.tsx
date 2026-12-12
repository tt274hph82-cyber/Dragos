import React from 'react';
import { AbsoluteFill } from 'remotion';
import { defineStory, Timeline, StoryWord, ShotProps } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as S from './shots';
import { FxDefs } from '../great-stink/shots';

// "Wormwood or parsley?" (Rule Tales #1, the Slavic rusalka): flat vector storybook Short, native 9:16.
const shots = Object.fromEntries(Object.entries(S).filter(([k]) => /^S\d+$/.test(k)).map(([k, Shot]) => {
  const Sh = Shot as React.FC<ShotProps>;
  const Wrapped: React.FC<ShotProps> = (p) => <g><FxDefs /><Sh {...p} /></g>;
  return [k, Wrapped];
})) as Record<string, React.FC<any>>;

// Captions like the reference account: white Montserrat with a dark outline, the phrase builds word by word,
// key words in warm yellow; top of frame by default, mid-frame where the top holds the subject.
const KEY = new Set(['wormwood', 'parsley', 'rusalka', 'mila', 'petya', 'warm', 'laughing', 'laugh', 'laughs', 'darling', 'cold', 'breathe', 'drowning', 'nettles', 'shrieked', 'stone', 'alive', 'never', 'always', 'nobody', 'june', 'bitter']);
const MID: [number, number][] = [[3.1, 6.5], [12.4, 15.2], [24.8, 27.2], [57.6, 64.1], [85.9, 87.0], [88.5, 90.7]];
const W2 = words as StoryWord[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z']/g, '');
const chunks: StoryWord[][] = [];
W2.forEach((w, i) => {
  const prev = W2[i - 1], cur = chunks[chunks.length - 1];
  if (!cur || cur.length >= 4 || (prev && (w.s - prev.e > 0.32 || /[.?!]/.test((prev as any).p ?? '')))) chunks.push([w]); else cur.push(w);
});
const Caps: React.FC<{ f: number }> = ({ f }) => {
  const s = f / 30;
  const c = chunks.find((ch, i) => s >= ch[0].s - 0.05 && s < (chunks[i + 1]?.[0].s ?? 999) - 0.05 && s < ch[ch.length - 1].e + 0.7);
  if (!c) return null;
  const mid = MID.some(([a, b]) => s >= a && s < b);
  return (
    <div style={{ position: 'absolute', left: 110, width: 820, top: mid ? 620 : 300, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 800, fontSize: 66, lineHeight: 1.12, letterSpacing: -0.5 }}>
      {c.map((w, i) => {
        const on = s >= w.s - 0.03, k = Math.min(1, Math.max(0, (s - w.s) / 0.12));
        return <span key={i} style={{ display: 'inline-block', margin: '0 9px', opacity: on ? 1 : 0, transform: `translateY(${(1 - k) * 10}px) scale(${0.92 + 0.08 * k})`,
          color: KEY.has(norm(w.w)) ? '#FFC83D' : '#FFFFFF', WebkitTextStroke: '11px #1A1230', paintOrder: 'stroke fill', textShadow: '0 6px 14px rgba(10,6,30,0.45)' }}>{w.w}{(w as any).p ?? ''}</span>;
      })}
    </div>
  );
};
// the engine draws the overlay inside an <svg>, so the HTML goes in a foreignObject
const Overlay: React.FC<{ f: number }> = ({ f }) => (
  <foreignObject x={0} y={0} width={1080} height={1920}>
    <div style={{ position: 'relative', width: 1080, height: 1920 }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(14,8,30,0.45) 100%)' }} />
      <Caps f={f} />
    </div>
  </foreignObject>
);
export const rusalka = defineStory('Rusalka', { timeline: timeline as Timeline, shots, words: W2, captions: false, overlay: Overlay });
