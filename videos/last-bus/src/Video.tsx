import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Scene } from "./Scene";
import { Overlay } from "./Overlay";
import { VIDEO } from "./config";
import { SHOTS, shotAt } from "./story";

/** Three.js scene (via @remotion/three) + a steel-blue fog grade (sepia for the crash thirty years ago) + captions and audio. */
export const Video: React.FC<{ captions: boolean }> = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const mood = SHOTS[shotAt(f / fps)].mood;
  const past = mood === "past";
  const day = mood === "morning";
  return (
    <AbsoluteFill style={{ background: "#0A0E14" }}>
      <AbsoluteFill style={{ filter: past ? "sepia(0.85) contrast(1.05) brightness(0.95)" : day ? "saturate(1.05)" : "saturate(0.88) contrast(1.02)" }}><Scene /></AbsoluteFill>
      {past ? null : <>
        {/* steel-blue fog grade with a warm amber lift from the lights */}
        <AbsoluteFill style={{ background: day ? "rgba(255,220,150,0.05)" : "rgba(90,140,200,0.06)", mixBlendMode: "screen" }} />
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(60,100,150,${day ? 0.04 : 0.12}) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 62%, rgba(220,150,70,${day ? 0.05 : 0.08}) 100%)`, mixBlendMode: "screen" }} />
        {day ? null : <AbsoluteFill style={{ background: "rgba(30,50,80,0.12)", mixBlendMode: "multiply" }} />}
      </>}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, ${past ? "rgba(20,12,6,0.65)" : "rgba(4,10,20,0.7)"} 100%)` }} />
      <Overlay />
      {VIDEO.narration && <Audio src={staticFile(VIDEO.narration)} volume={VIDEO.narrationVolume} />}
    </AbsoluteFill>
  );
};
