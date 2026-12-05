import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Scene } from "./Scene";
import { Overlay } from "./Overlay";
import { VIDEO } from "./config";
import { SHOTS, shotAt } from "./story";

/** Three.js scene (via @remotion/three) + a neon-violet grade (sepia for the Grady flashback) + captions and audio. */
export const Video: React.FC<{ captions: boolean }> = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const mood = SHOTS[shotAt(f / fps)].mood;
  const past = mood === "past" || mood === "pastday";
  const day = mood === "morning";
  return (
    <AbsoluteFill style={{ background: "#0B0414" }}>
      <AbsoluteFill style={{ filter: past ? "sepia(0.85) contrast(1.05) brightness(0.95)" : day ? "saturate(1.05)" : "saturate(0.88) contrast(1.02)" }}><Scene /></AbsoluteFill>
      {past ? null : <>
        {/* neon violet grade: tinted shadows, a magenta glow from below, violet top */}
        <AbsoluteFill style={{ background: day ? "rgba(170,120,255,0.06)" : "rgba(110,60,220,0.08)", mixBlendMode: "screen" }} />
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(90,40,180,${day ? 0.08 : 0.16}) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 62%, rgba(200,70,190,${day ? 0.04 : 0.08}) 100%)`, mixBlendMode: "screen" }} />
        <AbsoluteFill style={{ background: "rgba(70,40,130,0.12)", mixBlendMode: "multiply" }} />
      </>}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, ${past ? "rgba(20,12,6,0.65)" : "rgba(20,0,40,0.7)"} 100%)` }} />
      <Overlay />
      {VIDEO.narration && <Audio src={staticFile(VIDEO.narration)} volume={VIDEO.narrationVolume} />}
    </AbsoluteFill>
  );
};
