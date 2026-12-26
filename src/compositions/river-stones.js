import {
  BLACK, BLUE, OCHRE, RED, STONE_KINDS, boundsOf, circle, clipToRect, contours, createNoise, createRandom, curve, drawAmmonite, drawDragonfly, drawLeaf, drawStone, drawTrout, makeLine, pointInPolygon, rect, stipple, stoneShape
} from '../lib/index.js'

const fine = (pen) => ({ ...pen, name: pen.name.replace('0.4', '0.3'), width: 0.3 })

export const design = {
  name: 'river-stones',
  page: 'A3 landscape',
  pens: [BLUE, OCHRE, BLACK, RED].map(fine),
  params: {
    seed: { value: 4, min: 1, max: 999, about: 'Change this for a different river' },
    stones: { value: 7000, min: 500, max: 12000, step: 500, about: 'Attempts at placing a stone' },
    largest: { value: 31, min: 12, max: 45, about: 'Largest stone radius in mm' },
    ripple: { value: 1.9, min: 1.2, max: 6, step: 0.1, about: 'Gap between water lines in mm' },
    river: { value: 0.62, min: 0.3, max: 1, step: 0.02, about: 'Width of the river. The rest is gravel bank' },
    trout: { value: 3, min: 0, max: 5, about: 'Brook trout facing upstream' },
    margin: { value: 18, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, stones, largest, ripple, river, trout, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const small = Math.min(page.width / 420, page.height / 297, page.width / 297, page.height / 210)
    const area = { x: margin, y: margin, width: page.width - margin * 2, height: page.height - margin * 2 }
    const [right, bottom] = [margin + area.width, margin + area.height]
    const lines = []

    // The river runs from the lower left to the upper right, with a bend in it.
    // Across it, 0 is the middle and 1 is the water's edge.
    const middleAt = (x) => {
      const t = (x - margin) / area.width
      return margin + area.height * (0.68 - 0.36 * t + 0.09 * Math.sin(t * 5.6))
    }
    const half = (area.height * river) / 2
    const across = (x, y) => (y - middleAt(x)) / (half * (1 + 0.16 * noise(x / 60, 3.3)))

    // 1. The fish go in first, so that the stones keep out of their way
    const fish = []
    for (let i = 0; i < trout; i += 1) {
      const x = margin + area.width * [0.43, 0.64, 0.27, 0.82, 0.12][i]
      const y = middleAt(x) + half * [0.02, 0.3, -0.3, -0.25, 0.3][i]
      const slope = Math.atan2(middleAt(x + 5) - middleAt(x - 5), 10)
      // Trout hold still facing the current, which comes from the upper right
      fish.push({ x, y, size: [98, 62, 50, 44, 40][i] * small, heading: slope + Math.PI + [0.12, -0.2, 0.25, -0.1, 0.1][i] })
    }
    const clear = fish.flatMap(({ x, y, size, heading }) => [-0.38, -0.12, 0.14, 0.4].map((t) => ({ x: x + Math.cos(heading) * t * size, y: y + Math.sin(heading) * t * size, radius: size * 0.17 })))

    // 2. Stones: boulders first, some in the stream, then smaller and smaller ones on the banks
    const placed = []
    for (let i = 0; i < stones; i += 1) {
      const p = { x: margin + random() * area.width, y: margin + random() * area.height }
      const wet = Math.abs(across(p.x, p.y))
      const inStream = wet < 0.93
      // Few stones stand in the stream, and those are large. Gravel lies along the edge
      if (inStream && (placed.filter((stone) => stone.wet).length > 15 || random() > 0.3)) continue
      const limit = (i < stones * 0.012 ? largest : i < stones * 0.06 ? largest * 0.5 : i < stones * 0.3 ? largest * 0.24 : largest * 0.11) * small * (inStream ? 0.78 : 1)
      let radius = limit * (0.7 + random() * 0.3)
      for (const other of [...placed, ...clear]) {
        radius = Math.min(radius, Math.hypot(p.x - other.x, p.y - other.y) - other.radius - (inStream ? 5 * small : 0.35))
        if (radius < 1.2) break
      }
      if (radius < (inStream ? 5.5 : 1.2) * small) continue
      placed.push({ ...p, radius, wet: inStream })
    }

    // 3. Water: the paths of the current. Each stone in the way pushes them apart,
    // the way real water parts round a pier
    const inWater = placed.filter((stone) => stone.wet)
    const surface = (x, y) => {
      const edge = across(x, y)
      if (Math.abs(edge) > 1.12) return NaN
      let flow = edge * half
      for (const { x: sx, y: sy, radius } of inWater) {
        const [dx, dy] = [x - sx, y - sy]
        const near = Math.max(radius * radius * 0.6, dx * dx + dy * dy)
        flow -= ((dy + dx * 0.32) * (radius * 1.12) ** 2) / near
      }
      return flow + noise(x / 34, y / 15) * 2.3 * small + noise(x / 90, y / 30 + 7) * 4 * small
    }
    const levels = []
    for (let level = -half * 1.3, k = 0; level < half * 1.3; k += 1) {
      levels.push(level)
      // Lines bunch and spread, as light does on water
      level += ripple * small * (0.62 + 0.75 * (0.5 + 0.5 * Math.sin(k * 0.55)) ** 2)
    }
    // The current breaks up into glints: long strokes with gaps where the light catches
    for (const { points } of contours(surface, area, levels, { cell: 1.1 * small })) {
      let run = []
      for (const p of points) {
        const glint = noise(p.x / 21 + 50, p.y / 5) > 0.33
        if (!glint) { run.push(p); continue }
        if (run.length > 3) lines.push(makeLine(run))
        run = []
      }
      if (run.length > 3) lines.push(makeLine(run))
    }

    // 4. Fish, seen through the surface: a few lines of current run across them
    for (const { x, y, size, heading } of fish) {
      const { lines: drawn, body } = drawTrout(random, x, y, size, heading)
      // The shadow lies on the river bed, down and to the right of the fish
      const shadow = body.map((p) => ({ x: p.x + size * 0.05, y: p.y + size * 0.13 }))
      const box = boundsOf(shadow)
      for (let at = box.minY; at < box.maxY; at += 0.85 * small) {
        let run = []
        for (let sx = box.minX; sx <= box.maxX; sx += 0.8) {
          const p = { x: sx, y: at + noise(sx / 9, at / 9) * 0.8 }
          if (pointInPolygon(p, shadow)) { run.push(p); continue }
          if (run.length > 1) lines.push(makeLine(run))
          run = []
        }
        if (run.length > 1) lines.push(makeLine(run))
      }
      lines.push(...drawn)
    }

    // Sand between the stones: dots gather in the shade below each one, and at the water's edge
    const cells = new Map()
    const cell = 4 * small
    for (const stone of placed) {
      const reach = stone.radius + 3 * small
      for (let i = Math.floor((stone.x - reach) / cell); i <= (stone.x + reach) / cell; i += 1) {
        for (let j = Math.floor((stone.y - reach) / cell); j <= (stone.y + reach) / cell; j += 1) cells.set(`${i},${j}`, [...cells.get(`${i},${j}`) ?? [], stone])
      }
    }
    const sandTone = (p) => {
      const edge = Math.abs(across(p.x, p.y))
      if (edge < 1.1) return 0
      let tone = 0.12 + Math.max(0, 0.5 - (edge - 1.1) * 3)
      for (const { x, y, radius } of cells.get(`${Math.floor(p.x / cell)},${Math.floor(p.y / cell)}`) ?? []) {
        const away = Math.hypot(p.x - x - radius * 0.1, p.y - y - radius * 0.14) - radius
        if (away < 1.8 * small) tone = Math.max(tone, 1 - Math.max(0, away) / (2.4 * small))
      }
      return tone
    }
    const whole = rect(margin, margin, area.width, area.height).points
    lines.push(...stipple(whole, random, { gap: 0.72, shade: sandTone, layer: 2, effort: 5 }))

    // 5. Draw the stones, big ones last so they sit on top of the gravel
    const order = [...placed].sort((a, b) => a.radius - b.radius)
    const boulders = order.filter((stone) => stone.radius > 12 * small)
    const fossil = boulders.filter(({ x, y, radius, wet }) => !wet && x - radius > margin && x + radius < right && y - radius > margin && y + radius < bottom).at(-1)
    let last
    for (const stone of order) {
      const shape = stoneShape(random, stone.x, stone.y, stone.radius)
      let kind
      do kind = STONE_KINDS[Math.floor(random() * STONE_KINDS.length)]
      while (kind === last && stone.radius > 6)
      last = kind
      if (stone.wet) {
        // White water: broken rings round the stone, longer on the downstream side
        for (let ring = 1; ring <= 5; ring += 1) {
          const wide = 1 + (ring * 1.15 * small) / stone.radius
          const from = Math.PI * 0.75 + (random() - 0.5) * 1.4
          const reach = 0.95 - ring * 0.12
          for (const part of [-1, 1]) {
            const points = []
            for (let k = 0; k <= 16; k += 1) {
              const angle = from + part * (0.12 + (k / 16) * reach * 1.5)
              const at = shape.points[Math.floor((((angle / (Math.PI * 2)) % 1) + 1) % 1 * (shape.points.length - 1))]
              points.push({ x: stone.x + (at.x - stone.x) * wide, y: stone.y + (at.y - stone.y) * wide })
            }
            lines.push(makeLine(curve(points, { steps: 2 })))
          }
        }
        lines.push(makeLine(shape.points.map((p) => ({ x: stone.x + (p.x - stone.x) * (1 + (1.1 * small) / stone.radius), y: stone.y + (p.y - stone.y) * (1 + (1.1 * small) / stone.radius) })), { fill: true, stroke: false }))
      }
      lines.push(...drawStone(random, noise, shape, stone === fossil ? 'plain' : kind, { gap: 0.72 }))
      if (stone === fossil) lines.push(...drawAmmonite(stone.x - stone.radius * 0.12, stone.y - stone.radius * 0.1, stone.radius * 0.46))
    }

    // 6. Fallen leaves on the water, and one dragonfly on the biggest boulder in the stream
    for (let i = 0; i < 9; i += 1) {
      const x = margin + area.width * (0.06 + random() * 0.88)
      const y = middleAt(x) + half * (random() - 0.5) * 1.5
      const size = (11 + random() * 8) * small
      if ([...placed, ...clear].some((other) => Math.hypot(x - other.x, y - other.y) < other.radius + size * 0.62)) continue
      const heading = random() * Math.PI * 2
      for (const wide of [0.62, 0.74]) lines.push(makeLine(circle(x, y, size * wide).points.slice(0, 18)))
      const { lines: drawn, edge } = drawLeaf(random, x, y, size, heading, { kind: i % 3 ? 'oak' : 'beech' })
      lines.push(makeLine(edge.map((p) => ({ x: x + (p.x - x) * 1.14, y: y + (p.y - y) * 1.14 })), { fill: true, stroke: false }), ...drawn)
    }
    const perch = inWater.filter(({ x, y }) => x > margin + 35 * small && x < right - 35 * small && y > margin + 25 * small && y < bottom - 25 * small)
      .reduce((best, stone) => stone.radius > (best?.radius ?? 0) ? stone : best, null)
    if (perch) lines.push(...drawDragonfly(perch.x - perch.radius * 0.1, perch.y - perch.radius * 0.1, Math.min(40 * small, perch.radius * 2.1), -0.6))

    // 7. Trim to the picture. Whole shapes have to hide things before they are cut
    return [...clipFilled(lines, area), rect(margin, margin, area.width, area.height, { layer: 2 }), rect(margin - 1.6, margin - 1.6, right - margin + 3.2, bottom - margin + 3.2, { layer: 2 })]
  }
}

// Cut everything at the frame, keeping filled shapes closed so that they still hide what is behind
const clipFilled = (lines, { x, y, width, height }) => lines.flatMap((line) => {
  const box = boundsOf(line.points)
  if (box.minX >= x && box.maxX <= x + width && box.minY >= y && box.maxY <= y + height) return [line]
  const strokes = line.stroke ? clipToRect([line], x, y, width, height) : []
  return line.fill ? [{ ...line, stroke: false }, ...strokes] : strokes
})
