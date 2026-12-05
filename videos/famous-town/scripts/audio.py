"""Sound for famous-town: a soft piano score (Music v2.5, made once) that lifts at the comeback, a soft swish on
every cut, and library effects on the story beats. Voice on top, mixed to -14 LUFS.
    python3 scripts/audio.py  ->  public/audio/mix.mp3"""
import json, os, glob, subprocess, urllib.request, pathlib
A = pathlib.Path('public/audio'); LIB = pathlib.Path('../what-if-studio/library/sfx')
C = json.load(open('public/cuts.json')); T = C['T']; TOTAL = C['total']
music = A / 'music.mp3'
if not music.exists():
    key = os.environ['ELEVENLABS_API_KEY']
    body = {'prompt': 'gentle, warm solo piano storytelling score for a cute animated short about a kid in a small town, soft and a little melancholy at first, '
            'light pizzicato strings join, then after about 68 seconds it lifts into a hopeful, uplifting, joyful build with soft drums and glockenspiel, ending warm. no vocals',
            'music_length_ms': int(TOTAL * 1000) + 2000, 'model_id': 'music_v2_5'}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
    music.write_bytes(urllib.request.urlopen(req, timeout=900).read()); print('music made')
ev = []
for i, c in enumerate(C['cuts'][1:]):
    ev.append(['tr_whoosh' if i % 3 == 0 else 'tr_cut', c - 0.04, -10])
W = json.load(open('public/words.json'))
def w(word, n=0):
    h = [x['s'] for x in W if x['w'].lower().strip('.,?!') == word]
    return h[n]
ev += [
    ['pop', 2.66 + 0.4, -6],                     # the hero's counter reads 0
    ['counter_tick', T['four'] - 0.1, -6], ['ding', T['four'] + 0.65, -8],
    ['envelope', T['letter'] + 0.1, -6],
    ['punch', T['kick'] + 0.25, -6], ['whoosh', T['kick'] + 0.05, -8],
    ['counter_tick', T['forty'] - 0.1, -6], ['ding', T['forty'] + 0.65, -8],
    ['snore', w('sleeps') , -8],
    ['camera_flash', T['soup'] + 0.1, -8],
    ['notify', T['threeViews'] + 0.1, -6],
    ['phone_ping', T['mom1'] + 0.1, -9], ['phone_ping', T['mom2'] + 0.1, -9], ['squelch', T['mom3'] + 0.15, -8],
    ['crash', T['fell'] + 0.4, -6],
    ['sad_trombone', T['two'] + 0.5, -10],
    ['crickets', w('word') - 0.6, -9],
    ['gong', T['dojo'] + 0.1, -6],
    ['tap', T['eleven'] + 0.1, -10],
    ['card_pop', T['lesson1'], -6], ['steps', T['gone'] + 0.1, -9],
    ['card_pop', T['lesson2'], -6],
    ['card_pop', T['lesson3'], -6], ['switch_off', T['nobody2'], -8], ['click', T['dark'] + 0.5, -6],
    ['whoosh', T['trained'] + 0.3, -9], ['whoosh', T['trained'] + 1.3, -9],
    ['title_boom', T['post'] + 0.05, -6],
    ['notify', T['three2'] + 0.1, -6], ['coins_up', T['three00'] + 0.1, -8],
    ['car_arrive', T['truck'] - 0.8, -8],
    ['crowd_cheer', T['night'] + 0.3, -10],
    ['phone_ping', T['notBad'] - 0.1, -6],
    ['record', T['zero'] + 0.1, -8],
    ['cheer', T['now'] + 0.1, -10],
]
for i in range(14):
    ev.append(['tap', T['lesson2'] + 0.62 + i * 0.22, -12])
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', str(A / 'voice.wav'), '-i', str(music)]
fl = [f'[0]apad,atrim=0:{TOTAL}[v]', f'[1]volume=-20dB,afade=t=in:st=0:d=0.3,afade=t=out:st={TOTAL - 2.5}:d=2.5,atrim=0:{TOTAL}[m]']
mix, n = '[v][m]', 2
for name, t, g in ev:
    f = sorted(glob.glob(str(LIB / f'{name}-*.mp3')))
    if not f: print('missing', name); continue
    cmd += ['-i', f[0]]; fl.append(f'[{n}]volume={g - 10}dB,adelay={int(max(0, t) * 1000)}:all=1[a{n}]'); mix += f'[a{n}]'; n += 1
fl.append(f'{mix}amix=inputs={n}:normalize=0:duration=first,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[o]')
subprocess.run(cmd + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '44100', '-b:a', '192k', str(A / 'mix.mp3')], check=True)
print(n - 2, 'effects; mix.mp3 written')
