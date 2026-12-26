import { BLACK, circle, createRandom, dash, roughLines } from '../lib/index.js'

export const design = {
  name: 'rough-dashes',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1.2, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    on: { value: 7, min: 2, max: 30, step: 0.5, about: 'Length of the smallest dash in mm' },
    off: { value: 3, min: 1, max: 20, step: 0.5, about: 'Length of the gaps in mm' },
    rings: { value: 14, min: 1, max: 30, about: 'Number of circles' },
    double: { value: false, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, on, off, rings, double }, page) => {
    const random = createRandom(seed)
    const biggest = Math.min(page.width, page.height) / 2 - 20
    const lines = []
    for (let i = 1; i <= rings; i += 1) {
      const ring = circle(page.width / 2, page.height / 2, (biggest * i) / rings)
      // Cut exact dashes first, then redraw each one by hand
      lines.push(...roughLines(dash([ring], { on: on + i, off }), random, { roughness, double, spacing: 4 }))
    }
    return lines
  }
}
