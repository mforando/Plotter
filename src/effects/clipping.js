import { BLACK, circle, clipLines, makeLine } from '../lib/index.js'

export const design = {
  name: 'clipping',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    radius: { value: 65, min: 20, max: 95, about: 'Radius of the window in mm' },
    gap: { value: 3, min: 1, max: 10, step: 0.5, about: 'Gap between lines in mm' },
    outside: { value: true, about: 'Also draw what falls outside the window, as upright lines' }
  },
  draw: ({ radius, gap, outside }, page) => {
    const margin = 15
    const level = []
    for (let y = margin; y <= page.height - margin; y += gap) {
      level.push(makeLine([{ x: margin, y }, { x: page.width - margin, y }]))
    }
    const upright = []
    for (let x = margin; x <= page.width - margin; x += gap) {
      upright.push(makeLine([{ x, y: margin }, { x, y: page.height - margin }]))
    }

    const window = circle(page.width / 2, page.height / 2, radius).points
    return [
      ...clipLines(level, window, 'inside'),
      ...(outside ? clipLines(upright, window, 'outside') : [])
    ]
  }
}
