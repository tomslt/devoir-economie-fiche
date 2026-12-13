"""Génère les icônes PNG (écran d'accueil iPhone, manifeste) à partir du même dessin que favicon.svg."""
import sys
from PIL import Image, ImageDraw

def draw(size: int) -> Image.Image:
    s = size / 64
    im = Image.new('RGB', (size, size), '#1f3d8f')
    d = ImageDraw.Draw(im)
    def rect(x, y, w, h):
        d.rounded_rectangle([x * s, y * s, (x + w) * s, (y + h) * s], radius=1.5 * s, fill='white')
    rect(20, 19, 7, 29)
    rect(20, 19, 25, 6.5)
    rect(20, 30.5, 19, 6.5)
    rect(20, 41.5, 25, 6.5)
    d.polygon([(30.5 * s, 11.2 * s), (37.6 * s, 8.2 * s), (39.4 * s, 12.4 * s), (32.3 * s, 15.4 * s)], fill='white')
    return im

out = sys.argv[1]
for name, size in [('icon-192.png', 192), ('icon-512.png', 512), ('apple-touch-icon.png', 180)]:
    big = draw(size * 4).resize((size, size), Image.LANCZOS)
    big.save(f'{out}/{name}')
print('ok')
