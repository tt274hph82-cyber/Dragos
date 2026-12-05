// Writes public/cuts.json (cue times + cut times) for audio.py.  node_modules/.bin/esbuild --bundle --platform=node --loader:.json=json scripts/cuts.ts | node
import { SHOTS, T, TOTAL } from "../src/story";
import { writeFileSync } from "fs";
writeFileSync("public/cuts.json", JSON.stringify({ T, total: TOTAL, cuts: SHOTS.map((s) => s.from) }, null, 1));
