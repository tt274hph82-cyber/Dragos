import React from "react";
import { AbsoluteFill, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import words from "../public/words.json";
import { T } from "./story";

// The 2D layer: the hook title on frame 0, one-word captions (key words in blood red), name tags on the shadows in the
// square, and a film grain + flicker for the night. Kept inside the Shorts safe zone (y 280-1250).
const FONT = "MontserratBlack";
const W = words as { w: string; s: number; e: number; who: string }[];
const KEY = new Set(["snows", "one", "nobody", "footprints", "bell", "follows", "home", "tall", "forty", "40", "empty", "none", "barking", "boots",
  "second", "bare", "huge", "inside", "ran", "locked", "knocks", "mom's", "asleep", "melted", "giant", "around", "window"]);
const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
const pop = (x: number, d = 0.16) => (x <= 0 ? 0 : x >= d ? 1 : 1 + 2.4 * Math.pow(x / d - 1, 3) + 1.4 * Math.pow(x / d - 1, 2));
const stroke = (px: number, c = "#050508") => ({ WebkitTextStroke: `${px}px ${c}`, paintOrder: "stroke fill" as any });
const Tag: React.FC<{ at: number; t: number; text: string }> = ({ at, t, text }) => (
  <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(t - at)}) rotate(-3deg)` }}>
    <div style={{ background: "#B0141E", padding: "10px 34px", fontSize: 66, color: "#FFF", transform: "skewX(-8deg)", boxShadow: "8px 8px 0 rgba(0,0,0,0.5)" }}>{text}</div>
  </div>
);

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  let i = -1; for (let k = 0; k < W.length; k++) if (W[k].s <= t + 0.02) i = k;
  const cap = i >= 0 && t < W[i].e + 0.3 ? W[i] : null;
  const capText = cap ? cap.w.replace(/[.,!?:"…]+/g, "") : "";
  const key = KEY.has(clean(capText));
  const ghost = cap?.who === "thing";
  const TAGS: [number, number, string][] = [[T.vey, T.tall, "MISSUS VEY"], [T.tall, T.forty, "40 YEARS AGO"], [T.harlow, T.morningH, "THE HARLOW BOY"],
    [T.nine, T.sat, "9:00 PM"], [T.hour, T.knocks, "1 HOUR LATER"], [T.melted, T.except, "THE NEXT MORNING"]];
  const hit = TAGS.find(([a, b]) => t >= a && t < b);
  const tag = hit ? [hit[2], hit[0]] : null;
  const night = t >= T.snows && t < T.melted;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <style>{`@font-face { font-family: ${FONT}; src: url(${staticFile("fonts/Montserrat-900.woff2")}) format("woff2"); font-weight: 900; }`}</style>
      {/* night: grain and a candle flicker */}
      {night ? <AbsoluteFill style={{ background: `rgba(0,0,0,${0.04 + random(`fl${f}`) * 0.05})` }} /> : null}
      <AbsoluteFill style={{ opacity: 0.06, backgroundImage: `radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)`, backgroundSize: "3px 3px", backgroundPosition: `${Math.floor(random(`gx${f}`) * 3)}px ${Math.floor(random(`gy${f}`) * 3)}px` }} />
      {t < T.snows ? (
        <div style={{ position: "absolute", top: 320, left: 60, right: 60, textAlign: "center", transform: `scale(${pop(t, 0.2)})`, opacity: t > T.snows - 0.25 ? (T.snows - t) / 0.25 : 1 }}>
          <div style={{ fontSize: 92, lineHeight: 1.05, color: "#FFF", ...stroke(12), textShadow: "0 0 30px rgba(0,0,0,0.9)" }}>NEVER LEAVE</div>
          <div style={{ fontSize: 112, lineHeight: 1.05, color: "#E8202E", ...stroke(14), textShadow: "0 0 40px rgba(232,32,46,0.6)" }}>FOOTPRINTS</div>
        </div>
      ) : null}
      {tag ? <Tag at={tag[1] as number} t={t} text={tag[0] as string} /> : null}
      {cap ? (
        <div style={{ position: "absolute", top: 1160, left: 70, right: 70, textAlign: "center" }}>
          <span style={{ display: "inline-block", fontSize: ghost ? 80 : 74, color: ghost ? "#DDE6FF" : key ? "#FF3040" : "#FFFFFF", textTransform: "lowercase", ...stroke(10),
            textShadow: ghost ? "0 0 24px rgba(200,220,255,0.9)" : "0 6px 0 rgba(0,0,0,0.5)", transform: `scale(${0.85 + pop(t - cap.s) * 0.15}) translateX(${ghost ? (random(`j${f}`) - 0.5) * 6 : 0}px)` }}>{capText}</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
