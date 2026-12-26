import { BLACK, circle, createRandom, packCircles } from '../lib/index.js'

export const design = {
  name: 'packed-circles',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    tries: { value: 6000, min: 100, max: 12000, step: 100, about: 'More tries fill smaller gaps' },
    smallest: { value: 2, min: 1, max: 20, about: 'Smallest radius in mm' },
    largest: { value: 40, min: 5, max: 100, about: 'Largest radius in mm' },
    ringGap: { value: 3, min: 1, max: 20, about: 'Distance between the rings inside each circle, in mm' }
  },
  draw: ({ seed, tries, smallest, largest, ringGap }, page) => {
    const area = { x: 20, y: 20, width: page.width - 40, height: page.height - 40 }
    const packed = packCircles(createRandom(seed), area, { tries, smallest, largest, space: 1 })
    return packed.flatMap(({ x, y, radius }) => {
      const rings = []
      for (let r = radius; r >= 1; r -= ringGap) rings.push(circle(x, y, r))
      return rings
    })
  }
}
