import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'every-third',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 1.7, min: 0.5, max: 10, step: 0.1, about: 'Gap between lines in mm' },
    every: { value: 3, min: 2, max: 12, about: 'Which line in each group is short' }
  },
  draw: ({ step, every }) => {
    const lines = []
    let y = 30
    let counter = 1
    while (y <= 267) {
      if (counter === every) {
        lines.push(makeLine([{ x: 90, y }, { x: 150, y }]))
      } else {
        lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      }
      y = y + step
      counter = counter + 1
      if (counter > every) counter = 1
    }
    return lines
  }
}
