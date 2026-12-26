import { BLACK, circle, createRandom, hatch } from '../lib/index.js'

export const design = {
  name: 'overlapping',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    count: { value: 40, min: 2, max: 120, about: 'Number of discs' },
    solid: { value: true, about: 'Discs hide what is behind them. Turn off to see every line' }
  },
  draw: ({ seed, count, solid }, page) => {
    const random = createRandom(seed)
    const lines = []
    for (let i = 0; i < count; i += 1) {
      const radius = 8 + random() * 18
      const edge = radius + 15
      const disc = circle(
        edge + random() * (page.width - edge * 2),
        edge + random() * (page.height - edge * 2),
        radius,
        // fill: true is all it takes to hide everything drawn before
        { fill: solid }
      )
      lines.push(disc, ...hatch(disc.points, { gap: 1 + random() * 3, angle: random() * 180 }))
    }
    return lines
  }
}
