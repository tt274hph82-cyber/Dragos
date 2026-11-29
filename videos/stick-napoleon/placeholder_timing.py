"""No voice yet: estimated word times (~2.7 words/s, pauses at punctuation) -> audio/words_ref.json + web/words.js.
When a real take arrives, make.sh aligns it and warps the shots onto it."""
import json, re
lines = json.load(open('script.json'))
spoken = {'1821': 4, '168': 5}   # syllable-ish weight for numbers
W, t = [], 0.0
for li, s in enumerate(lines):
    ws_ = s.split()
    for wi, w in enumerate(ws_):
        core = re.sub(r'[^\w]', '', w)
        d = 0.11 + 0.04 * (spoken.get(core) and spoken[core] * 3 or len(core))
        W.append({'w': w, 's': round(t, 3), 'e': round(t + d, 3), 'line': li})
        t += d + 0.02
        if w.endswith((',',)): t += 0.15
        elif w.endswith(('.', '?')) and wi < len(ws_) - 1: t += 0.3
    t += 0.32
json.dump(W, open('audio/words_ref.json', 'w'), indent=1)
open('web/words.js', 'w').write('const WORDS=' + json.dumps(W) + ';\n')
print(len(W), 'words, ends', W[-1]['e'])
for li in range(len(lines)):
    ws = [w for w in W if w['line'] == li]; print(li, ws[0]['s'], ws[-1]['e'], lines[li][:40])
