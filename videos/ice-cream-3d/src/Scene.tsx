import React, { useLayoutEffect } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SHOTS, END, V3 } from "./story";
import { eio, lerp, usePngPreload } from "./kit";
const PNGS = ["think", "smug", "yell", "thumbs", "point"].map((p) => `pirate/${p}.png`);
import { Desert, IceHouse, Parlour, Persia, Cafe, Rome, Mountain, Library, SetProps } from "./sets-a";
import { China, Sea, MapTable, Lab, Palace, Dining, Kitchen, Street, ConeSpot, Fair, Recap, Aisle, Boardwalk } from "./sets-b";

const SETS: Record<string, React.FC<SetProps>> = { desert: Desert, icehouse: IceHouse, parlour: Parlour, persia: Persia, cafe: Cafe, rome: Rome, mountain: Mountain, library: Library,
  china: China, sea: Sea, map: MapTable, lab: Lab, palace: Palace, dining: Dining, kitchen: Kitchen, street: Street, cone: ConeSpot, fair: Fair, recap: Recap, aisle: Aisle, boardwalk: Boardwalk };

export const shotAt = (T: number) => { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (SHOTS[k].at <= T + 1e-4) i = k; return i; };
const mix = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

/** Camera: eased move across the shot, a snap-zoom punch on the cut, a light handheld sway, a shake on impacts. */
const Rig: React.FC<{ T: number; i: number }> = ({ T, i }) => {
  const { camera } = useThree();
  const sh = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].at : END, t = T - sh.at, k = eio(t / (end - sh.at));
  useLayoutEffect(() => {
    const p = mix(sh.pos[0], sh.pos[1], k), l = mix(sh.look[0], sh.look[1], k);
    const sw = 0.012, sh2 = (sh.shake ?? 0) * Math.exp(-t * 5) * 0.06;
    camera.position.set(p[0] + Math.sin(T * 0.9) * sw + Math.sin(T * 37) * sh2, p[1] + Math.sin(T * 1.3 + 1) * sw + Math.cos(T * 41) * sh2, p[2]);
    camera.up.set(0, 1, 0);
    camera.lookAt(new THREE.Vector3(l[0], l[1], l[2]));
    camera.rotateZ(Math.sin(T * 0.7) * 0.006 + (i % 2 ? 1 : -1) * 0.012 * Math.exp(-t * 6));
    const pc = camera as THREE.PerspectiveCamera;
    pc.fov = sh.fov * (1 + 0.1 * Math.exp(-t * 9)); pc.near = 0.03; pc.far = 400; pc.updateProjectionMatrix();
  }, [camera, T, i, k, t, sh]);
  return null;
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const T = frame / fps, i = shotAt(T), sh = SHOTS[i];
  const Set = SETS[sh.set];
  const ready = usePngPreload(PNGS);
  if (!ready) return null;
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, preserveDrawingBuffer: true }} camera={{ fov: sh.fov, near: 0.03, far: 400, position: [0, 2, 5] }}>
      <Rig T={T} i={i} />
      <Set key={sh.set} T={T} t={T - sh.at} v={sh.v ?? ""} />
    </ThreeCanvas>
  );
};
