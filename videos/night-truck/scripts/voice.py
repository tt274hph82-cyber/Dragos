"""Narration for "In this town, the ice cream truck comes at 3 a.m.": Austin in the first person. One take per line (eleven_v4, 128 kbps), joined with a small gap, sped up a little
(pitch kept), then every word re-timed with speech-to-text. Needs ELEVENLABS_API_KEY.
    python3 scripts/voice.py   ->  public/audio/voice.wav, public/words.json (each word has "who" and "line")"""
import json, os, subprocess, urllib.request, hashlib, pathlib, array, wave
key = os.environ['ELEVENLABS_API_KEY']
A = pathlib.Path('public/audio'); L = A / 'lines'; L.mkdir(parents=True, exist_ok=True)
V = {'narrator': 'dW6g30MVBcS6wU5etRMx'}  # George yt (the user's own voice)
SET = {'narrator': (0.45, 0.5, 1.02)}
SCRIPT = [
    ('narrator', "In this town, an ice cream truck drives down Maple Street every night at three a.m. And nobody ever buys anything."),
    ('narrator', "You hear the song first. Slow. Out of tune. Getting closer."),
    ('narrator', "Then every dog in town stops barking. And every porch light flickers out."),
    ('narrator', "The rules are simple. Don't open your window. Don't look at the driver. And never, ever wave."),
    ('narrator', "Old Mister Grady waved once. The truck stopped right outside his house. In the morning, his porch was covered in melted ice cream. And Mister Grady was gone."),
    ('narrator', "Last night, I couldn't sleep. At three, I heard the song."),
    ('narrator', "I peeked through the blinds. The truck was parked right outside our house. Its lights were on. The window was open."),
    ('narrator', "And standing in that window was a man with a huge smile, holding out a cone. Holding it out to me."),
    ('narrator', "I didn't wave. I swear I didn't."),
    ('narrator', "But my little brother did. He was right next to me, waving with both hands."),
    ('narrator', "The song stopped. The driver's smile got wider. And the truck door slid open."),
    ('narrator', "I grabbed my brother, slammed the blinds shut, and we hid under my bed until the sun came up."),
    ('narrator', "This morning, the truck was gone. My brother's fine. He's downstairs eating cereal."),
    ('narrator', "But there's a cone on our doorstep. Still cold. And my name is written on the napkin."),
]
SR, GAP, TEMPO = 44100, 0.18, 1.06
out, spans = array.array('h'), []
for i, (who, text) in enumerate(SCRIPT):
    st, sty, sp = SET[who]
    body = {'text': text, 'model_id': 'eleven_v4', 'language_code': 'en', 'voice_settings': {'stability': st, 'similarity_boost': 0.8, 'style': sty, 'use_speaker_boost': True, 'speed': sp}}
    f = L / (hashlib.sha1(json.dumps([V[who], body]).encode()).hexdigest()[:12] + '.mp3')
    if not f.exists():
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V[who]}?output_format=mp3_44100_128", data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
        f.write_bytes(urllib.request.urlopen(req, timeout=180).read())
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-af', f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={TEMPO}', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    if i: out.extend([0] * int((GAP + (0.25 if who != SCRIPT[i - 1][0] else 0)) * SR))
    a = len(out) / SR; out.extend(array.array('h', raw)); spans.append((a, len(out) / SR, who))
with wave.open(str(A / 'voice.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
d = json.loads(subprocess.run(['curl', '-s', 'https://api.elevenlabs.io/v1/speech-to-text', '-H', f'xi-api-key: {key}', '-F', 'model_id=scribe_v1', '-F', f'file=@{A / "voice.wav"}'], capture_output=True, text=True).stdout)
words = []
for x in d['words']:
    if x['type'] != 'word': continue
    li = next((k for k, s in enumerate(spans) if s[0] - 0.08 <= x['start'] < s[1] + 0.08), 0)
    words.append({'w': x['text'], 's': round(x['start'], 2), 'e': round(x['end'], 2), 'who': spans[li][2], 'line': li})
json.dump(words, open('public/words.json', 'w'))
print(f'{len(out) / SR:.2f} s')
for k, s in enumerate(spans): print(f'{k:2d} {s[0]:6.2f}-{s[1]:6.2f} {s[2]}')
print(' '.join(f"{w['w']}@{w['s']}" for w in words))
