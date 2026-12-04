import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { VIDEO } from "./config";

export const RemotionRoot: React.FC = () => (
  <Composition id="IceCream3D" component={Video} durationInFrames={Math.round(VIDEO.durationSeconds * VIDEO.fps)} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} defaultProps={{ audio: true }} />
);
