import assert from 'node:assert/strict'
import test from 'node:test'
import saved from '../src/assets/ink-use.js'
import { design as beach } from '../src/compositions/wheres-william.js'
import { design as genes } from '../src/compositions/dog-genes.js'
import * as L from '../src/lib/index.js'
import { measureInks } from '../tools/ink-use.js'

test('every ink links to a page at Blick, and none is listed twice', () => {
  for (const ink of L.INKS) assert.match(ink.url, /^https:\/\/www\.dickblick\.com\/items\/[a-z0-9-]+\/$/)
  // A bottle without a page of its own links to the whole range.
  for (const ink of L.LASTING_INKS) assert.match(ink.url, /^https:\/\/www\.dickblick\.com\/(items|products)\/[a-z0-9-]+\/$/)
  const all = [...L.INKS, ...L.LASTING_INKS]
  assert.equal(new Set(all.map(L.inkId)).size, all.length)
})

test('fade-resistant choices never include a dye pen, and fit the tip', () => {
  for (const { pens } of [beach, genes]) {
    for (const { ink } of L.suggestInks(pens, { lasting: true })) {
      assert.ok(L.LASTING_INKS.includes(ink))
      assert.ok(ink.bottle ? ink.stars >= 3 : ink.tip === 0.25)
    }
  }
  const wide = L.suggestInks([L.BLACK, L.RED, L.BLUE], { lasting: true })
  assert.deepEqual(wide.map(({ ink }) => L.inkName(ink)), ['Pigma Micron 05 Black', 'Pigma Micron 05 Red', 'Pigma Micron 05 Blue'])
})

test('line lengths for each pen add up to the whole drawing', () => {
  const { page, lines, pens } = L.runDesign(beach)
  const ready = L.prepareForPlot(page, lines)
  const use = L.penUse(ready, pens)
  assert.equal(use.length, pens.length)
  assert.ok(Math.abs(use.reduce((sum, row) => sum + row.drawn, 0) - L.plotStats(ready).drawn) < 0.01)
  assert.equal(use.reduce((sum, row) => sum + row.lines, 0), ready.length)
})

test('suggested pens have the right tip and keep colours apart', () => {
  const inks = L.suggestInks(beach.pens)
  assert.ok(inks.every(({ ink, shared }) => ink.tip === 0.3 && !shared))
  assert.equal(new Set(inks.map(({ ink }) => ink)).size, beach.pens.length)
  assert.deepEqual(['Red', 'Black'].map((name) => inks[beach.pens.findIndex((pen) => pen.name === name)].ink.name), ['Red', 'Black'])
  assert.ok(L.suggestInks([L.BLACK, L.RED, L.BLUE, L.OCHRE]).every(({ ink, match }) => ink.tip === 0.4 && match === 'close'))
  const grey = L.suggestInks(genes.pens)[0].ink.name
  assert.match(grey, /Gray/)
})

test('the inks page is up to date: run `npm run inks` if this fails', async () => {
  assert.deepEqual(await measureInks(), saved)
})
