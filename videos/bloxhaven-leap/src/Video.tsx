import React, { useState } from "react";
import { AbsoluteFill, continueRender, delayRender, random, staticFile, useCurrentFrame } from "remotion";
import { Scene } from "./Scene";

/** Loads the panel font before the 3D scene draws its canvas textures, then adds the finish: vignette and a light grain. */
export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => {
    const h = delayRender("font");
    new FontFace("MontserratBlack", `url(${staticFile("fonts/Montserrat-900.woff2")})`, { weight: "900" }).load()
      .then((ff) => { (document.fonts as any).add(ff); setReady(true); continueRender(h); })
      .catch(() => { setReady(true); continueRender(h); });
    return h;
  });
  void handle;
  return (
    <AbsoluteFill style={{ background: "#2a1c3a" }}>
      {ready ? <Scene /> : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 60% at 50% 45%, transparent 55%, rgba(20,8,30,0.55) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.035, backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)", backgroundSize: "3px 3px",
        backgroundPosition: `${Math.floor(random(`gx${f}`) * 3)}px ${Math.floor(random(`gy${f}`) * 3)}px` }} />
    </AbsoluteFill>
  );
};
