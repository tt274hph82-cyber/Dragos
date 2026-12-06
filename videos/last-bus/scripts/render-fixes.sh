#!/bin/bash
# re-renders only the fixed shots (first..last frame) to out/fix_<first>.mp4
cd "$(dirname "$0")/.."
for r in 1095:1148 1214:1277 1568:1624 1804:1832 2236:2296; do
  s=${r%:*}; e=${r#*:}
  [ -s out/fix_$s.mp4 ] || npx remotion render LastBus out/fix_$s.mp4 --frames=$s-$e --scale=1.5 --jpeg-quality=95 --crf=14 --muted --log=error && echo "done $s-$e"
done
