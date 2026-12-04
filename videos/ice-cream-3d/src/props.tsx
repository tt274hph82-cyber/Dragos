import React, { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { V3, Gear, Glow, Particles, noiseTex, clamp } from "./kit";

/** Props: bowls of ice cream, cones, buckets, the crank freezer, thermometer, lanterns, plants, columns, fruit. */
export const Mat: React.FC<{ c: string; r?: number; m?: number; em?: string; emI?: number; map?: THREE.Texture | null; o?: number; side?: THREE.Side }> = ({ c, r = 0.6, m = 0, em, emI = 0.5, map, o = 1, side }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={em ?? "#000"} emissiveIntensity={em ? emI : 0} map={map ?? null} transparent={o < 1} opacity={o} side={side ?? THREE.FrontSide} />
);
export const Box: React.FC<{ p?: V3; s: V3; c: string; r?: V3; rough?: number; metal?: number; em?: string; emI?: number; map?: THREE.Texture | null; cast?: boolean }> = ({ p, s, c, r, rough = 0.7, metal = 0, em, emI, map, cast = true }) => (
  <mesh position={p} rotation={r} castShadow={cast} receiveShadow><boxGeometry args={s} /><Mat c={c} r={rough} m={metal} em={em} emI={emI} map={map} /></mesh>
);
export const Cyl: React.FC<{ p?: V3; r?: V3; a: [number, number, number, number?]; c: string; rough?: number; metal?: number; em?: string; emI?: number; map?: THREE.Texture | null; open?: boolean; side?: THREE.Side }> = ({ p, r, a, c, rough = 0.6, metal = 0, em, emI, map, open, side }) => (
  <mesh position={p} rotation={r} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 32, 1, open]} /><Mat c={c} r={rough} m={metal} em={em} emI={emI} map={map} side={side} /></mesh>
);
export const Ball: React.FC<{ p?: V3; r: number; c: string; s?: V3; rough?: number; metal?: number; em?: string; emI?: number }> = ({ p, r, c, s, rough = 0.5, metal = 0, em, emI }) => (
  <mesh position={p} scale={s} castShadow receiveShadow><sphereGeometry args={[r, 24, 16]} /><Mat c={c} r={rough} m={metal} em={em} emI={emI} /></mesh>
);

/** A lumpy scoop (ice cream or shaved ice). */
export const Scoop: React.FC<{ p?: V3; r?: number; c: string; seed?: string; drip?: number }> = ({ p, r = 0.1, c, seed = "sc", drip = 0 }) => {
  const g = useMemo(() => {
    const g = new THREE.SphereGeometry(r, 32, 20), pos = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i); const n = v.clone().normalize();
      const k = 1 + 0.06 * Math.sin(n.x * 9 + random(seed) * 6) * Math.sin(n.z * 8) + 0.04 * Math.sin(n.y * 13 + n.x * 5);
      const skirt = n.y < -0.1 ? 1.12 + 0.06 * Math.sin(Math.atan2(n.z, n.x) * 9) : 1;
      v.multiplyScalar(k * skirt); if (v.y < -r * 0.35) v.y = -r * 0.35; pos.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals(); return g;
  }, [r, seed]);
  return (
    <group position={p}>
      <mesh geometry={g} castShadow><meshPhysicalMaterial color={c} roughness={0.45} clearcoat={0.4} clearcoatRoughness={0.4} sheen={0.5} /></mesh>
      {drip > 0 ? [0.3, 2.1, 4.0].map((a, i) => <mesh key={i} position={[Math.cos(a) * r * 1.05, -r * 0.35 - drip * (0.6 + i * 0.3) * r, Math.sin(a) * r * 1.05]} scale={[1, 1 + drip * (2 + i), 1]}><capsuleGeometry args={[r * 0.12, r * 0.3, 4, 8]} /><meshPhysicalMaterial color={c} roughness={0.3} clearcoat={0.6} /></mesh>) : null}
    </group>
  );
};
export const Cone: React.FC<{ p?: V3; s?: number; scoops?: string[]; drip?: number; r?: V3 }> = ({ p, s = 1, scoops = ["#F6C8D8"], drip = 0, r }) => {
  const waffle = useMemo(() => noiseTex("waf", ["#D89A4A", "#C8883A"], 32, [6, 3], (x, y) => ((x + y) % 8 === 0 || (x - y + 64) % 8 === 0 ? "#9A5A20" : null)), []);
  return (
    <group position={p} scale={s} rotation={r}>
      <mesh position={[0, -0.16, 0]} rotation={[Math.PI, 0, 0]} castShadow><coneGeometry args={[0.075, 0.3, 32, 1, true]} /><Mat c="#E0A050" map={waffle} r={0.8} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, -0.005, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.075, 0.012, 8, 32]} /><Mat c="#D8963E" r={0.8} /></mesh>
      {scoops.map((c, i) => <Scoop key={i} p={[0, 0.05 + i * 0.1, 0]} r={0.085 - i * 0.008} c={c} seed={`cs${i}`} drip={i === 0 ? drip : 0} />)}
    </group>
  );
};
/** A bowl with a mound of dessert; mist rises from cold desserts. */
export const Bowl: React.FC<{ p?: V3; s?: number; c?: string; mound?: string[]; T: number; mist?: boolean; kind?: "clay" | "porcelain" | "gold" | "silver" | "glass"; noodles?: number; fruit?: number; spoon?: boolean }> = ({ p, s = 1, c, mound = ["#F4F8FF"], T, mist = true, kind = "clay", noodles = 0, fruit = 0, spoon }) => {
  const bc = c ?? { clay: "#B8683A", porcelain: "#F2F4FA", gold: "#E8B830", silver: "#D8DCE4", glass: "#CFE8FF" }[kind];
  const pts = useMemo(() => [new THREE.Vector2(0.001, 0), new THREE.Vector2(0.05, 0), new THREE.Vector2(0.055, 0.015), new THREE.Vector2(0.1, 0.03), new THREE.Vector2(0.15, 0.09), new THREE.Vector2(0.165, 0.12), new THREE.Vector2(0.155, 0.12), new THREE.Vector2(0.14, 0.09), new THREE.Vector2(0.09, 0.04), new THREE.Vector2(0.001, 0.035)], []);
  return (
    <group position={p} scale={s}>
      <mesh castShadow receiveShadow><latheGeometry args={[pts, 40]} /><Mat c={bc} r={kind === "gold" || kind === "silver" ? 0.25 : kind === "porcelain" ? 0.2 : 0.75} m={kind === "gold" || kind === "silver" ? 0.9 : 0} o={kind === "glass" ? 0.6 : 1} /></mesh>
      {kind === "porcelain" ? <mesh position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.3]}><torusGeometry args={[0.135, 0.006, 6, 40]} /><Mat c="#2A5AC8" /></mesh> : null}
      {mound.map((m, i) => <Scoop key={i} p={[(i - (mound.length - 1) / 2) * 0.08, 0.12, i % 2 ? 0.02 : -0.01]} r={0.085} c={m} seed={`bm${i}`} />)}
      {noodles > 0 ? Array.from({ length: 14 }, (_, i) => { const a = random(`nd${i}`) * Math.PI * 2, d = clamp(noodles * 1.4 - random(`ndd${i}`) * 0.4); return <mesh key={i} position={[Math.cos(a) * 0.05, 0.14 + (1 - d) * 0.5 + 0.06, Math.sin(a) * 0.05]} rotation={[random(`nr${i}`) * 3, a, 1.2]}><torusGeometry args={[0.04 + random(`ns${i}`) * 0.03, 0.004, 4, 20, Math.PI * 1.3]} /><Mat c="#F4E8C8" r={0.4} /></mesh>; }) : null}
      {fruit > 0 ? Array.from({ length: 7 }, (_, i) => { const a = i * 0.9, d = clamp(fruit * 1.5 - i * 0.07); return <mesh key={i} position={[Math.cos(a) * 0.06, 0.2 + (1 - d) * 0.6, Math.sin(a) * 0.06]} castShadow><sphereGeometry args={[0.018, 10, 8]} /><Mat c={i % 2 ? "#D81838" : "#F0405A"} r={0.2} em="#600010" emI={0.3} /></mesh>; }) : null}
      {spoon ? <group position={[0.07, 0.16, 0.03]} rotation={[0.3, 0.4, -0.7]}><Cyl a={[0.006, 0.006, 0.22]} p={[0, 0.1, 0]} c="#D8DCE4" metal={0.9} rough={0.2} /><Ball r={0.022} s={[1, 0.4, 1.4]} c="#D8DCE4" metal={0.9} rough={0.2} /></group> : null}
      {mist ? <Particles n={18} seed="mist" size={0.18} c="#E8F6FF" o={0.22} pos={(i, R) => { const k = (T * 0.25 + R("t")) % 1; return [(R("x") - 0.5) * 0.2 + Math.sin(T + i) * 0.03 * k, 0.16 + k * 0.35, (R("z") - 0.5) * 0.2]; }} /> : null}
    </group>
  );
};
/** Wooden bucket with metal hoops. */
export const Bucket: React.FC<{ p?: V3; s?: number; ice?: boolean; T?: number }> = ({ p, s = 1, ice = true, T = 0 }) => {
  const wood = useMemo(() => noiseTex("bw", ["#8A5A32", "#7A4E2A", "#946438"], 64, [4, 1], (x) => (x % 8 === 0 ? "#4A2C14" : null)), []);
  return (
    <group position={p} scale={s}>
      <Cyl a={[0.42, 0.34, 0.7, 40]} p={[0, 0.35, 0]} c="#9A6A3A" map={wood} rough={0.85} open side={THREE.DoubleSide} />
      <Cyl a={[0.34, 0.34, 0.03, 32]} p={[0, 0.02, 0]} c="#6A4424" />
      {[0.12, 0.58].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.355 + y * 0.11, 0.015, 8, 40]} /><Mat c="#5A5A62" m={0.8} r={0.35} /></mesh>)}
      {ice ? Array.from({ length: 18 }, (_, i) => { const a = random(`ic${i}`) * Math.PI * 2, d = Math.sqrt(random(`id${i}`)) * 0.3; return <mesh key={i} position={[Math.cos(a) * d, 0.62 + random(`iy${i}`) * 0.06, Math.sin(a) * d]} rotation={[random(`ra${i}`) * 3, random(`rb${i}`) * 3, 0]} castShadow><boxGeometry args={[0.1, 0.08, 0.09]} /><meshPhysicalMaterial color="#CFEFFF" roughness={0.08} transmission={0.5} thickness={0.2} emissive="#6AB8E8" emissiveIntensity={0.15 + 0.05 * Math.sin(T * 2 + i)} /></mesh>; }) : null}
    </group>
  );
};
/** Nancy Johnson-style hand-crank freezer: a wooden tub, a metal can, a gear box and a crank that turns. */
export const Freezer: React.FC<{ p?: V3; s?: number; turn: number; T: number }> = ({ p, s = 1, turn, T }) => (
  <group position={p} scale={s}>
    <Bucket T={T} ice />
    <Cyl a={[0.2, 0.2, 0.55, 32]} p={[0, 0.55, 0]} c="#C8CCD4" metal={0.85} rough={0.25} />
    <Box p={[0, 0.88, 0]} s={[0.9, 0.08, 0.14]} c="#5A3A1E" rough={0.8} />
    <Cyl a={[0.09, 0.09, 0.12, 20]} p={[0, 0.96, 0]} c="#3A3A44" metal={0.8} rough={0.3} />
    <group position={[0.06, 0.98, 0]} rotation={[0, 0, 0]}>
      <group rotation={[turn, 0, 0]} position={[0.08, 0, 0]}>
        <Cyl a={[0.015, 0.015, 0.1]} r={[0, 0, Math.PI / 2]} c="#3A3A44" metal={0.8} />
        <Box p={[0.05, 0.16, 0]} s={[0.03, 0.34, 0.03]} c="#3A3A44" metal={0.8} rough={0.3} />
        <Cyl a={[0.025, 0.025, 0.14]} p={[0.1, 0.32, 0]} r={[0, 0, Math.PI / 2]} c="#7A4A22" rough={0.6} />
      </group>
    </group>
  </group>
);
export const Thermo: React.FC<{ p?: V3; s?: number; level: number; cold: number }> = ({ p, s = 1, level, cold }) => {
  const col = new THREE.Color("#FF3A2A").lerp(new THREE.Color("#3AB8FF"), cold);
  return (
    <group position={p} scale={s}>
      <Box s={[0.22, 1.2, 0.04]} c="#E8E2D4" rough={0.6} />
      {Array.from({ length: 11 }, (_, i) => <Box key={i} p={[0.05, -0.45 + i * 0.09, 0.025]} s={[i % 5 === 0 ? 0.08 : 0.04, 0.008, 0.005]} c="#2A2A30" cast={false} />)}
      <mesh position={[-0.03, 0, 0.04]}><cylinderGeometry args={[0.028, 0.028, 1.0, 16, 1, true]} /><meshPhysicalMaterial color="#FFFFFF" transmission={0.8} roughness={0.05} transparent opacity={0.4} /></mesh>
      <mesh position={[-0.03, -0.5 + level * 0.45, 0.04]}><cylinderGeometry args={[0.014, 0.014, level * 0.9 + 0.02, 12]} /><Mat c={`#${col.getHexString()}`} em={`#${col.getHexString()}`} emI={1} /></mesh>
      <Ball p={[-0.03, -0.52, 0.04]} r={0.05} c={`#${col.getHexString()}`} em={`#${col.getHexString()}`} emI={1} />
      <Glow p={[-0.03, -0.5 + level * 0.9, 0.1]} s={0.3} c={`#${col.getHexString()}`} o={0.6} />
    </group>
  );
};
export const Lantern: React.FC<{ p?: V3; s?: number; c?: string; T: number; seed?: string; paper?: boolean }> = ({ p, s = 1, c = "#FFB050", T, seed = "l", paper }) => {
  const fl = 0.85 + 0.15 * Math.sin(T * 9 + random(seed) * 9) * Math.sin(T * 3.7);
  return (
    <group position={p} scale={s}>
      {paper ? <mesh><sphereGeometry args={[0.22, 20, 14]} /><Mat c="#E8302A" em="#FF4A20" emI={1.4 * fl} r={0.7} /></mesh>
        : <><Box s={[0.16, 0.22, 0.16]} c="#3A2A1A" metal={0.4} rough={0.5} /><mesh><boxGeometry args={[0.13, 0.17, 0.17]} /><Mat c={c} em={c} emI={2.4 * fl} /></mesh><Cyl a={[0.0, 0.1, 0.08, 4]} p={[0, 0.15, 0]} r={[0, Math.PI / 4, 0]} c="#3A2A1A" /></>}
      {paper ? [-0.2, 0.2].map((y) => <Cyl key={y} a={[0.1, 0.1, 0.04]} p={[0, y, 0]} c="#2A1A10" />) : null}
      <pointLight color={c} intensity={3 * fl} distance={5} decay={2} />
      <Glow p={[0, 0, 0]} s={paper ? 1.4 : 0.9} c={c} o={0.55 * fl} />
    </group>
  );
};
export const Palm: React.FC<{ p: V3; s?: number; seed?: string }> = ({ p, s = 1, seed = "pa" }) => (
  <group position={p} scale={s} rotation={[0, random(seed) * 6, 0]}>
    {Array.from({ length: 9 }, (_, i) => <Cyl key={i} a={[0.12 - i * 0.006, 0.13 - i * 0.006, 0.42]} p={[Math.sin(i * 0.25) * 0.15 * (i / 9), 0.21 + i * 0.4, 0]} r={[0, 0, -0.05]} c={i % 2 ? "#7A5A3A" : "#6A4A2E"} rough={0.95} />)}
    {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return <group key={i} position={[0.15, 3.7, 0]} rotation={[0, a, 0]}><mesh position={[0.9, -0.2, 0]} rotation={[0, 0, -0.45]} scale={[1, 0.08, 0.32]} castShadow><sphereGeometry args={[0.9, 12, 6]} /><Mat c={i % 2 ? "#3A7A2A" : "#2E6A22"} r={0.8} /></mesh></group>; })}
  </group>
);
export const Cypress: React.FC<{ p: V3; s?: number; c?: string }> = ({ p, s = 1, c = "#1E4A2A" }) => (
  <group position={p} scale={s}><Cyl a={[0.08, 0.1, 0.6]} p={[0, 0.3, 0]} c="#4A3420" /><mesh position={[0, 2.0, 0]} scale={[0.45, 2.0, 0.45]} castShadow><sphereGeometry args={[1, 14, 12]} /><Mat c={c} r={0.9} /></mesh></group>
);
export const Pine: React.FC<{ p: V3; s?: number; snow?: boolean }> = ({ p, s = 1, snow }) => (
  <group position={p} scale={s}>
    <Cyl a={[0.1, 0.14, 0.8]} p={[0, 0.4, 0]} c="#4A3420" />
    {[0, 1, 2].map((i) => <group key={i}><mesh position={[0, 1.0 + i * 0.7, 0]} castShadow><coneGeometry args={[1.0 - i * 0.25, 1.3, 12]} /><Mat c="#1E4A32" r={0.9} /></mesh>{snow ? <mesh position={[0, 1.25 + i * 0.7, 0]}><coneGeometry args={[0.75 - i * 0.2, 0.75, 12]} /><Mat c="#F2F6FF" r={0.7} /></mesh> : null}</group>)}
  </group>
);
export const Column: React.FC<{ p: V3; h?: number; c?: string }> = ({ p, h = 4, c = "#EDE6D8" }) => (
  <group position={p}>
    <Box p={[0, 0.1, 0]} s={[0.7, 0.2, 0.7]} c={c} rough={0.4} />
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow><cylinderGeometry args={[0.24, 0.28, h - 0.4, 20]} /><Mat c={c} r={0.4} /></mesh>
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <Box key={i} p={[Math.cos(a) * 0.265, h / 2, Math.sin(a) * 0.265]} s={[0.02, h - 0.5, 0.02]} c="#CFC6B6" cast={false} />; })}
    <Box p={[0, h - 0.1, 0]} s={[0.72, 0.2, 0.72]} c={c} rough={0.4} />
  </group>
);
export const Fruit: React.FC<{ p: V3; kind: "pom" | "grape" | "fig" | "cherry"; s?: number }> = ({ p, kind, s = 1 }) => kind === "grape"
  ? <group position={p} scale={s}>{Array.from({ length: 12 }, (_, i) => <Ball key={i} p={[(random(`g${i}`) - 0.5) * 0.12, -i * 0.018, (random(`gz${i}`) - 0.5) * 0.1]} r={0.035} c="#5A2A6A" rough={0.25} />)}</group>
  : <group position={p} scale={s}><Ball r={kind === "pom" ? 0.09 : kind === "fig" ? 0.06 : 0.03} s={kind === "fig" ? [1, 1.2, 1] : undefined} c={kind === "pom" ? "#C82838" : kind === "fig" ? "#6A3A5A" : "#D81838"} rough={0.35} />{kind === "pom" ? <Cyl a={[0.02, 0.03, 0.04, 6]} p={[0, 0.1, 0]} c="#A81828" /> : null}</group>;
/** A sign/label card drawn on a canvas. */
export const Firework: React.FC<{ p: V3; T: number; t0: number; c: string; seed: string; r?: number }> = ({ p, T, t0, c, seed, r = 3 }) => {
  const k = T - t0; if (k < 0 || k > 2.2) return null;
  const e = 1 - Math.pow(1 - clamp(k / 1.2), 3);
  return (
    <group position={p}>
      <Particles n={60} seed={seed} size={0.35} c={c} o={clamp(1.6 - k * 0.8)} pos={(i, R) => { const a = R("a") * Math.PI * 2, b = Math.acos(R("b") * 2 - 1); return [Math.sin(b) * Math.cos(a) * r * e, Math.cos(b) * r * e - k * k * 0.5, Math.sin(b) * Math.sin(a) * r * e]; }} />
      <Glow p={[0, 0, 0]} s={r * 3 * (1 - clamp(k / 0.8))} c={c} o={0.6} />
    </group>
  );
};
