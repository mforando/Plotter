import bailey from '../assets/portraits/bailey.js'
import paint from '../assets/portraits/bailey-wash.js'
import { growLetters, makeLine } from '../lib/index.js'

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
const GREENS = ['Deep green', 'Grass green', 'Light green'].map((green) => bailey.inks.findIndex(({ name }) => name === green))
// The heart with Bailey in it goes in the middle of the page. The grass she kicks up flies past this
const place = (margin, page) => {
  const [x0, y0, x1, y1] = bailey.frame
  const scale = Math.min((page.width - margin * 2) / (x1 - x0), (page.height - margin * 2) / (y1 - y0))
  return { scale, left: page.width / 2 - (x0 + x1) / 2 * scale, top: page.height / 2 - (y0 + y1) / 2 * scale }
}

export const design = {
  name: 'bailey-in-the-grass',
  page: 'A3 landscape',
  pens: bailey.inks.map(({ name, color, width }) => ({ name, color, width })),
  params: {
    detail: { value: 1, min: 0.1, max: 1, step: 0.05, about: 'Share of the strokes to draw. The most important come first' },
    margin: { value: 30, min: 8, max: 80, about: 'Margin in mm. A bigger margin makes Bailey smaller' }
  },
  // Watercolour to lay over the ink by hand. It is only a preview: the plotter does not draw it
  wash: ({ margin }, page) => {
    const { scale, left, top } = place(margin, page)
    return { src: paint, x: left, y: top, width: bailey.width * scale, height: bailey.height * scale }
  },
  draw: ({ detail, margin }, page) => {
    const { scale, left, top } = place(margin, page)
    const drawing = LAYERS.flatMap((strokes, layer) => strokes.slice(0, Math.ceil(strokes.length * detail))
      .map((points) => makeLine(points.map(([x, y]) => ({ x: left + x * scale, y: top + y * scale })), { layer })))
    // The title and the signature, grown from the same grass
    const line = { y: page.height - 10.5, height: 5, layers: GREENS }
    return [
      ...drawing,
      ...growLetters("BAILEY'S HAPPY PLACE", { ...line, x: 11, seed: 4 }),
      ...growLetters('MF 2027', { ...line, x: page.width - 11, align: 'right', seed: 9 })
    ]
  }
}
