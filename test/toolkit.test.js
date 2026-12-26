import assert from 'node:assert/strict'
import test from 'node:test'
import * as L from '../src/lib/index.js'

const total = (lines) => lines.reduce((sum, line) => sum + L.lineLength(line.points), 0)
const near = (a, b, within = 1e-6) => assert.ok(Math.abs(a - b) <= within, `${a} is not ${b}`)
const flat = (from, to, y = 5) => L.makeLine([{ x: from, y }, { x: to, y }])

test('seeded random and noise repeat exactly', () => {
  const [a, b] = [L.createRandom(5), L.createRandom(5)]
  for (let i = 0; i < 50; i += 1) {
    const n = a()
    assert.equal(n, b())
    assert.ok(n >= 0 && n < 1)
  }
  assert.equal(L.createNoise(2)(1.3, 4.7), L.createNoise(2)(1.3, 4.7))
  assert.notEqual(L.createNoise(2)(1.3, 4.7), L.createNoise(3)(1.3, 4.7))
  assert.equal(L.createNoise3(2)(1.3, 4.7, 0.2), L.createNoise3(2)(1.3, 4.7, 0.2))
})

test('3D noise is smooth, stays near -1 to 1 and uses its whole range', () => {
  const noise = L.createNoise3(5)
  let [low, high, jump] = [0, 0, 0]
  for (let i = 0; i < 20000; i += 1) {
    const at = [i * 0.137 - 900, i * 0.0713, i * 0.0291]
    const value = noise(...at)
    low = Math.min(low, value)
    high = Math.max(high, value)
    for (const axis of [0, 1, 2]) jump = Math.max(jump, Math.abs(noise(...at.map((v, k) => v + (k === axis ? 0.001 : 0))) - value))
  }
  assert.ok(low < -0.6 && low >= -1.1 && high > 0.6 && high <= 1.1, `${low} to ${high}`)
  assert.ok(jump < 0.005, `${jump}`)
})

test('noise rings close, stay on the page and are plain circles without wobble', async () => {
  const { design } = await import('../src/generative/perlin-rings.js')
  for (const settings of [{}, { drift: 0.5, loop: 6, detail: 0.5, twist: 6, outward: 1 }, { points: 3 }]) {
    const { page, lines } = L.runDesign(design, settings)
    for (const { points } of lines) {
      assert.deepEqual(points[0], points.at(-1))
      assert.ok(points.every((p) => p.x > 19.9 && p.y > 19.9 && p.x < page.width - 19.9 && p.y < page.height - 19.9))
    }
  }
  const { page, lines } = L.runDesign(design, { wobble: 0 })
  const far = lines.at(-1).points.map((p) => Math.hypot(p.x - page.width / 2, p.y - page.height / 2))
  assert.ok(Math.max(...far) - Math.min(...far) < 0.1)
})

test('clipping keeps the right part and splits lines', () => {
  const box = L.square(10, 0, 10).points
  const inside = L.clipLines([flat(0, 30)], box)
  assert.deepEqual(inside.map((l) => l.points.map((p) => p.x)), [[10, 20]])
  const outside = L.clipLines([flat(0, 30)], box, 'outside')
  assert.deepEqual(outside.map((l) => l.points.map((p) => p.x)), [[0, 10], [20, 30]])
})

test('clipping handles concave shapes and lines through corners', () => {
  const notch = [[0, 0], [30, 0], [30, 10], [20, 10], [20, 3], [10, 3], [10, 10], [0, 10], [0, 0]].map(([x, y]) => ({ x, y }))
  near(total(L.clipLines([flat(-5, 35)], notch)), 20)
  const diagonal = L.makeLine([{ x: -5, y: -5 }, { x: 15, y: 15 }])
  near(total(L.clipLines([diagonal], L.square(0, 0, 10).points)), Math.SQRT2 * 10)
})

test('lines along the paper edge survive', () => {
  const page = L.getPage('A4 portrait')
  near(total(L.prepareForPlot(page, [L.rect(0, 0, page.width, page.height)])), 2 * (210 + 297))
})

test('filled shapes hide earlier lines only', () => {
  const before = flat(0, 30)
  const block = L.square(10, 0, 10, { fill: true })
  near(total(L.removeHidden([before, block])), 20 + 40)
  near(total(L.removeHidden([block, before])), 30 + 40)
  assert.ok(L.removeHidden([before, block]).every((line) => !line.fill))
})

test('margins leave nothing outside', () => {
  const page = L.getPage('A4 portrait')
  const ready = L.prepareForPlot(page, L.addMargins(page, [flat(-50, 300, 100)], 20))
  const box = L.boundsOf(ready.flatMap((line) => line.points))
  near(box.minX, 20); near(box.maxX, 190); near(box.minY, 20); near(box.maxY, 277)
})

test('optimise keeps all the ink, reduces travel and keeps layers apart', () => {
  const random = L.createRandom(1)
  const lines = Array.from({ length: 200 }, (_, i) => {
    const x = random() * 200
    const y = random() * 200
    return L.makeLine([{ x, y }, { x: x + 5, y }], { layer: i % 2 })
  })
  const sorted = L.optimise(lines)
  near(total(sorted), total(lines))
  assert.ok(L.plotStats(sorted).travel < L.plotStats(lines).travel / 3)
  assert.deepEqual(sorted.map((l) => l.layer), sorted.map((l) => l.layer).sort())
})

test('optimise always picks the nearest line end', () => {
  const random = L.createRandom(3)
  const lines = Array.from({ length: 400 }, () => {
    const p = { x: random() ** 3 * 300, y: random() * 90 }
    return L.makeLine([p, { x: p.x + random() * 40, y: p.y + random() * 40 }])
  })
  const left = new Set(lines.map((line) => line.points))
  let pen = { x: 0, y: 0 }
  for (const { points } of L.optimise(lines, { join: -1 })) {
    const nearest = Math.min(...[...left].flatMap((p) => [L.distance(pen, p[0]), L.distance(pen, p[1])]))
    near(L.distance(pen, points[0]), nearest)
    left.delete([...left].find((p) => p.includes(points[0]) && p.includes(points[1])))
    pen = points[1]
  }
  assert.equal(left.size, 0)
})

test('optimise joins touching lines without changing the originals', () => {
  const lines = [flat(0, 10), flat(20, 10)]
  const sorted = L.optimise(lines)
  assert.equal(sorted.length, 1)
  assert.deepEqual(sorted[0].points.map((p) => p.x), [0, 10, 20])
  assert.equal(lines[0].points.length, 2)
})

test('effects', () => {
  const box = L.square(0, 0, 20)
  near(total(L.hatch(box.points, { gap: 2, angle: 0 })), 20 * 9, 40.1)
  assert.throws(() => L.hatch(box.points, { gap: 0 }))
  const dashes = L.dash([flat(0, 20)], { on: 3, off: 2 })
  assert.deepEqual(dashes.map((d) => [d.points[0].x, d.points.at(-1).x]), [[0, 3], [5, 8], [10, 13], [15, 18]])
  near(total(L.dash([box], { on: 3, off: 2 })), 48)
  const round = L.smooth([box])[0].points
  assert.deepEqual(round[0], round.at(-1))
  assert.deepEqual(L.resample([box], 1)[0].points.length, 81)
})

test('stipple keeps dots spaced and inside, and darker means more of them', () => {
  const disc = L.circle(50, 50, 30).points
  const centre = ({ points: [a, b] }) => ({ x: (a.x + b.x) / 2, y: a.y })
  const dots = L.stipple(disc, L.createRandom(1), { gap: 2 }).map(centre)
  assert.ok(dots.length > 300)
  dots.forEach((a, i) => {
    assert.ok(L.distance(a, { x: 50, y: 50 }) <= 30)
    dots.slice(i + 1).forEach((b) => assert.ok(L.distance(a, b) >= 2 - 1e-9))
  })
  const count = (shade) => L.stipple(disc, L.createRandom(1), { gap: 2, shade }).length
  const ratio = count(0.5) / count(1)
  assert.ok(ratio > 0.4 && ratio < 0.65, `half tone gave ${ratio}`)
  assert.equal(count(0), 0)
  assert.throws(() => L.stipple(disc, L.createRandom(1), { gap: 0 }))
})

test('packed circles never touch or leave the area', () => {
  const placed = L.packCircles(L.createRandom(1), { x: 0, y: 0, width: 100, height: 80 }, { tries: 1000, space: 1 })
  assert.ok(placed.length > 20)
  placed.forEach((a, i) => {
    assert.ok(a.x - a.radius >= -1e-9 && a.y + a.radius <= 80 + 1e-9)
    placed.slice(i + 1).forEach((b) => assert.ok(L.distance(a, b) >= a.radius + b.radius + 1 - 1e-9))
  })
})

test('SVG is in mm with one numbered layer per pen', () => {
  const svg = L.createSVG(L.getPage('A3 landscape'), [flat(0, 5), { ...flat(0, 5), layer: 1 }], { pens: [L.BLUE, L.RED] })
  assert.match(svg, /width="420mm"\s+height="297mm"\s+viewBox="0 0 420 297"/)
  assert.deepEqual([...svg.matchAll(/inkscape:label="([^"]+)"/g)].map((m) => m[1]), ['1 - Blue 0.4', '2 - Red 0.4'])
})

const parse = (gcode) => gcode.split('\n').map((line) => ({
  line,
  x: Number(line.match(/X(-?[\d.]+)/)?.[1]),
  y: Number(line.match(/Y(-?[\d.]+)/)?.[1]),
  z: Number(line.match(/Z(-?[\d.]+)/)?.[1])
}))

test('iDraw G-code lifts before the first move and before every travel', () => {
  const page = L.getPage('A4 portrait')
  const rows = parse(L.createGCODE(page, [flat(10, 20), flat(30, 40)]))
  const lines = rows.map((row) => row.line)
  assert.ok(lines.indexOf('G90') < lines.findIndex((line) => /^G1/.test(line)), 'absolute mode before any move')
  let z = null
  for (const row of rows) {
    if (!Number.isNaN(row.z)) z = row.z
    if (/F8000/.test(row.line)) assert.equal(z, 0.5)
    if (/F2000/.test(row.line)) assert.equal(z, 5)
  }
  assert.equal(z, 0.5)
})

test('landscape A3 is turned to fit, and stays on the machine', () => {
  const page = L.getPage('A3 landscape')
  const gcode = L.createGCODE(page, [L.rect(0, 0, 420, 297)])
  assert.match(gcode, /turned 90 degrees/)
  const rows = parse(gcode).filter((r) => !Number.isNaN(r.x))
  near(Math.max(...rows.map((r) => r.x)), 297); near(Math.min(...rows.map((r) => r.x)), 0)
  near(Math.min(...rows.map((r) => r.y)), -420); near(Math.max(...rows.map((r) => r.y)), 0)
})

test('G-code refuses fills, points off the page and oversized pages', () => {
  const page = L.getPage('A4 portrait')
  assert.throws(() => L.createGCODE(page, [L.square(0, 0, 10, { fill: true })]), /prepareForPlot/)
  assert.throws(() => L.createGCODE(page, [flat(-5, 10)]), /off the page/)
  assert.throws(() => L.createGCODE({ name: 'huge', width: 500, height: 500 }, []), /larger/)
})
