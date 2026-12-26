import { BLACK, createRandom, roughHatch, roughLines, square } from '../lib/index.js'

export const design = {
  name: 'rough-stippling',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    gap: { value: 1.8, min: 1.2, max: 6, step: 0.1, about: 'Distance between dots in the darkest box, in mm' },
    dot: { value: 0.4, min: 0.2, max: 3, step: 0.1, about: 'Dot size in mm. Above 0.5 they become small loops' },
    roughness: { value: 1, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
  },
  draw: ({ seed, gap, dot, roughness }, page) => {
    const random = createRandom(seed)
    const size = page.width / 7
    const space = size / 5
    const left = (page.width - size * 5 - space * 4) / 2
    const top = (page.height - size) / 2
    const lines = []
    for (let i = 0; i < 5; i += 1) {
      const box = square(left + i * (size + space), top, size)
      // Half as dark means half as many dots, so the gap grows by a square root
      const spread = gap / Math.sqrt((i + 1) / 5)
      lines.push(...roughHatch(box.points, random, { style: 'dots', gap: spread, dot, roughness }))
      lines.push(...roughLines([box], random, { roughness }))
    }
    return lines
  }
}
