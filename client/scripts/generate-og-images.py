#!/usr/bin/env python3
"""Generate 1200x630 Open Graph images into client/public/assets/og/.

Run manually when branding changes (not part of the Vercel build):
    python3 client/scripts/generate-og-images.py
Requires Pillow and Noto Sans / Noto Serif Bengali fonts
(/usr/share/fonts/truetype/noto on Debian/Ubuntu).
"""
from pathlib import Path
import textwrap

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[2]          # repo root
PUB = ROOT / "client" / "public"
OUT = PUB / "assets" / "og"
W, H = 1200, 630
FONTS = Path("/usr/share/fonts/truetype/noto")


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


XB = lambda s: font("NotoSans-ExtraBold.ttf", s)     # noqa: E731
B = lambda s: font("NotoSans-Bold.ttf", s)           # noqa: E731
SB = lambda s: font("NotoSans-SemiBold.ttf", s)      # noqa: E731
R = lambda s: font("NotoSans-Regular.ttf", s)        # noqa: E731
SERIF_B = lambda s: font("NotoSerif-Bold.ttf", s)    # noqa: E731
BN_B = lambda s: font("NotoSerifBengali-Bold.ttf", s)  # noqa: E731
BN = lambda s: font("NotoSerifBengali-Regular.ttf", s)  # noqa: E731

WHITE = (255, 255, 255)
MIST = (203, 213, 245)


def gradient(c1, c2):
    """Diagonal gradient c1 (top-left) -> c2 (bottom-right)."""
    base = Image.new("RGB", (W, H))
    px = base.load()
    for y in range(H):
        for x in range(0, W, 4):
            t = (x / W * 0.55 + y / H * 0.45)
            col = tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))
            for dx in range(4):
                if x + dx < W:
                    px[x + dx, y] = col
    return base


def glow(img, cx, cy, radius, color, alpha=90):
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.ellipse([cx - radius, cy - radius, cx + radius, cy + radius],
              fill=color + (alpha,))
    img.paste(Image.alpha_composite(img.convert("RGBA"),
                                    layer.filter(ImageFilter.GaussianBlur(90))).convert("RGB"),
              (0, 0))


def rounded(img, box, radius, fill=None, outline=None, width=1):
    ImageDraw.Draw(img).rounded_rectangle(box, radius, fill=fill,
                                          outline=outline, width=width)


def paste_rounded(base, src, box, radius=18, border=(255, 255, 255), bw=3):
    """Crop-fill src into box with rounded corners, shadow and border."""
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    src = src.convert("RGB")
    scale = max(w / src.width, h / src.height)
    src = src.resize((round(src.width * scale), round(src.height * scale)),
                     Image.LANCZOS)
    left = (src.width - w) // 2
    top = (src.height - h) // 2
    src = src.crop((left, top, left + w, top + h))
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, h - 1], radius, fill=255)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        [x0 + 6, y0 + 14, x1 + 6, y1 + 14], radius, fill=(0, 0, 0, 130))
    base.paste(Image.alpha_composite(base.convert("RGBA"),
                                     shadow.filter(ImageFilter.GaussianBlur(16))).convert("RGB"), (0, 0))
    base.paste(src, (x0, y0), mask)
    if border:
        ImageDraw.Draw(base).rounded_rectangle(box, radius, outline=border, width=bw)


def tracked(d, xy, text, fnt, fill, tracking=4):
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=fnt, fill=fill)
        x += d.textlength(ch, font=fnt) + tracking
    return x


def eyebrow(d, text, accent):
    f = B(21)
    tw = sum(d.textlength(c, font=f) + 4 for c in text)
    rounded_img = d
    rounded_img.rounded_rectangle([64, 62, 64 + tw + 44, 62 + 42], 21,
                                  fill=(255, 255, 255), outline=None)
    # pill is white; text in dark accent for contrast
    tracked(d, (86, 71), text, f, accent)


def footer(d, label, accent_light):
    d.rectangle([64, 548, 128, 554], fill=accent_light)
    d.text((64, 566), "www.fiaus.com", font=B(24), fill=WHITE)
    d.text((64 + d.textlength("www.fiaus.com  ", font=B(24)), 569),
           f"·  {label}", font=R(22), fill=MIST)


def body(img, eyebrow_text, eyebrow_ink, title_lines, title_font, subtitle,
         chips, footer_label, accent_light, sub_color=MIST):
    d = ImageDraw.Draw(img)
    eyebrow(d, eyebrow_text, eyebrow_ink)
    y = 140
    for line in title_lines:
        d.text((62, y), line, font=title_font, fill=WHITE)
        y += int(title_font.size * 1.14)
    y += 14
    for line in textwrap.wrap(subtitle, width=42):
        d.text((64, y), line, font=R(27), fill=sub_color)
        y += 38
    if chips:
        y += 16
        x = 64
        for chip in chips:
            f = SB(20)
            tw = d.textlength(chip, font=f)
            d.rounded_rectangle([x, y, x + tw + 32, y + 40], 20,
                                outline=accent_light, width=2)
            d.text((x + 16, y + 8), chip, font=f, fill=WHITE)
            x += tw + 46
    footer(d, footer_label, accent_light)


def save(img, name):
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / name
    img.save(path, "JPEG", quality=84, optimize=True, progressive=True)
    print(name, img.size, f"{path.stat().st_size // 1024} KB")


# ---------------------------------------------------------------- home
def home():
    img = gradient((23, 18, 72), (67, 56, 202))          # deep indigo -> indigo
    glow(img, 1080, 60, 300, (129, 140, 248), 110)
    glow(img, 60, 620, 260, (99, 102, 241), 80)
    shot = Image.open(PUB / "assets/projects/p2/light-mode.png")
    # portrait crop centred on the middle product card
    shot = shot.crop((520, 70, 1080, 830))
    paste_rounded(img, shot, (742, 74, 1136, 556), radius=20)
    body(img, "FIAUS TECH", (49, 46, 129),
         ["Website & App", "Development"], XB(66),
         "Websites, web apps and mobile apps — designed and built in English & Arabic.",
         ["Web Apps", "E-commerce", "Mobile Apps"],
         "Innovate. Automate. Grow.", (165, 180, 252))
    save(img, "home.jpg")


# ---------------------------------------------------------------- travel
def travel():
    img = gradient((4, 32, 74), (2, 110, 180))           # navy -> sky
    glow(img, 1100, 40, 300, (56, 189, 248), 110)
    glow(img, 40, 630, 240, (14, 116, 144), 80)
    poster = Image.open(PUB / "assets/travel/poster-1.jpg")
    poster = poster.crop((30, 0, 900, 1080))             # logo, plane, destinations
    paste_rounded(img, poster, (720, 56, 1136, 574), radius=20)
    body(img, "FIAUS TRAVEL AGENCY", (7, 47, 95),
         ["Air Tickets", "& Cargo"], XB(72),
         "Your travel partner in Saudi Arabia & worldwide. Fly smarter. Ship faster.",
         ["Air Tickets", "Cargo", "Worldwide"],
         "Travel Agency", (125, 211, 252))
    save(img, "travel.jpg")


# ---------------------------------------------------------------- pos
def pos():
    img = gradient((3, 42, 34), (4, 120, 87))            # deep emerald
    glow(img, 1090, 50, 300, (52, 211, 153), 100)
    glow(img, 30, 630, 240, (5, 150, 105), 75)

    # Stylised sale screen + receipt (p3 dashboard is TechGurd, not the POS,
    # so the POS visual is composed as a receipt motif instead).
    panel = (700, 70, 1136, 560)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        [panel[0] + 6, panel[1] + 14, panel[2] + 6, panel[3] + 14], 20,
        fill=(0, 0, 0, 130))
    img.paste(Image.alpha_composite(img.convert("RGBA"),
                                    shadow.filter(ImageFilter.GaussianBlur(16))).convert("RGB"), (0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle(panel, 20, fill=(248, 250, 249))
    d.rounded_rectangle([panel[0], panel[1], panel[2], panel[1] + 64], 20,
                        fill=(6, 78, 59))
    d.rectangle([panel[0], panel[1] + 44, panel[2], panel[1] + 64], fill=(6, 78, 59))
    d.text((panel[0] + 28, panel[1] + 16), "FIAUS POS", font=XB(30), fill=WHITE)
    tag = "OFFLINE READY"
    d.rounded_rectangle([panel[2] - 196, panel[1] + 15, panel[2] - 24, panel[1] + 49],
                        17, fill=(16, 185, 129))
    d.text((panel[2] - 196 + (172 - d.textlength(tag, font=B(17))) / 2,
            panel[1] + 22), tag, font=B(17), fill=(3, 42, 34))

    items = [("Rice 5kg", "24.50"), ("Milk 1L × 2", "13.00"),
             ("Eggs 30pc", "18.75"), ("Bread", "4.00")]
    y = panel[1] + 96
    for name, price in items:
        d.text((panel[0] + 30, y), name, font=SB(25), fill=(30, 41, 59))
        d.text((panel[2] - 30 - d.textlength(price, font=SB(25)), y), price,
               font=SB(25), fill=(30, 41, 59))
        y += 52
        d.line([panel[0] + 30, y - 14, panel[2] - 30, y - 14],
               fill=(226, 232, 240), width=2)
    y += 6
    d.text((panel[0] + 30, y), "TOTAL  (SAR)", font=B(24), fill=(100, 116, 139))
    total = "60.25"
    d.text((panel[2] - 30 - d.textlength(total, font=XB(44)), y - 12), total,
           font=XB(44), fill=(4, 120, 87))
    y += 66
    # ZATCA-style QR motif (decorative blocks, not a scannable code)
    import random
    rng = random.Random(42)
    qx, qy, cell = panel[0] + 30, y, 9
    for r in range(9):
        for c in range(9):
            corner = (r < 3 and c < 3) or (r < 3 and c > 5) or (r > 5 and c < 3)
            if corner or rng.random() < 0.45:
                d.rectangle([qx + c * cell, qy + r * cell,
                             qx + (c + 1) * cell - 1, qy + (r + 1) * cell - 1],
                            fill=(15, 23, 42))
    d.text((qx + 104, qy + 6), "ZATCA QR", font=B(23), fill=(30, 41, 59))
    d.text((qx + 104, qy + 40), "on every bill", font=R(22), fill=(100, 116, 139))

    body(img, "FIAUS POS SYSTEM", (6, 60, 45),
         ["The POS that", "never stops", "selling"], XB(62),
         "Fast billing for supermarkets & shops — even offline.",
         ["Offline Selling", "ZATCA QR"],
         "POS System", (110, 231, 183))
    save(img, "pos.jpg")


# ---------------------------------------------------------------- publications
def publications():
    img = gradient((4, 38, 42), (10, 74, 74))            # deep teal
    glow(img, 1080, 60, 300, (201, 162, 75), 70)
    glow(img, 40, 630, 240, (13, 92, 92), 80)
    gold = (216, 178, 90)
    first = Image.open(PUB / "books/ojonma-first-volume-cover.jpg")
    second = Image.open(PUB / "books/ojonma-second-volume-cover.jpg")
    paste_rounded(img, first, (716, 96, 946, 452), radius=10, border=gold, bw=3)
    paste_rounded(img, second, (884, 66, 1136, 556), radius=10, border=gold, bw=3)

    d = ImageDraw.Draw(img)
    eyebrow(d, "FIAUS PUBLICATION", (8, 58, 62))
    d.text((62, 142), "অজন্মা জীবনের", font=BN_B(62), fill=(245, 234, 210))
    d.text((62, 224), "ময়নাতদন্ত", font=BN_B(62), fill=(245, 234, 210))
    d.rectangle([64, 318, 150, 322], fill=gold)
    d.text((64, 338), "প্রথম ও দ্বিতীয় খণ্ড", font=BN(34), fill=gold)
    d.text((64, 396), "Read both volumes online —", font=R(26), fill=(203, 225, 220))
    d.text((64, 434), "free at fiaus.com", font=R(26), fill=(203, 225, 220))
    footer(d, "Publication", gold)
    save(img, "publications.jpg")


if __name__ == "__main__":
    home()
    travel()
    pos()
    publications()
