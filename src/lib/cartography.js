import { hatch } from './effects.js'
import { curve } from './engrave.js'
import { circle, makeLine, rect } from './lines.js'
import { rosette } from './quilt.js'

// The furniture of an old printed map: a border marked in degrees, a title panel,
// a compass and a scale bar. Shapes come back with labels to be written as real text.

const TURN = Math.PI * 2
const METRES_PER_DEGREE = 111320

// A border outside `frame`, black and white by turns, with latitude and longitude.
// `map.settings` says where the middle of the map is, and its scale.
export const degreeBorder = ({ settings }, { frame, scale }, { layer = 0, color = '#111111', step = 30 } = {}) => {
  const lines = []
  const labels = []
  const [near, far] = [1.1, 3.1].map((n) => n * scale)
  const grow = (by) => rect(frame.x - by, frame.y - by, frame.width + by * 2, frame.height + by * 2, { layer })
  lines.push(grow(near), grow(far), grow(far + 0.8 * scale))
  // Millimetres on paper for one second of arc
  const upright = (METRES_PER_DEGREE / 3600 / settings.scale) * 1000 * scale
  const sideways = upright * Math.cos((settings.lat * Math.PI) / 180)
  const text = (seconds, letters) => {
    const total = Math.round(Math.abs(seconds))
    const [d, m, s] = [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
    return `${d}°${String(m).padStart(2, '0')}′${s ? `${String(s).padStart(2, '0')}″` : ''}${letters}`
  }
  const run = (middle, size, long, toPoint, letters, turn) => {
    const first = Math.floor((middle - long / 2 / size) / step)
    for (let n = first; n * step < middle + long / 2 / size; n += 1) {
      const [from, to] = [n, n + 1].map((k) => Math.max(0, Math.min(long, long / 2 + (k * step - middle) * size)))
      if (to <= from) continue
      for (const side of [0, 1]) {
        const at = (along, out) => toPoint(along, side, out)
        if (n % 2) {
          const box = [at(from, near), at(to, near), at(to, far), at(from, far), at(from, near)]
          lines.push(makeLine(box, { layer }), ...hatch(box, { gap: 0.32, angle: turn ? 0 : 90, layer }))
        }
        const whole = n * step % 60 === 0
        if (whole && from > 9 * scale && from < long - 9 * scale) {
          const spot = at(from, far + 3.2 * scale)
          labels.push({ ...spot, text: text(n * step, letters), size: 2.4 * scale, color, angle: turn ? (side ? 90 : -90) : 0, kind: 'degree' })
        }
      }
    }
  }
  run(settings.lon * 3600, sideways, frame.width, (along, side, out) => ({ x: frame.x + along, y: side ? frame.y + frame.height + out : frame.y - out }), settings.lon < 0 ? 'W' : 'E', false)
  // Latitude grows up the page, so measure it downwards as a negative
  run(-settings.lat * 3600, upright, frame.height, (along, side, out) => ({ x: side ? frame.x + frame.width + out : frame.x - out, y: frame.y + along }), 'N', true)
  return { lines, labels }
}

// A compass with eight points, each folded down the middle
export const compass = (x, y, size, { layer = 0, color = '#111111' } = {}) => {
  const lines = [circle(x, y, size * 0.62, { layer }), circle(x, y, size * 0.57, { layer })]
  for (let i = 0; i < 72; i += 1) {
    const [c, s] = [Math.cos((i / 72) * TURN), Math.sin((i / 72) * TURN)]
    const inner = i % 6 ? 0.595 : 0.57
    lines.push(makeLine([{ x: x + c * size * inner, y: y + s * size * inner }, { x: x + c * size * 0.62, y: y + s * size * 0.62 }], { layer }))
  }
  for (const [from, reach, waist] of [[1, 0.55, 0.16], [0, 1, 0.2]]) {
    for (let i = 0; i < 4; i += 1) {
      const angle = (i * 2 + from) * (TURN / 8) - TURN / 4
      const long = i === 0 && from === 0 ? reach * 1.12 : reach
      const at = (a, r) => ({ x: x + Math.cos(a) * r * size, y: y + Math.sin(a) * r * size })
      const [tip, left, right] = [at(angle, long), at(angle - TURN / 8, waist), at(angle + TURN / 8, waist)]
      lines.push(makeLine([{ x, y }, left, tip, right, { x, y }], { layer, fill: true }), makeLine([{ x, y }, tip], { layer }))
      lines.push(...hatch([{ x, y }, tip, right, { x, y }], { gap: 0.34, angle: (angle * 360) / TURN + 45, layer }))
    }
  }
  return { lines, labels: [{ x, y: y - size * 1.32, text: 'N', size: size * 0.36, color, angle: 0, kind: 'compass' }] }
}

// Miles, black and white by turns
export const scaleBar = (x, y, mapScale, { layer = 0, color = '#111111', scale = 1, miles = 1 } = {}) => {
  const lines = []
  const labels = []
  const quarter = (1609.34 / 4 / mapScale) * 1000 * scale
  const count = miles * 4
  const left = x - (quarter * count) / 2
  for (let i = 0; i < count; i += 1) {
    for (const row of [0, 1]) {
      const box = rect(left + i * quarter, y + row * 0.9 * scale, quarter, 0.9 * scale, { layer })
      lines.push(box)
      if ((i + row) % 2) lines.push(...hatch(box.points, { gap: 0.3, angle: 0, layer }))
    }
  }
  for (const [i, text] of [[0, '0'], [count / 2, `${miles / 2 === 0.5 ? '½' : miles / 2}`], [count, `${miles} mile${miles === 1 ? '' : 's'}`]]) {
    labels.push({ x: left + i * quarter, y: y + 3.9 * scale, text, size: 2.2 * scale, color, angle: 0, kind: 'scale' })
  }
  return { lines, labels }
}

// Tulips and leaves on a curling stem, as on Pennsylvania Dutch birth certificates.
// `side` is 1 to curl right, -1 to curl left.
export const tulipSpray = (x, y, size, side, { layer = 0 } = {}) => {
  const at = ([u, v]) => ({ x: x + u * size * side, y: y - v * size })
  const lines = []
  const shape = (points, gap, angle) => {
    const ring = curve(points.map(at), { closed: true, steps: 5 })
    lines.push(makeLine(ring, { layer, fill: true }))
    if (gap) lines.push(...hatch(ring, { gap, angle: angle * side, layer }))
  }
  lines.push(makeLine(curve([[0, 0], [0.25, 0.02], [0.52, 0.16], [0.68, 0.42], [0.62, 0.7]].map(at)), { layer }))
  lines.push(makeLine(curve([[0.25, 0.02], [0.42, -0.1], [0.66, -0.1], [0.86, 0.05]].map(at)), { layer }))
  const tulip = (u, v, lean, s) => {
    const turn = ([a, b]) => [u + (a * Math.cos(lean) - b * Math.sin(lean)) * s, v + (a * Math.sin(lean) + b * Math.cos(lean)) * s]
    shape([[0, 0], [0.13, 0.12], [0.2, 0.4], [0.08, 0.26], [0, 0.44], [-0.08, 0.26], [-0.2, 0.4], [-0.13, 0.12]].map(turn))
    shape([[0, 0.02], [0.05, 0.14], [0, 0.36], [-0.05, 0.14]].map(turn), 0.34, 60)
  }
  tulip(0.62, 0.7, 0.12, 0.95)
  tulip(0.86, 0.05, -0.95, 0.8)
  shape([[0.5, 0.15], [0.38, 0.32], [0.4, 0.52], [0.5, 0.36]], 0.42, 30)
  shape([[0.66, 0.38], [0.84, 0.4], [0.96, 0.56], [0.78, 0.52]], 0.42, 120)
  shape([[0.42, -0.08], [0.5, -0.24], [0.68, -0.3], [0.58, -0.16]], 0.42, 45)
  for (const [u, v] of [[0.26, 0.16], [0.33, 0.24], [0.2, 0.09]]) {
    const p = at([u, v])
    lines.push(circle(p.x, p.y, size * 0.025, { layer, segment: 0.3 }))
  }
  return lines
}

// The title panel. `rows` are [text, size, italic]. Returns its outline too, so the map can be cleared behind it.
export const cartouche = (x, y, width, height, rows, { layer = 0, color = '#111111', scale = 1 } = {}) => {
  const notch = 5 * scale
  const outline = (by) => {
    const [l, t, r, b, n] = [x - by, y - by, x + width + by, y + height + by, notch]
    // Corners are scooped out, like a ticket
    const scoop = (cx, cy, from) => Array.from({ length: 9 }, (_, i) => {
      const angle = ((from - (i / 8) * 90) * Math.PI) / 180
      return { x: cx + Math.cos(angle) * n, y: cy + Math.sin(angle) * n }
    })
    const ring = [...scoop(l, t, 90), ...scoop(r, t, 180), ...scoop(r, b, 270), ...scoop(l, b, 360)]
    return [...ring, ring[0]]
  }
  const lines = [0, -0.9, -1.4].map((by) => makeLine(outline(by * scale), { layer }))
  const labels = []
  let top = y + 6.5 * scale
  for (const [text, size, italic] of rows) {
    labels.push({ x: x + width / 2, y: top + size * scale * 0.5, text, size: size * scale, color, italic, angle: 0, kind: 'title' })
    top += size * scale * 1.24
  }
  return { lines, labels, top, clear: outline(1 * scale) }
}

// A little six-petalled barn star
export const barnStar = (x, y, size, { layer = 0 } = {}) => rosette(6, { width: 0.1 }).flatMap(({ points, tone }) => {
  const ring = points.map((p) => ({ x: x + p.x * size, y: y + p.y * size }))
  return [makeLine(ring, { layer, fill: true }), ...(tone === 3 ? hatch(ring, { gap: 0.34, angle: 40, layer }) : [])]
})
