import { clipPoints } from './clip.js'
import { boundsOf, makeLine } from './lines.js'

// Shading the way an engraver does it: strokes start and stop so that dark areas get
// more of them, instead of filling a shape evenly.

const GOLDEN = 0.618034

const stepsAlong = (a, b, step) => {
  const count = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / step))
  return Array.from({ length: count + 1 }, (_, i) => ({ x: a.x + ((b.x - a.x) * i) / count, y: a.y + ((b.y - a.y) * i) / count }))
}

// Hatch a closed shape by tone. `tone({ x, y })` is how dark a spot is, from 0 to 1.
// Each angle covers its own part of the scale, so shadows are crossed and lights are not.
export const toneHatch = (polygon, tone, {
  gap = 0.7, layer = 0, step = 0.6, shortest = 0.8, bend,
  passes = [{ angle: 45, from: 0.15, to: 0.6 }, { angle: 120, from: 0.55, to: 0.95 }]
} = {}) => {
  const box = boundsOf(polygon)
  const [cx, cy] = [(box.minX + box.maxX) / 2, (box.minY + box.maxY) / 2]
  const reach = Math.hypot(box.maxX - box.minX, box.maxY - box.minY) / 2 + gap
  const lines = []
  for (const { angle, from, to } of passes) {
    const [cos, sin] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)]
    const count = Math.ceil(reach / gap)
    for (let i = -count; i <= count; i += 1) {
      // Neighbouring strokes give up at different tones, which makes a smooth fade
      const limit = from + (to - from) * ((((i * GOLDEN) % 1) + 1) % 1)
      const at = (along) => {
        const side = i * gap + (bend ? bend(along / reach, i * gap) : 0)
        return { x: cx + cos * along - sin * side, y: cy + sin * along + cos * side }
      }
      // A straight stroke is clipped in one go, and only then cut into steps. That is much faster.
      const all = bend ? [] : [at(-reach), at(reach)]
      if (bend) for (let along = -reach; along <= reach; along += step) all.push(at(along))
      for (const clipped of clipPoints(all, polygon)) {
        const piece = bend ? clipped : stepsAlong(clipped[0], clipped.at(-1), step)
        let run = []
        const finish = () => {
          if (run.length > 1 && Math.hypot(run[0].x - run.at(-1).x, run[0].y - run.at(-1).y) >= shortest) lines.push(makeLine(run, { layer }))
          run = []
        }
        for (const p of piece) {
          if (tone(p) > limit) run.push(p)
          else finish()
        }
        finish()
      }
    }
  }
  return lines
}

// Lines of equal height through a field, like those on a hiking map (marching squares).
// `field(x, y)` gives the height. Points are `cell` mm apart. Where the field is NaN, nothing is drawn.
export const contours = (field, { x, y, width, height }, levels, { cell = 1, layer = 0 } = {}) => {
  const columns = Math.ceil(width / cell)
  const rows = Math.ceil(height / cell)
  const [dx, dy] = [width / columns, height / rows]
  const values = new Float64Array((columns + 1) * (rows + 1))
  for (let j = 0; j <= rows; j += 1) for (let i = 0; i <= columns; i += 1) values[j * (columns + 1) + i] = field(x + i * dx, y + j * dy)
  const at = (i, j) => values[j * (columns + 1) + i]
  const sorted = [...levels].sort((a, b) => a - b)
  const links = sorted.map(() => new Map())

  // Each grid edge has a number, and every crossing joins two of them
  const across = (i, j) => (j * (columns + 1) + i) * 2
  const down = (i, j) => across(i, j) + 1
  for (let j = 0; j < rows; j += 1) {
    for (let i = 0; i < columns; i += 1) {
      const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]
      if (!Number.isFinite(a + b + c + d)) continue
      const [low, high] = [Math.min(a, b, c, d), Math.max(a, b, c, d)]
      for (let n = sorted.findIndex((level) => level > low); n >= 0 && n < sorted.length && sorted[n] <= high; n += 1) {
        const level = sorted[n]
        const hits = []
        if ((a < level) !== (b < level)) hits.push(across(i, j))
        if ((b < level) !== (c < level)) hits.push(down(i + 1, j))
        if ((d < level) !== (c < level)) hits.push(across(i, j + 1))
        if ((a < level) !== (d < level)) hits.push(down(i, j))
        for (let k = 0; k + 1 < hits.length; k += 2) {
          for (const [m, o] of [[hits[k], hits[k + 1]], [hits[k + 1], hits[k]]]) {
            if (!links[n].has(m)) links[n].set(m, [])
            links[n].get(m).push(o)
          }
        }
      }
    }
  }

  const lines = []
  links.forEach((joined, n) => {
    const place = (edge) => {
      const node = edge >> 1
      const [i, j] = [node % (columns + 1), Math.floor(node / (columns + 1))]
      const [p, q] = [at(i, j), edge & 1 ? at(i, j + 1) : at(i + 1, j)]
      const t = (sorted[n] - p) / (q - p)
      return edge & 1 ? { x: x + i * dx, y: y + (j + t) * dy } : { x: x + (i + t) * dx, y: y + j * dy }
    }
    const used = new Set()
    const walk = (start) => {
      const path = [start]
      used.add(start)
      for (let here = start; ;) {
        const next = joined.get(here).find((edge) => !used.has(edge))
        if (next === undefined) {
          if (path.length > 2 && joined.get(here).includes(start)) path.push(start)
          break
        }
        used.add(next)
        path.push(next)
        here = next
      }
      if (path.length > 1) lines.push(makeLine(path.map(place), { layer }))
    }
    // Open lines first, from their ends, then the closed loops
    for (const [edge, ends] of joined) if (ends.length === 1 && !used.has(edge)) walk(edge)
    for (const edge of joined.keys()) if (!used.has(edge)) walk(edge)
  })
  return lines
}

// A smooth curve through a few points
export const curve = (points, { closed = false, steps = 8 } = {}) => {
  const n = points.length
  const get = (i) => points[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))]
  const result = []
  for (let i = 0; i < (closed ? n : n - 1); i += 1) {
    const [a, b, c, d] = [get(i - 1), get(i), get(i + 1), get(i + 2)]
    for (let k = 0; k < steps; k += 1) {
      const t = k / steps
      const mix = (axis) => 0.5 * (2 * b[axis] + (c[axis] - a[axis]) * t + (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * t * t + (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * t ** 3)
      result.push({ x: mix('x'), y: mix('y') })
    }
  }
  result.push(closed ? { ...result[0] } : { ...points[n - 1] })
  return result
}
