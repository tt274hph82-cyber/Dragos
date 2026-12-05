import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { VIDEO } from "./config";
import { TOTAL } from "./story";

export const RemotionRoot: React.FC = () => (
  <Composition id="FamousTown" component={Video} durationInFrames={Math.ceil(TOTAL * VIDEO.fps)} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} defaultProps={{ captions: true }} />
);
