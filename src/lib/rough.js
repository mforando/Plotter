import roughjs from 'roughjs'
import { distance, makeLine } from './lines.js'

// Hand-drawn versions of the effects, made with rough.js (https://roughjs.com).
//
// rough.js normally draws on a screen. Here it only works out the shapes, and the
// curves it returns are turned into ordinary lines, so they can be clipped, hidden,
// sorted and plotted like everything else.

const generator = roughjs.generator()

// rough.js rounds some positions to whole numbers. Working in tenths of a
// millimetre keeps that rounding too small to see.
const UNITS = 10

// Its dot fill uses Math.random() even when given a seed, so lend it a seeded one
// for the moment it needs it. Without this you could not plot the same dots twice.
const withRandom = (random, make) => {
  const original = Math.random
  Math.random = random
  try {
    return make()
  } finally {
    Math.random = original
  }
}

const optionsFor = (random, { roughness = 1, bowing = 1, double = true }) => ({
  seed: 1 + Math.floor(random() * 2 ** 30),
  roughness,
  bowing,
  // How far a line may stray at roughness 1: half a millimetre
  maxRandomnessOffset: 0.5 * UNITS,
  strokeWidth: 0.3 * UNITS,
  disableMultiStroke: !double,
  disableMultiStrokeFill: !double
})

const toUnits = (points) => points.map((p) => [p.x * UNITS, p.y * UNITS])

// Follow the moves and curves of a rough.js drawing and collect the points
const toPaths = (sets) => {
  const paths = []
  for (const { ops } of sets) {
    let points = null
    for (const { op, data } of ops) {
      const n = data.map((value) => value / UNITS)
      if (op === 'move') {
        points = [{ x: n[0], y: n[1] }]
        paths.push(points)
      } else if (op === 'lineTo') {
        points.push({ x: n[0], y: n[1] })
      } else {
        const a = points[points.length - 1]
        const [b, c, d] = [{ x: n[0], y: n[1] }, { x: n[2], y: n[3] }, { x: n[4], y: n[5] }]
        const steps = Math.min(60, Math.max(2, Math.ceil((distance(a, b) + distance(b, c) + distance(c, d)) / 1.5)))
        for (let i = 1; i <= steps; i += 1) {
          const t = i / steps
          const s = 1 - t
          const mix = (key) => s ** 3 * a[key] + 3 * s * s * t * b[key] + 3 * s * t * t * c[key] + t ** 3 * d[key]
          points.push({ x: mix('x'), y: mix('y') })
        }
      }
    }
  }
  return paths.filter((points) => points.length > 1)
}

// Curves are made of many short pieces. Sketching each piece would look hairy, so
// keep a point every few millimetres and let rough.js draw a curve through them.
const isCurve = (points) => {
  let length = 0
  for (let i = 1; i < points.length; i += 1) length += distance(points[i - 1], points[i])
  return points.length > 8 && length / (points.length - 1) < 4
}
const thin = (points, spacing) => {
  const kept = [points[0]]
  for (const p of points.slice(1, -1)) if (distance(p, kept[kept.length - 1]) >= spacing) kept.push(p)
  if (kept.length > 1 && distance(points[points.length - 1], kept[kept.length - 1]) < spacing / 2) kept.pop()
  return [...kept, points[points.length - 1]]
}

// Redraw lines as if by hand. Works on any lines, straight or curved.
export const roughLines = (lines, random, { spacing = 6, ...options } = {}) => lines.flatMap((line) => {
  const settings = optionsFor(random, options)
  const { sets } = isCurve(line.points)
    ? generator.curve(toUnits(thin(line.points, spacing)), settings)
    : generator.linearPath(toUnits(line.points), settings)
  return toPaths(sets).map((points) => makeLine(points, { layer: line.layer }))
})

export const ROUGH_STYLES = ['hachure', 'cross-hatch', 'zigzag', 'zigzag-line', 'dashed', 'dots']

// Fill a closed shape in one of the rough.js styles
export const roughHatch = (polygon, random, {
  style = 'hachure', gap = 2, angle = 45, dot = 0.4, dash = 3, layer = 0, ...options
} = {}) => {
  if (!ROUGH_STYLES.includes(style)) throw new Error(`Unknown rough style "${style}". Use one of: ${ROUGH_STYLES.join(', ')}`)
  if (!(gap > 0)) throw new Error('hatch gap must be greater than 0')
  const dots = style === 'dots'
  const { sets } = withRandom(random, () => generator.polygon(toUnits(polygon), {
    ...optionsFor(random, dots ? { ...options, double: false } : options),
    fill: 'ink',
    fillStyle: style,
    fillWeight: (dots ? dot : 0.3) * UNITS,
    hachureGap: gap * UNITS,
    // rough.js counts angles the other way round from hatch()
    hachureAngle: 90 - angle,
    dashOffset: dash * UNITS,
    dashGap: (dash / 2) * UNITS,
    zigzagOffset: gap * UNITS,
    // Zigzags keep their corners, so the pen can draw them without lifting
    preserveVertices: style === 'zigzag'
  }))
  const paths = toPaths(sets.filter((set) => set.type === 'fillSketch'))
  if (!dots || dot > 0.5) return paths.map((points) => makeLine(points, { layer }))
  // A tiny scribbled circle would only make a blot. One short stroke is a cleaner dot.
  return paths.map((points) => {
    const x = points.reduce((sum, p) => sum + p.x, 0) / points.length
    const y = points.reduce((sum, p) => sum + p.y, 0) / points.length
    return makeLine([{ x: x - dot / 2, y }, { x: x + dot / 2, y }], { layer })
  })
}
