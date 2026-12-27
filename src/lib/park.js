import { BEACH_PENS, BLUE_INK, BROWN, GREEN, GREY, INK, RED_INK, RUST, SAND, SKY, SUN, createSketch, oval } from './beach.js'
import { handwrite } from './handwriting.js'
import { createRandom } from './random.js'

// Things to find in a park, for a crowd of dogs with one thing on their minds. Each is an item
// like those in beach.js, about one dog tall at scale 1.

// The beach pens, and a fresh green for the lawn. It is drawn first, so the darker inks go over it
export const FRESH = BEACH_PENS.length
export const PARK_PENS = [{ name: 'Fresh green', color: '#8cc152', width: 0.3 }, ...BEACH_PENS]
export const parkLayer = (ink) => (ink === FRESH ? 0 : ink + 1)

const pick = (random, list) => list[Math.floor(random() * list.length)]

// A ring with scalloped edges, for leaves
const leafy = (cx, cy, rx, ry, bump = 5) => {
  const bumps = Math.max(7, Math.round((Math.PI * (rx + ry)) / bump))
  return Array.from({ length: bumps * 6 }, (_, i) => {
    const angle = (i / (bumps * 6)) * Math.PI * 2
    const out = 1 + (Math.abs(Math.sin((i / 6) * Math.PI)) * 1.8 - 0.6) / Math.max(rx, ry)
    return [cx + Math.cos(angle) * rx * out, cy + Math.sin(angle) * ry * out]
  })
}

// Clumps of leaves, back to front: dark below, and fresh where the sun lands
const crown = (k, random, clumps) => {
  for (const [cx, cy, rx, ry, lit] of clumps) {
    k.shape(leafy(cx, cy, rx, ry), { ink: lit ? FRESH : GREEN, gap: lit ? 0.75 : 0.6, angle: lit ? 35 : 55 })
    for (let i = 0; i < rx * 1.1; i += 1) {
      const [angle, far] = [random() * Math.PI * 2, Math.sqrt(random()) * 0.78]
      const [u, v] = [cx + Math.cos(angle) * rx * far, cy + Math.sin(angle) * ry * far]
      k.line(oval(u, v, 1.5, 1.2, 20, 160), lit ? GREEN : INK)
    }
  }
}

const swirl = (k, x, y, s = 1) => {
  for (const [u, v, rx, ry] of [[0, -1, 3.1, 1.2], [0.2, -2.5, 2.2, 1], [0, -3.8, 1.4, 0.85]]) k.round(x + u * s, y + v * s, rx * s, ry * s, { ink: BROWN, gap: 0.4, angle: 0 })
  return k.shape([[-0.9, -4.3], [0.4, -6.1], [0.9, -4.2]].map(([u, v]) => [x + u * s, y + v * s]), { ink: BROWN, gap: 0.35 })
}

export const TREES = {
  // One long bough at `boughAt`, wide enough to stand on
  oak: (x, y, s) => {
    const k = createSketch(x, y, s)
    const random = createRandom(3)
    crown(k, random, [[-18, -50, 13, 10], [10, -57, 15, 10], [-4, -60, 15, 11]])
    k.shape([[-9, 1], [-5.4, -5], [-4.4, -22], [-15, -40], [-12, -41], [-3.4, -29], [-2.6, -46], [1, -46], [2, -30], [9, -31.4], [22, -31], [38, -33.6], [38, -31.6], [22, -27.6], [9, -26.6], [4.6, -22], [5.4, -5], [10, 1], [3, -0.6], [-2, 1.4]], { ink: BROWN, gap: 0.55, angle: 82 })
    for (const [u, v] of [[-2, -8], [1.6, -14], [-1, -20], [2.4, -4]]) k.line([[u, v], [u + 0.4, v - 4]])
    k.round(0.6, -17, 1.5, 2.2, { ink: INK, gap: 0.5 })
    crown(k, random, [[-24, -41, 11, 8], [14, -47, 11, 7], [-10, -45, 13, 8, 1], [2, -53, 13, 8, 1], [-19, -54, 10, 7, 1], [38, -33, 6, 4.4, 1]])
    return k.done()
  },
  round: (x, y, s, seed = 5) => {
    const k = createSketch(x, y, s)
    const random = createRandom(seed)
    k.shape([[-5, 1], [-3, -4], [-3, -20], [3, -20], [3, -4], [5.4, 1], [0, -0.4]], { ink: BROWN, gap: 0.55, angle: 82 })
    crown(k, random, [[-14, -22, 11, 8], [13, -22, 12, 8], [0, -19, 11, 7], [15, -33, 11, 9], [-15, -33, 11, 9, 1], [1, -31, 13, 10], [6, -42, 12, 9], [-6, -42, 11, 8, 1]])
    return k.done()
  },
  bush: (x, y, s, seed = 1) => {
    const k = createSketch(x, y, s)
    crown(k, createRandom(seed), [[-8, -5, 7, 5.4], [8, -5, 7, 5.4], [0, -8, 8, 6.4, seed % 2]])
    return k.done()
  }
}

const board = (k, s, x, y, [left, top, right, bottom], words, seed) => {
  k.shape([[left, bottom], [left, top], [right, top], [right, bottom]])
  const item = k.done()
  for (const [i, [text, height, layer = INK]] of words.entries()) {
    const line = top + ((bottom - top) * (i + 0.82)) / words.length
    const strokes = handwrite(text, { height: height * s, y: y + line * s, weight: 0, slant: 0.03, seed: seed + i, layer })
    const [low, high] = strokes.flatMap(({ points }) => points).reduce(([a, b], p) => [Math.min(a, p.x), Math.max(b, p.x)], [Infinity, -Infinity])
    const shift = x + ((left + right) / 2) * s - (low + high) / 2
    item.lines.push(...strokes.map((stroke) => ({ ...stroke, points: stroke.points.map((p) => ({ x: p.x + shift, y: p.y })) })))
  }
  return item
}

export const PARK_PROPS = {
  hydrant: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([[-5, 0], [-5, -2], [5, -2], [5, 0]], { ink: RED_INK, gap: 0.45, angle: 0 }).shape([[-3.6, -2], [-3.6, -13], [3.6, -13], [3.6, -2]], { ink: RED_INK, gap: 0.45, angle: 90 })
    for (const m of [-1, 1]) k.shape([[m * 3.6, -7.4], [m * 6, -7.4], [m * 6, -10.4], [m * 3.6, -10.4]], { ink: SUN, gap: 0.4 })
    return k.shape([...oval(0, -13, 4.4, 4, 180, 360)], { ink: RED_INK, gap: 0.45, angle: 0 }).round(0, -17.4, 1.1, 1, { ink: SUN, gap: 0.35 }).round(0, -8.8, 1.9, 1.9, { ink: SUN, gap: 0.4 }).done()
  },
  bench: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (const u of [-13, 13]) k.shape([[u - 0.8, 0], [u - 0.8, -17], [u + 0.8, -17], [u + 0.8, 0]], { ink: GREY, gap: 0.4 })
    for (const v of [-16, -12.4, -7]) k.shape([[-16, v], [-16, v - 2.6], [16, v - 2.6], [16, v]], { ink: BROWN, gap: 0.5, angle: 0 })
    return k.done()
  },
  // Nobody has emptied it for a while
  bin: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (const [u, v, ink] of [[-3, -16.6, BLUE_INK], [3.2, -16.4, INK], [0, -18.6, GREEN]]) k.shape([[u - 2.4, v + 2], [u - 2.6, v - 0.6], [u - 0.5, v - 2.4], [u - 1.3, v - 4.4], [u + 1.3, v - 4.4], [u + 0.5, v - 2.4], [u + 2.6, v - 0.6], [u + 2.4, v + 2]], { ink, gap: 0.4 })
    k.shape([[-4.8, 0], [-6, -14.4], [6, -14.4], [4.8, 0]], { ink: GREEN, gap: 0.5, angle: 90 }).shape([[-6.6, -14], [-6.6, -15.8], [6.6, -15.8], [6.6, -14]])
    k.round(0, -7.4, 3.2, 3.4)
    swirl(k, 0, -5.6, 0.68)
    return k.shape([[7, 0.6], [6.6, -2], [8.4, -3.2], [7.8, -4.6], [10, -4.6], [9.4, -3.2], [11, -2], [10.6, 0.6]], { ink: BLUE_INK, gap: 0.4 }).done()
  },
  bag: (x, y, s, random) => createSketch(x, y, s)
    .shape([[-2.8, 0], [-3.2, -3], [-0.7, -5.2], [-1.8, -7.6], [1.8, -7.6], [0.7, -5.2], [3.2, -3], [2.8, 0]], { ink: pick(random, [BLUE_INK, INK, GREEN, SKY]), gap: 0.42 }).done(),
  pile: (x, y, s) => swirl(createSketch(x, y, s), 0, 0, 1.1).done(),
  flowers: (x, y, s, random) => {
    const k = createSketch(x, y, s)
    const ink = pick(random, [SUN, RED_INK, SKY, undefined])
    for (const [u, v] of [[-4, -5], [0, -7.4], [4, -4.6]]) {
      k.line([[u * 0.6, 0], [u, v]], GREEN)
      for (let i = 0; i < 5; i += 1) k.round(u + Math.cos(i * 1.257) * 1.3, v + Math.sin(i * 1.257) * 1.3, 0.95, 0.95, ink === undefined ? {} : { ink, gap: 0.35 })
      k.round(u, v, 0.7, 0.7, { ink: ink === SUN ? RUST : SUN, gap: 0.3 })
    }
    return k.done()
  },
  tennis: (x, y, s) => createSketch(x, y, s).round(0, -2.4, 2.4, 2.4, { ink: SUN, gap: 0.4 }).line(oval(-2.2, -2.4, 2, 2.2, 310, 410), GREEN).done(),
  stick: (x, y, s, random) => createSketch(x, y, s, { lean: random() * 40 - 20 }).shape([[-7, 0], [-7, -1.4], [1, -1.4], [3.6, -4], [4.6, -3.2], [2.8, -1.3], [7.6, -1.2], [7.6, 0]], { ink: BROWN, gap: 0.4, angle: 0 }).done(),
  frisbee: (x, y, s, random) => createSketch(x, y, s).round(0, -1.6, 5, 1.9, { ink: pick(random, [RED_INK, BLUE_INK, SUN]), gap: 0.42, angle: 0 }).round(0, -2, 2.8, 0.8).done(),
  roll: (x, y, s) => createSketch(x, y, s)
    .shape([[-4, 0.6], [-4, -5], [4, -5], [4, 0], [13, 0.4], [18, -0.6], [18, 1.4], [13, 2.2]]).round(-4, -2.4, 1.5, 2.9).round(-4, -2.4, 0.5, 1, { ink: SAND, gap: 0.3 }).line([[8, 0.2], [8, 1.3]], GREY).line([[13, 0.4], [13, 2.2]], GREY).done()
}

export const PARK_STORIES = {
  // The only one with any manners is a cat, and she has brought her own tray
  cat: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([[8, -5], [12, -8], [12.6, -14], [10.6, -18], [12.8, -18.6], [15, -14], [14, -6], [9, -3]], { ink: RUST, gap: 0.45 })
    k.shape([...oval(0, -9, 7, 9, 180, 360), [7.6, -2], [-7.6, -2]], { ink: RUST, gap: 0.5, angle: 0 })
    for (const m of [-1, 1]) k.shape([[m * 6.8, -21], [m * 7.2, -28.6], [m * 2, -25]], { ink: RUST, gap: 0.45 })
    k.round(0, -20.4, 7.6, 6.4, { ink: RUST, gap: 0.5, angle: 0 })
    // Eyes shut, nose in the air
    for (const m of [-1, 1]) k.line(oval(m * 3.1, -21.6, 1.8, 1.3, 20, 160)).line([[m * 3, -18], [m * 10, -19]]).line([[m * 3, -17.4], [m * 10, -16.8]])
    k.shape([[-1, -19.2], [1, -19.2], [0, -18]], { ink: RED_INK, gap: 0.3 }).line(oval(-1, -17.8, 1, 0.9, 0, 160)).line(oval(1, -17.8, 1, 0.9, 20, 180))
    k.shape([[-14, -4.6], [-9, -6.6], [0, -5.8], [8, -6.8], [14, -4.6]], { ink: SAND, gap: 0.4, angle: 0 })
    return k.shape([[-14, 0], [-15.6, -5], [15.6, -5], [14, 0]], { ink: BLUE_INK, gap: 0.5, angle: 0 }).done()
  },
  // Holding its nose
  squirrel: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape(leafy(-7.4, -10, 4.6, 8, 4), { ink: RUST, gap: 0.45 })
    k.shape([...oval(0, -5, 4.6, 6, 180, 360), [5, 0], [-5, 0]], { ink: RUST, gap: 0.45, angle: 0 }).round(0.8, -4, 2.6, 3.4)
    for (const m of [-1, 1]) k.shape([[m * 1.2, -17], [m * 3.6, -20.4], [m * 4, -15.6]], { ink: RUST, gap: 0.4 })
    k.round(0, -13.4, 4.8, 4.2, { ink: RUST, gap: 0.45, angle: 0 })
    for (const m of [-1, 1]) k.round(m * 1.9, -14.2, 1.1, 1.3).round(m * 1.9, -14, 0.4, 0.5, { ink: INK, gap: 0.25 })
    return k.round(0.6, -11.6, 0.8, 0.6, { ink: INK, gap: 0.25 }).shape([[4.4, -7.4], [5.6, -6.4], [2, -10.6], [0.6, -11], [0.4, -10]], { ink: RUST, gap: 0.35 }).round(-2.2, 0, 2, 1.1).round(2.4, 0, 2, 1.1).done()
  },
  sign: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (const u of [-15, 15]) k.shape([[u - 0.9, 0], [u - 0.9, -20], [u + 0.9, -20], [u + 0.9, 0]], { ink: BROWN, gap: 0.45 })
    k.shape([[-23, -13], [-23, -37], [23, -37], [23, -13]], { ink: BROWN, gap: 0.5, angle: 0 })
    return board(k, s, x, y, [-21, -35.4, 21, -14.6], [['PLEASE PICK UP', 3.7, INK], ['AFTER', 3.7, INK], ['YOUR DOG', 4.4, RED_INK]], 5)
  },
  // Occupied
  portaloo: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([[-12, 0], [-12, -40], [12, -40], [12, 0]], { ink: BLUE_INK, gap: 0.6, angle: 90 }).shape([[-13.4, -40], [-10, -45], [10, -45], [13.4, -40]], { ink: SKY, gap: 0.55, angle: 0 })
    k.shape([[-8.6, 0], [-8.6, -36], [8.6, -36], [8.6, 0]], { ink: SKY, gap: 0.9, angle: 90 })
    // Two eyes and a nose at the window
    k.shape([[-6, -23], [-6, -33], [6, -33], [6, -23]], { ink: INK, gap: 0.42, angle: 0 })
    for (const m of [-1, 1]) k.round(m * 2.2, -29, 1.5, 1.8).round(m * 2.2, -28.6, 0.6, 0.8, { ink: INK, gap: 0.25 }).shape([[m * 1.2, -23], [m * 1.4, -24.4], [m * 3.6, -24.4], [m * 3.8, -23]])
    k.round(0, -26, 1.5, 1.1, { ink: INK, gap: 0.25 })
    k.round(5.8, -17.4, 1.4, 1.4, { ink: RED_INK, gap: 0.35 })
    for (const m of [-1, 1]) k.round(m * 1.6, -12.8, 0.7, 0.9)
    return k.round(0, -10, 2, 1.6).round(-2.8, -11.8, 0.7, 0.9).round(2.8, -11.8, 0.7, 0.9).done()
  },
  // A dung beetle who cannot believe its luck
  beetle: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.round(5.4, -6, 6, 6, { ink: BROWN, gap: 0.42, angle: 20 }).line(oval(4, -7.6, 2.4, 2, 190, 320)).line(oval(7.4, -4, 2, 1.6, 10, 130))
    for (const u of [-7.6, -5, -3]) k.line([[u, -2.4], [u - 1.2, 0]])
    k.line([[-1.8, -4], [0.6, -6.8]]).line([[-1.8, -3], [0.4, -3.6]])
    k.shape([...oval(-5.4, -2, 4.4, 4, 180, 360)], { ink: INK, gap: 0.45, angle: 60 }).round(-0.8, -3, 1.7, 1.5).round(-0.4, -3.3, 0.5, 0.6, { ink: INK, gap: 0.2 })
    for (const [u, v] of [[-10.6, -8], [-9, -11]]) k.line([[u, v], [u - 2.4, v - 0.8]])
    return k.done()
  },
  // Lunch was going so well
  picnic: (x, y, s) => {
    const k = createSketch(x, y, s)
    const p = (u, v) => [(u - 0.5) * 42 + (v - 0.5) * 9, -v * 14]
    k.shape([p(0, 0), p(1, 0), p(1, 1), p(0, 1)])
    for (let i = 0; i < 8; i += 1) for (let j = 0; j < 4; j += 1) if ((i + j) % 2) k.shape([p(i / 8, j / 4), p((i + 1) / 8, j / 4), p((i + 1) / 8, (j + 1) / 4), p(i / 8, (j + 1) / 4)], { ink: RED_INK, gap: 0.45, angle: 0 })
    k.line(oval(-10, -11, 5, 8, 180, 360)).shape([[-16, -4], [-16.6, -11], [-3.4, -11], [-4, -4]], { ink: SAND, gap: 0.42, angle: 45 })
    k.round(6, -5.4, 5.6, 2.2)
    swirl(k, 6, -5.2, 0.95)
    return k.shape([[13, -6], [13.4, -11], [16.6, -11], [17, -6]], { ink: SUN, gap: 0.4 }).done()
  }
}

// Bathroom furniture for one dog: what goes behind it, and what goes in front
export const throne = (x, y, s) => {
  const back = createSketch(x, y, s)
  back.shape([[-9, -13], [-9, -27], [9, -27], [9, -13]]).shape([[-10, -27], [-10, -29.4], [10, -29.4], [10, -27]]).line([[6, -24.4], [8.4, -24.4]], GREY)
  const front = createSketch(x, y, s)
  front.shape([[-4.4, 0], [-3, -5], [3, -5], [4.4, 0]]).shape([[-8, -10.6], ...oval(0, -10.6, 8, 7, 180, 0), [8, -10.6]])
  front.round(0, -10.8, 9, 2, { ink: SKY, gap: 0.5, angle: 0 })
  for (const m of [-1, 1]) front.round(m * 6.4, -8.6, 2.6, 1.7).line([[m * 6, -8.4], [m * 6, -7.2]]).line([[m * 7.4, -8.4], [m * 7.4, -7.2]])
  // The Daily Sniff
  const news = [[-9.4, -12], [-9, -22], [0, -20.8], [9, -22], [9.4, -12], [0, -11]]
  const item = board(front.shape(news).line([[0, -20.8], [0, -11]]), s, x, y, [-8, -20.4, -1.4, -17.4], [['WOOF', 1.9]], 2)
  for (const v of [-15.8, -14.4, -13]) item.lines.push(...[[-8, -1.4], [1.4, 8]].map(([a, b]) => ({ ...item.lines[0], layer: GREY, fill: false, stroke: true, points: [[a, v], [b, v]].map(([u, w]) => ({ x: x + u * s, y: y + w * s })) })))
  return { back: back.done(), front: item }
}

// Look twice at this cloud too
export const pooCloud = (x, y, s) => {
  const k = createSketch(x, y, s)
  for (const [cy, rx, ry] of [[0, 14, 4.6], [-6.4, 10, 4.2], [-12, 6.4, 3.6]]) k.shape(oval(0, cy, rx, ry), { edge: SKY })
  return k.shape([[-4, -14], [-1.6, -17.6], [2.6, -20.6], [2.6, -17], [4.4, -13.6]], { edge: SKY }).round(-3, -6.6, 0.7, 1, { edge: SKY }).round(3, -6.6, 0.7, 1, { edge: SKY }).line(oval(0, -5, 2.4, 1.6, 20, 160), SKY).done()
}

// A banner on a string, for the plane
export const banner = (x, y, s, text) => {
  const k = createSketch(x, y, s)
  k.shape([[-49, -5.4], [37, -5.4], [37, 5.4], [-49, 5.4], [-45, 0]]).line([[37, -5.4], [42, 0], [37, 5.4]]).line([[42, 0], [48, 0]])
  k.shape([[48, -1], [48, -5], [51, -5], [53, -1.6], [63, -2], [66, 0], [63, 2.4], [51, 1.4]], { ink: RED_INK, gap: 0.5, angle: 0 })
  k.shape([[55, 0.4], [52, 4], [54.6, 4], [59, 0.4]], { ink: SUN, gap: 0.45 }).line([[66.6, -3], [66.6, 3]])
  const strokes = handwrite(text, { x: x - 42.5 * s, y: y + 3 * s, height: 6 * s, weight: 0.3 * s, slant: 0.06, seed: 12, layer: INK })
  const item = k.done()
  item.lines.push(...strokes)
  return item
}
