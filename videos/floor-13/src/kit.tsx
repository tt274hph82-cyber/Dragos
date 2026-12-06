import React, { createContext, useContext, useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const HEAD_GEO = new RoundedBoxGeometry(0.42, 0.42, 0.42, 4, 0.09);
import { random, Easing } from "remotion";
import type { V3 } from "./story";

// Shared voxel kit (from famous-town): pixel textures, canvas labels, boxes, heads, people, houses, lamps, the camera rig.
// Animate ONLY from useCurrentFrame(); never useFrame() or a clock.
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const ease = (x: number) => Easing.out(Easing.cubic)(clamp(x));
export const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

// ---------------------------------------------------------------- pixel textures
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const pixelTex = (seed: string, palette: string[], n = 16, repeat: [number, number] = [1, 1], fn?: (x: number, y: number) => string | null) => {
  const data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const x = i % n, y = Math.floor(i / n);
    const c = hex(fn?.(x, y) ?? palette[0]);
    data.set([c[0], c[1], c[2], 255], i * 4);
  }
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  return t;
};
export const shirt = (seed: string, a: string, b: string, fn?: (x: number, y: number) => string | null) => pixelTex(seed, [a, b], 8, [1, 1], fn);
export const useTex = () => useMemo(() => ({
  cobble: pixelTex("cob", ["#B8B4AC", "#A8A49C", "#C4C0B8", "#9C988E"], 16, [30, 60], (x, y) => ((x + (Math.floor(y / 4) % 2) * 2) % 4 === 0 || y % 4 === 0 ? "#8A8680" : null)),
  brick: pixelTex("brk", ["#B8503A", "#A8462F", "#C45A44"], 16, [3, 60], (x, y) => (y % 4 === 0 || (x + (Math.floor(y / 4) % 2) * 4) % 8 === 0 ? "#7A3426" : null)),
  grass: pixelTex("grass", ["#5AB848", "#52AC40", "#62C450"], 16, [20, 20]),
  leaf: pixelTex("leaf", ["#2E8A3A", "#3AA04A", "#267A32", "#44B054"], 8),
  log: pixelTex("log", ["#6A4A2A", "#5E4024", "#765434"], 8, [1, 1], (x) => (x % 3 === 0 ? "#4E361E" : null)),
  plank: pixelTex("plank", ["#C89A5A", "#BC8E50", "#D4A666"], 16, [6, 6], (x, y) => (y % 4 === 3 ? "#A07A40" : null)),
  darkwood: pixelTex("dw", ["#5A3A22", "#4E321E", "#664228"], 8, [1, 1], (x, y) => (y % 4 === 3 ? "#3A2414" : null)),
  tatami: pixelTex("tat", ["#D8C878", "#CCBC6C", "#E0D284"], 16, [4, 4], (x, y) => (x % 8 === 0 ? "#8A7A3A" : y % 2 === 0 ? "#D0C070" : null)),
  shoji: pixelTex("sho", ["#F4F0E4", "#EEEADC"], 16, [4, 2], (x, y) => (x % 8 === 0 || y % 8 === 0 ? "#6A4A2A" : null)),
  wallBlue: pixelTex("wb", ["#9AB8E8", "#A8C4F0"], 16, [6, 3], (x) => (x % 4 < 2 ? "#B8D0F4" : null)),
  wallMint: pixelTex("wm", ["#BCE0C8", "#C8E8D2"], 16, [6, 3], (x, y) => (y === 15 ? "#9AC8A8" : null)),
  rug: pixelTex("rug", ["#E85A6A", "#F06A78"], 16, [2, 2], (x, y) => ((x + y) % 6 === 0 ? "#FFD23F" : null)),
  tile: pixelTex("tile", ["#7A4A9A", "#6A3E8A"], 8),
  // clothes
  hero: shirt("hero", "#3AB86A", "#34AC62", (x, y) => (y === 3 || y === 4 ? "#FFFFFF" : null)),
  heroPants: shirt("hp", "#3A4A6A", "#34425E"),
  mail: shirt("mail", "#2E5AB8", "#2A52A8", (x, y) => (x === 5 && y === 2 ? "#FFD23F" : null)),
  mailPants: shirt("mp", "#22305A", "#1E2A50"),
  gran: shirt("gran", "#F28AB8", "#E87EAE", (x, y) => (x === 4 && y > 0 ? "#FFFFFF" : null)),
  granSkirt: shirt("gs", "#8A5AA8", "#7E509C"),
  mom: shirt("mom", "#E8A23A", "#DC9632", (x, y) => (y === 6 ? "#FFFFFF" : null)),
  momPants: shirt("mpa", "#4A6AA8", "#42609C"),
  dad: shirt("dad", "#E2443A", "#D63C32", (x, y) => (x % 4 === 0 || y % 4 === 0 ? "#A82A24" : null)),
  dadPants: shirt("dp", "#4A4458", "#423C50"),
  sis: shirt("sis", "#A85AE8", "#9C50DC", (x, y) => (x === 4 && y === 3 ? "#FFFFFF" : null)),
  sisSkirt: shirt("ss", "#FF8AD0", "#F67EC4"),
  gi: shirt("gi", "#F4F4EE", "#E8E8E0", (x, y) => (Math.abs(x - y) <= 0 && y < 5 ? "#C8C8C0" : null)),
  giBlack: shirt("gib", "#2A2A30", "#24242A", (x, y) => (y === 5 ? "#C8282E" : null)),
}), []);

// ---------------------------------------------------------------- canvas labels (view counters, signs, screens)
const canvasCache = new Map<string, THREE.CanvasTexture>();
export const canvasTex = (key: string, w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
  let t = canvasCache.get(key);
  if (!t) {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d")!);
    t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    canvasCache.set(key, t);
  }
  return t;
};
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
export const counterTex = (n: number) => canvasTex(`views${Math.round(n)}`, 512, 128, (c) => {
  const txt = fmt(n);
  c.font = "900 76px Arial Black, Arial, sans-serif";
  const w = Math.min(500, 150 + c.measureText(txt).width);
  const x0 = (512 - w) / 2;
  c.fillStyle = "rgba(18,18,26,0.82)";
  c.beginPath(); c.roundRect(x0, 8, w, 112, 56); c.fill();
  c.fillStyle = "#FFFFFF";
  c.beginPath(); c.ellipse(x0 + 70, 64, 40, 26, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#12121A"; c.beginPath(); c.arc(x0 + 70, 64, 16, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#FFFFFF"; c.textBaseline = "middle"; c.fillText(txt, x0 + 124, 68);
});
export const Counter: React.FC<{ p: V3; n: number; s?: number }> = ({ p, n, s = 1 }) => {
  const map = counterTex(n);
  return <sprite position={p} scale={[0.95 * s, 0.24 * s, 1]} renderOrder={10}><spriteMaterial map={map} transparent depthTest={false} toneMapped={false} /></sprite>;
};
export const signTex = (text: string, bg: string, fg: string, w = 512, h = 160) => canvasTex(`sign${text}${bg}`, w, h, (c) => {
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  c.fillStyle = fg; c.font = `900 ${h * 0.6}px Arial Black, Arial, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, w / 2, h / 2 + 4);
});
export const zTex = () => canvasTex("zzz", 128, 128, (c) => { c.fillStyle = "#FFFFFF"; c.strokeStyle = "#12121A"; c.lineWidth = 10; c.font = "900 110px Arial Black, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.strokeText("z", 64, 64); c.fillText("z", 64, 64); });
type Screen = "editor" | "upload" | "video" | "grid" | "views3" | "views300" | "channel0" | "dark";
export const screenTex = (kind: Screen) => canvasTex(`scr${kind}`, 512, 320, (c) => {
  c.fillStyle = kind === "dark" ? "#05060A" : "#1A1E2A"; c.fillRect(0, 0, 512, 320);
  if (kind === "editor") { // an editor with far too many buttons
    for (let i = 0; i < 400; i++) { c.fillStyle = ["#E2443A", "#3AB86A", "#2E6AE8", "#FFD23F", "#A85AE8", "#8A8A92"][i % 6]; c.fillRect(8 + (i % 32) * 15.6, 8 + Math.floor(i / 32) * 13, 12, 9); }
    c.fillStyle = "#8A8A92"; c.fillRect(200, 190, 90, 90);
  } else if (kind === "video" || kind === "upload") {
    c.fillStyle = "#8EC8FF"; c.fillRect(20, 20, 472, 230); c.fillStyle = "#5AB848"; c.fillRect(20, 190, 472, 60);
    c.fillStyle = "#E8C890"; c.fillRect(200, 130, 110, 40); c.fillStyle = "#5AB848"; c.fillRect(206, 124, 98, 10); c.fillStyle = "#E2443A"; c.fillRect(206, 120, 98, 6);
    c.fillStyle = "#FFFFFF"; c.beginPath(); c.moveTo(236, 90); c.lineTo(236, 150); c.lineTo(286, 120); c.fill();
    c.fillStyle = "#E2262E"; c.fillRect(20, 262, kind === "upload" ? 300 : 472, 10); c.fillStyle = "#3A3E4A"; c.fillRect(20, 262, 472, 4);
    c.fillStyle = "#FFFFFF"; c.font = "bold 30px Arial"; c.fillText("my sandwich (part 1)", 20, 305);
  } else if (kind === "grid") {
    for (let i = 0; i < 9; i++) { c.fillStyle = ["#E2443A", "#3AB86A", "#2E6AE8", "#FFD23F", "#A85AE8", "#F28AB8"][i % 6]; c.fillRect(20 + (i % 3) * 162, 20 + Math.floor(i / 3) * 96, 150, 86); }
  } else if (kind === "views3" || kind === "views300") {
    c.fillStyle = "#8EC8FF"; c.fillRect(20, 20, 472, 200); c.fillStyle = "#3AB86A"; c.fillRect(220, 90, 70, 100); c.fillStyle = "#F2D2B4"; c.fillRect(225, 50, 60, 50);
    c.fillStyle = "#FFFFFF"; c.font = "900 58px Arial Black, Arial"; c.fillText(kind === "views3" ? "3 views" : "300 views", 24, 290);
  } else if (kind === "channel0") {
    c.fillStyle = "#F2D2B4"; c.beginPath(); c.arc(90, 90, 60, 0, Math.PI * 2); c.fill(); c.fillStyle = "#FFFFFF"; c.fillRect(50, 120, 80, 40);
    c.fillStyle = "#FFFFFF"; c.font = "900 44px Arial Black, Arial"; c.fillText("Master Oku", 170, 80);
    c.font = "bold 34px Arial"; c.fillStyle = "#AAB0C0"; c.fillText("0 followers · 0 videos", 170, 130);
    c.strokeStyle = "#3A3E4A"; c.lineWidth = 4; c.strokeRect(40, 190, 432, 110); c.fillStyle = "#6A7080"; c.font = "bold 30px Arial"; c.fillText("No videos yet", 160, 255);
  }
});

// ---------------------------------------------------------------- building blocks
export const CastCtx = createContext(true);
export const Box: React.FC<{ p: V3; s: V3; c?: string; map?: THREE.Texture | null; r?: V3; em?: string; emI?: number; shadow?: boolean; o?: number; emMap?: THREE.Texture | null }> = ({ p, s, c = "#ffffff", map, r, em, emI = 1, shadow, o = 1, emMap }) => {
  const cast = useContext(CastCtx);
  return <mesh position={p} rotation={r} castShadow={(shadow ?? true) && cast} receiveShadow={cast}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} map={map ?? null} roughness={0.5} metalness={0} emissive={em ?? "#000000"} emissiveIntensity={em ? emI : 0} emissiveMap={emMap ?? null} transparent={o < 1} opacity={o} />
  </mesh>;
};
export const Panel: React.FC<{ p: V3; s: [number, number]; map: THREE.Texture; r?: V3; glow?: number; transparent?: boolean }> = ({ p, s, map, r, glow = 1, transparent }) => (
  <mesh position={p} rotation={r}><planeGeometry args={s} /><meshBasicMaterial map={map} toneMapped={false} transparent={transparent} depthWrite={!transparent} color={new THREE.Color(glow, glow, glow)} /></mesh>
);

export type Face = "neutral" | "happy" | "shock" | "sad" | "smug" | "grin" | "talk" | "sleep" | "focus" | "shy" | "creep";
export type Hair = "spiky" | "mom" | "dad" | "sis" | "cap" | "gran" | "bald" | "short" | "none" | "paper" | "pill";
export const Head: React.FC<{ face: Face; skin?: string; hair: Hair; hairC?: string; blink?: number; mouthOpen?: number }> = ({ face, skin = "#F2D2B4", hair, hairC = "#5A3A22", blink = 0, mouthOpen = 0 }) => {
  const S = 0.42, u = S / 8, z = S / 2 + 0.004;
  const shut = face === "grin" || face === "sleep" || face === "shy";
  const wide = face === "shock" ? 1.35 : 1;
  const old = hair === "gran" || hair === "bald";
  const browC = hair === "bald" ? "#F4F4F0" : hairC;
  const eye = (sx: number) => (
    <group position={[sx * 1.7 * u, 0.3 * u, z]}>
      {face === "creep" ? <>
        <Box p={[0, 0, 0]} s={[2.1 * u, 2.0 * u, 0.01]} c="#FFFFFF" shadow={false} />
        <Box p={[0, 0, 0.004]} s={[0.55 * u, 0.55 * u, 0.01]} c="#120A10" shadow={false} />
      </> : !shut && blink < 0.5 ? <>
        <Box p={[0, 0, 0]} s={[2 * u, (face === "focus" ? 1.0 : 1.6) * u * wide, 0.01]} c="#FFFFFF" shadow={false} />
        <Box p={[sx * -0.3 * u, face === "sad" ? -0.2 * u : 0, 0.004]} s={[0.9 * u, (face === "focus" ? 0.8 : 1.1) * u, 0.01]} c="#2A1E1A" shadow={false} />
      </> : <Box p={[0, -0.2 * u, 0]} s={[2 * u, 0.4 * u, 0.01]} c="#2A1E1A" shadow={false} r={[0, 0, face === "grin" ? sx * -0.4 : face === "shy" ? sx * 0.3 : 0]} />}
      {hair !== "none" && face !== "creep" ? <Box p={[0, (wide > 1 ? 2.0 : 1.5) * u, 0.002]} s={[(hair === "bald" ? 2.8 : 2.2) * u, (hair === "bald" ? 0.8 : 0.45) * u, 0.01]} c={browC} r={[0, 0, sx * (face === "smug" || face === "focus" ? 0.3 : wide > 1 ? -0.3 : face === "sad" ? -0.35 : -0.05)]} shadow={false} /> : null}
    </group>
  );
  const talking = face === "talk" ? mouthOpen : 0;
  const gw = 4.4 + mouthOpen * 2.6;
  const mouth = face === "creep" ? <group position={[0, -2.0 * u, z]}>
      <Box p={[0, 0, 0]} s={[gw * u, 1.5 * u, 0.01]} c="#2A0A14" shadow={false} />
      <Box p={[0, 0.25 * u, 0.003]} s={[(gw - 0.4) * u, 0.7 * u, 0.01]} c="#FFFFFF" shadow={false} />
      {Array.from({ length: Math.round(gw) }, (_, i) => <Box key={i} p={[(-gw / 2 + 0.5 + i) * u, 0.25 * u, 0.006]} s={[0.1 * u, 0.7 * u, 0.01]} c="#8A7A80" shadow={false} />)}
      <Box p={[-(gw / 2 + 0.3) * u, 0.55 * u, 0]} s={[0.7 * u, 0.6 * u, 0.01]} c="#2A0A14" shadow={false} />
      <Box p={[(gw / 2 + 0.3) * u, 0.55 * u, 0]} s={[0.7 * u, 0.6 * u, 0.01]} c="#2A0A14" shadow={false} />
    </group>
    : face === "shock" ? <Box p={[0, -2.3 * u, z]} s={[1.6 * u, 1.8 * u, 0.01]} c="#3A1418" shadow={false} />
    : face === "talk" ? <Box p={[0, -2.3 * u, z]} s={[2.2 * u, (0.4 + talking * 1.5) * u, 0.01]} c="#3A1418" shadow={false} />
    : face === "happy" || face === "grin" ? <><Box p={[0, -2.4 * u, z]} s={[3 * u, 0.7 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[-1.8 * u, -1.9 * u, z]} s={[0.6 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[1.8 * u, -1.9 * u, z]} s={[0.6 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /></>
    : face === "sad" ? <><Box p={[0, -2.2 * u, z]} s={[2.4 * u, 0.5 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[-1.3 * u, -2.6 * u, z]} s={[0.5 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[1.3 * u, -2.6 * u, z]} s={[0.5 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /></>
    : face === "smug" ? <Box p={[0.6 * u, -2.3 * u, z]} s={[2.4 * u, 0.5 * u, 0.01]} c="#7A2A2A" r={[0, 0, 0.25]} shadow={false} />
    : face === "sleep" ? <Box p={[0, -2.4 * u, z]} s={[1.2 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} />
    : <Box p={[0, -2.3 * u, z]} s={[2 * u, 0.45 * u, 0.01]} c="#7A2A2A" shadow={false} />;
  return (
    <group>
      <mesh geometry={HEAD_GEO} castShadow={false} receiveShadow={false}><meshStandardMaterial color={skin} roughness={0.45} /></mesh>
      {face === "shy" ? <><Box p={[-2.6 * u, -1.0 * u, z]} s={[1.4 * u, 0.8 * u, 0.01]} c="#FF8A9A" shadow={false} /><Box p={[2.6 * u, -1.0 * u, z]} s={[1.4 * u, 0.8 * u, 0.01]} c="#FF8A9A" shadow={false} /></> : null}
      {hair === "spiky" ? <>
        <Box p={[0, S * 0.4, -0.02]} s={[S * 1.08, S * 0.26, S * 1.08]} c={hairC} />
        {[[-0.18, 0.2], [0.0, 0.26], [0.18, 0.2], [-0.1, 0.12], [0.12, 0.1]].map(([x, h], i) => <Box key={i} p={[x * S * 1.5, S * 0.55 + h * 0.25, (i % 2 ? -0.06 : 0.06)]} s={[S * 0.22, S * 0.34, S * 0.22]} c={hairC} r={[0.3 * (i % 2 ? -1 : 1), 0, x * 2]} />)}
        <Box p={[0, S * 0.1, -S * 0.32]} s={[S * 1.06, S * 0.6, S * 0.46]} c={hairC} />
      </> : null}
      {hair === "mom" || hair === "sis" || hair === "short" || hair === "dad" ? <>
        <Box p={[0, S * 0.38, -0.02]} s={[S * 1.06, S * 0.3, S * 1.06]} c={hairC} />
        <Box p={[0, S * 0.08, -S * 0.3]} s={[S * 1.06, S * (hair === "mom" ? 0.9 : 0.7), S * 0.5]} c={hairC} />
      </> : null}
      {hair === "mom" ? <Box p={[0, S * 0.66, -S * 0.15]} s={[S * 0.4, S * 0.3, S * 0.4]} c={hairC} /> : null}
      {hair === "sis" ? <><Box p={[-S * 0.62, S * 0.1, -S * 0.1]} s={[S * 0.26, S * 0.34, S * 0.26]} c={hairC} /><Box p={[S * 0.62, S * 0.1, -S * 0.1]} s={[S * 0.26, S * 0.34, S * 0.26]} c={hairC} /></> : null}
      {hair === "dad" ? <Box p={[0, -S * 0.32, z - 0.012]} s={[S * 1.02, S * 0.36, 0.03]} c={hairC} shadow={false} /> : null}
      {hair === "cap" ? <><Box p={[0, S * 0.48, 0]} s={[S * 1.08, S * 0.26, S * 1.08]} c="#2E5AB8" /><Box p={[0, S * 0.38, S * 0.62]} s={[S * 1.0, S * 0.06, S * 0.3]} c="#22408A" /><Box p={[0, S * 0.5, S * 0.545]} s={[S * 0.24, S * 0.16, 0.01]} c="#FFD23F" shadow={false} /><Box p={[0, S * 0.05, -S * 0.3]} s={[S * 1.06, S * 0.5, S * 0.46]} c={hairC} /></> : null}
      {hair === "gran" ? <>
        <Box p={[0, S * 0.4, -0.04]} s={[S * 1.08, S * 0.28, S * 1.04]} c="#E8E8EC" />
        <Box p={[0, S * 0.08, -S * 0.3]} s={[S * 1.08, S * 0.8, S * 0.5]} c="#E8E8EC" />
        <Box p={[0, S * 0.7, -S * 0.2]} s={[S * 0.5, S * 0.4, S * 0.5]} c="#F4F4F8" />
        {[-1, 1].map((sx) => <Box key={sx} p={[sx * 1.7 * u, 0.3 * u, z + 0.01]} s={[2.6 * u, 2.2 * u, 0.005]} c="#2A1E1A" o={0.0} shadow={false} />)}
        {[-1, 1].map((sx) => <group key={`g${sx}`} position={[sx * 1.7 * u, 0.3 * u, z + 0.012]}>
          <Box p={[0, 1.15 * u, 0]} s={[2.6 * u, 0.3 * u, 0.01]} c="#2A1E1A" shadow={false} /><Box p={[0, -1.15 * u, 0]} s={[2.6 * u, 0.3 * u, 0.01]} c="#2A1E1A" shadow={false} />
          <Box p={[-1.3 * u, 0, 0]} s={[0.3 * u, 2.6 * u, 0.01]} c="#2A1E1A" shadow={false} /><Box p={[1.3 * u, 0, 0]} s={[0.3 * u, 2.6 * u, 0.01]} c="#2A1E1A" shadow={false} />
        </group>)}
        <Box p={[0, 0.3 * u, z + 0.012]} s={[0.8 * u, 0.3 * u, 0.01]} c="#2A1E1A" shadow={false} />
      </> : null}
      {hair === "paper" ? <>
        <Box p={[0, S * 0.66, 0]} s={[S * 1.04, S * 0.36, S * 0.5]} c="#F4F2F6" />
        <Box p={[0, S * 0.56, 0]} s={[S * 1.06, S * 0.08, S * 0.52]} c="#E040C0" em="#C020A0" emI={0.6} />
      </> : null}
      {hair === "pill" ? <>
        <Box p={[0, S * 0.38, -0.02]} s={[S * 1.06, S * 0.26, S * 1.06]} c={hairC} />
        <Box p={[0, S * 0.06, -S * 0.32]} s={[S * 1.06, S * 0.6, S * 0.44]} c={hairC} />
        <group position={[S * 0.12, S * 0.62, 0]} rotation={[0, 0, -0.18]}>
          <mesh><cylinderGeometry args={[S * 0.34, S * 0.36, S * 0.32, 16]} /><meshStandardMaterial color="#6A1A2A" roughness={0.5} /></mesh>
          <mesh position={[0, -S * 0.1, 0]}><cylinderGeometry args={[S * 0.365, S * 0.365, S * 0.07, 16]} /><meshStandardMaterial color="#C8A040" metalness={0.6} roughness={0.3} /></mesh>
        </group>
      </> : null}
      {hair === "bald" ? <Box p={[0, S * 0.02, -S * 0.36]} s={[S * 1.04, S * 0.3, S * 0.36]} c="#E8E8EC" /> : null}
      {eye(-1)}{eye(1)}
      {hair === "dad" ? <group position={[0, 0.06, 0]}>{mouth}</group> : hair === "bald" ? null : mouth}
      {old && hair === "gran" ? <Box p={[0, -1.2 * u, z]} s={[0.3 * u, 0.3 * u, 0.01]} c="#D8A890" shadow={false} /> : null}
    </group>
  );
};

/** A voxel person. Arms swing forward by armR/armL (radians); armRz / armLz swing them out sideways. */
type P = { p: V3; ry?: number; s?: number; shirt: THREE.Texture; pants: THREE.Texture; face: Face; hair: Hair; hairC?: string; skin?: string;
  headRy?: number; headRx?: number; armR?: number; armL?: number; armRz?: number; armLz?: number; legSwing?: number; legR?: number; blink?: number;
  held?: React.ReactNode; heldL?: React.ReactNode; lean?: number; skirt?: boolean; sit?: boolean; beard?: number; mouthOpen?: number; belt?: string };
export const Person: React.FC<P> = ({ p, ry = 0, s = 1, shirt, pants, face, hair, hairC, skin = "#F2D2B4", headRy = 0, headRx = 0, armR = 0, armL = 0, armRz = 0, armLz = 0,
  legSwing = 0, legR, blink = 0, held, heldL, lean = 0, skirt, sit, beard = 0, mouthOpen = 0, belt }) => (
  <CastCtx.Provider value={false}><group position={p} rotation={[0, ry, 0]} scale={s}>
    <group rotation={[lean, 0, 0]}>
      <group position={[-0.125, 0.6, 0]} rotation={[sit ? -Math.PI / 2 : legSwing, 0, 0]}><Box p={[0, -0.3, 0]} s={[0.25, 0.6, 0.28]} map={pants} /></group>
      <group position={[0.125, 0.6, 0]} rotation={[sit ? -Math.PI / 2 : legR ?? -legSwing, 0, 0]}><Box p={[0, -0.3, 0]} s={[0.25, 0.6, 0.28]} map={pants} /></group>
      {skirt ? <Box p={[0, 0.5, sit ? 0.12 : 0]} s={[0.58, 0.24, sit ? 0.5 : 0.34]} map={pants} /> : null}
      <group position={[0, 0.6, 0]}>
        <Box p={[0, 0.3, 0]} s={[0.5, 0.6, 0.28]} map={shirt} />
        {belt ? <Box p={[0, 0.06, 0]} s={[0.52, 0.08, 0.3]} c={belt} /> : null}
        <group position={[-0.375, 0.55, 0]} rotation={[-armL, 0, -armLz]}><Box p={[0, -0.2, 0]} s={[0.25, 0.5, 0.28]} map={shirt} /><Box p={[0, -0.53, 0]} s={[0.25, 0.16, 0.28]} c={skin} /><group position={[0, -0.68, 0]}>{heldL}</group></group>
        <group position={[0.375, 0.55, 0]} rotation={[-armR, 0, armRz]}><Box p={[0, -0.2, 0]} s={[0.25, 0.5, 0.28]} map={shirt} /><Box p={[0, -0.53, 0]} s={[0.25, 0.16, 0.28]} c={skin} /><group position={[0, -0.68, 0]}>{held}</group></group>
        <group position={[0, 0.83, 0]} rotation={[headRx, headRy, 0]}>
          <Head face={face} hair={hair} hairC={hairC} skin={skin} blink={blink} mouthOpen={mouthOpen} />
          {beard > 0 ? <group position={[0, -0.12, 0.2]}>
            <Box p={[0, 0, 0]} s={[0.46, 0.2, 0.12]} c="#F4F4F0" />
            <Box p={[0, -beard / 2 - 0.08, 0.04]} s={[0.36, beard, 0.1]} c="#ECECE6" r={[0.06, 0, 0]} />
            <Box p={[0, -beard - 0.12, 0.06]} s={[0.22, 0.12, 0.08]} c="#E4E4DE" />
            <Box p={[-0.13, 0.08, 0.06]} s={[0.2, 0.06, 0.04]} c="#FFFFFF" r={[0, 0, 0.3]} /><Box p={[0.13, 0.08, 0.06]} s={[0.2, 0.06, 0.04]} c="#FFFFFF" r={[0, 0, -0.3]} />
          </group> : null}
        </group>
      </group>
    </group>
  </group></CastCtx.Provider>
);
export const Phone: React.FC<{ on?: boolean; ring?: boolean }> = ({ on = true, ring }) => (
  <group rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.04]}>
    <Box p={[0, 0, 0]} s={[0.12, 0.22, 0.02]} c="#15151A" shadow={false} />
    <Box p={[0, 0, 0.012]} s={[0.1, 0.19, 0.005]} c={on ? "#BFE4FF" : "#222"} em={on ? "#8AC8FF" : undefined} emI={1.4} shadow={false} />
    {ring ? <mesh position={[0, 0, 0.03]}><torusGeometry args={[0.16, 0.018, 6, 24]} /><meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={2} /></mesh> : null}
  </group>
);
const SelfieStick: React.FC = () => (
  <group rotation={[Math.PI / 2 + 0.6, 0, 0]}><Box p={[0, 0, 0.35]} s={[0.025, 0.025, 0.7]} c="#2A2A30" shadow={false} /><group position={[0, 0, 0.72]} rotation={[-Math.PI / 2, 0, 0]}><Phone /></group></group>
);

export const Tree: React.FC<{ p: V3; T: ReturnType<typeof useTex>; h?: number; s?: number }> = ({ p, T, h = 3, s = 1 }) => (
  <group position={p} scale={s}>
    {Array.from({ length: h }, (_, i) => <Box key={i} p={[0, 0.25 + i * 0.5, 0]} s={[0.4, 0.5, 0.4]} map={T.log} />)}
    {[[-0.5, 0, 0], [0.5, 0, 0], [0, 0, -0.5], [0, 0, 0.5], [0, 0.5, 0], [-0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], [0.5, 0, -0.5], [0, 0.5, 0.5], [0, 0.5, -0.5], [-0.5, 0.5, 0], [0.5, 0.5, 0], [0, 1.0, 0]].map(([x, y, z], i) => <Box key={i} p={[x, h * 0.5 - 0.25 + y, z]} s={[0.5, 0.5, 0.5]} map={T.leaf} />)}
  </group>
);
export const Dog: React.FC<{ p: V3; ry?: number; t: number; asleep?: boolean }> = ({ p, ry = 0, t, asleep }) => {
  const br = asleep ? 1 + Math.sin(t * 2.4) * 0.03 : 1;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Box p={[0, 0.2, 0]} s={[0.36, 0.26 * br, 0.62]} c="#E8963A" />
      <Box p={[0, 0.34 * br, -0.05]} s={[0.3, 0.06, 0.4]} c="#FFFFFF" shadow={false} />
      <group position={[0, asleep ? 0.2 : 0.4, 0.36]}>
        <Box p={[0, 0, 0]} s={[0.34, 0.3, 0.3]} c="#E8963A" />
        <Box p={[0, -0.06, 0.18]} s={[0.2, 0.14, 0.12]} c="#FFFFFF" />
        <Box p={[0, -0.02, 0.25]} s={[0.08, 0.06, 0.03]} c="#1A1014" shadow={false} />
        <Box p={[-0.2, 0.04, -0.02]} s={[0.07, 0.24, 0.16]} c="#8A4A1A" r={[0, 0, 0.3]} /><Box p={[0.2, 0.04, -0.02]} s={[0.07, 0.24, 0.16]} c="#8A4A1A" r={[0, 0, -0.3]} />
        {asleep ? <><Box p={[-0.08, 0.05, 0.151]} s={[0.07, 0.015, 0.01]} c="#1A1014" shadow={false} /><Box p={[0.08, 0.05, 0.151]} s={[0.07, 0.015, 0.01]} c="#1A1014" shadow={false} /></>
          : <><Box p={[-0.08, 0.05, 0.151]} s={[0.05, 0.06, 0.01]} c="#1A1014" shadow={false} /><Box p={[0.08, 0.05, 0.151]} s={[0.05, 0.06, 0.01]} c="#1A1014" shadow={false} /></>}
      </group>
      {[[-0.12, 0.2], [0.12, 0.2], [-0.12, -0.2], [0.12, -0.2]].map(([x, z], i) => <Box key={i} p={[x, 0.06, z]} s={[0.1, asleep ? 0.06 : 0.14, 0.1]} c="#D8862E" />)}
      <Box p={[0, 0.3, -0.36]} s={[0.06, 0.06, 0.2]} c="#E8963A" r={[0.6 + (asleep ? 0 : Math.sin(t * 14) * 0.3), 0, 0]} />
    </group>
  );
};
/** The golden play-button plaque. */
const Plaque: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (
  <group position={p} rotation={r} scale={s}>
    <Box p={[0, 0, 0]} s={[1.0, 0.06, 0.8]} c="#F2C230" em="#C89A10" emI={0.35} />
    <Box p={[0, 0.035, 0]} s={[0.6, 0.02, 0.42]} c="#FFE27A" em="#FFD23F" emI={0.4} shadow={false} />
    <mesh position={[0.04, 0.05, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]}><circleGeometry args={[0.13, 3]} /><meshStandardMaterial color="#E2262E" /></mesh>
  </group>
);

export const HOUSE_COLORS = ["#F4B8C8", "#B8D8F4", "#F4E2A0", "#C8F0C0", "#E0C8F4", "#F8C8A0", "#A8E0E0"];
export const House: React.FC<{ x: number; z: number; i: number; night: number; flat?: boolean; h?: number; sign?: THREE.Texture; c?: string }> = ({ x, z, i, night, flat, h = 3.6 + (i % 3) * 0.6, sign, c: cc }) => {
  const side = Math.sign(x), front = x - side * 1.5;
  const c = cc ?? HOUSE_COLORS[i % HOUSE_COLORS.length];
  const lit = (r: number) => night > 0.3 && random(`lit${i}${r}`) < 0.75;
  return (
    <group>
      <Box p={[x, h / 2, z]} s={[3, h, 3.4]} c={c} />
      <Box p={[x, h + 0.08, z]} s={[3.2, 0.16, 3.6]} c={flat ? "#8A8A92" : "#7A4A3A"} />
      {flat ? null : <Box p={[x, h + 0.5, z]} s={[2.6, 0.7, 3.4]} c="#C8503A" r={[0, 0, 0]} />}
      {/* awning and door */}
      <Box p={[front - side * 0.02, 1.0, z]} s={[0.06, 2.0, 0.9]} c="#6A4228" />
      <Box p={[front - side * 0.25, 2.25, z]} s={[0.5, 0.08, 1.6]} c={["#E2443A", "#2E6AE8", "#3AB86A"][i % 3]} />
      {[0, 1].map((r) => [-1, 1].map((k) => (
        <Box key={`${r}${k}`} p={[front - side * 0.01, 1.4 + r * 1.3 + (r === 0 ? 0.3 : 0), z + k * 1.05]} s={[0.05, 0.75, 0.6]} c={lit(r * 2 + k) ? "#FFE28A" : "#7AB8E0"} em={lit(r * 2 + k) ? "#FFC84A" : undefined} emI={1.6} shadow={false} />
      )))}
      {sign ? <Panel p={[front - side * 0.03, 3.1, z]} r={[0, -side * Math.PI / 2, 0]} s={[2.4, 0.6]} map={sign} /> : null}
      {flat ? [[-1.4, -1.6], [1.4, -1.6], [-1.4, 1.6], [1.4, 1.6]].map(([dx, dz], k) => <Box key={k} p={[x + dx, h + 0.35, z + dz]} s={[0.2, 0.5, 0.2]} c="#8A8A92" />) : null}
    </group>
  );
};

export const Lamp: React.FC<{ x: number; z: number; night: number; dark?: boolean }> = ({ x, z, night: n0, dark }) => { const night = dark ? 0 : n0; return (
  <group>
    <Box p={[x, 1.3, z]} s={[0.1, 2.6, 0.1]} c="#2A2A30" />
    <Box p={[x, 2.7, z]} s={[0.28, 0.3, 0.28]} c={night > 0.3 ? "#FFE28A" : "#E8E0C8"} em={night > 0.3 ? "#FFC84A" : undefined} emI={2.5} />
    {night > 0.3 ? <pointLight position={[x, 2.4, z]} intensity={night * 3} distance={5} color="#FFC870" /> : null}
  </group>
); };

/** Moves the camera each frame (frame-driven, deterministic). */
export const CameraRig: React.FC<{ pos: V3; look: V3; fov: number }> = ({ pos, look, fov }) => {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    camera.position.set(...pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(...look);
  }, [camera, pos[0], pos[1], pos[2], look[0], look[1], look[2], fov]);
  return null;
};
