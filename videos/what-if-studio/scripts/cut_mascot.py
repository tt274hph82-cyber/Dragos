"""Cut the mascot model sheet (public/mascot/sheet.*) into transparent PNG poses (public/mascot/<name>.png).
Background = flood fill from the border over the cream paper; each figure = one connected blob (parts closer than
GAP px are merged, so a toothpick or a crate stays with its owner); blobs are sorted into the sheet's layout.
Usage: python3 scripts/cut_mascot.py [sheet] [--scale 2]"""
import sys, pathlib
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

HERE = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'mascot'
src = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else next(HERE.glob('sheet.*'))
if '--names' in sys.argv:
    NAMES_ARG = sys.argv[sys.argv.index('--names') + 1].split(',')
else:
    NAMES_ARG = None
OUT = pathlib.Path(sys.argv[sys.argv.index('--out') + 1]) if '--out' in sys.argv else HERE
scale = float(sys.argv[sys.argv.index('--scale') + 1]) if '--scale' in sys.argv else 2.0
NAMES = ['front', 'three_q', 'side', 'back', 'smug', 'yell', 'confused', 'laugh', 'shock', 'facepalm',
         'detective', 'point', 'arms_crossed', 'sitting', 'scold', 'wave']
GAP = 2
MINHOLE = int(sys.argv[sys.argv.index('--minhole') + 1]) if '--minhole' in sys.argv else 250   # enclosed paper holes at least this big are background
if NAMES_ARG: NAMES = NAMES_ARG
GRID = '--grid' in sys.argv   # plain rows of figures (no turnaround/heads layout)

im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.int16)
paper = np.median(np.concatenate([a[:8].reshape(-1, 3), a[-8:].reshape(-1, 3), a[:, :8].reshape(-1, 3)]), 0)
# background = everything light reachable from the page border (loose: it eats the JPEG halo up to the ink outline);
# plus enclosed holes that are clearly paper (warm cream, not the neutral white socks/eyes)
neutral = abs(paper[0] - paper[2]) < 10   # a grey page instead of cream paper
loose = (np.abs(a - paper).max(-1) < (30 if neutral else 48)) & ((a.mean(-1) > 185) | neutral)
lab, nl = ndi.label(loose)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
warm = ((np.abs(a - paper).max(-1) < 7) if neutral else ((a[..., 0] - a[..., 2] > 14) & (a[..., 2] < 236) & (np.abs(a - paper).max(-1) < 26)))
hl, nh = ndi.label(warm & ~bg)
hs = ndi.sum(warm, hl, range(1, nh + 1))
bg |= np.isin(hl, [i + 1 for i, v in enumerate(hs) if v >= MINHOLE])
fg = ~bg
fg = ndi.binary_erosion(fg, iterations=1)
fg = ndi.binary_opening(fg, iterations=1)
if not GRID and '--rows' not in sys.argv: fg[int(a.shape[0] * 0.938):, int(a.shape[1] * 0.74):] = False   # the colour palette in the bottom-right corner
grow = ndi.binary_dilation(fg, iterations=GAP)
blobs, n = ndi.label(grow)
sizes = ndi.sum(fg, blobs, range(1, n + 1))
big = [i + 1 for i, s in enumerate(sizes) if s >= 4000]
# small parts (toothpick, flying shell) join the nearest big figure, if they are close to it; others (palette) are dropped
bigmask = np.isin(blobs, big)
dist, (iy, ix) = ndi.distance_transform_edt(~bigmask, return_indices=True)
for i, s in enumerate(sizes, 1):
    if i in big or s < 15:
        continue
    m = blobs == i
    sl0 = ndi.find_objects(m.astype(int))[0]
    box = (sl0[0].stop - sl0[0].start) * (sl0[1].stop - sl0[1].start)
    if dist[m].min() > 30 or s / box > 0.85:   # far away, or a solid colour swatch
        blobs[m] = 0
        continue
    k = np.argmin(np.where(m, dist, 1e9))
    blobs[m] = blobs[iy.flat[k], ix.flat[k]]
objs = []
for i in big:
    sl = ndi.find_objects((blobs == i).astype(int))[0]
    m = (blobs[sl] == i) & fg[sl]
    objs.append((sl, m))
# drop the colour swatches row (short, wide, bottom-right) and sort: rows by y centre, then x
objs = [o for o in objs if not (o[0][0].start > a.shape[0] * 0.85 and (o[0][0].stop - o[0][0].start) < 60)]
cy = lambda o: (o[0][0].start + o[0][0].stop) / 2
cx = lambda o: (o[0][1].start + o[0][1].stop) / 2
top = sorted([o for o in objs if cy(o) < a.shape[0] * 0.5], key=lambda o: (cx(o) > a.shape[1] * 0.62, cy(o) > a.shape[0] * 0.3 if cx(o) > a.shape[1] * 0.62 else 0, cx(o)))
bot = sorted([o for o in objs if cy(o) >= a.shape[0] * 0.5], key=cx)
order = top + bot
if '--single' in sys.argv:   # one pose per image: the biggest figure
    order = [max(objs, key=lambda o: o[1].sum())]
if '--rows' in sys.argv:   # N plain rows of figures; solid colour swatches dropped
    N = int(sys.argv[sys.argv.index('--rows') + 1])
    objs = [o for o in objs if o[1].mean() < 0.8]
    order = sorted(objs, key=lambda o: (int(cy(o) / (a.shape[0] / N)), cx(o)))
elif GRID:
    rows = sorted(objs, key=cy)
    order = sorted(objs, key=lambda o: (cy(o) > a.shape[0] * 0.5, cx(o)))
print(f'{len(order)} figures found')
alpha_soft = Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
for name, (sl, m) in zip(NAMES, order):
    pad = 6
    y0, y1 = max(0, sl[0].start - pad), min(a.shape[0], sl[0].stop + pad)
    x0, x1 = max(0, sl[1].start - pad), min(a.shape[1], sl[1].stop + pad)
    keep = np.zeros(fg.shape, bool); keep[sl] = m
    keep = ndi.binary_dilation(keep, iterations=1)[y0:y1, x0:x1]
    rgb = im.crop((x0, y0, x1, y1))
    if '--noshadow' in sys.argv:
        c = a[y0:y1, x0:x1]
        lum = c.mean(-1); sat = c.max(-1) - c.min(-1)
        low = np.zeros(lum.shape, bool); low[int(lum.shape[0] * 0.86):] = True
        keep &= ~(low & (sat < 14) & (lum > 55) & (lum < 150))
        keep = ndi.binary_opening(keep, iterations=1)
    al = np.asarray(alpha_soft.crop((x0, y0, x1, y1))) * keep
    out = Image.merge('RGBA', (*rgb.split(), Image.fromarray(al.astype(np.uint8))))
    if scale != 1:
        out = out.resize((round(out.width * scale), round(out.height * scale)), Image.LANCZOS)
    out.save(OUT / f'{name}.png')
    print(name, out.size)
