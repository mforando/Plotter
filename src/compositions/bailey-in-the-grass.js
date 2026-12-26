import bailey from '../assets/portraits/bailey.js'
import { handwrite, makeLine } from '../lib/index.js'

// Every stroke was chosen by tools/ink-photo.js. Here they are only unpacked and put on paper.
const unpack = ({ data, count }) => {
  const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0))
  const strokes = []
  for (let i = 0; strokes.length < count;) {
    const length = bytes[i]
    let [x, y] = [bytes[i + 1] + bytes[i + 2] * 256, bytes[i + 3] + bytes[i + 4] * 256]
    const points = [[x / 50, y / 50]]
    i += 5
    for (let k = 1; k < length; k += 1, i += 2) {
      x += bytes[i] - 128
      y += bytes[i + 1] - 128
      points.push([x / 50, y / 50])
    }
    strokes.push(points)
  }
  return strokes
}
const LAYERS = bailey.inks.map(unpack)
const BLACK = bailey.inks.findIndex(({ name }) => name === 'Black')
// The drawn part, without the bare paper around it, so it can sit in the middle of the page
const EDGES = LAYERS.flat(2).reduce(([a, b, c, d], [x, y]) => [Math.min(a, x), Math.min(b, y), Math.max(c, x), Math.max(d, y)], [Infinity, Infinity, 0, 0])

export const design = {
  name: 'bailey-in-the-grass',
  page: 'A3 landscape',
  pens: bailey.inks.map(({ name, color }) => ({ name, color, width: 0.25 })),
  params: {
    detail: { value: 1, min: 0.1, max: 1, step: 0.05, about: 'Share of the strokes to draw. The most important come first' },
    margin: { value: 30, min: 8, max: 80, about: 'Margin in mm. A bigger margin makes Bailey smaller' }
  },
  draw: ({ detail, margin }, page) => {
    const [x0, y0, x1, y1] = EDGES
    const scale = Math.min((page.width - margin * 2) / (x1 - x0), (page.height - margin * 2) / (y1 - y0))
    const [left, top] = [page.width / 2 - (x0 + x1) / 2 * scale, page.height / 2 - (y0 + y1) / 2 * scale]
    const drawing = LAYERS.flatMap((strokes, layer) => strokes.slice(0, Math.ceil(strokes.length * detail))
      .map((points) => makeLine(points.map(([x, y]) => ({ x: left + x * scale, y: top + y * scale })), { layer })))
    // The title and the signature, by hand
    const line = { y: page.height - 10, height: 4.5, weight: 0.15, layer: BLACK }
    return [
      ...drawing,
      ...handwrite('BAILEYS HAPPY PLACE', { ...line, x: 10, seed: 4 }),
      ...handwrite('MF 2027', { ...line, x: page.width - 10, align: 'right', seed: 9 })
    ]
  }
}
