import assert from 'node:assert/strict'
import test from 'node:test'
import { growLetters, handwrite } from '../src/lib/index.js'

const xs = (lines) => lines.flatMap(({ points }) => points.map(({ x }) => x))

test('handwriting starts at x, or ends there when aligned right', () => {
  assert.ok(Math.abs(Math.min(...xs(handwrite('HAPPY', { x: 20, weight: 0 }))) - 20) < 0.001)
  assert.ok(Math.abs(Math.max(...xs(handwrite('MF 2027', { x: 90, weight: 0, align: 'right' }))) - 90) < 0.001)
})

test('the same seed writes the same words, and repeated letters differ', () => {
  assert.deepEqual(handwrite('BAILEY', { seed: 3 }), handwrite('BAILEY', { seed: 3 }))
  const [first, , second] = handwrite('AA', { weight: 0 })
  const shape = ({ points }) => points.map((p) => [(p.x - points[0].x).toFixed(3), (p.y - points[0].y).toFixed(3)])
  assert.notDeepEqual(shape(first), shape(second))
})

test('every letter and number can be written', () => {
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') assert.ok(handwrite(letter).length > 0, letter)
})

test('letters grown from grass use the pens they are given, and stay near the line', () => {
  const lines = growLetters("BAILEY'S HAPPY PLACE", { x: 20, y: 50, height: 7, layers: [3, 1, 2] })
  assert.deepEqual([...new Set(lines.map(({ layer }) => layer))].sort(), [1, 2, 3])
  for (const { points } of lines) for (const p of points) assert.ok(Number.isFinite(p.x) && p.x > 16 && p.y > 40 && p.y < 53, `${p.x}, ${p.y}`)
  assert.deepEqual(lines, growLetters("BAILEY'S HAPPY PLACE", { x: 20, y: 50, height: 7, layers: [3, 1, 2] }))
})

test('every letter and number can be grown', () => {
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') assert.ok(growLetters(letter).length > 0, letter)
})
