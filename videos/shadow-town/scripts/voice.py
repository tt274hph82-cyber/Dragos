"""Narration for "In this town, your shadow tells you how long you've got left": Austin in the first person; his shadow
whispers one line in his own voice. One take per line (eleven_v4, 128 kbps), joined with a small gap, sped up a little
(pitch kept), then every word re-timed with speech-to-text. Needs ELEVENLABS_API_KEY.
    python3 scripts/voice.py   ->  public/audio/voice.wav, public/words.json (each word has "who" and "line")"""
import json, os, subprocess, urllib.request, hashlib, pathlib, array, wave
key = os.environ['ELEVENLABS_API_KEY']
A = pathlib.Path('public/audio'); L = A / 'lines'; L.mkdir(parents=True, exist_ok=True)
V = {'narrator': 'Bj9UqZbhQsanLzgalpEG', 'shadow': 'Bj9UqZbhQsanLzgalpEG'}
SET = {'narrator': (0.45, 0.5, 1.02), 'shadow': (0.3, 0.8, 0.85)}
SCRIPT = [
    ('narrator', "In this town, your shadow tells you how long you've got left."),
    ('narrator', "Long shadow, long life. Kids drag theirs all the way down the street."),
    ('narrator', "Old Mister Pell's shadow is no bigger than a doormat. He still waves at it every morning."),
    ('narrator', "And when somebody's shadow disappears... so do they."),
    ('narrator', "That's why everybody here checks their shadow. On the way to school. At dinner. Under every streetlight."),
    ('narrator', "My family has one extra rule. Never look at your shadow after midnight."),
    ('narrator', "For sixteen years, I kept that rule. Then last night, the power went out."),
    ('narrator', "I lit a candle, and there it was on my bedroom wall. My shadow."),
    ('narrator', "I raised my hand. It didn't."),
    ('narrator', "Then it turned its head, and looked at the door."),
    ('narrator', "It slid off the wall, across the floor, and down the stairs. So I followed it."),
    ('narrator', "Past my parents' room. Out the front door. Down the empty street, where every streetlight was dark."),
    ('narrator', "It stopped at the old clock tower. And there, waiting in the square, were hundreds of shadows. No people. Just shadows."),
    ('narrator', "Mister Pell's. My teacher's. My mom's. My dad's."),
    ('narrator', "They were whispering, deciding something. Then, all at once, they turned and looked at me."),
    ('narrator', "My shadow stepped forward, and said, in my own voice:"),
    ('shadow', "[whispering] Go home. You weren't supposed to wake up."),
    ('narrator', "This morning, I checked my shadow. It's half as long as it was yesterday."),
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
