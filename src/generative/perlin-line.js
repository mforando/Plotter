import { BLACK, BLUE, RED, createNoise, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'perlin-line',
  page: 'A4 landscape',
  pens: [BLACK, RED, BLUE],
  params: {
    seed: { value: 4, min: 1, max: 999, about: 'Change this for different lines' },
    scale: { value: 0.05, min: 0.005, max: 0.3, step: 0.005, about: 'How far to move through the noise for each mm of paper. Small is smooth' },
    height: { value: 22, min: 0, max: 30, about: 'How far a line may move up or down, in mm' },
    detail: { value: 0.35, min: 0, max: 1, step: 0.05, about: 'How much finer noise to add to the last line' }
  },
  draw: ({ seed, scale, height, detail }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const left = 20
    const rows = [
      { name: 'Random: every point ignores the last', at: () => random() * 2 - 1 },
      { name: 'Noise: every point is close to the last', at: (x) => noise(x * scale, 0.5) },
      { name: 'Two noises added: big shapes with small detail', at: (x) => noise(x * scale, 0.5) + noise(x * scale * 5, 9.5) * detail }
    ]
    const lines = []
    const labels = []
    rows.forEach(({ name, at }, row) => {
      const middle = (page.height * (row * 2 + 0.9)) / 6
      const points = []
      for (let x = left; x <= page.width - left; x += row ? 0.5 : 3) points.push({ x, y: middle + at(x) * height * 0.8 })
      lines.push(makeLine(points, { layer: row }))
      labels.push({ text: name, x: left, y: page.height * ((row + 1) / 3) - 8, size: 5, color: '#55534d', anchor: 'start' })
    })
    return { lines, labels }
  }
}
