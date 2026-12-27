"""Cut Bailey and her jacket out of the full-size photo, for tools/ink-photo.js.

    python tools/cut_bailey.py bailey/20200322_150202.jpg [preview.png]

tools/trace_bailey.py found the rough shapes in a small copy. This fits them to the real edges, and
saves them as a small picture: red is Bailey with her jacket, green is the jacket alone.
Needs opencv-python and numpy. The photo stays on this computer.
"""
import json
import sys

import cv2
import numpy as np

shapes = json.load(open('tools/portraits/bailey-shapes.json'))
SIZE = 2  # Mask pixels to one pixel of the small copy
wide, high = shapes['width'] * SIZE, shapes['height'] * SIZE
photo = cv2.resize(cv2.imread(sys.argv[1]), (wide, high), interpolation=cv2.INTER_AREA)


def fill(ring):
    points = np.int32(np.array(ring, float) * SIZE)
    return cv2.fillPoly(np.zeros((high, wide), np.uint8), [points], 1)


def fit(rough, reach, within=None):
    """Keep what is surely inside and outside, and let the photo decide the edge."""
    disc = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (reach, reach))
    guess = np.where(rough > 0, cv2.GC_PR_FGD, cv2.GC_PR_BGD).astype(np.uint8)
    guess[cv2.erode(rough, disc) > 0] = cv2.GC_FGD
    guess[cv2.dilate(rough, disc) == 0] = cv2.GC_BGD
    if within is not None:
        guess[within == 0] = cv2.GC_BGD
    ys, xs = np.nonzero(rough)
    box = (slice(max(0, ys.min() - 40), ys.max() + 40), slice(max(0, xs.min() - 40), xs.max() + 40))
    part = guess[box].copy()
    cv2.grabCut(photo[box], part, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK)
    out = np.zeros_like(rough)
    out[box] = (part == cv2.GC_FGD) | (part == cv2.GC_PR_FGD)
    return (cv2.GaussianBlur(out.astype(np.float32), (0, 0), 1.6) > 0.5).astype(np.uint8)


rough = fill(shapes['dog'])
rough[fill(shapes['hole']) > 0] = 0
dog = fit(rough, 9)
# The thin dark ear is lost against the grass, so trust the hand there, where it is dark
ear = (slice(286 * SIZE, 335 * SIZE), slice(120 * SIZE, 190 * SIZE))
dark = cv2.GaussianBlur(cv2.cvtColor(photo, cv2.COLOR_BGR2GRAY), (0, 0), 2.5) < 105
dog[ear] |= rough[ear] & dark[ear]
dog = (cv2.GaussianBlur(dog.astype(np.float32), (0, 0), 1.6) > 0.5).astype(np.uint8)
count, labels, stats, _ = cv2.connectedComponentsWithStats(dog)
dog = (labels == 1 + stats[1:, 4].argmax()).astype(np.uint8)

cloth = fill(shapes['vest']) & dog
cloth[fill(shapes['arm']) > 0] = 0
tail = cloth.copy()
tail[:560 * SIZE] = 0
tail[:, :478 * SIZE] = 0
cloth = (fit(cloth, 13, dog) | tail) & dog
# Loose specks are hairs and highlights, not cloth
for mask, value in ((cloth, 0), (1 - cloth, 1)):
    count, labels, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8))
    for k in range(1, count):
        if stats[k, 4] < 1500:
            cloth[labels == k] = value
cloth &= dog

cv2.imwrite('tools/portraits/bailey-mask.png', np.dstack([np.zeros_like(dog), cloth, dog]) * 255, [cv2.IMWRITE_PNG_COMPRESSION, 9])
if len(sys.argv) > 2:
    view = photo.copy()
    for mask, colour in ((dog, (255, 255, 0)), (cloth, (0, 255, 255))):
        cv2.drawContours(view, cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)[0], -1, colour, 1)
    cv2.imwrite(sys.argv[2], view[180 * SIZE:640 * SIZE, 110 * SIZE:730 * SIZE])
