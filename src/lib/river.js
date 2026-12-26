import { pointInPolygon } from './clip.js'
import { stipple } from './effects.js'
import { contours, curve, toneHatch } from './engrave.js'
import { boundsOf, circle, makeLine } from './lines.js'

// Stones, fish and leaves for a river, drawn as if engraved. Light comes from the top left.

const TURN = Math.PI * 2
const LIGHT = { x: -0.62, y: -0.78 }
const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value))

// A water-worn stone: an oval, flattened on some sides, never quite round
export const stoneShape = (random, x, y, radius) => {
  const angle = (random() - 0.5) * 1.6
  const squash = 0.68 + random() * 0.26
  const waves = [2, 3, 4, 5].map((n) => ({ n, size: (random() * 0.11) / (n - 1) ** 0.6, from: random() * TURN }))
  const count = Math.max(24, Math.round(radius * 5))
  const points = Array.from({ length: count + 1 }, (_, i) => {
    const t = ((i % count) / count) * TURN
    const r = radius * (1 + waves.reduce((sum, { n, size, from }) => sum + Math.sin(t * n + from) * size, 0)) * 0.94
    const [px, py] = [Math.cos(t) * r, Math.sin(t) * r * squash]
    return { x: x + px * Math.cos(angle) - py * Math.sin(angle), y: y + px * Math.sin(angle) + py * Math.cos(angle) }
  })
  return { points, x, y, radius, angle, squash }
}

// How dark a rounded stone is at each spot: 0 facing the light, 1 on the far side
export const stoneTone = ({ x, y, radius, angle, squash }) => (p) => {
  const [dx, dy] = [p.x - x, p.y - y]
  const u = (dx * Math.cos(angle) + dy * Math.sin(angle)) / radius
  const v = (-dx * Math.sin(angle) + dy * Math.cos(angle)) / (radius * squash)
  const height = Math.sqrt(Math.max(0, 1 - Math.min(1, u * u + v * v) ** 1.3))
  // Bigger stones need more ink to look as heavy
  const facing = (dx / radius) * LIGHT.x + (dy / radius) * LIGHT.y + height * 0.75
  // A little light comes back off the water at the very edge
  const glow = u * u + v * v > 0.8 ? 0.12 : 0
  return clamp(0.86 - facing * 0.85 - glow)
}

export const STONE_KINDS = ['granite', 'slate', 'agate', 'vein', 'pudding', 'plain', 'sandstone']

// Draw a stone. `pens` says which layers to use for { ink, warm }.
export const drawStone = (random, noise, stone, kind, { ink = 2, warm = 1, gap = 0.75, dark = 1 } = {}) => {
  const { points, x, y, radius, angle } = stone
  const tone = stoneTone(stone)
  const shade = (p) => tone(p) * dark
  const box = boundsOf(points)
  const area = { x: box.minX, y: box.minY, width: box.maxX - box.minX, height: box.maxY - box.minY }
  const inside = (fn) => (px, py) => pointInPolygon({ x: px, y: py }, points) ? fn(px, py) : NaN
  const lines = [makeLine(points, { layer: ink, fill: true })]
  const degrees = (angle * 180) / Math.PI
  const spot = 0.02 + 1 / radius
  const grain = (px, py) => noise(px * spot * 1.4 + x, py * spot * 1.4 + y)
  // Strokes bow outwards, which rounds the stone
  const bend = (along, side) => (along * along - 0.4) * radius * 0.32 * Math.sign(side || 1) * Math.min(1, Math.abs(side) / radius)
  const passes = [{ angle: 52 + degrees * 0.4, from: 0.24, to: 0.8 }, { angle: 118 + degrees * 0.4, from: 0.6, to: 0.96 }, { angle: 8 + degrees * 0.4, from: 0.8, to: 1 }]

  if (radius < 5 || kind === 'plain') {
    lines.push(...toneHatch(points, shade, { gap, layer: ink, bend, passes }))
  } else if (kind === 'granite') {
    lines.push(...stipple(points, random, { gap: 0.62, shade: (p) => clamp(shade(p) ** 1.5 + 0.05 + (grain(p.x * 2, p.y * 2) > 0.28 ? 0.3 : 0)), layer: ink, effort: 7 }))
    // Flecks of mica
    for (let i = 0; i < radius * 1.6; i += 1) {
      const at = { x: box.minX + random() * area.width, y: box.minY + random() * area.height }
      const size = 0.4 + random() * 0.7
      const fleck = Array.from({ length: 5 }, (_, k) => ({ x: at.x + Math.cos((k / 4) * TURN + size) * size, y: at.y + Math.sin((k / 4) * TURN + size) * size * 0.6 }))
      if (fleck.every((p) => pointInPolygon(p, points))) lines.push(makeLine(fleck, { layer: warm }))
    }
  } else if (kind === 'slate' || kind === 'sandstone') {
    // Beds of old mud, folded a little
    const lean = angle + (random() - 0.5) * 0.7
    const bed = (px, py) => -(px - x) * Math.sin(lean) + (py - y) * Math.cos(lean) + grain(px, py) * radius * 0.22
    const levels = []
    for (let at = -radius; at < radius; at += random() < 0.18 ? 2.6 : kind === 'slate' ? 0.95 : 1.5) levels.push(at)
    lines.push(...contours(inside(bed), area, levels, { cell: 0.8, layer: kind === 'slate' ? ink : warm }))
    lines.push(...toneHatch(points, shade, { gap, layer: ink, bend, passes: [{ angle: (lean * 180) / Math.PI + 68, from: 0.36, to: 0.85 }, { angle: (lean * 180) / Math.PI + 112, from: 0.7, to: 1 }] }))
  } else if (kind === 'agate') {
    // Rings round a hollow, like a slice of agate
    const [cx, cy] = [x + (random() - 0.5) * radius * 0.6, y + (random() - 0.5) * radius * 0.4]
    const field = (px, py) => Math.hypot(px - cx, (py - cy) * 1.25) / radius + grain(px, py) * 0.24
    const levels = []
    for (let at = 0.09; at < 1.7; at += [0.035, 0.035, 0.05, 0.1][Math.floor(random() * 4)] * Math.max(1, 14 / radius)) levels.push(at)
    lines.push(...contours(inside(field), area, levels, { cell: 0.7, layer: warm }))
    lines.push(...toneHatch(points, shade, { gap: gap * 1.1, layer: ink, bend, passes: [{ angle: 60, from: 0.48, to: 0.95 }] }))
  } else if (kind === 'vein') {
    // Dark rock crossed by white quartz
    const veins = Array.from({ length: 2 + Math.floor(random() * 3) }, () => ({ lean: random() * Math.PI, off: (random() - 0.5) * radius, wide: 0.35 + random() * radius * 0.07 }))
    const inVein = (p) => veins.some(({ lean, off, wide }) => Math.abs((p.x - x) * Math.sin(lean) - (p.y - y) * Math.cos(lean) + off + grain(p.x, p.y) * radius * 0.16) < wide)
    lines.push(...toneHatch(points, (p) => inVein(p) ? 0 : clamp(shade(p) + 0.32), { gap: gap * 0.95, layer: ink, bend, step: 0.35, passes }))
  } else if (kind === 'pudding') {
    // Pebbles from an older river, set in stone
    const placed = []
    for (let i = 0; i < 260; i += 1) {
      const p = { x: box.minX + random() * area.width, y: box.minY + random() * area.height }
      const size = radius * (0.05 + random() * 0.15)
      if (placed.some((other) => Math.hypot(p.x - other.x, p.y - other.y) < size + other.size + 0.5)) continue
      const small = stoneShape(random, p.x, p.y, size)
      if (!small.points.every((q) => pointInPolygon(q, points))) continue
      placed.push({ ...p, size })
      const layer = random() < 0.4 ? warm : ink
      lines.push(makeLine(small.points, { layer }))
      if (random() < 0.6) lines.push(...toneHatch(small.points, (q) => clamp(shade(q) + 0.25), { gap: 0.6, layer, passes: [{ angle: random() * 180, from: 0.2, to: 0.7 }] }))
    }
    lines.push(...stipple(points, random, { gap: 0.8, shade: (p) => placed.some((q) => Math.hypot(p.x - q.x, p.y - q.y) < q.size) ? 0 : shade(p), layer: ink, effort: 6 }))
  }

  // Lichen likes big dry stones: crusty rings with a frilled edge
  if (radius > 13) {
    for (let i = 0; i < 1 + Math.floor(random() * 3); i += 1) {
      const [cx, cy] = [x + (random() - 0.7) * radius * 0.8, y + (random() - 0.7) * radius * 0.6]
      const size = radius * (0.09 + random() * 0.1)
      for (const part of [1, 0.78, 0.5]) {
        const from = random() * TURN
        const frill = Array.from({ length: 41 }, (_, k) => {
          const t = ((k % 40) / 40) * TURN
          const r = size * part * (1 + Math.sin(t * 9 + from) * 0.09 + Math.sin(t * 4 + from) * 0.1)
          return { x: cx + Math.cos(t) * r, y: cy + Math.sin(t) * r }
        })
        if (frill.every((p) => pointInPolygon(p, points))) lines.push(makeLine(frill, { layer: warm, fill: part === 1 }))
      }
      lines.push(...stipple(circle(cx, cy, size * 0.45).points, random, { gap: 0.7, layer: warm }).filter((line) => pointInPolygon(line.points[0], points)))
    }
  }
  return lines
}

// The coil of an ammonite, a fossil shell. Hidden in one stone.
export const drawAmmonite = (x, y, size, { layer = 2 } = {}) => {
  const outer = []
  const inner = []
  const ribs = []
  const turns = 3.2
  for (let i = 0; i <= 200; i += 1) {
    const t = (i / 200) * turns * TURN
    const r = size * Math.exp((t - turns * TURN) * 0.155)
    const [cos, sin] = [Math.cos(t), Math.sin(t)]
    outer.push({ x: x + cos * r, y: y + sin * r })
    if (t > TURN) inner.push({ x: x + cos * r * Math.exp(-TURN * 0.155), y: y + sin * r * Math.exp(-TURN * 0.155) })
    if (i % 4 === 0 && r > size * 0.12) {
      const deep = Math.exp(-TURN * 0.155) * 1.05
      const lean = 0.12
      ribs.push(makeLine(curve([
        { x: x + cos * r * 0.98, y: y + sin * r * 0.98 },
        { x: x + Math.cos(t + lean) * r * (0.5 + deep / 2), y: y + Math.sin(t + lean) * r * (0.5 + deep / 2) },
        { x: x + cos * r * deep, y: y + sin * r * deep }
      ], { steps: 4 }), { layer }))
    }
  }
  return [makeLine(circle(x, y, size * 1.12).points, { stroke: false, fill: true }), makeLine(outer, { layer }), ...ribs]
}

// A brook trout seen from above, bent as it swims. `size` is its length in mm.
export const drawTrout = (random, x, y, size, heading, { ink = 2, warm = 1, red = 3, sway = 1 } = {}) => {
  // Positions run from the nose (0) to the tail (1), and across the back (-1 to 1)
  const spine = (t) => ({ x: (t - 0.45) * size, y: Math.sin(t * 5.2 + 0.4) * size * 0.05 * t * sway * 1.8 })
  // Half the width of the body, from a rounded nose to the narrow wrist of the tail
  const SHAPE = [[0, 0], [0.01, 0.3], [0.03, 0.47], [0.07, 0.64], [0.13, 0.82], [0.22, 0.97], [0.34, 1], [0.48, 0.9], [0.62, 0.68], [0.76, 0.43], [0.86, 0.28], [0.95, 0.3]]
  const wide = (t) => {
    const i = Math.max(1, SHAPE.findIndex(([at]) => at >= t))
    const [[a, m], [b, n]] = [SHAPE[i - 1], SHAPE[i]]
    return size * 0.082 * (m + (n - m) * (t - a) / (b - a))
  }
  const place = (t, side) => {
    const [p, q] = [spine(t), spine(t + 0.01)]
    const lean = Math.atan2(q.y - p.y, q.x - p.x)
    const out = side * wide(Math.min(0.88, t))
    const [px, py] = [p.x - Math.sin(lean) * out, p.y + Math.cos(lean) * out]
    return { x: x + px * Math.cos(heading) - py * Math.sin(heading), y: y + px * Math.sin(heading) + py * Math.cos(heading) }
  }
  const lines = []
  const fin = (points, rays, layer = warm) => {
    const shape = curve(points.map(([t, side]) => place(t, side)), { steps: 5 })
    lines.push(makeLine([...shape, shape[0]], { layer: ink, fill: true }))
    for (const [a, b] of rays) lines.push(makeLine([place(...a), place(...b)], { layer }))
  }
  for (const side of [-1, 1]) {
    fin([[0.24, side * 0.8], [0.33, side * 2], [0.41, side * 2.2], [0.36, side * 0.9]], [0, 1, 2, 3, 4].map((i) => [[0.26 + i * 0.022, side], [0.335 + i * 0.016, side * (1.75 + i * 0.07)]]))
    fin([[0.56, side * 0.8], [0.63, side * 1.6], [0.67, side * 1.6], [0.64, side * 0.9]], [0, 1, 2].map((i) => [[0.58 + i * 0.02, side], [0.63 + i * 0.012, side * 1.45]]))
  }
  fin([[0.9, -0.5], [0.98, -1.9], [1.03, -2.1], [1.0, 0], [1.03, 2.1], [0.98, 1.9], [0.9, 0.5]], [-3, -2, -1, 0, 1, 2, 3].map((i) => [[0.915, i * 0.14], [0.985 + Math.abs(i) * 0.007, i * 0.55]]))
  const steps = Array.from({ length: 81 }, (_, i) => (i / 80) ** 1.6 * 0.93)
  const body = [...steps.map((t) => place(t, 1)), ...[...steps].reverse().map((t) => place(t, -1))]
  body.push(body[0])
  lines.push(makeLine(body, { layer: ink, fill: true }))
  // Worm-like marks along the back, spots with haloes down the sides
  for (let i = 0; i < 90; i += 1) {
    const t = 0.2 + random() * 0.66
    const side = (random() - 0.5) * 0.95
    lines.push(makeLine(curve([place(t, side), place(t + 0.012, side + 0.16), place(t + 0.026, side - 0.06), place(t + 0.038, side + 0.1)], { steps: 3 }), { layer: ink }))
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 13; i += 1) {
      const p = place(0.24 + i * 0.05, side * (0.62 + (i % 2) * 0.16))
      const small = size * 0.0065
      lines.push(circle(p.x, p.y, small * 1.9, { layer: warm, segment: 0.3, fill: true }))
      if (i % 2) lines.push(circle(p.x, p.y, small * 0.9, { layer: red, segment: 0.2 }), circle(p.x, p.y, small * 0.4, { layer: red, segment: 0.2 }))
    }
    // Gill, eye
    lines.push(makeLine(curve([place(0.2, side * 0.95), place(0.225, side * 0.6), place(0.21, side * 0.25)]), { layer: ink }))
    const eye = place(0.085, side * 0.72)
    lines.push(circle(eye.x, eye.y, size * 0.011, { layer: ink, segment: 0.2, fill: true }), circle(eye.x, eye.y, size * 0.005, { layer: ink, segment: 0.2 }))
    for (let i = 0; i < 26; i += 1) lines.push(makeLine([place(0.25 + i * 0.025, side), place(0.26 + i * 0.025, side * 0.84)], { layer: ink }))
  }
  // The jaw, and the dark top of the head
  lines.push(makeLine(curve([place(0.035, 0.98), place(0.018, 0.4), place(0.018, -0.4), place(0.035, -0.98)]), { layer: ink }))
  for (let i = 0; i < 70; i += 1) {
    const [t, side] = [0.035 + random() * 0.16, (random() - 0.5) * 1.1]
    lines.push(makeLine([place(t, side), place(t + 0.007, side)], { layer: ink }))
  }
  lines.push(makeLine(steps.filter((t) => t > 0.16).map((t) => place(t, 0)), { layer: ink }))
  return { lines, body }
}

// An oak or beech leaf on the water, with its veins
export const drawLeaf = (random, x, y, size, heading, { layer = 1, ink = 2, kind = 'oak' } = {}) => {
  const place = (px, py) => ({ x: x + (px * Math.cos(heading) - py * Math.sin(heading)) * size, y: y + (px * Math.sin(heading) + py * Math.cos(heading)) * size })
  const lobes = kind === 'oak' ? 7 : 11
  const half = (side) => Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    const wave = kind === 'oak' ? 1 + Math.sin(t * lobes * Math.PI - 0.6) * 0.34 : 1 + ((t * lobes) % 1) * 0.13
    return place(t - 0.5, side * Math.sin(t ** 0.85 * Math.PI) ** 0.75 * 0.24 * wave)
  })
  const edge = [...half(1), ...half(-1).reverse()]
  edge.push(edge[0])
  const lines = [makeLine(edge, { layer, fill: true })]
  lines.push(makeLine(curve([place(-0.72, 0.05), place(-0.5, 0), place(0, 0.015), place(0.48, 0)]), { layer }))
  for (let i = 0; i < 6; i += 1) {
    for (const side of [-1, 1]) lines.push(makeLine(curve([place(-0.36 + i * 0.13, 0), place(-0.29 + i * 0.13, side * 0.09), place(-0.25 + i * 0.13, side * 0.17 * Math.sin((0.25 + i * 0.13) * Math.PI))], { steps: 4 }), { layer }))
  }
  lines.push(...toneHatch(edge, (p) => (p.x - x) * -Math.sin(heading) + (p.y - y) * Math.cos(heading) > 0 ? 0.8 : 0.2, { gap: 0.7, layer: random() < 0.5 ? layer : ink, passes: [{ angle: (heading * 180) / Math.PI + 58, from: 0.3, to: 1 }] }))
  return { lines, edge }
}

// A dragonfly at rest, wings out
export const drawDragonfly = (x, y, size, heading, { ink = 2, wing = 0, red = 3 } = {}) => {
  const place = (px, py) => ({ x: x + (px * Math.cos(heading) - py * Math.sin(heading)) * size, y: y + (px * Math.sin(heading) + py * Math.cos(heading)) * size })
  const lines = []
  for (const side of [-1, 1]) {
    for (const [root, tip, wide] of [[-0.02, -0.1, 0.075], [0.06, 0.13, 0.095]]) {
      const at = (t, w) => place(root + (tip - root) * t + w * wide * Math.sin(Math.min(1, t * 0.8 + 0.12) * Math.PI) ** 0.6, side * (0.04 + t * 0.48))
      const steps = Array.from({ length: 17 }, (_, i) => i / 16)
      const edge = [...steps.map((t) => at(t, -0.45)), ...[...steps].reverse().map((t) => at(t, 0.6))]
      lines.push(makeLine([...edge, edge[0]], { layer: ink, fill: true }))
      for (const w of [-0.2, 0.1, 0.35]) lines.push(makeLine(steps.map((t) => at(t, w)), { layer: wing }))
      for (let i = 2; i < 16; i += 1) lines.push(makeLine([at(i / 16, -0.45), at((i + 0.6) / 16.6, 0.6)], { layer: wing }))
      lines.push(makeLine([at(0.8, -0.45), at(0.88, -0.45), at(0.88, -0.25), at(0.8, -0.25), at(0.8, -0.45)], { layer: ink }))
    }
  }
  const body = curve([place(-0.13, 0), place(-0.06, 0.045), place(0.08, 0.035), place(0.16, 0.014), place(0.55, 0.018), place(0.6, 0), place(0.55, -0.018), place(0.16, -0.014), place(0.08, -0.035), place(-0.06, -0.045)], { closed: true })
  lines.push(makeLine(body, { layer: ink, fill: true }))
  for (let i = 0; i < 22; i += 1) lines.push(makeLine([place(0.12 + i * 0.021, -0.014), place(0.12 + i * 0.021, 0.014)], { layer: i % 3 ? red : ink }))
  for (const side of [-1, 1]) {
    const eye = place(-0.14, side * 0.028)
    lines.push(circle(eye.x, eye.y, size * 0.032, { layer: ink, fill: true, segment: 0.3 }), circle(eye.x, eye.y, size * 0.016, { layer: red, segment: 0.3 }))
  }
  return lines
}
