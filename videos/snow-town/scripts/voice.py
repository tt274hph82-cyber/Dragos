"""Narration for "In this town, it snows one night a year": Austin in the first person; the thing at the door
whispers one line in a mom's voice (Rachel). One take per line (eleven_v4, 128 kbps), joined with a small gap, sped up a little
(pitch kept), then every word re-timed with speech-to-text. Needs ELEVENLABS_API_KEY.
    python3 scripts/voice.py   ->  public/audio/voice.wav, public/words.json (each word has "who" and "line")"""
import json, os, subprocess, urllib.request, hashlib, pathlib, array, wave
key = os.environ['ELEVENLABS_API_KEY']
A = pathlib.Path('public/audio'); L = A / 'lines'; L.mkdir(parents=True, exist_ok=True)
V = {'narrator': 'Bj9UqZbhQsanLzgalpEG', 'thing': '21m00Tcm4TlvDq8ikWAM'}
SET = {'narrator': (0.45, 0.5, 1.02), 'thing': (0.3, 0.7, 0.88)}
SCRIPT = [
    ('narrator', "In this town, it snows only one night a year. And on that night, nobody leaves footprints."),
    ('narrator', "When the first flake falls, the church bell rings. Shops close. Doors lock. Every curtain gets pulled."),
    ('narrator', "Because whatever walks in that snow follows your footprints home."),
    ('narrator', "Old Missus Vey saw it once. Something tall, standing at the end of her tracks. She hasn't opened her curtains in forty years."),
    ('narrator', "Last winter, the Harlow boy went out for his sled. In the morning, his house was empty. Footprints going in. None coming out."),
    ('narrator', "This year, the bell rang at nine. I sat by my window and watched the snow come down."),
    ('narrator', "Then I heard barking. Biscuit. My dog. Stuck out in the yard."),
    ('narrator', "Mom was asleep. Dad was on the night shift. So I put on my boots."),
    ('narrator', "I followed his tracks to the fence, grabbed him by the collar, and turned to go back."),
    ('narrator', "That's when I saw it. A second set of footprints. Bare. Huge. Stepping right inside mine."),
    ('narrator', "I ran. Through the door. Locked it. Pulled the curtain."),
    ('narrator', "For an hour, nothing. Then, three soft knocks."),
    ('narrator', "And my mom's voice said:"),
    ('thing', "[whispering] Sweetie, let me in. It's cold out here."),
    ('narrator', "But my mom was upstairs. Asleep."),
    ('narrator', "This morning, the snow had melted. All of it, except one trail of giant, bare footprints, going around and around our house. And they stop right under my window."),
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
