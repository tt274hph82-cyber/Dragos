import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { SHOTS, T, TOTAL, type Set, type Mood, type V3 } from "./story";
import { Box, Panel, Person, Head, Dog, CameraRig, useTex, canvasTex, pixelTex, ramp, ease, clamp, lerp3, CastCtx } from "./kit";

// "In this town, it snows only one night a year." Every set is built at the origin and the camera is offset by the
// set's x. Footprints are canvas prints laid on the snow: kid boots, a dog's paws, and the thing's giant bare feet.
const PI = Math.PI;
type XZ = [number, number];

// ------------------------------------------------------------------ prints
type PrintKind = "boot" | "paw" | "bare" | "shoe";
const printTex = (kind: PrintKind) => canvasTex(`print${kind}`, 128, 256, (c) => {
  c.fillStyle = "#fff"; c.filter = "blur(2px)";
  const e = (x: number, y: number, rx: number, ry: number, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, 2 * PI); c.fill(); };
  if (kind === "boot" || kind === "shoe") { e(64, 80, 34, 58); e(64, 196, 28, 40); }
  if (kind === "paw") { e(64, 150, 34, 30); e(30, 96, 13, 17); e(52, 76, 13, 17); e(78, 76, 13, 17); e(98, 96, 13, 17); }
  if (kind === "bare") {
    c.beginPath(); c.moveTo(40, 70); c.bezierCurveTo(20, 140, 30, 200, 52, 240); c.bezierCurveTo(70, 252, 92, 240, 96, 214);
    c.bezierCurveTo(100, 170, 112, 120, 100, 72); c.closePath(); c.fill();
    e(34, 46, 15, 20, -0.2); e(58, 32, 11, 15); e(78, 32, 10, 13); e(94, 40, 9, 12); e(106, 54, 8, 10);
  }
});
const printMat = new Map<string, THREE.MeshStandardMaterial>();
const pmat = (kind: PrintKind, o: number, tint: string) => {
  const key = `${kind}${Math.round(o * 50)}${tint}`;
  let m = printMat.get(key);
  if (!m) { m = new THREE.MeshStandardMaterial({ color: tint, alphaMap: printTex(kind), transparent: true, opacity: o, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, roughness: 1 }); printMat.set(key, m); }
  return m;
};
const SIZE: Record<PrintKind, [number, number]> = { boot: [0.13, 0.27], shoe: [0.11, 0.22], paw: [0.08, 0.14], bare: [0.34, 0.66] };
/** Print positions along a polyline: alternating left/right, `stride` apart, each with its heading. */
const trail = (pts: XZ[], stride: number, side: number) => {
  const out: { x: number; z: number; yaw: number; d: number }[] = [];
  let d = 0, k = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az);
    const yaw = Math.atan2(bx - ax, bz - az), nx = Math.cos(yaw), nz = -Math.sin(yaw);
    for (let u = (k * stride - d); u < L; u += stride, k++) {
      const sd = k % 2 ? side : -side;
      out.push({ x: ax + (bx - ax) * (u / L) + nx * sd, z: az + (bz - az) * (u / L) + nz * sd, yaw, d: d + u });
    }
    d += L;
  }
  return out;
};
const Prints: React.FC<{ pts: XZ[]; kind: PrintKind; stride?: number; side?: number; upTo?: number; from?: number; o?: number; tint?: string; scale?: number; y?: number; patch?: boolean }> =
  ({ pts, kind, stride = 0.62, side = 0.12, upTo = 1e9, from = 0, o = 0.8, tint = "#6A80AA", scale = 1, y = 0.012, patch }) => {
  const list = useMemo(() => trail(pts, stride, side), [JSON.stringify(pts), stride, side]);
  const [w, h] = SIZE[kind];
  return <>{list.filter((p) => p.d <= upTo && p.d >= from).map((p, i) => (
    <group key={i} position={[p.x, y, p.z]} rotation={[-PI / 2, 0, p.yaw + PI]}>
      {patch ? <mesh position={[0, 0, -0.002]}><circleGeometry args={[w * 1.6 * scale, 10]} /><meshStandardMaterial color="#F2F6FC" roughness={1} /></mesh> : null}
      <mesh material={pmat(kind, o, tint)} scale={scale}><planeGeometry args={[w, h]} /></mesh>
    </group>
  ))}</>;
};
const lenOf = (pts: XZ[]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
const along = (pts: XZ[], d: number): { x: number; z: number; yaw: number } => {
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az);
    if (d <= L || i === pts.length - 2) { const k = clamp(d / L); return { x: ax + (bx - ax) * k, z: az + (bz - az) * k, yaw: Math.atan2(bx - ax, bz - az) }; }
    d -= L;
  }
  return { x: pts[0][0], z: pts[0][1], yaw: 0 };
};

// ------------------------------------------------------------------ falling snow
const Snowfall: React.FC<{ t: number; c: V3; box: V3; n?: number; zMax?: number; size?: number; op?: number; seed?: string }> = ({ t, c, box, n = 1400, zMax, size = 0.06, op = 1, seed = "" }) => {
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  const flake = useMemo(() => canvasTex("flake", 32, 32, (g) => {
    const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.5, "rgba(255,255,255,0.6)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 32, 32);
  }), []);
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const sp = 0.6 + random(`fs${seed}${i}`) * 0.5;
    const y = box[1] - ((random(`fy${seed}${i}`) * box[1] + t * sp) % box[1]);
    arr[i * 3] = c[0] + (random(`fx${seed}${i}`) - 0.5) * box[0] + Math.sin(t * 0.8 + i) * 0.25;
    arr[i * 3 + 1] = c[1] + y;
    let z = c[2] + (random(`fz${seed}${i}`) - 0.5) * box[2];
    if (zMax !== undefined && z > zMax) z = zMax - (z - zMax);
    arr[i * 3 + 2] = z;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  return <points geometry={geo}><pointsMaterial map={flake} size={size} transparent opacity={op} depthWrite={false} color="#FFFFFF" sizeAttenuation /></points>;
};

const eyeGlow = () => canvasTex("eyeglow", 64, 64, (g) => {
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.3, "rgba(255,255,255,0.35)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
});
const Halo: React.FC<{ p: V3; s: number; c: string; o?: number }> = ({ p, s: sz, c, o = 0.55 }) => (
  <sprite position={p} scale={[sz, sz, sz]}><spriteMaterial map={eyeGlow()} color={c} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></sprite>
);
// ------------------------------------------------------------------ the thing: very tall, thin, dark, two pale eyes
const INK = "#0B0D14";
const Thing: React.FC<{ p: V3; ry?: number; s?: number; eyes?: number; stoop?: number; headRy?: number; armR?: number }> = ({ p, ry = 0, s = 1, eyes = 1, stoop = 0, headRy = 0, armR = 0 }) => (
  <CastCtx.Provider value={false}><group position={p} rotation={[0, ry, 0]} scale={s}>
    <Box p={[-0.12, 0.7, 0]} s={[0.14, 1.4, 0.14]} c={INK} /><Box p={[0.12, 0.7, 0]} s={[0.14, 1.4, 0.14]} c={INK} />
    <group position={[0, 1.4, 0]} rotation={[stoop, 0, 0]}>
      <Box p={[0, 0.5, 0]} s={[0.42, 1.0, 0.22]} c={INK} />
      <group position={[-0.28, 0.95, 0]} rotation={[0, 0, -0.05]}><Box p={[0, -0.72, 0]} s={[0.1, 1.45, 0.1]} c={INK} /><Box p={[0, -1.5, 0.04]} s={[0.12, 0.2, 0.16]} c={INK} /></group>
      <group position={[0.28, 0.95, 0]} rotation={[-armR, 0, 0.05]}><Box p={[0, -0.72, 0]} s={[0.1, 1.45, 0.1]} c={INK} /><Box p={[0, -1.5, 0.04]} s={[0.12, 0.2, 0.16]} c={INK} /></group>
      <group position={[0, 1.22, 0.04]} rotation={[0.15, headRy, 0]}>
        <Box p={[0, 0, 0]} s={[0.34, 0.42, 0.32]} c={INK} />
        {eyes > 0.01 ? [-1, 1].map((k) => (
          <group key={k}>
            <mesh position={[k * 0.08, 0.04, 0.162]}><planeGeometry args={[0.07, 0.045 * eyes]} /><meshBasicMaterial color={new THREE.Color(3, 3, 3.2)} toneMapped={false} /></mesh>
            <mesh position={[k * 0.08, 0.04, 0.17]}><planeGeometry args={[0.32, 0.32]} /><meshBasicMaterial map={eyeGlow()} color="#CFE0FF" transparent opacity={0.7 * eyes} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} fog={false} /></mesh>
          </group>
        )) : null}
      </group>
    </group>
  </group></CastCtx.Provider>
);

// ------------------------------------------------------------------ textures and small props
const useLook = () => {
  const X = useTex();
  return useMemo(() => ({
    X,
    snow: pixelTex("snow", ["#EEF2F8", "#E6ECF6", "#F6F8FC", "#DFE6F2"], 16, [50, 50]),
    snowB: pixelTex("snowb", ["#EEF2F8", "#E6ECF6", "#F6F8FC"], 8),
    siding: pixelTex("sid", ["#6A7894", "#62708C", "#72809C"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#4E5A74" : null)),
    sidingW: pixelTex("sidw", ["#C8B89A", "#BCAC8E", "#D2C2A4"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#9A8A70" : null)),
    sidingR: pixelTex("sidr", ["#A85A4A", "#9C5040", "#B46454"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#7A3A2E" : null)),
    sidingG: pixelTex("sidg", ["#5A8A7A", "#507E6E", "#649486"], 16, [4, 4], (x, y) => (y % 4 === 3 ? "#3A6456" : null)),
    pj: pixelTex("pj", ["#3A5AA8", "#34529C"], 8, [1, 1], (x) => (x % 4 === 0 ? "#6A8AD8" : null)),
    coat: pixelTex("coat", ["#C8323A", "#BC2C34"], 8, [1, 1], (x, y) => (x === 4 && y > 1 ? "#8A1A20" : null)),
    green: pixelTex("gcoat", ["#3A7A4A", "#346E42"], 8),
    lady: pixelTex("lady", ["#5A6A8A", "#506080"], 8),
    curtain: pixelTex("cur", ["#A8323A", "#9C2C34"], 8, [1, 1], (x) => (x % 3 === 0 ? "#7A1E24" : null)),
    curtainG: pixelTex("curg", ["#3A6A4A", "#346042"], 8, [1, 1], (x) => (x % 3 === 0 ? "#22442E" : null)),
    dusty: pixelTex("dusty", ["#E8DCC0", "#DED2B4", "#F0E6CC"], 8, [1, 1], (x, y) => ((x + y) % 4 === 0 ? "#C8B894" : (x * y) % 7 === 0 ? "#B8A888" : null)),
    floor: pixelTex("flo", ["#7A5434", "#6E4A2C", "#86603C"], 16, [6, 6], (x, y) => (y % 4 === 3 ? "#5A3A20" : null)),
    wall: pixelTex("wal", ["#C8B8A0", "#BEAE96"], 16, [5, 3], (x) => (x % 6 === 0 ? "#B4A48C" : null)),
    wallB: pixelTex("walb", ["#8A9AB8", "#8090AE"], 16, [5, 3], (x) => (x % 6 === 0 ? "#76869E" : null)),
    grass: pixelTex("gra", ["#6A9A4A", "#5E8E40", "#76A654", "#58843C"], 16, [50, 50]),
    pine: pixelTex("pine", ["#1E4A32", "#1A422C", "#245238"], 8),
    wood: pixelTex("wood", ["#6A4A2E", "#5E4028", "#76543A"], 8, [1, 1], (x) => (x % 3 === 0 ? "#4A321E" : null)),
  }), [X]);
};
type Look = ReturnType<typeof useLook>;

const Flame: React.FC<{ p: V3; f: number; light?: number }> = ({ p, f, light = 1.6 }) => {
  const fl = 0.85 + 0.3 * random(`fl${f}`);
  return (
    <group position={p}>
      <Box p={[0, -0.09, 0]} s={[0.06, 0.16, 0.06]} c="#F4EEDC" shadow={false} />
      <mesh position={[0, 0.03, 0]} scale={[1, fl, 1]}><boxGeometry args={[0.035, 0.07, 0.035]} /><meshBasicMaterial color={new THREE.Color(4, 2.2, 0.7)} toneMapped={false} /></mesh>
      {light > 0 ? <pointLight position={[0, 0.12, 0]} intensity={light * fl} distance={5} decay={1.6} color="#FFB060" /> : null}
      <Halo p={[0, 0.04, 0]} s={0.35 * fl} c="#FFB060" o={0.7} />
    </group>
  );
};
const clockTex = (hh: number, mm: number) => canvasTex(`clk${hh}${mm}`, 256, 256, (c) => {
  c.fillStyle = "#F2EEDC"; c.beginPath(); c.arc(128, 128, 120, 0, 2 * PI); c.fill(); c.lineWidth = 12; c.strokeStyle = "#2A2420"; c.stroke();
  c.fillStyle = "#2A2420";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI; c.fillRect(128 + Math.sin(a) * 96 - 6, 128 - Math.cos(a) * 96 - 6, 12, 12); }
  const hand = (a: number, l: number, w: number) => { c.save(); c.translate(128, 128); c.rotate(a); c.fillRect(-w / 2, -l, w, l); c.restore(); };
  hand(((hh % 12) + mm / 60) / 12 * 2 * PI, 62, 14); hand((mm / 60) * 2 * PI, 92, 9);
});
const textTex = (key: string, lines: string[], bg: string, fg: string, w = 512, h = 256, size = 70, hand = false) => canvasTex(key, w, h, (c) => {
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = hand ? `italic bold ${size}px "Comic Sans MS", cursive` : `900 ${size}px Arial Black, Arial, sans-serif`;
  lines.forEach((l, i) => c.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.1));
});
const Pine: React.FC<{ p: V3; s?: number; L: Look }> = ({ p, s = 1, L }) => (
  <group position={p} scale={s}>
    <Box p={[0, 0.4, 0]} s={[0.25, 0.8, 0.25]} c="#3A2A1E" />
    {[0, 1, 2, 3].map((i) => (
      <group key={i}>
        <mesh position={[0, 1.0 + i * 0.7, 0]} castShadow><coneGeometry args={[1.3 - i * 0.28, 1.2, 6]} /><meshStandardMaterial map={L.pine} color="#9ABAA8" roughness={1} /></mesh>
        <mesh position={[0, 1.18 + i * 0.7, 0]}><coneGeometry args={[(1.3 - i * 0.28) * 0.75, 0.6, 6]} /><meshStandardMaterial color="#F2F6FC" roughness={1} /></mesh>
      </group>
    ))}
  </group>
);
const Lamp: React.FC<{ p: XZ; on?: boolean }> = ({ p, on = true }) => (
  <group position={[p[0], 0, p[1]]}>
    <Box p={[0, 1.3, 0]} s={[0.1, 2.6, 0.1]} c="#22242C" />
    <Box p={[0, 2.72, 0]} s={[0.3, 0.32, 0.3]} c={on ? "#FFE28A" : "#5A5A60"} em={on ? "#FFC84A" : undefined} emI={2.4} />
    <Box p={[0, 2.92, 0]} s={[0.4, 0.08, 0.4]} c="#F2F6FC" />
    {on ? <>
      <pointLight position={[0, 2.45, 0]} intensity={4} distance={7} decay={1.5} color="#FFC870" />
      <Halo p={[0, 2.72, 0]} s={1.6} c="#FFC870" o={0.6} /><Halo p={[0, 2.72, 0]} s={0.6} c="#FFE8B0" o={0.8} />
      <mesh position={[0, 1.35, 0]}><coneGeometry args={[1.1, 2.7, 24, 1, true]} /><meshBasicMaterial color="#FFC870" transparent opacity={0.05} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    </> : null}
  </group>
);

/** A wooden house: front face toward local +z, door in the middle, two windows each floor with curtains that close at `closeAt`. */
const House: React.FC<{ p: V3; ry: number; L: Look; tex: THREE.Texture; t: number; closeAt?: number[]; lit?: boolean; door?: number; sign?: THREE.Texture; curtain?: THREE.Texture; w?: number; porch?: boolean }> =
  ({ p, ry, L, tex, t, closeAt = [], lit = true, door = 0, sign, curtain, w = 3.4, porch = true }) => {
  const h = 4.6, d = 3;
  const win = (x: number, y: number, k: number) => {
    const ca = closeAt[k] ?? 1e9, cl = ease(ramp(t, ca, ca + 0.45));
    const glow = lit ? (cl > 0.5 ? 0.6 : 1.5) : 0;
    return (
      <group key={k} position={[x, y, d / 2 + 0.01]}>
        <Box p={[0, 0, 0]} s={[0.78, 0.9, 0.04]} c={lit ? "#FFD890" : "#1A2238"} em={lit ? "#FFB850" : undefined} emI={glow} shadow={false} />
        {lit ? [-1, 1].map((sx) => <Box key={sx} p={[sx * (0.37 - cl * 0.18), 0, 0.03]} s={[0.04 + cl * 0.36, 0.86, 0.02]} map={curtain ?? L.curtain} em="#FF8A50" emI={cl * 0.35} shadow={false} />) : null}
        <Box p={[0, 0, 0.05]} s={[0.04, 0.9, 0.02]} c="#EDE6D8" shadow={false} /><Box p={[0, 0, 0.05]} s={[0.78, 0.04, 0.02]} c="#EDE6D8" shadow={false} />
        <Box p={[0, -0.5, 0.06]} s={[0.92, 0.08, 0.16]} c="#F2F6FC" />
        {lit ? <Halo p={[0, 0, 0.25]} s={1.5} c="#FFB060" o={cl > 0.5 ? 0.22 : 0.4} /> : null}
      </group>
    );
  };
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Box p={[0, h / 2, 0]} s={[w, h, d]} map={tex} />
      {/* snowy gable roof */}
      {[-1, 1].map((k) => <Box key={k} p={[k * w * 0.26, h + 0.55, 0]} s={[w * 0.58, 0.16, d + 0.4]} c="#F2F6FC" r={[0, 0, -k * 0.62]} />)}
      <Box p={[0, h + 0.4, 0]} s={[w * 0.7, 0.8, d - 0.1]} map={tex} />
      <Box p={[w * 0.25, h + 1.1, -0.4]} s={[0.36, 0.9, 0.36]} c="#6A4A3A" /><Box p={[w * 0.25, h + 1.58, -0.4]} s={[0.42, 0.08, 0.42]} c="#F2F6FC" />
      {lit ? Array.from({ length: 6 }, (_, i) => { const a = ((t * 0.25 + i / 6 + random(`sm${p[2]}`)) % 1); return (
        <mesh key={`sm${i}`} position={[w * 0.25 + Math.sin(a * 5 + i) * 0.15 + a * 0.6, h + 1.7 + a * 2.4, -0.4]} scale={0.18 + a * 0.45}>
          <sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#8A90A4" transparent opacity={0.28 * (1 - a)} depthWrite={false} roughness={1} />
        </mesh>); }) : null}
      {Array.from({ length: Math.round(w / 0.22) }, (_, i) => { const len = 0.08 + random(`ic${p[2]}${i}`) * 0.28; return (
        <mesh key={`ic${i}`} position={[-w / 2 + 0.11 + i * 0.22, h - len / 2, d / 2 + 0.04]} rotation={[PI, 0, 0]}><coneGeometry args={[0.03, len, 5]} /><meshStandardMaterial color="#DCEAFF" roughness={0.15} metalness={0.1} emissive="#3A5A8A" emissiveIntensity={0.3} /></mesh>); })}
      {/* door + porch light */}
      <Box p={[0, 1.0, d / 2 + 0.005]} s={[0.96, 2.06, 0.02]} c="#05060A" shadow={false} />
      <group position={[-0.45, 0, d / 2 + 0.02]} rotation={[0, door * 1.3, 0]}><Box p={[0.45, 1.0, 0]} s={[0.9, 2.0, 0.07]} c="#4A2E1E" /><Box p={[0.78, 1.0, 0.05]} s={[0.06, 0.06, 0.04]} c="#D8B040" /></group>
      <Box p={[0.75, 2.25, d / 2 + 0.05]} s={[0.14, 0.18, 0.1]} c={lit ? "#FFE8A8" : "#3A3A40"} em={lit ? "#FFC870" : undefined} emI={2} />
      {lit ? <Halo p={[0.75, 2.25, d / 2 + 0.15]} s={0.7} c="#FFC870" o={0.6} /> : null}
      {porch ? <Box p={[0, 0.06, d / 2 + 0.4]} s={[1.4, 0.12, 0.8]} c="#E8EEF6" /> : null}
      {win(-w * 0.3, 1.5, 0)}{win(w * 0.3, 1.5, 1)}{win(-w * 0.3, 3.4, 2)}{win(w * 0.3, 3.4, 3)}
      {sign ? <Panel p={[0, 2.65, d / 2 + 0.06]} s={[1.7, 0.42]} map={sign} /> : null}
      {lit ? <pointLight position={[0, 1.6, d / 2 + 1.0]} intensity={1.2} distance={4} color="#FFC07A" /> : null}
    </group>
  );
};

// ------------------------------------------------------------------ the people
const Kid: React.FC<{ L: Look; p: V3; ry?: number; coat?: boolean } & Partial<React.ComponentProps<typeof Person>>> = ({ L, p, ry = 0, coat, ...rest }) => (
  <Person p={p} ry={ry} s={0.85} shirt={coat ? L.green : L.pj} pants={L.pj} face="neutral" hair="spiky" hairC="#3A2A1E" {...rest} />
);
const legs = (t: number, speed: number) => Math.sin(t * speed * 6) * 0.55;

// ------------------------------------------------------------------ STREET (night town, church, bakery, the Harlow house)
const LEFT_Z = [-1.6, -6.6, -11.6, -16.4, -20.6, -25.4], RIGHT_Z = [-3.6, -9.0, -15.6, -21.0, -26.0];
const HARLOW = -20.6, BAKERY = -3.6, LOCK = -11.6, HOME_R = -15.6;
const toHome: XZ[] = [[-0.2, 1.8], [0.3, -4], [1.2, -10], [2.6, -15.6]];
const harlowOut: XZ[] = [[-2.6, HARLOW], [-2.2, -22.0], [-1.6, -23.2]];
const giantIn: XZ[] = [[1.0, -36], [0.2, -28], [-1.2, -24.4], [-1.6, -23.4], [-2.2, -22.0], [-2.75, HARLOW]];
const Street: React.FC<{ t: number; f: number; L: Look; mood: Mood }> = ({ t, f, L, mood }) => {
  const dawn = mood === "dawn";
  const bell = t >= T.church ? Math.sin((t - T.church) * 5) * 0.45 * Math.max(0, 1 - (t - T.church) / 6) : 0;
  const closeStreet = (i: number, k: number) => (i >= 3 ? T.curtain + 0.2 + (i - 3) * 0.35 + k * 0.1 : T.curtain + 1.5);
  const doorLock = 1 - ease(ramp(t, T.doors + 0.1, T.doors + 0.5));
  const run = ramp(t, T.harlow + 0.5, T.harlow + 2.6);
  return (
    <group>
      <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0, -14]} receiveShadow><planeGeometry args={[80, 90]} /><meshStandardMaterial map={L.snow} roughness={0.55} /></mesh>
      {LEFT_Z.map((z, i) => <House key={`l${i}`} p={[-4.5, 0, z]} ry={PI / 2} L={L} t={t} f={f} tex={[L.siding, L.sidingR, L.sidingW, L.sidingG][i % 4]}
        lit={!(dawn && z === HARLOW)} porch={z !== HARLOW} door={z === LOCK ? doorLock : dawn && z === HARLOW ? 1 : 0} curtain={i % 2 ? L.curtainG : L.curtain}
        closeAt={[0, 1, 2, 3].map((k) => closeStreet(i, k))} />)}
      {RIGHT_Z.map((z, i) => <House key={`r${i}`} p={[4.5, 0, z]} ry={-PI / 2} L={L} t={t} f={f} tex={[L.sidingW, L.siding, L.sidingG, L.sidingR][i % 4]}
        sign={z === BAKERY ? textTex("bakery", ["BAKERY"], "#3A2418", "#F4E2B8", 512, 128, 84) : undefined} closeAt={[0, 1, 2, 3].map((k) => T.curtain + 1.4 + k * 0.1)} />)}
      {/* the bakery: the OPEN sign flips to CLOSED, the shutter rolls down */}
      {(() => {
        const flip = ramp(t, T.shops + 0.35, T.shops + 0.7), shut = ease(ramp(t, T.shops + 0.6, T.shops + 1.6));
        return <group position={[3.0, 0, BAKERY]} rotation={[0, -PI / 2, 0]}>
          <group position={[0.75, 1.25, 0.12]} rotation={[0, flip * PI, 0]}>
            <Panel p={[0, 0, 0.012]} s={[0.5, 0.24]} map={textTex("open", ["OPEN"], "#1E7A3A", "#FFFFFF", 256, 128, 72)} />
            <Panel p={[0, 0, -0.012]} r={[0, PI, 0]} s={[0.5, 0.24]} map={textTex("closed", ["CLOSED"], "#A8202A", "#FFFFFF", 256, 128, 60)} />
          </group>
          <Box p={[-1.0, 2.2 - shut * 0.7, 0.1]} s={[0.95, 0.04 + shut * 1.4, 0.05]} c="#8A8E96" />
          {t >= T.shops ? <Person p={[0.3, 0, 0.6]} ry={0.35} shirt={L.X.gi} pants={L.X.dadPants} face="neutral" hair="dad" hairC="#7A7A82" armR={flip < 1 ? 1.3 : 0.3} armL={0.2} armLz={0.3} /> : null}
        </group>;
      })()}
      {/* a door slams and locks */}
      {t >= T.doors && t < T.curtain ? <Box p={[-2.86, 1.25, LOCK + 0.3]} s={[0.06, 0.06, 0.24 - ease(ramp(t, T.doors + 0.6, T.doors + 0.9)) * 0.16]} c="#C8C8D0" /> : null}
      {/* lamps */}
      <Lamp p={[2.3, -6.4]} /><Lamp p={[-2.3, -13.8]} /><Lamp p={[2.3, -18.2]} /><Lamp p={[-2.3, -23.4]} on={!dawn} />
      {/* the church at the end of the street, the bell swinging */}
      <group position={[0, 0, -33]}>
        <Box p={[0, 2.2, 0]} s={[6, 4.4, 6]} map={L.sidingW} />
        {[-1, 1].map((k) => <Box key={k} p={[k * 1.6, 5.1, 0]} s={[3.6, 0.2, 6.4]} c="#F2F6FC" r={[0, 0, -k * 0.7]} />)}
        <Box p={[0, 4.1, 2.6]} s={[2.4, 8.2, 2.4]} map={L.sidingW} /><Box p={[0, 11.0, 2.6]} s={[2.4, 2.0, 2.4]} map={L.sidingW} />
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <Box key={i} p={[a * 1.05, 9.1, 2.6 + b * 1.05]} s={[0.3, 1.8, 0.3]} map={L.sidingW} />)}
        <pointLight position={[0, 9.0, 2.6]} intensity={2.5} distance={3} color="#FFD8A0" />
        <group position={[0, 9.95, 2.6]} rotation={[bell, 0, 0]}>
          <mesh position={[0, -0.5, 0]}><cylinderGeometry args={[0.25, 0.55, 0.8, 12]} /><meshStandardMaterial color="#B8902E" metalness={0.6} roughness={0.35} /></mesh>
        </group>
        <mesh position={[0, 13.3, 2.6]} rotation={[0, PI / 4, 0]}><coneGeometry args={[1.9, 2.6, 4]} /><meshStandardMaterial color="#E8EEF6" /></mesh>
        <Box p={[0, 15.2, 2.6]} s={[0.12, 1.2, 0.12]} c="#2A2A30" /><Box p={[0, 15.4, 2.6]} s={[0.6, 0.12, 0.12]} c="#2A2A30" />
        <Box p={[0, 1.3, 3.02]} s={[1.4, 2.6, 0.05]} c="#3A2418" />
        {[[-2, 2.3], [2, 2.3]].map(([x, y], i) => <group key={i}><Box p={[x, y, 3.02]} s={[0.7, 1.6, 0.04]} c="#FFD890" em="#FFA850" emI={1.6} shadow={false} /><Halo p={[x, y, 3.3]} s={2.4} c="#FFA850" o={0.35} /></group>)}
        <Halo p={[0, 9.2, 3.9]} s={3.2} c="#FFD8A0" o={0.3} />
        <pointLight position={[0, 9.4, 5]} intensity={3} distance={8} color="#FFD8A0" />
      </group>
      {/* trees at the edges */}
      {[[-8, -4], [8, -12], [-8, -18], [8, 2], [-7.5, -30], [7.5, -30]].map(([x, z], i) => <Pine key={i} p={[x, 0, z]} L={L} s={1.2} />)}
      {/* footprints that lead home */}
      {t >= T.because && t < T.harlow ? <>
        <Prints pts={toHome} kind="shoe" stride={0.55} />
        <Prints pts={toHome} kind="bare" stride={1.1} side={0.2} from={0} upTo={(t - T.because) * 3.2} o={0.82} tint="#4E6290" />
      </> : null}
      {/* the Harlow boy runs out for his sled, and in the morning the prints go in */}
      {mood === "night" && t >= T.harlow && t < T.morningH ? <>
        <Kid L={L} p={[...(() => { const a = along(harlowOut, run * lenOf(harlowOut)); return [a.x, 0, a.z] as V3; })()]} ry={along(harlowOut, run * lenOf(harlowOut)).yaw} coat
          face="happy" legSwing={run < 1 ? legs(t, 1.4) : 0} armR={run < 1 ? -legs(t, 1.4) : 0.4} armL={run < 1 ? legs(t, 1.4) : 0} />
        <Prints pts={harlowOut} kind="boot" upTo={run * lenOf(harlowOut)} stride={0.5} />
      </> : null}
      {t >= T.harlow - 0.01 || dawn ? <group position={[-1.5, 0.08, -23.3]} rotation={[0, 0.4, dawn ? 0.15 : 0]}>
        <Box p={[0, 0, 0]} s={[0.5, 0.06, 1.1]} c="#C8323A" /><Box p={[-0.2, -0.05, 0]} s={[0.05, 0.05, 1.2]} c="#2A2A30" /><Box p={[0.2, -0.05, 0]} s={[0.05, 0.05, 1.2]} c="#2A2A30" />
        <Box p={[0, 0.05, 0.58]} s={[0.5, 0.12, 0.05]} c="#2A2A30" />
      </group> : null}
      {dawn ? <>
        <Prints pts={harlowOut} kind="boot" stride={0.5} o={0.5} />
        <Prints pts={giantIn} kind="bare" stride={1.2} side={0.22} tint="#3E5280" o={0.85} />
      </> : null}
    </group>
  );
};

// ------------------------------------------------------------------ FIELD: Missus Vey's window, and the night forty years ago
const veyTracks: XZ[] = [[0.9, 0.0], [0.6, -4], [0.2, -8.5], [0.0, -12.6]];
const Field: React.FC<{ t: number; f: number; L: Look; mood: Mood }> = ({ t, f, L, mood }) => {
  const past = mood === "past";
  const shut = ease(ramp(t, T.forty + 0.6, T.forty + 1.6));
  return (
    <group>
      <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0, -10]} receiveShadow><planeGeometry args={[90, 90]} /><meshStandardMaterial map={L.snow} roughness={0.55} /></mesh>
      {[[-3, -16], [-1.2, -17.5], [1.6, -16.4], [3.6, -18], [5.5, -15], [-5.4, -14.5], [0.4, -20], [-7, -19], [7.5, -19.5]].map(([x, z], i) => <Pine key={i} p={[x, 0, z]} L={L} s={1.4 + (i % 3) * 0.2} />)}
      {past ? <>
        <Person p={[0.95, 0, 0.1]} ry={PI - 0.1} shirt={L.lady} pants={L.lady} face="shock" hair="mom" hairC="#6A3A22" skirt headRy={0.1} />
        <Prints pts={veyTracks} kind="shoe" stride={0.55} o={0.75} />
        <Thing p={[0.0, 0, -13.2]} ry={0} s={1.05} eyes={ramp(t, T.tall + 0.6, T.tall + 1.0)} />
      </> : null}
      {/* Vey's old house: a dusty curtain with a gap; her face in the candlelight */}
      <group position={[8, 0, -3.5]}>
        <House p={[0, 0, 0]} ry={0} L={L} t={t} f={f} tex={L.sidingR} lit={false} />
        <group position={[-1.02, 1.5, 1.56]}>
          <Box p={[0, 0, -0.03]} s={[0.8, 0.9, 0.02]} c="#1A120C" shadow={false} />
          {[0.49, -0.49].map((y) => <Box key={y} p={[0, y, 0.08]} s={[0.94, 0.08, 0.06]} c="#2A1E16" shadow={false} />)}
          {[-0.47, 0.47].map((x) => <Box key={x} p={[x, 0, 0.08]} s={[0.08, 1.06, 0.06]} c="#2A1E16" shadow={false} />)}
          <pointLight position={[0, 0, 0.3]} intensity={1.2} distance={1.6} color="#FFB060" />
          {[-1, 1].map((k) => <Box key={k} p={[k * (0.3 - 0.11 * shut), 0, 0.1]} s={[0.18 + shut * 0.22, 0.86, 0.02]} map={L.dusty} em="#C88A40" emI={0.25} shadow={false} />)}
          {shut < 1 ? <group position={[0, 0.02, -0.08]}><group scale={0.55}><Head face="neutral" hair="gran" blink={(t % 3.1) < 0.12 ? 1 : 0} /></group></group> : null}
          <Flame p={[0.14, -0.3, 0.02]} f={f} light={0.9} />
          {/* cobwebs and frost on the glass */}
          <mesh position={[0, 0, 0.12]}><planeGeometry args={[0.8, 0.9]} /><meshStandardMaterial color="#C8D4E8" transparent opacity={0.16} roughness={0.2} /></mesh>
        </group>
      </group>
    </group>
  );
};

// ------------------------------------------------------------------ YARD: the back of the kid's house, the fence, the woods
const dogPath: XZ[] = [[1.5, 0.8], [1.3, 3.0], [0.3, 6.0], [-1.0, 9.3]];
const kidPath: XZ[] = [[1.5, 0.6], [1.25, 3.0], [0.25, 6.0], [-0.85, 8.9]];
const backPath: XZ[] = [[-0.85, 8.9], [0.2, 6.0], [1.2, 3.0], [1.5, 0.4]];
const circle: XZ[] = (() => { // the trail around the house in the morning, ending under the window
  const o: XZ[] = [[-0.6, 11.5], [2.5, 6.5], [5.4, 2.0], [5.4, -7.6], [-5.4, -7.6], [-5.4, 1.4], [4.6, 1.4], [4.6, -6.8], [-4.6, -6.8], [-4.6, 0.9], [-1.5, 0.55]];
  return o;
})();
const House2: React.FC<{ t: number; f: number; L: Look; mood: Mood; kidIn: boolean; ajar: number }> = ({ t, f, L, mood, kidIn, ajar }) => {
  const day = mood === "morning";
  const wallC = day ? L.siding : L.siding;
  return (
    <group>
      {/* walls with holes for the window (x -2..-1, y 0.95..1.95) and the back door (x 1.05..1.95, y 0..2) */}
      <Box p={[-3.0, 1.3, -0.15]} s={[2.0, 2.6, 0.3]} map={wallC} /><Box p={[0.025, 1.3, -0.15]} s={[2.05, 2.6, 0.3]} map={wallC} /><Box p={[2.975, 1.3, -0.15]} s={[2.05, 2.6, 0.3]} map={wallC} />
      <Box p={[-1.5, 0.475, -0.15]} s={[1.0, 0.95, 0.3]} map={wallC} /><Box p={[-1.5, 2.275, -0.15]} s={[1.0, 0.65, 0.3]} map={wallC} /><Box p={[1.5, 2.3, -0.15]} s={[0.9, 0.6, 0.3]} map={wallC} />
      <Box p={[0, 3.9, -0.15]} s={[8, 2.6, 0.3]} map={wallC} />
      <Box p={[0, 2.6, -3.7]} s={[8, 5.2, 5.2]} map={wallC} /><Box p={[0, 3.9, -0.7]} s={[8, 2.6, 0.8]} map={wallC} /><Box p={[-3.0, 1.3, -0.7]} s={[2.0, 2.6, 0.8]} map={wallC} /><Box p={[1.0, 1.3, -0.7]} s={[4.0, 2.6, 0.8]} map={wallC} />
      {[-1, 1].map((k) => <Box key={k} p={[k * 2.2, 5.9, -3.2]} s={[4.9, 0.2, 7.0]} c="#F2F6FC" r={[0, 0, -k * 0.55]} />)}
      <Box p={[0, 5.6, -3.2]} s={[5.6, 1.0, 6.2]} map={wallC} />
      {/* upstairs windows: mom's dark, one with a nightlight */}
      {[-1.5, 1.5].map((x, i) => <Box key={x} p={[x, 3.9, 0.02]} s={[0.9, 0.9, 0.04]} c={i ? "#2A3048" : "#3A3020"} em={i ? undefined : "#5A4020"} emI={0.5} shadow={false} />)}
      {/* the kid's room behind the window */}
      <Box p={[-1.5, 1.45, -1.0]} s={[1.6, 2.6, 0.1]} c="#C8A880" /><Box p={[-1.5, 0.15, -0.6]} s={[1.6, 0.3, 0.9]} c="#7A5434" />
      <pointLight position={[-1.5, 2.1, -0.6]} intensity={day ? 0 : 2.2} distance={4} color="#FFC07A" />
      {[-1, 1].map((k) => <Box key={k} p={[-1.5 + k * (day ? 0.3 + Math.sin(t * 3) * 0.04 : 0.36), 1.45, -0.42]} s={[0.24, 1.0, 0.03]} map={L.curtain} shadow={false} />)}
      {kidIn ? <Kid L={L} p={[-1.55, -0.05, -0.62]} ry={0} face="neutral" headRx={-0.05} /> : null}
      {/* the window pane (opens a crack in the end) and frame */}
      <group position={[-2.0, 1.45, 0.02]} rotation={[0, -ajar * 0.5, 0]}>
        <mesh position={[0.5, 0, 0]}><planeGeometry args={[1.0, 1.0]} /><meshStandardMaterial color="#B8C8E0" transparent opacity={0.18} roughness={0.1} /></mesh>
        <Box p={[0.5, 0, 0.01]} s={[0.04, 1.0, 0.04]} c="#EDE6D8" shadow={false} /><Box p={[0.5, 0, 0.01]} s={[1.0, 0.04, 0.04]} c="#EDE6D8" shadow={false} />
      </group>
      <Box p={[-1.5, 0.92, 0.1]} s={[1.2, 0.08, 0.3]} c={day ? "#E8E0D0" : "#F2F6FC"} />
      {/* the back door and its light */}
      <Box p={[1.5, 1.0, -0.28]} s={[0.9, 2.0, 0.05]} c="#4A2E1E" />
      <Box p={[1.5, 2.45, 0.08]} s={[0.16, 0.2, 0.12]} c={day ? "#E8E0C8" : "#FFE8A8"} em={day ? undefined : "#FFC870"} emI={2} />
      {day ? null : <pointLight position={[1.5, 2.3, 0.7]} intensity={1.6} distance={5} color="#FFC07A" />}
      <Box p={[1.5, 0.08, 0.45]} s={[1.3, 0.16, 0.7]} c={day ? "#9A8A7A" : "#E8EEF6"} />
    </group>
  );
};
const Fence: React.FC<{ L: Look; day: boolean }> = ({ L, day }) => (
  <group position={[0, 0, 10]}>
    {Array.from({ length: 15 }, (_, i) => <Box key={i} p={[-8.4 + i * 1.2, 0.55, 0]} s={[0.12, 1.1, 0.12]} map={L.wood} />)}
    {[0.4, 0.85].map((y) => <Box key={y} p={[0, y, 0]} s={[17, 0.1, 0.06]} map={L.wood} />)}
    {day ? null : <Box p={[0, 0.93, 0]} s={[17, 0.05, 0.1]} c="#F2F6FC" />}
  </group>
);
const Yard: React.FC<{ t: number; f: number; L: Look; mood: Mood; shot: number }> = ({ t, f, L, mood }) => {
  const day = mood === "morning";
  const hook = t < T.snows;
  // the walk out (boots), the grab, the turn, the run back
  const walkK = ramp(t, T.followed + 0.1, T.grabbed - 0.05);
  const runK = ease(ramp(t, T.ran + 0.1, T.through));
  const kd = walkK * lenOf(kidPath);
  const out = t >= T.boots && t < T.ran;
  const runP = along(backPath, runK * lenOf(backPath));
  const kidPos: V3 | null = t >= T.ran && t < T.through ? [runP.x, 0, runP.z] : t >= T.followed && t < T.ran ? (() => { const a = along(kidPath, kd); return [a.x, 0, a.z] as V3; })() : null;
  const kidRy = t >= T.ran ? runP.yaw : t >= T.turned + 0.2 ? PI + 0.2 : along(kidPath, kd).yaw;
  const bootsOn = t >= T.boots && t < T.followed;
  return (
    <group>
      {day ? <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[80, 80]} /><meshStandardMaterial map={L.grass} roughness={1} /></mesh>
        : <mesh rotation={[-PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[80, 80]} /><meshStandardMaterial map={L.snow} roughness={0.55} /></mesh>}
      <House2 t={t} f={f} L={L} mood={mood} kidIn={(t >= T.sat && t < T.bark) || hook} ajar={day && t >= T.window ? ease(ramp(t, T.window + 0.2, T.window + 1.2)) : 0} />
      <Fence L={L} day={day} />
      {[[-6, 13], [-3, 14.5], [-0.5, 13.5], [2.5, 14.2], [5, 13], [7.5, 15], [-8, 15.5], [1, 17], [-4.5, 17.5], [4, 18]].map(([x, z], i) => <Pine key={i} p={[x, 0, z]} L={L} s={1.5 + (i % 3) * 0.25} />)}
      {/* the hook: the thing at the fence, giant prints leading back toward the house */}
      {hook ? <>
        <Thing p={[-0.75, 0, 9.4]} ry={PI} eyes={1} s={1.05} />
        <pointLight position={[-0.75, 2.6, 12.0]} intensity={9} distance={9} color="#9AB4F0" />
        <Prints pts={kidPath} kind="bare" stride={1.15} side={0.2} tint="#3E5280" o={0.85} />
      </> : null}
      {/* Biscuit stuck at the fence: his tracks out from the back door */}
      {!day && !hook ? <>
        <Prints pts={dogPath} kind="paw" stride={0.32} side={0.07} o={0.75} />
        {t < T.ran ? <Dog p={[-1.0, 0, 9.45]} ry={t >= T.turned ? PI : PI + 0.6} t={t} /> : null}
      </> : null}
      {/* bark rings */}
      {t >= T.biscuit && t < T.mom ? [0, 1].map((k) => { const a = ((t - T.biscuit) * 2 + k * 0.5) % 1; return (
        <mesh key={k} position={[-1.0, 0.55, 9.7]} rotation={[0, PI, 0]} scale={0.2 + a * 0.6}><ringGeometry args={[0.8, 0.88, 24, 1, -0.7, 1.4]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={(1 - a) * 0.6} /></mesh>
      ); }) : null}
      {/* boots: the first print in clean snow */}
      {bootsOn ? (() => {
        const k = ease(ramp(t, T.boots + 0.3, T.boots + 1.0));
        return <>
          <group position={[1.42, 0.08 + (1 - k) * 0.4, 0.95]} rotation={[0, PI, 0]}>
            <Box p={[0, 0.1, 0]} s={[0.15, 0.22, 0.15]} c="#3A2A20" /><Box p={[0, 0.0, 0.05]} s={[0.15, 0.08, 0.27]} c="#2A1E16" />
            <Box p={[0, 0.45, 0]} s={[0.17, 0.5, 0.17]} map={L.pj} />
          </group>
          {k > 0.95 ? <Prints pts={[[1.42, 0.7], [1.42, 1.3]]} kind="boot" side={0} stride={2} /> : null}
        </>;
      })() : null}
      {/* the walk, with prints appearing behind the kid */}
      {t >= T.followed && !day ? <Prints pts={kidPath} kind="boot" upTo={t >= T.ran ? 99 : kd} stride={0.5} o={0.82} /> : null}
      {/* the second set: bare and huge, stepping right inside the kid's (they were there before he turned) */}
      {t >= T.saw && !day ? <Prints pts={kidPath} kind="bare" stride={1.0} side={0.12} tint="#3A4E7C" o={0.9 * ramp(t, T.saw + 0.2, T.saw + 0.6)} /> : null}
      {kidPos ? <Kid L={L} p={kidPos} ry={kidRy} coat face={t >= T.saw ? "shock" : "neutral"}
        legSwing={(t < T.grabbed && walkK < 1) || (t >= T.ran && runK < 1) ? legs(t, t >= T.ran ? 2 : 1) : 0} armR={t >= T.grabbed && t < T.ran ? 0.9 : 0} armL={0}
        headRx={t >= T.second && t < T.ran ? 0.45 : 0} lean={t >= T.ran ? 0.25 : 0} /> : null}
      {t >= T.ran && t < T.through ? <Dog p={[runP.x + 0.4, 0, runP.z + 0.3]} ry={runP.yaw} t={t * 2} /> : null}
      {/* eyes in the woods while the prints are shown */}
      {t >= T.stepping && t < T.ran ? <Thing p={[-1.6, 0, 13.8]} ry={PI} s={1.1} eyes={ramp(t, T.stepping + 0.6, T.stepping + 0.9)} /> : null}
      {/* morning: everything melted except the giant trail around the house */}
      {day ? <Prints pts={circle} kind="bare" stride={1.05} side={0.24} tint="#7A8AA8" o={0.95} patch y={0.015} /> : null}
    </group>
  );
};

// ------------------------------------------------------------------ ROOM: the kid's bedroom window at nine
const Room: React.FC<{ t: number; f: number; L: Look }> = ({ t, f, L }) => (
  <group>
    <Box p={[0, -0.05, 0]} s={[5, 0.1, 6]} map={L.floor} />
    {/* back wall with the window hole (x -0.9..0.1, y 0.95..1.95) */}
    <Box p={[-1.7, 1.5, -2.55]} s={[1.6, 3, 0.1]} map={L.wall} /><Box p={[1.3, 1.5, -2.55]} s={[2.4, 3, 0.1]} map={L.wall} />
    <Box p={[-0.4, 0.475, -2.55]} s={[1.0, 0.95, 0.1]} map={L.wall} /><Box p={[-0.4, 2.475, -2.55]} s={[1.0, 1.05, 0.1]} map={L.wall} />
    <Box p={[-2.55, 1.5, 0]} s={[0.1, 3, 6]} map={L.wall} /><Box p={[2.55, 1.5, 0]} s={[0.1, 3, 6]} map={L.wall} />
    <Box p={[-0.4, 0.92, -2.4]} s={[1.3, 0.06, 0.3]} c="#EDE6D8" />
    {[-1, 1].map((k) => <Box key={k} p={[-0.4 + k * 0.62, 1.5, -2.44]} s={[0.26, 1.3, 0.04]} map={L.curtain} />)}
    {/* outside: snow, the fence, the woods, a far streetlight */}
    <mesh rotation={[-PI / 2, 0, 0]} position={[0, -0.6, -10]}><planeGeometry args={[40, 14]} /><meshStandardMaterial map={L.snow} /></mesh>
    {Array.from({ length: 9 }, (_, i) => <Box key={i} p={[-4 + i, -0.1, -7]} s={[0.1, 1.0, 0.1]} map={L.wood} />)}
    <Box p={[0, 0.2, -7]} s={[10, 0.08, 0.06]} map={L.wood} />
    <Pine p={[-2, -0.6, -11]} L={L} s={1.4} /><Pine p={[1.4, -0.6, -12]} L={L} s={1.6} /><Pine p={[-0.2, -0.6, -14]} L={L} s={1.8} />
    <Lamp p={[2.2, -9]} />
    <hemisphereLight args={["#4A5A8A", "#E0E8F4", 0.25]} />
    {/* bed, desk lamp, the clock at nine */}
    <Box p={[1.4, 0.3, -1.2]} s={[1.6, 0.6, 2.4]} c="#3A5A8A" /><Box p={[1.4, 0.66, -2.1]} s={[1.1, 0.16, 0.5]} c="#E8E8F0" />
    <Panel p={[2.49, 2.2, -0.8]} r={[0, -PI / 2, 0]} s={[0.6, 0.6]} map={clockTex(9, 0)} />
    <Box p={[-0.4, 0.25, -1.6]} s={[0.9, 0.5, 0.6]} c="#6A4A3A" />
    <Box p={[-1.9, 0.4, 0.2]} s={[0.6, 0.8, 0.6]} map={L.wood} /><Box p={[-1.9, 0.95, 0.2]} s={[0.24, 0.3, 0.24]} c="#FFD890" em="#FFB850" emI={1.4} />
    <pointLight position={[-1.9, 1.3, 0.2]} intensity={3} distance={6} color="#FFC07A" />
    <Kid L={L} p={[-0.4, -0.02, -1.55]} ry={PI} sit face={t >= T.bark ? "shock" : "neutral"} headRy={t >= T.bark ? 0.0 : 0.15} lean={t >= T.bark ? -0.1 : 0} />
  </group>
);

// ------------------------------------------------------------------ HALL: the back door, the curtain, the knocks
const Hall: React.FC<{ t: number; f: number; L: Look; mood: Mood }> = ({ t, f, L, mood }) => {
  const slam = t >= T.through ? 1 - ease(ramp(t, T.through + 0.15, T.through + 0.45)) : 0;
  const bolt = ease(ramp(t, T.locked + 0.15, T.locked + 0.45));
  const pull = t >= T.pulled ? ease(ramp(t, T.pulled + 0.15, T.pulled + 0.7)) : 0;
  const knockAt = [T.knocks + 0.75, T.knocks + 1.15, T.knocks + 1.55];
  const knock = knockAt.reduce((a, k) => a + (t >= k && t < k + 0.18 ? Math.sin((t - k) / 0.18 * PI) : 0), 0);
  const sil = t >= T.voice ? ease(ramp(t, T.voice, T.voice + 0.8)) : 0;
  const sitting = t >= T.hour;
  const dark = mood === "dark";
  return (
    <group>
      <Box p={[0, -0.05, 0]} s={[7, 0.1, 6]} map={L.floor} />
      <Box p={[-2.15, 1.5, -2.05]} s={[2.7, 3, 0.1]} map={L.wallB} /><Box p={[2.15, 1.5, -2.05]} s={[2.7, 3, 0.1]} map={L.wallB} /><Box p={[0, 2.5, -2.05]} s={[1.6, 1.0, 0.1]} map={L.wallB} />
      <Box p={[-3.5, 1.5, 0]} s={[0.1, 3, 6]} map={L.wallB} /><Box p={[3.5, 1.5, 0]} s={[0.1, 3, 6]} map={L.wallB} />
      {/* the window by the door: night outside, the curtain, and later the shape behind it */}
      <Box p={[1.95, 1.45, -2.08]} s={[0.9, 1.0, 0.04]} c="#1A2848" em="#2A3A68" emI={0.8} shadow={false} />
      {pull < 1 ? null : <Panel p={[1.95, 1.45, -1.95]} s={[1.1, 1.3]} map={canvasTex("cursil", 256, 300, (c) => {
        c.fillStyle = "#6A2A2E"; c.fillRect(0, 0, 256, 300);
        for (let x = 0; x < 256; x += 22) { c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(x, 0, 8, 300); }
      })} glow={dark ? 1.3 : 1} />}
      {sil > 0 ? <mesh position={[1.95, 1.45, -1.94]}><planeGeometry args={[1.1, 1.3]} /><meshBasicMaterial transparent opacity={0.95 * sil} depthWrite={false} map={canvasTex("thingsil", 256, 300, (c) => {
        c.filter = "blur(4px)"; c.fillStyle = "#000";
        c.beginPath(); c.ellipse(150, 70, 34, 42, 0.5, 0, 2 * PI); c.fill(); // head, bent toward the door
        c.beginPath(); c.moveTo(150, 100); c.lineTo(240, 150); c.lineTo(256, 300); c.lineTo(160, 300); c.lineTo(120, 140); c.closePath(); c.fill(); // stooped shoulders
        c.fillRect(100, 120, 16, 180); // a long arm reaching down to the door
      })} color="#000" /></mesh> : null}
      {pull < 1 ? [-1, 1].map((k) => <Box key={k} p={[1.95 + k * (0.55 - pull * 0.27), 1.45, -1.94]} s={[0.04 + pull * 0.55, 1.3, 0.03]} map={L.curtain} shadow={false} />) : null}
      {/* the door: slams shut, bolt slides, shakes on the knocks */}
      <Box p={[0, 1.0, -2.1]} s={[0.96, 2.06, 0.02]} c="#05060A" shadow={false} />
      <group position={[-0.45, 0, -2.02]} rotation={[0, slam * 1.2, 0]}>
        <group position={[0, 0, knock * 0.015]}>
          <Box p={[0.45, 1.0, 0]} s={[0.9, 2.0, 0.07]} c="#5A3A24" />
          <Box p={[0.45, 1.5, 0.04]} s={[0.6, 0.6, 0.02]} c="#4A2E1C" /><Box p={[0.45, 0.6, 0.04]} s={[0.6, 0.7, 0.02]} c="#4A2E1C" />
          <Box p={[0.78, 1.0, 0.06]} s={[0.06, 0.06, 0.06]} c="#D8B040" />
        </group>
      </group>
      <Box p={[0.62 - bolt * 0.18, 1.3, -1.96]} s={[0.24, 0.05, 0.05]} c="#C8C8D0" /><Box p={[0.55, 1.3, -1.98]} s={[0.12, 0.1, 0.03]} c="#8A8A92" />
      {/* the coat rack (one hook empty) and the calendar: NIGHT SHIFT */}
      <Box p={[-1.8, 1.9, -1.97]} s={[1.2, 0.08, 0.06]} map={L.wood} />
      {[-0.4, 0, 0.4].map((x, i) => <Box key={i} p={[-1.8 + x, 1.84, -1.92]} s={[0.04, 0.1, 0.08]} c="#C8B040" />)}
      <Box p={[-2.2, 1.45, -1.9]} s={[0.36, 0.8, 0.1]} c="#C8323A" /><Box p={[-1.8, 1.45, -1.9]} s={[0.36, 0.8, 0.1]} c="#3A6A9A" />
      <Panel p={[-1.0, 1.55, -1.99]} s={[0.5, 0.62]} map={canvasTex("cal", 256, 320, (c) => {
        c.fillStyle = "#F4F0E4"; c.fillRect(0, 0, 256, 320); c.fillStyle = "#C8323A"; c.fillRect(0, 0, 256, 60);
        c.fillStyle = "#FFF"; c.font = "900 36px Arial Black"; c.textAlign = "center"; c.fillText("DECEMBER", 128, 44);
        c.strokeStyle = "#B8B0A0"; c.lineWidth = 2; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) c.strokeRect(8 + i * 34, 70 + j * 48, 34, 48);
        c.strokeStyle = "#C8323A"; c.lineWidth = 6; c.beginPath(); c.ellipse(8 + 4 * 34 + 17, 70 + 2 * 48 + 24, 26, 30, 0, 0, 2 * PI); c.stroke();
        c.fillStyle = "#2A3A8A"; c.font = "italic bold 30px cursive"; c.fillText("Dad: night shift", 128, 300);
      })} />
      <Panel p={[2.8, 2.4, -1.99]} s={[0.5, 0.5]} map={clockTex(t >= T.knocks ? 10 : 9, t >= T.knocks ? 40 : 35)} />
      {/* a hall light (off in the dark), moonlight through the curtain */}
      {dark ? <pointLight position={[1.4, 1.8, -0.4]} intensity={4} distance={6} color="#6A8AE8" /> : <pointLight position={[0, 2.8, 0.5]} intensity={4} distance={8} color="#FFC890" />}
      {/* the kid: bursts in, locks, pulls the curtain, sits against the door with Biscuit */}
      {t >= T.dad && t < T.through ? null : null}
      {t >= T.through && !sitting ? <Kid L={L} p={t < T.pulled ? [0.15, 0, -1.45] : [1.4, 0, -1.4]} ry={t < T.pulled ? PI : PI + 0.3} coat face="shock"
        armR={t < T.pulled ? 1.4 : 1.6} armL={t < T.pulled ? 1.2 : 0.4} lean={t < T.pulled ? 0.2 : 0} /> : null}
      {sitting ? <>
        <Kid L={L} p={[-0.05, -0.42, -1.58]} ry={0} coat sit face={t >= T.knocks ? "shock" : "neutral"} headRy={t >= T.voice && t < T.sweetie ? 0.5 : 0} blink={!(t >= T.knocks) && (t % 2.7) < 0.12 ? 1 : 0} />
        <Dog p={[0.6, 0, -1.2]} ry={-0.3} t={t} asleep={t < T.knocks} />
      </> : t >= T.through ? <Dog p={[-0.4, 0, -1.0]} ry={2.6} t={t * 2} /> : null}
    </group>
  );
};

// ------------------------------------------------------------------ MOM: upstairs, asleep
const MomRoom: React.FC<{ t: number; L: Look }> = ({ t, L }) => (
  <group>
    <Box p={[0, -0.05, 0]} s={[5, 0.1, 5]} map={L.floor} />
    <Box p={[0, 1.5, -2.05]} s={[5, 3, 0.1]} map={L.wallB} /><Box p={[-2.5, 1.5, 0]} s={[0.1, 3, 5]} map={L.wallB} />
    <Box p={[1.6, 1.7, -1.99]} s={[0.8, 1.0, 0.04]} c="#5A7AB8" em="#4A6AB0" emI={1.0} shadow={false} />
    <spotLight position={[1.6, 2.2, -1.6]} target-position={[0, 0.5, -0.4]} angle={0.7} penumbra={0.7} intensity={10} distance={8} color="#8AA8F0" castShadow />
    <Box p={[0, 0.3, -0.6]} s={[1.6, 0.6, 2.4]} c="#6A4A5A" /><Box p={[0, 0.63, -0.4]} s={[1.5, 0.12, 2.0]} c="#A87A8A" /><Box p={[0, 0.72, -0.3]} s={[1.0, 0.22, 1.5]} c="#B88A9A" />
    <Box p={[0, 0.72, -1.5]} s={[0.9, 0.18, 0.4]} c="#E8E8F0" />
    <group position={[0, 0.9, -1.4]} rotation={[-PI / 2 + 0.1, 0, 0]}><Head face="sleep" hair="mom" /></group>
    <Box p={[1.2, 0.3, -1.6]} s={[0.4, 0.6, 0.4]} map={L.wood} />
    <Box p={[1.2, 0.68, -1.6]} s={[0.26, 0.16, 0.12]} c="#1A1A20" /><Box p={[1.2, 0.68, -1.53]} s={[0.22, 0.1, 0.01]} c="#FF3A3A" em="#FF2020" emI={1.5} shadow={false} />
    {/* z z z */}
    {[0, 1, 2].map((k) => { const a = ((t * 0.6) + k / 3) % 1; return <Panel key={k} p={[0.35 + a * 0.3, 1.2 + a * 0.6, -1.3]} s={[0.12 + a * 0.08, 0.12 + a * 0.08]} map={canvasTex("z", 64, 64, (c) => { c.fillStyle = "#DDE6FF"; c.font = "900 56px Arial Black"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("z", 32, 34); })} transparent />; })}
    <hemisphereLight args={["#3A4A7A", "#05050A", 0.6]} />
    <pointLight position={[0.8, 1.6, 0.2]} intensity={2.5} distance={4} color="#8AA8F0" />
  </group>
);

// ------------------------------------------------------------------ lighting moods
const Lights: React.FC<{ mood: Mood; set: Set }> = ({ mood, set }) => {
  const outdoor = set === "street" || set === "yard" || set === "field";
  const P = {
    night: { bg: "#1C2644", fog: ["#26324F", 9, 40], hemi: ["#7A90C8", "#B8C4E0", 0.7] },
    dawn: { bg: "#9AA4BC", fog: ["#AAB2C6", 10, 46], hemi: ["#E0E6F4", "#B0B6C4", 1.5] },
    morning: { bg: "#BCD6F0", fog: ["#D8E6F4", 22, 70], hemi: ["#FFF0D8", "#8AA070", 1.0] },
    inside: { bg: "#120E14", fog: ["#120E14", 14, 40], hemi: ["#5A6A9A", "#2A2020", 0.35] },
    dark: { bg: "#05070C", fog: ["#05070C", 12, 40], hemi: ["#4A5A9A", "#10101A", 0.5] },
    past: { bg: "#3E3A46", fog: ["#5E5866", 5, 24], hemi: ["#B8AA98", "#7A7068", 0.8] },
  }[mood];
  const m = mood === "inside" && outdoor ? { ...P, bg: "#1C2644", fog: ["#26324F", 9, 40] } : P;
  return (
    <>
      <color attach="background" args={[m.bg]} />
      <fog attach="fog" args={m.fog as [string, number, number]} />
      <hemisphereLight args={m.hemi as [string, string, number]} />
      {outdoor && mood !== "morning" ? <directionalLight position={[-6, 12, -10]} intensity={mood === "dawn" ? 0.8 : 0.9} color={mood === "past" ? "#D8C8B0" : "#AAC0F0"} castShadow
        shadow-mapSize={[4096, 4096]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={25} shadow-camera-bottom={-25} shadow-camera-far={70} shadow-bias={-0.0005} /> : null}
      {mood === "morning" ? <directionalLight position={[8, 10, 10]} intensity={2.4} color="#FFE0B0" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-camera-far={60} shadow-bias={-0.0005} /> : null}
    </>
  );
};
const Moon: React.FC<{ mood: Mood }> = ({ mood }) => mood === "night" || mood === "past" ? (
  <mesh position={[-14, 18, -50]}><sphereGeometry args={[2.6, 20, 20]} /><meshBasicMaterial color={mood === "past" ? new THREE.Color(1.6, 1.5, 1.3) : new THREE.Color(1.5, 1.6, 2)} toneMapped={false} fog={false} /></mesh>
) : null;

// ------------------------------------------------------------------ the scene
const Ease = (x: number) => { const c = clamp(x); return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };
export const Scene: React.FC = () => {
  const f = useCurrentFrame(), { fps, width, height } = useVideoConfig(), t = f / fps;
  const L = useLook();
  let i = 0; for (let k = 0; k < SHOTS.length; k++) if (SHOTS[k].from <= t + 1e-6) i = k;
  const sh = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].from : TOTAL;
  const k = Ease((t - sh.from) / Math.max(0.1, end - sh.from));
  let pos = lerp3(sh.pos[0], sh.pos[1], k), look = lerp3(sh.look[0], sh.look[1], k);
  const sk = (sh.shake ?? 0) * Math.max(0, 1 - (t - sh.from) / 0.6);
  const dx = (random(`sx${f}`) - 0.5) * sk * 0.12 + Math.sin(t * 0.9) * 0.01, dy = (random(`sy${f}`) - 0.5) * sk * 0.12 + Math.sin(t * 1.3) * 0.008;
  pos = [pos[0] + dx, pos[1] + dy, pos[2]];
  const mood = sh.mood;
  const outdoor = sh.set === "street" || sh.set === "yard" || sh.set === "field";
  const snowing = (outdoor && (mood === "night" || mood === "past")) || sh.set === "room";
  // snow falls around what the camera looks at
  const sc: V3 = sh.set === "room" ? [-0.4, -0.6, -6] : [(pos[0] + look[0]) / 2, -0.2, (pos[2] + look[2]) / 2];
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: mood === "morning" ? 1.0 : 1.2 }}>
      <CameraRig pos={pos} look={look} fov={sh.fov} />
      <Lights mood={mood} set={sh.set} />
      <Moon mood={mood} />
      <group>
        {sh.set === "street" ? <Street t={t} f={f} L={L} mood={mood} /> : null}
        {sh.set === "field" ? <Field t={t} f={f} L={L} mood={mood} /> : null}
        {sh.set === "yard" ? <Yard t={t} f={f} L={L} mood={mood} shot={i} /> : null}
        {sh.set === "room" ? <Room t={t} f={f} L={L} /> : null}
        {sh.set === "hall" ? <Hall t={t} f={f} L={L} mood={mood} /> : null}
        {sh.set === "mom" ? <MomRoom t={t} L={L} /> : null}
      </group>
      {snowing && sh.set !== "room" ? <Snowfall t={t * 0.8} c={[pos[0] + (look[0] - pos[0]) * 0.25, pos[1] - 1.6, pos[2] + (look[2] - pos[2]) * 0.25]} box={[3.2, 3.2, 3.2]} n={70} size={0.16} op={0.55} seed="near" /> : null}
      {snowing ? <Snowfall t={t} c={sc} box={sh.set === "room" ? [8, 5, 6] : [14, 9, 18]} zMax={sh.set === "room" ? -2.7 : undefined} n={sh.set === "room" ? 600 : 1500} /> : null}
    </ThreeCanvas>
  );
};
