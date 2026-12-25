"""Builds the "Listed on MoHoLocal" badge pictures that owners can download.

Run from the repository root: python3 scripts/make-badge-images.py (needs Pillow and the Inter fonts).
Colors match BADGE_STYLES in lib/listing-badge.ts. The wording says only "Listed".
"""
from PIL import Image, ImageDraw, ImageFont

W, H, S = 640, 144, 4
STYLES = {'dark': ('#18324f', '#18324f', '#ffffff', '#f59e0b'), 'light': ('#ffffff', '#94a3b8', '#18324f', '#b45309')}

def font(weight):
    return ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{weight}.otf', 52 * S)

for name, (background, border, text, accent) in STYLES.items():
    img = Image.new('RGBA', (W * S, H * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((S, S, (W - 1) * S, (H - 1) * S), 32 * S, background, border, 3 * S)
    parts = [('Listed on ', text, font('SemiBold')), ('MoHo', text, font('ExtraBold')), ('Local', accent, font('ExtraBold'))]
    x = (W * S - sum(d.textlength(t, f) for t, _, f in parts)) / 2
    for t, color, f in parts:
        d.text((x, H * S / 2 + 18 * S), t, color, f, anchor='ls')
        x += d.textlength(t, f)
    img.resize((W, H), Image.LANCZOS).save(f'public/images/badge/listed-on-moholocal-{name}.png')
