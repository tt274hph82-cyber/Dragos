"""George's narration for the ice-cream 3D Short: one eleven_v4 take per line (128 kbps), joined with small gaps,
then every word re-timed with speech-to-text (scribe_v1). Needs ELEVENLABS_API_KEY.
    python3 scripts/voice.py  ->  public/audio/voice.wav, public/words.json, public/captions.json"""
import json, os, subprocess, urllib.request, hashlib, pathlib, array, wave
key = os.environ['ELEVENLABS_API_KEY']
A = pathlib.Path('public/audio'); L = A / 'lines'; L.mkdir(parents=True, exist_ok=True)
VOICE = 'dW6g30MVBcS6wU5etRMx'  # "George yt"
SET = {'stability': 0.35, 'similarity_boost': 0.8, 'style': 0.6, 'use_speaker_boost': True, 'speed': 1.18}
SCRIPT = [
    "[angry] Middle of the desert. Hot as an oven. No fridge, no power… and these folks are eatin' ice-cold dessert. In summer!",
    "[angry] How? Giant mud domes called yakhchals. They froze ice on winter nights and kept it cold all summer long.",
    "[angry] So who invented ice cream? Buckle up, 'cause nobody gets a clean answer here.",
    "[angry] The Persians mixed that ice with rosewater, fruit… and noodles. Yeah, noodles! It's called faloodeh, and folks still eat it today.",
    "[angry] Then Rome. The story goes, Emperor Nero sent runners up the mountains for snow, and mixed it with honey and fruit. Maybe. Historians ain't sure.",
    "[angry] Over in China, they had frozen milk treats more than a thousand years ago.",
    "[angry] And you heard Marco Polo brought ice cream back to Italy? Wrong! That's a tall tale somebody cooked up way later.",
    "[angry] The real game changer? Salt. Throw salt on ice, and it gets way colder. Cold enough to freeze cream. Boom. Science.",
    "[angry] For a long time, only kings and rich folks got a taste. George Washington spent about two hundred bucks on ice cream in one summer. Back in 1790!",
    "[angry] Then, 1843. A woman named Nancy Johnson patents a hand-crank freezer. A bucket, a crank, some salt and ice. Now anybody can make it.",
    "[angry] And the cone? It blew up at the 1904 World's Fair. Legend says an ice cream guy ran out of cups, so the waffle guy next door rolled him some cones.",
    "[angry] So who invented it? Persia kept the ice, China froze the milk, salt did the science, and Nancy Johnson gave it to everybody.",
    "[angry] Today, the average American eats around twenty pounds of ice cream and frozen treats a year. That's for real!",
    "[angry] So next time your cone drips all over your hand, remember: somebody ran up a mountain for that. Follow for more crazy stories from history. Peace!",
]
SR, GAP = 44100, 0.16
out, spans = array.array('h'), []
for i, text in enumerate(SCRIPT):
    body = {'text': text, 'model_id': 'eleven_v4', 'language_code': 'en', 'voice_settings': SET}
    f = L / (hashlib.sha1(json.dumps([VOICE, body]).encode()).hexdigest()[:12] + '.mp3')
    if not f.exists():
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128", data=json.dumps(body).encode(), headers={'xi-api-key': key, 'Content-Type': 'application/json'})
        f.write_bytes(urllib.request.urlopen(req, timeout=180).read())
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    if i: out.extend([0] * int(GAP * SR))
    a = len(out) / SR; out.extend(array.array('h', raw)); spans.append((a, len(out) / SR))
out.extend([0] * int(0.6 * SR))
with wave.open(str(A / 'voice.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
d = json.loads(subprocess.run(['curl', '-s', 'https://api.elevenlabs.io/v1/speech-to-text', '-H', f'xi-api-key: {key}', '-F', 'model_id=scribe_v1', '-F', f'file=@{A / "voice.wav"}'], capture_output=True, text=True).stdout)
words = [{'w': x['text'], 's': round(x['start'], 2), 'e': round(x['end'], 2)} for x in d['words'] if x['type'] == 'word']
json.dump(words, open('public/words.json', 'w'))
json.dump([{'text': (' ' if k else '') + x['w'], 'startMs': int(x['s'] * 1000), 'endMs': int(x['e'] * 1000), 'timestampMs': int((x['s'] + x['e']) * 500), 'confidence': 1} for k, x in enumerate(words)], open('public/captions.json', 'w'))
print(f'{len(out) / SR:.2f} s')
for k, s in enumerate(spans): print(f'L{k} {s[0]:6.2f}-{s[1]:6.2f}')
print(' '.join(f"{w['w']}@{w['s']}" for w in words))
