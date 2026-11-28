"""Boteh jegheh (paisley) ornament, drawn as SVG. Used for frames, borders and background patterns."""
OUTLINE = "M50 138C22 138 5 119 5 94C5 65 27 53 42 34C53 19 63 4 81 4C93 4 99 15 95 25C91 18 81 17 77 24C69 38 95 59 95 94C95 119 78 138 50 138Z"

def inner(k, **a):
    """A copy of the outline scaled by k around the middle of the belly."""
    attrs = " ".join(f'{n.replace("_","-")}="{v}"' for n, v in a.items())
    return f'<path transform="translate({50*(1-k):.2f} {96*(1-k):.2f}) scale({k})" d="{OUTLINE}" {attrs} vector-effect="non-scaling-stroke"/>'

def flower(cx, cy, r, col, eye):
    petals = "".join(f'<ellipse cx="{cx}" cy="{cy-r}" rx="{r*.46:.1f}" ry="{r*.8:.1f}" transform="rotate({d} {cx} {cy})"/>' for d in range(0, 360, 45))
    return f'<g fill="{col}">{petals}</g><circle cx="{cx}" cy="{cy}" r="{r*.5:.1f}" fill="{eye}"/>'

def motif(col, col2, w=2.2):
    """The full ornament: outline, dotted ring, inner boteh and a flower."""
    return (f'<path d="{OUTLINE}" fill="none" stroke="{col}" stroke-width="{w}"/>'
            + inner(.82, fill="none", stroke=col2, stroke_width=w*1.5, stroke_dasharray="0.1 5", stroke_linecap="round")
            + inner(.63, fill="none", stroke=col, stroke_width=w*.8)
            + flower(50, 96, 14, col2, col) + f'<circle cx="52" cy="66" r="3.2" fill="{col}"/><circle cx="58" cy="54" r="2.2" fill="{col}"/>')

def svg(vb, body, w, h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}">{body}</svg>'

def files():
    gold, white, green, red = "#e3a52f", "#ffffff", "#0b383f", "#8c2536"
    def tile(c1, c2, op):
        # two facing rows, offset like a termeh weave
        one = motif(c1, c2, 1.6)
        body = (f'<g opacity="{op}"><g transform="translate(14 12) rotate(-14 50 70)">{one}</g>'
                f'<g transform="translate(244 12) scale(-1 1) rotate(-14 50 70)">{one}</g>'
                f'<g transform="translate(144 172) scale(-1 1) rotate(-14 50 70)">{one}</g>'
                f'<g transform="translate(114 172) rotate(-14 50 70)">{one}</g>'
                + flower(129, 82, 9, c2, c1) + flower(0, 242, 9, c2, c1) + flower(258, 242, 9, c2, c1) + '</g>')
        return svg("0 0 258 320", body, 258, 320)
    def border(bg, c1, c2):
        body = (f'<rect width="120" height="56" fill="{bg}"/><path d="M0 3H120M0 53H120" stroke="{c1}" stroke-width="2"/>'
                f'<g transform="translate(15 8) scale(.29) rotate(-12 50 70)">{motif(c1, c2, 4)}</g>'
                f'<g transform="translate(105 8) scale(-.29 .29) rotate(-12 50 70)">{motif(c1, c2, 4)}</g>'
                + flower(60, 28, 6, c2, c1) + flower(0, 28, 4, c1, c2) + flower(120, 28, 4, c1, c2))
        return svg("0 0 120 56", body, 120, 56)
    return {
        "tile-light.svg": tile(white, gold, ".10"), "tile-green.svg": tile(green, gold, ".09"),
        "border.svg": border("#072a30", gold, white),
        "boteh-gold.svg": svg("0 0 100 142", motif(gold, gold, 4), 100, 142),
        "boteh-red.svg": svg("0 0 100 142", f'<path d="{OUTLINE}" fill="{red}"/>' + inner(.62, fill="none", stroke=white, stroke_width=1) , 100, 142),
        "boteh-pair.svg": svg("0 0 250 156", f'<g transform="translate(14 8) rotate(-14 50 70)">{motif(green, gold, 4)}</g><g transform="translate(236 8) scale(-1 1) rotate(-14 50 70)">{motif(green, gold, 4)}</g>' + flower(125, 88, 11, gold, green), 250, 156),
    }

def frame(src, label, uid, cls=""):
    """A photo cut to the boteh shape, with a stitched gold edge."""
    edges = "".join(f'<path d="{OUTLINE}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"/>'
                    for c, w in (("#e3a52f", 10.5), ("#0b383f", 9.2), ("#e3a52f", 4.4)))
    return (f'<svg class="bframe {cls}" viewBox="-7 -5 114 152" role="img" aria-label="{label}">'
            f'<defs><clipPath id="{uid}"><path d="{OUTLINE}"/></clipPath></defs>{edges}'
            f'<image href="{src}" x="0" y="0" width="100" height="142" preserveAspectRatio="xMidYMid slice" clip-path="url(#{uid})"/></svg>')
