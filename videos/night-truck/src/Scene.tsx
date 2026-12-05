import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { SHOTS, T, TOTAL, shotAt, type Mood, type V3 } from "./story";
import { Box, Panel, Person, Head, Dog, Tree, CameraRig, useTex, canvasTex, pixelTex, shirt, ramp, ease, clamp, lerp3 } from "./kit";

// "In this town, the ice cream truck comes at 3 a.m." One world: Maple Street at night in neon violet, the hero's house
// (with a real upstairs bedroom behind blinds), Mr. Grady's porch, and a separate kitchen for the morning.
const PI = Math.PI;
const NEON = { pink: "#E868C8", violet: "#9A6AF0", lilac: "#C4A0F4", cyan: "#7AD8EC" };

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
const noteTex = () => canvasTex("note", 64, 64, (c) => {
  c.fillStyle = "#fff"; c.beginPath(); c.ellipse(22, 48, 12, 9, -0.4, 0, 2 * PI); c.fill();
  c.fillRect(31, 10, 5, 38); c.beginPath(); c.moveTo(36, 10); c.quadraticCurveTo(54, 18, 50, 34); c.quadraticCurveTo(48, 24, 36, 22); c.fill();
});
const rulesTex = () => canvasTex("rules", 512, 440, (c) => {
  c.fillStyle = "#E6D8BC"; c.fillRect(0, 0, 512, 440);
  for (let y = 0; y < 440; y += 55) { c.fillStyle = "rgba(90,60,30,0.18)"; c.fillRect(0, y, 512, 3); }
  c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = "#2A1A3A";
  c.font = "900 50px Arial Black, Arial"; c.textAlign = "center"; c.fillText("MAPLE ST. RULES", 256, 52);
  c.font = "bold 30px Arial, sans-serif"; c.textAlign = "left";
  c.fillText("AFTER 3 A.M.:", 40, 118);
  c.fillText("1. DON'T OPEN YOUR WINDOW", 40, 186);
  c.fillText("2. DON'T LOOK AT THE DRIVER", 40, 252);
  c.fillStyle = "#C0102A"; c.font = "900 52px Arial Black, Arial"; c.fillText("3. NEVER WAVE", 40, 350);
  c.fillRect(40, 384, 420, 8);
});
const clockTex = (txt: string) => canvasTex(`clk${txt}`, 256, 128, (c) => {
  c.fillStyle = "#0A0610"; c.fillRect(0, 0, 256, 128);
  c.fillStyle = "#FF2A4A"; c.shadowColor = "#FF2A4A"; c.shadowBlur = 18; c.font = "bold 92px 'Courier New', monospace"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, 128, 68);
});
const napkinTex = () => canvasTex("napkin", 256, 256, (c) => {
  c.fillStyle = "#F6F2EC"; c.fillRect(0, 0, 256, 256);
  c.strokeStyle = "rgba(0,0,0,0.08)"; c.lineWidth = 2; for (let i = 16; i < 256; i += 22) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 256); c.stroke(); }
  c.fillStyle = "#D0106A"; c.font = "italic bold 96px 'Comic Sans MS', cursive"; c.textAlign = "center"; c.textBaseline = "middle"; c.rotate(-0.12); c.fillText("LEO", 118, 128);
  c.font = "bold 50px Arial"; c.fillText(":)", 150, 200);
});

// ------------------------------------------------------------------ textures
const useLook = () => {
  const X = useTex();
  return useMemo(() => ({
    X,
    grass: pixelTex("gra", ["#4E8A40", "#46803A", "#58964A", "#427836"], 16, [60, 60]),
    asphalt: pixelTex("asp", ["#2E2C36", "#34323C", "#2A2832", "#383640"], 16, [8, 60]),
    walk: pixelTex("walk", ["#A8A4AE", "#B0ACB6", "#9C98A2"], 16, [2, 60], (x, y) => (y % 8 === 0 ? "#86828C" : null)),
    sidingW: pixelTex("sidw", ["#E8E0D0", "#DED6C6", "#F0E8D8"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#B8B0A0" : null)),
    sidingB: pixelTex("sidb", ["#8AA6D0", "#809CC6", "#94B0DA"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#6680AA" : null)),
    sidingY: pixelTex("sidy", ["#E8D27A", "#DEC870", "#F0DA84"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#B8A458" : null)),
    sidingG: pixelTex("sidg", ["#8AB8A0", "#80AE96", "#94C2AA"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#66947E" : null)),
    sidingP: pixelTex("sidp", ["#D8A8C8", "#CE9EBE", "#E2B2D2"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#AA7C9C" : null)),
    shingle: pixelTex("shi", ["#4A3A4E", "#423446", "#524256"], 16, [4, 4], (x, y) => ((x + (Math.floor(y / 3) % 2) * 2) % 4 === 0 || y % 3 === 0 ? "#2E2432" : null)),
    plank: pixelTex("plk", ["#B88A5A", "#AC7E50", "#C49466"], 16, [3, 3], (x, y) => (y % 4 === 3 ? "#8A6238" : null)),
    wallIn: pixelTex("win", ["#6A5A9A", "#625290", "#7262A4"], 16, [5, 3], (x) => (x % 6 === 0 ? "#5A4A88" : null)),
    floor: pixelTex("flo", ["#7A5434", "#6E4A2C", "#86603C"], 16, [6, 6], (x, y) => (y % 4 === 3 ? "#5A3A20" : null)),
    pj: pixelTex("pj", ["#3A5AA8", "#34529C"], 8, [1, 1], (x) => (x % 4 === 0 ? "#6A8AD8" : null)),
    dino: shirt("dino", "#3AB86A", "#34AC62", (x, y) => (y === 3 && x > 1 && x < 6 ? "#FFE04A" : null)),
    unif: shirt("unif", "#F4F0F8", "#EAE4F0", (x, y) => (y % 3 === 0 ? "#E058C8" : null)),
    unifP: shirt("unifp", "#3A2A4A", "#342640"),
    cardi: shirt("cardi", "#6A8A5A", "#608050", (x, y) => (x === 4 ? "#E8E0C8" : null)),
    brownP: shirt("brp", "#6A5040", "#60483A"),
    blanket: pixelTex("bla", ["#7A4AC8", "#7044BC"], 8, [2, 2], (x, y) => ((x + y) % 4 === 0 ? "#A47AE8" : null)),
    stripe: pixelTex("stp", ["#FF6AD0", "#FFFFFF"], 8, [1, 1], (x) => (x % 4 < 2 ? "#FF6AD0" : "#FFFFFF")),
    shutter: pixelTex("shu", ["#C8C0D0", "#BEB6C6"], 8, [1, 3], (x, y) => (y % 2 === 0 ? "#9A92A6" : null)),
    tileK: pixelTex("tik", ["#F4ECF4", "#E8A8D8"], 8, [8, 8], (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? "#E8A8D8" : "#F4ECF4")),
    waffle: pixelTex("waf", ["#D8A060", "#C8904E"], 8, [2, 2], (x, y) => ((x + y) % 4 === 0 || (x - y + 8) % 4 === 0 ? "#A8743A" : null)),
  }), [X]);
};
type Look = ReturnType<typeof useLook>;

// ------------------------------------------------------------------ props
/** An ice cream cone, tip down, origin at the scoop's base. */
const Cone: React.FC<{ p?: V3; r?: V3; s?: number; L: Look; scoop?: string }> = ({ p = [0, 0, 0], r, s = 1, L, scoop = "#FF8AD8" }) => (
  <group position={p} rotation={r} scale={s}>
    <mesh position={[0, -0.14, 0]} rotation={[PI, 0, 0]}><coneGeometry args={[0.095, 0.28, 8]} /><meshStandardMaterial map={L.waffle} roughness={0.8} /></mesh>
    <mesh position={[0, 0.05, 0]}><sphereGeometry args={[0.11, 12, 10]} /><meshStandardMaterial color={scoop} roughness={0.35} emissive={scoop} emissiveIntensity={0.15} /></mesh>
    <mesh position={[0, -0.005, 0]}><torusGeometry args={[0.1, 0.025, 6, 14]} /><meshStandardMaterial color={scoop} roughness={0.35} /></mesh>
    <mesh position={[0, 0.17, 0]}><sphereGeometry args={[0.03, 8, 6]} /><meshStandardMaterial color="#E0102A" roughness={0.2} /></mesh>
  </group>
);
const Notes: React.FC<{ t: number; at: V3 }> = ({ t, at }) => (
  <group position={at}>
    {Array.from({ length: 9 }, (_, i) => {
      const a = (t * 0.45 + i / 9) % 1, sw = Math.sin(t * 3 + i * 1.7) * 0.25;
      return <sprite key={i} position={[-a * 2.2 + sw, a * 2.6, Math.sin(i * 2.1) * 0.6 + sw * 0.5]} scale={[0.26, 0.26, 0.26]}>
        <spriteMaterial map={noteTex()} color={i % 3 === 0 ? NEON.cyan : i % 3 === 1 ? NEON.pink : NEON.lilac} transparent opacity={Math.sin(a * PI) * 0.9} depthWrite={false} toneMapped={false} rotation={Math.sin(t * 4 + i) * 0.5} />
      </sprite>;
    })}
  </group>
);
const Lamp: React.FC<{ x: number; z: number; on?: boolean }> = ({ x, z, on = true }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, 1.4, 0]} s={[0.1, 2.8, 0.1]} c="#1E1A26" />
    <Box p={[-Math.sign(x) * 0.3, 2.82, 0]} s={[0.7, 0.08, 0.1]} c="#1E1A26" />
    <Box p={[-Math.sign(x) * 0.6, 2.72, 0]} s={[0.3, 0.14, 0.24]} c={on ? "#E8C8FF" : "#4A4250"} em={on ? NEON.lilac : undefined} emI={2.6} />
    {on ? <>
      <pointLight position={[-Math.sign(x) * 0.6, 2.4, 0]} intensity={3.2} distance={7.5} decay={1.4} color="#B090F0" />
      <Halo p={[-Math.sign(x) * 0.6, 2.7, 0]} s={1.8} c={NEON.lilac} o={0.55} /><Halo p={[-Math.sign(x) * 0.6, 2.7, 0]} s={0.6} c="#F0E0FF" o={0.8} />
      <mesh position={[-Math.sign(x) * 0.6, 1.36, 0]}><coneGeometry args={[1.15, 2.72, 24, 1, true]} /><meshBasicMaterial color="#B070FF" transparent opacity={0.05} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </> : null}
  </group>
);
const Fence: React.FC<{ x: number; z0: number; z1: number; gap?: [number, number] }> = ({ x, z0, z1, gap }) => (
  <group>
    {Array.from({ length: Math.floor((z1 - z0) / 0.3) + 1 }, (_, i) => { const z = z0 + i * 0.3; if (gap && z > gap[0] && z < gap[1]) return null; return <Box key={i} p={[x, 0.38, z]} s={[0.06, 0.76, 0.12]} c="#E8E4EC" />; })}
    {gap ? <><Box p={[x, 0.5, (z0 + gap[0]) / 2]} s={[0.04, 0.06, gap[0] - z0]} c="#E8E4EC" /><Box p={[x, 0.5, (gap[1] + z1) / 2]} s={[0.04, 0.06, z1 - gap[1]]} c="#E8E4EC" /></>
      : <Box p={[x, 0.5, (z0 + z1) / 2]} s={[0.04, 0.06, z1 - z0]} c="#E8E4EC" />}
  </group>
);
const Bush: React.FC<{ p: V3; s?: number; L: Look }> = ({ p, s = 1, L }) => (
  <group position={p} scale={s}><Box p={[0, 0.3, 0]} s={[0.8, 0.6, 0.7]} map={L.X.leaf} /><Box p={[0.15, 0.6, 0.05]} s={[0.5, 0.3, 0.5]} map={L.X.leaf} /></group>
);
const flick = (t: number, off: number, seed: string) => (t < off ? 1 : t < off + 0.7 ? (random(`${seed}${Math.floor(t * 18)}`) > 0.45 ? 1 : 0) : 0);

/** A summer house, front toward local +z: porch, porch light (flickers off at `off`), curtains closing at `closeAt`. */
const House: React.FC<{ p: V3; ry: number; L: Look; tex: THREE.Texture; t: number; off?: number; night: boolean; closeAt?: number[]; door?: number; seed: string }> =
  ({ p, ry, L, tex, t, off = 1e9, night, closeAt = [], door = 0, seed }) => {
  const w = 3.6, h = 4.4, d = 3.4;
  const pl = night ? flick(t, off, seed) : 0;
  const win = (x: number, y: number, k: number) => {
    const lit = night && random(`lit${seed}${k}`) < 0.55;
    const ca = closeAt[k] ?? 1e9, cl = ease(ramp(t, ca, ca + 0.4));
    return (
      <group key={k} position={[x, y, d / 2 + 0.01]}>
        <Box p={[0, 0, 0]} s={[0.8, 0.95, 0.04]} c={lit || closeAt[k] ? "#FFD0F0" : night ? "#1A1430" : "#9AC0E0"} em={lit || closeAt[k] ? "#FF90D8" : undefined} emI={lit || closeAt[k] ? 1.2 : 0} shadow={false} />
        {lit || closeAt[k] ? [-1, 1].map((sx) => <Box key={sx} p={[sx * (0.38 - cl * 0.19), 0, 0.03]} s={[0.04 + cl * 0.38, 0.9, 0.02]} c="#7A3A9A" em="#5A1A7A" emI={0.4} shadow={false} />) : null}
        <Box p={[0, 0, 0.05]} s={[0.04, 0.95, 0.02]} c="#F0ECF4" shadow={false} /><Box p={[0, 0, 0.05]} s={[0.8, 0.04, 0.02]} c="#F0ECF4" shadow={false} />
        <Box p={[0, -0.52, 0.06]} s={[0.94, 0.08, 0.14]} c="#F0ECF4" />
        {[-1, 1].map((sx) => <Box key={`sh${sx}`} p={[sx * 0.52, 0, 0.04]} s={[0.2, 0.98, 0.04]} c="#3A2A4A" />)}
        {lit ? <Halo p={[0, 0, 0.25]} s={1.4} c="#FF90D8" o={0.25} /> : null}
      </group>
    );
  };
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Box p={[0, h / 2, 0]} s={[w, h, d]} map={tex} />
      {[-1, 1].map((k) => <Box key={k} p={[k * w * 0.27, h + 0.62, 0]} s={[w * 0.62, 0.14, d + 0.5]} map={L.shingle} r={[0, 0, -k * 0.6]} />)}
      <Box p={[0, h + 0.4, 0]} s={[w * 0.7, 0.8, d - 0.1]} map={tex} />
      <Box p={[w * 0.26, h + 1.0, -0.5]} s={[0.4, 1.0, 0.4]} map={L.X.brick} />
      {/* door, porch, porch light */}
      <Box p={[0, 1.05, d / 2 + 0.005]} s={[0.96, 2.06, 0.02]} c="#06040A" shadow={false} />
      <group position={[-0.45, 0.25, d / 2 + 0.02]} rotation={[0, -door * 1.4, 0]}><Box p={[0.45, 0.8, 0]} s={[0.9, 1.65, 0.07]} c="#5A2E4A" /><Box p={[0.78, 0.8, 0.05]} s={[0.06, 0.06, 0.04]} c="#E8C060" /></group>
      <Box p={[0, 0.12, d / 2 + 0.6]} s={[2.2, 0.25, 1.2]} map={L.plank} />
      <Box p={[0, 0.06, d / 2 + 1.35]} s={[1.0, 0.12, 0.3]} map={L.plank} />
      {[-1, 1].map((k) => <Box key={k} p={[k * 1.0, 1.3, d / 2 + 1.1]} s={[0.12, 2.1, 0.12]} c="#F0ECF4" />)}
      <Box p={[0, 2.42, d / 2 + 0.65]} s={[2.4, 0.12, 1.4]} map={L.shingle} />
      <Box p={[0.75, 2.0, d / 2 + 0.05]} s={[0.14, 0.2, 0.1]} c={pl ? "#FFE0F4" : "#3A3440"} em={pl ? "#FF9AD8" : undefined} emI={2.2} />
      {pl ? <><Halo p={[0.75, 2.0, d / 2 + 0.2]} s={0.9} c="#FF9AD8" o={0.6} /><pointLight position={[0.6, 1.8, d / 2 + 0.8]} intensity={2.2} distance={4.5} color="#FF9AD8" /></> : null}
      {win(-w * 0.3, 1.55, 0)}{win(w * 0.3, 1.55, 1)}{win(-w * 0.3, 3.4, 2)}{win(w * 0.3, 3.4, 3)}
      <Bush p={[-1.4, 0, d / 2 + 0.45]} L={L} /><Bush p={[1.45, 0, d / 2 + 0.45]} L={L} s={0.9} />
    </group>
  );
};

// ------------------------------------------------------------------ the hero's house (world coords, front wall at x -7)
const HX = -7, ROOMY = 2.6;
const Blinds: React.FC<{ t: number }> = ({ t }) => {
  const open = ease(ramp(t, T.peek + 0.1, T.peek + 0.5)) * (1 - ease(ramp(t, T.slammed + 0.1, T.slammed + 0.22)));
  const raise = ease(ramp(t, T.but - 0.2, T.but + 0.3)) * (1 - ease(ramp(t, T.slammed + 0.1, T.slammed + 0.22)));
  return (
    <group>
      {Array.from({ length: 13 }, (_, i) => {
        const y = 3.36 + i * 0.09;
        return <group key={i}>
          <Box p={[HX - 0.12, y, 0.275]} s={[0.025, 0.085, 0.95]} c="#ECE6F2" r={[0, 0, open * 1.2]} shadow={false} />
          <Box p={[HX - 0.12, y + (4.46 - i * 0.022 - y) * raise, 1.175]} s={[0.025, 0.085, 0.85]} c="#ECE6F2" r={[0, 0, raise * 1.3]} shadow={false} />
        </group>;
      })}
      <Box p={[HX - 0.12, 4.52, 0.7]} s={[0.06, 0.06, 1.9]} c="#D8D0E0" />
    </group>
  );
};
const HeroHouse: React.FC<{ t: number; L: Look; night: boolean; morning: boolean }> = ({ t, L, night }) => {
  const x0 = -11, zL = -2.5, zR = 2.5, top = 5.3;
  const wall = (k: string, p: V3, s: V3, inner = false) => <Box key={k} p={p} s={s} map={inner ? L.wallIn : L.sidingB} />;
  const hole = (x: number, inner: boolean) => [
    wall(`a${x}`, [x, (2.5 + 3.3) / 2, 0], [0.12, 0.8, 5], inner), wall(`b${x}`, [x, (4.5 + top) / 2, 0], [0.12, top - 4.5, 5], inner),
    wall(`c${x}`, [x, 3.9, (zL - 0.2) / 2], [0.12, 1.2, 2.3], inner), wall(`d${x}`, [x, 3.9, (1.6 + zR) / 2], [0.12, 1.2, 0.9], inner),
  ];
  const kidsUp = t >= T.peek && t < T.slammed + 0.35;
  const shake = t >= T.swear && t < T.but ? Math.sin(t * 16) * 0.4 : 0;
  const grab = t >= T.grabbed ? ease(ramp(t, T.grabbed, T.grabbed + 0.3)) : 0;
  const scared = t >= T.standing;
  return (
    <group>
      {/* ground floor (solid), front door and porch facing +x */}
      <Box p={[(x0 + HX) / 2, 1.25, 0]} s={[4, 2.5, 5]} map={L.sidingB} />
      <Box p={[HX + 0.01, 1.05, -1.2]} s={[0.04, 2.0, 0.95]} c="#4A2A5A" />
      <Box p={[HX + 0.04, 1.05, -0.85]} s={[0.04, 0.06, 0.06]} c="#E8C060" />
      <Box p={[HX + 0.01, 1.35, 1.3]} s={[0.04, 0.95, 0.9]} c={night ? "#2A1E40" : "#A8C8E8"} em={night ? "#5A3A8A" : undefined} emI={0.5} />
      <Box p={[HX + 0.7, 0.15, -1.2]} s={[1.4, 0.3, 2.4]} map={L.plank} />
      <Box p={[HX + 1.55, 0.07, -1.2]} s={[0.3, 0.14, 1.2]} map={L.plank} />
      {[-2.3, -0.1].map((z) => <Box key={z} p={[HX + 1.3, 1.35, z]} s={[0.12, 2.1, 0.12]} c="#F0ECF4" />)}
      <Box p={[HX + 0.7, 2.45, -1.2]} s={[1.6, 0.1, 2.6]} map={L.shingle} />
      <Box p={[HX + 0.05, 2.0, -0.45]} s={[0.1, 0.2, 0.14]} c={night && t < T.porch ? "#FFE0F4" : "#3A3440"} />
      {/* upstairs: bedroom with a hole for the window */}
      <Box p={[(x0 + HX) / 2, ROOMY - 0.05, 0]} s={[4, 0.1, 5]} map={L.floor} />
      {hole(HX - 0.06, false)}{hole(HX - 0.19, true)}
      <Box p={[x0 + 0.06, 3.95, 0]} s={[0.12, 2.9, 5]} map={L.wallIn} />
      <Box p={[(x0 + HX) / 2, 3.95, zL + 0.06]} s={[4, 2.9, 0.12]} map={L.wallIn} /><Box p={[(x0 + HX) / 2, 3.95, zR - 0.06]} s={[4, 2.9, 0.12]} map={L.wallIn} />
      <Box p={[(x0 + HX) / 2, top + 0.05, 0]} s={[4, 0.1, 5]} c="#3A2E5A" />
      {[-1, 1].map((k) => <Box key={k} p={[(x0 + HX) / 2 + k * 1.1, top + 0.65, 0]} s={[2.6, 0.14, 5.6]} map={L.shingle} r={[0, 0, k * 0.55]} />)}
      {/* window frame and sill outside */}
      <Box p={[HX + 0.04, 3.27, 0.7]} s={[0.16, 0.08, 2.0]} c="#F0ECF4" /><Box p={[HX + 0.03, 4.53, 0.7]} s={[0.12, 0.06, 1.9]} c="#F0ECF4" />
      {[-0.23, 1.63].map((z) => <Box key={z} p={[HX + 0.03, 3.9, z]} s={[0.12, 1.26, 0.06]} c="#F0ECF4" />)}
      <Blinds t={t} />
      {/* the bedroom */}
      <Box p={[-9.9, 2.97, -1.4]} s={[2.0, 0.04, 1.2]} c="#4A3060" />
      {[[-10.85, -1.95], [-8.95, -1.95], [-10.85, -0.85], [-8.95, -0.85]].map(([x, z], i) => <Box key={i} p={[x, 2.78, z]} s={[0.1, 0.36, 0.1]} c="#3A2440" />)}
      <Box p={[-9.9, 3.1, -1.4]} s={[2.0, 0.3, 1.2]} c="#E8E4F0" />
      <Box p={[-10.6, 3.32, -1.4]} s={[0.5, 0.14, 0.8]} c="#F4F0FA" />
      <Box p={[-10.95, 3.6, -1.4]} s={[0.1, 0.9, 1.25]} c="#3A2440" />
      <Box p={[-9.6, 3.3, -1.4]} s={[1.4, 0.12, 1.24]} map={L.blanket} />
      {t >= T.last && t < T.peek ? <group position={[-10.55, 3.42, -1.4]} rotation={[-PI / 2, 0, -PI / 2]} scale={0.85}><Head face="neutral" hair="spiky" hairC="#3A2A1E" /></group> : null}
      <Box p={[-10.6, 2.85, -0.35]} s={[0.5, 0.5, 0.45]} c="#5A3A6A" />
      <group position={[-10.62, 3.18, -0.38]} rotation={[0, 0.94, 0]}>
        <Box p={[0, 0, 0]} s={[0.34, 0.16, 0.1]} c="#14101A" />
        <Panel p={[0, 0, 0.051]} s={[0.3, 0.14]} map={clockTex(t < T.at3 + 0.35 ? "2:59" : "3:00")} glow={1.6} />
        <pointLight position={[0, 0, 0.25]} intensity={0.6} distance={1.4} color="#FF2A4A" />
      </group>
      <Panel p={[x0 + 0.13, 4.0, 0.8]} r={[0, PI / 2, 0]} s={[0.9, 1.2]} map={textTex("poster", ["SPACE", "DINO", "3000"], "#1A1040", [NEON.cyan, "#FFE04A", NEON.pink], 256, 340, 64)} />
      <Box p={[-9.0, ROOMY + 0.01, 0.8]} s={[1.6, 0.02, 1.2]} c="#8A3AA8" />
      <pointLight position={[-9.2, 4.8, 0.2]} intensity={night ? 3.2 : 0} distance={7} color="#9A70FF" />
      {t >= T.hid ? <pointLight position={[-8.4, 2.85, -1.4]} intensity={2.2} distance={3} color={NEON.pink} /> : null}
      {/* the two kids at the window */}
      {kidsUp ? <Person p={[-7.5, ROOMY, 0.35]} ry={PI / 2 - grab * 0.9} s={0.85} shirt={L.pj} pants={L.pj} hair="spiky" hairC="#3A2A1E" face={scared ? "shock" : "neutral"}
        headRy={shake + grab * 0.5} armR={t < T.slammed ? 1.55 : 0.4} armL={grab ? 1.2 : 0.2} armLz={grab * 0.3} /> : null}
      {kidsUp && t >= T.but - 0.3 ? <Person p={[-7.42, ROOMY, 1.15]} ry={PI / 2} s={0.66} shirt={L.dino} pants={L.pj} hair="short" hairC="#8A5A2A" face="happy"
        armR={t < T.grabbed ? 2.75 : 0.6} armL={t < T.grabbed ? 2.75 : 0.6} armRz={t < T.grabbed ? 0.35 + Math.sin(t * 13) * 0.35 : 0} armLz={t < T.grabbed ? 0.35 + Math.sin(t * 13 + PI) * 0.35 : 0} /> : null}
      {/* under the bed */}
      {t >= T.hid ? [[-1.72, 0.82, 0], [-1.1, 0.7, 1]].map(([z, sc, k]) => (
        <group key={k} position={[-9.55, ROOMY + 0.18, z]} rotation={[0, PI / 2, 0]} scale={sc}><Head face="shock" hair={k ? "short" : "spiky"} hairC={k ? "#8A5A2A" : "#3A2A1E"} /></group>
      )) : null}
    </group>
  );
};

// ------------------------------------------------------------------ the truck (front toward +z) and its driver
const Driver: React.FC<{ L: Look; t: number; p: V3; cone: boolean; smile: number; headRy?: number }> = ({ L, t, p, cone, smile, headRy = 0 }) => (
  <group>
    <Person p={p} ry={-PI / 2} s={1.0} shirt={L.unif} pants={L.unifP} skin="#ECE4EE" hair="paper" hairC="#1E1626" face="creep" mouthOpen={smile} headRy={headRy}
      armR={cone ? 1.45 : 0.15} armL={0.1} held={cone ? <group rotation={[1.45, 0, 0]} position={[0, -0.02, 0.06]}><Cone L={L} s={1.0} /></group> : null} />
    <group position={p} rotation={[0, -PI / 2 + headRy, 0]}>
      {[-1, 1].map((k) => <Halo key={k} p={[k * 0.089, 1.445, 0.24]} s={0.16} c={NEON.pink} o={0.4 + 0.1 * Math.sin(t * 7)} />)}
    </group>
  </group>
);
const Truck: React.FC<{ L: Look; t: number; z: number; moving: number; night: boolean; open: boolean; driver: boolean; cone: boolean; smile: number; headRy?: number; door: number; song: boolean; step: number }> =
  ({ L, t, z, moving, night, open, driver, cone, smile, headRy, door, song, step }) => {
  const bob = moving ? Math.sin(t * 9) * 0.012 : 0;
  const body = "#EEE4FA";
  const neon = (c: string, i = 2.2) => ({ c, em: c, emI: night ? i : 0.4 });
  const sign = textTex("sweet", ["SWEET DREAMS"], "#2A1040", NEON.pink, 1024, 200, 120, "900 {s}px Arial Black, Arial, sans-serif", 26);
  const menu = textTex("menu", ["SOFT SERVE", "CONES  SUNDAES"], "#F8F0FF", ["#8A2AD8", "#E040A8"], 512, 256, 58);
  return (
    <group position={[-1.4, bob, z]}>
      <Box p={[0, 0.45, -0.3]} s={[1.9, 0.3, 5.2]} c="#1A1420" />
      {[[-0.95, -1.7], [0.95, -1.7], [-0.95, 1.7], [0.95, 1.7]].map(([x, zz], i) => (
        <group key={i} position={[x, 0.38, zz]} rotation={[moving ? -t * 3 : 0, 0, PI / 2]}>
          <mesh castShadow><cylinderGeometry args={[0.38, 0.38, 0.3, 14]} /><meshStandardMaterial color="#141018" roughness={0.8} /></mesh>
          <mesh position={[0, Math.sign(x) * 0.16, 0]}><cylinderGeometry args={[0.2, 0.2, 0.02, 10]} /><meshStandardMaterial color="#D8D0E0" metalness={0.6} roughness={0.3} /></mesh>
        </group>
      ))}
      {/* body box with the serving window and the sliding door on the -x side */}
      <Box p={[0.97, 1.8, -0.75]} s={[0.06, 2.4, 3.5]} c={body} />
      <Box p={[0, 1.8, -2.47]} s={[2, 2.4, 0.06]} c={body} />
      <Box p={[0, 1.8, 0.97]} s={[2, 2.4, 0.06]} c={body} />
      <Box p={[0, 3.03, -0.75]} s={[2.04, 0.06, 3.56]} c={body} />
      <Box p={[0, 0.63, -0.75]} s={[2, 0.06, 3.5]} c="#D8D0E0" />
      <Box p={[-0.97, 1.03, -0.7]} s={[0.06, 0.85, 1.4]} c={body} />
      <Box p={[-0.97, 2.75, -0.75]} s={[0.06, 0.5, 3.5]} c={body} />
      <Box p={[-0.97, 1.55, -1.95]} s={[0.06, 1.9, 1.1]} c={body} />
      <Box p={[-0.97, 1.55, 0.075]} s={[0.06, 1.9, 0.15]} c={body} />
      <Box p={[-0.97, 1.55, 0.925]} s={[0.06, 1.9, 0.15]} c={body} />
      <Box p={[-1.02, 1.58, 0.5 + door * 0.78]} s={[0.04, 1.84, 0.72]} c="#E2D6F2" />
      <Box p={[-1.05, 1.58, 0.2 + door * 0.78]} s={[0.03, 0.3, 0.05]} c="#8A82A0" />
      {/* neon trim */}
      {[-1.005, 1.005].map((x) => <Box key={x} p={[x, 1.25, -0.75]} s={[0.02, 0.07, 3.5]} {...neon(NEON.pink)} shadow={false} />)}
      {[-1.005, 1.005].map((x) => <Box key={`v${x}`} p={[x, 2.98, -0.75]} s={[0.02, 0.05, 3.5]} {...neon(NEON.violet)} shadow={false} />)}
      <Box p={[0, 1.25, -2.505]} s={[2, 0.07, 0.02]} {...neon(NEON.pink)} shadow={false} />
      {/* serving window: shutter, counter, striped awning, sign */}
      {open ? null : <Box p={[-0.98, 1.97, -0.7]} s={[0.03, 1.05, 1.4]} map={L.shutter} />}
      <Box p={[-1.12, 1.45, -0.7]} s={[0.3, 0.06, 1.5]} c="#D8D4E0" />
      <Box p={[-1.28, 2.62, -0.7]} s={[0.62, 0.05, 1.7]} map={L.stripe} r={[0, 0, 0.35]} />
      <Panel p={[-1.006, 2.75, -0.7]} r={[0, -PI / 2, 0]} s={[2.3, 0.42]} map={sign} glow={night ? 1.5 : 1} />
      <Panel p={[1.006, 2.75, -0.75]} r={[0, PI / 2, 0]} s={[2.3, 0.42]} map={sign} glow={night ? 1.5 : 1} />
      <Panel p={[1.006, 1.85, -0.9]} r={[0, PI / 2, 0]} s={[1.6, 0.8]} map={menu} glow={night ? 0.9 : 1} />
      {/* inside: freezer, a bulb */}
      <Box p={[0.5, 1.05, -1.0]} s={[0.8, 0.8, 2.2]} c="#F0ECF6" />
      <Box p={[0, 2.85, -0.7]} s={[0.14, 0.14, 0.14]} c="#FFE0F8" em="#FF90E0" emI={night ? 2 : 0.5} />
      {night ? <pointLight position={[-0.2, 2.5, -0.7]} intensity={song || t < T.songStop ? 2.6 : 1.2} distance={4} color={t >= T.songStop && t < T.morning2 ? "#FF4A7A" : "#F0C8F4"} /> : null}
      {/* cab */}
      <Box p={[0, 1.4, 1.75]} s={[1.9, 1.6, 1.5]} c={body} />
      <Box p={[0, 1.75, 2.505]} s={[1.6, 0.62, 0.02]} c="#140C24" em="#3A2060" emI={0.5} shadow={false} />
      {[-0.955, 0.955].map((x) => <Box key={x} p={[x, 1.75, 1.75]} s={[0.02, 0.55, 0.9]} c="#140C24" em="#3A2060" emI={0.5} shadow={false} />)}
      <Box p={[0, 0.72, 2.58]} s={[2.0, 0.22, 0.14]} c="#C8C4D0" />
      <Box p={[0, 1.08, 2.51]} s={[0.8, 0.3, 0.02]} c="#3A3442" />
      {[-0.68, 0.68].map((x) => <group key={x}>
        <Box p={[x, 1.08, 2.52]} s={[0.26, 0.2, 0.04]} c="#F4EEFF" em="#E8DDFF" emI={night ? 3 : 0.5} shadow={false} />
        {night ? <Halo p={[x, 1.08, 2.7]} s={1.2} c="#D8C8FF" o={0.7} /> : null}
      </group>)}
      {[-0.8, 0.8].map((x) => <Box key={`t${x}`} p={[x, 1.0, -2.51]} s={[0.2, 0.3, 0.03]} c="#FF2040" em="#FF1030" emI={night ? 2 : 0.3} shadow={false} />)}
      {/* roof: speaker horn and the giant cone */}
      <mesh position={[0, 3.32, 0.75]} rotation={[PI / 2, 0, 0]}><coneGeometry args={[0.22, 0.5, 10, 1, true]} /><meshStandardMaterial color="#C8C0D4" metalness={0.4} roughness={0.4} side={THREE.DoubleSide} /></mesh>
      <Box p={[0, 3.15, 0.55]} s={[0.12, 0.24, 0.12]} c="#8A82A0" />
      <group position={[0, 3.06, -1.0]} rotation={[0, song ? t * 0.8 : T.songStop * 0.8, 0]}>
        <mesh position={[0, 0.6, 0]} rotation={[PI, 0, 0]}><coneGeometry args={[0.42, 1.2, 10]} /><meshStandardMaterial map={L.waffle} roughness={0.8} /></mesh>
        <mesh position={[0, 1.35, 0]}><sphereGeometry args={[0.52, 14, 12]} /><meshStandardMaterial color="#FF9ADC" roughness={0.35} emissive={NEON.pink} emissiveIntensity={night ? 0.3 : 0.1} /></mesh>
        <mesh position={[0, 1.9, 0]}><sphereGeometry args={[0.12, 10, 8]} /><meshStandardMaterial color="#E0102A" emissive="#FF2040" emissiveIntensity={night ? 0.8 : 0} /></mesh>
      </group>
      {night ? <Halo p={[0, 4.4, -1.0]} s={3.0} c={NEON.pink} o={0.2} /> : null}
      {/* string lights */}
      {[-1.03, 1.03].map((x) => Array.from({ length: 10 }, (_, i) => {
        const c = [NEON.pink, NEON.violet, NEON.cyan][i % 3], on = night ? 0.55 + 0.45 * Math.sin(t * 6 - i * 0.9) : 0;
        return <group key={`${x}${i}`}>
          <Box p={[x, 3.08, -2.4 + i * 0.37]} s={[0.07, 0.07, 0.07]} c={c} em={c} emI={0.4 + on * 1.8} shadow={false} />
          {on > 0.75 && i % 2 === 0 ? <Halo p={[x * 1.05, 3.08, -2.4 + i * 0.37]} s={0.45} c={c} o={0.5} /> : null}
        </group>;
      }))}
      {night ? <>
        <pointLight position={[-2.4, 2.0, -0.7]} intensity={3.2} distance={9} decay={1.5} color="#E070D0" />
        <pointLight position={[2.0, 2.6, -0.6]} intensity={2.6} distance={8} decay={1.5} color={NEON.violet} />
        <pointLight position={[0, 1.2, 3.6]} intensity={4} distance={9} decay={1.5} color="#E0D4FF" />
      </> : null}
      {driver ? <Driver L={L} t={t} p={[-0.42, 0.66, -0.7 - (1 - step) * 1.2]} cone={cone} smile={smile} headRy={headRy} /> : null}
      {song && night ? <Notes t={t} at={[0, 3.4, 1.0]} /> : null}
    </group>
  );
};

// ------------------------------------------------------------------ Mr. Grady, his rocking chair, the melted ice cream
const Rocker: React.FC<{ a: number }> = ({ a }) => (
  <group rotation={[0, 0, a]}>
    {[-0.24, 0.24].map((z) => <Box key={z} p={[0, 0.04, z]} s={[0.8, 0.05, 0.06]} c="#5A3A22" />)}
    <Box p={[0, 0.42, 0]} s={[0.5, 0.06, 0.55]} c="#7A5434" />
    {[[-0.2, -0.24], [0.2, -0.24], [-0.2, 0.24], [0.2, 0.24]].map(([x, z], i) => <Box key={i} p={[x, 0.22, z]} s={[0.05, 0.4, 0.05]} c="#5A3A22" />)}
    <Box p={[-0.26, 0.85, 0]} s={[0.06, 0.8, 0.55]} c="#7A5434" r={[0, 0, 0.12]} />
  </group>
);
const Grady: React.FC<{ L: Look; t: number; mood: Mood }> = ({ L, t, mood }) => {
  const day = mood === "pastday";
  const rock = Math.sin(t * (day ? 1.3 : 2.2)) * (day ? 0.05 : 0.07);
  return (
    <group>
      <group position={[-6.85, 0.25, -17.3]} rotation={[0, 0, 0]}><Rocker a={rock} /></group>
      {!day ? <Person p={[-6.82, 0.33, -17.3]} ry={PI / 2} shirt={L.cardi} pants={L.brownP} hair="bald" face={t >= T.stopped ? "shock" : "happy"} skin="#E8C8B0"
        sit armR={t < T.stopped ? 2.7 : 0.6} armRz={t < T.stopped ? 0.3 + Math.sin(t * 9) * 0.3 : 0} armL={0.4} beard={0} /> : null}
      {day ? <>
        {[[-6.5, -17.9, 0.42, "#FF9AD0"], [-6.2, -17.5, 0.28, "#B8F0D8"], [-6.75, -18.25, 0.24, "#FFF0D0"], [-6.35, -18.4, 0.2, "#FF9AD0"], [-6.15, -17.9, 0.18, "#C8A0F0"]].map(([x, z, r, c], i) => (
          <mesh key={i} position={[x as number, 0.255 + i * 0.002, z as number]} scale={[1, 1, 0.8 + (i % 2) * 0.3]}><cylinderGeometry args={[r as number, r as number, 0.012, 20]} /><meshStandardMaterial color={c as string} roughness={0.12} metalness={0.05} /></mesh>
        ))}
        <Cone L={L} p={[-6.4, 0.33, -18.0]} r={[0, 0.6, PI / 2.2]} s={1.2} />
        {[-17.75, -18.1].map((z, i) => <mesh key={i} position={[-5.53, 0.12 - i * 0.03, z]}><boxGeometry args={[0.04, 0.22 + i * 0.1, 0.05]} /><meshStandardMaterial color={i ? "#B8F0D8" : "#FF9AD0"} roughness={0.12} /></mesh>)}
        <Box p={[-6.9, 0.28, -16.95]} s={[0.22, 0.05, 0.1]} c="#6A4A8A" /><Box p={[-6.9, 0.28, -16.8]} s={[0.22, 0.05, 0.1]} c="#6A4A8A" />
      </> : null}
    </group>
  );
};

// ------------------------------------------------------------------ Maple Street
const LEFT: [number, keyof Look][] = [[9, "sidingY"], [-9, "sidingG"], [-18, "sidingW"], [-27, "sidingP"], [-36, "sidingY"], [18, "sidingP"]];
const RIGHT: [number, keyof Look][] = [[-4.5, "sidingP"], [-13.5, "sidingW"], [-22.5, "sidingG"], [-31.5, "sidingB"], [4.5, "sidingY"], [13.5, "sidingG"]];
const Street: React.FC<{ t: number; L: Look; mood: Mood }> = ({ t, L, mood }) => {
  const night = mood === "night" || mood === "past";
  const off = mood === "night" && t >= T.porch - 0.1 && t < T.grady ? T.porch : mood === "night" && t >= T.last ? -10 : 1e9;
  const barking = t < T.stops;
  return (
    <group>
      <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.01, -15]} receiveShadow><planeGeometry args={[80, 110]} /><meshStandardMaterial map={L.grass} roughness={1} /></mesh>
      <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0.005, -15]} receiveShadow><planeGeometry args={[6, 110]} /><meshStandardMaterial map={L.asphalt} roughness={0.85} /></mesh>
      {Array.from({ length: 36 }, (_, i) => <Box key={i} p={[0, 0.012, 34 - i * 3]} s={[0.12, 0.01, 1.4]} c="#E8C840" shadow={false} />)}
      {[-1, 1].map((k) => <group key={k}>
        <Box p={[k * 3.05, 0.06, -15]} s={[0.1, 0.12, 110]} c="#8A8690" />
        <mesh rotation={[-PI / 2, 0, 0]} position={[k * 3.6, 0.02, -15]} receiveShadow><planeGeometry args={[1.0, 110]} /><meshStandardMaterial map={L.walk} roughness={0.9} /></mesh>
      </group>)}
      {/* houses */}
      {LEFT.map(([z, tx], i) => <House key={`l${z}`} p={[-9, 0, z]} ry={PI / 2} L={L} tex={L[tx] as THREE.Texture} t={t} night={night} seed={`l${i}`} off={off + i * 0.22}
        door={z === -18 && (mood === "pastday") ? 1 : 0} />)}
      {RIGHT.map(([z, tx], i) => <House key={`r${z}`} p={[9, 0, z]} ry={-PI / 2} L={L} tex={L[tx] as THREE.Texture} t={t} night={night} seed={`r${i}`} off={off + 0.1 + i * 0.22}
        closeAt={z === -13.5 ? [1e9, 1e9, 1e9, T.win + 0.35] : []} />)}
      <HeroHouse t={t} L={L} night={night} morning={!night} />
      {/* yards: fences, trees, mailboxes, lamps */}
      {[...LEFT.map(([z]) => z), 0].map((z) => <Fence key={`fl${z}`} x={-4.3} z0={z - 4.2} z1={z + 4.2} gap={z === 0 ? [-1.9, -0.5] : [z - 0.6, z + 0.6]} />)}
      {RIGHT.map(([z]) => <Fence key={`fr${z}`} x={4.3} z0={z - 4.2} z1={z + 4.2} gap={[z - 0.6, z + 0.6]} />)}
      {[-4.5, 4.5, -13.5, -22.5, 13.5, -31.5].map((z, i) => <Tree key={`tl${z}`} p={[-6.2, 0, z]} T={L.X} h={4 + (i % 2)} s={1.1} />)}
      {[0, -9, -18, 9, -27].map((z, i) => <Tree key={`tr${z}`} p={[6.2, 0, z]} T={L.X} h={4 + (i % 2)} s={1.1} />)}
      {[[-3.8, 1.6], [-3.8, -16.4], [3.8, -11.8]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
        <Box p={[0, 0.5, 0]} s={[0.08, 1.0, 0.08]} c="#3A2A20" /><Box p={[0, 1.08, 0]} s={[0.4, 0.26, 0.24]} c={["#3A3AA8", "#A83A6A", "#3A8A6A"][i]} />
      </group>)}
      {[[3.5, 7], [-3.5, -5], [3.5, -17], [-3.5, -29], [3.5, -41], [-3.5, 19]].map(([x, z]) => <Lamp key={`${x}${z}`} x={x} z={z} on={night} />)}
      {/* street sign + the rules board on the corner */}
      <group position={[3.5, 0, -10]}>
        <Box p={[0, 1.6, 0]} s={[0.08, 3.2, 0.08]} c="#5A5A66" />
        <Panel p={[0, 3.0, 0.05]} s={[1.3, 0.3]} map={textTex("maple", ["MAPLE ST"], "#1E6A3A", "#FFFFFF", 512, 120, 80)} />
        <Panel p={[0, 3.0, -0.05]} r={[0, PI, 0]} s={[1.3, 0.3]} map={textTex("maple", ["MAPLE ST"], "#1E6A3A", "#FFFFFF", 512, 120, 80)} />
      </group>
      <group position={[3.6, 0, 2.0]}>
        {[-0.55, 0.55].map((z) => <Box key={z} p={[0.04, 0.6, z]} s={[0.08, 1.2, 0.08]} c="#5A3A22" />)}
        <Box p={[0.04, 1.55, 0]} s={[0.06, 1.26, 1.46]} c="#4A2E1A" />
        <Panel p={[-0.005, 1.55, 0]} r={[0, -PI / 2, 0]} s={[1.4, 1.2]} map={rulesTex()} glow={night ? 0.75 : 1} />
      </group>
      {/* dogs */}
      <group position={[4.9, 0, -4.5]} rotation={[barking ? Math.sin(t * 22) * 0.05 : 0, 0, 0]}>
        <group position={[0, barking ? Math.abs(Math.sin(t * 11)) * 0.06 : -0.06, 0]}><Dog p={[0, 0, 0]} ry={-PI / 2 - (barking ? 0 : 0.5)} t={barking ? t : 0} /></group>
      </group>
      <group position={[-4.9, t < T.stops + 0.4 ? 0 : -0.08, -9.0]}><Dog p={[0, 0, 0]} ry={PI / 2 + (t < T.stops + 0.4 ? 0 : 0.6)} t={t < T.stops + 0.4 ? t : 0} /></group>
      {night ? <><pointLight position={[3.9, 1.4, -4.3]} intensity={1.6} distance={3} color="#E8D0FF" /><pointLight position={[-3.9, 1.4, -8.8]} intensity={1.6} distance={3} color="#E8D0FF" /></> : null}
      {/* Mr. Grady */}
      {mood === "past" || mood === "pastday" ? <Grady L={L} t={t} mood={mood} /> : null}
      {/* the morning: melted drips where the truck stood, and the cone on our doorstep */}
      {mood === "morning" ? <>
        {[[-2.4, 0.5, 0.35], [-2.1, -0.2, 0.2], [-2.6, 1.2, 0.16]].map(([x, z, r], i) => <mesh key={i} position={[x, 0.016, z]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[r, 18]} /><meshStandardMaterial color={i === 1 ? "#B8F0D8" : "#FF9AD0"} roughness={0.1} /></mesh>)}
        <mesh position={[-6.45, 0.305, -1.25]} rotation={[-PI / 2, 0, 0.3]}><planeGeometry args={[0.36, 0.36]} /><meshStandardMaterial map={napkinTex()} roughness={0.9} /></mesh>
        <Cone L={L} p={[-6.62, 0.41, -1.0]} r={[0.25, 0.4, PI / 2.1]} s={1.3} scoop="#FF8AD8" />
        {Array.from({ length: 8 }, (_, i) => { const a = (t * 0.35 + i / 8) % 1; return (
          <mesh key={i} position={[-6.6 + Math.sin(i * 2.3) * 0.08, 0.45 - a * 0.12 + a * 0.05, -1.0 + Math.cos(i * 1.7) * 0.08 + a * 0.06]} scale={0.04 + a * 0.08}>
            <sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#F4F8FF" transparent opacity={0.22 * Math.sin(a * PI)} depthWrite={false} />
          </mesh>); })}
      </> : null}
    </group>
  );
};

// ------------------------------------------------------------------ KITCHEN (the morning)
const Kitchen: React.FC<{ t: number; L: Look }> = ({ t, L }) => {
  const bite = Math.max(0, Math.sin(t * 3.2));
  return (
    <group>
      <Box p={[0, -0.05, 0]} s={[6, 0.1, 6]} map={L.tileK} />
      <Box p={[0, 1.5, -2.5]} s={[6, 3, 0.1]} c="#D8C8F0" /><Box p={[-2.6, 1.5, 0]} s={[0.1, 3, 6]} c="#CDBCE8" /><Box p={[2.6, 1.5, 0]} s={[0.1, 3, 6]} c="#CDBCE8" />
      <Box p={[0.4, 1.7, -2.44]} s={[1.4, 1.0, 0.03]} c="#FFF4E0" em="#FFE8C8" emI={1.4} shadow={false} />
      <Box p={[0.4, 1.7, -2.42]} s={[0.05, 1.0, 0.03]} c="#F4F0F8" /><Box p={[0.4, 1.7, -2.42]} s={[1.4, 0.05, 0.03]} c="#F4F0F8" />
      <Box p={[-1.7, 0.45, -2.1]} s={[1.6, 0.9, 0.7]} c="#F4F0F8" /><Box p={[-1.7, 0.92, -2.1]} s={[1.7, 0.06, 0.8]} c="#8A6AA8" />
      <Box p={[-1.7, 2.1, -2.25]} s={[1.6, 0.7, 0.4]} c="#F4F0F8" />
      <Box p={[1.9, 0.95, -2.0]} s={[0.9, 1.9, 0.8]} c="#E8E4F0" /><Box p={[1.5, 1.2, -1.58]} s={[0.05, 0.4, 0.05]} c="#8A82A0" />
      {/* table, bowl, cereal box, juice */}
      <Box p={[0, 0.6, -0.3]} s={[1.4, 0.06, 0.9]} c="#F4ECF8" />
      {[[-0.62, -0.7], [0.62, -0.7], [-0.62, 0.1], [0.62, 0.1]].map(([x, z], i) => <Box key={i} p={[x, 0.29, z]} s={[0.06, 0.58, 0.06]} c="#B8A8C8" />)}
      <Box p={[0, 0.22, -0.95]} s={[0.5, 0.44, 0.44]} c="#8A5AB8" />
      <mesh position={[0, 0.68, -0.35]}><cylinderGeometry args={[0.15, 0.1, 0.11, 18]} /><meshStandardMaterial color="#F4F4FA" roughness={0.3} /></mesh>
      <mesh position={[0, 0.725, -0.35]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[0.135, 18]} /><meshStandardMaterial color="#FFF8F0" /></mesh>
      {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[Math.cos(i * 2.4) * 0.09 * ((i % 3) / 3 + 0.4), 0.735, -0.35 + Math.sin(i * 2.4) * 0.09 * ((i % 3) / 3 + 0.4)]} rotation={[PI / 2, 0, 0]}>
        <torusGeometry args={[0.018, 0.008, 5, 10]} /><meshStandardMaterial color={["#FFB040", "#FF6AB0", "#A070F0", "#60D0F0"][i % 4]} /></mesh>)}
      <group position={[-0.45, 0.82, -0.45]} rotation={[0, 0.4, 0]}>
        <Box p={[0, 0, 0]} s={[0.28, 0.4, 0.1]} c="#7A3AC8" />
        <Panel p={[0, 0.02, 0.051]} s={[0.26, 0.36]} map={textTex("cereal", ["MOON", "O's"], "#7A3AC8", ["#FFE04A", "#FFFFFF"], 256, 360, 80)} />
      </group>
      <mesh position={[0.45, 0.72, -0.2]}><cylinderGeometry args={[0.05, 0.05, 0.18, 12]} /><meshStandardMaterial color="#FFB040" transparent opacity={0.85} /></mesh>
      <Person p={[0, 0.02, -0.82]} s={0.66} shirt={L.dino} pants={L.pj} hair="short" hairC="#8A5A2A" face="happy" sit armR={0.9 + bite * 0.5} armL={0.7}
        held={<Box p={[0, -0.02, 0.06]} s={[0.04, 0.03, 0.2]} c="#D8D4E0" />} />
      <Box p={[0.075, 0.885, -0.605]} s={[0.05, 0.03, 0.01]} c="#FF6AC8" shadow={false} />
      <pointLight position={[0.4, 1.8, -1.6]} intensity={3} distance={6} color="#FFE8D8" />
    </group>
  );
};

// ------------------------------------------------------------------ lights, sky
const Lights: React.FC<{ mood: Mood; kitchen: boolean }> = ({ mood, kitchen }) => {
  const P = {
    night: { bg: "#1A1230", fog: ["#2A1C48", 10, 46], hemi: ["#9A88E0", "#2A2040", 0.85], sun: ["#B49AFF", 0.75] },
    past: { bg: "#3E3446", fog: ["#5A4E60", 9, 40], hemi: ["#C8B8A8", "#6A6068", 0.9], sun: ["#E0D0B8", 0.8] },
    pastday: { bg: "#C8BCA8", fog: ["#D0C4B0", 18, 60], hemi: ["#FFF0D8", "#8A8070", 1.0], sun: ["#FFE8C8", 2.0] },
    morning: { bg: "#CDB8F0", fog: ["#D8C8F4", 20, 70], hemi: ["#FFE8F8", "#8A7AA0", 1.0], sun: ["#FFD8E8", 2.2] },
  }[mood];
  const day = mood === "pastday" || mood === "morning";
  return (
    <>
      <color attach="background" args={[P.bg]} />
      <fog attach="fog" args={P.fog as [string, number, number]} />
      <hemisphereLight args={P.hemi as [string, string, number]} />
      {kitchen ? null : <directionalLight position={day ? [10, 12, 8] : [-6, 12, -10]} intensity={P.sun[1] as number} color={P.sun[0] as string} castShadow
        shadow-mapSize={[4096, 4096]} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={28} shadow-camera-bottom={-28} shadow-camera-far={80} shadow-bias={-0.0005} />}
      {kitchen ? <directionalLight position={[1, 3, -6]} intensity={1.6} color="#FFE0C8" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} /> : null}
    </>
  );
};
const Sky: React.FC<{ mood: Mood }> = ({ mood }) => {
  const stars = useMemo(() => {
    const g = new THREE.BufferGeometry(), n = 500, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const th = random(`st${i}`) * PI * 2, ph = 0.15 + random(`sp${i}`) * 1.2; a.set([Math.cos(th) * Math.cos(ph) * 70, Math.sin(ph) * 70, Math.sin(th) * Math.cos(ph) * 70 - 15], i * 3); }
    g.setAttribute("position", new THREE.BufferAttribute(a, 3)); return g;
  }, []);
  if (mood !== "night" && mood !== "past") return null;
  return (
    <>
      <points geometry={stars}><pointsMaterial size={0.35} color={mood === "night" ? "#E8D8FF" : "#F0E8D8"} fog={false} transparent opacity={0.8} /></points>
      <mesh position={[-16, 20, -52]}><sphereGeometry args={[2.6, 20, 20]} /><meshBasicMaterial color={mood === "past" ? new THREE.Color(1.6, 1.5, 1.3) : new THREE.Color(1.6, 1.35, 2.1)} toneMapped={false} fog={false} /></mesh>
      <sprite position={[-16, 20, -52.5]} scale={[16, 16, 16]}><spriteMaterial map={glowTex()} color={mood === "past" ? "#E8D8B8" : "#B880FF"} transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} /></sprite>
    </>
  );
};

// ------------------------------------------------------------------ the scene
const Ease = (x: number) => { const c = clamp(x); return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };
export const Scene: React.FC = () => {
  const f = useCurrentFrame(), { fps, width, height } = useVideoConfig(), t = f / fps;
  const L = useLook();
  const i = shotAt(t), sh = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].from : TOTAL;
  const k = Ease((t - sh.from) / Math.max(0.1, end - sh.from)), kl = clamp((t - sh.from) / Math.max(0.1, end - sh.from));
  const tz = sh.tz ? sh.tz[0] + (sh.tz[1] - sh.tz[0]) * kl : null;
  let pos = lerp3(sh.pos[0], sh.pos[1], k), look = lerp3(sh.look[0], sh.look[1], k);
  if (sh.rel && tz !== null) { pos = [pos[0], pos[1], pos[2] + tz]; look = [look[0], look[1], look[2] + tz]; }
  const sk = (sh.shake ?? 0) * Math.max(0, 1 - (t - sh.from) / 0.6);
  pos = [pos[0] + (random(`sx${f}`) - 0.5) * sk * 0.12 + Math.sin(t * 0.9) * 0.01, pos[1] + (random(`sy${f}`) - 0.5) * sk * 0.12 + Math.sin(t * 1.3) * 0.008, pos[2]];
  const mood = sh.mood, night = mood === "night" || mood === "past";
  // the truck's state at this moment
  const hook = t < T.town, flash = t >= T.grady && t < T.morningG;
  const open = hook || flash || (t >= T.driver && t < T.never) || t >= T.open - 0.05;
  const driver = hook || (t >= T.driver && t < T.never) || (t >= T.stopped && t < T.morningG) || t >= T.standing;
  const step = t >= T.standing && t < T.standing + 1 ? ease(ramp(t, T.standing, T.standing + 0.5)) : 1;
  const cone = hook || (t >= T.holding && t < T.songStop);
  const smile = t >= T.wider ? 0.55 + 0.45 * ease(ramp(t, T.wider + 0.3, T.wider + 1.6)) : 0.55;
  const headRy = t >= T.driver && t < T.never ? -0.9 + 1.5 * ease(ramp(t, T.driver + 0.3, T.driver + 1.4)) : 0;
  const song = !hook && t >= T.song && t < T.songStop;
  const moving = sh.tz && sh.tz[0] !== sh.tz[1] ? 1 : 0;
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: night ? 1.25 : 1.0 }}>
      <CameraRig pos={pos} look={look} fov={sh.fov} />
      <Lights mood={mood} kitchen={sh.set === "kitchen"} />
      <Sky mood={mood} />
      {sh.set === "street" ? <Street t={t} L={L} mood={mood} /> : <Kitchen t={t} L={L} />}
      {sh.set === "street" && tz !== null ? <Truck L={L} t={t} z={tz} moving={moving} night={night} open={open} driver={driver} cone={cone} smile={smile} headRy={headRy}
        door={ease(ramp(t, T.door + 0.5, T.door + 1.3))} song={song} step={step} /> : null}
    </ThreeCanvas>
  );
};
