// The shot table for "In this town, it snows one night a year": each cut lands on the first word of the phrase it shows
// (times from public/words.json, re-timed from the audio), with the camera's move inside the shot.
import words from "../public/words.json";

export type V3 = [number, number, number];
const W = words as { w: string; s: number; e: number; who: string; line: number }[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
/** Start time of the occurrence of a word nearest to an approximate time (so cues survive a re-take). */
export const wa = (w: string, near: number) => {
  const hits = W.filter((x) => norm(x.w) === norm(w));
  if (!hits.length) throw new Error(`word ${w} not found`);
  return hits.reduce((a, b) => (Math.abs(b.s - near) < Math.abs(a.s - near) ? b : a)).s;
};
export const TOTAL = W[W.length - 1].e + 2.2;

// set origins (x)
export const OX = { street: 0, room: 40, yard: 60, hall: 80, mom: 100, field: 120 } as const;
export type Set = keyof typeof OX;
export type Mood = "night" | "dawn" | "morning" | "inside" | "dark" | "past";
export type Shot = { from: number; set: Set; mood: Mood; pos: [V3, V3]; look: [V3, V3]; fov: number; shake?: number };
const s = (from: number, set: Set, mood: Mood, pos: [V3, V3], look: [V3, V3] | V3, fov = 46, extra: Partial<Shot> = {}): Shot =>
  ({ from, set, mood, pos, look: Array.isArray(look[0]) ? (look as [V3, V3]) : [look as V3, look as V3], fov, ...extra });

export const T = {
  snows: wa("snows", 1.1), nobody: wa("and", 3.2), first: wa("when", 6.2), church: wa("the", 7.8), shops: wa("shops", 9.3), doors: wa("doors", 10.5),
  curtain: wa("every", 11.7), because: wa("because", 13.2), follows: wa("follows", 15.4),
  vey: wa("old", 17.1), tall: wa("something", 19.2), forty: wa("she", 22.4),
  harlow: wa("last", 25.1), morningH: wa("in", 28.3), prints: wa("footprints", 30.6), none: wa("none", 32.4),
  nine: wa("this", 33.5), sat: wa("i", 36.0), bark: wa("then", 39.0), biscuit: wa("biscuit", 40.6),
  mom: wa("mom", 43.8), dad: wa("dad", 45.2), boots: wa("so", 46.9),
  followed: wa("i", 48.6), grabbed: wa("grabbed", 50.5), turned: wa("and", 51.7),
  saw: wa("that's", 52.9), second: wa("a", 54.3), bare: wa("bare", 56.4), stepping: wa("stepping", 58.4),
  ran: wa("i", 60.1), through: wa("through", 60.9), locked: wa("locked", 61.9), pulled: wa("pulled", 62.6),
  hour: wa("for", 63.4), knocks: wa("then", 65.8), voice: wa("and", 67.8), sweetie: wa("sweetie", 69.1),
  upstairs: wa("but", 72.9), melted: wa("this", 75.7), except: wa("except", 79.0), stop: wa("and", 84.9), window: wa("window", 86.4),
};

export const SHOTS: Shot[] = [
  // 0. the hook: the tall thing at the end of the giant prints, the kid's window lit behind the camera
  s(0, "yard", "night", [[-1.0, 1.0, 2.0], [-1.0, 1.05, 2.8]], [[-0.7, 2.3, 10.0], [-0.7, 2.4, 10.0]], 46),
  // 1. the town under the one snow of the year
  s(T.snows, "street", "night", [[0, 9, 8], [0, 8, 5]], [[0, 0, -14], [0, 0, -16]], 50),
  s(T.nobody, "street", "night", [[0.6, 0.25, 0], [0.6, 0.28, -1.4]], [[0.0, 0.6, -14], [0, 0.6, -14]], 46),
  // 2. the bell, the shops, the doors, the curtains
  s(T.first, "street", "night", [[1.2, 2.0, -3.4], [1.3, 2.0, -3.8]], [[2.3, 2.9, -6.4], [2.3, 2.7, -6.4]], 40),
  s(T.church, "street", "night", [[0, 3.0, -21], [0, 3.6, -22]], [[0, 9.2, -32], [0, 9.0, -32]], 44, { shake: 0.3 }),
  s(T.shops, "street", "night", [[-1.0, 1.5, -1.0], [-1.0, 1.45, -1.6]], [[3.0, 1.4, -3.6], [3.0, 1.4, -3.6]], 44),
  s(T.doors, "street", "night", [[-1.6, 1.2, -9.0], [-1.7, 1.2, -9.3]], [[-3.0, 1.1, -11.6], [-3.0, 1.1, -11.6]], 38),
  s(T.curtain, "street", "night", [[1.2, 2.4, -12.0], [1.0, 2.4, -16.0]], [[-3.0, 2.2, -16.0], [-3.0, 2.2, -20.0]], 46),
  // 3. whatever walks in that snow follows your footprints home
  s(T.because, "street", "night", [[-0.4, 0.3, 2.0], [-0.4, 0.4, 0.6]], [[-1.2, 0.0, -6.0], [-1.6, 0.2, -8.0]], 48),
  s(T.follows, "street", "night", [[0.6, 1.0, -14.5], [0.3, 1.1, -15.6]], [[-3.0, 0.6, -20.6], [-3.0, 0.9, -20.6]], 44),
  // 4. old Missus Vey and the thing at the end of her tracks
  s(T.vey, "field", "night", [[7.0, 1.62, 0.6], [7.0, 1.6, 0.1]], [[6.98, 1.58, -2.0], [6.98, 1.58, -2.0]], 38),
  s(T.tall, "field", "past", [[0.5, 1.7, 2.6], [0.4, 1.6, 1.6]], [[0.0, 1.4, -14], [0.0, 1.6, -14]], 40),
  s(T.forty, "field", "night", [[5.4, 1.3, 3.6], [5.9, 1.4, 2.0]], [[6.98, 1.7, -1.95], [6.98, 1.6, -1.95]], 42),
  // 5. the Harlow boy
  s(T.harlow, "street", "night", [[-1.0, 1.2, -16.4], [-0.8, 1.1, -17.6]], [[-3.0, 0.7, -22.0], [-1.8, 0.5, -24.0]], 48),
  s(T.morningH, "street", "dawn", [[1.6, 1.6, -16.0], [1.2, 1.5, -17.0]], [[-3.0, 1.0, -20.6], [-3.0, 1.0, -20.6]], 44),
  s(T.prints, "street", "dawn", [[-0.2, 6.0, -19.0], [-0.4, 5.2, -19.4]], [[-1.6, 0, -21.8], [-1.8, 0, -21.6]], 48),
  s(T.none, "street", "dawn", [[-1.6, 2.6, -19.6], [-1.8, 2.4, -19.9]], [[-2.9, 0, -20.6], [-2.95, 0.1, -20.6]], 46),
  // 6. this year: the kid at the window
  s(T.nine, "room", "inside", [[1.6, 1.8, 1.6], [1.3, 1.7, 1.1]], [[-0.4, 1.4, -2.5], [-0.4, 1.4, -2.5]], 46),
  s(T.sat, "yard", "night", [[-1.4, 1.5, 3.4], [-1.45, 1.5, 2.4]], [[-1.5, 1.3, 0], [-1.5, 1.3, 0]], 40),
  s(T.bark, "room", "inside", [[-0.4, 1.15, -2.42], [-0.4, 1.15, -2.38]], [[-0.4, 1.15, -1.6], [-0.4, 1.15, -1.6]], 60, { shake: 0.4 }),
  s(T.biscuit, "yard", "night", [[-0.6, 0.6, 7.2], [-0.7, 0.55, 7.8]], [[-1.0, 0.3, 9.4], [-1.0, 0.3, 9.4]], 44),
  // 7. mom asleep, dad on nights, boots on
  s(T.mom, "mom", "dark", [[1.4, 2.2, 1.4], [1.2, 2.0, 1.0]], [[0, 0.7, -1.1], [0, 0.7, -1.1]], 42),
  s(T.dad, "hall", "inside", [[-0.9, 1.6, 0.8], [-1.1, 1.6, 0.5]], [[-1.4, 1.5, -1.95], [-1.4, 1.5, -1.95]], 42),
  s(T.boots, "yard", "night", [[2.4, 0.25, 1.6], [2.3, 0.3, 1.9]], [[1.5, 0.05, 0.9], [1.5, 0.05, 1.1]], 40),
  // 8. out to the fence
  s(T.followed, "yard", "night", [[1.6, 1.8, -0.2], [1.0, 1.7, 1.4]], [[-0.4, 0.4, 7.0], [-0.8, 0.4, 8.6]], 48),
  s(T.grabbed, "yard", "night", [[1.6, 1.5, 6.8], [1.4, 1.45, 7.1]], [[-1.0, 0.5, 9.4], [-1.0, 0.5, 9.4]], 42),
  s(T.turned, "yard", "night", [[-2.2, 1.9, 11.6], [-2.2, 1.95, 12.0]], [[0.2, 0.6, 5.0], [0.2, 0.6, 5.0]], 46),
  // 9. the second set of prints
  s(T.saw, "yard", "night", [[-0.8, 1.3, 7.4], [-0.8, 1.3, 7.6]], [[-0.85, 1.2, 8.9], [-0.85, 1.2, 8.9]], 44, { shake: 0.5 }),
  s(T.second, "yard", "night", [[0.4, 6.5, 6.2], [0.2, 4.6, 6.0]], [[0.2, 0, 4.8], [0.1, 0, 5.2]], 46),
  s(T.bare, "yard", "night", [[0.9, 1.0, 6.4], [0.5, 0.8, 5.6]], [[0.5, 0, 4.4], [0.2, 0, 3.6]], 40),
  s(T.stepping, "yard", "night", [[0.9, 0.2, 1.2], [0.9, 0.22, 2.0]], [[-0.2, 0.25, 6.0], [-0.4, 0.4, 8.0]], 44),
  // 10. run, lock, curtain, wait
  s(T.ran, "yard", "night", [[-1.6, 1.6, 11.0], [0.6, 1.5, 4.5]], [[-0.4, 0.9, 7.0], [1.5, 1.0, 0.4]], 54, { shake: 0.6 }),
  s(T.through, "hall", "inside", [[0.4, 1.5, 2.6], [0.3, 1.4, 2.2]], [[0, 1.2, -1.9], [0, 1.2, -1.9]], 44, { shake: 0.7 }),
  s(T.pulled, "hall", "inside", [[0.4, 1.6, 1.2], [0.6, 1.55, 0.9]], [[1.7, 1.5, -1.9], [1.7, 1.5, -1.9]], 40),
  s(T.hour, "hall", "dark", [[-1.6, 2.6, 2.2], [-1.4, 2.5, 1.9]], [[0.2, 0.4, -1.2], [0.2, 0.4, -1.2]], 46),
  s(T.knocks, "hall", "dark", [[0.2, 1.3, 0.9], [0.15, 1.3, 0.6]], [[0, 1.3, -1.9], [0, 1.3, -1.9]], 40),
  s(T.voice, "hall", "dark", [[1.1, 1.4, 1.0], [1.2, 1.4, 0.4]], [[1.7, 1.45, -1.9], [1.7, 1.45, -1.9]], 42),
  s(T.sweetie, "hall", "dark", [[0.2, 0.9, -0.7], [0.15, 0.88, -0.85]], [[-0.05, 0.82, -1.58], [-0.05, 0.82, -1.58]], 40),
  s(T.upstairs, "mom", "dark", [[0.5, 1.8, -0.2], [0.45, 1.7, -0.4]], [[0, 0.9, -1.4], [0, 0.9, -1.4]], 46),
  // 11. the morning: the trail around the house that stops under his window
  s(T.melted, "yard", "morning", [[4.0, 2.4, 9.0], [3.4, 2.2, 8.2]], [[0, 1.0, -2.0], [0, 1.0, -2.0]], 48),
  s(T.except, "yard", "morning", [[0, 18.0, 1.0], [0, 16.0, 0.5]], [[0, 0, -3.0], [0, 0, -3.0]], 56),
  s(T.stop, "yard", "morning", [[-0.6, 0.5, 2.6], [-0.9, 0.5, 1.8]], [[-1.7, 0.1, 0.6], [-1.5, 1.1, 0.1]], 46),
  s(T.window, "yard", "morning", [[-1.5, 1.45, 1.4], [-1.5, 1.45, 1.0]], [[-1.5, 1.45, 0], [-1.5, 1.45, 0]], 40),
];
