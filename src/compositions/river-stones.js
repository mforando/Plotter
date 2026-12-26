import {
  BLACK, BLUE, OCHRE, circle, createNoise, createRandom, hatch, makeLine, packCircles, wobble
} from '../lib/index.js'

export const design = {
  name: 'river-stones',
  page: 'A3 landscape',
  pens: [BLUE, OCHRE, BLACK],
  params: {
    seed: { value: 4, min: 1, max: 999, about: 'Change this for a different drawing' },
    stones: { value: 900, min: 50, max: 4000, step: 50, about: 'Attempts at placing a stone' },
    largest: { value: 34, min: 10, max: 60, about: 'Largest stone radius in mm' },
    ripple: { value: 2.4, min: 1.2, max: 8, step: 0.2, about: 'Gap between water lines in mm' },
    margin: { value: 25, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, stones, largest, ripple, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const right = page.width - margin
    const bottom = page.height - margin

    // Water first: straight lines, bent by noise
    const water = []
    for (let y = margin + 6; y <= bottom - 6; y += ripple) {
      water.push(makeLine([{ x: margin, y }, { x: right, y }]))
    }
    const lines = wobble(water, noise, { amount: 5, size: 60 })

    // Stones: filled, so the water stops at their edge
    const area = { x: margin + 8, y: margin + 8, width: right - margin - 16, height: bottom - margin - 16 }
    const packed = packCircles(random, area, { tries: stones, smallest: 4, largest, space: 3 })
    for (const { x, y, radius } of packed) {
      const outline = wobble([circle(x, y, radius * 0.92, { layer: 2, fill: true })], noise, {
        amount: radius * 0.13, size: radius * 1.4
      })[0]
      const angle = random() * 180
      lines.push(outline)
      const layer = random() < 0.35 ? 1 : 2
      lines.push(...hatch(outline.points, { gap: 1 + random() * 2.2, angle, layer }))
    }
    return lines
  }
}
