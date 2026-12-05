import sys, glob
from PIL import Image, ImageDraw
d = sys.argv[1]; fs = sorted(glob.glob(f'{d}/f*.jpg')); cols = int(sys.argv[2]) if len(sys.argv) > 2 else 6
w, h = 270, 480
im = Image.new('RGB', (cols * w, ((len(fs) + cols - 1) // cols) * h), '#222')
for i, f in enumerate(fs):
    a = Image.open(f).resize((w, h)); im.paste(a, ((i % cols) * w, (i // cols) * h)); ImageDraw.Draw(im).text(((i % cols) * w + 6, (i // cols) * h + 4), f.split('/')[-1], fill='#0F0')
im.save(f'{d}/sheet.jpg', quality=88)
