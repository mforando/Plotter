import { BLACK, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'random-lines-and-gaps',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    chance: { value: 0.333, min: 0, max: 1, step: 0.001, about: 'How likely each line is to be drawn, 0 to 1' },
    step: { value: 2, min: 0, max: 20, step: 0.5, about: 'Largest random part of the gap, in mm' },
    minimum: { value: 0.5, min: 0.2, max: 5, step: 0.1, about: 'Smallest possible gap, in mm' }
  },
  draw: ({ seed, chance, step, minimum }) => {
    const random = createRandom(seed)
    const lines = []
    let y = 30
    while (y <= 267) {
      if (random() < chance) lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      y = y + step * random() + minimum
    }
    return lines
  }
}
