import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'kinky-lines',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' },
    kinkX: { value: 90, min: 60, max: 150, about: 'Where along the line the bend sits, in mm' },
    kinkDepth: { value: 2, min: -30, max: 30, about: 'How far down the bend drops, in mm' }
  },
  draw: ({ step, kinkX, kinkDepth }) => {
    const lines = []
    let y = 30
    while (y <= 267) {
      // Three points now, with the middle one lower than the ends
      lines.push(makeLine([{ x: 60, y }, { x: kinkX, y: y + kinkDepth }, { x: 150, y }]))
      y = y + step
    }
    return lines
  }
}
