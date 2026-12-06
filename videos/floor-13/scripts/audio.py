"""Sound for floor-13: an old hotel-lobby waltz on a worn music box and jazz piano over a soft dark pad (Music v2.5, made once),
ducked to near silence while the bellhop stands in the doors, a whoosh on every cut, and library effects on the beats. Voice on top, -14 LUFS.
    python3 scripts/audio.py  ->  public/audio/mix.mp3"""
import json, os, glob, subprocess, urllib.request, pathlib
A = pathlib.Path('public/audio'); LIB = pathlib.Path('../what-if-studio/library/sfx')
C = json.load(open('public/cuts.json')); T = C['T']; TOTAL = C['total']
music = A / 'music.mp3'
if not music.exists():
    key = os.environ['ELEVENLABS_API_KEY']
    body = {'prompt': 'eerie old-fashioned hotel lobby music, a slow 1930s waltz on a worn music box and soft muted jazz piano, faint vinyl crackle, '
            'over a soft dark ambient pad and low drone, mysterious and melancholy, quiet and gentle, not harsh, '
            'at about 45 seconds it thins out to a single held low note, at about 68 seconds a warm tender piano returns, bittersweet and loving, ending softly. no vocals, no drums',
            'music_length_ms': int(TOTAL * 1000) + 2000, 'model_id': 'music_v2_5'}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
    music.write_bytes(urllib.request.urlopen(req, timeout=900).read()); print('music made')
ev = []
for i, c in enumerate(C['cuts'][1:]):
    ev.append(['tr_whoosh' if i % 3 == 0 else 'tr_cut', c - 0.04, -12])
ev += [
    ['drone_hit', 0.0, -6], ['ghost', 0.2, -12], ['room_tone', 0.0, -18], ['elevator', 0.4, -14],
    ['night_amb', T['town'] - 0.2, -14], ['neon', T['town'] + 0.4, -12], ['traffic', T['town'], -20],
    ['ding', T['button'] + 0.6, -10], ['rip', T['every'] + 0.9, -8], ['tap', T['every'] + 1.3, -8], ['clock_tick', T['night'], -12], ['shimmer', T['night'] + 0.5, -10],
    ['whisper', T['people'] + 0.1, -10], ['gears', T['ride'] + 0.2, -10], ['ding', T['ride'] + 0.95, -10], ['sting', T['hall'] + 0.2, -8], ['hum', T['hall'], -14],
    ['steps', T['end'] + 0.2, -14], ['drone_hit', T['name'] + 0.5, -6],
    ['clock_tick', T['grandpa'], -14], ['page', T['grandpa'] + 1.2, -12], ['tap', T['rule'] + 0.4, -8], ['elevator', T['stops'] + 0.2, -12], ['ding', T['stops'] + 0.5, -10], ['tr_hit', T['dont'] + 0.3, -8],
    ['music_sad', T['passed'] + 0.2, -16], ['keys', T['job'] + 0.3, -10],
    ['clock3', T['first'] + 0.2, -10], ['room_tone', T['first'], -16], ['clock_tick', T['empty'], -12],
    ['ding', T['ding'] + 0.68, -2], ['elevator', T['came'] - 0.3, -8], ['gears', T['came'], -10], ['heartbeat', T['nobody'], -8],
    ['sting', T['light'] + 0.3, -6], ['slide', T['slid'] + 0.4, -6], ['hum', T['slid'] + 0.3, -12], ['ghost', T['inside'] + 0.2, -10],
    ['drone_hit', T['grey'] + 0.1, -6], ['cart', T['cart'] + 0.3, -12], ['tr_hit', T['initials'] + 1.2, -6],
    ['whisper', T['up'] + 0.1, -10], ['heartbeat', T['move'], -6], ['breath_in', T['breathe'] + 0.2, -8],
    ['slide', T['closed'] + 0.45, -6], ['metal_thud', T['closed'] + 1.3, -8], ['power_down', T['out'] + 0.2, -8],
    ['birds', T['morning'], -12], ['street_amb', T['morning'], -18], ['rummage', T['found'] + 0.3, -8], ['book', T['forty'] + 0.1, -8], ['page', T['same'] + 0.2, -8],
    ['page', T['except'] + 0.1, -6], ['shimmer', T['went'] + 0.3, -12], ['music_box', T['hurry'] + 0.4, -14], ['ding', T['hurry'] + 1.6, -14],
]
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', str(A / 'voice.wav'), '-i', str(music)]
fl = [f'[0]apad,atrim=0:{TOTAL}[v]', f"[1]volume=-17dB,volume='if(between(t,{T['slid']+0.3},{T['morning']}),0.25,1)':eval=frame,afade=t=in:st=0:d=0.2,afade=t=out:st={TOTAL - 2.5}:d=2.5,atrim=0:{TOTAL}[m]"]
mix, n = '[v][m]', 2
for name, t, g in ev:
    f = sorted(glob.glob(str(LIB / f'{name}-*.mp3')))
    if not f: print('missing', name); continue
    cmd += ['-i', f[0]]; fl.append(f'[{n}]volume={g - 10}dB,adelay={int(max(0, t) * 1000)}:all=1[a{n}]'); mix += f'[a{n}]'; n += 1
fl.append(f'{mix}amix=inputs={n}:normalize=0:duration=first,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[o]')
subprocess.run(cmd + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '44100', '-b:a', '192k', str(A / 'mix.mp3')], check=True)
print(n - 2, 'effects; mix.mp3 written')
