import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'back-and-forth',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 4, min: 0.5, max: 10, step: 0.5, about: 'Gap between lines in mm' },
    bothIndent: { value: 30, min: 0, max: 44, about: 'Indent when both counters line up, in mm' }
  },
  draw: ({ step, bothIndent }) => {
    const lines = []
    let y = 30
    let counter1 = 1
    let counter2 = 1
    let drawingLeftToRight = true

    while (y <= 267) {
      let indent = 0
      if (counter1 === 3) indent = 15
      if (counter2 === 5) indent = 30
      if (counter1 === 3 && counter2 === 5) indent = bothIndent

      const left = { x: 60 + indent, y }
      const right = { x: 150 - indent, y }
      // Swap direction every line so the pen never flies back empty
      lines.push(makeLine(drawingLeftToRight ? [left, right] : [right, left]))
      drawingLeftToRight = !drawingLeftToRight

      y = y + step
      counter1 = counter1 + 1
      counter2 = counter2 + 1
      if (counter1 > 3) counter1 = 1
      if (counter2 > 5) counter2 = 1
    }
    return lines
  }
}
