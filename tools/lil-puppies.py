"""Makes src/assets/lil-puppies.js: the dog outlines around the "Dog genes" chart.

    npm run puppies                                   download the LilPuppies font
    npm run puppies -- --from=../LilPuppies           or read a copy on this computer

Needs Python with fontTools (pip install fonttools).
"""
import io
import json
import os
import sys
import urllib.request

from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont

SOURCE = 'https://mforando.github.io/LilPuppies'
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src', 'assets', 'lil-puppies.js')
folder = next((arg[7:] for arg in sys.argv if arg.startswith('--from=')), None)


def load(name):
    if folder:
        with open(os.path.join(folder, name), 'rb') as file:
            return file.read()
    with urllib.request.urlopen(f'{SOURCE}/{name}', timeout=60) as response:
        return response.read()


def simplify(points, tolerance):
    """Ramer-Douglas-Peucker: drop points that barely change the shape."""
    if len(points) < 3:
        return points
    (ax, ay), (bx, by) = points[0], points[-1]
    length = ((bx - ax) ** 2 + (by - ay) ** 2) ** 0.5
    away = [abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / length if length else ((x - ax) ** 2 + (y - ay) ** 2) ** 0.5
            for x, y in points[1:-1]]
    far = max(range(len(away)), key=away.__getitem__)
    if away[far] <= tolerance:
        return [points[0], points[-1]]
    return simplify(points[:far + 2], tolerance)[:-1] + simplify(points[far + 1:], tolerance)


def outlines(glyphs, name):
    """The glyph's curves as closed rings of points, with y running down the paper."""
    pen = DecomposingRecordingPen(glyphs)
    glyphs[name].draw(pen)
    rings, ring = [], []
    for kind, args in pen.value:
        if kind == 'moveTo':
            ring = [args[0]]
        elif kind == 'lineTo':
            ring.append(args[0])
        elif kind == 'qCurveTo':
            # Points between two control points are left out of the font
            controls = args[:-1]
            for i, c in enumerate(controls):
                last = i == len(controls) - 1
                end = args[-1] if last else tuple((c[k] + controls[i + 1][k]) / 2 for k in (0, 1))
                start = ring[-1]
                ring += [tuple((1 - t) ** 2 * start[k] + 2 * t * (1 - t) * c[k] + t * t * end[k] for k in (0, 1))
                         for t in (.25, .5, .75, 1)]
        elif kind == 'closePath':
            if ring[0] != ring[-1]:
                ring.append(ring[0])
            half = len(ring) // 2
            rings.append(simplify(ring[:half + 1], 3)[:-1] + simplify(ring[half:], 3))
    return [[v for x, y in ring for v in (round(x) - 500, -round(y))] for ring in rings]


breeds = json.loads(load('lilpuppies_breeds.json').decode('utf8'))
font = TTFont(io.BytesIO(load('lilpuppies.ttf')))
glyphs, names = font.getGlyphSet(), font.getBestCmap()
rows = [f"  {json.dumps(code)}: {json.dumps(outlines(glyphs, names[ord(breed['char'])]), separators=(',', ':'))}"
        for code, breed in breeds.items()]
with open(OUT, 'w', encoding='utf8', newline='\n') as file:
    file.write('// Made by tools/lil-puppies.py from https://github.com/mforando/LilPuppies. Do not edit by hand.\n'
               '// The photos behind the dogs, and their licences, are listed in that repository.\n'
               '// Breed code to rings of x, y, x, y... Dogs fit in 900 x 680, with 0, 0 between their feet.\n'
               'export default {\n' + ',\n'.join(rows) + '\n}\n')
print(f'Saved src/assets/lil-puppies.js: {len(rows)} dogs, {os.path.getsize(OUT) // 1024} KB')
