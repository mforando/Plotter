import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'three-and-five',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 1.7, min: 0.5, max: 10, step: 0.1, about: 'Gap between lines in mm' },
    first: { value: 3, min: 2, max: 12, about: 'Count that shortens the left end' },
    second: { value: 5, min: 2, max: 12, about: 'Count that shortens the right end' }
  },
  draw: ({ step, first, second }) => {
    const lines = []
    let y = 30
    let counter1 = 1
    let counter2 = 1
    while (y <= 267) {
      let start = 60
      let end = 150
      if (counter1 === first) start = 90
      if (counter2 === second) end = 120
      lines.push(makeLine([{ x: start, y }, { x: end, y }]))

      y = y + step
      counter1 = counter1 + 1
      counter2 = counter2 + 1
      if (counter1 > first) counter1 = 1
      if (counter2 > second) counter2 = 1
    }
    return lines
  }
}
