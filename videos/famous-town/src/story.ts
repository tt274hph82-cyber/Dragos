// The shot table for "In this town, everybody's famous": each cut lands on the first word of the phrase it shows
// (times from public/words.json, re-timed from the audio), with the camera's move inside the shot.
import words from "../public/words.json";

export type V3 = [number, number, number];
const W = words as { w: string; s: number; e: number; who: string; line: number }[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
/** Start time of the n-th (0-based) occurrence of a word. */
export const wt = (w: string, n = 0) => {
  const hits = W.filter((x) => norm(x.w) === norm(w));
  if (!hits[n]) throw new Error(`word ${w} #${n} not found`);
  return hits[n].s;
};
export const TOTAL = W[W.length - 1].e + 1.6;

// set origins
export const HOME = 40, ROOM = 60, DOJO = 80;
export type Shot = { from: number; pos: [V3, V3]; look: [V3, V3]; fov: number; shake?: number; tag?: string };
const s = (from: number, pos: [V3, V3], look: [V3, V3] | V3, fov = 44, extra: Partial<Shot> = {}): Shot =>
  ({ from, pos, look: Array.isArray(look[0]) ? (look as [V3, V3]) : [look as V3, look as V3], fov, ...extra });

export const T = {
  walkEnd: wt("except"),
  four: wt("four"), letter: wt("letter"),
  kick: wt("karate"), forty: wt("40"),
  soup: wt("soup"),
  sandwich: wt("sandwich"), threeViews: wt("three"), mom1: wt("mom", 0), mom2: wt("mom", 1), mom3: wt("mom", 2),
  dance: wt("then", 0), fell: wt("fell"), two: wt("two"),
  asked: wt("asked"), pointed: wt("pointed"), dojo: wt("dojo"),
  inside: wt("inside"), watched: wt("watched"), eleven: wt("11"),
  problem: wt("problem"), story: wt("story"),
  lesson1: wt("lesson", 0), gone: wt("gone"), lesson2: wt("lesson", 1), lesson3: wt("lesson", 2), nobody2: wt("nobody", 2), dark: wt("dark"),
  trained: wt("trained"), morning: wt("morning"), post: wt("post"),
  three2: wt("three", 2), three00: wt("300"), truck: wt("truck"), night: wt("night"), grandma2: wt("grandma", 1), notBad: wt("not"),
  master2: wt("master", 1), channel: wt("channel"), zero: wt("zero"), shy: wt("shy"), end: wt("in", 2), now: wt("now"),
};
const D = DOJO, H = HOME, R = ROOM;

export const SHOTS: Shot[] = [
  // 1. the hook: a street where everyone is filming, every head has a view counter
  s(0, [[0.6, 1.5, 6.5], [0.3, 1.4, 5.2]], [[0, 1.4, -6], [0, 1.3, -6]], 46, { tag: "street" }),
  s(wt("everybody's"), [[-1.3, 1.25, 0.2], [-0.4, 1.25, 0.0]], [[-2.4, 1.1, -3.2], [-2.3, 1.1, -3.4]], 42, { tag: "street" }),
  s(T.walkEnd, [[0.0, 1.15, 2.2], [0.0, 1.12, 1.75]], [[0, 1.05, 0.0], [0, 1.08, 0.0]], 40, { tag: "street" }),
  // 2. the mailman
  s(wt("see"), [[0.2, 1.3, -1.2], [0.6, 1.3, -1.8]], [[2.2, 1.2, -5.2], [2.2, 1.25, -5.2]], 44, { tag: "street" }),
  s(wt("he", 0), [[0.1, 1.2, -2.5], [0.25, 1.15, -2.8]], [[1.7, 0.75, -4.5], [1.7, 0.75, -4.5]], 46, { tag: "street" }),
  // 3. grandma on the roof
  s(wt("my", 0), [[0.2, 3.2, -8.6], [-0.1, 3.4, -9.0]], [[-4.3, 4.4, -12.8], [-4.3, 4.5, -12.8]], 46, { tag: "street" }),
  s(wt("breakfast"), [[-2.0, 4.7, -10.9], [-2.2, 4.7, -11.2]], [[-4.3, 4.5, -12.8], [-4.3, 4.55, -12.8]], 44, { tag: "street", shake: 0.3 }),
  // 4. the dog on his golden button
  s(wt("even", 0), [[H + 2.4, 0.9, 0.6], [H + 2.6, 0.75, 0.1]], [[H + 3.6, 0.2, -1.9], [H + 3.6, 0.2, -1.9]], 42, { tag: "home" }),
  // 5. dinner
  s(wt("at", 0), [[H + 0.1, 2.9, 4.4], [H + 0.1, 2.6, 3.7]], [[H + 0.1, 0.9, -0.6], [H + 0.1, 0.9, -0.6]], 46, { tag: "home" }),
  s(wt("they", 0), [[H + 1.5, 1.5, 0.4], [H + 1.4, 1.45, 0.25]], [[H + 0.6, 0.85, -0.8], [H + 0.6, 0.85, -0.8]], 44, { tag: "home" }),
  // 6. my sandwich
  s(wt("so", 0), [[R + 1.2, 1.5, 0.9], [R + 1.0, 1.4, 0.6]], [[R - 0.6, 0.95, -1.4], [R - 0.6, 0.95, -1.4]], 44, { tag: "room" }),
  s(T.threeViews, [[R + 0.75, 1.45, 0.15], [R + 0.65, 1.4, -0.1]], [[R + 0.15, 1.2, -2.2], [R + 0.15, 1.2, -2.2]], 42, { tag: "room" }),
  s(T.mom1, [[H - 3.4, 1.3, 1.4], [H - 3.3, 1.25, 1.0]], [[H - 3.9, 1.0, -1.4], [H - 3.9, 1.0, -1.4]], 42, { tag: "home" }),
  s(wt("and", 0), [[H - 2.3, 1.2, 0.9], [H - 2.5, 1.15, 0.6]], [[H - 3.8, 0.65, -1.5], [H - 3.8, 0.65, -1.5]], 44, { tag: "home" }),
  // 7. the dance
  s(T.dance, [[R + 0.8, 1.0, 3.4], [R + 0.5, 1.0, 3.0]], [[R, 0.9, 0.3], [R, 0.9, 0.3]], 44, { tag: "room" }),
  s(wt("the", 3), [[R - 0.4, 0.18, 2.6], [R - 0.45, 0.17, 2.55]], [[R, 0.5, 0.3], [R, 0.5, 0.3]], 50, { tag: "room", shake: 0.6 }),
  s(T.two, [[R - 1.4, 1.6, 0.6], [R - 1.2, 1.5, 0.3]], [[R, 1.0, -1.6], [R, 1.0, -1.6]], 44, { tag: "room" }),
  // 8. nobody says a word, they point at the dojo
  s(T.asked, [[H + 2.2, 1.5, -2.4], [H + 2.0, 1.45, -2.2]], [[H, 1.1, 0.55], [H, 1.1, 0.55]], 44, { tag: "home" }),
  s(wt("nobody", 1), [[H + 1.0, 1.55, 1.7], [H + 0.9, 1.5, 1.4]], [[H, 1.15, -1.25], [H, 1.15, -1.25]], 44, { tag: "home" }),
  s(T.pointed, [[0.0, 1.0, 3.5], [0.0, 1.1, 2.4]], [[0, 1.3, -10], [0, 1.4, -14]], 46, { tag: "street" }),
  s(wt("at", 1), [[0.4, 1.0, -21.0], [0.2, 1.1, -23.5]], [[0, 2.6, -32], [0, 2.8, -32]], 48, { tag: "street" }),
  // 9. the master
  s(T.inside, [[D + 0.0, 2.6, 4.6], [D + 0.0, 2.2, 3.6]], [[D, 0.8, -1.5], [D, 0.8, -1.5]], 48, { tag: "dojo" }),
  s(wt("tiny"), [[D + 0.0, 1.05, -0.8], [D + 0.0, 1.0, -1.15]], [[D, 0.9, -2.5], [D, 0.88, -2.5]], 42, { tag: "dojo" }),
  s(T.watched, [[D - 1.3, 1.4, -0.6], [D - 1.1, 1.35, -0.8]], [[D, 0.85, -2.3], [D, 0.85, -2.3]], 44, { tag: "dojo" }),
  s(wt("all", 1), [[D + 0.3, 1.15, -1.4], [D + 0.28, 1.12, -1.55]], [[D, 0.8, -2.25], [D, 0.8, -2.25]], 42, { tag: "dojo" }),
  s(T.problem, [[D + 0.15, 1.12, -1.2], [D + 0.12, 1.1, -1.45]], [[D, 1.1, -2.5], [D, 1.1, -2.5]], 42, { tag: "dojo" }),
  s(wt("you", 0), [[D + 0.1, 1.15, -1.8], [D + 0.2, 1.12, -1.65]], [[D + 0.7, 1.05, -0.6], [D + 0.7, 1.05, -0.6]], 44, { tag: "dojo" }),
  // 10. three lessons
  s(T.lesson1, [[D + 2.4, 1.85, 2.6], [D + 2.2, 1.75, 2.3]], [[D + 2.4, 0.9, -1.4], [D + 2.4, 0.9, -1.4]], 44, { tag: "dojo" }),
  s(wt("if", 0), [[D + 2.6, 2.4, 3.4], [D + 2.6, 2.6, 3.9]], [[D + 2.6, 0.6, 0.0], [D + 2.6, 0.6, 0.0]], 46, { tag: "dojo" }),
  s(T.lesson2, [[D - 3.8, 1.1, 3.6], [D - 3.4, 1.05, 3.3]], [[D - 1.6, 0.3, 1.5], [D - 1.2, 0.3, 1.5]], 46, { tag: "dojo" }),
  s(wt("every", 1), [[D - 1.2, 1.5, 3.4], [D + 1.6, 1.5, 3.2]], [[D - 0.6, 0.3, 1.5], [D + 2.4, 0.3, 1.5]], 46, { tag: "dojo" }),
  s(T.lesson3, [[D - 2.3, 1.2, -0.1], [D - 2.25, 1.15, -0.4]], [[D - 2.9, 1.0, -1.6], [D - 2.9, 1.0, -1.6]], 42, { tag: "dojo" }),
  s(wt("nobody", 2), [[D - 2.15, 1.1, -0.6], [D - 2.2, 1.08, -0.75]], [[D - 2.9, 1.0, -1.6], [D - 2.9, 1.0, -1.6]], 40, { tag: "dojo" }),
  s(T.trained, [[D + 1.6, 1.4, 3.2], [D + 1.0, 1.3, 2.8]], [[D, 0.9, 0.2], [D, 0.9, 0.2]], 46, { tag: "dojo" }),
  s(wt("then", 1), [[D + 0.0, 1.3, 1.4], [D + 0.0, 1.2, 0.8]], [[D, 0.85, -2.5], [D, 0.85, -2.5]], 46, { tag: "dojo" }),
  s(T.post, [[D + 0.0, 1.12, -1.35], [D + 0.0, 1.1, -1.55]], [[D, 1.1, -2.5], [D, 1.1, -2.5]], 40, { tag: "dojo", shake: 0.5 }),
  // 11. it works
  s(T.three2, [[R - 0.9, 1.5, 0.2], [R - 0.6, 1.4, -0.2]], [[R + 0.15, 1.15, -2.1], [R + 0.15, 1.15, -2.1]], 44, { tag: "room" }),
  s(wt("then", 3), [[0.6, 1.6, 0.6], [0.7, 1.55, 0.2]], [[2.8, 1.0, -6.0], [2.8, 1.0, -6.0]], 44, { tag: "street" }),
  s(wt("by", 1), [[0.0, 3.0, 5.0], [0.0, 2.6, 3.6]], [[0, 1.0, -8], [0, 1.0, -8]], 48, { tag: "street" }),
  s(wt("even", 1), [[-2.4, 4.7, -11.2], [-2.55, 4.7, -11.5]], [[-4.3, 4.55, -12.8], [-4.3, 4.55, -12.8]], 44, { tag: "street" }),
  // 12. the twist
  s(T.master2, [[D + 0.0, 1.6, 2.4], [D + 0.0, 1.3, 1.4]], [[D, 0.6, -2.5], [D, 0.6, -2.5]], 46, { tag: "dojo" }),
  s(T.zero, [[D + 0.2, 1.05, -1.5], [D + 0.2, 1.02, -1.65]], [[D, 0.82, -2.3], [D, 0.82, -2.3]], 42, { tag: "dojo" }),
  s(wt("he", 5), [[D + 0.0, 1.12, -1.4], [D + 0.0, 1.1, -1.6]], [[D, 1.05, -2.5], [D, 1.05, -2.5]], 42, { tag: "dojo" }),
  // 13. the ending
  s(T.end, [[0.5, 1.25, 3.4], [0.3, 1.2, 2.4]], [[0, 1.1, -3], [0, 1.2, -3]], 44, { tag: "street" }),
];
