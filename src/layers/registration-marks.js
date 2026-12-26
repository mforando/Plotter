import { BLACK, OCHRE, RED, circle, makeLine, square } from '../lib/index.js'

const mark = (x, y, layer) => [
  makeLine([{ x: x - 5, y }, { x: x + 5, y }], { layer }),
  makeLine([{ x, y: y - 5 }, { x, y: y + 5 }], { layer }),
  circle(x, y, 3, { layer })
]

export const design = {
  name: 'registration-marks',
  page: 'A4 landscape',
  pens: [OCHRE, RED, BLACK],
  params: {
    inset: { value: 12, min: 8, max: 30, about: 'Distance of the marks from the paper edge, in mm' },
    rings: { value: 12, min: 3, max: 30, about: 'Number of nested squares' }
  },
  draw: ({ inset, rings }, page) => {
    const lines = []
    for (let layer = 0; layer < 3; layer += 1) {
      // Every pen draws the same marks in the same places
      lines.push(...mark(inset, inset, layer), ...mark(page.width - inset, page.height - inset, layer))
    }
    // Neighbouring squares use different pens, so any drift shows at once
    for (let i = 1; i <= rings; i += 1) {
      const size = ((page.height - inset * 4) * i) / rings
      lines.push(square((page.width - size) / 2, (page.height - size) / 2, size, { layer: i % 3 }))
    }
    return lines
  }
}
