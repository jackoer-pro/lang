"""Build the Lắng Lời Bác card: two SVG faces (text outlined) and the print HTML.

Units are millimetres. The card is portrait CR80: 54 x 85.6 mm trim, 3 mm bleed,
so each face is 60 x 91.6 mm and the trim box starts at (3, 3).
Usage: python3 -I build.py <fonts_dir> <out_dir>
"""
import json
import sys
import unicodedata
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

FONTS_DIR, OUT = Path(sys.argv[1]), Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)

PAPER, INK, MUTED, RED = "#F4F0E6", "#1F2A2E", "#5B6469", "#A8322D"
BLEED, TRIM_W, TRIM_H = 3.0, 54.0, 85.6
W, H = TRIM_W + 2 * BLEED, TRIM_H + 2 * BLEED
SAFE = (8.5, 51.5)  # text must stay inside the red border with 2.5 mm air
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


SCENE = """<g transform="translate(9.5 15) scale(0.15769)">
<circle cx="226" cy="30" r="12" fill="#A8322D"/>
<path d="M38 112 L32 30 M50 112 L56 24 M62 112 L70 40" fill="none" stroke="#3F6E5E" stroke-width="3" stroke-linecap="round"/>
<path d="M32 42 L18 36 L30 46 Z M33 60 L19 56 L31 64 Z M56 34 L70 28 L58 40 Z M57 56 L72 52 L59 61 Z M69 48 L82 44 L71 53 Z M34 78 L21 75 L33 82 Z" fill="#3F6E5E"/>
<path d="M32 70 H38 M32 92 H38 M50 66 H56 M51 90 H57 M64 74 H70 M65 96 H71" fill="none" stroke="#F4F0E6" stroke-width="1.6"/>
<rect x="110" y="72" width="80" height="34" fill="#EFE8D8" stroke="#5B6469" stroke-width="1.6"/>
<path d="M96 74 L150 40 L204 74 Z" fill="#C9A86A" stroke="#9C7440" stroke-width="1.6"/>
<path d="M108 66 L150 46 L192 66" fill="none" stroke="#9C7440" stroke-width="1.6" opacity="0.7"/>
<rect x="142" y="84" width="16" height="22" fill="#5B6469"/>
<path d="M0 112 H260" fill="none" stroke="#2B4C7E" stroke-width="1.6" opacity="0.4"/>
<ellipse cx="62" cy="128" rx="28" ry="7" fill="#82AC6C"/>
<ellipse cx="202" cy="132" rx="32" ry="8" fill="#6F9A5B"/>
<path d="M120 104 C126 111 126 119 120 126 C114 119 114 111 120 104 Z" fill="#E7A9B4"/>
<path d="M120 126 C113 126 108 121 106 115 C113 115 118 120 120 126 Z" fill="#D98E9C"/>
<path d="M120 126 C127 126 132 121 134 115 C127 115 122 120 120 126 Z" fill="#D98E9C"/>
<path d="M232 110 C236 115 236 120 232 124 C228 120 228 115 232 110 Z" fill="#E7A9B4"/>
<path d="M0 144 Q20 140 40 144 T80 144 T120 144 T160 144 T200 144 T240 144 T260 144" fill="none" stroke="#2B4C7E" stroke-width="1.6" opacity="0.5"/>
</g>"""

SEAL = f"""<g transform="translate(42.9 73.4)">
<rect width="7.6" height="7.6" rx="0.5" fill="{RED}"/>
<g transform="scale(0.19)"><path d="M20 8 C20 8 12 18 12 23 A8 8 0 0 0 28 23 C28 18 20 8 20 8 Z" fill="none" stroke="{PAPER}" stroke-width="1.8"/>
<path d="M15 25 Q17.5 23.5 20 25 T25 25" fill="none" stroke="{PAPER}" stroke-width="1.5" stroke-linecap="round"/></g>
</g>"""

FRAME = (f'<rect width="{num(W)}" height="{num(H)}" fill="{PAPER}"/>'
         f'<rect x="6" y="6" width="48" height="79.6" rx="1.6" fill="none" stroke="{RED}" stroke-width="0.3"/>')


def front():
    parts = [FRAME, SCENE]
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
    parts.append(f'<rect x="9.5" y="70.4" width="12" height="12" rx="0.6" fill="none" stroke="{MUTED}" '
                 f'stroke-width="0.2" stroke-dasharray="0.8 0.6"/>')
    parts.append(text("sans-b", "QR", 15.5, 77.4, pt(7.1), MUTED, "middle", "back")[0])
    parts.append(text("sans-m", "Quét để tải Lắng.", 23.0, 73.6, pt(7.1), INK, side="back")[0])
    parts.append(text("sans", "Máy không có NFC?", 23.0, 77.2, pt(7.1), MUTED, side="back")[0])
    parts.append(text("sans", "Quét mã sau giọt nước.", 23.0, 80.8, pt(7.1), MUTED, side="back")[0])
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
