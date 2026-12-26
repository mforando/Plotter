import { BLACK, bulge, createRandom, makeLine, roughLines } from '../lib/index.js'

export const design = {
  name: 'rough-bulge',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    amount: { value: 0.7, min: -0.8, max: 1, step: 0.1, about: 'Above 0 swells, below 0 pinches' },
    gap: { value: 9, min: 4, max: 20, about: 'Grid spacing in mm' },
    double: { value: true, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, amount, gap, double }, page) => {
    const random = createRandom(seed)
    const margin = 20
    const across = Math.floor((page.width - margin * 2) / gap)
    const down = Math.floor((page.height - margin * 2) / gap)
    const left = (page.width - across * gap) / 2
    const top = (page.height - down * gap) / 2
    const grid = []
    for (let i = 0; i <= across; i += 1) {
      const x = left + i * gap
      grid.push(makeLine([{ x, y: top }, { x, y: top + down * gap }]))
    }
    for (let i = 0; i <= down; i += 1) {
      const y = top + i * gap
      grid.push(makeLine([{ x: left, y }, { x: left + across * gap, y }]))
    }
    const bent = bulge(grid, { x: page.width / 2, y: page.height / 2, radius: 80, amount })
    return roughLines(bent, random, { roughness, double })
  }
}
