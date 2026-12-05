"""Build the Lắng Lời Bác card: two SVG faces (text outlined) and the print HTML.

Round 6 (2026-12-04): front = a woodcut-style picture of old Vietnam (a water jar in a village
courtyard) with a small brush "Lắng"; back = the poem, the credit and one hand-pressed red seal.
Red appears only in that seal. The picture is card-picture.png next to this file's output.

Units are millimetres. The card is portrait CR80: 54 x 85.6 mm trim, 3 mm bleed,
so each face is 60 x 91.6 mm and the trim box starts at (3, 3).
Usage: python3 -I build.py <fonts_dir> <out_dir>
"""
import json
import math
import random
import re
import sys
import unicodedata
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

FONTS_DIR, OUT = Path(sys.argv[1]), Path(sys.argv[2])
PICTURE = "card-picture.png"  # design/print/card-picture.png, copied next to the output SVGs
OUT.mkdir(parents=True, exist_ok=True)

# Stone palette (2026-12-04): off-white stone card, charcoal, warm grey; đỏ son only in the seal.
PAPER, INK, MUTED, RED = "#F4EFE7", "#2B2926", "#68625B", "#A8322D"
TONE = "#C9BFB1"  # tone-on-tone ripple lines, like the pebble's pressed relief
BLEED, TRIM_W, TRIM_H = 3.0, 54.0, 85.6
W, H = TRIM_W + 2 * BLEED, TRIM_H + 2 * BLEED
SAFE = (8.5, 51.5)  # text stays 5.5 mm inside the trim (no frame since the stone restyle)
MIN_PT = 7.0
MM_PER_PT = 25.4 / 72


def num(v):
    s = f"{v:.3f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Face:
    def __init__(self, path):
        self.tt = TTFont(path)
        self.glyphs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()
        self.upem = self.tt["head"].unitsPerEm
        self.hb = hb.Font(hb.Face(hb.Blob.from_file_path(str(path))))

    def run(self, text):
        buf = hb.Buffer()
        buf.add_str(unicodedata.normalize("NFC", text))
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {"kern": True, "liga": True})
        return list(zip(buf.glyph_infos, buf.glyph_positions))

    def width(self, text, size):
        return sum(p.x_advance for _, p in self.run(text)) * size / self.upem


FACES = {
    "serif-i": Face(FONTS_DIR / "lora-500i.ttf"),
    "serif-b": Face(FONTS_DIR / "lora-600.ttf"),
    "sans": Face(FONTS_DIR / "bvp-400.ttf"),
    "sans-m": Face(FONTS_DIR / "bvp-500.ttf"),
    "sans-b": Face(FONTS_DIR / "bvp-600.ttf"),
}
LOG = []  # every text line on the card: for the size and fit checks


def text(face, s, x, y, size, fill, anchor="start", side=""):
    """Return an outlined <path> for one line of text. size is in mm."""
    f = FACES[face]
    w = f.width(s, size)
    x0 = x - w / 2 if anchor == "middle" else x - w if anchor == "end" else x
    LOG.append({"side": side, "text": s, "pt": round(size / MM_PER_PT, 2),
                "x0": round(x0, 2), "x1": round(x0 + w, 2)})
    pen = SVGPathPen(f.glyphs, ntos=num)
    scale = size / f.upem
    cx = x0
    for info, pos in f.run(s):
        tp = TransformPen(pen, (scale, 0, 0, -scale, cx + pos.x_offset * scale, y - pos.y_offset * scale))
        f.glyphs[f.order[info.codepoint]].draw(tp)
        cx += pos.x_advance * scale
    return f'<path fill="{fill}" d="{pen.getCommands()}"><title>{s}</title></path>', x0 + w


def pt(p):
    return p * MM_PER_PT


def pressed_seal(cx, cy, size, seed=1951):
    """A square đỏ son seal that looks hand-pressed: a wobbly edge, a few bites where the ink
    missed, paper specks, and the Lắng motif (drop, ripple, one settling stroke) cut in paper colour.
    Pure vector, the same every build (fixed seed)."""
    rnd = random.Random(seed)
    h = size / 2
    r = size * 0.09  # corner radius
    phases = [rnd.uniform(0, 2 * math.pi) for _ in range(4)]
    pts = []
    n = 220
    for i in range(n):  # walk the rounded square's outline
        t = i / n * 4
        side, f = int(t), t - int(t)
        a = -h + r + f * (size - 2 * r)
        x, y, nx, ny = [(a, -h, 0, -1), (h, a, 1, 0), (-a, h, 0, 1), (-h, -a, -1, 0)][side]
        wob = sum(0.045 * size / 10 * math.sin((k + 2) * 2 * math.pi * i / n + phases[k]) for k in range(4))
        wob += rnd.uniform(-0.03, 0.03)
        pts.append((cx + x + nx * wob, cy + y + ny * wob))
    edge = "M" + " L".join(f"{num(x)} {num(y)}" for x, y in pts) + " Z"
    parts = [f'<path d="{edge}" fill="{RED}"/>']
    # bites: shallow paper-coloured notches along the edge, where the stamp did not touch
    for _ in range(7):
        i = rnd.randrange(n)
        x, y = pts[i]
        parts.append(f'<ellipse cx="{num(x)}" cy="{num(y)}" rx="{num(rnd.uniform(0.12, 0.32))}" '
                     f'ry="{num(rnd.uniform(0.06, 0.14))}" transform="rotate({rnd.randint(0, 179)} {num(x)} {num(y)})" fill="{PAPER}"/>')
    # uneven ink: paper specks, denser near the edge
    for _ in range(140):
        edge_bias = rnd.random() ** 0.5
        x = cx + rnd.choice((-1, 1)) * h * edge_bias * rnd.uniform(0.2, 0.98)
        y = cy + rnd.uniform(-h, h) * 0.98
        if rnd.random() < 0.5:
            x, y = cx + (y - cy), cy + (x - cx)
        parts.append(f'<circle cx="{num(x)}" cy="{num(y)}" r="{num(rnd.uniform(0.02, 0.07))}" fill="{PAPER}" '
                     f'opacity="{rnd.uniform(0.5, 1):.2f}"/>')
    # the motif cut in paper colour, simplified for 7 mm: the drop, one open ripple, the settling stroke
    k = size * 0.8 / 100
    ox, oy = cx - 50 * k, cy - 50 * k
    motif = ('<path d="M50 8 C50 8 42.5 18.5 42.5 23.5 A7.5 7.5 0 0 0 57.5 23.5 C57.5 18.5 50 8 50 8 Z"/>'
             '<path d="M50 50 C36 50 24 46.6 24 42 C24 37.4 36 34 50 34 C64 34 76 37.4 76 42 '
             'C76 47 80 52 84 58 C90 67 88 79 75 85 C64 90 46 91 30 91 L14 91"/>')
    parts.append(f'<g transform="translate({num(ox)} {num(oy)}) scale({k:.5f})" fill="none" stroke="{PAPER}" '
                 f'stroke-width="{num(0.3 / k)}" stroke-linecap="round" stroke-linejoin="round">{motif}</g>')
    return "<g>" + "".join(parts) + "</g>"


FRAME = f'<rect width="{num(W)}" height="{num(H)}" fill="{PAPER}"/>'

# The temporary brush wordmark (design/brand), already outlined; its baseline is y=0 in font units.
_brush = (Path(__file__).resolve().parents[2] / "brand" / "lang-brush-temp.svg").read_text(encoding="utf-8")
BRUSH_VB = [float(v) for v in re.search(r'viewBox="([^"]+)"', _brush).group(1).split()]
BRUSH_D = re.search(r' d="([^"]+)"', _brush).group(1)


def brush(x_right, baseline, height, side="back", fill=None):
    """The brush "Lắng", right-aligned at x_right, `height` mm from its top to the bottom of the g."""
    k = height / BRUSH_VB[3]
    x0 = x_right - (BRUSH_VB[0] + BRUSH_VB[2]) * k
    LOG.append({"side": side, "text": "[brush Lắng]", "pt": 99, "x0": round(x0 + BRUSH_VB[0] * k, 2), "x1": round(x_right, 2),
                "top": round(baseline + BRUSH_VB[1] * k, 2), "bottom": round(baseline + (BRUSH_VB[1] + BRUSH_VB[3]) * k, 2)})
    return f'<path fill="{fill or INK}" transform="translate({num(x0)} {num(baseline)}) scale({k:.6f})" d="{BRUSH_D}"><title>Lắng</title></path>'


BRUSH_H, BRUSH_RIGHT, BRUSH_TOP = 6.2, 25.0, 10.6  # the quiet paper in the picture's top-left


def front():
    # The picture fills the card (bleed included); a small brush "Lắng" sits in the quiet paper at the top.
    parts = [FRAME, f'<image href="{PICTURE}" x="0" y="0" width="{num(W)}" height="{num(H)}" '
                    f'preserveAspectRatio="xMidYMid slice"/>']
    parts.append(brush(BRUSH_RIGHT, BRUSH_TOP - BRUSH_VB[1] * BRUSH_H / BRUSH_VB[3], BRUSH_H, side="front"))
    return parts


def back():
    # Only the poem, the credit and the seal: quiet, centred, lots of paper.
    parts = [FRAME]
    poem = ["Không có việc gì khó", "Chỉ sợ lòng không bền", "Đào núi và lấp biển", "Quyết chí ắt làm nên."]
    for i, line in enumerate(poem):
        parts.append(text("serif-i", line, 30, 30.6 + i * 6.4, pt(10.2), INK, "middle", "back")[0])
    parts.append(f'<path d="M24 57.2 H36" stroke="{TONE}" stroke-width="0.25" stroke-linecap="round"/>')
    parts.append(text("sans", "Chủ tịch Hồ Chí Minh · 1951", 30, 63.4, pt(7.2), MUTED, "middle", "back")[0])
    parts.append(pressed_seal(30, 75.6, 7.4))
    return parts


def svg(parts, px):
    size = f'width="{num(W * 20)}" height="{num(H * 20)}"' if px else f'width="{num(W)}mm" height="{num(H)}mm"'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" {size} viewBox="0 0 {num(W)} {num(H)}">'
            + "".join(parts) + "</svg>")


import shutil
shutil.copy(Path(__file__).resolve().parents[1] / PICTURE, OUT / PICTURE)
faces = {"front": front(), "back": back()}
for side, parts in faces.items():
    (OUT / f"card-{side}.svg").write_text(svg(parts, px=True), encoding="utf-8")

# Print sheet: 8 mm slug around the bleed for crop marks and a label.
SLUG = 8.0
PW, PH = W + 2 * SLUG, H + 2 * SLUG
tx0, ty0, tx1, ty1 = SLUG + BLEED, SLUG + BLEED, SLUG + BLEED + TRIM_W, SLUG + BLEED + TRIM_H
marks = []
for x in (tx0, tx1):
    marks += [f"M{num(x)} 1 V{num(SLUG - 0.5)}", f"M{num(x)} {num(PH - SLUG + 0.5)} V{num(PH - 1)}"]
for y in (ty0, ty1):
    marks += [f"M1 {num(y)} H{num(SLUG - 0.5)}", f"M{num(PW - SLUG + 0.5)} {num(y)} H{num(PW - 1)}"]
pages = []
for side, label in (("front", "mặt trước"), ("back", "mặt sau")):
    slug, _ = text("sans", f"Lắng · thẻ Lời Bác · {label} · 85,6 × 54 mm · tràn lề 3 mm",
                   PW / 2, PH - 2.6, 1.8, "#000", "middle", "slug")
    pages.append(
        f'<div class="pg"><svg xmlns="http://www.w3.org/2000/svg" width="{num(PW)}mm" height="{num(PH)}mm" '
        f'viewBox="0 0 {num(PW)} {num(PH)}"><svg x="{num(SLUG)}" y="{num(SLUG)}" width="{num(W)}" height="{num(H)}" '
        f'viewBox="0 0 {num(W)} {num(H)}">{"".join(faces[side])}</svg>'
        f'<path d="{" ".join(marks)}" stroke="#000" stroke-width="0.1" fill="none"/>{slug}</svg></div>')
(OUT / "print.html").write_text(
    "<!doctype html><html><head><meta charset='utf-8'><style>"
    f"@page{{size:{num(PW)}mm {num(PH)}mm;margin:0}}html,body{{margin:0}}"
    f".pg{{width:{num(PW)}mm;height:{num(PH)}mm;break-after:page;overflow:hidden}}svg{{display:block}}"
    "</style></head><body>" + "".join(pages) + "</body></html>", encoding="utf-8")

boxes = {"page_mm": [PW, PH], "trim_mm": [tx0, ty0, tx1, ty1],
         "bleed_mm": [SLUG, SLUG, PW - SLUG, PH - SLUG]}
(OUT / "boxes.json").write_text(json.dumps(boxes), encoding="utf-8")

card_lines = [l for l in LOG if l["side"] != "slug"]
(OUT / "text-log.json").write_text(json.dumps(card_lines, ensure_ascii=False, indent=1), encoding="utf-8")
small = [l for l in card_lines if l["pt"] < MIN_PT]
outside = [l for l in card_lines if l["x0"] < SAFE[0] or l["x1"] > SAFE[1]]
print(f"lines={len(card_lines)} min_pt={min(l['pt'] for l in card_lines)} small={small} outside={outside}")
sys.exit(1 if small or outside else 0)
