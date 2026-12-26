import { BLACK, circle, createRandom, makeLine, roughLines, square } from '../lib/index.js'

export const design = {
  name: 'rough-lines',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 3, min: 0, max: 5, step: 0.1, about: 'Unsteadiness in the last column. The first is always 0' },
    bowing: { value: 1, min: 0, max: 6, step: 0.5, about: 'How much straight lines bend in the middle' },
    double: { value: true, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, bowing, double }, page) => {
    const random = createRandom(seed)
    const columns = 5
    const cell = (page.width - 40) / columns
    const size = cell * 0.68
    const lines = []
    for (let i = 0; i < columns; i += 1) {
      const x = 20 + cell * (i + 0.5)
      const y = page.height / 2
      const shapes = [
        square(x - size / 2, y - cell - size / 2, size),
        circle(x, y, size / 2),
        // Straight lines, to show the bowing
        ...[0, 1, 2, 3, 4].map((n) => makeLine([
          { x: x - size / 2, y: y + cell - size / 2 + (n * size) / 4 },
          { x: x + size / 2, y: y + cell - size / 2 + (n * size) / 4 }
        ]))
      ]
      lines.push(...roughLines(shapes, random, { roughness: (roughness * i) / (columns - 1), bowing, double }))
    }
    return lines
  }
}
