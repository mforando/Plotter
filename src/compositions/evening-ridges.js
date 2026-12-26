import {
  BLUE, OCHRE, RED, barn, circle, clipToRect, contours, createNoise, createRandom, curve, farmhouse, geese, grass, laceFlower, makeLine, oldTree, rect, roundTree, sittingDog, spruce, toneHatch
} from '../lib/index.js'

const fine = (pen) => ({ ...pen, name: pen.name.replace('0.4', '0.3'), width: 0.3 })
const INDIGO = { name: 'Indigo 0.3', color: '#1d2850', width: 0.3 }
const [GOLD, ROSE, HILL, DARK] = [0, 1, 2, 3]
const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value))

export const design = {
  name: 'evening-ridges',
  page: 'A3 portrait',
  pens: [OCHRE, RED, BLUE].map(fine).concat(INDIGO),
  params: {
    seed: { value: 7, min: 1, max: 999, about: 'Change this for a different valley' },
    sunSize: { value: 23, min: 10, max: 45, about: 'Radius of the sun in mm' },
    ranges: { value: 5, min: 2, max: 8, about: 'Number of mountain ridges' },
    height: { value: 30, min: 10, max: 60, about: 'Height of the ridges in mm' },
    fields: { value: 5, min: 2, max: 7, about: 'Folds of farmland in the valley' },
    dog: { value: true, about: 'Someone to share the view with' },
    margin: { value: 20, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, sunSize, ranges, height, fields, dog, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const width = page.width - margin * 2
    const tall = page.height - margin * 2
    const right = margin + width
    const bottom = margin + tall
    const small = Math.min(width / 257, tall / 380)
    const X = (t) => margin + width * t
    const Y = (t) => margin + tall * t
    const lines = []
    const sun = { x: X(0.63), y: Y(0.375) }
    const radius = sunSize * small

    // 1. The sky: rings of light round the sun, broken by long clouds.
    // Gold near the sun, then rose, then the blue of the coming night
    const cloud = (x, y) => {
      const long = noise(x / (82 * small) + 3, y / (13 * small)) + noise(x / (30 * small), y / (6 * small) + 20) * 0.42
      return long - 0.24 + Math.max(0, (Y(0.06) - y) / tall)
    }
    const light = (x, y) => Math.hypot(x - sun.x, (y - sun.y) * 1.06) + noise(x / (40 * small), y / (24 * small) + 9) * 6 * small
    const levels = []
    for (let level = radius + 1.4 * small, gap = 0.95; level < tall; level += gap * small) {
      levels.push(level)
      gap = Math.min(2.5, gap * 1.013)
    }
    const sky = { x: margin, y: margin, width, height: tall * 0.52 }
    for (const { points } of contours(light, sky, levels, { cell: 1.6 * small })) {
      const far = Math.hypot(points[0].x - sun.x, points[0].y - sun.y) / small
      // The colours change over a few rings, not all at once
      const mix = far + (random() - 0.5) * 34
      const layer = mix < 62 ? GOLD : mix < 122 ? ROSE : HILL
      let run = []
      const finish = () => { if (run.length > 2) lines.push(makeLine(run, { layer })); run = [] }
      for (const p of points) cloud(p.x, p.y) < 0 ? run.push(p) : finish()
      finish()
    }
    // Clouds: lit from below, so their shading hangs from the top edge
    const cloudLevels = [0, 0.07, 0.16, 0.27, 0.4]
    cloudLevels.forEach((level, i) => {
      for (const { points } of contours(cloud, sky, [level], { cell: 1.6 * small })) {
        let run = []
        for (const p of points) {
          // Inner lines appear only on the side away from the sun
          const shaded = cloud(p.x, p.y - 1.5 * small) < cloud(p.x, p.y + 1.5 * small)
          if (i === 0 || shaded) { run.push(p); continue }
          if (run.length > 3) lines.push(makeLine(run, { layer: i < 2 ? ROSE : HILL }))
          run = []
        }
        const near = Math.hypot(points[0].x - sun.x, points[0].y - sun.y) < 80 * small
        if (run.length > 3) lines.push(makeLine(run, { layer: i === 0 ? (near ? GOLD : ROSE) : HILL }))
      }
    })
    lines.push(circle(sun.x, sun.y, radius, { layer: GOLD, fill: true }), circle(sun.x, sun.y, radius - 0.5, { layer: GOLD }))
    lines.push(...toneHatch(circle(sun.x, sun.y, radius).points, (p) => clamp((p.y - sun.y) / radius * 0.8 + 0.15), { gap: 0.8 * small, layer: GOLD, passes: [{ angle: 0, from: 0.1, to: 0.9 }] }))
    // The first stars, up in the dark
    for (let i = 0; i < 60; i += 1) {
      const p = { x: X(random()), y: Y(random() * 0.2) }
      if (cloud(p.x, p.y) > -0.12) continue
      const size = (0.5 + random() * 1.1) * small
      lines.push(circle(p.x, p.y, size * 1.7, { stroke: false, fill: true }))
      for (const turn of [0, Math.PI / 2]) lines.push(makeLine([{ x: p.x - Math.cos(turn) * size, y: p.y - Math.sin(turn) * size }, { x: p.x + Math.cos(turn) * size, y: p.y + Math.sin(turn) * size }], { layer: GOLD }))
    }

    // 2. The ridges, far to near. Strokes run down the slopes, and spurs catch the light
    const ridgeAt = (i, near) => (x) => {
      const u = (x - margin) / small
      const base = Y(0.385 + 0.125 * near)
      return base - (noise(u / 75, i * 9.1) * 0.95 + noise(u / 24, i * 9.1 + 50) * 0.28 + noise(u / 7, i * 9.1 + 90) * 0.07) * height * small * (1 - near * 0.35)
    }
    for (let i = 0; i < ranges; i += 1) {
      const near = i / Math.max(1, ranges - 1)
      const ridge = ridgeAt(i, near)
      const edge = []
      for (let x = margin; x <= right + 0.01; x += 0.8 * small) edge.push({ x, y: ridge(x) })
      const shape = [...edge, { x: right, y: Y(0.72) }, { x: margin, y: Y(0.72) }, edge[0]]
      const layer = near < 0.4 ? ROSE : HILL
      lines.push(makeLine(shape, { stroke: false, fill: true }), makeLine(edge, { layer }))
      // The slopes are folded into spurs, which run down and spread as they fall
      const relief = (x, drop) => {
        const u = (x - sun.x) * (1 - drop / (260 * small))
        return noise(u / (17 * small), i * 5.3 + drop / (60 * small)) + noise(u / (6.5 * small) + drop / (30 * small), i * 5.3 + 30) * 0.42
      }
      const slope = [...edge, ...[...edge].reverse().map((p) => ({ x: p.x, y: p.y + (34 + near * 12) * small })), edge[0]]
      const tone = (p) => {
        const drop = p.y - ridge(clamp(p.x, margin, right))
        const turn = (relief(p.x + small, drop) - relief(p.x - small, drop)) * (p.x < sun.x ? -1 : 1)
        // Mist fills the foot of each range
        const mist = clamp((drop / small - 13) / 24)
        return clamp(0.5 + turn * 2.1 + near * 0.12) * (1 - mist)
      }
      lines.push(...toneHatch(slope, tone, { gap: (0.95 - near * 0.12) * small, layer, step: 0.8, shortest: 1, passes: [{ angle: 63, from: 0.18, to: 0.72 }, { angle: 112, from: 0.5, to: 0.98 }] }))
      // Rose light lingers on the first blue ridge
      if (near >= 0.4 && near < 0.7) lines.push(...toneHatch(slope, (p) => 0.75 - tone(p), { gap: 1.5 * small, layer: ROSE, passes: [{ angle: 118, from: 0.35, to: 0.75 }] }).filter(({ points }) => points[0].y - ridge(clamp(points[0].x, margin, right)) < 14 * small))
      // On the nearer ridges you can make out the trees
      if (near > 0.45) {
        for (let x = margin + 1; x < right - 1; x += (1.4 + random() * 1.7) * small) {
          if (noise(x / (20 * small), i * 3 + 70) < -0.12) continue
          const tree = (2.2 + near * 3.2 + random() * 2.2) * small
          lines.push(...spruce(random, x, ridge(x) + 0.8, tree, { layer, light: x < sun.x ? 1 : -1 }))
        }
      }
    }
    // A skein of geese going home, right across the light
    lines.push(...geese(random, sun.x - 30 * small, sun.y - 52 * small, 15, 4.3 * small, { layer: DARK }))

    // 3. Farmland: rolling folds, ploughed along the contour in strips as they are in Berks County
    const foldAt = (j) => (x) => {
      const t = (x - margin) / width
      return Y(0.5 + 0.31 * ((j + 0.35) / fields) ** 1.18) + (Math.sin(t * (3.2 + j * 0.7) + j * 2.3) * 5.5 + noise(t * 3, j * 7 + 30) * 6) * small * (1 + j * 0.28)
    }
    // The creek comes down through the fields and widens towards us, carrying the sun with it
    const creek = (y) => {
      const t = clamp((y - Y(0.52)) / (tall * 0.36))
      return { x: X(0.5 - 0.02 * t + Math.sin(t * 9.5) * 0.085 * (0.35 + t)), half: (0.7 + t * t * 13) * small }
    }
    for (let j = 0; j < fields; j += 1) {
      const top = foldAt(j)
      const near = j / Math.max(1, fields - 1)
      const edge = []
      for (let x = margin; x <= right + 0.01; x += 1.2 * small) edge.push({ x, y: top(x) })
      lines.push(makeLine([...edge, { x: right, y: bottom }, { x: margin, y: bottom }, edge[0]], { stroke: false, fill: true }), makeLine(edge, { layer: DARK }))
      const row = (0.75 + near * 1.05) * small
      const deep = (22 + near * 34) * small
      let drop = row
      for (let strip = 0; drop < deep; strip += 1) {
        const rows = 4 + Math.floor(random() * 4)
        const crop = (strip + j) % 4
        const from = drop
        // Strips bend with the hill, and close up where it turns away from us
        const place = (x, d) => ({ x, y: top(x) + d * (1 + 0.24 * Math.sin((x - margin) / width * 4 + j * 1.7)) })
        const along = (d, layer, skip) => {
          let run = []
          for (let x = margin; x <= right + 0.01; x += 1.2 * small) {
            if (skip?.(x)) { if (run.length > 1) lines.push(makeLine(run, { layer })); run = []; continue }
            run.push(place(x, d))
          }
          if (run.length > 1) lines.push(makeLine(run, { layer }))
        }
        along(from, DARK)
        for (let r = 1; r < rows; r += 1) {
          const d = from + r * row
          if (crop === 0) along(d, GOLD)
          // Standing corn, as rows of small tufts
          if (crop === 1) {
            for (let x = margin + (r % 2) * row; x < right; x += row * 1.25) {
              const p = place(x, d)
              const h = row * 0.95
              lines.push(makeLine([{ x: p.x - h * 0.4, y: p.y - h }, { x: p.x, y: p.y }, { x: p.x + h * 0.4, y: p.y - h }], { layer: HILL }))
            }
          }
          // Mown hay, dotted with what is left
          if (crop === 2) along(d, r % 2 ? GOLD : HILL, (x) => ((x * 0.37 + r * 5.1) % 3.1) > 1.3)
          if (crop === 3) along(d, ROSE, (x) => noise(x / (9 * small), d * 3) > 0.25)
        }
        // Shocks of corn or round bales stand on the mown strips
        if (crop === 2 && near > 0.2) {
          for (let x = margin + (9 + random() * 12) * small; x < right; x += (16 + random() * 22) * small) {
            const p = place(x, from + rows * row * 0.7)
            const size = (1.3 + near * 2.4) * small
            lines.push(makeLine([{ x: p.x - size, y: p.y }, { x: p.x - size * 0.95, y: p.y - size }, { x: p.x - size * 0.5, y: p.y - size * 1.45 }, { x: p.x + size * 0.9, y: p.y - size * 1.45 }, { x: p.x + size * 1.35, y: p.y - size }, { x: p.x + size * 1.35, y: p.y }, { x: p.x - size, y: p.y }], { layer: DARK, fill: true }))
            for (const wide of [1, 0.66, 0.32]) lines.push(circle(p.x, p.y - size * 0.72, size * 0.72 * wide, { layer: wide === 1 ? DARK : GOLD, segment: 0.3 }))
          }
        }
        drop = from + rows * row
      }
      // Hedgerows and copses along the brow, thinning out round the creek
      const brow = []
      for (let x = margin + 2; x < right - 2; x += (2.6 + near * 3.4) * small * (0.6 + random())) {
        const cluster = noise(x / (26 * small), j * 11 + 5)
        const water = creek(top(x))
        if (cluster < 0.02 || Math.abs(x - water.x) < water.half + 3 * small) continue
        // Keep the view of the farm open
        if (j === Math.min(fields - 1, 2) + 1 && x > X(0.62) && x < X(0.9)) continue
        brow.push({ x, size: (3.2 + near * 7.5) * small * (0.75 + random() * 0.6 + cluster * 0.4) })
      }
      for (const { x, size } of brow) {
        const tree = random() < 0.24 ? spruce : roundTree
        lines.push(...tree(random, x, top(x) + size * 0.06, tree === spruce ? size * 1.35 : size, { layer: near < 0.3 ? HILL : DARK, light: x < sun.x ? 1 : -1 }))
        // Long evening shadows, thrown towards us and away from the sun
        const lean = (x - sun.x) / width
        for (let k = 0; k < 5; k += 1) {
          const drop = (k + 0.6) * size * 0.13
          lines.push(makeLine([{ x: x + lean * drop * 3 - size * 0.2, y: top(x) + drop }, { x: x + lean * drop * 3 + size * 0.24, y: top(x) + drop }], { layer: DARK }))
        }
      }
      // The farm, on the fold where the eye lands
      if (j === Math.min(fields - 1, 2)) {
        const at = { x: X(0.74), y: top(X(0.74)) + 7 * small }
        for (const [dx, size] of [[-24, 13], [-19, 16], [39, 17], [46, 13]]) lines.push(...roundTree(random, at.x + dx * small, at.y - 1.5 * small, size * small, { layer: DARK }))
        lines.push(...farmhouse(at.x + 27 * small, at.y + 1 * small, 12 * small, { ink: DARK, warm: HILL, glow: GOLD }))
        lines.push(...barn(at.x - 3 * small, at.y + 2 * small, 27 * small, { ink: DARK, warm: ROSE, glow: GOLD }))
        // The lane down to the creek
        for (const side of [0, 2.2]) lines.push(makeLine(curve([[27, 1.5], [22, 8], [-10, 11], [-42, 17]].map(([dx, dy]) => ({ x: at.x + (dx + side) * small, y: at.y + (dy + side * 0.25) * small }))), { layer: DARK }))
        // Cows
        for (const [dx, dy, face] of [[38, 13, 1], [45, 17, -1], [30, 18, 1], [52, 13, 1], [12, 17, -1]]) {
          const [cx, cy, s] = [at.x + dx * small, at.y + dy * small, 2.3 * small]
          const cow = [[-1, -0.9], [0.9, -0.95], [1.15, -1.3], [1.6, -1.15], [1.65, -0.8], [1.15, -0.65], [0.95, -0.4], [0.9, 0], [0.7, 0], [0.65, -0.35], [-0.6, -0.35], [-0.65, 0], [-0.85, 0], [-1, -0.45], [-1, -0.9]].map(([u, v]) => ({ x: cx + u * s * face, y: cy + v * s }))
          if (cow.every((p) => p.x > margin)) lines.push(makeLine(cow, { layer: DARK, fill: true }), ...toneHatch(cow, (p) => noise(p.x / 1.6, p.y / 1.6 + dx) > 0 ? 1 : 0, { gap: 0.45, layer: DARK, passes: [{ angle: 0, from: 0, to: 0.5 }], shortest: 0.3 }))
        }
      }
    }
    const banks = [[], []]
    for (let y = Y(0.53); y <= Y(0.9); y += 1.2 * small) {
      const { x, half } = creek(y)
      banks[0].push({ x: x - half, y }); banks[1].push({ x: x + half, y })
    }
    const water = [...banks[0], ...banks[1].reverse(), banks[0][0]]
    lines.push(makeLine(water, { stroke: false, fill: true }), makeLine(banks[0], { layer: DARK }), makeLine(banks[1], { layer: DARK }))
    for (let y = Y(0.535), n = 0; y < Y(0.89); y += (0.55 + n * 0.0035) * small, n += 1) {
      const { x, half } = creek(y)
      const pieces = 1 + Math.floor(half / (3.5 * small))
      for (let k = 0; k < pieces; k += 1) {
        const from = x - half + ((k + random() * 0.55) / pieces) * half * 2
        const to = Math.min(x + half * 0.96, from + (half * 2 / pieces) * (0.35 + random() * 0.6))
        const glow = Math.abs((from + to) / 2 - x) < half * 0.42
        if (to > from + 0.4) lines.push(makeLine([{ x: from, y }, { x: (from + to) / 2, y: y + 0.25 * small }, { x: to, y }], { layer: glow ? (random() < 0.75 ? GOLD : ROSE) : HILL }))
      }
    }

    // 4. The hill we are standing on
    const hill = (x) => {
      const t = (x - margin) / width
      return Y(0.845) + (24 * (t - 0.24) ** 2 * 2.6 - 5 + noise(t * 5, 77) * 2) * small
    }
    const crest = []
    for (let x = margin; x <= right + 0.01; x += small) crest.push({ x, y: Math.min(bottom - 4, hill(x)) })
    const ground = [...crest, { x: right, y: bottom }, { x: margin, y: bottom }, crest[0]]
    lines.push(makeLine(ground, { stroke: false, fill: true }), makeLine(crest, { layer: DARK }))
    const shade = (p) => clamp(0.5 - (p.y - hill(p.x)) / (75 * small) + noise(p.x / (14 * small), p.y / (5 * small)) * 0.4)
    lines.push(...toneHatch(ground, shade, { gap: 0.85 * small, layer: DARK, passes: [{ angle: 8, from: 0.2, to: 0.75 }, { angle: 158, from: 0.45, to: 1 }] }))

    // A split-rail fence runs along the brow
    const posts = []
    for (let x = X(0.45); x < right + 20 * small; x += 17 * small) posts.push({ x: x + random() * 2 * small, y: Math.min(bottom, hill(x) + 5 * small), lean: (random() - 0.5) * 1.6 * small })
    posts.slice(1).forEach((post, i) => {
      const last = posts[i]
      for (const up of [4.2, 8.6]) {
        const rail = [[last, up + 0.75], [post, up + 0.75 + (random() - 0.5) * 1.4], [post, up - 0.75], [last, up - 0.75]].map(([p, v]) => ({ x: p.x, y: p.y - v * small }))
        lines.push(makeLine([...rail, rail[0]], { layer: DARK, fill: true }))
        for (const t of [0.35, 0.62]) lines.push(makeLine([{ x: rail[0].x + 2, y: rail[0].y + (rail[3].y - rail[0].y) * t }, { x: rail[1].x - 3 * random() * small, y: rail[1].y + (rail[2].y - rail[1].y) * t }], { layer: DARK }))
      }
    })
    for (const { x, y, lean } of posts) {
      const post = [{ x: x - 1.1 * small, y }, { x: x - 1 * small + lean, y: y - 12 * small }, { x: x + lean, y: y - 12.8 * small }, { x: x + 1.1 * small + lean, y: y - 11.7 * small }, { x: x + 1.1 * small, y }]
      lines.push(makeLine([...post, post[0]], { layer: DARK, fill: true }), ...toneHatch([...post, post[0]], () => 0.6, { gap: 0.5 * small, layer: DARK, passes: [{ angle: 92, from: 0, to: 0.8 }] }))
    }

    // The old oak that has seen it all before
    const oak = { x: X(0.1), y: hill(X(0.1)) + 6 * small }
    lines.push(...oldTree(createRandom(seed * 31 + 5), oak.x, oak.y, 178 * small, { layer: DARK, lean: -0.05, forks: 9 }))

    // And a spaniel, watching the sun go down
    if (dog) {
      const x = X(0.315)
      lines.push(...sittingDog(x, hill(x) + 3 * small, 27 * small, { layer: DARK }))
    }
    for (let i = 0; i < 760; i += 1) {
      const x = X(random())
      const y = hill(x) + random() ** 0.7 * (bottom - hill(x))
      const near = (y - hill(x)) / (bottom - hill(x))
      lines.push(...grass(random, x, Math.min(y, bottom), (4 + near * 13) * small * (0.6 + random() * 0.7), { layer: DARK, seed: random() < 0.5 ? GOLD : DARK }))
    }

    // Queen Anne's lace, close enough to touch
    const heads = Array.from({ length: 19 }, () => ({ x: X(0.02 + random() * 0.96), y: bottom + 6 * small, height: (24 + random() * 26) * small })).sort((a, b) => b.height - a.height)
    for (const { x, y, height: stem } of heads) lines.push(...laceFlower(random, x, y, stem, { layer: DARK, seed: GOLD }))

    // 5. Trim to the picture. Filled shapes hide things first, and are cut afterwards
    const picture = lines.flatMap((line) => {
      const strokes = line.stroke ? clipToRect([line], margin, margin, width, tall) : []
      return line.fill ? [{ ...line, stroke: false }, ...strokes] : strokes
    })
    return [...picture, rect(margin, margin, width, tall, { layer: DARK }), rect(margin - 1.8, margin - 1.8, width + 3.6, tall + 3.6, { layer: DARK })]
  }
}
