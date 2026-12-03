import json, sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import RectangleObject
src, dst, boxes = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
k = 72 / 25.4
PW, PH = boxes["page_mm"]
def box(b):  # mm, top-left origin -> PDF points, bottom-left origin
    x0, y0, x1, y1 = b
    return RectangleObject([x0 * k, (PH - y1) * k, x1 * k, (PH - y0) * k])
r, w = PdfReader(src), PdfWriter()
for page in r.pages:
    page.trimbox = box(boxes["trim_mm"])
    page.bleedbox = box(boxes["bleed_mm"])
    w.add_page(page)
w.add_metadata({"/Title": "Lắng - thẻ Lời Bác (in)", "/Subject": "85.6 x 54 mm, bleed 3 mm, text outlined"})
w.write(dst)
