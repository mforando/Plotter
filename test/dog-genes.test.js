import assert from 'node:assert/strict'
import test from 'node:test'
import data from '../src/assets/dog-genes.js'
import outlines from '../src/assets/lil-puppies.js'
import { design } from '../src/compositions/dog-genes.js'
import * as L from '../src/lib/index.js'

const SCALE = (297 / 2 - 8) / 575
const polar = (p) => ({ radius: Math.hypot(p.x - 210, p.y - 148.5) / SCALE, angle: Math.atan2(p.x - 210, 148.5 - p.y) })

// A name as a row of points, using a generous width for the letters
const spotsOn = (label) => {
  const width = label.text.length * label.size * (label.italic ? 0.5 : 0.45)
  const from = { start: 0, end: -width }[label.anchor] ?? -width / 2
  const turn = (label.angle * Math.PI) / 180
  return Array.from({ length: 21 }, (_, i) => {
    const along = from + (width * i) / 20
    return { x: label.x + Math.cos(turn) * along, y: label.y + Math.sin(turn) * along }
  })
}

test('the data holds together', () => {
  const codes = new Set(data.breeds.map(([code]) => code))
  assert.equal(codes.size, 168)
  assert.equal(data.links.length, 190)
  const family = new Map(data.breeds.map(([code, , name]) => [code, name]))
  for (const [a, b, shared] of data.links) {
    assert.ok(codes.has(a) && codes.has(b) && shared > 0)
    assert.ok(!family.get(a) || family.get(a) !== family.get(b), `${a} ${b}`)
  }
  for (const code of data.tree.flat(Infinity)) assert.ok(codes.has(code), code)
})

test('every ribbon runs between its two breeds in the colour of the busier one', () => {
  const count = (code) => data.links.filter((link) => link.includes(code)).length
  const step = (Math.PI * 2) / data.breeds.length
  const indexAt = (p) => Math.floor((((data.start - polar(p).angle) / step) % 168 + 168) % 168)
  // With nothing dropped, every stroke reaches both ends
  const { lines, pens } = L.runDesign(design, { tree: false, puppies: false, corners: false, labels: false, tightest: 0 })
  const ribbons = lines.filter(({ points }) => points.every((p) => polar(p).radius < 350.01))
  const found = new Set()
  for (const { points, layer } of ribbons) {
    const [m, n] = [points[0], points[points.length - 1]].map((p) => data.breeds[indexAt(p)])
    const link = data.links.find((item) => item.includes(m[0]) && item.includes(n[0]))
    assert.ok(link, `${m[1]} and ${n[1]} are not linked`)
    found.add(link)
    const hub = count(m[0]) === count(n[0]) ? null : count(m[0]) > count(n[0]) ? m : n
    if (hub) assert.equal(pens[layer].name, data.families[hub[2]] ?? 'No family')
  }
  assert.equal(found.size, data.links.length)
})

test('names fit on the paper, and family names do not touch breed names or each other', () => {
  for (const settings of [{}, { puppies: false }, { fullNames: true }, { page: 'A5 portrait' }, { page: 'A5 landscape' }]) {
    const { labels, page } = L.runDesign(design, settings)
    assert.equal(labels.filter(({ kind }) => kind !== 'corner').length, 168 + 23)
    const spots = labels.map(spotsOn)
    labels.forEach((label, i) => {
      for (const p of spots[i]) assert.ok(p.x > 2 && p.y > 2 && p.x < page.width - 2 && p.y < page.height - 2, `${label.text} is off the page`)
      if (!label.italic) return
      labels.forEach((other, j) => {
        if (i === j) return
        const closest = Math.min(...spots[i].flatMap((p) => spots[j].map((q) => L.distance(p, q))))
        assert.ok(closest > label.size * 0.8, `${label.text} touches ${other.text} ${JSON.stringify(settings)}`)
      })
    })
  }
})

test('fewer pens shares colours, but not between neighbours', () => {
  const { pens, lines } = L.runDesign(design, { colors: 'fewer pens', puppies: false, corners: false, labels: false })
  assert.equal(pens.length, 14)
  assert.equal(L.runDesign(design).pens.length, 26)
  const bands = lines.filter(({ points }) => points.every((p) => polar(p).radius > 376))
  assert.equal(bands.length, 23)
  bands.forEach((band, i) => assert.notEqual(band.layer, bands[(i + 1) % 23].layer))
})

test('one family shows only its own ribbons', () => {
  const { lines } = L.runDesign(design, { family: 'Terrier', tree: false, labels: false })
  const all = L.runDesign(design, { tree: false, labels: false })
  assert.ok(lines.length > 168 + 23 && lines.length < all.lines.length)
})

test('labels keep their alignment and font in the SVG', () => {
  const { page, lines, labels, pens } = L.runDesign(design)
  const svg = L.createSVG(page, lines, { pens, labels })
  assert.equal((svg.match(/<text /g) ?? []).length, labels.length)
  assert.ok(svg.includes('text-anchor:start') && svg.includes('text-anchor:end') && svg.includes('Arial Narrow'))
})

test('a dog for every breed goes round the edge, in its own colour and clear of the chart', () => {
  assert.deepEqual(data.breeds.map(([code]) => code).filter((code) => !outlines[code]), ['PULI', 'MAAB', 'LVMD'])
  for (const settings of [{}, { colors: 'fewer pens' }, { page: 'A3 portrait' }, { page: 'A5 landscape' }]) {
    const all = L.runDesign(design, { ...settings, tree: false, corners: false })
    const { page, pens, labels } = all
    const fromCentre = (p) => Math.hypot(p.x - page.width / 2, p.y - page.height / 2)
    // Breed names start just outside the ring. Any line beyond that is a dog.
    const inner = fromCentre(labels[0])
    const dogs = all.lines.filter(({ points }) => points.every((p) => fromCentre(p) > inner))
    const ink = dogs.flatMap(({ points }) => points)
    for (const label of labels) {
      const gap = Math.min(...spotsOn(label).map((p) => ink.reduce((near, q) => Math.min(near, L.distance(p, q)), Infinity)))
      assert.ok(gap > label.size * 0.6, `${label.text} touches a dog ${JSON.stringify(settings)}`)
    }
    // The dogs are drawn last, breed by breed. The outline closes each one.
    const colours = new Set(data.breeds.map(([code, , family]) => family ? data.families[family] : code))
    assert.ok(colours.size > 23)
    for (const { points } of dogs) {
      for (const p of points) assert.ok(p.x > 7.9 && p.y > 7.9 && p.x < page.width - 7.9 && p.y < page.height - 7.9)
    }
    const outlined = dogs.filter(({ points }) => points.length > 8 && L.distance(points[0], points[points.length - 1]) < 1e-6)
    const rings = data.breeds.flatMap((breed) => Array(outlines[breed[0]]?.length ?? 5).fill(breed))
    assert.equal(outlined.length, rings.length)
    if (settings.colors) continue
    outlined.forEach(({ layer }, i) => {
      const [code, , family] = rings[i]
      assert.equal(pens[layer].name, family ? data.families[family] : code === 'WOLF' ? 'Grey Wolf' : 'No family')
    })
  }
})

test('the corners show the best connected breeds, clear of the chart and the border', () => {
  for (const settings of [{}, { page: 'A5 landscape' }]) {
    const plain = L.runDesign(design, { ...settings, corners: false })
    const { lines, labels, page } = L.runDesign(design, settings)
    const known = new Set(plain.lines.map(({ points }) => JSON.stringify(points)))
    const added = lines.filter(({ points }) => !known.has(JSON.stringify(points))).flatMap(({ points }) => points)
    assert.ok(added.length > 1000)
    const notes = labels.filter(({ kind }) => kind === 'corner')
    // Three dogs, each with a name for every partner
    const count = (code) => data.links.filter((link) => link.includes(code)).length
    const best = data.breeds.map(([code]) => count(code)).sort((a, b) => b - a).slice(0, 3)
    for (const n of best) assert.ok(notes.some(({ text }) => text === `shares DNA with ${n} other breeds`))
    const others = plain.labels.flatMap(spotsOn)
    const taken = plain.lines.flatMap(({ points }) => points)
    const unit = page.height / 297
    for (const p of [...added.filter((_, i) => i % 7 === 0), ...notes.flatMap(spotsOn)]) {
      for (const q of others) assert.ok(L.distance(p, q) > 1.5 * unit, 'a corner touches a name')
      for (const q of taken) if (Math.abs(p.x - q.x) < 1 && Math.abs(p.y - q.y) < 1) assert.ok(L.distance(p, q) > 0.8 * unit, 'a corner touches the chart')
    }
  }
})
