import { BLACK, createRandom, rect, square, stipple } from '../lib/index.js'

export const design = {
  name: 'stippling',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different scatter of dots' },
    gap: { value: 1.3, min: 0.8, max: 5, step: 0.1, about: 'Distance between dots where it is darkest, in mm' },
    dot: { value: 0.3, min: 0.1, max: 3, step: 0.1, about: 'Dot size in mm. Above 0.5 they become small circles' },
    outline: { value: true, about: 'Draw round each box' }
  },
  draw: ({ seed, gap, dot, outline }, page) => {
    const random = createRandom(seed)
    const size = page.width / 7
    const space = size / 5
    const width = size * 5 + space * 4
    const left = (page.width - width) / 2
    const top = (page.height - size * 2 - space) / 2
    const lines = []

    // Top: five steps from light to dark
    for (let i = 0; i < 5; i += 1) {
      const box = square(left + i * (size + space), top, size)
      if (outline) lines.push(box)
      lines.push(...stipple(box.points, random, { gap, dot, shade: (i + 1) / 5 }))
    }

    // Bottom: one smooth fade, using a function for the shade
    const strip = rect(left, top + size + space, width, size)
    if (outline) lines.push(strip)
    lines.push(...stipple(strip.points, random, { gap, dot, shade: ({ x }) => (x - left) / width }))
    return lines
  }
}
