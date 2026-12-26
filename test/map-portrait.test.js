import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import * as L from '../src/lib/index.js'
import map from '../src/assets/maps/london-1895.js'
import pearl from '../src/assets/portraits/pearl.js'
import hereford from '../src/assets/maps/hereford-township.js'
import nana from '../src/assets/portraits/nana.js'
import { design } from '../src/compositions/nana-over-hereford.js'
import { design as rough } from '../src/compositions/nana-over-hereford-rough.js'
import { joinRings, sortElements } from '../tools/osm.js'

const page = L.getPage('A3 portrait')
const fit = L.fitMap(map, page)
const blocks = L.mapBlocks(map, fit)
const middle = ({ points }) => ({ x: (points[0].x + points.at(-1).x) / 2, y: (points[0].y + points.at(-1).y) / 2 })
const inBlock = (p) => blocks.some(({ rings }) => rings.filter((ring) => L.pointInPolygon(p, ring)).length % 2 === 1)

test('hatching leaves holes empty', () => {
  const rings = [L.square(0, 0, 30).points, L.square(10, 10, 10).points]
  const length = L.hatchRings(rings, { gap: 0.5, angle: 30 }).reduce((sum, { from, to }) => sum + L.distance(from, to), 0)
  assert.ok(Math.abs(length * 0.5 - 800) < 10, `covered ${length * 0.5}`)
})

test('blocks are hatched along their longest side', () => {
  const tilted = L.mapPoints([L.rect(0, 0, 40, 10)], ({ x, y }) => ({ x: x * 0.8 - y * 0.6, y: x * 0.6 + y * 0.8 }))[0]
  assert.ok(Math.abs(L.blockAngle(tilted.points) - 36.87) < 0.1)
})

for (const [place, data] of [['London', map], ['Hereford', hereford]]) test(`map colours are the ones in the original style: ${place}`, () => {
  const style = readFileSync(new URL('../tools/styles/ohm-historical.json', import.meta.url), 'utf8').toLowerCase().replace(/\s/g, '')
  const { pens } = L.drawMap(data, L.fitMap(data, page))
  assert.ok(pens.length > 8)
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',')
  for (const { name, color } of pens) {
    const short = `#${color[1]}${color[3]}${color[5]}`
    assert.ok([`rgba(${rgb(color)},`, `rgb(${rgb(color)})`, `"${color}"`, `"${short}"`].some((text) => style.includes(text)), `${name} ${color}`)
  }
})

test('labels do not overlap and stay inside the frame', () => {
  const { labels, boxes } = L.placeLabels(map, fit)
  assert.ok(labels.some((label) => label.text === 'British Museum'))
  assert.equal(new Set(labels.map((label) => `${label.kind}${label.text}`)).size, labels.length)
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => assert.equal(a.some((p) => L.pointInPolygon(p, b)), false)))
})

test('one kind of label can be restyled without changing the others', () => {
  const kinds = ['place', 'poi']
  const before = L.placeLabels(hereford, fit, { kinds }).labels
  const after = L.placeLabels(hereford, fit, { kinds, styles: { poi: { size: 1.4, color: '#6b3f17' } } }).labels
  const find = (labels, text) => labels.find((label) => label.text === text)
  const name = 'Hereford Elementary School'
  assert.ok(Math.abs(find(after, name).size / find(before, name).size - 1.4) < 0.001)
  assert.ok(after.filter((label) => label.kind === 'poi').every((label) => label.color === '#6b3f17'))
  const { markers, boxes } = L.placeLabels(hereford, fit, { kinds })
  assert.equal(markers.some(({ points }) => boxes.some((box) => L.pointInPolygon({ x: (points[0].x + points[Math.floor(points.length / 2)].x) / 2, y: (points[0].y + points[Math.floor(points.length / 2)].y) / 2 }, box))), false)
  assert.deepEqual(after.filter((label) => label.kind === 'place'), before.filter((label) => label.kind === 'place'))
})

test('darker tones get more ink, and blank stays blank', () => {
  const block = [{ rings: [L.square(0, 0, 60).points] }]
  const frame = { x: 0, y: 0, width: 60, height: 60 }
  const ink = (tone) => L.hatchPortrait(block, () => tone, { frame, streetTone: 1, edgeTone: 1 })
    .reduce((sum, { points }) => sum + L.lineLength(points), 0)
  const amounts = [0, 0.1, 0.3, 0.5, 0.7, 0.9].map(ink)
  assert.equal(amounts[0], 0)
  amounts.slice(1).forEach((amount, i) => assert.ok(amount > amounts[i], amounts.join()))
})

test('streets stay open when asked', () => {
  const { tone } = L.createPortrait(pearl, { x: fit.frame.x - 92, y: fit.frame.y - 36, width: 400 })
  const lines = L.hatchPortrait(blocks, tone, { frame: fit.frame, gap: 2, streetTone: 1, edgeTone: 1 })
  assert.ok(lines.length > 1000)
  const stray = lines.filter((line) => !inBlock(middle(line)))
  assert.ok(stray.length < lines.length * 0.002, `${stray.length} of ${lines.length}`)
})

test('names in the SVG are text, not paths', () => {
  const { page: sheet, lines, labels, pens } = L.runDesign(design)
  const svg = L.createSVG(sheet, L.prepareForPlot(sheet, lines), { pens, labels })
  const names = [...svg.matchAll(/<text [^>]*>([^<]+)<\/text>/g)].map((match) => match[1])
  assert.equal(names.length, labels.length)
  assert.ok(names.length > 30)
  assert.ok(names.includes('Hereford') && names.includes('Huffs Church'))
  for (const { color } of pens) assert.ok(svg.includes(`stroke:${color}`), color)
  assert.equal(new Set(svg.match(/id="layer\d+"/g)).size, svg.match(/id="layer\d+"/g).length)
})

test('no name is placed on the face', () => {
  const place = L.fitMap(hereford, page)
  const { faceWidth, faceX, faceY } = Object.fromEntries(Object.entries(design.params).map(([key, { value }]) => [key, value]))
  const portrait = L.createPortrait(nana, {
    x: place.frame.x + faceX * place.scale, y: place.frame.y + faceY * place.scale, width: faceWidth * place.scale
  })
  const { labels } = L.runDesign(design)
  assert.ok(labels.length > 30)
  assert.deepEqual(labels.filter(portrait.onFace).map((label) => label.text), [])
  assert.ok(portrait.strokes(3).length > 50)
  assert.ok(portrait.strokes(3).every((line) => line.layer === 3))
})

test('portraits without extra strokes or a face area still work', () => {
  const portrait = L.createPortrait(pearl, { x: 0, y: 0, width: 100 })
  assert.deepEqual(portrait.strokes(), [])
  assert.equal(portrait.onFace({ x: 50, y: 50 }), false)
})

test('strong colours use one ink for all land, and every pen draws something', () => {
  const place = L.fitMap(hereford, page)
  const original = L.drawMap(hereford, place)
  const strong = L.drawMap(hereford, place, { colors: 'strong', land: 0.8, greens: false })
  assert.ok(strong.pens.length < original.pens.length)
  strong.pens.forEach((pen, i) => assert.ok(strong.lines.some((line) => line.layer === i), pen.name))
  assert.equal(strong.pens.filter((pen) => /Land|Woods/.test(pen.name)).length, 1)
})

const placeNana = () => {
  const place = L.fitMap(hereford, page)
  const { faceWidth, faceX, faceY } = Object.fromEntries(Object.entries(design.params).map(([key, { value }]) => [key, value]))
  return L.createPortrait(nana, {
    x: place.frame.x + faceX * place.scale, y: place.frame.y + faceY * place.scale, width: faceWidth * place.scale
  })
}

test('map colours show through the portrait, and can be turned off', () => {
  const [figure] = placeNana().outline()
  const coloured = (settings) => {
    const { lines, pens } = L.runDesign(design, settings)
    assert.equal(pens.at(-1).color, '#111111')
    return lines.filter((line) => line.points.length === 2 && !/Black|Shirt/.test(pens[line.layer].name) && L.pointInPolygon(middle(line), figure.points)).length
  }
  assert.ok(coloured({}) > 500)
  assert.equal(coloured({ showThrough: false }), 0)
})

test('dots shade the eyes, nose and lips, in place of hatching', () => {
  const portrait = placeNana()
  const make = (amount) => L.stipplePortrait(portrait, L.createRandom(1), { amount })
  const { tone, dots } = make(1)
  assert.ok(dots.length > 2000, `${dots.length} dots`)
  assert.deepEqual(dots, make(1).dots)
  assert.ok(dots.every((dot) => portrait.dotted(middle(dot)) > 0 && portrait.tone(middle(dot)) > 0))
  const mid = dots.map(middle).find((p) => portrait.dotted(p) === 1 && portrait.tone(p) > 0.2 && portrait.tone(p) < 0.44)
  assert.equal(tone(mid), 0)
  assert.equal(make(0).tone(mid), portrait.tone(mid))
  assert.equal(make(0).dots.length, 0)
})

test('the rough version redraws only the pen strokes, the same way for the same seed', () => {
  const black = ({ lines, pens }) => lines.filter((line) => /Black|Shirt/.test(pens[line.layer].name))
  const colours = ({ lines, pens }) => lines.filter((line) => !/Black|Shirt/.test(pens[line.layer].name))
  const sketch = L.runDesign(rough)
  const same = L.runDesign(design, { gap: rough.params.gap.value })
  assert.deepEqual(colours(sketch), colours(same))
  assert.deepEqual(sketch.labels, same.labels)
  assert.notDeepEqual(black(sketch), black(same))
  assert.deepEqual(black(sketch), black(L.runDesign(rough)))
})

// Checked against the map itself, not the keep-out zones the drawing was cut with
for (const version of [design, rough]) test(`no portrait line touches a road or water: ${version.name}`, () => {
  const { lines, pens } = L.runDesign(version, { labels: false })
  const place = L.fitMap(hereford, page)
  const names = pens.map((pen) => pen.name)
  const cells = new Map()
  const spread = (from, to, visit) => {
    const steps = Math.max(1, Math.ceil(L.distance(from, to) / 0.1))
    for (let i = 0; i <= steps; i += 1) visit({ x: from.x + ((to.x - from.x) * i) / steps, y: from.y + ((to.y - from.y) * i) / steps })
  }
  const along = (wanted, visit) => {
    for (const { layer, points } of lines) {
      if (wanted(names[layer])) for (let i = 1; i < points.length; i += 1) spread(points[i - 1], points[i], visit)
    }
  }
  along((name) => /Water|Roads|roads/.test(name), (p) => {
    const key = Math.floor(p.y) * 1000 + Math.floor(p.x)
    if (!cells.has(key)) cells.set(key, [])
    cells.get(key).push(p)
  })
  const { x, y, width, height } = place.frame
  let marks = 0
  let touching = 0
  along((name) => /Black|Shirt/.test(name), (p) => {
    // The frame round the page is not part of the portrait
    if (Math.min(p.x - x, p.y - y, x + width - p.x, y + height - p.y) < 0.01) return
    marks += 1
    for (let i = -1; i <= 1; i += 1) for (let j = -1; j <= 1; j += 1) {
      // Two 0.3mm pens touch when their middles are closer than 0.3mm
      if ((cells.get((Math.floor(p.y) + j) * 1000 + Math.floor(p.x) + i) ?? []).some((q) => L.distance(p, q) < 0.28)) { touching += 1; return }
    }
  })
  assert.ok(marks > 100000)
  assert.equal(touching, 0, `${touching} of ${marks}`)
})

test('cutOut removes only what is inside, and respects holes', () => {
  const rings = [L.square(10, 10, 20).points, L.square(15, 15, 10).points]
  const [first, second, third] = L.cutOut([L.makeLine([{ x: 0, y: 20 }, { x: 40, y: 20 }], { layer: 2 })], rings)
  assert.deepEqual([first, second, third].map(({ points }) => [points[0].x, points.at(-1).x]), [[0, 10], [15, 25], [30, 40]])
  assert.equal(second.layer, 2)
  const far = [L.square(50, 50, 5)]
  assert.deepEqual(L.cutOut(far, rings), far)
})

test('hair is crosshatched along its own flow, and can be turned down', () => {
  const portrait = placeNana()
  const ink = (amount) => L.hatchHair(portrait, { gap: 0.55, amount }).reduce((sum, { points }) => sum + L.lineLength(points), 0)
  assert.equal(ink(0), 0)
  assert.ok(ink(0.5) < ink(1) && ink(1) < ink(1.5))
  const lines = L.hatchHair(portrait, { gap: 0.55, layer: 4 })
  assert.ok(lines.length > 1000 && lines.every((line) => line.layer === 4))
  // Guides are rounded off, so allow for strokes right on the edge
  assert.ok(lines.filter((line) => portrait.inHair(middle(line))).length > lines.length * 0.95)
  const plain = L.createPortrait(pearl, { x: 0, y: 0, width: 100 })
  assert.deepEqual(L.hatchHair(plain), [])
  assert.equal(plain.inHair({ x: 50, y: 50 }), false)
})

test('the shirt is hatched in three blues, with black in its darkest areas', () => {
  const portrait = placeNana()
  // Without the cuts for roads and names, only the shirt area decides the ink
  const { lines, pens } = L.runDesign(design, { labels: false, keepClear: false })
  const blues = pens.map(({ name }, i) => (/^Shirt/.test(name) ? i : -1)).filter((i) => i >= 0)
  assert.equal(blues.length, 3)
  const tones = blues.map((layer) => {
    const own = lines.filter((line) => line.layer === layer)
    assert.ok(own.length > 500)
    assert.ok(own.filter((line) => portrait.inShirt(middle(line))).length > own.length * 0.99)
    return own.reduce((sum, line) => sum + portrait.tone(middle(line)), 0) / own.length
  })
  const black = lines.filter((line) => line.layer === pens.length - 1 && line.points.length === 2 && portrait.inShirt(middle(line)))
  assert.ok(black.length > 500)
  tones.push(black.reduce((sum, line) => sum + portrait.tone(middle(line)), 0) / black.length)
  assert.ok(tones.every((tone, i) => i === 0 || tone > tones[i - 1]), tones.join())
  assert.equal(L.runDesign(design, { shirt: 'black' }).pens.some(({ name }) => /^Shirt/.test(name)), false)
})

const at = (lon, lat) => ({ lat, lon })

test('OpenStreetMap edges join into closed rings, whichever way they run', () => {
  const [a, b, c, d] = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)]
  const rings = joinRings([[a, b, c], [a, d, c]])
  assert.equal(rings.length, 1)
  assert.equal(rings[0].length, 5)
  assert.deepEqual(rings[0][0], rings[0].at(-1))
  assert.deepEqual(joinRings([[a, b, c]]), [])
})

test('OpenStreetMap features go to the right layers, and driveways are left out', () => {
  const layers = sortElements([
    { type: 'way', tags: { highway: 'tertiary', name: 'Dale Road' }, geometry: [at(0, 0), at(1, 0)] },
    { type: 'way', tags: { highway: 'service' }, geometry: [at(0, 0), at(1, 0)] },
    { type: 'node', tags: { place: 'hamlet', name: 'Dale' }, lat: 0, lon: 0 },
    { type: 'node', tags: { amenity: 'place_of_worship', name: 'Church' }, lat: 0, lon: 0 }
  ])
  assert.deepEqual(layers.transport_lines.map((f) => f.properties.name), ['Dale Road'])
  assert.equal(layers.place_points_centroids[0].properties.name, 'Dale')
  assert.equal(layers.amenity_points_centroids[0].properties.name, 'Church')
})
