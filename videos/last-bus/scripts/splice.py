# Assemble out/part*.mp4 (700-frame chunks) with re-rendered fix segments, add the mix, encode the final Short.
import subprocess, sys
N, STEP = 2707, 700
parts = [(f"out/part{i}.mp4", i * STEP, min(N, (i + 1) * STEP) - 1) for i in range((N + STEP - 1) // STEP)]
fixes = [("out/fix_1095.mp4",1095,1148),("out/fix_1214.mp4",1214,1277),("out/fix_1568.mp4",1568,1624),("out/fix_1804.mp4",1804,1832),("out/fix_2236.mp4",2236,2296)]  # (file, first frame, last frame) of re-rendered fix segments
segs, f = [], 0
while f < N:
    fx = next((x for x in fixes if x[1] <= f <= x[2]), None)
    if fx:
        segs.append((fx[0], f - fx[1], fx[2] - fx[1])); f = fx[2] + 1; continue
    p = next(x for x in parts if x[1] <= f <= x[2])
    nxt = min([x[1] for x in fixes if x[1] > f] + [p[2] + 1]) - 1
    segs.append((p[0], f - p[1], nxt - p[1])); f = nxt + 1
files = sorted({s[0] for s in segs}); idx = {fn: i for i, fn in enumerate(files)}
fc = "".join(f"[{idx[s[0]]}:v]trim=start_frame={s[1]}:end_frame={s[2]+1},setpts=PTS-STARTPTS[v{i}];" for i, s in enumerate(segs))
fc += "".join(f"[v{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=1:a=0,scale=1080:1920:flags=lanczos[v]"
cmd = ["ffmpeg", "-v", "error", "-y"] + sum([["-i", fn] for fn in files], []) + ["-i", "public/audio/mix.mp3", "-filter_complex", fc,
       "-map", "[v]", "-map", f"{len(files)}:a", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,volume=2.3dB,alimiter=limit=0.84:level=false", "-c:v", "libx264", "-crf", "17", "-preset", "slow",
       "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-t", str(N / 30), "-movflags", "+faststart", sys.argv[1]]
print(segs); subprocess.run(cmd, check=True)
