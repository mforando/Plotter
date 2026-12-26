import { BLACK, circle, createRandom, roughHatch, roughLines } from '../lib/index.js'

export const design = {
  name: 'rough-overlapping',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1.2, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    count: { value: 24, min: 2, max: 60, about: 'Number of discs' },
    solid: { value: true, about: 'Discs hide what is behind them' },
    double: { value: false, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, count, solid, double }, page) => {
    const random = createRandom(seed)
    const styles = ['hachure', 'zigzag', 'cross-hatch', 'dots']
    const lines = []
    for (let i = 0; i < count; i += 1) {
      const radius = 12 + random() * 20
      const edge = radius + 12
      const disc = circle(
        edge + random() * (page.width - edge * 2),
        edge + random() * (page.height - edge * 2),
        radius
      )
      // The exact disc does the hiding, but is never drawn
      if (solid) lines.push({ ...disc, fill: true, stroke: false })
      lines.push(
        ...roughHatch(disc.points, random, {
          style: styles[Math.floor(random() * styles.length)], gap: 2 + random() * 2.5, angle: random() * 180, roughness, double
        }),
        ...roughLines([disc], random, { roughness })
      )
    }
    return lines
  }
}
