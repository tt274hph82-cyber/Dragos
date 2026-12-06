# Resumable render in 700-frame chunks (each lands in out/partN.mp4; finished parts are skipped). Then: python3 scripts/splice.py
set -e
cd "$(dirname "$0")/.."
N=2707; STEP=700; s=0; i=0
while [ $s -lt $N ]; do
  e=$((s+STEP-1)); [ $e -ge $N ] && e=$((N-1))
  [ -s out/part$i.mp4 ] || npx remotion render LastBus out/part$i.mp4 --frames=$s-$e --scale=1.5 --jpeg-quality=95 --crf=14 --muted --log=error
  echo "done $s-$e"; s=$((e+1)); i=$((i+1))
done
