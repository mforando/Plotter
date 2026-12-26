import { curve } from './engrave.js'
import { BLUE_INK, GREEN, GREY, INK, RED_INK, BROWN, RUST, SAND, SKY, SUN, createSketch, oval } from './beach.js'

// Little scenes to find on a second look. Each is an item like those in beach.js.
// On the sand they are about one dog tall at scale 1.

const wave = (from, to, y, size, bumps) => Array.from({ length: 25 }, (_, i) => [from + ((to - from) * i) / 24, y - Math.abs(Math.sin((i / 24) * Math.PI * bumps)) * size])
// Round off the corners
const soft = (points) => curve(points.map(([x, y]) => ({ x, y })), { closed: true, steps: 5 }).map((p) => [p.x, p.y])
const flip = (points) => points.map(([x, y]) => [-x, y])

export const STORIES = {
  // The only cat on the beach, in a very poor dog disguise
  cat: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape(soft([[5, -1], [10, -3], [12.4, -7], [11.6, -12], [13, -14.4], [15, -12], [15.4, -7], [12.6, -1.6], [6, 1]]), { ink: RUST, gap: 0.5 })
    k.shape([...oval(0, -7, 6.4, 8, 180, 360), [6.6, 0], [-6.6, 0]], { ink: RUST, gap: 0.55, angle: 0 })
    for (const m of [-1, 1]) k.shape([[m * 6.6, -19], [m * 7, -26], [m * 2, -22.6]], { ink: RUST, gap: 0.45 })
    k.round(0, -18, 7.4, 6.4, { ink: RUST, gap: 0.55, angle: 0 })
    for (const m of [-1, 1]) k.round(m * 2.9, -19, 1.7, 1.9).round(m * 2.9, -19, 0.45, 1.5).line([[m * 3, -15.6], [m * 9, -14.8]]).line([[m * 3, -15], [m * 9, -13]])
    // The false nose, on elastic, and ears on a headband
    k.line([[-7.2, -17.4], [0, -15.6], [7.2, -17.4]]).round(0, -15.4, 2.3, 1.7, { ink: INK, gap: 0.35 })
    k.line(oval(0, -20, 7.2, 5, 195, 345), RED_INK)
    for (const m of [-1, 1]) {
      const ear = [[4.6, -24.2], [8.8, -24], [11, -17], [9.4, -12.6], [7.2, -17]]
      k.shape(soft(m > 0 ? ear : flip(ear)), { ink: BROWN, gap: 0.45, angle: 80 })
    }
    k.round(-2.6, -0.8, 2.4, 1.4).round(2.6, -0.8, 2.4, 1.4)
    return k.done()
  },
  // Head first after a bone. Only the back half shows
  digger: (x, y, s) => {
    const k = createSketch(x, y, s)
    // Tail first, then the round behind, the far leg and the near one
    k.shape(soft([[9, -14], [11, -19], [15, -22.4], [16.4, -21], [14, -17], [12, -12]]), { ink: BROWN, gap: 0.45 })
    k.shape(soft([[-3, -3], [-1, -10], [4, -15.4], [10, -15.8], [13.4, -11], [13.6, -5], [9, -3], [2, -1]]))
    k.shape(soft([[1.6, -11], [4.6, -14.4], [9, -13.6], [9.4, -9.4], [5.4, -7.6], [2, -8.4]]), { ink: BROWN, gap: 0.45 })
    k.shape(soft([[4.4, -6], [7.6, -6], [7.4, -1.4], [8.6, 0.4], [4, 0.4]]))
    k.shape(soft([[9.6, -9], [13.6, -8], [13.4, -2], [15, 0.6], [9.4, 0.6], [10, -3]]))
    for (const u of [11.6, 13]) k.line([[u, 0.4], [u + 0.2, -0.8]])
    // The hole and the heap
    k.shape(soft([[-14, 1], [-11, -4], [-6, -7.4], [-1, -6], [3, -2], [4.6, 1]]), { ink: SAND, gap: 0.55, angle: 20 })
    k.line([[-8, -4], [-6.4, -3.4]], RUST).line([[-4, -2], [-2.4, -2.2]], RUST).line([[-10, -1.4], [-8, -1]], RUST)
    for (const [a, b] of [[-6, -10], [-9, -13], [-12, -9], [-7, -15], [-14, -14], [-10.5, -17], [-4.4, -13]]) k.round(a, b, 0.55, 0.45, { ink: SAND, gap: 0.3 })
    for (const m of [0, 1.6]) k.line([[16.6 + m, -22.6 + m], [18.8 + m, -21 + m]])
    return k.done()
  },
  // Treasure, and it is all tennis balls
  treasure: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([[-12, 1], [-9, -3], [9, -3], [13, 1]], { ink: SAND, gap: 0.5, angle: 10 })
    k.shape([[-8, -9], [-9.4, -16], [-6, -19.6], [5, -19.6], [8.6, -16], [8, -9]], { ink: BROWN, gap: 0.5, angle: 0 })
    for (const [a, b, r] of [[-5, -10.4, 2.1], [-1, -11.6, 2.3], [3.4, -10.6, 2.2], [6, -9.4, 1.7], [1, -9, 2], [-3.4, -8.8, 2]]) k.round(a, b, r, r, { ink: SUN, gap: 0.4 }).line(oval(a - r, b, r, r, 310, 410), GREEN)
    k.shape([[-8.4, 0], [-8.4, -8.6], [8.4, -8.6], [8.4, 0]], { ink: BROWN, gap: 0.5, angle: 0 })
    for (const u of [-5.4, 4.2]) k.shape([[u, 0], [u, -8.6], [u + 1.2, -8.6], [u + 1.2, 0]], { ink: SUN, gap: 0.4 })
    return k.shape([[-1.4, -4], [-1.4, -7.4], [1.4, -7.4], [1.4, -4]], { ink: SUN, gap: 0.4 }).round(0, -5.8, 0.4).round(12, -1, 1.8, 1.8, { ink: SUN, gap: 0.4 }).done()
  },
  // A cart with a very large sausage on the roof
  hotdogs: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (const u of [-13, 13]) k.shape([[u - 0.6, -12], [u - 0.6, -33], [u + 0.6, -33], [u + 0.6, -12]])
    for (let i = 0; i < 8; i += 1) k.shape([[-17 + i * 4.25, -31], [-14 + i * 3.5, -37], [-10.5 + i * 3.5, -37], [-12.75 + i * 4.25, -31], [-14.9 + i * 4.25, -29.4]], i % 2 ? {} : { ink: SUN, gap: 0.5, angle: 90 })
    k.shape([...oval(-11, -41, 3.6, 3.4, 90, 270), ...oval(11, -41, 3.6, 3.4, 270, 450)], { ink: SAND, gap: 0.55 })
    k.shape([...oval(-13, -43, 3, 2.5, 90, 270), ...oval(13, -43, 3, 2.5, 270, 450)], { ink: RUST, gap: 0.45, angle: 0 })
    k.line(Array.from({ length: 29 }, (_, i) => [-12 + (i * 24) / 28, -43 + Math.sin(i * 1.6) * 1.5]), SUN)
    k.shape([[-15, -5], [-15, -17], [15, -17], [15, -5]], { ink: RED_INK, gap: 0.6, angle: 90 }).shape([[-16.4, -17], [-16.4, -19.4], [16.4, -19.4], [16.4, -17]])
    k.shape([...oval(-4, -11, 1.6, 1.5, 90, 270), ...oval(4, -11, 1.6, 1.5, 270, 450)], { ink: SAND, gap: 0.45 })
    k.shape([[9, -19.4], [9, -24], [9.8, -25.4], [10.6, -24], [10.6, -19.4]], { ink: RED_INK, gap: 0.4 }).shape([[11.8, -19.4], [11.8, -24], [12.6, -25.4], [13.4, -24], [13.4, -19.4]], { ink: SUN, gap: 0.4 })
    for (const u of [-9, 9]) k.round(u, -4, 4.2).round(u, -4, 1).line([[u - 4.2, -4], [u + 4.2, -4]]).line([[u, -8.2], [u, 0.2]])
    return k.done()
  },
  // Volleyball, with a net and a ball in the air
  net: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (let i = 1; i < 20; i += 1) k.line([[-24 + i * 2.4, -27], [-24 + i * 2.4, -15]], GREY)
    for (let i = 0; i < 6; i += 1) k.line(Array.from({ length: 9 }, (_, j) => [-24 + j * 6, -27 + i * 2.4 + Math.sin((j / 8) * Math.PI) * 0.9]), i ? GREY : INK)
    for (const u of [-24, 24]) k.shape([[u - 0.7, 0], [u - 0.7, -29], [u + 0.7, -29], [u + 0.7, 0]], { ink: SUN, gap: 0.4 })
    return k.round(6, -36, 3.2).line(oval(3, -36, 3.4, 4, 310, 410)).line(oval(9, -36, 3.4, 4, 130, 230)).line([[2.8, -36], [9.2, -36]]).done()
  },
  // Music, loud enough to see
  radio: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([[-9, 0], [-9, -10], [9, -10], [9, 0]], { ink: GREY, gap: 0.55, angle: 0 }).line([[-6, -10], [-6, -13], [6, -13], [6, -10]])
    for (const u of [-5.2, 5.2]) k.round(u, -4.6, 3.3).round(u, -4.6, 2.2, 2.2, { ink: INK, gap: 0.45 }).round(u, -4.6, 0.8)
    k.shape([[-1.4, -8.6], [-1.4, -6], [1.4, -6], [1.4, -8.6]], { ink: SUN, gap: 0.4 })
    for (const [u, v, m] of [[-9, -19, 0], [3, -22, 1], [11, -17, 0]]) {
      k.round(u, v, 1.4, 1.1, { ink: INK, gap: 0.3 }).line([[u + 1.3, v], [u + 1.3, v - 6]])
      if (m) k.round(u + 5, v - 0.6, 1.4, 1.1, { ink: INK, gap: 0.3 }).line([[u + 6.3, v - 0.6], [u + 6.3, v - 6.6], [u + 1.3, v - 6], [u + 1.3, v - 5.2], [u + 6.3, v - 5.8]])
      else k.line([[u + 1.3, v - 6], [u + 3.8, v - 4], [u + 3, v - 2.6]])
    }
    return k.done()
  },
  // An easel with a portrait of someone we know
  easel: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([[-8, 0], [-1, -32], [0.4, -32], [-6.6, 0]], { ink: BROWN, gap: 0.5 }).shape([[8, 0], [1, -32], [-0.4, -32], [6.6, 0]], { ink: BROWN, gap: 0.5 })
    k.shape([[-9, -9], [-9, -28], [9, -28], [9, -9]]).shape([[-10, -7.4], [-10, -9], [10, -9], [10, -7.4]], { ink: BROWN, gap: 0.4 })
    k.shape([[-9, -9], [-9, -14], [9, -14], [9, -9]], { ink: SAND, gap: 0.6, angle: 0 })
    k.round(0, -18.6, 4.6, 5.2)
    for (const m of [-1, 1]) {
      const ear = [[2, -23], [5, -23], [7.4, -18], [6, -13], [4, -15], [3.4, -19.6]]
      k.shape(soft(m > 0 ? ear : flip(ear)), { ink: INK, gap: 0.42, angle: 90 })
      k.round(m * 1.8, -18.8, 0.5, 0.6, { ink: INK, gap: 0.3 })
    }
    k.round(0, -16.4, 1.3, 1, { ink: INK, gap: 0.3 }).line([[0, -15.4], [0, -14.6]]).line(oval(0, -15.2, 2, 1.3, 20, 160)).line([[-3.6, -13.4], [3.6, -13.4]], RED_INK)
    return k.done()
  },
  // Someone has built a kennel out of sand
  kennel: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([[-13, 0], [-13, -15], [13, -15], [13, 0]], { ink: SAND, gap: 0.6, angle: 25 })
    k.shape([[-16, -14], [0, -27], [16, -14]], { ink: SAND, gap: 0.6, angle: 150 })
    for (let row = 1; row < 5; row += 1) k.line(Array.from({ length: 19 }, (_, i) => { const w = 16 - row * 2.9; return [-w + (w * 2 * i) / 18, -14 - row * 2.35 + Math.abs(Math.sin((i / 18) * Math.PI * (9 - row))) * 1] }), RUST)
    k.shape([[-5, 0], [-5, -7], ...oval(0, -7, 5, 5, 180, 360), [5, 0]], { ink: BROWN, gap: 0.42, angle: 0 })
    k.shape([[-4.6, -15.4], [-4.6, -18.6], [4.6, -18.6], [4.6, -15.4]])
    k.shape([...oval(-2, -17.6, 0.8, 0.8, 90, 360), ...oval(2, -17.6, 0.8, 0.8, 180, 450), ...oval(2, -16.4, 0.8, 0.8, 270, 540), ...oval(-2, -16.4, 0.8, 0.8, 0, 270)])
    return k.line([[0, -27], [0, -34]]).shape([[0, -34], [6, -32.2], [0, -30.4]], { ink: BLUE_INK, gap: 0.45, angle: 0 }).done()
  }
}

// In the water. y is the waterline.
export const SEA_STORIES = {
  octopus: (x, y, s) => {
    const k = createSketch(x, y, s)
    // One arm for each thing it has borrowed
    const arms = [[-6, -17, -13, 1], [-3, -11, -21, 2], [3, 12, -20, 0], [6, 18, -12, 3]]
    for (const [from, u, v, thing] of arms) {
      const side = Math.sign(from)
      const at = (t, w) => [from + (u - from) * t + Math.sin(t * Math.PI) * side * 3.6 + w * (1 - t * 0.6), v * t * t + w * 0.35 * (1 - t)]
      const steps = Array.from({ length: 13 }, (_, i) => i / 12)
      if (thing === 0) k.shape([[u - 1.6, v - 2], [u, v + 4], [u + 1.6, v - 2]], { ink: SAND, gap: 0.4 }).round(u, v - 3.4, 2.2, 2, { ink: RED_INK, gap: 0.4 })
      if (thing === 1) k.round(u, v - 3, 3, 3, { ink: SUN, gap: 0.45 })
      if (thing === 2) k.shape([[u - 5, v - 2], ...oval(u, v - 2, 5, 5, 180, 360)], { ink: BLUE_INK, gap: 0.45 }).line([[u, v - 2], [u, v + 4]])
      if (thing === 3) k.shape([[u - 1.6, v + 2], [u - 1.6, v - 5], [u + 1.6, v - 5], [u + 1.6, v + 2]], { ink: GREEN, gap: 0.4 }).line([[u, v - 5], [u + 1.4, v - 8.4]], RED_INK)
      k.shape([...steps.map((t) => at(t, -1.3)), ...[...steps].reverse().map((t) => at(t, 1.3))], { ink: RED_INK, gap: 0.55, angle: 40 })
    }
    k.shape([...oval(0, -9, 7.4, 8.4, 180, 360), [6, -2], [6.6, 0.6], [-6.6, 0.6], [-6, -2]], { ink: RED_INK, gap: 0.55, angle: 20 })
    for (const m of [-1, 1]) k.round(m * 2.6, -8, 1.9, 2.1).round(m * 2.2, -7.6, 0.7, 0.9, { ink: INK, gap: 0.3 })
    return k.line(oval(0, -4.8, 2.6, 1.6, 20, 160)).line(wave(-12, 12, 1, 1, 6), BLUE_INK).done()
  },
  // A shark that only wants to join in
  shark: (x, y, s) => createSketch(x, y, s)
    .shape([[-5, 0], [-1, -9], [2.6, -12], [3, -6], [5, 0]], { ink: GREY, gap: 0.5, angle: 60 })
    .shape([[-2.6, -12.4], [2.4, -18.6], [5.4, -11.6]], { ink: SUN, gap: 0.42, angle: 20 }).round(2.4, -18.8, 1.1, 1.1, { ink: RED_INK, gap: 0.35 })
    .line(wave(-11, 11, 1, 1, 6), BLUE_INK).done(),
  whale: (x, y, s) => {
    const k = createSketch(x, y, s)
    k.shape([...oval(0, 0, 17, 11, 180, 330), [17, -8], [20, -13], [16, -17], [21.6, -17], [24, -20], [25, -15], [29, -14.6], [24, -11.6], [22, -4], [18, 0]], { ink: BLUE_INK, gap: 0.6, angle: 8 })
    k.shape([[-17, 0], [-15, -3.6], [-8, -2], [0, -1.4], [6, 0]]).round(-10.6, -5.4, 0.7)
    for (const u of [-3, -1.2, 1.2, 3]) k.line(Array.from({ length: 9 }, (_, i) => [-3 + u * (i / 8) * 1.6, -11 - Math.sin((i / 8) * 2.3) * 7]), SKY)
    return k.line(wave(-21, 25, 1, 1.1, 10), BLUE_INK).done()
  },
  bottle: (x, y, s) => createSketch(x, y, s, { lean: 24 })
    .shape([[-2, 1], [-2, -7], [-0.8, -9.4], [-0.8, -12], [0.8, -12], [0.8, -9.4], [2, -7], [2, 1]], { ink: GREEN, gap: 0.75, angle: 90 })
    .shape([[-1, -0.6], [-1, -6], [1, -6], [1, -0.6]]).line([[-0.6, -4.6], [0.6, -4.6]]).line([[-0.6, -3.2], [0.6, -3.2]]).shape([[-0.7, -12], [-0.6, -13.6], [0.6, -13.6], [0.7, -12]], { ink: BROWN, gap: 0.3 })
    .line(wave(-6, 7, 0.6, 0.9, 4), BLUE_INK).done(),
  // Pirates, under a skull and dog bones
  pirates: (x, y, s) => {
    const k = createSketch(x, y, s)
    for (const [u, h] of [[-10, 26], [2, 33], [13, 24]]) {
      k.line([[u, -5], [u, -h - 5]])
      for (const [low, high, w] of [[0.22, 0.58, 6], [0.62, 0.9, 4.6]]) {
        k.shape([[u - w * 0.8, -5 - h * high], [u + w * 0.8, -5 - h * high], ...oval(u + w, -5 - h * (low + high) / 2, 1.8, (h * (high - low)) / 2, 280, 440), [u - w, -5 - h * low]])
        for (const t of [0.25, 0.5, 0.75]) k.line([[u - w * 0.8, -5 - h * (low + (high - low) * t)], [u + w * 1.05, -5 - h * (low + (high - low) * t)]], GREY)
      }
    }
    k.shape([[2, -38], [11, -39], [11, -32.6], [2, -32]], { ink: INK, gap: 0.6, angle: 0 }).round(6.4, -35.8, 1.6, 1.5).line([[3.6, -33.6], [9.4, -33.8]])
    k.shape([[-20, -8], [-14, -4.6], [14, -4.6], [19, -9], [21, -9], [17, 1], [-15, 1]], { ink: BROWN, gap: 0.55, angle: 0 })
    for (const u of [-10, -4, 2, 8]) k.round(u, -2, 0.9, 0.8, { ink: INK, gap: 0.3 })
    return k.line([[-20, -8], [-28, -12]]).line([[-28, -12], [-10, -31]]).line([[13, -29], [20, -9]]).line(wave(-21, 21, 1.4, 1, 9), BLUE_INK).done()
  }
}

// In the sky
export const SKY_STORIES = {
  balloon: (x, y, s) => {
    const k = createSketch(x, y, s)
    const rib = (t) => Array.from({ length: 13 }, (_, i) => {
      const a = (i / 12) * Math.PI * 0.86
      return [Math.sin(a) * 10 * t, -22 - Math.cos(a) * 11.5]
    })
    const inks = [RED_INK, SUN, SKY, SUN, RED_INK, SKY]
    ;[-1, -0.66, -0.3, 0.3, 0.66].forEach((from, i, all) => k.shape([...rib(from), ...rib(all[i + 1] ?? 1).reverse()], { ink: inks[i], gap: 0.5, angle: 70 + i * 10 }))
    k.line([[-4, -12], [-2.6, -5]]).line([[4, -12], [2.6, -5]])
    // Two passengers, ears flying
    for (const m of [-1, 1]) k.shape([[m * 2.4, -7.4], [m * 4.6, -9.6], [m * 3, -6]], { ink: BROWN, gap: 0.35 }).round(m * 1.5, -6.6, 1.4, 1.5).round(m * 1.4, -6.6, 0.3)
    return k.shape([[-3, -5], [3, -5], [2.4, 0], [-2.4, 0]], { ink: BROWN, gap: 0.42, angle: 0 }).done()
  },
  kite: (x, y, s) => {
    const k = createSketch(x, y, s, { lean: 24 })
    k.shape([[0, -9], [5.6, -1], [0, 0]], { ink: RED_INK, gap: 0.45 }).shape([[0, -9], [0, 0], [-5.6, -1]], { ink: SUN, gap: 0.45 }).shape([[0, 0], [5.6, -1], [0, 9]], { ink: BLUE_INK, gap: 0.45 }).shape([[0, 0], [0, 9], [-5.6, -1]], { ink: GREEN, gap: 0.45 })
    const tail = (t) => [Math.sin(t * 7) * 2.6, 9 + t * 17]
    k.line(Array.from({ length: 25 }, (_, i) => tail(i / 24)))
    for (const t of [0.25, 0.5, 0.75, 1]) {
      const [u, v] = tail(t)
      k.shape([[u, v], [u - 2, v - 1.2], [u - 2, v + 1.2]], { ink: RED_INK, gap: 0.35 }).shape([[u, v], [u + 2, v - 1.2], [u + 2, v + 1.2]], { ink: RED_INK, gap: 0.35 })
    }
    return k.done()
  },
  // Look twice at these clouds
  boneCloud: (x, y, s) => createSketch(x, y, s)
    .shape([...oval(-10, -3.4, 4.4, 4, 100, 330), ...oval(10, -3.4, 4.4, 4, 210, 440), ...oval(10, 3.4, 4.4, 4, 280, 510), ...oval(-10, 3.4, 4.4, 4, 30, 260)], { edge: SKY })
    .line(oval(-10.6, 4, 3.2, 2.6, 60, 200), SKY).line(oval(10.6, 4, 3.2, 2.6, 0, 120), SKY).line([[-5, 1.6], [4, 1.6]], SKY).done(),
  dogCloud: (x, y, s) => createSketch(x, y, s)
    .shape([...oval(-15, -2, 5, 4, 90, 260), ...oval(-7, -5.6, 6, 4.6, 195, 330), ...oval(3, -6, 5.4, 4.4, 200, 300), ...oval(9.6, -13, 3, 3.6, 170, 300), ...oval(14, -12, 5, 4.6, 260, 400), ...oval(20.4, -8, 3.4, 2.6, 270, 460), ...oval(14, -5, 4, 3, 40, 110), ...oval(12, 0, 4.4, 3.6, 290, 450), ...oval(3, 2, 6, 3, 40, 140), ...oval(-7, 2, 6, 3, 40, 140)], { edge: SKY })
    .line(oval(10.6, -8, 2.2, 4.4, 330, 540), SKY).round(16, -11.6, 0.5, 0.6, { edge: SKY }).line(oval(-6, -1, 5, 2.6, 30, 150), SKY).line(oval(5, -1.6, 4, 2.4, 30, 150), SKY).done(),
  cloud: (x, y, s) => createSketch(x, y, s)
    .shape([...oval(-9, 0, 5, 4, 90, 290), ...oval(-2, -4, 6, 5, 190, 350), ...oval(6, -1, 5.5, 4.5, 250, 450)], { edge: SKY })
    .line(oval(-6, 0.6, 4, 2, 40, 160), SKY).line(oval(2, -0.4, 5, 2.4, 30, 150), SKY).line(oval(7, 1.2, 3, 1.6, 20, 150), SKY).done()
}
