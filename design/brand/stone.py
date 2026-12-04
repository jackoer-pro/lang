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
    "RED": "#A8322D",     # đỏ son seal, streak, goal line
    "PEBBLE": "#DCD4C8",  # the drop's own colour (product)
}


def glass_drop(w, uid="d", ripples=3, strong=False, label="Giọt nước Lắng"):
    """A clear water drop above ripples, drawn on a light stone ground (viewBox 120 x 170)."""
    h = round(w * 170 / 120)
    o = (0.55, 0.38, 0.22) if strong else (0.45, 0.28, 0.14)
    rings = "".join(
        f'<ellipse cx="60" cy="{134 + 2 * i}" rx="{26 + 16 * i}" ry="{4.2 + 2.9 * i:.1f}" fill="none" '
        f'stroke="#7D756B" stroke-width="{1.5 - 0.25 * i:.2f}" opacity="{o[i]}"></ellipse>'
        for i in range(ripples))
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
