import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { SHOTS, T, TOTAL, shotAt, type Mood, type V3 } from "./story";
import { Box, Panel, Person, Tree, Lamp, House, CameraRig, useTex, canvasTex, pixelTex, shirt, ramp, ease, clamp, lerp3 } from "./kit";

// "In this town, the last bus has one extra stop." Steel-blue fog outside, warm amber inside the bus: the bus interior,
// the foggy road to the broken bridge, the snowy town street, and mom's kitchen. Moods: night, home (kitchen at night),
// past (sepia, the crash thirty years ago), morning (warm sun).
const PI = Math.PI;
const C = { amber: "#FFC86A", warm: "#FFD08A", fog: "#8AA4C0", ghost: "#9CC0EA", navy: "#1E3A58" };

// ------------------------------------------------------------------ glow sprites and canvas textures
const glowTex = () => canvasTex("eyeglow", 64, 64, (g) => {
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.3, "rgba(255,255,255,0.35)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
});
const softTex = () => canvasTex("soft", 64, 64, (g) => {
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,0.8)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
});
const Halo: React.FC<{ p: V3; s: number; c: string; o?: number }> = ({ p, s: sz, c, o = 0.55 }) => (
  <sprite position={p} scale={[sz, sz, sz]}><spriteMaterial map={glowTex()} color={c} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></sprite>
);
const Puff: React.FC<{ p: V3; s: number; c: string; o: number }> = ({ p, s: sz, c, o }) => (
  <sprite position={p} scale={[sz, sz * 0.6, sz]}><spriteMaterial map={softTex()} color={c} transparent opacity={o} depthWrite={false} /></sprite>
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
/** The route strip above the windows: eleven stops; "more" adds a ghost twelfth at the bridge; "house" marks the kid's house off the line. */
const routeTex = (mode: "base" | "more" | "house", on = true) => canvasTex(`route${mode}${on}`, 1024, 220, (c) => {
  c.fillStyle = "#1C2A3A"; c.fillRect(0, 0, 1024, 220); c.strokeStyle = "#C8A060"; c.lineWidth = 6; c.strokeRect(4, 4, 1016, 212);
  c.fillStyle = "#E8D8B0"; c.font = "900 26px Arial Black, Arial"; c.textAlign = "left"; c.fillText("ROUTE 11 · LAST BUS", 24, 38);
  c.strokeStyle = "#FFC86A"; c.lineWidth = 10; c.beginPath(); c.moveTo(60, 110); c.lineTo(900, 110); c.stroke();
  c.textAlign = "center"; c.textBaseline = "middle";
  for (let i = 0; i < 11; i++) {
    const x = 60 + i * 84;
    c.fillStyle = "#FFF4DC"; c.beginPath(); c.arc(x, 110, 17, 0, 2 * PI); c.fill();
    c.strokeStyle = "#FFC86A"; c.lineWidth = 6; c.stroke();
    c.fillStyle = "#E8D8B0"; c.font = "900 28px Arial Black, Arial"; c.fillText(String(i + 1), x, 160);
  }
  if (mode === "more") {
    c.setLineDash([14, 12]); c.strokeStyle = on ? "rgba(160,200,255,0.9)" : "rgba(160,200,255,0.25)"; c.lineWidth = 8;
    c.beginPath(); c.moveTo(900, 110); c.lineTo(984, 110); c.stroke(); c.setLineDash([]);
    c.fillStyle = on ? "#BFE0FF" : "rgba(190,224,255,0.25)"; if (on) { c.shadowColor = "#9CC8FF"; c.shadowBlur = 30; }
    c.beginPath(); c.arc(984, 110, 20, 0, 2 * PI); c.fill(); c.shadowBlur = 0;
    c.fillStyle = on ? "#BFE0FF" : "rgba(190,224,255,0.25)"; c.font = "900 30px Arial Black, Arial"; c.fillText("12?", 984, 160);
  }
  if (mode === "house") {
    c.setLineDash([10, 10]); c.strokeStyle = "#FF6A5A"; c.lineWidth = 6; c.beginPath(); c.moveTo(564, 110); c.lineTo(520, 190); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#FF6A5A"; c.beginPath(); c.moveTo(520, 168); c.lineTo(548, 192); c.lineTo(492, 192); c.fill(); c.fillRect(498, 190, 44, 26);
    c.font = "900 22px Arial Black, Arial"; c.textAlign = "left"; c.fillText("NOT A STOP", 556, 200);
  }
});
const stopTex = () => canvasTex("stop11", 256, 320, (c) => {
  c.fillStyle = "#1E4A8A"; c.fillRect(0, 0, 256, 320); c.strokeStyle = "#F4F4F0"; c.lineWidth = 10; c.strokeRect(8, 8, 240, 304);
  c.fillStyle = "#F4F4F0"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 40px Arial Black, Arial"; c.fillText("BUS STOP", 128, 52);
  c.font = "900 150px Arial Black, Arial"; c.fillText("11", 128, 190);
  c.fillRect(70, 270, 116, 26); c.fillStyle = "#1E4A8A"; c.fillRect(82, 276, 20, 14); c.fillRect(154, 276, 20, 14);
});
const destTex = () => textTex("dest", ["11  LAST BUS"], "#0A0806", "#FFB040", 1024, 160, 108, "900 {s}px 'Courier New', monospace", 22);
const closedTex = () => textTex("closed", ["ROAD", "CLOSED"], "#E8E0C8", "#B8141E", 256, 192, 70);
/** The driver's kind eyes in the rear-view mirror. */
const mirrorTex = () => canvasTex("mirror", 512, 160, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 160); g.addColorStop(0, "#2A2620"); g.addColorStop(1, "#4A3A26"); c.fillStyle = g; c.fillRect(0, 0, 512, 160);
  c.fillStyle = "#3A4A6A"; c.fillRect(0, 0, 512, 34); c.fillStyle = "#E8C8A8"; c.fillRect(110, 34, 292, 126);
  [170, 342].forEach((x) => {
    c.fillStyle = "#FFFFFF"; c.fillRect(x - 34, 78, 68, 40); c.fillStyle = "#3A2A20"; c.fillRect(x - 14, 82, 28, 34);
    c.fillStyle = "#F0F0EC"; c.fillRect(x - 44, 52, 88, 16);
    c.fillStyle = "rgba(120,80,60,0.6)"; c.fillRect(x + (x < 256 ? -52 : 40), 120, 14, 4); c.fillRect(x + (x < 256 ? -50 : 38), 128, 12, 4);
  });
  c.fillStyle = "#1E3A58"; c.fillRect(110, 34, 292, 10);
  c.strokeStyle = "#0A0A0A"; c.lineWidth = 12; c.strokeRect(6, 6, 500, 148);
});
const PHOTO = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => {
  c.fillStyle = "#8A8478"; c.fillRect(x, y, w, h); const u = w / 12;
  c.fillStyle = "#3A3A40"; c.fillRect(x + 3 * u, y + 9 * u, 6 * u, h - 9 * u);
  c.fillStyle = "#C8B8A0"; c.fillRect(x + 3.5 * u, y + 3 * u, 5 * u, 5.4 * u);
  c.fillStyle = "#2A2A34"; c.fillRect(x + 3.2 * u, y + 2 * u, 5.6 * u, 1.6 * u); c.fillRect(x + 3 * u, y + 3.4 * u, 6 * u, 0.5 * u);
  c.fillStyle = "#EDE8DC"; c.fillRect(x + 4 * u, y + 4.2 * u, 1.4 * u, 0.4 * u); c.fillRect(x + 6.6 * u, y + 4.2 * u, 1.4 * u, 0.4 * u);
  c.fillStyle = "#1A1A1A"; c.fillRect(x + 4.4 * u, y + 5 * u, 0.7 * u, 0.7 * u); c.fillRect(x + 6.9 * u, y + 5 * u, 0.7 * u, 0.7 * u);
  c.fillStyle = "#EDE8DC"; c.fillRect(x + 4.6 * u, y + 6.4 * u, 2.8 * u, 0.6 * u);
  c.fillStyle = "#5A3A30"; c.fillRect(x + 5 * u, y + 7.3 * u, 2 * u, 0.4 * u);
  c.fillStyle = "#C8A040"; c.fillRect(x + 5.4 * u, y + 2.4 * u, 1.2 * u, 0.8 * u);
};
const paperTex = () => canvasTex("paper", 768, 1024, (c) => {
  c.fillStyle = "#E8DFC8"; c.fillRect(0, 0, 768, 1024);
  c.fillStyle = "rgba(120,100,60,0.08)"; for (let i = 0; i < 40; i++) c.fillRect(random(`pf${i}`) * 768, random(`pg${i}`) * 1024, 60, 40);
  c.fillStyle = "#1A1A1A"; c.textAlign = "center"; c.font = "900 64px Georgia, serif"; c.fillText("The Hollow Creek Herald", 384, 82);
  c.fillRect(30, 104, 708, 4); c.fillRect(30, 146, 708, 2);
  c.font = "bold 22px Georgia, serif"; c.fillText("TUESDAY, NOVEMBER 14, 1995  ·  25 CENTS", 384, 132);
  c.font = "900 76px Georgia, serif"; c.fillText("DRIVER SAVES GIRL,", 384, 232); c.fillText("GOES BACK FOR", 384, 314); c.fillText("THE OTHERS", 384, 396);
  c.fillRect(30, 420, 708, 2);
  PHOTO(c, 50, 440, 330, 330);
  c.font = "italic 20px Georgia, serif"; c.textAlign = "left"; c.fillText("Driver Walt Harmon, 61.", 52, 800);
  c.fillStyle = "#6A6458"; for (let i = 0; i < 15; i++) c.fillRect(410, 452 + i * 22, 300 - (i % 4 === 3 ? 90 : 0), 8);
  for (let i = 0; i < 8; i++) c.fillRect(50, 830 + i * 22, 660 - (i % 3 === 2 ? 140 : 0), 8);
});
const photoFrameTex = () => canvasTex("pframe", 256, 256, (c) => { PHOTO(c, 0, 0, 256, 256); });

// ------------------------------------------------------------------ textures
const useLook = () => {
  const X = useTex();
  return useMemo(() => ({
    X,
    asphalt: pixelTex("asp", ["#2A2E32", "#30343A", "#262A2E"], 16, [4, 40]),
    walk: pixelTex("walk", ["#8A9098", "#929AA2", "#80868E"], 16, [2, 40], (x) => (x % 8 === 0 ? "#6A7078" : null)),
    grass: pixelTex("dgr", ["#2A3A30", "#26342C", "#2E4034"], 16, [30, 30]),
    snow: pixelTex("snw", ["#DDE6F0", "#E8EEF6", "#D2DCE8"], 16, [30, 30]),
    stone: pixelTex("bst", ["#7A7C80", "#6E7074", "#86888C"], 16, [2, 1], (x, y) => (y % 8 === 0 || (x + (Math.floor(y / 8) % 2) * 8) % 16 === 0 ? "#4E5054" : null)),
    deck: pixelTex("bdk", ["#3A3C40", "#34363A", "#404246"], 16, [3, 12], (x, y) => (y % 16 === 0 ? "#26282C" : null)),
    water: pixelTex("wat", ["#1A2836", "#1E2E3E", "#16222E"], 16, [20, 20], (x, y) => ((x * 3 + y * 5) % 17 === 0 ? "#3A5068" : null)),
    seat: pixelTex("sea", ["#2A3E6A", "#24365E", "#30467A"], 8, [1, 1], (x, y) => ((x + y) % 4 === 0 ? "#B8443A" : null)),
    rubber: pixelTex("rub", ["#3A3C40", "#34363A"], 16, [2, 12], (x, y) => (y % 4 === 0 ? "#26282C" : null)),
    panel: pixelTex("pan", ["#D8D0BC", "#D0C8B4", "#E0D8C4"], 16, [12, 1], (x) => (x % 16 === 0 ? "#A8A090" : null)),
    tiles: pixelTex("ktl", ["#E8E4D8", "#DCD8CC"], 8, [8, 8], (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? "#9AB0C0" : null)),
    kwall: pixelTex("kwl", ["#E8D8B8", "#E0D0B0"], 16, [6, 3], (x) => (x % 8 === 0 ? "#D4C4A4" : null)),
    wood: pixelTex("kwd", ["#8A5A34", "#7E522E", "#96643C"], 16, [2, 1], (x, y) => (y % 5 === 4 ? "#5A3A20" : null)),
    hoodie: shirt("hood", "#B83A3A", "#A83434", (x, y) => (y === 6 && x > 1 && x < 6 ? "#8A2828" : x === 4 && y < 3 ? "#F4E8DC" : null)),
    jeans: shirt("jea", "#3A4A6A", "#34425E"),
    uniform: shirt("uni", "#22324A", "#1E2C42", (x, y) => (x === 2 && y === 2 ? "#E8C050" : x === 4 && y < 3 ? "#D8DCE4" : null)),
    navyP: shirt("nvp", "#1A2232", "#161E2C"),
    sweater: shirt("swe", "#6A8A7A", "#628272", (x, y) => (y % 3 === 0 ? "#7A9A8A" : null)),
    momP: shirt("mop", "#3A3440", "#342E3A"),
    blanket: shirt("bla", "#8A8478", "#7E786C", (x, y) => ((x + y) % 4 === 0 ? "#6A645A" : null)),
    girlP: shirt("gip", "#5A4A6A", "#544462"),
  }), [X]);
};
type Look = ReturnType<typeof useLook>;

// ------------------------------------------------------------------ what is happening at time t
/** Bus interior: is it moving, and how far open is the front door. */
const busMoving = (t: number) => !((t >= T.stopped + 0.6 && t < T.gotyou + 0.6) || (t >= T.ten && t < T.breakfast) || (t >= T.open && t < T.heavier + 2));
const doorOpen = (t: number) => {
  if (t >= T.open && t < T.mom) return 1;
  if (t >= T.hiss && t < T.ten) return ease(ramp(t, T.hiss + 0.25, T.hiss + 0.9)) * (1 - ease(ramp(t, T.gotyou + 0.4, T.gotyou + 1.0)));
  return 0;
};
/** How many of the dead sit behind the kid. */
const ghostCount = (t: number) => {
  if (t < T.town) return 6;
  if (t >= T.one && t < T.ten) return Math.min(6, 1 + Math.floor((t - T.one) / 0.5));
  if (t >= T.still) return 6;
  return 0;
};
const GHOSTS: [number, number][] = [[-0.92, 0.6], [0.5, 0.6], [-0.5, -0.4], [0.92, -0.4], [-0.92, -1.4], [0.5, -2.4]];
/** Where the bus is (its front, along z) in the outdoor sets, its door, how much it sinks, and whether the dead ride in its windows. */
const busOut = (t: number, set: string): { z: number; door: number; sink: number; ghosts: boolean; brake: boolean } | null => {
  const def = { door: 0, sink: 0, ghosts: false, brake: false };
  if (set === "town") {
    if (t < T.eleven) return { ...def, z: -6 + 7 * (t - T.town) };
    if (t >= T.took && t < T.just) return { ...def, z: 3.2 - 10 * Math.pow(1 - ease(ramp(t, T.took, T.took + 1.6)), 1.4), door: ease(ramp(t, T.took + 1.6, T.took + 2.1)), brake: true };
    if (t >= T.ten && t < T.breakfast) return { ...def, z: 14, door: 1, brake: true };
    return null;
  }
  if (set === "road") {
    if (t >= T.foggy && t < T.more) return { ...def, z: -2 + 7 * (t - T.foggy) };
    if (t >= T.open && t < T.mom) return { ...def, z: 24, door: ease(ramp(t, T.open + 0.1, T.open + 0.6)), sink: t >= T.heavier ? 0.22 * ease(ramp(t, T.heavier + 0.6, T.heavier + 1.6)) : 0, ghosts: t >= T.heavier + 0.9, brake: true };
    if (t >= T.after && t < T.fog) return { ...def, z: -4 + 9 * (t - T.after) };
    if (t >= T.fog && t < T.slowed) return { ...def, z: 6 + 7 * (t - T.fog) };
    if (t >= T.slowed && t < T.stopped) return { ...def, z: 14 + 4 * Math.sin(Math.PI / 2 * ramp(t, T.slowed, T.stopped)), brake: true };
    if (t >= T.stopped && t < T.hiss) return { ...def, z: 24 - 6 * Math.pow(1 - ease(ramp(t, T.stopped, T.stopped + 1.2)), 2), brake: true };
    if (t >= T.nobody2 && t < T.behind) return { ...def, z: 24, door: 1, brake: true };
    if (t >= T.still) return { ...def, z: 12 + 5 * (t - T.still), ghosts: true };
    return null;
  }
  return null;
};

// ------------------------------------------------------------------ the dead: dark sitting silhouettes with pale eyes
const Ghost: React.FC<{ p: V3; a: number; ry?: number; eyes?: boolean; col?: string }> = ({ p, a, ry = 0, eyes = true, col = "#141E2C" }) => {
  if (a <= 0.01) return null;
  const m = <meshStandardMaterial color={col} emissive={col === "#141E2C" ? "#000000" : "#3A5A88"} transparent opacity={0.72 * a} depthWrite={false} roughness={1} />;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.06, 0.18]}><boxGeometry args={[0.42, 0.14, 0.4]} />{m}</mesh>
      <mesh position={[0, 0.36, -0.02]}><boxGeometry args={[0.44, 0.6, 0.24]} />{m}</mesh>
      <mesh position={[0, 0.86, 0.0]}><boxGeometry args={[0.38, 0.38, 0.38]} />{m}</mesh>
      <Halo p={[0, 0.6, -0.02]} s={1.4} c={C.ghost} o={0.38 * a} />
      {eyes ? [-1, 1].map((k) => <mesh key={k} position={[k * 0.08, 0.88, 0.195]}><planeGeometry args={[0.06, 0.035]} /><meshBasicMaterial color="#DCEBFF" transparent opacity={a} toneMapped={false} /></mesh>) : null}
    </group>
  );
};

// ------------------------------------------------------------------ the BUS interior
const Seat: React.FC<{ x: number; z: number; L: Look; dent?: number }> = ({ x, z, L, dent = 0 }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, 0.44 - dent * 0.06, 0.02]} s={[0.86, 0.12, 0.46]} map={L.seat} />
    <Box p={[0, 0.78, -0.22]} s={[0.86, 0.6, 0.1]} map={L.seat} />
    <Box p={[0, 1.1, -0.22]} s={[0.86, 0.06, 0.12]} c="#C8CCD4" />
    <Box p={[0, 0.2, 0.02]} s={[0.06, 0.4, 0.06]} c="#5A5E66" />
  </group>
);
const BusInside: React.FC<{ t: number; L: Look; mood: Mood }> = ({ t, L }) => {
  const door = doorOpen(t), moving = busMoving(t);
  const flick = t >= T.hiss && t < T.gotyou ? 0.55 + 0.45 * (random(`fl${Math.floor(t * 12)}`) > 0.25 ? 1 : 0.2) : 1;
  const n = ghostCount(t);
  const dentSeat = t >= T.like + 0.3 ? ease(ramp(t, T.like + 0.3, T.like + 0.9)) : 0;
  const rows = [2.6, 1.6, 0.6, -0.4, -1.4, -2.4, -3.4, -4.4];
  const v = 9, sweep = moving ? t * v : 0;
  const kidFace = t < T.town ? "shock" : t >= T.behind ? "shock" : "neutral";
  return (
    <group>
      {/* floor, roof, walls with windows */}
      <Box p={[0, -0.05, -0.3]} s={[2.5, 0.1, 11.6]} map={L.rubber} />
      <Box p={[0, 2.3, -0.3]} s={[2.5, 0.1, 11.6]} c="#D8D4C8" />
      {[-1, 1].map((k) => <group key={k}>
        <Box p={[k * 1.22, 0.48, k < 0 ? -1.0 : -0.3]} s={[0.06, 0.96, k < 0 ? 9.8 : 11.6]} map={L.panel} />
        <Box p={[k * 1.22, 2.02, -0.3]} s={[0.06, 0.5, 11.6]} map={L.panel} />
        {Array.from({ length: 12 }, (_, i) => <Box key={i} p={[k * 1.22, 1.36, -5.9 + i * 1.0]} s={[0.07, 0.86, 0.1]} c="#8A8E96" />)}
        <Box p={[k * 1.21, 1.36, k < 0 ? -1.0 : -0.3]} s={[0.02, 0.8, k < 0 ? 9.8 : 11.6]} c="#9ABCD8" o={0.16} shadow={false} />
        <Box p={[k * 1.15, 1.8, -0.3]} s={[0.04, 0.04, 11.6]} c="#C8CCD4" />
      </group>)}
      <Box p={[0, 1.15, -6.1]} s={[2.5, 2.4, 0.1]} map={L.panel} />
      <Box p={[0, 1.4, -6.04]} s={[1.8, 0.7, 0.02]} c="#9ABCD8" o={0.18} shadow={false} />
      {/* front: dashboard, windshield, destination box, mirror */}
      <Box p={[0, 0.5, 5.3]} s={[2.5, 1.0, 0.3]} c="#2A2C30" />
      <Box p={[0, 1.55, 5.42]} s={[2.4, 1.1, 0.02]} c="#9ABCD8" o={0.12} shadow={false} />
      <Box p={[0, 2.18, 5.3]} s={[2.5, 0.25, 0.3]} c="#2A2C30" />
      <group position={[0, 2.0, 5.22]}>
        <Box p={[0, 0.12, 0.02]} s={[0.03, 0.12, 0.03]} c="#1A1A1A" />
        <Box p={[0, 0, 0.02]} s={[0.54, 0.2, 0.04]} c="#141414" />
        <Panel p={[0, 0, -0.002]} r={[0, PI, 0]} s={[0.5, 0.16]} map={mirrorTex()} glow={t >= T.mirror && t < T.ten ? 1.1 : 0.5} />
      </group>
      {/* the door (front right): two leaves that slide apart, steps down */}
      <Box p={[-1.22, 0.48, 4.95]} s={[0.06, 0.96, 0.7]} map={L.panel} />
      {[-1, 1].map((k) => <group key={`d${k}`} position={[-1.2, 1.05, 4.1 + k * (0.25 + door * 0.42)]}>
        <Box p={[0, 0, 0]} s={[0.04, 2.0, 0.48]} c="#4A5058" />
        <Box p={[0.005, 0.25, 0]} s={[0.03, 1.1, 0.36]} c="#9ABCD8" o={0.25} shadow={false} />
      </group>)}
      <Box p={[-0.95, -0.2, 4.1]} s={[0.5, 0.2, 1.0]} c="#3A3C40" />
      {door > 0.05 ? <><Puff p={[-1.4, 0.6, 4.1]} s={1.6 + door} c="#C8D8E8" o={0.25 * door} /><pointLight position={[-2.0, 1.3, 4.1]} intensity={3 * door} distance={4} color="#AFC8E8" /><Halo p={[-1.6, 1.2, 4.1]} s={2.4} c="#B8D0F0" o={0.35 * door} /></> : null}
      {/* poles and hand rails */}
      {[-0.28, 0.28].map((x) => [2.1, 0.1, -1.9, -3.9].map((z) => <Box key={`${x}${z}`} p={[x, 1.15, z]} s={[0.04, 2.3, 0.04]} c="#E8C050" />))}
      {[-0.32, 0.32].map((x) => <Box key={x} p={[x, 2.1, -0.5]} s={[0.035, 0.035, 9]} c="#C8CCD4" />)}
      {/* ceiling lights */}
      {[3, 0, -3].map((z, i) => <group key={z}>
        <Box p={[0, 2.24, z]} s={[0.5, 0.03, 1.6]} c="#FFF4DC" em={C.warm} emI={1.6 * flick} shadow={false} />
        <pointLight position={[0, 2.0, z]} intensity={(i === 0 ? 2.4 : 2.0) * flick} distance={5} decay={1.4} color={C.warm} />
      </group>)}
      {/* route map above the left windows */}
      <Panel p={[1.17, 1.95, 2.0]} r={[0, -PI / 2, 0]} s={[1.4, 0.3]}
        map={t >= T.more && t < T.bridge ? routeTex("more", random(`rf${Math.floor(t * 10)}`) > 0.3) : t >= T.route && t < T.ran ? routeTex("house") : routeTex("base")} glow={1.1} />
      {/* seats */}
      {rows.map((z) => [-1, 1].map((k) => <Seat key={`${z}${k}`} x={k * 0.72} z={z} L={L} dent={k > 0 && z === 0.6 ? dentSeat : 0} />))}
      {/* the driver's seat, wheel, and the driver */}
      <Box p={[0.7, 0.45, 4.25]} s={[0.6, 0.1, 0.55]} c="#2A2C30" /><Box p={[0.7, 0.85, 3.98]} s={[0.6, 0.8, 0.1]} c="#2A2C30" />
      <group position={[0.7, 1.05, 4.9]} rotation={[-0.9, 0, 0]}>
        <mesh><torusGeometry args={[0.22, 0.03, 8, 24]} /><meshStandardMaterial color="#1A1A1A" /></mesh>
        <Box p={[0, 0, 0]} s={[0.4, 0.04, 0.03]} c="#1A1A1A" />
      </group>
      <Driver t={t} L={L} />
      <pointLight position={[0.6, 1.25, 5.05]} intensity={1.8} distance={2.2} decay={1.5} color="#FFD8A8" />
      <Box p={[0.7, 1.02, 5.17]} s={[0.5, 0.12, 0.02]} c="#9AD0FF" em="#7AB8F0" emI={1.2} shadow={false} />
      {/* the kid */}
      <Person p={[-0.5, -0.06, 1.62]} s={0.9} shirt={L.hoodie} pants={L.jeans} hair="short" hairC="#3A2618" face={kidFace} sit armR={0.6} armL={0.6}
        headRy={t >= T.behind && t < T.mirror ? Math.sin(t * 7) * 0.03 : 0} blink={t >= T.just && t < T.behind && (t * 10) % 31 < 1.5 ? 1 : 0} />
      {t >= T.breath + 0.4 && t < T.mirror ? <Puff p={[-0.5, 1.28, 1.22 - 0.06 * Math.sin((t - T.breath) * 5)]} s={0.45 + 0.15 * Math.sin((t - T.breath) * 5)} c="#F0F6FF" o={0.6 + 0.25 * Math.sin((t - T.breath) * 5)} /> : null}
      {/* the dead, in the seats behind him */}
      {GHOSTS.map(([x, z], i) => <Ghost key={i} p={[x, 0.5, z]} a={i < n ? ease(ramp(t, T.one + i * 0.5, T.one + i * 0.5 + 0.5)) || (t < T.town || t >= T.still ? 1 : 0) : 0} />)}
      {t >= T.like + 0.3 && t < T.ten ? <><Ghost p={[0.72, 0.5, 0.6]} a={0.5 * ease(ramp(t, T.like + 0.3, T.like + 1.2))} eyes={false} col="#8AAAD8" /><Halo p={[0.72, 0.9, 0.6]} s={1.6} c={C.ghost} o={0.4 * ease(ramp(t, T.like + 0.3, T.like + 1.2))} /></> : null}
      {/* fog creeping down the aisle from the open door */}
      {t >= T.hiss && t < T.ten ? Array.from({ length: 10 }, (_, i) => {
        const k = clamp((t - T.hiss - 0.6 - i * 0.18) / 3.2);
        return k > 0 ? <Puff key={i} p={[-0.6 + k * 0.6 + (random(`fx${i}`) - 0.5) * 0.6, 0.15 + random(`fy${i}`) * 0.2, 4.0 - k * 7]} s={1.4 + k} c="#B8CCE0" o={0.28 * (1 - k * 0.6) * ramp(t, T.hiss + 0.6, T.hiss + 1.4)} /> : null;
      }) : null}
      {/* outside: lamps sweep past in the fog while the bus moves */}
      {Array.from({ length: 6 }, (_, i) => {
        const z = (((i * 9 - sweep) % 54) + 54) % 54 - 30;
        return <group key={i}>
          <Halo p={[i % 2 ? 3.6 : -3.6, 3.2, z]} s={3} c="#FFD8A0" o={0.5} />
          <Box p={[i % 2 ? 3.6 : -3.6, 1.6, z]} s={[0.1, 3.2, 0.1]} c="#2A3440" />
        </group>;
      })}
      {/* at the bridge: grey fog light through the windshield */}
      {!moving && t < T.ten ? <Halo p={[0, 1.2, 14]} s={14} c="#9AB4D0" o={0.35} /> : null}
      <Halo p={[0, 1.0, 16]} s={10} c="#FFE8B8" o={moving ? 0.25 : 0.1} />
    </group>
  );
};
const Driver: React.FC<{ t: number; L: Look }> = ({ t, L }) => {
  const talk = t >= T.whisper + 0.3 && t < T.ten;
  const face = talk ? "talk" : "happy";
  const mo = talk ? 0.5 + 0.5 * Math.sin(t * 22) : 0;
  return <Person p={[0.7, -0.08, 4.3]} sit shirt={L.uniform} pants={L.navyP} skin="#E8C4A4" hair="cap" hairC="#D8D8DC" face={face} mouthOpen={mo}
    armR={1.15} armL={1.15} headRy={t >= T.mirror && t < T.gotyou ? -0.15 : 0} />;
};

// ------------------------------------------------------------------ the bus from outside (front at z, facing +z; the door is on the -x side)
const BusOut: React.FC<{ z: number; door: number; sink: number; ghosts: boolean; brake: boolean; t: number }> = ({ z, door, sink, ghosts, brake, t }) => (
  <group position={[0, 0, z]}>
    <group position={[0, -sink, 0]}>
      <Box p={[0, 1.85, -5]} s={[2.5, 2.7, 10]} c="#2E5A6A" />
      <Box p={[0, 1.15, -5]} s={[2.52, 0.18, 10.02]} c="#E8DCC0" />
      <Box p={[0, 3.22, -5]} s={[2.3, 0.1, 9.6]} c="#24485A" />
      {/* side windows, lit amber; the dead in them */}
      {[-1, 1].map((k) => Array.from({ length: 6 }, (_, i) => {
        const wz = -1.8 - i * 1.4;
        if (k < 0 && i === 0) return null;
        return <group key={`${k}${i}`}>
          <Box p={[k * 1.255, 2.25, wz]} s={[0.02, 0.9, 1.2]} c="#FFE0A8" em="#FFB860" emI={1.3} shadow={false} />
          {ghosts && i > 0 ? <Box p={[k * 1.245, 2.1, wz]} s={[0.02, 0.6, 0.42]} c="#101822" o={0.85} shadow={false} /> : null}
          {ghosts && i > 0 ? <Box p={[k * 1.245, 2.55, wz]} s={[0.02, 0.36, 0.36]} c="#101822" o={0.85} shadow={false} /> : null}
        </group>;
      }))}
      {/* windshield, driver silhouette, destination sign */}
      <Box p={[0, 2.05, 0.01]} s={[2.3, 1.4, 0.02]} c="#FFE0A8" em="#FFB860" emI={0.9} shadow={false} />
      <Box p={[0.6, 2.2, -0.05]} s={[0.4, 0.7, 0.02]} c="#141C24" shadow={false} /><Box p={[0.6, 2.7, -0.05]} s={[0.32, 0.32, 0.02]} c="#141C24" shadow={false} />
      <Panel p={[0, 2.98, 0.02]} s={[2.0, 0.3]} map={destTex()} glow={1.5} />
      {/* the door: front right; inside, warm light */}
      <Box p={[-1.255, 1.55, -1.0]} s={[0.02, 2.1, 0.9]} c="#FFE8B8" em="#FFC070" emI={1.4} shadow={false} />
      {[-1, 1].map((k) => <Box key={k} p={[-1.27, 1.55, -1.0 + k * (0.22 + door * 0.36)]} s={[0.03, 2.1, 0.44]} c="#4A5058" />)}
      {door > 0.2 ? <pointLight position={[-2.0, 1.2, -1.0]} intensity={2.5 * door} distance={5} color="#FFC070" /> : null}
      {/* headlights and beams, tail lights */}
      {[-0.85, 0.85].map((x) => <group key={x}>
        <Box p={[x, 0.95, 0.02]} s={[0.36, 0.22, 0.04]} c="#FFF8E0" em="#FFF0C0" emI={3} shadow={false} />
        <Halo p={[x, 0.95, 0.3]} s={1.8} c="#FFF0C8" o={0.7} />
        <mesh position={[x, 0.85, 4.5]} rotation={[PI / 2 + 0.04, 0, 0]}><coneGeometry args={[1.6, 9, 16, 1, true]} /><meshBasicMaterial color="#FFE8C0" transparent opacity={0.07} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
        <Box p={[x, 1.0, -10.02]} s={[0.3, 0.3, 0.04]} c="#FF3A2A" em="#FF2010" emI={brake ? 3 : 1.2} shadow={false} />
        <Halo p={[x, 1.0, -10.2]} s={brake ? 1.6 : 0.9} c="#FF4A30" o={0.6} />
      </group>)}
      <spotLight position={[0, 1.0, 0.4]} target-position={[0, 0, 14]} angle={0.45} penumbra={0.6} intensity={18} distance={30} color="#FFE8C0" />
    </group>
    {[-1.5, -7.6].map((wz) => [-1.2, 1.2].map((x) => <mesh key={`${wz}${x}`} position={[x, 0.5, wz]} rotation={[0, 0, PI / 2]}><cylinderGeometry args={[0.5, 0.5, 0.3, 16]} /><meshStandardMaterial color="#141414" /></mesh>))}
  </group>
);

// ------------------------------------------------------------------ the ROAD to the old bridge
const Road: React.FC<{ t: number; L: Look; mood: Mood }> = ({ t, L, mood }) => {
  const past = mood === "past";
  const b = busOut(t, "road");
  const flick = random(`bl${Math.floor(t * 8)}`) > 0.3 ? 1 : 0.2;
  return (
    <group>
      <Box p={[0, -0.06, -6]} s={[80, 0.1, 68]} map={L.grass} />
      <Box p={[0, 0.0, -6]} s={[6, 0.04, 68]} map={L.asphalt} />
      {Array.from({ length: 12 }, (_, i) => <Box key={i} p={[0, 0.03, -36 + i * 5.5]} s={[0.14, 0.01, 2.4]} c="#D8C890" shadow={false} />)}
      {/* the bank and the river */}
      <Box p={[0, -2.6, 28.2]} s={[80, 5.2, 0.6]} map={L.stone} />
      <Box p={[0, -5.2, 60]} s={[80, 0.1, 64]} map={L.water} />
      {/* the bridge: deck, pillars, stone rails; broken off at z 52 */}
      <Box p={[0, -0.3, 40]} s={[6.4, 0.6, 24]} map={L.deck} />
      {[34, 42, 50].map((z) => <Box key={z} p={[0, -2.9, z]} s={[5, 4.6, 1.2]} map={L.stone} />)}
      {[-1, 1].map((k) => Array.from({ length: 20 }, (_, i) => {
        const z = 28.6 + i * 1.2;
        const broken = past ? (k > 0 && z > 39.8 && z < 43.4) : false;
        if (broken) return null;
        return <group key={`${k}${i}`}>
          <Box p={[k * 3.0, 0.45, z]} s={[0.3, 0.9, 0.3]} map={L.stone} />
          {i < 19 && !(past && k > 0 && z > 38.6 && z < 43.4) ? <Box p={[k * 3.0, 0.95, z + 0.6]} s={[0.24, 0.16, 1.2]} map={L.stone} /> : null}
        </group>;
      }))}
      {past ? <><Box p={[3.4, 0.2, 41]} s={[0.24, 0.16, 1.2]} map={L.stone} r={[0.4, 0.5, 0.9]} /><Box p={[3.8, -1.2, 42.2]} s={[0.3, 0.9, 0.3]} map={L.stone} r={[0.6, 0, 1.1]} />
        <Box p={[2.2, 0.03, 41.5]} s={[1.6, 0.02, 2.6]} c="#141414" o={0.5} r={[0, 0.5, 0]} shadow={false} /></> : null}
      {/* the broken end: jagged blocks, the old barrier */}
      {Array.from({ length: 8 }, (_, i) => <Box key={i} p={[-2.8 + i * 0.8, -0.3 - (i % 3) * 0.12, 52.1 + (i % 2) * 0.4]} s={[0.8, 0.5, 0.6 + (i % 3) * 0.3]} map={L.deck} r={[0.1 * (i % 2), 0, (i % 3 - 1) * 0.15]} />)}
      {/* old lamps on the bridge, one dying */}
      {[[3.0, 30], [-3.0, 38], [3.0, 46]].map(([x, z], i) => <group key={i}>
        <Box p={[x, 1.9, z]} s={[0.12, 3.0, 0.12]} c="#2A2E34" />
        <Box p={[x - Math.sign(x) * 0.3, 3.4, z]} s={[0.5, 0.08, 0.08]} c="#2A2E34" />
        <Box p={[x - Math.sign(x) * 0.5, 3.25, z]} s={[0.22, 0.22, 0.22]} c="#FFE8B8" em="#FFC870" emI={i === 1 ? 2 * flick : 2} shadow={false} />
        <Halo p={[x - Math.sign(x) * 0.5, 3.25, z]} s={2.4} c="#FFD89A" o={i === 1 ? 0.4 * flick : 0.4} />
        <pointLight position={[x - Math.sign(x) * 0.5, 3.0, z]} intensity={i === 1 ? 2 * flick : 2} distance={7} color="#FFC870" />
      </group>)}
      {/* along the road: trees, lamps, stop 11 */}
      {[-24, -16, -8, 0, 8, 16, 22].map((z, i) => <Tree key={z} p={[i % 2 ? 6 : -6.5, 0, z + (i % 3)]} T={L.X} h={4} s={1.2} />)}
      {[-20, -4, 12].map((z) => <Lamp key={z} x={3.6} z={z} night={1} />)}
      <group position={[-2.2, 0, 2]}>
        <Box p={[0, 1.1, 0]} s={[0.08, 2.2, 0.08]} c="#8A8E96" />
        <Panel p={[0, 2.1, -0.03]} r={[0, PI, 0]} s={[0.56, 0.7]} map={stopTex()} glow={0.9} />
        <Box p={[0, 2.1, 0]} s={[0.6, 0.74, 0.03]} c="#1E4A8A" />
      </group>
      {/* fog banks drifting over the road */}
      {Array.from({ length: 14 }, (_, i) => {
        const z = ((i * 7 + t * (t >= T.fog && t < T.slowed ? 3.0 : 0.8)) % 70) - 20;
        return <Puff key={i} p={[(random(`fbx${i}`) - 0.5) * 14, 0.6 + random(`fby${i}`) * 1.5, z]} s={10 + random(`fbs${i}`) * 6} c={past ? "#B8B0A0" : "#8AA0B8"} o={0.16} />;
      })}
      {/* the bus */}
      {b ? <BusOut {...b} t={t} /> : null}
      {/* thirty years ago: the girl on the bank, wrapped in a blanket */}
      {past ? <Person p={[-4.5, 0, 26.5]} s={0.7} ry={0.4} shirt={L.blanket} pants={L.girlP} hair="sis" hairC="#5A3A22" face="sad" armR={0.9} armL={0.9} armRz={-0.3} armLz={-0.3} /> : null}
    </group>
  );
};

// ------------------------------------------------------------------ the TOWN street (winter)
const Town: React.FC<{ t: number; L: Look }> = ({ t, L }) => {
  const b = busOut(t, "town");
  const snow = useMemo(() => {
    const g = new THREE.BufferGeometry(), n = 700, a = new Float32Array(n * 3);
    g.setAttribute("position", new THREE.BufferAttribute(a, 3)); return g;
  }, []);
  const pos = snow.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < 700; i++) {
    const y = ((random(`sy${i}`) * 9 - t * (0.7 + random(`sv${i}`) * 0.4)) % 9 + 9) % 9;
    pos.setXYZ(i, (random(`sx${i}`) - 0.5) * 24 + Math.sin(t + i) * 0.2, y, (random(`sz${i}`) - 0.5) * 40 + 4);
  }
  pos.needsUpdate = true;
  const runK = t >= T.ran ? ease(ramp(t, T.ran + 0.1, T.ran + 1.6)) : 0;
  return (
    <group>
      <Box p={[0, -0.06, 0]} s={[80, 0.1, 90]} map={L.snow} />
      <Box p={[0, 0.0, 0]} s={[8, 0.04, 90]} map={L.asphalt} />
      {[-1, 1].map((k) => <Box key={k} p={[k * 5, 0.06, 0]} s={[2, 0.12, 90]} map={L.walk} />)}
      {Array.from({ length: 14 }, (_, i) => <Box key={i} p={[0, 0.03, -36 + i * 6]} s={[0.14, 0.01, 2.4]} c="#D8C890" shadow={false} />)}
      {[-30, -22, -14, -6, 4, 20, 28].map((z, i) => <House key={`l${z}`} x={-8.5} z={z} i={i} night={1} />)}
      <House x={-8.5} z={12} i={4} night={1} c="#C8B8A0" />
      {[-30, -22, -14, -6, 2, 10, 18, 26].map((z, i) => <House key={`r${z}`} x={8.5} z={z} i={i + 3} night={1} />)}
      {/* the kid's porch light */}
      <Box p={[-6.95, 2.6, 13.2]} s={[0.16, 0.2, 0.16]} c="#FFF0C8" em="#FFC870" emI={2.5} shadow={false} />
      <Halo p={[-6.85, 2.6, 13.2]} s={2.2} c="#FFD89A" o={0.6} />
      <pointLight position={[-6.4, 2.4, 13.2]} intensity={3} distance={6} color="#FFC870" />
      {[-24, -8, 8, 24].map((z) => <Lamp key={z} x={-4.4} z={z} night={1} />)}
      {[-16, 0, 16].map((z) => <Lamp key={z} x={4.4} z={z} night={1} />)}
      {/* the bus shelter */}
      <group position={[-4.9, 0, 0]}>
        <Box p={[-0.6, 1.2, 0]} s={[0.08, 2.4, 2.4]} c="#9ABCD8" o={0.3} />
        <Box p={[0, 2.45, 0]} s={[1.4, 0.1, 2.6]} c="#3A4A5A" />
        {[[-0.6, -1.2], [-0.6, 1.2], [0.6, -1.2], [0.6, 1.2]].map(([x, z], i) => <Box key={i} p={[x, 1.2, z]} s={[0.08, 2.4, 0.08]} c="#3A4A5A" />)}
        <Box p={[-0.35, 0.45, 0]} s={[0.4, 0.06, 1.8]} c="#5A4A3A" />
        <Box p={[0.62, 1.5, -1.25]} s={[0.05, 0.9, 0.6]} c="#FFF0D0" em="#FFD8A0" emI={0.8} shadow={false} />
        <Panel p={[0.66, 2.0, -1.25]} r={[0, PI / 2, 0]} s={[0.5, 0.62]} map={stopTex()} glow={0.9} />
        <pointLight position={[0, 2.2, 0]} intensity={1.6} distance={4} color="#FFE0B0" />
      </group>
      {/* the kid: waiting at the shelter, then running home */}
      {t >= T.winter && t < T.just ? <Person p={[-4.6, 0, 0.2]} ry={PI / 2} s={0.9} shirt={L.hoodie} pants={L.jeans} hair="short" hairC="#3A2618" face="sad" armR={0.25} armL={0.25} armRz={-0.15} armLz={-0.15} /> : null}
      {t >= T.ran ? <Person p={[-1.6 - runK * 4.6, 0, 13.0 - runK * 0.8]} ry={-PI / 2} s={0.9} shirt={L.hoodie} pants={L.jeans} hair="short" hairC="#3A2618" face="shock"
        legSwing={Math.sin(t * 16) * 0.7 * (runK < 1 ? 1 : 0)} armR={Math.sin(t * 16) * 0.8} armL={-Math.sin(t * 16) * 0.8} lean={0.15} /> : null}
      {b ? <BusOut {...b} t={t} /> : null}
      <points geometry={snow}><pointsMaterial size={0.07} color="#F4F8FF" transparent opacity={0.85} /></points>
    </group>
  );
};

// ------------------------------------------------------------------ mom's KITCHEN
const Kitchen: React.FC<{ t: number; L: Look; mood: Mood }> = ({ t, L, mood }) => {
  const day = mood === "morning";
  const pale = t >= T.pale ? ease(ramp(t, T.pale + 0.2, T.pale + 1.2)) : 0;
  const skin = new THREE.Color("#F0CCAA").lerp(new THREE.Color("#D8D8D4"), pale * 0.7).getStyle();
  const momFace = day ? (t >= T.pale && t < T.paper ? "shock" : t >= T.paper ? "sad" : "neutral") : t >= T.dont ? "focus" : "talk";
  const paper = day && t >= T.paper;
  return (
    <group>
      <Box p={[0, -0.05, 0]} s={[6.4, 0.1, 6.4]} map={L.tiles} />
      <Box p={[0, 2.85, 0]} s={[6.4, 0.1, 6.4]} c="#EDE6D6" />
      <Box p={[0, 1.4, -3.1]} s={[6.4, 2.9, 0.1]} map={L.kwall} />
      <Box p={[-3.1, 1.4, 0]} s={[0.1, 2.9, 6.4]} map={L.kwall} /><Box p={[3.1, 1.4, 0]} s={[0.1, 2.9, 6.4]} map={L.kwall} />
      <Box p={[0, 1.4, 3.1]} s={[6.4, 2.9, 0.1]} map={L.kwall} />
      {/* the window: night blue or morning sun */}
      <Box p={[0, 1.6, -3.04]} s={[1.6, 1.1, 0.02]} c={day ? "#FFF4D8" : "#1A2A40"} em={day ? "#FFE8B0" : "#14243A"} emI={day ? 1.2 : 0.6} shadow={false} />
      <Box p={[0, 1.6, -3.0]} s={[0.06, 1.1, 0.04]} c="#F4F0E8" /><Box p={[0, 1.6, -3.0]} s={[1.6, 0.06, 0.04]} c="#F4F0E8" />
      <Box p={[0, 1.02, -2.95]} s={[1.8, 0.06, 0.2]} c="#F4F0E8" />
      {day ? <Halo p={[0, 1.6, -2.6]} s={3.5} c="#FFE8B0" o={0.45} /> : null}
      {/* counter, fridge */}
      <Box p={[-2.75, 0.45, -1]} s={[0.6, 0.9, 3.6]} map={L.wood} /><Box p={[-2.75, 0.92, -1]} s={[0.66, 0.05, 3.7]} c="#D8D0C0" />
      <Box p={[2.65, 0.95, -2.3]} s={[0.8, 1.9, 0.8]} c="#E8ECEE" /><Box p={[2.24, 1.2, -2.3]} s={[0.04, 0.5, 0.04]} c="#8A8E96" />
      {/* table and chairs */}
      <Box p={[0, 0.73, 0]} s={[1.6, 0.06, 1.1]} map={L.wood} />
      {[[-0.7, -0.45], [0.7, -0.45], [-0.7, 0.45], [0.7, 0.45]].map(([x, z], i) => <Box key={i} p={[x, 0.36, z]} s={[0.06, 0.72, 0.06]} c="#5A3A20" />)}
      {[-1, 1].map((k) => <group key={k} position={[0, 0, k * 0.85]}>
        <Box p={[0, 0.44, 0]} s={[0.5, 0.06, 0.46]} c="#7A4A2A" /><Box p={[0, 0.8, k * 0.24]} s={[0.5, 0.7, 0.06]} c="#7A4A2A" />
      </group>)}
      {/* mugs, bowls */}
      <Box p={[0.45, 0.82, -0.25]} s={[0.1, 0.12, 0.1]} c="#E85A4A" /><Box p={[-0.5, 0.82, 0.3]} s={[0.1, 0.12, 0.1]} c="#4A8AE8" />
      {day ? <><Box p={[0.35, 0.79, 0.3]} s={[0.2, 0.06, 0.2]} c="#F4F4F0" /><Box p={[0.35, 0.82, 0.3]} s={[0.16, 0.02, 0.16]} c="#E8C070" shadow={false} /></> : null}
      {paper ? <group position={[0, 0.765, 0]}><Box p={[0, -0.003, 0]} s={[0.44, 0.004, 0.58]} c="#D8CFB8" /><Panel p={[0, 0.002, 0]} r={[-PI / 2, 0, 0]} s={[0.42, 0.56]} map={paperTex()} /></group> : null}
      {/* the lamp over the table */}
      <Box p={[0, 2.5, 0]} s={[0.02, 0.7, 0.02]} c="#2A2A2A" />
      <Box p={[0, 2.12, 0]} s={[0.5, 0.18, 0.5]} c="#3A5A4A" />
      <Box p={[0, 2.02, 0]} s={[0.3, 0.03, 0.3]} c="#FFF4D8" em="#FFD890" emI={2} shadow={false} />
      <Halo p={[0, 1.98, 0]} s={1.6} c="#FFD890" o={day ? 0.15 : 0.5} />
      <pointLight position={[0, 1.8, 0]} intensity={day ? 1.2 : 5} distance={6} decay={1.5} color="#FFD890" castShadow={!day} />
      {/* mom and the kid */}
      <Person p={[0, -0.12, -0.8]} sit shirt={L.sweater} pants={L.momP} skin={skin} hair="mom" hairC="#5A3A22" face={momFace as any} mouthOpen={momFace === "talk" ? 0.5 + 0.5 * Math.sin(t * 18) : 0}
        armR={!day && t >= T.dont ? 1.45 : day && t >= T.paper ? 1.1 : 0.9} armRz={!day && t >= T.dont ? -0.15 : 0} armL={0.9} headRx={t >= T.pale && day ? -0.05 : 0} />
      <Person p={[0, -0.1, 0.82]} ry={PI} sit s={0.9} shirt={L.hoodie} pants={L.jeans} hair="short" hairC="#3A2618" face={day && t >= T.paper ? "shock" : "neutral"} armR={0.9} armL={0.9} />
    </group>
  );
};

// ------------------------------------------------------------------ lights
const Lights: React.FC<{ mood: Mood; set: string }> = ({ mood, set }) => {
  const P = {
    night: { bg: "#16222E", fog: set === "bus" ? ["#1E2C3A", 9, 40] : set === "town" ? ["#24323F", 10, 55] : ["#34485C", 5, 38], hemi: ["#9AB8D8", "#141C24", set === "bus" ? 0.35 : 0.55], sun: ["#A8C4E8", 0.45] },
    home: { bg: "#0E141C", fog: ["#0E141C", 12, 40], hemi: ["#7A90B0", "#1A1410", 0.3], sun: ["#8AA0C8", 0.1] },
    past: { bg: "#7A7A80", fog: ["#8A8A90", 5, 40], hemi: ["#E0DCD0", "#4A4640", 0.9], sun: ["#F0E8D8", 0.6] },
    morning: { bg: "#F0E8D8", fog: ["#F0E8D8", 14, 40], hemi: ["#FFF4DC", "#7A7060", 1.0], sun: ["#FFE4B0", 1.6] },
  }[mood];
  return (
    <>
      <color attach="background" args={[P.bg]} />
      <fog attach="fog" args={P.fog as [string, number, number]} />
      <hemisphereLight args={P.hemi as [string, string, number]} />
      <directionalLight position={set === "kitchen" ? [-1, 6, -8] : [-8, 14, -6]} intensity={P.sun[1] as number} color={P.sun[0] as string} castShadow
        shadow-mapSize={[4096, 4096]} shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={20} shadow-camera-bottom={-16} shadow-camera-far={70} shadow-bias={-0.0005} />
      {set === "kitchen" && mood === "morning" ? <pointLight position={[0, 1.8, -2.4]} intensity={6} distance={8} color="#FFE4B0" /> : null}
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
  const rumble = sh.set === "bus" && busMoving(t) ? 0.004 : 0;
  pos = [pos[0] + (random(`sx${f}`) - 0.5) * sk * 0.1 + Math.sin(t * 0.9) * 0.008, pos[1] + (random(`sy${f}`) - 0.5) * (sk * 0.1 + rumble) + Math.sin(t * 1.3) * 0.006, pos[2]];
  const mood = sh.mood;
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: mood === "morning" ? 1.0 : 1.2 }}>
      <CameraRig pos={pos} look={look} fov={sh.fov} />
      <Lights mood={mood} set={sh.set} />
      {sh.set === "bus" ? <BusInside t={t} L={L} mood={mood} /> : sh.set === "road" ? <Road t={t} L={L} mood={mood} /> : sh.set === "town" ? <Town t={t} L={L} /> : <Kitchen t={t} L={L} mood={mood} />}
    </ThreeCanvas>
  );
};
