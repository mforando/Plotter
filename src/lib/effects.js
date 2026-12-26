import { clipPoints, pointInPolygon } from './clip.js'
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

// Fill a closed shape with dots. `shade` is how dark it should be, from 0 (empty)
// to 1 (dots `gap` mm apart): either one number, or a function of { x, y }.
//
// Dots are dropped at random but never too close to another, which looks even
// without forming rows. Up to 0.5mm a dot is a tiny stroke, because some plotter
// software skips lines with no length. Larger dots are small circles.
//
// `effort` is how many places to try for each possible dot. Lower is quicker and looser.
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
