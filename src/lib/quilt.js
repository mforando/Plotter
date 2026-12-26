// Quilt blocks, in the tradition of Pennsylvania Dutch quilts and barn stars.
//
// quiltBlock(random) returns the patches of one block on a square from -0.5 to 0.5:
//
//   [{ points: [{ x, y }, ...], tone: 0 to 3 }]
//
// Tone 0 is plain cloth, and 3 is the darkest.

const TURN = Math.PI * 2
const at = (angle, radius) => ({ x: Math.cos(angle) * radius, y: Math.sin(angle) * radius })
const closed = (points) => [...points, points[0]]
const ring = (radius, count = 48) => closed(Array.from({ length: count }, (_, i) => at((i / count) * TURN, radius)))
const box = (a, b, c, d) => closed([{ x: a, y: b }, { x: c, y: b }, { x: c, y: d }, { x: a, y: d }])

// Pieced blocks, written as rows of little squares:
//   # dark   o middling   . plain
//   a b c d  a triangle in the top left, top right, bottom right or bottom left
//   h v      two triangles pointing in from the sides, or from the top and bottom
//   - _ [ ]  the top, bottom, left or right half
const PIECED = {
  'Ohio star': ['.v.', 'h#h', '.v.'],
  'Sawtooth star': ['.cd.', 'c##d', 'b##a', '.ba.'],
  'Churn dash': ['c_d', ']o[', 'b-a'],
  'Broken dishes': ['acac', 'bdbd', 'acac', 'bdbd'],
  'Nine patch': ['#.#', '.#.', '#.#'],
  'Jacobs ladder': ['#oa', 'o#o', 'co#'],
  'Friendship star': ['.a.', 'd#b', '.c.'],
  'Flying geese': ['cdcd', 'cdcd', 'cdcd', 'cdcd'],
  "Bear's paw": ['ab.ba', 'd#o#b', '.o#o.', 'a#o#c', 'dc.cd'],
  'Old maid': ['#aa.', 'c#a.', 'cc#a', '.cc#'],
  'Card trick': ['aob', 'o#o', 'doc'],
  'Checkers': ['#.#.#', '.#.#.', '#.#.#', '.#.#.', '#.#.#'],
  'Hourglass': ['hvh', 'vhv', 'hvh'],
  'Shoofly': ['a.b', '.#.', 'd.c'],
  'Mosaic': ['cdcd', 'b##a', 'c##d', 'baba'],
  'Windowpane': ['o]o', '-#-', 'o]o']
}

const pieced = (rows) => {
  const cell = 1 / rows.length
  const patches = []
  rows.forEach((row, j) => [...row].forEach((code, i) => {
    const [l, t] = [i * cell - 0.5, j * cell - 0.5]
    const [r, b] = [l + cell, t + cell]
    const [m, n] = [l + cell / 2, t + cell / 2]
    const tl = { x: l, y: t }
    const tr = { x: r, y: t }
    const br = { x: r, y: b }
    const bl = { x: l, y: b }
    const mid = { x: m, y: n }
    const add = (points, tone) => patches.push({ points: closed(points), tone })
    if (code === '#') add([tl, tr, br, bl], 3)
    else if (code === 'o') add([tl, tr, br, bl], 1)
    else if (code === '.') add([tl, tr, br, bl], 0)
    else if ('abcd'.includes(code)) {
      const halves = { a: [[bl, tl, tr], [tr, br, bl]], b: [[tl, tr, br], [br, bl, tl]], c: [[tr, br, bl], [bl, tl, tr]], d: [[br, bl, tl], [tl, tr, br]] }[code]
      add(halves[0], 3)
      add(halves[1], 0)
    } else if (code === 'h' || code === 'v') {
      add([tl, mid, bl], code === 'h' ? 3 : 1)
      add([tr, mid, br], code === 'h' ? 3 : 1)
      add([tl, tr, mid], code === 'v' ? 3 : 1)
      add([bl, br, mid], code === 'v' ? 3 : 1)
    } else {
      const halves = { '-': [box(l, t, r, n), box(l, n, r, b)], _: [box(l, n, r, b), box(l, t, r, n)], '[': [box(l, t, m, b), box(m, t, r, b)], ']': [box(m, t, r, b), box(l, t, m, b)] }[code]
      patches.push({ points: halves[0], tone: 3 }, { points: halves[1], tone: 0 })
    }
  }))
  return patches
}

// Strips round a middle square: light on two sides, dark on the other two
const logCabin = (rounds) => {
  const strip = 0.5 / (rounds + 0.6)
  let [l, t, r, b] = [-strip * 0.6, -strip * 0.6, strip * 0.6, strip * 0.6]
  const patches = [{ points: box(l, t, r, b), tone: 2 }]
  for (let i = 0; i < rounds; i += 1) {
    patches.push({ points: box(l, t - strip, r, t), tone: i % 2 }); t -= strip
    patches.push({ points: box(l - strip, t, l, b), tone: i % 2 }); l -= strip
    patches.push({ points: box(l, b, r, b + strip), tone: 3 - (i % 2) }); b += strip
    patches.push({ points: box(r, t, r + strip, b), tone: 3 - (i % 2) }); r += strip
  }
  return patches
}

// A star with folded points, half in shadow, as painted on barns
const barnStar = (count, inner, radius = 0.45) => {
  const patches = [{ points: ring(radius + 0.03), tone: 0 }]
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * TURN - TURN / 4
    const tip = at(angle, radius)
    patches.push({ points: closed([{ x: 0, y: 0 }, at(angle - TURN / count / 2, radius * inner), tip]), tone: 3 })
    patches.push({ points: closed([{ x: 0, y: 0 }, tip, at(angle + TURN / count / 2, radius * inner)]), tone: 1 })
  }
  return patches
}

// The pointed petals you get by walking a compass round a circle
const petal = (angle, length, width, steps = 10) => {
  const side = (sign) => Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const p = at(angle, length * t)
    const out = Math.sin(t * Math.PI) * width * sign
    return { x: p.x - Math.sin(angle) * out, y: p.y + Math.cos(angle) * out }
  })
  return closed([...side(1), ...side(-1).reverse().slice(1, -1)])
}
export const rosette = (petals, { radius = 0.44, width = 0.09, between = true } = {}) => [
  { points: ring(radius + 0.04), tone: 0 },
  { points: ring(radius), tone: 0 },
  ...Array.from({ length: petals }, (_, i) => ({ points: petal((i / petals) * TURN, radius, width), tone: 3 })),
  ...between ? Array.from({ length: petals }, (_, i) => {
    const middle = at(((i + 0.5) / petals) * TURN, radius * 0.78)
    return { points: ring(radius * 0.11, 14).map((p) => ({ x: p.x + middle.x, y: p.y + middle.y })), tone: 1 }
  }) : []
]

const heart = (x, y, size) => closed(Array.from({ length: 36 }, (_, i) => {
  const t = (i / 36) * TURN
  return { x: x + (size * 16 * Math.sin(t) ** 3) / 17, y: y - (size * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 17 }
}))

// Four hearts, tips together
const hearts = () => [0, 1, 2, 3].flatMap((i) => [[0.17, 3], [0.09, 0]].map(([size, tone]) => ({
  points: heart(0, -0.24, size).map(({ x, y }) => {
    const angle = (i * TURN) / 4 + TURN / 8
    return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) }
  }),
  tone
}))).concat([{ points: ring(0.05, 16), tone: 2 }])

// A tulip on a stem, as on painted dower chests
const tulip = () => {
  const mirror = (points) => points.map(({ x, y }) => ({ x: -x, y }))
  const leaf = closed([{ x: 0, y: 0.42 }, { x: 0.12, y: 0.34 }, { x: 0.27, y: 0.12 }, { x: 0.3, y: 0.02 }, { x: 0.2, y: 0.1 }, { x: 0.07, y: 0.22 }, { x: 0, y: 0.34 }])
  const side = closed([{ x: 0, y: 0.06 }, { x: 0.13, y: 0.01 }, { x: 0.21, y: -0.14 }, { x: 0.27, y: -0.38 }, { x: 0.15, y: -0.28 }, { x: 0.08, y: -0.12 }])
  return [
    { points: box(-0.46, -0.46, 0.46, 0.46), tone: 0 },
    { points: leaf, tone: 1 }, { points: mirror(leaf), tone: 1 },
    { points: box(-0.013, 0.04, 0.013, 0.36), tone: 0 },
    { points: side, tone: 3 }, { points: mirror(side), tone: 3 },
    { points: closed([{ x: 0, y: 0.06 }, { x: 0.075, y: -0.12 }, { x: 0, y: -0.42 }, { x: -0.075, y: -0.12 }]), tone: 2 }
  ]
}

// Diamonds that read as a stack of cubes
const cubes = () => {
  const patches = []
  const h = 1 / 6
  for (let j = 0; j < 4; j += 1) {
    for (let i = 0; i < 4; i += 1) {
      const [x, y] = [-0.5 + (i + (j % 2 ? 0.5 : 0)) * (1 / 3), -0.5 + j * h * 2]
      const inside = (points) => points.map((p) => ({ x: Math.min(0.5, Math.max(-0.5, p.x)), y: Math.min(0.5, Math.max(-0.5, p.y)) }))
      const [w, q] = [1 / 6, h * 0.66]
      const add = (points, tone) => patches.push({ points: closed(inside(points)), tone })
      add([{ x, y: y - q }, { x: x + w, y }, { x, y: y + q }, { x: x - w, y }], 0)
      add([{ x: x - w, y }, { x, y: y + q }, { x, y: y + q + h }, { x: x - w, y: y + h }], 1)
      add([{ x: x + w, y }, { x, y: y + q }, { x, y: y + q + h }, { x: x + w, y: y + h }], 3)
    }
  }
  return patches.filter(({ points }) => Math.max(...points.map((p) => p.x)) - Math.min(...points.map((p) => p.x)) > 0.02 && Math.max(...points.map((p) => p.y)) - Math.min(...points.map((p) => p.y)) > 0.02)
}

// Quarter circles that wander across the block
const drunkardsPath = (random) => Array.from({ length: 16 }, (_, n) => {
  const [i, j] = [n % 4, Math.floor(n / 4)]
  const [x, y, s] = [i / 4 - 0.5, j / 4 - 0.5, 0.25]
  const corner = Math.floor(random() * 4)
  const [cx, cy] = [x + (corner % 2) * s, y + (corner > 1 ? s : 0)]
  const [sx, sy] = [corner % 2 ? -1 : 1, corner > 1 ? -1 : 1]
  const pie = closed([{ x: cx, y: cy }, ...Array.from({ length: 9 }, (__, k) => {
    const p = at((k / 8) * (TURN / 4), s * 0.72)
    return { x: cx + p.x * sx, y: cy + p.y * sy }
  })])
  const dark = (i + j) % 2
  return [{ points: box(x, y, x + s, y + s), tone: dark ? 2 : 0 }, { points: pie, tone: dark ? 0 : 3 }]
}).flat()

const NAMES = Object.keys(PIECED)
export const QUILT_KINDS = [...NAMES, 'log', 'log', 'star', 'star', 'star', 'rosette', 'rosette', 'hearts', 'tulip', 'cubes', 'path']

export const quiltBlock = (random, kind = QUILT_KINDS[Math.floor(random() * QUILT_KINDS.length)]) => {
  if (PIECED[kind]) return pieced(PIECED[kind])
  if (kind === 'log') return logCabin(3 + Math.floor(random() * 3))
  if (kind === 'star') {
    const count = [5, 6, 8, 8, 12][Math.floor(random() * 5)]
    return barnStar(count, { 5: 0.42, 6: 0.56, 8: 0.52, 12: 0.68 }[count])
  }
  if (kind === 'rosette') return random() < 0.6 ? rosette(6) : rosette(12, { width: 0.05, between: false })
  if (kind === 'hearts') return hearts()
  if (kind === 'tulip') return tulip()
  if (kind === 'cubes') return cubes()
  return drunkardsPath(random)
}
