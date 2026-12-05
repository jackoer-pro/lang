"""Lắng stone palette (2026-12-04) and the clear-water drop, shared by the app boards, the card and the photo artwork.

The user's reference: stone beige, warm grey, charcoal; we keep only the đỏ son seal as colour.
Names stay as in gen_head.py (JADE = the accent) so the generators don't change shape.
"""

STONE = {
    "PAPER": "#F1ECE4",   # app background, stone light
    "CARD": "#FAF7F2",    # surfaces
    "LINE": "#DDD5C9",    # hairlines, segmented track
    "INK": "#2B2926",     # charcoal text
    "MUTED": "#68625B",   # warm grey text
    "JADE": "#34312D",    # accent = charcoal (buttons, active tab, bars)
    "JADE_L": "#B9B1A6",  # warm grey (inactive bars, ring track)
    "JADE_T": "#E6E0D6",  # stone tint (highlighted row, banners)
    "RED": "#A8322D",     # đỏ son: only the hand-pressed seal on the card back (round 6). Never on the drop, app or site.
    "PEBBLE": "#DCD4C8",  # the drop's own colour (product)
}


def _bez(p0, p1, p2, p3, n):
    out = []
    for i in range(n + 1):
        t = i / n; u = 1 - t
        out.append(tuple(u ** 3 * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t ** 3 * p3[k] for k in (0, 1)))
    return out


def stream_strands(cx, cy, rx, ry, n=4, gap=2.8):
    """Path data for the motif's stream under a ripple of centre (cx, cy) and radii rx, ry.
    The outer strand starts at the ripple's right tip; inner strands start where they leave the ellipse."""
    x0, base = cx + rx, min(cy + 31, 166)
    pts = _bez((x0, cy), (x0 + 7, cy + 5), (x0 + 6, cy + 17), (x0 - 4, cy + 23), 32)
    pts += _bez((x0 - 4, cy + 23), (x0 - 14, base - 3), (x0 - 30, base), (x0 - 50, base), 32)[1:]
    end = 6
    steps = max(2, int((x0 - 50 - end) / 1.5))
    pts += [(x0 - 50 - (x0 - 50 - end) * j / steps, base) for j in range(1, steps + 1)]
    inside = lambda q: ((q[0] - cx) / rx) ** 2 + ((q[1] - cy) / ry) ** 2 < 1
    # inner side: the normal that points from the first point toward the ripple's centre
    tx, ty = pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]
    sgn = 1 if (-ty) * (cx - pts[0][0]) + tx * (cy - pts[0][1]) > 0 else -1
    d = []
    for k in range(n):
        q = []
        for i, (x, y) in enumerate(pts):
            a, b = pts[max(i - 1, 0)], pts[min(i + 1, len(pts) - 1)]
            ux, uy = b[0] - a[0], b[1] - a[1]; m = (ux * ux + uy * uy) ** 0.5 or 1
            q.append((x + sgn * (-uy / m) * gap * k, y + sgn * (ux / m) * gap * k))
        j = 0
        while j < len(q) and inside(q[j]): j += 1
        if j == len(q): continue
        if j > 0:  # bisect to the ellipse edge so the strand touches the ripple
            lo, hi = q[j - 1], q[j]
            for _ in range(14):
                mid = ((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2)
                lo, hi = (mid, hi) if inside(mid) else (lo, mid)
            q = [hi] + q[j:]
        d.append("M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in q))
    return " ".join(d)



def glass_drop(w, uid="d", ripples=3, strong=False, label="Giọt nước Lắng"):
    """A clear water drop above ripples, drawn on a light stone ground (viewBox 120 x 170)."""
    h = round(w * 170 / 120)
    o = (0.6, 0.5, 0.42) if strong else (0.5, 0.42, 0.34)
    # Round 6: the one-line motif. Closed ripples, then 4 raised lines leave the outer ripple on the
    # right, turn down and settle into still lines that fade out to the left (like the pebble's swirl).
    ring = [(60, 132 + 2 * i, 22 + 13 * i, 3.6 + 2.4 * i) for i in range(ripples)]
    rings = "".join(
        f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry:.1f}" fill="none" '
        f'stroke="#7D756B" stroke-width="{1.4 - 0.15 * i:.2f}" opacity="{o[i]}"></ellipse>'
        for i, (cx, cy, rx, ry) in enumerate(ring))
    if ring:
        rings += (f'<defs><linearGradient id="still{uid}" gradientUnits="userSpaceOnUse" x1="6" y1="0" x2="44" y2="0">'
                  f'<stop offset="0" stop-color="#7D756B" stop-opacity="0"></stop>'
                  f'<stop offset="1" stop-color="#7D756B" stop-opacity="{o[-1]}"></stop></linearGradient></defs>'
                  f'<path d="{stream_strands(*ring[-1])}" fill="none" stroke="url(#still{uid})" stroke-width="1.15" '
                  f'stroke-linecap="round" stroke-linejoin="round"></path>')
    D = "M60 6 C60 6 24 50 24 76 A36 36 0 0 0 96 76 C96 50 60 6 60 6 Z"
    return (
        f'<svg width="{w}" height="{h}" viewBox="0 0 120 170" role="img" aria-label="{label}">'
        '<defs>'
        f'<radialGradient id="b{uid}" cx="0.44" cy="0.64" r="0.64">'
        '<stop offset="0" stop-color="#FDFCFA"></stop><stop offset="0.5" stop-color="#E9E4DC"></stop>'
        '<stop offset="0.82" stop-color="#BDB5AA"></stop><stop offset="1" stop-color="#857D73"></stop></radialGradient>'
        f'<radialGradient id="s{uid}" cx="0.5" cy="0.5" r="0.5">'
        '<stop offset="0" stop-color="#5F584F" stop-opacity="0.32"></stop>'
        '<stop offset="1" stop-color="#5F584F" stop-opacity="0"></stop></radialGradient>'
        f'<filter id="f{uid}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"></feGaussianBlur></filter>'
        f'<filter id="g{uid}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.7"></feGaussianBlur></filter>'
        f'<clipPath id="c{uid}"><path d="{D}"></path></clipPath>'
        '</defs>'
        f'<ellipse cx="60" cy="134" rx="22" ry="3.4" fill="url(#s{uid})"></ellipse>'
        f'{rings}'
        f'<path d="{D}" fill="url(#b{uid})"></path>'
        # refraction: a darker band inside the right edge, and the background showing through the top
        f'<g clip-path="url(#c{uid})">'
        f'<path d="M84 40 C95 58 99 70 98 80 A38 38 0 0 1 64 116" fill="none" stroke="#4E4842" stroke-width="7" opacity="0.2" filter="url(#f{uid})"></path>'
        f'<path d="M38 96 Q60 116 82 96" fill="none" stroke="#FFFFFF" stroke-width="4.5" opacity="0.75" filter="url(#f{uid})"></path>'
        '</g>'
        f'<path d="{D}" fill="none" stroke="#6A635A" stroke-width="1.1" opacity="0.55"></path>'
        # specular highlights
        f'<ellipse cx="45" cy="60" rx="5" ry="11" transform="rotate(24 45 60)" fill="#FFFFFF" opacity="0.95" filter="url(#g{uid})"></ellipse>'
        '<circle cx="41" cy="80" r="2.2" fill="#FFFFFF" opacity="0.85"></circle>'
        '</svg>')


def contrast(a, b):
    def lum(h):
        h = h.lstrip("#")
        c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
        c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
    l1, l2 = sorted((lum(a), lum(b)), reverse=True)
    return (l1 + 0.05) / (l2 + 0.05)


if __name__ == "__main__":
    s = STONE
    for fg, bg in [("INK", "PAPER"), ("MUTED", "PAPER"), ("MUTED", "CARD"), ("MUTED", "JADE_T"), ("INK", "LINE"),
                   ("PAPER", "JADE"), ("JADE", "PAPER"), ("JADE", "JADE_T"), ("RED", "PAPER"), ("RED", "CARD"), ("PAPER", "RED"),
                   ("MUTED", "LINE"), ("INK", "PEBBLE")]:
        print(f"{fg:6} on {bg:7} {contrast(s[fg], s[bg]):.2f}")
