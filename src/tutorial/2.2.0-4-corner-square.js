import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'corner-square',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ step }) => {
    const lines = []
    let y = 0
    // 60mm x 60mm, tight against the top right corner of the paper
    while (y <= 60) {
      lines.push(makeLine([{ x: 150, y }, { x: 210, y }]))
      y = y + step
    }
    return lines
  }
}
