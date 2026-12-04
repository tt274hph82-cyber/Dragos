import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig, random } from "remotion";
import { W, wt, FLASH, SHOTS, END } from "./story";
import { back, clamp } from "./kit";

// The 2D layer over the 3D film: big pop words (hook, places, years, numbers), karaoke captions (2-3 words, the spoken
// word yellow and a bit bigger, over a dark band at y = 1200), white flashes at each new part, a FOLLOW button,
// vignette and grain. Everything sits inside the Shorts safe zone (280-1250 px).
const FONT = "MontserratBlack";
type Tx = { a: number; b: number; t: string; c?: string; y?: number; s?: number; box?: string; rot?: number };
const nx = (i: number) => (i + 1 < SHOTS.length ? SHOTS[i + 1].at : END);
const cut = (at: number) => { const i = SHOTS.findIndex((s) => Math.abs(s.at - at) < 1e-3); return i >= 0 ? nx(i) : at + 2; };
const T_ = (word: string, n = 1, txt: Partial<Tx> & { t: string }, until?: number): Tx => { const a = wt(word, n); return { a, b: until ?? cut(SHOTS.reduce((m, s) => (s.at <= a + 1e-3 ? s.at : m), 0)), ...txt }; };
const Y = "#FFD23F", R = "#FF4A3A", B = "#7AD8FF", P = "#FF9AC8";
const TEXTS: Tx[] = [
  { a: 0, b: wt("hot"), t: "ICE CREAM", c: Y, y: 400, s: 150, rot: -3 },
  { a: 0, b: wt("hot"), t: "IN THE DESERT?!", y: 560, s: 92, rot: -3 },
  T_("hot", 1, { t: "45°C", c: R, y: 470, s: 210 }),
  T_("fridge,", 1, { t: "NO FRIDGE", y: 420, s: 104, box: R, rot: -4 }),
  T_("power,", 1, { t: "NO POWER", y: 570, s: 104, box: R, rot: 3 }),
  T_("summer.", 1, { t: "IN SUMMER!", c: Y, y: 430, s: 120, rot: -3 }),
  T_("yakhchals.", 1, { t: "YAKHCHAL", c: Y, y: 430, s: 124 }),
  T_("yakhchals.", 1, { t: "THE ICE HOUSE", y: 560, s: 60, box: "#1A1A24" }),
  T_("winter", 1, { t: "WINTER NIGHTS", c: B, y: 430, s: 100 }),
  T_("summer", 2, { t: "ALL SUMMER", c: Y, y: 430, s: 110 }),
  T_("invented", 1, { t: "WHO INVENTED", y: 400, s: 96, rot: -2 }),
  T_("ice", 2, { t: "ICE CREAM?", c: Y, y: 530, s: 140, rot: -2 }),
  T_("Persians", 1, { t: "PERSIA", c: Y, y: 400, s: 120, box: "#1E5A9A" }),
  T_("noodles.", 1, { t: "NOODLES?!", c: Y, y: 420, s: 130, rot: 4 }),
  T_("faloodeh,", 1, { t: "FALOODEH", c: P, y: 420, s: 130 }),
  T_("still", 1, { t: "STILL EATEN TODAY", y: 420, s: 76, box: "#C8287A" }),
  T_("Rome.", 1, { t: "ROME", c: Y, y: 420, s: 170 }),
  T_("Nero", 1, { t: "EMPEROR NERO", y: 410, s: 88, box: "#6A2A8A" }),
  T_("snow", 1, { t: "SNOW", y: 420, s: 140, c: B }),
  T_("honey", 1, { t: "+ HONEY", c: "#FFB030", y: 420, s: 120 }),
  T_("Maybe.", 1, { t: "MAYBE?", c: Y, y: 460, s: 160, rot: -4 }),
  T_("sure.", 1, { t: "NOT SURE", y: 420, s: 110, box: "#3A3A48", rot: 3 }),
  T_("China,", 1, { t: "CHINA", c: R, y: 400, s: 150 }),
  T_("thousand", 1, { t: "1,000+ YEARS AGO", c: Y, y: 420, s: 84 }),
  T_("Marco", 1, { t: "MARCO POLO?", y: 410, s: 106, rot: -3 }),
  T_("Italy?", 1, { t: "CHINA → ITALY?", c: Y, y: 420, s: 84 }),
  T_("Wrong.", 1, { t: "WRONG!", c: "#FFFFFF", y: 430, s: 160, box: R, rot: -5 }),
  T_("game", 1, { t: "GAME CHANGER", c: Y, y: 410, s: 104 }),
  T_("Salt.", 1, { t: "SALT", y: 420, s: 170 }),
  T_("colder.", 1, { t: "−21°C", c: B, y: 420, s: 170 }),
  T_("freeze", 1, { t: "CREAM → ICE CREAM", c: Y, y: 420, s: 74 }),
  T_("Boom.", 1, { t: "BOOM!", c: Y, y: 430, s: 180, rot: -6 }),
  T_("Science.", 1, { t: "SCIENCE", c: B, y: 420, s: 140 }),
  T_("kings", 1, { t: "ONLY KINGS", c: Y, y: 410, s: 120 }),
  T_("Washington", 1, { t: "GEORGE WASHINGTON", y: 410, s: 74, box: "#1A3A6A" }),
  T_("200", 1, { t: "~$200", c: "#6AE88A", y: 420, s: 190, rot: -3 }),
  T_("1790.", 1, { t: "1790", c: Y, y: 430, s: 190 }),
  T_("1843,", 1, { t: "1843", c: Y, y: 410, s: 190 }),
  T_("Nancy", 1, { t: "NANCY JOHNSON", y: 410, s: 92, box: "#8A2A4A" }),
  T_("bucket,", 1, { t: "BUCKET", c: Y, y: 400, s: 84 }),
  T_("crank,", 1, { t: "CRANK", c: P, y: 500, s: 84 }),
  T_("salt", 2, { t: "SALT + ICE", c: B, y: 600, s: 84 }),
  T_("anybody", 1, { t: "ANYBODY!", c: Y, y: 420, s: 140, rot: -3 }),
  T_("cone?", 1, { t: "THE CONE?", c: Y, y: 400, s: 130 }),
  T_("1904", 1, { t: "1904", c: Y, y: 400, s: 190 }),
  T_("World's", 1, { t: "WORLD'S FAIR", y: 560, s: 90 }),
  T_("cups,", 1, { t: "NO CUPS!", c: R, y: 420, s: 140, rot: 4 }),
  T_("waffle", 1, { t: "WAFFLE", c: "#E8A050", y: 420, s: 140 }),
  T_("cones.", 1, { t: "THE CONE!", c: Y, y: 420, s: 140, rot: -4 }),
  T_("invented", 2, { t: "WHO INVENTED IT?", y: 410, s: 88 }),
  T_("Persia", 1, { t: "PERSIA: THE ICE", c: "#FFB060", y: 420, s: 86 }),
  T_("China", 2, { t: "CHINA: THE MILK", c: "#FF6A60", y: 420, s: 86 }),
  T_("salt", 3, { t: "SALT: THE SCIENCE", c: B, y: 420, s: 80 }),
  T_("Nancy", 2, { t: "NANCY: EVERYBODY", c: Y, y: 420, s: 80 }),
  T_("Today,", 1, { t: "TODAY", c: B, y: 410, s: 160 }),
  T_("year.", 1, { t: "EVERY YEAR", y: 560, s: 76, box: "#1A3A6A" }),
  T_("That's", 2, { t: "THAT'S FOR REAL", c: Y, y: 420, s: 96, rot: -3 }),
];

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), T = f / fps;
  // captions: 3-word pages, the spoken word yellow and bigger
  let i = -1; for (let k = 0; k < W.length; k++) if (W[k].s <= T + 0.03) i = k;
  let page: typeof W = [];
  if (i >= 0 && T < W[i].e + 0.5) { const p0 = i - (i % 3); page = W.slice(p0, p0 + 3).filter((w, k) => k === 0 || w.s - W[p0 + k - 1].e < 0.6); }
  const flash = FLASH.reduce((m, a) => Math.max(m, T >= a ? clamp(1 - (T - a) / 0.22) : 0), 0);
  const lbs = clamp((T - wt("20")) / 0.9);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <style>{`@font-face { font-family: ${FONT}; src: url(${staticFile("fonts/Montserrat-900.woff2")}) format("woff2"); font-weight: 900; }`}</style>
      {/* vignette and grade */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.5) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      {/* pop words */}
      {TEXTS.filter((x) => T >= x.a && T < x.b).map((x, k) => {
        const e = x.a === 0 ? 1 : back((T - x.a) / 0.22), out = clamp((x.b - T) / 0.12);
        return (
          <div key={`${x.a}${x.t}`} style={{ position: "absolute", left: 70, right: 70, top: (x.y ?? 420) - (x.s ?? 100) / 2, display: "flex", justifyContent: "center", transform: `scale(${(0.4 + 0.6 * e) * out}) rotate(${x.rot ?? 0}deg)`, opacity: x.a === 0 ? 1 : clamp((T - x.a) / 0.06) }}>
            <span style={{ fontSize: x.s ?? 100, lineHeight: 1.05, color: x.c ?? "#FFFFFF", background: x.box, padding: x.box ? "6px 26px 12px" : 0, borderRadius: 14, textAlign: "center",
              WebkitTextStroke: x.box ? "0" : `${Math.round((x.s ?? 100) / 11)}px #120C18`, paintOrder: "stroke fill", textShadow: "0 10px 26px rgba(0,0,0,0.55)", boxShadow: x.box ? "0 12px 30px rgba(0,0,0,0.5)" : undefined, whiteSpace: "nowrap" }}>{x.t}</span>
          </div>
        );
      })}
      {/* the 20 LBS counter */}
      {T >= wt("20") && T < wt("That's", 2) ? <div style={{ position: "absolute", top: 360, left: 0, right: 0, textAlign: "center", fontSize: 210, color: "#FFFFFF", WebkitTextStroke: "18px #120C18", paintOrder: "stroke fill", transform: `scale(${1 + 0.15 * Math.max(0, 1 - Math.abs(lbs - 1) * 8)})` }}>{Math.round(lbs * 20)} LBS</div> : null}
      {/* FOLLOW button */}
      {T >= wt("Follow") ? (() => { const e = back((T - wt("Follow")) / 0.3), pulse = 1 + 0.05 * Math.sin((T - wt("Follow")) * 8); return (
        <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e * pulse})` }}>
          <div style={{ background: "#E8282A", color: "#FFF", fontSize: 92, padding: "18px 56px 26px", borderRadius: 999, boxShadow: "0 14px 40px rgba(0,0,0,0.5), inset 0 -8px 0 rgba(0,0,0,0.2)" }}>FOLLOW</div>
        </div>); })() : null}
      {/* captions */}
      {page.length ? (
        <div style={{ position: "absolute", top: 1150, left: 60, right: 60, display: "flex", justifyContent: "center" }}>
          <div style={{ background: "rgba(8,6,12,0.62)", borderRadius: 22, padding: "14px 30px 20px", display: "flex", gap: 22, alignItems: "baseline" }}>
            {page.map((w) => { const on = T >= w.s - 0.03 && T < w.e + 0.08; return (
              <span key={w.s} style={{ fontSize: on ? 70 : 62, color: on ? Y : "#FFFFFF", WebkitTextStroke: "6px #0A0810", paintOrder: "stroke fill", transform: `translateY(${on ? -4 : 0}px)` }}>{w.w.replace(/[.,!?]+$/, "").toUpperCase()}</span>
            ); })}
          </div>
        </div>
      ) : null}
      {flash > 0 ? <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash * 0.85 }} /> : null}
      {/* film grain */}
      <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay" }}>
        <svg width="100%" height="100%"><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} seed={Math.floor(random(`g${f}`) * 1000)} /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#gr)" /></svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
