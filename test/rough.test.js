import assert from 'node:assert/strict'
import test from 'node:test'
import * as L from '../src/lib/index.js'

const box = L.square(20, 20, 60).points
const direction = (points) => (Math.atan2(points.at(-1).y - points[0].y, points.at(-1).x - points[0].x) * 180 / Math.PI + 180) % 180

for (const style of L.ROUGH_STYLES) {
  test(`rough ${style} repeats for the same seed and stays near the shape`, () => {
    const make = (seed) => L.roughHatch(box, L.createRandom(seed), { style, gap: 4 })
    assert.deepEqual(make(1), make(1))
    assert.notDeepEqual(make(1), make(2))
    const { minX, minY, maxX, maxY } = L.boundsOf(make(1).flatMap((line) => line.points))
    assert.ok(minX > 17 && minY > 17 && maxX < 83 && maxY < 83)
  })
}

test('rough hatching uses the same angles as exact hatching', () => {
  for (const angle of [0, 30, 45, 120]) {
    const [rough, exact] = [
      L.roughHatch(box, L.createRandom(1), { angle, roughness: 0, gap: 10 }), L.hatch(box, { angle, gap: 10 })
    ].map((lines) => direction(lines[4].points))
    const gap = Math.abs(rough - exact) % 180
    assert.ok(Math.min(gap, 180 - gap) < 1, `${angle}: ${rough} and ${exact}`)
  }
})

test('Math.random is put back, even after an error', () => {
  const original = Math.random
  L.roughHatch(box, L.createRandom(1), { style: 'dots' })
  assert.equal(Math.random, original)
  assert.throws(() => L.roughHatch(null, L.createRandom(1)))
  assert.equal(Math.random, original)
  assert.throws(() => L.roughHatch(box, L.createRandom(1), { style: 'nope' }), /Unknown rough style/)
})

test('zigzag needs far fewer pen lifts than hachure', () => {
  const page = L.getPage('A4 portrait')
  const lifts = (style) => L.prepareForPlot(page, L.roughHatch(box, L.createRandom(1), { style, gap: 4 })).length
  assert.ok(lifts('zigzag') < lifts('hachure') * 0.7)
})

test('rough lines keep their layer and leave the originals alone', () => {
  const lines = [L.circle(50, 50, 20, { layer: 2 }), L.square(0, 0, 10, { layer: 1 })]
  const before = structuredClone(lines)
  const rough = L.roughLines(lines, L.createRandom(1), {})
  assert.deepEqual(lines, before)
  assert.deepEqual(L.layersIn(rough), [1, 2])
  for (const { points } of rough.filter((line) => line.layer === 2)) {
    for (const p of points) assert.ok(Math.abs(L.distance(p, { x: 50, y: 50 }) - 20) < 3)
  }
})
