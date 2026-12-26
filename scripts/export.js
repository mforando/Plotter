// npm run export                         list every design
// npm run export -- flow-field           save an SVG with default settings
// npm run export -- flow-field --seed=42 --page="A4 landscape"
// npm run export -- flow-field --gcode   also save iDraw G-code, one file per pen
import { mkdirSync, writeFileSync } from 'node:fs'
import { createGCODE, createSVG, layersIn, penFor, plotStats, prepareForPlot, runDesign } from '../src/lib/index.js'
import { loadDesigns } from './designs.js'

const fail = (message) => {
  console.error(message)
  process.exit(1)
}

const [name, ...flags] = process.argv.slice(2)
const designs = await loadDesigns()

if (!name) {
  for (const { section, design } of designs) console.log(`${section.padEnd(14)}${design.name}`)
  process.exit(0)
}

const design = designs.find((item) => item.design.name === name)?.design
if (!design) fail(`No design called "${name}". Run "npm run export" on its own to list them.`)

const settings = {}
let gcode = false
for (const flag of flags) {
  const [, key, value] = flag.match(/^--([^=]+)(?:=(.*))?$/) ?? fail(`Did not understand "${flag}". Use --setting=value`)
  if (key === 'gcode') {
    gcode = true
  } else if (key === 'page') {
    if (design.fixedPage) fail(`"${name}" only works on ${design.page}`)
    settings.page = value
  } else if (design.params?.[key]) {
    const kind = typeof design.params[key].value
    if (kind === 'number' && (!value || !Number.isFinite(Number(value)))) fail(`--${key} needs a number`)
    if (kind === 'boolean' && ![undefined, 'true', 'false'].includes(value)) fail(`--${key} needs true or false`)
    settings[key] = kind === 'number' ? Number(value) : kind === 'boolean' ? value !== 'false' : value
  } else {
    fail(`"${name}" has no setting "${key}". It has: page, ${Object.keys(design.params ?? {}).join(', ')}`)
  }
}

try {
  const { page, lines, labels, pens } = runDesign(design, settings)
  const ready = prepareForPlot(page, lines)
  const out = new URL('../output/', import.meta.url)
  mkdirSync(out, { recursive: true })
  const save = (file, text) => {
    writeFileSync(new URL(file, out), text)
    console.log(`Saved output/${file}`)
  }
  save(`${name}.svg`, createSVG(page, ready, { pens, labels, name }))
  if (gcode) {
    for (const layer of layersIn(ready)) {
      const pen = penFor(pens, layer).name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')
      save(`${name}-${layer + 1}-${pen}.gcode`, createGCODE(page, ready.filter((line) => line.layer === layer)))
    }
  }
  const stats = plotStats(ready)
  console.log(`${page.name}, ${stats.lines} lines, ${(stats.drawn / 1000).toFixed(1)}m of ink, about ${Math.ceil(stats.minutes)} min`)
} catch (error) {
  fail(error.message)
}
