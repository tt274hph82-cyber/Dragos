"""Narration for "In this town, the hotel has a 13th floor": Austin in the first person. One take per line (eleven_v4, 128 kbps), joined with a small gap, sped up a little
(pitch kept), then every word re-timed with speech-to-text. Needs ELEVENLABS_API_KEY.
    python3 scripts/voice.py   ->  public/audio/voice.wav, public/words.json (each word has "who" and "line")"""
import json, os, subprocess, urllib.request, hashlib, pathlib, array, wave
key = os.environ['ELEVENLABS_API_KEY']
A = pathlib.Path('public/audio'); L = A / 'lines'; L.mkdir(parents=True, exist_ok=True)
V = {'narrator': 'dW6g30MVBcS6wU5etRMx'}  # George yt (the user's own voice)
SET = {'narrator': (0.45, 0.5, 1.02)}
SCRIPT = [
    ('narrator', "In this town, the old Pinewood Hotel has twelve floors. But the elevator has a button for thirteen."),
    ('narrator', "Every morning, the manager puts tape over it. And every night, the tape is gone."),
    ('narrator', "People say if you ride it up, the doors open on a hallway that never ends. And at the very end, there's a door with your name on it."),
    ('narrator', "My grandpa worked the night desk for forty years. He had one rule. If the elevator stops at thirteen on its own, you don't get in."),
    ('narrator', "Grandpa passed away last spring. And this summer, I took his old job."),
    ('narrator', "First night. Midnight. The lobby was empty. Then, ding. The elevator came down. Nobody had called it."),
    ('narrator', "The light above the doors said thirteen."),
    ('narrator', "The doors slid open. Inside stood a bellhop I'd never seen. Grey face. Old uniform. And a cart full of suitcases. Every one of them had my initials."),
    ('narrator', "He smiled and said, going up?"),
    ('narrator', "I didn't move. I didn't breathe. The doors closed, and the light went out."),
    ('narrator', "The next morning, I found grandpa's old guest book under the desk. Forty years of nights. Every page said the same thing. Did not go up."),
    ('narrator', "Except the last one. In his handwriting. Went up. Asked them to save a room for my grandson. Told them there's no hurry."),
]
SR, GAP, TEMPO = 44100, 0.14, 1.17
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
