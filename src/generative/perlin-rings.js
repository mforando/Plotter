import { BLACK, createNoise3, makeLine } from '../lib/index.js'

export const design = {
  name: 'perlin-rings',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    rings: { value: 60, min: 5, max: 120, about: 'Number of rings. They always fill the page, so more rings sit closer together' },
    wobble: { value: 0.45, min: 0, max: 0.9, step: 0.05, about: 'How strongly the noise bends each ring. 0 gives plain circles' },
    loop: { value: 1.1, min: 0.1, max: 6, step: 0.1, about: 'Size of the loop through the noise. Bigger gives more bumps' },
    drift: { value: 0.02, min: 0, max: 0.5, step: 0.005, about: 'How far up the stack each ring moves. Small keeps neighbours alike, large makes them cross' },
    offset: { value: 10, min: 0, max: 50, step: 0.1, about: 'Where in the noise the loop sits' },
    outward: { value: 0, min: -1, max: 1, step: 0.1, about: 'Above 0, the outer rings are wilder. Below 0, the inner ones are' },
    detail: { value: 0, min: 0, max: 0.5, step: 0.02, about: 'Adds a second, finer noise' },
    twist: { value: 0, min: -6, max: 6, step: 0.1, about: 'Turns each ring by this many degrees more than the last' },
    points: { value: 360, min: 3, max: 720, about: 'Points in each ring. Try 3 to 12' }
  },
  draw: ({ seed, rings, wobble, loop, drift, offset, outward, detail, twist, points: count }, page) => {
    const noise = createNoise3(seed)
    const shapes = []
    for (let ring = 1; ring <= rings; ring += 1) {
      const amount = wobble * (1 + outward * ((2 * ring) / rings - 1))
      const slice = ring * drift
      const points = []
      for (let i = 0; i <= count; i += 1) {
        // Walk round a circle in the noise. It ends where it began, so the ring joins up
        const angle = ((i % count) / count) * Math.PI * 2
        const x = Math.cos(angle) * loop
        const y = Math.sin(angle) * loop
        const value = noise(offset + x, offset + y, slice) + noise(offset + x * 5, offset + y * 5, slice + 40) * detail
        const radius = ring * Math.max(0.05, 1 + value * amount)
        const turned = angle + (ring * twist * Math.PI) / 180
        points.push({ x: Math.cos(turned) * radius, y: Math.sin(turned) * radius })
      }
      shapes.push(points)
    }

    // Make the whole drawing fit the page
    const all = shapes.flat()
    const [minX, maxX, minY, maxY] = ['x', 'y'].flatMap((k) =>
      all.reduce(([low, high], p) => [Math.min(low, p[k]), Math.max(high, p[k])], [Infinity, -Infinity]))
    const fit = Math.min((page.width - 40) / (maxX - minX), (page.height - 40) / (maxY - minY))
    return shapes.map((points) => makeLine(points.map((p) => ({
      x: page.width / 2 + (p.x - (minX + maxX) / 2) * fit,
      y: page.height / 2 + (p.y - (minY + maxY) / 2) * fit
    }))))
  }
}
