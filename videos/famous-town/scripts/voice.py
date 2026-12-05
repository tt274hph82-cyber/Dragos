"""Narration for "In this town, everybody's famous": Austin tells it in the first person; the dojo master (Bill) and
grandma (Carol) get one line each. One take per line (eleven_v4, 128 kbps), joined with a small gap, sped up a little
(pitch kept), then every word re-timed with speech-to-text. Needs ELEVENLABS_API_KEY.
    python3 scripts/voice.py   ->  public/audio/voice.wav, public/words.json (each word has "who" and "line")"""
import json, os, subprocess, urllib.request, hashlib, pathlib, array, wave
key = os.environ['ELEVENLABS_API_KEY']
A = pathlib.Path('public/audio'); L = A / 'lines'; L.mkdir(parents=True, exist_ok=True)
V = {'narrator': 'Bj9UqZbhQsanLzgalpEG', 'master': 'pqHfZKP75CvOlQylNhV4', 'gran': '5u41aNhyCU6hXOcjPPv0'}
SET = {'narrator': (0.4, 0.55, 1.08), 'master': (0.5, 0.4, 0.95), 'gran': (0.4, 0.6, 1.0)}
SCRIPT = [
    ('narrator', "In this town, everybody's famous. Except me."),
    ('narrator', "See the mailman? Four million views. He films every letter he drops."),
    ('narrator', "My grandma does karate on the roof before breakfast. Forty million."),
    ('narrator', "Even our dog has a golden play button. He sleeps on it."),
    ('narrator', "At dinner, nobody eats. They film the soup."),
    ('narrator', "So I tried. I filmed my sandwich. Three views. Mom. Mom. And Mom, by accident."),
    ('narrator', "Then I filmed a dance. The camera fell over. Two views. Both of them were me."),
    ('narrator', "So I asked how they all do it. Nobody said a word. They just pointed down the street. At the old dojo."),
    ('narrator', "Inside sat a tiny old master with a beard down to his knees. He watched my whole video. All eleven seconds."),
    ('master', "Your problem ain't the camera. You film things. Film a story."),
    ('narrator', "Lesson one. The first second. If nothing happens, they're gone."),
    ('narrator', "Lesson two. Every shot has to make them want the next one."),
    ('narrator', "Lesson three. Light the face. Nobody trusts a face in the dark."),
    ('narrator', "I trained every day. Then one morning, he said one word."),
    ('master', "Post."),
    ('narrator', "Three views. Then three hundred. Then the mailman stopped his truck. By night, the whole town was watching. Even grandma commented."),
    ('gran', "Not bad, kid."),
    ('narrator', "And the master? I finally checked his channel. Zero videos. Zero followers. He said he was too shy."),
    ('narrator', "In this town, everybody's famous. Now even me."),
]
SR, GAP, TEMPO = 44100, 0.12, 1.1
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
