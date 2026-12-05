import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useVideoConfig } from "remotion";
import { Scene } from "./Scene";
import { Overlay } from "./Overlay";
import { VIDEO } from "./config";

/** Three.js scene (via @remotion/three) + Remotion captions and audio. */
export const Video: React.FC<{ captions: boolean }> = ({ captions }) => {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#07090c" }}>
      <Scene />
      {/* cinematic vignette */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(40,60,110,0.18) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 70%, rgba(10,14,30,0.35) 100%)", mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,214,170,0.06) 0%, rgba(0,0,0,0) 55%)", mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 100%)" }} />
      <Overlay />
      {VIDEO.music && (
        <Audio
          src={staticFile(VIDEO.music)}
          volume={(f) => interpolate(f, [0, fps, durationInFrames - 2 * fps, durationInFrames], [0, VIDEO.musicVolume, VIDEO.musicVolume, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      )}
      {VIDEO.narration && <Audio src={staticFile(VIDEO.narration)} volume={VIDEO.narrationVolume} />}
    </AbsoluteFill>
  );
};
