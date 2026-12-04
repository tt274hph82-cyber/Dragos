"""Sound for the ice-cream 3D Short: library effects on every cut and key word (public/cues.json), a themed score
(Music v2.5, made once), voice on top, mixed to -14 LUFS.  python3 scripts/audio.py -> public/audio/mix.mp3"""
import json, os, glob, subprocess, urllib.request, pathlib
A = pathlib.Path('public/audio'); LIB = pathlib.Path('../what-if-studio/library/sfx')
music = A / 'music.mp3'
if not music.exists():
    key = os.environ['ELEVENLABS_API_KEY']
    body = {'prompt': 'playful mischievous history-documentary score, a light hip-hop groove with pizzicato strings, Persian santur and oud flavour, '
            'glockenspiel sparkles like an ice cream truck, warm bass, curious and fun, steady energy, no vocals', 'music_length_ms': 130000, 'model_id': 'music_v2_5'}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
    music.write_bytes(urllib.request.urlopen(req, timeout=900).read()); print('music made')
TOTAL = 129.0
ev = json.load(open('public/cues.json'))
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', str(A / 'voice.wav'), '-i', str(music)]
fl = [f'[0]apad,atrim=0:{TOTAL}[v]', f'[1]volume=-21dB,afade=t=in:st=0:d=0.3,afade=t=out:st={TOTAL - 3}:d=3,atrim=0:{TOTAL}[m]']
mix, n = '[v][m]', 2
for name, t, g in ev:
    f = sorted(glob.glob(str(LIB / f'{name}-*.mp3')))
    if not f: print('missing', name); continue
    cmd += ['-i', f[0]]; fl.append(f'[{n}]volume={g - 12}dB,adelay={int(max(0, t) * 1000)}:all=1[a{n}]'); mix += f'[a{n}]'; n += 1
fl.append(f'{mix}amix=inputs={n}:normalize=0:duration=first,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[o]')
subprocess.run(cmd + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '44100', '-b:a', '192k', str(A / 'mix.mp3')], check=True)
print('mix.mp3 written')
