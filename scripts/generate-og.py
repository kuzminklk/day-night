#!/usr/bin/env python3
"""Generate the social preview cards public/og/og-{ru,be,en}.jpg.

The card is a typographic miniature of the website: a day panel and a night
panel, each carrying the salon's illuminated signage lockup — sun, «салон»
eyebrow, the day and night words and the crescent — with no photography.

Fonts are Playfair Display and Manrope (variable instances) cached in
.cache/og-fonts and downloaded from the google/fonts repository on first run.
Run: python3 scripts/generate-og.py
"""

from __future__ import annotations

import math
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
CACHE = ROOT / ".cache" / "og-fonts"

SCALE = 2
W, H = 1200, 630
SPLIT = 636  # day | night seam

INK = (11, 11, 10)
PAPER = (250, 249, 245)
MUTED = (93, 90, 82)
FAINT = (138, 133, 122)
ACCENT = (242, 194, 0)
ROYAL = (38, 55, 201)
NIGHT_BG = (7, 7, 12)
NIGHT_INK = (244, 242, 255)
NIGHT_MUTED = (168, 162, 198)
VIOLET = (123, 107, 255)
GOLD = (194, 162, 51)

FONT_URLS = {
    "manrope": "https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/Manrope%5Bwght%5D.ttf",
    "playfair": "https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf",
    "playfair-italic": "https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/PlayfairDisplay-Italic%5Bwght%5D.ttf",
}

COPY = {
    "ru": {
        "kicker": "САЛОН ШТОР, КАРНИЗОВ И ЖАЛЮЗИ",
        "eyebrow": "САЛОН",
        "day": "ДЕНЬ",
        "night": "НОЧЬ",
        "tagline": "Салон штор, карнизов и жалюзи в Волковыске",
        "meta": "Волковыск, ул. Ленина 4 · +375 29 786 19 56",
        "nightLabel": "СВЕТ ДНЁМ — ТЕНЬ НОЧЬЮ",
    },
    "be": {
        "kicker": "САЛОН ШТОР, КАРНІЗАЎ І ЖАЛЮЗІ",
        "eyebrow": "САЛОН",
        "day": "ДЗЕНЬ",
        "night": "НОЧ",
        "tagline": "Салон штор, карнізаў і жалюзі ў Ваўкавыску",
        "meta": "Ваўкавыск, вул. Леніна 4 · +375 29 786 19 56",
        "nightLabel": "СВЯТЛО ДНЁМ — ЦЕНЬ НОЧЧУ",
    },
    "en": {
        "kicker": "CURTAINS · CURTAIN RODS · BLINDS",
        "eyebrow": "SALON",
        "day": "DAY",
        "night": "NIGHT",
        "tagline": "Curtains, curtain rods and blinds salon in Volkovysk",
        "meta": "4 Lenina St, Volkovysk · +375 29 786 19 56",
        "nightLabel": "LIGHT BY DAY — SHADE BY NIGHT",
    },
}
URL = "DAY-NIGHT-NU.VERCEL.APP"

SUN_RAYS = [((35.8, 49.5), (25.5, 37.2)), ((75.2, 26.7), (69.7, 11.7)), ((120.0, 18.8), (120.0, 2.8)),
            ((164.8, 26.7), (170.3, 11.7)), ((204.2, 49.5), (214.5, 37.2))]
MOON_RAYS = [((35.8, 14.5), (25.5, 26.8)), ((75.2, 37.3), (69.7, 52.3)), ((120.0, 45.2), (120.0, 61.2)),
             ((164.8, 37.3), (170.3, 52.3)), ((204.2, 14.5), (214.5, 26.8))]


def ensure_fonts() -> dict[str, Path]:
    CACHE.mkdir(parents=True, exist_ok=True)
    paths: dict[str, Path] = {}
    for key, url in FONT_URLS.items():
        target = CACHE / f"{key}.ttf"
        if not target.exists() or target.stat().st_size < 10000:
            request = urllib.request.Request(url, headers={"User-Agent": "day-night-og/1.0"})
            with urllib.request.urlopen(request, timeout=120) as response:  # noqa: S310
                target.write_bytes(response.read())
            print(f"downloaded {key}.ttf")
        paths[key] = target
    return paths


def font(path: Path, size: int, weight: int) -> ImageFont.FreeTypeFont:
    face = ImageFont.truetype(str(path), size * SCALE)
    try:
        face.set_variation_by_axes([weight])
    except Exception:  # noqa: BLE001 - static fonts ignore the axis
        pass
    return face


def text_width(face: ImageFont.FreeTypeFont, text: str, tracking: float) -> float:
    return sum(face.getlength(char) for char in text) + tracking * SCALE * max(len(text) - 1, 0)


def draw_tracked(draw: ImageDraw.ImageDraw, xy: tuple[float, float], text: str,
                 face: ImageFont.FreeTypeFont, fill: tuple[int, int, int], tracking: float) -> None:
    x, y = xy[0] * SCALE, xy[1] * SCALE
    step = tracking * SCALE
    for char in text:
        draw.text((x, y), char, font=face, fill=fill)
        x += face.getlength(char) + step


def draw_tracked_centered(draw: ImageDraw.ImageDraw, center_x: float, y: float, text: str,
                          face: ImageFont.FreeTypeFont, fill: tuple[int, int, int], tracking: float) -> None:
    width = text_width(face, text, tracking)
    draw_tracked(draw, (center_x - width / (2 * SCALE), y), text, face, fill, tracking)


def arc_bbox(center: tuple[float, float], radius: float) -> tuple[float, float, float, float]:
    cx, cy = center[0] * SCALE, center[1] * SCALE
    r = radius * SCALE
    return (cx - r, cy - r, cx + r, cy + r)


def draw_lockup(base: Image.Image, *, center_x: float, top: float, width: float,
                eyebrow: str, day: str, night: str,
                sun: tuple[int, int, int], moon: tuple[int, int, int],
                words: tuple[int, int, int], eyebrow_color: tuple[int, int, int],
                fonts: dict[str, Path], glow: bool) -> float:
    """Draw the signage lockup and return its bottom edge (card space, 1200×630)."""
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    scale = width / 240
    left = center_x - width / 2

    def place(x: float, y: float) -> tuple[float, float]:
        return ((left + x * scale) * SCALE, (top + y * scale) * SCALE)

    def scaled(value: float) -> float:
        return value * scale * SCALE

    # Rising sun: a shallow 90° dome (viewBox 240×64, circle centre at y=149.85).
    sun_bbox = (*place(120 - 130, 149.85 - 130), *place(120 + 130, 149.85 + 130))
    draw.arc(sun_bbox, 225, 315, fill=sun, width=max(SCALE * 2, round(3.4 * SCALE)))
    for (ax, ay), (bx, by) in SUN_RAYS:
        draw.line([*place(ax, ay), *place(bx, by)], fill=sun, width=max(SCALE * 2, round(3.4 * SCALE)))

    eyebrow_face = font(fonts["manrope"], 12, 500)
    eyebrow_y = top + 58 * scale + 4
    draw_tracked_centered(draw, center_x, eyebrow_y, eyebrow, eyebrow_face, eyebrow_color, 7.6)

    word_size = 60
    word_face = font(fonts["manrope"], word_size, 500)
    while text_width(word_face, night, 6) > width * 0.8 and word_size > 32:
        word_size -= 2
        word_face = font(fonts["manrope"], word_size, 500)
    day_y = eyebrow_y + 26
    night_y = day_y + word_size * 1.04
    draw_tracked_centered(draw, center_x, day_y, day, word_face, words, 6)
    draw_tracked_centered(draw, center_x, night_y, night, word_face, moon, 6)

    # Crescent: the mirrored dome (viewBox 240×68, circle centre at y=-85.85).
    moon_top = night_y + word_size * 1.1
    moon_bbox = (*place(120 - 130, -85.85 - 130 + (moon_top - top) / scale),
                 *place(120 + 130, -85.85 + 130 + (moon_top - top) / scale))
    draw.arc(moon_bbox, 45, 135, fill=moon, width=max(SCALE * 2, round(3.4 * SCALE)))
    for (ax, ay), (bx, by) in MOON_RAYS:
        draw.line([*place(ax, ay + (moon_top - top) / scale),
                   *place(bx, by + (moon_top - top) / scale)],
                  fill=moon, width=max(SCALE * 2, round(3.4 * SCALE)))

    if glow:
        halo = layer.filter(ImageFilter.GaussianBlur(round(5 * SCALE)))
        base.alpha_composite(halo)
    base.alpha_composite(layer)
    return moon_top + 61.2 * scale


def slats(draw: ImageDraw.ImageDraw) -> None:
    """Hairline blinds behind the night lockup — the site's window/theme motif."""
    for index in range(18):
        y = 78 + index * 29
        inset = 8 + (index * 17) % 52
        alpha = 26 if index % 3 else 48
        color = (244, 242, 255, alpha) if index % 4 else (123, 107, 255, 60)
        draw.line([(SPLIT + 46 + inset) * SCALE, y * SCALE, (W - 46 - inset // 3) * SCALE, y * SCALE],
                  fill=color, width=SCALE)


def glow_ellipse(base: Image.Image, center: tuple[float, float], radius: float,
                 color: tuple[int, int, int, int]) -> None:
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    cx, cy = center[0] * SCALE, center[1] * SCALE
    r = radius * SCALE
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=color)
    base.alpha_composite(layer.filter(ImageFilter.GaussianBlur(round(40 * SCALE))))


def render(code: str, copy: dict[str, str], fonts: dict[str, Path]) -> Image.Image:
    canvas = Image.new("RGBA", (W * SCALE, H * SCALE), PAPER + (255,))
    draw = ImageDraw.Draw(canvas)

    # Night panel
    draw.rectangle((SPLIT * SCALE, 0, W * SCALE, H * SCALE), fill=NIGHT_BG + (255,))
    slats(draw)
    glow_ellipse(canvas, (SPLIT + 280, 118), 80, (242, 194, 0, 40))
    glow_ellipse(canvas, (SPLIT + 320, 430), 95, (123, 107, 255, 52))

    # Day panel copy
    kicker_face = font(fonts["manrope"], 11, 500)
    draw.rectangle((56 * SCALE, 66 * SCALE, 88 * SCALE, 67.4 * SCALE), fill=ACCENT)
    draw_tracked(draw, (100, 59), copy["kicker"], kicker_face, MUTED, 2.4)

    # Day lockup
    day_bottom = draw_lockup(canvas, center_x=SPLIT / 2, top=136, width=330,
                             eyebrow=copy["eyebrow"], day=copy["day"], night=copy["night"],
                             sun=ACCENT, moon=ROYAL, words=INK, eyebrow_color=MUTED,
                             fonts=fonts, glow=False)

    tagline_face = font(fonts["playfair"], 17, 500)
    draw_tracked_centered(draw, SPLIT / 2, max(day_bottom + 34, 506), copy["tagline"],
                          tagline_face, MUTED, 0.2)
    meta_face = font(fonts["manrope"], 11, 600)
    draw_tracked_centered(draw, SPLIT / 2, 574, copy["meta"], meta_face, FAINT, 1.8)

    # Night panel copy
    night_label_face = font(fonts["manrope"], 11, 500)
    night_center = SPLIT + (W - SPLIT) / 2
    draw_tracked_centered(draw, night_center, 59, copy["nightLabel"], night_label_face, NIGHT_MUTED, 2.4)

    night_bottom = draw_lockup(canvas, center_x=night_center, top=136, width=306,
                               eyebrow=copy["eyebrow"], day=copy["day"], night=copy["night"],
                               sun=GOLD, moon=VIOLET, words=NIGHT_INK,
                               eyebrow_color=NIGHT_MUTED, fonts=fonts, glow=True)

    url_face = font(fonts["manrope"], 11, 600)
    draw_tracked_centered(draw, night_center, max(night_bottom + 34, 578), URL, url_face,
                          (123, 117, 148), 3.2)

    return canvas.convert("RGB").resize((W, H), Image.LANCZOS)


def main() -> None:
    fonts = ensure_fonts()
    OUT.mkdir(parents=True, exist_ok=True)
    for code, copy in COPY.items():
        image = render(code, copy, fonts)
        target = OUT / f"og-{code}.jpg"
        image.save(target, "JPEG", quality=90, optimize=True, progressive=True)
        print(f"wrote {target.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
