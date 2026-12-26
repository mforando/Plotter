import { BLACK, circle, dash } from '../lib/index.js'

export const design = {
  name: 'dashes',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    on: { value: 5, min: 0.5, max: 30, step: 0.5, about: 'Length of the smallest dash in mm' },
    off: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Length of the gaps in mm' },
    growth: { value: 1, min: 0, max: 3, step: 0.25, about: 'Extra dash length on each ring, in mm' },
    rings: { value: 22, min: 1, max: 40, about: 'Number of circles' }
  },
  draw: ({ on, off, growth, rings }, page) => {
    const biggest = Math.min(page.width, page.height) / 2 - 20
    const lines = []
    for (let i = 1; i <= rings; i += 1) {
      const ring = circle(page.width / 2, page.height / 2, (biggest * i) / rings)
      lines.push(...dash([ring], { on: on + growth * (i - 1), off }))
    }
    return lines
  }
}
