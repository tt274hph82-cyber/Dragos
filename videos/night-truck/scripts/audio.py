"""Sound for snow-town: a winter horror score (Music v2.5, made once) that tightens in the yard and goes still at the door,
a soft whoosh on every cut, and library effects on the story beats. Voice on top, mixed to -14 LUFS.
    python3 scripts/audio.py  ->  public/audio/mix.mp3"""
import json, os, glob, subprocess, urllib.request, pathlib
A = pathlib.Path('public/audio'); LIB = pathlib.Path('../what-if-studio/library/sfx')
C = json.load(open('public/cuts.json')); T = C['T']; TOTAL = C['total']
music = A / 'music.mp3'
if not music.exists():
    key = os.environ['ELEVENLABS_API_KEY']
    body = {'prompt': 'dark cinematic winter horror underscore for a creepy snowy small-town story, starts with a cold fragile music box and soft distant church bell over a low drone, '
            'slow and uneasy, wind and frost textures, after about 39 seconds a tense pulsing low cello ostinato that grows as a child walks into the dark yard, '
            'a sharp swell at about 53 seconds, then near silence with a slow heartbeat-like pulse until about 75 seconds, then a pale lonely music box with a final unresolved chord. no vocals, no drums',
            'music_length_ms': int(TOTAL * 1000) + 2000, 'model_id': 'music_v2_5'}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
    music.write_bytes(urllib.request.urlopen(req, timeout=900).read()); print('music made')
ev = []
for i, c in enumerate(C['cuts'][1:]):
    ev.append(['tr_whoosh' if i % 3 == 0 else 'tr_cut', c - 0.04, -12])
ev += [
    ['drone_hit', 0.0, -4], ['wind_snow', 0.0, -12], ['whisper', 0.4, -10],
    ['wind_snow', T['snows'], -14], ['bell_ring', T['church'] + 0.2, -4], ['bell', T['church'] + 1.6, -10],
    ['flip', T['shops'] + 0.4, -8], ['shutter', T['shops'] + 0.6, -6], ['door', T['doors'] + 0.3, -6], ['padlock', T['doors'] + 0.65, -6],
    ['curtain', T['curtain'] + 0.2, -8], ['curtain', T['curtain'] + 0.7, -10], ['curtain', T['curtain'] + 1.1, -12],
    ['big_step', T['because'] + 0.5, -8], ['big_step', T['because'] + 1.3, -9], ['big_step', T['follows'] + 0.3, -8],
    ['music_box', T['vey'] + 0.1, -12], ['sting', T['tall'] + 0.7, -5], ['curtain', T['forty'] + 0.6, -8],
    ['kids', T['harlow'] + 0.2, -16], ['wind', T['morningH'], -12], ['creak', T['morningH'] + 0.4, -8], ['drone_hit', T['none'] + 0.1, -8],
    ['bell', T['nine'] + 0.3, -10], ['clock_tick', T['nine'], -14],
    ['bark', T['bark'] + 0.55, -4], ['bark', T['biscuit'] + 0.1, -6], ['bark', T['biscuit'] + 1.2, -8],
    ['snore', T['mom'] + 0.2, -14], ['trudge', T['boots'] + 0.9, -6], ['steps', T['followed'] + 0.2, -8],
    ['dog', T['grabbed'] + 0.3, -10], ['heartbeat', T['turned'] + 0.3, -8], ['drone_hit', T['saw'] + 0.1, -3], ['sting', T['second'] + 0.3, -6],
    ['heartbeat', T['bare'] + 0.1, -6], ['big_step', T['bare'] + 0.6, -6], ['growl', T['stepping'] + 0.7, -10],
    ['run', T['ran'], -6], ['door', T['through'] + 0.25, -3], ['padlock', T['locked'] + 0.2, -4], ['curtain', T['pulled'] + 0.15, -6],
    ['clock_tick', T['hour'], -10], ['wind_snow', T['hour'] + 0.5, -16],
    ['knock', T['knocks'] + 0.75, -4], ['knock', T['knocks'] + 1.15, -4], ['knock', T['knocks'] + 1.55, -4],
    ['drone_hit', T['voice'] + 0.1, -6], ['breath_in', T['sweetie'] + 2.6, -8], ['growl', T['sweetie'] + 0.6, -14],
    ['snore', T['upstairs'] + 0.3, -12], ['sting', T['upstairs'] + 1.6, -4],
    ['birds', T['melted'] + 0.1, -12], ['drip', T['melted'] + 0.8, -10], ['whoosh_down', T['except'] + 0.1, -8],
    ['heartbeat', T['stop'] + 0.2, -6], ['creak', T['window'] + 0.25, -4], ['drone_hit', T['window'] + 0.5, -4],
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
