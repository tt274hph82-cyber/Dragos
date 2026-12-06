// The shot table for "In this town, the last bus has one extra stop": each cut lands on a spoken word (times from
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
/** Start of the occurrence of a word closest to a rough time (stable across small re-timings). */
export const cw = (w: string, near: number) => {
  let best = -1, d = 1e9;
  W.forEach((x, i) => { if (norm(x.w) === norm(w) && Math.abs(x.s - near) < d) { d = Math.abs(x.s - near); best = i; } });
  if (best < 0 || d > 1.5) throw new Error(`word ${w} near ${near} not found`);
  return W[best].s;
};

export type Set = "bus" | "road" | "town" | "kitchen";
export type Mood = "night" | "home" | "past" | "morning";
export type Shot = { from: number; set: Set; mood: Mood; pos: [V3, V3]; look: [V3, V3]; fov: number; shake?: number };
const s = (from: number, set: Set, mood: Mood, pos: [V3, V3], look: [V3, V3] | V3, fov = 46, extra: Partial<Shot> = {}): Shot =>
  ({ from, set, mood, pos, look: Array.isArray(look[0]) ? (look as [V3, V3]) : [look as V3, look as V3], fov, ...extra });

export const T = {
  town: cw("the", 1.1), eleven: cw("11", 2.6), foggy: cw("but", 4.2), more: cw("one", 6.3), bridge: cw("at", 7.4), noroad: cw("where", 8.9),
  open: cw("the", 11.1), nobody: cw("nobody", 12.7), heavier: cw("but", 14.4),
  mom: cw("my", 16.2), rule: cw("if", 18.2), dont: cw("don't", 21.2), hear: cw("no", 22.8),
  winter: cw("last", 24.5), took: cw("so", 27.2), just: cw("just", 29.2), kind: cw("an", 31.1),
  after: cw("after", 33.4), fog: cw("the", 34.7), slowed: cw("the", 36.5), stopped: cw("and", 38.3),
  hiss: cw("the", 40.5), cold: cw("cold", 42.6), nobody2: cw("nobody", 44.2),
  behind: cw("then", 45.4), one: cw("one", 47.3), creak: cw("seats", 48.8), like: cw("like", 50.1), breath: cw("something", 52.3),
  mirror: cw("in", 54.2), whisper: cw("and", 57.3), eyes: cw("eyes", 58.5), gotyou: cw("i've", 60.1),
  ten: cw("ten", 61.1), route: cw("that's", 64.4), ran: cw("i", 66.2),
  breakfast: cw("at", 67.3), pale: cw("she", 69.7), crash: cw("the", 71.1), thirty: cw("30", 72.8), girl: cw("she", 74.5),
  paper: cw("she", 76.6), front: cw("the", 78.8), same: cw("same", 81.2), saves: cw("driver", 82.8), still: cw("i", 86.1),
};

// World. BUS (interior): floor y 0, front (windshield) at z 5.4, back at z -6, walls at x +-1.2. The driver sits on the left
// (x 0.7, z 4.3), the door is front right (x -1.2, z 3.6..4.6). The kid sits on the right aisle seat (x -0.5, z 1.6), facing +z.
// ROAD: the road runs along +z; the bus stops at z 24 before the old bridge (deck z 28..52, broken off at the end, river 5 m below).
// TOWN: a street along z with houses at x +-7, the bus shelter at x -3, z 0, the kid's house at x -7, z 12.
// KITCHEN: a table at the origin, mom at z -0.8 facing +z, the kid at z 0.8 facing -z, a window in the back wall (z -3).
export const SHOTS: Shot[] = [
  // 0. hook: the kid stares ahead; the seats behind him are full of the dead
  s(0, "bus", "night", [[-0.35, 1.45, 3.6], [-0.38, 1.42, 3.3]], [[-0.4, 1.1, -1.5], [-0.4, 1.1, -1.5]], 50),
  // 1. the last bus of the night drives through town
  s(T.town, "town", "night", [[3.2, 1.0, 14], [2.6, 1.4, 11]], [[0, 1.6, 0], [0, 1.6, 2]], 50),
  // 2. eleven stops: the route map
  s(T.eleven, "bus", "night", [[0.55, 1.8, 0.9], [0.6, 1.82, 1.05]], [[1.17, 1.95, 2.3], [1.17, 1.95, 2.3]], 46),
  // 3. foggy nights
  s(T.foggy, "road", "night", [[-3, 1.4, -13], [-2.6, 1.6, -11]], [[0, 1.4, 8], [0, 1.4, 12]], 50),
  // 4. one more: a twelfth dot flickers on the map
  s(T.more, "bus", "night", [[0.35, 1.95, 2.55], [0.42, 1.95, 2.48]], [[1.17, 1.93, 2.62], [1.17, 1.93, 2.62]], 40),
  // 5. the old bridge
  s(T.bridge, "road", "night", [[6, 2.5, 30], [5, 2.2, 34]], [[0, 0.8, 44], [0, 0.8, 46]], 50),
  // 6. where no road goes anymore: the broken end
  s(T.noroad, "road", "night", [[8, 1.2, 45], [7.5, 1.0, 46.5]], [[0, -0.6, 53], [0, -0.8, 53]], 48),
  // 7. the doors open at the bridge
  s(T.open, "road", "night", [[-4.5, 1.3, 27], [-4.2, 1.3, 26]], [[-1.2, 1.3, 22], [-1.2, 1.3, 22]], 46),
  // 8. nobody gets on: inside, the empty steps
  s(T.nobody, "bus", "night", [[0.15, 1.6, 3.2], [0.1, 1.58, 3.35]], [[-1.2, 0.8, 4.2], [-1.2, 0.8, 4.2]], 50),
  // 9. but the bus gets heavier: the body sinks on its wheels
  s(T.heavier, "road", "night", [[-5.5, 0.5, 17], [-5.3, 0.45, 17.6]], [[-1.2, 1.0, 20.5], [-1.2, 1.0, 20.5]], 44),
  // 10. my mom has one rule
  s(T.mom, "kitchen", "home", [[1.6, 1.4, 2.2], [1.3, 1.35, 1.8]], [[0, 1.2, -0.8], [0, 1.2, -0.8]], 46),
  s(T.rule, "kitchen", "home", [[0.5, 1.4, 0.55], [0.45, 1.4, 0.4]], [[0, 1.3, -0.8], [0, 1.3, -0.8]], 50),
  // 11. don't turn around: her finger, low angle
  s(T.dont, "kitchen", "home", [[-1.3, 1.0, 0.3], [-1.2, 1.0, 0.2]], [[0, 1.35, -0.7], [0, 1.35, -0.7]], 46, { shake: 0.5 }),
  // 12. no matter what you hear: the empty back seats
  s(T.hear, "bus", "night", [[0, 1.2, -1.0], [0, 1.2, -1.6]], [[0, 0.9, -6], [0, 0.9, -6]], 48),
  // 13. last winter: the kid alone at the bus shelter in the snow
  s(T.winter, "town", "night", [[-0.8, 1.3, -4.5], [-1.0, 1.3, -3.8]], [[-3, 1.0, 0], [-3, 1.0, 0]], 46),
  // 14. so I took the last bus: it pulls up
  s(T.took, "town", "night", [[-4.6, 0.8, 6.5], [-4.4, 0.9, 5.8]], [[-0.5, 1.4, 0.5], [-0.5, 1.4, 0.5]], 48),
  // 15. just me and the driver
  s(T.just, "bus", "night", [[0, 1.85, -4.5], [0, 1.85, -3.8]], [[0, 1.0, 4.5], [0, 1.0, 4.5]], 50),
  // 16. an old man with a kind face
  s(T.kind, "bus", "night", [[0.3, 1.6, 5.22], [0.35, 1.58, 5.18]], [[0.7, 1.35, 4.3], [0.7, 1.35, 4.3]], 56),
  // 17. after stop eleven: the stop sign flies by
  s(T.after, "road", "night", [[-3.8, 1.4, -3], [-3.6, 1.4, -1.8]], [[-2.2, 1.9, 2], [-2.2, 1.9, 2]], 46),
  // 18. the fog rolled in
  s(T.fog, "road", "night", [[2, 5, -6], [1.6, 4.5, -3]], [[0, 0.5, 14], [0, 0.5, 16]], 52),
  // 19. the bus slowed down: through the windshield, the bridge comes out of the fog
  s(T.slowed, "bus", "night", [[0.15, 1.75, 2.6], [0.15, 1.72, 3.2]], [[0.1, 1.4, 12], [0.1, 1.4, 12]], 46),
  // 20. and stopped at the bridge: low, at the wheel
  s(T.stopped, "road", "night", [[1.8, 0.35, 28], [1.6, 0.35, 27.5]], [[0, 0.9, 20], [0, 0.9, 20]], 48),
  // 21. the doors hissed open
  s(T.hiss, "bus", "night", [[-0.1, 1.35, 3.0], [-0.2, 1.3, 3.2]], [[-1.2, 1.1, 4.1], [-1.2, 1.1, 4.1]], 42),
  // 22. cold air: fog crawls down the aisle
  s(T.cold, "bus", "night", [[0, 0.35, -0.5], [0, 0.38, -0.2]], [[-0.2, 0.3, 4], [-0.2, 0.3, 4]], 52),
  // 23. nobody got on: from the fog outside, the lit empty doorway
  s(T.nobody2, "road", "night", [[-6, 1.6, 27], [-5.7, 1.6, 26.4]], [[-1.2, 1.3, 22.5], [-1.2, 1.3, 22.5]], 44),
  // 24. then, behind me: the kid's face
  s(T.behind, "bus", "night", [[-0.5, 1.4, 2.6], [-0.5, 1.4, 2.45]], [[-0.5, 1.33, 1.6], [-0.5, 1.33, 1.6]], 40),
  // 25. one by one, the seats creaked: the dead sit down behind him
  s(T.one, "bus", "night", [[0.2, 1.9, 3.2], [0.15, 1.85, 2.9]], [[-0.3, 0.9, -2.5], [-0.3, 0.9, -2.5]], 46),
  // 26. like people sitting down: a cushion sinks
  s(T.like, "bus", "night", [[0.2, 1.75, 2.05], [0.25, 1.7, 1.95]], [[0.72, 0.6, 0.55], [0.72, 0.6, 0.55]], 50),
  // 27. something breathed on my neck
  s(T.breath, "bus", "night", [[-0.15, 1.6, 0.55], [-0.2, 1.58, 0.65]], [[-0.5, 1.3, 1.6], [-0.5, 1.3, 1.6]], 50),
  // 28. in the mirror, the driver looked right at me
  s(T.mirror, "bus", "night", [[-0.05, 1.95, 4.4], [-0.02, 1.96, 4.6]], [[0, 2.0, 5.25], [0, 2.0, 5.25]], 36),
  // 29. and he whispered
  s(T.whisper, "bus", "night", [[-0.1, 1.5, 5.15], [-0.05, 1.5, 5.1]], [[0.7, 1.38, 4.3], [0.7, 1.38, 4.3]], 50),
  // 30. eyes front, kid: the kid stares straight ahead
  s(T.eyes, "bus", "night", [[-0.4, 1.42, 2.6], [-0.42, 1.42, 2.5]], [[-0.5, 1.3, 1.6], [-0.5, 1.3, 1.6]], 46),
  // 31. I've got you: the driver's hands on the wheel, the door folds shut
  s(T.gotyou, "bus", "night", [[0.25, 1.75, 3.55], [0.3, 1.72, 3.7]], [[0.7, 1.0, 4.95], [0.7, 1.0, 4.95]], 50),
  // 32. ten minutes later, he stopped right outside my house
  s(T.ten, "town", "night", [[3.5, 6, 20], [3, 5.5, 18]], [[-4, 0.5, 12], [-4, 0.5, 12]], 48),
  // 33. that's not even on the route
  s(T.route, "bus", "night", [[0.5, 1.8, 2.8], [0.55, 1.82, 2.7]], [[1.17, 1.92, 1.98], [1.17, 1.92, 1.98]], 46),
  // 34. I ran inside
  s(T.ran, "town", "night", [[-2.5, 1.2, 6.5], [-2.7, 1.3, 7.5]], [[-6.2, 1.0, 12], [-6.2, 1.0, 12]], 50),
  // 35. at breakfast, I told my mom
  s(T.breakfast, "kitchen", "morning", [[2.6, 2.4, 2.6], [2.2, 2.2, 2.2]], [[0, 0.9, 0], [0, 0.9, 0]], 48),
  // 36. she went pale
  s(T.pale, "kitchen", "morning", [[0.15, 1.45, 0.45], [0.12, 1.45, 0.35]], [[0, 1.35, -0.8], [0, 1.35, -0.8]], 50),
  // 37. the last bus went off that bridge (sepia): the broken railing
  s(T.crash, "road", "past", [[0.5, 2.6, 35.5], [0.8, 2.4, 36.5]], [[3, 0.2, 41.8], [3, 0.2, 41.8]], 48),
  // 38. thirty years ago: the river under the bridge
  s(T.thirty, "road", "past", [[9, -1.5, 29], [9.5, -1.3, 30.5]], [[0, -1.5, 47], [0, -1.2, 47]], 52),
  // 39. she was the only one who got out: a little girl on the bank
  s(T.girl, "road", "past", [[-3.2, 1.2, 29.5], [-3.3, 1.15, 29.1]], [[-4.5, 0.6, 26.5], [-4.5, 0.6, 26.5]], 42),
  // 40. she showed me the old newspaper
  s(T.paper, "kitchen", "morning", [[0.1, 2.0, 0.5], [0.1, 1.8, 0.4]], [[0, 0.8, 0], [0, 0.8, 0]], 44),
  // 41. the driver was on the front page
  s(T.front, "kitchen", "morning", [[-0.08, 1.15, 0.12], [-0.08, 1.08, 0.1]], [[-0.08, 0.8, 0.02], [-0.08, 0.8, 0.02]], 40),
  // 42. same kind face (in the bus, last night)
  s(T.same, "bus", "night", [[1.05, 1.55, 5.15], [1.0, 1.55, 5.1]], [[0.7, 1.38, 4.3], [0.7, 1.38, 4.3]], 50),
  // 43. driver saves girl, goes back for the others: the headline
  s(T.saves, "kitchen", "morning", [[0.0, 1.2, 0.0], [0.0, 1.12, 0.0]], [[0.0, 0.8, -0.12], [0.0, 0.8, -0.12]], 40),
  // 44. I guess he's still going back for them: the bus drives into the fog, the windows full
  s(T.still, "road", "night", [[-3.5, 1.2, 8], [-2.5, 1.6, 4]], [[0, 1.6, 20], [0, 1.8, 26]], 48),
];
for (let k = 1; k < SHOTS.length; k++) if (!(globalThis as any).NOCHK && SHOTS[k].from <= SHOTS[k - 1].from) throw new Error(`shot ${k} out of order`);
export const shotAt = (t: number) => { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (SHOTS[k].from <= t + 1e-6) i = k; return i; };
