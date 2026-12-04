import React, { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { Sky, Glow, Particles, Stars, Lights, Toon, Pirate, noiseTex, useCanvasTex, clamp, ramp, eo, back, lerp, V3 } from "./kit";
import { Box, Cyl, Ball, Mat, Bowl, Palm, Cypress, Pine, Column, Fruit, Lantern, Scoop } from "./props";
import { wt } from "./story";

export type SetProps = { T: number; t: number; v: string };

// ================================================================ DESERT + YAKHCHAL (Persia)
const duneH = (x: number, z: number) => {
  const d = Math.hypot(x, (z + 8) * 0.8);
  const k = clamp((d - 14) / 14);
  return k * (1.6 * Math.sin(x * 0.11 + z * 0.05) * Math.cos(z * 0.09) + 1.1 * Math.sin(x * 0.23 - z * 0.17) + 2.2) * 1.2;
};
const Dunes: React.FC<{ night?: boolean }> = ({ night }) => {
  const sand = useMemo(() => noiseTex("sand", ["#E2B878", "#D8AC6A", "#E8C084", "#DCB070"], 128, [24, 24]), []);
  const g = useMemo(() => {
    const g = new THREE.PlaneGeometry(200, 200, 160, 160); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setY(i, duneH(p.getX(i), p.getZ(i)) + 0.03 * Math.sin(p.getX(i) * 3.1) * Math.sin(p.getZ(i) * 2.3));
    g.computeVertexNormals(); return g;
  }, []);
  return <mesh geometry={g} receiveShadow><Mat c={night ? "#8A9AC8" : "#F0C890"} map={sand} r={0.95} /></mesh>;
};
const Yakhchal: React.FC<{ p: V3; s?: number; inside?: boolean }> = ({ p, s = 1, inside }) => {
  const mud = useMemo(() => noiseTex("mud", ["#B07A4A", "#A6703F", "#BA8452", "#9E6A3A"], 96, [10, 6]), []);
  const prof = useMemo(() => { const a: THREE.Vector2[] = []; for (let i = 0; i <= 24; i++) { const k = i / 24; a.push(new THREE.Vector2(Math.max(0.25, 7 * Math.pow(1 - k, 0.85) * (1 + 0.08 * Math.sin(k * Math.PI))), k * 13)); } return a; }, []);
  return (
    <group position={p} scale={s}>
      <mesh castShadow receiveShadow><latheGeometry args={[prof, 64]} /><Mat c="#C8905A" map={mud} r={0.95} side={inside ? THREE.BackSide : THREE.FrontSide} /></mesh>
      {!inside ? <>
        {Array.from({ length: 9 }, (_, i) => { const y = 0.9 + i * 1.25, r = 7 * Math.pow(1 - y / 13, 0.85) * (1 + 0.08 * Math.sin((y / 13) * Math.PI)); return <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[r + 0.02, 0.09, 8, 64]} /><Mat c="#9A6436" r={1} /></mesh>; })}
        <Cyl a={[0.35, 0.45, 0.6, 16]} p={[0, 13.1, 0]} c="#9A6436" />
        {/* the entrance arch */}
        <group position={[0, 0, 6.6]} rotation={[-0.06, 0, 0]}><Box p={[0, 1.2, 0.2]} s={[2.2, 2.4, 1.2]} c="#B07A4A" map={mud} /><mesh position={[0, 1.0, 0.82]}><planeGeometry args={[1.2, 2.0]} /><meshBasicMaterial color="#120A06" /></mesh><mesh position={[0, 2.0, 0.82]}><circleGeometry args={[0.6, 20, 0, Math.PI]} /><meshBasicMaterial color="#120A06" /></mesh></group>
      </> : null}
    </group>
  );
};
const DesertMan: React.FC<{ T: number; rim: string; face?: any; pose?: any; look?: [number, number] }> = ({ T, rim, face = "yum", pose = "hold", look = [0, 0] }) => (
  <>
    <Toon T={T} p={[0, 0, 0]} kind="robe" hat="turban" hair="beard" rim={rim} pose={pose} face={face} seed="dm" look={look} />
    <Bowl p={[0, pose === "eat" ? 1.08 : 0.98, 0.42]} s={1.2} T={T} mound={["#F2F8FF", "#F8D8E2"]} fruit={1} kind="clay" spoon />
  </>
);
export const Desert: React.FC<SetProps> = ({ T, t, v }) => {
  const night = v === "night";
  const rim = night ? "#8AB8FF" : "#FFD68A";
  return (
    <>
      <Sky top={night ? "#050A1E" : "#2E7AD8"} mid={night ? "#1A2A58" : "#FFE2B0"} low={night ? "#0A1028" : "#E8C890"} />
      <fog attach="fog" args={[night ? "#14204A" : "#F6DCB0", 25, 110]} />
      {night ? <>
        <Lights sky="#6A8AE8" ground="#1A2450" hemi={2.0} key="#B8D0FF" keyI={2.6} keyP={[-10, 14, 6]} back="#8AB8FF" backI={2.5} backP={[12, 6, -14]} shadowR={14} />
        <Stars T={T} />
        <mesh position={[-22, 30, -60]}><sphereGeometry args={[3, 32, 16]} /><meshBasicMaterial color="#F2F4FF" fog={false} /></mesh>
        <Glow p={[-22, 30, -59]} s={30} c="#8AA8FF" o={0.5} />
      </> : <>
        <Lights sky="#9ACBFF" ground="#C89060" hemi={1.1} key="#FFE4B0" keyI={3.4} keyP={[8, 16, -14]} back="#FFB060" backI={2} backP={[-6, 5, 10]} shadowR={14} />
        <mesh position={[28, 22, -74]}><sphereGeometry args={[4, 32, 16]} /><meshBasicMaterial color="#FFFBEA" fog={false} /></mesh>
        <Glow p={[28, 22, -73]} s={70} c="#FFC060" o={0.9} />
        <Glow p={[28, 22, -72]} s={24} c="#FFFFFF" o={0.8} />
        {/* heat shimmer */}
        <Particles n={60} seed="heat" size={0.5} c="#FFE8C0" o={0.18} pos={(i, R) => { const k = (T * 0.3 + R("k")) % 1; return [(R("x") - 0.5) * 30, 0.2 + k * 4, -4 - R("z") * 20]; }} />
      </>}
      <Dunes night={night} />
      <Yakhchal p={[0, 0, -16]} />
      {/* shade wall */}
      <Box p={[-10, 3, -12]} s={[12, 6, 1]} c={night ? "#7A6A8A" : "#B88250"} r={[0, 0.35, 0]} />
      {/* ice pool, freezing at night */}
      <group position={[8, 0.02, -8]}>
        <Box p={[0, -0.1, 0]} s={[7, 0.25, 3.2]} c="#8A6A48" />
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[6.6, 2.8]} /><meshPhysicalMaterial color={night ? "#BFE6FF" : "#9AC8E0"} roughness={night ? 0.15 : 0.05} metalness={0.1} clearcoat={1} emissive={night ? "#3A7AB8" : "#000"} emissiveIntensity={night ? 0.25 + 0.4 * ramp(T, wt("winter"), wt("long") ) : 0} /></mesh>
        {night ? <Particles n={70} seed="frost" size={0.12} c="#E8F8FF" o={0.9} pos={(i, R) => [(R("x") - 0.5) * 6.4, 0.08 + 0.02 * Math.sin(T * 5 + i), (R("z") - 0.5) * 2.6]} /> : null}
      </group>
      {night ? <>
        <Toon T={T} p={[7.0, 0, -5.6]} ry={0.35} kind="robe" hat="turban" rim={rim} pose="lantern" face="worried" look={[-0.5, -0.6]} seed="wk" hold={<Lantern T={T} s={0.9} p={[0, -0.12, 0]} />} />
        <Toon T={T} p={[9.4, 0, -6.0]} ry={-0.45} kind="robe" hat="turban" hair="beard" rim={rim} pose="hold" face="neutral" look={[0.5, -0.8]} seed="wk2" />
      </> : <DesertMan T={T} rim={rim} face={v === "eat" ? "yum" : v === "shock" ? "shock" : "happy"} pose={v === "eat" ? "eat" : "hold"} look={v === "top" ? [0, 1] : [0, 0]} />}
      <Palm p={[-5, 0, -3]} s={1.1} seed="p1" />
      <Palm p={[5.5, 0, -2.5]} s={0.9} seed="p2" />
      <Palm p={[-7.5, 0, -8]} s={1.25} seed="p3" />
      <Palm p={[13, 0, -14]} s={1.3} seed="p4" />
      {[[-1.4, 0, 0.6], [-1.8, 0, -0.2], [1.6, 0, 0.3]].map((q, i) => <group key={i} position={q as V3}><mesh castShadow><latheGeometry args={[[0.01, 0.2, 0.3, 0.28, 0.12, 0.14].map((r, k) => new THREE.Vector2(r, k * 0.14)), 20]} /><Mat c="#B8683A" r={0.85} /></mesh></group>)}
    </>
  );
};
export const IceHouse: React.FC<SetProps> = ({ T }) => {
  const beam = 0.35 + 0.05 * Math.sin(T * 1.3);
  return (
    <>
      <color attach="background" args={["#0A0604"]} />
      <fog attach="fog" args={["#1A2A3A", 4, 22]} />
      <hemisphereLight args={["#6A8AB8", "#1A0E08", 0.5]} />
      <spotLight position={[0, 13, 0]} angle={0.28} penumbra={0.5} intensity={420} distance={30} color="#FFE8C0" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, -1, 0]} intensity={14} color="#6AC8FF" distance={8} />
      <Yakhchal p={[0, 0, 0]} inside />
      {/* floor ring and the pit */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><ringGeometry args={[3.2, 7, 48]} /><Mat c="#7A5030" r={1} /></mesh>
      <Cyl a={[3.2, 3.2, 3.5, 48]} p={[0, -1.75, 0]} c="#6A4428" open side={THREE.BackSide} />
      {Array.from({ length: 34 }, (_, i) => { const a = random(`ib${i}`) * Math.PI * 2, d = Math.sqrt(random(`ibd${i}`)) * 2.6; return <mesh key={i} position={[Math.cos(a) * d, -2.9 + (i % 4) * 0.42, Math.sin(a) * d]} rotation={[0, a, (random(`ibr${i}`) - 0.5) * 0.3]} castShadow receiveShadow><boxGeometry args={[0.9, 0.4, 0.6]} /><meshPhysicalMaterial color="#CBEBFF" roughness={0.1} transmission={0.35} thickness={0.5} emissive="#4A9AD8" emissiveIntensity={0.25} /></mesh>; })}
      {/* straw insulation on the ledge, a worker with a pick */}
      {Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2; return <Box key={i} p={[Math.cos(a) * 3.5, 0.08, Math.sin(a) * 3.5]} r={[0, -a, 0.2]} s={[0.5, 0.12, 0.2]} c="#D8B060" cast={false} />; })}
      <Toon T={T} p={[2.4, 0, -2.8]} ry={-0.75} kind="robe" hat="turban" rim="#8AC8FF" pose="lantern" face="neutral" look={[-0.4, -0.8]} seed="ih" hold={<Lantern T={T} s={0.9} p={[0, -0.12, 0]} />} />
      {/* light shaft and cold mist */}
      <mesh position={[0, 6.2, 0]}><cylinderGeometry args={[0.35, 2.6, 13, 32, 1, true]} /><meshBasicMaterial color="#FFE8C0" transparent opacity={beam * 0.25} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>
      <Glow p={[0, 12.6, 0]} s={3} c="#FFFFFF" o={0.9} />
      <Particles n={90} seed="dust" size={0.06} c="#FFF0D0" o={0.8} pos={(i, R) => { const y = (R("y") * 12 + T * 0.15) % 12, r = R("r") * (0.4 + y * 0.18); const a = R("a") * 6.28 + T * 0.1; return [Math.cos(a) * r, 12.5 - y, Math.sin(a) * r]; }} />
      <Particles n={40} seed="cm" size={1.4} c="#BFE8FF" o={0.08} pos={(i, R) => [(R("x") - 0.5) * 6, -1.6 + R("y") * 1.2 + Math.sin(T * 0.6 + i) * 0.2, (R("z") - 0.5) * 6]} />
    </>
  );
};

// ================================================================ ICE-CREAM PARLOUR (the pirate's place)
export const Parlour: React.FC<SetProps> = ({ T, v }) => {
  const floor = useCanvasTex(256, 256, (c) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? "#1E1A22" : "#F2EAE0"; c.fillRect(x * 32, y * 32, 32, 32); } });
  floor.wrapS = floor.wrapT = THREE.RepeatWrapping; floor.repeat.set(4, 4);
  const wall = useCanvasTex(256, 256, (c) => { for (let x = 0; x < 8; x++) { c.fillStyle = x % 2 ? "#F6C8D8" : "#FFF4F6"; c.fillRect(x * 32, 0, 32, 256); } });
  wall.wrapS = THREE.RepeatWrapping; wall.repeat.set(5, 1);
  const sign = useCanvasTex(1024, 256, (c) => { c.fillStyle = "#000"; c.fillRect(0, 0, 1024, 256); c.font = "bold 150px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.shadowColor = "#FF5AA8"; c.shadowBlur = 30; c.fillStyle = "#FFD0EA"; c.fillText("ICE CREAM", 512, 135); });
  const tubs = ["#F6C8D8", "#7A4A2A", "#F8F0D8", "#9AE0B8", "#F8D060", "#C83A5A", "#B8A0E8"];
  return (
    <>
      <color attach="background" args={["#2A1620"]} />
      <hemisphereLight args={["#FFE0EA", "#3A2030", 0.9]} />
      <directionalLight position={[3, 6, 5]} intensity={1.6} color="#FFF0E0" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 2.6, 1]} intensity={8} color="#FFB8D8" distance={8} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 14]} /><Mat c="#FFFFFF" map={floor} r={0.25} /></mesh>
      <mesh position={[0, 2.5, -2.4]} receiveShadow><planeGeometry args={[14, 5]} /><Mat c="#FFFFFF" map={wall} r={0.8} /></mesh>
      <mesh position={[0, 3.25, -2.38]}><planeGeometry args={[3.2, 0.8]} /><meshBasicMaterial map={sign} transparent blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
      <Glow p={[0, 3.25, -2.2]} s={4.5} c="#FF5AA8" o={0.35 + 0.05 * Math.sin(T * 7)} />
      {/* shelves with glass sundae cups */}
      {[-1, 1].map((k) => <group key={k} position={[k * 2.6, 2.1, -2.25]}><Box s={[1.6, 0.06, 0.3]} c="#E8E0D8" />{[-0.55, 0, 0.55].map((x, i) => <Bowl key={i} p={[x, 0.04, 0]} s={0.9} T={T} kind="glass" mound={[tubs[(i + (k > 0 ? 3 : 0)) % 7]]} mist={false} />)}</group>)}
      {/* the counter with tubs */}
      <Box p={[0, 0.5, -0.6]} s={[5, 1.0, 0.8]} c="#F2E6EA" rough={0.35} />
      <Box p={[0, 1.02, -0.6]} s={[5.1, 0.06, 0.9]} c="#C83A6A" rough={0.3} />
      {Array.from({ length: 10 }, (_, i) => <Box key={i} p={[-2.25 + i * 0.5, 0.5, -0.19]} s={[0.04, 0.96, 0.02]} c="#E0C8D0" cast={false} />)}
      {tubs.map((c, i) => <group key={i} position={[-1.8 + i * 0.6, 1.08, -0.55]}><Cyl a={[0.2, 0.18, 0.18, 24]} p={[0, 0.0, 0]} c="#C8CCD4" metal={0.8} rough={0.3} /><Scoop p={[0, 0.1, 0]} r={0.17} c={c} seed={`tb${i}`} /></group>)}
      {/* stools */}
      {[-1.6, 0, 1.6].map((x) => <group key={x} position={[x, 0, 0.6]}><Cyl a={[0.04, 0.04, 0.75]} p={[0, 0.38, 0]} c="#C8CCD4" metal={0.9} rough={0.2} /><Cyl a={[0.26, 0.26, 0.1, 24]} p={[0, 0.78, 0]} c="#D8285A" rough={0.35} /></group>)}
      {/* hanging lamps */}
      {[-2, 0, 2].map((x, i) => <group key={x} position={[x, 3.6, 0.2]}><Cyl a={[0.008, 0.008, 1.2]} p={[0, 0.6, 0]} c="#222" /><mesh><sphereGeometry args={[0.24, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mat c="#F6C8D8" r={0.4} side={THREE.DoubleSide} /></mesh><Ball p={[0, -0.04, 0]} r={0.09} c="#FFF6E0" em="#FFE8C0" emI={3} /><Glow p={[0, -0.1, 0]} s={1.6} c="#FFD8B0" o={0.5} /></group>)}
      <Pirate pose={v === "smug" ? "smug" : "think"} p={[0.15, 1.62, -1.2]} h={1.5} T={T} />
    </>
  );
};

// ================================================================ PERSIAN COURTYARD (faloodeh)
const archShape = (w: number, h: number, aw: number, ah: number) => {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0);
  const hole = new THREE.Path(); hole.moveTo(-aw / 2, 0); hole.lineTo(aw / 2, 0); hole.lineTo(aw / 2, ah * 0.6);
  hole.quadraticCurveTo(aw / 2, ah * 0.9, 0, ah); hole.quadraticCurveTo(-aw / 2, ah * 0.9, -aw / 2, ah * 0.6); hole.lineTo(-aw / 2, 0); s.holes.push(hole); return s;
};
export const Persia: React.FC<SetProps> = ({ T, v }) => {
  const tile = useCanvasTex(256, 256, (c) => {
    c.fillStyle = "#1E5A9A"; c.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 64 + 32, cy = y * 64 + 32; c.fillStyle = "#F2F0E6"; c.beginPath(); for (let k = 0; k < 16; k++) { const r = k % 2 ? 12 : 26, a = (k / 16) * Math.PI * 2; c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } c.fill(); c.fillStyle = "#E8B830"; c.beginPath(); c.arc(cx, cy, 7, 0, 7); c.fill(); c.strokeStyle = "#3AB8C8"; c.lineWidth = 3; c.strokeRect(x * 64 + 2, y * 64 + 2, 60, 60); }
  });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(0.25, 0.25);
  const floor = useCanvasTex(256, 256, (c) => { c.fillStyle = "#D8C8A8"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "#A89070"; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, 256); c.moveTo(0, i * 32); c.lineTo(256, i * 32); c.stroke(); } c.fillStyle = "#2A7A8A"; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2 === 0) { c.save(); c.translate(x * 32 + 16, y * 32 + 16); c.rotate(Math.PI / 4); c.fillRect(-6, -6, 12, 12); c.restore(); } });
  floor.wrapS = floor.wrapT = THREE.RepeatWrapping; floor.repeat.set(6, 6);
  const rug = useCanvasTex(256, 384, (c) => { c.fillStyle = "#8A1A2A"; c.fillRect(0, 0, 256, 384); c.strokeStyle = "#E8B850"; c.lineWidth = 10; c.strokeRect(14, 14, 228, 356); c.strokeStyle = "#1A2A5A"; c.lineWidth = 6; c.strokeRect(34, 34, 188, 316); c.fillStyle = "#E8B850"; c.beginPath(); c.moveTo(128, 90); c.lineTo(190, 192); c.lineTo(128, 294); c.lineTo(66, 192); c.fill(); c.fillStyle = "#1A2A5A"; c.beginPath(); c.arc(128, 192, 30, 0, 7); c.fill(); });
  const arch = useMemo(() => archShape(9, 6.5, 3.2, 5), []);
  const bowlP: V3 = [0, 0.58, 0.6];
  const pouring = ramp(T, wt("rose"), wt("rose") + 0.4) * (1 - ramp(T, wt("fruit,") - 0.1, wt("fruit,") + 0.2));
  const fruit = ramp(T, wt("fruit,"), wt("fruit,") + 0.6), nood = ramp(T, wt("noodles."), wt("noodles.") + 0.7);
  return (
    <>
      <Sky top="#2A3A78" mid="#F8A868" low="#C87848" />
      <fog attach="fog" args={["#E8A070", 14, 40]} />
      <Lights sky="#FFC8A0" ground="#5A3A30" hemi={0.9} key="#FFB878" keyI={2.6} keyP={[-6, 6, 6]} back="#FF8A5A" backI={2} backP={[4, 4, -6]} shadowR={6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><Mat c="#FFFFFF" map={floor} r={0.6} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.5]} receiveShadow><planeGeometry args={[2.6, 3.6]} /><Mat c="#FFFFFF" map={rug} r={0.95} /></mesh>
      <mesh position={[0, 0, -4]} castShadow receiveShadow><extrudeGeometry args={[arch, { depth: 0.8, bevelEnabled: false }]} /><Mat c="#FFFFFF" map={tile} r={0.35} /></mesh>
      <mesh position={[0, 5.6, -3.15]}><boxGeometry args={[9.2, 0.25, 0.1]} /><Mat c="#E8B830" m={0.6} r={0.3} /></mesh>
      <mesh position={[0, 2.5, -4.3]}><planeGeometry args={[3.4, 5]} /><Mat c="#1A1430" /></mesh>
      <Lantern T={T} p={[0, 3.9, -3.6]} seed="pl1" />
      {[-5.5, 5.5].map((x) => <Cypress key={x} p={[x, 0, -3.2]} s={1.2} />)}
      {/* fountain */}
      <group position={[3.2, 0, -1.6]}>
        <Cyl a={[1.1, 1.2, 0.45, 8]} p={[0, 0.22, 0]} c="#EDE6D8" rough={0.4} />
        <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.0, 8]} /><meshPhysicalMaterial color="#3A9AB8" roughness={0.05} clearcoat={1} /></mesh>
        <Cyl a={[0.08, 0.12, 0.8]} p={[0, 0.8, 0]} c="#EDE6D8" />
        <Particles n={60} seed="ft" size={0.08} c="#CFF0FF" o={0.85} add={false} pos={(i, R) => { const k = (T * 0.9 + R("k")) % 1, a = R("a") * 6.28; return [Math.cos(a) * k * 0.6, 1.2 + k * 0.9 - k * k * 1.6, Math.sin(a) * k * 0.6]; }} />
      </group>
      {/* low brass table and the bowl */}
      <Cyl a={[0.7, 0.7, 0.04, 40]} p={[0, 0.5, 0.6]} c="#D8A040" metal={0.85} rough={0.3} />
      <Cyl a={[0.12, 0.25, 0.48, 12]} p={[0, 0.24, 0.6]} c="#5A3A22" />
      <Bowl p={bowlP} s={1.3} T={T} kind="porcelain" mound={v === "today" ? ["#F8C8D8"] : ["#F8E0E8", "#F4F8FF"]} fruit={fruit} noodles={nood} spoon />
      {v === "hero" ? <><Glow p={[0, 0.85, 0.6]} s={1.6} c="#FFD8E8" o={0.5} /><Particles n={20} seed="sp" size={0.08} c="#FFFFFF" o={1} pos={(i, R) => { const a = R("a") * 6.28 + T * 0.6; return [Math.cos(a) * 0.4, 0.7 + R("y") * 0.5, 0.6 + Math.sin(a) * 0.4]; }} /></> : null}
      <Fruit p={[-0.45, 0.6, 0.45]} kind="pom" />
      <Fruit p={[-0.3, 0.6, 0.85]} kind="pom" s={0.8} />
      <Fruit p={[0.45, 0.65, 0.4]} kind="grape" />
      {/* rosewater bottle in the cook's hand, the stream */}
      <group position={[-0.32, 1.05, 0.55]} rotation={[0, 0, -1.2 * pouring - 0.2]}>
        <mesh castShadow><latheGeometry args={[[0.01, 0.07, 0.08, 0.06, 0.02, 0.02, 0.03].map((r, k) => new THREE.Vector2(r, k * 0.05)), 20]} /><meshPhysicalMaterial color="#FF9AC0" transmission={0.6} roughness={0.05} thickness={0.1} emissive="#FF5A9A" emissiveIntensity={0.25} /></mesh>
      </group>
      {pouring > 0.5 ? <mesh position={[-0.12, 0.88, 0.58]} rotation={[0, 0, 0.5]}><cylinderGeometry args={[0.008, 0.012, 0.32, 8]} /><meshPhysicalMaterial color="#FF9AC0" transmission={0.5} emissive="#FF5A9A" emissiveIntensity={0.4} /></mesh> : null}
      <Toon T={T} p={[-0.9, 0, 0.3]} ry={1.1} kind="robe" hat="turban" hair="beard" rim="#FFC890" pose="pour" face={v === "cook" ? "happy" : "smug"} seed="ck" look={[0.6, -0.6]} />
      <Toon T={T} p={[1.3, 0, 1.4]} ry={-1.9} kind="robe" hat="turban" rim="#FFC890" pose={v === "guest" ? "shrug" : "stand"} face={v === "guest" ? "disgust" : "neutral"} seed="gs" look={v === "guest" ? [0, 0] : [-0.8, -0.5]} />
      <Particles n={40} seed="pdust" size={0.05} c="#FFE0B8" o={0.7} pos={(i, R) => [(R("x") - 0.5) * 8 + Math.sin(T * 0.3 + i) * 0.3, R("y") * 4 + Math.sin(T * 0.5 + i) * 0.2, (R("z") - 0.5) * 6]} />
    </>
  );
};
/** Modern dessert bar: the same treat today, in a tall glass under neon. */
export const Cafe: React.FC<SetProps> = ({ T }) => {
  const neon = useCanvasTex(1024, 256, (c) => { c.fillStyle = "#000"; c.fillRect(0, 0, 1024, 256); c.font = "bold 130px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.shadowColor = "#3AE8FF"; c.shadowBlur = 30; c.strokeStyle = "#BFF8FF"; c.lineWidth = 8; c.strokeText("DESSERT BAR", 512, 135); });
  return (
    <>
      <color attach="background" args={["#0A0814"]} />
      <hemisphereLight args={["#8A6AFF", "#100818", 0.6]} />
      <spotLight position={[0, 4, 2]} angle={0.5} penumbra={0.6} intensity={60} color="#FFE8F0" castShadow />
      <pointLight position={[-2, 1.5, 0]} intensity={10} color="#FF3AA8" distance={6} />
      <pointLight position={[2, 1.5, 0]} intensity={10} color="#3AC8FF" distance={6} />
      <Box p={[0, 0.5, 0]} s={[6, 1, 1.4]} c="#1A1424" rough={0.2} metal={0.3} />
      <mesh position={[0, 1.005, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[6, 1.4]} /><meshPhysicalMaterial color="#2A2238" roughness={0.08} clearcoat={1} /></mesh>
      <Box p={[0, 0.98, 0.71]} s={[6, 0.04, 0.02]} c="#FF3AA8" em="#FF3AA8" emI={3} />
      <mesh position={[0, 2.6, -1.8]}><planeGeometry args={[3.6, 0.9]} /><meshBasicMaterial map={neon} transparent blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
      <Glow p={[0, 2.6, -1.6]} s={5} c="#3AE8FF" o={0.3} />
      {/* tall glass: rose syrup, noodles, ice, a scoop, a straw */}
      <group position={[0, 1.0, 0.1]}>
        <mesh><cylinderGeometry args={[0.16, 0.11, 0.55, 32, 1, true]} /><meshPhysicalMaterial color="#FFFFFF" transmission={0.9} roughness={0.03} thickness={0.05} transparent opacity={0.35} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0.0, 0]}><cylinderGeometry args={[0.15, 0.11, 0.2, 32]} /><Mat c="#FF4A8A" em="#C8205A" emI={0.4} r={0.2} /></mesh>
        <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.155, 0.15, 0.2, 32]} /><Mat c="#F8ECD8" r={0.5} /></mesh>
        {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[Math.cos(i) * 0.08, 0.15 + (i % 3) * 0.05, Math.sin(i) * 0.08]} rotation={[i, i * 2, 1]}><torusGeometry args={[0.05, 0.004, 4, 16, 4]} /><Mat c="#FFF6E0" /></mesh>)}
        <Scoop p={[0, 0.36, 0]} r={0.13} c="#F8C8D8" seed="cafe" />
        <Fruit p={[0.03, 0.5, 0.02]} kind="cherry" />
        <Cyl a={[0.012, 0.012, 0.55]} p={[0.07, 0.45, -0.04]} r={[0, 0, -0.25]} c="#3AC8FF" em="#3AC8FF" emI={0.6} />
      </group>
      <Glow p={[0, 1.3, 0.2]} s={1.2} c="#FF8AC8" o={0.35} />
      <Toon T={T} p={[0.9, 0, -1.2]} ry={-0.3} kind="modern" hat="cap" rim="#FF5AC8" pose="point" face="happy" seed="cf" look={[-0.6, -0.5]} />
      <Toon T={T} p={[-1.1, 0, -1.4]} ry={0.4} kind="modern" hair="bun" rim="#3AE8FF" pose="hold" face="yum" seed="cf2" />
    </>
  );
};

// ================================================================ ROME: the emperor's terrace, the snowy mountain, the historian
export const Rome: React.FC<SetProps> = ({ T, v }) => {
  const marble = useMemo(() => noiseTex("mar", ["#EDE6D8", "#E6DDCE", "#F2ECE2"], 128, [8, 8], (x, y, r) => (Math.abs(Math.sin(x * 0.2 + y * 0.07) * 40 - (y % 40)) < 0.8 ? "#C8BCA8" : null)), []);
  const honey = clamp((T - wt("honey")) / 1.2);
  return (
    <>
      <Sky top="#3A3A8A" mid="#FF9A5A" low="#8A4A3A" />
      <fog attach="fog" args={["#F09868", 18, 70]} />
      <Lights sky="#FFB890" ground="#4A2A2A" hemi={0.85} key="#FFC080" keyI={2.8} keyP={[-8, 5, -6]} back="#FFE0B0" backI={1.2} backP={[6, 6, 8]} shadowR={8} />
      <mesh position={[-20, 8, -70]}><sphereGeometry args={[4, 32, 16]} /><meshBasicMaterial color="#FFE8B8" fog={false} /></mesh>
      <Glow p={[-20, 8, -68]} s={50} c="#FF9A50" o={0.8} />
      {/* snowy mountains far away */}
      {[[-30, -60, 22], [-8, -70, 30], [18, -62, 24], [40, -75, 28]].map(([x, z, h], i) => <group key={i} position={[x, -2, z]}><mesh><coneGeometry args={[h * 0.9, h, 7]} /><Mat c="#6A5A7A" r={1} /></mesh><mesh position={[0, h * 0.32, 0]}><coneGeometry args={[h * 0.3, h * 0.36, 7]} /><Mat c="#FFF0F0" r={0.8} em="#FFC8B0" emI={0.2} /></mesh></group>)}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30]} /><Mat c="#FFFFFF" map={marble} r={0.3} /></mesh>
      {[-4, -1.5, 1.5, 4].map((x) => <Column key={x} p={[x, 0, -3]} h={4.2} />)}
      <Box p={[0, 4.35, -3]} s={[10, 0.5, 1]} c="#EDE6D8" rough={0.4} />
      {/* balustrade */}
      {Array.from({ length: 22 }, (_, i) => <Cyl key={i} a={[0.06, 0.09, 0.8, 10]} p={[-5.5 + i * 0.5, 0.4, 3.2]} c="#E6DDCE" />)}
      <Box p={[0, 0.85, 3.2]} s={[11.5, 0.12, 0.35]} c="#EDE6D8" />
      <Cypress p={[-6, 0, -5]} s={1.3} />
      <Cypress p={[6.5, 0, -6]} s={1.5} />
      {/* the couch */}
      <group position={[0, 0, 0]}>
        <Box p={[0, 0.3, 0]} s={[2.4, 0.4, 0.9]} c="#7A4A2A" />
        <Box p={[0, 0.56, 0]} s={[2.3, 0.14, 0.85]} c="#A8283A" rough={0.8} />
        <Box p={[-1.05, 0.8, 0]} s={[0.3, 0.5, 0.85]} c="#A8283A" rough={0.8} />
        {[-1, 1].map((k) => <Cyl key={k} a={[0.05, 0.05, 0.3]} p={[k * 1.1, 0.12, 0.35]} c="#D8A040" metal={0.8} />)}
      </group>
      <Toon T={T} p={[-0.3, 0.25, 0.0]} ry={0.25} kind="toga" hat="wreath" rim="#FFC890" pose="sit" face={v === "smug" ? "smug" : "yum"} seed="nero" look={[0.4, 0]} talk={false}
        hold={<Bowl p={[0, -0.02, 0.05]} s={0.7} T={T} kind="silver" mound={["#F6F8FF"]} />} />
      {/* side table: snow, honey jar, fruit */}
      <group position={[1.45, 0, 0.5]}>
        <Cyl a={[0.45, 0.45, 0.05, 32]} p={[0, 0.7, 0]} c="#EDE6D8" rough={0.3} />
        <Cyl a={[0.06, 0.14, 0.68, 12]} p={[0, 0.34, 0]} c="#D8A040" metal={0.8} rough={0.3} />
        <Bowl p={[-0.08, 0.73, 0.05]} s={1.2} T={T} kind="silver" mound={["#F8FAFF", "#F8FAFF"]} fruit={honey} />
        <group position={[0.25, 0.73, -0.15]}><mesh castShadow><latheGeometry args={[[0.01, 0.08, 0.1, 0.08, 0.05, 0.06].map((r, k) => new THREE.Vector2(r, k * 0.04)), 20]} /><Mat c="#C8703A" r={0.6} /></mesh></group>
        {honey > 0 && honey < 1 ? <mesh position={[0.02, 0.95, 0.0]}><cylinderGeometry args={[0.006, 0.01, 0.2, 8]} /><Mat c="#F0A020" em="#E08000" emI={1} r={0.1} /></mesh> : null}
        {honey > 0 ? <Glow p={[-0.08, 0.9, 0.05]} s={0.6} c="#FFB030" o={0.5 * honey} /> : null}
        <Fruit p={[0.15, 0.78, 0.25]} kind="grape" />
        <Fruit p={[-0.3, 0.78, -0.2]} kind="fig" />
      </group>
      <Toon T={T} p={[2.6, 0, -1.0]} ry={-0.6} kind="tunic" rim="#FFC890" pose="carry" face="worried" seed="slv" look={[-0.6, 0]} />
    </>
  );
};
const slope = (x: number, z: number) => Math.max(0, -z) * 0.55 + 0.6 * Math.sin(x * 0.3) * Math.cos(z * 0.2) + (Math.abs(x) > 6 ? (Math.abs(x) - 6) * 0.4 : 0);
export const Mountain: React.FC<SetProps> = ({ T, v }) => {
  const dusk = v === "dusk" || v === "summit";
  const g = useMemo(() => { const g = new THREE.PlaneGeometry(80, 80, 120, 120); g.rotateX(-Math.PI / 2); const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) p.setY(i, slope(p.getX(i), p.getZ(i))); g.computeVertexNormals(); return g; }, []);
  const path = (k: number): V3 => { const z = 8 - k * 26, x = Math.sin(k * 7) * 2.2; return [x, slope(x, z) + 0.02, z]; };
  return (
    <>
      <Sky top={dusk ? "#2A2A6A" : "#3A7AD0"} mid={dusk ? "#FF9A70" : "#D8ECFF"} low="#FFFFFF" />
      <fog attach="fog" args={[dusk ? "#E8A090" : "#DCEAF8", 20, 90]} />
      <Lights sky={dusk ? "#FFB8A0" : "#CFE6FF"} ground="#8A9AB8" hemi={1.0} key={dusk ? "#FFB080" : "#FFF6E8"} keyI={3} keyP={[10, 12, 6]} back={dusk ? "#FF8A5A" : undefined} shadowR={18} />
      <mesh geometry={g} receiveShadow><Mat c="#F4F8FF" r={0.75} /></mesh>
      {/* path */}
      {Array.from({ length: 60 }, (_, i) => { const q = path(i / 60); return <mesh key={i} position={q} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.55, 10]} /><Mat c="#C8C0B8" r={1} /></mesh>; })}
      {Array.from({ length: 26 }, (_, i) => { const x = (random(`pn${i}`) - 0.5) * 34, z = 6 - random(`pz${i}`) * 34; if (Math.abs(x - Math.sin(((8 - z) / 26) * 7) * 2.2) < 2) return null; return <Pine key={i} p={[x, slope(x, z) - 0.1, z]} s={0.8 + random(`ps${i}`) * 0.8} snow />; })}
      {/* peaks */}
      {[[-14, -40, 26], [6, -48, 34], [24, -38, 24]].map(([x, z, h], i) => <group key={i} position={[x, 10, z]}><mesh><coneGeometry args={[h * 0.7, h, 6]} /><Mat c="#8A98B8" r={1} /></mesh><mesh position={[0, h * 0.25, 0]}><coneGeometry args={[h * 0.38, h * 0.5, 6]} /><Mat c="#FFFFFF" r={0.7} /></mesh></group>)}
      {/* runners carrying baskets of snow */}
      {v === "summit" ? <Toon T={T} p={[path(0.92)[0], path(0.92)[1], path(0.92)[2]]} ry={0.4} kind="tunic" rim="#FFB890" pose="cheer" face="laugh" seed="rs" holdL={<Basket />} />
        : [0, 1, 2].map((i) => { const k = ((T * 0.022 + i * 0.09) % 0.6) + 0.05, q = path(k), q2 = path(k + 0.01); return <Toon key={i} T={T + i} p={q} ry={Math.atan2(q2[0] - q[0], q2[2] - q[2])} kind="tunic" rim={dusk ? "#FFB890" : "#9AC8FF"} pose="run" face="worried" seed={`rn${i}`} hold={<Basket />} />; })}
      <Particles n={160} seed="snow" size={0.12} c="#FFFFFF" o={0.85} add={false} pos={(i, R) => { const y = (R("y") * 14 - T * (0.6 + R("v") * 0.4)) % 14; return [(R("x") - 0.5) * 30 + Math.sin(T + i) * 0.4, (y + 14) % 14, 8 - R("z") * 30]; }} />
      {dusk ? <><mesh position={[30, 14, -60]}><sphereGeometry args={[3.5, 24, 12]} /><meshBasicMaterial color="#FFE8C8" fog={false} /></mesh><Glow p={[30, 14, -58]} s={40} c="#FF9A60" o={0.8} /></> : null}
    </>
  );
};
const Basket: React.FC = () => (
  <group rotation={[0.3, 0, 0]} position={[0, 0.05, 0.12]}>
    <mesh castShadow><cylinderGeometry args={[0.2, 0.15, 0.25, 16, 1, true]} /><Mat c="#B88A4A" r={1} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, 0.12, 0]} scale={[1, 0.5, 1]}><sphereGeometry args={[0.19, 16, 10]} /><Mat c="#FFFFFF" r={0.8} /></mesh>
  </group>
);
export const Library: React.FC<SetProps> = ({ T }) => {
  const books = useMemo(() => Array.from({ length: 5 * 26 }, (_, i) => ({ h: 0.28 + random(`bh${i}`) * 0.12, w: 0.05 + random(`bw${i}`) * 0.05, c: ["#6A1A1A", "#1A3A5A", "#3A5A2A", "#7A5A2A", "#2A2A3A", "#8A6A3A"][Math.floor(random(`bc${i}`) * 6)] })), []);
  return (
    <>
      <color attach="background" args={["#120A06"]} />
      <fog attach="fog" args={["#1A100A", 4, 14]} />
      <hemisphereLight args={["#8A6A4A", "#120A06", 0.4]} />
      <spotLight position={[-3, 4, 2]} angle={0.4} penumbra={0.8} intensity={50} color="#FFD8A0" castShadow />
      <Box p={[0, 1.8, -1.6]} s={[6, 3.6, 0.4]} c="#3A2414" />
      {Array.from({ length: 5 }, (_, r) => <group key={r}><Box p={[0, 0.3 + r * 0.7, -1.35]} s={[5.8, 0.05, 0.4]} c="#5A3A20" />{(() => { let x = -2.8; return books.slice(r * 26, r * 26 + 26).map((b, i) => { const bx = x + b.w / 2; x += b.w + 0.008; return <Box key={i} p={[bx, 0.33 + r * 0.7 + b.h / 2, -1.33]} s={[b.w, b.h, 0.3]} c={b.c} rough={0.8} cast={false} />; }); })()}</group>)}
      {/* desk, candle, scrolls */}
      <Box p={[0, 0.8, 0.6]} s={[2.2, 0.08, 1]} c="#5A3A20" />
      {[-1, 1].map((k) => <Box key={k} p={[k * 1, 0.4, 0.6]} s={[0.1, 0.8, 0.9]} c="#4A2E18" />)}
      <group position={[-0.7, 0.84, 0.5]}><Cyl a={[0.05, 0.05, 0.22]} p={[0, 0.11, 0]} c="#F2EAD8" /><mesh position={[0, 0.27, 0]} scale={[1, 1.6 + 0.2 * Math.sin(T * 9), 1]}><sphereGeometry args={[0.03, 10, 8]} /><meshBasicMaterial color="#FFD070" /></mesh><pointLight position={[0, 0.35, 0]} intensity={4} color="#FFB050" distance={4} /><Glow p={[0, 0.3, 0]} s={0.8} c="#FFB050" o={0.7} /></group>
      {[0.2, 0.5].map((x, i) => <Cyl key={i} a={[0.05, 0.05, 0.5]} p={[x, 0.89, 0.55 + i * 0.15]} r={[0, 0.3 * i, Math.PI / 2]} c="#E8D8B0" rough={0.9} />)}
      <Toon T={T} p={[0, 0, -0.3]} kind="coat" hair="beard" hat="none" rim="#FFC880" pose="shrug" face="worried" seed="hs" look={[0, 0]} />
      <Particles n={50} seed="ld" size={0.04} c="#FFE0B0" o={0.7} pos={(i, R) => [(R("x") - 0.5) * 3 - 1 + Math.sin(T * 0.3 + i) * 0.2, R("y") * 3, (R("z") - 0.5) * 2 + 0.5]} />
    </>
  );
};
