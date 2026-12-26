import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'margins',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    sideMargin: { value: 60, min: 0, max: 70, about: 'Left and right margin in mm' },
    topBottomMargin: { value: 60, min: 0, max: 70, about: 'Top and bottom margin in mm' },
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ sideMargin, topBottomMargin, step }, { width, height }) => {
    const lines = []
    let y = topBottomMargin
    while (y <= height - topBottomMargin) {
      lines.push(makeLine([{ x: sideMargin, y }, { x: width - sideMargin, y }]))
      y = y + step
    }
    return lines
  }
}
