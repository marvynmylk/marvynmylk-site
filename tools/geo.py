"""Put a longitude/latitude on the story map. Matches d3.geoAlbersUsa().scale(1300).translate([487.5,305])
(the projection us-atlas uses), shifted so Alabama's corner is (0,0), the same space as storymap_base.json."""
from math import radians, sin, cos, sqrt
K, TX, TY = 1300.0, 487.5, 305.0
P0, P1 = radians(29.5), radians(45.5)
N = (sin(P0) + sin(P1)) / 2; C = 1 + sin(P0) * (2 * N - sin(P0)); R0 = sqrt(C) / N
def _raw(lon, lat):
    l = radians(lon + 96.0); p = radians(lat)
    r = sqrt(C - 2 * N * sin(p)) / N
    return r * sin(l * N), R0 - r * cos(l * N)
XC, YC = _raw(-0.6 - 96.0, 38.7)  # d3 applies center [-0.6, 38.7] to the raw projection, unrotated
def albers(lon, lat):
    x, y = _raw(lon, lat)
    return TX + K * (x - XC), TY - K * (y - YC)
AL0 = (641.5328387127381, 379.66026956948264)  # Alabama's top-left corner in that projection
def to_map(lon, lat):
    x, y = albers(lon, lat); return round(x - AL0[0], 2), round(y - AL0[1], 2)
