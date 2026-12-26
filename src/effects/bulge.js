import { BLACK, bulge, makeLine } from '../lib/index.js'

export const design = {
  name: 'bulge',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    amount: { value: 0.7, min: -0.8, max: 1, step: 0.1, about: 'Above 0 swells, below 0 pinches' },
    radius: { value: 80, min: 20, max: 140, about: 'Size of the affected area in mm' },
    gap: { value: 6, min: 2, max: 15, about: 'Grid spacing in mm' }
  },
  draw: ({ amount, radius, gap }, page) => {
    const margin = 20
    const across = Math.floor((page.width - margin * 2) / gap)
    const down = Math.floor((page.height - margin * 2) / gap)
    const left = (page.width - across * gap) / 2
    const top = (page.height - down * gap) / 2
    const lines = []
    for (let i = 0; i <= across; i += 1) {
      const x = left + i * gap
      lines.push(makeLine([{ x, y: top }, { x, y: top + down * gap }]))
    }
    for (let i = 0; i <= down; i += 1) {
      const y = top + i * gap
      lines.push(makeLine([{ x: left, y }, { x: left + across * gap, y }]))
    }
    return bulge(lines, { x: page.width / 2, y: page.height / 2, radius, amount })
  }
}
