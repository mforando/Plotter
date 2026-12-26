import { BLACK, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'truchet-tiles',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    size: { value: 24, min: 10, max: 60, about: 'Tile size in mm' },
    bands: { value: 5, min: 1, max: 10, about: 'Lines in each curve' },
    chance: { value: 0.5, min: 0, max: 1, step: 0.05, about: 'How often a tile is turned' }
  },
  draw: ({ seed, size, bands, chance }, page) => {
    const random = createRandom(seed)
    const across = Math.floor((page.width - 40) / size)
    const down = Math.floor((page.height - 40) / size)
    const left = (page.width - across * size) / 2
    const top = (page.height - down * size) / 2

    const quarter = (cx, cy, radius, from) => makeLine(Array.from({ length: 17 }, (_, i) => {
      const angle = ((from + (i / 16) * 90) * Math.PI) / 180
      return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius }
    }))

    const lines = []
    for (let row = 0; row < down; row += 1) {
      for (let column = 0; column < across; column += 1) {
        const x = left + column * size
        const y = top + row * size
        const turned = random() < chance
        for (let band = 0; band < bands; band += 1) {
          // Radii are symmetrical about half a tile, so bands meet at every edge
          const radius = (size * (band + 0.5)) / bands
          const beyond = radius > size / 2
          if (turned) {
            lines.push(quarter(x, y, radius, 0))
            // Large arcs from both corners would cross, so only one corner gets them
            if (!beyond) lines.push(quarter(x + size, y + size, radius, 180))
          } else {
            lines.push(quarter(x + size, y, radius, 90))
            if (!beyond) lines.push(quarter(x, y + size, radius, 270))
          }
        }
      }
    }
    return lines
  }
}
