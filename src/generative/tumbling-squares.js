import { BLACK, createRandom, mapPoints, square } from '../lib/index.js'

export const design = {
  name: 'tumbling-squares',
  page: 'A3 portrait',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    size: { value: 18, min: 8, max: 40, about: 'Side of each square in mm' },
    across: { value: 12, min: 2, max: 24, about: 'Number of columns' },
    down: { value: 18, min: 2, max: 36, about: 'Number of rows' },
    chaos: { value: 1, min: 0, max: 3, step: 0.1, about: 'How far the bottom row tumbles' }
  },
  draw: ({ seed, size, across, down, chaos }, page) => {
    const random = createRandom(seed)
    const left = (page.width - across * size) / 2
    const top = (page.height - down * size) / 2
    const lines = []
    for (let row = 0; row < down; row += 1) {
      // 0 at the top, 1 at the bottom, and rising faster as it goes
      const disorder = (row / Math.max(1, down - 1)) ** 2 * chaos
      for (let column = 0; column < across; column += 1) {
        const turn = (random() - 0.5) * disorder * (Math.PI / 2)
        const shiftX = (random() - 0.5) * disorder * size
        const shiftY = (random() - 0.5) * disorder * size
        const cx = left + (column + 0.5) * size
        const cy = top + (row + 0.5) * size
        // Draw it around 0,0, then turn it and move it into place
        lines.push(...mapPoints([square(-size / 2, -size / 2, size)], (p) => ({
          x: cx + shiftX + p.x * Math.cos(turn) - p.y * Math.sin(turn),
          y: cy + shiftY + p.x * Math.sin(turn) + p.y * Math.cos(turn)
        })))
      }
    }
    return lines
  }
}
