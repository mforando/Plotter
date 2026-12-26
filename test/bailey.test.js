import assert from 'node:assert/strict'
import test from 'node:test'
import bailey from '../src/assets/portraits/bailey.js'
import { design } from '../src/compositions/bailey-in-the-grass.js'
import * as L from '../src/lib/index.js'

const inkOn = (lines, layer) => lines.filter((line) => line.layer === layer)

test('every stroke is unpacked, every pen is used, and nothing leaves the margin', () => {
  const { page, lines, pens } = L.runDesign(design)
  const drawn = bailey.inks.reduce((sum, { count }) => sum + count, 0)
  assert.ok(lines.length > drawn, 'the lettering is there too')
  for (let layer = 0; layer < pens.length; layer += 1) assert.ok(inkOn(lines, layer).length > 100, pens[layer].name)
  for (const [index, { points }] of lines.entries()) {
    const margin = index < drawn ? 29.99 : 9.5
    for (const p of points) assert.ok(p.x > margin && p.y > margin && p.x < page.width - margin && p.y < page.height - margin)
    // A stroke read from the wrong place would jump
    if (index < drawn) for (let i = 1; i < points.length; i += 1) assert.ok(L.distance(points[i - 1], points[i]) < 1.5)
  }
})

test('less detail keeps the first strokes of every pen', () => {
  const all = L.runDesign(design).lines
  const half = L.runDesign(design, { detail: 0.5 }).lines
  assert.ok(Math.abs(half.length / all.length - 0.5) < 0.01)
  bailey.inks.forEach((_, layer) => assert.deepEqual(inkOn(half, layer)[0], inkOn(all, layer)[0]))
})

test('black is saved for the darkest places, not scattered over the sheet', () => {
  const { lines, pens } = L.runDesign(design)
  const black = inkOn(lines, pens.findIndex(({ name }) => name === 'Black'))
  // Nearly every black stroke has others close by
  const cells = new Map()
  const key = (p) => `${Math.floor(p.x / 6)},${Math.floor(p.y / 6)}`
  for (const { points } of black) cells.set(key(points[0]), (cells.get(key(points[0])) ?? 0) + 1)
  const alone = black.filter(({ points }) => cells.get(key(points[0])) < 3).length
  assert.ok(alone / black.length < 0.05, `${alone} of ${black.length}`)
})
