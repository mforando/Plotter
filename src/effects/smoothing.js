import { BLACK, createRandom, makeLine, smooth } from '../lib/index.js'

export const design = {
  name: 'smoothing',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    times: { value: 4, min: 0, max: 6, about: 'How many times corners are cut. 0 leaves the zigzag' },
    copies: { value: 24, min: 1, max: 60, about: 'Number of lines' }
  },
  draw: ({ seed, times, copies }, page) => {
    const random = createRandom(seed)
    const margin = 30
    const stops = 10
    // Two rough zigzags, then every line in between
    const zigzag = () => Array.from({ length: stops }, () => random())
    const top = zigzag()
    const bottom = zigzag()
    const lines = []
    for (let i = 0; i < copies; i += 1) {
      const t = copies === 1 ? 0 : i / (copies - 1)
      lines.push(makeLine(top.map((height, j) => ({
        x: margin + ((page.width - margin * 2) * j) / (stops - 1),
        y: margin + (page.height - margin * 2) * (t * 0.6 + 0.4 * (height * (1 - t) + bottom[j] * t))
      }))))
    }
    return smooth(lines, { times })
  }
}
