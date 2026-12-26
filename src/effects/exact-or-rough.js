import { BLACK, circle, createRandom, hatch, makeLine, mapPoints, roughHatch, roughLines, square } from '../lib/index.js'

export const design = {
  name: 'exact-or-rough',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1.2, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    gap: { value: 2.5, min: 1, max: 8, step: 0.5, about: 'Distance between hatch lines in mm' },
    double: { value: true, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, gap, double }, page) => {
    const random = createRandom(seed)
    const size = page.width / 6
    // The same three shapes, back to front, each with its own hatching angle
    const shapes = [
      [square(-size * 0.9, -size * 0.9, size), 0],
      [circle(size * 0.35, -size * 0.1, size * 0.6), 45],
      [makeLine([
        { x: -size * 0.35, y: -size * 0.2 }, { x: size * 0.4, y: size }, { x: -size * 1.1, y: size }, { x: -size * 0.35, y: -size * 0.2 }
      ]), 120]
    ]
    return shapes.flatMap(([shape, angle]) => {
      const [exact] = mapPoints([shape], (p) => ({ x: p.x + page.width * 0.27, y: p.y + page.height / 2 }))
      const [rough] = mapPoints([shape], (p) => ({ x: p.x + page.width * 0.75, y: p.y + page.height / 2 }))
      return [
        { ...exact, fill: true },
        ...hatch(exact.points, { gap, angle }),
        // The true shape hides what is behind it, and only the sketch is drawn
        { ...rough, fill: true, stroke: false },
        ...roughHatch(rough.points, random, { gap, angle, roughness, double }),
        ...roughLines([rough], random, { roughness, double })
      ]
    })
  }
}
