import{u as i,j as n,M as a,S as o}from"./iframe-ZtFDN4C4.js";import"./preload-helper-Dp1pzeXC.js";const r=`import { clipPoints, pointInPolygon } from './clip.js'
import { boundsOf, circle, distance, makeLine } from './lines.js'

// Effects take lines (or a shape) and give back lines, so they can be chained.

// Fill a closed shape with parallel lines: the plotter's version of shading.
export const hatch = (polygon, { gap = 2, angle = 45, layer = 0 } = {}) => {
  if (!(gap > 0)) throw new Error('hatch gap must be greater than 0')
  const box = boundsOf(polygon)
  const cx = (box.minX + box.maxX) / 2
  const cy = (box.minY + box.maxY) / 2
  const reach = Math.hypot(box.maxX - box.minX, box.maxY - box.minY) / 2 + gap
  const cos = Math.cos((angle * Math.PI) / 180)
  const sin = Math.sin((angle * Math.PI) / 180)
  const lines = []
  const count = Math.ceil(reach / gap)
  for (let i = -count; i <= count; i += 1) {
    const offset = i * gap
    const a = { x: cx - cos * reach - sin * offset, y: cy - sin * reach + cos * offset }
    const b = { x: cx + cos * reach - sin * offset, y: cy + sin * reach + cos * offset }
    // Alternate direction, back and forth, like lesson 2.3
    const ends = i % 2 ? [b, a] : [a, b]
    for (const points of clipPoints(ends, polygon)) lines.push(makeLine(points, { layer }))
  }
  return lines
}

// Fill a closed shape with dots. \`shade\` is how dark it should be, from 0 (empty)
// to 1 (dots \`gap\` mm apart): either one number, or a function of { x, y }.
//
// Dots are dropped at random but never too close to another, which looks even
// without forming rows. Up to 0.5mm a dot is a tiny stroke, because some plotter
// software skips lines with no length. Larger dots are small circles.
//
// \`effort\` is how many places to try for each possible dot. Lower is quicker and looser.
export const stipple = (polygon, random, { gap = 1.5, shade = 1, dot = 0.3, layer = 0, effort = 12 } = {}) => {
  if (!(gap > 0)) throw new Error('stipple gap must be greater than 0')
  const box = boundsOf(polygon)
  const width = box.maxX - box.minX
  const height = box.maxY - box.minY
  const toneAt = typeof shade === 'function' ? shade : () => shade

  // Sort dots into gap-sized cells, so only nearby ones need measuring
  const cells = new Map()
  const cellAt = (column, row) => column * 100003 + row
  const tooClose = (cell, p, space) => {
    for (const other of cells.get(cell) ?? []) {
      if ((p.x - other.x) ** 2 + (p.y - other.y) ** 2 < space * space) return true
    }
    return false
  }
  const isClear = (p, space) => {
    const column = Math.floor(p.x / gap)
    const row = Math.floor(p.y / gap)
    const reach = Math.ceil(space / gap)
    // Most places are ruled out by a dot right beside them, so look there first
    if (tooClose(cellAt(column, row), p, space)) return false
    for (let i = column - reach; i <= column + reach; i += 1) {
      for (let j = row - reach; j <= row + reach; j += 1) {
        if (tooClose(cellAt(i, j), p, space)) return false
      }
    }
    return true
  }

  // The whole dot has to fit, not just its middle
  const fits = (p) => pointInPolygon(p, polygon) && (dot <= 0.5 ||
    circle(p.x, p.y, dot / 2, { segment: 1 }).points.every((edge) => pointInPolygon(edge, polygon)))

  const lines = []
  const tries = Math.ceil((width * height) / (gap * gap)) * effort
  for (let i = 0; i < tries; i += 1) {
    const p = { x: box.minX + random() * width, y: box.minY + random() * height }
    const tone = Math.min(1, toneAt(p))
    if (!(tone > 0.02)) continue
    // Half as dark means half as many dots, so the space grows by a square root
    if (!isClear(p, gap / Math.sqrt(tone)) || !fits(p)) continue
    const cell = cellAt(Math.floor(p.x / gap), Math.floor(p.y / gap))
    if (!cells.has(cell)) cells.set(cell, [])
    cells.get(cell).push(p)
    lines.push(dot > 0.5
      ? circle(p.x, p.y, dot / 2, { segment: 0.3, layer })
      : makeLine([{ x: p.x - dot / 2, y: p.y }, { x: p.x + dot / 2, y: p.y }], { layer }))
  }
  return lines
}

// Add points along a line so there is something to bend. Corners are kept.
export const resample = (lines, step = 1) => lines.map((line) => {
  const points = [line.points[0]]
  for (let i = 1; i < line.points.length; i += 1) {
    const a = line.points[i - 1]
    const b = line.points[i]
    const parts = Math.max(1, Math.ceil(distance(a, b) / step))
    for (let j = 1; j <= parts; j += 1) {
      const t = j / parts
      points.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
    }
  }
  return { ...line, points }
})

// Push points around with noise. Size is how big the bends are in mm.
export const wobble = (lines, noise, { amount = 2, size = 20, step = 1 } = {}) =>
  resample(lines, step).map((line) => ({
    ...line,
    points: line.points.map((p) => ({
      x: p.x + noise(p.x / size, p.y / size) * amount,
      y: p.y + noise(p.x / size + 71.3, p.y / size + 19.7) * amount
    }))
  }))

// Break lines into dashes, measuring along the line and around corners.
export const dash = (lines, { on = 3, off = 2 } = {}) => {
  if (!(on > 0 && off > 0)) throw new Error('dash on and off must be greater than 0')
  return lines.flatMap((line) => {
    const result = []
    let drawing = true
    let left = on
    let points = [line.points[0]]
    for (let i = 1; i < line.points.length; i += 1) {
      let from = line.points[i - 1]
      const to = line.points[i]
      let remaining = distance(from, to)
      while (remaining > left) {
        const t = left / remaining
        from = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t }
        remaining -= left
        if (drawing) result.push({ ...line, fill: false, points: [...points, from] })
        drawing = !drawing
        left = drawing ? on : off
        points = [from]
      }
      left -= remaining
      if (drawing && remaining > 0) points.push(to)
    }
    if (drawing && points.length > 1) result.push({ ...line, fill: false, points })
    return result
  })
}

// Round off corners by repeatedly cutting them (Chaikin's algorithm).
export const smooth = (lines, { times = 3 } = {}) => lines.map((line) => {
  let { points } = line
  const closed = points.length > 2 && distance(points[0], points[points.length - 1]) < 1e-6
  for (let n = 0; n < times; n += 1) {
    const next = closed ? [] : [points[0]]
    for (let i = 1; i < points.length; i += 1) {
      const a = points[i - 1]
      const b = points[i]
      next.push({ x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 })
      next.push({ x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 })
    }
    next.push(closed ? next[0] : points[points.length - 1])
    points = next
  }
  return { ...line, points }
})

// Swell (or, with a negative amount, pinch) everything around one spot.
export const bulge = (lines, { x, y, radius = 60, amount = 0.5, step = 1 }) =>
  resample(lines, step).map((line) => ({
    ...line,
    points: line.points.map((p) => {
      const d = distance(p, { x, y }) / radius
      if (d >= 1) return p
      const push = 1 + amount * (1 - d * d) ** 2
      return { x: x + (p.x - x) * push, y: y + (p.y - y) * push }
    })
  }))
`,l=`import roughjs from 'roughjs'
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
  if (!ROUGH_STYLES.includes(style)) throw new Error(\`Unknown rough style "\${style}". Use one of: \${ROUGH_STYLES.join(', ')}\`)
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
`;function s(e){const t={a:"a",h1:"h1",h2:"h2",p:"p",strong:"strong",...i(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Toolkit/3 Effects"}),`
`,n.jsx(t.h1,{id:"3-effects",children:"3 Effects"}),`
`,n.jsxs(t.p,{children:["Each function takes lines and returns new lines, so you can chain them. The ",n.jsx(t.strong,{children:"Effects"})," section shows each one in use."]}),`
`,n.jsx(t.h2,{id:"srclibeffectsjs",children:"src/lib/effects.js"}),`
`,n.jsx(o,{code:r,language:"js",dark:!0}),`
`,n.jsx(t.h2,{id:"srclibroughjs",children:"src/lib/rough.js"}),`
`,n.jsxs(t.p,{children:["Hand-drawn versions, made with ",n.jsx(t.a,{href:"https://roughjs.com",rel:"nofollow",children:"rough.js"}),"."]}),`
`,n.jsx(o,{code:l,language:"js",dark:!0})]})}function h(e={}){const{wrapper:t}={...i(),...e.components};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}export{h as default};
