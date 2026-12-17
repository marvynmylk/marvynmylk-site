"""Link thumbnail for a book review page: title and author only, with the cover.
python3 tools/review_thumb.py <slug> "<Title>" "<Author>"
Reads images/books/<slug>.jpg, writes images/share-review-<slug>.jpg (1200x630).
Needs Barlow Condensed ExtraBold (OFL) at tools/fonts/BarlowCondensed-ExtraBold.ttf."""
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1200, 630
FONT = os.path.join(ROOT, 'tools/fonts/BarlowCondensed-ExtraBold.ttf')

def fit_title(d, title, maxw, maxh):
    words = title.upper().split()
    for size in range(190, 60, -4):
        f = ImageFont.truetype(FONT, size)
        lines, cur = [], ''
        for w in words:
            t = (cur + ' ' + w).strip()
            if d.textlength(t, font=f) <= maxw or not cur: cur = t
            else: lines.append(cur); cur = w
        lines.append(cur)
        lh = int(size * 0.92)
        if all(d.textlength(l, font=f) <= maxw for l in lines) and lh * len(lines) <= maxh:
            return f, lines, lh
    return f, lines, lh

def build(slug, title, author):
    bg = Image.new('RGB', (W, H), (28, 19, 40))
    d = ImageDraw.Draw(bg)
    for y in range(H):  # soft vertical glow
        t = y / H
        d.line([(0, y), (W, y)], fill=(int(27 + 8 * t), int(19 + 6 * t), int(38 + 12 * t)))
    for x in range(-H, W, 22):  # faint diagonal stripes
        d.line([(x, H), (x + H, 0)], fill=(38, 28, 55), width=2)
    # cover card, slightly tilted, pink edge and shadow
    cov = Image.open(os.path.join(ROOT, f'images/books/{slug}.jpg')).convert('RGB')
    ch = 520; cw = round(cov.width * ch / cov.height)
    cov = cov.resize((cw, ch), Image.LANCZOS)
    card = Image.new('RGBA', (cw + 12, ch + 12), (231, 166, 200, 255))
    card.paste(cov, (6, 6))
    mask = Image.new('L', card.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, card.width - 1, card.height - 1], 14, fill=255)
    card.putalpha(mask)
    card = card.rotate(-4, expand=True, resample=Image.BICUBIC)
    sh = Image.new('RGBA', (card.width + 80, card.height + 80), (0, 0, 0, 0))
    sh.paste((0, 0, 0, 150), (40, 52), card.split()[3])
    sh = sh.filter(ImageFilter.GaussianBlur(18))
    cx = W - 60 - card.width; cy = (H - card.height) // 2
    bg.paste(sh, (cx - 40, cy - 40), sh)
    bg.paste(card, (cx, cy), card)
    # title and author
    d = ImageDraw.Draw(bg)
    maxw = cx - 90
    f, lines, lh = fit_title(d, title, maxw, 400)
    y = 70
    for l in lines:
        d.text((66, y), l, font=f, fill=(251, 239, 215)); y += lh
    af = ImageFont.truetype(FONT, 56)
    at = author.upper()
    aw = int(d.textlength(at, font=af)) + 4
    grad = Image.new('RGB', (aw, 70))
    gd = ImageDraw.Draw(grad)
    for x in range(aw):
        t = x / max(1, aw - 1)
        gd.line([(x, 0), (x, 70)], fill=(int(175 + 60 * t), int(149 + 15 * t), int(197 + 3 * t)))
    m = Image.new('L', (aw, 70), 0)
    ImageDraw.Draw(m).text((0, 0), at, font=af, fill=255)
    bg.paste(grad, (66, max(y + 30, 505)), m)
    out = os.path.join(ROOT, f'images/share-review-{slug}.jpg')
    bg.save(out, quality=88)
    print(out)

if __name__ == '__main__':
    build(*sys.argv[1:4])
