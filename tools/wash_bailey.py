"""Mix the hand-painted layer for "Bailey in the grass": where to lay which colour over the plot.

    python tools/wash_bailey.py bailey/20200322_150202.jpg [preview.png]

It only plans the paint. The plotter never draws it. The colours come from a short list of washes,
not from the photo, which only decides where each one goes. Needs opencv-python and numpy.
"""
import base64
import json
import re
import sys

import cv2
import numpy as np

DOTS = 2  # to a mm of the drawing, which is 500 x 430 mm
WIDE, HIGH = 500 * DOTS, 430 * DOTS
SCALE = WIDE / 996  # The drawing shows 996 pixels of the small copy, from -40, 120
shapes = json.load(open('tools/portraits/bailey-shapes.json'))
rng = np.random.default_rng(11)


def place(image, pixels, border):
    """Move a picture of the small copy, with `pixels` to each of its pixels, to the drawing."""
    k = SCALE / pixels
    return cv2.warpAffine(image, np.float32([[k, 0, 40 * SCALE], [0, k, -120 * SCALE]]), (WIDE, HIGH), flags=cv2.INTER_AREA, borderMode=border)


def ramp(n, low, high):
    t = np.clip((n - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def soft(n, size):
    return cv2.GaussianBlur(n.astype(np.float32), (0, 0), size)


def cloud(size):
    n = soft(rng.standard_normal((HIGH, WIDE)), size)
    return n / n.std()


photo = cv2.imread(sys.argv[1])
photo = place(cv2.resize(photo, (1812, 2416), interpolation=cv2.INTER_AREA), 2, cv2.BORDER_REFLECT)
mask = place(cv2.imread('tools/portraits/bailey-mask.png'), 2, cv2.BORDER_CONSTANT)
dog, cloth = mask[..., 2] > 127, mask[..., 1] > 127
fur = dog & ~cloth
shade_ring = (np.array(shapes['shadow'], float) + [40, -120]) * SCALE
shadow = (cv2.fillPoly(np.zeros((HIGH, WIDE), np.uint8), [np.int32(shade_ring)], 1) > 0) & ~dog
# Each colour is taken from the dog or from the grass, never a mix of the two at her edge
within = np.where(dog, 1.0, 0.0)
share = np.maximum(soft(cv2.erode(within, np.ones((3, 3))), 2.5), 1e-3)
blue, green, red = [soft(photo[..., k] / 255.0 * cv2.erode(within, np.ones((3, 3))), 2.5) / share for k in range(3)]
light = red * 0.3 + green * 0.59 + blue * 0.11

# The same heart as in ink-photo.js
heart = re.search(r'HEART = \{ x: ([\d.]+), y: ([\d.]+), size: ([\d.]+)', open('tools/ink-photo.js', encoding='utf8').read())
hx, hy, size = [float(n) for n in heart.groups()]
curves = np.array([[[0, -5.91], [1.09, -7.19], [2.76, -8], [4.5, -8]], [[4.5, -8], [7.58, -8], [10, -5.58], [10, -2.5]],
                   [[10, -2.5], [10, 1.28], [6.6, 4.36], [1.45, 9.04]], [[1.45, 9.04], [0.97, 9.48], [0.48, 9.91], [0, 10.35]]])
t = np.linspace(0, 1, 200)[:, None]
edge = np.vstack([(1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d for a, b, c, d in curves])
y, x = np.mgrid[0:HIGH, 0:WIDE] / DOTS
dx, dy = np.abs(x - hx), y - hy
rim = np.interp(np.arctan2(dx, -dy), np.arctan2(edge[:, 0], -edge[:, 1]), np.hypot(edge[:, 0], edge[:, 1]) * size)
far = np.hypot(dx, dy) / rim

paper = np.ones((HIGH, WIDE, 3), np.float32)


def wash(color, amount, pooled=0.0):
    """Lay a see-through wash. Paint gathers a little where the wash ends."""
    global paper
    amount = np.clip(amount, 0, 1).astype(np.float32)
    if pooled:
        amount = np.clip(amount * (1 + pooled * (1 - ramp(soft(amount, 3), 0.45, 0.95))), 0, 1.25)
    ink = np.array([int(color[k:k + 2], 16) / 255 for k in (1, 3, 5)], np.float32)
    paper = paper * (1 - amount[..., None] * (1 - ink))


wobble, bloom, fine = cloud(26), cloud(12), cloud(3)
lawn = 1 - ramp(far + wobble * 0.012 + fine * 0.008, 0.84, 0.97)
# A little white is left between the strokes, where the brush skips
skip = 1 - 0.75 * ramp(fine + bloom * 0.35, 1.25, 1.9)
grass = soft(~dog, 0.7) * lawn * skip
wash('#fbe99a', grass * (0.3 + 0.35 * ramp(far, 0.72, 0.9) + 0.08 * bloom))
wash('#cfe08a', grass * ramp(wobble + bloom * 0.6, -0.7, 1.3) * 0.32)
under = soft(shadow, 1.6)
wash('#8fb08a', under * (0.34 + 0.08 * bloom), 0.12)
wash('#9fb4cf', under * ramp(bloom, 0.2, 1.6) * 0.3)

inside = soft(cloth, 0.8)
cx, cy = (398 + 40) * SCALE / DOTS, (398 - 120) * SCALE / DOTS
strength = (np.maximum(np.maximum(red, green), blue) - np.minimum(np.minimum(red, green), blue)) / (np.maximum(np.maximum(red, green), blue) + 0.02)
fuzzy = (np.hypot(x - cx, y - cy) < 29) * (1 - ramp(strength, 0.33, 0.42))
cool = ramp(red - blue, 0.1, -0.09)
wash('#d678b4', inside * (1 - fuzzy * 0.8) * (1 - cool * 0.65) * (0.46 + 0.07 * bloom), 0.12)
wash('#a48bdc', inside * (1 - fuzzy * 0.9) * cool * 0.55)

coat = soft(fur, 0.8) * (soft(fur, 3) > 0.35)
pale = ramp(light, 0.38, 0.55)
wash('#c3cee6', coat * pale * (1 - ramp(light, 0.7, 0.9)) * 0.75)
wash('#f3bfae', coat * ramp(soft(fur, 4), 0.75, 0.98) * pale * ramp(red - blue, 0.035, 0.16) * ramp(light, 0.5, 0.7) * 0.8)
wash('#a8978c', coat * (1 - ramp(light, 0.34, 0.56)) * 0.6)

out = (np.clip(paper, 0, 1) * 255).astype(np.uint8)[..., ::-1]
ok, small = cv2.imencode('.webp', out, [cv2.IMWRITE_WEBP_QUALITY, 82])
with open('src/assets/portraits/bailey-wash.js', 'w', encoding='utf8', newline='\n') as file:
    file.write('// Made by tools/wash_bailey.py: the paint for "Bailey in the grass", as big as its drawing\n')
    file.write(f"export default 'data:image/webp;base64,{base64.b64encode(small).decode()}'\n")
print(f'{len(small) // 1024} KB')
if len(sys.argv) > 2:
    cv2.imwrite(sys.argv[2], out)
