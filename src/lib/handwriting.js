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
  '?': [0.56, '~0.02,0.78 0.2,1 0.46,0.92 0.52,0.7 0.3,0.46 0.27,0.26', '0.25,0.03 0.28,0.01'],
  '!': [0.14, '0.1,1.02 0.07,0.28', '0.05,0.03 0.08,0.01'],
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

// Lay out the words in mm. Each stroke is `{ points, curved }`
const layout = (text, { x, y, height, align, slant, random }) => {
  const vary = (amount) => (random() * 2 - 1) * amount
  const strokes = []
  let along = 0
  for (const letter of text.toUpperCase()) {
    if (letter === ' ') { along += 0.55 + vary(0.05); continue }
    if (!LETTERS[letter]) continue
    const [width, ...parts] = LETTERS[letter]
    const [size, lift, tilt, wide] = [1 + vary(0.05), vary(0.035), vary(0.035), 1 + vary(0.06)]
    for (const part of parts) {
      const curved = part[0] === '~'
      const loose = part.replace('~', '').split(' ').map((pair) => pair.split(',').map((n) => Number(n) + vary(0.016)))
      strokes.push({
        curved,
        points: (curved ? curve(loose) : loose).map(([u, v]) => {
          const up = v * size + lift + u * tilt
          return { x: along + u * wide + up * (slant + tilt), y: -up }
        })
      })
    }
    along += width * wide + 0.24 + vary(0.03)
  }
  const [low, high] = strokes.flatMap(({ points }) => points).reduce(([a, b], p) => [Math.min(a, p.x), Math.max(b, p.x)], [Infinity, -Infinity])
  const start = align === 'right' ? x - high * height : x - low * height
  return strokes.map(({ points, curved }) => ({ curved, points: points.map((p) => ({ x: start + p.x * height, y: y + p.y * height })) }))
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
  const strokes = layout(text, { x, y, height, align, slant, random: createRandom(seed) })
  const passes = weight > 0 ? [-weight / 2, weight / 2] : [0]
  return strokes.flatMap(({ points }) => passes.map((shift) => makeLine(points.map((p) => ({ x: p.x + shift, y: p.y + shift * 0.4 })), { layer })))
}

// A blade along a path, from its root to its tip: a few lines that start side by side and meet
const blade = (path, width, layers) => layers.map((layer, i) => {
  const side = layers.length > 1 ? i / (layers.length - 1) - 0.5 : 0
  // The lines at the sides stop a little before the tip
  const end = path.length - (side === 0 ? 0 : Math.floor(path.length * 0.12))
  return makeLine(path.slice(0, end).map((p, k) => {
    const [a, b] = [path[Math.max(0, k - 1)], path[Math.min(path.length - 1, k + 1)]]
    const long = Math.hypot(b.x - a.x, b.y - a.y) || 1
    // Narrow where it leaves the ground, widest soon after, and then to a point
    const t = k / (path.length - 1)
    const spread = side * width * Math.min(1, 0.55 + t * 2.5) * (1 - t) ** 0.7
    return { x: p.x - ((b.y - a.y) / long) * spread, y: p.y + ((b.x - a.x) / long) * spread }
  }), { layer })
})

/**
 * Write words in blades of grass. Each stroke of a letter is a blade that tapers to a point, and
 * short blades grow round its foot. The letters are the same as in `handwrite`.
 *
 * @param {string} text the words
 * @param {object} options x, y, height, align, slant and seed, as in `handwrite`
 * @param {number[]} options.layers the pens for dark, middle and light green
 * @param {number} options.width width of a blade in mm. The usual is a tenth of the height
 * @param {number} options.tufts how much grass grows round the letters. 0 is none
 */
export const growLetters = (text, { x = 0, y = 0, height = 8, align = 'left', slant = 0.1, seed = 1, layers = [0, 0, 0], width = height * 0.1, tufts = 1 } = {}) => {
  const random = createRandom(seed)
  const [dark, middle, light] = layers
  const lines = []
  // A blade that leaves a point in some direction, and bends as it goes
  const sprout = (from, way, long, bend, pens, wide) => {
    const path = [from]
    for (let k = 1; k <= 7; k += 1) {
      const turn = way + bend * (k / 7) ** 1.4
      const last = path[k - 1]
      path.push({ x: last.x + Math.cos(turn) * long / 7, y: last.y + Math.sin(turn) * long / 7 })
    }
    lines.push(...blade(path, wide, pens))
  }
  for (const { points, curved } of layout(text, { x, y, height, align, slant, random })) {
    // Straight strokes are a blade for each side, and long curves are two blades that overlap
    const half = Math.floor(points.length / 2)
    const pieces = !curved ? points.slice(1).map((b, i) => [points[i], b]) : points.length > 28 ? [points.slice(0, half + 2), points.slice(half - 1)] : [points]
    for (const piece of pieces) {
      // Grass grows upwards, so the root is the lower end
      const path = piece[0].y >= piece[piece.length - 1].y ? piece : [...piece].reverse()
      const [root, tip] = [path[0], path[path.length - 1]]
      const [dx, dy] = [tip.x - root.x, tip.y - root.y]
      const long = Math.hypot(dx, dy)
      let blades = path
      if (!curved) {
        // A little bow, and a tip that grows past the end of the letter
        const [bow, past] = [(random() * 2 - 1) * 0.055, 1 + Math.min(0.14, 0.5 / long + random() * 0.07)]
        blades = Array.from({ length: 10 }, (_, k) => {
          const t = (k / 9) * past
          const off = Math.sin(Math.min(1, t) * Math.PI) * bow + Math.max(0, t - 0.8) * bow * 2
          return { x: root.x + dx * t - dy * off, y: root.y + dy * t + dx * off }
        })
      }
      lines.push(...blade(blades, width * (0.85 + random() * 0.3), [[dark, dark, middle], [middle, dark, dark], [middle, dark, middle], [dark, middle, middle]][Math.floor(random() * 4)]))
      const up = Math.atan2(dy, dx)
      // Now and then a thin blade splits off
      if (long > height * 0.4 && random() < 0.55 * tufts) {
        const from = blades[2 + Math.floor(random() * Math.min(4, blades.length - 3))]
        const side = random() < 0.5 ? 1 : -1
        sprout(from, up + side * (0.25 + random() * 0.2), height * (0.2 + random() * 0.16), side * 0.5, [random() < 0.5 ? middle : light], 0)
      }
      // Short grass round the foot of the letter
      if (root.y > y - height * 0.15) {
        for (let k = Math.round((1 + random() * 2.4) * tufts); k > 0; k -= 1) {
          const lean = (random() * 2 - 1) * 0.75
          sprout({ x: root.x + (random() * 2 - 1) * height * 0.09, y: root.y + random() * height * 0.03 }, -Math.PI / 2 + lean, height * (0.16 + random() * 0.2), lean * 0.6, [random() < 0.4 ? middle : light], 0)
        }
      }
    }
  }
  return lines
}
