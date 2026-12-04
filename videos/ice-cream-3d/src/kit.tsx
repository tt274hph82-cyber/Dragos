import React, { useMemo, useState, useEffect } from "react";
import * as THREE from "three";
import { random, Easing, staticFile, delayRender, continueRender } from "remotion";
import EYES from "./pirate-eyes.json";

/**
 * 3D kit for the ice-cream Short: toon silhouettes in 3D (solid black bodies, big white eyes with pupils, white brows,
 * white mouths with teeth lines, hands with fingers, a glowing rim outline in the scene's light colour, colour only on
 * gear), sky domes, glow sprites, seeded particles, procedural textures and the pirate's PNG cut-outs as planes.
 * Everything is a pure function of time (seconds) passed in from useCurrentFrame(); nothing uses a clock.
 */
export type V3 = [number, number, number];
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const eo = (x: number) => Easing.out(Easing.cubic)(clamp(x));
export const eio = (x: number) => Easing.inOut(Easing.cubic)(clamp(x));
export const back = (x: number) => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const INK = "#0A0A0F", FOLD = "#2C2C38";

// ---------------------------------------------------------------- textures
export const noiseTex = (seed: string, cols: string[], n = 64, rep: [number, number] = [1, 1], fn?: (x: number, y: number, r: number) => string | null) => {
  const d = new Uint8Array(n * n * 4);
  const rgb = cols.map((h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
  for (let i = 0; i < n * n; i++) {
    const x = i % n, y = (i / n) | 0, r = random(`${seed}${i}`);
    const o = fn?.(x, y, r);
    const c = o ? [parseInt(o.slice(1, 3), 16), parseInt(o.slice(3, 5), 16), parseInt(o.slice(5, 7), 16)] : rgb[Math.floor(r * rgb.length)];
    d.set([c[0], c[1], c[2], 255], i * 4);
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
};
let _glow: THREE.DataTexture | null = null;
export const glowTex = () => {
  if (_glow) return _glow;
  const n = 64, d = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { const x = (i % n) / (n - 1) * 2 - 1, y = ((i / n) | 0) / (n - 1) * 2 - 1, r = Math.min(1, Math.hypot(x, y)); const a = Math.pow(1 - r, 2.2); d.set([255, 255, 255, Math.round(a * 255)], i * 4); }
  _glow = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); _glow.magFilter = THREE.LinearFilter; _glow.needsUpdate = true; return _glow;
};
/** A canvas texture with drawn text/graphics (ledgers, patents, maps, signs). */
export const useCanvasTex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, deps: unknown[] = []) =>
  useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const c = cv.getContext("2d")!; draw(c);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
/** PNG textures are loaded once, before the 3D canvas mounts (ThreeCanvas only redraws when the frame changes). */
export const PNG: Record<string, THREE.Texture> = {};
export const usePngPreload = (paths: string[]) => {
  const [ready, setReady] = useState(() => paths.every((p) => PNG[p]));
  const [h] = useState(() => (ready ? null : delayRender("pngs")));
  useEffect(() => {
    if (ready) return;
    Promise.all(paths.map((p) => new Promise<void>((res) => new THREE.TextureLoader().load(staticFile(p), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; PNG[p] = t; res(); }, undefined, () => res()))))
      .then(() => { setReady(true); if (h !== null) continueRender(h); });
  }, [ready, h, paths]);
  return ready;
};
// ---------------------------------------------------------------- environment
/** Gradient sky dome (top, horizon, bottom colours). */
export const Sky: React.FC<{ top: string; mid: string; low?: string; r?: number }> = ({ top, mid, low, r = 90 }) => {
  const u = useMemo(() => ({ top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, low: { value: new THREE.Color(low ?? mid) } }), [top, mid, low]);
  return (
    <mesh scale={r} renderOrder={-10}>
      <sphereGeometry args={[1, 32, 16]} />
      <shaderMaterial side={THREE.BackSide} depthWrite={false} fog={false} uniforms={u}
        vertexShader="varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }"
        fragmentShader="uniform vec3 top; uniform vec3 mid; uniform vec3 low; varying vec3 vP; void main(){ float h=vP.y; vec3 c = h>0.0 ? mix(mid, top, pow(clamp(h*1.6,0.0,1.0),0.7)) : mix(mid, low, clamp(-h*4.0,0.0,1.0)); gl_FragColor=vec4(c,1.0); }" />
    </mesh>
  );
};
export const Glow: React.FC<{ p: V3; s: number; c: string; o?: number }> = ({ p, s, c, o = 1 }) => (
  <sprite position={p} scale={[s, s, s]} renderOrder={5}>
    <spriteMaterial map={glowTex()} color={c} opacity={o} transparent depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
  </sprite>
);
/** Seeded particles; pos(i, rnd) returns the position at the current time. */
export const Particles: React.FC<{ n: number; seed: string; pos: (i: number, r: (k: string) => number) => V3; size?: number; c: string; o?: number; add?: boolean }> = ({ n, seed, pos, size = 0.05, c, o = 1, add = true }) => {
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const v = pos(i, (k) => random(`${seed}${k}${i}`)); arr[i * 3] = v[0]; arr[i * 3 + 1] = v[1]; arr[i * 3 + 2] = v[2]; }
  return (
    <points key={arr[0]}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[arr, 3]} /></bufferGeometry>
      <pointsMaterial map={glowTex()} size={size} color={c} transparent opacity={o} depthWrite={false} blending={add ? THREE.AdditiveBlending : THREE.NormalBlending} sizeAttenuation />
    </points>
  );
};
export const Stars: React.FC<{ n?: number; seed?: string; T: number; r?: number }> = ({ n = 400, seed = "st", T, r = 80 }) => (
  <Particles n={n} seed={seed} size={0.9} c="#DDE8FF" o={0.9} pos={(i, R) => { const a = R("a") * Math.PI * 2, b = 0.08 + R("b") * 1.4; const tw = 0.85 + 0.15 * Math.sin(T * 3 + i); return [Math.cos(a) * Math.cos(b) * r * tw, Math.sin(b) * r, Math.sin(a) * Math.cos(b) * r * tw]; }} />
);
/** Standard light rig: hemisphere fill, a key light with shadows, an optional coloured back light (rim). */
export const Lights: React.FC<{ sky: string; ground: string; hemi?: number; key?: string; keyI?: number; keyP?: V3; back?: string; backI?: number; backP?: V3; shadowR?: number }> = ({ sky, ground, hemi = 1, key = "#FFFFFF", keyI = 2.5, keyP = [5, 8, 4], back, backI = 3, backP = [-4, 4, -6], shadowR = 8 }) => (
  <>
    <hemisphereLight args={[sky, ground, hemi]} />
    <directionalLight position={keyP} intensity={keyI} color={key} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.02}
      shadow-camera-left={-shadowR} shadow-camera-right={shadowR} shadow-camera-top={shadowR} shadow-camera-bottom={-shadowR} shadow-camera-near={0.5} shadow-camera-far={40} />
    {back ? <directionalLight position={backP} intensity={backI} color={back} /> : null}
  </>
);

// ---------------------------------------------------------------- toon parts
/** A mesh plus its rim outline (the same shape, a little bigger, back faces only, in the rim colour). */
export const Ink: React.FC<{ g: React.ReactNode; p?: V3; r?: V3; s?: V3 | number; rim?: string; ow?: number; c?: string; rough?: number; shadow?: boolean }> = ({ g, p, r, s = 1, rim, ow = 0.07, c = INK, rough = 0.55, shadow = true }) => {
  const sc: V3 = typeof s === "number" ? [s, s, s] : s;
  return (
    <group position={p} rotation={r} scale={sc}>
      <mesh castShadow={shadow}>{g}<meshStandardMaterial color={c} roughness={rough} metalness={0.05} /></mesh>
      {rim ? <mesh scale={1 + ow}>{g}<meshBasicMaterial color={rim} side={THREE.BackSide} transparent opacity={0.95} fog={false} /></mesh> : null}
    </group>
  );
};
export const Gear: React.FC<{ g: React.ReactNode; p?: V3; r?: V3; s?: V3 | number; c: string; rough?: number; metal?: number; em?: string; emI?: number }> = ({ g, p, r, s = 1, c, rough = 0.5, metal = 0, em, emI = 0.6 }) => (
  <mesh position={p} rotation={r} scale={typeof s === "number" ? [s, s, s] : s} castShadow receiveShadow>{g}<meshStandardMaterial color={c} roughness={rough} metalness={metal} emissive={em ?? "#000"} emissiveIntensity={em ? emI : 0} /></mesh>
);

export type Face = "neutral" | "happy" | "laugh" | "grin" | "worried" | "shock" | "scared" | "sad" | "angry" | "disgust" | "talk" | "smug" | "sleep" | "yum";
export type Pose = "stand" | "talk" | "raise" | "point" | "shrug" | "hold" | "eat" | "cheer" | "run" | "carry" | "crank" | "sit" | "pour" | "thumbs" | "lantern" | "roll";
export type Kind = "robe" | "toga" | "tunic" | "dress" | "coat" | "modern" | "lab";
export type Hat = "none" | "turban" | "wreath" | "crown" | "tricorn" | "bonnet" | "chef" | "goggles" | "straw" | "cap" | "velvet" | "boater" | "wig" | "paper";

const mouthShape = (face: Face, open: number) => {
  const s = new THREE.Shape();
  const w = face === "smug" ? 0.07 : 0.085;
  if (face === "shock" || face === "scared" || (face === "talk" && open > 0.2) || face === "laugh" || face === "yum") {
    const h = face === "laugh" ? 0.07 : face === "yum" ? 0.04 : face === "talk" ? 0.025 + open * 0.045 : 0.075;
    const ww = face === "shock" ? 0.05 : face === "scared" ? 0.075 : w;
    if (face === "laugh" || face === "yum") { s.moveTo(-ww, 0); s.quadraticCurveTo(0, 0.012, ww, 0); s.quadraticCurveTo(0, -h * 1.6, -ww, 0); }
    else s.absellipse(0, -h / 2, ww, h / 2, 0, Math.PI * 2, false, 0);
  } else if (face === "happy" || face === "grin" || face === "smug") {
    const h = face === "grin" ? 0.05 : 0.035;
    s.moveTo(-w, 0.012); s.quadraticCurveTo(0, -h * 1.2, w, face === "smug" ? 0.03 : 0.012); s.quadraticCurveTo(0, -h * 0.4, -w, 0.012);
  } else if (face === "sad" || face === "worried" || face === "disgust" || face === "angry") {
    const k = face === "worried" ? 0.012 : 0.03;
    s.moveTo(-w, -0.03); s.quadraticCurveTo(0, -0.03 + k * 1.6, w, -0.03); s.quadraticCurveTo(0, -0.03 + k * 0.7, -w, -0.03);
  } else { s.moveTo(-w * 0.7, -0.008); s.lineTo(w * 0.7, -0.008); s.lineTo(w * 0.7, 0.008); s.lineTo(-w * 0.7, 0.008); }
  return new THREE.ShapeGeometry(s, 12);
};
const BROWS: Record<Face, [number, number]> = { neutral: [0, 0], happy: [0.1, 0.01], laugh: [0.15, 0.02], grin: [-0.05, 0], worried: [-0.35, 0.02], shock: [0.1, 0.035], scared: [-0.4, 0.035], sad: [-0.35, 0], angry: [0.45, -0.012], disgust: [0.35, -0.01], talk: [0.05, 0.01], smug: [0.2, -0.005], sleep: [0, -0.01], yum: [0.12, 0.02] };

export const blinkAt = (T: number, seed: string) => { const per = 2.6 + random(`${seed}b`) * 2.2, ph = random(`${seed}o`) * per; const d = (T + ph) % per; return d < 0.13 ? Math.sin((d / 0.13) * Math.PI) : 0; };

const Head: React.FC<{ face: Face; look: [number, number]; T: number; seed: string; rim?: string; hair?: string; hat: Hat; talk: boolean }> = ({ face, look, T, seed, rim, hair = "short", hat, talk }) => {
  const bl = face === "sleep" ? 1 : face === "laugh" || face === "yum" ? 0.85 : blinkAt(T, seed);
  const open = talk ? Math.abs(Math.sin(T * 13 + random(seed) * 9)) * (0.5 + 0.5 * Math.abs(Math.sin(T * 5.3))) : 0;
  const mf = talk && face === "neutral" ? "talk" : face;
  const mouth = useMemo(() => mouthShape(mf, open), [mf, Math.round(open * 6)]);
  const [ba, by] = BROWS[face];
  const wide = face === "shock" || face === "scared" ? 1.25 : 1;
  return (
    <group>
      <Ink g={<sphereGeometry args={[0.21, 32, 24]} />} s={[1, 1.02, 0.95]} rim={rim} ow={0.06} />
      {/* ears */}
      {[-1, 1].map((k) => <Ink key={k} g={<sphereGeometry args={[0.05, 12, 10]} />} p={[k * 0.205, -0.01, 0]} s={[0.5, 1, 0.8]} />)}
      {/* hair shapes */}
      {hair === "bun" ? <Ink g={<sphereGeometry args={[0.09, 16, 12]} />} p={[0, 0.17, -0.12]} rim={rim} /> : null}
      {hair === "beard" ? <Ink g={<sphereGeometry args={[0.16, 20, 14]} />} p={[0, -0.15, 0.07]} s={[1, 0.85, 0.7]} rim={rim} /> : null}
      {hair === "long" ? <Ink g={<capsuleGeometry args={[0.2, 0.22, 6, 16]} />} p={[0, -0.06, -0.06]} s={[1.08, 1, 0.8]} rim={rim} /> : null}
      {/* eyes */}
      {[-1, 1].map((k) => (
        <group key={k} position={[k * 0.078, 0.035, 0.178]} rotation={[0, k * 0.28, 0]}>
          <mesh scale={[1, Math.max(0.06, (1 - bl) * wide), 0.42]}>
            <sphereGeometry args={[0.062, 20, 14]} /><meshStandardMaterial color="#FFFFFF" roughness={0.3} emissive="#FFFFFF" emissiveIntensity={0.35} />
          </mesh>
          {bl < 0.6 ? <mesh position={[look[0] * 0.026, look[1] * 0.022, 0.024]} scale={[1, 1, 0.4]}>
            <sphereGeometry args={[face === "shock" || face === "scared" ? 0.022 : 0.03, 14, 10]} /><meshBasicMaterial color="#050507" />
          </mesh> : null}
          {/* brow */}
          <mesh position={[0, 0.088 + by + (wide - 1) * 0.05, 0.012]} rotation={[0, 0, k * -ba]}>
            <boxGeometry args={[0.085, 0.016, 0.02]} /><meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}
      {/* mouth with teeth lines */}
      <group position={[0, -0.095, 0.196]} rotation={[-0.12, 0, 0]}>
        <mesh geometry={mouth}><meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.3} side={THREE.DoubleSide} /></mesh>
        {mf !== "neutral" && mf !== "sleep" ? [-0.03, 0, 0.03].map((x) => <mesh key={x} position={[x, -0.01, 0.002]}><boxGeometry args={[0.005, 0.05, 0.002]} /><meshBasicMaterial color="#0A0A0F" /></mesh>) : null}
        {mf === "shock" || mf === "scared" || mf === "laugh" || (mf === "talk" && open > 0.2) ? <mesh position={[0, -0.003, 0.0015]}><boxGeometry args={[0.16, 0.005, 0.002]} /><meshBasicMaterial color="#0A0A0F" /></mesh> : null}
      </group>
      <HatMesh hat={hat} T={T} />
    </group>
  );
};

const HatMesh: React.FC<{ hat: Hat; T: number }> = ({ hat, T }) => {
  switch (hat) {
    case "turban": return <group position={[0, 0.13, -0.01]}>
      <Gear g={<torusGeometry args={[0.17, 0.075, 12, 28]} />} r={[Math.PI / 2, 0, 0]} c="#E8E2D4" rough={0.8} />
      <Gear g={<sphereGeometry args={[0.17, 20, 14]} />} p={[0, 0.06, 0]} s={[1, 0.7, 1]} c="#2A8A8A" rough={0.8} />
      <Gear g={<sphereGeometry args={[0.03, 10, 8]} />} p={[0, 0.02, 0.23]} c="#E84A5A" em="#E84A5A" emI={0.5} metal={0.4} /></group>;
    case "wreath": return <group position={[0, 0.1, 0]} rotation={[0.15, 0, 0]}>
      <Gear g={<torusGeometry args={[0.2, 0.014, 8, 32]} />} r={[Math.PI / 2, 0, 0]} c="#D8A830" metal={0.8} rough={0.3} em="#7A5A10" />
      {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <Gear key={i} g={<sphereGeometry args={[0.035, 8, 6]} />} p={[Math.cos(a) * 0.2, 0.012, Math.sin(a) * 0.2]} r={[0, -a, 0.6]} s={[1.6, 0.35, 0.8]} c="#E8C040" metal={0.8} rough={0.3} em="#8A6A10" />; })}</group>;
    case "crown": return <group position={[0, 0.17, 0]}>
      <Gear g={<cylinderGeometry args={[0.17, 0.16, 0.09, 24, 1, true]} />} c="#F2C030" metal={0.9} rough={0.25} em="#8A6A00" />
      {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2; return <Gear key={i} g={<coneGeometry args={[0.035, 0.09, 4]} />} p={[Math.cos(a) * 0.16, 0.08, Math.sin(a) * 0.16]} c="#F2C030" metal={0.9} rough={0.25} em="#8A6A00" />; })}
      <Gear g={<sphereGeometry args={[0.025, 10, 8]} />} p={[0, 0, 0.17]} c="#E02030" em="#FF2040" emI={1} /></group>;
    case "tricorn": return <group position={[0, 0.15, 0]}>
      <Gear g={<cylinderGeometry args={[0.3, 0.3, 0.03, 3]} />} r={[0, Math.PI / 6 + Math.PI, 0]} c="#1A1A24" rough={0.7} />
      <Gear g={<sphereGeometry args={[0.17, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />} c="#1A1A24" rough={0.7} />
      <Gear g={<torusGeometry args={[0.2, 0.01, 6, 3]} />} p={[0, 0.02, 0]} r={[Math.PI / 2, 0, Math.PI / 6]} c="#D8B040" metal={0.7} /></group>;
    case "wig": return <group position={[0, 0.03, -0.03]}>
      <Gear g={<sphereGeometry args={[0.225, 24, 16, 0, Math.PI * 2, 0, Math.PI / 1.9]} />} c="#EDEBE6" rough={0.9} />
      {[-1, 1].map((k) => <Gear key={k} g={<cylinderGeometry args={[0.045, 0.045, 0.12, 14]} />} p={[k * 0.2, -0.04, 0]} r={[Math.PI / 2, 0, 0]} c="#E4E2DC" rough={0.9} />)}
      <Gear g={<boxGeometry args={[0.07, 0.07, 0.02]} />} p={[0, -0.12, -0.2]} c="#1A1A24" /></group>;
    case "bonnet": return <group position={[0, 0.04, -0.02]}>
      <Gear g={<sphereGeometry args={[0.24, 24, 16, 0, Math.PI * 2, 0, Math.PI / 1.7]} />} r={[-0.35, 0, 0]} c="#F0E6CC" rough={0.85} />
      <Gear g={<torusGeometry args={[0.235, 0.025, 8, 32, Math.PI]} />} p={[0, 0, 0.05]} r={[0.2, 0, 0]} c="#E8D8B0" rough={0.85} />
      {[-1, 1].map((k) => <Gear key={k} g={<boxGeometry args={[0.02, 0.2, 0.02]} />} p={[k * 0.12, -0.25, 0.1]} r={[0, 0, k * 0.3]} c="#C84A5A" />)}</group>;
    case "chef": return <group position={[0, 0.2, 0]}>
      <Gear g={<cylinderGeometry args={[0.16, 0.16, 0.14, 24]} />} c="#F6F6F2" rough={0.9} />
      <Gear g={<sphereGeometry args={[0.19, 20, 14]} />} p={[0, 0.13, 0]} s={[1, 0.7, 1]} c="#F6F6F2" rough={0.9} /></group>;
    case "paper": return <group position={[0, 0.2, 0]}><Gear g={<boxGeometry args={[0.36, 0.1, 0.18]} />} c="#F6F6F2" rough={0.9} /><Gear g={<boxGeometry args={[0.37, 0.02, 0.19]} />} p={[0, -0.03, 0]} c="#D83A4A" /></group>;
    case "boater": return <group position={[0, 0.17, 0]} rotation={[-0.08, 0, 0.06]}>
      <Gear g={<cylinderGeometry args={[0.32, 0.32, 0.02, 32]} />} c="#E8C878" rough={0.9} />
      <Gear g={<cylinderGeometry args={[0.17, 0.18, 0.11, 28]} />} p={[0, 0.06, 0]} c="#E8C878" rough={0.9} />
      <Gear g={<cylinderGeometry args={[0.181, 0.181, 0.035, 28]} />} p={[0, 0.03, 0]} c="#C8323A" /></group>;
    case "straw": return <group position={[0, 0.16, 0]}><Gear g={<coneGeometry args={[0.42, 0.2, 32]} />} p={[0, 0.06, 0]} c="#D8B060" rough={0.95} /></group>;
    case "cap": return <group position={[0, 0.12, 0]}><Gear g={<sphereGeometry args={[0.215, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />} c="#3A5AB8" /><Gear g={<boxGeometry args={[0.22, 0.015, 0.14]} />} p={[0, 0, 0.24]} c="#3A5AB8" /></group>;
    case "velvet": return <group position={[0, 0.14, 0]}><Gear g={<sphereGeometry args={[0.22, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />} s={[1.15, 0.8, 1.15]} c="#9A1A2A" rough={0.6} /><Gear g={<torusGeometry args={[0.215, 0.025, 8, 28]} />} r={[Math.PI / 2, 0, 0]} c="#C8A040" metal={0.6} /><Gear g={<coneGeometry args={[0.02, 0.22, 6]} />} p={[0.12, 0.12, -0.05]} r={[0, 0, -0.6]} c="#F0F0F0" /></group>;
    case "goggles": return <group position={[0, 0.1, 0.12]}>
      <Gear g={<torusGeometry args={[0.215, 0.018, 8, 32]} />} p={[0, 0, -0.12]} r={[Math.PI / 2 - 0.2, 0, 0]} c="#3A2A1A" />
      {[-1, 1].map((k) => <group key={k} position={[k * 0.075, 0.03, 0.07]}><Gear g={<cylinderGeometry args={[0.055, 0.055, 0.04, 20]} />} r={[Math.PI / 2, 0, 0]} c="#B8862A" metal={0.9} rough={0.3} /><Gear g={<circleGeometry args={[0.045, 20]} />} p={[0, 0, 0.021]} c="#8AD8FF" em="#5AC8FF" emI={0.8 + 0.2 * Math.sin(T * 4)} metal={0.5} rough={0.1} /></group>)}</group>;
    default: return null;
  }
};

/** Hand with four fingers and a thumb; curl 0 = open, 1 = fist. */
export const Hand: React.FC<{ rim?: string; curl?: number; thumbUp?: boolean; pointing?: boolean }> = ({ rim, curl = 0.4, thumbUp, pointing }) => (
  <group>
    <Ink g={<sphereGeometry args={[0.055, 14, 10]} />} s={[1, 1.1, 0.6]} rim={rim} ow={0.1} />
    {[-0.032, -0.011, 0.011, 0.032].map((x, i) => {
      const c = pointing && i === 1 ? 0 : thumbUp ? 1 : curl;
      return <group key={i} position={[x, -0.045, 0]} rotation={[c * 1.6, 0, 0]}><Ink g={<capsuleGeometry args={[0.012, 0.05 - Math.abs(x) * 0.4, 4, 8]} />} p={[0, -0.03, 0]} rim={rim} ow={0.2} /></group>;
    })}
    <group position={[0.05, -0.01, 0.01]} rotation={thumbUp ? [0, 0, Math.PI - 0.2] : [0.3, 0, 0.7]}><Ink g={<capsuleGeometry args={[0.014, 0.04, 4, 8]} />} p={[0, -0.03, 0]} rim={rim} ow={0.2} /></group>
  </group>
);

type ArmP = [number, number, number]; // shoulder forward pitch, shoulder out (roll), elbow bend
const POSES: Record<Pose, { r: ArmP; l: ArmP }> = {
  stand: { r: [0.05, 0.12, 0.15], l: [0.05, 0.12, 0.15] },
  talk: { r: [0.7, 0.2, 1.1], l: [0.2, 0.15, 0.4] },
  raise: { r: [2.9, 0.2, 0.2], l: [0.05, 0.12, 0.2] },
  point: { r: [1.5, 0.15, 0.05], l: [0.05, 0.12, 0.2] },
  shrug: { r: [0.3, 0.7, 1.6], l: [0.3, 0.7, 1.6] },
  hold: { r: [0.6, 0.15, 1.2], l: [0.6, 0.15, 1.2] },
  eat: { r: [0.9, 0.1, 2.2], l: [0.7, 0.2, 1.2] },
  cheer: { r: [2.8, 0.45, 0.3], l: [2.8, 0.45, 0.3] },
  run: { r: [0.8, 0.1, 1.4], l: [-0.6, 0.1, 1.2] },
  carry: { r: [1.2, 0.05, 0.6], l: [1.2, 0.05, 0.6] },
  crank: { r: [1.0, 0.1, 0.9], l: [0.6, 0.2, 1.2] },
  sit: { r: [0.6, 0.1, 1.0], l: [0.6, 0.1, 1.0] },
  pour: { r: [1.6, 0.1, 0.8], l: [0.6, 0.2, 1.2] },
  thumbs: { r: [0.8, 0.2, 1.5], l: [0.05, 0.12, 0.2] },
  lantern: { r: [0.5, 0.15, 0.6], l: [0.05, 0.12, 0.2] },
  roll: { r: [1.0, 0.05, 1.3], l: [1.0, 0.05, 1.3] },
};
const Arm: React.FC<{ side: 1 | -1; a: ArmP; rim?: string; hold?: React.ReactNode; hand?: { curl?: number; thumbUp?: boolean; pointing?: boolean } }> = ({ side, a, rim, hold, hand }) => (
  <group position={[side * 0.25, 1.3, 0]} rotation={[-a[0], 0, side * a[1]]}>
    <Ink g={<sphereGeometry args={[0.07, 14, 10]} />} rim={rim} ow={0.1} />
    <Ink g={<capsuleGeometry args={[0.055, 0.24, 6, 12]} />} p={[0, -0.15, 0]} rim={rim} ow={0.12} />
    <group position={[0, -0.3, 0]} rotation={[-a[2], 0, 0]}>
      <Ink g={<capsuleGeometry args={[0.048, 0.22, 6, 12]} />} p={[0, -0.13, 0]} rim={rim} ow={0.12} />
      <group position={[0, -0.3, 0]} rotation={[0, side * 0.2, 0]}>
        <Hand rim={rim} {...hand} />
        {hold ? <group position={[0, -0.07, 0.04]}>{hold}</group> : null}
      </group>
    </group>
  </group>
);

export type ToonProps = {
  p?: V3; ry?: number; s?: number; T: number; seed?: string; pose?: Pose; face?: Face; kind?: Kind; hat?: Hat; hair?: string;
  look?: [number, number]; rim?: string; talk?: boolean; hold?: React.ReactNode; holdL?: React.ReactNode; lean?: number; headTurn?: number; pose2?: Pose; mix?: number;
};
/** A black toon silhouette person (about 1.85 units tall), feet at p. */
export const Toon: React.FC<ToonProps> = ({ p = [0, 0, 0], ry = 0, s = 1, T, seed = "a", pose = "stand", face = "neutral", kind = "tunic", hat = "none", hair = "short", look = [0, 0], rim, talk = false, hold, holdL, lean = 0, headTurn = 0, pose2, mix = 0 }) => {
  const P = POSES[pose], P2 = pose2 ? POSES[pose2] : P;
  const am = (a: ArmP, b: ArmP): ArmP => [lerp(a[0], b[0], mix), lerp(a[1], b[1], mix), lerp(a[2], b[2], mix)];
  let r = am(P.r, P2.r), l = am(P.l, P2.l);
  const br = Math.sin(T * 2.2 + random(seed) * 6) * 0.012;
  const running = pose === "run";
  const ph = T * 9;
  if (running) { r = [Math.sin(ph) * 0.9, 0.1, 1.4]; l = [-Math.sin(ph) * 0.9, 0.1, 1.4]; }
  if (pose === "crank") r = [1.0 + Math.sin(T * 8) * 0.35, 0.1, 0.9 + Math.cos(T * 8) * 0.35];
  if (talk && pose === "talk") r = [0.7 + Math.sin(T * 4) * 0.15, 0.2, 1.1 + Math.sin(T * 5.5) * 0.2];
  const legs = kind !== "robe" && kind !== "dress" && kind !== "toga";
  const sit = pose === "sit";
  const bob = running ? Math.abs(Math.sin(ph)) * 0.06 : 0;
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, ry, 0]} scale={s}>
      {/* contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01 - bob, 0]}><circleGeometry args={[0.38, 24]} /><meshBasicMaterial color="#000" transparent opacity={0.35} depthWrite={false} /></mesh>
      <group rotation={[lean + (running ? 0.18 : 0), 0, 0]} position={[0, sit ? -0.42 : 0, 0]}>
        {/* legs */}
        {legs || sit ? [-1, 1].map((k) => {
          const sw = running ? Math.sin(ph + (k > 0 ? 0 : Math.PI)) * 0.8 : 0;
          return <group key={k} position={[k * 0.1, 0.8, 0]} rotation={[sit ? -1.5 : sw, 0, 0]}>
            <Ink g={<capsuleGeometry args={[0.075, 0.32, 6, 12]} />} p={[0, -0.2, 0]} rim={rim} ow={0.1} />
            <group position={[0, -0.4, 0]} rotation={[sit ? 1.5 : running ? Math.max(0, -sw) * 1.4 : 0, 0, 0]}>
              <Ink g={<capsuleGeometry args={[0.065, 0.3, 6, 12]} />} p={[0, -0.18, 0]} rim={rim} ow={0.1} />
              <Ink g={<sphereGeometry args={[0.08, 14, 10]} />} p={[0, -0.38, 0.05]} s={[0.9, 0.55, 1.5]} rim={rim} ow={0.1} />
            </group>
          </group>;
        }) : null}
        {/* skirts and robes */}
        {!legs && !sit ? <>
          <Ink g={<cylinderGeometry args={[0.2, kind === "dress" ? 0.4 : 0.3, 0.85, 28, 1]} />} p={[0, 0.48, 0]} rim={rim} ow={0.05} />
          {[-1, 1].map((k) => <Ink key={k} g={<sphereGeometry args={[0.08, 12, 10]} />} p={[k * 0.1, 0.04, 0.12]} s={[0.9, 0.55, 1.5]} />)}
          {[-0.12, 0, 0.12].map((x, i) => <mesh key={i} position={[x, 0.45, (kind === "dress" ? 0.29 : 0.24) - Math.abs(x) * 0.2]} rotation={[0.12, 0, x * 0.5]}><boxGeometry args={[0.012, 0.6, 0.01]} /><meshStandardMaterial color={FOLD} /></mesh>)}
        </> : null}
        {/* torso */}
        <group position={[0, 1.12 + br, 0]}>
          <Ink g={<capsuleGeometry args={[0.2, 0.3, 8, 20]} />} s={[1.12, 1, 0.78]} rim={rim} ow={0.05} />
          {/* fold lines: collar, belt, sash */}
          <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.12, 0.79, 1]}><torusGeometry args={[0.205, 0.012, 6, 32]} /><meshStandardMaterial color={FOLD} /></mesh>
          <mesh position={[0, 0.2, 0.02]} rotation={[Math.PI / 2 + 0.3, 0, 0]} scale={[0.6, 0.5, 1]}><torusGeometry args={[0.2, 0.012, 6, 24, Math.PI]} /><meshStandardMaterial color={FOLD} /></mesh>
          {kind === "toga" || kind === "robe" ? <mesh position={[0, 0.02, 0.0]} rotation={[0, 0, 0.7]} scale={[1, 1, 0.8]}><torusGeometry args={[0.22, 0.014, 6, 32]} /><meshStandardMaterial color={FOLD} /></mesh> : null}
          {kind === "coat" || kind === "lab" ? [-1, 1].map((k) => <mesh key={k} position={[k * 0.06, 0, 0.16]} rotation={[0.1, 0, k * 0.15]}><boxGeometry args={[0.012, 0.42, 0.01]} /><meshStandardMaterial color={kind === "lab" ? "#E8E8EE" : FOLD} /></mesh>) : null}
          {kind === "lab" ? <Gear g={<boxGeometry args={[0.5, 0.06, 0.4]} />} p={[0, -0.2, 0]} c="#E8E8EE" rough={0.8} /> : null}
          {kind === "modern" ? [0.08, 0.02, -0.04].map((y) => <mesh key={y} position={[0.02, y, 0.158]}><boxGeometry args={[0.014, 0.014, 0.01]} /><meshStandardMaterial color={FOLD} /></mesh>) : null}
        </group>
        {/* neck + head */}
        <Ink g={<cylinderGeometry args={[0.06, 0.07, 0.12, 12]} />} p={[0, 1.42 + br, 0]} />
        <group position={[0, 1.62 + br, 0.01]} rotation={[0.04 + (talk ? Math.sin(T * 6) * 0.03 : 0), headTurn, 0]}>
          <Head face={face} look={look} T={T} seed={seed} rim={rim} hair={hair} hat={hat} talk={talk} />
        </group>
        {/* arms */}
        <Arm side={1} a={r} rim={rim} hold={hold} hand={{ curl: hold ? 0.8 : 0.4, thumbUp: pose === "thumbs", pointing: pose === "point" }} />
        <Arm side={-1} a={l} rim={rim} hold={holdL} hand={{ curl: holdL ? 0.8 : 0.4 }} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------- the pirate host (his PNG cut-outs, free eye blinks only)
type PEye = { w: number; h: number; eye: { x: number; y: number; rx: number; ry: number; skin: string } };
export const Pirate: React.FC<{ pose: keyof typeof EYES; p: V3; h: number; T: number; ry?: number; glow?: string }> = ({ pose, p, h, T, ry = 0, glow = "#FFD23F" }) => {
  const tex = PNG[`pirate/${pose}.png`];
  const e = (EYES as Record<string, PEye>)[pose];
  const w = (h * e.w) / e.h;
  const b = blinkAt(T + 1.3, "pir");
  const breathe = 1 + Math.sin(T * 2.1) * 0.008;
  if (!tex) return null;
  const ex = (e.eye.x - 0.5) * w, ey = (0.5 - e.eye.y) * h;
  return (
    <group position={p} rotation={[0, ry, Math.sin(T * 1.3) * 0.01]} scale={[breathe, breathe, 1]}>
      <Glow p={[0, 0, -0.2]} s={h * 1.6} c={glow} o={0.18} />
      <mesh position={[0.03 * h, -0.02 * h, -0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} color="#000" transparent opacity={0.35} depthWrite={false} /></mesh>
      <mesh><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} transparent alphaTest={0.3} toneMapped={false} /></mesh>
      {b > 0 ? <group position={[ex, ey + (1 - b) * e.eye.ry * h, 0.002]}>
        <mesh scale={[e.eye.rx * w * 1.5, e.eye.ry * h * 1.6 * b + 0.001, 1]}><circleGeometry args={[1, 24]} /><meshBasicMaterial color={e.eye.skin} toneMapped={false} /></mesh>
        {b > 0.8 ? <mesh position={[0, -e.eye.ry * h * 0.6, 0.001]}><planeGeometry args={[e.eye.rx * w * 2.4, h * 0.006]} /><meshBasicMaterial color="#2A1208" /></mesh> : null}
      </group> : null}
    </group>
  );
};
