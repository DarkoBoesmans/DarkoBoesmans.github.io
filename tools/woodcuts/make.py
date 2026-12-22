# Bakt houtsneden uit het publieke domein naar inktmaskers (webp met alfa): zwarte inkt = zichtbaar,
# papier = doorzichtig. In CSS worden ze met mask-image in elke kleur "gedrukt" (components/_woodcut.scss).
# Bronnen (Wikimedia Commons, publiek domein):
#   Jost Amman, Ständebuch (1568): Der Buchdrucker, Der Briefmaler, Der Schriftgießer
#   Albrecht Dürer, Rhinocerus (1515)
# Draaien: python3 tools/woodcuts/make.py
from pathlib import Path
from PIL import Image, ImageOps

here = Path(__file__).parent
out = here.parent.parent / 'public/images/woodcuts'
out.mkdir(parents=True, exist_ok=True)

# naam: (bronbestand, uitsnede als fracties links/boven/rechts/onder, drempel, breedte)
jobs = {
    'printer': ('Buchdrucker-1568.png', (0.02, 0.02, 0.98, 0.98), 150, 900),
    'poster-painter': ('Briefmaler-1568.png', (0.03, 0.03, 0.97, 0.97), 140, 520),
    'type-founder': ('Schriftgiesser-1568.png', (0.03, 0.03, 0.97, 0.97), 140, 520),
    'rhinoceros': ('Rhinoceros-1515.jpg', (0.0, 0.1, 1.0, 1.0), 150, 760),
}

for name, (src, (l, t, r, b), cut, width) in jobs.items():
    im = Image.open(here / 'src' / src).convert('L')
    w, h = im.size
    im = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
    im = ImageOps.autocontrast(im)
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    # Inkt wordt dekkend, papier doorzichtig. Een houtsnede is van nature zwart-wit: een harde drempel
    # verliest niets en maakt het bestand zonder verlies klein (lossless webp).
    alpha = im.point(lambda v: 255 if v < cut else 0)
    mask = Image.new('LA', im.size, 0)
    mask.putalpha(alpha)
    mask.save(out / f'{name}.webp', 'WEBP', lossless=True, method=6)
    print(name, mask.size, (out / f'{name}.webp').stat().st_size // 1024, 'KB')
