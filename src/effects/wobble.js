import { BLACK, createNoise, makeLine, wobble } from '../lib/index.js'

export const design = {
  name: 'wobble',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    amount: { value: 8, min: 0, max: 30, about: 'How far points move, in mm' },
    size: { value: 45, min: 5, max: 150, about: 'Size of the bends in mm. Small is jittery, large is lazy' },
    gap: { value: 2.5, min: 1, max: 10, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ seed, amount, size, gap }, page) => {
    const margin = 35
    const lines = []
    for (let y = margin; y <= page.height - margin; y += gap) {
      lines.push(makeLine([{ x: margin, y }, { x: page.width - margin, y }]))
    }
    return wobble(lines, createNoise(seed), { amount, size })
  }
}
