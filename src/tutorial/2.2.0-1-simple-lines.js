import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'simple-lines',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ step }) => {
    const lines = []
    let y = 30
    while (y <= 267) {
      lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      // Without this, y never passes 267 and the loop never ends
      y = y + step
    }
    return lines
  }
}
