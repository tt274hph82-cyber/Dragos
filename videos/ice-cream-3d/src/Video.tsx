import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Scene } from "./Scene";
import { Overlay } from "./Overlay";
import { VIDEO } from "./config";

/** Three.js scene (via @remotion/three) + Remotion overlay, captions and the mixed soundtrack. */
export const Video: React.FC<{ audio: boolean }> = ({ audio }) => (
  <AbsoluteFill style={{ background: "#07090c" }}>
    <Scene />
    <Overlay />
    {audio && VIDEO.narration ? <Audio src={staticFile(VIDEO.narration)} volume={VIDEO.narrationVolume} /> : null}
  </AbsoluteFill>
);
