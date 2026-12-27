import assert from 'node:assert/strict'
import test from 'node:test'
import bailey from '../src/assets/portraits/bailey.js'
import { design } from '../src/compositions/bailey-in-the-grass.js'
import * as L from '../src/lib/index.js'

const inkOn = (lines, layer) => lines.filter((line) => line.layer === layer)

test('every stroke is unpacked, every pen is used, and nothing comes near the edge of the page', () => {
  const { page, lines, pens } = L.runDesign(design)
  const drawn = bailey.inks.reduce((sum, { count }) => sum + count, 0)
  assert.ok(lines.length > drawn, 'the lettering is there too')
  for (let layer = 0; layer < pens.length; layer += 1) assert.ok(inkOn(lines, layer).length > 100, pens[layer].name)
  let outside = 0
  for (const [index, { points }] of lines.entries()) {
    // Only the blades flying off her foot pass the margin of the heart
    const inHeart = points.every((p) => p.x > 29.99 && p.y > 29.99 && p.x < page.width - 29.99 && p.y < page.height - 29.99)
    if (index < drawn && !inHeart) outside += 1
    const margin = index < drawn ? 15 : 8.5
    for (const p of points) assert.ok(p.x > margin && p.y > margin && p.x < page.width - margin && p.y < page.height - margin)
    // A stroke read from the wrong place would jump
    if (index < drawn) for (let i = 1; i < points.length; i += 1) assert.ok(L.distance(points[i - 1], points[i]) < 1.5)
  }
  assert.ok(outside > 5 && outside < 60, `${outside} blades in flight`)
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

test('the hand-painted colour lines up with the drawing, and never reaches the plotter', () => {
  const { page, lines, pens } = L.runDesign(design)
  const wash = design.wash(L.defaultsOf(design), page)
  assert.match(wash.src, /^data:image\/webp;base64,/)
  assert.ok(Math.abs(wash.width / wash.height - bailey.width / bailey.height) < 1e-9)
  const bare = L.runDesign({ ...design, wash: undefined })
  assert.deepEqual(bare.lines, lines)
  assert.ok(!L.createSVG(page, lines, { pens }).includes('<image'))
})
