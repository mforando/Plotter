import { makeLine } from './lines.js'
import { createRandom } from './random.js'

// Capital letters and numbers, each drawn with a few pen strokes, as by hand.
//
// A letter is 1 high, with y going up from the line it stands on. It has its width, then its
// strokes. A stroke that starts with '~' is a curve through its points; the others are straight.
const LETTERS = {
  A: [0.74, '0,0 0.36,1 0.72,-0.02', '0.13,0.34 0.62,0.37'],
  B: [0.62, '0.06,1 0.04,0', '~0,0.96 0.32,1.01 0.5,0.8 0.36,0.58 0.08,0.53', '~0.08,0.53 0.42,0.52 0.61,0.28 0.42,0.03 0,0'],
  C: [0.68, '~0.64,0.82 0.44,1 0.16,0.86 0.02,0.48 0.14,0.1 0.42,-0.02 0.66,0.16'],
  D: [0.7, '0.06,1 0.05,0', '~0,0.98 0.36,0.94 0.67,0.54 0.42,0.08 0,0'],
  E: [0.56, '0.06,1 0.04,0 0.54,0.03', '0.05,0.98 0.55,1.01', '0.05,0.53 0.44,0.55'],
  F: [0.54, '0.06,1 0.03,-0.02', '0.05,0.98 0.56,1.02', '0.05,0.52 0.43,0.55'],
  G: [0.72, '~0.64,0.84 0.42,1 0.14,0.84 0.02,0.46 0.16,0.08 0.44,0 0.66,0.16 0.67,0.42', '0.4,0.43 0.74,0.44'],
  H: [0.68, '0.05,1 0.03,0', '0.63,1.02 0.62,-0.02', '0.04,0.5 0.63,0.54'],
  I: [0.14, '0.08,1 0.06,0'],
  J: [0.5, '~0.44,1 0.45,0.5 0.4,0.12 0.2,-0.02 0.02,0.16'],
  K: [0.64, '0.06,1 0.04,0', '0.58,1 0.06,0.44', '0.2,0.58 0.64,-0.02'],
  L: [0.52, '0.06,1 0.04,0.01 0.52,0.04'],
  M: [0.86, '0,0 0.1,1 0.42,0.26 0.74,1.02 0.84,-0.02'],
  N: [0.7, '0.04,0 0.06,1 0.62,0.02 0.65,1.02'],
  O: [0.76, '~0.4,1 0.12,0.86 0.02,0.46 0.16,0.08 0.42,-0.01 0.68,0.2 0.72,0.6 0.58,0.92 0.36,1.01'],
  P: [0.58, '0.06,1 0.04,-0.03', '~0,0.96 0.36,1.02 0.57,0.76 0.4,0.5 0.06,0.45'],
  Q: [0.78, '~0.4,1 0.12,0.86 0.02,0.46 0.16,0.08 0.42,-0.01 0.68,0.2 0.72,0.6 0.58,0.92 0.36,1.01', '0.48,0.26 0.8,-0.08'],
  R: [0.62, '0.06,1 0.04,0', '~0,0.96 0.36,1.02 0.55,0.77 0.38,0.53 0.06,0.48', '0.26,0.5 0.63,-0.02'],
  S: [0.56, '~0.52,0.86 0.32,1.01 0.08,0.86 0.12,0.62 0.36,0.48 0.52,0.26 0.36,0.02 0.12,0.01 0,0.16'],
  T: [0.64, '0.34,1 0.32,-0.02', '0,0.97 0.66,1.02'],
  U: [0.68, '~0.05,1 0.04,0.5 0.1,0.12 0.32,-0.02 0.56,0.14 0.63,0.5 0.64,1.02'],
  V: [0.68, '0,1 0.32,0 0.68,1.03'],
  W: [0.96, '0,1 0.22,0 0.47,0.76 0.7,0 0.96,1.03'],
  X: [0.64, '0.04,1 0.62,-0.02', '0.6,1.02 0,0'],
  Y: [0.66, '0,1 0.33,0.5', '0.68,1.03 0.33,0.5 0.29,-0.03'],
  Z: [0.62, '0.03,0.97 0.58,1 0,0.02 0.62,0.03'],
  0: [0.62, '~0.34,1 0.1,0.84 0.02,0.46 0.12,0.1 0.32,-0.01 0.54,0.18 0.59,0.58 0.48,0.9 0.3,1.01'],
  1: [0.28, '0,0.78 0.2,1 0.19,0'],
  2: [0.6, '~0.04,0.76 0.2,0.99 0.46,0.92 0.52,0.66 0.32,0.34 0.02,0.02', '0.02,0.02 0.6,0.04'],
  3: [0.56, '~0.04,0.88 0.28,1.01 0.49,0.8 0.36,0.58 0.18,0.53', '~0.18,0.53 0.44,0.48 0.54,0.24 0.32,-0.01 0.02,0.12'],
  4: [0.62, '0.4,1 0.02,0.34 0.62,0.36', '0.46,0.64 0.44,-0.03'],
  5: [0.56, '0.5,1 0.1,0.97 0.07,0.58', '~0.07,0.58 0.34,0.64 0.54,0.36 0.38,0.03 0.02,0.06'],
  6: [0.56, '~0.46,1 0.18,0.72 0.03,0.32 0.2,0 0.46,0.1 0.5,0.4 0.28,0.54 0.06,0.34'],
  7: [0.58, '0,0.97 0.57,1 0.2,-0.03'],
  8: [0.56, '~0.46,0.84 0.26,1 0.07,0.82 0.24,0.56 0.48,0.3 0.32,0 0.06,0.14 0.14,0.42 0.42,0.64 0.47,0.86'],
  9: [0.56, '~0.5,0.72 0.3,0.46 0.06,0.62 0.14,0.92 0.38,0.98 0.51,0.74 0.46,0.3 0.32,-0.03'],
  '-': [0.42, '0.04,0.46 0.4,0.48'],
  '.': [0.12, '0.05,0.02 0.08,0'],
  "'": [0.12, '0.1,1.04 0.05,0.82']
}

const curve = (points) => {
  const at = (i) => points[Math.max(0, Math.min(points.length - 1, i))]
  const out = [points[0]]
  for (let i = 0; i < points.length - 1; i += 1) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    for (let t = 1 / 8; t <= 1; t += 1 / 8) {
      out.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3)))
    }
  }
  return out
}

/**
 * Write words by hand, in capitals. No two letters come out quite the same.
 *
 * @param {string} text the words. Letters it does not know are left out
 * @param {object} options
 * @param {number} options.x where the words start or, with align 'right', where they end
 * @param {number} options.y the line the letters stand on
 * @param {number} options.height height of the letters in mm
 * @param {number} options.weight how far apart the two passes of the pen are, in mm. 0 is one pass
 */
export const handwrite = (text, { x = 0, y = 0, height = 8, align = 'left', slant = 0.12, weight = 0.2, seed = 1, layer = 0 } = {}) => {
  const random = createRandom(seed)
  const vary = (amount) => (random() * 2 - 1) * amount
  const strokes = []
  let along = 0
  for (const letter of text.toUpperCase()) {
    if (letter === ' ') { along += 0.55 + vary(0.05); continue }
    if (!LETTERS[letter]) continue
    const [width, ...parts] = LETTERS[letter]
    const [size, lift, tilt, wide] = [1 + vary(0.05), vary(0.035), vary(0.035), 1 + vary(0.06)]
    for (const part of parts) {
      const loose = part.replace('~', '').split(' ').map((pair) => pair.split(',').map((n) => Number(n) + vary(0.016)))
      strokes.push((part[0] === '~' ? curve(loose) : loose).map(([u, v]) => {
        const up = v * size + lift + u * tilt
        return { x: along + u * wide + up * (slant + tilt), y: -up }
      }))
    }
    along += width * wide + 0.24 + vary(0.03)
  }
  const [low, high] = strokes.flat().reduce(([a, b], p) => [Math.min(a, p.x), Math.max(b, p.x)], [Infinity, -Infinity])
  const start = align === 'right' ? x - high * height : x - low * height
  const passes = weight > 0 ? [-weight / 2, weight / 2] : [0]
  return strokes.flatMap((points) => passes.map((shift) => makeLine(points.map((p) => ({ x: start + p.x * height + shift, y: y + p.y * height + shift * 0.4 })), { layer })))
}
