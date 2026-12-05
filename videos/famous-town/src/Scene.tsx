import React, { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { random, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { SHOTS, T, TOTAL, HOME, ROOM, DOJO, V3 } from "./story";
import words from "../public/words.json";
const WORDS = words as { s: number; e: number; who: string }[];

/**
 * "In this town, everybody's famous": a voxel town where every head has a view counter, a family that films its
 * soup, a kid with 3 views, and a tiny dojo master who teaches him (and has zero videos himself).
 * Original characters and world. Animate ONLY from useCurrentFrame(); never useFrame() or a clock.
 */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (x: number) => Easing.out(Easing.cubic)(clamp(x));
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

// ---------------------------------------------------------------- pixel textures
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const pixelTex = (seed: string, palette: string[], n = 16, repeat: [number, number] = [1, 1], fn?: (x: number, y: number) => string | null) => {
  const data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const x = i % n, y = Math.floor(i / n);
    const c = hex(fn?.(x, y) ?? palette[Math.floor(random(`${seed}${i}`) * palette.length)]);
    data.set([c[0], c[1], c[2], 255], i * 4);
  }
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  return t;
};
const shirt = (seed: string, a: string, b: string, fn?: (x: number, y: number) => string | null) => pixelTex(seed, [a, b], 8, [1, 1], fn);
const useTex = () => useMemo(() => ({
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
const canvasTex = (key: string, w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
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
const counterTex = (n: number) => canvasTex(`views${Math.round(n)}`, 512, 128, (c) => {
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
const Counter: React.FC<{ p: V3; n: number; s?: number }> = ({ p, n, s = 1 }) => {
  const map = counterTex(n);
  return <sprite position={p} scale={[0.95 * s, 0.24 * s, 1]} renderOrder={10}><spriteMaterial map={map} transparent depthTest={false} toneMapped={false} /></sprite>;
};
const signTex = (text: string, bg: string, fg: string, w = 512, h = 160) => canvasTex(`sign${text}${bg}`, w, h, (c) => {
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  c.fillStyle = fg; c.font = `900 ${h * 0.6}px Arial Black, Arial, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, w / 2, h / 2 + 4);
});
const zTex = () => canvasTex("zzz", 128, 128, (c) => { c.fillStyle = "#FFFFFF"; c.strokeStyle = "#12121A"; c.lineWidth = 10; c.font = "900 110px Arial Black, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.strokeText("z", 64, 64); c.fillText("z", 64, 64); });
type Screen = "editor" | "upload" | "video" | "grid" | "views3" | "views300" | "channel0" | "dark";
const screenTex = (kind: Screen) => canvasTex(`scr${kind}`, 512, 320, (c) => {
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
const Box: React.FC<{ p: V3; s: V3; c?: string; map?: THREE.Texture | null; r?: V3; em?: string; emI?: number; shadow?: boolean; o?: number; emMap?: THREE.Texture | null }> = ({ p, s, c = "#ffffff", map, r, em, emI = 1, shadow = true, o = 1, emMap }) => (
  <mesh position={p} rotation={r} castShadow={shadow} receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} map={map ?? null} roughness={0.85} emissive={em ?? "#000000"} emissiveIntensity={em ? emI : 0} emissiveMap={emMap ?? null} transparent={o < 1} opacity={o} />
  </mesh>
);
const Panel: React.FC<{ p: V3; s: [number, number]; map: THREE.Texture; r?: V3; glow?: number; transparent?: boolean }> = ({ p, s, map, r, glow = 1, transparent }) => (
  <mesh position={p} rotation={r}><planeGeometry args={s} /><meshBasicMaterial map={map} toneMapped={false} transparent={transparent} depthWrite={!transparent} color={new THREE.Color(glow, glow, glow)} /></mesh>
);

type Face = "neutral" | "happy" | "shock" | "sad" | "smug" | "grin" | "talk" | "sleep" | "focus" | "shy";
type Hair = "spiky" | "mom" | "dad" | "sis" | "cap" | "gran" | "bald" | "short" | "none";
const Head: React.FC<{ face: Face; skin?: string; hair: Hair; hairC?: string; blink?: number; mouthOpen?: number }> = ({ face, skin = "#F2D2B4", hair, hairC = "#5A3A22", blink = 0, mouthOpen = 0 }) => {
  const S = 0.5, u = S / 8, z = S / 2 + 0.004;
  const shut = face === "grin" || face === "sleep" || face === "shy";
  const wide = face === "shock" ? 1.35 : 1;
  const old = hair === "gran" || hair === "bald";
  const browC = hair === "bald" ? "#F4F4F0" : hairC;
  const eye = (sx: number) => (
    <group position={[sx * 1.7 * u, 0.3 * u, z]}>
      {!shut && blink < 0.5 ? <>
        <Box p={[0, 0, 0]} s={[2 * u, (face === "focus" ? 1.0 : 1.6) * u * wide, 0.01]} c="#FFFFFF" shadow={false} />
        <Box p={[sx * -0.3 * u, face === "sad" ? -0.2 * u : 0, 0.004]} s={[0.9 * u, (face === "focus" ? 0.8 : 1.1) * u, 0.01]} c="#2A1E1A" shadow={false} />
      </> : <Box p={[0, -0.2 * u, 0]} s={[2 * u, 0.4 * u, 0.01]} c="#2A1E1A" shadow={false} r={[0, 0, face === "grin" ? sx * -0.4 : face === "shy" ? sx * 0.3 : 0]} />}
      {hair !== "none" ? <Box p={[0, (wide > 1 ? 2.0 : 1.5) * u, 0.002]} s={[(hair === "bald" ? 2.8 : 2.2) * u, (hair === "bald" ? 0.8 : 0.45) * u, 0.01]} c={browC} r={[0, 0, sx * (face === "smug" || face === "focus" ? 0.3 : wide > 1 ? -0.3 : face === "sad" ? -0.35 : -0.05)]} shadow={false} /> : null}
    </group>
  );
  const talking = face === "talk" ? mouthOpen : 0;
  const mouth = face === "shock" ? <Box p={[0, -2.3 * u, z]} s={[1.6 * u, 1.8 * u, 0.01]} c="#3A1418" shadow={false} />
    : face === "talk" ? <Box p={[0, -2.3 * u, z]} s={[2.2 * u, (0.4 + talking * 1.5) * u, 0.01]} c="#3A1418" shadow={false} />
    : face === "happy" || face === "grin" ? <><Box p={[0, -2.4 * u, z]} s={[3 * u, 0.7 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[-1.8 * u, -1.9 * u, z]} s={[0.6 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[1.8 * u, -1.9 * u, z]} s={[0.6 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /></>
    : face === "sad" ? <><Box p={[0, -2.2 * u, z]} s={[2.4 * u, 0.5 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[-1.3 * u, -2.6 * u, z]} s={[0.5 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[1.3 * u, -2.6 * u, z]} s={[0.5 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /></>
    : face === "smug" ? <Box p={[0.6 * u, -2.3 * u, z]} s={[2.4 * u, 0.5 * u, 0.01]} c="#7A2A2A" r={[0, 0, 0.25]} shadow={false} />
    : face === "sleep" ? <Box p={[0, -2.4 * u, z]} s={[1.2 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} />
    : <Box p={[0, -2.3 * u, z]} s={[2 * u, 0.45 * u, 0.01]} c="#7A2A2A" shadow={false} />;
  return (
    <group>
      <Box p={[0, 0, 0]} s={[S, S, S]} c={skin} />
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
const Person: React.FC<P> = ({ p, ry = 0, s = 1, shirt, pants, face, hair, hairC, skin = "#F2D2B4", headRy = 0, headRx = 0, armR = 0, armL = 0, armRz = 0, armLz = 0,
  legSwing = 0, legR, blink = 0, held, heldL, lean = 0, skirt, sit, beard = 0, mouthOpen = 0, belt }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <group rotation={[lean, 0, 0]}>
      <group position={[-0.13, 0.6, 0]} rotation={[sit ? -Math.PI / 2 : legSwing, 0, 0]}><Box p={[0, -0.3, 0]} s={[0.24, 0.6, 0.24]} map={pants} /></group>
      <group position={[0.13, 0.6, 0]} rotation={[sit ? -Math.PI / 2 : legR ?? -legSwing, 0, 0]}><Box p={[0, -0.3, 0]} s={[0.24, 0.6, 0.24]} map={pants} /></group>
      {skirt ? <Box p={[0, 0.5, sit ? 0.12 : 0]} s={[0.58, 0.24, sit ? 0.5 : 0.34]} map={pants} /> : null}
      <group position={[0, 0.6, 0]}>
        <Box p={[0, 0.3, 0]} s={[0.5, 0.6, 0.28]} map={shirt} />
        {belt ? <Box p={[0, 0.06, 0]} s={[0.52, 0.08, 0.3]} c={belt} /> : null}
        <group position={[-0.36, 0.55, 0]} rotation={[-armL, 0, -armLz]}><Box p={[0, -0.25, 0]} s={[0.2, 0.6, 0.2]} map={shirt} /><Box p={[0, -0.6, 0]} s={[0.18, 0.14, 0.18]} c={skin} /><group position={[0, -0.68, 0]}>{heldL}</group></group>
        <group position={[0.36, 0.55, 0]} rotation={[-armR, 0, armRz]}><Box p={[0, -0.25, 0]} s={[0.2, 0.6, 0.2]} map={shirt} /><Box p={[0, -0.6, 0]} s={[0.18, 0.14, 0.18]} c={skin} /><group position={[0, -0.68, 0]}>{held}</group></group>
        <group position={[0, 0.86, 0]} rotation={[headRx, headRy, 0]}>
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
  </group>
);
const Phone: React.FC<{ on?: boolean; ring?: boolean }> = ({ on = true, ring }) => (
  <group rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.04]}>
    <Box p={[0, 0, 0]} s={[0.12, 0.22, 0.02]} c="#15151A" shadow={false} />
    <Box p={[0, 0, 0.012]} s={[0.1, 0.19, 0.005]} c={on ? "#BFE4FF" : "#222"} em={on ? "#8AC8FF" : undefined} emI={1.4} shadow={false} />
    {ring ? <mesh position={[0, 0, 0.03]}><torusGeometry args={[0.16, 0.018, 6, 24]} /><meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={2} /></mesh> : null}
  </group>
);
const SelfieStick: React.FC = () => (
  <group rotation={[Math.PI / 2 + 0.6, 0, 0]}><Box p={[0, 0, 0.35]} s={[0.025, 0.025, 0.7]} c="#2A2A30" shadow={false} /><group position={[0, 0, 0.72]} rotation={[-Math.PI / 2, 0, 0]}><Phone /></group></group>
);

const Tree: React.FC<{ p: V3; T: ReturnType<typeof useTex>; h?: number; s?: number }> = ({ p, T, h = 3, s = 1 }) => (
  <group position={p} scale={s}>
    {Array.from({ length: h }, (_, i) => <Box key={i} p={[0, 0.25 + i * 0.5, 0]} s={[0.4, 0.5, 0.4]} map={T.log} />)}
    {[[-0.5, 0, 0], [0.5, 0, 0], [0, 0, -0.5], [0, 0, 0.5], [0, 0.5, 0], [-0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], [0.5, 0, -0.5], [0, 0.5, 0.5], [0, 0.5, -0.5], [-0.5, 0.5, 0], [0.5, 0.5, 0], [0, 1.0, 0]].map(([x, y, z], i) => <Box key={i} p={[x, h * 0.5 - 0.25 + y, z]} s={[0.5, 0.5, 0.5]} map={T.leaf} />)}
  </group>
);
const Dog: React.FC<{ p: V3; ry?: number; t: number; asleep?: boolean }> = ({ p, ry = 0, t, asleep }) => {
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

// ---------------------------------------------------------------- the street
type Townie = { p: V3; ry: number; shirt: keyof ReturnType<typeof useTex>; pants: keyof ReturnType<typeof useTex>; hair: Hair; hairC: string; n: number; skin: string; s: number; phone: boolean; skirt?: boolean };
const SHIRTS = ["mom", "dad", "sis", "gran", "mail", "hero"] as const;
const PANTS = ["momPants", "dadPants", "heroPants", "granSkirt", "sisSkirt"] as const;
const HAIRC = ["#3A2A1E", "#8A4A2A", "#E8C25A", "#1A1414", "#C85A2A"];
const SKINS = ["#F2D2B4", "#E0B48C", "#C08A5E", "#8A5A3A", "#F8DCC4"];
const TOWNIES: Townie[] = (() => {
  const out: Townie[] = [];
  const spots: [number, number, number][] = [[-2.3, -3.4, 0.4], [-2.1, -1.0, 0.6], [2.2, -0.3, -0.5], [-2.4, -6.0, 0.5], [2.4, -8.5, -0.6], [-2.2, -10.0, 0.4], [2.3, -12.5, -0.4], [-2.4, -15.0, 0.6], [2.1, -17.0, -0.3], [-2.0, -19.5, 0.5], [1.4, 1.6, -0.8], [-1.6, 3.0, 0.9]];
  spots.forEach(([x, z, ry], i) => {
    const hairs: Hair[] = ["short", "mom", "dad", "sis", "short"];
    const h = hairs[i % hairs.length];
    out.push({ p: [x, 0, z], ry, shirt: SHIRTS[i % 6] === "mail" ? "dad" : SHIRTS[i % 6], pants: PANTS[i % 5], hair: h, hairC: HAIRC[i % 5], skin: SKINS[(i * 3) % 5],
      n: Math.round((0.6 + random(`tn${i}`) * 9) * 10 ** (5 + (i % 3))), s: 0.8 + random(`ts${i}`) * 0.12, phone: i % 3 !== 2, skirt: PANTS[i % 5] === "granSkirt" || PANTS[i % 5] === "sisSkirt" });
  });
  return out;
})();
const HOUSE_COLORS = ["#F4B8C8", "#B8D8F4", "#F4E2A0", "#C8F0C0", "#E0C8F4", "#F8C8A0", "#A8E0E0"];
const House: React.FC<{ x: number; z: number; i: number; night: number; flat?: boolean; h?: number }> = ({ x, z, i, night, flat, h = 3.6 + (i % 3) * 0.6 }) => {
  const side = Math.sign(x), front = x - side * 1.5;
  const c = HOUSE_COLORS[i % HOUSE_COLORS.length];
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
      {flat ? [[-1.4, -1.6], [1.4, -1.6], [-1.4, 1.6], [1.4, 1.6]].map(([dx, dz], k) => <Box key={k} p={[x + dx, h + 0.35, z + dz]} s={[0.2, 0.5, 0.2]} c="#8A8A92" />) : null}
    </group>
  );
};
const Truck: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 1.0, -0.3]} s={[1.3, 1.5, 2.0]} c="#F4F4F0" />
    <Box p={[0, 0.85, 1.1]} s={[1.3, 1.2, 0.9]} c="#F4F4F0" />
    <Box p={[0, 1.15, 1.56]} s={[1.1, 0.5, 0.02]} c="#7AB8E0" shadow={false} />
    <Box p={[0.66, 1.1, -0.3]} s={[0.02, 0.3, 1.9]} c="#2E5AB8" shadow={false} />
    <Box p={[-0.66, 1.1, -0.3]} s={[0.02, 0.3, 1.9]} c="#2E5AB8" shadow={false} />
    {[[-0.6, 0.9], [0.6, 0.9], [-0.6, -0.8], [0.6, -0.8]].map(([x, z], i) => <Box key={i} p={[x, 0.25, z]} s={[0.2, 0.5, 0.5]} c="#1A1A20" />)}
  </group>
);
const Bunting: React.FC<{ z: number; y?: number }> = ({ z, y = 4.2 }) => (
  <group>
    {Array.from({ length: 14 }, (_, i) => {
      const x = -3.2 + i * 0.5, sag = -Math.sin((i / 13) * Math.PI) * 0.4;
      return <mesh key={i} position={[x, y + sag - 0.14, z]} rotation={[0, 0, Math.PI]}><circleGeometry args={[0.16, 3]} /><meshStandardMaterial color={["#E2443A", "#FFD23F", "#3AB86A", "#2E6AE8", "#FF8AD0"][i % 5]} side={THREE.DoubleSide} /></mesh>;
    })}
  </group>
);
const Lamp: React.FC<{ x: number; z: number; night: number }> = ({ x, z, night }) => (
  <group>
    <Box p={[x, 1.3, z]} s={[0.1, 2.6, 0.1]} c="#2A2A30" />
    <Box p={[x, 2.7, z]} s={[0.28, 0.3, 0.28]} c={night > 0.3 ? "#FFE28A" : "#E8E0C8"} em={night > 0.3 ? "#FFC84A" : undefined} emI={2.5} />
    {night > 0.3 ? <pointLight position={[x, 2.4, z]} intensity={night * 3} distance={5} color="#FFC870" /> : null}
  </group>
);
const DojoHouse: React.FC<{ z: number; night: number }> = ({ z, night }) => (
  <group position={[0, 0, z]}>
    <Box p={[0, 0.2, 0]} s={[8, 0.4, 5]} c="#8A8A92" />
    <Box p={[0, 1.9, 0]} s={[7, 3, 4]} c="#F4F0E4" />
    {[-3.4, -1.7, 0, 1.7, 3.4].map((x) => <Box key={x} p={[x, 1.9, 2.02]} s={[0.22, 3, 0.1]} c="#4E321E" />)}
    <Box p={[0, 3.45, 2.02]} s={[7.2, 0.2, 0.12]} c="#4E321E" />
    <Box p={[0, 0.5, 2.02]} s={[7.2, 0.2, 0.12]} c="#4E321E" />
    <Box p={[0, 3.8, 0]} s={[8.6, 0.5, 5.4]} c="#3A3A44" />
    <Box p={[0, 4.3, 0]} s={[6.4, 0.5, 4.2]} c="#2E2E38" />
    <Box p={[0, 4.75, 0]} s={[3.6, 0.4, 2.4]} c="#3A3A44" />
    <Box p={[0, 1.4, 2.05]} s={[1.6, 2.0, 0.06]} c={night > 0.3 ? "#FFD88A" : "#C8B89A"} em={night > 0.3 ? "#FFB84A" : undefined} emI={1.4} />
    <Panel p={[0, 3.15, 2.1]} s={[2.0, 0.55]} map={signTex("DOJO", "#4E321E", "#FFE8B0", 512, 140)} />
    {[-2.6, 2.6].map((x) => <group key={x}><Box p={[x, 1.2, 2.6]} s={[0.4, 0.8, 0.4]} c="#C8282E" em="#E2443A" emI={night > 0.3 ? 1.5 : 0.2} /><Box p={[x, 1.65, 2.6]} s={[0.3, 0.1, 0.3]} c="#2A2A30" /></group>)}
  </group>
);

// ---------------------------------------------------------------- whole-scene
export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const X = useTex();

  // camera: the shot table, a slow eased move inside each shot, and a small snap-zoom on every cut
  const si = SHOTS.reduce((k, s, i) => (t >= s.from ? i : k), 0), shot = SHOTS[si];
  const end = SHOTS[si + 1]?.from ?? TOTAL, k = Easing.inOut(Easing.quad)(clamp((t - shot.from) / (end - shot.from)));
  const punch = Math.exp(-(t - shot.from) * 10) * 0.08;
  const fov = shot.fov * (1 - punch);
  const shake = (shot.shake ?? 0) * 0.02 * Math.exp(-(t - shot.from) * 2.5);
  const tag = shot.tag;
  const ox = tag === "home" ? HOME : tag === "room" ? ROOM : tag === "dojo" ? DOJO : 0;
  const cam = lerp3(shot.pos[0], shot.pos[1], k).map((v, i) => v - (i === 0 ? ox : 0) + Math.sin(frame * (1.7 + i * 0.9)) * shake) as V3;
  const look = lerp3(shot.look[0], shot.look[1], k).map((v, i) => v - (i === 0 ? ox : 0)) as V3;

  // light: day, a warm dawn in the dojo before "Post", night when the town watches, a sunny morning at the end
  const night = t >= T.night - 0.2 && t < T.end ? 1 : 0;
  const dawn = t >= T.trained && t < T.three2 ? ramp(t, T.trained, T.morning) : 0;
  const sky = night ? "#141C40" : dawn > 0 ? new THREE.Color("#8EC8FF").lerp(new THREE.Color("#FFB878"), dawn).getStyle() : "#8EC8FF";
  const blink = Math.max(0, 1 - Math.abs(((t * 0.4) % 1) - 0.5) * 30);
  const talkOpen = Math.abs(Math.sin(t * 15)) * (0.6 + 0.4 * Math.sin(t * 3.1));
  const speaking = (who: string) => {
    return WORDS.some((x) => x.who === who && t >= x.s && t <= x.e + 0.05);
  };

  // --- story state
  const walkK = ramp(t, 0, T.walkEnd);
  const heroStreet: V3 = t < T.walkEnd + 0.5 ? [0, 0, -2.2 + walkK * 2.0] : t >= T.end ? [0, 0, -1.6 + ramp(t, T.end, TOTAL) * 1.6] : [0, 0, 0];
  const heroViews = t >= T.end ? Math.round(3_000_000 * ease(ramp(t, T.now, T.now + 0.8))) : 0;
  const mailViews = 4_000_000 * ease(ramp(t, T.four - 0.2, T.four + 0.6));
  const granViews = 40_000_000 * ease(ramp(t, T.forty - 0.2, T.forty + 0.6));
  const kickK = Math.max(0, Math.sin(clamp((t - T.kick) / 0.55) * Math.PI));
  const letterK = ramp(t, T.letter, T.letter + 0.7);
  const truckStop = t >= T.truck - 1.2 && t < T.night - 0.2 ? 1 - ease(ramp(t, T.truck - 1.2, T.truck)) : 0;
  const tripodFall = ease(ramp(t, T.fell, T.fell + 0.45));
  const danceT = t - T.dance;
  const domino = (i: number) => ease(ramp(t, T.lesson2 + 0.4 + i * 0.22, T.lesson2 + 0.62 + i * 0.22)) * 1.25;
  const leave = ramp(t, T.gone - 0.1, T.gone + 1.2);
  const lampOn = t >= T.nobody2 && t < T.dark + 0.5 ? 0 : 1;
  const postK = ramp(t, T.post, T.post + 0.3);

  const townies = useMemo(() => TOWNIES, []);
  const stars = useMemo(() => Array.from({ length: 60 }, (_, i) => [(random(`sx${i}`) - 0.5) * 60, 10 + random(`sy${i}`) * 14, -30 - random(`sz${i}`) * 10] as V3), []);

  const showStreet = tag === "street", showHome = tag === "home", showRoom = tag === "room", showDojo = tag === "dojo";
  const masterFace: Face = t >= T.shy - 0.4 && t < T.end ? "shy" : speaking("master") ? "talk" : t >= T.post + 0.3 && t < T.three2 ? "smug" : t >= T.watched && t < T.problem ? "focus" : "neutral";

  return (
    <ThreeCanvas width={width} height={height} shadows style={{ background: sky }} camera={{ fov, position: cam, near: 0.05, far: 90 }}>
      <CameraRig pos={cam} look={look} fov={fov} />
      <color attach="background" args={[sky]} />
      <fog attach="fog" args={[sky, night ? 10 : 22, night ? 34 : 60]} />
      <hemisphereLight args={[night ? "#6A7AD8" : dawn > 0 ? "#FFD8B0" : "#FFF4E0", night ? "#141830" : "#8A7A5A", night ? 0.9 : 1.6]} />
      <directionalLight position={[7, 12, tag === "street" ? 2 : 8]} intensity={night ? 0.7 : 2.8} color={night ? "#9AB4FF" : dawn > 0 ? "#FFB070" : "#FFEED0"} castShadow shadow-mapSize={[1536, 1536]}
        shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} shadow-bias={-0.0008}
      />

      {showStreet ? <group>
        {night ? stars.map((p, i) => <Box key={i} p={p} s={[0.12, 0.12, 0.12]} c="#FFFFFF" em="#FFFFFF" emI={2} shadow={false} />) : <>
          <Box p={[-12, 18, -60]} s={[4, 4, 0.2]} c="#FFE27A" em="#FFD84A" emI={1.4} shadow={false} />
          {[[-8, 12, -40], [6, 14, -44], [14, 11, -36], [-18, 13, -34]].map(([x, y, z], i) => <Box key={i} p={[x + Math.sin(t * 0.05 + i) * 0.5, y, z]} s={[5, 0.9, 2]} c="#FFFFFF" shadow={false} />)}
        </>}
        {night ? <Box p={[10, 16, -50]} s={[3, 3, 0.2]} c="#F0F4FF" em="#C8D8FF" emI={1.6} shadow={false} /> : null}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -12]} receiveShadow><planeGeometry args={[30, 60]} /><meshStandardMaterial map={X.cobble} roughness={1} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -12]} receiveShadow><planeGeometry args={[1.6, 60]} /><meshStandardMaterial map={X.brick} roughness={1} /></mesh>
        {[-2, -5.6, -9.2, -12.8, -16.4, -20.0, -23.6].map((z, i) => <group key={z}><House x={-4.6} z={z} i={i} night={night} flat={i === 3} /><House x={4.6} z={z} i={i + 3} night={night} /></group>)}
        {[-1.0, -6.5, -13.0, -19.5].map((z) => <Bunting key={z} z={z} />)}
        {[-4.0, -11.0, -18.0].map((z) => <group key={z}><Lamp x={-2.9} z={z} night={night} /><Lamp x={2.9} z={z + 3} night={night} /></group>)}
        <Tree p={[-3.0, 0, 1.8]} T={X} s={0.8} /><Tree p={[3.1, 0, -21.5]} T={X} s={0.8} />
        <DojoHouse z={-31} night={night} />
        {/* the mailman, his truck and the mailbox */}
        <Truck p={[2.9 - truckStop * 0.0, 0, -7.2 + truckStop * 6]} ry={Math.PI} />
        <Box p={[1.6, 0.55, -4.4]} s={[0.4, 0.5, 0.35]} c="#2E5AB8" /><Box p={[1.6, 0.15, -4.4]} s={[0.08, 0.3, 0.08]} c="#22305A" />
        {letterK > 0 && letterK < 1 ? <Box p={[1.6 - 0.25 + letterK * 0.25, 0.95 - letterK * 0.3, -4.4]} s={[0.02, 0.14, 0.2]} c="#FFFFFF" r={[0, 0, letterK]} /> : null}
        <Person p={[2.2, 0, -4.9]} ry={night ? -0.6 : -0.9} s={0.86} shirt={X.mail} pants={X.mailPants} hair="cap" hairC="#3A2A1E" skin="#E0B48C"
          face={t >= T.truck - 0.2 && t < T.night ? "shock" : "happy"} blink={blink}
          armR={t >= T.letter - 1.5 && t < T.letter + 1 ? 1.2 : 1.4} armL={t >= T.letter - 1.5 && t < T.letter + 1.2 ? 1.0 + letterK * 0.3 : 0.2} held={<SelfieStick />} />
        {t < T.night || night ? <Counter p={[2.2, 2.05, -4.9]} n={t >= T.truck - 2 ? mailViews : t < T.four - 0.2 ? 3_990_000 : mailViews} /> : null}
        {/* grandma doing karate on her flat roof */}
        <Person p={[-4.3, 3.68, -12.8]} ry={0.5} s={0.78} shirt={X.gran} pants={X.granSkirt} skirt hair="gran" face={night ? "grin" : kickK > 0.3 ? "focus" : "happy"} blink={blink}
          legR={night ? 0 : -kickK * 1.6} armR={night ? 1.2 : 1.3 + kickK * 0.3} armL={night ? 0.2 : 1.6 - kickK} armRz={night ? 0 : 0.2} lean={kickK * 0.15}
          held={night ? <Phone /> : null} />
        <Box p={[-4.3 + 0.9, 3.68 + 0.6, -12.8 + 0.9]} s={[0.04, 1.2, 0.04]} c="#2A2A30" />
        <group position={[-4.3 + 0.9, 4.55, -12.8 + 0.9]} rotation={[0, -2.6, 0]}><Phone /></group>
        {night ? null : <Counter p={[-4.3, 5.45, -12.8]} n={t < T.forty - 0.2 ? 39_800_000 : granViews} />}
        {/* the town */}
        {townies.map((q, i) => {
          const pointing = t >= T.pointed - 0.1 && t < T.dojo + 1.5;
          const watching = night;
          const cheer = t >= T.end;
          const ry = pointing ? Math.PI : watching ? q.ry * 0.5 : q.ry;
          return <group key={i}>
            <Person p={q.p} ry={ry} s={q.s} shirt={X[q.shirt] as THREE.Texture} pants={X[q.pants] as THREE.Texture} skirt={q.skirt} hair={q.hair} hairC={q.hairC} skin={q.skin}
              face={cheer ? "happy" : watching ? "shock" : pointing ? "neutral" : i % 2 ? "happy" : "talk"} mouthOpen={talkOpen} blink={blink}
              armR={cheer ? 2.9 : pointing ? 1.5 : q.phone || watching ? 1.35 : 0.2} armRz={pointing ? 0.15 : 0} armL={cheer ? 2.9 : 0.15 + (i % 2) * 0.1}
              held={pointing || cheer ? null : q.phone || watching ? <Phone ring={i % 4 === 0 && !watching} /> : null} />
            <Counter p={[q.p[0], 2.0 * q.s + 0.15, q.p[2]]} n={q.n} s={0.9} />
          </group>;
        })}
        {/* you */}
        <Person p={heroStreet} ry={t >= T.pointed - 0.2 && t < T.end ? Math.PI : 0} s={0.74} shirt={X.hero} pants={X.heroPants} hair="spiky" hairC="#E8862A"
          face={t >= T.end ? (t >= T.now ? "happy" : "grin") : t >= T.walkEnd - 0.1 ? "sad" : "neutral"} blink={blink}
          legSwing={t < T.walkEnd || t >= T.end ? Math.sin(t * 8) * 0.45 : 0} armR={t < T.walkEnd || t >= T.end ? -Math.sin(t * 8) * 0.35 : 0.05} armL={t < T.walkEnd || t >= T.end ? Math.sin(t * 8) * 0.35 : 0.05} />
        {t < T.pointed || t >= T.end ? <Counter p={[heroStreet[0], 1.75, heroStreet[2]]} n={heroViews} s={0.85} /> : null}
      </group> : null}

      {showHome ? <group>
        <Box p={[0, -0.05, -0.5]} s={[10, 0.1, 6]} map={X.plank} />
        <Box p={[0, 1.6, -3.5]} s={[10, 3.2, 0.2]} map={X.wallMint} />
        <Box p={[-5, 1.6, -0.5]} s={[0.2, 3.2, 6]} map={X.wallMint} />
        <Box p={[5, 1.6, -0.5]} s={[0.2, 3.2, 6]} map={X.wallMint} />
        <Box p={[1.8, 1.9, -3.38]} s={[1.6, 1.1, 0.05]} c={night ? "#1A2448" : "#BFE4FF"} em={night ? undefined : "#9AD0FF"} emI={0.5} shadow={false} />
        <Box p={[1.8, 1.9, -3.36]} s={[0.06, 1.1, 0.05]} c="#FFFFFF" shadow={false} /><Box p={[1.8, 1.9, -3.36]} s={[1.6, 0.06, 0.05]} c="#FFFFFF" shadow={false} />
        <Box p={[-1.8, 2.3, -3.38]} s={[0.9, 0.6, 0.04]} c="#F2C230" em="#C89A10" emI={0.2} />
        {/* table, soup, phones, a ring light */}
        <Box p={[0, 0.72, -0.4]} s={[2.4, 0.08, 1.3]} c="#C89A5A" />
        {[[-1.1, -0.95], [1.1, -0.95], [-1.1, 0.15], [1.1, 0.15]].map(([x, z], i) => <Box key={i} p={[x, 0.36, z]} s={[0.1, 0.72, 0.1]} c="#8A5A3A" />)}
        {[[-0.6, -0.8], [0.25, -0.4], [0.6, -0.8], [-0.6, 0.0], [0.9, -0.2]].map(([x, z], i) => <group key={i} position={[x, 0.79, z]}>
          <Box p={[0, 0.06, 0]} s={[0.36, 0.12, 0.36]} c="#FFFFFF" /><Box p={[0, 0.125, 0]} s={[0.3, 0.01, 0.3]} c="#E8963A" shadow={false} />
        </group>)}
        {t < T.asked ? <group position={[0.25, 1.35, -0.4]}><mesh rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.25, 0.03, 6, 24]} /><meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={2.5} /></mesh></group> : null}
        {t < T.asked ? <Box p={[0.25, 1.0, -1.25]} s={[0.04, 1.4, 0.04]} c="#2A2A30" /> : null}
        <Person p={[-0.6, 0, -1.25]} s={0.86} shirt={X.dad} pants={X.dadPants} hair="dad" hairC="#3A2A1E" face={t >= T.asked && t < T.pointed ? "neutral" : "focus"} blink={blink}
          armR={1.1} armL={0.9} held={<group rotation={[-0.9, 0, 0]}><Phone /></group>} headRx={t >= T.asked && t < T.pointed ? 0 : 0.45} />
        <Person p={[0.6, 0, -1.25]} s={0.82} shirt={X.mom} pants={X.momPants} hair="mom" hairC="#8A4A2A" face={t >= T.asked && t < T.pointed ? "neutral" : "happy"} blink={blink}
          armR={1.15} armL={0.2} held={<group rotation={[-0.9, 0, 0]}><Phone /></group>} headRx={t >= T.asked && t < T.pointed ? 0 : 0.4} />
        <Person p={[1.55, 0, -0.4]} ry={-Math.PI / 2} s={0.62} shirt={X.sis} pants={X.sisSkirt} skirt hair="sis" hairC="#3A2A1E" face={t >= T.asked && t < T.pointed ? "neutral" : "grin"} blink={blink}
          armR={1.3} armL={1.3} held={<group rotation={[-0.8, 0, 0]}><Phone /></group>} />
        <Person p={[0, 0, 0.55]} ry={Math.PI} s={0.74} shirt={X.hero} pants={X.heroPants} hair="spiky" hairC="#E8862A" face={t >= T.asked && t < T.pointed ? "talk" : "sad"} mouthOpen={talkOpen} blink={blink}
          armR={t >= T.asked && t < T.pointed ? 0.7 : 0.4} armL={0.4} armRz={t >= T.asked && t < T.pointed ? 0.4 : 0} />
        {/* the dog asleep on his golden button */}
        <Box p={[3.6, 0.01, -1.9]} s={[2.0, 0.02, 1.4]} map={X.rug} shadow={false} />
        <Plaque p={[3.6, 0.05, -1.9]} s={1.0} />
        <Dog p={[3.6, 0.1, -1.95]} ry={0.4} t={t} asleep />
        {[0, 1, 2].map((i) => { const z = ((t * 0.6 + i / 3) % 1); return <Panel key={i} p={[3.75 + z * 0.3, 0.75 + z * 0.6, -1.7]} s={[0.16 * (0.6 + z), 0.16 * (0.6 + z)]} map={zTex()} glow={1} transparent />; })}
        {/* the couch and Mom, sitting on her phone */}
        <Box p={[-3.9, 0.25, -1.5]} s={[1.9, 0.5, 0.9]} c="#4A6AA8" />
        <Box p={[-3.9, 0.75, -1.95]} s={[1.9, 0.6, 0.2]} c="#42609C" />
        {[-1, 1].map((k) => <Box key={k} p={[-3.9 + k * 0.95, 0.5, -1.5]} s={[0.15, 0.5, 0.9]} c="#42609C" />)}
        {t >= T.mom1 - 0.5 && t < T.asked ? <Person p={[-3.9, -0.02, -1.6]} s={0.82} sit shirt={X.mom} pants={X.momPants} hair="mom" hairC="#8A4A2A"
          face={t >= T.mom3 ? "shock" : "happy"} blink={blink} armR={t >= T.mom3 ? 0.4 : 1.2} armL={t >= T.mom3 ? 2.6 : 0.3} armLz={t >= T.mom3 ? 0.5 : 0}
          held={t < T.mom3 - 0.3 ? <group rotation={[-0.9, 0, 0]}><Phone /></group> : null} /> : null}
        {t >= T.mom3 - 0.3 && t < T.asked ? <group position={[-3.6, 0.52, -1.45]} rotation={[-Math.PI / 2, 0, 0.4]}><Box p={[0, 0, 0]} s={[0.12, 0.22, 0.02]} c="#15151A" /><Box p={[0, 0, 0.012]} s={[0.1, 0.19, 0.005]} c="#BFE4FF" em="#8AC8FF" emI={1.6} shadow={false} /></group> : null}
        <pointLight position={[0.25, 1.6, -0.4]} intensity={2.2} distance={4} color="#FFFFFF" />
        <pointLight position={[1.8, 2.4, 1.5]} intensity={night ? 0 : 3} distance={8} color="#FFF4E0" />
      </group> : null}

      {showRoom ? <group>
        <Box p={[0, -0.05, 0]} s={[8, 0.1, 7]} map={X.plank} />
        <Box p={[0, 1.6, -2.6]} s={[8, 3.2, 0.2]} map={X.wallBlue} />
        <Box p={[-3.6, 1.6, 0]} s={[0.2, 3.2, 7]} map={X.wallBlue} />
        <Box p={[0.6, 0.01, 1.2]} s={[2.2, 0.02, 1.6]} map={X.rug} shadow={false} />
        <Box p={[-1.8, 2.0, -2.48]} s={[1.3, 1.0, 0.05]} c="#BFE4FF" em="#9AD0FF" emI={0.5} shadow={false} />
        {/* bed */}
        <Box p={[2.4, 0.3, -1.4]} s={[1.4, 0.6, 2.2]} c="#E8E8F0" /><Box p={[2.4, 0.62, -1.0]} s={[1.3, 0.1, 1.4]} c="#3A8ADC" /><Box p={[2.4, 0.7, -2.2]} s={[0.8, 0.18, 0.4]} c="#FFFFFF" />
        {/* desk, computer, sandwich */}
        <Box p={[0.15, 0.75, -1.95]} s={[2.0, 0.08, 1.0]} c="#F4F4F0" />
        {[[-0.75, -2.35], [1.05, -2.35], [-0.75, -1.55], [1.05, -1.55]].map(([x, z], i) => <Box key={i} p={[x, 0.37, z]} s={[0.08, 0.74, 0.08]} c="#8A8A92" />)}
        <Box p={[0.15, 1.25, -2.25]} s={[1.1, 0.7, 0.06]} c="#15151A" />
        <Panel p={[0.15, 1.25, -2.215]} s={[1.0, 0.62]} map={screenTex(t >= T.three2 ? "views300" : t >= T.two ? "views3" : t >= T.threeViews ? "views3" : "editor")} glow={1.1} />
        <Box p={[0.15, 0.85, -2.25]} s={[0.1, 0.2, 0.1]} c="#15151A" /><Box p={[0.15, 0.8, -1.75]} s={[0.7, 0.03, 0.22]} c="#E8E8F0" />
        <group position={[-0.5, 0.8, -1.7]}>
          <Box p={[0, 0.01, 0]} s={[0.4, 0.02, 0.4]} c="#FFFFFF" />
          <Box p={[0, 0.05, 0]} s={[0.3, 0.05, 0.22]} c="#E8C890" /><Box p={[0, 0.085, 0]} s={[0.32, 0.02, 0.24]} c="#5AB848" /><Box p={[0, 0.1, 0]} s={[0.3, 0.015, 0.22]} c="#E2443A" /><Box p={[0, 0.13, 0]} s={[0.3, 0.05, 0.22]} c="#E8C890" />
        </group>
        {t >= T.threeViews && (t < T.dance - 0.3 || t >= T.two) ? <><Box p={[0.1, 0.45, -1.0]} s={[0.55, 0.08, 0.5]} c="#2A2A30" /><Box p={[0.1, 0.8, -0.78]} s={[0.55, 0.6, 0.08]} c="#2A2A30" /><Box p={[0.1, 0.22, -1.0]} s={[0.08, 0.44, 0.08]} c="#2A2A30" /></> : null}
        {/* the phone on its tripod: aimed at the sandwich, then at the dance; it falls over */}
        {(() => {
          const dancing = t >= T.dance - 0.3 && t < T.two;
          const base: V3 = dancing ? [0, 0, 2.2] : [-0.5, 0.8, -1.0];
          const h = dancing ? 1.1 : 0.3;
          return <group position={base} rotation={dancing ? [-tripodFall * 1.45, 0.2 * tripodFall, 0] : [0, 0, 0]}>
            {[-1, 0, 1].map((k) => <Box key={k} p={[k * 0.08, h / 2, (k === 0 ? 0.1 : -0.04)]} s={[0.02, h, 0.02]} c="#2A2A30" r={[k === 0 ? -0.15 : 0.08, 0, k * 0.12]} />)}
            <group position={[0, h + 0.1, 0]} rotation={[0, dancing ? Math.PI : Math.PI, 0]}><group rotation={[-Math.PI / 2, 0, 0]}><Phone /></group></group>
          </group>;
        })()}
        {/* you */}
        {(() => {
          const sitting = t < T.dance - 0.3 || t >= T.two;
          const dance = !sitting;
          const fall = t >= T.fell;
          return <Person p={sitting ? (t < T.threeViews ? [-0.9, 0, -0.6] : [0.1, 0, -0.9]) : [0, 0, 0.3]} ry={sitting ? (t < T.threeViews ? 0.9 : Math.PI) : 0} s={0.74}
            sit={sitting && t >= T.threeViews} shirt={X.hero} pants={X.heroPants} hair="spiky" hairC="#E8862A"
            face={t >= T.three2 ? "shock" : fall && dance ? "shock" : dance ? "grin" : t >= T.threeViews ? "sad" : "focus"} blink={blink}
            armR={dance ? 2.6 + Math.sin(danceT * 9) * 0.5 : t < T.threeViews ? 1.2 : t >= T.three2 ? 2.8 : 1.1} armL={dance ? 2.6 - Math.sin(danceT * 9) * 0.5 : t >= T.three2 ? 2.8 : 1.0}
            armRz={dance ? 0.6 : t >= T.three2 ? 0.4 : 0} armLz={dance ? 0.6 : t >= T.three2 ? 0.4 : 0} legSwing={dance ? Math.sin(danceT * 9) * 0.4 : 0}
            held={sitting && t < T.threeViews ? <group rotation={[-0.6, 0, 0]}><Phone /></group> : null} />;
        })()}
      </group> : null}

      {showDojo ? <group>
        <Box p={[0, -0.05, 0]} s={[10, 0.1, 9]} map={X.tatami} />
        <Box p={[0, 1.8, -3.6]} s={[10, 3.6, 0.2]} map={X.shoji} c={night ? "#8A90B0" : dawn > 0 ? "#FFE8C8" : "#FFFFFF"} em={dawn > 0.3 && !night ? "#FFB060" : undefined} emI={dawn * 0.5} />
        <Box p={[-4.9, 1.8, 0]} s={[0.2, 3.6, 9]} map={X.shoji} c={night ? "#8A90B0" : "#FFFFFF"} />
        <Box p={[4.9, 1.8, 0]} s={[0.2, 3.6, 9]} map={X.shoji} c={night ? "#8A90B0" : "#FFFFFF"} />
        {[-4, -2, 0, 2, 4].map((x) => <Box key={x} p={[x, 1.8, -3.45]} s={[0.18, 3.6, 0.12]} c="#4E321E" />)}
        <Box p={[0, 3.55, -3.45]} s={[10, 0.2, 0.14]} c="#4E321E" />
        {[-2.6, 2.6].map((x, i) => <group key={x}>
          <Box p={[x, 2.0, -3.4]} s={[0.7, 1.6, 0.03]} c="#F8F0DC" />
          <Box p={[x, 2.82, -3.4]} s={[0.8, 0.06, 0.05]} c="#4E321E" /><Box p={[x, 1.18, -3.4]} s={[0.8, 0.06, 0.05]} c="#4E321E" />
          <Panel p={[x, 2.0, -3.37]} s={[0.55, 1.4]} map={signTex(i ? "STORY" : "HOOK", "#F8F0DC", "#2A1A10", 140, 360)} />
        </group>)}
        {/* the master on his cushion */}
        <Box p={[0, 0.08, -2.5]} s={[0.9, 0.16, 0.9]} c="#C8282E" />
        <Person p={[0, 0.12, -2.55]} s={0.6} sit shirt={X.giBlack} pants={X.giBlack} hair="bald" skin="#F0C8A4" beard={0.62} face={masterFace} mouthOpen={talkOpen} blink={blink} belt="#C8282E"
          headRx={t >= T.shy - 0.4 && t < T.end ? 0.35 : 0}
          armR={t >= T.watched && t < T.problem ? 1.2 : t >= T.zero - 1.2 && t < T.shy - 0.4 ? 1.2 : t >= T.story - 0.3 && t < T.lesson1 ? 1.6 : 0.6}
          armL={t >= T.watched && t < T.problem ? 1.2 : t >= T.zero - 1.2 && t < T.shy - 0.4 ? 1.2 : 0.6}
          held={(t >= T.watched && t < T.problem) || (t >= T.zero - 1.2 && t < T.shy - 0.4) ? <group position={[-0.36, 0.02, 0.1]} rotation={[-0.4, Math.PI, 0]}>
            <Box p={[0, 0, 0]} s={[0.62, 0.42, 0.03]} c="#15151A" shadow={false} />
            <Panel p={[0, 0, -0.017]} s={[0.56, 0.36]} r={[0, Math.PI, 0]} map={screenTex(t >= T.zero - 1.2 ? "channel0" : "video")} glow={1.1} />
          </group> : null} />
        {/* you: standing before him, then training */}
        {(() => {
          const train = t >= T.lesson1 && t < T.post;
          const p: V3 = t >= T.lesson3 && t < T.trained ? [-2.9, 0, -1.6] : t >= T.lesson1 && t < T.lesson2 ? [2.4, 0, -1.4] : train ? [1.4, 0, 0.4] : [0.7, 0, -0.6];
          const kata = t >= T.trained && t < T.post ? Math.sin((t - T.trained) * 6) : 0;
          const lit = t >= T.lesson3 && t < T.trained ? lampOn : 1;
          return <group>
            <Person p={p} ry={t >= T.lesson3 && t < T.trained ? 0.5 : t >= T.lesson1 && t < T.lesson2 ? 0 : train ? -2.6 : Math.atan2(-0.7, -1.95)} s={0.74} shirt={X.gi} pants={X.gi} hair="spiky" hairC="#E8862A" belt={t >= T.three2 ? "#2A2A30" : "#FFFFFF"}
              skin={lit ? "#F2D2B4" : "#3A3040"}
              face={t >= T.post ? "shock" : t >= T.problem && t < T.lesson1 ? "shock" : t >= T.watched && t < T.problem ? "sad" : t >= T.trained ? "focus" : t >= T.lesson3 && lit ? "happy" : "neutral"} blink={blink}
              armR={t >= T.lesson1 && t < T.lesson2 ? 1.5 : kata ? 1.4 + kata * 0.6 : 0.2} armL={kata ? 1.4 - kata * 0.6 : 0.2} legR={kata ? -Math.max(0, kata) * 1.2 : undefined}
              held={t >= T.lesson1 && t < T.lesson2 ? <group rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.1]}>
                <Box p={[0, 0, 0]} s={[0.4, 0.3, 0.03]} c="#1A1A20" /><Box p={[0, 0.17, 0]} s={[0.42, 0.06, 0.035]} c="#FFFFFF" r={[0, 0, -0.3 * Math.max(0, 1 - (t - T.lesson1) * 3)]} />
              </group> : null} />
          </group>;
        })()}
        {/* students (lesson one: they leave if nothing happens) */}
        {[[-2.0, 1.6], [-1.0, 1.9], [0.0, 2.1], [1.0, 1.9], [2.0, 1.6]].map(([x, z], i) => {
          const l = t >= T.lesson1 && t < T.lesson2 ? clamp(leave * 1.6 - i * 0.15) : 0;
          if (t >= T.lesson2 && t < T.lesson3) return null;
          return <Person key={i} p={[x + 2.4 + l * 4 * (i % 2 ? 1 : -0.3), 0, z - 1.4 + l * 2]} ry={l > 0 ? Math.PI * 0.6 : Math.PI} s={0.66} sit={l === 0}
            shirt={X.gi} pants={X.gi} hair={(["short", "mom", "sis", "dad", "short"] as Hair[])[i]} hairC={HAIRC[i]} skin={SKINS[i]} belt={["#FFD23F", "#3AB86A", "#FFFFFF", "#2E6AE8", "#FFD23F"][i]}
            face={l > 0 ? "smug" : t >= T.lesson1 ? "sleep" : "neutral"} blink={blink} legSwing={l > 0 && l < 1 ? Math.sin(t * 10 + i) * 0.5 : 0} />;
        })}
        {/* lesson two: dominoes, each one knocks the next */}
        {Array.from({ length: 14 }, (_, i) => <group key={i} position={[-2.4 + i * 0.36, 0, 1.5]} rotation={[0, 0, -Math.min(domino(i), 1.15)]}>
          <Box p={[0, 0.27, 0]} s={[0.08, 0.54, 0.3]} c={i % 2 ? "#2A2A30" : "#F4F4EE"} />
        </group>)}
        {/* lesson three: the paper lantern that lights your face */}
        <group position={[-2.3, 1.55, -1.0]}>
          <Box p={[0, 0, 0]} s={[0.36, 0.46, 0.36]} c="#FFE8B0" em="#FFC860" emI={lampOn ? 2 : 0} />
          <Box p={[0, 0.26, 0]} s={[0.2, 0.06, 0.2]} c="#2A1A10" /><Box p={[0, 0.5, 0]} s={[0.03, 0.5, 0.03]} c="#2A1A10" />
          {lampOn && t >= T.lesson3 - 0.5 && t < T.trained ? <pointLight intensity={3} distance={3} color="#FFC870" /> : null}
        </group>
        {night ? <group position={[0.5, 0.1, -2.2]}><Box p={[0, 0.12, 0]} s={[0.1, 0.24, 0.1]} c="#F4F0E4" /><Box p={[0, 0.28, 0]} s={[0.04, 0.08, 0.04]} c="#FFD88A" em="#FFB040" emI={3} shadow={false} /><pointLight position={[0, 0.5, 0.3]} intensity={2.5} distance={4} color="#FFB060" /></group> : null}
        {dawn > 0 ? <pointLight position={[0, 2.6, -2.8]} intensity={dawn * 4} distance={8} color="#FFB070" /> : null}
        {t >= T.post && t < T.three2 ? <pointLight position={[0, 1.2, -1.6]} intensity={postK * 3} distance={3} color="#FFE8B0" /> : null}
        <pointLight position={[0, 2.8, 1.2]} intensity={night ? 0.4 : 2} distance={9} color="#FFF4E0" />
      </group> : null}
    </ThreeCanvas>
  );
};

/** Moves the camera each frame (frame-driven, deterministic). */
const CameraRig: React.FC<{ pos: V3; look: V3; fov: number }> = ({ pos, look, fov }) => {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    camera.position.set(...pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(...look);
  }, [camera, pos[0], pos[1], pos[2], look[0], look[1], look[2], fov]);
  return null;
};
