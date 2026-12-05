// Deterministic physics for the rig test: everything is integrated from t = 0 (or its start time) with a fixed step,
// so any frame renders the same on any machine. Units: px, s. Plain TS (no React) so scripts can read event times.

export const FLOOR = 1300;
export const G = 2600;
const DT = 1 / 240;

export const LAMP = { px: 540, py: 200, len: 400 };
export const BOOK0 = { t: 8.72, x: 556, y: 1040, vx: -40, vy: -1560, w: -500 };
export const CHAIR0 = { t: 9.45, x: 655, pivot: 46, w: 1.72 };
export const JAR0 = { tTip: 9.1, tFall: 9.28, x: 980, vx: -95 };

export type World = {
  lamp: number; lampW: number;
  book: null | { x: number; y: number; a: number; air: boolean };
  chair: number; chairDx: number;
  ev: { t: number; kind: string; x: number; y: number; v: number }[];
};

let cache: { n: number; w: World } | null = null;

/** Lamp, thrown book and tipping chair, integrated together up to time t. */
export const world = (t: number): World => {
  const n = Math.round(t / DT);
  if (cache && cache.n === n) return cache.w;
  let th = 0.035, om = 0;
  let bk: null | { x: number; y: number; vx: number; vy: number; a: number; w: number; hit: boolean; rest: boolean; landed: number } = null;
  let ch = 0, cw = 0, chOn = false, chRest = false;
  const ev: World['ev'] = [];
  for (let i = 0; i < n; i++) {
    const tt = i * DT;
    // lamp: damped pendulum on its chain, a draft keeps it alive
    const aL = -(G / LAMP.len) * Math.sin(th) - 0.35 * om + 0.04 * Math.sin(tt * 1.3);
    om += aL * DT; th += om * DT;
    // book
    if (!bk && tt >= BOOK0.t) bk = { x: BOOK0.x, y: BOOK0.y, vx: BOOK0.vx, vy: BOOK0.vy, a: -80, w: BOOK0.w, hit: false, rest: false, landed: 0 };
    if (bk && !bk.rest) {
      bk.vy += G * DT; bk.x += bk.vx * DT; bk.y += bk.vy * DT; bk.a += bk.w * DT;
      const cx = LAMP.px + Math.sin(th) * (LAMP.len + 20), cy = LAMP.py + Math.cos(th) * (LAMP.len + 20);
      if (!bk.hit && Math.hypot(bk.x - cx, bk.y - cy) < 62) {
        bk.hit = true; ev.push({ t: tt, kind: 'lamp', x: cx, y: cy, v: Math.abs(bk.vy) });
        om += -0.0011 * Math.abs(bk.vy) - 0.4; // the shade is knocked up and to the left
        bk.vy = 0.25 * Math.abs(bk.vy); bk.vx = -300; bk.w = 820;
      }
      const ground = FLOOR - 17;
      if (bk.y > ground && bk.vy > 0) {
        bk.y = ground;
        if (bk.vy > 160) { ev.push({ t: tt, kind: 'book', x: bk.x, y: ground, v: bk.vy }); bk.vy = -0.3 * bk.vy; bk.vx *= 0.6; bk.w = 0.35 * bk.w - 0.4 * bk.vx; bk.landed++; }
        else bk.vy = 0;
      }
      if (bk.landed > 0 && bk.y >= ground - 0.5) {
        // sliding on the boards: friction, and the book rolls flat
        bk.vx *= Math.exp(-5.5 * DT);
        const flat = Math.round(bk.a / 180) * 180;
        bk.w += (-260 * (bk.a - flat) - 22 * bk.w) * DT;
        if (Math.abs(bk.vx) < 4 && Math.abs(bk.vy) < 1 && Math.abs(bk.a - flat) < 0.5 && Math.abs(bk.w) < 5) { bk.rest = true; bk.a = flat; }
      }
    }
    // chair: kicked back when he jumps up, an inverted pendulum about the back foot
    if (!chOn && tt >= CHAIR0.t) { chOn = true; cw = CHAIR0.w; }
    if (chOn && !chRest) {
      const eq = 0.34; // centre of mass sits left of the back foot
      cw += (G / 140) * Math.sin(ch - eq) * DT * 0.9 - 0.2 * cw * DT; ch += cw * DT;
      if (ch < 0) { ch = 0; ev.push({ t: tt, kind: 'chairFront', x: CHAIR0.x, y: FLOOR, v: Math.abs(cw) }); cw = -0.3 * cw; }
      const down = Math.PI / 2 + 0.03;
      if (ch > down) { ev.push({ t: tt, kind: 'chair', x: CHAIR0.x + 200, y: FLOOR, v: 260 * Math.abs(cw) }); ch = down; cw = -0.28 * cw; if (Math.abs(cw) < 0.35) { chRest = true; cw = 0; } }
    }
  }
  const w: World = {
    lamp: th, lampW: om,
    book: bk ? { x: bk.x, y: bk.y, a: bk.a, air: !bk.rest && bk.y < FLOOR - 18 } : null,
    chair: ch, chairDx: chOn ? 30 * (1 - Math.exp(-(t - CHAIR0.t) * 12)) : 0,
    ev,
  };
  cache = { n, w };
  return w;
};

/** Jar knocked off the top shelf: tips over the edge, falls, shatters. */
export const jarFall = (t: number, baseY: number, h: number) => {
  if (t < JAR0.tTip) return { phase: 'shelf' as const, x: JAR0.x, y: baseY - h / 2, a: 0 };
  if (t < JAR0.tFall) { const k = (t - JAR0.tTip) / (JAR0.tFall - JAR0.tTip); return { phase: 'tip' as const, x: JAR0.x - 10 * k, y: baseY - h / 2 + 4 * k * k, a: -28 * k * k }; }
  const d = t - JAR0.tFall, y0 = baseY - h / 2;
  const y = y0 + 0.5 * G * d * d, land = FLOOR - 22;
  const tLand = JAR0.tFall + Math.sqrt((2 * (land - y0)) / G);
  if (y < land) return { phase: 'fall' as const, x: JAR0.x - 10 + JAR0.vx * d, y, a: -28 - 260 * d, tLand };
  return { phase: 'broken' as const, x: JAR0.x - 10 + JAR0.vx * (tLand - JAR0.tFall), y: FLOOR, a: 0, tLand };
};

/** One glass shard or droplet after the shatter: flies, bounces once or twice, slides to a stop. */
export const shard = (dt: number, vx: number, vy: number, spin: number, e = 0.3, mu = 7) => {
  let x = 0, y = 0, a = 0, sx = vx, sy = vy, w = spin, bounces = 0;
  const n = Math.round(dt / DT);
  for (let i = 0; i < n; i++) {
    sy += G * DT; x += sx * DT; y += sy * DT; a += w * DT;
    if (y > 0 && sy > 0) { y = 0; if (sy > 140) { sy = -e * sy; sx *= 0.55; w *= 0.4; bounces++; } else sy = 0; }
    if (y >= -0.5 && sy === 0) { sx *= Math.exp(-mu * DT); w *= Math.exp(-mu * DT); }
  }
  return { x, y, a, bounces };
};

/** Liquid surface tilt in a carried jar: a damped spring driven by the hand's acceleration. */
export const slosh = (t: number, xAt: (t: number) => number | null, t0: number) => {
  let th = 0, w = 3; const h = 1 / 60;
  for (let tt = t0; tt < t; tt += h) {
    const a = xAt(tt - h), b = xAt(tt), c = xAt(tt + h);
    const acc = a === null || b === null || c === null ? 0 : (c - 2 * b + a) / (h * h);
    w += (-((2 * Math.PI * 2.2) ** 2) * th - 3.2 * w - acc * 0.0009) * h; th += w * h;
  }
  return Math.max(-0.55, Math.min(0.55, th));
};

/** Floor shake from every impact so far (for the scale pans, shelf jars and the camera). */
export const quake = (t: number, ev: { t: number; v: number }[], f = 9, d = 7) =>
  ev.reduce((s, e) => (t > e.t ? s + Math.min(1, e.v / 900) * Math.exp(-d * (t - e.t)) * Math.sin(2 * Math.PI * f * (t - e.t)) : s), 0);
