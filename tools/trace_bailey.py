"""Trace baileygrass.jpg for the composition "Bailey in the grass".

    python tools/trace_bailey.py baileygrass.jpg [preview.png]

Fits the hand-traced outline to the photo, and finds the shadow. ink-photo.js uses the shapes,
from tools/portraits/bailey-shapes.json, to keep fur, cloth and grass apart.
Needs opencv-python and numpy. The photo stays on this computer.
"""
import json
import sys

import cv2
import numpy as np

photo = cv2.imread(sys.argv[1])
height, width = photo.shape[:2]
plan = json.load(open('tools/portraits/bailey.json'))


def mask_of(points):
    mask = np.zeros((height, width), np.uint8)
    cv2.fillPoly(mask, [np.array(points, np.int32)], 255)
    return mask


def disc(size):
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (size, size))


def outline(mask, detail=0.45):
    """The largest ring round a mask, smoothed, with few points."""
    big = cv2.resize(mask, None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC)
    big = (cv2.GaussianBlur(big, (0, 0), 4) > 127).astype(np.uint8)
    rings, _ = cv2.findContours(big, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    ring = cv2.approxPolyDP(max(rings, key=cv2.contourArea), detail * 4, True)
    return [[round(float(x) / 4, 1), round(float(y) / 4, 1)] for x, y in ring[:, 0]]


# 1. The outline. Sure inside and outside are kept, and the photo decides the pixels between.
rough = cv2.bitwise_and(mask_of(plan['dog']), cv2.bitwise_not(mask_of(plan['hole'])))
guess = np.full((height, width), cv2.GC_BGD, np.uint8)
guess[cv2.dilate(rough, disc(9)) > 0] = cv2.GC_PR_BGD
guess[rough > 0] = cv2.GC_PR_FGD
guess[cv2.erode(rough, disc(7)) > 0] = cv2.GC_FGD
cv2.grabCut(photo, guess, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
dog = np.where((guess == cv2.GC_FGD) | (guess == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
dog = cv2.morphologyEx(cv2.morphologyEx(dog, cv2.MORPH_CLOSE, disc(5)), cv2.MORPH_OPEN, disc(3))
# The thin dark ear is lost against the grass, so trust the hand there
dog[290:335, 125:182] |= rough[290:335, 125:182]

light = cv2.cvtColor(photo, cv2.COLOR_BGR2LAB)[:, :, 0].astype(np.float32) / 255

# 2. The shadow: grass that is dark even when blurred, near the dog
body = cv2.dilate(rough, disc(9))
holes = cv2.inpaint(cv2.resize((light * 255).astype(np.uint8), None, fx=0.5, fy=0.5), cv2.resize(body, None, fx=0.5, fy=0.5, interpolation=cv2.INTER_NEAREST), 5, cv2.INPAINT_TELEA)
lawn = cv2.resize(holes, (width, height)).astype(np.float32) / 255
near = mask_of([[165, 400], [240, 470], [400, 560], [530, 540], [620, 480], [725, 520], [725, 575], [640, 640], [480, 665], [400, 712], [330, 690], [230, 600], [155, 550]])
soft = cv2.GaussianBlur(np.where(body > 0, 0.25, light).astype(np.float32), (0, 0), 6)
shadow = np.where((soft < 0.4) & (near > 0), 255, 0).astype(np.uint8)
shadow = cv2.morphologyEx(cv2.bitwise_or(shadow, cv2.bitwise_and(body, near)), cv2.MORPH_CLOSE, disc(17))
shadow = cv2.morphologyEx(shadow, cv2.MORPH_OPEN, disc(13))

# Where the cloth reaches the edge of the dog, push it past the edge so no gap is left
edge = np.array(outline(dog))
centre = np.array([345, 480])


def past_edge(point):
    point = np.array(point, float)
    if np.hypot(*(edge - point).T).min() > 7:
        return [round(float(n), 1) for n in point]
    away = point - centre
    return [round(float(n), 1) for n in point + away / np.hypot(*away) * 9]


cloth = [past_edge(point) for point in plan['vest']]

hole = cv2.bitwise_and(cv2.dilate(mask_of(plan['hole']), disc(5)), cv2.bitwise_not(dog))
asset = {
    'name': 'bailey', 'width': width, 'height': height,
    'dog': outline(dog), 'hole': outline(hole), 'shadow': outline(shadow, 1.2),
    'vest': cloth, 'arm': plan['arm']
}
with open('tools/portraits/bailey-shapes.json', 'w', encoding='utf8', newline='\n') as file:
    json.dump(asset, file, separators=(',', ':'))
print(len(asset['dog']), 'points round the dog,', len(asset['shadow']), 'round the shadow')

if len(sys.argv) > 2:
    show = photo.copy()
    for ring, colour in [(asset['dog'], (0, 0, 255)), (asset['hole'], (0, 0, 255)), (asset['shadow'], (255, 120, 0)), (asset['vest'], (0, 255, 255)), (asset['arm'], (0, 255, 0))]:
        cv2.polylines(show, [np.array(np.array(ring) * 8, np.int32)], True, colour, 1, cv2.LINE_AA, 3)
    show = cv2.resize(show[215:725, 120:725], None, fx=2.6, fy=2.6, interpolation=cv2.INTER_CUBIC)
    cv2.imwrite(sys.argv[2], show)
