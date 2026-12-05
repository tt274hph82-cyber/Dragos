// The shot table for "In this town, your shadow tells you how long you've got left": each cut lands on the first word
// of the phrase it shows (times from public/words.json, re-timed from the audio), with the camera's move inside the shot.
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
export const TOTAL = W[W.length - 1].e + 1.8;

// set origins (x)
export const HOME = 40, ROOM = 60, STAIRS = 100, SQUARE = 120;
export type Set = "street" | "home" | "room" | "stairs" | "square";
export type Shot = { from: number; set: Set; pos: [V3, V3]; look: [V3, V3]; fov: number; shake?: number };
const s = (from: number, set: Set, pos: [V3, V3], look: [V3, V3] | V3, fov = 44, extra: Partial<Shot> = {}): Shot =>
  ({ from, set, pos, look: Array.isArray(look[0]) ? (look as [V3, V3]) : [look as V3, look as V3], fov, ...extra });

export const T = {
  long: wt("long", 1), kids: wt("kids"), pell: wt("old"), waves: wt("he"),
  disappears: wt("and", 0), so: wt("so"), checks: wt("that's"), school: wt("on", 0), dinner: wt("at", 1), streetlight: wt("under"),
  rule: wt("my", 0), never: wt("never"), sixteen: wt("for"), power: wt("then", 0), out: wt("out", 0),
  candle: wt("i", 1), there: wt("and", 1), raised: wt("i", 2), didnt: wt("it", 2), turned: wt("then", 1), head: wt("head"), door: wt("door", 0),
  slid: wt("it", 4), stairs: wt("and", 3), followed: wt("so", 1), parents: wt("past"), front: wt("out", 1), street: wt("down", 2),
  tower: wt("it", 6), square: wt("and", 4), noPeople: wt("no", 1), pell2: wt("mr", 1), teacher: wt("my", 5), mom: wt("my", 6), dad: wt("my", 7),
  whisper: wt("they", 1), allAtOnce: wt("then", 2), lookAt: wt("turned", 1), stepped: wt("my", 8), goHome: wt("go"), morning: wt("this", 1), half: wt("it's"),
};
const H = HOME, R = ROOM, S = STAIRS, Q = SQUARE;

export const SHOTS: Shot[] = [
  // 0. the hook: the square at night, a crowd of shadows with white eyes
  s(0, "square", [[Q, 0.9, 6.0], [Q, 0.9, 5.0]], [[Q, 2.0, -2], [Q, 1.9, -2]], 52),
  // 1. long shadow, long life (morning sun low behind the kids: shadows stretch at the camera)
  s(T.long, "street", [[0.4, 0.5, 6.0], [0.3, 0.55, 5.0]], [[0, 0.8, -3], [0, 0.8, -3]], 50),
  s(T.kids, "street", [[0.0, 9.0, 4.0], [0.0, 9.5, 3.0]], [[0, 0, -1.5], [0, 0, -2.0]], 50),
  // 2. Mister Pell and his doormat of a shadow
  s(T.pell, "street", [[0.9, 1.6, 1.4], [0.6, 1.5, 0.9]], [[-2.6, 0.8, -2.4], [-2.6, 0.8, -2.4]], 44),
  s(T.waves, "street", [[0.2, 1.0, -1.4], [0.0, 1.0, -1.7]], [[-2.6, 0.7, -2.3], [-2.6, 0.7, -2.3]], 46),
  // 3. when the shadow goes, so do you
  s(T.disappears, "street", [[0.6, 1.1, -5.6], [0.4, 1.05, -6.0]], [[-2.4, 0.5, -8.4], [-2.4, 0.5, -8.4]], 44),
  s(wt("so", 0), "street", [[0.2, 0.8, -6.8], [0.0, 0.8, -7.0]], [[-2.4, 0.55, -8.4], [-2.4, 0.55, -8.4]], 42),
  // 4. everybody checks
  s(T.checks, "street", [[0.0, 2.2, 3.5], [0.0, 2.0, 2.6]], [[0, 0.4, -6], [0, 0.4, -6]], 46),
  s(T.school, "street", [[-0.9, 1.5, -8.2], [-0.7, 1.45, -8.7]], [[2.4, 1.4, -12.8], [2.4, 1.4, -12.8]], 46),
  s(T.dinner, "home", [[H + 2.0, 2.7, 2.2], [H + 1.7, 2.6, 2.0]], [[H, 0.6, -0.4], [H, 0.6, -0.4]], 48),
  s(T.streetlight, "street", [[-0.6, 1.8, -12.4], [-0.4, 1.7, -13.0]], [[2.6, 1.0, -17.4], [2.6, 1.0, -17.4]], 46),
  // 5. the family rule
  s(T.rule, "home", [[H + 0.0, 1.35, 2.2], [H + 0.0, 1.3, 1.8]], [[H, 1.15, -1.2], [H, 1.15, -1.2]], 42),
  s(T.never, "home", [[H - 1.8, 2.3, -2.4], [H - 1.8, 2.3, -2.7]], [[H - 1.8, 2.3, -3.4], [H - 1.8, 2.3, -3.4]], 40, { shake: 0.4 }),
  s(T.sixteen, "home", [[H + 0.6, 1.6, 1.5], [H + 0.5, 1.5, 1.2]], [[H, 0.9, -0.4], [H, 0.9, -0.4]], 42),
  s(T.power, "street", [[0.2, 1.8, 2.5], [0.0, 1.9, 1.6]], [[-3.8, 2.4, -6.0], [-3.8, 2.4, -6.0]], 46),
  // 6. the candle and the shadow on the wall
  s(T.candle, "room", [[R + 0.75, 1.0, 2.2], [R + 0.6, 0.97, 1.95]], [[R + 0.25, 0.86, 1.3], [R + 0.25, 0.86, 1.3]], 40),
  s(T.there, "room", [[R + 0.6, 1.3, 3.6], [R + 0.5, 1.4, 3.0]], [[R - 0.3, 1.5, -2.0], [R - 0.3, 1.6, -2.0]], 48),
  s(T.raised, "room", [[R + 1.6, 1.2, 2.2], [R + 1.4, 1.2, 2.0]], [[R - 0.4, 1.4, -1.6], [R - 0.4, 1.4, -1.6]], 46),
  s(T.didnt, "room", [[R - 0.9, 1.7, 1.3], [R - 0.95, 1.7, 1.05]], [[R - 1.2, 1.6, -2.4], [R - 1.1, 1.6, -2.4]], 46),
  s(T.turned, "room", [[R - 1.2, 2.0, 0.6], [R - 1.2, 2.0, 0.3]], [[R - 1.3, 2.1, -2.5], [R - 1.3, 2.1, -2.5]], 44),
  s(T.slid, "room", [[R - 1.0, 2.8, 2.2], [R - 1.0, 2.6, 1.8]], [[R + 0.6, 0.0, -0.8], [R + 1.6, 0.0, -0.4]], 50),
  s(T.stairs, "stairs", [[S + 0.3, 5.4, 1.8], [S + 0.3, 5.2, 1.5]], [[S, 1.6, -0.8], [S, 0.9, -1.9]], 50),
  s(T.followed, "stairs", [[S + 0.4, 0.8, -3.6], [S + 0.4, 0.85, -3.9]], [[S, 2.4, 0.6], [S, 2.4, 0.6]], 48),
  s(T.parents, "stairs", [[S + 3.2, 2.4, -3.0], [S + 3.4, 2.3, -3.0]], [[S + 5.6, 0.7, -3.0], [S + 5.6, 0.7, -3.0]], 44),
  s(T.front, "street", [[-0.6, 1.4, 5.6], [-0.7, 1.35, 5.0]], [[-3.0, 1.0, 2.2], [-2.2, 0.7, 0.8]], 46),
  s(T.street, "street", [[0.0, 2.6, 4.0], [0.0, 2.4, 2.8]], [[0, 0.6, -10], [0, 0.6, -12]], 48),
  // 7. the clock tower and the crowd of shadows
  s(T.tower, "square", [[Q + 0.6, 0.4, 2.0], [Q + 0.5, 0.45, 1.6]], [[Q, 5.0, -6], [Q, 5.4, -6]], 52),
  s(T.square, "square", [[Q + 0.3, 1.5, 6.6], [Q + 0.2, 1.4, 5.6]], [[Q, 0.9, -2], [Q, 0.9, -2]], 46),
  s(T.noPeople, "square", [[Q - 2.6, 1.8, 4.0], [Q + 1.8, 1.8, 4.0]], [[Q - 2.6, 2.2, -4.0], [Q + 1.8, 2.2, -4.0]], 44),
  s(T.pell2, "square", [[Q - 1.1, 0.4, 1.7], [Q - 1.15, 0.4, 1.45]], [[Q - 1.5, 1.25, -0.6], [Q - 1.5, 1.25, -0.6]], 42),
  s(T.teacher, "square", [[Q - 0.1, 0.45, 1.3], [Q - 0.15, 0.45, 1.05]], [[Q - 0.4, 1.45, -1.2], [Q - 0.4, 1.45, -1.2]], 42),
  s(T.mom, "square", [[Q + 0.9, 0.45, 1.5], [Q + 0.85, 0.45, 1.25]], [[Q + 0.6, 1.45, -0.9], [Q + 0.6, 1.45, -0.9]], 42),
  s(T.dad, "square", [[Q + 1.9, 0.45, 1.5], [Q + 1.85, 0.45, 1.25]], [[Q + 1.5, 1.5, -0.9], [Q + 1.5, 1.5, -0.9]], 42),
  s(T.whisper, "square", [[Q + 1.8, 1.2, 1.6], [Q + 1.4, 1.2, 1.3]], [[Q + 0.2, 1.1, -1.0], [Q + 0.2, 1.1, -1.0]], 44),
  s(T.allAtOnce, "square", [[Q + 0.0, 1.0, 4.2], [Q + 0.0, 1.0, 4.0]], [[Q, 1.1, -1.0], [Q, 1.1, -1.0]], 48, { shake: 0.5 }),
  s(T.stepped, "square", [[Q - 0.3, 1.45, 4.4], [Q - 0.3, 1.45, 3.9]], [[Q, 1.1, 0.8], [Q, 1.1, 1.2]], 44),
  s(T.goHome, "square", [[Q + 0.0, 1.5, 3.8], [Q + 0.0, 1.5, 3.5]], [[Q, 1.42, 1.4], [Q, 1.42, 1.4]], 38),
  // 8. the morning after
  s(T.morning, "street", [[1.6, 1.4, 3.4], [1.8, 1.3, 2.8]], [[2.4, 0.8, 0.0], [2.4, 0.6, 0.4]], 46),
  s(T.half, "street", [[1.4, 3.2, 3.4], [1.4, 3.6, 3.6]], [[2.3, 0, 1.4], [2.3, 0, 1.4]], 46),
];
