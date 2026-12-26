import { BLACK, hatch, square } from '../lib/index.js'

export const design = {
  name: 'hatching',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    gap: { value: 4, min: 1, max: 10, step: 0.5, about: 'Hatch gap in the lightest square, in mm' },
    angle: { value: 45, min: 0, max: 180, step: 5, about: 'Direction of the hatching in degrees' },
    cross: { value: true, about: 'Hatch the bottom row a second time, at right angles' }
  },
  draw: ({ gap, angle, cross }, page) => {
    const size = page.width / 7
    const space = size / 5
    const left = (page.width - size * 5 - space * 4) / 2
    const top = (page.height - size * 2 - space) / 2
    const lines = []
    for (let row = 0; row < 2; row += 1) {
      for (let i = 0; i < 5; i += 1) {
        const box = square(left + i * (size + space), top + row * (size + space), size)
        // Each square is 1.5 times denser than the one before
        const density = gap / 1.5 ** i
        lines.push(box, ...hatch(box.points, { gap: density, angle }))
        if (cross && row === 1) lines.push(...hatch(box.points, { gap: density, angle: angle + 90 }))
      }
    }
    return lines
  }
}
