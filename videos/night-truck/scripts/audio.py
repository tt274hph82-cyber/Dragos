"""Sound for night-truck: a detuned ice-cream-truck jingle over a dark synth pad (Music v2.5, made once) that is ducked to
near silence when the song stops, a whoosh on every cut, and library effects on the beats. Voice on top, -14 LUFS.
    python3 scripts/audio.py  ->  public/audio/mix.mp3"""
import json, os, glob, subprocess, urllib.request, pathlib
A = pathlib.Path('public/audio'); LIB = pathlib.Path('../what-if-studio/library/sfx')
C = json.load(open('public/cuts.json')); T = C['T']; TOTAL = C['total']
music = A / 'music.mp3'
if not music.exists():
    key = os.environ['ELEVENLABS_API_KEY']
    body = {'prompt': 'creepy slow out-of-tune ice cream truck jingle played on a detuned music box and toy organ, warped and wobbling pitch like a worn tape, '
            'over a soft dark neon synth pad and low drone, eerie lullaby, quiet and hypnotic, gentle, not harsh, '
            'at about 72 seconds the melody stops abruptly and only a low pulse remains, at about 85 seconds a pale fragile music box returns with an unresolved ending. no vocals, no drums',
            'music_length_ms': int(TOTAL * 1000) + 2000, 'model_id': 'music_v2_5'}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
    music.write_bytes(urllib.request.urlopen(req, timeout=900).read()); print('music made')
ev = []
for i, c in enumerate(C['cuts'][1:]):
    ev.append(['tr_whoosh' if i % 3 == 0 else 'tr_cut', c - 0.04, -12])
ev += [
    ['drone_hit', 0.0, -6], ['whisper', 0.3, -12], ['night_amb', T['town'] - 0.3, -14], ['crickets', T['town'], -16], ['car_drive', T['town'] + 0.3, -16],
    ['truck', T['tune'] + 0.2, -14], ['crickets', T['closer'], -18],
    ['bark', T['dogs'] + 0.25, -6], ['bark', T['dogs'] + 0.75, -8], ['bark', T['dogs'] + 1.3, -8], ['whimper', T['stops'] + 0.5, -8],
    ['power_down', T['porch'] + 0.4, -8], ['switch_off', T['porch'] + 0.5, -8], ['switch_off', T['porch'] + 0.8, -10], ['switch_off', T['porch'] + 1.1, -12],
    ['board_flap', T['rules'] + 0.1, -12], ['curtain', T['win'] + 0.4, -8], ['sting', T['driver'] + 1.0, -8], ['tr_hit', T['never'] + 0.4, -6],
    ['creak', T['grady'] + 0.3, -10], ['car_arrive', T['stopped'] + 0.1, -10], ['drone_hit', T['stopped'] + 1.0, -6],
    ['birds', T['morningG'], -14], ['drip', T['morningG'] + 0.6, -10], ['melt', T['melted'] + 0.2, -10], ['creak', T['gone'] + 0.3, -8], ['sting', T['gone'] + 1.2, -6],
    ['night_amb', T['last'], -16], ['clock_tick', T['last'] + 0.2, -12], ['beep', T['at3'] + 0.4, -8],
    ['shades', T['peek'] + 0.15, -8], ['hum', T['parked'], -16], ['neon', T['lights'] + 0.1, -12], ['shutter', T['open'] + 0.1, -10],
    ['sting', T['standing'] + 0.3, -6], ['heartbeat', T['huge'], -8], ['shimmer', T['holding'] + 0.4, -14], ['heartbeat', T['me'], -6],
    ['breath_in', T['didnt'] + 0.2, -10], ['giggle', T['waving'] + 0.1, -10],
    ['record', T['songStop'] + 0.15, -6], ['drone_hit', T['songStop'] + 0.4, -6], ['creak', T['wider'] + 0.5, -10], ['sting', T['wider'] + 1.0, -6],
    ['slide', T['door'] + 0.5, -4], ['drone_hit', T['door'] + 0.7, -4],
    ['run', T['grabbed'], -8], ['shades', T['slammed'] + 0.1, -4], ['frame_slam', T['slammed'] + 0.15, -6], ['heartbeat', T['hid'], -6], ['breath_out', T['hid'] + 1.6, -12],
    ['birds', T['morning2'], -10], ['street_amb', T['morning2'], -18], ['spoon', T['cereal'] + 0.3, -8], ['chew', T['cereal'] + 0.8, -10],
    ['sting', T['cone'] + 0.35, -6], ['freeze', T['cold'] + 0.15, -10], ['drone_hit', T['name'] + 0.6, -4], ['whisper', T['name'] + 1.4, -12],
]
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', str(A / 'voice.wav'), '-i', str(music)]
fl = [f'[0]apad,atrim=0:{TOTAL}[v]', f"[1]volume=-17dB,volume='if(between(t,{T['songStop']+0.15},{T['morning2']}),0.18,1)':eval=frame,afade=t=in:st=0:d=0.2,afade=t=out:st={TOTAL - 2.5}:d=2.5,atrim=0:{TOTAL}[m]"]
mix, n = '[v][m]', 2
for name, t, g in ev:
    f = sorted(glob.glob(str(LIB / f'{name}-*.mp3')))
    if not f: print('missing', name); continue
    cmd += ['-i', f[0]]; fl.append(f'[{n}]volume={g - 10}dB,adelay={int(max(0, t) * 1000)}:all=1[a{n}]'); mix += f'[a{n}]'; n += 1
fl.append(f'{mix}amix=inputs={n}:normalize=0:duration=first,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[o]')
subprocess.run(cmd + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '44100', '-b:a', '192k', str(A / 'mix.mp3')], check=True)
print(n - 2, 'effects; mix.mp3 written')
