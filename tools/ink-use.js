// Makes src/assets/ink-use.js: how much ink each composition needs, for the inks page.
//
//   npm run inks        run this after changing a composition
import { readdir, writeFile } from 'node:fs/promises'
import { penUse, prepareForPlot, runDesign, suggestInks, inkId } from '../src/lib/index.js'

const folder = new URL('../src/compositions/', import.meta.url)

export const measureInks = async () => {
  const files = (await readdir(folder)).filter((name) => name.endsWith('.js') && !name.endsWith('.stories.js')).sort()
  const result = []
  for (const file of files) {
    const { design } = await import(new URL(file, folder))
    const title = titleOf(design.name)
    const { page, lines, pens } = runDesign(design)
    const inks = suggestInks(pens)
    const lasting = suggestInks(pens, { lasting: true })
    result.push({
      title,
      pens: penUse(prepareForPlot(page, lines), pens).map(({ pen, drawn }, i) => ({ name: pen.name, ink: inkId(inks[i].ink), lasting: inkId(lasting[i].ink), metres: Math.round(drawn / 100) / 10 }))
    })
  }
  return result
}

// 'river-stones' to 'River stones'
const titleOf = (name) => ({
  'wheres-william': 'Where’s William',
  'wheres-william-park': 'Where’s William in the park',
  'nana-over-hereford': 'Nana over Hereford',
  'nana-over-hereford-rough': 'Nana over Hereford, rough'
}[name] ?? name[0].toUpperCase() + name.slice(1).replaceAll('-', ' '))

if (process.argv[1]?.endsWith('ink-use.js')) {
  const use = await measureInks()
  const text = `// Made by tools/ink-use.js. Do not edit by hand.\nexport default [\n${use.map(({ title, pens }) =>
    `  { title: ${JSON.stringify(title)}, pens: [\n${pens.map((pen) => `    ${JSON.stringify(pen)}`).join(',\n')}\n  ] }`).join(',\n')}\n]\n`
  await writeFile(new URL('../src/assets/ink-use.js', import.meta.url), text)
  console.log(`Saved src/assets/ink-use.js: ${use.length} compositions`)
}
