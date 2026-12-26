import assert from 'node:assert/strict'
import test from 'node:test'
import map from '../src/assets/maps/hereford-township.js'
import * as L from '../src/lib/index.js'

const square = L.rect(0, 0, 40, 40).points
const long = (lines) => lines.reduce((sum, { points }) => sum + L.lineLength(points), 0)

test('toneHatch puts more ink where the tone is darker, and stays inside', () => {
  const draw = (tone) => L.toneHatch(square, tone, { gap: 0.6 })
  const [pale, dark] = [0.2, 0.9].map((n) => long(draw(() => n)))
  assert.ok(dark > pale * 1.5)
  assert.equal(draw(() => 0).length, 0)
  const half = draw((p) => (p.x > 20 ? 0.9 : 0))
  assert.ok(half.length > 0)
  for (const { points } of half) for (const p of points) assert.ok(p.x > 18.5 && p.x < 40.01 && p.y > -0.01 && p.y < 40.01)
})

test('contours of distance from a point are circles', () => {
  const lines = L.contours((x, y) => Math.hypot(x - 20, y - 20), { x: 0, y: 0, width: 40, height: 40 }, [5, 12], { cell: 1 })
  assert.equal(lines.length, 2)
  const radii = lines.map(({ points }) => {
    const all = points.map((p) => Math.hypot(p.x - 20, p.y - 20))
    assert.ok(Math.max(...all) - Math.min(...all) < 0.2)
    return Math.round(all[0])
  })
  assert.deepEqual(radii.sort((a, b) => a - b), [5, 12])
})

test('every kind of quilt block fills no more than its square', () => {
  for (const kind of L.QUILT_KINDS) {
    const pieces = L.quiltBlock(L.createRandom(4), kind)
    assert.ok(pieces.length > 1, kind)
    for (const p of pieces.flatMap(({ points }) => points ?? [])) assert.ok(Math.abs(p.x) < 1.01 && Math.abs(p.y) < 1.01, kind)
  }
})

test('the degree border puts each meridian and parallel where the map has it', () => {
  const page = L.getPage('A3 portrait')
  const fit = L.fitMap(map, page, 16)
  const { labels } = L.degreeBorder(map, fit)
  const { lat, lon, scale } = map.settings
  const middle = { x: fit.frame.x + fit.frame.width / 2, y: fit.frame.y + fit.frame.height / 2 }
  const metre = (1000 / scale) * fit.scale
  assert.ok(labels.length > 20)
  for (const { text, x, y } of labels) {
    const [d, m] = text.match(/\d+/g).map(Number)
    const value = d + m / 60
    // One degree of latitude is about 111 km. A degree of longitude shrinks with distance from the equator.
    if (text.endsWith('N')) assert.ok(Math.abs(y - (middle.y - (value - lat) * 111320 * metre)) < 0.1, text)
    else assert.ok(Math.abs(x - (middle.x + (-value - lon) * 111320 * Math.cos((lat * Math.PI) / 180) * metre)) < 0.1, text)
  }
})

test('one mile on the scale bar is one mile on the map', () => {
  const box = L.boundsOf(L.scaleBar(0, 0, 35000).lines.flatMap(({ points }) => points))
  assert.ok(Math.abs((box.maxX - box.minX) * 35 - 1609.34) < 1)
})
