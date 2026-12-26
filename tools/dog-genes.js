// Makes src/assets/dog-genes.js, the data behind the "Dog genes" composition.
//
//   npm run dog-genes                     download from the DogGenes repository
//   npm run dog-genes -- --from=../DogGenes   or read a copy on this computer
import { readFile, writeFile } from 'node:fs/promises'

const SOURCE = 'https://raw.githubusercontent.com/mforando/DogGenes/main'
const from = process.argv.find((arg) => arg.startsWith('--from='))?.slice(7)

const load = async (name) => {
  const path = `cladogram/src/data/${name}`
  if (from) return JSON.parse(await readFile(`${from}/${path}`, 'utf8'))
  const response = await fetch(`${SOURCE}/${path}`)
  if (!response.ok) throw new Error(`Could not download ${path}: ${response.status}`)
  return response.json()
}

const [circos, cladogram] = await Promise.all([load('circos.json'), load('cladogram.json')])

// The website turns its chart so breeds sit where they do on its family tree. There, each
// breed gets room for its name plus room for its dogs. This finds the same turn.
const leavesOf = (node) => (node.t === 'b' ? [node] : node.c.flatMap(leavesOf))
const treeAngle = new Map()
{
  const leaves = leavesOf(cladogram.tree)
  const weightOf = (leaf) => (leaf.main ? 16 : 1.5) + 0.5 * leaf.n
  const total = leaves.reduce((sum, leaf) => sum + weightOf(leaf), 0)
  const gap = 0.012
  let angle = gap / 2
  for (const leaf of leaves) {
    const width = (weightOf(leaf) / total) * (2 * Math.PI - gap)
    if (leaf.main) treeAngle.set(leaf.code, angle + width / 2)
    angle += width
  }
}
const step = (2 * Math.PI) / circos.nodes.length
let x = 0
let y = 0
circos.nodes.forEach(({ code }, i) => {
  if (!treeAngle.has(code)) return
  const turn = treeAngle.get(code) + i * step + step / 2
  x += Math.cos(turn)
  y += Math.sin(turn)
})

// Forks become lists and breeds become codes. The jackals, used only to root the tree, are left out.
const has = (node, code) => leavesOf(node).some((leaf) => leaf.code === code)
let root = cladogram.tree
while (has(root, 'GDJK')) root = root.c.find((child) => has(child, 'WOLF'))
const pack = (node) => (node.t === 'b' ? node.code : node.c.map(pack))

const list = (items) => `[\n${items.map((item) => `    ${JSON.stringify(item)}`).join(',\n')}\n  ]`
const text = `// Made by tools/dog-genes.js from https://github.com/mforando/DogGenes. Do not edit by hand.
// Data: Parker et al. (2017), Cell Reports 19(4), 697-708, CC BY 4.0. https://doi.org/10.1016/j.celrep.2017.03.079
export default {
  // Angle in radians where the ring starts. It runs anticlockwise from there.
  start: ${Math.atan2(y, x).toFixed(6)},
  // Family code to family name
  families: ${JSON.stringify(circos.clades)},
  // Breeds in ring order: code, name, family
  breeds: ${list(circos.nodes.map(({ code, name, clade }) => [code, name, clade]))},
  // Breeds of different families that share DNA: code, code, length shared in base pairs
  links: ${list(circos.links.filter((link) => link[3] === 1).map((link) => link.slice(0, 3)))},
  // The family tree: each list is a fork
  tree: ${JSON.stringify(pack(root))}
}
`
await writeFile(new URL('../src/assets/dog-genes.js', import.meta.url), text)
console.log(`Saved src/assets/dog-genes.js: ${circos.nodes.length} breeds, ${circos.links.filter((link) => link[3] === 1).length} links`)
