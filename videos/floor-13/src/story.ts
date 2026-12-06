// The shot table for "In this town, the hotel has a 13th floor": each cut lands on a spoken word (times from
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

export type Set = "lobby" | "hall" | "street";
export type Mood = "night" | "past" | "morning";
export type Shot = { from: number; set: Set; mood: Mood; pos: [V3, V3]; look: [V3, V3]; fov: number; shake?: number };
const s = (from: number, set: Set, mood: Mood, pos: [V3, V3], look: [V3, V3] | V3, fov = 46, extra: Partial<Shot> = {}): Shot =>
  ({ from, set, mood, pos, look: Array.isArray(look[0]) ? (look as [V3, V3]) : [look as V3, look as V3], fov, ...extra });

export const T = {
  town: cue("has"), button: cue("but"), every: cue("every"), night: cue("and"),
  people: cue("people"), ride: cue("ride", 0, -2), hall: cue("doors", 0, -1), end: cue("and", 1), name: cue("there's"),
  grandpa: cue("my"), rule: cue("he"), stops: cue("if", 1), dont: cue("you", 1),
  passed: cue("grandpa", 1), job: cue("and", 2),
  first: cue("first"), empty: cue("lobby", 0, -1), ding: cue("then"), came: cue("elevator", 2, -1), nobody: cue("nobody"),
  light: cue("light", 0, -1), slid: cue("doors", 2, -1), inside: cue("inside"), grey: cue("gray"), cart: cue("cart", 0, -2), initials: cue("every", 2),
  smiled: cue("he", 1), up: cue("going"), move: cue("i", 1), breathe: cue("i", 2), closed: cue("doors", 3, -1), out: cue("light", 1, -1),
  morning: cue("next", 0, -1), found: cue("found", 0, -1), forty: cue("40", 1), same: cue("every", 3), didnot: cue("did"),
  except: cue("except"), went: cue("went", 1), save: cue("asked"), hurry: cue("told"),
};

// World. LOBBY: floor y 0, back wall z -6 with the elevator (opening x -0.8..0.8, y 0..2.4, dial above at y 3.0),
// the car behind it (z -6..-7.9), the front desk at z 1.6 (clerk stands at z 2.2 facing -z), a key-rack wall at z 3.2.
// HALL: an endless corridor down -z. STREET: the hotel's front at z -10, twelve floors.
export const SHOTS: Shot[] = [
  // 0. hook: the doors are open on 13, the grey bellhop and his cart
  s(0, "lobby", "night", [[0.25, 1.7, -3.2], [0.15, 1.68, -3.8]], [[0, 1.5, -7.2], [0, 1.5, -7.2]], 42),
  // 1. the Pinewood Hotel: twelve floors
  s(T.town, "street", "night", [[1.5, 1.2, 6], [1.2, 1.6, 4.5]], [[0, 9.5, -10], [0, 11, -10]], 52),
  // 2. ...but a button for thirteen
  s(T.button, "lobby", "night", [[0.1, 1.62, -6.6], [0.28, 1.62, -6.48]], [[0.86, 1.55, -6.3], [0.86, 1.58, -6.3]], 44),
  // 3. every morning the manager tapes it
  s(T.every, "lobby", "morning", [[0.35, 1.72, -6.95], [0.42, 1.7, -6.85]], [[0.86, 1.62, -6.3], [0.86, 1.62, -6.3]], 46),
  // 4. every night the tape is gone
  s(T.night, "lobby", "night", [[0.5, 1.7, -6.38], [0.56, 1.69, -6.33]], [[0.86, 1.68, -6.3], [0.86, 1.68, -6.3]], 34),
  // 5. people say: two locals look up at the hotel
  s(T.people, "street", "night", [[1.9, 0.55, -8.5], [1.75, 0.5, -8.7]], [[1.4, 1.75, -5.8], [1.4, 1.85, -5.8]], 52),
  // 6. ride it up: the dial swings to 13
  s(T.ride, "lobby", "night", [[0, 2.6, -2.6], [0, 2.7, -3.0]], [[0, 2.9, -6], [0, 2.9, -6]], 40),
  // 7. a hallway that never ends
  s(T.hall, "hall", "night", [[0, 1.6, -1], [0, 1.6, -6]], [[0, 1.45, -40], [0, 1.45, -45]], 50),
  s(T.end, "hall", "night", [[0.3, 1.5, -80], [0.1, 1.5, -84]], [[0, 1.3, -92], [0, 1.3, -92]], 46),
  // 8. a door with your name on it
  s(T.name, "hall", "night", [[0.25, 1.62, -88.6], [0.15, 1.6, -89.6]], [[0, 1.55, -92], [0, 1.55, -92]], 40),
  // 9. grandpa, the night desk, forty years (sepia)
  s(T.grandpa, "lobby", "past", [[-1.6, 1.6, -1.2], [-1.3, 1.65, -0.6]], [[0, 1.4, 2.2], [0, 1.45, 2.2]], 44),
  s(T.rule, "lobby", "past", [[0.6, 1.95, -0.7], [0.45, 1.95, -0.3]], [[0, 1.85, 2.2], [0, 1.85, 2.2]], 44),
  s(T.stops, "lobby", "past", [[0.9, 1.9, 2.9], [0.7, 1.85, 2.4]], [[0, 1.6, -6.5], [0, 1.6, -6.5]], 44),
  s(T.dont, "lobby", "past", [[0.25, 1.95, -0.2], [0.2, 1.95, 0.1]], [[0, 1.9, 2.2], [0, 1.9, 2.2]], 40),
  // 10. passed away: his photo on the desk; this summer I took his job
  s(T.passed, "lobby", "night", [[-0.75, 1.5, 2.45], [-0.82, 1.47, 2.3]], [[-1.15, 1.3, 1.55], [-1.15, 1.3, 1.55]], 38),
  s(T.job, "lobby", "night", [[1.4, 1.7, 0.1], [1.1, 1.72, 0.4]], [[0, 1.6, 2.2], [0, 1.65, 2.2]], 44),
  // 11. first night, midnight, the empty lobby
  s(T.first, "lobby", "night", [[3.6, 3.4, 2.8], [3.2, 3.2, 2.2]], [[-0.5, 1.0, -4], [-0.5, 1.0, -4]], 54),
  s(T.empty, "lobby", "night", [[-1.8, 0.4, -4.6], [-1.6, 0.45, -4.9]], [[1.2, 1.2, 1.8], [1.2, 1.2, 1.8]], 50),
  // 12. ding: the needle comes down
  s(T.ding, "lobby", "night", [[-0.9, 2.2, -2.8], [-0.7, 2.3, -3.1]], [[0, 2.9, -6], [0, 2.9, -6]], 40, { shake: 0.6 }),
  s(T.came, "lobby", "night", [[0.2, 1.75, 2.9], [0.15, 1.75, 2.6]], [[0, 1.6, -6], [0, 1.6, -6]], 40),
  s(T.nobody, "lobby", "night", [[0.3, 1.75, 0.3], [0.2, 1.75, 0.6]], [[0, 1.72, 2.2], [0, 1.72, 2.2]], 40),
  // 13. the light said thirteen
  s(T.light, "lobby", "night", [[0, 2.95, -2.8], [0, 2.95, -3.3]], [[0, 2.95, -6], [0, 2.95, -6]], 40, { shake: 0.5 }),
  // 14. the doors slide open; the bellhop
  s(T.slid, "lobby", "night", [[0, 1.55, -1.5], [0, 1.55, -2.6]], [[0, 1.3, -7], [0, 1.3, -7]], 44),
  s(T.inside, "lobby", "night", [[-0.2, 1.55, -4.4], [-0.25, 1.6, -4.8]], [[-0.3, 1.45, -7.2], [-0.3, 1.5, -7.2]], 44),
  s(T.grey, "lobby", "night", [[-0.28, 1.5, -5.6], [-0.3, 1.5, -5.85]], [[-0.35, 1.45, -7.2], [-0.35, 1.45, -7.2]], 38),
  s(T.cart, "lobby", "night", [[0.9, 1.3, -5.4], [0.8, 1.25, -5.7]], [[0.4, 0.9, -7.2], [0.4, 0.9, -7.2]], 42),
  s(T.initials, "lobby", "night", [[0.45, 1.05, -6.3], [0.45, 1.02, -6.5]], [[0.42, 0.88, -6.9], [0.42, 0.88, -6.9]], 36),
  // 15. "going up?"
  s(T.smiled, "lobby", "night", [[-0.4, 1.46, -6.1], [-0.38, 1.46, -6.3]], [[-0.35, 1.42, -7.2], [-0.35, 1.42, -7.2]], 34),
  // 16. I didn't move
  s(T.move, "lobby", "night", [[0.25, 1.95, -0.2], [0.2, 1.95, 0.1]], [[0, 1.9, 2.2], [0, 1.9, 2.2]], 38),
  s(T.breathe, "lobby", "night", [[0.5, 1.9, 3.0], [0.45, 1.9, 2.85]], [[0, 1.5, -6], [0, 1.5, -6]], 38),
  s(T.closed, "lobby", "night", [[0, 1.6, -2.6], [0, 1.6, -3.1]], [[0, 1.6, -6.5], [0, 1.6, -6.5]], 44),
  s(T.out, "lobby", "night", [[0.9, 2.5, -3.0], [0.75, 2.55, -3.2]], [[0, 2.9, -6], [0, 2.9, -6]], 40),
  // 17. the next morning: the guest book
  s(T.morning, "lobby", "morning", [[3.4, 2.6, 2.6], [3.1, 2.5, 2.0]], [[-0.5, 1.0, -3.5], [-0.5, 1.0, -3.5]], 52),
  s(T.found, "lobby", "morning", [[1.0, 0.55, 3.0], [0.9, 0.5, 2.85]], [[0.5, 0.08, 2.2], [0.5, 0.08, 2.25]], 46),
  s(T.forty, "lobby", "morning", [[0.12, 1.75, 1.55], [0.1, 1.68, 1.5]], [[0.1, 1.08, 1.4], [0.1, 1.08, 1.4]], 46),
  s(T.didnot, "lobby", "morning", [[-0.12, 1.42, 1.48], [-0.12, 1.38, 1.46]], [[-0.14, 1.08, 1.36], [-0.14, 1.08, 1.36]], 40),
  // 18. the last page
  s(T.except, "lobby", "morning", [[0.3, 1.5, 1.55], [0.28, 1.42, 1.5]], [[0.27, 1.08, 1.36], [0.27, 1.08, 1.36]], 40),
  s(T.went, "lobby", "morning", [[0.27, 1.38, 1.48], [0.27, 1.34, 1.46]], [[0.27, 1.08, 1.37], [0.27, 1.08, 1.37]], 40),
  // 19. a room saved; no hurry: the panel, tape back on 13, in the sun
  s(T.save, "lobby", "morning", [[1.6, 1.6, -2.2], [1.2, 1.6, -3.0]], [[0, 1.6, -6.4], [0, 1.6, -6.4]], 46),
  s(T.hurry, "lobby", "morning", [[0.42, 1.72, -6.52], [0.5, 1.71, -6.44]], [[0.86, 1.66, -6.3], [0.86, 1.66, -6.3]], 40),
];
for (let k = 1; k < SHOTS.length; k++) if (!(globalThis as any).NOCHK && SHOTS[k].from <= SHOTS[k - 1].from) throw new Error(`shot ${k} out of order`);
export const shotAt = (t: number) => { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (SHOTS[k].from <= t + 1e-6) i = k; return i; };
