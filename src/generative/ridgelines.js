import { BLACK, createNoise, makeLine } from '../lib/index.js'

export const design = {
  name: 'ridgelines',
  page: 'A3 portrait',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    rows: { value: 70, min: 10, max: 120, about: 'Number of lines' },
    height: { value: 60, min: 0, max: 120, about: 'Height of the tallest peaks in mm' },
    size: { value: 22, min: 5, max: 100, about: 'Width of the peaks in mm' }
  },
  draw: ({ seed, rows, height, size }, page) => {
    const noise = createNoise(seed)
    const margin = 45
    const top = margin + 40
    const bottom = page.height - margin
    const lines = []
    // Back to front, so nearer ridges hide farther ones
    for (let row = 0; row < rows; row += 1) {
      const base = top + ((bottom - top) * row) / (rows - 1)
      const ridge = []
      for (let x = margin; x <= page.width - margin; x += 1) {
        // Tall in the middle of the page, flat at the sides
        const middle = Math.exp(-(((x - page.width / 2) / (page.width * 0.17)) ** 2))
        const lift = Math.max(0, noise(x / size, row * 0.35) + 0.25) * height * middle
        ridge.push({ x, y: base - lift })
      }
      // An invisible filled skirt hides what is behind, then the ridge is drawn
      const skirt = [
        ...ridge,
        { x: ridge[ridge.length - 1].x, y: base + 1 },
        { x: ridge[0].x, y: base + 1 },
        ridge[0]
      ]
      lines.push(makeLine(skirt, { stroke: false, fill: true }), makeLine(ridge))
    }
    return lines
  }
}
