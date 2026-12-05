import React from "react";
import { AbsoluteFill, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import words from "../public/words.json";
import { T } from "./story";

// The 2D layer: the hook title on frame 0, one-word captions (key words in blood red), name tags on the shadows in the
// square, and a film grain + flicker for the night. Kept inside the Shorts safe zone (y 280-1250).
const FONT = "MontserratBlack";
const W = words as { w: string; s: number; e: number; who: string }[];
const KEY = new Set(["truck", "3:00", "nobody", "song", "slow", "tune", "dog", "barking", "porch", "rules", "window", "driver", "never", "wave", "waved",
  "grady", "stopped", "melted", "gone", "blinds", "parked", "open", "man", "smile", "cone", "me", "didn't", "brother", "both", "wider", "door", "slid",
  "slammed", "hid", "fine", "cereal", "doorstep", "cold", "name", "napkin"]);
const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
const pop = (x: number, d = 0.16) => (x <= 0 ? 0 : x >= d ? 1 : 1 + 2.4 * Math.pow(x / d - 1, 3) + 1.4 * Math.pow(x / d - 1, 2));
const stroke = (px: number, c = "#050508") => ({ WebkitTextStroke: `${px}px ${c}`, paintOrder: "stroke fill" as any });
const Tag: React.FC<{ at: number; t: number; text: string }> = ({ at, t, text }) => (
  <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(t - at)}) rotate(-3deg)` }}>
    <div style={{ background: "#7A1ED8", boxShadow: "0 0 30px rgba(150,90,230,0.5), 8px 8px 0 rgba(0,0,0,0.5)", padding: "10px 34px", fontSize: 66, color: "#FFF", transform: "skewX(-8deg)" }}>{text}</div>
  </div>
);

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  let i = -1; for (let k = 0; k < W.length; k++) if (W[k].s <= t + 0.02) i = k;
  const cap = i >= 0 && t < W[i].e + 0.3 ? W[i] : null;
  const capText = cap ? cap.w.replace(/[.,!?:"…]+/g, "") : "";
  const key = KEY.has(clean(capText));
  const ghost = false;
  const TAGS: [number, number, string][] = [[T.town, T.nobody, "MAPLE STREET"], [T.grady, T.stopped, "MISTER GRADY"], [T.last, T.at3, "LAST NIGHT"],
    [T.at3, T.peek, "3:00 AM"], [T.morning2, T.fine, "THE NEXT MORNING"]];
  const hit = TAGS.find(([a, b]) => t >= a && t < b);
  const tag = hit ? [hit[2], hit[0]] : null;
  const night = t < T.morning2;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <style>{`@font-face { font-family: ${FONT}; src: url(${staticFile("fonts/Montserrat-900.woff2")}) format("woff2"); font-weight: 900; }`}</style>
      {/* night: grain and a candle flicker */}
      {night ? <AbsoluteFill style={{ background: `rgba(0,0,0,${0.04 + random(`fl${f}`) * 0.05})` }} /> : null}
      <AbsoluteFill style={{ opacity: 0.06, backgroundImage: `radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)`, backgroundSize: "3px 3px", backgroundPosition: `${Math.floor(random(`gx${f}`) * 3)}px ${Math.floor(random(`gy${f}`) * 3)}px` }} />
      {t < T.town ? (
        <div style={{ position: "absolute", top: 320, left: 60, right: 60, textAlign: "center", transform: `scale(${pop(t, 0.2)})`, opacity: t > T.town - 0.2 ? (T.town - t) / 0.2 : 1 }}>
          <div style={{ fontSize: 92, lineHeight: 1.05, color: "#FFF", ...stroke(12), textShadow: "0 0 30px rgba(0,0,0,0.9)" }}>NEVER WAVE AT</div>
          <div style={{ fontSize: 84, lineHeight: 1.05, color: "#FF4FD8", ...stroke(12), textShadow: "0 0 40px rgba(255,60,220,0.8)" }}>THE ICE CREAM TRUCK</div>
        </div>
      ) : null}
      {tag ? <Tag at={tag[1] as number} t={t} text={tag[0] as string} /> : null}
      {cap ? (
        <div style={{ position: "absolute", top: 1160, left: 70, right: 70, textAlign: "center" }}>
          <span style={{ display: "inline-block", fontSize: ghost ? 80 : 74, color: ghost ? "#DDE6FF" : key ? "#F08ADE" : "#FFFFFF", textTransform: "lowercase", ...stroke(10),
            textShadow: key ? "0 0 22px rgba(220,110,220,0.6), 0 6px 0 rgba(0,0,0,0.5)" : "0 6px 0 rgba(0,0,0,0.5)", transform: `scale(${0.85 + pop(t - cap.s) * 0.15}) translateX(${ghost ? (random(`j${f}`) - 0.5) * 6 : 0}px)` }}>{capText}</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
