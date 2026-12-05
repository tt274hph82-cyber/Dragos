import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import words from "../public/words.json";
import { T } from "./story";

// The 2D layer: one-word captions (key words in yellow), the hero's own view counter at the big moments, LESSON badges,
// the "POST" word, grandma's comment and the master's empty channel. Kept inside the Shorts safe zone (y 280-1250).
const FONT = "MontserratBlack";
const W = words as { w: string; s: number; e: number; who: string }[];
const KEY = new Set(["famous", "mailman", "million", "40", "grandma", "karate", "golden", "soup", "sandwich", "three", "mom", "dance", "two", "dojo", "master", "beard",
  "11", "story", "first", "second", "gone", "shot", "next", "light", "face", "dark", "post", "300", "truck", "town", "zero", "shy", "me", "camera"]);
const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
const pop = (x: number, d = 0.16) => (x <= 0 ? 0 : x >= d ? 1 : 1 + 2.4 * Math.pow(x / d - 1, 3) + 1.4 * Math.pow(x / d - 1, 2));
const stroke = (px: number, c = "#0E0E16") => ({ WebkitTextStroke: `${px}px ${c}`, paintOrder: "stroke fill" as any });
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const Eye: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s * 1.5} height={s} viewBox="0 0 60 40"><ellipse cx={30} cy={20} rx={28} ry={18} fill="#FFF" /><circle cx={30} cy={20} r={10} fill="#12121A" /></svg>
);
const Pill: React.FC<{ n: number; at: number; t: number; big?: boolean }> = ({ n, at, t, big }) => (
  <div style={{ position: "absolute", top: big ? 330 : 360, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(t - at)})` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 20, background: "rgba(14,14,22,0.88)", borderRadius: 80, padding: big ? "18px 44px" : "14px 36px", border: "4px solid rgba(255,255,255,0.25)" }}>
      <Eye s={big ? 60 : 48} /><span style={{ fontSize: big ? 96 : 76, color: "#FFF" }}>{fmt(n)}</span>
    </div>
  </div>
);
const Card: React.FC<{ at: number; t: number; children: React.ReactNode; top?: number; rot?: number }> = ({ at, t, children, top = 380, rot = -2 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(t - at)}) rotate(${rot}deg)` }}>{children}</div>
);

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  let i = -1; for (let k = 0; k < W.length; k++) if (W[k].s <= t + 0.02) i = k;
  const cap = i >= 0 && t < W[i].e + 0.3 ? W[i] : null;
  const capText = cap ? cap.w.replace(/[.,!?]+$/, "") : "";
  const key = KEY.has(clean(capText));

  // the hero's own counter at the moments it matters
  const views = t >= T.threeViews && t < T.mom1 ? { n: 3, at: T.threeViews }
    : t >= T.two && t < T.asked ? { n: 2, at: T.two }
    : t >= T.three2 && t < T.three00 ? { n: 3, at: T.three2 }
    : t >= T.three00 && t < T.truck ? { n: 300, at: T.three00 }
    : t >= T.night && t < T.grandma2 ? { n: 3_000_000 * Math.min(1, (t - T.night) / 1.6) + 300, at: T.night }
    : null;
  const lesson = t >= T.lesson1 && t < T.lesson1 + 2.2 ? [1, T.lesson1] : t >= T.lesson2 && t < T.lesson2 + 2.2 ? [2, T.lesson2] : t >= T.lesson3 && t < T.lesson3 + 2.2 ? [3, T.lesson3] : null;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <style>{`@font-face { font-family: ${FONT}; src: url(${staticFile("fonts/Montserrat-900.woff2")}) format("woff2"); font-weight: 900; }`}</style>
      {t < 2.6 ? (
        <div style={{ position: "absolute", top: 300, left: 60, right: 60, textAlign: "center", transform: `scale(${pop(t, 0.2)}) rotate(-3deg)`, opacity: t > 2.3 ? (2.6 - t) / 0.3 : 1 }}>
          <div style={{ fontSize: 104, lineHeight: 1.0, color: "#FFF", ...stroke(14), textShadow: "10px 10px 0 #0E0E16" }}>EVERYONE HERE</div>
          <div style={{ fontSize: 128, lineHeight: 1.05, color: "#FFD23F", ...stroke(16), textShadow: "10px 10px 0 #0E0E16" }}>IS FAMOUS</div>
        </div>
      ) : null}
      {views ? <Pill n={views.n} at={views.at} t={t} big={views.n > 1000} /> : null}
      {lesson ? (
        <Card at={lesson[1]} t={t} top={330}>
          <div style={{ background: "#C8282E", border: "6px solid #FFF", padding: "10px 40px", fontSize: 84, color: "#FFF", ...stroke(8, "#5A0A0E"), boxShadow: "10px 10px 0 rgba(0,0,0,0.45)" }}>LESSON {lesson[0]}</div>
        </Card>
      ) : null}
      {t >= T.eleven && t < T.problem ? (
        <Card at={T.eleven} t={t} top={360} rot={0}>
          <div style={{ background: "rgba(14,14,22,0.88)", borderRadius: 24, padding: "10px 34px", fontSize: 90, color: "#FFF" }}>0:{String(Math.min(11, Math.floor((t - T.eleven) * 8))).padStart(2, "0")}</div>
        </Card>
      ) : null}
      {t >= T.post && t < T.three2 ? (
        <Card at={T.post} t={t} top={420} rot={-5}>
          <div style={{ fontSize: 210, color: "#FFD23F", ...stroke(18), textShadow: "14px 14px 0 #0E0E16" }}>POST.</div>
        </Card>
      ) : null}
      {t >= T.notBad && t < T.master2 ? (
        <Card at={T.notBad} t={t} top={420} rot={0}>
          <div style={{ background: "#FFF", borderRadius: 34, padding: "22px 34px", display: "flex", gap: 22, alignItems: "center", boxShadow: "0 12px 0 rgba(0,0,0,0.35)", maxWidth: 860 }}>
            <div style={{ width: 96, height: 96, borderRadius: 48, background: "#F28AB8", border: "6px solid #E8E8EC", flexShrink: 0 }} />
            <div style={{ fontFamily: "Arial, sans-serif" }}>
              <div style={{ fontSize: 34, color: "#6A6A78", fontWeight: 700 }}>@grandma_kicks · 40M</div>
              <div style={{ fontSize: 58, color: "#12121A", fontWeight: 800 }}>Not bad, kid. ❤️</div>
            </div>
          </div>
        </Card>
      ) : null}
      {t >= T.zero && t < T.shy - 0.4 ? (
        <Card at={T.zero} t={t} top={360} rot={0}>
          <div style={{ background: "rgba(14,14,22,0.92)", borderRadius: 30, padding: "22px 40px", textAlign: "center", border: "4px solid rgba(255,255,255,0.2)" }}>
            <div style={{ fontSize: 56, color: "#FFF" }}>MASTER OKU</div>
            <div style={{ fontSize: 50, color: "#FF5A5A", fontFamily: "Arial, sans-serif", fontWeight: 800 }}>0 videos · {t >= T.zero + 1.2 ? "0 followers" : "…"}</div>
          </div>
        </Card>
      ) : null}
      {cap ? (
        <div style={{ position: "absolute", top: 1160, left: 70, right: 70, textAlign: "center" }}>
          <span style={{ display: "inline-block", fontSize: 74, color: key ? "#FFD23F" : "#FFFFFF", textTransform: "lowercase", ...stroke(10), textShadow: "0 6px 0 rgba(0,0,0,0.5)", transform: `scale(${0.85 + pop(t - cap.s) * 0.15})` }}>{capText}</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
