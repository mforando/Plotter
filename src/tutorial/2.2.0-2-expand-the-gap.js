import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'expand-the-gap',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 1, min: 0.5, max: 10, step: 0.5, about: 'First gap in mm' },
    growth: { value: 1.02, min: 1, max: 1.3, step: 0.01, about: 'Each gap is this many times the last one' }
  },
  draw: ({ step, growth }) => {
    const lines = []
    let y = 30
    while (y <= 267) {
      lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      y = y + step
      // The gap itself grows a little each time
      step = step * growth
    }
    return lines
  }
}
