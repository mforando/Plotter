import { hatch } from './effects.js'
import { curve, toneHatch } from './engrave.js'
import { circle, makeLine } from './lines.js'

// Trees, farms and creatures for a landscape. Each function returns lines, back to front,
// with filled shapes that hide whatever is behind. x, y is the foot of the thing.

const TURN = Math.PI * 2
const closed = (points) => [...points, points[0]]
const loop = (points, options) => makeLine(closed(points), { fill: true, ...options })

// A broadleaf tree as a clump of leafy scallops, dark on the side away from the light
export const roundTree = (random, x, y, height, { layer = 2, light = 1, detail = 1 } = {}) => {
  const lines = []
  const trunk = height * 0.045
  lines.push(loop([{ x: x - trunk, y }, { x: x - trunk * 0.7, y: y - height * 0.4 }, { x: x + trunk * 0.7, y: y - height * 0.4 }, { x: x + trunk, y }], { layer }))
  const wide = height * (0.3 + random() * 0.09)
  const [cx, cy] = [x, y - height * 0.62]
  const lobes = Math.max(9, Math.round(height * 0.75))
  const from = random() * TURN
  const edge = []
  for (let i = 0; i < lobes; i += 1) {
    const angle = (i / lobes) * TURN
    const reach = 1 + Math.sin(angle * 3 + from) * 0.08 + (random() - 0.5) * 0.1
    for (let k = 0; k < 6; k += 1) {
      const a = angle + (k / 6) * (TURN / lobes)
      const out = reach + Math.sin((k / 6) * Math.PI) * 0.1
      edge.push({ x: cx + Math.cos(a) * wide * out, y: cy + Math.sin(a) * height * 0.38 * out })
    }
  }
  const shape = closed(edge)
  lines.push(makeLine(shape, { layer, fill: true }))
  const tone = (p) => 0.5 - (light * (p.x - cx)) / wide * 0.42 + ((p.y - cy) / (height * 0.38)) * 0.32
  if (height > 9) {
    // Tufts of leaves: little arcs, more of them in shade
    const tries = Math.round(height * height * 0.42 * detail)
    for (let i = 0; i < tries; i += 1) {
      const p = { x: cx + (random() * 2 - 1) * wide, y: cy + (random() * 2 - 1) * height * 0.38 }
      const inside = ((p.x - cx) / wide) ** 2 + ((p.y - cy) / (height * 0.38)) ** 2
      if (inside > 0.88 || random() > tone(p) ** 1.4 * 1.25) continue
      const size = 0.5 + random() * 0.55
      lines.push(makeLine([0, 1, 2, 3, 4].map((k) => ({ x: p.x + (k / 4 - 0.5) * size * 2, y: p.y - Math.sin((k / 4) * Math.PI) * size })), { layer }))
    }
  } else {
    lines.push(...toneHatch(shape, tone, { gap: 0.55, layer, passes: [{ angle: 60, from: 0.2, to: 0.75 }], shortest: 0.4 }))
  }
  return lines
}

// A spruce: tiers of drooping needles
export const spruce = (random, x, y, height, { layer = 2, light = 1 } = {}) => {
  const lines = []
  const wide = height * (0.17 + random() * 0.05)
  const tiers = Math.max(4, Math.round(height / 2.4))
  const edge = [{ x, y: y - height }]
  for (let i = 1; i <= tiers; i += 1) {
    const t = i / tiers
    edge.push({ x: x + wide * t, y: y - height * (1 - t) * 0.97 - height * 0.05 }, { x: x + wide * t * 0.62, y: y - height * (1 - t) * 0.97 - height * 0.075 })
  }
  const mirrored = edge.slice(1).reverse().map((p) => ({ x: 2 * x - p.x, y: p.y }))
  lines.push(makeLine([{ x, y: y - height * 0.08 }, { x, y }], { layer }))
  const shape = [...edge, ...mirrored]
  lines.push(loop(shape, { layer }))
  lines.push(...toneHatch(closed(shape), (p) => 0.55 - (light * (p.x - x)) / wide * 0.55, { gap: 0.5, layer, passes: [{ angle: 80, from: 0.15, to: 0.8 }], shortest: 0.3 }))
  return lines
}

// A big bare tree, grown one fork at a time. Each limb is a tapering outline with bark
export const oldTree = (random, x, y, height, { layer = 2, lean = 0, forks = 8 } = {}) => {
  const lines = []
  const twigs = []
  const grow = (px, py, angle, length, width, depth) => {
    const bendy = (random() - 0.5) * 0.5
    const spine = curve([
      { x: px, y: py },
      { x: px + Math.cos(angle + bendy) * length * 0.5, y: py + Math.sin(angle + bendy) * length * 0.5 },
      { x: px + Math.cos(angle) * length, y: py + Math.sin(angle) * length }
    ], { steps: 5 })
    const end = spine.at(-1)
    if (width < 0.45) {
      twigs.push(makeLine(spine, { layer }))
    } else {
      const side = (sign) => spine.map((p, i) => {
        const w = width * (1 - (i / (spine.length - 1)) * 0.32) * 0.5
        return { x: p.x - Math.sin(angle) * w * sign, y: p.y + Math.cos(angle) * w * sign }
      })
      const [a, b] = [side(1), side(-1)]
      lines.push(makeLine([...a, ...[...b].reverse(), a[0]], { layer, fill: true, stroke: false }), makeLine(a, { layer }), makeLine(b, { layer }))
      // Bark, thicker on the shaded side
      const ridges = Math.floor(width / 0.55)
      for (let k = 1; k < ridges; k += 1) {
        const t = (k / ridges) ** 1.5
        const row = a.map((p, i) => ({ x: p.x + (b[i].x - p.x) * t + (random() - 0.5) * 0.25, y: p.y + (b[i].y - p.y) * t }))
        const from = Math.floor(random() * 4)
        lines.push(makeLine(row.slice(from, from + 5 + Math.floor(random() * 5)), { layer }))
      }
    }
    if (depth === 0 || length < 1.4) return
    const count = depth > 5 || random() < 0.72 ? 2 : 3
    for (let i = 0; i < count; i += 1) {
      const spread = (i / (count - 1) - 0.5) * (0.85 + random() * 0.55)
      grow(end.x, end.y, angle + spread + (-Math.PI / 2 - angle) * 0.06, length * (0.68 + random() * 0.2), width * (count === 3 ? 0.55 : 0.68), depth - 1)
    }
    if (depth < 6 && random() < 0.6) {
      const p = spine[4]
      grow(p.x, p.y, angle + (random() < 0.5 ? -1 : 1) * (0.7 + random() * 0.4), length * 0.5, width * 0.35, Math.max(0, depth - 3))
    }
  }
  grow(x, y, -Math.PI / 2 + lean, height * 0.25, height * 0.075, forks)
  // Roots spreading into the ground
  for (const side of [-1, 1]) {
    for (const reach of [0.05, 0.085, 0.12]) twigs.push(makeLine(curve([{ x: x + side * height * 0.03, y: y - height * 0.05 }, { x: x + side * height * 0.045, y: y - height * 0.01 }, { x: x + side * height * reach, y: y + height * 0.012 }]), { layer }))
  }
  return [...lines, ...twigs]
}

// A Pennsylvania bank barn with a star on its boards, a stone end and a silo
export const barn = (x, y, size, { ink = 2, warm = 1, glow = 0 } = {}) => {
  const at = (u, v) => ({ x: x + u * size, y: y - v * size })
  const shape = (points, options) => loop(points.map(([u, v]) => at(u, v)), { layer: ink, ...options })
  const lines = []
  // Silo
  lines.push(shape([[0.62, 0], [0.62, 0.62], [0.66, 0.72], [0.73, 0.76], [0.8, 0.72], [0.84, 0.62], [0.84, 0]]))
  for (let i = 1; i < 12; i += 1) lines.push(makeLine([at(0.62, i * 0.055), at(0.73, i * 0.055 - 0.012), at(0.84, i * 0.055)], { layer: ink }))
  // The long side, in upright boards
  const side = [[-0.1, 0], [-0.1, 0.36], [0.6, 0.36], [0.6, 0]]
  lines.push(shape(side))
  const boards = Math.max(8, Math.round(size * 0.9))
  for (let i = 1; i < boards; i += 1) lines.push(makeLine([at(-0.1 + (i / boards) * 0.7, 0), at(-0.1 + (i / boards) * 0.7, 0.36)], { layer: warm }))
  // Doors
  lines.push(shape([[0.16, 0], [0.16, 0.25], [0.36, 0.25], [0.36, 0]]), makeLine([at(0.26, 0), at(0.26, 0.25)], { layer: ink }))
  for (const [a, b] of [[0.16, 0.26], [0.26, 0.36]]) lines.push(makeLine([at(a, 0), at(b, 0.25)], { layer: ink }), makeLine([at(b, 0), at(a, 0.25)], { layer: ink }))
  // Roof, tiled
  const roof = [[-0.14, 0.34], [-0.3, 0.68], [0.44, 0.68], [0.64, 0.34]]
  lines.push(shape(roof))
  for (let i = 1; i < 9; i += 1) {
    const t = i / 9
    lines.push(makeLine([at(-0.14 - 0.16 * t, 0.34 + 0.34 * t), at(0.64 - 0.2 * t, 0.34 + 0.34 * t)], { layer: ink }))
  }
  // The gable end, with its star
  const gable = [[-0.5, 0], [-0.5, 0.33], [-0.3, 0.68], [-0.1, 0.33], [-0.1, 0]]
  lines.push(shape(gable), makeLine([at(-0.52, 0.31), at(-0.3, 0.7), at(-0.08, 0.31)], { layer: ink }))
  lines.push(...toneHatch(closed(gable.map(([u, v]) => at(u, v))), () => 0.5, { gap: Math.max(0.6, size * 0.022), layer: warm, passes: [{ angle: 90, from: 0, to: 0.4 }] }))
  const star = at(-0.3, 0.42)
  lines.push(circle(star.x, star.y, size * 0.085, { layer: ink, fill: true }))
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * TURN
    const tip = { x: star.x + Math.cos(angle) * size * 0.08, y: star.y + Math.sin(angle) * size * 0.08 }
    const bow = (s) => ({ x: star.x + Math.cos(angle + s) * size * 0.045, y: star.y + Math.sin(angle + s) * size * 0.045 })
    lines.push(loop([star, bow(0.4), tip, bow(-0.4)], { layer: warm }))
  }
  for (const u of [-0.42, -0.25]) {
    lines.push(shape([[u, 0.08], [u, 0.2], [u + 0.07, 0.2], [u + 0.07, 0.08]]))
    lines.push(...hatch(closed([at(u, 0.08), at(u, 0.2), at(u + 0.07, 0.2), at(u + 0.07, 0.08)]), { gap: 0.5, angle: 0, layer: glow }))
  }
  // Weathervane
  lines.push(makeLine([at(0.07, 0.68), at(0.07, 0.8)], { layer: ink }), makeLine([at(0.02, 0.77), at(0.12, 0.77), at(0.1, 0.79)], { layer: ink }))
  return lines
}

// A farmhouse with its lamps lit and smoke from the chimney
export const farmhouse = (x, y, size, { ink = 2, warm = 1, glow = 0 } = {}) => {
  const at = (u, v) => ({ x: x + u * size, y: y - v * size })
  const shape = (points, options) => loop(points.map(([u, v]) => at(u, v)), { layer: ink, ...options })
  const lines = [shape([[0.3, 0.8], [0.3, 1.08], [0.4, 1.08], [0.4, 0.8]])]
  for (const lean of [0, 0.05]) {
    lines.push(makeLine(curve([[0.33, 1.1], [0.28, 1.28], [0.42, 1.44], [0.32, 1.66], [0.52, 1.86], [0.44, 2.1]].map(([u, v]) => at(u + lean + (v - 1.1) * lean * 1.6, v))), { layer: ink }))
  }
  lines.push(shape([[-0.5, 0], [-0.5, 0.58], [0.5, 0.58], [0.5, 0]]), shape([[-0.58, 0.55], [-0.4, 0.92], [0.4, 0.92], [0.58, 0.55]]))
  for (let i = 1; i < 7; i += 1) lines.push(makeLine([at(-0.58 + i * 0.026, 0.55 + i * 0.053), at(0.58 - i * 0.026, 0.55 + i * 0.053)], { layer: ink }))
  for (let row = 1; row < 7; row += 1) {
    for (let i = 0; i < 9; i += 1) lines.push(makeLine([at(-0.48 + i * 0.11 + (row % 2) * 0.03, row * 0.085), at(-0.42 + i * 0.11 + (row % 2) * 0.03, row * 0.085)], { layer: warm }))
  }
  for (const [u, v, w, h] of [[-0.38, 0.36, 0.14, 0.15], [-0.07, 0.36, 0.14, 0.15], [0.24, 0.36, 0.14, 0.15], [-0.38, 0.09, 0.14, 0.17], [0.24, 0.09, 0.14, 0.17], [-0.07, 0, 0.14, 0.27]]) {
    lines.push(shape([[u, v], [u, v + h], [u + w, v + h], [u + w, v]]))
    lines.push(...hatch(closed([at(u, v), at(u, v + h), at(u + w, v + h), at(u + w, v)]), { gap: 0.45, angle: 0, layer: glow }))
    lines.push(makeLine([at(u + w / 2, v), at(u + w / 2, v + h)], { layer: ink }))
  }
  return lines
}

// A skein of geese, each a pair of beating wings
export const geese = (random, x, y, count, size, { layer = 2, spread = 0.42 } = {}) => {
  const lines = []
  for (let i = 0; i < count; i += 1) {
    const arm = i % 2 ? 1 : -1
    const rank = Math.ceil(i / 2)
    const bird = { x: x + rank * size * 2.1 + random() * size * 0.5, y: y + arm * rank * size * 2.1 * spread + (random() - 0.5) * size * 0.5 }
    const beat = 0.25 + random() * 0.6
    const wing = (side) => curve([{ x: bird.x, y: bird.y }, { x: bird.x + side * size * 0.45 + size * 0.1, y: bird.y - size * beat * 0.8 }, { x: bird.x + side * size + size * 0.3, y: bird.y - size * beat * 0.45 }], { steps: 5 })
    const near = wing(-1)
    const far = wing(1)
    for (const drop of [0, 0.16, 0.3]) {
      for (const line of [near, far]) lines.push(makeLine(line.map((p, k) => ({ x: p.x, y: p.y + size * drop * (1 - k / line.length) * 0.7 })), { layer }))
    }
    lines.push(loop(curve([{ x: bird.x - size * 0.95, y: bird.y + size * 0.02 }, { x: bird.x - size * 0.3, y: bird.y + size * 0.02 }, { x: bird.x, y: bird.y - size * 0.05 }, { x: bird.x + size * 0.5, y: bird.y + size * 0.12 }, { x: bird.x, y: bird.y + size * 0.24 }, { x: bird.x - size * 0.35, y: bird.y + size * 0.1 }], { closed: true, steps: 4 }), { layer, fill: false }))
  }
  return lines
}

// Tall grass with seed heads
export const grass = (random, x, y, height, { layer = 2, seed = layer } = {}) => {
  const lean = (random() - 0.35) * height * 0.55
  const blade = curve([{ x, y }, { x: x + lean * 0.25, y: y - height * 0.55 }, { x: x + lean, y: y - height }], { steps: 6 })
  const lines = [makeLine(blade, { layer })]
  if (random() < 0.35) {
    for (let i = 0; i < 6; i += 1) {
      const p = blade[blade.length - 1 - i]
      for (const side of [-1, 1]) lines.push(makeLine([p, { x: p.x + side * height * 0.045, y: p.y - height * 0.05 }], { layer: seed }))
    }
  }
  return lines
}

// A spaniel sitting with its back to us, head turned to the right. Drawn dark, with light fur on its chest.
export const sittingDog = (x, y, size, { layer = 2 } = {}) => {
  const at = ([u, v]) => ({ x: x + u * size, y: y - v * size })
  const body = curve([
    [-0.3, 0.0], [-0.33, 0.16], [-0.27, 0.34], [-0.17, 0.5], [-0.12, 0.62], [-0.135, 0.76], [-0.11, 0.9], [-0.01, 0.99], [0.1, 0.975],
    [0.15, 0.915], [0.21, 0.885], [0.28, 0.88], [0.325, 0.85], [0.32, 0.79], [0.275, 0.75], [0.2, 0.735], [0.145, 0.69], [0.13, 0.6], [0.17, 0.46], [0.2, 0.3], [0.21, 0.13], [0.27, 0.03], [0.24, 0.0], [0.05, -0.01]
  ].map(at), { closed: true, steps: 6 })
  const ear = curve([[-0.02, 0.88], [-0.09, 0.8], [-0.13, 0.64], [-0.08, 0.56], [0.0, 0.58], [0.04, 0.7], [0.04, 0.84]].map(at), { closed: true, steps: 6 })
  const tail = curve([[-0.24, 0.04], [-0.4, 0.05], [-0.52, 0.13], [-0.58, 0.25], [-0.52, 0.22], [-0.42, 0.13], [-0.3, 0.13]].map(at), { closed: true, steps: 5 })
  const chest = curve([[0.11, 0.64], [0.16, 0.48], [0.19, 0.3], [0.205, 0.12], [0.11, 0.12], [0.08, 0.32], [0.05, 0.5]].map(at), { closed: true, steps: 5 })
  const lines = [makeLine(tail, { layer, fill: true }), ...toneHatch(tail, () => 0.8, { gap: 0.45, layer, passes: [{ angle: 25, from: 0, to: 0.7 }], shortest: 0.3 })]
  lines.push(makeLine(body, { layer, fill: true }))
  // Fur lies down the back. The side towards the sun is left pale
  const edge = (p) => (p.x - x) / size
  const muzzle = (p) => edge(p) > 0.13 && (y - p.y) / size > 0.68
  lines.push(...toneHatch(body, (p) => muzzle(p) ? 0 : 0.95 - Math.max(0, edge(p) + 0.12) * 1.7, { gap: 0.42, layer, step: 0.3, shortest: 0.4, passes: [{ angle: 97, from: 0, to: 0.6 }, { angle: 72, from: 0.25, to: 1 }] }))
  lines.push(makeLine(chest, { layer, fill: true, stroke: false }), makeLine(chest.slice(0, 16), { layer }))
  for (let i = 0; i < 7; i += 1) lines.push(makeLine(curve([[0.13 + (i % 2) * 0.02, 0.56 - i * 0.065], [0.12, 0.52 - i * 0.065], [0.14 + (i % 3) * 0.015, 0.47 - i * 0.065]].map(at), { steps: 4 }), { layer }))
  lines.push(makeLine(ear, { layer, fill: true }), ...toneHatch(ear, () => 0.9, { gap: 0.4, layer, step: 0.3, passes: [{ angle: 100, from: 0, to: 0.6 }, { angle: 70, from: 0.3, to: 1 }], shortest: 0.3 }))
  // Nose, eye and collar
  const [nose, eye] = [at([0.312, 0.852]), at([0.135, 0.885])]
  lines.push(makeLine(curve([[0.31, 0.8], [0.255, 0.785], [0.2, 0.8]].map(at), { steps: 4 }), { layer }))
  for (const [p, r] of [[nose, 0.026], [nose, 0.012], [eye, 0.016]]) lines.push(circle(p.x, p.y, r * size, { layer, segment: 0.2 }))
  return lines
}

// Queen Anne's lace: a flat head of tiny white flowers on a branching stem
export const laceFlower = (random, x, y, height, { layer = 2, seed = 0 } = {}) => {
  const lean = (random() - 0.5) * height * 0.22
  const top = { x: x + lean, y: y - height }
  const lines = [makeLine(curve([{ x, y }, { x: x + lean * 0.3, y: y - height * 0.5 }, top], { steps: 8 }), { layer })]
  const wide = height * (0.13 + random() * 0.06)
  const dome = curve([[-1, 0], [-0.75, -0.36], [0, -0.52], [0.75, -0.36], [1, 0], [0.5, 0.18], [0, 0.22], [-0.5, 0.18]].map(([u, v]) => ({ x: top.x + u * wide, y: top.y - wide * 0.42 + v * wide })), { closed: true, steps: 5 })
  lines.push(makeLine(dome, { stroke: false, fill: true }))
  for (let i = -4; i <= 4; i += 1) {
    const end = { x: top.x + (i / 4) * wide * 0.86, y: top.y - wide * (0.62 - (i / 4) ** 2 * 0.3) }
    lines.push(makeLine(curve([top, { x: (top.x + end.x) / 2 + i * wide * 0.03, y: (top.y + end.y) / 2 + wide * 0.05 }, end], { steps: 4 }), { layer }))
    for (let k = 0; k < 5; k += 1) {
      const p = { x: end.x + (random() - 0.5) * wide * 0.3, y: end.y + (random() - 0.6) * wide * 0.22 }
      lines.push(circle(p.x, p.y, wide * (0.035 + random() * 0.02), { layer: k === 0 ? seed : layer, segment: 0.25, fill: true }))
    }
  }
  return lines
}
