import { BLACK, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'random-lines',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    chance: { value: 0.75, min: 0, max: 1, step: 0.01, about: 'How likely each line is to be drawn, 0 to 1' },
    left: { value: 90, min: 10, max: 140, about: 'Where lines start, in mm' },
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ seed, chance, left, step }) => {
    const random = createRandom(seed)
    const lines = []
    let y = 30
    while (y <= 267) {
      if (random() < chance) lines.push(makeLine([{ x: left, y }, { x: 150, y }]))
      y = y + step
    }
    return lines
  }
}
