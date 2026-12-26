import { BLACK, createNoise, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'flow-field',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    size: { value: 130, min: 30, max: 400, about: 'Size of the swirls in mm' },
    gap: { value: 2.2, min: 1, max: 8, step: 0.2, about: 'Closest two lines may get, in mm' },
    longest: { value: 160, min: 10, max: 400, step: 10, about: 'Longest line in mm' },
    margin: { value: 25, min: 5, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, size, gap, longest, margin }, page) => {
    const noise = createNoise(seed)
    const random = createRandom(seed)
    const step = 1

    // Remember where ink already is, in a grid of gap-sized cells, so checking
    // for neighbours only looks at the nine cells around a point.
    const cells = new Map()
    const key = (x, y) => `${Math.floor(x / gap)},${Math.floor(y / gap)}`
    const isFree = (p) => {
      if (p.x < margin || p.y < margin || p.x > page.width - margin || p.y > page.height - margin) return false
      for (let dx = -1; dx <= 1; dx += 1) {
        for (let dy = -1; dy <= 1; dy += 1) {
          for (const q of cells.get(key(p.x + dx * gap, p.y + dy * gap)) ?? []) {
            if (Math.hypot(p.x - q.x, p.y - q.y) < gap) return false
          }
        }
      }
      return true
    }

    // From a starting point, keep stepping in the direction the noise says
    const follow = (start, direction) => {
      const points = []
      let p = start
      while (points.length * step < longest / 2) {
        const angle = noise(p.x / size, p.y / size) * Math.PI * 2
        p = { x: p.x + Math.cos(angle) * step * direction, y: p.y + Math.sin(angle) * step * direction }
        if (!isFree(p)) break
        points.push(p)
      }
      return points
    }

    const lines = []
    for (let i = 0; i < 12000; i += 1) {
      const start = { x: random() * page.width, y: random() * page.height }
      if (!isFree(start)) continue
      const points = [...follow(start, -1).reverse(), start, ...follow(start, 1)]
      if (points.length * step < 6) continue
      for (const p of points) {
        const cell = key(p.x, p.y)
        if (!cells.has(cell)) cells.set(cell, [])
        cells.get(cell).push(p)
      }
      lines.push(makeLine(points))
    }
    return lines
  }
}
