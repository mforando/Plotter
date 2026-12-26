import assert from 'node:assert/strict'
import test from 'node:test'
import { handwrite } from '../src/lib/index.js'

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
