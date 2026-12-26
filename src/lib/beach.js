import { cutOut, pointInPolygon } from './clip.js'
import { removeHidden } from './hidden.js'
import { boundsOf, circle, makeLine } from './lines.js'
import { hatchRings } from './map.js'

// Things to find on a beach. Each one is an item:
//
//   { x, y, lines, covers, box }
//
// x, y is where it stands. `lines` are strokes, `covers` are the shapes that hide whatever
// is behind, and stackItems() puts a whole crowd of items together.

export const BEACH_PENS = [
  { name: 'Sand', color: '#d9a85c', width: 0.3 },
  { name: 'Grey', color: '#8d9097', width: 0.3 },
  { name: 'Brown', color: '#7b4a28', width: 0.3 },
  { name: 'Rust', color: '#b0561f', width: 0.3 },
  { name: 'Light blue', color: '#6db7dc', width: 0.3 },
  { name: 'Blue', color: '#2f6fb5', width: 0.3 },
  { name: 'Green', color: '#3f9a57', width: 0.3 },
  { name: 'Yellow', color: '#f0b81c', width: 0.3 },
  { name: 'Red', color: '#d8362f', width: 0.3 },
  { name: 'Black', color: '#1b1b1f', width: 0.3 }
]
export const [SAND, GREY, BROWN, RUST, SKY, BLUE_INK, GREEN, SUN, RED_INK, INK] = BEACH_PENS.keys()

export const boxOf = (lines) => boundsOf(lines.flatMap((line) => line.points))
const touching = (a, b) => a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY

// Draw items from the back of the beach to the front. Whatever is hidden is not drawn.
export const stackItems = (items) => {
  const order = [...items].sort((a, b) => a.y - b.y)
  const covers = order.map((item) => item.covers.map((ring) => ({ ring, box: boundsOf(ring) })))
  return order.flatMap((item, i) => {
    let pieces = item.lines.map((line) => ({ line, box: boundsOf(line.points) }))
    order.slice(i + 1).forEach((front, j) => {
      if (!touching(item.box, front.box)) return
      for (const { ring, box } of covers[i + 1 + j]) {
        // Most lines are nowhere near, so only cut the few that are
        const near = pieces.filter((piece) => touching(piece.box, box))
        if (!near.length) continue
        pieces = pieces.filter((piece) => !touching(piece.box, box))
        for (const line of cutOut(near.map((piece) => piece.line), [ring])) pieces.push({ line, box: boundsOf(line.points) })
      }
    })
    return pieces.map((piece) => piece.line)
  })
}

// How much of an item can still be seen, from 0 to 1
export const visiblePart = (item, items) => {
  const front = items.filter((other) => other !== item && other.y > item.y && touching(item.box, other.box))
  let inside = 0
  let seen = 0
  for (let i = 0; i < 24; i += 1) {
    for (let j = 0; j < 24; j += 1) {
      const p = {
        x: item.box.minX + ((i + 0.5) / 24) * (item.box.maxX - item.box.minX),
        y: item.box.minY + ((j + 0.5) / 24) * (item.box.maxY - item.box.minY)
      }
      if (!item.covers.some((cover) => pointInPolygon(p, cover))) continue
      inside += 1
      if (!front.some((other) => other.covers.some((cover) => pointInPolygon(p, cover)))) seen += 1
    }
  }
  return inside ? seen / inside : 0
}

// A pencil case for one item. Sizes are in units of `scale` mm, up is negative, and 0, 0 is
// the spot on the sand. Later shapes cover earlier ones.
export const createSketch = (x, y, scale, { lean = 0 } = {}) => {
  const lines = []
  const turn = (lean * Math.PI) / 180
  const at = ([px, py]) => ({
    x: x + (px * Math.cos(turn) - py * Math.sin(turn)) * scale,
    y: y + (px * Math.sin(turn) + py * Math.cos(turn)) * scale
  })
  const sketch = {
    // A closed shape. `ink` fills it with strokes `gap` mm apart.
    shape: (points, { ink, gap = 0.7, angle = 45, edge = INK } = {}) => {
      const ring = points.map(at)
      ring.push(ring[0])
      lines.push(makeLine(ring, { layer: edge, fill: true }))
      if (ink !== undefined) {
        for (const { from, to } of hatchRings([ring], { gap, angle })) lines.push(makeLine([from, to], { layer: ink }))
      }
      return sketch
    },
    line: (points, layer = INK) => {
      lines.push(makeLine(points.map(at), { layer }))
      return sketch
    },
    round: (cx, cy, rx, ry = rx, options = {}, from = 0, to = 360) => sketch.shape(oval(cx, cy, rx, ry, from, to), options),
    done: (extra = {}) => {
      const covers = lines.filter((line) => line.fill).map((line) => line.points)
      const drawn = removeHidden(lines)
      return { x, y, lines: drawn, covers, box: boxOf([...drawn, ...covers.map((points) => ({ points }))]), ...extra }
    }
  }
  return sketch
}

export const oval = (cx, cy, rx, ry = rx, from = 0, to = 360) => {
  const steps = Math.max(8, Math.ceil(Math.abs(to - from) / 12))
  return Array.from({ length: steps + (to - from === 360 ? 0 : 1) }, (_, i) => {
    const angle = ((from + ((to - from) * i) / steps) * Math.PI) / 180
    return [cx + Math.cos(angle) * rx, cy + Math.sin(angle) * ry]
  })
}

const pick = (random, list) => list[Math.floor(random() * list.length)]
const STRIPES = [[RED_INK, null], [BLUE_INK, null], [SUN, RED_INK], [GREEN, null], [SKY, SUN], [RED_INK, SKY]]

// Every prop is about one dog tall at scale 1, where a dog is 30mm
export const PROPS = {
  umbrella: (x, y, s, random) => {
    const [a, b] = pick(random, STRIPES)
    const k = createSketch(x, y, s, { lean: (random() - 0.5) * 24 })
    k.shape([[-0.5, 0], [-0.5, -46], [0.5, -46], [0.5, 0]])
    // Six panels, each bulging a little at the hem
    const rib = (t, u) => [Math.sin((t - 0.5) * Math.PI) * 24 * Math.sin((u * Math.PI) / 2), -50 + (1 - Math.cos((u * Math.PI) / 2)) * 17]
    for (let i = 0; i < 6; i += 1) {
      const [from, to] = [i / 6, (i + 1) / 6]
      const side = (t) => Array.from({ length: 9 }, (_, j) => rib(t, j / 8))
      const [l, r] = [rib(from, 1), rib(to, 1)]
      const hem = Array.from({ length: 5 }, (_, j) => [l[0] + ((r[0] - l[0]) * (j + 1)) / 6, l[1] - Math.sin(((j + 1) / 6) * Math.PI) * 1.6])
      const ink = i % 2 ? b : a
      k.shape([...side(from), ...hem, ...side(to).reverse()], ink === null ? {} : { ink, gap: 0.55, angle: 60 + i * 12 })
    }
    return k.round(0, -51, 0.9).done()
  },
  towel: (x, y, s, random) => {
    const [a, b] = pick(random, STRIPES)
    const k = createSketch(x, y, s)
    const [w, h, skew] = [17, 9, (random() - 0.5) * 10]
    const p = (u, v) => [(u - 0.5) * 2 * w + (v - 0.5) * skew, -v * h]
    k.shape([p(0, 0), p(1, 0), p(1, 1), p(0, 1)])
    for (let i = 0; i < 7; i += 1) {
      const ink = i % 2 ? b : a
      if (ink !== null) k.shape([p(i / 7, 0), p((i + 1) / 7, 0), p((i + 1) / 7, 1), p(i / 7, 1)], { ink, gap: 0.55, angle: 0 })
    }
    for (let i = 0; i <= 10; i += 1) for (const u of [0, 1]) k.line([p(u, i / 10), [p(u, i / 10)[0] + (u ? 1 : -1), p(u, i / 10)[1]]])
    return k.done({ flat: true })
  },
  castle: (x, y, s) => {
    const k = createSketch(x, y, s)
    const tower = (cx, base, w, h) => {
      const top = base - h
      k.shape([[cx - w, base], [cx - w * 0.85, top], [cx + w * 0.85, top], [cx + w, base]], { ink: SAND, gap: 0.6, angle: 30 })
      for (let i = -1; i <= 1; i += 1) k.shape([[cx + i * w * 0.62 - w * 0.22, top], [cx + i * w * 0.62 - w * 0.22, top - 1.8], [cx + i * w * 0.62 + w * 0.22, top - 1.8], [cx + i * w * 0.62 + w * 0.22, top]], { ink: SAND, gap: 0.6 })
    }
    tower(0, -3, 5, 17)
    k.line([[0, -21.5], [0, -28]]).shape([[0, -28], [5, -26.4], [0, -24.8]], { ink: RED_INK, gap: 0.5, angle: 0 })
    k.shape([[-11, 0], [-11, -8], [11, -8], [11, 0]], { ink: SAND, gap: 0.6, angle: 30 })
    tower(-11, 1, 4, 13)
    tower(11, 1, 4, 13)
    k.shape([[-2.4, 0], [-2.4, -4], ...oval(0, -4, 2.4, 2.4, 180, 360), [2.4, 0]], { ink: BROWN, gap: 0.5 })
    return k.round(-11, -7, 0.8, 1.2).round(11, -7, 0.8, 1.2).done()
  },
  bucket: (x, y, s, random) => {
    const ink = pick(random, [RED_INK, BLUE_INK, SUN, GREEN])
    return createSketch(x, y, s)
      .line(oval(0, -8, 4.4, 5, 180, 360))
      .shape([[-3, 0], [-4.4, -8], [4.4, -8], [3, 0]], { ink, gap: 0.5, angle: 80 })
      .round(0, -8, 4.4, 1.1, { ink: SAND, gap: 0.5 })
      .shape([[7, 0], [6.6, -7], [7.4, -7], [7.8, 0]]).shape([[6, 0.5], [5.8, -3], [8.6, -3], [8.8, 0.5]], { ink: RED_INK, gap: 0.5 })
      .done()
  },
  ball: (x, y, s, random) => {
    const inks = pick(random, [[RED_INK, SUN, BLUE_INK], [GREEN, SUN, RED_INK], [BLUE_INK, RED_INK, SKY]])
    const k = createSketch(x, y, s, { lean: random() * 90 - 45 }).round(0, -5, 5)
    for (const [i, [from, to]] of [[-1, -0.55], [-0.1, 0.45], [0.8, 1]].entries()) {
      const edge = (t) => Array.from({ length: 11 }, (_, j) => [Math.cos(((j / 10 - 0.5) * Math.PI)) * 5 * t, -5 + Math.sin((j / 10 - 0.5) * Math.PI) * 5])
      k.shape([...edge(from), ...edge(to).reverse()], { ink: inks[i], gap: 0.5, angle: 70 })
    }
    return k.done()
  },
  chair: (x, y, s, random) => {
    const [a, b] = pick(random, STRIPES)
    const k = createSketch(x, y, s)
    k.line([[-9, 0], [7, -22]]).line([[9, 0], [-8, -9]]).line([[10, 0], [-7, -9]]).line([[-8, 0], [8, -22]])
    const p = (t, side) => [(-6 + 13 * t) + side * 5, -7 - 15 * t - Math.sin((1 - t) * Math.PI) * -3]
    for (let i = 0; i < 6; i += 1) {
      const ink = i % 2 ? b : a
      k.shape([p(i / 6, 0), p((i + 1) / 6, 0), p((i + 1) / 6, 1), p(i / 6, 1)], ink === null ? {} : { ink, gap: 0.5, angle: 10 })
    }
    return k.done()
  },
  board: (x, y, s, random) => {
    const [a, b] = pick(random, [[SUN, RED_INK], [SKY, BLUE_INK], [RED_INK, SUN], [GREEN, SUN]])
    const side = (w) => Array.from({ length: 15 }, (_, i) => [Math.sin((i / 14) * Math.PI) ** 0.7 * w, 2 - (i / 14) * 42])
    const k = createSketch(x, y, s, { lean: (random() - 0.5) * 16 })
    k.shape([...side(-5), ...side(5).reverse()], { ink: a, gap: 0.55, angle: 85 })
    k.shape([[-4.9, -14], [-4.9, -18], [4.9, -23], [4.9, -19]], { ink: b, gap: 0.45, angle: 0 })
    return k.line([[0, 1], [0, -39]]).done()
  },
  cooler: (x, y, s, random) => createSketch(x, y, s)
    .shape([[-8, 0], [-8, -9], [8, -9], [8, 0]], { ink: pick(random, [BLUE_INK, RED_INK, GREEN]), gap: 0.55, angle: 90 })
    .shape([[-8.6, -9], [-8.6, -12], [8.6, -12], [8.6, -9]])
    .line([[-5, -12], [-5, -15], [5, -15], [5, -12]]).done(),
  palm: (x, y, s, random) => {
    const k = createSketch(x, y, s, { lean: (random() - 0.5) * 14 })
    const mid = (t) => Math.sin(t * 2.2) * 6
    const trunk = Array.from({ length: 12 }, (_, i) => i / 11)
    k.shape([...trunk.map((t) => [mid(t) - 2.6 + t, -t * 58]), ...[...trunk].reverse().map((t) => [mid(t) + 2.6 - t, -t * 58])], { ink: BROWN, gap: 0.7, angle: 15 })
    for (const angle of [200, 340, 235, 305, 165, 15]) {
      const [c, d] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)]
      const spine = (t) => [mid(1) + c * 23 * t, -58 + d * 15 * t + t * t * 15]
      const frond = (w) => Array.from({ length: 13 }, (_, i) => {
        const [px, py] = spine(i / 12)
        return [px, py + w * Math.sin((i / 12) * Math.PI) * (i % 2 ? 1 : 0.55)]
      })
      k.shape([...frond(-3.2), ...frond(4.2).reverse()], { ink: GREEN, gap: 0.6, angle: angle + 60 })
    }
    return k.round(mid(1) - 2, -56, 2, 2, { ink: BROWN, gap: 0.45 }).round(mid(1) + 2, -55.5, 2, 2, { ink: BROWN, gap: 0.45 }).done()
  },
  windbreak: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (let i = 0; i < 14; i += 1) {
      const p = (t, h) => [-28 + 56 * t, -h + Math.sin(t * Math.PI * 4) * 0.8]
      k.shape([p(i / 14, 1), p((i + 1) / 14, 1), p((i + 1) / 14, 14), p(i / 14, 14)], i % 2 ? {} : { ink: RED_INK, gap: 0.5, angle: 90 })
    }
    for (const px of [-28, -9.3, 9.3, 28]) k.shape([[px - 0.5, 1.5], [px - 0.5, -16.5], [px + 0.5, -16.5], [px + 0.5, 1.5]], { ink: BROWN, gap: 0.5 })
    return k.done()
  },
  lifeguard: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (const [a, b] of [[-11, -7], [11, 7]]) k.shape([[a - 0.8, 0], [b - 0.8, -40], [b + 0.8, -40], [a + 0.8, 0]])
    for (const h of [8, 16, 24]) k.line([[-11 + h * 0.1, -h], [11 - h * 0.1, -h]])
    k.shape([[-10, -30], [-10, -33], [10, -33], [10, -30]], { ink: RED_INK, gap: 0.5, angle: 0 })
    k.shape([[-9, -40], [-9, -50], [9, -50], [9, -40]], { ink: SUN, gap: 0.6, angle: 0 })
    k.round(0, -45, 3.6).round(0, -45, 1.7, 1.7, { ink: RED_INK, gap: 0.4 })
    k.shape([[-13, -56], [-10, -62], [10, -62], [13, -56]], { ink: RED_INK, gap: 0.55, angle: 90 })
    return k.line([[-9, -50], [-9, -56]]).line([[9, -50], [9, -56]]).done()
  },
  icecream: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([[-0.6, -20], [-0.6, -44], [0.6, -44], [0.6, -20]])
    for (let i = 0; i < 6; i += 1) k.shape([[0, -52], [-20 + (i * 40) / 6, -40], [-20 + ((i + 1) * 40) / 6, -40]], i % 2 ? {} : { ink: i === 2 ? SUN : RED_INK, gap: 0.55, angle: 60 })
    k.shape([[-16, -5], [-16, -23], [16, -23], [16, -5]], { ink: SKY, gap: 0.8, angle: 0 })
    k.shape([[-17.5, -23], [-17.5, -26], [17.5, -26], [17.5, -23]])
    k.shape([[-2.4, -14], [0, -7], [2.4, -14]], { ink: SAND, gap: 0.5 }).round(0, -15.5, 2.8, 2.8, { ink: RED_INK, gap: 0.6 })
    for (const px of [-9, 9]) k.round(px, -4, 4.4).round(px, -4, 1.1).line([[px - 4.4, -4], [px + 4.4, -4]]).line([[px, -8.4], [px, 0.4]])
    return k.line([[16, -21], [21, -24]]).done()
  },
  crab: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (const m of [-1, 1]) for (let i = 0; i < 3; i += 1) k.line([[m * 3, -2.4], [m * (5 + i * 0.6), -3 + i], [m * (5.6 + i * 0.4), -0.8 + i * 0.5]], RED_INK)
    for (const m of [-1, 1]) k.line([[m * 3, -3.4], [m * 5.4, -5.4]], RED_INK).round(m * 6, -6.6, 1.5, 1.2, { ink: RED_INK, gap: 0.45 }).line([[m, -4.4], [m * 1.2, -6]]).round(m * 1.2, -6.3, 0.5)
    return k.round(0, -2.8, 3.8, 2.3, { ink: RED_INK, gap: 0.45 }).done()
  },
  starfish: (x, y, s, random) => createSketch(x, y, s, { lean: random() * 70 })
    .shape(Array.from({ length: 10 }, (_, i) => {
      const angle = (i / 10) * Math.PI * 2
      return [Math.sin(angle) * (i % 2 ? 1.4 : 3.8), -3 - Math.cos(angle) * (i % 2 ? 1.4 : 3.8)]
    }), { ink: pick(random, [RUST, SUN, RED_INK]), gap: 0.5 }).done({ flat: true }),
  bone: (x, y, s, random) => {
    const knob = (cx, cy, from) => oval(cx, cy, 1.3, 1.3, from, from + 250)
    return createSketch(x, y, s, { lean: random() * 60 - 30 })
      .shape([...knob(4.6, -2.9, 200), ...knob(4.6, -1.1, 270), ...knob(-4.6, -1.1, 20), ...knob(-4.6, -2.9, 90)]).done()
  }
}

// Things that float. They sit in the water at x, y.
export const FLOATS = {
  sailboat: (x, y, s, random) => {
    const [a] = pick(random, STRIPES)
    return createSketch(x, y, s)
      .shape([[0.6, -3], [0.6, -26], [13, -5]], { ink: a, gap: 0.6, angle: 60 })
      .shape([[-0.6, -4], [-0.6, -22], [-8, -5]])
      .shape([[-12, -3], [14, -3], [9, 2], [-8, 2]], { ink: BROWN, gap: 0.6, angle: 0 }).done()
  },
  buoy: (x, y, s) => createSketch(x, y, s)
    .shape([[-2.6, 0], [-1, -8], [1, -8], [2.6, 0]], { ink: RED_INK, gap: 0.5, angle: 0 }).round(0, -9, 1.1, 1.1, { ink: SUN, gap: 0.4 }).done(),
  duck: (x, y, s) => createSketch(x, y, s)
    .shape([[9.4, -13.4], [13.6, -12.4], [9.4, -11]], { ink: RED_INK, gap: 0.4 })
    .shape([...oval(0, -3, 11, 5, 0, 180), [-13, -8], [-5, -7], [2, -7], [4, -9]], { ink: SUN, gap: 0.6 })
    .round(6, -12, 4, 4, { ink: SUN, gap: 0.6 }).round(7.2, -12.8, 0.6).done()
}

export const gull = (x, y, size) => makeLine([
  ...oval(-size / 2, 0, size / 2, size * 0.32, 200, 350), ...oval(size / 2, 0, size / 2, size * 0.32, 190, 340)
].map(([px, py]) => ({ x: x + px, y: y + py })), { layer: INK })

export const pawPrint = (x, y, size) => [
  circle(x, y, size, { layer: SAND }),
  ...[-1.3, 0, 1.3].map((i) => circle(x + i * size * 0.9, y - size * (1.75 - Math.abs(i) * 0.3), size * 0.4, { layer: SAND, segment: 0.3 }))
]
