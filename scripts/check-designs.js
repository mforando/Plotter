// Draws every design at the lowest and highest value of each setting. The files in
// test/ each check a few sections, so that Node runs them at the same time.
import assert from 'node:assert/strict'
import test from 'node:test'
import * as L from '../src/lib/index.js'
import { loadDesigns } from './designs.js'

//
// Slow designs can have test files of their own: `only` and `skip` list design files, and
// `part: [1, 3]` checks the first third of the settings. Give every part a test file.
export const checkDesigns = async (sections, { only, skip = [], part: [part, parts] = [1, 1] } = {}) => {
  for (const { section, file, design } of await loadDesigns()) {
    if (!sections.includes(section) || skip.includes(file) || (only && !only.includes(file))) continue
    test(`${section}/${file} draws at every setting and exports${parts > 1 ? ` (part ${part} of ${parts})` : ''}`, () => {
      // Defaults, then every setting at its lowest and highest, one at a time
      const variants = [{}]
      for (const [key, { min, max, value }] of Object.entries(design.params ?? {})) {
        if (typeof value === 'number') variants.push({ [key]: min }, { [key]: max })
        if (typeof value === 'boolean') variants.push({ [key]: !value })
      }
      if (!design.fixedPage) variants.push({ page: 'A5 portrait' }, { page: 'A3 landscape' })
      variants.forEach((settings, i) => {
        if (i % parts !== part - 1) return
        const label = JSON.stringify(settings)
        const { page, lines, pens } = L.runDesign(design, settings)
        for (const { points } of lines) {
          assert.ok(points.length > 1, label)
          assert.ok(points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y)), label)
        }
        assert.ok(Math.max(0, ...L.layersIn(lines)) < pens.length, 'every layer has a pen')
        if (i === 0) {
          const ready = L.prepareForPlot(page, lines)
          assert.ok(ready.length > 0)
          assert.ok(L.createSVG(page, ready, { pens }).length > 500)
          for (const layer of L.layersIn(ready)) L.createGCODE(page, ready.filter((l) => l.layer === layer))
        }
      })
    })
  }
}
