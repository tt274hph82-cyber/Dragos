import React, { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, random, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * "Bloxhaven Leap": a cinematic 6 s shot (cinema-skill brief, built with Three.js + Remotion) of an invented blocky
 * obby game. A cube-headed hero leaps between floating platforms above a sunset sea of clouds and lands on a
 * checkpoint. Animate ONLY from useCurrentFrame().
 */
type V3 = [number, number, number];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const io = (x: number) => Easing.inOut(Easing.cubic)(clamp(x));
const out = (x: number) => Easing.out(Easing.cubic)(clamp(x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lv = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

// ------------------------------------------------------------------ timing (seconds)
const CROUCH = 1.5, TAKEOFF = 2.2, LAND = 3.6, LIT = 4.4;
const A: V3 = [0, 0, 0];          // start platform top
const B: V3 = [2.8, 0.8, -1.1];   // checkpoint platform top
/** Jump progress with a slow-motion peak: speed 1.75 at the ends, 0.25 at the top. */
const warp = (x: number) => x - (0.75 * Math.sin(2 * Math.PI * x)) / (2 * Math.PI);
const heroAt = (t: number) => {
  const x = ramp(t, TAKEOFF, LAND), u = warp(x);
  const p = lv(A, B, u);
  p[1] += 4 * 1.5 * u * (1 - u);
  return { p, u, x };
};

// ------------------------------------------------------------------ camera path (Hermite through keys)
const KEYS: { t: number; pos: V3; look: V3 }[] = [
  { t: 0.0, pos: [-1.0, -2.4, 5.6], look: [0.2, -0.3, 0] },
  { t: 1.5, pos: [-1.5, 1.25, 4.3], look: [0.3, 1.0, 0] },
  { t: 2.2, pos: [-1.3, 1.3, 3.8], look: [0.6, 1.0, -0.2] },
  { t: 2.9, pos: [-0.2, 2.9, 4.7], look: [1.4, 2.9, -0.5] },
  { t: 3.3, pos: [0.9, 2.4, 3.8], look: [2.3, 2.15, -0.9] },
  { t: 3.6, pos: [1.3, 1.9, 3.0], look: [2.6, 1.6, -1.0] },
  { t: 4.4, pos: [1.6, 1.95, 2.7], look: [2.8, 1.65, -1.2] },
  { t: 6.0, pos: [0.9, 2.5, 4.9], look: [3.0, 2.0, -1.8] },
];
const hermite = (t: number, key: "pos" | "look"): V3 => {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1].t) i++;
  const k0 = KEYS[Math.max(0, i - 1)], k1 = KEYS[i], k2 = KEYS[i + 1], k3 = KEYS[Math.min(KEYS.length - 1, i + 2)];
  const h = k2.t - k1.t, s = clamp((t - k1.t) / h);
  const s2 = s * s, s3 = s2 * s;
  const h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = -2 * s3 + 3 * s2, h11 = s3 - s2;
  return [0, 1, 2].map((c) => {
    const m1 = i === 0 ? 0 : ((k2[key][c] - k0[key][c]) / (k2.t - k0.t)) * h;
    const m2 = i + 2 >= KEYS.length ? 0 : ((k3[key][c] - k1[key][c]) / (k3.t - k1.t)) * h;
    return h00 * k1[key][c] + h10 * m1 + h01 * k2[key][c] + h11 * m2;
  }) as V3;
};

// ------------------------------------------------------------------ textures
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const pixelTex = (seed: string, palette: string[], n = 8, fn?: (x: number, y: number) => string | null) => {
  const data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const x = i % n, y = Math.floor(i / n);
    const c = hex(fn?.(x, y) ?? palette[Math.floor(random(`${seed}${i}`) * palette.length)]);
    data.set([c[0], c[1], c[2], 255], i * 4);
  }
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  return t;
};
const glowTex = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d")!, r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.25, "rgba(255,255,255,0.45)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    t = new THREE.CanvasTexture(c); return t;
  };
})();
const useTex = () => useMemo(() => ({
  grass: pixelTex("grass", ["#5EC24A", "#54B442", "#68CE54", "#4CA63E"]),
  grassSide: pixelTex("gside", ["#8A5A3A", "#7A4E32", "#966444"], 8, (x, y) => (y > 5 || (y === 5 && x % 3 === 0) ? "#5EC24A" : null)),
  dirt: pixelTex("dirt", ["#8A5A3A", "#7A4E32", "#966444", "#6E452C"]),
  stone: pixelTex("stone", ["#7C7A8E", "#6E6C80", "#88869A", "#646276"]),
  hoodie: pixelTex("hood", ["#E0323C", "#D42C36"], 8, (x, y) => ((x === 3 || x === 4) && y > 1 && y < 6 ? "#FFD23F" : null)),
  jeans: pixelTex("jeans", ["#3A5AB8", "#34528E", "#4062A6"]),
  pad: pixelTex("pad", ["#3AE87A", "#30DA6E"], 8, (x, y) => (x === 0 || y === 0 || x === 7 || y === 7 ? "#1A9A48" : null)),
}), []);

// ------------------------------------------------------------------ building blocks
const Box: React.FC<{ p: V3; s: V3; c?: string; map?: THREE.Texture | null; r?: V3; em?: string; emI?: number; shadow?: boolean }> = ({ p, s, c = "#ffffff", map, r, em, emI = 1, shadow = true }) => (
  <mesh position={p} rotation={r} castShadow={shadow} receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} map={map ?? null} roughness={0.85} emissive={em ?? "#000000"} emissiveIntensity={em ? emI : 0} />
  </mesh>
);
const Glow: React.FC<{ p: V3; s: number; c: string; o?: number }> = ({ p, s, c, o = 1 }) => (
  <sprite position={p} scale={[s, s, s]}>
    <spriteMaterial map={glowTex()} color={c} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
  </sprite>
);
/** A floating platform: top at `p`, n x m blocks of 0.5, grass or neon stone, a tapering dirt underside. */
const Platform: React.FC<{ p: V3; n: number; m: number; T: ReturnType<typeof useTex>; kind?: "grass" | "neon"; neon?: string; seed: string }> = ({ p, n, m, T, kind = "grass", neon = "#4AD8FF", seed }) => {
  const blocks = useMemo(() => {
    const out: { p: V3; k: "top" | "under" }[] = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const x = (i - (n - 1) / 2) * 0.5, z = (j - (m - 1) / 2) * 0.5;
      out.push({ p: [x, -0.25, z], k: "top" });
      const edge = Math.min(i, j, n - 1 - i, m - 1 - j);
      const depth = 1 + edge + Math.floor(random(`${seed}${i}-${j}`) * 2);
      for (let d = 1; d < depth; d++) out.push({ p: [x, -0.25 - d * 0.5, z], k: "under" });
    }
    return out;
  }, [n, m, seed]);
  const top = kind === "grass" ? T.grassSide : T.stone;
  return (
    <group position={p}>
      {blocks.map((b, i) => <Box key={i} p={b.p} s={[0.5, 0.5, 0.5]} map={b.k === "top" ? top : kind === "grass" ? T.dirt : T.stone} />)}
      {/* grass/stone top skin so the top face reads as a surface */}
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[n * 0.5, m * 0.5, n, m]} />
        <meshStandardMaterial map={kind === "grass" ? T.grass : T.stone} roughness={0.9} />
      </mesh>
      {kind === "neon" ? <>
        {[[0, n * 0.5 + 0.04, m * 0.25 + 0.01, 0], [0, n * 0.5 + 0.04, -m * 0.25 - 0.01, 0]].map(([x, w, z], i) => <Box key={i} p={[x, -0.04, z]} s={[w, 0.07, 0.05]} c={neon} em={neon} emI={2.2} shadow={false} />)}
        {[[n * 0.25 + 0.01], [-n * 0.25 - 0.01]].map(([x], i) => <Box key={`s${i}`} p={[x, -0.04, 0]} s={[0.05, 0.07, m * 0.5 + 0.04]} c={neon} em={neon} emI={2.2} shadow={false} />)}
      </> : null}
    </group>
  );
};

// ------------------------------------------------------------------ the hero (cube head, red hoodie)
const Head: React.FC<{ blink: number; face: "calm" | "focus" | "joy" }> = ({ blink, face }) => {
  const S = 0.5, u = S / 8, z = S / 2 + 0.004;
  const eye = (sx: number) => (
    <group position={[sx * 1.7 * u, 0.3 * u, z]}>
      {blink < 0.5 ? <>
        <Box p={[0, 0, 0]} s={[2 * u, (face === "joy" ? 1.2 : 1.8) * u, 0.01]} c="#FFFFFF" shadow={false} />
        <Box p={[sx * -0.25 * u, face === "focus" ? 0.2 * u : 0, 0.004]} s={[0.9 * u, 1.1 * u, 0.01]} c="#1E1620" shadow={false} />
      </> : <Box p={[0, -0.2 * u, 0]} s={[2 * u, 0.4 * u, 0.01]} c="#1E1620" shadow={false} />}
      <Box p={[0, 1.6 * u, 0]} s={[2.2 * u, 0.45 * u, 0.01]} c="#3A2416" r={[0, 0, sx * (face === "focus" ? 0.3 : -0.05)]} shadow={false} />
    </group>
  );
  return (
    <group>
      <Box p={[0, 0, 0]} s={[S, S, S]} c="#F6CE7A" />
      <Box p={[0, S * 0.38, -0.02]} s={[S * 1.06, S * 0.3, S * 1.06]} c="#3A2416" />
      <Box p={[0, S * 0.08, -S * 0.3]} s={[S * 1.06, S * 0.7, S * 0.5]} c="#3A2416" />
      <Box p={[0, S * 0.56, 0.02]} s={[S * 1.1, S * 0.08, S * 1.2]} c="#2E6AE8" />
      {eye(-1)}{eye(1)}
      {face === "joy" ? <>
        <Box p={[0, -2.4 * u, z]} s={[3 * u, 0.9 * u, 0.01]} c="#7A2A2A" shadow={false} />
        <Box p={[-1.8 * u, -1.9 * u, z]} s={[0.6 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} /><Box p={[1.8 * u, -1.9 * u, z]} s={[0.6 * u, 0.6 * u, 0.01]} c="#7A2A2A" shadow={false} />
      </> : <Box p={[0.3 * u, -2.3 * u, z]} s={[(face === "focus" ? 1.4 : 2) * u, 0.45 * u, 0.01]} c="#7A2A2A" shadow={false} />}
    </group>
  );
};
const Hero: React.FC<{ t: number; fps: number; frame: number; T: ReturnType<typeof useTex> }> = ({ t, fps, frame, T }) => {
  const { p, x } = heroAt(t);
  const crouch = io(ramp(t, CROUCH, TAKEOFF - 0.12)) * (1 - ramp(t, TAKEOFF - 0.12, TAKEOFF + 0.05));
  const air = t > TAKEOFF && t < LAND ? Math.sin(Math.PI * x) : 0;
  const land = t >= LAND ? spring({ frame: frame - LAND * fps, fps, config: { damping: 9, stiffness: 170 } }) : 1;
  const squash = t >= LAND ? 1 - 0.18 * (1 - land) * (1 - ramp(t, LAND, LAND + 0.6)) : 1 - 0.14 * crouch;
  const ry = lerp(0.3, 1.45, io(ramp(t, CROUCH - 0.4, TAKEOFF))) + (t > LAND ? lerp(0, -1.2, io(ramp(t, LAND + 0.15, LAND + 0.8))) : 0);
  const cheer = io(ramp(t, LIT, LIT + 0.35));
  const armUp = Math.max(air * 2.6, crouch * -0.9, cheer * 2.9);
  const breathe = Math.sin(t * 2.4) * 0.01;
  const blink = (t > 0.9 && t < 1.0) || (t > 4.9 && t < 5.0) ? 1 : 0;
  const face = t > LAND + 0.3 ? "joy" : t > CROUCH ? "focus" : "calm";
  const lean = crouch * 0.35 - air * 0.25;
  const leg = air * 1.0;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <group scale={[1 + (1 - squash) * 0.6, squash + breathe, 1 + (1 - squash) * 0.6]}>
        <group rotation={[lean, 0, 0]}>
          <group position={[-0.13, 0.6, 0]} rotation={[leg, 0, 0]}><Box p={[0, -0.3, 0]} s={[0.24, 0.6, 0.24]} map={T.jeans} /><Box p={[0, -0.58, 0.04]} s={[0.25, 0.08, 0.3]} c="#F4F4F4" /></group>
          <group position={[0.13, 0.6, 0]} rotation={[-leg * 0.4 + air * 1.1, 0, 0]}><Box p={[0, -0.3, 0]} s={[0.24, 0.6, 0.24]} map={T.jeans} /><Box p={[0, -0.58, 0.04]} s={[0.25, 0.08, 0.3]} c="#F4F4F4" /></group>
          <group position={[0, 0.6, 0]}>
            <Box p={[0, 0.3, 0]} s={[0.5, 0.6, 0.28]} map={T.hoodie} />
            <group position={[-0.36, 0.55, 0]} rotation={[armUp, 0, -0.15 - air * 0.4]}><Box p={[0, -0.25, 0]} s={[0.2, 0.6, 0.2]} map={T.hoodie} /><Box p={[0, -0.6, 0]} s={[0.18, 0.14, 0.18]} c="#F6CE7A" /></group>
            <group position={[0.36, 0.55, 0]} rotation={[armUp, 0, 0.15 + air * 0.4]}><Box p={[0, -0.25, 0]} s={[0.2, 0.6, 0.2]} map={T.hoodie} /><Box p={[0, -0.6, 0]} s={[0.18, 0.14, 0.18]} c="#F6CE7A" /></group>
            <group position={[0, 0.86, 0]} rotation={[-lean * 0.6, 0, 0]}><Head blink={blink} face={face} /></group>
          </group>
        </group>
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ gems, flag, dust
const GEMS: V3[] = [0.18, 0.34, 0.5, 0.66, 0.82].map((u) => { const p = lv(A, B, u); p[1] += 4 * 1.5 * u * (1 - u) + 1.0; return p; });
const Gem: React.FC<{ p: V3; t: number; i: number; got: number }> = ({ p, t, i, got }) => {
  if (got >= 1) return null;
  const s = (1 - got) * (1 + got * 0.8);
  return (
    <group position={[p[0], p[1] + Math.sin(t * 3 + i) * 0.06 + got * 0.5, p[2]]} rotation={[0, t * 2.2 + i, 0]} scale={s * 0.22}>
      <mesh castShadow><octahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#5AE8FF" emissive="#1AA8E8" emissiveIntensity={1.4} metalness={0.3} roughness={0.15} flatShading /></mesh>
      <Glow p={[0, 0, 0]} s={4.2} c="#4AD8FF" o={0.55} />
    </group>
  );
};
const Flag: React.FC<{ p: V3; t: number; lit: number }> = ({ p, t, lit }) => (
  <group position={p}>
    <Box p={[0, 1.0, 0]} s={[0.08, 2.0, 0.08]} c="#E8E8EC" />
    <Box p={[0, 2.04, 0]} s={[0.14, 0.1, 0.14]} c="#FFD23F" em="#FFB000" emI={lit * 2} />
    {[0, 1, 2, 3].map((k) => (
      <Box key={k} p={[0.22 + k * 0.16, 1.75 + Math.sin(t * 5 - k * 0.9) * 0.04 * (k / 3), Math.sin(t * 4 - k) * 0.05 * k]} s={[0.17, 0.42, 0.03]}
        c={lit > 0.5 ? "#3AE87A" : "#9AA0A8"} em="#22D060" emI={lit * 1.4} />
    ))}
    {lit > 0 ? <Glow p={[0.4, 1.8, 0]} s={2.6 * lit} c="#3AE87A" o={0.7 * lit} /> : null}
  </group>
);

// ------------------------------------------------------------------ 3D UI panels (canvas text on planes facing the camera)
const panelTex = (draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d")!; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const pill = (g: CanvasRenderingContext2D, w: number, h: number, fill: string, edge: string) => {
  rr(g, 6, 6, w - 12, h - 12, h / 2 - 6); g.fillStyle = fill; g.fill(); g.lineWidth = 10; g.strokeStyle = edge; g.stroke();
};
const gemIcon = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
  g.beginPath(); g.moveTo(cx, cy - r); g.lineTo(cx + r * 0.8, cy - r * 0.2); g.lineTo(cx, cy + r); g.lineTo(cx - r * 0.8, cy - r * 0.2); g.closePath();
  g.fillStyle = "#5AE8FF"; g.fill(); g.lineWidth = 6; g.strokeStyle = "#0E3A5A"; g.stroke();
  g.beginPath(); g.moveTo(cx - r * 0.8, cy - r * 0.2); g.lineTo(cx + r * 0.8, cy - r * 0.2); g.stroke();
};
const txt = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, fill: string, stroke = "#14101E") => {
  g.font = `900 ${size}px MontserratBlack, Arial Black, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.lineWidth = size * 0.16; g.strokeStyle = stroke; g.strokeText(s, x, y); g.fillStyle = fill; g.fillText(s, x, y);
};
const Panel: React.FC<{ p: V3; w: number; h: number; tex: THREE.Texture; q: THREE.Quaternion; s: number; o?: number }> = ({ p, w, h, tex, q, s, o = 1 }) => (
  s <= 0.001 ? null : (
    <mesh position={p} quaternion={q} scale={s} renderOrder={10}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent opacity={o} depthWrite={false} toneMapped={false} fog={false} />
    </mesh>
  )
);

// ------------------------------------------------------------------ world
const Sky: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(80, 48, 24);
    const cols: number[] = [], pos = g.attributes.position;
    const stops: [number, string][] = [[-0.3, "#F6A8A0"], [0.0, "#FFC890"], [0.08, "#FF9E6A"], [0.25, "#C86A9A"], [0.55, "#4A3A8A"], [1.0, "#1E1A4A"]];
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 80;
      let k = 0; while (k < stops.length - 2 && y > stops[k + 1][0]) k++;
      const a = stops[k], b = stops[k + 1], m = clamp((y - a[0]) / (b[0] - a[0]));
      const c = new THREE.Color(a[1]).lerp(new THREE.Color(b[1]), m);
      cols.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    return g;
  }, []);
  return <mesh geometry={geo}><meshBasicMaterial vertexColors side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>;
};
const SUN: V3 = [14, 7, -60];
const Clouds: React.FC<{ t: number }> = ({ t }) => {
  const list = useMemo(() => Array.from({ length: 70 }, (_, i) => ({
    x: (random(`cx${i}`) - 0.5) * 60, z: -random(`cz${i}`) * 55 + 8, y: -3.2 - random(`cy${i}`) * 1.4,
    w: 2 + random(`cw${i}`) * 5, d: 1.5 + random(`cd${i}`) * 3, h: 0.4 + random(`ch${i}`) * 0.7, v: 0.05 + random(`cv${i}`) * 0.1,
  })), []);
  return <>{list.map((c, i) => (
    <group key={i} position={[c.x + t * c.v, c.y, c.z]}>
      <mesh receiveShadow><boxGeometry args={[c.w, c.h, c.d]} /><meshStandardMaterial color="#FFE6DA" emissive="#FF9A80" emissiveIntensity={0.18} roughness={1} /></mesh>
      <mesh position={[c.w * 0.15, c.h * 0.6, 0]}><boxGeometry args={[c.w * 0.5, c.h * 0.7, c.d * 0.7]} /><meshStandardMaterial color="#FFF0E8" emissive="#FFA890" emissiveIntensity={0.15} roughness={1} /></mesh>
    </group>
  ))}</>;
};
const FAR = Array.from({ length: 14 }, (_, i) => ({
  p: [-10 + random(`fx${i}`) * 26, -0.5 + random(`fy${i}`) * 6, -9 - random(`fz${i}`) * 22] as V3,
  n: 2 + Math.floor(random(`fn${i}`) * 3), neon: random(`fk${i}`) > 0.55, c: ["#4AD8FF", "#FF5AD8", "#FFD23F"][i % 3],
}));
const Shafts: React.FC = () => (
  <>{[[-0.4, 0.14], [0.05, 0.1], [0.5, 0.12]].map(([a, o], i) => (
    <mesh key={i} position={[SUN[0] * 0.25 + a * 6, SUN[1] * 0.35, SUN[2] * 0.25]} rotation={[0.25, 0, 0.55 + a * 0.5]}>
      <cylinderGeometry args={[0.15, 3.2, 34, 24, 1, true]} />
      <meshBasicMaterial color="#FFC88A" transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} fog={false} />
    </mesh>
  ))}</>
);
const Motes: React.FC<{ t: number }> = ({ t }) => (
  <>{Array.from({ length: 40 }, (_, i) => (
    <Glow key={i} p={[-2 + random(`mx${i}`) * 7 + Math.sin(t * 0.6 + i) * 0.2, -0.5 + random(`my${i}`) * 4 + ((t * 0.12 + random(`mo${i}`) * 4) % 4) - 2, -3 + random(`mz${i}`) * 5]}
      s={0.06 + random(`ms${i}`) * 0.06} c="#FFE0B0" o={0.8} />
  ))}</>
);
const Dust: React.FC<{ t: number }> = ({ t }) => {
  const k = ramp(t, LAND, LAND + 0.9);
  if (k <= 0 || k >= 1) return null;
  return <>{Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return (
      <mesh key={i} position={[B[0] + Math.cos(a) * (0.3 + k * 0.9), B[1] + 0.08 + k * 0.25, B[2] + Math.sin(a) * (0.3 + k * 0.9)]} scale={0.12 * (1 - k * 0.6)}>
        <boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#FFF2E0" transparent opacity={1 - k} roughness={1} />
      </mesh>
    );
  })}</>;
};

const CameraRig: React.FC<{ pos: V3; look: V3; fov: number; shake: number }> = ({ pos, look, fov, shake }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1] + shake, pos[2]);
    camera.lookAt(look[0], look[1], look[2]);
    camera.fov = fov; camera.updateProjectionMatrix();
  }, [camera, pos, look, fov, shake]);
  return null;
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const T = useTex();

  const pos = hermite(t, "pos"), look = hermite(t, "look");
  const shake = t > LAND && t < LAND + 0.35 ? Math.sin((t - LAND) * 70) * 0.03 * (1 - ramp(t, LAND, LAND + 0.35)) : 0;
  const fov = 50 - 4 * Math.sin(Math.PI * ramp(t, TAKEOFF, LAND));
  // billboard orientation: the panels face the camera
  const q = useMemo(() => {
    const m = new THREE.Matrix4().lookAt(new THREE.Vector3(...pos), new THREE.Vector3(...look), new THREE.Vector3(0, 1, 0));
    return new THREE.Quaternion().setFromRotationMatrix(m);
  }, [pos[0], pos[1], pos[2], look[0], look[1], look[2]]);

  const got = GEMS.map((g) => { const h = heroAt(t).p; const d = Math.hypot(h[0] - g[0], h[1] + 1.0 - g[1], h[2] - g[2]); return t > TAKEOFF && d < 0.7 ? 1 : 0; });
  const gotT = GEMS.map((_, i) => { // collection animation 0..1 over 0.2 s after the hero passes
    let first = -1; for (let f = TAKEOFF * fps; f <= frame; f++) { const h = heroAt(f / fps).p; if (Math.hypot(h[0] - GEMS[i][0], h[1] + 1.0 - GEMS[i][1], h[2] - GEMS[i][2]) < 0.7) { first = f; break; } }
    return first < 0 ? 0 : clamp((frame - first) / (0.2 * fps));
  });
  void got;
  const count = 1280 + gotT.filter((g) => g > 0).length;
  const lit = io(ramp(t, LIT - 0.1, LIT + 0.3));

  const texStage = useMemo(() => panelTex((g, w, h) => {
    pill(g, w, h, "rgba(20,16,40,0.82)", "#FFD23F");
    txt(g, "STAGE 47", w / 2, h / 2 + 4, 92, "#FFFFFF");
  }, 560, 150), []);
  const texGems = useMemo(() => panelTex((g, w, h) => {
    pill(g, w, h, "rgba(20,16,40,0.82)", "#4AD8FF");
    gemIcon(g, 92, h / 2, 46);
    txt(g, count.toLocaleString("en-US"), w / 2 + 40, h / 2 + 4, 92, "#FFFFFF");
  }, 520, 150), [count]);
  const texCheck = useMemo(() => panelTex((g, w, h) => {
    g.save(); g.translate(w / 2, h / 2); g.rotate(-0.05);
    rr(g, -w / 2 + 20, -h / 2 + 20, w - 40, h - 40, 30); g.fillStyle = "#22C85A"; g.fill(); g.lineWidth = 14; g.strokeStyle = "#0E3A1E"; g.stroke();
    txt(g, "CHECKPOINT!", 0, 8, 120, "#FFFFFF", "#0E3A1E"); g.restore();
  }, 960, 240), []);

  // HUD panels float 4 units in front of a slightly lagging camera, so they drift against the world but stay framed
  const lagPos = hermite(Math.max(0, t), "pos"), lagLook = hermite(Math.max(0, t), "look");
  const fw = new THREE.Vector3(...lagLook).sub(new THREE.Vector3(...lagPos)).normalize();
  const rt = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize();
  const up = new THREE.Vector3().crossVectors(rt, fw);
  const hud = (x: number, y: number): V3 => { const v = new THREE.Vector3(...lagPos).addScaledVector(fw, 4).addScaledVector(rt, x).addScaledVector(up, y); return [v.x, v.y, v.z]; };
  const popIn = (at: number) => (t < at ? 0 : spring({ frame: frame - at * fps, fps, config: { damping: 10, stiffness: 160 } }));
  const outAt = (s: number) => 1 - io(ramp(t, s, s + 0.25));
  const gemBump = 1 + 0.18 * Math.max(0, ...gotT.map((g) => (g > 0 && g < 1 ? Math.sin(Math.PI * g) : 0)));

  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true }} camera={{ fov: 50, near: 0.05, far: 200, position: pos }}>
      <CameraRig pos={pos} look={look} fov={fov} shake={shake} />
      <fog attach="fog" args={["#F2A890", 10, 46]} />
      <Sky />
      <Glow p={SUN} s={34} c="#FFD8A0" o={1} />
      <Glow p={SUN} s={12} c="#FFFFFF" o={1} />
      <Shafts />
      <hemisphereLight args={["#9AB0FF", "#E89070", 1.0]} />
      <directionalLight position={[SUN[0] * 0.2, SUN[1] * 0.2 + 3, SUN[2] * 0.2]} intensity={3.4} color="#FFB070" castShadow
        shadow-mapSize={[2048, 2048]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-0.0004} />
      <directionalLight position={[-4, 3, 6]} intensity={1.1} color="#FFE2D0" />
      <pointLight position={[B[0], B[1] + 1.5, B[2]]} intensity={lit * 14} distance={6} color="#3AE87A" />

      <Clouds t={t} />
      <Platform p={A} n={4} m={4} T={T} seed="A" />
      <Platform p={B} n={4} m={4} T={T} seed="B" />
      <mesh position={[B[0] - 0.25, B[1] + 0.012, B[2] + 0.25]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.0, 1.0]} /><meshStandardMaterial map={T.pad} emissive="#22D060" emissiveIntensity={0.2 + lit * 1.6} />
      </mesh>
      <Flag p={[B[0] + 0.6, B[1], B[2] - 0.6]} t={t} lit={lit} />
      <Platform p={[4.9, 1.9, -3.4]} n={3} m={3} T={T} kind="neon" neon="#FF5AD8" seed="C" />
      <Platform p={[3.3, 3.0, -6.0]} n={3} m={2} T={T} kind="neon" neon="#4AD8FF" seed="D" />
      <Platform p={[6.4, 4.1, -8.4]} n={2} m={2} T={T} kind="neon" neon="#FFD23F" seed="E" />
      <Platform p={[-3.2, -0.6, -2.6]} n={3} m={3} T={T} seed="F" />
      {/* a spinning bar obstacle on C */}
      <group position={[4.9, 2.25, -3.4]} rotation={[0, t * 1.8, 0]}><Box p={[0, 0, 0]} s={[1.5, 0.12, 0.12]} c="#FF3A4A" em="#FF1A2A" emI={1.6} /></group>
      {FAR.map((fp, i) => <Platform key={i} p={fp.p} n={fp.n} m={fp.n} T={T} kind={fp.neon ? "neon" : "grass"} neon={fp.c} seed={`far${i}`} />)}

      {GEMS.map((g, i) => <Gem key={i} p={g} t={t} i={i} got={gotT[i]} />)}
      <Hero t={t} fps={fps} frame={frame} T={T} />
      <Dust t={t} />
      <Motes t={t} />

      <Panel p={hud(-0.47, 1.12)} w={0.74} h={0.2} tex={texStage} q={q} s={popIn(0.5) * outAt(LIT - 0.15)} />
      <Panel p={hud(0.47, 1.12)} w={0.68} h={0.2} tex={texGems} q={q} s={popIn(0.8) * gemBump * outAt(LIT - 0.15)} />
      <Panel p={[B[0] - 0.2, B[1] + 2.3, B[2] - 0.2]} w={2.2} h={0.55} tex={texCheck} q={q} s={popIn(LIT) * outAt(5.75)} />
    </ThreeCanvas>
  );
};
