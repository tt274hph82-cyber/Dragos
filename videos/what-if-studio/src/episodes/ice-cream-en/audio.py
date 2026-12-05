"""Doctor-style sound for ice-cream-en: the 3D Short's voice + music + non-transition cues, plus a distinct sound per
transition type on every cut, a banner hit on every red Ribbon, and the physics hits.
python3 src/episodes/ice-cream-en/audio.py -> public/ice-cream-en/voice.wav (the engine's audio track)"""
import json, glob, re, subprocess, pathlib, math
EP = pathlib.Path('src/episodes/ice-cream-en'); SRC = pathlib.Path('../ice-cream-3d'); LIB = pathlib.Path('library/sfx')
tl = json.load(open(EP / 'timeline.json')); words = json.load(open(EP / 'words.json')); FPS = tl['fps']; TOTAL = tl['total'] / FPS
TR = {'cut': [('tr_cut', -7)], 'flash4': [('camera_flash', -5), ('tr_hit', -9)], 'glitch': [('glitch', -6)], 'slide': [('tr_whip', -6)],
      'whip': [('tr_whip', -5)], 'snap': [('tr_zoom', -7), ('tr_hit', -8)], 'dip': [('whoosh_down', -6)]}
ev = [c for c in json.load(open(SRC / 'public/cues.json')) if not c[0].startswith('tr_')]
for sg in tl['segments'][1:]:
    for name, g in TR.get(sg.get('tr', 'cut'), []): ev.append([name, sg['a'] / FPS, g])
def wt(w, n=0):
    hits = [x['s'] for x in words if re.sub(r'[^\w]', '', x['w']).lower() == w.lower()]
    return hits[n] if len(hits) > n else None
seg = {s['shot']: s['a'] / FPS for s in tl['segments']}
rib = [wt(w) for w in ['yakhchals', 'faloodeh', 'Nero', 'thousand', 'Marco', 'Wrong', 'colder', 'George', '1843', 'Nancy']]
rib += [seg['V2'] + 6 / FPS, seg['V47'] + 4 / FPS]
for t in rib:
    if t is None: print('ribbon word missing'); continue
    ev.append(['banner', t + 0.05, -6]); ev.append(['stamp', t + 0.08, -10])
phys = [('tap', 2.43, -6), ('clink', 67.73, -6), ('thud', 67.76, -8), ('thud', 96.31, -6), ('splat', 101.19, -6)]
phys += [('plop', 27.36 + i * 0.18, -9) for i in range(5)] + [('book', 44.83 + k * 0.12, -8) for k in range(3)]
phys += [('stonehit', 16.1 + i * 0.55, -8) for i in range(3)] + [('clink', 88.57 + i * 0.1, -9) for i in range(3)]
phys += [('thud', 113.47 + i * 0.4 + math.sqrt(2 * (560 - 60 * i) / 2600), -7) for i in range(3)]
ev += [list(p) for p in phys]
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', str(SRC / 'public/audio/voice.wav'), '-i', str(SRC / 'public/audio/music.mp3')]
fl = [f'[0]apad,atrim=0:{TOTAL}[v]', f'[1]volume=-21dB,afade=t=in:st=0:d=0.3,afade=t=out:st={TOTAL - 3}:d=3,atrim=0:{TOTAL}[m]']
mix, n = '[v][m]', 2
for name, t, g in ev:
    f = sorted(glob.glob(str(LIB / f'{name}-*.mp3')))
    if not f: print('missing', name); continue
    cmd += ['-i', f[0]]; fl.append(f'[{n}]volume={g - 12}dB,adelay={int(max(0, t) * 1000)}:all=1[a{n}]'); mix += f'[a{n}]'; n += 1
fl.append(f'{mix}amix=inputs={n}:normalize=0:duration=first,atrim=0:{TOTAL}[o]')
subprocess.run(cmd + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '44100', str(pathlib.Path('public/ice-cream-en/voice.wav'))], check=True)
print(n - 2, 'effects mixed')
