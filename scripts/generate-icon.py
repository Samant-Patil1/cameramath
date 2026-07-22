from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

SVG = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" rx="96" fill="#0f172a"/>
  <circle cx="256" cy="256" r="160" fill="none" stroke="#38bdf8" stroke-width="24"/>
  <line x1="256" y1="96" x2="256" y2="416" stroke="#38bdf8" stroke-width="24" stroke-linecap="round"/>
  <line x1="96" y1="256" x2="416" y2="256" stroke="#38bdf8" stroke-width="24" stroke-linecap="round"/>
  <line x1="142" y1="142" x2="370" y2="370" stroke="#38bdf8" stroke-width="24" stroke-linecap="round"/>
  <line x1="370" y1="142" x2="142" y2="370" stroke="#38bdf8" stroke-width="24" stroke-linecap="round"/>
  <text x="256" y="312" font-size="200" text-anchor="middle" fill="#ffffff" font-family="Georgia, 'Times New Roman', serif" font-weight="bold">∑</text>
</svg>'''


def draw_icon(size: int) -> Image.Image:
    img = Image.new('RGBA', (size, size), (15, 23, 42, 255))
    draw = ImageDraw.Draw(img)

    # Rounded background (already filled, add subtle border)
    radius = size // 6
    margin = size // 32
    draw.rounded_rectangle(
        [margin, margin, size - margin, size - margin],
        radius=radius,
        outline=(56, 189, 248, 80),
        width=max(2, size // 128),
    )

    center = size // 2
    r_outer = int(size * 0.32)
    stroke = max(8, size // 40)

    # Outer circle (camera lens)
    draw.ellipse(
        [center - r_outer, center - r_outer, center + r_outer, center + r_outer],
        outline=(56, 189, 248, 255),
        width=stroke,
    )

    # Aperture blades
    lines = [
        (center, center - r_outer, center, center + r_outer),
        (center - r_outer, center, center + r_outer, center),
        (center - int(r_outer * 0.7), center - int(r_outer * 0.7), center + int(r_outer * 0.7), center + int(r_outer * 0.7)),
        (center + int(r_outer * 0.7), center - int(r_outer * 0.7), center - int(r_outer * 0.7), center + int(r_outer * 0.7)),
    ]
    for x1, y1, x2, y2 in lines:
        draw.line([(x1, y1), (x2, y2)], fill=(56, 189, 248, 255), width=stroke)

    # Sigma symbol
    font_size = int(size * 0.36)
    try:
        font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Georgia.ttf', font_size)
    except Exception:
        try:
            font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf', font_size)
        except Exception:
            font = ImageFont.load_default()

    bbox = draw.textbbox((0, 0), '∑', font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    x = center - text_w // 2 - bbox[0]
    y = center - text_h // 2 - bbox[1]
    draw.text((x, y), '∑', font=font, fill=(255, 255, 255, 255))

    return img


def main():
    root = Path(__file__).parent.parent
    public = root / 'public'
    public.mkdir(exist_ok=True)

    (public / 'icon.svg').write_text(SVG)
    draw_icon(192).save(public / 'icon-192.png')
    draw_icon(512).save(public / 'icon-512.png')
    print('Icons generated:')
    for p in [public / 'icon.svg', public / 'icon-192.png', public / 'icon-512.png']:
        print(f'  {p}')


if __name__ == '__main__':
    main()
