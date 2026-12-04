import React, { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { Sky, Glow, Particles, Stars, Lights, Toon, Pirate, noiseTex, useCanvasTex, clamp, ramp, eo, back, V3 } from "./kit";
import { Box, Cyl, Ball, Mat, Bowl, Bucket, Freezer, Thermo, Lantern, Cone, Scoop, Pine, Firework, Fruit } from "./props";
import { wt } from "./story";
import { SetProps } from "./sets-a";

// ================================================================ CHINA: a snowy courtyard with lanterns
const Roof: React.FC<{ p: V3; w: number; d: number; c?: string }> = ({ p, w, d, c = "#2A3A4A" }) => {
  const g = useMemo(() => { const g = new THREE.PlaneGeometry(w, d, 24, 8); const a = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const x = a.getX(i) / (w / 2), y = a.getY(i) / (d / 2); a.setZ(i, 0.25 * Math.pow(Math.abs(x), 4) * w * 0.2 + 0.2 * y * y); } g.computeVertexNormals(); return g; }, [w, d]);
  return <group position={p}>{[-1, 1].map((k) => <mesh key={k} geometry={g} position={[0, 0, k * d * 0.35]} rotation={[-Math.PI / 2 + k * 0.55, 0, 0]} castShadow><Mat c={c} r={0.6} side={THREE.DoubleSide} /></mesh>)}<mesh geometry={g} position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.02, 0.15, 1]}><Mat c="#FFFFFF" r={0.8} /></mesh></group>;
};
export const China: React.FC<SetProps> = ({ T, v }) => (
  <>
    <Sky top="#0A1430" mid="#3A4A7A" low="#1A2040" />
    <fog attach="fog" args={["#2A3460", 10, 45]} />
    <Lights sky="#6A7AB8" ground="#202040" hemi={0.8} key="#B8C8FF" keyI={1.2} keyP={[-6, 10, 4]} shadowR={10} />
    <Stars T={T} n={200} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} /><Mat c="#E8EEFF" r={0.8} /></mesh>
    {/* pavilion */}
    <group position={[0, 0, -5]}>
      <Box p={[0, 0.2, 0]} s={[8, 0.4, 4]} c="#8A8A92" />
      {[-3.4, -1.2, 1.2, 3.4].map((x) => <Cyl key={x} a={[0.18, 0.18, 3, 16]} p={[x, 1.9, 1.6]} c="#B8202A" rough={0.4} />)}
      <Box p={[0, 1.9, -1.5]} s={[7.6, 3, 0.2]} c="#3A1A1A" />
      {[-2.3, 0, 2.3].map((x) => <mesh key={x} position={[x, 1.8, -1.38]}><planeGeometry args={[1.6, 2]} /><Mat c="#FFD890" em="#FFB050" emI={0.9} r={0.9} /></mesh>)}
      <Box p={[0, 3.5, 0]} s={[8.4, 0.25, 4.2]} c="#B8202A" />
      <Roof p={[0, 4.2, 0]} w={10.5} d={5} />
      <Roof p={[0, 5.6, 0]} w={6} d={3} />
    </group>
    {/* plum tree */}
    <group position={[-3.6, 0, -1.5]}>
      {[[0, 1.2, 0, 0, 2.4], [0.4, 2.6, 0, -0.6, 1.4], [-0.5, 2.5, 0.1, 0.7, 1.3], [0.1, 3.0, -0.2, 0.2, 1.2]].map(([x, y, z, r, h], i) => <Cyl key={i} a={[0.06, 0.12, h]} p={[x, y, z]} r={[0, 0, r]} c="#3A2418" />)}
      {Array.from({ length: 70 }, (_, i) => <Ball key={i} p={[(random(`bl${i}`) - 0.5) * 2.4, 2.4 + random(`bly${i}`) * 1.4, (random(`blz${i}`) - 0.5) * 1.4]} r={0.06} c={i % 5 ? "#FFB8D0" : "#FFFFFF"} em="#FF8AB8" emI={0.25} />)}
    </group>
    {[-3, -1, 1, 3].map((x, i) => <group key={x}><Cyl a={[0.01, 0.01, 0.6]} p={[x, 3.6, -3.2]} c="#111" /><Lantern T={T} p={[x, 3.1, -3.2]} paper seed={`cl${i}`} c="#FF6A30" /></group>)}
    {/* the frozen milk bowl on a snowy stone */}
    <Box p={[0.6, 0.35, 1.2]} s={[1.2, 0.7, 0.9]} c="#9A9AA8" rough={0.9} />
    <mesh position={[0.6, 0.72, 1.2]} scale={[1, 0.15, 1]}><sphereGeometry args={[0.62, 20, 10]} /><Mat c="#FFFFFF" r={0.7} /></mesh>
    <Bowl p={[0.6, 0.76, 1.25]} s={1.3} T={T} kind="porcelain" mound={["#FFF8E8", "#FFFCF4"]} />
    {v === "wide" ? <Toon T={T} p={[1.9, 0, 0.4]} ry={-0.9} kind="robe" hat="straw" rim="#FFB070" pose="hold" face="happy" seed="cn" look={[-0.6, -0.5]} /> : null}
    <Particles n={200} seed="cs" size={0.08} c="#FFFFFF" o={0.9} add={false} pos={(i, R) => { const y = (R("y") * 8 - T * (0.4 + R("v") * 0.3) + 80) % 8; return [(R("x") - 0.5) * 16 + Math.sin(T * 0.8 + i) * 0.3, y, 4 - R("z") * 14]; }} />
  </>
);

// ================================================================ THE SEA: Marco Polo's ship, the pirate
const Waves: React.FC<{ T: number; c?: string }> = ({ T, c = "#1A5A8A" }) => {
  const g = useMemo(() => { const g = new THREE.PlaneGeometry(160, 160, 120, 120); g.rotateX(-Math.PI / 2); return g; }, []);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 0.25 * Math.sin(x * 0.35 + T * 1.4) + 0.18 * Math.sin(z * 0.5 - T * 1.1 + x * 0.2) + 0.06 * Math.sin(x * 1.3 + z * 1.1 + T * 2.5)); }
  p.needsUpdate = true; g.computeVertexNormals();
  return <mesh geometry={g} receiveShadow><meshPhysicalMaterial color={c} roughness={0.15} metalness={0.1} clearcoat={1} clearcoatRoughness={0.2} /></mesh>;
};
const Ship: React.FC<{ T: number }> = ({ T }) => {
  const wood = useMemo(() => noiseTex("sw", ["#6A4424", "#5E3C20", "#74492A"], 64, [6, 1], (x, y) => (y % 8 === 0 ? "#3A2412" : null)), []);
  const hull = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-4, 1.2); s.quadraticCurveTo(-3.6, -0.6, -1.5, -0.8); s.lineTo(2.6, -0.8); s.quadraticCurveTo(4.6, -0.4, 5.2, 1.4); s.lineTo(-4, 1.4); return s; }, []);
  const roll = Math.sin(T * 1.1) * 0.04, pitch = Math.sin(T * 0.8) * 0.025;
  return (
    <group rotation={[pitch, 0, roll]} position={[0, Math.sin(T * 1.4) * 0.08, 0]}>
      <mesh position={[0, 0, -1.2]} castShadow receiveShadow><extrudeGeometry args={[hull, { depth: 2.4, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 3 }]} /><Mat c="#8A5A32" map={wood} r={0.8} /></mesh>
      <Box p={[0.4, 1.42, 0]} s={[8.6, 0.08, 2.6]} c="#B88A5A" map={wood} />
      <Box p={[-3.3, 2.0, 0]} s={[1.6, 1.2, 2.6]} c="#7A4E2A" map={wood} />
      {[-1, 1].map((k) => <Box key={k} p={[0.4, 1.7, k * 1.3]} s={[8.6, 0.5, 0.1]} c="#6A4424" map={wood} />)}
      {[[-0.6, 7.5], [2.6, 6]].map(([x, h], i) => <group key={i} position={[x, 1.4, 0]}>
        <Cyl a={[0.1, 0.13, h]} p={[0, h / 2, 0]} c="#5A3A20" />
        <Cyl a={[0.06, 0.06, 3.2]} p={[0, h * 0.75, 0]} r={[Math.PI / 2, 0, 0]} c="#5A3A20" />
        <mesh position={[0.15, h * 0.5, 0]} rotation={[0, Math.PI / 2, 0]} castShadow><planeGeometry args={[3, h * 0.45, 8, 8]} /><Mat c="#F2E6CC" r={0.9} side={THREE.DoubleSide} /></mesh>
      </group>)}
      <mesh position={[-0.6, 9.1, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[0.8, 0.4]} /><Mat c="#C8202A" side={THREE.DoubleSide} /></mesh>
      {Array.from({ length: 6 }, (_, i) => <Cyl key={i} a={[0.012, 0.012, 5]} p={[-2 + i * 0.9, 4, 0.9 * (i % 2 ? 1 : -1)]} r={[0.25 * (i % 2 ? 1 : -1), 0, 0.35]} c="#2A1A0A" />)}
      <Lantern T={T} p={[-3.9, 3, 0]} s={0.8} seed="sl" />
    </group>
  );
};
export const Sea: React.FC<SetProps> = ({ T, v }) => {
  const pirate = v === "pirate";
  return (
    <>
      <Sky top="#2A6AC8" mid="#CFE8FF" low="#5A8AB8" />
      <fog attach="fog" args={["#CFE2F4", 30, 120]} />
      <Lights sky="#CFE6FF" ground="#1A4A6A" hemi={1} key="#FFF2DC" keyI={3} keyP={[8, 12, 8]} back="#FFE0B0" backI={1.5} shadowR={10} />
      <mesh position={[-30, 20, -80]}><sphereGeometry args={[4, 24, 12]} /><meshBasicMaterial color="#FFFCEA" fog={false} /></mesh>
      <Glow p={[-30, 20, -78]} s={40} c="#FFF0C0" o={0.6} />
      {Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[(random(`cx${i}`) - 0.5) * 120, 18 + random(`cy${i}`) * 10, -60 - random(`cz${i}`) * 20]} scale={[8 + random(`cs${i}`) * 6, 2.5, 3]}><sphereGeometry args={[1, 16, 10]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} fog={false} /></mesh>)}
      <Waves T={T} />
      <Ship T={T} />
      {pirate ? <><Pirate pose="yell" p={[0.8, 2.72, 0.2]} h={1.7} T={T} />{[[0.35, 1.0], [1.25, 1.05], [0.8, 1.25]].map(([x, z], i) => <group key={i} position={[x, 1.46, z]}><Cyl a={[0.32, 0.32, 0.8, 20]} p={[0, 0.4 + (i === 2 ? 0 : 0.0), 0]} c="#7A4E2A" rough={0.8} />{[0.12, 0.68].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.325, 0.02, 6, 24]} /><Mat c="#3A3A40" m={0.7} /></mesh>)}</group>)}</>
        : <Toon T={T} p={[1.2, 1.46, 0.2]} ry={0.3} kind="coat" hat="velvet" hair="beard" rim="#FFE8B0" pose="hold" face="smug" seed="mp" look={[0.3, 0]} hold={<Bowl p={[0, -0.02, 0.05]} s={0.6} T={T} kind="porcelain" />} />}
      {/* gulls */}
      {[0, 1, 2].map((i) => { const a = T * 0.4 + i * 2; return <group key={i} position={[Math.cos(a) * 6, 9 + i, Math.sin(a) * 4 - 2]} rotation={[0, -a, 0]}>{[-1, 1].map((k) => <mesh key={k} position={[k * 0.25, 0, 0]} rotation={[0, 0, k * (0.3 + 0.4 * Math.sin(T * 8 + i))]}><boxGeometry args={[0.5, 0.02, 0.12]} /><Mat c="#FFFFFF" /></mesh>)}</group>; })}
      <Particles n={60} seed="spray" size={0.15} c="#FFFFFF" o={0.6} add={false} pos={(i, R) => { const k = (T * 0.8 + R("k")) % 1; return [5 + R("x") * 1.5, k * 1.5 - k * k * 1.2, (R("z") - 0.5) * 3 * (1 + k)]; }} />
    </>
  );
};
/** The old map on a captain's table: the made-up route drawing from China to Italy, then the MYTH stamp. */
export const MapTable: React.FC<SetProps> = ({ T, v }) => {
  const draw = clamp((T - wt("brought")) / 1.6);
  const map = useCanvasTex(1024, 640, (c) => {
    c.fillStyle = "#E2C890"; c.fillRect(0, 0, 1024, 640);
    for (let i = 0; i < 2000; i++) { c.fillStyle = `rgba(120,80,30,${random(`mp${i}`) * 0.08})`; c.fillRect(random(`mx${i}`) * 1024, random(`my${i}`) * 640, 6, 6); }
    c.fillStyle = "#C8A868"; c.strokeStyle = "#6A4A20"; c.lineWidth = 4;
    const land = (pts: number[][]) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); c.stroke(); };
    land([[40, 140], [260, 90], [360, 170], [330, 260], [250, 230], [215, 330], [170, 260], [90, 250], [40, 200]]);
    land([[330, 120], [600, 70], [900, 110], [980, 260], [900, 380], [780, 420], [700, 360], [560, 360], [460, 300], [380, 250]]);
    land([[150, 360], [330, 330], [420, 420], [380, 600], [260, 620], [180, 500]]);
    c.fillStyle = "#4A2A10"; c.font = "bold 34px Georgia, serif"; c.fillText("ITALIA", 170, 210); c.fillText("CATHAY", 780, 250);
    c.strokeStyle = "#6A4A20"; c.lineWidth = 2; c.beginPath(); c.arc(920, 540, 60, 0, 7); c.stroke(); c.font = "bold 28px Georgia"; c.fillText("N", 910, 470);
  });
  const routePts = useMemo(() => { const a: V3[] = []; for (let i = 0; i <= 40; i++) { const k = i / 40; a.push([lerpN(1.95, -1.35, k), 0.83, lerpN(-0.15, -0.35, k) - Math.sin(k * Math.PI) * 0.5]); } return a; }, []);
  const n = Math.max(1, Math.floor(draw * 40));
  const stamp = v === "myth" ? ramp(T, wt("tall") - 0.1, wt("tall") + 0.15) : 0;
  return (
    <>
      <color attach="background" args={["#0E0806"]} />
      <hemisphereLight args={["#FFD8A0", "#100806", 0.35]} />
      <spotLight position={[0.5, 4, 1.5]} angle={0.6} penumbra={0.7} intensity={45} color="#FFD8A0" castShadow />
      <Box p={[0, 0.4, 0]} s={[5, 0.8, 3]} c="#4A2C16" />
      <mesh position={[0.2, 0.805, 0]} rotation={[-Math.PI / 2, 0, 0.03]} receiveShadow><planeGeometry args={[4.4, 2.75]} /><Mat c="#FFFFFF" map={map} r={0.9} /></mesh>
      {routePts.slice(0, n).map((q, i) => i % 2 ? null : <mesh key={i} position={q}><sphereGeometry args={[0.025, 8, 6]} /><Mat c="#C81A1A" em="#C81A1A" emI={0.5} /></mesh>)}
      {draw > 0 ? <Glow p={routePts[n - 1]} s={0.4} c="#FF5A3A" o={0.8} /> : null}
      <group position={[-1.6, 0.8, 0.9]}><Cyl a={[0.06, 0.06, 0.25]} p={[0, 0.12, 0]} c="#F2EAD8" /><mesh position={[0, 0.3, 0]} scale={[1, 1.6 + 0.2 * Math.sin(T * 9), 1]}><sphereGeometry args={[0.035, 10, 8]} /><meshBasicMaterial color="#FFD070" /></mesh><pointLight position={[0, 0.4, 0]} intensity={5} color="#FFB050" distance={4} /><Glow p={[0, 0.33, 0]} s={0.9} c="#FFB050" o={0.7} /></group>
      <group position={[1.7, 0.86, 0.9]} rotation={[0, 0.5, 0]}><Cyl a={[0.04, 0.04, 0.8]} r={[0, 0, Math.PI / 2]} c="#B8862A" metal={0.8} rough={0.3} /><Cyl a={[0.06, 0.06, 0.2]} p={[0.45, 0, 0]} r={[0, 0, Math.PI / 2]} c="#B8862A" metal={0.8} rough={0.3} /></group>
      {/* the storybook with the MYTH stamp */}
      {v === "myth" ? <group position={[-0.2, 0.82, 0.25]} rotation={[0, -0.2, 0]}>
        <Box p={[0, 0.03, 0]} s={[1.4, 0.06, 1]} c="#6A1A1A" />
        <mesh position={[0, 0.065, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.3, 0.92]} /><Mat c="#F2E6CC" r={0.9} /></mesh>
        <group position={[0, 0.07 + (1 - stamp) * 0.8, 0]} rotation={[-Math.PI / 2, 0, -0.25]} scale={1 + (1 - stamp) * 0.6}><MythStamp o={stamp} /></group>
      </group> : null}
      <Particles n={40} seed="md" size={0.04} c="#FFE0B0" o={0.6} pos={(i, R) => [(R("x") - 0.5) * 4 + Math.sin(T * 0.3 + i) * 0.2, 0.9 + R("y") * 2, (R("z") - 0.5) * 2]} />
    </>
  );
};
const lerpN = (a: number, b: number, k: number) => a + (b - a) * k;
const MythStamp: React.FC<{ o: number }> = ({ o }) => {
  const tex = useCanvasTex(512, 256, (c) => { c.strokeStyle = "#C81A1A"; c.lineWidth = 16; c.strokeRect(14, 14, 484, 228); c.fillStyle = "#C81A1A"; c.font = "bold 150px Arial Black, Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("MYTH", 256, 135); });
  return <mesh><planeGeometry args={[1.0, 0.5]} /><meshBasicMaterial map={tex} transparent opacity={o} depthWrite={false} /></mesh>;
};

// ================================================================ THE SALT TRICK (a dark lab table)
export const Lab: React.FC<SetProps> = ({ T, v }) => {
  const salt = clamp((T - wt("Salt.")) / 2.5);
  const cold = ramp(T, wt("Throw"), wt("colder.") + 0.4);
  const freeze = ramp(T, wt("freeze"), wt("cream.") + 0.6);
  const boom = Math.max(0, 1 - Math.abs(T - wt("Boom.") - 0.15) * 2.5);
  const frost = useMemo(() => noiseTex("fr", ["#E8F6FF", "#CFEAFF", "#FFFFFF"], 64, [2, 2]), []);
  return (
    <>
      <color attach="background" args={["#060A12"]} />
      <fog attach="fog" args={["#0A1424", 5, 16]} />
      <hemisphereLight args={["#5A8AC8", "#0A0A12", 0.45]} />
      <spotLight position={[0, 5, 1.5]} angle={0.42} penumbra={0.6} intensity={90} color="#E8F4FF" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 1.6, 0.6]} intensity={6 + boom * 40} color="#7AD8FF" distance={6} />
      <Box p={[0, 0.45, 0]} s={[4, 0.9, 2]} c="#3A2A1E" rough={0.6} />
      <mesh position={[0, 0.905, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[4, 2]} /><meshPhysicalMaterial color="#4A3626" roughness={0.3} clearcoat={0.6} /></mesh>
      <Bucket p={[0, 0.9, 0]} s={0.9} T={T} />
      {/* salt sack and the falling grains */}
      <group position={[-1.1, 0.9, 0.1]}>
        <mesh position={[0, 0.3, 0]} scale={[1, 1.2, 0.9]} castShadow><sphereGeometry args={[0.3, 20, 14]} /><Mat c="#D8C8A8" r={1} /></mesh>
        <Cyl a={[0.12, 0.18, 0.12]} p={[0, 0.66, 0]} c="#C8B898" />
        <mesh position={[0, 0.25, 0.27]}><planeGeometry args={[0.3, 0.16]} /><Mat c="#2A4A8A" /></mesh>
      </group>
      {salt > 0 && salt < 1 ? <Particles n={150} seed="salt" size={0.03} c="#FFFFFF" o={1} add={false} pos={(i, R) => { const k = (T * 1.2 + R("k")) % 1; return [-0.2 + (R("x") - 0.5) * 0.12 + k * 0.1, 2.0 - k * 1.4, 0.05 + (R("z") - 0.5) * 0.12]; }} /> : null}
      {salt > 0 ? <group position={[-0.35, 2.05, 0.05]} rotation={[0, 0, -2.1]}><mesh scale={[1, 1.3, 1]}><sphereGeometry args={[0.13, 16, 12]} /><Mat c="#F2F2F6" r={0.3} /></mesh><Cyl a={[0.05, 0.07, 0.08]} p={[0, 0.18, 0]} c="#C8CCD4" metal={0.8} /></group> : null}
      <Thermo p={[1.05, 1.55, 0.1]} s={0.9} level={1 - cold * 0.85} cold={cold} />
      {/* metal can: cream turns into ice cream */}
      <group position={[0, 1.38, 0]}>
        <Cyl a={[0.2, 0.2, 0.45, 32]} p={[0, 0.0, 0]} c="#C8CCD4" metal={0.9} rough={0.25} open side={THREE.DoubleSide} />
        <mesh position={[0, 0.0, 0]}><cylinderGeometry args={[0.205, 0.205, 0.46, 32, 1, true]} /><Mat c="#FFFFFF" map={frost} o={cold * 0.8} r={0.9} /></mesh>
        <mesh position={[0, 0.12 + freeze * 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.19, 32]} /><meshPhysicalMaterial color="#FFF4DC" roughness={0.6 - freeze * 0.3} clearcoat={1 - freeze} /></mesh>
        {freeze > 0.3 ? <Scoop p={[0, 0.16 + freeze * 0.08, 0]} r={0.15 * freeze} c="#FFF2D8" seed="lab" /> : null}
        <Glow p={[0, 0.3, 0]} s={0.8 + boom * 3} c="#BFEAFF" o={0.1 + boom * 0.7} />
      </group>
      <Particles n={60} seed="cold" size={0.35} c="#CFEFFF" o={0.15 * cold} pos={(i, R) => { const k = (T * 0.2 + R("k")) % 1; return [(R("x") - 0.5) * 1.2, 1.4 + k * 0.8, (R("z") - 0.5) * 1.0]; }} />
      {boom > 0 ? <Particles n={80} seed="bm" size={0.08} c="#FFFFFF" o={boom} pos={(i, R) => { const a = R("a") * 6.28, b = R("b") * 3.14, r = (1 - boom) * 2 + 0.2; return [Math.cos(a) * Math.sin(b) * r, 1.6 + Math.cos(b) * r, Math.sin(a) * Math.sin(b) * r]; }} /> : null}
      {v === "sci" ? <Toon T={T} p={[0.4, 0, 1.6]} ry={-0.2} kind="lab" hat="goggles" hair="short" rim="#7AD8FF" pose="thumbs" face="grin" seed="sci" /> : null}
    </>
  );
};

// ================================================================ KINGS: a throne room
export const Palace: React.FC<SetProps> = ({ T, v }) => {
  const carpet = useCanvasTex(128, 512, (c) => { c.fillStyle = "#8A101E"; c.fillRect(0, 0, 128, 512); c.fillStyle = "#E8B830"; c.fillRect(6, 0, 8, 512); c.fillRect(114, 0, 8, 512); });
  return (
    <>
      <color attach="background" args={["#140A06"]} />
      <fog attach="fog" args={["#1A0E08", 8, 26]} />
      <hemisphereLight args={["#FFD8A0", "#1A0A06", 0.6]} />
      <spotLight position={[0, 8, 2]} angle={0.5} penumbra={0.6} intensity={140} color="#FFE0B0" castShadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[20, 30]} /><Mat c="#3A2A20" r={0.3} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 4]}><planeGeometry args={[1.8, 14]} /><Mat c="#FFFFFF" map={carpet} r={0.9} /></mesh>
      {[-1, 1].map((k) => Array.from({ length: 4 }, (_, i) => <group key={`${k}${i}`} position={[k * 3, 0, 6 - i * 3]}><Cyl a={[0.3, 0.35, 6, 20]} p={[0, 3, 0]} c="#6A4A2A" /><Cyl a={[0.32, 0.32, 0.3, 20]} p={[0, 5.9, 0]} c="#D8A040" metal={0.8} rough={0.3} /><mesh position={[k * -0.32, 2.4, 0]}><boxGeometry args={[0.05, 1.6, 0.9]} /><Mat c="#A8101E" /></mesh></group>))}
      <Box p={[0, 3, -3]} s={[8, 6, 0.4]} c="#5A1A1A" />
      {/* throne */}
      <group position={[0, 0, -1.6]}>
        <Box p={[0, 0.15, 0]} s={[3, 0.3, 2]} c="#E8B830" metal={0.8} rough={0.3} />
        <Box p={[0, 0.65, 0]} s={[1.2, 0.7, 0.9]} c="#E8B830" metal={0.85} rough={0.25} />
        <Box p={[0, 1.7, -0.4]} s={[1.3, 2.2, 0.15]} c="#E8B830" metal={0.85} rough={0.25} />
        <Box p={[0, 1.7, -0.32]} s={[1.0, 1.8, 0.05]} c="#A8101E" />
        <Ball p={[0, 2.85, -0.4]} r={0.15} c="#E02030" em="#FF2040" emI={0.6} />
        {[-1, 1].map((k) => <Box key={k} p={[k * 0.6, 1.0, 0.05]} s={[0.12, 0.12, 0.9]} c="#E8B830" metal={0.85} />)}
      </group>
      <Toon T={T} p={[0, 0.62, -1.4]} kind="robe" hat="crown" hair="beard" rim="#FFD070" pose="sit" face="yum" seed="kg" look={[0, -0.3]}
        hold={<Bowl p={[0, -0.02, 0.05]} s={0.65} T={T} kind="gold" mound={["#F8D8E8"]} />} />
      {[-1.8, 1.8].map((x, i) => <Toon key={x} T={T} p={[x, 0, -0.6]} ry={-x * 0.15} kind="tunic" hat="none" rim="#FFD070" pose="stand" face="angry" seed={`gd${i}`} look={[0, 0]} />)}
      {/* chandeliers */}
      {[0, 4].map((z) => <group key={z} position={[0, 5.2, z]}><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.8, 0.04, 8, 32]} /><Mat c="#D8A040" m={0.8} /></mesh>{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 6.28; return <group key={i} position={[Math.cos(a) * 0.8, 0.15, Math.sin(a) * 0.8]}><mesh scale={[1, 1.6 + 0.2 * Math.sin(T * 9 + i), 1]}><sphereGeometry args={[0.04, 8, 6]} /><meshBasicMaterial color="#FFD070" /></mesh><Glow p={[0, 0, 0]} s={0.5} c="#FFB050" o={0.6} /></group>; })}<pointLight intensity={10} color="#FFC060" distance={10} /></group>)}
      {v === "poor" ? [-1.2, 0, 1.2].map((x, i) => <Toon key={x} T={T} p={[x, 0, 8]} ry={Math.PI} kind="tunic" rim="#FFD070" pose={i === 1 ? "point" : "stand"} face="sad" seed={`pr${i}`} />) : null}
      <Particles n={60} seed="pd" size={0.05} c="#FFE0A0" o={0.7} pos={(i, R) => [(R("x") - 0.5) * 6 + Math.sin(T * 0.3 + i) * 0.2, R("y") * 6, (R("z") - 0.5) * 10 + 2]} />
    </>
  );
};
/** 1790: a candle-lit dining room, a gentleman in a powdered wig, the ledger. */
export const Dining: React.FC<SetProps> = ({ T, v }) => {
  const ledger = useCanvasTex(1024, 720, (c) => {
    c.fillStyle = "#F0E2C0"; c.fillRect(0, 0, 1024, 720);
    c.strokeStyle = "#B89A70"; c.lineWidth = 2; for (let y = 120; y < 720; y += 56) { c.beginPath(); c.moveTo(30, y); c.lineTo(994, y); c.stroke(); }
    c.strokeStyle = "#C84A4A"; c.beginPath(); c.moveTo(760, 60); c.lineTo(760, 700); c.stroke();
    c.fillStyle = "#2A1A0A"; c.font = "italic 44px Georgia, serif"; c.fillText("Summer, 1790", 60, 90);
    const rows = [["Candles", "4"], ["Oysters", "11"], ["Madeira wine", "38"], ["ICE CREAM", "~200"], ["Sugar", "9"]];
    rows.forEach(([a, b], i) => { const big = a === "ICE CREAM"; c.font = `${big ? "bold " : "italic "}${big ? 52 : 40}px Georgia, serif`; c.fillStyle = big ? "#8A1010" : "#2A1A0A"; c.fillText(a, 60, 160 + i * 112); c.fillText("$" + b, 790, 160 + i * 112); });
  });
  const cnt = ramp(T, wt("200"), wt("200") + 0.9);
  return (
    <>
      <color attach="background" args={["#0E0806"]} />
      <fog attach="fog" args={["#140C08", 5, 18]} />
      <hemisphereLight args={["#FFC890", "#100806", 0.35]} />
      <spotLight position={[1, 5, 3]} angle={0.5} penumbra={0.7} intensity={50} color="#FFD8A0" castShadow />
      <Box p={[0, 2.5, -2.2]} s={[10, 5, 0.2]} c="#2A3A34" />
      {[-3, -1, 1, 3].map((x) => <Box key={x} p={[x, 2.5, -2.08]} s={[0.12, 5, 0.06]} c="#3A4A42" />)}
      <mesh position={[0, 2.4, -2.08]}><planeGeometry args={[1.6, 2]} /><Mat c="#1A2A4A" /></mesh>
      <Box p={[0, 2.4, -2.1]} s={[1.8, 2.2, 0.05]} c="#D8B060" metal={0.7} />
      <mesh position={[0, 2.4, -2.05]}><planeGeometry args={[1.5, 1.9]} /><Mat c="#3A2A1A" /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 14]} /><Mat c="#4A2A18" r={0.4} /></mesh>
      {/* table, silver, candelabra */}
      <Box p={[0, 0.78, 0.4]} s={[3, 0.08, 1.4]} c="#F2EEE4" rough={0.9} />
      <Box p={[0, 0.4, 0.4]} s={[2.8, 0.76, 1.2]} c="#5A3018" />
      <group position={[-0.8, 0.82, 0.4]}>
        <Cyl a={[0.04, 0.12, 0.5]} p={[0, 0.25, 0]} c="#D8DCE4" metal={0.9} rough={0.2} />
        {[-0.22, 0, 0.22].map((x, i) => <group key={i} position={[x, 0.6 + (x ? 0 : 0.1), 0]}><Cyl a={[0.025, 0.025, 0.2]} c="#F2EAD8" /><mesh position={[0, 0.14, 0]} scale={[1, 1.6 + 0.2 * Math.sin(T * 9 + i), 1]}><sphereGeometry args={[0.025, 8, 6]} /><meshBasicMaterial color="#FFD070" /></mesh><Glow p={[0, 0.15, 0]} s={0.6} c="#FFB050" o={0.7} /></group>)}
        <pointLight position={[0, 0.8, 0]} intensity={6} color="#FFB050" distance={5} />
      </group>
      <Bowl p={[0.3, 0.82, 0.55]} s={1.1} T={T} kind="silver" mound={["#F8E8D0", "#F8D8E2"]} spoon />
      <Bowl p={[0.85, 0.82, 0.3]} s={0.9} T={T} kind="silver" mound={["#E8C8A0"]} />
      {v === "ledger" ? <group position={[0.35, 0.83, 0.75]} rotation={[-Math.PI / 2, 0, 0.12]}>
        <mesh receiveShadow><planeGeometry args={[1.2, 0.84]} /><Mat c="#FFFFFF" map={ledger} r={0.9} /></mesh>
        <Glow p={[0.08, -0.03, 0.05]} s={0.6} c="#FF8A5A" o={0.4 * cnt} />
        {Array.from({ length: Math.floor(cnt * 8) }, (_, i) => <mesh key={i} position={[0.55 + (i % 2) * 0.04, -0.3, 0.01 + i * 0.012]}><cylinderGeometry args={[0.05, 0.05, 0.01, 20]} /><Mat c="#E8B830" m={0.9} r={0.25} /></mesh>)}
      </group> : null}
      <Toon T={T} p={[0.2, 0, -0.55]} kind="coat" hat="wig" rim="#FFC880" pose={v === "ledger" ? "eat" : "hold"} face="yum" seed="gw" look={[0, -0.6]} />
    </>
  );
};

// ================================================================ 1843: the kitchen, the patent, the freezer, the street
export const Kitchen: React.FC<SetProps> = ({ T, v }) => {
  const patent = useCanvasTex(720, 960, (c) => {
    c.fillStyle = "#F2E6C8"; c.fillRect(0, 0, 720, 960); c.fillStyle = "#2A1A0A"; c.textAlign = "center";
    c.font = "bold 42px Georgia, serif"; c.fillText("ARTIFICIAL FREEZER", 360, 90); c.font = "italic 28px Georgia, serif"; c.fillText("Patented 1843", 360, 135);
    c.strokeStyle = "#2A1A0A"; c.lineWidth = 4; c.strokeRect(220, 380, 280, 360); c.beginPath(); c.ellipse(360, 380, 140, 36, 0, 0, 7); c.stroke(); c.strokeRect(290, 300, 140, 120);
    c.beginPath(); c.moveTo(430, 330); c.lineTo(540, 330); c.lineTo(540, 250); c.lineTo(600, 250); c.stroke(); c.font = "24px Georgia"; c.fillText("Fig. 1", 360, 800);
    for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(80, 180 + i * 18); c.lineTo(640 - (i === 8 ? 260 : 0), 180 + i * 18); c.strokeStyle = "#8A7A60"; c.lineWidth = 2; c.stroke(); }
  });
  const stamp = v === "patent" ? ramp(T, wt("patents") + 0.1, wt("patents") + 0.35) : 0;
  const stampTex = useCanvasTex(512, 200, (c) => { c.strokeStyle = "#C81A1A"; c.lineWidth = 14; c.strokeRect(12, 12, 488, 176); c.fillStyle = "#C81A1A"; c.font = "bold 110px Arial Black, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PATENT", 256, 105); });
  const fire = 0.8 + 0.2 * Math.sin(T * 11) * Math.sin(T * 4.3);
  return (
    <>
      <color attach="background" args={["#120A06"]} />
      <fog attach="fog" args={["#1A100A", 6, 18]} />
      <hemisphereLight args={["#FFD0A0", "#140A06", 0.45]} />
      <directionalLight position={[-4, 5, 3]} intensity={1.8} color="#CFE0FF" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[2.2, 0.7, -1.4]} intensity={20 * fire} color="#FF8A3A" distance={8} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 14]} /><Mat c="#6A4A30" r={0.85} /></mesh>
      <Box p={[0, 2.5, -2.2]} s={[10, 5, 0.2]} c="#C8B898" rough={0.95} />
      {/* window with daylight */}
      <mesh position={[-1.8, 2.2, -2.08]}><planeGeometry args={[1.4, 1.6]} /><meshBasicMaterial color="#CFE6FF" /></mesh>
      <Box p={[-1.8, 2.2, -2.06]} s={[0.06, 1.6, 0.04]} c="#5A3A20" />
      <Box p={[-1.8, 2.2, -2.06]} s={[1.4, 0.06, 0.04]} c="#5A3A20" />
      <Glow p={[-1.8, 2.2, -1.9]} s={3} c="#CFE6FF" o={0.35} />
      {/* hearth */}
      <group position={[2.2, 0, -1.9]}>
        <Box p={[0, 1.2, 0]} s={[2, 2.4, 0.6]} c="#8A6A5A" rough={1} />
        <mesh position={[0, 0.6, 0.31]}><planeGeometry args={[1.2, 1.0]} /><meshBasicMaterial color="#1A0A04" /></mesh>
        {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[(i - 2) * 0.15, 0.35 + 0.1 * Math.sin(T * 8 + i), 0.35]} scale={[1, 1.5 + 0.5 * Math.sin(T * 10 + i * 2), 1]}><coneGeometry args={[0.1, 0.4, 8]} /><meshBasicMaterial color={i % 2 ? "#FFB030" : "#FF6A10"} /></mesh>)}
        <Glow p={[0, 0.5, 0.5]} s={2.4} c="#FF8A30" o={0.7 * fire} />
      </group>
      {/* shelf with jars, hanging pots */}
      <Box p={[-0.4, 2.9, -2.0]} s={[2, 0.06, 0.3]} c="#5A3A20" />
      {[-1.1, -0.7, -0.3, 0.1, 0.4].map((x, i) => <Cyl key={i} a={[0.1, 0.1, 0.25, 16]} p={[x, 3.06, -2.0]} c={["#4A6A8A", "#C8A060", "#8A3A2A", "#E8E0C8", "#5A7A4A"][i]} rough={0.4} />)}
      {/* table */}
      <Box p={[0, 0.8, 0.3]} s={[2.4, 0.08, 1.2]} c="#8A6040" />
      {[[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]].map(([x, z], i) => <Box key={i} p={[x, 0.4, 0.3 + z]} s={[0.08, 0.8, 0.08]} c="#6A4428" />)}
      {v === "patent" ? <group position={[0, 0.85, 0.35]} rotation={[-Math.PI / 2, 0, -0.08]}>
        <mesh receiveShadow><planeGeometry args={[0.9, 1.2]} /><Mat c="#FFFFFF" map={patent} r={0.9} /></mesh>
        <mesh position={[0.1, -0.3, 0.01 + (1 - stamp) * 0.5]} rotation={[0, 0, 0.3]} scale={1 + (1 - stamp) * 0.5}><planeGeometry args={[0.6, 0.24]} /><meshBasicMaterial map={stampTex} transparent opacity={stamp} depthWrite={false} /></mesh>
      </group> : <Freezer p={[0.35, 0.84, 0.35]} s={0.62} T={T} turn={T * (v === "crank" ? 7 : 3)} />}
      {v !== "patent" ? <Toon T={T} p={[0.55, 0, -0.5]} ry={-0.25} kind="dress" hat="bonnet" rim="#FFC890" pose="crank" face={v === "crank" ? "grin" : "happy"} seed="nj" look={[-0.2, -0.6]} /> : null}
    </>
  );
};
export const Street: React.FC<SetProps> = ({ T }) => {
  const kinds: any[] = ["modern", "dress", "coat", "tunic", "dress", "coat", "modern"];
  const hats: any[] = ["cap", "bonnet", "boater", "none", "bonnet", "tricorn", "paper"];
  const cols = ["#F6C8D8", "#7A4A2A", "#F8F0D8", "#9AE0B8", "#F8D060"];
  return (
    <>
      <Sky top="#4A8AE0" mid="#FFE8C8" low="#C8B898" />
      <fog attach="fog" args={["#FFE0C0", 12, 45]} />
      <Lights sky="#CFE6FF" ground="#7A5A40" hemi={1} key="#FFE8C8" keyI={3} keyP={[6, 10, 6]} back="#FFB878" backI={1.5} shadowR={10} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><Mat c="#9A8A78" r={0.9} /></mesh>
      {Array.from({ length: 7 }, (_, i) => { const h = 4 + random(`sh${i}`) * 2.5, c = ["#B8584A", "#C8A878", "#7A8AA8", "#D8C8A8", "#9A5A4A", "#A8B898", "#C87A5A"][i]; return <group key={i} position={[-9 + i * 3, 0, -4]}>
        <Box p={[0, h / 2, 0]} s={[2.9, h, 2]} c={c} rough={0.9} />
        {Array.from({ length: 2 }, (_, r) => [-0.7, 0.7].map((x) => <group key={`${r}${x}`} position={[x, 2 + r * 1.4, 1.01]}><mesh><planeGeometry args={[0.6, 0.9]} /><Mat c="#2A3A5A" r={0.1} m={0.4} /></mesh><Box p={[0, -0.5, 0.03]} s={[0.75, 0.08, 0.1]} c="#F2EEE4" /></group>))}
        <mesh position={[0, 0.8, 1.01]}><planeGeometry args={[0.9, 1.6]} /><Mat c="#3A2418" /></mesh>
        <Box p={[0, h + 0.1, 0]} s={[3, 0.2, 2.2]} c="#4A3A3A" />
      </group>; })}
      {Array.from({ length: 7 }, (_, i) => { const x = -4.5 + i * 1.5, z = 0.4 + (i % 2) * 1.1; return <Toon key={i} T={T + i * 0.3} p={[x, 0, z]} ry={-x * 0.08} s={i === 2 || i === 5 ? 0.72 : 0.95} kind={kinds[i]} hat={hats[i]} rim="#FFE0B0" pose={i % 3 === 0 ? "eat" : "hold"} face={i % 2 ? "yum" : "laugh"} seed={`st${i}`}
        hold={i % 3 === 1 ? <Cone p={[0, 0.12, 0]} s={1.1} scoops={[cols[i % 5]]} /> : undefined} />; })}
      {[-3.8, -0.8, 2.2].map((x, i) => <Bowl key={i} p={[x + 0.2, 0.95, 1.2]} s={0.9} T={T} kind="porcelain" mound={[cols[i]]} mist={false} />)}
      <Particles n={40} seed="bal" size={0.5} c="#FFFFFF" o={0.25} pos={(i, R) => [(R("x") - 0.5) * 16, 4 + R("y") * 4 + Math.sin(T + i) * 0.2, -2 + R("z") * 3]} />
    </>
  );
};

// ================================================================ 1904: the cone, the fair, the two stands
export const ConeSpot: React.FC<SetProps> = ({ T, t }) => (
  <>
    <color attach="background" args={["#08060E"]} />
    <hemisphereLight args={["#8A6AFF", "#08060E", 0.4]} />
    <spotLight position={[0, 5, 2]} angle={0.3} penumbra={0.5} intensity={120} color="#FFF0E0" castShadow />
    <pointLight position={[-2, 1, 1]} intensity={8} color="#FF5AA8" distance={6} />
    <pointLight position={[2, 1, 1]} intensity={8} color="#5AC8FF" distance={6} />
    <group position={[0, 1.2 + Math.sin(T * 2) * 0.04, 0]} rotation={[0.15, t * 1.4, 0.1]}><Cone s={3.2 * back(t / 0.5)} scoops={["#F6C8D8", "#7A4A2A", "#F8F0D8"]} /></group>
    <Glow p={[0, 1.4, -0.4]} s={3} c="#FFB8D8" o={0.4} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[3, 48]} /><meshPhysicalMaterial color="#181420" roughness={0.1} clearcoat={1} /></mesh>
    <Particles n={50} seed="cspk" size={0.08} c="#FFFFFF" o={1} pos={(i, R) => { const a = R("a") * 6.28 + T * 0.4; return [Math.cos(a) * (0.8 + R("r")), 0.4 + R("y") * 2, Math.sin(a) * (0.8 + R("r"))]; }} />
  </>
);
const Bulbs: React.FC<{ a: V3; b: V3; n: number; T: number; sag?: number; seed: string }> = ({ a, b, n, T, sag = 0.6, seed }) => (
  <>{Array.from({ length: n }, (_, i) => { const k = i / (n - 1), x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * sag, z = a[2] + (b[2] - a[2]) * k; const on = 0.7 + 0.3 * Math.sin(T * 4 + i * 1.7 + random(seed) * 9); return <group key={i} position={[x, y, z]}><mesh><sphereGeometry args={[0.06, 8, 6]} /><meshBasicMaterial color={["#FFE07A", "#FF7A9A", "#7AD8FF"][i % 3]} /></mesh><Glow p={[0, 0, 0]} s={0.5} c={["#FFE07A", "#FF7A9A", "#7AD8FF"][i % 3]} o={0.5 * on} /></group>; })}</>
);
const Stand: React.FC<{ p: V3; ry?: number; c: string; label: string; T: number }> = ({ p, ry = 0, c, label, T }) => {
  const sign = useCanvasTex(512, 128, (cx) => { cx.fillStyle = "#F6EEDC"; cx.fillRect(0, 0, 512, 128); cx.fillStyle = "#2A1A10"; cx.font = "bold 64px Georgia, serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(label, 256, 68); }, [label]);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Box p={[0, 0.55, 0]} s={[2, 1.1, 0.9]} c="#F2E6D0" />
      {Array.from({ length: 5 }, (_, i) => <Box key={i} p={[-0.8 + i * 0.4, 0.55, 0.46]} s={[0.2, 1.1, 0.02]} c={c} cast={false} />)}
      {[-0.95, 0.95].map((x) => <Cyl key={x} a={[0.04, 0.04, 2.4]} p={[x, 1.2, -0.3]} c="#5A3A20" />)}
      {Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[-0.875 + i * 0.25, 2.35, 0.05]} rotation={[0.5, 0, 0]}><boxGeometry args={[0.25, 0.04, 1.0]} /><Mat c={i % 2 ? c : "#FFFFFF"} /></mesh>)}
      <mesh position={[0, 2.62, -0.25]}><planeGeometry args={[1.8, 0.45]} /><Mat c="#FFFFFF" map={sign} em="#FFE8C0" emI={0.3} /></mesh>
      <pointLight position={[0, 2.0, 0.8]} intensity={6} color="#FFD8A0" distance={4} />
    </group>
  );
};
export const Fair: React.FC<SetProps> = ({ T, v }) => {
  const roll = ramp(T, wt("rolled") - 0.2, wt("cones.") + 0.2);
  return (
    <>
      <Sky top="#06081E" mid="#2A1A4A" low="#100A1A" />
      <fog attach="fog" args={["#1A1236", 18, 70]} />
      <hemisphereLight args={["#6A5AB8", "#100818", 0.55]} />
      <directionalLight position={[-6, 8, 6]} intensity={0.8} color="#B8A8FF" castShadow />
      <Stars T={T} n={250} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 80]} /><Mat c="#3A2E2A" r={0.9} /></mesh>
      {/* the big wheel */}
      <group position={[10, 9, -22]} rotation={[0, -0.4, 0]}>
        <group rotation={[0, 0, T * 0.15]}>
          <mesh><torusGeometry args={[8, 0.12, 8, 64]} /><Mat c="#D8D8E8" m={0.6} em="#5A5AFF" emI={0.2} /></mesh>
          {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.28; return <group key={i}><mesh rotation={[0, 0, a]} position={[Math.cos(a) * 4, Math.sin(a) * 4, 0]}><boxGeometry args={[8, 0.06, 0.06]} /><Mat c="#C8C8D8" /></mesh><group position={[Math.cos(a) * 8, Math.sin(a) * 8, 0]}><Glow p={[0, 0, 0]} s={1.6} c={i % 2 ? "#FFD27A" : "#FF7AB8"} o={0.8} /></group></group>; })}
        </group>
        <Cyl a={[0.2, 0.3, 9, 8]} p={[-2, -4.5, 0]} r={[0, 0, -0.25]} c="#8A8A9A" />
        <Cyl a={[0.2, 0.3, 9, 8]} p={[2, -4.5, 0]} r={[0, 0, 0.25]} c="#8A8A9A" />
      </group>
      {/* a white exposition palace with a glowing dome */}
      <group position={[-10, 0, -26]}>
        <Box p={[0, 2.5, 0]} s={[14, 5, 4]} c="#F2EEE4" em="#FFE8C8" emI={0.15} />
        {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[-6 + i * 1.1, 2.4, 2.01]}><planeGeometry args={[0.5, 2.6]} /><meshBasicMaterial color="#FFD890" /></mesh>)}
        <mesh position={[0, 6.5, 0]}><sphereGeometry args={[3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mat c="#E8E4F0" em="#FFE8B0" emI={0.35} /></mesh>
        <Bulbs a={[-7, 5.2, 2.1]} b={[7, 5.2, 2.1]} n={30} T={T} sag={0} seed="pal" />
      </group>
      <Bulbs a={[-6, 4, -2]} b={[6, 4, -2]} n={24} T={T} seed="b1" />
      <Bulbs a={[-6, 4.4, 2]} b={[6, 4.4, 2]} n={24} T={T} seed="b2" />
      <Firework p={[-6, 14, -20]} T={T} t0={wt("1904") + 0.2} c="#FF7AB8" seed="f1" r={4} />
      <Firework p={[6, 16, -24]} T={T} t0={wt("World's") + 0.1} c="#FFD27A" seed="f2" r={5} />
      <Firework p={[0, 12, -18]} T={T} t0={wt("Fair.") + 0.3} c="#7AD8FF" seed="f3" r={3.5} />
      <Stand p={[-1.4, 0, -0.6]} ry={0.2} c="#D83A5A" label="ICE CREAM" T={T} />
      <Stand p={[1.6, 0, -0.8]} ry={-0.2} c="#D89A3A" label="WAFFLES" T={T} />
      {/* the ice cream vendor and his empty cup stack */}
      <Toon T={T} p={[-1.4, 0, -1.3]} kind="coat" hat="paper" rim="#FF9AC8" pose={v === "cups" ? "shrug" : "point"} face={v === "cups" ? "scared" : "talk"} talk={v !== "cups"} seed="icv" look={v === "cups" ? [0, -0.6] : [0.8, 0]} />
      {[0, 1].map((i) => <Cyl key={i} a={[0.07, 0.05, 0.1, 16]} p={[-1.0 + i * 0.18, 1.15, -0.4]} c="#F6F0E0" open side={THREE.DoubleSide} />)}
      {/* the waffle vendor rolling a cone */}
      <Toon T={T} p={[1.6, 0, -1.5]} kind="coat" hat="boater" hair="beard" rim="#FFC870" pose="roll" face="grin" seed="wf" look={[-0.4, -0.6]} />
      <group position={[1.6, 1.14, -0.5]}>
        <Box p={[0, 0, 0]} s={[0.5, 0.06, 0.4]} c="#2A2A30" metal={0.7} rough={0.4} />
        <mesh position={[0, 0.05, 0]} rotation={[0, 0, roll * 1.2]}>{roll < 0.95 ? <><cylinderGeometry args={[0.15 * (1 - roll) + 0.04, 0.15 * (1 - roll) + 0.04, 0.02, 24]} /><Mat c="#E0A050" r={0.8} /></> : <boxGeometry args={[0.001, 0.001, 0.001]} />}</mesh>
        {roll > 0.6 ? <Cone p={[0, 0.25, 0]} r={[0, 0, Math.PI * (1 - eo((roll - 0.6) / 0.4))]} s={1.2} scoops={roll > 0.9 ? ["#F6C8D8"] : []} /> : null}
        <Particles n={20} seed="steam" size={0.3} c="#FFFFFF" o={0.2} pos={(i, R) => { const k = (T * 0.4 + R("k")) % 1; return [(R("x") - 0.5) * 0.3, 0.1 + k * 0.8, (R("z") - 0.5) * 0.3]; }} />
      </group>
      {Array.from({ length: 6 }, (_, i) => <Toon key={i} T={T + i} p={[-5 + (i % 3) * 5 + (i > 2 ? 1.5 : 0), 0, 4 + (i > 2 ? 2.5 : 0)]} ry={Math.PI + (random(`fc${i}`) - 0.5)} s={0.95} kind={i % 2 ? "dress" : "coat"} hat={i % 2 ? "bonnet" : "boater"} rim="#B8A8FF" pose="stand" face="happy" seed={`fc${i}`} />)}
    </>
  );
};

// ================================================================ RECAP gallery, TODAY aisle, the boardwalk
export const Recap: React.FC<SetProps> = ({ T }) => {
  const peds: { x: number; at: number; el: React.ReactNode; c: string }[] = [
    { x: -4.5, at: wt("Persia"), c: "#FFB060", el: <group scale={0.13}><group position={[0, 0, 0]}><mesh castShadow><latheGeometry args={[Array.from({ length: 13 }, (_, i) => new THREE.Vector2(Math.max(0.25, 7 * Math.pow(1 - i / 12, 0.85)), (i / 12) * 13)), 48]} /><Mat c="#C8905A" r={0.95} /></mesh></group></group> },
    { x: -1.5, at: wt("China", 2), c: "#FF6A60", el: <Bowl p={[0, 0, 0]} s={1.8} T={T} kind="porcelain" mound={["#FFF8E8", "#FFFCF4"]} /> },
    { x: 1.5, at: wt("salt", 3), c: "#7AD8FF", el: <Bucket p={[0, 0, 0]} s={0.55} T={T} /> },
    { x: 4.5, at: wt("Nancy", 2), c: "#FFD27A", el: <Freezer p={[0, 0, 0]} s={0.55} T={T} turn={T * 4} /> },
  ];
  return (
    <>
      <color attach="background" args={["#07060C"]} />
      <fog attach="fog" args={["#07060C", 8, 22]} />
      <hemisphereLight args={["#8A7AB8", "#07060C", 0.35]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30]} /><meshPhysicalMaterial color="#14121C" roughness={0.15} clearcoat={1} /></mesh>
      {peds.map((p, i) => {
        const on = ramp(T, p.at - 0.05, p.at + 0.3);
        const lit = 0.5 + 0.5 * on;
        return <group key={i} position={[p.x, 0, 0]}>
          <Cyl a={[0.55, 0.65, 1.1, 32]} p={[0, 0.55, 0]} c="#E8E4EE" rough={0.3} />
          <Cyl a={[0.6, 0.6, 0.06, 32]} p={[0, 1.13, 0]} c="#D8B060" metal={0.8} rough={0.3} />
          <group position={[0, 1.16, 0]} rotation={[0, T * 0.5 + i, 0]} scale={0.6 + 0.4 * back(on)}>{p.el}</group>
          <spotLight position={[0, 5, 1.5]} angle={0.3} penumbra={0.6} intensity={30 * lit} color={p.c} target-position={[p.x, 1, 0]} />
          <pointLight position={[0, 2.2, 0.8]} intensity={4 * lit} color={p.c} distance={3} />
          <Glow p={[0, 1.6, -0.3]} s={2.4} c={p.c} o={0.35 * lit} />
          <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.9, 1.0, 48]} /><meshBasicMaterial color={p.c} transparent opacity={0.6 * lit} /></mesh>
        </group>;
      })}
      <Particles n={60} seed="rd" size={0.05} c="#FFFFFF" o={0.5} pos={(i, R) => [(R("x") - 0.5) * 12, R("y") * 4 + Math.sin(T * 0.4 + i) * 0.2, (R("z") - 0.5) * 4]} />
    </>
  );
};
export const Aisle: React.FC<SetProps> = ({ T, v }) => {
  const cols = ["#F6C8D8", "#7A4A2A", "#F8F0D8", "#9AE0B8", "#F8D060", "#C83A5A", "#B8A0E8"];
  const stack = ramp(T, wt("20") - 0.1, wt("year.") + 0.2);
  return (
    <>
      <color attach="background" args={["#0A1218"]} />
      <hemisphereLight args={["#DFF6FF", "#1A2A30", 0.9]} />
      <directionalLight position={[2, 6, 4]} intensity={1.4} color="#FFFFFF" castShadow shadow-mapSize={[1024, 1024]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[12, 40]} /><meshPhysicalMaterial color="#D8DEE4" roughness={0.15} clearcoat={1} /></mesh>
      {[-1, 1].map((k) => Array.from({ length: 6 }, (_, i) => <group key={`${k}${i}`} position={[k * 2.2, 0, 2 - i * 2.2]} rotation={[0, -k * Math.PI / 2, 0]}>
        <Box p={[0, 1.1, 0]} s={[2.1, 2.2, 0.9]} c="#E8ECF0" metal={0.3} rough={0.3} />
        {[0.4, 0.95, 1.5].map((y, r) => <group key={r}>{Array.from({ length: 6 }, (_, j) => <Cyl key={j} a={[0.12, 0.12, 0.22, 16]} p={[-0.8 + j * 0.32, y + 0.12, 0.3]} c={cols[(i + j + r) % 7]} rough={0.4} />)}</group>)}
        <mesh position={[0, 1.1, 0.46]}><planeGeometry args={[2, 2]} /><meshPhysicalMaterial color="#CFF4FF" transmission={0.9} roughness={0.05} transparent opacity={0.25} emissive="#7AE0FF" emissiveIntensity={0.15} /></mesh>
        <Glow p={[0, 2.05, 0.5]} s={2} c="#AEEFFF" o={0.25} />
      </group>))}
      {v === "scale" ? <group position={[0, 0, 0.6]}>
        <Box p={[0, 0.2, 0]} s={[1.4, 0.4, 0.9]} c="#E8E8EE" metal={0.6} rough={0.3} />
        <Box p={[0, 0.42, 0]} s={[1.3, 0.04, 0.8]} c="#C8CCD4" metal={0.9} rough={0.2} />
        <mesh position={[0, 0.25, 0.46]}><planeGeometry args={[0.6, 0.2]} /><meshBasicMaterial color="#1A3A2A" /></mesh>
        {Array.from({ length: Math.floor(stack * 20) }, (_, i) => <group key={i} position={[-0.42 + (i % 4) * 0.28, 0.56 + Math.floor(i / 4) * 0.27 + (i === Math.floor(stack * 20) - 1 ? (1 - ((stack * 20) % 1)) * 0.4 : 0), ((i >> 2) % 2) * 0.05]}><Cyl a={[0.12, 0.12, 0.25, 16]} c={cols[i % 7]} rough={0.4} /><Cyl a={[0.125, 0.125, 0.03, 16]} p={[0, 0.13, 0]} c="#FFFFFF" /></group>)}
      </group> : <Toon T={T} p={[0.3, 0, 0.4]} ry={-0.4} kind="modern" hat="cap" rim="#AEEFFF" pose="carry" face="happy" seed="ai" look={[0.6, 0]} hold={<Cyl a={[0.14, 0.14, 0.26, 16]} c="#F6C8D8" />} />}
    </>
  );
};
export const Boardwalk: React.FC<SetProps> = ({ T, v }) => {
  const plank = useMemo(() => noiseTex("pl", ["#9A6A42", "#8A5E3A", "#A6744A"], 64, [1, 10], (x, y) => (y % 6 === 0 ? "#4A2E18" : null)), []);
  const drip = clamp((T - wt("drips")) / 1.4);
  return (
    <>
      <Sky top="#3A2A7A" mid="#FF8A5A" low="#FF6A6A" />
      <fog attach="fog" args={["#FF9A70", 20, 80]} />
      <Lights sky="#FFB8A0" ground="#4A2A3A" hemi={0.9} key="#FFB070" keyI={2.6} keyP={[-10, 4, -12]} back="#FFD8B0" backI={1.2} backP={[6, 6, 8]} shadowR={8} />
      <mesh position={[-14, 4, -60]}><sphereGeometry args={[6, 32, 16]} /><meshBasicMaterial color="#FFE0A0" fog={false} /></mesh>
      <Glow p={[-14, 4, -58]} s={60} c="#FF8A40" o={0.85} />
      <Waves T={T} c="#5A3A6A" />
      <mesh position={[0, 0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[6, 30]} /><Mat c="#FFFFFF" map={plank} r={0.85} /></mesh>
      {Array.from({ length: 12 }, (_, i) => <group key={i}>{[-3, 3].map((x) => <Cyl key={x} a={[0.08, 0.08, 1.2]} p={[x, 1.2, 6 - i * 2.4]} c="#6A4428" />)}</group>)}
      {[-3, 3].map((x) => <Box key={x} p={[x, 1.75, -7]} s={[0.1, 0.1, 30]} c="#7A4E2A" />)}
      {/* a giant cone sculpture and a lamp post */}
      <group position={[-1.8, 0.6, -3]} rotation={[0, 0.4, 0]}><Cone s={8} scoops={["#F6C8D8", "#F8F0D8"]} /></group>
      <group position={[2.6, 0.6, -1]}><Cyl a={[0.06, 0.08, 3.4]} p={[0, 1.7, 0]} c="#2A2A30" metal={0.6} /><Ball p={[0, 3.5, 0]} r={0.2} c="#FFF0D0" em="#FFE0A0" emI={2} /><Glow p={[0, 3.5, 0]} s={1.8} c="#FFD8A0" o={0.6} /><pointLight position={[0, 3.4, 0]} intensity={5} color="#FFD8A0" distance={6} /></group>
      {v === "hand" ? <group position={[0.2, 1.75, 1.2]} rotation={[0.1, 0.2, 0]}>
        <Cone s={1.8} scoops={["#F6C8D8", "#7A4A2A"]} drip={drip} />
        {/* the toon hand holding it */}
        <group position={[0, -0.45, 0.05]}>
          <mesh scale={[1.3, 1, 1.1]} castShadow><sphereGeometry args={[0.1, 16, 12]} /><meshStandardMaterial color="#0A0A0F" roughness={0.55} /></mesh>
          {[-0.05, -0.017, 0.017, 0.05].map((x, i) => <mesh key={i} position={[x * 1.2, 0.05, 0.1]} rotation={[0.6, 0, 0]}><capsuleGeometry args={[0.022, 0.06, 4, 8]} /><meshStandardMaterial color="#0A0A0F" roughness={0.55} /></mesh>)}
          <mesh position={[0, -0.2, -0.02]}><cylinderGeometry args={[0.08, 0.1, 0.35, 16]} /><meshStandardMaterial color="#0A0A0F" roughness={0.55} /></mesh>
          {drip > 0.5 ? <mesh position={[0.06, 0.06, 0.13]} scale={[1, 1 + (drip - 0.5) * 3, 1]}><capsuleGeometry args={[0.015, 0.05, 4, 8]} /><meshPhysicalMaterial color="#F6C8D8" clearcoat={1} roughness={0.3} /></mesh> : null}
        </group>
      </group> : <Pirate pose={v === "point" ? "point" : "thumbs"} p={[0.25, 1.6, 0.6]} h={2.0} T={T} glow="#FFB060" />}
      <Particles n={40} seed="bwg" size={0.08} c="#FFE0B0" o={0.7} pos={(i, R) => [(R("x") - 0.5) * 8, 0.8 + R("y") * 3 + Math.sin(T * 0.5 + i) * 0.2, (R("z") - 0.5) * 8]} />
    </>
  );
};
