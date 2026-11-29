import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100
import json as _j, os as _os
WARP = _j.load(open('audio/warp.json')) if _os.path.exists('audio/warp.json') else None
def toNew(x):
    if not WARP: return x
    A = WARP['anchors']
    if x <= A[0][0]: return x - A[0][0] + A[0][1]
    for i in range(len(A) - 1):
        if x <= A[i + 1][0]: k = (x - A[i][0]) / (A[i + 1][0] - A[i][0]); return A[i][1] + k * (A[i + 1][1] - A[i][1])
    return x - A[-1][0] + A[-1][1]
DUR = (WARP['new_end'] + 0.6 if WARP else 42.6) + 0.6
N = int(DUR * SR)
rng = np.random.default_rng(3)
def T(n): return np.arange(n) / SR
def env(n, a=.005, d=.2, curve=4):
    t = T(n); e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * curve / max(d, 1e-4)); return e
def place(buf, x, at, g=1.0):
    i = int(toNew(at) * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)

# ---------------- SFX ----------------
def whoosh(dur=.35, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000); k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * (1 - k) + hi * k) * e * 1.6
def thud(f0=70, dur=.35, g=1):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
    x += lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .6
    return x * g
def clang(f0=520, dur=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k, (r, a, d) in enumerate([(1, 1, 5), (2.76, .6, 7), (5.4, .4, 10), (8.9, .25, 14), (1.5, .5, 6)]):
        x += a * np.sin(2 * np.pi * f0 * r * t + k) * np.exp(-t * d)
    x += hp(rng.standard_normal(n), 2000) * np.exp(-t * 60) * .8
    return x * .5 + thud(90, dur, .7)[:n]
def pluck(f, dur=.5, bright=.5):
    n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = bright * buf[i % p] + (1 - bright) * .5 * (buf[i % p] + buf[(i + 1) % p]) * .996 if False else .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out
def chime(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .5) * .5, i * .05)
    return out
def tick(): n = int(.04 * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4
def pop(f=600):
    n = int(.12 * SR); t = T(n); fr = f * (1 + 2 * t * 10); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)
def boing(f=220, dur=.5):
    n = int(dur * SR); t = T(n); fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5) * .6
def tweet():
    out = np.zeros(int(1.2 * SR))
    for i in range(4):
        n = int(.1 * SR); t = T(n); fr = 3200 + 900 * np.sin(2 * np.pi * 30 * t)
        place(out, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / .1) * .25, i * .25)
    return out
def scribble(dur=.18):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * (0.5 + .5 * np.sin(2 * np.pi * 30 * t)) * np.sin(np.pi * t / dur) * .5
def riser(dur=2.8):
    n = int(dur * SR); t = T(n); f = 200 * (2 ** (t / dur * 2.5))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + bp(rng.standard_normal(n), 800, 5000) * .3 * (t / dur)
    return x * (t / dur) ** 2
def waves(dur):
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 700, 2)
    return x * (0.5 + .5 * np.sin(2 * np.pi * t / 4.5) ** 2) * .5
def heartbeat():
    out = np.zeros(int(.8 * SR)); place(out, thud(55, .3, .8), 0); place(out, thud(50, .3, .6), .22); return out


sfx = np.zeros(N)
whips = [2.39, 5.38, 10.07, 11.05, 13.98, 15.81, 18.41, 21.0, 23.53, 25.76, 29.42, 33.23, 35.61, 37.96]
for w in whips: place(sfx, whoosh(.36), w - .22, .35)
# A hook: tape shoots up, question mark
place(sfx, riser(1.1), 0.0, .3); place(sfx, pop(700), 1.1, .35); place(sfx, boing(260, .4), 1.85, .35)
# B throne: tiny pop, angry stomps + steam
place(sfx, pop(900), 2.39 + 1.5, .3)
for i in range(8): place(sfx, thud(120 + (i % 2) * 30, .12, .5), 2.39 + 1.95 + i * .13)
place(sfx, hp(rng.standard_normal(int(.8 * SR)), 2500) * np.exp(-T(int(.8 * SR)) * 3) * .25, 2.39 + 2.0)
# C1 night: calendar drops
place(sfx, whoosh(.3, False), 5.38 + 1.1, .3); place(sfx, thud(90, .3, .6), 5.38 + 1.5)
# C2 tape runs, note pops
for i in range(10): place(sfx, tick(), 7.39 + .6 + i * .1, .25)
place(sfx, pop(600), 7.39 + 1.55, .35); place(sfx, scribble(), 7.39 + 1.7, .4)
# D socks stomp
place(sfx, thud(55, .6, 1.0), 10.07 + .3); place(sfx, boing(180, .5), 10.07 + .35, .3)
# E bars grow, +7%
place(sfx, whoosh(.5), 11.05 + .2, .25); place(sfx, whoosh(.5), 11.05 + 1.95, .25); place(sfx, pop(800), 11.05 + 2.4, .4); place(sfx, sparkle_sfx(), 11.05 + 2.45, .3)
# F charts
place(sfx, scribble(), 13.98 + .8, .4); place(sfx, chime(1046, .6), 13.98 + .85, .25)
place(sfx, scribble(), 15.81 + .9, .4); place(sfx, sparkle_sfx(), 15.81 + 1.0, .35)
# G1 counter ticks, landing ding
for i in range(20): place(sfx, tick(), 18.41 + .1 + i * .07 * (1 + i * .03), .25)
place(sfx, chime(1568, 1.0), 18.41 + 1.5, .4)
# G2 average line, smug arrow
place(sfx, whoosh(.4), 21.0 + .1, .2); place(sfx, pop(1000), 21.0 + .6, .3)
# H question marks
for at in (0, .4, 1.0, 1.6): place(sfx, boing(300 + at * 80, .3), 23.53 + at, .25)
# I scribbles, tantrum
for i in range(5): place(sfx, scribble(), 25.76 + .3 + i * .33, .45)
for i in range(6): place(sfx, thud(150, .1, .4), 25.76 + 2.25 + i * .15)
# J laughter-ish pops, hearts
for i in range(4): place(sfx, pop(500 + i * 120), 29.42 + 1.5 + i * .12, .25)
place(sfx, sparkle_sfx(), 29.42 + 2.9, .35)
# K1 march + stamp
for i in range(4): place(sfx, thud(80, .15, .5), 33.23 + i * .22)
place(sfx, thud(60, .4, .9), 33.23 + 1.9); place(sfx, clang(300, .5) * .3, 33.23 + 1.9)
# K2 gulp + tilt
place(sfx, boing(400, .3), 35.61 + .6, .25); place(sfx, riser(.8), 35.61 + 1.0, .3)
# L tape flop, paper tear, confetti
place(sfx, boing(200, .5), 37.96 + 2.4, .3)
place(sfx, bp(rng.standard_normal(int(.35 * SR)), 1000, 7000) * np.exp(-T(int(.35 * SR)) * 6) * .9, 37.96 + 3.5, .6)
place(sfx, sparkle_sfx(), 37.96 + 3.6, .4)

# ---------------- music: playful pizzicato, a night/explainer dip, bright payoff ----------------
music = np.zeros(N)
plk_cache = {}
def plk(m, dur):
    k = (m, round(dur, 2))
    if k not in plk_cache: plk_cache[k] = pluck(midi(m), dur)
    return plk_cache[k]
def midi(m): return 440 * 2 ** ((m - 69) / 12)

music = np.zeros(N)
BEAT = 60 / 104
def pizz(m, dur=.45, g=1.0):
    k = ('pz', m, round(dur, 2))
    if k not in plk_cache:
        x = pluck(midi(m), dur); n = len(x); t = T(n)
        x = bp(x, 180, 3500) * np.exp(-t * 7) + bp(rng.standard_normal(n), 1500, 5000) * np.exp(-t * 300) * .15
        plk_cache[k] = x / (np.max(np.abs(x)) + 1e-9)
    return plk_cache[k] * g
def glock(m, dur=1.2, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5 * g
def reed(m, dur=.22, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m); ph = (f * t) % 1
    x = lp(np.sign(np.sin(2 * np.pi * ph)) * .6 + (2 * ph - 1) * .4, 900)
    return x * np.minimum(1, t / .015) * np.exp(-t * 6) * np.minimum(1, (dur - t) / .03) * .5 * g
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
# progressions (root, chord tones) in midi
DM = [(38, (62, 65, 69)), (43, (62, 67, 71)), (38, (62, 65, 69)), (45, (61, 64, 67))]   # Dm G Dm A7
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]  # D G A D
motif = [(0, 74), (.5, 77), (1, 81), (2, 79), (2.5, 77), (3, 76)]  # glock line over 1 bar
def playful(t0, t1, prog, g=1.0, glock_on=True, stabs=True):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        if stabs:
            for bt in (1, 3): 
                for m in ch: place(music, pizz(m - 12, .3, .28), t + bt * BEAT, g)
        if glock_on and bar % 2 == 0:
            for (bt, m) in motif:
                mm = m if prog is DM else m + (1 if m % 12 in (5,) else 0)
                if t + bt * BEAT < t1: place(music, glock(mm, 1.0, .35), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1
def sneak(t0, t1, g=1.0):
    steps = [38, 38, 41, 40, 39, 38, 36, 37]
    t = t0; i = 0
    while t < t1 - .05:
        place(music, reed(steps[i % 8] + 12, .2, .8), t, g); place(music, pizz(steps[i % 8], .35, .6), t, g)
        t += BEAT * (1 if i % 2 == 0 else 1); i += 1

playful(0, 5.38, DM, .8, glock_on=False)
place(music, strings((50, 57, 62), 4.8, .35), 5.3)
for k in range(6): place(music, pizz([38, 45][k % 2], .6, .5), 5.4 + k * BEAT * 1.5)
playful(10.07, 23.53, DM, .7)
sneak(23.53, 25.76, .8)
playful(25.76, 29.42, DM, .7, glock_on=False)
place(music, strings((50, 57, 62, 66), 3.9, .4), 29.4)
playful(33.23, 37.96, DM, .7, glock_on=False)
playful(37.96, 42.6, DMAJ, .9)
for m in (62, 66, 69, 74): place(music, pizz(m - 12, .8, .5), 42.4); place(music, glock(m + 12, 1.3, .25), 42.4)
music = lp(music, 6000)

# ---------------- mix (no voice yet: a silent placeholder is used when audio/vo.wav is missing) ----------------
VO = np.zeros(N)
if _os.path.exists('audio/vo.wav'):
    vo, vsr = sf.read('audio/vo.wav')
    if vo.ndim > 1: vo = vo.mean(1)
    vo = hp(signal.resample_poly(vo, SR, vsr), 90)
    envv = lp(np.abs(signal.hilbert(vo)), 20); vo = vo * np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0)
    vo = vo / np.max(np.abs(vo)) * .9; VO[:min(N, len(vo))] = vo[:N]
venv = lp(np.abs(VO), 6); duck = 1 - .55 * np.clip(venv / .05, 0, 1)
voiced = np.max(np.abs(VO)) > 0
mix = VO + music * (.22 if voiced else .5) * duck + sfx * (.7 if voiced else .8)
out = np.stack([mix, mix], 1)
fade = np.ones(N); fl = int(.5 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
out = out / np.max(np.abs(out)) * .89
sf.write('audio/mix.wav', out, SR)
print('done', out.shape)
