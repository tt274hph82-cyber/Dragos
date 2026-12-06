"""Sound for last-bus: a foggy night-drive score on music box and felt piano over a cold drone (Music v2.5, made once),
ducked while the dead sit down behind the kid, a whoosh on every cut, and library effects on the beats. Voice on top, -14 LUFS.
    python3 scripts/audio.py  ->  public/audio/mix.mp3"""
import json, os, glob, subprocess, urllib.request, pathlib
A = pathlib.Path('public/audio'); LIB = pathlib.Path('../what-if-studio/library/sfx')
C = json.load(open('public/cuts.json')); T = C['T']; TOTAL = C['total']
music = A / 'music.mp3'
if not music.exists():
    key = os.environ['ELEVENLABS_API_KEY']
    body = {'prompt': 'slow eerie night-drive ambient score, a lonely music box melody and soft felt piano over a cold low synth drone and distant wind, '
            'foggy, melancholy and mysterious, quiet and gentle, not harsh, at about 45 seconds it drops to a single held low note with faint breathing textures, '
            'at about 61 seconds a warm tender piano theme rises, bittersweet and loving, at about 86 seconds it fades softly. no vocals, no drums',
            'music_length_ms': int(TOTAL * 1000) + 2000, 'model_id': 'music_v2_5'}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
    music.write_bytes(urllib.request.urlopen(req, timeout=900).read()); print('music made')
ev = []
for i, c in enumerate(C['cuts'][1:]):
    ev.append(['tr_whoosh' if i % 3 == 0 else 'tr_cut', c - 0.04, -12])
ev += [
    ['drone_hit', 0.0, -6], ['ghost', 0.2, -12], ['rumble', 0.0, -16], ['breath_out', 0.6, -10],
    ['bus', T['town'], -10], ['night_amb', T['town'], -16], ['wind_snow', T['town'], -20], ['ui_blip', T['eleven'] + 0.3, -12],
    ['wind', T['foggy'], -12], ['car_drive', T['foggy'], -16], ['ghost', T['more'] + 0.2, -10], ['shimmer', T['more'] + 0.4, -12],
    ['river', T['bridge'], -14], ['crickets', T['bridge'], -20], ['sting', T['noroad'] + 0.3, -8], ['wind_high', T['noroad'], -16],
    ['hiss', T['open'] + 0.1, -6], ['wind', T['nobody'], -14], ['creak', T['heavier'] + 0.7, -6], ['metal_thud', T['heavier'] + 1.4, -10], ['drone_hit', T['heavier'] + 1.0, -8],
    ['room_tone', T['mom'], -16], ['clock_tick', T['mom'], -16], ['tap', T['rule'] + 0.2, -12], ['tr_hit', T['dont'] + 0.3, -8], ['whisper', T['hear'] + 0.3, -10],
    ['wind_snow', T['winter'], -12], ['steps', T['winter'] + 0.6, -18], ['bus', T['took'] - 0.3, -8], ['hiss', T['took'] + 1.6, -8], ['rumble', T['just'], -16], ['bell', T['kind'] + 0.6, -18],
    ['whoosh', T['after'] + 0.2, -10], ['wind', T['fog'], -10], ['drone', T['fog'], -16], ['power_down', T['slowed'] + 0.4, -14], ['hiss', T['stopped'] + 0.9, -10],
    ['hiss', T['hiss'] + 0.2, -4], ['wind_high', T['cold'], -12], ['breath_out', T['cold'] + 0.6, -10], ['wind', T['nobody2'], -12],
    ['heartbeat', T['behind'], -6], ['creak', T['one'] + 0.15, -6], ['creak', T['one'] + 0.65, -7], ['creak', T['one'] + 1.15, -6], ['creak', T['one'] + 1.65, -8],
    ['creak', T['like'] + 0.4, -4], ['fabric_whump', T['like'] + 0.5, -8], ['breath_out', T['breath'] + 0.4, -2], ['heartbeat', T['breath'], -8],
    ['ghost', T['mirror'] + 0.1, -12], ['whisper', T['whisper'] + 0.3, -14], ['hiss', T['gotyou'] + 0.4, -10], ['bus', T['gotyou'] + 0.8, -10],
    ['rumble', T['ten'], -14], ['hiss', T['ten'] + 0.4, -10], ['ui_blip', T['route'] + 0.4, -10], ['run', T['ran'] + 0.1, -8], ['door', T['ran'] + 1.5, -8],
    ['birds', T['breakfast'], -12], ['teacup', T['breakfast'] + 0.5, -12], ['gasp_woman', T['pale'] + 0.2, -8],
    ['sting', T['crash'] + 0.2, -6], ['river', T['thirty'], -10], ['rain_light', T['girl'], -18], ['music_sad', T['girl'] + 0.2, -18],
    ['newspaper', T['paper'] + 0.2, -6], ['paper', T['front'] + 0.1, -10], ['ghost', T['same'] + 0.2, -14], ['shimmer', T['saves'] + 0.5, -12],
    ['bus', T['still'], -10], ['music_box', T['still'] + 0.4, -14], ['wind', T['still'] + 0.6, -16],
]
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', str(A / 'voice.wav'), '-i', str(music)]
fl = [f'[0]apad,atrim=0:{TOTAL}[v]', f"[1]volume=-17dB,volume='if(between(t,{T['behind']},{T['ten']}),0.3,1)':eval=frame,afade=t=in:st=0:d=0.2,afade=t=out:st={TOTAL - 2.5}:d=2.5,atrim=0:{TOTAL}[m]"]
mix, n = '[v][m]', 2
for name, t, g in ev:
    f = sorted(glob.glob(str(LIB / f'{name}-*.mp3')))
    if not f: print('missing', name); continue
    cmd += ['-i', f[0]]; fl.append(f'[{n}]volume={g - 10}dB,adelay={int(max(0, t) * 1000)}:all=1[a{n}]'); mix += f'[a{n}]'; n += 1
fl.append(f'{mix}amix=inputs={n}:normalize=0:duration=first,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[o]')
subprocess.run(cmd + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '44100', '-b:a', '192k', str(A / 'mix.mp3')], check=True)
print(n - 2, 'effects; mix.mp3 written')
