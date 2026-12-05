"""Sound for shadow-town: a dark horror score (Music v2.5, made once) that turns cold in the square and thin at dawn,
a soft whoosh on every cut, and library effects on the story beats. Voice on top, mixed to -14 LUFS.
    python3 scripts/audio.py  ->  public/audio/mix.mp3"""
import json, os, glob, subprocess, urllib.request, pathlib
A = pathlib.Path('public/audio'); LIB = pathlib.Path('../what-if-studio/library/sfx')
C = json.load(open('public/cuts.json')); T = C['T']; TOTAL = C['total']
music = A / 'music.mp3'
if not music.exists():
    key = os.environ['ELEVENLABS_API_KEY']
    body = {'prompt': 'dark cinematic horror underscore for a creepy small-town story, starts with an eerie music box melody over a low drone, '
            'slow and uneasy, soft ticking, after about 31 seconds it drops to near silence with a single low cello and heartbeat-like pulse, '
            'growing dread with whispering string clusters, a deep swell at about 70 seconds, then a fragile lonely music box at the end. no vocals, no drums',
            'music_length_ms': int(TOTAL * 1000) + 2000, 'model_id': 'music_v2_5'}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
    music.write_bytes(urllib.request.urlopen(req, timeout=900).read()); print('music made')
ev = []
for i, c in enumerate(C['cuts'][1:]):
    ev.append(['tr_whoosh' if i % 3 == 0 else 'tr_cut', c - 0.04, -12])
ev += [
    ['drone_hit', 0.0, -4], ['whisper', 0.3, -8],
    ['birds', T['long'] + 0.1, -14], ['kids', T['kids'] + 0.2, -14],
    ['sigh', T['so'] + 0.4, -12], ['tr_hit', T['disappears'] + 1.2, -8],
    ['clock_tick', T['never'] + 0.1, -6], ['drone_hit', T['never'] + 0.4, -8],
    ['candles', T['sixteen'] + 0.3, -12],
    ['power_down', T['out'] + 0.1, -5],
    ['match', T['candle'] + 0.3, -4],
    ['heartbeat', T['raised'] + 0.6, -6], ['sting', T['didnt'] + 0.25, -6],
    ['creak', T['door'] + 0.1, -6],
    ['whoosh_down', T['slid'] + 0.2, -6], ['creak', T['stairs'] + 0.4, -10],
    ['steps', T['followed'] + 0.4, -10], ['snore', T['parents'] + 0.3, -16],
    ['door', T['front'] + 0.2, -8], ['wind', T['street'], -12],
    ['bell', T['tower'] + 0.6, -6],
    ['whisper', T['whisper'] + 0.1, -6], ['whisper', T['whisper'] + 1.4, -8],
    ['drone_hit', T['lookAt'] + 0.2, -3], ['heartbeat', T['stepped'] + 0.2, -6],
    ['ghost', T['goHome'] - 0.3, -10],
    ['birds', T['morning'] + 0.1, -14], ['sting', T['half'] + 0.3, -6],
]
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', str(A / 'voice.wav'), '-i', str(music)]
fl = [f'[0]apad,atrim=0:{TOTAL}[v]', f'[1]volume=-18dB,afade=t=in:st=0:d=0.2,afade=t=out:st={TOTAL - 2.5}:d=2.5,atrim=0:{TOTAL}[m]']
mix, n = '[v][m]', 2
for name, t, g in ev:
    f = sorted(glob.glob(str(LIB / f'{name}-*.mp3')))
    if not f: print('missing', name); continue
    cmd += ['-i', f[0]]; fl.append(f'[{n}]volume={g - 10}dB,adelay={int(max(0, t) * 1000)}:all=1[a{n}]'); mix += f'[a{n}]'; n += 1
fl.append(f'{mix}amix=inputs={n}:normalize=0:duration=first,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[o]')
subprocess.run(cmd + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '44100', '-b:a', '192k', str(A / 'mix.mp3')], check=True)
print(n - 2, 'effects; mix.mp3 written')
