import {
  BLACK, RED, circle, clipLines, createNoise, createRandom, hatch, mapPoints, square, wobble
} from '../lib/index.js'

export const design = {
  name: 'broken-grid',
  page: 'A3 portrait',
  pens: [BLACK, RED],
  params: {
    seed: { value: 3, min: 1, max: 999, about: 'Change this for a different drawing' },
    across: { value: 12, min: 4, max: 24, about: 'Number of columns' },
    radius: { value: 85, min: 20, max: 120, about: 'Size of the red disc in mm' },
    chaos: { value: 1, min: 0, max: 2, step: 0.1, about: 'How disturbed the squares are inside the disc' },
    margin: { value: 30, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, across, radius, chaos, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const pitch = (page.width - margin * 2) / across
    const size = pitch * 0.72
    const down = Math.floor((page.height - margin * 2) / pitch)
    const top = (page.height - down * pitch) / 2
    const sun = { x: page.width * 0.56, y: page.height * 0.4 }
    const disc = circle(sun.x, sun.y, radius).points

    const lines = []
    for (let row = 0; row < down; row += 1) {
      for (let column = 0; column < across; column += 1) {
        const cx = margin + (column + 0.5) * pitch
        const cy = top + (row + 0.5) * pitch
        // 1 in the middle of the disc, 0 at its edge and beyond
        const near = Math.max(0, 1 - Math.hypot(cx - sun.x, cy - sun.y) / radius)
        const turn = (random() - 0.5) * near * chaos * Math.PI
        const place = (p) => ({
          x: cx + p.x * Math.cos(turn) - p.y * Math.sin(turn),
          y: cy + p.x * Math.sin(turn) + p.y * Math.cos(turn)
        })
        const box = mapPoints([square(-size / 2, -size / 2, size)], place)
        lines.push(...wobble(box, noise, { amount: near * chaos * 6, size: 14 }))
        if (random() < 0.12) {
          lines.push(...hatch(mapPoints([square(-size / 2, -size / 2, size)], place)[0].points, { gap: 1.5, angle: 45 }))
        }
      }
    }

    // Red hatching over the disc, but only between the squares it covers
    let red = hatch(disc, { gap: 1.6, angle: 20, layer: 1 })
    for (const line of lines) {
      const points = line.points
      const closed = points.length > 4 && Math.hypot(points[0].x - points.at(-1).x, points[0].y - points.at(-1).y) < 1e-6
      if (closed) red = clipLines(red, points, 'outside')
    }
    return [...lines, ...red]
  }
}
