"""Build Pawabase's brand files from the brand kit (pawabase-brand-kit/logos).

The symbol (capsule and code mark) and the wordmark are the kit's own outlined artwork, used as they are: only cropped, placed
and recoloured with the kit's inks. The word "cloud" in the Cloud lockup reuses the Plus Jakarta Sans outlines already in the
the previous cloud-dark.svg, kept in cloud-glyphs.svgfrag (font units), scaled to the kit's lettering. No dependencies beyond Python.

    python3 scripts/brand/build.py public/brand --kit ../pawabase-brand-kit
    python3 scripts/brand/build.py public/brand --kit ../pawabase-brand-kit --loader   # also print the Cloud loader's dot maps
    cp public/brand/favicon.svg public/favicon.svg && npm run seo:images && node scripts/email-assets.mjs && node scripts/blog/art.mjs

Then copy the same files to pawabase-cloud/web/public/brand (and its favicon.svg), and the mono lockups to the docs' logo/ folder.
"""
import argparse
import json
import re
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--kit", default="../pawabase-brand-kit")
ap.add_argument("--loader", action="store_true")
a = ap.parse_args()
KIT = Path(a.kit).expanduser() / "logos"
OUT = Path(a.out)
OUT.mkdir(parents=True, exist_ok=True)

ORANGE, IVORY, INK, WHITE, BLACK = "#ff6a00", "#fcf8f5", "#111113", "#ffffff", "#111113"

GROUP = re.compile(r'<g transform="translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)"><path fill="[^"]+" fill-rule="evenodd" d="([^"]+)"/></g>')


def groups(file):
    return [(float(tx), float(ty), float(s), d) for tx, ty, s, d in GROUP.findall((KIT / file).read_text())]


def polys(d):
    out = []
    for sub in re.findall(r"M[^MZ]+", d):
        out.append([tuple(map(float, p.split(","))) for p in re.findall(r"-?[\d.]+,-?[\d.]+", sub)])
    return out


def bbox(g):
    tx, ty, s, d = g
    xs, ys = [], []
    for poly in polys(d):
        xs += [tx + x * s for x, _ in poly]
        ys += [ty + y * s for _, y in poly]
    return min(xs), min(ys), max(xs), max(ys)


MARK, WORD = groups("pawabase-reversed.svg")  # the lockup: symbol, then lettering, already placed relative to each other
SYMBOL = groups("pawabase-symbol-orange.svg")[0]


def path(g, fill, opacity=None):
    tx, ty, s, d = g
    o = f' fill-opacity="{opacity}"' if opacity else ""
    return f'<path fill="{fill}"{o} fill-rule="evenodd" d="{d}" transform="translate({tx:.3f} {ty:.3f}) scale({s:.6f})"/>'


def svg(view, body, label):
    x, y, w, h = view
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x:.2f} {y:.2f} {w:.2f} {h:.2f}" role="img" aria-label="{label}"><title>{label}</title>{body}</svg>\n'


files = {}

# the symbol alone, centred in a 256 square with a 12.5% inset each side (its width sets the scale: it is wider than tall)
x0, y0, x1, y1 = bbox(SYMBOL)
k = 224 / (x1 - x0)
_, _, s0, d0 = SYMBOL
SQUARE = (16 - (x0 - SYMBOL[0]) * k, 128 - ((y0 + y1) / 2 - SYMBOL[1]) * k, s0 * k, d0)
for name, fill in [("mark", ORANGE), ("symbol-dark", ORANGE), ("symbol-light", ORANGE), ("mark-ivory", IVORY), ("mark-white", WHITE), ("mark-black", BLACK)]:
    files[f"{name}.svg"] = svg((0, 0, 256, 256), path(SQUARE, fill), "Pawabase")
files["favicon.svg"] = files["mark.svg"]

# the lockups, cropped to the artwork
mx0, my0, mx1, my1 = bbox(MARK)
wx0, wy0, wx1, wy1 = bbox(WORD)
top, bottom, left = min(my0, wy0), max(my1, wy1), mx0
for name, mfill, wfill in [("horizontal-dark", ORANGE, IVORY), ("horizontal-light", ORANGE, INK), ("horizontal-white", WHITE, WHITE), ("horizontal-black", BLACK, BLACK)]:
    files[f"{name}.svg"] = svg((left, top, wx1 - left, bottom - top), path(MARK, mfill) + path(WORD, wfill), "Pawabase")
for name, fill in [("wordmark-dark", IVORY), ("wordmark-light", INK)]:
    files[f"{name}.svg"] = svg((wx0, wy0, wx1 - wx0, wy1 - wy0), path(WORD, fill), "Pawabase")

# "cloud": the font outlines from the previous Cloud lockup, in font units (y up). The lettering spans ascender 760 to descender
# -205 there; scale them so that span matches the kit's lettering, on the same baseline.
CLOUD = Path(__file__).with_name("cloud-glyphs.svgfrag").read_text().split("\n", 1)[1].strip()
if CLOUD:
    S = 0.9 * (wy1 - wy0) / (760 + 205)  # the kit's traced lettering runs a little smaller than the font's metrics
    base = wy0 + 760 * S
    gap = 0.42 * (wy1 - wy0)  # about a word space at this size
    cx = wx1 + gap
    body_cloud = CLOUD
    files["_cloud"] = body_cloud
    for name, wfill in [("cloud-dark", IVORY), ("cloud-light", INK)]:
        word_cloud = f'<g fill="{wfill}" fill-opacity="0.6" transform="translate({cx:.2f},{base:.2f}) scale({S:.5f},-{S:.5f})">{body_cloud}</g>'
        # how far "cloud" reaches: the largest x over its glyphs' outlines (M/L/Q pairs and H values), each glyph at its offset
        def max_x(gd):
            xs = []
            for cmd, nums in re.findall(r"([MLQTCHVZ])([^MLQTCHVZ]*)", gd):
                vals = [float(v) for v in re.findall(r"-?[\d.]+", nums)]
                if cmd == "H":
                    xs += vals
                elif cmd in "MLQTC":
                    xs += vals[0::2]
            return max(xs)
        reach = max(float(off) + max_x(gd) for gd, off in re.findall(r'<path d="([^"]+)" transform="translate\(([\d.]+),0\)"/>', body_cloud))
        right = cx + reach * S
        files[f"{name}.svg"] = svg((left, top, right - left, bottom - top), path(MARK, ORANGE) + path(WORD, wfill) + word_cloud, "Pawabase Cloud")
    del files["_cloud"]

for name, body in files.items():
    (OUT / name).write_text(body)
print(json.dumps({k: len(v) for k, v in files.items()}))

if a.loader:
    # dot maps for pawabase-cloud/web/src/ui/loader.jsx: the square symbol (as in mark.svg) sampled on each grid; a cell is
    # "u" when enough of it is ink (even-odd fill), so the capsule's outline and the brackets survive coarse grids.
    tx, ty, s, d = SQUARE
    P = [[(tx + x * s, ty + y * s) for x, y in poly] for poly in polys(d)]

    def ink(px, py):
        inside = False
        for poly in P:
            n = len(poly)
            for i in range(n):
                (xa, ya), (xb, yb) = poly[i], poly[(i + 1) % n]
                if (ya > py) != (yb > py) and px < (xb - xa) * (py - ya) / (yb - ya) + xa:
                    inside = not inside
        return inside

    # the outer edge of the whole symbol, holes filled: coarse grids draw this silhouette instead of the thin strokes
    outer = []
    for i, poly in enumerate(P):
        px, py = poly[0]
        depth = 0
        for j, other in enumerate(P):
            if j == i:
                continue
            inside = False
            for m in range(len(other)):
                (xa, ya), (xb, yb) = other[m], other[(m + 1) % len(other)]
                if (ya > py) != (yb > py) and px < (xb - xa) * (py - ya) / (yb - ya) + xa:
                    inside = not inside
            depth += inside
        if depth == 0:
            outer.append(poly)

    def solid(px, py):
        for poly in outer:
            inside = False
            for m in range(len(poly)):
                (xa, ya), (xb, yb) = poly[m], poly[(m + 1) % len(poly)]
                if (ya > py) != (yb > py) and px < (xb - xa) * (py - ya) / (yb - ya) + xa:
                    inside = not inside
            if inside:
                return True
        return False

    for name, n, pitch, test, need in [("LARGE", 17, 13.5, ink, 4), ("SMALL", 11, 21, solid, 9), ("TINY", 9, 26, solid, 9)]:
        half = (n - 1) / 2
        rows = []
        for j in range(n):
            row = ""
            for i in range(n):
                cx, cy = 128 + (i - half) * pitch, 128 + (j - half) * pitch
                hits = sum(test(cx + (u / 4 - 0.5) * pitch, cy + (v / 4 - 0.5) * pitch) for u in range(5) for v in range(5))
                row += "u" if hits >= need else "."
            rows.append(row)
        print(name, json.dumps(rows), sum(r.count("u") for r in rows))
        for r in rows:
            print("   ", r)
