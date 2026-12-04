"""Build the Lắng Lời Bác card: two SVG faces (text outlined) and the print HTML.

Units are millimetres. The card is portrait CR80: 54 x 85.6 mm trim, 3 mm bleed,
so each face is 60 x 91.6 mm and the trim box starts at (3, 3).
Usage: python3 -I build.py <fonts_dir> <out_dir>
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

FONTS_DIR, OUT = Path(sys.argv[1]), Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)

# Stone palette (2026-12-04): off-white stone card, charcoal, warm grey; đỏ son is the only colour.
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


# The pebble's face in print: a drop above four ripple rings and two lines sweeping to the lower left.
DROP = "M60 6 C60 6 24 50 24 76 A36 36 0 0 0 96 76 C96 50 60 6 60 6 Z"
MOTIF = (
    '<defs><linearGradient id="dropfill" x1="0" y1="0" x2="0.4" y2="1">'
    '<stop offset="0" stop-color="#E4DCD1"/><stop offset="1" stop-color="#C4BAAC"/></linearGradient></defs>'
    + "".join(f'<ellipse cx="30" cy="31.6" rx="{num(3.2 * k)}" ry="{num(0.82 * k)}" fill="none" stroke="{TONE}" stroke-width="0.28"/>'
              for k in (1, 2, 3.05, 4.15))
    + f'<path d="M54 26.5 C49 33.5 39 37 30 38.2 C20 39.5 10 40.8 0 44.6" fill="none" stroke="{TONE}" stroke-width="0.3"/>'
    + f'<path d="M55 30.5 C50 36.5 41 40 32 41.2 C22 42.5 12 43.8 0 47.6" fill="none" stroke="{TONE}" stroke-width="0.26"/>'
    + f'<g transform="translate(25.5 17.05) scale(0.075)"><path d="{DROP}" fill="url(#dropfill)" stroke="{INK}" stroke-width="2.4" stroke-opacity="0.75"/>'
    + f'<ellipse cx="45" cy="60" rx="5" ry="11" transform="rotate(24 45 60)" fill="{PAPER}" opacity="0.9"/></g>'
)

SEAL = f"""<g transform="translate(42.9 73.4)">
<rect width="7.6" height="7.6" rx="0.5" fill="{RED}"/>
<g transform="scale(0.19)"><path d="M20 8 C20 8 12 18 12 23 A8 8 0 0 0 28 23 C28 18 20 8 20 8 Z" fill="none" stroke="{PAPER}" stroke-width="1.8"/>
<path d="M15 25 Q17.5 23.5 20 25 T25 25" fill="none" stroke="{PAPER}" stroke-width="1.5" stroke-linecap="round"/></g>
</g>"""

FRAME = f'<rect width="{num(W)}" height="{num(H)}" fill="{PAPER}"/>'

# The temporary brush wordmark (design/brand), already outlined; its baseline is y=0 in font units.
_brush = (Path(__file__).resolve().parents[2] / "brand" / "lang-brush-temp.svg").read_text(encoding="utf-8")
BRUSH_VB = [float(v) for v in re.search(r'viewBox="([^"]+)"', _brush).group(1).split()]
BRUSH_D = re.search(r' d="([^"]+)"', _brush).group(1)


def brush(x_right, baseline, height):
    """The brush "Lắng", right-aligned at x_right, `height` mm from its top to the bottom of the g."""
    k = height / BRUSH_VB[3]
    x0 = x_right - (BRUSH_VB[0] + BRUSH_VB[2]) * k
    LOG.append({"side": "back", "text": "[brush Lắng]", "pt": 99, "x0": round(x0 + BRUSH_VB[0] * k, 2), "x1": round(x_right, 2),
                "top": round(baseline + BRUSH_VB[1] * k, 2), "bottom": round(baseline + (BRUSH_VB[1] + BRUSH_VB[3]) * k, 2)})
    return f'<path fill="{INK}" transform="translate({num(x0)} {num(baseline)}) scale({k:.6f})" d="{BRUSH_D}"><title>Lắng</title></path>'


def front():
    parts = [FRAME, MOTIF]
    parts.append(text("sans-b", "Lời Bác dạy", 30, 12.4, pt(7.4), RED, "middle", "front")[0])
    poem = ["Không có việc gì khó", "Chỉ sợ lòng không bền", "Đào núi và lấp biển", "Quyết chí ắt làm nên."]
    for i, line in enumerate(poem):
        parts.append(text("serif-i", line, 30, 49.4 + i * 5.2, pt(9.5), INK, "middle", "front")[0])
    parts.append(f'<path d="M27 69.0 H33" stroke="{RED}" stroke-width="0.3"/>')
    parts.append(text("sans-m", "Chủ tịch Hồ Chí Minh", 9.5, 77.4, pt(7.1), MUTED, side="front")[0])
    parts.append(text("sans", "1951", 9.5, 81.0, pt(7.1), MUTED, side="front")[0])
    parts.append(SEAL)
    return parts


def back():
    parts = [FRAME]
    parts.append(text("serif-b", "Lòng bền 21 ngày", 9.5, 14.6, pt(11.5), INK, side="back")[0])
    parts.append(text("serif-i", "Chỉ sợ lòng không bền.", 9.5, 19.6, pt(7.4), RED, side="back")[0])
    parts.append(text("sans", "Việc khó của tôi", 9.5, 26.4, pt(7.4), INK, side="back")[0])
    parts.append(f'<path d="M9.5 31.8 H50.5" stroke="{MUTED}" stroke-width="0.2"/>')
    p, x1 = text("sans", "Mỗi ngày lắng lại", 9.5, 37.8, pt(7.4), INK, side="back")
    parts.append(p)
    parts.append(f'<path d="M{num(x1 + 1.2)} 38.2 H{num(x1 + 8.4)}" stroke="{MUTED}" stroke-width="0.2"/>')
    parts.append(text("sans", "giờ", x1 + 9.6, 37.8, pt(7.4), INK, side="back")[0])
    step = (50.5 - 9.5 - 4.2) / 6
    for row in range(3):
        for col in range(7):
            parts.append(f'<circle cx="{num(11.6 + col * step)}" cy="{num(43.6 + row * 6)}" r="2.1" '
                         f'fill="none" stroke="{RED}" stroke-width="0.3"/>')
    parts.append(text("sans", "Giữ lời mỗi ngày, tô một vòng.", 9.5, 62.2, pt(7.1), MUTED, side="back")[0])
    p, x1 = text("sans", "Ký tên", 9.5, 67.8, pt(7.4), INK, side="back")
    parts.append(p)
    parts.append(f'<path d="M{num(x1 + 1.5)} 68.1 H50.5" stroke="{MUTED}" stroke-width="0.2"/>')
    # No QR (grill Q4/Q19): the app is found by name, on the same baselines as the front's credit.
    parts.append(text("sans-m", "Tải Lắng", 9.5, 77.4, pt(7.1), INK, side="back")[0])
    parts.append(brush(50.5, 75.4, 5.8))
    parts.append(text("sans", "Tìm “Lắng” trên App Store.", 9.5, 81.0, pt(7.1), MUTED, side="back")[0])
    return parts


def svg(parts, px):
    size = f'width="{num(W * 20)}" height="{num(H * 20)}"' if px else f'width="{num(W)}mm" height="{num(H)}mm"'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" {size} viewBox="0 0 {num(W)} {num(H)}">'
            + "".join(parts) + "</svg>")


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
