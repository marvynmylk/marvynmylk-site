"""Builds articles/tally/alabama-map.js, the road map on the counties page (roads, rivers, cities, county lines).
Only needed if the map data changes. Needs shapely and pyshp, and these files in the folder you name:
  rna.shp, rna.dbf       Natural Earth ne_10m_roads_north_america
  rivers_na.json, rivers.json, lakes.json, lakes_na.json   Natural Earth 10m rivers and lakes
  counties.json, states.json   us-atlas 10m (U.S. Census Bureau lines), as GeoJSON
  cities.json            GeoNames places for AL, GA, FL, MS, TN (npm all-the-cities)
Usage: python3 tools/alabama_map.py <folder>"""
import sys, json, math, os, shapefile
from shapely.geometry import shape, box, Point
from shapely.ops import linemerge, unary_union
D = sys.argv[1] + '/'; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, S, E, N = -90, 29.4, -83.5, 35.6; BB = box(W, S, E, N); K = 1000   # map units: 1000 per degree of longitude
merc = lambda lat: math.degrees(math.log(math.tan(math.pi/4 + math.radians(lat)/2)))
TOP = merc(N)
xy = lambda p: (round((p[0]-W)*K), round((TOP-merc(p[1]))*K))
def path(g, tol, close=False):
    """Compact relative path: M then l moves."""
    g = g.simplify(tol)
    parts = list(getattr(g, 'geoms', [g])); out = ''
    for q in parts:
        rings = [q.exterior, *q.interiors] if q.geom_type == 'Polygon' else [q] if q.geom_type == 'LineString' else []
        for r in rings:
            pts = [xy(c) for c in r.coords]; ded = [pts[0]] + [b for a, b in zip(pts, pts[1:]) if a != b]
            if len(ded) < 2: continue
            s = 'M%d %d' % ded[0]; px, py = ded[0]; s += 'l'
            s += ' '.join('%d %d' % (b[0]-a[0], b[1]-a[1]) for a, b in zip(ded, ded[1:])).replace(' -', '-')
            out += s + ('z' if close else '')
    return out
load = lambda f: [(x['properties'], shape(x['geometry'])) for x in json.load(open(D+f))['features'] if x['geometry']]
counties = [(p['name'], g) for p, g in load('counties.json')]; AL = unary_union([g.buffer(.0005) for _, g in counties])
near = AL.buffer(.02)
states = [path(g.intersection(BB), .0012, True) for p, g in load('states.json') if g.intersects(BB) and p['name'] != 'Alabama']
# roads
groups = {}
sf = shapefile.Reader(shp=open(D+'rna.shp', 'rb'), dbf=open(D+'rna.dbf', 'rb'))
for sr in sf.iterShapeRecords(bbox=[W, S, E, N]):
    d = sr.record.as_dict(); g = shape(sr.shape.__geo_interface__).intersection(BB)
    if g.is_empty: continue
    n, cl, ty = d['number'], d['class'], d['type']; inside = g.intersects(AL)
    # I-22 opened after this data was drawn: it is the old US 78 freeway from Memphis to I-65
    if ty == 'Freeway' and (cl == 'U/C' or (cl == 'Federal' and n in ('78', '4') and g.centroid.x < -86.6)) and d['state'] in ('Alabama', 'Mississippi'): cl, n = 'Interstate', '22'
    k = 'i' if cl == 'Interstate' else 'u' if cl == 'Federal' else 's'
    if k == 's' and not (inside and ty != 'Other Paved' or inside and cl == 'State' and d['length'] > 12): continue
    groups.setdefault((k, n if k != 's' else '', inside or k == 'i'), []).append(g)
roads = []
for (k, n, ins), gs in sorted(groups.items()):
    if k == 's': gs = [g.intersection(near) for g in gs]
    u = unary_union(gs); u = linemerge(u) if u.geom_type != 'LineString' else u
    p = path(u, {'i': .0018, 'u': .003, 's': .005}[k] if ins else .01)
    if not p: continue
    # shield spots: along the road, inside Alabama
    a = u.intersection(AL); sh = []
    if n and k in 'iu' and not a.is_empty:
        for q in getattr(a, 'geoms', [a]):
            if q.geom_type != 'LineString' or q.length < (.12 if k == 'i' else .35): continue
            m = max(1, round(q.length/(.75 if k == 'i' else .9)))
            sh += [xy(q.interpolate((i+.5)/m, normalized=True).coords[0]) for i in range(m)]
    roads.append([k, n, p, sh])
# water
riv = []
for f, names in (('rivers_na.json', {'Black Warrior', 'Cahaba', 'Choctawhatchee', 'Conecuh', 'Pea', 'Tallapoosa', 'Sipsey', 'Coosa', 'Mulberry Fk.  of the Black Warrior', 'Locust Fk.  of the Black Warrior'}), ('rivers.json', {'Alabama', 'Chattahoochee', 'Tennessee', 'Tombigbee', 'Coosa'})):
    gs = {}
    for p, g in load(f):
        if p.get('name') in names and g.intersects(BB): gs.setdefault(p['name'], []).append(g.intersection(BB))
    for n, v in gs.items(): riv.append(path(linemerge(unary_union(v)) if len(v) > 1 else v[0], .006))
lakes = []
seen = set()
for f in ('lakes_na.json', 'lakes.json'):
    for p, g in load(f):
        g = g.buffer(0)
        if g.intersects(near) and p.get('name') not in seen: seen.add(p.get('name')); lakes.append(path(g, .003, True))
# towns
cty = json.load(open(D+'cities.json')); NOT = {'East Florence', 'Dixiana', 'Lake Purdy', 'Cahaba Heights', 'Brook Highland', 'Meadowbrook', 'Grayson Valley', 'Forestdale', 'Holtville', 'Horton', 'Pine Level', 'Moores Mill', 'Saks', 'Tillmans Corner', 'Highland Lakes', 'Mount Olive', 'Danville'}
SEATS = 'Prattville,Bay Minette,Clayton,Centreville,Oneonta,Union Springs,Greenville,Anniston,LaFayette,Centre,Clanton,Butler,Grove Hill,Ashland,Heflin,Elba,Tuscumbia,Evergreen,Rockford,Andalusia,Luverne,Cullman,Ozark,Selma,Fort Payne,Wetumpka,Brewton,Gadsden,Fayette,Russellville,Geneva,Eutaw,Greensboro,Abbeville,Dothan,Scottsboro,Birmingham,Vernon,Florence,Moulton,Opelika,Athens,Hayneville,Tuskegee,Huntsville,Linden,Hamilton,Guntersville,Mobile,Monroeville,Montgomery,Decatur,Marion,Carrollton,Troy,Wedowee,Phenix City,Columbiana,Ashville,Livingston,Talladega,Dadeville,Tuscaloosa,Jasper,Chatom,Camden,Double Springs'.split(',')
towns, have = [], set()
for c in sorted(cty, key=lambda c: -c['population']):
    if c['adminCode'] != 'AL' or c['name'] in NOT or c['name'] in have: continue
    if c['name'].lower() == 'lafayette': c['name'] = 'LaFayette'
    seat = c['name'] in SEATS
    if not seat and c['population'] < 1300 and c['name'] not in ('Fyffe', 'Dauphin Island', 'Mentone', 'Loachapoka'): continue
    p = Point(c['loc']['coordinates'])
    if not near.contains(p): continue
    have.add(c['name']); towns.append([c['name'], *xy(p.coords[0]), c['population'], 1 if seat else 0])
print('seats missing:', [s for s in SEATS if s not in have], len(SEATS))
far = [[c['name'].replace('LaGrange', 'LaGrange'), *xy(c['loc']['coordinates'])] for c in cty if c['adminCode'] != 'AL' and c['name'] in ('Atlanta', 'Columbus', 'Tallahassee', 'Chattanooga', 'Pensacola', 'Panama City', 'Meridian', 'Tupelo', 'Hattiesburg', 'Biloxi', 'Rome', 'Newnan', 'LaGrange', 'Macon', 'Albany') and c['population'] > 25000]
co = []
for n, g in sorted(counties):
    big = max(getattr(g, 'geoms', [g]), key=lambda q: q.area)
    c = big.centroid if big.contains(big.centroid) else big.representative_point()
    x0, y0 = xy((g.bounds[0], g.bounds[3])); x1, y1 = xy((g.bounds[2], g.bounds[1]))
    co.append([n, path(g, .0012, True), *xy(c.coords[0]), x1-x0, y1-y0])
b = AL.bounds; x0, y0 = xy((b[0], b[3])); x1, y1 = xy((b[2], b[1]))
M = dict(box=[x0, y0, x1-x0, y1-y0], states=states, counties=co, roads=roads, rivers=riv, lakes=lakes, towns=towns, far=far)
js = 'window.ALMAP=' + json.dumps(M, separators=(',', ':'), ensure_ascii=False) + ';\n'
open(R+'/articles/tally/alabama-map.js', 'w').write('/* Built by tools/alabama_map.py from Natural Earth, U.S. Census Bureau and GeoNames data. */\n' + js)
print(len(js)//1024, 'KB', {k: len(json.dumps(v))//1024 for k, v in M.items()}, M['box'], len(towns))
