import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { SHOTS, T, TOTAL, HOME, ROOM, STAIRS, SQUARE, type Set, type V3 } from "./story";
import words from "../public/words.json";
import { Box, Panel, Person, Head, House, Lamp, CameraRig, Tree, useTex, canvasTex, pixelTex, ramp, ease, clamp, lerp3, CastCtx } from "./kit";

// "In this town, your shadow tells you how long you've got left." Every set is built at the origin and the camera is
// offset by the set's x (so one directional light rig works everywhere). People cast no real shadows: their shadows are
// drawn (canvas silhouettes on the ground or a wall) so they can be long, tiny, late, or walk away on their own.
const W = words as { w: string; s: number; e: number; who: string }[];
const OX: Record<Set, number> = { street: 0, home: HOME, room: ROOM, stairs: STAIRS, square: SQUARE };
const PI = Math.PI;

// ------------------------------------------------------------------ drawn silhouettes
type Kind = "kid" | "adult" | "pell" | "lady" | "mom" | "dad" | "teacher";
type Pose = { armR?: number; armL?: number; head?: number; walk?: number };
const q = (x: number, step = 0.05) => Math.round(x / step) * step;
/** A black person-shaped silhouette on a 256x512 canvas (1 m x 2 m, feet at the bottom centre). */
const silTex = (kind: Kind, pose: Pose, blur: number) => {
  const a = q(pose.armR ?? 0), b = q(pose.armL ?? 0), h = q(pose.head ?? 0, 0.25), w = q(pose.walk ?? 0, 0.1);
  return canvasTex(`sil${kind}${a}${b}${h}${w}${blur}`, 256, 512, (c) => {
    const k = 256, X = (m: number) => 128 + m * k, Y = (m: number) => 512 - m * k;
    c.fillStyle = "#000"; c.filter = blur ? `blur(${blur}px)` : "none";
    const r = (x0: number, y0: number, ww: number, hh: number) => c.fillRect(X(x0 - ww / 2), Y(y0 + hh), ww * k, hh * k);
    const hunch = kind === "pell" ? 0.08 : 0;
    // legs (a little apart when walking)
    r(-0.13 - w * 0.08, 0, 0.24, 0.62); r(0.13 + w * 0.08, 0, 0.24, 0.62);
    if (kind === "lady" || kind === "mom" || kind === "teacher") { c.beginPath(); c.moveTo(X(-0.38), Y(0.22)); c.lineTo(X(0.38), Y(0.22)); c.lineTo(X(0.26), Y(0.7)); c.lineTo(X(-0.26), Y(0.7)); c.fill(); }
    const wide = kind === "dad" ? 0.62 : 0.5, top = 1.2 - hunch;
    r(hunch, 0.6, wide, top - 0.6);
    const arm = (side: number, ang: number) => {
      c.save(); c.translate(X(side * (wide / 2 + 0.1) + hunch), Y(top - 0.05)); c.rotate(side * -ang);
      c.fillRect(-0.1 * k, 0, 0.2 * k, 0.62 * k); c.restore();
    };
    arm(1, a); arm(-1, b);
    // head (with a nose when it turns)
    const hx = hunch * 1.6, hy = top + 0.02;
    r(hx, hy, 0.52, 0.5);
    if (h !== 0) r(hx + Math.sign(h) * 0.3, hy + 0.16, 0.12, 0.1);
    if (kind === "mom" || kind === "teacher") r(hx, hy + 0.48, 0.28, 0.18);
    if (kind === "dad") { r(hx, hy + 0.48, 0.58, 0.1); r(hx + 0.18, hy + 0.47, 0.42, 0.05); }
    if (kind === "lady") { r(hx, hy + 0.48, 0.8, 0.06); r(hx, hy + 0.52, 0.46, 0.16); }
    if (kind === "pell") { c.fillRect(X(0.42), Y(0.9), 0.06 * k, 0.9 * k); }
    if (kind === "teacher") r(-0.4, 0.7, 0.3, 0.36);
  });
};
const silMat = new Map<string, THREE.MeshBasicMaterial>();
const mat = (tex: THREE.Texture, o: number) => {
  const key = `${tex.uuid}${q(o, 0.02)}`;
  let m = silMat.get(key);
  if (!m) { m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: o, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, color: "#000" }); silMat.set(key, m); }
  return m;
};
/** A shadow lying on the ground: feet at p, pointing along (dx, dz), `len` metres long. */
const Ground: React.FC<{ p: V3; dir?: [number, number]; len: number; kind?: Kind; pose?: Pose; o?: number; w?: number; blur?: number; tilt?: number }> = ({ p, dir = [0, 1], len, kind = "adult", pose = {}, o = 0.72, w = 1, blur = 3, tilt = 0 }) => {
  if (len <= 0.01 || o <= 0.01) return null;
  const yaw = Math.atan2(-dir[0], -dir[1]);
  return (
    <group position={[p[0], p[1] + 0.012, p[2]]} rotation={[tilt, 0, 0]}>
      <group rotation={[-PI / 2, 0, yaw]}>
        <group scale={[w, len / 1.75, 1]}><mesh position={[0, 1, 0]} material={mat(silTex(kind, pose, blur), o)}><planeGeometry args={[1, 2]} /></mesh></group>
      </group>
    </group>
  );
};
/** A shadow standing on a wall (the wall's plane faces +z after ry). */
const OnWall: React.FC<{ p: V3; ry?: number; s: number; kind?: Kind; pose?: Pose; o?: number }> = ({ p, ry = 0, s, kind = "kid", pose = {}, o = 0.85 }) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}><mesh position={[0, 1, 0]} material={mat(silTex(kind, pose, 4), o)}><planeGeometry args={[1, 2]} /></mesh></group>
);

/** A shadow that stands up on its own: black boxes, white eyes, a white mouth that opens when it talks. */
const INK = "#07080c";
const Shade: React.FC<{ p: V3; ry?: number; s?: number; kind?: Kind; eyes?: number; mouth?: number; headRy?: number; headRx?: number; armR?: number; lean?: number; walk?: number }> = ({ p, ry = 0, s = 1, kind = "adult", eyes = 0, mouth = 0, headRy = 0, headRx = 0, armR = 0, lean = 0, walk = 0 }) => {
  const hunch = kind === "pell" ? 0.35 : 0, wide = kind === "dad" ? 0.62 : 0.5;
  const skirt = kind === "lady" || kind === "mom" || kind === "teacher";
  return (
    <CastCtx.Provider value={false}><group position={p} rotation={[0, ry, 0]} scale={s * (kind === "kid" ? 0.92 : kind === "pell" ? 0.86 : 1)}>
      <group rotation={[lean + hunch * 0.3, 0, 0]}>
        <Box p={[-0.13, 0.3, walk * 0.1]} s={[0.24, 0.6, 0.24]} c={INK} /><Box p={[0.13, 0.3, -walk * 0.1]} s={[0.24, 0.6, 0.24]} c={INK} />
        {skirt ? <Box p={[0, 0.48, 0]} s={[0.62, 0.36, 0.4]} c={INK} /> : null}
        <Box p={[0, 0.9, 0]} s={[wide, 0.6, 0.3]} c={INK} />
        <Box p={[-(wide / 2 + 0.1), 0.92, 0]} s={[0.2, 0.6, 0.2]} c={INK} />
        <group position={[wide / 2 + 0.1, 1.15, 0]} rotation={[-armR, 0, 0]}><Box p={[0, -0.25, 0]} s={[0.2, 0.6, 0.2]} c={INK} /></group>
        {kind === "pell" ? <Box p={[0.46, 0.45, 0.25]} s={[0.06, 0.9, 0.06]} c={INK} r={[0.25, 0, 0]} /> : null}
        {kind === "teacher" ? <Box p={[-0.4, 0.75, 0.2]} s={[0.36, 0.44, 0.08]} c={INK} /> : null}
        <group position={[0, 1.46, 0]} rotation={[headRx, headRy, 0]}>
          <Box p={[0, 0, 0]} s={[0.52, 0.5, 0.5]} c={INK} />
          {kind === "mom" || kind === "teacher" ? <Box p={[0, 0.3, -0.12]} s={[0.26, 0.2, 0.24]} c={INK} /> : null}
          {kind === "dad" ? <><Box p={[0, 0.28, 0]} s={[0.56, 0.08, 0.54]} c={INK} /><Box p={[0, 0.26, 0.32]} s={[0.4, 0.04, 0.2]} c={INK} /></> : null}
          {kind === "lady" ? <><Box p={[0, 0.27, 0]} s={[0.8, 0.05, 0.8]} c={INK} /><Box p={[0, 0.36, 0]} s={[0.46, 0.16, 0.46]} c={INK} /></> : null}
          {eyes > 0.01 ? [-1, 1].map((k) => (
            <mesh key={k} position={[k * 0.12, 0.04, 0.252]}><planeGeometry args={[0.1, 0.07 * eyes]} /><meshBasicMaterial color={new THREE.Color(3, 3, 3.2)} toneMapped={false} /></mesh>
          )) : null}
          {mouth > 0.01 ? <mesh position={[0, -0.13, 0.252]}><planeGeometry args={[0.18, 0.02 + 0.08 * mouth]} /><meshBasicMaterial color={new THREE.Color(2.4, 2.4, 2.6)} toneMapped={false} /></mesh> : null}
        </group>
      </group>
      {eyes > 0.01 ? <pointLight position={[0, 1.5, 0.5]} intensity={0.25 * eyes} distance={1.2} color="#CFE0FF" /> : null}
    </group></CastCtx.Provider>
  );
};

// ------------------------------------------------------------------ props
const Flame: React.FC<{ p: V3; f: number; light?: number; seed?: string }> = ({ p, f, light = 1.6, seed = "c" }) => {
  const fl = 0.85 + 0.3 * random(`${seed}${f}`);
  return (
    <group position={p}>
      <Box p={[0, -0.09, 0]} s={[0.06, 0.16, 0.06]} c="#F4EEDC" shadow={false} />
      <mesh position={[0, 0.03, 0]} scale={[1, fl, 1]}><boxGeometry args={[0.035, 0.07, 0.035]} /><meshBasicMaterial color={new THREE.Color(4, 2.2, 0.7)} toneMapped={false} /></mesh>
      {light > 0 ? <pointLight position={[0, 0.12, 0]} intensity={light * fl} distance={7} decay={1.6} color="#FFB060" castShadow={false} /> : null}
    </group>
  );
};
const clockTex = (glow: boolean) => canvasTex(`clock${glow}`, 256, 256, (c) => {
  c.fillStyle = glow ? "#F2EEDC" : "#E8E2CC"; c.beginPath(); c.arc(128, 128, 120, 0, 2 * PI); c.fill();
  c.lineWidth = 10; c.strokeStyle = "#2A2420"; c.stroke();
  c.fillStyle = "#2A2420";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI; c.fillRect(128 + Math.sin(a) * 96 - 6, 128 - Math.cos(a) * 96 - 6, 12, 12); }
  c.fillRect(120, 40, 16, 92); c.fillRect(122, 60, 12, 72); c.beginPath(); c.arc(128, 128, 12, 0, 2 * PI); c.fill();
});
const Cake: React.FC<{ p: V3; f: number; lit: number }> = ({ p, f, lit }) => (
  <group position={p}>
    <Box p={[0, 0.1, 0]} s={[0.6, 0.2, 0.6]} c="#F6E8F0" />
    <Box p={[0, 0.21, 0]} s={[0.62, 0.03, 0.62]} c="#E85A8A" />
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * 2 * PI, x = Math.sin(a) * 0.22, z = Math.cos(a) * 0.22;
      return lit > 0 ? <Flame key={i} p={[x, 0.33, z]} f={f} light={i % 4 === 0 ? 0.5 * lit : 0} seed={`k${i}`} /> : <Box key={i} p={[x, 0.27, z]} s={[0.03, 0.1, 0.03]} c="#7AC8F4" />;
    })}
  </group>
);
const Bench: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 0.42, 0]} s={[1.6, 0.08, 0.5]} c="#7A5434" /><Box p={[0, 0.75, -0.22]} s={[1.6, 0.4, 0.06]} c="#7A5434" />
    {[-0.7, 0.7].map((x) => <Box key={x} p={[x, 0.2, 0]} s={[0.08, 0.4, 0.46]} c="#2A2A30" />)}
  </group>
);

// ------------------------------------------------------------------ the people of the town
type PersonProps = React.ComponentProps<typeof Person>;
const useCast = () => {
  const X = useTex();
  return useMemo(() => ({
    X,
    pj: pixelTex("pj", ["#3A5AA8", "#34529C"], 8, [1, 1], (x, y) => (x % 4 === 0 ? "#6A8AD8" : null)),
    pell: pixelTex("pell", ["#8A7A5A", "#7E6E50"], 8, [1, 1], (x, y) => (y % 3 === 0 ? "#6A5A40" : null)),
    lady: pixelTex("lady", ["#5A8AB8", "#5080AC"], 8),
    kidA: pixelTex("ka", ["#F4C83A", "#E8BC30"], 8), kidB: pixelTex("kb", ["#E85A6A", "#DC4E5E"], 8), kidC: pixelTex("kc", ["#5AC8E8", "#4EBCDC"], 8),
    teach: pixelTex("te", ["#6A5A8A", "#5E507E"], 8), grey: pixelTex("gr", ["#5A5A62", "#50505A"], 8),
  }), [X]);
};
type Cast = ReturnType<typeof useCast>;
const Hero: React.FC<{ C: Cast; p: V3; ry?: number; face?: PersonProps["face"]; candle?: boolean; f: number } & Partial<PersonProps>> = ({ C, p, ry = 0, face = "neutral", candle, f, ...rest }) => (
  <Person p={p} ry={ry} shirt={C.pj} pants={C.pj} face={face} hair="spiky" hairC="#3A2A1E" {...rest}
    held={candle ? <group rotation={[-(rest.armR ?? 0), 0, 0]}><Flame p={[0, 0.12, 0.02]} f={f} light={4.5} seed="h" /></group> : rest.held} />
);
/** Walk cycle from distance: legs swing while moving. */
const legs = (t: number, speed: number) => Math.sin(t * speed * 6) * 0.5;

// ------------------------------------------------------------------ lighting moods
type Mood = "morning" | "dusk" | "night" | "evening" | "dark" | "square";
const Lights: React.FC<{ mood: Mood }> = ({ mood }) => {
  const day = mood === "morning";
  const bg = { morning: "#F2C08A", dusk: "#3A2A58", night: "#16223E", evening: "#1A1420", dark: "#030406", square: "#1E3054" }[mood];
  const fog: [string, number, number] = { morning: ["#F4D0A0", 14, 46] as [string, number, number], dusk: ["#3A2A58", 8, 30] as [string, number, number], night: ["#16223E", 4, 22] as [string, number, number], evening: ["#1A1420", 10, 30] as [string, number, number], dark: ["#05070C", 8, 24] as [string, number, number], square: ["#1E3054", 3, 17] as [string, number, number] }[mood];
  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={fog} />
      {day ? <>
        <hemisphereLight args={["#FFE2B8", "#8A6A5A", 0.9]} />
        <directionalLight position={[-4, 4, -30]} intensity={2.6} color="#FFB070" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={30} shadow-camera-bottom={-30} shadow-camera-far={80} shadow-bias={-0.0004} />
      </> : null}
      {mood === "dusk" ? <hemisphereLight args={["#6A5AA8", "#2A2030", 0.6]} /> : null}
      {mood === "night" || mood === "square" ? <>
        <hemisphereLight args={["#3A5A9A", "#0A0A14", mood === "square" ? 0.55 : 0.5]} />
        <directionalLight position={[3, 10, -14]} intensity={0.9} color="#8AAAE8" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={25} shadow-camera-bottom={-25} shadow-camera-far={60} shadow-bias={-0.0004} />
      </> : null}
      {mood === "evening" ? <hemisphereLight args={["#E8B890", "#3A2A2A", 0.5]} /> : null}
      {mood === "dark" ? <hemisphereLight args={["#3A4A7A", "#0A0A12", 0.35]} /> : null}
    </>
  );
};
const Sky: React.FC<{ mood: Mood }> = ({ mood }) => mood === "morning" ? (
  <group>
    <mesh position={[-6, 4, -60]}><sphereGeometry args={[3.2, 20, 20]} /><meshBasicMaterial color={new THREE.Color(3, 2.2, 1.2)} toneMapped={false} fog={false} /></mesh>
  </group>
) : mood === "night" || mood === "square" ? (
  <group>
    <mesh position={[8, 16, -50]}><sphereGeometry args={[3, 20, 20]} /><meshBasicMaterial color={new THREE.Color(1.6, 1.7, 2)} toneMapped={false} fog={false} /></mesh>
    {Array.from({ length: 70 }, (_, i) => <mesh key={i} position={[(random(`sx${i}`) - 0.5) * 140, 8 + random(`sy${i}`) * 40, -60]}><planeGeometry args={[0.18, 0.18]} /><meshBasicMaterial color="#DDE6FF" fog={false} /></mesh>)}
  </group>
) : null;

// ------------------------------------------------------------------ sets
const LEFT = [2.2, -2.4, -7, -11.6, -16.2, -20.8, -25.4], RIGHT = [1.0, -3.6, -8.2, -12.8, -17.4, -22.0, -26.6];
const schoolSign = () => canvasTex("school", 512, 128, (c) => { c.fillStyle = "#F4E8C8"; c.fillRect(0, 0, 512, 128); c.fillStyle = "#2A3A6A"; c.font = "900 84px Arial Black, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SCHOOL", 256, 68); });

const Street: React.FC<{ t: number; f: number; C: Cast; mood: Mood; shot: number }> = ({ t, f, C, mood, shot }) => {
  const X = C.X;
  const day = mood === "morning";
  const night = mood === "night" ? 1 : mood === "dusk" ? 0.6 : 0;
  const windows = mood === "dusk" || (mood === "night" && t < T.out + 0.15) ? 1 : 0;
  const lampsOn = mood === "dusk";
  const sd: [number, number] = [0.12, 1]; // the morning sun is low behind the houses at the far end: shadows run at the camera
  const ending = t >= T.morning;
  return (
    <group>
      <Box p={[0, -0.05, -10]} s={[4, 0.1, 44]} c="#9A968E" map={X.cobble} />
      {[-1, 1].map((k) => <Box key={k} p={[k * 2.5, 0.0, -10]} s={[1, 0.12, 44]} c="#C8C0B0" />)}
      <Box p={[0, -0.1, -10]} s={[60, 0.1, 60]} c="#4A8A3A" map={X.grass} />
      {LEFT.map((z, i) => <House key={`l${i}`} x={-4.5} z={z} i={i} night={windows} />)}
      {RIGHT.map((z, i) => <House key={`r${i}`} x={4.5} z={z} i={i + 3} night={windows} sign={i === 3 ? schoolSign() : undefined} c={i === 3 ? "#E8C878" : undefined} />)}
      {[-6.0, -18.0].map((z) => <Lamp key={z} x={2.3} z={z} night={night} dark={!lampsOn} />)}
      {[-11.0, -23.0].map((z) => <Lamp key={z} x={-2.3} z={z} night={night} dark={!lampsOn} />)}
      <Tree p={[-6.5, 0, -5]} T={X} h={3} /><Tree p={[6.6, 0, -6]} T={X} h={2.6} /><Tree p={[6.6, 0, -15]} T={X} h={3.2} />
      <Bench p={[-2.4, 0, -8.6]} ry={PI / 2} />
      {/* Morning: the kids and their long shadows, Mr Pell on his porch, the lady on the bench, people checking */}
      {day && !ending ? <>
        {shot <= 2 && [[-0.7, 0.2, C.kidA, 5.5], [0.4, -0.6, C.kidB, 5.0], [1.2, 0.6, C.kidC, 6.2]].map(([x, z, sh, len], i) => {
          const run = (t - T.long) * 0.9 * (shot <= 2 ? 1 : 0);
          const zz = (z as number) - run;
          return <group key={i}>
            <Person p={[x as number, 0, zz]} ry={PI} s={0.72} shirt={sh as THREE.Texture} pants={X.heroPants} face="happy" hair={i === 1 ? "sis" : "cap"} hairC={i === 2 ? "#C8282E" : "#3A2A1E"} legSwing={shot <= 2 ? legs(t, 1.4) : 0} armR={shot <= 2 ? -legs(t, 1.4) * 0.6 : 0} armL={shot <= 2 ? legs(t, 1.4) * 0.6 : 0} />
            <Ground p={[x as number, 0, zz]} dir={sd} len={len as number} kind="kid" pose={{ walk: Math.abs(legs(t, 1.4)) }} />
          </group>;
        })}
        {/* Mr Pell */}
        <group>
          {(() => {
            const wave = t >= T.waves ? Math.sin((t - T.waves) * 7) : 0;
            const late = t >= T.waves + 0.45 ? Math.sin((t - T.waves - 0.45) * 7) : 0;
            return <>
              <Person p={[-2.6, 0, -2.4]} ry={PI / 2 + 0.3} s={0.86} shirt={C.pell} pants={X.dadPants} face={t >= T.waves ? "happy" : "neutral"} hair="bald" lean={0.12} beard={0.12}
                armR={t >= T.waves ? 2.7 : 0} armRz={t >= T.waves ? 0.3 + wave * 0.25 : 0} headRx={t >= T.waves ? 0.45 : 0}
                heldL={<Box p={[0, -0.4, 0.1]} s={[0.05, 0.9, 0.05]} c="#5A3A22" />} />
              <Ground p={[-2.55, 0, -2.4]} dir={[0.35, 1]} len={0.55} kind="pell" pose={{ armR: t >= T.waves + 0.45 ? 2.6 + late * 0.25 : 0 }} o={0.8} w={0.9} />
            </>;
          })()}
        </group>
        {/* the lady on the bench whose shadow is going */}
        {t < T.so ? <>
          <Person p={[-2.4, 0.06, -8.6]} ry={PI / 2} s={0.9} shirt={C.lady} pants={C.lady} face={t >= T.disappears ? "sad" : "neutral"} hair="gran" sit skirt />
          <Ground p={[-2.1, 0, -8.6]} dir={sd} len={2.8 * (1 - ramp(t, T.disappears + 0.4, T.so - 0.1))} kind="lady" o={0.7} />
        </> : <>
          <Box p={[-2.3, 0.53, -8.6]} s={[0.3, 0.12, 0.3]} c="#5A8AB8" /><Box p={[-2.3, 0.62, -8.6]} s={[0.2, 0.08, 0.2]} c="#5A8AB8" />
          <Box p={[-2.55, 0.52, -8.2]} s={[0.3, 0.1, 0.2]} c="#8A4A3A" />
        </>}
        {/* everybody checks their shadow */}
        {t >= T.checks ? [[-1.2, -3.2, C.teach, 3.2, "mom"], [0.9, -4.6, C.grey, 3.4, "dad"], [-0.4, -6.4, C.kidC, 4.4, "kid"], [1.4, -12.4, C.kidA, 4.6, "kid"], [-1.0, -10.2, C.lady, 3.0, "lady"]].map(([x, z, sh, len, k], i) => (
          <group key={`c${i}`}>
            <Person p={[x as number, 0, z as number]} ry={PI - 0.4 + i * 0.3} s={k === "kid" ? 0.72 : 1} shirt={sh as THREE.Texture} pants={X.dadPants} face="neutral" hair={k === "mom" ? "mom" : k === "dad" ? "dad" : k === "lady" ? "gran" : "short"} headRx={0.55} skirt={k === "mom" || k === "lady"} />
            <Ground p={[x as number, 0, z as number]} dir={sd} len={len as number} kind={k as Kind} />
          </group>
        )) : null}
      </> : null}
      {/* dusk: a man checks under the streetlight */}
      {mood === "dusk" ? <>
        <Person p={[2.7, 0, -17.2]} ry={-0.4} shirt={C.grey} pants={X.dadPants} face="neutral" hair="dad" headRx={0.6} />
        {[0, 1, 2].map((k) => <Ground key={k} p={[2.7, 0, -17.2]} dir={[[0.2, 1], [-0.9, 0.4], [0.9, 0.3]][k] as [number, number]} len={[2.2, 1.4, 1.2][k]} o={[0.7, 0.35, 0.3][k]} />)}
        <mesh position={[2.3, 0.02, -18]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[1.6, 24]} /><meshBasicMaterial color="#FFC870" transparent opacity={0.18} depthWrite={false} /></mesh>
      </> : null}
      {/* night: out of the front door, down the dark street after the shadow */}
      {mood === "night" && t >= T.front ? (() => {
        if (t < T.street) {
          const k = ease(ramp(t, T.front + 0.2, T.street));
          const hp = lerp3([-3.2, 0, 2.2], [-2.2, 0, 1.0], k);
          return <>
            <Box p={[-3.0, 1.0, 2.2 - 0.45]} s={[0.06, 2.0, 0.9]} c="#4A3020" r={[0, -1.2, 0]} />
            <Box p={[-3.02, 1.0, 2.2]} s={[0.02, 2.0, 0.9]} c="#000" />
            <Hero C={C} p={hp} ry={PI * 0.75} face="shock" candle armR={1.1} f={f} legSwing={legs(t, 1)} />
            <Ground p={[-1.4 + k * 0.8, 0, 0.0 - k * 2.0]} dir={[0.3, -1]} len={1.7} kind="kid" pose={{ walk: Math.abs(legs(t + 0.3, 1.2)) }} o={0.9} blur={1} />
          </>;
        }
        const k = (t - T.street) / 3;
        return <>
          <Hero C={C} p={[0.4, 0, 0.6 - k * 3]} ry={PI} candle armR={1.1} f={f} legSwing={legs(t, 1)} />
          <Ground p={[0.2, 0, -3.5 - k * 5]} dir={[0, -1]} len={1.7} kind="kid" pose={{ walk: Math.abs(legs(t + 0.3, 1.5)) }} o={0.92} blur={1} />
        </>;
      })() : null}
      {/* night, power out: two windows still glowing, then everything goes */}
      {mood === "night" && t < T.front ? <Hero C={C} p={[-3.0, 0, 3.6]} ry={-0.6} face="shock" f={f} /> : null}
      {/* the morning after: half a shadow, and yesterday's outline */}
      {ending ? <>
        <Hero C={C} p={[2.4, 0.06, 0]} ry={0.25} face={t >= T.half ? "shock" : "sad"} headRx={0.5} f={f} />
        <Ground p={[2.4, 0.06, 0]} dir={sd} len={1.4} kind="kid" o={0.8} />
        {t >= T.half + 0.3 ? <Ground p={[2.4, 0.06, 0]} dir={sd} len={2.8} kind="kid" o={0.25 * ease(ramp(t, T.half + 0.3, T.half + 0.9))} blur={6} /> : null}
      </> : null}
    </group>
  );
};

const Home: React.FC<{ t: number; f: number; C: Cast }> = ({ t, f, C }) => {
  const X = C.X;
  const dinner = t < T.rule, cake = t >= T.sixteen;
  return (
    <group>
      <Box p={[0, -0.05, 0]} s={[8, 0.1, 8]} map={X.plank} />
      <Box p={[0, 1.6, -3.5]} s={[8, 3.2, 0.1]} map={X.wallMint} />
      <Box p={[-3.6, 1.6, 0]} s={[0.1, 3.2, 8]} map={X.wallMint} />
      <Box p={[1.8, 1.7, -3.44]} s={[1.2, 1.0, 0.04]} c="#1A2A4A" em="#0A1428" emI={0.6} />
      {/* table and lamp */}
      <Box p={[0, 0.72, -0.4]} s={[2.0, 0.08, 1.2]} map={X.darkwood} />
      {[[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.1], [0.9, 0.1]].map(([x, z], i) => <Box key={i} p={[x, 0.36, z]} s={[0.1, 0.72, 0.1]} map={X.darkwood} />)}
      <Box p={[0, 2.6, -0.4]} s={[0.5, 0.25, 0.5]} c="#E8C890" em="#FFC870" emI={dinner ? 1.2 : 0.4} />
      <pointLight position={[0, 2.3, -0.4]} intensity={dinner ? 7 : 3} distance={8} color="#FFC890" />
      {/* the wall clock: midnight */}
      <Panel p={[-1.8, 2.3, -3.43]} s={[0.8, 0.8]} map={clockTex(false)} />
      {t >= T.never && t < T.sixteen ? <pointLight position={[-1.8, 2.3, -3.0]} intensity={2.5} distance={2.5} color="#FF3030" /> : null}
      {dinner ? <>
        {/* everyone glances down at their shadow under the lamp */}
        <Person p={[-1.1, 0.0, -0.4]} ry={PI / 2} shirt={X.dad} pants={X.dadPants} face="neutral" hair="dad" sit headRx={0.5} />
        <Person p={[1.1, 0.0, -0.4]} ry={-PI / 2} shirt={X.mom} pants={X.momPants} face="neutral" hair="mom" sit headRx={0.5} />
        <Person p={[0, 0.0, 0.6]} ry={PI} s={0.9} shirt={C.pj} pants={C.pj} face="neutral" hair="spiky" hairC="#3A2A1E" sit headRx={0.5} />
        {[[-1.1, 0, -0.4, -1, 0], [1.1, 0, -0.4, 1, 0], [0, 0, 0.6, 0, 1]].map(([x, y, z, dx, dz], i) => <Ground key={i} p={[x, y, z]} dir={[dx, dz]} len={1.2} o={0.55} kind={i === 1 ? "mom" : i === 0 ? "dad" : "kid"} />)}
        <Box p={[-0.5, 0.79, -0.4]} s={[0.3, 0.05, 0.3]} c="#F4F4F0" /><Box p={[0.5, 0.79, -0.4]} s={[0.3, 0.05, 0.3]} c="#F4F4F0" /><Box p={[0, 0.79, 0.0]} s={[0.3, 0.05, 0.3]} c="#F4F4F0" />
      </> : <>
        {/* the rule: mom and dad, serious */}
        <Person p={[-0.5, 0, -1.4]} shirt={X.dad} pants={X.dadPants} face="neutral" hair="dad" />
        <Person p={[0.5, 0, -1.3]} shirt={X.mom} pants={X.momPants} face="neutral" hair="mom" armR={t >= T.never ? 1.4 : 0.2} />
        {cake ? <Cake p={[0, 0.76, -0.4]} f={f} lit={1} /> : null}
      </>}
    </group>
  );
};

const Room: React.FC<{ t: number; f: number; C: Cast }> = ({ t, f, C }) => {
  const X = C.X;
  const candle = t >= T.candle + 0.35;
  const raise = t >= T.raised + 0.3 ? ease(ramp(t, T.raised + 0.3, T.raised + 0.8)) : 0;
  const turn = ease(ramp(t, T.head - 0.1, T.head + 0.5));
  const slide = ramp(t, T.slid + 0.2, T.stairs - 0.2);
  return (
    <group>
      <Box p={[0, -0.05, 0]} s={[5, 0.1, 6]} map={X.plank} />
      <Box p={[0, 1.5, -2.55]} s={[5, 3, 0.1]} c="#B8C2D4" />
      <Box p={[-2.55, 1.5, 0]} s={[0.1, 3, 6]} c="#B8C2D4" />
      {/* right wall with the door */}
      <Box p={[2.55, 1.5, -1.8]} s={[0.1, 3, 1.6]} c="#B8C2D4" /><Box p={[2.55, 1.5, 1.6]} s={[0.1, 3, 3.2]} c="#B8C2D4" /><Box p={[2.55, 2.55, -0.5]} s={[0.1, 0.9, 1.0]} c="#B8C2D4" />
      <Box p={[2.62, 1.05, -0.5]} s={[0.02, 2.1, 1.0]} c="#000" shadow={false} />
      <Box p={[2.5 - 0.4 * (t >= T.door ? 1 : 0), 1.05, -0.95 + (t >= T.door ? 0.4 : 0)]} s={[0.06, 2.1, 0.9]} c="#5A3A22" r={[0, t >= T.door ? -1.1 : 0, 0]} />
      {/* window with the moon behind clouds, bed */}
      <Box p={[-2.48, 1.8, -0.4]} s={[0.04, 1.0, 0.9]} c="#0A1428" em="#1A2A50" emI={0.5} />
      <Box p={[-1.7, 0.3, 1.0]} s={[1.4, 0.6, 2.2]} c="#4A5A8A" /><Box p={[-1.7, 0.65, 0.2]} s={[1.0, 0.16, 0.5]} c="#E8E8F0" />
      <Box p={[0.25, 0.35, 1.3]} s={[0.4, 0.7, 0.4]} map={X.darkwood} />
      {candle ? <Flame p={[0.25, 0.86, 1.3]} f={f} light={7} /> : <Box p={[0.25, 0.79, 1.3]} s={[0.06, 0.16, 0.06]} c="#F4EEDC" />}
      {t < T.candle + 0.35 ? <Box p={[0.4, 0.71, 1.25]} s={[0.12, 0.02, 0.06]} c="#C8503A" r={[0, 0.4, 0]} /> : null}
      <Hero C={C} p={[-0.2, 0, 0.3]} ry={PI} face={t >= T.didnt ? "shock" : "neutral"} armR={raise * 2.7} f={f} />
      {/* the shadow on the wall: it doesn't raise its hand; it turns its head; it slides away */}
      {candle && slide < 0.55 ? <OnWall p={[-1.3 + slide * 4.0, 0.0, -2.49]} s={1.45} kind="kid" pose={{ head: turn }} o={0.88 * (1 - ramp(slide, 0.3, 0.55))} /> : null}
      {slide > 0.25 ? <Ground p={[-1.0 + slide * 3.4, 0, -2.2 + slide * 1.7]} dir={[0.85, 0.5]} len={1.8} kind="kid" pose={{ walk: Math.abs(legs(t, 1.5)) }} o={0.9 * (1 - ramp(slide, 0.88, 1))} blur={1} /> : null}
      <hemisphereLight args={["#2A3A6A", "#05050A", candle ? 0.15 : 0.3]} />
    </group>
  );
};

const Stairs: React.FC<{ t: number; f: number; C: Cast }> = ({ t, f, C }) => {
  const X = C.X;
  const yAt = (z: number) => (z >= 1 ? 3 : z <= -3 ? 0 : 3 - Math.ceil((1 - z) / 0.4) * 0.3);
  const a = Math.atan2(3, 4);
  const u = ramp(t, T.stairs, T.followed); // the shadow slides down
  const hz = t < T.parents ? 1.6 - ease(ramp(t, T.followed, T.parents)) * 1.6 : -3.4;
  return (
    <group>
      <Box p={[0, 2.95, 3]} s={[2, 0.1, 4]} map={X.plank} />
      {Array.from({ length: 9 }, (_, i) => { const top = 3 - (i + 1) * 0.3; return <Box key={i} p={[0, top / 2, 0.8 - i * 0.4]} s={[2, top, 0.4]} map={X.plank} />; })}
      <Box p={[0, -0.05, -4]} s={[12, 0.1, 6]} map={X.plank} />
      <Box p={[-1.05, 2, 0]} s={[0.1, 6, 10]} c="#6A6A80" />
      <Box p={[1.05, 3, 2.5]} s={[0.1, 4, 3]} c="#6A6A80" /><pointLight position={[0.5, 2.2, -3.5]} intensity={2} distance={8} color="#7A9AE8" /><pointLight position={[-0.6, 4.2, 0.4]} intensity={5} distance={9} color="#8AA8F0" /><pointLight position={[5, 2.6, -3]} intensity={2.5} distance={6} color="#7A9AE8" />
      <Box p={[3, 1.6, -6.2]} s={[10, 3.2, 0.1]} c="#5A5A70" />
      {/* the parents' room: asleep, and no shadows on the wall behind them */}
      <Box p={[6.3, 1.6, -3]} s={[0.1, 3.2, 6]} c="#6A6A80" />
      <Box p={[5.4, 0.3, -3]} s={[1.6, 0.6, 2.2]} c="#7A4A5A" /><Box p={[5.4, 0.62, -3]} s={[1.5, 0.1, 2.1]} c="#B87A8A" /><Box p={[5.12, 0.74, -3]} s={[0.95, 0.2, 2.0]} c="#C88A9A" />
      <Box p={[6.0, 0.75, -3]} s={[0.4, 0.2, 1.8]} c="#E8E8F0" />
      {[[-3.45, "mom"], [-2.55, "dad"]].map(([z, h]) => (
        <group key={h as string} position={[5.85, 0.85, z as number]} rotation={[0, -PI / 2, 0]}><group rotation={[-PI / 2, 0, 0]}><Head face="sleep" hair={h as "mom" | "dad"} /></group></group>
      ))}
      <Box p={[3.4, 1.6, -4.6]} s={[0.2, 3.2, 2.6]} c="#6A6A80" /><Box p={[3.4, 1.6, -1.4]} s={[0.2, 3.2, 1.6]} c="#6A6A80" />
      {(() => { const zz = 1.6 - u * 5.4, on = zz < 1 && zz > -3; return <Ground p={[0, on ? 3.02 - (1 - zz) * 0.75 : zz >= 1 ? 3 : 0, zz]} dir={[0, -1]} len={1.7} kind="kid" o={0.92 * (1 - ramp(u, 0.92, 1))} blur={1} tilt={on ? -a : 0} />; })()}
      {t >= T.followed ? <Hero C={C} p={[t < T.parents ? 0.1 : 2.0, t < T.parents ? yAt(hz) : 0, t < T.parents ? hz : -3.2]} ry={t < T.parents ? PI : PI / 2} face="shock" candle armR={1.1} f={f} legSwing={legs(t, 0.8)} /> : null}
      <hemisphereLight args={["#2A3A6A", "#05050A", 0.1]} />
    </group>
  );
};

const Square: React.FC<{ t: number; f: number; C: Cast }> = ({ t, f, C }) => {
  const X = C.X;
  const hook = t < T.long;
  const turn = hook ? 1 : ease(ramp(t, T.lookAt - 0.25, T.lookAt + 0.35));
  const eyes = hook ? 1 : ramp(t, T.lookAt + 0.15, T.lookAt + 0.4);
  const whisper = t >= T.whisper && t < T.allAtOnce;
  const crowd = useMemo(() => {
    const out: { x: number; z: number; ry: number; s: number; kind: Kind }[] = [];
    let i = 0;
    while (out.length < 64 && i < 400) {
      const x = (random(`cx${i}`) - 0.5) * 10, z = -1.4 - random(`cz${i}`) * 5.2; i++;
      if (Math.abs(x) < 2.2 && z > -2.2) continue;
      if (out.some((o) => Math.hypot(o.x - x, o.z - z) < 0.7)) continue;
      const kinds: Kind[] = ["adult", "adult", "kid", "lady", "mom", "dad", "adult"];
      out.push({ x, z, ry: PI + (random(`cr${i}`) - 0.5) * 1.2, s: 0.9 + random(`cs${i}`) * 0.2, kind: kinds[Math.floor(random(`ck${i}`) * kinds.length)] });
    }
    return out;
  }, []);
  const named: { x: number; z: number; kind: Kind; ry: number }[] = [
    { x: -1.5, z: -0.6, kind: "pell", ry: 1.25 }, { x: -0.4, z: -1.2, kind: "teacher", ry: -1.1 },
    { x: 0.6, z: -0.9, kind: "mom", ry: 1.0 }, { x: 1.5, z: -0.9, kind: "dad", ry: -1.0 }];
  const step = ease(ramp(t, T.stepped + 0.2, T.goHome - 0.2));
  // the shadow speaks with the narrator's words for line 17
  const talking = W.some((w) => w.who === "shadow" && t >= w.s && t <= w.e);
  const mouth = talking ? 0.5 + 0.5 * Math.abs(Math.sin(t * 22)) : 0;
  return (
    <group>
      <Box p={[0, -0.05, -4]} s={[40, 0.1, 40]} c="#7A7A84" map={X.cobble} />
      {/* clock tower */}
      <Box p={[0, 4.5, -7]} s={[2.6, 9, 2.6]} map={X.brick} c="#8A8A9A" />
      <Box p={[0, 9.1, -7]} s={[3.0, 0.3, 3.0]} c="#3A3A44" />
      <mesh position={[0, 10.3, -7]} rotation={[0, PI / 4, 0]}><coneGeometry args={[2.1, 2.2, 4]} /><meshStandardMaterial color="#2A2A34" /></mesh>
      <Panel p={[0, 7.4, -5.68]} s={[1.9, 1.9]} map={clockTex(true)} glow={1.3} />
      <pointLight position={[0, 7.4, -4.8]} intensity={4} distance={7} color="#E8EEFF" />
      {/* dark houses around the square, a dark lamp and a dead tree */}
      {[-6, -2.5, 2.5, 6].map((z, i) => <House key={`a${i}`} x={-7.5} z={z - 4} i={i} night={0} />)}
      {[-6, -2.5, 2.5, 6].map((z, i) => <House key={`b${i}`} x={7.5} z={z - 4} i={i + 2} night={0} />)}
      <Lamp x={-3.2} z={1.6} night={0} dark /><Lamp x={3.2} z={1.6} night={0} dark />
      {/* the crowd */}
      {crowd.map((c, i) => {
        const ry = c.ry + (0 - c.ry) * turn + (whisper ? Math.sin(t * 3 + i) * 0.05 : 0);
        return <Shade key={i} p={[c.x, 0, c.z]} ry={ry} s={c.s} kind={c.kind} eyes={eyes} headRy={whisper ? (random(`wh${i}`) - 0.5) * 0.8 : 0} />;
      })}
      {named.map((n, i) => <Shade key={`n${i}`} p={[n.x, 0, n.z]} ry={n.ry * (1 - turn)} kind={n.kind} eyes={eyes} headRy={whisper ? -n.ry * 0.3 : 0} />)}
      {/* your own shadow, front and centre; it steps out and talks */}
      <Shade p={[0, 0, -0.4 + step * 1.8]} ry={hook ? 0 : PI * (1 - turn)} kind="kid" eyes={Math.max(eyes, t >= T.stepped ? 1 : 0)} mouth={mouth} walk={t >= T.stepped && step < 1 ? legs(t, 1) : 0} />
      {/* you, at the edge of the square with a candle */}
      {!hook ? <Hero C={C} p={[-1.1, 0, 3.4]} ry={PI + 0.1} face={t >= T.lookAt ? "shock" : "shock"} candle armR={1.1} f={f} /> : null}
      {/* low fog banks */}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[(i - 2.5) * 3.2, 0.25, -2 - (i % 3) * 1.6]} rotation={[-PI / 2, 0, 0]}>
          <planeGeometry args={[6, 3]} /><meshBasicMaterial color="#8AA0C8" transparent opacity={0.05} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

// ------------------------------------------------------------------ the scene
const moodOf = (set: Set, t: number): Mood => {
  if (set === "square") return "square";
  if (set === "room" || set === "stairs") return "dark";
  if (set === "home") return "evening";
  if (t >= T.morning) return "morning";
  if (t >= T.power) return "night";
  if (t >= T.streetlight && t < T.rule) return "dusk";
  return "morning";
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame(), { fps, width, height } = useVideoConfig(), t = f / fps;
  const C = useCast();
  let i = 0; for (let k = 0; k < SHOTS.length; k++) if (SHOTS[k].from <= t + 1e-6) i = k;
  const sh = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].from : TOTAL;
  const k = Easing((t - sh.from) / Math.max(0.1, end - sh.from));
  const ox = OX[sh.set];
  let pos = lerp3(sh.pos[0], sh.pos[1], k), look = lerp3(sh.look[0], sh.look[1], k);
  // a shake on impacts (seeded), a slow breathing drift otherwise
  const sk = (sh.shake ?? 0) * Math.max(0, 1 - (t - sh.from) / 0.6);
  const dx = (random(`sx${f}`) - 0.5) * sk * 0.12 + Math.sin(t * 0.9) * 0.01, dy = (random(`sy${f}`) - 0.5) * sk * 0.12 + Math.sin(t * 1.3) * 0.008;
  pos = [pos[0] - ox + dx, pos[1] + dy, pos[2]];
  look = [look[0] - ox, look[1], look[2]];
  const mood = moodOf(sh.set, t);
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: mood === "morning" ? 1.0 : 1.25 }}>
      <CameraRig pos={pos} look={look} fov={sh.fov} />
      <Lights mood={mood} />
      <Sky mood={mood} />
      {sh.set === "street" ? <Street t={t} f={f} C={C} mood={mood} shot={i} /> : null}
      {sh.set === "home" ? <Home t={t} f={f} C={C} /> : null}
      {sh.set === "room" ? <Room t={t} f={f} C={C} /> : null}
      {sh.set === "stairs" ? <Stairs t={t} f={f} C={C} /> : null}
      {sh.set === "square" ? <Square t={t} f={f} C={C} /> : null}
    </ThreeCanvas>
  );
};
const Easing = (x: number) => { const c = clamp(x); return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };
