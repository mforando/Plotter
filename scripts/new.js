// npm run new -- my-piece                        start a composition
// npm run new -- my-pattern --section=generative
import { existsSync, writeFileSync } from 'node:fs'

const [name, flag] = process.argv.slice(2)
const section = flag?.match(/^--section=(.+)$/)?.[1] ?? 'compositions'
const TITLES = { effects: 'Effects', generative: 'Generative', layers: 'Layers', compositions: 'Compositions' }

if (!/^[a-z][a-z0-9-]*$/.test(name ?? '') || !Object.hasOwn(TITLES, section) || (flag && !flag.startsWith('--section='))) {
  console.error(`Usage: npm run new -- my-piece [--section=${Object.keys(TITLES).join('|')}]`)
  console.error('Names use lower case letters, numbers and dashes.')
  process.exit(1)
}

const title = name.replaceAll('-', ' ').replace(/^./, (c) => c.toUpperCase())
const file = new URL(`../src/${section}/${name}.js`, import.meta.url)
const stories = new URL(`../src/${section}/${name}.stories.js`, import.meta.url)
if (existsSync(file) || existsSync(stories)) {
  console.error(`src/${section}/${name}.js already exists`)
  process.exit(1)
}

writeFileSync(file, `import { BLACK, circle, createRandom } from '../lib/index.js'

export const design = {
  name: '${name}',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    count: { value: 30, min: 1, max: 200, about: 'Number of circles' }
  },
  draw: ({ seed, count }, page) => {
    const random = createRandom(seed)
    const lines = []
    for (let i = 0; i < count; i += 1) {
      const radius = 5 + random() * 30
      const edge = radius + 20
      lines.push(circle(
        edge + random() * (page.width - edge * 2),
        edge + random() * (page.height - edge * 2),
        radius,
        { fill: true }
      ))
    }
    return lines
  }
}
`)
writeFileSync(stories, `import { storiesFor } from '../lib/viewer.js'
import { design } from './${name}.js'
import source from './${name}.js?raw'

/**
 * Describe the piece here. This comment becomes its documentation page.
 */
export default { title: '${TITLES[section]}/${title}', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}
`)
console.log(`Created src/${section}/${name}.js and its stories file. Run "npm run dev" to see it.`)
