"""Builds the 1200x630 pictures shown when a MoHoLocal link is shared.

Run from the repository root: python3 scripts/make-share-images.py (needs Pillow and the Inter fonts).
Photos and credits come from lib/city-photos.ts. Keep the caption and credit on each picture,
because a shared link shows the picture without the credits page.
"""
from PIL import Image, ImageDraw, ImageFont

W, H, BAND = 1200, 630, 176
OUT = 'public/images/share/'
CITIES = [  # slug, name, photo, vertical crop position, caption and credit
    ('mountain-house', 'Mountain House', 'altamont-hills-sunrise-2026', .55, 'Altamont hills, just west of Mountain House · Photo: Zetong Li / Unsplash'),
    ('tracy', 'Tracy', 'tracy-city-hall-sunset', .85, 'City Hall plaza, 2014 · Photo: Mark E. Robertson, CC BY-SA 4.0, cropped'),
    ('lathrop', 'Lathrop', 'lathrop-san-joaquin-river-2017', .2, 'San Joaquin River, 2017 · Photo: Steve Martarano / USFWS, public domain'),
    ('manteca', 'Manteca', 'manteca-farm-stand-2023', .75, 'Farm stand, 2023 · Photo: Sarah Stierch, CC BY 4.0, cropped'),
]

def font(weight, size):
    return ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{weight}.otf', size)

def photo(name, size, pos, x=.5):
    img = Image.open(f'public/images/cities/{name}-1600.webp').convert('RGB')
    scale = max(size[0] / img.width, size[1] / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    left, top = round((img.width - size[0]) * x), round((img.height - size[1]) * pos)
    return img.crop((left, top, left + size[0], top + size[1]))

def brand(draw, right, y, size):
    f = font('ExtraBold', size)
    x = right - draw.textlength('MoHoLocal', f)
    draw.text((x, y), 'MoHo', 'white', f)
    draw.text((x + draw.textlength('MoHo', f), y), 'Local', '#f59e0b', f)

for slug, name, file, pos, credit in CITIES:
    img = Image.new('RGB', (W, H), '#18324f')
    img.paste(photo(file, (W, H - BAND), pos), (0, 0))
    d = ImageDraw.Draw(img)
    d.text((48, H - BAND + 26), f'Local help in {name}', 'white', font('ExtraBold', 56))
    d.text((48, H - 58), credit, '#d5dde6', font('Regular', 21))
    brand(d, W - 48, H - BAND + 40, 40)
    img.save(f'{OUT}{slug}.jpg', quality=84, progressive=True)

img = Image.new('RGB', (W, H), '#18324f')
d = ImageDraw.Draw(img)
for i, (_, name, file, pos, _) in enumerate(CITIES):
    x = [.18, .92, .75, .45][i]
    img.paste(photo(file, (297, 300), pos, x), (i * 301, 0))
d.text((48, 334), 'Find local help near you', 'white', font('ExtraBold', 64))
d.text((48, 424), 'Mountain House · Tracy · Lathrop · Manteca', 'white', font('SemiBold', 34))
d.text((48, 542), 'Photos, cropped: Zetong Li / Unsplash; Mark E. Robertson, CC BY-SA 4.0;', '#d5dde6', font('Regular', 20))
d.text((48, 570), 'Steve Martarano / USFWS; Sarah Stierch, CC BY 4.0', '#d5dde6', font('Regular', 20))
brand(d, W - 48, 540, 48)
img.save(f'{OUT}four-cities.jpg', quality=84, progressive=True)
