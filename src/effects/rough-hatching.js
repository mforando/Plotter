import { BLACK, ROUGH_STYLES, createRandom, roughHatch, roughLines, square } from '../lib/index.js'

export const design = {
  name: 'rough-hatching',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    gap: { value: 4, min: 1.5, max: 10, step: 0.5, about: 'Distance between hatch lines in mm' },
    angle: { value: 45, min: 0, max: 180, step: 5, about: 'Direction of the hatching in degrees' },
    double: { value: true, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, gap, angle, double }, page) => {
    const random = createRandom(seed)
    const size = page.width / 4.6
    const space = size / 5
    const left = (page.width - size * 3 - space * 2) / 2
    const top = (page.height - size * 2 - space) / 2
    // One box for each style: hachure, cross-hatch, zigzag, zigzag-line, dashed, dots
    return ROUGH_STYLES.flatMap((style, i) => {
      const box = square(left + (i % 3) * (size + space), top + Math.floor(i / 3) * (size + space), size)
      return [
        ...roughHatch(box.points, random, { style, gap, angle, roughness, double }),
        ...roughLines([box], random, { roughness, double })
      ]
    })
  }
}
