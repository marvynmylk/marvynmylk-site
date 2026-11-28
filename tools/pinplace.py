"""Place story-map pins.
Each map page in tools/pages.json has either
  "ll": [lon, lat]        a real place; the pin goes exactly there (tools/geo.py), or
  "area": ["County", ...] a district or county with no single spot; the pin goes in open space,
                          inside its counties when there's room, never on top of another pin.
Run after adding or changing map pages:  python3 tools/pinplace.py
It writes each page's "pin" back into pages.json."""
import json, os, re, math
T = os.path.dirname(os.path.abspath(__file__))
import sys; sys.path.insert(0, T)
import geo
P = T + '/pages.json'
B = json.load(open(T + '/storymap_base.json'))
GAP = 3.6          # minimum distance between pin tips, in map units (a pin is about 3.3 wide)
STEP = 0.4

def polys(d):
    out = []
    for part in re.findall(r'M[^Z]*Z', d):
        pts = [tuple(map(float, xy.split(','))) for xy in re.findall(r'-?[\d.]+,-?[\d.]+', part)]
        if len(pts) > 2: out.append(pts)
    return out

def inside(x, y, ps):
    hit = False
    for pts in ps:
        j = len(pts) - 1
        for i in range(len(pts)):
            xi, yi = pts[i]; xj, yj = pts[j]
            if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi: hit = not hit
            j = i
    return hit

COUNTY = {c['n']: polys(c['d']) for c in B['counties']}
STATE = polys(B['state'])
VB = B['vb']

def run():
    pages = json.load(open(P))
    placed = []
    for p in pages:
        if 'll' in p:
            p['pin'] = list(geo.to_map(*p['ll'])); placed.append(p['pin'])
    grid = [(VB[0] + 2 + i * STEP, VB[1] + 5 + j * STEP)
            for i in range(int((VB[2] - 4) / STEP)) for j in range(int((VB[3] - 6) / STEP))]
    grid = [g for g in grid if inside(g[0], g[1], STATE)]
    for p in pages:
        if 'area' not in p or 'll' in p: continue
        ps = [poly for n in p['area'] for poly in COUNTY[n]]
        xs = [x for poly in ps for x, _ in poly]; ys = [y for poly in ps for _, y in poly]
        cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
        free = [g for g in grid if all(math.dist(g, q) >= GAP for q in placed)]
        ins = [g for g in free if inside(g[0], g[1], ps)]
        pick = min(ins or free, key=lambda g: math.dist(g, (cx, cy)))
        p['pin'] = [round(pick[0], 2), round(pick[1], 2)]; placed.append(p['pin'])
    json.dump(pages, open(P, 'w'), indent=1)
    return pages

if __name__ == '__main__':
    for p in run():
        if 'pin' in p and p.get('pin'): print(p.get('label'), p['pin'])
