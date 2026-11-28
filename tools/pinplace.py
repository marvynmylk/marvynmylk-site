"""Place story-map pins.
Each map page in tools/pages.json gets its pin from one of these, in this order:
  "ll": [lon, lat]          a real place; the pin goes exactly there (tools/geo.py).
  "district": "sldu:7"      a state Senate ("sldu") or House ("sldl") district; the pin goes
                            inside the real district (tools/districts.json, 2024 Census lines).
                            Pins may sit close to their neighbors when the geography calls for it.
  "area": ["County", ...]   a county or group of counties; the pin goes inside them, near the middle.
                            Add "near": [lon, lat] to pull it toward the part of the area the page is about.
  "free": true              a statewide page with no single place; the pin goes in the emptiest
                            open space of the opening (North Alabama) view, away from other pins.
Run after adding or changing map pages:  python3 tools/pinplace.py
It writes each page's "pin" back into pages.json."""
import json, os, re, math
T = os.path.dirname(os.path.abspath(__file__))
import sys; sys.path.insert(0, T)
import geo
from shapely.geometry import Polygon, Point, box
from shapely.ops import unary_union

P = T + '/pages.json'
B = json.load(open(T + '/storymap_base.json'))
D = json.load(open(T + '/districts.json'))
VB = B['vb']
NB = [5, -2, 46, 46 * VB[3] / VB[2]]   # the map's opening view (keep in step with storymap.py)
STEP = 0.25
GAP_NEAR = 2.2     # districts and areas: may sit near other pins
GAP_DIST = 1.3     # district pins stay near the middle of their district, even in a crowd

def polys(d):
    out = []
    for part in re.findall(r'M[^Z]*Z', d):
        pts = [tuple(map(float, xy.split(','))) for xy in re.findall(r'-?[\d.]+,-?[\d.]+', part)]
        if len(pts) > 2: out.append(Polygon(pts).buffer(0))
    return unary_union(out)

COUNTY = {c['n']: polys(c['d']) for c in B['counties']}
STATE = polys(B['state'])

def grid(shape):
    x0, y0, x1, y1 = shape.bounds
    pts = []
    y = y0
    while y <= y1:
        x = x0
        while x <= x1:
            if shape.contains(Point(x, y)): pts.append((x, y))
            x += STEP
        y += STEP
    return pts

def gap(g, placed): return min((math.dist(g, q) for q in placed), default=99)

def inside_pick(shape, target, placed, want):
    """Point inside shape, at least `want` from other pins, closest to target.
    If the shape is too crowded, take the point that's farthest from other pins."""
    core = shape.buffer(-0.35)
    if core.is_empty: core = shape
    pts = grid(core) or [target]
    ok = [g for g in pts if gap(g, placed) >= want]
    if ok: return min(ok, key=lambda g: math.dist(g, target))
    return max(pts, key=lambda g: (round(gap(g, placed), 1), -math.dist(g, target)))

def centre(shape):
    # aim for the middle by area; inside_pick keeps the pin inside the shape
    c = shape.centroid
    return (c.x, c.y)

def run():
    pages = json.load(open(P))
    placed = []
    put = lambda p, xy: (p.__setitem__('pin', [round(xy[0], 2), round(xy[1], 2)]), placed.append(p['pin']))
    for p in pages:
        if 'll' in p: put(p, geo.to_map(*p['ll']))
    for p in pages:
        if 'district' in p and 'll' not in p:
            shape = unary_union([Polygon(r).buffer(0) for r in D[p['district']]])
            put(p, inside_pick(shape, centre(shape), placed, GAP_DIST))
    for p in pages:
        if 'area' in p and not ('ll' in p or 'district' in p):
            shape = unary_union([COUNTY[n] for n in p['area']])
            target = geo.to_map(*p['near']) if 'near' in p else centre(shape)
            put(p, inside_pick(shape, target, placed, GAP_NEAR))
    view = STATE.intersection(box(NB[0] + 3, NB[1] + 6, NB[0] + NB[2] - 8, NB[1] + NB[3] - 3)).buffer(-1)
    cand = [g for g in grid(view) if not (g[0] < NB[0] + 7 and g[1] > NB[1] + NB[3] - 13)]  # clear of the zoom buttons
    for p in pages:
        if p.get('free'):
            pick = max(cand, key=lambda g: gap(g, placed))
            put(p, pick)
    json.dump(pages, open(P, 'w'), indent=1)
    return pages

if __name__ == '__main__':
    for p in run():
        if p.get('pin'): print(p.get('label'), p['pin'])
