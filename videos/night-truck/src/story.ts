// The shot table for "In this town, the ice cream truck comes at 3 a.m.": each cut lands on a spoken word (times from
// public/words.json, re-timed from the audio). Cues are picked by word + occurrence, so they survive a re-take.
import words from "../public/words.json";

export type V3 = [number, number, number];
const W = words as { w: string; s: number; e: number; who: string; line: number }[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
/** Start time of the n-th occurrence of a word, or of the word `back` places before it. */
export const cue = (w: string, n = 0, back = 0) => {
  const idx = W.map((x, i) => (norm(x.w) === norm(w) ? i : -1)).filter((i) => i >= 0);
  if (idx.length <= n) throw new Error(`word ${w} #${n} not found`);
  return W[idx[n] + back].s;
};
export const TOTAL = W[W.length - 1].e + 2.4;

export type Set = "street" | "kitchen";
export type Mood = "night" | "past" | "pastday" | "morning";
export type Shot = { from: number; set: Set; mood: Mood; pos: [V3, V3]; look: [V3, V3]; fov: number; shake?: number; tz?: [number, number]; rel?: boolean };
const s = (from: number, set: Set, mood: Mood, pos: [V3, V3], look: [V3, V3] | V3, fov = 46, extra: Partial<Shot> = {}): Shot =>
  ({ from, set, mood, pos, look: Array.isArray(look[0]) ? (look as [V3, V3]) : [look as V3, look as V3], fov, ...extra });

export const T = {
  town: cue("maple"), every: cue("every"), nobody: cue("nobody", 0, -1),
  song: cue("you"), slow: cue("slow"), tune: cue("out"), closer: cue("getting"),
  dogs: cue("then"), stops: cue("stops"), porch: cue("porch", 0, -2),
  rules: cue("rules", 0, -1), win: cue("don't", 0), driver: cue("don't", 1), never: cue("never", 0, -1),
  grady: cue("old"), stopped: cue("truck", 1, -1), morningG: cue("morning", 0, -2), melted: cue("melted", 0, -3), gone: cue("grady", 1, -2),
  last: cue("last"), at3: cue("3:00", 1, -1), peek: cue("peeked", 0, -1), parked: cue("parked", 0, -3), lights: cue("its"),
  open: cue("window", 1, -1), standing: cue("standing", 0, -1), huge: cue("huge", 0, -2), holding: cue("holding"), me: cue("holding", 1),
  didnt: cue("didn't", 0, -1), swear: cue("swear", 0, -1), but: cue("but"), waving: cue("waving"),
  songStop: cue("song", 2, -1), wider: cue("driver's", 0, -1), door: cue("door", 0, -3),
  grabbed: cue("grabbed", 0, -1), slammed: cue("slammed"), hid: cue("hid", 0, -2),
  morning2: cue("this", 1), fine: cue("brother's", 0, -1), cereal: cue("downstairs", 0, -1),
  cone: cue("but", 1), cold: cue("still"), name: cue("name", 0, -2),
};

// World: Maple Street runs along z (road x -3..3). The hero's house is on the left at z 0 (front wall x -7, upstairs
// window z -0.2..1.6, y 3.3..4.5, bedroom floor y 2.6). Mr. Grady's house is on the left at z -18. The truck drives
// toward +z in the lane at x -1.4, serving window on its -x side. `tz` = truck z over the shot; `rel` = camera follows it.
export const SHOTS: Shot[] = [
  // 0. hook: the grinning driver holds out a cone
  s(0, "street", "night", [[-3.9, 2.45, 2.0], [-3.6, 2.4, 1.7]], [[-1.85, 2.05, -0.1], [-1.85, 2.05, -0.1]], 40, { tz: [0.6, 0.6] }),
  // 1. Maple Street, every night at three
  s(T.town, "street", "night", [[6, 9, 8], [5, 8.4, 5]], [[-1, 0, -26], [-1, 0, -28]], 50, { tz: [-40, -36] }),
  s(T.nobody, "street", "night", [[3.9, 0.6, -12], [3.9, 0.7, -13.6]], [[-1.4, 1.6, -22], [-1.4, 1.6, -22]], 46, { tz: [-28, -24] }),
  // 2. the song
  s(T.song, "street", "night", [[1.6, 3.6, 3.2], [1.2, 3.7, 2.2]], [[-1.4, 3.5, -0.4], [-1.4, 3.6, -0.4]], 44, { tz: [-22, -20], rel: true }),
  s(T.slow, "street", "night", [[1.9, 0.6, 4.2], [1.8, 0.6, 3.6]], [[-0.4, 0.5, 1.4], [-0.4, 0.5, 1.4]], 44, { tz: [-20, -19], rel: true }),
  s(T.tune, "street", "night", [[-1.1, 0.35, -5.5], [-1.1, 0.4, -5.8]], [[-1.4, 1.2, -14], [-1.4, 1.2, -14]], 46, { tz: [-17, -13] }),
  s(T.closer, "street", "night", [[-5.2, 6.2, -1.5], [-5.2, 6.4, -2.4]], [[-1.4, 0, -11], [-1.4, 0, -12]], 46, { tz: [-15, -12] }),
  // 3. dogs go quiet, porch lights die
  s(T.dogs, "street", "night", [[2.9, 0.95, -4.0], [3.1, 0.9, -4.15]], [[4.9, 0.4, -4.5], [4.9, 0.4, -4.5]], 44, { tz: [-11, -9] }),
  s(T.stops, "street", "night", [[-2.9, 0.95, -8.5], [-3.1, 0.9, -8.6]], [[-4.9, 0.35, -9.0], [-4.9, 0.35, -9.0]], 44, { tz: [-9, -7] }),
  s(T.porch, "street", "night", [[-2.2, 1.6, 4.0], [-2.2, 1.7, 2.4]], [[7, 1.8, -14], [7, 1.8, -14]], 44, { tz: [-7, -5] }),
  // 4. the rules
  s(T.rules, "street", "night", [[0.0, 1.8, 3.2], [0.35, 1.78, 2.7]], [[3.6, 1.5, 2.0], [3.6, 1.5, 2.0]], 44, { tz: [-5, -4] }),
  s(T.win, "street", "night", [[4.0, 3.0, -13.6], [4.4, 3.1, -13.9]], [[7.0, 3.35, -14.5], [7.0, 3.35, -14.5]], 42, { tz: [-4, -3] }),
  s(T.driver, "street", "night", [[-3.5, 2.3, 2.6], [-3.2, 2.3, 2.3]], [[-1.85, 2.2, 1.4], [-1.85, 2.2, 1.4]], 40, { tz: [2, 2] }),
  s(T.never, "street", "night", [[1.5, 1.35, 2.1], [1.65, 1.33, 2.08]], [[3.6, 1.15, 2.05], [3.6, 1.15, 2.05]], 44, { tz: [-3, -2] }),
  // 5. Mr. Grady (sepia flashback)
  s(T.grady, "street", "past", [[-3.5, 1.55, -17.7], [-3.95, 1.5, -17.55]], [[-6.8, 1.3, -17.3], [-6.8, 1.3, -17.3]], 42, { tz: [-28, -23] }),
  s(T.stopped, "street", "past", [[3.4, 2.2, -10.5], [3.1, 2.3, -11.4]], [[-4.2, 1.2, -19], [-4.2, 1.2, -19]], 44, { tz: [-21, -18] }),
  s(T.morningG, "street", "pastday", [[-4.2, 1.0, -18.2], [-4.5, 0.95, -18.1]], [[-6.5, 0.35, -17.8], [-6.5, 0.35, -17.8]], 44),
  s(T.melted, "street", "pastday", [[-5.1, 1.5, -18.4], [-5.3, 1.3, -18.3]], [[-6.45, 0.25, -17.9], [-6.45, 0.25, -17.9]], 46),
  s(T.gone, "street", "pastday", [[-2.8, 1.9, -15.8], [-3.1, 1.8, -16.2]], [[-7.0, 1.2, -18], [-7.0, 1.2, -18]], 42),
  // 6. last night: awake at three
  s(T.last, "street", "night", [[-9.2, 4.45, -0.95], [-9.55, 4.25, -1.15]], [[-10.45, 3.35, -1.4], [-10.45, 3.35, -1.4]], 44, { tz: [-30, -28] }),
  s(T.at3, "street", "night", [[-10.0, 3.4, 0.05], [-10.12, 3.38, -0.12]], [[-10.62, 3.25, -0.4], [-10.62, 3.25, -0.4]], 42, { tz: [-24, -20] }),
  s(T.peek, "street", "night", [[-8.4, 4.5, 1.7], [-8.25, 4.4, 1.55]], [[-7.2, 3.8, 0.3], [-7.2, 3.8, 0.3]], 46, { tz: [-6, -2] }),
  s(T.parked, "street", "night", [[-7.25, 3.88, 0.4], [-7.0, 3.82, 0.45]], [[-1.6, 1.6, 0.6], [-1.6, 1.6, 0.6]], 44, { tz: [-0.6, 0.6] }),
  s(T.lights, "street", "night", [[1.9, 1.6, 4.8], [1.6, 1.7, 4.0]], [[-1.4, 2.0, 0.6], [-1.4, 2.0, 0.6]], 46, { tz: [0.6, 0.6] }),
  s(T.open, "street", "night", [[-5.2, 2.3, 1.7], [-4.9, 2.25, 1.5]], [[-2.4, 2.0, -0.1], [-2.4, 2.0, -0.1]], 44, { tz: [0.6, 0.6] }),
  // 7. the man in the window
  s(T.standing, "street", "night", [[-6.0, 3.0, 0.9], [-5.7, 2.9, 0.8]], [[-2.0, 2.0, 0.0], [-2.0, 2.0, 0.0]], 40, { tz: [0.6, 0.6] }),
  s(T.huge, "street", "night", [[-3.9, 2.15, 0.25], [-3.6, 2.12, 0.2]], [[-1.8, 2.08, -0.1], [-1.8, 2.08, -0.1]], 38, { tz: [0.6, 0.6] }),
  s(T.holding, "street", "night", [[-4.3, 1.55, 1.6], [-4.0, 1.6, 1.4]], [[-2.0, 1.9, -0.1], [-2.0, 1.9, -0.1]], 42, { tz: [0.6, 0.6] }),
  s(T.me, "street", "night", [[-2.6, 2.3, 0.2], [-3.0, 2.5, 0.3]], [[-7.0, 3.9, 0.7], [-7.0, 3.9, 0.7]], 40, { tz: [0.6, 0.6] }),
  // 8. I didn't wave. My brother did.
  s(T.didnt, "street", "night", [[-5.5, 3.9, 0.15], [-5.9, 3.9, 0.25]], [[-7.3, 3.8, 0.35], [-7.3, 3.8, 0.35]], 40, { tz: [0.6, 0.6] }),
  s(T.swear, "street", "night", [[-7.65, 3.9, -1.35], [-7.7, 3.9, -1.15]], [[-7.4, 3.8, 0.35], [-7.4, 3.8, 0.35]], 44, { tz: [0.6, 0.6] }),
  s(T.but, "street", "night", [[-5.6, 3.3, 2.7], [-5.8, 3.35, 2.5]], [[-7.3, 3.55, 1.1], [-7.3, 3.55, 1.1]], 46, { tz: [0.6, 0.6] }),
  s(T.waving, "street", "night", [[-4.8, 3.5, 1.2], [-5.3, 3.55, 1.15]], [[-7.3, 3.5, 1.1], [-7.3, 3.5, 1.1]], 42, { tz: [0.6, 0.6] }),
  // 9. the song stops, the smile grows, the door slides open
  s(T.songStop, "street", "night", [[-3.5, 3.9, 2.6], [-3.3, 3.8, 2.3]], [[-1.4, 3.6, 0.4], [-1.4, 3.6, 0.4]], 44, { tz: [0.6, 0.6] }),
  s(T.wider, "street", "night", [[-3.2, 2.1, -0.15], [-2.95, 2.1, -0.12]], [[-1.8, 2.08, -0.1], [-1.8, 2.08, -0.1]], 36, { tz: [0.6, 0.6] }),
  s(T.door, "street", "night", [[-5.6, 1.6, 3.8], [-5.3, 1.55, 3.5]], [[-2.4, 1.5, 1.2], [-2.4, 1.5, 1.2]], 44, { tz: [0.6, 0.6] }),
  // 10. grab, slam, hide
  s(T.grabbed, "street", "night", [[-8.7, 3.85, 1.9], [-8.6, 3.8, 1.8]], [[-7.4, 3.6, 0.7], [-7.4, 3.6, 0.7]], 46, { tz: [0.6, 0.6], shake: 0.6 }),
  s(T.slammed, "street", "night", [[-8.0, 3.9, 0.7], [-7.9, 3.9, 0.7]], [[-7.05, 3.9, 0.7], [-7.05, 3.9, 0.7]], 50, { tz: [0.6, 0.6], shake: 1 }),
  s(T.hid, "street", "night", [[-7.35, 2.82, -1.4], [-7.6, 2.8, -1.4]], [[-10.0, 2.82, -1.4], [-10.0, 2.82, -1.4]], 46, { tz: [0.6, 0.6] }),
  // 11. the morning
  s(T.morning2, "street", "morning", [[2.4, 2.4, 7], [2.2, 2.6, 6]], [[-1.4, 0.5, -2], [-1.4, 0.5, -2]], 46),
  s(T.fine, "kitchen", "morning", [[1.3, 1.35, 1.5], [1.1, 1.3, 1.25]], [[0, 0.8, -0.6], [0, 0.8, -0.6]], 44),
  s(T.cereal, "kitchen", "morning", [[0.35, 1.05, 0.35], [0.3, 0.98, 0.25]], [[0, 0.62, -0.3], [0, 0.62, -0.3]], 44),
  s(T.cone, "street", "morning", [[-4.9, 1.0, -1.0], [-5.3, 0.85, -1.1]], [[-6.5, 0.35, -1.2], [-6.5, 0.35, -1.2]], 44),
  s(T.cold, "street", "morning", [[-5.55, 0.78, -0.45], [-5.7, 0.72, -0.6]], [[-6.5, 0.38, -1.2], [-6.5, 0.38, -1.2]], 40),
  s(T.name, "street", "morning", [[-6.2, 1.25, -0.95], [-6.32, 0.95, -1.08]], [[-6.45, 0.25, -1.35], [-6.45, 0.25, -1.35]], 44),
];
export const shotAt = (t: number) => { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (SHOTS[k].from <= t + 1e-6) i = k; return i; };
