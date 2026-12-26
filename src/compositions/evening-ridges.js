import {
  BLUE, OCHRE, RED, circle, clipToRect, createNoise, makeLine, rect, removeHidden
} from '../lib/index.js'

export const design = {
  name: 'evening-ridges',
  page: 'A3 portrait',
  pens: [OCHRE, RED, BLUE],
  params: {
    seed: { value: 7, min: 1, max: 999, about: 'Change this for a different landscape' },
    sunSize: { value: 62, min: 20, max: 100, about: 'Radius of the sun in mm' },
    ranges: { value: 7, min: 2, max: 12, about: 'Number of mountain ranges' },
    height: { value: 55, min: 10, max: 100, about: 'Height of the mountains in mm' },
    margin: { value: 30, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, sunSize, ranges, height, margin }, page) => {
    const noise = createNoise(seed)
    const width = page.width - margin * 2
    const lines = []

    // Sun: hatching that gets denser towards the horizon
    const sun = { x: page.width * 0.6, y: page.height * 0.32 }
    lines.push(circle(sun.x, sun.y, sunSize))
    let gap = 5
    for (let y = sun.y - sunSize + gap; y < sun.y + sunSize; y += gap) {
      const half = Math.sqrt(sunSize ** 2 - (y - sun.y) ** 2)
      lines.push(makeLine([{ x: sun.x - half, y }, { x: sun.x + half, y }]))
      gap = Math.max(1, gap * 0.95)
    }

    // Mountains, far to near. Each range is solid, so it hides what is behind.
    for (let i = 0; i < ranges; i += 1) {
      const near = i / Math.max(1, ranges - 1)
      const base = page.height * (0.42 + 0.42 * near)
      const layer = near < 0.5 ? 1 : 2
      const ridge = []
      for (let x = margin; x <= margin + width; x += 1) {
        const big = noise(x / 70, i * 9.1)
        const small = noise(x / 16, i * 9.1 + 50) * 0.22
        ridge.push({ x, y: base - (big + small) * height })
      }
      const shape = [
        ...ridge,
        { x: ridge[ridge.length - 1].x, y: page.height },
        { x: margin, y: page.height },
        ridge[0]
      ]
      lines.push(makeLine(shape, { stroke: false, fill: true }))
      // The slopes echo the ridge, spreading out as they fall
      for (let k = 0, drop = 0; drop < page.height - base + height; k += 1) {
        lines.push(makeLine(ridge.map((p) => ({ x: p.x, y: p.y + drop })), { layer }))
        drop += 1.4 + k * (0.35 - near * 0.15)
      }
    }

    const picture = clipToRect(
      removeHidden(lines), margin, margin, width, page.height - margin * 2
    )
    return [...picture, rect(margin, margin, width, page.height - margin * 2, { layer: 2 })]
  }
}
