import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { SHOTS, T, TOTAL, shotAt, type Mood, type V3 } from "./story";
import { Box, Panel, Person, Tree, Lamp, CameraRig, useTex, canvasTex, pixelTex, shirt, ramp, ease, clamp, lerp3 } from "./kit";

// "In this town, the hotel has a 13th floor." The Pinewood Hotel in emerald and brass: the lobby with the elevator and its
// car, the endless 13th-floor hallway, and the street front. Moods: night (emerald), past (sepia, grandpa), morning (warm sun).
const PI = Math.PI;
const C = { emerald: "#1E6A52", jade: "#3FBF90", mint: "#8AF0C8", brass: "#C8A050", gold: "#E8C878", ghost: "#9AF5D0" };

// ------------------------------------------------------------------ glow sprites and canvas textures
const glowTex = () => canvasTex("eyeglow", 64, 64, (g) => {
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.3, "rgba(255,255,255,0.35)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
});
const Halo: React.FC<{ p: V3; s: number; c: string; o?: number }> = ({ p, s: sz, c, o = 0.55 }) => (
  <sprite position={p} scale={[sz, sz, sz]}><spriteMaterial map={glowTex()} color={c} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></sprite>
);
const textTex = (key: string, lines: string[], bg: string, fg: string | string[], w = 512, h = 256, size = 70, font = "900 {s}px Arial Black, Arial, sans-serif", glow = 0) => canvasTex(key, w, h, (c) => {
  if (bg !== "none") { c.fillStyle = bg; c.fillRect(0, 0, w, h); }
  c.textAlign = "center"; c.textBaseline = "middle"; c.font = font.replace("{s}", String(size));
  lines.forEach((l, i) => {
    c.fillStyle = Array.isArray(fg) ? fg[i % fg.length] : fg;
    if (glow) { c.shadowColor = c.fillStyle as string; c.shadowBlur = glow; }
    c.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.15);
  });
});
const dialTex = (lit: boolean) => canvasTex(`dial${lit}`, 512, 300, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, "#E8C878"); g.addColorStop(1, "#9A7430");
  c.fillStyle = g; c.beginPath(); c.arc(256, 270, 250, PI, 0); c.lineTo(506, 300); c.lineTo(6, 300); c.fill();
  c.fillStyle = "#1A140C"; c.beginPath(); c.arc(256, 270, 228, PI, 0); c.fill();
  c.textAlign = "center"; c.textBaseline = "middle";
  for (let n = 1; n <= 13; n++) {
    const a = PI * (1 - (n - 1) / 12), x = 256 + Math.cos(a) * 190, y = 270 - Math.sin(a) * 190;
    c.font = `900 ${n === 13 ? 40 : 34}px Arial Black, Arial`;
    c.fillStyle = n === 13 ? (lit ? "#8AFFD0" : "#5A6A60") : "#F0DCA0";
    if (n === 13 && lit) { c.shadowColor = "#5AFFC0"; c.shadowBlur = 24; }
    c.fillText(String(n), x, y); c.shadowBlur = 0;
  }
  c.fillStyle = "#C8A050"; c.beginPath(); c.arc(256, 270, 22, 0, 2 * PI); c.fill();
});
const panelTex = (lit: boolean) => canvasTex(`panel${lit}`, 256, 512, (c) => {
  const g = c.createLinearGradient(0, 0, 256, 512); g.addColorStop(0, "#E8C878"); g.addColorStop(1, "#A07A34");
  c.fillStyle = g; c.fillRect(0, 0, 256, 512); c.strokeStyle = "#6A4E1E"; c.lineWidth = 8; c.strokeRect(6, 6, 244, 500);
  const btn = (n: number, x: number, y: number) => {
    const on = n === 13 && lit;
    c.fillStyle = "#5A4218"; c.beginPath(); c.arc(x, y + 3, 25, 0, 2 * PI); c.fill();
    c.fillStyle = on ? "#9AFFD8" : "#F4ECD8"; if (on) { c.shadowColor = "#5AFFC0"; c.shadowBlur = 30; }
    c.beginPath(); c.arc(x, y, 23, 0, 2 * PI); c.fill(); c.shadowBlur = 0;
    c.fillStyle = on ? "#0A3A2A" : "#3A2A10"; c.font = "900 24px Arial Black, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(n), x, y + 1);
  };
  btn(13, 128, 62);
  for (let r = 0; r < 6; r++) { btn(11 - r * 2, 80, 150 + r * 58); btn(12 - r * 2, 176, 150 + r * 58); }
});
const tapeTex = () => canvasTex("tape", 256, 96, (c) => {
  c.fillStyle = "#EDE2C4"; c.fillRect(0, 0, 256, 96); c.fillStyle = "rgba(120,90,40,0.12)"; for (let i = 0; i < 256; i += 9) c.fillRect(i, 0, 2, 96);
  c.fillStyle = "#B8141E"; c.font = "bold 34px 'Comic Sans MS', cursive"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("DO NOT USE", 128, 50);
});
const clockTex = () => canvasTex("clock", 256, 256, (c) => {
  c.fillStyle = "#C8A050"; c.beginPath(); c.arc(128, 128, 126, 0, 2 * PI); c.fill();
  c.fillStyle = "#F6EED8"; c.beginPath(); c.arc(128, 128, 110, 0, 2 * PI); c.fill();
  c.fillStyle = "#2A2010"; c.font = "bold 26px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
  ["XII", "III", "VI", "IX"].forEach((r, i) => c.fillText(r, 128 + Math.sin(i * PI / 2) * 84, 128 - Math.cos(i * PI / 2) * 84));
  c.fillRect(122, 52, 12, 78); c.fillRect(124, 30, 8, 100); c.beginPath(); c.arc(128, 128, 10, 0, 2 * PI); c.fill();
});
const bookTex = (last: boolean) => canvasTex(`page${last}`, 384, 512, (c) => {
  c.fillStyle = "#F2E8D0"; c.fillRect(0, 0, 384, 512);
  c.fillStyle = "rgba(60,90,140,0.25)"; for (let y = 70; y < 512; y += 34) c.fillRect(20, y, 344, 2);
  c.fillStyle = "rgba(180,40,40,0.4)"; c.fillRect(70, 0, 2, 512);
  c.fillStyle = "#1E3A2E"; c.font = "900 30px Georgia, serif"; c.textAlign = "center"; c.fillText(last ? "" : "NIGHT LOG", 192, 44);
  c.textAlign = "left"; c.fillStyle = "#1A2A50";
  const day = (i: number) => `${["Mar", "Jun", "Sep", "Dec", "Apr", "Aug", "Nov", "Feb", "May", "Oct"][i % 10]} ${3 + ((i * 7) % 25)}`;
  if (!last) {
    for (let i = 0; i < 12; i++) { c.font = "16px Georgia, serif"; c.fillText(day(i), 14, 64 + i * 34 + 26); c.font = "italic 26px 'Comic Sans MS', cursive"; c.fillText("Did not go up.", 84, 64 + i * 34 + 26); }
  } else {
    for (let i = 0; i < 4; i++) { c.font = "16px Georgia, serif"; c.fillText(day(i + 5), 14, 64 + i * 34 + 26); c.font = "italic 26px 'Comic Sans MS', cursive"; c.fillText("Did not go up.", 84, 64 + i * 34 + 26); }
    c.fillStyle = "#14246A"; c.font = "italic bold 34px 'Comic Sans MS', cursive";
    ["Went up.", "Asked them to save", "a room for my", "grandson.", "No hurry, kiddo."].forEach((l, i) => c.fillText(l, 84, 240 + i * 46));
  }
});
const plateTex = () => canvasTex("plate", 256, 160, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 160); g.addColorStop(0, "#F0D68A"); g.addColorStop(1, "#A88438");
  c.fillStyle = g; c.fillRect(0, 0, 256, 160); c.strokeStyle = "#5A4218"; c.lineWidth = 6; c.strokeRect(8, 8, 240, 144);
  c.fillStyle = "#2A1E0A"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 54px Georgia, serif"; c.fillText("1313", 128, 58);
  c.font = "bold 30px Georgia, serif"; c.fillText("S. MILLER", 128, 116);
});
const tagTex = () => canvasTex("ltag", 128, 96, (c) => {
  c.fillStyle = "#F4ECD4"; c.fillRect(0, 0, 128, 96); c.strokeStyle = "#8A1E2A"; c.lineWidth = 6; c.strokeRect(4, 4, 120, 88);
  c.fillStyle = "#8A1E2A"; c.font = "900 46px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("S.M.", 64, 50);
});
const photoTex = () => canvasTex("photo", 192, 240, (c) => {
  c.fillStyle = "#3A3A36"; c.fillRect(0, 0, 192, 240); c.fillStyle = "#6A6A62"; c.fillRect(14, 14, 164, 212);
  c.fillStyle = "#2E5A48"; c.fillRect(46, 160, 100, 66); c.fillStyle = "#D8C0A8"; c.fillRect(56, 70, 80, 84);
  c.fillStyle = "#F2F2EC"; c.fillRect(52, 62, 88, 18); c.fillRect(50, 70, 10, 40); c.fillRect(132, 70, 10, 40);
  c.fillStyle = "#1A1A1A"; c.fillRect(74, 100, 12, 12); c.fillRect(106, 100, 12, 12); c.fillRect(80, 132, 32, 6);
  c.fillStyle = "#C8A050"; c.fillRect(70, 170, 52, 10);
});

// ------------------------------------------------------------------ textures
const useLook = () => {
  const X = useTex();
  return useMemo(() => ({
    X,
    paper: pixelTex("wpp", ["#1C5A46", "#1A5442", "#1E604A"], 16, [6, 2], (x) => (x % 8 === 0 ? "#B8964A" : x % 8 === 4 ? "#2A7258" : null)),
    paperHall: pixelTex("wph", ["#1C5A46", "#1A5442"], 16, [40, 2], (x, y) => ((x + y) % 8 === 0 || (x - y + 16) % 8 === 0 ? "#2E7A5E" : null)),
    wains: pixelTex("wai", ["#4A2E1C", "#42281A", "#52341F"], 16, [6, 1], (x, y) => (x % 8 === 0 || y === 2 ? "#2E1C10" : null)),
    marble: pixelTex("mar", ["#E8E0CC", "#1A4A3A"], 8, [6, 6], (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? "#1A4A3A" : (x + y) % 5 === 0 ? "#D8CEB8" : "#E8E0CC")),
    carpet: pixelTex("crp", ["#7A1E2A", "#6E1A26"], 16, [2, 60], (x, y) => ((x + y) % 8 === 0 || (x - y + 16) % 8 === 0 ? "#C8A050" : x < 2 || x > 13 ? "#1E4A3A" : null)),
    runner: pixelTex("run", ["#7A1E2A", "#6E1A26"], 16, [1, 6], (x, y) => (x < 2 || x > 13 ? "#C8A050" : (x + y) % 6 === 0 ? "#9A3440" : null)),
    wood: pixelTex("wod", ["#5A3420", "#4E2C1A", "#663C24"], 16, [3, 1], (x, y) => (y % 5 === 4 ? "#3A2010" : null)),
    carWall: pixelTex("cwl", ["#6A4426", "#5E3C20", "#74502E"], 16, [2, 2], (x, y) => (x % 8 === 0 || y % 8 === 0 ? "#C8A050" : null)),
    ceiling: pixelTex("cei", ["#E8E0C8", "#DED6BE"], 16, [6, 6], (x, y) => (x % 8 === 0 || y % 8 === 0 ? "#C8BCA0" : null)),
    brick: pixelTex("hbr", ["#5A3A30", "#52342A", "#623F34"], 16, [3, 8], (x, y) => (y % 4 === 0 || (x + (Math.floor(y / 4) % 2) * 4) % 8 === 0 ? "#3A2420" : null)),
    stone: pixelTex("hst", ["#B8B0A0", "#ACA494", "#C2BAAA"], 16, [3, 1], (x, y) => (y % 8 === 0 ? "#8A8474" : null)),
    asphalt: pixelTex("asp", ["#2A2E30", "#303436", "#262A2C"], 16, [30, 4]),
    walk: pixelTex("walk", ["#9AA09C", "#A2A8A4", "#8E9490"], 16, [30, 2], (x) => (x % 8 === 0 ? "#7A807C" : null)),
    vest: shirt("vest", "#1E6A52", "#1A5E48", (x, y) => (x === 4 && y % 2 === 1 ? "#E8C878" : x === 4 ? "#F4F0E4" : null)),
    pants: shirt("pnt", "#1E2422", "#1A201E"),
    bell: shirt("bel", "#6A1A2A", "#5E1624", (x, y) => (x === 4 && y % 2 === 0 ? "#E8C878" : y === 7 ? "#C8A050" : null)),
    bellP: shirt("belp", "#3A1018", "#320E14", (x) => (x === 3 || x === 4 ? "#C8A050" : null)),
    suit: shirt("sui", "#4A4E56", "#42464E", (x, y) => (x === 4 && y < 4 ? "#F4F4F0" : x === 4 && y === 4 ? "#8A1E2A" : null)),
    coatA: shirt("coa", "#6A4A3A", "#5E4234"), coatB: shirt("cob", "#3A4A6A", "#34425E"),
    leather: pixelTex("lea", ["#1E4A3A", "#1A4234"], 8, [1, 1], (x, y) => (x === 0 || y === 0 ? "#C8A050" : null)),
    case1: pixelTex("cs1", ["#7A4A2A", "#6E4226"], 8, [1, 1], (x, y) => (y === 3 ? "#3A2414" : null)),
    case2: pixelTex("cs2", ["#2E4A6A", "#284262"], 8, [1, 1], (x, y) => (y === 4 ? "#C8A050" : null)),
    case3: pixelTex("cs3", ["#8A2E2A", "#7E2824"], 8, [1, 1], (x, y) => (x === 4 ? "#E8D8B0" : null)),
  }), [X]);
};
type Look = ReturnType<typeof useLook>;

// ------------------------------------------------------------------ what the elevator is doing at time t
const dialFloor = (t: number) => {
  if (t < T.town) return 13;
  if (t >= T.ride && t < T.hall) return 12 + ease(ramp(t, T.ride + 0.3, T.ride + 0.9)) + Math.sin(t * 20) * 0.03 * ramp(t, T.ride + 0.9, T.ride + 1.0);
  if (t >= T.stops && t < T.dont) return 13;
  if (t >= T.ding && t < T.light) return 13 - 12 * ease(ramp(t, T.ding + 0.3, T.nobody + 0.6));
  if (t >= T.light && t < T.morning) return 13;
  return 1;
};
const doorsOpen = (t: number) => {
  if (t < T.town) return 1;
  if (t >= T.every && t < T.night) return 1;
  if (t >= T.stops && t < T.dont) return ease(ramp(t, T.stops + 0.6, T.stops + 1.4));
  if (t >= T.slid && t < T.morning) return ease(ramp(t, T.slid + 0.35, T.slid + 1.2)) * (1 - ease(ramp(t, T.closed + 0.45, T.closed + 1.3)));
  return 0;
};
const ghostOn = (t: number) => t < T.town || (t >= T.slid && t < T.out + 0.2);
const lit13 = (t: number) => (t < T.town || (t >= T.ride && t < T.hall) || (t >= T.stops && t < T.dont) || (t >= T.light && t < T.out + 0.25) || (t >= T.night && t < T.people));

// ------------------------------------------------------------------ props
const Dial: React.FC<{ t: number; mood: Mood }> = ({ t, mood }) => {
  const n = dialFloor(t), on = lit13(t) && Math.abs(n - 13) < 0.2;
  const a = PI * (1 - (n - 1) / 12);
  const dark = mood !== "morning" && t >= T.out + 0.25 && t < T.morning;
  return (
    <group position={[0, 2.98, -5.93]}>
      <Panel p={[0, 0, 0]} s={[1.1, 0.645]} map={dialTex(on)} glow={dark ? 0.25 : on ? 1.3 : 1} />
      <group position={[0, -0.24, 0.02]} rotation={[0, 0, a - PI / 2]}><Box p={[0, 0.2, 0]} s={[0.03, 0.4, 0.01]} c="#E02A2A" shadow={false} /></group>
      {on ? <><Halo p={[0.43, 0.02, 0.05]} s={0.5} c={C.mint} o={0.6} /><pointLight position={[0.4, -0.1, 0.4]} intensity={1.6} distance={3} color={C.mint} /></> : null}
    </group>
  );
};
const ButtonPanel: React.FC<{ t: number; mood: Mood }> = ({ t, mood }) => {
  const on = lit13(t) && mood === "night";
  const tape = mood === "morning" && (t >= T.night || t >= T.every + 1.0);
  return (
    <group position={[0.86, 1.45, -6.3]} rotation={[0, -PI / 2, 0]}>
      <Box p={[0, 0, -0.01]} s={[0.34, 0.66, 0.02]} c="#6A4E1E" />
      <Panel p={[0, 0, 0.002]} s={[0.3, 0.6]} map={panelTex(on)} glow={on ? 1.2 : 1} />
      {tape ? <Panel p={[0, 0.233, 0.006]} r={[0, 0, -0.08]} s={[0.17, 0.064]} map={tapeTex()} /> : null}
      {on ? <><Halo p={[0, 0.233, 0.03]} s={0.18} c={C.mint} o={0.7} /><pointLight position={[0, 0.233, 0.15]} intensity={0.8} distance={1.2} color={C.mint} /></> : null}
    </group>
  );
};
const Suitcase: React.FC<{ p: V3; s: V3; map: THREE.Texture; tag?: boolean; r?: number }> = ({ p, s, map, tag, r = 0 }) => (
  <group position={p} rotation={[0, r, 0]}>
    <Box p={[0, 0, 0]} s={s} map={map} />
    <Box p={[0, s[1] / 2 + 0.03, 0]} s={[s[0] * 0.35, 0.05, 0.04]} c="#2A1A10" />
    {tag ? <Panel p={[s[0] * 0.18, 0, s[2] / 2 + 0.004]} s={[0.12, 0.09]} map={tagTex()} /> : null}
  </group>
);
const Cart: React.FC<{ p: V3; L: Look }> = ({ p, L }) => (
  <group position={p}>
    <Box p={[0, 0.16, 0]} s={[0.55, 0.04, 0.8]} c="#C8A050" />
    {[-0.25, 0.25].map((x) => <group key={x}><Box p={[x, 0.85, -0.38]} s={[0.04, 1.4, 0.04]} c="#C8A050" /><Box p={[x, 0.85, 0.38]} s={[0.04, 1.4, 0.04]} c="#C8A050" /></group>)}
    <Box p={[0, 1.55, 0]} s={[0.04, 0.04, 0.8]} c="#C8A050" r={[0, 0, PI / 2]} />
    <Box p={[0, 1.56, 0]} s={[0.55, 0.04, 0.04]} c="#C8A050" />
    {[[-0.22, -0.34], [0.22, -0.34], [-0.22, 0.34], [0.22, 0.34]].map(([x, z], i) => <mesh key={i} position={[x, 0.07, z]} rotation={[0, 0, PI / 2]}><cylinderGeometry args={[0.07, 0.07, 0.04, 10]} /><meshStandardMaterial color="#1A1410" /></mesh>)}
    <Suitcase p={[0, 0.34, 0.05]} s={[0.46, 0.32, 0.62]} map={L.case1} />
    <Suitcase p={[0.02, 0.36, 0.36]} s={[0.4, 0.36, 0.1]} map={L.case1} tag />
    <Suitcase p={[-0.02, 0.66, -0.05]} s={[0.4, 0.28, 0.5]} map={L.case2} tag r={0.08} />
    <Suitcase p={[0.0, 0.92, 0.08]} s={[0.34, 0.24, 0.4]} map={L.case3} tag r={-0.1} />
    <Suitcase p={[0.02, 1.13, 0.02]} s={[0.26, 0.18, 0.3]} map={L.case1} />
  </group>
);
const Book: React.FC<{ p: V3; last: boolean; L: Look; r?: V3; closed?: boolean }> = ({ p, last, L, r = [0, 0, 0], closed }) => (
  <group position={p} rotation={r}>
    {closed ? <Box p={[0, 0.03, 0]} s={[0.34, 0.06, 0.44]} map={L.leather} /> : <>
      <Box p={[0, 0.005, 0]} s={[0.66, 0.01, 0.44]} map={L.leather} />
      <Panel p={[-0.162, 0.016, 0]} r={[-PI / 2, 0, 0.04]} s={[0.31, 0.41]} map={bookTex(false)} />
      <Panel p={[0.162, 0.016, 0]} r={[-PI / 2, 0, -0.04]} s={[0.31, 0.41]} map={bookTex(last)} />
      <Box p={[0, 0.012, 0]} s={[0.012, 0.012, 0.41]} c="#C8BCA0" />
    </>}
  </group>
);
const Plant: React.FC<{ p: V3; L: Look }> = ({ p, L }) => (
  <group position={p}>
    <Box p={[0, 0.3, 0]} s={[0.5, 0.6, 0.5]} c="#C8A050" />
    {[[0, 1.0, 0, 0], [0.18, 0.85, 0.1, 0.5], [-0.18, 0.9, -0.05, -0.5], [0.05, 1.25, -0.12, 0.2], [-0.1, 1.15, 0.15, -0.3]].map(([x, y, z, rz], i) =>
      <Box key={i} p={[x, y, z]} s={[0.36, 0.5, 0.36]} map={L.X.leaf} r={[0.2, i, rz]} />)}
  </group>
);
const Armchair: React.FC<{ p: V3; ry: number }> = ({ p, ry }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 0.25, 0]} s={[0.9, 0.3, 0.8]} c="#6A1A2A" /><Box p={[0, 0.7, -0.33]} s={[0.9, 0.7, 0.16]} c="#6A1A2A" />
    {[-1, 1].map((k) => <Box key={k} p={[k * 0.4, 0.5, 0.02]} s={[0.14, 0.32, 0.76]} c="#5A1422" />)}
    {[[-0.38, -0.32], [0.38, -0.32], [-0.38, 0.32], [0.38, 0.32]].map(([x, z], i) => <Box key={i} p={[x, 0.05, z]} s={[0.06, 0.1, 0.06]} c="#C8A050" />)}
  </group>
);
const Sconce: React.FC<{ p: V3; ry?: number; c?: string; i?: number }> = ({ p, ry = 0, c = "#FFD89A", i = 1.4 }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 0, 0.04]} s={[0.12, 0.2, 0.06]} c="#C8A050" />
    <Box p={[0, 0.12, 0.12]} s={[0.16, 0.16, 0.16]} c="#FFF0C8" em={c} emI={2} shadow={false} />
    <Halo p={[0, 0.12, 0.16]} s={0.9} c={c} o={0.45} />
    <pointLight position={[0, 0.1, 0.35]} intensity={i} distance={4.5} decay={1.6} color={c} />
  </group>
);

// ------------------------------------------------------------------ the people
const Bellhop: React.FC<{ t: number; L: Look }> = ({ t, L }) => {
  const smile = t >= T.smiled ? 0.15 + 0.5 * ease(ramp(t, T.smiled + 0.2, T.smiled + 1.0)) : 0.15;
  const lean = t >= T.up && t < T.move ? 0.08 * ease(ramp(t, T.up, T.up + 0.4)) : 0;
  return (
    <group>
      <Person p={[-0.35, 0, -7.2]} s={1.0} shirt={L.bell} pants={L.bellP} skin="#AEB8B4" hair="pill" hairC="#3A4440" face="creep" mouthOpen={smile} lean={lean}
        armR={0.25} armL={0.6} armLz={-0.2} belt="#C8A050" />
      {[-1, 1].map((k) => <Halo key={k} p={[-0.35 + k * 0.089, 1.445, -6.96]} s={0.14} c={C.ghost} o={0.35} />)}
    </group>
  );
};
const Clerk: React.FC<{ t: number; L: Look; mood: Mood }> = ({ t, L, mood }) => {
  if (mood === "past") {
    const one = t >= T.rule && t < T.stops;
    const shake = t >= T.dont ? Math.sin((t - T.dont) * 9) * 0.25 * (1 - ramp(t, T.dont + 0.9, T.dont + 1.4)) : 0;
    return <Person p={[0, 0, 2.2]} ry={PI} shirt={L.vest} pants={L.pants} skin="#E8C8B0" hair="bald" face={one || t >= T.dont ? "focus" : "happy"} beard={0.05}
      armR={one ? 2.6 : 0.35} armRz={one ? 0.1 : 0} armL={0.35} headRy={shake} />;
  }
  if (mood === "morning") return null;
  if (t < T.job) return null;
  const scared = t >= T.ding;
  return <Person p={[0, 0, 2.2]} ry={PI} shirt={L.vest} pants={L.pants} skin="#F0CCAA" hair="short" hairC="#4A2E1A" face={scared ? "shock" : "neutral"}
    armR={t < T.first ? 1.0 : 0.35} armL={0.35} headRy={t >= T.job && t < T.first ? -0.15 : 0}
    held={t < T.first ? <Box p={[0, 0, 0.05]} s={[0.16, 0.05, 0.02]} c="#C8A050" /> : null} />;
};

// ------------------------------------------------------------------ the LOBBY (with the elevator car)
const Lobby: React.FC<{ t: number; L: Look; mood: Mood }> = ({ t, L, mood }) => {
  const open = doorsOpen(t), ghost = ghostOn(t);
  const green = (ghost || (t >= T.stops && t < T.dont)) && open > 0.01;
  const night = mood === "night";
  const warm = mood === "past" ? "#FFD8A0" : night ? "#FFD89A" : "#FFE8C8";
  const book = mood === "morning";
  const pull = t >= T.found && t < T.forty ? ease(ramp(t, T.found + 0.3, T.found + 1.4)) : 1;
  return (
    <group>
      {/* floor, ceiling, walls */}
      <Box p={[0, -0.05, -0.5]} s={[10, 0.1, 11]} map={L.marble} />
      <Box p={[0, 4.25, -0.5]} s={[10, 0.1, 11]} map={L.ceiling} />
      <Box p={[0, 0.006, -2.2]} s={[1.3, 0.012, 6.6]} map={L.runner} shadow={false} />
      {[-1, 1].map((k) => <group key={k}>
        <Box p={[k * (0.8 + 2.1), 2.1, -6.05]} s={[4.2, 4.3, 0.1]} map={L.paper} />
        <Box p={[k * (0.8 + 2.1), 0.6, -5.98]} s={[4.2, 1.2, 0.05]} map={L.wains} />
        <Box p={[k * 5, 2.1, -0.5]} s={[0.1, 4.3, 11]} map={L.paper} />
        <Box p={[k * 4.97, 0.6, -0.5]} s={[0.05, 1.2, 11]} map={L.wains} />
      </group>)}
      <Box p={[0, 3.35, -6.05]} s={[1.6, 1.9, 0.1]} map={L.paper} />
      {/* columns */}
      {[[-3, -4], [3, -4], [-3, -0.5], [3, -0.5]].map(([x, z], i) => <group key={i}><Box p={[x, 2.1, z]} s={[0.5, 4.2, 0.5]} c="#E0D8C4" /><Box p={[x, 0.1, z]} s={[0.66, 0.2, 0.66]} c="#C8A050" /><Box p={[x, 4.1, z]} s={[0.66, 0.2, 0.66]} c="#C8A050" /></group>)}
      {/* the elevator: brass frame, sliding doors, dial */}
      <Box p={[-0.86, 1.25, -5.96]} s={[0.12, 2.5, 0.08]} c="#C8A050" /><Box p={[0.86, 1.25, -5.96]} s={[0.12, 2.5, 0.08]} c="#C8A050" /><Box p={[0, 2.5, -5.96]} s={[1.84, 0.12, 0.08]} c="#C8A050" />
      {[-1, 1].map((k) => <Box key={k} p={[k * (0.4 + open * 0.78), 1.2, -5.99]} s={[0.8, 2.4, 0.04]} c="#B89040" />)}
      {[-1, 1].map((k) => <Box key={`l${k}`} p={[k * (0.4 + open * 0.78) - k * 0.02, 1.2, -5.965]} s={[0.02, 2.3, 0.01]} c="#7A5A20" shadow={false} />)}
      <Dial t={t} mood={mood} />
      <Box p={[1.15, 1.25, -5.98]} s={[0.12, 0.2, 0.03]} c="#C8A050" /><Box p={[1.15, 1.25, -5.96]} s={[0.05, 0.05, 0.02]} c="#F4ECD8" />
      {/* the car */}
      <Box p={[0, -0.04, -6.95]} s={[1.8, 0.08, 1.9]} map={L.runner} />
      <Box p={[0, 2.65, -6.95]} s={[1.8, 0.1, 1.9]} c="#3A2A18" />
      <Box p={[-0.93, 1.3, -6.95]} s={[0.06, 2.6, 1.9]} map={L.carWall} /><Box p={[0.93, 1.3, -6.95]} s={[0.06, 2.6, 1.9]} map={L.carWall} /><Box p={[0, 1.3, -7.93]} s={[1.8, 2.6, 0.06]} map={L.carWall} />
      <Box p={[0, 1.0, -7.88]} s={[1.6, 0.05, 0.05]} c="#C8A050" />
      <Box p={[0, 2.58, -6.95]} s={[0.8, 0.04, 0.5]} c="#F4FFF8" em={green ? C.mint : "#FFE8B0"} emI={green ? 2.2 : 1.2} shadow={false} />
      <pointLight position={[0, 2.3, -6.95]} intensity={green ? 3.2 : 1.6} distance={4.5} decay={1.4} color={green ? C.mint : "#FFD89A"} />
      {green ? <><Halo p={[0, 1.3, -6.1]} s={3.4} c={C.jade} o={0.22 * open} /><pointLight position={[0, 1.4, -5.6]} intensity={2.6 * open} distance={6} color={C.jade} /></> : null}
      <ButtonPanel t={t} mood={mood} />
      {ghost ? <><Bellhop t={t} L={L} /><Cart p={[0.42, 0, -7.1]} L={L} /></> : null}
      {mood === "morning" && t < T.night ? <Person p={[0.12, 0, -5.95]} ry={PI / 2} shirt={L.suit} pants={L.pants} hair="dad" hairC="#2A2A2A" face="focus" armR={1.35 + 0.1 * Math.sin(t * 6)} armL={0.2}
        held={<Box p={[0, -0.02, 0.06]} s={[0.1, 0.1, 0.04]} c="#EDE2C4" />} /> : null}
      {/* clock, sconces, chandelier */}
      <Panel p={[-2.6, 3.05, -5.99]} s={[0.7, 0.7]} map={clockTex()} />
      <Sconce p={[-1.9, 2.4, -6.0]} c={warm} i={night ? 1.2 : 1.6} /><Sconce p={[1.9, 2.4, -6.0]} c={warm} i={night ? 1.2 : 1.6} />
      <Sconce p={[-4.95, 2.4, -2.2]} ry={PI / 2} c={warm} /><Sconce p={[4.95, 2.4, -2.2]} ry={-PI / 2} c={warm} />
      <group position={[0, 3.6, -1.5]}>
        <Box p={[0, 0.4, 0]} s={[0.04, 0.6, 0.04]} c="#C8A050" />
        <mesh><torusGeometry args={[0.55, 0.04, 8, 24]} /><meshStandardMaterial color="#C8A050" metalness={0.6} roughness={0.3} /></mesh>
        {Array.from({ length: 8 }, (_, i) => <group key={i} position={[Math.cos(i * PI / 4) * 0.55, 0.08, Math.sin(i * PI / 4) * 0.55]}><Box p={[0, 0, 0]} s={[0.06, 0.12, 0.06]} c="#FFF4D8" em={warm} emI={2} shadow={false} /></group>)}
        <Halo p={[0, 0, 0]} s={2.4} c={warm} o={night ? 0.3 : 0.4} />
        <pointLight position={[0, -0.3, 0]} intensity={night ? 4 : 6} distance={9} decay={1.3} color={warm} castShadow={false} />
      </group>
      {/* furniture */}
      <Armchair p={[-3.8, 0, -2.2]} ry={PI / 2} /><Armchair p={[3.8, 0, -2.2]} ry={-PI / 2} />
      <Box p={[-3.8, 0.25, -3.2]} s={[0.5, 0.5, 0.5]} c="#4A2E1C" /><Box p={[3.8, 0.25, -3.2]} s={[0.5, 0.5, 0.5]} c="#4A2E1C" />
      <Plant p={[-4.3, 0, -5.4]} L={L} /><Plant p={[4.3, 0, -5.4]} L={L} /><Plant p={[-4.3, 0, 2.6]} L={L} /><Plant p={[4.3, 0, 2.6]} L={L} />
      {/* the front desk */}
      <Box p={[0, 0.55, 1.6]} s={[3.2, 1.1, 0.7]} map={L.wood} />
      <Box p={[0, 1.12, 1.55]} s={[3.4, 0.06, 0.85]} c="#1A3A2E" />
      <Box p={[0, 0.55, 1.24]} s={[3.0, 0.9, 0.02]} c="#3A2216" />
      {[-1.2, -0.4, 0.4, 1.2].map((x) => <Box key={x} p={[x, 0.55, 1.23]} s={[0.04, 0.9, 0.02]} c="#C8A050" />)}
      <mesh position={[0.9, 1.19, 1.45]}><sphereGeometry args={[0.08, 14, 8, 0, PI * 2, 0, PI / 2]} /><meshStandardMaterial color="#E8C878" metalness={0.7} roughness={0.25} /></mesh>
      <Box p={[0.9, 1.16, 1.45]} s={[0.2, 0.02, 0.2]} c="#2A1E10" />
      <group position={[-0.9, 1.15, 1.75]}>
        <Box p={[0, 0.02, 0]} s={[0.2, 0.04, 0.14]} c="#C8A050" /><Box p={[0, 0.2, 0]} s={[0.03, 0.34, 0.03]} c="#C8A050" />
        <Box p={[0, 0.38, -0.08]} s={[0.4, 0.12, 0.18]} c="#1E8A62" em="#1E6A4A" emI={0.5} r={[0.3, 0, 0]} />
        <pointLight position={[0, 0.25, -0.25]} intensity={night ? 1.6 : 0.6} distance={2.5} color="#FFE0A0" />
      </group>
      {mood !== "past" && t >= T.passed ? <group position={[-1.15, 1.15, 1.55]} rotation={[-0.15, 0.25, 0]}>
        <Box p={[0, 0.17, 0]} s={[0.26, 0.32, 0.03]} c="#2A1E10" /><Panel p={[0, 0.17, 0.017]} s={[0.2, 0.26]} map={photoTex()} />
        <Box p={[0.09, 0.3, 0.02]} s={[0.12, 0.03, 0.01]} c="#0A0A0A" r={[0, 0, -0.8]} />
      </group> : null}
      {/* the guest book: on the shelf under the desk at night, pulled out and open on the desk in the morning */}
      {book && t >= T.forty ? <Book p={[0.1, 1.155, 1.4]} last={t >= T.except} L={L} /> : <Book p={[0.5, 0.0, book ? 2.0 + pull * 0.4 : 1.75]} last={false} L={L} closed r={[0, 0.3 * pull, 0]} />}
      <Box p={[0, 0.25, 1.8]} s={[3.0, 0.03, 0.5]} c="#3A2216" />
      {/* key rack wall behind the desk */}
      <Box p={[0, 1.9, 3.25]} s={[4.4, 3.8, 0.1]} map={L.wood} />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, c) => (
        <group key={`${r}${c}`} position={[-1.4 + c * 0.4, 1.5 + r * 0.32, 3.18]}>
          <Box p={[0, 0, 0]} s={[0.34, 0.26, 0.04]} c="#2A180E" />
          {random(`key${r}${c}`) < 0.7 ? <Box p={[0, -0.04, 0.03]} s={[0.04, 0.14, 0.02]} c="#E8C878" /> : null}
        </group>
      )))}
      <Panel p={[0, 3.55, 3.19]} r={[0, PI, 0]} s={[2.2, 0.4]} map={textTex("pw", ["PINEWOOD HOTEL"], "#1A3A2E", "#E8C878", 1024, 180, 110, "900 {s}px Georgia, serif")} />
    </group>
  );
};

// ------------------------------------------------------------------ the HALL (floor 13: never ends)
const Hall: React.FC<{ t: number; L: Look }> = ({ t, L }) => (
  <group>
    <Box p={[0, -0.05, -46]} s={[2.4, 0.1, 96]} map={L.carpet} />
    <Box p={[0, 2.85, -46]} s={[2.4, 0.1, 96]} map={L.ceiling} />
    {[-1, 1].map((k) => <group key={k}>
      <Box p={[k * 1.25, 1.4, -46]} s={[0.1, 2.9, 96]} map={L.paperHall} />
      <Box p={[k * 1.18, 0.45, -46]} s={[0.04, 0.9, 96]} map={L.wains} />
    </group>)}
    {Array.from({ length: 30 }, (_, i) => {
      const z = -4 - i * 3, k = i % 2 ? 1 : -1;
      return <group key={i}>
        <Box p={[k * 1.18, 1.05, z]} s={[0.06, 2.1, 0.9]} c="#4A2A18" />
        <Box p={[k * 1.15, 1.05, z + 0.3]} s={[0.04, 0.08, 0.08]} c="#C8A050" />
        <Box p={[-k * 1.17, 1.9, z - 1.5]} s={[0.04, 0.2, 0.3]} c="#C8A050" />
        {i % 2 === 0 ? <><Box p={[-k * 1.14, 2.1, z - 1.5]} s={[0.12, 0.12, 0.12]} c="#E0FFF0" em={C.jade} emI={2} shadow={false} />
          <pointLight position={[-k * 0.9, 2.0, z - 1.5]} intensity={1.4} distance={4} decay={1.6} color={i % 4 === 0 ? "#FFD89A" : C.jade} /></> : null}
      </group>;
    })}
    {/* the door at the end */}
    <Box p={[0, 1.4, -92.05]} s={[2.4, 2.9, 0.1]} map={L.paperHall} />
    <Box p={[0, 1.1, -91.98]} s={[1.0, 2.2, 0.06]} c="#5A2E1A" />
    <Box p={[0, 1.1, -91.95]} s={[1.1, 2.3, 0.02]} c="#C8A050" />
    <Box p={[0, 1.1, -91.94]} s={[0.98, 2.18, 0.02]} c="#5A2E1A" />
    <Panel p={[0, 1.6, -91.92]} s={[0.38, 0.24]} map={plateTex()} glow={1.2} />
    <Box p={[0.36, 1.05, -91.9]} s={[0.06, 0.06, 0.06]} c="#E8C878" />
    <Box p={[0, 0.02, -91.7]} s={[1.0, 0.02, 0.3]} c="#9AF5D0" em={C.mint} emI={1.6} o={0.6} shadow={false} />
    <pointLight position={[0, 0.3, -91.3]} intensity={1.6} distance={3} color={C.mint} />
    <Halo p={[0, 1.6, -91.7]} s={1.4} c={C.gold} o={0.3} />
  </group>
);

// ------------------------------------------------------------------ the STREET (the hotel front at z -10)
const Street: React.FC<{ t: number; L: Look }> = ({ t, L }) => {
  const winLit = (f: number, c: number) => random(`hw${f}${c}`) < 0.55;
  return (
    <group>
      <Box p={[0, -0.05, -2]} s={[60, 0.1, 6]} map={L.asphalt} />
      <Box p={[0, 0.06, -6.3]} s={[60, 0.12, 2.6]} map={L.walk} />
      <Box p={[0, 0.06, 2.3]} s={[60, 0.12, 2.6]} map={L.walk} />
      {[-12, -6, 0, 6, 12].map((x) => <Box key={x} p={[x, 0.005, -2]} s={[2, 0.01, 0.12]} c="#E8D8A0" shadow={false} />)}
      {/* the hotel: twelve floors */}
      <Box p={[0, 7.4, -11]} s={[9, 14.8, 2]} map={L.brick} />
      <Box p={[0, 1.4, -9.95]} s={[9.1, 2.8, 0.1]} map={L.stone} />
      <Box p={[0, 14.9, -10.6]} s={[9.6, 0.5, 1.2]} map={L.stone} />
      {Array.from({ length: 11 }, (_, f) => Array.from({ length: 6 }, (_, c) => {
        const on = winLit(f, c), y = 3.5 + f * 1.05, x = -3.5 + c * 1.4;
        return <group key={`${f}${c}`}>
          <Box p={[x, y, -9.98]} s={[0.6, 0.72, 0.04]} c={on ? "#FFE6A8" : "#1A2A28"} em={on ? "#FFC870" : undefined} emI={1.3} shadow={false} />
          <Box p={[x, y - 0.42, -9.94]} s={[0.76, 0.08, 0.12]} c="#B8B0A0" />
        </group>;
      }))}
      {/* the entrance and its marquee */}
      <Box p={[0, 1.2, -9.92]} s={[2.0, 2.4, 0.04]} c="#FFE6B0" em="#FFC870" emI={1.0} shadow={false} />
      <Box p={[0, 2.7, -9.3]} s={[4.4, 0.18, 1.4]} c="#1A3A2E" />
      <Panel p={[0, 3.05, -9.25]} s={[4.0, 0.5]} map={textTex("marq", ["PINEWOOD HOTEL"], "#0E2A20", C.mint, 1024, 128, 92, "900 {s}px Georgia, serif", 18)} glow={1.6} />
      <Halo p={[0, 3.05, -9.0]} s={5} c={C.jade} o={0.25} />
      {/* the vertical neon sign on the corner */}
      <group position={[4.7, 9, -9.6]}>
        <Box p={[0, 0, 0]} s={[0.3, 6.2, 1.0]} c="#0E2A20" />
        {"PINEWOOD".split("").map((ch, i) => <Panel key={i} p={[0, 2.6 - i * 0.74, 0.51]} s={[0.7, 0.7]} map={textTex(`v${ch}`, [ch], "none", C.mint, 128, 128, 104, "900 {s}px Georgia, serif", 16)} glow={1.8} />)}
        <Halo p={[0, 0, 0.8]} s={7} c={C.jade} o={0.22} />
        <pointLight position={[0, 0, 1.6]} intensity={4} distance={10} color={C.jade} />
      </group>
      {/* neighbours: low shops */}
      {[[-9.5, 4.2, "#5A4A6A"], [-15.5, 3.4, "#4A5A6A"], [9.5, 3.8, "#6A5240"], [15.5, 4.6, "#4A6A58"]].map(([x, h, c], i) => (
        <group key={i}>
          <Box p={[x as number, (h as number) / 2, -10.5]} s={[5.6, h as number, 3]} c={c as string} />
          <Box p={[x as number, 1.0, -8.98]} s={[3.6, 1.5, 0.04]} c={i % 2 ? "#FFE0A0" : "#2A3436"} em={i % 2 ? "#FFC060" : undefined} emI={1.0} shadow={false} />
          <Box p={[x as number, 2.05, -8.7]} s={[4.0, 0.12, 0.7]} c={["#8A2A2A", "#2A5A8A", "#2A6A4A", "#8A6A2A"][i]} />
        </group>
      ))}
      {[-7, 7, -14, 14].map((x) => <Lamp key={x} x={x} z={-5.5} night={1} />)}
      {[-11, 11].map((x) => <Tree key={x} p={[x, 0, -6.2]} T={L.X} h={3} />)}
      {/* two locals looking up */}
      <Person p={[1.0, 0.12, -5.8]} ry={PI + 0.3} shirt={L.coatA} pants={L.pants} hair="gran" hairC="#E8E8EC" face="sad" headRx={-0.45} armR={0.9} armL={0.1} skirt />
      <Person p={[1.85, 0.12, -6.0]} ry={PI - 0.2} shirt={L.coatB} pants={L.pants} hair="cap" hairC="#3A2A1A" face="shock" headRx={-0.5} armR={1.6} armRz={0.2} />
    </group>
  );
};

// ------------------------------------------------------------------ lights, sky
const Lights: React.FC<{ mood: Mood; set: string }> = ({ mood, set }) => {
  const P = {
    night: { bg: "#08201A", fog: ["#0C2A22", 12, 60], hemi: ["#8AE0C4", "#102A22", 0.7], sun: ["#9AE8D0", 0.55] },
    past: { bg: "#3E3446", fog: ["#4A4040", 12, 50], hemi: ["#E8D8B8", "#5A5048", 0.9], sun: ["#FFE0B0", 0.7] },
    morning: { bg: "#E8F0D8", fog: ["#EEE8D0", 20, 80], hemi: ["#FFF4DC", "#7A7060", 1.1], sun: ["#FFE4B0", 1.8] },
  }[mood];
  const hall = set === "hall";
  return (
    <>
      <color attach="background" args={[P.bg]} />
      <fog attach="fog" args={(hall ? ["#06201A", 6, 34] : P.fog) as [string, number, number]} />
      <hemisphereLight args={(hall ? ["#5AC8A0", "#0A1A14", 0.45] : P.hemi) as [string, string, number]} />
      {hall ? null : <directionalLight position={set === "street" ? [-6, 16, 10] : mood === "morning" ? [-3, 8, 5] : [2, 9, 4]} intensity={set === "lobby" && mood === "night" ? 0.35 : P.sun[1] as number}
        color={P.sun[0] as string} castShadow shadow-mapSize={[4096, 4096]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={18} shadow-camera-bottom={-14} shadow-camera-far={60} shadow-bias={-0.0005} />}
      {set === "lobby" && mood === "morning" ? <pointLight position={[-4, 3, 4]} intensity={4} distance={14} color="#FFE4B0" /> : null}
    </>
  );
};
const Sky: React.FC<{ mood: Mood; set: string }> = ({ mood, set }) => {
  const stars = useMemo(() => {
    const g = new THREE.BufferGeometry(), n = 500, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const th = random(`st${i}`) * PI * 2, ph = 0.15 + random(`sp${i}`) * 1.2; a.set([Math.cos(th) * Math.cos(ph) * 70, Math.sin(ph) * 70, Math.sin(th) * Math.cos(ph) * 70 - 15], i * 3); }
    g.setAttribute("position", new THREE.BufferAttribute(a, 3)); return g;
  }, []);
  if (set !== "street") return null;
  return (
    <>
      <points geometry={stars}><pointsMaterial size={0.35} color="#E0FFF0" fog={false} transparent opacity={0.8} /></points>
      <mesh position={[-14, 26, -50]}><sphereGeometry args={[2.6, 20, 20]} /><meshBasicMaterial color={new THREE.Color(1.5, 1.8, 1.6)} toneMapped={false} fog={false} /></mesh>
      <sprite position={[-14, 26, -50.5]} scale={[16, 16, 16]}><spriteMaterial map={glowTex()} color="#8AF0C8" transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} /></sprite>
    </>
  );
};

// ------------------------------------------------------------------ the scene
const Ease = (x: number) => { const c = clamp(x); return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };
export const Scene: React.FC = () => {
  const f = useCurrentFrame(), { fps, width, height } = useVideoConfig(), t = f / fps;
  const L = useLook();
  const i = shotAt(t), sh = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].from : TOTAL;
  const k = Ease((t - sh.from) / Math.max(0.1, end - sh.from));
  let pos = lerp3(sh.pos[0], sh.pos[1], k);
  const look = lerp3(sh.look[0], sh.look[1], k);
  const sk = (sh.shake ?? 0) * Math.max(0, 1 - (t - sh.from) / 0.6);
  pos = [pos[0] + (random(`sx${f}`) - 0.5) * sk * 0.1 + Math.sin(t * 0.9) * 0.008, pos[1] + (random(`sy${f}`) - 0.5) * sk * 0.1 + Math.sin(t * 1.3) * 0.006, pos[2]];
  const mood = sh.mood;
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: mood === "morning" ? 1.0 : 1.2 }}>
      <CameraRig pos={pos} look={look} fov={sh.fov} />
      <Lights mood={mood} set={sh.set} />
      <Sky mood={mood} set={sh.set} />
      {sh.set === "lobby" ? <><Lobby t={t} L={L} mood={mood} /><Clerk t={t} L={L} mood={mood} /></> : sh.set === "hall" ? <Hall t={t} L={L} /> : <Street t={t} L={L} />}
    </ThreeCanvas>
  );
};
